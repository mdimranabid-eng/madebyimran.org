"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { TransitionLink } from "@/components/navigation";
import { content } from "@/content/portfolio";
import { clientNames, posterUrl, previewUrl } from "@/content/film-work";
import { AmbientField, type WorldTone } from "./ambient-field";
import "./home.css";

const navItems = [
  { href: "/film", label: "Film" },
  { href: "/digital", label: "Websites" },
  { href: "/mobile-apps", label: "Mobile Apps" },
  { href: "/about", label: "About" },
];

const portals = [
  {
    id: "film" as const,
    no: "01",
    tag: "Cinematography · Directing · Editing",
    title: "Film & Documentary",
    summary:
      "Corporate profiles, UNESCO geopark documentaries, industrial automation films, CSR events and studio-grade post-production.",
    metric: "12 Productions · 9 Organisations",
    href: "/film",
    cta: "Enter Film Studio",
    image: "/images/home/film-showcase.jpg",
    previewVideo: previewUrl("v1795714288/Thandiq_and_Salma_V3_Opic", 70, 6, 960),
    unoptimized: false,
    alt: "Director viewfinder and 35mm cinema showcase of Salma and Thadiq Geopark films",
  },
  {
    id: "web" as const,
    no: "02",
    tag: "UI/UX · Full-Stack · Motion",
    title: "Website Development",
    summary:
      "Custom websites, interactive web applications and digital brand homes engineered for clarity, speed and conversion.",
    metric: "6 Live Platforms · Custom Code",
    href: "/digital",
    cta: "Explore Websites",
    image: "/images/home/web-showcase.jpg",
    previewVideo: "",
    unoptimized: false,
    alt: "Layered browser showcase of Polymarph, AudioForge and The Kingdom Alliances live websites",
  },
  {
    id: "mobile" as const,
    no: "03",
    tag: "iOS · Android · Store Launch",
    title: "Mobile App Development",
    summary:
      "Native Swift & Kotlin or cross-platform Flutter & React Native apps designed for thumb-first speed and shipped to both stores.",
    metric: "iOS & Android · Idea to Store",
    href: "/mobile-apps",
    cta: "Explore Mobile Apps",
    image: "/images/home/mobile-showcase.jpg",
    previewVideo: "",
    unoptimized: false,
    alt: "Three in-house iOS and Android app screens — commerce catalogue, wallet overview and health tracker — running on device frames",
  },
];

const spotlights = {
  film: {
    eyebrow: "Cinematography & Post-production",
    title: "Stories captured with cinema discipline.",
    copy: "From KFUPM scientific expeditions at Salma Geopark and 4K 59.94p industrial showcases for SABIC to flagship profiles for Shapoorji Pallonji — handled from pre-production to colour grade and final mix.",
    href: "/film",
    cta: "Watch all 12 films",
    secondaryHref: "/film/post-production",
    secondaryCta: "10-stage editing workflow",
    cards: [
      {
        title: "Salma Geopark — KFUPM Edition",
        meta: "UNESCO Global Geopark · Documentary",
        image: posterUrl("v1795714286/KFUPM_SALMA_Educational_Video_KFUPM_Edition_1", 6, 1000),
        href: "/film/salma-geopark-kfupm",
        unoptimized: true,
      },
      {
        title: "Shapoorji Pallonji — CAFM System",
        meta: "Corporate & Technology Explainer",
        image: posterUrl("v1795714294/Shapoorji_Pallonji_CAFM_FIN_NW", 42, 1000),
        href: "/film/shapoorji-cafm",
        unoptimized: true,
      },
      {
        title: "SABIC — Parking Automation",
        meta: "4K 59.94p Industrial Showcase",
        image: posterUrl("v1795714248/Sabic_Parking_4k_59_fps_UHD", 31, 1000),
        href: "/film/sabic-parking-automation",
        unoptimized: true,
      },
    ],
  },
  web: {
    eyebrow: "Websites & Digital Platforms",
    title: "Digital homes engineered to convert.",
    copy: "Purpose-built websites and browser-based applications — from creative studio flagships and consulting practices to high-utility React tools and community platforms.",
    href: "/digital",
    cta: "Explore digital studio",
    secondaryHref: "/digital/lets-talk",
    secondaryCta: "Plan a website",
    cards: [
      {
        title: "Polymarph Media Studio",
        meta: "WordPress · Custom Theme · GSAP",
        image: "/images/work/polymarph.webp",
        href: "/digital",
        unoptimized: false,
      },
      {
        title: "The Kingdom Alliances",
        meta: "React · Vite · Firebase · Tailwind",
        image: "/images/work/kingdom-alliance.webp",
        href: "/digital",
        unoptimized: false,
      },
      {
        title: "AudioForge & Utilities Online",
        meta: "React · Web Applications",
        image: "/images/work/audioforge.webp",
        href: "/digital",
        unoptimized: false,
      },
    ],
  },
  mobile: {
    eyebrow: "iOS & Android Engineering",
    title: "Apps people keep on their home screen.",
    copy: "Native Swift/SwiftUI and Kotlin/Jetpack Compose or cross-platform Flutter & React Native — built in weekly TestFlight and Play Console sprints from first wireframe to store approval.",
    href: "/mobile-apps",
    cta: "Explore mobile apps",
    secondaryHref: "/mobile-apps/process",
    secondaryCta: "9-step app process",
    cards: [
      {
        title: "Native iOS Development",
        meta: "Swift · SwiftUI · Face ID · Apple Pay",
        image: "/images/mobile/ios-device.jpg",
        href: "/mobile-apps/ios",
        unoptimized: false,
      },
      {
        title: "Native Android Development",
        meta: "Kotlin · Jetpack Compose · Material 3",
        image: "/images/mobile/android-device.jpg",
        href: "/mobile-apps/android",
        unoptimized: false,
      },
      {
        title: "Design Systems & Architecture",
        meta: "Prototypes · Weekly Builds · Store Launch",
        image: "/images/mobile/design-workspace.jpg",
        href: "/mobile-apps/process",
        unoptimized: false,
      },
    ],
  },
};

const edgePoints = [
  {
    no: "01",
    title: "Unified brand language",
    detail:
      "When your launch film, website and mobile app are shaped by the same eye, every touchpoint speaks with one unmistakable level of polish.",
  },
  {
    no: "02",
    title: "Direct to the maker",
    detail:
      "No account managers or agency layers. You talk directly with the person framing the shot, designing the UI and writing the production code.",
  },
  {
    no: "03",
    title: "Built for real outcomes",
    detail:
      "From executive tenders in Saudi Arabia and the GCC to global software launches, every deliverable is engineered to earn trust and hold attention.",
  },
];

const marqueeClients = [
  ...clientNames,
  "The Kingdom Alliances",
  "Utilities Online",
  "AudioForge",
];

function ArrowIcon() {
  return (
    <svg viewBox="0 0 16 16" width="12" height="12" aria-hidden="true" focusable="false">
      <path d="M4 12 12 4M5.5 4H12v6.5" fill="none" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

const TAB_ORDER = ["film", "web", "mobile"] as const;

export function HomeLanding() {
  const [tone, setTone] = useState<WorldTone>("neutral");
  const [tab, setTab] = useState<"film" | "web" | "mobile">("film");
  const [spotPaused, setSpotPaused] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [filmHovered, setFilmHovered] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  // Automatic 3-second continuous loop across Film & Cinema -> Websites -> Mobile Apps
  useEffect(() => {
    if (spotPaused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setTimeout(() => {
      const next = TAB_ORDER[(TAB_ORDER.indexOf(tab) + 1) % TAB_ORDER.length];
      setTab(next);
      setTone(next);
    }, 3000);
    return () => window.clearTimeout(timer);
  }, [tab, spotPaused]);

  useEffect(() => {
    const sentinel = document.createElement("div");
    sentinel.style.cssText = "position:absolute;top:0;height:80px;width:1px;pointer-events:none";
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
    const els = [...document.querySelectorAll<HTMLElement>("[data-reveal]")];
    document.documentElement.classList.add("hx-ready");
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

  const startFilmPreview = () => {
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !window.matchMedia("(hover: hover)").matches
    )
      return;
    setFilmHovered(true);
    requestAnimationFrame(() => videoRef.current?.play().catch(() => {}));
  };

  const stopFilmPreview = () => {
    videoRef.current?.pause();
    setFilmHovered(false);
  };

  const activeSpot = spotlights[tab];

  return (
    <div className={`hx hx--${tone}`}>
      {/* ---------- Floating Glass Header ---------- */}
      <header className={`hx-header ${scrolled ? "is-scrolled" : ""} ${menuOpen ? "is-open" : ""}`}>
        <div className="hx-header__bar">
          <TransitionLink href="/" className="hx-brand" aria-label="Made by Imran. Home">
            <svg viewBox="0 0 64 64" width="26" height="26" aria-hidden="true" focusable="false">
              <path
                d="M8 48V22h9v6c4-10 16-10 20 0 5-10 19-7 19 4v16h-9V34c0-7-10-7-10 0v14h-9V34c0-7-11-7-11 0v14Z"
                fill="currentColor"
              />
              <circle cx="52" cy="12" r="5" fill="var(--hx-accent)" />
            </svg>
            <span>
              {content.brand}
              <b>.</b>
            </span>
          </TransitionLink>

          <nav className="hx-nav" aria-label="Primary disciplines">
            {navItems.map((item) => (
              <TransitionLink key={item.href} href={item.href}>
                {item.label}
              </TransitionLink>
            ))}
          </nav>

          <div className="hx-header__end">
            <TransitionLink href="/contact#contact-form" className="hx-btn hx-btn--solid hx-header__cta">
              <span>Let’s Talk</span>
              <i aria-hidden="true">
                <ArrowIcon />
              </i>
            </TransitionLink>
            <button
              type="button"
              className="hx-burger"
              aria-expanded={menuOpen}
              aria-controls="hx-menu"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              onClick={() => setMenuOpen((v) => !v)}
            >
              <span />
              <span />
            </button>
          </div>
        </div>

        <div id="hx-menu" className="hx-menu" hidden={!menuOpen}>
          <nav aria-label="Mobile menu">
            {[...navItems, { href: "/contact#contact-form", label: "Let’s Talk" }].map((item, i) => (
              <TransitionLink
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
              >
                <small>0{i + 1}</small>
                {item.label}
              </TransitionLink>
            ))}
          </nav>
          <a className="hx-menu__mail" href={`mailto:${content.email}`}>
            {content.email}
          </a>
        </div>
      </header>

      <main id="main-content" className="hx-page">
        {/* ---------- 1. Monumental Hero + Interactive 3-World Triptych ---------- */}
        <section className="hx-hero" aria-labelledby="hx-hero-title">
          <AmbientField tone={tone} />
          <div className="hx-grid-floor" aria-hidden="true" />
          <div className="hx-hero__vignette" aria-hidden="true" />

          <div className="hx-wrap hx-hero__inner">
            <div className="hx-hero__top">
              <p className="hx-pill">
                <i className="hx-dot" aria-hidden="true" />
                Independent Creator · Saudi Arabia, GCC &amp; Worldwide
              </p>
              <h1 id="hx-hero-title" className="hx-display" data-entry-heading>
                I make <em>films</em>, build <em>websites</em> &amp; develop <em>mobile apps.</em>
              </h1>
              <div className="hx-hero__subrow">
                <p className="hx-lede">
                  Three distinct crafts, one obsessive standard. Whether behind a cinema camera,
                  architecting a flagship website, or shipping a native iOS &amp; Android app — I
                  turn ambitious ideas into work people remember.
                </p>
                <div className="hx-hero__actions">
                  <TransitionLink href="/contact#contact-form" className="hx-btn hx-btn--solid">
                    <span>Let’s Talk</span>
                    <i aria-hidden="true">
                      <ArrowIcon />
                    </i>
                  </TransitionLink>
                  <a href="#worlds" className="hx-btn hx-btn--ghost">
                    <span>Explore selected work</span>
                    <i aria-hidden="true">
                      <ArrowIcon />
                    </i>
                  </a>
                </div>
              </div>
            </div>

            {/* 3-Discipline Interactive Portal Triptych */}
            <nav
              className="hx-triptych"
              aria-label="Explore the three studios"
              onPointerLeave={() => setTone("neutral")}
            >
              {portals.map((p) => (
                <TransitionLink
                  key={p.id}
                  href={p.href}
                  className={`hx-portal hx-portal--${p.id}`}
                  onPointerEnter={() => {
                    setTone(p.id);
                    if (p.id === "film") startFilmPreview();
                  }}
                  onPointerLeave={() => {
                    if (p.id === "film") stopFilmPreview();
                  }}
                  onFocus={() => setTone(p.id)}
                >
                  <div className="hx-bezel">
                    <div className="hx-bezel__core hx-portal__core">
                      <div className="hx-portal__media">
                        <Image
                          src={p.image}
                          alt={p.alt}
                          fill
                          priority
                          unoptimized={p.unoptimized}
                          sizes="(max-width: 960px) 100vw, 33vw"
                        />
                        {p.id === "film" && filmHovered && p.previewVideo && (
                          <video
                            ref={videoRef}
                            src={p.previewVideo}
                            muted
                            loop
                            playsInline
                            aria-hidden="true"
                            tabIndex={-1}
                          />
                        )}
                        <span className="hx-portal__no">{p.no}</span>
                        <span className="hx-portal__arrow" aria-hidden="true">
                          <ArrowIcon />
                        </span>
                      </div>
                      <div className="hx-portal__body">
                        <small>{p.tag}</small>
                        <h2>{p.title}</h2>
                        <p>{p.summary}</p>
                        <div className="hx-portal__foot">
                          <span>{p.metric}</span>
                          <b>{p.cta} ↗</b>
                        </div>
                      </div>
                    </div>
                  </div>
                </TransitionLink>
              ))}
            </nav>
          </div>
        </section>

        {/* ---------- 2. Trusted Organisations Marquee ---------- */}
        <section className="hx-marquee" aria-label="Organisations and platforms built for">
          <div className="hx-marquee__track">
            {[0, 1].map((k) => (
              <ul key={k} aria-hidden={k === 1 ? true : undefined}>
                {marqueeClients.map((name) => (
                  <li key={name}>{name}</li>
                ))}
              </ul>
            ))}
          </div>
        </section>

        {/* ---------- 3. Interactive Three-World Craft Spotlight ---------- */}
        <section id="worlds" className="hx-spotlight hx-wrap" aria-labelledby="spotlight-title">
          <header className="hx-section-head hx-section-head--split">
            <div>
              <p className="hx-kicker" data-reveal>
                <span>01</span> Selected work across mediums
              </p>
              <h2 id="spotlight-title" className="hx-h2" data-reveal>
                Switch between <em>the three worlds</em>
              </h2>
            </div>

            <div className="hx-tabs" role="tablist" aria-label="Filter showcase by discipline" data-reveal>
              {(
                [
                  ["film", "Film & Cinema"],
                  ["web", "Websites"],
                  ["mobile", "Mobile Apps"],
                ] as const
              ).map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={tab === key}
                  className={`${tab === key ? "is-active" : ""} ${tab === key && !spotPaused ? "is-ticking" : ""}`}
                  onClick={() => {
                    setTab(key);
                    setTone(key);
                  }}
                >
                  <span>{label}</span>
                </button>
              ))}
            </div>
          </header>

          <div
            className="hx-bezel hx-bezel--shimmer"
            data-reveal
            onPointerEnter={() => setSpotPaused(true)}
            onPointerLeave={() => setSpotPaused(false)}
          >
            <div className="hx-bezel__core hx-spot-panel">
              <div key={tab} className="hx-spot-stage">
                <div className="hx-spot-panel__head">
                <div>
                  <small>{activeSpot.eyebrow}</small>
                  <h3>{activeSpot.title}</h3>
                  <p>{activeSpot.copy}</p>
                </div>
                <div className="hx-spot-panel__cta">
                  <TransitionLink href={activeSpot.href} className="hx-btn hx-btn--solid">
                    <span>{activeSpot.cta}</span>
                    <i aria-hidden="true">
                      <ArrowIcon />
                    </i>
                  </TransitionLink>
                  <TransitionLink href={activeSpot.secondaryHref} className="hx-btn hx-btn--ghost">
                    <span>{activeSpot.secondaryCta}</span>
                    <i aria-hidden="true">
                      <ArrowIcon />
                    </i>
                  </TransitionLink>
                </div>
              </div>

              <div className="hx-spot-grid">
                {activeSpot.cards.map((card) => (
                  <TransitionLink key={card.title} href={card.href} className="hx-spot-card">
                    <div className="hx-spot-card__img">
                      <Image
                        src={card.image}
                        alt={card.title}
                        fill
                        unoptimized={card.unoptimized}
                        sizes="(max-width: 900px) 100vw, 30vw"
                      />
                    </div>
                    <div className="hx-spot-card__info">
                      <small>{card.meta}</small>
                      <strong>{card.title}</strong>
                    </div>
                  </TransitionLink>
                ))}
              </div>
              </div>
            </div>
          </div>
        </section>

        {/* ---------- 4. Why One Multi-Disciplinary Partner ---------- */}
        <section className="hx-edge hx-wrap" aria-labelledby="edge-title">
          <header className="hx-section-head hx-section-head--split">
            <div>
              <p className="hx-kicker" data-reveal>
                <span>02</span> The advantage
              </p>
              <h2 id="edge-title" className="hx-h2" data-reveal>
                Three crafts. <em>One accountable partner.</em>
              </h2>
            </div>
            <p className="hx-lede" data-reveal>
              Most organisations hire a video agency, a web studio and an app freelancer who
              never speak to each other. Working directly with one creator keeps your story,
              visuals and engineering razor sharp across every screen.
            </p>
          </header>

          <div className="hx-edge__grid">
            {edgePoints.map((pt, i) => (
              <article
                key={pt.no}
                className="hx-bezel"
                style={{ "--i": i } as React.CSSProperties}
                data-reveal
              >
                <div className="hx-bezel__core hx-edge-card">
                  <span>{pt.no}</span>
                  <h3>{pt.title}</h3>
                  <p>{pt.detail}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* ---------- 5. Monumental Closing CTA ---------- */}
        <section className="hx-closing" aria-labelledby="hx-close-title">
          <div className="hx-wrap hx-closing__inner">
            <p className="hx-kicker" data-reveal>
              <span>03</span> Start a conversation
            </p>
            <h2 id="hx-close-title" className="hx-display" data-reveal>
              Ready to create something <em>unforgettable?</em>
            </h2>
            <p className="hx-lede" data-reveal>
              A flagship film, a custom website, a native mobile app — or all three working
              together. Tell me what you are building and I will reply within 24 hours.
            </p>
            <div className="hx-closing__cta" data-reveal>
              <TransitionLink href="/contact#contact-form" className="hx-btn hx-btn--solid">
                <span>Let’s Talk</span>
                <i aria-hidden="true">
                  <ArrowIcon />
                </i>
              </TransitionLink>
              <a href={`mailto:${content.email}`} className="hx-btn hx-btn--ghost">
                <span>{content.email}</span>
                <i aria-hidden="true">
                  <ArrowIcon />
                </i>
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* ---------- Footer ---------- */}
      <footer className="hx-footer">
        <div className="hx-footer__top">
          <p className="hx-footer__big">
            Film. Web. Mobile.
            <br />
            <TransitionLink href="/contact#contact-form">Let’s Talk.</TransitionLink>
          </p>
          <div className="hx-footer__cols">
            <div>
              <h2>Studios</h2>
              <TransitionLink href="/film">Film &amp; Documentary</TransitionLink>
              <TransitionLink href="/digital">Website Development</TransitionLink>
              <TransitionLink href="/mobile-apps">Mobile Apps</TransitionLink>
            </div>
            <div>
              <h2>Deep Dives</h2>
              <TransitionLink href="/film/cinematography">Cinematography</TransitionLink>
              <TransitionLink href="/film/post-production">Editing Process</TransitionLink>
              <TransitionLink href="/mobile-apps/process">App Process</TransitionLink>
            </div>
            <div>
              <h2>Connect</h2>
              <TransitionLink href="/contact#contact-form">Let’s Talk</TransitionLink>
              <TransitionLink href="/about">About</TransitionLink>
              <a href={`mailto:${content.email}`}>{content.email}</a>
            </div>
          </div>
        </div>
        <div className="hx-footer__base">
          <span>
            © {new Date().getFullYear()} {content.brand}
          </span>
          <span>Filmmaker · Website Developer · Mobile App Developer</span>
        </div>
      </footer>
    </div>
  );
}
