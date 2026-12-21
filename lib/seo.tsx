import { practice, locations } from "@/content/practice";
import { faq } from "@/content/faq";
import { insurers } from "@/content/insurers";
import type { Clinician } from "@/content/clinicians";

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

export function practiceJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": ["Psychologist", "MedicalBusiness"],
    name: practice.name,
    description: practice.positioning,
    url: practice.url,
    telephone: "+1-828-555-0142",
    email: practice.email,
    areaServed: { "@type": "State", name: "North Carolina" },
    paymentAccepted: ["Insurance", "Credit card"],
    healthPlanNetworkId: Object.values(insurers),
    openingHoursSpecification: [{ "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "08:00", closes: "18:00" }],
    location: locations.map((l) => ({
      "@type": "Place",
      name: `${practice.shortName} ${l.name}`,
      address: { "@type": "PostalAddress", streetAddress: l.address[0], addressLocality: "Asheville", addressRegion: "NC", postalCode: l.address[1].slice(-5), addressCountry: "US" },
    })),
  };
}

export function faqJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
}

export function personJsonLd(c: Clinician) {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: c.name,
    jobTitle: c.role ? `${c.role}, ${c.credential}` : c.credential,
    url: `${practice.url}/team/${c.slug}/`,
    knowsLanguage: c.languages,
    knowsAbout: c.specialties,
    worksFor: { "@type": "Psychologist", name: practice.name, url: practice.url },
  };
}
