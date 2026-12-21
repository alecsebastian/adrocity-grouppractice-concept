// Fictional practice facts. Every page reads from here so a real client
// can swap their details in one place.

export const practice = {
  name: "Halden Therapy Collective",
  shortName: "Halden",
  positioning: "A group practice in Asheville that takes the guesswork out of starting therapy.",
  // Canonical origin for the sitemap, canonical links and the social image. Set NEXT_PUBLIC_SITE_URL
  // in Vercel to pin it (e.g. the concept's subdomain); otherwise it follows the project's production
  // domain, which Vercel exposes at build time without a protocol.
  url:
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000"),
  phone: "(828) 555-0142",
  phoneHref: "tel:+18285550142",
  email: "hello@haldentherapy.example",
  timeZone: "America/New_York",
  city: "Asheville",
  region: "NC",
  responseCommitment: "We return every call and message within one business day.",
  hours: {
    // Phone hours, weekdays only (1 = Monday ... 5 = Friday).
    days: [1, 2, 3, 4, 5],
    openMinutes: 8 * 60,
    closeMinutes: 18 * 60,
    label: "Monday to Friday, 8:00 am to 6:00 pm Eastern",
  },
  // Intake coordinator call-back windows, minutes after midnight, weekdays.
  intakeWindows: [9 * 60 + 30, 12 * 60 + 30, 15 * 60 + 30],
  // Office closures as YYYY-MM-DD in Eastern time.
  holidays: [
    "2026-11-26", "2026-11-27", "2026-12-24", "2026-12-25", "2027-01-01",
    "2027-01-18", "2027-05-31", "2027-07-05", "2027-09-06", "2027-11-25",
    "2027-11-26", "2027-12-24",
  ],
  fees: {
    individual: 160,
    relational: 180,
    note: "A limited number of reduced-fee spots open each season. Ask on your first call.",
  },
} as const;

export type LocationId = "downtown" | "west" | "telehealth";

export const locations = [
  {
    id: "downtown" as const,
    name: "Downtown",
    address: ["21 Carrier Row, Suite 300", "Asheville, NC 28801"],
    detail: "Third floor, elevator from the Carrier Row entrance. Two-hour street parking and the Rankin deck one block away.",
    access: "Step-free entrance. Quiet waiting room with a door that closes.",
    mapsQuery: "21 Carrier Row Asheville NC",
  },
  {
    id: "west" as const,
    name: "West Asheville",
    address: ["418 Laurel Fork Road", "Asheville, NC 28806"],
    detail: "A converted house off Haywood Road. Free parking behind the building, bus line W stops at the corner.",
    access: "Ramp at the side entrance. Ground-floor rooms available on request.",
    mapsQuery: "418 Laurel Fork Road Asheville NC",
  },
] as const;

export const telehealth = {
  name: "Telehealth",
  detail: "Video sessions for anyone physically in North Carolina at the time of the session. We use a private video room you open from a link; nothing to install.",
  needs: ["A private room or a parked car", "Headphones help", "A phone works if your laptop does not"],
};

export const groups = [
  { name: "Grief group", day: "Tuesdays", time: "6:00 pm", facilitator: "Jonah Whitfield, LPC", where: "West Asheville", seats: "8 seats, closed after week two" },
  { name: "DBT skills for teens", day: "Wednesdays", time: "5:30 pm", facilitator: "Marcus Bell, LCSW", where: "Downtown", seats: "Ages 14 to 17, ten weeks" },
  { name: "New parents circle", day: "Thursdays", time: "12:00 pm", facilitator: "Priya Raman, LPC", where: "Telehealth", seats: "Babies welcome on screen" },
] as const;

export const crisis = {
  line: "If you are in crisis, call or text 988 to reach the Suicide and Crisis Lifeline. If you are in immediate danger, call 911.",
  lifeline: { label: "Call or text 988", href: "tel:988", sms: "sms:988" },
  emergency: { label: "Call 911", href: "tel:911" },
  hopeline: { label: "Hope4NC helpline, 1-855-587-3463", href: "tel:+18555873463" },
} as const;
