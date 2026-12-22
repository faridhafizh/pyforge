import type { ReactElement } from "react";
import { AnimatePresence, m, type Variants } from "framer-motion";
import type { QuestionData } from "../questions";
import { springPlayful } from "../../shared/motion";

interface QuestionProps {
  q: QuestionData;
  name: string;
  number: number;
  picked: number | undefined;
  reveal: boolean;
  onPick: (index: number) => void;
}

const labelVariants: Variants = {
  idle: { x: 0, scale: 1, opacity: 0.85 },
  hovered: { x: 4, scale: 1.01, opacity: 1 },
  correct: {
    scale: [1, 1.04, 1],
    x: 0,
    opacity: 1,
    transition: springPlayful,
  },
  wrong: {
    x: [0, -7, 7, -5, 5, 0],
    scale: 1,
    opacity: 1,
    transition: { duration: 0.35, ease: "easeOut" },
  },
};

export default function Question({
  q,
  name,
  number,
  picked,
  reveal,
  onPick,
}: QuestionProps): ReactElement {
  return (
    <m.fieldset
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-32px" }}
      transition={springPlayful}
    >
      <legend>{number}. {q.text}</legend>
      {q.options.map((option, i) => {
        const status = reveal
          ? i === q.answer
            ? "correct"
            : i === picked
              ? "wrong"
              : "idle"
          : "idle";
        return (
          <m.label
            key={option}
            className={
              reveal ? (i === q.answer ? "right" : i === picked ? "wrong" : "") : ""
            }
            variants={labelVariants}
            initial="idle"
            animate={status}
            whileHover={reveal ? undefined : "hovered"}
            transition={springPlayful}
          >
            <input
              type="radio"
              name={`${name}-${q.id}`}
              checked={picked === i}
              disabled={reveal}
              onChange={() => onPick(i)}
            />
            <code>{option}</code>
          </m.label>
        );
      })}
      <AnimatePresence initial={false}>
        {reveal && (
          <m.p
            key="feedback"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={springPlayful}
          >
            {picked === q.answer ? "Correct. " : "Incorrect. "}{q.why}
          </m.p>
        )}
      </AnimatePresence>
    </m.fieldset>
  );
}
