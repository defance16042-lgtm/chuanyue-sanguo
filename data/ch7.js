// 第七章「長坂坡」（批次1）：趙雲歸隊 → 劉表病逝、劉琮降曹 → 襄陽閉門（蔡瑁） → 當陽。
// 地圖由 data/ch7world.js 產生（tools/build_ch7.py）。護民行軍、長坂坡三戰、漢津留給批次 2；村落、洞穴、山口留給批次 3。
(function () {
  const D = window.DATA, B = D.battle, E = D.equipment, S = D.dialogue, nm = D.maps;
  const T = function (p, f, m, s) { return { plain: p, forest: f, mountain: m, sea: s }; };

  // ================= 趙雲（核心隊員，長槍） =================
  const CH = {
    zhaoyun: { id: 'zhaoyun', name: '趙雲', sprite: 78, portrait: 195, zi: '子龍', title: '常山趙子龍・一身是膽', cls: '猛將', weapon: '槍', terrain: { plain: 'A', forest: 'B', mountain: 'B', sea: 'C' },
      hp: 190, tp: 10, atk: 24, int: 12, spd: 22, lead: 24, luck: 14, grd: 15, growth: { hp: 22, atk: 2.0, int: 0.6, spd: 1.2, lead: 1.0, luck: 0.8, grd: 1.0, tp: 0.9 },
      trait: { name: '一身是膽', desc: '武力 +3、速度 +2', mods: { atk: 3, spd: 2 } },
      bio: '常山真定人，先事公孫瓚，後歸劉備，一生謹慎而勇猛。長坂坡單騎救主，懷抱幼主阿斗殺出重圍，劉備說他「一身都是膽」。' }
  };
  D.terrainHome.zhaoyun = 'plain';
  Object.keys(CH).forEach(function (id) { D.characters[id] = CH[id]; D.applyTerrain(id, CH[id], true); });
  const SK = B.skills;
  SK.zy_a = { name: '龍膽槍', tp: 3, kind: 'phys', target: 'one', power: 2.8, fx: 'thrust' };
  SK.zy_b = { name: '單騎救主', tp: 5, kind: 'buff', target: 'self', stat: 'spd', mult: 1.6, turns: 3, fx: 'wind', extra: { stat: 'atk', mult: 1.2 } };
  SK.zy_c = { name: '百鳥朝鳳槍', tp: 8, kind: 'phys', target: 'all', power: 1.3, fx: 'whirl' };
  SK.zy_d = { name: '七進七出', tp: 14, kind: 'phys', target: 'one', power: 0.85, fx: 'multithrust', hits: 7 };
  B.charSkills.zhaoyun = ['zy_a', [3, 'zy_b'], [6, 'zy_e'], [8, 'zy_c'], [12, 'zy_f'], [16, 'zy_d'], [20, 'zy_g'], [24, 'zy_h'], [28, 'zy_i']];
  SK.zy_e = { name: '常山龍吟', tp: 6, kind: 'debuff', target: 'all', stat: 'atk', mult: 0.7, turns: 3, fx: 'roar' };
  SK.zy_f = { name: '血染征袍', tp: 10, kind: 'phys', target: 'one', power: 4.6, fx: 'bloodslash', leech: 0.3 };
  SK.zy_g = { name: '一身是膽', tp: 12, kind: 'buff', target: 'allAlly', stat: 'atk', mult: 1.35, turns: 4, fx: 'up_r', extra: { stat: 'def', mult: 1.2 } };
  SK.zy_h = { name: '槍挑曹營', tp: 16, kind: 'phys', target: 'all', power: 2.0, fx: 'dragon' };
  SK.zy_i = { name: '青釭奪命', tp: 18, kind: 'phys', target: 'one', power: 6.5, fx: 'execute', lowBonus: 1.8 };
  B.advisorSkills.zhaoyun = [[1, 'adv_zhaoyun_a']];
  SK.adv_zhaoyun_a = { name: '常勝號令', tp: 6, kind: 'buff', target: 'allAlly', stat: 'spd', mult: 1.35, turns: 4, fx: 'wind' };

  // ================= 蔡瑁攔城 =================
  B.groups.c7boss1 = [['caimao', 'wenpin', 'liupan', 'huangzu', 'jing_archer']];

  // ================= 通往第七章的關門（世界6 → 世界7） =================
  (function () {
    const w6 = nm.world6, y = 24, x6 = 62;
    for (let x = 54; x < x6; x++) { const ch = w6.tiles[y][x]; if ('gYM~Ta,.'.indexOf(ch) >= 0) w6.tiles[y] = w6.tiles[y].slice(0, x) + ',' + w6.tiles[y].slice(x + 1); }
    w6.tiles[y] = w6.tiles[y].slice(0, x6) + 'P' + w6.tiles[y].slice(x6 + 1);
    w6.warps.push({ x: x6, y: y, to: 'world7', tx: 3, ty: 24, dir: 'right', need: 'ch7_council', deny: 'ch7_sealed' });
    S.ch7_sealed = [{ speaker: '', text: '大地圖東邊的大路，通往襄陽以南的荊州腹地。曹操的大軍還在北邊，劉備軍此刻得先回樊城，聽清楚荊州的消息再做打算。' }];
  })();
  Object.assign(D.worldBackfill, { xiangyang7: 'ch7_council', dangyang: 'ch7_council', jiangling: 'ch7_council' });

  // ================= 城鎮房屋 =================
  const W7 = ['yb_sword', 'yb_blade', 'yb_lance', 'yb_spear', 'yb_fan', 'fc_sword', 'fc_blade', 'fc_lance', 'fc_spear', 'fc_fan'];
  const A7 = ['cao_armor', 'xiang_helm', 'jing_boots', 'yb_jade', 'fc_armor', 'fc_helm', 'fc_boots', 'fc_charm', 'dragon_helm', 'guard_charm'];
  const SAY = {
    weapon: function (who, shop) { return [{ speaker: who, text: '這裡是' + shop + '，兵器都是新打的。想打勝仗，先換把好傢伙。', choices: [{ label: '看看', act: { shop: '$' } }, { label: '不用了' }] }]; },
    armor: function (who, shop) { return [{ speaker: who, text: '這裡是' + shop + '，甲冑靴帽都有。穿好一點，被砍的時候至少體面。', choices: [{ label: '看看', act: { shop: '$' } }, { label: '不用了' }] }]; },
    general: function (who, shop) { return [{ speaker: who, text: '這裡是' + shop + '，藥品和雜貨都有。多備幾包藥，保命用。', choices: [{ label: '看看', act: { shop: '$' } }, { label: '不用了' }] }]; }
  };
  const defShop = function (town, kind, shopName, keeper) {
    const id = town + '_' + kind;
    D.shopKinds[id] = kind; D.shopNames[id] = shopName;
    D.shops[id] = kind === 'weapon' ? W7 : kind === 'armor' ? A7 : D.shops.medic4;
    S['shop_' + id] = SAY[kind](keeper, shopName).map(function (l) { return JSON.parse(JSON.stringify(l).replace('"$"', JSON.stringify(id))); });
    return id;
  };
  const innLines = function (who, hello) { return [{ speaker: who, text: hello, choices: [{ label: '住宿 30金', act: { rest: true } }, { label: '不住了' }] }]; };
  const SLOTS = [[3, 2]];
  const HOUSES = {
    xiangyang7: [
      { name: '州牧府', size: 'big', chest: { id: 'h7_xy_a', gold: 2600, item: { herb3: 3, tonic3: 3 }, msg: '州牧府偏廳的矮櫃裡，有一袋沒來得及帶走的軍費。' },
        npc: { name: '府中書吏', sprite: 10, lines: ['書吏：主公……不，劉州牧上個月走了，府裡的印信還在，只是不知道該交給誰。', '書吏：蔡將軍說，印信要交給「安全的人」。我問誰是安全的人，他說，他。'] } },
      { kind: 'inn', id: 'inn', name: '襄陽客棧', keeper: '掌櫃', sprite: 4, hello: '襄陽客棧，這幾天客人少，大家都在看城門。住一晚吧，房間很安靜。' },
      { kind: 'weapon', name: '襄陽武器店', keeper: '鐵匠', sprite: 11 },
      { kind: 'armor', name: '襄陽防具店', keeper: '甲冑匠', sprite: 8 },
      { kind: 'general', name: '襄陽雜貨店', keeper: '掌櫃', sprite: 4 }
    ],
    dangyang: [
      { name: '當陽農家', size: 'small', chest: { id: 'h7_dy_a', gold: 1600, item: { herb3: 2, tonic3: 2 }, msg: '灶台旁的瓦罐裡，是一把乾糧和一小包碎銀。' },
        npc: { name: '農婦', sprite: 6, lines: ['農婦：聽說曹軍要來了。我家那口子說要留下守田，我說田可以再種，人沒了就沒了。', '農婦：他說他想想。……他想了三天了。'] } },
      { kind: 'inn', id: 'inn', name: '當陽客棧', keeper: '掌櫃', sprite: 4, hello: '當陽客棧，這陣子住客全是逃難的。你要住就快，晚了連馬廄都沒有。' },
      { kind: 'general', name: '當陽雜貨店', keeper: '掌櫃', sprite: 4 }
    ],
    jiangling: [
      { name: '江陵府', size: 'big', chest: { id: 'h7_jl_a', gold: 2800, item: { herb3: 3, tonic3: 3 }, msg: '江陵府庫房最上層的木箱，貼著「軍資」的封條。封條已經鬆了。' },
        npc: { name: '府庫官', sprite: 10, lines: ['庫官：江陵是荊州的糧倉，也是荊州的錢袋。誰拿到江陵，誰就拿到了半個荊州。', '庫官：所以曹操一定會來。這是算術，不是預言。'] } },
      { kind: 'inn', id: 'inn', name: '江陵客棧', keeper: '掌櫃', sprite: 4, hello: '江陵客棧，南來北往的客人都歇腳。住一晚吧，窗外看得見長江。' },
      { kind: 'weapon', name: '江陵武器店', keeper: '鐵匠', sprite: 11 },
      { kind: 'armor', name: '江陵防具店', keeper: '甲冑匠', sprite: 8 },
      { kind: 'general', name: '江陵雜貨店', keeper: '掌櫃', sprite: 4 }
    ]
  };
  Object.keys(HOUSES).forEach(function (town) {
    const tm = nm[town], doors = D.ch7Doors[town];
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
        const n = h.npc, key = 'h_' + town + '_' + i + '_0_0';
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

  // ================= 找空地放人 =================
  const solid = {}; D.solidTiles.forEach(function (t) { solid[t] = 1; });
  const walk = function (m, x, y) { const ch = (m.tiles[y] || '')[x]; return ch !== undefined && !solid[D.legend[ch]]; };
  const SOLIDOBJ = { chest: 1, torch: 1, bones: 1, statue: 1, tablet: 1, urn: 1, spring: 1, lever: 1, gate: 1, save: 1 };
  const blockedSet = function (m, withNpc) {
    const b = {};
    (m.objects || []).forEach(function (o) { if (SOLIDOBJ[o.type]) b[o.x + ',' + o.y] = 1; });
    if (withNpc) (m.npcs || []).forEach(function (n) { b[n.x + ',' + n.y] = 1; });
    return b;
  };
  const bfs = function (m, from, blocked) {
    const dist = {}; dist[from.x + ',' + from.y] = 0; const q = [[from.x, from.y]];
    while (q.length) {
      const c = q.shift();
      [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(function (d) {
        const nx = c[0] + d[0], ny = c[1] + d[1], key = nx + ',' + ny;
        if (dist[key] !== undefined || !walk(m, nx, ny) || blocked[key]) return;
        dist[key] = dist[c[0] + ',' + c[1]] + 1; q.push([nx, ny]);
      });
    }
    return dist;
  };
  const spotNear = function (mapId, hx, hy) {
    const m = nm[mapId], blocked = blockedSet(m, true), dist = bfs(m, m.start, blockedSet(m, false)), bad = [];
    (m.warps || []).forEach(function (w) { bad.push([w.x, w.y]); }); (m.npcs || []).forEach(function (n) { bad.push([n.x, n.y]); }); (m.objects || []).forEach(function (o) { bad.push([o.x, o.y]); });
    let best = null;
    Object.keys(dist).forEach(function (k) {
      const p = k.split(','), x = +p[0], y = +p[1], ch = m.tiles[y][x];
      if (ch !== 'g' && ch !== ',' && ch !== '.') return;
      for (const d of [[1, 0], [-1, 0], [0, 1], [0, -1]]) if (!walk(m, x + d[0], y + d[1]) || blocked[(x + d[0]) + ',' + (y + d[1])]) return;
      if (bad.some(function (b) { return Math.abs(b[0] - x) + Math.abs(b[1] - y) < 3; })) return;
      const dd = Math.abs(x - hx) + Math.abs(y - hy);
      if (!best || dd < best.d) best = { x: x, y: y, d: dd };
    });
    if (!best) throw new Error('no spot ' + mapId);
    return best;
  };
  const P = function (map, id, name, sprite, hx, hy, dir, extra) {
    const sp = spotNear(map, hx, hy);
    nm[map].npcs.push(Object.assign({ id: id, name: name, sprite: sprite, x: sp.x, y: sp.y, dir: dir || 'down', dialogue: id }, extra || {}));
  };
  const L = function (key, who, lines) { S[key] = lines.map(function (l) { return typeof l === 'string' ? { speaker: who, text: l } : l; }); };

  // ================= 樊城：趙雲歸隊、劉表病逝 =================
  P('fancheng', 'c7_zhaoyun', '趙雲', 78, 14, 12, 'down', { dialogue: 'c7_zy', showIf: 'ch6_end', hideIf: 'ch7_zy' });
  L('c7_zy', '趙雲', [
    { speaker: '', text: '樊城城門內，一位身披白袍、背著長槍的將軍，正在替一匹疲憊的戰馬刷毛。' },
    '主公！子龍奉軍師之命，守新野後路，如今新野大火已熄，特來歸隊。',
    { speaker: '劉備', text: '子龍！……辛苦你了。備這一路，最怕的就是看不見你。' },
    { speaker: '張飛', text: '趙將軍！俺老張就知道你沒事。上回在新野，你那一槍……' },
    { speaker: '關羽', text: '二哥我……歡迎子龍。' },
    '末將從公孫瓚將軍處追隨主公，已經十餘年。這十餘年裡，主公換過許多地方，子龍只記得一件事：不管主公在哪裡，子龍就在哪裡。',
    { speaker: '諸葛貓妖', text: '（……喵。趙子龍。演義裡他長坂坡七進七出，正史裡他只寫「雲身抱弱子，即後主也，保護甘夫人，即後主母也，皆得免難」。這段故事，我現在要親眼看。）', set: { ch7_zy: true }, act: { recruit: 'zhaoyun' } },
    { speaker: '', text: '【趙雲加入隊伍！目標：樊城的探子有急報。】' }
  ]);
  L('c7_zy_after', '趙雲', ['主公，槍在，人在。……貓先生，您要是累了，可以騎在馬背上，子龍牽馬。']);
  nm.fancheng.npcs[nm.fancheng.npcs.length - 1].alts = [{ flag: 'ch7_zy', dialogue: 'c7_zy_after' }];
  // 趙雲歸隊後留在樊城的台詞（只在尚未出發南下時出現），歸隊後 NPC 隱藏，這裡改成放一位急使
  P('fancheng', 'c7_envoy', '急使', 7, 11, 14, 'up', { dialogue: 'c7_news', showIf: 'ch7_zy', hideIf: 'ch7_council' });
  L('c7_news', '急使', [
    { speaker: '', text: '一個滿身塵土的急使衝進樊城，在街心跪倒，喘了好一陣才說得出話。' },
    '稟皇叔！荊州牧劉表……劉景升大人，八月病逝！',
    { speaker: '劉備', text: '……景升兄！' },
    '蔡瑁、張允、蒯越幾位大人，擁立次子劉琮繼位。……曹操的大軍已到宛城，劉琮大人，打算……獻荊州，降曹。',
    { speaker: '張飛', text: '什麼！劉表那老頭才剛閉眼，這些人就想把荊州賣了？大哥，俺去襄陽，把蔡瑁那小子……' },
    { speaker: '劉備', text: '三弟，不可。景升兄臨終前，曾想把荊州託付給備。備當時沒應，如今……' },
    { speaker: '諸葛亮', text: '主公，事到如今，攻襄陽，是奪人孤兒寡母之基；不攻，則曹軍一到，樊城無險可守。亮有一策：先南下襄陽，向劉琮陳明利害；若他肯聽，則同守荊州；若不肯聽，也要讓荊州百姓知道，主公來過。' },
    { speaker: '劉備', text: '……先生所言，備心領了。只是，若荊州百姓肯跟備走，備不能棄之不顧。' },
    { speaker: '趙雲', text: '主公仁厚，末將明白。……不過，帶著百姓走，路上不會太平。' },
    { speaker: '諸葛貓妖', text: '（……喵。歷史上，劉備帶著十餘萬百姓南下，一天只走十幾里。那是整部《三國》裡，最慢、也最重的一次行軍。）', set: { ch7_council: true } },
    { speaker: '', text: '【第七章　長坂坡　開始。目標：越過大地圖東邊的關門，南下襄陽。】' }
  ]);

  // ================= 襄陽：閉門 =================
  P('xiangyang7', 'xy7_caimao', '蔡瑁', 61, 12, 8, 'down', { dialogue: 'c7_caimao', showIf: 'ch7_council', hideIf: 'ch7_cm_down' });
  L('c7_caimao', '蔡瑁', [
    { speaker: '', text: '襄陽城中，州牧府前的長街被鹿角堵住了。蔡瑁帶著荊州兵，站在最前面。' },
    '劉玄德！奉劉琮公子之命，襄陽城門不開！你帶著來路不明的百姓，想進城？門都沒有！',
    { speaker: '劉備', text: '德珪，備無意奪荊州，只想與劉琮公子一晤，陳說曹操南下的利害。' },
    '利害？降曹，就是最大的利！你有什麼？一千老兵、幾位將軍、一堆逃難的百姓！',
    { speaker: '張飛', text: '大哥，跟他囉嗦什麼！俺一槍把他挑下馬！' },
    { speaker: '趙雲', text: '蔡將軍，若荊州官兵與我軍刀兵相向，只會便宜了曹操。請讓路。' },
    '不讓！來人，放箭！',
    { speaker: '諸葛貓妖', text: '（……喵。這一戰，不是為了攻下襄陽，是為了讓荊州人看清楚：誰才是真的在守他們的家。）', act: { battle: 'c7boss1', flag: 'ch7_cm_down', after: 'c7_caimao_after' } }
  ]);
  L('c7_caimao_after', '蔡瑁', [
    { speaker: '蔡瑁', text: '……你們，你們別得意！劉琮公子已經派人去宛城了，曹丞相的使者，就在路上！' },
    { speaker: '', text: '城樓上，一位黑臉的將軍猛地砍斷了弔橋的繩索，大聲喊了起來。' },
    { speaker: '魏延', text: '劉皇叔！荊州有義之士，還沒死光！魏延願開城門，迎皇叔入城！' },
    { speaker: '蔡瑁', text: '魏延！你這個叛徒！……' },
    { speaker: '', text: '（城門內外亂成一團，蔡瑁的親兵與魏延的部下當街對峙，劉備勒住了馬，沒有再進。）' },
    { speaker: '劉備', text: '……不進了。備不進這座城。……文長將軍，請你保重。' },
    { speaker: '諸葛亮', text: '主公，既然劉琮已決意降曹，襄陽就不可久留。南邊的當陽，是荊州百姓的聚集處。我們往當陽去，帶著想走的人，一起去江陵。', set: { ch7_xy_done: true } },
    { speaker: '', text: '【目標：前往當陽。長坂坡，已經在不遠處。】' }
  ]);
  P('xiangyang7', 'xy7_weiyan', '魏延', 12, 15, 12, 'up', { dialogue: 'c7_weiyan', showIf: 'ch7_cm_down' });
  L('c7_weiyan', '魏延', [
    '皇叔不進城，是對的。這座城，已經是曹操的了，只是還沒蓋章。',
    { speaker: '魏延', text: '末將在城門上喊了那一嗓子，這輩子，大概回不來襄陽了。……皇叔，南下的路上，末將替皇叔斷後！' }
  ]);
  P('xiangyang7', 'xy7_citizen', '襄陽百姓', 6, 6, 8, 'down', { dialogue: 'c7_xycit' });
  L('c7_xycit', '百姓', ['劉景升在的時候，襄陽是荊州最太平的地方。……現在城門一關，大家都在收拾包袱。', '收拾什麼？不知道。總覺得，總得帶點東西走。']);

  // ================= 當陽 =================
  P('dangyang', 'dy_elder', '當陽父老', 6, 12, 8, 'down', { dialogue: 'c7_dyelder', showIf: 'ch7_xy_done', hideIf: 'ch7_b1_end' });
  L('c7_dyelder', '父老', [
    { speaker: '', text: '當陽的路口，擠滿了從襄陽、樊城逃過來的百姓。老老少少，推著板車，背著鍋碗，一個挨著一個。' },
    '皇叔！皇叔來了！……皇叔，您要往江陵去，我們想跟著您走！',
    { speaker: '劉備', text: '鄉親們，備一路上要打仗，隨備走，路上會死人。你們……' },
    '皇叔，我們不怕死。曹操的人來了，我們一樣會死。可是跟著皇叔走，至少是跟著自己人。',
    { speaker: '劉備', text: '……（沉默，眼眶泛紅）好！備不棄鄉親！只要備活著，就不讓一個人被丟下！' },
    { speaker: '張飛', text: '大哥！不管走到哪兒，俺都守在隊伍最後面！' },
    { speaker: '諸葛亮', text: '主公，民心是德，也是負擔。曹軍的騎兵，一日夜行三百里，我軍帶著十餘萬百姓，一天只能走十餘里。……長坂坡，是躲不掉的。' },
    { speaker: '趙雲', text: '主公放心，末將會護著主公的家眷，也護著這些百姓。' },
    { speaker: '諸葛貓妖', text: '（……喵。我知道接下來會發生什麼。這不是一場能贏的戰役，是一場要用命去換的撤退。我坐在這堆板車中間，想記住每一個人的臉。）', set: { ch7_b1_end: true } },
    { speaker: '', text: '【目標：在當陽找諸葛亮，商量行軍的辦法。】' }
  ]);
  L('c7_dyelder2', '父老', ['皇叔，我們的包袱都收好了，什麼時候出發，您說了算。']);
  nm.dangyang.npcs[nm.dangyang.npcs.length - 1].alts = [{ flag: 'ch7_b1_end', dialogue: 'c7_dyelder2' }];
  nm.dangyang.npcs[nm.dangyang.npcs.length - 1].hideIf = undefined;
  P('dangyang', 'dy_refugee', '逃難的母親', 7, 6, 10, 'right', { dialogue: 'c7_dyref' });
  L('c7_dyref', '母親', ['我家那口子說要留下守田，我說田可以再種。……皇叔肯收留我們，這就是福氣。', '孩子，不要哭。皇叔在前面。']);
  P('jiangling', 'jl_clerk', '江陵書吏', 10, 12, 8, 'down', { dialogue: 'c7_jlclerk' });
  L('c7_jlclerk', '書吏', ['江陵的糧倉，還有三年的存糧。……曹操要是拿到這些糧，荊州就算完了。', '皇叔若能守住江陵，我們就有救。可是我也聽說，皇叔帶的百姓太多了……']);

  // ================= 主線任務 =================
  D.mainQuest.push(
    { done: 'ch7_zy', title: '第七章：回樊城，迎接趙雲歸隊', world: 'world6', to: 'fancheng', where: '樊城', hint: '火燒新野之後，趙雲在樊城城門內刷馬。' },
    { done: 'ch7_council', title: '聽樊城急使報告荊州的消息', world: 'world6', to: 'fancheng', where: '樊城', hint: '樊城街心的急使有急報。' },
    { done: 'ch7_cm_down', title: '越過東邊的關門，南下襄陽，面對蔡瑁', world: 'world7', to: 'xiangyang7', where: '襄陽城', hint: '第六章大地圖東邊有一扇關門，過了就是荊州南部。襄陽在新地圖北邊。' },
    { done: 'ch7_xy_done', title: '聽魏延與劉備的對話，決定南下', world: 'world7', to: 'xiangyang7', where: '襄陽城', hint: '蔡瑁敗退後，與諸葛亮商議。' },
    { done: 'ch7_b1_end', title: '前往當陽，與逃難的百姓會合', world: 'world7', to: 'dangyang', where: '當陽', hint: '當陽在襄陽南邊，路口站著父老。' }
  );
  D.mainQuestEnd = '第七章前半（趙雲歸隊、襄陽閉門、當陽會合）已完成。長坂坡、七進七出、張飛斷橋、漢津會合，將在後續版本登場。';
})();
