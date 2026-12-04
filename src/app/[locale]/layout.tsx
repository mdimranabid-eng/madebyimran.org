import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import {
  IBM_Plex_Mono,
  Manrope,
  Noto_Sans_Arabic,
  Outfit,
} from "next/font/google";
import { hasLocale, useTranslations } from "next-intl";
import { NextIntlClientProvider } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Navigation, MotionShell } from "@/components/navigation";
import { content, siteUrl } from "@/content/portfolio";
import { localeDirection, routing } from "@/i18n/routing";
import "../globals.css";

const sans = Manrope({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const display = Outfit({ subsets: ["latin"], variable: "--font-display", display: "swap" });
const mono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400"], variable: "--font-mono", display: "swap" });
/** Arabic webfont for the `ar` locale; other locales never download its glyphs
 * because the browser only fetches @font-face subsets containing used codepoints. */
const arabic = Noto_Sans_Arabic({ subsets: ["arabic", "latin"], variable: "--font-sans-ar", display: "swap" });

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const requested = (await params).locale;
  const locale = hasLocale(routing.locales, requested)
    ? requested
    : routing.defaultLocale;
  const t = await getTranslations({ locale, namespace: "meta" });
  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: t("siteTitle"),
      template: `%s | ${content.brand}`,
    },
    description: t("siteDescription"),
    openGraph: {
      title: t("siteOgTitle"),
      description: t("siteDescription"),
      type: "website",
      images: ["/opengraph-image"],
    },
    twitter: { card: "summary_large_image" },
    alternates: { canonical: "/" },
  };
}

export const viewport: Viewport = { themeColor: "#211e24" };

export default async function RootLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  // Enable static rendering for this locale tree.
  setRequestLocale(locale);

  return (
    <html
      lang={locale}
      dir={localeDirection(locale)}
      className={`${sans.variable} ${display.variable} ${mono.variable} ${arabic.variable}`}
    >
      <body>
        <NextIntlClientProvider>
          <SkipLink />
          <Navigation />
          <MotionShell>{children}</MotionShell>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}

function SkipLink() {
  const t = useTranslations("common");
  return (
    <a className="skip-link" href="#main-content">
      {t("skipToContent")}
    </a>
  );
}
