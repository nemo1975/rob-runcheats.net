# Search Console workflow (rob-runcheats.net)

Verify the domain at your DNS provider — no HTML meta tags in the repo.

## Setup (once)

1. Open [Google Search Console](https://search.google.com/search-console) and add the **domain** property for `rob-runcheats.net` if it is not already there.
2. Under **Sitemaps**, submit: `https://rob-runcheats.net/sitemap.xml`
3. Repeat in [Bing Webmaster Tools](https://www.bing.com/webmasters) if you use Bing.

## Monthly tune (15 minutes)

1. Search Console → **Performance** → **Search results**.
2. Sort by **Impressions** (last 28 days).
3. For each query that already maps to a page, open the matching path in [`src/config/pageSeo.ts`](../src/config/pageSeo.ts).
4. Adjust `title` and `description` so the primary query appears naturally in the title (keep the title under ~60 characters where possible).
5. Deploy. Wait 1–2 weeks before judging click-through changes.

Do not add undetected, bypass, or live anti-cheat claims. Compatibility copy should point at `/status/`.

## Homepage SEO (shipped)

| Field | Value |
| --- | --- |
| Title | ROB RUN Cheats for PC \| Features & Guides |
| Meta description | ROB RUN Cheats for Windows PC — review listed software, features, roulette tools, and setup notes before checkout on rob-runcheats.net. |
| H1 | ROB RUN Cheats / Cheats, Features & Guides for PC |
| Primary keyword | rob run cheats |

## Path cheat sheet

| Common query intent | Edit path in `pageSeo.ts` |
| ------------------- | ------------------------- |
| rob run cheats (broad) | `/` |
| features / modules | `/features/` |
| store / buy / price | `/store/` |
| main ROB RUN listing | `/store/rob-run/` |
| rob run roulette | `/store/rob-run-roulette/` |
| hwid spoofer | `/store/hwid-spoofer/` |
| cloud dma | `/store/cloud-dma/` |
| Windows PC setup | `/setup/` |
| compatibility after a patch | `/status/` |
| guides / blog | `/guides/`, `/blog/` |
| FAQ / refund / support | `/faq/`, `/support/`, `/terms/` |

Product and blog pages still use their own titles from content. Add a `PAGE_SEO` entry only when you want a fixed override for a specific pathname.
