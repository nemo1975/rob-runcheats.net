/** Static path redirects (301). Keys are pathname without query/hash. */
export const PATH_REDIRECTS = new Map([
  ['/blog', '/blog/'],
  ['/about', '/about/'],
  ['/contact', '/support/'],
  ['/contact/', '/support/'],
  ['/support', '/support/'],
  ['/privacy', '/privacy/'],
  ['/terms', '/terms/'],
  ['/faq', '/faq/'],
  ['/features', '/features/'],
  ['/store', '/store/'],
  ['/status', '/status/'],
  ['/preview', '/preview/'],
  ['/setup', '/setup/'],
  ['/reviews', '/reviews/'],
  ['/cheats', '/rob-run-cheats-what-to-review/'],
  ['/cheats/', '/rob-run-cheats-what-to-review/'],
  ['/cheats/lite', '/store/'],
  ['/cheats/lite/', '/store/'],
  ['/cheats/pro', '/store/'],
  ['/cheats/pro/', '/store/'],
  ['/cheats/elite', '/store/'],
  ['/cheats/elite/', '/store/'],
  ['/cheats/compare', '/features/'],
  ['/cheats/compare/', '/features/'],
  ['/esp', '/rob-run-player-esp-guide/'],
  ['/esp/', '/rob-run-player-esp-guide/'],
  ['/aim', '/rob-run-soft-aim-guide/'],
  ['/aim/', '/rob-run-soft-aim-guide/'],
  ['/flight', '/rob-run-vehicle-markers-guide/'],
  ['/flight/', '/rob-run-vehicle-markers-guide/'],
  ['/radar', '/rob-run-radar-features-guide/'],
  ['/radar/', '/rob-run-radar-features-guide/'],
  ['/nodes', '/rob-run-gathering-node-esp-guide/'],
  ['/nodes/', '/rob-run-gathering-node-esp-guide/'],
  ['/world', '/rob-run-world-markers-guide/'],
  ['/world/', '/rob-run-world-markers-guide/'],
  ['/pc', '/rob-run-windows-pc-setup-guide/'],
  ['/pc/', '/rob-run-windows-pc-setup-guide/'],
  ['/compat', '/rob-run-compatibility-and-status/'],
  ['/compat/', '/rob-run-compatibility-and-status/'],
  ['/plans', '/rob-run-monthly-vs-lifetime-plans/'],
  ['/plans/', '/rob-run-monthly-vs-lifetime-plans/'],
  ['/classes', '/rob-run-roles-cops-and-clans/'],
  ['/classes/', '/rob-run-roles-cops-and-clans/'],
  ['/guide', '/rob-run-gameplay-heists-and-wipes/'],
  ['/guide/', '/rob-run-gameplay-heists-and-wipes/'],
  ['/release', '/rob-run-early-access-and-pc-client/'],
  ['/release/', '/rob-run-early-access-and-pc-client/'],
  ['/na', '/rob-run-regions-and-looty-bay-servers/'],
  ['/na/', '/rob-run-regions-and-looty-bay-servers/'],
  ['/products/dota-2-cheats', '/store/'],
  ['/products/dota-2-cheats/', '/store/'],
  ['/products/dota-2-cheats/elite', '/store/'],
  ['/products/dota-2-cheats/elite/', '/store/'],
  ['/products/dota-2-cheats/utilities', '/store/'],
  ['/products/dota-2-cheats/utilities/', '/store/'],
  ['/products/the-isle-hacks', '/store/'],
  ['/products/the-isle-hacks/', '/store/'],
]);

/** Paths that should not receive a forced trailing slash. */
export const TRAILING_SLASH_SKIP = /\.[a-z0-9]+$/i;

export function resolvePathRedirect(pathname) {
  const direct = PATH_REDIRECTS.get(pathname);
  if (direct) return direct;

  if (pathname !== '/' && !pathname.endsWith('/') && !TRAILING_SLASH_SKIP.test(pathname)) {
    return `${pathname}/`;
  }

  return null;
}
