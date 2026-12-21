// Procedural topographic contours for the locations map. Deterministic, rendered on the server.

function ring(cx: number, cy: number, r: number, seed: number) {
  const pts: string[] = [];
  const n = 64;
  for (let i = 0; i <= n; i++) {
    const t = (i / n) * Math.PI * 2;
    const wobble = 1 + 0.12 * Math.sin(t * 3 + seed) + 0.07 * Math.sin(t * 5 + seed * 1.7) + 0.04 * Math.sin(t * 9 + seed * 0.3);
    pts.push(`${(cx + Math.cos(t) * r * wobble * 1.25).toFixed(1)},${(cy + Math.sin(t) * r * wobble).toFixed(1)}`);
  }
  return `M${pts.join("L")}Z`;
}

const hills = [
  { cx: 640, cy: 150, rings: 9, step: 22, seed: 1.3 },
  { cx: 120, cy: 360, rings: 8, step: 24, seed: 4.1 },
  { cx: 820, cy: 470, rings: 7, step: 26, seed: 2.6 },
  { cx: 360, cy: 80, rings: 5, step: 20, seed: 6.2 },
];

export function ContourMap({ pins }: { pins: { id: string; label: string; x: number; y: number }[] }) {
  return (
    <svg viewBox="0 0 1000 600" className="h-auto w-full" role="img" aria-label="Map of Asheville showing the Downtown and West Asheville offices on either side of the French Broad River">
      <rect width="1000" height="600" fill="var(--color-surface)" />
      {hills.map((h) =>
        Array.from({ length: h.rings }, (_, k) => (
          <path key={`${h.cx}-${k}`} d={ring(h.cx, h.cy, (k + 1) * h.step, h.seed + k * 0.35)} fill="none" stroke="var(--color-line-strong)" strokeOpacity={0.18 + (k % 4 === 3 ? 0.22 : 0)} strokeWidth={k % 4 === 3 ? 1.2 : 0.8} />
        )),
      )}
      <path d="M470 -10 C 455 90, 500 160, 470 250 S 420 380, 455 470 S 520 560, 500 610" fill="none" stroke="var(--color-secondary)" strokeOpacity="0.5" strokeWidth="5" strokeLinecap="round" />
      <text x="488" y="330" className="fill-[var(--color-secondary)] font-sans text-[13px] tracking-[0.14em]" transform="rotate(78 488 330)">FRENCH BROAD RIVER</text>
      {pins.map((p) => (
        <g key={p.id} transform={`translate(${p.x} ${p.y})`}>
          <path d="M0 0 C -14 -18, -14 -34, 0 -40 C 14 -34, 14 -18, 0 0Z" fill="var(--color-ink)" />
          <circle cy="-27" r="5" fill="var(--color-paper)" />
          <text x="20" y="-22" className="fill-[var(--color-ink)] font-sans text-[18px] font-[560]">{p.label}</text>
        </g>
      ))}
    </svg>
  );
}
