import { locations, telehealth, practice } from "@/content/practice";
import { SectionHead } from "@/components/ui/SectionHead";
import { Reveal } from "@/components/ui/Reveal";
import { Art, type ArtName } from "@/components/ui/Art";
import { Icon } from "@/components/ui/Icon";
import { ButtonLink } from "@/components/ui/Button";
import { StatusPill } from "@/components/ui/StatusPill";

const art: Record<string, ArtName> = { downtown: "office-downtown", west: "office-west" };

export function Locations() {
  return (
    <section id="locations" aria-labelledby="loc-title" className="section scroll-mt-[4.5rem]">
      <div className="stage">
        <SectionHead
          eyebrow="Locations and telehealth"
          id="loc-title"
          title={<>Come in, or log on from <span className="voice">anywhere in North Carolina.</span></>}
        />

        <div className="bento mt-s9 grid-cols-1 md:grid-cols-6 lg:grid-cols-12">
          {locations.map((l, i) => (
            <Reveal key={l.id} as="article" className={`card drift group flex min-h-[30rem] flex-col justify-end !border-0 p-s3 md:p-s4 ${i === 0 ? "md:col-span-6 lg:col-span-7" : "md:col-span-6 lg:col-span-5"}`}>
              <Art name={art[l.id]} className="scene-img" imgClassName="transition-transform duration-[1200ms] ease-[var(--ease-settle)] group-hover:scale-[1.03]" sizes={i === 0 ? "(min-width: 64rem) 58vw, 100vw" : "(min-width: 64rem) 42vw, 100vw"} />
              <div aria-hidden className="scrim bg-[linear-gradient(180deg,transparent_35%,rgb(10_16_14/0.5)_62%,rgb(10_16_14/0.7)_100%)]" />
              <div className="glass-dark rounded-[var(--radius-md)] p-s5">
                <div className="flex flex-wrap items-start justify-between gap-s4">
                  <div>
                    <h3 className="t-h3">{l.name}</h3>
                    <address className="mt-s1 not-italic t-small text-white/85">{l.address.join(", ")}</address>
                  </div>
                  <a
                    className="flex min-h-tap items-center gap-s2 rounded-pill bg-white px-s4 t-small font-[540] text-ink transition-colors hover:bg-white/85"
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(l.mapsQuery)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Icon name="pin" className="size-[1rem]" /> Directions<span className="sr-only"> to {l.name} (opens in a new tab)</span>
                  </a>
                </div>
                <p className="t-small mt-s3 text-white/80 text-pretty">{l.detail} {l.access}</p>
              </div>
            </Reveal>
          ))}

          <Reveal className="card enter-settle flex flex-col p-s6 md:col-span-3 md:p-s7 lg:col-span-5">
            <span className="grid size-[3rem] place-items-center rounded-full bg-accent-wash text-accent-ink"><Icon name="video" className="size-[1.35rem]" /></span>
            <h3 className="t-h2 mt-s5">{telehealth.name}</h3>
            <p className="t-body muted mt-s3 text-pretty">{telehealth.detail}</p>
            <ul className="mt-auto flex flex-wrap gap-s2 pt-s6">
              {telehealth.needs.map((n) => (
                <li key={n} className="rounded-pill bg-surface px-s3 py-s2 t-small">{n}</li>
              ))}
            </ul>
          </Reveal>

          <Reveal className="card enter-settle flex flex-col !border-transparent bg-ink p-s6 text-white md:col-span-3 md:p-s7 lg:col-span-7">
            <p className="t-label text-white/65">Phone hours</p>
            <a href={practice.phoneHref} className="mt-s4 font-display text-[clamp(2.25rem,1.4rem+2.6vw,4rem)] font-[340] leading-none tracking-[-0.02em] t-num hover:underline decoration-1 underline-offset-[0.12em]">{practice.phone}</a>
            <p className="t-body mt-s4 text-white/75">{practice.hours.label}</p>
            <div className="mt-auto flex flex-wrap items-center justify-between gap-s4 pt-s7">
              <StatusPill tone="dark" />
              <ButtonLink href={`mailto:${practice.email}`} tone="dark" variant="secondary" icon="arrow">Email us instead</ButtonLink>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
