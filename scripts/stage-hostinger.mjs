import { cpSync, existsSync, mkdirSync, rmSync } from "node:fs";
import { resolve, join } from "node:path";
// The deploy connector packages this directory. Keep generated output and secrets out.
const staging = resolve("artifacts/hostinger-source");
rmSync(staging, { recursive: true, force: true });
mkdirSync(staging, { recursive: true });
const files = [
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
];
for (const file of files) {
  if (existsSync(file)) cpSync(file, join(staging, file), { recursive: true });
}
console.log(staging);
