import { mkdirSync, statSync } from "node:fs";
import { execFileSync } from "node:child_process";
const stamp = new Date().toISOString().replaceAll(/[:.]/g, "-");
mkdirSync("artifacts", { recursive: true });
const archive = `artifacts/madebyimran-source-${stamp}.zip`;
// An explicit allowlist keeps credentials, caches, dependencies and test output out.
execFileSync("zip", [
  "-qr",
  archive,
  "src",
  "public",
  "scripts",
  "tests",
  "package.json",
  "package-lock.json",
  "tsconfig.json",
  "next.config.ts",
  "next-env.d.ts",
  "postcss.config.mjs",
  "eslint.config.mjs",
  "playwright.config.ts",
  ".nvmrc",
  ".gitignore",
  ".env.example",
  "README.md",
  "DESIGN.md",
  "DEPLOYMENT.md",
]);
const size = statSync(archive).size;
if (size > 50 * 1024 * 1024)
  throw new Error("Hostinger source archive exceeds 50 MB");
console.log(`${archive} (${(size / 1024 / 1024).toFixed(2)} MB)`);
