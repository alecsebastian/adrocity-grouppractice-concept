import Link from "next/link";
import { clinicians, getClinician, acceptingLabel } from "@/content/clinicians";
import { SectionHead } from "@/components/ui/SectionHead";
import { Portrait } from "@/components/ui/Portrait";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { AvailabilityStrip } from "@/components/features/AvailabilityStrip";

const featured = getClinician("maya-okafor")!;
const others = ["daniel-reyes", "hannah-lindqvist", "priya-raman", "marcus-bell"].map((s) => getClinician(s)!);

export function TeamPreview() {
  return (
    <section aria-labelledby="team-title" className="section">
      <div className="stage">
        <SectionHead
          eyebrow="The team"
          id="team-title"
          title={<>The people you would <span className="voice">actually see.</span></>}
          lede="Nine licensed clinicians who share an intake team, a peer consultation group every Thursday, and one rule: if we are not the right fit, we say so."
        />

        <div className="bento mt-s9 grid-cols-2 md:grid-cols-6 lg:grid-cols-12 lg:grid-rows-[repeat(2,minmax(0,1fr))]">
          {/* Featured: photo and story side by side, the anchor of the grid. */}
          <Reveal className="card enter-settle group col-span-2 md:col-span-3 lg:col-span-4 lg:row-span-2 !border-0">
            <Portrait name={featured.name} tone={featured.tone} photo={featured.photo} rounded={false} className="h-full min-h-[24rem] w-full !aspect-auto" sizes="(min-width: 64rem) 34vw, 100vw" />
            <div className="glass absolute inset-x-s3 bottom-s3 flex items-center justify-between gap-s3 rounded-[var(--radius-md)] px-s4 py-s3">
              <div>
                <p className="t-body font-[560] leading-tight">{featured.name}</p>
                <p className="t-small text-white/80">{featured.credential}</p>
              </div>
              <span className="rounded-pill bg-accent px-s3 py-s1 t-small font-[520] text-ink">{acceptingLabel[featured.accepting]}</span>
            </div>
          </Reveal>

          <Reveal as="article" aria-labelledby="featured-name" className="card enter-settle col-span-2 flex flex-col p-s4 sm:p-s6 md:col-span-3 md:p-s7 lg:col-span-4 lg:row-span-2">
            <p className="chip chip-light self-start">{featured.role}</p>
            <h3 id="featured-name" className="t-h2 mt-s5">
              <Link href={`/team/${featured.slug}/`} className="decoration-1 underline-offset-[0.15em] hover:underline">{featured.name}</Link>
            </h3>
            <p className="t-small muted mt-s1">{featured.pronouns} · {featured.specialties.slice(0, 3).join(", ")}</p>
            <blockquote className="mt-s5 font-display text-[length:var(--fs-h3)] italic leading-snug text-pretty">
              &ldquo;I am not going to ask you to tell the whole story in the first session, or ever, if you would rather not.&rdquo;
            </blockquote>
            <div className="mt-auto pt-s6">
              <AvailabilityStrip clinician={featured} compact />
              <p className="t-small muted mt-s3">Pick a time and we will hold it while intake calls you.</p>
            </div>
          </Reveal>

          {others.map((c, i) => (
            <Reveal key={c.slug} className="card enter-settle group col-span-1 !border-0 md:col-span-3 lg:col-span-2" style={{ transitionDelay: `${i * 60}ms` }}>
              <Portrait name={c.name} tone={c.tone} photo={c.photo} rounded={false} className="h-full w-full" sizes="(min-width: 64rem) 17vw, 50vw" />
              <Link href={`/team/${c.slug}/`} className="glass absolute inset-x-s2 bottom-s2 rounded-[var(--radius-sm)] px-s3 py-s2 after:absolute after:inset-[-100vh_-100vw_0] after:content-['']">
                <span className="block t-small font-[560] leading-tight">{c.name}</span>
                <span className="block t-small !leading-snug text-white/80">{c.specialties[0]}</span>
              </Link>
            </Reveal>
          ))}
        </div>

        <div className="mt-s7 flex justify-center">
          <ButtonLink href="/team/" variant="primary" icon="arrow">Meet all {clinicians.length}</ButtonLink>
        </div>
      </div>
    </section>
  );
}
