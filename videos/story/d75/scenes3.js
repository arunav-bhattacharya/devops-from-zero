/* Steps 8 and 9: a street with two signs, and what it means. Soft 3D, the only comparison of the film. */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, text = k.text, draw = k.draw, L = k.when, KP = t.KP, NAVY = k.NAVY, V = k.V75, db = k.db, o = V.o, Q = PRO.Q, F = 2.3, CX = 508, CY = 418;
  var at = function (u, v, z) { var q = Q(0, 0, u, v, z || 0); return [CX + F * q[0], CY + F * q[1]]; }, put = function (name, u, v, look, op, z) { var p = at(u, v); return V.p('<path class="halo" d=""/>' + draw(name, p[0], p[1], F * (z || 1), look || {}), op); };
  var OLD = { text: 'Mill Street', side: -1 }, NEW = { text: 'River Street', side: 1, c: '#2F7D85' }, PU = -50, PV = -4, RED = '#8E3A26';
  // a letter, flat, with its address. 0, 0 = its middle
  var letter = function (s, c) { return '<g class="own"><rect x="-84" y="-31" width="168" height="62" rx="7" fill="#fff" stroke="#8DA3C4" stroke-width="1.800" filter="url(#lift)"/><rect x="54" y="-23" width="20" height="22" rx="2.500" fill="' + c + '"/></g><text class="own" x="-70" y="16" style="font-size:21px;font-weight:650;fill:#1F2A44">' + s + '</text>'; };
  var ground = function (op) { return put('Street75', 0, 0, {}, op) + put('HomeHouse', 84, 32, { tone: 'teal' }, op, 1.02) + put('LetterBox75', 36, 0, {}, op) + put('Pole75', PU, PV, {}, op); };
  var LX = 836, LY = 96, rows = ['Mill Street 5', 'Mill Street 7', 'Mill Street 9'], nw = ['River Street 5', 'River Street 7', 'River Street 9'];
  var list = function (op, chg) { var s = V.sheet(LX, LY, 348, 196, k.known('document', LX + 34, LY + 34, 40) + text(LX + 64, LY + 42, 'List of the post office', V.fz(22)), op); rows.forEach(function (r, i) { var y = LY + 86 + i * 40; s += V.tx(LX + 24, y, r, Object.assign({}, op, chg ? { off: '4@' + chg[i] } : { off: op.on - 1 || undefined }), 23, 0, 550); }); return s; };
  var clerk = function (op) { return V.p(draw('Figure', 1010, 556, 2.1, { who: 'cu23' }) + draw('Desk75', 1040, 590, 2.1), op); };

  S[8] = function () {
    var s = ground(o(0)), D = at(36, 0), h = [D[0], D[1] - 34 * F], W0 = at(-120, -8), W1 = at(19, -14), man = { pose: 'stand' };
    s += put('Board75', PU, PV, OLD, o(0, 0, '5@away')) + put('Board75', PU, PV, NEW, o(2, '@new', 0));
    s += V.g('w8', draw('Builder', 0, 0, F * .95, {}) , o(1, '@city')) + V.g('n8', draw('Board75', 0, 0, F * .8, NEW), o(2, 0, '2@new'));
    s += V.g('c8', draw('Courier', 0, 0, F * .95, {}), o(3, 0)) + V.g('l8', letter('Mill Street 5', '#2C4273'), o(3, 0, 4)) + V.g('m8', letter('River Street 5', '#2F7D85'), o(3, 0, 4));
    s += t.tag('City worker', at(-92, -34)[0], at(-92, -34)[1] + 40, o(1, '@city', 3)) + V.pill(D[0] + 16, D[1] + 104, 'Both letters arrive', 'ok', o(3, '@too', 5), 25);
    // the lists of the post office
    s += V.sheet(LX, LY, 348, 196, k.known('document', LX + 34, LY + 34, 40) + text(LX + 64, LY + 42, 'List of the post office', V.fz(22)), o(4, 0, 0, ['4@office']));
    rows.forEach(function (r, i) { var y = LY + 88 + i * 40, w = ['4@lists', '4@line', '4@line#2'][i]; s += V.tx(LX + 24, y, r, o(4, 0, w), 24, 0, 550) + V.tx(LX + 24, y, nw[i], o(4, w.substr(1), 0), 24, '#17626A', 700); });
    s += V.p(draw('Figure', 1010, 534, 2.1, { who: 'cu23' }) + draw('Desk75', 1046, 562, 2.1), o(4, 0)) + t.tag('Clerk, post office', 1046, 633, o(4, 0));
    s += V.pill(630, 126, 'For one year: both signs', 0, o(2, '@year', 5), 25) + V.pill(630, 126, 'Only the new sign', 0, o(5, '@away'), 25);
    var P0 = at(PU, PV), w = at(-92, -34);
    return { s: s, dy: 0, go: V.life(5, { w8: [[w[0], w[1]], [3, 0, { o: 0 }, 300], [5, '@city', { o: 1 }, 300]], n8: [[w[0] + 30, w[1] + 20], [2, '@puts', { x: P0[0], y: P0[1], s: 1.25 }, 800, -200]],
      c8: [[W0[0], W0[1], 0], [3, 0, { o: 1 }, 200], [3, '@letter', { x: W1[0], y: W1[1] }, 1500], [4, 0, { o: 0 }, 300]], l8: [[W0[0] + 110, W0[1] - 70, 0], [3, 0, { o: 1 }, 200], [3, '@letter', { x: W1[0] + 60, y: W1[1] - 80 }, 1500], [3, '@arrives', { x: h[0], y: h[1], s: .12, o: 0 }, 700]],
      m8: [[W1[0] + 60, W1[1] - 80, 0], [3, '@new', { o: 1 }, 260], [3, '@arrives#2', { x: h[0], y: h[1], s: .12, o: 0 }, 700]] }) };
  };

  S[9] = function () {
    var s = ground(o(0)), P0 = at(PU, PV), a = at(PU - 32, PV - 2, 64), b = at(PU + 34, PV - 2, 64), CW = at(6, -38);
    s += put('Board75', PU, PV, OLD, o(0)) + put('Board75', PU, PV, NEW, o(0));
    var nm = function (x, y, n, kind, q) { return V.p(db.box(x - 78, y - 24, 156, 48, 11, db.C[kind]) + db.mono(x, y + 9, n, 26, db.C[kind][2], 'middle', 700), q); };
    s += V.p('<path class="own" d="M' + (a[0] - 34) + ',' + (a[1] + 4) + ' V' + (a[1] + 44) + ' M' + (b[0] + 6) + ',' + (b[1] - 46) + ' V' + (b[1] - 74) + '" stroke="#24345F" stroke-width="2.600" stroke-linecap="round"/>', o(1, '@code')) + nm(a[0] - 34, a[1] + 66, 'code', 0, o(1, '@code')) + nm(b[0] + 46, b[1] - 98, 'key_code', 'new', o(1, '@side'));
    s += V.sheet(LX, LY, 348, 196, k.known('document', LX + 34, LY + 34, 40) + text(LX + 64, LY + 42, 'List of the post office', V.fz(22)), o(0, 0, 5, ['2@lists'])) + nw.map(function (r, i) { var d = L(2, '@copy', 0) + 200 + i * 300; return V.tx(LX + 24, LY + 88 + i * 40, rows[i], o(0, 0, '2@copy' + (i ? '+' + i * 300 : '')), 24, 0, 550) + V.tx(LX + 24, LY + 88 + i * 40, r, o(2, d, 5), 24, '#17626A', 700); }).join('');
    s += V.p(draw('Figure', 1010, 534, 2.1, { who: 'cu23' }) + draw('Desk75', 1046, 562, 2.1), o(0)) + V.pill(1010, 318, 'The old values', 'look', o(2, '@values', 5), 25) + V.pill(1046, 632, 'Copies them', 'look', o(2, '@copy', 5), 25);
    s += V.p(draw('Figure', CW[0], CW[1], F * .95, { who: 'cu19' }) + '<g transform="translate(' + (CW[0] + 112) + ' ' + (CW[1] - 92) + ')">' + letter('Mill Street 5', '#2C4273') + '</g>', o(3, 0, 5)) + V.pill(CW[0] + 30, CW[1] + 44, 'The old version of the app', 'look', o(3, '@version', 5), 25);
    s += V.pill(a[0] - 34, a[1] + 121, 'Goes last', 'look', o(4, '@last', 5), 25);
    // where the picture is wrong: a column holds values
    [[LX + 4, 'code', '9052', 0], [LX + 184, 'key_code', '7230', 'new']].forEach(function (q, i) { s += V.p('<rect class="own" x="' + q[0] + '" y="160" width="160" height="120" rx="14" fill="#fff" stroke="' + db.C[q[3]][1] + '" stroke-width="2.200"/><path class="own" d="M' + q[0] + ',204 v-30 a14,14 0 0 1 14,-14 h132 a14,14 0 0 1 14,14 v30 z" fill="' + db.C[q[3]][0] + '"/>' + db.mono(q[0] + 80, 190, q[1], 24, db.C[q[3]][2], 'middle', 700), o(5, '@column')) + V.p(db.mono(q[0] + 80, 256, q[2], 36, i ? RED : RED, 'middle', 700), o(6, i ? '@different+250' : '@different')); });
    s += V.cx(LX + 174, 134, 'A column holds values', o(5, '@values'), 25) + V.cx(LX + 174, 320, 'Two values for booking 4', o(6, '@one'), 25, RED);
    return { s: s, dy: 0 };
  };
})();
