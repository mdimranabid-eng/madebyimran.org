import type { Metadata } from "next";
import Image from "next/image";
import { content } from "@/content/portfolio";
import { MxFooter, MxHeader, MxReveal } from "@/components/mobile/chrome";
import { CopyEmailButton, MxContactForm } from "@/components/mobile/contact-form";

const description =
  "Start an iOS, Android, film or web project with M. Imran Abid. Send an enquiry directly or reach out via email — replies within 24 hours.";

export const metadata: Metadata = {
  title: "Contact — Start a Project",
  description,
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact | Made by Imran",
    description,
    images: ["/images/mobile/contact-studio.jpg"],
  },
};

const nextSteps = [
  {
    no: "01",
    title: "Personal reply within 24 hours",
    detail: "I read every enquiry myself and respond with clear questions or initial thoughts.",
  },
  {
    no: "02",
    title: "Free 30-minute discovery call",
    detail: "We walk through your goals, audience, platform options and realistic timelines.",
  },
  {
    no: "03",
    title: "Clear proposal & roadmap",
    detail: "You receive a structured scope, milestone schedule and fixed estimate.",
  },
];

const contactFaqs = [
  {
    q: "How quickly do you reply?",
    a: "Usually within 24 hours, Sunday through Thursday (and often faster for urgent enquiries).",
  },
  {
    q: "Can we sign an NDA before sharing product details?",
    a: "Yes — I am happy to sign a mutual or client NDA before we discuss sensitive product plans or footage.",
  },
  {
    q: "Do you work remotely with international teams?",
    a: "Yes. I work with founders and teams across Saudi Arabia, the GCC, India and worldwide, aligning calls to your time zone.",
  },
];

export default function ContactPage() {
  return (
    <div className="mx">
      <MxHeader />
      <main id="main-content" className="mx-page">
        {/* ---------- Contact Hero & Split ---------- */}
        <section className="mx-contact-hero" aria-labelledby="contact-page-title">
          <div className="mx-aurora" aria-hidden="true">
            <div className="mx-blob mx-blob--1" />
            <div className="mx-blob mx-blob--2" />
            <div className="mx-grid-floor" />
            <div className="mx-aurora__vignette" />
          </div>
          <div className="mx-contact-hero__bg" aria-hidden="true">
            <Image
              src="/images/mobile/contact-studio.jpg"
              alt=""
              fill
              priority
              sizes="100vw"
            />
          </div>

          <div className="mx-wrap">
            <div className="mx-contact-grid">
              <div>
                <p className="mx-status-pill">
                  <i className="mx-status-dot" aria-hidden="true" />
                  Available for new projects
                </p>
                <h1 id="contact-page-title" className="mx-display">
                  Let’s build something <em>remarkable.</em>
                </h1>
                <p className="mx-lede" style={{ marginTop: 22 }}>
                  Tell me about your app, film or website. I reply personally — usually
                  within 24 hours.
                </p>

                <div className="mx-contact-cards">
                  <div className="mx-bezel">
                    <div className="mx-bezel__core mx-contact-card">
                      <div>
                        <small>Email</small>
                        <a className="mx-contact-card__link" href={`mailto:${content.email}`}>
                          {content.email}
                        </a>
                      </div>
                      <CopyEmailButton email={content.email} />
                    </div>
                  </div>

                  {content.phone && (
                    <div className="mx-bezel">
                      <div className="mx-bezel__core mx-contact-card">
                        <div>
                          <small>Phone</small>
                          <a
                            className="mx-contact-card__link"
                            href={`tel:${content.phone.replace(/\s/g, "")}`}
                          >
                            {content.phone}
                          </a>
                        </div>
                      </div>
                    </div>
                  )}

                  {content.whatsapp && (
                    <div className="mx-bezel">
                      <div className="mx-bezel__core mx-contact-card">
                        <div>
                          <small>WhatsApp</small>
                          <a
                            className="mx-contact-card__link"
                            href={`https://wa.me/${content.whatsapp}`}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            Message on WhatsApp ↗
                          </a>
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="mx-bezel">
                    <div className="mx-bezel__core mx-contact-card">
                      <div>
                        <small>Based in</small>
                        <p>Saudi Arabia · working with clients across GCC, India &amp; worldwide</p>
                      </div>
                    </div>
                  </div>

                  <div className="mx-bezel">
                    <div className="mx-bezel__core mx-contact-card">
                      <div>
                        <small>Response time · Languages</small>
                        <p>Usually within 24 hours · English</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mx-contact-socials">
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

              {/* ---------- Form Card ---------- */}
              <section id="contact-form" tabIndex={-1} aria-labelledby="form-card-title">
                <div className="mx-bezel mx-bezel--shimmer">
                  <div className="mx-bezel__core mx-form-card">
                    <div className="mx-form-card__head">
                      <h2 id="form-card-title">Start a project</h2>
                      <p>Share a few details — no formal brief required.</p>
                    </div>
                    <MxContactForm />
                  </div>
                </div>
              </section>
            </div>
          </div>
        </section>

        {/* ---------- What Happens Next ---------- */}
        <section className="mx-principles mx-wrap" aria-labelledby="next-title">
          <header className="mx-section-head">
            <p className="mx-kicker" data-reveal>
              <span>01</span> What happens next
            </p>
            <h2 id="next-title" className="mx-h2" data-reveal>
              Simple from the <em>first message</em>
            </h2>
          </header>
          <div className="mx-principles__grid">
            {nextSteps.map((s, i) => (
              <article
                key={s.no}
                className="mx-bezel"
                style={{ "--i": i } as React.CSSProperties}
                data-reveal
              >
                <div className="mx-bezel__core mx-info-card">
                  <span>{s.no}</span>
                  <h3>{s.title}</h3>
                  <p>{s.detail}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* ---------- Contact FAQ ---------- */}
        <section className="mx-faq mx-wrap" aria-labelledby="cfaq-title">
          <header className="mx-section-head">
            <p className="mx-kicker" data-reveal>
              <span>02</span> Quick answers
            </p>
            <h2 id="cfaq-title" className="mx-h2" data-reveal>
              Good to <em>know</em>
            </h2>
          </header>
          <div className="mx-faq__list">
            {contactFaqs.map((item) => (
              <details key={item.q} className="mx-faq-item" data-reveal>
                <summary>
                  <span>{item.q}</span>
                  <i aria-hidden="true" />
                </summary>
                <div className="mx-faq-item__body">{item.a}</div>
              </details>
            ))}
          </div>
        </section>
      </main>
      <MxFooter />
      <MxReveal />
    </div>
  );
}
