import type { FilmCategory } from "@/content/film-work";

/** Maps canonical (English, logic-facing) film categories to catalog keys in
 * `film.workIndex.categories`. Add UI text only to the message catalogs. */
export const categoryKeys: Record<FilmCategory, string> = {
  "Corporate & brand": "corporate",
  "Educational & documentary": "educational",
  "Events & CSR": "events",
  "Titles & motion": "titles",
};
