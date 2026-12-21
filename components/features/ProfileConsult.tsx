"use client";
import { useEffect, useRef, useState } from "react";
import type { Clinician } from "@/content/clinicians";
import { useConsultDraft } from "@/components/layout/ConsultDraft";
import { AvailabilityStrip } from "./AvailabilityStrip";
import { ConsultForm, type ConsultPrefill } from "./ConsultForm";

/** Availability strip and consult form wired together on a profile page. */
export function ProfileConsult({ c }: { c: Clinician }) {
  const { draft, nonce } = useConsultDraft();
  const [prefill, setPrefill] = useState<ConsultPrefill>({ clinicianSlug: c.slug });
  const form = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!nonce) return;
    setPrefill({ ...draft, clinicianSlug: draft.clinicianSlug ?? c.slug });
    form.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [nonce]); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <div className="grid gap-s8">
      <AvailabilityStrip clinician={c} />
      <div ref={form} id="consult" className="scroll-mt-[calc(var(--header-h-compact)+1.5rem)] border-t border-line pt-s6">
        <ConsultForm prefill={prefill} />
      </div>
    </div>
  );
}
