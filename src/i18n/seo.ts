import { siteUrl } from "@/content/portfolio";
import { routing, type Locale } from "./routing";

/** Absolute URL for a pathname in a specific locale.
 * The default locale (English) keeps the unprefixed pathname.
 */
export function localeHref(pathname: string, locale: Locale): string {
  const clean = pathname.startsWith("/") ? pathname : `/${pathname}`;
  return locale === routing.defaultLocale
    ? `${siteUrl}${clean === "/" ? "" : clean}`
    : `${siteUrl}/${locale}${clean === "/" ? "" : clean}`;
}

/** Metadata `alternates` helper: per-locale canonical + hreflang set. */
export function localizedAlternates(pathname: string, locale: Locale) {
  const languages: Record<string, string> = {
    "x-default": `${siteUrl}${pathname}`,
  };
  for (const supported of routing.locales) {
    languages[supported] = localeHref(pathname, supported);
  }
  return { canonical: localeHref(pathname, locale), languages };
}

export const buildAlternates = localizedAlternates;
