/* Steps 2 to 4: the shop, its log and the script; Helen starts the script by hand; the lines that hide the error. The lines of the log are real (labs/log-report/shop/access.log), the address and the browser are left out. */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, label = k.label, text = k.text, L = k.when, KP = t.KP, B = t.B, NAVY = k.NAVY, C = k.COL, D = k.tokd, E = 'cubic-bezier(.45,0,.2,1)', T20 = 'font-size:20px;font-weight:600';
  var each = function (n, f) { var go = {}, i; for (i = 0; i <= n; i++) (function (j) { go[j] = function (mv) { f(j, mv); }; })(i); return go; };

  // step 2: one line for each request; the status; the script with its mark, and then the script on the log
  S[2] = function () {
    var s = '', X = 96, W = 440, RX = 580, RW = 604, y = function (i) { return 190 + i * 33; }, R = [['09:07:43', 'POST /api/cart/items', 201], ['09:07:54', 'POST /api/checkout', 200], ['09:08:06', 'POST /api/checkout', 500], ['09:08:47', 'GET  /api/products?page=3', 200], ['09:08:59', 'GET  /products', 200], ['09:09:09', 'POST /api/payments/charge', 502], ['09:09:44', 'GET  /api/products', 200]], at = [0, 1, 2, 3, 4, 5, 6].map(function (i) { return L(2, '@one', 0) - 500 + i * 330; });
    s += t.who('Helen', 146, 184, 1.0, { on: 0, now: ['1@helen'] }) + k.duo(236, 124, 300, 'Helen, engineer', 'Looks after a shop', { on: 0, now: ['1@engineer'] }, C.BLUE[1], {}, { on: 1, wait: '@looks' });
    s += part('<rect class="hl" x="' + (X - 7) + '" y="251" width="' + (W + 14) + '" height="132" rx="22"/><g transform="translate(' + X + ' 258)">' + k.rack(W, 118, '', 'Server') + '</g>' + k.known('shop', X + 58, 333, 40) + text(X + 90, 341, 'Fjord Shop, an online shop', B), KP({ on: 1, now: ['1@fjord', '2@server'], wait: '@fjord' }));
    s += part('<rect class="hl" x="' + (RX - 7) + '" y="105" width="' + (RW + 14) + '" height="352" rx="20"/><rect class="sheet" x="' + RX + '" y="112" width="' + RW + '" height="338" rx="14"/>' + k.head(RX, 112, RW, 'log', 'access.log', '#EDF1F8') , KP({ on: 2, now: ['2@log'], wait: '@writes' }));
    s += t.ar('M' + (X + W + 8) + ',317 H' + (RX - 20), [RX - 8, 317], { on: 2, now: ['2@each'], wait: '@log' }, NAVY);
    s += part('<rect class="own" x="' + (RX + RW - 88) + '" y="168" width="72" height="232" rx="10" fill="#DCE8FC" stroke="#7FA6E8" stroke-width="1.6"/>', KP({ on: 3, now: [], wait: '@status' }));
    R.forEach(function (r, i) { var bad = r[2] > 499;
      s += part('<text class="mono" xml:space="preserve" x="' + (RX + 22) + '" y="' + y(i) + '" style="font-size:20px;fill:#4A5670">' + r[0] + '</text><text class="mono" xml:space="preserve" x="' + (RX + 146) + '" y="' + y(i) + '" style="font-size:20px">' + r[1] + '</text><text class="mono" x="' + (RX + RW - 70) + '" y="' + y(i) + '" style="font-size:20px">' + r[2] + '</text>', KP({ on: 2, now: [], wait: at[i] }));
      if (bad) s += part('<g class="own"><rect x="' + (RX + RW - 80) + '" y="' + (y(i) - 22) + '" width="56" height="30" rx="7" fill="#B4553F"/><text class="mono" x="' + (RX + RW - 70) + '" y="' + y(i) + '" style="font-size:20px;fill:#fff">' + r[2] + '</text></g>', KP({ on: 3, now: [], wait: '@five' })); });
    s += part(text(RX + 22, 432, '... and 231 more lines', { c: 'k', s: 'font-size:21px' }), KP({ on: 4, now: ['4@two'], wait: '@two' }));
    s += t.tag('5xx: the server failed', RX + RW - 128, 478, { on: 3, off: 4, now: ['3@server'], wait: '@server' }) + t.tag('238 lines in one morning', RX + 160, 478, { on: 4, off: 5, now: ['4@two'], wait: '@two' });
    // the script
    s += t.ide(X, 402, W, 232, 'logsum.py', { on: 5, now: ['5@script'], wait: '@script' }, 'in short');
    [D.k('with') + ' ' + D.f('open') + '(...) ' + D.k('as') + ' log:', '    ' + D.k('for') + ' line ' + D.k('in') + ' log:', '        ' + D.k('if') + ' status == ' + D.s('5xx') + ':', '            errors += ' + D.n('1'), D.f('print') + '(errors)'].forEach(function (q, i) { s += t.src(X + 12, 478 + i * 33, W - 24, i + 1, q, { on: 5, now: [], wait: '@script' }); });
    s = s.replace('status == ' + D.s('5xx'), 'the status is ' + D.s('5xx'));
    s += k.scan('p2a', X + 12, 478, W - 24, 32, { on: 0 }) + k.scan('p2b', RX + 10, y(0) - 7, RW - 20, 32, { on: 0 });
    // the counter and the report
    s += part('<rect class="hl" x="' + (RX - 6) + '" y="502" width="292" height="126" rx="16"/><rect class="sheet" x="' + RX + '" y="508" width="280" height="114" rx="12"/>' + text(RX + 24, 548, 'Counter', B) + text(RX + 24, 582, 'Status 5xx', { c: 'k' }), KP({ on: 6, now: ['6@counts'], wait: 0 })) + k.roll('p2n', RX + 256, 588, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11], 58, { on: 6, wait: 0 });
    s += t.ar('M' + (RX + 290) + ',565 H' + (RX + 322), [RX + 334, 565], { on: 7, now: [], wait: '@writes' }, NAVY) + part('<rect class="hl" x="' + (RX + 338) + '" y="502" width="272" height="126" rx="16"/><rect class="sheet" x="' + (RX + 344) + '" y="508" width="260" height="114" rx="12"/>' + k.known('document', RX + 384, 565, 48) + text(RX + 422, 556, 'The report', B) + text(RX + 422, 590, 'One number', { c: 'k' }), KP({ on: 7, now: ['7@report'], wait: '@one' }));
    var go = each(7, function (n, mv) {
      k.see('p2a', n === 5); k.see('p2b', n === 6 && !mv); if (n === 5) k.fly('p2a', false, [[0, [0, 132], 1]]); if (n === 6) k.fly('p2b', false, [[0, [0, 240], 1]]);
      var u, i, K; if (mv && n === 5) { u = L(5, '@commands', 0); K = [[0, [0, 0], 0], [L(5, '@script', 0) + 300, [0, 0], 0], [L(5, '@script', 0) + 500, [0, 0], 1]]; for (i = 1; i < 5; i++) K.push([u + i * 420 - 160, [0, (i - 1) * 33], 1, E], [u + i * 420, [0, i * 33], 1]); k.fly('p2a', mv, K); }
      if (n < 6) k.rollTo('p2n', 12, false, 0); else if (n > 6 || !mv) k.rollTo('p2n', 12, false, 11); else {
        u = L(6, '@looks', 0); K = [[0, [0, 0], 0], [u - 200, [0, 0], 0], [u, [0, 0], 1]]; for (i = 1; i < 8; i++) K.push([u + i * 330 - 130, [0, (i - 1) * 33], 1, E], [u + i * 330, [0, i * 33 + (i === 7 ? 9 : 0)], 1]); k.fly('p2b', mv, K);
        K = [[u + 700, 1], [u + 1690, 2]]; for (i = 3; i < 12; i++) K.push([u + 2310 + (i - 2) * 130, i]); k.rollTo('p2n', 12, mv, 0, K); } });
    return { s: s, dy: 4, go: go };
  };

  // step 3: the same zero by hand, no such file, and the move two weeks ago
  S[3] = function () {
    k.dir = 'log-report';
    var s = '', X = 96, W = 660, y = function (i) { return 192 + i * 38; }, RX = 800, RW = 384;
    s += t.term(X, 112, W, 220, 'Terminal', { on: 0, now: [] });
    s += t.typ('c3a', X + 12, y(0), W - 24, '$ uv run logsum.py', { on: 1, now: ['2@uv'], wait: 0 }, L(1, '@starts', 0), 46) + t.cmd(X + 12, y(1), W - 24, 'server errors: 0', { on: 3, now: ['3@zero'], wait: '@same' });
    s += t.cmd(X + 12, y(2), W - 24, '$ ls logs/access.log', { on: 4, now: ['4@ls'], wait: '@looks' }) + t.cmd(X + 12, y(3), W - 24, 'ls: logs/access.log: <tspan fill="#F4A79A">No such file or directory</tspan>', { on: 4, now: ['4@no'], wait: '@answer' }, 1);
    s += t.who('Helen', 146, 444, 1.0, { on: 0, now: ['1@helen'] }) + k.duo(236, 374, 520, 'Why was the report wrong?', 'She starts the script by hand', { on: 0, off: '2@uses', now: ['1@why'] }, C.BLUE[1], {}, { on: 1, off: '2@uses', wait: '@starts' });
    s += k.duoI('uv', 236, 374, 520, 'uv', 'Finds Python and runs the script', { on: 2, now: ['2@uv'], wait: '@uv' }, {}, { on: 2, wait: '@finds' });
    // the pipeline of each morning said the same
    s += part('<rect class="hl" x="' + (RX - 7) + '" y="105" width="' + (RW + 14) + '" height="166" rx="18"/><rect class="sheet" x="' + RX + '" y="112" width="' + RW + '" height="152" rx="14"/>' + k.head(RX, 112, RW, 'pipeline', 'Each morning', '#EDF1F8') + text(RX + 28, 220, 'Server errors: 0', B) + [0, 1, 2, 3, 4].map(function (i) { return k.tick(RX + 232 + i * 30, 211); }).join(''), KP({ on: 0, off: 5, now: ['1@report', '3@morning'] }));
    // the two folders and the file that moved
    s += k.folder(RX, 206, RW, 150, 'logs', { on: 5, off: '6@no', now: ['5@logs'], wait: 0 }) + k.folder(RX, 206, RW, 150, 'logs', { on: 6, now: [], wait: '@no' }, 'bad') + k.folder(RX, 384, RW, 150, 'shop', { on: 5, now: ['5@shop'], wait: 0 });
    s += part(k.file(RX + 26, 274, 'access.log', { on: 0 }, { icon: 'log' }).s.replace('<g class="part keep"', '<g id="f3" class="part keep show"').replace(/^<g id="f3"[^>]*><g class="in">/, '<g id="f3">').replace(/<\/g>$/, ''), KP({ on: 5, now: [], wait: 0 }));
    s += t.who('cu7', RX + 64, 178, .8, { on: 5, now: ['5@teammate'], wait: 0 }, { pose: 'stand' }, 0) + t.txt(RX + 124, 138, 'Two weeks ago', { on: 5, wait: 0 }, { c: 'k', s: 'font-size:21px' }) + t.txt(RX + 124, 168, 'A teammate moves the log', { on: 5, wait: '@teammate' }, { s: 'font-size:21px;font-weight:600' });
    s += t.txt(RX + 190, 310, 'Empty: no log to read', { on: 6, wait: '@no' }, { a: 'middle', s: 'font-weight:650;fill:#8E4636' });
    s += t.ar('M' + (X + W + 8) + ',306 H' + (RX - 20), [RX - 8, 306], { on: 6, now: [], wait: '@did' }, k.BAD);
    s += k.duo(236, 496, 520, 'The script did no work', 'And it still wrote a zero', { on: 6, now: ['6@did'], wait: '@script' }, '#C07F6E', {}, { on: 6, wait: '@still' });
    s += t.tag('Zero looks like good news, and nobody sees the fault', X + W / 2, 624, { on: 7, now: ['7@good'], wait: '@zero' });
    return k.typed({ s: s, dy: 0, go: each(7, function (n, mv) { if (!mv || n !== 5) k.fly('f3', false, [[0, [0, n >= 5 ? 178 : 0], 1]]); else { var u = L(5, '@from', 0); k.fly('f3', mv, [[0, [0, 0], 1], [u, [0, 0], 1, E], [Math.max(u + 900, L(5, '@shop', 0)), [0, 178], 1]]); } }) }, 7);
  };

  // step 4: the lines that hide the error
  S[4] = function () {
    var s = '', X = 96, W = 664, y = function (i) { return 188 + i * 33; }, RX = 826, RW = 358, EY = y(2), GY = y(6);
    s += t.ide(X, 112, W, 366, 'logsum.py', { on: 0, now: ['1@code'] });
    var now = [['5@first'], ['2@try'], ['2@open'], [], [], [], ['3@except'], ['4@pass'], ['5@writes']];
    k.SILENT.forEach(function (q, i) { s += t.src(X + 12, y(i), W - 24, i + 1, q, { on: 0, now: now[i] }, i === 2 ? 'bad' : ''); });
    s += t.who('Helen', 886, 176, .9, { on: 0, off: '2@try', now: ['1@helen'] }, {}, 0) + t.txt(946, 146, 'How can it lose its file', { on: 0, off: '2@try' }, { s: 'font-size:22px' }) + t.txt(946, 178, 'and say nothing?', { on: 1, off: '2@try', wait: '@nothing' }, { s: 'font-size:22px' });
    // the jump over the loop, outside of the window
    s += t.ar('M' + (X + W + 8) + ',' + EY + ' C' + (X + W + 58) + ',' + EY + ' ' + (X + W + 58) + ',' + GY + ' ' + (X + W + 20) + ',' + GY, [X + W + 8, GY], { on: 3, now: ['3@jumps'], wait: '@jumps' }, '#B4553F', { a: 180, w: 3.4, k: 1.3 });
    s += k.duo(RX, 204, RW, 'The file is not there', 'Python cannot open it', { on: 2, now: ['2@fails'], wait: '@fails' }, '#C07F6E', {}, { on: 2, wait: '@file' });
    s += k.duo(RX, 330, RW, 'except Exception', 'Catches errors of all kinds', { on: 3, now: ['3@except'], wait: '@except' }, C.BLUE[1], {}, { on: 3, wait: '@catches' });
    s += k.duo(RX, 444, RW, 'pass', 'Do nothing, say nothing', { on: 4, now: ['4@pass'], wait: '@pass' }, '#C07F6E', {}, { on: 4, wait: '@do' });
    // the counter that never moves, and what goes out
    s += part('<rect class="hl" x="' + (RX - 6) + '" y="106" width="' + (RW + 12) + '" height="86" rx="14"/><rect class="sheet" x="' + RX + '" y="112" width="' + RW + '" height="74" rx="12"/>' + text(RX + 24, 158, 'errors', B) + '<text x="' + (RX + RW - 30) + '" y="165" text-anchor="end" style="font-size:44px;font-weight:700;fill:#1F2A44">0</text>', KP({ on: 2, now: ['5@counter'], wait: '@open' }));
    s += t.chip(X, 540, 250, 'server errors: 0', { on: 5, now: [], wait: '@writes' }) + t.txt(X + 125, 594, 'The report', { on: 5, wait: '@writes' }, { a: 'middle', c: 'k' });
    s += t.ar('M' + (X + 260) + ',540 H' + (X + 336), [X + 348, 540], { on: 6, now: [], wait: '@tells' }, NAVY) + k.duoI('pipeline', X + 358, 494, 306, 'Pipeline', 'Reads: success', { on: 6, now: ['6@pipeline'], wait: '@tells' }, {}, { on: 6, wait: '@success' }) + t.tag('A lost file looks like a success', 1005, 592, { on: 6, now: ['6@success'], wait: '@success' });
    return { s: s, dy: 2 };
  };
})();
