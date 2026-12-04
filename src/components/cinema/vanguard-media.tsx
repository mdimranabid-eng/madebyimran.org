"use client";

import Image from "next/image";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { useTranslations } from "next-intl";
import { TransitionLink } from "@/components/navigation";
import { VxBezel, VxButton } from "./vanguard-chrome";
import { categoryKeys } from "@/lib/film-i18n";
import {
  filmCategories,
  filmProjects,
  formatRuntime,
  getProject,
  posterUrl,
  previewUrl,
  reelClips,
  type FilmCategory,
  type FilmProject,
} from "@/content/film-work";

const prefersReduced = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const subscribeReduced = (cb: () => void) => {
  const mql = window.matchMedia("(prefers-reduced-motion: reduce)");
  mql.addEventListener("change", cb);
  return () => mql.removeEventListener("change", cb);
};

function useReducedMotion() {
  return useSyncExternalStore(subscribeReduced, prefersReduced, () => false);
}

const CLIP_SECONDS = 7;


export function VxReel() {
  const clips = reelClips.map((clip) => {
    const project = getProject(clip.slug)!;
    return {
      ...clip,
      src: previewUrl(project.video, clip.at, CLIP_SECONDS, 1600),
      poster: posterUrl(project.video, clip.at, 1600),
    };
  });

  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const reduced = useReducedMotion();
  const activePlaying = playing && !reduced;
  const refs = useRef<(HTMLVideoElement | null)[]>([]);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const video = refs.current[index];
    refs.current.forEach((el, i) => {
      if (el && i !== index) el.pause();
    });
    if (!video || !activePlaying) return;
    video.currentTime = 0;
    video.play().catch(() => setPlaying(false));
  }, [index, activePlaying]);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    let visible = true;
    const sync = () => {
      const video = refs.current[index];
      if (!video) return;
      if (visible && !document.hidden && activePlaying) {
        video.play().catch(() => {});
      } else {
        video.pause();
      }
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(el);
    document.addEventListener("visibilitychange", sync);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
    };
  }, [index, activePlaying]);

  return (
    <>
      <div className="vx-reel" ref={root} aria-hidden="true">
        {clips.map((clip, i) => (
          <video
            key={clip.slug + clip.at}
            ref={(el) => {
              refs.current[i] = el;
            }}
            className={i === index ? "is-active" : ""}
            src={
              reduced || (i !== index && i !== (index + 1) % clips.length)
                ? undefined
                : clip.src
            }
            poster={clip.poster}
            muted
            playsInline
            preload={i === index ? "auto" : "metadata"}
            onEnded={() => setIndex((value) => (value + 1) % clips.length)}
            tabIndex={-1}
          />
        ))}
        <div className="vx-reel__shade" />
      </div>

      <div className="vx-gate" aria-hidden="true">
        <i />
        <i />
        <i />
        <i />
      </div>

      <div className="vx-wrap" style={{ position: "relative", zIndex: 3, width: "100%" }}>
        {/* Rendered inside hero flow via portal-free HUD helper if placed directly */}
      </div>
    </>
  );
}

/** Self-contained Hero Background + Interactive HUD Bar */
export function VxHeroStage({ children }: { children: React.ReactNode }) {
  const t = useTranslations("film.reel");
  const tProjects = useTranslations("filmProjects");
  const clipLabels = tProjects.raw("clipLabels") as string[];
  const clips = reelClips.map((clip) => {
    const project = getProject(clip.slug)!;
    return {
      ...clip,
      label: clipLabels[reelClips.indexOf(clip)] ?? clip.label,
      src: previewUrl(project.video, clip.at, CLIP_SECONDS, 1600),
      poster: posterUrl(project.video, clip.at, 1600),
    };
  });

  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const reduced = useReducedMotion();
  const activePlaying = playing && !reduced;
  const refs = useRef<(HTMLVideoElement | null)[]>([]);
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const video = refs.current[index];
    refs.current.forEach((el, i) => {
      if (el && i !== index) el.pause();
    });
    if (!video || !activePlaying) return;
    video.currentTime = 0;
    video.play().catch(() => setPlaying(false));
  }, [index, activePlaying]);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    let visible = true;
    const sync = () => {
      const video = refs.current[index];
      if (!video) return;
      if (visible && !document.hidden && activePlaying) {
        video.play().catch(() => {});
      } else {
        video.pause();
      }
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(el);
    document.addEventListener("visibilitychange", sync);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
    };
  }, [index, activePlaying]);

  return (
    <section
      ref={root}
      className="vx-hero"
      aria-labelledby="film-title"
    >
      <div className="vx-reel" aria-hidden="true">
        {clips.map((clip, i) => (
          <video
            key={clip.slug + clip.at}
            ref={(el) => {
              refs.current[i] = el;
            }}
            className={i === index ? "is-active" : ""}
            src={
              reduced || (i !== index && i !== (index + 1) % clips.length)
                ? undefined
                : clip.src
            }
            poster={clip.poster}
            muted
            playsInline
            preload={i === index ? "auto" : "metadata"}
            onEnded={() => setIndex((value) => (value + 1) % clips.length)}
            tabIndex={-1}
          />
        ))}
        <div className="vx-reel__shade" />
      </div>

      <div className="vx-gate" aria-hidden="true">
        <i />
        <i />
        <i />
        <i />
      </div>

      <div className="vx-wrap vx-hero__inner">
        {children}

        <div className="vx-reel__hud">
          <div className="vx-reel__now">
            <span className="vx-rec" aria-hidden="true" />
            <span>
              {t("counter", {
                index: `0${index + 1}`,
                total: `0${clips.length}`,
              })}
            </span>
            <strong>{clips[index].label}</strong>
          </div>

          <div
            className="vx-reel__ticks"
            role="group"
            aria-label={t("select")}
          >
            {clips.map((clip, i) => (
              <button
                key={clip.slug + i}
                type="button"
                aria-label={t("playClip", { label: clip.label })}
                aria-current={i === index ? "true" : undefined}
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
            className="vx-reel__toggle"
            onClick={() => setPlaying((value) => !value)}
            aria-label={activePlaying ? t("pause") : t("play")}
          >
            {activePlaying ? (
              <svg
                viewBox="0 0 16 16"
                width="12"
                height="12"
                aria-hidden="true"
              >
                <path d="M4 3h3v10H4zM9 3h3v10H9z" fill="currentColor" />
              </svg>
            ) : (
              <svg
                viewBox="0 0 16 16"
                width="12"
                height="12"
                aria-hidden="true"
              >
                <path d="M4 2.5v11l9-5.5z" fill="currentColor" />
              </svg>
            )}
          </button>
        </div>
      </div>
    </section>
  );
}

export function VxFeaturedProduction({
  project,
  index,
}: {
  project: FilmProject;
  index: number;
}) {
  const t = useTranslations("film.workIndex");
  const tProjects = useTranslations("filmProjects");
  const videoRef = useRef<HTMLVideoElement>(null);
  const [active, setActive] = useState(false);

  const title = tProjects(`projects.${project.slug}.title`) as string;
  const logline = tProjects(`projects.${project.slug}.logline`);
  const firstAbout = (
    (tProjects.raw(`projects.${project.slug}.about`) as string[]) ?? []
  )[0];
  const role = tProjects(`projects.${project.slug}.role`);
  const category = t(`categories.${categoryKeys[project.category]}`);
  const location = tProjects(`projects.${project.slug}.location`);

  const start = () => {
    if (prefersReduced() || !window.matchMedia("(hover: hover)").matches) return;
    setActive(true);
    requestAnimationFrame(() => videoRef.current?.play().catch(() => {}));
  };

  const stop = () => {
    videoRef.current?.pause();
    setActive(false);
  };

  return (
    <article
      className={`vx-feature ${index % 2 === 1 ? "is-flipped" : ""}`}
      data-reveal
    >
      <VxBezel coreClassName="vx-feature-shell">
        <div className="vx-feature__media-wrap">
          <TransitionLink
            href={`/film/${project.slug}`}
            className="vx-feature__media"
            aria-label={t("playAria", { title })}
            onPointerEnter={start}
            onPointerLeave={stop}
            onFocus={start}
            onBlur={stop}
          >
            <Image
              src={posterUrl(project.video, project.posterAt, 1600)}
              alt={t("stillFrom", { title })}
              fill
              unoptimized
              sizes="(max-width: 1080px) 100vw, 58vw"
            />
            {active && (
              <video
                ref={videoRef}
                src={previewUrl(project.video, project.previewAt, 6, 1280)}
                muted
                loop
                playsInline
                aria-hidden="true"
                tabIndex={-1}
              />
            )}
            <span className="vx-project__time">
              {formatRuntime(project.duration)}
            </span>
            <span className="vx-feature__play" aria-hidden="true">
              <svg viewBox="0 0 16 16" width="18" height="18">
                <path d="M5 3v10l8-5z" fill="currentColor" />
              </svg>
            </span>
          </TransitionLink>
        </div>

        <div className="vx-feature__text">
          <span className="vx-feature__no">
            0{index + 1} · {category} · {location}
          </span>
          <h3>{title}</h3>
          <p className="vx-body">{logline}</p>
          <p className="vx-body">{firstAbout}</p>
          <p className="vx-feature__role">{role}</p>
          <div>
            <VxButton href={`/film/${project.slug}`} variant="ghost">
              {t("watchFull")}
            </VxButton>
          </div>
        </div>
      </VxBezel>
    </article>
  );
}

export function VxProjectCard({
  project,
  index = 0,
}: {
  project: FilmProject;
  index?: number;
}) {
  const t = useTranslations("film.workIndex");
  const tProjects = useTranslations("filmProjects");
  const video = useRef<HTMLVideoElement>(null);
  const [active, setActive] = useState(false);

  const title = tProjects(`projects.${project.slug}.title`) as string;
  const logline = tProjects(`projects.${project.slug}.logline`);
  const client = (tProjects(`projects.${project.slug}.client`) as string).split(
    " (",
  )[0];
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
    <article
      className="vx-project"
      data-reveal
      style={{ "--i": index % 3 } as React.CSSProperties}
    >
      <VxBezel style={{ height: "100%" }}>
        <TransitionLink
          href={`/film/${project.slug}`}
          className="vx-project__link"
          onPointerEnter={start}
          onPointerLeave={stop}
          onFocus={start}
          onBlur={stop}
        >
          <div className="vx-project__media">
            <Image
              src={posterUrl(project.video, project.posterAt, 1000)}
              alt={t("stillFrom", { title })}
              fill
              unoptimized
              sizes="(max-width: 768px) 100vw, (max-width: 1080px) 50vw, 33vw"
            />
            {active && (
              <video
                ref={video}
                src={previewUrl(project.video, project.previewAt, 6, 800)}
                muted
                loop
                playsInline
                aria-hidden="true"
                tabIndex={-1}
              />
            )}
            <span className="vx-project__veil" aria-hidden="true" />
            <span className="vx-project__no">
              {String(index + 1).padStart(2, "0")}
            </span>
            <span className="vx-project__time">
              {formatRuntime(project.duration)}
            </span>
            <span className="vx-project__play" aria-hidden="true">
              <svg viewBox="0 0 16 16" width="16" height="16">
                <path d="M5 3v10l8-5z" fill="currentColor" />
              </svg>
            </span>
          </div>

          <div className="vx-project__info">
            <div className="vx-project__meta">
              <span>{category}</span>
              <span>{client}</span>
            </div>
            <h3>{title}</h3>
            <span className="vx-project__log">{logline}</span>
            <span className="vx-project__go">
              <span>{t("watchBreakdown")}</span>
              <i>↗</i>
            </span>
          </div>
        </TransitionLink>
      </VxBezel>
    </article>
  );
}

export function VxWorkIndex() {
  const t = useTranslations("film.workIndex");
  const [filter, setFilter] = useState<"All" | FilmCategory>("All");
  const list = filmProjects.filter(
    (project) => filter === "All" || project.category === filter,
  );

  return (
    <>
      <div
        className="vx-filters"
        role="group"
        aria-label={t("filtersAria")}
      >
        {(["All", ...filmCategories] as const).map((category) => {
          const count =
            category === "All"
              ? filmProjects.length
              : filmProjects.filter((p) => p.category === category).length;
          return (
            <button
              key={category}
              type="button"
              aria-pressed={filter === category}
              onClick={() => setFilter(category)}
            >
              <span>
                {category === "All"
                  ? t("all")
                  : t(`categories.${categoryKeys[category]}`)}
              </span>
              <sup>{count}</sup>
            </button>
          );
        })}
      </div>

      <p className="sr-only" role="status">
        {t("filmsShown", { count: list.length })}
      </p>

      <div className="vx-work-grid">
        {list.map((project, index) => (
          <VxProjectCard key={project.slug} project={project} index={index} />
        ))}
      </div>
    </>
  );
}

