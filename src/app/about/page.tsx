import type { Metadata } from "next";
import Image from "next/image";
import { TransitionLink } from "@/components/navigation";
import { content } from "@/content/portfolio";
import { clientNames } from "@/content/film-work";
import { ContactForm } from "@/components/contact-form";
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
import { cinemaSerif } from "@/components/cinema/fonts";

const description =
  "I’m Imran — an independent filmmaker, cinematographer, website architect and iOS/Android mobile app developer working across Saudi Arabia, the GCC, India and worldwide.";

export const metadata: Metadata = {
  title: "About Me — Filmmaker, Website & Mobile App Creator",
  description,
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About Me | Made by Imran",
    description,
    images: ["/opengraph-image"],
  },
};

const threeWorlds = [
  {
    no: "01",
    tag: "Direction · Cinematography · Post-Production",
    title: "Film & Documentary",
    detail:
      "I plan, shoot and finish corporate profiles, UNESCO Global Geopark documentaries, industrial showcases and original narrative titles — handling direction, camera, lighting, colour grading and sound under one vision.",
    href: "/film",
    cta: "Explore My Films",
    image: "/images/home/film-showcase.jpg",
    alt: "35mm director viewfinder showcase of Salma and Thadiq Geopark films",
  },
  {
    no: "02",
    tag: "Next.js · React · Custom WordPress · GSAP",
    title: "Websites & Web Platforms",
    detail:
      "I design and engineer bespoke brand homes, interactive browser tools and digital platforms built for visual authority, Core Web Vitals speed and effortless conversion.",
    href: "/digital",
    cta: "Explore My Websites",
    image: "/images/home/web-showcase.jpg",
    alt: "Layered studio browser showcase of Polymarph, AudioForge and The Kingdom Alliances",
  },
  {
    no: "03",
    tag: "SwiftUI · Kotlin · Flutter · React Native",
    title: "iOS & Android Mobile Apps",
    detail:
      "I take mobile products from first UX wireframe and interactive prototype through weekly TestFlight and Google Play builds to polished store launches.",
    href: "/mobile-apps",
    cta: "Explore Mobile Apps",
    image: "/images/home/mobile-showcase.jpg",
    alt: "iOS and Android mobile application screens running on flagship devices",
  },
];

const myPrinciples = [
  {
    no: "01",
    title: "A director’s eye for human truth",
    detail:
      "Whether I’m interviewing a KFUPM research scientist, filming inside an active SABIC or Shapoorji Pallonji facility, or designing a flagship homepage, I look for the authentic human detail that earns immediate trust.",
  },
  {
    no: "02",
    title: "An engineer’s standard of precision",
    detail:
      "Aesthetic beauty only matters when it performs in the real world. I shape every film cut, responsive web layout and mobile gesture around clarity, speed, accessibility and real-world outcomes.",
  },
  {
    no: "03",
    title: "One vision across film, web & mobile",
    detail:
      "Most organisations split their story across a video vendor, a web agency and an app contractor who never speak to each other. Working with me gives your brand one unified visual and technical standard across every screen.",
  },
  {
    no: "04",
    title: "Direct 1-to-1 accountability",
    detail:
      "No account managers, junior hand-offs or agency layers. You speak directly with me — the person framing the lens, shaping the edit, designing the interface and writing the production code.",
  },
];

const allOrganisations = [
  ...clientNames,
  "The Kingdom Alliances",
  "Utilities Online",
  "AudioForge",
];

export default function AboutPage() {
  return (
    <div className={`vx ${cinemaSerif.variable}`}>
      <VxHeader />
      <VxMotion />

      <main id="main-content" className="vx-page">
        {/* ---------- 1. First-Person Profile Hero ---------- */}
        <section
          className="vx-wrap vx-about-hero"
          aria-labelledby="about-heading"
        >
          <div className="vx-about-hero__text">
            <p className="vx-eyebrow">
              <span>About Me</span>
              Filmmaker · Website Architect · Mobile App Developer
            </p>

            <h1 id="about-heading" className="vx-display" data-entry-heading>
              I’m Imran. Three crafts. <em>One obsessive standard.</em>
            </h1>

            <p className="vx-lede">
              I’m an independent multidisciplinary creator working at the
              intersection of cinema and software — I direct films that command
              attention, engineer websites that convert, and build mobile apps
              people keep on their home screen.
            </p>

            <p className="vx-body">
              Across Saudi Arabia, the GCC, India and remote international
              collaborations, I partner directly with enterprise teams,
              universities, public heritage initiatives and ambitious founders.
              When you bring me a brief, nothing gets lost in translation
              between strategist, filmmaker, designer and developer — I stay
              personally accountable for the work from our first conversation to
              final release.
            </p>

            <div className="vx-hero__actions">
              <VxButton href="/about#contact">Let’s Talk</VxButton>
              <VxButton href="/film#work" variant="ghost">
                Watch my 12 films
              </VxButton>
            </div>

            <nav
              className="vx-pill-jumps"
              aria-label="About Me page sections"
            >
              <a href="#worlds" className="vx-pill-jump">
                <span>01</span> What I Create
              </a>
              <a href="#credentials" className="vx-pill-jump">
                <span>02</span> My Track Record
              </a>
              <a href="#approach" className="vx-pill-jump">
                <span>03</span> How I Work
              </a>
              <a href="#contact" className="vx-pill-jump">
                <span>04</span> Let’s Talk
              </a>
            </nav>

            <div className="vx-signature-row">
              <span className="vx-signature">Imran</span>
              <span className="vx-signature-meta">
                Independent Creator · Film, Web &amp; Mobile
              </span>
            </div>
          </div>

          <VxBezel coreClassName="vx-portrait-card" data-reveal>
            <div className="vx-portrait__img">
              <Image
                src="/images/film/cine-shortfilm.jpg"
                alt="Cinema production monitor and atmospheric lighting setup on set"
                fill
                priority
                sizes="(max-width: 1080px) 100vw, 42vw"
              />
              <span className="vx-portrait__badge">
                <i aria-hidden="true" />
                Open for select projects
              </span>
            </div>

            <div className="vx-portrait__meta">
              <strong>From first sketch to final master.</strong>
              <p className="vx-body" style={{ fontSize: 14.5 }}>
                Whether I’m on location with a cinema rig or architecting a
                full-stack digital product, every detail is crafted by the same
                pair of hands.
              </p>

              <div className="vx-portrait__grid">
                <div>
                  <small>On-Location Reach</small>
                  <span>Saudi Arabia · GCC · India</span>
                </div>
                <div>
                  <small>Digital &amp; Post</small>
                  <span>Worldwide Remote Delivery</span>
                </div>
                <div>
                  <small>Languages</small>
                  <span>English &amp; Arabic Delivery</span>
                </div>
                <div>
                  <small>My Reply Time</small>
                  <span>Within 24 Hours</span>
                </div>
              </div>
            </div>
          </VxBezel>
        </section>

        {/* ---------- 2. Institutional & Brand Marquee ---------- */}
        <VxMarquee
          items={allOrganisations}
          label="Organisations and platforms I have built and filmed for"
        />

        {/* ---------- 3. Three-World Practice (#worlds) ---------- */}
        <section
          id="worlds"
          className="vx-section vx-wrap"
          aria-labelledby="worlds-title"
        >
          <VxSectionHead
            no="01"
            eyebrow="What I Create"
            id="worlds-title"
            title={
              <>
                Where my storytelling meets <em>engineering.</em>
              </>
            }
            lede="My work spans three complete disciplines — so you can bring me in for a single flagship film, website or mobile app, or have me unify all three into one cohesive brand launch."
          />

          <div className="vx-worlds-grid">
            {threeWorlds.map((world, idx) => (
              <VxBezel
                key={world.title}
                data-reveal
                style={{ "--i": idx } as React.CSSProperties}
              >
                <TransitionLink href={world.href} className="vx-world-card">
                  <div className="vx-world-card__img">
                    <Image
                      src={world.image}
                      alt={world.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                  </div>
                  <div className="vx-world-card__body">
                    <small>
                      {world.no} · {world.tag}
                    </small>
                    <h3>{world.title}</h3>
                    <p>{world.detail}</p>
                    <span className="vx-world-card__go">
                      <span>{world.cta}</span>
                      <i>↗</i>
                    </span>
                  </div>
                </TransitionLink>
              </VxBezel>
            ))}
          </div>
        </section>

        {/* ---------- 4. Verified Track Record & Credentials (#credentials) ---------- */}
        <section
          id="credentials"
          className="vx-section vx-section--line vx-wrap"
          aria-labelledby="cred-title"
        >
          <VxSectionHead
            no="02"
            eyebrow="My Track Record"
            id="cred-title"
            title={
              <>
                Trusted on serious <em>real-world briefs.</em>
              </>
            }
            lede="From filming 4K industrial automation at SABIC and scientific expeditions with KFUPM across Saudi Arabia’s first UNESCO Global Geoparks to launching custom web platforms and applications."
          />

          <dl className="vx-fact-rail" style={{ marginTop: 0 }}>
            <VxBezel coreClassName="vx-fact-tile" data-reveal style={{ "--i": 0 } as React.CSSProperties}>
              <dt>Films Produced</dt>
              <dd>12 Films</dd>
              <p>Corporate profiles, geopark documentaries, CSR &amp; title design</p>
            </VxBezel>
            <VxBezel coreClassName="vx-fact-tile" data-reveal style={{ "--i": 1 } as React.CSSProperties}>
              <dt>Websites Shipped</dt>
              <dd>06 Live</dd>
              <p>Custom brand homes, React converters, audio &amp; network tools</p>
            </VxBezel>
            <VxBezel coreClassName="vx-fact-tile" data-reveal style={{ "--i": 2 } as React.CSSProperties}>
              <dt>Mobile Apps</dt>
              <dd>iOS + Android</dd>
              <p>SwiftUI, Kotlin, Flutter &amp; React Native from UX to store launch</p>
            </VxBezel>
            <VxBezel coreClassName="vx-fact-tile" data-reveal style={{ "--i": 3 } as React.CSSProperties}>
              <dt>Organisations</dt>
              <dd>09+ Clients</dd>
              <p>SABIC, Shapoorji Pallonji, KFUPM, Lamprell &amp; UNESCO Geoparks</p>
            </VxBezel>
          </dl>
        </section>

        {/* ---------- 5. Operating Principles (#approach) ---------- */}
        <section
          id="approach"
          className="vx-section vx-section--line vx-wrap"
          aria-labelledby="approach-title"
        >
          <VxSectionHead
            no="03"
            eyebrow="How I Work"
            id="approach-title"
            title={
              <>
                Creative instinct, backed by <em>delivery discipline.</em>
              </>
            }
            lede="Great work feels effortless to your audience because I leave nothing behind the scenes to chance."
          />

          <div className="vx-bento-2">
            {myPrinciples.map((item, index) => (
              <VxBezel
                key={item.title}
                coreClassName="vx-card-inner"
                data-reveal
                style={{ "--i": index % 2 } as React.CSSProperties}
              >
                <span className="vx-card-no">{item.no}</span>
                <h3>{item.title}</h3>
                <p>{item.detail}</p>
              </VxBezel>
            ))}
          </div>
        </section>

        {/* ---------- 6. Direct Let's Talk Enquiry Studio (#contact) ---------- */}
        <section
          id="contact"
          tabIndex={-1}
          className="vx-section vx-section--line vx-wrap"
          aria-labelledby="contact-title"
        >
          <div className="vx-contact-grid">
            <div className="vx-contact-info" data-reveal>
              <div>
                <VxKicker no="04">Let’s Talk</VxKicker>
                <h2 id="contact-title" className="vx-h2">
                  Tell me what <em>you’re building.</em>
                </h2>
              </div>

              <p className="vx-lede">
                Planning a corporate or documentary film, a custom website, a
                native mobile app — or a unified launch across all three? Share
                a few details below and I will reply personally within 24 hours.
              </p>

              <VxBezel coreClassName="vx-direct-box">
                <small>My Direct Email</small>
                <a href={`mailto:${content.email}`}>{content.email}</a>
                <p className="vx-body" style={{ fontSize: 14 }}>
                  I’m available for on-location shoots across Saudi Arabia, the
                  GCC and India, and remote post-production, web &amp; mobile
                  development worldwide.
                </p>
              </VxBezel>

              <ul className="vx-check-list">
                <li>Reviewed personally by me — no sales intermediaries</li>
                <li>Clear scope, honest timeline and practical recommendations</li>
                <li>Confidential handling of tender, research or product briefs</li>
              </ul>
            </div>

            <div id="contact-form" tabIndex={-1} data-reveal>
              <VxBezel coreClassName="vx-form-pad">
                <ContactForm />
              </VxBezel>
            </div>
          </div>
        </section>
      </main>

      <VxFooter />
    </div>
  );
}
