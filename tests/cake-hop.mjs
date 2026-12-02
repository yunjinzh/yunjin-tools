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

async function open(mobile, legacySave = null, options = {}) {
  const context = await browser.newContext({
    viewport: mobile ? { width: 390, height: 844 } : { width: 1440, height: 960 },
    hasTouch: mobile, isMobile: mobile, serviceWorkers: 'block', reducedMotion: 'reduce'
  });
  const page = await context.newPage(), errors = [], failures = [];
  if (legacySave) await context.addInitScript(fixture => {
    // Seed only this isolated test context, before the module storage wrapper.
    // No original user save data is read or copied.
    if (!localStorage.getItem('yunjin:m166:cakeHopSugarIslesV1'))
      localStorage.setItem('yunjin:m166:cakeHopSugarIslesV1', JSON.stringify(fixture));
  }, legacySave);
  if (options.noLocks) await context.addInitScript(() => Object.defineProperty(navigator, 'locks', {value: undefined}));
  if (options.noStorage) await context.addInitScript(() => { Storage.prototype.setItem = function() { throw new DOMException('Storage blocked by test', 'SecurityError'); }; });
  if (local) await context.route('https://raw.githubusercontent.com/yunjinzh/yunjin-tools/main/assets/**', route => {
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

async function settled(page) { await page.waitForFunction(() => !writingSave && pendingWrites.length === 0); }

// Read the visible trajectory's prediction to aim; do not alter game state,
// rewards, saves or clock. Every jump uses real keyboard, mouse or touch input.
async function jump(page, method = 'keyboard', pauseBoost = false) {
  const before = await page.evaluate(() => score);
  await page.waitForFunction(() => state === 'stand' || state === 'ready');
  const aim = await page.evaluate(() => {
    let chosen = null;
    for (let q = .05; q <= 1; q += .001) {
      const prediction = predictedLanding(q);
      if (prediction.hit?.p === prediction.next) {
        const distance = Math.abs(prediction.hit.x - prediction.next.x);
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
  if (pauseBoost) {
    await page.waitForFunction(() => state === 'boost');
    await page.locator('#pauseBtn').click();
    await expect(page.locator('#modalTitle')).toHaveText('游戏已暂停');
    const paused = await page.evaluate(() => ({ ...runner, score, ride: { ...ride } }));
    await page.waitForTimeout(200);
    assert.deepEqual(await page.evaluate(() => ({ ...runner, score, ride: { ...ride } })), paused);
    await page.locator('#modalBody').getByRole('button', { name: '继续游戏', exact: true }).click();
  }
  await page.waitForFunction(old => state === 'failed' || (score > old && ['stand', 'won'].includes(state)), before, { timeout: 15000 });
  const after = await page.evaluate(() => ({ score, state, coins: save.coins, shards: save.shards, pack: { ...pack } }));
  assert.ok(after.score > before && after.score <= before + 6, JSON.stringify(after));
  await expect(page.locator('#score')).toHaveText(String(after.score).padStart(3, '0'));
  return after;
}

async function miss(page) {
  const before = await page.evaluate(() => ({ score, shield: pack.shield }));
  await page.locator('#play').focus(); await page.keyboard.down('Space');
  await page.waitForTimeout(210); await page.keyboard.up('Space');
  if (before.shield) {
    await page.waitForFunction(() => state === 'rescue', null, { timeout: 10000 });
    await page.waitForFunction(() => state === 'stand');
    assert.deepEqual(await page.evaluate(() => ({ score, shield: pack.shield })), { score: before.score, shield: false });
  } else {
    await expect(page.locator('#modalTitle')).toHaveText('掉进奶油云了', { timeout: 10000 });
  }
}

async function desktop() {
  const { context, page, errors, failures } = await open(false), checks = [];
  try {
    await page.locator('#helpBtn').click();
    await expect(page.locator('#modalTitle')).toHaveText('登山指南');
    await page.getByRole('button', { name: '查看四种道具', exact: true }).click();
    await expect(page.locator('#modalTitle')).toHaveText('沿途补给');
    assert.equal(await page.locator('.guideRow').count(), 4);
    await page.locator('#closeDialog').click();
    await expect(page.locator('#modalTitle')).toHaveText('登山指南');
    await page.locator('#closeDialog').click();
    await page.locator('#soundBtn').click();
    await expect(page.locator('#soundBtn')).toHaveAttribute('aria-label', '开启音效');
    await page.locator('#closetBtn').click();
    await page.getByRole('button', { name: /白衣女孩/ }).click();
    await page.locator('#closeDialog').click();
    await expect(page.locator('#avatarName')).toHaveText('白衣女孩');
    await page.locator('#shopBtn').click();
    await page.getByRole('button', { name: /薄荷汽水/ }).click();
    await expect(page.locator('#modalBody')).toContainText('还差 24 金币');
    assert.equal(await page.evaluate(() => save.coins), 0);
    await page.locator('#closeDialog').click();
    checks.push('Climbing help and four supply guides, audio preference, free character choice and insufficient-balance protection');

    await expect(page.locator('#routeName')).toContainText('布丁弹簧');
    await page.locator('#routeBtn').click();
    await expect(page.locator('#routeName')).toContainText('糖心金币 ×3');
    await page.locator('#play').focus(); await page.keyboard.press(await page.evaluate(() => routeOptions().find(p=>!p.alt).x < routeOptions().find(p=>p.alt).x ? 'ArrowLeft' : 'ArrowRight'));
    await expect(page.locator('#routeName')).toContainText('布丁弹簧');
    const spring = await jump(page, 'keyboard', true);
    assert.equal(spring.score, 4); assert.equal(spring.pack.shield, true);
    await miss(page);
    assert.equal(await page.evaluate(() => on.id), 4);
    await jump(page, 'mouse');
    assert.equal(await page.evaluate(() => pack.shield), true);
    const magnet = await jump(page);
    assert.equal(magnet.score, 6); assert.equal(magnet.pack.magnet, 5);
    const fork = await jump(page);
    assert.equal(fork.score, 7); assert.ok(fork.coins - magnet.coins >= 5);
    assert.equal(await page.evaluate(() => platforms.filter(p => p.id === 7).reduce((n,p) => n + p.coins, 0)), 0);
    const rocket = await jump(page);
    assert.equal(rocket.score, 13);
    await expect(page.locator('#zoneName')).toHaveText('薄荷云腰');
    assert.ok(await page.evaluate(() => camera < -400));
    checks.push('Button/keyboard route choice, spring advances three assisted layers, mid-boost pause/resume, shield rescue, five-layer magnet collects both branches, rocket advances five layers and reaches next camp');
    await page.locator('[data-mode=level]').click();
    await expect(page.locator('#modalTitle')).toHaveText('选择关卡');
    await page.getByRole('button', { name: '挑战第 1 关', exact: true }).click();
    await expect(page.locator('#modalTitle')).toHaveText('结束本局并开始第 1 关？');
    await page.getByRole('button', { name: '继续本局', exact: true }).click();
    let inputs = 0;
    while (await page.evaluate(() => score < 50)) {
      assert.ok(inputs++ < 50); await jump(page);
    }
    const milestone = await page.evaluate(() => ({ score, runGold, runShard, coins: save.coins, shards: save.shards }));
    assert.ok(milestone.score >= 50 && milestone.score < 60); assert.equal(milestone.runShard, 3);
    assert.equal(milestone.shards, 3); assert.ok(milestone.runGold >= 50);
    await page.screenshot({ path: path.join(output, 'desktop-milestone.png') });
    checks.push({ free_mode: 'Climb past 50 layers using real input and source power-ups; per-layer milestone rewards and switch cancellation', milestone });

    if (await page.evaluate(() => pack.shield)) await miss(page);
    await miss(page);
    await expect(page.locator('.bigScore')).toHaveText(String(milestone.score).padStart(3, '0'));
    await expect(page.locator('#score')).toHaveText('000');
    assert.equal(await page.evaluate(() => save.best.free), milestone.score);
    assert.equal(await page.evaluate(() => save.shards), 3);
    await page.getByRole('button', { name: '再跳一次', exact: true }).click();
    assert.equal(await page.evaluate(() => state), 'stand');
    await page.locator('[data-mode=level]').click();
    await expect(page.getByRole('button', { name: /^第 2 关，/ })).toBeDisabled();
    await page.getByRole('button', { name: '挑战第 1 关', exact: true }).click();
    let stageInputs = 0;
    while (await page.evaluate(() => state !== 'won')) { assert.ok(stageInputs++ < 10); await jump(page); }
    await expect(page.locator('#modalTitle')).toHaveText('第 1 关通关！');
    await expect(page.locator('#modalBody')).toContainText('双倍通关奖励 16 金币');
    assert.equal(await page.evaluate(() => save.maxLevel), 2);
    assert.equal(await page.evaluate(() => score), 8);
    assert.equal(await page.evaluate(() => ride), null);
    await page.locator('#modalBody').getByRole('button', { name: '返回起点', exact: true }).click();
    checks.push('Failure preserves rewards/best score; retry; stage stops at exactly eight layers despite the rocket pickup, double reward and next-stage unlock');

    await page.locator('#shopBtn').click();
    const coins = await page.evaluate(() => save.coins);
    await page.getByRole('button', { name: /蜜桃奶霜/ }).click();
    await settled(page);
    assert.equal(await page.evaluate(() => save.coins), coins - 12);
    await page.getByRole('button', { name: '蛋糕外观', exact: true }).click();
    await page.getByRole('button', { name: /月光芋云/ }).click();
    await settled(page);
    assert.deepEqual(await page.evaluate(() => [save.shards, save.cake]), [0, 'ube']);
    await page.getByRole('button', { name: /星糖莓塔/ }).click();
    await expect(page.locator('#modalBody')).toContainText('还差 6 碎片');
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
    await settled(page);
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
    const alternate = await page.evaluate(() => {
      const p = routeOptions().find(p => p.alt), r = play.getBoundingClientRect();
      return { x: r.left + (p.x + W / 2) / W * r.width, y: r.top + (p.y + worldY() - 12) / H * r.height };
    });
    await page.touchscreen.tap(alternate.x, alternate.y);
    await expect(page.locator('#routeName')).toContainText('糖心金币 ×3');
    assert.equal(await page.evaluate(() => score), 0);
    await page.locator('#routeBtn').tap();
    await jump(page, 'touch');
    assert.equal(await page.evaluate(() => score), 4);
    await page.locator('#pauseBtn').tap();
    await expect(page.locator('#modalTitle')).toHaveText('游戏已暂停');
    await page.locator('#modalBody').getByRole('button', { name: '继续游戏', exact: true }).tap();
    await page.locator('#closetBtn').tap();
    await page.getByRole('button', { name: /白衣女孩/ }).tap();
    await page.locator('#closeDialog').tap();
    await expect(page.locator('#avatarName')).toHaveText('白衣女孩');
    await page.locator('#helpBtn').tap();
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false);
    await page.screenshot({ path: path.join(output, 'mobile.png'), fullPage: true });
    assert.deepEqual(errors, []); assert.deepEqual(failures, []);
    results.push({ name: 'mobile', ok: true, checks: ['390px layout, touch route selection, actual touch charge/release and spring ascent, pause/resume, character change and help'], errors, failures });
  } finally { await context.close(); }
}

async function compatibility() {
  const fixture = { coins: 29, shards: 2, maxLevel: 3, best: { free: 51, level: 10, daily: 7 },
    owned: ['white', 'mix', 'peach', 'ube', 'lemon', 'daily20261130'], base: 'girl', look: 'peach', cake: 'ube',
    sound: false, earned: ['2026-11-30'], claimed: ['2026-11-30'] };
  const { context, page, errors, failures } = await open(false, fixture);
  try {
    assert.deepEqual(await page.evaluate(() => JSON.parse(JSON.stringify(save))), fixture);
    await expect(page.locator('#coins')).toHaveText('29');
    await expect(page.locator('#shards')).toHaveText('2');
    await expect(page.locator('#record')).toHaveText('最佳 51');
    await page.locator('[data-mode=level]').click();
    await expect(page.getByRole('button', { name: /^第 3 关，/ })).toBeEnabled();
    await expect(page.getByRole('button', { name: /^第 4 关，/ })).toBeDisabled();
    await page.locator('#closeDialog').click();
    await page.locator('#closetBtn').click();
    await page.getByRole('button', { name: '我的皮肤', exact: true }).click();
    await expect(page.getByRole('button', { name: /星糖流光 · 11.30/ })).toBeEnabled();
    await page.locator('#closeDialog').click();
    await page.locator('#soundBtn').click();
    await settled(page);
    await page.reload();
    assert.deepEqual(await page.evaluate(() => JSON.parse(JSON.stringify(save))), { ...fixture, sound: true });
    assert.deepEqual(errors, []); assert.deepEqual(failures, []);
    results.push({ name: 'v1-save-compatibility', ok: true, syntheticFixture: true,
      checks: ['V1 balances, best scores, level unlocks, owned/equipped appearances and prior daily rewards survive V3 load and save'], errors, failures });
  } finally { await context.close(); }
}

async function revisedControls() {
  const { context, page, errors, failures } = await open(false);
  try {
    await page.locator('#mainBtn').click();
    assert.deepEqual(await page.evaluate(() => [state, score]), ['stand', 0]);
    await expect(page.locator('#controlTitle')).toHaveText('按住久一点');
    const timing = await page.evaluate(() => (2 - idealCharge()) * PHYS.chargeTime * 1000);
    await page.locator('#play').focus();
    await page.keyboard.down('Space');
    await page.waitForTimeout(timing - 5);
    await expect(page.locator('#meter')).toHaveAttribute('data-phase', 'safe');
    await expect(page.locator('#meter')).toHaveAttribute('aria-valuetext', /可以松手/);
    await page.keyboard.up('Space');
    await page.waitForFunction(() => state === 'stand' && score === 4);
    await page.keyboard.press('p');
    await expect(page.locator('#modalTitle')).toHaveText('游戏已暂停');
    await page.getByRole('button', { name: '从起点重玩', exact: true }).click();
    await expect(page.locator('#modalTitle')).toHaveText('从本局起点重玩？');
    await page.locator('#closeDialog').click();
    await expect(page.locator('#modalTitle')).toHaveText('游戏已暂停');
    await page.keyboard.press('p');
    assert.equal(await page.evaluate(() => score), 4);
    await page.locator('#helpBtn').click();
    await page.getByRole('button', { name: '查看四种道具', exact: true }).click();
    await page.keyboard.press('Escape');
    await expect(page.locator('#modalTitle')).toHaveText('登山指南');
    await page.keyboard.press('Escape');
    assert.equal(await page.evaluate(() => dialog.open), false);
    await page.locator('#soundBtn').focus();
    const before = await page.evaluate(() => save.sound);
    await page.keyboard.press('Space');
    await settled(page);
    assert.equal(await page.evaluate(() => save.sound), !before);
    assert.equal(await page.evaluate(() => state), 'stand');
    const layouts = [];
    for (const viewport of [{width:320,height:640}, {width:390,height:844}, {width:844,height:390}]) {
      await page.setViewportSize(viewport);
      const dimensions = await page.evaluate(() => {
        const a = document.querySelector('#mainBtn').getBoundingClientRect();
        const b = document.querySelector('#routeBtn').getBoundingClientRect();
        return { overflow: document.documentElement.scrollWidth > innerWidth,
          action: {width:a.width,height:a.height}, route: {width:b.width,height:b.height},
          scene: document.querySelector('#scene').getBoundingClientRect().height };
      });
      assert.equal(dimensions.overflow, false);
      assert.ok(dimensions.action.height >= 44 && dimensions.scene >= 200);
      layouts.push({viewport,...dimensions});
      await page.screenshot({path:path.join(output, `layout-${viewport.width}.png`),fullPage:true});
    }
    await page.locator('#fullBtn').click();
    await page.waitForFunction(() => !!document.fullscreenElement || document.querySelector('.game').classList.contains('mobilefull'));
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false);
    await page.locator('#fullBtn').click();
    await page.waitForFunction(() => !document.fullscreenElement && !document.querySelector('.game').classList.contains('mobilefull'));
    assert.deepEqual(errors, []); assert.deepEqual(failures, []);
    results.push({name:'v3-controls',ok:true,checks:['Short tap cancels jump; charge falls back into safe range with accessible feedback; pause/restart cancellation; nested guide back navigation; focused button keyboard activation; fullscreen round trip'],layouts,errors,failures});
  } finally { await context.close(); }
}

async function multipleTabs(noLocks) {
  const fixture={coins:24,shards:3,maxLevel:2,best:{free:8,level:8,daily:0},owned:['white','mix'],base:'boy',look:'white',cake:'mix',sound:true,earned:['2026-11-30'],claimed:[]};
  const {context,page:a,errors,failures}=await open(false,fixture,{noLocks});
  const b=await context.newPage();
  b.on('pageerror',e=>errors.push(e.message));
  b.on('response',r=>{if(r.status()>=400)failures.push({url:r.url().split('?')[0],status:r.status()});});
  b.on('requestfailed',r=>{if(r.failure()?.errorText!=='net::ERR_ABORTED')failures.push({url:r.url().split('?')[0],error:r.failure()?.errorText});});
  try {
    await b.goto(new URL('apps/m166/index.html',base).href);
    await b.waitForFunction(()=>background.complete&&background.naturalWidth>0);
    assert.equal(await a.evaluate(()=>!!navigator.locks),!noLocks);
    await a.locator('#soundBtn').click();
    await settled(a);
    await expect(b.locator('#soundBtn')).toHaveAttribute('aria-label','开启音效');
    for(const p of [a,b])await p.locator('#shopBtn').click();
    await Promise.all([a.getByRole('button',{name:/蜜桃奶霜/}).click(),b.getByRole('button',{name:/蜜桃奶霜/}).click()]);
    for(const p of [a,b]) {
      await settled(p);
      await expect(p.locator('#coins')).toHaveText('12');
      await p.waitForFunction(()=>save.look==='peach');
      assert.equal(await p.evaluate(()=>save.owned.filter(x=>x==='peach').length),1);
    }
    await b.getByRole('button',{name:/薄荷汽水/}).click();
    await expect(b.locator('#modalBody')).toContainText('还差 12 金币');
    await a.getByRole('button',{name:'蛋糕外观',exact:true}).click();
    await a.getByRole('button',{name:/月光芋云/}).click();
    await settled(a);
    await expect(b.locator('#shards')).toHaveText('0');
    await b.waitForFunction(()=>save.cake==='ube');
    for(const p of [a,b]) {
      await p.locator('#closeDialog').click();
      await p.locator('#closetBtn').click();
      await p.getByRole('button',{name:'我的皮肤',exact:true}).click();
    }
    // Two real click operations race for the same previously earned fixture reward.
    await Promise.all([a.getByRole('button',{name:/2026-11-30 · 领取限定动态皮肤/}).click(),b.getByRole('button',{name:/2026-11-30 · 领取限定动态皮肤/}).click()]);
    for(const p of [a,b]) {
      await settled(p);
      await p.waitForFunction(()=>save.claimed.includes('2026-11-30'));
      assert.equal(await p.evaluate(()=>save.claimed.filter(x=>x==='2026-11-30').length),1);
      assert.equal(await p.evaluate(()=>save.owned.filter(x=>x==='daily20261130').length),1);
    }
    await a.locator('#closeDialog').click();
    await a.locator('#soundBtn').click();
    await settled(a);
    await b.waitForFunction(()=>save.sound);
    const current=await a.evaluate(()=>copySave(save));
    assert.equal(current.coins,12); assert.equal(current.shards,0);
    await b.reload();await b.waitForFunction(()=>background.complete&&background.naturalWidth>0);
    assert.deepEqual(await b.evaluate(()=>copySave(save)),current);
    assert.deepEqual(errors,[]);assert.deepEqual(failures,[]);
    results.push({name:noLocks?'multitab-indexeddb-fallback':'multitab-web-locks',ok:true,syntheticFixture:true,
      checks:['Live preference and wallet events across tabs; simultaneous purchase charges once; insufficient funds rejected; appearance updates; old reward claimed once; preferences preserve wallet and unlocks; reload persistence'],errors,failures});
  }finally{await context.close();}
}

async function blockedStorage(){
  const {context,page,errors,failures}=await open(false,null,{noStorage:true});
  try{
    await page.locator('#soundBtn').click();await settled(page);
    await expect(page.locator('#toast')).toContainText('进度仅在本次打开期间有效');
    const landed=await jump(page);
    await settled(page);
    assert.equal(landed.score,4);assert.ok(landed.coins>0);
    await page.locator('#soundBtn').click();await settled(page);
    assert.equal(await page.evaluate(()=>save.coins),landed.coins);
    await page.reload();await page.waitForFunction(()=>background.complete&&background.naturalWidth>0);
    assert.equal(await page.evaluate(()=>save.coins),0);
    assert.deepEqual(errors,[]);assert.deepEqual(failures,[]);
    results.push({name:'blocked-storage',ok:true,checks:['Storage denial warns once and keeps in-session rewards while allowing play; reload starts with defaults'],errors,failures});
  }finally{await context.close();}
}

const suites={desktop,mobile,compatibility,controls:revisedControls,multitab:()=>multipleTabs(false),fallback:()=>multipleTabs(true),blocked:blockedStorage};
try { for(const name of (process.env.CASES||Object.keys(suites).join(',')).split(',')) await suites[name](); }
catch (e) { results.push({ ok: false, error: e.message, stack: e.stack }); process.exitCode = 1; }
finally {
  await browser.close();
  const report = { base, localAssets: local, gameplayStateMutation: false, compatibilityUsesSyntheticSave: true, results };
  fs.writeFileSync(path.join(output, 'results.json'), JSON.stringify(report, null, 2) + '\n');
  console.log(JSON.stringify(report));
}
