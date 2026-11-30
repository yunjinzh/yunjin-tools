import { chromium, expect } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const base = process.env.APP_URL || 'http://127.0.0.1:4173/yunjin-tools/';
const local = ['localhost', '127.0.0.1'].includes(new URL(base).hostname);
const output = path.resolve(process.env.OUTPUT_DIR || '/tmp/terraforma-check');
fs.mkdirSync(output, { recursive: true });
const selected = new Set(process.argv.slice(2));
const outcomes = [];
const launch = {
  ...(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {}),
  headless: true,
  args: ['--disable-dev-shm-usage', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'],
  ...(process.env.HTTPS_PROXY ? { proxy: { server: process.env.HTTPS_PROXY, bypass: '127.0.0.1,localhost' } } : {})
};

async function run(name, settings, callback, fallback = false) {
  if (selected.size && !selected.has(name)) return;
  const browser = await chromium.launch({ ...launch, args: [...launch.args, ...(fallback ? ['--disable-webgl'] : [])] });
  const context = await browser.newContext({ viewport: { width: 1360, height: 1000 }, reducedMotion: 'reduce',
    serviceWorkers: 'block', acceptDownloads: true, ...settings });
  context.setDefaultTimeout(30000);
  const page = await context.newPage();
  const result = { name, ok: false, errors: [], failures: [], mapServiceFailures: [], expectedOfflineFailures: [], checks: [], downloads: [] };
  let offline = false;
  // Only unpublished loopback previews use these exact local repository assets.
  // Public HTTPS checks do not substitute or intercept any resources.
  if (local) await context.route('https://raw.githubusercontent.com/yunjinzh/yunjin-tools/main/assets/**', route => {
    const file = path.join(root, 'assets', path.basename(new URL(route.request().url()).pathname));
    return fs.existsSync(file) ? route.fulfill({ path: file, headers: { 'Access-Control-Allow-Origin': '*' } }) : route.abort();
  });
  page.on('pageerror', error => result.errors.push(error.message));
  const destination = url => offline ? result.expectedOfflineFailures :
    ['tiles.openfreemap.org', 'tiles.versatiles.org'].includes(new URL(url).hostname) ? result.mapServiceFailures : result.failures;
  page.on('response', response => { if (response.status() >= 400) destination(response.url()).push({ url: response.url(), status: response.status() }); });
  page.on('requestfailed', request => {
    const error = request.failure()?.errorText;
    if (error && error !== 'net::ERR_ABORTED') destination(request.url()).push({ url: request.url(), error });
  });
  const controls = { offline: async () => { offline = true; await context.setOffline(true); } };
  try {
    const response = await page.goto(new URL('apps/m162/index.html', base).href, { waitUntil: 'load', timeout: 60000 });
    assert.equal(response.status(), 200);
    await ready(page);
    await expect(page.locator('#liveLabel')).toHaveText(fallback ? '软件渲染' : '实时模型');
    await callback(page, result, controls);
    assert.deepEqual(result.errors, []);
    assert.deepEqual(result.failures, []);
    result.ok = true;
  } catch (error) {
    result.error = error.message;
    await page.screenshot({ path: path.join(output, name + '-failure.png'), fullPage: true }).catch(() => {});
  } finally {
    console.log(JSON.stringify(result)); outcomes.push(result);
    await context.close(); await browser.close();
  }
}

async function ready(page) {
  await expect(page.locator('#busy')).toBeHidden({ timeout: 90000 });
  if (await page.locator('#dialog').isVisible()) {
    throw new Error(await page.locator('#dlgBody').innerText());
  }
  await expect(page.locator('#exportBtn')).toBeEnabled({ timeout: 90000 });
  await expect(page.locator('#dialog')).toBeHidden();
  await expect(page.locator('#viewport canvas')).toBeVisible();
  await expect(page.locator('#exportHint')).toContainText('mm');
}
async function close(page) { await page.locator('#dlgClose').click(); }
async function exportMesh(page, result, label, format, size, color) {
  await page.locator('#format').selectOption(format);
  await page.locator('#exportBtn').click();
  await expect(page.locator('#dlgTitle')).toHaveText('导出打印模型');
  await expect(page.locator('#dlgBody')).toContainText('网格闭合检查通过');
  const pending = page.waitForEvent('download');
  await page.locator('#downloadNow').click();
  const download = await pending, file = path.join(output, label + '.' + format);
  await download.saveAs(file); assert.equal(await download.failure(), null);
  const args = [path.join(root, 'tests/verify_terraforma_mesh.py'), file, '--size', String(size)];
  if (color && format === '3mf') args.push('--color', color);
  const inspected = JSON.parse(execFileSync('python3', args, { encoding: 'utf8', maxBuffer: 1024 * 1024 }));
  inspected.suggestedFilename = download.suggestedFilename();
  result.downloads.push(inspected); return inspected;
}
async function preset(page, name) {
  await page.locator('#samplesNav').click();
  await expect(page.locator('.sampleCard img').first()).toBeVisible();
  await expect.poll(() => page.locator('.sampleCard img').evaluateAll(images => images.every(image => image.complete && image.naturalWidth > 0))).toBe(true);
  await page.locator(`[data-preset="${name}"]`).click(); await ready(page);
}
async function mapPoints(page, points) {
  const box = await page.locator('#map').boundingBox();
  for (const [x, y] of points) await page.mouse.click(box.x + box.width / 2 + x, box.y + box.height / 2 + 16 + y);
}

await run('desktop', {}, async (page, result) => {
  await expect(page.locator('#faceText')).toHaveText('62,400');
  const canvas = page.locator('#viewport canvas');
  const first = await canvas.screenshot();
  const box = await canvas.boundingBox();
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
  await page.mouse.down(); await page.mouse.move(box.x + box.width / 2 + 90, box.y + box.height / 2 + 25, { steps: 8 }); await page.mouse.up();
  assert.equal(first.equals(await canvas.screenshot()), false, 'Native orbit did not change the rendered model');
  await page.mouse.wheel(0, -180); await page.locator('#fitBtn').click();
  await page.locator('#viewport').focus(); await page.keyboard.press('ArrowLeft'); await page.keyboard.press('Home');
  await page.locator('#wireBtn').click(); await expect(page.locator('#wireBtn')).toHaveClass(/on/);
  await page.locator('#wireBtn').click();
  await page.screenshot({ path: path.join(output, 'desktop.png'), fullPage: true });
  const mf = await exportMesh(page, result, 'nyc-initial', '3mf', 160, '#E3E4D7FF');
  const stl = await exportMesh(page, result, 'nyc-initial', 'stl', 160);
  assert.equal(mf.geometry_sha256, stl.geometry_sha256); assert.equal(stl.triangles, 62400);
  result.checks.push('WebGL preview, native orbit/zoom/keyboard/reset/wireframe; actual 3MF and STL have identical closed oriented geometry, 62400 triangles and 160mm size');
  await page.locator('#sliceBtn').click();
  await expect(page.locator('#sliceInfo')).toContainText('闭合截面轮廓');
  await page.locator('#layerH').selectOption('.12');
  await page.locator('#layerAt').focus(); await page.keyboard.press('End');
  await expect(page.locator('#sliceCount')).not.toContainText('第 1 /');
  await close(page);
  await page.locator('#advanced summary').click();
  await page.locator('#quality').selectOption('draft'); await ready(page);
  await page.locator('#size').focus(); await page.keyboard.press('End'); await ready(page);
  await expect(page.locator('#sizeOut')).toHaveText('300 mm');
  await expect(page.locator('#exportHint')).toContainText('超出打印机');
  await page.locator('#base').focus(); await page.keyboard.press('End'); await ready(page);
  await page.locator('#gain').focus(); await page.keyboard.press('Home'); await ready(page);
  await page.locator('[data-color="clay"]').click();
  await page.locator('#checkNav').click();
  await expect(page.locator('#dlgBody')).toContainText('超出 220 mm 热床');
  await expect(page.locator('#dlgBody')).toContainText('10.0 mm'); await close(page);
  const changed = await exportMesh(page, result, 'nyc-300mm', '3mf', 300, '#CD9580FF');
  assert.notEqual(changed.geometry_sha256, mf.geometry_sha256);
  const faces = await page.locator('#faceText').innerText();
  await page.locator('#quality').selectOption('fine');
  await page.locator('#cancelBuild').click(); await ready(page);
  await expect(page.locator('#quality')).toHaveValue('draft');
  await expect(page.locator('#faceText')).toHaveText(faces);
  result.checks.push('Worker/WASM rebuild, 300mm size, 10mm base, gain, material, print-bed warning, slice layer/height, cancel restores previous model');
  await page.locator('#resetBtn').click(); await ready(page);
  await preset(page, 'fuji'); await expect(page.locator('#placeTitle')).toHaveText('富士山');
  await expect(page.locator('#gainLabel')).toHaveText('地形高度倍率');
  await page.locator('#sourceBtn').click(); await expect(page.locator('#dlgBody')).toContainText('SRTM'); await close(page);
  const terrain = await exportMesh(page, result, 'fuji', '3mf', 160, '#E3E4D7FF');
  const terrainSTL = await exportMesh(page, result, 'fuji', 'stl', 160);
  assert.equal(terrain.geometry_sha256, terrainSTL.geometry_sha256);
  assert.notEqual(terrain.geometry_sha256, mf.geometry_sha256);
  await page.screenshot({ path: path.join(output, 'fuji.png'), fullPage: true });
  await page.locator('#guideNav').click(); await expect(page.locator('#dlgBody')).toContainText('其他区域需要联网'); await close(page);
  result.checks.push('Built-in Fuji terrain generation, source attribution, guide, independent 3MF/STL geometry and unit validation');
});

await run('map-selection', {}, async (page, result) => {
  await page.locator('#advanced summary').click(); await page.locator('#quality').selectOption('draft'); await ready(page);
  await page.locator('#mapTab').click();
  await expect(page.locator('#exportBtn')).toBeDisabled();
  await page.locator('#search').fill('90,0'); await page.locator('#search').press('Enter');
  await expect(page.locator('#searchResults')).toContainText('有效的纬度');
  await page.locator('#search').fill('40.7085,-74.0103'); await page.locator('#search').press('Enter');
  await expect(page.locator('#searchResults')).toBeHidden();
  await page.locator('#rectBtn').click(); await expect(page.locator('#applyArea')).toBeDisabled();
  await mapPoints(page, [[-65, -60], [65, 60]]);
  await expect(page.locator('#applyArea')).toBeEnabled();
  await page.locator('#applyArea').click(); await ready(page);
  await exportMesh(page, result, 'rectangle', '3mf', 160);
  await page.locator('#mapTab').click(); await page.locator('#polyBtn').click();
  await mapPoints(page, [[-60, -55], [60, 55], [-60, 55], [60, -55]]);
  await expect(page.locator('#applyArea')).toBeDisabled();
  await expect(page.locator('#mapHint')).toContainText('边界相交');
  await page.locator('#undoBtn').click(); await expect(page.locator('#applyArea')).toBeEnabled();
  await page.screenshot({ path: path.join(output, 'map-polygon.png') });
  await page.locator('#applyArea').click(); await ready(page);
  const polygon = await exportMesh(page, result, 'polygon', 'stl', 160);
  assert.ok(polygon.volume_mm3 > 0);
  result.checks.push('Vector basemap/embedded fallback, invalid and valid coordinates, rectangle generation, intersecting-polygon rejection, undo, triangle selection; actual exports remain closed and 160mm');
});

await run('basemaps', {}, async (page, result, controls) => {
  await page.locator('#mapTab').click();
  await page.locator('#baseSource').selectOption('local');
  const tiles = page.locator('#map canvas[data-base]');
  await expect.poll(() => tiles.count()).toBeGreaterThan(0);
  await expect.poll(() => tiles.evaluateAll(nodes => nodes.every(n => n.dataset.base === 'local'))).toBe(true);
  await expect(page.locator('#baseStatus')).toContainText('内置地图');
  await expect(page.locator('#baseRetry')).toBeHidden();
  await expect(page.locator('.leaflet-control-attribution')).toContainText('OpenStreetMap');
  await page.screenshot({ path: path.join(output, 'basemap-local.png') });
  result.providers = [];
  for (const [mode, label] of [['open', 'OpenFreeMap'], ['versa', 'VersaTiles']]) {
    await page.locator('#baseSource').selectOption(mode);
    await expect.poll(() => tiles.evaluateAll(nodes => nodes.length > 0 && nodes.every(n => n.dataset.base !== 'pending')), { timeout: 45000 }).toBe(true);
    const states = await tiles.evaluateAll(nodes => nodes.map(n => n.dataset.base));
    const status = await page.locator('#baseStatus').innerText();
    assert.ok(states.every(s => s === mode || s === 'local'));
    if (states.includes(mode)) assert.ok(status.includes(label), status);
    else { assert.ok(status.includes('街道服务未返回'), status); await expect(page.locator('#baseRetry')).toBeVisible(); }
    result.providers.push({ name: label, onlineTiles: states.filter(s => s === mode).length, localTiles: states.filter(s => s === 'local').length, status });
    await page.screenshot({ path: path.join(output, `basemap-${mode}.png`) });
  }
  await page.locator('#baseSource').selectOption('local');
  await page.locator('#search').fill('北京'); await page.locator('#search').press('Enter');
  await page.locator('#searchResults button').first().click();
  await expect(page.locator('#baseStatus')).toHaveText('内置全球概览');
  await controls.offline();
  await page.locator('#baseSource').selectOption('auto');
  await expect.poll(() => tiles.evaluateAll(nodes => nodes.length > 0 && nodes.every(n => n.dataset.base === 'local')), { timeout: 45000 }).toBe(true);
  await expect(page.locator('#baseStatus')).toContainText('街道服务未返回');
  await expect(page.locator('#baseStatus')).toContainText('内置全球概览');
  await page.locator('#baseRetry').click();
  await expect(page.locator('#baseRetry')).toBeVisible({ timeout: 45000 });
  await page.locator('#baseSource').selectOption('local');
  await expect(page.locator('#baseStatus')).toHaveText('内置全球概览');
  await expect(page.locator('#baseRetry')).toBeHidden();
  await expect(page.locator('#applyArea')).toBeEnabled();
  await page.screenshot({ path: path.join(output, 'basemap-offline.png') });
  result.checks.push('Native selector loads embedded NYC vectors/sample map, both actual external providers, and Natural Earth overview; explicit offline requests retain geographic fallback/status and retry UI without substituting remote tiles');
});

await run('mobile', { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true }, async (page, result) => {
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false);
  await page.locator('#wireBtn').click(); await expect(page.locator('#wireBtn')).toHaveClass(/on/);
  await page.locator('#wireBtn').click();
  await page.screenshot({ path: path.join(output, 'mobile.png'), fullPage: true });
  await preset(page, 'fuji');
  await page.locator('[data-color="slate"]').click();
  await exportMesh(page, result, 'mobile-fuji', '3mf', 160, '#88ACB1FF');
  await page.locator('#sliceBtn').click(); await expect(page.locator('#sliceCanvas')).toBeVisible(); await close(page);
  await page.locator('#mapTab').click(); await expect(page.locator('#applyArea')).toBeVisible();
  await page.locator('#viewTab').click(); await ready(page);
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false);
  result.checks.push('390px touch layout, wireframe, Fuji sample, material, actual 3MF download, slice dialog and map/model tabs');
});

await run('network-failure', {}, async (page, result, controls) => {
  const original = await exportMesh(page, result, 'before-network-failure', 'stl', 160);
  await page.locator('#mapTab').click();
  await page.locator('#search').fill('北京'); await page.locator('#search').press('Enter');
  await page.locator('#searchResults button').first().click();
  await controls.offline();
  await page.locator('#applyArea').click();
  await expect(page.locator('#dlgTitle')).toHaveText('此次生成未完成', { timeout: 45000 });
  await expect(page.locator('#dlgBody')).toContainText('上一次成功生成的模型仍可预览和导出');
  await close(page); await page.locator('#viewTab').click(); await ready(page);
  const preserved = await exportMesh(page, result, 'after-network-failure', 'stl', 160);
  assert.equal(original.sha256, preserved.sha256);
  result.checks.push('Disconnected browser requests a new Beijing area; explicit failure preserves the previous downloadable STL byte-for-byte; no external data substituted');
});

await run('software-fallback', {}, async (page, result) => {
  await page.locator('#viewport').focus(); await page.keyboard.press('ArrowRight'); await page.keyboard.press('Home');
  await page.locator('#wireBtn').click(); await expect(page.locator('#wireBtn')).toHaveClass(/on/);
  await page.locator('#wireBtn').click();
  await page.screenshot({ path: path.join(output, 'software-fallback.png') });
  await exportMesh(page, result, 'software-fallback', '3mf', 160, '#E3E4D7FF');
  result.checks.push('Chromium WebGL disabled at launch; software preview, keyboard/line mode and actual closed-mesh 3MF export');
}, true);

fs.writeFileSync(path.join(output, selected.size ? 'browser-selected.json' : 'browser.json'), JSON.stringify({ base, localAssets: local, outcomes }, null, 2));
if (outcomes.length !== (selected.size || 6) || outcomes.some(result => !result.ok)) process.exitCode = 1;
