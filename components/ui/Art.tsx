import { getImageProps } from "next/image";
import { artPlaceholders } from "@/lib/art-placeholders";

// Native pixel sizes of the cleaned art (scripts/art.mjs). Used for intrinsic ratio only.
const dims = {
  hero: [1672, 941],
  "hero-mobile": [941, 1672],
  room: [1448, 1086],
  evening: [1672, 941],
  feelings: [1122, 1402],
  matcher: [1672, 941],
  "mod-trauma": [895, 1120],
  "mod-cbt": [1122, 1402],
  "mod-couples": [895, 1120],
  "mod-groups": [895, 1120],
  "mod-teens": [895, 1120],
  "step-1": [1248, 832],
  "step-2": [1248, 832],
  "step-3": [1248, 832],
  "office-downtown": [1152, 864],
  "office-west": [1152, 864],
  breathe: [1672, 941],
  "footer-hills": [1916, 821],
  "team-maya-okafor": [822, 1028],
  "team-daniel-reyes": [822, 1028],
  "team-hannah-lindqvist": [822, 1028],
  "team-priya-raman": [822, 1028],
  "team-marcus-bell": [822, 1028],
  "team-sofia-castellanos": [822, 1028],
} as const;

export type ArtName = keyof typeof dims;
export const hasArt = (n: string): n is ArtName => n in dims;

function sources(name: ArtName, sizes: string) {
  const [width, height] = dims[name];
  const common = { alt: "", width, height, sizes, quality: 80 };
  return {
    avif: getImageProps({ ...common, src: `/img/${name}.avif` }).props.srcSet,
    webp: getImageProps({ ...common, src: `/img/${name}.webp` }).props,
  };
}

/**
 * AVIF with WebP fallback for the generated art. `mobile` swaps in a portrait
 * composition on tall screens, so the figure and sky stay where the layout expects them.
 * Decorative by default (alt=""), because every scene sits behind real text.
 */
export function Art({
  name,
  mobile,
  alt = "",
  sizes = "100vw",
  priority,
  className = "",
  imgClassName = "",
  position,
}: {
  name: ArtName;
  mobile?: ArtName;
  alt?: string;
  sizes?: string;
  priority?: boolean;
  className?: string;
  imgClassName?: string;
  position?: string;
}) {
  const main = sources(name, sizes);
  const tall = mobile ? sources(mobile, "100vw") : null;
  const { webp } = main;
  return (
    <picture className={className}>
      {tall ? <source media="(max-aspect-ratio: 4/5)" type="image/avif" srcSet={tall.avif} sizes="100vw" /> : null}
      {tall ? <source media="(max-aspect-ratio: 4/5)" type="image/webp" srcSet={tall.webp.srcSet} sizes="100vw" /> : null}
      <source type="image/avif" srcSet={main.avif} sizes={sizes} />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={webp.src}
        srcSet={webp.srcSet}
        sizes={sizes}
        width={webp.width}
        height={webp.height}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : undefined}
        decoding={priority ? "sync" : "async"}
        className={imgClassName}
        // The blurred stand-in paints behind the image until it decodes, so nothing flashes blank.
        style={{
          objectPosition: position,
          backgroundImage: artPlaceholders[name] ? `url(${artPlaceholders[name]})` : undefined,
          backgroundSize: "cover",
          backgroundPosition: position ?? "center",
        }}
      />
    </picture>
  );
}
