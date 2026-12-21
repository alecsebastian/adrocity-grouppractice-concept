// Checks that the hero sits flush on one screen at real laptop and monitor viewports
// (browser chrome already subtracted), and screenshots each.
// Fails a size when: the hero is not the viewport height, its content overflows the frame,
// the eyebrow chip runs under the nav pill, or the prompt panel meets a corner card.
// Usage: node qa/hero-fit.mjs [out dir]   (expects the export served on BASE, default :3200)
import { chromium } from "playwright";
import fs from "node:fs";

const out = process.argv[2] ?? "qa/screens/hero-fit";
const base = process.env.BASE ?? "http://localhost:3200";
fs.mkdirSync(out, { recursive: true });

const sizes = [
  ["13in Windows 150%", 1280, 600],
  ["13in Windows 1920x1200 150%", 1280, 680],
  ["14in 1536x864", 1536, 740],
  ["13in MacBook Air", 1470, 820],
  ["15in MacBook Air", 1710, 980],
  ["24in 1080p", 1920, 960],
  ["27in 1440p", 2560, 1300],
  ["34in ultrawide", 3440, 1300],
  ["4K at 100%", 3840, 2000],
];

const b = await chromium.launch();
let fails = 0;
for (const [label, w, h] of sizes) {
  const p = await b.newPage({ viewport: { width: w, height: h } });
  await p.goto(base + "/", { waitUntil: "networkidle" });
  await p.waitForTimeout(2600);
  const m = await p.evaluate(() => {
    const r = (el) => el?.getBoundingClientRect();
    const hero = document.querySelector("[data-hero]");
    const panel = hero.querySelector(".panel");
    const chip = hero.querySelector(".chip");
    const h1 = hero.querySelector("h1");
    const prompt = hero.querySelector(".glass.rounded-\\[var\\(--radius-lg\\)\\]");
    const nav = document.querySelector("header nav, header [data-pill], header > div")?.closest("header");
    const pill = nav ? [...nav.querySelectorAll("*")].map(r).filter((x) => x.height > 30 && x.height < 120 && x.width > 400).sort((a, b) => b.width - a.width)[0] : null;
    const corners = [...hero.querySelectorAll(".absolute.bottom-0 > *")].map(r);
    const hit = (a, c) => a.left < c.right && c.left < a.right && a.top < c.bottom && c.top < a.bottom;
    return {
      hero: r(hero).height,
      overflow: panel.scrollHeight - panel.clientHeight,
      chipGap: pill ? Math.round(r(chip).top - pill.bottom) : null,
      headline: parseFloat(getComputedStyle(h1).fontSize),
      promptBottom: Math.round(r(prompt).bottom),
      cornerTop: Math.round(Math.min(...corners.map((c) => c.top))),
      collide: corners.some((c) => hit(r(prompt), c)),
    };
  });
  const bad = [];
  if (Math.abs(m.hero - h) > 1) bad.push(`hero ${Math.round(m.hero)}px, viewport ${h}px`);
  if (m.overflow > 1) bad.push(`content overflows by ${m.overflow}px`);
  if (m.chipGap !== null && m.chipGap < 8) bad.push(`chip ${m.chipGap}px from the nav`);
  if (m.collide) bad.push("prompt panel meets a corner card");
  if (bad.length) fails++;
  console.log(`${bad.length ? "FAIL" : "ok  "} ${label.padEnd(28)} ${w}x${h}  headline ${Math.round(m.headline)}px  chip gap ${m.chipGap}px  ${bad.join("; ")}`);
  await p.screenshot({ path: `${out}/${w}x${h}.png` });
  await p.close();
}
await b.close();
process.exitCode = fails ? 1 : 0;
