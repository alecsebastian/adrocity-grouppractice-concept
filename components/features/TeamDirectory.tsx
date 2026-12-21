"use client";
import { useCallback, useEffect, useMemo, useState, type ComponentType } from "react";
import { clinicians, concernLabels, modalityLabels, type Concern, type Language, type Modality } from "@/content/clinicians";
import { insurers, type InsurerId } from "@/content/insurers";
import { StaticGrid } from "./StaticGrid";
import type { Clinician } from "@/content/clinicians";
import { Icon } from "@/components/ui/Icon";
import { Button } from "@/components/ui/Button";

type Filters = { concern: Concern[]; modality: Modality[]; ins: InsurerId[]; lang: Language[]; setting: ("inperson" | "telehealth")[]; accepting: boolean };
const empty: Filters = { concern: [], modality: [], ins: [], lang: [], setting: [], accepting: false };

const groups: { key: Exclude<keyof Filters, "accepting">; label: string; options: { value: string; label: string }[] }[] = [
  { key: "concern", label: "Specialty", options: (Object.keys(concernLabels) as Concern[]).map((v) => ({ value: v, label: concernLabels[v] })) },
  { key: "modality", label: "Approach", options: (Object.keys(modalityLabels) as Modality[]).filter((m) => clinicians.some((c) => c.modalities.includes(m))).map((v) => ({ value: v, label: modalityLabels[v] })) },
  { key: "ins", label: "Insurance", options: (Object.keys(insurers) as InsurerId[]).filter((i) => clinicians.some((c) => c.insurers.includes(i))).map((v) => ({ value: v, label: insurers[v] })) },
  { key: "lang", label: "Language", options: (["English", "Spanish", "Korean", "Japanese", "Tamil"] as Language[]).map((v) => ({ value: v, label: v })) },
  { key: "setting", label: "Format", options: [{ value: "inperson", label: "In person" }, { value: "telehealth", label: "Telehealth" }] },
];

function parse(search: string): Filters {
  const p = new URLSearchParams(search);
  const list = <T,>(k: string) => (p.get(k)?.split(",").filter(Boolean) ?? []) as T[];
  return { concern: list("concern"), modality: list("modality"), ins: list("ins"), lang: list("lang"), setting: list("setting"), accepting: p.get("accepting") === "1" };
}

function serialize(f: Filters) {
  const p = new URLSearchParams();
  (["concern", "modality", "ins", "lang", "setting"] as const).forEach((k) => f[k].length && p.set(k, f[k].join(",")));
  if (f.accepting) p.set("accepting", "1");
  const s = p.toString();
  return s ? `?${s}` : window.location.pathname;
}

function matches(f: Filters) {
  return clinicians.filter(
    (c) =>
      (!f.concern.length || f.concern.some((x) => c.concerns.includes(x))) &&
      (!f.modality.length || f.modality.some((x) => c.modalities.includes(x))) &&
      (!f.ins.length || f.ins.some((x) => c.insurers.includes(x))) &&
      (!f.lang.length || f.lang.some((x) => c.languages.includes(x))) &&
      (!f.setting.length || f.setting.some((x) => (x === "telehealth" ? c.settings.includes("telehealth") : c.settings.some((s) => s !== "telehealth")))) &&
      (!f.accepting || c.accepting !== "waitlist"),
  );
}

export function TeamDirectory() {
  const [f, setF] = useState<Filters>(empty);
  const [ready, setReady] = useState(false);
  const [panel, setPanel] = useState(false);
  // framer-motion only matters once filters change, so it loads on first intent or when the page is idle.
  const [Animated, setAnimated] = useState<ComponentType<{ list: Clinician[] }> | null>(null);
  const loadMotion = useCallback(() => {
    if (Animated) return;
    import("./DirectoryGrid").then((m) => setAnimated(() => m.default));
  }, [Animated]);

  useEffect(() => {
    const t = window.setTimeout(loadMotion, 6000);
    return () => window.clearTimeout(t);
  }, [loadMotion]);

  useEffect(() => {
    setF(parse(window.location.search));
    setReady(true);
    // popstate covers back/forward; halden:filters is sent by the nav menu when it pushes a
    // new filter URL while this page is already open.
    const onPop = () => setF(parse(window.location.search));
    window.addEventListener("popstate", onPop);
    window.addEventListener("halden:filters", onPop);
    return () => {
      window.removeEventListener("popstate", onPop);
      window.removeEventListener("halden:filters", onPop);
    };
  }, []);

  useEffect(() => {
    if (ready) window.history.replaceState(null, "", serialize(f));
  }, [f, ready]);

  const list = useMemo(() => matches(f), [f]);
  const active = groups.reduce((n, g) => n + f[g.key].length, 0) + (f.accepting ? 1 : 0);

  const toggle = (k: Exclude<keyof Filters, "accepting">, v: string) =>
    setF((x) => ({ ...x, [k]: (x[k] as string[]).includes(v) ? (x[k] as string[]).filter((y) => y !== v) : [...(x[k] as string[]), v] }));

  const countIf = (k: Exclude<keyof Filters, "accepting">, v: string) => {
    const next = { ...f, [k]: (f[k] as string[]).includes(v) ? f[k] : [...(f[k] as string[]), v] } as Filters;
    return matches(next).length;
  };

  return (
    <div className="grid-stage gap-y-s7">
        <div className="col-span-full lg:col-span-3" onPointerEnter={loadMotion} onFocusCapture={loadMotion} onTouchStart={loadMotion}>
          <div className="flex items-center justify-between lg:hidden">
            <Button variant="secondary" aria-expanded={panel} aria-controls="filters" onClick={() => setPanel((p) => !p)} iconLeft="search">
              Filters{active ? ` (${active})` : ""}
            </Button>
            <p className="t-small t-num muted" aria-hidden>{list.length} of {clinicians.length}</p>
          </div>
          <div id="filters" role="group" aria-label="Filter clinicians" className={`${panel ? "block" : "hidden"} mt-s5 lg:sticky lg:top-[calc(var(--header-h-compact)+1.5rem)] lg:mt-0 lg:block`}>
            <label className="flex min-h-tap cursor-pointer items-center justify-between gap-s4 border-b border-line pb-s3">
              <span className="t-body font-[520]">Accepting new clients</span>
              <span className="relative inline-flex">
                <input type="checkbox" role="switch" checked={f.accepting} onChange={(e) => setF((x) => ({ ...x, accepting: e.target.checked }))} className="peer sr-only" />
                <span aria-hidden className="h-[1.5rem] w-[2.6rem] rounded-pill border border-line-strong bg-raised transition-colors duration-[var(--t-state)] peer-checked:border-ink peer-checked:bg-ink peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-focus" />
                <span aria-hidden className="absolute left-[0.2rem] top-1/2 size-[1.05rem] -translate-y-1/2 rounded-full bg-ink transition-transform duration-[var(--t-state)] ease-[var(--ease-glide)] peer-checked:translate-x-[1.1rem] peer-checked:bg-paper" />
              </span>
            </label>
            {groups.map((g) => (
              <fieldset key={g.key} className="border-b border-line py-s4">
                <legend className="t-label muted float-left mb-s3 w-full">{g.label}</legend>
                <div className="clear-both flex flex-wrap gap-s2">
                  {g.options.map((o) => {
                    const on = (f[g.key] as string[]).includes(o.value);
                    const n = countIf(g.key, o.value);
                    return (
                      <button
                        key={o.value}
                        type="button"
                        aria-pressed={on}
                        disabled={!on && n === 0}
                        onClick={() => toggle(g.key, o.value)}
                        className={`inline-flex min-h-tap items-center gap-s2 rounded-pill border px-s4 t-small transition-colors duration-[var(--t-state)] disabled:cursor-not-allowed disabled:opacity-45 ${on ? "border-ink bg-ink text-paper" : "border-line-strong bg-raised hover:border-ink"}`}
                      >
                        {on ? <Icon name="check" className="size-[0.9rem]" /> : null}
                        {o.label}
                        <span className={`t-num ${on ? "text-paper/70" : "text-ink-muted"}`}>{n}</span>
                      </button>
                    );
                  })}
                </div>
              </fieldset>
            ))}
            {active ? (
              <Button variant="quiet" className="mt-s4 -ml-s2" onClick={() => setF(empty)}>
                Clear all filters
              </Button>
            ) : null}
          </div>
        </div>

        <div className="col-span-full lg:col-span-9">
          <p className="t-small t-num muted mb-s5" role="status" aria-live="polite">
            {list.length === clinicians.length ? `Showing all ${clinicians.length} clinicians` : `${list.length} of ${clinicians.length} clinicians match`}
          </p>
          {list.length ? (
            Animated ? <Animated list={list} /> : <StaticGrid list={list} />
          ) : (
              <div className="grid place-items-start gap-s5 border-t border-line py-s9 md:grid-cols-[8rem_1fr] md:gap-s7">
                <svg viewBox="0 0 80 100" className="w-[6rem]" aria-hidden fill="none" stroke="var(--color-line-strong)" strokeWidth="1.2">
                  <path d="M4 98V40a36 36 0 0 1 72 0v58Z" />
                  <path d="M4 74c14-6 22-4 36-9s24-4 36 1" strokeDasharray="3 4" />
                </svg>
                <div>
                  <h2 className="t-h2">Nobody matches all of that, <span className="voice">yet.</span></h2>
                  <p className="t-body muted mt-s3 max-w-[48ch]">Try removing a filter or two. Or call us: intake knows who has openings this week, and who is about to.</p>
                  <div className="mt-s5 flex flex-wrap gap-s3">
                    <Button onClick={() => setF(empty)}>Clear filters</Button>
                  </div>
                </div>
              </div>
            )}
        </div>
      </div>
  );
}
