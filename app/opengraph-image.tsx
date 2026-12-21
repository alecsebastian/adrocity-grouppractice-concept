import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import path from "node:path";

export const dynamic = "force-static";
export const alt = "Halden Therapy Collective, Asheville. Find the therapist who fits.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OgImage() {
  const dir = path.join(process.cwd(), "assets");
  const [serif, italic, label, poster] = await Promise.all([
    readFile(path.join(dir, "og/Gambetta-360.ttf")),
    readFile(path.join(dir, "og/Gambetta-Italic-360.ttf")),
    readFile(path.join(dir, "og/InstrumentSans-Cond-520.ttf")),
    readFile(path.join(dir, "og/hero-1280.jpg")).catch(() => null),
  ]);
  const bg = poster ? `data:image/jpeg;base64,${poster.toString("base64")}` : undefined;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", position: "relative", background: "#7f98a6" }}>
        {bg ? <img src={bg} width={1200} height={675} style={{ position: "absolute", top: -24, left: 0, width: 1200, height: 675, objectFit: "cover" }} alt="" /> : null}
        {/* Same reading as the hero: a soft shade behind the centred headline, the meadow left vivid. */}
        <div style={{ position: "absolute", inset: 0, display: "flex", background: "radial-gradient(ellipse 60% 55% at 50% 40%, rgba(40,36,48,0.42), rgba(40,36,48,0) 100%)" }} />
        <div style={{ position: "relative", width: "100%", display: "flex", flexDirection: "column", alignItems: "center", paddingTop: 96, color: "#ffffff" }}>
          <div style={{ display: "flex", fontFamily: "Label", fontSize: 18, letterSpacing: 2.4, padding: "10px 20px", borderRadius: 999, border: "1px solid rgba(255,255,255,0.4)", background: "rgba(255,255,255,0.14)" }}>HALDEN THERAPY COLLECTIVE · ASHEVILLE, NC</div>
          <div style={{ fontFamily: "Serif", fontSize: 104, lineHeight: 1, marginTop: 36, letterSpacing: -3 }}>Find the therapist</div>
          <div style={{ fontFamily: "Italic", fontSize: 104, lineHeight: 1.05, letterSpacing: -3 }}>who fits.</div>
          <div style={{ fontFamily: "Label", fontSize: 16, marginTop: 56, letterSpacing: 1.6, color: "rgba(255,255,255,0.85)" }}>CONCEPT DESIGN BY ADROCITY STUDIOS · FICTIONAL PRACTICE</div>
        </div>
      </div>

    ),
    {
      ...size,
      fonts: [
        { name: "Serif", data: serif, style: "normal", weight: 400 },
        { name: "Italic", data: italic, style: "normal", weight: 400 },
        { name: "Label", data: label, style: "normal", weight: 500 },
      ],
    },
  );
}
