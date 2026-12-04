import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { setRequestLocale, getTranslations } from "next-intl/server";
import { DigitalStudio } from "@/components/digital-studio";
import { localeParams } from "@/i18n/locale-param";
import { buildAlternates } from "@/i18n/seo";

const studioFont = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-studio",
});

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const locale = await localeParams(params);
  const t = await getTranslations({ locale, namespace: "meta" });
  return {
    title: t("digital.title"),
    description: t("digital.description"),
    alternates: buildAlternates("/digital", locale),
    openGraph: {
      title: t("digital.ogTitle"),
      description: t("digital.description"),
      images: ["/opengraph-image"],
    },
  };
}

export default async function DigitalPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const locale = await localeParams(params);
  setRequestLocale(locale);
  return (
    <div className={studioFont.variable}>
      <DigitalStudio />
    </div>
  );
}
