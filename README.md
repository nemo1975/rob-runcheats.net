# ROB RUN Cheats

Marketing site for [rob-runcheats.net](https://rob-runcheats.net) — ROB RUN software notes, store listings, roulette tools, setup guidance, and status checks for Windows PC.

ROB RUN is KEFIR’s crime-sandbox title set in Looty Bay. This site documents the current vendor listings for the Windows PC client only. Confirm each product page and the status page before checkout.

## What the listing covers

Features and modules are taken from the live product pages. The site does not invent modules, anti-cheat status, or “undetected” claims.

- Main ROB RUN listing — review features and requirements before purchase
- Rob Run Roulette — casino roulette outcome tools listed separately
- HWID Spoofer — separate utility listing
- Cloud DMA — separate Hyper-V / guided install listing
- Setup and status notes for Windows PC and Early Access patches

## Plans and checkout

Checkout goes through `/go/` (vendor redirect). Re-check the [status](https://rob-runcheats.net/status/) page after every ROB RUN client update.

## Stack

Astro 7, Tailwind CSS 4, Starwind UI. Static output with Cloudflare Pages / Wrangler worker for SEO edge redirects.

## Local

Requires Node.js 22.12 or newer.

```bash
npm install
npm run dev
```

Open [http://localhost:4321](http://localhost:4321).

```bash
npm run build
npm start
```

`npm run build` rebuilds locale dictionaries, generates responsive WebP screenshots, prunes unused images, finalizes the sitemap, and runs IndexNow when configured.

## Useful paths

| Path | Purpose |
| --- | --- |
| `/` | Home — features, guides, updates |
| `/features/` | Module and tool overview |
| `/store/` | Catalog |
| `/store/rob-run/` | Main ROB RUN product |
| `/store/rob-run-roulette/` | Roulette listing |
| `/store/hwid-spoofer/` | HWID Spoofer listing |
| `/store/cloud-dma/` | Cloud DMA listing |
| `/status/` | Compatibility notes after patches |
| `/setup/` | Windows PC setup |
| `/blog/` `/forum/` `/faq/` | Guides, Q&A, FAQ |
| `/go/` | Checkout redirect (not indexed) |

Copy and SEO titles live in `src/i18n/en.ts`, `src/config/pageSeo.ts`, and `public/locales/`. Screenshots are ranked in `src/data/screenshots.ts`. Checkout targets are in `src/config/checkout-redirects.mjs`.

## Deploy

- **Cloudflare Pages / Wrangler:** `wrangler.jsonc` serves `dist/` through `workers/seo-edge.js`.
- **Nixpacks / Node host:** `nixpacks.toml` runs `npm ci`, `npm run build`, then `npm start`.
- After go-live, submit `https://rob-runcheats.net/sitemap.xml` in Search Console. See [docs/search-console.md](docs/search-console.md).

Support: [support@rob-runcheats.net](mailto:support@rob-runcheats.net)

## License

Site source is for the rob-runcheats.net project. ROB RUN, Looty Bay, and KEFIR are trademarks of their owners. This repository is not affiliated with KEFIR.
