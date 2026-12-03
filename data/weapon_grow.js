// 劉備、關羽、張飛的專屬武器會成長：裝備者打勝仗，武器就吸收經驗值升級（Lv1～60）。
// 每級：攻擊力 +PER_LV.pow；每 4 級：各項能力（grow 表）各 +1。基本能力也提高了。經驗取自整場戰鬥獲得的經驗值（×1.5），門檻偏低，打完幾場就有感。
(function () {
  const D = window.DATA, E = D.equipment;
  E.qinglong.mods = { pow: 30, lead: 4, atk: 2, grd: 2 };
  E.serpent.mods = { pow: 30, grd: 4, atk: 2, spd: 2 };
  E.twin_swords.mods = { pow: 20, int: 5, lead: 5, luck: 3 };
  E.qinglong.desc = '關羽專屬。刀光如青龍，隨主人征戰而成長：打勝仗吸收經驗，升級後攻擊、統率、武力、守備、速度都會變強。';
  E.serpent.desc = '張飛專屬。一矛橫掃一片，隨主人征戰而成長：打勝仗吸收經驗，升級後攻擊、守備、武力、速度、運氣都會變強。';
  E.twin_swords.desc = '劉備專屬。一對長劍，劍穗隨風，隨主人征戰而成長：打勝仗吸收經驗，升級後攻擊、智力、統率、運氣、守備都會變強。';
  D.weaponGrow = {
    qinglong: { pow: 2.4, per4: { lead: 1, grd: 1, atk: 1, spd: 1, luck: 1 } },
    serpent: { pow: 2.4, per4: { grd: 1, atk: 1, spd: 1, luck: 1, lead: 1 } },
    twin_swords: { pow: 1.9, per4: { int: 1, lead: 1, luck: 1, grd: 1, atk: 1 } }
  };
  D.weaponGrow.MAXLV = 60;
  D.weaponGrow.need = function (lv) { return Math.round(25 * Math.pow(lv, 2.6)); };   // 累積到該等級所需的總經驗
})();
