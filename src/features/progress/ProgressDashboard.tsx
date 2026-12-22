import type { ReactElement } from "react";
import { AnimatePresence, m } from "framer-motion";
import { useProgress } from "./ProgressContext";
import { popVariants, springPlayful, staggerContainerVariants } from "../../shared/motion";

function AnimatedValue({ valueKey, children }: { valueKey: string; children: string }): ReactElement {
  return (
    <AnimatePresence mode="popLayout" initial={false}>
      <m.strong
        key={valueKey}
        className="stat-value"
        variants={popVariants}
        initial="hidden"
        animate="show"
        exit="exit"
      >
        {children}
      </m.strong>
    </AnimatePresence>
  );
}

interface StatChipProps {
  icon: string;
  isHot?: boolean;
  label: string;
  valueKey: string;
  children: string;
}

function StatChip({ icon, isHot = false, label, valueKey, children }: StatChipProps): ReactElement {
  return (
    <m.span
      className="stat-chip"
      title={label}
      aria-label={label}
      variants={popVariants}
      whileHover={{ y: -1 }}
      transition={springPlayful}
    >
      <span className={`stat-icon${isHot ? " is-hot" : ""}`} aria-hidden="true">{icon}</span>
      <AnimatedValue valueKey={valueKey}>{children}</AnimatedValue>
    </m.span>
  );
}

export default function ProgressDashboard(): ReactElement {
  const { progress, reset } = useProgress();
  const accuracy =
    progress.answers === 0
      ? 0
      : Math.round((100 * progress.correct) / progress.answers);
  const hasData = progress.answers > 0 || progress.exams > 0;

  return (
    <m.section
      className="stat-chips"
      aria-label="Your progress"
      variants={staggerContainerVariants}
      initial="hidden"
      animate="show"
    >
      <StatChip icon="◎" label={`Accuracy: ${accuracy}%`} valueKey={`accuracy-${accuracy}`}>
        {`${accuracy}%`}
      </StatChip>
      <StatChip
        icon="⚡"
        isHot={progress.streak > 0}
        label={`Streak: ${progress.streak} (best ${progress.bestStreak})`}
        valueKey={`streak-${progress.streak}`}
      >
        {`${progress.streak}`}
      </StatChip>
      <StatChip icon="✓" label={`Completed: ${progress.answers}`} valueKey={`answers-${progress.answers}`}>
        {`${progress.answers}`}
      </StatChip>
      <StatChip
        icon="★"
        label={`Best exam: ${progress.bestScore}% (${progress.exams} taken)`}
        valueKey={`best-${progress.bestScore}`}
      >
        {`${progress.bestScore}%`}
      </StatChip>
      {hasData && (
        <m.button
          type="button"
          className="stat-reset"
          onClick={reset}
          title="Reset progress"
          aria-label="Reset progress"
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.6 }}
          whileHover={{ rotate: -90 }}
          whileTap={{ scale: 0.85 }}
          transition={springPlayful}
        >
          ↺
        </m.button>
      )}
    </m.section>
  );
}
