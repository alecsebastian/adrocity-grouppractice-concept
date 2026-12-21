"use client";
import { useEffect, useState, type ComponentType } from "react";

type Still = ComponentType<{ active: boolean; still: boolean; onReady: () => void; stage?: number; orb?: boolean }>;

/** Renders a scene still full-viewport. ?scene=hero|journey&stage=0..2 */
export function PosterStage() {
  const [Scene, setScene] = useState<Still | null>(null);
  const [stage, setStage] = useState(0);
  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    setStage(Number(p.get("stage") ?? 0));
    const which = p.get("scene") ?? "hero";
    const load = which === "journey" ? import("@/components/three/JourneyScene") : import("@/components/three/HeroScene");
    load.then((m) => setScene(() => m.default as unknown as Still));
    document.documentElement.dataset.poster = "1";
  }, []);
  return (
    <div className="fixed inset-0 z-[200] bg-night">
      {Scene ? <Scene active still stage={stage} onReady={() => window.setTimeout(() => (document.body.dataset.ready = "1"), 1200)} /> : null}
    </div>
  );
}
