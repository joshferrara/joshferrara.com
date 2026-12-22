// Run after npm run build. No personal data, tile downloads or local server required.
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { resolve, sep } from 'node:path';
import { chromium } from 'playwright-core';

const dist = resolve('dist/client');
const origin = 'http://travel.test';
const visits = [
  ['First café', 'Example City', 0, 0, 'September 2018 – November 2020', 4],
  ['School', 'Example City', 0, 0, '2021', 1],
  ['Clinic', 'Example City', 1, 0, 'October 2022', 1],
  ['Harbor', 'Example Island', 58, 12, '2019', 1],
];
const colophon = await readFile(resolve(dist, 'colophon/index.html'), 'utf8');
for (const file of ['LICENSE.txt', 'NOTICE.txt', 'CDLA-Permissive-2.0.txt']) {
  assert.ok(colophon.includes('/data/travel-licenses/' + file));
  assert.ok((await readFile(resolve(dist, 'data/travel-licenses', file))).length > 1000);
}
const browser = await chromium.launch({ args: ['--enable-unsafe-swiftshader'] });
try {
  for (const width of [320, 390, 1100]) {
    const page = await browser.newPage({ viewport: { width, height: 850 }, reducedMotion: 'reduce' });
    page.setDefaultTimeout(5000);
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    let requests = 0;
    let blockTiles = false;
    await page.route('**/*', async route => {
      const { origin: host, pathname } = new URL(route.request().url());
      if (host === 'https://tiles.openfreemap.org') {
        if (blockTiles) return route.abort();
        if (pathname === '/planet') {
          return route.fulfill({ json: { tilejson: '3.0.0', tiles: [host + '/{z}/{x}/{y}.pbf'] },
            headers: { 'Access-Control-Allow-Origin': '*' } });
        }
        return route.fulfill({ status: 204, headers: { 'Access-Control-Allow-Origin': '*' } });
      }
      if (host !== origin) return route.abort();
      if (pathname === '/data/travel-visits.json') {
        requests++;
        return route.fulfill({ json: visits });
      }
      const file = resolve(dist, '.' + pathname + (pathname.endsWith('/') ? 'index.html' : ''));
      assert.ok(file.startsWith(dist + sep));
      try {
        await readFile(file);
        return route.fulfill({ path: file });
      } catch {
        return route.fulfill({ status: 404 });
      }
    });
    async function checkFooter() {
      const centered = await page.locator('body > footer').evaluate(footer => {
        const mid = document.documentElement.clientWidth / 2;
        return [...footer.children].every(el => {
          if (!el.getClientRects().length) return true;
          const rect = el.getBoundingClientRect();
          const css = getComputedStyle(el);
          return Math.abs((rect.left + rect.right) / 2 - mid) < 1 &&
            (el.tagName === 'NAV' ? css.justifyContent === 'center' : css.textAlign === 'center');
        });
      });
      assert.ok(centered, 'Off-center footer at ' + width);
    }
    await page.goto(origin + '/');
    await checkFooter();
    assert.equal(requests, 0);
    await page.goto(origin + '/travel/');
    const map = page.locator('travel-map');
    await page.waitForSelector('travel-map[data-ready]');
    const browse = map.locator('[data-browse]');
    await browse.waitFor();
    assert.equal(requests, 1);
    const guideCount = await map.evaluate(el =>
      Array.from(el.querySelectorAll('.marker')).reduce((n, pin) => n + Number(pin.dataset.count || 1), 0));
    assert.equal(guideCount, await page.locator('.city-grid a').count(), 'World view lost a guide');
    assert.ok(await map.evaluate(el => {
      const credit = el.querySelector('.map-source').getBoundingClientRect();
      const button = el.querySelector('[data-browse]').getBoundingClientRect();
      return credit.right <= button.left;
    }), 'Attribution overlaps the list button at ' + width);
    const box = await map.boundingBox();
    // All nearby stops must be available immediately at world scale.
    // A tap should not trigger a series of zooms.
    const size = box.width;
    const equator = box.y + box.height / 2 + size * Math.asinh(Math.tan(16 * Math.PI / 180)) / (2 * Math.PI);
    const center = box.x + box.width / 2;
    await page.mouse.click(center, equator);
    const dialog = map.locator('dialog');
    await dialog.waitFor();
    assert.equal(await dialog.locator('.results button').count(), 3);
    assert.ok(await map.locator('.map-source').isHidden());
    await dialog.locator('input').fill('cafe');
    await dialog.locator('.results button').click();
    assert.match(await map.locator('.visit-card').innerText(), /September 2018 – November 2020 · 4 visits/);
    await page.keyboard.press('Escape');
    assert.ok(await map.locator('.visit-card').isHidden());
    await browse.click();
    await dialog.locator('[data-scope]').click();
    await dialog.locator('input').fill('clinic');
    await dialog.locator('.results button').click();
    assert.match(await map.locator('.visit-card').innerText(), /October 2022 · 1 visit/);
    await map.locator('[data-reset]').click();
    assert.ok(await map.locator('.visit-card').isHidden());
    await page.mouse.click(center + size * 58 / 360, equator - size * Math.asinh(Math.tan(12 * Math.PI / 180)) / (2 * Math.PI));
    assert.match(await map.locator('.visit-card').innerText(), /Harbor/);
    await page.keyboard.press('Escape');
    await map.locator('summary').click();
    assert.ok(await map.locator('.credit a[href="/colophon/#travel-map"]').isVisible());
    await page.keyboard.press('Escape');
    assert.ok(await map.locator('.credit div').isHidden());
    await checkFooter();
    assert.equal(await page.locator('footer .map-credit').count(), 0);
    blockTiles = true;
    await page.reload();
    await browse.waitFor();
    await page.mouse.click(center, equator);
    await dialog.waitFor();
    assert.equal(await dialog.locator('.results button').count(), 3);
    assert.deepEqual(errors, []);
    await page.close();
    console.log('Travel visit checks passed at ' + width + 'px');
  }
} finally {
  await browser.close();
}
