import type { Metadata } from "next";
import Image from "next/image";
import { CxButton, CxFooter, CxHeader, CxReveal } from "@/components/cinema/chrome";
import { cinemaSerif } from "@/components/cinema/fonts";
import {
  deliveryFormats,
  editingCapabilities,
  editingProcess,
} from "@/content/film-work";

const description =
  "Professional video editing, colour grading, sound design and motion graphics — a transparent ten-stage post-production process designed to deliver broadcast-ready films.";

export const metadata: Metadata = {
  title: "Post-Production — Video Editing, Colour & Sound",
  description,
  alternates: { canonical: "/film/post-production" },
  openGraph: {
    title: "Post-Production & Video Editing Process | Made by Imran",
    description,
    images: ["/images/film/edit-suite.jpg"],
  },
};

export default function PostProductionPage() {
  return (
    <div className={`cx ${cinemaSerif.variable}`}>
      <CxHeader />
      <main id="main-content" className="cx-page">
        {/* ---------- Subpage Hero ---------- */}
        <section className="cx-subhero" aria-labelledby="post-title">
          <div className="cx-subhero__bg" aria-hidden="true">
            <Image
              src="/images/film/edit-suite.jpg"
              alt=""
              fill
              priority
              sizes="100vw"
            />
          </div>
          <div className="cx-wrap cx-subhero__inner">
            <p className="cx-eyebrow">
              <span>Post-production</span>
              Video Editing · Colour · Sound · Motion
            </p>
            <h1 id="post-title" className="cx-display">
              Where raw footage becomes a <em>finished film.</em>
            </h1>
            <p className="cx-lede">
              Editing is not cutting clips together to music. It is finding the story in hours
              of material, pacing every beat so viewers stay to the end, matching colour with
              scopes, and mixing sound so every word lands clearly.
            </p>
            <div className="cx-hero__cta">
              <CxButton href="/about#contact">Discuss an edit</CxButton>
              <CxButton href="/film#work" variant="ghost">
                Watch finished films
              </CxButton>
            </div>
          </div>
        </section>

        {/* ---------- Three craft pillars ---------- */}
        <section className="cx-wrap cx-pillars" aria-labelledby="pillars-title">
          <header className="cx-section-head cx-section-head--split">
            <div>
              <p className="cx-kicker" data-reveal>
                <span>01</span> The craft
              </p>
              <h2 id="pillars-title" className="cx-h2" data-reveal>
                Picture, colour &amp; sound <em>in one suite</em>
              </h2>
            </div>
            <p className="cx-lede" data-reveal>
              Whether I filmed your footage or you are sending material shot by another crew,
              every film receives the same studio-grade finishing across picture, colour and
              audio.
            </p>
          </header>

          <div className="cx-pillars__grid">
            {editingCapabilities.map((cap, i) => (
              <article key={cap.title} className="cx-bezel" data-reveal>
                <div className="cx-bezel__core cx-pillar-card">
                  <div className="cx-pillar-card__img">
                    <Image
                      src={cap.image}
                      alt={cap.alt}
                      fill
                      sizes="(max-width: 900px) 100vw, 33vw"
                    />
                  </div>
                  <div className="cx-pillar-card__body">
                    <span>0{i + 1}</span>
                    <h3>{cap.title}</h3>
                    <p>{cap.detail}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* ---------- 10-Stage Professional Editing Process ---------- */}
        <section className="cx-wrap cx-workflow" aria-labelledby="workflow-title">
          <header className="cx-section-head cx-section-head--split">
            <div>
              <p className="cx-kicker" data-reveal>
                <span>02</span> Step-by-step workflow
              </p>
              <h2 id="workflow-title" className="cx-h2" data-reveal>
                How your film is edited <em>professionally</em>
              </h2>
            </div>
            <p className="cx-lede" data-reveal>
              A disciplined ten-stage pipeline ensures zero lost files, clear milestones, easy
              feedback rounds and masters that look and sound right on every screen.
            </p>
          </header>

          <ol className="cx-workflow__list">
            {editingProcess.map((item) => (
              <li key={item.step} className="cx-step" data-reveal>
                <div className="cx-step__num">{item.step}</div>
                <div className="cx-step__content">
                  <h3>{item.title}</h3>
                  <p className="cx-body">{item.detail}</p>
                </div>
                <div className="cx-step__outcome">
                  <small>What you get</small>
                  <p>{item.outcome}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* ---------- Deliverables ---------- */}
        <section className="cx-wrap cx-deliverables" aria-labelledby="deliv-title">
          <div className="cx-bezel" data-reveal>
            <div className="cx-bezel__core cx-deliv-box">
              <div>
                <p className="cx-kicker">
                  <span>03</span> Final masters
                </p>
                <h2 id="deliv-title" className="cx-h2">
                  Ready for <em>every screen</em>
                </h2>
                <p className="cx-body">
                  Every project is mastered for the platforms where it will live — from large
                  conference LED walls and boardroom decks to YouTube, LinkedIn and vertical
                  social channels, complete with bilingual English and Arabic subtitles when
                  needed.
                </p>
              </div>
              <ul className="cx-check-list cx-deliv-list">
                {deliveryFormats.map((fmt) => (
                  <li key={fmt}>{fmt}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* ---------- Closing ---------- */}
        <section className="cx-closing" aria-labelledby="post-close-title">
          <div className="cx-closing__media" aria-hidden="true">
            <Image src="/images/film/edit-color.jpg" alt="" fill sizes="100vw" />
          </div>
          <div className="cx-wrap cx-closing__inner">
            <p className="cx-kicker">
              <span>04</span> Send your footage or brief
            </p>
            <h2 id="post-close-title" className="cx-display" data-reveal>
              Need an editor you can <em>trust?</em>
            </h2>
            <div className="cx-closing__cta" data-reveal>
              <CxButton href="/about#contact">Let’s talk</CxButton>
              <CxButton href="/film/cinematography" variant="ghost">
                Explore cinematography
              </CxButton>
            </div>
          </div>
        </section>
      </main>
      <CxFooter />
      <CxReveal />
    </div>
  );
}
