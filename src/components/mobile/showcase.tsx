"use client";
import { useEffect, useRef, useState } from "react";
import { showcaseSteps } from "@/content/mobile";
import { ScreenSwitcher } from "./phone";

export function Showcase() {
  const [active, setActive] = useState(0);
  const stepsRef = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const items = stepsRef.current.filter((el): el is HTMLLIElement => Boolean(el));
    if (!items.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const idx = Number((entry.target as HTMLElement).dataset.step);
            if (!Number.isNaN(idx)) setActive(idx);
          }
        }
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: 0.01 },
    );
    items.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const current = showcaseSteps[active] || showcaseSteps[0];

  return (
    <div className="mx-showcase">
      <div className="mx-showcase__device">
        <div className="mx-showcase__sticky">
          <div className="mx-showcase__halo" aria-hidden="true" />
          <ScreenSwitcher active={current.screen} />
          <div className="mx-showcase__hud" aria-hidden="true">
            <span>
              0{active + 1} / 0{showcaseSteps.length}
            </span>
            <div className="mx-showcase__bar">
              <i style={{ width: `${((active + 1) / showcaseSteps.length) * 100}%` }} />
            </div>
          </div>
        </div>
      </div>

      <ol className="mx-showcase__steps">
        {showcaseSteps.map((s, i) => (
          <li
            key={s.screen}
            ref={(el) => {
              stepsRef.current[i] = el;
            }}
            data-step={i}
            className={`mx-showcase__step ${active === i ? "is-active" : ""}`}
            onClick={() => setActive(i)}
          >
            <div className="mx-bezel">
              <div className="mx-bezel__core mx-showcase__card">
                <span className="mx-showcase__tag">
                  0{i + 1} · {s.kicker}
                </span>
                <h3>{s.title}</h3>
                <p>{s.detail}</p>
              </div>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
