// Renders /cv to public/cv.pdf with headless Chrome, so the PDF always matches the site's data.
// Usage: npm run build && npm start, then: node scripts/cv.mjs [baseUrl]
import { chromium } from "playwright-core";

const base = process.argv[2] ?? "http://localhost:3000";
const browser = await chromium.launch({ executablePath: process.env.CHROME ?? "/usr/bin/google-chrome" });
const page = await browser.newPage();
await page.emulateMedia({ media: "print", colorScheme: "light" });
await page.goto(`${base}/cv`, { waitUntil: "networkidle" });
await page.evaluate(() => document.fonts.ready);
await page.pdf({
  path: "public/cv.pdf",
  format: "A4",
  margin: { top: "16mm", bottom: "16mm", left: "16mm", right: "16mm" },
  printBackground: false,
  displayHeaderFooter: true,
  headerTemplate: "<span></span>",
  footerTemplate:
    '<div style="width:100%;font-size:7pt;color:#666;text-align:center;font-family:sans-serif"><span class="pageNumber"></span> / <span class="totalPages"></span></div>',
});
await browser.close();
console.log("Wrote public/cv.pdf");
