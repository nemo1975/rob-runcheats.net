/** Checkout destinations keyed by internal product id. */
export const CHECKOUT_URLS = {
  'rob-run': 'https://zadeyo.com/go/AMAN?to=%2Fproducts%2Frobrun&sf=zadeyo',
  'hwid-spoofer': 'https://zadeyo.com/go/AMAN?to=%2Fproducts%2Fhwid-spoofer&sf=zadeyo',
  'cloud-dma': 'https://zadeyo.com/go/AMAN?to=%2Fproducts%2Fcloud-dma&sf=zadeyo',
  // Roulette uses the main ROB RUN checkout link.
  'rob-run-roulette': 'https://zadeyo.com/go/AMAN?to=%2Fproducts%2Frobrun&sf=zadeyo',
};

const main = CHECKOUT_URLS['rob-run'];
const hwid = CHECKOUT_URLS['hwid-spoofer'];
const cloud = CHECKOUT_URLS['cloud-dma'];
const roulette = CHECKOUT_URLS['rob-run-roulette'];

/** Checkout paths → external product URLs (used by Node serve + Astro middleware). */
export const CHECKOUT_PATH_REDIRECTS = new Map([
  ['/go', main],
  ['/go/', main],
  ['/monthly', main],
  ['/monthly/', main],
  ['/lifetime', main],
  ['/lifetime/', main],
  ['/go/rob-run', main],
  ['/go/rob-run/', main],
  ['/go/rob-run/monthly', main],
  ['/go/rob-run/monthly/', main],
  ['/go/rob-run/lifetime', main],
  ['/go/rob-run/lifetime/', main],
  ['/go/hwid-spoofer', hwid],
  ['/go/hwid-spoofer/', hwid],
  ['/go/cloud-dma', cloud],
  ['/go/cloud-dma/', cloud],
  ['/go/rob-run-roulette', roulette],
  ['/go/rob-run-roulette/', roulette],
  ['/go/aion-2', main],
  ['/go/aion-2/', main],
  ['/go/aion-2/monthly', main],
  ['/go/aion-2/monthly/', main],
  ['/go/aion-2/lifetime', main],
  ['/go/aion-2/lifetime/', main],
  ['/go/monthly', main],
  ['/go/monthly/', main],
  ['/go/lifetime', main],
  ['/go/lifetime/', main],
]);

export function resolveCheckoutPathRedirect(pathname) {
  const direct = CHECKOUT_PATH_REDIRECTS.get(pathname);
  if (direct) return direct;

  if (pathname !== '/' && !pathname.endsWith('/')) {
    return CHECKOUT_PATH_REDIRECTS.get(`${pathname}/`) ?? null;
  }

  return null;
}
