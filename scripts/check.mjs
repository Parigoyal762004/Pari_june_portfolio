// Voice check. Runs before every build.
// Fails on characters Pari's writing never uses. Warns on the sentence shape
// she hears as AI straight away ("not X, it's Y").
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join, extname } from "node:path";

const roots = ["lib", "app", "components", "public/llms.txt"];
const exts = new Set([".ts", ".tsx", ".css", ".txt", ".md"]);
const banned = [
  { re: /—/, why: "em dash" },
  { re: /–/, why: "en dash" },
  { re: / · /, why: "middle dot joining meta" },
];
const smells = [
  /\bnot\b[^.\n]{0,40},\s*(it'?s|but|that'?s)\b/i,
  /\b(isn'?t|wasn'?t|aren'?t)\b[^.\n]{0,40},\s*(it'?s|that'?s|it was)\b/i,
];

function walk(p, out = []) {
  const s = statSync(p);
  if (s.isDirectory()) for (const f of readdirSync(p)) walk(join(p, f), out);
  else if (exts.has(extname(p))) out.push(p);
  return out;
}

let failed = 0;
for (const file of roots.flatMap((r) => walk(r))) {
  readFileSync(file, "utf8").split("\n").forEach((line, i) => {
    for (const b of banned) {
      if (b.re.test(line)) {
        console.error(`${file}:${i + 1}  ${b.why}: ${line.trim().slice(0, 90)}`);
        failed++;
      }
    }
    if (line.trim().startsWith("*") || line.trim().startsWith("//")) return;
    for (const re of smells) {
      if (re.test(line)) console.warn(`${file}:${i + 1}  check the phrasing: ${line.trim().slice(0, 90)}`);
    }
  });
}
if (failed) {
  console.error(`\nvoice check failed: ${failed} line(s).`);
  process.exit(1);
}
console.log("voice check passed");
