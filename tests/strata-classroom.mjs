import { chromium, expect } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import crypto from 'node:crypto';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const base = process.env.APP_URL || 'http://127.0.0.1:4173/yunjin-tools/';
const local = ['localhost', '127.0.0.1'].includes(new URL(base).hostname);
const output = process.env.OUTPUT_DIR || '/tmp/strata-classroom-qa';
fs.mkdirSync(output, { recursive: true });
const selected = process.argv.slice(2);
const results = [];
const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM_PATH || undefined, headless: true,
  args: ['--disable-dev-shm-usage', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'],
  ...(process.env.HTTPS_PROXY ? { proxy: { server: process.env.HTTPS_PROXY, bypass: '127.0.0.1,localhost' } } : {})
});
async function run(kind) {
  const mobile = kind === 'mobile';
  const context = await browser.newContext({ viewport: mobile ? { width: 390, height: 844 } : { width: 1440, height: 960 }, hasTouch: mobile, isMobile: mobile, serviceWorkers: 'block', acceptDownloads: true });
  if (kind === 'software') await context.addInitScript(() => {
    const original = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function(type, ...args) {
      return /webgl/i.test(type) ? null : original.call(this, type, ...args);
    };
  });
  const page = await context.newPage();
  page.setDefaultTimeout(25000);
  const errors = [], failures = [], excludedRequests = [], checks = [];
  if (local) await page.route('https://raw.githubusercontent.com/yunjinzh/yunjin-tools/main/assets/**', route => {
    const asset = path.join(root, 'assets', path.basename(new URL(route.request().url()).pathname));
    return fs.existsSync(asset) ? route.fulfill({ path: asset, headers: { 'Access-Control-Allow-Origin': '*' } }) : route.abort();
  });
  page.on('pageerror', e => errors.push(e.message));
  page.on('response', r => { if (r.status() >= 400) failures.push({ url: r.url(), status: r.status() }); });
  page.on('requestfailed', r => { if (r.failure()?.errorText !== 'net::ERR_ABORTED') failures.push({ url: r.url(), error: r.failure()?.errorText }); });
  page.on('request', r => { if (/\/(?:arch\/(?:reference\.webp|room\.mp4|roomstill\.jpg)|cores\/[^/]+\.jpg)(?:\?|$)/.test(r.url())) excludedRequests.push(r.url()); });
  const close = async () => { await page.locator('#close').click(); await expect(page.locator('#backdrop')).toBeHidden(); };
  const open = async id => { await page.locator('[data-action="catalog"]').click(); await page.locator(`[data-item="${id}"]`).click(); };
  const range = async (selector, value) => { await page.locator(selector).fill(String(value)); await page.locator(selector).dispatchEvent('input'); };
  try {
    const response = await page.goto(new URL('apps/m164/index.html', base).href, { waitUntil: 'networkidle', timeout: 60000 });
    expect(response.status()).toBe(200);
    await expect(page.locator('#hero')).toHaveCSS('opacity', '0');
    await page.evaluate(() => {
      window.qaStrata = { loaded: null, camera: null, renderer: null };
      const load = StrataView.Panorama.prototype.load;
      StrataView.Panorama.prototype.load = async function(id) { const ok = await load.call(this, id); if (ok) qaStrata.loaded = id; return ok; };
      // Observe the original renderer without changing its data or output.
      for (const [name, renderer] of [['WebGL', StrataGL], ['software', StrataSoftware]]) {
        const create = renderer.create;
        renderer.create = async (...args) => {
          const engine = await create(...args), draw = engine.draw;
          engine.draw = function(camera, ...rest) { qaStrata.camera = JSON.parse(JSON.stringify(camera)); qaStrata.renderer = name; return draw.call(this, camera, ...rest); };
          return engine;
        };
      }
    });
    for (const [i, id] of ['entry', 'archive', 'table', 'gallery', 'theatre', 'seminar'].entries()) {
      await page.locator('#stations button').nth(i).click();
      await page.waitForFunction(id => qaStrata.loaded === id, id);
      await expect(page.locator('#stations button').nth(i)).toHaveAttribute('aria-current', 'location');
    }
    checks.push('six panorama stations loaded');
    // The mobile header hides Home; the first visible station is the same route.
    await page.locator('#stations button').first().click();
    await page.waitForFunction(() => qaStrata.loaded === 'entry');
    await page.locator('#modeBtn').click();
    await expect(page.locator('#stationName')).toHaveText('自由行走');
    await page.waitForFunction(() => qaStrata.camera !== null);
    expect(await page.evaluate(() => qaStrata.renderer)).toBe(kind === 'software' ? 'software' : 'WebGL');
    const before = await page.evaluate(() => qaStrata.camera.pos);
    if (mobile) {
      const button = await page.locator('[data-move="w"]').boundingBox();
      const cdp = await context.newCDPSession(page);
      await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: button.x + button.width / 2, y: button.y + button.height / 2 }] });
      await page.waitForTimeout(650);
      await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
      await cdp.detach();
    } else {
      await page.locator('#stage').focus(); await page.keyboard.down('w');
      await page.waitForTimeout(650); await page.keyboard.up('w');
    }
    const after = await page.evaluate(() => qaStrata.camera.pos);
    expect(Math.hypot(...after.map((v, i) => v - before[i]))).toBeGreaterThan(0.1);
    checks.push('continuous walk moved camera using ' + (mobile ? 'touch' : 'keyboard'));
    await page.screenshot({ path: path.join(output, kind + '-room.png') });
    await page.locator('#modeBtn').click();

    await open('core0');
    for (let i = 0; i < 3; i++) {
      await page.locator(`[data-core="${i}"]`).click();
      await page.getByRole('button', { name: '看断口', exact: true }).click();
      await page.getByRole('button', { name: '斜光观察', exact: true }).click();
      await expect(page.getByRole('button', { name: '斜光观察', exact: true })).toHaveAttribute('aria-pressed', 'true');
      await expect(page.locator('.str-study-read')).toContainText('端面视角');
    }
    await page.screenshot({ path: path.join(output, kind + '-core.png') });
    await close(); checks.push('three specimen viewers and lighting');
    await open('terrain');
    await page.locator('[data-mode="section"]').click();
    await range('#terrainbox input', 73);
    await expect(page.locator('#terrainbox output')).toHaveText('73%');
    await page.locator('[data-pin="2"]').click();
    await expect(page.locator('.st-ter-info strong')).toContainText('ZK-03');
    await page.locator('[data-mode="map"]').click();
    await expect(page.locator('[data-mode="map"]')).toHaveAttribute('aria-pressed', 'true');
    await close(); checks.push('terrain section, borehole and overhead view');
    await open('screen');
    for (let i = 0; i < 4; i++) {
      await page.locator(`[data-case="${i}"]`).click();
      await range('#seek', 500); await range('#strength', 80);
      await expect(page.locator('#intValue')).toHaveText('80%');
      await expect(page.locator('#time')).toContainText('12 / 24');
      expect((await page.locator('#metric').textContent()).length).toBeGreaterThan(1);
    }
    await close(); checks.push('four dynamic cases with time and intensity controls');
    await open('lesson');
    await page.locator('[data-ans="0"]').click();
    await expect(page.locator('#content')).toContainText('再观察一次');
    for (const [i, answer] of [2, 1, 0].entries()) {
      await page.locator(`[data-q="${i}"]`).click();
      await page.locator(`[data-ans="${answer}"]`).click();
    }
    await expect(page.locator('#content')).toContainText('已完成 3 / 3');
    await close(); checks.push('lesson feedback and all three correct answers');

    if (kind === 'desktop') {
      await open('board0'); await page.locator('summary').click();
      await page.locator('#arttitle').fill('同步验收示意作品');
      await page.locator('#artnote').fill('由本轮测试生成，非用户资料。');
      const dataURL = await page.evaluate(() => { const c = document.createElement('canvas'); c.width = 32; c.height = 48; const g = c.getContext('2d'); g.fillStyle = '#456b58'; g.fillRect(0, 0, 32, 48); return c.toDataURL('image/png'); });
      await page.locator('#replaceImg').click({ noWaitAfter: true });
      await page.locator('#boardfile').setInputFiles({ name: 'qa.png', mimeType: 'image/png', buffer: Buffer.from(dataURL.split(',')[1], 'base64') });
      await expect(page.locator('#dtitle')).toHaveText('同步验收示意作品');
      await page.locator('summary').click();
      const downloadEvent = page.waitForEvent('download');
      await page.locator('#exportClass').click(); const download = await downloadEvent;
      const artifact = path.join(output, 'classroom-export.json'); await download.saveAs(artifact);
      const bytes = fs.readFileSync(artifact), bundle = JSON.parse(bytes);
      expect(bundle.format).toBe('strata-class-v1'); expect(bundle.items).toHaveLength(1);
      expect(bundle.items[0].title).toBe('同步验收示意作品');
      await page.reload({ waitUntil: 'networkidle' }); await open('board0');
      await expect(page.locator('#dtitle')).toHaveText('同步验收示意作品');
      await page.locator('summary').click(); await page.locator('#revertImg').click();
      await expect(page.locator('#dtitle')).toHaveText('地下地层剖面');
      await page.locator('summary').click();
      await page.locator('#classfile').setInputFiles(artifact);
      await expect(page.locator('#dtitle')).toHaveText('同步验收示意作品');
      await close();
      checks.push({ test: 'board upload, persistence, export, restore and import', download_bytes: bytes.length, sha256: crypto.createHash('sha256').update(bytes).digest('hex') });
    }
    await page.locator('[data-action="reference"]').click();
    const popupEvent = context.waitForEvent('page'); await page.locator('#openSource').click();
    const popup = await popupEvent;
    await popup.waitForURL('https://strata-twin-classroom.yunjinzh.chatgpt.site/**', { timeout: 30000, waitUntil: 'commit' });
    await popup.close(); await close(); checks.push('reference button opens actual original Site URL');
    if (mobile) expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
    expect(errors).toEqual([]); expect(failures).toEqual([]); expect(excludedRequests).toEqual([]);
    results.push({ kind, ok: true, checks, errors, failures, excludedRequests });
  } catch (e) {
    await page.screenshot({ path: path.join(output, kind + '-failure.png') }).catch(() => {});
    results.push({ kind, ok: false, checks, error: e.stack, errors, failures, excludedRequests });
  } finally { await context.close(); }
  console.log(JSON.stringify(results.at(-1)));
  fs.writeFileSync(path.join(output, 'results.json'), JSON.stringify({ base, localAssets: local, results }, null, 2));
}
try { for (const kind of selected.length ? selected : ['desktop', 'mobile', 'software']) await run(kind); }
finally { await browser.close(); }
if (results.some(result => !result.ok)) process.exitCode = 1;
