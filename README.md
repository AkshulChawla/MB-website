# Market Blueprints — Website

Professional trading education platform. **Learn. Plan. Execute.**

## Tech stack

- React 19 + TypeScript (Vite)
- Tailwind CSS v4 (theme configured via `@theme` in `src/index.css`)
- Fonts: Inter (body) and Plus Jakarta Sans (headings) via Google Fonts

## Getting started

```bash
npm install
npm run dev
```

## Design system

All brand tokens live in `src/index.css`:

| Token | Value | Usage |
| --- | --- | --- |
| `navy` | `#080808` | Page background |
| `ink` | `#111111` | Alternate sections, footer |
| `surface` | `#171717` | Cards, panels |
| `surface-raised` | `#202020` | Elevated fills |
| `accent` | `#FFD700` | Primary gold — buttons, key highlights |
| `gold` | `#F5A623` | Secondary gold — eyebrows, warmer emphasis |
| `foreground` | `#FFFFFF` | Primary text |
| `muted` | `#B8B8B8` | Secondary text |
| `faint` | `#858585` | Muted text |
| `line` | `rgba(255, 215, 0, 0.16)` | Borders |

Reusable components are in `src/components/`. The homepage is `src/pages/Home.tsx`.
`src/pages/StyleGuide.tsx` is an internal token preview and is not routed.

## Logo

The monogram lives at `public/assets/market-blueprints-mark.jpg`.
The `Logo` component renders it at its original aspect ratio and sets the
wordmark in type beside it.

## Roadmap

Public site: Home, Courses, YouTube / Free Education, About, FAQ, Contact, Login.
Student portal (later): Dashboard, My Courses, Lessons, Progress, Resources, Profile.
