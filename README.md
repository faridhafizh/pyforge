# PyForge

A React + TypeScript study app for Python certification practice: study notes,
topic quizzes, a timed mock exam, and a coding playground that runs Python in
the browser through Pyodide.

Content is refreshed for December 2026, covering core Python plus modern topics
such as type hints, pattern matching, virtual environments, uv/Ruff tooling,
generators, pathlib, JSON, dataclasses, and timezone-aware datetime.

## Features

- Glassmorphism UI with Python blue + yellow branding
- Light/dark theme toggle with system-preference detection and persistence
- Progress dashboard: accuracy, current/best streak, completed answers, best mock-exam score
- Top pill navigation with page-transition animations and hover micro-interactions
- Enhanced code editor with line numbers, Python syntax highlighting and autosaved drafts
- Responsive layout for mobile screens

## Run locally

    pnpm install
    pnpm dev

Open http://localhost:5173. Node.js 18+ is required. The coding playground
downloads Pyodide from a CDN, so an internet connection is needed for that tab.

## Quality gates

    pnpm typecheck
    pnpm build

`pnpm build` runs the strict TypeScript check before the Vite production build.
Unit tests are not configured yet.

## Project structure

    src/
      app/                    Vite entrypoint and root App component
      features/
        study/                Study notes tab
        practice/             Practice quiz tab
        exam/                 Timed mock exam tab
        coding/               Coding playground tab + code editor
        question/             Shared question UI used by practice and exam
        progress/             Progress context and dashboard
        topics.ts             Study material data
        questions.ts          Quiz question data and shuffle helper
        challenges.ts         Coding challenge data
      shared/
        styles.css            Glassmorphism styles, themes, animations
        storage.ts            Safe localStorage helpers
        ThemeToggle.tsx       Theme switch button
        theme/                Theme context (system preference + persistence)
      lib/
        pythonRunner.ts       Pyodide Web Worker client
    public/                   Static assets (index.html copy, 404 page)
    index.html                Vite HTML entry (references /src/app/main.tsx)
    tsconfig.json             Strict TypeScript configuration
    vite.config.js            Vite + React plugin config
