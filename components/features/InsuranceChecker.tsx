"use client";
import { useId, useMemo, useRef, useState } from "react";
import { searchPlans, type Plan } from "@/content/insurers";
import { practice } from "@/content/practice";
import { Icon } from "@/components/ui/Icon";

/** Type-ahead over accepted plans (WAI-ARIA 1.2 combobox with list autocomplete). */
export function InsuranceChecker({ onPick, compact = false, label = "Check your insurance" }: { onPick?: (p: Plan) => void; compact?: boolean; label?: string }) {
  const id = useId();
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const [picked, setPicked] = useState<Plan | null>(null);
  const [noMatch, setNoMatch] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  const results = useMemo(() => searchPlans(q), [q]);

  const choose = (p: Plan) => {
    setPicked(p);
    setQ(p.name);
    setOpen(false);
    setActive(-1);
    setNoMatch(false);
    onPick?.(p);
  };

  const onKey = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setOpen(true);
      setActive((a) => Math.min(results.length - 1, a + 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((a) => Math.max(0, a - 1));
    } else if (e.key === "Enter") {
      if (open && active >= 0 && results[active]) {
        e.preventDefault();
        choose(results[active]);
      } else if (q.trim()) {
        e.preventDefault();
        if (results.length === 1) choose(results[0]);
        else if (!results.length) setNoMatch(true);
      }
    } else if (e.key === "Escape") {
      if (open) setOpen(false);
      else setQ("");
    }
  };

  const listId = `${id}-list`;
  const showList = open && q.trim().length > 0;

  return (
    <div className="relative">
      <label htmlFor={`${id}-input`} className="t-label muted block">{label}</label>
      <div className="relative mt-s3">
        <Icon name="search" className="pointer-events-none absolute left-s4 top-1/2 size-[1.1rem] -translate-y-1/2 text-ink-muted" />
        <input
          ref={input}
          id={`${id}-input`}
          role="combobox"
          aria-expanded={showList}
          aria-controls={listId}
          aria-autocomplete="list"
          aria-activedescendant={showList && active >= 0 ? `${id}-opt-${active}` : undefined}
          aria-describedby={`${id}-result`}
          autoComplete="off"
          spellCheck={false}
          placeholder="Start typing your plan, e.g. Blue Cross"
          value={q}
          onChange={(e) => {
            setQ(e.target.value);
            setOpen(true);
            setActive(-1);
            setPicked(null);
            setNoMatch(false);
          }}
          onFocus={() => q && setOpen(true)}
          onBlur={() => window.setTimeout(() => setOpen(false), 120)}
          onKeyDown={onKey}
          className={`w-full rounded-sm border border-line-strong bg-raised pl-s8 pr-s4 text-ink placeholder:text-ink-muted transition-colors duration-[var(--t-hover)] hover:border-ink focus-visible:border-secondary ${compact ? "min-h-tap" : "min-h-[3.25rem]"}`}
        />
        {showList ? (
          <ul id={listId} role="listbox" aria-label="Matching plans" className="absolute inset-x-0 top-full z-20 mt-s1 overflow-hidden rounded-sm border border-line-strong bg-raised shadow-[0_1.5rem_3rem_-1.5rem_rgba(24,32,30,0.35)]">
            {results.length ? (
              results.map((p, i) => (
                <li
                  key={p.id}
                  id={`${id}-opt-${i}`}
                  role="option"
                  aria-selected={i === active}
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => choose(p)}
                  onMouseEnter={() => setActive(i)}
                  className={`flex min-h-tap cursor-pointer items-center justify-between gap-s4 px-s4 py-s2 t-body ${i === active ? "bg-surface" : ""}`}
                >
                  <span>{p.name}</span>
                  <span className={`t-label ${p.network === "in" ? "text-secondary" : "text-ink-muted"}`}>{p.network === "in" ? "In network" : "Out of network"}</span>
                </li>
              ))
            ) : (
              <li role="option" aria-selected={false} aria-disabled className="px-s4 py-s3 t-small muted">No plan matched. Call us and we will check.</li>
            )}
          </ul>
        ) : null}
      </div>
      <div id={`${id}-result`} aria-live="polite" className="mt-s4 min-h-[3.2em]">
        {picked ? (
          <p className="t-small text-pretty">
            <strong className={`font-[560] ${picked.network === "in" ? "text-secondary" : "text-ink"}`}>
              {picked.network === "in" ? `${picked.name} is typically in network.` : `${picked.name} is typically out of network.`}
            </strong>{" "}
            <span className="muted">
              {picked.network === "in"
                ? "We verify your benefits before your first session and tell you what a visit will typically cost."
                : picked.note ?? "You can still see us and submit a superbill for reimbursement. We verify before your first session either way."}
            </span>
          </p>
        ) : noMatch ? (
          <p className="t-small muted">
            We did not find that plan. Call <a className="link t-num" href={practice.phoneHref}>{practice.phone}</a> and we will check it for you.
          </p>
        ) : (
          <p className="t-small muted">Coverage depends on your plan. We always verify before your first session.</p>
        )}
      </div>
    </div>
  );
}
