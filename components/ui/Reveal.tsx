"use client";
import type { ElementType, ReactNode } from "react";
import { useInView } from "@/hooks/useInView";

/** Adds `is-in` once visible. The element's own classes choose the entrance (settle, draw, mask). */
export function Reveal({ as: Tag = "div", className = "", children, ...rest }: { as?: ElementType; className?: string; children: ReactNode; [k: string]: unknown }) {
  const { ref, inView } = useInView<HTMLElement>();
  return (
    <Tag ref={ref} className={`${className} ${inView ? "is-in" : ""}`} {...rest}>
      {children}
    </Tag>
  );
}
