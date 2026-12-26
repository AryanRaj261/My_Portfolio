# Aryan Raj Portfolio

A single-page React 19 portfolio built with Vite, Framer Motion, Three.js, GSAP ScrollTrigger, and Lenis.

Project documentation lives in [`docs/`](docs/), starting with its [documentation index](docs/readme.md).

## Key Features

- Responsive dark and light themes with `Space Grotesk`, `Plus Jakarta Sans`, and `JetBrains Mono` typography.
- Asymmetric Split Showroom Work section featuring **Foodie** and **CardioAssist** in browser-window mockups with a 2-column bento breakdown, top segmented switcher, `Auto` / `Play` slide deck, touch swipe, and 3D multi-plane curtain-swing transitions.
- Rich project options modal displaying stack pills, key highlights, GitHub repository links, and live Vercel URLs.
- Interactive Three.js 3D hero sculpture, 3D-projected contact particle field, parallax section watermarks, and error-boundary fallback (`SceneErrorBoundary`).
- Upgraded Command Palette (`⌘K` / `Ctrl+K`) with grouped navigation, direct project links, one-click email copy with floating toast confirmation, and full keyboard navigation (`↑`/`↓`, `Enter`, `Esc`).
- Mobile navigation sheet with live availability indicator and quick-action buttons (`Résumé`, `Email`, `GitHub`, `LinkedIn`).
- Desktop `ScrollRail` telemetry, live IST clock, full `prefers-reduced-motion` + pause support, and bottom-right AI Assistant powered by `src/data/portfolio.js` (with optional `VITE_AI_CHAT_ENDPOINT` backend support).

## Run locally

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

## Quality checks

```bash
npm run lint
npm run build
npm run test:e2e
```

## Deployment SEO

Copy `.env.example` to `.env` and set the final public site URL before deploying:

```text
VITE_SITE_URL=https://your-domain.example
```

This emits canonical, Open Graph, Twitter, structured-data, sitemap, and robots URLs during the production build. The social image is `public/og-cover.png`. Without `VITE_SITE_URL`, the build uses the default URL in `vite.config.js`.
