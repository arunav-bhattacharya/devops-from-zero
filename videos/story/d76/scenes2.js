/* Steps 7 to 9: the restaurant with ten tables (the comparison of the film, one time), the pairs, and the name: a canary release. */
(function () {
  var k = KIT, S = k.S, M = k.mesh, C = k.cn, P = PRO, K = P.K, t = k.work, part = k.part, text = k.text, draw = k.draw, L = k.when, KP = t.KP, B = t.B, tx = M.tx, hl = M.hl, NAVY = k.NAVY, INK = '#1F2A44', each = k.each, NEWS = '#D9793A', OLDS = '#E9CF78', BADT = 'font-weight:650;fill:#8E4636';
  // ---- the place: a floor, two walls, ten tables with four guests each. R(cx, cy, F) = one picture of it
  var U = 172, V = 80, TU = [-116, -56, 4, 64, 124], TV = [22, -44], GU = [['sit', 1], ['sit', 2], ['sit2', 1], ['sit2', 4], ['sit', 4], ['sit2', 3], ['sit3', 4], ['sit4', 2], ['sit', 3], ['sit4', 1], ['sit2', 2], ['sit3', 2], ['sit4', 4], ['sit3', 1]];
  K.D76Hall = function (x, y) { return P.room(x, y, U, V, 70, P.T.sand || P.T.olive, P.r(-150, 14, 50, 56, '#8A6A4A', { s: 1, rx: 2 }) + P.r(-141, 22, 32, 20, '#E8F0F6', { s: 1, rx: 1 }) + P.r(-70, 16, 60, 32, '#D6E2F0', { s: 1, rx: 1 }) + P.r(10, 16, 60, 32, '#D6E2F0', { s: 1, rx: 1 }) + P.r(90, 16, 60, 32, '#D6E2F0', { s: 1, rx: 1 }), P.r(-50, 16, 62, 30, '#fff', { s: 1, rx: 1 }), 0, { ground: 'wood' }); };
  // the soup on a table: four plates in one colour
  K.D76Soup = function (x, y, o) { return [[-7, 7], [7, 7], [-7, -7], [7, -7]].map(function (q) { var p = P.Q(x, y, q[0], q[1], 27); return '<ellipse cx="' + p[0] + '" cy="' + (p[1] + .8) + '" rx="7.600" ry="4" fill="#fff" stroke="#8792A8" stroke-width=".7"/><ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="5.900" ry="2.900" fill="' + o.c + '"/>'; }).join(''); };
  K.D76Seat = function (x, y, o) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + (o.flip ? -.72 : .72) + ' .72)">' + K.CafeChair(-2, 0, {}) + '<g transform="translate(-1 14)">' + K.Figure(0, 0, { sit: 'legs', who: o.g[0], nr: o.g[1] }) + '</g></g>'; };
  var hall = function (cx, cy, F) {
    var at = function (u, v, z) { var q = P.Q(0, 0, u, v, z || 0); return [cx + F * q[0], cy + F * q[1]]; }, H = { at: at, T: [] };
    TV.forEach(function (v) { TU.forEach(function (u) { H.T.push([u, v]); }); });
    H.room = function (o) { return part(k.under(cx, cy, U, V, F) + draw('D76Hall', cx, cy, F), KP(o)); };
    H.table = function (i, o) { var c = H.T[i], a = function (du, dv, n, fl) { var p = at(c[0] + du, c[1] + dv); return draw('D76Seat', p[0], p[1], F, { flip: fl, g: GU[(i * 5 + n * 3) % GU.length] }); }, p = at(c[0], c[1]), q = at(c[0], c[1]); return part(a(-17, 0, 0, 0) + a(0, 17, 1, 1) + draw('CafeTable', p[0], p[1], F, { r: 15 }), KP(o)) ; };
    H.front = function (i, o) { var c = H.T[i], a = function (du, dv, n, fl) { var p = at(c[0] + du, c[1] + dv); return draw('D76Seat', p[0], p[1], F, { flip: fl, g: GU[(i * 5 + n * 3) % GU.length] }); }; return part(a(0, -19, 2, 0) + a(19, 0, 3, 1), KP(o)); };
    H.soup = function (i, c, o) { var p = at(H.T[i][0], H.T[i][1]); return part(draw('D76Soup', p[0], p[1], F, { c: c }), KP(Object.assign({ now: [] }, o))); };
    return H;
  };
  var ONE = 5;      // the table that gets the new soup first
  // one large plate from above, 100 wide: how much soup is in it (0 to 1)
  var plate = function (x, y, r, c, full) { return '<g class="own"><circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#fff" stroke="#8792A8" stroke-width="2"/><circle cx="' + x + '" cy="' + y + '" r="' + r * .74 + '" fill="#F3F0EA" stroke="#C9C0B2" stroke-width="1.400"/>' + (full ? '<circle cx="' + x + '" cy="' + y + '" r="' + r * .74 * Math.sqrt(full) + '" fill="' + c + '"/>' : '') + '</g>'; };

  S[7] = function () {
    var H = hall(546, 400, 1.52), s = H.room({ on: 0, now: ['1@restaurant'] }), i, ck = H.at(-150, 34), pot = function (x, y, c) { return '<g class="own" transform="translate(' + x + ' ' + y + ')"><path d="M-34,-18 V16 q0,12 34,12 q34,0 34,-12 V-18 Z" fill="' + k.twoTone('#7C8AA3') + '"/><ellipse cy="-18" rx="34" ry="11" fill="#DDE3EC" stroke="#5F6F8C" stroke-width="2"/><ellipse cy="-17" rx="28" ry="8" fill="' + c + '"/><path d="M-34,-6 h-9 v10 h9 M34,-6 h9 v10 h-9" fill="none" stroke="#5F6F8C" stroke-width="4" stroke-linejoin="round"/></g>'; };
    s += part(k.halo(ck[0], ck[1], 40, 18) + draw('Figure', ck[0], ck[1], 1.5, { who: 'work', nr: 1 }), KP({ on: 0, now: ['2@cook', '3@she', '4@she'] })) + part(k.label(190, 136, 'The cook', [ck[0] - 16, ck[1] - 112]), KP({ on: 0, now: ['2@cook'] }));
    for (i = 0; i < 10; i++) { s += H.table(i, { on: 0, now: i === ONE ? ['3@table', '5@table'] : ['5@guests'] });
      s += H.soup(i, NEWS, { on: 2, off: 3, wait: L(2, '@all', 0) + i * 50 });
      if (i === ONE) s += H.soup(i, NEWS, { on: 3, off: '4@back', wait: '@one' }) + H.soup(i, OLDS, { on: 5, wait: '@old' }); else s += H.soup(i, OLDS, { on: 3, wait: L(3, '@other', 0) + i * 60 });
      s += H.front(i, { on: 0 }); }
    // the two soups
    s += part(hl(930, 104, 254, 92) + '<rect class="sheet" x="930" y="104" width="254" height="92" rx="14"/>' + pot(986, 152, NEWS) + text(1040, 160, 'New soup', B), KP({ on: 1, now: ['1@new'], wait: '@new' })) + part(hl(930, 208, 254, 92) + '<rect class="sheet" x="930" y="208" width="254" height="92" rx="14"/>' + pot(986, 256, OLDS) + text(1040, 264, 'Old soup', B), KP({ on: 3, now: ['3@old', '5@old'], wait: '@old' }));
    s += t.tag('10 tables, 40 guests', 270, 560, { on: 1, off: 2, now: ['1@forty'], wait: '@forty' });
    s += part(hl(96, 536, 372, 92) + '<rect class="own" x="96" y="536" width="372" height="92" rx="14" fill="#FBF1ED" stroke="#C07F6E" stroke-width="2" stroke-dasharray="8 6"/>' + text(282, 574, 'What if all get it?', { a: 'middle', s: B.s }) + text(282, 608, '40 guests, a bad evening', { a: 'middle', s: 'font-size:23px;' + BADT }), KP({ on: 2, off: 3, now: [], wait: '@all' }));
    s += part(hl(96, 536, 372, 92) + '<rect class="sheet" x="96" y="536" width="372" height="92" rx="14"/>' + text(282, 574, 'One table: new soup', { a: 'middle', s: B.s }) + text(282, 608, '9 tables: old soup', { a: 'middle', c: 'k' }), KP({ on: 3, off: 4, now: ['3@one'], wait: '@one' }));
    s += part(hl(96, 520, 372, 116) + '<rect class="sheet" x="96" y="520" width="372" height="116" rx="14"/>' + [0, 1, 2, 3].map(function (j) { return plate(142 + j * 86, 562, 32, NEWS, .5); }).join('') + text(282, 624, 'Still half full', { a: 'middle', s: BADT }), KP({ on: 4, off: '5@old', now: ['4@plates'], wait: '@back' }));
    s += part('<g id="pl7">' + plate(0, 0, 17, NEWS, .5) + '</g>', { on: 0, cls: 'keep' });
    s += t.tag('36 guests know nothing', 1036, 596, { on: 5, now: ['5@thirty'], wait: '@thirty' });
    var a = H.at(H.T[ONE][0], H.T[ONE][1], 30), b = [ck[0] + 24, ck[1] - 74];
    return { s: s, dy: 0, go: each(5, function (n, mv) { k.along('pl7', 'M' + a + ' Q' + (a[0] - 70) + ',' + (a[1] - 150) + ' ' + b, mv && n === 4, n === 4 ? L(4, '@back', 0) : 0, 1000); }) };
  };

  S[8] = function () {
    var H = hall(326, 296, .92), s = H.room({ on: 0 }), i, ck = H.at(-150, 34), X = 640, W = 250, X2 = 934, Y = function (i) { return 104 + i * 84; };
    s += part(k.halo(ck[0], ck[1], 24, 11) + draw('Figure', ck[0], ck[1], .95, { who: 'work', nr: 1 }), KP({ on: 0, now: ['3@cook', '4@cook'] }));
    for (i = 0; i < 10; i++) s += H.table(i, { on: 0, now: i === ONE ? ['1@table'] : ['2@tables'] }) + H.soup(i, i === ONE ? NEWS : OLDS, { on: 0 }) + H.front(i, { on: 0 });
    [['New soup', 'New version', 1, '@new', '@version', NEWS, C.NEW], ['First table', 'New group', 1, '@first', '@group', NEWS, C.NEW], ['Other tables', 'Old group', 2, '@other', '@large', OLDS, C.OLD], ['Empty plate', 'A payment', 3, '@empty', '@payment', 0, C.OK]].forEach(function (q, j) { var y = Y(j), o = { on: q[2], now: [q[2] + q[3]], wait: q[3] };
      s += part(hl(X, y, W, 68) + '<rect class="sheet" x="' + X + '" y="' + y + '" width="' + W + '" height="68" rx="12"/>' + plate(X + 38, y + 34, 24, q[5], q[5] ? 1 : 0) + text(X + 76, y + 42, q[0], B), KP(o)) + part(text((X + W + X2) / 2, y + 44, '=', { a: 'middle', s: 'font-size:30px;font-weight:700' }) + hl(X2, y, W, 68) + '<g class="own"><rect x="' + X2 + '" y="' + y + '" width="' + W + '" height="68" rx="12" fill="' + k.twoTone(q[6]) + '"/></g>' + tx(X2 + W / 2, y + 42, q[1], 24, '#fff', 650, 'middle'), KP({ on: q[2], now: [q[2] + q[4]], wait: q[4] })); });
    s = '<g id="u8">' + s + '</g>';
    s += part(hl(96, 500, 536, 130) + '<rect class="sheet" x="96" y="500" width="536" height="130" rx="14"/>', KP({ on: 4, now: ['4@cook'], wait: '@cook' })) + t.who('cu25', 158, 610, 1.05, { on: 4, wait: '@cook' }, { who: 'cu25' }, 0) + part('<rect class="own" x="222" y="532" width="386" height="66" rx="18" fill="#E3EFE3" stroke="#7FA487" stroke-width="1.800"/>' + text(415, 573, '“It has too much salt.”', { a: 'middle', s: B.s }), C.pt({ on: 4, wait: '@guests' }));
    s += part(hl(648, 500, 536, 130) + '<rect class="sheet" x="648" y="500" width="536" height="130" rx="14"/>', KP({ on: 5, now: ['5@customer'], wait: 0 })) + '<g id="a8">' + t.who('Alice', 710, 610, 1.05, { on: 5, wait: 0 }, { mood: 'sad' }, 0) + '</g>' + part('<rect class="own" x="774" y="532" width="250" height="66" rx="18" fill="#FBF1ED" stroke="#C07F6E" stroke-width="2" stroke-dasharray="8 6"/>' + text(899, 573, 'Says nothing', { a: 'middle', s: BADT }), C.pt({ on: 5, wait: '@says' })) + C.pic(text(1104, 558, 'So count:', { a: 'middle', s: 'font-size:22px;font-weight:600' }) + text(1104, 594, '9 of 10', { a: 'middle', s: 'font-size:28px;font-weight:700' }), C.pt({ on: 5, wait: '@numbers' }));
    return { s: s, dy: 0, go: each(5, function (n, mv) { C.up('u8', n, mv, 4, 80); }) };
  };

  // step 9: the few, the name, and one thousand customers two times
  S[9] = function () {
    var s = '', X = 116, Y = 126, FEW = [13, 28, 46, 71, 87], i, gx = 96, g2 = 652, GY = 176;
    s += part('<rect class="hl" x="' + (X - 32) + '" y="' + (Y - 32) + '" width="492" height="532" rx="18"/>' + C.men(X, Y, 10, 100, 47.5, 51.5, 1.35, function (i) { return FEW.indexOf(i) > -1 ? 0 : C.OLD; }), KP({ on: 0, off: 4, now: [] }));
    s += part(C.men(X, Y, 10, 100, 47.5, 51.5, 1.35, function (i) { return FEW.indexOf(i) > -1 ? C.OLD : 0; }), C.pt({ on: 0, off: '2@few' })) + part(C.men(X, Y, 10, 100, 47.5, 51.5, 1.35, function (i) { return FEW.indexOf(i) > -1 ? C.NEW : 0; }), C.pt({ on: 2, off: 4, wait: '@few' }));
    s += part('<g class="own"><rect x="640" y="104" width="544" height="112" rx="18" fill="' + k.twoTone(NAVY) + '"/></g>' + tx(912, 174, 'Canary release', 40, '#fff', 700, 'middle'), C.pt({ on: 1, off: 4, wait: '@canary' }));
    var grp = function (y, n, a, b, c, o) { return part(hl(640, y, 544, 104) + '<rect class="sheet" x="640" y="' + y + '" width="544" height="104" rx="14"/>' + C.man(694, y + 51, 2.3, c) + tx(744, y + 46, a, 27, c, 700) + text(744, y + 80, b, { c: 'k' }), KP(o)); };
    s += grp(240, 5, 'The new group', 'A few customers, the new version', C.NEW, { on: 2, off: 4, now: ['2@new#2'], wait: '@group' }) + grp(360, 95, 'The old group', 'All others, the old version', C.OLD, { on: 2, off: 4, now: ['2@old'], wait: '@others' });
    s += part(hl(640, 484, 544, 146) + '<rect class="sheet" x="640" y="484" width="544" height="146" rx="14"/><g class="own" transform="translate(726 560) scale(1.500)"><path d="M-26,10 C-28,-14 -8,-28 8,-20 C14,-30 30,-26 28,-14 L38,-9 L28,-5 C28,16 6,26 -10,18 L-34,28 Z" fill="#EBC64F" stroke="#8A6A1E" stroke-width="1.600" stroke-linejoin="round"/><path d="M-16,4 C-8,-6 6,-4 8,6 C0,14 -12,12 -16,4 Z" fill="#D9AE36"/><circle cx="19" cy="-15" r="2.200" fill="#1F2A44"/><path d="M-2,19 v9 M6,18 v9" stroke="#8A6A1E" stroke-width="2"/></g>' + text(812, 552, 'A canary, in a mine:', B) + text(812, 588, 'it showed bad air early', { c: 'k' }), KP({ on: 3, off: 4, now: ['3@bird'], wait: '@bird' }));
    // one thousand customers, two times: 40 in a row, 25 rows
    // pseudo chance, the same points each time
    var sd = 7, dice = function () { sd = sd * 16807 % 2147483647; return sd / 2147483647; }, draw80 = function (n, keep) { var o = {}, c = 0; while (c < n) { var q = Math.floor(dice() * 1000); if (o[q] || keep && keep(q)) continue; o[q] = 1; c++; } return o; };
    var bad = draw80(80), nw = draw80(50), nb = Object.keys(nw).filter(function (q, j) { return j === 6 || j === 19 || j === 31 || j === 44; }).map(Number), is = function (i) { return nb.indexOf(i) > -1; };
    var panel = function (x, h, on, w, c) { return part(hl(x, 104, 532, 530) + '<rect class="sheet" x="' + x + '" y="104" width="532" height="530" rx="16"/><g class="own"><path d="M' + x + ',154 V120 a16,16 0 0 1 16,-16 H' + (x + 516) + ' a16,16 0 0 1 16,16 V154 Z" fill="' + k.twoTone(c) + '"/></g>' + tx(x + 266, 138, h, 25, '#fff', 700, 'middle'), KP({ on: on, wait: w, now: [] })); }, dt = function (x, c, f, r) { return C.dots(x + 32, GY + 8, 40, 1000, 12, r || 4.5, c, f); };
    s += panel(gx, 'All 1,000 get the new page', 4, 0, C.NEW) + C.pic(dt(gx, C.NEW, function (i) { return !bad[i]; }), C.pt({ on: 4, wait: 0 })) + C.pic(dt(gx, C.NEW, function (i) { return bad[i]; }), C.pt({ on: 4, off: '4@eighty', wait: 0 })) + C.pic(dt(gx, C.BAD, function (i) { return bad[i]; }, 5.6), C.pt({ on: 4, wait: '@eighty' }));
    s += panel(g2, '50 get it, 950 do not', 5, 0, C.OLD) + C.pic(dt(g2, '#B7C1D2', function (i) { return !nw[i]; }), C.pt({ on: 5, wait: 0 })) + C.pic(dt(g2, C.NEW, function (i) { return nw[i] && !is(i); }, 5.4), C.pt({ on: 5, wait: '@fifty' })) + C.pic(dt(g2, C.NEW, is, 5.4), C.pt({ on: 5, off: '5@four', wait: '@fifty' })) + C.pic(dt(g2, C.BAD, is, 6.4), C.pt({ on: 5, wait: '@four' }));
    var res = function (x, n, w, o, bad) { return part('<rect class="hl' + (bad ? ' hbad' : '') + '" x="' + (x + 20) + '" y="500" width="492" height="116" rx="16"/>' + tx(x + 150, 588, n, 78, C.BAD, 700, 'middle') + tx(x + 246, 568, w, 28, INK, 650), KP(o)); };
    s += res(gx, '80', 'dead buttons', { on: 4, now: ['6@fault'], wait: '@eighty' }, 1) + res(g2, '4', 'dead buttons', { on: 5, now: ['6@fewer'], wait: '@four' });
    s += t.txt(g2 + 246, 600, 'You still see them', { on: 6, wait: '@see' }, { s: 'font-size:22px;font-weight:600;fill:#2F7D55' });
    return { s: s, dy: 0 };
  };
})();
