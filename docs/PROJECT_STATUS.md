# Project Status & Roadmap

_Last updated: 2026-12-08_

## Current state

### What's built

| Area | Status | Notes |
|---|---|---|
| Main page (`/`) | ✅ Built | Hero, Experience, Certifications, Projects, Activities, Contact |
| Travel page (`/travel`) | ✅ Built | World map (`react-simple-maps`) with 8 locations + location cards |
| Navbar | ✅ Built | Client component, mobile menu, routes `#anchors` back to `/` from other pages |
| Theme switcher | ✅ Built | Light/dark toggle stored in `localStorage`, no-flash inline script in `layout.tsx` |
| Visual style | ✅ Built | "Old-school" restyle (commit `0ee3047`), `btn-google` / `btn-classic` buttons |
| Content source | ✅ Built | Everything comes from `src/lib/data.ts` |
| Unit tests | ✅ Partial | 4 suites / 28 tests, all passing (`Hero`, `Activities`, `ThemeSwitcher`, `data`) |
| E2E tests | ✅ Built | Playwright: `e2e/home.spec.ts`, `e2e/travel.spec.ts` |
| CI | ✅ Partial | Lint, typecheck, unit tests and build on push/PR to `main`; E2E runs only by manual trigger (`workflow_dispatch`) |
| Node.js | ✅ 26.x | Pinned in `.nvmrc` and `package.json` `engines`; CI and Vercel both use it |
| Pre-commit hook | ✅ Built | Husky runs `npm test` |
| Production build | ✅ Passing | Both routes prerender as static pages |
| Deployment | ✅ Partial | Vercel project `portfolio` connected to GitHub (production on `main`, previews on PRs); no custom domain yet |

### Health check (2026-12-08)

- `npm test`: 28/28 passing
- `npm run build`: succeeds
- `npm run lint`: **2 errors**
  - `jest.config.js:1`: `require()` import (`@typescript-eslint/no-require-imports`)
  - `src/components/ThemeSwitcher.tsx:12`: `setState` called synchronously in an effect (`react-hooks/set-state-in-effect`)
- Dependencies: `next` 16.1.6 (16.5.1 available), `react-simple-maps` 3.0.0 (5.0.5 available; currently held up by the d3 `overrides` in `package.json`)

### Known gaps

1. **Placeholder content is still live.** All three projects are template entries ("Project Alpha/Beta/Gamma", `github.com/yourusername/...`, "Used by 500+ developers"). The activities look like template text too (Next.js/Tailwind contributions, "Won best UX at HackSF 2024", rock climbing). Anyone visiting would see made-up claims.
2. **The ACBL experience entry is thin.** It has a one-line generic description.
3. **No credential ID or verification link** on the AWS certification.
4. **SEO and metadata are minimal.** The root title is just "Portfolio". There's no Open Graph/Twitter image, `sitemap.xml`, `robots.txt` or custom favicon (still the default `favicon.ico`).
5. **Docs are out of date.** `DESIGN.md` describes the earlier "Redwood & Moss" design (rounded-2xl cards, gradient chips, blobs), which the old-school restyle replaced. `CLAUDE.md` says dark mode is automatic via `prefers-color-scheme`, but there is now a manual theme switcher.
6. **Leftover scaffolding.** `public/file.svg`, `globe.svg`, `next.svg`, `vercel.svg` and `window.svg` aren't used anywhere.
7. **Duplicated footer.** The same footer is copied into `page.tsx` and `travel/page.tsx` instead of living in `layout.tsx`.
8. **Test coverage holes.** There are no unit tests for `Navbar`, `Experience`, `Projects`, `Certifications`, `Contact` or `Travel`.
9. **CI doesn't run lint, typecheck or build,** so the lint errors above went unnoticed.
10. **Small content fixes.** "Gran Prix" should be "Grand Prix" (Montreal). The coordinate formatting in `travelLocations` is inconsistent.
11. **No custom 404 page.**
12. **No résumé download.**

## Roadmap

Tracked in Linear: [Portfolio Website](https://linear.app/petzportfolio/project/portfolio-website-732d985d0bce) (issues POR-5 to POR-24, in the same order as the numbered tasks below).

### Milestone 1: Ship-ready (must do before going public)

| # | Task | Priority | Size |
|---|---|---|---|
| 1 | Replace placeholder projects with real projects (including this portfolio itself) | Urgent | M |
| 2 | Replace or verify the Activities content | Urgent | S |
| 3 | Flesh out the ACBL experience description and skills | High | S |
| 4 | Fix the 2 lint errors (ThemeSwitcher effect, `jest.config.js` import) | High | S |
| 5 | Add lint + typecheck + build steps to the CI workflow | High | S |
| 6 | Deploy (e.g. Vercel) and connect a custom domain | High | M |
| 7 | Site metadata: real title/description, `metadataBase`, OG/Twitter image, favicon | High | S |

### Milestone 2: Polish

| # | Task | Priority | Size |
|---|---|---|---|
| 8 | Add `sitemap.ts` and `robots.ts` | Medium | S |
| 9 | Move the footer into `layout.tsx` | Low | S |
| 10 | Custom `not-found.tsx` page in site style | Low | S |
| 11 | Remove unused `public/*.svg` scaffolding | Low | S |
| 12 | Add AWS credential ID / verification link | Low | S |
| 13 | Fix travel data typos and formatting | Low | S |
| 14 | Résumé PDF download link in Hero/Contact | Medium | S |
| 15 | Accessibility pass (contrast in both themes, focus states, map alt text, keyboard nav for mobile menu) | Medium | M |

### Milestone 3: Quality & maintenance

| # | Task | Priority | Size |
|---|---|---|---|
| 16 | Unit tests for Navbar, Experience, Projects, Certifications, Contact, Travel | Medium | M |
| 17 | Run E2E in CI on PRs (against a production build) | Medium | S |
| 18 | Upgrade Next.js to latest 16.x | Low | S |
| 19 | Evaluate the `react-simple-maps` upgrade and drop the d3 `overrides` | Low | M |
| 20 | Rewrite `DESIGN.md` for the current old-school design; update the theming note in `CLAUDE.md`/README | Low | S |

### Ideas / backlog (not committed)

- Travel page: photos per location, visit dates, filter by country/year
- Blog/writing section (MDX), if the "Tech Blog" activity becomes real
- Light analytics (e.g. Vercel Analytics)
- Lighthouse budget check in CI
