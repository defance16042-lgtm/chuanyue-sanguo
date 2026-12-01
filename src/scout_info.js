// 戰鬥偵察：精簡單頁，只呈現能力、裝備後攻防、計謀與名將簡史。
(function () {
  // 我軍偵察：顯示六項能力（含裝備加成）、武器種類、裝備與計謀
  function partyScout(c, scene, t) {
    const D = window.DATA, G = window.Game, BL = window.BattleLogic, m = t.ref, eq = D.equipment || {}, SL = D.slots || {};
    const E = window.Engine, six = ['atk', 'int', 'lead', 'spd', 'luck', 'grd'], nm = { atk: '武力', int: '智力', lead: '統率', spd: '速度', luck: '運氣', grd: '守備' };
    const v = function (k) { return Math.round(G.eff(m, k)); };
    const wtype = BL.weaponTypeOf ? BL.weaponTypeOf(m) : '';
    const gear = ['weapon', 'armor', 'helm', 'boots', 'charm'].map(function (sl) { const it = m.equip && m.equip[sl] && eq[m.equip[sl]]; return (SL[sl] || sl) + '：' + (it ? it.name : '無'); });
    const sk = (BL.skillsFor ? BL.skillsFor(m, scene.b.flags || {}) : []).map(function (x) { return x.name; });
    const lines = [
      '兵力 ' + t.hp + '/' + t.hpMax + '　計略點 ' + t.tp + '/' + t.tpMax,
      six.slice(0, 3).map(function (k) { return nm[k] + ' ' + v(k); }).join('　'),
      six.slice(3).map(function (k) { return nm[k] + ' ' + v(k); }).join('　'),
      '武器種類 ' + wtype + (wtype === '弓' ? '（平常攻擊連射兩箭）' : wtype === '斧' ? '（平常攻擊連劈兩斧）' : '') + '　攻擊 ' + Math.round(Number(t.atk || 0) * 2 + Number(t.pow || 0)) + '　防禦 ' + Math.round(t.def || 0),
      gear.slice(0, 3).join('　'), gear.slice(3).join('　'),
      '計謀：' + (sk.length ? sk.join('、') : '無')
    ];
    c.fillStyle = 'rgba(4,7,20,0.97)'; c.fillRect(4, 4, 248, 216); E.panel(c, 4, 4, 248, 216);
    E.text(c, '我軍偵察：' + t.name, 12, 10, { size: 10, color: '#7fd7ff' });
    E.text(c, '上下切換　左右換敵我　返回', 244, 11, { size: 6, color: '#8a8aa0', align: 'right' });
    lines.forEach(function (line, i) {
      const wrapped = [];
      for (let n = 0; n < line.length; n += 27) wrapped.push(line.slice(n, n + 27));
      wrapped.forEach(function (part, j) { E.text(c, part, 12, 34 + (i * 2 + j) * 12, { size: 8, color: i === 1 || i === 2 ? '#9ef59e' : '#f4f4ff' }); });
    });
    E.text(c, '偵察不消耗回合', 12, 204, { size: 7, color: '#8a8aa0' });
  }
  window.ScoutInfoRenderer = function (c, scene, t) {
    if (t.side === 'party') return partyScout(c, scene, t);
    const D = window.DATA, B = D.battle;
    const ids = Array.isArray(t.eSkills) ? t.eSkills : (t.eSkills ? [t.eSkills] : []);
    const tactics = ids.map(function (entry) {
      const id = Array.isArray(entry) ? entry[entry.length - 1] : entry;
      const skill = B.skills[id];
      return skill ? skill.name : String(id);
    });
    const attack = Math.round(Number(t.atk || 0) * 2 + Number(t.pow || 0));
    const armor = Math.round(Number(t.def || 0));
    const lines = [
      '武力 ' + (t.hist ? t.hist.atk : t.atk || 0) + '　智力 ' + (t.hist ? t.hist.int : t.int || 0) + '　統率 ' + (t.hist ? t.hist.lead : t.lead || 0),
      '速度 ' + (t.hist ? t.hist.spd : t.spd || 0) + '　運氣 ' + (t.hist ? t.hist.luck : t.luck || 0) + (t.hist ? '　守備 ' + t.hist.grd : ''),
      '裝備後攻擊 ' + attack + '　防禦 ' + armor,
      '計謀：' + (tactics.length ? tactics.join('、') : '無'),
      ...(t.boss && t.desc ? ['簡史：' + t.desc] : [])
    ];
    c.fillStyle = 'rgba(4,7,20,0.97)'; c.fillRect(4, 4, 248, 216); window.Engine.panel(c, 4, 4, 248, 216);
    window.Engine.text(c, '敵將偵察：' + t.name, 12, 10, { size: 10, color: '#ffd668' });
    window.Engine.text(c, '上下切換　左右換敵我　返回', 244, 11, { size: 6, color: '#8a8aa0', align: 'right' });
    lines.forEach(function (line, i) {
      const wrapped = [];
      for (let n = 0; n < line.length; n += 27) wrapped.push(line.slice(n, n + 27));
      wrapped.forEach(function (part, j) { window.Engine.text(c, part, 12, 42 + (i * 2 + j) * 13, { size: 8, color: i === 0 ? '#9ef59e' : '#f4f4ff' }); });
    });
    window.Engine.text(c, '偵察不消耗回合', 12, 204, { size: 7, color: '#8a8aa0' });
  };
})();
