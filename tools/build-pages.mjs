/* 검색·카톡 공유용 고정 페이지 만들기: node tools/build-pages.mjs
   assets/products.js·details.js를 읽어 shoes/<작품>.html, sitemap.xml을 다시 쓴다.
   작품을 새로 넣거나 이름·설명을 고친 뒤 한 번 돌린다. 가격·사이즈·옵션은 화면에서 products.js를 바로 읽으므로 다시 안 돌려도 맞다. */
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const SITE = 'https://biumstudio.com/';
const read = (f) => fs.readFileSync(path.join(ROOT, f), 'utf8');
const ctx = { window: {} };
vm.createContext(ctx);
for (const f of ['products', 'details']) vm.runInContext(read(`assets/${f}.js`), ctx);
const { SHOES, DETAILS } = ctx.window;

const esc = (t) => String(t ?? '').replace(/<[^>]+>/g, ' ').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]).replace(/\s+/g, ' ').trim();
const cut = (t, n) => (t.length > n ? t.slice(0, n - 1).trim() + '…' : t);

/* 손님이 실제로 치는 말. 후기에서 확인한 쓰임(전역 꽃신·여자친구 선물 등)만 쓴다 */
const USE = { carnation: '어버이날 부모님 선물', couple: '커플 기념일 선물' };
const TAIL = { flower: '전역 꽃신 여자친구 선물', football: '축구팬 선물', story: '손그림 커스텀 신발', color: '손으로 칠한 커스텀 신발' };
const titleOf = (p) => `${p.name} | ${USE[p.id] || TAIL[p.cat]} - 슈즈텔러 비움`;

const template = read('product.html');
const HEAD = '<title>슈즈텔러 작품</title>';
const BODY = '<div class="pdm" id="pd"></div>';
if (!template.includes(HEAD) || !template.includes(BODY)) throw new Error('product.html 모양이 바뀌어 페이지를 만들 수 없음');

function page(p) {
  const url = `${SITE}shoes/${p.id}.html`, d = DETAILS.items[p.id], title = titleOf(p), desc = cut(esc(p.desc), 150);
  const head = `<base href="/">
<title>${esc(title)}</title>
<meta name="description" content="${desc}">
<link rel="canonical" href="${url}">
<meta property="og:type" content="product">
<meta property="og:site_name" content="슈즈텔러 비움">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${desc}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${SITE}${p.photos[0]}">
<meta name="twitter:card" content="summary_large_image">
<script>window.PID = ${JSON.stringify(p.id)};</script>`;
  /* 스크립트를 안 돌리는 검색 로봇이 읽는 글. 손님 화면에서는 product.html의 코드가 바로 덮어쓴다 */
  const text = d ? [...d.f.map((x) => [x[1], x[2]]), ...d.p.map((x) => [x[1], x[2]]), ...d.q] : [];
  const body = `<div class="pdm" id="pd"><div class="pdm-gal"><div class="pdm-ph"><img src="${esc(p.photos[0])}" alt="${esc(p.name)}"></div></div><div class="pdm-info"><div class="pdm-in"><h1>${esc(p.name)}</h1><p>${esc(p.desc)}</p>${text.map(([h, t]) => `<h2>${esc(h)}</h2><p>${esc(t)}</p>`).join('')}</div></div></div>`;
  return template.replace(HEAD, () => head).replace(BODY, () => body);
}

const out = path.join(ROOT, 'shoes');
fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out);
for (const p of SHOES.products) fs.writeFileSync(path.join(out, `${p.id}.html`), page(p));

const urls = ['', 'kkotsin.html', 'shop.html', 'studio.html', 'reviews.html', 'class.html', 'book.html', ...SHOES.products.map((p) => `shoes/${p.id}.html`)];
fs.writeFileSync(path.join(ROOT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `<url><loc>${SITE}${u}</loc></url>`).join('\n')}
</urlset>
`);
console.log(`작품 ${SHOES.products.length}개, 사이트맵 ${urls.length}줄`);
