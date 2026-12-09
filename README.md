# Bui Binh Duong — Developer Portfolio

Personal portfolio website for **Bui Binh Duong**, Software Developer (Hanoi, Vietnam).
Bilingual (English / Tiếng Việt), responsive, built as a static React app and deployed on Cloudflare Workers.

**Live:** https://portfolio.duong-bui.workers.dev · Tiếng Việt: https://portfolio.duong-bui.workers.dev/?lang=vi

## Tech

- **React 19** + **Vite** — component-based single page, static build
- Plain CSS with design tokens (custom properties), no UI framework
- Self-hosted fonts via `@fontsource` (Lexend variable for headings, Be Vietnam Pro, JetBrains Mono — all with full Vietnamese glyphs)
- Tiny i18n layer (`src/i18n.jsx`): React context + `{ en, vi }` content objects, `?lang=vi` URL support, choice saved in `localStorage`
- Scroll-reveal with `IntersectionObserver`; animations disabled under `prefers-reduced-motion`
- Project visuals are drawn in code (HTML/CSS/SVG), so there are no screenshots to keep in sync

## Structure

```
src/
  data/content.js        ← every piece of text on the site (edit this to update the CV)
  i18n.jsx               ← language context, t() helper, **bold** renderer
  components/
    Nav, Hero, Marquee, About, InfoGrid, SectionBand,
    Experience, Projects, ProjectVisual, Contact, icons
  styles.css             ← tokens + all styles
public/
  Bui-Binh-Duong-CV.pdf  ← downloadable CV
  avatar.jpg             ← portrait (optional; falls back to initials)
```

## Run locally

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # outputs dist/
```

## Deploy (Cloudflare Workers)

The Cloudflare Worker `portfolio` is connected to this GitHub repo: every push to `main` rebuilds and deploys.

| Setting | Value |
| --- | --- |
| Build command | `npm run build` |
| Deploy command | `npx wrangler deploy` |

`wrangler.jsonc` tells Wrangler to upload the static `dist/` folder as Worker assets (no Worker script needed).
Check locally with `npx wrangler deploy --dry-run` after `npm run build`.

## Design credit

Layout inspired by the Behance project
[“Graphic Design – Portfolio” by Sebastian Baldeon](https://www.behance.net/gallery/220534229/Graphic-Design-Portfolio)
(cream paper, electric blue, condensed display type, marquee strips), adapted for a software developer.
Tech logos in `src/assets/tech/` are from [Devicon](https://devicon.dev) (MIT License, see `LICENSE-devicon.txt`).
All other content and code in this repository are my own.
