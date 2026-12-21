"use client";
import { useEffect, useState } from "react";

export type SceneCapability = "pending" | "canvas" | "poster";

/** Session flag set when a live scene ran too slowly; every later scene shows its poster. */
export const SLOW_FLAG = "halden-scenes-slow";

type NavigatorHints = Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };

/** Decides between a live WebGL canvas and the static poster (DESIGN.md 7). */
export function detectCapability(): Exclude<SceneCapability, "pending"> {
  if (typeof window === "undefined") return "poster";
  const params = new URLSearchParams(window.location.search);
  if (params.has("poster")) return "poster";
  if (params.has("canvas")) return "canvas";
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return "poster";
  try {
    if (sessionStorage.getItem(SLOW_FLAG)) return "poster";
  } catch {
    // Storage can be blocked; the frame governor in SceneGate still protects the page.
  }
  const n = navigator as NavigatorHints;
  if (n.connection?.saveData) return "poster";
  if ((n.hardwareConcurrency ?? 8) <= 4) return "poster";
  if (n.deviceMemory !== undefined && n.deviceMemory <= 4) return "poster";
  try {
    const c = document.createElement("canvas");
    if (!c.getContext("webgl2")) return "poster";
  } catch {
    return "poster";
  }
  return "canvas";
}

export function useSceneCapability() {
  const [cap, setCap] = useState<SceneCapability>("pending");
  useEffect(() => setCap(detectCapability()), []);
  return cap;
}
