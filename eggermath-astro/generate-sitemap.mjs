import { writeFileSync, readFileSync, unlinkSync } from 'fs';
import { join } from 'path';
import { fantasyCompetitors } from './src/data/fantasy-competitors.js';
import { roleplayCompetitors } from './src/data/roleplay-competitors.js';
import { html5Games, html5Categories } from './src/data/html5-games.js';
import { TOOLS } from './src/data/tools.js';
import { TOOL_LOCALES } from './src/data/tools-i18n.js';

const SITE = 'https://www.eggermath.com';
const TODAY = new Date().toISOString().split('T')[0];
const DIST = join(process.cwd(), 'dist');
const OG_IMAGE = `${SITE}/og-image.svg`;

// Live translated languages. de/fr are omitted because /de/* and /fr/* 301 to the
// homepage (see public/_redirects) - listing redirecting URLs caused 496 GSC errors.
const LANGS = ['pt-BR', 'es', 'ja', 'ru', 'ko', 'it', 'id', 'ar', 'zh-CN', 'zh-TW', 'hi', 'th', 'vi', 'tr', 'pl', 'nl'];

// Languages that get their own child sitemap. GSC shows English pages earn almost all
// impressions while ~1,000 translated URLs sit in "Discovered - currently not indexed",
// so translations stay live and stay in hreflang, but are left out of the sitemap index.
// Add a code back here if GSC ever shows impressions for that language.
const SITEMAP_LANGS = [];

function readGames() {
  const raw = readFileSync(join(process.cwd(), 'src', 'data', 'games.js'), 'utf8');
  const games = [];
  const regex = /slug:\s*'([^']+)'[^}]*img:\s*'([^']*)'/g;
  let m;
  while ((m = regex.exec(raw)) !== null) {
    games.push({ slug: m[1], img: m[2] });
  }
  return games;
}

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function buildHreflangs(slug) {
  const langs = [['en', `${SITE}/${slug}`]];
  for (const l of LANGS) {
    langs.push([l, `${SITE}/${l}/${slug}`]);
  }
  langs.push(['x-default', `${SITE}/${slug}`]);
  return langs;
}

function buildHomeHreflangs() {
  const langs = [['en', SITE]];
  for (const l of LANGS) {
    langs.push([l, `${SITE}/${l}`]);
  }
  langs.push(['x-default', SITE]);
  return langs;
}

function urlEntry(loc, opts = {}) {
  const {
    lastmod = TODAY,
    changefreq = 'weekly',
    priority = '0.5',
    images = [],
    hreflangs = [],
  } = opts;

  let xml = `  <url>\n    <loc>${esc(loc)}</loc>\n    <lastmod>${lastmod}</lastmod>\n    <changefreq>${changefreq}</changefreq>\n    <priority>${priority}</priority>\n`;

  for (const img of images) {
    xml += `    <image:image>\n      <image:loc>${esc(img)}</image:loc>\n    </image:image>\n`;
  }

  for (const [lang, href] of hreflangs) {
    xml += `    <xhtml:link rel="alternate" hreflang="${esc(lang)}" href="${esc(href)}" />\n`;
  }

  xml += `  </url>`;
  return xml;
}

function sitemapXml(urls) {
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${urls.join('\n')}
</urlset>`;
}

function sitemapIndex(sitemaps) {
  return `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemaps.map(s => `  <sitemap>\n    <loc>${esc(s.loc)}</loc>\n    <lastmod>${s.lastmod}</lastmod>\n  </sitemap>`).join('\n')}
</sitemapindex>`;
}

// --- MAIN ---
const games = readGames();
const allSitemaps = [];
let totalUrls = 0;

// ============================================================
// 1. HOMEPAGES — with cross-language hreflangs + OG image
// ============================================================
const homeHreflangs = buildHomeHreflangs();
const homeUrls = [
  urlEntry(SITE, {
    priority: '1.0',
    changefreq: 'weekly',
    images: [OG_IMAGE],
    hreflangs: homeHreflangs,
  }),
];
for (const lang of SITEMAP_LANGS) {
  homeUrls.push(
    urlEntry(`${SITE}/${lang}`, {
      priority: '0.8',
      changefreq: 'weekly',
      images: [OG_IMAGE],
      hreflangs: homeHreflangs,
    })
  );
}
writeFileSync(join(DIST, 'sitemap-home.xml'), sitemapXml(homeUrls));
allSitemaps.push({ loc: `${SITE}/sitemap-home.xml`, lastmod: TODAY });
totalUrls += homeUrls.length;

// ============================================================
// 2. ENGLISH GAME PAGES — images + full hreflangs + x-default
// ============================================================
const enGameUrls = games.map((g) => {
  const hreflangs = buildHreflangs(g.slug);
  const images = g.img ? [g.img] : [];
  return urlEntry(`${SITE}/${g.slug}`, {
    priority: '0.8',
    changefreq: 'monthly',
    images,
    hreflangs,
  });
});
writeFileSync(join(DIST, 'sitemap-games-en.xml'), sitemapXml(enGameUrls));
allSitemaps.push({ loc: `${SITE}/sitemap-games-en.xml`, lastmod: TODAY });
totalUrls += enGameUrls.length;

// ============================================================
// 3. TRANSLATED GAME PAGES — one sitemap per language
// ============================================================
for (const lang of SITEMAP_LANGS) {
  const langUrls = games.map((g) => {
    const hreflangs = buildHreflangs(g.slug);
    const images = g.img ? [g.img] : [];
    return urlEntry(`${SITE}/${lang}/${g.slug}`, {
      priority: '0.7',
      changefreq: 'monthly',
      images,
      hreflangs,
    });
  });
  writeFileSync(join(DIST, `sitemap-games-${lang}.xml`), sitemapXml(langUrls));
  allSitemaps.push({ loc: `${SITE}/sitemap-games-${lang}.xml`, lastmod: TODAY });
  totalUrls += langUrls.length;
}

// ============================================================
// 4. FAQ PAGES — game FAQ get cover images, static FAQ get OG
// ============================================================
const faqStaticPages = [
  { slug: 'best-gba-emulator', img: OG_IMAGE },
  { slug: 'gba-emulator-ios', img: OG_IMAGE },
  { slug: 'gba-emulator-android', img: OG_IMAGE },
  { slug: 'gba-emulator-online', img: OG_IMAGE },
  { slug: 'gba-emulator-unblocked', img: OG_IMAGE },
];

const faqUrls = [];

// Static FAQ pages
for (const p of faqStaticPages) {
  faqUrls.push(
    urlEntry(`${SITE}/faq/${p.slug}`, {
      priority: '0.6',
      changefreq: 'yearly',
      images: [p.img],
    })
  );
}

// Per-game FAQ pages — include game cover image
for (const g of games) {
  const images = g.img ? [g.img] : [];
  faqUrls.push(
    urlEntry(`${SITE}/faq/${g.slug}`, {
      priority: '0.5',
      changefreq: 'yearly',
      images,
    })
  );
}

writeFileSync(join(DIST, 'sitemap-faq.xml'), sitemapXml(faqUrls));
allSitemaps.push({ loc: `${SITE}/sitemap-faq.xml`, lastmod: TODAY });
totalUrls += faqUrls.length;

// ============================================================
// 5. CONTENT / PILLAR / LEGAL PAGES — with OG image
// ============================================================
const contentPages = [
  { path: '/best-gba-games', priority: '0.9', changefreq: 'monthly' },
  { path: '/best-rpg-gba-games', priority: '0.9', changefreq: 'monthly' },
  { path: '/best-platformer-gba-games', priority: '0.9', changefreq: 'monthly' },
  { path: '/best-action-gba-games', priority: '0.9', changefreq: 'monthly' },
  { path: '/how-to-play-gba-on-ios', priority: '0.8', changefreq: 'monthly' },
  { path: '/how-to-play-gba-on-android', priority: '0.8', changefreq: 'monthly' },
  { path: '/gba-rom-formats-explained', priority: '0.7', changefreq: 'monthly' },
  { path: '/gba-bios', priority: '0.8', changefreq: 'monthly' },
  { path: '/gba-emulator-pc', priority: '0.8', changefreq: 'monthly' },
  { path: '/gbc-games', priority: '0.8', changefreq: 'monthly' },
  { path: '/game-boy-games', priority: '0.8', changefreq: 'monthly' },
  { path: '/sudoku', priority: '0.8', changefreq: 'monthly' },
  { path: '/character-play', priority: '0.7', changefreq: 'monthly' },
  { path: '/ai-girlfriend-chat', priority: '0.9', changefreq: 'weekly' },
  { path: '/free-ai-tools', priority: '0.9', changefreq: 'weekly' },
  { path: '/c-ai-alternative', priority: '0.8', changefreq: 'monthly' },
  { path: '/ai-chat-with-memory', priority: '0.8', changefreq: 'monthly' },
  { path: '/ai-character-chat-no-sign-up', priority: '0.8', changefreq: 'monthly' },
  { path: '/fantasy-character-maker', priority: '0.9', changefreq: 'weekly' },
  { path: '/ai-character-generator', priority: '0.9', changefreq: 'weekly' },
  { path: '/character-generators', priority: '0.8', changefreq: 'weekly' },
  { path: '/ai-roleplay-character-play', priority: '0.9', changefreq: 'weekly' },
  { path: '/ai-roleplay-character-alternatives', priority: '0.8', changefreq: 'weekly' },
  { path: '/is-emulator-legal', priority: '0.6', changefreq: 'yearly' },
  { path: '/pages/about', priority: '0.4', changefreq: 'yearly' },
  { path: '/pages/contact', priority: '0.4', changefreq: 'yearly' },
  { path: '/pages/privacy', priority: '0.2', changefreq: 'yearly' },
  { path: '/pages/terms', priority: '0.2', changefreq: 'yearly' },
  { path: '/pages/takedown', priority: '0.2', changefreq: 'yearly' },
];

const contentUrls = contentPages.map((p) =>
  urlEntry(`${SITE}${p.path}`, {
    priority: p.priority,
    changefreq: p.changefreq,
    images: [OG_IMAGE],
  })
);

// ============================================================
// 5a. CHARACTER GENERATOR REVIEW + ALTERNATIVES PAGES
//     Generated from src/data/fantasy-competitors.js
// ============================================================
for (const tool of fantasyCompetitors) {
  contentUrls.push(
    urlEntry(`${SITE}/character-generators/${tool.slug}`, {
      priority: '0.7',
      changefreq: 'monthly',
      images: [OG_IMAGE],
    })
  );
  contentUrls.push(
    urlEntry(`${SITE}/character-generators/alternatives/${tool.slug}`, {
      priority: '0.7',
      changefreq: 'monthly',
      images: [OG_IMAGE],
    })
  );
}

// ============================================================
// 5b. ROLEPLAY ALTERNATIVE PAGES
//     Generated from src/data/roleplay-competitors.js
// ============================================================
for (const tool of roleplayCompetitors) {
  contentUrls.push(
    urlEntry(`${SITE}/roleplay-alternatives/${tool.slug}`, {
      priority: '0.7',
      changefreq: 'monthly',
      images: [OG_IMAGE],
    })
  );
}
writeFileSync(join(DIST, 'sitemap-content.xml'), sitemapXml(contentUrls));
allSitemaps.push({ loc: `${SITE}/sitemap-content.xml`, lastmod: TODAY });
totalUrls += contentUrls.length;

// ============================================================
// 5b. BLOG POSTS — auto-generated + manual
// ============================================================
import { readdirSync, readFileSync as readFile } from 'fs';
const blogDir = join(process.cwd(), 'src', 'pages', 'blog');
const blogUrls = [];
// blog-posts.js is the source of truth (source .astro files were removed)
try {
  const dataRaw = readFile(join(process.cwd(), 'src', 'data', 'blog-posts.js'), 'utf-8');
  const slugs = [...dataRaw.matchAll(/^    "slug": "([^"]+)"/gm)].map(m => m[1]);
  for (const slug of new Set(slugs)) {
    if (slug.includes('/')) continue;
    blogUrls.push(
      urlEntry(`${SITE}/blog/${slug}`, {
        priority: '0.7',
        changefreq: 'monthly',
        images: [OG_IMAGE],
      })
    );
  }
} catch {}
try {
  const blogFiles = readdirSync(blogDir).filter(f => f.endsWith('.astro') && f !== 'index.astro' && !f.startsWith('['));
  for (const file of blogFiles) {
    const slug = file.replace('.astro', '');
    const filePath = join(blogDir, file);
    const content = readFile(filePath, 'utf-8');
    const dateMatch = content.match(/datePublished['":\s]+['"]?(\d{4}-\d{2}-\d{2})/);
    const pubDate = dateMatch ? dateMatch[1] : TODAY;
    blogUrls.push(
      urlEntry(`${SITE}/blog/${slug}`, {
        priority: '0.7',
        changefreq: 'monthly',
        images: [OG_IMAGE],
      })
    );
  }
} catch {}
if (blogUrls.length > 0) {
  writeFileSync(join(DIST, 'sitemap-blog.xml'), sitemapXml(blogUrls));
  allSitemaps.push({ loc: `${SITE}/sitemap-blog.xml`, lastmod: TODAY });
  totalUrls += blogUrls.length;
}

// ============================================================
// 5c. LOCALIZED BLOG POSTS (ES/DE/FR/PT-BR) — with hreflangs
// ============================================================
const BLOG_LANGS = ['es', 'de', 'fr', 'pt-BR'];
const BLOG_LOCALIZED_SLUGS = ['how-to-play-gba-games-browser', 'play-pokemon-emerald-online-free'];
const blogLocUrls = [];
for (const lang of BLOG_LANGS) {
  for (const slug of BLOG_LOCALIZED_SLUGS) {
    const hreflangs = [
      ['en', `${SITE}/blog/${slug}`],
      ...BLOG_LANGS.map(l => [l, `${SITE}/${l}/blog/${slug}`]),
      ['x-default', `${SITE}/blog/${slug}`],
    ];
    blogLocUrls.push(
      urlEntry(`${SITE}/${lang}/blog/${slug}`, {
        priority: '0.6',
        changefreq: 'monthly',
        images: [OG_IMAGE],
        hreflangs,
      })
    );
  }
}
if (blogLocUrls.length > 0) {
  writeFileSync(join(DIST, 'sitemap-blog-localized.xml'), sitemapXml(blogLocUrls));
  allSitemaps.push({ loc: `${SITE}/sitemap-blog-localized.xml`, lastmod: TODAY });
  totalUrls += blogLocUrls.length;
}

// ============================================================
// 5d. HTML5 GAMES (GameMonetize publisher feed) — EN only
// ============================================================
let html5Urls = [];
try {
  html5Urls.push(urlEntry(`${SITE}/games`, { priority: '0.8', changefreq: 'weekly', images: [OG_IMAGE] }));
  html5Categories.forEach(c => {
    html5Urls.push(urlEntry(`${SITE}/games/${c.slug}`, { priority: '0.8', changefreq: 'monthly', images: [OG_IMAGE] }));
  });
  html5Games.forEach(g => {
    html5Urls.push(urlEntry(`${SITE}/games/${g.slug}`, {
      priority: '0.7', changefreq: 'monthly', images: g.thumbnail ? [g.thumbnail] : [OG_IMAGE],
    }));
  });
} catch (e) { console.log('html5 sitemap skipped:', e.message); }
if (html5Urls.length > 0) {
  writeFileSync(join(DIST, 'sitemap-html5.xml'), sitemapXml(html5Urls));
  allSitemaps.push({ loc: `${SITE}/sitemap-html5.xml`, lastmod: TODAY });
  totalUrls += html5Urls.length;
}

// ============================================================
// 5e. TOOLS (/tools) — 100 tools, 19 locales
// ============================================================
let toolUrls = [];
try {
  toolUrls.push(urlEntry(`${SITE}/tools`, { priority: '0.9', changefreq: 'weekly', images: [OG_IMAGE] }));
  TOOLS.forEach(t => {
    toolUrls.push(urlEntry(`${SITE}/tools/${t.slug}`, { priority: '0.8', changefreq: 'monthly' }));
  });
  TOOL_LOCALES.forEach(l => {
    toolUrls.push(urlEntry(`${SITE}/${l}/tools`, { priority: '0.6', changefreq: 'monthly' }));
    TOOLS.forEach(t => {
      toolUrls.push(urlEntry(`${SITE}/${l}/tools/${t.slug}`, { priority: '0.5', changefreq: 'monthly' }));
    });
  });
} catch (e) { console.log('tools sitemap skipped:', e.message); }
if (toolUrls.length > 0) {
  writeFileSync(join(DIST, 'sitemap-tools.xml'), sitemapXml(toolUrls));
  allSitemaps.push({ loc: `${SITE}/sitemap-tools.xml`, lastmod: TODAY });
  totalUrls += toolUrls.length;
}

// llms.txt for AI answer engines (GEO/AEO)
try {
  const llms = [
    '# EggerMath',
    '',
    '> Free GBA emulator games and 100 free browser-based tools.',
    '',
    `Site: ${SITE}`,
    '',
    '## Tools',
    '',
    ...TOOLS.map(t => `- [${t.title}](${SITE}/tools/${t.slug}): ${t.desc}`),
    '',
    '## Pages',
    '',
    `- [Tools hub](${SITE}/tools)`,
    `- [GBA games](${SITE}/)`,
    `- [About](${SITE}/pages/about)`,
    `- [Contact](${SITE}/pages/contact)`,
  ].join('\n');
  writeFileSync(join(DIST, 'llms.txt'), llms);
} catch (e) { console.log('llms.txt skipped:', e.message); }

// ============================================================
// 6. SITEMAP INDEX
// ============================================================
writeFileSync(join(DIST, 'sitemap.xml'), sitemapIndex(allSitemaps));

// Clean up old auto-generated sitemaps from @astrojs/sitemap
try { unlinkSync(join(DIST, 'sitemap-index.xml')); } catch {}
try { unlinkSync(join(DIST, 'sitemap-0.xml')); } catch {}

// Remove stale per-language sitemaps left over from earlier builds
for (const lang of ['pt-BR', 'es', 'ja', 'de', 'fr', 'ru', 'ko', 'it', 'id', 'ar', 'zh-CN', 'zh-TW', 'hi', 'th', 'vi', 'tr', 'pl', 'nl']) {
  try { unlinkSync(join(DIST, `sitemap-games-${lang}.xml`)); } catch {}
}

console.log(`Sitemap generated: ${allSitemaps.length} child sitemaps, ${totalUrls} total URLs`);
