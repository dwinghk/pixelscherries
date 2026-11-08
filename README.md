# COM Dashboard

A multipurpose React admin and dashboard template for sales and operations teams.

The project is a **frontend-only demo**: it ships with typed mock data, local state, an installable PWA shell, five accent palettes, light/dark themes, two layouts, English/Chinese UI resources and LTR/RTL support. There is no backend, database or API layer.

## Contents

- [Features](#features)
- [Routes](#routes)
- [Tech stack](#tech-stack)
- [Stack decision](#stack-decision)
- [Requirements](#requirements)
- [Setup](#setup)
- [Ports and URLs](#ports-and-urls)
- [Scripts](#scripts)
- [Component library](#component-library)
- [Customization](#customization)
- [Configuration](#configuration)
- [Project structure](#project-structure)
- [Data, state and persistence](#data-state-and-persistence)
- [Internationalization and RTL](#internationalization-and-rtl)
- [Responsive design and accessibility](#responsive-design-and-accessibility)
- [Development guidelines](#development-guidelines)
- [Testing and quality](#testing-and-quality)
- [Documentation](#documentation)
- [Demo boundaries](#demo-boundaries)

## Features

### Product modules

| Module          | Route                   | Highlights                                                                                                                                                                             |
| --------------- | ----------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Analytics       | `/dashboards/analytics` | KPI cards, traffic area chart, sessions bar chart, device donut, responsive chart cards.                                                                                               |
| Projects        | `/dashboards/projects`  | Project KPIs, project analysis chart, recent transactions, project summary table with progress and status.                                                                             |
| Sales           | `/dashboards/sales`     | Sparkline KPIs, revenue versus target by month/quarter/year, quota ring, pipeline, leaderboard, recent deals, needs-attention list, activity feed and CSV export.                      |
| CRM             | `/apps/crm`             | Contact table with search and status filtering, add-contact dialog with React Hook Form + Zod validation, and a Deals table.                                                           |
| Issues / Kanban | `/apps/kanban`          | Drag-and-drop board with live cross-column preview, add/edit issue dialogs, rich-text description, attachments and activity tabs. Also available at `/ui/components/issues`.           |
| Calendar        | `/apps/calendar`        | Month, week, day and list views; event search; add-event dialog with all-day, category, start/end time, repeat, location, description and attendee fields. Defaults to List on phones. |
| Chat            | `/apps/chat`            | Conversation list, thread view, tags, suggested-response card, message composer and a details pane on wide screens. Mobile switches between list and thread.                           |
| Edit Profile    | `/apps/edit-profile`    | Profile card, personal/company form fields and a projects table.                                                                                                                       |
| About           | `/apps/about`           | Hero, story, services and a validated contact form.                                                                                                                                    |
| UI Components   | `/ui/components`        | Living design-system gallery: Colors, Typography and component demos. Individual demos live under `/ui/components/:id`.                                                                |
| Login           | `/auth/login`           | Split-panel login UI, React Hook Form + Zod validation, remember-me control and social buttons.                                                                                        |
| Coming Soon     | `/auth/coming-soon`     | Countdown timer and newsletter form with validation.                                                                                                                                   |
| Errors          | `/errors/:code` and `*` | Shared 404/401/500 error page; the catch-all route renders 404.                                                                                                                        |

### App shell and platform

- **Two layouts** — vertical sidebar or horizontal top navigation.
- **Responsive navigation** — mobile drawer, collapsible sidebar, horizontal “More” menu.
- **Theme controls** — light/dark mode and five accents: sunset, ocean, violet, forest and candy.
- **Layout preferences** — sidebar collapsed state, full/boxed content width.
- **Localization** — English and Chinese resources; language and direction are selected independently.
- **RTL** — persisted text direction, Radix `DirectionProvider`, logical Tailwind utilities, direction-aware chevrons/charts.
- **User menu** — profile header, presence status and sign-out demo action.
- **Topbar actions** — search entry, preferences, theme, notifications and profile menu. A full-width search row is available on mobile.
- **PWA** — installable manifest, generated service worker, offline caching and auto-update via `vite-plugin-pwa`.
- **Design system** — semantic colors, two-tier typography, shared UI components, showcase pages and written standards.
- **Responsive behavior** — mobile-first layouts, `dvh` sizing, safe-area insets, 44px topbar/sidebar touch targets and responsive table columns.
- **Quality** — strict TypeScript, ESLint, Prettier, Vitest, Testing Library and page/component smoke tests.

## Routes

Routes are defined in `src/app/routes.tsx`. Product pages are lazy-loaded.

| Path                                        | Page                                |
| ------------------------------------------- | ----------------------------------- |
| `/`                                         | Redirect to `/dashboards/analytics` |
| `/dashboards/analytics`                     | Analytics dashboard                 |
| `/dashboards/projects`                      | Projects dashboard                  |
| `/dashboards/sales`                         | Sales dashboard                     |
| `/apps/crm`                                 | CRM contacts and deals              |
| `/apps/chat`                                | Chat                                |
| `/apps/kanban`                              | Issues board                        |
| `/apps/calendar`                            | Calendar                            |
| `/apps/edit-profile`                        | Edit profile                        |
| `/apps/about`                               | About                               |
| `/ui/components`                            | Component gallery                   |
| `/ui/components/:id`                        | Component detail/showcase page      |
| `/auth/login`                               | Login (no app shell)                |
| `/auth/coming-soon`                         | Coming soon (no app shell)          |
| `/errors/404`, `/errors/401`, `/errors/500` | Error pages (no app shell)          |
| `*`                                         | 404 fallback                        |

## Tech stack

| Concern       | Choice                                                             |
| ------------- | ------------------------------------------------------------------ |
| UI            | React 19                                                           |
| Build         | Vite 6 + `@vitejs/plugin-react-swc`                                |
| Language      | TypeScript 5, strict mode                                          |
| Styling       | Tailwind CSS v4 CSS-first `@theme` tokens; no `tailwind.config.js` |
| Headless UI   | Radix UI primitives                                                |
| Routing       | React Router v7 with lazy-loaded pages                             |
| Charts        | Recharts                                                           |
| Drag and drop | dnd-kit                                                            |
| Forms         | React Hook Form + Zod                                              |
| i18n          | react-i18next                                                      |
| Dates         | date-fns                                                           |
| Icons         | lucide-react                                                       |
| Utilities     | clsx, tailwind-merge, class-variance-authority                     |
| PWA           | vite-plugin-pwa / Workbox                                          |
| Testing       | Vitest, jsdom, Testing Library                                     |
| Fonts         | Plus Jakarta Sans + Noto Sans SC via Fontsource                    |

## Stack decision

The template is intentionally a **static, installable PWA SPA**.

- The current product is an admin/dashboard template, not a server-rendered or SEO-focused site.
- The current requirements do not include SSR, streaming, server functions, API routes, auth middleware or a database.
- Vite + React Router is, therefore, the current and lowest-risk choice.
- TanStack Start was evaluated as a future path, but it is not a like-for-like swap. Current Start depends on Vite 8, a server build/runtime and a different routing model.
- If those server-side requirements become real, re-evaluate TanStack Start; otherwise keep the current SPA and optionally use TanStack Router only for type-safe routing in a separate migration.

## Requirements

- **Node.js 20 or newer** (`package.json` engines).
- **pnpm 11.25.0** — declared through `packageManager`; enable it with Corepack if needed.
- A modern browser with `dvh` and `env(safe-area-inset-*)` support.

```bash
corepack enable
pnpm install
```

If Corepack is unavailable, install pnpm 11.25 globally or use a compatible pnpm version. The lockfile is `pnpm-lock.yaml`.

## Setup

```bash
# 1. Install
pnpm install

# 2. Start the Vite dev server
pnpm dev
# or: pnpm start

# 3. Open the default URL
open http://localhost:5173
```

No `.env` file is required. There are no API keys, backend URLs or secrets.

### Production build

```bash
pnpm build
pnpm preview
```

The production output is written to `dist/`. The PWA manifest and service worker are generated at build time and served by `pnpm preview`; the service worker is not enabled in the normal dev server.

## Ports and URLs

| Service         | Default port | URL                     | Notes                            |
| --------------- | -----------: | ----------------------- | -------------------------------- |
| Vite dev server |       `5173` | `http://localhost:5173` | `pnpm dev` or `pnpm start`       |
| Vite preview    |       `4173` | `http://localhost:4173` | `pnpm preview` after build       |
| Backend/API     |         none | —                       | Frontend-only; all data is local |

If a port is busy, Vite fails instead of silently selecting another port because `strictPort` is enabled. Port/internal settings live in `config.ts`, so you can change them there instead of using CLI flags; the same `host` and `strictPort` settings apply to both dev and preview.

### Server settings

`config.ts` is the single place for local server tooling settings:

```ts
export const appConfig = {
  host: "localhost",
  devPort: 5173,
  previewPort: 4173,
  strictPort: true,
};
```

- `host`, `devPort`, `previewPort` and `strictPort` are read by `vite.config.ts`.
- `pnpm dev` and `pnpm preview` do not need CLI flags.
- Change the values here if you need a different dev/preview port, bind address, or want non-strict port behavior.

### PWA URLs

- Dev: `http://localhost:5173` — app works, service worker registration is not enabled for normal development.
- Build/preview: `pnpm build && pnpm preview` — validates installability, manifest and offline caching.

## Scripts

| Command           | Description                                   |
| ----------------- | --------------------------------------------- |
| `pnpm dev`        | Start the Vite development server             |
| `pnpm start`      | Alias for `vite` (same as `pnpm dev`)         |
| `pnpm build`      | Type-check with `tsc -b` then build with Vite |
| `pnpm preview`    | Serve the production build                    |
| `pnpm test`       | Run the Vitest suite once                     |
| `pnpm test:watch` | Run Vitest in watch mode                      |
| `pnpm lint`       | Run ESLint                                    |
| `pnpm typecheck`  | Run TypeScript without emitting               |
| `pnpm format`     | Format the repository with Prettier           |

## Component library

Shared components live in `src/components/ui` and are exported from `src/components/ui/index.ts`. Layout components live in `src/components/layout`.

### Actions and display

- `Button` — primary, outline, ghost, subtle and danger variants; sizes and icon size.
- `IconButton` — 44px icon action with focus ring.
- `Badge` — neutral/brand/success/warning/danger/info variants, notification bubbles and dots.
- `Alert` — soft, solid and outline appearances across six tones.
- `Avatar` and `AvatarGroup` — initials, status dots and stacked groups.
- `Card`, `CardHeader`, `CardTitle`, `CardContent`.
- `EmptyState` — icon, title, description and action.
- `Skeleton` and `Spinner` — loading states.
- `KpiStatCard` — compact KPI card with optional sparkline.
- `ChartCard` — dashboard chart container.
- `Image` — rounded, object-fit and aspect-ratio presets.

### Forms

- `Input`, `Textarea`.
- `Select`, `SelectTrigger`, `SelectContent`, `SelectItem` (Radix).
- `Checkbox`, `RadioGroup`, `RadioGroupItem`, `Switch` — tones and sizes from `tone.ts`.
- `DatePicker` — popover calendar with min/max/disabled-date support.
- `FileDropzone` — drag/drop and click-to-browse file input.
- `RichTextEditor` — lightweight contenteditable editor with formatting toolbar and `.prose` output.

### Overlays and navigation

- `Dialog`, `Drawer`, `ConfirmDialog`.
- `DropdownMenu` — content, item, label and separator.
- `Tabs`, `TabsList`, `TabsTrigger`, `TabsContent`.
- `Tooltip` — provider, trigger and content.
- `Toast` and `ToastProvider` with the `useToast()` hook.
- `Breadcrumb` and `PageHeader`.
- `Sidebar` and `Topbar` — app shell navigation.

### Data and data visualisation

- `Table`, `THead`, `TBody`, `TRow`, `Th`, `Td` — scrollable table primitives.
- `DataTable` — sorting, pagination, row selection and responsive column visibility via `Column.className`.
- `Pagination` — page numbers, edges and siblings.
- `Calendar` — month grid with event chips/dots and controlled selection.
- `Progress`, `CircularProgress`, `ProgressSegments`, `ProgressSteps` — linear, ring, segmented and step variants.
- Recharts dashboard charts are feature-local in `src/features/dashboards/*/charts.tsx`.

### Utilities

- `tone.ts` — shared control tones for checkboxes, radios, switches and progress.
- `src/lib/cn.ts` — `clsx` + `tailwind-merge` class composition.
- `src/lib/csv.ts` — CSV generation/export helper.
- `src/lib/date.ts` — date formatting helpers.
- `src/lib/storage.ts` — namespaced localStorage wrapper.
- `src/lib/sleep.ts` — small async demo helper.

Most component families have a live showcase under `/ui/components`; new showcase entries must be registered in `src/features/showcase/components-list.ts` and `src/features/showcase/registry.tsx`.

## Customization

### Theme and accents

- `src/styles/globals.css` contains the Tailwind v4 `@theme`, semantic color tokens, dark mode variables and accent palettes.
- `src/contexts/ThemeContext.tsx` owns light/dark mode and the selected accent.
- Five accents are available: `sunset`, `ocean`, `violet`, `forest`, `candy`.
- Accent palettes set bright decorative colors plus accessible strong action/text colors.

To add an accent:

1. Add its name to `accents` in `src/contexts/ThemeContext.tsx`.
2. Add a `:root[data-accent="…"]` block in `src/styles/globals.css` with `--acc-1`, `--acc-1-strong`, `--acc-1-soft`, `--acc-2`, `--acc-2-strong`.
3. Add a preview swatch in `src/components/layout/Topbar.tsx` and, if desired, the Colors page.
4. Update `docs/colors.md`.

### Layout

`src/contexts/LayoutContext.tsx` persists:

- `layout: "vertical" | "horizontal"`
- `collapsed`
- `contentWidth: "full" | "boxed"`

Controls are available in the topbar Preferences menu. Layout changes are local to the browser.

### Language and direction

- Add locale resources under `src/i18n/<locale>`.
- Extend the supported locale types and resources in `src/i18n/index.ts` and `src/contexts/LocaleContext.tsx`.
- Direction is independent of language and is toggled in the topbar.
- Keep direction-aware styling logical (`ms-*`, `me-*`, `ps-*`, `pe-*`, `start-*`, `end-*`) and flip directional icons/charts where needed.

### PWA and app identity

- Manifest, Workbox caching and icons are configured in `vite.config.ts`.
- Icons live in `public/icons/`.
- Update the manifest name/short name, `index.html` title, apple title and theme/background colors together.
- PWA output is generated in `dist/`.

### Add a page

1. Create a page under `src/features/<feature>/`.
2. Add a lazy import and route in `src/app/routes.tsx`.
3. Add navigation entries in `src/components/layout/Sidebar.tsx` and, if it belongs in the horizontal header, `src/components/layout/Topbar.tsx`.
4. Add translations/resources where needed and a smoke test.

### Add a component

1. Add a file in `src/components/ui/` using existing tokens and Radix primitives where relevant.
2. Export it from `src/components/ui/index.ts`.
3. Register a demo in `src/features/showcase/components-list.ts` and `registry.tsx`.
4. Add a focused test for non-trivial behavior.
5. Follow the color and typography standards in `docs/colors.md` and `docs/typography.md`.

## Configuration

| File                     | Purpose                                                                                                    |
| ------------------------ | ---------------------------------------------------------------------------------------------------------- |
| `package.json`           | Scripts, dependencies, Node engine and pnpm version                                                        |
| `config.ts`              | Local server configuration (`host`, `devPort`, `previewPort`, `strictPort`) and shared build-time settings |
| `vite.config.ts`         | React SWC, Tailwind v4 plugin, PWA manifest/Workbox, `@ → src` alias                                       |
| `vitest.config.ts`       | jsdom environment, setup file and `@` alias                                                                |
| `src/test/setup.ts`      | jest-dom, `ResizeObserver` and `matchMedia` test mocks                                                     |
| `eslint.config.js`       | ESLint 9 flat config, TypeScript, React Hooks and React Refresh                                            |
| `tsconfig.json`          | Project references                                                                                         |
| `tsconfig.app.json`      | Strict app compile options and `@/*` path mapping                                                          |
| `tsconfig.node.json`     | Config-file TypeScript settings                                                                            |
| `.prettierrc`            | 100-char width, double quotes, semicolons, trailing commas                                                 |
| `index.html`             | Viewport with `viewport-fit=cover`, PWA meta, theme color, favicon                                         |
| `src/styles/globals.css` | Tailwind import, `@custom-variant dark`, `@theme` tokens, accent/dark variables, prose and UI utilities    |
| `src/i18n/`              | English/Chinese resources and namespaces                                                                   |
| `src/contexts/`          | Theme, layout, locale and direction providers                                                              |
| `src/lib/storage.ts`     | `com-dash:`-prefixed localStorage wrapper                                                                  |
| `pnpm-workspace.yaml`    | Build-script allowlist for SWC/esbuild                                                                     |
| `public/icons/`          | PWA and apple-touch icons                                                                                  |

### Tailwind v4

This project uses Tailwind v4's CSS-first setup. There is intentionally no `tailwind.config.js`:

- Design tokens are in `@theme` in `src/styles/globals.css`.
- Theme variants are selected with `data-accent` on `<html>`.
- Dark mode uses the `dark` class on `<html>`, enabled by `@custom-variant`.
- Prefer theme utilities and semantic tokens over arbitrary values.

## Project structure

```text
config.ts            Project tooling ports/host and other shared build-time settings
src/
  app/                 App providers, router, app shell, error boundary
  components/
    layout/            Sidebar, Topbar, PageHeader, Breadcrumbs
    ui/                Shared design-system components + tests
  contexts/            Theme, Layout, Locale and Direction providers
  features/
    about/             About page
    auth/              Login and Coming Soon
    calendar/          Calendar page and tests
    chat/              Chat page, data and tests
    crm/               CRM page, data and tests
    dashboards/
      analytics/       Analytics page, data, charts, tests
      projects/        Projects page, data, charts, tests
      sales/           Sales page, data, charts, tests
    errors/            Shared error page
    kanban/            Issues board, data and tests
    profile/           Edit profile
    showcase/          Component registry and demo pages
  i18n/                Locale resources and namespaces
  lib/                 cn, csv, date, storage, sleep utilities
  styles/              Tailwind entry, tokens, typography and color system
  test/                Vitest setup
  main.tsx             App bootstrap
```

## Data, state and persistence

- Mock/seed data lives beside each feature (`data.ts`) or inside the page.
- Feature interactions use React local state; there is no server state layer.
- Theme, accent, locale, direction and layout preferences persist in `localStorage` under the `com-dash:` prefix.
- Persisted keys include `theme`, `accent`, `locale-v2`, `direction`, `layout:collapsed`, `layout:width` and `layout:variant`.
- Toasts are provided by `ToastProvider` and are session-only.
- The app does not persist feature data such as added calendar events, Kanban issues or CRM contacts across reloads.

## Internationalization and RTL

- Resources live in `src/i18n/en` and `src/i18n/zh`.
- Namespaces include `common`, `nav`, `crm`, `projects`, `chat`, `email`, `dashboards`, `auth` and `errors`.
- The language selector is in the topbar Preferences menu.
- Locale and direction are independent; `document.documentElement.lang` and `dir` are kept in sync.
- Radix components receive direction through `DirectionProvider`.
- Use `Intl`/date helpers for locale-aware date formatting.
- Some demo page copy remains English even when the UI language is Chinese. Add translation keys before treating a page as fully localized.

## Responsive design and accessibility

### Responsive rules

- Build mobile-first; verify at 390px, 768px and desktop widths.
- Do not create horizontal page overflow. Wide data tables should use responsive column visibility (`DataTable` `Column.className`) or scroll inside a contained region.
- Use `min-w-0` on flex children that contain truncating text.
- Use `dvh` for viewport-height layouts and account for safe-area insets.
- Topbar and sidebar primary controls use 44px touch targets.
- Hide non-essential columns on phones rather than shrinking all columns.
- Use `size-*` for square icons, `bg-linear-to-*` for Tailwind v4 gradients, and `start-*`/`end-*` instead of left/right.
- Respect reduced-data modes: sparklines may be hidden below `sm` to keep KPI cards usable.

### Accessibility

- Use Radix primitives for interactive overlays and menus.
- Label inputs, icon-only buttons and file inputs.
- Preserve visible focus rings; use `outline-focus`.
- Keep keyboard interaction intact (dialogs, menus, tabs, date picker, board, table scroll regions).
- Maintain the contrast rules in `docs/colors.md`.
- Do not rely on color alone for status; pair tones with labels/icons.

## Development guidelines

1. **Use the design system.** Reuse components from `src/components/ui` instead of raw buttons, inputs, selects, dialogs or tables.
2. **Use semantic colors.** Read `docs/colors.md`. Avoid raw Tailwind palette classes and `dark:` color overrides in components; raw colors are reserved for decorative illustrations and swatch previews.
3. **Use the type scale.** Read `docs/typography.md`. Prefer `ui-*` classes for compact app UI and semantic prose classes for content; avoid arbitrary font sizes.
4. **Use Tailwind v4 idioms.** Prefer `size-*`, `bg-linear-to-*`, `dvh`, logical spacing utilities and theme tokens.
5. **Compose classes with `cn`.** Use `class-variance-authority` for variant APIs and `tailwind-merge` through `cn()` for overrides.
6. **Keep operations accessible.** Every icon-only control needs an `aria-label`; every form control needs a label; focus states must remain visible.
7. **Keep RTL intact.** Use logical properties and mirror directional icons/charts.
8. **Use RHF + Zod for forms.** Put validation next to the form or in a shared schema; show inline errors and use `aria-describedby`.
9. **Lazy-load routes.** Add page routes through the existing `lazy()` pattern.
10. **Persist only preferences.** Use `src/lib/storage.ts`; do not store secrets.
11. **Test behavior, not implementation details.** Add colocated tests for stateful logic and regressions.
12. **Showcase every new component.** Add it to the Components gallery and update docs when it introduces a new pattern.
13. **No backend assumptions.** This template is frontend-only; keep demo data clearly labelled and avoid pretending simulated actions are real.

### Definition of done

Before merging or handing off:

```bash
pnpm typecheck
pnpm lint
pnpm test
pnpm build
```

Also manually check:

- light and dark mode
- all five accents
- desktop and mobile navigation
- at least one RTL page
- one wide table on a phone
- keyboard focus in dialogs and menus

## Testing and quality

- Framework: Vitest + jsdom + Testing Library.
- Tests are colocated next to components, pages, contexts and utilities (`*.test.tsx` / `*.test.ts`).
- The current suite reports 47 test files and 123 tests.
- Setup mocks for `ResizeObserver` and `matchMedia` are in `src/test/setup.ts`.
- Current coverage includes shared UI, feature page smoke tests, context persistence, i18n, CSV, storage and helper utilities.
- `pnpm test` runs once; `pnpm test:watch` is available during development.

The repository currently reports 8 ESLint warnings from React Refresh/exported constants; there are no lint errors. Treat new warnings as regressions unless they match the existing allowlisted pattern.

## Documentation

- `docs/colors.md` — semantic color tokens, accent rules, contrast and migration guidance.
- `docs/typography.md` — content and compact UI type scales, `.prose`, headings and inline elements.
- `_doc/` — historical design draft and review artifacts. Treat the current source and `docs/` as the source of truth; the design draft predates several implemented modules and contains removed/out-of-scope ideas.

## Demo boundaries

- **No backend, API, database, authentication or file storage.** Forms and auth screens are demonstrations.
- A few controls are visual/demo-only: the global search entry, CRM Export button, chat send/regenerate/apply actions and auth social buttons. Sales CSV export is implemented locally.
- Calendar events, CRM contacts and Kanban issues live in component state and reset on reload.
- Calendar repeat metadata is stored/displayed but recurrence is not expanded into future occurrences.
- Basic Tables is a showcase and may scroll horizontally on very narrow screens because it exercises the table overflow pattern; product tables use responsive column priority.
- The PWA caches static assets; there is no server-side data synchronization.
- No license file is included in this repository.
