// 第八章「東吳結盟與赤壁」（批次1）：漢津會合之後 → 夏口（魯肅來訪） → 柴桑（舌戰群儒、見孫權、激周瑜） → 孫劉結盟。
// 標示：舌戰群儒、激周瑜（銅雀台賦）是《三國演義》；魯肅主張聯劉抗曹、周瑜分析曹軍不利水戰是《三國志》。
// 地圖由 data/ch8world.js 產生（tools/build_ch8.py）。草船借箭、苦肉計、赤壁水戰留給批次 2；村、洞、山口留給批次 3。
(function () {
  const D = window.DATA, B = D.battle, E = D.equipment, S = D.dialogue, nm = D.maps;

  // ================= 通往第八章的關門（世界7 → 世界8） =================
  (function () {
    const w7 = nm.world7, y = 20, x7 = 62, solidCh = 'qkpejulrCKVGQP';
    for (let x = 44; x < x7; x++) { const ch = w7.tiles[y][x]; if (solidCh.indexOf(ch) < 0 && 'gYM~Ta,.'.indexOf(ch) >= 0) w7.tiles[y] = w7.tiles[y].slice(0, x) + ',' + w7.tiles[y].slice(x + 1); }
    for (let dy = -1; dy <= 1; dy += 2) { const ch = w7.tiles[y + dy][x7]; if (solidCh.indexOf(ch) < 0) w7.tiles[y + dy] = w7.tiles[y + dy].slice(0, x7) + 'Q' + w7.tiles[y + dy].slice(x7 + 1); }
    w7.tiles[y] = w7.tiles[y].slice(0, x7) + 'P' + w7.tiles[y].slice(x7 + 1);
    w7.warps.push({ x: x7, y: y, to: 'world8', tx: 3, ty: 24, dir: 'right', need: 'ch7_end', deny: 'ch8_sealed' });
    S.ch8_sealed = [{ speaker: '', text: '大地圖東邊的大路，通往江夏與江東。劉備軍要先在漢津與劉琦、關羽會合，把長坂坡的事情收拾完，才走得了這條路。' }];
  })();
  Object.assign(D.worldBackfill, { xiakou: 'ch7_end', chaisang: 'ch8_go', fankou: 'ch8_go' });

  // ================= 城鎮房屋 =================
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
  const HOUSES = {
    xiakou: [
      { name: '夏口官署', size: 'big', chest: { id: 'h8_xk_a', gold: 3000, item: { herb3: 3, tonic3: 3 }, msg: '官署偏廳的矮櫃裡，是劉琦留給客人的一袋盤纏。' },
        npc: { name: '官署小吏', sprite: 10, lines: ['小吏：夏口是江夏的水陸要衝，向來是黃祖守的，黃祖被孫家殺了以後，就由公子劉琦接手。', '小吏：劉皇叔一行人來得突然，府裡連床鋪都不夠，大家擠一擠吧。'] } },
      { kind: 'inn', id: 'inn', name: '夏口客棧', keeper: '掌櫃', sprite: 4, hello: '夏口客棧，這陣子住的都是荊州逃難來的。住一晚吧，船夫說明天江上有風。' },
      { kind: 'weapon', name: '夏口武器店', keeper: '鐵匠', sprite: 11 },
      { kind: 'armor', name: '夏口防具店', keeper: '甲冑匠', sprite: 8 },
      { kind: 'general', name: '夏口雜貨店', keeper: '掌櫃', sprite: 4 }
    ],
    chaisang: [
      { name: '柴桑儒士宅', size: 'big', chest: { id: 'h8_cs_a', gold: 3200, item: { herb3: 3, tonic3: 3 }, msg: '儒士宅書房的架子上，夾著幾張沒來得及送出去的拜帖和一小袋銀子。' },
        npc: { name: '老儒', sprite: 6, lines: ['老儒：柴桑城這幾天，全是在吵要不要降曹。我年紀大了，不吵，只聽。', '老儒：聽說今天有個荊州來的書生，要上議事廳跟張子布先生辯論。這城裡讀書人都擠去看了。'] } },
      { kind: 'inn', id: 'inn', name: '柴桑客棧', keeper: '掌櫃', sprite: 4, hello: '柴桑客棧，近來連鄰縣的人都來了，都想打聽曹軍的動向。住一晚吧。' },
      { kind: 'weapon', name: '柴桑武器店', keeper: '鐵匠', sprite: 11 },
      { kind: 'armor', name: '柴桑防具店', keeper: '甲冑匠', sprite: 8 },
      { kind: 'general', name: '柴桑雜貨店', keeper: '掌櫃', sprite: 4 }
    ],
    fankou: [
      { name: '樊口漁家', size: 'small', chest: { id: 'h8_fk_a', gold: 1800, item: { herb3: 2, tonic3: 2 }, msg: '漁網堆下面壓著一個陶罐，裡面是一年的魚錢。' },
        npc: { name: '漁婦', sprite: 6, lines: ['漁婦：樊口這裡，江水一年到頭都不平靜。夏天漲水，冬天起霧，漁船都不敢出遠。', '漁婦：聽說十一月，江上會起東風，那是一年裡難得的事。……不過我活了五十年，沒見過冬天吹東風。'] } },
      { kind: 'inn', id: 'inn', name: '樊口客棧', keeper: '掌櫃', sprite: 4, hello: '樊口客棧，窗外就是長江。住一晚吧，江風大，夜裡睡得熟。' },
      { kind: 'general', name: '樊口雜貨店', keeper: '掌櫃', sprite: 4 }
    ]
  };
  Object.keys(HOUSES).forEach(function (town) {
    const tm = nm[town], doors = D.ch8Doors[town];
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
        const n = h.npc, key = 'h8_' + town + '_' + i + '_0_0';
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


  // ================= 夏口：魯肅來訪 =================
  P('xiakou', 'xk_liuqi', '劉琦', 10, 12, 10, 'down', { dialogue: 'c8_liuqi', showIf: 'ch7_end', hideIf: 'ch8_go' });
  L('c8_liuqi', '劉琦', [
    '皇叔、軍師，夏口雖然小，水軍還有萬人。……只是我手上的兵，擋不住曹操。',
    { speaker: '諸葛亮', text: '公子不必擔心。亮已經想好：必須有一個人，願意跟曹操打。這個人，在江東。' },
    '東吳的使者魯子敬，昨天已經到夏口了。他說是來弔唁先父，……我看，是來探我們的底。'
  ]);
  P('xiakou', 'xk_lusu', '魯肅', 81, 14, 13, 'down', { dialogue: 'c8_lusu', showIf: 'ch7_end', hideIf: 'ch8_go', alts: [{ flag: 'ch8_go', dialogue: 'c8_lusu_after' }] });
  L('c8_lusu', '魯肅', [
    { speaker: '', text: '夏口客棧的門口，一位寬袍大袖、神情溫厚的中年人，正在向劉備一行人拱手。' },
    '在下魯肅，字子敬，奉吳侯之命來弔唁劉荊州。……順便，想問皇叔，接下來打算去哪裡？',
    { speaker: '劉備', text: '備與蒼梧太守吳巨有舊，打算去投他。' },
    '吳巨？那個人是庸才，又遠在嶺南，皇叔去了，只怕是羊入虎口。……皇叔，曹操已經到了荊州，下一步就是江東。吳侯孫仲謀，聰明仁惠，禮賢下士，江東六郡，兵精糧足。若皇叔與吳侯結盟，共抗曹操，才是上策。',
    { speaker: '諸葛亮', text: '子敬先生所言，正合亮意。事情緊急，亮願隨先生去見吳侯。' },
    { speaker: '劉備', text: '先生此去，凶險萬分。……只能拜託先生了。' },
    { speaker: '諸葛貓妖', text: '（……喵。這是《三國志》裡的事：魯肅在當陽長坂見到劉備，就勸他聯合孫權。魯肅是整場赤壁之戰最早主張聯劉抗曹的人。他勸，周瑜才決，孔明才能順水推舟。）', set: { ch8_go: true } },
    { speaker: '', text: '【第八章　東吳結盟　開始。目標：往東越過關門，前往江東的柴桑城。】' }
  ]);
  L('c8_lusu_after', '魯肅', ['先生，江東的路不遠。……只是到了柴桑，只怕比曹操的百萬大軍還難纏。那裡坐著一屋子的老儒。']);
  P('xiakou', 'xk_jiangxia', '江夏水兵', 7, 17, 11, 'left', { dialogue: 'c8_xkman' });
  L('c8_xkman', '水兵', ['夏口的船，看起來多，其實大多是漁船。真要跟曹軍打水戰，只怕一排大浪就翻了。', '聽說曹操手下的荊州水軍，有幾千條戰船，是蔡瑁和張允練出來的。……我們劉公子手上的，是從前黃祖的舊船。']);

  // ================= 柴桑：舌戰群儒 =================
  P('chaisang', 'cs_gate', '城門兵', 7, 8, 16, 'down', { dialogue: 'c8_gateman' });
  L('c8_gateman', '城門兵', ['柴桑城最近，每天都有荊州逃難的人來。有的說曹操有百萬大軍，有的說只有十萬。……我們也不知道該聽誰的。']);
  P('chaisang', 'cs_zhangzhao', '張昭', 10, 12, 10, 'down', { dialogue: 'c8_zz', showIf: 'ch8_go', alts: [{ flag: 'ch8_zz_x', dialogue: 'c8_zz_lose' }] });
  L('c8_zz', '張昭', [
    { speaker: '', text: '柴桑議事廳前，擠滿了人。一位鬚髮斑白的老臣站在階前，目光如炬。' },
    '在下張昭，字子布。聽說先生自比管仲、樂毅，可有此事？',
    { speaker: '諸葛亮', text: '不過是平日戲言，不敢當。' },
    '那劉豫州三顧先生於草廬，如魚得水，本該席捲荊襄。結果呢？曹操一來，新野火燒、長坂潰敗，先生，管仲樂毅，也不過如此吧？',
    { speaker: '諸葛貓妖', text: '（……喵。這是《三國演義》第四十三回「舌戰群儒」的第一場。張昭是東吳主和派的領袖。孔明的回答，會決定這座城接下來的風向。）' },
    { speaker: '諸葛亮', text: '亮要怎麼回答張公？', choices: [
      { label: '「韓信不過數千人，一戰而破趙。勝負不在人多，在用人。」', set: { ch8_d1: true } },
      { label: '「劉豫州十萬百姓跟著，人多勢眾，曹操不足為懼。」', set: { ch8_zz_x: true } },
      { label: '「張公說得對，亮無話可說。」', set: { ch8_zz_x: true } }
    ] }
  ]);
  L('c8_zz_lose', '張昭', [
    '先生這番話，說得含糊其辭。……或許是因為，先生自己也沒有底氣？',
    { speaker: '諸葛貓妖', text: '（……喵。這一題答歪了。再想想：孔明從來不是靠人多贏的。）', set: { ch8_zz_x: false } }
  ]);
  L('c8_zz_win', '張昭', [
    '……',
    '先生辯才無礙，老夫佩服。……只是，辯得過老夫，辯不過曹操的百萬大軍。',
    { speaker: '諸葛貓妖', text: '（張昭的臉，從白轉紅，又從紅轉白。那一刻，整個議事廳安靜得連毛筆掉地都聽得見。）' }
  ]);
  nm.chaisang.npcs[nm.chaisang.npcs.length - 1].alts.unshift({ flag: 'ch8_d1', dialogue: 'c8_zz_win' });
  // 張昭答完之後仍站在原地：用另一位 NPC 接力，張昭本人 hideIf 後由「同位老臣」留台詞
  P('chaisang', 'cs_yufan', '虞翻', 10, 14, 13, 'down', { dialogue: 'c8_yf', showIf: 'ch8_d1', alts: [{ flag: 'ch8_yf_x', dialogue: 'c8_yf_lose' }] });
  L('c8_yf', '虞翻', [
    '虞翻，字仲翔。……曹操百萬之眾，戰將千員，龍驤虎視，平吞江夏。先生以為，該怎麼辦？',
    { speaker: '諸葛貓妖', text: '（第二場。虞翻比張昭年輕，說話更衝。）' },
    { speaker: '諸葛亮', text: '亮要怎麼回答虞先生？', choices: [
      { label: '「曹操收袁紹、劉表的烏合之眾，號稱百萬，實不足懼。」', set: { ch8_d2: true } },
      { label: '「百萬大軍確實可怕，不如早點投降，保全百姓。」', set: { ch8_yf_x: true } },
      { label: '「那就拼了，打到最後一個人！」', set: { ch8_yf_x: true } }
    ] }
  ]);
  L('c8_yf_lose', '虞翻', ['先生這話，不像是談兵，像是在鬥氣。……您是不是，有些累了？', { speaker: '諸葛貓妖', text: '（……喵。換一個答法。孔明的重點是「曹操的兵不是鐵板一塊」。）', set: { ch8_yf_x: false } }]);
  L('c8_yf_win', '虞翻', ['……原來如此。曹操收的是降兵，而不是人心。……是翻考慮不周。', '這一場，翻認輸。']);
  nm.chaisang.npcs[nm.chaisang.npcs.length - 1].alts.unshift({ flag: 'ch8_d2', dialogue: 'c8_yf_win' });
  P('chaisang', 'cs_buzhi', '步騭', 4, 17, 11, 'left', { dialogue: 'c8_bz', showIf: 'ch8_d2', alts: [{ flag: 'ch8_bz_x', dialogue: 'c8_bz_lose' }] });
  L('c8_bz', '步騭', [
    '步騭，字子山。……孔明先生莫非，是想學蘇秦、張儀，來遊說東吳的？',
    { speaker: '諸葛貓妖', text: '（第三場。這一題要答得謙和，又要答得硬。）' },
    { speaker: '諸葛亮', text: '亮要怎麼回答子山先生？', choices: [
      { label: '「蘇秦、張儀都是豪傑，有匡扶之謀。不似曹操那般欺君罔上之輩。」', set: { ch8_d3: true } },
      { label: '「對，亮就是來騙吳侯的。」', set: { ch8_bz_x: true } },
      { label: '「先生說得是，亮還是回去好了。」', set: { ch8_bz_x: true } }
    ] }
  ]);
  L('c8_bz_lose', '步騭', ['先生何必動氣？……不過看來，是被我猜中了。', { speaker: '諸葛貓妖', text: '（……喵。再想想，孔明不會示弱，也不會自貶。）', set: { ch8_bz_x: false } }]);
  L('c8_bz_win', '步騭', ['……先生，您說得好。步騭口無遮攔，請見諒。', '去見吳侯吧。……子敬早就在那邊等了。']);
  nm.chaisang.npcs[nm.chaisang.npcs.length - 1].alts.unshift({ flag: 'ch8_d3', dialogue: 'c8_bz_win' });

  // ================= 柴桑：面見孫權 =================
  P('chaisang', 'cs_lusu', '魯肅', 81, 10, 12, 'right', { dialogue: 'c8_cs_lusu', showIf: 'ch8_d3', hideIf: 'ch8_sq_done' });
  L('c8_cs_lusu', '魯肅', [
    { speaker: '', text: '三場舌戰，議事廳的老儒們安靜下來。魯肅快步迎上，臉上帶著按不住的笑。' },
    '先生，辛苦了。吳侯已經在後堂等您。……他還沒下決心。曹操的書信，三天前就送到了，上面只有一句話：「今治水軍八十萬眾，方與將軍會獵於吳。」',
    { speaker: '諸葛貓妖', text: '（……喵。這是《三國志》裡真的存在的書信：曹操寫給孫權的「會獵於吳」。孫權把信給群臣看，大家嚇得面無人色。）' },
    { speaker: '', text: '【目標：到柴桑的後堂，面見吳侯孫權。】' }
  ]);
  P('chaisang', 'cs_sunquan', '孫權', 61, 15, 8, 'down', { dialogue: 'c8_sq', showIf: 'ch8_d3', hideIf: 'ch8_sq_done' });
  L('c8_sq', '孫權', [
    { speaker: '', text: '柴桑後堂，紫髯碧眼的青年，正坐在案前。案上放著一封信，信封已經被捏得發皺。' },
    '孤，孫權。先生從荊州來，一路辛苦。……曹操的信，孤已經看了。先生，你說吧：孤該怎麼辦？',
    { speaker: '諸葛亮', text: '亮只說三件事：第一，曹操北方未平，馬超、韓遂尚在關西，是他的後患；第二，曹軍遠來疲憊，不習水戰；第三，荊州新降，人心未附。……將軍若能以江東之眾，與中原抗衡，不如早日與之絕交；若不能，何不按兵束甲，北面而事之？' },
    '……若劉豫州，為何不降？',
    { speaker: '諸葛亮', text: '田橫，齊國的壯士，尚能守義不辱。劉豫州王室之胄，英才蓋世，眾士仰慕，如水之歸海。事若不濟，此乃天也，安能復為之下乎？' },
    '……！……（孫權站起身，袖子甩開，轉身走進了內室。）',
    { speaker: '魯肅', text: '先生，您這句話，真是……把吳侯逼到牆角了。……不過，這是好事。吳侯的脾氣，就是被逼到牆角才肯出手的。' },
    { speaker: '諸葛貓妖', text: '（……喵。這是《三國演義》的「激將法」，用在孫權身上。《三國志》裡，孫權其實早就想打，只是群臣不一。孔明這句話，更多是在替他解開心結。）' },
    { speaker: '魯肅', text: '大都督周公瑾，剛剛從鄱陽回到柴桑。……他一句話，比整個議事廳的老儒都管用。先生，我帶您去見他。', set: { ch8_sq_done: true } },
    { speaker: '', text: '【目標：去見周瑜。周瑜住在柴桑城內。】' }
  ]);
  // 柴桑的東吳將領（閒談）：批次 3 起可以招收
  P('chaisang', 'cs_huanggai', '黃蓋', 82, 6, 12, 'right', { dialogue: 'c8_hg', showIf: 'ch8_go' });
  L('c8_hg', '黃蓋', ['老夫黃蓋，三代跟著孫家。……聽說曹操那邊，船都用鐵鎖連起來？老夫倒想，看看這些鎖，禁不禁得起火。']);
  P('chaisang', 'cs_chengpu', '程普', 91, 8, 14, 'down', { dialogue: 'c8_cp', showIf: 'ch8_go' });
  L('c8_cp', '程普', ['程普，字德謀。年輕人都叫我「程公」。……我與公瑾的交情，起初並不好。後來才知道，他是真的懂水戰。']);
  P('chaisang', 'cs_zhoutai', '周泰', 83, 19, 14, 'down', { dialogue: 'c8_zt', showIf: 'ch8_go' });
  L('c8_zt', '周泰', ['……（他不說話，只是指了指衣襟。衣襟下，是一道又一道刀疤。）', '……十二處。吳侯替我數過。']);
  P('chaisang', 'cs_handang', '韓當', 90, 20, 10, 'left', { dialogue: 'c8_hd', showIf: 'ch8_go' });
  L('c8_hd', '韓當', ['韓當，字義公。……聽說劉皇叔的軍隊裡，有位老黃忠，箭術了得？改天倒想比一比。']);

  // ================= 柴桑：周瑜 =================
  P('chaisang', 'cs_zhouyu', '周瑜', 80, 13, 15, 'down', { dialogue: 'c8_zy', showIf: 'ch8_sq_done', hideIf: 'ch8_zy_join' });
  L('c8_zy', '周瑜', [
    { speaker: '', text: '一位風姿俊朗、腰懸長劍的青年將軍，正站在院中。他身後是一架琴，琴弦還在微微顫動。' },
    '在下周瑜，字公瑾。……先生遠來，辛苦了。聽說，先生在議事廳，說得群儒啞口？',
    { speaker: '諸葛亮', text: '都督過獎。亮來，只為一事：曹操發兵，江東是戰是降？' },
    '……曹操雖託名漢相，其實是漢賊。……不過，這話是我說得出口，孔明先生說得出口，吳侯，不一定說得出口。……先生，此事，您怎麼看？',
    { speaker: '諸葛貓妖', text: '（……喵。小心。這裡是《三國演義》最有名的情節：孔明故意不勸周瑜，反而說：曹操要的是二喬。）' },
    { speaker: '諸葛亮', text: '亮有一個辦法，不必勞師動眾：只要送兩個人過江，曹操百萬之眾，就會卸甲捲旗而退。' },
    '……哪兩個人？',
    { speaker: '諸葛亮', text: '曹操在漳河新造銅雀台，要選天下美女，充實其中。他聽說江東喬公有二女，大喬、小喬，沉魚落雁、閉月羞花。曹植作「銅雀台賦」，裡面有一句：「攬二喬於東南兮，樂朝夕之與共」。' },
    { speaker: '周瑜', text: '……！（他手中的琴弦「錚」地斷了一根。）……先生，這話，可有證據？' },
    { speaker: '諸葛亮', text: '都督若不信，亮可以把賦，背給您聽。' },
    { speaker: '周瑜', text: '……不必了。……大喬是伯符的夫人，小喬，是瑜的妻子。……曹操，欺人太甚！' },
    { speaker: '諸葛貓妖', text: '（……喵。這段是演義的杜撰：真正的「銅雀台賦」裡，根本沒有「二喬」。曹植那時才十歲上下，赤壁之戰兩年後才造銅雀台。杜牧才在詩裡寫「銅雀春深鎖二喬」。但是，故事就是這麼好看。）' },
    { speaker: '周瑜', text: '……吳侯那邊，瑜自己去說。曹軍雖眾，卻有四個致命傷：北方未平，後顧有憂；舍鞍馬，仗舟楫，非其所長；時值隆冬，馬無藁草；中原士卒遠來，水土不服，必生疾病。……先生，這一戰，孫劉兩家，一起打！', act: { recruit: 'zhouyu' } },
    { speaker: '魯肅', text: '都督終於點頭了。……先生，請讓肅隨軍同行，替兩家傳話。', act: { recruit: 'lusu' } },
    { speaker: '', text: '【周瑜、魯肅加入隊伍！孫劉聯盟成立。……不過，周瑜的心裡，已經悄悄記下了另一件事。】', set: { ch8_zy_join: true } },
    { speaker: '', text: '【目標：第八章前半完成。草船借箭、苦肉計、赤壁之戰，將在後續版本登場。】' }
  ]);
  L('c8_zy_after', '周瑜', ['孔明先生，瑜想過了：曹軍十萬、二十萬，我們有的是辦法。……只是，先生的智謀，瑜有時會覺得，太可怕了。']);
  nm.chaisang.npcs[nm.chaisang.npcs.length - 1].alts = [{ flag: 'ch8_zy_join', dialogue: 'c8_zy_after' }];
  nm.chaisang.npcs[nm.chaisang.npcs.length - 1].hideIf = undefined;
  P('chaisang', 'cs_taishici', '太史慈', 87, 24, 12, 'left', { dialogue: 'c8_tsc', showIf: 'ch8_zy_join' });
  L('c8_tsc', '太史慈', ['太史慈，字子義。……這把弓，從孔融那邊帶到劉繇，再帶到孫伯符，如今到了吳侯手上。……曹操要來，我們就用箭回敬。']);

  // ================= 樊口：劉備軍駐地 =================
  P('fankou', 'fk_soldier', '劉備軍士兵', 7, 12, 12, 'right', { dialogue: 'c8_fk', showIf: 'ch8_go' });
  L('c8_fk', '士兵', ['皇叔把大營扎在樊口。……聽說軍師去江東了。我們也不知道，是去借兵，還是去借命。']);

  // ================= 主線任務 =================
  D.mainQuest.push(
    { done: 'ch8_go', title: '第八章：在夏口見東吳使者魯肅', world: 'world8', to: 'xiakou', where: '夏口', hint: '漢津會合之後，劉備軍順江而下。夏口客棧門口，魯肅在等你們。' },
    { done: 'ch8_d1', title: '前往柴桑，與張昭舌戰', world: 'world8', to: 'chaisang', where: '柴桑', hint: '柴桑在大地圖東南邊。張昭站在議事廳前。答案不對，就再問一次。' },
    { done: 'ch8_d3', title: '繼續與虞翻、步騭舌戰', world: 'world8', to: 'chaisang', where: '柴桑', hint: '一個一個找，答案都在孔明的說法裡。' },
    { done: 'ch8_sq_done', title: '面見吳侯孫權', world: 'world8', to: 'chaisang', where: '柴桑', hint: '孫權在後堂，魯肅會替你帶路。' },
    { done: 'ch8_zy_join', title: '說服大都督周瑜，成立孫劉聯盟', world: 'world8', to: 'chaisang', where: '柴桑', hint: '周瑜住在柴桑城內，院子裡有一架琴。' }
  );
  D.mainQuestEnd = '第八章前半（夏口、柴桑、舌戰群儒、孫劉結盟）已完成。草船借箭、苦肉計、連環計、借東風、赤壁之戰，將在後續版本登場。';
})();
