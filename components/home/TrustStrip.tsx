import { insurers } from "@/content/insurers";
import { practice, locations } from "@/content/practice";
import { InsuranceChecker } from "@/components/features/InsuranceChecker";
import { SectionHead } from "@/components/ui/SectionHead";
import { Reveal } from "@/components/ui/Reveal";
import { Icon } from "@/components/ui/Icon";
import { Marquee } from "@/components/ui/Marquee";

const tile = "card enter-settle flex flex-col p-s6 md:p-s7";

export function TrustStrip() {
  return (
    <section id="trust" aria-labelledby="trust-title" className="section scroll-mt-[5rem]">
      <div className="stage">
        <SectionHead
          eyebrow="At a glance"
          id="trust-title"
          title={<>The practical bits, <span className="voice">up front.</span></>}
          lede="Cost, insurance, where and how fast. The things people want to know before they pick up the phone."
        />

        {/* In-network row: the "trusted by" band, set as type because we show plans, not logos. */}
        <Reveal className="enter-settle mt-s8 flex flex-col items-center gap-s4">
          <p className="t-label muted">In network with</p>
          {/* A slow marquee (inspo: the press strip), with its own pause control. */}
          <Marquee
            label="Insurance plans we are in network with"
            items={Object.values(insurers)}
            itemClassName="font-display text-[length:var(--fs-h3)] font-[420] tracking-[-0.01em] text-ink/70"
          />
        </Reveal>

        <div className="bento mt-s8 grid-cols-1 md:grid-cols-6 lg:grid-cols-12">
          <Reveal className={`${tile} md:col-span-6 lg:col-span-5 lg:row-span-2`}>
            <p className="chip chip-light self-start">Insurance</p>
            <p className="t-h2 mt-s5">Will my plan <span className="voice">work here?</span></p>
            <p className="t-body muted mt-s3 max-w-[38ch] text-pretty">Type your insurer. We will tell you straight away, and check your exact benefits before the first session.</p>
            <div className="mt-auto pt-s6">
              <InsuranceChecker label="Your insurance plan" />
            </div>
          </Reveal>

          <Reveal className={`${tile} !border-transparent bg-accent md:col-span-3 lg:col-span-4`}>
            <p className="t-label text-ink/70">How fast</p>
            <p className="mt-auto pt-s6 font-display text-[clamp(3.5rem,2rem+4vw,5.5rem)] font-[340] leading-[0.9] tracking-[-0.03em]">1 day</p>
            <p className="t-small mt-s3 max-w-[30ch] text-ink/80 text-pretty">{practice.responseCommitment}</p>
          </Reveal>

          <Reveal className={`${tile} md:col-span-3 lg:col-span-3`}>
            <p className="t-label muted">Licensed in NC</p>
            <p className="mt-auto pt-s6 t-h3">PsyD, LCSW, LMFT, LPC and LCAS</p>
            <p className="t-small muted mt-s3 text-pretty">Every clinician meets in peer consultation each week.</p>
          </Reveal>

          <Reveal className={`${tile} md:col-span-3 lg:col-span-3`}>
            <p className="t-label muted">Where</p>
            <ul className="mt-auto flex flex-wrap gap-s2 pt-s6">
              {[...locations.map((l) => l.name), "Video, anywhere in NC"].map((w) => (
                <li key={w} className="flex items-center gap-s2 rounded-pill bg-surface px-s3 py-s2 t-small">
                  <Icon name={w.startsWith("Video") ? "video" : "pin"} className="size-[0.95rem]" />
                  {w}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal className={`${tile} tone-forest !border-transparent md:col-span-3 lg:col-span-4`}>
            <p className="t-label muted">Paying yourself</p>
            <p className="mt-auto flex items-baseline gap-s4 pt-s6">
              <span className="font-display text-[length:var(--fs-h1)] font-[360] leading-none t-num">${practice.fees.individual}</span>
              <span className="t-small muted">individual, 53 min</span>
            </p>
            <p className="t-small muted mt-s2 t-num">${practice.fees.relational} couples or family. {practice.fees.note}</p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
