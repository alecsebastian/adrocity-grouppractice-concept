"use client";
import { useEffect, useRef, useState } from "react";

/** One-shot or continuous visibility for entrances and pausing canvases. */
export function useInView<T extends Element>(opts: { rootMargin?: string; once?: boolean; threshold?: number } = {}) {
  const { rootMargin = "0px 0px -12% 0px", once = true, threshold = 0 } = opts;
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setInView(true);
          if (once) io.disconnect();
        } else if (!once) setInView(false);
      },
      { rootMargin, threshold },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [rootMargin, once, threshold]);
  return { ref, inView };
}
