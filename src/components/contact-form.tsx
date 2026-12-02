"use client";
import { useRef, useState, type FormEvent } from "react";
import { content } from "@/content/portfolio";

export function ContactForm() {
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
    setStatus("Sending your enquiry…");
    try {
      const result = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(data)),
        signal: AbortSignal.timeout(30000),
      });
      const payload = await result.json();
      setStatus(
        payload.message || "Please try again or use the email link below.",
      );
      if (result.ok) {
        setSent(true);
        form.reset();
      }
    } catch {
      setStatus(
        "The connection was interrupted. Please email me directly, or try again in a moment.",
      );
    } finally {
      setPending(false);
      statusRef.current?.focus({ preventScroll: true });
    }
  }

  return (
    <form
      onSubmit={submit}
      className="contact-form cx-form"
      aria-label="Send a project enquiry"
      aria-busy={pending}
    >
      <fieldset disabled={pending}>
        <legend className="sr-only">Your project enquiry</legend>
        <div className="cx-form__row">
          <label className="cx-field">
            <span>Your name</span>
            <input
              name="name"
              autoComplete="name"
              required
              maxLength={100}
              placeholder="Your full name"
            />
          </label>
          <label className="cx-field">
            <span>Email address</span>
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

        <label className="cx-field">
          <span>I have something in mind for</span>
          <select name="interest" defaultValue="Film & documentary">
            <option value="Film & documentary">Film &amp; documentary</option>
            <option value="Corporate & brand film">Corporate &amp; brand film</option>
            <option value="Cinematography">Cinematography &amp; production</option>
            <option value="Video editing & post-production">
              Video editing &amp; post-production
            </option>
            <option value="Event & CSR coverage">Event &amp; CSR coverage</option>
            <option value="Web & mobile apps">Web &amp; mobile apps</option>
            <option value="A little of both">A little of both</option>
          </select>
        </label>

        <label className="cx-field">
          <span>Tell me a little about it</span>
          <textarea
            name="message"
            required
            minLength={10}
            maxLength={5000}
            rows={5}
            placeholder="Share your goals, location, target timeline, or footage details…"
          />
        </label>

        <div className="form-honeypot" aria-hidden="true">
          <label>
            Leave this field empty
            <input name="website" tabIndex={-1} autoComplete="off" />
          </label>
        </div>

        <div className="cx-form__actions">
          <button className="cx-btn cx-btn--solid" type="submit">
            <span>{pending ? "Sending…" : "Send enquiry"}</span>
            <i aria-hidden="true">
              <svg viewBox="0 0 16 16" width="12" height="12" focusable="false">
                <path
                  d="M4 12 12 4M5.5 4H12v6.5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.3"
                />
              </svg>
            </i>
          </button>
          <p className="cx-form__note">
            Comes straight to my inbox. Typically replied to within 24 hours.
          </p>
        </div>
      </fieldset>

      <p
        ref={statusRef}
        role="status"
        tabIndex={-1}
        className={`cx-form__status ${sent ? "is-sent" : ""}`}
      >
        {status}
      </p>

      <a className="cx-form__direct" href={`mailto:${content.email}`}>
        Prefer email? Write directly to {content.email} ↗
      </a>
    </form>
  );
}
