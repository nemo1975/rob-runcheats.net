import { PRODUCT_BASE } from '../config/site';

/** Normalize internal paths to match trailingSlash: 'always' and canonical URLs. */
export function withTrailingSlash(path: string): string {
  if (!path || path.startsWith('http') || path.startsWith('#') || path.startsWith('mailto:')) {
    return path;
  }
  const [pathname, hash = ''] = path.split('#');
  const normalized = pathname === '/' || pathname.endsWith('/') ? pathname : `${pathname}/`;
  return hash ? `${normalized}#${hash}` : normalized;
}

const BLOG_TOPIC_PATHS: Record<string, string> = {
  features: '/intel/',
  guides: '/guides/',
  setup: '/howto/',
  updates: '/updates/',
};

/** Former nested or leftover URLs → current single-segment routes. */
export const LEGACY_PATH_MAP: Record<string, string> = {
  '/rob-run-cheats-what-to-review/lite': PRODUCT_BASE,
  '/rob-run-cheats-what-to-review/lite/': PRODUCT_BASE,
  '/rob-run-cheats-what-to-review/pro': PRODUCT_BASE,
  '/rob-run-cheats-what-to-review/pro/': PRODUCT_BASE,
  '/rob-run-cheats-what-to-review/elite': PRODUCT_BASE,
  '/rob-run-cheats-what-to-review/elite/': PRODUCT_BASE,
  '/rob-run-cheats-what-to-review/compare': '/features/',
  '/rob-run-cheats-what-to-review/compare/': '/features/',
  '/contact': '/support/',
  '/contact/': '/support/',
  '/products/dota-2-cheats': PRODUCT_BASE,
  '/products/dota-2-cheats/': PRODUCT_BASE,
  '/products/the-isle-hacks': PRODUCT_BASE,
  '/products/the-isle-hacks/': PRODUCT_BASE,
  '/products/aion-2': PRODUCT_BASE,
  '/products/aion-2/': PRODUCT_BASE,
  '/products/rob-run': PRODUCT_BASE,
  '/products/rob-run/': PRODUCT_BASE,
  '/blog/features': '/intel/',
  '/blog/features/': '/intel/',
  '/blog/guides': '/guides/',
  '/blog/guides/': '/guides/',
  '/blog/setup': '/howto/',
  '/blog/setup/': '/howto/',
  '/blog/updates': '/updates/',
  '/blog/updates/': '/updates/',
  '/go/the-isle': '/go/rob-run/',
  '/go/the-isle/': '/go/rob-run/',
  '/go/aion-2': '/go/rob-run/',
  '/go/aion-2/': '/go/rob-run/',
  '/go/aion-2/monthly': '/go/rob-run/',
  '/go/aion-2/monthly/': '/go/rob-run/',
  '/go/aion-2/lifetime': '/go/rob-run/',
  '/go/aion-2/lifetime/': '/go/rob-run/',
  '/go/dota-2': '/go/rob-run/',
  '/go/dota-2/': '/go/rob-run/',
  '/the-isle-hacks-evrima': '/rob-run-cheats-what-to-review/',
  '/the-isle-hacks-evrima/': '/rob-run-cheats-what-to-review/',
  '/the-isle-player-esp': '/rob-run-player-esp-guide/',
  '/the-isle-player-esp/': '/rob-run-player-esp-guide/',
  '/the-isle-dinosaur-esp': '/rob-run-world-markers-guide/',
  '/the-isle-dinosaur-esp/': '/rob-run-world-markers-guide/',
  '/the-isle-health-esp': '/rob-run-player-esp-guide/',
  '/the-isle-health-esp/': '/rob-run-player-esp-guide/',
  '/the-isle-aimbot': '/rob-run-soft-aim-guide/',
  '/the-isle-aimbot/': '/rob-run-soft-aim-guide/',
  '/the-isle-hacks-pc-setup': '/rob-run-windows-pc-setup-guide/',
  '/the-isle-hacks-pc-setup/': '/rob-run-windows-pc-setup-guide/',
  '/the-isle-radar-features': '/rob-run-radar-features-guide/',
  '/the-isle-radar-features/': '/rob-run-radar-features-guide/',
  '/the-isle-esp-terminology': '/rob-run-player-esp-guide/',
  '/the-isle-esp-terminology/': '/rob-run-player-esp-guide/',
  '/the-isle-compatibility-eac': '/rob-run-compatibility-and-status/',
  '/the-isle-compatibility-eac/': '/rob-run-compatibility-and-status/',
  '/the-isle-monthly-vs-lifetime': '/rob-run-monthly-vs-lifetime-plans/',
  '/the-isle-monthly-vs-lifetime/': '/rob-run-monthly-vs-lifetime-plans/',
};

function flattenNestedPath(pathname: string): string {
  const mapped = LEGACY_PATH_MAP[pathname];
  if (mapped) return mapped;

  const blogArticle = pathname.match(/^\/blog\/([^/]+)\/?$/);
  if (blogArticle) {
    const slug = blogArticle[1];
    if (slug && slug !== 'features' && slug !== 'guides' && slug !== 'setup' && slug !== 'updates') {
      return `/${slug}/`;
    }
  }

  const forumArticle = pathname.match(/^\/forum\/([^/]+)\/?$/);
  if (forumArticle?.[1]) return `/${forumArticle[1]}/`;

  return pathname;
}

export function normalizeInternalPath(href: string): string {
  if (!href || href.startsWith('http') || href.startsWith('mailto:')) {
    return href;
  }

  const hashIndex = href.indexOf('#');
  const rawPath = hashIndex >= 0 ? href.slice(0, hashIndex) : href;
  const hash = hashIndex >= 0 ? href.slice(hashIndex) : '';

  let pathname = rawPath.startsWith('/') ? rawPath : `/${rawPath}`;
  pathname = flattenNestedPath(pathname);

  return withTrailingSlash(pathname) + hash;
}

export const ROUTES = {
  home: '/',
  features: '/features/',
  store: '/store/',
  status: '/status/',
  preview: '/preview/',
  setup: '/setup/',
  reviews: '/reviews/',
  blog: '/blog/',
  forum: '/forum/',
  products: PRODUCT_BASE,
  productsElite: PRODUCT_BASE,
  productsUtilities: PRODUCT_BASE,
  faq: '/faq/',
  terms: '/terms/',
  about: '/about/',
  support: '/support/',
  privacy: '/privacy/',
  intel: '/intel/',
  guides: '/guides/',
  howto: '/howto/',
  updates: '/updates/',
  checkout: '/go/',
  search: '/search/',
} as const;

export function blogPostPath(slug: string): string {
  return `/${slug}/`;
}

export function forumPostPath(slug: string): string {
  return `/${slug}/`;
}

export function blogTopicSlug(tag: string): string {
  return tag.trim().toLowerCase().replaceAll(/\s+/g, '-');
}

export function blogTopicPath(tag: string): string {
  if (!tag || tag === 'all') return ROUTES.blog;
  return BLOG_TOPIC_PATHS[blogTopicSlug(tag)] ?? ROUTES.blog;
}

/** @deprecated Use productPath — product pages live under the store. */
export function cheatPath(slug: string): string {
  return productPath(slug);
}

export function productPath(slug?: string): string {
  if (!slug) return PRODUCT_BASE;
  return withTrailingSlash(`${PRODUCT_BASE}${slug}`);
}

const BLOG_SECTION_PATHS = new Set([
  '/blog',
  '/intel',
  '/guides',
  '/howto',
  '/updates',
  '/cheats',
  '/esp',
  '/aim',
  '/flight',
  '/radar',
  '/nodes',
  '/world',
  '/pc',
  '/compat',
  '/plans',
  '/classes',
  '/guide',
  '/release',
  '/na',
]);

function stripPath(pathname: string) {
  return pathname.replace(/\/index\.html$/, '').replace(/\/$/, '') || '/';
}

/** Which navbar href should light up for the current URL. */
export function activeNavHref(pathname: string): string {
  const path = stripPath(pathname);

  if (path === '/') return ROUTES.home;
  if (path === '/features' || path === '/status' || path === '/preview' || path === '/setup') {
    return ROUTES.features;
  }
  if (
    path === '/store' ||
    path.startsWith('/store/') ||
    path === '/products' ||
    path.startsWith('/products/')
  ) {
    return ROUTES.store;
  }
  if (path === '/forum' || path.startsWith('/forum/') || path.startsWith('/q-')) {
    return ROUTES.forum;
  }
  if (path === '/faq') return ROUTES.faq;
  if (path === '/support' || path === '/contact') return ROUTES.support;
  if (path === '/go' || path.startsWith('/go/')) {
    return ROUTES.checkout;
  }
  if (BLOG_SECTION_PATHS.has(path) || path.startsWith('/blog/')) {
    return ROUTES.blog;
  }

  return '';
}

export function navLinkIsActive(pathname: string, href: string) {
  const current = activeNavHref(pathname);
  if (!current) return false;
  return stripPath(href) === stripPath(current);
}

/** Render `[label](/path/)` as an internal HTML link. */
export function linkifyMarkdown(text: string): string {
  return text.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_match, label: string, href: string) => {
    return `<a href="${normalizeInternalPath(href)}">${label}</a>`;
  });
}
