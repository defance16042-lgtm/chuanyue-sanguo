// v0.62.0 固定能力值：全武將依三國演義排名固定（呂布武力 255 最高、孔明智力 255 最高），升級只長兵力與戰術點。
// 能力值只會因裝備、特性而增加；傷害＝（武力×2×兵力係數＋武器攻擊）−防禦，計謀＝智力×2.2×兵力係數＋武器×0.25−防禦×0.6。
(function () {
  const D = window.DATA, B = D.battle;
  // [武力, 智力, 統率, 速度, 運氣, 守備]
  D.fixedStats = {
    liubei:   [95, 80, 90, 18, 24, 30],
    guanyu:   [250, 80, 80, 19, 22, 36],
    zhangfei: [253, 45, 60, 16, 20, 42],
    zoujing:  [95, 60, 70, 12, 15, 30],
    caocao:   [130, 200, 98, 20, 25, 25],
    luzhi:    [80, 165, 95, 12, 15, 35],
    dianwei:  [245, 35, 60, 16, 20, 40],
    xuyou:    [30, 185, 50, 15, 25, 20],
    zhanghe:  [215, 110, 88, 22, 20, 35],
    xushu:    [70, 205, 70, 20, 25, 25],
    zhugeliang: [40, 255, 98, 22, 30, 25]
  };
  // 諸葛貓妖：選智將路線智力 225，選武將路線武力 225（另一項 60；尚未選擇時兩項各 100）
  D.nyaoStats = { force: [225, 60], wit: [60, 225], none: [100, 100], lead: 45, spd: 25, luck: 26, grd: 24 };
  // 敵將：歷史能力值（偵察畫面顯示）與戰場值（依章節強度換算，保持關卡難度）
  const ES = D.enemyStats || {};
  Object.keys(ES).forEach(function (k) {
    const e = B.enemies[k], s = ES[k]; if (!e) return;
    e.hist = { atk: s[0], int: s[1], lead: s[2] };
    e.atk = s[3]; e.int = s[4];
  });
  // 招收資料同步（招收畫面顯示用）
  Object.keys(D.fixedStats).forEach(function (id) {
    const c = D.characters[id], s = D.fixedStats[id]; if (!c) return;
    c.atk = s[0]; c.int = s[1]; c.lead = s[2]; c.spd = s[3]; c.luck = s[4]; c.grd = s[5];
  });
  if (D.characters.nyao) { const c = D.characters.nyao, s = D.nyaoStats; c.atk = s.none[0]; c.int = s.none[1]; c.lead = s.lead; c.spd = s.spd; c.luck = s.luck; c.grd = s.grd; }
})();
