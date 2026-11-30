// 第五、六章山口／關口、弓將（夏侯淵、甘寧、黃忠）、持弓連射兩箭、戰鬥訊息與我軍偵察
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
    const D = DATA, B = D.battle, S = D.dialogue, BL = window.BattleLogic, o = {};
    const solid = {}; D.solidTiles.forEach(t => { solid[t] = 1; });
    const walk = (m, x, y) => { const ch = (m.tiles[y] || '')[x]; return ch !== undefined && !solid[D.legend[ch]]; };
    const SOL = { chest: 1, torch: 1, bones: 1, statue: 1, tablet: 1, urn: 1, spring: 1, lever: 1, gate: 1, save: 1 };
    const reach = (m, from, npcBlock) => {
      const bl = {}; (m.objects || []).forEach(x => { if (SOL[x.type]) bl[x.x + ',' + x.y] = 1; }); if (npcBlock) (m.npcs || []).forEach(n => { bl[n.x + ',' + n.y] = 1; });
      const seen = {}; seen[from.x + ',' + from.y] = 1; const q = [[from.x, from.y]];
      while (q.length) { const c = q.shift(); [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(d => { const nx = c[0] + d[0], ny = c[1] + d[1], k = nx + ',' + ny; if (!seen[k] && walk(m, nx, ny) && !bl[k]) { seen[k] = 1; q.push([nx, ny]); } }); }
      return seen;
    };
    const near = (seen, x, y) => seen[x + ',' + y] || [[1, 0], [-1, 0], [0, 1], [0, -1]].some(d => seen[(x + d[0]) + ',' + (y + d[1])]);
    // 地圖與連通
    o.maps = ['shankou5', 'shankou5_2', 'shankou5_3', 'shankou6', 'shankou6_2', 'shankou6_3', 'guan5', 'guan6'].every(k => !!D.maps[k]);
    o.worldPass = [['world5', 'shankou5', 'guan5'], ['world6', 'shankou6', 'guan6']].map(a => { const w = D.maps[a[0]]; return w.shankou.length === 1 && w.guan.length === 1 && w.warps.filter(x => x.to === a[1] || x.to === a[1] + '_3').length === 2 && w.warps.filter(x => x.to === a[2]).length === 2; });
    o.worldSides = [['world5', 'shankou5'], ['world6', 'shankou6'], ['world5', 'guan5'], ['world6', 'guan6']].map(a => { const w = D.maps[a[0]], g = (w.shankou.concat(w.guan)).find(x => x.id === a[1]); const s = reach(w, w.start, false); return near(s, g.x - 2, g.y) && near(s, g.x + 2, g.y); });
    // 山口三層：起點到出入口、頭目與守將旁都走得到（NPC 不擋路）
    o.skFloors = ['shankou5', 'shankou6'].map(k => [k, k + '_2', k + '_3'].every(id => { const m = D.maps[id], s = reach(m, m.start, false); return m.warps.every(w => near(s, w.x, w.y)) && (m.npcs || []).every(n => near(s, n.x, n.y)) && (m.objects || []).filter(x => x.type === 'chest').every(x => near(s, x.x, x.y)); }));
    o.skGens = ['shankou5', 'shankou6'].map(k => [0, 1, 2].every(i => { const gid = 'gen_' + k + (i ? '_' + (i + 1) : ''), m = D.maps[k + (i ? '_' + (i + 1) : '')]; return B.enemies[gid] && B.groups[gid] && m.npcs.some(n => n.id === gid) && S[gid]; }));
    o.skBoss = ['shankou5', 'shankou6'].map(k => !!D.maps[k + '_3'].npcs.concat(D.maps[k + '_2'].npcs).find(n => /boss/.test(n.id)) || !!(S[k + '_boss']));
    o.guan = ['guan5', 'guan6'].map(id => { const m = D.maps[id], s = reach(m, { x: 11, y: 24 }, false); const boss = m.npcs.find(n => /_boss$/.test(n.id)); return !!boss && near(s, boss.x, boss.y) && m.warps.every(w => near(s, w.x, w.y)) && m.objects.filter(x => x.type === 'chest').length === 4 && m.objects.filter(x => x.type === 'chest').every(x => near(s, x.x, x.y)); });
    o.guanNoWalkAround = ['guan5', 'guan6'].map(id => { const m = D.maps[id], boss = m.npcs.find(n => /_boss$/.test(n.id)), s = reach(m, { x: 11, y: 24 }, true); return !near(s, 11, 0) || boss.y === 12 ? !s['11,0'] && !s['12,0'] : false; });
    // 守將與弓將
    o.groups = ['sk5boss', 'guan5boss', 'sk6boss', 'guan6boss'].map(k => B.groups[k][0].length >= 5 && B.groups[k][0].every(e => B.enemies[e]));
    o.bowEnemies = ['xiahouyuan', 'ganning', 'huangzhong'].every(k => B.enemies[k].weapon === '弓' && B.enemies[k + '_r'].rematchOf === k && B.enemies[k].hist && D.drops[k]);
    o.bowEquip = ['hunt_bow', 'long_bow', 'fine_bow', 'xiahou_bow', 'ganning_bow', 'huangzhong_bow'].every(k => D.equipment[k] && D.equipment[k].wtype === '弓');
    o.shopBow = D.shops && JSON.stringify(D.shops).indexOf('long_bow') >= 0;
    o.recruit = ['xiahouyuan', 'ganning', 'huangzhong'].map(id => { const c = D.characters[id]; return !!c && c.weapon === '弓' && c.recruit === true && !!D.fixedStats[id] && D.fixedStats[id].every(v => v <= 255) && (B.charSkills[id] || []).length >= 4; });
    // 持弓連射兩箭
    Game.fresh(); const hx = Game.makeMember('xiahouyuan'); Game.party = [hx, Game.party[0]];
    const run = (grp, who) => { const b = BL.newBattle(Game.party, grp, { rng: () => 0.5 }); const ev = BL.perform(b, b.party[who], { type: 'attack', target: b.enemies[0] }); return ev.filter(e => e.type === 'dmg').length; };
    o.bowHits = run(['bandit'], 0); o.spearHits = run(['bandit'], 1);
    Game.party[1].weapon = '斧'; const b3 = BL.newBattle(Game.party, ['bandit'], { rng: () => 0.5 }); b3.party[1].wtype = '斧'; o.axeHits = BL.perform(b3, b3.party[1], { type: 'attack', target: b3.enemies[0] }).filter(e => e.type === 'dmg').length;
    // 我軍偵察：畫面不出錯
    const cv = document.createElement('canvas'); cv.width = 256; cv.height = 224; const c = cv.getContext('2d');
    Game.fresh(); const m2 = Game.makeMember('guanyu'); Game.party = [Game.party[0], m2];
    const b2 = BL.newBattle(Game.party, ['bandit'], { rng: () => 0.5 });
    try { window.ScoutInfoRenderer(c, { b: b2 }, b2.party[1]); window.ScoutInfoRenderer(c, { b: b2 }, b2.enemies[0]); o.scout = true; } catch (e) { o.scout = String(e); }
    return o;
  });
  console.log(JSON.stringify(r));
  check('山口×2、關口×2 的地圖與大地圖出入口', r.maps && r.worldPass.every(Boolean), r.worldPass);
  check('大地圖上可走到山口／關口兩側', r.worldSides.every(Boolean), r.worldSides);
  check('山口三層都走得通（出入口、守將、寶箱）', r.skFloors.every(Boolean), r.skFloors);
  check('山口三名守將齊備', r.skGens.every(Boolean), r.skGens);
  check('山口頭目對話', r.skBoss.every(Boolean));
  check('關口走得通且有守將與 4 個寶箱', r.guan.every(Boolean), r.guan);
  check('關口守將擋住去路（不能繞過）', r.guanNoWalkAround.every(Boolean), r.guanNoWalkAround);
  check('四組守將編隊（含歷史名將隨行）', r.groups.every(Boolean), r.groups);
  check('三位弓將：持弓、可再戰招收、有歷史能力與掉落', r.bowEnemies);
  check('弓類裝備齊備且商店有賣', r.bowEquip && r.shopBow);
  check('招收後夏侯淵／甘寧／黃忠持弓、六項固定 ≤255、有計謀', r.recruit.every(Boolean), r.recruit);
  check('持斧平常攻擊連劈兩斧', r.axeHits === 2, r.axeHits);
  check('持弓平常攻擊連射兩箭', r.bowHits === 2 && r.spearHits === 1, [r.bowHits, r.spearHits]);
  check('我軍／敵軍偵察畫面可顯示', r.scout === true, r.scout);
  check('無執行期錯誤', errors.length === 0, errors.slice(0, 3));
  console.log('\n' + pass + ' passed, ' + fail + ' failed'); await br.close(); process.exit(fail ? 1 : 0);
})();
