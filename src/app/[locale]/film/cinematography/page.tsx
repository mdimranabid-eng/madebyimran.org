import type { Metadata } from "next";
import Image from "next/image";
import { setRequestLocale, getTranslations } from "next-intl/server";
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
import { cinematographyServices } from "@/content/film-work";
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
    title: t("cinematography.title"),
    description: t("cinematography.description"),
    alternates: buildAlternates("/film/cinematography", locale),
    openGraph: {
      title: t("cinematography.ogTitle"),
      description: t("cinematography.description"),
      images: ["/images/film/cine-corporate.jpg"],
    },
  };
}

export default async function CinematographyPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const locale = await localeParams(params);
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "film.cine" });
  const tCommon = await getTranslations({ locale, namespace: "common" });
  const tLanding = await getTranslations({ locale, namespace: "film.landing" });

  const specList = t.raw("specs") as { label: string; value: string }[];
  const services = t.raw("services") as {
    title: string;
    lead: string;
    alt: string;
    points: string[];
  }[];
  const principles = t.raw("principles") as { title: string; detail: string }[];
  const stages = tLanding.raw("process.stages") as {
    title: string;
    detail: string;
  }[];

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
                <span>{t("eyebrow")}</span>
                {t("title")}
              </p>
              <h1 id="cine-title" className="vx-display" data-entry-heading>
                {t.rich("heading", { em })}
              </h1>

              <nav className="vx-pill-jumps" aria-label={t("jumpAria")}>
                {cinematographyServices.map((service, idx) => (
                  <a
                    key={service.id}
                    href={`#${service.id}`}
                    className="vx-pill-jump"
                  >
                    <span>0{idx + 1}</span>
                    {services[idx]?.title ?? service.title}
                  </a>
                ))}
              </nav>
            </div>

            <div className="vx-hero__side">
              <p className="vx-lede">{t("lede")}</p>
              <div className="vx-hero__actions">
                <VxButton href="/about#contact">{tCommon("nav.letsTalk")}</VxButton>
                <VxButton href="/film#work" variant="ghost">
                  {t("watch")}
                </VxButton>
              </div>
            </div>
          </div>
        </section>

        {/* ---------- 2. Camera & Field Telemetry Strip ---------- */}
        <div className="vx-wrap">
          <div className="vx-spec-strip">
            {specList.map((spec, idx) => (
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
            eyebrow={t("servicesHead.eyebrow")}
            id="services-title"
            title={t.rich("servicesHead.title", { em })}
            lede={t("servicesHead.lede")}
          />

          <div className="vx-service-list">
            {cinematographyServices.map((service, index) => {
              const loc = services[index];
              return (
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
                        alt={loc?.alt ?? service.alt}
                        fill
                        sizes="(max-width: 1080px) 100vw, 55vw"
                        data-parallax="6"
                      />
                    </div>

                    <div className="vx-service__body">
                      <span className="vx-service__no">
                        0{index + 1} / 0{cinematographyServices.length} ·{" "}
                        {t("eyebrow")}
                      </span>
                      <h3>{loc?.title ?? service.title}</h3>
                      <p className="vx-body">{loc?.lead ?? service.lead}</p>
                      <ul className="vx-check-list">
                        {(loc?.points ?? service.points).map((point) => (
                          <li key={point}>{point}</li>
                        ))}
                      </ul>
                      <div style={{ paddingTop: 8 }}>
                        <VxButton href="/about#contact" variant="ghost">
                          {t("servicesHead.plan")}
                        </VxButton>
                      </div>
                    </div>
                  </VxBezel>
                </article>
              );
            })}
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
            eyebrow={t("principlesHead.eyebrow")}
            id="principles-title"
            title={t.rich("principlesHead.title", { em })}
            lede={t("principlesHead.lede")}
          />

          <div className="vx-bento-3">
            {principles.map((principle, index) => (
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
            eyebrow={t("processHead.eyebrow")}
            id="cine-process-title"
            title={t.rich("processHead.title", { em })}
            lede={t("processHead.lede")}
          />

          <div className="vx-rail-wrap">
            <div className="vx-rail-line" aria-hidden="true">
              <span data-vx-rail />
            </div>

            <ol className="vx-stages">
              {stages.map((stage, index) => (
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
            <VxKicker no="04">{t("closing.kicker")}</VxKicker>
            <h2 id="cine-closing-title" className="vx-display" data-reveal>
              {t.rich("closing.title", { em })}
            </h2>
            <div className="vx-closing__cta" data-reveal>
              <VxButton href="/about#contact">{tCommon("nav.letsTalk")}</VxButton>
              <VxButton href="/film/post-production" variant="ghost">
                {t("closing.explore")}
              </VxButton>
            </div>
          </div>
        </section>
      </main>

      <VxFooter />
    </div>
  );
}
