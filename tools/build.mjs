// Siteyi uretir: node tools/build.mjs
// Metinler tools/text.mjs, gorunum assets/css/site.css, demo assets/js/site.js.
import fs from 'node:fs';
import { L, LEGAL, MAIL, UPDATED } from './text.mjs';

const APP_ID = '6758837068';
const STORE = `https://apps.apple.com/app/id${APP_ID}`;
const PLAY = 'https://play.google.com/store/apps/details?id=com.blink4.app';
const SITE = 'https://blink4app.com';
const GET = '/get'; // telefona gore dogru magazaya gonderir; ?s=tiktok_en gibi kaynak adi eklenebilir
// Oyundaki src/game/tower.js ile ayni: [hane, ilk flas ms, son flas ms, renk]
const FLOORS = [[4, 900, 750, '#00f5d4'], [4, 720, 580, '#3ad1ff'], [4, 550, 420, '#b48aff'], [5, 950, 700, '#ff6fa6'], [5, 660, 480, '#ff9c5a'], [6, 1050, 720, '#ffd23f'], [6, 680, 680, '#f4f1ff']];

const img = (n, alt = '', w = 0, h = 0, lazy = true) => `<img src="/assets/img/${n}" alt="${alt}"${w ? ` width="${w}" height="${h}"` : ''}${lazy ? ' loading="lazy" decoding="async"' : ''}>`;
const tile = (n) => `<i>${img(`${n}.webp`, '', 40, 40)}</i>`;
const TABS = [
  '<span class="ink">4821</span>',
  ['g_0', 'g_1', 'g_2'].map(tile).join(''),
  `<span class="box">${[0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0].map((x) => `<i${x ? ' class="lit"' : ''}></i>`).join('')}</span>`,
  ['p_bolt', 'p_apple', 'p_clover'].map(tile).join(''),
  `${tile('p_moon')}${tile('p_anchor')}<i>?</i>`,
  `${tile('p_rocket')}<b>→</b>${tile('p_umbrella')}`,
];
const ALT = ['en', 'tr', 'x-default'].map((h) => `<link rel="alternate" hreflang="${h}" href="${SITE}${h === 'tr' ? '/tr/' : '/'}">\n`).join('');
const BOTH = { privacy: 'Privacy / Gizlilik', terms: 'Terms / Koşullar', contact: 'Contact / İletişim' };

const head = ({ lang, title, desc, url, extra = '' }) => `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title}</title>
<meta name="description" content="${desc}">
<link rel="canonical" href="${url}">
<meta name="apple-itunes-app" content="app-id=${APP_ID}">
<meta name="theme-color" content="#150b31">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Blink4">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${desc}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${SITE}/assets/img/share-${lang}.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" type="image/png" sizes="48x48" href="/assets/img/icon-48.png">
<link rel="apple-touch-icon" href="/assets/img/icon-180.png">
<link rel="preload" href="/assets/fonts/rubik-900.woff" as="font" type="font/woff" crossorigin>
<link rel="stylesheet" href="/assets/css/site.css">
${extra}</head>`;
const footer = (c) => `<footer><div class="wrap"><span>© 2026 Blink4</span><a href="/privacy">${c.privacy}</a><a href="/terms">${c.terms}</a><a href="mailto:${MAIL}">${c.contact}: ${MAIL}</a></div></footer>
<script src="/assets/js/site.js" defer></script>
</body>
</html>
`;

const stores = (c) => `<div class="stores"><a class="btn" href="${STORE}">${c.store}</a><a class="btn mint" href="${PLAY}">${c.play}</a></div>`;

function home(lang) {
  const c = L[lang];
  const url = SITE + c.path;
  const ld = { '@context': 'https://schema.org', '@type': 'MobileApplication', name: 'Blink4', operatingSystem: 'iOS, Android', applicationCategory: 'GameApplication', inLanguage: ['en', 'tr'], url, installUrl: `${SITE}${GET}`, image: `${SITE}/assets/img/icon.webp`, description: c.desc, offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' } };
  // Kokte Turkce tarayiciyi /tr/'ye alir; dil dugmesiyle secim yapan kalir.
  const redirect = lang === 'en' ? "<script>try{if(!localStorage.getItem('lang')&&navigator.language.toLowerCase().startsWith('tr'))location.replace('/tr/'+location.search+location.hash)}catch(e){}</script>\n" : '';
  const digit = (k) => `<button type="button" data-k="${k}" disabled>${k}</button>`;
  return `${head({ lang, title: c.title, desc: c.desc, url, extra: `${ALT}${redirect}<script type="application/ld+json">${JSON.stringify(ld)}</script>\n` })}
<body>
<a class="skip" href="#main">${c.skip}</a>
<header class="top"><div class="wrap">
<a class="logo" href="${c.path}">${img('logo.webp', 'Blink4', 660, 200, false)}</a>
<nav>${c.nav.map(([h, t]) => `<a href="${h}">${t}</a>`).join('')}</nav>
<a class="lang" href="${c.otherPath}" hreflang="${c.other}" lang="${c.other}" data-setlang="${c.other}">${c.otherLabel}</a>
<a class="btn small" href="${GET}">${c.get}</a>
</div></header>
<main id="main">
<div class="hero"><div class="wrap">
<div class="head"><h1 class="ink">${c.h1}</h1><p>${c.sub}</p></div>
<div class="demo" role="group" aria-label="${c.demoLabel}">
<div class="stage"><div class="pips" aria-hidden="true"><i class="now"></i><i></i><i></i></div><div class="body"><p class="say ink">${c.ready}</p><button class="btn" type="button" data-start>${c.start}</button></div><p class="skip" role="status"></p></div>
<div class="keys">${[1, 2, 3, 4, 5, 6, 7, 8, 9].map(digit).join('')}${digit(0)}<button type="button" class="wide" data-k="del" disabled>${c.del}</button></div>
<script type="application/json" id="demo-text">${JSON.stringify({ ...c.demo, url: GET })}</script>
</div>
<div class="cta">${stores(c)}<p class="note">${c.note}</p></div>
</div></div>
<section class="tower" id="tower"><div class="wrap">
<div class="grid">
<div class="poster">${img('tower.webp', c.towerAlt, 860, 1320)}</div>
<div><h2 class="ink">${c.towerH}</h2><p class="lead">${c.towerP}</p>
<ol class="floors">${FLOORS.map(([d, a, b, color], i) => `<li value="${i + 1}" style="--c:${color};--w:${100 - i * 6}%"><b>${i + 1}</b><b>${c.floors[i]}</b><span>${c.floorInfo(d, c.seconds(a), c.seconds(b))}</span></li>`).reverse().join('')}</ol></div>
</div>
<div class="pot"><div><h3 class="big ink">${c.potH}</h3><p class="lead">${c.potP}</p></div><div class="phone">${img(`pot-${lang}.webp`, c.potAlt, 590, 1279)}</div></div>
</div></section>
<section id="map">
<div class="wrap"><h2 class="ink">${c.mapH}</h2><p class="lead">${c.mapP}</p></div>
<ul class="worlds" tabindex="0" aria-label="${c.mapH}">${c.worlds.map((w, i) => `<li>${img(`world-${i + 1}.webp`, '', 430, 660)}<div><strong>${w}</strong>${c.levels(i * 10 + 1, i * 10 + 10)}</div></li>`).join('')}</ul>
<div class="wrap"><h3 class="big ink gamesh">${c.gamesH}</h3>
<ul class="games">${c.games.map(([t, p], i) => `<li><div class="tab" aria-hidden="true">${TABS[i]}</div><h4>${t}</h4><p>${p}</p></li>`).join('')}</ul></div>
</section>
<section class="board" id="ranking"><div class="wrap grid"><div class="phone">${img(`board-${lang}.webp`, c.boardAlt, 590, 1279)}</div><div><h2 class="ink">${c.boardH}</h2><p class="lead">${c.boardP}</p></div></div></section>
<section id="faq"><div class="wrap"><div class="faq"><h2 class="ink">${c.faqH}</h2><div>${c.faq.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</div></div></div></section>
<section class="last"><div class="wrap">${img('icon.webp', '', 384, 384)}<h2 class="ink">${c.lastH}</h2>${stores(c)}</div></section>
</main>
${footer(c)}`;
}

const simpleTop = `<header class="top"><div class="wrap"><a class="logo" href="/">${img('logo.webp', 'Blink4', 660, 200, false)}</a><a class="btn small push" href="${GET}">Blink4</a></div></header>`;
function legal(key) {
  const d = LEGAL[key];
  const part = (b) => (b.list ? `<ul>${b.list.map((x) => `<li>${x}</li>`).join('')}</ul>` : b.map((x) => `<p>${x}</p>`).join(''));
  const article = (l) => `<article lang="${l}"><h1>${d.h[l]}</h1><p>${UPDATED[l]}</p>\n${d[l].map(([h, b]) => `<h2>${h}</h2>${part(b)}`).join('\n')}</article>`;
  return `${head({ lang: 'en', title: d.title, desc: d.desc, url: `${SITE}/${key}` })}
<body>
${simpleTop}
<main class="wrap legal"><div class="langs"><button class="btn small dark" type="button" data-legal="en">English</button><button class="btn small dark" type="button" data-legal="tr">Türkçe</button></div>
${article('en')}
${article('tr')}
</main>
${footer(BOTH)}`;
}
const notFound = `${head({ lang: 'en', title: 'Page not found | Blink4', desc: 'This page does not exist.', url: `${SITE}/`, extra: '<meta name="robots" content="noindex">\n' })}
<body>
${simpleTop}
<main class="last lost"><div><h1 class="ink">You blinked.<br><b>Gözünü kırptın.</b></h1><p>This page is gone. Bu sayfa yok.</p><a class="btn" href="/">Blink4</a></div></main>
${footer(BOTH)}`;

// Tek indirme linki: iPhone App Store'a, Android Google Play'e gider; bilgisayarda iki dugme gorunur.
const getPage = `${head({ lang: 'en', title: 'Get Blink4 | Blink4 indir', desc: 'Blink4 is free on the App Store and Google Play. App Store ve Google Play’de ücretsiz.', url: `${SITE}${GET}`, extra: `<script>(function(){var n=navigator,u=n.userAgent,s=(new URLSearchParams(location.search).get('s')||'site').replace(/[^a-z0-9_]/gi,'').slice(0,30);
if(/android/i.test(u))location.replace('${PLAY}&referrer='+encodeURIComponent('utm_source='+s+'&utm_medium=link'));
else if(/iPhone|iPad|iPod/.test(u)||(/Macintosh/.test(u)&&n.maxTouchPoints>1))location.replace('https://apps.apple.com/app/apple-store/id${APP_ID}?pt=128371006&ct='+s+'&mt=8');})()</script>\n` })}
<body>
${simpleTop}
<main class="last lost"><div>${img('icon.webp', '', 384, 384, false)}<h1 class="ink">Get Blink4<br><b>Blink4’ü indir</b></h1><p>Free on iPhone, iPad and Android. iPhone, iPad ve Android’de ücretsiz.</p>${stores({ store: 'App Store', play: 'Google Play' })}</div></main>
${footer(BOTH)}`;

const pair = `<xhtml:link rel="alternate" hreflang="en" href="${SITE}/"/><xhtml:link rel="alternate" hreflang="tr" href="${SITE}/tr/"/>`;
const out = {
  'index.html': home('en'),
  'tr/index.html': home('tr'),
  'privacy.html': legal('privacy'),
  'terms.html': legal('terms'),
  '404.html': notFound,
  'get.html': getPage,
  'robots.txt': `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`,
  'sitemap.xml': `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n<url><loc>${SITE}/</loc>${pair}</url>\n<url><loc>${SITE}/tr/</loc>${pair}</url>\n<url><loc>${SITE}/privacy</loc></url>\n<url><loc>${SITE}/terms</loc></url>\n</urlset>\n`,
};
fs.mkdirSync('tr', { recursive: true });
for (const [file, text] of Object.entries(out)) {
  fs.writeFileSync(file, text);
  console.log(file, `${Math.round(text.length / 1024)}K`);
}
