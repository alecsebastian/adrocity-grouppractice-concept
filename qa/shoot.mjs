// Usage: node qa/shoot.mjs <path> <outPrefix> [--sizes=all|desktop|...] [--full] [--canvas] [--wait=ms] [--browser=webkit]
import { chromium, webkit } from "playwright";
import fs from "node:fs";

const args = process.argv.slice(2);
const path = args[0] ?? "/";
const prefix = args[1] ?? "shot";
const flag = (n, d) => (args.find((a) => a.startsWith(`--${n}=`))?.split("=")[1] ?? d);
const has = (n) => args.includes(`--${n}`);
const all = { "1280x720": [1280, 720], "1440x900": [1440, 900], "1920x1080": [1920, 1080], "2560x1440": [2560, 1440], "3440x1440": [3440, 1440], "820x1180": [820, 1180], "390x844": [390, 844] };
const pick = flag("sizes", "all");
const sizes = pick === "all" ? Object.keys(all) : pick.split(",");
const base = process.env.BASE ?? "http://localhost:3100";
const out = "qa/screens";
fs.mkdirSync(out, { recursive: true });

const browserType = flag("browser", "chromium") === "webkit" ? webkit : chromium;
const browser = await browserType.launch({ args: browserType === chromium ? ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] : [] });
for (const s of sizes) {
  const [w, h] = all[s];
  const mobile = w < 900;
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, reducedMotion: has("reduced") ? "reduce" : "no-preference", isMobile: mobile && browserType === chromium, hasTouch: mobile });
  const page = await ctx.newPage();
  page.on("pageerror", (e) => console.log("pageerror", s, e.message));
  page.on("console", (m) => m.type() === "error" && console.log("console", s, m.text().slice(0, 200)));
  const mode = has("canvas") ? "canvas" : has("poster") ? "poster" : "";
  const url = base + path + (mode ? (path.includes("?") ? "&" : "?") + mode : "");
  await page.goto(url, { waitUntil: "networkidle" });
  if (flag("scroll", "")) {
    await page.evaluate((y) => window.scrollTo(0, Number(y)), flag("scroll", "0"));
  }
  if (has("full")) {
    // Walk the page so one-shot entrances fire, then return to the top.
    const H = await page.evaluate(() => document.documentElement.scrollHeight);
    for (let y = 0; y < H; y += Math.round(h * 0.7)) {
      await page.evaluate((yy) => window.scrollTo(0, yy), y);
      await page.waitForTimeout(160);
    }
    await page.evaluate(() => window.scrollTo(0, 0));
  }
  await page.waitForTimeout(Number(flag("wait", "2500")));
  const file = `${out}/${prefix}-${s}.png`;
  await page.screenshot({ path: file, fullPage: has("full"), timeout: 180000, animations: "disabled" });
  console.log(file);
  await ctx.close();
}
await browser.close();
