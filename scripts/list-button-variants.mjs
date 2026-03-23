import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "..");

const results = [];

function walk(dir) {
  for (const name of fs.readdirSync(dir)) {
    const p = path.join(dir, name);
    if (name === "node_modules") continue;
    const s = fs.statSync(p);
    if (s.isDirectory()) walk(p);
    else if (/\.(jsx|tsx)$/.test(name)) {
      const rel = path.relative(root, p).replace(/\\/g, "/");
      let text = fs.readFileSync(p, "utf8");
      text = text.replace(/\/\*[\s\S]*?\*\//g, "");
      let i = 0;
      while (true) {
        const start = text.indexOf("<Button", i);
        if (start === -1) break;
        if (/[A-Za-z0-9_]/.test(text[start + 7])) {
          i = start + 7;
          continue;
        }
        const lineStart = text.lastIndexOf("\n", start) + 1;
        const linePrefix = text.slice(lineStart, start).trimStart();
        if (linePrefix.startsWith("//")) {
          i = start + 7;
          continue;
        }
        let depth = 0;
        let j = start + 7;
        let inStr = null;
        let esc = false;
        let braceDepth = 0;
        for (; j < text.length; j++) {
          const ch = text[j];
          if (inStr) {
            if (esc) {
              esc = false;
              continue;
            }
            if (ch === "\\" && (inStr === '"' || inStr === "'")) esc = true;
            else if (ch === inStr) inStr = null;
            continue;
          }
          if (ch === '"' || ch === "'" || ch === "`") {
            inStr = ch;
            continue;
          }
          if (braceDepth > 0) {
            if (ch === '"' || ch === "'" || ch === "`") {
              inStr = ch;
              continue;
            }
            if (ch === "{") braceDepth++;
            else if (ch === "}") braceDepth--;
            continue;
          }
          if (ch === "=" && text[j + 1] === "{") {
            braceDepth = 1;
            j++;
            continue;
          }
          if (ch === "<") depth++;
          if (ch === ">") {
            if (depth === 0) {
              j++;
              break;
            }
            depth--;
          }
        }
        const openTag = text.slice(start, j);
        if (openTag.trimStart().startsWith("<!--")) {
          i = start + 7;
          continue;
        }
        const vm = openTag.match(/\bvariant\s*=\s*["']([^"']+)["']/);
        const sm = openTag.match(/\bsize\s*=\s*["']([^"']+)["']/);
        const variant = vm ? vm[1] : "(default: primary)";
        const size = sm ? sm[1] : "";
        const firstLine = openTag.split("\n")[0].trimEnd();
        results.push({ file: rel, variant, size, openTagStart: firstLine.slice(0, 140) });
        i = j;
      }
    }
  }
}

walk(path.join(root, "src"));
walk(path.join(root, "tests"));

results.sort((a, b) => a.file.localeCompare(b.file));

const variantCounts = {};
for (const r of results) {
  const k = r.size ? `${r.variant} size=${r.size}` : r.variant;
  variantCounts[k] = (variantCounts[k] || 0) + 1;
}

console.log("=== SUMMARY: variant usage counts ===");
for (const [k, v] of Object.entries(variantCounts).sort((a, b) => b[1] - a[1])) {
  console.log(`${v}\t${k}`);
}
console.log("\n=== BY FILE (every <Button instance) ===\n");
let prev = "";
for (const r of results) {
  if (r.file !== prev) {
    console.log(`\n## ${r.file}`);
    prev = r.file;
  }
  const sz = r.size ? ` size="${r.size}"` : "";
  console.log(`  - variant: ${r.variant}${sz}`);
  console.log(`    ${r.openTagStart}`);
}
console.log(`\nTOTAL instances: ${results.length}`);
