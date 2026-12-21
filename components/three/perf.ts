import { useEffect, useRef } from "react";

type Disposable = { dispose: () => void };

/** Device pixel ratio clamped to [1, 2] and capped by pixel budget (DESIGN.md 7). */
export function maxDprFor(w: number, h: number) {
  const native = Math.min(2, Math.max(1, window.devicePixelRatio || 1));
  const budget = 2560 * 1440 * 1.5;
  const capped = Math.sqrt(budget / (w * h));
  return Math.max(1, Math.min(native, capped));
}

/** Dispose GPU resources created outside of R3F's JSX, once, on unmount. */
export function useDisposeOnUnmount(items: Disposable[]) {
  const latest = useRef(items);
  latest.current = items;
  useEffect(() => () => latest.current.forEach((i) => i.dispose()), []);
}
