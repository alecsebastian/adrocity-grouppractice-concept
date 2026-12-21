import { Matcher } from "@/components/features/Matcher";
import { Reveal } from "@/components/ui/Reveal";
import { Art } from "@/components/ui/Art";

const factors = ["What you are dealing with", "Who it is for", "Office or video", "Language", "Insurance", "Your times"];

export function MatchSection() {
  return (
    <section id="match" aria-labelledby="match-title" className="relative scroll-mt-[4.5rem]">
      <div className="panel">
        {/* The sunlit room: the wall in the middle of the frame is the matcher's backdrop. */}
        <Art name="matcher" className="scene-img drift" sizes="100vw" />
        <div aria-hidden className="scrim bg-[linear-gradient(180deg,rgb(244_242_236/0.55)_0%,rgb(244_242_236/0.2)_30%,rgb(244_242_236/0.1)_60%,rgb(244_242_236/0.5)_100%)]" />

        <div className="stage flex flex-col items-center py-s9 lg:py-s10">
          <Reveal className="enter-settle"><span className="chip chip-light">Find a clinician</span></Reveal>
          <Reveal as="h2" id="match-title" className="t-h1 mt-s5 text-center">
            <span className="mask-line"><span>Four questions.</span></span>
            <span className="mask-line"><span><span className="voice">Three people</span> worth a call.</span></span>
          </Reveal>
          <Reveal className="enter-settle mt-s5 flex max-w-[44rem] flex-wrap justify-center gap-s2">
            {factors.map((f) => (
              <span key={f} className="rounded-pill bg-white/70 px-s3 py-s1 t-small backdrop-blur-sm">{f}</span>
            ))}
          </Reveal>

          <div className="frost mt-s8 w-full max-w-[52rem] rounded-[var(--radius-lg)] p-s5 md:p-s8">
            <Matcher id="home-matcher" />
          </div>
          <p className="mt-s5 max-w-[40ch] text-center t-small text-ink/80">Nothing sensitive is asked here, and nothing you pick is saved or sent.</p>
        </div>
      </div>
    </section>
  );
}
