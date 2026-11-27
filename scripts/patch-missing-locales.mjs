/**
 * Fill missing locale keys from _en-keys.json into scripts/i18n and public/locales.
 * Merges existing maps, packed rows, German module, priority UI strings, then
 * translates remaining gaps (cached) with brand/markdown protection.
 */
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const root = path.resolve(process.cwd());
const mapDir = path.join(root, 'scripts/i18n');
const localesDir = path.join(root, 'public/locales');
const cachePath = path.join(mapDir, '_translate-cache.json');

const LANGS = ['de', 'fr', 'es', 'pt', 'ru', 'ja', 'ko', 'zh', 'zh-TW', 'he', 'tr', 'ar', 'vi', 'pl'];
const PACK_LANGS = ['fr', 'es', 'pt', 'ru', 'ja', 'ko', 'zh', 'zh-TW', 'he', 'tr', 'ar', 'vi', 'pl'];

const GT = {
  de: 'de',
  fr: 'fr',
  es: 'es',
  pt: 'pt',
  ru: 'ru',
  ja: 'ja',
  ko: 'ko',
  zh: 'zh-CN',
  'zh-TW': 'zh-TW',
  he: 'iw',
  tr: 'tr',
  ar: 'ar',
  vi: 'vi',
  pl: 'pl',
};

const BRANDS = [
  'ROB RUN Cheats',
  'ROB RUN Community Forum',
  'ROB RUN',
  'HWID Spoofer',
  'Cloud DMA',
  'Looty Bay',
  'Windows PC',
  'Hyper-V',
  'GREENWARD',
  'KEFIR',
  'rob-runcheats.net',
  'Steam',
  'PURPLE',
  'ESP',
  'DMA',
  'AWS',
  'HVCI',
  'TPM',
  'Secure Boot',
  'Soft Aim',
  'Player ESP',
  'Elyos',
  'Asmodian',
  'Balaur',
  'FAQ',
  'USD',
  'P30D',
  'P99Y',
  '$35',
  '$150',
];

/** Accurate UI strings (all 14 langs). */
const PRIORITY = {
  Developer: {
    de: 'Entwickler',
    fr: 'Développeur',
    es: 'Desarrollador',
    pt: 'Desenvolvedor',
    ru: 'Разработчик',
    ja: '開発元',
    ko: '개발사',
    zh: '开发商',
    'zh-TW': '開發商',
    he: 'מפתח',
    tr: 'Geliştirici',
    ar: 'المطوّر',
    vi: 'Nhà phát triển',
    pl: 'Deweloper',
  },
  Setting: {
    de: 'Einstellung',
    fr: 'Paramètre',
    es: 'Ajuste',
    pt: 'Configuração',
    ru: 'Настройка',
    ja: '設定',
    ko: '설정',
    zh: '设置',
    'zh-TW': '設定',
    he: 'הגדרה',
    tr: 'Ayar',
    ar: 'إعداد',
    vi: 'Cài đặt',
    pl: 'Ustawienie',
  },
  Utility: {
    de: 'Dienstprogramm',
    fr: 'Utilitaire',
    es: 'Utilidad',
    pt: 'Utilitário',
    ru: 'Утилита',
    ja: 'ユーティリティ',
    ko: '유틸리티',
    zh: '实用工具',
    'zh-TW': '公用程式',
    he: 'כלי עזר',
    tr: 'Yardımcı',
    ar: 'أداة مساعدة',
    vi: 'Tiện ích',
    pl: 'Narzędzie',
  },
  'Roulette Cheats': {
    de: 'Roulette-Cheats',
    fr: 'Cheats roulette',
    es: 'Trucos de ruleta',
    pt: 'Cheats de roleta',
    ru: 'Читы для рулетки',
    ja: 'ルーレットチート',
    ko: '룰렛 치트',
    zh: '轮盘作弊',
    'zh-TW': '輪盤作弊',
    he: 'צ\'יטים לרולטה',
    tr: 'Rulet hileleri',
    ar: 'غش الروليت',
    vi: 'Cheat roulette',
    pl: 'Cheaty ruletki',
  },
  Popular: {
    de: 'Beliebt',
    fr: 'Populaire',
    es: 'Popular',
    pt: 'Popular',
    ru: 'Популярное',
    ja: '人気',
    ko: '인기',
    zh: '热门',
    'zh-TW': '熱門',
    he: 'פופולרי',
    tr: 'Popüler',
    ar: 'شائع',
    vi: 'Phổ biến',
    pl: 'Popularne',
  },
  Latest: {
    de: 'Neueste',
    fr: 'Récent',
    es: 'Recientes',
    pt: 'Recentes',
    ru: 'Новое',
    ja: '最新',
    ko: '최신',
    zh: '最新',
    'zh-TW': '最新',
    he: 'אחרון',
    tr: 'En yeni',
    ar: 'الأحدث',
    vi: 'Mới nhất',
    pl: 'Najnowsze',
  },
  'Most discussed': {
    de: 'Meist diskutiert',
    fr: 'Les plus discutés',
    es: 'Más comentados',
    pt: 'Mais comentados',
    ru: 'Обсуждаемое',
    ja: '話題',
    ko: '댓글 많은',
    zh: '热议',
    'zh-TW': '熱議',
    he: 'הכי נדון',
    tr: 'En çok tartışılan',
    ar: 'الأكثر نقاشًا',
    vi: 'Thảo luận nhiều',
    pl: 'Najczęściej omawiane',
  },
  'Explore the guides': {
    de: 'Leitfäden entdecken',
    fr: 'Explorer les guides',
    es: 'Explorar las guías',
    pt: 'Explorar os guias',
    ru: 'Смотреть гайды',
    ja: 'ガイドを見る',
    ko: '가이드 둘러보기',
    zh: '浏览指南',
    'zh-TW': '瀏覽指南',
    he: 'עיון במדריכים',
    tr: 'Rehberlere göz at',
    ar: 'استكشف الأدلة',
    vi: 'Khám phá hướng dẫn',
    pl: 'Przeglądaj poradniki',
  },
  'Explore all guides': {
    de: 'Alle Leitfäden',
    fr: 'Tous les guides',
    es: 'Todas las guías',
    pt: 'Todos os guias',
    ru: 'Все гайды',
    ja: 'ガイド一覧',
    ko: '가이드 전체',
    zh: '全部指南',
    'zh-TW': '全部指南',
    he: 'כל המדריכים',
    tr: 'Tüm rehberler',
    ar: 'كل الأدلة',
    vi: 'Tất cả hướng dẫn',
    pl: 'Wszystkie poradniki',
  },
  'Related discussions': {
    de: 'Verwandte Diskussionen',
    fr: 'Discussions liées',
    es: 'Debates relacionados',
    pt: 'Discussões relacionadas',
    ru: 'Похожие обсуждения',
    ja: '関連トピック',
    ko: '관련 토론',
    zh: '相关讨论',
    'zh-TW': '相關討論',
    he: 'דיונים קשורים',
    tr: 'İlgili tartışmalar',
    ar: 'مناقشات ذات صلة',
    vi: 'Thảo luận liên quan',
    pl: 'Powiązane dyskusje',
  },
  'Browse all discussions': {
    de: 'Alle Diskussionen',
    fr: 'Voir toutes les discussions',
    es: 'Ver todos los debates',
    pt: 'Ver todas as discussões',
    ru: 'Все обсуждения',
    ja: 'ディスカッション一覧',
    ko: '토론 전체 보기',
    zh: '浏览全部讨论',
    'zh-TW': '瀏覽全部討論',
    he: 'עיון בכל הדיונים',
    tr: 'Tüm tartışmalara göz at',
    ar: 'تصفح كل المناقشات',
    vi: 'Xem mọi thảo luận',
    pl: 'Przeglądaj wszystkie dyskusje',
  },
  Communities: {
    de: 'Communitys',
    fr: 'Communautés',
    es: 'Comunidades',
    pt: 'Comunidades',
    ru: 'Сообщества',
    ja: 'コミュニティ',
    ko: '커뮤니티',
    zh: '社区',
    'zh-TW': '社群',
    he: 'קהילות',
    tr: 'Topluluklar',
    ar: 'المجتمعات',
    vi: 'Cộng đồng',
    pl: 'Społeczności',
  },
  'Browse related Q&A': {
    de: 'Verwandte Q&A',
    fr: 'Q&R associées',
    es: 'Preguntas relacionadas',
    pt: 'Perguntas relacionadas',
    ru: 'Похожие вопросы',
    ja: '関連 Q&A',
    ko: '관련 Q&A 보기',
    zh: '浏览相关问答',
    'zh-TW': '瀏覽相關問答',
    he: 'שאלות ותשובות קשורות',
    tr: 'İlgili S&C',
    ar: 'أسئلة وأجوبة ذات صلة',
    vi: 'Xem Q&A liên quan',
    pl: 'Powiązane pytania',
  },
  'Browse all communities': {
    de: 'Alle Communitys',
    fr: 'Toutes les communautés',
    es: 'Todas las comunidades',
    pt: 'Todas as comunidades',
    ru: 'Все сообщества',
    ja: 'コミュニティ一覧',
    ko: '커뮤니티 전체',
    zh: '浏览全部社区',
    'zh-TW': '瀏覽全部社群',
    he: 'כל הקהילות',
    tr: 'Tüm topluluklar',
    ar: 'تصفح كل المجتمعات',
    vi: 'Xem mọi cộng đồng',
    pl: 'Wszystkie społeczności',
  },
  'Community guidelines': {
    de: 'Community-Richtlinien',
    fr: 'Règles de la communauté',
    es: 'Normas de la comunidad',
    pt: 'Diretrizes da comunidade',
    ru: 'Правила сообщества',
    ja: 'コミュニティガイドライン',
    ko: '커뮤니티 가이드라인',
    zh: '社区准则',
    'zh-TW': '社群準則',
    he: 'כללי קהילה',
    tr: 'Topluluk kuralları',
    ar: 'إرشادات المجتمع',
    vi: 'Nguyên tắc cộng đồng',
    pl: 'Wytyczne społeczności',
  },
  'ROB RUN community forum': {
    de: 'ROB RUN Community-Forum',
    fr: 'Forum communautaire ROB RUN',
    es: 'Foro de la comunidad ROB RUN',
    pt: 'Fórum da comunidade ROB RUN',
    ru: 'Форум сообщества ROB RUN',
    ja: 'ROB RUN コミュニティフォーラム',
    ko: 'ROB RUN 커뮤니티 포럼',
    zh: 'ROB RUN 社区论坛',
    'zh-TW': 'ROB RUN 社群論壇',
    he: 'פורום קהילת ROB RUN',
    tr: 'ROB RUN topluluk forumu',
    ar: 'منتدى مجتمع ROB RUN',
    vi: 'Diễn đàn cộng đồng ROB RUN',
    pl: 'Forum społeczności ROB RUN',
  },
  'ROB RUN Community Forum': {
    de: 'ROB RUN Community-Forum',
    fr: 'Forum communautaire ROB RUN',
    es: 'Foro comunitario ROB RUN',
    pt: 'Fórum comunitário ROB RUN',
    ru: 'Форум сообщества ROB RUN',
    ja: 'ROB RUN コミュニティフォーラム',
    ko: 'ROB RUN 커뮤니티 포럼',
    zh: 'ROB RUN 社区论坛',
    'zh-TW': 'ROB RUN 社群論壇',
    he: 'פורום קהילת ROB RUN',
    tr: 'ROB RUN Topluluk Forumu',
    ar: 'منتدى مجتمع ROB RUN',
    vi: 'Diễn đàn cộng đồng ROB RUN',
    pl: 'Forum społeczności ROB RUN',
  },
  'ROB RUN Cheats Community': {
    de: 'ROB RUN Cheats Community',
    fr: 'Communauté ROB RUN Cheats',
    es: 'Comunidad ROB RUN Cheats',
    pt: 'Comunidade ROB RUN Cheats',
    ru: 'Сообщество ROB RUN Cheats',
    ja: 'ROB RUN Cheats コミュニティ',
    ko: 'ROB RUN Cheats 커뮤니티',
    zh: 'ROB RUN Cheats 社区',
    'zh-TW': 'ROB RUN Cheats 社群',
    he: 'קהילת ROB RUN Cheats',
    tr: 'ROB RUN Cheats topluluğu',
    ar: 'مجتمع ROB RUN Cheats',
    vi: 'Cộng đồng ROB RUN Cheats',
    pl: 'Społeczność ROB RUN Cheats',
  },
  'View ROB RUN Cheats store': {
    de: 'ROB RUN Cheats Store ansehen',
    fr: 'Voir la boutique ROB RUN Cheats',
    es: 'Ver tienda ROB RUN Cheats',
    pt: 'Ver loja ROB RUN Cheats',
    ru: 'Смотреть магазин ROB RUN Cheats',
    ja: 'ROB RUN Cheats ストアを見る',
    ko: 'ROB RUN Cheats 스토어 보기',
    zh: '查看 ROB RUN Cheats 商店',
    'zh-TW': '查看 ROB RUN Cheats 商店',
    he: 'לחנות ROB RUN Cheats',
    tr: 'ROB RUN Cheats mağazası',
    ar: 'عرض متجر ROB RUN Cheats',
    vi: 'Xem cửa hàng ROB RUN Cheats',
    pl: 'Zobacz sklep ROB RUN Cheats',
  },
  'Browse features': {
    de: 'Funktionen ansehen',
    fr: 'Parcourir les fonctionnalités',
    es: 'Ver funciones',
    pt: 'Ver recursos',
    ru: 'Смотреть функции',
    ja: '機能を見る',
    ko: '기능 둘러보기',
    zh: '浏览功能',
    'zh-TW': '瀏覽功能',
    he: 'עיון בתכונות',
    tr: 'Özelliklere göz at',
    ar: 'تصفح الميزات',
    vi: 'Xem tính năng',
    pl: 'Przeglądaj funkcje',
  },
  'More tools we sell': {
    de: 'Weitere Tools im Angebot',
    fr: 'Autres outils proposés',
    es: 'Más herramientas a la venta',
    pt: 'Mais ferramentas à venda',
    ru: 'Другие инструменты в продаже',
    ja: 'その他の販売ツール',
    ko: '판매 중인 다른 도구',
    zh: '我们销售的更多工具',
    'zh-TW': '我們銷售的更多工具',
    he: 'עוד כלים שאנו מוכרים',
    tr: 'Sattığımız diğer araçlar',
    ar: 'أدوات أخرى نبيعها',
    vi: 'Công cụ khác chúng tôi bán',
    pl: 'Więcej narzędzi w ofercie',
  },
  'Main product': {
    de: 'Hauptprodukt',
    fr: 'Produit principal',
    es: 'Producto principal',
    pt: 'Produto principal',
    ru: 'Основной продукт',
    ja: 'メイン製品',
    ko: '주요 제품',
    zh: '主产品',
    'zh-TW': '主要產品',
    he: 'מוצר ראשי',
    tr: 'Ana ürün',
    ar: 'المنتج الرئيسي',
    vi: 'Sản phẩm chính',
    pl: 'Główny produkt',
  },
  'Hardware utility': {
    de: 'Hardware-Dienstprogramm',
    fr: 'Utilitaire matériel',
    es: 'Utilidad de hardware',
    pt: 'Utilitário de hardware',
    ru: 'Утилита для железа',
    ja: 'ハードウェアユーティリティ',
    ko: '하드웨어 유틸리티',
    zh: '硬件实用工具',
    'zh-TW': '硬體公用程式',
    he: 'כלי חומרה',
    tr: 'Donanım yardımcısı',
    ar: 'أداة الأجهزة',
    vi: 'Tiện ích phần cứng',
    pl: 'Narzędzie sprzętowe',
  },
  Utilities: {
    de: 'Dienstprogramme',
    fr: 'Utilitaires',
    es: 'Utilidades',
    pt: 'Utilitários',
    ru: 'Утилиты',
    ja: 'ユーティリティ',
    ko: '유틸리티',
    zh: '实用工具',
    'zh-TW': '公用程式',
    he: 'כלי עזר',
    tr: 'Yardımcılar',
    ar: 'أدوات مساعدة',
    vi: 'Tiện ích',
    pl: 'Narzędzia',
  },
  'View details: ROB RUN Cheats': {
    de: 'Details: ROB RUN Cheats',
    fr: 'Détails : ROB RUN Cheats',
    es: 'Detalles: ROB RUN Cheats',
    pt: 'Detalhes: ROB RUN Cheats',
    ru: 'Подробнее: ROB RUN Cheats',
    ja: '詳細: ROB RUN Cheats',
    ko: '자세히: ROB RUN Cheats',
    zh: '查看详情：ROB RUN Cheats',
    'zh-TW': '查看詳情：ROB RUN Cheats',
    he: 'פרטים: ROB RUN Cheats',
    tr: 'Ayrıntılar: ROB RUN Cheats',
    ar: 'التفاصيل: ROB RUN Cheats',
    vi: 'Chi tiết: ROB RUN Cheats',
    pl: 'Szczegóły: ROB RUN Cheats',
  },
  'View details: HWID Spoofer': {
    de: 'Details: HWID Spoofer',
    fr: 'Détails : HWID Spoofer',
    es: 'Detalles: HWID Spoofer',
    pt: 'Detalhes: HWID Spoofer',
    ru: 'Подробнее: HWID Spoofer',
    ja: '詳細: HWID Spoofer',
    ko: '자세히: HWID Spoofer',
    zh: '查看详情：HWID Spoofer',
    'zh-TW': '查看詳情：HWID Spoofer',
    he: 'פרטים: HWID Spoofer',
    tr: 'Ayrıntılar: HWID Spoofer',
    ar: 'التفاصيل: HWID Spoofer',
    vi: 'Chi tiết: HWID Spoofer',
    pl: 'Szczegóły: HWID Spoofer',
  },
  'View details: Cloud DMA': {
    de: 'Details: Cloud DMA',
    fr: 'Détails : Cloud DMA',
    es: 'Detalles: Cloud DMA',
    pt: 'Detalhes: Cloud DMA',
    ru: 'Подробнее: Cloud DMA',
    ja: '詳細: Cloud DMA',
    ko: '자세히: Cloud DMA',
    zh: '查看详情：Cloud DMA',
    'zh-TW': '查看詳情：Cloud DMA',
    he: 'פרטים: Cloud DMA',
    tr: 'Ayrıntılar: Cloud DMA',
    ar: 'التفاصيل: Cloud DMA',
    vi: 'Chi tiết: Cloud DMA',
    pl: 'Szczegóły: Cloud DMA',
  },
  'Get Roulette Cheat': {
    de: 'Roulette-Cheat holen',
    fr: 'Obtenir le cheat roulette',
    es: 'Obtener cheat de ruleta',
    pt: 'Obter cheat de roleta',
    ru: 'Получить чит для рулетки',
    ja: 'ルーレットチートを入手',
    ko: '룰렛 치트 받기',
    zh: '获取轮盘作弊',
    'zh-TW': '取得輪盤作弊',
    he: 'קבלת צ\'יט לרולטה',
    tr: 'Rulet hilesi al',
    ar: 'احصل على غش الروليت',
    vi: 'Lấy cheat roulette',
    pl: 'Zdobądź cheat ruletki',
  },
};

function escapeRegExp(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function protectStrings(text) {
  const tokens = [];
  let out = text;

  const sortedBrands = [...BRANDS].sort((a, b) => b.length - a.length);
  for (const brand of sortedBrands) {
    const re = new RegExp(escapeRegExp(brand), 'gi');
    out = out.replace(re, (match) => {
      const id = `\uE000${tokens.length}\uE001`;
      tokens.push(match);
      return id;
    });
  }

  const links = [];
  out = out.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, label, href) => {
    const id = `\uE002${links.length}\uE003`;
    links.push({ label, href });
    return id;
  });

  return { out, tokens, links };
}

function restoreStrings(text, tokens, links) {
  let out = text.replace(/\uE002(\d+)\uE003/g, (_, i) => {
    const { label, href } = links[Number(i)];
    return `[${label}](${href})`;
  });
  out = out.replace(/\uE000(\d+)\uE001/g, (_, i) => tokens[Number(i)]);
  return out;
}

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

async function translateWithGoogle(text, lang) {
  const tl = GT[lang];
  const { out, tokens, links } = protectStrings(text);
  const url =
    'https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=' +
    encodeURIComponent(tl) +
    '&dt=t&q=' +
    encodeURIComponent(out);
  for (let attempt = 0; attempt < 12; attempt++) {
    try {
      const res = await fetch(url);
      if (res.status === 429) {
        await sleep(2500 * (attempt + 1));
        continue;
      }
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      const translated = data[0].map((chunk) => chunk[0]).join('');
      await sleep(180);
      return restoreStrings(translated, tokens, links);
    } catch (err) {
      await sleep(800 * (attempt + 1));
      if (attempt === 11) throw err;
    }
  }
}

async function loadRows() {
  const ROWS = {};
  const packs = ['rows.mjs', 'rest-pack.mjs', 'rest-pack-2.mjs', 'rest-pack-3.mjs', 'rest-pack-4.mjs'];
  for (const file of packs) {
    const src = path.join(mapDir, file);
    if (!fs.existsSync(src)) continue;
    const mod = await import(pathToFileURL(src).href + `?t=${Date.now()}`);
    Object.assign(ROWS, mod.ROWS);
  }
  for (const file of fs.readdirSync(mapDir).filter((f) => /^fill-.*\.json$/.test(f)).sort()) {
    const map = JSON.parse(fs.readFileSync(path.join(mapDir, file), 'utf8'));
    for (const [key, row] of Object.entries(map)) {
      if (Array.isArray(row) && row.length === 13) ROWS[key] = row;
    }
  }
  return ROWS;
}

function loadDict(filePath) {
  if (!fs.existsSync(filePath)) return {};
  return JSON.parse(fs.readFileSync(filePath, 'utf8'));
}

function mergeExisting(lang) {
  const a = loadDict(path.join(mapDir, `${lang}.json`));
  const b = loadDict(path.join(localesDir, `${lang}.json`));
  return { ...a, ...b };
}

const cache = fs.existsSync(cachePath) ? JSON.parse(fs.readFileSync(cachePath, 'utf8')) : {};

function cacheGet(lang, key) {
  return cache[`${lang}\0${key}`];
}

function cacheSet(lang, key, value) {
  cache[`${lang}\0${key}`] = value;
}

let inFlight = 0;
const MAX_CONCURRENT = 1;
const queue = [];

async function translateQueued(lang, key) {
  const hit = cacheGet(lang, key);
  if (hit) return hit;
  return new Promise((resolve, reject) => {
    queue.push({ lang, key, resolve, reject });
    drainQueue();
  });
}

async function drainQueue() {
  while (inFlight < MAX_CONCURRENT && queue.length) {
    const job = queue.shift();
    inFlight++;
    (async () => {
      try {
        const value = await translateWithGoogle(job.key, job.lang);
        cacheSet(job.lang, job.key, value);
        job.resolve(value);
      } catch (e) {
        job.reject(e);
      } finally {
        inFlight--;
        drainQueue();
      }
    })();
  }
}

async function main() {
  const keysPath = path.join(localesDir, '_en-keys.json');
  const keys = JSON.parse(fs.readFileSync(keysPath, 'utf8'));
  const keySet = new Set(keys);

  const ROWS = await loadRows();
  const deMod = await import(pathToFileURL(path.join(mapDir, '_de.mjs')).href + `?t=${Date.now()}`);
  const DE = deMod.default ?? deMod;

  const report = [];

  for (const lang of LANGS) {
    const dict = mergeExisting(lang);
    let added = 0;
    const missingBefore = keys.filter((k) => !dict[k]);

    const packIndex = PACK_LANGS.indexOf(lang);

    const tasks = [];
    for (const key of keys) {
      if (dict[key]) continue;

      if (PRIORITY[key]?.[lang]) {
        dict[key] = PRIORITY[key][lang];
        added++;
        continue;
      }

      if (lang === 'de' && DE[key]) {
        dict[key] = DE[key];
        added++;
        continue;
      }

      if (packIndex >= 0 && ROWS[key]?.[packIndex]) {
        dict[key] = ROWS[key][packIndex];
        added++;
        continue;
      }

      tasks.push(key);
    }

    for (const key of tasks) {
      if (dict[key]) continue;
      let translated = cacheGet(lang, key);
      if (!translated) {
        translated = await translateQueued(lang, key);
      }
      dict[key] = translated;
      added++;
      if (added % 50 === 0) {
        fs.writeFileSync(cachePath, JSON.stringify(cache, null, 2) + '\n');
        process.stdout.write(`${lang}: ${added} added…\r`);
      }
    }

    fs.writeFileSync(cachePath, JSON.stringify(cache, null, 2) + '\n');

    const out = JSON.stringify(dict, null, 2) + '\n';
    fs.writeFileSync(path.join(mapDir, `${lang}.json`), out);
    fs.writeFileSync(path.join(localesDir, `${lang}.json`), out);

    let retryPass = keys.filter((k) => !dict[k]);
    for (const key of retryPass) {
      const translated = await translateWithGoogle(key, lang);
      if (translated) {
        dict[key] = translated;
        cacheSet(lang, key, translated);
        added++;
      }
      await sleep(500);
    }

    const outFinal = JSON.stringify(dict, null, 2) + '\n';
    fs.writeFileSync(path.join(mapDir, `${lang}.json`), outFinal);
    fs.writeFileSync(path.join(localesDir, `${lang}.json`), outFinal);
    fs.writeFileSync(cachePath, JSON.stringify(cache, null, 2) + '\n');

    const missingAfter = keys.filter((k) => !dict[k]);
    const shortMissing = missingAfter.filter((k) => k.length <= 40).length;
    report.push({ lang, added, missingBefore: missingBefore.length, missingAfter: missingAfter.length, shortMissing });
    console.log(
      `${lang}: added ${added}, missing ${missingBefore.length} → ${missingAfter.length} (short≤40: ${shortMissing})`,
    );
  }

  console.log('\nSummary:');
  for (const r of report) {
    console.log(`  ${r.lang}: +${r.added}, remaining ${r.missingAfter} (short ${r.shortMissing})`);
  }
}

await main();