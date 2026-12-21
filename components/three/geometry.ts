import * as THREE from "three";

/** Arch opening: rectangle of `rectHeight` from `bottom`, topped by a semicircle. */
export function archShape(cx: number, bottom: number, width: number, rectHeight: number) {
  const r = width / 2;
  const p = new THREE.Path();
  p.moveTo(cx - r, bottom);
  p.lineTo(cx + r, bottom);
  p.lineTo(cx + r, bottom + rectHeight);
  p.absarc(cx, bottom + rectHeight, r, 0, Math.PI, false);
  p.lineTo(cx - r, bottom);
  return p;
}

/** Soft plaster noise for a bump map, generated once on a canvas. */
export function plasterBump(size = 512) {
  const c = document.createElement("canvas");
  c.width = c.height = size;
  const g = c.getContext("2d")!;
  const img = g.createImageData(size, size);
  let seed = 7;
  const rand = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  for (let i = 0; i < size * size; i++) {
    const v = 118 + rand() * 20;
    img.data[i * 4] = img.data[i * 4 + 1] = img.data[i * 4 + 2] = v;
    img.data[i * 4 + 3] = 255;
  }
  g.putImageData(img, 0, 0);
  g.filter = "blur(1.2px)";
  g.drawImage(c, 0, 0);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(0.5, 0.5);
  return t;
}

/** Lathe profiles for the two sill vessels. */
export function vesselProfile(kind: "cup" | "vase") {
  const pts: [number, number][] =
    kind === "cup"
      ? [[0, 0], [0.07, 0], [0.085, 0.01], [0.095, 0.06], [0.1, 0.13], [0.102, 0.15], [0.094, 0.15], [0.09, 0.03], [0, 0.03]]
      : [[0, 0], [0.06, 0], [0.075, 0.02], [0.085, 0.09], [0.075, 0.17], [0.032, 0.25], [0.026, 0.3], [0.034, 0.315], [0.02, 0.315], [0.018, 0.26], [0, 0.26]];
  return pts.map(([x, y]) => new THREE.Vector2(x, y));
}

/** Flat wall slab with world-space UVs so the plaster texture lines up with extruded pieces. */
export function slabGeometry(x: number, y: number, w: number, h: number) {
  const g = new THREE.PlaneGeometry(w, h);
  g.translate(x, y, 0);
  const pos = g.attributes.position;
  const uv = g.attributes.uv;
  for (let i = 0; i < pos.count; i++) uv.setXY(i, pos.getX(i), pos.getY(i));
  uv.needsUpdate = true;
  return g;
}
