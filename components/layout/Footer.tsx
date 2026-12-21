import Link from "next/link";
import { practice, locations, crisis } from "@/content/practice";
import { ButtonLink } from "@/components/ui/Button";
import { Art } from "@/components/ui/Art";
import { Wordmark } from "./Wordmark";
import { FooterStatus } from "./FooterStatus";

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-paper" aria-labelledby="footer-title">
      <h2 id="footer-title" className="sr-only">Contact, hours and crisis resources</h2>

      <div className="stage">
        {/* Crisis first: the one thing in the footer someone may need in a hurry. */}
        <section aria-labelledby="crisis-title" className="card flex flex-col gap-s5 p-s6 md:p-s7 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h3 id="crisis-title" className="t-label text-alert">If you need help right now</h3>
            <p className="t-body-l mt-s3 measure text-pretty">{crisis.line}</p>
          </div>
          <div className="flex flex-wrap gap-s3 lg:justify-end">
            <ButtonLink href={crisis.lifeline.href} variant="primary" iconLeft="phone">{crisis.lifeline.label}</ButtonLink>
            <ButtonLink href={crisis.emergency.href} variant="secondary">{crisis.emergency.label}</ButtonLink>
            {/* Allowed to wrap: at 320px (400% zoom) the number was cut off (WCAG 1.4.10). */}
            <ButtonLink href={crisis.hopeline.href} variant="quiet" className="!whitespace-normal text-left">{crisis.hopeline.label}</ButtonLink>
          </div>
        </section>

        <div className="grid grid-cols-2 gap-x-[var(--gutter)] gap-y-s7 pb-s8 pt-s9 md:grid-cols-4 lg:grid-cols-12">
          <div className="col-span-2 md:col-span-4 lg:col-span-4">
            <Wordmark />
            <p className="t-body muted mt-s4 max-w-[32ch] text-pretty">{practice.positioning}</p>
          </div>
          <div className="col-span-2 md:col-span-2 lg:col-span-3">
            <h3 className="t-body font-[560]">Talk to us</h3>
            <ul className="mt-s4 space-y-s2 t-body">
              <li><a className="muted t-num hover:text-ink" href={practice.phoneHref}>{practice.phone}</a></li>
              <li><a className="muted break-all hover:text-ink" href={`mailto:${practice.email}`}>{practice.email}</a></li>
            </ul>
            <FooterStatus />
          </div>
          {locations.map((l) => (
            <div key={l.id} className="col-span-1 lg:col-span-2">
              <h3 className="t-body font-[560]">{l.name}</h3>
              <address className="mt-s4 not-italic t-body muted">
                {l.address.map((a) => (
                  <span key={a} className="block">{a}</span>
                ))}
              </address>
            </div>
          ))}
          <nav aria-label="Footer" className="col-span-2 md:col-span-1 lg:col-span-1">
            <h3 className="t-body font-[560]">Site</h3>
            <ul className="mt-s4 space-y-s1 t-body">
              <li><Link className="muted inline-flex min-h-tap items-center hover:text-ink lg:min-h-0" href="/team/">Team</Link></li>
              <li><Link className="muted inline-flex min-h-tap items-center hover:text-ink lg:min-h-0" href="/get-started/">Start</Link></li>
              <li><Link className="muted inline-flex min-h-tap items-center hover:text-ink lg:min-h-0" href="/services/trauma-and-emdr/">EMDR</Link></li>
            </ul>
          </nav>
        </div>
      </div>

      {/* Sign-off: the name set huge in the twilight sky over the hills. A framed panel with a clean
          edge, like every other scene, because a fade from paper into a dusk sky turns grey. */}
      <div className="panel relative mb-[var(--inset)] aspect-[4/3] md:aspect-[21/9]">
        <Art name="footer-hills" className="absolute inset-0" imgClassName="size-full object-cover object-[50%_70%]" sizes="100vw" />
        <p
          aria-hidden
          className="absolute inset-x-0 top-[14%] select-none text-center font-display font-[360] leading-[0.8] tracking-[-0.045em] text-white [mask-image:linear-gradient(180deg,#000_62%,rgb(0_0_0/0.35)_100%)] [text-shadow:0_0.75rem_4rem_rgb(20_14_60/0.4)]"
          style={{ fontSize: "clamp(6rem, 27vw, 34rem)" }}
        >
          Halden
        </p>
        <div className="stage absolute inset-x-0 bottom-0 hidden justify-between pb-s5 text-white md:flex">
          <p className="t-small on-image">Concept design by Adrocity Studios. Fictional practice.</p>
          <p className="t-small on-image">This concept site stores nothing you enter. Nothing here is medical advice.</p>
        </div>
      </div>
      {/* Narrow screens: the wordmark fills the image, so the legal lines sit below it on a forest band. */}
      <div className="stage tone-forest flex flex-col gap-s2 py-s5 md:hidden">
        <p className="t-small">Concept design by Adrocity Studios. Fictional practice.</p>
        <p className="t-small">This concept site stores nothing you enter. Nothing here is medical advice.</p>
      </div>
    </footer>
  );
}
