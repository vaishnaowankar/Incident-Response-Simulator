# IR Tabletop

A browser-based simulator for practising incident response decisions. Every person, organisation
and event in it is fictional, and **the app never performs a technical action**.

## What it does

- **12 scenario packs**: four each for compromised account, lost laptop and suspicious endpoint alert.
- **Staged play**: read an inject, choose an action, record why, then compare trade-offs.
- **Open rubric**: containment, evidence preservation, communication and recovery, 0 to 3 points each.
- **Facilitator mode**: discussion prompts, answer key, timer, observations and reopening decisions.
- **After-action report**: scores, decision log, improvement actions, Markdown export and print.
- **Sample exercise** and **reset** (one exercise or everything).

Answers are saved in the browser's `localStorage`. There is no backend, account or analytics.

## Quick start

Requires Node.js 22.12 or newer.

```bash
npm install
npm run dev        # http://localhost:5173
```

| Command | Purpose |
| --- | --- |
| `npm run dev` | Development server |
| `npm run lint` | ESLint |
| `npm test` | Unit and content tests |
| `npm run build` | Type check and production build into `dist/` |
| `npm run preview` | Serve the production build |

## Project layout

```text
src/
  app/          App shell, routing, state hook
  components/   Shared UI pieces
  content/      Scenario packs and the sample exercise (data only)
  domain/       Types, rubric, scoring, session rules, report (no React)
  features/     One folder per screen
  storage/      localStorage persistence
  styles/       Design tokens and stylesheets
tests/          Vitest suites
docs/           Guides
```

## Documentation

- [Architecture](docs/ARCHITECTURE.md): how the pieces fit and where to change things
- [Authoring scenarios](docs/AUTHORING_SCENARIOS.md): add or edit a pack
- [Scoring](docs/SCORING.md): how results are calculated
- [Facilitator guide](docs/FACILITATOR_GUIDE.md): run a group session
- [Sample exercise](docs/SAMPLE_EXERCISE.md): a guided walkthrough
- [Deployment](docs/DEPLOYMENT.md): publish on Vercel

## Stack

React, TypeScript and Vite, with plain CSS. React and React DOM are the only runtime dependencies.

## Disclaimer

Scenarios are training material, not legal or regulatory advice. Check notification duties and
forensic procedure against your own organisation's policies.
