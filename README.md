# pixelscherries Frontend

Web dashboard for **pixelscherries**, a WhatsApp-first booking and CRM product for massage shops. The interface is built around the shop's daily work: the calendar, the WhatsApp conversation and the client record should stay one click apart.

This repository is the React frontend only. A Go backend (auth and platform-admin API) lives in the separate [pixelscherries-api](https://github.com/dwinghk/pixelscherries-api) repository. Login, session restore, logout and the super-admin screens use that API. Shop workspace data (Booking, Inbox, etc.) still runs on typed local mock data. See [Current status](#current-status).

## Current status

Implemented:

- Role-aware product shell and role-based routing (`super_admin`, `shop_admin`, `staff`)
- Real login against the Go API, HttpOnly refresh-cookie session restore and logout
- Three separate login portals: HQ Console (`super_admin`) at `/login/super-hq`, Business Office (`shop_admin`) at `/login/office`, and Team Desk (`staff`) at `/login`
- Real super-admin workspace: overview, business search/detail, create with first owner and phone/WhatsApp contacts, plan/status changes, confirmed permanent delete and audit log
- Browser hardening: production CSP/security headers, DOMPurify rich-text sanitization, link checks, Zod runtime validation and no session tokens in Web Storage
- **Booking** workspace (route `/today`): KPI cards, today's schedule, pending booking links, recent activity
- **Inbox** on a mock inbox store: conversation list with search and filters, thread with message states, composer, template picker, 24-hour-window handling, client panel with internal notes, responsive three-pane layout
- English and Traditional Chinese (zh-HK) product copy
- Installable PWA shell with light/dark themes and a fixed forest accent
- Vitest + Testing Library coverage for auth, platform admin, routing, shell, Today, Inbox and formatting

Placeholder ("Coming next") screens: Calendar, Clients, Services, Staff, Templates, Settings. The booking-proposal sheet, public confirm page, and shop product-data API integration (including WhatsApp/booking history) are later slices.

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

The dev server uses `config.ts` and runs at <http://localhost:8081> (strict port). It binds to `localhost`; change `host` in `config.ts` only if you deliberately want LAN access. In development the API origin defaults to `http://localhost:8080`; copy `.env.example` to `.env.local` to point at another backend.

```bash
VITE_API_BASE_URL=https://api.example.test pnpm build   # tsc -b && vite build -> dist/
pnpm preview    # serve the build locally at http://localhost:4173
```

### Local API and demo accounts

The sign-in form sends credentials to the Go API. To sign in locally, start the backend and create its development seed (see the [backend README](https://github.com/dwinghk/pixelscherries-api#readme); the frontend uses `http://localhost:8080` by default and the backend's local CORS default is `http://localhost:8081`). The dev seed creates:

| Email | Name | Role | Home |
|---|---|---|---|
| `admin@serenity.hk` | May Wong | `shop_admin` | `/today` |
| `staff@serenity.hk` | Mei Chan | `staff` | `/today` |
| `super@platform.hk` | Kelvin Ho | `super_admin` | `/admin` |

The dev password is `password` for all three. **These accounts exist only when the backend development seed has been run.** They are not hard-coded into the frontend and are not created in production; the production first super admin comes from the backend bootstrap env (see the backend README). The login pages do not offer demo-account shortcuts.

## Authentication and browser security

- The access token returned by login/refresh stays in JavaScript memory only. It is never written to `localStorage`, `sessionStorage`, a URL or a log. Callers receive only the validated `User` object.
- The refresh token is the backend's `HttpOnly`, `SameSite=Lax` cookie, scoped to `/api/v1/auth`; production requires `Secure`. On page load the app calls `/api/v1/auth/refresh`, shows a loading screen while the session is resolved, and sends the user to the route for their role. A 401/network failure is a signed-out state, not a crash.
- Logout waits for the server to revoke the session and clear the cookie. If that request fails, the app stays signed in and shows an error toast instead of pretending the user signed out.
- API requests that carry cookies use `credentials: "include"`. The backend additionally rejects unsafe methods with a non-allowlisted `Origin` (or `Sec-Fetch-Site: cross-site` without an allowed Origin), on top of same-site cookie policy. Frontend and API must be deployed on the same site for refresh to work.
- Production nginx sends a CSP with same-origin scripts, the configured API origin in `connect-src`, and locked-down `object-src`, `base-uri`, `form-action` and `frame-ancestors`. It also sends `nosniff`, frame denial, Referrer-Policy, Permissions-Policy and HSTS. Inline style remains allowed because the existing UI uses style attributes.
- Rich text goes through DOMPurify and a branded `SafeHtml` type; paste and drop are sanitized before insertion. Only HTTP(S), mailto, tel and root/fragment/query-relative links are accepted. Theme/accent/locale/layout values read from Web Storage are Zod-validated with safe defaults.
- Client-side role guards are navigation and UI only. They are not an authorization boundary; product APIs must enforce roles, tenant scope and ownership on the server.

## Routes and roles

| Route | Access | Status |
|---|---|---|
| `/login/super-hq` | public | HQ Console login (`super_admin` only) |
| `/login/office` | public | Business Office login (`shop_admin` only) |
| `/login` | public | Team Desk login (`staff` only) |
| `/login/crew` | public | Redirects to `/login` |
| `/today` | shop_admin, staff | Implemented (mock data) |
| `/inbox`, `/inbox/:conversationId` | shop_admin, staff | Implemented (mock store) |
| `/calendar`, `/clients` | shop_admin, staff | Placeholder |
| `/services`, `/staff`, `/templates`, `/settings` | shop_admin | Placeholder |
| `/admin` | super_admin | Implemented (real API) |
| `/admin/businesses`, `/admin/businesses/:businessId` | super_admin | Implemented (real API) |
| `/admin/audit` | super_admin | Implemented (real API) |
| `/` | — | Redirects to the signed-in role's home (or `/login`) |
| `*` | — | 404 page |

Guards:

- Signed-out visitors to protected routes are sent to `/login`, which is the Team Desk login.
- Each login page sends its expected role to `POST /api/v1/auth/login`; another level's valid account is rejected (`403 wrong_login_role`) without creating a session.
- `super_admin` cannot enter shop routes (redirected to `/admin`); shop roles cannot enter platform routes (redirected to `/today`).
- `staff` cannot enter shop-admin routes (redirected to `/today`).
- Unknown conversation ids show a "Conversation not found" state with a link back to `/inbox`.

Navigation:

- **Shop workspace** (`shop_admin`, `staff`): Booking, Inbox, Calendar, Clients. `shop_admin` also sees Services, Staff, Templates, Settings.
- **Platform admin** (`super_admin`): Overview, Businesses, Audit log.
- **Topbar**: language switch (English / 繁體中文), theme toggle (light/dark), account menu with profile, language/theme entries and sign out.

## Platform admin

The super-admin screens use real API data; they are not mock screens. The platform uses a separate route tree and role guard.

- **Overview** shows active/suspended companies, clients and staff counts, recent companies and suspended-company attention items. Booking, message and appointment-revenue metrics are not displayed until those domains exist.
- **Businesses** supports server-side search/status filter/pagination and a "New business" two-step dialog: company data (name, slug, timezone, currency, plan, E.164 phone and WhatsApp) then the first `shop_admin` owner (name, email, temporary password). The API hashes the password and never returns it.
- **Business detail** shows profile, owner, usage counts; edits contacts/plan; suspends/reactivates with confirmation; and has a danger zone for permanent deletion. Deletion requires typing the exact company name, removes the company and all current tenant data in one transaction, and retains audit logs. It does not touch another company.
- **Audit log** is filterable by actor, action and Hong Kong calendar-day range and is paginated. Metadata is shown as text, never HTML. Actions include business create/update/plan/status/delete. Each action snapshots the company name and slug, so deleted-company history stays readable.
- API requests from these pages use `AuthContext.apiFetch`, which keeps the access token out of components. A final unauthorized response clears the session; every admin operation is also rechecked against the current DB `super_admin` status on the backend.
- **Not yet implemented:** WhatsApp message history, booking/appointment history, Meta WhatsApp API number/credential management, delete/purge of those future history tables, global platform settings, owner invite email/password reset and login audit events. The database cascade invariant requires future tenant history tables to be deleted with the business.

## Booking (`/today`)

`src/features/today/TodayPage.tsx` shows the Booking workspace: today's shop summary built by `mock.ts` relative to the current time:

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

There is one public build-time variable:

| Variable | Required | Value |
|---|---|---|
| `VITE_API_BASE_URL` | Production build: yes | Absolute API origin, e.g. `https://api.pixelswoods.com`. HTTPS is required except for loopback `http://localhost` / `http://127.0.0.1` during local tests. Paths, queries, fragments and credentials are rejected. |

Vite bakes this value into the browser bundle. It is not a secret and must never hold a backend credential. Changing it requires a rebuild. The production build fails if the variable is missing or invalid, and the generated CSP `connect-src` uses the same API origin so the two cannot diverge.

In development the value falls back to `http://localhost:8080`; copy `.env.example` to `.env.local` (gitignored) to override it. Example production build:

```bash
VITE_API_BASE_URL=https://api.pixelswoods.com pnpm build
```

Tooling configuration lives in `config.ts`:

- dev server host `localhost`, port `8081`, strict port
- preview host `localhost`, port `4173`, strict port

The API client appends `/api/v1` itself. See the backend README for `CORS_ALLOWED_ORIGINS`, `COOKIE_SECURE` and the same-site deployment requirement.

## Testing and quality

```bash
pnpm test          # Vitest (currently 51 test files / 280 tests)
pnpm test:watch
pnpm typecheck     # tsc -b --noEmit
pnpm lint
VITE_API_BASE_URL=https://api.example.test pnpm build
```

Tests cover the real auth client contract (request shape, refresh coalescing, retry and error mapping, no token persistence), AuthProvider session states, logout failure and `apiFetch`, role-based routing and guards, the admin API client, overview/business/audit screens, business create/edit/delete flows, browser security helpers, preference validation, rich-text sanitization, the product shell, Today's staff scoping, Inbox list/search/filters, thread, composer states, client panel and formatting. Integration tests render the real `App` with a test-only fake auth client and the mock shop store; the production runtime contains no mock login credentials.

## Docker / Dokploy deployment

The repository root contains a multi-stage `Dockerfile` and `nginx.conf`:

- **Build stage**: Node 22 (Debian slim) + pnpm 11.25.0 → `pnpm install --frozen-lockfile` → `pnpm build` with the `VITE_API_BASE_URL` build argument
- **Runtime stage**: `nginx:1.27-alpine` serving `/usr/share/nginx/html` on **port 8080**
- SPA history fallback (`try_files $uri $uri/ /index.html`) so deep links such as `/today` and `/inbox/conv_anna` survive a refresh
- Generated CSP and security headers applied at nginx server level; the API origin is taken from the same build argument
- One-year caching for Vite's hashed `/assets/*`; `sw.js`, `registerSW.js` and `index.html` are served with `Cache-Control: no-cache`
- `.dockerignore` excludes `node_modules`, `dist`, `.env*`, `.git`, docs and other local files

The build fails if no valid API origin is supplied. The generated header file is copied into nginx and removed from the served web root.

Build and smoke locally:

```bash
docker build --build-arg VITE_API_BASE_URL=http://localhost:18080 -t bookingsys-web .
docker run --rm -p 18082:8080 bookingsys-web
# open http://localhost:18082; start the Go API on http://localhost:18080 with
# CORS_ALLOWED_ORIGINS=http://localhost:18082
```

For a production build use an HTTPS origin:

```bash
docker build --build-arg VITE_API_BASE_URL=https://api.pixelswoods.com -t bookingsys-web .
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
| Environment | **Build-time variable** `VITE_API_BASE_URL=https://api.pixelswoods.com`, then Rebuild |

The API origin must be set in Dokploy's build-time environment (not only runtime) and a Rebuild is required. The nginx config has no `/healthz` endpoint of its own; use `/` as the health-check path (SPA fallback returns `index.html` with 200). HTTPS is provided by Dokploy/Traefik. The Go backend's `CORS_ALLOWED_ORIGINS` must include this exact frontend origin (for example `https://cherries.pixelswoods.com`), and the frontend/API domains must be same-site for the `SameSite=Lax` refresh cookie (for example `cherries.pixelswoods.com` and `api.pixelswoods.com`).

## Project structure

```
src/
  app/                  App entry, role-aware routes, guards, layout, 404
  components/layout/    ProductLayout, ProductSidebar, ProductTopbar, PageHeader, Breadcrumbs
  components/ui/        Shared UI kit (buttons, dialogs, tabs, drawer, inputs, toasts, ...)
  contexts/             Theme, locale, direction and layout preferences
  features/auth/        Real API client, AuthProvider, role helpers, LoginPage, loading screen
  features/admin/       Super-admin API client, overview, business list/detail/create/delete, audit log
  features/today/       TodayPage + mock summary
  features/inbox/       InboxPage, conversation list, thread, composer, client panel,
                        mock store/selectors, date helpers, tests
  features/shell/       PlaceholderPage for upcoming screens
  i18n/                 en/zh resources, namespace list, translation tests
  lib/                  cn, format, validated storage, API-origin/CSP helpers, DOMPurify wrapper, csv helpers
  test/                 Vitest setup/helpers and test-only auth fixtures/fake client
public/                 favicon, PWA icons
Dockerfile              multi-stage build → nginx
nginx.conf              SPA fallback, caching, port 8080
```

Some legacy template modules remain under `src/features/{calendar,chat,crm,dashboards,profile}`. They are not referenced by the product router and can be removed in a later cleanup. Product routes use the `features/today` and `features/inbox` modules.

## Current limitations / next steps

- **Auth and super-admin are connected; shop product data is still mock**: Today, Inbox, calendar, clients, catalog and settings still live in mock arrays/stores. There is no TanStack Query. The Go API provides auth plus the platform-admin lifecycle and audit APIs.
- WhatsApp message history, booking history and Meta WhatsApp number/credential management are not built in the backend yet. A deleted company removes all current tenant data (users/sessions, staff, services, clients, staff_services, working_hours); future tenant history tables must use cascading FKs, enforced by a schema test.
- A real staff login receives a backend UUID `staffId`, while Today's mock schedule uses IDs such as `staff_mei`. Until scheduling data is served by the API, staff-scoped Today mock filtering may show no entries; shop admins see all mock entries.
- **Placeholder routes** listed above have no product functionality yet.
- No booking-proposal sheet, proposal bubble, public confirm page, calendar, clients, catalog screens, notifications bell, or file attachments in this repo yet.
- Inbox mock state resets on full page reload. Locale/theme/layout preferences persist in `localStorage`; authentication restores through the HttpOnly refresh cookie, not Web Storage.
- The PWA sends no business data offline; only the app shell is cached. Installed clients may need a reload/hard refresh after a new deployment when the service worker updates.
- Accessibility and responsive behaviour follow the existing UI kit conventions (Radix primitives, focus rings, labelled controls); this README does not claim a formal WCAG audit.
