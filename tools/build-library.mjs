// Checks every file in patterns/ and combines the good ones into one library file.
// Usage: node tools/build-library.mjs <output folder>
import { readdirSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const out = process.argv[2] ?? "_site/patterns";
const patterns = [], problems = [];

function check(p) {
  const int = (v, a, b) => Number.isInteger(v) && v >= a && v <= b;
  if (p?.beadlight !== 1) throw new Error('needs "beadlight": 1');
  if (typeof p.name !== "string" || !p.name.trim() || p.name.length > 80) throw new Error("needs a name of 1 to 80 characters");
  if (!int(p.w, 1, 1040) || !int(p.h, 1, 1040)) throw new Error("has a bad size");
  if (!Array.isArray(p.colors) || !p.colors.length || p.colors.length > 400) throw new Error("has a bad color list");
  for (const c of p.colors) if (!Array.isArray(c) || typeof c[0] !== "string" || !/^#[0-9a-f]{6}$/i.test(c[2])) throw new Error("has a bad color");
  let total = 0;
  for (const run of String(p.cells).split(",")) {
    const m = /^(\d*)x(\d+)$/.exec(run);
    if (!m || +m[2] < 1 || (m[1] !== "" && +m[1] >= p.colors.length)) throw new Error("has bad bead data");
    total += +m[2];
  }
  if (total !== p.w * p.h) throw new Error("bead data doesn't match its size");
  const { name, author = "", brand = "", w, h, colors, cells } = p;
  const side = int(p.side, 8, 130) ? p.side : 0, bead = ["5", "2.6"].includes(p.bead) ? p.bead : "";
  return { beadlight: 1, side, bead, name: name.trim(), author: String(author).slice(0, 60), brand: String(brand).slice(0, 60), w, h, colors, cells };
}

for (const f of readdirSync("patterns").filter((f) => f.endsWith(".json") && f !== "index.json").sort()) {
  try { patterns.push(check(JSON.parse(readFileSync(join("patterns", f), "utf8")))); }
  catch (e) { problems.push(`patterns/${f}: ${e.message}`); }
}
if (problems.length) { console.error(problems.join("\n")); process.exit(1); }
mkdirSync(out, { recursive: true });
writeFileSync(join(out, "index.json"), JSON.stringify({ patterns }));
console.log(`${patterns.length} patterns`);
