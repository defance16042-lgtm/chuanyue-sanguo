// 第六章（後半）：博望坡（夏侯惇、于禁、李典）→ 八門金鎖陣（曹仁，徐庶破陣）→ 火燒新野（曹軍殘部再戰）
// 三處戰場都是世界6上的小地圖。村莊、洞穴、山口留待下一批。
(function () {
  const D = window.DATA, B = D.battle, EN = B.enemies, E = D.equipment, S = D.dialogue, nm = D.maps;
  const T = function (p, f, m, s) { return { plain: p, forest: f, mountain: m, sea: s }; };

  // ================= 敵人：夏侯惇（戰鬥圖 66）、于禁 67、李典 68 =================
  const BOSS = [
    ['xiahoudun', '夏侯惇', '曹操族弟・折衝校尉', '猛將', '槍', 66, 8800, 160, 98, 22, 11800, 8200, 30, 28, '曹操最信任的族弟，一隻眼睛看人比別人兩隻還準。他說「父精母血，不可棄也」，把射進眼睛的箭連眼珠一起吞了。'],
    ['yujin', '于禁', '曹軍先鋒・毅重將軍', '武將', '刀', 67, 7500, 156, 100, 18, 11000, 7800, 26, 36, '曹操麾下以「治軍嚴整」出名的老將，連自己的部下犯軍紀都照殺不誤。後來的人說他毅重，他自己只說：「軍法不是擺設。」'],
    ['lidian', '李典', '曹軍將領・破虜將軍', '儒將', '槍', 68, 6300, 150, 96, 20, 10800, 7600, 44, 44, '喜歡讀《春秋左氏傳》的將軍，在軍營裡也能把兵書背出來。博望坡前，他是唯一一個說「南道狹窄，草木深，恐有火攻」的人。']
  ];
  BOSS.forEach(function (b) {
    EN[b[0]] = { name: b[1], terrain: T('A', 'B', 'B', 'C'), int: b[12], lead: b[13], luck: 9, title: b[2], cls: b[3], weapon: b[4], desc: b[14], hp: b[6], atk: b[7], def: b[8], spd: b[9], exp: b[10], gold: b[11], sprite: b[5], boss: true, ai: 'boss' };
    D.applyTerrain(b[0], EN[b[0]], true);
  });
  B.rematch.xiahoudun_down = 'xiahoudun'; B.rematch.yujin_down = 'yujin'; B.rematch.lidian_down = 'lidian';
  ['xiahoudun', 'yujin', 'lidian'].forEach(function (id) { EN[id + '_r'] = Object.assign({}, EN[id], { rematchOf: id }); D.applyTerrain(id + '_r', EN[id + '_r'], true); });
  Object.assign(D.terrainHome, { xiahoudun: 'plain', yujin: 'plain', lidian: 'plain' });
  // 三場戰鬥：博望坡（火攻）、八門金鎖陣（徐庶破陣）、火燒新野（曹軍殘部）
  B.groups.c6boss1 = [['xiahoudun', 'yujin', 'lidian', 'cao_vet', 'cao_vet']];
  B.groups.c6boss2 = [['caoren', 'cao_vet', 'cao_vet', 'yan_cav', 'cao_vet']];
  B.groups.c6boss3 = [['caoren_r', 'xiahoudun_r', 'lidian_r', 'cao_vet', 'cao_vet']];

  // ================= 裝備 =================
  E.xiahou_spear = { name: '夏侯惇的矛', slot: 'weapon', wtype: '槍', mods: { pow: 98, grd: 3 }, price: 0, desc: '夏侯惇的長矛，矛頭上還掛著一小截紅纓。他說那是被他弟弟夏侯淵拿去綁頭髮用的第二條。' };
  E.yujin_blade = { name: '毅重刀', slot: 'weapon', wtype: '刀', mods: { pow: 96, spd: 1 }, price: 0, desc: '于禁的軍刀，刀柄上刻著一行小字：「軍紀如山」。字刻得很深，大概是他自己刻的。' };
  E.lidian_spear = { name: '儒將長槍', slot: 'weapon', wtype: '槍', mods: { pow: 92, int: 6 }, price: 0, desc: '李典的長槍，槍桿裡挖了一道細槽，放著一卷細細的竹簡。據說是《左傳》的節選本。' };
  D.drops.xiahoudun = ['xiahou_spear', 1.0]; D.drops.xiahoudun_r = ['xiahou_spear', 0.2];
  D.drops.yujin = ['yujin_blade', 1.0]; D.drops.yujin_r = ['yujin_blade', 0.2];
  D.drops.lidian = ['lidian_spear', 1.0]; D.drops.lidian_r = ['lidian_spear', 0.2];

  // ================= 戰場地圖（世界6上的三個關門） =================
  const solid = {}; D.solidTiles.forEach(function (t) { solid[t] = 1; });
  const walk = function (m, x, y) { const ch = (m.tiles[y] || '')[x]; return ch !== undefined && !solid[D.legend[ch]]; };
  const w6 = nm.world6;
  const reachSet = (function () {
    const seen = new Set([w6.start.x + ',' + w6.start.y]), q = [[w6.start.x, w6.start.y]];
    while (q.length) { const c = q.shift(); [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(function (d) { const nx = c[0] + d[0], ny = c[1] + d[1], k = nx + ',' + ny; if (!seen.has(k) && walk(w6, nx, ny)) { seen.add(k); q.push([nx, ny]); } }); }
    return seen;
  })();
  const setTile = function (x, y, ch) { w6.tiles[y] = w6.tiles[y].slice(0, x) + ch + w6.tiles[y].slice(x + 1); };
  const placeGate = function (hx, hy) {   // 在離指定點最近、能走到的草地上放一個關口（下方一格鋪路）
    let best = null;
    reachSet.forEach(function (k) {
      const p = k.split(','), x = +p[0], y = +p[1];
      if (w6.tiles[y][x] !== 'g' || !reachSet.has(x + ',' + (y + 1)) || w6.tiles[y + 1][x] === undefined) return;
      if (w6.warps.some(function (w) { return Math.abs(w.x - x) + Math.abs(w.y - y) < 4; })) return;
      const d = Math.abs(x - hx) + Math.abs(y - hy);
      if (!best || d < best.d) best = { x: x, y: y, d: d };
    });
    if (!best) throw new Error('no gate spot near ' + hx + ',' + hy);
    setTile(best.x, best.y, 'C'); if (w6.tiles[best.y + 1][best.x] === 'g') setTile(best.x, best.y + 1, ',');
    return best;
  };
  const fieldRows = function (decor) {
    const rows = ['TTTTTTTTTTTTTTTTTTTTTTTT'];
    for (let y = 1; y < 19; y++) rows.push('T' + '.'.repeat(22) + 'T');
    rows.push('TT,,TTTTTTTTTTTTTTTTTTTT');
    decor.forEach(function (d) { rows[d[1]] = rows[d[1]].slice(0, d[0]) + d[2] + rows[d[1]].slice(d[0] + 1); });
    for (let x = 1; x < 23; x++) { if (rows[9][x] === '.') rows[9] = rows[9].slice(0, x) + ',' + rows[9].slice(x + 1); }   // 一條橫向的路
    return rows;
  };
  const FIELDS = {
    bowangpo: { name: '博望坡', hint: [48, 10], flag: 'ch6_bw_go', decor: [[3, 3, 'X'], [8, 4, 'f'], [15, 3, 'f'], [19, 5, 'X'], [5, 7, 'f'], [17, 12, 'f'], [4, 14, 'X'], [20, 15, 'f'], [11, 16, 'X'], [13, 2, 'f']], bg: 'grass' },
    bamen: { name: '八門金鎖陣', hint: [30, 6], flag: 'ch6_bm_go', decor: [[5, 4, 'X'], [9, 4, 'X'], [13, 4, 'X'], [17, 4, 'X'], [5, 14, 'X'], [9, 14, 'X'], [13, 14, 'X'], [17, 14, 'X'], [3, 8, 'f'], [20, 11, 'f']], bg: 'grass' },
    xinye_fire: { name: '新野城外', hint: [52, 26], flag: 'ch6_xf_go', decor: [[4, 3, 'f'], [18, 3, 'f'], [7, 6, 'X'], [15, 12, 'X'], [3, 13, 'f'], [20, 14, 'f'], [11, 15, 'X'], [12, 3, 'f']], bg: 'grass' }
  };
  Object.keys(FIELDS).forEach(function (id) {
    const f = FIELDS[id], g = placeGate(f.hint[0], f.hint[1]);
    nm[id] = { name: f.name, battleBg: f.bg, home: { map: 'world6' }, tiles: fieldRows(f.decor), start: { x: 2, y: 18, dir: 'up' },
      warps: [{ x: 2, y: 19, to: 'world6', tx: g.x, ty: g.y + 1, dir: 'down' }, { x: 3, y: 19, to: 'world6', tx: g.x, ty: g.y + 1, dir: 'down' }], npcs: [], objects: [] };
    w6.warps.push({ x: g.x, y: g.y, to: id, tx: 2, ty: 18, dir: 'up', need: 'seen_' + id, deny: 'world_unknown', bx: g.x, by: g.y + 1 });
    D.townIds.push(id); D.worldTowns[id] = { x: g.x, y: g.y, world: 'world6' };
    D.worldBackfill[id] = f.flag;
  });
  // 路上隨機遇敵的地圖不放在戰場裡，戰場只有頭目
  const L = function (key, lines) { S[key] = lines; };

  // ================= 樊城：孫乾、探子的新消息 =================
  const fc = nm.fancheng;
  const sun = fc.npcs.find(function (n) { return n.id === 'fc_sunqian'; });
  sun.alts.unshift({ flag: 'ch6_bw_go', dialogue: 'c6_sun_bw2' }, { flag: 'ch6_zhuge_join', dialogue: 'c6_sun_bw' });
  L('c6_sun_bw', [
    { speaker: '孫乾', text: '皇叔！急報——探子回來說，夏侯惇領著十萬大軍，朝新野方向來了。為首的，是曹操的族弟夏侯惇；副將是于禁、李典。' },
    { speaker: '張飛', text: '十萬？！大哥，俺們才幾千人，這是要把咱們吃掉啊！' },
    { speaker: '劉備', text: '孔明先生，這該如何是好？' },
    { speaker: '諸葛亮', text: '主公不必憂心。……關將軍、張將軍，請聽亮的調度。' },
    { speaker: '張飛', text: '大哥，俺不聽他的。他一個書生，前幾天還在睡覺，今天就要指揮俺們？要打仗，叫「水」去打！' },
    { speaker: '關羽', text: '三弟，不得無禮。……先生請說。' },
    { speaker: '諸葛亮', text: '博望坡左有山，名曰豫山；右有林，名曰安林，可以埋伏。雲長引一千軍往豫山埋伏，等敵軍輜重一過就放火；翼德引一千軍往安林背後山谷，看到南面火起，便殺出。' },
    { speaker: '諸葛亮', text: '主公親引一軍為前鋒，只許敗，不許勝。引夏侯惇進入博望坡。……貓妖，你隨主公同行。' },
    { speaker: '劉備', text: '先生的劍印，請收下。軍令如山，從今日起，備與諸位，都要聽先生的。', set: { ch6_bw_go: true } },
    { speaker: '張飛', text: '……（小聲）要是打輸了，俺回來先拿他的書去擦盔。' },
    { speaker: '', text: '【目標：前往博望坡，在那裡迎戰夏侯惇。】' }
  ]);
  L('c6_sun_bw2', [
    { speaker: '孫乾', text: '博望坡在樊城北邊的山坳。先生的計策，聽起來很穩，可是我還是替皇叔捏把冷汗。' }
  ]);
  // 探子：博望之後、八門金鎖陣的消息；八門之後、新野的消息
  const scout = fc.npcs.find(function (n) { return n.id === 'fc_scout'; });
  scout.alts = [{ flag: 'ch6_bm_done', dialogue: 'c6_scout3' }, { flag: 'bowang_down', dialogue: 'c6_scout2' }];
  L('c6_scout2', [
    { speaker: '探子', text: '報！博望坡一仗，曹軍大敗。可是……曹仁在北邊的原野上擺了一座大陣，說是什麼「八門金鎖陣」，擋住了咱們的路。' },
    { speaker: '徐庶', text: '八門金鎖陣……我來看看。陣有八門，分為休、生、傷、杜、景、死、驚、開。若從東南的「生」門打進去，往正西的「景」門殺出，再往正北「休」門回來，陣自然破了。' },
    { speaker: '諸葛貓妖', text: '（……喵。這就是演義裡，徐庶破陣的名場面。他說得很輕鬆，可是他手心在冒汗。）', set: { ch6_bm_go: true } },
    { speaker: '', text: '【目標：前往八門金鎖陣，與曹仁交戰。徐庶會告訴你們破陣的方向。】' }
  ]);
  L('c6_scout3', [
    { speaker: '探子', text: '報！北邊的消息：曹仁、夏侯惇的殘部，聚集在新野城外，說是要為博望坡報仇。孔明先生說，這一仗，只許守，不許退……怎麼這麼多「只許」？' },
    { speaker: '', text: '（新野城外，已經有曹軍的斥候在附近出沒。）', set: { ch6_xf_go: true } },
    { speaker: '', text: '【目標：前往新野城外，迎戰曹軍的殘部。】' }
  ]);

  // ================= 博望坡 =================
  nm.bowangpo.npcs.push({ id: 'bw_xiahou', name: '夏侯惇', sprite: 72, x: 12, y: 6, dir: 'down', dialogue: 'c6_bowang', showIf: 'ch6_bw_go', hideIf: 'bowang_down' });
  L('c6_bowang', [
    { speaker: '', text: '博望坡。兩側山林夾道，風吹草動。夏侯惇騎在馬上，身後的輜重一路排開，像一條不知道前面是不是懸崖的長蛇。' },
    { speaker: '夏侯惇', text: '前面就是劉備的人馬？哈哈哈！我還以為是什麼了不起的對手！傳令，全軍追擊！' },
    { speaker: '李典', text: '將軍且慢！南道狹窄，山川相逼，樹木叢雜，倘若敵人用火攻，我軍必敗！' },
    { speaker: '夏侯惇', text: '你這書生，膽子比兔子還小！他們才幾千人，我十萬大軍，怕什麼！……于禁，跟上！' },
    { speaker: '于禁', text: '軍令如山，末將遵命。……（小聲）但末將覺得，李將軍說得有理。' },
    { speaker: '劉備', text: '（引軍後退）夏侯將軍，備先走一步，改日再會！' },
    { speaker: '夏侯惇', text: '哪裡走！給我追！' },
    { speaker: '', text: '（曹軍追入博望坡深處，天色漸暗，兩側的草木，忽然在風裡沙沙作響。）' },
    { speaker: '諸葛貓妖', text: '（……喵。孔明站在山頂，沒有動，他在看風向。）', act: { battle: 'c6boss1', flag: 'bowang_down', after: 'c6_bowang_after', fire: { rounds: [2, 4], pct: 0.15, texts: ['南面火起！山谷兩側的伏兵齊出，火把照亮了整座山，曹軍的輜重燒成一條火龍！', '東風正急，火借風勢，曹軍陣腳大亂，人馬自相踐踏！'] } } }
  ]);
  L('c6_bowang_after', [
    { speaker: '夏侯惇', text: '……中計了。……可惡，我早該聽李典的。' },
    { speaker: '', text: '夏侯惇與于禁、李典率殘部突圍而去。博望坡的火燒了一整夜，天亮之後，山谷裡只剩下黑黑的灰。' },
    { speaker: '關羽', text: '……果然，一切都在孔明先生算中。雲長，服了。' },
    { speaker: '張飛', text: '……大哥，俺剛才說要拿他的書去擦盔……（小聲）那句話，俺收回。' },
    { speaker: '諸葛亮', text: '兩位將軍用兵如神，亮不過是借了一把風。……只是，曹操不會就此罷手。下一仗，會更硬。' },
    { speaker: '劉備', text: '先生，備明白了。……（對關羽張飛）二弟、三弟，從今以後，我們要敬先生如師。' },
    { speaker: '', text: '【博望坡之戰：勝利。目標：回到樊城，看看探子有沒有新的消息。】' }
  ]);

  // ================= 八門金鎖陣 =================
  nm.bamen.npcs.push({ id: 'bm_caoren', name: '曹仁', sprite: 66, x: 12, y: 6, dir: 'down', dialogue: 'c6_bamen', showIf: 'ch6_bm_go', hideIf: 'ch6_bm_done' });
  L('c6_bamen', [
    { speaker: '', text: '北郊的原野上，旗幡林立。八個方向各立一面大旗，旗下兵馬排成方陣，旗號是休、生、傷、杜、景、死、驚、開。' },
    { speaker: '曹仁', text: '劉備！此陣名叫「八門金鎖」，你能破得，我曹仁從此退兵！' },
    { speaker: '徐庶', text: '陣有八門：休、生、傷、杜、景、死、驚、開。從生門、景門、開門而入，吉；從傷門、杜門、死門、驚門而入，凶。休門平。' },
    { speaker: '徐庶', text: '貓妖、關將軍、張將軍，聽我號令：由東南角生門殺入，往正西景門衝出，再往正北休門回轉！' },
    { speaker: '曹仁', text: '什麼？！他……他竟然認得這個陣！' },
    { speaker: '劉備', text: '元直先生，此事就拜託先生了！' },
    { speaker: '諸葛貓妖', text: '（……喵。陣一破，曹仁的人馬就像被拆開的鎖鏈，一環一環散了。）', act: { battle: 'c6boss2', flag: 'ch6_bm_done', after: 'c6_bamen_after', fire: { rounds: [1, 3], pct: 0.1, texts: ['徐庶指揮三軍，從生門殺入，陣腳瞬間被撕開一道口子！', '往景門衝出之後，陣形整個鬆脫，八門之間的聯繫被切斷！'] } } }
  ]);
  L('c6_bamen_after', [
    { speaker: '曹仁', text: '……這陣，是我昨夜才擺的。你……你到底是什麼人？' },
    { speaker: '徐庶', text: '在下，潁川徐元直。……曹將軍，這陣在兵書上有，在書上看一眼，就能破。' },
    { speaker: '', text: '曹仁帶著殘部撤回許都。八門金鎖陣的大旗，在風裡慢慢落了一地。' },
    { speaker: '諸葛貓妖', text: '（……喵。徐庶在笑，笑得比平常多一點。我總覺得，他把這一戰，當成了給自己的一場告別。）' },
    { speaker: '', text: '【八門金鎖陣：破。目標：回樊城找探子，聽聽新野方向的消息。】' }
  ]);

  // ================= 火燒新野 =================
  nm.xinye_fire.npcs.push({ id: 'xf_caoren', name: '曹仁', sprite: 66, x: 12, y: 6, dir: 'down', dialogue: 'c6_xinyefire', showIf: 'ch6_xf_go', hideIf: 'ch6_end' });
  L('c6_xinyefire', [
    { speaker: '', text: '新野城外。城門大開，城裡空無一人，只有風吹過巷口。曹仁、夏侯惇的殘部列隊入城，打算在這座空城裡歇一口氣。' },
    { speaker: '曹仁', text: '怪了，城裡一個人都沒有。……李將軍，你說呢？' },
    { speaker: '李典', text: '將軍，空城必有詐！新野的百姓一夜之間全走了，連雞都沒留下，這分明是……' },
    { speaker: '夏侯惇', text: '你這書生，上回就是你說火攻，這回又是你說有詐！……哼，進城！' },
    { speaker: '', text: '（曹軍入城。夜色漸深，城門悄悄關上。第一支火箭，從城樓上飛了下來。）' },
    { speaker: '諸葛亮', text: '趙雲、關羽、張飛，依計放火。……主公，這座城，明日起，不再是新野了。' },
    { speaker: '劉備', text: '先生，百姓呢？' },
    { speaker: '諸葛亮', text: '昨夜，已經全部轉移到樊城。主公放心。……放火。' },
    { speaker: '諸葛貓妖', text: '（……喵。這是歷史裡最漂亮的一把火。我站在城外，聽見裡面的人在喊，也聽見自己的心跳。）', act: { battle: 'c6boss3', flag: 'ch6_end', after: 'c6_xinyefire_after', fire: { rounds: [1, 2, 3], pct: 0.2, texts: ['新野四門齊燃！熊熊大火沖天而起，曹軍擠在街巷裡，進退不得！', '大火越燒越旺，白河上游又傳來水聲——孔明的水計，也到了！', '曹軍丟盔棄甲，向許都方向潰逃！'] } } }
  ]);
  L('c6_xinyefire_after', [
    { speaker: '曹仁', text: '……我……撤！全軍撤退！' },
    { speaker: '', text: '曹仁與夏侯惇、李典帶著殘部，往許都方向逃去。新野的大火燒了三天三夜，天亮之後，城牆上只剩下一排排黑色的牆影。' },
    { speaker: '劉備', text: '……備負了新野的百姓。……先生，我們現在，該往哪裡去？' },
    { speaker: '諸葛亮', text: '主公，曹操的大軍，不會停在許都。南下荊州，是他必走的一步。劉表病重，荊州將亂。我們要先退往樊城，再作打算。' },
    { speaker: '關羽', text: '二哥我……跟著大哥。' },
    { speaker: '張飛', text: '大哥，不管去哪兒，俺跟著你！……還有那個，那個先生。' },
    { speaker: '徐庶', text: '（望向北方）……主公，在下，似乎有一件事，需要處理。……暫且，不提。' },
    { speaker: '諸葛貓妖', text: '（……喵。徐庶這句「暫且不提」，我聽了不安。歷史裡，他很快就要離開了。）' },
    { speaker: '', text: '【第六章　三顧茅廬、博望坡、八門金鎖陣、火燒新野　完】（長坂坡、赤壁，將在後續章節登場。）' }
  ]);

  // ================= 主線任務 =================
  D.mainQuest.push(
    { done: 'ch6_bw_go', title: '回樊城，找孫乾聽夏侯惇來襲的消息', world: 'world6', to: 'fancheng', where: '樊城', hint: '孔明加入後，樊城的孫乾有新消息。' },
    { done: 'bowang_down', title: '前往博望坡，迎戰夏侯惇', world: 'world6', to: 'bowangpo', where: '博望坡', hint: '博望坡在樊城東北方的世界地圖上，要先聽完孫乾的消息才進得去。' },
    { done: 'ch6_bm_go', title: '回樊城，聽探子報告北方的消息', world: 'world6', to: 'fancheng', where: '樊城', hint: '樊城的探子站在城南。' },
    { done: 'ch6_bm_done', title: '前往八門金鎖陣，與曹仁交戰', world: 'world6', to: 'bamen', where: '八門金鎖陣', hint: '八門金鎖陣在樊城正北方的原野上。' },
    { done: 'ch6_xf_go', title: '再回樊城，聽探子報告新野的消息', world: 'world6', to: 'fancheng', where: '樊城', hint: '樊城的探子有新消息。' },
    { done: 'ch6_end', title: '前往新野城外，火燒新野', world: 'world6', to: 'xinye_fire', where: '新野城外', hint: '新野城外在世界地圖東邊。' }
  );
  D.mainQuestEnd = '第六章（三顧茅廬、博望坡、八門金鎖陣、火燒新野）已完成。曹操大軍南下荊州的長坂坡、赤壁之戰，將在後續版本登場。';
})();
