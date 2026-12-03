"use client";

import {
  useEffect,
  useRef,
  useState,
  type HTMLAttributes,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { TransitionLink, scrollToHash } from "@/components/navigation";
import { content } from "@/content/portfolio";
import "./vanguard.css";

gsap.registerPlugin(ScrollTrigger);

const links = [
  {
    href: "/film",
    label: "Film",
    match: (p: string) =>
      p === "/film" || /^\/film\/(?!cinematography|post-production)/.test(p),
  },
  {
    href: "/film/cinematography",
    label: "Cinematography",
    match: (p: string) => p.startsWith("/film/cinematography"),
  },
  {
    href: "/film/post-production",
    label: "Post-production",
    match: (p: string) => p.startsWith("/film/post-production"),
  },
  {
    href: "/about",
    label: "About",
    match: (p: string) => p === "/about",
  },
  {
    href: "/digital",
    label: "Websites",
    match: () => false,
  },
  {
    href: "/mobile-apps",
    label: "Mobile Apps",
    match: () => false,
  },
];

export function VxArrow({ size = 13 }: { size?: number }) {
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
        strokeWidth="1.45"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function trackVxSpotlight(e: ReactPointerEvent<HTMLElement>) {
  const rect = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", `${e.clientX - rect.left}px`);
  e.currentTarget.style.setProperty("--my", `${e.clientY - rect.top}px`);
}

export function VxBezel({
  children,
  className = "",
  coreClassName = "",
  ...rest
}: HTMLAttributes<HTMLDivElement> & { coreClassName?: string }) {
  return (
    <div
      className={`vx-bezel ${className}`}
      onPointerMove={trackVxSpotlight}
      {...rest}
    >
      <div className={`vx-bezel__core ${coreClassName}`}>{children}</div>
    </div>
  );
}

export function VxButton({
  href,
  children,
  variant = "solid",
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  variant?: "solid" | "ghost";
  className?: string;
}) {
  return (
    <TransitionLink
      href={href}
      className={`vx-btn vx-btn--${variant} ${className}`}
    >
      <span>{children}</span>
      <i aria-hidden="true">
        <VxArrow />
      </i>
    </TransitionLink>
  );
}

export function VxHeader() {
  const pathname = usePathname();
  const [openPath, setOpenPath] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const open = openPath === pathname;

  useEffect(() => {
    const sentinel = document.createElement("div");
    sentinel.style.cssText =
      "position:absolute;top:0;height:64px;width:1px;pointer-events:none";
    document.body.prepend(sentinel);
    const io = new IntersectionObserver(([entry]) =>
      setScrolled(!entry.isIntersecting),
    );
    io.observe(sentinel);
    return () => {
      io.disconnect();
      sentinel.remove();
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) =>
      event.key === "Escape" && setOpenPath(null);
    document.addEventListener("keydown", onKey);
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`vx-header ${scrolled ? "is-scrolled" : ""} ${open ? "is-open" : ""}`}
    >
      <div className="vx-header__bar">
        <TransitionLink
          href="/"
          className="vx-brand"
          aria-label="Made by Imran. Home"
        >
          <svg
            viewBox="0 0 64 64"
            width="26"
            height="26"
            aria-hidden="true"
            focusable="false"
          >
            <path
              d="M8 48V22h9v6c4-10 16-10 20 0 5-10 19-7 19 4v16h-9V34c0-7-10-7-10 0v14h-9V34c0-7-11-7-11 0v14Z"
              fill="currentColor"
            />
            <circle cx="52" cy="12" r="5" fill="#dfc298" />
          </svg>
          <span>
            {content.brand}
            <b>.</b>
          </span>
        </TransitionLink>

        <nav className="vx-nav" aria-label="Film and studio navigation">
          {links.map((link) => (
            <TransitionLink
              key={link.href}
              href={link.href}
              aria-current={link.match(pathname) ? "page" : undefined}
            >
              {link.label}
            </TransitionLink>
          ))}
        </nav>

        <div className="vx-header__end">
          <VxButton href="/about#contact" className="vx-header__cta">
            Let’s Talk
          </VxButton>
          <button
            type="button"
            className="vx-burger"
            aria-expanded={open}
            aria-controls="vx-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() =>
              setOpenPath((value) => (value === pathname ? null : pathname))
            }
          >
            <span />
            <span />
          </button>
        </div>
      </div>

      <div id="vx-menu" className="vx-menu" hidden={!open}>
        <nav aria-label="Mobile menu">
          {[...links, { href: "/about#contact", label: "Let’s Talk" }].map(
            (link, index) => (
              <TransitionLink
                key={link.href + link.label}
                href={link.href}
                onClick={() => setOpenPath(null)}
              >
                <small>0{index + 1}</small>
                <span>{link.label}</span>
              </TransitionLink>
            ),
          )}
        </nav>
        <a className="vx-menu__mail" href={`mailto:${content.email}`}>
          {content.email}
        </a>
      </div>
    </header>
  );
}

export function VxFooter() {
  return (
    <footer className="vx-footer">
      <div className="vx-footer__inner">
        <div className="vx-footer__top">
          <p className="vx-footer__big">
            <span>Have a story or product worth building?</span>
            <TransitionLink href="/about#contact">
              Let’s Talk <VxArrow size={16} />
            </TransitionLink>
          </p>

          <div className="vx-footer__cols">
            <div>
              <h2>Film Studio</h2>
              <TransitionLink href="/film#work">All 12 Films</TransitionLink>
              <TransitionLink href="/film/cinematography">
                Cinematography
              </TransitionLink>
              <TransitionLink href="/film/post-production">
                Post-Production
              </TransitionLink>
            </div>
            <div>
              <h2>All Worlds</h2>
              <TransitionLink href="/about">About Imran</TransitionLink>
              <TransitionLink href="/digital">Website Studio</TransitionLink>
              <TransitionLink href="/mobile-apps">Mobile Apps</TransitionLink>
            </div>
            <div>
              <h2>Direct</h2>
              <TransitionLink href="/about#contact">Let’s Talk</TransitionLink>
              <a href={`mailto:${content.email}`}>{content.email}</a>
              <span>Personal reply within 24 hours</span>
            </div>
          </div>
        </div>

        <div className="vx-footer__base">
          <span>
            © {new Date().getFullYear()} {content.brand}
          </span>
          <span>
            Imran · Filmmaker, Website Architect &amp; Mobile App Developer
          </span>
        </div>
      </div>
    </footer>
  );
}

export function VxMarquee({
  items,
  label,
}: {
  items: string[];
  label: string;
}) {
  const [paused, setPaused] = useState(false);
  return (
    <section className="vx-marquee" aria-label={label}>
      <div className="vx-marquee__inner">
        <div className="vx-marquee__viewport">
          <div className={`vx-marquee__track ${paused ? "is-paused" : ""}`}>
            {[0, 1].map((copy) => (
              <ul key={copy} aria-hidden={copy === 1 ? true : undefined}>
                {items.map((name) => (
                  <li key={name}>{name}</li>
                ))}
              </ul>
            ))}
          </div>
        </div>
        <button
          type="button"
          className="vx-marquee__btn"
          onClick={() => setPaused((p) => !p)}
          aria-label={paused ? `Play ${label}` : `Pause ${label}`}
        >
          {paused ? "Play" : "Pause"}
        </button>
      </div>
    </section>
  );
}

/** Shared motion, reveal, parallax, scrubbed rails, and exact same-page anchor alignment. */
export function VxMotion() {
  const pathname = usePathname();
  const progressRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    document.documentElement.classList.add("vx-ready");

    const revealElements = [
      ...document.querySelectorAll<HTMLElement>("[data-reveal]"),
    ];
    if (reduced) {
      revealElements.forEach((el) => el.classList.add("is-in"));
    }

    const observer = reduced
      ? null
      : new IntersectionObserver(
          (entries) =>
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                entry.target.classList.add("is-in");
                observer?.unobserve(entry.target);
              }
            }),
          { rootMargin: "0px 0px -8% 0px", threshold: 0.05 },
        );
    revealElements.forEach((el) => observer?.observe(el));

    const context = gsap.context(() => {
      if (!reduced) {
        gsap.utils
          .toArray<HTMLElement>("[data-parallax]")
          .forEach((element) => {
            const amount = Number(element.dataset.parallax || 8);
            gsap.fromTo(
              element,
              { yPercent: -amount / 2 },
              {
                yPercent: amount / 2,
                ease: "none",
                scrollTrigger: {
                  trigger: element.parentElement,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: 1,
                },
              },
            );
          });

        gsap.utils.toArray<HTMLElement>("[data-vx-rail]").forEach((rail) => {
          gsap.fromTo(
            rail,
            { scaleX: 0 },
            {
              scaleX: 1,
              ease: "none",
              scrollTrigger: {
                trigger: rail.parentElement,
                start: "top 82%",
                end: "bottom 50%",
                scrub: 0.5,
              },
            },
          );
        });
      }
    });

    let raf = 0;
    const updateProgress = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0})`;
      }
    };
    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(updateProgress);
    };
    updateProgress();
    window.addEventListener("scroll", onScroll, { passive: true });

    // Ensure plain <a href="#section"> pills also align with exact header offset
    const onAnchorClick = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey ||
        event.button !== 0
      )
        return;
      const anchor = (event.target as Element).closest<HTMLAnchorElement>(
        "a[href^='#']",
      );
      if (!anchor) return;
      const hash = anchor.getAttribute("href");
      if (!hash || hash === "#") return;
      if (scrollToHash(hash)) {
        event.preventDefault();
        window.history.pushState(
          null,
          "",
          `${window.location.pathname}${window.location.search}${hash}`,
        );
      }
    };
    document.addEventListener("click", onAnchorClick);

    return () => {
      if (raf) window.cancelAnimationFrame(raf);
      observer?.disconnect();
      context.revert();
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("click", onAnchorClick);
    };
  }, [pathname]);

  return (
    <span className="vx-scroll-progress" aria-hidden="true">
      <span ref={progressRef} />
    </span>
  );
}

export function VxKicker({
  no,
  children,
}: {
  no: string;
  children: React.ReactNode;
}) {
  return (
    <p className="vx-kicker" data-reveal>
      <span>{no}</span>
      {children}
    </p>
  );
}

export function VxSectionHead({
  no,
  eyebrow,
  title,
  lede,
  id,
}: {
  no: string;
  eyebrow: string;
  title: React.ReactNode;
  lede?: string;
  id?: string;
}) {
  return (
    <header className="vx-section-head">
      <div>
        <VxKicker no={no}>{eyebrow}</VxKicker>
        <h2 id={id} className="vx-h2" data-reveal>
          {title}
        </h2>
      </div>
      {lede && (
        <p className="vx-lede" data-reveal>
          {lede}
        </p>
      )}
    </header>
  );
}
