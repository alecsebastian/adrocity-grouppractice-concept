import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { Matcher } from "@/components/features/Matcher";
import { practice, crisis } from "@/content/practice";
import { ButtonLink } from "@/components/ui/Button";
import { StatusPill } from "@/components/ui/StatusPill";

export const metadata: Metadata = {
  title: "Get started",
  description: "Answer four short questions and get three Halden clinicians who fit, with the reasons. Nothing sensitive is asked.",
  alternates: { canonical: "/get-started/" },
};

export default function GetStarted() {
  return (
    <>
      <PageHeader
        art="step-2"
        crumbs={[{ href: "/", label: "Home" }, { label: "Get started" }]}
        title={<>Let&apos;s find <span className="voice">your person.</span></>}
        lede="Four questions, about two minutes. You will see three clinicians and why we suggested them, then you can ask for a consult."
      />
      <section aria-label="Clinician matcher" className="stage pb-s10 pt-s8">
        <div className="grid-stage gap-y-s8">
          <div className="card col-span-full p-s5 md:p-s8 lg:col-span-8">
            <Matcher headingLevel={2} id="page-matcher" />
          </div>
          <aside className="col-span-full lg:col-span-3 lg:col-start-10">
            <div className="lg:sticky lg:top-[calc(var(--header-h-compact)+1.5rem)]">
              <p className="t-label muted">Prefer to talk?</p>
              <p className="t-h3 mt-s3">Our intake coordinator can do this with you on the phone.</p>
              <div className="mt-s5 flex flex-col items-start gap-s3">
                <ButtonLink href={practice.phoneHref} variant="secondary" iconLeft="phone"><span className="t-num">{practice.phone}</span></ButtonLink>
                <StatusPill />
              </div>
              <div className="mt-s8 border-t border-line pt-s5">
                <p className="t-label muted">What we will not ask</p>
                <p className="t-small mt-s3 text-pretty">No diagnoses, no history, no free text about your health. Your answers only sort the list and are not saved.</p>
              </div>
              <div className="mt-s6 border-t border-line pt-s5">
                <p className="t-label text-alert">If you need help right now</p>
                <p className="t-small mt-s3 text-pretty">{crisis.line}</p>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
