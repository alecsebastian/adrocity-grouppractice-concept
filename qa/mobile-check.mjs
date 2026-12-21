// Quick targeted shots: CBT table and journey stage 0 at 390 and 820.
import { chromium } from "playwright";
const base = process.env.BASE ?? "http://localhost:3100";
const b = await chromium.launch();
for (const [w, h] of [[390, 844], [820, 1180]]) {
  const p = await b.newPage({ viewport: { width: w, height: h } });
  await p.goto(base + "/?poster", { waitUntil: "networkidle" });
  const t = p.locator("caption", { hasText: "Sample thought record" });
  await t.scrollIntoViewIfNeeded();
  await p.evaluate(() => window.scrollBy(0, -120));
  await p.waitForTimeout(900);
  await p.screenshot({ path: `qa/screens/flows/cbt-${w}.png` });
  const j = await p.evaluate(() => { const el = document.querySelector("#journey") ?? [...document.querySelectorAll("section")].find((s) => s.textContent.includes("What happens after")); return el.getBoundingClientRect().top + scrollY; });
  await p.evaluate((y) => window.scrollTo(0, y + 10), j);
  await p.waitForTimeout(1500);
  await p.screenshot({ path: `qa/screens/flows/journey-${w}.png` });
  await p.evaluate(() => window.scrollTo(0, 0));
  await p.waitForTimeout(1800);
  await p.screenshot({ path: `qa/screens/flows/hero-${w}.png` });
}
await b.close();
