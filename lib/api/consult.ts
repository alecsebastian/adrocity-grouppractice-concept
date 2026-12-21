// Consult request client. The mock adapter stands in for a real endpoint;
// swap `adapter` for `httpAdapter(process.env.NEXT_PUBLIC_CONSULT_URL)` to go live.
// The payload deliberately carries no health information.

export type ConsultRequest = {
  name: string;
  contactMethod: "email" | "phone";
  contact: string;
  bestTimes: string[];
  insurer: string;
  clinicianSlug?: string;
  slot?: string;
};

export type ConsultResult =
  | { ok: true; reference: string; receivedAt: string }
  | { ok: false; error: string };

type Adapter = (req: ConsultRequest) => Promise<ConsultResult>;

const mockAdapter: Adapter = async (req) => {
  await new Promise((r) => setTimeout(r, 900));
  if (req.contact.toLowerCase().includes("fail@")) return { ok: false, error: "We could not send your request." };
  const reference = `HT-${Math.random().toString(36).slice(2, 7).toUpperCase()}`;
  return { ok: true, reference, receivedAt: new Date().toISOString() };
};

export function httpAdapter(url: string): Adapter {
  return async (req) => {
    try {
      const res = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(req) });
      if (!res.ok) return { ok: false, error: "We could not send your request." };
      return (await res.json()) as ConsultResult;
    } catch {
      return { ok: false, error: "We could not reach our system." };
    }
  };
}

const adapter: Adapter = mockAdapter;

export function submitConsult(req: ConsultRequest) {
  return adapter(req);
}

export type FieldErrors = Partial<Record<"name" | "contact" | "bestTimes", string>>;

export function validateConsult(req: ConsultRequest): FieldErrors {
  const e: FieldErrors = {};
  if (req.name.trim().length < 2) e.name = "Add the name you would like us to use.";
  if (req.contactMethod === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(req.contact.trim())) e.contact = "That email does not look complete. Check for a missing @ or ending.";
  if (req.contactMethod === "phone" && req.contact.replace(/\D/g, "").length < 10) e.contact = "Add a 10-digit phone number, area code first.";
  if (!req.bestTimes.length) e.bestTimes = "Pick at least one time that usually works.";
  return e;
}
