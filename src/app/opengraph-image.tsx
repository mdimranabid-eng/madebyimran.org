import { readFileSync } from "node:fs";
import { join } from "node:path";

export const runtime = "nodejs";
export const alt =
  "Made by Imran — I make films, build websites & develop mobile apps.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OG() {
  const file = readFileSync(
    join(process.cwd(), "public", "social", "madebyimran-share.png"),
  );
  return new Response(file, {
    headers: {
      "Content-Type": "image/png",
      "Cache-Control": "public, max-age=31536000, immutable",
    },
  });
}
