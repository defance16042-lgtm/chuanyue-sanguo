// v0.62.0 固定能力值與傷害公式：呂布武力最高、孔明智力最高、升級不長能力、裝備才加成、歷史同場名將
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
    const D = DATA, B = D.battle, BL = window.BattleLogic, o = {};
    const hist = n => { const k = Object.keys(B.enemies).filter(k => B.enemies[k].name === n && B.enemies[k].hist)[0]; return k && B.enemies[k].hist; };
    o.lubu = hist('呂布').atk;
    const maxAtk = Math.max.apply(null, Object.keys(B.enemies).filter(k => B.enemies[k].hist).map(k => B.enemies[k].hist.atk).concat(Object.keys(D.fixedStats).map(k => D.fixedStats[k][0])));
    o.lubuMax = maxAtk === 255 && o.lubu === 255;
    o.order = hist('呂布').atk > hist('華雄').atk && hist('華雄').atk > hist('徐榮').atk && hist('呂布').atk > hist('徐榮').atk;
    o.battleOrder = ['lubu', 'xurong', 'huaxiong'].map(k => B.enemies[k].atk);
    o.lubuTop = B.enemies.lubu.atk > B.enemies.xurong.atk && B.enemies.lubu.atk > B.enemies.huaxiong.atk;
    o.zf = D.fixedStats.zhangfei[0]; o.gy = D.fixedStats.guanyu[0]; o.zg = D.fixedStats.zhugeliang[1];
    o.zgMax = Object.keys(D.fixedStats).every(k => D.fixedStats[k][1] <= 255) && o.zg === 255;
    o.six = Object.keys(D.fixedStats).every(k => D.fixedStats[k].length === 6 && D.fixedStats[k].every(v => v > 0 && v <= 255)) && Object.keys(D.nyaoStats).every(k => [].concat(D.nyaoStats[k]).every(v => v <= 255));
    o.enemySix = Object.keys(B.enemies).filter(k => B.enemies[k].hist).every(k => { const h = B.enemies[k].hist; return ['atk', 'int', 'lead', 'spd', 'luck', 'grd'].every(x => h[x] > 0 && h[x] <= 255); });
    o.lubuSix = hist('呂布');
    o.allChars = Object.keys(D.characters).every(id => id === 'nyao' || (D.fixedStats[id] && D.fixedStats[id].length === 6));
    Game.fresh(); const xr = Game.makeMember('xurong'); const xa = Game.base(xr, 'atk'); BL.gainExp(xr, BL.expFor(30)); o.xurong = [xa, Game.base(xr, 'atk'), Game.base(xr, 'spd'), Game.base(xr, 'grd')]; o.xurongOk = xa === 192 && Game.base(xr, 'atk') === 192 && xr.level >= 25;
    o.allGens = Object.keys(B.enemies).every(k => !(B.enemies[k].boss || B.enemies[k].eSkills) || B.enemies[k].hist);
    // 貓妖路線
    Game.fresh(); Game.flags.route = 'wit'; let ny = Game.makeMember('nyao'); o.witInt = Game.base(ny, 'int'); o.witAtk = Game.base(ny, 'atk');
    Game.flags.route = 'force'; ny = Game.makeMember('nyao'); o.forceAtk = Game.base(ny, 'atk'); o.forceInt = Game.base(ny, 'int');
    // 升級不長能力，只長兵力
    const m = Game.makeMember('guanyu'); const a0 = m.atk, i0 = m.int, h0 = m.hpMax; BL.gainExp(m, BL.expFor(30));
    o.lv = m.level; o.fixed = m.atk === a0 && m.int === i0 && m.spd === 175; o.hpUp = m.hpMax > h0 * 5;
    // 裝備才加能力
    Game.equipInv = {}; const wid = Object.keys(D.equipment).filter(k => D.equipment[k].mods && D.equipment[k].mods.pow && Game.canEquip(m, k))[0];
    const eff0 = Game.eff(m, 'pow'); Game.equipInv[wid] = 1; Game.equip(m, 'weapon', wid); o.weaponAdds = Game.eff(m, 'pow') > eff0;
    // 傷害：兵力（等級）越高越痛；武器越好越痛；防禦會扣
    const mkb = (id, lv) => { Game.fresh(); const x = Game.makeMember(id); BL.gainExp(x, BL.expFor(lv)); x.hp = x.hpMax; return x; };
    const hit = (x, def) => { Game.party = [x]; const b = BL.newBattle(Game.party, ['bandit'], { rng: () => 0.5 }); const t = b.enemies[0]; t.hp = t.hpMax = 999999; t.def = def; BL.perform(b, b.party[0], { type: 'attack', target: t }); return 999999 - t.hp; };
    const lo = mkb('guanyu', 10), hi = mkb('guanyu', 40);
    o.lvDmg = [hit(lo, 30), hit(hi, 30)]; o.lvMore = o.lvDmg[1] > o.lvDmg[0] * 1.5;
    o.defDmg = [hit(hi, 30), hit(hi, 300)]; o.defLess = o.defDmg[1] < o.defDmg[0];
    const w = mkb('guanyu', 40), base = hit(w, 200); w.equip = { weapon: wid }; Game.equipInv = {}; const withW = hit(w, 200); o.weaponDmg = [base, withW]; o.weaponMore = withW > base;
    // 六項能力都進傷害：速度（先機）、守備（防禦）、統率（全隊加成）、智力抵擋計謀
    const hit2 = (mod) => { const x = mkb('guanyu', 40); Game.party = [x]; const b = BL.newBattle(Game.party, ['bandit'], { rng: () => 0.5 }); const t = b.enemies[0]; t.hp = t.hpMax = 999999; t.def = 100; mod(b, b.party[0], t); BL.perform(b, b.party[0], { type: 'attack', target: t }); return 999999 - t.hp; };
    o.spdD = [hit2((b, a, t) => { t.spd = 0; a.spd = 20; }), hit2((b, a, t) => { t.spd = 20; a.spd = 0; })]; o.spdOk = o.spdD[0] > o.spdD[1];
    o.leadD = [hit2((b) => { b.leadBonus = 0; }), hit2((b) => { b.leadBonus = 0.25; })]; o.leadOk = o.leadD[1] > o.leadD[0];
    o.tIntD = (() => { const run = iv => { const x = mkb('zhugeliang', 40); Game.party = [x]; const b = BL.newBattle(Game.party, ['bandit'], { rng: () => 0.5 }); const t = b.enemies[0]; t.hp = t.hpMax = 999999; t.def = 100; t.int = iv; b.party[0].tp = 99; B.skills.tt_fire = B.skills.tt_fire || { name: '火', tp: 1, kind: 'tact', target: 'one', power: 2 }; B.charSkills.zhugeliang = (B.charSkills.zhugeliang || []).concat(['tt_fire']); BL.perform(b, b.party[0], { type: 'skill', skill: 'tt_fire', target: t }); return 999999 - t.hp; }; return [run(0), run(80)]; })(); o.tIntOk = o.tIntD[0] > o.tIntD[1];
    const eu = BL.newBattle([Game.makeMember('guanyu')], ['lubu'], { rng: () => 0.5 }).enemies[0]; o.enemyUnit = eu.hist && Math.abs(eu.spd - eu.hist.spd / 8) < 0.01 && Math.abs(eu.lead - eu.hist.lead / 2.55) < 0.01 && eu.def >= B.enemies.lubu.def + 7;
    // 計謀：智力高者更痛，武器也算進去
    const tact = (x) => { Game.party = [x]; const b = BL.newBattle(Game.party, ['bandit'], { rng: () => 0.5 }); const t = b.enemies[0]; t.hp = t.hpMax = 999999; t.def = 100; b.party[0].tp = 99; BL.perform(b, b.party[0], { type: 'skill', skill: 'tt_fire', target: t }); return 999999 - t.hp; };
    B.skills.tt_fire = B.skills.tt_fire || { name: '火', tp: 1, kind: 'tact', target: 'one', power: 2 };
    const zg = mkb('zhugeliang', 40), gy = mkb('guanyu', 40); B.charSkills.zhugeliang = (B.charSkills.zhugeliang || []).concat(['tt_fire']); B.charSkills.guanyu = (B.charSkills.guanyu || []).concat(['tt_fire']);
    o.tact = [tact(zg), tact(gy)]; o.tactSmart = o.tact[0] > o.tact[1] * 1.15;
    // 歷史同場：虎牢關、汜水關
    const nm = g => B.groups[g][0].map(i => B.enemies[i].name);
    o.hulao = nm('boss16'); o.sishui = nm('boss15'); o.xinye = nm('c6boss3'); o.bowang = nm('c6boss1');
    // 劇情頭目陪襯能力不亂跑
    o.esc = B.histEscort && B.histEscort.lubu.join() === 'huaxiong' && !B.histEscort.huaxiong;
    return o;
  });
  console.log(JSON.stringify(r));
  check('呂布武力 255 為全軍最高', r.lubuMax);
  check('呂布 > 華雄 > 徐榮', r.order && r.lubuTop, r.battleOrder);
  check('張飛 253、關羽 250、孔明智力 255', r.zf === 253 && r.gy === 250 && r.zgMax);
  check('貓妖智將智力 225武力 205／武將武力 225智力 205', r.witInt === 225 && r.forceAtk === 225 && r.witAtk === 205 && r.forceInt === 205, r);
  check('升級只長兵力，能力值固定', r.fixed && r.hpUp, r.lv);
  check('裝備能加攻擊', r.weaponAdds);
  check('兵力（等級）越高傷害越高', r.lvMore, r.lvDmg);
  check('防禦會扣傷害', r.defLess, r.defDmg);
  check('武器提升傷害', r.weaponMore, r.weaponDmg);
  check('計謀看智力', r.tactSmart, r.tact);
  check('虎牢關有李傕、郭汜', r.hulao.indexOf('李傕') >= 0 && r.hulao.indexOf('郭汜') >= 0 && r.hulao[0] === '呂布', r.hulao);
  check('汜水關有胡軫、趙岑', r.sishui.indexOf('胡軫') >= 0 && r.sishui.indexOf('趙岑') >= 0, r.sishui);
  check('火燒新野是曹仁與李典（夏侯惇不在）', r.xinye.indexOf('曹仁') >= 0 && r.xinye.indexOf('李典') >= 0 && r.xinye.indexOf('夏侯惇') < 0, r.xinye);
  check('博望坡是夏侯惇、于禁、李典', r.bowang.slice(0, 3).join() === '夏侯惇,于禁,李典', r.bowang);
  check('陪襯名單只放歷史同陣營', r.esc);
  check('六項能力皆在 0~255、每位都不偏科到不合理', r.six, r.six);
  check('敵將六項能力皆固定在 255 以內', r.enemySix && r.lubuSix.spd >= 230, r.lubuSix);
  check('速度、統率、守備、智力都會影響傷害，敵將也用六項能力', r.spdOk && r.leadOk && r.tIntOk && r.enemyUnit, [r.spdD, r.leadD, r.tIntD, r.enemyUnit]);
  check('招收的敵將、所有人物能力都固定且合理（徐榮武力 192 不隨等級變）', r.allChars && r.xurongOk, r.xurong);
  check('所有頭目與將領（含無名將領）都有六項能力', r.allGens);
  check('no page errors', errors.length === 0, errors);
  console.log(pass + ' passed, ' + fail + ' failed'); await br.close(); process.exit(fail ? 1 : 0);
})();
