import { useEffect, type ReactElement } from "react";
import { m, useReducedMotion, type Variants } from "framer-motion";
import { springSnappy } from "./motion";

const SPLASH_DURATION_MS = 1400;

const lineVariants: Variants = {
  hidden: { opacity: 0, y: 6 },
  show: { opacity: 1, y: 0, transition: springSnappy },
};

const containerVariants: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.08 } },
};

interface SplashScreenProps {
  onDone: () => void;
}

export default function SplashScreen({ onDone }: SplashScreenProps): ReactElement | null {
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (shouldReduceMotion) {
      onDone();
      return;
    }
    const timerId = setTimeout(onDone, SPLASH_DURATION_MS);
    const skip = (): void => onDone();
    window.addEventListener("keydown", skip, { passive: true });
    return () => {
      clearTimeout(timerId);
      window.removeEventListener("keydown", skip);
    };
  }, [onDone, shouldReduceMotion]);

  if (shouldReduceMotion) return null;

  return (
    <m.div
      className="splash"
      aria-hidden="true"
      onPointerDown={onDone}
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, y: -24, scale: 0.99 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
    >
      <m.div
        className="splash-terminal glass"
        variants={containerVariants}
        initial="hidden"
        animate="show"
      >
        <div className="splash-bar">
          <span className="splash-dot splash-dot-red" />
          <span className="splash-dot splash-dot-yellow" />
          <span className="splash-dot splash-dot-green" />
          <span className="splash-title">python exam_prep.py</span>
        </div>
        <m.p className="splash-line" variants={lineVariants}>
          <span className="tok-keyword">$</span> python exam_prep.py
          <span className="splash-cursor" aria-hidden="true">▌</span>
        </m.p>
        <m.p className="splash-line" variants={lineVariants}>
          <span className="tok-builtin">&gt;&gt;&gt;</span> from topics import *
        </m.p>
        <m.p className="splash-line splash-line-dim" variants={lineVariants}>
          <span className="tok-string">Ready. Press any key to start.</span>
        </m.p>
        <div className="progress-track splash-progress">
          <m.div
            className="progress-bar"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: (SPLASH_DURATION_MS - 150) / 1000, ease: "easeInOut" }}
          />
        </div>
      </m.div>
    </m.div>
  );
}
