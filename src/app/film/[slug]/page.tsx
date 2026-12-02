import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { TransitionLink } from "@/components/navigation";
import { CxButton, CxFooter, CxHeader, CxReveal } from "@/components/cinema/chrome";
import { CxPlayer, CxProjectCard } from "@/components/cinema/media";
import { cinemaSerif } from "@/components/cinema/fonts";
import {
  filmProjects,
  formatRuntime,
  getProject,
  posterUrl,
} from "@/content/film-work";

export function generateStaticParams() {
  return filmProjects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return { title: "Film not found" };
  return {
    title: `${project.title} — Film`,
    description: project.logline,
    alternates: { canonical: `/film/${project.slug}` },
    openGraph: {
      title: `${project.title} | Made by Imran`,
      description: project.logline,
      images: [posterUrl(project.video, project.posterAt, 1200)],
    },
  };
}

export default async function FilmProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const index = filmProjects.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();

  const project = filmProjects[index];
  const prev = filmProjects[(index - 1 + filmProjects.length) % filmProjects.length];
  const next = filmProjects[(index + 1) % filmProjects.length];
  const related = filmProjects
    .filter((p) => p.slug !== project.slug && p.category === project.category)
    .slice(0, 3);

  return (
    <div className={`cx ${cinemaSerif.variable}`}>
      <CxHeader />
      <main id="main-content" className="cx-page cx-project">
        {/* ---------- Header ---------- */}
        <section className="cx-project-head cx-wrap">
          <TransitionLink href="/film#work" className="cx-back">
            ← Back to all films
          </TransitionLink>
          <p className="cx-eyebrow">
            <span>{project.category}</span>
            {project.location}
          </p>
          <h1 className="cx-display">{project.title}</h1>
          <p className="cx-project-head__log">{project.logline}</p>

          <dl className="cx-spec-bar">
            <div>
              <dt>Client / Organisation</dt>
              <dd>{project.client}</dd>
            </div>
            <div>
              <dt>Role</dt>
              <dd>{project.role}</dd>
            </div>
            <div>
              <dt>Runtime</dt>
              <dd>{formatRuntime(project.duration)}</dd>
            </div>
            <div>
              <dt>Location</dt>
              <dd>{project.location}</dd>
            </div>
          </dl>
        </section>

        {/* ---------- Full-length video player ---------- */}
        <section className="cx-wrap cx-player-section" aria-label={`Watch ${project.title}`}>
          <CxPlayer project={project} />
        </section>

        {/* ---------- Story & craft breakdown ---------- */}
        <section className="cx-wrap cx-case">
          <div className="cx-case__main">
            <div className="cx-case__block" data-reveal>
              <p className="cx-kicker">
                <span>01</span> About the client &amp; context
              </p>
              <h2 className="cx-h2">
                Why this project <em>mattered</em>
              </h2>
              {project.aboutClient.map((para, i) => (
                <p key={i} className="cx-body">
                  {para}
                </p>
              ))}
            </div>

            <div className="cx-case__block" data-reveal>
              <p className="cx-kicker">
                <span>02</span> The brief
              </p>
              <h2 className="cx-h2">
                What needed to be <em>communicated</em>
              </h2>
              <p className="cx-body">{project.brief}</p>
            </div>

            <div className="cx-case__block" data-reveal>
              <p className="cx-kicker">
                <span>03</span> Production &amp; post-production approach
              </p>
              <h2 className="cx-h2">
                How it was <em>crafted</em>
              </h2>
              <ol className="cx-approach">
                {project.approach.map((step, i) => (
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
                <h3>Key highlights</h3>
                <ul className="cx-check-list">
                  {project.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>

                <h3>Deliverables</h3>
                <ul className="cx-tag-list">
                  {project.deliverables.map((d) => (
                    <li key={d}>{d}</li>
                  ))}
                </ul>

                <div className="cx-aside-cta">
                  <p>Planning a similar production for your organisation?</p>
                  <CxButton href="/about#contact">Let’s talk</CxButton>
                </div>
              </div>
            </div>
          </aside>
        </section>

        {/* ---------- Related projects ---------- */}
        {related.length > 0 && (
          <section className="cx-wrap cx-related" aria-labelledby="related-title">
            <header className="cx-section-head">
              <p className="cx-kicker" data-reveal>
                <span>04</span> More in {project.category}
              </p>
              <h2 id="related-title" className="cx-h2" data-reveal>
                Related <em>productions</em>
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
        <nav className="cx-wrap cx-pager" aria-label="More film projects">
          <TransitionLink href={`/film/${prev.slug}`} className="cx-pager__item">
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
              <small>← Previous film</small>
              <strong>{prev.title}</strong>
            </div>
          </TransitionLink>
          <TransitionLink
            href={`/film/${next.slug}`}
            className="cx-pager__item cx-pager__item--next"
          >
            <div>
              <small>Next film →</small>
              <strong>{next.title}</strong>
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
