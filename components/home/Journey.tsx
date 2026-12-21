"use client";
import { useEffect, useRef, useState } from "react";
import { practice } from "@/content/practice";
import { ButtonLink } from "@/components/ui/Button";
import { Art, type ArtName } from "@/components/ui/Art";

const stages: { label: string; art: ArtName; title: React.ReactNode; body: string; detail: string }[] = [
  {
    label: "First contact",
    art: "step-1",
    title: <>You reach out. <span className="voice">A person answers.</span></>,
    body: "Call, email or use the matcher. Our intake coordinator gets back to you within one business day, usually sooner, at the times you said work.",
    detail: "No forms to fill in first. No voicemail maze.",
  },
  {
    label: "Matching",
    art: "step-2",
    title: <>Two or three people, <span className="voice">and why.</span></>,
    body: "On a fifteen-minute call we talk through what you are looking for, check your benefits, and suggest clinicians who fit. You choose.",
    detail: "If nobody here is right, we tell you and point you to someone who is.",
  },
  {
    label: "First session",
    art: "step-3",
    title: <>Your first hour, <span className="voice">in a room or on screen.</span></>,
    body: "Mostly listening and practical questions: what is going on, what you want to be different, what has helped before. You leave with a rough plan.",
    detail: "If the fit is off after a session or two, switching is easy and nobody takes it personally.",
  },
];

export function Journey() {
  const section = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);

  // Scroll position picks the stage. Plain scroll math: no library needed for three states.
  useEffect(() => {
    const el = section.current;
    if (!el) return;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect();
        const travel = r.height - window.innerHeight;
        const p = travel > 0 ? Math.min(1, Math.max(0, -r.top / travel)) : 0;
        setActive(p < 0.33 ? 0 : p < 0.7 ? 1 : 2);
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <section ref={section} id="journey" data-header-dark data-tone="dark" aria-labelledby="journey-title" className="relative h-[250svh]">
      {/* Sticky stage: 250svh section minus 100svh frame = 150svh of travel. */}
      <div className="sticky top-0 h-[100svh] py-[var(--inset)]">
        <div className="panel h-full bg-night text-white">
          {stages.map((s, i) => (
            <Art
              key={s.art}
              name={s.art}
              sizes="100vw"
              className={`scene-img transition-opacity duration-[1100ms] ease-[var(--ease-settle)] ${active === i ? "opacity-100" : "opacity-0"}`}
              imgClassName={`transition-transform duration-[2400ms] ease-[var(--ease-settle)] ${active === i ? "scale-100" : "scale-[1.06]"}`}
            />
          ))}
          <div aria-hidden className="scrim bg-[linear-gradient(180deg,rgb(10_16_20/0.35)_0%,transparent_28%,rgb(10_16_20/0.12)_42%,rgb(10_16_20/0.78)_100%)]" />
          <div aria-hidden className="scrim opacity-[0.06] mix-blend-soft-light" style={{ backgroundImage: "var(--grain)" }} />

          <div className="flex h-full flex-col items-center px-s5 pb-s6 pt-[6.5rem] text-center md:pb-s8">
            <h2 id="journey-title" className="chip glass">What happens after you reach out</h2>
            <ol className="glass-dark mt-s4 flex gap-s1 rounded-pill p-s1" aria-hidden>
              {stages.map((s, i) => (
                <li key={s.label} className={`rounded-pill px-s3 py-s2 t-small transition-colors duration-[var(--t-state)] md:px-s4 ${i === active ? "bg-white text-ink" : "text-white/80"}`}>
                  <span className="t-num">{String(i + 1).padStart(2, "0")}</span>
                  <span className="ml-s2 max-md:hidden">{s.label}</span>
                </li>
              ))}
            </ol>

            <div className="relative mt-auto grid w-full max-w-[44rem]">
              {stages.map((s, i) => (
                <article
                  key={s.label}
                  aria-hidden={i !== active}
                  className={`[grid-area:1/1] self-end transition-[opacity,transform] duration-[700ms] ease-[var(--ease-settle)] ${i === active ? "opacity-100" : "pointer-events-none opacity-0"} ${i === active ? "" : i < active ? "-translate-y-s5" : "translate-y-s5"}`}
                >
                  <h3 className="t-display on-image">{s.title}</h3>
                  <p className="t-body-l mx-auto mt-s5 max-w-[46ch] text-white/88 text-pretty">{s.body}</p>
                  <p className="t-small mx-auto mt-s3 max-w-[46ch] text-white/75">{s.detail}</p>
                  {i === 2 ? (
                    <div className="mt-s6 flex flex-wrap justify-center gap-s3">
                      <ButtonLink href="/get-started/" tone="dark" variant="accent" icon="arrow" tabIndex={i === active ? 0 : -1}>Get started</ButtonLink>
                      <ButtonLink href={practice.phoneHref} tone="dark" variant="secondary" iconLeft="phone" tabIndex={i === active ? 0 : -1}>
                        <span className="t-num">{practice.phone}</span>
                      </ButtonLink>
                    </div>
                  ) : null}
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
      {/* Screen-reader and no-scroll access to all three stages at once. */}
      <ol className="sr-only">
        {stages.map((s) => (
          <li key={s.label}>
            {s.label}. {s.body} {s.detail}
          </li>
        ))}
      </ol>
    </section>
  );
}
