// 第九章「南郡與荊南」（批次1）：周瑜攻南郡（牛金、曹仁）→ 孔明趁虛取南郡、荊州、襄陽（演義）→ 周瑜箭瘡迸裂（一氣周瑜）。
// 標示：周瑜中箭詐死、曹仁夜襲中伏、諸葛亮用兵符奪城、周瑜被氣得箭瘡迸裂＝《三國演義》；周瑜攻南郡、被流矢射中右脅、曹仁一年後棄城＝《三國志》。
// 荊南四郡（黃忠、魏延）、甘露寺招親與孫尚香、三氣周瑜與周瑜之死留給批次 2、3。
(function () {
  const D = window.DATA, B = D.battle, EN = B.enemies, E = D.equipment, S = D.dialogue, nm = D.maps;
  const T = function (p, f, m, s) { return { plain: p, forest: f, mountain: m, sea: s }; };

  // ================= 通往第九章的關門（世界8 → 世界9） =================
  (function () {
    const w8 = nm.world8, y = 24, x8 = 62, solidCh = 'qkpejulrCKVGQP';
    for (let x = 44; x < x8; x++) { const ch = w8.tiles[y][x]; if (solidCh.indexOf(ch) < 0 && 'gYM~Ta,.'.indexOf(ch) >= 0) w8.tiles[y] = w8.tiles[y].slice(0, x) + ',' + w8.tiles[y].slice(x + 1); }
    for (let dy = -1; dy <= 1; dy += 2) { const ch = w8.tiles[y + dy][x8]; if (solidCh.indexOf(ch) < 0) w8.tiles[y + dy] = w8.tiles[y + dy].slice(0, x8) + 'Q' + w8.tiles[y + dy].slice(x8 + 1); }
    w8.tiles[y] = w8.tiles[y].slice(0, x8) + 'P' + w8.tiles[y].slice(x8 + 1);
    w8.warps.push({ x: x8, y: y, to: 'world9', tx: 3, ty: 24, dir: 'right', need: 'ch8_win', deny: 'ch9_sealed' });
    nm.world9.warps.forEach(function (w) { if (w.to === 'world8') { w.tx = x8 - 1; w.ty = y; } });
    S.ch9_sealed = [{ speaker: '', text: '大地圖東邊的大路，通往荊南與公安。赤壁的戰事收尾之前，孫劉兩家還沒有談好下一步，這條路暫時走不通。' }];
  })();
  Object.assign(D.worldBackfill, { gongan: 'ch8_win', nanjun: 'ch9_go', wuling: 'ch9_nj_done', lingling: 'ch9_nj_done', changsha: 'ch9_nj_done', guiyang: 'ch9_nj_done' });

  // ================= 敵將 =================
  // [id, 名, 稱號, 兵種, 武器, 敵圖, 兵力, 攻, 守, 速, 經驗, 金, 智, 統, 說明, 歷史六項[武,智,統,速,運,守]]
  const BOSS = [
    ['niujin', '牛金', '曹軍猛將・先鋒', '武將', '槍', 52, 40000, 226, 128, 24, 20800, 14200, 26, 52, '曹仁帳下的猛將，後來在曹魏當了很久的老將。據說他一個人能衝破數百人的包圍，是曹仁最倚重的突擊手。', [214, 60, 160, 150, 120, 150]],
    ['caoren9', '曹仁', '征南將軍・南郡守將', '武將', '槍', 60, 20000, 226, 142, 21, 24000, 16000, 50, 66, '曹操的堂弟，守南郡一年多。周瑜、孫權圍了他一年，他守住了城。最後是曹操下令，讓他棄城北歸。', [215, 134, 200, 150, 140, 205]],
    ['caohong9', '曹洪', '曹軍猛將・夜襲副將', '武將', '刀', 12, 16000, 214, 126, 22, 21000, 14400, 34, 56, '曹操的族弟，當年曾經把自己的馬讓給曹操逃命。為人吝嗇，卻有救命之恩。南郡的夜襲，是他和曹仁一起設計的。', [200, 80, 150, 140, 150, 140]]
  ];
  BOSS.forEach(function (b) {
    EN[b[0]] = { name: b[1], terrain: T('A', 'B', 'B', 'C'), int: b[12], lead: b[13], luck: 9, title: b[2], cls: b[3], weapon: b[4], desc: b[14], hp: b[6], atk: b[7], def: b[8], spd: b[9], exp: b[10], gold: b[11], sprite: b[5], boss: true, ai: 'boss' };
    EN[b[0]].hist = { atk: b[15][0], int: b[15][1], lead: b[15][2], spd: b[15][3], luck: b[15][4], grd: b[15][5] };
    D.histSix = D.histSix || {}; if (b[0] !== 'caoren9') D.histSix[b[1]] = b[15].slice();
    D.terrainHome[b[0]] = 'plain'; D.applyTerrain(b[0], EN[b[0]], true);
  });
  B.groups.c9boss1 = [['niujin', 'yan_cav', 'cao_vet', 'jing_soldier', 'jing_archer']];
  B.groups.c9boss2 = [['caoren9', 'caohong9', 'yan_cav', 'cao_vet', 'jing_archer']];
  E.niujin_spear = { name: '牛金突擊槍', slot: 'weapon', wtype: '槍', mods: { pow: 112, spd: 2 }, price: 0, desc: '牛金的長槍，槍桿比一般的粗，是為了在亂軍中硬撞用的。' };
  E.tiger_tally = { name: '虎符', slot: 'charm', mods: { lead: 9, luck: 6, int: 4 }, price: 0, desc: '陳矯手裡的調兵虎符。孔明拿著它，一句話就騙開了三座城門。' };
  E.nj_cloak = { name: '南郡披風', slot: 'armor', mods: { def: 50, lead: 3, luck: 3 }, price: 0, desc: '曹仁棄城時留在城樓上的披風，布料很好，邊角被箭燒了一個小洞。' };
  D.drops.niujin = ['niujin_spear', 1.0]; D.drops.caoren9 = ['nj_cloak', 1.0];

  // ================= 戰場地圖（世界9上的兩個地點） =================
  const solid = {}; D.solidTiles.forEach(function (t) { solid[t] = 1; });
  const walk = function (m, x, y) { const ch = (m.tiles[y] || '')[x]; return ch !== undefined && !solid[D.legend[ch]]; };
  const w9 = nm.world9;
  const reachSet = (function () {
    const seen = new Set([w9.start.x + ',' + w9.start.y]), q = [[w9.start.x, w9.start.y]];
    while (q.length) { const c = q.shift(); [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(function (d) { const nx = c[0] + d[0], ny = c[1] + d[1], k = nx + ',' + ny; if (!seen.has(k) && walk(w9, nx, ny)) { seen.add(k); q.push([nx, ny]); } }); }
    return seen;
  })();
  const setTile = function (x, y, ch) { w9.tiles[y] = w9.tiles[y].slice(0, x) + ch + w9.tiles[y].slice(x + 1); };
  const placeGate = function (hx, hy) {
    let best = null;
    reachSet.forEach(function (k) {
      const p = k.split(','), x = +p[0], y = +p[1];
      if (w9.tiles[y][x] !== 'g' || !reachSet.has(x + ',' + (y + 1)) || w9.tiles[y + 1][x] === undefined) return;
      if (w9.warps.some(function (w) { return Math.abs(w.x - x) + Math.abs(w.y - y) < 4; })) return;
      const d = Math.abs(x - hx) + Math.abs(y - hy);
      if (!best || d < best.d) best = { x: x, y: y, d: d };
    });
    if (!best) throw new Error('no gate spot near ' + hx + ',' + hy);
    setTile(best.x, best.y, 'C'); if (w9.tiles[best.y + 1][best.x] === 'g') setTile(best.x, best.y + 1, ',');
    return best;
  };
  const fieldRows = function (decor) {
    const rows = ['TTTTTTTTTTTTTTTTTTTTTTTT'];
    for (let y = 1; y < 19; y++) rows.push('T' + '.'.repeat(22) + 'T');
    rows.push('TT,,TTTTTTTTTTTTTTTTTTTT');
    decor.forEach(function (d) { rows[d[1]] = rows[d[1]].slice(0, d[0]) + d[2] + rows[d[1]].slice(d[0] + 1); });
    for (let x = 1; x < 23; x++) { if (rows[9][x] === '.') rows[9] = rows[9].slice(0, x) + ',' + rows[9].slice(x + 1); }
    return rows;
  };
  const FIELDS = {
    nanjun_out: { name: '南郡城外', hint: [18, 14], flag: 'ch9_go', bg: 'grass', decor: [[4, 3, 'f'], [18, 3, 'f'], [3, 12, 'X'], [20, 12, 'X'], [11, 15, 'f'], [9, 5, 'X'], [14, 5, 'X']] },
    nanjun_night: { name: '南郡・夜襲', hint: [10, 16], flag: 'ch9_nj1_down', bg: 'grass', decor: [[5, 3, 'f'], [17, 3, 'f'], [3, 8, 'X'], [20, 8, 'X'], [6, 14, 'f'], [16, 14, 'f'], [11, 4, 'X'], [11, 15, 'X']] }
  };
  Object.keys(FIELDS).forEach(function (id) {
    const f = FIELDS[id], g = placeGate(f.hint[0], f.hint[1]);
    nm[id] = { name: f.name, battleBg: f.bg, home: { map: 'world9' }, tiles: fieldRows(f.decor), start: { x: 2, y: 18, dir: 'up' },
      warps: [{ x: 2, y: 19, to: 'world9', tx: g.x, ty: g.y + 1, dir: 'down' }, { x: 3, y: 19, to: 'world9', tx: g.x, ty: g.y + 1, dir: 'down' }], npcs: [], objects: [] };
    w9.warps.push({ x: g.x, y: g.y, to: id, tx: 2, ty: 18, dir: 'up', need: 'seen_' + id, deny: 'world_unknown', bx: g.x, by: g.y + 1 });
    D.townIds.push(id); D.worldTowns[id] = { x: g.x, y: g.y, world: 'world9' };
    D.worldBackfill[id] = f.flag;
  });

  const L = function (key, lines) { S[key] = lines; };
  const N = function (map, id, name, sprite, x, y, dir, extra) { nm[map].npcs.push(Object.assign({ id: id, name: name, sprite: sprite, x: x, y: y, dir: dir || 'down', dialogue: id }, extra || {})); };
  // 城鎮裡放 NPC：沿用批次1的找空位法
  const blockedOf = function (m) { const b = {}; (m.npcs || []).forEach(function (n) { b[n.x + ',' + n.y] = 1; }); (m.warps || []).forEach(function (w) { b[w.x + ',' + w.y] = 1; }); (m.objects || []).forEach(function (o) { b[o.x + ',' + o.y] = 1; }); return b; };
  const spotNear = function (mapId, hx, hy) {
    const m = nm[mapId], bl = blockedOf(m), seen = new Set([m.start.x + ',' + m.start.y]), q = [[m.start.x, m.start.y]], cand = [];
    while (q.length) { const c = q.shift(); cand.push(c); [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(function (d) { const nx = c[0] + d[0], ny = c[1] + d[1], k = nx + ',' + ny; if (!seen.has(k) && walk(m, nx, ny) && !bl[k]) { seen.add(k); q.push([nx, ny]); } }); }
    let best = null;
    cand.forEach(function (c) {
      const ch = m.tiles[c[1]][c[0]]; if (ch !== 'g' && ch !== ',' && ch !== '.') return;
      for (const d of [[1, 0], [-1, 0], [0, 1], [0, -1]]) if (!walk(m, c[0] + d[0], c[1] + d[1]) || bl[(c[0] + d[0]) + ',' + (c[1] + d[1])]) return;
      if (Object.keys(bl).some(function (k) { const p = k.split(','); return Math.abs(+p[0] - c[0]) + Math.abs(+p[1] - c[1]) < 3; })) return;
      const dd = Math.abs(c[0] - hx) + Math.abs(c[1] - hy); if (!best || dd < best.d) best = { x: c[0], y: c[1], d: dd };
    });
    if (!best) throw new Error('no spot ' + mapId);
    return best;
  };
  const P = function (map, id, name, sprite, hx, hy, dir, extra) { const sp = spotNear(map, hx, hy); N(map, id, name, sprite, sp.x, sp.y, dir, extra); };
  const npcOf = function (map, id) { return nm[map].npcs.find(function (n) { return n.id === id; }); };

  // ================= 房屋（每城五間：客棧＋武器＋防具＋雜貨＋民宅） =================
  const SAY = {
    weapon: function (who, shop) { return [{ speaker: who, text: '這裡是' + shop + '，兵器都是新打的。想打勝仗，先換把好傢伙。', choices: [{ label: '看看', act: { shop: '$' } }, { label: '不用了' }] }]; },
    armor: function (who, shop) { return [{ speaker: who, text: '這裡是' + shop + '，甲冑靴帽都有。穿好一點，被砍的時候至少體面。', choices: [{ label: '看看', act: { shop: '$' } }, { label: '不用了' }] }]; },
    general: function (who, shop) { return [{ speaker: who, text: '這裡是' + shop + '，藥品和雜貨都有。多備幾包藥，保命用。', choices: [{ label: '看看', act: { shop: '$' } }, { label: '不用了' }] }]; }
  };
  const defShop = function (town, kind, shopName, keeper) {
    const id = town + '_' + kind;
    D.shopKinds[id] = kind; D.shopNames[id] = shopName;
    D.shops[id] = kind === 'weapon' ? D.shops.xiangyang7_weapon : kind === 'armor' ? D.shops.xiangyang7_armor : D.shops.medic4;
    S['shop_' + id] = SAY[kind](keeper, shopName).map(function (l) { return JSON.parse(JSON.stringify(l).replace('"$"', JSON.stringify(id))); });
    return id;
  };
  const innLines = function (who, hello) { return [{ speaker: who, text: hello, choices: [{ label: '住宿 30金', act: { rest: true } }, { label: '不住了' }] }]; };
  const SLOTS = [[3, 2]];
  const TOWNS9 = [
    ['nanjun', '南郡', 3400, '官署的矮櫃裡，是曹仁撤軍時沒帶走的一袋軍餉。', '小吏', ['小吏：南郡是荊州的門戶，曹仁守了一年，周瑜打了一年。', '小吏：城裡的糧食快吃光了，聽說連城牆上的草都有人煮來吃。']],
    ['gongan', '公安', 3200, '縣衙的矮櫃裡，是劉備軍剛到時，百姓湊的一小袋米錢。', '縣吏', ['縣吏：公安原名油江口，劉皇叔來了以後，才改叫公安。', '縣吏：皇叔說，公安的意思，就是「公家安定」。……我們還在努力。']],
    ['wuling', '武陵', 3000, '郡府偏廳的矮櫃，放著太守的一袋盤纏。', '郡吏', ['郡吏：武陵是山地，夏天悶熱，冬天陰冷。太守金旋說，守這個郡，比守著一鍋湯還累。', '郡吏：聽說劉皇叔要來荊南，大家有的怕，有的盼。']],
    ['lingling', '零陵', 3000, '郡府書房的矮櫃，放著太守的幾卷舊書和一小袋錢。', '郡吏', ['郡吏：零陵太守劉度，是個謹慎的人。他說，打不過就不要打，……結果每次都真的打不過。', '郡吏：零陵有一座山，叫九嶷山，傳說是舜帝葬的地方。']],
    ['changsha', '長沙', 3600, '太守府偏廳的矮櫃，放著韓玄留下的一袋銅錢。', '府吏', ['府吏：長沙太守韓玄，性子急，是個容易生氣的人。', '府吏：城裡有位老將軍，叫黃忠，箭術好，卻不太受重用。……唉。']],
    ['guiyang', '桂陽', 3000, '郡府矮櫃，放著太守趙範的一袋盤纏。', '郡吏', ['郡吏：桂陽太守趙範，膽子小，聽說劉皇叔軍隊要來，已經在考慮投降了。', '郡吏：桂陽的鐵礦很有名，可惜被人挖了這麼多年，也快挖光了。']]
  ];
  const HOUSES = {};
  TOWNS9.forEach(function (t) {
    HOUSES[t[0]] = [
      { name: t[1] + '官署', size: 'big', chest: { id: 'h9_' + t[0] + '_a', gold: t[2], item: { herb3: 3, tonic3: 3 }, msg: t[3] }, npc: { name: t[4], sprite: 6, lines: t[5] } },
      { kind: 'inn', id: 'inn', name: t[1] + '客棧', keeper: '掌櫃', sprite: 4, hello: t[1] + '客棧，近來住的都是各路人馬。住一晚吧。' },
      { kind: 'weapon', name: t[1] + '武器店', keeper: '鐵匠', sprite: 11 },
      { kind: 'armor', name: t[1] + '防具店', keeper: '甲冑匠', sprite: 8 },
      { kind: 'general', name: t[1] + '雜貨店', keeper: '掌櫃', sprite: 4 }
    ];
  });
  Object.keys(HOUSES).forEach(function (town) {
    const tm = nm[town], doors = D.ch9Doors[town];
    HOUSES[town].forEach(function (h, i) {
      const dr = doors[i], ds = Array.isArray(dr[0]) ? dr : [dr];
      const big = h.size === 'big' || h.kind, w = big ? 12 : 10, ht = 7, dx = Math.floor(w / 2) - 1, id = town + '_' + (h.id || 'h' + i);
      const rows = [];
      for (let y = 0; y < ht; y++) { let r = ''; for (let x = 0; x < w; x++) r += (y === 0 || x === 0 || x === w - 1 || y === ht - 1) ? '#' : '_'; rows.push(r); }
      const put = function (x, y, ch) { rows[y] = rows[y].slice(0, x) + ch + rows[y].slice(x + 1); };
      put(1, 1, 'X'); put(2, 1, 'B'); put(1, 5, 'B'); if (big) put(w - 2, 5, 'X');
      put(dx, ht - 1, 'D'); if (ds.length > 1) put(dx + 1, ht - 1, 'D');
      const npcs = [], objects = [];
      if (h.kind) {
        let dlg;
        if (h.kind === 'inn') { dlg = 'inn_' + id; S[dlg] = innLines(h.keeper, h.hello); }
        else dlg = 'shop_' + defShop(town, h.kind, h.name, h.keeper);
        npcs.push({ id: id + '_keeper', name: h.keeper, sprite: h.sprite, x: 4, y: 2, dir: 'down', dialogue: dlg, alts: [] });
      } else {
        const n = h.npc, key = 'h9_' + town + '_' + i + '_0_0';
        S[key] = n.lines.map(function (t) { const m = /^([^：]{1,8})：(.*)$/.exec(t); return { speaker: m ? m[1] : n.name, text: m ? m[2] : t }; });
        npcs.push({ id: id + '_n0', name: n.name, sprite: n.sprite, x: SLOTS[0][0] + (big ? 1 : 0), y: SLOTS[0][1], dir: 'down', dialogue: key, alts: [] });
        if (h.chest) objects.push(Object.assign({ type: 'chest', x: w - 2, y: 1 }, h.chest));
      }
      nm[id] = { name: h.name, tiles: rows, start: { x: dx, y: ht - 2, dir: 'up' },
        warps: [{ x: dx, y: ht - 1, to: town, tx: ds[0][0], ty: ds[0][1] + 1, dir: 'down' }].concat(ds.length > 1 ? [{ x: dx + 1, y: ht - 1, to: town, tx: ds[1][0], ty: ds[1][1] + 1, dir: 'down' }] : []),
        npcs: npcs, objects: objects };
      ds.forEach(function (d) { tm.warps.push({ x: d[0], y: d[1], to: id, tx: dx, ty: ht - 2, dir: 'up' }); });
    });
  });

  // ================= 公安：孫劉兩家各打各的 =================
  P('gongan', 'ga_sunqian', '孫乾', 10, 12, 10, 'down', { dialogue: 'c9_sq', showIf: 'ch8_win', hideIf: 'ch9_go' });
  L('c9_sq', [
    { speaker: '孫乾', text: '主公、軍師，周都督已率兵攻南郡，曹仁據城堅守，雙方打了一個多月了。' },
    { speaker: '諸葛亮', text: '周瑜與曹仁兩敗俱傷，南郡的守軍早已疲憊。……我們不必動一兵一卒，只要等周瑜打完，就能接手。' },
    { speaker: '劉備', text: '先生，這樣做，會不會對不起周都督？' },
    { speaker: '諸葛亮', text: '主公，周瑜若能攻下南郡，亮不敢取；若他攻不下，亮再取不遲。……不過，亮想先去看看戰局。' },
    { speaker: '諸葛貓妖', text: '（……喵。這是演義的邏輯：孔明對周瑜說，「都督先取，取不下，我再取」。實際上，歷史是：周瑜圍南郡一年，曹仁最後棄城。劉備那邊先佔了荊南四郡，劉備與孫權兩家，還在互相提防。）', set: { ch9_go: true } },
    { speaker: '', text: '【第九章開始。目標：前往大地圖上的「南郡城外」，觀察周瑜與曹仁的戰局。】' }
  ]);
  L('c9_sq_after', [{ speaker: '孫乾', text: '皇叔去南郡看戰局了。……希望都督不要太生氣。' }]);
  npcOf('gongan', 'ga_sunqian').alts = [{ flag: 'ch9_go', dialogue: 'c9_sq_after' }];
  npcOf('gongan', 'ga_sunqian').hideIf = undefined;
  P('gongan', 'ga_soldier', '劉備軍士兵', 7, 16, 12, 'right', { dialogue: 'c9_gs', showIf: 'ch8_win' });
  L('c9_gs', [{ speaker: '士兵', text: '皇叔把大營扎在公安。……聽說都督在南郡被曹仁的弩箭射中了。軍師說，他在裝死。我覺得，那不太像裝的。' }]);

  // ================= 南郡城外：周瑜中箭、牛金突襲 =================
  N('nanjun_out', 'nj_zhouyu', '周瑜', 80, 11, 7, 'down', { dialogue: 'c9_zy1', showIf: 'ch9_go', hideIf: 'ch9_nj1_down' });
  L('c9_zy1', [
    { speaker: '', text: '南郡城外，東吳大軍的營盤連綿數里。主帳外，一名傳令兵匆匆來回，神色慌張。' },
    { speaker: '周瑜', text: '孔明先生，來得正好。……瑜今日親自到陣前，要引曹仁出城交戰。' },
    { speaker: '諸葛亮', text: '都督，曹仁手下有牛金這員猛將，不可輕敵。' },
    { speaker: '周瑜', text: '無妨。瑜自有分寸。……（突然，城頭一支冷箭射來，正中右脅）……！' },
    { speaker: '', text: '周瑜從馬上栽下。眾將大驚，連忙護著他退回營中。城上，曹仁大笑，命牛金率軍衝出城來。' },
    { speaker: '諸葛貓妖', text: '（……喵。這一箭，是《三國志》真的有的：周瑜攻南郡，被流矢射中右脅，傷勢很重。他後來是帶傷巡營，才穩住了軍心。「詐死誘敵」是演義加上去的。）' },
    { speaker: '牛金', text: '都督已死！殺進去，吳軍必亂！', act: { battle: 'c9boss1', flag: 'ch9_nj1_down', after: 'c9_zy1_after' } }
  ]);
  L('c9_zy1_after', [
    { speaker: '', text: '牛金被擊退，退回城中。可是吳軍營中，哀聲四起，軍旗全換成白色，號炮聲停了。' },
    { speaker: '魯肅', text: '軍師，都督他……（壓低聲音）他讓我們傳出消息，說他已經死了。……曹仁夜裡，一定會來劫營。' },
    { speaker: '諸葛亮', text: '好計。（微笑）亮陪都督，演完這齣戲。' },
    { speaker: '', text: '【周瑜詐死。目標：前往「南郡・夜襲」，迎擊曹仁的劫營。】' }
  ]);

  // ================= 南郡夜襲：曹仁中伏 =================
  N('nanjun_night', 'nj_caoren', '曹仁', 60, 11, 6, 'down', { dialogue: 'c9_cr', showIf: 'ch9_nj1_down', hideIf: 'ch9_nj2_down' });
  L('c9_cr', [
    { speaker: '', text: '三更時分，南郡城門無聲地打開。曹仁率領大軍，悄悄地、悄悄地，摸向吳軍的營盤。營中空無一人。' },
    { speaker: '曹洪', text: '兄長，營中怎麼一個人都沒有？……中計了！' },
    { speaker: '曹仁', text: '……退！' },
    { speaker: '', text: '四面一聲炮響，伏兵盡出。周瑜身披戰甲，立於高處，哪裡有半點受傷的樣子。' },
    { speaker: '周瑜', text: '曹仁！你中了我的計了！（咳了一聲，捂住傷口）……繼續打！' },
    { speaker: '諸葛貓妖', text: '（……喵。他的傷口，一定又裂開了。）', act: { battle: 'c9boss2', flag: 'ch9_nj2_down', after: 'c9_cr_after' } }
  ]);
  L('c9_cr_after', [
    { speaker: '', text: '曹仁、曹洪大敗，奔回南郡。……可是當他們來到城下，城頭上換成了另一面旗，旗上寫著一個大大的「趙」字。' },
    { speaker: '趙雲', text: '曹將軍！常山趙子龍，奉軍師之命，在此等候多時了！' },
    { speaker: '曹仁', text: '……什麼！南郡……南郡怎麼被你們佔了！' },
    { speaker: '諸葛貓妖', text: '（……喵。這是演義的橋段。孔明用陳矯的兵符，詐稱曹仁求救，騙出守軍，趁空取了南郡；又用同樣的辦法，讓張飛取荊州、關羽取襄陽。三城，一夜之間易手。）', set: { ch9_nj2_down: true } },
    { speaker: '', text: '【曹仁敗走襄陽。南郡城頭，已是劉備軍的旗幟。目標：前往「南郡」城，見周瑜。】', set: { ch9_nj_win: true } }
  ]);
  L('c9_cr_after2', [{ speaker: '曹仁', text: '……（失魂落魄）我守了一年，一夜之間，連城都沒了。' }]);
  npcOf('nanjun_night', 'nj_caoren').alts = [{ flag: 'ch9_nj2_down', dialogue: 'c9_cr_after2' }];
  npcOf('nanjun_night', 'nj_caoren').hideIf = undefined; npcOf('nanjun_night', 'nj_caoren').showIf = 'ch9_nj1_down';

  // ================= 南郡城：趙雲、周瑜、一氣 =================
  P('nanjun', 'nj_zhaoyun', '趙雲', 78, 13, 14, 'down', { dialogue: 'c9_zyun', showIf: 'ch9_nj_win' });
  L('c9_zyun', [
    { speaker: '趙雲', text: '軍師，南郡城防已經接手。……城裡的百姓，沒有受驚嚇，糧倉也沒動。' },
    { speaker: '諸葛亮', text: '子龍辛苦了。……周都督那邊，只怕還要鬧一鬧。' }
  ]);
  P('nanjun', 'nj_zhouyu', '周瑜', 80, 13, 20, 'down', { dialogue: 'c9_zy2', showIf: 'ch9_nj_win', hideIf: 'ch9_nj_done' });
  L('c9_zy2', [
    { speaker: '', text: '南郡城下，一名東吳將士騎馬奔來，滿臉通紅。他身後，是一隊吳軍，正向城門逼近。' },
    { speaker: '周瑜', text: '孔明先生！瑜在這裡打了一年，傷也傷了，兵也折了，……南郡卻被你們占了！這是什麼道理！' },
    { speaker: '諸葛亮', text: '都督息怒。亮是以為，都督攻不下南郡，才替都督分憂。' },
    { speaker: '周瑜', text: '你……你……（舉手指向諸葛亮，忽然大叫一聲，從馬上栽下，箭瘡迸裂）……' },
    { speaker: '魯肅', text: '都督！都督！（扶起周瑜）……軍醫！' },
    { speaker: '諸葛貓妖', text: '（……喵。「三氣周瑜」，這是第一氣。其實正史裡周瑜並沒有被孔明氣死。他死於巴丘，病逝，年僅三十六歲。演義為了讓孔明贏一點，把他寫得很小氣。）', set: { ch9_nj_done: true } },
    { speaker: '', text: '【周瑜箭瘡迸裂，被抬回營中。孫劉聯盟出現裂痕。荊南四郡、甘露寺招親，將在後續版本登場。】' }
  ]);
  L('c9_zy2_after', [{ speaker: '周瑜', text: '……（躺在床上）瑜總會好起來的。……下一次，一定要贏。' }]);
  npcOf('nanjun', 'nj_zhouyu').alts = [{ flag: 'ch9_nj_done', dialogue: 'c9_zy2_after' }];
  npcOf('nanjun', 'nj_zhouyu').hideIf = undefined;

  // ================= 主線任務 =================
  D.mainQuest.push(
    { done: 'ch9_go', title: '第九章：到公安見孫乾，商議南郡戰局', world: 'world9', to: 'gongan', where: '公安', hint: '赤壁勝利之後，從大地圖東邊走到荊南。公安是第一座城。' },
    { done: 'ch9_nj1_down', title: '前往「南郡城外」，周瑜中箭、牛金突襲', world: 'world9', to: 'nanjun_out', where: '南郡城外', hint: '在大地圖西北，南郡城的東邊。' },
    { done: 'ch9_nj2_down', title: '前往「南郡・夜襲」，迎擊曹仁', world: 'world9', to: 'nanjun_night', where: '南郡・夜襲', hint: '南郡城外西側。' },
    { done: 'ch9_nj_done', title: '進南郡城，見趙雲與周瑜', world: 'world9', to: 'nanjun', where: '南郡', hint: '周瑜在城中街上，趙雲在城內。' }
  );
  D.mainQuestEnd = '第九章前半（南郡之戰、一氣周瑜）已完成。荊南四郡、黃忠與魏延、甘露寺招親、三氣周瑜與周瑜之死，將在後續版本登場。';
})();
