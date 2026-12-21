import { practice } from "@/content/practice";
import { Art } from "@/components/ui/Art";
import { Reveal } from "@/components/ui/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";

// The three process promises from DESIGN.md 1, said once more at the moment of deciding.
const promises = [
  "A call back within one business day",
  "Your benefits checked before the first session",
  "An easy switch if the fit is off",
];

/**
 * The last word to a client before the clinician pitch and the footer (inspo: Stillness
 * "Begin again."). Forest band, the room you would sit in, and the two ways to start.
 */
export function Closing() {
  return (
    <section data-header-dark data-tone="dark" aria-labelledby="closing-title" className="relative pb-[var(--inset)]">
      <div className="panel tone-forest grain">
        <div className="stage grid items-center gap-y-s8 py-s9 lg:grid-cols-12 lg:gap-x-[var(--gutter)] lg:py-s10">
          <div className="lg:col-span-5">
            <Reveal className="enter-settle"><span className="chip glass">Ready when you are</span></Reveal>
            <Reveal as="h2" id="closing-title" className="t-display-xl mt-s5">
              <span className="mask-line"><span>Start with</span></span>
              <span className="mask-line"><span className="voice">one call.</span></span>
            </Reveal>
            <Reveal className="enter-settle t-body-l muted mt-s5 max-w-[38ch] text-pretty">
              Tell us a little about what is going on. We check your benefits, suggest two or three people, and you decide from there.
            </Reveal>
            <Reveal className="enter-settle mt-s7 flex flex-wrap gap-s3">
              <ButtonLink href="/get-started/" tone="dark" variant="accent" icon="arrow">Find my match</ButtonLink>
              <ButtonLink href={practice.phoneHref} tone="dark" variant="secondary" iconLeft="phone">
                <span className="t-num">{practice.phone}</span>
              </ButtonLink>
            </Reveal>
          </div>

          <Reveal className="card drift enter-settle relative aspect-[4/5] !border-0 sm:aspect-[4/3] lg:col-span-7">
            <Art name="room" className="scene-img" sizes="(min-width: 64rem) 56vw, 100vw" />
            <div aria-hidden className="scrim bg-[linear-gradient(180deg,transparent_50%,rgb(10_18_14/0.5)_100%)]" />
            <ul className="glass-dark absolute bottom-s3 left-s3 grid gap-s2 rounded-[var(--radius-md)] p-s4 md:bottom-s5 md:left-s5 md:p-s5">
              {promises.map((p) => (
                <li key={p} className="flex items-center gap-s3 t-small">
                  <span aria-hidden className="grid size-[1.5rem] shrink-0 place-items-center rounded-full bg-accent text-ink">
                    <Icon name="check" className="size-[0.85rem]" />
                  </span>
                  {p}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
