import type { MetadataRoute } from "next";
import { siteUrl } from "@/content/portfolio";
import { filmProjects } from "@/content/film-work";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "",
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
    ...filmProjects.map((f) => `/film/${f.slug}`),
  ].map((path) => ({
    url: `${siteUrl}${path}`,
    changeFrequency: "monthly",
    priority: path ? 0.7 : 1,
  }));
}
