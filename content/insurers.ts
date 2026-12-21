// Fictional network status for a concept practice. Plan names are real
// carriers in North Carolina; in-network status here is invented.

export type InsurerId =
  | "aetna"
  | "bcbsnc"
  | "cigna"
  | "uhc"
  | "medcost"
  | "shp"
  | "tricare";

export type Plan = {
  id: string;
  name: string;
  aliases: string[];
  network: "in" | "out";
  insurerId?: InsurerId;
  note?: string;
};

export const insurers: Record<InsurerId, string> = {
  aetna: "Aetna",
  bcbsnc: "Blue Cross NC",
  cigna: "Cigna",
  uhc: "UnitedHealthcare",
  medcost: "MedCost",
  shp: "NC State Health Plan",
  tricare: "Tricare East",
};

export const insurerIds = Object.keys(insurers) as InsurerId[];

export const plans: Plan[] = [
  { id: "aetna", name: "Aetna", aliases: ["aetna ppo", "aetna hmo", "aetna choice"], network: "in", insurerId: "aetna" },
  { id: "bcbsnc", name: "Blue Cross NC", aliases: ["blue cross blue shield", "bcbs", "bcbsnc", "blue advantage", "blue options", "blue local"], network: "in", insurerId: "bcbsnc" },
  { id: "cigna", name: "Cigna", aliases: ["evernorth", "cigna ppo", "cigna open access"], network: "in", insurerId: "cigna" },
  { id: "uhc", name: "UnitedHealthcare", aliases: ["united", "uhc", "optum", "united behavioral health", "umr"], network: "in", insurerId: "uhc" },
  { id: "medcost", name: "MedCost", aliases: ["medcost ppo"], network: "in", insurerId: "medcost" },
  { id: "shp", name: "NC State Health Plan", aliases: ["state health plan", "state employees", "teachers"], network: "in", insurerId: "shp" },
  { id: "tricare", name: "Tricare East", aliases: ["tricare", "humana military", "military"], network: "in", insurerId: "tricare" },
  { id: "humana", name: "Humana", aliases: ["humana ppo"], network: "out" },
  { id: "ambetter", name: "Ambetter of North Carolina", aliases: ["ambetter", "marketplace"], network: "out" },
  { id: "oscar", name: "Oscar", aliases: ["oscar health"], network: "out" },
  { id: "medicare", name: "Medicare", aliases: ["medicare part b", "medicare advantage"], network: "out", note: "Some clinicians are Medicare-enrolled for a few spots. Ask on the call." },
  { id: "medicaid", name: "NC Medicaid", aliases: ["medicaid", "nc medicaid direct", "healthy blue", "wellcare", "amerihealth caritas", "carolina complete"], network: "out", note: "We can refer you to Medicaid-enrolled practices nearby." },
];

export function searchPlans(query: string): Plan[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  const scored = plans
    .map((p) => {
      const hay = [p.name.toLowerCase(), ...p.aliases];
      const starts = hay.some((h) => h.startsWith(q) || h.split(" ").some((w) => w.startsWith(q)));
      const contains = hay.some((h) => h.includes(q));
      return { p, score: starts ? 2 : contains ? 1 : 0 };
    })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score || a.p.name.localeCompare(b.p.name));
  return scored.map((x) => x.p).slice(0, 6);
}
