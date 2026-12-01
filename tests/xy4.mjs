import { chromium, expect } from '@playwright/test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const base = process.env.APP_URL || 'http://127.0.0.1:4173/yunjin-tools/';
const local = ['localhost', '127.0.0.1'].includes(new URL(base).hostname);
const output = process.env.OUTPUT_DIR || '/tmp/xy4-check';
const selected = new Set(process.argv.slice(2));
const outcomes = [];
fs.mkdirSync(output, { recursive: true });

async function run(name, options, check, software = false) {
  if (selected.size && !selected.has(name)) return;
  const browser = await chromium.launch({
    ...(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {}),
    headless: true,
    args: ['--disable-dev-shm-usage', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', ...(software ? ['--disable-webgl'] : [])],
    ...(process.env.HTTPS_PROXY ? { proxy: { server: process.env.HTTPS_PROXY, bypass: '127.0.0.1,localhost' } } : {})
  });
  const context = await browser.newContext({ viewport: { width: 1360, height: 960 }, serviceWorkers: 'block', ...options });
  context.setDefaultTimeout(45000);
  // Only loopback previews substitute unpublished repository assets. Public checks use real HTTPS.
  if (local) await context.route('https://raw.githubusercontent.com/yunjinzh/yunjin-tools/main/assets/**', route => {
    const file = path.join(root, 'assets', path.basename(new URL(route.request().url()).pathname));
    return fs.existsSync(file) ? route.fulfill({ path: file, headers: { 'Access-Control-Allow-Origin': '*' } }) : route.abort();
  });
  const page = await context.newPage();
  const result = { name, ok: false, checks: [], errors: [], failures: [] };
  const requested = new Set();
  page.on('request', r => requested.add(r.url()));
  page.on('pageerror', e => result.errors.push(e.message));
  page.on('response', r => { if (r.status() >= 400) result.failures.push({ url: r.url(), status: r.status() }); });
  page.on('requestfailed', r => { if (r.failure()?.errorText !== 'net::ERR_ABORTED') result.failures.push({ url: r.url(), error: r.failure()?.errorText }); });
  try {
    assert.equal((await page.goto(new URL('apps/m163/index.html', base).href, { waitUntil: 'load', timeout: 60000 })).status(), 200);
    // The viewer renders on demand; cached assets can settle after one or two frames.
    await page.waitForFunction(() => ready && !surfaceLoading && frameNo > 0 && !renderError, null, { timeout: 90000 });
    assert.equal(await page.evaluate(() => !!renderer.software), software);
    assert.ok(await page.evaluate(() => Object.keys(parts).length > 30));
    await expect(page.locator('.moduleRow')).toHaveCount(6);
    await page.screenshot({ path: path.join(output, name + '-initial.png') });
    result.checks.push('Model rendered with six assemblies and more than 30 selectable parts');
    await check(page, result);
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1), false);
    assert.deepEqual(result.errors, []);
    assert.deepEqual(result.failures, []);
    const denied = /\/(?:photo[1-7]\.jpg|survey\.mp4|video-poster\.jpg|env-(?:cabinet|treebelt|weatherwall|floor|lime)\.jpg|dial-[ab]\.jpg|plate\.jpg|shift\.jpg)(?:[?#]|$)/;
    assert.deepEqual([...requested].filter(u => denied.test(u)), []);
    result.checks.push('No uploaded photographs, video or photo-crop requests; no page errors or failed resources');
    result.resources = [...requested];
    result.ok = true;
  } catch (error) {
    result.error = error.stack;
    await page.screenshot({ path: path.join(output, name + '-failure.png') }).catch(() => {});
  } finally {
    outcomes.push(result);
    console.log(JSON.stringify(result));
    await browser.close();
  }
}

async function archive(page, result) {
  await page.locator('#archiveBtn').click();
  await expect(page.locator('#archive')).toBeVisible();
  await expect(page.locator('#archive img, #archive video')).toHaveCount(0);
  await expect(page.locator('#archive')).toContainText('请在原站查看');
  const popupPromise = page.waitForEvent('popup');
  await page.locator('#archive [data-action="openOriginal"]').click();
  const popup = await popupPromise;
  await popup.waitForURL(url => url.hostname === 'xy4-core-drilling-workshop.yunjinzh.chatgpt.site');
  result.originalLink = popup.url();
  await popup.close();
  await page.locator('[data-action="closeArchive"]').click();
  result.checks.push('Photo archive opens the original Site without migration back to Pages');
}

await run('desktop', {}, async (page, result) => {
  await page.locator('[data-mod="motor"]').click();
  await expect(page.locator('#side h2')).toHaveText('动力电机');
  await page.locator('[data-part="motor-rotor"]').click();
  await expect(page.locator('.descBox')).toContainText('转子');
  await page.locator('[data-action="solo"]').click();
  await page.waitForFunction(() => S.solo && Object.values(parts).filter(p => p.visible).length === 1);
  await page.locator('[data-action="solo"]').click();
  await page.locator('[data-action="explode"]').click();
  await page.waitForFunction(() => S.actual > .98);
  await expect(page.locator('#explVal')).toHaveText('100%');
  await page.locator('[data-action="cut"]').click();
  await page.locator('#cutAt').fill('70');
  await expect(page.locator('#cutVal')).toHaveText('70%');
  await page.locator('[data-action="cut"]').click();
  await page.locator('[data-action="labels"]').click();
  await expect(page.locator('[data-action="labels"]')).toHaveAttribute('aria-pressed', 'true');
  await page.locator('[data-action="motion"]').click();
  await page.waitForFunction(() => S.moving && S.phase > .02);
  await page.locator('[data-action="motion"]').click();
  await page.screenshot({ path: path.join(output, 'desktop-exploded.png') });
  result.checks.push('Part selection, single-part isolation, explosion, clipping, labels and motion animation');
  await page.locator('[data-mode="room"]').click();
  await expect(page.locator('.station')).toHaveCount(5);
  await page.locator('[data-station="2"]').click();
  await page.waitForFunction(() => S.nav === 'walk' && stationIndex === 2 && !surfaceLoading);
  const before = await page.evaluate(() => walk.pos.toArray());
  await page.keyboard.down('w');
  await page.waitForFunction(pos => walk.pos.distanceTo(new THREE.Vector3(...pos)) > .05, before);
  await page.keyboard.up('w');
  await page.locator('[data-action="tower"]').click();
  await page.waitForFunction(() => !tower.visible);
  await page.locator('[data-action="tower"]').click();
  await page.screenshot({ path: path.join(output, 'desktop-workshop.png') });
  result.checks.push('Workshop stations, keyboard walking and tower visibility');
  await archive(page, result);
  await page.locator('[data-mode="quiz"]').click();
  await page.locator('#side summary').click();
  await page.locator('[data-answer="drive"]').click();
  await expect(page.locator('.feedback.bad')).toBeVisible();
  for (const answer of ['motor', 'hoist', 'spindle', 'panel', 'motor-rotor', 'hoist-rope']) {
    await page.locator('#side summary').click();
    await page.locator(`[data-answer="${answer}"]`).click();
    await expect(page.locator('.feedback')).toContainText('识别正确');
    await page.locator('[data-action="nextQuiz"]').click();
  }
  await expect(page.locator('.score')).toHaveText('5 / 6');
  await expect(page.locator('#side')).toContainText('本机最佳记录 5 / 6');
  await page.reload({ waitUntil: 'load' });
  await page.waitForFunction(() => ready && !surfaceLoading && frameNo > 0 && !renderError);
  assert.equal(await page.evaluate(() => localStorage.getItem('xy4.best.1')), '5');
  result.checks.push('Incorrect-answer feedback, all six questions, score and persisted best record');
});

await run('mobile', { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true }, async (page, result) => {
  await page.locator('[data-mod="panel"]').click();
  await page.locator('[data-action="explode"]').click();
  await expect(page.locator('#explVal')).toHaveText('100%');
  await page.locator('[data-part="panel-dials"]').click();
  await expect(page.locator('.descBox')).toContainText('双表');
  await page.locator('[data-mode="room"]').click();
  await page.locator('[data-station="0"]').click();
  await expect(page.locator('#walkPad')).toBeVisible();
  const before = await page.evaluate(() => walk.pos.toArray());
  const button = page.locator('#walkPad [data-step="forward"]');
  await button.scrollIntoViewIfNeeded();
  const bounds = await button.boundingBox();
  const touch = await page.context().newCDPSession(page);
  await touch.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: bounds.x + bounds.width / 2, y: bounds.y + bounds.height / 2 }] });
  try { await page.waitForFunction(pos => walk.pos.distanceTo(new THREE.Vector3(...pos)) > .05, before); }
  finally { await touch.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); await touch.detach(); }
  await archive(page, result);
  result.checks.push('390px layout, assembly controls and walking pad');
});

await run('software', { viewport: { width: 1000, height: 760 } }, async (page, result) => {
  await page.locator('[data-mod="hoist"]').click();
  await page.locator('[data-action="explode"]').click();
  await page.waitForFunction(() => S.actual > .98);
  await page.locator('[data-part="hoist-rope"]').click();
  await expect(page.locator('.descBox')).toContainText('钢丝绳');
  await page.locator('[data-mode="room"]').click();
  await page.waitForFunction(() => roomBuilt && !surfaceLoading);
  await page.screenshot({ path: path.join(output, 'software-workshop.png') });
  result.checks.push('WebGL-disabled software renderer supports explosion, part selection and workshop');
}, true);

fs.writeFileSync(path.join(output, 'results.json'), JSON.stringify({ base, localAssets: local, outcomes }, null, 2));
if (outcomes.some(r => !r.ok)) process.exitCode = 1;
