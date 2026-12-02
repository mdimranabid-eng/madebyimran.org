"use client";
import { useRef, useState, type FormEvent } from "react";
import { content } from "@/content/portfolio";

const interestOptions = [
  "iOS app",
  "Android app",
  "iOS & Android app",
  "UI/UX & prototype",
  "App maintenance & updates",
  "Film & documentary",
  "Website",
];

const timelineOptions = ["ASAP", "1–3 months", "3–6 months", "Just exploring"];

export function CopyEmailButton({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      if (timerRef.current) window.clearTimeout(timerRef.current);
      timerRef.current = window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <button
      type="button"
      className={`mx-copy-btn ${copied ? "is-copied" : ""}`}
      onClick={handleCopy}
      aria-label={`Copy ${email}`}
    >
      {copied ? "Copied" : "Copy"}
    </button>
  );
}

export function MxContactForm() {
  const [status, setStatus] = useState("");
  const [pending, setPending] = useState(false);
  const [sent, setSent] = useState(false);
  const statusRef = useRef<HTMLParagraphElement>(null);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    setPending(true);
    setSent(false);
    setStatus("Sending your message…");
    try {
      const result = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(data)),
        signal: AbortSignal.timeout(30000),
      });
      const payload = await result.json();
      setStatus(payload.message || "Please try again or use the email link below.");
      if (result.ok) {
        setSent(true);
        form.reset();
      }
    } catch {
      setStatus("The connection was interrupted. Please email me directly, or try again in a moment.");
    } finally {
      setPending(false);
      statusRef.current?.focus({ preventScroll: true });
    }
  }

  return (
    <form
      onSubmit={submit}
      className="mx-form"
      aria-label="Send a project enquiry"
      aria-busy={pending}
    >
      <fieldset disabled={pending}>
        <legend className="sr-only">Your project enquiry</legend>

        <div className="mx-form__row">
          <label className="mx-field">
            <span>Your name *</span>
            <input
              name="name"
              autoComplete="name"
              required
              maxLength={100}
              placeholder="Your full name"
            />
          </label>
          <label className="mx-field">
            <span>Email address *</span>
            <input
              name="email"
              type="email"
              autoComplete="email"
              required
              maxLength={254}
              placeholder="you@company.com"
            />
          </label>
        </div>

        <div className="mx-form__row">
          <label className="mx-field">
            <span>Company / project name</span>
            <input
              name="company"
              autoComplete="organization"
              maxLength={120}
              placeholder="Optional"
            />
          </label>
          <label className="mx-field">
            <span>Phone or WhatsApp</span>
            <input
              name="phone"
              type="tel"
              autoComplete="tel"
              maxLength={40}
              placeholder="Optional, for a quick call"
            />
          </label>
        </div>

        <div className="mx-field">
          <span id="mx-interest-label">What can I help with? *</span>
          <div className="mx-chips-group" role="radiogroup" aria-labelledby="mx-interest-label">
            {interestOptions.map((opt, idx) => (
              <label key={opt} className="mx-chip-radio">
                <input
                  type="radio"
                  name="interest"
                  value={opt}
                  defaultChecked={idx === 0}
                  required
                />
                <span>{opt}</span>
              </label>
            ))}
          </div>
        </div>

        <div className="mx-field">
          <span id="mx-timeline-label">Target timeline</span>
          <div className="mx-chips-group" role="radiogroup" aria-labelledby="mx-timeline-label">
            {timelineOptions.map((opt) => (
              <label key={opt} className="mx-chip-radio">
                <input type="radio" name="timeline" value={opt} />
                <span>{opt}</span>
              </label>
            ))}
          </div>
        </div>

        <label className="mx-field">
          <span>Tell me about your project *</span>
          <textarea
            name="message"
            required
            minLength={10}
            maxLength={5000}
            rows={4}
            placeholder="Share your idea, key features, target users, or any links…"
          />
        </label>

        <div className="form-honeypot" aria-hidden="true">
          <label>
            Leave this field empty
            <input name="website" tabIndex={-1} autoComplete="off" />
          </label>
        </div>

        <div className="mx-form__actions">
          <button className="mx-btn mx-btn--solid mx-btn--submit" type="submit">
            <span>{pending ? "Sending…" : "Send message"}</span>
            <i aria-hidden="true">
              <svg viewBox="0 0 16 16" width="12" height="12" focusable="false">
                <path
                  d="M4 12 12 4M5.5 4H12v6.5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.4"
                />
              </svg>
            </i>
          </button>
          <p className="mx-form__note">Reply personally within 24 hours.</p>
        </div>
      </fieldset>

      <p
        ref={statusRef}
        role="status"
        tabIndex={-1}
        className={`mx-form__status ${sent ? "is-sent" : ""}`}
      >
        {sent && (
          <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
            <path
              d="M3 8.5 6.5 12 13 4.5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          </svg>
        )}
        {status}
      </p>

      <a className="mx-form__direct" href={`mailto:${content.email}`}>
        Prefer email? Write directly to {content.email} ↗
      </a>
    </form>
  );
}
