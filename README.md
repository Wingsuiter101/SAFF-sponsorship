# SAFF Women's Championship 2026 — Title Sponsorship Proposal

Brief sponsorship tiers overview (brand-agnostic). Full Title Sponsor deck at `/full/`.

## Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## GitHub Pages

The site deploys to: **https://wingsuiter101.github.io/Saff-sponsor-title/**

- **main** — source code
- **gh-pages** — static export from `next build` (auto-deployed via GitHub Actions)

### Local GitHub Pages build

```bash
# Windows PowerShell
$env:GITHUB_PAGES="true"
npm run build:gh-pages
```

Output is in `out/`. Configuration uses `basePath: /Saff-sponsor-title` and `trailingSlash: true` for correct GitHub Pages routing.

## Stack

- Next.js 16 (App Router, static export for Pages)
- Tailwind CSS v4
- Framer Motion
- Lucide React
