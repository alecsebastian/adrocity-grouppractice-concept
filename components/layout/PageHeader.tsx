import Link from "next/link";
import type { ReactNode } from "react";
import { Art, type ArtName } from "@/components/ui/Art";

/**
 * Inner-page opener, in the same language as the home sections: a framed scene
 * (when `art` is given) with a centred breadcrumb chip, display title and lede.
 */
export function PageHeader({ crumbs, title, lede, aside, art }: { crumbs: { href?: string; label: string }[]; title: ReactNode; lede?: ReactNode; aside?: ReactNode; art?: ArtName }) {
  const dark = Boolean(art);
  const body = (
    <div className={`intro flex flex-col items-center px-s5 text-center ${dark ? "pb-s9 pt-[9rem] md:pb-s10 md:pt-[11rem]" : "pb-s8 pt-[calc(var(--header-h)+3.5rem)]"}`}>
      <nav aria-label="Breadcrumb" className={`chip enter-settle !gap-0 before:!hidden ${dark ? "glass" : "chip-light"}`}>
        <ol className="flex flex-wrap items-center gap-s2">
          {crumbs.map((c, i) => (
            <li key={c.label} className="flex items-center gap-s2">
              {i > 0 ? <span aria-hidden className="opacity-60">/</span> : null}
              {c.href ? (
                <Link href={c.href} className="hover:underline underline-offset-[0.3em]">{c.label}</Link>
              ) : (
                <span aria-current="page">{c.label}</span>
              )}
            </li>
          ))}
        </ol>
      </nav>
      <h1 className={`t-display mt-s6 max-w-[18ch] ${dark ? "on-image" : ""}`}>
        <span className="mask-line"><span>{title}</span></span>
      </h1>
      {lede ? <div className={`enter-settle t-body-l mt-s5 max-w-[46ch] text-pretty ${dark ? "on-image text-white/88" : "muted"}`}>{lede}</div> : null}
      {aside ? <div className="mt-s6">{aside}</div> : null}
    </div>
  );
  if (!art) return <header>{body}</header>;
  return (
    <header data-header-dark data-tone="dark" className="pt-[var(--inset)]">
      <div className="panel bg-night text-white">
        <Art name={art} priority className="scene-img drift" sizes="100vw" />
        <div aria-hidden className="scrim bg-[linear-gradient(180deg,rgb(14_20_24/0.48)_0%,rgb(14_20_24/0.4)_45%,rgb(14_20_24/0.58)_100%)]" />
        <div aria-hidden className="scrim opacity-[0.06] mix-blend-soft-light" style={{ backgroundImage: "var(--grain)" }} />
        {body}
      </div>
    </header>
  );
}
