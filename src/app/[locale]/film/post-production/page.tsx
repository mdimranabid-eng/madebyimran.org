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
import { editingCapabilities, editingProcess } from "@/content/film-work";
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
    title: t("postProduction.title"),
    description: t("postProduction.description"),
    alternates: buildAlternates("/film/post-production", locale),
    openGraph: {
      title: t("postProduction.ogTitle"),
      description: t("postProduction.description"),
      images: ["/images/film/edit-suite.jpg"],
    },
  };
}

export default async function PostProductionPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const locale = await localeParams(params);
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "film.post" });
  const tCommon = await getTranslations({ locale, namespace: "common" });

  const jumps = t.raw("jumps") as string[];
  const pillars = t.raw("pillars") as {
    title: string;
    detail: string;
    alt: string;
  }[];
  const workflow = t.raw("workflow") as {
    title: string;
    detail: string;
    outcome: string;
  }[];
  const formats = t.raw("deliverables.formats") as string[];

  return (
    <div className={`vx ${cinemaSerif.variable}`}>
      <VxHeader />
      <VxMotion />

      <main id="main-content" className="vx-page">
        {/* ---------- 1. Edit Suite Hero + Animated NLE Timeline ---------- */}
        <section className="vx-subhero" aria-labelledby="post-title">
          <div className="vx-subhero__bg" aria-hidden="true">
            <Image
              src="/images/film/edit-suite.jpg"
              alt=""
              fill
              priority
              sizes="100vw"
              data-parallax="8"
            />
          </div>

          <div className="vx-wrap vx-subhero__inner">
            <div>
              <p className="vx-eyebrow">
                <span>{t("eyebrow")}</span>
                {t("roles")}
              </p>
              <h1 id="post-title" className="vx-display" data-entry-heading>
                {t.rich("heading", { em })}
              </h1>
              <p className="vx-lede" style={{ marginTop: 20 }}>
                {t("lede")}
              </p>

              <div className="vx-hero__actions" style={{ marginTop: 24 }}>
                <VxButton href="/about#contact">{tCommon("nav.letsTalk")}</VxButton>
                <VxButton href="/film#work" variant="ghost">
                  {t("watch")}
                </VxButton>
              </div>

              <nav className="vx-pill-jumps" aria-label={t("sectionsAria")}>
                <a href="#pillars" className="vx-pill-jump">
                  <span>01</span> {jumps[0]}
                </a>
                <a href="#workflow" className="vx-pill-jump">
                  <span>02</span> {jumps[1]}
                </a>
                <a href="#deliverables" className="vx-pill-jump">
                  <span>03</span> {jumps[2]}
                </a>
              </nav>
            </div>

            {/* Live Multi-Track NLE Finishing Console */}
            <VxBezel coreClassName="vx-nle">
              <div className="vx-nle__head">
                <span>{t("timeline.head1")}</span>
                <span>{t("timeline.head2")}</span>
              </div>

              <div className="vx-nle__tracks" aria-hidden="true">
                <span className="vx-nle__playhead" />

                <div className="vx-nle__row">
                  <small>V3 GFX</small>
                  <div className="vx-nle__clips">
                    <i style={{ width: "26%", background: "rgba(235,109,61,0.55)" }} />
                    <i style={{ width: "18%", background: "transparent" }} />
                    <i style={{ width: "38%", background: "rgba(235,109,61,0.45)" }} />
                  </div>
                </div>

                <div className="vx-nle__row">
                  <small>V2 LUT</small>
                  <div className="vx-nle__clips">
                    <i style={{ width: "92%", background: "rgba(223,194,152,0.38)" }} />
                  </div>
                </div>

                <div className="vx-nle__row">
                  <small>V1 CUT</small>
                  <div className="vx-nle__clips">
                    <i style={{ width: "22%", background: "rgba(223,194,152,0.72)" }} />
                    <i style={{ width: "31%", background: "rgba(223,194,152,0.56)" }} />
                    <i style={{ width: "19%", background: "rgba(223,194,152,0.72)" }} />
                    <i style={{ width: "24%", background: "rgba(223,194,152,0.6)" }} />
                  </div>
                </div>

                <div className="vx-nle__row">
                  <small>A1 VOX</small>
                  <div className="vx-nle__clips">
                    <i style={{ width: "44%", background: "rgba(91,214,149,0.5)" }} />
                    <i style={{ width: "10%", background: "transparent" }} />
                    <i style={{ width: "42%", background: "rgba(91,214,149,0.5)" }} />
                  </div>
                </div>

                <div className="vx-nle__row">
                  <small>A2 MIX</small>
                  <div className="vx-nle__clips">
                    <i style={{ width: "96%", background: "rgba(91,214,149,0.28)" }} />
                  </div>
                </div>
              </div>

              <div className="vx-nle__head">
                <span>{t("timeline.subtitles")}</span>
                <span>{t("timeline.formats")}</span>
              </div>
            </VxBezel>
          </div>
        </section>

        {/* ---------- 2. Three Finishing Pillars (#pillars) ---------- */}
        <section
          id="pillars"
          className="vx-section vx-wrap"
          aria-labelledby="pillars-title"
        >
          <VxSectionHead
            no="01"
            eyebrow={t("pillarsHead.eyebrow")}
            id="pillars-title"
            title={t.rich("pillarsHead.title", { em })}
            lede={t("pillarsHead.lede")}
          />

          <div className="vx-pillars">
            {editingCapabilities.map((capability, index) => {
              const loc = pillars[index];
              return (
                <VxBezel
                  key={capability.title}
                  data-reveal
                  style={{ "--i": index } as React.CSSProperties}
                >
                  <div className="vx-pillar__img">
                    <Image
                      src={capability.image}
                      alt={loc?.alt ?? capability.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                  </div>
                  <div className="vx-pillar__body">
                    <span>
                      0{index + 1} · {t("pillarsHead.suite")}
                    </span>
                    <h3>{loc?.title ?? capability.title}</h3>
                    <p>{loc?.detail ?? capability.detail}</p>
                  </div>
                </VxBezel>
              );
            })}
          </div>
        </section>

        {/* ---------- 3. Ten-Stage Post-Production Workflow (#workflow) ---------- */}
        <section
          id="workflow"
          className="vx-section vx-section--line vx-wrap"
          aria-labelledby="workflow-title"
        >
          <VxSectionHead
            no="02"
            eyebrow={t("workflowHead.eyebrow")}
            id="workflow-title"
            title={t.rich("workflowHead.title", { em })}
            lede={t("workflowHead.lede")}
          />

          <div className="vx-rail-wrap">
            <div className="vx-rail-line" aria-hidden="true">
              <span data-vx-rail />
            </div>

            <ol className="vx-timeline">
              {editingProcess.map((item, index) => {
                const loc = workflow[index];
                return (
                  <li
                    key={item.step}
                    data-reveal
                    style={{ "--i": index % 3 } as React.CSSProperties}
                  >
                    <VxBezel coreClassName="vx-step-shell">
                      <div className="vx-step__num">{item.step}</div>
                      <div className="vx-step__content">
                        <h3>{loc?.title ?? item.title}</h3>
                        <p>{loc?.detail ?? item.detail}</p>
                      </div>
                      <div className="vx-step__outcome">
                        <small>{t("workflowHead.outcome")}</small>
                        <p>{loc?.outcome ?? item.outcome}</p>
                      </div>
                    </VxBezel>
                  </li>
                );
              })}
            </ol>
          </div>
        </section>

        {/* ---------- 4. Multi-Screen Mastering & Deliverables (#deliverables) ---------- */}
        <section
          id="deliverables"
          className="vx-section vx-section--line vx-wrap"
          aria-labelledby="deliverables-title"
        >
          <VxBezel coreClassName="vx-deliverables-shell" data-reveal>
            <div>
              <VxKicker no="03">{t("deliverables.eyebrow")}</VxKicker>
              <h2 id="deliverables-title" className="vx-h2">
                {t.rich("deliverables.title", { em })}
              </h2>
              <p className="vx-body" style={{ marginTop: 18 }}>
                {t("deliverables.copy")}
              </p>

              <div
                className="vx-ratios"
                aria-label={t("deliverables.ratiosAria")}
              >
                <div className="vx-ratio vx-ratio--16x9">16:9</div>
                <div className="vx-ratio vx-ratio--4x5">4:5</div>
                <div className="vx-ratio vx-ratio--9x16">9:16</div>
                <div className="vx-ratio vx-ratio--1x1">1:1</div>
              </div>
            </div>

            <ul className="vx-check-list">
              {formats.map((format) => (
                <li key={format}>{format}</li>
              ))}
            </ul>
          </VxBezel>
        </section>

        {/* ---------- 5. Closing Stage ---------- */}
        <section className="vx-closing" aria-labelledby="post-closing-title">
          <div className="vx-closing__media" aria-hidden="true">
            <Image
              src="/images/film/edit-color.jpg"
              alt=""
              fill
              sizes="100vw"
              data-parallax="10"
            />
          </div>

          <div className="vx-wrap vx-closing__inner">
            <VxKicker no="04">{t("closing.kicker")}</VxKicker>
            <h2 id="post-closing-title" className="vx-display" data-reveal>
              {t.rich("closing.title", { em })}
            </h2>
            <div className="vx-closing__cta" data-reveal>
              <VxButton href="/about#contact">{tCommon("nav.letsTalk")}</VxButton>
              <VxButton href="/film/cinematography" variant="ghost">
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
