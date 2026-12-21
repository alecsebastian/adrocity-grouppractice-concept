// Static-export image loader. scripts/images.mjs writes `<name>-<width>.<ext>`
// for each width below; this picks the nearest generated width at or above the request.
const widths = [640, 960, 1280, 1920, 2560, 3840];

export default function imageLoader({ src, width }: { src: string; width: number; quality?: number }) {
  if (!src.startsWith("/img/")) return src;
  const w = widths.find((x) => x >= width) ?? widths[widths.length - 1];
  return src.replace(/\.(avif|webp|jpg|png)$/, (ext) => `-${w}${ext}`);
}
