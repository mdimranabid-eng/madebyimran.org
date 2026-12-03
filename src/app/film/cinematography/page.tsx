import type { Metadata } from "next";
import Image from "next/image";
import {
  VxBezel,
  VxButton,
  VxFooter,
  VxHeader,
  VxKicker,
  VxMotion,
  VxSectionHead,
} from "@/components/cinema/vanguard-chrome";
import { cinemaSerif } from "@/components/cinema/fonts";
import {
  cinematographyServices,
  onSetPrinciples,
  projectStages,
} from "@/content/film-work";

const description =
  "Cinematography and direction by Imran — corporate profiles, industrial facilities, UNESCO geopark documentaries, narrative short films and live events across Saudi Arabia, the GCC and India.";

export const metadata: Metadata = {
  title: "Cinematography — Corporate, Industrial & Documentary",
  description,
  alternates: { canonical: "/film/cinematography" },
  openGraph: {
    title: "Cinematography | Made by Imran",
    description,
    images: ["/images/film/cine-corporate.jpg"],
  },
};

const cameraSpecs = [
  { label: "Acquisition", value: "4K UHD · up to 59.94p" },
  { label: "Movement", value: "3-Axis Gimbal & Slider" },
  { label: "Aerials", value: "Permitted Drone Cinema" },
  { label: "Audio", value: "Dual-System Dialogue" },
  { label: "Field Safety", value: "HSE & Site Certified" },
];

export default function CinematographyPage() {
  return (
    <div className={`vx ${cinemaSerif.variable}`}>
      <VxHeader />
      <VxMotion />

      <main id="main-content" className="vx-page">
        {/* ---------- 1. Parallax Viewfinder Hero ---------- */}
        <section className="vx-subhero" aria-labelledby="cine-title">
          <div className="vx-subhero__bg" aria-hidden="true">
            <Image
              src="/images/film/cine-corporate.jpg"
              alt=""
              fill
              priority
              sizes="100vw"
              data-parallax="8"
            />
          </div>

          <div className="vx-gate" aria-hidden="true">
            <i />
            <i />
            <i />
            <i />
          </div>

          <div className="vx-wrap vx-subhero__inner">
            <div>
              <p className="vx-eyebrow">
                <span>Production</span>
                Cinematography &amp; Direction
              </p>
              <h1 id="cine-title" className="vx-display" data-entry-heading>
                Light with intention. <em>Movement with meaning.</em>
              </h1>

              <nav
                className="vx-pill-jumps"
                aria-label="Jump to cinematography discipline"
              >
                {cinematographyServices.map((service, idx) => (
                  <a
                    key={service.id}
                    href={`#${service.id}`}
                    className="vx-pill-jump"
                  >
                    <span>0{idx + 1}</span>
                    {service.title}
                  </a>
                ))}
              </nav>
            </div>

            <div className="vx-hero__side">
              <p className="vx-lede">
                From executive boardrooms and active industrial plants to UNESCO
                geoparks and night-time short film sets — every frame is
                engineered around your story, environment and commercial goal.
              </p>
              <div className="vx-hero__actions">
                <VxButton href="/about#contact">Let’s Talk</VxButton>
                <VxButton href="/film#work" variant="ghost">
                  Watch filmed work
                </VxButton>
              </div>
            </div>
          </div>
        </section>

        {/* ---------- 2. Camera & Field Telemetry Strip ---------- */}
        <div className="vx-wrap">
          <div className="vx-spec-strip">
            {cameraSpecs.map((spec, idx) => (
              <VxBezel
                key={spec.label}
                coreClassName="vx-spec-item"
                data-reveal
                style={{ "--i": idx } as React.CSSProperties}
              >
                <small>{spec.label}</small>
                <strong>{spec.value}</strong>
              </VxBezel>
            ))}
          </div>
        </div>

        {/* ---------- 3. Five Production Environments (#services) ---------- */}
        <section
          id="services"
          className="vx-section vx-wrap"
          aria-labelledby="services-title"
        >
          <VxSectionHead
            no="01"
            eyebrow="What Imran Films"
            id="services-title"
            title={
              <>
                A visual language built for <em>your world.</em>
              </>
            }
            lede="Different environments demand different camera discipline. An industrial plant requires strict HSE compliance; an executive has twenty minutes; a short film lives on shadow and atmosphere. The approach adapts — the standard stays uncompromising."
          />

          <div className="vx-service-list">
            {cinematographyServices.map((service, index) => (
              <article
                key={service.id}
                id={service.id}
                tabIndex={-1}
                className={`vx-service ${index % 2 === 1 ? "is-flipped" : ""}`}
                data-reveal
              >
                <VxBezel coreClassName="vx-service-shell">
                  <div className="vx-service__media">
                    <Image
                      src={service.image}
                      alt={service.alt}
                      fill
                      sizes="(max-width: 1080px) 100vw, 55vw"
                      data-parallax="6"
                    />
                  </div>

                  <div className="vx-service__body">
                    <span className="vx-service__no">
                      0{index + 1} / 0{cinematographyServices.length} · Production
                    </span>
                    <h3>{service.title}</h3>
                    <p className="vx-body">{service.lead}</p>
                    <ul className="vx-check-list">
                      {service.points.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                    <div style={{ paddingTop: 8 }}>
                      <VxButton href="/about#contact" variant="ghost">
                        Plan this shoot
                      </VxButton>
                    </div>
                  </div>
                </VxBezel>
              </article>
            ))}
          </div>
        </section>

        {/* ---------- 4. On-Set Standards Bento (#principles) ---------- */}
        <section
          id="principles"
          className="vx-section vx-section--line vx-wrap"
          aria-labelledby="principles-title"
        >
          <VxSectionHead
            no="02"
            eyebrow="On-Set Standards"
            id="principles-title"
            title={
              <>
                How a disciplined set <em>actually runs.</em>
              </>
            }
            lede="Strong cinema is rarely luck. It comes from pre-lighting, clean multi-channel sound, shooting for the edit, and protecting camera originals on location."
          />

          <div className="vx-bento-3">
            {onSetPrinciples.map((principle, index) => (
              <VxBezel
                key={principle.title}
                coreClassName="vx-card-inner"
                data-reveal
                style={{ "--i": index % 3 } as React.CSSProperties}
              >
                <span className="vx-card-no">0{index + 1}</span>
                <h3>{principle.title}</h3>
                <p>{principle.detail}</p>
              </VxBezel>
            ))}
          </div>
        </section>

        {/* ---------- 5. End-to-End Production Pipeline (#process) ---------- */}
        <section
          id="process"
          className="vx-section vx-section--line vx-wrap"
          aria-labelledby="cine-process-title"
        >
          <VxSectionHead
            no="03"
            eyebrow="End-to-End Ownership"
            id="cine-process-title"
            title={
              <>
                One brief. One accountable creator. <em>Zero hand-offs.</em>
              </>
            }
            lede="You work directly with Imran from location scouting and shot design through filming, editing and final delivery."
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

        {/* ---------- 6. Closing Stage ---------- */}
        <section className="vx-closing" aria-labelledby="cine-closing-title">
          <div className="vx-closing__media" aria-hidden="true">
            <Image
              src="/images/film/cine-shortfilm.jpg"
              alt=""
              fill
              sizes="100vw"
              data-parallax="10"
            />
          </div>

          <div className="vx-wrap vx-closing__inner">
            <VxKicker no="04">Book a Shoot</VxKicker>
            <h2 id="cine-closing-title" className="vx-display" data-reveal>
              Let’s design your <em>next frame.</em>
            </h2>
            <div className="vx-closing__cta" data-reveal>
              <VxButton href="/about#contact">Let’s Talk</VxButton>
              <VxButton href="/film/post-production" variant="ghost">
                Explore post-production
              </VxButton>
            </div>
          </div>
        </section>
      </main>

      <VxFooter />
    </div>
  );
}
