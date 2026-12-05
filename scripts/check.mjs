// Screenshots and accessibility scan across viewports and colour schemes.
// Usage: node scripts/check.mjs [baseUrl] [outDir]
import { chromium } from "playwright-core";
import { AxeBuilder } from "@axe-core/playwright";
import { mkdirSync } from "node:fs";

const base = process.argv[2] ?? "http://localhost:3000";
const out = process.argv[3] ?? "screenshots";
mkdirSync(out, { recursive: true });

const pages = ["/", "/research/hourly-surface-co2", "/research/no2-reconstruction", "/research/satellite-ai", "/cv", "/missing-page"];
const viewports = [
  { name: "mobile", width: 375, height: 812, isMobile: true, hasTouch: true, deviceScaleFactor: 2 },
  { name: "tablet", width: 820, height: 1180, isMobile: true, hasTouch: true, deviceScaleFactor: 2 },
  { name: "desktop", width: 1440, height: 900, deviceScaleFactor: 1 },
];
const schemes = (process.env.SCHEMES ?? "light,dark").split(",");
const full = process.env.FULL !== "0";

const browser = await chromium.launch({ executablePath: process.env.CHROME ?? "/usr/bin/google-chrome" });
let violations = 0;
for (const scheme of schemes) {
  for (const vp of viewports) {
    const ctx = await browser.newContext({ ...vp, viewport: { width: vp.width, height: vp.height }, colorScheme: scheme, reducedMotion: "reduce" });
    const page = await ctx.newPage();
    const errors = [];
    page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
    page.on("pageerror", (e) => errors.push(String(e)));
    for (const path of pages) {
      await page.goto(base + path, { waitUntil: "networkidle" });
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      const slug = path === "/" ? "home" : path.slice(1).replaceAll("/", "_");
      await page.screenshot({ path: `${out}/${scheme}-${vp.name}-${slug}.png`, fullPage: full });
      const axe = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa", "best-practice"]).analyze();
      for (const v of axe.violations) {
        violations++;
        console.log(`[axe ${scheme}/${vp.name}] ${path}: ${v.id} (${v.impact}) ${v.help}`);
        for (const n of v.nodes.slice(0, 3)) console.log("    ", n.target.join(" "), n.failureSummary?.split("\n")[1] ?? "");
      }
      if (overflow > 0) console.log(`[overflow ${scheme}/${vp.name}] ${path}: ${overflow}px horizontal overflow`);
    }
    if (errors.length) console.log(`[console ${scheme}/${vp.name}]`, errors.join(" | "));
    await ctx.close();
  }
}
await browser.close();
console.log(violations ? `${violations} axe violation groups` : "axe: no violations");
