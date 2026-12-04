import { createHash } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { contactTransport } from "@/lib/contact-mail";

export const runtime = "nodejs";
const interests = new Set([
  "Film & documentary",
  "Corporate & brand film",
  "Cinematography",
  "Video editing & post-production",
  "Event & CSR coverage",
  "Web & mobile apps",
  "A little of both",
  "iOS app",
  "Android app",
  "iOS & Android app",
  "UI/UX & prototype",
  "App maintenance & updates",
  "Website",
  "Brand or company website",
  "Custom web application",
  "E-commerce experience",
  "Website redesign & speed",
  "Landing page & motion",
  "WordPress / CMS platform",
]);
const timelines = new Set([
  "",
  "ASAP",
  "1–3 months",
  "3–6 months",
  "Just exploring",
]);
const scales = new Set([
  "",
  "Single flagship page",
  "3–6 core pages",
  "Full platform / multi-page",
  "Not sure yet",
]);
const turnstileActions = new Set([
  "contact",
  "mobile-contact",
  "digital-contact",
]);

function getExpectedTurnstileHostnames(): Set<string> {
  const configured = (process.env.TURNSTILE_HOSTNAMES || "")
    .split(",")
    .map((h) => h.trim().toLowerCase())
    .filter(Boolean);
  if (configured.length > 0) return new Set(configured);
  const defaults = new Set(["madebyimran.org", "www.madebyimran.org"]);
  if (process.env.NODE_ENV !== "production") {
    defaults.add("localhost");
    defaults.add("127.0.0.1");
  }
  return defaults;
}
// Lightweight per-process abuse protection. No visitor messages are stored.
const attempts = new Map<string, { count: number; expires: number }>();
const response = (message: string, status: number) =>
  NextResponse.json(
    { message },
    { status, headers: { "Cache-Control": "no-store" } },
  );

export async function POST(request: NextRequest) {
  const origin = request.headers.get("origin");
  const allowedOrigins = new Set([
    "https://madebyimran.org",
    "https://www.madebyimran.org",
  ]);
  if (process.env.NODE_ENV !== "production")
    allowedOrigins.add(request.nextUrl.origin);
  // Only permit a loopback preview origin when the actual Host header is loopback too.
  const host = request.headers.get("host");
  if (host && /^(127\.0\.0\.1|localhost)(:\d+)?$/.test(host))
    allowedOrigins.add(`http://${host}`);
  if (!origin || !allowedOrigins.has(origin))
    return response("Please send your enquiry from this website.", 403);
  if (!request.headers.get("content-type")?.includes("application/json"))
    return response("Please use the contact form.", 415);
  if (Number(request.headers.get("content-length") || 0) > 20000)
    return response("Your message is too long.", 413);

  let input: Record<string, unknown>;
  try {
    const raw = await request.text();
    if (raw.length > 16000) return response("Your message is too long.", 413);
    const value: unknown = JSON.parse(raw);
    if (!value || typeof value !== "object" || Array.isArray(value))
      throw new Error("Invalid body");
    input = value as Record<string, unknown>;
  } catch {
    return response("Please check the form and try again.", 400);
  }
  if (typeof input.website === "string" && input.website.trim())
    return response("Your enquiry has been received. Thank you.", 200);

  const name = typeof input.name === "string" ? input.name.trim() : "";
  const email = typeof input.email === "string" ? input.email.trim() : "";
  const message = typeof input.message === "string" ? input.message.trim() : "";
  const interest = typeof input.interest === "string" ? input.interest : "";
  const company = typeof input.company === "string" ? input.company.trim() : "";
  const phone = typeof input.phone === "string" ? input.phone.trim() : "";
  const timeline = typeof input.timeline === "string" ? input.timeline.trim() : "";
  const scale = typeof input.scale === "string" ? input.scale.trim() : "";
  if (
    !name ||
    name.length > 100 ||
    /[\r\n\x00-\x1f]/.test(name) ||
    email.length > 254 ||
    !/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(email) ||
    !interests.has(interest) ||
    company.length > 120 ||
    /[\r\n\x00-\x1f]/.test(company) ||
    phone.length > 40 ||
    /[\r\n\x00-\x1f]/.test(phone) ||
    !timelines.has(timeline) ||
    /[\r\n\x00-\x1f]/.test(timeline) ||
    !scales.has(scale) ||
    /[\r\n\x00-\x1f]/.test(scale) ||
    message.length < 10 ||
    message.length > 5000 ||
    message.includes("\x00")
  )
    return response(
      "Please enter your name, a valid email address, and a message of 10–5,000 characters.",
      400,
    );

  const now = Date.now();
  for (const [key, value] of attempts)
    if (value.expires < now) attempts.delete(key);
  const address =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "unknown";
  const key = createHash("sha256").update(address).digest("hex");
  const limit = attempts.get(key);
  if (limit && limit.count >= 5)
    return response(
      "A few messages have already been sent. Please try again in 15 minutes or email me directly.",
      429,
    );
  if (!limit && attempts.size >= 5000)
    return response("The contact form is busy. Please try again shortly.", 429);
  attempts.set(key, {
    count: (limit?.count || 0) + 1,
    expires: limit?.expires || now + 15 * 60 * 1000,
  });

  const turnstileSecret = process.env.TURNSTILE_SECRET;
  if (!turnstileSecret)
    return response(
      "The contact form is temporarily unavailable. Please email Letstalk@madebyimran.org directly.",
      503,
    );
  const turnstileToken =
    typeof input["cf-turnstile-response"] === "string"
      ? input["cf-turnstile-response"].trim()
      : "";
  if (!turnstileToken)
    return response("Please complete the verification check and try again.", 400);

  try {
    const verifyParams = new URLSearchParams({
      secret: turnstileSecret,
      response: turnstileToken,
    });
    if (address !== "unknown") verifyParams.set("remoteip", address);
    const verifyRes = await fetch(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      {
        method: "POST",
        body: verifyParams,
        signal: AbortSignal.timeout(10000),
      },
    );
    const verifyData = (await verifyRes.json()) as {
      success?: boolean;
      action?: string;
      hostname?: string;
    };
    const expectedHostnames = getExpectedTurnstileHostnames();
    const verifiedHostname = (verifyData.hostname || "").toLowerCase();
    if (
      !verifyData.success ||
      !verifyData.action ||
      !turnstileActions.has(verifyData.action) ||
      !expectedHostnames.has(verifiedHostname)
    ) {
      return response(
        "Verification failed. Please complete the check and try again.",
        403,
      );
    }
  } catch {
    return response(
      "Verification could not be completed. Please try again in a moment.",
      503,
    );
  }

  const mail = contactTransport();
  if (!mail)
    return response(
      "The contact form is temporarily unavailable. Please email Letstalk@madebyimran.org directly.",
      503,
    );
  const extraLines = [
    company ? `Company / URL: ${company}` : "",
    phone ? `Phone: ${phone}` : "",
    scale ? `Estimated scale: ${scale}` : "",
    timeline ? `Timeline: ${timeline}` : "",
  ]
    .filter(Boolean)
    .join("\n");
  try {
    const result = await mail.transporter.sendMail({
      from: { name: "Made by Imran — Website", address: mail.sender },
      to: mail.recipients,
      replyTo: { name, address: email },
      subject: `Website enquiry — ${interest}`,
      text: `New portfolio enquiry\n\nName: ${name}\nEmail: ${email}\nInterested in: ${interest}${extraLines ? `\n${extraLines}` : ""}\n\n${message}\n\nSent from madebyimran.org`,
    });
    // SMTP acceptance is not a promise of inbox placement; never send an automatic reply to unverified addresses.
    if (!result.accepted?.length) throw new Error("No recipients accepted");
    return response(
      "Your enquiry has been sent. Thank you — I’ll be in touch soon.",
      200,
    );
  } catch (error) {
    // Only a machine-readable error code is logged, never credentials or message contents.
    const code =
      error && typeof error === "object" && "code" in error
        ? String(error.code)
        : "SEND_FAILED";
    console.error("Contact mail failed:", code);
    return response(
      "Your message could not be sent. Please try again or email Letstalk@madebyimran.org directly.",
      502,
    );
  }
}
