import { chromium, expect } from '@playwright/test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import crypto from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { createServer } from 'node:http';
import { fileURLToPath } from 'node:url';

// Native UI actions and real downloads. Public runs never substitute network resources.
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const base = process.env.APP_URL || 'http://127.0.0.1:4173/yunjin-tools/';
const local = ['localhost', '127.0.0.1'].includes(new URL(base).hostname);
const output = process.env.OUTPUT_DIR || fs.mkdtempSync(path.join(os.tmpdir(), 'spatial-architecture-'));
fs.mkdirSync(output, { recursive: true });
const selected = new Set(process.argv.slice(2));
const results = [], downloads = [];
const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM_PATH || undefined, headless: true,
  args: ['--disable-dev-shm-usage', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'],
  ...(process.env.HTTPS_PROXY ? { proxy: { server: process.env.HTTPS_PROXY, bypass: '127.0.0.1,localhost' } } : {})
});
async function save(page, selector, label, kind) {
  const timeout = label.startsWith('gugong-') ? 180000 : 90000;
  const waiting = page.waitForEvent('download', { timeout });
  // A software-rendered million-triangle scene can occupy the UI thread while
  // producing its PNG. Keep this bounded, and handle cancellation on click errors.
  waiting.catch(() => {});
  await page.locator(selector).click({ timeout });
  const download = await waiting;
  const file = path.join(output, label + path.extname(download.suggestedFilename()));
  await download.saveAs(file);
  assert.equal(await download.failure(), null);
  const bytes = fs.readFileSync(file), text = bytes.toString('utf8');
  assert(bytes.length > 30, label + ' is empty');
  if (kind === 'glb') {
    assert.equal(bytes.toString('ascii', 0, 4), 'glTF');
    assert.equal(bytes.readUInt32LE(4), 2);
    assert.equal(bytes.readUInt32LE(8), bytes.length);
    const json = JSON.parse(bytes.toString('utf8', 20, 20 + bytes.readUInt32LE(12)));
    assert(json.meshes.length > 0 && json.accessors.length > 0);
    assert(json.accessors.every(a => a.count > 0));
  }
  if (kind === 'png') {
    assert.equal(bytes.subarray(0, 8).toString('hex'), '89504e470d0a1a0a');
    assert(bytes.readUInt32BE(16) > 0 && bytes.readUInt32BE(20) > 0);
  }
  if (kind === 'svg') assert(/<svg\b/.test(text) && /<(path|line|polygon|circle)\b/.test(text));
  if (kind === 'obj') assert(/^v /m.test(text) && /^f /m.test(text));
  if (kind === 'fbx') assert(/FBX/.test(text) && /Vertices/.test(text));
  if (kind === 'json') JSON.parse(text);
  if (kind === 'osm') assert(/<osm\b/.test(text) && /<way\b/.test(text));
  downloads.push({ label, name: download.suggestedFilename(), bytes: bytes.length,
    sha256: crypto.createHash('sha256').update(bytes).digest('hex'), kind });
  return { file, bytes, text };
}
async function move(page, selector) {
  await page.locator(selector).scrollIntoViewIfNeeded();
  const b = await page.locator(selector).boundingBox();
  await page.mouse.move(b.x + b.width * .45, b.y + b.height * .52);
  await page.mouse.down();
  await page.mouse.move(b.x + b.width * .58, b.y + b.height * .58, { steps: 8 });
  await page.mouse.up();
}
async function hold(page, key) {
  await page.keyboard.down(key); await page.waitForTimeout(700); await page.keyboard.up(key);
}
async function walkUntilMoved(page, readPosition, timeout = 20000) {
  const initial = await page.evaluate(readPosition);
  await page.keyboard.down('w');
  try {
    await expect.poll(() => page.evaluate(readPosition), { timeout }).not.toEqual(initial);
  } finally { await page.keyboard.up('w'); }
}
async function noOverflow(page) {
  assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), 'horizontal overflow');
}
async function check(name, relative, task, mobile = false) {
  if (selected.size && !selected.has(name)) return;
  const viewport = mobile ? { width: 390, height: 844 } : relative.startsWith('m157/')
    ? { width: 1440, height: 1000 } : { width: 1280, height: 800 };
  const context = await browser.newContext({ viewport,
    ...(relative.startsWith('m159/') ? { reducedMotion: 'reduce' } : {}),
    isMobile: mobile, hasTouch: mobile, deviceScaleFactor: 1, acceptDownloads: true, serviceWorkers: 'block' });
  const page = await context.newPage();
  page.setDefaultTimeout(relative.startsWith('m159/') ? 180000 : relative.startsWith('m157/') ? 20000 : 60000);
  console.log(JSON.stringify({ starting: name, viewport }));
  const errors = [], failures = [];
  if (local) await page.route('https://raw.githubusercontent.com/yunjinzh/yunjin-tools/main/assets/**', route => {
    const file = path.join(root, 'assets', path.basename(new URL(route.request().url()).pathname));
    return fs.existsSync(file) ? route.fulfill({ path: file, headers: { 'Access-Control-Allow-Origin': '*' } }) : route.abort();
  });
  page.on('pageerror', error => errors.push(error.message));
  page.on('response', r => { if (r.status() >= 400) failures.push({ url: r.url().split('?')[0], status: r.status() }); });
  page.on('requestfailed', r => { if (r.failure()?.errorText !== 'net::ERR_ABORTED') failures.push({ url: r.url().split('?')[0], error: r.failure()?.errorText }); });
  try {
    const response = await page.goto(new URL('apps/' + relative, base).href, { waitUntil: 'domcontentloaded', timeout: 60000 });
    assert(response.ok()); await task(page); await noOverflow(page);
    await page.screenshot({ path: path.join(output, name + '.png'), fullPage: false });
    assert.deepEqual(errors, []); assert.deepEqual(failures, []);
    results.push({ name, ok: true, errors, failures });
  } catch (e) {
    await page.screenshot({ path: path.join(output, name + '-failure.png') }).catch(() => {});
    results.push({ name, ok: false, error: e.stack, errors, failures });
  } finally { await context.close(); }
  console.log(JSON.stringify(results.at(-1)));
}
const terrainReady = p => p.waitForFunction(() => document.querySelector('#worldViewport').dataset.busy === 'false');
const templeReady = async p => {
  await p.waitForFunction(() => window.worldQA?.ready || window.worldQA?.error, null, { timeout: 90000 });
  assert.equal(await p.evaluate(() => window.worldQA.error), null);
};
const palaceReady = p => p.waitForFunction(() => window.palace?.ready, null, { timeout: 180000 });
const palaceSettled = p => p.waitForFunction(() => document.querySelector('#viewport').getAttribute('aria-busy') !== 'true');
try {
  await check('world', 'm157/world.html', async p => {
    await terrainReady(p); await p.selectOption('#res', '128'); await terrainReady(p);
    await p.uncheck('#town'); await terrainReady(p);
    await p.fill('#seed', '285'); await p.locator('#seed').press('Tab'); await terrainReady(p);
    await p.click('#toMap');
    await p.locator('summary').filter({ hasText: '地形笔刷' }).click();
    await p.click('[data-b="raise"]'); await move(p, '#map'); await terrainReady(p);
    const painted = JSON.parse((await save(p, '#recipe', 'world-painted', 'json')).text);
    assert(painted.strokes.length > 0); assert.equal(painted.settings.seed, 285);
    await p.click('#undo'); await terrainReady(p);
    const clean = JSON.parse((await save(p, '#recipe', 'world-clean', 'json')).text);
    assert.equal(clean.strokes.length, painted.strokes.length - 1);
    await p.locator('#recipeInput').setInputFiles({ name: 'scene.json', mimeType: 'application/json', buffer: Buffer.from(JSON.stringify(painted)) });
    await terrainReady(p);
    const restored = JSON.parse((await save(p, '#recipe', 'world-restored', 'json')).text);
    assert.deepEqual(restored.strokes, painted.strokes);
    const height = await save(p, '#heightPng', 'world-height', 'png');
    assert.equal(height.bytes[24], 16); assert.equal(height.bytes[25], 0);
    assert.equal(height.bytes.readUInt32BE(16), 128);
    await p.locator('#mapInput').setInputFiles(height.file); await terrainReady(p);
    assert(JSON.parse((await save(p, '#recipe', 'world-height-import', 'json')).text).heightSource);
    await save(p, '#glb', 'world-model', 'glb'); await terrainReady(p);
    await save(p, '#obj', 'world-model', 'obj'); await terrainReady(p);
    await save(p, '#fbx', 'world-model', 'fbx'); await terrainReady(p);
    await save(p, '#lineSVG', 'world-contours', 'svg'); await save(p, '#png', 'world-view', 'png');
    await p.click('#to3d'); await p.locator('#worldViewport').scrollIntoViewIfNeeded();
  });
  await check('nature', 'm157/nature.html', async p => {
    await p.selectOption('#type', 'bamboo'); await p.fill('#seed', '285'); await p.locator('#seed').press('Tab');
    await expect(p.locator('#specimen-name')).toHaveText('青竹');
    await p.selectOption('#season', '秋'); await p.selectOption('#mode', 'outline'); await p.selectOption('#detail', 'leaf');
    await p.click('[data-camera="side"]');
    await p.selectOption('#format', 'recipe'); const recipe = await save(p, '#export', 'nature-recipe', 'json');
    const state = JSON.parse(recipe.text); assert.equal(state.parameters.type, 'bamboo'); assert.equal(state.parameters.seed, 285);
    await p.click('#reset'); await expect(p.locator('#type')).toHaveValue('yashi');
    await p.locator('#file-recipe').setInputFiles(recipe.file); await expect(p.locator('#type')).toHaveValue('bamboo');
    await p.reload(); await expect(p.locator('#type')).toHaveValue('bamboo');
    for (const kind of ['glb', 'obj', 'svg', 'png', 'sheet']) {
      await p.selectOption('#format', kind); await save(p, '#export', 'nature-' + kind, kind === 'sheet' ? 'png' : kind);
    }
    await p.locator('#file-recipe').setInputFiles({ name: 'invalid.json', mimeType: 'application/json', buffer: Buffer.from('{}') });
    await expect(p.locator('#notice')).toContainText('导入失败'); await expect(p.locator('#type')).toHaveValue('bamboo');
    await p.locator('#nature-stage').scrollIntoViewIfNeeded();
  });
  await check('lines', 'm157/lines.html', async p => {
    await p.click('#addLayer'); await expect(p.locator('.layer-row')).toHaveCount(2);
    await p.click('#copyLayer'); await expect(p.locator('.layer-row')).toHaveCount(3);
    await p.locator('.layer-row').first().getByText('移除', { exact: true }).click();
    await expect(p.locator('.layer-row')).toHaveCount(2);
    await p.selectOption('#paper', 'transparent'); await p.selectOption('#scale', '0.5');
    await p.selectOption('#size', '1200,1200'); await move(p, '#artboard');
    await expect(p.locator('#pointRead')).not.toHaveText('50% / 50%');
    const png = await save(p, '#savePng', 'lines-composite', 'png');
    assert.equal(png.bytes.readUInt32BE(16), 600);
    await save(p, '#saveSvg', 'lines-composite', 'svg');
    const zip = await save(p, '#saveZip', 'lines-layers', 'zip');
    const entries = JSON.parse(execFileSync('python3', ['-c', 'import zipfile,json,sys; z=zipfile.ZipFile(sys.argv[1]); assert z.testzip() is None; print(json.dumps(z.namelist()))', zip.file], { encoding: 'utf8' }));
    assert.equal(entries.length, 4); assert(entries.includes('合成.svg') && entries.includes('合成.png'));
    await p.locator('#file').setInputFiles(png.file); await expect(p.locator('#fileName')).toContainText('lines-composite.png');
    await p.locator('summary').filter({ hasText: '参考底图' }).click();
    await p.click('#clearFile'); await p.locator('#stage').scrollIntoViewIfNeeded();
  });
  await check('scout', 'm157/scout.html', async p => {
    await expect(p.locator('#buildCount')).not.toHaveText('0');
    await p.selectOption('#preset', '39.93980,116.38965'); await expect(p.locator('#mapTitle')).toContainText('北京');
    const before = await p.locator('#buildCount').innerText();
    await p.fill('#query', '91,200'); await p.click('#lookup'); await expect(p.locator('#status')).toContainText('范围');
    assert.equal(await p.locator('#buildCount').innerText(), before);
    const geo = await save(p, '#geo', 'scout-geo', 'json'); assert(JSON.parse(geo.text).features.length > 0);
    await save(p, '#osm', 'scout-osm', 'osm'); await save(p, '#glb', 'scout-model', 'glb');
    await save(p, '#fbx', 'scout-model', 'fbx'); await save(p, '#obj', 'scout-model', 'obj');
    await save(p, '#svg', 'scout-view', 'svg'); await save(p, '#png', 'scout-view', 'png');
    await p.selectOption('#preset', '40.741625,-73.98925'); await expect(p.locator('#mapTitle')).toContainText('纽约');
    await p.locator('#file').setInputFiles(geo.file); await expect(p.locator('#buildCount')).toHaveText(before);
    await p.click('#walk'); await expect(p.locator('#walk')).toHaveAttribute('aria-pressed', 'true'); await hold(p, 'w');
    await p.click('#orbit'); await p.locator('#stage').scrollIntoViewIfNeeded();
  });
  await check('qiniandian', 'm158/index.html', async p => {
    await templeReady(p); const initial = await p.evaluate(() => worldQA.info());
    assert(initial.treeCount > 0 && initial.triangles > 0);
    await p.click('#compare'); await expect(p.locator('#split')).toBeVisible();
    assert(await p.locator('#photo').evaluate(img => img.complete && img.naturalWidth > 100));
    await p.locator('#splitRange').fill('70');
    assert.equal(await p.locator('#split').evaluate(el => el.style.getPropertyValue('--split')), '70%');
    await p.click('#orbit'); await move(p, '#world');
    assert.notDeepEqual((await p.evaluate(() => worldQA.info())).position, initial.position);
    await p.click('#walk'); await walkUntilMoved(p, () => worldQA.info().position);
    await p.click('#points'); await p.click('[data-point="garden"]'); await expect(p.locator('body')).toHaveAttribute('data-mode', 'walk');
    await p.click('#tour'); await expect.poll(async () => Number(await p.locator('#tourRange').inputValue()), { timeout: 20000 }).toBeGreaterThan(0);
    await p.click('#togglePlay'); await p.locator('#tourRange').fill('750');
    const paused = await p.locator('#tourRange').inputValue(); await p.waitForTimeout(400); assert.equal(await p.locator('#tourRange').inputValue(), paused);
    await p.click('#help'); await expect(p.locator('#helpMenu')).toBeVisible(); await p.keyboard.press('Escape');
    await p.click('#reset'); await expect(p.locator('body')).toHaveAttribute('data-mode', 'reference');
  });
  await check('gugong', 'm159/index.html', async p => {
    await palaceReady(p); assert.deepEqual(await p.evaluate(() => palace.stats), { meshes: 186, triangles: 2691904 });
    await expect(p.locator('#render-status')).toContainText('269.2 万');
    await p.waitForFunction(() => document.querySelector('#loading').hidden);
    await p.screenshot({ path: path.join(output, 'gugong-overview.png') });
    console.log(JSON.stringify({ progress: 'gugong-default-quality-overview' }));
    // The complete 2.7-million-triangle model is expensive in SwiftShader.
    // Use the product's native quality switch for subsequent desktop navigation.
    await p.click('#quality-button'); await expect(p.locator('#quality-button')).toHaveAttribute('aria-pressed', 'false');
    await expect(p.locator('#quality-button')).toContainText('流畅光影');
    for (const [detail, title] of [['tiles', '琉璃瓦'], ['brackets', '斗拱'], ['doors', '门窗'], ['stone', '石材']]) {
      await p.click(`[data-detail="${detail}"]`); await palaceSettled(p);
      await expect(p.locator('.scene-kicker')).toContainText(title);
      assert.equal(await p.evaluate(() => palace.selected), 'taihedian');
      await expect.poll(() => p.locator('.landmark-label').evaluateAll(els => els.every(el => el.hidden))).toBe(true);
      await p.screenshot({ path: path.join(output, `gugong-${detail}.png`) });
      console.log(JSON.stringify({ progress: `gugong-${detail}` }));
    }
    const detailPosition = await p.evaluate(() => palace.camera.position.toArray());
    await p.click('[data-view="walk"]');
    assert.deepEqual(await p.evaluate(() => palace.camera.position.toArray()), detailPosition);
    await walkUntilMoved(p, () => palace.camera.position.toArray(), 90000); await p.keyboard.press('Escape'); await palaceSettled(p);
    await p.click('#quality-button'); await expect(p.locator('#quality-button')).toHaveAttribute('aria-pressed', 'true');
    await p.click('#quality-button'); await expect(p.locator('#quality-button')).toHaveAttribute('aria-pressed', 'false');
    await p.locator('#sun-slider').fill('16.5'); await p.locator('#sun-slider').blur(); await expect(p.locator('#sun-time')).toHaveText('16:30');
    console.log(JSON.stringify({ progress: 'gugong-detail-walk-quality-sun' }));
    await p.click('.landmark-button[data-landmark="taihedian"]'); await expect(p.locator('#selection-name')).toHaveText('太和殿');
    await p.click('[data-view="top"]'); await expect(p.locator('[data-view="top"]')).toHaveAttribute('aria-pressed', 'true');
    await p.click('[data-view="walk"]'); await p.waitForTimeout(1600);
    await walkUntilMoved(p, () => palace.camera.position.toArray(), 90000); await p.keyboard.press('Escape');
    await p.click('#labels-button'); await expect(p.locator('#labels-button')).toHaveAttribute('aria-pressed', 'false');
    await p.click('#labels-button'); await p.locator('#sun-slider').fill('18'); await expect(p.locator('#sun-time')).toHaveText('18:00');
    await p.click('#tour-button'); await p.waitForFunction(() => palace.selected === 'wumen');
    await p.waitForFunction(() => palace.selected === 'taihemen', null, { timeout: 90000 });
    await p.click('#tour-button'); await expect(p.locator('#tour-button')).toHaveAttribute('aria-pressed', 'false');
    console.log(JSON.stringify({ progress: 'gugong-landmarks-walk-tour' }));
    await p.click('#about-button'); await expect(p.locator('#info-dialog')).toBeVisible();
    await expect(p.locator('#dialog-content')).toContainText('展示');
    const model = await save(p, '#dialog-content a[download="forbidden-city.glb"]', 'gugong-detail-v2', 'glb');
    assert.equal(model.bytes.length, 44401156);
    assert.equal(crypto.createHash('sha256').update(model.bytes).digest('hex'), '65b95c3cb8229619e8a2488ecd34712422941886bb3c7730ad87fcb68156f8ee');
    const gltf = JSON.parse(model.bytes.toString('utf8', 20, 20 + model.bytes.readUInt32LE(12)));
    assert.equal(gltf.materials.length, 20); assert.equal(gltf.images.length, 60);
    assert.equal(gltf.meshes.flatMap(m => m.primitives).reduce((n, part) => n + gltf.accessors[part.indices].count / 3, 0), 2691904);
    console.log(JSON.stringify({ progress: 'gugong-actual-glb-verified' }));
    await p.click('#dialog-close');
    await p.click('#reset-button'); await p.waitForTimeout(1600); await save(p, '#capture-button', 'gugong-capture', 'png');
  });
  await check('spatial-mobile', 'm157/index.html', async p => {
    for (const name of ['world', 'nature', 'lines', 'scout']) {
      await p.goto(new URL('apps/m157/' + name + '.html', base).href); await p.waitForTimeout(800);
      if (name === 'world') await terrainReady(p);
      await noOverflow(p); await p.screenshot({ path: path.join(output, name + '-mobile.png') });
      await p.locator('.kit-menu summary').click(); await expect(p.locator('.kit-links')).toBeVisible();
      await p.locator('.kit-links a').filter({ hasText: '效果线绘制仪' }).click(); await expect(p).toHaveTitle(/效果线/);
    }
  }, true);
  await check('qiniandian-mobile', 'm158/index.html', async p => {
    await templeReady(p); await p.click('#walk'); await expect(p.locator('#touchPad')).toBeVisible();
    const start = await p.evaluate(() => worldQA.info().position), b = await p.locator('[data-dir="w"]').boundingBox();
    await p.mouse.move(b.x + b.width / 2, b.y + b.height / 2); await p.mouse.down();
    try { await expect.poll(() => p.evaluate(() => worldQA.info().position), { timeout: 20000 }).not.toEqual(start); }
    finally { await p.mouse.up(); }
    await p.click('#points'); await p.click('[data-point="upper"]'); await p.click('#reset');
  }, true);
  await check('gugong-mobile', 'm159/index.html', async p => {
    await palaceReady(p); await p.click('#sidebar-toggle'); await expect(p.locator('#sidebar-toggle')).toHaveAttribute('aria-expanded', 'true');
    await p.click('.landmark-button[data-landmark="taihedian"]'); await expect(p.locator('#sidebar-toggle')).toHaveAttribute('aria-expanded', 'false');
    console.log(JSON.stringify({ progress: 'gugong-mobile-landmark' }));
    await expect(p.locator('#selection-name')).toHaveText('太和殿'); await p.click('[data-view="walk"]');
    await expect(p.locator('#walk-controls')).toBeVisible();
    const initial = await p.evaluate(() => palace.camera.position.toArray());
    const button = await p.locator('[data-move="forward"]').boundingBox();
    await p.mouse.move(button.x + button.width / 2, button.y + button.height / 2); await p.mouse.down();
    try { await expect.poll(() => p.evaluate(() => palace.camera.position.toArray()), { timeout: 90000 }).not.toEqual(initial); }
    finally { await p.mouse.up(); }
    await p.click('[data-view="overview"]'); await palaceSettled(p);
    console.log(JSON.stringify({ progress: 'gugong-mobile-walk' }));
    await p.click('[data-detail="doors"]'); await palaceSettled(p);
    await expect(p.locator('.scene-kicker')).toContainText('门窗');
    // The saved mobile layout intentionally hides this desktop quality control.
    await expect(p.locator('#quality-button')).toBeHidden();
  }, true);
  await check('nanshu', 'm160/index.html?qa=1', async p => {
    await p.waitForFunction(() => window.houseQA?.v, null, { timeout: 60000 });
    await expect(p.locator('#loading')).toBeHidden();
    await expect(p.locator('#total')).toHaveText('43.1'); await expect(p.locator('.roomRow')).toHaveCount(6);
    await p.click('[data-mode="plan"]'); await expect(p.locator('[data-mode="plan"]')).toHaveAttribute('aria-pressed', 'true');
    await p.click('.roomRow[data-room="living"]'); await expect(p.locator('#detail')).toContainText('客厅');
    await p.click('#enter'); await expect(p.locator('#exitWalk')).toBeVisible();
    await walkUntilMoved(p, () => houseQA.v.cam.position.toArray()); await p.keyboard.press('Escape');
    await p.click('#reset'); await p.click('[data-mode="doll"]'); await p.click('#display');
    await p.locator('#cut').fill('1.51'); assert.equal(await p.evaluate(() => houseQA.s.cut), 1.51);
    await p.uncheck('[data-option="furniture"]'); assert.equal(await p.evaluate(() => houseQA.s.furniture), false);
    await p.check('[data-option="furniture"]'); await p.click('#popX');
    await p.locator('#time').fill('20'); await expect(p.locator('#clock')).toHaveText('20:00');
    await expect(p.locator('#period')).toContainText('夜晚');
    await p.click('[data-mode="exterior"]'); await p.click('#clean'); await expect(p.locator('#restore')).toBeVisible();
    await p.click('#restore'); await p.click('#help'); await p.click('#ref');
    await expect(p.locator('#dialogBody')).toContainText('原始户型图请在原站查看');
    await expect(p.locator('#dialogBody img')).toHaveCount(0);
    await expect(p.locator('#dialogBody a')).toHaveAttribute('href', 'https://nanshu-apartment-431.yunjinzh.chatgpt.site');
    await p.click('#closeDialog'); await p.click('#help');
    const config = await save(p, '#dialogBody a[download][href$="house-config.json"]', 'nanshu-config', 'json');
    assert.equal(JSON.parse(config.text).levels[0].rooms.length, 6);
    const full = await save(p, '#dialogBody a[download][href$=".glb"]', 'nanshu-complete', 'glb');
    const fullMap = JSON.parse(fs.readFileSync(path.join(root, 'web/m160/migration-assets.json')));
    assert.deepEqual(full.bytes, fs.readFileSync(path.join(root, fullMap['assets/models/nanshu-apartment.glb'])));
    await save(p, '#modelExport', 'nanshu-current', 'glb'); await p.click('#closeDialog');
    await p.click('#export'); await p.selectOption('#outSize', '2048'); await p.check('#outUi'); await p.check('#outDims');
    const capture = await save(p, '#savePng', 'nanshu-capture', 'png');
    assert.equal(Math.max(capture.bytes.readUInt32BE(16), capture.bytes.readUInt32BE(20)), 2048);
  });
  await check('nanshu-mobile', 'm160/index.html?qa=1', async p => {
    await p.waitForFunction(() => window.houseQA?.v, null, { timeout: 60000 });
    await expect(p.locator('#loading')).toBeHidden();
    await p.click('#sheet'); await expect(p.locator('#sheet')).toHaveAttribute('aria-expanded', 'true');
    await p.click('.roomRow[data-room="living"]'); await p.click('#enter');
    await expect(p.locator('#sheet')).toHaveAttribute('aria-expanded', 'false'); await expect(p.locator('#joystick')).toBeVisible();
    const start = await p.evaluate(() => houseQA.v.cam.position.toArray()), b = await p.locator('#joystick').boundingBox();
    await p.mouse.move(b.x + b.width / 2, b.y + b.height / 2); await p.mouse.down();
    try {
      await p.mouse.move(b.x + b.width / 2, b.y + b.height * .15, { steps: 4 });
      await expect.poll(() => p.evaluate(() => houseQA.v.cam.position.toArray()), { timeout: 20000 }).not.toEqual(start);
    } finally { await p.mouse.up(); }
    await p.click('#exitWalk'); await p.click('[data-mode="plan"]');
    await expect(p.locator('[data-mode="plan"]')).toHaveAttribute('aria-pressed', 'true');
  }, true);
  await check('offline-packages', 'm157/index.html', async p => {
    const htmlFiles = new Map();
    for (const name of ['world', 'nature', 'lines', 'scout']) {
      await p.goto(new URL('apps/m157/' + name + '.html', base).href);
      if (name === 'world') await terrainReady(p);
      const zip = await save(p, '.kit-download', name + '-offline', 'zip');
      const html = execFileSync('python3', ['-c',
        'import zipfile,sys; z=zipfile.ZipFile(sys.argv[1]); assert z.testzip() is None; assert z.namelist()==[sys.argv[2]]; sys.stdout.buffer.write(z.read(sys.argv[2]))',
        zip.file, name + '.html'], { maxBuffer: 3000000 });
      assert.deepEqual(html, fs.readFileSync(path.join(root, 'sources/m157/dist', name + '.html')));
      assert(!html.includes(Buffer.from('migration-config.js')));
      htmlFiles.set('/' + name + '.html', html);
    }
    // Serve the actual downloaded archive contents in a fresh browser context.
    // This checks self-contained execution, not a particular browser's file:// policy.
    const server = createServer((request, response) => {
      if (request.url === '/favicon.ico') { response.writeHead(204).end(); return; }
      const content = htmlFiles.get(request.url);
      response.writeHead(content ? 200 : 404, { 'Content-Type': 'text/html; charset=utf-8' });
      response.end(content || 'Not found');
    });
    await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
    const offline = await browser.newContext({ viewport: { width: 1280, height: 900 }, serviceWorkers: 'block' });
    const standalone = await offline.newPage(), requests = [], errors = [];
    standalone.on('request', r => requests.push(r.url())); standalone.on('pageerror', e => errors.push(e.message));
    try {
      for (const name of ['world', 'nature', 'lines', 'scout']) {
        const url = `http://127.0.0.1:${server.address().port}/${name}.html`;
        requests.length = 0;
        await standalone.goto(url); await standalone.waitForTimeout(500);
        if (name === 'world') await terrainReady(standalone);
        if (name === 'nature') { await standalone.selectOption('#type', 'bamboo'); await expect(standalone.locator('#specimen-name')).toHaveText('青竹'); }
        if (name === 'lines') { await standalone.click('#addLayer'); await expect(standalone.locator('.layer-row')).toHaveCount(2); }
        if (name === 'scout') { await standalone.selectOption('#preset', '39.93980,116.38965'); await expect(standalone.locator('#mapTitle')).toContainText('北京'); }
        assert(requests.every(r => r === url), 'Standalone file requested additional resources: ' + requests.join(', '));
      }
      assert.deepEqual(errors, []);
    } finally { await offline.close(); await new Promise(resolve => server.close(resolve)); }
  });
} finally {
  await browser.close();
  const report = { base, localAssetSubstitution: local, output, ok: results.length > 0 && results.every(r => r.ok), results, downloads };
  fs.writeFileSync(path.join(output, 'results.json'), JSON.stringify(report, null, 2) + '\n');
  console.log(JSON.stringify({ ok: report.ok, output, checks: results.length, downloads: downloads.length }));
  if (!report.ok) process.exitCode = 1;
}
