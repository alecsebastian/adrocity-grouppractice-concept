import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { ClinicianCard } from "@/components/features/ClinicianCard";
import { ButtonLink } from "@/components/ui/Button";
import { SectionHead } from "@/components/ui/SectionHead";
import { Art } from "@/components/ui/Art";
import { Icon } from "@/components/ui/Icon";
import { BilateralLine } from "@/components/home/BilateralLine";
import { clinicians } from "@/content/clinicians";
import { practice } from "@/content/practice";
import { JsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Trauma therapy and EMDR in Asheville",
  description: "How trauma therapy and EMDR work at Halden, what a session feels like, who it suits, and which clinicians offer it. In plain language.",
  alternates: { canonical: "/services/trauma-and-emdr/" },
};

const phases = [
  { t: "History and planning", d: "We talk about what is going on now and what you want to change. You decide what we work on and in what order." },
  { t: "Preparation", d: "You learn a few ways to settle your body when things get loud, and practise them until they work. Nothing painful yet." },
  { t: "Choosing a target", d: "We pick one memory or situation, notice the image, the belief that comes with it, and where you feel it." },
  { t: "Processing", d: "You hold the memory in mind briefly while following a left-right rhythm, then pause and notice what comes up. Repeat, gently." },
  { t: "Strengthening", d: "When the memory feels less charged, we pair it with a more accurate belief, such as \u201cit is over\u201d or \u201cI did what I could\u201d." },
  { t: "Closing each session", d: "We always end with you settled, whatever came up. You leave knowing what to do if something stirs later in the week." },
];

const fitYes = ["Something specific happened and keeps replaying", "You startle easily, avoid places, or sleep badly since an event", "You have done talk therapy and understand the problem, but it still feels the same", "You would rather not describe every detail out loud"];
const fitNo = ["You are in active crisis right now (we start with stabilisation instead)", "Current substance use makes sessions hard to remember", "You want couples or family work as the main focus"];

const faqs = [
  { q: "How many sessions does EMDR take?", a: "It depends on what you are working on. A single recent event can take a handful of processing sessions after preparation; longer histories take longer. Your clinician will give you an honest estimate after the first few sessions." },
  { q: "Does EMDR work over video?", a: "Yes. Remote EMDR uses on-screen movement or tones through headphones. Both of our EMDR clinicians offer it by telehealth." },
  { q: "Will I have to relive it?", a: "You will think about it briefly, in short sets, with breaks. Most people describe it as less intense than they feared, and you can stop at any time." },
];

export default function TraumaEmdr() {
  const team = clinicians.filter((c) => c.modalities.includes("emdr"));
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "MedicalWebPage",
          name: "Trauma therapy and EMDR",
          about: { "@type": "MedicalTherapy", name: "Eye Movement Desensitization and Reprocessing (EMDR)" },
          publisher: { "@type": "Psychologist", name: practice.name },
        }}
      />
      <PageHeader
        art="mod-trauma"
        crumbs={[{ href: "/", label: "Home" }, { label: "Services" }, { label: "Trauma and EMDR" }]}
        title={<>Trauma therapy and EMDR, <span className="voice">explained plainly.</span></>}
        lede="For things that happened and have not stopped happening in your head. You do not need a diagnosis, and you do not have to tell the whole story."
      />

      <section aria-labelledby="what" className="section">
        <div className="stage">
          <SectionHead eyebrow="The basics" id="what" title={<>What it is <span className="voice">for.</span></>} />
          <div className="bento mt-s8 grid-cols-1 lg:grid-cols-12">
            <div className="card space-y-s4 p-s6 t-body-l text-pretty md:p-s8 lg:col-span-7">
              <p>Some experiences get stored in a way that keeps them feeling current: a car accident, an assault, a frightening hospital stay, years of walking on eggshells at home. You know it is over, but your body has not caught up.</p>
              <p>Trauma therapy here starts by making you steadier day to day, then works on the memories themselves, at a pace you set.</p>
            </div>
            <div className="card flex flex-col !border-transparent bg-accent p-s6 md:p-s8 lg:col-span-5">
              <p className="t-label text-ink/70">EMDR, briefly</p>
              <p className="t-h3 mt-s4 text-pretty">A gentle left-right rhythm while you hold a memory in mind, briefly, in short sets.</p>
              <BilateralLine className="mt-s6" tone="light" />
              <p className="t-small mt-auto pt-s6 text-ink/80 text-pretty">Recommended for PTSD by the World Health Organization and the US Department of Veterans Affairs.</p>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="how" className="section pt-0">
        <div className="stage">
          <SectionHead eyebrow="How EMDR works" id="how" title={<>Six parts, <span className="voice">in plain words.</span></>} />
          <ol className="bento mt-s8 md:grid-cols-2 lg:grid-cols-3">
            {phases.map((p, i) => (
              <li key={p.t} className="card flex flex-col p-s6 md:p-s7">
                <span className="grid size-[2.5rem] place-items-center rounded-full bg-surface t-small t-num font-[560]">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="t-h3 mt-s5">{p.t}</h3>
                <p className="t-body muted mt-s3 text-pretty">{p.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="fit" data-header-dark data-tone="dark" className="relative">
        <div className="panel bg-night text-white">
          <Art name="feelings" className="scene-img" imgClassName="object-[50%_100%]" sizes="100vw" />
          <div aria-hidden className="scrim bg-[rgb(8_16_26/0.35)]" />
          <div className="stage section">
            <SectionHead eyebrow="Fit" tone="dark" id="fit" title={<>Is it right <span className="voice">for me?</span></>} />
            <div className="bento mx-auto mt-s8 max-w-[64rem] md:grid-cols-2">
              <div className="glass-dark rounded-[var(--radius-lg)] p-s6 md:p-s7">
                <h3 className="t-label text-white/75">Often a good fit if</h3>
                <ul className="mt-s4 space-y-s3">
                  {fitYes.map((x) => (
                    <li key={x} className="flex gap-s3 t-body text-pretty"><Icon name="check" className="mt-[0.2em] size-[1.1rem] shrink-0 text-accent" />{x}</li>
                  ))}
                </ul>
              </div>
              <div className="glass-dark rounded-[var(--radius-lg)] p-s6 md:p-s7">
                <h3 className="t-label text-white/75">We may suggest something else first if</h3>
                <ul className="mt-s4 space-y-s3">
                  {fitNo.map((x) => (
                    <li key={x} className="flex gap-s3 t-body text-white/85 text-pretty"><Icon name="info" className="mt-[0.2em] size-[1.1rem] shrink-0" />{x}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="who" className="section">
        <div className="stage">
          <SectionHead
            eyebrow="Who offers it"
            id="who"
            title={<>Two EMDR clinicians, <span className="voice">different styles.</span></>}
            lede="Both are trained through EMDRIA-approved programs and offer sessions in person Downtown and by video."
          >
            <div className="mt-s6 flex flex-wrap justify-center gap-s3">
              <ButtonLink href="/get-started/" icon="arrow">Find my match</ButtonLink>
              <ButtonLink href={practice.phoneHref} variant="secondary" iconLeft="phone"><span className="t-num">{practice.phone}</span></ButtonLink>
            </div>
          </SectionHead>
          <ul className="bento mx-auto mt-s8 max-w-[52rem] sm:grid-cols-2">
            {team.map((c) => (
              <li key={c.slug}><ClinicianCard c={c} /></li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="efaq" className="section pt-0">
        <div className="stage">
          <SectionHead eyebrow="Questions" id="efaq" title={<>Common questions <span className="voice">about EMDR.</span></>} />
          <dl className="mx-auto mt-s8 grid max-w-[52rem] gap-s2">
            {faqs.map((f) => (
              <div key={f.q} className="card !rounded-[var(--radius-md)] p-s5 md:p-s6">
                <dt className="t-h3">{f.q}</dt>
                <dd className="t-body muted mt-s3 max-w-[62ch] text-pretty">{f.a}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </>
  );
}
