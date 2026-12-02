# 4Wheels

**Four wheels. Endless possibilities.**

4Wheels is a local-first Windows desktop app for casually discovering something interesting to learn, research, experiment with, or build. Spin four independently lockable wheels to combine a technical topic, application domain, activity, and duration. The interface stays light and simple; a curated taxonomy and compatibility-aware generator do the work behind the scenes.

## What it does

- Spin all unlocked wheels or spin a single wheel.
- Lock selections you want to keep.
- Generate category-aware, duration-specific explorations with prerequisites, available tools, steps, and expected outcomes.
- Use the built-in countdown with start, pause, resume, reset, and a gentle time-up notice.
- Mark explorations complete separately from the timer; completion dates and combination history persist in SQLite.
- View recent discoveries and optionally save ideas for later.
- Configure difficulty, duplicate prevention, and local history from Settings.
- Keep generated combinations and saved items on your device. No external AI API is required.

## Requirements

- Node.js and npm
- Rust stable and Cargo
- Windows WebView2 Runtime for the desktop app

## Run locally

```powershell
npm install
npm run tauri dev
```

## Test and build

```powershell
npm test
npm run build
npm run tauri build
```

The Windows installer bundles are written to:

```text
src-tauri/target/release/bundle/
```

## Technology

- Tauri 2 and Rust
- React, Vite, and TypeScript
- Tailwind CSS
- SQLite through the Tauri SQL plugin
- Framer Motion and Lucide icons

The topic taxonomies are maintained in `src/data/taxonomies.ts`; mission generation and compatibility logic live in `src/engine/missionGenerator.ts`.
