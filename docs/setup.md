# Setup

## Requirements

- Node.js 20 or later.
- npm.

## Install and run

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Environment variables

Copy `.env.example` to `.env` if you need to override defaults:

- `VITE_SITE_URL` — optional canonical production URL (defaults to `https://my-portfolio-jade-nine-22.vercel.app`).
- `VITE_AI_CHAT_ENDPOINT` — optional backend endpoint for the AI Assistant (`POST { message, history } -> { reply, action?, followUps? }`). Never place private API keys in `VITE_` variables.

## Production preview

```bash
npm run build
npm run preview
```

## Useful commands

```bash
npm run lint
npm run build
npm run test:e2e
```

## Deployment

The repository deploys from `main` through Vercel. Verify the build passes locally before pushing. When a custom domain is ready, set `VITE_SITE_URL` so canonical/social metadata, `robots.txt`, and `sitemap.xml` are generated together.
