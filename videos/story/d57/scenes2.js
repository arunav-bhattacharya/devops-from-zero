/* Steps 5 and 6, the comparison: a parcel with one number goes through three depots, each one scans it two times, and one page shows all scans. Then the names of the real things come on the parts. */
(function () {
  var k = KIT, S = k.S, LG = k.logs, TR = k.tr, D = TR.dep, t = k.work, part = k.part, text = k.text, L = k.when, KP = t.KP, B = t.B, each = k.each, INK = '#1F2A44', MUT = '#52627F', OK = '#1F5B3E', BAD = '#8E3A26', E = 'cubic-bezier(.45,0,.2,1)';
  var NR = '5512 807', TM = [['08:00', '08:10'], ['09:00', '17:00'], ['17:30', '17:40']], PY = 462, PH = 180;
  // the page with the scans: one column under each depot. o(i, j) = the options of a scan
  var page = function (o, rows, nm) {
    var s = TR.sheet(96, PY, 1088, PH, o, k.known('phone', 130, PY + 32, 40) + LG.tx(162, PY + 40, 'Where is my parcel?', 24, INK, 650) + LG.mo(1164, PY + 39, 'number ' + NR, 21, MUT, 'end') + '<path class="rule" d="M96,' + (PY + 62) + ' H1184"/>');
    [0, 1, 2].forEach(function (i) { var x = D.X[i] - 154; [0, 1].forEach(function (j) { var y = PY + 92 + j * 42; s += part('<rect class="hl" x="' + x + '" y="' + (y - 18) + '" width="308" height="38" rx="8"/><g class="own"><circle cx="' + (x + 20) + '" cy="' + (y + 1) + '" r="7" fill="' + (j ? '#3F8F5F' : '#2F6FD8') + '"/></g>' + LG.tx(x + 38, y + 8, 'Depot ' + (i + 1) + ', ' + (j ? 'out' : 'in'), 22, INK, 600) + LG.tx(x + 292, y + 8, TM[i][j], 23, INK, 700, 'end'), KP(rows(i, j))); }); });
    return s;
  };
  var gates = function (back, o, lit) { var s = ''; [0, 1, 2].forEach(function (i) { [0, 1].forEach(function (j) { s += D.gate(i, j, back, o); var q = lit && lit(i, j); if (q) s += D.gate(i, j, back, q, 1); }); }); return s; };
  var P0 = function (i, u) { return D.at(i, u, -3, 15); }, SHELF = D.at(1, 7, 33, 27), IN = -54, OUT = 54;

  S[5] = function () {
    var s = '', on = { on: 2, wait: 0 };
    // the parcel, large, with its label
    s += part(k.halo(640, 400, 190, 90) + k.draw('ParcelBox', 640, 420, 6.4, {}), KP({ on: 1, off: 2, now: ['1@parcel'], wait: '@parcel' })) + t.tag('Number ' + NR, 640, 556, { on: 1, off: 2, now: ['1@number'], wait: '@label' });
    s += [0, 1, 2].map(function (i) { return D.base(i, { on: 2, now: i === 1 ? ['5@shelf'] : ['2@depots'], wait: 60 + i * 160 }); }).join('');
    // lit gates: sentence 3 for depot 1, sentence 4 for the others
    var T4 = L(4, '@all', 0), LIT = [[L(3, '@comes', 0), L(3, '@goes', 0)], [T4 + 300, T4 + 2100], [T4 + 2700, T4 + 3200]], lit = function (i, j) { return { on: i ? 4 : 3, wait: LIT[i][j] }; };
    s += gates(1, on, lit) + D.parcel('p5', { on: 2, wait: '@way' }) + gates(0, on, lit);
    [0, 1, 2].forEach(function (i) { s += part(k.label(D.X[i], 414, 'Depot ' + (i + 1)), KP({ on: 2, now: [], wait: 60 + i * 160 })); });
    s += part(k.label(130, 122, 'In: 1st scan', [P0(0, IN)[0], P0(0, IN)[1] - 58], { left: 96 }), KP({ on: 3, off: 4, now: ['3@comes'], wait: '@comes' })) + part(k.label(400, 150, 'Out: 2nd scan', [P0(0, OUT)[0], P0(0, OUT)[1] - 58]), KP({ on: 3, off: 4, now: ['3@goes'], wait: '@goes' }));
    s += TR.clock('k5', 812, 146, 42, 9, { on: 4, now: ['5@hours'], wait: L(4, '@all', 0) }, 1 / 12, '#1F3A78', 9);
    s += page({ on: 4, now: ['4@page'], wait: 0 }, function (i, j) { return { on: 4, now: i === 1 ? ['5@waited'] : [], wait: i ? LIT[i][j] + 160 : 200 + j * 120 }; }) + k.pill(612, 118, '8 hours on a shelf', 'bad', { on: 5, now: [], wait: '@eight' });
    return { s: '<g id="g5">' + s + '</g>', dy: 0, go: each(5, function (n, mv) {
      k.lift('g5', mv, n, 4, n < 2 ? [0, 0] : [0, 104]);
      var st = [P0(0, IN)[0] - 70, P0(0, IN)[1] - 30], a = L(3, '@comes', 0), b = L(3, '@goes', 0), T = T4, z = P0(2, OUT);
      if (n < 2) k.fly('p5', false, [[0, st, 1]]); else if (n === 2) k.fly('p5', false, [[0, st, 1]]);
      else if (n === 3) k.fly('p5', mv, mv ? [[0, st, 1], [Math.max(0, a - 300), st, 1, E], [a + 200, P0(0, IN), 1], [Math.max(a + 300, b - 500), P0(0, IN), 1, E], [b + 200, P0(0, OUT), 1]] : [[0, P0(0, OUT), 1]]);
      else if (n === 4) k.fly('p5', mv, mv ? [[0, P0(0, OUT), 1, E], [T + 300, P0(1, IN), 1], [T + 400, P0(1, IN), 1, E], [T + 760, SHELF, 1], [T + 1700, SHELF, 1, E], [T + 2100, P0(1, OUT), 1, E], [T + 2700, P0(2, IN), 1, E], [T + 3200, z, 1]] : [[0, z, 1]]); else k.fly('p5', false, [[0, z, 1]]);
      k.rollTo('k5', 9, mv && n === 4, n < 4 || (n === 4 && mv) ? 0 : 8, n === 4 && mv ? [1, 2, 3, 4, 5, 6, 7, 8].map(function (h) { return [T + 740 + h * 125, h]; }) : []); }) };
  };

  S[6] = function () {
    var s = '', on = { on: 0 }, ST = P0(1, 0);
    s += [0, 1, 2].map(function (i) { return D.base(i, { on: 0, now: ['1@depot'] }); }).join('') + gates(1, on) + D.parcel('q6', { on: 6, wait: '@two' }) + D.parcel('p6', { on: 0 }) + gates(0, on);
    [0, 1, 2].forEach(function (i) { s += part(k.label(D.X[i], 414, 'Depot ' + (i + 1)), KP({ on: 0, off: '1@service', now: [] })) + part(k.label(D.X[i], 414, 'A service'), KP({ on: 1, now: ['1@service'], wait: '@service' })); });
    s += part(k.label(140, 114, 'Request of Ivo', null, { left: 96 }), KP({ on: 1, off: 3, now: ['1@request'], wait: '@request' })) + part(k.label(372, 114, 'Trace ID', null, { left: 296 }), KP({ on: 2, off: 3, now: ['2@trace'], wait: '@trace' }));
    // one stay: from the gate in to the gate out
    var g0 = P0(1, IN), g1 = P0(1, OUT), y = 136;
    s += part('<g class="own"><path d="M' + g0[0] + ',' + (g0[1] - 66) + ' V' + y + ' H' + g1[0] + ' V' + (g1[1] - 66) + '" fill="none" stroke="#2F6FD8" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/><circle cx="' + g0[0] + '" cy="' + (g0[1] - 66) + '" r="6" fill="#2F6FD8"/><circle cx="' + g1[0] + '" cy="' + (g1[1] - 66) + '" r="6" fill="#2F6FD8"/></g>' , KP({ on: 3, off: 6, now: [], wait: '@stay' })) + part(k.label((g0[0] + g1[0]) / 2, 110, 'Span: one stay'), KP({ on: 3, off: 6, now: ['3@span'], wait: '@span' }));
    s += '<g>' + page({ on: 0, off: 6, now: ['4@page'] }, function (i, j) { return { on: 0, off: 6, now: i === 1 ? ['3@scans'] : [] }; }) + '</g>' + t.tag('Jaeger', 640, PY + 32, { on: 4, off: 6, now: ['4@jaeger'], wait: '@jaeger' });
    s += k.pill(274, 114, 'Only one place at a time', 'bad', { on: 5, off: 6, now: ['5@wrong'], wait: '@wrong' });
    s += t.tag('Two services at one time', 823, 112, { on: 6, now: ['6@two'], wait: '@two' });
    s += TR.sheet(96, PY, 1088, PH, { on: 6, now: [], wait: 0 }, LG.tx(120, PY + 42, 'Spans of one request', 24, INK, 650)) + TR.bar('b6a', 120, PY + 64, 1040, 42, TR.SV.ticket[0], { on: 6, now: ['6@inside'], wait: '@span' }, { 'in': 'the full order', z: 23, left: 1 }) + TR.bar('b6b', 420, PY + 120, 560, 42, TR.SV.payment[0], { on: 6, now: ['6@inside'], wait: '@inside' }, { 'in': 'the payment, inside it', z: 23, left: 1 });
    return { s: s, dy: 0, go: each(6, function (n, mv) {
      var A = P0(0, IN), H = L(2, '@each', 0), a = L(6, '@two', 0) + 200, Z = P0(1, 0), W = P0(2, 0), M = P0(0, OUT);
      if (n < 2) k.fly('p6', false, [[0, A, 1]]); else if (n === 2) k.fly('p6', mv, mv ? [[0, A, 1], [H - 900, A, 1, E], [H - 300, M, 1, E], [H + 400, Z, 1]] : [[0, Z, 1]]); else k.fly('p6', false, [[0, Z, 1]]);
      if (n === 6 && mv) k.fly('q6', mv, [[0, Z, 1], [a, Z, 1, E], [a + 700, W, 1]]); else k.fly('q6', false, [[0, n < 6 ? Z : W, 1]]);
      TR.grow('b6a', 1040, mv && n === 6, L(6, '@span', 0) + 60, 500); TR.grow('b6b', 560, mv && n === 6, L(6, '@inside', 0) + 60, 400); }) };
  };
})();
