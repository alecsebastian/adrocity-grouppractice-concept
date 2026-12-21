"use client";
import { useEffect, useState } from "react";
import { phoneStatus, type PhoneStatus } from "@/lib/hours";

/** Live phone status in the practice timezone, refreshed every minute. Null until hydrated. */
export function usePhoneStatus() {
  const [s, setS] = useState<PhoneStatus | null>(null);
  useEffect(() => {
    const tick = () => setS(phoneStatus());
    tick();
    const id = window.setInterval(tick, 60_000);
    return () => window.clearInterval(id);
  }, []);
  return s;
}
