# Typography standard

Adapted from [Bootstrap 5.2 Typography](https://getbootstrap.com/docs/5.2/content/typography/) for COM Dashboard.

## Review findings

- The app mixed **10px–30px** headings with no documented scale (page titles 20px, error titles 24px, About hero 30px, card titles 14px).
- Body copy was 16px by browser default, while most UI text used 14px/12px without an explicit UI scale.
- Rich text had its own ad-hoc styles, separate from the rest of the app.
- Links, lists, blockquotes, code, and `hr` had no shared content rules.
- There was no monospace token or typography reference page.

## Why two scales

Bootstrap is a document-first framework. This project is an admin application with dense controls, so one scale cannot serve both. The standard therefore has:

1. **Content scale** — Bootstrap-like typography for articles, docs, About/marketing copy, and rich text.
2. **Admin UI scale** — the compact 11–20px scale already used by the dashboard chrome.

## Font families

| Token | Value |
|---|---|
| `--font-sans` | Plus Jakarta Sans → Noto Sans SC → system sans |
| `--font-mono` | SFMono, Menlo, Monaco, Consolas, Liberation Mono, Courier New |

Keep the brand sans. Do not replace it with Bootstrap's native OS stack.

## Content scale

Use for `.prose`, `.h1`–`.h6`, `.display-1`–`.display-6`, and raw content headings.

| Token | Size (responsive) | Weight | Use |
|---|---|---|---|
| `--text-display-1` | `clamp(3rem, 6vw, 5rem)` | 300 | Hero / campaign |
| `--text-display-2` | `clamp(2.75rem, 5.5vw, 4.5rem)` | 300 | Hero |
| `--text-display-3` | `clamp(2.5rem, 5vw, 4rem)` | 300 | Hero |
| `--text-display-4` | `clamp(2.25rem, 4.5vw, 3.5rem)` | 300 | Marketing |
| `--text-display-5` | `clamp(2rem, 4vw, 3rem)` | 300 | Marketing |
| `--text-display-6` | `clamp(1.75rem, 3.5vw, 2.5rem)` | 300 | Marketing |
| `--text-h1` | `clamp(2rem, 3.5vw, 2.5rem)` | 600 | Page/content h1 |
| `--text-h2` | `clamp(1.75rem, 3vw, 2rem)` | 600 | Section |
| `--text-h3` | `clamp(1.5rem, 2.5vw, 1.75rem)` | 600 | Subsection |
| `--text-h4` | `clamp(1.25rem, 2vw, 1.5rem)` | 600 | Subsection |
| `--text-h5` | `1.25rem` | 600 | Minor |
| `--text-h6` | `1rem` | 600 | Minor |
| `--text-body` | `1rem` | 400 | Content body |
| `--text-lead` | `1.25rem` | 400 | Intro copy |
| `--text-small` | `0.875rem` | 400 | Fine print |

Content line heights: headings `1.2`; body `1.5` globally, `1.65` inside `.prose`; lead `1.6`.

## Admin UI scale

Use these for application chrome and data UI.

| Class | Size / line | Weight | Use |
|---|---|---|---|
| `.ui-title` | 20 / 24 | 700 | Page header |
| `.ui-card-title` | 14 / 20 | 600 | Card headers |
| `.ui-body` | 14 / 20 | 400 | Default UI body |
| `.ui-small` | 14 / 20 | 400 | Secondary UI |
| `.ui-caption` | 12 / 16 | 400 | Labels, metadata |
| `.ui-micro` | 11 / 16 | 500 | Badges, counts, microcopy |

Do not invent intermediate sizes such as 13px or 15px. 10px is reserved for notification counts only.

## Classes

```html
<p class="display-5">Display 5</p>
<p class="h1">Heading 1</p>
<p class="lead">Intro paragraph</p>
<p class="text-muted">Secondary text</p>
<ul class="list-unstyled">…</ul>
<ul class="list-inline"><li class="list-inline-item">…</li></ul>
<blockquote class="blockquote">…</blockquote>
<p class="blockquote-footer">Someone in <cite>Source</cite></p>
```

- `.display-1`–`.display-6` — marketing/hero only.
- `.h1`–`.h6` — heading styling without changing the element.
- `.lead` — one intro paragraph per section.
- `.small`, `.mark`, `.initialism` — Bootstrap-compatible helpers.
- `.text-muted` — slate-400 secondary text.
- `.list-unstyled`, `.list-inline`, `.list-inline-item` — list helpers.
- `.blockquote`, `.blockquote-footer` — quote and attribution.

## Prose

Use `.prose` on content surfaces only:

- article/documentation bodies
- About/marketing copy blocks
- rich-text output (`.rte-content` in the editor)

It provides 16px/1.65 text, 68ch measure, bordered blockquotes, underlined links, code/pre, lists, figures, definition lists, abbreviations, and `hr`.

```html
<div class="prose max-w-none">
  <h2>Section</h2>
  <p>Body copy with <a href="#">a link</a> and <code>inline code</code>.</p>
</div>
```

Do **not** apply `.prose` to app chrome, cards, tables, or navigation.

## Bootstrap differences

We deliberately adapt rather than copy:

- **Brand font** instead of the native OS stack.
- **Responsive clamp()** instead of Sass/RFS.
- **600 heading weight** instead of Bootstrap's 500; display headings stay 300.
- **Lead weight 400** instead of 300 for better legibility with Plus Jakarta Sans.
- **Compact UI scale** beside the content scale.
- **Links are underlined only inside `.prose`**, because app navigation uses `<a>` elements and should not inherit content link underlines.
- **Paragraph/heading margins are scoped to `.prose`**, so the app's flex/gap layouts remain stable.

## Rules

1. One `h1` per page; do not skip heading levels.
2. Headings in app chrome use `.ui-title` / `.ui-card-title`, not `.display-*`.
3. Long-form copy uses `.prose`; never size individual paragraphs ad hoc.
4. Body copy: 16px content / 14px UI. Do not use 12px for paragraphs.
5. Keep line length between 60–75ch for prose.
6. Use `font-mono` for code, IDs, and technical values.
7. Use color + weight, not size alone, to create hierarchy.
8. Dark mode must use the same scale; only colors change.
9. RTL: use logical utilities and `border-inline-start`; do not add physical left/right styles.
10. Prefer semantic elements (`h2`, `p`, `ul`, `blockquote`, `code`) before utility classes.

## Implementation

- Tokens and classes: `src/styles/globals.css`
- Page title: `src/components/layout/PageHeader.tsx`
- Card title: `src/components/ui/card.tsx`
- Rich text: `src/components/ui/rich-text-editor.tsx`
- Reference page: **Components → Typography** (`/ui/components/typography`)
