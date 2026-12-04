import { defineRouting } from "next-intl/routing";

/** Locales are BCP-47 style tags.
 * `ar` is written in Modern Standard Arabic (MSA) with right-to-left layout,
 * `zh` is written in Simplified Chinese for Mandarin readers.
 */
export const routing = defineRouting({
  locales: ["en", "ar", "fr", "de", "es", "zh"],
  defaultLocale: "en",
  // The default locale (English) keeps all existing `/…` URLs unprefixed so
  // current SEO, inbound links and tests stay valid. Other locales get a
  // `/fr`, `/de`, … prefix. The proxy negotiates the best locale from the
  // saved cookie first, then the browser's Accept-Language header.
  localePrefix: "as-needed",
});

export type Locale = (typeof routing.locales)[number];

export const localeDirection = (locale: string): "ltr" | "rtl" =>
  locale === "ar" ? "rtl" : "ltr";

/** Native, endonym names for the language switcher. */
export const localeLabels: Record<Locale, { native: string; english: string }> = {
  en: { native: "English", english: "English" },
  ar: { native: "العربية", english: "Arabic" },
  fr: { native: "Français", english: "French" },
  de: { native: "Deutsch", english: "German" },
  es: { native: "Español", english: "Spanish" },
  zh: { native: "中文", english: "Chinese (Mandarin)" },
};
