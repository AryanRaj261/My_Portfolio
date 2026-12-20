# Aryan Raj Portfolio

A single-page React portfolio built with Vite and Framer Motion.

Project documentation lives in [`docs/`](docs/), starting with its [documentation index](docs/readme.md).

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
npm run typecheck
npm run test:e2e
```

## AI Assistant

The bottom-right AI Assistant answers questions directly from `src/data/portfolio.js` with zero backend required. To connect a live backend LLM endpoint, set `VITE_AI_CHAT_ENDPOINT` in `.env` (see `.env.example`). Never expose private API keys in `VITE_` variables.

## Deployment SEO

Copy `.env.example` to `.env` and set the final public site URL before deploying:

    VITE_SITE_URL=https://your-domain.example

This emits canonical, Open Graph, Twitter, structured-data, sitemap, and robots URLs during the production build. The social image is `public/og-cover.png`. Without `VITE_SITE_URL`, the build uses the stable default URL in `vite.config.js`.

## Browser checks

Run `npm run test:e2e` to check primary navigation, project switching, and the mobile navigation menu.
