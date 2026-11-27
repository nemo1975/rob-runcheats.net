import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import { sitemapSerialize } from './src/config/sitemap.ts';

export default defineConfig({
  site: 'https://rob-runcheats.net',
  trailingSlash: 'always',
  redirects: {
    '/contact/': '/support/',
    '/products/dota-2-cheats/': '/store/',
    '/products/the-isle-hacks/': '/store/',
    '/products/aion-2/': '/store/rob-run/',
    '/products/rob-run/': '/store/rob-run/',
    '/blog/features/': '/intel/',
    '/blog/guides/': '/guides/',
    '/blog/setup/': '/howto/',
    '/blog/updates/': '/updates/',
    '/go/the-isle/': '/go/rob-run/',
    '/go/aion-2/': '/go/rob-run/',
    '/go/aion-2/monthly/': '/go/rob-run/',
    '/go/aion-2/lifetime/': '/go/rob-run/',
    '/store/aion-2/': '/store/rob-run/',
    '/the-isle-hacks-evrima/': '/rob-run-cheats-what-to-review/',
    '/the-isle-player-esp/': '/rob-run-player-esp-guide/',
    '/the-isle-dinosaur-esp/': '/rob-run-world-markers-guide/',
    '/the-isle-health-esp/': '/rob-run-player-esp-guide/',
    '/the-isle-aimbot/': '/rob-run-soft-aim-guide/',
    '/the-isle-hacks-pc-setup/': '/rob-run-windows-pc-setup-guide/',
    '/the-isle-radar-features/': '/rob-run-radar-features-guide/',
    '/the-isle-esp-terminology/': '/rob-run-player-esp-guide/',
    '/the-isle-compatibility-eac/': '/rob-run-compatibility-and-status/',
    '/the-isle-monthly-vs-lifetime/': '/rob-run-monthly-vs-lifetime-plans/',
  },
  compressHTML: true,
  prefetch: {
    prefetchAll: false,
    defaultStrategy: 'hover',
  },
  devToolbar: {
    enabled: false,
  },
  integrations: [
    sitemap({
      filter: (page) => {
        const path = new URL(page).pathname;
        if (['/404/', '/go/', '/monthly/', '/lifetime/', '/search/', '/contact/'].includes(path)) {
          return false;
        }
        if (path.startsWith('/blog/') && path !== '/blog/') return false;
        if (path.startsWith('/forum/') && path !== '/forum/') return false;
        return true;
      },
      serialize: sitemapSerialize,
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
    build: {
      cssMinify: true,
      minify: 'esbuild',
      target: 'es2022',
      modulePreload: { polyfill: false },
    },
  },
  build: {
    // Keep critical CSS inlined; ship larger sheets as cacheable files to cut HTML weight.
    inlineStylesheets: 'auto',
  },
});
