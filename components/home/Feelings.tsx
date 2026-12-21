import { Art } from "@/components/ui/Art";
import { Reveal } from "@/components/ui/Reveal";
import { ButtonLink } from "@/components/ui/Button";

// Things people say on the first call, in their words. Recognition first, then one next step.
const lines = [
  "Resting feels wrong, like you should be doing more.",
  "You are tired all the time but can't switch off.",
  "Fine on paper, but something feels off.",
  "The same argument keeps coming back.",
  "Something happened and you keep going back to it.",
  "Apps and self-help books aren't cutting it.",
];

/**
 * The first forest band (inspo: Stillness). A split scene: the porch at dusk as a tall framed
 * still beside the statements, so the picture and the words are read side by side, not stacked.
 */
export function Feelings() {
  return (
    <section data-header-dark data-tone="dark" aria-labelledby="feel-title" className="relative">
      <div className="panel tone-forest grain">
        <div className="stage grid items-center gap-y-s8 py-s9 lg:grid-cols-12 lg:gap-x-[var(--gutter)] lg:py-s10">
          <Reveal className="card drift enter-settle relative aspect-[4/5] !border-0 max-lg:mx-auto max-lg:w-full max-lg:max-w-[30rem] lg:col-span-5">
            <Art name="feelings" className="scene-img" imgClassName="object-[50%_40%]" sizes="(min-width: 64rem) 40vw, 30rem" />
            <div aria-hidden className="scrim bg-[linear-gradient(180deg,transparent_55%,rgb(10_18_14/0.6)_100%)]" />
            <p className="glass absolute inset-x-s3 bottom-s3 rounded-[var(--radius-md)] px-s4 py-s3 font-display text-[length:var(--fs-body-l)] italic leading-snug md:inset-x-s4 md:bottom-s4">
              You don&apos;t need a diagnosis, or the right words, to start.
            </p>
          </Reveal>

          <div className="lg:col-span-6 lg:col-start-7">
            <Reveal className="enter-settle"><span className="chip glass">First calls</span></Reveal>
            <Reveal as="h2" id="feel-title" className="t-display mt-s5">
              <span className="mask-line"><span>Sound <span className="voice">familiar?</span></span></span>
            </Reveal>
            <Reveal className="enter-settle t-body-l muted mt-s4 max-w-[40ch] text-pretty">
              Things people tell us in the first five minutes. Any one of them is reason enough to call.
            </Reveal>

            <Reveal as="ul" className="mt-s7">
              {lines.map((l, i) => (
                <li
                  key={l}
                  className="enter-settle flex items-baseline gap-s5 border-t border-white/14 py-s4 last:border-b"
                  style={{ transitionDelay: `${120 + i * 70}ms` }}
                >
                  <span aria-hidden className="t-label t-num shrink-0 text-violet-on-dark">{String(i + 1).padStart(2, "0")}</span>
                  <span className="t-body-l text-pretty">{l}</span>
                </li>
              ))}
            </Reveal>

            <Reveal className="enter-settle mt-s7 flex flex-wrap items-center gap-x-s5 gap-y-s3">
              <ButtonLink href="/#match" tone="dark" variant="accent" icon="arrow">Start with four questions</ButtonLink>
              <p className="t-small muted">About two minutes. Nothing is saved.</p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
