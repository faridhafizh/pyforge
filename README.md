<div align="center">

# PyForge

**An interactive study platform for Python certification, right in your browser.**

Study notes · Topic quizzes · Timed mock exam · Live Python playground

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
![React](https://img.shields.io/badge/React-18-61dafb?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178c6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-6-646cff?logo=vite&logoColor=white)
![Pyodide](https://img.shields.io/badge/Pyodide-0.27.2-3776ab?logo=python&logoColor=white)

[Features](#features) · [Quick Start](#quick-start) · [Architecture](#architecture) · [Project Structure](#project-structure) · [Contributing](#contributing)

</div>

---

## Overview

PyForge brings certification preparation into a single web app. Built with React and TypeScript, it combines structured study notes, practice quizzes, a timed mock exam, and a coding playground that runs Python in the browser through [Pyodide](https://pyodide.org/). No local Python installation is required.

The study material was refreshed in **December 2026**. It covers core Python as well as:

- **Language features:** type hints, structural pattern matching, generators, and dataclasses
- **Standard library:** `pathlib`, JSON, and timezone-aware `datetime`
- **Tooling:** virtual environments, `uv`, and Ruff

## Features

### Learn and practice

| Feature | Description |
| --- | --- |
| **Study notes** | Concise, certification-focused material organized by topic |
| **Practice quizzes** | Instant feedback with shuffled question order |
| **Mock exam** | A timed session that simulates certification test conditions |
| **Progress dashboard** | Accuracy, current and best streaks, completed answers, and best mock exam score |

### Write and run code

- **In-browser execution:** Python runs through Pyodide inside a Web Worker.
- **Runaway loop control:** long-running or infinite loops can be stopped.
- **Code editor:** line numbers, Python syntax highlighting, and drafts that autosave between sessions.

### Interface

- Glassmorphism design with Python blue and yellow branding
- Light and dark themes that follow the system preference by default
- Page transitions and micro-interactions
- Responsive layout for mobile screens

## Tech Stack

| Layer | Technology |
| --- | --- |
| UI | React 18, Framer Motion |
| Language | TypeScript (strict mode) |
| Build tool | Vite 6 |
| Python runtime | Pyodide 0.27.2 in a Web Worker |
| Persistence | Browser `localStorage` |
| Package manager | pnpm |

## Quick Start

### Prerequisites

- [Node.js](https://nodejs.org/) 18, 20, or 22 and newer
- [pnpm](https://pnpm.io/)
- An internet connection (the coding playground downloads Pyodide from the jsDelivr CDN)

### Run locally

From the project root:

```bash
pnpm install
pnpm dev
```

Then open <http://localhost:5173>.

### Build for production

```bash
pnpm build     # Type-check, then build with Vite
pnpm preview   # Serve the production build locally
```

### Available scripts

| Command | Description |
| --- | --- |
| `pnpm dev` | Start the Vite development server |
| `pnpm build` | Run the strict TypeScript check and create a production build |
| `pnpm preview` | Preview the production build locally |
| `pnpm typecheck` | Run `tsc --noEmit` only |

## Architecture

```mermaid
flowchart LR
    subgraph Browser
        UI[React UI]
        Client[pythonRunner.ts]
        Worker[Web Worker + Pyodide]
        Storage[(localStorage)]
    end
    CDN[jsDelivr CDN]

    UI -->|Run code| Client
    Client <-->|Code and results| Worker
    UI <-->|Theme and progress| Storage
    CDN -->|Pyodide runtime| Worker
```

Running Python in a Web Worker keeps execution off the main UI thread. The code is organized by feature, with shared concerns such as theming and storage kept separate.

## Project Structure

```text
pyforge/
├── public/                  # Static assets served as-is (index.html copy, 404 page)
├── src/
│   ├── app/
│   │   ├── App.tsx          # Root component and tab navigation
│   │   └── main.tsx         # Vite entry point
│   ├── features/
│   │   ├── study/           # Study notes tab
│   │   ├── practice/        # Practice quiz tab
│   │   ├── exam/            # Timed mock exam tab
│   │   ├── coding/          # Coding playground and code editor
│   │   ├── question/        # Question UI shared by practice and exam
│   │   ├── progress/        # Progress context and dashboard
│   │   ├── topics.ts        # Study material data
│   │   ├── questions.ts     # Quiz question data and shuffle helper
│   │   └── challenges.ts    # Coding challenge data
│   ├── lib/
│   │   └── pythonRunner.ts  # Pyodide Web Worker client
│   └── shared/
│       ├── theme/           # Theme context (system preference + persistence)
│       ├── ThemeToggle.tsx  # Theme switch button
│       ├── SplashScreen.tsx # Initial loading screen
│       ├── motion.ts        # Shared animation variants
│       ├── storage.ts       # Safe localStorage helpers
│       └── styles.css       # Glassmorphism styles, themes, and animations
├── index.html               # Vite HTML entry (references /src/app/main.tsx)
├── vite.config.js           # Vite and React plugin configuration
└── tsconfig.json            # Strict TypeScript configuration
```

## Customizing Content

Study content lives apart from the UI components, so you can extend it by editing these files in `src/features/`:

| To add or edit | File |
| --- | --- |
| Study notes | `topics.ts` |
| Quiz questions | `questions.ts` |
| Coding challenges | `challenges.ts` |

## Data and Limitations

- **Local storage only:** progress and theme preferences are not synced across devices or browsers.
- **Resetting data:** clear the site data in your browser to remove saved progress.
- **CDN dependency:** if Pyodide cannot be downloaded, only the coding tab is affected.
- **Testing:** unit tests are not configured yet.

## Contributing

Contributions are welcome.

1. Fork the repository and create a feature branch.
2. Make your changes, following the existing feature-based structure.
3. Run `pnpm build` to confirm that type-checking and the build pass.
4. Open a pull request that describes what changed and why.

## License

Released under the [MIT License](LICENSE).
