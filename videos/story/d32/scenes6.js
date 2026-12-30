/* Steps 22 to 24: when you need which one, dos and don'ts, the park again with the row of seats of the opening. */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, text = k.text, L = k.when, KP = t.KP, B = t.B, NAVY = k.NAVY, C = k.COL, D = k.tokd, H = k.h32, o = H.o, each = H.each, mono = H.mono, N = ['shop["berlin"]', 'shop["oslo"]', 'shop["rome"]'];

  S[22] = function () {
    var s = '', Y = [104, 288, 472], HH = 168, Q = [['Two servers,', 'always the same two?', '@servers', 2], ['Copies that are', 'all the same?', '@copies', 3], ['A name', 'for each copy?', '@copy', 5]];
    var A = [['Two blocks', 'no copies', '2@write'], ['count', 'no copy has a name', '3@count'], ['for_each', 'each copy has a key', '5@each']];
    Q.forEach(function (q, i) { var y = Y[i], a = A[i], cd = i > 0;
      s += H.box(96, y, 356, HH, text(166, y + 78, q[0], { s: 'font-size:26px;font-weight:650' }) + text(166, y + 112, q[1], { s: 'font-size:26px;font-weight:650' }), { on: 1, wait: L(1, '@three', 0) + i * 200, now: [q[3] + q[2]] }) + k.num(134, y + 69, i + 1, { on: 1, wait: L(1, '@three', 0) + i * 200, now: [] });
      s += t.ar('M460,' + (y + 84) + ' H510', [524, y + 84], o(+a[2][0], a[2].slice(1)), NAVY, { w: 4 }) + H.box(538, y, 646, HH, (cd ? mono(562, y + 72, a[0], 32, { b: 700 }) : text(562, y + 72, a[0], { s: 'font-size:30px;font-weight:700' })) + text(562, y + 110, a[1], { c: 'k' }), o(+a[2][0], a[2].slice(1), [a[2]])); });
    var small = function (x, y, w, h, name, op, f) { return part(k.crate(x, y, w, h, name, Object.assign({ fs: 22 }, f)), KP(op)); };
    s += small(800, Y[0] + 36, 174, 96, 'Berlin', o(2, '@two#2')) + small(992, Y[0] + 36, 174, 96, 'Oslo', o(2, '@blocks'));
    [0, 1, 2, 3, 4].forEach(function (i) { s += small(800 + i * 74, Y[1] + 16, 66, 60, '', o(3, L(3, '@five', 0) + i * 90)); }); s += t.txt(983, Y[1] + 108, 'count = 5', o(3, '@count'), { a: 'middle' }).replace('<text', '<text class="mono"');
    // the switch
    var sw = function (x, on) { return '<g class="own"><rect x="' + x + '" y="' + (Y[1] + 124) + '" width="52" height="30" rx="15" fill="' + (on ? '#3F8F5F' : '#AEB8CB') + '"/><circle cx="' + (x + (on ? 37 : 15)) + '" cy="' + (Y[1] + 139) + '" r="11" fill="#fff"/></g>'; };
    s += part(sw(800, 1) + text(862, Y[1] + 147, '1 = on', B), KP(o(4, '@one'))) + part(sw(990, 0) + text(1052, Y[1] + 147, '0 = off', B), KP(o(4, '@zero')));
    H.KEY.forEach(function (q, i) { s += H.item(836, Y[2] + 12 + i * 50, '["' + q + '"]', o(5, L(5, '@name', 0) + i * 160, ['5@city']), { w: 220, h: 42, c: 'ok' }); }); s += t.ok(1120, Y[2] + 84, o(5, '@use'));
    return { s: s, dy: 0 };
  };

  S[23] = function () {
    var s = k.dos([
      ['Read the number of “destroy”', 'One word can replace many servers', 2, '@read', '@word#2'],
      ['Keep data outside of the server', 'A new server is empty', 3, '@keep', '@new'],
      ['Write a moved block', 'Without it, the server is built again', 4, '@write', '@without']], [
      ['count for a list of names', 'All names after the gap move up', 5, '@count', '@names#2'],
      ['An automatic yes for “destroy”', 'Then nobody reads the plan', 6, '@pipeline', '@nobody'],
      ['A new key for a nicer name', 'A new key is a new server', 7, '@change', '@new']], { H: 148 });
    s += k.duo(652, 120, 532, 'For all copies', 'Three things to do, three to avoid', { on: 1, off: 5, wait: '@rules' }, C.BLUE[1]);
    // the reasons as small pictures, until the right column comes
    s += H.box(652, 236, 532, 390, k.known('terraform', 716, 296, 66) + text(766, 290, 'The last line of the plan', B) + mono(676, 380, 'Plan: 2 to add, 0 to change,', 24) + mono(676, 420, '<tspan fill="#A03E28" font-weight="700">3 to destroy</tspan>', 34) + text(676, 500, 'One word went out of the list', { c: 'k' }), o(2, '@number', ['2@destroy'], 3));
    s += H.box(652, 236, 532, 390, '<g transform="translate(676 290)">' + k.rack(220, 180, '', '') + '</g>' + text(786, 420, 'Empty', { a: 'middle', c: 'k' }) + k.known('database', 1064, 370, 110) + text(1064, 470, 'The orders', { a: 'middle', s: 'font-weight:650' }) + '<path class="own" d="M910,380 H980" stroke="#2F6FD8" stroke-width="4" stroke-linecap="round" stroke-dasharray="2 9"/>' + text(918, 570, 'A new server reads the same data', { a: 'middle', c: 'k' }), o(3, '@data', ['3@database'], 4));
    s += H.box(652, 236, 532, 390, text(676, 282, 'moved', { s: 'font-size:26px;font-weight:700' }) + '<path class="own" d="M918,388 V452 m-11,-11 l11,12 l11,-12" fill="none" stroke="#3F8F5F" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>' + text(918, 570, 'Only the address changes', { a: 'middle', c: 'k' }), o(4, '@moved', [], 5)) + H.addr(0, 312, 'shop[1]', o(4, '@moved', [], 5), '', { x: 918, z: 28, h: 62 }) + H.addr(0, 468, 'shop["oslo"]', o(4, '@address', [], 5), 'ok', { x: 918, z: 28, h: 62 });
    return { s: s, dy: 0 };
  };

  S[24] = function () {
    var s = '', d = k.pen32, PX = 96, PW = 330, OK = '#2F7D55';
    s += t.phone(PX, 92, PW, { on: 0, now: [] }, { h: 392, name: 'Teashop' });
    s += H.box(PX + 20, 196, PW - 40, 72, text(PX + 40, 226, 'Berlin closes', B) + text(PX + 40, 254, 'One line of the map', { c: 'k', s: 'font-size:20px' }), o(1, '@berlin', ['1@line'])) + H.box(PX + 20, 280, PW - 40, 104, text(PX + 40, 312, 'The pipeline stops', { c: 'k', s: 'font-size:22px' }) + text(PX + 40, 344, '0 to add', B) + text(PX + 40, 372, '1 to destroy', { s: 'font-size:24px;font-weight:700;fill:#1D4FA3' }), o(2, '@pipeline', ['2@stops', '2@destroy']));
    var btn = function (a, c, op) { return part('<rect class="own" x="' + (PX + 40) + '" y="400" width="' + (PW - 80) + '" height="54" rx="27" fill="' + c + '"/><text x="' + (PX + PW / 2) + '" y="435" text-anchor="middle" style="font-size:24px;font-weight:650;fill:#fff">' + a + '</text>', KP(op)); };
    s += btn('Approve', '#2E5FB4', o(2, '@reads', [], '2@yes')) + btn('Approved', '#3F8F5F', o(2, '@yes'));
    s += t.who('Kate', 508, 184, 1.05, { on: 0, now: ['2@kate'] }, {}, 0) + t.txt(580, 138, 'Kate, on call', { on: 0, now: [] }, { s: 'font-size:26px;font-weight:650' }) + t.txt(580, 172, 'In the park', { on: 0, off: '2@reads', now: [] }, { c: 'k' }) + t.txt(580, 172, 'She reads the plan, then says yes', o(2, '@reads', ['2@says']), { s: 'font-weight:650;fill:#2B6B49' });
    // the row of seats of the opening, with names
    var Z = .82, X = function (i) { return 616 + i * 200; }, y = 214, row = function (i) { var g = i > 0; return '<g transform="translate(' + X(i) + ' ' + y + ') scale(' + Z + ')"><g class="own">' + k.seat32(d, 0, 0, 1) + k.sit32(d, 0, 0, 'ok') + d.box(16, 148, 100, 44, 8, OK, 0) + k.bag32(d, 0, 236, 'ok') + '</g><text x="66" y="121" text-anchor="middle" style="font-size:25px;font-weight:700;fill:#1F5B3E">' + H.CITY[i] + '</text><text x="66" y="178" text-anchor="middle" style="font-size:26px;font-weight:700;fill:#fff">' + H.CITY[i] + '</text><text x="66" y="282" text-anchor="middle" style="font-size:25px;font-weight:600;fill:#1F5B3E">orders</text></g>'; };
    s += H.ghost(X(0) - 4, y, 116, 246, 'closed', o(3, '@goes'));
    [0, 1, 2].forEach(function (i) { s += part('<g id="s24' + i + '"><rect class="hl" x="' + (X(i) - 10) + '" y="' + (y - 10) + '" width="128" height="268" rx="18"/>' + row(i) + '</g>', KP({ on: 0, now: i ? ['3@' + H.KEY[i], '3@open'] : ['1@berlin'] })); if (i) s += t.ok(X(i) + 104, y + 6, o(3, '@' + H.KEY[i])); });
    // the two kinds of copies, then the task
    var P = [96, 652];
    [['count', 'A place in the list', ['[0]', '[1]', '[2]'], '@place', '@count'], ['for_each', 'A name', ['["berlin"]', '["oslo"]', '["rome"]'], '@name', '@list']].forEach(function (q, j) { s += H.box(P[j], 498, 532, 142, mono(P[j] + 24, 540, q[0], 26, { b: 700 }) + text(P[j] + (j ? 484 : 508), 540, q[1], { a: 'end', s: 'font-weight:650' }), o(4, q[4], ['4' + q[3]].concat(j ? ['5@names'] : []), 6)); q[2].forEach(function (a, i) { s += H.item(P[j] + 24 + i * 164, 564, a, o(4, L(4, q[3], 0) + i * 100, j ? ['5@name'] : [], 6), { w: 156, h: 54, z: 22, c: j ? 'ok' : '' }); }); });
    s += part('<rect class="own" x="96" y="498" width="1088" height="142" rx="12" fill="#EDF1F8" stroke="#8DA3C4" stroke-width="1.4"/>' + text(122, 544, 'Your turn', B), KP(o(6, 0))) + k.num(286, 536, 1, o(6, '@search')) + t.txt(314, 544, 'Search for', o(6, '@search', []), B) + part(mono(444, 544, 'count = length(', 24, { b: 700 }), KP(o(6, '@count', ['6@count']))) + t.txt(690, 544, 'Is it a list of names?', o(6, '@list'), { c: 'k' });
    s += k.num(286, 600, 2, o(7, '@change')) + t.txt(314, 608, 'Change it to', o(7, '@change'), B) + part(mono(470, 608, 'for_each', 24, { b: 700 }), KP(o(7, '@it', ['7@it']))) + t.txt(620, 608, 'before the next name goes out', o(7, '@before'), { c: 'k' });
    return { s: s, dy: 0, go: each(7, function (n, mv) { if (n === 3 && mv) { var u = L(3, '@goes', 0); k.fly('s240', mv, [[0, [0, 0], 1], [u, [0, 0], 1, 'ease-in'], [u + 480, [0, 50], 0]]); } else k.see('s240', n < 3); }) };
  };
})();
