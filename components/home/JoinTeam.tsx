import { practice } from "@/content/practice";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

const points = [
  { k: "Billing and credentialing", v: "We handle insurance panels, claims and denials. You see the report, not the hold music." },
  { k: "A real intake team", v: "Clients arrive matched and verified. Your first session starts with the work, not paperwork." },
  { k: "Paid consultation", v: "One protected hour each week with peers, on the clock, for the hard cases." },
];

export function JoinTeam() {
  return (
    <section aria-labelledby="join-title" className="pb-s9 lg:pb-s10">
      <div className="stage">
        {/* The one full-accent surface on the page: it speaks to a different reader (clinicians). */}
        <Reveal className="enter-settle relative overflow-hidden rounded-[var(--radius-lg)] bg-accent px-s5 py-s8 text-center md:px-s8 lg:py-s9">
          <span className="chip bg-white/60 text-ink">Join the team</span>
          <h2 id="join-title" className="t-h1 mx-auto mt-s5 max-w-[22ch]">
            Clinicians: bring your caseload, <span className="voice">leave the admin to us.</span>
          </h2>
          <dl className="mx-auto mt-s8 grid max-w-[60rem] gap-s2 text-left md:grid-cols-3">
            {points.map((p) => (
              <div key={p.k} className="rounded-[var(--radius-md)] bg-white/55 p-s5">
                <dt className="t-body font-[560]">{p.k}</dt>
                <dd className="t-small mt-s2 text-ink/75 text-pretty">{p.v}</dd>
              </div>
            ))}
          </dl>
          <ButtonLink href={`mailto:${practice.email.replace("hello", "careers")}?subject=Joining%20Halden`} variant="primary" icon="arrow" className="mt-s7">
            See open roles
          </ButtonLink>
        </Reveal>
      </div>
    </section>
  );
}
