// 第八章（批次2）：草船借箭 → 蔣幹中計 → 苦肉計與詐降 → 連環計 → 借東風（南屏山） → 赤壁火攻 → 華容道。東吳諸將在這一段陸續登場。
// 標示：草船借箭、蔣幹盜書（反間計）、苦肉計、闞澤獻詐降書、龐統獻連環計、借東風、華容道義釋曹操＝《三國演義》；
//       周瑜與黃蓋以火攻破曹軍、黃蓋詐降（正史有「黃蓋獻策，以火攻之」）、曹操兵敗退走（正史曹操走華容道遇泥濘，自己燒船退軍）。
(function () {
  const D = window.DATA, B = D.battle, EN = B.enemies, E = D.equipment, S = D.dialogue, nm = D.maps;
  const T = function (p, f, m, s) { return { plain: p, forest: f, mountain: m, sea: s }; };

  // ================= 敵將 =================
  // [id, 名, 稱號, 兵種, 武器, 敵圖, 兵力, 攻, 守, 速, 經驗, 金, 智, 統, 說明, 歷史六項[武,智,統,速,運,守]]
  const BOSS = [
    ['maojie', '毛玠', '曹軍水寨督', '軍師', '扇', 51, 26000, 150, 118, 18, 15500, 10500, 70, 54, '曹操的東曹掾，管人事也管糧草。大霧裡聽見江上鼓聲，他先下令放箭，等發現不對已經射掉了十萬支。', [60, 165, 120, 90, 120, 90]],
    ['yujin8', '于禁', '曹軍水軍都督', '武將', '刀', 67, 34000, 214, 124, 20, 16500, 11000, 38, 68, '曹操麾下穩重的老將，奉命守水寨。江霧太濃，他不敢追，只敢在岸邊一排一排放箭。', [190, 138, 215, 130, 130, 200]],
    ['caizhong8', '蔡中', '詐降細作・蔡瑁之弟', '武將', '刀', 47, 26000, 216, 120, 21, 17000, 11500, 30, 44, '蔡瑁之弟，隨兄長降曹。曹操派他和蔡和假裝投降，去江東當臥底。被周瑜一眼看穿，反過來傳假情報。', [150, 70, 120, 120, 70, 110]],
    ['caihe', '蔡和', '詐降細作・蔡瑁族弟', '武將', '槍', 47, 24000, 210, 118, 22, 16800, 11300, 30, 42, '蔡中的搭檔。兩個人都不知道，自己的情報全是周瑜餵的，連怎麼被殺的都是照著周瑜的劇本走。', [145, 65, 115, 125, 70, 105]],
    ['dingfeng', '丁奉', '東吳少壯將', '武將', '槍', 41, 20000, 222, 126, 24, 17500, 11800, 34, 46, '年輕的東吳將軍，演義裡奉周瑜之命去南屏山殺孔明。結果趙雲的船比他的馬快，他連孔明的鞋都沒摸到。', [190, 90, 165, 180, 140, 140]],
    ['xusheng8', '徐盛', '東吳猛將', '武將', '刀', 60, 24000, 228, 130, 22, 18200, 12200, 36, 50, '和丁奉一同奉命去殺孔明。他其實對孔明並沒有惡意，只是軍令如山。後來赤壁大勝，他自己慢慢明白了這件事。', [205, 90, 190, 150, 150, 165]],
    ['zhangliao8', '張遼', '曹軍猛將・烏林斷後', '武將', '槍', 69, 28000, 238, 138, 25, 21000, 14000, 44, 62, '曹操軍中最能打的將領之一。赤壁大火後，他率領殘兵斷後，護著曹操一路向北。', [235, 150, 225, 190, 160, 200]],
    ['xuhuang8', '徐晃', '曹軍猛將・烏林斷後', '武將', '斧', 45, 26000, 236, 136, 23, 20500, 13500, 40, 58, '與張遼同為烏林斷後之將，斧法凌厲。他不是不想追，而是知道這場火燒下去，追不上了。', [232, 95, 200, 185, 150, 175]]
  ];
  BOSS.forEach(function (b) {
    EN[b[0]] = { name: b[1], terrain: T('A', 'B', 'B', 'C'), int: b[12], lead: b[13], luck: 9, title: b[2], cls: b[3], weapon: b[4], desc: b[14], hp: b[6], atk: b[7], def: b[8], spd: b[9], exp: b[10], gold: b[11], sprite: b[5], boss: true, ai: 'boss' };
    EN[b[0]].hist = { atk: b[15][0], int: b[15][1], lead: b[15][2], spd: b[15][3], luck: b[15][4], grd: b[15][5] };
    D.histSix = D.histSix || {}; if (b[0] !== 'caizhong8') D.histSix[b[1]] = b[15].slice();
    D.terrainHome[b[0]] = 'plain'; D.applyTerrain(b[0], EN[b[0]], true);
  });
  B.groups.c8boss1 = [['yujin8', 'maojie', 'jing_archer', 'jing_archer', 'cao_vet']];
  B.groups.c8boss2 = [['dingfeng', 'xusheng8', 'jing_soldier', 'jing_soldier', 'jing_archer']];
  B.groups.c8boss3 = [['caizhong8', 'caihe', 'jing_archer', 'jing_soldier', 'cao_vet']];
  B.groups.c8boss4 = [['zhangliao8', 'xuhuang8', 'yan_cav', 'cao_vet', 'cao_vet']];

  // ================= 裝備 =================
  E.arrow_bundle = { name: '借來的箭囊', slot: 'charm', mods: { spd: 4, luck: 5 }, price: 0, desc: '草船上插滿的箭，挑了一束最直的做成箭囊。每支箭羽都是曹軍的，帶著點北方的味道。' };
  E.east_wind_charm = { name: '東風符', slot: 'charm', mods: { int: 6, lead: 3, luck: 4 }, price: 0, desc: '七星壇上燒過的黃符，用紅線繫著。據說拿在手上，風會朝著你想要的方向吹。' };
  E.fire_ship_oil = { name: '火船引油', slot: 'charm', mods: { atk: 8, spd: 2 }, price: 0, desc: '黃蓋火船上剩下的一小罐引油。聞起來像是一整個冬天的怒氣。' };
  E.huarong_sash = { name: '華容道披巾', slot: 'armor', mods: { def: 42, lead: 3, luck: 3 }, price: 0, desc: '關羽在華容道上披過的披巾，沾了泥，也沾了一點人情。' };
  D.drops.zhangliao8 = ['huarong_sash', 1.0];

  // ================= 戰場地圖（世界8上的四個地點） =================
  const solid = {}; D.solidTiles.forEach(function (t) { solid[t] = 1; });
  const walk = function (m, x, y) { const ch = (m.tiles[y] || '')[x]; return ch !== undefined && !solid[D.legend[ch]]; };
  const w8 = nm.world8;
  const reachSet = (function () {
    const seen = new Set([w8.start.x + ',' + w8.start.y]), q = [[w8.start.x, w8.start.y]];
    while (q.length) { const c = q.shift(); [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(function (d) { const nx = c[0] + d[0], ny = c[1] + d[1], k = nx + ',' + ny; if (!seen.has(k) && walk(w8, nx, ny)) { seen.add(k); q.push([nx, ny]); } }); }
    return seen;
  })();
  const setTile = function (x, y, ch) { w8.tiles[y] = w8.tiles[y].slice(0, x) + ch + w8.tiles[y].slice(x + 1); };
  const placeGate = function (hx, hy) {
    let best = null;
    reachSet.forEach(function (k) {
      const p = k.split(','), x = +p[0], y = +p[1];
      if (w8.tiles[y][x] !== 'g' || !reachSet.has(x + ',' + (y + 1)) || w8.tiles[y + 1][x] === undefined) return;
      if (w8.warps.some(function (w) { return Math.abs(w.x - x) + Math.abs(w.y - y) < 4; })) return;
      const d = Math.abs(x - hx) + Math.abs(y - hy);
      if (!best || d < best.d) best = { x: x, y: y, d: d };
    });
    if (!best) throw new Error('no gate spot near ' + hx + ',' + hy);
    setTile(best.x, best.y, 'C'); if (w8.tiles[best.y + 1][best.x] === 'g') setTile(best.x, best.y + 1, ',');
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
    caochuan: { name: '江霧・草船', hint: [34, 12], flag: 'ch8_arrow_ask', bg: 'grass', decor: [[4, 3, 'f'], [18, 3, 'f'], [3, 12, 'X'], [20, 12, 'X'], [11, 15, 'f'], [9, 5, 'X'], [14, 5, 'X']] },
    nanping: { name: '南屏山', hint: [58, 14], flag: 'ch8_wind_ask', bg: 'grass', decor: [[5, 3, 'f'], [17, 3, 'f'], [3, 8, 'X'], [20, 8, 'X'], [6, 14, 'f'], [16, 14, 'f'], [11, 4, 'X'], [11, 15, 'X']] },
    chibi: { name: '赤壁・火攻', hint: [50, 32], flag: 'ch8_fire_go', bg: 'grass', decor: [[4, 3, 'f'], [18, 4, 'f'], [3, 12, 'X'], [20, 11, 'X'], [11, 15, 'f'], [8, 5, 'X'], [15, 6, 'X']] },
    huarong: { name: '華容道', hint: [60, 38], flag: 'ch8_wulin_down', bg: 'grass', decor: [[3, 4, 'f'], [19, 4, 'f'], [5, 12, 'X'], [18, 12, 'X'], [11, 5, 'f'], [8, 15, 'X'], [14, 15, 'X']] }
  };
  Object.keys(FIELDS).forEach(function (id) {
    const f = FIELDS[id], g = placeGate(f.hint[0], f.hint[1]);
    nm[id] = { name: f.name, battleBg: f.bg, home: { map: 'world8' }, tiles: fieldRows(f.decor), start: { x: 2, y: 18, dir: 'up' },
      warps: [{ x: 2, y: 19, to: 'world8', tx: g.x, ty: g.y + 1, dir: 'down' }, { x: 3, y: 19, to: 'world8', tx: g.x, ty: g.y + 1, dir: 'down' }], npcs: [], objects: [] };
    w8.warps.push({ x: g.x, y: g.y, to: id, tx: 2, ty: 18, dir: 'up', need: 'seen_' + id, deny: 'world_unknown', bx: g.x, by: g.y + 1 });
    D.townIds.push(id); D.worldTowns[id] = { x: g.x, y: g.y, world: 'world8' };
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

  // ================= 一、周瑜與孔明：十日造十萬箭 =================
  const zy = npcOf('chaisang', 'cs_zhouyu');
  L('c8_zy_arrow', [
    { speaker: '周瑜', text: '孔明先生，軍中正缺箭。水路交戰，十萬支是少不了的。……先生精通水戰，不知十日之內，能否督造十萬支箭？' },
    { speaker: '諸葛貓妖', text: '（……喵。陷阱。製箭一支就要好幾天，十萬支別說十天，一年都不夠。周瑜根本就是想用軍令把孔明逼進死路。）' },
    { speaker: '諸葛亮', text: '兵貴神速。曹軍就要到了，十天太久，……三日即可。' },
    { speaker: '周瑜', text: '……三日？先生，軍中無戲言！' },
    { speaker: '諸葛亮', text: '願立軍令狀。三日不辦，甘受重罰。', set: { ch8_arrow_ask: true } },
    { speaker: '魯肅', text: '先生！您……您這是做什麼！（小聲）您要我替您借船？……借二十條船，每船三十個軍士、青布幔子、束草千餘個？……好吧。這件事，肅替您保密。' },
    { speaker: '', text: '【目標：前往大地圖上的「江霧・草船」。第三天夜裡，江上起了大霧。】' }
  ]);
  L('c8_zy_arrow_wait', [{ speaker: '周瑜', text: '……三日之約，先生可別忘了。（他看起來心情很好。）' }]);

  // 草船借箭戰場
  N('caochuan', 'cc_zhuge', '諸葛亮', 71, 11, 8, 'down', { dialogue: 'c8_cc', showIf: 'ch8_arrow_ask', hideIf: 'ch8_arrow_done' });
  L('c8_cc', [
    { speaker: '', text: '三更時分，江上大霧彌漫，連船頭的火把都只剩一團暈。二十條草船，綁在一起，順流向曹軍水寨駛去。船上橫立青布幔，兩邊紮滿了草人。' },
    { speaker: '魯肅', text: '先生！霧這麼大，萬一曹軍出來攻擊我們……' },
    { speaker: '諸葛亮', text: '子敬，不必怕。曹操為人多疑，大霧裡不敢出戰，只敢放箭。……擂鼓！吶喊！' },
    { speaker: '', text: '鼓聲震天，曹軍水寨一陣大亂。毛玠與于禁急報曹操，曹操說：「重霧迷江，彼軍忽至，必有埋伏，不可輕動。」下令放箭。' },
    { speaker: '', text: '一萬支，兩萬支，……箭像下雨一樣射在草人上。草船一側插滿了箭，漸漸傾斜。孔明下令船頭掉轉，換另一面受箭。' },
    { speaker: '諸葛貓妖', text: '（……喵。我趴在船艙裡，數箭聲。數到一萬以後，我就睡著了，真的。）' },
    { speaker: '諸葛亮', text: '日出之前，霧將散。回航！（向曹軍水寨大喊）謝丞相賜箭！' },
    { speaker: '于禁', text: '……不好！我們被騙了！追！', act: { battle: 'c8boss1', flag: 'ch8_arrow_done', after: 'c8_cc_after' } }
  ]);
  L('c8_cc_after', [
    { speaker: '', text: '追兵被霧擋在身後。孔明的草船已經遠遠駛回了己方水寨。二十條船，每條船都插滿箭，一共十餘萬支。' },
    { speaker: '魯肅', text: '先生，您……您怎麼知道今天會起大霧？' },
    { speaker: '諸葛亮', text: '為將者，上知天文，下識地理，通奇門，曉陰陽，看陣圖，明兵勢。……亮三日前算過了，今夜有大霧。子敬，周都督要殺亮，這箭，就送給都督看看吧。' },
    { speaker: '諸葛貓妖', text: '（……喵。這段是演義的名場面。真正的歷史裡，用船受箭的是孫權：他在濡須口乘船觀察曹軍，曹軍亂箭射來，船偏重傾斜，孫權就掉轉船頭換另一面受箭。孔明只是借走了這個故事。）', set: { ch8_arrow_done: true }, act: { gear: ['arrow_bundle'] } },
    { speaker: '', text: '【獲得「借來的箭囊」。目標：回柴桑，向周瑜交差。】' }
  ]);

  // ================= 二、蔣幹盜書 =================
  P('chaisang', 'cs_jianggan', '蔣幹', 10, 12, 18, 'down', { dialogue: 'c8_jg', showIf: 'ch8_arrow_done', hideIf: 'ch8_jg_done' });
  L('c8_jg', [
    { speaker: '', text: '柴桑城門前，一個穿著儒衫、一臉自信的中年人正在探頭探腦。他是曹操帳下的幕賓，自稱是周瑜的同窗。' },
    { speaker: '蔣幹', text: '周公瑾是我的老同學。我這次來，不為曹丞相，只為敘舊。……（小聲）當然，順便勸降。' },
    { speaker: '周瑜', text: '子翼！好久不見！……來得正好，今晚我與你同榻而眠，只談舊事，不談軍國大事。' },
    { speaker: '', text: '當夜，周瑜假裝大醉，倒在榻上鼾聲如雷。蔣幹睡不著，起身在案上翻書，翻到一封信，落款是「蔡瑁、張允」。信裡寫著：不日將取曹操首級，獻於東吳。' },
    { speaker: '諸葛貓妖', text: '（……喵。這是演義最有名的反間計。真實歷史裡，蔡瑁、張允並沒有被周瑜用計除掉；蔣幹倒是真的去過江東勸降，只是被周瑜笑著送了回去。）' },
    { speaker: '蔣幹', text: '（悄悄把信藏入懷裡）……公瑾，我先走了！' },
    { speaker: '周瑜', text: '（翻身繼續打鼾）……（嘴角微微揚起）' },
    { speaker: '', text: '蔣幹連夜回到曹營，把信交給曹操。曹操大怒，立刻殺了蔡瑁、張允。等他冷靜下來，才發現：荊州降將裡最懂水戰的兩個人，已經沒了。', set: { ch8_jg_done: true } },
    { speaker: '', text: '【反間計成功。目標：回周瑜處，了解下一步。】' }
  ]);
  L('c8_jg_after', [{ speaker: '蔣幹', text: '……這個周公瑾，怎麼連打鼾都像是在演戲……（若有所思）' }]);

  // ================= 三、苦肉計與詐降 =================
  const hg = npcOf('chaisang', 'cs_huanggai');
  L('c8_hg_kr', [
    { speaker: '', text: '中軍大帳。周瑜召集眾將，商議破曹之策。帳外的風，比帳內的火氣還冷。' },
    { speaker: '黃蓋', text: '曹軍百萬，我軍不過數萬，久持必敗。末將以為，不如降了曹操，免得白白犧牲。' },
    { speaker: '周瑜', text: '……大膽黃蓋！竟敢在軍前說出這樣的話，擾亂軍心！左右！拖出去斬了！' },
    { speaker: '甘寧', text: '都督！黃公覆是三世老臣，功勞無數，請都督寬恕他這一次！' },
    { speaker: '周瑜', text: '……看在眾將面上，死罪免了。拖下去，重打一百軍棍！' },
    { speaker: '', text: '軍棍打到五十，黃蓋皮開肉綻，昏死過去。眾官苦苦哀求，周瑜才叫停。後來，黃蓋趴在床上，只輕輕說了一句：「痛，這下可值了。」' },
    { speaker: '黃蓋', text: '……（床上）貓先生。您不是說，這是演義嗎？……（笑）對，是演義。可是老夫這一頓打，是真的疼啊。' },
    { speaker: '諸葛貓妖', text: '（……喵。正史只寫「黃蓋獻策，用火攻」。「周瑜打黃蓋，一個願打一個願挨」是演義的諺語。總之黃蓋最後也沒白挨。）', set: { ch8_kr_done: true } },
    { speaker: '', text: '【苦肉計成功。目標：留意闞澤，他要替黃蓋送「詐降書」去曹營。】' }
  ]);
  L('c8_hg_after', [{ speaker: '黃蓋', text: '……（趴著）老夫的背，現在比赤壁的船板還硬。可是只要能燒了曹操的船，老夫再挨一百棍也值。' }]);
  hg.alts = [{ flag: 'ch8_kr_done', dialogue: 'c8_hg_after' }, { flag: 'ch8_jg_done', dialogue: 'c8_hg_kr' }];

  P('chaisang', 'cs_kanze', '闞澤', 6, 16, 18, 'down', { dialogue: 'c8_kz', showIf: 'ch8_kr_done', hideIf: 'ch8_zx_done' });
  L('c8_kz', [
    { speaker: '闞澤', text: '孔明先生，在下闞澤，會稽山陰人。黃公覆受了苦肉計，想託我送一封降書給曹丞相。……可是，曹操這人多疑，只怕一眼就識破。' },
    { speaker: '諸葛亮', text: '先生有三寸不爛之舌，敢上曹營，必然已經想好了說法。' },
    { speaker: '闞澤', text: '黃蓋為三世老臣，被周瑜辱於眾將之前，心中懷恨，願降丞相，並約好在某夜以青牙旗為號，引船來投。……老夫看過曹操的眼神，他起初不信，後來沉默了很久，才終於點了頭。' },
    { speaker: '', text: '闞澤乘一葉小舟，順江而下。曹操看了降書，一一細問，闞澤對答如流，神色自若。曹操最後哈哈大笑：「黃公覆受辱而降，這是人之常情啊。」' },
    { speaker: '諸葛貓妖', text: '（……喵。正史裡，黃蓋寫信給曹操詐降是真的，曹操也真的信了。據說當時「眾人皆曰：黃蓋降」，曹操嘆氣：「蓋以乞降，必詐也。」可是他還是賭了。）', set: { ch8_zx_done: true } },
    { speaker: '', text: '【詐降書已送出。目標：龐統即將到來。】' }
  ]);

  // ================= 四、連環計（龐統） =================
  P('chaisang', 'cs_pangtong', '龐統', 6, 20, 17, 'left', { dialogue: 'c8_pt', showIf: 'ch8_zx_done', hideIf: 'ch8_lh_done' });
  L('c8_pt', [
    { speaker: '', text: '江邊的小亭裡，一個相貌醜陋的男子正獨自喝酒。他不像文士，更像是個從田裡走回來的農夫。' },
    { speaker: '龐統', text: '孔明，好久不見。……水鏡先生曾說：「臥龍、鳳雛，得一可安天下。」亮兄是臥龍，統是鳳雛。' },
    { speaker: '諸葛亮', text: '士元兄！……您這是……' },
    { speaker: '龐統', text: '周公瑾的火攻，只欠一件事：曹軍戰船首尾相接，火才燒得連成一片。……我要去曹營獻一個計：連環計。' },
    { speaker: '諸葛亮', text: '（微笑）曹操不習水戰，兵士暈船生病。若用鐵索把船連起來，如履平地，士兵必定歡喜。……士元兄想得比亮還遠。' },
    { speaker: '諸葛貓妖', text: '（……喵。龐統獻連環計是演義情節，正史沒有。但歷史上曹軍確實「首尾相接」，所以黃蓋才說：「操軍方連船艦，首尾相接，可燒而走也。」）' },
    { speaker: '龐統', text: '亮兄，我去也。此去只有一個願望：燒完以後，我想回來。……你可別讓這一戰把你自己也燒進去。' },
    { speaker: '', text: '龐統扮作遊士，去曹營求見。曹操深以為然，下令將戰船以鐵索相連。幾天之後，整個曹軍水寨，如同一座鋪滿木板的浮城。', set: { ch8_lh_done: true } },
    { speaker: '', text: '【連環計已成。目標：回周瑜處，商討火攻。】' }
  ]);

  // ================= 五、借東風（南屏山） =================
  L('c8_zy_ill', [
    { speaker: '周瑜', text: '（扶著額頭，臉色蒼白）……火攻萬事俱備，只欠一事。……咳。' },
    { speaker: '諸葛亮', text: '都督的病，亮知道病根在哪。（取過紙筆，寫下十六個字）「欲破曹公，宜用火攻；萬事俱備，只欠東風。」' },
    { speaker: '周瑜', text: '……！（臉色一變，吐出一口血）先生，您……您知道瑜在想什麼……' },
    { speaker: '諸葛亮', text: '亮略通奇門之術，可借東風三日三夜。請都督在南屏山築一座壇，高九尺，三層，用二十四人持旗、執劍、守壇，亮自有安排。' },
    { speaker: '周瑜', text: '……好。三日三夜。……這次，若有一絲差池，瑜絕不放過。', set: { ch8_wind_ask: true } },
    { speaker: '', text: '【目標：前往大地圖上的「南屏山」。】' }
  ]);
  L('c8_zy_ill_wait', [{ speaker: '周瑜', text: '先生在南屏山祭風，……這風不來，瑜睡不著。' }]);

  N('nanping', 'np_zhuge', '諸葛亮', 71, 11, 6, 'down', { dialogue: 'c8_np', showIf: 'ch8_wind_ask', hideIf: 'ch8_wind_done' });
  L('c8_np', [
    { speaker: '', text: '南屏山頂。七星壇，高九尺，三層。第一層二十八宿旗，第二層六十四卦旗，第三層四人各持長竿。' },
    { speaker: '諸葛亮', text: '子龍，今日是十一月二十日。……我要登壇了。你在江口準備一艘快船，等風起，我們就走。' },
    { speaker: '趙雲', text: '末將一定準時在江口等候，軍師放心。' },
    { speaker: '', text: '孔明披髮仗劍，踏罡步斗。三日三夜，壇上的香煙越來越濃，風，卻一絲不動。' },
    { speaker: '諸葛貓妖', text: '（……喵。我蹲在壇下，數著天上的雲。……第三夜三更，我鼻子動了動，聞到一點點、東邊來的潮濕味。）' },
    { speaker: '', text: '三更時分，忽然江上起了風。旗幟朝西飄動。……東南風！壇下的士兵歡呼。' },
    { speaker: '徐盛', text: '……！軍令在身，不得不從。丁奉，上！殺了孔明，絕了後患！' },
    { speaker: '諸葛亮', text: '來得正好。……貓先生，借你一點風。', act: { battle: 'c8boss2', flag: 'ch8_wind_done', after: 'c8_np_after' } }
  ]);
  L('c8_np_after', [
    { speaker: '', text: '趙雲的快船早已等在江口。他一槍挑落了丁奉的馬鞍，孔明縱身跳上了船。船離岸的時候，徐盛還在岸上拿著刀，看著這艘越行越遠的小船。' },
    { speaker: '徐盛', text: '（把刀插回鞘）……好個孔明。他早就算好了。……丁奉，不用追了。' },
    { speaker: '諸葛貓妖', text: '（……喵。「借東風」是演義，歷史裡的赤壁起風，周瑜只是賭了一把冬至前後偶爾會轉東南風。不過這不妨礙這一段成為整本書最浪漫的一章。）' },
    { speaker: '', text: '【獲得「東風符」。徐盛認同孔明，決定留在他身邊看看。】', set: { ch8_wind_done: true }, act: { gear: ['east_wind_charm'], recruit: 'xusheng' } },
    { speaker: '', text: '【徐盛加入隊伍！目標：前往「赤壁・火攻」。】', set: { ch8_fire_go: true } }
  ]);

  // ================= 六、赤壁火攻（黃蓋火船、詐降） =================
  N('chibi', 'cb_huanggai', '黃蓋', 82, 11, 6, 'down', { dialogue: 'c8_cb', showIf: 'ch8_fire_go', hideIf: 'ch8_fire_down' });
  L('c8_cb', [
    { speaker: '', text: '十一月二十日夜，江面上，二十艘蒙著青布幔的戰船，順著東南風，緩緩向北岸駛去。船上，堆滿了灌了魚油的蘆葦與乾柴。' },
    { speaker: '黃蓋', text: '都督有令：以青牙旗為號。船離曹營二里，點火！……曹軍水寨，首尾相連，這是老天幫我們的忙。' },
    { speaker: '曹軍士兵', text: '……黃蓋來降了！黃公覆果然來投降了！船上全是軍糧，……咦，為什麼船頭的火把，亮得這麼不對勁？' },
    { speaker: '黃蓋', text: '（大吼）放火！！！' },
    { speaker: '', text: '二十艘火船同時燃起，借著東南風，直衝曹軍水寨。一條船連著一條船，火勢連成一片。整座江面，像是被點亮的一整條火龍。' },
    { speaker: '諸葛貓妖', text: '（……喵。這一段是正史，也是整場戰爭的轉折：《三國志》寫「時東南風急，蓋以十艘最著前，中江舉帆，……同時發火。火烈風猛，往船如箭，燒盡北船，延及岸上營落。」）' },
    { speaker: '周瑜', text: '全軍進擊！……蔡中、蔡和！你們兩個，今日是怎麼回事！' },
    { speaker: '蔡中', text: '……我們是來詐降的！可是，……怎麼周都督好像什麼都知道！', act: { battle: 'c8boss3', flag: 'ch8_fire_down', after: 'c8_cb_after' } }
  ]);
  L('c8_cb_after', [
    { speaker: '', text: '蔡中、蔡和在火光裡被甘寧一刀斬落船頭。曹軍水寨烈焰沖天，整個江面一片通紅。曹操站在岸邊，看著幾十條戰船，在自己面前一條條燒成灰。' },
    { speaker: '曹操', text: '……（沉默了很久）……撤。' },
    { speaker: '諸葛貓妖', text: '（……喵。這一場火，燒了一整夜。我想我一輩子都不會忘記那天晚上的天空。）', set: { ch8_fire_down: true } },
    { speaker: '', text: '【曹軍兵敗，北走烏林。目標：趙雲、關羽等人分頭堵截。前往大地圖上的「華容道」。】', set: { ch8_wulin_go: true } }
  ]);
  L('c8_cb_after2', [{ speaker: '黃蓋', text: '……老夫的背還在痛，不過看到這把火，值了。' }]);
  npcOf('chibi', 'cb_huanggai').alts = [{ flag: 'ch8_fire_down', dialogue: 'c8_cb_after2' }];
  npcOf('chibi', 'cb_huanggai').hideIf = undefined;
  // 華容道入口需要先打完火攻
  D.worldBackfill.huarong = 'ch8_wulin_down';

  // ================= 七、華容道：曹操殘兵、關羽義釋 =================
  N('huarong', 'hr_zhangliao', '張遼', 69, 11, 7, 'down', { dialogue: 'c8_hr', showIf: 'ch8_wulin_go', hideIf: 'ch8_wulin_down' });
  L('c8_hr', [
    { speaker: '', text: '華容道，是一條泥濘不堪的小路。前一夜的大雨，把路面泡成了爛泥。曹軍的敗兵，一邊走，一邊用草鋪路，馬陷在泥裡，拔不出腳。' },
    { speaker: '張遼', text: '丞相！後面追兵未到，您先走！這裡，交給末將！' },
    { speaker: '徐晃', text: '張將軍，末將與你一同斷後。……這一仗，我們不能退。' },
    { speaker: '諸葛貓妖', text: '（……喵。我說過，我不喜歡打仗。可是這一次，我也想看看，他們到底能走多遠。）', act: { battle: 'c8boss4', flag: 'ch8_wulin_down', after: 'c8_hr_after' } }
  ]);
  L('c8_hr_after', [
    { speaker: '', text: '曹軍殘兵被打散，只剩下一小隊人馬，在泥濘裡往前走。他們走到一處轉彎，忽然看到前面一支人馬擋住了去路。為首的紅臉大漢，長髯過腹，橫刀立馬，是關羽。' },
    { speaker: '曹操', text: '（苦笑）……雲長，別來無恙？今日兵敗至此，還請念在舊日交情，放條生路。' },
    { speaker: '關羽', text: '……（沉默）' },
    { speaker: '曹操', text: '雲長，昔日我待你不薄，上馬金、下馬銀，三日一小宴，五日一大宴。你曾說，他日必有報答。' },
    { speaker: '關羽', text: '……（長嘆一聲）丞相，今日之事，乃是公事。可是，雲長也記得，那日在白馬，是丞相讓我斬了顏良。五關六將，……罷了。', choices: [
      { label: '「雲長，讓路吧。」', set: { ch8_hr_free: true } },
      { label: '（什麼也不說，看著關羽）', set: { ch8_hr_free: true } }
    ] },
    { speaker: '關羽', text: '……（撥馬讓開）全軍，閃開。' },
    { speaker: '諸葛貓妖', text: '（……喵。孔明早就算好了：曹操命不該絕，關羽重情義，一定會放人。所以他故意派關羽去守華容道，賣曹操一個人情。這段是《三國演義》的名場面，正史中並沒有這件事。）' },
    { speaker: '', text: '曹操一行人，狼狽地走過了華容道。回頭看了一眼，關羽還站在原地，一動不動。', set: { ch8_hr_done: true } },
    { speaker: '', text: '【赤壁之戰結束。曹操北返，留下曹仁守南郡。目標：回柴桑，與周瑜慶功。】' }
  ]);
  L('c8_hr_after2', [{ speaker: '關羽', text: '……（望著遠方）雲長此生，只欠這一回。' }]);
  N('huarong', 'hr_guanyu', '關羽', 2, 12, 9, 'down', { dialogue: 'c8_hr_after2', showIf: 'ch8_hr_done' });

  // ================= 八、柴桑：周瑜的各階段、東吳諸將 =================
  L('c8_zy_win', [
    { speaker: '周瑜', text: '先生，赤壁之戰已畢，曹操北返。……瑜今日起，才真的知道：這世上，有人的智謀能比我快一步。' },
    { speaker: '諸葛亮', text: '都督過獎。此戰首功，在都督，也在黃公覆。' },
    { speaker: '周瑜', text: '先生，瑜有一句話：他日若有機會，願與先生再並肩一戰。' },
    { speaker: '', text: '【東吳諸將前來道賀。黃蓋、程普、周泰、韓當，願加入孔明軍。】', set: { ch8_win: true }, act: { recruit: 'huanggai' } },
    { speaker: '程普', text: '孔明軍師，老夫程普，也想看看，您接下來的打算。', act: { recruit: 'chengpu' } },
    { speaker: '周泰', text: '周泰，願為軍師護衛。', act: { recruit: 'zhoutai' } },
    { speaker: '韓當', text: '韓當，願為軍師放箭。', act: { recruit: 'handang' } },
    { speaker: '', text: '【黃蓋、程普、周泰、韓當加入隊伍！第八章批次2完成。】' }
  ]);
  L('c8_zy_end', [{ speaker: '周瑜', text: '南郡，是下一場仗。……先生，瑜想親自去。' }]);
  L('c8_zy_arrow_pending', [{ speaker: '周瑜', text: '先生，十萬支箭，三日後我要見到。' }]);

  // 周瑜依旗標逐階段換對話（最新階段優先）
  zy.alts = [
    { flag: 'ch8_win', dialogue: 'c8_zy_end' },
    { flag: 'ch8_hr_done', dialogue: 'c8_zy_win' },
    { flag: 'ch8_wind_done', dialogue: 'c8_zy_ill_wait' },
    { flag: 'ch8_wind_ask', dialogue: 'c8_zy_ill_wait' },
    { flag: 'ch8_lh_done', dialogue: 'c8_zy_ill' },
    { flag: 'ch8_arrow_done', dialogue: 'c8_zy_arrow_wait' },
    { flag: 'ch8_arrow_ask', dialogue: 'c8_zy_arrow_pending' },
    { flag: 'ch8_zy_join', dialogue: 'c8_zy_arrow' }
  ];
  zy.hideIf = undefined;
  // 蔣幹中計之後：蔣幹換成事後台詞
  npcOf('chaisang', 'cs_jianggan').alts = [{ flag: 'ch8_jg_done', dialogue: 'c8_jg_after' }];
  npcOf('chaisang', 'cs_jianggan').hideIf = undefined;

  // ================= 其他東吳將登場 =================
  const tsc = npcOf('chaisang', 'cs_taishici');
  L('c8_tsc_join', [
    { speaker: '太史慈', text: '先生，草船借箭的消息，已經傳遍江東了。……太史慈，願用這張弓，替先生守一段夜路。', act: { recruit: 'taishici' } },
    { speaker: '', text: '【太史慈加入隊伍！】' }
  ]);
  tsc.alts = [{ flag: 'ch8_arrow_done', dialogue: 'c8_tsc_join' }];
  L('c8_tsc_after', [{ speaker: '太史慈', text: '先生，這張弓，我會一直帶著。' }]);
  P('chaisang', 'cs_lingtong', '凌統', 84, 4, 20, 'right', { dialogue: 'c8_lt', showIf: 'ch8_jg_done' });
  L('c8_lt', [
    { speaker: '凌統', text: '先生，在下凌統，字公績。家父凌操，被甘寧射殺，……這事，我記得。可是現在大敵當前，我們都有同一個敵人。', act: { recruit: 'lingtong' } },
    { speaker: '', text: '【凌統加入隊伍！】' }
  ]);
  L('c8_lt_after', [{ speaker: '凌統', text: '……甘興霸，等這一仗打完，我們再說。' }]);
  npcOf('chaisang', 'cs_lingtong').alts = [{ flag: 'recruited_lingtong', dialogue: 'c8_lt_after' }];
  P('chaisang', 'cs_lvmeng', '呂蒙', 85, 22, 20, 'left', { dialogue: 'c8_lm', showIf: 'ch8_zx_done' });
  L('c8_lm', [
    { speaker: '呂蒙', text: '先生，在下呂蒙，字子明。……從前我只會打仗，不讀書。吳侯勸我多讀書，我才知道，原來兵書裡，有這麼多有趣的事。', act: { recruit: 'lvmeng' } },
    { speaker: '', text: '【呂蒙加入隊伍！】' }
  ]);
  L('c8_lm_after', [{ speaker: '呂蒙', text: '先生，吳下阿蒙，不是以前的阿蒙了。' }]);
  npcOf('chaisang', 'cs_lvmeng').alts = [{ flag: 'recruited_lvmeng', dialogue: 'c8_lm_after' }];
  P('fankou', 'fk_jiangqin', '蔣欽', 89, 8, 10, 'down', { dialogue: 'c8_jq', showIf: 'ch8_lh_done' });
  L('c8_jq', [
    { speaker: '蔣欽', text: '蔣欽，字公奕。……聽說先生的水軍，缺人手。在下不才，願跟隨左右。', act: { recruit: 'jiangqin' } },
    { speaker: '', text: '【蔣欽加入隊伍！】' }
  ]);
  L('c8_jq_after', [{ speaker: '蔣欽', text: '先生，有事您吩咐。' }]);
  npcOf('fankou', 'fk_jiangqin').alts = [{ flag: 'recruited_jiangqin', dialogue: 'c8_jq_after' }];
  P('chaisang', 'cs_luxun', '陸遜', 86, 14, 20, 'down', { dialogue: 'c8_lx', showIf: 'ch8_wind_done' });
  L('c8_lx', [
    { speaker: '陸遜', text: '在下陸遜，字伯言。……聽說先生借東風，在下好奇，想來看看先生用什麼辦法。', act: { recruit: 'luxun' } },
    { speaker: '', text: '【陸遜加入隊伍！】' }
  ]);
  L('c8_lx_after', [{ speaker: '陸遜', text: '先生，這風，原來是從您的心裡吹出來的。' }]);
  npcOf('chaisang', 'cs_luxun').alts = [{ flag: 'recruited_luxun', dialogue: 'c8_lx_after' }];
  P('chaisang', 'cs_sunshangxiang', '孫尚香', 88, 18, 12, 'down', { dialogue: 'c8_ssx', showIf: 'ch8_hr_done' });
  L('c8_ssx', [
    { speaker: '孫尚香', text: '孔明先生！我是孫尚香，吳侯的妹妹。……聽說你們把曹操打得落花流水，我也想去看看。', act: { recruit: 'sunshangxiang' } },
    { speaker: '', text: '【孫尚香加入隊伍！東吳諸將全部登場。】' }
  ]);
  L('c8_ssx_after', [{ speaker: '孫尚香', text: '嘿嘿，下次打仗，一定要帶我。' }]);
  npcOf('chaisang', 'cs_sunshangxiang').alts = [{ flag: 'recruited_sunshangxiang', dialogue: 'c8_ssx_after' }];

  // ================= 主線任務 =================
  D.mainQuest.push(
    { done: 'ch8_arrow_ask', title: '與周瑜立下三日造箭的軍令狀', world: 'world8', to: 'chaisang', where: '柴桑', hint: '再找一次周瑜。' },
    { done: 'ch8_arrow_done', title: '草船借箭：到「江霧・草船」借十萬支箭', world: 'world8', to: 'caochuan', where: '江霧・草船', hint: '在大地圖東北邊的江面。' },
    { done: 'ch8_jg_done', title: '蔣幹盜書：到柴桑城門口看熱鬧', world: 'world8', to: 'chaisang', where: '柴桑', hint: '城門口有個東張西望的儒生。' },
    { done: 'ch8_kr_done', title: '苦肉計：找黃蓋', world: 'world8', to: 'chaisang', where: '柴桑', hint: '黃蓋在城中，蔣幹的信之後，會有大事發生。' },
    { done: 'ch8_zx_done', title: '闞澤獻詐降書', world: 'world8', to: 'chaisang', where: '柴桑', hint: '找闞澤。' },
    { done: 'ch8_lh_done', title: '龐統獻連環計', world: 'world8', to: 'chaisang', where: '柴桑', hint: '江邊小亭有個喝酒的男人。' },
    { done: 'ch8_wind_ask', title: '周瑜病倒，孔明寫下十六字', world: 'world8', to: 'chaisang', where: '柴桑', hint: '回去找周瑜。' },
    { done: 'ch8_wind_done', title: '南屏山借東風', world: 'world8', to: 'nanping', where: '南屏山', hint: '在大地圖東邊偏北的山上。' },
    { done: 'ch8_fire_down', title: '赤壁火攻：黃蓋詐降放火', world: 'world8', to: 'chibi', where: '赤壁・火攻', hint: '大地圖南邊的江岸。' },
    { done: 'ch8_wulin_down', title: '烏林追擊：擊敗張遼、徐晃', world: 'world8', to: 'huarong', where: '華容道', hint: '大地圖東南方的泥濘小路。' },
    { done: 'ch8_hr_done', title: '華容道，關羽放曹操', world: 'world8', to: 'huarong', where: '華容道', hint: '打完後劇情自動接上。' },
    { done: 'ch8_win', title: '回柴桑向周瑜慶功，東吳諸將入夥', world: 'world8', to: 'chaisang', where: '柴桑', hint: '找周瑜。' }
  );
  D.mainQuestEnd = '第八章（東吳結盟、赤壁之戰、華容道）已完成。南郡之爭、荊州四郡，將在後續版本登場。';
})();
