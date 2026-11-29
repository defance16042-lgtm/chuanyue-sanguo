// v0.62.0 固定能力值：全武將依三國演義排名固定（呂布武力 255 最高、孔明智力 255 最高），升級只長兵力與戰術點。
// 能力值只會因裝備、特性而增加；傷害＝（武力×2×兵力係數＋武器攻擊）−防禦，計謀＝智力×2.2×兵力係數＋武器×0.25−防禦×0.6。
(function () {
  const D = window.DATA, B = D.battle;
  // [武力, 智力, 統率, 速度, 運氣, 守備]，六項上限 255（裝備可突破）
  D.fixedStats = {
    liubei:   [98, 92, 185, 110, 215, 120],
    guanyu:   [250, 95, 215, 160, 150, 200],
    zhangfei: [253, 60, 150, 150, 140, 205],
    zoujing:  [115, 85, 135, 90, 100, 110],
    caocao:   [140, 222, 245, 150, 170, 140],
    luzhi:    [95, 190, 225, 80, 110, 125],
    dianwei:  [245, 45, 105, 125, 120, 220],
    xuyou:    [35, 210, 65, 100, 165, 45],
    zhanghe:  [215, 120, 205, 175, 130, 185],
    xushu:    [80, 225, 165, 135, 150, 95],
    zhugeliang: [50, 255, 232, 140, 205, 115]
  };
  // 諸葛貓妖：選智將路線智力 225（武力 200），選武將路線武力 225（智力 200）；尚未選擇時兩項各 150
  D.nyaoStats = { force: [225, 200], wit: [200, 225], none: [150, 150], lead: 150, spd: 190, luck: 230, grd: 150 };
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
