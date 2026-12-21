"use client";
import { useEffect, useState } from "react";

/** True after hydration. Use to render time- or device-dependent UI without mismatches. */
export function useMounted() {
  const [m, setM] = useState(false);
  useEffect(() => setM(true), []);
  return m;
}
