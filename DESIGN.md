# Design System — Departure Board

## Concept

The site borrows from transit signage: a split-flap departure board, platform concrete, signal blue, and one amber highlight. It fits the subject: someone who travels, follows F1, and started out building logistics dashboards for a barge line.

**One loud element.** The hero name renders as split-flap tiles that roll through a few characters on page load and settle. Everything else is quiet: plain type, hairline rows, and very few boxes.

---

## Color Palette

All colors are CSS custom properties in `src/app/globals.css`, exposed to Tailwind through `@theme inline`.

| Token                | Light     | Dark      | Role                          |
|----------------------|-----------|-----------|-------------------------------|
| `--background`       | `#e8ecf0` | `#0d1524` | Platform concrete / night navy |
| `--foreground`       | `#141a22` | `#e4e9f0` | Timetable ink                 |
| `--card`             | `#f6f8fa` | `#142036` | Project cards, map panel      |
| `--border`           | `#c9d1da` | `#24324c` | Hairline rows                 |
| `--muted`            | `#55606e` | `#94a1b7` | Secondary text                |
| `--accent`           | `#2447c9` | `#86a8ff` | Signal blue: links, primary button |
| `--accent-secondary` | `#e3a008` | `#ffc23d` | Platform amber: markers, focus ring (never body text) |
| `--flap` / `--flap-top` / `--flap-ink` | `#1a1f27` / `#232a34` / `#f4f1e6` | `#1c283e` / `#24324b` / `#f6f1de` | Split-flap tiles |

---

## Typography

- **Display:** Big Shoulders (condensed, signage-inspired). Used for the flap tiles, section headings, card and row titles, and the navbar name.
- **Body:** Public Sans at 16px, line-height 1.6, tabular numerals on.
- Section headings are sentence case. No all-caps labels and no monospace labels.

---

## Components

| Component       | Treatment                                                            |
|-----------------|----------------------------------------------------------------------|
| `FlapText`      | Split-flap tiles. CSS-only roll animation, skipped under `prefers-reduced-motion`. Real text is exposed through an `sr-only` span. |
| `SectionHeading`| Shared `h2` in Big Shoulders, used by every section                  |
| Navbar          | Translucent background with blur, muted links that darken on hover   |
| Hero            | Flap-tile name, title, bio, amber location dot, primary and secondary buttons |
| Experience / Certifications | Timetable rows: dates on the left, details on the right, hairline separators |
| Projects        | The only cards on the page (`bg-card`, one level deep)               |
| Activities      | Plain two-column list, no boxes                                      |
| Travel          | Map in a single panel. Locations listed under a top rule that turns amber on hover |
| 404             | "404" rendered as flap tiles                                         |

The share image (`opengraph-image.tsx`) and the icons (`icon.svg`, `apple-icon.tsx`) use the same flap-tile style.

---

## Rules

- Keep boxes to one level, and keep tags as plain text joined with `·` (see `CLAUDE.md`).
- Spend boldness in the hero only. Don't add entrance animations or hover effects to other sections.
- Base element styles live in `@layer base` so Tailwind utilities can override them.
