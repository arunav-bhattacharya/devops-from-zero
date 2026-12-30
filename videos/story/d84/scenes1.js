/* Steps 2 to 5: the copy of the shop, the tables behind it, the question in fixed words, and the two marks. All output is from redo/brief/runs/d84/film.log. */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, text = k.text, L = k.when, KP = t.KP, NAVY = k.NAVY, V = k.V84, C = V.C, DIR = 'nailbox-search';

  S[2] = function () {
    k.dir = DIR; var s = '', X = 96, W = 590, BX = 712, BW = 472, a = V.tt(X, 96, W, 150, 'Terminal', { on: 3, wait: 0 }), b = V.tt(X, 268, W, 190, 'Terminal 2: the shop', { on: 4, wait: 0 });
    // she and her shop, then the copy on her laptop
    s += part(k.halo(300, 330, 170, 170) + '<g></g>', KP({ on: 1, off: 3, now: [] })) + t.who('Nina', 300, 470, 3.6, { on: 1, off: 3, now: ['1@nina'], wait: 0 }, {}, 0) + t.tag('Nina, developer', 300, 540, { on: 1, off: 3, now: [], wait: 0 });
    s += k.duoI('nailbox', 610, 210, 500, 'Nailbox', 'A small online shop for tools', { on: 1, off: 3, now: ['1@nailbox'], wait: '@nailbox' }, {}, { on: 1, off: 3, wait: '@online' });
    s += t.laptop(740, 350, 240, { on: 2, off: 3, now: ['2@laptop'], wait: '@starts' }, k.known('nailbox', 860, 408, 62) + text(860, 466, 'A copy', V.mid(24))) ;
    s += t.who('Nina', 948, 420, 3, { on: 3, off: 4, now: [], wait: 0 }, {}, 0) + V.ctx(948, 480, 'Invented data', { on: 3, off: 4, wait: '@invented' }, 30) + V.ctx(948, 518, 'Not the real shop', { on: 3, off: 4, wait: '@invented' }, 24, '#4A5670', 500);
    s += a.s + a.l(0, '$ python3 -m shop.data', { on: 3, now: ['3@command'], wait: 0 }) + a.l(1, 'nailbox.db: 3 tools, 3 vouchers, 2 orders', { on: 3, now: ['3@tools'], wait: '@tools' });
    s += b.s + b.l(0, '$ python3 -m shop.app', { on: 4, now: ['4@command'], wait: 0 }) + b.l(1, 'Nailbox on http://localhost:8000', { on: 4, now: ['4@starts'], wait: '@starts' }) + b.l(2, V.gd('200') + ' /?q=hammer', { on: 6, now: ['6@log'], wait: '@log' });
    s += V.site(BX, 96, BW, 362, { on: 4, now: ['4@browser'], wait: '@browser' }) + V.word(BX, 96, BW, 'hammer', { on: 5, now: ['5@hammer'], wait: '@searches' }) + V.res(BX, 96, 0, 'claw hammer, 19.5 euros', { on: 5, now: ['5@two'], wait: '@shows' }) + V.res(BX, 96, 1, 'rubber hammer, 14.0 euros', { on: 5, now: ['5@two'], wait: '@shows+160' });
    s += k.duoI('log', X, 500, W, 'The log: one line for one search', '200 = the request was good', { on: 6, now: [], wait: '@line' }, {}, { on: 6, wait: '@good' });
    s += k.duoI('laptop', BX, 500, BW, 'Only on your own laptop', 'On the shop of others: a crime', { on: 7, now: ['7@never'], wait: '@never' }, {}, { on: 7, wait: '@crime' });
    return { s: s, dy: 0 };
  };

  var TW = [210, 150, 120], VW = [150, 130];
  S[3] = function () {
    var s = '', TX = 144, TY = 372, VX = 800, n = function (i) { return L(3, '@list', 0) + 300 + i * 260; };
    // the page with fixed prices, for the first sentence
    s += V.sheet(230, 150, 460, 300, k.known('source', 274, 194, 46) + text(310, 203, 'The page of the shop', V.fz(25)) + '<path class="own" d="M250,232 h420" stroke="#D5DEEC" stroke-width="1.600"/>' + V.mo(262, 284, 'claw hammer     19.5', 25) + V.mo(262, 334, 'rubber hammer   14.0', 25) + V.mo(262, 384, 'hand drill      32.0', 25), { on: 1, off: 2, now: [], wait: 0 });
    s += t.ar('M704,276 H768', [782, 276], { on: 1, off: 2, now: [], wait: '@price' }, NAVY) + k.duoI('schedule', 796, 229, 340, 'A new price?', 'Then a new release', { on: 1, off: 2, now: ['1@release'], wait: '@price' }, {}, { on: 1, off: 2, wait: '@release' });
    // the program asks, the other place answers
    s += k.duoI('nailbox', 96, 100, 400, 'The program', 'The shop Nailbox', { on: 2, now: ['2@program'], wait: '@program' });
    s += part('<g class="own"><rect x="96" y="268" width="1088" height="376" rx="22" fill="#EDF5F6" stroke="#3F7C86" stroke-width="2.400"/></g>', KP({ on: 2, now: [], wait: '@place' })) + part(V.cyl(1020, 96, 164, 150, '', '', ''), KP({ on: 5, now: ['5@database'], wait: '@program' }));
    s += t.ar('M296,204 V254', [296, 266], { on: 2, now: [], wait: '@asks' }, NAVY, { a: 90 }) + V.ltx(316, 242, 'It asks', { on: 2, wait: '@asks' }, 23);
    s += V.ctx(640, 470, 'One place for all tools', { on: 2, off: 3, wait: '@place' }, 32);
    s += V.ltx(1000, 162, 'A database', { on: 5, wait: '@database' }, 28).replace(/text x="1000"/, 'text text-anchor="end" x="1000"') + V.ltx(1000, 198, 'keeps the tables', { on: 5, wait: '@keeps' }, 23, '#4A5670', 500).replace(/text x="1000"/, 'text text-anchor="end" x="1000"') + V.ltx(1000, 232, 'nailbox.db', { on: 5, wait: '@database' }, 22, '#2B5F68').replace(/text x="1000"/, 'text text-anchor="end" x="1000"');
    s += V.tbl(TX, TY, TW, '', ['name', 'kind', 'price'], V.TOOLS.map(function (r, i) { return [r, { on: 3, now: i === 0 ? ['3@row'] : [], wait: n(i) }]; }), { on: 3, now: [], wait: '@list' });
    s += [['@name', 0], ['@kind', 1], ['@price', 2]].map(function (q, i, A) { return V.col(TX, TY, TW, q[1], 3, { on: 3, off: A[i + 1] ? '3' + A[i + 1][0] : 4, wait: q[0] }); }).join('') + V.col(TX, TY, TW, 2, 3, { on: 4, off: 5, wait: '@prices' }) + V.pill(TX + 420, TY + 222, 'One column', 0, { on: 4, off: 5, now: [], wait: '@column' });
    s += V.pill(TX + 105, TY + 222, 'One tool = one row', 0, { on: 3, off: 4, now: [], wait: '@row' });
    s += part('<g class="own"><rect x="' + TX + '" y="' + (TY - 42) + '" width="190" height="36" rx="10" fill="#46638F"/><text x="' + (TX + 16) + '" y="' + (TY - 16.5) + '" style="font-size:22px;font-weight:700;fill:#fff">The table tool</text></g>', KP({ on: 5, now: [], wait: '@table' }));
    s += V.tbl(VX, TY, VW, 'voucher', ['code', 'value'], ['BIRCH', 'MAPLE', 'OAK'].map(function (r, i) { return [[r, '50'], { on: 6, now: [], wait: L(6, '@code', 0) + i * 160 }]; }), { on: 6, now: ['6@second'], wait: '@second' });
    s += part(V.lockD(VX + 330, TY + 60, 2.1, '#46638F'), KP({ on: 7, now: [], wait: '@never' })) + V.pill(VX + 168, TY + 222, 'Never on the page', 0, { on: 7, now: ['7@never'], wait: '@never' });
    return { s: s, dy: 0 };
  };

  S[4] = function () {
    k.dir = DIR; var s = '', Z = 28, X = 96, GP = 14, Q = ['SELECT name, price', 'FROM tool', "WHERE kind = '<tspan fill=\"" + C.vis[2] + "\">hammer</tspan>'"], XX = [X], i, W = Q.map(function (q) { return V.w(q, Z); }), HY = 112, QY = 228, TX = 96, TY = 420, RX = 716;
    for (i = 1; i < 3; i++) XX.push(XX[i - 1] + W[i - 1] + GP);
    // normal words, in three groups that stand over the fixed words
    var NW = ['Give me the name and the price', 'of each tool', 'of the kind hammer.'], wo = ['@name', '@each', '@hammer'], nx = [X, XX[1] + 40, XX[2] + 20], M = Q.map(function (q, j) { return XX[j] + W[j] / 2; });
    s += V.sheet(240, 230, 800, 250, '', { on: 1, off: 2, now: [], wait: 0 }) + V.ctx(640, 334, 'Give me the name and the price', { on: 1, off: 2, wait: '@give' }, 44) + V.ctx(640, 408, 'of each hammer.', { on: 1, off: 2, wait: '@each' }, 44) + V.ctx(640, 190, 'In normal words', { on: 1, off: 2, wait: '@normal' }, 28, '#4A5670');
    s += V.sheet(X, HY - 12, 1088, 66, '', { on: 2, now: [], wait: 0 }) + NW.map(function (q, j) { var cx = [X + 194, 566, 804][j]; return V.ctx(cx, HY + 30, q, { on: 2, wait: 0 }, 24); }).join('') + V.ltx(966, HY + 30, 'Normal words', { on: 2, wait: 0 }, 22, '#4A5670', 500);
    Q.forEach(function (q, j) { var sn = [3, 3, 4][j], w = ['@select', '@from', '@where'][j], cx = [X + 194, 566, 804][j];
      s += V.q(0, XX[j], QY, q, 'shop', { on: 2, now: [sn + w], wait: L(2, '@fixed', 0) + j * 200 }, { z: Z }) + t.ar('M' + cx + ',' + (HY + 60) + ' L' + ((cx + M[j]) / 2) + ',' + (HY + 84) + ' L' + M[j] + ',' + (QY - 15), [M[j], QY - 5], { on: 2, now: [], wait: L(2, '@fixed', 0) + j * 200 }, '#8DA3C4', { a: 90, k: .9, w: 2.4 });
      s += V.br(XX[j], QY + 62, W[j], ['Which columns?', 'Which table?', 'Which rows?'][j], 'cmd', { on: sn, wait: ['@columns', '@table', '@rows'][j] }, 23); });
    s += V.ltx(XX[2] + W[2] + 24, QY + 35, 'Fixed words', { on: 2, off: 6, wait: '@fixed' }, 22, '#4A5670', 500) + V.pill(XX[2] + W[2] + 76, QY + 27, 'SQL', 'shop', { on: 6, now: ['6@sql'], wait: '@sql' }, 30);
    // the three rows, then the answer
    s += V.tbl(TX, TY, [200, 130, 110], 'tool', ['name', 'kind', 'price'], V.TOOLS.map(function (r) { return [r, { on: 5, off: 7, now: [], wait: 0 }]; }), { on: 5, off: 7, now: [], wait: 0 });
    s += V.g('g4', part('<rect class="own" x="' + (TX + 4) + '" y="' + (TY + 48) + '" width="432" height="38" rx="8" fill="#4680DB" fill-opacity=".16" stroke="#4680DB" stroke-width="2.200"/>', KP({ on: 5, off: 7, now: [], wait: '@looks' })));
    [0, 1, 2].forEach(function (j) { var y = TY + 44 + 23 + j * 46, w = L(5, '@looks', 0) + 350 + j * 420; s += j < 2 ? t.ok(TX + 470, y, { on: 5, off: 7, wait: w }) : part('<rect class="own" x="' + (TX + 454) + '" y="' + (y - 4) + '" width="32" height="8" rx="4" fill="#9AA5B8"/>', KP({ on: 5, off: 7, now: [], wait: w })); });
    s += t.ar('M' + (TX + 510) + ',508 H' + (RX - 24), [RX - 10, 508], { on: 5, off: 7, now: [], wait: '@rows#2' }, NAVY) + V.tbl(RX, TY + 20, [230, 140], '', ['name', 'price'], [[['claw hammer', '19.5'], { on: 5, off: 7, now: ['5@back'], wait: '@back' }], [['rubber hammer', '14.0'], { on: 5, off: 7, now: ['5@back'], wait: '@back' }]], { on: 5, off: 7, now: [], wait: '@rows#2' });
    var T = V.tt(X, 408, 1088, 232, 'Terminal', { on: 7, wait: 0 }, 36, 78);
    s += T.s + T.l(0, '$ python3 -m sqlite3 nailbox.db \\', { on: 7, now: ['7@types'], wait: 0 }) + T.l(1, "    \"SELECT name, price FROM tool WHERE kind = 'hammer'\"", { on: 7, now: ['7@types'], wait: 0 }) + T.l(2, "('claw hammer', 19.5)", { on: 7, now: ['7@same'], wait: '@same' }) + T.l(3, "('rubber hammer', 14.0)", { on: 7, now: ['7@same'], wait: '@same+160' });
    return { s: s, dy: 0, go: V.each(7, function (n, mv) { if (n === 5 && mv) { var u = L(5, '@looks', 0); V.go('g4', mv, [[0, [0, 0]], [u + 250, [0, 0]], [u + 500, [0, 46]], [u + 700, [0, 46]], [u + 950, [0, 92]]]); } else V.go('g4', false, [[0, [0, n < 5 ? 0 : 92]]]); }) };
  };

  S[5] = function () {
    var s = '', Z = 58, P = [["kind = '", 'shop'], ['hammer', 'vis'], ["'", 'shop']], X = 640 - V.lw(P, Z) / 2, E = V.lx(X, P, Z), Y = 246, H = 110, m1 = E[0] + 12 + 7.5 * Z * .6, m2 = E[2] + 12 + .5 * Z * .6;
    s += V.line(0, X, Y, P, { on: 0, off: 6, now: [] }, { z: Z, h: H }) + V.line(0, X, Y, P, { on: 7, now: [], wait: 0 }, { z: Z, h: H });
    var R = function (m, o) { return k.ring(m - 19, Y + 14, 38, H - 28, 8, o); }, up = function (m, a, w, o) { return part('<path class="own" d="M' + m + ',' + (Y - 14) + ' V' + (Y - 38) + '" stroke="#4F8AEA" stroke-width="4" stroke-linecap="round"/>', KP(Object.assign({ now: [] }, o))) + V.ctx(m, Y - 52, a, o, 26, '#1F3F86'); };
    s += k.ring(E[1] + 4, Y + 14, V.w('hammer', Z) - 8, H - 28, 8, { on: 1, off: '1@mark', wait: '@word' });
    s += R(m1, { on: 1, off: 6, wait: '@before' }) + R(m2, { on: 1, off: 6, wait: '@after' }) + V.ctx(640, Y - 52, 'Quote marks', { on: 2, off: 3, wait: '@quote' }, 32, '#1F3F86');
    s += up(m1, 'Here a text begins', 0, { on: 3, off: 6, wait: '@begins' }).replace(/x="[\d.]+"( y="\d+" text-anchor="middle")/, 'x="' + (m1 - 50) + '"$1') + up(m2, 'Here it ends', 0, { on: 3, off: 6, wait: '@ends' }).replace(/x="[\d.]+"( y="\d+" text-anchor="middle")/, 'x="' + (m2 + 40) + '"$1');
    [[4, 6], [7]].forEach(function (q, j) { s += V.br(E[1], Y + H + 14, V.w('hammer', Z), ['A text', 'It is only compared'], 'text', { on: q[0], off: q[1], wait: j ? '@text' : '@compares' }, 27) + V.br(E[0], Y + H + 14, V.w("kind = '", Z), ['A command', 'The database does it'], 'cmd', { on: j ? 7 : 5, off: q[1], wait: j ? '@command' : '@commands' }, 27); });
    // the same line with no marks
    var Q = [['kind = ', 'shop'], ['hammer', 'bad']], X2 = 640 - V.lw(Q, Z) / 2; s += V.line(0, X2, Y, Q, { on: 6, off: 7, now: [], wait: 0 }, { z: Z, h: H }) + V.ctx(640, Y - 52, 'With no marks', { on: 6, off: 7, wait: 0 }, 32);
    s += part('<g class="own"><rect x="340" y="476" width="600" height="70" rx="14" fill="#15171A"/></g>' + V.mo(640, 519, 'no such column: hammer', 27, '#F4A79A', 'middle'), KP({ on: 6, off: 7, now: [], wait: '@finds' })) + V.ctx(640, 428, 'The database reads hammer as the name of a column', { on: 6, off: 7, wait: '@column' }, 26);
    s += part('<path class="own" d="M' + (E[1] + 1) + ',' + (Y - 40) + ' V' + (Y + H + 8) + ' M' + (E[2] - 1) + ',' + (Y - 40) + ' V' + (Y + H + 8) + '" stroke="#2F6FD8" stroke-width="5" stroke-linecap="round" stroke-dasharray="1 12"/>', KP({ on: 7, now: [], wait: '@separate' })) + V.pill(640, 540, 'The two marks are the border', 'shop', { on: 7, now: ['7@separate'], wait: '@separate' }, 28);
    return { s: s, dy: 0 };
  };
})();
