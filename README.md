# Stonebridge AI Solutions

Marketing site for [stonebridgeaisolutions.com](https://stonebridgeaisolutions.com). This is a Next.js App Router project configured for Cloudflare Pages static export.

## Local development

```bash
npm install
npm run dev
```

## Cloudflare Pages

Connect this repository and use:

- **Build command:** `npm run build`
- **Build output directory:** `out`
- **Node version:** `22`

Pushes to `main` deploy automatically. The site is a static export with no Postgres or server runtime.

## Build

```bash
npm run build
```

The static site is written to `out/`.
