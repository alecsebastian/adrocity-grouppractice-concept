"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { MouseEvent, ReactNode } from "react";
import { practice } from "@/content/practice";
import { getClinician, acceptingLabel, clinicians } from "@/content/clinicians";
import { Art, type ArtName } from "@/components/ui/Art";
import { Icon, type IconName } from "@/components/ui/Icon";
import { Portrait } from "@/components/ui/Portrait";
import { ButtonLink } from "@/components/ui/Button";

export type MenuId = "care" | "approaches" | "team";

export const menus: { id: MenuId; label: string }[] = [
  { id: "care", label: "Find care" },
  { id: "approaches", label: "Approaches" },
  { id: "team", label: "Team" },
];

const start: { href: string; icon: IconName; title: string; desc: string }[] = [
  { href: "/get-started/", icon: "search", title: "Find my match", desc: "Four questions, three people worth a call." },
  { href: "/#trust", icon: "shield", title: "Check my insurance", desc: "See if your plan is in network." },
  { href: "/#journey", icon: "route", title: "What happens next", desc: "From the first call to the first session." },
  { href: practice.phoneHref, icon: "phone", title: "Talk to a person", desc: "Weekdays, 8 am to 6 pm Eastern." },
];

const reasons: { concern: string; label: string }[] = [
  { concern: "anxiety", label: "Anxiety and worry" },
  { concern: "mood", label: "Low mood" },
  { concern: "trauma", label: "Trauma" },
  { concern: "relationships", label: "Relationships" },
  { concern: "grief", label: "Grief and loss" },
  { concern: "transitions", label: "New parents and big changes" },
];

const approaches: { href: string; art: ArtName; title: string; desc: string }[] = [
  { href: "/services/trauma-and-emdr/", art: "mod-trauma", title: "Trauma and EMDR", desc: "A gentle rhythm while a hard memory loses its charge." },
  { href: "/team/?modality=cbt,act", art: "mod-cbt", title: "CBT and ACT", desc: "Practical tools for the thoughts that run the show." },
  { href: "/team/?modality=couples", art: "mod-couples", title: "Couples", desc: "Gottman and EFT, to slow the argument down." },
  { href: "/#approaches", art: "mod-groups", title: "Groups", desc: "Three running this season, with fixed membership." },
  { href: "/team/?modality=dbt,family", art: "mod-teens", title: "Teens and families", desc: "Teens on their own, parents when it helps." },
  { href: "/get-started/", art: "step-1", title: "Not sure which fits?", desc: "Tell us what is going on and we will suggest one." },
];

const people = ["maya-okafor", "daniel-reyes", "hannah-lindqvist", "priya-raman", "marcus-bell", "sofia-castellanos"].map((s) => getClinician(s)!);

/**
 * A link inside the menu. Filter links to the team page, followed while the team page is already
 * open, push the new URL and tell the directory to re-read it: Next does not remount a page whose
 * path is unchanged, so the list would otherwise keep its old filters.
 */
function MenuLink({ href, onNavigate, className, children }: { href: string; onNavigate: () => void; className: string; children: ReactNode }) {
  const pathname = usePathname();
  const onClick = (e: MouseEvent<HTMLAnchorElement>) => {
    if (href.startsWith("/team/?") && pathname === "/team/" && !e.metaKey && !e.ctrlKey && !e.shiftKey) {
      e.preventDefault();
      window.history.pushState(null, "", href);
      window.dispatchEvent(new Event("halden:filters"));
    }
    onNavigate();
  };
  if (href.startsWith("tel:")) {
    return <a href={href} onClick={onNavigate} className={className}>{children}</a>;
  }
  return <Link href={href} onClick={onClick} className={className}>{children}</Link>;
}

const row = "group/row flex items-start gap-s4 rounded-[var(--radius-sm)] p-s3 transition-colors duration-[var(--t-hover)] hover:bg-ink/[0.04] focus-visible:bg-ink/[0.04]";
const colHead = "t-label muted px-s3";

function Feature({ art, eyebrow, title, href, cta, onNavigate }: { art: ArtName; eyebrow: string; title: ReactNode; href: string; cta: string; onNavigate: () => void }) {
  return (
    <div className="relative isolate flex min-h-[18rem] flex-col justify-end overflow-hidden rounded-[var(--radius-md)] p-s4 text-white">
      <Art name={art} className="scene-img" sizes="22rem" />
      <div aria-hidden className="scrim bg-[linear-gradient(180deg,transparent_30%,rgb(10_16_14/0.7)_100%)]" />
      <p className="t-label text-white/80">{eyebrow}</p>
      <p className="t-h3 on-image mt-s2">{title}</p>
      <ButtonLink href={href} tone="dark" variant="accent" icon="arrow" onClick={onNavigate} className="mt-s4 self-start !min-h-[2.75rem]">
        {cta}
      </ButtonLink>
    </div>
  );
}

/** The panel for one menu. Rendered inside the header's floating surface. */
export function MegaPanel({ id, onNavigate }: { id: MenuId; onNavigate: () => void }) {
  if (id === "care") {
    return (
      <div className="grid grid-cols-[1.15fr_1fr_0.95fr] gap-s5">
        <div>
          <p className={colHead}>Start here</p>
          <ul className="mt-s2">
            {start.map((s) => (
              <li key={s.title}>
                <MenuLink href={s.href} onNavigate={onNavigate} className={row}>
                  <span className="grid size-[2.5rem] shrink-0 place-items-center rounded-[var(--radius-sm)] bg-accent-wash text-accent-ink transition-colors duration-[var(--t-hover)] group-hover/row:bg-accent">
                    <Icon name={s.icon} className="size-[1.2rem]" />
                  </span>
                  <span>
                    <span className="block t-body font-[560] leading-snug">{s.title}</span>
                    <span className="block t-small muted">{s.desc}</span>
                  </span>
                </MenuLink>
              </li>
            ))}
          </ul>
        </div>
        <div className="border-l border-line pl-s5">
          <p className={colHead}>Common reasons people call</p>
          <ul className="mt-s2">
            {reasons.map((r) => (
              <li key={r.concern}>
                <MenuLink href={`/team/?concern=${r.concern}`} onNavigate={onNavigate} className={`${row} items-center justify-between !py-s2`}>
                  <span className="t-body">{r.label}</span>
                  <Icon name="arrow" className="size-[1rem] -translate-x-s1 opacity-0 transition-[opacity,translate] duration-[var(--t-hover)] group-hover/row:translate-x-0 group-hover/row:opacity-60" />
                </MenuLink>
              </li>
            ))}
          </ul>
        </div>
        <Feature art="step-3" eyebrow="Not sure where to start?" title={<>Two minutes, <span className="voice">no wrong answers.</span></>} href="/get-started/" cta="Find my match" onNavigate={onNavigate} />
      </div>
    );
  }

  if (id === "approaches") {
    return (
      <div className="grid grid-cols-[2fr_0.95fr] gap-s5">
        <div>
          <p className={colHead}>How we work</p>
          <ul className="mt-s2 grid grid-cols-2 gap-x-s3">
            {approaches.map((a) => (
              <li key={a.title}>
                <MenuLink href={a.href} onNavigate={onNavigate} className={row}>
                  <span className="relative size-[3.5rem] shrink-0 overflow-hidden rounded-[var(--radius-sm)]">
                    <Art name={a.art} sizes="4rem" className="absolute inset-0" imgClassName="size-full object-cover transition-transform duration-[600ms] ease-[var(--ease-settle)] group-hover/row:scale-[1.08]" />
                  </span>
                  <span>
                    <span className="block t-body font-[560] leading-snug">{a.title}</span>
                    <span className="block t-small muted text-pretty">{a.desc}</span>
                  </span>
                </MenuLink>
              </li>
            ))}
          </ul>
        </div>
        <Feature art="mod-trauma" eyebrow="Guide" title={<>Trauma and EMDR, <span className="voice">explained plainly.</span></>} href="/services/trauma-and-emdr/" cta="Read the guide" onNavigate={onNavigate} />
      </div>
    );
  }

  return (
    <div className="grid grid-cols-[2fr_0.95fr] gap-s5">
      <div>
        <p className={colHead}>Some of the people you would see</p>
        <ul className="mt-s2 grid grid-cols-2 gap-x-s3">
          {people.map((c) => (
            <li key={c.slug}>
              <MenuLink href={`/team/${c.slug}/`} onNavigate={onNavigate} className={`${row} items-center`}>
                <Portrait name={c.name} tone={c.tone} photo={c.photo} sizes="4rem" className="w-[3.5rem] shrink-0 !rounded-[var(--radius-sm)]" />
                <span className="min-w-0">
                  <span className="block t-body font-[560] leading-snug">{c.name}</span>
                  <span className="block truncate t-small muted">{c.specialties.slice(0, 2).join(", ")}</span>
                  <span className="mt-s1 flex items-center gap-s2 t-small">
                    <span aria-hidden className={`size-[0.45rem] rounded-full ${c.accepting === "yes" ? "bg-open" : c.accepting === "limited" ? "bg-accent-strong" : "bg-line-strong"}`} />
                    {acceptingLabel[c.accepting]}
                  </span>
                </span>
              </MenuLink>
            </li>
          ))}
        </ul>
      </div>
      <div className="flex flex-col rounded-[var(--radius-md)] bg-surface p-s5">
        <p className="t-label muted">The whole team</p>
        <p className="t-h3 mt-s3">{clinicians.length} licensed clinicians, <span className="voice">one intake team.</span></p>
        <ul className="mt-s4 space-y-s1">
          <li><MenuLink href="/team/?accepting=1" onNavigate={onNavigate} className="link inline-flex min-h-tap items-center t-small">Who is taking new clients</MenuLink></li>
          <li><MenuLink href="/team/?setting=telehealth" onNavigate={onNavigate} className="link inline-flex min-h-tap items-center t-small">Who offers video sessions</MenuLink></li>
        </ul>
        <ButtonLink href="/team/" variant="primary" icon="arrow" onClick={onNavigate} className="mt-auto self-start !min-h-[2.75rem]">Meet all {clinicians.length}</ButtonLink>
      </div>
    </div>
  );
}

/** The same content for the mobile sheet: each menu as a native disclosure. */
export function MobileMenuGroups({ onNavigate }: { onNavigate: () => void }) {
  const groups: { id: MenuId; label: string; links: { href: string; label: string }[] }[] = [
    { id: "care", label: "Find care", links: [...start.map((s) => ({ href: s.href, label: s.title })), ...reasons.slice(0, 3).map((r) => ({ href: `/team/?concern=${r.concern}`, label: r.label }))] },
    { id: "approaches", label: "Approaches", links: approaches.map((a) => ({ href: a.href, label: a.title })) },
    { id: "team", label: "Team", links: [...people.slice(0, 4).map((c) => ({ href: `/team/${c.slug}/`, label: c.name })), { href: "/team/", label: `Meet all ${clinicians.length}` }] },
  ];
  return (
    <>
      {groups.map((g) => (
        <li key={g.id} className="border-b border-line">
          <details className="group/d">
            <summary className="flex min-h-[3.5rem] cursor-pointer list-none items-center justify-between t-h3 [&::-webkit-details-marker]:hidden">
              {g.label}
              <Icon name="chevron" className="size-[1.25rem] text-ink-muted transition-transform duration-[var(--t-state)] group-open/d:rotate-180" />
            </summary>
            <ul className="pb-s4">
              {g.links.map((l) => (
                <li key={l.href + l.label}>
                  <MenuLink href={l.href} onNavigate={onNavigate} className="flex min-h-tap items-center t-body muted hover:text-ink">{l.label}</MenuLink>
                </li>
              ))}
            </ul>
          </details>
        </li>
      ))}
    </>
  );
}
