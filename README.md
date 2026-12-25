# JSON Formatter & Validator

[![Deploy](https://github.com/tfevan/json-formatter/actions/workflows/deploy.yml/badge.svg)](https://github.com/tfevan/json-formatter/actions/workflows/deploy.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

A fast, private JSON formatter, minifier and validator that runs entirely in your browser.
Built with **Vue 3**, **TypeScript** and **Tailwind CSS**, with no UI component libraries.

**Live demo:** https://json.talhaf.com

![JSON Formatter screenshot](docs/screenshot.png)

## Features

- **Format and minify** with 2 spaces, 4 spaces or tab indentation
- **Live validation** with the exact line and column of the first error, highlighted in the editor
- **Sort keys** alphabetically at every level
- **Copy, download and reuse** the result as new input
- **Upload or drag and drop** `.json` files (up to 10 MB)
- **Dark and light themes**, following the system preference and remembered between visits
- **Keyboard friendly**: `Ctrl+Enter` / `Cmd+Enter` formats, with accessible labels and live status updates
- **Private by design**: your JSON never leaves the browser
- **Syntax highlighting** for keys, strings, numbers and keywords, in both light and dark themes

## Tech stack

| Area      | Choice                                    |
| --------- | ----------------------------------------- |
| Framework | Vue 3 (Composition API, `<script setup>`) |
| Language  | TypeScript (strict)                       |
| Styling   | Tailwind CSS v4                           |
| Build     | Vite                                      |
| Quality   | ESLint, Prettier, vue-tsc                 |
| Testing   | Vitest, Vue Test Utils, jsdom             |
| CI/CD     | GitHub Actions, GitHub Pages              |

## Getting started

Requires Node.js 20 or newer.

```bash
git clone https://github.com/tfevan/json-formatter.git
cd json-formatter
npm install
npm run dev
```

## Scripts

| Command              | Description                         |
| -------------------- | ----------------------------------- |
| `npm run dev`        | Start the development server        |
| `npm run build`      | Type-check and build for production |
| `npm run preview`    | Preview the production build        |
| `npm run lint`       | Lint with ESLint                    |
| `npm run format`     | Format with Prettier                |
| `npm run type-check` | Run `vue-tsc`                       |
| `npm test`           | Run the unit and component tests    |
| `npm run coverage`   | Run tests with a coverage report    |

## Project structure

```
src/
├── components/
│   ├── common/      # Reusable UI primitives (BaseButton, IconButton)
│   ├── editor/      # Editor, toolbar, panes and status bar
│   └── layout/      # Header and footer
├── composables/     # State and behaviour (useJsonFormatter, useClipboard, useFileDrop, useDarkMode)
├── types/           # Shared TypeScript types
└── utils/           # Pure functions: JSON scanner, formatter, text and file helpers
```

## Design notes

- **Own JSON scanner.** `JSON.parse` error messages differ between browsers and often lack a position. A small
  recursive-descent scanner reports consistent messages with line and column everywhere.
- **Lossless formatting.** Formatting and minifying re-indent the original text instead of parsing and
  re-serialising it, so large numbers such as `12345678901234567890` are preserved exactly. Enabling
  **Sort keys** goes through `JSON.parse`, which can round integers beyond `Number.MAX_SAFE_INTEGER`.
- **Safe key sorting.** Keys are rebuilt with `Object.fromEntries`, so a `"__proto__"` key stays plain data.
- **Separation of concerns.** Pure logic lives in `utils/`, state in composables, and components stay thin.

## Deployment

Every push to `main` runs formatting, lint, type-check and tests, builds the app and deploys it to GitHub Pages
through GitHub Actions. Pull requests run the same checks without deploying.

## License

Released under the [MIT License](LICENSE) by [Talha Faisal](https://talhaf.com).
