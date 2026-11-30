// 第七章批次1：趙雲、荊州大地圖、襄陽／當陽／江陵、主線流程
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
    const D = DATA, B = D.battle, S = D.dialogue, o = {};
    const solid = {}; D.solidTiles.forEach(t => { solid[t] = 1; });
    const walk = (m, x, y) => { const ch = (m.tiles[y] || '')[x]; return ch !== undefined && !solid[D.legend[ch]]; };
    const SOL = { chest: 1, torch: 1, bones: 1, statue: 1, tablet: 1, urn: 1, spring: 1, lever: 1, gate: 1, save: 1 };
    const reach = (m, from) => {
      const bl = {}; (m.objects || []).forEach(x => { if (SOL[x.type]) bl[x.x + ',' + x.y] = 1; });
      const seen = {}; seen[from.x + ',' + from.y] = 1; const q = [[from.x, from.y]];
      while (q.length) { const c = q.shift(); [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(d => { const nx = c[0] + d[0], ny = c[1] + d[1], k = nx + ',' + ny; if (!seen[k] && walk(m, nx, ny) && !bl[k]) { seen[k] = 1; q.push([nx, ny]); } }); }
      return seen;
    };
    const near = (s, x, y) => s[x + ',' + y] || [[1, 0], [-1, 0], [0, 1], [0, -1]].some(d => s[(x + d[0]) + ',' + (y + d[1])]);
    o.maps = ['world7', 'xiangyang7', 'dangyang', 'jiangling'].every(k => !!D.maps[k]);
    // 世界6 → 世界7 的關門
    const w6 = D.maps.world6, gate = w6.warps.find(w => w.to === 'world7');
    o.gate = !!gate && gate.need === 'ch7_council' && !!S[gate.deny];
    const s6 = reach(w6, w6.start); o.gateReach = !!gate && near(s6, gate.x, gate.y);
    const w7 = D.maps.world7, s7 = reach(w7, { x: 3, y: 24 });
    o.w7Towns = w7.warps.filter(w => w.to !== 'world6').map(w => [w.to, near(s7, w.x, w.y)]);
    o.w7Back = w7.warps.some(w => w.to === 'world6') && near(s7, 2, 24);
    // 城鎮：所有門與 NPC 走得到
    o.towns = ['xiangyang7', 'dangyang', 'jiangling'].map(t => { const m = D.maps[t], s = reach(m, m.start); return [t, m.warps.every(w => near(s, w.x, w.y)), (m.npcs || []).every(n => near(s, n.x, n.y)), m.warps.length]; });
    o.houses = Object.keys(D.maps).filter(k => /^(xiangyang7|dangyang|jiangling)_/.test(k)).map(k => { const m = D.maps[k], s = reach(m, m.start); return m.warps.every(w => near(s, w.x, w.y)) && (m.npcs || []).every(n => near(s, n.x, n.y)) && (m.objects || []).filter(x => x.type === 'chest').every(c => near(s, c.x, c.y)); });
    // 所有 NPC 對話與 alts 存在
    const dl = []; ['fancheng', 'xiangyang7', 'dangyang', 'jiangling'].forEach(t => D.maps[t].npcs.forEach(n => { if (!S[n.dialogue]) dl.push(n.id); (n.alts || []).forEach(a => { if (!S[a.dialogue]) dl.push(n.id + ':' + a.flag); }); }));
    o.dlg = dl;
    // 趙雲
    const z = D.characters.zhaoyun; o.zy = !!z && z.weapon === '槍' && z.sprite === 78 && z.portrait === 195 && D.fixedStats.zhaoyun[0] === 244 && z.atk === 244;
    o.zySkills = B.charSkills.zhaoyun.map(x => Array.isArray(x) ? x[1] : x).every(k => B.skills[k]) && B.skills.zy_d.hits === 7;
    Game.fresh(); const m = Game.makeMember('zhaoyun'); o.member = !!m && m.id === 'zhaoyun';
    // 魏延與斧
    const wy = D.characters.weiyan; o.wy = !!wy && wy.weapon === '斧' && wy.sprite === 79 && wy.portrait === 196 && D.fixedStats.weiyan[0] === 228 && wy.atk === 228;
    o.wySkills = B.charSkills.weiyan.map(x => Array.isArray(x) ? x[1] : x).every(k => B.skills[k]);
    o.wyNpc = D.maps.xiangyang7.npcs.some(n => n.id === 'xy7_weiyan' && n.dialogue === 'c7_weiyan_join' && !!S.c7_weiyan_join && S.c7_weiyan_join.some(l => l.act && l.act.recruit === 'weiyan'));
    o.axes = ['hand_axe', 'iron_axe', 'steel_axe', 'fine_axe', 'wide_axe', 'jing_axe', 'weiyan_axe'].every(k => D.equipment[k] && D.equipment[k].wtype === '斧');
    o.axeShop = Object.keys(D.shops).filter(k => D.shopKinds[k] === 'weapon' && D.shops[k].some(i => D.equipment[i] && D.equipment[i].wtype === '斧')).length;
    o.shopItemsOk = Object.keys(D.shops).every(k => D.shops[k].every(i => D.equipment[i] || /^(herb|tonic|revive|smoke)/.test(i)));
    // 蔡瑁一戰
    o.boss = B.groups.c7boss1[0].every(e => B.enemies[e]);
    o.bossCommon = ['caimao', 'wenpin'].every(e => B.enemies[e]);
    // 主線
    o.mq = ['ch7_zy', 'ch7_council', 'ch7_cm_down', 'ch7_xy_done', 'ch7_b1_end'].every(f => D.mainQuest.some(q => q.done === f && D.maps[q.world] && D.townIds.concat(D.worldIds).indexOf(q.to) >= 0));
    // 劇情旗標：新增的 set/act 都能被辨識
    o.backfill = ['xiangyang7', 'dangyang', 'jiangling'].every(k => D.worldBackfill[k] === 'ch7_council');
    return o;
  });
  console.log(JSON.stringify(r));
  check('第七章地圖齊備', r.maps);
  check('世界6東邊關門（需 ch7_council）與提示對話', r.gate && r.gateReach);
  check('世界7入口走得到三座城', r.w7Towns.every(t => t[1]) && r.w7Back, r.w7Towns);
  check('三座城的門與 NPC 走得到', r.towns.every(t => t[1] && t[2]), r.towns);
  check('房屋內部走得通', r.houses.every(Boolean) && r.houses.length >= 10, r.houses.length);
  check('NPC 對話都存在', r.dlg.length === 0, r.dlg);
  check('趙雲：長槍、固定能力、技能齊備', r.zy && r.zySkills && r.member);
  check('魏延：持斧、固定能力、技能、襄陽入隊', r.wy && r.wySkills && r.wyNpc);
  check('斧類裝備齊備且武器店有賣', r.axes && r.axeShop >= 5, r.axeShop);
  check('商店貨品都存在', r.shopItemsOk);
  check('襄陽守將編隊', r.boss && r.bossCommon);
  check('主線任務條目', r.mq);
  check('新城鎮世界地圖回填旗標', r.backfill);
  check('無執行錯誤', errors.length === 0, errors);
  console.log(pass + ' passed, ' + fail + ' failed');
  await br.close();
})();
