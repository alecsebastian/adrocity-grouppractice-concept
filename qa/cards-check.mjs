// Screens the approaches card row, before and after one press of Next.
// Usage: node qa/cards-check.mjs <out dir>
import { chromium } from "playwright";
const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
await p.goto("http://localhost:3200/", { waitUntil: "networkidle" });
const y = await p.evaluate(() => { const r = document.getElementById("mod-row").getBoundingClientRect(); return r.top + scrollY - 260; });
await p.evaluate((yy) => scrollTo(0, yy), y); await p.waitForTimeout(1500);
await p.screenshot({ path: process.argv[2] + "/cards.png" });
await p.click('[aria-controls="mod-row"][aria-label="Next"]'); await p.waitForTimeout(900);
await p.screenshot({ path: process.argv[2] + "/cards2.png" });
await b.close();
