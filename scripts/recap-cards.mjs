// Run npm run recap:cards [-- 2026] after choosing four photos in recapCards.json.
// Keep the PNGs in git so production builds don't need a browser.
import { mkdir } from 'node:fs/promises';
import { readFileSync } from 'node:fs';
import { chromium } from 'playwright-core';
import cards from '../src/data/recapCards.json' with { type: 'json' };

// Keep faces in the visible part of the angled prints.
const focus = {
  'recap-2022-506': 'left',
  'recap-2023-429': 'left',
  'recap-2023-476': '90% 50%',
  'recap-2024-37': 'left',
  'recap-2024-86': '40% 50%',
  'recap-2024-195': 'right',
  '2026/6208': '50% 5%',
  '2026/4220': 'bottom',
};

const output = 'src/assets/recap-cards';
function local(path) {
  const type = path.endsWith('.woff2') ? 'font/woff2' : path.endsWith('.svg') ? 'image/svg+xml' : 'image/webp';
  return 'data:' + type + ';base64,' + readFileSync(path).toString('base64');
}
const keys = process.argv.length > 2 ? process.argv.slice(2) : Object.keys(cards);
await mkdir(output, { recursive: true });

const browser = await chromium.launch();
try {
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
  for (const key of keys) {
    if (cards[key]?.photos?.length !== 4) throw new Error(`Choose four photos for ${key} in recapCards.json`);
    const { photos } = cards[key];
    await page.setContent(`<!doctype html>
      <meta charset="utf-8">
      <style>
        @font-face { font-family:Fraunces; src:url("${local('public/fonts/fraunces.woff2')}"); font-weight:100 900; }
        body { margin:0; background:#fffaf0; color:#03442d; text-align:center; font-family:Fraunces; overflow:hidden; }
        .camera { margin:47px auto 16px; position:relative; width:144px; height:144px; transform:rotate(-7deg);
          background:url("${local('public/images/illustrated/forest-sage.webp')}") 50% 100% / 300% 200%;
          mix-blend-mode:multiply; }
        .rays { position:absolute; top:2px; right:-23px; width:47px; transform:rotate(4deg); }
        .title { font-size:67px; font-weight:610; line-height:1; letter-spacing:-.042em; }
        strong { display:block; font-size:205px; font-weight:760; font-variant-numeric:lining-nums;
          line-height:1; letter-spacing:-.031em; padding-right:.031em; }
        .index .title { font-size:91px; }
        .index strong { font-size:146px; letter-spacing:-.045em; }
        .underline { display:block; width:481px; margin:-11px auto 26px; transform:rotate(-2deg); }
        .index .underline { margin-top:20px; }
        .author { display:flex; align-items:center; justify-content:center; gap:11px;
          font-size:41px; font-weight:720; letter-spacing:-.055em; }
        .author img { width:69px; }
        .print { position:absolute; width:340px; height:297px; border:13px solid #fffefa;
          box-shadow:0 1px 2px #38260d26, 1px 5px 12px #38260d25, 3px 14px 32px #38260d18;
          object-fit:cover; }
        .p0 { left:-69px; top:-3px; transform:rotate(-10deg); }
        .p1 { right:-77px; top:-1px; transform:rotate(9deg); }
        .p2 { left:-82px; bottom:-10px; transform:rotate(8deg); }
        .p3 { right:-67px; bottom:-17px; transform:rotate(-11deg); }
      </style>
      <body class="${key === 'index' ? 'index' : ''}">
        ${photos.map((photo,i) => `<img class="print p${i}" style="object-position:${focus[photo] ?? 'center'}" src="${local('src/assets/recaps/' + photo + '.webp')}">`).join('')}
        <div class="camera">
          <svg class="rays" viewBox="0 0 48 45" fill="none" stroke="#edac13" stroke-linecap="round" stroke-width="6">
            <path d="M5 24 10 5M19 29 35 10M28 40 44 35"/>
          </svg>
        </div>
        <div class="title">${key === 'index' ? 'Annual' : 'Things I loved in'}</div>
        <strong>${key === 'index' ? 'Recaps' : key}</strong>
        <svg class="underline" viewBox="0 0 480 27">
          <path fill="#efb520" d="M5 17C134 4 346 -1 471 9Q485 12 473 17C362 14 155 20 9 26Q-5 24 5 17Z"/>
        </svg>
        <div class="author"><img src="${local('public/images/illustrated/josh.svg')}">Josh Ferrara</div>
      </body>`);
    await page.evaluate(async () => {
      await document.fonts.ready;
      await Promise.all(Array.from(document.images, img => img.decode()));
    });
    const path = `${output}/${key}.png`;
    await page.screenshot({ path });
    console.log(path);
  }
} finally {
  await browser.close();
}
