"use client";
import Image from "next/image";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { useTranslations } from "next-intl";
import { TransitionLink } from "@/components/navigation";
import { categoryKeys } from "@/lib/film-i18n";
import {
  filmCategories,
  filmProjects,
  formatRuntime,
  getProject,
  posterUrl,
  previewUrl,
  reelClips,
  videoUrl,
  type FilmCategory,
  type FilmProject,
} from "@/content/film-work";


const prefersReduced = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function subscribeReducedMotion(cb: () => void) {
  const mql = window.matchMedia("(prefers-reduced-motion: reduce)");
  mql.addEventListener("change", cb);
  return () => mql.removeEventListener("change", cb);
}

function useReducedMotion() {
  return useSyncExternalStore(subscribeReducedMotion, prefersReduced, () => false);
}

/* ------------------------------------------------------------------ */
/* Hero showreel: crossfades between short silent clips.               */
/* ------------------------------------------------------------------ */
const CLIP_SECONDS = 6;
export function CxReel() {
  const clips = reelClips.map((c) => {
    const p = getProject(c.slug)!;
    return {
      ...c,
      src: previewUrl(p.video, c.at, CLIP_SECONDS, 1600),
      poster: posterUrl(p.video, c.at, 1600),
    };
  });
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const reduced = useReducedMotion();
  const activePlaying = playing && !reduced;
  const refs = useRef<(HTMLVideoElement | null)[]>([]);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const v = refs.current[index];
    refs.current.forEach((el, i) => {
      if (el && i !== index) el.pause();
    });
    if (!v || !activePlaying) return;
    v.currentTime = 0;
    v.play().catch(() => setPlaying(false));
  }, [index, activePlaying]);

  // Pause when the hero leaves the viewport or the tab is hidden.
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    let visible = true;
    const sync = () => {
      const v = refs.current[index];
      if (!v) return;
      if (visible && !document.hidden && activePlaying) v.play().catch(() => {});
      else v.pause();
    };
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      sync();
    });
    io.observe(el);
    document.addEventListener("visibilitychange", sync);
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", sync);
    };
  }, [index, activePlaying]);

  const next = () => setIndex((i) => (i + 1) % clips.length);

  return (
    <div className="cx-reel" ref={root}>
      {clips.map((c, i) => (
        <video
          key={c.slug + c.at}
          ref={(el) => {
            refs.current[i] = el;
          }}
          className={i === index ? "is-active" : ""}
          src={reduced || (i !== index && i !== (index + 1) % clips.length) ? undefined : c.src}
          poster={c.poster}
          muted
          playsInline
          preload={i === index ? "auto" : "metadata"}
          onEnded={next}
          aria-hidden="true"
          tabIndex={-1}
        />
      ))}
      <div className="cx-reel__shade" aria-hidden="true" />
      <div className="cx-reel__hud">
        <div className="cx-reel__now" aria-live="off">
          <span className="cx-rec" aria-hidden="true" />
          <span>Now showing</span>
          <strong>{clips[index].label}</strong>
        </div>
        <div className="cx-reel__ticks" role="group" aria-label="Showreel clips">
          {clips.map((c, i) => (
            <button
              key={c.slug + i}
              type="button"
              aria-label={`Show ${c.label}`}
              aria-current={i === index}
              className={i === index && activePlaying ? "is-running" : ""}
              style={{ "--d": `${CLIP_SECONDS}s` } as React.CSSProperties}
              onClick={() => setIndex(i)}
            >
              <span />
            </button>
          ))}
        </div>
        <button
          type="button"
          className="cx-reel__toggle"
          onClick={() => setPlaying((p) => !p)}
          aria-label={activePlaying ? "Pause showreel" : "Play showreel"}
        >
          {activePlaying ? (
            <svg viewBox="0 0 16 16" width="12" height="12" aria-hidden="true">
              <path d="M4 3h3v10H4zM9 3h3v10H9z" fill="currentColor" />
            </svg>
          ) : (
            <svg viewBox="0 0 16 16" width="12" height="12" aria-hidden="true">
              <path d="M4 2.5v11l9-5.5z" fill="currentColor" />
            </svg>
          )}
        </button>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Project card with hover / focus preview.                            */
/* ------------------------------------------------------------------ */
export function CxProjectCard({
  project,
  size = "md",
  index,
}: {
  project: FilmProject;
  size?: "md" | "lg";
  index?: number;
}) {
  const t = useTranslations("film.workIndex");
  const tProjects = useTranslations("filmProjects");
  const video = useRef<HTMLVideoElement>(null);
  const [active, setActive] = useState(false);
  const title = tProjects(`projects.${project.slug}.title`) as string;
  const logline = tProjects(`projects.${project.slug}.logline`);
  const client = (tProjects(`projects.${project.slug}.client`) as string).split(" (")[0];
  const category = t(`categories.${categoryKeys[project.category]}`);
  const start = () => {
    if (prefersReduced() || !window.matchMedia("(hover: hover)").matches) return;
    setActive(true);
    requestAnimationFrame(() => video.current?.play().catch(() => {}));
  };
  const stop = () => {
    video.current?.pause();
    setActive(false);
  };
  return (
    <article className={`cx-card cx-card--${size}`} data-reveal>
      <TransitionLink
        href={`/film/${project.slug}`}
        onPointerEnter={start}
        onPointerLeave={stop}
        onFocus={start}
        onBlur={stop}
      >
        <div className="cx-card__shell">
          <div className="cx-card__media">
            <Image
              src={posterUrl(project.video, project.posterAt, size === "lg" ? 1600 : 1000)}
              alt={t("stillFrom", { title })}
              fill
              unoptimized
              sizes={size === "lg" ? "(max-width: 900px) 100vw, 66vw" : "(max-width: 700px) 100vw, 33vw"}
            />
            {active && (
              <video
                ref={video}
                src={previewUrl(project.video, project.previewAt, 6, size === "lg" ? 1280 : 800)}
                muted
                loop
                playsInline
                aria-hidden="true"
                tabIndex={-1}
              />
            )}
            <span className="cx-card__play" aria-hidden="true">
              <svg viewBox="0 0 16 16" width="14" height="14">
                <path d="M5 3v10l8-5z" fill="currentColor" />
              </svg>
            </span>
            <span className="cx-card__time">{formatRuntime(project.duration)}</span>
          </div>
        </div>
        <div className="cx-card__meta">
          {typeof index === "number" && <span className="cx-card__no">{String(index + 1).padStart(2, "0")}</span>}
          <span>{category}</span>
          <span>{client}</span>
        </div>
        <h3>{title}</h3>
        <p>{logline}</p>
      </TransitionLink>
    </article>
  );
}


/* ------------------------------------------------------------------ */
/* Filterable work index.                                              */
/* ------------------------------------------------------------------ */
export function CxWorkIndex() {
  const [filter, setFilter] = useState<"All" | FilmCategory>("All");
  const list = filmProjects.filter((p) => filter === "All" || p.category === filter);
  return (
    <>
      <div className="cx-filters" role="group" aria-label="Filter films by category">
        {(["All", ...filmCategories] as const).map((c) => {
          const count = c === "All" ? filmProjects.length : filmProjects.filter((p) => p.category === c).length;
          return (
            <button key={c} type="button" aria-pressed={filter === c} onClick={() => setFilter(c)}>
              {c === "All" ? "All work" : c}
              <sup>{count}</sup>
            </button>
          );
        })}
      </div>
      <p className="sr-only" role="status">
        {list.length} films shown
      </p>
      <div className="cx-grid">
        {list.map((p, i) => (
          <CxProjectCard key={p.slug} project={p} index={i} />
        ))}
      </div>
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Full-length player: poster first, loads the film only on demand.    */
/* ------------------------------------------------------------------ */
export function CxPlayer({ project }: { project: FilmProject }) {
  const t = useTranslations("film.player");
  const tProjects = useTranslations("filmProjects");
  const title = tProjects(`projects.${project.slug}.title`) as string;
  const [started, setStarted] = useState(false);
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    if (started) ref.current?.play().catch(() => {});
  }, [started]);
  return (
    <div className="cx-player">
      <div className="cx-player__frame">
        {started ? (
          <video
            ref={ref}
            src={videoUrl(project.video)}
            poster={posterUrl(project.video, project.posterAt, 1920)}
            controls
            playsInline
            preload="auto"
          >
            {t("browserError")}{" "}
            <a href={videoUrl(project.video)}>{t("download")}</a>.
          </video>
        ) : (
          <button type="button" className="cx-player__poster" onClick={() => setStarted(true)}>
            <Image
              src={posterUrl(project.video, project.posterAt, 1920)}
              alt=""
              fill
              unoptimized
              priority
              sizes="100vw"
            />
            <span className="cx-player__btn">
              <i aria-hidden="true">
                <svg viewBox="0 0 16 16" width="20" height="20">
                  <path d="M5 3v10l8-5z" fill="currentColor" />
                </svg>
              </i>
              <span>
                {t("playFilm")} <small>{formatRuntime(project.duration)}</small>
              </span>
            </span>
            <span className="sr-only">{t("play", { title })}</span>
          </button>
        )}
      </div>
    </div>
  );
}

