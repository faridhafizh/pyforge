import type { Transition, Variants } from "framer-motion";

/** Playful spring for entrances and feedback; transform/opacity only. */
export const springPlayful: Transition = {
  type: "spring",
  stiffness: 260,
  damping: 24,
  mass: 0.8,
};

/** Snappier spring for the sliding tab pill and progress fill. */
export const springSnappy: Transition = {
  type: "spring",
  stiffness: 420,
  damping: 34,
  mass: 0.6,
};

export const fadeUpVariants: Variants = {
  hidden: { opacity: 0, y: 14 },
  show: {
    opacity: 1,
    y: 0,
    transition: springPlayful,
  },
};

export const staggerContainerVariants: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.06, delayChildren: 0.04 },
  },
};

export const popVariants: Variants = {
  hidden: { opacity: 0, scale: 0.7 },
  show: {
    opacity: 1,
    scale: 1,
    transition: springPlayful,
  },
  exit: { opacity: 0, scale: 0.7, transition: { duration: 0.12 } },
};
