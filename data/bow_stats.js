// 弓將與其隨行名將的歷史六項能力（武力,智力,統率,速度,運氣,守備；255 制）。夏侯淵／甘寧／黃忠可招收，招收後能力固定不再成長。
(function () {
  const D = window.DATA, B = D.battle;
  const H = {
    xiahouyuan: [215, 60, 200, 232, 130, 140], ganning: [225, 70, 190, 215, 150, 140], huangzhong: [232, 75, 205, 150, 150, 185],
    caiyang: [185, 40, 150, 130, 100, 150], caohong: [190, 60, 170, 140, 150, 170], shihuan: [170, 55, 150, 140, 120, 150], hanhao: [165, 80, 160, 130, 130, 150],
    huangzu: [120, 80, 120, 100, 100, 120], sufei: [150, 70, 120, 125, 110, 120], liupan: [185, 60, 150, 150, 130, 140], wenpin: [200, 80, 205, 140, 150, 185]
  };
  const BOWGEN = { xiahouyuan: 1, ganning: 1, huangzhong: 1 };
  const nameToId = {};
  Object.keys(H).forEach(function (id) {
    [id, id + '_r'].forEach(function (k) {
      const e = B.enemies[k]; if (!e) return;
      e.hist = { atk: H[id][0], int: H[id][1], lead: H[id][2], spd: H[id][3], luck: H[id][4], grd: H[id][5] };
    });
    if (B.enemies[id]) { D.histSix = D.histSix || {}; D.histSix[B.enemies[id].name] = H[id].slice(); }
  });
  // 無名的山口將領：沿用同一套推算（依戰場值換算）
  ['shankou5', 'shankou6'].forEach(function (k) {
    ['', '_2', '_3'].forEach(function (s) {
      const e = B.enemies['gen_' + k + s]; if (!e) return;
      e.hist = { atk: Math.round(e.atk * 0.95), int: 70, lead: 130, spd: 120, luck: 110, grd: Math.round(e.def * 1.4) };
    });
  });
  Object.keys(BOWGEN).forEach(function (id) {
    if (!D.characters[id]) return;
    D.fixedStats[id] = H[id].slice();
    const c = D.characters[id], s = H[id]; c.atk = s[0]; c.int = s[1]; c.lead = s[2]; c.spd = s[3]; c.luck = s[4]; c.grd = s[5];
  });
  B.histEscort = B.histEscort || {};
  ['caohong', 'shihuan', 'hanhao', 'huangzu', 'sufei', 'liupan', 'wenpin'].forEach(function (k) { B.histEscort[k] = 1; });
})();
