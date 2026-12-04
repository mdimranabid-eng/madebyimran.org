import type { Metadata } from "next";
import Image from "next/image";
import { setRequestLocale, getTranslations } from "next-intl/server";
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
  filmProjects,
  getProject,
  posterUrl,
} from "@/content/film-work";
import { localeParams } from "@/i18n/locale-param";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const locale = await localeParams(params);
  const t = await getTranslations({ locale, namespace: "meta" });
  return {
    title: t("film.title"),
    description: t("film.description"),
    alternates: { canonical: "/film" },
    openGraph: {
      title: t("film.ogTitle"),
      description: t("film.description"),
      images: [
        posterUrl("v1795714286/KFUPM_SALMA_Educational_Video_KFUPM_Edition_1", 6, 1200),
      ],
    },
  };
}

export default async function FilmPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const locale = await localeParams(params);
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "film.landing" });
  const tChrome = await getTranslations({ locale, namespace: "film.chrome" });
  const featured = featuredSlugs.map((slug) => getProject(slug)!);
  const backdrop = getProject("thadiq-salma-cinematic")!;
  const facts = t.raw("facts") as { title: string; detail: string }[];
  const stages = t.raw("process.stages") as { title: string; detail: string }[];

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
                <span>{t("eyebrowName")}</span>
                {t("eyebrowRoles")}
              </p>
              <h1 id="film-title" className="vx-display" data-entry-heading>
                {t.rich("title", {
                  em: (chunks: React.ReactNode) => <em>{chunks}</em>,
                })}
              </h1>
            </div>

            <div className="vx-hero__side">
              <p className="vx-lede">{t("profileIntro")}</p>
              <div className="vx-hero__actions">
                <VxButton href="/film#work">{t("watch")}</VxButton>
                <VxButton href="/about#contact" variant="ghost">
                  {tChrome("letsTalk")}
                </VxButton>
              </div>
              <div className="vx-hero__metrics">
                <div>
                  <strong>{filmProjects.length}</strong>
                  <small>{t("metrics.productions")}</small>
                </div>
                <div>
                  <strong>0{clientNames.length}</strong>
                  <small>{t("metrics.organisations")}</small>
                </div>
                <div>
                  <strong>02</strong>
                  <small>{t("metrics.geoparks")}</small>
                </div>
                <div>
                  <strong>EN / AR</strong>
                  <small>{t("metrics.delivery")}</small>
                </div>
              </div>
            </div>
          </div>
        </VxHeroStage>

        {/* ---------- 2. Client & Institution Marquee ---------- */}
        <VxMarquee
          items={clientNames}
          label={t("marquee")}
        />

        {/* ---------- 3. Practice Manifesto & Fact Tiles ---------- */}
        <section
          id="practice"
          className="vx-section vx-wrap"
          aria-labelledby="practice-title"
        >
          <p id="practice-title" className="vx-statement" data-reveal>
            <small>{t("statement.kicker")}</small>
            {t.rich("statement.text", {
              em: (chunks: React.ReactNode) => <em>{chunks}</em>,
            })}
          </p>

          <dl className="vx-fact-rail">
            {facts.map((fact, index) => (
              <VxBezel
                key={fact.title}
                coreClassName="vx-fact-tile"
                data-reveal
                style={{ "--i": index } as React.CSSProperties}
              >
                <dt>{fact.title}</dt>
                <dd>{index === 0 ? filmProjects.length : index === 1 ? `0${clientNames.length}` : index === 2 ? "4K UHD" : "1 : 1"}</dd>
                <p>{fact.detail}</p>
              </VxBezel>
            ))}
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
            eyebrow={t("featured.eyebrow")}
            id="featured-title"
            title={t.rich("featured.title", {
              em: (chunks: React.ReactNode) => <em>{chunks}</em>,
            })}
            lede={t("featured.lede")}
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
            eyebrow={t("archive.eyebrow")}
            id="work-title"
            title={t.rich("archive.title", {
              em: (chunks: React.ReactNode) => <em>{chunks}</em>,
            })}
            lede={t("archive.lede")}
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
            eyebrow={t("disciplines.eyebrow")}
            id="disciplines-title"
            title={t.rich("disciplines.title", {
              em: (chunks: React.ReactNode) => <em>{chunks}</em>,
            })}
            lede={t("disciplines.lede")}
          />

          <div className="vx-disciplines">
            <VxBezel data-reveal style={{ "--i": 0 } as React.CSSProperties}>
              <TransitionLink
                href="/film/cinematography"
                className="vx-discipline"
              >
                <Image
                  src="/images/film/cine-industrial.jpg"
                  alt={t("disciplines.production.alt")}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                <div className="vx-discipline__body">
                  <small>{t("disciplines.production.tag")}</small>
                  <strong>{t("disciplines.production.title")}</strong>
                  <p>{t("disciplines.production.copy")}</p>
                  <i>{t("disciplines.production.cta")}</i>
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
                  alt={t("disciplines.post.alt")}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                <div className="vx-discipline__body">
                  <small>{t("disciplines.post.tag")}</small>
                  <strong>{t("disciplines.post.title")}</strong>
                  <p>{t("disciplines.post.copy")}</p>
                  <i>{t("disciplines.post.cta")}</i>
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
            eyebrow={t("process.eyebrow")}
            id="process-title"
            title={t.rich("process.title", {
              em: (chunks: React.ReactNode) => <em>{chunks}</em>,
            })}
            lede={t("process.lede")}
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
            <VxKicker no="06">{t("closing.kicker")}</VxKicker>
            <h2 id="film-closing-title" className="vx-display" data-reveal>
              {t.rich("closing.title", {
                em: (chunks: React.ReactNode) => <em>{chunks}</em>,
              })}
            </h2>
            <div className="vx-closing__cta" data-reveal>
              <VxButton href="/about#contact">{tChrome("letsTalk")}</VxButton>
              <VxButton href="/film/post-production#workflow" variant="ghost">
                {t("closing.seeWorkflow")}
              </VxButton>
            </div>
          </div>
        </section>
      </main>

      <VxFooter />
    </div>
  );
}
