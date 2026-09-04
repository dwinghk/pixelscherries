# COM Dashboard — Multipurpose React Tailwind Admin & Dashboard Template

**Design document** · 2026-09-02 · Status: draft for review

---

## 1. Overview

A commercial-grade, multipurpose admin & dashboard template for marketplace sale.

- **Stack:** React 19 + Vite 6 + TypeScript (strict) + Tailwind CSS v4
- **Style direction:** Bold & Vibrant (Agency) — gradient accents, high-energy color, strong type
- **App shell:** Classic fixed sidebar (240px dark sidebar + topbar)
- **UI strategy:** Custom in-repo design system on Tailwind v4 + headless Radix primitives
- **Data:** Local state (Context + reducers) over typed mock data — no backend dependency
- **i18n:** react-i18next, English + Chinese, dedicated CJK fonts

## 2. Scope

### In scope (v1)

A **Sales & Operations suite** — one coherent story, few but deep modules.

| Group | Pages / modules |
|---|---|
| Dashboards | Analytics dashboard (flagship skin), Sales overview (integrates CRM + Project Scheduler data) |
| Apps | CRM (contacts + deals), Project Scheduler (Gantt + board + month view), Chat, Email template gallery |
| UI | Component showcase page (buttons, forms, tables, modals, patterns) |
| Auth | Login, Register, Forgot password, Reset password, Lock screen |
| Errors | 404, 401, 500, Maintenance |

### Out of scope (v1)

- Utility pages (profile, settings, FAQ, pricing, blank page)
- Email client app / drag-and-drop email builder
- Standalone Calendar, Scrumboard, applicant-review (HR) workspaces — folded into Project Scheduler / CRM
- ICS import/export
- RTL layouts
- Real backend integration / API layer
- E2E tests (Playwright) — future work

## 3. Stack & Tooling

| Concern | Choice |
|---|---|
| Build | Vite 6 + `@vitejs/plugin-react-swc`, pnpm |
| Language | TypeScript 5, `strict: true`, path alias `@/ → src/` |
| Routing | React Router v7, `BrowserRouter` + typed route config object |
| Styling | Tailwind CSS v4 (CSS-first `@theme` config, no `tailwind.config.js`) |
| Headless a11y | Radix primitives: Dialog, DropdownMenu, Select, Tabs, Tooltip, Switch |
| Drag & drop | dnd-kit (`@dnd-kit/core`, `@dnd-kit/sortable`) — CRM deal pipeline + Project board |
| Timeline/Gantt | frappe-gantt (MIT) wrapped by a thin in-repo React component — leaner than FullCalendar, avoids the paid resource-timeline plugin |
| Charts | Recharts (lazy-loaded) |
| Forms | React Hook Form + Zod |
| Icons | lucide-react |
| Emoji | @emoji-mart/react + @emoji-mart/data |
| i18n | react-i18next + i18next-browser-languagedetector |
| Utility | clsx + tailwind-merge (`cn()`), date-fns |
| Quality | ESLint 9 flat config + typescript-eslint strict + react-hooks, Prettier |
| Tests | Vitest + @testing-library/react + jsdom |

## 4. Architecture

### 4.1 Project structure

Feature-first. Each feature owns its components, hooks, store, types, and exposes a public API via `index.ts`. Features consume the design system only through `@/components/ui`.

```
src/
  app/                  # providers, router, app shell assembly
  components/
    ui/                 # design system (~30 components), one file per component
    layout/             # Sidebar, Topbar, Breadcrumbs, PageHeader
  features/
    crm/                # components/ hooks/ store/ types.ts index.ts
    project-scheduler/
    chat/
    email-templates/
    dashboards/
    auth/
  contexts/             # ThemeContext (mode + accent), LocaleContext
  data/                 # typed seed data + factories + "reset demo data"
  i18n/                 # en/ zh/ resource JSON, namespaces per feature
  lib/                  # cn(), csv export, gantt wrapper, date utils, storage
  styles/               # tailwind.css entry, @theme tokens, accent palettes
  main.tsx
```

### 4.2 State management

- One `Context + useReducer` store per feature (e.g. `ChatStoreProvider`, `CrmStoreProvider`), typed actions.
- Selective persistence to `localStorage` (chat threads, CRM deals, project tasks, view prefs) via a small `lib/storage.ts` helper.
- Topbar "Reset demo data" action clears persisted state and reseeds from `src/data/` factories.
- Theme (dark mode + accent) and locale persisted separately.

### 4.3 Routing

Lazy-loaded route components (`React.lazy`) per feature — Recharts and the Gantt lib never enter the initial bundle.

| Path | Page |
|---|---|
| `/` | redirect → `/dashboards/analytics` |
| `/dashboards/analytics` | Analytics dashboard |
| `/dashboards/sales` | Sales overview |
| `/apps/crm` | CRM (contacts + deals) |
| `/apps/projects` | Project Scheduler |
| `/apps/chat` | Chat |
| `/apps/email-templates` | Email template gallery |
| `/ui/components` | Component showcase |
| `/auth/login` `/auth/register` `/auth/forgot-password` `/auth/reset-password` `/auth/lock` | Auth pages (no shell) |
| `/errors/404` `/errors/401` `/errors/500` `/errors/maintenance` | Error pages (no shell) |
| `*` | 404 |

## 5. Design System & Theming

### 5.1 Tokens (Tailwind v4 CSS-first)

- All design tokens live in `@theme` in `styles/tailwind.css`: colors, radii, shadows, fonts, breakpoints.
- Accent palettes are CSS custom properties switched via `html[data-accent="…"]`; Tailwind refers to them as `bg-primary`, `text-primary`, etc. so components are accent-agnostic.
- Dark mode via `class` strategy (`dark:` variants), toggled in Topbar, persisted.

### 5.2 Default look — Bold & Vibrant

- Primary accent: **sunset gradient (amber → red)**; gradients allowed on KPI cards, hero panels, primary buttons, active nav item.
- Radius 10–12px, visible shadows, generous contrast.
- Typography: **Plus Jakarta Sans** (Latin, variable) + **Noto Sans SC** (CJK, variable, unicode-range subset chunks via Fontsource) — self-hosted, offline-friendly. Font stack switches automatically by glyph coverage; `html[lang="zh"]` bumps CJK weight tuning.

### 5.3 Accent palettes (5, switchable at runtime)

sunset (default), ocean (cyan→blue), violet (indigo→purple), forest (teal→lime), candy (pink→rose).

### 5.4 Component inventory (~30)

Button, IconButton, Badge, Card, Avatar + AvatarGroup, Input, Textarea, Select (Radix), Combobox, Checkbox, Radio, Switch, Modal/Dialog (Radix), Drawer, DropdownMenu (Radix), Tabs (Radix), Tooltip (Radix), Toast, Table + DataTable (sort/filter/pagination), Pagination, Progress, Skeleton, Spinner, Alert, EmptyState, KPI StatCard, ChartCard, Breadcrumb, FileDropzone, ConfirmDialog, EmojiPicker (wrapper). All with keyboard/focus states, light+dark, and all accents.

Avatars in demo data use initials-based rendering (no external image services); local SVG illustrations for empty states.

## 6. Feature Modules

### 6.1 CRM (contacts + deals) — marquee module

**Contacts & leads (list view):**
- Data table (windowing util if >200 rows): avatar/initials, name, company, role, email, status/lead-source badge, deal value, last activity, tags.
- Column sorting, search, filters (status, source, tag, value range); row selection.
- **Keyboard navigation:** ↑/↓ move row, `Space`/`x` toggle select, `Enter` open detail, `Esc` close — help hint bar.
- **Bulk actions:** change stage/status, add/remove tag, assign owner, delete, **CSV export** via `lib/csv.ts` (proper escaping + BOM for Excel CJK).

**Deal pipeline (board view):**
- Kanban columns (Lead / Qualified / Proposal / Won / Lost), dnd-kit drag across columns with reorder.
- Deal card: title, company, value, owner avatar, stage tag, expected-close date, priority.
- Quick-add deal per column (inline composer); filters by owner/tag/value.
- Deal detail Drawer: edit all fields, linked contacts, notes, activity stub list.
- Column totals (sum of deal value, count) in column header.

**Contact / deal detail:** right-side panel or Drawer — profile card, activity timeline, open deals, notes; stage-progression quick buttons. Editing via RHF + Zod modal.

CRM store drives the Sales overview dashboard (see §6.6).

### 6.2 Project Scheduler

Three synchronized views over one project/task model:

- **Gantt / timeline** (frappe-gantt): project rows with task bars, dependencies, progress %, today marker; drag task bars to reschedule.
- **Board view:** columns (To Do / In Progress / Review / Done) dnd-kit board for task-level workflow.
- **Month view:** lightweight custom month grid (weeks × days) for deadlines/events — no heavy calendar lib.
- Toolbar: project switcher, view toggle, today/prev/next, zoom (day/week), add task.
- Task detail Drawer: title, assignee, dates, priority, estimate, linked CRM deal (optional), status; RHF + Zod.

### 6.3 Chat

- Three-pane: conversation list (search, unread badges, online dots) / thread (bubbles, day separators) / details pane (participants, shared files).
- Composer: text, emoji picker (@emoji-mart), file attach (mock upload → `URL.createObjectURL`), Enter-to-send.
- Reactions on messages (hover → quick picker), mock auto-reply bot for demo liveliness.
- Reducer store: threads, messages, typing indicators, read receipts (sent/delivered/read ticks).

### 6.4 Email template gallery

- Grid of ~8 email-safe templates: Welcome, Invoice, Password Reset, Newsletter, Team Invite, Shipping Notice, Weekly Digest, Promo.
- Plain-HTML strings with inline styles (table-based, email-client safe).
- Preview in Dialog/Drawer rendered in a **sandboxed iframe** (desktop/mobile width toggle).
- Actions: Copy HTML, Download `.html`.

### 6.5 Dashboards (Recharts)

- **Analytics (flagship):** traffic area chart, sessions bar chart, device donut, top pages table, KPI gradient cards. The marketplace cover skin.
- **Sales overview:** revenue target area chart, deal-funnel bar, pipeline-by-stage (reads CRM store), upcoming project deadlines (reads Project Scheduler store), won/lost KPI cards — demonstrates cross-feature data reuse as a selling point.

### 6.6 Auth & error pages

- Split-panel layout: left gradient brand panel (accent-aware), right form card.
- RHF + Zod validation states shown fully (error, loading, success).
- Error pages share one component with status-code props.

### 6.7 Component showcase page

- Sections per component family with live examples; form patterns (login, settings, validation); DataTable demo; dialog/drawer/toast triggers. Serves as living documentation for buyers.

## 7. Internationalization (EN / ZH)

- react-i18next with JSON namespaces per feature (`common`, `crm`, `projects`, `chat`, `email`, `dashboards`, `auth`, `errors`).
- Language switcher in Topbar; persists; syncs `document.documentElement.lang`.
- All UI strings through `t()`; demo data stays in English (realistic for buyers) except module-level labels.
- Dates/numbers via `Intl.DateTimeFormat` / `Intl.NumberFormat` with active locale; CJK font handled by the font stack in §5.2.
- Default: English; browser-detection suggests Chinese when `navigator.language` starts with `zh`.

## 8. Error Handling

- Route-level `ErrorBoundary` (per router branch) with friendly recovery UI; top-level fallback.
- 404 catch-all route; error pages reachable as standalone routes.
- Toast feedback for failed user actions (validation, simulated errors); Zod-first form errors inline.
- Strict TS + ESLint at CI level; `vite build` must pass with zero TS errors.

## 9. Testing

- **Unit:** reducers (all features), `lib/` utils (csv, storage, cn, gantt wrapper), i18n setup.
- **Component:** design-system components render variants in light/dark; keyboard interactions on CRM list nav.
- **Page smoke tests:** each route mounts without error (mock stores seeded).
- Vitest + jsdom + @testing-library/react; `pnpm test` in CI alongside lint + typecheck.

## 10. Build & Release Hygiene

- Scripts: `dev`, `build`, `preview`, `test`, `lint`, `format`, `typecheck`.
- Lazy chunks per feature route; target: initial JS < 250 KB gzip (excluding lazy chunks).
- README (setup, structure, customization guide) — buyers' first touchpoint.
- `.superpowers/` added to `.gitignore` (brainstorm scratch files).
