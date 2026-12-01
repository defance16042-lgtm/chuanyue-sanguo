// 第八章東吳群將（周瑜、魯肅、黃蓋、周泰、凌統、呂蒙、陸遜、太史慈、孫尚香、蔣欽、韓當、程普、徐盛）。
// 角色資料、專屬計謀與軍師計；六項歷史能力（255 制）寫進 D.histSix，由 stats_v62.js 固定。出場與入隊劇情在 ch8*.js。
(function () {
  const D = window.DATA, B = D.battle, SK = B.skills;
  const ph = function (tp, power, fx, o) { return Object.assign({ tp: tp, kind: 'phys', target: 'one', power: power, fx: fx }, o || {}); };
  const pa = function (tp, power, fx, o) { return Object.assign({ tp: tp, kind: 'phys', target: 'all', power: power, fx: fx }, o || {}); };
  const tc = function (tp, allTp, power, allPower, fx, o) { return Object.assign({ tp: tp, allTp: allTp, kind: 'tact', target: 'one', choice: true, power: power, allPower: allPower, fx: fx }, o || {}); };
  const bs = function (tp, stat, mult, turns, fx, o) { return Object.assign({ tp: tp, kind: 'buff', target: 'self', stat: stat, mult: mult, turns: turns, fx: fx }, o || {}); };
  const ba = function (tp, stat, mult, turns, fx, o) { return Object.assign({ tp: tp, kind: 'buff', target: 'allAlly', stat: stat, mult: mult, turns: turns, fx: fx }, o || {}); };
  const db = function (tp, stat, mult, turns, fx) { return { tp: tp, kind: 'debuff', target: 'all', stat: stat, mult: mult, turns: turns, fx: fx }; };
  const dt = function (tp, pct, turns, fx, chance) { return { tp: tp, kind: 'dot', target: 'all', pct: pct, turns: turns, chance: chance || 0.75, fx: fx }; };
  const ht = function (tp, pct, turns, fx) { return { tp: tp, kind: 'hot', target: 'allAlly', pct: pct, turns: turns, fx: fx || 'bloom' }; };
  const hl = function (tp, power, fx) { return { tp: tp, kind: 'heal', target: 'allAlly', power: power, fx: fx || 'heal' }; };
  const cf = function (tp, turns, fx, target) { return { tp: tp, kind: 'confuse', target: target || 'all', turns: turns, fx: fx || 'star' }; };
  const rd = function (stat, mult, turns) { return { stat: stat, mult: mult, turns: turns }; };
  const X = function (stat, mult) { return { stat: stat, mult: mult }; };
  const T = function (p, f, m, s) { return { plain: p, forest: f, mountain: m, sea: s }; };

  // [id, 名, 字, 圖列, 畫像, 稱號, 職業, 武器, 地形, 地形據點, 六項, 特性[名,說明,mods], 簡介, 技能4（個人，第4招取代或另起）, 軍師計 1]
  const ROW = [
    ['zhouyu', '周瑜', '公瑾', 80, 205, '美周郎・江東都督', '都督', '劍', T('A', 'B', 'B', 'S'), 'sea', [150, 235, 245, 170, 160, 120], ['曲有誤', '智力 +4、統率 +3', { int: 4, lead: 3 }],
      '廬江舒縣人，與孫策同年。精通音律，「曲有誤，周郎顧」。赤壁之戰任前部大都督，以火攻大破曹軍，年僅三十四。三十六歲病逝於巴丘。',
      [['赤壁烈火', tc(4, 6, 2.2, 1.4, 'fire')], ['反間計', cf(8, 2, 'confuse')], ['周郎顧曲', ba(9, 'atk', 1.3, 4, 'up_r', { extra: X('int', 1.2) })], ['火燒連環', tc(16, 20, 5.2, 3.6, 'fire', { rider: rd('def', 0.7, 3) })]],
      ['都督調度', ba(6, 'atk', 1.4, 4, 'up_r')]],
    ['lusu', '魯肅', '子敬', 81, 206, '東吳外交家・榻上策', '謀臣', '扇', T('B', 'B', 'B', 'A'), 'plain', [60, 200, 215, 110, 190, 110], ['榻上策', '統率 +4、運氣 +3', { lead: 4, luck: 3 }],
      '臨淮東城人，家財豐厚，散財結交英豪。見孫權時獻「榻上策」，主張聯劉抗曹、鼎足江東。赤壁之前，他是促成孫劉聯盟的關鍵人物。',
      [['榻上陳策', tc(4, 6, 1.9, 1.2, 'water')], ['散財結客', ht(7, 0.07, 4, 'bloom')], ['聯劉抗曹', ba(9, 'def', 1.35, 4, 'aura', { extra: X('lead', 1.2) })], ['鼎足江東', hl(13, 3.2)]],
      ['東吳糧秣', ht(6, 0.06, 4, 'leaf')]],
    ['huanggai', '黃蓋', '公覆', 82, 207, '老將・苦肉計', '宿將', '刀', T('A', 'B', 'B', 'S'), 'sea', [195, 110, 185, 120, 140, 185], ['三世老臣', '守備 +4、武力 +2', { grd: 4, atk: 2 }],
      '零陵泉陵人，歷事孫堅、孫策、孫權三代。赤壁之戰獻火攻之策，並以詐降投曹，演義有「周瑜打黃蓋，一個願打、一個願挨」的苦肉計。',
      [['鐵鞭擊', ph(3, 1.9, 'cross', { rider: rd('def', 0.85, 3) })], ['苦肉計', bs(5, 'def', 1.6, 3, 'aura', { extra: X('atk', 1.3) })], ['火船衝陣', pa(9, 1.2, 'fire')], ['詐降焚營', ph(14, 4.2, 'fire', { rider: rd('def', 0.6, 3) })]],
      ['老臣獻策', ba(6, 'def', 1.3, 4, 'up_b')]],
    ['zhoutai', '周泰', '幼平', 83, 208, '不死的護主者', '猛將', '刀', T('A', 'B', 'A', 'S'), 'sea', [235, 60, 175, 180, 150, 225], ['十二創', '守備 +5、兵力恢復', { grd: 5 }],
      '九江下蔡人，兩次替孫權擋刀救命，身上留下十二道傷疤，孫權為他設宴、親手撫他的傷。據說他傷重將死，居然又爬了起來。',
      [['護主一刀', ph(3, 2.1, 'slash')], ['不死之軀', bs(4, 'def', 2.0, 3, 'aura', { extra: X('atk', 1.15) })], ['浴血迎擊', pa(8, 1.0, 'bloodslash')], ['十二創斬', ph(13, 3.8, 'bloodslash', { leech: 0.4 })]],
      ['死戰不退', ba(6, 'def', 1.3, 4, 'up_b')]],
    ['lingtong', '凌統', '公績', 84, 209, '江東猛虎・虎子', '水將', '矛', T('A', 'B', 'A', 'S'), 'sea', [215, 100, 170, 200, 140, 135], ['虎子', '速度 +3、武力 +2', { spd: 3, atk: 2 }],
      '吳郡餘杭人，父親凌操為甘寧所殺。他在逍遙津以三百死士護衛孫權突圍，是東吳最敢拼命的將領之一；與甘寧由仇敵變成同袍。',
      [['雙戟突刺', ph(3, 2.0, 'thrust', { rider: rd('spd', 0.85, 3) })], ['虎子之勇', bs(4, 'atk', 1.5, 3, 'rage', { extra: X('spd', 1.2) })], ['逍遙津死戰', pa(8, 1.0, 'flurry', { hits: 2 })], ['血仇雪恥', ph(13, 3.6, 'execute', { lowBonus: 1.6 })]],
      ['死士突圍', ba(6, 'spd', 1.35, 4, 'wind')]],
    ['lvmeng', '呂蒙', '子明', 85, 210, '吳下阿蒙・白衣渡江', '將才', '槍', T('A', 'B', 'A', 'S'), 'sea', [185, 205, 200, 150, 170, 140], ['士別三日', '智力 +3、統率 +2', { int: 3, lead: 2 }],
      '汝南富陂人，早年習武少學。孫權勸他讀書，他發憤苦學，魯肅驚嘆「非復吳下阿蒙」。後來白衣渡江、襲取荊州，擒殺關羽。',
      [['長槍突擊', ph(3, 2.0, 'thrust')], ['刮目相看', bs(5, 'int', 1.5, 3, 'up_y', { extra: X('atk', 1.2) })], ['奇襲連環', pa(8, 0.95, 'multithrust')], ['白衣渡江', ph(14, 3.8, 'execute', { lowBonus: 1.8 })]],
      ['士別三日', ba(6, 'int', 1.3, 4, 'up_y')]],
    ['luxun', '陸遜', '伯言', 86, 211, '書生儒將・火燒連營', '儒將', '劍', T('B', 'B', 'B', 'A'), 'plain', [105, 235, 240, 160, 185, 125], ['書生本色', '智力 +4、統率 +3', { int: 4, lead: 3 }],
      '吳郡吳縣人，吳郡四大姓之一。年少即被孫權重用，夷陵之戰火燒蜀軍七百里連營，大破劉備。演義說他「年少書生，胸有百萬兵」。',
      [['連營之火', tc(4, 6, 2.1, 1.4, 'fire')], ['隱忍待機', bs(5, 'def', 1.5, 3, 'mist', { extra: X('int', 1.2) })], ['書生謀略', db(8, 'atk', 0.65, 4, 'roar')], ['火燒連營', tc(15, 19, 5.0, 3.4, 'fire', { rider: rd('spd', 0.7, 3) })]],
      ['儒將籌謀', ba(6, 'int', 1.35, 4, 'up_y')]],
    ['taishici', '太史慈', '子義', 87, 212, '神射・信義之士', '弓將', '弓', T('A', 'B', 'A', 'B'), 'plain', [232, 115, 185, 215, 170, 150], ['神射', '速度 +3、運氣 +2', { spd: 3, luck: 2 }],
      '東萊黃縣人，以射術聞名，曾單騎突圍為孔融求援。與孫策神亭對戰，後來歸順，約定「三日報命」而不失信。他持弓，平常攻擊連射兩箭。',
      [['神箭一擊', ph(3, 2.0, 'arrow', { rider: rd('atk', 0.85, 3) })], ['信義號令', ba(5, 'atk', 1.35, 3, 'up_r')], ['連珠亂箭', pa(8, 0.75, 'arrowrain')], ['神亭突圍', ph(13, 3.8, 'bloodslash', { leech: 0.3 })]],
      ['神射號令', ba(6, 'spd', 1.35, 4, 'wind')]],
    ['sunshangxiang', '孫尚香', '', 88, 213, '弓腰姬・孫夫人', '弓將', '弓', T('A', 'A', 'B', 'A'), 'plain', [175, 130, 160, 205, 200, 115], ['弓腰姬', '速度 +3、運氣 +3', { spd: 3, luck: 3 }],
      '孫堅之女、孫權之妹。《三國志》說她「才捷剛猛，有諸兄之風」，身邊百餘名侍婢都帶刀侍立。後嫁劉備。她持弓，平常攻擊連射兩箭。',
      [['巾幗連弩', ph(3, 1.8, 'arrow', { rider: rd('spd', 0.85, 3) })], ['百婢護衛', ba(5, 'def', 1.3, 3, 'aura')], ['花箭亂舞', pa(8, 0.7, 'arrowrain', { rider: rd('atk', 0.85, 3) })], ['東吳嬌女', ph(12, 3.4, 'flurry', { hits: 4 })]],
      ['孫夫人令', ba(6, 'atk', 1.3, 4, 'up_r')]],
    ['jiangqin', '蔣欽', '公奕', 89, 214, '水軍老將・宣城守', '水將', '刀', T('A', 'B', 'A', 'S'), 'sea', [195, 95, 175, 155, 130, 175], ['水陸並進', '守備 +3、武力 +2', { grd: 3, atk: 2 }],
      '九江壽春人，原是孫策手下的小兵，後來累遷至水軍都督，一生清儉，家無餘財。與周泰一同平定宣城的山越。',
      [['水軍斬', ph(3, 1.9, 'slash')], ['清儉持軍', bs(4, 'def', 1.7, 3, 'aura')], ['江上橫掃', pa(8, 0.95, 'whirl')], ['宣城破賊', ph(12, 3.6, 'cross', { rider: rd('def', 0.7, 3) })]],
      ['水軍號令', ba(6, 'def', 1.3, 4, 'up_b')]],
    ['handang', '韓當', '義公', 90, 215, '神射老將・三世宿將', '弓將', '弓', T('A', 'B', 'A', 'A'), 'sea', [200, 85, 180, 150, 140, 165], ['膂力過人', '武力 +3、守備 +2', { atk: 3, grd: 2 }],
      '遼西令支人，以膂力過人、善騎射聞名，歷事孫堅、孫策、孫權三代。赤壁之戰，他與周瑜、程普共領水軍。他持弓，平常攻擊連射兩箭。',
      [['穿甲箭', ph(3, 2.0, 'arrow')], ['宿將之氣', bs(4, 'atk', 1.5, 3, 'rage')], ['萬箭齊發', pa(8, 0.8, 'arrowrain')], ['射日神箭', ph(13, 3.8, 'execute', { lowBonus: 1.5 })]],
      ['老將護陣', ba(6, 'atk', 1.3, 4, 'up_r')]],
    ['chengpu', '程普', '德謀', 91, 216, '江表虎臣・東吳老將', '宿將', '矛', T('A', 'B', 'A', 'S'), 'sea', [205, 125, 215, 130, 150, 190], ['江表虎臣', '統率 +4、守備 +3', { lead: 4, grd: 3 }],
      '右北平土垠人，跟隨孫堅起兵，是東吳資歷最老的將領。赤壁之戰他與周瑜並為都督，起初與周瑜不和，後來嘆服：「與周公瑾交，如飲醇醪，不覺自醉。」',
      [['鐵脊蛇矛', ph(3, 2.1, 'thrust', { rider: rd('def', 0.85, 3) })], ['宿將威嚴', ba(5, 'def', 1.35, 3, 'up_b')], ['江表連刺', pa(8, 0.95, 'multithrust')], ['虎臣破陣', ph(14, 3.8, 'cross', { rider: rd('atk', 0.7, 3) })]],
      ['老將坐鎮', ba(6, 'def', 1.35, 4, 'up_b')]],
    ['xusheng', '徐盛', '文向', 92, 217, '疑城之將・拒魏水軍', '水將', '刀', T('A', 'B', 'A', 'S'), 'sea', [200, 140, 190, 170, 140, 155], ['疑城', '智力 +3、速度 +2', { int: 3, spd: 2 }],
      '琅邪莒縣人，以勇敢聞名。他在建業到江邊築起假城、假樓，使曹丕大軍望而卻步，嘆道「魏雖有武騎千群，無所用之」。',
      [['江防斬', ph(3, 1.9, 'slash')], ['疑兵之計', cf(6, 2, 'mist')], ['江岸連斬', pa(8, 0.95, 'flurry', { hits: 2 })], ['疑城破敵', ph(13, 3.6, 'cross', { rider: rd('spd', 0.7, 3) })]],
      ['疑兵號令', ba(6, 'spd', 1.3, 4, 'wind')]]
  ];
  D.wuSix = {};
  ROW.forEach(function (r) {
    const id = r[0], six = r[10], s = r[13], hp = 180 + Math.round(six[5] / 20);
    const c = { id: id, name: r[1], sprite: r[3], portrait: r[4], zi: r[2], title: r[5], cls: r[6], weapon: r[7], terrain: r[8],
      hp: hp, tp: 8, atk: 22, int: 12, spd: 16, lead: 18, luck: 10, grd: 13, growth: { hp: 22, atk: 1.8, int: 0.8, spd: 0.9, lead: 0.9, luck: 0.6, grd: 0.9, tp: 0.9 },
      trait: { name: r[11][0], desc: r[11][1], mods: r[11][2] }, bio: r[12] };
    D.characters[id] = c; D.terrainHome[id] = r[9]; D.applyTerrain(id, c, true);
    D.wuSix[id] = six.slice();
    const ids = ['a', 'b', 'c', 'd'], keys = [];
    for (let i = 0; i < 4; i++) { const k = id + '_' + ids[i]; SK[k] = Object.assign({ name: s[i][0] }, s[i][1]); keys.push(k); }
    B.charSkills[id] = [keys[0], [3, keys[1]], [8, keys[2]], [16, keys[3]]];
    SK['adv_' + id + '_a'] = Object.assign({ name: r[14][0] }, r[14][1]);
    B.advisorSkills[id] = [[1, 'adv_' + id + '_a']];
  });
  D.wuIds = ROW.map(function (r) { return r[0]; });
})();
