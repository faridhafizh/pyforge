const BASE = "https://cdn.jsdelivr.net/pyodide/v0.27.2/full/";

// The worker loads Pyodide so an infinite loop can be stopped by terminating it.
const SOURCE = `
importScripts("${BASE}pyodide.js");
const ready = loadPyodide({ indexURL: "${BASE}" });
onmessage = async ({ data }) => {
  let output = "";
  try {
    const py = await ready;
    postMessage({ started: true });
    py.setStdout({ batched: (s) => (output += s + "\\n") });
    const scope = py.toPy({});
    await py.runPythonAsync(data, { globals: scope });
    postMessage({ ok: true, output });
  } catch (e) {
    postMessage({ ok: false, output: output + e.message });
  }
};`;

export interface PythonResult {
  ok: boolean;
  output: string;
}

interface WorkerMessage {
  started?: boolean;
  ok?: boolean;
  output?: string;
}

let worker: Worker | undefined;

const stop = (): void => {
  worker?.terminate();
  worker = undefined;
};

export function runPython(code: string, limitMs = 8000): Promise<PythonResult> {
  if (!worker) {
    worker = new Worker(
      URL.createObjectURL(new Blob([SOURCE], { type: "text/javascript" })),
    );
  }

  const activeWorker = worker;

  return new Promise<PythonResult>((resolve) => {
    let timer: ReturnType<typeof setTimeout> | undefined;

    activeWorker.onmessage = ({ data }: MessageEvent<WorkerMessage>): void => {
      if (data.started) {
        timer = setTimeout(() => {
          stop();
          resolve({
            ok: false,
            output: "Time limit exceeded. Check for an infinite loop.",
          });
        }, limitMs);
        return;
      }

      if (timer !== undefined) clearTimeout(timer);
      resolve({ ok: data.ok ?? false, output: data.output ?? "" });
    };

    activeWorker.onerror = (): void => {
      stop();
      resolve({
        ok: false,
        output: "Could not load Python. Check your internet connection.",
      });
    };

    activeWorker.postMessage(code);
  });
}
