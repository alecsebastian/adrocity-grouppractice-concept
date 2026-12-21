"use client";
import { useEffect, useState } from "react";
import { formatMinutes, zonedNow } from "@/lib/hours";

const fmt = () => formatMinutes(zonedNow().minutes);

/** Practice wall-clock time for the ultrawide marginalia. Renders a neutral label until mounted. */
export function LocalClock() {
  const [t, setT] = useState<string | null>(null);
  useEffect(() => {
    setT(fmt());
    const id = window.setInterval(() => setT(fmt()), 30_000);
    return () => window.clearInterval(id);
  }, []);
  return <span className="t-num">{t ?? "Local time"}</span>;
}
