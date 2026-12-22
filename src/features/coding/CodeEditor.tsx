import {
  useRef,
  type ChangeEvent,
  type KeyboardEvent,
  type ReactElement,
  type ReactNode,
  type UIEvent,
} from "react";

const KEYWORDS = new Set([
  "and", "as", "assert", "async", "await", "break", "class", "continue",
  "def", "del", "elif", "else", "except", "False", "finally", "for",
  "from", "global", "if", "import", "in", "is", "lambda", "None", "nonlocal",
  "not", "or", "pass", "raise", "return", "True", "try", "while", "with",
  "yield",
]);

const BUILTINS = new Set([
  "abs", "all", "any", "bool", "dict", "enumerate", "float", "int", "len",
  "list", "map", "max", "min", "print", "range", "set", "sorted", "str",
  "sum", "tuple", "zip", "self", "super",
]);

function tokenizeLine(line: string): ReactNode[] {
  const nodes: ReactNode[] = [];
  let index = 0;

  while (index < line.length) {
    const rest = line.slice(index);

    if (rest.startsWith("#")) {
      nodes.push(<span className="tok-comment" key={index}>{rest}</span>);
      break;
    }

    const stringMatch = rest.match(/^(['"])(?:\\.|(?!\1)[^\\])*\1?/);
    if (stringMatch) {
      nodes.push(
        <span className="tok-string" key={index}>{stringMatch[0]}</span>,
      );
      index += stringMatch[0].length;
      continue;
    }

    const numberMatch = rest.match(/^\d+(?:\.\d+)?/);
    if (numberMatch) {
      nodes.push(
        <span className="tok-number" key={index}>{numberMatch[0]}</span>,
      );
      index += numberMatch[0].length;
      continue;
    }

    const identifierMatch = rest.match(/^[A-Za-z_]\w*/);
    if (identifierMatch) {
      const word = identifierMatch[0];
      let tokenClass = "tok-name";
      if (KEYWORDS.has(word)) tokenClass = "tok-keyword";
      else if (BUILTINS.has(word)) tokenClass = "tok-builtin";
      else if (line.slice(index + word.length).trimStart().startsWith("(")) {
        tokenClass = "tok-function";
      }
      nodes.push(<span className={tokenClass} key={index}>{word}</span>);
      index += word.length;
      continue;
    }

    nodes.push(<span key={index}>{line[index] ?? ""}</span>);
    index += 1;
  }

  return nodes;
}

function highlight(code: string): ReactNode[] {
  return code.split("\n").map((line, index) => (
    <span className="code-line" key={index}>{tokenizeLine(line)}</span>
  ));
}

interface CodeEditorProps {
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
}

export default function CodeEditor({
  value,
  onChange,
  disabled = false,
}: CodeEditorProps): ReactElement {
  const highlightRef = useRef<HTMLPreElement>(null);
  const gutterRef = useRef<HTMLDivElement>(null);
  const lineCount = value.split("\n").length;

  const handleKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>): void => {
    if (event.key !== "Tab" || event.shiftKey) return;
    event.preventDefault();
    const target = event.currentTarget;
    target.setRangeText("    ", target.selectionStart, target.selectionEnd, "end");
    onChange(target.value);
  };

  const syncScroll = (event: UIEvent<HTMLTextAreaElement>): void => {
    const target = event.currentTarget;
    if (highlightRef.current) {
      highlightRef.current.scrollTop = target.scrollTop;
      highlightRef.current.scrollLeft = target.scrollLeft;
    }
    if (gutterRef.current) gutterRef.current.scrollTop = target.scrollTop;
  };

  return (
    <div className="code-editor glass">
      <div className="code-gutter" ref={gutterRef} aria-hidden="true">
        {Array.from({ length: lineCount }, (_, index) => (
          <span key={index}>{index + 1}</span>
        ))}
      </div>
      <div className="code-layer">
        <pre className="code-highlight" ref={highlightRef} aria-hidden="true">
          <code>{highlight(value)}</code>
        </pre>
        <textarea
          className="code-input"
          aria-label="Python code"
          spellCheck={false}
          disabled={disabled}
          value={value}
          onChange={(event: ChangeEvent<HTMLTextAreaElement>) =>
            onChange(event.target.value)
          }
          onKeyDown={handleKeyDown}
          onScroll={syncScroll}
        />
      </div>
    </div>
  );
}
