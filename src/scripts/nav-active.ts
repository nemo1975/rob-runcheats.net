/** Tiny client helper — keep LEGACY_PATH_MAP out of the homepage bundle. */

function stripPath(pathname: string) {
  return pathname.replace(/\/index\.html$/, '').replace(/\/$/, '') || '/';
}

export function navLinkIsActive(pathname: string, href: string): boolean {
  const path = stripPath(pathname);
  const target = stripPath(href);

  let current = '';
  if (path === '/') current = '/';
  else if (path === '/features' || path === '/status' || path === '/preview' || path === '/setup') {
    current = '/features/';
  } else if (path === '/store' || path.startsWith('/store/') || path === '/products' || path.startsWith('/products/')) {
    current = '/store/';
  } else if (path === '/forum' || path.startsWith('/forum/') || path.startsWith('/q-')) {
    current = '/forum/';
  } else if (path === '/faq') current = '/faq/';
  else if (path === '/support' || path === '/contact') current = '/support/';
  else if (path === '/go' || path.startsWith('/go/')) current = '/go/';
  else if (
    path === '/blog' ||
    path === '/intel' ||
    path === '/guides' ||
    path === '/howto' ||
    path === '/updates' ||
    path.startsWith('/blog/') ||
    path.startsWith('/rob-run-')
  ) {
    current = '/blog/';
  }

  return Boolean(current) && stripPath(current) === target;
}
