export interface Topic {
  name: string;
  text: string;
  code: string;
}

export const TOPICS: Topic[] = [
  {
    name: "Data types",
    text: "int, float, str and bool are immutable. // floors the result, / always returns a float, ** is power. In modern Python, underscores improve numeric readability (1_000_000).",
    code: "7 // 2    # 3\n7 / 2     # 3.5\n-7 // 2   # -4\nint('5') + 1  # 6\n1_000_000 + 1 # 1000001",
  },
  {
    name: "Control flow",
    text: "range(start, stop, step) excludes stop. A loop's else block runs only if the loop did not break. Use clear guard clauses to keep branches readable.",
    code: "for i in range(1, 6, 2):\n    print(i)  # 1 3 5\nelse:\n    print('done')\n\nvalue = 'even' if 4 % 2 == 0 else 'odd'",
  },
  {
    name: "Collections",
    text: "list is mutable, tuple is immutable, set keeps unique items, dict maps keys to values. Comprehensions are concise; prefer them when the intent stays readable.",
    code: "a = [1, 2, 3]\na[::-1]          # [3, 2, 1]\nd = {'x': 1}\nd.get('y', 0)    # 0\n{1, 1, 2}        # {1, 2}",
  },
  {
    name: "Functions",
    text: "Default values are evaluated once, at definition. *args is a tuple, **kwargs is a dict. Prefer explicit returns and avoid mutable default arguments.",
    code: "def add(x, box=None):\n    box = [] if box is None else box\n    box.append(x)\n    return box\n\ndef scale(*values, factor=2):\n    return [v * factor for v in values]",
  },
  {
    name: "OOP",
    text: "__init__ initialises an object. A subclass inherits and can override methods; super() calls the parent. Dataclasses reduce boilerplate for data-focused classes.",
    code: "class A:\n    def hi(self): return 'A'\nclass B(A):\n    def hi(self): return super().hi() + 'B'\nB().hi()  # 'AB'",
  },
  {
    name: "Errors and files",
    text: "except handles errors, else runs when none occurred, finally always runs. 'with' closes files automatically. Use pathlib for paths and handle specific exceptions.",
    code: "from pathlib import Path\ntry:\n    n = int('x')\nexcept ValueError:\n    n = 0\nfinally:\n    print('end')\n# Path('notes.txt').write_text('hi')",
  },
  {
    name: "Type hints & pattern matching",
    text: "Modern Python (3.10+) supports union types with | and structural pattern matching with match/case. Python 3.12 added type parameter syntax (PEP 695). Annotations improve tooling but are not enforced at runtime by default.",
    code: "def area(width: int | float) -> float:\n    return float(width * width)\n\ndef describe(value: object) -> str:\n    match value:\n        case [x, y]:\n            return f'pair: {x}, {y}'\n        case _:\n            return 'other'",
  },
  {
    name: "Modules & modern tooling",
    text: "As of December 2026, Python projects commonly use pyproject.toml for metadata, virtual environments for isolation, and fast tooling such as uv and Ruff. Use python -m venv for local environments and keep dependencies explicit.",
    code: "# pyproject.toml declares project metadata\n# python -m venv .venv\n# uv pip install -r requirements.txt\n# ruff check .\n\nfrom datetime import datetime, timezone\nprint(datetime.now(timezone.utc).isoformat())",
  },
  {
    name: "Iterators & generators",
    text: "Iterators produce values one at a time. A function with yield creates a generator, which is memory-efficient for large or streaming data. Generator expressions are a compact alternative to list comprehensions when you do not need all values at once.",
    code: "def countdown(n):\n    while n > 0:\n        yield n\n        n -= 1\n\nnums = (x * x for x in range(5))\nlist(nums)  # [0, 1, 4, 9, 16]",
  },
  {
    name: "Data & standard library",
    text: "Use pathlib for filesystem paths, json for structured data, datetime with timezone for reliable timestamps, and dataclasses for lightweight data models. Python 3.11+ also includes tomllib for reading TOML files.",
    code: "import json\nfrom dataclasses import dataclass\nfrom pathlib import Path\n\n@dataclass\nclass User:\n    name: str\n\npayload = json.loads('{\"name\": \"Ada\"}')\nuser = User(**payload)\n# Path('data.json').write_text(json.dumps(payload))",
  },
];
