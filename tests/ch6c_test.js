// 第六章批次 2（續）：三村、兩洞、四支線、兵書《司馬法》（號令）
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
    const w6 = D.maps.world6;
    o.villages = ['tanxi', 'baihe', 'zhulin'].map(t => !!D.maps[t] && w6.warps.some(w => w.to === t));
    o.townIds = ['tanxi', 'baihe', 'zhulin'].every(t => D.townIds.indexOf(t) >= 0 && D.worldTowns[t].world === 'world6');
    o.houses = ['tanxi', 'baihe', 'zhulin'].map(t => D.maps[t].warps.filter(w => /^(tanxi|baihe|zhulin)_/.test(w.to)).length);
    o.caves = ['cave12', 'cave13'].map(c => [c, c + '_2', c + '_3'].every(m => D.maps[m]) && w6.warps.some(w => w.to === c));
    o.bosses = ['cave12', 'cave13'].map(c => !!D.maps[c + '_3'].npcs.find(n => n.id === c + 'boss'));
    o.gens = ['cave12', 'cave13'].map(c => ['', '_2', '_3'].every(s => { const g = 'gen_' + c + s, m = D.maps[c + (s || '')]; return B.enemies[g] && m.npcs.some(n => n.id === g) && B.groups[g]; }));
    o.quests = D.sideQuests.filter(q => /^q2[1-4]$/.test(q.id)).map(q => q.id + ':' + q.kind);
    o.questNpcs = ['longzhong', 'tanxi', 'shuijing', 'baihe'].map((m, i) => !!D.maps[m].npcs.find(n => n.id === 'q' + (21 + i) + '_giver'));
    o.chests = [['cave12_2', 'q_liangfu'], ['cave13_2', 'q_renwu'], ['cave13', 'q_bell']].map(c => !!D.maps[c[0]].objects.find(x => x.id === c[1]));
    o.book = B.bookSkills.sima === 'sima_ling' && B.skills.sima_ling.kind === 'rally' && D.sideQuests.find(q => q.id === 'q24').book === 'sima';
    o.drops = !!D.drops.zhanghu && !!D.drops.zhangyun && !!D.equipment[D.drops.zhanghu[0]] && !!D.equipment[D.drops.zhangyun[0]];
    o.hist = !!B.enemies.zhanghu.hist && !!B.enemies.zhangyun.hist;
    // 號令：同伴被標記再動一次
    const BL = window.BattleLogic; Game.fresh(); const m1 = Game.makeMember('guanyu'); Game.party = [Game.party[0], m1];
    const b = BL.newBattle(Game.party, ['bandit'], { rng: () => 0.5 }); B.charSkills.nyao = (B.charSkills.nyao || []).concat(['sima_ling']); b.party[0].tp = 99;
    BL.perform(b, b.party[0], { type: 'skill', skill: 'sima_ling', target: b.party[1] });
    o.rally = b.party[1].extraTurn === true;
    return o;
  });
  console.log(JSON.stringify(r));
  check('三座村莊地圖與大地圖入口', r.villages.every(Boolean) && r.townIds, r.villages);
  check('每村三間屋', r.houses.every(n => n >= 3), r.houses);
  check('兩座洞穴三層與入口', r.caves.every(Boolean), r.caves);
  check('洞穴頭目在三層', r.bosses.every(Boolean));
  check('洞穴各層守將', r.gens.every(Boolean), r.gens);
  check('四條支線與委託人、寶箱', r.quests.length === 4 && r.questNpcs.every(Boolean) && r.chests.every(Boolean), r);
  check('兵書《司馬法》：新玩法「號令」', r.book);
  check('號令讓同伴再動一次', r.rally);
  check('頭目掉落、歷史能力', r.drops && r.hist);
  check('no page errors', errors.length === 0, errors);
  console.log(pass + ' passed, ' + fail + ' failed'); await br.close(); process.exit(fail ? 1 : 0);
})();
