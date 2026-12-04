import type { Metadata } from "next";
import Image from "next/image";
import { setRequestLocale, getTranslations } from "next-intl/server";
import { TransitionLink } from "@/components/navigation";
import { MxButton, MxFooter, MxHeader, MxReveal } from "@/components/mobile/chrome";
import { HeroScene } from "@/components/mobile/hero-scene";
import { Showcase } from "@/components/mobile/showcase";
import { content } from "@/content/portfolio";
import { mobileServices } from "@/content/mobile";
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
    title: t("mobileApps.title"),
    description: t("mobileApps.description"),
    alternates: buildAlternates("/mobile-apps", locale),
    openGraph: {
      title: t("mobileApps.ogTitle"),
      description: t("mobileApps.description"),
      images: ["/images/mobile/hero-phones.jpg"],
    },
  };
}

export default async function MobileAppsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const locale = await localeParams(params);
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "mobile" });
  const mobileProfile = {
    title: t("profile.title"),
    headline: t("profile.headline"),
    intro: t("profile.intro"),
  };
  const techStack = t.raw("techStack") as string[];
  const locServices = t.raw("services") as {
    title: string;
    short: string;
    detail: string;
  }[];
  const appCategories = t.raw("appCategories") as {
    title: string;
    detail: string;
  }[];
  const mobileProcess = t.raw("process") as {
    step: string;
    title: string;
    duration: string;
    detail: string;
    output: string;
  }[];
  const mobilePrinciples = t.raw("principles") as {
    title: string;
    detail: string;
  }[];
  const mobileFaqs = t.raw("faqs") as { q: string; a: string }[];
  const mergedServices = mobileServices.map((s, i) => ({
    ...s,
    title: locServices[i]?.title ?? s.title,
    short: locServices[i]?.short ?? s.short,
    detail: locServices[i]?.detail ?? s.detail,
  }));
  return (
    <div className="mx">
      <MxHeader />
      <main id="main-content" className="mx-page">
        {/* ---------- 1. Hero ---------- */}
        <section className="mx-hero" aria-labelledby="mx-hero-title">
          <div className="mx-aurora" aria-hidden="true">
            <div className="mx-blob mx-blob--1" />
            <div className="mx-blob mx-blob--2" />
            <div className="mx-blob mx-blob--3" />
            <div className="mx-grid-floor" />
            <div className="mx-aurora__vignette" />
          </div>

          <div className="mx-wrap">
            <div className="mx-hero__grid">
              <div className="mx-hero__copy">
                <p className="mx-eyebrow">
                  <span>{mobileProfile.title}</span>
                </p>
                <h1 id="mx-hero-title" className="mx-display">
                  {t("ui.overview.heroTitleLead")} <em>{t("ui.overview.heroTitleEm")}</em>
                </h1>
                <p className="mx-lede">{mobileProfile.intro}</p>
                <div className="mx-hero__cta">
                  <MxButton href="/contact">{t("ui.overview.ctaStart")}</MxButton>
                  <MxButton href="/mobile-apps/process" variant="ghost">
                    {t("ui.overview.ctaWork")}
                  </MxButton>
                </div>
                <p className="mx-hero__trust">
                  {t("ui.overview.heroTrust")}
                </p>
              </div>
              <HeroScene />
            </div>

            <a href="#mx-statement" className="mx-scroll-cue">
              <span aria-hidden="true" />
              {t("ui.overview.scrollCue")}
            </a>
          </div>
        </section>

        {/* ---------- 2. Tech Marquee ---------- */}
        <section className="mx-marquee" aria-label={t("ui.overview.marqueeAria")}>
          <div className="mx-marquee__row">
            {[0, 1].map((k) => (
              <ul key={k} aria-hidden={k === 1 ? true : undefined}>
                {techStack.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            ))}
          </div>
          <div className="mx-marquee__row is-rev" aria-hidden="true">
            {[0, 1].map((k) => (
              <ul key={k}>
                {[...techStack].reverse().map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            ))}
          </div>
        </section>

        {/* ---------- 3. Statement ---------- */}
        <section id="mx-statement" className="mx-statement mx-wrap">
          <p className="mx-kicker" data-reveal>
            <span>01</span> {t("ui.overview.craftKicker")}
          </p>
          <p className="mx-statement__text" data-reveal>
            {t("ui.overview.craftLead")} <em>{t("ui.overview.craftEm")}</em> {t("ui.overview.craftTail")}
          </p>
          <dl className="mx-facts" data-reveal>
            <div>
              <dt>{t("ui.overview.factPlatformsLabel")}</dt>
              <dd>{t("ui.overview.factPlatformsValue")}</dd>
            </div>
            <div>
              <dt>{t("ui.overview.factScopeLabel")}</dt>
              <dd>{t("ui.overview.factScopeValue")}</dd>
            </div>
            <div>
              <dt>{t("ui.overview.factOwnershipLabel")}</dt>
              <dd>{t("ui.overview.factOwnershipValue")}</dd>
            </div>
          </dl>
        </section>

        {/* ---------- 4. Services Bento ---------- */}
        <section className="mx-services mx-wrap" aria-labelledby="mx-services-title">
          <header className="mx-section-head mx-section-head--split">
            <div>
              <p className="mx-kicker" data-reveal>
                <span>02</span> {t("ui.overview.servicesKicker")}
              </p>
              <h2 id="mx-services-title" className="mx-h2" data-reveal>
                {t("ui.overview.servicesTitleLead")} <em>{t("ui.overview.servicesTitleEm")}</em>
              </h2>
            </div>
            <p className="mx-lede" data-reveal>
              {t("ui.overview.servicesLede")}
            </p>
          </header>

          <div className="mx-bento">
            {mergedServices.map((s, idx) => {
              const isLarge = idx < 2;
              const img =
                idx === 0
                  ? "/images/mobile/ios-device.jpg"
                  : "/images/mobile/android-device.jpg";
              const alt =
                idx === 0
                  ? t("ui.overview.iosDeviceAlt")
                  : t("ui.overview.androidDeviceAlt");

              return (
                <TransitionLink
                  key={s.id}
                  href={s.href}
                  className={`mx-bento__item ${isLarge ? "mx-bento__item--lg" : ""}`}
                  style={{ "--i": idx } as React.CSSProperties}
                  data-reveal
                >
                  <div className="mx-bezel">
                    <div className="mx-bezel__core mx-bento__card">
                      {isLarge ? (
                        <>
                          <div className="mx-bento__media">
                            <Image
                              src={img}
                              alt={alt}
                              fill
                              sizes="(max-width: 900px) 100vw, 28vw"
                            />
                          </div>
                          <div className="mx-bento__body">
                            <small>{s.short}</small>
                            <h3>{s.title}</h3>
                            <p>{s.detail}</p>
                            <span className="mx-bento__go">
                              {s.id === "ios"
                                ? t("ui.overview.exploreIos")
                                : t("ui.overview.exploreAndroid")}
                            </span>
                          </div>
                        </>
                      ) : (
                        <>
                          <div>
                            <small>{s.short}</small>
                            <h3 style={{ marginTop: 10, marginBottom: 12 }}>{s.title}</h3>
                            <p>{s.detail}</p>
                          </div>
                          <span className="mx-bento__go">{t("ui.overview.seeProcess")}</span>
                        </>
                      )}
                    </div>
                  </div>
                </TransitionLink>
              );
            })}
          </div>
        </section>

        {/* ---------- 5. Sticky Phone Showcase ---------- */}
        <section className="mx-showcase-sec mx-wrap" aria-labelledby="mx-showcase-title">
          <header className="mx-section-head mx-section-head--split">
            <div>
              <p className="mx-kicker" data-reveal>
                <span>03</span> {t("ui.overview.showcaseKicker")}
              </p>
              <h2 id="mx-showcase-title" className="mx-h2" data-reveal>
                {t("ui.overview.showcaseTitleLead")} <em>{t("ui.overview.showcaseTitleEm")}</em>
              </h2>
            </div>
            <p className="mx-lede" data-reveal>
              {t("ui.overview.showcaseLede")}
            </p>
          </header>
          <Showcase />
        </section>

        {/* ---------- 6. App Categories ---------- */}
        <section className="mx-cats mx-wrap" aria-labelledby="mx-cats-title">
          <header className="mx-section-head">
            <p className="mx-kicker" data-reveal>
              <span>04</span> {t("ui.overview.domainsKicker")}
            </p>
            <h2 id="mx-cats-title" className="mx-h2" data-reveal>
              {t("ui.overview.domainsTitleLead")} <em>{t("ui.overview.domainsTitleEm")}</em>
            </h2>
          </header>
          <div className="mx-cats__grid">
            {appCategories.map((c, i) => (
              <div
                key={c.title}
                className="mx-bezel"
                style={{ "--i": i % 4 } as React.CSSProperties}
                data-reveal
              >
                <div className="mx-bezel__core mx-cat-card">
                  <span className="mx-cat-card__dot" aria-hidden="true">
                    <svg viewBox="0 0 16 16" width="14" height="14">
                      <rect
                        x="3"
                        y="2"
                        width="10"
                        height="12"
                        rx="2.5"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.4"
                      />
                    </svg>
                  </span>
                  <h3>{c.title}</h3>
                  <p>{c.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ---------- 7. Design & Engineering Studio Band ---------- */}
        <section className="mx-band mx-wrap" aria-labelledby="mx-band-title">
          <header className="mx-section-head">
            <p className="mx-kicker" data-reveal>
              <span>05</span> {t("ui.overview.studioKicker")}
            </p>
            <h2 id="mx-band-title" className="mx-h2" data-reveal>
              {t("ui.overview.studioTitleLead")} <em>{t("ui.overview.studioTitleEm")}</em>
            </h2>
          </header>

          <div className="mx-band__grid">
            <div className="mx-bezel" data-reveal>
              <div className="mx-bezel__core mx-band__img">
                <Image
                  src="/images/mobile/design-workspace.jpg"
                  alt={t("ui.overview.designWorkspaceAlt")}
                  fill
                  sizes="(max-width: 900px) 100vw, 48vw"
                />
              </div>
            </div>
            <div className="mx-bezel" data-reveal>
              <div className="mx-bezel__core mx-band__img">
                <Image
                  src="/images/mobile/code-workspace.jpg"
                  alt={t("ui.overview.codeWorkspaceAlt")}
                  fill
                  sizes="(max-width: 900px) 100vw, 48vw"
                />
              </div>
            </div>
          </div>

          <div className="mx-band__foot" data-reveal>
            <p className="mx-lede">
              {t("ui.overview.studioLede")}
            </p>
            <MxButton href="/mobile-apps/process" variant="ghost">
              {t("ui.overview.exploreProcess")}
            </MxButton>
          </div>
        </section>

        {/* ---------- 8. Process Teaser ---------- */}
        <section className="mx-process-teaser mx-wrap" aria-labelledby="mx-teaser-title">
          <header className="mx-section-head mx-section-head--split">
            <div>
              <p className="mx-kicker" data-reveal>
                <span>06</span> {t("ui.overview.workflowKicker")}
              </p>
              <h2 id="mx-teaser-title" className="mx-h2" data-reveal>
                {t("ui.overview.workflowTitleLead")} <em>{t("ui.overview.workflowTitleEm")}</em>
              </h2>
            </div>
            <div data-reveal>
              <MxButton href="/mobile-apps/process" variant="ghost">
                {t("ui.overview.fullProcessCta")}
              </MxButton>
            </div>
          </header>

          <div className="mx-teaser-grid">
            {mobileProcess.slice(0, 5).map((step, i) => (
              <div
                key={step.step ?? step.title}
                className="mx-bezel"
                style={{ "--i": i } as React.CSSProperties}
                data-reveal
              >
                <div className="mx-bezel__core mx-teaser-card">
                  <small>
                    {step.step ?? `0${i + 1}`} · {step.duration}
                  </small>
                  <h3>{step.title}</h3>
                  <p>{step.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ---------- 9. Principles ---------- */}
        <section className="mx-principles mx-wrap" aria-labelledby="mx-prin-title">
          <header className="mx-section-head">
            <p className="mx-kicker" data-reveal>
              <span>07</span> {t("ui.overview.standardsKicker")}
            </p>
            <h2 id="mx-prin-title" className="mx-h2" data-reveal>
              {t("ui.overview.standardsTitleLead")} <em>{t("ui.overview.standardsTitleEm")}</em>
            </h2>
          </header>
          <div className="mx-principles__grid">
            {mobilePrinciples.map((p, i) => (
              <article
                key={p.title}
                className="mx-bezel"
                style={{ "--i": i % 3 } as React.CSSProperties}
                data-reveal
              >
                <div className="mx-bezel__core mx-info-card">
                  <span>0{i + 1}</span>
                  <h3>{p.title}</h3>
                  <p>{p.detail}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* ---------- 10. FAQ ---------- */}
        <section className="mx-faq mx-wrap" aria-labelledby="mx-faq-title">
          <header className="mx-section-head">
            <p className="mx-kicker" data-reveal>
              <span>08</span> {t("ui.overview.questionsKicker")}
            </p>
            <h2 id="mx-faq-title" className="mx-h2" data-reveal>
              {t("ui.overview.questionsTitleLead")} <em>{t("ui.overview.questionsTitleEm")}</em>
            </h2>
          </header>
          <div className="mx-faq__list">
            {mobileFaqs.map((item) => (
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

        {/* ---------- 11. Final CTA ---------- */}
        <section className="mx-closing" aria-labelledby="mx-close-title">
          <div className="mx-closing__media" aria-hidden="true">
            <Image src="/images/mobile/launch.jpg" alt="" fill sizes="100vw" />
          </div>
          <div className="mx-wrap mx-closing__inner">
            <p className="mx-kicker">
              <span>09</span> {t("ui.overview.closingKicker")}
            </p>
            <h2 id="mx-close-title" className="mx-display" data-reveal>
              {t("ui.overview.closingTitleLead")} <em>{t("ui.overview.closingTitleEm")}</em>
            </h2>
            <div className="mx-closing__cta" data-reveal>
              <MxButton href="/contact">{t("ui.overview.startProject")}</MxButton>
              <a className="mx-btn mx-btn--ghost" href={`mailto:${content.email}`}>
                <span>{content.email}</span>
                <i aria-hidden="true">
                  <svg viewBox="0 0 16 16" width="12" height="12">
                    <path
                      d="M4 12 12 4M5.5 4H12v6.5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.4"
                    />
                  </svg>
                </i>
              </a>
            </div>
          </div>
        </section>
      </main>
      <MxFooter />
      <MxReveal />
    </div>
  );
}
