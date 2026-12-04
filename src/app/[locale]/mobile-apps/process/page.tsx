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
  const nativeBullets = t.raw("ui.process.nativeBullets") as string[];
  const crossBullets = t.raw("ui.process.crossBullets") as string[];
  const ownBullets = t.raw("ui.process.ownBullets") as string[];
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
              <span>{t("ui.process.eyebrowLabel")}</span>
              {t("ui.process.eyebrowStack")}
            </p>
            <h1 id="proc-title" className="mx-display">
              {t("ui.process.heroTitleLead")} <em>{t("ui.process.heroTitleEm")}</em>
            </h1>
            <p className="mx-lede" style={{ marginTop: 22 }}>
              {t("ui.process.heroLede")}
            </p>
            <div className="mx-hero__cta">
              <MxButton href="/contact">{t("ui.process.ctaDiscovery")}</MxButton>
              <MxButton href="/mobile-apps" variant="ghost">
                {t("ui.process.ctaOverview")}
              </MxButton>
            </div>
          </div>
        </section>

        {/* ---------- Full 9-Step Timeline ---------- */}
        <section className="mx-timeline-sec mx-wrap" aria-labelledby="timeline-title">
          <header className="mx-section-head mx-section-head--split">
            <div>
              <p className="mx-kicker" data-reveal>
                <span>01</span> {t("ui.process.timelineKicker")}
              </p>
              <h2 id="timeline-title" className="mx-h2" data-reveal>
                {t("ui.process.timelineTitleLead")} <em>{t("ui.process.timelineTitleEm")}</em>
              </h2>
            </div>
            <p className="mx-lede" data-reveal>
              {t("ui.process.timelineLede")}
            </p>
          </header>

          <ol className="mx-timeline">
            {mobileProcess.map((s, i) => (
              <li key={s.step ?? s.title} className="mx-timeline__item" data-reveal>
                <div className="mx-bezel">
                  <div className="mx-bezel__core mx-timeline__card">
                    <div className="mx-timeline__meta">
                      <strong>{s.step ?? `0${i + 1}`}</strong>
                      <span>{s.duration}</span>
                    </div>
                    <div className="mx-timeline__body">
                      <h3>{s.title}</h3>
                      <p className="mx-body">{s.detail}</p>
                    </div>
                    <div className="mx-timeline__out">
                      <small>{t("ui.process.youGet")}</small>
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
              <span>02</span> {t("ui.process.compareKicker")}
            </p>
            <h2 id="compare-title" className="mx-h2" data-reveal>
              {t("ui.process.compareTitleLead")} <em>{t("ui.process.compareTitleEm")}</em>
            </h2>
          </header>

          <div className="mx-compare__grid">
            <article className="mx-bezel" data-reveal>
              <div className="mx-bezel__core mx-compare__card">
                <small>{t("ui.process.nativeTag")}</small>
                <h3>{t("ui.process.nativeTitle")}</h3>
                <p className="mx-body">
                  {t("ui.process.nativeBody")}
                </p>
                <ul className="mx-check-list">
                  {nativeBullets.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </article>

            <article className="mx-bezel" data-reveal>
              <div className="mx-bezel__core mx-compare__card">
                <small>{t("ui.process.crossTag")}</small>
                <h3>{t("ui.process.crossTitle")}</h3>
                <p className="mx-body">
                  {t("ui.process.crossBody")}
                </p>
                <ul className="mx-check-list">
                  {crossBullets.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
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
                <span>03</span> {t("ui.process.ownKicker")}
              </p>
              <h2 id="own-title" className="mx-h2" style={{ marginBottom: 18 }}>
                {t("ui.process.ownTitleLead")} <em>{t("ui.process.ownTitleEm")}</em>
              </h2>
              <p className="mx-body">
                {t("ui.process.ownBody")}
              </p>
              <ul className="mx-check-list">
                {ownBullets.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="mx-bezel" data-reveal>
              <div className="mx-bezel__core mx-band__img">
                <Image
                  src="/images/mobile/code-workspace.jpg"
                  alt={t("ui.process.codeWorkspaceAlt")}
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
              <span>04</span> {t("ui.process.faqKicker")}
            </p>
            <h2 id="proc-faq-title" className="mx-h2" data-reveal>
              {t("ui.process.faqTitleLead")} <em>{t("ui.process.faqTitleEm")}</em>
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
              <span>05</span> {t("ui.process.closingKicker")}
            </p>
            <h2 id="proc-close-title" className="mx-display" data-reveal>
              {t("ui.process.closingTitleLead")} <em>{t("ui.process.closingTitleEm")}</em>
            </h2>
            <div className="mx-closing__cta" data-reveal>
              <MxButton href="/contact">{t("ui.process.closingStartCta")}</MxButton>
              <MxButton href="/mobile-apps" variant="ghost">
                {t("ui.process.closingOverviewCta")}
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
