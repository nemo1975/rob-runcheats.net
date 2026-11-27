import { checkoutForSlug, checkoutPath } from '../config/checkout';
import type { IconName } from '../components/icons/types';
import { SCREENSHOT_RANK, type ScreenshotShot } from './screenshots';

export interface ProductSlide {
  src: string;
  alt: string;
  caption: string;
  captionDesc: string;
}

export interface ProductOverview {
  title: string;
  paragraphs: string[];
}

export interface AcquisitionStep {
  num: string;
  title: string;
  desc: string;
}

export interface ProductAcquisition {
  title: string;
  steps: AcquisitionStep[];
}

export interface SystemRequirement {
  icon: IconName;
  text: string;
}

export interface ProductPage {
  slug: string;
  kind: 'tier' | 'utility';
  badge: string;
  category?: string;
  tier?: string;
  name: string;
  title: string;
  subtitle: string;
  desc: string;
  features: string[];
  more: number;
  variant?: 'essential' | 'popular' | 'limited';
  buyUrl: string;
  images: ProductSlide[];
  overview: ProductOverview;
  acquisition: ProductAcquisition;
  goodToKnow: string;
  limitations: string;
  fullFeatures: string[];
  systemRequirements: SystemRequirement[];
  about?: { type: 'h2' | 'p'; text: string }[];
  body: { type: 'h2' | 'p'; text: string }[];
  relatedBlogSlugs: string[];
  storeCategory?: string;
  detailsLabel?: string;
  inShort?: {
    eyebrow: string;
    title: string;
    desc: string;
    tags: string[];
  };
}

export const productRelatedBlogSlugs: Record<string, string[]> = {
  'rob-run': [
    'rob-run-cheats-what-to-review',
    'rob-run-player-esp-guide',
    'rob-run-soft-aim-guide',
    'rob-run-vehicle-markers-guide',
    'rob-run-radar-features-guide',
    'rob-run-gathering-node-esp-guide',
    'rob-run-world-markers-guide',
    'rob-run-windows-pc-setup-guide',
    'rob-run-compatibility-and-status',
    'rob-run-monthly-vs-lifetime-plans',
  ],
  'hwid-spoofer': [
    'rob-run-windows-pc-setup-guide',
    'rob-run-compatibility-and-status',
    'rob-run-cheats-what-to-review',
  ],
  'cloud-dma': [
    'rob-run-windows-pc-setup-guide',
    'rob-run-compatibility-and-status',
    'rob-run-cheats-what-to-review',
  ],
  'rob-run-roulette': ['rob-run-cheats-what-to-review', 'rob-run-gameplay-heists-and-wipes'],
};

const defaultAcquisitionSteps: AcquisitionStep[] = [
  {
    num: '01',
    title: 'Review current status',
    desc: 'Open the status page on rob-runcheats.net before you buy—especially after a ROB RUN client update.',
  },
  {
    num: '02',
    title: 'Choose your product',
    desc: 'Open the product page to review available options and terms, then continue when you are ready.',
  },
  {
    num: '03',
    title: 'Complete checkout',
    desc: 'Finish the checkout flow for access details. Keep the order email you used so support can find your purchase.',
  },
  {
    num: '04',
    title: 'Follow Windows PC setup',
    desc: 'Use the vendor setup notes. Confirm requirements on this page before you enter Looty Bay.',
  },
];

function acquisitionFor(productName: string): ProductAcquisition {
  return {
    title: `How to get ${productName}`,
    steps: defaultAcquisitionSteps,
  };
}

const sharedGoodToKnow =
  'ROB RUN is an Early Access title from KEFIR. Confirm current compatibility on the status page before you purchase or launch. Listed modules can change after a game update.';

const sharedLimitations =
  'Third-party software in ROB RUN can violate the game terms of use and may lead to account action. You use this software at your own risk. Compatibility and availability can change after game or Windows updates without notice.';

const robRunSystemRequirements: SystemRequirement[] = [
  { icon: 'reqWindows', text: 'Windows 10 or Windows 11 (64-bit).' },
  { icon: 'reqSteam', text: 'ROB RUN PC client with current patches applied.' },
  { icon: 'reqSettings', text: 'Administrator access for loader installation and updates when required.' },
  { icon: 'reqWifi', text: 'Stable internet connection for checkout access and updates.' },
  {
    icon: 'reqCpu',
    text: 'A system that meets ROB RUN published hardware requirements. Some delivery paths list Cloud DMA or AWS as separate options.',
  },
];

type GalleryKey = ScreenshotShot['key'];

const galleryRaw = Object.fromEntries(
  SCREENSHOT_RANK.map((shot) => [
    shot.key,
    { src: shot.src, alt: shot.alt, caption: shot.caption, captionDesc: shot.captionDesc },
  ]),
) as Record<GalleryKey, Pick<ScreenshotShot, 'src' | 'alt' | 'caption' | 'captionDesc'>>;

function slide(...keys: GalleryKey[]): ProductSlide[] {
  return keys.map((k) => {
    const item = galleryRaw[k];
    return {
      src: item.src,
      alt: item.alt,
      caption: item.caption,
      captionDesc: item.captionDesc,
    };
  });
}

const rankedSlides = slide(...SCREENSHOT_RANK.map((shot) => shot.key));

function staticSlide(src: string, alt: string, caption: string, captionDesc: string): ProductSlide {
  return { src, alt, caption, captionDesc };
}

const robRunCheatPage: ProductPage = {
  slug: 'rob-run',
  kind: 'tier',
  badge: 'Available',
  category: 'Main product',
  tier: 'ROB RUN',
  name: 'ROB RUN Cheats',
  title: 'ROB RUN Cheats for Windows',
  subtitle:
    'Explore ROB RUN cheat software for Windows PC, then review requirements and status before checkout.',
  desc: 'Main ROB RUN cheat listing for Windows PC. Open the product page to review listed modules, requirements, and terms before you buy.',
  features: ['Main listing', 'Windows PC', 'Roulette tools', 'Status checks', 'Setup notes', 'Listed modules'],
  more: 0,
  variant: 'popular',
  buyUrl: checkoutForSlug('rob-run'),
  images: rankedSlides,
  storeCategory: 'Main product',
  detailsLabel: 'View details: ROB RUN Cheats',
  overview: {
    title: 'Built around the current ROB RUN listing',
    paragraphs: [
      'ROB RUN Cheats lists [ROB RUN cheats](/store/) for Windows PC. Enable only what the product page actually includes, then save a careful profile before joining a live Looty Bay session.',
      'Treat compatibility as something to re-check on the [status page](/status/) after every game update. [Setup notes](/setup/) cover the Windows PC order after checkout.',
    ],
  },
  acquisition: acquisitionFor('ROB RUN Cheats'),
  goodToKnow: sharedGoodToKnow,
  limitations: sharedLimitations,
  fullFeatures: [
    'Primary ROB RUN cheat listing',
    'Windows PC delivery notes',
    'Modules shown on the live product page',
    'Conservative first-run configuration guidance',
    'Status checks after Early Access patches',
    'Checkout access and setup instructions',
  ],
  systemRequirements: robRunSystemRequirements,
  about: [
    {
      type: 'p',
      text: 'ROB RUN is KEFIR’s crime sandbox centered on Looty Bay heists, player police, vehicles, and clan play. This site groups the main cheat listing and separate utilities on one [store](/store/) page, with a longer summary on [features](/features/).',
    },
    { type: 'h2', text: 'What to review' },
    {
      type: 'p',
      text: 'Open the product page for the current module list. Do not assume ESP, aimbot, or other tools are included unless the listing shows them. See the [FAQ](/faq/) if you are unsure what is included.',
    },
  ],
  body: [
    { type: 'h2', text: 'Before you order' },
    {
      type: 'p',
      text: 'Review the setup requirements on this page and check what is included in your selection. Open available options and terms before you buy.',
    },
    { type: 'h2', text: 'Requirements' },
    {
      type: 'p',
      text: 'Windows 10 or 11 and a machine that can run ROB RUN. Some delivery paths also list Cloud DMA or related options. Confirm those notes on the [setup](/setup/) and [status](/status/) pages before you continue.',
    },
  ],
  relatedBlogSlugs: productRelatedBlogSlugs['rob-run'] ?? [],
};

const hwidSpooferPage: ProductPage = {
  slug: 'hwid-spoofer',
  kind: 'utility',
  badge: 'Available',
  category: 'Hardware utility',
  name: 'HWID Spoofer',
  title: 'HWID Spoofer for ROB RUN',
  subtitle:
    'Disk serials, MAC addresses, and GPU IDs get a new pass. The cleaner in the license runs before the next sign-in.',
  desc: 'After a hardware flag, this license rewrites disk serials. It also rewrites MAC addresses, GPU IDs, and related fingerprints. Trace cleanup is in the same license.',
  features: ['Disk serial rewrite', 'MAC rewrite', 'GPU ID rewrite', 'Cleaner in the license'],
  more: 0,
  buyUrl: checkoutForSlug('hwid-spoofer'),
  storeCategory: 'Hardware utility',
  detailsLabel: 'View details: HWID Spoofer',
  images: [
    staticSlide(
      '/images/products/hwid-spoofer-hero.jpg',
      'HWID Spoofer product visual with SPOOFING title over a digital binary background',
      'Hardware identity',
      'Disk, motherboard, display, UUID, GPU, and network fields with rewrite status.',
    ),
  ],
  overview: {
    title: 'Hardware identity rewrite in one license',
    paragraphs: [
      'After a hardware flag, this license rewrites disk serials. It also rewrites MAC addresses, GPU IDs, and related fingerprints. Trace cleanup is in the same license.',
      'Open the product page to review available options and terms before you buy.',
    ],
  },
  acquisition: acquisitionFor('HWID Spoofer'),
  goodToKnow:
    'Use the cleaner in the license before the next sign-in. Confirm Windows requirements and current status before you activate a rewrite pass.',
  limitations:
    'Hardware utilities can affect system identifiers. You use this software at your own risk. Compatibility can change after Windows or motherboard firmware updates.',
  fullFeatures: [
    'Disk serial rewrite',
    'MAC address rewrite',
    'GPU ID rewrite',
    'Related fingerprint pass',
    'Cleaner included in the license',
    'Status readout for disk, motherboard, display, UUID, GPU, and network',
  ],
  systemRequirements: [
    { icon: 'reqWindows', text: 'Windows 10 or Windows 11 (64-bit).' },
    { icon: 'reqSettings', text: 'Administrator access to apply identity rewrites.' },
    { icon: 'reqCpu', text: 'A PC that can run the cleaner and rewrite tools in the license.' },
    { icon: 'reqWifi', text: 'Internet access for license activation and updates.' },
  ],
  about: [
    {
      type: 'p',
      text: 'HWID Spoofer is listed as a separate utility beside the main ROB RUN cheat. It focuses on disk serials, MAC addresses, GPU IDs, and related fingerprints, with trace cleanup in the same license.',
    },
  ],
  body: [
    { type: 'h2', text: 'Before you order' },
    {
      type: 'p',
      text: 'Review the setup requirements on this page and check what is included in your selection.',
    },
  ],
  relatedBlogSlugs: productRelatedBlogSlugs['hwid-spoofer'] ?? [],
};

const cloudDmaPage: ProductPage = {
  slug: 'cloud-dma',
  kind: 'utility',
  badge: 'Available',
  category: 'Single-PC infrastructure',
  name: 'Cloud DMA',
  title: 'Cloud DMA',
  subtitle: 'A Hyper-V environment for one Windows PC with guided installation and encrypted activation.',
  desc: 'Cloud DMA requires GREENWARD, Static Server and AWS as separate purchases. Check the full requirements at checkout.',
  features: ['Single-PC setup', 'Guided Hyper-V installation', 'Encrypted activation', 'Hyper-V environment'],
  more: 0,
  buyUrl: checkoutForSlug('cloud-dma'),
  storeCategory: 'Single-PC infrastructure',
  detailsLabel: 'View details: Cloud DMA',
  images: [
    staticSlide(
      '/images/products/cloud-dma-hero.jpg',
      'Cloud DMA glowing cloud server icon with orbital ring on a dark background',
      'Cloud DMA',
      'Hyper-V environment for one Windows PC.',
    ),
  ],
  inShort: {
    eyebrow: 'In short',
    title: 'A Hyper-V environment on one PC',
    desc: 'The guided installer sets up the virtual environment and activates the service over an encrypted connection.',
    tags: ['Single-PC setup', 'Guided Hyper-V installation', 'Encrypted activation', 'Hyper-V environment'],
  },
  overview: {
    title: 'Single-PC Hyper-V infrastructure',
    paragraphs: [
      'A Hyper-V environment for one Windows PC with guided installation and encrypted activation.',
      'Cloud DMA requires GREENWARD, Static Server and AWS as separate purchases. Check the full requirements at checkout.',
    ],
  },
  acquisition: acquisitionFor('Cloud DMA'),
  goodToKnow:
    'Cloud DMA is a single-PC setup. GREENWARD, Static Server, and AWS are separate purchases—confirm each requirement before you continue.',
  limitations:
    'Cloud DMA depends on Hyper-V and related purchases listed at checkout. Availability can change with Windows updates. You use this software at your own risk.',
  fullFeatures: [
    'Single-PC setup',
    'Guided Hyper-V installation',
    'Encrypted activation',
    'Hyper-V environment',
    'Works with listed companion purchases at checkout',
  ],
  systemRequirements: [
    { icon: 'reqWindows', text: 'Windows 10 or Windows 11 with Hyper-V available.' },
    { icon: 'reqCpu', text: 'Hardware that supports virtualization for the guided Hyper-V install.' },
    { icon: 'reqSettings', text: 'Administrator access for installation and activation.' },
    { icon: 'reqWifi', text: 'Encrypted activation over a stable internet connection.' },
  ],
  about: [
    {
      type: 'p',
      text: 'Cloud DMA is listed as separate single-PC infrastructure beside the main cheat. The guided installer sets up the virtual environment and activates the service over an encrypted connection.',
    },
  ],
  body: [
    { type: 'h2', text: 'Before you order' },
    {
      type: 'p',
      text: 'Review the setup requirements on this page and check what is included in your selection. Cloud DMA requires GREENWARD, Static Server and AWS as separate purchases.',
    },
  ],
  relatedBlogSlugs: productRelatedBlogSlugs['cloud-dma'] ?? [],
};

const robRunRoulettePage: ProductPage = {
  slug: 'rob-run-roulette',
  kind: 'utility',
  badge: 'Available',
  category: 'Roulette markers',
  name: 'Rob Run Roulette Cheat',
  title: 'Rob Run Roulette Cheat',
  subtitle:
    'Predicts casino roulette outcomes by identifying the next expected number and its corresponding color (Red or Black). It tells you the number and color predicted to come next.',
  desc: 'Predicts casino roulette outcomes by identifying the next expected number and its corresponding color (Red or Black). It tells you the number and color predicted to come next.',
  features: ['Next number prediction', 'Red or Black color call', 'Roulette markers', 'ROB RUN focused'],
  more: 0,
  buyUrl: checkoutForSlug('rob-run-roulette'),
  storeCategory: 'Roulette markers',
  detailsLabel: 'Get Roulette Cheat',
  images: [
    staticSlide(
      '/images/products/rob-run-roulette-hero.jpg',
      'Rob Run Roulette Cheat visual with a roulette wheel on a dark backdrop',
      'Roulette markers',
      'Number and color prediction for the next spin.',
    ),
  ],
  overview: {
    title: 'Roulette markers for ROB RUN',
    paragraphs: [
      'Predicts casino roulette outcomes by identifying the next expected number and its corresponding color (Red or Black). It tells you the number and color predicted to come next.',
      'Open the product page to review available options and terms before you buy.',
    ],
  },
  acquisition: acquisitionFor('Rob Run Roulette Cheat'),
  goodToKnow:
    'Rob Run Roulette Cheat focuses on the next expected number and color. Confirm what is included in your selection before checkout.',
  limitations:
    'Prediction tools do not guarantee outcomes. You use this software at your own risk. Availability and behavior can change without notice.',
  fullFeatures: [
    'Next expected number readout',
    'Corresponding color (Red or Black)',
    'Roulette markers workflow',
    'Built for ROB RUN',
  ],
  systemRequirements: [
    { icon: 'reqWindows', text: 'Windows PC that can run the ROB RUN client workflow.' },
    { icon: 'reqWifi', text: 'Stable internet connection for activation and updates.' },
    { icon: 'reqSettings', text: 'Follow the product page requirements before first launch.' },
  ],
  about: [
    {
      type: 'p',
      text: 'Rob Run Roulette Cheat is listed under More tools beside HWID Spoofer and Cloud DMA. It predicts the next expected roulette number and whether that number maps to Red or Black.',
    },
  ],
  body: [
    { type: 'h2', text: 'Before you order' },
    {
      type: 'p',
      text: 'Review the setup requirements on this page and check what is included in your selection.',
    },
  ],
  relatedBlogSlugs: productRelatedBlogSlugs['rob-run-roulette'] ?? [],
};

export const productPages: ProductPage[] = [
  robRunCheatPage,
  hwidSpooferPage,
  cloudDmaPage,
  robRunRoulettePage,
];

export const cheatPages = productPages.filter((p) => p.kind === 'tier');
export const utilityPages = productPages.filter((p) => p.kind === 'utility');

export function getProductPage(slug: string) {
  return productPages.find((p) => p.slug === slug) ?? productPages[0];
}

export function getCheatPage(slug: string) {
  return cheatPages.find((p) => p.slug === slug) ?? cheatPages[0];
}

export function getAllProductSlugs() {
  return productPages.map((p) => p.slug);
}

export function getAllCheatSlugs() {
  return cheatPages.map((p) => p.slug);
}

export const heroSlides = rankedSlides;

export const productHub = {
  path: '/store/',
  title: 'ROB RUN cheats and utilities',
  subtitle:
    'Explore the ROB RUN cheat and separate utilities. Confirm each product’s compatibility and requirements before checkout.',
  description:
    'Explore the ROB RUN cheat and separate utilities. Confirm each product’s compatibility and requirements before checkout.',
  buyUrl: checkoutPath('rob-run'),
  benefits: ['Windows requirements', 'Separate utilities', 'Choose options at checkout'],
  utilitiesEyebrow: 'Utilities',
  utilitiesTitle: 'More tools we sell',
};
