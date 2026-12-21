import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

/**
 * Centred section opener: eyebrow chip, display title, lede.
 * Centred because every section opens like a scene title; the content below
 * carries the asymmetry (bento grids), so the page never reads as one left column.
 */
export function SectionHead({
  eyebrow,
  title,
  lede,
  id,
  tone = "light",
  className = "",
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  lede?: ReactNode;
  id: string;
  tone?: "light" | "dark";
  className?: string;
  children?: ReactNode;
  /** @deprecated kept so older call sites compile; index rails were removed. */
  index?: string;
}) {
  return (
    <header className={`mx-auto flex max-w-[48rem] flex-col items-center text-center ${className}`}>
      <Reveal className="enter-settle">
        <span className={`chip ${tone === "dark" ? "glass" : "chip-light"}`}>{eyebrow}</span>
      </Reveal>
      <Reveal as="h2" id={id} className={`t-h1 mt-s5 ${tone === "dark" ? "text-white on-image" : ""}`}>
        <span className="mask-line"><span>{title}</span></span>
      </Reveal>
      {lede ? (
        <Reveal className={`enter-settle t-body-l mt-s5 max-w-[44ch] text-pretty ${tone === "dark" ? "text-white/82" : "muted"}`}>{lede}</Reveal>
      ) : null}
      {children}
    </header>
  );
}
