// tsc keeps the "@/..." path alias in .d.ts files; apps can't resolve it. Rewrite to relative paths.
import { readdirSync, readFileSync, writeFileSync, statSync } from "node:fs";
import { dirname, relative, join } from "node:path";
const typesRoot = new URL("../dist/types/", import.meta.url).pathname;
let changed = 0;
const walk = (d) => readdirSync(d).forEach((f) => {
  const p = join(d, f);
  if (statSync(p).isDirectory()) return walk(p);
  if (!p.endsWith(".d.ts")) return;
  const src = readFileSync(p, "utf8");
  const out = src.replace(/(["'])@\/([^"']+)\1/g, (_, q, target) => {
    let rel = relative(dirname(p), join(typesRoot, target));
    if (!rel.startsWith(".")) rel = "./" + rel;
    return q + rel + q;
  });
  if (out !== src) { writeFileSync(p, out); changed++; }
});
walk(typesRoot);
console.log(`fixed type paths in ${changed} files`);
