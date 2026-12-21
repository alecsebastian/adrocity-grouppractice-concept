// WCAG 1.4.10 Reflow: at 320 CSS px wide (a 1280 window at 400% zoom) no page scrolls sideways.
// Elements meant to scroll on their own (.snap-row, .marquee) are allowed to overflow inside themselves.
// Usage: BASE=http://localhost:3200 node qa/reflow.mjs
import { chromium } from "playwright";
const base = process.env.BASE ?? "http://localhost:3200";
const routes = ["/", "/team/", "/team/maya-okafor/", "/services/trauma-and-emdr/", "/get-started/"];
const b = await chromium.launch();
let fails = 0;
const p = await b.newPage({ viewport: { width: 320, height: 640 } });
for (const r of routes) {
  await p.goto(base + r + "?poster", { waitUntil: "networkidle" });
  const m = await p.evaluate(() => ({
    page: document.documentElement.scrollWidth,
    wide: [...document.querySelectorAll("main *, footer *")]
      .filter((el) => !el.closest(".snap-row, .marquee") && el.getBoundingClientRect().right > 321 && getComputedStyle(el).position !== "fixed")
      .slice(0, 3)
      .map((el) => `${el.tagName.toLowerCase()}.${String(el.className).slice(0, 50)} (${Math.round(el.getBoundingClientRect().right)}px)`),
  }));
  const bad = m.page > 320;
  if (bad) fails++;
  console.log(`${bad ? "FAIL" : "ok  "} ${r}  page width ${m.page}px${m.wide.length ? "  wider than 320: " + m.wide.join(", ") : ""}`);
}
await b.close();
process.exitCode = fails ? 1 : 0;
