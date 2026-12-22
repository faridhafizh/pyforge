import { useState, type ChangeEvent, type ReactElement } from "react";
import { m } from "framer-motion";
import Question from "../question/Question";
import { springSnappy } from "../../shared/motion";
import { QUESTIONS } from "../questions";
import { TOPICS } from "../topics";
import { useProgress } from "../progress/ProgressContext";

export default function Practice(): ReactElement {
  const [topic, setTopic] = useState<string>("All");
  const [picks, setPicks] = useState<Record<number, number>>({});
  const { recordAnswer } = useProgress();

  const list = QUESTIONS.filter((q) => topic === "All" || q.topic === topic);
  const right = list.filter((q) => picks[q.id] === q.answer).length;
  const done = list.filter((q) => q.id in picks).length;

  return (
    <>
      <div className="bar">
        <select
          aria-label="Topic"
          value={topic}
          onChange={(event: ChangeEvent<HTMLSelectElement>) =>
            setTopic(event.target.value)
          }
        >
          {["All", ...TOPICS.map((t) => t.name)].map((name) => (
            <option key={name}>{name}</option>
          ))}
        </select>
        <span>{right} correct of {done} answered</span>
        <m.button type="button" onClick={() => setPicks({})} whileTap={{ scale: 0.95 }} transition={springSnappy}>Reset</m.button>
      </div>
      <div className="progress-track" role="progressbar" aria-valuenow={done} aria-valuemin={0} aria-valuemax={list.length} aria-label="Answered">
        <m.div
          className="progress-bar"
          animate={{ scaleX: list.length === 0 ? 0 : done / list.length }}
          transition={springSnappy}
        />
      </div>
      {list.map((q, i) => (
        <Question
          key={q.id}
          q={q}
          name="practice"
          number={i + 1}
          picked={picks[q.id]}
          reveal={q.id in picks}
          onPick={(p) => {
            recordAnswer(p === q.answer);
            setPicks({ ...picks, [q.id]: p });
          }}
        />
      ))}
    </>
  );
}
