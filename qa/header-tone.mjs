// Reports the header's tone and what sits under its pill after a fast scroll down and back,
// on each route, to separate a real light-on-light header from an axe misread of glass on imagery.
// Usage: BASE=http://localhost:3200 node qa/header-tone.mjs
import { chromium } from "playwright";
const base = process.env.BASE ?? "http://localhost:3200";
const b = await chromium.launch();
for (const [w, r] of [[1440, "/team/"], [390, "/services/trauma-and-emdr/"], [390, "/get-started/"], [1440, "/"]]) {
  const p = await b.newPage({ viewport: { width: w, height: 900 } });
  await p.goto(base + r, { waitUntil: "networkidle" });
  const before = await p.evaluate(() => document.querySelector("header.fixed")?.getAttribute("data-tone"));
  await p.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 600) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 60)); } scrollTo(0, 0); });
  await p.waitForTimeout(1200);
  const after = await p.evaluate(() => {
    const h = document.querySelector("header.fixed");
    const r = h.querySelector(".rounded-pill").getBoundingClientRect();
    h.style.visibility = "hidden";
    const under = document.elementFromPoint(r.left + r.width / 2, r.bottom - 4);
    h.style.visibility = "";
    return { tone: h.getAttribute("data-tone"), under: under?.closest("[data-header-dark]") ? "dark section" : (under?.tagName + "." + String(under?.className).slice(0, 40)) };
  });
  console.log(w, r, "tone at load:", before, "| after scroll:", after.tone, "| under pill:", after.under);
  await p.close();
}
await b.close();
