import {
  clinicians as roster,
  concernLabels,
  modalityLabels,
  type Availability,
  type Clinician,
  type ClientType,
  type Concern,
  type Gender,
  type Language,
  type Modality,
} from "@/content/clinicians";
import { insurers, type InsurerId } from "@/content/insurers";
import type { LocationId } from "@/content/practice";

export type MatchAnswers = {
  concerns: Concern[];
  clientType: ClientType | null;
  format: LocationId | "any";
  gender: Gender | "any";
  language: Language;
  modality: Modality | "any";
  insurer: InsurerId | "self" | "unsure";
  availability: Availability[];
};

export const emptyAnswers: MatchAnswers = {
  concerns: [],
  clientType: null,
  format: "any",
  gender: "any",
  language: "English",
  modality: "any",
  insurer: "unsure",
  availability: [],
};

export type Priority = "fit" | "soonest" | "cost";

export type Match = { clinician: Clinician; score: number; reasons: string[]; cautions: string[]; openSlots: number };

const W = {
  concern: 5,
  noConcernOverlap: -4,
  clientMismatch: -12,
  formatMatch: 2,
  formatMismatch: -4,
  genderMatch: 2,
  genderMismatch: -5,
  languageMatch: 4,
  languageMismatch: -8,
  modality: 2,
  inNetwork: 3,
  outNetwork: -2,
  availability: 1,
  waitlist: -4,
  limited: -1,
} as const;

/** Rules-based scoring. Pure function: no network, no storage. */
export function scoreClinician(c: Clinician, a: MatchAnswers): Omit<Match, "openSlots"> {
  let score = 0;
  const reasons: string[] = [];
  const cautions: string[] = [];

  const shared = a.concerns.filter((x) => c.concerns.includes(x));
  score += shared.length * W.concern;
  if (a.concerns.length && !shared.length) score += W.noConcernOverlap;
  shared.slice(0, 2).forEach((x) => reasons.push(concernLabels[x]));

  if (a.clientType) {
    if (c.clients.includes(a.clientType)) {
      if (a.clientType !== "adult") reasons.push(a.clientType === "couple" ? "Sees couples" : a.clientType === "teen" ? "Sees teens" : "Sees families");
    } else score += W.clientMismatch;
  }

  if (a.format !== "any") {
    if (c.settings.includes(a.format)) {
      score += W.formatMatch;
      reasons.push(a.format === "telehealth" ? "Offers video" : a.format === "downtown" ? "Downtown office" : "West Asheville office");
    } else {
      score += W.formatMismatch;
      cautions.push(c.settings.includes("telehealth") ? "Video only at your preferred location" : "Different office");
    }
  }

  if (a.gender !== "any") {
    if (c.gender === a.gender) score += W.genderMatch;
    else score += W.genderMismatch;
  }

  if (a.language !== "English") {
    if (c.languages.includes(a.language)) {
      score += W.languageMatch;
      reasons.push(`Speaks ${a.language}`);
    } else score += W.languageMismatch;
  }

  if (a.modality !== "any" && c.modalities.includes(a.modality)) {
    score += W.modality;
    reasons.push(modalityLabels[a.modality]);
  }

  if (a.insurer !== "self" && a.insurer !== "unsure") {
    if (c.insurers.includes(a.insurer)) {
      score += W.inNetwork;
      reasons.push(`In network with ${insurers[a.insurer]}`);
    } else {
      score += W.outNetwork;
      cautions.push(`Out of network with ${insurers[a.insurer]}`);
    }
  }

  const overlap = a.availability.filter((x) => c.availability.includes(x));
  score += overlap.length * W.availability;
  if (a.availability.length && overlap.length) reasons.push("Matches your times");

  if (c.accepting === "waitlist") {
    score += W.waitlist;
    cautions.push("Waitlist right now");
  } else if (c.accepting === "limited") {
    score += W.limited;
    cautions.push("Limited openings");
  }

  return { clinician: c, score, reasons: reasons.slice(0, 4), cautions };
}

export function rankClinicians(a: MatchAnswers, priority: Priority, openSlots: (c: Clinician) => number, list: Clinician[] = roster): Match[] {
  const scored = list.map((c) => ({ ...scoreClinician(c, a), openSlots: openSlots(c) }));
  const bonus = (m: Match) => {
    if (priority === "soonest") return m.openSlots * 1.5;
    if (priority === "cost") return m.cautions.some((x) => x.startsWith("Out of network")) ? -6 : 2;
    return 0;
  };
  return scored.sort((x, y) => y.score + bonus(y) - (x.score + bonus(x)) || x.clinician.name.localeCompare(y.clinician.name)).slice(0, 3);
}
