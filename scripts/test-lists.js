// Run after npm run build. Serve only the built files to an isolated test browser.
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { resolve, sep } from 'node:path';
import { chromium } from 'playwright-core';

const root = resolve('dist/client');
const origin = 'http://lists.test';
const browser = await chromium.launch();
try {
  for (const width of [320, 390, 1100]) {
    const page = await browser.newPage({
      viewport: { width, height: 880 }, colorScheme: width === 390 ? 'dark' : 'light', reducedMotion: 'reduce',
    });
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    page.setDefaultTimeout(5000);
    await page.route('**/*', async route => {
      const url = new URL(route.request().url());
      if (url.origin !== origin) return route.abort();
      const file = resolve(root, '.' + url.pathname + (url.pathname.endsWith('/') ? 'index.html' : ''));
      assert(file.startsWith(root + sep));
      try {
        await readFile(file);
        await route.fulfill({ path: file });
      } catch {
        await route.fulfill({ status: 404 });
      }
    });
    const fits = async () => {
      await page.evaluate(() => document.fonts.ready);
      assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), page.url());
    };
    const clickLink = async path => {
      await page.locator('main a[href="' + path + '"]').click();
      await page.waitForURL(new URL(path, page.url()).href);
    };
    await page.goto(origin + '/lists/');
    const links = page.locator('main nav a');
    assert.deepEqual(await links.evaluateAll(nodes => nodes.map(a => a.pathname)),
      ['/travel/', '/favorites/', '/guides/', '/recaps/']);
    await fits();
    await clickLink('/guides/');
    await clickLink('/guides/hospitals/');
    const checklist = page.locator('packing-list');
    const items = checklist.locator('fieldset > label input');
    assert.equal(await items.count(), 19);
    assert.deepEqual((await checklist.locator('legend').allTextContents()).map(name => name.trim()), ['Clothes', 'Toiletries', 'Gear', 'Snacks']);
    await fits();
    await clickLink('#my-hospital-packing-list');
    const gear = checklist.getByRole('checkbox', { name: 'Gear' });
    const kindle = checklist.getByRole('checkbox', { name: 'Kindle' });
    await gear.check();
    assert.equal(await checklist.locator('fieldset > label input:checked').count(), 6);
    await kindle.uncheck();
    assert(await gear.evaluate(input => input.indeterminate));
    await clickLink('/guides/');
    await clickLink('/guides/hospitals/');
    await gear.waitFor();
    assert(await gear.evaluate(input => input.indeterminate));
    assert.equal(await checklist.locator('fieldset > label input:checked').count(), 5);
    await kindle.check();
    assert(await gear.isChecked());
    await gear.uncheck();
    assert.equal(await checklist.locator('input:checked').count(), 0);

    await page.goto(origin + '/favorites/live-music/');
    assert.deepEqual(await page.locator('main li:has(:checked)').evaluateAll(nodes => nodes.map(n => n.textContent.trim())),
      ['Justin Timberlake', 'Taylor Swift', 'Garth Brooks']);
    await page.goto(origin + '/favorites/mac-apps/');
    const fragments = await page.locator('main a[href^="#"]').evaluateAll(nodes => nodes.map(a => a.hash));
    assert.deepEqual(fragments.sort(), [
      '#figma', '#home-control', '#ia-writer', '#mutedeck', '#notion',
      '#plexamp', '#rex', '#stream-deck', '#t3-code',
    ]);
    for (const hash of fragments) assert.equal(await page.locator('main ' + hash).count(), 1, hash);
    await fits();
    await page.goto(origin + '/favorites/iphone-apps/');
    await fits();
    await page.goto(origin + '/guides/');
    await clickLink('/guides/automated-shipment-tracking/');
    assert.deepEqual(errors, []);
    await page.close();
    console.log('Lists, links and checklist passed at ' + width + 'px');
  }
} finally {
  await browser.close();
}
