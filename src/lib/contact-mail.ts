import nodemailer from "nodemailer";

/** Server-only SMTP configuration. Never import this module into a client component. */
export function contactTransport() {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASSWORD, CONTACT_RECIPIENTS } =
    process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASSWORD || !CONTACT_RECIPIENTS)
    return null;
  const recipients = CONTACT_RECIPIENTS.split(",")
    .map((value) => value.trim())
    .filter(Boolean);
  if (!recipients.length) return null;
  return {
    sender: SMTP_USER,
    recipients,
    transporter: nodemailer.createTransport({
      host: SMTP_HOST,
      port: Number(SMTP_PORT || 465),
      secure: true,
      auth: { user: SMTP_USER, pass: SMTP_PASSWORD },
      tls: { minVersion: "TLSv1.2" },
      connectionTimeout: 10000,
      greetingTimeout: 10000,
      socketTimeout: 20000,
      disableFileAccess: true,
      disableUrlAccess: true,
    }),
  };
}
