// 第六章後半：博望坡、八門金鎖陣、火燒新野——關口可達、劇情旗標依序可取得、頭目與掉落齊全
const { chromium } = require('playwright');
const URL = 'file://' + require('path').resolve(__dirname, '../index.html');
let pass = 0, fail = 0;
const check = (n, ok, x) => { ok ? pass++ : fail++; console.log((ok ? 'PASS ' : 'FAIL ') + n + (x !== undefined ? ' -> ' + JSON.stringify(x).slice(0, 700) : '')); };
(async () => {
  const br = await chromium.launch(), page = await br.newPage();
  await page.route('https://raw.githubusercontent.com/**', r => r.fulfill({ status: 200, contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: '{"version":"0.0.0"}' }));
  const errors = []; page.on('pageerror', e => errors.push(e.message));
  await page.goto(URL); await page.waitForTimeout(500);
  const r = await page.evaluate(() => {
    const D = DATA, nm = D.maps, B = D.battle, o = {};
    const solid = {}; D.solidTiles.forEach(t => solid[t] = 1);
    const walk = (m, x, y) => { const ch = (m.tiles[y] || '')[x]; return ch !== undefined && !solid[D.legend[ch]]; };
    const reach = (m, sx, sy) => { const seen = new Set([sx + ',' + sy]), q = [[sx, sy]]; while (q.length) { const [x, y] = q.shift(); [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(([a, b]) => { const k = (x + a) + ',' + (y + b); if (!seen.has(k) && walk(m, x + a, y + b)) { seen.add(k); q.push([x + a, y + b]); } }); } return seen; };
    const w6 = nm.world6, r6 = reach(w6, w6.start.x, w6.start.y), F = ['bowangpo', 'bamen', 'xinye_fire'];
    o.gates = F.map(id => { const w = w6.warps.find(x => x.to === id); return !!w && r6.has(w.bx + ',' + w.by) && w.need === 'seen_' + id; });
    o.maps = F.map(id => { const m = nm[id], rr = reach(m, m.start.x, m.start.y), n = m.npcs[0]; return rr.has(n.x + ',' + (n.y + 1)) && rr.has(m.warps[0].x + ',' + (m.warps[0].y - 1)) && !!D.dialogue[n.dialogue]; });
    o.townIds = F.every(id => D.townIds.includes(id) && D.worldTowns[id]);
    o.back = F.map(id => { const w = nm[id].warps[0], g = w6.warps.find(x => x.to === id); return w.to === 'world6' && w.tx === g.x && w.ty === g.y + 1; });
    // 敵人與掉落
    o.enemies = ['xiahoudun', 'yujin', 'lidian'].map(id => { const e = B.enemies[id]; return !!e && e.boss && B.enemies[id + '_r'] && B.rematch[id + '_down'] === id && D.drops[id] && D.equipment[D.drops[id][0]]; }).every(Boolean);
    o.groups = ['c6boss1', 'c6boss2', 'c6boss3'].every(g => B.groups[g][0].every(id => B.enemies[id]));
    o.sprites = ['xiahoudun', 'yujin', 'lidian'].map(id => B.enemies[id].sprite);
    // 旗標流程
    const flags = { ch5_end: true, ch6_zhuge_join: true, ch6_xushu_rec: true }; let changed = true, guard = 0;
    const pick = n => { let d = n.dialogue; (n.alts || []).some(a => { if (flags[a.flag]) { d = a.dialogue; return true; } return false; }); return d; };
    const order = [];
    while (changed && guard++ < 60) {
      changed = false;
      ['fancheng', 'bowangpo', 'bamen', 'xinye_fire'].forEach(id => {
        if (id !== 'fancheng' && !flags['ch6_' + ({ bowangpo: 'bw', bamen: 'bm', xinye_fire: 'xf' }[id]) + '_go']) return;
        nm[id].npcs.forEach(n => {
          if (n.showIf && !flags[n.showIf]) return; if (n.hideIf && flags[n.hideIf]) return;
          (D.dialogue[pick(n)] || []).forEach(l => {
            if (l.set) Object.keys(l.set).forEach(k => { if (!flags[k]) { flags[k] = true; changed = true; order.push(k); } });
            if (l.act && l.act.flag && !flags[l.act.flag]) { flags[l.act.flag] = true; changed = true; order.push(l.act.flag);
              (D.dialogue[l.act.after] || []).forEach(a => { if (a.set) Object.keys(a.set).forEach(k => { if (!flags[k]) { flags[k] = true; order.push(k); } }); }); }
          });
        });
      });
    }
    o.order = order; o.end = !!flags.ch6_end;
    o.quests = D.mainQuest.filter(q => /^(ch6_bw_go|bowang_down|ch6_bm_go|ch6_bm_done|ch6_xf_go|ch6_end)$/.test(q.done)).length === 6;
    o.questTargets = D.mainQuest.slice(-6).every(q => nm[q.to] || D.worldTowns[q.to]);
    // 戰鬥：三個頭目群可以真的開戰
    Game.fresh(); Game.party = ['nyao', 'liubei', 'guanyu', 'zhangfei'].map(Game.makeMember);
    o.fight = ['c6boss1', 'c6boss2', 'c6boss3'].map(g => BattleLogic.newBattle(Game.party, B.groups[g][0], { flags: {}, rng: () => 0.5, boss: true }).enemies.length);
    return o;
  });
  check('三個戰場關口可達', r.gates.every(Boolean), r.gates); check('戰場地圖人物可達、對話存在', r.maps.every(Boolean), r.maps);
  check('戰場登錄為城鎮（世界地圖用）', r.townIds); check('離開戰場回到關口', r.back.every(Boolean), r.back);
  check('夏侯惇、于禁、李典（含殘部、掉落）', r.enemies); check('戰鬥群的敵人都存在', r.groups); check('敵人戰鬥圖 66/67/68', r.sprites.join() === '66,67,68', r.sprites);
  check('旗標順序到 ch6_end', r.end && r.order.join().includes('ch6_bm_go') && r.order.indexOf('bowang_down') < r.order.indexOf('ch6_bm_go'), r.order);
  check('主線任務 6 條', r.quests); check('任務目的地存在', r.questTargets); check('三場戰鬥各 5 敵', r.fight.every(n => n === 5), r.fight);
  check('無錯誤', errors.length === 0, errors);
  console.log(pass + ' passed, ' + fail + ' failed'); await br.close(); process.exit(fail ? 1 : 0);
})();
