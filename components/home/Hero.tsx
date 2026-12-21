"use client";
import type { MouseEvent } from "react";
import { practice } from "@/content/practice";
import { ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Art } from "@/components/ui/Art";
import { SceneVideo } from "@/components/ui/SceneVideo";
import { usePhoneStatus } from "@/hooks/usePhoneStatus";

// The four most common reasons people call, in their words. Each pre-selects the matcher.
const quick = [
  { concern: "anxiety", label: "I worry a lot" },
  { concern: "mood", label: "I feel low" },
  { concern: "relationships", label: "My relationship" },
  { concern: "trauma", label: "Something happened" },
];

// On the home page a chip fills in the matcher below and scrolls to it;
// without JS (or elsewhere) the link opens the full-page matcher with the same answer.
function pick(e: MouseEvent<HTMLAnchorElement>, concern: string) {
  const target = document.getElementById("match");
  if (!target) return;
  e.preventDefault();
  window.dispatchEvent(new CustomEvent("halden:concern", { detail: concern }));
  target.scrollIntoView({ behavior: "smooth", block: "start" });
}

export function Hero() {
  const status = usePhoneStatus();
  return (
    <section data-hero data-header-dark data-tone="dark" aria-labelledby="hero-title" className="hero-frame intro relative flex min-h-[100svh] flex-col pt-[var(--inset)]">
      <div className="panel flex flex-1 flex-col bg-night text-white">
        <Art name="hero" mobile="hero-mobile" priority className="scene-img drift" imgClassName="hero-art" sizes="100vw" />
        {/* Top wash seats the nav; bottom wash seats the info rail. The sky in between stays untouched. */}
        <div aria-hidden className="scrim bg-[linear-gradient(180deg,rgb(30_44_56/0.38)_0%,rgb(30_44_56/0.08)_22%,transparent_42%,transparent_62%,rgb(12_18_16/0.55)_100%)]" />
        {/* A soft shade behind the headline only: white type holds 4.5:1 even where it crosses the sun. */}
        <div aria-hidden className="scrim bg-[radial-gradient(ellipse_58%_36%_at_50%_38%,rgb(26_22_30/0.5),rgb(26_22_30/0.22)_60%,transparent_100%)]" />
        <div aria-hidden className="scrim opacity-[0.06] mix-blend-soft-light" style={{ backgroundImage: "var(--grain)" }} />

        {/* Wide screens: one screen tall, content centred below the nav. Sizes and gaps run on the
            frame unit (--u), so the composition is the same on a 13" laptop and a 27" monitor. */}
        <div className="flex flex-1 flex-col items-center px-s5 pt-[clamp(6rem,15vh,10rem)] pb-s6 text-center lg:justify-center lg:pt-[calc(var(--header-h)+var(--u))] lg:pb-[calc(var(--u)*1.5)]">
          <p className="chip glass enter-settle"><span>Group practice · Asheville<span className="max-md:hidden">, North Carolina</span></span></p>
          <h1 id="hero-title" className="t-hero on-image mt-s6 max-w-[14ch] md:max-w-none lg:mt-[calc(var(--u)*2)]">
            <span className="mask-line"><span>Find the therapist</span></span>
            <span className="mask-line"><span className="voice">who fits.</span></span>
          </h1>
          <p className="t-body-l on-image enter-settle mt-s5 max-w-[42ch] text-white/90 text-pretty [animation-delay:200ms] lg:mt-[calc(var(--u)*1.6)] lg:max-w-[48ch]">
            Nine clinicians, two offices and telehealth across North Carolina. We return every call within one business day.
          </p>

          {/* Prompt panel: the matcher's first question, asked right here. */}
          <div className="glass enter-settle mt-s7 w-full max-w-[calc(var(--hr)*35.5)] lg:mt-[calc(var(--u)*2.6)] rounded-[var(--radius-lg)] p-s3 text-left [animation-delay:320ms]">
            <p className="px-s3 pt-s2 t-small text-white/85">What brings you here?</p>
            <ul className="stagger mt-s3 flex gap-s2 overflow-x-auto px-s1 pb-s1 [scrollbar-width:none] md:flex-wrap md:overflow-visible">
              {quick.map((q) => (
                <li key={q.concern}>
                  <a
                    href={`/get-started/?concern=${q.concern}`}
                    onClick={(e) => pick(e, q.concern)}
                    className="flex min-h-[calc(var(--hr)*2.5)] items-center whitespace-nowrap rounded-pill border border-white/30 bg-white/8 px-s3 t-small text-white transition-colors duration-[var(--t-hover)] hover:bg-white/20"
                  >
                    {q.label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-s3 flex flex-wrap items-center justify-between gap-s3 border-t border-white/18 px-s2 pt-s3">
              <a href={practice.phoneHref} className="flex min-h-tap items-center gap-s2 px-s1 t-small t-num text-white/90 hover:text-white">
                <Icon name="phone" className="size-[calc(var(--hr)*1)]" /> {practice.phone}
              </a>
              <ButtonLink href="/#match" tone="dark" variant="accent" icon="arrow">
                Find my match
              </ButtonLink>
            </div>
          </div>
        </div>

        {/* Info rail, the editorial footer of the scene (inspired by roam). Pinned to the bottom corners,
            outside the centre column, so it never takes height from the headline. */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 hidden items-end justify-between gap-s3 px-s7 pb-[calc(var(--u)*2)] lg:flex [&>*]:pointer-events-auto">
          <p className="glass-dark flex w-fit items-center gap-s3 rounded-pill py-s2 pl-s3 pr-s4 t-small t-num">
            <span aria-hidden className={`size-[calc(var(--hr)*0.5)] rounded-full ${status?.open ? "bg-open" : "bg-white/60"}`} />
            <span className="inline-block min-w-[calc(var(--hr)*15)]">{status ? status.nextIntake : "Intake calls three times each weekday"}</span>
          </p>
          {/* Film card (inspo: Stillness "Our treatment"): the phacelia clip at its native size,
              a preview of the breathing minute further down. It plays while pointed at or focused. */}
          <a
            href="#breathe"
            className="glass-dark lift group flex w-[calc(var(--hr)*18)] items-center gap-s3 rounded-[var(--radius-md)] p-s2 pr-s4"
          >
            <span className="relative aspect-[16/10] w-[calc(var(--hr)*6)] shrink-0 overflow-hidden rounded-[var(--radius-sm)]">
              <SceneVideo src="/video/lillies.mp4" poster="/video/lillies-poster.jpg" className="size-full object-cover" />
            </span>
            <span className="min-w-0">
              <span className="block t-small font-[560] text-white">A minute to breathe</span>
              <span className="mt-s1 flex items-center gap-s1 t-small text-white/75">
                Nothing to fill in <Icon name="arrow" className="size-[calc(var(--hr)*0.9)] transition-transform duration-[var(--t-hover)] group-hover:translate-x-[0.2rem]" />
              </span>
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
