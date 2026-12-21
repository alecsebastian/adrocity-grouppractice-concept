"use client";
import { useEffect, useState } from "react";
import { Icon } from "./Icon";

/**
 * Previous / next for a horizontal `.snap-row`. The row still scrolls by touch, trackpad and
 * keyboard on its own; these buttons are for mouse users and say when an end is reached.
 */
export function RowNav({ target, label, tone = "dark" }: { target: string; label: string; tone?: "light" | "dark" }) {
  const [edge, setEdge] = useState({ start: true, end: false });

  useEffect(() => {
    const row = document.getElementById(target);
    if (!row) return;
    const on = () => setEdge({ start: row.scrollLeft < 8, end: row.scrollLeft + row.clientWidth > row.scrollWidth - 8 });
    on();
    row.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      row.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
    };
  }, [target]);

  const go = (dir: 1 | -1) => {
    const row = document.getElementById(target);
    if (!row) return;
    const card = row.firstElementChild as HTMLElement | null;
    const step = card ? card.offsetWidth + parseFloat(getComputedStyle(row).columnGap || "0") : row.clientWidth * 0.8;
    row.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  const btn = `grid size-[3rem] place-items-center rounded-full transition-[background-color,opacity] duration-[var(--t-hover)] disabled:opacity-35 disabled:cursor-default ${
    tone === "dark" ? "glass hover:enabled:bg-white/24" : "border border-line-strong/60 bg-raised hover:enabled:border-ink"
  }`;

  return (
    <div className="flex gap-s2" role="group" aria-label={label}>
      <button type="button" className={btn} aria-controls={target} aria-label="Previous" disabled={edge.start} onClick={() => go(-1)}>
        <Icon name="arrow" className="size-[1.1rem] rotate-180" />
      </button>
      <button type="button" className={btn} aria-controls={target} aria-label="Next" disabled={edge.end} onClick={() => go(1)}>
        <Icon name="arrow" className="size-[1.1rem]" />
      </button>
    </div>
  );
}
