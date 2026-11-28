// 產生 data/stats_v62.js 的敵將數值表：歷史能力值（固定）＋依章節強度換算的戰場值
globalThis.window = globalThis;
const fs = require('fs'), root = __dirname + '/../';
const skip = /stats_v62/;
fs.readFileSync(root + 'index.html', 'utf8').match(/data\/[a-z0-9_]+\.js/g).filter(f => !skip.test(f)).forEach(f => require(root + f));
const B = DATA.battle, H = JSON.parse(fs.readFileSync(root + 'tools/hist62.json', 'utf8'));
const rows = Object.keys(B.enemies).filter(k => H[B.enemies[k].name]).map(k => ({ k, e: B.enemies[k], h: H[B.enemies[k].name] }));
rows.sort((a, b) => a.e.atk - b.e.atk || a.k.localeCompare(b.k));
const out = {}, BIN = 5, UP = { '呂布': 1.2, '華雄': 1.1 };   // 呂布最強：虎牢關三將依歷史排名 呂布 > 華雄 > 徐榮
for (let i = 0; i < rows.length; i += BIN) {
  let bin = rows.slice(i, i + BIN); if (rows.length - (i + BIN) < 3) bin = rows.slice(i), i = rows.length;
  const so = bin.reduce((s, r) => s + r.e.atk, 0), sh = bin.reduce((s, r) => s + r.h[0], 0);
  const io = bin.reduce((s, r) => s + (r.e.int != null ? r.e.int : r.e.atk), 0), ih = bin.reduce((s, r) => s + r.h[1], 0);
  bin.forEach(r => { const oa = r.e.atk, oi = r.e.int != null ? r.e.int : r.e.atk, cl = (v, o, lo, hi) => Math.max(o * lo, Math.min(o * hi, v));
    out[r.k] = [r.h[0], r.h[1], r.h[2], Math.round(cl(r.h[0] * so / sh, oa, 0.88, UP[r.e.name] || 1.05)), Math.max(1, Math.round(cl(r.h[1] * io / ih, oi, 0.7, 1.4)))]; /* 戰場值不偏離原本難度太多 */ });
}
['lubu', 'lubu_r'].forEach(k => { if (out[k]) out[k][3] = Math.max(out[k][3], out.xurong[3] + 8, out.huaxiong[3] + 6); });   // 呂布武力最高
const lines = Object.keys(out).map(k => `  ${k}: [${out[k].join(',')}]`);
fs.writeFileSync(root + 'data/stats_v62_enemy.js', '// 由 tools/gen_stats62.js 產生：敵將 [歷史武力, 歷史智力, 歷史統率, 戰場武力, 戰場智力]\nwindow.DATA = window.DATA || {};\nwindow.DATA.enemyStats = {\n' + lines.join(',\n') + '\n};\n');
console.log(rows.length, 'rows');
['lubu','xurong','huaxiong','yanliang','caoren','xiahoudun','guanyu'].forEach(k => out[k] && console.log(k, out[k], B.enemies[k].atk));
