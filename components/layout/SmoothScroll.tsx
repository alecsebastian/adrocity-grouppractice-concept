"use client";
import { useEffect } from "react";

/**
 * Lenis for wheel inertia only. It is loaded on the first wheel event, only for fine
 * pointers and never under reduced motion, so touch devices and first paint pay nothing.
 * Lenis drives the native scroll position, so ScrollTrigger needs no extra wiring.
 */
export function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;
    let destroy = () => {};
    let raf = 0;
    let cancelled = false;
    const start = async () => {
      window.removeEventListener("wheel", start);
      const { default: Lenis } = await import("lenis");
      if (cancelled) return;
      const lenis = new Lenis({ lerp: 0.1, smoothWheel: true });
      const loop = (t: number) => {
        lenis.raf(t);
        raf = requestAnimationFrame(loop);
      };
      raf = requestAnimationFrame(loop);
      destroy = () => {
        cancelAnimationFrame(raf);
        lenis.destroy();
      };
    };
    window.addEventListener("wheel", start, { passive: true, once: true });
    return () => {
      cancelled = true;
      window.removeEventListener("wheel", start);
      destroy();
    };
  }, []);
  return null;
}
