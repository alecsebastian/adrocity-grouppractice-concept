import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { TeamDirectory } from "@/components/features/TeamDirectory";
import { clinicians } from "@/content/clinicians";

export const metadata: Metadata = {
  title: "Our clinicians",
  description: "Filter Halden's nine Asheville therapists by specialty, approach, insurance, language, telehealth and who is accepting new clients.",
  alternates: { canonical: "/team/" },
};

export default function TeamPage() {
  return (
    <>
      <PageHeader
        art="office-downtown"
        crumbs={[{ href: "/", label: "Home" }, { label: "Team" }]}
        title={<>{clinicians.length} clinicians. <span className="voice">One intake team.</span></>}
        lede="Filter by what matters to you. Every profile says plainly who each clinician works best with, and who they would send elsewhere."
      />
      <section aria-label="Clinician directory" className="stage pb-s10 pt-s8">
        <TeamDirectory />
      </section>
    </>
  );
}
