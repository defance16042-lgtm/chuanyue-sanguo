// 遊戲進度：隊伍、劇情旗標、目前位置、遊玩時間，以及存檔用的快照與還原。
(function () {
  const D = window.DATA;
  const Game = {};

  // 防禦由兵力換算，不是獨立能力
  // 基本防禦＝兵力×8%＋守備÷4（裝備與特性另外加）
  // 固定能力值（v0.62）：武將的武力、智力、統率、速度、運氣、守備依歷史固定，升級不再成長
  Game.fixedOf = function (m) {
    const ID = ['atk', 'int', 'lead', 'spd', 'luck', 'grd'];
    if (m.id === 'nyao' && D.nyaoStats) {
      const s = D.nyaoStats, r = (Game.flags && Game.flags.route) || 'none', ai = s[r] || s.none;
      return { atk: ai[0], int: ai[1], lead: s.lead, spd: s.spd, luck: s.luck, grd: s.grd };
    }
    const f = D.fixedStats && D.fixedStats[m.id]; if (!f) return null;
    const o = {}; ID.forEach(function (k, i) { o[k] = f[i]; }); return o;
  };
  Game.base = function (m, key) { const f = Game.fixedOf(m); return f && f[key] != null ? f[key] : (m[key] || 0); };
  // 兵力換算：武力、智力的戰場發揮隨兵力上限（等級）提高，每級只長兵力，所以能力值固定、傷害仍會隨兵力成長
  // 速度、運氣、統率、守備是 255 制：進戰場時換算成戰鬥公式用的小數值（裝備加成同比例放大）
  Game.SC = { spd: 8, luck: 8, lead: 2.55, grd: 25 };
  Game.STAT_K = 196;
  Game.statScale = function (m) { return Math.pow(Math.max(1, m.hpMax || 1), 0.55) / Game.STAT_K; };
  Game.recalc = function (m) {
    const f = Game.fixedOf(m); if (f) Object.keys(f).forEach(function (k) { m[k] = f[k]; });
    m.def = Math.round(m.hpMax * 0.08 + (m.grd || 0) / 25); return m;
  };

  // ---- 專屬武器成長（劉備、關羽、張飛）：經驗存在 flags['wx_<武器id>'] ----
  Game.weaponExp = function (id) { return Number((Game.flags || {})['wx_' + id]) || 0; };
  Game.weaponLevel = function (id) {
    const g = D.weaponGrow; if (!g || !g[id]) return 0;
    const xp = Game.weaponExp(id); let lv = 1;
    while (lv < g.MAXLV && xp >= g.need(lv + 1)) lv++;
    return lv;
  };
  Game.addWeaponExp = function (id, amount) {
    const g = D.weaponGrow; if (!g || !g[id] || !(amount > 0)) return 0;
    const before = Game.weaponLevel(id); Game.flags['wx_' + id] = Game.weaponExp(id) + Math.round(amount);
    return Game.weaponLevel(id) - before > 0 ? Game.weaponLevel(id) : 0;
  };
  // 一件裝備實際的能力（成長武器含等級加成）
  Game.itemMods = function (id) {
    const it = D.equipment[id]; if (!it) return {};
    const mods = Object.assign({}, it.mods || {}), g = D.weaponGrow && D.weaponGrow[id];
    if (g) {
      const lv = Game.weaponLevel(id); mods.pow = (mods.pow || 0) + Math.round(g.pow * (lv - 1));
      const n = Math.floor((lv - 1) / 4); if (n > 0) Object.keys(g.per4).forEach(function (k) { mods[k] = (mods[k] || 0) + g.per4[k] * n; });
    }
    return mods;
  };
  // 裝備＋特性帶來的加成
  Game.bonus = function (m, key) {
    let v = 0;
    const c = D.characters[m.id];
    if (c && c.trait && c.trait.mods && c.trait.mods[key]) v += c.trait.mods[key];
    const eq = m.equip || {};
    Object.keys(eq).forEach(function (slot) {
      const it = eq[slot] && D.equipment[eq[slot]];
      if (it) { const md = Game.itemMods(eq[slot]); if (md[key]) v += md[key]; }
    });
    return v;
  };
  // 實際能力值（基本值＋裝備＋特性）
  // 攻擊力＝武力×2＋裝備攻擊力；防禦力＝防禦（兵力、守備換算）＋裝備
  Game.eff = function (m, key) {
    if (key === 'pow') return Game.eff(m, 'atk') * 2 + Game.bonus(m, 'pow');
    return Game.base(m, key) + Game.bonus(m, key) * (Game.SC[key] || 1);   // 六項能力上限 255，裝備可以突破
  };
  // 大頭像編號（沒有就回傳 -1）
  Game.portraitOf = function (m) { const c = D.characters[m.id]; return c && typeof c.portrait === 'number' ? c.portrait : -1; };
  Game.canEquip = function (m, id) { const it = D.equipment[id]; if (!it || (it.only && it.only !== m.id)) return false;
    const c = D.characters[m.id]; return !(it.wtype && c && c.weapon && it.wtype !== c.weapon); };
  Game.equip = function (m, slot, id) {
    m.equip = m.equip || {};
    const old = m.equip[slot];
    if (old) Game.equipInv[old] = (Game.equipInv[old] || 0) + 1;
    if (id) { Game.equipInv[id]--; m.equip[slot] = id; } else delete m.equip[slot];
  };
  // ---- 戰術點（TP）：基本值 + 固定加成 + 智力加成 + 軍師加成 ----
  // 軍師：隊伍裡指定一個人當軍師，全隊最大 TP 隨軍師的智力增加，軍師本人每回合多回 1 點 TP。
  Game.advisor = null;
  Game.formation = 'none';
  Game.advisorOf = function () { return Game.advisor ? (Game.party || []).filter(function (m) { return m.id === Game.advisor; })[0] || null : null; };
  Game.tpBonusFromAdvisor = function () { const a = Game.advisorOf(); return a ? Math.floor(Game.eff(a, 'int') * Game.statScale(a) * 0.25) : 0; };
  Game.tpMaxOf = function (m) { return (m.tpMax || 0) + 6 + Math.floor(Game.eff(m, 'int') * Game.statScale(m) / 6) + Game.tpBonusFromAdvisor(); };
  Game.fullTp = function (m) { m.tp = Game.tpMaxOf(m); };
  Game.addGear = function (id, n) { Game.equipInv[id] = (Game.equipInv[id] || 0) + (n || 1); };

  Game.makeMember = function (id) {
    const c = D.characters[id];
    return Game.recalc({
      id: id, name: c.name, sprite: c.sprite, allocatable: false, guest: !!c.guest,
      level: 1, exp: 0,
      hpMax: c.hp, hp: c.hp, tpMax: c.tp, tp: c.tp,
      atk: c.atk, int: c.int, def: 0, spd: c.spd, lead: c.lead, luck: c.luck, grd: c.grd,
      equip: {}
    });
  };

  // ---- 招收館：寄放在館裡的角色（不在隊伍裡），隊伍最多 8 人（出戰 5 位）----
  Game.roster = [];
  Game.MAX_PARTY = 8;   // 隊伍最多 8 人；出戰只有前 5 位活著的，其餘在後備
  Game.topLevel = function () { return Math.max.apply(null, (Game.party || []).concat(Game.roster || []).map(function (m) { return m.level || 1; }).concat([1])); };
  Game.hasMember = function (id) { return (Game.party || []).concat(Game.roster || []).some(function (m) { return m.id === id; }); };
  // 招收一位將領：隊伍有空位就直接入隊，否則送進招收館。回傳 'party' 或 'hall'
  Game.addRecruit = function (id) {
    const m = Game.makeMember(id);   // 招收的將領從 1 級開始練
    m.hp = m.hpMax; Game.fullTp(m);
    Game.flags['recruited_' + id] = true;
    if (Game.party.length < Game.MAX_PARTY) { Game.party.push(m); return 'party'; }
    Game.roster.push(m); return 'hall';
  };
  // 隊伍與招收館之間搬人。回傳 null 表示成功，否則是說明文字
  Game.deposit = function (i) {
    const m = Game.party[i];
    if (!m) return '沒有這個人。';
    if (m.guest) return m.name + '是助戰的客將，不能寄放。';
    if (Game.party.length <= 1) return '隊伍裡至少要留一個人。';
    Game.party.splice(i, 1); Game.roster.push(m);
    if (Game.advisor === m.id) Game.advisor = null;
    return null;
  };
  Game.withdraw = function (i) {
    if (Game.party.length >= Game.MAX_PARTY) return '隊伍已滿（最多 8 人），先寄放一位吧。';
    const m = Game.roster.splice(i, 1)[0]; if (m) Game.party.push(m);
    return null;
  };

  // ---- 兵書：每位隊員可以「使用」一本，使用中的兵書計謀才會出現在戰鬥裡 ----
  Game.equipBook = function (m, id) {
    Game.party.concat(Game.roster || []).forEach(function (x) { if (x.book === id) x.book = null; });
    m.book = id;
  };
  Game.autoBook = function (id) {   // 剛讀到兵書：先交給第一位還沒拿兵書的隊員
    const held = Game.party.concat(Game.roster || []).some(function (x) { return x.book === id; });
    if (held) return;
    const m = Game.party.find(function (x) { return !x.book && !x.guest; });
    if (m) m.book = id;
  };
  Game.fixBooks = function () {   // 舊存檔：讀過但沒人拿的兵書，自動分給隊員
    Object.keys((window.DATA.battle.bookSkills) || {}).forEach(function (k) { if (Game.flags['book_' + k]) Game.autoBook(k); });
  };

  Game.fresh = function () {
    const start = D.maps.zhuoxian.start;
    Game.flags = {};
    Game.playtime = 0;
    Game.mapId = 'zhuoxian';
    Game.pos = { x: start.x, y: start.y, dir: start.dir };
    Game.party = [Game.makeMember('nyao')];
    Game.roster = [];
    Game.gold = 50;
    Game.items = { herb: 3, tonic: 0, smoke: 0 };
    Game.equipInv = {};
    Game.advisor = null; Game.formation = 'none';
  };

  Game.snapshot = function () {
    return JSON.parse(JSON.stringify({
      version: 1, layoutV: 2, mapId: Game.mapId, pos: Game.pos, flags: Game.flags,
      party: Game.party, roster: Game.roster, gold: Game.gold, items: Game.items, equipInv: Game.equipInv, advisor: Game.advisor, formation: Game.formation, playtime: Game.playtime, savedAt: Date.now()
    }));
  };

  // 讀檔時檢查內容，壞掉或版本不符就拒絕，避免載入後卡死。
  Game.restore = function (d) {
    try {
      if (!d || d.version !== 1 || !D.maps[d.mapId] || !Array.isArray(d.party) || !d.party.length) return false;
      const m = D.maps[d.mapId];
      if (!d.pos || (!m.laidOut && (d.pos.x < 0 || d.pos.y < 0 || d.pos.y >= m.tiles.length || d.pos.x >= m.tiles[0].length))) return false;
      Game.mapId = d.mapId;
      Game.pos = { x: d.pos.x, y: d.pos.y, dir: d.pos.dir || 'down' };
      if (m.laidOut && d.layoutV !== 2 && m.start) Game.pos = { x: m.start.x, y: m.start.y, dir: m.start.dir || 'up' };   // 舊存檔停在改版前的城內座標 → 改站到南門口
      Game.flags = d.flags || {};
      Game.party = d.party;
      Game.roster = Array.isArray(d.roster) ? d.roster.filter(function (m) { return m && D.characters[m.id]; }) : [];
      const migExp = function (m) {   // 舊存檔經驗是累積制 → 換成「本級已累積」
        if (m.expV !== 2 && window.BattleLogic) { m.exp = Math.max(0, (m.exp || 0) - window.BattleLogic.expFor(m.level)); }
        m.expV = 2;
      };
      Game.roster.forEach(function (m) { migExp(m); m.equip = m.equip || {}; m.allocatable = false; Game.recalc(m); });
      Game.party.forEach(function (m) {
        const c = D.characters[m.id] || {};
        migExp(m);
        if (typeof m.lead !== 'number') m.lead = typeof m.cha === 'number' ? Math.round(m.cha * 0.8) + 2 : (c.lead || 8);
        if (typeof m.luck !== 'number') m.luck = c.luck || 8;
        if (typeof m.grd !== 'number') m.grd = c.grd || 6;
        delete m.cha;
        m.equip = m.equip || {};
        m.allocatable = false;
        if (m.points > 0 && window.BattleLogic) { for (let i = 0; i < m.points; i++) window.BattleLogic.randomStat(m); }
        delete m.points;
        Game.recalc(m);
      });
      Game.equipInv = Object.assign({}, d.equipInv || {});
      Game.advisor = d.advisor || null; Game.formation = d.formation || 'none';
      Game.party.forEach(function (m) { if (m.tp >= (m.tpMax || 0)) Game.fullTp(m); });
      // 舊存檔修復（v0.64.0 前的錯誤）：鄴城重逢後劉備、張飛沒有歸隊 → 補回（隊伍滿了就送招收館）
      if (Game.flags.ye_meet) ['liubei', 'zhangfei'].forEach(function (id) {
        if (Game.hasMember(id) || !D.characters[id]) return;
        const m = Game.makeMember(id), lv = Game.topLevel();
        if (lv > 1 && window.BattleLogic) window.BattleLogic.gainExp(m, window.BattleLogic.expFor(lv));
        m.hp = m.hpMax; Game.fullTp(m);
        if (Game.party.length < Game.MAX_PARTY) Game.party.push(m); else Game.roster.push(m);
      });
      Game.playtime = d.playtime || 0;
      Game.gold = typeof d.gold === 'number' ? d.gold : 0;
      Game.items = Object.assign({ herb: 0, tonic: 0, smoke: 0 }, d.items || {});
      Game.fixBooks();
      return true;
    } catch (e) { return false; }
  };

  Game.fresh();
  window.Game = Game;
})();
