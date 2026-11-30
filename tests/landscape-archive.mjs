import { chromium, expect } from '@playwright/test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { createServer } from 'node:http';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const base = process.env.APP_URL || 'http://127.0.0.1:4173/yunjin-tools/';
const local = ['127.0.0.1', 'localhost'].includes(new URL(base).hostname);
const output = path.resolve(process.env.OUTPUT_DIR || '/tmp/landscape-archive-check');
fs.mkdirSync(output, { recursive: true });
const source = fs.readFileSync(path.join(root, 'sources/m161/dist/media/catalog.js'), 'utf8');
const works = JSON.parse(source.replace(/^window.EXHIBITS = /, '').trim().replace(/;$/, ''));
assert.equal(works.length, 64);
const options = {
  ...(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {}),
  headless: true,
  args: ['--disable-dev-shm-usage', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'],
  ...(process.env.HTTPS_PROXY ? { proxy: { server: process.env.HTTPS_PROXY, bypass: '127.0.0.1,localhost' } } : {})
};
const outcomes = [];
const selected = new Set(process.argv.slice(2));
let downloadedHtml = process.env.OFFLINE_HTML;
const browser = await chromium.launch(options);

async function check(name, instance, settings, fn, offline = false) {
  if (selected.size && !selected.has(name)) return;
  const context = await instance.newContext({ viewport: { width: 1200, height: 850 },
    reducedMotion: 'reduce', serviceWorkers: 'block', acceptDownloads: true, ...settings });
  context.setDefaultTimeout(30000);
  const page = await context.newPage();
  const errors = [], failures = [], requests = [];
  // Only a loopback preview uses local copies of this repository's unpublished assets.
  // A public HTTPS run has no resource interception.
  if (local && !offline) await page.route('https://raw.githubusercontent.com/yunjinzh/yunjin-tools/main/assets/**', route => {
    const file = path.join(root, 'assets', path.basename(new URL(route.request().url()).pathname));
    return fs.existsSync(file) ? route.fulfill({ path: file, headers: { 'Access-Control-Allow-Origin': '*' } }) : route.abort();
  });
  page.on('pageerror', error => errors.push(error.message));
  page.on('request', request => { if (/^https?:/.test(request.url())) requests.push(request.url()); });
  page.on('response', response => { if (response.status() >= 400) failures.push({ url: response.url(), status: response.status() }); });
  page.on('requestfailed', request => {
    if (request.failure()?.errorText !== 'net::ERR_ABORTED') failures.push({ url: request.url().slice(0, 300), error: request.failure()?.errorText });
  });
  const result = { name, ok: false, errors, failures, checks: [] };
  let artifactServer;
  try {
    let entry = new URL('apps/m161/index.html', base).href;
    if (offline) {
      // Managed Chromium blocks file://. Serve only the actual downloaded HTML,
      // then disconnect this fresh context before exercising its UI. This is an
      // artifact check, separate from the unmodified public HTTPS page checks.
      const body = fs.readFileSync(downloadedHtml);
      artifactServer = createServer((request, response) => {
        if (request.url !== '/downloaded-offline.html') { response.writeHead(404); response.end(); return; }
        response.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' }); response.end(body);
      });
      await new Promise(resolve => artifactServer.listen(0, '127.0.0.1', resolve));
      entry = `http://127.0.0.1:${artifactServer.address().port}/downloaded-offline.html`;
      result.transport = 'Isolated HTTP document, then browser context offline; file:// is blocked by managed Chromium';
    }
    const response = await page.goto(entry,
      { waitUntil: 'load', timeout: 60000 });
    assert.equal(response.status(), 200);
    if (offline) await context.setOffline(true);
    await expect(page.locator('#hallRail .hallTile')).toHaveCount(7);
    await fn(page, result);
    assert.deepEqual(errors, []);
    assert.deepEqual(failures, []);
    if (offline) assert.deepEqual(requests, [entry], 'Offline HTML requested a resource beyond its initial document');
    result.httpRequests = requests.length;
    result.ok = true;
  } catch (error) {
    result.error = error.message;
    await page.screenshot({ path: path.join(output, name + '-failure.png') }).catch(() => {});
  } finally {
    outcomes.push(result);
    console.log(JSON.stringify(result));
    await context.close();
    if (artifactServer) await new Promise(resolve => artifactServer.close(resolve));
  }
}

async function imageReady(page, width) {
  await expect.poll(() => page.locator('#zoomImg').evaluate(img => img.complete && img.naturalWidth)).toBe(width);
}
async function roomReady(page, fallback = false) {
  await expect(page.locator('#room')).toBeVisible();
  await expect(page.locator('#stage canvas')).toBeVisible();
  await expect(page.locator('#gpuMessage')).toBeHidden();
  if (fallback) await expect(page.locator('#roomHint')).toContainText('轻量三维模式');
  else await expect(page.locator('#roomHint')).not.toContainText('轻量三维模式');
}
async function walk(page, mobile = false) {
  await page.locator('#mapToggle').click();
  await expect(page.locator('#mapPanel')).toBeVisible();
  const before = await page.locator('#walkPosition').getAttribute('transform');
  if (mobile) {
    const box = await page.locator('#joy').boundingBox();
    await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
    await page.mouse.down();
    await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2 - 20);
    try { await expect(page.locator('#walkPosition')).not.toHaveAttribute('transform', before); }
    finally { await page.mouse.up(); }
  } else {
    await page.keyboard.down('w');
    try { await expect(page.locator('#walkPosition')).not.toHaveAttribute('transform', before); }
    finally { await page.keyboard.up('w'); }
  }
  await page.locator('#mapClose').click();
}
async function detail(page, work) {
  await expect(page.locator('#vTitle')).toHaveText(work.name);
  await imageReady(page, 1800);
  await page.locator('#tabArt').click(); await imageReady(page, 768);
  await page.locator('#zoomIn').click();
  await expect(page.locator('#zoomReset')).toHaveText('135%');
  await page.locator('#zoomReset').click();
  await expect(page.locator('#zoomReset')).toHaveText('100%');
  await page.locator('#tabHd').click(); await imageReady(page, 1800);
}

try {
  await check('desktop', browser, {}, async (page, result) => {
    await expect(page.locator('#heroArt')).toBeVisible();
    await page.locator('#modeHome [data-mode="theme"]').click();
    await expect(page.locator('#hallRail .hallTile')).toHaveCount(6);
    await page.locator('#modeHome [data-mode="region"]').click();
    await page.screenshot({ path: path.join(output, 'desktop-home.png'), fullPage: true });
    await page.locator('#all').click();
    await expect(page.locator('#catGrid .catItem')).toHaveCount(64);
    for (const [key, selector] of [['region', '#fRegion'], ['theme', '#fTheme']]) {
      for (const value of new Set(works.map(work => work[key]))) {
        await page.locator(selector).selectOption(value);
        await expect(page.locator('#catGrid .catItem')).toHaveCount(works.filter(work => work[key] === value).length);
      }
      await page.locator(selector).selectOption('');
    }
    await page.locator('#fRegion').selectOption('华北');
    await page.locator('#fTheme').selectOption('宫苑礼制');
    await expect(page.locator('#catGrid .catItem')).toHaveCount(works.filter(work => work.region === '华北' && work.theme === '宫苑礼制').length);
    await page.locator('#fRegion').selectOption(''); await page.locator('#fTheme').selectOption('');
    for (const query of ['晋祠', works[0].en]) {
      await page.locator('#q').fill(query);
      await expect(page.locator('#catGrid .catItem')).toHaveCount(1);
    }
    await page.locator('#q').fill('no-such-landmark-294');
    await expect(page.locator('#empty')).toBeVisible();
    await page.locator('#clearFilter').click();
    await expect(page.locator('#catGrid .catItem')).toHaveCount(64);
    result.checks.push('All 7 region and 6 theme filters, combined filter, Chinese/English search, empty/reset, 64 exhibits');
    await page.locator('#catGrid .catItem').first().click();
    await detail(page, works[0]);
    await page.locator('#vNext').click(); await expect(page.locator('#vTitle')).toHaveText(works[1].name);
    await page.keyboard.press('ArrowLeft'); await expect(page.locator('#vTitle')).toHaveText(works[0].name);
    await page.locator('#vPrev').click(); await expect(page.locator('#vTitle')).toHaveText(works.at(-1).name);
    await page.locator('#vNext').click(); await page.locator('#locate').click();
    await roomReady(page);
    await expect(page.locator('#roomTitle')).toHaveText('华北展厅');
    await walk(page);
    await page.locator('#mapToggle').click();
    await page.locator('#floorMap [data-i="1"]').click();
    const north = works.filter(work => work.region === '华北');
    await expect(page.locator('#activeName')).toHaveText(north[1].name);
    await page.locator('#mapClose').click();
    await page.locator('#prevStop').click(); await expect(page.locator('#activeName')).toHaveText(north[0].name);
    await page.locator('#nextStop').click(); await expect(page.locator('#activeName')).toHaveText(north[1].name);
    await page.locator('#tour').click(); await expect(page.locator('#tour')).toHaveAttribute('aria-pressed', 'true');
    await expect(page.locator('#activeName')).toHaveText(north[2].name, { timeout: 90000 });
    await page.locator('#tour').click(); await expect(page.locator('#tour')).toHaveAttribute('aria-pressed', 'false');
    await page.locator('#light').click(); await expect(page.locator('#light')).toHaveAttribute('aria-pressed', 'true');
    await page.screenshot({ path: path.join(output, 'desktop-room.png') });
    await page.locator('#readActive').click(); await imageReady(page, 1800);
    await page.keyboard.press('Escape'); await expect(page.locator('#viewer')).toBeHidden();
    result.checks.push('HD/model images, zoom/reset, next/previous/wrap/keyboard, locate, WebGL gallery, WASD movement, map teleport, guided tour advance/pause, warm lighting');
    for (const [mode, hall] of [['region', '西南'], ['theme', '桥梁水工']]) {
      await page.locator('#switchHall').click();
      await page.locator(`#modeDlg [data-mode="${mode}"]`).click();
      await page.locator(`#hallList [data-hall="${hall}"]`).click();
      await roomReady(page);
      await expect(page.locator('#roomCount')).toHaveText(works.filter(work => work[mode] === hall).length + ' 件展品');
    }
    await page.locator('#help').click(); await expect(page.locator('#guideDlg')).toBeVisible();
    await expect(page.locator('#guideDlg')).toContainText('解压离线 ZIP');
    const downloadEvent = page.waitForEvent('download', { timeout: 90000 });
    await page.locator('#offlineGuide').click();
    const download = await downloadEvent;
    const zip = path.join(output, 'actual-download.zip');
    await download.saveAs(zip);
    assert.equal(await download.failure(), null);
    downloadedHtml = path.join(output, 'actual-offline.html');
    result.download = JSON.parse(execFileSync('python3', [path.join(root, 'tests/verify_landscape_offline.py'), zip, downloadedHtml], { encoding: 'utf8' }));
    result.download.url = download.url();
    result.checks.push('Region/theme room rebuilds, guide, actual offline ZIP download and CRC/SHA-256, all 129 image bytes and font verified');
  });
  await check('mobile', browser, { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true }, async (page, result) => {
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false);
    await page.locator('#all').click(); await page.locator('#q').fill('晋祠');
    await page.locator('#catGrid .catItem').click();
    await detail(page, works.find(work => work.name === '晋祠'));
    await page.locator('#locate').click(); await roomReady(page);
    await walk(page, true);
    await page.locator('#light').click(); await expect(page.locator('#light')).toHaveAttribute('aria-pressed', 'true');
    await page.locator('#switchHall').click();
    await page.locator('#hallList [data-hall="东北"]').click(); await roomReady(page);
    await page.screenshot({ path: path.join(output, 'mobile-room.png') });
    await page.locator('#readActive').click(); await imageReady(page, 1800);
    await page.screenshot({ path: path.join(output, 'mobile-card.png') });
    await page.locator('[data-close="viewer"]').click();
    await page.locator('#brand').click(); await expect(page.locator('#home')).toBeVisible();
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false);
    result.checks.push('390px touch layout, search, detail/image/zoom, locate, joystick movement, lighting, hall switch, home return');
  });
  const fallback = await chromium.launch({ ...options, args: [...options.args, '--disable-webgl'] });
  try {
    await check('canvas-fallback', fallback, {}, async (page, result) => {
      await page.locator('#start').click(); await roomReady(page, true); await walk(page);
      await page.locator('#light').click(); await expect(page.locator('#light')).toHaveAttribute('aria-pressed', 'true');
      await page.screenshot({ path: path.join(output, 'canvas-fallback.png') });
      await page.locator('#readActive').click(); await imageReady(page, 1800);
      result.checks.push('WebGL disabled at Chromium launch; native Canvas gallery, keyboard movement, lighting and HD card');
    });
  } finally { await fallback.close(); }
  if (downloadedHtml) await check('downloaded-offline', browser, {}, async (page, result) => {
    await expect(page.locator('#offlineHome')).toContainText('离线展馆已就绪');
    await page.locator('#all').click(); await expect(page.locator('#catGrid .catItem')).toHaveCount(64);
    await page.locator('#catGrid .catItem').first().click(); await detail(page, works[0]);
    await page.locator('#locate').click(); await roomReady(page); await walk(page);
    await page.screenshot({ path: path.join(output, 'downloaded-offline.png') });
    result.checks.push('Fresh browser loads actual downloaded HTML once over isolated HTTP, then works offline: 64 exhibits, HD/model images, zoom, 3D gallery and movement; no additional network resources');
  }, true);
} finally {
  await browser.close();
  fs.writeFileSync(path.join(output, selected.size ? 'browser-selected.json' : 'browser.json'), JSON.stringify({ base, localAssets: local, outcomes }, null, 2));
}
if (outcomes.length !== (selected.size || 4) || outcomes.some(result => !result.ok)) process.exitCode = 1;
