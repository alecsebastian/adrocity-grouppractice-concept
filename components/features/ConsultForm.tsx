"use client";
import { useEffect, useId, useRef, useState } from "react";
import { clinicians, getClinician } from "@/content/clinicians";
import { insurers } from "@/content/insurers";
import { practice } from "@/content/practice";
import { submitConsult, validateConsult, type ConsultRequest, type FieldErrors } from "@/lib/api/consult";
import { Button } from "@/components/ui/Button";
import { ChoiceCard, FieldError, Segmented } from "@/components/ui/Choice";
import { Icon } from "@/components/ui/Icon";

const times = ["Weekday mornings", "Midday", "Afternoons", "After 5 pm"];

export type ConsultPrefill = { clinicianSlug?: string; slot?: string; slotLabel?: string; insurer?: string };

type State = { kind: "idle" } | { kind: "sending" } | { kind: "done"; reference: string } | { kind: "error"; message: string };

export function ConsultForm({ prefill, onReset, tone = "light" }: { prefill?: ConsultPrefill; onReset?: () => void; tone?: "light" | "dark" }) {
  const id = useId();
  const [clinicianSlug, setClinicianSlug] = useState(prefill?.clinicianSlug ?? "");
  const [slotLabel, setSlotLabel] = useState(prefill?.slotLabel ?? "");
  const [slot, setSlot] = useState(prefill?.slot ?? "");
  const [name, setName] = useState("");
  const [contactMethod, setContactMethod] = useState<"email" | "phone">("email");
  const [contact, setContact] = useState("");
  const [bestTimes, setBestTimes] = useState<string[]>([]);
  const [insurer, setInsurer] = useState(prefill?.insurer ?? "");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [state, setState] = useState<State>({ kind: "idle" });
  const doneHeading = useRef<HTMLHeadingElement>(null);
  const errorSummary = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!prefill) return;
    if (prefill.clinicianSlug !== undefined) setClinicianSlug(prefill.clinicianSlug);
    setSlot(prefill.slot ?? "");
    setSlotLabel(prefill.slotLabel ?? "");
    if (prefill.insurer) setInsurer(prefill.insurer);
  }, [prefill]);

  useEffect(() => {
    if (state.kind === "done") doneHeading.current?.focus();
  }, [state.kind]);

  const clinician = clinicianSlug ? getClinician(clinicianSlug) : undefined;

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const req: ConsultRequest = { name, contactMethod, contact, bestTimes, insurer: insurer || "Not sure", clinicianSlug: clinicianSlug || undefined, slot: slot || undefined };
    const v = validateConsult(req);
    setErrors(v);
    if (Object.keys(v).length) {
      requestAnimationFrame(() => errorSummary.current?.focus());
      return;
    }
    setState({ kind: "sending" });
    const res = await submitConsult(req);
    setState(res.ok ? { kind: "done", reference: res.reference } : { kind: "error", message: res.error });
  };

  if (state.kind === "done") {
    const steps = [
      { when: "Within one business day", what: `Our intake coordinator ${contactMethod === "email" ? "emails" : "calls"} you during the times you picked. Calls show as ${practice.phone}.` },
      { when: "On that call, about 15 minutes", what: clinician ? `We confirm ${clinician.firstName} is a good fit, check your benefits and book a first session.` : "We talk through who might fit, check your benefits and book a first session." },
      { when: "Before your first session", what: "You get a short intake form through a secure link and an estimate of what each session will typically cost." },
    ];
    return (
      <div className="py-s4">
        <div className="flex items-start gap-s4">
          <span aria-hidden className="mt-s1 grid h-[3.25rem] w-[2.6rem] shrink-0 place-items-center rounded-t-[999px] bg-accent text-ink">
            <Icon name="check" className="size-[1.25rem]" />
          </span>
          <div>
            <h3 ref={doneHeading} tabIndex={-1} className="t-h2">
              Thanks, {name.trim().split(" ")[0]}. <span className="voice">Your request is in.</span>
            </h3>
            <p className="t-small muted mt-s2 t-num">Reference {state.reference}. You do not need to do anything else right now.</p>
          </div>
        </div>
        <h4 className="t-label muted mt-s7">What happens next</h4>
        <ol className="mt-s4 border-l border-line">
          {steps.map((s, i) => (
            <li key={s.when} className="relative pb-s5 pl-s6 last:pb-0">
              <span aria-hidden className="absolute -left-[0.3125rem] top-[0.45em] size-[0.625rem] rounded-full border border-line-strong bg-raised" />
              <p className="t-label t-num">{String(i + 1).padStart(2, "0")} · {s.when}</p>
              <p className="t-body mt-s2 measure text-pretty">{s.what}</p>
            </li>
          ))}
        </ol>
        <p className="t-small muted mt-s6">
          Changed your mind or need to add something? Call <a className="link t-num" href={practice.phoneHref}>{practice.phone}</a>.
        </p>
        {onReset ? (
          <Button variant="quiet" className="mt-s4 -ml-s2" onClick={onReset}>
            Start over
          </Button>
        ) : null}
      </div>
    );
  }

  const errCount = Object.keys(errors).length;
  return (
    <form onSubmit={submit} noValidate aria-labelledby={`${id}-title`} className={tone === "dark" ? "" : ""}>
      <h3 id={`${id}-title`} className="t-h3">Request a consult</h3>
      <p className="t-small muted mt-s2 measure">We don&apos;t ask about your health here. You can share that with your clinician when you are ready.</p>

      {errCount ? (
        <div ref={errorSummary} tabIndex={-1} role="alert" className="mt-s5 rounded-sm border border-alert bg-raised px-s4 py-s3 t-small text-alert">
          {errCount === 1 ? "One thing needs a look before we can send this." : `${errCount} things need a look before we can send this.`}
        </div>
      ) : null}

      <div className="mt-s6 grid gap-s5">
        <div>
          <label htmlFor={`${id}-clin`} className="t-label muted block">Clinician</label>
          <select
            id={`${id}-clin`}
            value={clinicianSlug}
            onChange={(e) => {
              setClinicianSlug(e.target.value);
              setSlot("");
              setSlotLabel("");
            }}
            className="mt-s3 min-h-[3.25rem] w-full rounded-sm border border-line-strong bg-raised px-s4 text-ink hover:border-ink"
          >
            <option value="">No preference, help me choose</option>
            {clinicians.map((c) => (
              <option key={c.slug} value={c.slug}>
                {c.name}, {c.credential}
              </option>
            ))}
          </select>
          {slotLabel ? (
            <p className="mt-s3 flex flex-wrap items-center gap-s3 t-small">
              <span className="rounded-pill bg-accent-wash px-s3 py-s1 text-accent-ink t-num">Requested time: {slotLabel}</span>
              <button type="button" className="min-h-tap px-s1 underline underline-offset-[0.25em]" onClick={() => { setSlot(""); setSlotLabel(""); }}>
                Remove time
              </button>
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor={`${id}-name`} className="t-label muted block">Your name</label>
          <input
            id={`${id}-name`}
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            aria-invalid={!!errors.name || undefined}
            aria-describedby={errors.name ? `${id}-name-err` : undefined}
            className={`mt-s3 min-h-[3.25rem] w-full rounded-sm border bg-raised px-s4 text-ink hover:border-ink ${errors.name ? "border-2 border-alert" : "border-line-strong"}`}
          />
          <FieldError id={`${id}-name-err`}>{errors.name}</FieldError>
        </div>

        <div>
          <Segmented
            name={`${id}-method`}
            legend="How should we reach you?"
            value={contactMethod}
            onChange={(v) => {
              setContactMethod(v);
              setErrors((e) => ({ ...e, contact: undefined }));
            }}
            options={[
              { value: "email", label: "Email" },
              { value: "phone", label: "Phone" },
            ]}
          />
          <label htmlFor={`${id}-contact`} className="sr-only">{contactMethod === "email" ? "Email address" : "Phone number"}</label>
          <input
            id={`${id}-contact`}
            type={contactMethod === "email" ? "email" : "tel"}
            inputMode={contactMethod === "email" ? "email" : "tel"}
            autoComplete={contactMethod === "email" ? "email" : "tel"}
            placeholder={contactMethod === "email" ? "you@example.com" : "(828) 555-0100"}
            value={contact}
            onChange={(e) => setContact(e.target.value)}
            aria-invalid={!!errors.contact || undefined}
            aria-describedby={errors.contact ? `${id}-contact-err` : undefined}
            className={`mt-s3 min-h-[3.25rem] w-full rounded-sm border bg-raised px-s4 text-ink placeholder:text-ink-muted hover:border-ink t-num ${errors.contact ? "border-2 border-alert" : "border-line-strong"}`}
          />
          <FieldError id={`${id}-contact-err`}>{errors.contact}</FieldError>
        </div>

        <fieldset aria-describedby={errors.bestTimes ? `${id}-times-err` : undefined}>
          <legend className="t-label muted">Best times to reach you</legend>
          <div className="mt-s3 grid grid-cols-2 gap-s2">
            {times.map((t) => (
              <ChoiceCard key={t} type="checkbox" name={`${id}-times`} value={t} checked={bestTimes.includes(t)} onChange={(on) => setBestTimes((b) => (on ? [...b, t] : b.filter((x) => x !== t)))}>
                {t}
              </ChoiceCard>
            ))}
          </div>
          <FieldError id={`${id}-times-err`}>{errors.bestTimes}</FieldError>
        </fieldset>

        <div>
          <label htmlFor={`${id}-ins`} className="t-label muted block">Insurance</label>
          <select id={`${id}-ins`} value={insurer} onChange={(e) => setInsurer(e.target.value)} className="mt-s3 min-h-[3.25rem] w-full rounded-sm border border-line-strong bg-raised px-s4 text-ink hover:border-ink">
            <option value="">Not sure yet</option>
            {Object.values(insurers).map((n) => (
              <option key={n} value={n}>{n}</option>
            ))}
            <option value="Other plan">A different plan</option>
            <option value="Self-pay">Paying myself</option>
          </select>
        </div>
      </div>

      {state.kind === "error" ? (
        <div role="alert" className="mt-s5 flex items-start gap-s3 rounded-sm border border-alert bg-raised px-s4 py-s3 t-small text-alert">
          <Icon name="alert" className="mt-[0.15em] size-[1rem] shrink-0" />
          <span>
            {state.message} Try again, or call <a className="underline t-num" href={practice.phoneHref}>{practice.phone}</a> and we will take it from there.
          </span>
        </div>
      ) : null}

      <div className="mt-s6 flex flex-wrap items-center gap-s4">
        <Button type="submit" icon="arrow" loading={state.kind === "sending"}>
          {state.kind === "error" ? "Try again" : "Send request"}
        </Button>
        <p className="t-small muted">A person reads every request.</p>
      </div>
    </form>
  );
}
