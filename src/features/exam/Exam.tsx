import { useEffect, useState, type ReactElement } from "react";
import { AnimatePresence, m } from "framer-motion";
import Question from "../question/Question";
import { popVariants, springPlayful, springSnappy } from "../../shared/motion";
import { QUESTIONS, shuffle, type QuestionData } from "../questions";
import { useProgress } from "../progress/ProgressContext";

const QUESTION_COUNT = 20;
const EXAM_MINUTES = 30;
const PASS_MARK = 70;

interface ExamState {
  list: QuestionData[];
  picks: Record<number, number>;
  end: number;
  done: boolean;
  recorded: boolean;
}

export default function Exam(): ReactElement {
  const [exam, setExam] = useState<ExamState | null>(null);
  const [left, setLeft] = useState<number>(0);
  const { recordExam } = useProgress();

  useEffect(() => {
    if (!exam || exam.done) return;

    const tick = (): void => {
      const seconds = Math.max(0, Math.ceil((exam.end - Date.now()) / 1000));
      setLeft(seconds);
      if (seconds === 0) {
        setExam((current) => (current ? { ...current, done: true } : current));
      }
    };

    tick();
    const timerId = setInterval(tick, 500);
    return () => clearInterval(timerId);
  }, [exam]);

  useEffect(() => {
    if (!exam || !exam.done || exam.recorded) return;
    const finalScore = Math.round(
      (100 * exam.list.filter((q) => exam.picks[q.id] === q.answer).length) /
        exam.list.length,
    );
    recordExam(finalScore);
    setExam((current) => (current ? { ...current, recorded: true } : current));
  }, [exam, recordExam]);

  const start = (): void => {
    setLeft(EXAM_MINUTES * 60);
    setExam({
      list: shuffle(QUESTIONS).slice(0, QUESTION_COUNT),
      picks: {},
      end: Date.now() + EXAM_MINUTES * 60_000,
      done: false,
      recorded: false,
    });
  };

  if (!exam) {
    return (
      <>
        <p>
          {QUESTION_COUNT} questions, {EXAM_MINUTES} minutes, practice pass mark{" "}
          {PASS_MARK}%. The exam submits itself when time runs out.
        </p>
        <m.button type="button" className="primary" onClick={start} whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }} transition={springPlayful}>
          Start exam
        </m.button>
      </>
    );
  }

  const score = Math.round(
    (100 * exam.list.filter((q) => exam.picks[q.id] === q.answer).length) /
      exam.list.length,
  );

  return (
    <>
      <div className="bar">
        {exam.done ? (
          <>
            <AnimatePresence mode="wait" initial={false}>
              <m.strong
                key={score}
                role="status"
                variants={popVariants}
                initial="hidden"
                animate="show"
                exit="exit"
              >
                Score {score}%: {score >= PASS_MARK ? "passed" : "not passed yet"}
              </m.strong>
            </AnimatePresence>
            <m.button type="button" onClick={start} whileTap={{ scale: 0.95 }} transition={springSnappy}>New exam</m.button>
          </>
        ) : (
          <>
            <strong>
              {String(Math.floor(left / 60)).padStart(2, "0")}:
              {String(left % 60).padStart(2, "0")}
            </strong>
            <span>{Object.keys(exam.picks).length}/{exam.list.length} answered</span>
            <m.button
              type="button"
              onClick={() => setExam({ ...exam, done: true })}
              whileTap={{ scale: 0.95 }}
              transition={springSnappy}
            >
              Submit exam
            </m.button>
          </>
        )}
      </div>
      <div className="progress-track" role="progressbar" aria-valuenow={Object.keys(exam.picks).length} aria-valuemin={0} aria-valuemax={exam.list.length} aria-label="Answered">
        <m.div
          className="progress-bar"
          animate={{ scaleX: exam.list.length === 0 ? 0 : Object.keys(exam.picks).length / exam.list.length }}
          transition={springSnappy}
        />
      </div>
      {exam.list.map((q, i) => (
        <Question
          key={q.id}
          q={q}
          name="exam"
          number={i + 1}
          picked={exam.picks[q.id]}
          reveal={exam.done}
          onPick={(p) =>
            setExam((current) =>
              current
                ? { ...current, picks: { ...current.picks, [q.id]: p } }
                : current,
            )
          }
        />
      ))}
    </>
  );
}
