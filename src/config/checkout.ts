import { CHECKOUT_URLS } from './checkout-redirects.mjs';

/**
 * External checkout URLs — server-side redirect targets only (never use as visible href).
 */
export const CHECKOUT = CHECKOUT_URLS;

export type CheckoutProduct = keyof typeof CHECKOUT;

/** URL slug for /go/[slug]/ checkout redirect pages. */
export const CHECKOUT_SLUGS: Record<CheckoutProduct, string> = {
  'rob-run': 'rob-run',
  'hwid-spoofer': 'hwid-spoofer',
  'cloud-dma': 'cloud-dma',
  'rob-run-roulette': 'rob-run-roulette',
};

export const CHECKOUT_SLUG_TO_PRODUCT = Object.fromEntries(
  Object.entries(CHECKOUT_SLUGS).map(([product, slug]) => [slug, product as CheckoutProduct]),
) as Record<string, CheckoutProduct>;

/** Internal checkout path shown to users (hides external URL on hover). */
export function checkoutPath(product: CheckoutProduct = 'rob-run'): string {
  if (product === 'rob-run') return '/go/rob-run/';
  return `/go/${CHECKOUT_SLUGS[product]}/`;
}

/** Default product checkout redirect (main ROB RUN listing). */
export const PRIMARY_CHECKOUT_PATH = checkoutPath('rob-run');

const SLUG_TO_CHECKOUT: Record<string, CheckoutProduct> = {
  'rob-run': 'rob-run',
  'hwid-spoofer': 'hwid-spoofer',
  'cloud-dma': 'cloud-dma',
  'rob-run-roulette': 'rob-run-roulette',
};

/** Map internal product slugs to checkout redirect paths. */
export function checkoutForSlug(slug: string): string {
  return checkoutPath(SLUG_TO_CHECKOUT[slug] ?? 'rob-run');
}

/** Resolve blog CTA or legacy href values to internal checkout paths. */
export function resolveCheckoutHref(href: string): string {
  if (!href.startsWith('http')) {
    return href.startsWith('/') ? href : `/${href}`;
  }

  for (const [product, url] of Object.entries(CHECKOUT) as [CheckoutProduct, string][]) {
    if (href === url || href.startsWith(`${url}?`) || href.startsWith(`${url}/`)) {
      return checkoutPath(product);
    }
  }

  if (
    href.includes('%2Fproducts%2Frobrun') ||
    href.includes('/products/robrun') ||
    href.includes('%2Fproducts%2Frob-run') ||
    href.includes('/products/rob-run') ||
    href.includes('%2Fproducts%2Faion-2') ||
    href.includes('/products/aion-2') ||
    href.includes('%2Fproducts%2Fthe-isle') ||
    href.includes('/products/the-isle')
  ) {
    return checkoutPath('rob-run');
  }

  if (href.includes('%2Fproducts%2Fhwid-spoofer') || href.includes('/products/hwid-spoofer')) {
    return checkoutPath('hwid-spoofer');
  }

  if (href.includes('%2Fproducts%2Fcloud-dma') || href.includes('/products/cloud-dma')) {
    return checkoutPath('cloud-dma');
  }

  return href;
}
