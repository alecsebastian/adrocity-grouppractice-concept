import { getImageProps } from "next/image";

/**
 * Art-directed poster: landscape and portrait renders of the same scene.
 * The portrait render is taller than any portrait screen, so it anchors near the top
 * to keep the whole arch in view (see .hero-poster in globals.css).
 */
export function HeroPoster({ name = "hero", focal = "66% 46%" }: { name?: string; focal?: string }) {
  const common = { alt: "", sizes: "100vw", quality: 80, priority: true } as const;
  const land = (ext: string) => getImageProps({ ...common, width: 3840, height: 2160, src: `/img/${name}-poster.${ext}` }).props;
  const port = (ext: string) => getImageProps({ ...common, width: 1920, height: 4160, src: `/img/${name}-poster-portrait.${ext}` }).props;
  const webp = land("webp");
  return (
    <picture>
      <source media="(max-aspect-ratio: 1/1)" type="image/avif" srcSet={port("avif").srcSet} sizes="100vw" />
      <source media="(max-aspect-ratio: 1/1)" type="image/webp" srcSet={port("webp").srcSet} sizes="100vw" />
      <source type="image/avif" srcSet={land("avif").srcSet} sizes="100vw" />
      {/* eslint-disable-next-line jsx-a11y/alt-text, @next/next/no-img-element */}
      <img {...webp} alt="" className="hero-poster absolute inset-0 size-full object-cover" style={{ ["--focal" as string]: focal }} />
    </picture>
  );
}
