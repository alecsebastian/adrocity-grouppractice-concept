// Viewport screenshots of every top-level section at each size.
// Usage: node qa/sections.mjs <path> <prefix> [--sizes=...] [--poster|--canvas] [--browser=webkit] [--reduced]
import { chromium, webkit } from "playwright";
import fs from "node:fs";

const args = process.argv.slice(2);
const path = args[0] ?? "/";
const prefix = args[1] ?? "sec";
const flag = (n, d) => args.find((a) => a.startsWith(`--${n}=`))?.split("=")[1] ?? d;
const has = (n) => args.includes(`--${n}`);
const all = { "1280x720": [1280, 720], "1440x900": [1440, 900], "1920x1080": [1920, 1080], "2560x1440": [2560, 1440], "3440x1440": [3440, 1440], "820x1180": [820, 1180], "390x844": [390, 844] };
const pick = flag("sizes", "all");
const sizes = pick === "all" ? Object.keys(all) : pick.split(",");
const base = process.env.BASE ?? "http://localhost:3100";
const out = `qa/screens/${prefix}`;
fs.mkdirSync(out, { recursive: true });
const bt = flag("browser", "chromium") === "webkit" ? webkit : chromium;
const browser = await bt.launch({ args: bt === chromium ? ["--use-angle=swiftshader", "--enable-unsafe-swiftshader"] : [] });
for (const s of sizes) {
  const [w, h] = all[s];
  const mobile = w < 900;
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, hasTouch: mobile, reducedMotion: has("reduced") ? "reduce" : "no-preference" });
  const page = await ctx.newPage();
  page.on("pageerror", (e) => console.log("pageerror", s, e.message));
  const mode = has("canvas") ? "canvas" : has("poster") ? "poster" : "";
  await page.goto(base + path + (mode ? (path.includes("?") ? "&" : "?") + mode : ""), { waitUntil: "networkidle" });
  await page.waitForTimeout(1200);
  const tops = await page.evaluate(() =>
    [...document.querySelectorAll("main > section, main > div > section, main > article > section, footer")].map((el) => {
      const r = el.getBoundingClientRect();
      return { top: r.top + window.scrollY, height: r.height };
    }),
  );
  let i = 0;
  for (const t of tops) {
    const shots = t.height > h * 1.7 ? [t.top, t.top + Math.min(t.height - h, h * 0.9)] : [t.top];
    for (const y of shots) {
      await page.evaluate((yy) => window.scrollTo({ top: yy, behavior: "instant" }), Math.max(0, y - (y === 0 ? 0 : 0)));
      await page.waitForTimeout(1300);
      const f = `${out}/${s}-${String(i).padStart(2, "0")}.png`;
      await page.screenshot({ path: f, timeout: 120000 });
      i++;
    }
  }
  console.log(s, i, "shots");
  await ctx.close();
}
await browser.close();
