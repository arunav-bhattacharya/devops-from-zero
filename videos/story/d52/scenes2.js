/* Steps 5 and 6: the hospital at night (one time in the film), and the pairs. */
(function () {
  var k = KIT, S = k.S, t = k.work, W = k.watch, A = k.AL, H = A.H, p = A.p, part = k.part, text = k.text, label = k.label, L = k.when, KP = t.KP, B = t.B, each = A.each, big = A.big, E = 'cubic-bezier(.45,0,.2,1)', DZ = 1.2;
  var P0 = function (a) { return a[0].toFixed(1) + ',' + a[1].toFixed(1); }, dev = function (i, kind, o, z) { var q = A.devAt(i); return p('<ellipse class="halo" cx="' + q[0] + '" cy="' + (q[1] - 60) + '" rx="50" ry="60"/>' + A.device(q[0], q[1], z || DZ, kind), o); };
  var top = function (i) { var q = A.devAt(i); return [q[0], q[1] - 74 * DZ]; }, PH = H.at(98, 6, 34);

  S[5] = function () {
    var s = '', i, RX = 850, RW = 334, beat = function (i, o) { var q = top(i); return W.waves(q[0], q[1], 40, A.CLAY, o); };
    s += p(A.room(), { on: 0 });
    // from the back to the front. Bed 4 (at the front) has the heart, bed 2 the empty bottle
    [0, 1, 2, 3].forEach(function (i) {
      s += p(A.bed(i), { on: 0 });
      if (i === 3) s += dev(i, '', { on: 0, off: '2@bad', now: ['1@device', '2@heart'] }) + dev(i, 'bad', { on: 2, off: 6, now: ['2@beeps', '3@beep', '4@beep'], wait: '@bad' }) + dev(i, '', { on: 6, off: '6@fault' });
      else if (i === 1) s += dev(i, '', { on: 0, off: '5@empty', now: ['1@device'] }) + dev(i, 'drop', { on: 5, off: 6, now: ['5@empty'], wait: '@empty' }) + dev(i, '', { on: 6, off: '6@fault' });
      else s += dev(i, '', { on: 0, off: '6@fault', now: ['1@device'] });
      s += dev(i, 'bad', { on: 6, now: ['6@beep'], wait: '@fault' });
      if (i === 1) s += p(A.nurse(), { on: 0, now: ['4@nurses', '5@goes'] }) + p(A.desk(), { on: 0, now: ['4@desk', '4@desk#2'] });
    });
    s += beat(3, { on: 2, off: '4@arrives', wait: '@beeps' }) + [0, 1, 2, 3].map(function (i) { return beat(i, { on: 6, wait: '@twenty' }); }).join('') + W.waves(PH[0], PH[1], 30, A.BLUE, { on: 5, off: '5@empty', wait: '@calls' }) + W.waves(PH[0], PH[1], 30, A.BLUE, { on: 6, wait: '@call' });
    s += '<g id="dk5" class="own"><path d="' + (function () { var a = H.at(-128, 100, 62), b = H.at(-128, -100, 62), c = H.at(-128, -100, 0), d = H.at(128, -100, 0), e = H.at(128, 100, 0), g = H.at(128, 100, 62); return 'M' + [a, b, c, d, e, g].map(P0).join(' L') + ' Z'; })() + '" fill="#14203C" fill-opacity=".5"/></g>';
    s += p(label(H.at(74, 34)[0] + 4, H.at(74, 34)[1] - 164, 'Nurse'), { on: 1, now: ['4@nurses'], wait: '@night' });
    // at the right: the device, large; the doctor; the list for the morning
    s += p(A.sheet(RX, 104, RW, 538, 18), { on: 1, off: 4, now: ['2@measures', '3@device'], wait: '@device' }) + p(A.device(RX + RW / 2, 560, 4.6, ''), { on: 1, off: '2@bad', wait: '@device' }) + p(A.device(RX + RW / 2, 560, 4.6, 'bad'), { on: 2, off: 4, wait: '@bad' }) + p(text(RX + RW / 2, 624, 'one device at each bed', { a: 'middle', s: B.s }), { on: 1, off: 2, wait: '@each' }) + p(text(RX + RW / 2, 624, 'Beep!', { a: 'middle', s: A.b(A.RED, 30) }), { on: 2, off: 3, wait: '@beeps' }) + p(text(RX + RW / 2, 624, 'Who must come?', { a: 'middle', s: A.b(A.RED, 28) }), { on: 3, off: 4, wait: '@who' });
    s += A.list(RX, 104, RW, 156, { on: 5, wait: '@goes' }, 'For the morning') + p(text(RX + 24, 194, 'Bed 2: a new bottle', { s: 'font-size:26px;font-weight:650' }), { on: 5, now: ['5@list'], wait: '@list' }) + A.lines(RX + 24, 224, [250], { on: 5, wait: '@goes' });
    s += part('<g id="doc5">' + A.doctor(0, 0, 1.9) + label(0, 38, 'Doctor') + '</g>', { on: 4, now: ['5@doctor', '6@doctor'], wait: '@who' });
    s += A.tok('b5', A.CLAY) + A.tok('c5', A.BLUE) + A.tok('d5', '#C0952F');
    s += A.pill(RX, 300, RW, 92, '20 beeps', 'bad', { on: 6, wait: '@twenty' }, { z: 40 }) + A.ar('M' + (RX + RW / 2) + ',404 V446', RX + RW / 2, 462, 90, A.LINE, { on: 6, wait: '@call' }) + A.pill(RX, 474, RW, 92, '1 call', 'ok', { on: 6, now: [], wait: '@call' }, { z: 40 });
    var D0 = [1010, 480], D1 = H.at(66, -90), e = top(3), g = top(1);
    return { s: s, dy: 0, go: each(6, function (n, mv) {
      var u = n === 4 ? L(4, '@arrives', 0) : 0; A.go('b5', 'M' + P0(e) + ' L' + PH[0] + ',' + (PH[1] - 20), mv && n === 4, u, 1100, 0);
      if (n === 5) { var a = L(5, '@calls', 0); A.go('c5', 'M' + P0(PH) + ' L' + (D0[0] - 40) + ',400', mv, a, 500, 0); A.go('d5', 'M' + P0(g) + ' L' + (RX + 40) + ',180', mv, L(5, '@goes', 0), 800, 0); k.fly('doc5', mv, [[0, D0, 1], [a + 700, D0, 1, E], [a + 2300, D1, 1]]); }
      else { k.see('d5', 0); if (n === 6) A.go('c5', 'M' + P0(PH) + ' L' + (D1[0] + 20) + ',' + (D1[1] - 120), mv, L(6, '@one', 0), 700, 0); else k.see('c5', 0); k.fly('doc5', false, [[0, n > 4 ? D1 : D0, 1]]); }
      if (mv && n === 6) { var f = L(6, '@power', 0); k.fly('dk5', mv, [[0, [0, 0], 0], [f, [0, 0], 0], [f + 160, [0, 0], 1], [f + 900, [0, 0], 1], [f + 1080, [0, 0], 0]]); } else k.see('dk5', 0);
    }) };
  };

  // step 6: the pairs, and where the comparison stops
  S[6] = function () {
    var s = '', X = 532, y = function (i) { return 104 + i * 84; }, W1 = 300, W2 = 292, X2 = 892, i, BY = 460;
    var room = A.room(); [0, 1, 2, 3].forEach(function (i) { var q = A.devAt(i); room += A.bed(i); if (i === 1) room += A.nurse() + A.desk(); }); 
    var inner = function (kind) { return [0, 1, 2, 3].map(function (i) { var q = A.devAt(i); return A.device(q[0], q[1], DZ, i === 3 ? kind : ''); }).join(''); }, wrap = function (q) { return '<g transform="translate(44 40) scale(.56)">' + q + '</g>'; };
    s += p(wrap(room), { on: 0 }) + p(wrap(inner('')), { on: 0, off: '4@connected' }) + p(wrap(inner('off')), { on: 4, wait: '@connected' });
    [['Device at the bed', 'Rule in Prometheus', 'prometheus', 1, '@device', '@rule'], ['Desk of the nurses', 'Alertmanager', 'alertmanager', 1, '@desk', '@alertmanager'], ['Twenty beeps, one call', 'Grouping', 'alarm', 2, '@twenty', '@grouping'], ['Note: do not call', 'Silence', 'document', 3, '@note', '@silence']].forEach(function (q, i) {
      var on = q[3], cell = function (x, w, a, o, icon) { if (k.tw2(a, 24, 650) + (icon ? 82 : 34) > w) throw new Error('narrow ' + a); return p('<rect class="hl" x="' + (x - 6) + '" y="' + (y(i) - 6) + '" width="' + (w + 12) + '" height="80" rx="16"/><rect class="sheet" x="' + x + '" y="' + y(i) + '" width="' + w + '" height="68" rx="12"/>' + (icon ? k.known(icon, x + 34, y(i) + 34, 38) : '') + text(x + (icon ? 64 : 18), y(i) + 42, a, B), o); }, w0 = i === 1 ? '@alertmanager' : q[4];
      s += cell(X, W1, q[0], { on: on, now: [on + q[4]], wait: w0 }) + cell(X2, W2, q[1], { on: on, now: [on + q[5]], wait: i < 2 ? w0 : q[5] }, q[2]) + p('<path class="own" d="M' + (X + W1 + 17) + ',' + (y(i) + 28) + ' h26 M' + (X + W1 + 17) + ',' + (y(i) + 40) + ' h26" stroke="#5F78A6" stroke-width="4" stroke-linecap="round"/>', { on: on, wait: i < 2 ? w0 : q[5] });
    });
    // the space below, until the three cards come: twenty beeps in one call, and the note
    s += p(A.sheet(96, BY, 1088, 182), { on: 2, off: 3, wait: '@beeps' }) + [...Array(20)].map(function (_, i) { return A.ring(140 + i % 10 * 52, 526 + Math.floor(i / 10) * 52, 1.05, A.CLAY, { on: 2, off: 3, wait: L(2, '@beeps', 0) + i * 24 }); }).join('') + A.ar('M676,551 H770', 786, 551, 0, A.LINE, { on: 2, off: 3, wait: '@one' }) + p(k.known('phone', 870, 551, 90) + big(934, 564, 'one call', 38, A.GRN, 'start'), { on: 2, off: 3, wait: '@one' });
    s += p('<rect class="hl" x="359" y="453" width="562" height="196" rx="16"/><rect class="own" x="366" y="460" width="548" height="182" rx="8" fill="#FFF8E2" stroke="#C9B08F" stroke-width="2"/><circle class="own" cx="640" cy="480" r="8" fill="#5F78A6"/>' + big(640, 552, 'Planned test', 42) + big(640, 606, 'Do not call', 42, A.BLUE), { on: 3, off: 4, now: ['3@note'], wait: '@note' }) + (function () { var q = A.devAt(3), x = 44 + .56 * q[0], y = 40 + .56 * (q[1] - 46); return p('<g class="own"><rect x="' + (x - 13) + '" y="' + y + '" width="26" height="30" rx="2" fill="#FFF8E2" stroke="#A38D70" stroke-width="1.6"/><path d="M' + (x - 8) + ',' + (y + 9) + ' h16 m-16,6 h16 m-16,6 h10" stroke="#A38D70" stroke-width="1.8"/></g>', { on: 3, off: 4, wait: '@note' }); })();
    // three cards below: the nurse sees it, nobody sees it, test it yourself
    s += p(A.sheet(96, BY, 350, 182), { on: 4, now: ['4@nurse'], wait: '@nurse' }) + p(A.device(166, 622, 1.62, 'off') + '<path class="own" d="M184,612 q22,16 40,2 M224,614 h12 M236,606 v16 h10 v-16 z M246,610 h8 M246,618 h8" fill="none" stroke="#5A6884" stroke-width="3.400" stroke-linecap="round" stroke-linejoin="round"/>', { on: 4, wait: '@device' }) + p(k.halo(300, 626, 30, 12) + k.draw('Figure', 300, 624, 1.62, A.NURSE), { on: 4, wait: '@sees' }) + p(k.tick(402, 500) + text(402, 548, 'seen', { a: 'middle', s: A.b(A.GRN) }), { on: 4, wait: '@sees' });
    s += p(A.sheet(465, BY, 350, 182, 14, 1), { on: 5, now: ['5@rule'], wait: '@alertmanager' }) + p(k.known('prometheus', 506, 500, 46) + text(540, 508, 'DiskAlmostFull', B), { on: 5, wait: '@rule' }) + A.dash(485, 536, 310, 48, { on: 5, wait: '@never' }, 10, '#C98F80') + p(text(640, 568, 'no number', { a: 'middle', s: B.s }) + text(640, 620, 'Nobody sees this', { a: 'middle', s: A.b(A.RED) }), { on: 5, wait: '@never' });
    s += p(A.sheet(834, BY, 350, 182), { on: 6, now: ['6@test'], wait: 0 }) + p('<g class="own"><rect x="858" y="480" width="150" height="66" rx="12" fill="#DDE3EE" stroke="#5A6884" stroke-width="2"/><rect x="870" y="492" width="76" height="42" rx="6" fill="#1E2A44"/><path d="M878,514 h14 l5,-12 l8,24 l8,-18 l4,6 h20" fill="none" stroke="#7FD3A2" stroke-width="3" stroke-linejoin="round"/><circle cx="976" cy="513" r="14" fill="#3F8F5F" stroke="#24523A" stroke-width="2"/></g>' + A.finger(976, 510, .86), { on: 6, wait: '@test' }) + p(text(1034, 520, 'Test each', B) + text(1034, 552, 'rule yourself', { s: 'font-size:22px;font-weight:650' }), { on: 6, wait: '@each' });
    return { s: s, dy: 0 };
  };
})();
