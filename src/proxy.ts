import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

/** Locale negotiation + prefix routing. Runs for all app pages, skipping the
 * API, the static OG image, framework internals and dot-paths (favicon,
 * sitemap.xml, public files). Detects: URL prefix → NEXT_LOCALE cookie →
 * Accept-Language header → default locale.
 */
export default createMiddleware(routing);

export const config = {
  matcher: ["/((?!api|opengraph-image|_next|_vercel|.*\\..*).*)"],
};
