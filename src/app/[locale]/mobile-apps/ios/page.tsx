import type { Metadata } from "next";
import Image from "next/image";
import { setRequestLocale, getTranslations } from "next-intl/server";
import { MxButton, MxFooter, MxHeader, MxReveal } from "@/components/mobile/chrome";
import { Phone } from "@/components/mobile/phone";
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
    title: t("ios.title"),
    description: t("ios.description"),
    alternates: buildAlternates("/mobile-apps/ios", locale),
    openGraph: {
      title: t("ios.ogTitle"),
      description: t("ios.description"),
      images: ["/images/mobile/ios-device.jpg"],
    },
  };
}

export default async function IosPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const locale = await localeParams(params);
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "mobile" });
  const iosFeatures = t.raw("iosFeatures") as { title: string; detail: string }[];
  const whyCards = t.raw("ui.ios.whyCards") as { title: string; detail: string }[];
  return (
    <div className="mx">
      <MxHeader />
      <main id="main-content" className="mx-page">
        {/* ---------- Subpage Hero ---------- */}
        <section className="mx-subhero" aria-labelledby="ios-title">
          <div className="mx-aurora" aria-hidden="true">
            <div className="mx-blob mx-blob--1" />
            <div className="mx-blob mx-blob--2" />
            <div className="mx-aurora__vignette" />
          </div>

          <div className="mx-wrap">
            <div className="mx-subhero__grid">
              <div>
                <p className="mx-eyebrow">
                  <span>{t("ui.ios.eyebrowLabel")}</span>
                  {t("ui.ios.eyebrowStack")}
                </p>
                <h1 id="ios-title" className="mx-display">
                  {t("ui.ios.heroTitleLead")} <em>{t("ui.ios.heroTitleEm")}</em>
                </h1>
                <p className="mx-lede" style={{ marginTop: 22 }}>
                  {t("ui.ios.heroLede")}
                </p>
                <div className="mx-hero__cta">
                  <MxButton href="/contact">{t("ui.ios.ctaStart")}</MxButton>
                  <MxButton href="/mobile-apps/android" variant="ghost">
                    {t("ui.ios.ctaAndroid")}
                  </MxButton>
                </div>
              </div>

              <div className="mx-subhero__media">
                <Phone os="ios" screen="health" />
              </div>
            </div>
          </div>
        </section>

        {/* ---------- Features Grid ---------- */}
        <section className="mx-features mx-wrap" aria-labelledby="ios-feat-title">
          <header className="mx-section-head mx-section-head--split">
            <div>
              <p className="mx-kicker" data-reveal>
                <span>01</span> {t("ui.ios.capKicker")}
              </p>
              <h2 id="ios-feat-title" className="mx-h2" data-reveal>
                {t("ui.ios.capTitleLead")} <em>{t("ui.ios.capTitleEm")}</em>
              </h2>
            </div>
            <p className="mx-lede" data-reveal>
              {t("ui.ios.capLede")}
            </p>
          </header>

          <div className="mx-features__grid mx-features__grid--4">
            {iosFeatures.map((f, i) => (
              <article
                key={f.title}
                className="mx-bezel"
                style={{ "--i": i % 4 } as React.CSSProperties}
                data-reveal
              >
                <div className="mx-bezel__core mx-info-card">
                  <span>0{i + 1}</span>
                  <h3>{f.title}</h3>
                  <p>{f.detail}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* ---------- Why Native iOS ---------- */}
        <section className="mx-principles mx-wrap" aria-labelledby="why-ios-title">
          <header className="mx-section-head">
            <p className="mx-kicker" data-reveal>
              <span>02</span> {t("ui.ios.whyKicker")}
            </p>
            <h2 id="why-ios-title" className="mx-h2" data-reveal>
              {t("ui.ios.whyTitleLead")} <em>{t("ui.ios.whyTitleEm")}</em>
            </h2>
          </header>
          <div className="mx-principles__grid">
            {whyCards.map((card, i) => (
              <article key={card.title} className="mx-bezel" data-reveal>
                <div className="mx-bezel__core mx-info-card">
                  <span>0{i + 1}</span>
                  <h3>{card.title}</h3>
                  <p>{card.detail}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* ---------- Testing & TestFlight Band ---------- */}
        <section className="mx-band mx-wrap" aria-labelledby="ios-test-title">
          <div className="mx-band__grid" style={{ alignItems: "center" }}>
            <div className="mx-bezel" data-reveal>
              <div className="mx-bezel__core mx-band__img">
                <Image
                  src="/images/mobile/testing-devices.jpg"
                  alt={t("ui.ios.testingDevicesAlt")}
                  fill
                  sizes="(max-width: 900px) 100vw, 48vw"
                />
              </div>
            </div>
            <div data-reveal>
              <p className="mx-kicker">
                <span>03</span> {t("ui.ios.qaKicker")}
              </p>
              <h2 id="ios-test-title" className="mx-h2" style={{ marginBottom: 20 }}>
                {t("ui.ios.qaTitleLead")} <em>{t("ui.ios.qaTitleEm")}</em>
              </h2>
              <p className="mx-body">
                {t("ui.ios.qaBody1")}
              </p>
              <p className="mx-body">
                {t("ui.ios.qaBody2")}
              </p>
              <div className="mx-hero__cta">
                <MxButton href="/contact">{t("ui.ios.qaCta")}</MxButton>
                <MxButton href="/mobile-apps/process" variant="ghost">
                  {t("ui.ios.qaProcessCta")}
                </MxButton>
              </div>
            </div>
          </div>
        </section>

        {/* ---------- Closing ---------- */}
        <section className="mx-closing" aria-labelledby="ios-close-title">
          <div className="mx-closing__media" aria-hidden="true">
            <Image src="/images/mobile/ios-device.jpg" alt="" fill sizes="100vw" />
          </div>
          <div className="mx-wrap mx-closing__inner">
            <p className="mx-kicker">
              <span>04</span> {t("ui.ios.closingKicker")}
            </p>
            <h2 id="ios-close-title" className="mx-display" data-reveal>
              {t("ui.ios.closingTitleLead")} <em>{t("ui.ios.closingTitleEm")}</em>
            </h2>
            <div className="mx-closing__cta" data-reveal>
              <MxButton href="/contact">{t("ui.ios.closingStartCta")}</MxButton>
              <MxButton href="/mobile-apps/android" variant="ghost">
                {t("ui.ios.closingAndroidCta")}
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
