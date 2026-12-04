import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { getTranslations } from "next-intl/server";
import { HomeLanding } from "@/components/home/home-shell";
import { localeParams } from "@/i18n/locale-param";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const locale = await localeParams(params);
  const t = await getTranslations({ locale, namespace: "meta" });
  return {
    title: t("home.title"),
    description: t("home.description"),
    alternates: { canonical: "/" },
    openGraph: {
      title: t("home.ogTitle"),
      description: t("home.description"),
      images: ["/opengraph-image"],
    },
  };
}

export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const locale = await localeParams(params);
  setRequestLocale(locale);
  return <HomeLanding />;
}
