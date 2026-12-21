import type { InsurerId } from "./insurers";
import type { LocationId } from "./practice";

export type Concern =
  | "anxiety"
  | "mood"
  | "trauma"
  | "relationships"
  | "family"
  | "grief"
  | "transitions"
  | "substance"
  | "ocd"
  | "identity";

export type Modality = "emdr" | "cbt" | "act" | "ifs" | "couples" | "dbt" | "family" | "somatic" | "erp" | "mi" | "narrative";
export type ClientType = "adult" | "couple" | "teen" | "family";
export type Availability = "morning" | "afternoon" | "evening" | "friday";
export type Gender = "woman" | "man" | "nonbinary";
export type Language = "English" | "Spanish" | "Korean" | "Japanese" | "Tamil";

export const concernLabels: Record<Concern, string> = {
  anxiety: "Anxiety and worry",
  mood: "Low mood or depression",
  trauma: "Trauma and hard experiences",
  relationships: "Couples and relationships",
  family: "Family and parenting",
  grief: "Grief and loss",
  transitions: "Life changes and new parents",
  substance: "Alcohol and substance use",
  ocd: "OCD and intrusive thoughts",
  identity: "Identity, gender and sexuality",
};

export const modalityLabels: Record<Modality, string> = {
  emdr: "EMDR",
  cbt: "CBT",
  act: "ACT",
  ifs: "IFS",
  couples: "Gottman and EFT",
  dbt: "DBT",
  family: "Family systems",
  somatic: "Somatic approaches",
  erp: "ERP",
  mi: "Motivational interviewing",
  narrative: "Narrative therapy",
};

export const clientTypeLabels: Record<ClientType, string> = {
  adult: "Adults",
  couple: "Couples",
  teen: "Teens",
  family: "Families",
};

export const availabilityLabels: Record<Availability, string> = {
  morning: "Weekday mornings",
  afternoon: "Weekday afternoons",
  evening: "Evenings after 5",
  friday: "Fridays",
};

export type Profile = {
  intro: string;
  approach: string[];
  firstSession: string;
  notFor: string;
  training: string[];
  outside: string;
};

export type Clinician = {
  slug: string;
  name: string;
  firstName: string;
  credential: string;
  role?: string;
  pronouns: string;
  gender: Gender;
  concerns: Concern[];
  specialties: string[];
  modalities: Modality[];
  languages: Language[];
  insurers: InsurerId[];
  settings: LocationId[];
  clients: ClientType[];
  accepting: "yes" | "limited" | "waitlist";
  availability: Availability[];
  summary: string;
  tone: 0 | 1 | 2 | 3;
  photo?: string;
  profile?: Profile;
};

export const clinicians: Clinician[] = [
  {
    slug: "maya-okafor",
    name: "Dr. Maya Okafor",
    firstName: "Maya",
    credential: "PsyD",
    role: "Clinical Director",
    pronouns: "she/her",
    gender: "woman",
    concerns: ["trauma", "anxiety", "mood"],
    specialties: ["Trauma and PTSD", "Anxiety", "First responders"],
    modalities: ["emdr", "cbt", "ifs"],
    languages: ["English"],
    insurers: ["aetna", "bcbsnc", "cigna", "shp"],
    settings: ["downtown", "telehealth"],
    clients: ["adult"],
    accepting: "yes",
    availability: ["morning", "afternoon", "friday"],
    summary: "Works with adults carrying something that happened, recently or a long time ago, and with first responders who are tired of being fine.",
    tone: 0,
    photo: "team-maya-okafor",
    profile: {
      intro:
        "Most people I see have been holding it together for a long time. They come in because the holding is starting to cost more than it used to: sleep, patience, the ability to enjoy a good day. I am not going to ask you to tell the whole story in the first session, or ever, if you would rather not. EMDR in particular lets us work on a memory without narrating every detail of it.",
      approach: [
        "We start with stability. Before we touch anything painful, we make sure you have ways to settle your body when it gets loud, and we practise them until they work for you.",
        "When you are ready, we use EMDR or Cognitive Processing Therapy, depending on what fits you. Both have strong research behind them for trauma. I will explain each one plainly and you choose.",
        "I borrow from Internal Family Systems when part of you wants to move forward and another part is not having it. That is normal, and it is useful information.",
      ],
      firstSession:
        "The first session is mostly me listening and asking practical questions: what is happening now, what you want to be different, what has helped before. You leave with a rough plan and a sense of whether I am the right person. If I am not, I will help you find who is.",
      notFor:
        "I do not do custody evaluations or forensic work, and I am not the right fit if you are looking for couples therapy. Hannah or Sofia would be.",
      training: [
        "PsyD, Clinical Psychology, Antioch University New England",
        "EMDRIA Certified Therapist",
        "Cognitive Processing Therapy, VA-trained provider",
        "Licensed Psychologist, North Carolina",
      ],
      outside: "Grows far too many tomatoes for one household. Swims at the Asheville Y before work most mornings.",
    },
  },
  {
    slug: "daniel-reyes",
    name: "Daniel Reyes",
    firstName: "Daniel",
    credential: "LCSW",
    pronouns: "he/him",
    gender: "man",
    concerns: ["anxiety", "mood", "transitions"],
    specialties: ["Anxiety", "Depression", "Burnout", "Men's mental health"],
    modalities: ["cbt", "act"],
    languages: ["English", "Spanish"],
    insurers: ["bcbsnc", "uhc", "medcost"],
    settings: ["west", "telehealth"],
    clients: ["adult"],
    accepting: "yes",
    availability: ["morning", "evening"],
    summary: "Practical, direct and bilingual. Helps adults who are anxious, flat or burned out get unstuck, often in fewer sessions than they expected.",
    tone: 1,
    photo: "team-daniel-reyes",
    profile: {
      intro:
        "A lot of my clients start with some version of: I do not really know why I am here, other people have it worse. That is fine. You do not need a good enough reason to talk to someone. I work in English and Spanish, and many clients switch between the two depending on the topic, which is welcome here.",
      approach: [
        "I use Cognitive Behavioral Therapy and Acceptance and Commitment Therapy. In plain terms: we notice the patterns that keep you stuck, try small experiments in the week, and look at what happened together.",
        "Sessions have structure. You will know what we are working on and why. Some people like homework; some do not. We figure out what you will actually do.",
        "I work with a lot of men who were never taught to talk about this stuff. No pressure to be eloquent. Short answers are a fine place to start.",
      ],
      firstSession:
        "We cover what brought you in, what a better month would look like, and one thing you can try before we meet again. I will also be honest about how many sessions I think this might take.",
      notFor:
        "I do not work with children under 18. For teens, Marcus is excellent. If substance use is the main concern, Jonah has more specialised training.",
      training: [
        "MSW, University of North Carolina at Chapel Hill",
        "Licensed Clinical Social Worker, North Carolina",
        "Intensive training in ACT, Association for Contextual Behavioral Science",
        "Bilingual clinician, Spanish and English",
      ],
      outside: "Coaches a Saturday youth soccer team in West Asheville. Will talk about cast-iron pans if asked.",
    },
  },
  {
    slug: "hannah-lindqvist",
    name: "Hannah Lindqvist",
    firstName: "Hannah",
    credential: "LMFT",
    pronouns: "she/her",
    gender: "woman",
    concerns: ["relationships"],
    specialties: ["Couples therapy", "Premarital counseling", "After an affair"],
    modalities: ["couples"],
    languages: ["English"],
    insurers: ["aetna", "cigna"],
    settings: ["west"],
    clients: ["couple", "adult"],
    accepting: "yes",
    availability: ["afternoon", "evening"],
    summary: "Couples work for partners who keep having the same argument, are rebuilding trust, or want a steadier start before marriage.",
    tone: 2,
    photo: "team-hannah-lindqvist",
  },
  {
    slug: "priya-raman",
    name: "Priya Raman",
    firstName: "Priya",
    credential: "LPC",
    pronouns: "she/her",
    gender: "woman",
    concerns: ["transitions", "anxiety", "mood"],
    specialties: ["Perinatal and postpartum", "Life transitions", "Anxiety"],
    modalities: ["ifs", "act"],
    languages: ["English", "Tamil"],
    insurers: ["bcbsnc", "uhc"],
    settings: ["telehealth"],
    clients: ["adult"],
    accepting: "waitlist",
    availability: ["morning", "friday"],
    summary: "Supports people through pregnancy, the first year with a baby, and other big changes that are supposed to feel happy and sometimes do not.",
    tone: 3,
    photo: "team-priya-raman",
  },
  {
    slug: "marcus-bell",
    name: "Marcus Bell",
    firstName: "Marcus",
    credential: "LCSW",
    pronouns: "he/him",
    gender: "man",
    concerns: ["family", "anxiety", "mood"],
    specialties: ["Teens 13 to 18", "ADHD", "Family conflict"],
    modalities: ["dbt", "family"],
    languages: ["English"],
    insurers: ["bcbsnc", "medcost", "tricare"],
    settings: ["downtown"],
    clients: ["teen", "family"],
    accepting: "yes",
    availability: ["afternoon", "evening"],
    summary: "Teens tend to talk to Marcus. He works with them directly and brings parents in when it helps, with the teen's say in how.",
    tone: 1,
    photo: "team-marcus-bell",
  },
  {
    slug: "sofia-castellanos",
    name: "Sofia Castellanos",
    firstName: "Sofia",
    credential: "LMFT",
    pronouns: "she/her",
    gender: "woman",
    concerns: ["family", "grief", "relationships"],
    specialties: ["Family therapy", "Bicultural families", "Grief"],
    modalities: ["narrative", "family"],
    languages: ["Spanish", "English"],
    insurers: ["aetna", "cigna", "uhc"],
    settings: ["downtown", "telehealth"],
    clients: ["family", "couple", "adult"],
    accepting: "yes",
    availability: ["morning", "afternoon", "friday"],
    summary: "Works with families as a whole, including families navigating two cultures and two languages, and with people grieving.",
    tone: 2,
    photo: "team-sofia-castellanos",
  },
  {
    slug: "jonah-whitfield",
    name: "Jonah Whitfield",
    firstName: "Jonah",
    credential: "LPC, LCAS",
    pronouns: "he/him",
    gender: "man",
    concerns: ["substance", "grief", "mood"],
    specialties: ["Alcohol and substance use", "Grief", "Men's group"],
    modalities: ["mi", "act"],
    languages: ["English"],
    insurers: ["bcbsnc", "uhc", "medcost"],
    settings: ["west", "telehealth"],
    clients: ["adult"],
    accepting: "yes",
    availability: ["evening", "friday"],
    summary: "Meets people where they are with drinking or drug use, whether the goal is cutting back or stopping. Runs the Tuesday grief group.",
    tone: 0,
  },
  {
    slug: "ellen-park",
    name: "Dr. Ellen Park",
    firstName: "Ellen",
    credential: "PsyD",
    pronouns: "she/her",
    gender: "woman",
    concerns: ["ocd", "anxiety"],
    specialties: ["OCD", "Health anxiety", "Panic"],
    modalities: ["erp", "cbt"],
    languages: ["English", "Korean"],
    insurers: ["aetna", "bcbsnc", "shp"],
    settings: ["downtown", "telehealth"],
    clients: ["adult", "teen"],
    accepting: "limited",
    availability: ["morning", "afternoon"],
    summary: "Treats OCD and panic with Exposure and Response Prevention, at a pace you agree to. Sees adults and older teens.",
    tone: 3,
  },
  {
    slug: "ren-takahashi",
    name: "Ren Takahashi",
    firstName: "Ren",
    credential: "LCSW",
    pronouns: "they/them",
    gender: "nonbinary",
    concerns: ["identity", "trauma", "anxiety"],
    specialties: ["LGBTQ+ affirming care", "Gender identity", "Trauma"],
    modalities: ["emdr", "somatic"],
    languages: ["English", "Japanese"],
    insurers: ["cigna", "uhc", "bcbsnc"],
    settings: ["downtown", "telehealth"],
    clients: ["adult"],
    accepting: "yes",
    availability: ["afternoon", "evening", "friday"],
    summary: "Affirming care for LGBTQ+ adults, including gender exploration and trauma work. Writes letters for gender-affirming care.",
    tone: 1,
  },
];

export function getClinician(slug: string) {
  return clinicians.find((c) => c.slug === slug);
}

export const acceptingLabel: Record<Clinician["accepting"], string> = {
  yes: "Accepting new clients",
  limited: "Limited openings",
  waitlist: "Waitlist",
};
