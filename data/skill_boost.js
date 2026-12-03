// 全體將領的攻擊計謀威力整體提高（玩家覺得太低）：只調整「我方人物」會用到的招式，敵人的招式不動。
// 單體招式 ×1.3、全體招式 ×1.2（全體招式本來就打得到更多人）；多段招式每一下都跟著提高。
(function () {
  const B = window.DATA.battle, SK = B.skills, done = {};
  const ids = function (list) {
    const out = [];
    (list || []).forEach(function (e) { if (Array.isArray(e)) out.push(e[1]); else if (typeof e === 'string') out.push(e); });
    return out;
  };
  const all = [];
  Object.keys(B.charSkills || {}).forEach(function (k) { all.push.apply(all, ids(B.charSkills[k])); });
  Object.keys(B.advisorSkills || {}).forEach(function (k) { all.push.apply(all, ids(B.advisorSkills[k])); });
  all.forEach(function (id) {
    const s = SK[id]; if (!s || done[id]) return; done[id] = 1;
    if (s.kind !== 'phys' && s.kind !== 'tact') return;
    const m = s.target === 'all' ? 1.2 : 1.3;
    if (typeof s.power === 'number') s.power = Math.round(s.power * m * 100) / 100;
    if (typeof s.allPower === 'number') s.allPower = Math.round(s.allPower * 1.2 * 100) / 100;
  });
})();
