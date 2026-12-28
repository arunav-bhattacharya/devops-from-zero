/* Steps 5 to 8: the comparison (a house with a broken pipe, and one dark lamp), what an incident is, and the seven alarms that stayed after the repair. */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, text = k.text, L = k.when, KP = t.KP, W = k.watch, A = k.al, D = A.D, H = k.house, N = k.den, BLUE = '#2F6FD8', BAD = '#B4553F', E = 'cubic-bezier(.45,0,.2,1)';
  // a call: a card with a small telephone. from = the flat that calls
  var call = function (x, y, w, a, b, o, kind) { return part(A.hl(x, y, w, 78, 18, kind === 'bad') + '<rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="78" rx="14"/>' + k.known('phone', x + 38, y + 39, 46) + text(x + 74, y + 33, a, { s: 'font-size:23px;font-weight:650' }) + text(x + 74, y + 62, b, { c: 'k', s: 'font-size:22px' }), KP(o)); };
  var mark = function (no, o, c) { var p = H.flat(no); return part('<g class="own"><rect x="' + (p[0] - 23) + '" y="' + (p[1] - 23) + '" width="46" height="44" rx="8" fill="' + (c || '#4F7FCB') + '" fill-opacity=".22" stroke="' + (c || '#2F6FD8') + '" stroke-width="3.4"/></g>', KP(Object.assign({ now: [] }, o))); };
  var sheet = function (x, y, w, h, head, o) { return part(A.hl(x, y, w, h, 16) + '<rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="10"/>' + text(x + 22, y + 38, head, t.B) + '<path class="rule" d="M' + (x + 22) + ',' + (y + 54) + ' H' + (x + w - 22) + '"/>', KP(o)); };
  var name = function (x, y, s, o) { return part(k.label(x, y, s), KP(Object.assign({ now: [] }, o))); };

  S[5] = function () {
    var s = '', CX = 912, i;
    s += H.draw({ on: 0, now: ['1@house', '5@flats'] }) + name(292, 626, 'House', { on: 0, off: '1@cellar' });
    s += name(150, 560, 'Cellar', { on: 1, wait: '@cellar' }) + H.crack({ on: 1, wait: '@breaks' });
    s += N.room({ on: 1, now: [], wait: 0 }) + N.desk({ on: 1, off: '2@flat', now: ['2@caretaker'], wait: 0 }) + N.desk({ on: 2, now: ['4@caretaker'], wait: '@flat' }, 1) + name(N.x - 26, 626, 'Caretaker', { on: 1, wait: 0 });
    s += part('<g class="own">' + W.wavesD(N.x + 40, N.y - 24, 15, BAD) + '</g>', KP({ on: 2, off: '2@flat', now: [], wait: '@telephone' }));
    s += call(CX, 104, 272, 'Flat 3', 'No water', { on: 2, now: ['2@three'], wait: '@three' }) + mark(3, { on: 2, off: 4, wait: '@three' }) + call(CX, 196, 272, 'Flat 9', 'No water', { on: 2, now: ['2@nine'], wait: '@nine' }) + mark(9, { on: 2, off: 4, wait: '@nine' });
    for (i = 1; i <= 30; i++) if (i !== 3 && i !== 9) s += mark(i, { on: 3, off: 4, wait: L(3, '@nothing', 0) + i * 18 }, '#3F8F5F');
    s += D(CX, 292, 272, 'No visit', 'No flat is broken', 3, '@visit', 'grey', { off: 4, w2: '@nothing' });
    s += part('<path class="card" d="M560,112 H846 a10,10 0 0 1 10,10 V188 a10,10 0 0 1 -10,10 H742 L728,220 L714,198 H560 a10,10 0 0 1 -10,-10 V122 a10,10 0 0 1 10,-10 Z"/>' + text(703, 148, 'Which pipe goes', { a: 'middle', s: 'font-weight:650' }) + text(703, 180, 'to all of you?', { a: 'middle', s: 'font-weight:650' }), KP({ on: 4, now: ['4@question'], wait: '@question' }));
    s += H.pipes({ on: 4, now: [], wait: '@pipe' }) + H.crack({ on: 4, wait: '@pipe' });
    s += part(A.hl(CX, 292, 272, 94, 18) + '<g class="own"><rect x="' + CX + '" y="292" width="272" height="94" rx="14" fill="#E4EDFB" stroke="#4F7FCB" stroke-width="2"/></g>' + text(CX + 24, 353, '30', { s: 'font-size:46px;font-weight:700' }) + text(CX + 96, 350, 'calls: no water', { s: 'font-size:24px;font-weight:600' }), KP({ on: 5, now: ['5@thirty'], wait: '@flats' }));
    s += sheet(CX, 410, 272, 134, 'To repair', { on: 5, now: ['5@fault'], wait: '@one' }) + part(text(CX + 24, 506, '1 broken pipe', { s: 'font-size:29px;font-weight:700' }), KP({ on: 5, wait: '@one' }));
    return { s: s, dy: 0 };
  };

  S[6] = function () {
    var s = '', CX = 912;
    s += H.draw({ on: 0, now: [] }) + H.crack({ on: 0 }) + N.room({ on: 0, now: [] }) + N.desk({ on: 0, now: ['3@caretaker', '4@caretaker'] }, 1) + name(N.x - 26, 626, 'Caretaker', { on: 0 });
    s += call(CX, 104, 272, '30 flats', 'No water', { on: 0, now: ['1@minutes'] });
    s += call(CX, 196, 272, 'Flat 12', 'The stairs are dark', { on: 1, now: ['1@twelve', '2@lamp'], wait: '@twelve' }) + mark(12, { on: 1, off: 3, wait: '@twelve' }) + H.lamp({ on: 1, wait: '@lamp' });
    s += part('<path class="own" d="M900,143 h-14 v92 h14" fill="none" stroke="' + BLUE + '" stroke-width="3"/>' + text(876, 184, 'The same', { a: 'end', s: 'font-size:22px;font-weight:650' }) + text(876, 212, 'minutes', { a: 'end', s: 'font-size:22px;font-weight:650' }), KP({ on: 2, off: 3, now: [], wait: '@time' }));
    s += D(CX, 292, 272, 'The lamp', 'Another cause', 2, '@nothing', 'grey', { off: 3 });
    s += sheet(CX, 292, 272, 182, 'Broken pipe', { on: 3, now: [], wait: 0 }) + part(text(CX + 24, 386, '30 flats: no water', { s: 'font-size:23px;font-weight:600' }), KP({ on: 3, wait: 0 })) + part(text(CX + 24, 432, 'Lamp on the stairs', { s: 'font-size:23px;font-weight:600' }), KP({ on: 3, wait: '@writes' }));
    s += H.pipes({ on: 4, off: 5, now: [], wait: '@knows' }) + part('<path class="card" d="M560,112 H836 a10,10 0 0 1 10,10 V188 a10,10 0 0 1 -10,10 H742 L728,220 L714,198 H560 a10,10 0 0 1 -10,-10 V122 a10,10 0 0 1 10,-10 Z"/>' + text(698, 148, 'I know all pipes', { a: 'middle', s: 'font-weight:650' }) + text(698, 180, 'of this house', { a: 'middle', s: 'font-weight:650' }), KP({ on: 4, off: 5, now: [], wait: '@knows' }));
    s += k.duoI('python', CX, 496, 272, 'A script', 'Knows one list', { on: 5, now: ['5@script'], wait: 0 }, {}, { on: 5, wait: '@only' });
    return { s: s, dy: 0 };
  };

  S[7] = function () {
    var s = '', X = 96, Y = 176, CX = 560, CW = 624, i, n = 110, G = [], q = '';
    // the list: 120 small lines; most of them go to the card
    var bar = function (x, y, c) { return '<rect x="' + x + '" y="' + y + '" width="62" height="11" rx="4" fill="' + (c || '#A9BCDC') + '"/>'; }, cell = function (i) { return [X + 24 + i % 5 * 72, Y + 14 + Math.floor(i / 5) * 18]; };
    s += part(A.hl(X, 112, 388, 516, 20) + '<rect class="sheet" x="' + X + '" y="112" width="388" height="516" rx="14"/>' + text(X + 24, 152, 'The alarms', t.B), KP({ on: 0, now: ['1@alarms'] }));
    for (i = 0; i < n; i++) { var p = cell(i), stay = i === 57 || i === 88; if (!stay) q += bar(p[0], p[1]); }
    s += part('<g class="own">' + q + '</g>', KP({ on: 0, off: '3@all', now: [] })) + part('<g class="own" opacity=".25">' + q + '</g>', KP({ on: 3, now: [], wait: '@all' })) + part('<g class="own">' + bar(cell(57)[0], cell(57)[1]) + bar(cell(88)[0], cell(88)[1]) + '</g>', KP({ on: 0, now: [] }));
    s += part('<g class="own" id="p7f">' + (function () { var z = ''; for (var i = 0; i < 40; i++) z += bar(X + 24 + i % 5 * 72, 330 + Math.floor(i / 5) * 18); return z; })() + '</g>', KP({ on: 0, now: [] }));
    // the card
    s += part(A.hl(CX, 112, CW, 516, 22) + '<rect class="sheet" x="' + CX + '" y="112" width="' + CW + '" height="516" rx="16"/>', KP({ on: 0, now: ['3@incident'] }));
    s += part(text(CX + CW / 2, 370, 'Which faults are behind them?', { a: 'middle', c: 'k', s: 'font-size:28px;font-weight:600' }), KP({ on: 1, off: '2@cause', wait: '@faults' }));
    s += part(text(CX + 32, 236, 'The cause', { s: 'font-size:25px;font-weight:650' }) + text(CX + 32, 266, 'You must repair it', { c: 'k', s: 'font-size:22px' }), KP({ on: 2, now: [], wait: '@cause' })) + A.nbox(CX + 262, 212, 330, 68, 'dead', { on: 2, off: '4@repair', now: ['2@cause', '3@cause'], wait: '@cause' }, 'network box') + A.nbox(CX + 262, 212, 330, 68, 'new', { on: 4, now: ['4@repair', '5@repair'], wait: L(4, '@repair', 0) + 200 }, 'network box');
    s += part(text(CX + 32, 366, 'Its alarms', { s: 'font-size:25px;font-weight:650' }) + text(CX + 32, 396, 'They only show it', { c: 'k', s: 'font-size:22px' }), KP({ on: 2, now: [], wait: '@alarm' }));
    var set = function (o, c) { var z = ''; for (var i = 0; i < 40; i++) z += bar(CX + 262 + i % 5 * 67, 340 + Math.floor(i / 5) * 18, c); return part('<g class="own">' + z + '</g>', KP(Object.assign({ now: [] }, o))); };
    s += part('<g class="own">' + [0, 1, 2, 3, 4].map(function (i) { return bar(CX + 262 + i * 67, 340); }).join('') + '</g>', KP({ on: 2, off: '3@all', now: [], wait: '@alarm' })) + set({ on: 3, off: '4@alarms', wait: L(3, '@all', 0) + 900 }) + set({ on: 4, wait: '@alarms' }, '#DDE7F3') + part(k.tick(CX + 244, 412), KP({ on: 4, wait: '@away' }));
    s += part('<g class="own"><rect x="' + (CX + 24) + '" y="526" width="' + (CW - 48) + '" height="80" rx="14" fill="#E4EDFB" stroke="#4F7FCB" stroke-width="2"/></g>' + text(CX + CW / 2, 576, 'One cause, with all its alarms', { a: 'middle', s: 'font-size:27px;font-weight:650' }), KP({ on: 3, now: [], wait: '@cause' })) + part(text(CX + 32, 160, 'An incident', { s: 'font-size:34px;font-weight:700;fill:#1F4F9E' }), KP({ on: 3, now: [], wait: '@incident' }));
    // what stays
    [57, 88].forEach(function (i, j) { var p = cell(i); s += part('<g class="own"><rect x="' + (p[0] - 7) + '" y="' + (p[1] - 7) + '" width="76" height="25" rx="8" fill="none" stroke="' + BLUE + '" stroke-width="4"/></g>', KP({ on: 5, now: [], wait: '@stays' })); });
    s += A.pill(X + 194, 586, 'They stay: a different cause', '', { on: 5, wait: '@different' }, 'middle');
    return { s: s, dy: 0, go: A.ev(5, function (n, mv) { var d = [CX + 262 - X - 24, 10]; if (n === 3 && mv) { var a = L(3, '@all', 0); k.fly('p7f', mv, [[0, [0, 0], 0], [a, [0, 0], 0], [a + 60, [0, 0], 1, E], [a + 900, d, 1], [a + 1100, d, 0]]); } else k.see('p7f', 0); }) };
  };

  S[8] = function () {
    var s = '', RX = 96, RW = 270, B = A.boxAt(RX, 96, RW), X = 410, i;
    s += A.rack(RX, 96, RW, 548, { on: 0, now: [] }, { cables: { on: 0 } }) + A.nbox(B[0], B[1], B[2], 36, 'dead', { on: 0, off: '1@new', now: ['1@dead'] }, '') + A.nbox(B[0], B[1], B[2], 36, 'new', { on: 1, now: ['1@new', '2@box'], wait: L(1, '@new', 0) + 200 }, '');
    s += part(k.known('schedule', X + 28, 140, 44) + text(X + 62, 149, '02:20', { s: 'font-size:28px;font-weight:700' }), KP({ on: 1, off: '1@later', wait: '@twenty' })) + part(k.known('schedule', X + 28, 140, 44) + text(X + 62, 149, 'Later in the night', { s: 'font-size:26px;font-weight:650' }), KP({ on: 1, off: 3, wait: L(1, '@later', 0) + 150 }));
    s += part(A.hl(X, 190, 774, 170, 24) + '<rect class="sheet" x="' + X + '" y="190" width="774" height="170" rx="18"/>' + text(X + 270, 268, 'alarms', { s: 'font-size:34px;font-weight:650' }), KP({ on: 1, off: 3, now: ['2@hundred'], wait: 0 })) + k.roll('p8n', X + 236, 304, [300, 240, 180, 120, 60, 20, 7], 92, { on: 1, off: 3, wait: 0 }) + part(text(X + 270, 312, '293 went away with the new box', { c: 'k', s: 'font-size:25px' }), KP({ on: 2, off: 3, wait: '@away' }));
    s += D(X, 390, 774, 'The box was the cause of 293 alarms', 'The repair shows it', 2, '@cause', 'good', { off: 3 });
    for (i = 0; i < 6; i++) s += part(A.hl(X, 104 + i * 48, 420, 42, 13) + '<g class="own"><rect x="' + X + '" y="' + (104 + i * 48) + '" width="420" height="42" rx="10" fill="#EEE9F6" stroke="' + A.C.certificate + '" stroke-width="1.8"/></g>' + text(X + 20, 132 + i * 48, 'mail-' + (i + 1) + ': certificate is too old', { s: 'font-size:22px;font-weight:600' }), KP({ on: 3, now: ['4@six'], wait: 200 + i * 90 }));
    s += part(A.hl(X, 400, 420, 42, 13) + '<g class="own"><rect x="' + X + '" y="400" width="420" height="42" rx="10" fill="#E2EFEF" stroke="' + A.C.bank + '" stroke-width="1.8"/></g>' + text(X + 20, 428, 'payment check: bank does not answer', { s: 'font-size:22px;font-weight:600' }), KP({ on: 3, now: ['6@payment'], wait: 800 }));
    s += A.pill(X + 440, 104, 'Lost in the storm', 'bad', { on: 3, off: 4, wait: '@not' });
    // the certificate: a paper with a seal and an end date
    s += part(A.hl(870, 104, 314, 226, 16) + '<rect class="sheet" x="870" y="104" width="314" height="226" rx="10"/>' + text(894, 146, 'Certificate', { s: 'font-size:27px;font-weight:700' }) + '<path class="rule" d="M894,162 H1160"/>' + text(894, 200, 'Name: mail-1', { s: 'font-size:23px;font-weight:600' }) + '<g class="own"><circle cx="1130" cy="280" r="26" fill="' + A.C.certificate + '"/><circle cx="1130" cy="280" r="18" fill="none" stroke="#fff" stroke-width="2"/></g>', KP({ on: 4, off: '7@three', now: ['5@certificate'], wait: '@certificate' })) + part(text(894, 250, 'End date', { c: 'k', s: 'font-size:22px' }) + text(894, 284, 'It is over', { s: 'font-size:26px;font-weight:700;fill:#8E3A26' }), KP({ on: 5, off: '7@three', now: [], wait: '@end' }));
    s += part(A.hl(870, 360, 314, 82, 16) + '<rect class="sheet" x="870" y="360" width="314" height="82" rx="12"/>' + k.known('bank', 912, 401, 46) + text(948, 394, 'The bank', t.B) + text(948, 424, 'does not answer', { c: 'k', s: 'font-size:22px' }), KP({ on: 6, off: '7@three', now: ['6@bank'], wait: '@bank' }));
    // three things
    [['Network box', '293', A.C.box], ['Certificate', '6', A.C.certificate], ['Bank', '1', A.C.bank]].forEach(function (q, i) { var x = X + i * 262; s += part(A.hl(x, 480, 250, 160, 22) + '<rect class="sheet" x="' + x + '" y="480" width="250" height="160" rx="16"/><g class="own"><rect x="' + (x + 20) + '" y="502" width="26" height="26" rx="7" fill="' + q[2] + '"/></g>' + text(x + 58, 524, q[0], { s: 'font-size:25px;font-weight:650' }) + text(x + 22, 606, q[1], { s: 'font-size:58px;font-weight:700' }) + text(x + 34 + k.tw2(q[1], 58, 700), 604, i === 2 ? 'alarm' : 'alarms', { c: 'k', s: 'font-size:23px' }), KP({ on: 7, now: ['7@things'], wait: L(7, '@three', 0) + i * 260 })); });
    return { s: s, dy: 0, go: A.ev(7, function (n, mv) { if (n < 2) k.rollTo('p8n', 7, false, 0); else if (n > 2 || !mv) k.rollTo('p8n', 7, false, 6); else { var a = L(2, '@alarms', 0); k.rollTo('p8n', 7, mv, 0, [1, 2, 3, 4, 5, 6].map(function (i) { return [a + i * 130, i]; })); } }) };
  };
})();
