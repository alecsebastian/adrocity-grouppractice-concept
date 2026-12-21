"use client";
import { useMemo } from "react";
import type { Clinician } from "@/content/clinicians";
import { weekOfSlots, type Slot } from "@/lib/availability";
import { useMounted } from "@/hooks/useMounted";
import { useConsultDraft } from "@/components/layout/ConsultDraft";

const dayNames: Record<string, string> = { Mon: "Monday", Tue: "Tuesday", Wed: "Wednesday", Thu: "Thursday", Fri: "Friday" };

/**
 * A week of fictional openings. Hover highlights, click prefills the consult form.
 * Rendered after hydration because it depends on today's date.
 */
export function AvailabilityStrip({ clinician, onPick, compact = false }: { clinician: Clinician; onPick?: (s: Slot) => void; compact?: boolean }) {
  const mounted = useMounted();
  const { setDraft } = useConsultDraft();
  const days = useMemo(() => (mounted ? weekOfSlots(clinician) : []), [mounted, clinician]);
  const open = days.reduce((n, d) => n + d.slots.filter((s) => !s.taken).length, 0);

  const pick = (s: Slot) => {
    if (onPick) return onPick(s);
    setDraft({ clinicianSlug: clinician.slug, slot: s.id, slotLabel: `${dayNames[s.day]} ${s.date}, ${s.label}` });
  };

  return (
    <div>
      <div className="flex items-baseline justify-between gap-s4">
        <p className="t-label muted">Openings this week</p>
        <p className="t-small t-num muted" aria-live="polite">{mounted ? (open ? `${open} open` : clinician.accepting === "waitlist" ? "Waitlist only" : "Full this week") : "\u00a0"}</p>
      </div>
      <div className="mt-s3 grid grid-cols-5 gap-s1" role="group" aria-label={`Openings with ${clinician.name}`}>
        {(mounted ? days : Array.from({ length: 5 }, (_, i) => ({ dateKey: String(i), day: "", date: "", slots: [] as Slot[] }))).map((d) => (
          <div key={d.dateKey} className="flex flex-col gap-s1">
            <p className="t-label t-num pb-s1 text-center muted">
              {d.day ? (
                <>
                  <abbr title={dayNames[d.day]} className="no-underline">{d.day}</abbr> {d.date}
                </>
              ) : (
                "\u00a0"
              )}
            </p>
            {mounted ? (
              d.slots.length ? (
                d.slots.slice(0, compact ? 2 : 4).map((s) =>
                  s.taken ? (
                    <span key={s.id} className="flex min-h-tap items-center justify-center rounded-sm border border-dashed border-line t-small t-num text-ink-muted line-through decoration-line-strong" aria-label={`${dayNames[s.day]} ${s.label}, taken`}>
                      {s.label.replace(" ", "\u00a0")}
                    </span>
                  ) : (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => pick(s)}
                      aria-label={`Request ${dayNames[s.day]} ${s.date} at ${s.label} with ${clinician.firstName}`}
                      className="flex min-h-tap items-center justify-center rounded-sm border border-line-strong bg-raised t-small t-num transition-colors duration-[var(--t-hover)] ease-[var(--ease-respond)] hover:border-accent-ink hover:bg-accent-wash active:bg-ink active:text-paper"
                    >
                      {s.label.replace(" ", "\u00a0")}
                    </button>
                  ),
                )
              ) : (
                <span className="flex min-h-tap items-center justify-center t-small muted">None</span>
              )
            ) : (
              <span className="min-h-tap rounded-sm bg-surface" />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
