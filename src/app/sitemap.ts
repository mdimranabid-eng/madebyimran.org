import type { MetadataRoute } from "next";
import { filmProjects } from "@/content/film-work";
import { routing } from "@/i18n/routing";
import { localeHref } from "@/i18n/seo";

const staticPaths = [
  "/",
  "/film",
  "/film/cinematography",
  "/film/post-production",
  "/digital",
  "/digital/lets-talk",
  "/mobile-apps",
  "/mobile-apps/ios",
  "/mobile-apps/android",
  "/mobile-apps/process",
  "/about",
  "/contact",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const allPaths = [
    ...staticPaths,
    ...filmProjects.map((p) => `/film/${p.slug}`),
  ];

  return allPaths.map((pathname) => {
    const languages: Record<string, string> = {};
    for (const locale of routing.locales) {
      languages[locale] = localeHref(pathname, locale);
    }
    return {
      url: localeHref(pathname, routing.defaultLocale),
      alternates: { languages },
    };
  });
}
