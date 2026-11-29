// 第五、六章 批次 2 收尾：各一座山口＋一座關口，並加入三位持弓名將（夏侯淵、甘寧、黃忠）與弓類裝備。
// 持弓的人（敵我皆然）平常攻擊一定連射兩箭（battle_logic.js 的 BL.bowShot）。
// 地圖位置由 tools/build_ch5.py／build_ch6.py 產生（world5/world6 的 shankou、guan 欄位）。
(function () {
  const D = window.DATA, B = D.battle, E = D.equipment, S = D.dialogue, en = B.enemies;
  const T = function (p, f, m, s) { return { plain: p, forest: f, mountain: m, sea: s }; };
  const sold = function (n, t) { return [{ speaker: n, text: t }]; };

  // ================= 弓類裝備（商店在 shops.js 加入貨架，名將專屬弓靠掉落／招收） =================
  Object.assign(E, {
    hunt_bow:   { name: '獵弓',       slot: 'weapon', wtype: '弓', mods: { pow: 7 }, price: 130, desc: '獵戶打野兔用的短弓，連射兩箭' },
    long_bow:   { name: '長弓',       slot: 'weapon', wtype: '弓', mods: { pow: 16, spd: 1 }, price: 340, desc: '弓身加長，射程遠、力道足' },
    fine_bow:   { name: '百鍊強弓',   slot: 'weapon', wtype: '弓', mods: { pow: 29, spd: 1 }, price: 800, desc: '名匠用牛角與桑木合製的強弓' },
    xiahou_bow: { name: '夏侯淵的鐵胎弓', slot: 'weapon', wtype: '弓', mods: { pow: 104, spd: 4 }, price: 0, desc: '夏侯淵的鐵胎弓。他行軍快、射箭也快，據說「三日五百，六日一千」，連弓弦都來不及涼。' },
    ganning_bow: { name: '甘寧錦帆弓', slot: 'weapon', wtype: '弓', mods: { pow: 110, spd: 3, luck: 2 }, price: 0, desc: '甘寧的弓，弓梢繫著一枚小銅鈴。聽見鈴聲的人，通常來不及回頭。' },
    huangzhong_bow: { name: '黃忠雕弓', slot: 'weapon', wtype: '弓', mods: { pow: 118, grd: 3 }, price: 0, desc: '黃忠的雕弓。老將說：「年紀是老了，可箭頭還是準的，射哪兒，就是哪兒。」' },
    caiyang_glaive: { name: '蔡陽大刀', slot: 'weapon', wtype: '刀', mods: { pow: 98, grd: 2 }, price: 0, desc: '曹軍大將蔡陽的大刀。可惜他的刀，沒有關羽的刀快。' },
    sk_quiver:  { name: '山口箭袋', slot: 'charm', mods: { spd: 5, luck: 3, lead: 2 }, price: 0, desc: '曹軍斥候留在山口的箭袋，袋口繡著一個小小的「夏侯」。' },
    sk_bell:    { name: '錦帆銅鈴', slot: 'charm', mods: { spd: 6, luck: 4 }, price: 0, desc: '江上錦帆賊掛在船頭的銅鈴，鈴聲一響，水賊就知道要開船了。' },
    guan_seal5: { name: '汝南關防印', slot: 'charm', mods: { grd: 7, lead: 4, luck: 3 }, price: 0, desc: '汝南北關的守將印，沉甸甸的銅印，蓋過許多通關文書。' },
    guan_seal6: { name: '荊南關防印', slot: 'charm', mods: { grd: 8, lead: 5, luck: 3 }, price: 0, desc: '荊南關的守將印，印紐是一隻小小的銅鷹。' }
  });

  // ================= 守將 =================
  en.xiahouyuan = { name: '夏侯淵', terrain: T('S', 'B', 'B', 'C'), int: 46, lead: 62, luck: 10, title: '曹軍・典軍校尉', cls: '虎步將', weapon: '弓', desc: '曹操的族弟，用兵神速，人稱「典軍校尉」。弓馬俱精，行軍「三日五百，六日一千」，敵人還沒看清他的旗，箭就到了。', hp: 21000, atk: 168, def: 82, spd: 23, exp: 11000, gold: 7600, sprite: 69, boss: true, ai: 'boss' };
  en.caiyang = { name: '蔡陽', terrain: T('S', 'B', 'B', 'C'), int: 30, lead: 46, luck: 8, title: '曹軍・汝南守將', cls: '猛將', weapon: '刀', desc: '曹操的部將，鎮守汝南北關。他一直想找關羽報仇，可惜最後還是被關羽一刀斬了。', hp: 23000, atk: 174, def: 84, spd: 20, exp: 10400, gold: 7000, sprite: 45, boss: true, ai: 'boss' };
  en.ganning = { name: '甘寧', terrain: T('A', 'B', 'S', 'S'), int: 50, lead: 58, luck: 12, title: '錦帆賊・黃祖部將', cls: '錦帆將', weapon: '弓', desc: '巴郡出身，少年時帶著一幫人披錦帆、繫銅鈴橫行江上，人稱「錦帆賊」。後來投了劉表、黃祖，一手好箭，鈴響則人亡。', hp: 27000, atk: 178, def: 88, spd: 25, exp: 13000, gold: 8800, sprite: 70, boss: true, ai: 'boss' };
  en.huangzhong = { name: '黃忠', terrain: T('S', 'B', 'B', 'C'), int: 52, lead: 66, luck: 11, title: '劉表中郎將', cls: '老將', weapon: '弓', desc: '南陽人，劉表帳下的中郎將，鎮守荊南。年過半百，卻箭無虛發，「百步穿楊」說的就是他。後來投了劉備，老當益壯。', hp: 44000, atk: 206, def: 104, spd: 22, exp: 14000, gold: 9600, sprite: 71, boss: true, ai: 'boss' };
  ['xiahouyuan', 'ganning', 'huangzhong'].forEach(function (id) { en[id + '_r'] = Object.assign({}, en[id], { rematchOf: id }); });
  Object.assign(D.terrainHome, { xiahouyuan: 'plain', xiahouyuan_r: 'plain', caiyang: 'plain', ganning: 'mountain', ganning_r: 'mountain', huangzhong: 'plain', huangzhong_r: 'plain' });
  ['xiahouyuan', 'xiahouyuan_r', 'caiyang', 'ganning', 'ganning_r', 'huangzhong', 'huangzhong_r'].forEach(function (k) { D.applyTerrain(k, en[k], true); });
  D.drops.xiahouyuan = ['xiahou_bow', 1.0]; D.drops.xiahouyuan_r = ['xiahou_bow', 0.2];
  D.drops.ganning = ['ganning_bow', 1.0]; D.drops.ganning_r = ['ganning_bow', 0.2];
  D.drops.huangzhong = ['huangzhong_bow', 1.0]; D.drops.huangzhong_r = ['huangzhong_bow', 0.2];
  D.drops.caiyang = ['caiyang_glaive', 1.0];

  // 隨行名將（史上同一時空的將領，不是隨便湊數）：兵力約為頭目的三成，能力略低
  const escort = function (id, name, title, weapon, sprite, boss, hpMul, extra) {
    const b = en[boss];
    en[id] = Object.assign({ name: name, terrain: T('S', 'B', 'B', 'C'), int: 28, lead: 40, luck: 9, title: title, cls: '將領', weapon: weapon, desc: title + '。與' + b.name + '同守此地。',
      hp: Math.round(b.hp * hpMul / 10) * 10, atk: Math.round(b.atk * 0.9), def: Math.round(b.def * 0.9), spd: Math.round(b.spd * 0.85), exp: Math.round(b.exp * 0.25), gold: Math.round(b.gold * 0.25), sprite: sprite, boss: true, ai: 'boss' }, extra || {});
    D.applyTerrain(id, en[id], true);
  };
  escort('caohong', '曹洪', '曹軍・揚武中郎將', '刀', 12, 'xiahouyuan', 0.2);
  escort('shihuan', '史渙', '曹軍・中軍將', '槍', 19, 'caiyang', 0.18);
  escort('hanhao', '韓浩', '曹軍・護軍', '刀', 3, 'caiyang', 0.18);
  escort('huangzu', '黃祖', '江夏太守', '刀', 19, 'ganning', 0.18);
  escort('sufei', '蘇飛', '黃祖部將', '刀', 12, 'ganning', 0.18);
  escort('liupan', '劉磐', '劉表之侄・長沙守將', '槍', 3, 'huangzhong', 0.18);
  escort('wenpin', '文聘', '劉表大將・北境守將', '槍', 19, 'huangzhong', 0.2);
  const grp = function (tier, k) { const gs = B.groups['field' + tier] || B.groups.field17; return gs[k % gs.length].slice(0, 4); };
  B.groups.sk5boss = [['xiahouyuan', 'caohong'].concat(grp(17, 0).slice(0, 3))];
  B.groups.guan5boss = [['caiyang', 'shihuan', 'hanhao'].concat(grp(17, 1).slice(0, 2))];
  B.groups.sk6boss = [['ganning', 'huangzu', 'sufei'].concat(grp(19, 0).slice(0, 2))];
  B.groups.guan6boss = [['huangzhong', 'liupan', 'wenpin'].concat(grp(19, 1).slice(0, 2))];
  B.groups.sk5g1 = [grp(17, 0).slice(0, 3)]; B.groups.sk5g2 = [grp(17, 1)];
  B.groups.sk6g1 = [grp(19, 0).slice(0, 3)]; B.groups.sk6g2 = [grp(19, 1)];
  if (B.histEscort) ['caohong', 'shihuan', 'hanhao', 'huangzu', 'sufei', 'liupan', 'wenpin'].forEach(function (k) { B.histEscort[k] = 1; });

  // ================= 山口：魯陽山口（第五章）、江夏山口（第六章） =================
  D.passKit.SK.shankou5 = {
    boss: ['夏侯淵', 'sk5boss', 'xiahouyuan_down', '山口的岩壁上插著「曹」字旗，旗下一人張弓而立，弓弦還在微微顫動。', '劉備？許都的丞相要我在此等你。我夏侯淵箭快，話也不多——要過山口，先過我這一箭！', '……好箭法，不，好身手。山口讓給你們，下次再見，我可不會留手。'],
    g1: ['曹軍斥候', '站住！前面是夏侯將軍的防區！'], g2: ['曹軍弓手', '將軍有令：沒有曹丞相的手令，一隻鳥也不放過去。'],
    tab: '「魯陽山口」——石碑上刻著：「此路通汝南，曹軍巡哨，閒人勿近。」', sp: ['挑夫', '夏侯將軍的兵行軍快得嚇人，昨天還在許都，今天就到了山口。這點藥給你們，保命用。']
  };
  D.passKit.SK.shankou6 = {
    boss: ['甘寧', 'sk6boss', 'ganning_down', '山口深處傳來一陣清脆的銅鈴聲，鈴聲一響，兩旁的樹梢忽然全是弓。', '鈴響，人亡。錦帆賊甘寧在此，要過山口，先問我弓上的箭答不答應！', '……罷了，你們的本事，比黃祖那幫人強多了。山口借你們走，我甘寧，認得你們。'],
    g1: ['黃祖哨兵', '站住！這是江夏太守的防區！'], g2: ['錦帆舊部', '甘將軍的鈴一響，你們就跑不了了。'],
    tab: '「江夏山口」——山壁上掛著一串銅鈴，風一吹，叮叮噹噹，聽起來竟有點好聽。', sp: ['船夫', '甘將軍以前在江上橫行，現在在山上攔路，行業換了，習慣沒換。這點藥拿去吧。']
  };
  ['shankou5', 'shankou6'].forEach(function (k, ki) {
    const o = D.passKit.SK[k];
    S[k + '_boss'] = [{ speaker: '', text: o.boss[3] }, { speaker: o.boss[0], text: o.boss[4], act: { battle: o.boss[1], flag: o.boss[2], after: k + '_after' } }];
    S[k + '_after'] = [{ speaker: o.boss[0], text: o.boss[5] }];
    S[k + '_g1'] = [{ speaker: o.g1[0], text: o.g1[1], act: { battle: 'sk' + (5 + ki) + 'g1', flag: k + '_g1_down', after: k + '_gafter' } }];
    S[k + '_g2'] = [{ speaker: o.g2[0], text: o.g2[1], act: { battle: 'sk' + (5 + ki) + 'g2', flag: k + '_g2_down', after: k + '_gafter' } }];
    S[k + '_gafter'] = [{ speaker: '', text: '（敵人敗退了。）' }];
    S[k + '_sp'] = [{ speaker: o.sp[0], text: o.sp[1], choices: [{ label: '收下', act: { give: { herb3: 4, tonic3: 3 }, once: k + '_sp_done' } }, { label: '不用了' }] }];
    S[k + '_sp_after'] = [{ speaker: o.sp[0], text: '一路小心，山上的路不好走。' }];
  });
  D.passKit.climb('shankou5', '魯陽山口', { sprite: 70, c1: { gold: 3200, msg: '曹軍斥候藏在石縫裡的軍餉。' }, c2: { gold: 3800, gear: ['sk_quiver', 'long_bow'], msg: '石龕裡掛著一只箭袋，旁邊靠著一張長弓。' }, c3: { item: { herb3: 5, tonic3: 4 }, msg: '軍醫留在岩縫裡的藥包。' } }, 17);
  D.passKit.climb('shankou6', '江夏山口', { sprite: 70, c1: { gold: 4200, msg: '錦帆賊藏在山縫裡的贓物。' }, c2: { gold: 4800, gear: ['sk_bell', 'fine_bow'], msg: '石壁上掛著一串銅鈴，下面壓著一張強弓。' }, c3: { item: { herb3: 6, tonic3: 5 }, msg: '船夫留在岩縫裡的藥包。' } }, 19);

  // ================= 關口：汝南北關（第五章）、荊南關（第六章） =================
  const GUAN = {
    guan5: { w: 'world5', name: '汝南北關', p: 'g5', n: ['曹軍守卒', '曹軍哨兵', '營房老兵', '糧官', '傳令兵', '參軍'], sp: [34, 33, 32],
      boss: { id: 'g5_boss', name: '蔡陽', sprite: 45, x: 11, y: 12, dir: 'down', dialogue: 'g5_boss', hideIf: 'caiyang_down' },
      chests: [['g5_c1', 19, 15, { gold: 3600, msg: '糧倉角落的軍餉箱，印著曹軍的烙印。' }], ['g5_c2', 20, 20, { item: { herb3: 6, tonic3: 4 }, msg: '醫藥箱，是軍醫備著給傷兵用的。' }], ['g5_c3', 16, 4, { gold: 4400, gear: ['guan_seal5'], msg: '指揮廳的鐵匣裡，是一枚沉甸甸的守將印。' }], ['g5_c4', 3, 19, { item: { herb3: 5 }, msg: '營房床下的包袱。' }]],
      lines: { s1: '站住，登記！……汝南的劉備？丞相說過，要特別「關照」你們。', s2: '夏侯將軍的箭，比我們的號角還快。你說他在哪？大概已經在你後面了。', s3: '小夥子，打仗不是靠勇，是靠命。蔡將軍的命嘛……聽說有人專剋他。', s4: '糧倉的鑰匙在我這裡。官渡那邊缺糧，這裡的糧可一粒都不能動。', s5: '官渡那邊的戰報一天三封，一封比一封讓人睡不著。', off: '蔡將軍想報仇，想了很多年，可惜每次都沒輪到他。想過關，先過他那一關。' },
      boss_lines: [['蔡陽', '站住！此關由我蔡陽鎮守，沒有丞相手令，誰也別想過去！'], ['劉備', '漢室宗親劉備，借道北上，絕無惡意。'], ['蔡陽', '惡意？你二弟關羽殺了我曹軍多少人，我可還記得！想過關，先過我的刀！']],
      after: [['蔡陽', '……關羽的兄弟，果然不好惹。關城讓給你們，我要回許都請罪了。']], battle: 'guan5boss', flag: 'caiyang_down' },
    guan6: { w: 'world6', name: '荊南關', p: 'g6', n: ['荊州守卒', '荊州哨兵', '營房老兵', '糧官', '傳令兵', '參軍'], sp: [34, 33, 32],
      boss: { id: 'g6_boss', name: '黃忠', sprite: 71, x: 11, y: 12, dir: 'down', dialogue: 'g6_boss', hideIf: 'huangzhong_down' },
      chests: [['g6_c1', 19, 15, { gold: 4800, msg: '糧倉角落的軍餉箱，印著荊州軍的烙印。' }], ['g6_c2', 20, 20, { item: { herb3: 7, tonic3: 5 }, msg: '醫藥箱，是荊州軍醫備著的。' }], ['g6_c3', 16, 4, { gold: 5600, gear: ['guan_seal6'], msg: '指揮廳的鐵匣裡，是一枚印紐為銅鷹的守將印。' }], ['g6_c4', 3, 19, { item: { herb3: 6 }, msg: '營房床下的包袱。' }]],
      lines: { s1: '站住！這是荊南關，劉荊州有令，無令者不得過！', s2: '黃將軍年紀雖大，箭靶上的紅心，他閉著眼睛都射得中。', s3: '我跟著黃將軍十年了。他說老兵的本事，是箭離弦就知道會射中哪裡。', s4: '糧倉很滿，劉荊州的家底厚，就是兵不太想打仗。', s5: '長沙那邊有消息，說韓玄脾氣不好。黃將軍倒是沒什麼脾氣。', off: '黃將軍是個老實人，不會輕易讓路。想過關，先讓他看看你們的本事。' },
      boss_lines: [['黃忠', '站住。荊南關由老夫鎮守，劉荊州有令，沒有文書，誰也不能過。'], ['劉備', '漢室宗親劉備，奉劉荊州之命，往隆中尋訪賢人。'], ['黃忠', '尋訪賢人？……老夫只認文書和手上的弓。想過關，先接我三箭！']],
      after: [['黃忠', '……好、好。老夫射了一輩子箭，今天才知道什麼叫「人外有人」。關讓給你們了。'], ['黃忠', '劉皇叔，老夫雖老，這一把弓，將來若有用得上的地方，儘管說一聲。']], battle: 'guan6boss', flag: 'huangzhong_down' }
  };
  Object.keys(GUAN).forEach(function (id) {
    const o = GUAN[id], w = D.maps[o.w], site = (w.guan || []).find(function (g) { return g.id === id; });
    if (!site) return;
    ['s1', 's2', 's3', 's4', 's5', 'off'].forEach(function (k, i) { S[o.p + '_' + k] = sold(['守卒', '哨兵', '營房老兵', '糧官', '傳令兵', '參軍'][i], o.lines[k]); });
    S[o.p + '_boss'] = o.boss_lines.map(function (l) { return { speaker: l[0], text: l[1] }; });
    S[o.p + '_boss'][S[o.p + '_boss'].length - 1].act = { battle: o.battle, flag: o.flag, after: o.p + '_after' };
    S[o.p + '_after'] = o.after.map(function (l) { return { speaker: l[0], text: l[1] }; });
    D.passKit.fortress(id, o.name, { p: o.p, n: o.n, sp: o.sp, boss: o.boss, chests: o.chests,
      warps: [{ x: 11, y: 25, to: o.w, tx: site.x - 2, ty: site.y, dir: 'left' }, { x: 12, y: 25, to: o.w, tx: site.x - 2, ty: site.y, dir: 'left' }, { x: 11, y: 0, to: o.w, tx: site.x + 2, ty: site.y, dir: 'right' }, { x: 12, y: 0, to: o.w, tx: site.x + 2, ty: site.y, dir: 'right' }] });
    D.maps[id].home = { map: o.w };
    D.maps[id].encounter = { group: id === 'guan5' ? 'field17' : 'field19', rate: 0.05, minSteps: 6 };
  });

  // ================= 山口兩端接回大地圖 =================
  [['world5', 5], ['world6', 6]].forEach(function (p) {
    (D.maps[p[0]].shankou || []).forEach(function (sk) {
      [sk.id, sk.id + '_2', sk.id + '_3'].forEach(function (mid) {
        const m = D.maps[mid]; if (!m) return; m.home = { map: p[0] };
        m.warps.forEach(function (wp) { if (wp.to === 'WORLD') { wp.to = p[0]; wp.tx = wp.y >= 26 ? sk.x - 2 : sk.x + 2; wp.ty = sk.y; } });
      });
    });
  });

  // ================= 山口的守關將領（每層一名，沿通道約六成路程；一號位持弓） =================
  const GENS = [
    { k: 'shankou5', boss: 'xiahouyuan', field: 'sk5g1', title: '曹軍山口將領', where: '魯陽山口', names: ['夏侯尚', '朱靈', '路昭'], sprites: [19, 12, 3], atk: 176, def: 80, spd: 21, bow: true,
      says: ['夏侯將軍的弓是第一，我的弓排第二。要過山口，先過我這一關！', '丞相交代：此山口，一隻蒼蠅也不准放過。', '路某在此恭候多時了。'] },
    { k: 'shankou6', boss: 'ganning', field: 'sk6g1', title: '江夏山口將領', where: '江夏山口', names: ['陳就', '鄧龍', '張碩'], sprites: [3, 12, 19], atk: 186, def: 86, spd: 22, bow: true,
      says: ['黃太守有令，過山口的人，先交過路費！', '鄧某的刀不快，可我的人多。', '張某在這裡守了三年，山口比我的家還熟。'] }
  ];
  const FRAC = [0.22, 0.32, 0.45];
  GENS.forEach(function (g) {
    const bs = en[g.boss];
    g.names.forEach(function (nmn, i) {
      const id = 'gen_' + g.k + (i ? '_' + (i + 1) : '');
      en[id] = { name: nmn, terrain: T('B', 'B', 'A', 'C'), int: 26, lead: 36, luck: 8, title: g.title, cls: '將領', weapon: (g.bow && i === 0) ? '弓' : '刀', desc: '鎮守' + g.where + '的將領，兵多將廣，比尋常守衛難纏得多。',
        hp: Math.round(bs.hp * FRAC[i] / 10) * 10, atk: g.atk, def: g.def, spd: g.spd, exp: Math.round(bs.exp * FRAC[i]), gold: Math.round(bs.gold * FRAC[i]), sprite: g.sprites[i], boss: true, ai: 'boss' };
      B.groups[id] = [[id].concat(B.groups[g.field][0].slice(0, 3))];
      S[id] = [{ speaker: nmn, text: g.says[i] }, { speaker: '', text: nmn + '擺開架勢，身後的兵卒也圍了上來。', act: { battle: id, flag: id + '_down', after: id + '_after' } }];
      S[id + '_after'] = [{ speaker: nmn, text: '……好身手。算我技不如人，路給你們讓開。' }];
      D.terrainHome[id] = 'mountain'; D.applyTerrain(id, en[id], true);
    });
  });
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
  const placeGen = function (mapId, genId, target) {
    const m = D.maps[mapId], blocked = blockedSet(m, true), r = bfs(m, m.start, blockedSet(m, false)), tk = target.x + ',' + target.y;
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
    const wid = g.k === 'shankou5' ? 'world5' : 'world6';
    [0, 1, 2].forEach(function (i) {
      const mapId = i ? g.k + '_' + (i + 1) : g.k, m = D.maps[mapId], gid = 'gen_' + g.k + (i ? '_' + (i + 1) : '');
      const w = m.warps.find(function (w2) { return w2.to === g.k + '_' + (i + 2) || (i === 2 && w2.to === wid); });
      placeGen(mapId, gid, w ? { x: w.x, y: w.y } : { x: m.start.x, y: m.start.y });
    });
  });
})();
