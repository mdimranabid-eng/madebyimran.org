"use client";

import { useLocale, useTranslations } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import { localeLabels, routing, type Locale } from "@/i18n/routing";

/** Accessible native <select> language switcher. Switching keeps the current
 * pathname (and query/hash) and only changes the locale; the choice is
 * remembered automatically via the NEXT_LOCALE cookie set by the proxy. */
export function LanguageSwitcher({
  className = "",
  compact = true,
}: {
  className?: string;
  compact?: boolean;
}) {
  const t = useTranslations("common.languageSwitcher");
  const locale = useLocale() as Locale;
  const pathname = usePathname();
  const router = useRouter();

  const switchTo = (next: string) => {
    if (next === locale) return;
    const search = typeof window !== "undefined" ? window.location.search : "";
    const hash = typeof window !== "undefined" ? window.location.hash : "";
    router.replace(`${pathname}${search}${hash}`, { locale: next as Locale });
  };

  return (
    <label className={`lang-switch ${compact ? "lang-switch--compact" : ""} ${className}`}>
      <span className="sr-only">{t("label")}</span>
      <svg
        viewBox="0 0 16 16"
        width="14"
        height="14"
        aria-hidden="true"
        focusable="false"
        className="lang-switch__globe"
      >
        <circle cx="7" cy="8" r="5.6" fill="none" stroke="currentColor" strokeWidth="1.3" />
        <path
          d="M1.5 8h11M7 2.4c-1.5 1.6-2.3 3.6-2.3 5.6s.8 4 2.3 5.6c1.5-1.6 2.3-3.6 2.3-5.6S8.5 4 7 2.4Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.1"
        />
      </svg>
      <select
        value={locale}
        onChange={(event) => switchTo(event.target.value)}
        aria-label={t("label")}
        title={t("label")}
      >
        {routing.locales.map((code) => (
          <option key={code} value={code}>
            {localeLabels[code].native}
          </option>
        ))}
      </select>
    </label>
  );
}
