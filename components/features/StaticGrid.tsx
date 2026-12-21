import type { Clinician } from "@/content/clinicians";
import { ClinicianCard } from "./ClinicianCard";

export const gridClass = "grid grid-cols-1 gap-x-[var(--gutter)] gap-y-s8 sm:grid-cols-2 xl:grid-cols-3";

/** Same markup as the animated grid, used until framer-motion has loaded. */
export function StaticGrid({ list }: { list: Clinician[] }) {
  return (
    <ul className={gridClass}>
      {list.map((c) => (
        <li key={c.slug}>
          <ClinicianCard c={c} headingLevel={2} />
        </li>
      ))}
    </ul>
  );
}
