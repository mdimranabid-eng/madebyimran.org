import type { Metadata } from "next";
import Image from "next/image";
import { setRequestLocale, getTranslations } from "next-intl/server";
import { content } from "@/content/portfolio";
import { MxFooter, MxHeader, MxReveal } from "@/components/mobile/chrome";
import {
  CopyEmailButton,
  MxContactForm,
} from "@/components/mobile/contact-form";
import { localeParams } from "@/i18n/locale-param";
import { buildAlternates } from "@/i18n/seo";

const em = (chunks: React.ReactNode) => <em>{chunks}</em>;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const locale = await localeParams(params);
  const t = await getTranslations({ locale, namespace: "meta" });
  return {
    title: t("contact.title"),
    description: t("contact.description"),
    alternates: buildAlternates("/contact", locale),
    openGraph: {
      title: t("contact.ogTitle"),
      description: t("contact.description"),
      images: ["/images/mobile/contact-studio.jpg"],
    },
  };
}

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const locale = await localeParams(params);
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "contact" });

  const nextSteps = t.raw("nextSteps") as { title: string; detail: string }[];
  const contactFaqs = t.raw("faqs") as { q: string; a: string }[];

  return (
    <div className="mx">
      <MxHeader />
      <main id="main-content" className="mx-page">
        {/* ---------- Contact Hero & Split ---------- */}
        <section
          className="mx-contact-hero"
          aria-labelledby="contact-page-title"
        >
          <div className="mx-aurora" aria-hidden="true">
            <div className="mx-blob mx-blob--1" />
            <div className="mx-blob mx-blob--2" />
            <div className="mx-grid-floor" />
            <div className="mx-aurora__vignette" />
          </div>
          <div className="mx-contact-hero__bg" aria-hidden="true">
            <Image
              src="/images/mobile/contact-studio.jpg"
              alt=""
              fill
              priority
              sizes="100vw"
            />
          </div>

          <div className="mx-wrap">
            <div className="mx-contact-grid">
              <div>
                <p className="mx-status-pill">
                  <i className="mx-status-dot" aria-hidden="true" />
                  {t("status")}
                </p>
                <h1 id="contact-page-title" className="mx-display">
                  {t.rich("heading", { em })}
                </h1>
                <p className="mx-lede" style={{ marginTop: 22 }}>
                  {t("lede")}
                </p>

                <div className="mx-contact-cards">
                  <div className="mx-bezel">
                    <div className="mx-bezel__core mx-contact-card">
                      <div>
                        <small>{t("email")}</small>
                        <a
                          className="mx-contact-card__link"
                          href={`mailto:${content.email}`}
                        >
                          {content.email}
                        </a>
                      </div>
                      <CopyEmailButton email={content.email} />
                    </div>
                  </div>

                  {content.phone && (
                    <div className="mx-bezel">
                      <div className="mx-bezel__core mx-contact-card">
                        <div>
                          <small>{t("phone")}</small>
                          <a
                            className="mx-contact-card__link"
                            href={`tel:${content.phone.replace(/\s/g, "")}`}
                          >
                            {content.phone}
                          </a>
                        </div>
                      </div>
                    </div>
                  )}

                  {content.whatsapp && (
                    <div className="mx-bezel">
                      <div className="mx-bezel__core mx-contact-card">
                        <div>
                          <small>{t("whatsapp")}</small>
                          <a
                            className="mx-contact-card__link"
                            href={`https://wa.me/${content.whatsapp}`}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            {t("whatsappCta")}
                          </a>
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="mx-bezel">
                    <div className="mx-bezel__core mx-contact-card">
                      <div>
                        <small>{t("basedIn")}</small>
                        <p>{t("basedInValue")}</p>
                      </div>
                    </div>
                  </div>

                  <div className="mx-bezel">
                    <div className="mx-bezel__core mx-contact-card">
                      <div>
                        <small>{t("responseLabel")}</small>
                        <p>{t("responseValue")}</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mx-contact-socials">
                  {content.socials.map((s) =>
                    s.url ? (
                      <a
                        key={s.label}
                        href={s.url}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {s.label} ↗
                      </a>
                    ) : (
                      <span key={s.label}>
                        {s.label} · {t("soon")}
                      </span>
                    ),
                  )}
                </div>
              </div>

              {/* ---------- Form Card ---------- */}
              <section
                id="contact-form"
                tabIndex={-1}
                aria-labelledby="form-card-title"
              >
                <div className="mx-bezel mx-bezel--shimmer">
                  <div className="mx-bezel__core mx-form-card">
                    <div className="mx-form-card__head">
                      <h2 id="form-card-title">{t("formTitle")}</h2>
                      <p>{t("formSub")}</p>
                    </div>
                    <MxContactForm />
                  </div>
                </div>
              </section>
            </div>
          </div>
        </section>

        {/* ---------- What Happens Next ---------- */}
        <section className="mx-principles mx-wrap" aria-labelledby="next-title">
          <header className="mx-section-head">
            <p className="mx-kicker" data-reveal>
              <span>01</span> {t("nextKicker")}
            </p>
            <h2 id="next-title" className="mx-h2" data-reveal>
              {t.rich("nextHeading", { em })}
            </h2>
          </header>
          <div className="mx-principles__grid">
            {nextSteps.map((s, i) => (
              <article
                key={s.title}
                className="mx-bezel"
                style={{ "--i": i } as React.CSSProperties}
                data-reveal
              >
                <div className="mx-bezel__core mx-info-card">
                  <span>0{i + 1}</span>
                  <h3>{s.title}</h3>
                  <p>{s.detail}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* ---------- Contact FAQ ---------- */}
        <section className="mx-faq mx-wrap" aria-labelledby="cfaq-title">
          <header className="mx-section-head">
            <p className="mx-kicker" data-reveal>
              <span>02</span> {t("faqKicker")}
            </p>
            <h2 id="cfaq-title" className="mx-h2" data-reveal>
              {t.rich("faqHeading", { em })}
            </h2>
          </header>
          <div className="mx-faq__list">
            {contactFaqs.map((item) => (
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
      </main>
      <MxFooter />
      <MxReveal />
    </div>
  );
}
