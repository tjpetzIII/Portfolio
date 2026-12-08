# Project Status & Roadmap

_Last updated: 2026-12-08_

Tracked in Linear: [Portfolio Website](https://linear.app/petzportfolio/project/portfolio-website-732d985d0bce).

## Current state

| Area | Status | Notes |
|---|---|---|
| Main page (`/`) | ✅ Built | Hero, Experience, Certifications, Projects, Activities, Contact |
| Travel page (`/travel`) | ✅ Built | World map (`react-simple-maps` 5) with 8 locations + location cards |
| 404 page | ✅ Built | `src/app/not-found.tsx` in site style |
| Navbar / Footer | ✅ Built | Navbar with keyboard-accessible mobile menu; one shared footer in `layout.tsx` |
| Theme switcher | ✅ Built | Light/dark toggle stored in `localStorage`, no-flash inline script in `layout.tsx` |
| Visual style | ✅ Built | Early-2000s web look. A departure-board redesign is open in PR #19, which also rewrites `DESIGN.md` (still describes an older design until then) |
| Content source | ✅ Built | Everything comes from `src/lib/data.ts` |
| Metadata / SEO | ✅ Built | Title, description, Open Graph/Twitter card, generated share image, favicon, `sitemap.xml`, `robots.txt` |
| Accessibility | ✅ Built | Lighthouse 100 on `/` and `/travel`; axe-core checks in E2E for both themes |
| Unit tests | ✅ Built | Every component and page has a Jest suite |
| E2E tests | ✅ Built | Playwright runs against every Vercel deployment (preview and production) |
| CI | ✅ Built | Lint, typecheck, unit tests and build on every push/PR; E2E reported back to Vercel |
| Dependencies | ✅ Current | Next.js 16.5.1, `react-simple-maps` 5.0.5; no `overrides` or `legacy-peer-deps` |
| Deployment | ✅ Built | Vercel project `portfolio` at https://portfolio-drab-psi-85.vercel.app (production on `main`, previews on PRs). Staying on the Vercel URL for now; no custom domain (POR-10) |

## Open work

| Linear | Task | Blocked on |
|---|---|---|
| POR-5 | Replace placeholder projects with real projects | Real project details |
| POR-6 | Replace or verify the Activities content | Real activity details |
| POR-16 | Add the AWS credential ID and Credly verification link | Credential ID and badge URL |
| POR-18 | Add a résumé PDF download | The résumé PDF |

## Ideas / backlog (not committed)

- Travel page: photos per location, visit dates, filter by country/year
- Blog/writing section (MDX), if the "Tech Blog" activity becomes real
- Light analytics (e.g. Vercel Analytics)
- Lighthouse budget check in CI
- `npm audit` reports advisories in transitive dependencies (e.g. `picomatch`, `sharp`); review and update when fixes land upstream
