// 產生 data/stats_v62.js 的敵將數值表：歷史能力值（固定）＋依章節強度換算的戰場值
globalThis.window = globalThis;
const fs = require('fs'), root = __dirname + '/../';
const skip = /stats_v62/;
fs.readFileSync(root + 'index.html', 'utf8').match(/data\/[a-z0-9_]+\.js/g).filter(f => !skip.test(f)).forEach(f => require(root + f));
const B = DATA.battle, H = JSON.parse(fs.readFileSync(root + 'tools/hist62.json', 'utf8'));
// 六項能力 255 制：統率由原 100 制換算；速度/運氣/守備依武智統與兵種推算，名將另有指定
const SPEC = { '呂布': [255, 35, 190, 235, 120, 190], '張遼': [240, 90, 205, 200, 140, 170], '華雄': [228, 30, 150, 140, 70, 200], '高順': [215, 70, 215, 130, 130, 200], '顏良': [238, 35, 175, 145, 90, 195], '文丑': [236, 38, 170, 150, 80, 190], '夏侯惇': [235, 62, 205, 160, 140, 195], '曹仁': [215, 70, 200, 150, 140, 205], '張郃': [215, 110, 205, 175, 130, 185], '于禁': [190, 75, 215, 130, 130, 200], '李典': [175, 115, 200, 140, 140, 150], '張燕': [190, 110, 210, 190, 150, 140], '蔡瑁': [120, 150, 190, 110, 120, 110], '審配': [105, 165, 185, 70, 110, 100], '張角': [60, 220, 225, 90, 190, 80], '張寶': [105, 195, 200, 100, 150, 90], '張梁': [150, 120, 190, 110, 100, 120], '于吉': [40, 200, 160, 80, 230, 50], '袁尚': [80, 75, 140, 90, 110, 80], '督郵': [70, 75, 90, 60, 50, 60], '徐榮': [192, 110, 195, 135, 100, 175] };
const hash = n => { let h = 7; for (const c of n) h = (h * 31 + c.charCodeAt(0)) % 1009; return h; };
const six = (name, h) => {
  if (SPEC[name]) { const q = SPEC[name]; return [h[0], h[1], q[2], q[3], q[4], q[5]]; }
  const j = hash(name), lead = Math.min(250, Math.round(h[2] * 2.3));
  const spd = Math.min(220, Math.round(55 + h[0] * 0.38 + h[1] * 0.08 + (j % 21)));
  const luck = Math.min(220, Math.round(70 + lead * 0.25 + (j % 53)));
  const grd = Math.min(220, Math.round(h[0] * 0.55 + lead * 0.3 + (j % 17) - h[1] * 0.1 + 10));
  return [h[0], h[1], lead, spd, luck, grd];
};
// 智力原表偏低（多為百分制感覺的低值）：以 0.5 次方曲線拉升到 255 制，100 級以下的莽將也有基本謀略
Object.keys(H).forEach(n => { H[n][1] = Math.min(250, Math.round(255 * Math.pow(H[n][1] / 255, 0.5))); });
const rows = Object.keys(B.enemies).filter(k => H[B.enemies[k].name]).map(k => ({ k, e: B.enemies[k], h: H[B.enemies[k].name] }));
rows.sort((a, b) => a.e.atk - b.e.atk || a.k.localeCompare(b.k));
const out = {}, BIN = 5, UP = { '呂布': 1.2, '華雄': 1.1 };   // 呂布最強：虎牢關三將依歷史排名 呂布 > 華雄 > 徐榮
for (let i = 0; i < rows.length; i += BIN) {
  let bin = rows.slice(i, i + BIN); if (rows.length - (i + BIN) < 3) bin = rows.slice(i), i = rows.length;
  const so = bin.reduce((s, r) => s + r.e.atk, 0), sh = bin.reduce((s, r) => s + r.h[0], 0);
  const io = bin.reduce((s, r) => s + (r.e.int != null ? r.e.int : r.e.atk), 0), ih = bin.reduce((s, r) => s + r.h[1], 0);
  bin.forEach(r => { const oa = r.e.atk, oi = r.e.int != null ? r.e.int : r.e.atk, cl = (v, o, lo, hi) => Math.max(o * lo, Math.min(o * hi, v));
    out[r.k] = six(r.e.name, r.h).concat([Math.round(cl(r.h[0] * so / sh, oa, 0.88, UP[r.e.name] || 1.05)), Math.max(1, Math.round(cl(r.h[1] * io / ih, oi, 0.7, 1.4)))]); /* 戰場值不偏離原本難度太多 */ });
}
// 無名將領（○○將）：依原本強度推算一組六項能力，戰場值不變
Object.keys(B.enemies).forEach(k => {
  const e = B.enemies[k]; if (out[k] || H[e.name] || !(e.boss || e.eSkills || /^gen_/.test(k))) return;
  const oi = e.int != null ? e.int : Math.round(e.atk * 0.4), atk = Math.round(Math.min(185, 55 + e.atk * 0.8)), int = Math.round(255 * Math.pow(Math.min(150, 40 + oi * 0.9) / 255, 0.5));
  const q = six(e.name, [atk, int, Math.round((60 + atk * 0.3) / 2.3)]);
  out[k] = q.concat([e.atk, oi]);
});
['lubu', 'lubu_r'].forEach(k => { if (out[k]) out[k][6] = Math.max(out[k][6], out.xurong[6] + 8, out.huaxiong[6] + 6); });   // 呂布武力最高
const SIX = {}; Object.keys(H).forEach(n => { SIX[n] = six(n, H[n]); });
const lines = Object.keys(out).map(k => `  ${k}: [${out[k].join(',')}]`);
fs.writeFileSync(root + 'data/stats_v62_enemy.js', '// 由 tools/gen_stats62.js 產生：敵將 [武力, 智力, 統率, 速度, 運氣, 守備（皆 255 制歷史值）, 戰場武力, 戰場智力]\nwindow.DATA = window.DATA || {};\nwindow.DATA.enemyStats = {\n' + lines.join(',\n') + '\n};\nwindow.DATA.histSix = ' + JSON.stringify(SIX) + ';   // 名字 → [武,智,統,速,運,守]（招收的敵將也用這份）\n');
console.log(rows.length, 'rows');
['lubu','xurong','huaxiong','yanliang','caoren','xiahoudun','guanyu'].forEach(k => out[k] && console.log(k, out[k], B.enemies[k].atk));
