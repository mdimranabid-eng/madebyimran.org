import type { Metadata } from "next";
import Image from "next/image";
import { TransitionLink } from "@/components/navigation";
import { CxButton, CxFooter, CxHeader, CxReveal } from "@/components/cinema/chrome";
import { CxReel, CxWorkIndex } from "@/components/cinema/media";
import { cinemaSerif } from "@/components/cinema/fonts";
import {
  clientNames,
  featuredSlugs,
  filmProfile,
  filmProjects,
  getProject,
  posterUrl,
  projectStages,
} from "@/content/film-work";

const description =
  "M. Imran Abid — cinematographer, video editor and director. Corporate films, educational documentaries, events and short films for SABIC, Shapoorji Pallonji, KFUPM, Lamprell and more.";

export const metadata: Metadata = {
  title: "Film — Cinematography & Post-production",
  description,
  alternates: { canonical: "/film" },
  openGraph: {
    title: "Film — Cinematography & Post-production | M. Imran Abid",
    description,
    images: [posterUrl("v1795714286/KFUPM_SALMA_Educational_Video_KFUPM_Edition_1", 6, 1200)],
  },
};

export default function FilmPage() {
  const featured = featuredSlugs.map((s) => getProject(s)!);
  const backdrop = getProject("thadiq-salma-cinematic")!;
  return (
    <div className={`cx ${cinemaSerif.variable}`}>
      <CxHeader />
      <main id="main-content" className="cx-page">
        {/* ---------- Hero ---------- */}
        <section className="cx-hero" aria-labelledby="cx-hero-title">
          <CxReel />
          <div className="cx-hero__content">
            <p className="cx-eyebrow">
              <span>{filmProfile.name}</span>
              {filmProfile.roles.join(" · ")}
            </p>
            <h1 id="cx-hero-title" className="cx-display">
              Cinematic films for brands, <em>institutions</em> &amp; stories.
            </h1>
            <div className="cx-hero__row">
              <p>{filmProfile.intro}</p>
              <div className="cx-hero__cta">
                <CxButton href="/film#work">Watch the work</CxButton>
                <CxButton href="/about#contact" variant="ghost">
                  Let’s talk
                </CxButton>
              </div>
            </div>
          </div>
        </section>

        {/* ---------- Statement ---------- */}
        <section id="intro" className="cx-statement cx-wrap">
          <p className="cx-kicker" data-reveal>
            <span>01</span> The practice
          </p>
          <p className="cx-statement__text" data-reveal>
            I make films that help serious organisations be understood — with the craft of
            cinema and the discipline of a production partner. Camera, light, story, edit,
            colour and sound, <em>handled by one accountable hand.</em>
          </p>
          <dl className="cx-facts" data-reveal>
            <div>
              <dt>Featured productions</dt>
              <dd>{filmProjects.length}</dd>
            </div>
            <div>
              <dt>Organisations served</dt>
              <dd>{clientNames.length}</dd>
            </div>
            <div>
              <dt>UNESCO Geoparks filmed</dt>
              <dd>2</dd>
            </div>
            <div>
              <dt>Languages delivered</dt>
              <dd>
                EN<span>/</span>AR
              </dd>
            </div>
          </dl>
        </section>

        {/* ---------- Clients ---------- */}
        <section className="cx-clients" aria-label="Organisations I have produced films for">
          <div className="cx-clients__track">
            {[0, 1].map((k) => (
              <ul key={k} aria-hidden={k === 1 ? true : undefined}>
                {clientNames.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            ))}
          </div>
        </section>

        {/* ---------- Featured ---------- */}
        <section className="cx-featured cx-wrap" aria-labelledby="featured-title">
          <header className="cx-section-head">
            <p className="cx-kicker" data-reveal>
              <span>02</span> Featured films
            </p>
            <h2 id="featured-title" className="cx-h2" data-reveal>
              Selected <em>productions</em>
            </h2>
          </header>
          <div className="cx-featured__list">
            {featured.map((p, i) => (
              <article key={p.slug} className={`cx-feature ${i % 2 ? "is-flipped" : ""}`} data-reveal>
                <TransitionLink
                  href={`/film/${p.slug}`}
                  className="cx-feature__media"
                  aria-label={`Watch ${p.title}`}
                >
                  <span className="cx-bezel">
                    <span className="cx-bezel__core">
                      <Image
                        src={posterUrl(p.video, p.posterAt, 1600)}
                        alt={`Still from ${p.title}`}
                        fill
                        unoptimized
                        sizes="(max-width: 900px) 100vw, 60vw"
                      />
                      <span className="cx-feature__play" aria-hidden="true">
                        <svg viewBox="0 0 16 16" width="18" height="18">
                          <path d="M5 3v10l8-5z" fill="currentColor" />
                        </svg>
                      </span>
                    </span>
                  </span>
                </TransitionLink>
                <div className="cx-feature__text">
                  <p className="cx-feature__meta">
                    <span>0{i + 1}</span>
                    <span>{p.category}</span>
                  </p>
                  <h3>{p.title}</h3>
                  <p className="cx-feature__log">{p.logline}</p>
                  <p className="cx-feature__client">{p.aboutClient[0]}</p>
                  <p className="cx-feature__role">{p.role}</p>
                  <CxButton href={`/film/${p.slug}`} variant="ghost">
                    View the project
                  </CxButton>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* ---------- Index ---------- */}
        <section id="work" className="cx-index cx-wrap" aria-labelledby="work-title" tabIndex={-1}>
          <header className="cx-section-head cx-section-head--split">
            <div>
              <p className="cx-kicker" data-reveal>
                <span>03</span> All work
              </p>
              <h2 id="work-title" className="cx-h2" data-reveal>
                The <em>archive</em>
              </h2>
            </div>
            <p className="cx-lede" data-reveal>
              Corporate profiles, industrial explainers, UNESCO geopark documentaries, CSR
              events, title sequences and motion identities. Hover to preview — open any film
              to watch it in full with the story behind it.
            </p>
          </header>
          <CxWorkIndex />
        </section>

        {/* ---------- Disciplines ---------- */}
        <section className="cx-disciplines cx-wrap" aria-labelledby="disc-title">
          <header className="cx-section-head">
            <p className="cx-kicker" data-reveal>
              <span>04</span> Disciplines
            </p>
            <h2 id="disc-title" className="cx-h2" data-reveal>
              From the first frame <em>to the final master</em>
            </h2>
          </header>
          <div className="cx-disciplines__grid">
            <TransitionLink href="/film/cinematography" className="cx-panel" data-reveal>
              <Image
                src="/images/film/cine-industrial.jpg"
                alt="Cinematographer filming with a gimbal in an industrial plant at golden hour"
                fill
                sizes="(max-width: 900px) 100vw, 50vw"
              />
              <span className="cx-panel__body">
                <small>Production</small>
                <strong>Cinematography</strong>
                <span>
                  Corporate, industrial, documentary, narrative and event filming — lit,
                  framed and recorded to a cinema standard.
                </span>
                <i className="cx-panel__go">Explore cinematography ↗</i>
              </span>
            </TransitionLink>
            <TransitionLink href="/film/post-production" className="cx-panel" data-reveal>
              <Image
                src="/images/film/edit-suite.jpg"
                alt="Professional editing suite with a multi-track timeline"
                fill
                sizes="(max-width: 900px) 100vw, 50vw"
              />
              <span className="cx-panel__body">
                <small>Post-production</small>
                <strong>Editing, colour &amp; sound</strong>
                <span>
                  A ten-stage professional workflow — from secure ingest to platform-ready
                  masters — so every second earns its place.
                </span>
                <i className="cx-panel__go">Explore the editing process ↗</i>
              </span>
            </TransitionLink>
          </div>
        </section>

        {/* ---------- Process ---------- */}
        <section className="cx-stages cx-wrap" aria-labelledby="stages-title">
          <header className="cx-section-head cx-section-head--split">
            <div>
              <p className="cx-kicker" data-reveal>
                <span>05</span> How we work
              </p>
              <h2 id="stages-title" className="cx-h2" data-reveal>
                A calm, <em>clear</em> process
              </h2>
            </div>
            <p className="cx-lede" data-reveal>
              Whether it’s a two-minute profile or a multi-day documentary shoot, every
              project follows the same five stages — so you always know what happens next.
            </p>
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
        <section className="cx-closing" aria-labelledby="closing-title">
          <div className="cx-closing__media" aria-hidden="true">
            <Image src={posterUrl(backdrop.video, 120, 1920)} alt="" fill unoptimized sizes="100vw" />
          </div>
          <div className="cx-wrap cx-closing__inner">
            <p className="cx-kicker">
              <span>06</span> Next production
            </p>
            <h2 id="closing-title" className="cx-display" data-reveal>
              Your story deserves <em>to be seen</em> properly.
            </h2>
            <div className="cx-closing__cta" data-reveal>
              <CxButton href="/about#contact">Let’s talk about your film</CxButton>
              <CxButton href="/film/post-production" variant="ghost">
                See my editing process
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
