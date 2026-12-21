// Regenerate local WebP backgrounds after editing a map or the shared style.
// Needs Chromium (playwright install chromium) and access to OpenFreeMap.
// Example: npm run travel:maps -- napa-valley san-francisco
import { readdirSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { chromium } from 'playwright-core';
import yaml from 'js-yaml';
import { camera, frameWidth, frameHeight } from '../src/lib/travel/camera.js';
import { mapStyle } from '../src/lib/travel/style.js';

const src = 'src/content/travel';
const output = 'public/images/travel-maps';
const guides = readdirSync(src)
  .filter((file) => /^[a-z0-9-]+\.mdx?$/.test(file))
  .map((file) => {
    const data = yaml.load(readFileSync(src + '/' + file, 'utf8').split(/^---\s*$/m)[1]);
    return { id: file.split('.')[0], ...data };
  })
  .filter((g) => g.visibility !== 'unlisted' && g.map);
const entries = [{ id: 'world' }, ...guides];
const requested = process.argv.slice(2);
const style = mapStyle(guides.map((g) => g.title));
mkdirSync(output, { recursive: true });
const browser = await chromium.launch({ args: ['--enable-unsafe-swiftshader'] });
try {
  const page = await browser.newPage({ deviceScaleFactor: 1.5 });
  await page.setContent(
    '<style>body{margin:0}</style><div id="map" style="position:absolute;inset:0"></div>',
  );
  await page.addStyleTag({ path: 'node_modules/maplibre-gl/dist/maplibre-gl.css' });
  await page.addScriptTag({ path: 'node_modules/maplibre-gl/dist/maplibre-gl.js' });
  for (const { id, map: area } of entries) {
    if (requested.length && !requested.includes(id)) continue;
    const width = frameWidth,
      height = frameHeight(area);
    await page.setViewportSize({ width, height });
    const image = await page.evaluate(
      ({ style, camera }) =>
        new Promise((resolve, reject) => {
          const map = new maplibregl.Map({
            container: 'map',
            style,
            ...camera,
            attributionControl: false,
            interactive: false,
            fadeDuration: 0,
            canvasContextAttributes: { preserveDrawingBuffer: true },
          });
          const timeout = setTimeout(() => reject(new Error('Map did not settle')), 30000);
          map.on('error', (e) => reject(e.error));
          map.once('idle', () => {
            clearTimeout(timeout);
            const url = map.getCanvas().toDataURL('image/webp', 0.89);
            map.remove();
            resolve(url);
          });
        }),
      { style, camera: camera(area, width, height) },
    );
    if (!image.startsWith('data:image/webp;base64,')) throw Error('WebP unavailable');
    const bytes = Buffer.from(image.split(',')[1], 'base64');
    writeFileSync(output + '/' + id + '.webp', bytes);
    console.log(id, Math.round(bytes.length / 1024) + ' KiB');
  }
} finally {
  await browser.close();
}
