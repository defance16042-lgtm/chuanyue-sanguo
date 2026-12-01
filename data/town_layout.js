// 城池重新設計：32×28 的城內地圖，外圍有城牆、城門與角樓，正中央是大內政屋（官府），街道連到城門，
// 各種房屋（店家、客棧、民宅）沿街散布，擺設依城而異。每座城用名稱當亂數種子，格局固定但彼此不同。
// 這支檔案最後才載入：把原本 24×20 的城內地圖（人物、房屋門、告示、寶箱）全部搬到新版面，再校正室內地圖的出口與店家招牌。
(function () {
  const D = window.DATA, M = D.maps, W = 32, H = 28;
  if (/oldtowns/.test(location.search)) return;   // 測試用：?oldtowns 沿用舊版 24×20 城內地圖（舊測試用固定座標走劇情）
  Object.assign(D.legend, { x: 61, y: 62, z: 63, n: 64, d: 65, '0': 66, s: 67 });
  [61, 62, 63, 65, 67].forEach(function (id) { if (D.solidTiles.indexOf(id) < 0) D.solidTiles.push(id); });
  const solidSet = {}; D.solidTiles.forEach(function (t) { solidSet[t] = 1; });
  const isSolidCh = function (ch) { const t = D.legend[ch]; return t === undefined || !!solidSet[t]; };

  const hash = function (s) { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; };
  const mkRng = function (seed) { let a = seed >>> 0; return function () { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };

  const SKIP = /村|莊|道$|路$|渡|津|廢墟|營|境|坡|陣|城外|隆中/;
  const BACK = function (m, w) { return D.worldIds.indexOf(w.to) >= 0 || (m.home && w.to === m.home.map); };
  const FLAVOR = ['聽說最近城外不太平，進出城的人都少了。', '官府的米倉還算充實，只是戰事一起，價錢就要漲。', '這座城的城牆是前任太守下令加高的，老百姓出了不少力。', '亂世裡，能有一扇關得上的城門，就是福氣。', '書吏整天抄公文，手都抄酸了。', '大人說過：城牆擋得住兵，擋不住人心。'];

  function build(id, m, houses, backGroups, attempt) {
    const rnd = mkRng(hash(id) + attempt * 7919), ri = function (a, b) { return a + Math.floor(rnd() * (b - a + 1)); };
    const g = []; for (let y = 0; y < H; y++) { g.push([]); for (let x = 0; x < W; x++) g[y].push('.'); }
    const set = function (x, y, c) { if (x >= 0 && x < W && y >= 0 && y < H) g[y][x] = c; };
    const get = function (x, y) { return x >= 0 && x < W && y >= 0 && y < H ? g[y][x] : '#'; };
    // ---- 城牆
    for (let x = 0; x < W; x++) { set(x, 0, 'x'); set(x, 1, 's'); set(x, H - 2, 'x'); set(x, H - 1, 's'); }
    for (let y = 2; y < H - 2; y++) { set(0, y, 'y'); set(W - 1, y, 'y'); }
    [[0, 0], [W - 1, 0], [0, H - 1], [W - 1, H - 1], [0, 1], [W - 1, 1], [0, H - 2], [W - 1, H - 2]].forEach(function (p) { set(p[0], p[1], 'z'); });
    // ---- 內政屋與廣場、街道
    const hw = [8, 10, 12][ri(0, 2)], hx = Math.floor((W - hw) / 2) + ri(-3, 3), hy = ri(3, 5);
    const road = {}; const pave = function (x, y) { if (x > 0 && x < W - 1 && y > 1 && y < H - 2) { set(x, y, '0'); road[x + ',' + y] = 1; } };
    for (let x = hx - 2; x <= hx + hw + 1; x++) for (let y = hy + 4; y <= hy + 6; y++) pave(x, y);
    const cy = hy + 7 + ri(0, 1), gx = ri(6, W - 8), gates = [];
    for (let x = 1; x < W - 1; x++) { pave(x, cy); pave(x, cy + 1); }
    for (let y = hy + 4; y < H - 2; y++) { pave(gx, y); pave(gx + 1, y); }
    gates.push({ side: 'S', tiles: [[gx, H - 1], [gx + 1, H - 1]] });
    for (let k = 1; k < backGroups.length; k++) {
      const side = k === 1 ? (rnd() < 0.5 ? 'W' : 'E') : 'N';
      if (side === 'N') { const nx = hx + Math.floor(hw / 2) - 1 + (rnd() < 0.5 ? -4 : 4); [[nx, 0], [nx + 1, 0]].forEach(function (p) { set(p[0], p[1], 'n'); set(p[0], 1, 'n'); }); for (let y = 2; y < hy; y++) { pave(nx, y); pave(nx + 1, y); } for (let x = Math.min(nx, hx + hw); x <= Math.max(nx, hx + hw); x++) pave(x, 2); gates.push({ side: 'N', tiles: [[nx, 0], [nx + 1, 0]] }); }
      else { const sx = side === 'W' ? 0 : W - 1; set(sx, cy, '0'); set(sx, cy + 1, '0'); gates.push({ side: side, tiles: [[sx, cy], [sx, cy + 1]] }); }
    }
    for (let i = 0; i < 2; i++) { const bx = gx + i; set(bx, H - 1, 'n'); set(bx, H - 2, 'n'); }
    // ---- 大內政屋
    for (let y = hy; y < hy + 3; y++) for (let x = hx; x < hx + hw; x++) set(x, y, 'd');
    for (let x = hx; x < hx + hw; x++) set(x, hy + 3, 'W');
    const dx0 = hx + Math.floor(hw / 2) - 1; set(dx0, hy + 3, 'D'); set(dx0 + 1, hy + 3, 'D');
    // ---- 房屋：沿街散布
    const bodies = [], lanes = {}, fronts = [];
    const free = function (x, y) { return get(x, y) === '.' || get(x, y) === '0'; };
    const bodyOk = function (x, y, bw) {
      if (x - 1 < 1 || x + bw > W - 2 || y - 1 < 2 || y + 3 > H - 3) return false;
      for (let yy = y; yy <= y + 2; yy++) for (let xx = x - 1; xx <= x + bw; xx++) { if (get(xx, yy) !== '.') return false; if (lanes[xx + ',' + yy]) return false; }
      for (let xx = x; xx < x + bw; xx++) { if (get(xx, y + 3) !== '.' && get(xx, y + 3) !== '0') return false; }
      for (let yy = hy - 1; yy <= hy + 3; yy++) for (let xx = hx - 1; xx <= hx + hw; xx++) if (xx >= x - 1 && xx <= x + bw && yy >= y && yy <= y + 2) return false;
      return true;
    };
    const placed = [];
    for (let i = 0; i < houses.length; i++) {
      const cands = [];
      for (let t = 0; t < 400; t++) {
        const bw = (rnd() < 0.5 ? 4 : 5) + (houses[i].length > 1 ? 1 : 0), x = ri(2, W - 3 - bw), y = ri(3, H - 6);
        if (bodyOk(x, y, bw)) { let fr = 0; for (let xx = x; xx < x + bw; xx++) if (get(xx, y + 3) === '0') fr++; cands.push({ x: x, y: y, bw: bw, fr: fr }); if (cands.length >= 30) break; }
      }
      if (!cands.length) return null;
      cands.sort(function (a, b) { return (b.fr > 0) - (a.fr > 0); });
      const c = rnd() < 0.7 ? cands[Math.floor(rnd() * Math.min(cands.length, Math.max(1, cands.filter(function (q) { return q.fr > 0; }).length || cands.length)))] : cands[Math.floor(rnd() * cands.length)];
      const kd = houses[i].length, dxo = ri(1, Math.max(1, c.bw - 1 - kd)), dxx = c.x + dxo;
      for (let yy = c.y; yy <= c.y + 1; yy++) for (let xx = c.x; xx < c.x + c.bw; xx++) set(xx, yy, 'R');
      for (let xx = c.x; xx < c.x + c.bw; xx++) { set(xx, c.y + 2, 'W'); lanes[xx + ',' + (c.y + 3)] = 1; }
      for (let q = 0; q < kd; q++) set(dxx + q, c.y + 2, 'D');
      placed.push({ x: dxx, y: c.y + 2, fx: dxx, fy: c.y + 3, k: kd });
    }
    // 門前小徑：從門前走到最近的街道
    placed.forEach(function (p) {
      if (get(p.fx, p.fy) === '0') return;
      let best = null; Object.keys(road).forEach(function (k) { const q = k.split(',').map(Number), d = Math.abs(q[0] - p.fx) + Math.abs(q[1] - p.fy); if (!best || d < best[0]) best = [d, q[0], q[1]]; });
      if (!best) return; let x = p.fx, y = p.fy;
      const step = function (nx, ny) { if (get(nx, ny) === '.') { set(nx, ny, '0'); road[nx + ',' + ny] = 1; } };
      step(x, y);
      let guard = 0; while ((x !== best[1] || y !== best[2]) && guard++ < 60) {
        if (y !== best[2] && (get(x, y + Math.sign(best[2] - y)) === '.' || get(x, y + Math.sign(best[2] - y)) === '0')) y += Math.sign(best[2] - y);
        else if (x !== best[1] && (get(x + Math.sign(best[1] - x), y) === '.' || get(x + Math.sign(best[1] - x), y) === '0')) x += Math.sign(best[1] - x);
        else break; step(x, y);
      }
    });
    // ---- 擺設（各城主題不同）
    const theme = ri(0, 4);
    const spots = function (pred) { const a = []; for (let y = 2; y < H - 2; y++) for (let x = 1; x < W - 1; x++) if (get(x, y) === '.' && pred(x, y)) a.push([x, y]); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); const t = a[i]; a[i] = a[j]; a[j] = t; } return a; };
    const nearDoor = function (x, y) { return placed.some(function (p) { return Math.abs(p.fx - x) <= 1 && Math.abs(p.fy - y) <= 1; }) || (Math.abs(x - dx0) <= 2 && Math.abs(y - (hy + 4)) <= 1); };
    const nearRoad = function (x, y) { return road[(x + 1) + ',' + y] || road[(x - 1) + ',' + y] || road[x + ',' + (y + 1)] || road[x + ',' + (y - 1)]; };
    const sprinkle = function (ch, n, pred) { const a = spots(function (x, y) { return !nearDoor(x, y) && (!pred || pred(x, y)); }); for (let i = 0; i < n && i < a.length; i++) set(a[i][0], a[i][1], ch); };
    // 廣場中心
    if (rnd() < 0.7) { const wx = hx + Math.floor(hw / 2) + ri(-2, 2), wy = hy + 5; if (get(wx, wy) === '0' && Math.abs(wx - gx) > 1) set(wx, wy, 'O'); }
    sprinkle('T', ri(2, 3), function (x, y) { return y < hy + 4 && (x < hx - 1 || x > hx + hw); });
    if (theme === 0) { sprinkle('T', ri(10, 16)); sprinkle('f', ri(6, 10), nearRoad); sprinkle('b', ri(3, 5)); }
    else if (theme === 1) { sprinkle('S', ri(4, 6), nearRoad); sprinkle('X', ri(4, 7), nearRoad); sprinkle('B', ri(3, 5), nearRoad); sprinkle('T', ri(4, 6)); sprinkle('f', ri(2, 4)); }
    else if (theme === 2) { sprinkle('F', ri(8, 12), nearRoad); sprinkle('H', ri(2, 4)); sprinkle('X', ri(3, 5), nearRoad); sprinkle('N', ri(2, 3), nearRoad); sprinkle('T', ri(5, 8)); }
    else if (theme === 3) {
      const px = ri(3, W - 9), py = ri(H - 8, H - 6);
      for (let yy = 0; yy < 3; yy++) for (let xx = 0; xx < 5; xx++) if (get(px + xx, py + yy) === '.' && !nearDoor(px + xx, py + yy) && !(yy === 0 && (xx === 0 || xx === 4))) set(px + xx, py + yy, '~');
      sprinkle('T', ri(6, 9)); sprinkle('b', ri(3, 6)); sprinkle('f', ri(3, 5));
    } else { sprinkle('b', ri(10, 15)); sprinkle('T', ri(4, 7)); sprinkle('H', ri(2, 3)); sprinkle('f', ri(3, 6), nearRoad); sprinkle('N', ri(1, 2), nearRoad); }
    // ---- 連通檢查（城門、房門、內政屋門都要走得到）
    const reach = function (blocked) {
      const sx = gx, sy = H - 3, seen = {}, q = [[sx, sy]]; seen[sx + ',' + sy] = 1;
      while (q.length) { const c = q.shift(); [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(function (d) { const nx = c[0] + d[0], ny = c[1] + d[1], k = nx + ',' + ny; if (nx < 0 || ny < 0 || nx >= W || ny >= H || seen[k] || isSolidCh(g[ny][nx]) || (blocked && blocked[k])) return; seen[k] = 1; q.push([nx, ny]); }); }
      return seen;
    };
    const seen0 = reach(null);
    const mustReach = []; placed.forEach(function (p) { for (let q = 0; q < p.k; q++) mustReach.push([p.fx + q, p.fy]); }); mustReach.push(...[]); mustReach.push([dx0, hy + 4], [dx0 + 1, hy + 4]);
    gates.forEach(function (gt) { gt.tiles.forEach(function (t) { mustReach.push(t); }); });
    for (let i = 0; i < mustReach.length; i++) if (!seen0[mustReach[i][0] + ',' + mustReach[i][1]]) return null;
    return { g: g, placed: placed, gates: gates, gx: gx, hx: hx, hy: hy, hw: hw, dx0: dx0, seen: seen0, theme: theme, road: road, nearDoor: nearDoor, set: set, get: get, reach: reach, isSolid: isSolidCh };
  }

  function relayout(id) {
    const m = M[id]; if (!m || m.laidOut || !m.tiles || !m.warps) return false;
    if (SKIP.test(m.name || '') && id !== 'guandu') return false;
    const hflat = m.warps.filter(function (w) { return !BACK(m, w); }), hmap = {}, houses = [];
    hflat.forEach(function (w) { const k = w.to + '|' + w.tx + '|' + w.ty; if (!(k in hmap)) { hmap[k] = houses.length; houses.push([]); } houses[hmap[k]].push(w); });
    const back = m.warps.filter(function (w) { return BACK(m, w); });
    if (!houses.length || !back.length) return false;
    const groups = [], gk = {};
    back.forEach(function (w) { const k = JSON.stringify([w.to, w.tx, w.ty, w.need, w.deny, w.dir]); if (!(k in gk)) { gk[k] = groups.length; groups.push(w); } });
    let L = null;
    for (let a = 0; a < 60 && !L; a++) {
      L = build(id, m, houses, groups, a);
      if (!L) continue;
      // 人物、告示、寶箱：放在街邊的空地，放完仍要全部走得到
      const blocked = {}, put = [];
      const things = (m.npcs || []).concat((m.objects || []), (m.signs || []));
      const rnd = mkRng(hash(id) + 99 + a);
      const cand = []; for (let y = 3; y < H - 3; y++) for (let x = 2; x < W - 2; x++) { const ch = L.g[y][x]; if ((ch === '0' || ch === '.') && L.seen[x + ',' + y] && !L.nearDoor(x, y) && !(Math.abs(x - L.gx) <= 1 && y >= H - 5)) cand.push([x, y, ch === '0' ? 0 : 1]); }
      for (let i = cand.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); const t = cand[i]; cand[i] = cand[j]; cand[j] = t; }
      let ok = true; const used = {};
      for (let i = 0; i < things.length && ok; i++) {
        let done = false;
        for (let c = 0; c < cand.length && !done; c++) {
          const p = cand[c], k = p[0] + ',' + p[1];
          if (used[k]) continue;
          let adj = false; for (let dx = -1; dx <= 1 && !adj; dx++) for (let dy = -1; dy <= 1; dy++) if ((dx || dy) && used[(p[0] + dx) + ',' + (p[1] + dy)]) { adj = true; break; }
          if (adj) continue;
          const nb = Object.assign({}, blocked); nb[k] = 1;
          const sn = L.reach(nb); let all = true;
          for (let q = 0; q < L.placed.length; q++) if (!sn[L.placed[q].fx + ',' + L.placed[q].fy]) { all = false; break; }
          if (all) for (let q = 0; q < L.gates.length; q++) L.gates[q].tiles.forEach(function (t) { if (!sn[t[0] + ',' + t[1]]) all = false; });
          if (!sn[L.dx0 + ',' + (L.hy + 4)] || !all) continue;
          // 周圍至少還有一格能走（人才站得進去互動）
          let open = 0; [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(function (d) { if (sn[(p[0] + d[0]) + ',' + (p[1] + d[1])]) open++; });
          if (!open) continue;
          blocked[k] = 1; used[k] = 1; put.push(p); done = true;
        }
        if (!done) ok = false;
      }
      if (!ok) { L = null; continue; }
      L.put = put; L.things = things;
    }
    if (!L) { console.warn('town_layout: 無法重排', id); return false; }
    // ---- 寫回
    m.tiles = L.g.map(function (r) { return r.join(''); });
    L.things.forEach(function (t, i) { t.x = L.put[i][0]; t.y = L.put[i][1]; });
    const warps = [];
    groups.forEach(function (w0, gi) {
      const gt = L.gates[Math.min(gi, L.gates.length - 1)];
      gt.tiles.forEach(function (t) { const w = Object.assign({}, w0); w.x = t[0]; w.y = t[1]; warps.push(w); });
    });
    houses.forEach(function (ws, i) {
      const p = L.placed[i];
      ws.forEach(function (w0, q) { const w = Object.assign({}, w0); w.x = p.x + q; w.y = p.y; w.dir = 'up'; warps.push(w); });
      const inner = M[ws[0].to]; if (inner) (inner.warps || []).forEach(function (iw) { if (iw.to === id) { iw.tx = p.fx; iw.ty = p.fy; iw.dir = 'down'; } });
    });
    // 內政屋（官府）室內
    const hid = id + '_hall', fl = FLAVOR[hash(id) % FLAVOR.length];
    const hrows = ['################', '#XB__________BX#', '#______________#', '#______________#', '#______________#', '#______________#', '#______________#', '#______________#', '#X____________X#', '#######DD#######'];
    D.dialogue[hid + '_a'] = [{ speaker: '太守', text: '這裡是' + m.name + '的官府。亂世之中，百姓能安穩過一天，就是官府的本分。' }];
    D.dialogue[hid + '_b'] = [{ speaker: '書吏', text: fl }];
    D.dialogue[hid + '_c'] = [{ speaker: '衛兵', text: '大人正在處理公務，閒雜人等請不要亂動公文。' }];
    M[hid] = { name: m.name + '・官府', battleBg: 'grass', home: m.home, tiles: hrows, start: { x: 7, y: 8, dir: 'up' }, events: [],
      warps: [{ x: 7, y: 9, to: id, tx: L.dx0, ty: L.hy + 4, dir: 'down' }, { x: 8, y: 9, to: id, tx: L.dx0 + 1, ty: L.hy + 4, dir: 'down' }],
      npcs: [{ id: hid + '_n0', name: '太守', sprite: 6, x: 7, y: 2, dir: 'down', dialogue: hid + '_a' }, { id: hid + '_n1', name: '書吏', sprite: 4, x: 3, y: 4, dir: 'right', dialogue: hid + '_b' }, { id: hid + '_n2', name: '衛兵', sprite: 9, x: 11, y: 6, dir: 'left', dialogue: hid + '_c' }], objects: [] };
    [0, 1].forEach(function (i) { warps.push({ x: L.dx0 + i, y: L.hy + 3, to: hid, tx: 7 + i, ty: 8, dir: 'up' }); });
    m.warps = warps; m.start = { x: L.gx, y: H - 3, dir: 'up' }; m.laidOut = true; m.hallDoor = { x: L.dx0, y: L.hy + 3 };
    // 從別的地圖（大地圖、其他地點）進這座城，一律從南門進
    Object.keys(M).forEach(function (mid) {
      if (mid === id || mid === hid) return;
      const o = M[mid]; if (!o || !o.warps) return;
      const own = houses.some(function (h) { return h[0].to === mid; });
      if (own) return;
      o.warps.forEach(function (w) { if (w.to === id) { w.tx = L.gx; w.ty = H - 3; w.dir = 'up'; } });
    });
    return true;
  }
  const done = {}, fails = [];
  D.townIds.forEach(function (id) { if (done[id]) return; done[id] = 1; if (M[id] && !M[id].laidOut) { try { relayout(id); } catch (e) { fails.push(id + ':' + e.message); } } });
  D.townLayoutFails = fails;
  // 支線任務資料裡記的人物、寶箱座標，跟著新位置更新
  (D.sideQuests || []).forEach(function (q) {
    const gm = M[q.giver], n = gm && (gm.npcs || []).find(function (x) { return x.id === q.id + '_giver'; });
    if (n && q.npc) { q.npc.x = n.x; q.npc.y = n.y; }
    const cm = q.chest && M[q.chest.map], c = cm && (cm.objects || []).find(function (x) { return x.id === q.chest.id; });
    if (c) { q.chest.x = c.x; q.chest.y = c.y; }
  });
  // 店家招牌重新計算（門換了位置）＋ 內政屋招牌
  if (D.buildDoorLabels) D.buildDoorLabels();
  Object.keys(M).forEach(function (id) { const m = M[id]; if (m.hallDoor) (D.doorLabels[id] = D.doorLabels[id] || []).push({ x: m.hallDoor.x, y: m.hallDoor.y, text: '官府' }); });
})();
