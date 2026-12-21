"use client";
import { useCallback, useEffect, useMemo, useRef, useState, type ComponentType } from "react";
import Link from "next/link";
import type { MatchItem } from "./MatchList";
import { availabilityLabels, modalityLabels, type Availability, type ClientType, type Concern, type Gender, type Language, type Modality } from "@/content/clinicians";
import { insurers, type InsurerId } from "@/content/insurers";
import { emptyAnswers, rankClinicians, type MatchAnswers, type Priority } from "@/lib/match";
import { openSlotCount, weekOfSlots } from "@/lib/availability";
import { Button } from "@/components/ui/Button";
import { ChoiceCard, Segmented } from "@/components/ui/Choice";
import { Portrait } from "@/components/ui/Portrait";
import { useConsultDraft } from "@/components/layout/ConsultDraft";
import { useMounted } from "@/hooks/useMounted";
import { ConsultForm, type ConsultPrefill } from "./ConsultForm";

// Everyday wording, mapped to roster tags. Nothing here is stored or sent.
const concernOptions: { value: Concern | "unsure"; label: string }[] = [
  { value: "anxiety", label: "I worry a lot, or I get panicky" },
  { value: "mood", label: "I feel flat or low most days" },
  { value: "trauma", label: "Something happened that I keep coming back to" },
  { value: "relationships", label: "My relationship feels stuck" },
  { value: "family", label: "Things are hard at home, or with my kid" },
  { value: "grief", label: "I lost someone" },
  { value: "transitions", label: "A big change: a baby, a move, a new job" },
  { value: "substance", label: "I'm drinking or using more than I want to" },
  { value: "ocd", label: "Thoughts I can't shake, or checking rituals" },
  { value: "identity", label: "Questions about identity, gender or sexuality" },
  { value: "unsure", label: "I'm not sure yet" },
];

const clientOptions: { value: ClientType; label: string; hint: string }[] = [
  { value: "adult", label: "Me", hint: "Individual therapy, 18 and over" },
  { value: "couple", label: "Me and my partner", hint: "Couples therapy" },
  { value: "teen", label: "My teen", hint: "Ages 13 to 17, with parents involved as needed" },
  { value: "family", label: "Our family", hint: "Two or more family members together" },
];

const steps = ["What brings you in", "Who it is for", "Preferences", "Insurance and timing"] as const;

type Stage = "questions" | "results" | "consult";

export function Matcher({ headingLevel = 3, id = "matcher" }: { headingLevel?: 2 | 3; id?: string }) {
  const [stage, setStage] = useState<Stage>("questions");
  const [step, setStep] = useState(0);
  const [a, setA] = useState<MatchAnswers>(emptyAnswers);
  const [unsure, setUnsure] = useState(false);
  const [priority, setPriority] = useState<Priority>("fit");
  const [prefill, setPrefill] = useState<ConsultPrefill | undefined>();
  const [stepError, setStepError] = useState("");
  // framer-motion is only needed for the results reorder; it loads once someone starts answering.
  const [Animated, setAnimated] = useState<ComponentType<{ items: MatchItem[]; className: string; itemClassName: string }> | null>(null);
  const loadMotion = useCallback(() => {
    if (Animated) return;
    import("./MatchList").then((m) => setAnimated(() => m.default));
  }, [Animated]);
  const legendRef = useRef<HTMLHeadingElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const mounted = useMounted();
  const { draft, nonce } = useConsultDraft();
  const H = (headingLevel === 2 ? "h2" : "h3") as "h2" | "h3";

  // A slot clicked elsewhere on the page jumps straight to the consult form.
  useEffect(() => {
    if (!nonce) return;
    setPrefill({ ...draft });
    setStage("consult");
    requestAnimationFrame(() => panelRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }));
  }, [nonce]); // eslint-disable-line react-hooks/exhaustive-deps

  // A concern can arrive from the hero chips (event) or a shared link (?concern=). Either one
  // pre-ticks that answer on step one; nothing else is assumed.
  useEffect(() => {
    const apply = (c: string | null) => {
      if (!c || c === "unsure" || !concernOptions.some((o) => o.value === c)) return;
      setStage("questions");
      setStep(0);
      setStepError("");
      setA((p) => (p.concerns.includes(c as Concern) ? p : { ...p, concerns: [...p.concerns, c as Concern] }));
    };
    apply(new URLSearchParams(window.location.search).get("concern"));
    const on = (e: Event) => apply((e as CustomEvent<string>).detail);
    window.addEventListener("halden:concern", on);
    return () => window.removeEventListener("halden:concern", on);
  }, []);

  const matches = useMemo(() => (mounted ? rankClinicians(a, priority, (c) => openSlotCount(c)) : []), [a, priority, mounted]);

  const focusLegend = () => requestAnimationFrame(() => legendRef.current?.focus());

  const next = () => {
    if (step === 0 && !a.concerns.length && !unsure) return setStepError("Pick at least one, or choose \u201cI'm not sure yet\u201d.");
    if (step === 1 && !a.clientType) return setStepError("Choose who the therapy is for.");
    setStepError("");
    if (step < 3) {
      setStep(step + 1);
      focusLegend();
    } else {
      setStage("results");
      focusLegend();
    }
  };
  const back = () => {
    setStepError("");
    if (stage !== "questions") {
      setStage(stage === "consult" && a.clientType ? "results" : "questions");
    } else setStep(Math.max(0, step - 1));
    focusLegend();
  };
  const reset = () => {
    setA(emptyAnswers);
    setUnsure(false);
    setStep(0);
    setStage("questions");
    setPrefill(undefined);
    focusLegend();
  };

  const toggleConcern = (v: Concern | "unsure", on: boolean) => {
    setStepError("");
    if (v === "unsure") {
      setUnsure(on);
      if (on) setA((x) => ({ ...x, concerns: [] }));
      return;
    }
    setUnsure(false);
    setA((x) => ({ ...x, concerns: on ? [...x.concerns, v].slice(-3) : x.concerns.filter((c) => c !== v) }));
  };

  const firstOpen = (slug: string) => {
    const m = matches.find((x) => x.clinician.slug === slug);
    if (!m) return null;
    for (const d of weekOfSlots(m.clinician)) {
      const s = d.slots.find((x) => !x.taken);
      if (s) return `${d.day} ${s.label}`;
    }
    return null;
  };

  return (
      <div ref={panelRef} id={id} className="scroll-mt-[calc(var(--header-h-compact)+1.5rem)]" onPointerEnter={loadMotion} onFocusCapture={loadMotion} onTouchStart={loadMotion}>
        {stage === "questions" ? (
          <>
            <div className="flex items-center justify-between gap-s4">
              <p className="t-label t-num muted" aria-live="polite">
                Step {step + 1} of 4
              </p>
              <ol className="flex gap-s1" aria-hidden>
                {steps.map((s, i) => (
                  <li key={s} className={`h-[0.1875rem] w-[2.25rem] rounded-pill transition-colors duration-[var(--t-state)] ${i === step ? "bg-accent" : i < step ? "bg-ink" : "bg-line"}`} />
                ))}
              </ol>
            </div>

            <form
              className="mt-s5"
              onSubmit={(e) => {
                e.preventDefault();
                next();
              }}
            >
              <fieldset aria-describedby={stepError ? `${id}-err` : undefined}>
                <legend className="w-full">
                  <H ref={legendRef} tabIndex={-1} className="t-h2">
                    {step === 0 && <>What brings you in?</>}
                    {step === 1 && <>Who is the therapy for?</>}
                    {step === 2 && <>Anything that matters to you?</>}
                    {step === 3 && <>Insurance and timing</>}
                  </H>
                  <p className="t-small muted mt-s2">
                    {step === 0 && "Choose up to three. Everyday words are fine; there are no wrong answers."}
                    {step === 1 && "This decides which clinicians we look at."}
                    {step === 2 && "All optional. Skip anything you don't mind about."}
                    {step === 3 && "Your answers stay in this browser and only sort the list."}
                  </p>
                </legend>

                <div className="mt-s5">
                  {step === 0 && (
                    <div className="grid gap-s2 md:grid-cols-2">
                      {concernOptions.map((o) => (
                        <ChoiceCard key={o.value} type="checkbox" name={`${id}-concern`} value={o.value} checked={o.value === "unsure" ? unsure : a.concerns.includes(o.value as Concern)} onChange={(on) => toggleConcern(o.value, on)}>
                          {o.label}
                        </ChoiceCard>
                      ))}
                    </div>
                  )}
                  {step === 1 && (
                    <div className="grid gap-s2 md:grid-cols-2">
                      {clientOptions.map((o) => (
                        <ChoiceCard
                          key={o.value}
                          type="radio"
                          name={`${id}-client`}
                          value={o.value}
                          hint={o.hint}
                          checked={a.clientType === o.value}
                          onChange={() => {
                            setStepError("");
                            setA((x) => ({ ...x, clientType: o.value }));
                          }}
                        >
                          {o.label}
                        </ChoiceCard>
                      ))}
                    </div>
                  )}
                  {step === 2 && (
                    <div className="grid gap-s6">
                      <Segmented<MatchAnswers["format"]>
                        name={`${id}-format`}
                        legend="Where"
                        value={a.format}
                        onChange={(v) => setA((x) => ({ ...x, format: v }))}
                        options={[
                          { value: "any", label: "No preference" },
                          { value: "downtown", label: "Downtown" },
                          { value: "west", label: "West Asheville" },
                          { value: "telehealth", label: "Video" },
                        ]}
                      />
                      <Segmented<Gender | "any">
                        name={`${id}-gender`}
                        legend="Clinician gender"
                        value={a.gender}
                        onChange={(v) => setA((x) => ({ ...x, gender: v }))}
                        options={[
                          { value: "any", label: "No preference" },
                          { value: "woman", label: "Woman" },
                          { value: "man", label: "Man" },
                          { value: "nonbinary", label: "Nonbinary" },
                        ]}
                      />
                      <div className="grid gap-s5 md:grid-cols-2">
                        <div>
                          <label htmlFor={`${id}-lang`} className="t-label muted block">Language for sessions</label>
                          <select id={`${id}-lang`} value={a.language} onChange={(e) => setA((x) => ({ ...x, language: e.target.value as Language }))} className="mt-s3 min-h-[3.25rem] w-full rounded-sm border border-line-strong bg-raised px-s4 hover:border-ink">
                            {(["English", "Spanish", "Korean", "Japanese", "Tamil"] as Language[]).map((l) => (
                              <option key={l}>{l}</option>
                            ))}
                          </select>
                        </div>
                        <div>
                          <label htmlFor={`${id}-mod`} className="t-label muted block">An approach you have heard of</label>
                          <select id={`${id}-mod`} value={a.modality} onChange={(e) => setA((x) => ({ ...x, modality: e.target.value as Modality | "any" }))} className="mt-s3 min-h-[3.25rem] w-full rounded-sm border border-line-strong bg-raised px-s4 hover:border-ink">
                            <option value="any">No preference</option>
                            {(Object.keys(modalityLabels) as Modality[]).map((m) => (
                              <option key={m} value={m}>{modalityLabels[m]}</option>
                            ))}
                          </select>
                        </div>
                      </div>
                    </div>
                  )}
                  {step === 3 && (
                    <div className="grid gap-s6">
                      <div>
                        <label htmlFor={`${id}-ins`} className="t-label muted block">Insurance</label>
                        <select id={`${id}-ins`} value={a.insurer} onChange={(e) => setA((x) => ({ ...x, insurer: e.target.value as MatchAnswers["insurer"] }))} className="mt-s3 min-h-[3.25rem] w-full rounded-sm border border-line-strong bg-raised px-s4 hover:border-ink md:max-w-[24rem]">
                          <option value="unsure">Not sure yet</option>
                          {(Object.keys(insurers) as InsurerId[]).map((k) => (
                            <option key={k} value={k}>{insurers[k]}</option>
                          ))}
                          <option value="self">Paying myself</option>
                        </select>
                      </div>
                      <fieldset>
                        <legend className="t-label muted">Times that usually work</legend>
                        <div className="mt-s3 grid grid-cols-2 gap-s2">
                          {(Object.keys(availabilityLabels) as Availability[]).map((k) => (
                            <ChoiceCard key={k} type="checkbox" name={`${id}-avail`} value={k} checked={a.availability.includes(k)} onChange={(on) => setA((x) => ({ ...x, availability: on ? [...x.availability, k] : x.availability.filter((v) => v !== k) }))}>
                              {availabilityLabels[k]}
                            </ChoiceCard>
                          ))}
                        </div>
                      </fieldset>
                    </div>
                  )}
                </div>
              </fieldset>

              <p id={`${id}-err`} role="alert" className="mt-s4 min-h-[1.5em] t-small text-alert">{stepError}</p>

              <div className="mt-s2 flex items-center gap-s3">
                {step > 0 ? (
                  <Button type="button" variant="secondary" onClick={back}>
                    Back
                  </Button>
                ) : null}
                <Button type="submit" icon="arrow">
                  {step < 3 ? "Next" : "See my matches"}
                </Button>
              </div>
            </form>
          </>
        ) : null}

        {stage === "results" ? (
          <div>
            <div className="flex flex-wrap items-end justify-between gap-s5">
              <div>
                <p className="t-label muted">Your matches</p>
                <H ref={legendRef} tabIndex={-1} className="t-h2 mt-s2">
                  Three people <span className="voice">worth a call.</span>
                </H>
              </div>
              <Segmented<Priority>
                name={`${id}-prio`}
                legend="Sort by"
                value={priority}
                onChange={setPriority}
                options={[
                  { value: "fit", label: "Best fit" },
                  { value: "soonest", label: "Soonest openings" },
                  { value: "cost", label: "In network first" },
                ]}
              />
            </div>
            {(() => {
              const items = matches.map((m, i) => ({
                key: m.clinician.slug,
                node: (
                  <>
                    <Portrait name={m.clinician.name} tone={m.clinician.tone} photo={m.clinician.photo} className="w-full" />
                    <div>
                      <p className="t-label t-num muted">{String(i + 1).padStart(2, "0")}</p>
                      <p className="t-h3 mt-s1">
                        {m.clinician.name}
                        <span className="t-small muted ml-s2 font-sans not-italic">{m.clinician.credential}</span>
                      </p>
                      <ul className="mt-s3 flex flex-wrap gap-s2" aria-label="Why this match">
                        {m.reasons.map((r) => (
                          <li key={r} className="rounded-pill bg-accent-wash px-s3 py-[0.2rem] t-small text-accent-ink">{r}</li>
                        ))}
                        {m.cautions.map((r) => (
                          <li key={r} className="rounded-pill border border-line-strong px-s3 py-[0.15rem] t-small muted">{r}</li>
                        ))}
                      </ul>
                      <p className="t-small muted mt-s3 t-num">{firstOpen(m.clinician.slug) ? `Next opening: ${firstOpen(m.clinician.slug)}` : "No openings this week. Ask about the waitlist."}</p>
                    </div>
                    <div className="col-span-2 flex flex-wrap gap-s2 md:col-span-1 md:flex-col md:items-stretch">
                      <Button
                        onClick={() => {
                          setPrefill({ clinicianSlug: m.clinician.slug, insurer: a.insurer !== "unsure" && a.insurer !== "self" ? insurers[a.insurer] : a.insurer === "self" ? "Self-pay" : "" });
                          setStage("consult");
                          focusLegend();
                        }}
                      >
                        Request {m.clinician.firstName}
                      </Button>
                      <Link href={`/team/${m.clinician.slug}/`} className="inline-flex min-h-tap items-center justify-center px-s3 t-small underline underline-offset-[0.25em]">
                        Profile<span className="sr-only">: {m.clinician.name}</span>
                      </Link>
                    </div>
                  </>
                ),
              }));
              const listClass = "mt-s6 grid gap-s3";
              const itemClass = "grid grid-cols-[4.5rem_1fr] gap-s4 border border-line bg-raised p-s4 md:grid-cols-[5.5rem_1fr_auto] md:items-center md:gap-s5";
              return Animated ? (
                <Animated items={items} className={listClass} itemClassName={itemClass} />
              ) : (
                <ol className={listClass} aria-live="polite">
                  {items.map((it) => (
                    <li key={it.key} className={itemClass}>{it.node}</li>
                  ))}
                </ol>
              );
            })()}
            <div className="mt-s6 flex flex-wrap items-center gap-s3">
              <Button variant="secondary" onClick={back}>Change answers</Button>
              <Button
                variant="quiet"
                onClick={() => {
                  setPrefill({ clinicianSlug: "" });
                  setStage("consult");
                  focusLegend();
                }}
              >
                Let intake choose for me
              </Button>
            </div>
          </div>
        ) : null}

        {stage === "consult" ? (
          <div>
            <h3 ref={legendRef as React.RefObject<HTMLHeadingElement>} tabIndex={-1} className="sr-only">Consult request</h3>
            <ConsultForm prefill={prefill} onReset={reset} />
            <Button variant="quiet" className="mt-s5 -ml-s2" onClick={back}>
              Back to {a.clientType ? "matches" : "questions"}
            </Button>
          </div>
        ) : null}
      </div>
  );
}
