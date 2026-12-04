"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { LiquidGallery } from "./liquid-gallery";
import { content, websitePreviews, type CaseStudy } from "@/content/portfolio";
import "./digital-studio/digital-studio.css";

gsap.registerPlugin(ScrollTrigger);

const stackMarquee = [
  "Next.js App Router",
  "React 19",
  "TypeScript",
  "Custom WordPress",
  "GSAP Choreography",
  "ScrollTrigger",
  "Tailwind CSS",
  "Firebase & Cloud APIs",
  "Core Web Vitals",
  "WCAG Accessibility",
  "Responsive Design Systems",
  "Zero-Downtime Launch",
];

const studioStats = [
  {
    label: "Published Work",
    value: "06",
    detail: "Live production websites & browser applications across industries",
  },
  {
    label: "Accountability",
    value: "1 : 1",
    detail: "Direct collaboration with the designer & engineer building your site",
  },
  {
    label: "Craft Standard",
    value: "60 fps",
    detail: "GPU-composited motion paired with full reduced-motion support",
  },
  {
    label: "Response Window",
    value: "< 24h",
    detail: "Personal project review and clear architectural next steps",
  },
];

const anatomyLayers = [
  {
    no: "01",
    tag: "First 3 Seconds",
    title: "Unmistakable visual hook",
    detail:
      "Before a visitor reads a paragraph, atmosphere, typography and spatial rhythm establish authority. Your brand looks custom-engineered rather than pulled from a template.",
  },
  {
    no: "02",
    tag: "Story Architecture",
    title: "Clarity that guides decisions",
    detail:
      "Every scroll beat answers the exact question in your buyer’s mind — what you do, why it matters, and how your offering fits their brief without cognitive clutter.",
  },
  {
    no: "03",
    tag: "Interactive Proof",
    title: "Tactile product & work showcases",
    detail:
      "Live previews, interactive states and structured case studies let prospective clients experience your quality firsthand instead of taking claims on faith.",
  },
  {
    no: "04",
    tag: "Conversion Engine",
    title: "Frictionless path to enquiry",
    detail:
      "Fast load times, thumb-friendly mobile layouts and purposeful Let’s Talk touchpoints turn attention into qualified conversations.",
  },
];

const pipelineSteps = [
  {
    no: "01",
    phase: "Day 1",
    title: "Discovery & direction",
    detail:
      "We align on your business goals, audience, content structure and ideal technical stack — Next.js, React or custom WordPress — in one direct conversation.",
    deliverable: "Sitemap · Stack choice · Clear scope",
  },
  {
    no: "02",
    phase: "Week 1–2",
    title: "Visual system & prototype",
    detail:
      "Bespoke typography, colour architecture, component states and motion cues are crafted around your identity before full engineering locks in.",
    deliverable: "Art direction · Interactive layouts",
  },
  {
    no: "03",
    phase: "Build Sprints",
    title: "Clean code & staging previews",
    detail:
      "Responsive layouts, interactive workflows, CMS or API integrations and scroll choreography built cleanly — with a live private link to review on your own devices.",
    deliverable: "Live staging URL · Mobile & 4K QA",
  },
  {
    no: "04",
    phase: "Go-Live",
    title: "Speed, SSL & launch handover",
    detail:
      "Performance tuning, accessibility verification, metadata/OpenGraph polish, zero-downtime domain launch and complete ownership of your codebase.",
    deliverable: "Production deploy · Full ownership",
  },
];

const studioFaqs = [
  {
    q: "Do you build custom-coded sites (Next.js / React) or WordPress?",
    a: "Both — I recommend whichever genuinely serves your goals. Next.js and React are ideal for ultra-fast flagship sites, rich motion and interactive web applications; custom WordPress themes are great when your team wants familiar day-to-day content publishing without template bloat.",
  },
  {
    q: "Can you redesign our existing website without disrupting email or SEO?",
    a: "Yes. Everything is designed, engineered and tested on a private staging link first. When you approve the final build, we cut over cleanly while preserving your domain, DNS/MX email records, SSL and URL redirects.",
  },
  {
    q: "How do you handle mobile phones, tablets and large 4K displays?",
    a: "Responsiveness is engineered from the ground up rather thanpatched at the end. Complex desktop compositions adapt into clean, thumb-friendly mobile journeys with generous touch targets and fast asset loading.",
  },
  {
    q: "What if we don’t have final copywriting or brand visuals ready yet?",
    a: "That is very common. I help structure your page hierarchy and messaging so the story reads clearly — and because I also direct films and visual media, we can coordinate custom imagery or video loops if your site needs them.",
  },
];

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
  const previews = websitePreviews[project.slug] ?? [
    { src: project.screenshots[0], label: "Home", url: project.live },
  ];
  const [viewIndex, setViewIndex] = useState(0);
  const [tab, setTab] = useState<"ux" | "tech" | "value">("ux");

  const activePreview = previews[viewIndex] ?? previews[0];
  const hostname = new URL(project.live).hostname.replace(/^www\./, "");

  return (
    <article
      className="ds-project"
      id={`project-${project.slug}`}
    >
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
                    aria-label={`${project.title} page views`}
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
                aria-label={`Open ${project.title} live website (opens in a new tab)`}
              >
                <Image
                  src={activePreview.src}
                  alt={`${project.title} — ${activePreview.label} screen`}
                  width={1440}
                  height={1000}
                  loading={index < 2 ? "eager" : "lazy"}
                  sizes="(max-width: 1080px) 92vw, 56vw"
                />
                <span className="wx-live-pill">
                  <span>Visit live site</span>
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
                <span className="wx-case-cat">{project.category}</span>
              </div>

              <h3 className="wx-case-title">{project.title}</h3>
              <p className="wx-case-desc">{project.purpose}</p>
            </div>

            <div className="wx-inspector">
              <div
                className="wx-inspector__tabs"
                role="tablist"
                aria-label={`${project.title} project details`}
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={tab === "ux"}
                  className={tab === "ux" ? "is-active" : ""}
                  onClick={() => setTab("ux")}
                >
                  UX Journey
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={tab === "tech"}
                  className={tab === "tech" ? "is-active" : ""}
                  onClick={() => setTab("tech")}
                >
                  Architecture
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={tab === "value"}
                  className={tab === "value" ? "is-active" : ""}
                  onClick={() => setTab("value")}
                >
                  Impact
                </button>
              </div>

              {tab === "ux" && (
                <ul className="wx-inspector__list">
                  {project.experience.map((item) => (
                    <li key={item.title}>
                      <strong>{item.title}:</strong> {item.detail}
                    </li>
                  ))}
                </ul>
              )}

              {tab === "tech" && (
                <ul className="wx-inspector__list">
                  {project.implementation.map((item) => (
                    <li key={item.title}>
                      <strong>{item.title}:</strong> {item.detail}
                    </li>
                  ))}
                </ul>
              )}

              {tab === "value" && (
                <ul className="wx-inspector__list">
                  {project.value.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              )}
            </div>

            <div className="wx-case-foot">
              <div className="wx-stack-pills" aria-label="Confirmed stack">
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
  const root = useRef<HTMLElement>(null);
  const progressFillRef = useRef<HTMLDivElement>(null);
  const [tickerPaused, setTickerPaused] = useState(false);
  const [activeLayer, setActiveLayer] = useState(0);
  const [anatomyPaused, setAnatomyPaused] = useState(false);

  // Horizontal auto-cycle on the Website Anatomy layers when reduced motion is off
  useEffect(() => {
    if (anatomyPaused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      setActiveLayer((prev) => (prev + 1) % anatomyLayers.length);
    }, 3600);
    return () => window.clearInterval(id);
  }, [anatomyPaused]);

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

      // Sticky header compacting class works regardless of motion preference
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

        // Reveal sections smoothly on viewport entry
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

        // Stagger metric tiles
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

        // Stagger asymmetrical bento cards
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

        // Choreograph each of the 6 project showcases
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

        // Scrub the 4-phase engineering pipeline rail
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
      {/* Top GPU Scroll Progress Bar */}
      <div className="wx-scroll-bar" aria-hidden="true">
        <div ref={progressFillRef} className="wx-scroll-bar__fill" />
      </div>

      {/* =====================================================================
          PINNED HERO WITH UNTOUCHED FLOWING <LiquidGallery />
          ===================================================================== */}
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

          <nav className="ds-topnav" aria-label="Digital navigation">
            <a href="#selected-work">Projects</a>
            <a href="#services">Services</a>
            <a href="#process">Process</a>
            <Link href="/film">Film</Link>
            <Link href="/mobile-apps">Mobile Apps</Link>
            <Link href="/digital/lets-talk" className="wx-nav-cta">
              <span>Let’s Talk</span>
              <i aria-hidden="true">
                <ArrowUpRight size={12} />
              </i>
            </Link>
          </nav>
        </header>

        <section
          className="ds-hero"
          aria-label="Website design and development"
        >
          <div className="ds-intro-note">
            <span className="ds-status" />
            Website Design &amp; Engineering Studio · Bespoke craft from first sketch to launch
          </div>

          <h1 className="ds-accessible-title" data-entry-heading>
            Designed to be felt. Built to perform.
          </h1>

          {/* STRICTLY PRESERVED FLOWING WEBSITE GALLERY */}
          <LiquidGallery />

          <div className="ds-hero-bottom">
            <span>Drag ribbon or scroll to explore</span>
            <a href="#selected-work" aria-label="Explore selected websites">
              ↓
            </a>
            <span>06 Live Platforms · Custom Engineered</span>
          </div>
        </section>
      </div>

      {/* =====================================================================
          OVERLAPPING ARCHITECTURAL STUDIO SHEET
          ===================================================================== */}
      <div className="ds-content-sheet">
        {/* ---------- 1. Kinetic Stack Marquee ---------- */}
        <div className="wx-ticker-bar">
          <div className="wx-ticker-bar__inner">
            <div className="wx-ticker-viewport" aria-label="Web studio stack and capabilities">
              <div className={`wx-ticker-track ${tickerPaused ? "is-paused" : ""}`}>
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
              aria-label={tickerPaused ? "Play technology marquee" : "Pause technology marquee"}
            >
              {tickerPaused ? "Play" : "Pause"}
            </button>
          </div>
        </div>

        {/* ---------- 2. Studio Manifesto & Telemetry ---------- */}
        <section className="wx-sec wx-wrap" aria-labelledby="wx-manifesto-heading">
          <div className="wx-manifesto" data-wx-reveal>
            <div>
              <p className="wx-kicker">
                <span>01</span> Digital Flagships
              </p>
              <h2 id="wx-manifesto-heading" className="wx-manifesto__quote">
                Designed to <em>captivate.</em> Engineered to <em>perform.</em>
              </h2>
            </div>

            <div className="wx-manifesto__side">
              <p className="wx-lede">
                Your website is the room your clients walk into before they ever
                speak to you. I combine editorial art direction, kinetic motion
                and clean full-stack code so your digital presence earns trust in
                seconds.
              </p>
              <div>
                <Link href="/digital/lets-talk" className="wx-btn wx-btn--solid">
                  <span>Start a website brief</span>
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

        {/* ---------- 3. Asymmetrical Bento Capabilities (#services) ---------- */}
        <section
          id="services"
          className="wx-sec wx-wrap"
          aria-labelledby="wx-services-heading"
        >
          <div className="wx-head-split" data-wx-reveal>
            <div>
              <p className="wx-kicker">
                <span>02</span> Capabilities
              </p>
              <h2 id="wx-services-heading" className="wx-h2">
                One creator across <em>design, motion &amp; code</em>
              </h2>
            </div>
            <p className="wx-lede">
              No handoff gaps between a separate designer and developer. Every
              layout, micro-interaction and backend route is shaped with one
              uncompromising eye.
            </p>
          </div>

          <div className="wx-bento">
            {/* Card 1 (Span 7): Brand & Company Websites */}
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
                  <small>01 · Flagship Presence</small>
                  <h3>Bespoke Brand &amp; Studio Websites</h3>
                  <p>
                    Distinctive company homes, creative portfolios and service
                    platforms designed from a blank canvas around your story,
                    audience and positioning.
                  </p>
                  <div className="wx-tag-row">
                    <span>Art Direction</span>
                    <span>UI / UX Systems</span>
                    <span>Responsive Grid</span>
                    <span>Copy Hierarchy</span>
                  </div>
                </div>
              </div>
            </article>

            {/* Card 2 (Span 5): Web Applications */}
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
                  <small>02 · Interactive Products</small>
                  <h3>Web Applications &amp; Custom Tools</h3>
                  <p>
                    Task-focused browser tools, client portals, converters,
                    diagnostics and community platforms powered by modern React
                    and cloud services.
                  </p>
                  <div className="wx-tag-row">
                    <span>React &amp; Next.js</span>
                    <span>Firebase</span>
                    <span>Custom WordPress</span>
                  </div>
                </div>
              </div>
            </article>

            {/* Card 3 (Span 5): Motion Choreography */}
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
                        <circle
                          cx="188"
                          cy="17"
                          r="7"
                          fill="#ff3b2f"
                        />
                        <circle
                          cx="188"
                          cy="17"
                          r="13"
                          stroke="rgba(255,59,47,0.45)"
                          strokeWidth="1.5"
                        />
                      </g>
                      <defs>
                        <linearGradient id="wxCurveGrad" x1="12" y1="78" x2="248" y2="14" gradientUnits="userSpaceOnUse">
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
                  <small>03 · Kinetic Craft</small>
                  <h3>Scroll Choreography &amp; Fluid Motion</h3>
                  <p>
                    GSAP timelines, canvas ribbons and tactile hover physics that
                    make interfaces feel alive while respecting reduced-motion
                    accessibility.
                  </p>
                  <div className="wx-tag-row">
                    <span>GSAP</span>
                    <span>HTML5 Canvas</span>
                    <span>Micro-Interactions</span>
                  </div>
                </div>
              </div>
            </article>

            {/* Card 4 (Span 7): Performance & Launch */}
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
                  <small>04 · Production Engineering</small>
                  <h3>Speed, Accessibility &amp; Launch Care</h3>
                  <p>
                    Clean semantic markup, optimized imagery, search/social
                    metadata, secure SMTP enquiry flows and smooth deployment to
                    modern hosting.
                  </p>
                  <div className="wx-tag-row">
                    <span>Technical SEO</span>
                    <span>OpenGraph</span>
                    <span>Security Headers</span>
                    <span>Domain &amp; Hosting</span>
                  </div>
                </div>
              </div>
            </article>
          </div>
        </section>

        {/* ---------- 4. Selected Websites Showcase (#selected-work) ---------- */}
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
                  <span>03</span> Selected Websites
                </p>
                <h2 id="wx-work-heading" className="wx-h2">
                  Six live platforms. <em>Six distinct worlds.</em>
                </h2>
              </div>
              <p className="wx-lede">
                Switch between real captured views inside each studio browser,
                inspect the UX &amp; engineering decisions, or launch any live
                site in a new tab.
              </p>
            </div>

            <div className="wx-work-toolbar" data-wx-reveal>
              <nav
                className="wx-jump-nav"
                aria-label="Choose a website project"
              >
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
                <span>Discuss your site</span>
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

        {/* ---------- 5. Interactive Exploded 3D Anatomy Stage ---------- */}
        <section
          className="wx-sec wx-wrap"
          aria-labelledby="wx-anatomy-heading"
        >
          <div className="wx-head-split" data-wx-reveal>
            <div>
              <p className="wx-kicker">
                <span>04</span> Architectural Depth
              </p>
              <h2 id="wx-anatomy-heading" className="wx-h2">
                Anatomy of a website <em>that converts</em>
              </h2>
            </div>
            <p className="wx-lede">
              Select any layer in the architectural stack to see how visual
              craft and product engineering reinforce each other on every screen.
            </p>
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
                    aria-label="Interactive website architecture layers"
                  >
                    {anatomyLayers.map((layer, idx) => (
                      <button
                        key={layer.no}
                        type="button"
                        className={`wx-iso-layer ${activeLayer === idx ? "is-active" : ""} ${activeLayer === idx && !anatomyPaused ? "is-ticking" : ""}`}
                        onClick={() => setActiveLayer(idx)}
                        onPointerEnter={() => setActiveLayer(idx)}
                      >
                        <strong>{layer.title}</strong>
                        <span>LAYER {layer.no}</span>
                      </button>
                    ))}
                  </div>
                  <p className="wx-iso-caption">
                    Active Layer · {anatomyLayers[activeLayer].no} — {anatomyLayers[activeLayer].tag}
                  </p>
                </div>
              </div>
            </div>

            <div className="wx-anatomy__cards">
              {anatomyLayers.map((layer, idx) => (
                <div
                  key={layer.no}
                  className={`wx-bezel ${activeLayer === idx ? "is-active-layer" : ""}`}
                  onPointerMove={trackSpotlight}
                  onPointerEnter={() => setActiveLayer(idx)}
                  onClick={() => setActiveLayer(idx)}
                >
                  <div className="wx-bezel__core wx-layer-card">
                    <div className="wx-layer-card__top">
                      <span>Layer {layer.no}</span>
                      <small>{layer.tag}</small>
                    </div>
                    <h3>{layer.title}</h3>
                    <p>{layer.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ---------- 6. Scroll-Scrubbed 4-Phase Process (#process) ---------- */}
        <section
          id="process"
          className="wx-sec wx-wrap"
          aria-labelledby="wx-process-heading"
        >
          <div className="wx-head-split" data-wx-reveal>
            <div>
              <p className="wx-kicker">
                <span>05</span> Process
              </p>
              <h2 id="wx-process-heading" className="wx-h2">
                From first spark to <em>live domain</em>
              </h2>
            </div>
            <p className="wx-lede">
              A transparent, milestone-driven workflow with weekly staging
              previews and direct communication from day one.
            </p>
          </div>

          <div className="wx-pipeline">
            <div className="wx-pipeline__rail" aria-hidden="true">
              <div className="wx-pipeline__fill" />
            </div>

            <div className="wx-pipeline__grid">
              {pipelineSteps.map((step) => (
                <article
                  key={step.no}
                  className="wx-bezel"
                  onPointerMove={trackSpotlight}
                >
                  <div className="wx-bezel__core wx-step-card">
                    <div>
                      <div className="wx-step-card__head">
                        <span className="wx-step-no">{step.no}</span>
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

        {/* ---------- 7. Studio FAQ Accordion ---------- */}
        <section className="wx-sec wx-wrap" aria-labelledby="wx-faq-heading">
          <div className="wx-faq-grid">
            <div data-wx-reveal>
              <p className="wx-kicker">
                <span>06</span> Questions
              </p>
              <h2 id="wx-faq-heading" className="wx-h2">
                Clear answers <em>before we begin</em>
              </h2>
              <p className="wx-lede" style={{ marginTop: 18 }}>
                Have a specific technical requirement or custom integration in
                mind? Send a quick note and I will advise honestly.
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

        {/* ---------- 8. Monumental Closing CTA & Footer (#contact) ---------- */}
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
                <span>07</span> Start a Conversation
              </p>
              <h2 id="wx-close-heading" className="wx-display">
                Ready to build a website <em>people remember?</em>
              </h2>
              <p className="wx-lede" style={{ marginTop: 20 }}>
                Launch a flagship brand home, redesign an existing site, or
                build an interactive web application. Share your idea and
                receive a personal reply within 24 hours.
              </p>

              <div className="wx-cta-actions">
                <Link
                  href="/digital/lets-talk"
                  className="wx-btn wx-btn--solid ds-contact-button"
                >
                  <span>Let’s Talk</span>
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
                <p>
                  Independent Website Studio, Film Production &amp; Native
                  Mobile Engineering.
                </p>
              </div>

              <div className="wx-footer__cols">
                <div>
                  <h3>Website Studio</h3>
                  <a href="#selected-work">Selected Websites</a>
                  <a href="#services">Capabilities</a>
                  <a href="#process">4-Phase Process</a>
                  <Link href="/digital/lets-talk">Let’s Talk</Link>
                </div>
                <div>
                  <h3>All Worlds</h3>
                  <Link href="/">Home</Link>
                  <Link href="/film">Film &amp; Documentary</Link>
                  <Link href="/mobile-apps">Mobile Apps</Link>
                  <Link href="/about">About</Link>
                </div>
                <div>
                  <h3>Direct</h3>
                  <Link href="/digital/lets-talk">Interactive Brief</Link>
                  <a href={`mailto:${content.email}`}>{content.email}</a>
                </div>
              </div>
            </div>

            <div className="wx-footer__base">
              <span>© {new Date().getFullYear()} {content.brand}</span>
              <span>Designed to captivate · Engineered to perform</span>
            </div>
          </footer>
        </section>
      </div>
    </main>
  );
}
