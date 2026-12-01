// 第七章 批次 3：三座村莊（峴山村、漢水渡村、長阪村）、兩座洞穴（鹿門山洞、長阪避難洞）、荊山山口、章陵關、四條支線與兵書《吳子》。
// 地圖在 data/ch7world.js／ch7caves.js（tools/build_ch7.py 產生）。新增兩位持斧將領：徐晃（荊山山口）、鍾縉（長阪避難洞）——持斧平常攻擊連劈兩斧。
(function () {
  const D = window.DATA, B = D.battle, E = D.equipment, S = D.dialogue, nm = D.maps, en = B.enemies;
  const T = function (p, f, m, s) { return { plain: p, forest: f, mountain: m, sea: s }; };
  const sold = function (n, t) { return [{ speaker: n, text: t }]; };

  // ================= 頭目與隨行名將 =================
  const BOSS = [   // id, 名, 稱號, 兵種, 武器, 戰鬥圖列, 兵力, 攻, 守, 速, 經驗, 金, 智, 統, 說明
    ['xuhuang', '徐晃', '曹軍・平寇將軍', '武將', '斧', 45, 44000, 202, 100, 24, 15500, 11000, 40, 56, '河東楊人，原是楊奉的部將，後來歸順曹操。使一柄開山大斧，治軍嚴整，後來被稱為「有周亞夫之風」。'],
    ['wangwei', '王威', '劉琮部將', '武將', '刀', 12, 74000, 236, 118, 21, 17000, 12000, 48, 60, '劉琮的部將，曾向劉琮獻計：趁曹操剛到，派奇兵偷襲。劉琮沒有採納。他一氣之下躲進鹿門山洞，說要「冷靜一下」。'],
    ['zhongjin', '鍾縉', '曹軍・追兵將領', '武將', '斧', 47, 78000, 242, 120, 22, 17600, 12400, 36, 54, '《三國演義》長坂坡的曹軍將領，使一柄大斧，與同伴鍾紳一起攔住趙雲，結果被趙雲一槍一個。這一次，他躲進洞裡，想躲過趙雲。'],
    ['caizhong', '蔡中', '蔡瑁族弟・水軍將', '武將', '刀', 19, 54000, 218, 110, 21, 16500, 11600, 44, 52, '蔡瑁的族弟。後來赤壁之戰，他和蔡和一起假意投降東吳，被周瑜一眼看穿。這時候，他還在守章陵關，不知道自己的後半輩子是這樣的。']
  ];
  BOSS.forEach(function (b) {
    en[b[0]] = { name: b[1], terrain: T('B', 'B', 'A', 'C'), int: b[12], lead: b[13], luck: 9, title: b[2], cls: b[3], weapon: b[4], desc: b[14], hp: b[6], atk: b[7], def: b[8], spd: b[9], exp: b[10], gold: b[11], sprite: b[5], boss: true, ai: 'boss' };
    D.terrainHome[b[0]] = 'mountain'; D.applyTerrain(b[0], en[b[0]], true);
  });
  en.xuhuang.hist = { atk: 232, int: 95, lead: 200, spd: 185, luck: 150, grd: 175 }; D.histSix = D.histSix || {}; D.histSix['徐晃'] = [232, 95, 200, 185, 150, 175];
  // 其他頭目的六項能力（歷史能力 255 制）；無名守將依戰鬥數值換算
  const H7 = { wangwei: [205, 120, 150, 135, 90, 150], zhongjin: [215, 70, 130, 130, 100, 150], caizhong: [150, 100, 135, 130, 100, 140] };
  Object.keys(H7).forEach(function (k) { en[k].hist = { atk: H7[k][0], int: H7[k][1], lead: H7[k][2], spd: H7[k][3], luck: H7[k][4], grd: H7[k][5] }; D.histSix = D.histSix || {}; D.histSix[en[k].name] = H7[k].slice(); });
  const grp = function (tier, k) { const gs = B.groups['field' + tier] || B.groups.field19; return gs[k % gs.length].slice(0, 4); };
  B.groups.sk7boss = [['xuhuang', 'caohong', 'hanhao'].concat(grp(19, 0).slice(0, 2))];
  B.groups.guan7boss = [['caizhong', 'liupan', 'wenpin'].concat(grp(19, 1).slice(0, 2))];
  B.groups.cave14boss = [['wangwei'].concat(grp(19, 0).slice(0, 4))];
  B.groups.cave15boss = [['zhongjin'].concat(grp(19, 1).slice(0, 4))];
  B.groups.sk7g1 = [grp(19, 0).slice(0, 3)]; B.groups.sk7g2 = [grp(19, 1)];
  ['cave14g1', 'cave14g2', 'cave15g1', 'cave15g2'].forEach(function (k, i) { B.groups[k] = [grp(19, i).slice(0, 4)]; });
  if (B.histEscort) ['xuhuang'].forEach(function (k) { B.histEscort[k] = 1; });

  // ================= 裝備、道具、兵書 =================
  Object.assign(E, {
    xuhuang_axe: { name: '徐晃的開山斧', slot: 'weapon', wtype: '斧', mods: { pow: 110, spd: 1 }, price: 0, desc: '徐晃的大斧，斧刃上有幾個小缺口。他說那是「治軍嚴」留下的，不是打人打缺的。' },
    zhongjin_axe: { name: '鍾縉的鋼斧', slot: 'weapon', wtype: '斧', mods: { pow: 108 }, price: 0, desc: '鍾縉的斧頭，斧柄上有一道新砍的刀痕，據說是被某位白袍將軍的槍桿撞出來的。' },
    wangwei_blade: { name: '王威的奇謀刀', slot: 'weapon', wtype: '刀', mods: { pow: 110, int: 4 }, price: 0, desc: '王威的佩刀，刀背上刻著「襲曹」兩個字。據說他刻了一整夜，結果沒人看。' },
    lm_helm: { name: '鹿門隱士巾', slot: 'helm', mods: { def: 20, grd: 8, int: 4 }, price: 0, desc: '鹿門山隱士的頭巾，巾裡縫了薄鐵片，擋得住刀，也擋得住風。' },
    lm_boots: { name: '採藥芒鞋', slot: 'boots', mods: { spd: 12, def: 7 }, price: 0, desc: '採藥人穿的草鞋，鞋底夾了細竹片，走在碎石山路上不打滑。' },
    lm_charm: { name: '龐公藥符', slot: 'charm', mods: { int: 13, lead: 8, luck: 5 }, price: 0, desc: '鹿門山深處的藥符，握著它，彷彿有人在耳邊說：「天下的事，不如採藥的事。」' },
    cb_armor: { name: '避難棉甲', slot: 'armor', mods: { def: 44, spd: 1 }, price: 0, desc: '百姓用幾床棉被縫成的甲，厚得像小屋子，箭射上去只會被吸走。' },
    cb_boots: { name: '逃難快靴', slot: 'boots', mods: { spd: 13, def: 8 }, price: 0, desc: '長阪坡逃難時穿的靴子，靴底被磨薄了，反而更輕快。' },
    cb_charm: { name: '長阪護身符', slot: 'charm', mods: { lead: 9, luck: 8, grd: 5 }, price: 0, desc: '洞裡的百姓縫的護身符，布面上繡著一個歪歪斜斜的「活」字。' },
    sk7_quiver: { name: '荊山箭袋', slot: 'charm', mods: { atk: 5, spd: 4 }, price: 0, desc: '荊山山口的岩縫裡掛著的箭袋，沒有人知道是誰留的。' },
    guan_seal7: { name: '章陵守將印', slot: 'charm', mods: { lead: 10, grd: 5, luck: 4 }, price: 0, desc: '章陵關的守將印，印紐是一隻小小的石虎，虎的表情有點像在打瞌睡。' },
    q_cb_boots: { name: '母親的布鞋', slot: 'boots', mods: { spd: 13, def: 8 }, price: 0, desc: '長阪村那位母親親手納的鞋，一針一線都很密。她說：「穿著它，跑得比曹軍快。」' },
    q_xs_helm: { name: '峴山鄉勇盔', slot: 'helm', mods: { def: 21, grd: 8, lead: 3 }, price: 0, desc: '峴山鄉勇們湊錢打的頭盔，盔頂有一小撮紅纓，是用婚禮的紅綢染的。' },
    q_jl_armor: { name: '江陵織錦甲', slot: 'armor', mods: { def: 46, int: 3 }, price: 0, desc: '江陵織工用織錦縫的甲，外頭看起來很華麗，裡頭夾著鐵網，其實很能打。' }
  });
  D.drops.xuhuang = ['xuhuang_axe', 1.0]; D.drops.wangwei = ['wangwei_blade', 1.0]; D.drops.zhongjin = ['zhongjin_axe', 1.0];
  B.items.relic_shoe = { name: '虎頭小鞋', desc: '長阪村一位母親的孩子遺失的虎頭鞋，掉在長阪避難洞裡。要還給她。', price: 0, quest: true };
  B.items.relic_oar = { name: '老船夫的舊槳', desc: '漢水渡老船夫的舊船槳，被山賊搶進鹿門山洞，槳柄上刻著他父親的名字。要還給他。', price: 0, quest: true };
  // 兵書《吳子》：「勵士」——全軍一起提高攻擊與防禦（《吳子》講「令行禁止、士氣為先」）
  B.skills.wuzi_li = { name: '吳子・勵士', tp: 12, kind: 'buff', target: 'allAlly', stat: 'atk', mult: 1.3, turns: 4, fx: 'up_r', extra: { stat: 'def', mult: 1.2 } };
  B.bookSkills.wuzi = 'wuzi_li'; B.bookNames.wuzi = '吳子';

  // ================= 山口：荊山山口 =================
  D.passKit.SK.shankou7 = {
    boss: ['徐晃', 'sk7boss', 'xuhuang_down', '山口的路被一柄橫放的大斧擋住。斧的主人站在岩壁上，披著曹軍的黑甲，一動不動，像是長在石頭上。', '劉備？丞相說你會走這條路。我徐晃治軍嚴整，山口守得緊——要過去，先過我這柄斧！', '……好本事。徐某敬你是個對手。山口讓你們過，可是下一次，我的斧頭就不會這樣客氣了。'],
    g1: ['曹軍斥候', '站住！前面是徐將軍的防區！'], g2: ['曹軍斧手', '徐將軍的斧頭，一劈兩半。你們誰先來？'],
    tab: '「荊山山口」——石碑上刻著：「楚地舊險，一夫當關。」', sp: ['挑夫', '徐將軍的兵不搶東西，連吃的都自己帶。這點藥給你們，上山用得著。']
  };
  ['shankou7'].forEach(function (k) {
    const o = D.passKit.SK[k];
    S[k + '_boss'] = [{ speaker: '', text: o.boss[3] }, { speaker: o.boss[0], text: o.boss[4], act: { battle: o.boss[1], flag: o.boss[2], after: k + '_after' } }];
    S[k + '_after'] = [{ speaker: o.boss[0], text: o.boss[5] }];
    S[k + '_g1'] = [{ speaker: o.g1[0], text: o.g1[1], act: { battle: 'sk7g1', flag: k + '_g1_down', after: k + '_gafter' } }];
    S[k + '_g2'] = [{ speaker: o.g2[0], text: o.g2[1], act: { battle: 'sk7g2', flag: k + '_g2_down', after: k + '_gafter' } }];
    S[k + '_gafter'] = [{ speaker: '', text: '（敵人敗退了。）' }];
    S[k + '_sp'] = [{ speaker: o.sp[0], text: o.sp[1], choices: [{ label: '收下', act: { give: { herb3: 5, tonic3: 4 }, once: k + '_sp_done' } }, { label: '不用了' }] }];
    S[k + '_sp_after'] = [{ speaker: o.sp[0], text: '一路小心，山上的路不好走。' }];
  });
  D.passKit.climb('shankou7', '荊山山口', { sprite: 70, c1: { gold: 5200, msg: '曹軍斥候藏在石縫裡的軍餉。' }, c2: { gold: 5800, gear: ['sk7_quiver'], msg: '岩縫裡掛著一只箭袋，裡面的箭一支都沒少。' }, c3: { item: { herb3: 7, tonic3: 6 }, msg: '軍醫留在岩縫裡的藥包。' } }, 19);

  // ================= 關口：章陵關 =================
  const GUAN = {
    guan7: { w: 'world7', name: '章陵關', p: 'g7', n: ['荊州守卒', '荊州哨兵', '營房老兵', '糧官', '傳令兵', '參軍'], sp: [34, 33, 32],
      boss: { id: 'g7_boss', name: '蔡中', sprite: 19, x: 11, y: 12, dir: 'down', dialogue: 'g7_boss', hideIf: 'caizhong_down' },
      chests: [['g7_c1', 19, 15, { gold: 6000, msg: '糧倉角落的軍餉箱，印著荊州水軍的烙印。' }], ['g7_c2', 20, 20, { item: { herb3: 8, tonic3: 6 }, msg: '醫藥箱，是水軍軍醫備著的。' }], ['g7_c3', 16, 4, { gold: 6800, gear: ['guan_seal7'], msg: '指揮廳的鐵匣裡，是一枚印紐為石虎的守將印。' }], ['g7_c4', 3, 19, { item: { herb3: 7 }, msg: '營房床下的包袱。' }]],
      lines: { s1: '站住！這是章陵關，劉琮公子有令，無令者不得過！', s2: '蔡中將軍是蔡大人的族弟，說話比蔡大人客氣，打起人來也是。', s3: '我在這裡守了三年。劉表死後，沒人再來查崗，大家都說：反正曹操要來了，守什麼守。', s4: '糧倉很滿，就是沒人想管。要是有人來搬，我只想問一句：請問您能不能順便幫我們搬個家？', s5: '襄陽那邊來的消息，劉琮公子投降了。……我們還要守關嗎？將軍說守，我們就守。', off: '將軍說，守關是軍人的本分。……可是我看你們不像壞人。' },
      boss_lines: [['蔡中', '站住。章陵關由我蔡中鎮守，無令者不得入內。'], ['劉備', '漢室宗親劉備，欲往南郡，借道一過。'], ['蔡中', '劉備？蔡將軍說過，你這個人，最會讓別人替你賣命。……想過關，先打贏我！']],
      after: [['蔡中', '……輸了。我蔡中打仗不行，嘴上功夫倒是不錯。……你們過吧，別說是我放的。']], battle: 'guan7boss', flag: 'caizhong_down' }
  };
  Object.keys(GUAN).forEach(function (id) {
    const o = GUAN[id], w = nm[o.w], site = (w.guan || []).find(function (g) { return g.id === id; });
    if (!site) return;
    ['s1', 's2', 's3', 's4', 's5', 'off'].forEach(function (k, i) { S[o.p + '_' + k] = sold(['守卒', '哨兵', '營房老兵', '糧官', '傳令兵', '參軍'][i], o.lines[k]); });
    S[o.p + '_boss'] = o.boss_lines.map(function (l) { return { speaker: l[0], text: l[1] }; });
    S[o.p + '_boss'][S[o.p + '_boss'].length - 1].act = { battle: o.battle, flag: o.flag, after: o.p + '_after' };
    S[o.p + '_after'] = o.after.map(function (l) { return { speaker: l[0], text: l[1] }; });
    D.passKit.fortress(id, o.name, { p: o.p, n: o.n, sp: o.sp, boss: o.boss, chests: o.chests,
      warps: [{ x: 11, y: 25, to: o.w, tx: site.x - 2, ty: site.y, dir: 'left' }, { x: 12, y: 25, to: o.w, tx: site.x - 2, ty: site.y, dir: 'left' }, { x: 11, y: 0, to: o.w, tx: site.x + 2, ty: site.y, dir: 'right' }, { x: 12, y: 0, to: o.w, tx: site.x + 2, ty: site.y, dir: 'right' }] });
    nm[id].home = { map: o.w }; nm[id].encounter = { group: 'field19', rate: 0.05, minSteps: 6 };
  });
  (nm.world7.shankou || []).forEach(function (sk) {
    [sk.id, sk.id + '_2', sk.id + '_3'].forEach(function (mid) {
      const m = nm[mid]; if (!m) return; m.home = { map: 'world7' };
      m.warps.forEach(function (wp) { if (wp.to === 'WORLD') { wp.to = 'world7'; wp.tx = wp.y >= 26 ? sk.x - 2 : sk.x + 2; wp.ty = sk.y; } });
    });
  });

  // ================= 洞穴頭目（鹿門山洞：王威；長阪避難洞：鍾縉）與守關將領 =================
  const GENS = [
    { k: 'cave14', boss: 'wangwei', field: 'cave14g1', title: '荊州舊部', where: '鹿門山洞', names: ['洞中謀士', '劉琮舊部', '襄陽逃兵'], sprites: [10, 12, 3], atk: 184, def: 88, spd: 20,
      says: ['我是王將軍的謀士。將軍說要偷襲曹操，我說太危險，他說沒關係，所以我們躲進洞裡……我也不懂這邏輯。', '劉琮公子降了，我們不服，就躲在這裡「靜觀其變」。靜觀了三天，沒有變。', '我是從襄陽逃出來的。城門一關，我就跑了。……沒有人說我不對。'] },
    { k: 'cave15', boss: 'zhongjin', field: 'cave15g1', title: '曹軍追兵將領', where: '長阪避難洞', names: ['曹軍斥候長', '追兵小校', '虎豹騎殘兵'], sprites: [3, 12, 19], atk: 188, def: 90, spd: 21,
      says: ['鍾將軍說，躲在洞裡，趙雲就找不到我們。……趙雲那個人，找人一向很準。', '追兵也要躲，不然會被白袍將軍追著跑。這是常識。', '我是虎豹騎的殘兵。長坂坡那一仗，我跑得最快。所以我還活著。'] },
    { k: 'shankou7', boss: 'xuhuang', field: 'sk7g1', title: '曹軍山口將領', where: '荊山山口', names: ['徐晃部將', '曹軍都伯', '河東校尉'], sprites: [19, 12, 3], atk: 192, def: 92, spd: 22, axe: true,
      says: ['徐將軍的斧頭，比我的手還快。要過山口，先過我這一關！', '丞相交代：此山口，一隻蒼蠅也不准放過。', '河東人守山口，守得住河，也守得住山。'] }
  ];
  const FRAC = [0.22, 0.32, 0.45];
  GENS.forEach(function (g) {
    const bs = en[g.boss];
    g.names.forEach(function (nmn, i) {
      const id = 'gen_' + g.k + (i ? '_' + (i + 1) : '');
      en[id] = { name: nmn, terrain: T('B', 'B', 'A', 'C'), int: 30, lead: 40, luck: 8, title: g.title, cls: '將領', weapon: (g.axe && i === 0) ? '斧' : '刀', desc: '鎮守' + g.where + '的將領，兵多將廣，比尋常守衛難纏得多。',
        hp: Math.round(bs.hp * FRAC[i] / 10) * 10, atk: g.atk, def: g.def, spd: g.spd, exp: Math.round(bs.exp * FRAC[i]), gold: Math.round(bs.gold * FRAC[i]), sprite: g.sprites[i], boss: true, ai: 'boss' };
      B.groups[id] = [[id].concat(B.groups[g.field][0].slice(0, g.k === 'shankou7' ? 3 : 4))];
      S[id] = [{ speaker: nmn, text: g.says[i] }, { speaker: '', text: nmn + '擺開架勢，身後的兵卒也圍了上來。', act: { battle: id, flag: id + '_down', after: id + '_after' } }];
      S[id + '_after'] = [{ speaker: nmn, text: '……好身手。算我技不如人，路給你們讓開。' }];
      en[id].hist = { atk: Math.round(en[id].atk * 0.95), int: 70, lead: 130, spd: 120, luck: 110, grd: Math.round(en[id].def * 1.4) };
      D.terrainHome[id] = 'mountain'; D.applyTerrain(id, en[id], true);
    });
  });
  S.cave14_g1 = [{ speaker: '山洞哨兵', text: '站住！這是鹿門山洞，王將軍閉關的地方！' }, { speaker: '關羽', text: '讓開。', act: { battle: 'cave14g1', flag: 'cave14_g1_down', after: 'cave14_g1_after' } }];
  S.cave14_g1_after = sold('山洞哨兵', '……過去吧。王將軍今天心情不好，剛剛才摔了一個碗。');
  S.cave14_g2 = [{ speaker: '洞中頭目', text: '再往裡走，就是王將軍的書房了。你們到底想幹什麼？' }, { speaker: '張飛', text: '俺老張，來問問這山洞，是誰讓你們躲的！', act: { battle: 'cave14g2', flag: 'cave14_g2_down', after: 'cave14_g2_after' } }];
  S.cave14_g2_after = sold('洞中頭目', '……你們贏了。將軍就在前面。');
  S.cave14_sp = [{ speaker: '採藥的隱士', text: '我在鹿門山上採藥，後來洞被一群當兵的借去「閉關」，連我的藥簍都被扣下。' },
    { speaker: '採藥的隱士', text: '這點藥草是我藏在石縫裡的，給你們帶著。要是見到王威，替我說一句：這座洞，是用來採藥的，不是用來生氣的。', choices: [{ label: '收下藥草', act: { give: { herb3: 5, tonic3: 4 }, once: 'cave14_sp_done' } }, { label: '不用了' }] }];
  S.cave14_sp_after = sold('採藥的隱士', '鹿門山的藥草，採來泡茶最好。……不過要先把兵趕走。');
  S.cave14_boss = [
    { speaker: '王威', text: '終於有人找到我了。我王威有奇謀，可惜公子不聽，我才躲到這裡來「清靜」。' },
    { speaker: '劉備', text: '王將軍，我們只是路過荊州，並無惡意。……你當初獻的計，備也覺得可惜。' },
    { speaker: '王威', text: '可惜？……你可知道，那一計若成，曹操的先鋒就在襄陽城下被我活捉了！' },
    { speaker: '諸葛貓妖', text: '（……喵。歷史上，王威的計策是對的。只是劉琮太膽小，膽小得連這個計策是對的都不敢承認。）' },
    { speaker: '王威', text: '少廢話！既然公子不用我的計，我就用我的刀！', act: { battle: 'cave14boss', flag: 'cave14_down', after: 'cave14_after' } }];
  S.cave14_after = [
    { speaker: '王威', text: '……輸了。我的奇謀，不如你的運氣。' },
    { speaker: '關羽', text: '王將軍，刀法不差，可惜用錯了地方。' },
    { speaker: '王威', text: '我只是……不想一輩子被人說「有勇無謀」。你們走吧。' }];
  S.cave15_g1 = [{ speaker: '曹軍哨兵', text: '站住！長阪坡避難洞，曹軍的追擊重地！' }, { speaker: '關羽', text: '讓開。', act: { battle: 'cave15g1', flag: 'cave15_g1_down', after: 'cave15_g1_after' } }];
  S.cave15_g1_after = sold('曹軍哨兵', '……進去吧。鍾將軍說，他寧可躲洞，也不想再碰上穿白袍的。');
  S.cave15_g2 = [{ speaker: '洞中小頭目', text: '再往裡走，就是鍾將軍的藏身處了。想過去，先問我手裡的刀。' }, { speaker: '張飛', text: '俺老張，專門來問刀！', act: { battle: 'cave15g2', flag: 'cave15_g2_down', after: 'cave15_g2_after' } }];
  S.cave15_g2_after = sold('洞中小頭目', '……你們贏了。將軍就在前面。');
  S.cave15_sp = [{ speaker: '躲藏的百姓', text: '我是長阪坡逃難的百姓，躲進洞裡，結果發現曹軍的將軍也躲進來了。……我們一起躲了兩天，沒人敢說話。' },
    { speaker: '躲藏的百姓', text: '這點藥草是我縫在衣服裡的，給你們帶著。要是見到鍾縉，替我說一句：洞是我們先來的。', choices: [{ label: '收下藥草', act: { give: { herb3: 5, tonic3: 5 }, once: 'cave15_sp_done' } }, { label: '不用了' }] }];
  S.cave15_sp_after = sold('躲藏的百姓', '洞裡還算安全。……只要鍾將軍不要又拿斧頭劈柱子。');
  S.cave15_boss = [
    { speaker: '鍾縉', text: '終於有人來了。我鍾縉是曹軍猛將，一柄大斧，從沒輸過！……除了上次。' },
    { speaker: '趙雲', text: '鍾將軍，那天長坂坡，你我見過。' },
    { speaker: '鍾縉', text: '見過？我弟弟鍾紳被你一槍刺死了！我鍾縉躲在洞裡，就是想等你落單！' },
    { speaker: '趙雲', text: '那天是你們攔我。……我沒有時間陪你們玩。' },
    { speaker: '諸葛貓妖', text: '（……喵。演義裡，鍾縉死在趙雲槍下。這次他躲進洞裡，想換個結局。我很好奇。）' },
    { speaker: '鍾縉', text: '看斧！', act: { battle: 'cave15boss', flag: 'cave15_down', after: 'cave15_after' } }];
  S.cave15_after = [
    { speaker: '鍾縉', text: '……輸了。這一次，我連你的衣角都沒碰到。' },
    { speaker: '趙雲', text: '鍾將軍，斧法不錯。可惜，你攔錯了人。' },
    { speaker: '鍾縉', text: '……我只是不想當那個「第二個被一槍刺死的」。你們走吧。' }];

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
    xianshan: [
      { name: '峴山老農的家', size: 'small', chest: { id: 'h7_xs_a', gold: 3600, item: { herb3: 3, tonic3: 3 }, msg: '米缸底下壓著一小袋種子錢。' },
        npc: { name: '老農', sprite: 10, lines: ['老農：峴山是襄陽南邊的小山，山上有一塊碑，叫「墮淚碑」。', '老農：以前有位大人叫羊祜，在這裡做官，百姓都敬他。他死後，大家在山上立碑紀念，每次看到都哭。', '老農：這碑現在還沒立，因為他還沒死。……我這個人，老愛提前說故事。'] } },
      { kind: 'general', name: '峴山雜貨店', keeper: '掌櫃', sprite: 4 },
      { kind: 'inn', id: 'inn', size: 'big', name: '峴山客棧', keeper: '掌櫃', sprite: 4, hello: '峴山客棧，窗外就是峴山。夜裡山風大，睡覺要蓋被。住一晚吧？' }
    ],
    handu: [
      { name: '漢水老船夫的家', size: 'small', chest: { id: 'h7_hs_a', gold: 3400, item: { tonic3: 3, herb3: 3 }, msg: '灶台旁的瓦罐底下，藏著一小袋擺渡錢。' },
        npc: { name: '老船夫', sprite: 10, lines: ['老船夫：漢水是荊州的大河，從襄陽流到江夏，一路都是渡口。', '老船夫：長坂坡之後，不少百姓往這裡逃，我的船一天來回二十趟，手都磨出繭了。', '老船夫：有人付錢，有人付不出。付不出的，我就當作送。……我老婆說我傻，我說：傻也是福氣。'] } },
      { kind: 'general', name: '漢水雜貨店', keeper: '掌櫃', sprite: 4 },
      { kind: 'inn', id: 'inn', size: 'big', name: '漢水客棧', keeper: '掌櫃', sprite: 4, hello: '漢水客棧，窗外是江，水聲整夜不停。住一晚吧，睡著了就聽不見了。' }
    ],
    changban: [
      { name: '長阪村母親的家', size: 'small', chest: { id: 'h7_cb_a', gold: 3800, msg: '床板下的小布袋，是一個母親攢給孩子的壓歲錢。' },
        npc: { name: '村中母親', sprite: 12, lines: ['母親：長阪坡的風很大，吹過來的時候，會帶一股煙味。', '母親：前幾天，有一支軍隊從這裡逃過，好多百姓，抱著孩子，推著板車。我的孩子，鞋掉了一隻，現在還在洞裡。', '母親：……我不敢進洞去找。你們若有路過，能不能……'] } },
      { kind: 'general', name: '長阪雜貨店', keeper: '掌櫃', sprite: 4 },
      { kind: 'inn', id: 'inn', size: 'big', name: '長阪客棧', keeper: '掌櫃', sprite: 4, hello: '長阪客棧，這幾天住滿了逃難的人。你還要住？……好，最後一間，給你留著。' }
    ]
  };
  Object.keys(VHOUSES).forEach(function (town) {
    const tm = nm[town], doors = D.ch7Doors[town];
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
        const n = h.npc, key = 'h7_' + town + '_' + i + '_0_0';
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
      if (g.k === 'shankou7') { const w = m.warps.find(function (w2) { return w2.to === g.k + '_' + (i + 2) || (i === 2 && w2.to === 'world7'); }); target = w ? { x: w.x, y: w.y } : { x: m.start.x, y: m.start.y }; }
      else if (i < 2) { const w = m.warps.find(function (w2) { return w2.to === g.k + '_' + (i + 2); }); target = { x: w.x, y: w.y }; }
      else { const bn = m.npcs.find(function (n) { return n.id === g.k + 'boss'; }); target = { x: bn.x, y: bn.y }; }
      placeGen(mapId, gid, target);
    });
  });

  const V = function (map, id, name, sprite, hx, hy, dir, lines) {
    const sp = spotNear(map, hx, hy);
    S['v7_' + id] = lines.map(function (t) { return { speaker: name, text: t }; });
    nm[map].npcs.push({ id: id, name: name, sprite: sprite, x: sp.x, y: sp.y, dir: dir, dialogue: 'v7_' + id });
  };
  V('xianshan', 'xs_boy', '放羊的孩童', 7, 6, 12, 'right', ['我在山上放羊，有一天，我看見好多人推著板車走過去。有一個白袍的將軍，一邊走一邊回頭，看了好久。']);
  V('xianshan', 'xs_woodcutter', '樵夫', 8, 17, 12, 'left', ['鹿門山洞，是前朝隱士龐公住過的地方。現在被一群當兵的占了。他們好像不太會砍柴。']);
  V('handu', 'hs_ferry', '擺渡人', 9, 10, 6, 'down', ['漢水的渡口，過去常有商船經過。長坂坡之後，船都改載人了。船夫比商人，更值得敬佩。']);
  V('handu', 'hs_girl', '洗衣女', 12, 17, 12, 'left', ['荊州的百姓，一半往江陵跑，一半往江夏跑。我弟弟說要去江夏，我說你一個人去，被人欺負怎麼辦？他說：「那我就跟著那面劉字旗。」']);
  V('changban', 'cb_elder', '村中老人', 10, 10, 6, 'down', ['長阪坡以前叫「長坂」，因為這邊的坡長長的。現在大家都叫它「那個地方」，說的時候，聲音都放得很輕。']);
  V('changban', 'cb_soldier', '受傷的老兵', 8, 17, 12, 'left', ['我是荊州軍的老兵。那天我在長坂坡，看見一個白袍將軍，一個人，一匹馬，一桿槍。我後來才知道他叫趙雲。……他看起來，一點都不像會殺人的樣子。']);
  Object.assign(D.worldBackfill, { xianshan: 'ch7_council', handu: 'ch7_council', changban: 'ch7_council' });

  // ================= 支線 =================
  const c15 = freeSpot('cave15_2'), c14 = freeSpot('cave14');
  const g1 = spotNear('changban', 13, 12), g2 = spotNear('xianshan', 12, 13), g3 = spotNear('handu', 11, 12), g4 = spotNear('jiangling', 13, 12);
  const SIDE = [
    { id: 'q31', kind: 'fetch', giver: 'changban', npc: { x: g1.x, y: g1.y, name: '長阪村母親', sprite: 12 }, chest: { map: 'cave15_2', x: c15.x, y: c15.y, id: 'q_shoe' }, item: 'relic_shoe', itemName: '虎頭小鞋', where: '長阪避難洞二層的深處', gear: ['q_cb_boots'], gold: 5200,
      ask: '我的孩子鞋掉了一隻，被逃難的人潮擠到洞裡去了。那是我給他縫的虎頭鞋，他很喜歡。我不敢進洞，你們能幫我找回來嗎？', done: '就是這隻！針腳歪了一點，是我趕夜縫的。……謝謝你們。這雙布鞋是我給孩子做的第二雙，送你們，穿著它，跑得比曹軍快。' },
    { id: 'q32', kind: 'bounty', giver: 'xianshan', npc: { x: g2.x, y: g2.y, name: '峴山鄉勇', sprite: 3 }, target: 'gen_cave14_3', targetName: '鹿門山洞的襄陽逃兵', where: '鹿門山洞（大地圖東邊）最深處的前一道關', gear: ['q_xs_helm'], gold: 5000,
      ask: '襄陽城破的時候，有幾個逃兵躲進鹿門山洞，說要「等風頭過去」，可是他們把整座山的柴都搶光了。你們能替我們趕走他們嗎？', done: '那個逃兵倒了！山上的柴也回來了。……這頂頭盔是我們鄉勇湊錢打的，盔頂的紅纓，是用婚禮的紅綢染的，不好意思，不要笑。' },
    { id: 'q33', kind: 'fetch', giver: 'handu', npc: { x: g3.x, y: g3.y, name: '漢水老船夫', sprite: 10 }, chest: { map: 'cave14', x: c14.x, y: c14.y, id: 'q_oar' }, item: 'relic_oar', itemName: '老船夫的舊槳', where: '鹿門山洞一層的深處', book: 'wuzi', gold: 4800,
      ask: '我這輩子最寶貝的，是父親留給我的一柄舊船槳。前些日子，被一群山賊搶進鹿門山洞，說要「拿去劈柴」。那是木頭做的，劈不得柴啊！你們能幫我取回來嗎？', done: '就是這柄！槳柄上還刻著我爹的名字。……我沒有什麼好送的，只有一本我年輕時抄的書，《吳子》。裡面講：士氣是大事。你們帶著吧。' },
    { id: 'q34', kind: 'bounty', giver: 'jiangling', npc: { x: g4.x, y: g4.y, name: '江陵織工', sprite: 12 }, target: 'gen_shankou7_3', targetName: '荊山山口的河東校尉', where: '荊山山口（大地圖南邊）最後一道關', gear: ['q_jl_armor'], gold: 5400,
      ask: '曹軍的校尉守在荊山山口，把運布料的路給封了，江陵的織工一個月沒開工。你們能替我們打通嗎？', done: '那個校尉倒了！路通了，布料也進來了。……這件織錦甲，是我們織工連夜趕出來的，外頭華麗，裡頭夾著鐵網，其實很能打。' }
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
