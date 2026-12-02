import { chromium, expect } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import crypto from 'node:crypto';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const base = process.env.APP_URL || 'http://127.0.0.1:4173/yunjin-tools/';
const local = ['localhost', '127.0.0.1'].includes(new URL(base).hostname);
const output = process.env.OUTPUT_DIR || '/tmp/pangu-drill-qa';
fs.mkdirSync(output, { recursive: true });
const results = [];
const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM_PATH || undefined, headless: true,
  args: ['--disable-dev-shm-usage', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'],
  ...(process.env.HTTPS_PROXY ? { proxy: { server: process.env.HTTPS_PROXY, bypass: '127.0.0.1,localhost' } } : {})
});
async function run(kind) {
  const mobile = kind === 'mobile';
  const context = await browser.newContext({ viewport: mobile ? { width: 390, height: 844 } : { width: 1440, height: 960 }, hasTouch: mobile, isMobile: mobile, serviceWorkers: 'block' });
  await context.addInitScript(({ software }) => {
    if (software) {
      const getContext = HTMLCanvasElement.prototype.getContext;
      HTMLCanvasElement.prototype.getContext = function(type, ...args) { return /webgl/i.test(type) ? null : getContext.call(this, type, ...args); };
    }
    // Observe calls to the real viewer; keep its rendering and data unchanged.
    window.qaPangu = { state: null, mode: null };
    let viewer;
    Object.defineProperty(globalThis, 'RigView', { configurable: true, get: () => viewer, set(value) {
      viewer = value;
      const create = viewer.create;
      viewer.create = async (...args) => {
        const engine = await create(...args), setState = engine.setState;
        qaPangu.mode = engine.getMode();
        engine.setState = function(state) { qaPangu.state = JSON.parse(JSON.stringify(state)); return setState.call(this, state); };
        return engine;
      };
    } });
  }, { software: kind === 'software' });
  const page = await context.newPage(); page.setDefaultTimeout(25000);
  const errors = [], failures = [], excludedRequests = [], checks = [];
  if (local) await page.route('https://raw.githubusercontent.com/yunjinzh/yunjin-tools/main/assets/**', route => {
    const asset = path.join(root, 'assets', path.basename(new URL(route.request().url()).pathname));
    return fs.existsSync(asset) ? route.fulfill({ path: asset, headers: { 'Access-Control-Allow-Origin': '*' } }) : route.abort();
  });
  page.on('pageerror', e => errors.push(e.message));
  page.on('response', r => { if (r.status() >= 400) failures.push({ url: r.url(), status: r.status() }); });
  page.on('requestfailed', r => { if (r.failure()?.errorText !== 'net::ERR_ABORTED') failures.push({ url: r.url(), error: r.failure()?.errorText }); });
  page.on('request', r => { if (/\/photos\/ref[123]\.jpg/.test(r.url())) excludedRequests.push(r.url()); });
  const range = async (selector, value) => { await page.locator(selector).fill(String(value)); await page.locator(selector).dispatchEvent('input'); };
  const frame = async () => crypto.createHash('sha256').update(await page.locator('#scene canvas').screenshot()).digest('hex');
  try {
    const response = await page.goto(new URL('apps/m165/index.html', base).href, { waitUntil: 'networkidle', timeout: 60000 });
    expect(response.status()).toBe(200);
    await expect(page.locator('body')).toHaveAttribute('data-ready', 'yes');
    expect(await page.evaluate(() => qaPangu.mode)).toBe(kind === 'software' ? 'software' : 'webgl');
    await expect(page.locator('#load')).toBeHidden();
    const before = await frame();
    if (mobile) {
      const box = await page.locator('#scene canvas').boundingBox();
      const cdp = await context.newCDPSession(page);
      await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: box.x + box.width / 2, y: box.y + box.height / 2 }] });
      await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: box.x + box.width / 2 + 70, y: box.y + box.height / 2 + 25 }] });
      await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); await cdp.detach();
    } else { await page.locator('#scene canvas').focus(); await page.keyboard.press('ArrowRight'); }
    await page.waitForTimeout(350); expect(await frame()).not.toBe(before);
    await page.locator('#angle').selectOption('side'); await page.locator('#zoomIn').click(); await page.locator('#homeView').click();
    checks.push('real model rendering, camera rotation, view selection and zoom');
    await page.screenshot({ path: path.join(output, kind + '-overview.png') });

    await page.locator('[data-mode="structure"]').click(); await page.locator('#search').fill('输出轴');
    await page.locator('#tree [data-part="shaft"]').click();
    await expect(page.locator('#panel h2')).toContainText('输出轴');
    await page.locator('[data-scope="only"]').click();
    expect(await page.evaluate(() => qaPangu.state.visible)).toEqual(['shaft']);
    await page.locator('[data-scope="system"]').click();
    expect(await page.evaluate(() => qaPangu.state.visible)).toContain('gear');
    await range('#exp', 73); await range('#cut', 46); await page.locator('#axis').selectOption('z');
    await expect(page.locator('#expval')).toHaveText('73%'); await expect(page.locator('#cutval')).toHaveText('46%');
    const cut = await page.evaluate(() => qaPangu.state);
    expect(cut.cut).toBe(.46); expect(cut.sectionAxis).toBe('z'); expect(cut.poses.shaft.move.some(x => Math.abs(x) > .1)).toBe(true);
    await page.screenshot({ path: path.join(output, kind + '-section.png') });
    await page.locator('[data-resetpart]').click(); expect(await page.evaluate(() => qaPangu.state.cut)).toBe(0);
    await page.locator('[data-kit="nq"]').click(); await page.locator('#search').fill('内管');
    await page.locator('#tree [data-part="nqinner"]').click(); await expect(page.locator('#panel h2')).toContainText('内管');
    checks.push('part search, assembly/part visibility, explosion, three-axis section controls and NQ kit');

    await page.locator('[data-mode="process"]').click();
    for (const [lesson, part] of ['rod', 'gear', 'nqinner', 'headcase'].entries()) {
      await page.locator('#lesson').selectOption(String(lesson));
      await range('#time', 0); const start = await page.evaluate(part => qaPangu.state.poses[part], part);
      await range('#time', 850); const end = await page.evaluate(part => qaPangu.state.poses[part], part);
      expect(end).not.toEqual(start);
      await expect(page.locator('[data-jump="3"]')).toHaveClass('active');
      if (lesson === 2) {
        expect(await page.evaluate(() => qaPangu.state.visible)).toContain('windownqouter');
        await page.locator('[data-xray]').click(); expect(await page.evaluate(() => qaPangu.state.visible)).toContain('nqouter');
        await page.locator('[data-follow]').click(); await expect(page.locator('[data-follow]')).toContainText('返回取芯全景');
      }
    }
    await range('#time', 0); await page.locator('#speed').selectOption('2'); await page.locator('#play').click();
    await expect.poll(async () => Number(await page.locator('#time').inputValue())).toBeGreaterThan(10);
    await page.locator('#play').click(); const paused = await page.locator('#time').inputValue();
    await page.waitForTimeout(250); expect(await page.locator('#time').inputValue()).toBe(paused);
    checks.push('all four motion lessons change component poses; NQ window/follow, playback speed and pause');

    await page.locator('[data-mode="quiz"]').click();
    for (const [i, answer] of ['tracks', 'carrier', 'bearing', 'nqinner', 'nqspear', 'feedpiston'].entries()) {
      await page.locator(`[data-answer="${answer}"]`).click();
      await expect(page.locator(i === 0 ? '.bad' : '.good')).toBeVisible(); await page.locator('[data-next]').click();
    }
    await expect(page.locator('#panel h2')).toHaveText('本轮 5 / 6');
    expect(await page.evaluate(() => localStorage.getItem('pg-best'))).toBe('5');
    await page.reload({ waitUntil: 'networkidle' }); await expect(page.locator('body')).toHaveAttribute('data-ready', 'yes');
    expect(await page.evaluate(() => localStorage.getItem('pg-best'))).toBe('5');
    checks.push('six-question quiz, incorrect/correct feedback, score and reload persistence');

    await page.locator('#sources').click();
    await expect(page.locator('#dialog .gallery img')).toHaveCount(6);
    for (const image of await page.locator('#dialog .gallery img').all()) { await image.scrollIntoViewIfNeeded(); await expect.poll(() => image.evaluate(i => i.complete && i.naturalWidth > 0)).toBe(true); }
    await page.locator('[data-photo="plates/hero.jpg"]').click();
    await expect.poll(() => page.locator('.large-photo').evaluate(i => i.complete && i.naturalWidth > 0)).toBe(true);
    await page.locator('[data-sources]').click();
    const original = page.getByRole('button', { name: /打开原站实拍资料/ });
    const popupEvent = context.waitForEvent('page'); await original.click(); const popup = await popupEvent;
    await popup.waitForURL('https://pangu-drill-atlas.yunjinzh.chatgpt.site/**', { waitUntil: 'commit', timeout: 30000 }); await popup.close();
    await page.locator('#closeDlg').click(); await page.locator('#guide').click();
    await expect(page.locator('#dialogBody')).toContainText('现场照片请在资料索引中打开原站查看'); await page.locator('#closeDlg').click();
    checks.push('all six rendered plates load, enlargement works and photo link opens original Site');
    if (mobile) expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
    expect(errors).toEqual([]); expect(failures).toEqual([]); expect(excludedRequests).toEqual([]);
    results.push({ kind, ok: true, checks, errors, failures, excludedRequests });
  } catch (error) {
    await page.screenshot({ path: path.join(output, kind + '-failure.png') }).catch(() => {});
    results.push({ kind, ok: false, checks, error: error.stack, errors, failures, excludedRequests });
  } finally { await context.close(); }
  console.log(JSON.stringify(results.at(-1)));
  fs.writeFileSync(path.join(output, 'results.json'), JSON.stringify({ base, localAssets: local, results }, null, 2));
}
try { for (const kind of process.argv.slice(2).length ? process.argv.slice(2) : ['desktop', 'mobile', 'software']) await run(kind); }
finally { await browser.close(); }
if (results.some(r => !r.ok)) process.exitCode = 1;
