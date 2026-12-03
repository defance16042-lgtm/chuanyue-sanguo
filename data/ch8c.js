// 第八章 批次 3：三座村莊（鄱陽村、廬山村、三江口村）、兩座洞穴（鄱陽山洞、夏口江洞）、廬山山口、夏口水關、四條支線、兵書《孫臏兵法》《六韜》、東吳諸將專屬武器。
// 地圖在 data/ch8world.js／ch8caves.js（tools/build_ch8.py 產生）。新頭目：尤突（鄱陽山越首領）、蘇飛（黃祖舊部，曾救甘寧）、潘臨（山越渠帥）、祖郎（山越舊首領）。
(function () {
  const D = window.DATA, B = D.battle, E = D.equipment, S = D.dialogue, nm = D.maps, en = B.enemies;
  const T = function (p, f, m, s) { return { plain: p, forest: f, mountain: m, sea: s }; };
  const sold = function (n, t) { return [{ speaker: n, text: t }]; };

  // ================= 頭目 =================
  const BOSS = [   // id, 名, 稱號, 兵種, 武器, 戰鬥圖列, 兵力, 攻, 守, 速, 經驗, 金, 智, 統, 說明, 歷史六項
    ['youtu', '尤突', '鄱陽山越首領', '武將', '刀', 47, 78000, 244, 122, 22, 18200, 12800, 34, 52, '鄱陽一帶的山越首領，不服官府，只信自己的山。孫權後來派兵討伐，這座山洞是他最後的家。', [200, 70, 150, 140, 90, 150]],
    ['sufei', '蘇飛', '江夏舊將・黃祖部下', '武將', '刀', 19, 80000, 240, 124, 21, 18400, 13000, 52, 58, '黃祖的部將。當年甘寧想投孫權，被黃祖壓著不用，是蘇飛替他說情、放他走。後來蘇飛被孫權抓到，也是甘寧拿頭擔保，才保住性命。', [180, 100, 160, 130, 130, 150]],
    ['panlin', '潘臨', '山越渠帥', '武將', '斧', 12, 82000, 248, 126, 22, 18800, 13200, 30, 50, '鄱陽山越的渠帥，使一柄大斧，山路比平地還熟。呂蒙曾率兵討平潘臨，那一仗，是他的成名戰。', [210, 55, 140, 150, 90, 150]],
    ['zulang', '祖郎', '山越舊首領', '武將', '刀', 45, 84000, 252, 128, 23, 19200, 13600, 36, 54, '丹陽山越首領，早年曾經偷襲孫策，差點要了他的命。後來孫策親自平定，祖郎被收服，成為東吳的部將。', [205, 70, 150, 140, 100, 150]]
  ];
  BOSS.forEach(function (b) {
    en[b[0]] = { name: b[1], terrain: T('B', 'B', 'A', 'C'), int: b[12], lead: b[13], luck: 9, title: b[2], cls: b[3], weapon: b[4], desc: b[14], hp: b[6], atk: b[7], def: b[8], spd: b[9], exp: b[10], gold: b[11], sprite: b[5], boss: true, ai: 'boss' };
    en[b[0]].hist = { atk: b[15][0], int: b[15][1], lead: b[15][2], spd: b[15][3], luck: b[15][4], grd: b[15][5] };
    D.histSix = D.histSix || {}; D.histSix[b[1]] = b[15].slice();
    D.terrainHome[b[0]] = 'mountain'; D.applyTerrain(b[0], en[b[0]], true);
  });
  const grp = function (tier, k) { const gs = B.groups['field' + tier] || B.groups.field19; return gs[k % gs.length].slice(0, 4); };
  B.groups.sk8boss = [['panlin'].concat(grp(19, 0).slice(0, 4))];
  B.groups.guan8boss = [['zulang'].concat(grp(19, 1).slice(0, 4))];
  B.groups.cave16boss = [['youtu'].concat(grp(19, 0).slice(0, 4))];
  B.groups.cave17boss = [['sufei'].concat(grp(19, 1).slice(0, 4))];
  B.groups.sk8g1 = [grp(19, 0).slice(0, 3)]; B.groups.sk8g2 = [grp(19, 1)];
  ['cave16g1', 'cave16g2', 'cave17g1', 'cave17g2'].forEach(function (k, i) { B.groups[k] = [grp(19, i).slice(0, 4)]; });

  // ================= 裝備、道具、兵書 =================
  const W = function (id, name, wt, pow, extra, desc) { E[id] = { name: name, slot: 'weapon', wtype: wt, mods: Object.assign({ pow: pow }, extra || {}), price: 0, desc: desc }; };
  W('zhouyu_sword', '周郎琴劍', '劍', 116, { int: 5 }, '周瑜的佩劍，劍鞘上刻著一段琴譜。他說：曲有誤，周郎顧。劍也一樣。');
  W('lusu_fan', '子敬羽扇', '扇', 0, { int: 9, lead: 4 }, '魯肅的羽扇，扇骨裡藏了一張孫劉兩家分糧的細帳。他說，天下的事，先算帳，再打仗。');
  W('luxun_sword', '伯言書劍', '劍', 112, { int: 7, lead: 3 }, '陸遜的書劍，劍穗是書生用的青絲。他說：沒有一把劍比一本兵書更鋒利，不過這把劍也還行。');
  W('sunsx_bow', '尚香雲雀弓', '弓', 112, { spd: 4 }, '孫尚香的小弓，弓弦上繫著一枚紅繡球。看似玩具，射得比誰都準。');
  W('huanggai_blade', '黃蓋鐵脊刀', '刀', 118, { spd: 1 }, '黃蓋用的老刀，刀脊特別厚，據說是為了替主人擋住別人劈來的軍棍。');
  W('zhoutai_blade', '周泰護主刀', '刀', 118, { def: 6 }, '周泰的刀，刀身上有十二道淺淺的舊痕。他渾身十二處傷，每一處都對得上一道刀痕。');
  W('jiangqin_blade', '公奕水戰刀', '刀', 114, { spd: 3 }, '蔣欽的短刀，刀柄纏著防水的魚皮。他當年在風浪裡，仍然把孫權的船守得穩穩的。');
  W('xusheng_blade', '文嚮雙刃刀', '刀', 116, { atk: 4 }, '徐盛用的刀，刀背上刻著「疑城」二字。他後來用假城牆嚇退了魏軍。');
  W('lingtong_spear', '公績游龍矛', '矛', 115, { spd: 4 }, '凌統的長矛，矛頭的血槽被磨得特別亮。他說他每天擦它三遍，擦的是矛，也是父親。');
  W('chengpu_spear', '德謀鐵脊蛇矛', '矛', 116, { lead: 3 }, '程普的蛇矛，矛頭彎彎曲曲，像一條蛇。江東人叫他「程公」，這把矛，叫「程公的杖」。');
  W('lvmeng_lance', '子明白衣槍', '槍', 115, { int: 4, spd: 2 }, '呂蒙的槍，槍纓是白的。他後來白衣渡江，這槍纓，就是那一天的顏色。');
  W('taishici_bow', '子義鐵胎弓', '弓', 118, { spd: 3 }, '太史慈的鐵胎弓，弦響一聲，不虛發。他說他這輩子只射不中過一次，那一次，是故意的。');
  W('handang_bow', '義公長弓', '弓', 114, { lead: 2 }, '韓當的長弓，他老了以後，仍然每天射五十箭。他說，箭比拐杖誠實。');
  Object.assign(E, {
    py_helm: { name: '鄱陽茶農斗笠', slot: 'helm', mods: { def: 22, grd: 8, luck: 3 }, price: 0, desc: '山洞裡採茶的老婦留下的斗笠，笠裡縫著薄鐵片，擋得住石頭，也擋得住雨。' },
    py_boots: { name: '採茶山靴', slot: 'boots', mods: { spd: 13, def: 8 }, price: 0, desc: '採茶人穿的山靴，鞋底釘了防滑釘，走在濕石頭上也不滑。' },
    py_charm: { name: '鄱陽山神符', slot: 'charm', mods: { int: 12, lead: 8, luck: 6 }, price: 0, desc: '鄱陽山神像手上取下的符，握著它，山路好像比較短。' },
    xk_armor: { name: '江夏水軍甲', slot: 'armor', mods: { def: 46, spd: 1 }, price: 0, desc: '黃祖舊部留下的水軍甲，內襯塗了桐油，不怕江水。' },
    xk_boots: { name: '渡口防滑靴', slot: 'boots', mods: { spd: 14, def: 8 }, price: 0, desc: '渡口船夫穿的靴子，鞋底纏著麻繩，在濕船板上穩如平地。' },
    xk_charm: { name: '江神平安符', slot: 'charm', mods: { lead: 10, luck: 8, grd: 5 }, price: 0, desc: '夏口江神像腳邊的小符，上面寫著：「過江平安」。' },
    sk8_quiver: { name: '廬山箭袋', slot: 'charm', mods: { atk: 5, spd: 4 }, price: 0, desc: '廬山山口岩縫裡掛著的箭袋，竹箭削得特別直，不知是誰削的。' },
    guan_seal8: { name: '夏口水關印', slot: 'charm', mods: { lead: 10, grd: 5, luck: 4 }, price: 0, desc: '夏口水關的守將印，印紐是一隻小小的石魚，魚的表情有點像在偷笑。' },
    q_py_helm: { name: '鄱陽茶莊護額', slot: 'helm', mods: { def: 22, grd: 8, int: 3 }, price: 0, desc: '鄱陽茶莊夥計們湊錢做的護額，額前綴著一小片茶葉形的銅片。' },
    q_ls_armor: { name: '廬山樵夫棉甲', slot: 'armor', mods: { def: 48, spd: 1 }, price: 0, desc: '廬山樵夫縫的厚棉甲，裡面塞滿了曬乾的松針，穿著有股山味。' },
    q_sj_boots: { name: '三江船夫靴', slot: 'boots', mods: { spd: 15, def: 9 }, price: 0, desc: '三江口船夫送的靴子，說是穿了不暈船。實際上，只是不容易滑倒。' },
    q_cs_helm: { name: '柴桑商會頭巾', slot: 'helm', mods: { def: 23, grd: 8, lead: 3 }, price: 0, desc: '柴桑商人託人縫的頭巾，邊角繡了個「通」字，意思是商路暢通。' }
  });
  D.drops.youtu = ['huanggai_blade', 1.0]; D.drops.sufei = ['zhoutai_blade', 1.0]; D.drops.panlin = ['jiangqin_blade', 1.0]; D.drops.zulang = ['xusheng_blade', 1.0];
  B.items.relic_teaknife = { name: '老婦的茶刀', desc: '鄱陽茶園老婦的采茶刀，被山越人搶進鄱陽山洞。要還給她。', price: 0, quest: true };
  B.items.relic_sail = { name: '舊帆布', desc: '三江口船夫的祖傳帆布，被黃祖舊部拿去夏口江洞裡避雨。要還給他。', price: 0, quest: true };
  // 兵書《孫臏兵法》：「圍魏」——全體敵人攻擊與防禦同時下降（孫臏圍魏救趙，不攻其強，攻其不備）
  B.skills.sunbin_wei = { name: '孫臏・圍魏', tp: 12, kind: 'debuff', target: 'all', stat: 'atk', mult: 0.7, turns: 4, fx: 'roar', extra: { stat: 'def', mult: 0.8 } };
  B.bookSkills.sunbin = 'sunbin_wei'; B.bookNames.sunbin = '孫臏兵法';
  // 兵書《六韜》：「龍韜」——全軍回復兵力（《六韜》有龍、虎、豹、犬、文、武六韜，龍韜講統兵與軍心）
  B.skills.liutao_long = { name: '六韜・龍韜', tp: 12, kind: 'heal', target: 'allAlly', power: 3.2, fx: 'heal' };
  B.bookSkills.liutao = 'liutao_long'; B.bookNames.liutao = '六韜';

  // ================= 山口：廬山山口 =================
  D.passKit.SK.shankou8 = {
    boss: ['潘臨', 'sk8boss', 'panlin_down', '山口的路被一柄橫放的大斧擋住。斧的主人站在岩壁上，赤著上身，一動不動，像是長在石頭上。', '外人？這座山，是我潘臨的山。想過去，先過我的斧頭。', '……好斧頭也有輸的時候。……山口讓給你們，不過下次來，記得帶點茶葉。'],
    g1: ['山越斥候', '站住！前面是潘將軍的山口！'], g2: ['山越斧手', '潘將軍的斧頭，一劈兩半。你們誰先來？'],
    tab: '「廬山山口」——石碑上刻著：「匡廬奇秀，甲於天下。」', sp: ['砍柴的老人', '山越人的規矩是：先打招呼，再打架。你們這些外人，通常是直接打架。這點藥給你們，上山用得著。']
  };
  ['shankou8'].forEach(function (k) {
    const o = D.passKit.SK[k];
    S[k + '_boss'] = [{ speaker: '', text: o.boss[3] }, { speaker: o.boss[0], text: o.boss[4], act: { battle: o.boss[1], flag: o.boss[2], after: k + '_after' } }];
    S[k + '_after'] = [{ speaker: o.boss[0], text: o.boss[5] }];
    S[k + '_g1'] = [{ speaker: o.g1[0], text: o.g1[1], act: { battle: 'sk8g1', flag: k + '_g1_down', after: k + '_gafter' } }];
    S[k + '_g2'] = [{ speaker: o.g2[0], text: o.g2[1], act: { battle: 'sk8g2', flag: k + '_g2_down', after: k + '_gafter' } }];
    S[k + '_gafter'] = [{ speaker: '', text: '（敵人敗退了。）' }];
    S[k + '_sp'] = [{ speaker: o.sp[0], text: o.sp[1], choices: [{ label: '收下', act: { give: { herb3: 5, tonic3: 4 }, once: k + '_sp_done' } }, { label: '不用了' }] }];
    S[k + '_sp_after'] = [{ speaker: o.sp[0], text: '一路小心，山上的路不好走。' }];
  });
  D.passKit.climb('shankou8', '廬山山口', { sprite: 70, c1: { gold: 5600, msg: '山越斥候藏在石縫裡的銅錢。' }, c2: { gold: 6200, gear: ['sk8_quiver'], msg: '岩縫裡掛著一只箭袋，竹箭一支都沒少。' }, c3: { item: { herb3: 7, tonic3: 6 }, msg: '山民留在岩縫裡的藥包。' } }, 19);

  // ================= 關口：夏口水關 =================
  const GUAN = {
    guan8: { w: 'world8', name: '夏口水關', p: 'g8', n: ['水關守卒', '江夏哨兵', '營房老兵', '糧官', '傳令兵', '參軍'], sp: [34, 33, 32],
      boss: { id: 'g8_boss', name: '祖郎', sprite: 45, x: 11, y: 12, dir: 'down', dialogue: 'g8_boss', hideIf: 'zulang_down' },
      chests: [['g8_c1', 19, 15, { gold: 6400, msg: '糧倉角落的軍餉箱，印著東吳水軍的烙印。' }], ['g8_c2', 20, 20, { item: { herb3: 8, tonic3: 6 }, msg: '醫藥箱，是水軍軍醫備著的。' }], ['g8_c3', 16, 4, { gold: 7200, gear: ['guan_seal8'], msg: '指揮廳的鐵匣裡，是一枚印紐為石魚的守將印。' }], ['g8_c4', 3, 19, { item: { herb3: 7 }, msg: '營房床下的包袱。' }]],
      lines: { s1: '站住！這是夏口水關，過江的船都要在這裡查驗！', s2: '祖郎將軍是山越降將，說話比誰都直，打起人來也是。', s3: '我守這座水關已經兩年了。曹軍要是真的來了，我第一個放鞭炮……不對，放狼煙。', s4: '糧倉很滿，就是沒人想動。要是有人來搬，請先登記。', s5: '柴桑那邊傳來消息，周都督要整軍。我們這邊，也得跟著整一整。', off: '將軍說，守關是軍人的本分。……可是我看你們不像壞人。' },
      boss_lines: [['祖郎', '站住。夏口水關由我祖郎鎮守，無令者不得入內。'], ['劉備', '漢室宗親劉備，與周都督同盟抗曹，借道一過。'], ['祖郎', '劉備？……我年輕的時候，偷襲過孫伯符，被他一槍打得服服貼貼。你們想過關，也得先讓我見識一下。']],
      after: [['祖郎', '……輸了。我祖郎這輩子輸過兩次，第一次輸給孫伯符，第二次輸給你。……你們過吧。']], battle: 'guan8boss', flag: 'zulang_down' }
  };
  Object.keys(GUAN).forEach(function (id) {
    const o = GUAN[id], w = nm[o.w], site = (w.guan || []).find(function (g) { return g.id === id; });
    if (!site) throw new Error('no guan site ' + id);
    ['s1', 's2', 's3', 's4', 's5', 'off'].forEach(function (k, i) { S[o.p + '_' + k] = sold(['守卒', '哨兵', '營房老兵', '糧官', '傳令兵', '參軍'][i], o.lines[k]); });
    S[o.p + '_boss'] = o.boss_lines.map(function (l) { return { speaker: l[0], text: l[1] }; });
    S[o.p + '_boss'][S[o.p + '_boss'].length - 1].act = { battle: o.battle, flag: o.flag, after: o.p + '_after' };
    S[o.p + '_after'] = o.after.map(function (l) { return { speaker: l[0], text: l[1] }; });
    D.passKit.fortress(id, o.name, { p: o.p, n: o.n, sp: o.sp, boss: o.boss, chests: o.chests,
      warps: [{ x: 11, y: 25, to: o.w, tx: site.x - 2, ty: site.y, dir: 'left' }, { x: 12, y: 25, to: o.w, tx: site.x - 2, ty: site.y, dir: 'left' }, { x: 11, y: 0, to: o.w, tx: site.x + 2, ty: site.y, dir: 'right' }, { x: 12, y: 0, to: o.w, tx: site.x + 2, ty: site.y, dir: 'right' }] });
    nm[id].home = { map: o.w }; nm[id].encounter = { group: 'field19', rate: 0.05, minSteps: 6 };
  });
  (nm.world8.shankou || []).forEach(function (sk) {
    [sk.id, sk.id + '_2', sk.id + '_3'].forEach(function (mid) {
      const m = nm[mid]; if (!m) return; m.home = { map: 'world8' };
      m.warps.forEach(function (wp) { if (wp.to === 'WORLD') { wp.to = 'world8'; wp.tx = wp.y >= 26 ? sk.x - 2 : sk.x + 2; wp.ty = sk.y; } });
    });
  });

  // ================= 洞穴與山口的守將 =================
  const GENS = [
    { k: 'cave16', boss: 'youtu', field: 'cave16g1', title: '鄱陽山越頭人', where: '鄱陽山洞', names: ['山越哨長', '山越獵手', '山越射手'], sprites: [3, 12, 19], atk: 190, def: 92, spd: 21,
      says: ['尤突大人說，這座山是山越人的，誰來都不給過。……不過你們看起來有點不一樣。', '我們不是壞人，只是不想被抓去當兵。你們能不能走遠一點？', '我是山越的獵手，一箭能射中飛鳥。……你們是飛鳥嗎？'] },
    { k: 'cave17', boss: 'sufei', field: 'cave17g1', title: '江夏舊部', where: '夏口江洞', names: ['江夏舊部', '渡口兵頭', '黃祖殘兵'], sprites: [3, 12, 19], atk: 192, def: 92, spd: 21,
      says: ['蘇將軍說，黃祖死了以後，這座洞就是我們的家。……你們是劉琦公子那邊的嗎？', '我們不為曹操，也不為孫權，只想有個地方睡覺。', '我是黃祖的殘兵。主公死了，江夏被占了，我只剩下這口刀。'] },
    { k: 'shankou8', boss: 'panlin', field: 'sk8g1', title: '山越山口將領', where: '廬山山口', names: ['潘臨部將', '山越都伯', '廬山校尉'], sprites: [19, 12, 3], atk: 194, def: 94, spd: 22, axe: true,
      says: ['潘將軍的斧頭，比我的手還快。要過山口，先過我這一關！', '廬山的路，我閉著眼睛都能走。……你們走得到山頂嗎？', '山越守山，守得住山，也守得住一口氣。'] }
  ];
  const FRAC = [0.22, 0.32, 0.45];
  GENS.forEach(function (g) {
    const bs = en[g.boss];
    g.names.forEach(function (nmn, i) {
      const id = 'gen_' + g.k + (i ? '_' + (i + 1) : '');
      en[id] = { name: nmn, terrain: T('B', 'B', 'A', 'C'), int: 30, lead: 40, luck: 8, title: g.title, cls: '將領', weapon: (g.axe && i === 0) ? '斧' : '刀', desc: '鎮守' + g.where + '的將領，兵多將廣，比尋常守軍難纏。',
        hp: Math.round(bs.hp * FRAC[i] / 10) * 10, atk: g.atk, def: g.def, spd: g.spd, exp: Math.round(bs.exp * FRAC[i]), gold: Math.round(bs.gold * FRAC[i]), sprite: g.sprites[i], boss: true, ai: 'boss' };
      B.groups[id] = [[id].concat(B.groups[g.field][0].slice(0, g.k === 'shankou8' ? 3 : 4))];
      S[id] = [{ speaker: nmn, text: g.says[i] }, { speaker: '', text: nmn + '擺開架勢，身後的兵卒也圍了上來。', act: { battle: id, flag: id + '_down', after: id + '_after' } }];
      S[id + '_after'] = [{ speaker: nmn, text: '……好身手。算我技不如人，路給你們讓開。' }];
      en[id].hist = { atk: Math.round(en[id].atk * 0.95), int: 70, lead: 130, spd: 120, luck: 110, grd: Math.round(en[id].def * 1.4) };
      D.terrainHome[id] = 'mountain'; D.applyTerrain(id, en[id], true);
    });
  });
  S.cave16_g1 = [{ speaker: '山越哨兵', text: '站住！這是鄱陽山洞，尤突大人的地方！' }, { speaker: '關羽', text: '讓開。', act: { battle: 'cave16g1', flag: 'cave16_g1_down', after: 'cave16_g1_after' } }];
  S.cave16_g1_after = sold('山越哨兵', '……過去吧。尤大人今天心情不好，剛剛才摔了一個茶碗。');
  S.cave16_g2 = [{ speaker: '山越頭目', text: '再往裡走，就是尤突大人的住處了。你們到底想幹什麼？' }, { speaker: '張飛', text: '俺老張，來問問這山洞，是誰讓你們占的！', act: { battle: 'cave16g2', flag: 'cave16_g2_down', after: 'cave16_g2_after' } }];
  S.cave16_g2_after = sold('山越頭目', '……你們贏了。大人就在前面。');
  S.cave16_sp = [{ speaker: '採茶的老婦', text: '我在鄱陽山上採茶，後來洞被一群山越人借去「當寨子」，連我的茶筐都被扣下。' },
    { speaker: '採茶的老婦', text: '這點藥草是我藏在石縫裡的，給你們帶著。要是見到尤突，替我說一句：這座洞，是用來放茶的，不是用來放兵的。', choices: [{ label: '收下藥草', act: { give: { herb3: 5, tonic3: 4 }, once: 'cave16_sp_done' } }, { label: '不用了' }] }];
  S.cave16_sp_after = sold('採茶的老婦', '鄱陽的茶，採來泡水最好。……不過要先把人趕走。');
  S.cave16_boss = [
    { speaker: '尤突', text: '終於有人找到我了。我尤突是山越的人，不歸孫家管，也不歸曹家管。' },
    { speaker: '劉備', text: '尤首領，我們只是路過江東，並無惡意。……山越的事，備也聽說過。' },
    { speaker: '尤突', text: '聽說過？……你可知道，孫家每年都要抓我們的人去當兵！' },
    { speaker: '諸葛貓妖', text: '（……喵。歷史上，山越是東吳最大的內患之一。孫權前後派了幾十次兵，才把他們一點一點收服。尤突在這裡，大概是下一個。）' },
    { speaker: '尤突', text: '少廢話！你們想過這座山，先過我的刀！', act: { battle: 'cave16boss', flag: 'cave16_down', after: 'cave16_after' } }];
  S.cave16_after = [
    { speaker: '尤突', text: '……輸了。我的刀，不如你們的運氣。' },
    { speaker: '關羽', text: '尤首領，刀法不差，可惜用錯了地方。' },
    { speaker: '尤突', text: '我只是……不想一輩子被人叫「山賊」。你們走吧。' }];
  S.cave17_g1 = [{ speaker: '江夏哨兵', text: '站住！夏口江洞，黃祖舊部的藏身處！' }, { speaker: '關羽', text: '讓開。', act: { battle: 'cave17g1', flag: 'cave17_g1_down', after: 'cave17_g1_after' } }];
  S.cave17_g1_after = sold('江夏哨兵', '……進去吧。蘇將軍說，他寧可躲洞，也不想再碰上東吳的水軍。');
  S.cave17_g2 = [{ speaker: '洞中小頭目', text: '再往裡走，就是蘇將軍的藏身處了。想過去，先問我手裡的刀。' }, { speaker: '張飛', text: '俺老張，專門來問刀！', act: { battle: 'cave17g2', flag: 'cave17_g2_down', after: 'cave17_g2_after' } }];
  S.cave17_g2_after = sold('洞中小頭目', '……你們贏了。將軍就在前面。');
  S.cave17_sp = [{ speaker: '躲雨的漁夫', text: '我是夏口的漁夫，躲進洞裡避雨，結果發現黃祖的舊部也躲進來了。……我們一起躲了三天，沒人敢生火。' },
    { speaker: '躲雨的漁夫', text: '這點藥草是我縫在衣服裡的，給你們帶著。要是見到蘇飛，替我說一句：洞是我先來的。', choices: [{ label: '收下藥草', act: { give: { herb3: 5, tonic3: 5 }, once: 'cave17_sp_done' } }, { label: '不用了' }] }];
  S.cave17_sp_after = sold('躲雨的漁夫', '洞裡還算乾。……只要蘇將軍不要又拿刀劈柱子。');
  S.cave17_boss = [
    { speaker: '蘇飛', text: '終於有人來了。我蘇飛是黃祖的舊將，一口刀，從沒輸過！……除了上次。' },
    { speaker: '甘寧', text: '蘇將軍，好久不見。當年，是你放我走的。' },
    { speaker: '蘇飛', text: '……是你？興霸？我以為你早就在孫權那兒享福了。' },
    { speaker: '甘寧', text: '我記得你的恩情。……我曾經替你擔保，孫將軍才沒有殺你。' },
    { speaker: '諸葛貓妖', text: '（……喵。這是正史裡一段很溫暖的故事：蘇飛救了甘寧，甘寧又救了蘇飛。江湖義氣，不是演義編的。）' },
    { speaker: '蘇飛', text: '……話說回來，今天的刀，我還是要打。看刀！', act: { battle: 'cave17boss', flag: 'cave17_down', after: 'cave17_after' } }];
  S.cave17_after = [
    { speaker: '蘇飛', text: '……輸了。這一次，我連你的衣角都沒碰到。' },
    { speaker: '甘寧', text: '蘇將軍，刀法不錯。……跟我走吧，吳侯那邊，不缺一碗飯。' },
    { speaker: '蘇飛', text: '……我考慮考慮。你們走吧。' }];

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
    poyang: [
      { name: '鄱陽茶農的家', size: 'small', chest: { id: 'h8_py_a', gold: 3800, gear: ['lingtong_spear', 'chengpu_spear'], msg: '茶桶底下壓著兩支舊長矛，是以前的鄉勇留下的。矛頭擦得很亮。' },
        npc: { name: '茶農', sprite: 10, lines: ['茶農：鄱陽湖邊的茶，是江東最香的茶。可是現在山上有山越人，採茶得提著心。', '茶農：山越人也不全是壞人，有時候還會幫我們趕走野豬。', '茶農：只是他們的首領尤突，脾氣不好。要是你們去鄱陽山洞，替我們說句好話。'] } },
      { kind: 'general', name: '鄱陽雜貨店', keeper: '掌櫃', sprite: 4 },
      { kind: 'inn', id: 'inn', size: 'big', name: '鄱陽客棧', keeper: '掌櫃', sprite: 4, hello: '鄱陽客棧，窗外就是鄱陽湖。夜裡湖風大，睡覺要蓋被。住一晚吧？' }
    ],
    lushan: [
      { name: '廬山樵夫的家', size: 'small', chest: { id: 'h8_ls_a', gold: 3600, gear: ['lvmeng_lance', 'taishici_bow'], msg: '柴堆後面靠著一支白纓槍和一張舊鐵弓，是前朝獵戶留下的。' },
        npc: { name: '樵夫', sprite: 10, lines: ['樵夫：廬山就在柴桑旁邊，山上雲多，看不清路。', '樵夫：我砍了三十年柴，只在山口看過一次這麼多兵。是山越的潘臨在那邊紮營。', '樵夫：你們要過山口，先看好天氣，雨後路滑。'] } },
      { kind: 'general', name: '廬山雜貨店', keeper: '掌櫃', sprite: 4 },
      { kind: 'inn', id: 'inn', size: 'big', name: '廬山客棧', keeper: '掌櫃', sprite: 4, hello: '廬山客棧，窗外是雲海。夜裡山風涼，睡覺要蓋被。住一晚吧？' }
    ],
    sanjiang: [
      { name: '三江口船夫的家', size: 'small', chest: { id: 'h8_sj_a', gold: 4000, gear: ['handang_bow'], msg: '船槳堆下面藏著一張長弓，是老水軍留給後輩的。' },
        npc: { name: '船夫', sprite: 10, lines: ['船夫：三江口，就是三條江匯合的地方。水流急，船要抓緊。', '船夫：赤壁之戰那天，這裡的江水都是紅的。到現在，還有人說夜裡能聽到火燒的聲音。', '船夫：……我說的是真的，不是演義。'] } },
      { kind: 'general', name: '三江口雜貨店', keeper: '掌櫃', sprite: 4 },
      { kind: 'inn', id: 'inn', size: 'big', name: '三江口客棧', keeper: '掌櫃', sprite: 4, hello: '三江口客棧，窗外是江，水聲整夜不停。住一晚吧，睡著了就聽不見了。' }
    ]
  };
  Object.keys(VHOUSES).forEach(function (town) {
    const tm = nm[town], doors = D.ch8Doors[town];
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
    const b = {}; (m.objects || []).forEach(function (o) { if (SOLIDOBJ[o.type]) b[o.x + ',' + o.y] = 1; });
    if (withNpc) (m.npcs || []).forEach(function (n) { b[n.x + ',' + n.y] = 1; });
    return b;
  };
  const bfs = function (m, from, blocked) {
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
  };
  const spotNear = function (mapId, hx, hy) {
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
  };
  const freeSpot = function (mapId) {
    const m = nm[mapId], blocked = blockedSet(m, true), r = bfs(m, m.start, blockedSet(m, false)), wp = {};
    (m.warps || []).forEach(function (w) { wp[w.x + ',' + w.y] = 1; });
    let best = null;
    Object.keys(r.dist).forEach(function (k) {
      const p = k.split(','), x = +p[0], y = +p[1];
      for (let dx = -1; dx <= 1; dx++) for (let dy = -1; dy <= 1; dy++) { if (!walk(m, x + dx, y + dy) || blocked[(x + dx) + ',' + (y + dy)] || wp[(x + dx) + ',' + (y + dy)]) return; }
      if (!best || r.dist[k] > best.d) best = { x: x, y: y, d: r.dist[k] };
    });
    return best;
  };
  const placeGen = function (mapId, genId, target) {
    const m = nm[mapId], blocked = blockedSet(m, true), r = bfs(m, m.start, blockedSet(m, false)), tk = target.x + ',' + target.y;
    const path = []; let cur = r.dist[tk] !== undefined ? tk : null;
    if (!cur) [[1, 0], [-1, 0], [0, 1], [0, -1]].some(function (d) { const k2 = (target.x + d[0]) + ',' + (target.y + d[1]); if (r.dist[k2] !== undefined) { cur = k2; return true; } return false; });
    while (cur) { path.unshift(cur); cur = r.prev[cur]; }
    const wp = {}; (m.warps || []).forEach(function (w) { wp[w.x + ',' + w.y] = 1; });
    const near = function (x, y) { return Object.keys(blocked).concat(Object.keys(wp)).some(function (k) { const p = k.split(','); return Math.abs(p[0] - x) + Math.abs(p[1] - y) <= 1; }); };
    if (path.length < 4) throw new Error('placeGen path too short: ' + mapId + ' ' + genId);
    const start = Math.floor(path.length * 0.6); let pick = null;
    for (let d = 0; d < path.length && !pick; d++) {
      [start + d, start - d].some(function (i) { if (i < 2 || i >= path.length - 1) return false; const p = path[i].split(','); if (!near(+p[0], +p[1])) { pick = { x: +p[0], y: +p[1] }; return true; } return false; });
    }
    if (!pick) { const p = path[Math.max(2, start)].split(','); pick = { x: +p[0], y: +p[1] }; }
    const e = en[genId];
    m.npcs.push({ id: genId, name: e.name, sprite: e.sprite, x: pick.x, y: pick.y, dir: 'down', dialogue: genId, hideIf: genId + '_down' });
  };
  GENS.forEach(function (g) {
    [0, 1, 2].forEach(function (i) {
      const mapId = i ? g.k + '_' + (i + 1) : g.k, m = nm[mapId], gid = 'gen_' + g.k + (i ? '_' + (i + 1) : '');
      let target;
      if (g.k === 'shankou8') { const w = m.warps.find(function (w2) { return w2.to === g.k + '_' + (i + 2) || (i === 2 && w2.to === 'world8'); }); target = w ? { x: w.x, y: w.y } : { x: m.start.x, y: m.start.y }; }
      else if (i < 2) { const w = m.warps.find(function (w2) { return w2.to === g.k + '_' + (i + 2); }); target = { x: w.x, y: w.y }; }
      else { const bn = m.npcs.find(function (n) { return n.id === g.k + 'boss'; }); target = { x: bn.x, y: bn.y }; }
      placeGen(mapId, gid, target);
    });
  });

  const V = function (map, id, name, sprite, hx, hy, dir, lines) {
    const sp = spotNear(map, hx, hy);
    S['v8_' + id] = lines.map(function (t) { return { speaker: name, text: t }; });
    nm[map].npcs.push({ id: id, name: name, sprite: sprite, x: sp.x, y: sp.y, dir: dir, dialogue: 'v8_' + id });
  };
  V('poyang', 'py_boy', '採茶的孩子', 7, 6, 12, 'right', ['我在山上採茶，有一天，我看見天上有一隻好大的鳥，後來才知道那是一支很長的箭。']);
  V('poyang', 'py_fisher', '漁夫', 8, 17, 12, 'left', ['鄱陽湖的魚，一半被山越人吃了，一半被官府收了。我只能吃剩下的那一半的一半。']);
  V('lushan', 'ls_monk', '山寺和尚', 9, 10, 6, 'down', ['廬山上有座寺，叫東林寺，是慧遠大師住過的地方。……不過那是後來的事。現在只有一座茅草房。']);
  V('lushan', 'ls_girl', '採藥女', 12, 17, 12, 'left', ['廬山的藥草特別多，可惜山越人占了山口，我們採藥的人，只能在山腳轉。']);
  V('sanjiang', 'sj_ferry', '擺渡人', 9, 10, 6, 'down', ['三江口的渡口，一天來回十幾次。赤壁之後，船比人還多。']);
  V('sanjiang', 'sj_old', '老水兵', 8, 17, 12, 'left', ['我是東吳的老水兵。赤壁那天，我在黃蓋將軍的火船上。那一夜的火，到現在還在我夢裡燒。']);
  Object.assign(D.worldBackfill, { poyang: 'ch8_win', lushan: 'ch8_win', sanjiang: 'ch8_win' });

  // ================= 支線 =================
  const c16 = freeSpot('cave16_2'), c17 = freeSpot('cave17');
  const g1 = spotNear('poyang', 13, 12), g2 = spotNear('lushan', 12, 13), g3 = spotNear('sanjiang', 11, 12), g4 = spotNear('chaisang', 13, 22);
  const SIDE = [
    { id: 'q35', kind: 'fetch', giver: 'poyang', npc: { x: g1.x, y: g1.y, name: '鄱陽老婦', sprite: 12 }, chest: { map: 'cave16_2', x: c16.x, y: c16.y, id: 'q_teaknife' }, item: 'relic_teaknife', itemName: '老婦的茶刀', where: '鄱陽山洞二層的深處', gear: ['q_py_helm', 'zhouyu_sword'], gold: 5600,
      ask: '我的采茶刀被山越人搶進洞裡去了。那是我用了四十年的刀，刀柄上有我丈夫刻的茶葉。我不敢進洞，你們能幫我找回來嗎？', done: '就是這把！刀柄上的茶葉，是我丈夫刻的。……我沒有別的可以送，這頂護額是茶莊夥計們湊的，還有一把劍，是我丈夫的朋友留下的，說是周都督的仿製品。' },
    { id: 'q36', kind: 'bounty', giver: 'lushan', npc: { x: g2.x, y: g2.y, name: '廬山樵夫', sprite: 3 }, target: 'gen_cave17_3', targetName: '夏口江洞的黃祖殘兵', where: '夏口江洞（大地圖西邊）最深處的前一道關', gear: ['q_ls_armor', 'luxun_sword'], gold: 5400,
      ask: '黃祖死了以後，有幾個殘兵躲進夏口江洞，說要「等風頭過去」，可是他們把整座山的柴都搶光了。你們能替我們趕走他們嗎？', done: '那個殘兵倒了！山上的柴也回來了。……這件棉甲是我們樵夫縫的，裡面塞滿了松針。那柄書劍，是我在山腳撿到的，劍穗是青絲，我想它的主人應該是個書生。' },
    { id: 'q37', kind: 'fetch', giver: 'sanjiang', npc: { x: g3.x, y: g3.y, name: '三江口船夫', sprite: 10 }, chest: { map: 'cave17', x: c17.x, y: c17.y, id: 'q_sail' }, item: 'relic_sail', itemName: '舊帆布', where: '夏口江洞一層的深處', book: 'liutao', gear: ['sunsx_bow'], gold: 5200,
      ask: '我這輩子最寶貝的，是祖傳的一塊舊帆布。前些日子，被黃祖舊部拿去夏口江洞裡避雨，說要「借用一下」。那是帆布，不是雨傘啊！你們能幫我取回來嗎？', done: '就是這塊！帆角上還繡著我爺爺的名字。……我沒有什麼好送的，只有一本祖上傳下來的《六韜》，是一位過路的書生留下的，書裡有龍、虎、豹、犬四韜，你們拿去吧。還有這把小弓，是一位小姐留下的，說是用不上了。' },
    { id: 'q38', kind: 'bounty', giver: 'chaisang', npc: { x: g4.x, y: g4.y, name: '柴桑商人', sprite: 4 }, target: 'gen_shankou8_3', targetName: '廬山山口的廬山校尉', where: '廬山山口（大地圖南邊）最後一道關', book: 'sunbin', gear: ['q_cs_helm', 'lusu_fan'], gold: 5600,
      ask: '山越人守在廬山山口，把運茶葉的路給封了，柴桑的商人一個月沒開張。你們能替我們打通嗎？', done: '那個校尉倒了！路通了，茶葉也進來了。……這頂頭巾是商會的心意，還有一本《孫臏兵法》，是一位從齊國來的老先生留下的，說「圍魏救趙」是最好的辦法。' }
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
