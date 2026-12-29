// Rendert og.png (1200x630) in de huisstijl van prulwerk.nl, uit de zelfgehoste
// Plus Jakarta Sans, grogg.webp en favicon.svg.
//
//   NODE_PATH=$(npm root -g) node tools/make-og.mjs
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const { chromium } = createRequire(import.meta.url)('playwright');
const uri = (file, mime) => `data:${mime};base64,` + readFileSync(join(root, file)).toString('base64');

const html = `<!doctype html><meta charset="utf-8"><style>
@font-face{font-family:"PJS";font-weight:200 800;src:url("${uri('fonts/plus-jakarta-sans.woff2', 'font/woff2')}")}
html,body{margin:0;width:1200px;height:630px;background:#EAF4EE;overflow:hidden;font-family:"PJS",sans-serif;color:#173F2D}
.who{position:absolute;left:80px;top:60px;display:flex;align-items:center;gap:20px;font-size:40px;font-weight:700}
.who img{width:68px;height:68px}
.merk{position:absolute;right:80px;top:70px;font-size:36px;font-weight:700;letter-spacing:-.02em}
.merk span{color:#1F7A4D}
.hero{position:absolute;left:80px;right:80px;top:170px;height:390px;display:flex;align-items:center;gap:36px}
.hero>img{width:343px;height:264px;flex:none;margin-top:60px}
.bubble{position:relative;flex:1;display:flex}
h1{margin:0;flex:1;padding:44px 52px 50px;border:2px solid #BFDCCB;border-radius:33px;background:#fff;font-size:64px;font-weight:700;line-height:1.14;letter-spacing:-.02em}
h1 span{color:#1F7A4D}
.bubble svg{position:absolute;left:-23px;bottom:24px;overflow:visible}
</style>
<div class="who"><img src="${uri('favicon.svg', 'image/svg+xml')}" alt="">Asteria</div>
<div class="merk">prulwerk<span>.nl</span></div>
<div class="hero">
  <img src="${uri('grogg.webp', 'image/webp')}" alt="">
  <div class="bubble">
    <h1>Wat je rekening waard was, <span>elke dag</span>.</h1>
    <svg width="24" height="33" viewBox="0 0 16 22" fill="none"><path d="M14.5 1.5 L1.5 11 L14.5 20.5" fill="#FFFFFF" stroke="#BFDCCB" stroke-width="1.33" stroke-linejoin="round"/><rect x="14.2" y="2.6" width="2.2" height="17.8" fill="#FFFFFF"/></svg>
  </div>
</div>`;

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await page.setContent(html);
await page.evaluate(() => document.fonts.ready);
await page.evaluate(() => Promise.all([...document.images].map((i) => i.decode())));
await page.screenshot({ path: join(root, 'og.png') });
await browser.close();
console.log('og.png geschreven');
