"use client";
import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { TransitionLink } from "./navigation";
import { content, entryContent } from "@/content/portfolio";

export function Entry() {
  const scope = useRef<HTMLElement>(null);
  const timeline = useRef<gsap.core.Timeline | null>(null);
  const [playing, setPlaying] = useState(false);
  const skip = () => timeline.current?.progress(1);

  useGSAP(
    () => {
      let seen = false;
      try {
        seen = sessionStorage.getItem("imran:intro:v2") === "seen";
      } catch {}
      if (seen || window.matchMedia("(prefers-reduced-motion: reduce)").matches)
        return;
      try {
        sessionStorage.setItem("imran:intro:v2", "seen");
      } catch {}
      setPlaying(true);
      const root = scope.current!;
      const choices = root.querySelector<HTMLElement>(".text-choices")!;
      choices.inert = true;
      timeline.current = gsap
        .timeline({
          onComplete: () => {
            choices.inert = false;
            setPlaying(false);
          },
        })
        .set(".entry-signature", { autoAlpha: 1 })
        .set(".choice-tagline", { autoAlpha: 0, y: 65, scale: 1.12 })
        .set(".text-choice, .choice-note", { autoAlpha: 0, y: 18 })
        .fromTo(
          ".entry-signature span",
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.85 },
        )
        .to(".entry-signature", { autoAlpha: 0, duration: 0.8 }, "+=.65")
        .to(".choice-tagline", { autoAlpha: 1, duration: 0.4 }, "-=.1")
        .to(
          ".choice-tagline",
          { y: 0, scale: 1, duration: 0.55, ease: "power3.inOut" },
          "+=.25",
        )
        .to(
          ".text-choice",
          { autoAlpha: 1, y: 0, duration: 0.45, stagger: 0.1 },
          "-=.15",
        )
        .to(".choice-note", { autoAlpha: 1, y: 0, duration: 0.3 }, "-=.2");

      return () => {
        choices.inert = false;
        timeline.current = null;
      };
    },
    { scope },
  );

  useGSAP(
    () => {
      if (
        matchMedia("(prefers-reduced-motion: reduce)").matches ||
        !matchMedia("(pointer: fine)").matches
      )
        return;
      const stage = scope.current!.querySelector(".entry-color-stage");
      const moveX = gsap.quickTo(stage, "x", {
        duration: 1.4,
        ease: "power3.out",
      });
      const moveY = gsap.quickTo(stage, "y", {
        duration: 1.4,
        ease: "power3.out",
      });
      const move = (event: PointerEvent) => {
        moveX((event.clientX / innerWidth - 0.5) * 45);
        moveY((event.clientY / innerHeight - 0.5) * 35);
      };
      const reset = () => {
        moveX(0);
        moveY(0);
      };
      const element = scope.current!;
      element.addEventListener("pointermove", move);
      element.addEventListener("pointerleave", reset);
      return () => {
        element.removeEventListener("pointermove", move);
        element.removeEventListener("pointerleave", reset);
      };
    },
    { scope },
  );

  return (
    <main
      id="main-content"
      className="text-entry entry-refined entry-vivid"
      ref={scope}
      onPointerDown={() => {
        if (playing) skip();
      }}
    >
      <div className="entry-color-stage" aria-hidden="true">
        <div className="entry-color-plane plane-coral" />
        <div className="entry-color-plane plane-blue" />
        <div className="entry-color-plane plane-gold" />
        <div className="entry-orbit" />
      </div>
      <div className="entry-signature" aria-hidden="true" onClick={skip}>
        <span>madebyimran</span>
      </div>
      {playing && (
        <button className="intro-skip" onClick={skip}>
          Skip intro
        </button>
      )}
      <div className="choice-composition">
        <h1 className="choice-tagline" data-entry-heading>
          {entryContent.headline}
        </h1>
        <nav className="text-choices" aria-label="Choose your path">
          {entryContent.choices.map((choice) => (
            <TransitionLink
              key={choice.id}
              className="text-choice"
              href={choice.href}
              aria-label={choice.title}
              aria-describedby={`entry-${choice.id}-description`}
            >
              <span className="choice-name">{choice.title}</span>
              <small
                id={`entry-${choice.id}-description`}
                className="choice-description"
              >
                {choice.description}
              </small>
              <i className="choice-rule" aria-hidden="true" />
            </TransitionLink>
          ))}
        </nav>
      </div>
      <div className="choice-note">
        <span>
          <i className="status-dot" />
          {content.availability}
        </span>
        <span>Independent filmmaker &amp; digital craftsman</span>
      </div>
    </main>
  );
}
