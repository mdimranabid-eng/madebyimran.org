"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import { useTranslations } from "next-intl";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Link } from "@/i18n/navigation";
import { LanguageSwitcher } from "@/components/language-switcher";
import { LiquidGallery } from "./liquid-gallery";
import { content, websitePreviews, type CaseStudy } from "@/content/portfolio";
import "./digital-studio/digital-studio.css";

gsap.registerPlugin(ScrollTrigger);

const em = (chunks: React.ReactNode) => <em>{chunks}</em>;

function ArrowUpRight({ size = 14 }: { size?: number }) {
  return (
    <svg
      viewBox="0 0 16 16"
      width={size}
      height={size}
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M4 12 12 4M5.5 4H12v6.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function trackSpotlight(e: ReactPointerEvent<HTMLElement>) {
  const rect = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", `${e.clientX - rect.left}px`);
  e.currentTarget.style.setProperty("--my", `${e.clientY - rect.top}px`);
}

function ProjectShowcaseCard({
  project,
  index,
}: {
  project: CaseStudy;
  index: number;
}) {
  const tWork = useTranslations("digital.work");
  const tCases = useTranslations("cases.projects");
  const previews = websitePreviews[project.slug] ?? [
    { src: project.screenshots[0], label: "Home", url: project.live },
  ];
  const [viewIndex, setViewIndex] = useState(0);
  const [tab, setTab] = useState<"ux" | "tech" | "value">("ux");

  const activePreview = previews[viewIndex] ?? previews[0];
  const hostname = new URL(project.live).hostname.replace(/^www\./, "");

  const locTitle = project.title;
  const locCategory = tCases(`${project.slug}.category`);
  const locPurpose = tCases(`${project.slug}.purpose`);
  const locExperience = tCases.raw(`${project.slug}.experience`) as {
    title: string;
    detail: string;
  }[];
  const locImplementation = tCases.raw(`${project.slug}.implementation`) as {
    title: string;
    detail: string;
  }[];
  const locValue = tCases.raw(`${project.slug}.value`) as string[];

  return (
    <article className="ds-project" id={`project-${project.slug}`}>
      <div className="wx-bezel" onPointerMove={trackSpotlight}>
        <div className="wx-bezel__core wx-project-shell">
          {/* Studio Browser Column */}
          <div className="wx-browser-col">
            <div className="wx-browser">
              <div className="wx-browser__bar">
                <div className="wx-browser__dots" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </div>

                <div className="wx-browser__url" title={activePreview.url}>
                  <b aria-hidden="true" />
                  <span>{hostname}</span>
                </div>

                {previews.length > 1 && (
                  <div
                    className="wx-view-switch"
                    role="group"
                    aria-label={tWork("viewsAria", { title: locTitle })}
                  >
                    {previews.map((view, idx) => (
                      <button
                        key={view.label}
                        type="button"
                        className={viewIndex === idx ? "is-active" : ""}
                        onClick={() => setViewIndex(idx)}
                      >
                        {view.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <a
                className="ds-project-image"
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={tWork("openLiveAria", { title: locTitle })}
              >
                <Image
                  src={activePreview.src}
                  alt={`${locTitle} — ${activePreview.label}`}
                  width={1440}
                  height={1000}
                  loading={index < 2 ? "eager" : "lazy"}
                  sizes="(max-width: 1080px) 92vw, 56vw"
                />
                <span className="wx-live-pill">
                  <span>{tWork("visitLive")}</span>
                  <ArrowUpRight size={13} />
                </span>
              </a>
            </div>
          </div>

          {/* Interactive Case Study Inspector Column */}
          <div className="wx-case-col ds-project-copy">
            <div>
              <div className="wx-case-meta">
                <span className="wx-case-num">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="wx-case-cat">{locCategory}</span>
              </div>

              <h3 className="wx-case-title">{locTitle}</h3>
              <p className="wx-case-desc">{locPurpose}</p>
            </div>

            <div className="wx-inspector">
              <div
                className="wx-inspector__tabs"
                role="tablist"
                aria-label={tWork("tabsAria", { title: locTitle })}
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={tab === "ux"}
                  className={tab === "ux" ? "is-active" : ""}
                  onClick={() => setTab("ux")}
                >
                  {tWork("tabs.ux")}
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={tab === "tech"}
                  className={tab === "tech" ? "is-active" : ""}
                  onClick={() => setTab("tech")}
                >
                  {tWork("tabs.tech")}
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={tab === "value"}
                  className={tab === "value" ? "is-active" : ""}
                  onClick={() => setTab("value")}
                >
                  {tWork("tabs.value")}
                </button>
              </div>

              {tab === "ux" && (
                <ul className="wx-inspector__list">
                  {locExperience.map((item) => (
                    <li key={item.title}>
                      <strong>{item.title}:</strong> {item.detail}
                    </li>
                  ))}
                </ul>
              )}

              {tab === "tech" && (
                <ul className="wx-inspector__list">
                  {locImplementation.map((item) => (
                    <li key={item.title}>
                      <strong>{item.title}:</strong> {item.detail}
                    </li>
                  ))}
                </ul>
              )}

              {tab === "value" && (
                <ul className="wx-inspector__list">
                  {locValue.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              )}
            </div>

            <div className="wx-case-foot">
              <div className="wx-stack-pills" aria-label={tWork("stackAria")}>
                {project.stack.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>

              <a
                className="wx-domain-link"
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>{hostname}</span>
                <ArrowUpRight size={12} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

export function DigitalStudio() {
  const t = useTranslations("digital");
  const tCases = useTranslations("cases.projects");
  const root = useRef<HTMLElement>(null);
  const progressFillRef = useRef<HTMLDivElement>(null);
  const [tickerPaused, setTickerPaused] = useState(false);
  const [activeLayer, setActiveLayer] = useState(0);
  const [anatomyPaused, setAnatomyPaused] = useState(false);

  const stackMarquee = t.raw("ticker.items") as string[];
  const studioStats = t.raw("manifesto.stats") as {
    label: string;
    value: string;
    detail: string;
  }[];
  const serviceCards = t.raw("services.cards") as {
    kicker: string;
    title: string;
    copy: string;
    tags: string[];
  }[];
  const anatomyLayers = t.raw("anatomy.layers") as {
    tag: string;
    title: string;
    detail: string;
  }[];
  const pipelineSteps = t.raw("process.steps") as {
    phase: string;
    title: string;
    detail: string;
    deliverable: string;
  }[];
  const studioFaqs = t.raw("faq.items") as { q: string; a: string }[];

  // Horizontal auto-cycle on the Website Anatomy layers when reduced motion is off
  useEffect(() => {
    if (anatomyPaused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      setActiveLayer((prev) => (prev + 1) % anatomyLayers.length);
    }, 3600);
    return () => window.clearInterval(id);
  }, [anatomyPaused, anatomyLayers.length]);

  // GPU-composited top scroll progress bar
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const fill = progressFillRef.current;
      if (!fill) return;
      const max = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight,
      );
      const ratio = Math.min(1, Math.max(0, window.scrollY / max));
      fill.style.setProperty("--wx-progress", ratio.toFixed(4));
    };
    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      if (raf) window.cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  useGSAP(
    () => {
      const media = gsap.matchMedia();

      ScrollTrigger.create({
        trigger: root.current,
        start: "top -90",
        end: "bottom top",
        toggleClass: { targets: ".ds-header", className: "is-scrolled" },
      });

      media.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".ds-wordmark, .ds-topnav > *, .ds-intro-note", {
          opacity: 0,
          y: 14,
          duration: 0.65,
          stagger: 0.035,
          ease: "power3.out",
        });

        gsap.utils.toArray<HTMLElement>("[data-wx-reveal]").forEach((el) => {
          gsap.from(el, {
            opacity: 0,
            y: 42,
            duration: 0.9,
            ease: "power3.out",
            scrollTrigger: {
              trigger: el,
              start: "top 88%",
              once: true,
            },
          });
        });

        gsap.from(".wx-stats-grid > .wx-bezel", {
          opacity: 0,
          y: 34,
          scale: 0.96,
          duration: 0.8,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".wx-stats-grid",
            start: "top 88%",
            once: true,
          },
        });

        gsap.from(".wx-bento > .wx-bezel", {
          opacity: 0,
          y: 46,
          scale: 0.97,
          duration: 0.85,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".wx-bento",
            start: "top 85%",
            once: true,
          },
        });

        gsap.utils.toArray<HTMLElement>(".ds-project").forEach((project) => {
          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: project,
              start: "top 88%",
              end: "top 35%",
              scrub: 0.55,
            },
          });
          tl.fromTo(
            project.querySelector(".wx-browser-col"),
            { y: 52, scale: 0.95, opacity: 0.35 },
            { y: 0, scale: 1, opacity: 1, ease: "none" },
            0,
          ).fromTo(
            project.querySelector(".wx-case-col"),
            { y: 36, opacity: 0.25 },
            { y: 0, opacity: 1, ease: "none" },
            0.05,
          );
        });

        gsap.fromTo(
          ".wx-pipeline__fill",
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: "none",
            scrollTrigger: {
              trigger: ".wx-pipeline",
              start: "top 80%",
              end: "bottom 45%",
              scrub: 0.5,
            },
          },
        );

        gsap.from(".wx-pipeline__grid > .wx-bezel", {
          opacity: 0,
          y: 36,
          duration: 0.8,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".wx-pipeline__grid",
            start: "top 85%",
            once: true,
          },
        });
      });

      return () => media.revert();
    },
    { scope: root },
  );

  return (
    <main id="main-content" ref={root} className="digital-page ds-page wx-studio">
      <div className="wx-scroll-bar" aria-hidden="true">
        <div ref={progressFillRef} className="wx-scroll-bar__fill" />
      </div>

      {/* PINNED HERO WITH UNTOUCHED FLOWING <LiquidGallery /> */}
      <div className="ds-pinned-hero">
        <div className="wx-hero-aura" aria-hidden="true">
          <div className="wx-hero-orb wx-hero-orb--crimson" />
          <div className="wx-hero-orb wx-hero-orb--gold" />
          <div className="wx-hero-grid" />
        </div>

        <header className="ds-header">
          <Link
            className="ds-wordmark"
            href="/"
            aria-label="Made by Imran. Home"
          >
            <svg
              viewBox="0 0 64 64"
              width="28"
              height="28"
              aria-hidden="true"
              focusable="false"
            >
              <path
                d="M8 48V22h9v6c4-10 16-10 20 0 5-10 19-7 19 4v16h-9V34c0-7-10-7-10 0v14h-9V34c0-7-11-7-11 0v14Z"
                fill="currentColor"
              />
              <circle cx="52" cy="12" r="5" fill="#ff3b2f" />
            </svg>
            madeby<span>imran.</span>
          </Link>

          <nav className="ds-topnav" aria-label={t("nav.aria")}>
            <a href="#selected-work">{t("nav.projects")}</a>
            <a href="#services">{t("nav.services")}</a>
            <a href="#process">{t("nav.process")}</a>
            <Link href="/film">{t("nav.film")}</Link>
            <Link href="/mobile-apps">{t("nav.mobileApps")}</Link>
            <LanguageSwitcher />
            <Link href="/digital/lets-talk" className="wx-nav-cta">
              <span>{t("nav.letsTalk")}</span>
              <i aria-hidden="true">
                <ArrowUpRight size={12} />
              </i>
            </Link>
          </nav>
        </header>

        <section className="ds-hero" aria-label={t("hero.aria")}>
          <div className="ds-intro-note">
            <span className="ds-status" />
            {t("hero.introNote")}
          </div>

          <h1 className="ds-accessible-title" data-entry-heading>
            {t("hero.accessibleTitle")}
          </h1>

          {/* STRICTLY PRESERVED FLOWING WEBSITE GALLERY */}
          <LiquidGallery />

          <div className="ds-hero-bottom">
            <span>{t("hero.bottomLeft")}</span>
            <a href="#selected-work" aria-label={t("hero.bottomAria")}>
              ↓
            </a>
            <span>{t("hero.bottomRight")}</span>
          </div>
        </section>
      </div>

      {/* OVERLAPPING ARCHITECTURAL STUDIO SHEET */}
      <div className="ds-content-sheet">
        {/* 1. Kinetic Stack Marquee */}
        <div className="wx-ticker-bar">
          <div className="wx-ticker-bar__inner">
            <div className="wx-ticker-viewport" aria-label={t("ticker.aria")}>
              <div
                className={`wx-ticker-track ${tickerPaused ? "is-paused" : ""}`}
              >
                {[0, 1].map((copy) => (
                  <ul
                    key={copy}
                    className="wx-ticker-list"
                    aria-hidden={copy === 1 ? true : undefined}
                  >
                    {stackMarquee.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                ))}
              </div>
            </div>

            <button
              type="button"
              className="wx-ticker-pause"
              onClick={() => setTickerPaused((p) => !p)}
              aria-label={
                tickerPaused ? t("ticker.playAria") : t("ticker.pauseAria")
              }
            >
              {tickerPaused ? t("ticker.play") : t("ticker.pause")}
            </button>
          </div>
        </div>

        {/* 2. Studio Manifesto & Telemetry */}
        <section
          className="wx-sec wx-wrap"
          aria-labelledby="wx-manifesto-heading"
        >
          <div className="wx-manifesto" data-wx-reveal>
            <div>
              <p className="wx-kicker">
                <span>01</span> {t("manifesto.kicker")}
              </p>
              <h2 id="wx-manifesto-heading" className="wx-manifesto__quote">
                {t.rich("manifesto.quote", { em })}
              </h2>
            </div>

            <div className="wx-manifesto__side">
              <p className="wx-lede">{t("manifesto.lede")}</p>
              <div>
                <Link href="/digital/lets-talk" className="wx-btn wx-btn--solid">
                  <span>{t("manifesto.cta")}</span>
                  <span className="wx-btn__icon" aria-hidden="true">
                    <ArrowUpRight />
                  </span>
                </Link>
              </div>
            </div>
          </div>

          <div className="wx-stats-grid">
            {studioStats.map((stat) => (
              <div
                key={stat.label}
                className="wx-bezel"
                onPointerMove={trackSpotlight}
              >
                <div className="wx-bezel__core wx-stat-card">
                  <small>{stat.label}</small>
                  <strong>{stat.value}</strong>
                  <span>{stat.detail}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 3. Asymmetrical Bento Capabilities (#services) */}
        <section
          id="services"
          className="wx-sec wx-wrap"
          aria-labelledby="wx-services-heading"
        >
          <div className="wx-head-split" data-wx-reveal>
            <div>
              <p className="wx-kicker">
                <span>02</span> {t("services.kicker")}
              </p>
              <h2 id="wx-services-heading" className="wx-h2">
                {t.rich("services.heading", { em })}
              </h2>
            </div>
            <p className="wx-lede">{t("services.lede")}</p>
          </div>

          <div className="wx-bento">
            <article
              className="wx-bezel wx-bento__item--7"
              onPointerMove={trackSpotlight}
            >
              <div className="wx-bezel__core wx-bento-card">
                <div className="wx-bento-stage" aria-hidden="true">
                  <div className="wx-stage-wire">
                    <div className="wx-stage-wire__bar">
                      <i />
                      <i />
                      <i />
                      <span>BESPOKEGRID · 1440PX</span>
                    </div>
                    <div className="wx-stage-wire__grid">
                      <div className="wx-wire-hero">
                        <small>01 · VISUAL IDENTITY</small>
                        <b>Editorial Brand Home</b>
                      </div>
                      <div className="wx-wire-side">
                        <div className="wx-wire-pill">
                          <span>Typography</span>
                          <em>AA+</em>
                        </div>
                        <div className="wx-wire-pill">
                          <span>Conversion</span>
                          <em>Direct</em>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="wx-bento-copy">
                  <small>{serviceCards[0].kicker}</small>
                  <h3>{serviceCards[0].title}</h3>
                  <p>{serviceCards[0].copy}</p>
                  <div className="wx-tag-row">
                    {serviceCards[0].tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                </div>
              </div>
            </article>

            <article
              className="wx-bezel wx-bento__item--5"
              onPointerMove={trackSpotlight}
            >
              <div className="wx-bezel__core wx-bento-card">
                <div className="wx-bento-stage" aria-hidden="true">
                  <div className="wx-stage-nodes">
                    <div className="wx-node">
                      <small>Client</small>
                      <strong>React UI</strong>
                    </div>
                    <span className="wx-node-beam" />
                    <div className="wx-node wx-node--center">
                      <small>Engine</small>
                      <strong>Next.js / API</strong>
                    </div>
                    <span className="wx-node-beam" />
                    <div className="wx-node">
                      <small>Data</small>
                      <strong>Cloud / CMS</strong>
                    </div>
                  </div>
                </div>

                <div className="wx-bento-copy">
                  <small>{serviceCards[1].kicker}</small>
                  <h3>{serviceCards[1].title}</h3>
                  <p>{serviceCards[1].copy}</p>
                  <div className="wx-tag-row">
                    {serviceCards[1].tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                </div>
              </div>
            </article>

            <article
              className="wx-bezel wx-bento__item--5"
              onPointerMove={trackSpotlight}
            >
              <div className="wx-bezel__core wx-bento-card">
                <div className="wx-bento-stage" aria-hidden="true">
                  <div className="wx-stage-curve">
                    <svg viewBox="0 0 260 90" fill="none">
                      <path
                        d="M12 78 C 82 78, 92 14, 248 14"
                        stroke="rgba(255,255,255,0.14)"
                        strokeWidth="2"
                        strokeDasharray="4 4"
                      />
                      <path
                        d="M12 78 C 76 76, 86 14, 248 14"
                        stroke="url(#wxCurveGrad)"
                        strokeWidth="3"
                        strokeLinecap="round"
                      />
                      <g className="wx-curve-dot">
                        <circle cx="188" cy="17" r="7" fill="#ff3b2f" />
                        <circle
                          cx="188"
                          cy="17"
                          r="13"
                          stroke="rgba(255,59,47,0.45)"
                          strokeWidth="1.5"
                        />
                      </g>
                      <defs>
                        <linearGradient
                          id="wxCurveGrad"
                          x1="12"
                          y1="78"
                          x2="248"
                          y2="14"
                          gradientUnits="userSpaceOnUse"
                        >
                          <stop stopColor="#ff3b2f" />
                          <stop offset="0.6" stopColor="#ff8266" />
                          <stop offset="1" stopColor="#e8c59b" />
                        </linearGradient>
                      </defs>
                    </svg>
                    <div className="wx-curve-meta">
                      <span>cubic-bezier(0.32, 0.72, 0, 1)</span>
                      <b>60 FPS GPU</b>
                    </div>
                  </div>
                </div>

                <div className="wx-bento-copy">
                  <small>{serviceCards[2].kicker}</small>
                  <h3>{serviceCards[2].title}</h3>
                  <p>{serviceCards[2].copy}</p>
                  <div className="wx-tag-row">
                    {serviceCards[2].tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                </div>
              </div>
            </article>

            <article
              className="wx-bezel wx-bento__item--7"
              onPointerMove={trackSpotlight}
            >
              <div className="wx-bezel__core wx-bento-card">
                <div className="wx-bento-stage" aria-hidden="true">
                  <div className="wx-stage-vitals">
                    <div className="wx-vital">
                      <strong>Fast</strong>
                      <span>Core Vitals</span>
                    </div>
                    <div className="wx-vital">
                      <strong>WCAG</strong>
                      <span>Accessible</span>
                    </div>
                    <div className="wx-vital">
                      <strong>SSL</strong>
                      <span>Edge Ready</span>
                    </div>
                  </div>
                </div>

                <div className="wx-bento-copy">
                  <small>{serviceCards[3].kicker}</small>
                  <h3>{serviceCards[3].title}</h3>
                  <p>{serviceCards[3].copy}</p>
                  <div className="wx-tag-row">
                    {serviceCards[3].tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          </div>
        </section>

        {/* 4. Selected Websites Showcase (#selected-work) */}
        <section
          id="selected-work"
          className="ds-work"
          tabIndex={-1}
          aria-labelledby="wx-work-heading"
        >
          <div className="wx-wrap">
            <div className="wx-head-split" data-wx-reveal>
              <div>
                <p className="wx-kicker">
                  <span>03</span> {t("work.kicker")}
                </p>
                <h2 id="wx-work-heading" className="wx-h2">
                  {t.rich("work.heading", { em })}
                </h2>
              </div>
              <p className="wx-lede">{t("work.lede")}</p>
            </div>

            <div className="wx-work-toolbar" data-wx-reveal>
              <nav className="wx-jump-nav" aria-label={t("work.jumpAria")}>
                {content.cases.map((project, index) => (
                  <a
                    key={project.slug}
                    className="wx-jump-pill"
                    href={`#project-${project.slug}`}
                  >
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    {project.title}
                  </a>
                ))}
              </nav>

              <Link href="/digital/lets-talk" className="wx-btn wx-btn--ghost">
                <span>{t("work.discussCta")}</span>
                <span className="wx-btn__icon" aria-hidden="true">
                  <ArrowUpRight size={13} />
                </span>
              </Link>
            </div>

            <div className="wx-project-stack">
              {content.cases.map((project, index) => (
                <ProjectShowcaseCard
                  key={project.slug}
                  project={project}
                  index={index}
                />
              ))}
            </div>
          </div>
        </section>

        {/* 5. Interactive Horizontal Website Anatomy Stage */}
        <section
          className="wx-sec wx-wrap"
          aria-labelledby="wx-anatomy-heading"
        >
          <div className="wx-head-split" data-wx-reveal>
            <div>
              <p className="wx-kicker">
                <span>04</span> {t("anatomy.kicker")}
              </p>
              <h2 id="wx-anatomy-heading" className="wx-h2">
                {t.rich("anatomy.heading", { em })}
              </h2>
            </div>
            <p className="wx-lede">{t("anatomy.lede")}</p>
          </div>

          <div
            className="wx-anatomy"
            onPointerEnter={() => setAnatomyPaused(true)}
            onPointerLeave={() => setAnatomyPaused(false)}
          >
            <div className="wx-anatomy__visual" data-wx-reveal>
              <div className="wx-bezel" onPointerMove={trackSpotlight}>
                <div className="wx-bezel__core wx-iso-stage">
                  <div
                    className="wx-iso-stack"
                    role="group"
                    aria-label={t("anatomy.stackAria")}
                  >
                    {anatomyLayers.map((layer, idx) => {
                      const no = String(idx + 1).padStart(2, "0");
                      return (
                        <button
                          key={no}
                          type="button"
                          className={`wx-iso-layer ${activeLayer === idx ? "is-active" : ""} ${activeLayer === idx && !anatomyPaused ? "is-ticking" : ""}`}
                          onClick={() => setActiveLayer(idx)}
                          onPointerEnter={() => setActiveLayer(idx)}
                        >
                          <strong>{layer.title}</strong>
                          <span>{t("anatomy.layerLabel", { no })}</span>
                        </button>
                      );
                    })}
                  </div>
                  <p className="wx-iso-caption">
                    {t("anatomy.activeCaption", {
                      no: String(activeLayer + 1).padStart(2, "0"),
                      tag: anatomyLayers[activeLayer]?.tag ?? "",
                    })}
                  </p>
                </div>
              </div>
            </div>

            <div className="wx-anatomy__cards">
              {anatomyLayers.map((layer, idx) => {
                const no = String(idx + 1).padStart(2, "0");
                return (
                  <div
                    key={no}
                    className={`wx-bezel ${activeLayer === idx ? "is-active-layer" : ""}`}
                    onPointerMove={trackSpotlight}
                    onPointerEnter={() => setActiveLayer(idx)}
                    onClick={() => setActiveLayer(idx)}
                  >
                    <div className="wx-bezel__core wx-layer-card">
                      <div className="wx-layer-card__top">
                        <span>{t("anatomy.layerPrefix", { no })}</span>
                        <small>{layer.tag}</small>
                      </div>
                      <h3>{layer.title}</h3>
                      <p>{layer.detail}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 6. Scroll-Scrubbed 4-Phase Process (#process) */}
        <section
          id="process"
          className="wx-sec wx-wrap"
          aria-labelledby="wx-process-heading"
        >
          <div className="wx-head-split" data-wx-reveal>
            <div>
              <p className="wx-kicker">
                <span>05</span> {t("process.kicker")}
              </p>
              <h2 id="wx-process-heading" className="wx-h2">
                {t.rich("process.heading", { em })}
              </h2>
            </div>
            <p className="wx-lede">{t("process.lede")}</p>
          </div>

          <div className="wx-pipeline">
            <div className="wx-pipeline__rail" aria-hidden="true">
              <div className="wx-pipeline__fill" />
            </div>

            <div className="wx-pipeline__grid">
              {pipelineSteps.map((step, idx) => (
                <article
                  key={step.title}
                  className="wx-bezel"
                  onPointerMove={trackSpotlight}
                >
                  <div className="wx-bezel__core wx-step-card">
                    <div>
                      <div className="wx-step-card__head">
                        <span className="wx-step-no">
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        <span className="wx-step-phase">{step.phase}</span>
                      </div>
                      <h3 style={{ marginTop: 20 }}>{step.title}</h3>
                      <p>{step.detail}</p>
                    </div>
                    <div className="wx-step-deliverable">{step.deliverable}</div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 7. Studio FAQ Accordion */}
        <section className="wx-sec wx-wrap" aria-labelledby="wx-faq-heading">
          <div className="wx-faq-grid">
            <div data-wx-reveal>
              <p className="wx-kicker">
                <span>06</span> {t("faq.kicker")}
              </p>
              <h2 id="wx-faq-heading" className="wx-h2">
                {t.rich("faq.heading", { em })}
              </h2>
              <p className="wx-lede" style={{ marginTop: 18 }}>
                {t("faq.lede")}
              </p>
            </div>

            <div className="wx-faq-list" data-wx-reveal>
              {studioFaqs.map((faq) => (
                <div
                  key={faq.q}
                  className="wx-bezel"
                  onPointerMove={trackSpotlight}
                >
                  <details className="wx-bezel__core wx-faq-item">
                    <summary>
                      <span>{faq.q}</span>
                      <span className="wx-faq-plus" aria-hidden="true" />
                    </summary>
                    <div className="wx-faq-body">{faq.a}</div>
                  </details>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 8. Monumental Closing CTA & Footer (#contact) */}
        <section
          id="contact"
          className="ds-contact wx-wrap"
          aria-labelledby="wx-close-heading"
        >
          <div
            className="wx-bezel"
            onPointerMove={trackSpotlight}
            data-wx-reveal
          >
            <div className="wx-bezel__core wx-cta-box">
              <p className="wx-kicker">
                <span>07</span> {t("closing.kicker")}
              </p>
              <h2 id="wx-close-heading" className="wx-display">
                {t.rich("closing.heading", { em })}
              </h2>
              <p className="wx-lede" style={{ marginTop: 20 }}>
                {t("closing.lede")}
              </p>

              <div className="wx-cta-actions">
                <Link
                  href="/digital/lets-talk"
                  className="wx-btn wx-btn--solid ds-contact-button"
                >
                  <span>{t("closing.cta")}</span>
                  <span className="wx-btn__icon" aria-hidden="true">
                    <ArrowUpRight />
                  </span>
                </Link>

                <a
                  href={`mailto:${content.email}`}
                  className="wx-btn wx-btn--ghost"
                >
                  <span>{content.email}</span>
                  <span className="wx-btn__icon" aria-hidden="true">
                    <ArrowUpRight />
                  </span>
                </a>
              </div>
            </div>
          </div>

          <footer className="wx-footer">
            <div className="wx-footer__top">
              <div className="wx-footer__brand">
                <Link href="/" className="wx-footer-wordmark">
                  <svg
                    viewBox="0 0 64 64"
                    width="24"
                    height="24"
                    aria-hidden="true"
                    focusable="false"
                  >
                    <path
                      d="M8 48V22h9v6c4-10 16-10 20 0 5-10 19-7 19 4v16h-9V34c0-7-10-7-10 0v14h-9V34c0-7-11-7-11 0v14Z"
                      fill="currentColor"
                    />
                    <circle cx="52" cy="12" r="5" fill="#ff3b2f" />
                  </svg>
                  madeby<span>imran.</span>
                </Link>
                <p>{t("footer.tagline")}</p>
              </div>

              <div className="wx-footer__cols">
                <div>
                  <h3>{t("footer.studio")}</h3>
                  <a href="#selected-work">{t("footer.selected")}</a>
                  <a href="#services">{t("footer.capabilities")}</a>
                  <a href="#process">{t("footer.process")}</a>
                  <Link href="/digital/lets-talk">{t("nav.letsTalk")}</Link>
                </div>
                <div>
                  <h3>{t("footer.allWorlds")}</h3>
                  <Link href="/">{t("footer.home")}</Link>
                  <Link href="/film">{t("footer.film")}</Link>
                  <Link href="/mobile-apps">{t("footer.mobile")}</Link>
                  <Link href="/about">{t("footer.about")}</Link>
                </div>
                <div>
                  <h3>{t("footer.direct")}</h3>
                  <Link href="/digital/lets-talk">{t("footer.brief")}</Link>
                  <a href={`mailto:${content.email}`}>{content.email}</a>
                </div>
              </div>
            </div>

            <div className="wx-footer__base">
              <span>
                © {new Date().getFullYear()} {content.brand}
              </span>
              <span>{t("footer.credit")}</span>
            </div>
          </footer>
        </section>
      </div>
    </main>
  );
}
