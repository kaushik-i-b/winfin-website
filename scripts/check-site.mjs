// Checks the built site in out/: internal links and anchors, titles,
// descriptions, one h1 per page, and that no personal name has slipped in.
// Usage: npm run build && npm run check
//   BLOCKED_NAMES="First Last,handle" npm run check   (names are never stored here)
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

const out = "out";
const base = (process.env.NEXT_PUBLIC_BASE_PATH ?? "").replace(/\/+$/, "");
const blocked = (process.env.BLOCKED_NAMES ?? "").split(",").map((x) => x.trim().toLowerCase()).filter(Boolean);
const problems = [];
const walk = (d) => readdirSync(d).flatMap((f) => (statSync(join(d, f)).isDirectory() ? walk(join(d, f)) : [join(d, f)]));
const files = walk(out);
const pages = files.filter((f) => f.endsWith(".html"));
const html = new Map(pages.map((f) => [f, readFileSync(f, "utf8")]));
const ids = new Map([...html].map(([f, h]) => [f, new Set([...h.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]))]));
const titles = new Map();
const descriptions = new Map();
let links = 0;

for (const [f, h] of html) {
  const noindex = /name="robots" content="noindex/.test(h) && process.env.ALLOW_INDEXING === "true";
  const title = h.match(/<title>([^<]*)/)?.[1] ?? "";
  const desc = h.match(/name="description" content="([^"]*)/)?.[1] ?? "";
  const utility = /(404|_not-found|home|vaani)/.test(f);
  if (!utility && !noindex) {
    if (!title) problems.push(`${f}: no title`);
    if (title.replace(/&amp;/g, "&").length > 65) problems.push(`${f}: title is ${title.length} characters`);
    if (desc.length < 70 || desc.length > 165) problems.push(`${f}: description is ${desc.length} characters`);
    if (titles.has(title)) problems.push(`${f}: same title as ${titles.get(title)}`);
    if (descriptions.has(desc)) problems.push(`${f}: same description as ${descriptions.get(desc)}`);
    titles.set(title, f);
    descriptions.set(desc, f);
    if (!/rel="canonical"/.test(h)) problems.push(`${f}: no canonical`);
  }
  const h1 = (h.match(/<h1[\s>]/g) ?? []).length;
  if (h1 !== 1) problems.push(`${f}: ${h1} h1 elements`);
  for (const [, raw] of h.matchAll(/<a\s[^>]*?href="([^"]+)"/g)) {
    const href = raw.replace(/&amp;/g, "&");
    if (/^(https?:|mailto:|tel:)/.test(href)) continue;
    links++;
    const [path, hash] = href.split("#");
    const clean = path.split("?")[0].slice(path.startsWith(base + "/") ? base.length : 0);
    let target = f;
    if (clean) target = clean.endsWith("/") ? join(out, clean, "index.html") : join(out, clean);
    if (!existsSync(target)) problems.push(`${f}: broken link ${href}`);
    else if (hash && !ids.get(target)?.has(hash)) problems.push(`${f}: missing anchor ${href}`);
  }
}
for (const f of files.filter((x) => /\.(html|js|txt|xml|json|svg)$/.test(x))) {
  const text = readFileSync(f, "utf8").toLowerCase();
  for (const n of blocked) if (text.includes(n)) problems.push(`${f}: contains a blocked name`);
}
console.log(`${pages.length} pages, ${links} internal links checked.`);
if (problems.length) {
  console.error(problems.join("\n"));
  process.exit(1);
}
console.log("No problems found.");
