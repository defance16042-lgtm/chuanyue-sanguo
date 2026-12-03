// 寶箱與陶罐內容重新配比：純金錢的箱子改成「少量金錢＋道具，部分再加一件裝備」。
// 依箱子 id 決定（同一個箱子每次都一樣）。任務用箱子（含任務物品）與已有裝備的箱子不動。
(function () {
  const D = window.DATA, B = D.battle, E = D.equipment;
  const hash = function (s) { let h = 7; for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0; return h; };
  const gearList = Object.keys(E).filter(function (k) { return E[k].price > 0 && E[k].slot; }).sort(function (a, b) { return E[a].price - E[b].price; });
  const bundle = function (gold) {
    if (gold < 600) return { herb: 2 };
    if (gold < 2000) return { herb2: 2, tonic: 2 };
    if (gold < 5000) return { herb3: 3, tonic2: 3 };
    if (gold < 8000) return { herb3: 4, tonic3: 3, revive: 1 };
    return { herb3: 5, tonic3: 4, revive: 2 };
  };
  const pickGear = function (id, gold) {
    const lo = gold * 0.6, hi = gold * 3.5, c = gearList.filter(function (k) { return E[k].price >= lo && E[k].price <= hi; });
    return c.length ? c[hash(id + 'g') % c.length] : null;
  };
  const isQuest = function (o) { return /^q_|^q\d/.test(o.id || '') || Object.keys(o.item || {}).some(function (k) { return B.items[k] && B.items[k].quest; }); };
  const add = function (o, items) { o.item = o.item || {}; Object.keys(items).forEach(function (k) { o.item[k] = (o.item[k] || 0) + items[k]; }); };
  Object.keys(D.maps).forEach(function (mk) {
    (D.maps[mk].objects || []).forEach(function (o) {
      if (!o.id || isQuest(o) || (o.gear && o.gear.length)) return;
      if (o.type === 'chest' && o.gold && !(o.item && Object.keys(o.item).length)) {
        const gold = o.gold;
        if (gold < 150) return;
        o.gold = Math.max(50, Math.round(gold * 0.3 / 10) * 10);
        add(o, bundle(gold));
        if (gold >= 1500 && hash(o.id) % 100 < 30) { const g = pickGear(o.id, gold); if (g) o.gear = [g]; }
      } else if (o.type === 'chest' && o.gold && o.gold >= 1500) {
        o.gold = Math.round(o.gold * 0.5 / 10) * 10;
        if (hash(o.id) % 100 < 15) { const g = pickGear(o.id, o.gold * 2); if (g) o.gear = [g]; }
      } else if (o.type === 'urn' && o.gold) {
        const gold = o.gold; o.gold = Math.round(gold * 0.3 / 10) * 10; add(o, bundle(gold));
      }
    });
  });
})();
