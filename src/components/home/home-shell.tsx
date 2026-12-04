"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { TransitionLink } from "@/components/navigation";
import { LanguageSwitcher } from "@/components/language-switcher";
import { content } from "@/content/portfolio";
import { clientNames, posterUrl, previewUrl } from "@/content/film-work";
import { AmbientField, type WorldTone } from "./ambient-field";
import "./home.css";

const navItems = [
  { href: "/film", key: "film" },
  { href: "/digital", key: "web" },
  { href: "/mobile-apps", key: "mobile" },
  { href: "/about", key: "about" },
] as const;

const TAB_ORDER = ["film", "web", "mobile"] as const;
type TabId = (typeof TAB_ORDER)[number];

type PortalCopy = {
  tag: string;
  title: string;
  summary: string;
  metric: string;
  cta: string;
  alt: string;
};

const portalMedia: Record<
  TabId,
  { image: string; previewVideo: string; unoptimized: boolean }
> = {
  film: {
    image: "/images/home/film-showcase.jpg",
    previewVideo: previewUrl(
      "v1795714288/Thandiq_and_Salma_V3_Opic",
      70,
      6,
      960,
    ),
    unoptimized: false,
  },
  web: {
    image: "/images/home/web-showcase.jpg",
    previewVideo: "",
    unoptimized: false,
  },
  mobile: {
    image: "/images/home/mobile-showcase.jpg",
    previewVideo: "",
    unoptimized: false,
  },
};

const spotHrefs: Record<TabId, { href: string; secondaryHref: string }> = {
  film: { href: "/film", secondaryHref: "/film/post-production" },
  web: { href: "/digital", secondaryHref: "/digital/lets-talk" },
  mobile: { href: "/mobile-apps", secondaryHref: "/mobile-apps/process" },
};

const spotCardMedia: Record<
  TabId,
  { image: string; href: string; unoptimized: boolean }[]
> = {
  film: [
    {
      image: posterUrl(
        "v1795714286/KFUPM_SALMA_Educational_Video_KFUPM_Edition_1",
        6,
        1000,
      ),
      href: "/film/salma-geopark-kfupm",
      unoptimized: true,
    },
    {
      image: posterUrl("v1795714294/Shapoorji_Pallonji_CAFM_FIN_NW", 42, 1000),
      href: "/film/shapoorji-cafm",
      unoptimized: true,
    },
    {
      image: posterUrl("v1795714248/Sabic_Parking_4k_59_fps_UHD", 31, 1000),
      href: "/film/sabic-parking-automation",
      unoptimized: true,
    },
  ],
  web: [
    {
      image: "/images/work/polymarph.webp",
      href: "/digital",
      unoptimized: false,
    },
    {
      image: "/images/work/kingdom-alliance.webp",
      href: "/digital",
      unoptimized: false,
    },
    {
      image: "/images/work/audioforge.webp",
      href: "/digital",
      unoptimized: false,
    },
  ],
  mobile: [
    {
      image: "/images/mobile/ios-device.jpg",
      href: "/mobile-apps/ios",
      unoptimized: false,
    },
    {
      image: "/images/mobile/android-device.jpg",
      href: "/mobile-apps/android",
      unoptimized: false,
    },
    {
      image: "/images/mobile/design-workspace.jpg",
      href: "/mobile-apps/process",
      unoptimized: false,
    },
  ],
};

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

type SpotCopy = {
  eyebrow: string;
  title: string;
  copy: string;
  cta: string;
  secondaryCta: string;
};
type CardCopy = { title: string; meta: string };

export function HomeLanding() {
  const t = useTranslations("home");
  const tc = useTranslations("common");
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

  const activeSpot = {
    ...spotHrefs[tab],
    ...(t.raw(`spotlight.${tab}`) as SpotCopy),
    cards: (t.raw(`spotlight.cards.${tab}`) as CardCopy[]).map(
      (card, index) => ({ ...card, ...spotCardMedia[tab][index] }),
    ),
  };
  const spotTabs = t.raw("spotTabs") as string[];
  const portals = TAB_ORDER.map((id, index) => ({
    id,
    no: `0${index + 1}`,
    href: spotHrefs[id].href,
    ...portalMedia[id],
    ...(t.raw("portals") as PortalCopy[])[index],
  }));
  const edgePoints = t.raw("edge.points") as { title: string; detail: string }[];
  const menuItems = [
    ...navItems.map((item) => ({
      href: item.href,
      label: t(`nav.${item.key}`),
    })),
    { href: "/contact#contact-form", label: tc("nav.letsTalk") },
  ];

  return (
    <div className={`hx hx--${tone}`}>
      {/* ---------- Floating Glass Header ---------- */}
      <header className={`hx-header ${scrolled ? "is-scrolled" : ""} ${menuOpen ? "is-open" : ""}`}>
        <div className="hx-header__bar">
          <TransitionLink href="/" className="hx-brand" aria-label={t("nav.homeAria")}>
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

          <nav className="hx-nav" aria-label={t("nav.primaryAria")}>
            {navItems.map((item) => (
              <TransitionLink key={item.href} href={item.href}>
                {t(`nav.${item.key}`)}
              </TransitionLink>
            ))}
          </nav>

          <div className="hx-header__end">
            <TransitionLink href="/contact#contact-form" className="hx-btn hx-btn--solid hx-header__cta">
              <span>{tc("nav.letsTalk")}</span>
              <i aria-hidden="true">
                <ArrowIcon />
              </i>
            </TransitionLink>
            <LanguageSwitcher />
            <button
              type="button"
              className="hx-burger"
              aria-expanded={menuOpen}
              aria-controls="hx-menu"
              aria-label={menuOpen ? t("nav.closeMenu") : t("nav.openMenu")}
              onClick={() => setMenuOpen((v) => !v)}
            >
              <span />
              <span />
            </button>
          </div>
        </div>

        <div id="hx-menu" className="hx-menu" hidden={!menuOpen}>
          <nav aria-label={t("nav.mobileMenuAria")}>
            {menuItems.map((item, i) => (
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
                {t("hero.pill")}
              </p>
              <h1 id="hx-hero-title" className="hx-display" data-entry-heading>
                {t.rich("hero.title", {
                  em: (chunks: React.ReactNode) => <em>{chunks}</em>,
                })}
              </h1>
              <div className="hx-hero__subrow">
                <p className="hx-lede">{t("hero.lede")}</p>
                <div className="hx-hero__actions">
                  <TransitionLink href="/contact#contact-form" className="hx-btn hx-btn--solid">
                    <span>{tc("nav.letsTalk")}</span>
                    <i aria-hidden="true">
                      <ArrowIcon />
                    </i>
                  </TransitionLink>
                  <a href="#worlds" className="hx-btn hx-btn--ghost">
                    <span>{t("hero.explore")}</span>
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
              aria-label={t("portalsAria")}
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
        <section className="hx-marquee" aria-label={t("marqueeLabel")}>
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
                <span>01</span> {t("spotlight.kicker")}
              </p>
              <h2 id="spotlight-title" className="hx-h2" data-reveal>
                {t.rich("spotlight.title", {
                  em: (chunks: React.ReactNode) => <em>{chunks}</em>,
                })}
              </h2>
            </div>

            <div className="hx-tabs" role="tablist" aria-label={t("spotlight.tabsAria")} data-reveal>
              {TAB_ORDER.map((key, index) => (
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
                  <span>{spotTabs[index]}</span>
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
                <span>02</span> {t("edge.kicker")}
              </p>
              <h2 id="edge-title" className="hx-h2" data-reveal>
                {t.rich("edge.title", {
                  em: (chunks: React.ReactNode) => <em>{chunks}</em>,
                })}
              </h2>
            </div>
            <p className="hx-lede" data-reveal>
              {t("edge.lede")}
            </p>
          </header>

          <div className="hx-edge__grid">
            {edgePoints.map((pt, i) => (
              <article
                key={pt.title}
                className="hx-bezel"
                style={{ "--i": i } as React.CSSProperties}
                data-reveal
              >
                <div className="hx-bezel__core hx-edge-card">
                  <span>0{i + 1}</span>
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
              <span>03</span> {t("closing.kicker")}
            </p>
            <h2 id="hx-close-title" className="hx-display" data-reveal>
              {t.rich("closing.title", {
                em: (chunks: React.ReactNode) => <em>{chunks}</em>,
              })}
            </h2>
            <p className="hx-lede" data-reveal>
              {t("closing.lede")}
            </p>
            <div className="hx-closing__cta" data-reveal>
              <TransitionLink href="/contact#contact-form" className="hx-btn hx-btn--solid">
                <span>{tc("nav.letsTalk")}</span>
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
            {t("footer.big")}
            <br />
            <TransitionLink href="/contact#contact-form">{t("footer.bigCta")}</TransitionLink>
          </p>
          <div className="hx-footer__cols">
            <div>
              <h2>{t("footer.studios")}</h2>
              <TransitionLink href="/film">{t("footer.colFilm")}</TransitionLink>
              <TransitionLink href="/digital">{t("footer.colWeb")}</TransitionLink>
              <TransitionLink href="/mobile-apps">{t("footer.colMobile")}</TransitionLink>
            </div>
            <div>
              <h2>{t("footer.deepDives")}</h2>
              <TransitionLink href="/film/cinematography">{t("footer.colCinematography")}</TransitionLink>
              <TransitionLink href="/film/post-production">{t("footer.colEditing")}</TransitionLink>
              <TransitionLink href="/mobile-apps/process">{t("footer.colProcess")}</TransitionLink>
            </div>
            <div>
              <h2>{t("footer.connect")}</h2>
              <TransitionLink href="/contact#contact-form">{t("footer.colLetsTalk")}</TransitionLink>
              <TransitionLink href="/about">{t("footer.colAbout")}</TransitionLink>
              <a href={`mailto:${content.email}`}>{content.email}</a>
            </div>
          </div>
        </div>
        <div className="hx-footer__base">
          <span>
            © {new Date().getFullYear()} {content.brand}
          </span>
          <span>{t("footer.tagline")}</span>
        </div>
      </footer>
    </div>
  );
}
