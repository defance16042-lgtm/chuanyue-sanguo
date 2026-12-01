// v0.62.0 固定能力值：全武將依三國演義排名固定（呂布武力 255 最高、孔明智力 255 最高），升級只長兵力與戰術點。
// 能力值只會因裝備、特性而增加；傷害＝（武力×2×兵力係數＋武器攻擊）−防禦，計謀＝智力×2.2×兵力係數＋武器×0.25−防禦×0.6。
(function () {
  const D = window.DATA, B = D.battle;
  // [武力, 智力, 統率, 速度, 運氣, 守備]，六項上限 255（裝備可突破）
  D.fixedStats = {
    liubei:   [186, 191, 250, 140, 215, 150],
    guanyu:   [250, 175, 238, 175, 160, 215],
    zhangfei: [253, 110, 190, 165, 150, 220],
    zoujing:  [175, 150, 155, 120, 110, 140],
    caocao:   [190, 235, 252, 170, 180, 170],
    luzhi:    [150, 215, 220, 110, 120, 150],
    dianwei:  [245, 90, 150, 150, 130, 235],
    xuyou:    [80, 225, 105, 115, 170, 70],
    zhanghe:  [235, 205, 225, 190, 140, 205],
    xushu:    [180, 232, 200, 160, 160, 120],
    zhugeliang: [100, 255, 250, 170, 215, 130],
    zhaoyun:  [244, 200, 232, 225, 225, 205],
    weiyan:   [228, 110, 190, 165, 110, 150]
  };
  Object.keys(D.wuSix || {}).forEach(function (id) { D.fixedStats[id] = D.wuSix[id].slice(); });   // 第八章東吳群將（data/wu.js）
  // 諸葛貓妖：選智將路線智力 225（武力 205），選武將路線武力 225（智力 205）；尚未選擇時兩項各 165
  D.nyaoStats = { force: [225, 205], wit: [205, 225], none: [165, 165], lead: 200, spd: 210, luck: 235, grd: 170 };
  // 招收的敵將與其他有名字的武將：沿用同名敵將的歷史六項能力（固定，不再成長）
  Object.keys(D.characters).forEach(function (id) {
    if (D.fixedStats[id] || id === 'nyao') return;
    const six = D.histSix && D.histSix[D.characters[id].name];
    if (six) D.fixedStats[id] = six.slice();
  });
  // 敵將：歷史能力值（偵察畫面顯示）與戰場值（依章節強度換算，保持關卡難度）
  const ES = D.enemyStats || {};
  Object.keys(ES).forEach(function (k) {
    const e = B.enemies[k], s = ES[k]; if (!e) return;
    e.hist = { atk: s[0], int: s[1], lead: s[2], spd: s[3], luck: s[4], grd: s[5] };
    e.atk = s[6]; e.int = s[7];
  });
  // 敵將改用六項能力後的難度微調（統率加成讓呂布與第六章三將更痛，兵力略減）
  const trim = { lubu: 0.82, lubu_r: 0.82, xiahoudun: 0.9, yujin: 0.9, lidian: 0.9, xiahoudun_r: 0.9, yujin_r: 0.9, lidian_r: 0.9 };
  Object.keys(trim).forEach(function (k) { if (B.enemies[k]) B.enemies[k].hp = Math.round(B.enemies[k].hp * trim[k]); });
  // 招收資料同步（招收畫面顯示用）
  Object.keys(D.fixedStats).forEach(function (id) {
    const c = D.characters[id], s = D.fixedStats[id]; if (!c) return;
    c.atk = s[0]; c.int = s[1]; c.lead = s[2]; c.spd = s[3]; c.luck = s[4]; c.grd = s[5];
  });
  if (D.characters.nyao) { const c = D.characters.nyao, s = D.nyaoStats; c.atk = s.none[0]; c.int = s.none[1]; c.lead = s.lead; c.spd = s.spd; c.luck = s.luck; c.grd = s.grd; }
})();
