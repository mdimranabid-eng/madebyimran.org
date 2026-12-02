"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
/** Poster-first media. Clips never download until visible, and never autoplay with reduced motion. */
export function Preview({
  src,
  poster,
  alt,
  priority = false,
  hover = false,
}: {
  src?: string;
  poster: string;
  alt: string;
  priority?: boolean;
  hover?: boolean;
}) {
  const root = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    if (!src || !root.current || !video.current) return;
    const el = video.current;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    let hovered = false;
    let manuallyPaused = false;
    const sync = () => {
      if (
        visible &&
        !document.hidden &&
        !reduced.matches &&
        !manuallyPaused &&
        (!hover || hovered)
      ) {
        if (!el.src) el.src = src;
        el.play()
          .then(() => setPlaying(true))
          .catch(() => setPlaying(false));
      } else {
        el.pause();
        setPlaying(false);
      }
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(root.current);
    const enter = () => {
      hovered = true;
      sync();
    };
    const leave = () => {
      hovered = false;
      sync();
    };
    const pause = () => {
      manuallyPaused = !manuallyPaused;
      sync();
    };
    const parent = root.current.parentElement!;
    parent.addEventListener("pointerenter", enter);
    parent.addEventListener("pointerleave", leave);
    parent.addEventListener("focusin", enter);
    parent.addEventListener("focusout", leave);
    root.current.addEventListener("togglepreview", pause);
    const node = root.current;
    reduced.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    return () => {
      observer.disconnect();
      el.pause();
      parent.removeEventListener("pointerenter", enter);
      parent.removeEventListener("pointerleave", leave);
      parent.removeEventListener("focusin", enter);
      parent.removeEventListener("focusout", leave);
      node.removeEventListener("togglepreview", pause);
      reduced.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
    };
  }, [src, hover]);
  return (
    <div ref={root} className="preview">
      <Image
        src={poster}
        alt={alt}
        fill
        sizes="(max-width: 700px) 100vw, 70vw"
        preload={priority}
        fetchPriority={priority ? "high" : undefined}
        quality={75}
      />
      {src && (
        <>
          <video
            ref={video}
            muted
            loop
            playsInline
            preload="none"
            aria-hidden="true"
            className={playing ? "is-playing" : ""}
          />
          {!hover && (
            <button
              className="preview-toggle"
              onClick={() =>
                root.current?.dispatchEvent(new Event("togglepreview"))
              }
            >
              {playing ? "Pause motion" : "Play motion"}
            </button>
          )}
        </>
      )}
    </div>
  );
}
export function ReelPlayer({
  embed,
  title,
  label = "Play full reel",
}: {
  embed: string;
  title: string;
  label?: string;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  // Only supported, trusted player origins can be embedded from the content file.
  const valid =
    /^https:\/\/(player\.vimeo\.com\/video\/\d+|www\.youtube-nocookie\.com\/embed\/[\w-]+)/.test(
      embed,
    );
  return (
    <>
      <button
        className="reel-button magnetic"
        onClick={() => {
          setOpen(true);
          dialog.current?.showModal();
        }}
      >
        <span className="play-icon" aria-hidden="true">
          ▶
        </span>
        {label}
        <span className="small-mono">{valid ? "Watch" : "Coming soon"}</span>
      </button>
      <dialog
        ref={dialog}
        className="reel-dialog"
        aria-label={title}
        onClose={() => setOpen(false)}
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close();
        }}
      >
        <div className="dialog-heading">
          <h2>{title}</h2>
          <button
            onClick={() => dialog.current?.close()}
            aria-label="Close video player"
          >
            Close ×
          </button>
        </div>
        {open &&
          (valid ? (
            <iframe
              src={`${embed}${embed.includes("?") ? "&" : "?"}autoplay=1&cc_load_policy=1`}
              title={title}
              allow="autoplay; fullscreen; picture-in-picture"
              allowFullScreen
            />
          ) : (
            <div className="video-empty">
              <span className="play-icon" aria-hidden="true">
                ▶
              </span>
              <h3>The reel is on its way.</h3>
              <p>
                This is a portfolio preview. The full film will appear here when
                its Vimeo or YouTube link is added.
              </p>
            </div>
          ))}
        <p className="player-note">
          When available, captions can be enabled in the player’s CC settings.
        </p>
      </dialog>
    </>
  );
}
