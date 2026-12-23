# Aryan Raj Portfolio

A single-page React 19 portfolio built with Vite, Framer Motion, Three.js, GSAP ScrollTrigger, and Lenis.

Project documentation lives in [`docs/`](docs/), starting with its [documentation index](docs/readme.md).

## Key Features

- Responsive dark and light themes with `Space Grotesk`, `Plus Jakarta Sans`, and `JetBrains Mono` typography.
- Interactive Three.js 3D hero sculpture, 3D-projected contact particle field, and error-boundary fallback (`SceneErrorBoundary`).
- GSAP ScrollTrigger parallax, perspective card tilt with cursor glare, magnetic CTAs, and desktop `ScrollRail` telemetry.
- Command palette (`⌘K` / `Ctrl+K`), one-click email copy, live IST clock, and full `prefers-reduced-motion` + pause support.
- Bottom-right AI Assistant powered by `src/data/portfolio.js` (with optional `VITE_AI_CHAT_ENDPOINT` backend support).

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
