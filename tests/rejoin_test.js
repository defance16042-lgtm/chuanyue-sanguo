// 鄴城重逢：劉備、張飛離隊後要能歸隊（recruited_ 旗標早已設過）；舊存檔修復；隊伍滿了送招收館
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
    const o = {}, D = DATA;
    const act = (a) => { const m = Engine.top(); m.runAct(a); while (Engine.top().constructor.name === 'DialogScene') Engine.pop(); };
    Game.fresh(); ['liubei', 'zhangfei', 'guanyu'].forEach(id => { Game.party.push(Game.makeMember(id)); Game.flags['recruited_' + id] = true; });
    Engine.replaceAll(new Scenes.Map('ye', { x: 5, y: 5, dir: 'down' }));
    act({ leave: 'liubei' }); act({ leave: 'zhangfei' });
    o.left = !Game.hasMember('liubei') && !Game.hasMember('zhangfei');
    const L = D.dialogue.ye_yuanshao.filter(l => l.act && l.act.recruit).map(l => l.act);
    o.dlgAgain = L.length === 2 && L.every(a => a.again === true);
    L.forEach(a => act(a));
    o.back = Game.hasMember('liubei') && Game.hasMember('zhangfei') && Game.party.filter(m => m.id === 'liubei').length === 1;
    L.forEach(a => act(a)); o.noDup = Game.party.filter(m => m.id === 'liubei').length === 1 && Game.party.filter(m => m.id === 'zhangfei').length === 1;
    // 隊伍滿 → 招收館
    Game.fresh(); Game.party = ['nyao', 'guanyu', 'xuyou', 'zhanghe', 'dianwei', 'luzhi', 'xushu', 'caocao'].filter(id => D.characters[id]).map(id => Game.makeMember(id)).slice(0, 8);
    while (Game.party.length < 8) Game.party.push(Game.makeMember('zoujing'));
    Game.flags.recruited_liubei = true; Engine.replaceAll(new Scenes.Map('ye', { x: 5, y: 5, dir: 'down' }));
    act({ recruit: 'liubei', again: true });
    o.full = Game.party.length === 8 && Game.roster.some(m => m.id === 'liubei');
    // 舊存檔修復
    Game.fresh(); Game.flags.ye_meet = true; Game.flags.recruited_liubei = true; Game.flags.recruited_zhangfei = true;
    const save = JSON.parse(JSON.stringify({ version: 1, mapId: 'ye', pos: { x: 5, y: 5, dir: 'down' }, flags: Game.flags, party: Game.party, roster: [], equipInv: {}, playtime: 0 }));
    Game.restore(save); o.repair = Game.hasMember('liubei') && Game.hasMember('zhangfei');
    return o;
  });
  console.log(JSON.stringify(r));
  check('離隊成功', r.left); check('重逢對話的歸隊動作帶 again', r.dlgAgain);
  check('重逢後劉備、張飛回到隊伍且不重複', r.back && r.noDup, r);
  check('隊伍滿了送進招收館', r.full); check('舊存檔自動補回劉備、張飛', r.repair);
  check('無執行期錯誤', errors.length === 0, errors.slice(0, 3));
  console.log('\n' + pass + ' passed, ' + fail + ' failed'); await br.close(); process.exit(fail ? 1 : 0);
})();
