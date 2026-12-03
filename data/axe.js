// 斧類武器與魏延：持斧的人平常攻擊連劈兩斧（battle_logic.js 的 BL.axeHit）。
// 斧只有「斧將」能裝備（魏延、張虎等），所以商店只加賣各級斧頭，名將另有專屬斧。
(function () {
  const D = window.DATA, B = D.battle, E = D.equipment, S = D.dialogue;

  // ================= 斧類裝備（威力對齊同級的刀／槍） =================
  const AX = [
    ['hand_axe',  '手斧',       8, 140,  0, '樵夫劈柴用的短斧，上了戰場照樣劈，連劈兩下'],
    ['iron_axe',  '開山斧',    17, 360,  0, '鐵匠照著開山的斧頭打的，刃寬、柄粗、聲音大'],
    ['steel_axe', '精鋼大斧',  30, 850,  0, '精鋼打的大斧，斧背壓著一塊配重鐵'],
    ['fine_axe',  '百鍊戰斧',  42, 1800, 1, '名匠百鍊而成的戰斧，斧刃能照出人影'],
    ['wide_axe',  '宣花大斧',  50, 2700, 0, '斧面寬如門板的重斧，揮起來帶風聲'],
    ['jing_axe',  '荊北開山斧', 58, 3300, 1, '荊州北部鐵匠打的大斧，斧柄纏著防滑的麻繩']
  ];
  AX.forEach(function (a) {
    const mods = { pow: a[2] }; if (a[4]) mods.spd = a[4];
    E[a[0]] = { name: a[1], slot: 'weapon', wtype: '斧', mods: mods, price: a[3], desc: a[5] + '。' };
  });
  E.weiyan_axe = { name: '反骨大斧', slot: 'weapon', wtype: '斧', mods: { pow: 112, spd: 2 }, price: 0, desc: '魏延的大斧。據說他的後腦勺有塊骨頭長得特別，不過斧頭倒是長得很規矩。' };
  // 弓的後段階級（原本只到百鍊強弓 29，後面章節的武器店買不到好弓）
  const BW = [['hunt_bow', 7], ['long_bow', 16], ['fine_bow', 29],
    ['steel_bow', 40, 'steel_bow', '精鋼強弓', 1700, 1, '弓臂夾了精鋼片，拉開要用全身力氣'],
    ['wide_bow', 50, 'wide_bow', '大角弓', 2600, 2, '整根牛角壓成的大弓，射程遠得嚇人'],
    ['jing_bow', 58, 'jing_bow', '荊楚良弓', 3300, 2, '荊楚工匠的上等良弓，弦聲清脆']];
  BW.forEach(function (b) { if (b.length > 3) E[b[0]] = { name: b[3], slot: 'weapon', wtype: '弓', mods: b[5] ? { pow: b[1], spd: b[5] } : { pow: b[1] }, price: b[4], desc: b[6] + '，連射兩箭。' }; });
  // 各武器店依最高階的貨補上同級斧頭、弓（各只補最高兩級）
  const done = {};
  Object.keys(D.shops).forEach(function (id) {
    if (D.shopKinds[id] !== 'weapon') return;
    const list = D.shops[id];
    let mx = 0; list.forEach(function (k) { const it = E[k]; if (it && it.mods && it.mods.pow > mx) mx = it.mods.pow; });
    const fit = AX.filter(function (a) { return a[2] <= mx + 2; }).slice(-2);
    fit.forEach(function (a) { if (list.indexOf(a[0]) < 0) list.push(a[0]); });
    // 弓也一樣：補上同級的最高兩級弓
    const fitB = BW.filter(function (a) { return a[1] <= mx + 2; }).slice(-2);
    fitB.forEach(function (a) { if (list.indexOf(a[0]) < 0) list.push(a[0]); });
  });

  // ================= 魏延（核心隊員，大斧） =================
  const CH = {
    weiyan: { id: 'weiyan', name: '魏延', sprite: 79, portrait: 196, zi: '文長', title: '義陽猛將・子午谷奇謀', cls: '猛將', weapon: '斧', terrain: { plain: 'A', forest: 'B', mountain: 'A', sea: 'C' },
      hp: 200, tp: 8, atk: 25, int: 11, spd: 17, lead: 20, luck: 9, grd: 14, growth: { hp: 23, atk: 2.0, int: 0.5, spd: 0.8, lead: 0.9, luck: 0.5, grd: 0.9, tp: 0.8 },
      trait: { name: '反骨', desc: '武力 +3、守備 +2', mods: { atk: 3, grd: 2 } },
      bio: '義陽人，原是荊州劉表的部將。劉備入蜀後，他屢立戰功，被任命為漢中太守。他曾提出「子午谷奇謀」，主張出奇兵直取長安，可惜諸葛亮沒有採用。' }
  };
  D.terrainHome.weiyan = 'mountain';
  Object.keys(CH).forEach(function (id) { D.characters[id] = CH[id]; D.applyTerrain(id, CH[id], true); });
  const SK = B.skills;
  SK.wy_a = { name: '大斧劈山', tp: 3, kind: 'phys', target: 'one', power: 2.6, fx: 'cross' };
  SK.wy_b = { name: '反骨怒吼', tp: 5, kind: 'buff', target: 'self', stat: 'atk', mult: 1.5, turns: 3, fx: 'rage' };
  SK.wy_c = { name: '旋風斧', tp: 8, kind: 'phys', target: 'all', power: 0.95, fx: 'whirl' };
  SK.wy_d = { name: '子午奇襲', tp: 14, kind: 'phys', target: 'one', power: 0.7, fx: 'bloodslash', hits: 4, leech: 0.25 };
  SK.wy_e = { name: '長沙斬將', tp: 6, kind: 'phys', target: 'one', power: 3.4, fx: 'bloodslash', leech: 0.15 };
  SK.wy_f = { name: '拒敵十萬', tp: 8, kind: 'buff', target: 'self', stat: 'def', mult: 1.6, turns: 3, fx: 'up_b', extra: { stat: 'atk', mult: 1.2 } };
  SK.wy_g = { name: '裂地開山', tp: 11, kind: 'phys', target: 'all', power: 1.5, fx: 'whirl' };
  SK.wy_h = { name: '漢中鎮守', tp: 12, kind: 'buff', target: 'allAlly', stat: 'def', mult: 1.35, turns: 4, fx: 'up_r', extra: { stat: 'atk', mult: 1.2 } };
  SK.wy_i = { name: '反骨絕斬', tp: 18, kind: 'phys', target: 'one', power: 6.2, fx: 'execute', lowBonus: 1.8 };
  B.charSkills.weiyan = ['wy_a', [3, 'wy_b'], [6, 'wy_e'], [8, 'wy_c'], [12, 'wy_f'], [16, 'wy_d'], [20, 'wy_g'], [24, 'wy_h'], [28, 'wy_i']];
  B.advisorSkills.weiyan = [[1, 'adv_weiyan_a'], [10, 'adv_weiyan_b'], [20, 'adv_weiyan_c']];
  SK.adv_weiyan_b = { name: '拒敵令', tp: 8, kind: 'buff', target: 'allAlly', stat: 'def', mult: 1.3, turns: 4, fx: 'up_b' };
  SK.adv_weiyan_c = { name: '奇兵突擊', tp: 10, kind: 'debuff', target: 'all', stat: 'def', mult: 0.75, turns: 3, fx: 'roar' };
  SK.adv_weiyan_a = { name: '子午奇謀', tp: 6, kind: 'buff', target: 'allAlly', stat: 'atk', mult: 1.35, turns: 4, fx: 'up_r' };
  // 六項能力 [228,110,190,165,110,150] 寫在 stats_v62.js 的 D.fixedStats（那支檔案會整個重設）

  // 襄陽：魏延加入（蔡瑁敗退後，魏延在城門下與劉備相見）
  const nm = D.maps.xiangyang7, wy = nm && nm.npcs.find(function (n) { return n.id === 'xy7_weiyan'; });
  if (wy) {
    wy.sprite = 79; wy.dialogue = 'c7_weiyan_join'; wy.alts = [{ flag: 'ch7_wy', dialogue: 'c7_weiyan_after' }]; wy.hideIf = 'ch7_wy';
    S.c7_weiyan_join = [
      { speaker: '魏延', text: '皇叔不進城，是對的。這座城，已經是曹操的了，只是還沒蓋章。' },
      { speaker: '魏延', text: '末將在城門上喊了那一嗓子，這輩子，大概回不來襄陽了。……皇叔，魏延願跟隨皇叔，南下的路上，替皇叔斷後！' },
      { speaker: '劉備', text: '文長將軍，有你這句話，備心中踏實許多。只是跟著備，路不好走。' },
      { speaker: '魏延', text: '末將不怕路不好走。怕的是，沒有路。' },
      { speaker: '張飛', text: '嘿！這黑臉的對俺的脾氣！' },
      { speaker: '諸葛貓妖', text: '（……喵。魏延。演義裡他有「反骨」，正史裡他是蜀漢名將，鎮守漢中十年。他現在還沒長出那塊骨頭，只是一個憤怒的、想守家的人。）', set: { ch7_wy: true }, act: { recruit: 'weiyan' } },
      { speaker: '', text: '【魏延加入隊伍！他持斧，平常攻擊連劈兩斧。】' }
    ];
    S.c7_weiyan_after = [{ speaker: '魏延', text: '皇叔，末將的斧頭磨好了。隨時可以出發。' }];
  }
})();
