"use client";
import type { ReactNode } from "react";
import { AnimatePresence, LayoutGroup, MotionConfig, motion } from "framer-motion";

export type MatchItem = { key: string; node: ReactNode };

/** Animated results: rows glide to their new rank when the sort changes. */
export default function MatchList({ items, className, itemClassName }: { items: MatchItem[]; className: string; itemClassName: string }) {
  return (
    <MotionConfig reducedMotion="user">
      <LayoutGroup>
        <ol className={className} aria-live="polite">
          <AnimatePresence initial={false}>
            {items.map((it, i) => (
              <motion.li key={it.key} layout transition={{ duration: 0.56, delay: i * 0.07, ease: [0.65, 0, 0.35, 1] }} className={itemClassName}>
                {it.node}
              </motion.li>
            ))}
          </AnimatePresence>
        </ol>
      </LayoutGroup>
    </MotionConfig>
  );
}
