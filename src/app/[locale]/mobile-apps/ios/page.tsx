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
                  <span>iOS development</span>
                  Swift · SwiftUI · UIKit
                </p>
                <h1 id="ios-title" className="mx-display">
                  iPhone &amp; iPad apps, <em>built natively.</em>
                </h1>
                <p className="mx-lede" style={{ marginTop: 22 }}>
                  Apps that feel unmistakably at home on iOS — built with Swift and
                  SwiftUI, shaped around Apple Human Interface Guidelines and tuned down to
                  gesture physics, haptics and App Store review polish.
                </p>
                <div className="mx-hero__cta">
                  <MxButton href="/contact">Start an iOS app</MxButton>
                  <MxButton href="/mobile-apps/android" variant="ghost">
                    See Android work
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
                <span>01</span> Capabilities
              </p>
              <h2 id="ios-feat-title" className="mx-h2" data-reveal>
                Native Apple <em>frameworks</em>
              </h2>
            </div>
            <p className="mx-lede" data-reveal>
              Direct access to Apple’s platform features without wrapper overhead — so
              authentication, payments, widgets and animations feel crisp.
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
              <span>02</span> Why native iOS
            </p>
            <h2 id="why-ios-title" className="mx-h2" data-reveal>
              Built for the <em>ecosystem</em>
            </h2>
          </header>
          <div className="mx-principles__grid">
            {[
              [
                "Fluid 120Hz performance",
                "ProMotion scrolling, spring physics and instant startup with Swift and SwiftUI.",
              ],
              [
                "Deep Apple integration",
                "Seamless support for Face ID, Apple Pay, iCloud sync, Widgets and Dynamic Island.",
              ],
              [
                "Strong regional reach",
                "In Saudi Arabia and across the GCC, iPhone is a primary platform for consumer, fintech and lifestyle audiences.",
              ],
            ].map(([title, detail], i) => (
              <article key={title} className="mx-bezel" data-reveal>
                <div className="mx-bezel__core mx-info-card">
                  <span>0{i + 1}</span>
                  <h3>{title}</h3>
                  <p>{detail}</p>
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
                  alt="Collection of smartphones and tablets running the same mobile app layout across screen sizes"
                  fill
                  sizes="(max-width: 900px) 100vw, 48vw"
                />
              </div>
            </div>
            <div data-reveal>
              <p className="mx-kicker">
                <span>03</span> Hardware QA &amp; TestFlight
              </p>
              <h2 id="ios-test-title" className="mx-h2" style={{ marginBottom: 20 }}>
                Tested on real devices, <em>shipped via TestFlight</em>
              </h2>
              <p className="mx-body">
                Every weekly sprint is delivered directly to your iPhone via TestFlight so you
                can feel the pacing, typography and interactions yourself before launch.
              </p>
              <p className="mx-body">
                Final builds are tested across compact and Pro Max displays, Dynamic Type text
                sizes, VoiceOver and App Store Connect review guidelines.
              </p>
              <div className="mx-hero__cta">
                <MxButton href="/contact">Discuss your iOS app</MxButton>
                <MxButton href="/mobile-apps/process" variant="ghost">
                  See full process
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
              <span>04</span> Next step
            </p>
            <h2 id="ios-close-title" className="mx-display" data-reveal>
              Launch on the <em>App Store.</em>
            </h2>
            <div className="mx-closing__cta" data-reveal>
              <MxButton href="/contact">Start a project</MxButton>
              <MxButton href="/mobile-apps/android" variant="ghost">
                Explore Android development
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
