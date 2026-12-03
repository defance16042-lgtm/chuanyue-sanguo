// 第八章批次3：三村、兩洞、廬山山口、夏口水關、四支線、兵書《孫臏兵法》《六韜》、東吳將專屬武器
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
    const w8 = D.maps.world8, s8 = reach(w8, { x: 3, y: 24 });
    const V = ['poyang', 'lushan', 'sanjiang'], C = ['cave16', 'cave17'];
    o.villages = V.map(t => { const m = D.maps[t], s = reach(m, m.start); const wp = w8.warps.find(w => w.to === t); return [t, !!wp && near(s8, wp.x, wp.y), m.warps.every(w => near(s, w.x, w.y)), (m.npcs || []).every(n => near(s, n.x, n.y)), m.warps.filter(w => new RegExp('^' + t + '_').test(w.to)).length]; });
    o.houses = Object.keys(D.maps).filter(k => /^(poyang|lushan|sanjiang)_/.test(k)).map(k => { const m = D.maps[k], s = reach(m, m.start); return m.warps.every(w => near(s, w.x, w.y)) && (m.npcs || []).every(n => near(s, n.x, n.y)) && (m.objects || []).filter(x => x.type === 'chest').every(c => near(s, c.x, c.y)); });
    o.caves = C.map(c => { const fl = [c, c + '_2', c + '_3']; const wp = w8.warps.find(w => w.to === c); return [c, fl.every(m => D.maps[m]), !!wp && near(s8, wp.x, wp.y), fl.every(m => { const mm = D.maps[m], s = reach(mm, mm.start); return (mm.warps || []).every(w => near(s, w.x, w.y)) && (mm.npcs || []).every(n => near(s, n.x, n.y)) && (mm.objects || []).filter(x => x.type === 'chest' && !x.secret).every(c2 => near(s, c2.x, c2.y)); })]; });
    o.bosses = C.map(c => !!D.maps[c + '_3'].npcs.find(n => n.id === c + 'boss'));
    o.gens = [['cave16', ''], ['cave16', '_2'], ['cave16', '_3'], ['cave17', ''], ['cave17', '_2'], ['cave17', '_3'], ['shankou8', ''], ['shankou8', '_2'], ['shankou8', '_3']].map(a => { const g = 'gen_' + a[0] + a[1], m = D.maps[a[0] + a[1]]; return !!B.enemies[g] && !!m && m.npcs.some(n => n.id === g) && !!B.groups[g]; });
    // 山口與關口
    const sk = (w8.shankou || [])[0], gu = (w8.guan || [])[0];
    o.pass = !!sk && sk.id === 'shankou8' && !!gu && gu.id === 'guan8' && ['shankou8', 'shankou8_2', 'shankou8_3', 'guan8'].every(m => D.maps[m]);
    o.passReach = !!sk && w8.warps.filter(w => /^shankou8|^guan8/.test(w.to)).every(w => near(s8, w.x, w.y));
    o.passBoss = !!D.maps.guan8 && D.maps.guan8.npcs.some(n => n.id === 'g8_boss') && ['sk8boss', 'guan8boss'].every(g => B.groups[g][0].every(e => B.enemies[e]));
    // 徐晃、鍾縉持斧
    o.axe = B.enemies.panlin.weapon === '斧' && B.enemies.gen_shankou8.weapon === '斧';
    o.drops = ['youtu', 'sufei', 'panlin', 'zulang'].every(k => D.drops[k] && D.equipment[D.drops[k][0]]);
    // 支線
    const ids = ['q35', 'q36', 'q37', 'q38'], gv = ['poyang', 'lushan', 'sanjiang', 'chaisang'];
    o.quests = D.sideQuests.filter(q => ids.indexOf(q.id) >= 0).map(q => q.id + ':' + q.kind);
    o.questNpcs = gv.map((m, i) => !!D.maps[m].npcs.find(n => n.id === ids[i] + '_giver'));
    o.chests = [['cave16_2', 'q_teaknife'], ['cave17', 'q_sail']].map(c => !!D.maps[c[0]].objects.find(x => x.id === c[1]));
    o.bounty = D.sideQuests.filter(q => q.kind === 'bounty' && ids.indexOf(q.id) >= 0).every(q => !!B.enemies[q.target]);
    o.rewardGear = D.sideQuests.filter(q => ids.indexOf(q.id) >= 0 && q.gear).every(q => q.gear.every(g => D.equipment[g]));
    o.book = B.bookSkills.sunbin === 'sunbin_wei' && B.bookSkills.liutao === 'liutao_long' && B.skills.sunbin_wei.kind === 'debuff' && B.skills.liutao_long.kind === 'heal' && D.sideQuests.find(q => q.id === 'q38').book === 'sunbin' && D.sideQuests.find(q => q.id === 'q37').book === 'liutao';
    // 所有新 NPC 的對話與 alts 存在
    const dl = []; V.concat(['chaisang'], C, ['cave16_2', 'cave16_3', 'cave17_2', 'cave17_3', 'shankou8', 'shankou8_2', 'shankou8_3', 'guan8']).forEach(t => { const m = D.maps[t]; if (!m) { dl.push('nomap:' + t); return; } (m.npcs || []).forEach(n => { if (!S[n.dialogue]) dl.push(t + ':' + n.id); (n.alts || []).forEach(a => { if (!S[a.dialogue]) dl.push(t + ':' + n.id + ':' + a.flag); }); }); });
    o.dlg = dl;
    o.dupIds = D.townIds.filter((k, i) => D.townIds.indexOf(k) !== i && /^(xiakou|chaisang|fankou|poyang|lushan|sanjiang|caochuan|nanping|chibi|huarong)$/.test(k));
    o.wuW = ['zhouyu_sword','lusu_fan','luxun_sword','sunsx_bow','huanggai_blade','zhoutai_blade','jiangqin_blade','xusheng_blade','lingtong_spear','chengpu_spear','lvmeng_lance','taishici_bow','handang_bow'].filter(k => !D.equipment[k]);
    const src = JSON.stringify([D.sideQuests.map(q => q.gear), D.drops, Object.keys(D.maps).map(k => (D.maps[k].objects || []).map(x => x.gear))]); o.wuSrc = ['zhouyu_sword','lusu_fan','luxun_sword','sunsx_bow','huanggai_blade','zhoutai_blade','jiangqin_blade','xusheng_blade','lingtong_spear','chengpu_spear','lvmeng_lance','taishici_bow','handang_bow'].filter(k => src.indexOf(k) < 0);
    return o;
  });
  console.log(JSON.stringify(r));
  check('三座村莊：入口、門、NPC 走得到，每村三間屋', r.villages.every(v => v[1] && v[2] && v[3] && v[4] >= 3), r.villages);
  check('村中屋內走得通', r.houses.length >= 9 && r.houses.every(Boolean), r.houses.length);
  check('兩座洞穴三層、入口與內部走得通', r.caves.every(c => c[1] && c[2] && c[3]), r.caves);
  check('洞穴頭目在第三層', r.bosses.every(Boolean));
  check('洞穴與山口各層守將', r.gens.every(Boolean), r.gens);
  check('廬山山口與夏口水關：地圖、入口、頭目', r.pass && r.passReach && r.passBoss, [r.pass, r.passReach, r.passBoss]);
  check('潘臨與山口守將持斧', r.axe);
  check('頭目掉落', r.drops);
  check('四條支線與委託人、寶箱、獎勵', r.quests.length === 4 && r.questNpcs.every(Boolean) && r.chests.every(Boolean) && r.bounty && r.rewardGear, r);
  check('兵書《孫臏兵法》《六韜》', r.book);
  check('東吳將專屬武器 13 把都有，且都有取得來源', r.wuW.length === 0 && r.wuSrc.length === 0, [r.wuW, r.wuSrc]);
  check('新增 NPC 對話都存在', r.dlg.length === 0, r.dlg);
  check('城鎮／村莊地圖代號沒有重複（後載入的會蓋掉先載入的）', r.dupIds.length === 0, r.dupIds);
  check('no page errors', errors.length === 0, errors);
  console.log(pass + ' passed, ' + fail + ' failed'); await br.close(); process.exit(fail ? 1 : 0);
})();
