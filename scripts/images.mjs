// Converts assets/posters/*.png (and assets/team/*.jpg, if present) into
// public/img/<name>-<width>.(avif|webp) at the widths the image loader serves.
import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";

const widths = [640, 960, 1280, 1920, 2560, 3840];
const sources = [["assets/posters", "public/img"]];
for (const [src, out] of sources) {
  if (!fs.existsSync(src)) continue;
  fs.mkdirSync(out, { recursive: true });
  for (const file of fs.readdirSync(src).filter((f) => /\.(png|jpe?g)$/i.test(f))) {
    const name = path.parse(file).name;
    const input = sharp(path.join(src, file));
    for (const w of widths) {
      const img = input.clone().resize({ width: w, withoutEnlargement: false });
      await img.clone().avif({ quality: 58, effort: 5 }).toFile(path.join(out, `${name}-${w}.avif`));
      await img.clone().webp({ quality: 80 }).toFile(path.join(out, `${name}-${w}.webp`));
    }
    console.log("encoded", name);
  }
}

// JPEG still for the OG image renderer, which cannot decode WebP or AVIF.
if (fs.existsSync("assets/posters/hero-poster.png")) {
  await sharp("assets/posters/hero-poster.png").resize({ width: 1280 }).jpeg({ quality: 82 }).toFile("assets/og/hero-1280.jpg");
  console.log("encoded og still");
}
