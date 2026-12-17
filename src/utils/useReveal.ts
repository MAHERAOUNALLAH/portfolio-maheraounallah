import { useReducedMotion, Variants } from "framer-motion";

import { fadeIn } from "./motion";
import type { TMotion } from "../types";

/**
 * fadeIn from utils/motion, or a plain short fade with no movement when the visitor
 * prefers reduced motion.
 */
export const useReveal = () => {
  const reduceMotion = useReducedMotion();
  return (direction: TMotion["direction"], delay = 0): Variants =>
    reduceMotion
      ? {
          hidden: { opacity: 0 },
          show: { opacity: 1, transition: { duration: 0.2 } },
        }
      : fadeIn(direction, "spring", delay, 0.75);
};

/** Spread on a motion element so it reveals itself when it scrolls into view. */
export const revealOnScroll = {
  // Keep the server-rendered content visible; `whileInView` still animates
  // the card when it enters the viewport after hydration.
  initial: false,
  whileInView: "show",
  viewport: { once: true, amount: 0.2 },
} as const;
