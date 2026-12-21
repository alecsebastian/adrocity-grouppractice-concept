import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { Icon, type IconName } from "./Icon";

type Variant = "primary" | "secondary" | "accent" | "quiet";
type Tone = "light" | "dark";

const base =
  "group/btn inline-flex items-center justify-center gap-s3 rounded-pill min-h-[max(3rem,44px)] px-s5 py-s3 font-sans font-[540] text-[length:var(--fs-small)] leading-none tracking-[0.005em] whitespace-nowrap transition-[background-color,color,border-color,box-shadow,scale] duration-[var(--t-hover)] ease-[var(--ease-respond)] disabled:opacity-45 disabled:cursor-not-allowed active:duration-[var(--t-press)] active:scale-[0.98] motion-reduce:active:scale-100";

// Light = on paper or white cards. Dark = on imagery or night panels, where secondary is glass.
const variants: Record<Tone, Record<Variant, string>> = {
  light: {
    primary: "bg-ink text-white hover:bg-[#26302d] active:bg-black",
    secondary: "border border-line-strong/60 bg-raised text-ink hover:border-ink active:bg-surface",
    accent: "bg-accent text-ink hover:bg-accent-strong active:bg-[#a6cf6f]",
    quiet: "text-ink underline decoration-1 underline-offset-[0.25em] decoration-[color-mix(in_srgb,currentColor_40%,transparent)] hover:decoration-current px-s2",
  },
  dark: {
    primary: "bg-white text-ink hover:bg-[#ecebe6] active:bg-[#dcdad3]",
    secondary: "glass hover:bg-white/24 active:bg-white/30",
    accent: "bg-accent text-ink hover:bg-accent-strong active:bg-[#a6cf6f]",
    quiet: "text-white underline decoration-1 underline-offset-[0.25em] decoration-[color-mix(in_srgb,currentColor_40%,transparent)] hover:decoration-current px-s2",
  },
};

type Common = { variant?: Variant; tone?: Tone; icon?: IconName; iconLeft?: IconName; children: ReactNode; className?: string };

function Inner({ icon, iconLeft, children }: Pick<Common, "icon" | "iconLeft" | "children">) {
  return (
    <>
      {iconLeft ? <Icon name={iconLeft} className="size-[1.15em] shrink-0" /> : null}
      <span>{children}</span>
      {icon ? <Icon name={icon} className="size-[1.15em] shrink-0 transition-transform duration-[var(--t-hover)] ease-[var(--ease-respond)] group-hover/btn:translate-x-[0.2rem]" /> : null}
    </>
  );
}

export function ButtonLink({ href, variant = "primary", tone = "light", icon, iconLeft, children, className = "", ...rest }: Common & Omit<ComponentProps<typeof Link>, "className" | "children">) {
  const cls = `${base} ${variants[tone][variant]} ${className}`;
  const h = String(href);
  if (h.startsWith("tel:") || h.startsWith("mailto:") || h.startsWith("http") || h.startsWith("sms:")) {
    return (
      <a href={h} className={cls} {...(rest as ComponentProps<"a">)}>
        <Inner icon={icon} iconLeft={iconLeft}>{children}</Inner>
      </a>
    );
  }
  return (
    <Link href={href} className={cls} {...rest}>
      <Inner icon={icon} iconLeft={iconLeft}>{children}</Inner>
    </Link>
  );
}

export function Button({ variant = "primary", tone = "light", icon, iconLeft, children, className = "", loading, ...rest }: Common & { loading?: boolean } & Omit<ComponentProps<"button">, "className" | "children">) {
  return (
    <button className={`${base} ${variants[tone][variant]} ${className}`} aria-busy={loading || undefined} disabled={loading || rest.disabled} {...rest}>
      {loading ? (
        <span className="inline-flex items-center gap-s2">
          Sending
          <span aria-hidden className="inline-flex gap-[0.2em]">
            {[0, 1, 2].map((i) => (
              <span key={i} className="size-[0.25em] rounded-full bg-current animate-[pulse-dot_1.2s_var(--ease-breath)_infinite]" style={{ animationDelay: `${i * 0.2}s` }} />
            ))}
          </span>
        </span>
      ) : (
        <Inner icon={icon} iconLeft={iconLeft}>{children}</Inner>
      )}
    </button>
  );
}
