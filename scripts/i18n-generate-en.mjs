/**
 * Generates the ENGLISH message catalogs for data-driven content namespaces
 * (filmProjects, cases, mobile) directly from the typed content files.
 *
 *   node scripts/i18n-generate-en.mjs
 *
 * The content files (src/content/*.ts) remain the editorial source of truth
 * for English; this script syncs their copy into src/messages/en/*.json.
 * For NEW content: edit/add entries in the content files, run this script,
 * then run `npm run i18n:translate` to sync all other locales automatically.
 * The script MERGES: existing hand-written keys in the target JSON are kept.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

// Node 24 strips TS types natively, so the .ts content modules import directly.
const film = await import("../src/content/film-work.ts");
const portfolio = await import("../src/content/portfolio.ts");
const mobile = await import("../src/content/mobile.ts");

const readJson = (file) =>
  fs.existsSync(file)
    ? JSON.parse(fs.readFileSync(file, "utf8"))
    : {};
const writeJson = (file, data) =>
  fs.writeFileSync(file, JSON.stringify(data, null, 2) + "\n", "utf8");

/* ---------- filmProjects.json ---------- */
const filmProjectsFile = path.join(root, "src/messages/en/filmProjects.json");
const filmProjectsOut = readJson(filmProjectsFile);
filmProjectsOut.clipLabels = film.reelClips.map((clip) => clip.label);
filmProjectsOut.projects ??= {};
for (const p of film.filmProjects) {
  filmProjectsOut.projects[p.slug] = {
    title: p.title,
    client: p.client,
    location: p.location,
    role: p.role,
    logline: p.logline,
    about: p.aboutClient,
    brief: p.brief,
    approach: p.approach,
    highlights: p.highlights,
    deliverables: p.deliverables,
  };
}
writeJson(filmProjectsFile, filmProjectsOut);

/* ---------- cases.json ---------- */
const casesFile = path.join(root, "src/messages/en/cases.json");
const casesOut = readJson(casesFile);
casesOut.previews ??= {};
for (const [slug, views] of Object.entries(portfolio.websitePreviews)) {
  casesOut.previews[slug] = views.map((view) => view.label);
}
casesOut.projects ??= {};
for (const c of portfolio.content.cases) {
  casesOut.projects[c.slug] = {
    category: c.category,
    description: c.description,
    problem: c.problem,
    process: c.process,
    decisions: c.decisions,
    results: c.results,
    technologyNote: c.technologyNote,
    purpose: c.purpose,
    audience: c.audience,
    experience: c.experience,
    implementation: c.implementation,
    value: c.value,
  };
}
writeJson(casesFile, casesOut);

/* ---------- mobile.json (data-driven keys only; page text is hand-written) ---------- */
const mobileFile = path.join(root, "src/messages/en/mobile.json");
const mobileOut = readJson(mobileFile);
mobileOut.profile = { ...mobile.mobileProfile };
mobileOut.techStack = [...mobile.techStack];
mobileOut.services = mobile.mobileServices.map((s) => ({
  title: s.title,
  short: s.short,
  detail: s.detail,
}));
mobileOut.showcase = mobile.showcaseSteps.map(({ kicker, title, detail }) => ({
  kicker,
  title,
  detail,
}));
mobileOut.appCategories = mobile.appCategories.map(({ title, detail }) => ({
  title,
  detail,
}));
mobileOut.process = mobile.mobileProcess.map(({ title, duration, detail, output }) => ({
  title,
  duration,
  detail,
  output,
}));
mobileOut.iosFeatures = mobile.iosFeatures.map(({ title, detail }) => ({ title, detail }));
mobileOut.androidFeatures = mobile.androidFeatures.map(({ title, detail }) => ({ title, detail }));
mobileOut.principles = mobile.mobilePrinciples.map(({ title, detail }) => ({ title, detail }));
mobileOut.faqs = mobile.mobileFaqs.map(({ q, a }) => ({ q, a }));
writeJson(mobileFile, mobileOut);

/* ---------- Report missing locale sources ---------- */
const locales = ["ar", "fr", "de", "es", "zh"];
console.log("EN catalogs regenerated (filmProjects, cases, mobile).");
console.log("Locales needing a translate pass:", locales.join(", "));
