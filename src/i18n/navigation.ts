import { createNavigation } from "next-intl/navigation";
import { routing } from "./routing";

/** Locale-aware wrappers around the Next.js navigation APIs.
 * `Link`, `useRouter`, `usePathname` and `redirect` automatically keep the
 * active locale in the URL, and `usePathname` strips the locale prefix so
 * existing comparisons like `pathname.startsWith("/film")` keep working.
 */
export const { Link, redirect, usePathname, useRouter, getPathname } =
  createNavigation(routing);
