"use client";
import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";

/** Shared prefill for the consult form (from availability slots or matcher results). */
export type Draft = { clinicianSlug?: string; slot?: string; slotLabel?: string; insurer?: string };

type Ctx = { draft: Draft; setDraft: (d: Draft) => void; nonce: number };

const DraftCtx = createContext<Ctx | null>(null);

export function ConsultDraftProvider({ children }: { children: ReactNode }) {
  const [draft, set] = useState<Draft>({});
  const [nonce, setNonce] = useState(0);
  const setDraft = useCallback((d: Draft) => {
    set((prev) => ({ ...prev, ...d }));
    setNonce((n) => n + 1);
  }, []);
  const value = useMemo(() => ({ draft, setDraft, nonce }), [draft, setDraft, nonce]);
  return <DraftCtx.Provider value={value}>{children}</DraftCtx.Provider>;
}

export function useConsultDraft() {
  const c = useContext(DraftCtx);
  if (!c) throw new Error("useConsultDraft needs ConsultDraftProvider");
  return c;
}
