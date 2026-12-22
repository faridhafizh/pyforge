# PyForge

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
![React](https://img.shields.io/badge/React-18-61dafb?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178c6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-6-646cff?logo=vite&logoColor=white)

An interactive Python certification study platform built with React and TypeScript.
PyForge combines structured study notes, topic quizzes, a timed mock exam, and an
in-browser coding playground powered by Pyodide.

Study material is refreshed for **December 2026** and covers core Python alongside
modern topics including type hints, structural pattern matching, virtual
environments, `uv`/Ruff tooling, generators, `pathlib`, JSON, dataclasses, and
timezone-aware `datetime`.

## Highlights

- **Study notes** organized by topic with concise, certification-focused coverage
- **Practice quizzes** with instant feedback and shuffled question order
- **Timed mock exam** simulating the real certification test experience
- **Coding playground** that executes Python directly in the browser through
  Pyodide running in a Web Worker, with the ability to stop runaway loops
- **Progress dashboard** tracking accuracy, current/best streak, completed
  answers, and best mock-exam score, persisted locally
- **Code editor** with line numbers, Python syntax highlighting, and autosaved
  drafts between sessions
- **Polished interface** featuring a glassmorphism design with Python blue and
  yellow branding, a light/dark theme toggle that follows system preference by
  default, page-transition animations, and micro-interactions
- **Responsive layout** that adapts to mobile screens

## Tech Stack

| Layer      | Technology                                        |
| ---------- | ------------------------------------------------- |
| UI         | React 18, Framer Motion                           |
| Language   | TypeScript (strict mode)                          |
| Build tool | Vite 6                                            |
| Runtime    | Python via Pyodide 0.27.2 in a Web Worker         |
| Storage    | Browser `localStorage` (theme and user progress)  |
| Package mgr| pnpm                                              |

## Getting Started

### Prerequisites

- Node.js 18 or newer
- pnpm (the repository includes `pnpm-lock.yaml`)

### Installation

```bash
pnpm install
```

### Development

```bash
pnpm dev
```

Then open http://localhost:5173.

> An internet connection is required for the coding playground, which downloads
> the Pyodide runtime from the jsDelivr CDN.

### Production build

```bash
pnpm build     # type-check, then build with Vite
pnpm preview   # serve the production build locally
```

### Available scripts

| Script           | Description                                          |
| ---------------- | ---------------------------------------------------- |
| `pnpm dev`       | Start the Vite development server                    |
| `pnpm build`     | Run the strict TypeScript check and production build |
| `pnpm preview`   | Preview the production build locally                 |
| `pnpm typecheck` | Run `tsc --noEmit` only                              |

Unit tests are not configured yet.

## Project Structure

```text
pyforge/
├── public/                     Static assets mirrored as-is (index.html copy, 404 page)
├── src/
│   ├── app/
│   │   ├── App.tsx             Root component and tab navigation
│   │   └── main.tsx            Vite entry point
│   ├── features/
│   │   ├── study/              Study notes tab
│   │   ├── practice/           Practice quiz tab
│   │   ├── exam/               Timed mock exam tab
│   │   ├── coding/             Coding playground tab and code editor
│   │   ├── question/           Shared question UI used by practice and exam
│   │   ├── progress/           Progress context and dashboard
│   │   ├── topics.ts           Study material data
│   │   ├── questions.ts        Quiz question data and shuffle helper
│   │   └── challenges.ts       Coding challenge data
│   ├── lib/
│   │   └── pythonRunner.ts     Pyodide Web Worker client
│   └── shared/
│       ├── theme/              Theme context (system preference + persistence)
│       ├── ThemeToggle.tsx     Theme switch button
│       ├── SplashScreen.tsx    Initial loading screen
│       ├── motion.ts           Shared animation variants
│       ├── storage.ts          Safe localStorage helpers
│       └── styles.css          Glassmorphism styles, themes, and animations
├── index.html                  Vite HTML entry (references /src/app/main.tsx)
├── vite.config.js              Vite + React plugin configuration
└── tsconfig.json               Strict TypeScript configuration
```

## Notes and Limitations

- Progress and theme preferences are stored in the browser's `localStorage`; they
  are not synced across devices or browsers.
- The coding playground depends on a CDN-hosted Pyodide runtime. If the runtime
  cannot be downloaded, only the coding tab is affected.
- All user-supplied progress data can be cleared by clearing site data.

## License

Released under the [MIT License](LICENSE).
