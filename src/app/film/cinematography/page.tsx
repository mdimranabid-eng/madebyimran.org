import type { Metadata } from "next";
import Image from "next/image";
import { CxButton, CxFooter, CxHeader, CxReveal } from "@/components/cinema/chrome";
import { cinemaSerif } from "@/components/cinema/fonts";
import {
  cinematographyServices,
  onSetPrinciples,
  projectStages,
} from "@/content/film-work";

const description =
  "Professional cinematography for corporate profiles, industrial & technology facilities, educational documentaries, short films and events across Saudi Arabia, the GCC and India.";

export const metadata: Metadata = {
  title: "Cinematography — Corporate, Documentary & Narrative",
  description,
  alternates: { canonical: "/film/cinematography" },
  openGraph: {
    title: "Cinematography | Made by Imran",
    description,
    images: ["/images/film/cine-corporate.jpg"],
  },
};

export default function CinematographyPage() {
  return (
    <div className={`cx ${cinemaSerif.variable}`}>
      <CxHeader />
      <main id="main-content" className="cx-page">
        {/* ---------- Subpage Hero ---------- */}
        <section className="cx-subhero" aria-labelledby="cine-title">
          <div className="cx-subhero__bg" aria-hidden="true">
            <Image
              src="/images/film/cine-corporate.jpg"
              alt=""
              fill
              priority
              sizes="100vw"
            />
          </div>
          <div className="cx-wrap cx-subhero__inner">
            <p className="cx-eyebrow">
              <span>Production</span>
              Cinematography &amp; Direction
            </p>
            <h1 id="cine-title" className="cx-display">
              Every frame built around <em>light, story</em> &amp; purpose.
            </h1>
            <p className="cx-lede">
              From executive boardrooms and live industrial plants to UNESCO geoparks and
              night-time short film sets — I design and shoot visual coverage that looks
              unmistakably cinematic and serves the exact goal of your project.
            </p>
            <div className="cx-hero__cta">
              <CxButton href="/about#contact">Book a shoot</CxButton>
              <CxButton href="/film#work" variant="ghost">
                Watch filmed work
              </CxButton>
            </div>
          </div>
        </section>

        {/* ---------- Services ---------- */}
        <section className="cx-wrap cx-services" aria-labelledby="services-title">
          <header className="cx-section-head cx-section-head--split">
            <div>
              <p className="cx-kicker" data-reveal>
                <span>01</span> What I film
              </p>
              <h2 id="services-title" className="cx-h2" data-reveal>
                Cinematography tailored to <em>your world</em>
              </h2>
            </div>
            <p className="cx-lede" data-reveal>
              Different environments demand different camera discipline. A refinery has strict
              safety rules; a CEO has twenty minutes; a short film needs atmosphere. Here is
              how I approach each.
            </p>
          </header>

          <div className="cx-service-list">
            {cinematographyServices.map((s, i) => (
              <article
                key={s.id}
                id={s.id}
                className={`cx-service-row ${i % 2 ? "is-flipped" : ""}`}
                data-reveal
              >
                <div className="cx-service-row__media">
                  <div className="cx-bezel">
                    <div className="cx-bezel__core cx-service-row__img">
                      <Image
                        src={s.image}
                        alt={s.alt}
                        fill
                        sizes="(max-width: 900px) 100vw, 52vw"
                      />
                    </div>
                  </div>
                </div>
                <div className="cx-service-row__body">
                  <span className="cx-service-row__no">0{i + 1}</span>
                  <h3>{s.title}</h3>
                  <p className="cx-body">{s.lead}</p>
                  <ul className="cx-check-list">
                    {s.points.map((pt) => (
                      <li key={pt}>{pt}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* ---------- On-set principles ---------- */}
        <section className="cx-wrap cx-principles" aria-labelledby="principles-title">
          <header className="cx-section-head cx-section-head--split">
            <div>
              <p className="cx-kicker" data-reveal>
                <span>02</span> On-set standards
              </p>
              <h2 id="principles-title" className="cx-h2" data-reveal>
                How a professional shoot <em>actually runs</em>
              </h2>
            </div>
            <p className="cx-lede" data-reveal>
              Great imagery is rarely an accident. It is the result of preparation, clean
              sound, disciplined lighting and shooting with the edit already in mind.
            </p>
          </header>

          <div className="cx-principles__grid">
            {onSetPrinciples.map((p, i) => (
              <article key={p.title} className="cx-bezel" data-reveal>
                <div className="cx-bezel__core cx-principle-card">
                  <span>0{i + 1}</span>
                  <h3>{p.title}</h3>
                  <p>{p.detail}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* ---------- Production workflow ---------- */}
        <section className="cx-wrap cx-stages" aria-labelledby="cine-stages-title">
          <header className="cx-section-head">
            <p className="cx-kicker" data-reveal>
              <span>03</span> End-to-end
            </p>
            <h2 id="cine-stages-title" className="cx-h2" data-reveal>
              From brief to <em>final delivery</em>
            </h2>
          </header>
          <ol className="cx-stages__list">
            {projectStages.map((s, i) => (
              <li key={s.title} data-reveal style={{ "--i": i } as React.CSSProperties}>
                <span className="cx-stages__no">0{i + 1}</span>
                <h3>{s.title}</h3>
                <p>{s.detail}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* ---------- Closing ---------- */}
        <section className="cx-closing" aria-labelledby="cine-close-title">
          <div className="cx-closing__media" aria-hidden="true">
            <Image src="/images/film/cine-shortfilm.jpg" alt="" fill sizes="100vw" />
          </div>
          <div className="cx-wrap cx-closing__inner">
            <p className="cx-kicker">
              <span>04</span> Ready when you are
            </p>
            <h2 id="cine-close-title" className="cx-display" data-reveal>
              Let’s plan your <em>next shoot.</em>
            </h2>
            <div className="cx-closing__cta" data-reveal>
              <CxButton href="/about#contact">Let’s talk</CxButton>
              <CxButton href="/film/post-production" variant="ghost">
                See the editing process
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
