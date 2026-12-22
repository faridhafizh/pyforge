export interface QuestionData {
  id: number;
  topic: string;
  text: string;
  options: string[];
  answer: number;
  why: string;
}

type RawQuestion = [string, string, string[], number, string];

const RAW: RawQuestion[] = [
  ["Data types", "What is 7 // 2?", ["3.5", "3", "4", "1"], 1, "// is floor division."],
  ["Data types", "What is type(4 / 2)?", ["int", "float", "complex", "str"], 1, "/ always returns a float."],
  ["Data types", "What is '3' * 3?", ["9", "'9'", "'333'", "TypeError"], 2, "A string times an int repeats it."],
  ["Data types", "What is bool('False')?", ["False", "True", "None", "ValueError"], 1, "Any non-empty string is truthy."],
  ["Data types", "What is 2 ** 3 ** 2?", ["64", "512", "12", "36"], 1, "** groups right to left: 2 ** 9."],
  ["Data types", "What is the value of 1_000 + 2?", ["1002", "10002", "SyntaxError", "'1_0002'"], 0, "Underscores in numeric literals are ignored by Python."],

  ["Control flow", "What does list(range(2, 8, 2)) return?", ["[2, 4, 6, 8]", "[2, 4, 6]", "[4, 6, 8]", "[2, 8]"], 1, "The stop value is excluded."],
  ["Control flow", "Which statement skips to the next loop iteration?", ["break", "pass", "continue", "return"], 2, "continue jumps to the next iteration."],
  ["Control flow", "When does a for loop's else block run?", ["After a break", "When the loop ends without break", "Only if the loop is empty", "Never"], 1, "break skips the else block."],
  ["Control flow", "What is 'a' if 0 else 'b'?", ["'a'", "'b'", "0", "SyntaxError"], 1, "0 is falsy."],
  ["Control flow", "Which expression checks that x is between 1 and 10 inclusive?", ["1 < x < 10", "1 <= x <= 10", "x >= 1 or x <= 10", "x in 1..10"], 1, "Python supports chained comparisons like 1 <= x <= 10."],

  ["Collections", "Which type is immutable?", ["list", "dict", "set", "tuple"], 3, "Tuples cannot be changed."],
  ["Collections", "a = [1,2,3]; b = a; b.append(4). What is a?", ["[1, 2, 3]", "[1, 2, 3, 4]", "[4]", "Error"], 1, "Both names refer to one list."],
  ["Collections", "What is [1,2,3,4][1:3]?", ["[1, 2]", "[2, 3]", "[2, 3, 4]", "[1, 2, 3]"], 1, "Index 1 up to, not including, 3."],
  ["Collections", "What is len({1, 2, 2, 3})?", ["4", "3", "2", "1"], 1, "Sets drop duplicates."],
  ["Collections", "d = {'a': 1}. What is d.get('b')?", ["KeyError", "0", "None", "False"], 2, "get returns None for a missing key."],
  ["Collections", "What is [x*x for x in range(4) if x % 2]?", ["[1, 9]", "[0, 4]", "[1, 4, 9]", "[0, 1, 4, 9]"], 0, "Only odd x (1 and 3) pass."],
  ["Collections", "What does dict unpacking `{**a, **b}` do when keys overlap?", ["Raises an error", "Keeps a's value", "Keeps b's value", "Drops the key"], 2, "Later values override earlier ones in dict unpacking."],

  ["Functions", "What does a function without return give back?", ["0", "None", "False", "An error"], 1, "The implicit return value is None."],
  ["Functions", "Inside def f(*args), what type is args?", ["list", "tuple", "dict", "set"], 1, "Positional extras form a tuple."],
  ["Functions", "def f(x, a=[]): a.append(x); return a. After f(1), what is f(2)?", ["[2]", "[1, 2]", "[1]", "Error"], 1, "The default list is shared between calls."],
  ["Functions", "What is list(map(lambda x: x+1, [1,2]))?", ["[1, 2]", "[2, 3]", "[3]", "(2, 3)"], 1, "map applies the function to each item."],
  ["Functions", "What does `**kwargs` collect in a function signature?", ["Extra positional args", "Extra keyword args as a dict", "Only default values", "A tuple of keys"], 1, "**kwargs packs unknown keyword arguments into a dict."],

  ["OOP", "What is self?", ["A keyword for the class", "The current instance", "The parent class", "A module"], 1, "self is a naming convention for the instance."],
  ["OOP", "Which method initialises a new object?", ["__new__ only", "__start__", "__init__", "__str__"], 2, "__init__ sets the initial state."],
  ["OOP", "class B(A) means:", ["A inherits B", "B inherits A", "B contains an A object", "B is a copy of A"], 1, "The parent goes in parentheses."],
  ["OOP", "What does @dataclass mainly help with?", ["Faster loops", "Automatic boilerplate methods", "Compiling to C", "Disabling type hints"], 1, "dataclass generates methods like __init__ and __repr__."],

  ["Errors and files", "Which block always runs?", ["else", "except", "finally", "try only if no error"], 2, "finally runs with or without errors."],
  ["Errors and files", "What does int('abc') raise?", ["TypeError", "ValueError", "NameError", "KeyError"], 1, "The type is right but the value is invalid."],
  ["Errors and files", "Which file mode appends?", ["'r'", "'w'", "'a'", "'x'"], 2, "'a' writes at the end of the file."],
  ["Errors and files", "Why use `with open(path) as f:`?", ["It makes files immutable", "It closes the file automatically", "It speeds up Python", "It disables errors"], 1, "A context manager ensures cleanup even on errors."],
  ["Errors and files", "Which module is preferred for path handling in modern Python?", ["os.path only", "pathlib", "sys", "io"], 1, "pathlib provides an object-oriented, cross-platform path API."],

  ["Type hints & pattern matching", "What does `def greet(name: str) -> str:` do at runtime by default?", ["Enforces types", "Stores annotations as metadata", "Compiles to static code", "Raises TypeError on mismatch"], 1, "Python keeps annotations as metadata; runtime enforcement needs extra tooling."],
  ["Type hints & pattern matching", "Which syntax expresses a union type in modern Python?", ["int or str", "UnionOnly[int,str]", "int | str", "int + str"], 2, "Python 3.10+ supports PEP 604 union syntax with |."],
  ["Type hints & pattern matching", "What does structural pattern matching use?", ["switch/case only for numbers", "match/case with patterns", "try/match blocks", "select/case"], 1, "match/case (Python 3.10+) matches values against structural patterns."],
  ["Type hints & pattern matching", "In `case [x, y]:`, what matches?", ["Any iterable", "A sequence with exactly two items", "A dict with two keys", "Only a tuple"], 1, "The sequence pattern matches sequences with the same structure and length."],
  ["Type hints & pattern matching", "Which Python 3.12+ statement defines a type alias?", ["alias Number = int", "type Number = int", "typedef Number = int", "let Number = int"], 1, "PEP 695 introduced the `type` statement for type aliases."],

  ["Modules & modern tooling", "Which file is the standard place for Python project metadata and dependencies?", ["setup.txt", "pyproject.toml", "requirements.bin", "package.py"], 1, "pyproject.toml is the modern standard for Python project configuration."],
  ["Modules & modern tooling", "What does `python -m venv .venv` do?", ["Installs Python globally", "Creates an isolated virtual environment", "Builds a wheel", "Runs tests"], 1, "venv creates a project-local environment for dependencies."],
  ["Modules & modern tooling", "Which tool is widely used for fast linting and formatting in the Python ecosystem (as of 2026)?", ["Ruff", "Make only", "pip alone", "Jupyter"], 0, "Ruff is a popular fast linter/formatter used in many modern Python projects."],
  ["Modules & modern tooling", "What is `uv` commonly used for in modern Python workflows?", ["Browser rendering", "Fast package and project management", "GPU training only", "Replacing Python syntax"], 1, "uv is a fast tool for Python package, environment, and project management."],
  ["Modules & modern tooling", "What does `__init__.py` indicate in classic package layout?", ["A virtual environment", "A directory is a Python package", "A test failure", "A compiled extension"], 1, "It marks a package directory and can run package initialization code."],

  ["Iterators & generators", "What does a function containing `yield` produce when called?", ["A list", "A generator iterator", "A dict", "An immediate result only"], 1, "Calling a generator function returns a generator iterator."],
  ["Iterators & generators", "What happens when `next()` is called on an exhausted iterator with no default?", ["Returns None", "Returns False", "Raises StopIteration", "Restarts automatically"], 2, "StopIteration signals that there are no more items."],
  ["Iterators & generators", "Which is most memory-efficient for a very large sequence?", ["A full list in memory", "A generator expression", "Duplicating the list", "Sorting twice"], 1, "Generators produce items lazily instead of storing them all."],
  ["Iterators & generators", "What does `iter(obj)` return?", ["A copy of obj", "An iterator for obj", "The length of obj", "A reversed list"], 1, "iter() asks an object for its iterator."],

  ["Data & standard library", "What does `json.loads()` do?", ["Writes JSON to a file", "Parses a JSON string into Python objects", "Validates Python syntax", "Downloads JSON"], 1, "loads() parses JSON text (string) into Python data structures."],
  ["Data & standard library", "Which module reads TOML in the Python standard library (3.11+)?", ["tomllib", "json", "pickle", "csv"], 0, "tomllib is the stdlib TOML parser available from Python 3.11 onward."],
  ["Data & standard library", "Which call creates a timezone-aware UTC datetime?", ["datetime.utcnow()", "datetime.now(timezone.utc)", "datetime.utc()", "time.utc()"], 1, "datetime.now(timezone.utc) returns an aware UTC datetime."],
  ["Data & standard library", "What is a good use case for `@dataclass`?", ["Network sockets", "Simple data-holding classes", "Replacing all functions", "Memory-mapped files"], 1, "Dataclasses are ideal for classes that primarily store structured data."],
];

export const QUESTIONS: QuestionData[] = RAW.map(
  ([topic, text, options, answer, why], id) => ({ id, topic, text, options, answer, why }),
);

export function shuffle<T>(list: readonly T[]): T[] {
  const items = [...list];
  for (let i = items.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    const temp = items[i] as T;
    items[i] = items[j] as T;
    items[j] = temp;
  }
  return items;
}
