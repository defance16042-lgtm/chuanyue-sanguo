// 第六章 批次 2（續）：三座村莊（檀溪村、白河村、竹林村）、兩座洞穴（臥龍後山洞、檀溪暗河洞）、四條支線與兵書《司馬法》
// 洞穴地圖在 data/ch6caves.js、村莊地圖在 data/ch6world.js（都由 tools/build_ch6.py 產生）。
(function () {
  const D = window.DATA, B = D.battle, E = D.equipment, S = D.dialogue, nm = D.maps, en = B.enemies;
  const T = function (p, f, m, s) { return { plain: p, forest: f, mountain: m, sea: s }; };
  const sold = function (n, t) { return [{ speaker: n, text: t }]; };

  // ================= 洞穴頭目 =================
  en.zhanghu = { name: '張虎', terrain: T('B', 'B', 'A', 'C'), int: 44, lead: 58, luck: 10, title: '荊北叛將', cls: '山賊將', weapon: '斧', desc: '原是荊州軍的小將，嫌劉表軍令太嚴，帶著一幫人躲進臥龍崗後山的洞裡當了山大王。他放話：誰敢來，就讓誰聽一聽什麼叫「臥龍」。', hp: 44000, atk: 214, def: 100, spd: 22, exp: 12000, gold: 8000, sprite: 47, boss: true, ai: 'boss' };
  en.zhangyun = { name: '張允', terrain: T('B', 'B', 'A', 'C'), int: 70, lead: 62, luck: 10, title: '荊州水軍都督', cls: '山賊將', weapon: '槍', desc: '蔡瑁麾下的水軍都督，檀溪一帶的水道都由他把守。傳說當年有人在這裡被追殺，騎著一匹白馬，一躍三丈，跳過了這條溪。', hp: 58000, atk: 224, def: 112, spd: 20, exp: 13500, gold: 9000, sprite: 19, boss: true, ai: 'boss' };
  B.groups.cave12boss = [['zhanghu'].concat(B.groups.field19[0].slice(0, 4))];
  B.groups.cave13boss = [['zhangyun'].concat(B.groups.field19[1].slice(0, 4))];
  B.groups.cave12g1 = [B.groups.field19[0].slice(0, 4)]; B.groups.cave12g2 = [B.groups.field19[0].slice(0, 5).reverse()];
  B.groups.cave13g1 = [B.groups.field19[1].slice(0, 4)]; B.groups.cave13g2 = [B.groups.field19[1].slice(0, 5).reverse()];
  const GENS = [
    { k: 'cave12', boss: 'zhanghu', field: 'field19', title: '荊北山賊將領', where: '臥龍後山洞', names: ['盜洞頭目', '南陽刀客', '荊山獵手'], sprites: [3, 12, 19], atk: 168, def: 80, spd: 20,
      says: ['這是山大王的洞，讀書人走錯路了吧？……不是走錯？那更糟。', '刀客不講道理，只講刀。你們講道理的，先把刀放下。', '荊山的獵手，獵過熊、獵過虎，還沒獵過貓。今天開張。'] },
    { k: 'cave13', boss: 'zhangyun', field: 'field19', title: '荊州水軍將領', where: '檀溪暗河洞', names: ['暗河撐篙人', '水軍舊部', '蔡家家將'], sprites: [12, 3, 19], atk: 172, def: 82, spd: 19,
      says: ['檀溪的暗河我撐了十年，閉著眼睛都不會翻船。你們進得來，出得去嗎？', '我是張都督的舊部，水上的事我最懂，陸上的事……我也沒打算懂。', '蔡家的家將，只認蔡家的令。你們再往前，我就當是來砸場子。'] }
  ];
  const FRAC = [0.22, 0.32, 0.45];
  GENS.forEach(function (g) {
    const bs = en[g.boss];
    g.names.forEach(function (nmn, i) {
      const id = 'gen_' + g.k + (i ? '_' + (i + 1) : '');
      en[id] = { name: nmn, terrain: T('B', 'B', 'A', 'C'), int: 30, lead: 40, luck: 8, title: g.title, cls: '將領', weapon: '刀', desc: '鎮守' + g.where + '的將領，兵多將廣，比尋常守衛難纏得多。',
        hp: Math.round(bs.hp * FRAC[i] / 10) * 10, atk: g.atk, def: g.def, spd: g.spd, exp: Math.round(bs.exp * FRAC[i]), gold: Math.round(bs.gold * FRAC[i]), sprite: g.sprites[i], boss: true, ai: 'boss' };
      B.groups[id] = [[id].concat(B.groups[g.field][0].slice(0, 4))];
      S[id] = [{ speaker: nmn, text: g.says[i] }, { speaker: '', text: nmn + '擺開架勢，身後的兵卒也圍了上來。', act: { battle: id, flag: id + '_down', after: id + '_after' } }];
      S[id + '_after'] = [{ speaker: nmn, text: '……好身手。算我技不如人，路給你們讓開。' }];
    });
  });
  ['zhanghu', 'zhangyun'].forEach(function (id) { D.terrainHome[id] = 'mountain'; });
  GENS.forEach(function (g) { g.names.forEach(function (_, i) { D.terrainHome['gen_' + g.k + (i ? '_' + (i + 1) : '')] = 'mountain'; }); });
  Object.keys(en).filter(function (k) { return /^(zhanghu|zhangyun|gen_cave1[23])/.test(k); }).forEach(function (k) { D.applyTerrain(k, en[k], true); });

  // ================= 裝備、道具、兵書 =================
  Object.assign(E, {
    wl_helm: { name: '臥龍書生巾', slot: 'helm', mods: { def: 18, grd: 7, int: 3 }, price: 0, desc: '藏在後山洞裡的書生頭巾，布裡縫了薄薄的鐵絲，看起來斯文，其實擋得住刀。' },
    wl_boots: { name: '山居布靴', slot: 'boots', mods: { spd: 11, def: 6 }, price: 0, desc: '隱士穿的厚底布靴，走在竹林和山徑上沒有半點聲音。' },
    wl_charm: { name: '臥龍山符', slot: 'charm', mods: { int: 12, lead: 8, luck: 4 }, price: 0, desc: '後山洞深處的符牌，握著它，彷彿聽得見有人在遠處低聲吟誦《梁父吟》。' },
    zhanghu_axe: { name: '張虎山大王斧', slot: 'weapon', wtype: '斧', mods: { pow: 102, spd: 1 }, price: 0, desc: '張虎的大斧，斧背上用刀刻著兩個字：「臥龍」，筆畫歪歪斜斜。' },
    tx_spear: { name: '檀溪水軍槍', slot: 'weapon', wtype: '槍', mods: { pow: 104, spd: 1 }, price: 0, desc: '荊州水軍的長槍，槍桿浸過檀溪的水，握起來總是涼涼的。' },
    tx_cloak: { name: '檀溪蓑甲', slot: 'armor', mods: { def: 40, spd: 1 }, price: 0, desc: '水軍穿的蓑衣甲，內襯鯨皮，不怕水，也不怕箭。' },
    tx_charm: { name: '躍馬符', slot: 'charm', mods: { spd: 7, luck: 7, lead: 6 }, price: 0, desc: '檀溪暗河洞的信物。據說帶著它的人，遇上絕境時，運氣總會好那麼一點。' },
    zhangyun_blade: { name: '張允水軍刀', slot: 'weapon', wtype: '刀', mods: { pow: 106, spd: 1 }, price: 0, desc: '張允的佩刀，刀鞘上掛著一串荊州水軍的銅鈴。' },
    q_liangfu_charm: { name: '梁父吟護符', slot: 'charm', mods: { int: 10, lead: 11, luck: 4 }, price: 0, desc: '隆中書僮縫的小護符，布面上繡著一個小小的「亮」字，針腳比他寫的字整齊。' },
    q_tx_boots: { name: '渡河蓑靴', slot: 'boots', mods: { spd: 12, def: 7 }, price: 0, desc: '檀溪老船夫送的靴子，靴底刻著水波紋，踩在濕地上不打滑。' },
    q_sj_helm: { name: '水鏡門生巾', slot: 'helm', mods: { def: 19, grd: 8, int: 4 }, price: 0, desc: '水鏡莊門生送的頭巾，裡頭夾著一張小紙條：「知人者智，自知者明。」' }
  });
  D.drops.zhanghu = ['zhanghu_axe', 1.0]; D.drops.zhangyun = ['zhangyun_blade', 1.0];
  B.items.relic_liangfu = { name: '梁父吟抄本', desc: '隆中書僮珍藏的《梁父吟》抄本，被山賊搶走，藏在臥龍後山洞。要還給他。', price: 0, quest: true };
  B.items.relic_renwu = { name: '人物志竹簡', desc: '水鏡莊門生遺失的《人物志》竹簡，被水軍搜走，藏在檀溪暗河洞。要還給他。', price: 0, quest: true };
  B.items.relic_bell = { name: '馬頸的銅鈴', desc: '白河渡口老嫗失落的銅鈴，是一匹白馬頸上的舊物，藏在檀溪暗河洞一層。要還給她。', price: 0, quest: true };
  // 兵書《司馬法》：新花樣「號令」——指定一名同伴，在這一步之後立刻再行動一次（既有兵書都是攻、守、回復或狀態）
  B.skills.sima_ling = { name: '司馬法・號令', tp: 10, kind: 'rally', target: 'ally', fx: 'up_b' };
  B.bookSkills.sima = 'sima_ling'; B.bookNames.sima = '司馬法';

  // ================= 洞穴的對話 =================
  S.cave12_g1 = [{ speaker: '山洞哨兵', text: '站住！這是臥龍崗的後山洞，山大王的地盤！' }, { speaker: '關羽', text: '讓開。', act: { battle: 'cave12g1', flag: 'cave12_g1_down', after: 'cave12_g1_after' } }];
  S.cave12_g1_after = sold('山洞哨兵', '……過去吧。山大王今天心情不好。');
  S.cave12_g2 = [{ speaker: '洞中頭目', text: '再往裡走，就是張大王的大廳了。你們到底想幹什麼？' }, { speaker: '張飛', text: '俺老張，來問問這山洞，是誰讓你們占的！', act: { battle: 'cave12g2', flag: 'cave12_g2_down', after: 'cave12_g2_after' } }];
  S.cave12_g2_after = sold('洞中頭目', '……你們贏了。大王就在前面。');
  S.cave12_sp = [{ speaker: '採藥的書童', text: '我是隆中諸葛先生家的書僮，來後山採藥，結果山洞被人占了，連藥簍都被扣下。' },
    { speaker: '採藥的書童', text: '這點藥草是我藏在石縫裡的，給你們帶著。要是見到張虎，替我說一句：這座山是讀書人的，不是山大王的。', choices: [{ label: '收下藥草', act: { give: { herb3: 4, tonic3: 3 }, once: 'cave12_sp_done' } }, { label: '不用了' }] }];
  S.cave12_sp_after = sold('採藥的書童', '先生說，做人要讀書，也要會躲。我兩樣都還在學。');
  S.cave12_boss = [
    { speaker: '張虎', text: '終於有人找到我的洞了。我張虎在荊北，說一不二，誰也別想在我的山上大聲說話。' },
    { speaker: '劉備', text: '張壯士，這山裡住著一位隱士，我們此來是拜訪，並非為難你。' },
    { speaker: '張虎', text: '隱士？我最討厭隱士。整天躲在山裡，卻比我這個山大王還出名。' },
    { speaker: '諸葛貓妖', text: '……喵，他不知道，將來他最討厭的那個人，會讓天下人都記住「臥龍」這兩個字。' },
    { speaker: '張虎', text: '貓在嘀咕什麼？看斧！', act: { battle: 'cave12boss', flag: 'cave12_down', after: 'cave12_after' } }];
  S.cave12_after = [
    { speaker: '張虎', text: '……輸了。這山，還給讀書人。' },
    { speaker: '關羽', text: '張壯士，斧法不錯，可惜用錯了地方。' },
    { speaker: '張虎', text: '我只是……不想一輩子當個無名小將罷了。你們走吧。' }];
  S.cave13_g1 = [{ speaker: '水軍哨兵', text: '站住！檀溪暗河洞，荊州水軍重地！' }, { speaker: '關羽', text: '讓開。', act: { battle: 'cave13g1', flag: 'cave13_g1_down', after: 'cave13_g1_after' } }];
  S.cave13_g1_after = sold('水軍哨兵', '……進去吧。張都督的脾氣，比暗河的水還冷。');
  S.cave13_g2 = [{ speaker: '洞中小頭目', text: '再往裡走，就是張都督的水道了。想過去，先問我手裡的槍。' }, { speaker: '張飛', text: '俺老張，專門來問槍！', act: { battle: 'cave13g2', flag: 'cave13_g2_down', after: 'cave13_g2_after' } }];
  S.cave13_g2_after = sold('洞中小頭目', '……你們贏了。都督就在前面。');
  S.cave13_sp = [{ speaker: '渡河的漁夫', text: '我是檀溪邊打魚的，水軍把暗河封了，連我的魚簍都被沒收。' },
    { speaker: '渡河的漁夫', text: '這點藥草是我藏在船底的，給你們帶著。要是見到張允，替我問他：魚簍可以不還，水路，能不能讓開？', choices: [{ label: '收下藥草', act: { give: { herb3: 4, tonic3: 4 }, once: 'cave13_sp_done' } }, { label: '不用了' }] }];
  S.cave13_sp_after = sold('渡河的漁夫', '檀溪的水看起來淺，其實很深。你們小心。');
  S.cave13_boss = [
    { speaker: '張允', text: '終於來人了。我張允鎮守檀溪，從沒讓任何一個外人走過這條暗河。' },
    { speaker: '劉備', text: '張都督，我們只是路過荊州，並無惡意。' },
    { speaker: '張允', text: '路過？蔡將軍說過，當年有個姓劉的，在這裡被人追得跳了溪。那個人，是不是你？' },
    { speaker: '諸葛貓妖', text: '……喵，那匹馬躍過了三丈，跳進了歷史。我們現在要不要也跳一個？' },
    { speaker: '張允', text: '少廢話！看槍！', act: { battle: 'cave13boss', flag: 'cave13_down', after: 'cave13_after' } }];
  S.cave13_after = [
    { speaker: '張允', text: '……輸了。檀溪的水，今天特別冷。' },
    { speaker: '張飛', text: '都督，下次打仗，記得先看看對面是誰。' },
    { speaker: '張允', text: '……我記住了。你們走吧。' }];

  // ================= 村莊 =================
  const SLOTS = [[3, 2]];
  const innLines = function (who, hello) { return [{ speaker: who, text: hello, choices: [{ label: '住宿 30金', act: { rest: true } }, { label: '不住了' }] }]; };
  const vShop = function (town, name, keeper) {
    const id = town + '_general';
    D.shopKinds[id] = 'general'; D.shopNames[id] = name; D.shops[id] = D.shops.medic4;
    S['shop_' + id] = [{ speaker: keeper, text: '這裡是' + name + '，藥品和雜貨都有。多備幾包藥，保命用。', choices: [{ label: '看看', act: { shop: id } }, { label: '不用了' }] }];
    return id;
  };
  const VHOUSES = {
    tanxi: [
      { name: '檀溪老船夫的家', size: 'small', chest: { id: 'h_tx_a', gold: 3200, item: { herb3: 3, tonic3: 3 }, msg: '船槳底下壓著一小袋擺渡的賺頭。' },
        npc: { name: '老船夫', sprite: 10, lines: ['老船夫：檀溪的水，看起來窄，其實一躍過不去的。我撐了四十年船，只見過一匹馬，一躍就過去了。', '老船夫：那一天，一個姓劉的大人，騎著白馬，被人追到溪邊。馬陷進水裡，他喊了一聲：「的盧，今日厄我！」馬就像是聽懂了，一縱三丈。', '老船夫：我就站在岸上看，手裡的篙都忘了放下。……後來我想，有些馬，是為了一個人才生出來的。'] } },
      { kind: 'general', name: '檀溪雜貨店', keeper: '掌櫃', sprite: 4 },
      { kind: 'inn', id: 'inn', size: 'big', name: '檀溪客棧', keeper: '掌櫃', sprite: 4, hello: '檀溪客棧，窗外就是溪水，睡覺聽得見水聲。據說當年有位貴人，在這裡換過一身濕衣服。住一晚吧？' }
    ],
    baihe: [
      { name: '白河渡口老嫗的家', size: 'small', chest: { id: 'h_bh_a', gold: 3000, item: { tonic3: 3, herb3: 3 }, msg: '灶台旁的米缸底下，藏著一小袋渡河錢。' },
        npc: { name: '渡口老嫗', sprite: 12, lines: ['老嫗：白河是新野南邊的小河，水不深，可是一到夏天，上游一下雨，整條河就漲得嚇人。', '老嫗：我年輕的時候，聽老人說過，這條河將來要淹過一支大軍。我那時候笑他們：河這麼淺，怎麼淹軍隊？……老人沒回答，只是嘆氣。', '老嫗：你們要是在河邊紮營，別選河灘，往高處走。這是白河教我的事。'] } },
      { kind: 'general', name: '白河雜貨店', keeper: '掌櫃', sprite: 4 },
      { kind: 'inn', id: 'inn', size: 'big', name: '白河客棧', keeper: '掌櫃', sprite: 4, hello: '白河客棧，夜裡河水的聲音比白天大。住一晚吧，睡著了就聽不見了。' }
    ],
    zhulin: [
      { name: '竹林隱士的家', size: 'small', chest: { id: 'h_zl_a', gold: 3400, msg: '書架背後的竹筒裡，藏著一小袋隱士攢的銀兩。' },
        npc: { name: '竹林隱士', sprite: 10, lines: ['隱士：這片竹林是我種的，每一根都比我年輕。人在竹林裡待久了，就不太想出去了。', '隱士：隆中那位年輕人，常來我這裡借書。他看書很快，記得更快，就是吃東西很慢。', '隱士：我勸過他：天下大亂，總得有人出去。他笑一笑說：「再等等，等一個肯來三次的人。」'] } },
      { kind: 'general', name: '竹林雜貨店', keeper: '掌櫃', sprite: 4 },
      { kind: 'inn', id: 'inn', size: 'big', name: '竹林客棧', keeper: '掌櫃', sprite: 4, hello: '竹林客棧，晚上竹葉沙沙響，像有人在說悄悄話。住一晚吧。' }
    ]
  };
  Object.keys(VHOUSES).forEach(function (town) {
    const tm = nm[town], doors = D.ch6Doors[town];
    VHOUSES[town].forEach(function (h, i) {
      const dr = doors[i], ds = Array.isArray(dr[0]) ? dr : [dr];
      const big = h.size === 'big', w = big ? 12 : 10, ht = 7, dx = Math.floor(w / 2) - 1, id = town + '_' + (h.id || 'h' + i);
      const rows = [];
      for (let y = 0; y < ht; y++) { let r = ''; for (let x = 0; x < w; x++) r += (y === 0 || x === 0 || x === w - 1 || y === ht - 1) ? '#' : '_'; rows.push(r); }
      const put = function (x, y, ch) { rows[y] = rows[y].slice(0, x) + ch + rows[y].slice(x + 1); };
      put(1, 1, 'X'); put(2, 1, 'B'); put(1, 5, 'B'); if (big) put(w - 2, 5, 'X');
      put(dx, ht - 1, 'D'); if (ds.length > 1) put(dx + 1, ht - 1, 'D');
      const npcs = [], objects = [];
      if (h.kind) {
        let dlg;
        if (h.kind === 'inn') { dlg = 'inn_' + id; S[dlg] = innLines(h.keeper, h.hello); }
        else dlg = 'shop_' + vShop(town, h.name, h.keeper);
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


  // ================= 找空地放人（村莊與城鎮內的 NPC） =================
  const solid = {}; D.solidTiles.forEach(function (t) { solid[t] = 1; });
  const walk = function (m, x, y) { const ch = (m.tiles[y] || '')[x]; return ch !== undefined && !solid[D.legend[ch]]; };
  const SOLIDOBJ = { chest: 1, torch: 1, bones: 1, statue: 1, tablet: 1, urn: 1, spring: 1, lever: 1, gate: 1, save: 1 };
  function blockedSet(m, withNpc) {
    const b = {};
    (m.objects || []).forEach(function (o) { if (SOLIDOBJ[o.type]) b[o.x + ',' + o.y] = 1; });
    if (withNpc) (m.npcs || []).forEach(function (n) { b[n.x + ',' + n.y] = 1; });
    return b;
  }
  function bfs(m, from, blocked) {
    const dist = {}, prev = {}; dist[from.x + ',' + from.y] = 0; const q = [[from.x, from.y]];
    while (q.length) {
      const c = q.shift();
      [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(function (d) {
        const nx = c[0] + d[0], ny = c[1] + d[1], key = nx + ',' + ny;
        if (dist[key] !== undefined || !walk(m, nx, ny) || blocked[key]) return;
        dist[key] = dist[c[0] + ',' + c[1]] + 1; prev[key] = c[0] + ',' + c[1]; q.push([nx, ny]);
      });
    }
    return { dist: dist, prev: prev };
  }
  // 戶外空地：地面是草地／道路、四周四格都能走、離門與其他人至少兩格，取離提示點最近的
  function spotNear(mapId, hx, hy) {
    const m = nm[mapId], blocked = blockedSet(m, true), r = bfs(m, m.start, blockedSet(m, false));
    const bad = []; (m.warps || []).forEach(function (w) { bad.push([w.x, w.y]); }); (m.npcs || []).forEach(function (n) { bad.push([n.x, n.y]); }); (m.objects || []).forEach(function (o) { bad.push([o.x, o.y]); });
    let best = null;
    Object.keys(r.dist).forEach(function (k) {
      const p = k.split(','), x = +p[0], y = +p[1], ch = m.tiles[y][x];
      if (ch !== 'g' && ch !== ',' && ch !== '.') return;
      for (const d of [[1, 0], [-1, 0], [0, 1], [0, -1]]) if (!walk(m, x + d[0], y + d[1]) || blocked[(x + d[0]) + ',' + (y + d[1])]) return;
      if (bad.some(function (b) { return Math.abs(b[0] - x) + Math.abs(b[1] - y) < 3; })) return;
      const dd = Math.abs(x - hx) + Math.abs(y - hy);
      if (!best || dd < best.d) best = { x: x, y: y, d: dd };
    });
    if (!best) throw new Error('no spot ' + mapId);
    return best;
  }
  // 洞穴：箱子放在「周圍八格都能走」的房間空地
  function freeSpot(mapId) {
    const m = nm[mapId], blocked = blockedSet(m, true), r = bfs(m, m.start, blockedSet(m, false)), wp = {};
    (m.warps || []).forEach(function (w) { wp[w.x + ',' + w.y] = 1; });
    let best = null;
    Object.keys(r.dist).forEach(function (k) {
      const p = k.split(','), x = +p[0], y = +p[1];
      for (let dx = -1; dx <= 1; dx++) for (let dy = -1; dy <= 1; dy++) { if (!walk(m, x + dx, y + dy) || blocked[(x + dx) + ',' + (y + dy)] || wp[(x + dx) + ',' + (y + dy)]) return; }
      if (!best || r.dist[k] > best.d) best = { x: x, y: y, d: r.dist[k] };
    });
    return best;
  }
  function placeGen(mapId, genId, target) {
    const m = nm[mapId], blocked = blockedSet(m, true), r = bfs(m, m.start, blockedSet(m, false)), tk = target.x + ',' + target.y;
    const path = []; let cur = r.dist[tk] !== undefined ? tk : null;
    if (!cur) [[1, 0], [-1, 0], [0, 1], [0, -1]].some(function (d) { const k2 = (target.x + d[0]) + ',' + (target.y + d[1]); if (r.dist[k2] !== undefined) { cur = k2; return true; } return false; });
    while (cur) { path.unshift(cur); cur = r.prev[cur]; }
    const wp = {}; (m.warps || []).forEach(function (w) { wp[w.x + ',' + w.y] = 1; });
    const near = function (x, y) { return Object.keys(blocked).some(function (k) { const p = k.split(','); return Math.abs(p[0] - x) + Math.abs(p[1] - y) <= 1; }) || Object.keys(wp).some(function (k) { const p = k.split(','); return Math.abs(p[0] - x) + Math.abs(p[1] - y) <= 1; }); };
    if (path.length < 4) throw new Error('placeGen path too short: ' + mapId + ' ' + genId);
    const start = Math.floor(path.length * 0.6);
    let pick = null;
    for (let d = 0; d < path.length && !pick; d++) {
      [start + d, start - d].some(function (i) { if (i < 2 || i >= path.length - 1) return false; const p = path[i].split(','); if (!near(+p[0], +p[1])) { pick = { x: +p[0], y: +p[1] }; return true; } return false; });
    }
    if (!pick) { const p = path[Math.max(2, start)].split(','); pick = { x: +p[0], y: +p[1] }; }
    const e = en[genId];
    m.npcs.push({ id: genId, name: e.name, sprite: e.sprite, x: pick.x, y: pick.y, dir: 'down', dialogue: genId, hideIf: genId + '_down' });
  }
  GENS.forEach(function (g) {
    [0, 1, 2].forEach(function (i) {
      const mapId = i ? g.k + '_' + (i + 1) : g.k, m = nm[mapId], gid = 'gen_' + g.k + (i ? '_' + (i + 1) : '');
      let target;
      if (i < 2) { const w = m.warps.find(function (w2) { return w2.to === g.k + '_' + (i + 2); }); target = { x: w.x, y: w.y }; }
      else { const bn = m.npcs.find(function (n) { return n.id === g.k + 'boss'; }); target = { x: bn.x, y: bn.y }; }
      placeGen(mapId, gid, target);
    });
  });


  const V = function (map, id, name, sprite, hx, hy, dir, lines, flagAlt) {
    const sp = spotNear(map, hx, hy);
    S['v_' + id] = lines.map(function (t) { return { speaker: name, text: t }; });
    const n = { id: id, name: name, sprite: sprite, x: sp.x, y: sp.y, dir: dir, dialogue: 'v_' + id };
    if (flagAlt) { S['v_' + id + '_2'] = flagAlt.lines.map(function (t) { return { speaker: name, text: t }; }); n.alts = [{ flag: flagAlt.flag, dialogue: 'v_' + id + '_2' }]; }
    nm[map].npcs.push(n);
  };
  V('tanxi', 'tx_boy', '放牛的孩童', 7, 6, 12, 'right', ['我在溪邊放牛，看過好多人想跳過檀溪，可是只有一匹馬成功。那匹馬是白色的，額頭上有一塊白斑。']);
  V('tanxi', 'tx_fisher', '漁夫', 6, 17, 12, 'left', ['檀溪東邊有個暗河洞，洞裡住著水軍。他們把水路封了，我們打魚的，只能繞遠路。']);
  V('baihe', 'bh_ferry', '擺渡人', 9, 10, 6, 'down', ['白河的渡口，過去常有軍隊經過。每次大軍過河，河裡的魚就不見了。魚比人聰明，知道要躲。']);
  V('baihe', 'bh_girl', '採桑女', 12, 17, 12, 'left', ['新野的劉皇叔，是個好人。他的兵不搶東西，還幫我們修橋。可是聽說曹操的大軍，快要南下了……']);
  V('zhulin', 'zl_scholar', '讀書人', 10, 10, 6, 'down', ['隆中的諸葛先生，常來我們竹林借書。他總說：「天下大勢，在書裡，也在人心裡。」我說，那你到底在哪裡？他說：「在隆中，等人。」']);
  V('zhulin', 'zl_woodcutter', '樵夫', 8, 17, 12, 'left', ['臥龍崗後面有個山洞，洞口很窄，裡頭卻很深。我砍柴的時候路過，聽見裡面有人吼：「誰敢來，就讓誰聽一聽什麼叫臥龍！」……我趕緊把柴扛走了。']);
  D.worldBackfill.tanxi = 'ch6_fast'; D.worldBackfill.baihe = 'ch6_bm_done'; D.worldBackfill.zhulin = 'ch6_v2';

  // ================= 支線 =================
  const c12 = freeSpot('cave12_2'), c13 = freeSpot('cave13_2'), c13a = freeSpot('cave13');
  const pickG = function (map, hx, hy) { return spotNear(map, hx, hy); };
  const g1 = pickG('longzhong', 13, 12), g2 = pickG('tanxi', 12, 13), g3 = pickG('shuijing', 11, 12), g4 = pickG('baihe', 14, 13);
  const SIDE = [
    { id: 'q21', kind: 'fetch', giver: 'longzhong', npc: { x: g1.x, y: g1.y, name: '隆中書僮', sprite: 7 }, chest: { map: 'cave12_2', x: c12.x, y: c12.y, id: 'q_liangfu' }, item: 'relic_liangfu', itemName: '梁父吟抄本', where: '臥龍後山洞二層的深處', gear: ['q_liangfu_charm'], gold: 8400,
      ask: '先生最愛吟《梁父吟》，我偷偷抄了一本，想背給他聽。可是抄本被後山洞的山賊搶走了，我不敢去要。你們能幫我取回來嗎？', done: '就是這本！我抄得歪歪斜斜，不過一個字都沒少。這個護符是我縫的，先生說我縫得比寫得好。' },
    { id: 'q22', kind: 'bounty', giver: 'tanxi', npc: { x: g2.x, y: g2.y, name: '檀溪老船夫', sprite: 10 }, target: 'gen_cave13_3', targetName: '檀溪暗河洞的蔡家家將', where: '檀溪暗河洞（大地圖東邊）最深處的前一道關', gear: ['q_tx_boots'], gold: 8800,
      ask: '水軍把暗河封了，連我的船都被扣下。聽說領頭的是個「蔡家家將」，仗著蔡將軍的勢，欺負我們這些打魚的。你們能替我討個公道嗎？', done: '蔡家家將倒了！我的船也回來了！這雙靴子是我年輕時穿的，請收下。' },
    { id: 'q23', kind: 'fetch', giver: 'shuijing', npc: { x: g3.x, y: g3.y, name: '水鏡門生', sprite: 12 }, chest: { map: 'cave13_2', x: c13.x, y: c13.y, id: 'q_renwu' }, item: 'relic_renwu', itemName: '人物志竹簡', where: '檀溪暗河洞二層的深處', gear: ['q_sj_helm'], gold: 9000,
      ask: '水鏡先生有一卷《人物志》竹簡，專門論人才。前些日子我替先生送書，在檀溪被水軍搜走了，竹簡被藏進了暗河洞。這卷書若丟了，先生會難過很久。你們願意幫我找回來嗎？', done: '就是這卷竹簡！先生說，天下人才，不是找不到，是沒人肯好好看。這頂頭巾請收下。' },
    { id: 'q24', kind: 'fetch', giver: 'baihe', npc: { x: g4.x, y: g4.y, name: '白河渡口老嫗', sprite: 12 }, chest: { map: 'cave13', x: c13a.x, y: c13a.y, id: 'q_bell' }, item: 'relic_bell', itemName: '馬頸的銅鈴', where: '檀溪暗河洞一層的深處', book: 'sima', gold: 9400,
      ask: '多年前有位貴人，騎著白馬路過白河渡口，馬頸上的銅鈴掉在我家門口。我一直替他收著，可是前陣子被水軍搶走了，聽說藏在檀溪暗河洞。你們若能取回，我想還給那位貴人。', done: '就是這個銅鈴！那位貴人姓劉，後來我聽說他當了皇叔。這本《司馬法》是我先生留下的，我看不懂，你們拿去吧。' }
  ];
  SIDE.forEach(function (q) { D.sideQuests.push(q); });
  SIDE.forEach(function (q) {
    const id = q.id, nmn = q.npc.name, map = nm[q.giver];
    const ready = q.kind === 'bounty' ? q.target + '_down' : 'chest_' + q.chest.id;
    const rewardAct = { once: id + '_reward', gold: q.gold };
    if (q.gear) rewardAct.gear = q.gear;
    if (q.book) rewardAct.book = q.book;
    const st = function (k) { const o = {}; o[k] = true; return o; };
    S[id + '_ask'] = [{ speaker: nmn, text: q.ask, set: st(id + '_start') },
      { speaker: '', text: '【支線任務】' + (q.kind === 'bounty' ? '討伐' + q.targetName + '。' : '找回' + q.itemName + '。') + '地點：' + q.where + '。可在選單「任務」查看。' }];
    S[id + '_wait'] = [{ speaker: nmn, text: q.kind === 'bounty' ? '拜託你們了。' + q.targetName + '還在' + q.where + '。' : '拜託你們了。' + q.itemName + '在' + q.where + '。' }];
    S[id + '_turn'] = [{ speaker: nmn, text: q.done, act: rewardAct, set: st(id + '_done') }];
    S[id + '_after'] = [{ speaker: nmn, text: '真的很感謝你們。' }];
    map.npcs.push({ id: id + '_giver', name: nmn, sprite: q.npc.sprite, x: q.npc.x, y: q.npc.y, dir: 'down', dialogue: id + '_ask',
      alts: [{ flag: id + '_done', dialogue: id + '_after' }, { flag: ready, dialogue: id + '_turn' }, { flag: id + '_start', dialogue: id + '_wait' }] });
    if (q.kind === 'fetch') {
      const items = {}; items[q.item] = 1;
      nm[q.chest.map].objects.push({ type: 'chest', id: q.chest.id, x: q.chest.x, y: q.chest.y, item: items, msg: '找到了' + q.itemName + '！' });
    }
  });
})();
