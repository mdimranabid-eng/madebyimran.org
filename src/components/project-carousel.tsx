"use client";
import Image from "next/image";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { content, websitePreviews } from "@/content/portfolio";
import { TransitionLink } from "./navigation";

// Sample the image beneath the button, keeping preview contrast local and inexpensive.
function updateButtonContrast(image: HTMLImageElement) {
  const screen = image.closest<HTMLElement>(".carousel-screen");
  if (!screen) return;
  try {
    const canvas = document.createElement("canvas");
    canvas.width = 24;
    canvas.height = 8;
    const context = canvas.getContext("2d", { willReadFrequently: true });
    if (!context) return;
    // Guard against drawing with zero-dimension images
    if (!image.naturalWidth || !image.naturalHeight) return;
    context.drawImage(
      image,
      image.naturalWidth * 0.32,
      image.naturalHeight * 0.8,
      image.naturalWidth * 0.36,
      image.naturalHeight * 0.16,
      0,
      0,
      24,
      8,
    );
    const pixels = context.getImageData(0, 0, 24, 8).data;
    let luminance = 0;
    for (let index = 0; index < pixels.length; index += 4) {
      luminance +=
        (pixels[index] * 0.2126 +
          pixels[index + 1] * 0.7152 +
          pixels[index + 2] * 0.0722) /
        255;
    }
    screen.dataset.buttonTone =
      luminance / (pixels.length / 4) < 0.5 ? "light" : "dark";
  } catch {
    // A solid background and contrasting border remain visible if sampling fails.
    screen.dataset.buttonTone = "light";
  }
}

const subscribeMotion = (notify: () => void) => {
  const media = matchMedia("(prefers-reduced-motion: reduce)");
  media.addEventListener("change", notify);
  return () => media.removeEventListener("change", notify);
};
const readMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
const mod = (n: number) => (n + content.cases.length) % content.cases.length;

export function ProjectCarousel() {
  const root = useRef<HTMLDivElement>(null);
  const touch = useRef<number | null>(null);
  const swiped = useRef(false);
  const [active, setActive] = useState(0);
  const [view, setView] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [visible, setVisible] = useState(false);
  const [pageVisible, setPageVisible] = useState(true);
  const reduced = useSyncExternalStore(subscribeMotion, readMotion, () => true);
  const playing = !hovered && !focused && visible && pageVisible && !reduced;

  function go(index: number) {
    setActive(mod(index));
    setView(0);
  }
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { threshold: 0.25 },
    );
    if (root.current) observer.observe(root.current);
    const onVisibility = () => setPageVisible(!document.hidden);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);
  useEffect(() => {
    if (!playing) return;
    const timer = setInterval(() => {
      setActive((value) => mod(value + 1));
      setView(0);
    }, 8000);
    return () => clearInterval(timer);
  }, [playing, active]);
  useEffect(() => {
    if (!playing) return;
    const timer = setInterval(() => setView((value) => value + 1), 3000);
    return () => clearInterval(timer);
  }, [playing, active]);

  return (
    <div
      className="project-carousel coverflow"
      ref={root}
      role="region"
      aria-label="Website project carousel"
      aria-roledescription="carousel"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocusCapture={() => setFocused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget))
          setFocused(false);
      }}
      onKeyDown={(event) => {
        if (event.key === "ArrowRight") {
          event.preventDefault();
          go(active + 1);
        }
        if (event.key === "ArrowLeft") {
          event.preventDefault();
          go(active - 1);
        }
      }}
    >
      <div className="coverflow-heading">
        <div>
          <span className="small-mono">Selected websites</span>
          <h2>Explore the work.</h2>
        </div>
        <TransitionLink className="mobile-page-link" href="/mobile-apps">
          Looking for mobile app design? ↗
        </TransitionLink>
      </div>
      <div
        className="coverflow-stage"
        onPointerDown={(event) => {
          if (event.pointerType === "touch") {
            touch.current = event.clientX;
            swiped.current = false;
          }
        }}
        onPointerUp={(event) => {
          if (touch.current !== null) {
            const delta = event.clientX - touch.current;
            if (Math.abs(delta) > 45) {
              go(active + (delta < 0 ? 1 : -1));
              swiped.current = true;
            }
            touch.current = null;
          }
        }}
        onPointerCancel={() => {
          touch.current = null;
        }}
        onClickCapture={(event) => {
          if (swiped.current) {
            event.preventDefault();
            event.stopPropagation();
            swiped.current = false;
          }
        }}
      >
        {content.cases.map((project, index) => {
          let offset = mod(index - active);
          if (offset > content.cases.length / 2) offset -= content.cases.length;
          const selected = offset === 0;
          const pages = websitePreviews[project.slug] ?? [
            { src: project.screenshots[0], label: "Home", url: project.live },
          ];
          const preview = pages[selected ? view % pages.length : 0];
          const address = new URL(preview.url);
          return (
            <article
              key={project.slug}
              className={`coverflow-card ${selected ? "is-active" : ""}`}
              data-offset={offset}
              aria-hidden={!selected}
              inert={!selected}
              style={
                {
                  "--offset": offset,
                  "--distance": Math.abs(offset),
                  "--direction": Math.sign(offset),
                  zIndex: 10 - Math.abs(offset),
                } as React.CSSProperties
              }
            >
              <div className="case-card">
                <div className="carousel-browser">
                  <div className="browser-label">
                    <span aria-hidden="true">● ● ●</span>
                    <span>
                      {address.hostname}
                      {address.pathname === "/" ? "" : address.pathname}
                      {address.hash}
                    </span>
                    <span className="preview-page-name">{preview.label}</span>
                  </div>
                  <div className="carousel-screen">
                    <Image
                      key={preview.src}
                      src={preview.src}
                      alt={`${project.title} — ${preview.label} page preview`}
                      fill
                      sizes="(max-width:700px) 82vw, 650px"
                      loading={selected ? "eager" : "lazy"}
                      onLoad={(event) =>
                        updateButtonContrast(event.currentTarget)
                      }
                    />
                    {selected && (
                      <a
                        className="coverflow-open-site"
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Open ${project.title} website (new tab)`}
                      >
                        Open website <span aria-hidden="true">↗</span>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
      <div className="coverflow-navigation">
        <button
          className="coverflow-arrow"
          aria-label="Previous website"
          onClick={() => go(active - 1)}
        >
          <svg
            width="38"
            height="24"
            viewBox="0 0 40 24"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M35 12H5m8-7-8 7 8 7"
              stroke="currentColor"
              strokeWidth="1.3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
        <div className="coverflow-dots" aria-label="Choose a website">
          {content.cases.map((project, index) => (
            <button
              key={project.slug}
              aria-label={`Show ${project.title}`}
              aria-current={active === index ? "true" : undefined}
              onClick={() => go(index)}
            >
              <span />
            </button>
          ))}
        </div>
        <button
          className="coverflow-arrow"
          aria-label="Next website"
          onClick={() => go(active + 1)}
        >
          <svg
            width="38"
            height="24"
            viewBox="0 0 40 24"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M5 12h30m-8-7 8 7-8 7"
              stroke="currentColor"
              strokeWidth="1.3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>
      <div className="coverflow-caption">
        <span className="small-mono">{content.cases[active].category}</span>
        <h3>{content.cases[active].title}</h3>
        <p>{content.cases[active].description}</p>
      </div>
    </div>
  );
}
