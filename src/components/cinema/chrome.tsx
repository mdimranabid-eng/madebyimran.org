"use client";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { TransitionLink } from "@/components/navigation";
import { content } from "@/content/portfolio";
import "./cinema.css";

const links = [
  { href: "/film#work", label: "Work", match: (p: string) => p === "/film" || /^\/film\/(?!cinematography|post-production)/.test(p) },
  { href: "/film/cinematography", label: "Cinematography", match: (p: string) => p.startsWith("/film/cinematography") },
  { href: "/film/post-production", label: "Post-production", match: (p: string) => p.startsWith("/film/post-production") },
  { href: "/about", label: "About", match: (p: string) => p === "/about" },
];

function Arrow() {
  return (
    <svg viewBox="0 0 16 16" width="12" height="12" aria-hidden="true" focusable="false">
      <path d="M4 12 12 4M5.5 4H12v6.5" fill="none" stroke="currentColor" strokeWidth="1.3" />
    </svg>
  );
}

export function CxButton({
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
    <TransitionLink href={href} className={`cx-btn cx-btn--${variant} ${className}`}>
      <span>{children}</span>
      <i aria-hidden="true">
        <Arrow />
      </i>
    </TransitionLink>
  );
}

export function CxHeader() {
  const pathname = usePathname();
  const [openPath, setOpenPath] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const open = openPath === pathname;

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
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpenPath(null);
    document.addEventListener("keydown", onKey);
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  return (
    <header className={`cx-header ${scrolled ? "is-scrolled" : ""} ${open ? "is-open" : ""}`}>
      <div className="cx-header__bar">
        <TransitionLink href="/" className="cx-brand" aria-label="Made by Imran. Home">
          <svg viewBox="0 0 64 64" width="28" height="28" aria-hidden="true" focusable="false">
            <path
              d="M8 48V22h9v6c4-10 16-10 20 0 5-10 19-7 19 4v16h-9V34c0-7-10-7-10 0v14h-9V34c0-7-11-7-11 0v14Z"
              fill="currentColor"
            />
            <circle cx="52" cy="12" r="5" fill="#c9ad86" />
          </svg>
          <span>
            {content.brand}
            <b>.</b>
          </span>
        </TransitionLink>
        <nav className="cx-nav" aria-label="Film">
          {links.map((l) => (
            <TransitionLink key={l.href} href={l.href} aria-current={l.match(pathname) ? "page" : undefined}>
              {l.label}
            </TransitionLink>
          ))}
        </nav>
        <div className="cx-header__end">
          <CxButton href="/about#contact" className="cx-header__cta">
            Let’s talk
          </CxButton>
          <button
            type="button"
            className="cx-burger"
            aria-expanded={open}
            aria-controls="cx-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpenPath((p) => (p === pathname ? null : pathname))}
          >
            <span />
            <span />
          </button>
        </div>
      </div>
      <div id="cx-menu" className="cx-menu" hidden={!open}>
        <nav aria-label="Film menu">
          {[...links, { href: "/digital", label: "Digital work" }, { href: "/about#contact", label: "Let’s talk" }].map(
            (l, i) => (
              <TransitionLink key={l.href} href={l.href} style={{ "--i": i } as React.CSSProperties} onClick={() => setOpenPath(null)}>
                <small>0{i + 1}</small>
                {l.label}
              </TransitionLink>
            ),
          )}
        </nav>
        <a className="cx-menu__mail" href={`mailto:${content.email}`}>
          {content.email}
        </a>
      </div>
    </header>
  );
}

export function CxFooter() {
  return (
    <footer className="cx-footer">
      <div className="cx-footer__top">
        <p className="cx-footer__big">
          Have a film in mind?
          <br />
          <TransitionLink href="/about#contact">Let’s talk.</TransitionLink>
        </p>
        <div className="cx-footer__cols">
          <div>
            <h2>Film</h2>
            <TransitionLink href="/film#work">Selected work</TransitionLink>
            <TransitionLink href="/film/cinematography">Cinematography</TransitionLink>
            <TransitionLink href="/film/post-production">Post-production</TransitionLink>
          </div>
          <div>
            <h2>Studio</h2>
            <TransitionLink href="/about">About</TransitionLink>
            <TransitionLink href="/about#contact">Let’s Talk</TransitionLink>
            <TransitionLink href="/digital">Digital work</TransitionLink>
          </div>
          <div>
            <h2>Write</h2>
            <a href={`mailto:${content.email}`}>{content.email}</a>
            {content.phone && <a href={`tel:${content.phone.replace(/\s/g, "")}`}>{content.phone}</a>}
          </div>
        </div>
      </div>
      <div className="cx-footer__base">
        <span>
          © {new Date().getFullYear()} {content.brand}
        </span>
        <span>Cinematography · Editing · Post-production</span>
      </div>
    </footer>
  );
}

/** Adds .is-in to [data-reveal] elements as they enter the viewport. */
export function CxReveal() {
  const pathname = usePathname();
  useEffect(() => {
    const els = [...document.querySelectorAll<HTMLElement>("[data-reveal]")];
    document.documentElement.classList.add("cx-ready");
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
    const scrollHash = () => {
      if (window.location.hash !== "#contact") return;
      const target = document.getElementById("contact");
      if (!target) return;
      const offset =
        document.querySelector(".cx-header")?.getBoundingClientRect().height || 88;
      const top = target.getBoundingClientRect().top + window.scrollY - offset - 12;
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.scrollTo({ top, behavior: reduced ? "instant" : "smooth" });
      target.focus({ preventScroll: true });
    };
    const t = window.setTimeout(scrollHash, 140);
    window.addEventListener("hashchange", scrollHash);
    return () => {
      io.disconnect();
      window.clearTimeout(t);
      window.removeEventListener("hashchange", scrollHash);
    };
  }, [pathname]);
  return null;
}
