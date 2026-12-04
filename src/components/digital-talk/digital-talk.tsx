"use client";
import Image from "next/image";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { TransitionLink } from "@/components/navigation";
import { LanguageSwitcher } from "@/components/language-switcher";
import { TurnstileWidget, type TurnstileHandle } from "@/components/turnstile-widget";
import { content, websitePreviews } from "@/content/portfolio";
import { BlueprintCanvas } from "./blueprint-canvas";
import "./digital-talk.css";

const webInterests = [
  {
    value: "Brand or company website",
    stack: "Next.js / Custom WordPress · Editorial UI · Motion",
  },
  {
    value: "Custom web application",
    stack: "React / Next.js · API & State Architecture · Cloud",
  },
  {
    value: "Landing page & motion",
    stack: "High-Conversion Story · GSAP / Scroll Choreography",
  },
  {
    value: "E-commerce experience",
    stack: "Storefront UX · Fast Checkout · Product Storytelling",
  },
  {
    value: "Website redesign & speed",
    stack: "UX Audit · Visual Overhaul · Core Web Vitals",
  },
  {
    value: "WordPress / CMS platform",
    stack: "Custom Theme · Structured Publishing · Easy Editing",
  },
  {
    value: "Web & mobile apps",
    stack: "Unified Web Platform + Native iOS & Android",
  },
] as const;

const scaleOptions = [
  "Single flagship page",
  "3–6 core pages",
  "Full platform / multi-page",
  "Not sure yet",
] as const;

const timelineOptions = [
  "ASAP",
  "1–3 months",
  "3–6 months",
  "Just exploring",
] as const;

const studioSteps = [
  {
    no: "01",
    phase: "Day 1",
    title: "Direct discovery & direction",
    detail:
      "I review your goals, audience and references personally, then we align on scope, platform choice and visual ambition in one focused conversation.",
  },
  {
    no: "02",
    phase: "Week 1–2",
    title: "Visual identity & interactive prototype",
    detail:
      "Typography, layout rhythm, custom components and motion cues are designed around your brand — never forced into a generic template.",
  },
  {
    no: "03",
    phase: "Build",
    title: "Clean code, responsive & fast",
    detail:
      "Engineered for phones, tablets and wide desktops with accessible markup, crisp motion, SEO foundations and live staging links as we progress.",
  },
  {
    no: "04",
    phase: "Launch",
    title: "Domain, SSL, deployment & handover",
    detail:
      "Production deployment, analytics/search readiness, full ownership of your code and content, plus support as your business grows.",
  },
];

const webFaqs = [
  {
    q: "Do you build custom-coded websites (Next.js / React) or WordPress?",
    a: "Both — I recommend the stack that genuinely fits your team. Next.js and React are ideal for ultra-fast interactive experiences and web applications; custom WordPress builds work great when your team wants familiar day-to-day content publishing.",
  },
  {
    q: "Can you redesign an existing website without losing our domain or emails?",
    a: "Yes. Your new site is built and reviewed on a private staging link first. When approved, we switch it live cleanly while preserving your domain, SSL and email setup.",
  },
  {
    q: "What if I don’t have final copy or brand photos ready yet?",
    a: "That’s completely normal. I help structure page messaging, hierarchy and art direction — and because I also direct films and photography, we can plan visual assets together if needed.",
  },
  {
    q: "How quickly will I hear back after submitting the form?",
    a: "Usually within 24 hours. Every message goes directly to my inbox and I reply personally with concrete next steps.",
  },
];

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
  const [selectedInterest, setSelectedInterest] = useState<string>(webInterests[0].value);
  const [selectedScale, setSelectedScale] = useState<string>(scaleOptions[1]);
  const [selectedTimeline, setSelectedTimeline] = useState<string>(timelineOptions[1]);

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
    setStatus("Sending your website enquiry…");
    try {
      const result = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(data)),
        signal: AbortSignal.timeout(30000),
      });
      const payload = await result.json();
      setStatus(payload.message || "Please try again or email me directly below.");
      if (result.ok) {
        setSent(true);
        form.reset();
        setSelectedInterest(webInterests[0].value);
        setSelectedScale(scaleOptions[1]);
        setSelectedTimeline(timelineOptions[1]);
      }
    } catch {
      setStatus(
        "The connection was interrupted. Please email me directly, or try again in a moment.",
      );
    } finally {
      setPending(false);
      turnstileRef.current?.reset();
      statusRef.current?.focus({ preventScroll: true });
    }
  }

  const activeSpec =
    webInterests.find((item) => item.value === selectedInterest) || webInterests[0];

  return (
    <div className="dt">
      {/* ---------- Floating Architectural Header ---------- */}
      <header className={`dt-header ${scrolled ? "is-scrolled" : ""} ${menuOpen ? "is-open" : ""}`}>
        <div className="dt-header__bar">
          <TransitionLink href="/" className="dt-wordmark" aria-label="Made by Imran. Home">
            madeby<span>imran.</span>
          </TransitionLink>

          <nav className="dt-nav" aria-label="Website studio navigation">
            <TransitionLink href="/digital">← Website Studio</TransitionLink>
            <TransitionLink href="/digital#selected-work">Selected Websites</TransitionLink>
            <TransitionLink href="/digital#services">Services</TransitionLink>
            <TransitionLink href="/mobile-apps">Mobile Apps</TransitionLink>
            <TransitionLink href="/film">Film</TransitionLink>
          </nav>

          <div className="dt-header__end">
            <LanguageSwitcher />
            <a href="#lets-talk-form" className="dt-btn dt-btn--solid dt-header__cta">
              <span>Start Brief</span>
              <i aria-hidden="true">
                <ArrowUpRight />
              </i>
            </a>
            <button
              type="button"
              className="dt-burger"
              aria-expanded={menuOpen}
              aria-controls="dt-mobile-menu"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              onClick={() => setMenuOpen((v) => !v)}
            >
              <span />
              <span />
            </button>
          </div>
        </div>

        <div id="dt-mobile-menu" className="dt-menu" hidden={!menuOpen}>
          <nav aria-label="Mobile menu">
            {[
              { href: "/digital", label: "Website Studio" },
              { href: "/digital#selected-work", label: "Selected Websites" },
              { href: "/digital#services", label: "Services" },
              { href: "/mobile-apps", label: "Mobile Apps" },
              { href: "/film", label: "Film & Documentary" },
              { href: "/", label: "Home" },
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
                Available for Website Design &amp; Development
              </p>

              <h1 id="dt-hero-heading" className="dt-display">
                Let’s build a website <em>people remember.</em>
              </h1>

              <p className="dt-lede">
                Designed to be felt, engineered to perform. Share what you are planning — a
                brand website, custom web app, or full redesign — and I will reply personally
                within 24 hours with a clear plan.
              </p>

              {/* Live Interactive Spec Ticket */}
              <div className="dt-bezel dt-spec-wrap">
                <div className="dt-bezel__core dt-spec" aria-live="polite">
                  <div className="dt-spec__top">
                    <span>LIVE BRIEF PREVIEW</span>
                    <b>DIRECT TO MAKER</b>
                  </div>
                  <div className="dt-spec__rows">
                    <div>
                      <small>Selected track</small>
                      <strong>{selectedInterest}</strong>
                    </div>
                    <div>
                      <small>Recommended foundation</small>
                      <p>{activeSpec.stack}</p>
                    </div>
                    <div className="dt-spec__pair">
                      <div>
                        <small>Estimated scale</small>
                        <span>{selectedScale}</span>
                      </div>
                      <div>
                        <small>Target launch</small>
                        <span>{selectedTimeline}</span>
                      </div>
                    </div>
                  </div>
                  <div className="dt-spec__tags">
                    <span>Custom Visual Identity</span>
                    <span>Mobile-First</span>
                    <span>Technical SEO</span>
                    <span>100% Code Ownership</span>
                  </div>
                </div>
              </div>

              {/* Direct Contact Information */}
              <div className="dt-contact-list">
                <div className="dt-bezel">
                  <div className="dt-bezel__core dt-contact-card">
                    <div>
                      <small>Direct studio email</small>
                      <a className="dt-contact-card__mail" href={`mailto:${content.email}`}>
                        {content.email}
                      </a>
                    </div>
                    <button
                      type="button"
                      className={`dt-copy ${copied ? "is-copied" : ""}`}
                      onClick={copyEmail}
                      aria-label={`Copy ${content.email}`}
                    >
                      {copied ? "Copied" : "Copy"}
                    </button>
                  </div>
                </div>

                {content.phone && (
                  <div className="dt-bezel">
                    <div className="dt-bezel__core dt-contact-card">
                      <div>
                        <small>Phone</small>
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
                        <small>WhatsApp</small>
                        <a
                          className="dt-contact-card__mail"
                          href={`https://wa.me/${content.whatsapp}`}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          Message on WhatsApp ↗
                        </a>
                      </div>
                    </div>
                  </div>
                )}

                <div className="dt-contact-meta">
                  <div>
                    <small>Regions served</small>
                    <p>Saudi Arabia · GCC · India · Worldwide remote collaboration</p>
                  </div>
                  <div>
                    <small>Response window</small>
                    <p>Personal reply within 24 hours · No agency middlemen</p>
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
                    <span key={s.label}>{s.label} · Soon</span>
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
                      <span className="dt-console__kicker">01 / PROJECT BRIEF</span>
                      <h2 id="dt-form-title">Start a website conversation</h2>
                    </div>
                    <p>No formal specification needed — pick a starting point below.</p>
                  </div>

                  <form
                    onSubmit={handleSubmit}
                    className="dt-form"
                    aria-label="Send a website project enquiry"
                    aria-busy={pending}
                  >
                    <fieldset disabled={pending}>
                      <legend className="sr-only">Your website project enquiry</legend>

                      <div className="dt-field">
                        <span id="dt-interest-label">What are we building? *</span>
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
                              <span>{item.value}</span>
                            </label>
                          ))}
                        </div>
                      </div>

                      <div className="dt-form__split">
                        <div className="dt-field">
                          <span id="dt-scale-label">Estimated scale</span>
                          <div
                            className="dt-chips"
                            role="radiogroup"
                            aria-labelledby="dt-scale-label"
                          >
                            {scaleOptions.map((opt) => (
                              <label key={opt} className="dt-chip">
                                <input
                                  type="radio"
                                  name="scale"
                                  value={opt}
                                  checked={selectedScale === opt}
                                  onChange={() => setSelectedScale(opt)}
                                />
                                <span>{opt}</span>
                              </label>
                            ))}
                          </div>
                        </div>

                        <div className="dt-field">
                          <span id="dt-timeline-label">Target launch</span>
                          <div
                            className="dt-chips"
                            role="radiogroup"
                            aria-labelledby="dt-timeline-label"
                          >
                            {timelineOptions.map((opt) => (
                              <label key={opt} className="dt-chip">
                                <input
                                  type="radio"
                                  name="timeline"
                                  value={opt}
                                  checked={selectedTimeline === opt}
                                  onChange={() => setSelectedTimeline(opt)}
                                />
                                <span>{opt}</span>
                              </label>
                            ))}
                          </div>
                        </div>
                      </div>

                      <div className="dt-form__row">
                        <label className="dt-field">
                          <span>Your name *</span>
                          <input
                            name="name"
                            autoComplete="name"
                            required
                            maxLength={100}
                            placeholder="Your full name"
                          />
                        </label>
                        <label className="dt-field">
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

                      <div className="dt-form__row">
                        <label className="dt-field">
                          <span>Company or current website URL</span>
                          <input
                            name="company"
                            autoComplete="organization"
                            maxLength={120}
                            placeholder="e.g. yourcompany.com (optional)"
                          />
                        </label>
                        <label className="dt-field">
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

                      <label className="dt-field">
                        <span>Tell me about your website &amp; goals *</span>
                        <textarea
                          name="message"
                          required
                          minLength={10}
                          maxLength={5000}
                          rows={4}
                          placeholder="What does your business do, what should the website achieve, and any sites you admire…"
                        />
                      </label>

                      <div className="form-honeypot" aria-hidden="true">
                        <label>
                          Leave this field empty
                          <input name="website" tabIndex={-1} autoComplete="off" />
                        </label>
                      </div>

                      <TurnstileWidget ref={turnstileRef} action="digital-contact" theme="dark" />

                      <div className="dt-form__actions">
                        <button
                          type="submit"
                          className="dt-btn dt-btn--crimson dt-submit"
                        >
                          <span>{pending ? "Sending enquiry…" : "Send website enquiry"}</span>
                          <i aria-hidden="true">
                            <ArrowUpRight />
                          </i>
                        </button>
                        <p className="dt-form__note">
                          Delivered straight to my inbox via encrypted SMTP.
                        </p>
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
                      Prefer direct email? Write to {content.email} ↗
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
                <span>02</span> Published work
              </p>
              <h2 id="dt-proof-title" className="dt-h2" data-dt-reveal>
                Six live platforms <em>in the wild</em>
              </h2>
            </div>
            <TransitionLink href="/digital#selected-work" className="dt-btn dt-btn--ghost" data-dt-reveal>
              <span>Inspect full case studies</span>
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
                    alt={`${project.title} live website preview`}
                    fill
                    sizes="(max-width: 900px) 100vw, 32vw"
                  />
                  <span>Visit live ↗</span>
                </div>
                <div className="dt-proof-card__body">
                  <small>{project.stack.join(" · ")}</small>
                  <strong>{project.title}</strong>
                  <p>{project.category}</p>
                </div>
              </a>
            ))}
          </div>
        </section>

        {/* ---------- 3. How We Move From Brief to Live Domain ---------- */}
        <section className="dt-steps dt-wrap" aria-labelledby="dt-steps-title">
          <header className="dt-section-head">
            <p className="dt-kicker" data-dt-reveal>
              <span>03</span> Collaboration rhythm
            </p>
            <h2 id="dt-steps-title" className="dt-h2" data-dt-reveal>
              What happens <em>after you write</em>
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
              <span>04</span> Common questions
            </p>
            <h2 id="dt-faq-title" className="dt-h2" data-dt-reveal>
              Clarity before <em>we start</em>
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
            Designed to be felt.
            <br />
            <a href="#lets-talk-form">Built to perform.</a>
          </p>
          <div className="dt-footer__cols">
            <div>
              <h2>Website Studio</h2>
              <TransitionLink href="/digital">Overview</TransitionLink>
              <TransitionLink href="/digital#selected-work">Selected Websites</TransitionLink>
              <TransitionLink href="/digital#services">Capabilities</TransitionLink>
            </div>
            <div>
              <h2>More Worlds</h2>
              <TransitionLink href="/">Home</TransitionLink>
              <TransitionLink href="/mobile-apps">Mobile Apps</TransitionLink>
              <TransitionLink href="/film">Film &amp; Documentary</TransitionLink>
            </div>
            <div>
              <h2>Direct</h2>
              <a href={`mailto:${content.email}`}>{content.email}</a>
              <TransitionLink href="/about">About Me</TransitionLink>
            </div>
          </div>
        </div>
        <div className="dt-footer__base">
          <span>
            © {new Date().getFullYear()} {content.brand}
          </span>
          <span>Website Design · Full-Stack Engineering · Motion</span>
        </div>
      </footer>
    </div>
  );
}
