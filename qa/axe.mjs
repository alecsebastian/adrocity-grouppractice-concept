// axe-core WCAG 2.2 AA audit across routes and key states. Usage: BASE=http://localhost:3200 node qa/axe.mjs
import { chromium } from "playwright";
import { AxeBuilder } from "@axe-core/playwright";
const base = process.env.BASE ?? "http://localhost:3200";
const routes = ["/", "/team/", "/team/maya-okafor/", "/team/daniel-reyes/", "/team/ren-takahashi/", "/services/trauma-and-emdr/", "/get-started/", "/404/"];
const b = await chromium.launch();
let total = 0;
const run = async (page, label) => {
  // Scroll through so lazy and reveal content is present and settled.
  await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 600) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 60)); } scrollTo(0, 0); });
  await page.waitForTimeout(1200);
  const r = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).analyze();
  total += r.violations.length;
  console.log(`${label}: ${r.violations.length} violations`);
  for (const v of r.violations) console.log(`  [${v.impact}] ${v.id}: ${v.help}\n    ${v.nodes.slice(0, 4).map((n) => n.target.join(" ") + " :: " + (n.failureSummary ?? "").split("\n")[1]).join("\n    ")}`);
};
for (const w of [1440, 390]) {
  const ctx = await b.newContext({ viewport: { width: w, height: 900 }, reducedMotion: "reduce" });
  for (const r of routes) {
    const page = await ctx.newPage();
    await page.goto(base + r + "?poster", { waitUntil: "networkidle" });
    await run(page, `${w} ${r}`);
    await page.close();
  }
}
// States: matcher results, consult form errors.
const ctx = await b.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: "reduce" });
const page = await ctx.newPage();
await page.goto(base + "/get-started/?poster", { waitUntil: "networkidle" });
await page.getByText("I worry a lot, or I get panicky").click();
await page.getByRole("button", { name: "Next" }).click();
await page.getByText("Me", { exact: true }).click();
await page.getByRole("button", { name: "Next" }).click();
await page.getByRole("button", { name: "Next" }).click();
await page.getByRole("button", { name: "See my matches" }).click();
await page.waitForTimeout(600);
await run(page, "state matcher-results");
await page.getByRole("button", { name: /^Request / }).first().click();
await page.getByRole("button", { name: "Send request" }).click();
await run(page, "state consult-errors");
console.log("TOTAL", total);
await b.close();
