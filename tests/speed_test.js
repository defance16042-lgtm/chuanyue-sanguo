// 戰鬥速度 低／中／高：預設中、可循環切換、記在 localStorage；設定頁可調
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
    const o = {}; o.def = Game.battleSpeed; o.names = BATTLE_SPEEDS.map(s => s.name).join('');
    Game.setBattleSpeed(2); o.high = Game.battleSpeed; o.saved = localStorage.getItem('cs_bspeed');
    Game.setBattleSpeed(3); o.wrap = Game.battleSpeed; Game.setBattleSpeed(-1); o.wrap2 = Game.battleSpeed; Game.setBattleSpeed(1);
    Game.fresh(); Game.party.push(Game.makeMember('guanyu'));
    const cv = document.createElement('canvas'); cv.width = 256; cv.height = 224;
    const a = new Scenes.AudioSettings(); try { a.drawUI(cv.getContext('2d')); o.settings = true; } catch (e) { o.settings = String(e); }
    return o;
  });
  console.log(JSON.stringify(r));
  check('預設中、名稱低中高', r.def === 1 && r.names === '低中高');
  check('可切到高並存入 localStorage', r.high === 2 && r.saved === '2');
  check('循環切換', r.wrap === 0 && r.wrap2 === 2);
  check('設定頁可繪製', r.settings === true, r.settings);
  check('無執行期錯誤', errors.length === 0, errors.slice(0, 3));
  console.log('\n' + pass + ' passed, ' + fail + ' failed'); await br.close(); process.exit(fail ? 1 : 0);
})();
