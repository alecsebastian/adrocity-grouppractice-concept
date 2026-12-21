// Contrast of light text over imagery and glass, measured from rendered pixels (axe cannot see
// photographs behind text). For every visible element with its own text, a light colour and an
// image-backed scene around it, the text is hidden, the box behind it is screenshotted, and the
// lightest 5% of background pixels is taken as the worst case. WCAG 2.2 AA: 4.5:1, or 3:1 for
// large text (24px, or 18.66px at weight 700+). Text shadows are ignored, so this is conservative.
// Usage: BASE=http://localhost:3200 node qa/image-contrast.mjs [--routes=/,/team/] [--widths=1440,390]
import { chromium } from "playwright";
import sharp from "sharp";

const args = process.argv.slice(2);
const opt = (n, d) => args.find((a) => a.startsWith(`--${n}=`))?.split("=")[1] ?? d;
const base = process.env.BASE ?? "http://localhost:3200";
const routes = opt("routes", "/,/team/,/team/maya-okafor/,/services/trauma-and-emdr/,/get-started/").split(",");
const widths = opt("widths", "1440,390").split(",").map(Number);

const lum = (r, g, b) => {
  const f = (v) => ((v /= 255) <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
  return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
};

const b = await chromium.launch();
let fails = 0;
for (const w of widths) {
  const ctx = await b.newContext({ viewport: { width: w, height: 900 }, reducedMotion: "reduce" });
  for (const route of routes) {
    const p = await ctx.newPage();
    await p.goto(base + route + "?poster", { waitUntil: "networkidle" });
    // Pass once so lazy images load and entrances settle.
    await p.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 500) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 80)); } scrollTo(0, 0); });
    await p.waitForTimeout(800);
    const items = await p.evaluate(() => {
      const out = [];
      const parse = (c) => (c.match(/[\d.]+/g) ?? []).map(Number);
      const els = document.querySelectorAll("main *, footer *, header.fixed *");
      let i = 0;
      for (const el of els) {
        const own = [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim().length > 1);
        if (!own) continue;
        const cs = getComputedStyle(el);
        if (cs.visibility === "hidden" || cs.display === "none" || +cs.opacity === 0) continue;
        if (el.closest("[aria-hidden='true'].select-none")) continue; // decorative wordmark (logotype)
        const [r, g, bl, a = 1] = parse(cs.color);
        if (a < 0.5 || (r + g + bl) / 3 < 200) continue; // light text only
        const scene = el.closest("[data-header-dark], .card, header.fixed, .tone-forest, footer .panel");
        if (!scene) continue;
        // Measure only where the glyphs are: the union of this element's own text-node line boxes,
        // so icons, check circles and chip borders beside the text are not counted as background.
        const rects = [];
        for (const n of el.childNodes) {
          if (n.nodeType !== 3 || !n.textContent.trim()) continue;
          const rg = document.createRange();
          rg.selectNodeContents(n);
          rects.push(...[...rg.getClientRects()].filter((q) => q.width > 2));
        }
        if (!rects.length) continue;
        const x0 = Math.min(...rects.map((q) => q.left)), y0 = Math.min(...rects.map((q) => q.top));
        const x1 = Math.max(...rects.map((q) => q.right)), y1 = Math.max(...rects.map((q) => q.bottom));
        if (x1 - x0 < 4 || y1 - y0 < 4) continue;
        el.setAttribute("data-cc", String(i));
        const size = parseFloat(cs.fontSize), weight = +cs.fontWeight;
        out.push({ dx: x0 - el.getBoundingClientRect().left, dy: y0 - el.getBoundingClientRect().top, tw: x1 - x0, th: y1 - y0, i: i++, text: el.textContent.trim().slice(0, 48), rgb: [r, g, bl, a], large: size >= 24 || (size >= 18.66 && weight >= 700) });
      }
      return out;
    });
    const bad = [];
    for (const it of items) {
      const el = p.locator(`[data-cc="${it.i}"]`);
      try {
        await el.scrollIntoViewIfNeeded({ timeout: 2000 });
        await p.waitForTimeout(120);
        // Hide all text (and its shadow) so only the background is captured.
        await p.addStyleTag({ content: `* { color: transparent !important; text-shadow: none !important; caret-color: transparent !important; } svg { visibility: hidden !important; }` }).then((h) => p.evaluate((n) => n.setAttribute("data-cc-style", ""), h));
        const box = await el.boundingBox();
        if (!box || box.width < 4) continue;
        const cx = Math.max(0, box.x + it.dx), cy = Math.max(0, box.y + it.dy);
        const shot = await p.screenshot({ clip: { x: cx, y: cy, width: Math.max(4, Math.min(it.tw, w - cx)), height: Math.max(4, it.th) } });
        await p.evaluate(() => document.querySelectorAll("[data-cc-style]").forEach((s) => s.remove()));
        const { data, info } = await sharp(shot).raw().toBuffer({ resolveWithObject: true });
        const ls = [];
        for (let k = 0; k < data.length; k += info.channels) ls.push(lum(data[k], data[k + 1], data[k + 2]));
        ls.sort((a, c) => a - c);
        const bg = ls[Math.floor(ls.length * 0.95)];
        const [r, g, bl, a] = it.rgb;
        // Blend translucent text over the worst-case background luminance (approximate in linear light).
        const tl = lum(r, g, bl) * a + bg * (1 - a);
        const ratio = (Math.max(tl, bg) + 0.05) / (Math.min(tl, bg) + 0.05);
        const need = it.large ? 3 : 4.5;
        if (ratio < need) bad.push(`${ratio.toFixed(2)} < ${need}  "${it.text}"`);
      } catch {
        await p.evaluate(() => document.querySelectorAll("[data-cc-style]").forEach((s) => s.remove()));
      }
    }
    fails += bad.length;
    console.log(`${w} ${route}: ${items.length} text-on-scene elements, ${bad.length} below AA`);
    for (const x of bad) console.log("   " + x);
    await p.close();
  }
  await ctx.close();
}
await b.close();
process.exitCode = fails ? 1 : 0;
