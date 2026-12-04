"use client";
import { useRef, useState, type FormEvent } from "react";
import { useTranslations } from "next-intl";
import { content } from "@/content/portfolio";
import { TurnstileWidget, type TurnstileHandle } from "@/components/turnstile-widget";

const interestOptions = [
  { key: "ios", value: "iOS app" },
  { key: "android", value: "Android app" },
  { key: "both", value: "iOS & Android app" },
  { key: "ux", value: "UI/UX & prototype" },
  { key: "maintenance", value: "App maintenance & updates" },
  { key: "film", value: "Film & documentary" },
  { key: "website", value: "Website" },
] as const;

const timelineOptions = [
  { key: "asap", value: "ASAP" },
  { key: "short", value: "1–3 months" },
  { key: "medium", value: "3–6 months" },
  { key: "exploring", value: "Just exploring" },
] as const;

export function CopyEmailButton({ email }: { email: string }) {
  const t = useTranslations("contact");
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
      aria-label={t("copyAria", { email })}
    >
      {copied ? t("copied") : t("copy")}
    </button>
  );
}

export function MxContactForm() {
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
    setStatus(t("sendingMessageStatus"));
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
      className="mx-form"
      aria-label={t("aria")}
      aria-busy={pending}
    >
      <fieldset disabled={pending}>
        <legend className="sr-only">{t("legend")}</legend>

        <div className="mx-form__row">
          <label className="mx-field">
            <span>{t("nameReq")}</span>
            <input
              name="name"
              autoComplete="name"
              required
              maxLength={100}
              placeholder={t("namePlaceholder")}
            />
          </label>
          <label className="mx-field">
            <span>{t("emailReq")}</span>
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

        <div className="mx-form__row">
          <label className="mx-field">
            <span>{t("company")}</span>
            <input
              name="company"
              autoComplete="organization"
              maxLength={120}
              placeholder={t("companyPlaceholder")}
            />
          </label>
          <label className="mx-field">
            <span>{t("phone")}</span>
            <input
              name="phone"
              type="tel"
              autoComplete="tel"
              maxLength={40}
              placeholder={t("phonePlaceholder")}
            />
          </label>
        </div>

        <div className="mx-field">
          <span id="mx-interest-label">{t("interestHelp")}</span>
          <div
            className="mx-chips-group"
            role="radiogroup"
            aria-labelledby="mx-interest-label"
          >
            {interestOptions.map((opt, idx) => (
              <label key={opt.key} className="mx-chip-radio">
                <input
                  type="radio"
                  name="interest"
                  value={opt.value}
                  defaultChecked={idx === 0}
                  required
                />
                <span>{t(`mobileInterests.${opt.key}`)}</span>
              </label>
            ))}
          </div>
        </div>

        <div className="mx-field">
          <span id="mx-timeline-label">{t("timeline")}</span>
          <div
            className="mx-chips-group"
            role="radiogroup"
            aria-labelledby="mx-timeline-label"
          >
            {timelineOptions.map((opt) => (
              <label key={opt.key} className="mx-chip-radio">
                <input type="radio" name="timeline" value={opt.value} />
                <span>{t(`timelines.${opt.key}`)}</span>
              </label>
            ))}
          </div>
        </div>

        <label className="mx-field">
          <span>{t("messageReq")}</span>
          <textarea
            name="message"
            required
            minLength={10}
            maxLength={5000}
            rows={4}
            placeholder={t("messagePlaceholderMobile")}
          />
        </label>

        <div className="form-honeypot" aria-hidden="true">
          <label>
            {t("honeypot")}
            <input name="website" tabIndex={-1} autoComplete="off" />
          </label>
        </div>

        <TurnstileWidget ref={turnstileRef} action="mobile-contact" theme="light" />

        <div className="mx-form__actions">
          <button
            className="mx-btn mx-btn--solid mx-btn--submit"
            type="submit"
          >
            <span>{pending ? t("sending") : t("sendMessage")}</span>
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
          <p className="mx-form__note">{t("noteShort")}</p>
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
        {t("directEmail", { email: content.email })}
      </a>
    </form>
  );
}
