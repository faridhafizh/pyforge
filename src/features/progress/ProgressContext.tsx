import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactElement,
  type ReactNode,
} from "react";
import { readJson, writeJson } from "../../shared/storage";

export interface ProgressState {
  answers: number;
  correct: number;
  exams: number;
  bestScore: number;
  streak: number;
  bestStreak: number;
}

const DEFAULT_PROGRESS: ProgressState = {
  answers: 0,
  correct: 0,
  exams: 0,
  bestScore: 0,
  streak: 0,
  bestStreak: 0,
};

const PROGRESS_KEY = "pep-progress";

interface ProgressContextValue {
  progress: ProgressState;
  recordAnswer: (isCorrect: boolean) => void;
  recordExam: (score: number) => void;
  reset: () => void;
}

const ProgressContext = createContext<ProgressContextValue | undefined>(
  undefined,
);

export function ProgressProvider({
  children,
}: {
  children: ReactNode;
}): ReactElement {
  const [progress, setProgress] = useState<ProgressState>(() => {
    const saved = readJson<Partial<ProgressState>>(PROGRESS_KEY, {});
    return { ...DEFAULT_PROGRESS, ...saved };
  });

  useEffect(() => {
    writeJson(PROGRESS_KEY, progress);
  }, [progress]);

  const recordAnswer = useCallback((isCorrect: boolean): void => {
    setProgress((current) => {
      const streak = isCorrect ? current.streak + 1 : 0;
      return {
        ...current,
        answers: current.answers + 1,
        correct: current.correct + (isCorrect ? 1 : 0),
        streak,
        bestStreak: Math.max(current.bestStreak, streak),
      };
    });
  }, []);

  const recordExam = useCallback((score: number): void => {
    setProgress((current) => ({
      ...current,
      exams: current.exams + 1,
      bestScore: Math.max(current.bestScore, score),
    }));
  }, []);

  const reset = useCallback((): void => setProgress(DEFAULT_PROGRESS), []);

  const value = useMemo<ProgressContextValue>(
    () => ({ progress, recordAnswer, recordExam, reset }),
    [progress, recordAnswer, recordExam, reset],
  );

  return (
    <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>
  );
}

export function useProgress(): ProgressContextValue {
  const context = useContext(ProgressContext);
  if (!context) {
    throw new Error("useProgress must be used within ProgressProvider.");
  }
  return context;
}
