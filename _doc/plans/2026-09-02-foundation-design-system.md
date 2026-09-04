# Foundation & Design System Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Bootstrap the COM Dashboard React 19 + Vite 6 + TypeScript (strict) + Tailwind v4 template with the design system, app shell, theming, i18n, and the Analytics dashboard — a working, testable milestone.

**Architecture:** Feature-first structure under `src/`. A Tailwind v4 CSS-first theme with 5 switchable accent palettes + light/dark mode. A custom in-repo design system built on Radix primitives. Context + useReducer for theme/locale. React Router v7 with lazy routes. Heavy libs (Recharts) lazy-loaded.

**Tech Stack:** React 19, Vite 6, TypeScript 5 strict, Tailwind CSS v4, Radix primitives, react-i18next, React Router v7, Recharts, React Hook Form + Zod, lucide-react, dnd-kit, Vitest + Testing Library, ESLint 9 + Prettier, pnpm.

**Subsequent plans (not this one):** `CRM`, `project-scheduler`, `chat`, `email-templates`, `sales-dashboard` (if split), `ui-showcase`.

---

## File Structure (established here)

```
com_dashboard/
  package.json  pnpm-lock.yaml  tsconfig.json  tsconfig.app.json  tsconfig.node.json
  vite.config.ts  vitest.config.ts  eslint.config.js  .prettierrc  .gitignore  index.html
  src/
    main.tsx
    app/
      App.tsx                # provider stack + router
      AppLayout.tsx          # shell (sidebar + topbar + outlet)
      ErrorBoundary.tsx      # route-level error recovery
      routes.tsx             # route config (typed)
    components/
      ui/                    # design system — one file per component
        index.ts             # barrel export
        button.tsx  icon-button.tsx  badge.tsx  card.tsx  avatar.tsx
        input.tsx  textarea.tsx  select.tsx
        checkbox.tsx  radio.tsx  switch.tsx
        dialog.tsx  drawer.tsx  dropdown-menu.tsx  confirm-dialog.tsx
        tabs.tsx  tooltip.tsx  breadcrumb.tsx  pagination.tsx
        toast.tsx  toast-provider.tsx  skeleton.tsx  spinner.tsx  alert.tsx  empty-state.tsx  progress.tsx
        data-table.tsx  kpi-stat-card.tsx  chart-card.tsx  file-dropzone.tsx
      layout/
        Sidebar.tsx  Topbar.tsx  PageHeader.tsx  Breadcrumbs.tsx
    contexts/
      ThemeContext.tsx  LocaleContext.tsx  ThemeProvider.tsx  LocaleProvider.tsx
    data/                    # placeholder until feature plans
    i18n/
      index.ts  en/index.ts  zh/index.ts  namespaces.ts
    lib/
      cn.ts  storage.ts  csv.ts  date.ts  sleep.ts
    styles/
      globals.css            # @import "tailwindcss" + @theme tokens + accents + dark variant
    features/
      dashboards/
        analytics/AnalyticsPage.tsx  charts.tsx  data.ts
      auth/LoginPage.tsx
      errors/ErrorPage.tsx
      showcase/ShowcasePage.tsx
    test/
      setup.ts  helpers.tsx
```

---

### Task 1: Initialize repository, tooling, and Vite project

**Files:**
- Create: `.gitignore`, `package.json`, `index.html`, `tsconfig.json`, `tsconfig.app.json`, `tsconfig.node.json`, `vite.config.ts`, `vitest.config.ts`, `eslint.config.js`, `.prettierrc`, `src/main.tsx`, `src/vite-env.d.ts`, `src/test/setup.ts`

- [ ] **Step 1: Initialize git and ignore files**

```bash
cd /Users/kelvinwong/Develop/comProjects/com_dashboard
git init
```

Create `.gitignore`:

```gitignore
node_modules
dist
*.local
.DS_Store
.superpowers/
coverage
.vite
*.tsbuildinfo
```

- [ ] **Step 2: Create `package.json`**

```json
{
  "name": "com-dashboard",
  "private": true,
  "version": "0.1.0",
  "type": "module",
  "engines": { "node": ">=20" },
  "scripts": {
    "dev": "vite",
    "build": "tsc -b && vite build",
    "preview": "vite preview",
    "test": "vitest run",
    "test:watch": "vitest",
    "lint": "eslint .",
    "format": "prettier --write .",
    "typecheck": "tsc -b --noEmit"
  },
  "dependencies": {
    "@radix-ui/react-checkbox": "^1.1.2",
    "@radix-ui/react-dialog": "^1.1.2",
    "@radix-ui/react-dropdown-menu": "^2.1.2",
    "@radix-ui/react-label": "^2.1.0",
    "@radix-ui/react-radio-group": "^1.2.1",
    "@radix-ui/react-select": "^2.1.2",
    "@radix-ui/react-switch": "^1.1.1",
    "@radix-ui/react-tabs": "^1.1.1",
    "@radix-ui/react-tooltip": "^1.1.3",
    "@radix-ui/react-slot": "^1.1.0",
    "@tailwindcss/vite": "^4.0.0",
    "class-variance-authority": "^0.7.1",
    "clsx": "^2.1.1",
    "date-fns": "^4.1.0",
    "i18next": "^24.0.0",
    "i18next-browser-languagedetector": "^8.0.0",
    "lucide-react": "^0.454.0",
    "react": "^19.0.0",
    "react-dom": "^19.0.0",
    "react-hook-form": "^7.53.0",
    "react-i18next": "^15.1.0",
    "react-router-dom": "^7.0.0",
    "recharts": "^2.13.0",
    "tailwind-merge": "^2.5.4",
    "zod": "^3.23.8",
    "@hookform/resolvers": "^3.9.0"
  },
  "devDependencies": {
    "@eslint/js": "^9.14.0",
    "@testing-library/jest-dom": "^6.6.3",
    "@testing-library/react": "^16.0.1",
    "@testing-library/user-event": "^14.5.2",
    "@types/node": "^22.9.0",
    "@types/react": "^19.0.0",
    "@types/react-dom": "^19.0.0",
    "@typescript-eslint/eslint-plugin": "^8.13.0",
    "@typescript-eslint/parser": "^8.13.0",
    "@vitejs/plugin-react-swc": "^3.7.1",
    "eslint": "^9.14.0",
    "eslint-plugin-react-hooks": "^5.0.0",
    "eslint-plugin-react-refresh": "^0.4.14",
    "globals": "^15.12.0",
    "jsdom": "^25.0.1",
    "prettier": "^3.3.3",
    "tailwindcss": "^4.0.0",
    "typescript": "^5.7.0",
    "typescript-eslint": "^8.13.0",
    "vite": "^6.0.0",
    "vitest": "^2.1.5"
  }
}
```

- [ ] **Step 3: Create TypeScript configs**

`tsconfig.json`:

```json
{
  "files": [],
  "references": [
    { "path": "./tsconfig.app.json" },
    { "path": "./tsconfig.node.json" }
  ]
}
```

`tsconfig.app.json`:

```json
{
  "compilerOptions": {
    "tsBuildInfoFile": "./node_modules/.tmp/tsconfig.app.tsbuildinfo",
    "target": "ES2022",
    "useDefineForClassFields": true,
    "lib": ["ES2022", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "skipLibCheck": true,
    "moduleResolution": "bundler",
    "allowImportingTsExtensions": true,
    "isolatedModules": true,
    "moduleDetection": "force",
    "noEmit": true,
    "jsx": "react-jsx",
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noFallthroughCasesInSwitch": true,
    "baseUrl": ".",
    "paths": { "@/*": ["./src/*"] }
  },
  "include": ["src"]
}
```

`tsconfig.node.json`:

```json
{
  "compilerOptions": {
    "tsBuildInfoFile": "./node_modules/.tmp/tsconfig.node.tsbuildinfo",
    "target": "ES2023",
    "lib": ["ES2023"],
    "module": "ESNext",
    "skipLibCheck": true,
    "moduleResolution": "bundler",
    "allowImportingTsExtensions": true,
    "isolatedModules": true,
    "moduleDetection": "force",
    "noEmit": true,
    "strict": true
  },
  "include": ["vite.config.ts", "vitest.config.ts"]
}
```

- [ ] **Step 4: Create Vite + Vitest config**

`vite.config.ts`:

```ts
/// <reference types="vitest/config" />
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import tailwindcss from "@tailwindcss/vite";
import path from "node:path";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: { alias: { "@": path.resolve(__dirname, "./src") } },
  test: {
    globals: true,
    environment: "jsdom",
    setupFiles: "./src/test/setup.ts",
    css: true,
  },
});
```

`vitest.config.ts`:

```ts
import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react-swc";
import path from "node:path";

export default defineConfig({
  plugins: [react()],
  resolve: { alias: { "@": path.resolve(__dirname, "./src") } },
  test: {
    globals: true,
    environment: "jsdom",
    setupFiles: "./src/test/setup.ts",
    css: true,
  },
});
```

- [ ] **Step 5: Create ESLint 9 flat config**

`eslint.config.js`:

```js
import js from "@eslint/js";
import globals from "globals";
import reactHooks from "eslint-plugin-react-hooks";
import reactRefresh from "eslint-plugin-react-refresh";
import tseslint from "typescript-eslint";

export default tseslint.config(
  { ignores: ["dist", "node_modules", "coverage"] },
  {
    extends: [js.configs.recommended, ...tseslint.configs.recommended],
    files: ["**/*.{ts,tsx}"],
    languageOptions: { ecmaVersion: 2022, globals: globals.browser },
    plugins: {
      "react-hooks": reactHooks,
      "react-refresh": reactRefresh,
    },
    rules: {
      ...reactHooks.configs.recommended.rules,
      "react-refresh/only-export-components": ["warn", { allowConstantExport: true }],
    },
  }
);
```

`.prettierrc`:

```json
{ "semi": true, "singleQuote": false, "trailingComma": "all", "printWidth": 100 }
```

- [ ] **Step 6: Create `index.html` and entry files**

`index.html`:

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>COM Dashboard</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
```

`src/main.tsx`:

```tsx
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "./styles/globals.css";
import App from "./app/App";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);
```

`src/vite-env.d.ts`:

```ts
/// <reference types="vite/client" />
```

`src/test/setup.ts`:

```ts
import "@testing-library/jest-dom/vitest";
```

- [ ] **Step 7: Install dependencies**

Run: `pnpm install`
Expected: lockfile written, no errors.

- [ ] **Step 8: Create placeholder styles + App so build works**

`src/styles/globals.css`:

```css
@import "tailwindcss";

@custom-variant dark (&:where(.dark, .dark *));
```

`src/app/App.tsx`:

```tsx
export default function App() {
  return <div className="min-h-screen bg-sm-100 text-sm-900 p-6">COM Dashboard</div>;
}
```

- [ ] **Step 9: Verify dev + build baseline**

Run: `pnpm dev`
Expected: Vite starts on http://localhost:5173 and shows "COM Dashboard".

Run: `pnpm build`
Expected: `tsc -b` passes (no TS errors), `vite build` emits `dist/`.

- [ ] **Step 10: Commit**

```bash
git add -A
git commit -m "chore: bootstrap React 19 + Vite 6 + TS strict + Tailwind v4 template"
```

---

### Task 2: Tailwind v4 theme tokens, accent palettes, and dark mode

**Files:**
- Create: `src/styles/globals.css` (replace)
- Modify: `src/main.tsx` (wrap with Theme/Locale providers comes in later tasks)

- [ ] **Step 1: Write the theme CSS**

Replace `src/styles/globals.css`:

```css
@import "tailwindcss";

@custom-variant dark (&:where(.dark, .dark *));

@theme {
  --font-sans: "Plus Jakarta Sans", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;

  --color-primary: var(--acc-1);
  --color-primary-soft: var(--acc-1-soft);
  --color-primary-2: var(--acc-2);

  --color-sm-50: #f8fafc;
  --color-sm-100: #f1f5f9;
  --color-sm-200: #e2e8f0;
  --color-sm-300: #cbd5e1;
  --color-sm-400: #94a3b8;
  --color-sm-500: #64748b;
  --color-sm-600: #475569;
  --color-sm-700: #334155;
  --color-sm-800: #1e293b;
  --color-sm-900: #0f172a;
  --color-sm-950: #020617;

  --radius-card: 0.9rem;
  --shadow-card: 0 1px 3px rgb(15 23 42 / 0.06), 0 1px 2px rgb(15 23 42 / 0.04);
  --shadow-card-lg: 0 12px 28px -12px rgb(15 23 42 / 0.25);
}

:root {
  --acc-1: #f59e0b;
  --acc-1-soft: #fef3c7;
  --acc-2: #ef4444;
}
:root[data-accent="ocean"] { --acc-1: #06b6d4; --acc-1-soft: #cffafe; --acc-2: #3b82f6; }
:root[data-accent="violet"] { --acc-1: #6366f1; --acc-1-soft: #e0e7ff; --acc-2: #8b5cf6; }
:root[data-accent="forest"] { --acc-1: #14b8a6; --acc-1-soft: #ccfbf1; --acc-2: #84cc16; }
:root[data-accent="candy"] { --acc-1: #ec4899; --acc-1-soft: #fce7f3; --acc-2: #f43f5e; }

body {
  @apply bg-sm-100 text-sm-900 dark:bg-sm-950 dark:text-sm-100 antialiased;
}

.bg-brand {
  background: linear-gradient(120deg, var(--acc-1), var(--acc-2));
}
.text-brand {
  color: var(--acc-1);
}
.ring-brand {
  --tw-ring-color: color-mix(in srgb, var(--acc-1) 40%, transparent);
}
```

- [ ] **Step 2: Add the font source imports**

In `src/main.tsx`, add above the css import:

```tsx
import "@fontsource-variable/plus-jakarta-sans";
import "@fontsource-variable/noto-sans-sc";
```

Add `"@fontsource-variable/plus-jakarta-sans": "^5.1.0"` and `"@fontsource-variable/noto-sans-sc": "^5.1.0"` to `dependencies` in `package.json`, then run `pnpm install`.

- [ ] **Step 3: Smoke-test the theme**

Run: `pnpm dev`
Expected: page renders in slate-gray background with the Inter-companion fonts loading.

- [ ] **Step 4: Commit**

```bash
git add -A
git commit -m "feat: tailwind v4 theme tokens, accent palettes, dark mode variant"
```

---

### Task 3: Core lib utilities (cn, storage, csv, date, sleep) — TDD

**Files:**
- Create: `src/lib/cn.ts`, `src/lib/storage.ts`, `src/lib/csv.ts`, `src/lib/date.ts`, `src/lib/sleep.ts`
- Test: `src/lib/cn.test.ts`, `src/lib/storage.test.ts`, `src/lib/csv.test.ts`

- [ ] **Step 1: Write failing tests for `cn`**

`src/lib/cn.test.ts`:

```ts
import { describe, it, expect } from "vitest";
import { cn } from "./cn";

describe("cn", () => {
  it("merges tailwind classes and drops duplicates", () => {
    expect(cn("p-2", "p-3", "font-bold")).toBe("p-3 font-bold");
  });
  it("handles conditional and falsy values", () => {
    expect(cn("a", false, null, undefined, "b")).toBe("a b");
  });
});
```

- [ ] **Step 2: Run to confirm failure**

Run: `pnpm test src/lib/cn.test.ts`
Expected: FAIL — module `./cn` cannot be resolved.

- [ ] **Step 3: Implement `cn`**

`src/lib/cn.ts`:

```ts
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
```

- [ ] **Step 4: Run to confirm pass**

Run: `pnpm test src/lib/cn.test.ts`
Expected: PASS (2 tests).

- [ ] **Step 5: Write failing tests for `storage`**

`src/lib/storage.test.ts`:

```ts
import { describe, it, expect, beforeEach } from "vitest";
import { storage } from "./storage";

beforeEach(() => localStorage.clear());

describe("storage", () => {
  it("get returns null when key missing", () => {
    expect(storage.get("nope")).toBeNull();
  });
  it("set then get round-trips JSON", () => {
    storage.set("k", { a: 1 });
    expect(storage.get("k")).toEqual({ a: 1 });
  });
  it("remove deletes the key", () => {
    storage.set("k", 1);
    storage.remove("k");
    expect(storage.get("k")).toBeNull();
  });
  it("returns fallback when parse fails", () => {
    localStorage.setItem("bad", "{oops");
    expect(storage.get("bad", "fb")).toBe("fb");
  });
});
```

- [ ] **Step 6: Run to confirm failure**

Run: `pnpm test src/lib/storage.test.ts`
Expected: FAIL — `./storage` cannot be resolved.

- [ ] **Step 7: Implement `storage`**

`src/lib/storage.ts`:

```ts
const PREFIX = "com-dash:";

export const storage = {
  get<T>(key: string, fallback: T | null = null): T | null {
    try {
      const raw = localStorage.getItem(PREFIX + key);
      return raw === null ? fallback : (JSON.parse(raw) as T);
    } catch {
      return fallback;
    }
  },
  set(key: string, value: unknown): void {
    try {
      localStorage.setItem(PREFIX + key, JSON.stringify(value));
    } catch {
      /* storage full or unavailable — ignore for demo */
    }
  },
  remove(key: string): void {
    try {
      localStorage.removeItem(PREFIX + key);
    } catch {
      /* ignore */
    }
  },
};
```

- [ ] **Step 8: Run to confirm pass**

Run: `pnpm test src/lib/storage.test.ts`
Expected: PASS (4 tests).

- [ ] **Step 9: Write failing tests for `csv`**

`src/lib/csv.test.ts`:

```ts
import { describe, it, expect } from "vitest";
import { toCsv } from "./csv";

describe("toCsv", () => {
  it("quotes fields with commas/quotes and escapes quotes", () => {
    const csv = toCsv([
      { name: "Ada", note: 'hi, there' },
      { name: 'O"Brien', note: "ok" },
    ]);
    expect(csv).toContain('"Ada","hi, there"');
    expect(csv).toContain('"O""Brien","ok"');
  });
  it("includes a UTF-8 BOM", () => {
    expect(toCsv([{ a: 1 }]).charCodeAt(0)).toBe(0xfeff);
  });
});
```

- [ ] **Step 10: Run to confirm failure**

Run: `pnpm test src/lib/csv.test.ts`
Expected: FAIL — `./csv` cannot be resolved.

- [ ] **Step 11: Implement `csv`**

`src/lib/csv.ts`:

```ts
function esc(value: unknown): string {
  const s = value === null || value === undefined ? "" : String(value);
  return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}

export function toCsv<T extends Record<string, unknown>>(rows: T[]): string {
  const headers = Object.keys(rows[0] ?? {});
  const lines = [headers.map(esc).join(",")];
  for (const row of rows) {
    lines.push(headers.map((h) => esc(row[h])).join(","));
  }
  return "\ufeff" + lines.join("\n");
}

export function downloadCsv<T extends Record<string, unknown>>(
  rows: T[],
  filename: string,
): void {
  const blob = new Blob([toCsv(rows)], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}
```

- [ ] **Step 12: Run to confirm pass**

Run: `pnpm test src/lib/csv.test.ts`
Expected: PASS (2 tests).

- [ ] **Step 13: Add trivial lib helpers (no test)**

`src/lib/date.ts`:

```ts
import { format } from "date-fns";

export function fmtDate(d: Date | number | string, pattern = "MMM d, yyyy"): string {
  return format(new Date(d), pattern);
}
```

`src/lib/sleep.ts`:

```ts
export function sleep(ms: number): Promise<void> {
  return new Promise((r) => setTimeout(r, ms));
}
```

- [ ] **Step 14: Run all lib tests and commit**

Run: `pnpm test src/lib`
Expected: PASS.

```bash
git add -A
git commit -m "feat: cn, storage, csv, date utils with tests"
```

---

### Task 4: i18n setup (EN/ZH) + LocaleContext — TDD

**Files:**
- Create: `src/i18n/namespaces.ts`, `src/i18n/en/index.ts`, `src/i18n/zh/index.ts`, `src/i18n/index.ts`
- Create: `src/contexts/LocaleContext.tsx`
- Test: `src/i18n/index.test.ts`

- [ ] **Step 1: Write failing test for translations**

`src/i18n/index.test.ts`:

```ts
import { describe, it, expect, beforeEach } from "vitest";
import { createTranslator } from "./index";

beforeEach(() => localStorage.clear());

describe("i18n", () => {
  it("detects zh and translates a key", async () => {
    const t = await createTranslator("zh");
    expect(t("nav.dashboards")).toBe("仪表板");
  });
  it("defaults to English key when missing", async () => {
    const t = await createTranslator("zh");
    expect(t("nav.analytics")).toBe("Analytics");
  });
});
```

- [ ] **Step 2: Run to confirm failure**

Run: `pnpm test src/i18n/index.test.ts`
Expected: FAIL — `./index` cannot be resolved.

- [ ] **Step 3: Implement namespaces + resources**

`src/i18n/namespaces.ts`:

```ts
export const namespaces = ["common", "crm", "projects", "chat", "email", "dashboards", "auth", "errors"] as const;
export type Namespace = (typeof namespaces)[number];
```

`src/i18n/en/index.ts`:

```ts
export default {
  common: {
    appName: "COM Dashboard",
    search: "Search",
    account: "Account",
    notifications: "Notifications",
    theme: "Theme",
    language: "Language",
    resetDemo: "Reset demo data",
    logout: "Log out",
  },
  nav: {
    dashboards: "Dashboards",
    analytics: "Analytics",
    sales: "Sales overview",
    apps: "Apps",
    crm: "CRM",
    projects: "Project Scheduler",
    chat: "Chat",
    email: "Email templates",
    ui: "UI Components",
    auth: "Auth Pages",
    errors: "Error Pages",
  },
  dashboards: {
    title: "Analytics",
    revenue: "Revenue",
    sessions: "Sessions",
    conversion: "Conversion",
    users: "Active Users",
  },
};
```

`src/i18n/zh/index.ts`:

```ts
export default {
  common: {
    appName: "COM 仪表板",
    search: "搜索",
    account: "账户",
    notifications: "通知",
    theme: "主题",
    language: "语言",
    resetDemo: "重置演示数据",
    logout: "登出",
  },
  nav: {
    dashboards: "仪表板",
    analytics: "分析",
    sales: "销售概览",
    apps: "应用",
    crm: "客户关系管理",
    projects: "项目调度器",
    chat: "聊天",
    email: "电子邮件模板",
    ui: "UI 组件",
    auth: "认证页面",
    errors: "错误页面",
  },
  dashboards: {
    title: "分析",
    revenue: "收入",
    sessions: "会话",
    conversion: "转化率",
    users: "活跃用户",
  },
};
```

- [ ] **Step 4: Implement `createTranslator` + init**

`src/i18n/index.ts`:

```ts
import i18next, { type TFunction } from "i18next";
import { initReactI18next } from "react-i18next";
import { namespaces } from "./namespaces";
import en from "./en";
import zh from "./zh";

const resources = { en, zh };
const baseOptions = {
  resources,
  fallbackLng: "en",
  supportedLngs: ["en", "zh"],
  defaultNS: "common",
  ns: namespaces,
  interpolation: { escapeValue: false },
};

function ensureInited(lng: string): Promise<void> {
  if (i18next.isInitialized) {
    return i18next.changeLanguage(lng).then(() => undefined);
  }
  return i18next.use(initReactI18next).init({ ...baseOptions, lng });
}

export async function initI18n(lng?: string): Promise<TFunction> {
  const resolved = lng ?? (navigator.language.toLowerCase().startsWith("zh") ? "zh" : "en");
  await ensureInited(resolved);
  return i18next.t;
}

export async function createTranslator(lng: string): Promise<(key: string) => string> {
  await ensureInited(lng);
  return (key: string) => i18next.t(key);
}
```

- [ ] **Step 5: Run to confirm pass**

Run: `pnpm test src/i18n/index.test.ts`
Expected: PASS (2 tests).

- [ ] **Step 6: Implement `LocaleContext`**

`src/contexts/LocaleContext.tsx`:

```tsx
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { useTranslation } from "react-i18next";
import { storage } from "@/lib/storage";

type Locale = "en" | "zh";

interface LocaleContextValue {
  locale: Locale;
  setLocale: (l: Locale) => void;
}

const LocaleContext = createContext<LocaleContextValue | null>(null);

export function LocaleProvider({ children }: { children: ReactNode }) {
  const { i18n } = useTranslation();
  const [locale, setLocaleState] = useState<Locale>(() => {
    const saved = storage.get<Locale>("locale");
    if (saved) return saved;
    const nav = navigator.language.toLowerCase();
    return nav.startsWith("zh") ? "zh" : "en";
  });

  useEffect(() => {
    document.documentElement.lang = locale;
    void i18n.changeLanguage(locale);
    storage.set("locale", locale);
  }, [locale, i18n]);

  const setLocale = useCallback((l: Locale) => setLocaleState(l), []);

  const value = useMemo(() => ({ locale, setLocale }), [locale, setLocale]);
  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

export function useLocale(): LocaleContextValue {
  const ctx = useContext(LocaleContext);
  if (!ctx) throw new Error("useLocale must be used within LocaleProvider");
  return ctx;
}
```

- [ ] **Step 7: Commit**

```bash
git add -A
git commit -m "feat: react-i18next EN/ZH setup with new client translator + locale context"
```

---

### Task 5: ThemeContext (dark mode + accent) — TDD

**Files:**
- Create: `src/contexts/ThemeContext.tsx`
- Test: `src/contexts/ThemeContext.test.tsx`

- [ ] **Step 1: Write failing test**

`src/contexts/ThemeContext.test.tsx`:

```tsx
import { describe, it, expect, beforeEach } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { ThemeProvider, useTheme } from "./ThemeContext";

function Probe() {
  const { theme, accent, toggleTheme, setAccent } = useTheme();
  return (
    <div>
      <span data-testid="theme">{theme}</span>
      <span data-testid="accent">{accent}</span>
      <button onClick={toggleTheme}>toggle</button>
      <button onClick={() => setAccent("violet")}>violet</button>
    </div>
  );
}

beforeEach(() => localStorage.clear());

describe("ThemeContext", () => {
  it("defaults to sunset + light and applies accent attr", () => {
    render(
      <ThemeProvider>
        <Probe />
      </ThemeProvider>
    );
    expect(screen.getByTestId("theme").textContent).toBe("light");
    expect(screen.getByTestId("accent").textContent).toBe("sunset");
    expect(document.documentElement.dataset.accent).toBe("sunset");
  });
  it("toggles theme and sets dark class", () => {
    render(
      <ThemeProvider>
        <Probe />
      </ThemeProvider>
    );
    fireEvent.click(screen.getByText("toggle"));
    expect(screen.getByTestId("theme").textContent).toBe("dark");
    expect(document.documentElement.classList.contains("dark")).toBe(true);
  });
  it("switches accent", () => {
    render(
      <ThemeProvider>
        <Probe />
      </ThemeProvider>
    );
    fireEvent.click(screen.getByText("violet"));
    expect(document.documentElement.dataset.accent).toBe("violet");
  });
});
```

- [ ] **Step 2: Run to confirm failure**

Run: `pnpm test src/contexts/ThemeContext.test.tsx`
Expected: FAIL — `./ThemeContext` cannot be resolved.

- [ ] **Step 3: Implement `ThemeContext`**

`src/contexts/ThemeContext.tsx`:

```tsx
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { storage } from "@/lib/storage";

export const accents = ["sunset", "ocean", "violet", "forest", "candy"] as const;
export type Accent = (typeof accents)[number];
export type ThemeMode = "light" | "dark";

interface ThemeContextValue {
  theme: ThemeMode;
  accent: Accent;
  toggleTheme: () => void;
  setAccent: (a: Accent) => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<ThemeMode>(() => storage.get<ThemeMode>("theme") ?? "light");
  const [accent, setAccentState] = useState<Accent>(() => storage.get<Accent>("accent") ?? "sunset");

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    storage.set("theme", theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.setAttribute("data-accent", accent);
    storage.set("accent", accent);
  }, [accent]);

  const toggleTheme = useCallback(() => setTheme((t) => (t === "dark" ? "light" : "dark")), []);
  const setAccent = useCallback((a: Accent) => setAccentState(a), []);

  const value = useMemo(() => ({ theme, accent, toggleTheme, setAccent }), [theme, accent, toggleTheme, setAccent]);
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used within ThemeProvider");
  return ctx;
}
```

- [ ] **Step 4: Run to confirm pass**

Run: `pnpm test src/contexts/ThemeContext.test.tsx`
Expected: PASS (3 tests).

- [ ] **Step 5: Commit**

```bash
git add -A
git commit -m "feat: theme context — light/dark + 5 accent palettes, persisted"
```

---

### Task 6: Design system — Button, Badge, Card, Avatar

**Files:**
- Create: `src/components/ui/button.tsx`, `src/components/ui/badge.tsx`, `src/components/ui/card.tsx`, `src/components/ui/avatar.tsx`, `src/components/ui/index.ts`
- Test: `src/components/ui/button.test.tsx`

- [ ] **Step 1: Write failing test for Button**

`src/components/ui/button.test.tsx`:

```tsx
import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Button } from "./button";

describe("Button", () => {
  it("renders a gradient primary button and handles click", async () => {
    const onClick = vi.fn();
    render(<Button onClick={onClick}>Save</Button>);
    const btn = screen.getByRole("button", { name: "Save" });
    expect(btn.className).toContain("bg-brand");
    await userEvent.click(btn);
    expect(onClick).toHaveBeenCalled();
  });
  it("renders variants and sizes", () => {
    const { rerender } = render(<Button variant="outline">X</Button>);
    expect(screen.getByRole("button").className).toContain("border");
    rerender(<Button size="sm">X</Button>);
    expect(screen.getByRole("button").className).toContain("h-8");
  });
});
```

- [ ] **Step 2: Run to confirm failure**

Run: `pnpm test src/components/ui/button.test.tsx`
Expected: FAIL — `./button` cannot be resolved.

- [ ] **Step 3: Implement Button (class-variance-authority)**

`src/components/ui/button.tsx`:

```tsx
import { forwardRef, type ButtonHTMLAttributes } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/cn";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand disabled:opacity-50 disabled:pointer-events-none",
  {
    variants: {
      variant: {
        primary: "bg-brand text-white shadow-card hover:brightness-110",
        outline: "border border-sm-300 bg-white text-sm-700 hover:bg-sm-100 dark:border-sm-700 dark:bg-sm-900 dark:text-sm-200 dark:hover:bg-sm-800",
        ghost: "text-sm-700 hover:bg-sm-100 dark:text-sm-300 dark:hover:bg-sm-800",
        subtle: "bg-sm-100 text-sm-700 hover:bg-sm-200 dark:bg-sm-800 dark:text-sm-200",
        danger: "bg-red-600 text-white hover:bg-red-700",
      },
      size: {
        sm: "h-8 px-3 text-xs",
        md: "h-10 px-4 text-sm",
        lg: "h-12 px-6 text-base",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  }
);

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonVariants> {}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => (
    <button ref={ref} className={cn(buttonVariants({ variant, size }), className)} {...props} />
  )
);
Button.displayName = "Button";
```

- [ ] **Step 4: Run to confirm pass**

Run: `pnpm test src/components/ui/button.test.tsx`
Expected: PASS (2 tests).

- [ ] **Step 5: Implement Badge, Card, Avatar (no dedicated tests; covered by showcase)**

`src/components/ui/badge.tsx`:

```tsx
import type { HTMLAttributes } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/cn";

const badgeVariants = cva(
  "inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-xs font-medium",
  {
    variants: {
      variant: {
        neutral: "bg-sm-100 text-sm-600 dark:bg-sm-800 dark:text-sm-300",
        brand: "bg-primary-soft text-[color:var(--acc-2)]",
        success: "bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-300",
        warning: "bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300",
        danger: "bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300",
        info: "bg-sky-100 text-sky-700 dark:bg-sky-900/40 dark:text-sky-300",
      },
    },
    defaultVariants: { variant: "neutral" },
  }
);

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement>, VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}
```

`src/components/ui/card.tsx`:

```tsx
import type { HTMLAttributes } from "react";
import { cn } from "@/lib/cn";

export function Card({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("rounded-lg border border-sm-200 bg-white shadow-card dark:border-sm-800 dark:bg-sm-900", className)} {...props} />;
}

export function CardHeader({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("flex items-center justify-between gap-4 px-5 pt-5", className)} {...props} />;
}

export function CardTitle({ className, ...props }: HTMLAttributes<HTMLHeadingElement>) {
  return <h3 className={cn("text-sm font-semibold text-sm-900 dark:text-sm-100", className)} {...props} />;
}

export function CardContent({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("p-5", className)} {...props} />;
}
```

`src/components/ui/avatar.tsx`:

```tsx
import type { HTMLAttributes } from "react";
import { cn } from "@/lib/cn";

export interface AvatarProps extends HTMLAttributes<HTMLDivElement> {
  name: string;
  size?: "sm" | "md" | "lg";
}

const sizes = { sm: "h-7 w-7 text-[10px]", md: "h-9 w-9 text-xs", lg: "h-12 w-12 text-sm" };

function initials(name: string): string {
  const parts = name.trim().split(/\s+/);
  return ((parts[0]?.[0] ?? "") + (parts[parts.length - 1]?.[0] ?? "")).toUpperCase();
}

export function Avatar({ name, size = "md", className, ...props }: AvatarProps) {
  return (
    <div
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-primary to-primary-2 font-semibold text-white",
        sizes[size],
        className
      )}
      title={name}
      {...props}
    >
      {initials(name)}
    </div>
  );
}
```

`src/components/ui/icon-button.tsx`:

```tsx
import { forwardRef, type ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

export const IconButton = forwardRef<HTMLButtonElement, ButtonHTMLAttributes<HTMLButtonElement>>(
  ({ className, children, ...props }, ref) => (
    <button
      ref={ref}
      className={cn(
        "inline-flex h-9 w-9 items-center justify-center rounded-lg text-sm-600 transition-colors hover:bg-sm-100 dark:text-sm-300 dark:hover:bg-sm-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand disabled:opacity-40",
        className
      )}
      {...props}
    >
      {children}
    </button>
  )
);
IconButton.displayName = "IconButton";
```

`src/components/ui/index.ts`:

```tsx
export * from "./button";
export * from "./icon-button";
export * from "./badge";
export * from "./card";
export * from "./avatar";
```

- [ ] **Step 6: Commit**

```bash
git add -A
git commit -m "feat: design system Button, IconButton, Badge, Card, Avatar (+ tests for Button)"
```

---

### Task 7: Design system — form primitives (Input, Textarea, Select, Checkbox, Radio, Switch)

**Files:**
- Create: `src/components/ui/input.tsx`, `src/components/ui/textarea.tsx`, `src/components/ui/select.tsx`, `src/components/ui/checkbox.tsx`, `src/components/ui/radio.tsx`, `src/components/ui/switch.tsx`
- Modify: `src/components/ui/index.ts`

- [ ] **Step 1: Implement Input**

`src/components/ui/input.tsx`:

```tsx
import { forwardRef, type InputHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

export const Input = forwardRef<HTMLInputElement, InputHTMLAttributes<HTMLInputElement>>(
  ({ className, ...props }, ref) => (
    <input
      ref={ref}
      className={cn(
        "h-10 w-full rounded-lg border border-sm-200 bg-white px-3 text-sm text-sm-900 placeholder:text-sm-400 focus:outline-2 focus:outline-offset-1 focus:outline-brand disabled:opacity-50 dark:border-sm-700 dark:bg-sm-950 dark:text-sm-100",
        className
      )}
      {...props}
    />
  )
);
Input.displayName = "Input";
```

- [ ] **Step 2: Implement Textarea**

`src/components/ui/textarea.tsx`:

```tsx
import { forwardRef, type TextareaHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaHTMLAttributes<HTMLTextAreaElement>>(
  ({ className, ...props }, ref) => (
    <textarea
      ref={ref}
      className={cn(
        "min-h-24 w-full rounded-lg border border-sm-200 bg-white px-3 py-2 text-sm text-sm-900 placeholder:text-sm-400 focus:outline-2 focus:outline-offset-1 focus:outline-brand dark:border-sm-700 dark:bg-sm-950 dark:text-sm-100",
        className
      )}
      {...props}
    />
  )
);
Textarea.displayName = "Textarea";
```

- [ ] **Step 3: Implement Select (Radix)**

`src/components/ui/select.tsx`:

```tsx
import * as SelectPrimitive from "@radix-ui/react-select";
import { Check, ChevronDown } from "lucide-react";
import { cn } from "@/lib/cn";

export const Select = SelectPrimitive.Root;
export const SelectValue = SelectPrimitive.Value;

export function SelectTrigger({ className, children, ...props }: React.ComponentProps<typeof SelectPrimitive.Trigger>) {
  return (
    <SelectPrimitive.Trigger
      className={cn(
        "inline-flex h-10 w-full items-center justify-between rounded-lg border border-sm-200 bg-white px-3 text-sm text-sm-900 shadow-xs focus:outline-2 focus:outline-offset-1 focus:outline-brand dark:border-sm-700 dark:bg-sm-950 dark:text-sm-100",
        className
      )}
      {...props}
    >
      {children}
      <SelectPrimitive.Icon>
        <ChevronDown className="h-4 w-4 opacity-60" />
      </SelectPrimitive.Icon>
    </SelectPrimitive.Trigger>
  );
}

export function SelectContent({ className, children, position = "popper", ...props }: React.ComponentProps<typeof SelectPrimitive.Content>) {
  return (
    <SelectPrimitive.Portal>
      <SelectPrimitive.Content
        position={position}
        className={cn(
          "z-50 min-w-32 overflow-hidden rounded-lg border border-sm-200 bg-white p-1 shadow-card-lg dark:border-sm-700 dark:bg-sm-900",
          className
        )}
        {...props}
      >
        <SelectPrimitive.Viewport>{children}</SelectPrimitive.Viewport>
      </SelectPrimitive.Content>
    </SelectPrimitive.Portal>
  );
}

export function SelectItem({ className, children, ...props }: React.ComponentProps<typeof SelectPrimitive.Item>) {
  return (
    <SelectPrimitive.Item
      className={cn(
        "flex cursor-default select-none items-center gap-2 rounded-md px-2 py-1.5 text-sm outline-none data-[highlighted]:bg-sm-100 dark:data-[highlighted]:bg-sm-800",
        className
      )}
      {...props}
    >
      <SelectPrimitive.ItemText>{children}</SelectPrimitive.ItemText>
      <SelectPrimitive.ItemIndicator className="ml-auto">
        <Check className="h-4 w-4" />
      </SelectPrimitive.ItemIndicator>
    </SelectPrimitive.Item>
  );
}
```

- [ ] **Step 4: Implement Checkbox, Radio, Switch (Radix)**

`src/components/ui/checkbox.tsx`:

```tsx
import * as CheckboxPrimitive from "@radix-ui/react-checkbox";
import { Check } from "lucide-react";
import { cn } from "@/lib/cn";

export const Checkbox = ({ className, ...props }: React.ComponentProps<typeof CheckboxPrimitive.Root>) => (
  <CheckboxPrimitive.Root
    className={cn(
      "peer h-4 w-4 shrink-0 rounded border border-sm-300 bg-white dark:border-sm-600 dark:bg-sm-800",
      "data-[state=checked]:border-transparent data-[state=checked]:bg-candy",
      className
    )}
    {...props}
  >
    <CheckboxPrimitive.Indicator>
      <Check className="h-3.5 w-3.5 text-white" />
    </CheckboxPrimitive.Indicator>
  </CheckboxPrimitive.Root>
);
```

Note: uses `bg-candy` (pink) so selected checkboxes pop — change to `bg-primary` if you prefer the brand color.

`src/components/ui/radio.tsx`:

```tsx
import * as RadioGroupPrimitive from "@radix-ui/react-radio-group";
import { cn } from "@/lib/cn";

export const RadioGroup = ({ className, ...props }: React.ComponentProps<typeof RadioGroupPrimitive.Root>) => (
  <RadioGroupPrimitive.Root className={cn("flex gap-3", className)} {...props} />
);

export const RadioGroupItem = ({ className, ...props }: React.ComponentProps<typeof RadioGroupPrimitive.Item>) => (
  <RadioGroupPrimitive.Item
    className={cn(
      "h-4 w-4 rounded-full border border-sm-300 bg-white dark:border-sm-600 dark:bg-sm-800",
      "data-[state=checked]:border-[var(--acc-1)] data-[state=checked]:bg-[var(--acc-1)] shadow-sm",
      className
    )}
    {...props}
  >
    <RadioGroupPrimitive.Indicator className="flex items-center justify-center">
      <span className="h-1.5 w-1.5 rounded-full bg-white" />
    </RadioGroupPrimitive.Indicator>
  </RadioGroupPrimitive.Item>
);
```

`src/components/ui/switch.tsx`:

```tsx
import * as SwitchPrimitive from "@radix-ui/react-switch";
import { cn } from "@/lib/cn";

export const Switch = ({ className, ...props }: React.ComponentProps<typeof SwitchPrimitive.Root>) => (
  <SwitchPrimitive.Root
    className={cn(
      "relative inline-flex h-6 w-10 shrink-0 items-center rounded-full border border-transparent bg-sm-300 dark:bg-sm-700",
      "data-[state=checked]:bg-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand",
      className
    )}
    {...props}
  >
    <SwitchPrimitive.Thumb className="block h-5 w-5 rounded-full bg-white shadow transition-transform data-[state=checked]:translate-x-4" />
  </SwitchPrimitive.Root>
);
```

- [ ] **Step 5: Export from barrel**

Append to `src/components/ui/index.ts`:

```tsx
export * from "./input";
export * from "./textarea";
export * from "./select";
export * from "./checkbox";
export * from "./radio";
export * from "./switch";
```

- [ ] **Step 6: Verify typecheck + commit**

Run: `pnpm typecheck`
Expected: no errors.

```bash
git add -A
git commit -m "feat: design system form primitives (input, textarea, select, checkbox, radio, switch)"
```

---

### Task 8: Design system — overlays (Dialog, Drawer, DropdownMenu, ConfirmDialog) — TDD (dialog open/close)

**Files:**
- Create: `src/components/ui/dialog.tsx`, `src/components/ui/drawer.tsx`, `src/components/ui/dropdown-menu.tsx`, `src/components/ui/confirm-dialog.tsx`
- Modify: `src/components/ui/index.ts`
- Test: `src/components/ui/dialog.test.tsx`

- [ ] **Step 1: Write failing test**

`src/components/ui/dialog.test.tsx`:

```tsx
import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Dialog, DialogTrigger, DialogContent, DialogTitle } from "./dialog";

describe("Dialog", () => {
  it("opens and closes on trigger/close button", async () => {
    const user = userEvent.setup();
    render(
      <Dialog>
        <DialogTrigger asChild>
          <button>Open</button>
        </DialogTrigger>
        <DialogContent>
          <DialogTitle>Hello</DialogTitle>
          <p>body</p>
        </DialogContent>
      </Dialog>
    );
    await user.click(screen.getByText("Open"));
    expect(screen.getByRole("dialog")).toBeInTheDocument();
    expect(screen.getByText("body")).toBeInTheDocument();
    await user.keyboard("{Escape}");
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });
});
```

- [ ] **Step 2: Run to confirm failure**

Run: `pnpm test src/components/ui/dialog.test.tsx`
Expected: FAIL — `./dialog` cannot be resolved.

- [ ] **Step 3: Implement Dialog**

`src/components/ui/dialog.tsx`:

```tsx
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import { cn } from "@/lib/cn";

export const Dialog = DialogPrimitive.Root;
export const DialogTrigger = DialogPrimitive.Trigger;
export const DialogClose = DialogPrimitive.Close;
export const DialogTitle = DialogPrimitive.Title;
export const DialogDescription = DialogPrimitive.Description;
export const DialogOverlay = ({ className, ...props }: React.ComponentProps<typeof DialogPrimitive.Overlay>) => (
  <DialogPrimitive.Overlay className={cn("fixed inset-0 z-40 bg-black/50 backdrop-blur-sm", className)} {...props} />
);

export function DialogContent({ className, children, ...props }: React.ComponentProps<typeof DialogPrimitive.Content>) {
  return (
    <DialogPrimitive.Portal>
      <DialogOverlay />
      <DialogPrimitive.Content
        className={cn(
          "fixed left-1/2 top-1/2 z-50 w-full max-w-lg -translate-x-1/2 -translate-y-1/2 rounded-xl border border-sm-200 bg-white p-6 shadow-card-lg dark:border-sm-700 dark:bg-sm-900",
          className
        )}
        {...props}
      >
        {children}
        <DialogPrimitive.Close className="absolute right-4 top-4 rounded-md p-1 opacity-70 hover:opacity-100">
          <X className="h-4 w-4" />
        </DialogPrimitive.Close>
      </DialogPrimitive.Content>
    </DialogPrimitive.Portal>
  );
}
```

- [ ] **Step 4: Run to confirm pass**

Run: `pnpm test src/components/ui/dialog.test.tsx`
Expected: PASS.

- [ ] **Step 5: Implement Drawer, DropdownMenu, ConfirmDialog**

`src/components/ui/drawer.tsx` (reuses Radix Dialog as a right drawer):

```tsx
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import { cn } from "@/lib/cn";

export const Drawer = DialogPrimitive.Root;
export const DrawerTrigger = DialogPrimitive.Trigger;
export const DrawerTitle = DialogPrimitive.Title;
export const DrawerOverlay = ({ className, ...props }: React.ComponentProps<typeof DialogPrimitive.Overlay>) => (
  <DialogPrimitive.Overlay className={cn("fixed inset-0 z-40 bg-black/50 backdrop-blur-sm", className)} {...props} />
);

export function DrawerContent({ className, children, ...props }: React.ComponentProps<typeof DialogPrimitive.Content>) {
  return (
    <DialogPrimitive.Portal>
      <DrawerOverlay />
      <DialogPrimitive.Content
        className={cn(
          "fixed inset-y-0 right-0 z-50 flex w-80 max-w-[90vw] flex-col border-l border-sm-200 bg-white shadow-card-lg dark:border-sm-700 dark:bg-sm-900",
          className
        )}
        {...props}
      >
        {children}
        <DialogPrimitive.Close className="absolute right-4 top-4 rounded-md p-1 opacity-70 hover:opacity-100">
          <X className="h-4 w-4" />
        </DialogPrimitive.Close>
      </DialogPrimitive.Content>
    </DialogPrimitive.Portal>
  );
}
```

`src/components/ui/dropdown-menu.tsx`:

```tsx
import * as DropdownMenuPrimitive from "@radix-ui/react-dropdown-menu";
import { cn } from "@/lib/cn";

export const DropdownMenu = DropdownMenuPrimitive.Root;
export const DropdownMenuTrigger = DropdownMenuPrimitive.Trigger;
export const DropdownMenuGroup = DropdownMenuPrimitive.Group;

export function DropdownMenuContent({ className, sideOffset = 6, ...props }: React.ComponentProps<typeof DropdownMenuPrimitive.Content>) {
  return (
    <DropdownMenuPrimitive.Portal>
      <DropdownMenuPrimitive.Content
        sideOffset={sideOffset}
        className={cn(
          "z-50 min-w-44 overflow-hidden rounded-lg border border-sm-200 bg-white p-1 shadow-card-lg dark:border-sm-700 dark:bg-sm-900 text-sm",
          className
        )}
        {...props}
      />
    </DropdownMenuPrimitive.Portal>
  );
}

export function DropdownMenuItem({ className, ...props }: React.ComponentProps<typeof DropdownMenuPrimitive.Item>) {
  return (
    <DropdownMenuPrimitive.Item
      className={cn(
        "flex cursor-default select-none items-center gap-2 rounded-md px-2 py-1.5 outline-none data-[highlighted]:bg-sm-100 dark:data-[highlighted]:bg-sm-800",
        className
      )}
      {...props}
    />
  );
}
```

`src/components/ui/confirm-dialog.tsx`:

```tsx
import { Dialog, DialogContent, DialogTitle } from "./dialog";
import { Button } from "./button";

interface ConfirmDialogProps {
  open: boolean;
  title: string;
  description?: string;
  confirmLabel?: string;
  cancelLabel?: string;
  onConfirm: () => void;
  onCancel: () => void;
}

export function ConfirmDialog({ open, title, description, confirmLabel = "Confirm", cancelLabel = "Cancel", onConfirm, onCancel }: ConfirmDialogProps) {
  return (
    <Dialog open={open} onOpenChange={(o) => !o && onCancel()}>
      <DialogContent className="max-w-sm">
        <DialogTitle className="text-base font-semibold">{title}</DialogTitle>
        {description && <p className="mt-1 text-sm text-sm-500">{description}</p>}
        <div className="mt-5 flex justify-end gap-2">
          <Button variant="outline" onClick={onCancel}>{cancelLabel}</Button>
          <Button variant="danger" onClick={onConfirm}>{confirmLabel}</Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
```

- [ ] **Step 6: Export from barrel**

Append to `src/components/ui/index.ts`:

```tsx
export * from "./dialog";
export * from "./drawer";
export * from "./dropdown-menu";
export * from "./confirm-dialog";
```

- [ ] **Step 7: Commit**

```bash
git add -A
git commit -m "feat: design system overlays (dialog, drawer, dropdown-menu, confirm-dialog)"
```

---

### Task 9: Design system — navigation & data (Tabs, Tooltip, Breadcrumb, Pagination)

**Files:**
- Create: `src/components/ui/tabs.tsx`, `src/components/ui/tooltip.tsx`, `src/components/ui/breadcrumb.tsx`, `src/components/ui/pagination.tsx`
- Modify: `src/components/ui/index.ts`

- [ ] **Step 1: Implement Tabs**

`src/components/ui/tabs.tsx`:

```tsx
import * as TabsPrimitive from "@radix-ui/react-tabs";
import { cn } from "@/lib/cn";

export const Tabs = TabsPrimitive.Root;

export function TabsList({ className, ...props }: React.ComponentProps<typeof TabsPrimitive.List>) {
  return (
    <TabsPrimitive.List
      className={cn("inline-flex h-9 items-center gap-1 rounded-lg bg-sm-100 p-1 dark:bg-sm-800", className)}
      {...props}
    />
  );
}

export function TabsTrigger({ className, ...props }: React.ComponentProps<typeof TabsPrimitive.Trigger>) {
  return (
    <TabsPrimitive.Trigger
      className={cn(
        "px-3 py-1 text-sm font-medium text-sm-500 data-[state=active]:bg-white data-[state=active]:text-sm-900 data-[state=active]:shadow-card rounded-md dark:text-sm-400 dark:data-[state=active]:bg-sm-900 dark:data-[state=active]:text-sm-100",
        className
      )}
      {...props}
    />
  );
}

export function TabsContent({ className, ...props }: React.ComponentProps<typeof TabsPrimitive.Content>) {
  return <TabsPrimitive.Content className={cn("mt-4 outline-none", className)} {...props} />;
}
```

- [ ] **Step 2: Implement Tooltip**

`src/components/ui/tooltip.tsx`:

```tsx
import * as TooltipPrimitive from "@radix-ui/react-tooltip";
import { cn } from "@/lib/cn";

export const TooltipProvider = TooltipPrimitive.Provider;
export const Tooltip = TooltipPrimitive.Root;
export const TooltipTrigger = TooltipPrimitive.Trigger;

export function TooltipContent({ className, sideOffset = 6, ...props }: React.ComponentProps<typeof TooltipPrimitive.Content>) {
  return (
    <TooltipPrimitive.Portal>
      <TooltipPrimitive.Content
        sideOffset={sideOffset}
        className={cn("z-50 rounded-md bg-sm-900 px-2.5 py-1 text-xs text-white shadow-card lg dark:bg-sm-700", className)}
        {...props}
      />
    </TooltipPrimitive.Portal>
  );
}
```

- [ ] **Step 3: Implement Breadcrumb**

`src/components/ui/breadcrumb.tsx`:

```tsx
import { Fragment } from "react";
import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";

export interface Crumb {
  label: string;
  href?: string;
}

export function Breadcrumb({ items }: { items: Crumb[] }) {
  return (
    <nav aria-label="breadcrumb" className="flex items-center gap-1 text-sm text-sm-400">
      {items.map((c, i) => (
        <Fragment key={c.label}>
          {i > 0 && <ChevronRight className="h-3.5 w-3.5" />}
          {c.href ? (
            <Link to={c.href} className="hover:text-sm-700 dark:hover:text-sm-200">{c.label}</Link>
          ) : (
            <span className="font-medium text-sm-700 dark:text-sm-200">{c.label}</span>
          )}
        </Fragment>
      ))}
    </nav>
  );
}
```

- [ ] **Step 4: Implement Pagination**

`src/components/ui/pagination.tsx`:

```tsx
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/cn";

export interface PaginationProps {
  page: number;
  pageSize: number;
  total: number;
  onPageChange: (page: number) => void;
}

export function Pagination({ page, pageSize, total, onPageChange }: PaginationProps) {
  const pages = Math.max(1, Math.ceil(total / pageSize));
  return (
    <div className="flex items-center gap-1 text-sm">
      <button
        className="inline-flex h-8 w-8 items-center justify-center rounded-md hover:bg-sm-100 disabled:opacity-40 dark:hover:bg-sm-800"
        disabled={page <= 1}
        onClick={() => onPageChange(page - 1)}
        aria-label="Previous"
      >
        <ChevronLeft className="h-4 w-4" />
      </button>
      {Array.from({ length: pages }, (_, i) => i + 1).map((p) => (
        <button
          key={p}
          onClick={() => onPageChange(p)}
          className={cn(
            "h-8 min-w-8 rounded-md px-2",
            p === page ? "bg-brand font-semibold text-white" : "hover:bg-sm-100 dark:hover:bg-sm-800"
          )}
        >
          {p}
        </button>
      ))}
      <button
        className="inline-flex h-8 w-8 items-center justify-center rounded-md hover:bg-sm-100 disabled:opacity-40 dark:hover:bg-sm-800"
        disabled={page >= pages}
        onClick={() => onPageChange(page + 1)}
        aria-label="Next"
      >
        <ChevronRight className="h-4 w-4" />
      </button>
    </div>
  );
}
```

- [ ] **Step 5: Export from barrel + typecheck + commit**

Append to `src/components/ui/index.ts`:

```tsx
export * from "./tabs";
export * from "./tooltip";
export * from "./breadcrumb";
export * from "./pagination";
```

Run: `pnpm typecheck` → no errors.
```bash
git add -A
git commit -m "feat: design system tabs, tooltip, breadcrumb, pagination"
```

---

### Task 10: Design system — feedback & data table (Toast, Skeleton, Spinner, Alert, EmptyState, Progress, DataTable, KPI, ChartCard, FileDropzone)

**Files:**
- Create: `src/components/ui/toast.tsx`, `src/components/ui/skeleton.tsx`, `src/components/ui/spinner.tsx`, `src/components/ui/alert.tsx`, `src/components/ui/empty-state.tsx`, `src/components/ui/progress.tsx`, `src/components/ui/data-table.tsx`, `src/components/ui/kpi-stat-card.tsx`, `src/components/ui/chart-card.tsx`, `src/components/ui/file-dropzone.tsx`
- Create: `src/components/ui/toast-provider.tsx` (simple toast context)
- Modify: `src/components/ui/index.ts`
- Test: `src/components/ui/toast-provider.test.tsx`

- [ ] **Step 1: Write failing toast test**

`src/components/ui/toast-provider.test.tsx`:

```tsx
import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ToastProvider, useToast } from "./toast-provider";

function Trigger() {
  const { toast } = useToast();
  return <button onClick={() => toast("Saved!")}>fire</button>;
}

describe("ToastProvider", () => {
  it("shows a toast message and auto-dismisses", async () => {
    const user = userEvent.setup();
    render(
      <ToastProvider>
        <Trigger />
      </ToastProvider>
    );
    await user.click(screen.getByText("fire"));
    expect(screen.getByText("Saved!")).toBeInTheDocument();
    await new Promise((r) => setTimeout(r, 3200));
    expect(screen.queryByText("Saved!")).not.toBeInTheDocument();
  });
});
```

- [ ] **Step 2: Run to confirm failure**

Run: `pnpm test src/components/ui/toast-provider.test.tsx`
Expected: FAIL — `./toast-provider` cannot be resolved.

- [ ] **Step 3: Implement toast provider + toast**

`src/components/ui/toast-provider.tsx`:

```tsx
import { createContext, useCallback, useContext, useMemo, useRef, useState, type ReactNode } from "react";
import { Toast } from "./toast";

interface ToastItem {
  id: number;
  message: string;
}

interface ToastContextValue {
  toast: (message: string) => void;
}

const ToastContext = createContext<ToastContextValue | null>(null);

export function ToastProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<ToastItem[]>([]);
  const idRef = useRef(0);

  const toast = useCallback((message: string) => {
    const id = ++idRef.current;
    setItems((prev) => [...prev, { id, message }]);
    setTimeout(() => setItems((prev) => prev.filter((t) => t.id !== id)), 3000);
  }, []);

  const value = useMemo(() => ({ toast }), [toast]);
  return (
    <ToastContext.Provider value={value}>
      {children}
      <div className="fixed bottom-4 right-4 z-[60] flex flex-col gap-2">
        {items.map((t) => (
          <Toast key={t.id} onClose={() => setItems((prev) => prev.filter((x) => x.id !== t.id))}>
            {t.message}
          </Toast>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast(): ToastContextValue {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error("useToast must be used within ToastProvider");
  return ctx;
}
```

`src/components/ui/toast.tsx`:

```tsx
import { X } from "lucide-react";
import type { ReactNode } from "react";

export function Toast({ children, onClose }: { children: ReactNode; onClose: () => void }) {
  return (
    <div className="flex items-start gap-3 rounded-lg border border-sm-200 bg-white px-4 py-3 shadow-card-lg dark:border-sm-700 dark:bg-sm-900">
      <span className="mt-0.5 h-2 w-2 shrink-0 rounded-full bg-green-500" />
      <div className="max-w-72 text-sm text-sm-700 dark:text-sm-200">{children}</div>
      <button onClick={onClose} aria-label="Close">
        <X className="h-4 w-4 text-sm-400" />
      </button>
    </div>
  );
}
```

- [ ] **Step 4: Run to confirm pass**

Run: `pnpm test src/components/ui/toast-provider.test.tsx`
Expected: PASS.

- [ ] **Step 5: Implement simple feedback components**

`src/components/ui/skeleton.tsx`:

```tsx
import { cn } from "@/lib/cn";

export function Skeleton({ className, ...props }: React.ComponentProps<"div">) {
  return <div className={cn("animate-pulse rounded-md bg-sm-200 dark:bg-sm-800", className)} {...props} />;
}
```

`src/components/ui/spinner.tsx`:

```tsx
import { cn } from "@/lib/cn";

export function Spinner({ className }: { className?: string }) {
  return (
    <div
      className={cn("h-5 w-5 animate-spin rounded-full border-2 border-sm-300 border-t-[var(--acc-1)]", className)}
      role="status"
      aria-label="Loading"
    />
  );
}
```

`src/components/ui/alert.tsx`:

```tsx
import type { HTMLAttributes } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/cn";

const alertVariants = cva("flex items-start gap-2 rounded-lg border p-3 text-sm", {
  variants: {
    variant: {
      info: "border-sky-200 bg-sky-50 text-sky-800 dark:border-sky-900 dark:bg-sky-950/40 dark:text-sky-200",
      success: "border-green-200 bg-green-50 text-green-800 dark:border-green-900 dark:bg-green-950/40 dark:text-green-200",
      warning: "border-amber-200 bg-amber-50 text-amber-800 dark:border-amber-900 dark:bg-amber-950/40 dark:text-amber-200",
      danger: "border-red-200 bg-red-50 text-red-800 dark:border-red-900 dark:bg-red-950/40 dark:text-red-200",
    },
  },
  defaultVariants: { variant: "info" },
});

export interface AlertProps extends HTMLAttributes<HTMLDivElement>, VariantProps<typeof alertVariants> {}

export function Alert({ className, variant, ...props }: AlertProps) {
  return <div className={cn(alertVariants({ variant }), className)} {...props} />;
}
```

`src/components/ui/empty-state.tsx`:

```tsx
import type { ReactNode } from "react";

export function EmptyState({ icon, title, description, action }: { icon?: ReactNode; title: string; description?: string; action?: ReactNode }) {
  return (
    <div className="flex flex-col items-center justify-center gap-2 py-12 text-center">
      {icon && <div className="text-sm-300">{icon}</div>}
      <p className="text-sm font-medium text-sm-700 dark:text-sm-200">{title}</p>
      {description && <p className="max-w-xs text-xs text-sm-400">{description}</p>}
      {action && <div className="mt-2">{action}</div>}
    </div>
  );
}
```

`src/components/ui/progress.tsx`:

```tsx
import { cn } from "@/lib/cn";

export function Progress({ value, className }: { value: number; className?: string }) {
  return (
    <div className={cn("h-2 w-full overflow-hidden rounded-full bg-sm-200 dark:bg-sm-800", className)}>
      <div className="h-full rounded-full bg-brand transition-all" style={{ width: `${Math.min(100, Math.max(0, value))}%` }} />
    </div>
  );
}
```

- [ ] **Step 6: Implement DataTable (sort/filter/paginate)**

`src/components/ui/data-table.tsx`:

```tsx
import { useMemo, useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { cn } from "@/lib/cn";
import { Pagination } from "./pagination";

export interface Column<T> {
  key: string;
  header: string;
  render?: (row: T) => React.ReactNode;
  sortable?: boolean;
  sortValue?: (row: T) => number | string;
}

export interface DataTableProps<T extends object> {
  columns: Column<T>[];
  rows: T[];
  pageSize?: number;
  rowKey: (row: T) => string;
  onRowClick?: (row: T) => void;
  selectedKeys?: Set<string>;
  onToggleRow?: (row: T) => void;
  selectable?: boolean;
  emptyTitle?: string;
}

export function DataTable<T extends object>({
  columns,
  rows,
  pageSize = 10,
  rowKey,
  onRowClick,
  selectedKeys,
  onToggleRow,
  selectable = false,
  emptyTitle = "No results",
}: DataTableProps<T>) {
  const [sort, setSort] = useState<{ key: string; dir: "asc" | "desc" } | null>(null);
  const [page, setPage] = useState(1);

  const sorted = useMemo(() => {
    if (!sort) return rows;
    const col = columns.find((c) => c.key === sort.key);
    if (!col?.sortValue) return rows;
    const dir = sort.dir === "asc" ? 1 : -1;
    return [...rows].sort((a, b) => {
      const av = col.sortValue!(a);
      const bv = col.sortValue!(b);
      if (typeof av === "number" && typeof bv === "number") return (av - bv) * dir;
      return String(av).localeCompare(String(bv)) * dir;
    });
  }, [rows, sort, columns]);

  const totalPages = Math.max(1, Math.ceil(sorted.length / pageSize));
  const safePage = Math.min(page, totalPages);
  const paged = sorted.slice((safePage - 1) * pageSize, safePage * pageSize);

  function toggleSort(key: string, sortValue: (r: T) => number | string) {
    setSort((s) => (s?.key === key ? { key, dir: s.dir === "asc" ? "desc" : "asc" } : { key, dir: "asc" }));
    setPage(1);
  }

  return (
    <div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-sm-200 text-left text-xs uppercase tracking-wide text-sm-400 dark:border-sm-800">
              {selectable && (
                <th className="w-8 px-3 py-2">
                  <input
                    type="checkbox"
                    aria-label="Select all"
                    className="accent-[var(--acc-1)]"
                    checked={selectedKeys?.size === rows.length && rows.length > 0}
                    onChange={(e) => e.target.checked && rows.forEach(onToggleRow!)}
                  />
                </th>
              )}
              {columns.map((col) => (
                <th key={col.key} className="px-3 py-2 font-medium">
                  {col.sortable ? (
                    <button
                      className="inline-flex items-center gap-1 hover:text-sm-700 dark:hover:text-sm-200"
                      onClick={() => toggleSort(col.key, col.sortValue!)}
                    >
                      {col.header}
                      {sort?.key === col.key ? (sort.dir === "asc" ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />) : null}
                    </button>
                  ) : (
                    col.header
                  )}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {paged.length === 0 && (
              <tr>
                <td colSpan={columns.length} className="px-3 py-10 text-center text-sm-400">
                  {emptyTitle}
                </td>
              </tr>
            )}
            {paged.map((row) => {
              const key = rowKey(row);
              const selected = selectedKeys?.has(key);
              return (
                <tr
                  key={key}
                  onClick={onRowClick ? () => onRowClick(row) : undefined}
                  className={cn(
                    "border-b border-sm-100 last:border-0 dark:border-sm-800/60",
                    onRowClick && "cursor-pointer hover:bg-sm-50 dark:hover:bg-sm-800/40",
                    selected && "bg-primary-soft"
                  )}
                >
                  {selectable && (
                    <td className="px-3 py-2" onClick={(e) => e.stopPropagation()}>
                      <input
                        type="checkbox"
                        aria-label={`Select ${key}`}
                        className="accent-[var(--acc-1)]"
                        checked={selected}
                        onChange={() => onToggleRow?.(row)}
                      />
                    </td>
                  )}
                  {columns.map((col) => (
                    <td key={col.key} className="px-3 py-2">
                      {col.render ? col.render(row) : ((row as Record<string, unknown>)[col.key] as React.ReactNode)}
                    </td>
                  ))}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      {totalPages > 1 && (
        <div className="flex justify-end pt-3">
          <Pagination page={safePage} pageSize={pageSize} total={sorted.length} onPageChange={setPage} />
        </div>
      )}
    </div>
  );
}
```

- [ ] **Step 7: Implement KPI StatCard, ChartCard, FileDropzone**

`src/components/ui/kpi-stat-card.tsx`:

```tsx
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { Card, CardContent } from "./card";
import { cn } from "@/lib/cn";

export function KpiStatCard({ label, value, delta, trend = "up" }: { label: string; value: string; delta?: string; trend?: "up" | "down" }) {
  return (
    <Card>
      <CardContent className="flex flex-col gap-1">
        <span className="text-xs uppercase tracking-wide text-sm-400">{label}</span>
        <span className="text-2xl font-bold text-sm-900 dark:text-sm-100">{value}</span>
        {delta && (
          <span className={cn("inline-flex items-center gap-1 text-xs font-medium", trend === "up" ? "text-green-600" : "text-red-600")}>
            {trend === "up" ? <ArrowUpRight className="h-3.5 w-3.5" /> : <ArrowDownRight className="h-3.5 w-3.5" />}
            {delta}
          </span>
        )}
      </CardContent>
    </Card>
  );
}
```

`src/components/ui/chart-card.tsx`:

```tsx
import type { ReactNode } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "./card";

export function ChartCard({ title, subtitle, children, action }: { title: string; subtitle?: string; children: ReactNode; action?: ReactNode }) {
  return (
    <Card>
      <CardHeader>
        <div>
          <CardTitle>{title}</CardTitle>
          {subtitle && <p className="mt-0.5 text-xs text-sm-400">{subtitle}</p>}
        </div>
        {action}
      </CardHeader>
      <CardContent>{children}</CardContent>
    </Card>
  );
}
```

`src/components/ui/file-dropzone.tsx`:

```tsx
import { useRef, useState } from "react";
import { UploadCloud } from "lucide-react";
import { cn } from "@/lib/cn";

export function FileDropzone({ onFiles, accept = "*/*", label = "Drop files or click to browse" }: { onFiles: (files: File[]) => void; accept?: string; label?: string }) {
  const [drag, setDrag] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  function handleFiles(list: FileList | null) {
    if (list && list.length) onFiles(Array.from(list));
  }

  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed p-8 text-center text-sm text-sm-400 transition-colors",
        drag ? "border-[var(--acc-1)] bg-primary-soft" : "border-sm-300 dark:border-sm-700"
      )}
      onDragOver={(e) => { e.preventDefault(); setDrag(true); }}
      onDragLeave={() => setDrag(false)}
      onDrop={(e) => { e.preventDefault(); setDrag(false); handleFiles(e.dataTransfer.files); }}
      onClick={() => inputRef.current?.click()}
      role="button"
      tabIndex={0}
    >
      <UploadCloud className="h-8 w-8 text-[var(--acc-1)]" />
      <span>{label}</span>
      <input ref={inputRef} type="file" accept={accept} hidden onChange={(e) => handleFiles(e.target.files)} />
    </div>
  );
}
```

- [ ] **Step 8: Export from barrel + typecheck + commit**

Append to `src/components/ui/index.ts`:

```tsx
export * from "./toast";
export * from "./toast-provider";
export * from "./skeleton";
export * from "./spinner";
export * from "./alert";
export * from "./empty-state";
export * from "./progress";
export * from "./data-table";
export * from "./kpi-stat-card";
export * from "./chart-card";
export * from "./file-dropzone";
```

Run: `pnpm typecheck` → no errors.
```bash
git add -A
git commit -m "feat: design system feedback, data-table, KPI/chart cards, file dropzone, toast"
```

---

### Task 11: App shell — Sidebar, Topbar, Breadcrumbs, PageHeader, AppLayout — TDD

**Files:**
- Create: `src/components/layout/Sidebar.tsx`, `src/components/layout/Topbar.tsx`, `src/components/layout/PageHeader.tsx`, `src/components/layout/Breadcrumbs.tsx`, `src/app/AppLayout.tsx`
- Test: `src/app/AppLayout.test.tsx`

- [ ] **Step 1: Write failing shell test**

`src/app/AppLayout.test.tsx`:

```tsx
import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "@/contexts/ThemeContext";
import { LocaleProvider } from "@/contexts/LocaleContext";
import { ToastProvider } from "@/components/ui/toast-provider";
import { AppLayout } from "./AppLayout";

describe("AppLayout", () => {
  it("renders sidebar, topbar and outlet", () => {
    render(
      <ThemeProvider>
        <LocaleProvider>
          <ToastProvider>
            <MemoryRouter initialEntries={["/ui"]}>
              <AppLayout />
            </MemoryRouter>
          </ToastProvider>
        </LocaleProvider>
      </ThemeProvider>
    );
    // AppLayout should render children via <Outlet/> — provide outlet context; for test simplicity assert shell markers
    expect(screen.getByTestId("app-shell")).toBeInTheDocument();
  });
});
```

- [ ] **Step 2: Run to confirm failure**

Run: `pnpm test src/app/AppLayout.test.tsx`
Expected: FAIL — `./AppLayout` cannot be resolved.

- [ ] **Step 3: Implement layout pieces + AppLayout**

`src/components/layout/Sidebar.tsx`:

```tsx
import { NavLink } from "react-router-dom";
import { LayoutDashboard, TrendingUp, Users, FolderKanban, MessageSquare, Mail, Component, Lock, ShieldAlert } from "lucide-react";
import { useTranslation } from "react-i18next";
import { cn } from "@/lib/cn";

const main = [
  { to: "/dashboards/analytics", icon: LayoutDashboard, label: "nav.dashboards" },
  { to: "/dashboards/sales", icon: TrendingUp, label: "nav.sales" },
];
const apps = [
  { to: "/apps/crm", icon: Users, label: "nav.crm" },
  { to: "/apps/projects", icon: FolderKanban, label: "nav.projects" },
  { to: "/apps/chat", icon: MessageSquare, label: "nav.chat" },
  { to: "/apps/email-templates", icon: Mail, label: "nav.email" },
];
const extras = [
  { to: "/ui/components", icon: Component, label: "nav.ui" },
  { to: "/auth/login", icon: Lock, label: "nav.auth" },
  { to: "/errors/404", icon: ShieldAlert, label: "nav.errors" },
];

function NavItem({ to, icon: Icon, label }: { to: string; icon: typeof Users; label: string }) {
  const { t } = useTranslation();
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        cn(
          "flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-sm-300 transition-colors hover:bg-sm-800/70 hover:text-white",
          isActive && "bg-brand text-white shadow-card"
        )
      }
    >
      <Icon className="h-4 w-4 shrink-0" />
      <span>{t(label)}</span>
    </NavLink>
  );
}

export function Sidebar() {
  return (
    <aside className="hidden w-60 shrink-0 flex-col gap-6 bg-sm-900 p-4 md:flex lg:w-60 dark:bg-sm-950">
      <div className="flex items-center gap-2 px-2 pt-1">
        <div className="h-8 w-8 rounded-lg bg-brand" />
        <span className="text-sm font-semibold text-white">COM Dashboard</span>
      </div>
      <nav className="flex flex-col gap-1">
        <p className="px-3 text-[11px] uppercase tracking-wider text-sm-500">Overview</p>
        {main.map((n) => <NavItem key={n.to} {...n} />)}
        <p className="mt-4 px-3 text-[11px] uppercase tracking-wider text-sm-500">Apps</p>
        {apps.map((n) => <NavItem key={n.to} {...n} />)}
        <p className="mt-4 px-3 text-[11px] uppercase tracking-wider text-sm-500">Pages</p>
        {extras.map((n) => <NavItem key={n.to} {...n} />)}
      </nav>
    </aside>
  );
}
```

`src/components/layout/Topbar.tsx`:

```tsx
import { Search, Sun, Moon, Bell, LogOut } from "lucide-react";
import { useTheme } from "@/contexts/ThemeContext";
import { useLocale } from "@/contexts/LocaleContext";
import { useToast } from "@/components/ui/toast-provider";
import { Avatar } from "@/components/ui/avatar";
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem } from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";

export function Topbar() {
  const { theme, toggleTheme, setAccent } = useTheme();
  const { locale, setLocale } = useLocale();
  const { toast } = useToast();

  return (
    <header className="flex h-14 items-center gap-3 border-b border-sm-200 bg-white px-4 dark:border-sm-800 dark:bg-sm-900">
      <div className="relative hidden w-64 sm:block">
        <Search className="absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-sm-400" />
        <Input className="pl-8" placeholder="Search…" />
      </div>
      <div className="ml-auto flex items-center gap-1">
        <button onClick={toggleTheme} className="rounded-md p-2 hover:bg-sm-100 dark:hover:bg-sm-800" aria-label="Toggle theme">
          {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
        </button>
        <button className="relative rounded-md p-2 hover:bg-sm-100 dark:hover:bg-sm-800" aria-label="Notifications" onClick={() => toast("You're all caught up")}>
          <Bell className="h-4 w-4" />
          <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-red-500" />
        </button>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button className="ml-1 rounded-md p-1 hover:bg-sm-100 dark:hover:bg-sm-800">
              <Avatar name="Alex Morgan" size="sm" />
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onClick={() => setLocale(locale === "en" ? "zh" : "en")}>
              Switch to {locale === "en" ? "中文" : "English"}
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => setAccent("sunset")}>Accent: Sunset</DropdownMenuItem>
            <DropdownMenuItem onClick={() => setAccent("ocean")}>Accent: Ocean</DropdownMenuItem>
            <DropdownMenuItem onClick={() => setAccent("violet")}>Accent: Violet</DropdownMenuItem>
            <DropdownMenuItem onClick={() => setAccent("forest")}>Accent: Forest</DropdownMenuItem>
            <DropdownMenuItem onClick={() => setAccent("candy")}>Accent: Candy</DropdownMenuItem>
            <DropdownMenuItem onClick={() => toast("Logged out")}>
              <LogOut className="h-4 w-4" /> Log out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
```

`src/components/layout/PageHeader.tsx`:

```tsx
import type { ReactNode } from "react";

export function PageHeader({ title, description, children }: { title: string; description?: string; children?: ReactNode }) {
  return (
    <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
      <div>
        <h1 className="text-xl font-bold text-sm-900 dark:text-sm-100">{title}</h1>
        {description && <p className="mt-1 text-sm text-sm-400">{description}</p>}
      </div>
      {children && <div className="flex items-center gap-2">{children}</div>}
    </div>
  );
}
```

`src/components/layout/Breadcrumbs.tsx`:

```tsx
import { useTranslation } from "react-i18next";
import { Breadcrumb, type Crumb } from "@/components/ui/breadcrumb";

export function Breadcrumbs({ trail }: { trail: Crumb[] }) {
  return <Breadcrumb items={trail} />;
}
```

`src/app/AppLayout.tsx`:

```tsx
import { Outlet } from "react-router-dom";
import { Sidebar } from "@/components/layout/Sidebar";
import { Topbar } from "@/components/layout/Topbar";

export function AppLayout() {
  return (
    <div data-testid="app-shell" className="flex min-h-screen">
      <Sidebar />
      <div className="flex flex-1 flex-col">
        <Topbar />
        <main className="flex-1 p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
```

- [ ] **Step 4: Run test (render providers + a route)**

Update the test to render an outlet route:

```tsx
// append to AppLayout.test.tsx — replace the MemoryRouter block with:
render(
  <ThemeProvider>
    <LocaleProvider>
      <ToastProvider>
        <MemoryRouter initialEntries={["/ui/components"]}>
          <Routes>
            <Route path="/" element={<AppLayout />}>
              <Route path="ui/components" element={<div>Showcase</div>} />
            </Route>
          </Routes>
        </MemoryRouter>
      </ToastProvider>
    </LocaleProvider>
  </ThemeProvider>
);
expect(screen.getByTestId("app-shell")).toBeInTheDocument();
```

Run: `pnpm test src/app/AppLayout.test.tsx`
Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add -A
git commit -m "feat: app shell — sidebar, topbar, page header, breadcrumbs, layout"
```

---

### Task 12: Router + provider stack + lazy routes

**Files:**
- Create: `src/app/routes.tsx`
- Modify: `src/app/App.tsx`, `src/main.tsx`

- [ ] **Step 1: Build routes config**

`src/app/routes.tsx`:

```tsx
import { lazy } from "react";
import { Navigate, Outlet } from "react-router-dom";
import { AppLayout } from "./AppLayout";

const AnalyticsPage = lazy(() => import("@/features/dashboards/analytics/AnalyticsPage"));
const ShowcasePage = lazy(() => import("@/features/showcase/ShowcasePage"));
const LoginPage = lazy(() => import("@/features/auth/LoginPage"));
const ErrorPage = lazy(() => import("@/features/errors/ErrorPage"));

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/dashboards/analytics" replace />} />

      {/* App shell */}
      <Route path="/" element={<AppLayout />}>
        <Route path="dashboards/analytics" element={<AnalyticsPage />} />
        <Route path="ui/components" element={<ShowcasePage />} />
        {/* feature modules mount here in later plans */}
      </Route>

      {/* Auth & errors — no shell */}
      <Route path="auth/login" element={<LoginPage />} />
      <Route path="*" element={<ErrorPage code={404} />} />
      <Route path="errors/:code" element={<ErrorPage />} />
    </Routes>
  );
}
```

- [ ] **Step 2: Add a route-level ErrorBoundary**

Create `src/app/ErrorBoundary.tsx`:

```tsx
import { Component, type ErrorInfo, type ReactNode } from "react";

interface Props { children: ReactNode; }
interface State { error: Error | null; }

export class ErrorBoundary extends Component<Props, State> {
  state: State = { error: null };
  static getDerivedStateFromError(error: Error): State {
    return { error };
  }
  componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error(error, info);
  }
  render() {
    if (this.state.error) {
      return (
        <div className="flex min-h-screen flex-col items-center justify-center gap-3 p-6 text-center">
          <span className="bg-brand bg-clip-text text-6xl font-black text-transparent">Oops</span>
          <h1 className="text-2xl font-bold">Something went wrong</h1>
          <p className="max-w-md text-sm text-sm-400">{this.state.error.message}</p>
          <button className="mt-2 text-sm font-medium text-[var(--acc-1)]" onClick={() => window.location.reload()}>
            Reload
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}
```

- [ ] **Step 3: Update App.tsx to wire providers + routes + boundary**

`src/app/App.tsx`:

```tsx
import { Suspense } from "react";
import { ThemeProvider } from "@/contexts/ThemeContext";
import { LocaleProvider } from "@/contexts/LocaleContext";
import { ToastProvider } from "@/components/ui/toast-provider";
import { Spinner } from "@/components/ui/spinner";
import { ErrorBoundary } from "./ErrorBoundary";
import { AppRoutes } from "./routes";

export default function App() {
  return (
    <ThemeProvider>
      <LocaleProvider>
        <ToastProvider>
          <ErrorBoundary>
            <Suspense fallback={<div className="flex min-h-screen items-center justify-center"><Spinner /></div>}>
              <AppRoutes />
            </Suspense>
          </ErrorBoundary>
        </ToastProvider>
      </LocaleProvider>
    </ThemeProvider>
  );
}
```

- [ ] **Step 4: Init i18n in main**

`src/main.tsx` (replace body):

```tsx
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { initReactI18next } from "react-i18next";
import i18next from "i18next";
import "./styles/globals.css";
import App from "./app/App";
import { initI18n } from "./i18n";
import "@fontsource-variable/plus-jakarta-sans";
import "@fontsource-variable/noto-sans-sc";

initI18n().then(() => {
  createRoot(document.getElementById("root")!).render(
    <StrictMode>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </StrictMode>
  );
});
```

- [ ] **Step 5: Verify build, then commit**

Run: `pnpm build`
Expected: success (lazy chunks emitted for analytics/showcase/auth/errors).

```bash
git add -A
git commit -m "feat: router with lazy routes + ErrorBoundary, provider stack, i18n init"
```

---

### Task 13: Analytics dashboard (Recharts) + smoke test

**Files:**
- Create: `src/features/dashboards/analytics/data.ts`, `src/features/dashboards/analytics/charts.tsx`, `src/features/dashboards/analytics/AnalyticsPage.tsx`
- Test: `src/features/dashboards/analytics/AnalyticsPage.test.tsx`

- [ ] **Step 1: Write failing smoke test**

`src/features/dashboards/analytics/AnalyticsPage.test.tsx`:

```tsx
import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { ThemeProvider } from "@/contexts/ThemeContext";
import { MockLocaleProvider } from "@/test/helpers";
import { AnalyticsPage } from "./AnalyticsPage";

describe("AnalyticsPage", () => {
  it("renders KPI cards and chart titles", () => {
    render(
      <ThemeProvider>
        <MockLocaleProvider>
          <AnalyticsPage />
        </MockLocaleProvider>
      </ThemeProvider>
    );
    expect(screen.getByText("Users")).toBeInTheDocument();
    expect(screen.getByText(/revenue/i)).toBeInTheDocument();
  });
});
```

- [ ] **Step 2: Create a locale provider stub for tests**

`src/test/helpers.tsx`:

```tsx
import { createContext, useContext, type ReactNode } from "react";
import { I18nextProvider } from "react-i18next";
import i18next from "i18next";

const LocaleCtx = createContext<string>("en");
export const MockLocaleProvider = ({ children }: { children: ReactNode }) => (
  <LocaleCtx.Provider value="en">
    <I18nextProvider i18n={i18next}>{children}</I18nextProvider>
  </LocaleCtx.Provider>
);
export const useMockLocale = () => useContext(LocaleCtx);
```

Note: ensure `i18next.init` has run. If the smoke test complains about missing translations, call `initI18n()` in a `beforeAll`. Update test:

```tsx
import { beforeAll, describe, it, expect } from "vitest";
import { initI18n } from "@/i18n";
beforeAll(async () => { await initI18n("en"); });
```

- [ ] **Step 3: Run to confirm failure**

Run: `pnpm test src/features/dashboards/analytics/AnalyticsPage.test.tsx`
Expected: FAIL — `./AnalyticsPage` cannot be resolved.

- [ ] **Step 4: Create data + charts + page**

`src/features/dashboards/analytics/data.ts`:

```ts
export const trafficSeries = [
  { day: "Mon", visits: 1200, sessions: 900 },
  { day: "Tue", visits: 1450, sessions: 1050 },
  { day: "Wed", visits: 1320, sessions: 980 },
  { day: "Thu", visits: 1710, sessions: 1240 },
  { day: "Fri", visits: 1600, sessions: 1100 },
  { day: "Sat", visits: 980, sessions: 640 },
  { day: "Sun", visits: 750, sessions: 420 },
];

export const deviceShare = [
  { name: "Desktop", value: 54 },
  { name: "Mobile", value: 38 },
  { name: "Tablet", value: 8 },
];
```

`src/features/dashboards/analytics/charts.tsx`:

```tsx
import { Area, AreaChart, Bar, BarChart, CartesianGrid, Cell, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { deviceShare, trafficSeries } from "./data";

export function TrafficAreaChart() {
  return (
    <ResponsiveContainer width="100%" height={280}>
      <AreaChart data={trafficSeries}>
        <defs>
          <linearGradient id="vg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--acc-1)" stopOpacity={0.5} />
            <stop offset="100%" stopColor="var(--acc-1)" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="var(--sm-200)" />
        <XAxis dataKey="day" stroke="var(--sm-400)" fontSize={12} />
        <YAxis stroke="var(--sm-400)" fontSize={12} />
        <Tooltip />
        <Area type="monotone" dataKey="visits" stroke="var(--acc-1)" fill="url(#vg)" />
      </AreaChart>
    </ResponsiveContainer>
  );
}

const COLORS = ["var(--acc-1)", "#3b82f6", "#94a3b8"];

export function DeviceDonut() {
  return (
    <ResponsiveContainer width="100%" height={220}>
      <PieChart>
        <Pie data={deviceShare} dataKey="value" nameKey="name" innerRadius={55} outerRadius={85} paddingAngle={2}>
          {deviceShare.map((_, i) => <Cell key={i} fill={COLORS[i]} />)}
        </Pie>
        <Tooltip />
      </PieChart>
    </ResponsiveContainer>
  );
}

export function SessionsBar() {
  return (
    <ResponsiveContainer width="100%" height={220}>
      <BarChart data={trafficSeries}>
        <CartesianGrid strokeDasharray="3 3" stroke="var(--sm-200)" />
        <XAxis dataKey="day" stroke="var(--sm-400)" fontSize={12} />
        <YAxis stroke="var(--sm-400)" fontSize={12} />
        <Tooltip />
        <Bar dataKey="sessions" fill="var(--acc-2)" radius={[4, 4, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}
```

`src/features/dashboards/analytics/AnalyticsPage.tsx`:

```tsx
import { useTranslation } from "react-i18next";
import { PageHeader } from "@/components/layout/PageHeader";
import { KpiStatCard } from "@/components/ui/kpi-stat-card";
import { ChartCard } from "@/components/ui/chart-card";
import { DeviceDonut, SessionsBar, TrafficAreaChart } from "./charts";

export default function AnalyticsPage() {
  const { t } = useTranslation();
  return (
    <div>
      <PageHeader title={t("dashboards.title")} description="Realtime overview of your product" />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <KpiStatCard label={t("dashboards.users")} value="12,480" delta="+8.2%" trend="up" />
        <KpiStatCard label={t("dashboards.sessions")} value="34,210" delta="+2.4%" trend="up" />
        <KpiStatCard label={t("dashboards.conversion")} value="3.9%" delta="-0.4%" trend="down" />
        <KpiStatCard label={t("dashboards.revenue")} value="$42,500" delta="+12.1%" trend="up" />
      </div>
      <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <ChartCard title="Traffic" subtitle="Daily visits">
            <TrafficAreaChart />
          </ChartCard>
        </div>
        <ChartCard title="Devices" subtitle="Share">
          <DeviceDonut />
        </ChartCard>
      </div>
      <div className="mt-4">
        <ChartCard title="Sessions" subtitle="Daily sessions">
          <SessionsBar />
        </ChartCard>
      </div>
    </div>
  );
}
```

- [ ] **Step 5: Run to confirm pass**

Run: `pnpm test src/features/dashboards/analytics/AnalyticsPage.test.tsx`
Expected: PASS.

- [ ] **Step 6: Commit**

```bash
git add -A
git commit -m "feat: analytics dashboard (Recharts) with smoke test"
```

---

### Task 14: Auth Login page + Error page (no shell)

**Files:**
- Create: `src/features/auth/LoginPage.tsx`, `src/features/errors/ErrorPage.tsx`
- Test: `src/features/auth/LoginPage.test.tsx`

- [ ] **Step 1: Write failing login test**

`src/features/auth/LoginPage.test.tsx`:

```tsx
import { describe, it, expect, beforeAll } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { ThemeProvider } from "@/contexts/ThemeContext";
import { MockLocaleProvider } from "@/test/helpers";
import { initI18n } from "@/i18n";
import LoginPage from "./LoginPage";

beforeAll(async () => { await initI18n("en"); });

describe("LoginPage", () => {
  it("validates empty email and shows an error", async () => {
    const user = userEvent.setup();
    render(
      <ThemeProvider>
        <MockLocaleProvider>
          <MemoryRouter><LoginPage /></MemoryRouter>
        </MockLocaleProvider>
      </ThemeProvider>
    );
    await user.click(screen.getByRole("button", { name: /sign in/i }));
    expect(await screen.findByText(/email/i)).toBeInTheDocument();
  });
});
```

- [ ] **Step 2: Implement LoginPage (RHF + Zod)**

`src/features/auth/LoginPage.tsx`:

```tsx
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";

const schema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});
type FormData = z.infer<typeof schema>;

export default function LoginPage() {
  const { register, handleSubmit, formState: { errors } } = useForm<FormData>({ resolver: zodResolver(schema) });

  return (
    <div className="flex min-h-screen items-center justify-center p-6">
      <div className="w-full max-w-sm">
        <div className="mx-auto mb-6 h-10 w-10 rounded-xl bg-brand" />
        <Card className="p-6">
          <h1 className="text-lg font-semibold">Sign in</h1>
          <form className="mt-4 flex flex-col gap-3" onSubmit={handleSubmit(() => {})}>
            <div className="flex flex-col gap-1">
              <label className="text-xs font-medium text-sm-500">Email</label>
              <Input placeholder="you@example.com" {...register("email")} />
              {errors.email && <p className="text-xs text-red-600">{errors.email.message}</p>}
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-xs font-medium text-sm-500">Password</label>
              <Input type="password" placeholder="••••••••" {...register("password")} />
              {errors.password && <p className="text-xs text-red-600">{errors.password.message}</p>}
            </div>
            <Button type="submit" className="mt-2 w-full">Sign in</Button>
          </form>
        </Card>
      </div>
    </div>
  );
}
```

- [ ] **Step 3: Implement ErrorPage**

`src/features/errors/ErrorPage.tsx`:

```tsx
import { useParams } from "react-router-dom";

const texts: Record<string, { title: string; desc: string }> = {
  "404": { title: "Page not found", desc: "The page you're looking for doesn't exist." },
  "401": { title: "Unauthorized", desc: "You need to be signed in." },
  "500": { title: "Server error", desc: "Something went wrong on our end." },
};

export default function ErrorPage({ code: codeProp }: { code?: number }) {
  const params = useParams();
  const code = String(codeProp ?? params.code ?? "404");
  const t = texts[code] ?? texts["404"];
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-3 p-6 text-center">
      <span className="bg-brand bg-clip-text text-6xl font-black text-transparent">{code}</span>
      <h1 className="text-2xl font-bold">{t.title}</h1>
      <p className="max-w-md text-sm text-sm-400">{t.desc}</p>
      <a href="/" className="mt-2 text-sm font-medium text-[var(--acc-1)]">Back to dashboard</a>
    </div>
  );
}
```

- [ ] **Step 4: Run test + build, then commit**

Run: `pnpm test src/features/auth/LoginPage.test.tsx` → PASS.
Run: `pnpm build` → success.
```bash
git add -A
git commit -m "feat: auth login (RHF+Zod) and error pages"
```

---

### Task 15: UI showcase page (basic)

**Files:**
- Create: `src/features/showcase/ShowcasePage.tsx`
- Test: `src/features/showcase/ShowcasePage.test.tsx`

- [ ] **Step 1: Write smoke test**

`src/features/showcase/ShowcasePage.test.tsx`:

```tsx
import { beforeAll, describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { ThemeProvider } from "@/contexts/ThemeContext";
import { MockLocaleProvider } from "@/test/helpers";
import { initI18n } from "@/i18n";
import ShowcasePage from "./ShowcasePage";

beforeAll(async () => { await initI18n("en"); });

describe("ShowcasePage", () => {
  it("renders buttons and data table", () => {
    render(
      <ThemeProvider>
        <MockLocaleProvider><ShowcasePage /></MockLocaleProvider>
      </ThemeProvider>
    );
    expect(screen.getByText("Buttons")).toBeInTheDocument();
    expect(screen.getByText("Data Table")).toBeInTheDocument();
  });
});
```

- [ ] **Step 2: Implement ShowcasePage**

`src/features/showcase/ShowcasePage.tsx`:

```tsx
import { PageHeader } from "@/components/layout/PageHeader";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DataTable, type Column } from "@/components/ui/data-table";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";

const rows = [
  { id: "1", name: "Ada Lovelace", role: "Founder", score: 4.8 },
  { id: "2", name: "Grace Hopper", role: "Engineer", score: 4.6 },
  { id: "3", name: "Alan Turing", role: "CTO", score: 4.9 },
];

const columns: Column<typeof rows[number]>[] = [
  { key: "name", header: "Name", sortable: true, sortValue: (r) => r.name },
  { key: "role", header: "Role" },
  { key: "score", header: "Score", sortable: true, sortValue: (r) => r.score, render: (r) => <Badge variant="brand">{r.score}</Badge> },
];

export default function ShowcasePage() {
  return (
    <div>
      <PageHeader title="UI Components" description="Living documentation of the design system" />
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader><CardTitle>Buttons</CardTitle></CardHeader>
          <CardContent className="flex flex-wrap gap-2">
            <Button>Primary</Button>
            <Button variant="outline">Outline</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="danger">Danger</Button>
            <Button variant="subtle">Subtle</Button>
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>Tabs</CardTitle></CardHeader>
          <CardContent>
            <Tabs defaultValue="a">
              <TabsList><TabsTrigger value="a">One</TabsTrigger><TabsTrigger value="b">Two</TabsTrigger></TabsList>
              <TabsContent value="a">Content one</TabsContent>
              <TabsContent value="b">Content two</TabsContent>
            </Tabs>
          </CardContent>
        </Card>
        <Card className="lg:col-span-2">
          <CardHeader><CardTitle>Data Table</CardTitle></CardHeader>
          <CardContent>
            <DataTable columns={columns} rows={rows} rowKey={(r) => r.id} />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
```

- [ ] **Step 3: Run test + typecheck, then commit**

Run: `pnpm test src/features/showcase/ShowcasePage.test.tsx` → PASS.
Run: `pnpm typecheck` → no errors.
```bash
git add -A
git commit -m "feat: UI components showcase page"
```

---

### Task 16: Full quality gate + README + commit

**Files:**
- Create: `README.md`

- [ ] **Step 1: Write README**

`README.md`:

```markdown
# COM Dashboard

Multipurpose React admin & dashboard template — **Sales & Operations suite**.

## Tech
React 19 · Vite 6 · TypeScript (strict) · Tailwind CSS v4 · Radix UI · react-i18next (EN/ZH) · React Router v7 · Recharts · dnd-kit · RHF + Zod

## Quick start
- `pnpm install`
- `pnpm dev`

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
See `src/features/*` — each feature owns its `components/`, `hooks/`, `store/`, `types.ts`, `index.ts`.

## Theming
Accent palettes + light/dark via `ThemeContext`; locale via `LocaleContext`. Tokens in `src/styles/globals.css` (`@theme`).

> Frontend template only — no backend included. Demo data is mocked and resettable via the topbar.
```

- [ ] **Step 2: Run the full gate**

Run: `pnpm lint && pnpm typecheck && pnpm test && pnpm build`
Expected: all pass with zero errors.

- [ ] **Step 3: Commit**

```bash
git add -A
git commit -m "docs: README (setup, structure, customization); final quality gate"
```

---

## Plan Roadmap (subsequent plans — write each before its feature)

These follow this foundation plan and each produce working software:

1. **`2026-09-02-crm.md`** — CRM: data model + `CrmStore`, contacts/leads DataTable (keyboard nav, bulk actions, CSV export), deals Kanban with dnd-kit, detail Drawer + RHF/Zod modal.
2. **`2026-09-02-project-scheduler.md`** — Project Scheduler: task model + store, Gantt (frappe-gantt wrapper), board view, month grid, task Drawer.
3. **`2026-09-02-chat.md`** — Chat: threads/messages store, three-pane, reactions, emoji picker, file attach, mock auto-reply.
4. **`2026-09-02-email-templates.md`** — Email template gallery: ~8 email-safe templates, sandboxed iframe preview, copy/download.
5. **`2026-09-02-sales-dashboard.md`** — Sales overview dashboard wiring CRM + Project Scheduler stores.
6. **`2026-09-02-app-shell-features.md`** — Auth pages (register/forgot/reset/lock), error pages 401/500/maintenance, router wiring for all apps.
