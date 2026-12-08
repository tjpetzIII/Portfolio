# Design System: Early-2000s Web

## Concept

The site looks like the web around 2003: a white page, blue underlined links, grey boxes, bevelled buttons and Google's four-colour wordmark. It's plain and fast, with no gradients, shadows, blur or rounded corners.

The dark theme keeps the same structure with a "dark terminal" palette.

---

## Colour Tokens

Defined as CSS custom properties in `src/app/globals.css`. Tailwind v4 reads them through `@theme inline`, so use the semantic class names (`bg-background`, `text-muted`, `text-accent`, `border-border`, `bg-card`) rather than Tailwind's default palette.

| Token | Light | Dark | Used for |
|---|---|---|---|
| `--background` | `#ffffff` | `#111111` | Page background |
| `--foreground` | `#000000` | `#dddddd` | Body text |
| `--card` | `#eeeeee` | `#1e1e1e` | Card and navbar background |
| `--border` | `#cccccc` | `#444444` | Card borders, map countries |
| `--muted` | `#555555` | `#aaaaaa` | Secondary text |
| `--accent` | `#3366cc` | `#6699ff` | Links, headings, focus outline |
| `--accent-hover` | `#1a0dab` | `#8ab4f8` | Link hover |
| `--accent-secondary` | `#cc0000` | `#ff6666` | Skill/tech text, map markers, highlights |
| `--accent-secondary-hover` | `#990000` | `#ff9999` | Hover for secondary accents |

All pairs pass WCAG AA contrast. `e2e/a11y.spec.ts` checks this with axe-core in both themes.

### Theme switching

- The theme follows `prefers-color-scheme` until the visitor picks one with the switcher in the navbar (`ThemeSwitcher.tsx`). The choice is saved in `localStorage`.
- An inline script in `layout.tsx` sets `data-theme` on `<html>` before the page paints, so there's no flash of the wrong theme. `<html>` has `suppressHydrationWarning` because of this.
- The dark palette is defined twice: under `@media (prefers-color-scheme: dark)` for `:root:not([data-theme="light"])`, and under `[data-theme="dark"]`.

---

## Typography

- **Body:** Verdana/Arial at 13px, set on `body` in `globals.css`.
- **Display:** `Arial Black` for the hero name, section headings and the 404 number.
- **Monospace:** dates, locations, category labels and skill lists (`font-family: monospace`).
- **Hero name:** each letter cycles through `GOOGLE_COLORS` (blue, red, yellow, blue, green, red), defined in `src/lib/site.ts`. The share image and the 404 page use the same colours.

---

## Components and Patterns

### Section headings
An `Arial Black` heading in `--accent` with a 2px accent `<hr>` underneath. Each section component has its own small `SectionHeading`. It's an `<h2>` on the main page and an `<h1>` on the travel page.

### Cards
Flat `bg-card` boxes with a 1px `--border` outline and one coloured edge:
- Experience: 3px left border in `--accent`
- Certifications: 3px left border in `--accent-secondary`
- Projects: 2px top border in `--accent`
- Activities: 2px top border in `--accent-secondary`

`.card-gradient-hover` only tints the background slightly on hover (5% accent).

### Inline labels
Skills, tech stacks and categories are **plain text**, joined with ` · ` in a monospace font. They're never chips, pills or boxed tags. Cards are the only level of box, and boxes are never nested.

### Buttons
- `.btn-google`: solid `#3366cc` with a darker border and white text. Used for the primary action.
- `.btn-classic`: a grey bevelled button (light top and left edges, dark bottom and right). Used for the secondary action.

### Links
`--accent` blue and underlined, like classic hyperlinks. Bracketed text links (`[src]`, `[live]`, `[ menu ]`) fit the style.

### Focus
Every interactive element gets a 2px `--accent` outline with a 2px offset on `:focus-visible`. Keyboard users see it; mouse clicks don't trigger it.

### Profile picture
No border, ring or outline, ever.

---

## Page Summary

| Area | Notable detail |
|---|---|
| Navbar | `bg-card` bar with a 2px accent bottom border, underlined links, theme switcher, `[ menu ]` toggle on mobile |
| Hero | "Hi, my name is" in red, Google-coloured name, borderless photo, `btn-google` and `btn-classic` buttons |
| Experience / Certifications / Projects / Activities | Cards as above |
| Contact | `btn-google` "Say Hello", underlined GitHub/LinkedIn links, © line |
| Travel | Grey world map (`react-simple-maps`) with red markers. Hovering a card highlights its country in red and labels the marker |
| 404 | Google-coloured "404", "That's an error.", buttons home and to travel |
| Footer | One shared footer in `layout.tsx` |
| Share image | `opengraph-image.tsx`: white card styled like the Hero (Archivo Black name, Geist body) |
| Favicon | "TP" monogram in Google blue and red (`icon.svg`, `apple-icon.tsx`) |
