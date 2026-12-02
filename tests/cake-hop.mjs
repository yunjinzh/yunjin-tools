import { chromium, expect } from '@playwright/test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const base = process.env.APP_URL || 'http://127.0.0.1:4173/yunjin-tools/';
const local = ['localhost', '127.0.0.1'].includes(new URL(base).hostname);
const output = process.env.OUTPUT_DIR || '/tmp/cake-hop-check';
fs.mkdirSync(output, { recursive: true });
const results = [];
const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM_PATH, headless: true,
  args: ['--disable-dev-shm-usage'],
  ...(process.env.HTTPS_PROXY ? { proxy: { server: process.env.HTTPS_PROXY, bypass: '127.0.0.1,localhost' } } : {})
});

async function open(mobile) {
  const context = await browser.newContext({
    viewport: mobile ? { width: 390, height: 844 } : { width: 1440, height: 960 },
    hasTouch: mobile, isMobile: mobile, serviceWorkers: 'block', reducedMotion: 'reduce'
  });
  const page = await context.newPage(), errors = [], failures = [];
  if (local) await page.route('https://raw.githubusercontent.com/yunjinzh/yunjin-tools/main/assets/**', route => {
    const file = path.join(root, 'assets', path.basename(new URL(route.request().url()).pathname));
    return fs.existsSync(file) ? route.fulfill({ path: file, headers: { 'Access-Control-Allow-Origin': '*' } }) : route.abort();
  });
  page.on('pageerror', e => errors.push(e.message));
  page.on('response', r => { if (r.status() >= 400) failures.push({ url: r.url().split('?')[0], status: r.status() }); });
  page.on('requestfailed', r => {
    const error = r.failure()?.errorText;
    if (error && error !== 'net::ERR_ABORTED') failures.push({ url: r.url().split('?')[0], error });
  });
  const response = await page.goto(new URL('apps/m166/index.html', base).href);
  assert.equal(response.status(), 200);
  await page.waitForFunction(() => background.complete && background.naturalWidth > 0 && play.width > 0);
  assert.equal(await page.locator('.modecard').count(), 3);
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false);
  return { context, page, errors, failures };
}

// Read the visible trajectory's prediction to aim; do not alter game state,
// rewards, saves or clock. Every jump uses real keyboard, mouse or touch input.
async function jump(page, method = 'keyboard') {
  const before = await page.evaluate(() => score);
  await page.waitForFunction(() => state === 'stand' || state === 'ready');
  const aim = await page.evaluate(() => {
    let chosen = null;
    for (let q = .05; q <= 1; q += .001) {
      const prediction = predictedLanding(q);
      if (prediction.hit?.p === prediction.next) {
        const distance = Math.abs(prediction.hit.x - (prediction.next.x - 2));
        if (!chosen || distance < chosen.distance) chosen = { distance, ms: q * PHYS.chargeTime * 1000 };
      }
    }
    return chosen;
  });
  assert.ok(aim, 'A reachable next platform must have a trajectory');
  if (method === 'keyboard') {
    await page.locator('#play').focus();
    await page.keyboard.down('Space');
    await page.waitForTimeout(Math.max(0, aim.ms - 5));
    await page.keyboard.up('Space');
  } else {
    const box = await page.locator('#mainBtn').boundingBox();
    const x = box.x + box.width / 2, y = box.y + box.height / 2;
    if (method === 'touch') {
      const cdp = await page.context().newCDPSession(page);
      await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x, y }] });
      await page.waitForTimeout(Math.max(0, aim.ms - 5));
      await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
      await cdp.detach();
    } else {
      await page.mouse.move(x, y); await page.mouse.down();
      await page.waitForTimeout(Math.max(0, aim.ms - 5)); await page.mouse.up();
    }
  }
  await page.waitForFunction(old => score > old || state === 'failed', before, { timeout: 10000 });
  const after = await page.evaluate(() => ({ score, state, coins: save.coins, shards: save.shards }));
  assert.equal(after.score, before + 1, JSON.stringify(after));
  await expect(page.locator('#score')).toHaveText(String(after.score).padStart(3, '0'));
  return after;
}

async function desktop() {
  const { context, page, errors, failures } = await open(false), checks = [];
  try {
    await page.locator('#helpBtn').click();
    await expect(page.locator('#modalTitle')).toHaveText('跳跃指南');
    await page.getByRole('button', { name: '我知道了', exact: true }).click();
    await page.locator('#soundBtn').click();
    await expect(page.locator('#soundBtn')).toHaveAttribute('aria-label', '开启音效');
    await page.locator('#closetBtn').click();
    await page.getByRole('button', { name: /白衣女孩/ }).click();
    await page.locator('#closeDialog').click();
    await expect(page.locator('#avatarName')).toHaveText('白衣女孩');
    await page.locator('#shopBtn').click();
    await page.getByRole('button', { name: /薄荷汽水/ }).click();
    await expect(page.locator('#modalBody')).toContainText('还差 24 枚金币');
    assert.equal(await page.evaluate(() => save.coins), 0);
    await page.locator('#closeDialog').click();
    checks.push('Help, audio preference, free character choice and insufficient-balance protection');

    await jump(page);
    await page.locator('#pauseBtn').click();
    await expect(page.locator('#modalTitle')).toHaveText('休息一口');
    const paused = await page.evaluate(() => ({ ...runner, score }));
    await page.waitForTimeout(200);
    assert.deepEqual(await page.evaluate(() => ({ ...runner, score })), paused);
    await page.locator('#modalBody').getByRole('button', { name: '继续游戏', exact: true }).click();
    await jump(page, 'mouse');
    await page.locator('[data-mode=level]').click();
    await expect(page.locator('#modalTitle')).toHaveText('切换游戏模式？');
    await page.getByRole('button', { name: '继续本局', exact: true }).click();
    for (let i = 2; i < 50; i++) await jump(page);
    const milestone = await page.evaluate(() => ({ score, runGold, runShard, coins: save.coins, shards: save.shards }));
    assert.equal(milestone.score, 50); assert.equal(milestone.runShard, 3);
    assert.equal(milestone.shards, 3); assert.ok(milestone.runGold >= 50);
    await page.screenshot({ path: path.join(output, 'desktop-milestone.png') });
    checks.push({ free_mode: '50 actual jumps; keyboard/mouse, pause/resume, switch cancellation and milestone rewards', milestone });

    await page.locator('#play').focus(); await page.keyboard.down('Space');
    await page.waitForTimeout(30); await page.keyboard.up('Space');
    await expect(page.locator('#modalTitle')).toHaveText('掉进奶油云了', { timeout: 10000 });
    await expect(page.locator('.bigScore')).toHaveText('050');
    await expect(page.locator('#score')).toHaveText('000');
    assert.equal(await page.evaluate(() => save.best.free), 50);
    assert.equal(await page.evaluate(() => save.shards), 3);
    await page.getByRole('button', { name: '再跳一次', exact: true }).click();
    assert.equal(await page.evaluate(() => state), 'stand');
    await page.locator('[data-mode=level]').click();
    await expect(page.getByRole('button', { name: '第 2 关', exact: true })).toBeDisabled();
    await page.getByRole('button', { name: '挑战第 1 关', exact: true }).click();
    for (let i = 0; i < 8; i++) await jump(page);
    await expect(page.locator('#modalTitle')).toHaveText('第 1 关通关！');
    await expect(page.locator('#modalBody')).toContainText('双倍通关奖励 16 金币');
    assert.equal(await page.evaluate(() => save.maxLevel), 2);
    await page.getByRole('button', { name: '返回起点', exact: true }).click();
    checks.push('Failure preserves rewards/best score; retry; eight-jump stage win, double reward and next-stage unlock');

    await page.locator('#shopBtn').click();
    const coins = await page.evaluate(() => save.coins);
    await page.getByRole('button', { name: /蜜桃奶霜/ }).click();
    assert.equal(await page.evaluate(() => save.coins), coins - 12);
    await page.getByRole('button', { name: '蛋糕外观', exact: true }).click();
    await page.getByRole('button', { name: /月光芋云/ }).click();
    assert.deepEqual(await page.evaluate(() => [save.shards, save.cake]), [0, 'ube']);
    await page.getByRole('button', { name: /星糖莓塔/ }).click();
    await expect(page.locator('#modalBody')).toContainText('还差 6 个蛋糕碎片');
    await page.locator('#closeDialog').click();
    await page.locator('[data-mode=daily]').click();
    await expect(page.locator('#modalTitle')).toHaveText('每日挑战');
    await page.getByRole('button', { name: '开始今日挑战', exact: true }).click();
    const dailyTask = await page.evaluate(() => ({ ...task, date: runDay }));
    let hops = 0;
    while (await page.evaluate(() => state !== 'won')) {
      assert.ok(hops++ < 40, 'Daily task should complete through normal landings');
      await jump(page);
    }
    await expect(page.locator('#modalTitle')).toHaveText('今日挑战完成！');
    await page.getByRole('button', { name: '领取限定动态皮肤', exact: true }).click();
    const completed = await page.evaluate(() => JSON.parse(JSON.stringify(save)));
    assert.ok(completed.earned.includes(dailyTask.date));
    assert.ok(completed.claimed.includes(dailyTask.date));
    assert.equal(completed.look, 'daily' + dailyTask.date.replaceAll('-', ''));
    assert.ok(completed.owned.includes('peach'));
    await page.reload();
    await page.waitForFunction(() => background.complete && background.naturalWidth > 0);
    assert.deepEqual(await page.evaluate(() => JSON.parse(JSON.stringify(save))), completed);
    const stored = await page.evaluate(() => JSON.parse(localStorage.getItem(KEY)));
    assert.deepEqual(stored, completed);
    await page.locator('[data-mode=daily]').click();
    await expect(page.locator('#modalBody')).toContainText('已收藏');
    assert.equal(await page.getByRole('button', { name: '领取限定动态皮肤', exact: true }).count(), 0);
    await page.screenshot({ path: path.join(output, 'daily-claimed.png') });
    checks.push({ purchases_and_daily: 'Coin and shard purchases, equipped appearance, daily reward claim, duplicate-claim prevention and reload persistence', dailyTask, hops });
    assert.deepEqual(errors, []); assert.deepEqual(failures, []);
    results.push({ name: 'desktop', ok: true, checks, errors, failures });
  } finally { await context.close(); }
}

async function mobile() {
  const { context, page, errors, failures } = await open(true);
  try {
    await jump(page, 'touch');
    assert.equal(await page.evaluate(() => score), 1);
    await page.locator('#pauseBtn').tap();
    await expect(page.locator('#modalTitle')).toHaveText('休息一口');
    await page.locator('#modalBody').getByRole('button', { name: '继续游戏', exact: true }).tap();
    await page.locator('#closetBtn').tap();
    await page.getByRole('button', { name: /白衣女孩/ }).tap();
    await page.locator('#closeDialog').tap();
    await expect(page.locator('#avatarName')).toHaveText('白衣女孩');
    await page.locator('#helpBtn').tap();
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false);
    await page.screenshot({ path: path.join(output, 'mobile.png'), fullPage: true });
    assert.deepEqual(errors, []); assert.deepEqual(failures, []);
    results.push({ name: 'mobile', ok: true, checks: ['390px layout, actual touch charge/release and landing, pause/resume, character change and help'], errors, failures });
  } finally { await context.close(); }
}

try { await desktop(); await mobile(); }
catch (e) { results.push({ ok: false, error: e.message, stack: e.stack }); process.exitCode = 1; }
finally {
  await browser.close();
  const report = { base, localAssets: local, stateMutation: false, results };
  fs.writeFileSync(path.join(output, 'results.json'), JSON.stringify(report, null, 2) + '\n');
  console.log(JSON.stringify(report));
}
