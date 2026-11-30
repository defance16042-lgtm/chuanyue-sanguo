// v0.62.0 劇情戰的敵陣：同場出戰的名將必須是當時歷史上真的在場的人，不再隨便湊數。
// 副將版本（_e）：能力與計謀同本尊，只是兵力較少，作為頭目的陪襯，不會讓關卡暴增難度。
(function () {
  const D = window.DATA, B = D.battle, EN = B.enemies;
  const esc = function (id, hpMul) {
    const e = EN[id]; if (!e) return null;
    const eid = id + '_e'; if (EN[eid]) return eid;
    EN[eid] = Object.assign({}, e, { boss: false, hp: Math.round(e.hp * hpMul), exp: Math.round(e.exp * 0.5), gold: Math.round(e.gold * 0.5), atk: Math.round(e.atk * 0.95), escortOf: id });
    return eid;
  };
  const set = function (g, ids) { if (B.groups[g]) B.groups[g][0] = ids.filter(Boolean); };
  // 黑山張燕：同為黃巾餘黨的黑山首領眭固、于毒
  set('boss13', ['zhangyan', esc('gen_cave2_2', 1.0), esc('gen_cave2_3', 0.8), 'heishan_a', 'heishan_a']);
  // 張純叛亂：烏桓大人烏延、蘇僕延響應
  set('boss14', ['zhangchun', esc('gen_cave3', 1.0), esc('gen_cave3_2', 0.9), 'wuhuan', 'heishan_a']);
  // 汜水關：華雄與都督胡軫、趙岑
  set('boss15', ['huaxiong', esc('gen_shankou3_2', 0.6), esc('gen_shankou3', 0.6), 'xiliang', 'xiliang']);
  // 虎牢關：董卓麾下李傕、郭汜守關，呂布領并州狼騎
  set('boss16', ['lubu', esc('gen_cave5_3', 0.6), esc('guosi', 0.22), 'langqi', 'langqi']);
  // 八門金鎖陣：曹仁與李典；火燒新野：曹仁、李典領兵
  set('c6boss2', ['caoren', 'lidian', 'cao_vet', 'yan_cav', 'cao_vet']);
  set('c6boss3', ['caoren_r', 'lidian_r', 'cao_vet', 'cao_vet', 'yan_cav']);
  // 頭目戰曾被打敗的將領能不能一起出戰：只有歷史上同陣營的才行（頭目 → 可同行的將領）
  B.histEscort = {
    lubu: ['huaxiong'], xurong: ['huaxiong', 'lubu'], guosi: ['huaxiong', 'xurong'], fanchou: ['guosi', 'xurong'],
    gaoshun: ['houcheng', 'songxian', 'lubu'], zhangkai: [], songxian: ['houcheng', 'gaoshun'], houcheng: ['songxian', 'gaoshun'],
    chezhou: ['zhangkai'], yanliang: ['wenchou', 'chezhou'], wenchou: ['yanliang', 'chezhou'],
    kongxiu: [], hanfu: ['kongxiu'], bianxi: ['hanfu'], wangzhi: ['bianxi'], qinqi: ['wangzhi'],
    caoren: ['xiahoudun', 'yujin', 'lidian'], xiahoudun: ['yujin', 'lidian', 'caoren'], shenpei: ['yuanshang', 'chunyuqiong'], yuanshang: ['shenpei', 'chunyuqiong'],
    chunyuqiong: ['shenpei', 'yanliang', 'wenchou'], caimao: [], zhangwu: [], chensun: ['zhangwu']
  };
})();
