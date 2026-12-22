import { useEffect, type ReactElement } from "react";
import { m, useAnimationControls, type Variants } from "framer-motion";
import { useTheme } from "./theme/ThemeContext";
import { springPlayful } from "./motion";

const RAYS = Array.from({ length: 8 }, (_, i) => {
  const angle = (i * Math.PI) / 4;
  const cos = Math.cos(angle);
  const sin = Math.sin(angle);
  return { x1: 12 + cos * 6.8, y1: 12 + sin * 6.8, x2: 12 + cos * 9.2, y2: 12 + sin * 9.2 };
});

const raysVariants: Variants = {
  sun: { scale: 1, rotate: 0, opacity: 1, transition: springPlayful },
  moon: { scale: 0.2, rotate: 45, opacity: 0, transition: { duration: 0.25, ease: "easeOut" } },
};

const coreVariants: Variants = {
  sun: { scale: 1, opacity: 1, transition: springPlayful },
  moon: { scale: 0.4, opacity: 0, transition: { duration: 0.2 } },
};

const crescentVariants: Variants = {
  sun: { scale: 0.4, rotate: -50, opacity: 0, transition: { duration: 0.2 } },
  moon: {
    scale: [0.4, 1.18, 1],
    rotate: [-40, 8, 0],
    opacity: 1,
    transition: { ...springPlayful, duration: 0.45 },
  },
};

export default function ThemeToggle(): ReactElement {
  const { mode, toggle } = useTheme();
  const isDark = mode === "dark";
  const spinControls = useAnimationControls();

  useEffect(() => {
    void spinControls.start({ rotate: [0, 360], scale: [1, 1.12, 1] });
  }, [mode, spinControls]);

  return (
    <m.button
      type="button"
      className="theme-toggle"
      onClick={toggle}
      aria-label={`Switch to ${isDark ? "light" : "dark"} theme`}
      title={`Switch to ${isDark ? "light" : "dark"} theme`}
      whileHover={{ rotate: -14, scale: 1.08 }}
      whileTap={{ scale: 0.88 }}
      transition={springPlayful}
    >
      <m.span className="theme-icon" animate={spinControls} aria-hidden="true">
        <svg className="theme-orb" viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
          <m.g
            className="orb-part"
            variants={raysVariants}
            initial="sun"
            animate={isDark ? "moon" : "sun"}
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          >
            {RAYS.map((ray, i) => (
              <line key={i} x1={ray.x1} y1={ray.y1} x2={ray.x2} y2={ray.y2} />
            ))}
          </m.g>
          <m.circle
            className="orb-part"
            cx="12"
            cy="12"
            r="4.4"
            fill="currentColor"
            variants={coreVariants}
            initial="sun"
            animate={isDark ? "moon" : "sun"}
          />
          <m.path
            className="orb-part"
            d="M20 14.5A8.5 8.5 0 1 1 9.5 4a6.8 6.8 0 0 0 10.5 10.5Z"
            fill="currentColor"
            variants={crescentVariants}
            initial="sun"
            animate={isDark ? "moon" : "sun"}
          />
        </svg>
      </m.span>
    </m.button>
  );
}
