// 第八章批次 2：草船借箭、蔣幹、苦肉計、連環計、借東風、赤壁火攻、華容道、東吳諸將登場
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
    const w8 = D.maps.world8, s8 = bfs(w8, w8.start), F = ['caochuan', 'nanping', 'chibi', 'huarong'];
    o.fieldGate = F.every(f => w8.warps.some(w => w.to === f && [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1]].some(d => s8[(w.x + d[0]) + ',' + (w.y + d[1])])));
    o.fieldReach = F.map(f => { const m = D.maps[f], s = bfs(m, m.start); return (m.npcs || []).every(n => s[(n.x) + ',' + (n.y + 1)] || s[(n.x) + ',' + (n.y - 1)] || s[(n.x + 1) + ',' + n.y] || s[(n.x - 1) + ',' + n.y]); });
    const setFlags = {}; Object.keys(D.dialogue).forEach(k => { const t = JSON.stringify(D.dialogue[k]); (t.match(/"set":\{[^}]*\}/g) || []).forEach(x => Object.keys(JSON.parse('{' + x + '}').set).forEach(f => { setFlags[f] = 1; })); });
    (JSON.stringify(D.dialogue).match(/"flag":"ch8_\w+"/g) || []).forEach(x => { setFlags[x.slice(8, -1)] = 1; });
    const noDlg = [], noFlag = [];
    ['chaisang', 'fankou'].concat(F).forEach(t => (D.maps[t].npcs || []).forEach(n => {
      if (!D.dialogue[n.dialogue]) noDlg.push(n.id);
      (n.alts || []).forEach(a => { if (!D.dialogue[a.dialogue]) noDlg.push(n.id + ':' + a.dialogue); });
      [n.showIf, n.hideIf].concat((n.alts || []).map(a => a.flag)).forEach(f => { if (f && !setFlags[f] && !/^ch7_|^seen_|^recruited_|_down$/.test(f)) noFlag.push(n.id + ':' + f); });
    }));
    o.noDlg = noDlg; o.noFlag = noFlag;
    o.groups = ['c8boss1', 'c8boss2', 'c8boss3', 'c8boss4'].every(g => D.battle.groups[g] && D.battle.groups[g][0].every(e => D.battle.enemies[e]));
    o.hist = ['maojie', 'yujin8', 'caizhong8', 'caihe', 'dingfeng', 'xusheng8', 'zhangliao8', 'xuhuang8'].every(k => D.battle.enemies[k].hist && D.battle.enemies[k].boss);
    // 所有 act.battle 都有組別；所有招收的人物都存在
    const txt = JSON.stringify(D.dialogue), btl = [...txt.matchAll(/"battle":"(c8boss\d)"/g)].map(m => m[1]);
    o.battles = [...new Set(btl)].sort().join(',');
    const rec = [...txt.matchAll(/"recruit":"(\w+)"/g)].map(m => m[1]).filter(x => /^(xusheng|huanggai|chengpu|zhoutai|handang|taishici|lingtong|lvmeng|jiangqin|luxun|sunshangxiang)$/.test(x));
    o.recruits = [...new Set(rec)].sort().join(',');
    o.recruitOk = [...new Set(rec)].every(c => D.characters[c] && D.fixedStats[c]);
    o.gear = ['arrow_bundle', 'east_wind_charm', 'fire_ship_oil', 'huarong_sash'].every(g => D.equipment[g]);
    const q = D.mainQuest.filter(x => /^ch8_/.test(x.done)); o.quest = q.length; o.questFlags = q.every(x => setFlags[x.done]);
    o.chain = ['ch8_arrow_ask', 'ch8_arrow_done', 'ch8_jg_done', 'ch8_kr_done', 'ch8_zx_done', 'ch8_lh_done', 'ch8_wind_ask', 'ch8_wind_done', 'ch8_fire_go', 'ch8_fire_down', 'ch8_wulin_go', 'ch8_wulin_down', 'ch8_hr_done', 'ch8_win'].filter(f => !setFlags[f] && !/(wulin_down|fire_down|wind_done|arrow_done)$/.test(f));
    // 周瑜的對話都存在
    const zy = D.maps.chaisang.npcs.find(n => n.id === 'cs_zhouyu'); o.zyAlts = zy.alts.every(a => D.dialogue[a.dialogue]);
    return o;
  });
  console.log(JSON.stringify(r).slice(0, 800));
  check('四個戰場的關門都走得到', r.fieldGate);
  check('戰場裡的 NPC 都走得到', r.fieldReach.every(x => x), r.fieldReach);
  check('NPC 對話都存在', r.noDlg.length === 0, r.noDlg);
  check('NPC 出現條件的旗標都有地方設定', r.noFlag.length === 0, r.noFlag);
  check('四場戰鬥組別與敵人都存在', r.groups);
  check('新頭目都有 hist', r.hist);
  check('四場戰鬥都有劇情觸發', r.battles === 'c8boss1,c8boss2,c8boss3,c8boss4', r.battles);
  check('東吳 11 將都有招收點', r.recruits.split(',').length === 11 && r.recruitOk, r.recruits);
  check('裝備都存在', r.gear);
  check('第八章主線任務旗標都有設定', r.quest >= 17 && r.questFlags, r.quest);
  check('旗標鏈沒有缺口', r.chain.length === 0, r.chain);
  check('周瑜各階段對話都在', r.zyAlts);
  check('沒有 JS 錯誤', errors.length === 0, errors.slice(0, 2));
  console.log(pass + ' passed, ' + fail + ' failed');
  await br.close(); process.exit(fail ? 1 : 0);
})();
