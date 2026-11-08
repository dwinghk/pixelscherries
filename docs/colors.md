# Color standard

Adapted from [Bootstrap 5.2 Color](https://getbootstrap.com/docs/5.2/customize/color/) for COM Dashboard.

## Review findings

- The app had raw Tailwind palette classes scattered across features (`bg-green-100`, `text-red-600`, `bg-sm-900`, etc.).
- Surfaces, borders and text had no semantic names, so light/dark values were repeated everywhere.
- Status colors had no consistent solid / soft / foreground / contrast pairs.
- The bright brand accent was used for both decoration and text/action backgrounds, producing contrast failures (for example, white text on amber).
- There was no documented palette, contrast rule, or reference page.

## Principles

1. **Semantic names over palette names** for UI: `surface`, `foreground`, `border`, `success`, `danger`, etc.
2. **Every color has a role**: solid background, soft background, text-on-soft, text-on-solid.
3. **Contrast is part of the token**: solid theme colors are dark enough for white text; bright accents are decorative.
4. **One brand system**: five accents change primary only; status colors never change with the accent.
5. **Dark mode is automatic**: semantic tokens switch values; components do not add ad-hoc `dark:` color overrides.
6. **Raw palette colors are allowed only for decorative illustrations** (avatar gradients, charts through chart tokens, and swatch previews).

## Surface tokens

| Token | Light | Dark | Use |
|---|---|---|---|
| `--ds-canvas` | `#f1f5f9` | `#020617` | App background |
| `--ds-surface` | `#ffffff` | `#0f172a` | Cards, menus, dialogs |
| `--ds-surface-subtle` | `#f8fafc` | `#0f172a` | Subtle rows/headers |
| `--ds-surface-muted` | `#f1f5f9` | `#1e293b` | Hover/track/muted panels |
| `--ds-border` | `#e2e8f0` | `#1e293b` | Default border |
| `--ds-border-strong` | `#cbd5e1` | `#334155` | Inputs, emphasis borders |
| `--ds-foreground` | `#0f172a` | `#f8fafc` | Primary text |
| `--ds-body` | `#334155` | `#cbd5e1` | Long-form body |
| `--ds-muted-foreground` | `#64748b` | `#94a3b8` | Secondary text |
| `--ds-subtle-foreground` | `#94a3b8` | `#64748b` | Placeholders, hints |
| `--ds-inverse-surface` | `#0f172a` | `#020617` | Sidebar, tooltips |
| `--ds-inverse-foreground` | `#f8fafc` | `#f8fafc` | Text on inverse |
| `--ds-inverse-muted` | `#cbd5e1` | `#94a3b8` | Muted text on inverse |
| `--ds-inverse-accent` | bright accent | bright accent | Active text on inverse |

Classes: `bg-canvas`, `bg-surface`, `bg-surface-subtle`, `bg-surface-muted`, `border-border`, `border-border-strong`, `text-foreground`, `text-body`, `text-muted-foreground`, `text-subtle-foreground`, `bg-inverse-surface`, `text-inverse-foreground`, `text-inverse-muted`, `text-inverse-accent`.

## Theme colors

| Theme | Solid | Soft | Text on soft | Text on solid |
|---|---|---|---|---|
| Primary | `bg-primary` | `bg-primary-soft` | `text-primary-text` | `text-primary-foreground` |
| Primary accent text | — | — | — | `text-primary-text` |
| Secondary | `bg-secondary` | `bg-secondary-soft` | `text-secondary-foreground` | `text-secondary-contrast` |
| Success | `bg-success` | `bg-success-soft` | `text-success-foreground` | `text-success-contrast` |
| Warning | `bg-warning` | `bg-warning-soft` | `text-warning-foreground` | `text-warning-contrast` |
| Danger | `bg-danger` | `bg-danger-soft` | `text-danger-foreground` | `text-danger-contrast` |
| Info | `bg-info` | `bg-info-soft` | `text-info-foreground` | `text-info-contrast` |

- Solid colors are contrast-safe with their `*-contrast` text.
- Soft colors are for badges, alerts, chips, and subtle states; use the matching `*-foreground`.
- `text-primary-text` is the accessible accent **text/link** token. `bg-primary` is the accent **action** color.
- Focus: `outline-focus` / `--color-focus`.
- Links: `text-link` / `--color-link`.

## Accent themes

Five accents set only primary:

| Accent | Bright (decorative) | Strong (action/text) | Soft |
|---|---|---|---|
| Sunset | `#f59e0b` | `#b45309` | `#fef3c7` |
| Ocean | `#06b6d4` | `#0e7490` | `#cffafe` |
| Violet | `#6366f1` | `#4f46e5` | `#e0e7ff` |
| Forest | `#14b8a6` | `#0f766e` | `#ccfbf1` |
| Candy | `#ec4899` | `#be185d` | `#fce7f3` |

- `--acc-1` is the bright accent: use for charts and decorative swatches.
- `--acc-1-strong` is the action/text accent: use for `bg-primary`, `text-primary-text`, focus and solid borders.
- `--acc-1-soft` is the light theme tint; in dark mode `--ds-primary-soft` is mixed from the accent into the surface.
- `bg-brand` uses the strong accent gradient so white text remains readable.

## Charts

`--color-chart-1` through `--color-chart-6` are exposed as `bg-chart-*` / `fill`/`stroke` variables. Chart axes and grids use `--color-muted-foreground` and `--color-border`.

## Rules

1. Use semantic tokens for all UI surfaces, text, borders and statuses.
2. Never place body text on a bright accent; use `text-primary-text` or a status foreground.
3. Solid status colors are for buttons, bubbles, dots and small fills; use the `*-contrast` text token.
4. Soft status colors are for chips/alerts; use the matching `*-foreground`.
5. Do not add `dark:` color overrides to components that use semantic tokens.
6. Raw Tailwind palette colors are allowed only for decorative illustrations and the accent preview swatches.
7. Status meaning must not rely on color alone; pair it with text/icons.
8. Keep the accent palette to primary only. Secondary/success/warning/danger/info are fixed.
9. Use `outline-focus` for keyboard focus.
10. Check contrast when introducing a new color pair: 4.5:1 for normal text, 3:1 for large text and UI boundaries.

## Implementation

- Tokens and utilities: `src/styles/globals.css`
- Shared primitives migrated: Button, IconButton, Badge, Alert, Progress, Card, Inputs, Select, Dialog, Drawer, Dropdown, Tabs, Table, DataTable, Pagination, Breadcrumb, Avatar, Toast, Tooltip, DatePicker, Calendar, KPI card.
- Reference page: **Components → Colors** (`/ui/components/colors`)
- Decorative exception: avatar gradient samples in the Avatar showcase.
