"use client";
import Link from "next/link";
import { useSearchParams } from "next/navigation";

/** Native DOM review mode lets annotation tools target the hero's individual elements. */
export function GlassHeroPreview() {
  const params = useSearchParams();
  if (params.get("annotate") !== "1")
    return (
      <iframe
        className="glass-hero-frame"
        src="/glass-hero/index.html"
        title="Designed to be felt. Built to perform. — interactive glass studio"
      />
    );
  return (
    <div className="glass-review">
      <div className="glass-review-notice">
        Annotation preview · static glass layout
      </div>
      <nav className="glass-review-nav" aria-label="Digital studio">
        <Link
          className="glass-review-brand"
          href="/"
          aria-label="Made by Imran. Home"
        >
          <svg viewBox="0 0 64 64" width="35" height="35" aria-hidden="true">
            <path
              d="M8 48V22h9v6c4-10 16-10 20 0 5-10 19-7 19 4v16h-9V34c0-7-10-7-10 0v14h-9V34c0-7-11-7-11 0v14Z"
              fill="currentColor"
            />
            <circle cx="52" cy="12" r="5" fill="#c9ad86" />
          </svg>
          <span>made by imran.</span>
        </Link>
        <div>
          <Link href="/film">Film</Link>
          <Link href="/mobile-apps">Apps</Link>
          <Link href="#selected-work">Work</Link>
        </div>
        <Link href="/digital/lets-talk">Let’s Talk</Link>
      </nav>
      <section className="glass-review-panel" aria-label="Glass hero content">
        <div className="glass-review-shards" aria-hidden="true">
          {["A", "B", "C", "D", "E"].map((piece) => (
            <div key={piece} className={"review-shard shard-" + piece} />
          ))}
        </div>
        <div className="glass-review-copy">
          <p className="glass-review-eyebrow">WEB &amp; MOBILE EXPERIENCES</p>
          <h2>
            Designed to be felt.
            <br />
            Built to perform.
          </h2>
          <p className="glass-review-intro">
            Custom websites with a distinct visual identity, crafted end to end,
            from design to development.
          </p>
          <div className="glass-review-actions">
            <Link href="#selected-work">My Work</Link>
            <details>
              <summary>How I build →</summary>
              <div>
                <h3>Good digital work, in five principles.</h3>
                <p>
                  Clarity. Usability. Performance. Maintainability. Purpose.
                </p>
              </div>
            </details>
          </div>
        </div>
        <div className="glass-review-foot">
          <span>Independent design &amp; development</span>
          <Link className="glass-review-talk" href="/digital/lets-talk">
            Let’s Talk
          </Link>
        </div>
      </section>
    </div>
  );
}
