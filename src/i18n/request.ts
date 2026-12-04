import { hasLocale } from "next-intl";
import { getRequestConfig } from "next-intl/server";
import { routing } from "./routing";

/** Every translation namespace. English (`src/messages/en/*.json`) is the
 * single source of truth; every other locale file can — per key — fall back
 * to English, so a missing key can never break a render.
 */
export const messageNamespaces = [
  "common",
  "meta",
  "home",
  "film",
  "filmProjects",
  "digital",
  "letsTalk",
  "cases",
  "mobile",
  "about",
  "contact",
] as const;

type Node = Record<string, unknown>;

async function loadLocaleMessages(locale: string): Promise<Node> {
  const messages: Node = {};
  for (const namespace of messageNamespaces) {
    try {
      messages[namespace] = (
        (await import(`../messages/${locale}/${namespace}.json`)) as {
          default: unknown;
        }
      ).default;
    } catch {
      messages[namespace] = {};
    }
  }
  return messages;
}

/** Overlay `override` onto `base`, recursing into nested objects. */
function deepMerge(base: Node, override: Node): Node {
  const merged: Node = { ...base };
  for (const [key, value] of Object.entries(override)) {
    const baseValue = merged[key];
    merged[key] =
      value &&
      typeof value === "object" &&
      !Array.isArray(value) &&
      baseValue &&
      typeof baseValue === "object" &&
      !Array.isArray(baseValue)
        ? deepMerge(baseValue as Node, value as Node)
        : value;
  }
  return merged;
}

export default getRequestConfig(async ({ requestLocale }) => {
  const requested = await requestLocale;
  const locale = hasLocale(routing.locales, requested)
    ? requested
    : routing.defaultLocale;

  const fallback = await loadLocaleMessages(routing.defaultLocale);
  let messages = fallback;
  if (locale !== routing.defaultLocale) {
    messages = deepMerge(fallback, await loadLocaleMessages(locale));
  }

  return { locale, messages };
});
