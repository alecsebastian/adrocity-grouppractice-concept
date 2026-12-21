"use client";
import { useEffect, useRef, useState, type ComponentType, type ReactNode } from "react";
import { SLOW_FLAG, useSceneCapability } from "@/hooks/useSceneCapability";

export type GatedSceneProps = { active: boolean; onReady?: () => void };

// Frame governor: if the live scene's median frame is slower than this, it costs the page
// responsiveness, so it hands back to the poster for the rest of the session.
// Sampling ends after 90 frames or 1.5 s (at least 8 frames), so a slow device is caught quickly.
const GOVERNOR_FRAMES = 90;
const GOVERNOR_WINDOW_MS = 1500;
const GOVERNOR_MIN_FRAMES = 8;
const GOVERNOR_MAX_MS = 40;

function afterLoadIdle(): Promise<void> {
  return new Promise((resolve) => {
    const idle = () => {
      if (typeof window.requestIdleCallback === "function") window.requestIdleCallback(() => resolve(), { timeout: 2500 });
      else setTimeout(resolve, 200);
    };
    if (document.readyState === "complete") idle();
    else window.addEventListener("load", idle, { once: true });
  });
}

/**
 * Poster first, canvas when it is worth it. Lazy-loads the scene module when
 * within one viewport, pauses rendering offscreen, and fades the canvas in
 * only after its first frame so there is never a blank flash.
 */
export function SceneGate<P extends GatedSceneProps>({
  load,
  poster,
  sceneProps,
  className = "",
  onCapability,
  hidePosterWhenReady = false,
}: {
  load: () => Promise<{ default: ComponentType<P> }>;
  poster: ReactNode;
  sceneProps?: Omit<P, keyof GatedSceneProps>;
  className?: string;
  onCapability?: (c: "canvas" | "poster") => void;
  hidePosterWhenReady?: boolean;
}) {
  const cap = useSceneCapability();
  const wrap = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);
  const [visible, setVisible] = useState(false);
  const [Scene, setScene] = useState<ComponentType<P> | null>(null);
  const [ready, setReady] = useState(false);
  const [slow, setSlow] = useState(false);

  useEffect(() => {
    if (!ready || !visible || slow) return;
    if (new URLSearchParams(window.location.search).has("canvas")) return; // QA override keeps the canvas
    const gaps: number[] = [];
    let last = 0;
    let first = 0;
    let id = 0;
    const tick = (t: number) => {
      if (last) gaps.push(t - last);
      else first = t;
      last = t;
      const windowDone = t - first >= GOVERNOR_WINDOW_MS && gaps.length >= GOVERNOR_MIN_FRAMES;
      if (gaps.length < GOVERNOR_FRAMES && !windowDone) {
        id = requestAnimationFrame(tick);
        return;
      }
      const median = [...gaps].sort((a, b) => a - b)[gaps.length >> 1];
      if (median > GOVERNOR_MAX_MS) {
        setSlow(true);
        try {
          sessionStorage.setItem(SLOW_FLAG, "1");
        } catch {
          // Storage blocked: this scene still falls back; others will measure for themselves.
        }
      }
    };
    id = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(id);
  }, [ready, visible, slow]);

  useEffect(() => {
    if (cap !== "pending") onCapability?.(cap);
  }, [cap, onCapability]);

  useEffect(() => {
    const el = wrap.current;
    if (!el || cap !== "canvas") return;
    const nearIO = new IntersectionObserver(([e]) => e.isIntersecting && setNear(true), { rootMargin: "100% 0px" });
    const visIO = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { rootMargin: "0px" });
    nearIO.observe(el);
    visIO.observe(el);
    return () => {
      nearIO.disconnect();
      visIO.disconnect();
    };
  }, [cap]);

  useEffect(() => {
    if (!near || Scene) return;
    let alive = true;
    // The poster already shows the scene, so the canvas waits until the page has loaded and
    // the main thread is idle: hydration and first input always come first.
    afterLoadIdle()
      .then(load)
      .then((m) => alive && setScene(() => m.default));
    return () => {
      alive = false;
    };
  }, [near, Scene, load]);

  return (
    <div ref={wrap} className={`absolute inset-0 ${className}`}>
      <div className={`absolute inset-0 transition-opacity duration-[600ms] ${hidePosterWhenReady && ready && !slow ? "opacity-0" : ""}`}>{poster}</div>
      {Scene && !slow ? (
        <div className={`absolute inset-0 transition-opacity duration-[600ms] ease-[var(--ease-settle)] ${ready ? "opacity-100" : "opacity-0"}`}>
          <Scene {...({ ...sceneProps, active: visible, onReady: () => setReady(true) } as P)} />
        </div>
      ) : null}
    </div>
  );
}
