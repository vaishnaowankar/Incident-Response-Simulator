# Architecture

A static single-page app. Everything runs in the browser.

```text
content (data) ──► domain (rules) ──► features (screens) ──► DOM
                        ▲                    │
                        └── app/useStore ◄───┘ ──► storage (localStorage)
```

## Layers

| Folder | Responsibility | May import |
| --- | --- | --- |
| `domain/` | Types, rubric, scoring, session reducer, report. Pure functions. | nothing outside `domain/` |
| `content/` | Scenario packs as typed data, and the registry. | `domain/` |
| `storage/` | Load, validate and save state. | `content/`, `domain/` |
| `app/` | Routing, state hook, page selection. | all |
| `features/` | One folder per screen. | `app/`, `components/`, `content/`, `domain/` |
| `components/` | Reusable UI with no scenario knowledge. | `app/routes` |

## State

One object: `{ facilitator, sessions: { [packId]: Session } }`. Session changes go through
`sessionReducer` in `domain/session.ts`, which enforces the rules:

- a decision needs a rationale;
- a committed decision is locked until reopened;
- a reopened decision is permanently marked as revised.

Saved data is validated on load. A session that refers to a missing pack, stage or option is
discarded.

## Routing

Hash routes (`#/`, `#/pack/:id`, `#/run/:id`, `#/report/:id`, `#/rubric`) so any static host works.

## Common changes

| To change | Edit |
| --- | --- |
| Colours, spacing, fonts | `src/styles/tokens.css` |
| Rubric wording, weights, target | `src/domain/rubric.ts` |
| Add a scenario | a new file in `src/content/packs/<category>/` |
| Add a category | `Category` in `domain/types.ts`, `CATEGORIES` in `content/index.ts`, a new folder |
| Add a screen | `app/routes.ts`, `app/App.tsx`, `features/<name>/` |

If you later need shared team sessions, `storage/store.ts` and `app/useStore.ts` are the only
places that know where state lives.

## Limits

- Scenario content, including answer keys, ships to the browser. Treat this as a learning tool,
  not an examination.
- Facilitator mode is a view toggle, not access control.
- State is per browser. It does not sync between devices.
