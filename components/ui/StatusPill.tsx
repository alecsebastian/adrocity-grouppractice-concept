"use client";
import { usePhoneStatus } from "@/hooks/usePhoneStatus";

/** Live phone-hours pill. Fixed min-width placeholder until hydrated so nothing shifts. */
export function StatusPill({ tone = "light", className = "" }: { tone?: "light" | "dark"; className?: string }) {
  const s = usePhoneStatus();
  const text = tone === "dark" ? "text-ink-on-dark" : "text-ink";
  return (
    <span className={`inline-flex min-w-[11.5rem] items-center gap-s2 t-small t-num ${text} ${className}`} role="status" aria-live="polite">
      <span aria-hidden className={`size-[0.5rem] rounded-full ${s ? (s.open ? "bg-open" : "bg-line-strong") : "bg-transparent"}`} />
      <span>{s ? s.short : "Phone hours"}</span>
    </span>
  );
}
