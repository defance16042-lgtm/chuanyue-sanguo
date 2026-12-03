// 第九章（批次2）：劉琦病逝與借荊州 → 荊南四郡：零陵（邢道榮）→ 桂陽（陳應、鮑隆）→ 武陵（金旋）→ 長沙（關羽戰黃忠、魏延斬韓玄）；黃忠入隊。
// 標示：諸葛亮分派四將取四郡、黃忠與關羽的比武、魏延斬韓玄（演義）；劉琦病逝、劉備表奏領荊州牧、魯肅勸孫權借荊州、四郡歸附劉備＝《三國志》（正史裡四郡是劉度、趙範、金旋、韓玄各自投降，沒有演義那些武戲）。
(function () {
  const D = window.DATA, B = D.battle, EN = B.enemies, E = D.equipment, S = D.dialogue, nm = D.maps;
  const T = function (p, f, m, s) { return { plain: p, forest: f, mountain: m, sea: s }; };
  const solid = {}; D.solidTiles.forEach(function (t) { solid[t] = 1; });
  const walk = function (m, x, y) { const ch = (m.tiles[y] || '')[x]; return ch !== undefined && !solid[D.legend[ch]]; };

  // ================= 敵將 =================
  const BOSS = [   // id, 名, 稱號, 兵種, 武器, 敵圖, 兵力, 攻, 守, 速, 經驗, 金, 智, 統, 說明, 歷史六項
    ['xingdaorong', '邢道榮', '零陵上將・開山大斧', '武將', '斧', 45, 36000, 240, 130, 20, 22500, 15000, 22, 48, '零陵太守劉度的上將，自稱「力能舉鼎」，使一柄開山大斧。演義裡他被張飛打敗，又被孔明智取，最後投降劉備。', [205, 40, 120, 110, 80, 125]],
    ['chenying', '陳應', '桂陽守將・飛叉手', '武將', '矛', 41, 30000, 232, 128, 24, 21500, 14400, 24, 46, '桂陽太守趙範的部將，擅使飛叉，百步之內，叉到人倒。演義裡他與鮑隆一同出戰，被趙雲所敗。', [190, 50, 110, 150, 90, 110]],
    ['baolong', '鮑隆', '桂陽守將・獵虎將', '武將', '弓', 19, 28000, 226, 124, 22, 21000, 14000, 24, 44, '桂陽的另一位守將，自稱「曾射殺雙虎」，所以人稱獵虎將。他的箭，在趙雲的槍面前，一點用都沒有。', [185, 45, 105, 130, 90, 105]],
    ['jinxuan', '金旋', '武陵太守', '武將', '槍', 52, 34000, 230, 132, 19, 22000, 14800, 40, 54, '漢末的武陵太守，據說是金日磾的後人。據正史，他在劉備取荊南時被殺或病死，沒有留下太多記載。', [160, 85, 140, 100, 90, 130]],
    ['hanxuan', '韓玄', '長沙太守', '武將', '刀', 60, 30000, 224, 126, 18, 21800, 14600, 36, 42, '長沙太守，性子急躁，動輒殺人。演義裡，他因為懷疑黃忠私通關羽，下令斬他，結果被魏延砍了腦袋。', [130, 70, 100, 90, 70, 100]],
    ['huangzhong9', '黃忠', '長沙老將・百步穿楊', '老將', '弓', 71, 42000, 246, 138, 21, 25000, 16500, 52, 66, '南陽人，年過半百，卻箭無虛發。長沙一戰，他與關羽大戰一百多回合，不分勝負。三箭射在關羽的盔纓上，他箭不傷人，贏得了關羽的尊敬。', [232, 75, 205, 150, 150, 185]]
  ];
  BOSS.forEach(function (b) {
    EN[b[0]] = { name: b[1], terrain: T('A', 'B', 'B', 'C'), int: b[12], lead: b[13], luck: 9, title: b[2], cls: b[3], weapon: b[4], desc: b[14], hp: b[6], atk: b[7], def: b[8], spd: b[9], exp: b[10], gold: b[11], sprite: b[5], boss: true, ai: 'boss' };
    EN[b[0]].hist = { atk: b[15][0], int: b[15][1], lead: b[15][2], spd: b[15][3], luck: b[15][4], grd: b[15][5] };
    D.histSix = D.histSix || {}; if (b[0] !== 'huangzhong9') D.histSix[b[1]] = b[15].slice();
    D.terrainHome[b[0]] = 'plain'; D.applyTerrain(b[0], EN[b[0]], true);
  });
  B.groups.c9boss3 = [['xingdaorong', 'jing_soldier', 'jing_archer', 'jing_soldier', 'cao_vet']];
  B.groups.c9boss4 = [['chenying', 'baolong', 'jing_soldier', 'jing_archer', 'cao_vet']];
  B.groups.c9boss5 = [['jinxuan', 'jing_soldier', 'jing_archer', 'jing_soldier', 'cao_vet']];
  B.groups.c9boss6 = [['huangzhong9', 'hanxuan', 'jing_archer', 'jing_soldier', 'jing_archer']];
  E.xingdao_axe = { name: '邢道榮開山斧', slot: 'weapon', wtype: '斧', mods: { pow: 114, spd: 1 }, price: 0, desc: '邢道榮的開山大斧，斧面寬得能當盾牌。他說自己力能舉鼎，鼎沒人看過，斧頭是真的重。' };
  E.chenying_fork = { name: '陳應飛叉', slot: 'weapon', wtype: '矛', mods: { pow: 112, spd: 3 }, price: 0, desc: '陳應的飛叉，叉尖有三道倒鉤。他擲出去的時候，通常都能叉中，只是遇到趙雲，叉就被槍桿挑飛了。' };
  E.jinxuan_armor = { name: '武陵太守甲', slot: 'armor', mods: { def: 52, lead: 2 }, price: 0, desc: '金旋留下的太守甲，甲胸上刻著「金」字，是他先人金日磾傳下來的家徽。' };
  E.hanxuan_helm = { name: '長沙太守盔', slot: 'helm', mods: { def: 26, grd: 8, lead: 3 }, price: 0, desc: '韓玄的太守盔，盔頂有一片小小的缺口，像是被人用刀指過。' };
  E.cs_bow_tassel = { name: '黃忠盔纓', slot: 'charm', mods: { spd: 4, luck: 6, grd: 3 }, price: 0, desc: '關羽盔上被黃忠射中的紅纓。關羽沒有丟掉，後來送給黃忠，說：這是你射的，歸你。' };
  D.drops.xingdaorong = ['xingdao_axe', 1.0]; D.drops.chenying = ['chenying_fork', 1.0]; D.drops.jinxuan = ['jinxuan_armor', 1.0]; D.drops.hanxuan = ['hanxuan_helm', 1.0];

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


  // ================= 劉琦病逝、借荊州（公安） =================
  P('gongan', 'ga_mizhu', '糜竺', 10, 14, 18, 'down', { dialogue: 'c9_mz', showIf: 'ch9_nj_done', hideIf: 'ch9_lq_done' });
  L('c9_mz', [
    { speaker: '糜竺', text: '主公、軍師，大公子劉琦，病逝了。' },
    { speaker: '劉備', text: '……（沉默了很久）琦公子，是個仁厚的人。備曾答應他，要護他周全。' },
    { speaker: '諸葛亮', text: '主公節哀。……荊州的官吏，已經在請主公領荊州牧了。' },
    { speaker: '魯肅', text: '皇叔，在下奉吳侯之命而來。……荊州是曹操的地方，如今曹軍退了，南郡又在皇叔手上，吳侯的意思是：皇叔可否將荊州「借」給東吳，待皇叔取得西川，再來奉還？' },
    { speaker: '劉備', text: '子敬，這……' },
    { speaker: '諸葛亮', text: '子敬先生，主公不是不肯還。只是荊州的百姓，剛剛安定。……待取下西川，立即奉還。亮願立字為證。' },
    { speaker: '魯肅', text: '（嘆氣）……先生立字，肅就替皇叔擔保。只是，周都督那邊，只怕又要發怒了。' },
    { speaker: '諸葛貓妖', text: '（……喵。正史裡，是劉備向孫權「借荊州」，魯肅勸孫權同意，因為要拉攏劉備一同抗曹。「還荊州」的說法，是後來的紛爭。演義把它寫成孔明立字為證，所以才有「劉備借荊州，有借無還」這個成語。）', set: { ch9_lq_done: true } },
    { speaker: '諸葛亮', text: '主公，荊州的南邊，還有四個郡：零陵、桂陽、武陵、長沙。太守各懷心思，若不盡快收服，只怕被曹操或孫權先取。' },
    { speaker: '', text: '【荊州借定。孔明分派四將取荊南四郡。目標：先到「零陵」，會一會邢道榮。】', set: { ch9_jn_go: true } }
  ]);
  L('c9_mz_after', [{ speaker: '糜竺', text: '主公領了荊州牧，……希望糧草夠用。' }]);
  npcOf('gongan', 'ga_mizhu').alts = [{ flag: 'ch9_lq_done', dialogue: 'c9_mz_after' }];
  npcOf('gongan', 'ga_mizhu').hideIf = undefined;

  // ================= 零陵：邢道榮 =================
  const NPCBT = function (map, id, name, sprite, hx, hy, show, hide, dlg) { P(map, id, name, sprite, hx, hy, 'down', { dialogue: dlg, showIf: show, hideIf: hide }); };
  NPCBT('lingling', 'll_xing', '邢道榮', 45, 12, 14, 'ch9_jn_go', 'ch9_ll_down', 'c9_xdr');
  L('c9_xdr', [
    { speaker: '', text: '零陵城外，太守劉度的兒子劉賢，帶著上將邢道榮，在陣前叫陣。' },
    { speaker: '邢道榮', text: '來者可是劉備軍？我邢道榮，乃零陵上將，一柄開山大斧，力能舉鼎！你們誰來領教！' },
    { speaker: '張飛', text: '俺老張來！……什麼力能舉鼎，先過俺的蛇矛！' },
    { speaker: '諸葛貓妖', text: '（……喵。演義裡，邢道榮被張飛打到倉皇而逃，又被孔明用計擒住，邢道榮便投降了。這一次，我們直接開打。）', act: { battle: 'c9boss3', flag: 'ch9_ll_down', after: 'c9_xdr_after' } }
  ]);
  L('c9_xdr_after', [
    { speaker: '邢道榮', text: '……好矛！我邢道榮服了。劉度太守，請降吧！' },
    { speaker: '劉度', text: '（遠遠地）……降！降！我降！只要不殺我，什麼都好說！' },
    { speaker: '諸葛貓妖', text: '（……喵。正史裡，劉度的確是不戰而降，劉備讓他繼續當零陵太守，他的兒子劉賢也沒事。零陵，算是最順利的一座。）', set: { ch9_ll_done: true } },
    { speaker: '', text: '【零陵歸降。目標：前往「桂陽」，趙雲出馬。】' }
  ]);
  L('c9_xdr_after2', [{ speaker: '邢道榮', text: '……我邢道榮這把斧頭，從此跟著皇叔。' }]);
  npcOf('lingling', 'll_xing').alts = [{ flag: 'ch9_ll_down', dialogue: 'c9_xdr_after2' }];
  npcOf('lingling', 'll_xing').hideIf = undefined;

  // ================= 桂陽：陳應、鮑隆 =================
  NPCBT('guiyang', 'gy_chen', '陳應', 41, 12, 14, 'ch9_ll_done', 'ch9_gy_down', 'c9_cy');
  L('c9_cy', [
    { speaker: '', text: '桂陽城下，太守趙範的兩位部將，陳應與鮑隆，並馬而出。' },
    { speaker: '陳應', text: '來者可是常山趙子龍？我桂陽陳應，飛叉百發百中！' },
    { speaker: '鮑隆', text: '我鮑隆，一箭射過雙虎！常山趙雲，今日要你走不出桂陽！' },
    { speaker: '趙雲', text: '二位將軍，請讓路。雲不願多傷人命。' },
    { speaker: '陳應', text: '少吹牛！看叉！', act: { battle: 'c9boss4', flag: 'ch9_gy_down', after: 'c9_cy_after' } }
  ]);
  L('c9_cy_after', [
    { speaker: '陳應', text: '……輸了。這叉，竟然連槍桿都沒碰到。' },
    { speaker: '趙範', text: '（城頭）……趙將軍！我降！桂陽城，……還有我那個寡嫂樊氏。' },
    { speaker: '趙雲', text: '（正色）趙範，大丈夫何患無妻。雲不是來娶親的。' },
    { speaker: '諸葛貓妖', text: '（……喵。演義的「趙範欲以寡嫂嫁趙雲」，趙雲拒絕，是個有名的橋段。趙雲的理由是：「範與我同姓，兄之嫂即我之嫂，且他是降將，恐有詐。」）', set: { ch9_gy_done: true } },
    { speaker: '', text: '【桂陽歸降。目標：前往「武陵」，張飛出馬。】' }
  ]);
  L('c9_cy_after2', [{ speaker: '陳應', text: '……趙將軍的槍，是我見過最快的。' }]);
  npcOf('guiyang', 'gy_chen').alts = [{ flag: 'ch9_gy_down', dialogue: 'c9_cy_after2' }];
  npcOf('guiyang', 'gy_chen').hideIf = undefined;

  // ================= 武陵：金旋 =================
  NPCBT('wuling', 'wl_jin', '金旋', 52, 12, 14, 'ch9_gy_done', 'ch9_wl_down', 'c9_jx');
  L('c9_jx', [
    { speaker: '', text: '武陵城外，太守金旋親自披甲，在城門下列陣。' },
    { speaker: '金旋', text: '劉備是漢室宗親，旁人叫他皇叔，我金旋卻不認！武陵的城，是漢家的城，不是你劉備的城！' },
    { speaker: '張飛', text: '你這老兒，倒有幾分骨氣。……不過俺老張，專治嘴硬！', act: { battle: 'c9boss5', flag: 'ch9_wl_down', after: 'c9_jx_after' } }
  ]);
  L('c9_jx_after', [
    { speaker: '金旋', text: '……（拄槍而立）我金旋，不是怕死，只是……我守的，是漢家的城。' },
    { speaker: '劉備', text: '金太守，備亦是漢室宗親。……備取武陵，不是為了自己。這座城，仍屬漢。' },
    { speaker: '金旋', text: '……（沉默良久）皇叔，旋服了。' },
    { speaker: '諸葛貓妖', text: '（……喵。正史裡，金旋沒有投降，他是在劉備佔領荊南時被殺的。演義把他寫成死守不降，是為了讓劉備的「仁」更突出。）', set: { ch9_wl_done: true } },
    { speaker: '', text: '【武陵歸降。目標：前往「長沙」，關羽出馬。】' }
  ]);
  L('c9_jx_after2', [{ speaker: '金旋', text: '……（望著城牆）武陵，依然是漢家的城。' }]);
  npcOf('wuling', 'wl_jin').alts = [{ flag: 'ch9_wl_down', dialogue: 'c9_jx_after2' }];
  npcOf('wuling', 'wl_jin').hideIf = undefined;

  // ================= 長沙：關羽戰黃忠、魏延斬韓玄、黃忠入隊 =================
  NPCBT('changsha', 'cs_huang', '黃忠', 77, 12, 14, 'ch9_wl_done', 'ch9_cs_down', 'c9_hz');
  L('c9_hz', [
    { speaker: '', text: '長沙城下，太守韓玄坐鎮城樓。他身邊一位白髮老將，披甲執弓，正緩緩出陣。' },
    { speaker: '黃忠', text: '長沙黃忠，在此候教！聽說你就是關雲長？老夫倒要看看，你的刀快，還是老夫的箭快。' },
    { speaker: '關羽', text: '（撫鬚）老將軍，久仰大名。……請。' },
    { speaker: '', text: '關羽與黃忠，從早打到晚，一百多回合，不分勝負。第二日再戰，黃忠忽然拖刀而走，關羽追上去。黃忠回身三箭，連珠而出，一箭、兩箭、第三箭……全部射在關羽的盔纓上。' },
    { speaker: '黃忠', text: '……（收弓）關將軍，老夫不願傷你。今日這三箭，算是還你昨日不殺之恩。' },
    { speaker: '韓玄', text: '黃忠！你竟敢私通敵將，三箭不傷人，必有勾結！來人，推出去斬了！' },
    { speaker: '', text: '刀斧手把黃忠按倒。千鈞一髮之際，一人殺出，一刀砍倒劊子手。……是魏延。', act: { battle: 'c9boss6', flag: 'ch9_cs_down', after: 'c9_hz_after' } }
  ]);
  L('c9_hz_after', [
    { speaker: '魏延', text: '韓玄殘暴無道，今日我魏延，替長沙百姓除了這個禍害！' },
    { speaker: '', text: '魏延一刀砍下了韓玄的腦袋，拎著它，獻給關羽。黃忠被救下，驚魂未定。' },
    { speaker: '黃忠', text: '……（拱手）老夫黃忠，與劉皇叔素昧平生，今日蒙皇叔、關將軍不殺之恩。……老夫願效犬馬之勞。', act: { recruit: 'huangzhong', gear: ['cs_bow_tassel'] } },
    { speaker: '諸葛貓妖', text: '（……喵。黃忠與魏延，是演義裡長沙之戰的雙主角。正史簡短得多：韓玄舉城投降，劉備讓黃忠留任。黃忠後來在定軍山斬了夏侯淵，那是後話。）', set: { ch9_cs_done: true } },
    { speaker: '', text: '【黃忠加入隊伍！獲得「黃忠盔纓」。荊南四郡，皆歸劉備。目標：回公安，向諸葛亮報告。】' }
  ]);
  L('c9_hz_after2', [{ speaker: '黃忠', text: '……（拉弓）老夫的箭，從此只對著敵人。' }]);
  npcOf('changsha', 'cs_huang').alts = [{ flag: 'ch9_cs_down', dialogue: 'c9_hz_after2' }];
  npcOf('changsha', 'cs_huang').hideIf = undefined;

  // ================= 回公安：荊南四郡平定 =================
  P('gongan', 'ga_zhuge', '諸葛亮', 71, 11, 18, 'down', { dialogue: 'c9_zg', showIf: 'ch9_cs_done', hideIf: 'ch9_jn_done' });
  L('c9_zg', [
    { speaker: '諸葛亮', text: '主公，零陵、桂陽、武陵、長沙，荊南四郡，已經全數平定。……荊州七郡，我們占了四個半。' },
    { speaker: '劉備', text: '先生，備有今天，全賴先生。' },
    { speaker: '諸葛亮', text: '主公，荊州是四戰之地，曹操在北、孫權在東，……有天下三分之勢，也有兩面受敵之憂。' },
    { speaker: '糜竺', text: '主公，東吳派來了使者，說吳侯想把妹妹，嫁給皇叔。' },
    { speaker: '劉備', text: '……什麼？' },
    { speaker: '諸葛貓妖', text: '（……喵。這是「甘露寺招親」的前奏。真正的歷史是：建安十四年，劉備喪妻，孫權主動把妹妹嫁給他，用意是拉攏。演義把它寫成周瑜的美人計，結果孔明三個錦囊，賠了夫人又折兵。）', set: { ch9_jn_done: true } },
    { speaker: '', text: '【荊南四郡平定。甘露寺招親、孫尚香、龍鳳、二氣三氣周瑜、周瑜之死，將在後續版本登場。】' }
  ]);
  L('c9_zg_after', [{ speaker: '諸葛亮', text: '主公，東吳的使者，還在客館裡。……不急，先看他想怎麼說。' }]);
  npcOf('gongan', 'ga_zhuge').alts = [{ flag: 'ch9_jn_done', dialogue: 'c9_zg_after' }];
  npcOf('gongan', 'ga_zhuge').hideIf = undefined;

  // ================= 主線任務 =================
  D.mainQuest.push(
    { done: 'ch9_lq_done', title: '回公安，劉琦病逝、魯肅借荊州', world: 'world9', to: 'gongan', where: '公安', hint: '找糜竺。' },
    { done: 'ch9_ll_done', title: '取零陵：擊敗邢道榮', world: 'world9', to: 'lingling', where: '零陵', hint: '在大地圖西南，城中街上。' },
    { done: 'ch9_gy_done', title: '取桂陽：擊敗陳應、鮑隆', world: 'world9', to: 'guiyang', where: '桂陽', hint: '大地圖東南。' },
    { done: 'ch9_wl_done', title: '取武陵：擊敗金旋', world: 'world9', to: 'wuling', where: '武陵', hint: '大地圖西邊。' },
    { done: 'ch9_cs_done', title: '取長沙：關羽戰黃忠、魏延斬韓玄', world: 'world9', to: 'changsha', where: '長沙', hint: '大地圖東邊。' },
    { done: 'ch9_jn_done', title: '回公安，向諸葛亮報告荊南平定', world: 'world9', to: 'gongan', where: '公安', hint: '找諸葛亮。' }
  );
  D.mainQuestEnd = '第九章前兩批（南郡之戰、借荊州、荊南四郡、黃忠入隊）已完成。甘露寺招親、孫尚香、三氣周瑜與周瑜之死，將在後續版本登場。';
})();
