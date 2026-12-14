# Market Blueprints — Website

Professional trading education platform. **Learn. Plan. Execute.**

## Tech stack

- React 19 + TypeScript (Vite)
- Tailwind CSS v4 (theme configured via `@theme` in `src/index.css`)
- Fonts: Inter (body) and Space Grotesk (headings) via Google Fonts

## Getting started

```bash
npm install
npm run dev
```

## Design system

All brand tokens live in `src/index.css`:

| Token | Value | Usage |
| --- | --- | --- |
| `navy` | `#05071F` | Page background |
| `surface` | `#0B1028` | Cards, panels |
| `accent` | `#12CFE8` | Primary interactive color (cyan) |
| `gold` | `#D4A72C` | Sparing premium accent |
| `foreground` | `#F5F7FA` | Primary text |
| `muted` | `#A7B0C0` | Secondary text |
| `line` | `rgba(255,255,255,0.08)` | Borders |

Reusable components are in `src/components/`. The current root route renders a
temporary design-system preview (`src/pages/StyleGuide.tsx`) — remove it once
real pages exist.

## Logo

Place the finalized logo at `public/assets/market-blueprints-logo.png`.
The `Logo` component picks it up automatically and falls back to a typographic
wordmark until the file exists.

## Roadmap

Public site: Home, Courses, YouTube / Free Education, About, FAQ, Contact, Login.
Student portal (later): Dashboard, My Courses, Lessons, Progress, Resources, Profile.
