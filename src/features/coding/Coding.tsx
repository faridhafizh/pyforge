import { useEffect, useState, type ChangeEvent, type ReactElement } from "react";
import { AnimatePresence, m } from "framer-motion";
import { springPlayful } from "../../shared/motion";
import { CHALLENGES } from "../challenges";
import { runPython } from "../../lib/pythonRunner";
import { readJson, writeJson } from "../../shared/storage";
import CodeEditor from "./CodeEditor";

const DRAFTS_KEY = "pep-coding-drafts";

export default function Coding(): ReactElement {
  const [index, setIndex] = useState<number>(0);
  const [drafts, setDrafts] = useState<Record<number, string>>(() =>
    readJson<Record<number, string>>(DRAFTS_KEY, {}),
  );
  const [result, setResult] = useState<string>("");
  const [busy, setBusy] = useState<boolean>(false);

  useEffect(() => {
    writeJson(DRAFTS_KEY, drafts);
  }, [drafts]);

  const challenge = CHALLENGES[index];
  if (!challenge) return <p>No challenges available.</p>;

  const code = drafts[index] ?? challenge.starter;

  const edit = (value: string): void => setDrafts({ ...drafts, [index]: value });

  const run = async (withTests: boolean): Promise<void> => {
    setBusy(true);
    setResult("Running... the first run downloads Python and takes a moment.");
    const response = await runPython(
      withTests ? `${code}\n${challenge.tests}` : code,
    );
    setResult(
      response.ok
        ? (withTests ? "All tests passed.\n" : "") +
          (response.output || (withTests ? "" : "Finished with no output."))
        : response.output,
    );
    setBusy(false);
  };

  return (
    <>
      <select
        aria-label="Challenge"
        value={index}
        disabled={busy}
        onChange={(event: ChangeEvent<HTMLSelectElement>) => {
          setIndex(Number(event.target.value));
          setResult("");
        }}
      >
        {CHALLENGES.map((item, i) => (
          <option key={item.title} value={i}>{item.title}</option>
        ))}
      </select>
      <AnimatePresence mode="wait" initial={false}>
        <m.p
          key={index}
          initial={{ opacity: 0, x: 14 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -10 }}
          transition={springPlayful}
        >
          {challenge.task}
        </m.p>
      </AnimatePresence>
      <CodeEditor value={code} onChange={edit} disabled={busy} />
      <div className="bar">
        <m.button type="button" disabled={busy} onClick={() => void run(false)} whileTap={{ scale: 0.95 }} transition={springPlayful}>
          Run code
        </m.button>
        <m.button
          type="button"
          className="primary"
          disabled={busy}
          onClick={() => void run(true)}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.95 }}
          transition={springPlayful}
        >
          Run tests
        </m.button>
      </div>
      <details>
        <summary>Show tests</summary>
        <pre>{challenge.tests}</pre>
      </details>
      <AnimatePresence initial={false}>
        {result && (
          <m.pre
            key={result}
            role="status"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={springPlayful}
          >
            {result}
          </m.pre>
        )}
      </AnimatePresence>
    </>
  );
}
