/* Steps 4 and 5, the comparison: a town with a letter box and a post worker in each street, and one sorting centre. Then the names of the computer world on the same picture. */
(function () {
  var k = KIT, S = k.S, LG = k.logs, t = k.work, part = k.part, D = k.d56, M = k.d56town, L = k.when, KP = t.KP, INK = D.INK, MUT = D.MUT, tx = LG.tx, E = 'cubic-bezier(.45,0,.2,1)', C = M.C;
  var up = function (p, d) { return [p[0], p[1] - d]; };
  // the picture of both steps, from the back to the front
  var town = function (n5, id) {
    var s = M.ground({ on: 0, off: n5 ? 5 : undefined, now: [] }), f = function (o) { return Object.assign(n5 ? { on: 0, off: 5 } : {}, o); };
    s += M.centre(f(n5 ? { now: ['4@sorting'] } : { on: 0, now: ['3@sorting'] }));
    [0, 1, 2].forEach(function (i) { s += M.house(i, f({ on: 0, now: [] })) + M.worker(i, f(n5 ? { now: ['3@post'] } : { on: 2, now: ['2@worker', '2@own'], wait: L(2, '@own', 0) + i * 220 })) + M.box(i, f(n5 ? { now: ['2@letter'] } : { on: 1, now: ['1@letter', '4@where'], wait: L(1, '@letter', 0) + i * 220 })) + M.person(i, f(n5 ? { now: [] } : { on: 1, now: ['1@people'], wait: L(1, '@people', 0) - 200 + i * 160 })); });
    return s;
  };
  var street = function (i) { return M.at(C[i] + 4, -100); };
  S[4] = function () {
    var s = town(0), B = [0, 1, 2].map(function (i) { return M.B(i); }), W = [0, 1, 2].map(function (i) { return M.WP(i); }), P = [0, 1, 2].map(function (i) { return M.MP(i); }), go;
    [0, 1, 2].forEach(function (i) { var p = street(i); s += part(k.label(p[0] - 30, p[1] + 34, 'Street ' + (i + 1)), KP({ on: 1, now: ['1@street', '2@each'], wait: L(1, '@street', 0) + i * 160 })); });
    var w0 = up(M.at(W[0][0], W[0][1]), 96), c0 = M.at(20, 82, 56);
    s += part(k.label(w0[0], w0[1] - 26, 'Post worker', [w0[0], w0[1]]), KP({ on: 2, now: ['2@worker'], wait: '@worker' })) + part(k.label(c0[0] + 150, c0[1] - 8, 'Sorting centre', [c0[0] + 40, c0[1] + 8]), KP({ on: 3, now: ['3@sorting'], wait: '@sorting' }));
    [0, 1, 2].forEach(function (i) { s += M.fly('e4' + i) + M.fly('f4' + i) + M.fly('h4' + i); });
    // the letter of street 2, large, with its stamp
    s += D.sheet(96, 104, 278, 150, { on: 4, now: ['4@letter'], wait: 0 }, '<g class="own"><path d="M114,134 h84 m-84,22 h84 m-84,22 h60" stroke="#A9BEE0" stroke-width="7" stroke-linecap="round"/><path d="M100,244 L190,212 M370,244 L280,226" stroke="#C9D5E8" stroke-width="2"/></g>');
    s += part('<g id="st4"><rect class="hl" x="216" y="110" width="146" height="98" rx="14"/><g class="own"><rect x="222" y="116" width="134" height="86" rx="9" fill="#EAF6EE" stroke="#3F8F5F" stroke-width="4"/><rect x="228" y="122" width="122" height="74" rx="6" fill="none" stroke="#3F8F5F" stroke-width="1.500"/></g>' + tx(289, 154, 'Street 2', 25, D.OK, 700, 'middle') + tx(289, 186, 'Box 2', 25, D.OK, 700, 'middle') + '</g>', KP({ on: 4, now: ['4@says'], wait: '@stamp' }));
    return { s: s, dy: 0, go: D.each(4, function (n, mv) {
      [0, 1, 2].forEach(function (i) { var b = [B[i][0], B[i][1], 34], p = [P[i][0] + 4, P[i][1] + 6, 30], w = [W[i][0] + 6, W[i][1] - 6, 22];
        if (n === 1 && mv) k.along('e4' + i, M.path([p, [b[0], b[1], 52], b]), mv, L(1, '@put', 0) + i * 260, 800); else k.see('e4' + i, 0);
        if (n === 2 && mv) k.along('f4' + i, M.path([b, [b[0], b[1] + 12, 50], w]), mv, L(2, '@empties', 0) + i * 200, 700); else k.see('f4' + i, 0);
        if (n === 2 && mv) k.along('h4' + i, M.path([b, [b[0], b[1] + 12, 50], w]), mv, L(2, '@again', 0) + i * 200, 700);
        else if (n === 3 && mv) k.along('h4' + i, M.path([w, [C[i], W[i][1], 6], [C[i], 48, 6], [i === 0 ? -20 : i === 1 ? 20 : 50, 50, 6], [i === 0 ? -20 : i === 1 ? 20 : 50, 66, 14]]), mv, L(3, '@go', 0) + i * 220, 1500); else k.see('h4' + i, 0); });
      if (n === 4 && mv) { var u = L(4, '@stamp', 0); k.fly('st4', mv, [[0, [0, -60], 0], [u, [0, -60], 0, E], [u + 160, [0, -52], 1, E], [u + 480, [0, 0], 1]]); } else k.fly('st4', false, [[0, [0, 0], 1]]); }) };
  };

  S[5] = function () {
    var s = town(1), b1 = up(M.at(M.B(1)[0], M.B(1)[1]), 72), w0 = up(M.at(M.WP(0)[0], M.WP(0)[1]), 102), c0 = M.at(20, 82, 56), p2 = street(2), kk = function (a, x, y, w, to, icon) { return k.label(x, y, w, to, icon ? { icon: icon } : 0); };
    [0, 1, 2].forEach(function (i) { var p = street(i); s += part(k.label(p[0] - 30, p[1] + 34, 'Street ' + (i + 1)), KP({ on: 0, off: '1@computer', now: [] })) + part(k.label(p[0] - 30, p[1] + 34, 'Computer ' + (i + 1)), KP({ on: 1, off: 5, now: ['1@computer', '1@more'], wait: L(1, '@computer', 0) + i * 160 })); });
    s += part(k.label(w0[0], w0[1] - 26, 'Post worker', [w0[0], w0[1]]), KP({ on: 0, off: '3@fluent', now: [] })) + part(k.label(w0[0], w0[1] - 26, 'Fluent Bit', [w0[0], w0[1]], { icon: 'fluent-bit' }), KP({ on: 3, off: 5, now: ['3@fluent'], wait: '@fluent' }));
    s += part(k.label(c0[0] + 150, c0[1] - 8, 'Sorting centre', [c0[0] + 40, c0[1] + 8]), KP({ on: 0, off: '4@elasticsearch', now: [] })) + part(k.label(c0[0] + 150, c0[1] - 8, 'Elasticsearch', [c0[0] + 40, c0[1] + 8], { icon: 'elasticsearch' }), KP({ on: 4, off: 5, now: ['4@elasticsearch'], wait: '@elasticsearch' }));
    var fx = 1010, fy = 606; s += part(k.label(fx, fy, 'A folder', null, { left: fx }), KP({ on: 2, off: 5, now: ['2@folder'], wait: '@folder' })) + M.lead([fx + 14, fy - 16], [M.at(M.B(2)[0], M.B(2)[1])[0] + 18, M.at(M.B(2)[0], M.B(2)[1])[1] - 30], { on: 2, off: 5, wait: '@folder' });
    s += D.sheet(96, 104, 320, 84, { on: 2, off: 5, now: ['2@letters'], wait: '@letters' }, '<g transform="translate(140 146)">' + M.env(1.1) + '</g>' + k.known('log', 214, 146, 46) + tx(250, 154, 'A log line', 25, INK, 650) + '<g class="own"><path d="M172,146 h10" stroke="#46536E" stroke-width="3.500" stroke-linecap="round"/></g>');
    // what is different: some visits a day, and a reader that never stops and has a bookmark
    var X = 96, X2 = 660, W = 524;
    s += D.sheet(X, 112, W, 516, { on: 5, now: ['5@post'], wait: 0 }, k.draw('Figure', X + 96, 300, 1.7, { who: 'cu15', nr: 1 }) + tx(X + 200, 176, 'Post worker', 28, INK, 700) + tx(X + 200, 214, 'Comes some times each day', 23, MUT));
    [['08:00', 330], ['12:00', 420], ['17:00', 510]].forEach(function (q, i) { s += D.box(X + 28, q[1], 128, 60, q[0], '', { on: 5, now: [], wait: L(5, '@comes', 0) + i * 240 }, { z: 27 }) + part('<g transform="translate(' + (X + 210) + ' ' + (q[1] + 30) + ')">' + M.env(1.2) + '</g>' + tx(X + 252, q[1] + 39, 'empties the box', 24, INK, 600), KP({ on: 5, now: [], wait: L(5, '@comes', 0) + 120 + i * 240 })); });
    s += D.pill(X + 380, 292, 'Wrong here', 'bad', { on: 5, now: ['5@wrong'], wait: '@wrong' });
    s += D.sheet(X2, 112, W, 516, { on: 5, now: ['6@fluent'], wait: 0 }, k.known('fluent-bit', X2 + 66, 182, 76) + tx(X2 + 124, 176, 'Fluent Bit', 28, INK, 700)) + D.t(X2 + 124, 214, 'Reads all the time', 23, MUT, { on: 6, wait: '@reads' }, 0, 560) + k.logPaper('p5', X2 + 28, 262, 300, 340, { on: 5, now: [], wait: 0 }, { gap: 28, turns: 3 });
    s += part('<g class="own"><rect x="' + (X2 + 22) + '" y="482" width="312" height="32" rx="7" fill="#2F6FD8" fill-opacity=".18" stroke="#2F6FD8" stroke-width="2.600"/><path d="M' + (X2 + 334) + ',484 h26 v28 h-26 z" fill="#2F6FD8"/></g>' + tx(X2 + 372, 494, 'Bookmark:', 23, INK, 650) + tx(X2 + 372, 524, 'last line', 23, INK, 650), KP({ on: 6, now: ['6@remembers'], wait: '@remembers' })) + D.pill(X2 + 428, 292, 'All the time', 'good', { on: 6, now: ['6@time'], wait: '@time' });
    return { s: s, dy: 0, go: D.each(6, function (n, mv) { if (n === 6 && mv) k.logRun('p5', mv, [[L(6, '@reads', 0), 0], [L(6, '@reads', 0) + 4200, 2]]); else k.logRun('p5', false); }) };
  };
})();
