import { blogPosts, getBlogPostTimestamp } from './blog';

export interface ForumComment {
  author: string;
  displayName: string;
  role?: string;
  date: string;
  initials: string;
  age: string;
  score: number;
  body: string;
  replies?: ForumComment[];
}

export interface ForumPost {
  slug: string;
  category: 'General' | 'Features' | 'Status' | 'Plans';
  categoryTone: 'purple' | 'blue' | 'green' | 'orange';
  title: string;
  excerpt: string;
  author: string;
  age: string;
  date: string;
  commentsCount: number;
  upvotes: number;
  views: number;
  pinned: boolean;
  closed: boolean;
  tag: string;
  flair?: string;
  body: string[];
  comments: ForumComment[];
  sourceTitle?: string;
  sourcePath?: string;
}

export const forumCategories = [
  { name: 'General', tone: 'blue', icon: 'messageCircle' },
  { name: 'Features', tone: 'purple', icon: 'layers' },
  { name: 'Status', tone: 'orange', icon: 'refresh' },
  { name: 'Plans', tone: 'green', icon: 'navProducts' },
] as const;

export const FORUM_TEAM = 'ROB RUN Cheats guide team';
export const FORUM_FLAIR = 'Guide-based Q&A';

export function getForumCommunityHandle(name: string) {
  return `i/${getForumCategoryKey(name)}`;
}

function viewsFor(slug: string, base: number) {
  let hash = 0;
  for (const char of slug) hash = (hash * 33 + char.charCodeAt(0)) >>> 0;
  return base + (hash % 1600);
}

function reply(input: { author: string; displayName: string; role?: string; date: string; body: string }): ForumComment {
  return {
    ...input,
    initials: (() => {
      const caps = input.displayName.replace(/[^A-Z]/g, '');
      if (caps.length >= 2) return caps.slice(0, 2);
      return input.displayName.replace(/[^A-Za-z]/g, '').slice(0, 2).toUpperCase() || 'RR';
    })(),
    age: input.date,
    score: 1,
  };
}

function guideDiscussion(input: {
  slug: string;
  title: string;
  excerpt: string;
  category: ForumPost['category'];
  categoryTone: ForumPost['categoryTone'];
  sourceTitle: string;
  sourcePath: string;
  upvotes: number;
  views: number;
  date: string;
  tag: string;
  pinned?: boolean;
  answer: string;
  detail: string;
  comments: ForumComment[];
}): ForumPost {
  const { answer, detail, comments, views, pinned = false, ...post } = input;
  return {
    author: 'guide_team',
    age: post.date,
    commentsCount: comments.length,
    flair: post.tag,
    body: [answer, detail],
    comments,
    pinned,
    closed: true,
    views: viewsFor(post.slug, views),
    ...post,
  };
}

export function getForumPost(slug: string) {
  return forumPosts.find((post) => post.slug === slug);
}

export function getForumCategoryKey(name: string) {
  return name.toLowerCase().replace(/[^a-z0-9]/g, '');
}

export function getForumSourceSlug(post: ForumPost) {
  return post.sourcePath?.split('/').filter(Boolean).at(-1);
}

export function getForumPostImage(post: ForumPost) {
  const slug = getForumSourceSlug(post);
  return blogPosts.find((item) => item.slug === slug)?.image ?? '/images/gameplay/rob-run-cheats-heist-lobby-esp.jpg';
}

export function getForumPostTimestamp(post: ForumPost) {
  const slug = getForumSourceSlug(post);
  const article = blogPosts.find((item) => item.slug === slug);
  return article ? getBlogPostTimestamp(article.date) : getBlogPostTimestamp(post.date);
}

export function getPinnedForumPosts() {
  return forumPosts.filter((post) => post.pinned);
}

export const forumPosts: ForumPost[] = [
  guideDiscussion({
    slug: 'q-esp',
    title: 'What does player ESP actually show?',
    upvotes: 71,
    views: 2100,
    date: 'Oct 11, 2026',
    tag: 'ESP',
    pinned: true,
    excerpt: 'Boxes, names, clan cues, distance — what the player ESP guide covers on a busy Looty Bay street.',
    category: 'Features',
    categoryTone: 'purple',
    sourceTitle: 'ROB RUN player ESP guide',
    sourcePath: '/rob-run-player-esp-guide/',
    answer:
      'Most builds list box or skeleton outlines, nameplates, role or clan cues, level, distance, and whether someone is already in a vehicle. What you get depends on the current product page, so treat the guide as a tour — not a promise that every toggle ships forever.',
    detail:
      'Keep the max-distance filter short. On a packed street, reading five people nearby beats painting the whole block.',
    comments: [
      reply({
        author: 'maya_k',
        displayName: 'MayaK',
        role: 'Overlay tip',
        date: 'Oct 11, 2026',
        body: 'I start with box + distance + role labels. Clan tags only go on if the HUD still feels calm.',
      }),
      reply({
        author: 'bank_hour',
        displayName: 'BankHour',
        date: 'Oct 11, 2026',
        body: 'Outside a vault, a short range is easier than every player pip at once. Turn clutter down before you add color packs.',
      }),
    ],
  }),
  guideDiscussion({
    slug: 'q-aim',
    title: 'Do I need soft aim to use ROB RUN Cheats?',
    upvotes: 41,
    views: 1500,
    date: 'Oct 10, 2026',
    tag: 'AIM',
    excerpt: 'Soft aim is optional. Plenty of people run ESP and radar with combat toggles left off.',
    category: 'Features',
    categoryTone: 'purple',
    sourceTitle: 'ROB RUN soft aim guide',
    sourcePath: '/rob-run-soft-aim-guide/',
    answer:
      'No. Soft aim is its own combat toggle. The listing is not a farming bot or hands-off quest loop — if those words show up elsewhere online, that is not what this catalog describes.',
    detail: 'After a ROB RUN patch, hit the status page before you flip any combat module back on.',
    comments: [
      reply({
        author: 'jess_r',
        displayName: 'JessR',
        role: 'Setup tip',
        date: 'Oct 10, 2026',
        body: 'Get ESP readable first. Soft aim is a later decision, not a requirement.',
      }),
    ],
  }),
  guideDiscussion({
    slug: 'q-flight',
    title: 'How should I read vehicle markers in a chase?',
    upvotes: 54,
    views: 1700,
    date: 'Oct 9, 2026',
    tag: 'VEHICLES',
    excerpt: 'Occupied state and distance matter more than turning every vehicle outline on at once.',
    category: 'Features',
    categoryTone: 'purple',
    sourceTitle: 'ROB RUN vehicle markers',
    sourcePath: '/rob-run-vehicle-markers-guide/',
    answer:
      'Start with vehicle ESP and heading cues so you can tell a walker from someone already rolling. Pursuit highlights can wait until you actually need them mid-chase.',
    detail: 'Pair vehicle markers with a short radar range if you only care that something is close — not the whole freeway.',
    comments: [
      reply({
        author: 'rio_v',
        displayName: 'RioV',
        role: 'Vehicle tip',
        date: 'Oct 9, 2026',
        body: 'If the chase screen gets loud, cut range before you start swapping colors. Less noise, same info.',
      }),
    ],
  }),
  guideDiscussion({
    slug: 'q-radar',
    title: 'Should I turn on radar or ESP first?',
    upvotes: 33,
    views: 1400,
    date: 'Oct 8, 2026',
    tag: 'RADAR',
    excerpt: 'ESP answers who. Radar answers where nearby. Most people build ESP first.',
    category: 'Features',
    categoryTone: 'purple',
    sourceTitle: 'ROB RUN radar features',
    sourcePath: '/rob-run-radar-features-guide/',
    answer:
      'Dial in a calm player ESP profile first. Add 2D radar only if you still want a pocket map after names and distances already make sense.',
    detail: 'Keep radar range short on crowded maps. It is not sold here as a separate 3D product.',
    comments: [
      reply({
        author: 'noah_p',
        displayName: 'NoahP',
        date: 'Oct 8, 2026',
        body: 'Role colors are enough for most runs. Leave extra pips off until you actually miss them.',
      }),
    ],
  }),
  guideDiscussion({
    slug: 'q-nodes',
    title: 'Is gathering node ESP the same as a farming bot?',
    upvotes: 29,
    views: 1300,
    date: 'Oct 7, 2026',
    tag: 'NODES',
    excerpt: 'Node ESP labels loot and materials. It is not unattended automation.',
    category: 'Features',
    categoryTone: 'purple',
    sourceTitle: 'ROB RUN gathering node ESP',
    sourcePath: '/rob-run-gathering-node-esp-guide/',
    answer:
      'No. The listing talks about node labels and material filters — information on the map, not a bot that farms while you sleep.',
    detail: 'Weekly wipes reset progression. Use filters so you only see what you came for that night.',
    comments: [
      reply({
        author: 'lena_m',
        displayName: 'LenaM',
        date: 'Oct 7, 2026',
        body: 'One material filter at a time. A full node dump is harder to read than a short range with one filter.',
      }),
    ],
  }),
  guideDiscussion({
    slug: 'q-pc',
    title: 'What is a sane first-run order on Windows PC?',
    upvotes: 38,
    views: 1900,
    date: 'Oct 5, 2026',
    tag: 'SETUP',
    pinned: true,
    excerpt: 'Status first, then the Windows client, a quiet ESP profile, and a saved config you can reuse.',
    category: 'General',
    categoryTone: 'blue',
    sourceTitle: 'ROB RUN cheats PC setup',
    sourcePath: '/rob-run-windows-pc-setup-guide/',
    answer:
      'Confirm status and the Windows PC client, follow the vendor setup notes, then bring up player ESP, vehicle markers, and radar in that order.',
    detail:
      'Cloud DMA and AWS show up as separate notes at checkout when they apply — read those before you assume one purchase covers everything.',
    comments: [
      reply({
        author: 'omar_t',
        displayName: 'OmarT',
        role: 'Setup tip',
        date: 'Oct 5, 2026',
        body: 'Set a panic key before you join a busy Looty Bay server. Future-you will thank you.',
      }),
    ],
  }),
  guideDiscussion({
    slug: 'q-compat',
    title: 'What should I do after a ROB RUN patch?',
    upvotes: 46,
    views: 2400,
    date: 'Oct 4, 2026',
    tag: 'STATUS',
    pinned: true,
    excerpt: 'Patches can shift compatibility overnight. Check status before you launch.',
    category: 'Status',
    categoryTone: 'orange',
    sourceTitle: 'ROB RUN anti-cheat notes',
    sourcePath: '/rob-run-compatibility-and-status/',
    answer:
      'Online sandboxes can tighten enforcement without a press release. After a patch, treat the build as unknown until the status page says otherwise.',
    detail:
      'We do not treat “undetected” as a forever label. If a build is marked unavailable, stop and wait — a lifetime plan does not freeze game updates.',
    comments: [
      reply({
        author: 'priya_s',
        displayName: 'PriyaS',
        role: 'Status tip',
        date: 'Oct 4, 2026',
        body: 'If ROB RUN itself will not launch, repair game files first. That is different from a product setup error.',
      }),
      reply({
        author: 'wait_it_out',
        displayName: 'WaitItOut',
        date: 'Oct 4, 2026',
        body: 'If status is still updating, wait. Pushing an old build into a fresh patch is how people burn evenings.',
      }),
    ],
  }),
  guideDiscussion({
    slug: 'q-plans',
    title: 'Monthly or lifetime — which fits a short trial?',
    upvotes: 22,
    views: 1100,
    date: 'Oct 3, 2026',
    tag: 'PLANS',
    excerpt: 'Same listed modules; duration and price are what change. Confirm the live store before you pay.',
    category: 'Plans',
    categoryTone: 'green',
    sourceTitle: 'ROB RUN Cheats monthly vs lifetime',
    sourcePath: '/rob-run-monthly-vs-lifetime-plans/',
    answer:
      'Monthly is the short evaluation path. Lifetime only makes sense if you already know you want longer access. Both list the same ESP, radar, vehicle, and soft aim modules when those modules are on the product page.',
    detail:
      'Prices and plan names can change on the store — open checkout for the current numbers. Compatibility still needs a status check after patches either way.',
    comments: [
      reply({
        author: 'chris_d',
        displayName: 'ChrisD',
        role: 'Store tip',
        date: 'Oct 3, 2026',
        body: 'Lifetime does not freeze compatibility. I still open status after every client update.',
      }),
      reply({
        author: 'same_kit',
        displayName: 'SameKit',
        date: 'Oct 3, 2026',
        body: 'Feature lists matched on both plans last time I compared. Duration and price were the only real split.',
      }),
    ],
  }),
];
