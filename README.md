# BookingSys Frontend

Web dashboard for **BookingSys**, a WhatsApp-first booking and CRM product for massage shops. The interface is built around the shop's daily work: the calendar, the WhatsApp conversation and the client record should stay one click apart.

This repository is the React frontend only. A Go backend (auth and API foundation) lives in the separate [pixelscherries-api](https://github.com/dwinghk/pixelscherries-api) repository. **The frontend is not wired to that API yet** — all screens currently run on typed local mock data and a mock login. See [Current status](#current-status).

## Current status

Implemented:

- Role-aware product shell and role-based routing (`super_admin`, `shop_admin`, `staff`)
- Mock login with three demo accounts and session persistence
- **Today** workspace: KPI cards, today's schedule, pending booking links, recent activity
- **Inbox** on a mock inbox store: conversation list with search and filters, thread with message states, composer, template picker, 24-hour-window handling, client panel with internal notes, responsive three-pane layout
- English and Traditional Chinese (zh-HK) product copy
- Installable PWA shell with light/dark themes and a fixed forest accent
- Vitest + Testing Library coverage for auth, routing, shell, Today, Inbox and formatting

Placeholder ("Coming next") screens: Calendar, Clients, Services, Staff, Templates, Settings, platform Overview, Businesses and Audit log. The booking-proposal sheet, public confirm page, and real API integration are later slices.

## Tech stack

| Area | Choice |
|---|---|
| UI | React 19, TypeScript, Vite 6, Tailwind CSS v4 |
| Routing | React Router v7 |
| Components | Radix UI primitives, custom UI kit in `src/components/ui`, lucide-react icons |
| Forms & validation | React Hook Form + Zod |
| i18n | i18next / react-i18next; English and Traditional Chinese (`zh-HK`) |
| Dates | `Intl.DateTimeFormat`, shop timezone `Asia/Hong_Kong` |
| Tests | Vitest, Testing Library, jsdom |
| PWA | `vite-plugin-pwa` (Workbox) |

## Requirements

- Node.js **>= 20** (the Docker build uses Node 22)
- pnpm **11.25.0** (declared via `packageManager`; `npm install -g pnpm@11.25.0` or Corepack)

## Getting started

```bash
pnpm install
pnpm dev
```

The dev server uses `config.ts` and runs at <http://localhost:8081> (strict port). It binds to `localhost`; change `host` in `config.ts` only if you deliberately want LAN access.

```bash
pnpm build      # tsc -b && vite build -> dist/
pnpm preview    # serve the build locally at http://localhost:4173
```

### Demo accounts

These are **frontend mock accounts**. The password is not checked against any server; it is the same `password` for all three.

| Email | Name | Role | Home |
|---|---|---|---|
| `admin@serenity.hk` | May Wong | `shop_admin` | `/today` |
| `staff@serenity.hk` | Mei Chan | `staff` | `/today` |
| `super@platform.hk` | Kelvin Ho | `super_admin` | `/admin` |

The session is stored under `auth-session-v1` in `localStorage`. A malformed stored session is treated as signed out.

## Routes and roles

| Route | Access | Status |
|---|---|---|
| `/login` | public | Implemented (mock auth) |
| `/today` | shop_admin, staff | Implemented (mock data) |
| `/inbox`, `/inbox/:conversationId` | shop_admin, staff | Implemented (mock store) |
| `/calendar`, `/clients` | shop_admin, staff | Placeholder |
| `/services`, `/staff`, `/templates`, `/settings` | shop_admin | Placeholder |
| `/admin`, `/admin/businesses`, `/admin/audit` | super_admin | Placeholder |
| `/` | — | Redirects to the signed-in role's home (or `/login`) |
| `*` | — | 404 page |

Guards:

- Signed-out visitors to protected routes are sent to `/login`.
- `super_admin` cannot enter shop routes (redirected to `/admin`); shop roles cannot enter platform routes (redirected to `/today`).
- `staff` cannot enter shop-admin routes (redirected to `/today`).
- Unknown conversation ids show a "Conversation not found" state with a link back to `/inbox`.

Navigation:

- **Shop workspace** (`shop_admin`, `staff`): Today, Inbox, Calendar, Clients. `shop_admin` also sees Services, Staff, Templates, Settings.
- **Platform admin** (`super_admin`): Overview, Businesses, Audit log.
- **Topbar**: language switch (English / 繁體中文), theme toggle (light/dark), account menu with profile, language/theme entries and sign out.

## Today

`src/features/today/TodayPage.tsx` shows today's shop summary built by `mock.ts` relative to the current time:

- KPI cards: today's appointments, awaiting confirmation, unread inbox, links expiring soon
- Today's schedule with client, service, therapist, status and an "Open chat" link to the Inbox thread
- Waiting-for-confirmation list with expiry countdowns
- Recent activity

`staff` sees only their own schedule entries and pending proposals; `shop_admin` sees the whole shop.

## Inbox

`/inbox` and `/inbox/:conversationId` render the same workspace, driven by the route.

- **Conversation list**: search by client name or phone digits; filters All / Mine / Unassigned / Unread (Unread counts conversations); unread-message badges; assignee initials; sorted by last activity.
- **Thread**: header with client name, phone, tags, assignment dropdown and client-details button; day separators; inbound/outbound bubbles; delivery ticks (sending, sent, delivered, read, failed); retry on a failed message; template label. Opening a conversation clears its unread messages.
- **Composer**: Enter sends, Shift+Enter inserts a newline; IME composition is respected; optimistic sending advances on timers; blank text is ignored; Attach and New booking are visibly disabled placeholders for later slices; Template picker sends an approved mock template. When the last inbound message is older than 24 hours, free-form input is disabled, an amber banner explains the window, and Template becomes the primary action.
- **Client panel**: Overview (next appointment, visits, last visit, WhatsApp opt-in), Bookings (appointment timeline), Notes (internal notes with author/time and add-note form). Tabs and note drafts reset when switching clients.
- **Responsive**: three panes at ≥1280 px; list + thread at 768–1279 px with the client panel in a drawer; single pane below 768 px with a back action.
- **Assignment**: team members can own a conversation even without a login. "Mine" resolves the signed-in user to their team member; `shop_admin` May owns Grace Tam, `staff` Mei owns Anna/Chris/Diana, and Ken Ng (no login) can still be assigned.

The inbox is a **session-only in-memory mock store**; reloading the page resets messages, assignments and notes. Today/Inbox ids are aligned (`conv_anna`, `conv_chris`, `conv_ben`) so Today's "Open chat" opens the matching thread.

### Mock data notes

- Seeded clients: Anna Lee, Ben Chan, Chris Wong, Diana Ho, Ethan Lam, Grace Tam.
- Four conversations have unread messages (Anna 1, Ben 2, Diana 1, Ethan 1 = 5 unread messages across 4 unread conversations).
- Chris Wong's last inbound message is older than 24 hours, which exercises the closed-window composer state.
- Diana Ho has a failed outbound message for the retry state.

## Internationalization

- Locales: `en` and `zh` (Traditional Chinese, `zh-HK` copy). The switch is in the topbar and persists through `LocaleContext`.
- Product strings are in i18next namespaces (`common`, `nav`, `auth`, `today`, `inbox`, and legacy template namespaces). Every new product string should add keys to both `src/i18n/en/index.ts` and `src/i18n/zh/index.ts`.
- Date/time formatting helpers live in `src/lib/format.ts` and `src/features/inbox/format.ts`; shop-local times use `Asia/Hong_Kong`.

## Configuration

There are currently **no runtime or build-time environment variables** read by the app (`import.meta.env` / `VITE_*` are unused). Dokploy/Environment settings can be left empty for this frontend.

Tooling configuration lives in `config.ts`:

- dev server host `localhost`, port `8081`, strict port
- preview host `localhost`, port `4173`, strict port

When a real API client is added, use Vite `VITE_*` variables (for example an API base URL) and remember they are baked in at build time, so a rebuild is required after changing them. Do not put backend secrets in frontend env variables.

## Testing and quality

```bash
pnpm test          # Vitest (currently 39 test files / 175 tests)
pnpm test:watch
pnpm typecheck     # tsc -b --noEmit
pnpm lint
pnpm build
```

Tests cover mock auth and session handling, role-based routing and guards, the product shell, Today's staff scoping, Inbox list/search/filters, thread, composer states, client panel and formatting. Integration tests render the real `App` and routes against the mock store.

## Docker / Dokploy deployment

The repository root contains a multi-stage `Dockerfile` and `nginx.conf`:

- **Build stage**: Node 22 (Debian slim) + pnpm 11.25.0 → `pnpm install --frozen-lockfile` → `pnpm build`
- **Runtime stage**: `nginx:1.27-alpine` serving `/usr/share/nginx/html` on **port 8080**
- SPA history fallback (`try_files $uri $uri/ /index.html`) so deep links such as `/today` and `/inbox/conv_anna` survive a refresh
- Long-lived immutable caching for Vite's hashed `/assets/*`; `sw.js` and `index.html` are served with `Cache-Control: no-cache`
- `.dockerignore` excludes `node_modules`, `dist`, `.env*`, `.git`, docs and other local files

Build and smoke locally:

```bash
docker build -t bookingsys-web .
docker run --rm -p 8080:8080 bookingsys-web
# open http://localhost:8080
```

Dokploy Application settings:

| Setting | Value |
|---|---|
| Provider / Repository | GitHub → `dwinghk/pixelscherries` |
| Branch | `main` |
| Build Path | `/` |
| Build Type | **Dockerfile** |
| Docker File | empty (default `Dockerfile`) |
| Docker Context Path | `.` |
| Docker Build Stage | empty |
| Trigger Type | On Push (enable Autodeploy if desired) |
| Watch Paths / Submodules | empty / disabled |
| Domain | HTTPS domain, e.g. `https://cherries.pixelswoods.com` |
| Container Port | **8080** |
| Environment | empty — no variables are required |

The nginx config has no `/healthz` endpoint of its own; use `/` as the health-check path (SPA fallback returns `index.html` with 200). HTTPS is provided by Dokploy/Traefik. The Go backend's `CORS_ALLOWED_ORIGINS` must include this exact frontend origin (for example `https://cherries.pixelswoods.com`).

## Project structure

```
src/
  app/                  App entry, role-aware routes, guards, layout, 404
  components/layout/    ProductLayout, ProductSidebar, ProductTopbar, PageHeader, Breadcrumbs
  components/ui/        Shared UI kit (buttons, dialogs, tabs, drawer, inputs, toasts, ...)
  contexts/             Theme, locale, direction and layout preferences
  features/auth/        Mock auth provider, demo users, roles, LoginPage
  features/today/       TodayPage + mock summary
  features/inbox/       InboxPage, conversation list, thread, composer, client panel,
                        mock store/selectors, date helpers, tests
  features/shell/       PlaceholderPage for upcoming screens
  i18n/                 en/zh resources, namespace list, translation tests
  lib/                  cn, format, storage, sanitize, csv helpers
  test/                 Vitest setup/helpers
public/                 favicon, PWA icons
Dockerfile              multi-stage build → nginx
nginx.conf              SPA fallback, caching, port 8080
```

Some legacy template modules remain under `src/features/{calendar,chat,crm,dashboards,profile}`. They are not referenced by the product router and can be removed in a later cleanup. Product routes use the `features/today` and `features/inbox` modules.

## Current limitations / next steps

- **No real backend connection yet**: login is a frontend mock, data lives in mock arrays/stores, and there is no API client or TanStack Query. The Go API at [pixelscherries-api](https://github.com/dwinghk/pixelscherries-api) currently provides auth (login/refresh/logout/me) plus foundational schema; wiring the login and tokens is the next integration step.
- **Placeholder routes** listed above have no product functionality yet.
- No booking-proposal sheet, proposal bubble, public confirm page, calendar, clients, catalog/admin screens, notifications bell, or file attachments in this repo yet.
- Inbox mock state resets on full page reload; auth session, locale and theme persist in `localStorage`.
- The PWA sends no business data offline; only the app shell is cached. Installed clients may need a reload/hard refresh after a new deployment when the service worker updates.
- Accessibility and responsive behaviour follow the existing UI kit conventions (Radix primitives, focus rings, labelled controls); this README does not claim a formal WCAG audit.
