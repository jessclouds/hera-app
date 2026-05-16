# Hera Partner Website

Premium partner-facing website for Hera, built with Vite, React, TypeScript, and plain CSS.

## Pages

- `/` — Home
- `/product` — Product demo
- `/team` — Team

The site uses lightweight client routing, so the pages feel like separate routes without adding a heavy routing dependency.

## Edit Content

Most copy, links, routes, demo flow data, team members, article cards, CTAs, and asset paths live in:

```txt
src/content/siteContent.ts
```

Theme colors live in:

```txt
src/styles/theme.css
```

Motion and responsive behavior live in:

```txt
src/styles/animations.css
src/styles/responsive.css
```

## Assets

Expected folders:

```txt
public/brand
public/team
public/logos
public/demo
public/animations
public/illustrations
```

Current missing asset notes are tracked in:

```txt
ASSET_TODO.md
```

Demo videos should be placed in:

```txt
public/demo
```

If a demo MP4 is missing, the product page automatically shows an animated React/CSS mockup instead.

## Local Development

```bash
npm install
npm run dev
```

Run checks:

```bash
npm run typecheck
npm run build
```

Preview the production build:

```bash
npm run preview
```

## Deploy to Vercel

Use these settings:

```txt
Root directory: website
Build command: npm run build
Output directory: dist
```

`vercel.json` is included so direct route visits such as `/product` and `/team` serve the React app.

## Deploy to GitHub Pages

From `website`, install dependencies and build:

```bash
npm install
npm run build
```

For a repository project page, build with the repo base path:

```bash
npm run build -- --base=/hera-app/
```

Publish the generated `dist` directory with GitHub Pages or a GitHub Actions workflow. A lightweight `404.html` redirect is included to help direct route refreshes return to the React app.

For a custom domain or root Pages site, the default `/` base path is fine.

## Partnership CTA

The homepage partnership CTA currently uses a `mailto:` fallback to `heraformothers@gmail.com`.
