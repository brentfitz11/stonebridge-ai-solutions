# Stonebridge AI Solutions

Marketing site for [stonebridgeaisolutions.com](https://stonebridgeaisolutions.com). This is a Next.js App Router project configured for Cloudflare Pages static export. `wrangler.jsonc` also serves `./out` via Cloudflare Workers Static Assets (`npx wrangler deploy`).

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

## Cloudflare Workers

If this repository is connected as a Cloudflare Worker, `wrangler.jsonc` points Static Assets at `./out`. After `npm run build`, deploy with `npx wrangler deploy`. Pull request previews use `npx wrangler preview`, which needs the empty `previews` block in `wrangler.jsonc`.

## Build

```bash
npm run build
```

The static site is written to `out/`.
