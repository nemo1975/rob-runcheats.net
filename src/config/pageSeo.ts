/**
 * Central titles/descriptions for high-traffic routes.
 * After Search Console shows impressions, edit the matching path here and redeploy.
 */

export interface PageSeoEntry {
  title: string;
  description: string;
}

export const PAGE_SEO: Record<string, PageSeoEntry> = {
  '/': {
    // Primary keyword: rob run cheats
    title: 'ROB RUN Cheats for PC | Features & Guides',
    description:
      'ROB RUN Cheats for Windows PC — review listed software, features, roulette tools, and setup notes before checkout on rob-runcheats.net.',
  },
  '/features/': {
    title: 'ROB RUN Cheats Features | Tools, Roulette & PC Modules',
    description:
      'Explore ROB RUN Cheats features for Windows PC, including listed modules, utilities, and roulette tools. Confirm each product page before checkout.',
  },
  '/store/': {
    title: 'ROB RUN Cheats and Utilities Store | ROB RUN Cheats',
    description:
      'Explore the ROB RUN cheat and separate utilities. Confirm each product’s compatibility and requirements before checkout.',
  },
  '/store/rob-run/': {
    title: 'ROB RUN Cheats for Windows | ROB RUN Cheats',
    description:
      'Explore ROB RUN cheat software for Windows PC, then review requirements and status before checkout.',
  },
  '/store/hwid-spoofer/': {
    title: 'HWID Spoofer for ROB RUN | ROB RUN Cheats',
    description:
      'Disk serials, MAC addresses, and GPU IDs get a new pass. The cleaner in the license runs before the next sign-in.',
  },
  '/store/cloud-dma/': {
    title: 'Cloud DMA | ROB RUN Cheats',
    description:
      'A Hyper-V environment for one Windows PC with guided installation and encrypted activation.',
  },
  '/store/rob-run-roulette/': {
    title: 'Rob Run Roulette Cheat | ROB RUN Cheats',
    description:
      'Predicts casino roulette outcomes by identifying the next expected number and its corresponding color (Red or Black).',
  },
  '/status/': {
    title: 'ROB RUN Status | ROB RUN Cheats',
    description:
      'Check ROB RUN Cheats product status, compatibility notes, and Early Access update reminders before purchasing.',
  },
  '/preview/': {
    title: 'ROB RUN Software Preview | ROB RUN Cheats',
    description:
      'Preview ROB RUN Cheats product pages, listed modules, and setup notes before you continue to checkout.',
  },
  '/setup/': {
    title: 'ROB RUN Cheats Setup | ROB RUN Cheats',
    description:
      'Review ROB RUN Cheats setup requirements, Windows PC notes, configuration order, and troubleshooting guidance.',
  },
  '/support/': {
    title: 'ROB RUN Cheats Support | Tickets, Setup & FAQ',
    description:
      'Get ROB RUN Cheats support — open a ticket, read setup guides, or browse common questions about orders and Windows PC installs.',
  },
  '/faq/': {
    title: 'ROB RUN Cheats FAQ | ROB RUN Cheats',
    description:
      'Answers to common ROB RUN cheats questions about Windows PC compatibility, store products, setup, and support.',
  },
  '/reviews/': {
    title: 'ROB RUN Cheats Reviews | Evaluation Notes',
    description:
      'How to evaluate ROB RUN Cheats listings: requirements, status habits, and what to verify before checkout.',
  },
  '/blog/': {
    title: 'ROB RUN Cheats Blog | Guides and Updates',
    description:
      'ROB RUN Cheats guides covering Looty Bay gameplay context, Windows PC setup, Early Access updates, and store review habits.',
  },
  '/intel/': {
    title: 'ROB RUN Feature Articles | ROB RUN Cheats',
    description:
      'Read ROB RUN Cheats articles about listed modules, utilities, and how to evaluate product pages carefully.',
  },
  '/guides/': {
    title: 'ROB RUN Guides | ROB RUN Cheats',
    description:
      'Practical ROB RUN guides covering heists, clans, Early Access access, and how to review software before you buy.',
  },
  '/howto/': {
    title: 'ROB RUN Setup Articles | ROB RUN Cheats',
    description:
      'Windows PC setup notes for ROB RUN Cheats, including configuration order and compatibility checks.',
  },
  '/updates/': {
    title: 'ROB RUN Updates | ROB RUN Cheats',
    description:
      'ROB RUN Cheats updates on Early Access patches and current compatibility reminders.',
  },
  '/forum/': {
    title: 'ROB RUN Cheats Forum | Setup Q&A',
    description:
      'Practical answers on ROB RUN store listings, Windows PC setup, and status habits. Each discussion links back to a source guide.',
  },
  '/search/': {
    title: 'Search ROB RUN Cheats',
    description:
      'Search ROB RUN Cheats articles, forum discussions, FAQ answers, and pages for ROB RUN on Windows PC.',
  },
  '/terms/': {
    title: 'Terms & Conditions | ROB RUN Cheats',
    description:
      'Purchase terms, license use, and refund policy for ROB RUN Cheats products sold through rob-runcheats.net.',
  },
  '/privacy/': {
    title: 'Privacy Policy | ROB RUN Cheats',
    description:
      'How rob-runcheats.net uses analytics, cookies, and contact data when you browse or request support.',
  },
  '/about/': {
    title: 'About ROB RUN Cheats',
    description:
      'What ROB RUN Cheats publishes: ROB RUN features, store notes, setup guidance, and status information at rob-runcheats.net.',
  },
};

export function normalizeSeoPath(pathname: string): string {
  let path = pathname || '/';
  if (!path.startsWith('/')) path = `/${path}`;
  if (path !== '/' && !path.endsWith('/')) path = `${path}/`;
  return path;
}

export function getPageSeoEntry(pathname: string): PageSeoEntry | undefined {
  return PAGE_SEO[normalizeSeoPath(pathname)];
}
