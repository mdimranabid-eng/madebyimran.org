"use client";
import { useRef, useState, type FormEvent } from "react";
import { useTranslations } from "next-intl";
import { content } from "@/content/portfolio";
import { TurnstileWidget, type TurnstileHandle } from "@/components/turnstile-widget";

const filmInterestKeys = [
  { key: "film", value: "Film & documentary" },
  { key: "corporate", value: "Corporate & brand film" },
  { key: "cinematography", value: "Cinematography" },
  { key: "editing", value: "Video editing & post-production" },
  { key: "events", value: "Event & CSR coverage" },
  { key: "webMobile", value: "Web & mobile apps" },
  { key: "both", value: "A little of both" },
] as const;

export function ContactForm() {
  const t = useTranslations("contact.form");
  const [status, setStatus] = useState("");
  const [pending, setPending] = useState(false);
  const [sent, setSent] = useState(false);
  const statusRef = useRef<HTMLParagraphElement>(null);
  const turnstileRef = useRef<TurnstileHandle>(null);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    setPending(true);
    setSent(false);
    setStatus(t("sendingStatus"));
    try {
      const result = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(data)),
        signal: AbortSignal.timeout(30000),
      });
      const payload = await result.json();
      setStatus(payload.message || t("fallbackError"));
      if (result.ok) {
        setSent(true);
        form.reset();
      }
    } catch {
      setStatus(t("networkError"));
    } finally {
      setPending(false);
      turnstileRef.current?.reset();
      statusRef.current?.focus({ preventScroll: true });
    }
  }

  return (
    <form
      onSubmit={submit}
      className="contact-form cx-form"
      aria-label={t("aria")}
      aria-busy={pending}
    >
      <fieldset disabled={pending}>
        <legend className="sr-only">{t("legend")}</legend>
        <div className="cx-form__row">
          <label className="cx-field">
            <span>{t("name")}</span>
            <input
              name="name"
              autoComplete="name"
              required
              maxLength={100}
              placeholder={t("namePlaceholder")}
            />
          </label>
          <label className="cx-field">
            <span>{t("email")}</span>
            <input
              name="email"
              type="email"
              autoComplete="email"
              required
              maxLength={254}
              placeholder={t("emailPlaceholder")}
            />
          </label>
        </div>

        <label className="cx-field">
          <span>{t("interest")}</span>
          <select name="interest" defaultValue="Film & documentary">
            {filmInterestKeys.map((opt) => (
              <option key={opt.key} value={opt.value}>
                {t(`filmInterests.${opt.key}`)}
              </option>
            ))}
          </select>
        </label>

        <label className="cx-field">
          <span>{t("message")}</span>
          <textarea
            name="message"
            required
            minLength={10}
            maxLength={5000}
            rows={5}
            placeholder={t("messagePlaceholder")}
          />
        </label>

        <div className="form-honeypot" aria-hidden="true">
          <label>
            {t("honeypot")}
            <input name="website" tabIndex={-1} autoComplete="off" />
          </label>
        </div>

        <TurnstileWidget ref={turnstileRef} action="contact" theme="dark" />

        <div className="cx-form__actions">
          <button className="cx-btn cx-btn--solid" type="submit">
            <span>{pending ? t("sending") : t("sendEnquiry")}</span>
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
          <p className="cx-form__note">{t("note")}</p>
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
        {t("directEmail", { email: content.email })}
      </a>
    </form>
  );
}
