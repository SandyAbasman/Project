import { copyFileSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const src = join(root, "vercel.json");
const dest = join(root, "dist", "vercel.json");

if (!existsSync(join(root, "dist"))) {
  console.warn("copy-vercel-to-dist: dist/ missing; skip (run after vite build).");
  process.exit(0);
}

copyFileSync(src, dest);
console.log("copy-vercel-to-dist: vercel.json -> dist/vercel.json");
