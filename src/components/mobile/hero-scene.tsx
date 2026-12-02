"use client";
import { useEffect, useRef } from "react";
import { Phone } from "./phone";

const chips = [
  { label: "Swift & SwiftUI", tone: "v", cls: "mx-chip--1" },
  { label: "Kotlin & Compose", tone: "c", cls: "mx-chip--2" },
  { label: "60–120 fps", tone: "p", cls: "mx-chip--3" },
  { label: "Face ID", tone: "v", cls: "mx-chip--4" },
  { label: "Push", tone: "c", cls: "mx-chip--5" },
  { label: "Offline-first", tone: "p", cls: "mx-chip--6" },
];

export function HeroScene() {
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      window.matchMedia("(pointer: coarse)").matches
    ) {
      return;
    }
    const hero = stage.closest(".mx-hero") as HTMLElement | null;
    if (!hero) return;

    let raf = 0;
    let tx = 0;
    let ty = 0;

    const apply = () => {
      raf = 0;
      stage.style.setProperty("--rx", `${ty.toFixed(2)}deg`);
      stage.style.setProperty("--ry", `${tx.toFixed(2)}deg`);
    };

    const onMove = (e: PointerEvent) => {
      const r = hero.getBoundingClientRect();
      const nx = (e.clientX - r.left) / r.width - 0.5;
      const ny = (e.clientY - r.top) / r.height - 0.5;
      tx = nx * 16;
      ty = -ny * 12;
      if (!raf) raf = requestAnimationFrame(apply);
    };

    const onLeave = () => {
      tx = 0;
      ty = 0;
      if (!raf) raf = requestAnimationFrame(apply);
    };

    hero.addEventListener("pointermove", onMove);
    hero.addEventListener("pointerleave", onLeave);
    return () => {
      if (raf) cancelAnimationFrame(raf);
      hero.removeEventListener("pointermove", onMove);
      hero.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <div className="mx-stage-wrap" aria-hidden="true">
      <div className="mx-stage" ref={stageRef}>
        <div className="mx-stage__glow" />
        <div className="mx-stage__android">
          <Phone os="android" screen="commerce" />
        </div>
        <div className="mx-stage__ios">
          <Phone os="ios" screen="finance" />
        </div>
        {chips.map((c) => (
          <span key={c.label} className={`mx-chip mx-chip--${c.tone} ${c.cls}`}>
            <i />
            {c.label}
          </span>
        ))}
      </div>
    </div>
  );
}
