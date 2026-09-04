# COM Dashboard

Multipurpose React admin & dashboard template — **Sales & Operations suite**.

## Tech

React 19 · Vite 6 · TypeScript (strict) · Tailwind CSS v4 · Radix UI · react-i18next (EN/ZH) · React Router v7 · Recharts · dnd-kit · React Hook Form + Zod

## Quick start

```bash
pnpm install
pnpm dev
```

## Scripts

| Command | Description |
|---|---|
| `pnpm dev` | Vite dev server |
| `pnpm build` | Type-check + production build |
| `pnpm preview` | Preview build |
| `pnpm test` | Run Vitest |
| `pnpm lint` | ESLint |
| `pnpm typecheck` | TypeScript check |
| `pnpm format` | Prettier |

## Structure

See `src/features/*` — each feature owns its `components/`, `hooks/`, `store/`, `types.ts`, `index.ts`. The shared design system lives in `src/components/ui`.

## Theming

Accent palettes + light/dark via `ThemeContext`; locale via `LocaleContext`. Design tokens in `src/styles/globals.css` (`@theme`).

> Frontend template only — no backend included. Demo data is mocked and resettable via the topbar.
