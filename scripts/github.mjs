// Refreshes src/content/github.json from the public contributions of the GitHub handle in src/content/profile.ts.
// Usage: node scripts/github.mjs [handle]   (a snapshot is committed, so the site makes no runtime request)
import { execFileSync } from "node:child_process";
import { writeFileSync } from "node:fs";

const handle = process.argv[2] ?? "advaithsiddhartha";
const raw = execFileSync("curl", ["-sf", "-m", "30", `https://github-contributions-api.jogruber.de/v4/${handle}?y=last`], { encoding: "utf8", maxBuffer: 1 << 24 });
const data = JSON.parse(raw);
const days = data.contributions.map((d) => [d.date, d.count, d.level]);
const total = days.reduce((n, d) => n + d[1], 0);
writeFileSync(
  new URL("../src/content/github.json", import.meta.url),
  JSON.stringify({ handle, fetched: new Date().toISOString().slice(0, 10), total, days }) + "\n",
);
console.log(`${handle}: ${total} contributions in the last year`);
