"use client";
import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { TransitionLink } from "@/components/navigation";
import { LanguageSwitcher } from "@/components/language-switcher";
import { usePathname } from "@/i18n/navigation";
import { content } from "@/content/portfolio";
import "./mobile.css";

const navLinks = [
  { href: "/mobile-apps", label: "Overview", match: (p: string) => p === "/mobile-apps" },
  { href: "/mobile-apps/ios", label: "iOS", match: (p: string) => p.startsWith("/mobile-apps/ios") },
  { href: "/mobile-apps/android", label: "Android", match: (p: string) => p.startsWith("/mobile-apps/android") },
  { href: "/mobile-apps/process", label: "Process", match: (p: string) => p.startsWith("/mobile-apps/process") },
  { href: "/contact#contact-form", label: "Let’s Talk", match: (p: string) => p === "/contact" },
];

function Arrow() {
  return (
    <svg viewBox="0 0 16 16" width="12" height="12" aria-hidden="true" focusable="false">
      <path d="M4 12 12 4M5.5 4H12v6.5" fill="none" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

export function MxButton({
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
    <TransitionLink href={href} className={`mx-btn mx-btn--${variant} ${className}`}>
      <span>{children}</span>
      <i aria-hidden="true">
        <Arrow />
      </i>
    </TransitionLink>
  );
}

export function MxHeader() {
  const tCommon = useTranslations("common");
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
    <header className={`mx-header ${scrolled ? "is-scrolled" : ""} ${open ? "is-open" : ""}`}>
      <div className="mx-header__bar">
        <TransitionLink href="/" className="mx-brand" aria-label="Made by Imran. Home">
          <svg viewBox="0 0 64 64" width="26" height="26" aria-hidden="true" focusable="false">
            <path
              d="M8 48V22h9v6c4-10 16-10 20 0 5-10 19-7 19 4v16h-9V34c0-7-10-7-10 0v14h-9V34c0-7-11-7-11 0v14Z"
              fill="currentColor"
            />
            <circle cx="52" cy="12" r="5" fill="#7c5cff" />
          </svg>
          <span>
            {content.brand}
            <b>.</b>
          </span>
        </TransitionLink>

        <nav className="mx-nav" aria-label="Mobile apps">
          {navLinks.map((l) => (
            <TransitionLink key={l.href} href={l.href} aria-current={l.match(pathname) ? "page" : undefined}>
              {l.label}
            </TransitionLink>
          ))}
        </nav>

        <div className="mx-header__end">
          <LanguageSwitcher />
          <MxButton href="/contact#contact-form" className="mx-header__cta">
            {tCommon("nav.letsTalk")}
          </MxButton>
          <button
            type="button"
            className="mx-burger"
            aria-expanded={open}
            aria-controls="mx-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpenPath((p) => (p === pathname ? null : pathname))}
          >
            <span />
            <span />
          </button>
        </div>
      </div>

      <div id="mx-menu" className="mx-menu" hidden={!open}>
        <nav aria-label="Mobile apps menu">
          {[
            ...navLinks,
            { href: "/film", label: "Film work" },
            { href: "/digital", label: "Website work" },
          ].map((l, i) => (
            <TransitionLink
              key={l.href}
              href={l.href}
              style={{ "--i": i } as React.CSSProperties}
              onClick={() => setOpenPath(null)}
            >
              <small>0{i + 1}</small>
              {l.label}
            </TransitionLink>
          ))}
        </nav>
        <a className="mx-menu__mail" href={`mailto:${content.email}`}>
          {content.email}
        </a>
      </div>
    </header>
  );
}

export function MxFooter() {
  return (
    <footer className="mx-footer">
      <div className="mx-footer__top">
        <p className="mx-footer__big">
          Have an app idea?
          <br />
          <TransitionLink href="/contact">Let’s build it.</TransitionLink>
        </p>
        <div className="mx-footer__cols">
          <div>
            <h2>Mobile</h2>
            <TransitionLink href="/mobile-apps">Overview</TransitionLink>
            <TransitionLink href="/mobile-apps/ios">iOS</TransitionLink>
            <TransitionLink href="/mobile-apps/android">Android</TransitionLink>
            <TransitionLink href="/mobile-apps/process">Process</TransitionLink>
          </div>
          <div>
            <h2>Studio</h2>
            <TransitionLink href="/contact#contact-form">Let’s Talk</TransitionLink>
            <TransitionLink href="/film">Film work</TransitionLink>
            <TransitionLink href="/digital">Websites</TransitionLink>
          </div>
          <div>
            <h2>Write</h2>
            <a href={`mailto:${content.email}`}>{content.email}</a>
            {content.phone && <a href={`tel:${content.phone.replace(/\s/g, "")}`}>{content.phone}</a>}
            {content.whatsapp && (
              <a href={`https://wa.me/${content.whatsapp}`} target="_blank" rel="noopener noreferrer">
                WhatsApp ↗
              </a>
            )}
          </div>
        </div>
      </div>
      <div className="mx-footer__base">
        <span>
          © {new Date().getFullYear()} {content.brand}
        </span>
        <span>iOS · Android · Product Design · Launch</span>
      </div>
    </footer>
  );
}

/** Adds .is-in to [data-reveal] elements as they enter the viewport. */
export function MxReveal() {
  const pathname = usePathname();
  useEffect(() => {
    const els = [...document.querySelectorAll<HTMLElement>("[data-reveal]")];
    document.documentElement.classList.add("mx-ready");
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
  }, [pathname]);
  return null;
}
