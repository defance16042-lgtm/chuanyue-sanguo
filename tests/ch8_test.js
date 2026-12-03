// 第八章批次 1：大地圖 world8、夏口／柴桑／樊口、舌戰群儒、孫權、周瑜與魯肅入隊
const { chromium } = require('playwright');
const URL = 'file://' + require('path').resolve(__dirname, '../index.html');
let pass = 0, fail = 0;
const check = (n, ok, x) => { ok ? pass++ : fail++; console.log((ok ? 'PASS ' : 'FAIL ') + n + (x !== undefined ? ' -> ' + JSON.stringify(x) : '')); };
(async () => {
  const br = await chromium.launch(), page = await br.newPage();
  await page.route('https://raw.githubusercontent.com/**', r => r.fulfill({ status: 200, contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: '{"version":"0.0.0"}' }));
  const errors = []; page.on('pageerror', e => errors.push(e.message));
  await page.goto(URL); await page.waitForTimeout(600);
  const r = await page.evaluate(() => {
    const D = DATA, o = {}, solid = {}; D.solidTiles.forEach(t => { solid[t] = 1; });
    const walk = (m, x, y) => { const ch = (m.tiles[y] || '')[x]; return ch !== undefined && !solid[D.legend[ch]]; };
    const bfs = (m, s) => { const seen = {}; seen[s.x + ',' + s.y] = 1; const q = [[s.x, s.y]]; while (q.length) { const c = q.shift(); [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(d => { const nx = c[0] + d[0], ny = c[1] + d[1], k = nx + ',' + ny; if (!seen[k] && walk(m, nx, ny)) { seen[k] = 1; q.push([nx, ny]); } }); } return seen; };
    const w7 = D.maps.world7, w8 = D.maps.world8, g = w7.warps.find(w => w.to === 'world8');
    o.gate = !!g && g.need === 'ch7_end';
    const s7 = bfs(w7, w7.start);
    o.gateReach = !!g && [[1, 0], [-1, 0], [0, 1], [0, -1]].some(d => s7[(g.x + d[0]) + ',' + (g.y + d[1])]);
    const s8 = bfs(w8, w8.start); const missing = [];
    w8.warps.forEach(w => { if (!([[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1]].some(d => s8[(w.x + d[0]) + ',' + (w.y + d[1])]))) missing.push([w.to, w.x, w.y]); });
    o.w8missing = missing;
    o.back = w8.warps.some(w => w.to === 'world7');
    o.towns = ['xiakou', 'chaisang', 'fankou'].every(t => D.maps[t] && D.maps[t].laidOut && D.worldTowns[t].world === 'world8');
    // 所有 NPC 的對話都存在；出現條件的旗標都有地方設
    const setFlags = {}; Object.keys(D.dialogue).forEach(k => { const t = JSON.stringify(D.dialogue[k]); (t.match(/"set":\{[^}]*\}/g) || []).forEach(x => Object.keys(JSON.parse('{' + x + '}').set).forEach(f => { setFlags[f] = 1; })); });
    (JSON.stringify(D.dialogue).match(/"flag":"ch8_\w+"/g) || []).forEach(x => { setFlags[x.slice(8, -1)] = 1; });
    const noDlg = [], noFlag = [];
    ['xiakou', 'chaisang', 'fankou'].forEach(t => (D.maps[t].npcs || []).forEach(n => {
      if (!D.dialogue[n.dialogue]) noDlg.push(n.id);
      (n.alts || []).forEach(a => { if (!D.dialogue[a.dialogue]) noDlg.push(n.id + ':' + a.dialogue); });
      [n.showIf, n.hideIf].concat((n.alts || []).map(a => a.flag)).forEach(f => { if (f && !setFlags[f] && !/^ch7_|^seen_|^recruited_|_down$/.test(f)) noFlag.push(n.id + ':' + f); });
    }));
    o.noDlg = noDlg; o.noFlag = noFlag;
    const q = D.mainQuest.filter(x => /^ch8_/.test(x.done)); o.quest = q.length; o.questFlags = q.every(x => setFlags[x.done]);
    o.recruit = JSON.stringify(D.dialogue.c8_zy).indexOf('"recruit":"zhouyu"') > 0 && JSON.stringify(D.dialogue.c8_zy).indexOf('"recruit":"lusu"') > 0;
    o.debate = ['ch8_d1', 'ch8_d2', 'ch8_d3'].every(f => setFlags[f]);
    // 每道辯題恰好一個正確選項
    o.choices = ['c8_zz', 'c8_yf', 'c8_bz'].map(k => { const l = D.dialogue[k].find(x => x.choices); return l.choices.filter(c => c.set && /ch8_d\d/.test(Object.keys(c.set)[0])).length; });
    o.chars = ['zhouyu', 'lusu'].every(c => D.characters[c] && D.fixedStats[c]);
    return o;
  });
  console.log(JSON.stringify(r).slice(0, 600));
  check('世界7 有通往世界8 的關門（需 ch7_end）', r.gate);
  check('關門走得到', r.gateReach);
  check('世界8 的城、關門都走得到', r.w8missing.length === 0, r.w8missing);
  check('世界8 有回世界7 的出口', r.back);
  check('夏口、柴桑、樊口都換成新版城面', r.towns);
  check('NPC 對話都存在', r.noDlg.length === 0, r.noDlg);
  check('NPC 出現條件的旗標都有地方設定', r.noFlag.length === 0, r.noFlag);
  check('第八章主線任務旗標都有地方設定', r.quest >= 5 && r.questFlags, r.quest);
  check('舌戰三場、每場恰好一個正確選項', r.debate && r.choices.every(n => n === 1), r.choices);
  check('周瑜、魯肅入隊（資料齊全）', r.recruit && r.chars);
  check('沒有 JS 錯誤', errors.length === 0, errors);
  console.log(`${pass} passed, ${fail} failed`); await br.close(); process.exit(fail ? 1 : 0);
})();
