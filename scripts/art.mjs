// Turns the generated art in assets/art into named, cleaned, web-ready files.
// 1. Maps each source file to its role name (the prompts it was made from).
// 2. Paints out the generator's sparkle mark in the bottom-right corner by
//    cloning a neighbouring patch over it through a feathered mask.
// 3. Writes public/img/<name>-<w>.(avif|webp) for every width the loader serves,
//    never upscaling: a width above the source is written at source size.
// Usage: node scripts/art.mjs [--only=name,name]
import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";

const map = {
  "image_479cc72.jpg": "mod-trauma",
  "image_6029d587.jpg": "mod-couples",
  "image_a5a3530.jpg": "mod-groups",
  "image_7e2162fa.jpg": "mod-teens",
  "image_897ecaa1.jpg": "step-1",
  "image_aa004196.jpg": "step-2",
  "image_e339424.jpg": "step-3",
  "image_4bde3c7c.jpg": "office-downtown",
  "image_661eb909.jpg": "office-west",
  "image_4cc352ce.jpg": "team-maya-okafor",
  "image_b2238a06.jpg": "team-daniel-reyes",
  "image_ae84c43.jpg": "team-hannah-lindqvist",
  "image_775d6d88.jpg": "team-priya-raman",
  "image_9da9460d.jpg": "team-marcus-bell",
  "image_7e62af16.jpg": "team-sofia-castellanos",
};

// Round 3 (2026-12-21): richer colour world, see IMAGE-PROMPTS.md. These come without the
// generator mark, are already named by role, and replace the round-2 files of the same name.
const fresh = ["hero", "hero-mobile", "room", "feelings", "matcher", "mod-cbt", "breathe", "footer-hills", "evening"];

const widths = [640, 960, 1280, 1920, 2560, 3840];
const src = "assets/art";
const clean = "assets/art-clean";
const out = "public/img";
const only = process.argv.find((a) => a.startsWith("--only="))?.split("=")[1]?.split(",");
fs.mkdirSync(clean, { recursive: true });
fs.mkdirSync(out, { recursive: true });

// The mark is a fixed ~48px glyph centred ~58px in from the bottom-right corner at every image size.
async function removeMark(file, isPortrait) {
  const img = sharp(path.join(src, file));
  const { width: w, height: h } = await img.metadata();
  if (isPortrait) {
    // Portraits have hard-edged benches under the mark, which no clone hides. Faces are centred,
    // so crop the bottom band away and trim both sides equally to keep 4:5.
    const ch = h - 92;
    const cw = Math.round((ch * 4) / 5);
    return { buf: await img.extract({ left: Math.round((w - cw) / 2), top: 0, width: cw, height: ch }).png().toBuffer(), w: cw };
  }
  const s = 124; // patch size; the mark centre sits at 66/124 = 0.53 of the patch
  const x = w - s, y = h - s;
  const patch = await sharp(path.join(src, file)).extract({ left: x - Math.round(s * 1.15), top: y, width: s, height: s }).png().toBuffer();
  // Feathered alpha: opaque around the mark (centre at 53%, 53% of the patch), fading at the edges
  // that meet the original image, so the clone has no visible seam.
  const p = await sharp(patch).removeAlpha().raw().toBuffer();
  const rgba = Buffer.alloc(s * s * 4);
  for (let j = 0; j < s; j++) {
    for (let i = 0; i < s; i++) {
      const d = Math.hypot(i / s - 0.53, j / s - 0.53); // in patch units
      const a = d < 0.3 ? 1 : Math.max(0, 1 - (d - 0.3) / 0.22);
      const k = j * s + i;
      rgba[k * 4] = p[k * 3]; rgba[k * 4 + 1] = p[k * 3 + 1]; rgba[k * 4 + 2] = p[k * 3 + 2];
      rgba[k * 4 + 3] = Math.round(a * 255);
    }
  }
  const feathered = await sharp(rgba, { raw: { width: s, height: s, channels: 4 } }).png().toBuffer();
  return { buf: await img.composite([{ input: feathered, left: x, top: y }]).png().toBuffer(), w };
}

const jobs = [
  ...Object.entries(map).map(([file, name]) => ({ file, name, marked: true })),
  ...fresh.map((name) => ({ file: `r3/${name}.png`, name, marked: false })),
];

for (const { file, name, marked } of jobs) {
  if (only && !only.includes(name)) continue;
  if (!fs.existsSync(path.join(src, file))) { console.log("missing", file); continue; }
  const { buf, w: srcW } = marked
    ? await removeMark(file, name.startsWith("team-"))
    : { buf: await sharp(path.join(src, file)).png().toBuffer(), w: (await sharp(path.join(src, file)).metadata()).width };
  fs.writeFileSync(path.join(clean, `${name}.png`), buf);
  // Mild unsharp mask: generated art is soft at 1344px and gets shown large.
  const base = sharp(buf).sharpen({ sigma: 0.6, m1: 0.6, m2: 1.2 });
  await Promise.all(
    widths.flatMap((tw) => {
      const img = base.clone().resize({ width: Math.min(tw, srcW) });
      return [
        img.clone().avif({ quality: 60, effort: 4 }).toFile(path.join(out, `${name}-${tw}.avif`)),
        img.clone().webp({ quality: 82 }).toFile(path.join(out, `${name}-${tw}.webp`)),
      ];
    }),
  );
  console.log("encoded", name, srcW);
}

// Placeholders and the social still depend on the cleaned art, so regenerate them last.
await import("./art-derived.mjs");
