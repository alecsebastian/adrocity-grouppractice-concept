import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { clinicians, getClinician, acceptingLabel, modalityLabels, clientTypeLabels } from "@/content/clinicians";
import { insurers } from "@/content/insurers";
import { locations } from "@/content/practice";
import { Portrait } from "@/components/ui/Portrait";
import { ProfileConsult } from "@/components/features/ProfileConsult";
import { ClinicianCard } from "@/components/features/ClinicianCard";
import { JsonLd, personJsonLd } from "@/lib/seo";

export function generateStaticParams() {
  return clinicians.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const c = getClinician((await params).slug);
  if (!c) return {};
  return {
    title: `${c.name}, ${c.credential}`,
    description: `${c.name} (${c.credential}) at Halden Therapy Collective in Asheville. ${c.summary}`,
    alternates: { canonical: `/team/${c.slug}/` },
  };
}

const settingLabel = (s: string) => (s === "telehealth" ? "Telehealth" : locations.find((l) => l.id === s)?.name ?? s);

export default async function ProfilePage({ params }: { params: Promise<{ slug: string }> }) {
  const c = getClinician((await params).slug);
  if (!c) notFound();
  const p = c.profile;
  const facts = [
    { k: "Works with", v: c.clients.map((x) => clientTypeLabels[x]).join(", ") },
    { k: "Approaches", v: c.modalities.map((m) => modalityLabels[m]).join(", ") },
    { k: "Languages", v: c.languages.join(", ") },
    { k: "Where", v: c.settings.map(settingLabel).join(", ") },
    { k: "In network with", v: c.insurers.map((i) => insurers[i]).join(", ") },
  ];
  const related = clinicians.filter((x) => x.slug !== c.slug && x.concerns.some((k) => c.concerns.includes(k))).slice(0, 3);

  return (
    <>
      <JsonLd data={personJsonLd(c)} />
      <article>
        <header className="stage pb-s9 pt-[calc(var(--header-h)+2.5rem)]">
          <nav aria-label="Breadcrumb" className="flex justify-center">
            <ol className="chip chip-light !gap-s2 before:!hidden">
              <li><Link href="/" className="hover:underline underline-offset-[0.3em]">Home</Link></li>
              <li aria-hidden className="opacity-60">/</li>
              <li><Link href="/team/" className="hover:underline underline-offset-[0.3em]">Team</Link></li>
              <li aria-hidden className="opacity-60">/</li>
              <li aria-current="page">{c.name}</li>
            </ol>
          </nav>
          <div className="bento mt-s7 grid-cols-1 md:grid-cols-8 lg:grid-cols-12">
            <div className="md:col-span-3 lg:col-span-5">
              <Portrait name={c.name} tone={c.tone} photo={c.photo} className="h-full w-full lg:!aspect-auto lg:min-h-[34rem]" sizes="(min-width: 64rem) 40vw, 100vw" />
            </div>
            <div className="card flex flex-col p-s6 md:col-span-5 md:p-s8 lg:col-span-7">
              <p className="t-label muted">{c.role ?? "Clinician"} · {c.pronouns}</p>
              <h1 className="intro t-display mt-s3">
                <span className="mask-line"><span>{c.name}</span></span>
              </h1>
              <p className="t-body-l mt-s2 muted">{c.credential}</p>
              <p className="t-body-l mt-s6 max-w-[42ch] text-pretty">{c.summary}</p>
              <p className="mt-s5 inline-flex items-center gap-s2 t-small">
                <span aria-hidden className={`size-[0.5rem] rounded-full ${c.accepting === "yes" ? "bg-open" : c.accepting === "limited" ? "bg-accent" : "bg-line-strong"}`} />
                {acceptingLabel[c.accepting]}
              </p>
              <dl className="mt-auto grid gap-x-[var(--gutter)] gap-y-s4 border-t border-line pt-s5 sm:grid-cols-2 lg:grid-cols-3">
                {facts.map((f) => (
                  <div key={f.k}>
                    <dt className="t-label muted">{f.k}</dt>
                    <dd className="t-small mt-s2 text-pretty">{f.v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </header>

        <div className="tone-surface">
          <div className="stage section grid-stage gap-y-s9">
            <div className="col-span-full lg:col-span-6">
              {p ? (
                <>
                  <section aria-labelledby="about">
                    <h2 id="about" className="t-label muted">In {c.firstName}&apos;s words</h2>
                    <p className="mt-s5 font-display text-[length:var(--fs-h3)] leading-[1.35] text-pretty">{p.intro}</p>
                  </section>
                  <section aria-labelledby="approach" className="mt-s9">
                    <h2 id="approach" className="t-h2">How I work</h2>
                    <div className="mt-s5 space-y-s4 t-body measure text-pretty">
                      {p.approach.map((x) => (
                        <p key={x.slice(0, 20)}>{x}</p>
                      ))}
                    </div>
                  </section>
                  <section aria-labelledby="first" className="mt-s9">
                    <h2 id="first" className="t-h2">The first session</h2>
                    <p className="mt-s5 t-body measure text-pretty">{p.firstSession}</p>
                  </section>
                  <section aria-labelledby="notfor" className="mt-s9 border-l border-accent pl-s5">
                    <h2 id="notfor" className="t-label">When I am not the right fit</h2>
                    <p className="mt-s3 t-body measure text-pretty">{p.notFor}</p>
                  </section>
                  <section aria-labelledby="training" className="mt-s9 grid gap-s6 md:grid-cols-2">
                    <div>
                      <h2 id="training" className="t-label muted">Training and license</h2>
                      <ul className="mt-s4 space-y-s2 t-small">
                        {p.training.map((t) => (
                          <li key={t}>{t}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h2 className="t-label muted">Outside the office</h2>
                      <p className="mt-s4 t-small text-pretty">{p.outside}</p>
                    </div>
                  </section>
                </>
              ) : (
                <section aria-labelledby="about">
                  <h2 id="about" className="t-h2">About {c.firstName}</h2>
                  <p className="mt-s5 t-body-l measure text-pretty">{c.summary}</p>
                  <h3 className="t-label muted mt-s8">Focus areas</h3>
                  <ul className="mt-s4 flex flex-wrap gap-s2">
                    {c.specialties.map((s) => (
                      <li key={s} className="rounded-pill border border-line-strong px-s4 py-s1 t-small">{s}</li>
                    ))}
                  </ul>
                  <p className="t-small muted mt-s8 measure">A fuller profile, written by {c.firstName}, is on the way. Intake can tell you more about how {c.pronouns.startsWith("they") ? "they work" : c.pronouns.startsWith("she") ? "she works" : "he works"} on a short call.</p>
                </section>
              )}
            </div>
            <aside aria-label={`Book with ${c.firstName}`} className="col-span-full lg:col-span-5 lg:col-start-8">
              <div className="bg-paper p-s5 md:p-s7 lg:sticky lg:top-[calc(var(--header-h-compact)+1.5rem)]">
                <ProfileConsult c={c} />
              </div>
            </aside>
          </div>
        </div>
      </article>

      {related.length ? (
        <section aria-labelledby="related" className="stage section">
          <div className="rail"><h2 id="related" className="t-label">Also worth a look</h2></div>
          <ul className="mt-s7 grid gap-x-[var(--gutter)] gap-y-s8 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((r) => (
              <li key={r.slug}><ClinicianCard c={r} /></li>
            ))}
          </ul>
        </section>
      ) : null}
    </>
  );
}
