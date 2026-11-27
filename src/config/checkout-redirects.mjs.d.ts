export declare const CHECKOUT_URLS: {
  readonly 'rob-run': string;
  readonly 'hwid-spoofer': string;
  readonly 'cloud-dma': string;
  readonly 'rob-run-roulette': string;
};

export declare const CHECKOUT_PATH_REDIRECTS: ReadonlyMap<string, string>;

export declare function resolveCheckoutPathRedirect(pathname: string): string | null;
