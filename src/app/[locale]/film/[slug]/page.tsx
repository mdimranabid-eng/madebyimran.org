import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { setRequestLocale, getTranslations } from "next-intl/server";
import { TransitionLink } from "@/components/navigation";
import {
  CxButton,
  CxFooter,
  CxHeader,
  CxReveal,
} from "@/components/cinema/chrome";
import { CxPlayer, CxProjectCard } from "@/components/cinema/media";
import { cinemaSerif } from "@/components/cinema/fonts";
import {
  filmProjects,
  formatRuntime,
  getProject,
  posterUrl,
} from "@/content/film-work";
import { categoryKeys } from "@/lib/film-i18n";
import { routing } from "@/i18n/routing";
import { localeParams } from "@/i18n/locale-param";
import { buildAlternates } from "@/i18n/seo";

const em = (chunks: React.ReactNode) => <em>{chunks}</em>;

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    filmProjects.map(({ slug }) => ({ locale, slug })),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const locale = await localeParams(params);
  const project = getProject(slug);
  if (!project) return { title: "Film not found" };
  const tProj = await getTranslations({ locale, namespace: "filmProjects.projects" });
  const title = tProj(`${project.slug}.title`);
  const logline = tProj(`${project.slug}.logline`);
  return {
    title: `${title} — Film`,
    description: logline,
    alternates: buildAlternates(`/film/${project.slug}`, locale),
    openGraph: {
      title: `${title} | Made by Imran`,
      description: logline,
      images: [posterUrl(project.video, project.posterAt, 1200)],
    },
  };
}

export default async function FilmProjectPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { slug } = await params;
  const locale = await localeParams(params);
  setRequestLocale(locale);

  const index = filmProjects.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();

  const t = await getTranslations({ locale, namespace: "film.project" });
  const tWork = await getTranslations({ locale, namespace: "film.workIndex" });
  const tProj = await getTranslations({ locale, namespace: "filmProjects.projects" });

  const project = filmProjects[index];
  const prev =
    filmProjects[(index - 1 + filmProjects.length) % filmProjects.length];
  const next = filmProjects[(index + 1) % filmProjects.length];
  const related = filmProjects
    .filter((p) => p.slug !== project.slug && p.category === project.category)
    .slice(0, 3);

  const locTitle = tProj(`${project.slug}.title`);
  const locClient = tProj(`${project.slug}.client`);
  const locLocation = tProj(`${project.slug}.location`);
  const locRole = tProj(`${project.slug}.role`);
  const locLogline = tProj(`${project.slug}.logline`);
  const locAbout = tProj.raw(`${project.slug}.about`) as string[];
  const locBrief = tProj(`${project.slug}.brief`);
  const locApproach = tProj.raw(`${project.slug}.approach`) as string[];
  const locHighlights = tProj.raw(`${project.slug}.highlights`) as string[];
  const locDeliverables = tProj.raw(`${project.slug}.deliverables`) as string[];
  const locCategory = tWork(`categories.${categoryKeys[project.category]}`);

  return (
    <div className={`cx ${cinemaSerif.variable}`}>
      <CxHeader />
      <main id="main-content" className="cx-page cx-project">
        {/* ---------- Header ---------- */}
        <section className="cx-project-head cx-wrap">
          <TransitionLink href="/film#work" className="cx-back">
            {t("back")}
          </TransitionLink>
          <p className="cx-eyebrow">
            <span>{locCategory}</span>
            {locLocation}
          </p>
          <h1 className="cx-display">{locTitle}</h1>
          <p className="cx-project-head__log">{locLogline}</p>

          <dl className="cx-spec-bar">
            <div>
              <dt>{t("client")}</dt>
              <dd>{locClient}</dd>
            </div>
            <div>
              <dt>{t("role")}</dt>
              <dd>{locRole}</dd>
            </div>
            <div>
              <dt>{t("runtime")}</dt>
              <dd>{formatRuntime(project.duration)}</dd>
            </div>
            <div>
              <dt>{t("location")}</dt>
              <dd>{locLocation}</dd>
            </div>
          </dl>
        </section>

        {/* ---------- Full-length video player ---------- */}
        <section
          className="cx-wrap cx-player-section"
          aria-label={t("watch", { title: locTitle })}
        >
          <CxPlayer project={project} />
        </section>

        {/* ---------- Story & craft breakdown ---------- */}
        <section className="cx-wrap cx-case">
          <div className="cx-case__main">
            <div className="cx-case__block" data-reveal>
              <p className="cx-kicker">
                <span>01</span> {t("sections.about")}
              </p>
              <h2 className="cx-h2">{t.rich("headings.about", { em })}</h2>
              {locAbout.map((para, i) => (
                <p key={i} className="cx-body">
                  {para}
                </p>
              ))}
            </div>

            <div className="cx-case__block" data-reveal>
              <p className="cx-kicker">
                <span>02</span> {t("sections.brief")}
              </p>
              <h2 className="cx-h2">{t.rich("headings.brief", { em })}</h2>
              <p className="cx-body">{locBrief}</p>
            </div>

            <div className="cx-case__block" data-reveal>
              <p className="cx-kicker">
                <span>03</span> {t("sections.approach")}
              </p>
              <h2 className="cx-h2">{t.rich("headings.approach", { em })}</h2>
              <ol className="cx-approach">
                {locApproach.map((step, i) => (
                  <li key={i}>
                    <span>0{i + 1}</span>
                    <p>{step}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <aside className="cx-case__aside" data-reveal>
            <div className="cx-bezel">
              <div className="cx-bezel__core cx-aside-card">
                <h3>{t("highlights")}</h3>
                <ul className="cx-check-list">
                  {locHighlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>

                <h3>{t("deliverables")}</h3>
                <ul className="cx-tag-list">
                  {locDeliverables.map((d) => (
                    <li key={d}>{d}</li>
                  ))}
                </ul>

                <div className="cx-aside-cta">
                  <p>{t("asideCta")}</p>
                  <CxButton href="/about#contact">{t("asideButton")}</CxButton>
                </div>
              </div>
            </div>
          </aside>
        </section>

        {/* ---------- Related projects ---------- */}
        {related.length > 0 && (
          <section
            className="cx-wrap cx-related"
            aria-labelledby="related-title"
          >
            <header className="cx-section-head">
              <p className="cx-kicker" data-reveal>
                <span>04</span> {t("sections.related", { category: locCategory })}
              </p>
              <h2 id="related-title" className="cx-h2" data-reveal>
                {t.rich("headings.related", { em })}
              </h2>
            </header>
            <div className="cx-grid">
              {related.map((p, i) => (
                <CxProjectCard key={p.slug} project={p} index={i} />
              ))}
            </div>
          </section>
        )}

        {/* ---------- Prev / Next ---------- */}
        <nav className="cx-wrap cx-pager" aria-label={t("pagerAria")}>
          <TransitionLink
            href={`/film/${prev.slug}`}
            className="cx-pager__item"
          >
            <span className="cx-pager__thumb">
              <Image
                src={posterUrl(prev.video, prev.posterAt, 640)}
                alt=""
                fill
                unoptimized
                sizes="160px"
              />
            </span>
            <div>
              <small>{t("previous")}</small>
              <strong>{tProj(`${prev.slug}.title`)}</strong>
            </div>
          </TransitionLink>
          <TransitionLink
            href={`/film/${next.slug}`}
            className="cx-pager__item cx-pager__item--next"
          >
            <div>
              <small>{t("next")}</small>
              <strong>{tProj(`${next.slug}.title`)}</strong>
            </div>
            <span className="cx-pager__thumb">
              <Image
                src={posterUrl(next.video, next.posterAt, 640)}
                alt=""
                fill
                unoptimized
                sizes="160px"
              />
            </span>
          </TransitionLink>
        </nav>
      </main>
      <CxFooter />
      <CxReveal />
    </div>
  );
}
