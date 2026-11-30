// 支線任務：進行中時要寫出目標入口與方向（任務選單與大地圖 ◆ 標記）
const { chromium } = require('playwright');
const URL = 'file://' + require('path').resolve(__dirname, '../index.html');
let pass = 0, fail = 0;
const check = (n, ok, x) => { ok ? pass++ : fail++; console.log((ok ? 'PASS ' : 'FAIL ') + n + (x !== undefined ? ' -> ' + JSON.stringify(x) : '')); };
(async () => {
  const br = await chromium.launch(), page = await br.newPage();
  await page.route('https://raw.githubusercontent.com/**', r => r.fulfill({ status: 200, contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: '{"version":"0.0.0"}' }));
  const errors = []; page.on('pageerror', e => errors.push(e.message));
  await page.goto(URL); await page.waitForTimeout(500);
  const r = await page.evaluate(() => {
    const D = DATA, G = Game, bad = [], none = [];
    G.fresh();
    D.sideQuests.forEach(q => {
      G.flags[q.id + '_start'] = true;
      const destId = q.kind === 'fetch' ? q.chest.map : (String(q.target).match(/^gen_(cave|shankou)(\d+)(?:_(\d+))?/) || []).slice(1, 4);
      // 在每張大地圖上各看一次：目標所在的大地圖必須寫出方向
      let found = null;
      D.worldIds.forEach(w => {
        G.mapId = w; G.pos = { x: 30, y: 24 };
        const lines = Scenes.sideQuestGuide(q, 1);
        if (lines.some(l => /^入口：.*往/.test(l))) found = w;
      });
      if (q.kind !== 'bounty' && q.kind !== 'fetch') none.push(q.id);
      if (!found && !(q.kind === 'bounty' && !String(q.target).match(/^gen_(cave|shankou)/))) bad.push(q.id);
    });
    return { bad, n: D.sideQuests.length };
  });
  console.log(JSON.stringify(r));
  check('每個支線在目標所在的大地圖上都有「入口＋方向」', r.bad.length === 0, r.bad);
  check('無執行錯誤', errors.length === 0, errors);
  console.log(pass + ' passed, ' + fail + ' failed');
  await br.close();
})();
