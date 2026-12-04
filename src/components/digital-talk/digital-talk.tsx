"use client";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { TransitionLink } from "@/components/navigation";
import { LanguageSwitcher } from "@/components/language-switcher";
import { TurnstileWidget, type TurnstileHandle } from "@/components/turnstile-widget";
import { content, websitePreviews } from "@/content/portfolio";
import { BlueprintCanvas } from "./blueprint-canvas";
import "./digital-talk.css";

const webInterests = [
  { key: "brand", value: "Brand or company website" },
  { key: "webapp", value: "Custom web application" },
  { key: "landing", value: "Landing page & motion" },
  { key: "ecommerce", value: "E-commerce experience" },
  { key: "redesign", value: "Website redesign & speed" },
  { key: "wordpress", value: "WordPress / CMS platform" },
  { key: "webMobile", value: "Web & mobile apps" },
] as const;

const scaleOptions = [
  { key: "single", value: "Single flagship page" },
  { key: "core", value: "3–6 core pages" },
  { key: "full", value: "Full platform / multi-page" },
  { key: "unsure", value: "Not sure yet" },
] as const;

const timelineOptions = [
  { key: "asap", value: "ASAP" },
  { key: "oneToThree", value: "1–3 months" },
  { key: "threeToSix", value: "3–6 months" },
  { key: "exploring", value: "Just exploring" },
] as const;

type StudioStep = {
  no: string;
  phase: string;
  title: string;
  detail: string;
};

type WebFaq = {
  q: string;
  a: string;
};

function ArrowUpRight() {
  return (
    <svg viewBox="0 0 16 16" width="13" height="13" aria-hidden="true" focusable="false">
      <path
        d="M4 12 12 4M5.5 4H12v6.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.45"
      />
    </svg>
  );
}

export function DigitalLetsTalk() {
  const t = useTranslations("letsTalk");
  const tCases = useTranslations("cases");

  const [selectedInterest, setSelectedInterest] = useState<string>(webInterests[0].value);
  const [selectedScale, setSelectedScale] = useState<string>(scaleOptions[1].value);
  const [selectedTimeline, setSelectedTimeline] = useState<string>(timelineOptions[1].value);

  const [copied, setCopied] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const [status, setStatus] = useState("");
  const [pending, setPending] = useState(false);
  const [sent, setSent] = useState(false);
  const statusRef = useRef<HTMLParagraphElement>(null);
  const turnstileRef = useRef<TurnstileHandle>(null);
  const copyTimer = useRef<number | null>(null);

  useEffect(() => {
    const sentinel = document.createElement("div");
    sentinel.style.cssText = "position:absolute;top:0;height:72px;width:1px;pointer-events:none";
    document.body.prepend(sentinel);
    const io = new IntersectionObserver(([entry]) => setScrolled(!entry.isIntersecting));
    io.observe(sentinel);
    return () => {
      io.disconnect();
      sentinel.remove();
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    document.addEventListener("keydown", onKey);
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    const els = [...document.querySelectorAll<HTMLElement>("[data-dt-reveal]")];
    document.documentElement.classList.add("dt-ready");
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      els.forEach((el) => el.classList.add("is-in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        }),
      { rootMargin: "0px 0px -8% 0px", threshold: 0.05 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(content.email);
      setCopied(true);
      if (copyTimer.current) window.clearTimeout(copyTimer.current);
      copyTimer.current = window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard unavailable
    }
  };

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    setPending(true);
    setSent(false);
    setStatus(t("form.statusSending"));
    try {
      const result = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(data)),
        signal: AbortSignal.timeout(30000),
      });
      const payload = await result.json();
      setStatus(payload.message || t("form.statusFallbackError"));
      if (result.ok) {
        setSent(true);
        form.reset();
        setSelectedInterest(webInterests[0].value);
        setSelectedScale(scaleOptions[1].value);
        setSelectedTimeline(timelineOptions[1].value);
      }
    } catch {
      setStatus(t("form.statusNetworkError"));
    } finally {
      setPending(false);
      turnstileRef.current?.reset();
      statusRef.current?.focus({ preventScroll: true });
    }
  }

  const activeInterest =
    webInterests.find((item) => item.value === selectedInterest) || webInterests[0];
  const activeScale =
    scaleOptions.find((item) => item.value === selectedScale) || scaleOptions[1];
  const activeTimeline =
    timelineOptions.find((item) => item.value === selectedTimeline) || timelineOptions[1];

  const specTags = t.raw("spec.tags") as string[];
  const studioSteps = t.raw("steps.items") as StudioStep[];
  const webFaqs = t.raw("faq.items") as WebFaq[];

  return (
    <div className="dt">
      {/* ---------- Floating Architectural Header ---------- */}
      <header className={`dt-header ${scrolled ? "is-scrolled" : ""} ${menuOpen ? "is-open" : ""}`}>
        <div className="dt-header__bar">
          <TransitionLink href="/" className="dt-wordmark" aria-label={t("header.wordmarkAria")}>
            madeby<span>imran.</span>
          </TransitionLink>

          <nav className="dt-nav" aria-label={t("header.navAria")}>
            <TransitionLink href="/digital">{t("header.backToStudio")}</TransitionLink>
            <TransitionLink href="/digital#selected-work">{t("header.selectedWebsites")}</TransitionLink>
            <TransitionLink href="/digital#services">{t("header.services")}</TransitionLink>
            <TransitionLink href="/mobile-apps">{t("header.mobileApps")}</TransitionLink>
            <TransitionLink href="/film">{t("header.film")}</TransitionLink>
          </nav>

          <div className="dt-header__end">
            <LanguageSwitcher />
            <a href="#lets-talk-form" className="dt-btn dt-btn--solid dt-header__cta">
              <span>{t("header.cta")}</span>
              <i aria-hidden="true">
                <ArrowUpRight />
              </i>
            </a>
            <button
              type="button"
              className="dt-burger"
              aria-expanded={menuOpen}
              aria-controls="dt-mobile-menu"
              aria-label={menuOpen ? t("header.closeMenu") : t("header.openMenu")}
              onClick={() => setMenuOpen((v) => !v)}
            >
              <span />
              <span />
            </button>
          </div>
        </div>

        <div id="dt-mobile-menu" className="dt-menu" hidden={!menuOpen}>
          <nav aria-label={t("header.mobileMenuAria")}>
            {[
              { href: "/digital", label: t("header.mobileWebsiteStudio") },
              { href: "/digital#selected-work", label: t("header.selectedWebsites") },
              { href: "/digital#services", label: t("header.services") },
              { href: "/mobile-apps", label: t("header.mobileApps") },
              { href: "/film", label: t("header.mobileFilmDoc") },
              { href: "/", label: t("header.mobileHome") },
            ].map((item, idx) => (
              <TransitionLink
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
              >
                <small>0{idx + 1}</small>
                {item.label}
              </TransitionLink>
            ))}
          </nav>
          <a className="dt-menu__mail" href={`mailto:${content.email}`}>
            {content.email}
          </a>
        </div>
      </header>

      <main id="main-content" className="dt-main">
        {/* ---------- 1. Hero & Interactive Brief Console ---------- */}
        <section className="dt-hero" aria-labelledby="dt-hero-heading">
          <BlueprintCanvas />
          <div className="dt-hero__fade" aria-hidden="true" />

          <div className="dt-wrap dt-hero__grid">
            {/* Left Column: Editorial Intro + Live Architectural Spec + Direct Contact */}
            <div className="dt-intro">
              <p className="dt-status-pill">
                <i className="dt-status-dot" aria-hidden="true" />
                {t("hero.statusPill")}
              </p>

              <h1 id="dt-hero-heading" className="dt-display">
                {t("hero.title")}
                <em>{t("hero.titleEmphasis")}</em>
              </h1>

              <p className="dt-lede">{t("hero.lede")}</p>

              {/* Live Interactive Spec Ticket */}
              <div className="dt-bezel dt-spec-wrap">
                <div className="dt-bezel__core dt-spec" aria-live="polite">
                  <div className="dt-spec__top">
                    <span>{t("spec.previewLabel")}</span>
                    <b>{t("spec.directBadge")}</b>
                  </div>
                  <div className="dt-spec__rows">
                    <div>
                      <small>{t("spec.selectedTrack")}</small>
                      <strong>{t(`interests.${activeInterest.key}.label`)}</strong>
                    </div>
                    <div>
                      <small>{t("spec.recommendedFoundation")}</small>
                      <p>{t(`interests.${activeInterest.key}.stack`)}</p>
                    </div>
                    <div className="dt-spec__pair">
                      <div>
                        <small>{t("spec.estimatedScale")}</small>
                        <span>{t(`scales.${activeScale.key}`)}</span>
                      </div>
                      <div>
                        <small>{t("spec.targetLaunch")}</small>
                        <span>{t(`timelines.${activeTimeline.key}`)}</span>
                      </div>
                    </div>
                  </div>
                  <div className="dt-spec__tags">
                    {specTags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Direct Contact Information */}
              <div className="dt-contact-list">
                <div className="dt-bezel">
                  <div className="dt-bezel__core dt-contact-card">
                    <div>
                      <small>{t("contact.directEmailLabel")}</small>
                      <a className="dt-contact-card__mail" href={`mailto:${content.email}`}>
                        {content.email}
                      </a>
                    </div>
                    <button
                      type="button"
                      className={`dt-copy ${copied ? "is-copied" : ""}`}
                      onClick={copyEmail}
                      aria-label={t("contact.copyAria", { email: content.email })}
                    >
                      {copied ? t("contact.copied") : t("contact.copy")}
                    </button>
                  </div>
                </div>

                {content.phone && (
                  <div className="dt-bezel">
                    <div className="dt-bezel__core dt-contact-card">
                      <div>
                        <small>{t("contact.phoneLabel")}</small>
                        <a
                          className="dt-contact-card__mail"
                          href={`tel:${content.phone.replace(/\s/g, "")}`}
                        >
                          {content.phone}
                        </a>
                      </div>
                    </div>
                  </div>
                )}

                {content.whatsapp && (
                  <div className="dt-bezel">
                    <div className="dt-bezel__core dt-contact-card">
                      <div>
                        <small>{t("contact.whatsappLabel")}</small>
                        <a
                          className="dt-contact-card__mail"
                          href={`https://wa.me/${content.whatsapp}`}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {t("contact.whatsappCta")}
                        </a>
                      </div>
                    </div>
                  </div>
                )}

                <div className="dt-contact-meta">
                  <div>
                    <small>{t("contact.regionsLabel")}</small>
                    <p>{t("contact.regionsValue")}</p>
                  </div>
                  <div>
                    <small>{t("contact.responseLabel")}</small>
                    <p>{t("contact.responseValue")}</p>
                  </div>
                </div>
              </div>

              <div className="dt-socials">
                {content.socials.map((s) =>
                  s.url ? (
                    <a
                      key={s.label}
                      href={s.url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {s.label} ↗
                    </a>
                  ) : (
                    <span key={s.label}>{t("contact.socialSoon", { label: s.label })}</span>
                  ),
                )}
              </div>
            </div>

            {/* Right Column: Shimmering Website Enquiry Console */}
            <section
              id="lets-talk-form"
              tabIndex={-1}
              aria-labelledby="dt-form-title"
              className="dt-console-wrap"
            >
              <div className="dt-bezel dt-bezel--shimmer">
                <div className="dt-bezel__core dt-console">
                  <div className="dt-console__head">
                    <div>
                      <span className="dt-console__kicker">{t("form.kicker")}</span>
                      <h2 id="dt-form-title">{t("form.title")}</h2>
                    </div>
                    <p>{t("form.subtitle")}</p>
                  </div>

                  <form
                    onSubmit={handleSubmit}
                    className="dt-form"
                    aria-label={t("form.formAria")}
                    aria-busy={pending}
                  >
                    <fieldset disabled={pending}>
                      <legend className="sr-only">{t("form.legend")}</legend>

                      <div className="dt-field">
                        <span id="dt-interest-label">{t("form.interestLabel")}</span>
                        <div
                          className="dt-chips"
                          role="radiogroup"
                          aria-labelledby="dt-interest-label"
                        >
                          {webInterests.map((item) => (
                            <label key={item.value} className="dt-chip">
                              <input
                                type="radio"
                                name="interest"
                                value={item.value}
                                checked={selectedInterest === item.value}
                                onChange={() => setSelectedInterest(item.value)}
                                required
                              />
                              <span>{t(`interests.${item.key}.label`)}</span>
                            </label>
                          ))}
                        </div>
                      </div>

                      <div className="dt-form__split">
                        <div className="dt-field">
                          <span id="dt-scale-label">{t("form.scaleLabel")}</span>
                          <div
                            className="dt-chips"
                            role="radiogroup"
                            aria-labelledby="dt-scale-label"
                          >
                            {scaleOptions.map((opt) => (
                              <label key={opt.value} className="dt-chip">
                                <input
                                  type="radio"
                                  name="scale"
                                  value={opt.value}
                                  checked={selectedScale === opt.value}
                                  onChange={() => setSelectedScale(opt.value)}
                                />
                                <span>{t(`scales.${opt.key}`)}</span>
                              </label>
                            ))}
                          </div>
                        </div>

                        <div className="dt-field">
                          <span id="dt-timeline-label">{t("form.timelineLabel")}</span>
                          <div
                            className="dt-chips"
                            role="radiogroup"
                            aria-labelledby="dt-timeline-label"
                          >
                            {timelineOptions.map((opt) => (
                              <label key={opt.value} className="dt-chip">
                                <input
                                  type="radio"
                                  name="timeline"
                                  value={opt.value}
                                  checked={selectedTimeline === opt.value}
                                  onChange={() => setSelectedTimeline(opt.value)}
                                />
                                <span>{t(`timelines.${opt.key}`)}</span>
                              </label>
                            ))}
                          </div>
                        </div>
                      </div>

                      <div className="dt-form__row">
                        <label className="dt-field">
                          <span>{t("form.nameLabel")}</span>
                          <input
                            name="name"
                            autoComplete="name"
                            required
                            maxLength={100}
                            placeholder={t("form.namePlaceholder")}
                          />
                        </label>
                        <label className="dt-field">
                          <span>{t("form.emailLabel")}</span>
                          <input
                            name="email"
                            type="email"
                            autoComplete="email"
                            required
                            maxLength={254}
                            placeholder={t("form.emailPlaceholder")}
                          />
                        </label>
                      </div>

                      <div className="dt-form__row">
                        <label className="dt-field">
                          <span>{t("form.companyLabel")}</span>
                          <input
                            name="company"
                            autoComplete="organization"
                            maxLength={120}
                            placeholder={t("form.companyPlaceholder")}
                          />
                        </label>
                        <label className="dt-field">
                          <span>{t("form.phoneLabel")}</span>
                          <input
                            name="phone"
                            type="tel"
                            autoComplete="tel"
                            maxLength={40}
                            placeholder={t("form.phonePlaceholder")}
                          />
                        </label>
                      </div>

                      <label className="dt-field">
                        <span>{t("form.messageLabel")}</span>
                        <textarea
                          name="message"
                          required
                          minLength={10}
                          maxLength={5000}
                          rows={4}
                          placeholder={t("form.messagePlaceholder")}
                        />
                      </label>

                      <div className="form-honeypot" aria-hidden="true">
                        <label>
                          {t("form.honeypotLabel")}
                          <input name="website" tabIndex={-1} autoComplete="off" />
                        </label>
                      </div>

                      <TurnstileWidget ref={turnstileRef} action="digital-contact" theme="dark" />

                      <div className="dt-form__actions">
                        <button
                          type="submit"
                          className="dt-btn dt-btn--crimson dt-submit"
                        >
                          <span>{pending ? t("form.submitPending") : t("form.submitIdle")}</span>
                          <i aria-hidden="true">
                            <ArrowUpRight />
                          </i>
                        </button>
                        <p className="dt-form__note">{t("form.note")}</p>
                      </div>
                    </fieldset>

                    <p
                      ref={statusRef}
                      role="status"
                      tabIndex={-1}
                      className={`dt-form__status ${sent ? "is-sent" : ""}`}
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

                    <a className="dt-form__direct" href={`mailto:${content.email}`}>
                      {t("form.preferDirectEmail", { email: content.email })}
                    </a>
                  </form>
                </div>
              </div>
            </section>
          </div>
        </section>

        {/* ---------- 2. Live Shipped Websites Proof Strip ---------- */}
        <section className="dt-proof dt-wrap" aria-labelledby="dt-proof-title">
          <header className="dt-section-head dt-section-head--split">
            <div>
              <p className="dt-kicker" data-dt-reveal>
                <span>02</span> {t("proof.kicker")}
              </p>
              <h2 id="dt-proof-title" className="dt-h2" data-dt-reveal>
                {t("proof.title")}
                <em>{t("proof.titleEmphasis")}</em>
              </h2>
            </div>
            <TransitionLink href="/digital#selected-work" className="dt-btn dt-btn--ghost" data-dt-reveal>
              <span>{t("proof.cta")}</span>
              <i aria-hidden="true">
                <ArrowUpRight />
              </i>
            </TransitionLink>
          </header>

          <div className="dt-proof__grid">
            {content.cases.map((project, idx) => (
              <a
                key={project.slug}
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className="dt-proof-card"
                style={{ "--i": idx % 3 } as React.CSSProperties}
                data-dt-reveal
              >
                <div className="dt-proof-card__img">
                  <Image
                    src={websitePreviews[project.slug][0].src}
                    alt={t("proof.previewAlt", { title: project.title })}
                    fill
                    sizes="(max-width: 900px) 100vw, 32vw"
                  />
                  <span>{t("proof.visitLive")}</span>
                </div>
                <div className="dt-proof-card__body">
                  <small>{project.stack.join(" · ")}</small>
                  <strong>{project.title}</strong>
                  <p>{tCases(`projects.${project.slug}.category`)}</p>
                </div>
              </a>
            ))}
          </div>
        </section>

        {/* ---------- 3. How We Move From Brief to Live Domain ---------- */}
        <section className="dt-steps dt-wrap" aria-labelledby="dt-steps-title">
          <header className="dt-section-head">
            <p className="dt-kicker" data-dt-reveal>
              <span>03</span> {t("steps.kicker")}
            </p>
            <h2 id="dt-steps-title" className="dt-h2" data-dt-reveal>
              {t("steps.title")}
              <em>{t("steps.titleEmphasis")}</em>
            </h2>
          </header>

          <div className="dt-steps__grid">
            {studioSteps.map((step, idx) => (
              <article
                key={step.no}
                className="dt-bezel"
                style={{ "--i": idx } as React.CSSProperties}
                data-dt-reveal
              >
                <div className="dt-bezel__core dt-step-card">
                  <div className="dt-step-card__top">
                    <strong>{step.no}</strong>
                    <span>{step.phase}</span>
                  </div>
                  <h3>{step.title}</h3>
                  <p>{step.detail}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* ---------- 4. Website Studio FAQs ---------- */}
        <section className="dt-faq dt-wrap" aria-labelledby="dt-faq-title">
          <header className="dt-section-head">
            <p className="dt-kicker" data-dt-reveal>
              <span>04</span> {t("faq.kicker")}
            </p>
            <h2 id="dt-faq-title" className="dt-h2" data-dt-reveal>
              {t("faq.title")}
              <em>{t("faq.titleEmphasis")}</em>
            </h2>
          </header>

          <div className="dt-faq__list">
            {webFaqs.map((item) => (
              <details key={item.q} className="dt-faq-item" data-dt-reveal>
                <summary>
                  <span>{item.q}</span>
                  <i aria-hidden="true" />
                </summary>
                <div className="dt-faq-item__body">{item.a}</div>
              </details>
            ))}
          </div>
        </section>
      </main>

      {/* ---------- Footer ---------- */}
      <footer className="dt-footer">
        <div className="dt-footer__top">
          <p className="dt-footer__big">
            {t("footer.bigLine1")}
            <br />
            <a href="#lets-talk-form">{t("footer.bigLine2")}</a>
          </p>
          <div className="dt-footer__cols">
            <div>
              <h2>{t("footer.colStudio")}</h2>
              <TransitionLink href="/digital">{t("footer.overview")}</TransitionLink>
              <TransitionLink href="/digital#selected-work">{t("footer.selectedWebsites")}</TransitionLink>
              <TransitionLink href="/digital#services">{t("footer.capabilities")}</TransitionLink>
            </div>
            <div>
              <h2>{t("footer.colWorlds")}</h2>
              <TransitionLink href="/">{t("footer.home")}</TransitionLink>
              <TransitionLink href="/mobile-apps">{t("footer.mobileApps")}</TransitionLink>
              <TransitionLink href="/film">{t("footer.filmDoc")}</TransitionLink>
            </div>
            <div>
              <h2>{t("footer.colDirect")}</h2>
              <a href={`mailto:${content.email}`}>{content.email}</a>
              <TransitionLink href="/about">{t("footer.aboutMe")}</TransitionLink>
            </div>
          </div>
        </div>
        <div className="dt-footer__base">
          <span>
            © {new Date().getFullYear()} {content.brand}
          </span>
          <span>{t("footer.tagline")}</span>
        </div>
      </footer>
    </div>
  );
}
