import Link from "next/link";
import { acceptingLabel, modalityLabels, type Clinician } from "@/content/clinicians";
import { Portrait } from "@/components/ui/Portrait";

export function ClinicianCard({ c, headingLevel = 3 }: { c: Clinician; headingLevel?: 2 | 3 }) {
  const H = headingLevel === 2 ? "h2" : "h3";
  return (
    <article className="card group flex h-full flex-col p-s2 transition-[box-shadow,border-color] duration-[var(--t-state)] hover:border-line-strong/40 hover:shadow-float">
      <Portrait name={c.name} tone={c.tone} photo={c.photo} className="w-full" sizes="(min-width: 64rem) 22vw, (min-width: 48rem) 45vw, 100vw" />
      <div className="flex flex-1 flex-col px-s3 pb-s3">
      <div className="mt-s4 flex items-baseline justify-between gap-s3">
        <H className="t-h3">
          <Link href={`/team/${c.slug}/`} className="after:absolute after:inset-0 focus-visible:outline-none [&:focus-visible]:after:outline [&:focus-visible]:after:outline-2 [&:focus-visible]:after:outline-offset-4 [&:focus-visible]:after:outline-focus">
            {c.name}
          </Link>
        </H>
        <span className="t-small muted shrink-0">{c.credential}</span>
      </div>
      <p className="t-small muted mt-s1">{c.pronouns} · {c.specialties.slice(0, 2).join(", ")}</p>
      <p className="t-small mt-s3 text-pretty">{c.summary}</p>
      <div className="mt-auto flex flex-wrap items-center gap-x-s4 gap-y-s1 pt-s4 t-small">
        <span className={`inline-flex items-center gap-s2 ${c.accepting === "waitlist" ? "muted" : ""}`}>
          <span aria-hidden className={`size-[0.45rem] rounded-full ${c.accepting === "yes" ? "bg-open" : c.accepting === "limited" ? "bg-accent" : "bg-line-strong"}`} />
          {acceptingLabel[c.accepting]}
        </span>
        <span className="muted">{c.modalities.slice(0, 2).map((m) => modalityLabels[m]).join(", ")}</span>
      </div>
      </div>
    </article>
  );
}
