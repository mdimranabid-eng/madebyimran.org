import type { Metadata } from "next";
import Image from "next/image";
import { TransitionLink } from "@/components/navigation";
import {
  VxBezel,
  VxButton,
  VxFooter,
  VxHeader,
  VxKicker,
  VxMarquee,
  VxMotion,
  VxSectionHead,
} from "@/components/cinema/vanguard-chrome";
import {
  VxFeaturedProduction,
  VxHeroStage,
  VxWorkIndex,
} from "@/components/cinema/vanguard-media";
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
  "Imran — cinematographer, director and video editor. Corporate films, UNESCO geopark documentaries, industrial showcases, CSR events and short films across Saudi Arabia, the GCC and India.";

export const metadata: Metadata = {
  title: "Film — Cinematography, Direction & Post-Production",
  description,
  alternates: { canonical: "/film" },
  openGraph: {
    title: "Film — Cinematography & Post-Production | Made by Imran",
    description,
    images: [
      posterUrl("v1795714286/KFUPM_SALMA_Educational_Video_KFUPM_Edition_1", 6, 1200),
    ],
  },
};

export default function FilmPage() {
  const featured = featuredSlugs.map((slug) => getProject(slug)!);
  const backdrop = getProject("thadiq-salma-cinematic")!;

  return (
    <div className={`vx ${cinemaSerif.variable}`}>
      <VxHeader />
      <VxMotion />

      <main id="main-content" className="vx-page">
        {/* ---------- 1. Anamorphic Showreel Hero ---------- */}
        <VxHeroStage>
          <div className="vx-hero__grid">
            <div className="vx-hero__copy">
              <p className="vx-eyebrow">
                <span>Imran</span>
                Cinematographer · Director · Editor
              </p>
              <h1 id="film-title" className="vx-display" data-entry-heading>
                Films that make people <em>feel something.</em>
              </h1>
            </div>

            <div className="vx-hero__side">
              <p className="vx-lede">{filmProfile.intro}</p>
              <div className="vx-hero__actions">
                <VxButton href="/film#work">Watch the work</VxButton>
                <VxButton href="/about#contact" variant="ghost">
                  Let’s Talk
                </VxButton>
              </div>
              <div className="vx-hero__metrics">
                <div>
                  <strong>{filmProjects.length}</strong>
                  <small>Productions</small>
                </div>
                <div>
                  <strong>0{clientNames.length}</strong>
                  <small>Organisations</small>
                </div>
                <div>
                  <strong>02</strong>
                  <small>UNESCO Geoparks</small>
                </div>
                <div>
                  <strong>EN / AR</strong>
                  <small>Delivery</small>
                </div>
              </div>
            </div>
          </div>
        </VxHeroStage>

        {/* ---------- 2. Client & Institution Marquee ---------- */}
        <VxMarquee
          items={clientNames}
          label="Organisations Imran has produced films for"
        />

        {/* ---------- 3. Practice Manifesto & Fact Tiles ---------- */}
        <section
          id="practice"
          className="vx-section vx-wrap"
          aria-labelledby="practice-title"
        >
          <p id="practice-title" className="vx-statement" data-reveal>
            <small>01 — The Practice</small>
            Serious stories deserve more than coverage. I shape{" "}
            <em>light, performance, pace and sound</em> into films that make
            complex work unmistakable — and hold attention to the final frame.
          </p>

          <dl className="vx-fact-rail">
            <VxBezel coreClassName="vx-fact-tile" data-reveal style={{ "--i": 0 } as React.CSSProperties}>
              <dt>Published Archive</dt>
              <dd>{filmProjects.length}</dd>
              <p>Corporate profiles, documentaries, events &amp; title craft</p>
            </VxBezel>
            <VxBezel coreClassName="vx-fact-tile" data-reveal style={{ "--i": 1 } as React.CSSProperties}>
              <dt>Organisations</dt>
              <dd>0{clientNames.length}</dd>
              <p>Enterprise leaders, universities &amp; public heritage bodies</p>
            </VxBezel>
            <VxBezel coreClassName="vx-fact-tile" data-reveal style={{ "--i": 2 } as React.CSSProperties}>
              <dt>Acquisition</dt>
              <dd>4K UHD</dd>
              <p>Up to 59.94p stabilised ground, studio &amp; aerial capture</p>
            </VxBezel>
            <VxBezel coreClassName="vx-fact-tile" data-reveal style={{ "--i": 3 } as React.CSSProperties}>
              <dt>Accountability</dt>
              <dd>1 : 1</dd>
              <p>Direct from brief and camera to grade, sound mix &amp; master</p>
            </VxBezel>
          </dl>
        </section>

        {/* ---------- 4. Flagship Productions Spotlight ---------- */}
        <section
          id="featured"
          className="vx-section vx-section--line vx-wrap"
          aria-labelledby="featured-title"
        >
          <VxSectionHead
            no="02"
            eyebrow="Flagship Productions"
            id="featured-title"
            title={
              <>
                Real places. Real people. <em>Real stakes.</em>
              </>
            }
            lede="From volcanic desert expeditions with KFUPM scientists to live industrial facilities — hover any frame to preview the motion, or open the full film."
          />

          <div className="vx-feature-list">
            {featured.map((project, index) => (
              <VxFeaturedProduction
                key={project.slug}
                project={project}
                index={index}
              />
            ))}
          </div>
        </section>

        {/* ---------- 5. Complete Interactive Film Archive (#work) ---------- */}
        <section
          id="work"
          tabIndex={-1}
          className="vx-section vx-section--line vx-wrap"
          aria-labelledby="work-title"
        >
          <VxSectionHead
            no="03"
            eyebrow="The Complete Archive"
            id="work-title"
            title={
              <>
                Twelve productions. <em>Zero filler.</em>
              </>
            }
            lede="Filter by category, hover any card on desktop for a live silent preview, and select any production to watch the full film with its creative breakdown."
          />
          <VxWorkIndex />
        </section>

        {/* ---------- 6. Dual Craft Portals (#disciplines) ---------- */}
        <section
          id="disciplines"
          className="vx-section vx-section--line vx-wrap"
          aria-labelledby="disciplines-title"
        >
          <VxSectionHead
            no="04"
            eyebrow="Two Sides of the Craft"
            id="disciplines-title"
            title={
              <>
                From the first lens choice <em>to the final master.</em>
              </>
            }
            lede="Explore how on-location cinematography and ten-stage post-production come together under one roof."
          />

          <div className="vx-disciplines">
            <VxBezel data-reveal style={{ "--i": 0 } as React.CSSProperties}>
              <TransitionLink
                href="/film/cinematography"
                className="vx-discipline"
              >
                <Image
                  src="/images/film/cine-industrial.jpg"
                  alt="Cinematographer filming with a stabilised gimbal in an industrial facility"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                <div className="vx-discipline__body">
                  <small>01 · Production</small>
                  <strong>Cinematography &amp; Direction</strong>
                  <p>
                    Motivated lighting, purposeful movement, clean location
                    audio and HSE-ready field execution across five production
                    environments.
                  </p>
                  <i>Explore cinematography ↗</i>
                </div>
              </TransitionLink>
            </VxBezel>

            <VxBezel data-reveal style={{ "--i": 1 } as React.CSSProperties}>
              <TransitionLink
                href="/film/post-production"
                className="vx-discipline"
              >
                <Image
                  src="/images/film/edit-suite.jpg"
                  alt="Dark post-production suite with dual timeline monitors and colour grading display"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                <div className="vx-discipline__body">
                  <small>02 · Post-Production</small>
                  <strong>Editing, Colour &amp; Sound</strong>
                  <p>
                    A transparent ten-stage finishing pipeline — from checksum
                    ingest and story structure to scope-guided colour grading
                    and loudness-compliant mixes.
                  </p>
                  <i>Enter the edit suite ↗</i>
                </div>
              </TransitionLink>
            </VxBezel>
          </div>
        </section>

        {/* ---------- 7. Scrubbed 5-Stage Production Process (#process) ---------- */}
        <section
          id="process"
          className="vx-section vx-section--line vx-wrap"
          aria-labelledby="process-title"
        >
          <VxSectionHead
            no="05"
            eyebrow="Production Framework"
            id="process-title"
            title={
              <>
                Calm execution. <em>Clear milestones.</em>
              </>
            }
            lede="Whether producing a 70-second industrial showcase or a multi-day documentary expedition, every shoot follows one disciplined roadmap."
          />

          <div className="vx-rail-wrap">
            <div className="vx-rail-line" aria-hidden="true">
              <span data-vx-rail />
            </div>

            <ol className="vx-stages">
              {projectStages.map((stage, index) => (
                <li
                  key={stage.title}
                  data-reveal
                  style={{ "--i": index } as React.CSSProperties}
                >
                  <VxBezel coreClassName="vx-stage-card" style={{ height: "100%" }}>
                    <span className="vx-stages__no">0{index + 1}</span>
                    <h3>{stage.title}</h3>
                    <p>{stage.detail}</p>
                  </VxBezel>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ---------- 8. Widescreen Closing Stage ---------- */}
        <section className="vx-closing" aria-labelledby="film-closing-title">
          <div className="vx-closing__media" aria-hidden="true">
            <Image
              src={posterUrl(backdrop.video, 120, 1920)}
              alt=""
              fill
              unoptimized
              sizes="100vw"
              data-parallax="10"
            />
          </div>

          <div className="vx-wrap vx-closing__inner">
            <VxKicker no="06">Next Production</VxKicker>
            <h2 id="film-closing-title" className="vx-display" data-reveal>
              Your story deserves <em>to be seen</em> properly.
            </h2>
            <div className="vx-closing__cta" data-reveal>
              <VxButton href="/about#contact">Let’s Talk</VxButton>
              <VxButton href="/film/post-production#workflow" variant="ghost">
                See the 10-stage workflow
              </VxButton>
            </div>
          </div>
        </section>
      </main>

      <VxFooter />
    </div>
  );
}
