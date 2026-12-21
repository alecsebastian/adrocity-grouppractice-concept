"use client";
import type { ReactNode } from "react";
import { Icon } from "./Icon";

/** Choice card: a real radio or checkbox with a large label target. */
export function ChoiceCard({
  type,
  name,
  value,
  checked,
  onChange,
  children,
  hint,
  disabled,
}: {
  type: "radio" | "checkbox";
  name: string;
  value: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  children: ReactNode;
  hint?: string;
  disabled?: boolean;
}) {
  return (
    <label
      className={`group relative flex min-h-[3.25rem] cursor-pointer items-start gap-s3 rounded-sm border bg-raised px-s4 py-s3 transition-[border-color,background-color] duration-[var(--t-state)] ease-[var(--ease-glide)] has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-focus has-[:disabled]:cursor-not-allowed has-[:disabled]:opacity-45 ${
        checked ? "border-secondary shadow-[inset_0_0_0_1px_var(--color-secondary)]" : "border-line-strong hover:border-ink"
      }`}
    >
      <input type={type} name={name} value={value} checked={checked} disabled={disabled} onChange={(e) => onChange(e.target.checked)} className="peer sr-only" />
      <span
        aria-hidden
        className={`mt-[0.2em] grid size-[1.125rem] shrink-0 place-items-center border transition-colors duration-[var(--t-state)] ${type === "radio" ? "rounded-full" : "rounded-xs"} ${
          checked ? "border-secondary bg-secondary text-raised" : "border-line-strong"
        }`}
      >
        {checked ? <Icon name="check" className="size-[0.8rem]" /> : null}
      </span>
      <span className="flex flex-col">
        <span className="t-body leading-snug">{children}</span>
        {hint ? <span className="t-small muted mt-s1">{hint}</span> : null}
      </span>
    </label>
  );
}

/** Segmented single choice (radio group styled as joined buttons). */
export function Segmented<T extends string>({ name, legend, options, value, onChange, className = "" }: { name: string; legend: string; options: { value: T; label: string }[]; value: T; onChange: (v: T) => void; className?: string }) {
  return (
    <fieldset className={className}>
      <legend className="t-label muted mb-s3">{legend}</legend>
      <div className="inline-flex flex-wrap rounded-pill border border-line-strong p-[0.1875rem]">
        {options.map((o) => (
          <label
            key={o.value}
            className={`relative flex min-h-tap cursor-pointer items-center rounded-pill px-s4 t-small transition-colors duration-[var(--t-state)] has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-focus ${
              value === o.value ? "bg-ink text-paper" : "hover:bg-surface"
            }`}
          >
            <input type="radio" name={name} value={o.value} checked={value === o.value} onChange={() => onChange(o.value)} className="sr-only" />
            {o.label}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export function FieldError({ id, children }: { id: string; children?: ReactNode }) {
  if (!children) return null;
  return (
    <p id={id} className="mt-s2 flex items-start gap-s2 t-small text-alert">
      <Icon name="alert" className="mt-[0.15em] size-[1rem] shrink-0" />
      <span>{children}</span>
    </p>
  );
}
