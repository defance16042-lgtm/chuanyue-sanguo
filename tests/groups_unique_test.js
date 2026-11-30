// 戰鬥編隊名稱不可重複定義（曾因第六章 boss26/27/28 蓋掉第五章的審配／袁尚／蔡瑁）
const fs = require('fs'), path = require('path');
let pass = 0, fail = 0;
const check = (n, ok, x) => { ok ? pass++ : fail++; console.log((ok ? 'PASS ' : 'FAIL ') + n + (x !== undefined ? ' -> ' + JSON.stringify(x) : '')); };
const dir = path.resolve(__dirname, '../data'), seen = {};
fs.readdirSync(dir).filter(f => f.endsWith('.js')).forEach(f => {
  const src = fs.readFileSync(path.join(dir, f), 'utf8');
  for (const m of src.matchAll(/B\.groups\.([A-Za-z0-9_]+)\s*=\s*\[/g)) (seen[m[1]] = seen[m[1]] || []).push(f);
});
const dup = Object.keys(seen).filter(k => seen[k].length > 1).map(k => k + ':' + seen[k].join('+'));
check('編隊名稱沒有重複定義', dup.length === 0, dup);
check('已掃描足夠編隊', Object.keys(seen).length > 80, Object.keys(seen).length);
console.log('\n' + pass + ' passed, ' + fail + ' failed'); process.exit(fail ? 1 : 0);
