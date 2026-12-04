import type { Metadata } from "next";
import Image from "next/image";
import { setRequestLocale, getTranslations } from "next-intl/server";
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
import { localeParams } from "@/i18n/locale-param";
import { buildAlternates } from "@/i18n/seo";

const em = (chunks: React.ReactNode) => <em>{chunks}</em>;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const locale = await localeParams(params);
  const t = await getTranslations({ locale, namespace: "meta" });
  return {
    title: t("about.title"),
    description: t("about.description"),
    alternates: buildAlternates("/about", locale),
    openGraph: {
      title: t("about.ogTitle"),
      description: t("about.description"),
      images: ["/opengraph-image"],
    },
  };
}

const worldMeta = [
  { no: "01", href: "/film", image: "/images/home/film-showcase.jpg" },
  { no: "02", href: "/digital", image: "/images/home/web-showcase.jpg" },
  { no: "03", href: "/mobile-apps", image: "/images/home/mobile-showcase.jpg" },
];

const allOrganisations = [
  ...clientNames,
  "The Kingdom Alliances",
  "Utilities Online",
  "AudioForge",
];

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const locale = await localeParams(params);
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "about" });
  const tCommon = await getTranslations({ locale, namespace: "common" });

  const jumps = t.raw("jumps") as string[];
  const portraitGrid = t.raw("portrait.grid") as {
    label: string;
    value: string;
  }[];
  const worlds = t.raw("worlds") as {
    tag: string;
    title: string;
    detail: string;
    cta: string;
    alt: string;
  }[];
  const facts = t.raw("facts") as {
    label: string;
    value: string;
    detail: string;
  }[];
  const principles = t.raw("principles") as {
    title: string;
    detail: string;
  }[];
  const contactBullets = t.raw("contact.bullets") as string[];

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
              <span>{t("eyebrow")}</span>
              {t("roles")}
            </p>

            <h1 id="about-heading" className="vx-display" data-entry-heading>
              {t.rich("heading", { em })}
            </h1>

            <p className="vx-lede">{t("lede")}</p>
            <p className="vx-body">{t("body")}</p>

            <div className="vx-hero__actions">
              <VxButton href="/about#contact">{tCommon("nav.letsTalk")}</VxButton>
              <VxButton href="/film#work" variant="ghost">
                {t("watchFilms")}
              </VxButton>
            </div>

            <nav className="vx-pill-jumps" aria-label={t("sectionsAria")}>
              <a href="#worlds" className="vx-pill-jump">
                <span>01</span> {jumps[0]}
              </a>
              <a href="#credentials" className="vx-pill-jump">
                <span>02</span> {jumps[1]}
              </a>
              <a href="#approach" className="vx-pill-jump">
                <span>03</span> {jumps[2]}
              </a>
              <a href="#contact" className="vx-pill-jump">
                <span>04</span> {jumps[3]}
              </a>
            </nav>

            <div className="vx-signature-row">
              <span className="vx-signature">Imran</span>
              <span className="vx-signature-meta">{t("signatureMeta")}</span>
            </div>
          </div>

          <VxBezel coreClassName="vx-portrait-card" data-reveal>
            <div className="vx-portrait__img">
              <Image
                src="/images/film/cine-shortfilm.jpg"
                alt={t("portrait.alt")}
                fill
                priority
                sizes="(max-width: 1080px) 100vw, 42vw"
              />
              <span className="vx-portrait__badge">
                <i aria-hidden="true" />
                {t("portrait.badge")}
              </span>
            </div>

            <div className="vx-portrait__meta">
              <strong>{t("portrait.title")}</strong>
              <p className="vx-body" style={{ fontSize: 14.5 }}>
                {t("portrait.copy")}
              </p>

              <div className="vx-portrait__grid">
                {portraitGrid.map((row) => (
                  <div key={row.label}>
                    <small>{row.label}</small>
                    <span>{row.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </VxBezel>
        </section>

        {/* ---------- 2. Institutional & Brand Marquee ---------- */}
        <VxMarquee items={allOrganisations} label={t("marqueeAria")} />

        {/* ---------- 3. Three-World Practice (#worlds) ---------- */}
        <section
          id="worlds"
          className="vx-section vx-wrap"
          aria-labelledby="worlds-title"
        >
          <VxSectionHead
            no="01"
            eyebrow={t("worldsHead.eyebrow")}
            id="worlds-title"
            title={t.rich("worldsHead.title", { em })}
            lede={t("worldsHead.lede")}
          />

          <div className="vx-worlds-grid">
            {worldMeta.map((meta, idx) => {
              const world = worlds[idx];
              if (!world) return null;
              return (
                <VxBezel
                  key={meta.href}
                  data-reveal
                  style={{ "--i": idx } as React.CSSProperties}
                >
                  <TransitionLink href={meta.href} className="vx-world-card">
                    <div className="vx-world-card__img">
                      <Image
                        src={meta.image}
                        alt={world.alt}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                      />
                    </div>
                    <div className="vx-world-card__body">
                      <small>
                        {meta.no} · {world.tag}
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
              );
            })}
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
            eyebrow={t("credentialsHead.eyebrow")}
            id="cred-title"
            title={t.rich("credentialsHead.title", { em })}
            lede={t("credentialsHead.lede")}
          />

          <dl className="vx-fact-rail" style={{ marginTop: 0 }}>
            {facts.map((fact, idx) => (
              <VxBezel
                key={fact.label}
                coreClassName="vx-fact-tile"
                data-reveal
                style={{ "--i": idx } as React.CSSProperties}
              >
                <dt>{fact.label}</dt>
                <dd>{fact.value}</dd>
                <p>{fact.detail}</p>
              </VxBezel>
            ))}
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
            eyebrow={t("approachHead.eyebrow")}
            id="approach-title"
            title={t.rich("approachHead.title", { em })}
            lede={t("approachHead.lede")}
          />

          <div className="vx-bento-2">
            {principles.map((item, index) => (
              <VxBezel
                key={item.title}
                coreClassName="vx-card-inner"
                data-reveal
                style={{ "--i": index % 2 } as React.CSSProperties}
              >
                <span className="vx-card-no">0{index + 1}</span>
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
                <VxKicker no="04">{t("contact.kicker")}</VxKicker>
                <h2 id="contact-title" className="vx-h2">
                  {t.rich("contact.title", { em })}
                </h2>
              </div>

              <p className="vx-lede">{t("contact.lede")}</p>

              <VxBezel coreClassName="vx-direct-box">
                <small>{t("contact.emailLabel")}</small>
                <a href={`mailto:${content.email}`}>{content.email}</a>
                <p className="vx-body" style={{ fontSize: 14 }}>
                  {t("contact.emailNote")}
                </p>
              </VxBezel>

              <ul className="vx-check-list">
                {contactBullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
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
