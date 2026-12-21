"use client";
import { useEffect, useRef } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

type NavigatorHints = Navigator & { connection?: { saveData?: boolean } };

/**
 * A muted, looping clip that behaves like a still until it can move. The poster paints first,
 * the file is only fetched when needed, and it never plays under reduced motion or Save-Data.
 *
 * `hover` (default): plays only while its host link or card is pointed at or focused, so motion
 * never starts on its own (WCAG 2.2.2 Pause, Stop, Hide). `inView`: plays while visible; only for
 * a clip that sits beside its own pause control.
 * Decorative: the surrounding text carries the meaning, so it is hidden from assistive tech.
 */
export function SceneVideo({ src, poster, className = "", mode = "hover" }: { src: string; poster: string; className?: string; mode?: "hover" | "inView" }) {
  const ref = useRef<HTMLVideoElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (reduced || (navigator as NavigatorHints).connection?.saveData) {
      v.pause();
      return;
    }
    const play = () => {
      if (!v.getAttribute("src")) v.setAttribute("src", src);
      v.play().catch(() => {});
    };
    const stop = () => v.pause();

    if (mode === "hover") {
      const host = (v.closest("a, button, [data-video-host]") as HTMLElement | null) ?? v;
      const out = (e: FocusEvent) => { if (!host.contains(e.relatedTarget as Node)) stop(); };
      host.addEventListener("pointerenter", play);
      host.addEventListener("pointerleave", stop);
      host.addEventListener("focusin", play);
      host.addEventListener("focusout", out);
      return () => {
        host.removeEventListener("pointerenter", play);
        host.removeEventListener("pointerleave", stop);
        host.removeEventListener("focusin", play);
        host.removeEventListener("focusout", out);
      };
    }

    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? play() : stop()), { rootMargin: "200px 0px" });
    io.observe(v);
    return () => io.disconnect();
  }, [reduced, src, mode]);

  return <video ref={ref} aria-hidden muted loop playsInline preload="none" poster={poster} className={className} />;
}
