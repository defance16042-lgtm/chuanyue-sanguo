// 大地圖的村莊改用村莊圖（茅草小屋、水井、樹），不再沿用城池圖。
// 做法：城與村原本都用 q k p / e u j / l C r 這九格拼成城池；這裡把「名字以『村』結尾」的地點那九格換成村莊圖塊（編號 52–60，代號 1–9）。
(function () {
  const D = window.DATA;
  '123456789'.split('').forEach(function (ch, i) { D.legend[ch] = 52 + i; });
  [52, 53, 54, 55, 56, 57, 58, 60].forEach(function (id) { if (D.solidTiles.indexOf(id) < 0) D.solidTiles.push(id); });   // 59（村口）可以走進去
  const set = function (rows, x, y, ch) { if (rows[y] && x >= 0 && x < rows[y].length) rows[y] = rows[y].slice(0, x) + ch + rows[y].slice(x + 1); };
  const layout = ['123', '456', '789'];
  Object.keys(D.worldTowns || {}).forEach(function (id) {
    const t = D.worldTowns[id], mp = D.maps[id], w = D.maps[t.world];
    if (!mp || !w || !/村$/.test(mp.name || '') || !w.tiles) return;
    for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) {
      const x = t.x - 1 + c, y = t.y - 2 + r, old = w.tiles[y] && w.tiles[y][x];
      if (old && 'qkpeujlCr'.indexOf(old) >= 0) set(w.tiles, x, y, layout[r][c]);
    }
  });
})();
