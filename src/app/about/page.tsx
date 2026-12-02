import type { Metadata } from "next";
import Image from "next/image";
import { content } from "@/content/portfolio";
import { clientNames, filmProfile, projectStages } from "@/content/film-work";
import { ContactForm } from "@/components/contact-form";
import { CxButton, CxFooter, CxHeader, CxReveal } from "@/components/cinema/chrome";
import { cinemaSerif } from "@/components/cinema/fonts";

const description =
  "About M. Imran Abid — filmmaker, cinematographer, professional video editor and digital creator working across Saudi Arabia, the GCC and India. Get in touch to discuss your next film or digital project.";

export const metadata: Metadata = {
  title: "About & Contact — Let’s Talk",
  description,
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About & Contact | Made by Imran",
    description,
    images: ["/opengraph-image"],
  },
};

export default function AboutPage() {
  return (
    <div className={`cx ${cinemaSerif.variable}`}>
      <CxHeader />
      <main id="main-content" className="cx-page cx-about">
        {/* ---------- About Intro ---------- */}
        <section className="cx-wrap cx-about-hero" aria-labelledby="about-heading">
          <div className="cx-about-hero__text">
            <p className="cx-eyebrow">
              <span>{filmProfile.name}</span>
              Filmmaker · Cinematographer · Video Editor
            </p>
            <h1 id="about-heading" className="cx-display">
              Stories crafted with <em>cinema discipline.</em>
            </h1>
            <p className="cx-lede">
              I am M. Imran Abid — an independent filmmaker, cinematographer and video editor
              partnering with corporations, universities, industrial leaders and creative
              teams across {filmProfile.regions}.
            </p>
            <p className="cx-body">
              My work bridges the lens and the edit suite: from directing and lighting
              interviews in executive towers or industrial plants, to filming UNESCO Global
              Geoparks, to shaping raw footage through disciplined editing, colour grading and
              sound design. Every detail is handled with one clear standard — make the work
              honest, legible and unforgettable.
            </p>
            <div className="cx-hero__cta">
              <CxButton href="/about#contact">Start a conversation</CxButton>
              <CxButton href="/film#work" variant="ghost">
                Watch selected films
              </CxButton>
            </div>
          </div>

          <div className="cx-about-hero__media">
            <div className="cx-bezel">
              <div className="cx-bezel__core cx-about-hero__img">
                <Image
                  src="/images/film/cine-shortfilm.jpg"
                  alt="Film production monitor and lighting setup on set at night"
                  fill
                  priority
                  sizes="(max-width: 900px) 100vw, 44vw"
                />
                <span className="cx-about-hero__cap">
                  Direction · Cinematography · Post-production
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* ---------- Credentials strip ---------- */}
        <section className="cx-wrap cx-about-strip" aria-label="Selected clients and capabilities">
          <div className="cx-bezel" data-reveal>
            <div className="cx-bezel__core cx-about-strip__grid">
              <div>
                <small>Trusted by</small>
                <p>{clientNames.join(" · ")}</p>
              </div>
              <div>
                <small>Core disciplines</small>
                <p>
                  Corporate &amp; Brand Films · Documentary &amp; Educational · Industrial
                  Cinematography · Video Editing &amp; Colour · Motion &amp; Titles · Web
                  &amp; Mobile Experiences
                </p>
              </div>
              <div>
                <small>Regions</small>
                <p>On-location across Saudi Arabia, GCC &amp; India · Remote post-production worldwide</p>
              </div>
            </div>
          </div>
        </section>

        {/* ---------- Contact Section (#contact) ---------- */}
        <section
          id="contact"
          tabIndex={-1}
          aria-labelledby="contact-heading"
          className="cx-wrap cx-contact"
        >
          <div className="cx-contact__info" data-reveal>
            <p className="cx-status-pill">
              <i className="cx-status-dot" aria-hidden="true" />
              {content.availability}
            </p>
            <h2 id="contact-heading" className="cx-h2">
              Let’s talk about your <em>next project.</em>
            </h2>
            <p className="cx-body">
              Whether you need a corporate profile, industrial coverage, an educational
              documentary, event filming, or dedicated post-production for existing footage —
              tell me what you are building and I will reply with a clear plan.
            </p>

            <div className="cx-contact-cards">
              <div className="cx-contact-item">
                <small>Direct email</small>
                <a className="cx-contact-item__link" href={`mailto:${content.email}`}>
                  {content.email} <span aria-hidden="true">↗</span>
                </a>
              </div>

              {content.phone && (
                <div className="cx-contact-item">
                  <small>Phone</small>
                  <a
                    className="cx-contact-item__link"
                    href={`tel:${content.phone.replace(/\s/g, "")}`}
                  >
                    {content.phone}
                  </a>
                </div>
              )}

              {content.whatsapp && (
                <div className="cx-contact-item">
                  <small>WhatsApp</small>
                  <a
                    className="cx-contact-item__link"
                    href={`https://wa.me/${content.whatsapp}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Message on WhatsApp <span aria-hidden="true">↗</span>
                  </a>
                </div>
              )}

              <div className="cx-contact-item">
                <small>Base &amp; coverage</small>
                <p>Saudi Arabia · GCC · India · Worldwide remote post-production</p>
              </div>

              <div className="cx-contact-item">
                <small>Response time</small>
                <p>Usually within 24 hours with next steps and availability</p>
              </div>

              <div className="cx-contact-item">
                <small>Working languages</small>
                <p>English · Bilingual English / Arabic subtitling &amp; delivery</p>
              </div>
            </div>

            <div className="cx-contact-socials">
              {content.socials.map((s) =>
                s.url ? (
                  <a
                    key={s.label}
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {s.label} ↗
                  </a>
                ) : (
                  <span key={s.label}>{s.label} · Soon</span>
                ),
              )}
            </div>
          </div>

          <div className="cx-contact__form-wrap" data-reveal>
            <div className="cx-bezel">
              <div className="cx-bezel__core cx-contact__form-card">
                <div className="cx-contact__form-head">
                  <h3>Send an enquiry</h3>
                  <p>Share a few details — no formal brief required to start.</p>
                </div>
                <ContactForm />
              </div>
            </div>
          </div>
        </section>

        {/* ---------- What happens next ---------- */}
        <section className="cx-wrap cx-stages" aria-labelledby="next-steps-title">
          <header className="cx-section-head">
            <p className="cx-kicker" data-reveal>
              <span>How we begin</span>
            </p>
            <h2 id="next-steps-title" className="cx-h2" data-reveal>
              From first message to <em>final master</em>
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
      </main>
      <CxFooter />
      <CxReveal />
    </div>
  );
}
