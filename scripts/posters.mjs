// Renders scene stills from /poster into assets/posters/*.png (needs `npm run dev` on BASE).
// Usage: node scripts/posters.mjs [hero|journey|all]
import { chromium } from "playwright";
import fs from "node:fs";

const base = process.env.BASE ?? "http://localhost:3100";
const which = process.argv[2] ?? "all";
const jobs = [
  { name: "hero-poster", q: "scene=hero", w: 3840, h: 2160 },
  { name: "hero-poster-portrait", q: "scene=hero", w: 1920, h: 4160 },
  { name: "journey-0", q: "scene=journey&stage=0", w: 3840, h: 2160 },
  { name: "journey-1", q: "scene=journey&stage=1", w: 3840, h: 2160 },
  { name: "journey-2", q: "scene=journey&stage=2", w: 3840, h: 2160 },
].filter((j) => which === "all" || j.name.startsWith(which));

fs.mkdirSync("assets/posters", { recursive: true });
const browser = await chromium.launch({ args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
for (const j of jobs) {
  const page = await browser.newPage({ viewport: { width: j.w, height: j.h }, deviceScaleFactor: 1 });
  page.on("pageerror", (e) => console.log("pageerror", e.message));
  await page.goto(`${base}/poster/?${j.q}`, { waitUntil: "networkidle" });
  await page.waitForSelector("body[data-ready='1']", { timeout: 240000 });
  await page.waitForTimeout(1500);
  await page.screenshot({ path: `assets/posters/${j.name}.png`, timeout: 240000 });
  console.log("rendered", j.name);
  await page.close();
}
await browser.close();
