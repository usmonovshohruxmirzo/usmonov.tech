# usmonov.tech

Personal portfolio of **Shohruhmirzo Usmonov** - full-stack software engineer.

Built with Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS and the [`@nitrobrain/ui`](https://www.npmjs.com/package/@nitrobrain/ui) design system.

## Pages

- `/` - landing page: intro, stats, selected projects, focus areas
- `/about` - bio, layered skills, working principles
- `/projects` - filterable projects and published packages (npm, NuGet, PyPI)
- `/experience` - career timeline and open-source work
- `/contact` - direct contact details, inquiry form and FAQs
- `/resume` - print-friendly résumé (use **Save as PDF** to export)

## Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

```bash
npm run dev     # start the dev server
npm run build   # production build
npm run start   # serve the production build
npm run lint    # run ESLint (flat config)
```

## Project structure

```
src/
  app/          # routes, metadata, sitemap/robots, OG image
  components/   # shared UI components
  data/         # profile, projects, experience, skills, packages, socials
  lib/          # shared helpers (OG image renderer)
```

All editable content lives in `src/data/` - update profile details, projects, experience and packages there.

## SEO

- Per-page metadata and canonical URLs
- Generated Open Graph / Twitter images (`src/app/opengraph-image.tsx`, `src/lib/og.tsx`)
- `sitemap.xml` and `robots.txt` via Next.js metadata routes
- Person JSON-LD structured data in the root layout
