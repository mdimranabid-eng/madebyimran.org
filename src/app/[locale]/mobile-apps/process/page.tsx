import type { Metadata } from "next";
import Image from "next/image";
import { setRequestLocale, getTranslations } from "next-intl/server";
import { MxButton, MxFooter, MxHeader, MxReveal } from "@/components/mobile/chrome";
import { localeParams } from "@/i18n/locale-param";
import { buildAlternates } from "@/i18n/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const locale = await localeParams(params);
  const t = await getTranslations({ locale, namespace: "meta" });
  return {
    title: t("process.title"),
    description: t("process.description"),
    alternates: buildAlternates("/mobile-apps/process", locale),
    openGraph: {
      title: t("process.ogTitle"),
      description: t("process.description"),
      images: ["/images/mobile/design-workspace.jpg"],
    },
  };
}

export default async function MobileProcessPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const locale = await localeParams(params);
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "mobile" });
  const mobileProcess = t.raw("process") as {
    step: string;
    title: string;
    duration: string;
    detail: string;
    output: string;
  }[];
  const mobileFaqs = t.raw("faqs") as { q: string; a: string }[];
  return (
    <div className="mx">
      <MxHeader />
      <main id="main-content" className="mx-page">
        {/* ---------- Subpage Hero ---------- */}
        <section className="mx-subhero" aria-labelledby="proc-title">
          <div className="mx-subhero__bg" aria-hidden="true">
            <Image
              src="/images/mobile/design-workspace.jpg"
              alt=""
              fill
              priority
              sizes="100vw"
            />
          </div>
          <div className="mx-wrap" style={{ position: "relative", zIndex: 2 }}>
            <p className="mx-eyebrow">
              <span>Workflow</span>
              Design · Sprints · Launch
            </p>
            <h1 id="proc-title" className="mx-display">
              A clear path from <em>idea to App Store.</em>
            </h1>
            <p className="mx-lede" style={{ marginTop: 22 }}>
              No black-box agencies or surprise invoices. You see wireframes early, test
              fresh builds on your own phone every week and retain full ownership of every
              asset.
            </p>
            <div className="mx-hero__cta">
              <MxButton href="/contact">Start with a discovery call</MxButton>
              <MxButton href="/mobile-apps" variant="ghost">
                Back to overview
              </MxButton>
            </div>
          </div>
        </section>

        {/* ---------- Full 9-Step Timeline ---------- */}
        <section className="mx-timeline-sec mx-wrap" aria-labelledby="timeline-title">
          <header className="mx-section-head mx-section-head--split">
            <div>
              <p className="mx-kicker" data-reveal>
                <span>01</span> Step by step
              </p>
              <h2 id="timeline-title" className="mx-h2" data-reveal>
                Nine stages to <em>a confident launch</em>
              </h2>
            </div>
            <p className="mx-lede" data-reveal>
              Every project moves through clear milestones with tangible deliverables at each
              step.
            </p>
          </header>

          <ol className="mx-timeline">
            {mobileProcess.map((s) => (
              <li key={s.step} className="mx-timeline__item" data-reveal>
                <div className="mx-bezel">
                  <div className="mx-bezel__core mx-timeline__card">
                    <div className="mx-timeline__meta">
                      <strong>{s.step}</strong>
                      <span>{s.duration}</span>
                    </div>
                    <div className="mx-timeline__body">
                      <h3>{s.title}</h3>
                      <p className="mx-body">{s.detail}</p>
                    </div>
                    <div className="mx-timeline__out">
                      <small>You get</small>
                      <p>{s.output}</p>
                    </div>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* ---------- Native vs Cross-Platform ---------- */}
        <section className="mx-compare mx-wrap" aria-labelledby="compare-title">
          <header className="mx-section-head">
            <p className="mx-kicker" data-reveal>
              <span>02</span> Architecture choice
            </p>
            <h2 id="compare-title" className="mx-h2" data-reveal>
              Native vs <em>cross-platform</em>
            </h2>
          </header>

          <div className="mx-compare__grid">
            <article className="mx-bezel" data-reveal>
              <div className="mx-bezel__core mx-compare__card">
                <small>Swift + Kotlin</small>
                <h3>Native iOS &amp; Android</h3>
                <p className="mx-body">
                  Separate dedicated apps written in Swift/SwiftUI and Kotlin/Jetpack Compose.
                  Ideal when peak performance, platform nuances or hardware integrations lead.
                </p>
                <ul className="mx-check-list">
                  <li>Fastest startup and maximum frame-rate fluidity</li>
                  <li>Immediate access to newest Apple and Google APIs</li>
                  <li>Strict platform conventions for gestures and accessibility</li>
                </ul>
              </div>
            </article>

            <article className="mx-bezel" data-reveal>
              <div className="mx-bezel__core mx-compare__card">
                <small>Flutter + React Native</small>
                <h3>Cross-platform</h3>
                <p className="mx-body">
                  One shared codebase delivering both iOS and Android apps — ideal when speed
                  to launch, shared business logic and budget efficiency are top priorities.
                </p>
                <ul className="mx-check-list">
                  <li>Single feature pipeline for both stores simultaneously</li>
                  <li>Lower initial build and ongoing maintenance cost</li>
                  <li>Native platform modules bridged wherever hardware calls for it</li>
                </ul>
              </div>
            </article>
          </div>
        </section>

        {/* ---------- What You Own + Code Band ---------- */}
        <section className="mx-band mx-wrap" aria-labelledby="own-title">
          <div className="mx-band__grid" style={{ alignItems: "center" }}>
            <div data-reveal>
              <p className="mx-kicker">
                <span>03</span> Full ownership
              </p>
              <h2 id="own-title" className="mx-h2" style={{ marginBottom: 18 }}>
                Everything stays <em>yours</em>
              </h2>
              <p className="mx-body">
                There is zero vendor lock-in. From day one, repositories and developer
                accounts sit under your name.
              </p>
              <ul className="mx-check-list">
                <li>Complete Git source code repositories</li>
                <li>Figma design files and reusable component system</li>
                <li>App Store Connect &amp; Google Play Console ownership</li>
                <li>Architecture &amp; handover documentation</li>
              </ul>
            </div>

            <div className="mx-bezel" data-reveal>
              <div className="mx-bezel__core mx-band__img">
                <Image
                  src="/images/mobile/code-workspace.jpg"
                  alt="Developer workstation showing mobile source code and live simulator"
                  fill
                  sizes="(max-width: 900px) 100vw, 48vw"
                />
              </div>
            </div>
          </div>
        </section>

        {/* ---------- Process FAQs ---------- */}
        <section className="mx-faq mx-wrap" aria-labelledby="proc-faq-title">
          <header className="mx-section-head">
            <p className="mx-kicker" data-reveal>
              <span>04</span> Questions
            </p>
            <h2 id="proc-faq-title" className="mx-h2" data-reveal>
              Before we <em>begin</em>
            </h2>
          </header>
          <div className="mx-faq__list">
            {mobileFaqs.slice(0, 3).map((item) => (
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

        {/* ---------- Closing ---------- */}
        <section className="mx-closing" aria-labelledby="proc-close-title">
          <div className="mx-closing__media" aria-hidden="true">
            <Image src="/images/mobile/launch.jpg" alt="" fill sizes="100vw" />
          </div>
          <div className="mx-wrap mx-closing__inner">
            <p className="mx-kicker">
              <span>05</span> Let’s begin
            </p>
            <h2 id="proc-close-title" className="mx-display" data-reveal>
              Book your <em>discovery call.</em>
            </h2>
            <div className="mx-closing__cta" data-reveal>
              <MxButton href="/contact">Start a project</MxButton>
              <MxButton href="/mobile-apps" variant="ghost">
                Mobile overview
              </MxButton>
            </div>
          </div>
        </section>
      </main>
      <MxFooter />
      <MxReveal />
    </div>
  );
}
