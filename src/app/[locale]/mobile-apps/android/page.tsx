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
    title: t("android.title"),
    description: t("android.description"),
    alternates: buildAlternates("/mobile-apps/android", locale),
    openGraph: {
      title: t("android.ogTitle"),
      description: t("android.description"),
      images: ["/images/mobile/android-device.jpg"],
    },
  };
}

export default async function AndroidPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const locale = await localeParams(params);
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "mobile" });
  const androidFeatures = t.raw("androidFeatures") as {
    title: string;
    detail: string;
  }[];
  return (
    <div className="mx">
      <MxHeader />
      <main id="main-content" className="mx-page">
        {/* ---------- Subpage Hero ---------- */}
        <section className="mx-subhero" aria-labelledby="and-title">
          <div className="mx-aurora" aria-hidden="true">
            <div className="mx-blob mx-blob--2" />
            <div className="mx-blob mx-blob--1" />
            <div className="mx-aurora__vignette" />
          </div>

          <div className="mx-wrap">
            <div className="mx-subhero__grid">
              <div>
                <p className="mx-eyebrow">
                  <span>Android development</span>
                  Kotlin · Jetpack Compose · Material 3
                </p>
                <h1 id="and-title" className="mx-display">
                  Android apps for <em>every device.</em>
                </h1>
                <p className="mx-lede" style={{ marginTop: 22 }}>
                  Clean Kotlin architecture and Jetpack Compose interfaces — responsive across
                  compact phones, large flagships, tablets and foldables, and engineered for
                  speed even on mid-range hardware.
                </p>
                <div className="mx-hero__cta">
                  <MxButton href="/contact">Start an Android app</MxButton>
                  <MxButton href="/mobile-apps/ios" variant="ghost">
                    See iOS work
                  </MxButton>
                </div>
              </div>

              <div className="mx-subhero__media">
                <Phone os="android" screen="booking" />
              </div>
            </div>
          </div>
        </section>

        {/* ---------- Features Grid ---------- */}
        <section className="mx-features mx-wrap" aria-labelledby="and-feat-title">
          <header className="mx-section-head mx-section-head--split">
            <div>
              <p className="mx-kicker" data-reveal>
                <span>01</span> Capabilities
              </p>
              <h2 id="and-feat-title" className="mx-h2" data-reveal>
                Modern Android <em>engineering</em>
              </h2>
            </div>
            <p className="mx-lede" data-reveal>
              Built with Jetpack libraries, Material Design 3 and offline-ready local storage
              so your app works reliably everywhere.
            </p>
          </header>

          <div className="mx-features__grid mx-features__grid--4">
            {androidFeatures.map((f, i) => (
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

        {/* ---------- Why Native Android ---------- */}
        <section className="mx-principles mx-wrap" aria-labelledby="why-and-title">
          <header className="mx-section-head">
            <p className="mx-kicker" data-reveal>
              <span>02</span> Why native Android
            </p>
            <h2 id="why-and-title" className="mx-h2" data-reveal>
              Built for <em>global scale</em>
            </h2>
          </header>
          <div className="mx-principles__grid">
            {[
              [
                "Broad market reach",
                "Reach Android users across India, the Middle East and global markets with an app tuned for diverse hardware.",
              ],
              [
                "Adaptive layouts",
                "Jetpack Compose adapts cleanly across phones, tablets, foldables and varying screen densities.",
              ],
              [
                "Google services & offline",
                "Seamless integration with Google Pay, Maps, Firebase, Room local databases and background WorkManager sync.",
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

        {/* ---------- Testing & Play Store Band ---------- */}
        <section className="mx-band mx-wrap" aria-labelledby="and-test-title">
          <div className="mx-band__grid" style={{ alignItems: "center" }}>
            <div className="mx-bezel" data-reveal>
              <div className="mx-bezel__core mx-band__img">
                <Image
                  src="/images/mobile/testing-devices.jpg"
                  alt="Multiple Android phones and tablets displaying responsive layouts"
                  fill
                  sizes="(max-width: 900px) 100vw, 48vw"
                />
              </div>
            </div>
            <div data-reveal>
              <p className="mx-kicker">
                <span>03</span> Device matrix &amp; Google Play
              </p>
              <h2 id="and-test-title" className="mx-h2" style={{ marginBottom: 20 }}>
                Verified across screens, <em>staged on Google Play</em>
              </h2>
              <p className="mx-body">
                Android fragmentation is solved through disciplined testing across display
                densities, OS API levels, dark/light themes and battery-saver states.
              </p>
              <p className="mx-body">
                Releases roll out smoothly through Play Console internal testing tracks,
                followed by staged production rollouts with Crashlytics monitoring.
              </p>
              <div className="mx-hero__cta">
                <MxButton href="/contact">Discuss your Android app</MxButton>
                <MxButton href="/mobile-apps/process" variant="ghost">
                  See full process
                </MxButton>
              </div>
            </div>
          </div>
        </section>

        {/* ---------- Closing ---------- */}
        <section className="mx-closing" aria-labelledby="and-close-title">
          <div className="mx-closing__media" aria-hidden="true">
            <Image src="/images/mobile/android-device.jpg" alt="" fill sizes="100vw" />
          </div>
          <div className="mx-wrap mx-closing__inner">
            <p className="mx-kicker">
              <span>04</span> Next step
            </p>
            <h2 id="and-close-title" className="mx-display" data-reveal>
              Ship on <em>Google Play.</em>
            </h2>
            <div className="mx-closing__cta" data-reveal>
              <MxButton href="/contact">Start a project</MxButton>
              <MxButton href="/mobile-apps/ios" variant="ghost">
                Explore iOS development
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
