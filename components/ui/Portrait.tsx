import { Art, hasArt } from "./Art";

// Placeholder fields drawn from the same golden-hour palette as the photos. [sky, ridge]
const tones = [
  ["#f2c9a0", "#6f8c9c"],
  ["#d9e3c6", "#56705a"],
  ["#f0d2b8", "#8a6f86"],
  ["#c9dbe6", "#4f6b7c"],
] as const;

/**
 * Clinician portrait, 4:5, rounded. With `photo` (an art name, see scripts/art.mjs) it shows the
 * photo at full colour. Without it, a designed stand-in: a dusk field, a ridge and initials,
 * so a missing photo still sits comfortably beside real ones.
 */
export function Portrait({ name, tone = 0, photo, className = "", sizes = "(min-width: 64rem) 22rem, 60vw", rounded = true }: { name: string; tone?: 0 | 1 | 2 | 3; photo?: string; className?: string; sizes?: string; rounded?: boolean }) {
  const [sky, ridge] = tones[tone];
  const initials = name
    .replace(/^Dr\.\s*/, "")
    .split(" ")
    .map((p) => p[0])
    .slice(0, 2)
    .join("");
  return (
    <div className={`relative aspect-[4/5] overflow-hidden [container-type:inline-size] ${rounded ? "rounded-[var(--radius-md)]" : ""} ${className}`} style={{ background: `linear-gradient(180deg, ${sky} 0%, color-mix(in srgb, ${sky} 60%, ${ridge}) 62%, ${ridge} 100%)` }}>
      {photo && hasArt(photo) ? (
        <Art name={photo} sizes={sizes} className="absolute inset-0" imgClassName="size-full object-cover object-[50%_22%] transition-transform duration-[900ms] ease-[var(--ease-settle)] group-hover:scale-[1.03]" />
      ) : (
        <>
          <svg viewBox="0 0 100 125" preserveAspectRatio="none" className="absolute inset-0 size-full" aria-hidden>
            <path d="M0 80 C18 72 30 76 44 70 S72 62 100 68 V125 H0Z" fill={ridge} opacity="0.4" />
            <path d="M0 92 C20 86 38 90 56 84 S84 80 100 86 V125 H0Z" fill={ridge} opacity="0.7" />
          </svg>
          <span aria-hidden className="absolute inset-x-0 top-[30%] text-center font-display italic font-[340] leading-none tracking-[-0.02em] text-white/95" style={{ fontSize: "clamp(0.9rem, 36cqw, 7rem)" }}>
            {initials}
          </span>
        </>
      )}
    </div>
  );
}
