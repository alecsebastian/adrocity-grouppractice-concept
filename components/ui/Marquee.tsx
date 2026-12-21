"use client";
import { useState } from "react";
import { Icon } from "./Icon";

/**
 * A slow, endless row of names. The list renders twice to close the loop; the copy is hidden
 * from assistive tech. It pauses on hover, and the button pauses it for everyone else
 * (WCAG 2.2.2 Pause, Stop, Hide). Under reduced motion it never moves (globals.css).
 */
export function Marquee({ items, label, itemClassName = "" }: { items: string[]; label: string; itemClassName?: string }) {
  const [paused, setPaused] = useState(false);
  return (
    <div className="flex w-full flex-col items-center gap-s3">
      <div className="marquee w-full max-w-[72rem]" data-paused={paused || undefined}>
        {[0, 1].map((copy) => (
          <ul key={copy} aria-label={copy === 0 ? label : undefined} aria-hidden={copy === 1 || undefined} className="marquee-track gap-s8 pr-s8">
            {items.map((n) => (
              <li key={n} className={`whitespace-nowrap ${itemClassName}`}>{n}</li>
            ))}
          </ul>
        ))}
      </div>
      <button
        type="button"
        onClick={() => setPaused((p) => !p)}
        className="marquee-toggle flex min-h-[2.25rem] items-center gap-s2 rounded-pill px-s3 t-small muted transition-colors duration-[var(--t-hover)] hover:bg-ink/[0.06] hover:text-ink"
      >
        <Icon name={paused ? "play" : "pause"} className="size-[0.9rem]" />
        {paused ? "Play" : "Pause"} the list
      </button>
    </div>
  );
}
