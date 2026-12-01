// 城池新版面：32×28、城牆、內政屋、每城不同、所有門／人物／出口走得到、室內地圖出口正確
const { chromium } = require('playwright');
const URL = 'file://' + require('path').resolve(__dirname, '../index.html');
let pass = 0, fail = 0;
const check = (n, ok, x) => { ok ? pass++ : fail++; console.log((ok ? 'PASS ' : 'FAIL ') + n + (x !== undefined ? ' -> ' + JSON.stringify(x) : '')); };
(async () => {
  const br = await chromium.launch(), page = await br.newPage();
  await page.route('https://raw.githubusercontent.com/**', r => r.fulfill({ status: 200, contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: '{"version":"0.0.0"}' }));
  const errors = []; page.on('pageerror', e => errors.push(e.message));
  await page.goto(URL); await page.waitForTimeout(600);
  const r = await page.evaluate(() => {
    const D = DATA, o = {}, solid = {}; D.solidTiles.forEach(t => { solid[t] = 1; });
    const walk = (m, x, y) => { const ch = (m.tiles[y] || '')[x]; return ch !== undefined && !solid[D.legend[ch]]; };
    const ids = []; D.townIds.forEach(id => { if (D.maps[id] && D.maps[id].laidOut && ids.indexOf(id) < 0) ids.push(id); });
    o.n = ids.length; o.fails = D.townLayoutFails; const bad = [], sig = {}, sizes = [];
    ids.forEach(id => {
      const m = D.maps[id]; sizes.push(m.tiles[0].length + 'x' + m.tiles.length);
      sig[m.tiles.join('')] = 1;
      const bl = {}; (m.npcs || []).concat(m.objects || [], m.signs || []).forEach(t => { bl[t.x + ',' + t.y] = 1; });
      const seen = {}; seen[m.start.x + ',' + m.start.y] = 1; const q = [[m.start.x, m.start.y]];
      while (q.length) { const c = q.shift(); [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(d => { const nx = c[0] + d[0], ny = c[1] + d[1], k = nx + ',' + ny; if (!seen[k] && walk(m, nx, ny) && !bl[k]) { seen[k] = 1; q.push([nx, ny]); } }); }
      const near = (x, y) => seen[x + ',' + y] || [[1, 0], [-1, 0], [0, 1], [0, -1]].some(d => seen[(x + d[0]) + ',' + (y + d[1])]);
      m.warps.forEach(w => { if (!near(w.x, w.y)) bad.push([id, 'warp', w.x, w.y, w.to]); });
      (m.npcs || []).concat(m.objects || [], m.signs || []).forEach(t => { if (!near(t.x, t.y) || !walk(m, t.x, t.y)) bad.push([id, 'thing', t.id || t.dialogue, t.x, t.y]); });
      // 室內地圖的出口回到這座城的門口前
      m.warps.forEach(w => { const inner = D.maps[w.to]; if (!inner || w.to === id || D.worldIds.indexOf(w.to) >= 0) return; inner.warps.forEach(iw => { if (iw.to === id && (iw.ty !== w.y + 1 || iw.tx < w.x - 1 || iw.tx > w.x + 1)) bad.push([id, 'inner', w.to, iw.tx, iw.ty]); }); });
      if (!m.hallDoor || !D.maps[id + '_hall']) bad.push([id, 'nohall']);
      // 外圍是城牆
      if (m.tiles[0][5] !== 'x' && m.tiles[0][5] !== 'n') bad.push([id, 'wall']);
      // 世界地圖進城點在南門內
      Object.keys(D.maps).forEach(mid => { (D.maps[mid].warps || []).forEach(w => { if (w.to === id && D.worldIds.indexOf(mid) >= 0 && !walk(m, w.tx, w.ty)) bad.push([id, 'entry', mid, w.tx, w.ty]); }); });
    });
    o.bad = bad; o.unique = Object.keys(sig).length === ids.length; o.sizes = sizes.every(s => s === '32x28');
    o.labels = Object.keys(D.doorLabels).filter(k => D.maps[k] && D.maps[k].laidOut).every(k => D.doorLabels[k].every(l => { const m = D.maps[k]; return m.warps.some(w => w.x === l.x && w.y === l.y); }));
    o.hallLabel = ids.every(id => (D.doorLabels[id] || []).some(l => l.text === '官府'));
    return o;
  });
  console.log(JSON.stringify(r).slice(0, 600));
  check('至少 30 座城換成新版面', r.n >= 30, r.n);
  check('沒有重排失敗', r.fails.length === 0, r.fails);
  check('每座城 32×28', r.sizes);
  check('每座城格局都不一樣', r.unique);
  check('門、出口、人物、告示、寶箱都走得到，室內出口對得上', r.bad.length === 0, r.bad.slice(0, 8));
  check('店家招牌跟著門走，內政屋有「官府」招牌', r.labels && r.hallLabel);
  // 實際進城畫幾格：南門進城、走進內政屋再走出來
  const draw = await page.evaluate(async () => {
    const out = [];
    for (const id of ['xudu', 'jiangling', 'zhuoxian']) {
      Engine.replaceAll(new Scenes.Map(id)); await new Promise(r => setTimeout(r, 250));
      out.push([id, Engine.top().constructor.name, Game.mapId]);
    }
    const m = DATA.maps.xudu, hd = m.warps.find(w => w.to === 'xudu_hall');
    Engine.replaceAll(new Scenes.Map('xudu_hall')); await new Promise(r => setTimeout(r, 250));
    out.push(['hall', Engine.top().constructor.name, Game.mapId, !!hd]);
    return out;
  });
  check('新版城與內政屋都能正常畫出來', draw.every(d => d[1] === 'MapScene' || d[1] === 'DialogScene'), draw);
  check('沒有 JS 錯誤', errors.length === 0, errors);
  console.log(`${pass} passed, ${fail} failed`); await br.close(); process.exit(fail ? 1 : 0);
})();
