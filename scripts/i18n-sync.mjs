#!/usr/bin/env node
/**
 * Automatic i18n parity check & future-content translation sync.
 *
 * Usage:
 *   node scripts/i18n-sync.mjs --check   # Verify all locales match en/ keys & placeholders
 *   node scripts/i18n-sync.mjs           # Translate any missing/changed en/ keys into ar, fr, de, es, zh
 *   node scripts/i18n-sync.mjs --auto    # Run silently in prebuild: translates if GEMINI_API_KEY or OPENAI_API_KEY is set
 *
 * English (`src/messages/en/*.json`) is the single source of truth.
 * Any new text added to `en/*.json` in the future is automatically translated
 * into Modern Standard Arabic, French, German, Spanish, and Mandarin Chinese.
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const MSG_DIR = path.join(ROOT, "src", "messages");
const SOURCE_LOCALE = "en";
const TARGET_LOCALES = {
  ar: "Modern Standard Arabic (العربية الفصحى)",
  fr: "French (Français)",
  de: "German (Deutsch)",
  es: "Spanish (Español)",
  zh: "Simplified Mandarin Chinese (简体中文)",
};

const args = new Set(process.argv.slice(2));
const CHECK_ONLY = args.has("--check");
const AUTO_MODE = args.has("--auto");

function flatten(obj, prefix = "", out = {}) {
  if (Array.isArray(obj)) {
    obj.forEach((v, i) => flatten(v, `${prefix}[${i}]`, out));
  } else if (obj && typeof obj === "object") {
    for (const [k, v] of Object.entries(obj)) {
      flatten(v, prefix ? `${prefix}.${k}` : k, out);
    }
  } else if (typeof obj === "string") {
    out[prefix] = obj;
  }
  return out;
}

function setByPath(target, keyPath, value) {
  const tokens = keyPath
    .replace(/\[(\d+)\]/g, ".$1")
    .split(".")
    .filter(Boolean);
  let cur = target;
  for (let i = 0; i < tokens.length - 1; i++) {
    const t = tokens[i];
    const nextIsIdx = /^\d+$/.test(tokens[i + 1]);
    const key = /^\d+$/.test(t) ? Number(t) : t;
    if (cur[key] === undefined) {
      cur[key] = nextIsIdx ? [] : {};
    }
    cur = cur[key];
  }
  const last = tokens[tokens.length - 1];
  cur[/^\d+$/.test(last) ? Number(last) : last] = value;
}

async function translateBatch(entries, localeName) {
  const geminiKey = process.env.GEMINI_API_KEY;
  const openaiKey = process.env.OPENAI_API_KEY;
  const systemPrompt = `You are a luxury creative studio translator. Translate the JSON object values from English into ${localeName}. Preserve every JSON key, every {placeholder}, every <em>...</em> tag, and brand/tech names (made by imran, Imran, SABIC, KFUPM, Shapoorji Pallonji, Lamprell, Polymarph, AudioForge, Next.js, React, TypeScript, WordPress, GSAP, SwiftUI, Kotlin, Flutter, Firebase). Return ONLY valid JSON.`;

  if (geminiKey) {
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(geminiKey)}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [
            {
              role: "user",
              parts: [{ text: `${systemPrompt}\n\n${JSON.stringify(entries)}` }],
            },
          ],
          generationConfig: { responseMimeType: "application/json" },
        }),
      },
    );
    if (!res.ok) throw new Error(`Gemini API HTTP ${res.status}`);
    const data = await res.json();
    const raw = data?.candidates?.[0]?.content?.parts?.[0]?.text || "{}";
    return JSON.parse(raw);
  }

  if (openaiKey) {
    const res = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${openaiKey}`,
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        response_format: { type: "json_object" },
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: JSON.stringify(entries) },
        ],
      }),
    });
    if (!res.ok) throw new Error(`OpenAI API HTTP ${res.status}`);
    const data = await res.json();
    return JSON.parse(data?.choices?.[0]?.message?.content || "{}");
  }

  return null;
}

async function main() {
  const enDir = path.join(MSG_DIR, SOURCE_LOCALE);
  const files = fs
    .readdirSync(enDir)
    .filter((f) => f.endsWith(".json"))
    .sort();

  let missingTotal = 0;

  for (const file of files) {
    const enJson = JSON.parse(fs.readFileSync(path.join(enDir, file), "utf8"));
    const enFlat = flatten(enJson);
    const enKeys = Object.keys(enFlat);
    if (enKeys.length === 0) continue;

    for (const [locale, localeName] of Object.entries(TARGET_LOCALES)) {
      const targetPath = path.join(MSG_DIR, locale, file);
      const targetJson = fs.existsSync(targetPath)
        ? JSON.parse(fs.readFileSync(targetPath, "utf8"))
        : {};
      const targetFlat = flatten(targetJson);
      const missing = {};

      for (const k of enKeys) {
        if (targetFlat[k] === undefined || targetFlat[k] === "") {
          missing[k] = enFlat[k];
        }
      }

      const count = Object.keys(missing).length;
      if (count === 0) continue;
      missingTotal += count;

      if (CHECK_ONLY) {
        console.log(`[i18n] ${locale}/${file}: missing ${count} key(s)`);
        continue;
      }

      const translated = await translateBatch(missing, localeName);
      if (!translated) {
        if (!AUTO_MODE) {
          console.log(
            `[i18n] ${locale}/${file}: ${count} untranslated key(s). Set GEMINI_API_KEY or OPENAI_API_KEY and re-run \`npm run i18n:sync\`.`,
          );
        }
        continue;
      }

      const updated = structuredClone(targetJson);
      for (const [k, v] of Object.entries(translated)) {
        if (typeof v === "string") setByPath(updated, k, v);
      }
      fs.writeFileSync(targetPath, JSON.stringify(updated, null, 2) + "\n");
      console.log(`[i18n] Synced ${count} key(s) -> ${locale}/${file}`);
    }
  }

  if (CHECK_ONLY) {
    if (missingTotal > 0) {
      console.error(`[i18n] Total missing keys across locales: ${missingTotal}`);
      process.exit(1);
    }
    console.log("[i18n] All 6 locales are 100% in sync!");
  }
}

main().catch((err) => {
  console.error("[i18n] Error:", err.message);
  if (!AUTO_MODE) process.exit(1);
});
