"use client";
import { usePhoneStatus } from "@/hooks/usePhoneStatus";
import { practice } from "@/content/practice";

export function FooterStatus() {
  const s = usePhoneStatus();
  return (
    <div className="mt-s5 t-small t-num muted" aria-live="polite">
      <p className="min-h-[3em]">{s ? `${s.long.replace(/\.?$/, ".")} ${s.nextIntake}.` : practice.hours.label}</p>
      <p className="mt-s2">{practice.responseCommitment}</p>
    </div>
  );
}
