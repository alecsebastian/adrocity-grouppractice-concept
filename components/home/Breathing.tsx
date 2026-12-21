"use client";
import { useEffect, useRef, useState } from "react";
import { practice } from "@/content/practice";
import { Button } from "@/components/ui/Button";
import { Art } from "@/components/ui/Art";
import { useReducedMotion } from "@/hooks/useReducedMotion";

// 4 in, 4 hold, 6 out. Four cycles (56s) plus a 4s settle makes one minute.
const PHASES = [
  { name: "Breathe in", secs: 4 },
  { name: "Hold", secs: 4 },
  { name: "Breathe out", secs: 6 },
] as const;
const CYCLE = 14;
const TOTAL = 60;
const MIN = 0.72;
const MAX = 1;

const easeBreath = (t: number) => 0.5 - 0.5 * Math.cos(Math.PI * t);

function at(elapsed: number) {
  if (elapsed >= CYCLE * 4) return { phase: "Rest", count: Math.ceil(TOTAL - elapsed), scale: MIN, idx: 3 };
  const c = elapsed % CYCLE;
  if (c < 4) return { phase: PHASES[0].name, count: Math.ceil(4 - c), scale: MIN + (MAX - MIN) * easeBreath(c / 4), idx: 0 };
  if (c < 8) return { phase: PHASES[1].name, count: Math.ceil(8 - c), scale: MAX, idx: 1 };
  return { phase: PHASES[2].name, count: Math.ceil(CYCLE - c), scale: MAX - (MAX - MIN) * easeBreath((c - 8) / 6), idx: 2 };
}

export function Breathing() {
  const reduced = useReducedMotion();
  const [running, setRunning] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [done, setDone] = useState(false);
  const scale = useRef(0.85);
  const cssOrb = useRef<HTMLDivElement>(null);
  const startAt = useRef(0);
  const base = useRef(0);

  useEffect(() => {
    if (!running) return;
    let raf = 0;
    startAt.current = performance.now();
    const loop = (now: number) => {
      const e = base.current + (now - startAt.current) / 1000;
      if (e >= TOTAL) {
        base.current = 0;
        setElapsed(0);
        setRunning(false);
        setDone(true);
        scale.current = 0.85;
        return;
      }
      const s = at(e);
      scale.current = s.scale;
      if (cssOrb.current) cssOrb.current.style.transform = `scale(${s.scale})`;
      setElapsed((prev) => (Math.floor(prev * 4) === Math.floor(e * 4) ? prev : e));
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      base.current += (performance.now() - startAt.current) / 1000;
    };
  }, [running]);

  const state = at(elapsed);
  const started = running || elapsed > 0;
  const remaining = Math.max(0, Math.ceil(TOTAL - elapsed));

  return (
    <section id="breathe" data-header-dark data-tone="dark" aria-labelledby="breath-title" className="relative scroll-mt-[var(--header-h-compact)]">
      <div className="panel bg-night text-white">
        <Art name="breathe" className="scene-img drift" sizes="100vw" />
        <div aria-hidden className="scrim bg-[radial-gradient(ellipse_70%_60%_at_50%_45%,rgb(20_30_44/0.12),rgb(20_30_44/0.5))]" />
        {/* A soft shade behind the title and lede only: they sit over the sunset, where white type needs help (WCAG 1.4.3). */}
        <div aria-hidden className="scrim bg-[radial-gradient(ellipse_52%_30%_at_50%_28%,rgb(34_22_40/0.5),rgb(34_22_40/0.2)_62%,transparent_100%)]" />
        <div aria-hidden className="scrim opacity-[0.06] mix-blend-soft-light" style={{ backgroundImage: "var(--grain)" }} />

        <div className="stage flex min-h-[min(56rem,100svh)] flex-col items-center justify-center py-s9 text-center">
          <span className="chip glass">A minute for you</span>
          <h2 id="breath-title" className="t-h1 on-image mt-s5">
            Take a minute. <span className="voice">Nothing to fill in.</span>
          </h2>
          <p className="t-body-l on-image mt-s4 max-w-[40ch] text-white/88 text-pretty">
            In for four, hold for four, out for six. A longer out-breath tells your body it can stand down a little.
          </p>

          {/* The orb: a glass sphere that fills on the in-breath. Text keeps time, so motion is never the only cue. */}
          <div className="relative my-s7 grid size-[min(17rem,64vw)] place-items-center">
            <span aria-hidden className="absolute inset-0 rounded-full border border-white/35" />
            <span aria-hidden className="absolute inset-[14%] rounded-full border border-white/18" />
            {reduced ? null : (
              <div
                ref={cssOrb}
                aria-hidden
                className="absolute inset-[6%] rounded-full bg-[radial-gradient(circle_at_38%_32%,rgb(255_255_255/0.75)_0%,rgb(255_255_255/0.28)_38%,rgb(255_255_255/0.08)_70%)] shadow-[0_0_5rem_0.5rem_rgb(255_240_220/0.35),inset_0_0_2rem_rgb(255_255_255/0.4)] backdrop-blur-[6px]"
                style={{ transform: "scale(0.85)" }}
              />
            )}
            <div className="relative">
              <p className="font-display text-[length:var(--fs-h2)] leading-none text-ink" aria-live="polite" aria-atomic="true">
                {started ? state.phase : "Ready?"}
              </p>
              <p className="t-num t-small mt-s2 text-ink/70" aria-hidden>
                {started ? `${state.idx < 3 ? state.count : ""}${state.idx < 3 ? " · " : ""}${remaining}s left` : "60 seconds"}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-s3">
            {!running ? (
              <Button tone="dark" variant="primary" iconLeft="play" onClick={() => { setDone(false); setRunning(true); }}>
                {started ? "Resume" : "Start one minute"}
              </Button>
            ) : (
              <Button tone="dark" variant="primary" iconLeft="pause" onClick={() => setRunning(false)}>
                Pause
              </Button>
            )}
            {started ? (
              <Button tone="dark" variant="secondary" onClick={() => { setRunning(false); base.current = 0; setElapsed(0); scale.current = 0.85; if (cssOrb.current) cssOrb.current.style.transform = "scale(0.85)"; }}>
                Reset
              </Button>
            ) : null}
          </div>
          <p className="t-small on-image mt-s4 text-white/85">
            {done ? <>That was a minute. If you would like to talk to someone, we are at <a className="underline underline-offset-[0.2em] t-num" href={practice.phoneHref}>{practice.phone}</a>.</> : "Nothing here is recorded."}
          </p>
        </div>
      </div>
    </section>
  );
}
