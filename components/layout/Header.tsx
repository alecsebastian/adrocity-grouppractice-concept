"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState, type KeyboardEvent as ReactKeyboardEvent, type PointerEvent as ReactPointerEvent } from "react";
import { practice, crisis } from "@/content/practice";
import { usePhoneStatus } from "@/hooks/usePhoneStatus";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Wordmark } from "./Wordmark";
import { MegaPanel, MobileMenuGroups, menus, type MenuId } from "./MegaMenu";

const links = [
  { href: "/#locations", label: "Locations" },
  { href: "/#faq", label: "FAQ" },
];

// Hover intent: a short delay before opening stops the panel flashing as the pointer crosses
// the nav; a longer one before closing lets the pointer travel from trigger to panel.
const OPEN_DELAY = 90;
const CLOSE_DELAY = 220;

export function Header() {
  const pathname = usePathname();
  const reduced = useReducedMotion();
  const [hidden, setHidden] = useState(false);
  const [overHero, setOverHero] = useState(false);
  const [menu, setMenu] = useState(false);
  const [help, setHelp] = useState(false);
  const [mega, setMega] = useState<MenuId | null>(null);
  // The last panel shown stays rendered while the surface fades out, so it never empties mid-fade.
  const [shown, setShown] = useState<MenuId>("care");
  // Panels mount on the first approach to the nav, so their images load on hover rather than with every page.
  const [primed, setPrimed] = useState(false);
  const status = usePhoneStatus();
  const menuBtn = useRef<HTMLButtonElement>(null);
  const wrap = useRef<HTMLDivElement>(null);
  const triggers = useRef<Partial<Record<MenuId, HTMLButtonElement | null>>>({});
  const timer = useRef<number | undefined>(undefined);

  const clear = () => window.clearTimeout(timer.current);
  const openMenu = useCallback((id: MenuId) => {
    clear();
    setPrimed(true);
    setHelp(false);
    setShown(id);
    setMega(id);
  }, []);
  const closeMenu = useCallback(() => {
    clear();
    setMega(null);
  }, []);

  // Scroll: hide on the way down / show on the way up.
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (Math.abs(y - last) < 6) return;
      setHidden(y > last && y > 240);
      last = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    // Any section marked data-header-dark under the header line flips it to the dark tone.
    const darks = [...document.querySelectorAll("[data-header-dark]")];
    const hits = new Set<Element>();
    let io: IntersectionObserver | undefined;
    setOverHero(false);
    if (darks.length) {
      io = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => (e.isIntersecting ? hits.add(e.target) : hits.delete(e.target)));
          setOverHero(hits.size > 0);
        },
        { rootMargin: "-32px 0px -95% 0px" },
      );
      darks.forEach((d) => io!.observe(d));
    }
    return () => {
      window.removeEventListener("scroll", onScroll);
      io?.disconnect();
    };
  }, [pathname]);

  useEffect(() => {
    setMenu(false);
    setHelp(false);
    setMega(null);
  }, [pathname]);

  // Escape closes whatever is open and puts focus back on what opened it.
  useEffect(() => {
    if (!menu && !help && !mega) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (mega) triggers.current[mega]?.focus();
      else menuBtn.current?.focus();
      setMenu(false);
      setHelp(false);
      setMega(null);
    };
    // A press anywhere outside the header closes the mega panel.
    const onDown = (e: PointerEvent) => {
      if (mega && wrap.current && !wrap.current.contains(e.target as Node)) closeMenu();
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onDown);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onDown);
    };
  }, [menu, help, mega, closeMenu]);

  useEffect(() => clear, []);

  const onTriggerEnter = (id: MenuId) => (e: ReactPointerEvent) => {
    if (e.pointerType !== "mouse") return;
    clear();
    if (mega) openMenu(id); // already open: switch at once
    else timer.current = window.setTimeout(() => openMenu(id), OPEN_DELAY);
  };
  const onWrapLeave = (e: ReactPointerEvent) => {
    if (e.pointerType !== "mouse") return;
    clear();
    timer.current = window.setTimeout(() => setMega(null), CLOSE_DELAY);
  };

  // The panel sits after the nav in the DOM, so Tab is routed by hand: from an open trigger into its
  // panel, and from the panel's edges back to the trigger or on to the next nav item.
  const panelRef = useRef<HTMLDivElement>(null);
  const focusables = (id: MenuId) => [...(panelRef.current?.querySelectorAll<HTMLElement>(`[data-panel="${id}"] :is(a[href], button)`) ?? [])];
  const onTriggerKey = (id: MenuId) => (e: ReactKeyboardEvent) => {
    if (e.key !== "Tab" || e.shiftKey || mega !== id) return;
    const first = focusables(id)[0];
    if (first) {
      e.preventDefault();
      first.focus();
    }
  };
  const onPanelKey = (e: ReactKeyboardEvent) => {
    if (e.key !== "Tab" || !mega) return;
    const items = focusables(mega);
    const trigger = triggers.current[mega];
    if (e.shiftKey && document.activeElement === items[0]) {
      e.preventDefault();
      trigger?.focus();
    } else if (!e.shiftKey && document.activeElement === items[items.length - 1]) {
      e.preventDefault();
      const next = trigger?.closest("li")?.nextElementSibling?.querySelector<HTMLElement>("a, button");
      closeMenu();
      next?.focus();
    }
  };

  // The pill reads light whenever a panel of its own is open, so the panel and pill are one surface.
  const dark = overHero && !menu && !mega && !help;
  const tone = dark ? "dark" : "light";
  const hide = hidden && !reduced && !menu && !help && !mega;
  const navItem = `flex min-h-[2.5rem] items-center gap-s1 rounded-pill px-s4 t-small transition-colors duration-[var(--t-hover)] ${dark ? "hover:bg-white/14" : "hover:bg-ink/[0.06]"}`;

  return (
    <header
      data-tone={tone}
      className="pointer-events-none fixed inset-x-0 top-0 z-50 px-[calc(var(--inset)+0.5rem)] pt-[calc(var(--inset)+0.5rem)] md:px-s6 md:pt-s4"
    >
      {/* Only this wrapper moves when the header hides: a transform on <header> itself would become the containing block of the fixed mobile sheet. */}
      <div ref={wrap} className={`relative mx-auto max-w-[68rem] transition-[translate] duration-[var(--t-layout)] ease-[var(--ease-glide)] focus-within:translate-y-0 ${hide ? "-translate-y-[calc(100%+2rem)]" : ""}`} onPointerEnter={clear} onPointerLeave={onWrapLeave}>
        {/* Floating pill: glass over scenes, frosted white over paper. */}
        <div
          className={`pointer-events-auto flex h-[3.5rem] items-center gap-s4 rounded-pill pl-s5 pr-s2 transition-[background-color,border-color,box-shadow,color] duration-[var(--t-state)] ease-[var(--ease-glide)] ${
            dark ? "glass-dark" : "frost !shadow-[0_0.75rem_2rem_-1rem_rgb(18_24_22/0.25)]"
          }`}
        >
          <Link href="/" className="flex min-h-tap shrink-0 items-center" aria-label={`${practice.name}, home`}>
            <Wordmark />
          </Link>

          <nav aria-label="Main" className="mx-auto hidden lg:block" onPointerEnter={() => setPrimed(true)} onFocus={() => setPrimed(true)}>
            <ul className="flex items-center gap-s1">
              {menus.map((m) => {
                const open = mega === m.id;
                const active = (m.id === "team" && pathname.startsWith("/team")) || (m.id === "approaches" && pathname.startsWith("/services"));
                return (
                  <li key={m.id}>
                    <button
                      ref={(el) => {
                        triggers.current[m.id] = el;
                      }}
                      type="button"
                      aria-expanded={open}
                      aria-controls="mega-panel"
                      onPointerEnter={onTriggerEnter(m.id)}
                      onKeyDown={onTriggerKey(m.id)}
                      onClick={() => (open ? closeMenu() : openMenu(m.id))}
                      className={`${navItem} ${open ? (dark ? "bg-white/16" : "bg-ink/[0.07]") : active ? (dark ? "bg-white/10" : "bg-ink/[0.05]") : ""}`}
                    >
                      {m.label}
                      <Icon name="chevron" className={`size-[0.95rem] opacity-70 transition-transform duration-[var(--t-state)] ease-[var(--ease-glide)] ${open ? "rotate-180" : ""}`} />
                    </button>
                  </li>
                );
              })}
              {links.map((n) => (
                <li key={n.href}>
                  <Link href={n.href} onPointerEnter={() => mega && closeMenu()} className={navItem}>
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="ml-auto hidden items-center gap-s2 lg:flex">
            <button
              type="button"
              aria-expanded={help}
              aria-controls="help-panel"
              onClick={() => {
                setMega(null);
                setHelp((h) => !h);
              }}
              className={navItem}
            >
              <span aria-hidden className={`mr-s1 size-[0.45rem] rounded-full ${status ? (status.open ? "bg-open" : "bg-current opacity-50") : "bg-transparent"}`} />
              Need help now?
            </button>
            <ButtonLink href="/get-started/" tone={tone} variant={dark ? "accent" : "primary"} icon="arrow" className="!min-h-[2.75rem]">
              Find a clinician
            </ButtonLink>
          </div>

          <div className="ml-auto flex items-center gap-s1 lg:hidden">
            <a href={practice.phoneHref} className="grid size-tap place-items-center rounded-pill" aria-label={`Call ${practice.phone}`}>
              <Icon name="phone" className="size-[1.25rem]" />
            </a>
            <button ref={menuBtn} type="button" className="grid size-tap place-items-center rounded-pill" aria-expanded={menu} aria-controls="mobile-menu" onClick={() => setMenu((m) => !m)}>
              <span className="sr-only">{menu ? "Close menu" : "Open menu"}</span>
              <Icon name={menu ? "close" : "menu"} className="size-[1.4rem]" />
            </button>
          </div>
        </div>

        {/* Mega panel: stays mounted so it can fade; inert while closed, so it is out of the tab order. */}
        <div
          id="mega-panel"
          ref={panelRef}
          onKeyDown={onPanelKey}
          inert={!mega}
          className={`frost absolute inset-x-0 top-full mt-s2 hidden origin-top rounded-[var(--radius-lg)] p-s4 text-ink transition-[opacity,translate,scale] duration-[var(--t-state)] ease-[var(--ease-glide)] lg:block ${
            mega ? "pointer-events-auto translate-y-0 scale-100 opacity-100" : "pointer-events-none -translate-y-s2 scale-[0.985] opacity-0"
          }`}
        >
          {/* All three share one grid cell: the panel keeps the tallest height, and switching crossfades instead of jumping. */}
          <div className="grid">
            {primed
              ? menus.map((m) => (
                  <div
                    key={m.id}
                    data-panel={m.id}
                    className={`[grid-area:1/1] transition-[opacity,visibility] duration-[var(--t-state)] ease-[var(--ease-glide)] ${shown === m.id ? "visible opacity-100" : "invisible opacity-0"}`}
                  >
                    <MegaPanel id={m.id} onNavigate={closeMenu} />
                  </div>
                ))
              : null}
          </div>
        </div>

        {help ? (
          <div id="help-panel" className="frost pointer-events-auto mt-s2 rounded-[var(--radius-lg)] text-ink">
            <div className="flex flex-col gap-s4 p-s5 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <p className="t-body measure">{crisis.line}</p>
                <p className="t-small muted mt-s1 t-num">Our office: <a className="link" href={practice.phoneHref}>{practice.phone}</a>{status ? ` · ${status.short}` : ""}</p>
              </div>
              <div className="flex flex-wrap gap-s3">
                <ButtonLink href={crisis.lifeline.href} variant="primary">{crisis.lifeline.label}</ButtonLink>
                <ButtonLink href={crisis.emergency.href} variant="secondary">{crisis.emergency.label}</ButtonLink>
                <button type="button" onClick={() => setHelp(false)} className="min-h-tap px-s3 t-small underline underline-offset-[0.3em]">Close</button>
              </div>
            </div>
          </div>
        ) : null}
      </div>

      {menu ? (
        <div id="mobile-menu" className="pointer-events-auto fixed inset-x-0 bottom-0 top-0 -z-10 overflow-y-auto bg-paper pt-[5rem] text-ink lg:hidden">
          <nav aria-label="Main" className="stage flex min-h-full flex-col py-s6">
            <ul className="flex flex-col">
              <MobileMenuGroups onNavigate={() => setMenu(false)} />
              {links.map((n) => (
                <li key={n.href} className="border-b border-line">
                  <Link href={n.href} onClick={() => setMenu(false)} className="flex min-h-[3.5rem] items-center justify-between t-h3">
                    {n.label}
                    <Icon name="arrow" className="size-[1.25rem] text-ink-muted" />
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-s7 flex flex-col gap-s3">
              <ButtonLink href="/get-started/" icon="arrow" onClick={() => setMenu(false)}>Find a clinician</ButtonLink>
              <ButtonLink href={practice.phoneHref} variant="secondary" iconLeft="phone">{practice.phone}</ButtonLink>
              <p className="t-small t-num muted mt-s2">{status ? status.long : practice.hours.label}</p>
            </div>
            <div className="mt-auto pt-s8">
              <p className="t-label muted">If you need help right now</p>
              <p className="t-small mt-s2 measure">{crisis.line}</p>
              <div className="mt-s4 flex gap-s3">
                <ButtonLink href={crisis.lifeline.href} variant="secondary">{crisis.lifeline.label}</ButtonLink>
                <ButtonLink href={crisis.emergency.href} variant="quiet">{crisis.emergency.label}</ButtonLink>
              </div>
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
