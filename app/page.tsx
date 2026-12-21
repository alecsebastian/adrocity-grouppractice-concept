import { Hero } from "@/components/home/Hero";
import { TrustStrip } from "@/components/home/TrustStrip";
import { Feelings } from "@/components/home/Feelings";
import { MatchSection } from "@/components/home/MatchSection";
import { TeamPreview } from "@/components/home/TeamPreview";
import { Modalities } from "@/components/home/Modalities";
import { Journey } from "@/components/home/Journey";
import { Locations } from "@/components/home/Locations";
import { Breathing } from "@/components/home/Breathing";
import { Faq } from "@/components/home/Faq";
import { JoinTeam } from "@/components/home/JoinTeam";
import { Closing } from "@/components/home/Closing";
import { JsonLd, practiceJsonLd, faqJsonLd } from "@/lib/seo";

export default function Home() {
  return (
    <>
      <JsonLd data={practiceJsonLd()} />
      <JsonLd data={faqJsonLd()} />
      <Hero />
      <TrustStrip />
      <Feelings />
      <div className="h-[var(--inset)]" aria-hidden />
      <MatchSection />
      <TeamPreview />
      <Modalities />
      <div className="h-[var(--inset)]" aria-hidden />
      <Journey />
      <Locations />
      <Breathing />
      <Faq />
      <Closing />
      <div className="h-s9 lg:h-s10" aria-hidden />
      <JoinTeam />
    </>
  );
}
