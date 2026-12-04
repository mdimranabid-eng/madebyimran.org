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
                  Apps people keep on their <em>home screen.</em>
                </h1>
                <p className="mx-lede">{mobileProfile.intro}</p>
                <div className="mx-hero__cta">
                  <MxButton href="/contact">Start your app</MxButton>
                  <MxButton href="/mobile-apps/process" variant="ghost">
                    See how I work
                  </MxButton>
                </div>
                <p className="mx-hero__trust">
                  Native iOS · Native Android · Cross-platform · App Store &amp; Google Play launch
                </p>
              </div>
              <HeroScene />
            </div>

            <a href="#mx-statement" className="mx-scroll-cue">
              <span aria-hidden="true" />
              Scroll to explore
            </a>
          </div>
        </section>

        {/* ---------- 2. Tech Marquee ---------- */}
        <section className="mx-marquee" aria-label="Mobile technologies">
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
            <span>01</span> The craft
          </p>
          <p className="mx-statement__text" data-reveal>
            I turn ideas into <em>fast, beautiful, reliable</em> mobile products — designed
            with intention and engineered to scale.
          </p>
          <dl className="mx-facts" data-reveal>
            <div>
              <dt>Platforms</dt>
              <dd>iOS + Android</dd>
            </div>
            <div>
              <dt>Scope</dt>
              <dd>Design → Code → Store</dd>
            </div>
            <div>
              <dt>Ownership</dt>
              <dd>One accountable developer</dd>
            </div>
          </dl>
        </section>

        {/* ---------- 4. Services Bento ---------- */}
        <section className="mx-services mx-wrap" aria-labelledby="mx-services-title">
          <header className="mx-section-head mx-section-head--split">
            <div>
              <p className="mx-kicker" data-reveal>
                <span>02</span> Capabilities
              </p>
              <h2 id="mx-services-title" className="mx-h2" data-reveal>
                What I <em>design &amp; build</em>
              </h2>
            </div>
            <p className="mx-lede" data-reveal>
              Native iOS, native Android, cross-platform builds and everything surrounding
              them — from UX prototypes to backend APIs and App Store releases.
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
                  ? "Titanium smartphone displaying an abstract fintech interface"
                  : "Android smartphone on a glass pedestal displaying a colourful interface";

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
                            <span className="mx-bento__go">Explore {s.id === "ios" ? "iOS" : "Android"} ↗</span>
                          </div>
                        </>
                      ) : (
                        <>
                          <div>
                            <small>{s.short}</small>
                            <h3 style={{ marginTop: 10, marginBottom: 12 }}>{s.title}</h3>
                            <p>{s.detail}</p>
                          </div>
                          <span className="mx-bento__go">See process ↗</span>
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
                <span>03</span> Experience first
              </p>
              <h2 id="mx-showcase-title" className="mx-h2" data-reveal>
                From first tap to <em>lasting habit</em>
              </h2>
            </div>
            <p className="mx-lede" data-reveal>
              Every detail — typography, gesture physics, data sync and store compliance —
              works together so your app feels effortless from day one.
            </p>
          </header>
          <Showcase />
        </section>

        {/* ---------- 6. App Categories ---------- */}
        <section className="mx-cats mx-wrap" aria-labelledby="mx-cats-title">
          <header className="mx-section-head">
            <p className="mx-kicker" data-reveal>
              <span>04</span> Domains
            </p>
            <h2 id="mx-cats-title" className="mx-h2" data-reveal>
              Apps I <em>build</em>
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
              <span>05</span> Studio
            </p>
            <h2 id="mx-band-title" className="mx-h2" data-reveal>
              Design and engineering <em>under one roof</em>
            </h2>
          </header>

          <div className="mx-band__grid">
            <div className="mx-bezel" data-reveal>
              <div className="mx-bezel__core mx-band__img">
                <Image
                  src="/images/mobile/design-workspace.jpg"
                  alt="Designer workstation displaying a mobile UI design system and device prototypes"
                  fill
                  sizes="(max-width: 900px) 100vw, 48vw"
                />
              </div>
            </div>
            <div className="mx-bezel" data-reveal>
              <div className="mx-bezel__core mx-band__img">
                <Image
                  src="/images/mobile/code-workspace.jpg"
                  alt="Developer workstation with code editor, simulator and connected smartphone"
                  fill
                  sizes="(max-width: 900px) 100vw, 48vw"
                />
              </div>
            </div>
          </div>

          <div className="mx-band__foot" data-reveal>
            <p className="mx-lede">
              Nothing gets lost in translation between designer and engineer because one
              person shapes the interface and writes the production code.
            </p>
            <MxButton href="/mobile-apps/process" variant="ghost">
              Explore the process
            </MxButton>
          </div>
        </section>

        {/* ---------- 8. Process Teaser ---------- */}
        <section className="mx-process-teaser mx-wrap" aria-labelledby="mx-teaser-title">
          <header className="mx-section-head mx-section-head--split">
            <div>
              <p className="mx-kicker" data-reveal>
                <span>06</span> Workflow
              </p>
              <h2 id="mx-teaser-title" className="mx-h2" data-reveal>
                How a project <em>ships</em>
              </h2>
            </div>
            <div data-reveal>
              <MxButton href="/mobile-apps/process" variant="ghost">
                See the full 9-step process
              </MxButton>
            </div>
          </header>

          <div className="mx-teaser-grid">
            {mobileProcess.slice(0, 5).map((step, i) => (
              <div
                key={step.step}
                className="mx-bezel"
                style={{ "--i": i } as React.CSSProperties}
                data-reveal
              >
                <div className="mx-bezel__core mx-teaser-card">
                  <small>
                    {step.step} · {step.duration}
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
              <span>07</span> Standards
            </p>
            <h2 id="mx-prin-title" className="mx-h2" data-reveal>
              Built to <em>last</em>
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
              <span>08</span> Questions
            </p>
            <h2 id="mx-faq-title" className="mx-h2" data-reveal>
              Common <em>questions</em>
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
              <span>09</span> Ready to launch
            </p>
            <h2 id="mx-close-title" className="mx-display" data-reveal>
              Ready to build <em>your app?</em>
            </h2>
            <div className="mx-closing__cta" data-reveal>
              <MxButton href="/contact">Start a project</MxButton>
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
