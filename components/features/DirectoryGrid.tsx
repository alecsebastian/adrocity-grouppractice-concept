"use client";
import { AnimatePresence, LayoutGroup, MotionConfig, motion } from "framer-motion";
import type { Clinician } from "@/content/clinicians";
import { ClinicianCard } from "./ClinicianCard";
import { gridClass } from "./StaticGrid";

/** Animated grid: cards glide to their new places and fade in or out as filters change. */
export default function DirectoryGrid({ list }: { list: Clinician[] }) {
  return (
    <MotionConfig reducedMotion="user">
      <LayoutGroup>
        <ul className={gridClass}>
          <AnimatePresence initial={false} mode="popLayout">
            {list.map((c) => (
              <motion.li key={c.slug} layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.56, ease: [0.65, 0, 0.35, 1] }}>
                <ClinicianCard c={c} headingLevel={2} />
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
      </LayoutGroup>
    </MotionConfig>
  );
}
