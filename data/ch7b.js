// 第七章（批次2）：護民行軍（民心）→ 長坂坡（曹純虎豹騎）→ 亂軍中找糜夫人與阿斗、夏侯恩（趙雲七進七出）→ 長坂橋（張飛斷橋、文聘）→ 漢津會合（關羽、劉琦）。
// 護民行軍簡化版：數值旗標 ch7_mx（民心，單位千人）起始 100，選擇會讓它增減；結尾依民心給金錢，全程護民另有獎勵。
(function () {
  const D = window.DATA, B = D.battle, EN = B.enemies, E = D.equipment, S = D.dialogue, nm = D.maps;
  const T = function (p, f, m, s) { return { plain: p, forest: f, mountain: m, sea: s }; };

  // ================= 敵將 =================
  // [id, 名, 稱號, 兵種, 武器, 戰鬥圖列, 兵力, 攻, 守, 速, 經驗, 金, 智, 統, 說明, 歷史六項]
  const BOSS = [
    ['caochun', '曹純', '虎豹騎統領・曹操族弟', '騎將', '槍', 66, 42000, 206, 112, 25, 13200, 9000, 34, 52, '曹仁之弟，統率曹操親軍「虎豹騎」。一天一夜行三百里追上劉備，是長坂坡的追兵先鋒。', [200, 100, 205, 200, 130, 160]],
    ['xiahouen', '夏侯恩', '曹操佩劍官', '武將', '劍', 67, 36000, 200, 108, 20, 11800, 8200, 18, 30, '曹操的族人，替曹操背著「青釭劍」。劍好用，人嘛，三兩下就被趙雲刺落馬。', [150, 50, 110, 125, 80, 120]],
    ['chunyudao', '淳于導', '曹軍將領', '武將', '刀', 68, 38000, 202, 110, 19, 12000, 8400, 20, 32, '原是袁紹部下的淳于瓊之後，投曹之後負責押運與追擊。在長坂坡被趙雲一槍刺下馬。', [165, 60, 130, 120, 90, 135]]
  ];
  BOSS.forEach(function (b) {
    EN[b[0]] = { name: b[1], terrain: T('A', 'B', 'B', 'C'), int: b[12], lead: b[13], luck: 9, title: b[2], cls: b[3], weapon: b[4], desc: b[14], hp: b[6], atk: b[7], def: b[8], spd: b[9], exp: b[10], gold: b[11], sprite: b[5], boss: true, ai: 'boss' };
    EN[b[0]].hist = { atk: b[15][0], int: b[15][1], lead: b[15][2], spd: b[15][3], luck: b[15][4], grd: b[15][5] };
    D.histSix = D.histSix || {}; D.histSix[b[1]] = b[15].slice();
    D.terrainHome[b[0]] = 'plain'; D.applyTerrain(b[0], EN[b[0]], true);
  });
  // 文聘（長坂橋）：升格成頭目，沿用文聘的名字與戰鬥圖
  EN.wenpin7 = Object.assign({}, EN.wenpin, { boss: true, ai: 'boss', title: '劉表舊將・降曹追兵', hp: 17000, atk: 184, def: 102, spd: 21, exp: 12600, gold: 8800, int: 30, lead: 46,
    hist: { atk: 200, int: 80, lead: 205, spd: 140, luck: 150, grd: 185 }, desc: '劉表舊將，江夏太守。劉琮降曹後，被曹操派來追擊劉備。他不敢直視劉備，只敢在橋頭遠遠喊話。' });
  D.terrainHome.wenpin7 = 'plain'; D.applyTerrain('wenpin7', EN.wenpin7, true);
  B.groups.c7boss2 = [['caochun', 'yan_cav', 'yan_cav', 'cao_vet', 'cao_vet']];
  B.groups.c7boss3 = [['xiahouen', 'chunyudao', 'yan_cav', 'cao_vet', 'cao_vet']];
  B.groups.c7boss4 = [['wenpin7', 'caochun', 'yan_cav', 'cao_vet', 'cao_vet']];
  B.rematch.ch7_cc_down = 'caochun'; EN.caochun_r = Object.assign({}, EN.caochun, { rematchOf: 'caochun' }); D.terrainHome.caochun_r = 'plain'; D.applyTerrain('caochun_r', EN.caochun_r, true);

  // ================= 裝備 =================
  E.caochun_spear = { name: '虎豹騎長槍', slot: 'weapon', wtype: '槍', mods: { pow: 104, spd: 2 }, price: 0, desc: '虎豹騎的長槍，槍桿上有一圈圈磨亮的握痕，是一天一夜三百里留下的。' };
  E.qinggang = { name: '青釭劍', slot: 'charm', mods: { atk: 6, spd: 3, lead: 3 }, price: 0, desc: '夏侯恩背的寶劍，據說砍鐵如泥。趙雲搶來之後，只當作護身的佩劍，不曾拔出傷人。' };
  E.renxin_seal = { name: '仁德之印', slot: 'charm', mods: { lead: 8, luck: 6, grd: 4 }, price: 0, desc: '百姓們湊錢刻的小木印，印面是「仁」字。刻得不好看，可是蓋出來很重。' };
  E.hj_cloak = { name: '漢津披風', slot: 'armor', mods: { def: 34, spd: 1 }, price: 0, desc: '關羽水軍給的披風，防水，帶著一點江風的味道。' };
  D.drops.caochun = ['caochun_spear', 1.0]; D.drops.caochun_r = ['caochun_spear', 0.2];

  // ================= 戰場地圖（世界7上的四個地點） =================
  const solid = {}; D.solidTiles.forEach(function (t) { solid[t] = 1; });
  const walk = function (m, x, y) { const ch = (m.tiles[y] || '')[x]; return ch !== undefined && !solid[D.legend[ch]]; };
  const w7 = nm.world7;
  const reachSet = (function () {
    const seen = new Set([w7.start.x + ',' + w7.start.y]), q = [[w7.start.x, w7.start.y]];
    while (q.length) { const c = q.shift(); [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(function (d) { const nx = c[0] + d[0], ny = c[1] + d[1], k = nx + ',' + ny; if (!seen.has(k) && walk(w7, nx, ny)) { seen.add(k); q.push([nx, ny]); } }); }
    return seen;
  })();
  const setTile = function (x, y, ch) { w7.tiles[y] = w7.tiles[y].slice(0, x) + ch + w7.tiles[y].slice(x + 1); };
  const placeGate = function (hx, hy) {
    let best = null;
    reachSet.forEach(function (k) {
      const p = k.split(','), x = +p[0], y = +p[1];
      if (w7.tiles[y][x] !== 'g' || !reachSet.has(x + ',' + (y + 1)) || w7.tiles[y + 1][x] === undefined) return;
      if (w7.warps.some(function (w) { return Math.abs(w.x - x) + Math.abs(w.y - y) < 4; })) return;
      const d = Math.abs(x - hx) + Math.abs(y - hy);
      if (!best || d < best.d) best = { x: x, y: y, d: d };
    });
    if (!best) throw new Error('no gate spot near ' + hx + ',' + hy);
    setTile(best.x, best.y, 'C'); if (w7.tiles[best.y + 1][best.x] === 'g') setTile(best.x, best.y + 1, ',');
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
    changban1: { name: '長坂坡', hint: [24, 40], flag: 'ch7_march', bg: 'grass', decor: [[3, 3, 'f'], [8, 4, 'X'], [15, 3, 'f'], [19, 5, 'X'], [5, 7, 'f'], [17, 12, 'f'], [4, 14, 'X'], [20, 15, 'f'], [11, 16, 'X'], [13, 2, 'f']] },
    changban2: { name: '長坂坡・亂軍', hint: [18, 38], flag: 'ch7_cc_down', bg: 'grass', decor: [[4, 4, 'X'], [9, 3, 'f'], [14, 5, 'X'], [19, 4, 'f'], [6, 12, 'X'], [12, 14, 'f'], [17, 13, 'X'], [20, 8, 'f'], [3, 16, 'f'], [8, 8, 'X']] },
    changban_bridge: { name: '長坂橋', hint: [34, 40], flag: 'ch7_zy_down', bg: 'grass', decor: [[5, 3, 'f'], [17, 3, 'f'], [3, 7, 'X'], [20, 7, 'X'], [6, 13, 'f'], [16, 13, 'f'], [11, 5, 'X'], [11, 14, 'X']] },
    hanjin: { name: '漢津', hint: [44, 30], flag: 'ch7_br_down', bg: 'grass', decor: [[4, 3, 'f'], [18, 3, 'f'], [3, 12, 'X'], [20, 12, 'X'], [11, 15, 'f'], [9, 4, 'X'], [14, 4, 'X']] }
  };
  Object.keys(FIELDS).forEach(function (id) {
    const f = FIELDS[id], g = placeGate(f.hint[0], f.hint[1]);
    nm[id] = { name: f.name, battleBg: f.bg, home: { map: 'world7' }, tiles: fieldRows(f.decor), start: { x: 2, y: 18, dir: 'up' },
      warps: [{ x: 2, y: 19, to: 'world7', tx: g.x, ty: g.y + 1, dir: 'down' }, { x: 3, y: 19, to: 'world7', tx: g.x, ty: g.y + 1, dir: 'down' }], npcs: [], objects: [] };
    w7.warps.push({ x: g.x, y: g.y, to: id, tx: 2, ty: 18, dir: 'up', need: 'seen_' + id, deny: 'world_unknown', bx: g.x, by: g.y + 1 });
    D.townIds.push(id); D.worldTowns[id] = { x: g.x, y: g.y, world: 'world7' };
    D.worldBackfill[id] = f.flag;
  });
  const L = function (key, lines) { S[key] = lines; };
  const N = function (map, id, name, sprite, x, y, dir, extra) { nm[map].npcs.push(Object.assign({ id: id, name: name, sprite: sprite, x: x, y: y, dir: dir || 'down', dialogue: id }, extra || {})); };

  // ================= 當陽：行軍的抉擇（護民行軍） =================
  const dy = nm.dangyang;
  N('dangyang', 'dy_zhuge', '諸葛亮', 71, 13, 8, 'down', { dialogue: 'c7_march', showIf: 'ch7_b1_end', hideIf: 'ch7_march' });
  L('c7_march', [
    { speaker: '諸葛亮', text: '主公，探子來報：曹純率虎豹騎，一天一夜行三百里，已過襄陽。我軍帶著十餘萬百姓，一天只能走十幾里。……再這樣走下去，追兵一定會在長坂坡追上我們。' },
    { speaker: '劉備', text: '先生，備不能丟下他們。可是……軍心與民心，只能顧一頭嗎？' },
    { speaker: '諸葛亮', text: '亮有三策，請主公擇一。', choices: [
      { label: '護民同行（民心不減）', set: { ch7_p1: true } },
      { label: '分兵護民（民心 −25）', add: { ch7_mx: -25 } },
      { label: '輕裝先行（民心 −60，得軍糧）', add: { ch7_mx: -60 }, act: { gold: 2400 } }
    ] },
    { speaker: '諸葛貓妖', text: '（……喵。歷史裡，劉備只回答了一句：「夫濟大事必以人為本，今人歸我，吾何忍棄去！」這句話後來寫進了正史。）', set: { ch7_march: true } },
    { speaker: '', text: '【護民行軍開始。民心起始為 100（千人），選擇與後續事件會讓它增減，結尾依民心給金錢。目標：前往長坂坡。】' }
  ]);
  // 民心起始值：進入選擇前就要有值（add 是累加，起始 100 由當陽父老那場設定）
  const elder = dy.npcs.find(function (n) { return n.id === 'dy_elder'; });
  if (elder) { S.c7_dyelder[S.c7_dyelder.length - 2].set = Object.assign({}, S.c7_dyelder[S.c7_dyelder.length - 2].set, { ch7_mx: 100 }); }

  // ================= 長坂坡：曹純 =================
  N('changban1', 'cb_caochun', '曹純', 66, 12, 5, 'down', { dialogue: 'c7_caochun', showIf: 'ch7_march', hideIf: 'ch7_cc_down', alts: [] });
  L('c7_caochun', [
    { speaker: '', text: '長坂坡上，塵土被風捲到天上。數千虎豹騎排成一道黑線，擋住了去路。後面，是密密麻麻的百姓和板車。' },
    { speaker: '曹純', text: '劉備！丞相有令：降者不殺。你帶著這麼多百姓，是在拖累他們！' },
    { speaker: '劉備', text: '拖累？……他們跟著備，是因為相信備。備也相信他們。曹將軍，退下吧。' },
    { speaker: '曹純', text: '嘴硬。虎豹騎！衝鋒！' },
    { speaker: '張飛', text: '來得好！大哥，二哥和孔明先生在後面護著百姓，這邊交給俺！' },
    { speaker: '趙雲', text: '末將護住主公家眷。……貓先生，這一仗，要快。' },
    { speaker: '諸葛貓妖', text: '（……喵。這是整場撤退最慘烈的時刻。我知道會失散，但不知道會失散得這麼徹底。）', act: { battle: 'c7boss2', flag: 'ch7_cc_down', after: 'c7_cc_after' } }
  ]);
  L('c7_cc_after', [
    { speaker: '曹純', text: '……撤！後軍壓上！……可惡，他們的百姓比兵還難纏！' },
    { speaker: '', text: '虎豹騎的衝鋒被擋了回去，可是陣型已經亂了。百姓四散奔逃，板車翻了一地，哭聲、喊聲混在一起。' },
    { speaker: '糜竺', text: '主公！糜夫人與少主不見了！亂軍中走散了！' },
    { speaker: '劉備', text: '……什麼！' },
    { speaker: '趙雲', text: '主公，末將去找！找不回夫人與少主，末將就不回來見主公！' },
    { speaker: '劉備', text: '子龍……（握住他的手）一定要活著回來。' },
    { speaker: '諸葛亮', text: '主公，百姓們還在混亂中。要不要先安頓他們？', choices: [
      { label: '先安頓百姓（民心不減）', add: { ch7_mx: 0 }, set: { ch7_p2: true } },
      { label: '先去找家眷（民心 −30）', add: { ch7_mx: -30 } }
    ] },
    { speaker: '', text: '【趙雲單騎衝入亂軍。目標：前往長坂坡・亂軍，找到糜夫人與少主。】', set: { ch7_cb_go: true } }
  ]);

  // ================= 亂軍：糜夫人、阿斗、夏侯恩（七進七出） =================
  N('changban2', 'cb_mifuren', '糜夫人', 12, 11, 7, 'down', { dialogue: 'c7_mifuren', showIf: 'ch7_cb_go', hideIf: 'ch7_adou' });
  L('c7_mifuren', [
    { speaker: '', text: '長坂坡亂軍深處，一堵倒塌的土牆後面，糜夫人抱著嬰孩，腿受了傷，坐在枯井邊上。' },
    { speaker: '趙雲', text: '夫人！末將趙雲，奉主公之命，來接夫人與少主！' },
    { speaker: '糜夫人', text: '將軍……妾身腿上有傷，走不動了。這孩子是劉家唯一的骨血，將軍，請你抱著他走！' },
    { speaker: '趙雲', text: '夫人，請上馬，末將步行護著夫人殺出去！' },
    { speaker: '糜夫人', text: '不可。你若為我，兩個都走不了。……妾身不能拖累將軍。將軍保住少主，就是保住主公！' },
    { speaker: '', text: '糜夫人把孩子放在趙雲懷裡，一轉身，投入了身後的枯井。（這一幕出自《三國演義》；《三國志》只記載：糜夫人死於亂軍之中。）' },
    { speaker: '趙雲', text: '……夫人！……（推倒土牆，掩住井口）末將趙雲，必將少主平安送到主公手上！' },
    { speaker: '諸葛貓妖', text: '（……喵。阿斗在趙雲懷裡睡著了，睡得很香。他不知道，有一位母親，剛剛為他做了選擇。）', set: { ch7_adou: true } },
    { speaker: '', text: '【趙雲懷抱阿斗。敵人，從四面八方圍了上來。】' }
  ]);
  N('changban2', 'cb_xiahouen', '夏侯恩', 67, 12, 6, 'down', { dialogue: 'c7_xiahouen', showIf: 'ch7_adou', hideIf: 'ch7_zy_down' });
  L('c7_xiahouen', [
    { speaker: '夏侯恩', text: '那個白袍小將！把懷裡的孩子留下！我是曹丞相的佩劍官，手裡這把「青釭劍」，砍鐵如泥！' },
    { speaker: '趙雲', text: '曹軍想要這孩子，先過我這一關！' },
    { speaker: '淳于導', text: '拿下他！一個人抱著孩子，能跑多遠！' },
    { speaker: '趙雲', text: '一個人，足夠。……貓先生，借你一點勇氣。' },
    { speaker: '諸葛貓妖', text: '（……喵。七進七出。我數了。一次，兩次，三次……我數到第七次的時候，我才發現我在發抖。）', act: { battle: 'c7boss3', flag: 'ch7_zy_down', after: 'c7_xiahouen_after' } }
  ]);
  L('c7_xiahouen_after', [
    { speaker: '夏侯恩', text: '……我的劍……我……' },
    { speaker: '淳于導', text: '撤……撤！' },
    { speaker: '', text: '趙雲一槍刺落夏侯恩，奪得青釭劍。他在亂軍中殺進殺出，白袍染成紅色，懷裡的孩子卻連一滴血都沒沾上。' },
    { speaker: '趙雲', text: '（低頭看著懷中的阿斗）……少主，沒事了。……（把青釭劍扛在背上）這把劍，借少主護身用。', act: { gear: ['qinggang'] } },
    { speaker: '', text: '（獲得「青釭劍」。目標：前往長坂橋，與張飛會合。）' }
  ]);

  // ================= 長坂橋：張飛斷橋、文聘 =================
  N('changban_bridge', 'cb_wenpin', '文聘', 19, 12, 5, 'down', { dialogue: 'c7_wenpin', showIf: 'ch7_zy_down', hideIf: 'ch7_br_down' });
  L('c7_wenpin', [
    { speaker: '', text: '長坂橋頭，張飛橫矛立馬。橋下是滾滾河水，橋對岸，是曹軍密密麻麻的旗幟。' },
    { speaker: '趙雲', text: '翼德！少主在此，平安無事！' },
    { speaker: '張飛', text: '好！子龍，你帶少主過橋去找大哥！這座橋，交給俺！' },
    { speaker: '文聘', text: '張將軍。……文聘奉丞相之命，追擊劉皇叔。不是不敬，而是軍命難違。' },
    { speaker: '張飛', text: '文聘！你原是荊州的將軍，如今替曹操追自己人的後頭，也不害臊嗎！' },
    { speaker: '文聘', text: '……（沉默，不敢直視）' },
    { speaker: '張飛', text: '燕人張翼德在此！誰敢與俺決一死戰！！！' },
    { speaker: '', text: '一聲怒吼，如雷貫耳。橋對岸的曹軍陣中，一員將領肝膽俱裂，當場墜馬而亡。（演義：夏侯傑被張飛嚇死。）' },
    { speaker: '諸葛貓妖', text: '（……喵。耳朵還在嗡嗡響。他一個人，一匹馬，一根矛，把一支軍隊擋在河對岸。）', act: { battle: 'c7boss4', flag: 'ch7_br_down', after: 'c7_wenpin_after' } }
  ]);
  L('c7_wenpin_after', [
    { speaker: '文聘', text: '……撤。（低聲）張將軍，文聘……對不住。' },
    { speaker: '張飛', text: '哼，滾！……（回頭）子龍，快去！' },
    { speaker: '', text: '張飛拆斷長坂橋，曹軍疑有伏兵，不敢輕進。劉備一行趁著這個空當，轉向漢津。' },
    { speaker: '諸葛亮', text: '主公，追兵暫退。漢津那邊，雲長已率水軍等候；劉琦公子也已帶江夏的人馬趕來。我們從那裡上船，前往江夏。', set: { ch7_hj_go: true } },
    { speaker: '', text: '【目標：前往漢津，與關羽、劉琦會合。】' }
  ]);

  // ================= 漢津：關羽、劉琦 =================
  N('hanjin', 'hj_guanyu', '關羽', 2, 6, 7, 'right', { dialogue: 'c7_hj_guan', showIf: 'ch7_hj_go' });
  L('c7_hj_guan', [
    { speaker: '關羽', text: '大哥！二哥我……（單膝跪地）船，已經備好了。' },
    { speaker: '劉備', text: '雲長！……你來得太及時了。' },
    { speaker: '關羽', text: '百姓呢？……（望向岸邊的人潮）二哥我……再去調幾艘船來。' },
    { speaker: '諸葛貓妖', text: '（……喵。關羽的船，一艘一艘開進漢水。每一艘都擠滿了人。）' }
  ]);
  N('hanjin', 'hj_liuqi', '劉琦', 10, 13, 6, 'down', { dialogue: 'c7_liuqi', showIf: 'ch7_hj_go', hideIf: 'ch7_end', alts: [{ flag: 'ch7_full', dialogue: 'c7_liuqi_full' }] });
  const END = [
    { speaker: '', text: '漢津渡口。風浪很大，關羽的水軍在江面上排開。劉琦帶著江夏的人馬，站在岸邊，臉色蒼白。' },
    { speaker: '劉琦', text: '皇叔！侄兒……來遲了。父親過世，後母和弟弟投降曹操，侄兒只能逃出襄陽。……皇叔，江夏還在侄兒手中，請皇叔屈駕。' },
    { speaker: '劉備', text: '賢侄不必自責。景升兄的恩，備一直記著。江夏，備來守。' },
    { speaker: '諸葛亮', text: '主公，曹操大軍壓境，單靠江夏守不住。亮願只身前往江東，與孫將軍商議聯盟之事。' },
    { speaker: '劉備', text: '……先生此去，十分危險。' },
    { speaker: '諸葛亮', text: '主公放心。亮此行，不為劉家，也為江東——曹操若得荊州，下一個就是江東。' },
    { speaker: '諸葛貓妖', text: '（……喵。長坂坡結束了，赤壁就要開始了。我回頭看了一眼岸邊，那些百姓的臉，我想我會記得很久很久。）' },
    { speaker: '', text: '【全軍登船，駛向江夏。長坂坡一戰，趙雲、張飛、百姓們，成為整場亂世裡最亮的一筆。】', set: { ch7_end: true }, act: { scale: { flag: 'ch7_mx', per: 40, label: '民心' } } }
  ];
  L('c7_liuqi', END);
  L('c7_liuqi_full', END.slice(0, -1).concat([Object.assign({}, END[END.length - 1], { act: { scale: { flag: 'ch7_mx', per: 40, label: '民心' }, gear: ['renxin_seal'], gold: 3000 } }), { speaker: '', text: '（一路護民到底，百姓們湊錢刻了一枚「仁德之印」，送給劉備。獲得「仁德之印」與 3000 金。）' }]));
  N('hanjin', 'hj_zhuge', '諸葛亮', 71, 8, 4, 'down', { dialogue: 'c7_hj_zhuge', showIf: 'ch7_hj_go' });
  L('c7_hj_zhuge', [{ speaker: '諸葛亮', text: '赤壁之前，還有一場硬仗：說服江東。……貓先生，你也一起去吧。亮需要有人，在孫權面前，替我撐著氣勢。' }]);
  N('hanjin', 'hj_sunqian', '孫乾', 10, 16, 8, 'left', { dialogue: 'c7_hj_sun', showIf: 'ch7_hj_go' });
  L('c7_hj_sun', [{ speaker: '孫乾', text: '皇叔，這一路走下來，我清點了人數：跟著皇叔過漢津的百姓，一共是……（翻了翻帳簿）……我還是不要說了，說出來，皇叔又要哭。' }]);

  // ================= 主線任務 =================
  D.mainQuest.push(
    { done: 'ch7_march', title: '在當陽聽孔明的行軍三策，做出抉擇', world: 'world7', to: 'dangyang', where: '當陽', hint: '諸葛亮站在當陽路口。選擇會影響「民心」，民心影響結尾的獎勵。' },
    { done: 'ch7_cc_down', title: '前往長坂坡，擋住曹純的虎豹騎', world: 'world7', to: 'changban1', where: '長坂坡', hint: '長坂坡在當陽南邊的原野上。' },
    { done: 'ch7_cb_go', title: '回應劉備的託付，趙雲去找糜夫人與少主', world: 'world7', to: 'changban1', where: '長坂坡', hint: '打完曹純之後的劇情會自動接上。' },
    { done: 'ch7_zy_down', title: '前往長坂坡・亂軍，趙雲七進七出', world: 'world7', to: 'changban2', where: '長坂坡・亂軍', hint: '在大地圖上找長坂坡西邊的另一個戰場。先找到糜夫人，再迎戰夏侯恩。' },
    { done: 'ch7_br_down', title: '前往長坂橋，張飛據水斷橋', world: 'world7', to: 'changban_bridge', where: '長坂橋', hint: '長坂橋在長坂坡東邊。' },
    { done: 'ch7_end', title: '前往漢津，與關羽、劉琦會合', world: 'world7', to: 'hanjin', where: '漢津', hint: '漢津在大地圖東邊，靠近江邊。找劉琦對話即可完成第七章。' }
  );
  D.mainQuestEnd = '第七章（荊州危局、長坂坡、漢津會合）已完成。諸葛亮出使東吳、赤壁之戰，將在後續版本登場。';
})();
