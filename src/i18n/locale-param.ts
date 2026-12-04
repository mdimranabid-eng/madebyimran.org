import { hasLocale } from "next-intl";
import { routing, type Locale } from "./routing";

/** Resolve and validate the `locale` route param (falls back to the default
 * locale when missing/invalid, e.g. in `generateMetadata`). */
export async function localeParams(
  params: Promise<{ locale?: string }>,
): Promise<Locale> {
  const { locale } = await params;
  return hasLocale(routing.locales, locale)
    ? locale
    : routing.defaultLocale;
}
