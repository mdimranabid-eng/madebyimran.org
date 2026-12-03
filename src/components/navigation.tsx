"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, type ComponentProps } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import { content } from "@/content/portfolio";
gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText, ScrollToPlugin);
function scrollToHash(id: string) {
  const target = document.getElementById(id);
  if (!target) return;
  gsap.killTweensOf(window);
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  target.scrollIntoView({
    behavior: reduced ? "instant" : "smooth",
    block: "start",
  });
  target.focus({ preventScroll: true });
}
export function TransitionLink({
  href,
  children,
  onClick,
  ...props
}: ComponentProps<typeof Link>) {
  const router = useRouter();
  return (
    <Link
      href={href}
      {...props}
      onClick={(event) => {
        onClick?.(event);
        if (
          event.defaultPrevented ||
          event.metaKey ||
          event.ctrlKey ||
          event.shiftKey ||
          event.altKey ||
          event.button !== 0 ||
          props.target === "_blank"
        )
          return;
        if (
          typeof href === "string" &&
          (href.endsWith("#contact") ||
            href.endsWith("#contact-form") ||
            href.endsWith("#lets-talk-form"))
        ) {
          event.preventDefault();
          const [path, hash] = href.split("#");
          if (path === window.location.pathname) {
            router.push(href, { scroll: false });
            scrollToHash(hash);
          } else {
            router.push(href);
          }
          return;
        }
        if (
          typeof href !== "string" ||
          !href.startsWith("/") ||
          href.includes("#") ||
          window.matchMedia("(prefers-reduced-motion: reduce)").matches
        )
          return;
        if (href === window.location.pathname) return;
        event.preventDefault();
        gsap.to("#transition-veil", {
          scaleY: 1,
          transformOrigin: "bottom",
          duration: 0.3,
          ease: "power3.inOut",
          onComplete: () => {
            router.push(href, { scroll: true });
          },
        });
      }}
    >
      {children}
    </Link>
  );
}
export function Navigation() {
  const pathname = usePathname();
  const isFilm = pathname.startsWith("/film");
  const isDigital = pathname.startsWith("/digital");
  useEffect(() => {
    if (isFilm || isDigital) {
      try {
        localStorage.setItem("imran:path:v1", isFilm ? "/film" : "/digital");
      } catch {}
    }
  }, [isFilm, isDigital]);
  return (
    <header className={`site-header ${pathname === "/" ? "on-entry" : ""}`}>
      <TransitionLink
        href="/"
        className="brand"
        aria-label="Made by Imran. Home"
      >
        <span className="brand-mark" aria-hidden="true">
          <svg viewBox="0 0 64 64" width="35" height="35" focusable="false">
            <path
              d="M8 48V22h9v6c4-10 16-10 20 0 5-10 19-7 19 4v16h-9V34c0-7-10-7-10 0v14h-9V34c0-7-11-7-11 0v14Z"
              fill="currentColor"
            />
            <circle cx="52" cy="12" r="5" fill="#c9ad86" />
          </svg>
        </span>
        <span>
          {content.brand}
          <span className="brand-dot">.</span>
        </span>
      </TransitionLink>
      <nav className="path-switch" aria-label="Explore disciplines">
        <TransitionLink href="/film" aria-current={isFilm ? "page" : undefined}>
          Film <span>& documentary</span>
        </TransitionLink>
        <TransitionLink
          href="/digital"
          aria-current={isDigital ? "page" : undefined}
        >
          Digital <span>experiences</span>
        </TransitionLink>
      </nav>
      <TransitionLink
        href="/about#contact"
        className="about-link"
        aria-current={pathname === "/about" ? "page" : undefined}
      >
        Let’s Talk <span aria-hidden="true">↗</span>
      </TransitionLink>
    </header>
  );
}
export function MotionShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const scope = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      gsap.set("#transition-veil", { scaleY: 0 });
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const root = scope.current;
        if (!root) return;
        const splits: SplitText[] = [];
        root
          .querySelectorAll<HTMLElement>("h1:not([data-entry-heading])")
          .forEach((heading) => {
            splits.push(
              SplitText.create(heading, {
                type: "lines",
                mask: "lines",
                autoSplit: true,
                aria: "auto",
                onSplit(self) {
                  return gsap.from(self.lines, {
                    yPercent: 108,
                    duration: 1.15,
                    stagger: 0.1,
                    ease: "power4.out",
                  });
                },
              }),
            );
          });
        gsap.from(".page-enter:not(h1):not(.digital-hero-stage)", {
          y: 22,
          opacity: 0,
          duration: 0.85,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "opacity,transform",
        });
        gsap.from(".digital-hero-stage", {
          y: 35,
          duration: 1.25,
          ease: "power3.out",
        });
        const headings = root.querySelectorAll<HTMLElement>(
          ".section-heading h2, .project-story h2, .stills h2, .capabilities h2, .case-process h2, .case-results h2, .contact-section h2, .closing-cta > a",
        );
        headings.forEach((heading) => {
          splits.push(
            SplitText.create(heading, {
              type: "lines",
              mask: "lines",
              autoSplit: true,
              aria: "auto",
              onSplit(self) {
                return gsap.from(self.lines, {
                  yPercent: 105,
                  duration: 1.1,
                  stagger: 0.1,
                  ease: "power3.out",
                  scrollTrigger: {
                    trigger: heading,
                    start: "top 91%",
                    once: true,
                  },
                });
              },
            }),
          );
        });
        root
          .querySelectorAll<HTMLElement>(
            ".project-story > div, .project-story aside, .case-process > div, .capability, .contact-form",
          )
          .forEach((element, index) => {
            gsap.from(element, {
              y: 30,
              opacity: 0,
              duration: 0.9,
              delay: (index % 4) * 0.05,
              ease: "power3.out",
              clearProps: "opacity,transform",
              scrollTrigger: { trigger: element, start: "top 94%", once: true },
            });
          });
        root
          .querySelectorAll<HTMLElement>(
            ".film-card-image, .case-visual, .stills-grid img, .about-image",
          )
          .forEach((element) => {
            gsap.from(element, {
              clipPath: "inset(8% 0% 8% 0%)",
              scale: 0.97,
              duration: 1.2,
              ease: "power3.out",
              clearProps: "clipPath,transform",
              scrollTrigger: { trigger: element, start: "top 94%", once: true },
            });
          });
        gsap.fromTo(
          ".reading-progress",
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: "none",
            scrollTrigger: {
              trigger: document.documentElement,
              start: 0,
              end: "max",
              scrub: true,
            },
          },
        );
        const refresh = () => ScrollTrigger.refresh();
        document.fonts.ready.then(refresh);
        window.addEventListener("load", refresh);
        return () => {
          window.removeEventListener("load", refresh);
          splits.forEach((split) => split.revert());
        };
      });
      mm.add(
        "(min-width: 760px) and (prefers-reduced-motion: no-preference)",
        () => {
          const root = scope.current;
          if (!root) return;
          root
            .querySelectorAll<HTMLElement>(
              ".film-hero .preview, .project-video .preview",
            )
            .forEach((element) => {
              gsap.fromTo(
                element,
                { yPercent: -4, scale: 1.12 },
                {
                  yPercent: 7,
                  scale: 1.05,
                  ease: "none",
                  scrollTrigger: {
                    trigger: element.parentElement,
                    start: "top top",
                    end: "bottom top",
                    scrub: 1,
                  },
                },
              );
            });
          root
            .querySelectorAll<HTMLElement>(
              ".film-card-image .preview img, .stills-grid img",
            )
            .forEach((element) => {
              gsap.fromTo(
                element,
                { yPercent: -3, scale: 1.08 },
                {
                  yPercent: 3,
                  scale: 1.08,
                  ease: "none",
                  scrollTrigger: {
                    trigger: element.parentElement,
                    start: "top bottom",
                    end: "bottom top",
                    scrub: 1.2,
                  },
                },
              );
            });
        },
      );
      mm.add(
        "(pointer: fine) and (prefers-reduced-motion: no-preference)",
        () => {
          const cleanups = [
            ...(scope.current?.querySelectorAll<HTMLElement>(".magnetic") ||
              []),
          ].map((el) => {
            const move = (e: PointerEvent) => {
              const rect = el.getBoundingClientRect();
              gsap.to(el, {
                x: (e.clientX - rect.left - rect.width / 2) * 0.12,
                y: (e.clientY - rect.top - rect.height / 2) * 0.12,
                duration: 0.3,
                overwrite: true,
              });
            };
            const reset = () => {
              gsap.to(el, { x: 0, y: 0, duration: 0.5, overwrite: true });
            };
            el.addEventListener("pointermove", move);
            el.addEventListener("pointerleave", reset);
            return () => {
              el.removeEventListener("pointermove", move);
              el.removeEventListener("pointerleave", reset);
              gsap.killTweensOf(el);
              gsap.set(el, { clearProps: "transform" });
            };
          });
          return () => cleanups.forEach((cleanup) => cleanup());
        },
      );
      const anchorFrame = requestAnimationFrame(() => {
        if (window.location.hash === "#contact") scrollToHash("contact");
        else if (window.location.hash === "#contact-form")
          scrollToHash("contact-form");
        else if (window.location.hash === "#lets-talk-form")
          scrollToHash("lets-talk-form");
        else if (!window.location.hash) {
          window.scrollTo({ top: 0, left: 0, behavior: "instant" });
        }
      });
      return () => {
        cancelAnimationFrame(anchorFrame);
        gsap.killTweensOf(window);
        mm.revert();
      };
    },
    { scope, dependencies: [pathname], revertOnUpdate: true },
  );
  return (
    <div ref={scope}>
      {children}
      <div className="reading-progress" aria-hidden="true" />
      <div id="transition-veil" aria-hidden="true" />
    </div>
  );
}
export function Footer() {
  return (
    <footer className="site-footer">
      <span>
        {content.brand} © {new Date().getFullYear()}
      </span>
      <span>Independent in spirit. Intentional by design.</span>
      <TransitionLink href="/about#contact">
        Let’s make something <span aria-hidden="true">↗</span>
      </TransitionLink>
    </footer>
  );
}
