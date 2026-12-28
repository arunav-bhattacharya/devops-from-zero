/* Steps 10 to 16: one error by its name, two ways out, the argument, the true number, the limit, the empty log, JSON.
   The lines of the terminals are from docs/stories/notes/d15.md. */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, label = k.label, text = k.text, L = k.when, KP = t.KP, B = t.B, NAVY = k.NAVY, C = k.COL, D = k.tokd, E = 'cubic-bezier(.45,0,.2,1)', none = [0, 0];
  var each = function (n, f) { var go = {}, i; for (i = 0; i <= n; i++) (function (j) { go[j] = function (mv) { f(j, mv); }; })(i); return go; };
  var CODES = function (x, y, w, o, a, b, c) { return k.codes(x, y, w, [[0, 'Good', a], [1, 'Shop', b], [2, 'Script', c]], o); };

  // step 10: the except line with a name. The editor shows the real numbers of the lines; the loop (6 to 8) is folded
  S[10] = function () {
    k.dir = 'log-report';
    var s = '', X = 96, W = 1088, y = function (i) { return 184 + i * 33; }, ty = function (i) { return 486 + i * 36; }, GX = 700, ex = D.k('except') + ' FileNotFoundError ' + D.k('as') + ' err:';
    s += t.ide(X, 112, W, 298, 'logsum.py', { on: 0, now: [] });
    [[4, D.k('try') + ':', 0], [5, '    ' + D.k('with') + ' ' + D.f('open') + '(' + D.s('"logs/access.log"') + ') ' + D.k('as') + ' log:', 0], ['', '        ' + D.c('... the loop, as before'), 0], [9, ex, '1@writes', ['1@name', '2@catches']], [10, '    ' + D.f('print') + '(f' + D.s('"logsum: no such file: {err.filename}"') + ', file=sys.stderr)', '3@under', ['3@first']], [11, '    sys.' + D.f('exit') + '(' + D.n('2') + ')', '3@under', ['4@second']], [12, D.f('print') + '(f' + D.s('"server errors: {errors}"') + ')', '3@under']].forEach(function (q, i) {
      var o = q[2] ? { on: +q[2].split('@')[0], wait: '@' + q[2].split('@')[1], now: q[3] } : { on: 0, now: [] }; s += t.src(X + 12, y(i), W - 24, q[0], q[0] === '' ? '    ' + q[1].replace(/^/, '') : q[1], o); });
    s += t.src(X + 12, y(4), W - 24, 12, D.f('print') + '(f' + D.s('"server errors: {errors}"') + ')', { on: 0, off: '3@under', now: [] });
    // the gate: only one kind of error goes in
    s += part('<rect class="own" x="' + (GX + 234) + '" y="430" width="250" height="108" rx="14" fill="#E3EFE3" stroke="#7FA487" stroke-width="1.8" stroke-dasharray="8 7"/>' + text(GX + 359, 460, 'Caught by its name', { a: 'middle', s: 'font-size:21px;font-weight:650' }), KP({ on: 2, off: 5, now: [], wait: 0 }));
    s += part('<g id="g10a"><rect class="own" x="' + GX + '" y="474" width="226" height="54" rx="12" fill="#FFFFFF" stroke="#7FA487" stroke-width="2.200"/>' + text(GX + 113, 509, 'FileNotFoundError', { a: 'middle', s: 'font-size:21px;font-weight:650' }) + '</g>', KP({ on: 2, off: 5, now: [], wait: 0 }));
    s += t.ar('M' + (GX + 232) + ',585 H' + (GX + 290), [GX + 302, 585], { on: 2, off: 5, now: [], wait: '@stops' }, '#B4553F') + part('<rect class="own" x="' + GX + '" y="558" width="226" height="54" rx="12" fill="#FFFFFF" stroke="#C98F80" stroke-width="2.200"/>' + text(GX + 113, 593, 'PermissionError', { a: 'middle', s: 'font-size:21px;font-weight:650' }), KP({ on: 2, off: 5, now: [], wait: '@other' })) + t.txt(GX + 316, 593, 'stops the script', { on: 2, off: 5, wait: '@stops' }, { s: 'font-weight:650;fill:#8E4636' });
    // the start with the lost file
    s += t.term(X, 428, 576, 196, 'Terminal', { on: 5, now: [], wait: 0 }) + t.cmd(X + 12, ty(0) + 2, 552, '$ uv run logsum.py', { on: 5, now: [], wait: 0 }) + t.cmd(X + 12, ty(1), 552, 'logsum: no such file: logs/access.log', { on: 5, now: ['5@clear', '6@nobody'], wait: '@clear' }) + t.cmd(X + 12, ty(2) - 2, 552, '$ echo $?', { on: 5, now: [], wait: '@exit' }) + t.cmd(X + 12, ty(3) - 4, 552, '2', { on: 5, now: ['5@two'], wait: '@two' });
    s += k.duo(X, 446, 576, 'Two lines under it', 'A message, and the end with exit code 2', { on: 3, off: 5, now: ['3@two', '4@ends'], wait: '@two' }, C.BLUE[1], {}, { on: 3, off: 5, wait: '@message' });
    s += CODES(GX, 428, 484, { on: 5, wait: 0 }, [], [], ['5@two']) + t.tag('One clear line, and no false zero', GX + 242, 574, { on: 6, now: ['6@nobody'], wait: '@nobody' });
    return { s: s, dy: 0, go: each(6, function (n, mv) { var a = [246, 0]; if (n === 2 && mv) { var u = L(2, '@only', 0); k.fly('g10a', mv, [[0, none, 1], [u, none, 1, E], [u + 700, a, 1]]); } else k.fly('g10a', false, [[0, n >= 2 ? a : none, 1]]); }) };
  };

  // step 11: two ways out
  S[11] = function () {
    k.dir = 'log-report';
    var s = '', TX = 624, TW = 560, TY = 340, ty = function (i) { return TY + 76 + i * 36; }, UP = 'M290,190 H480 C560,190 540,430 624,430', UF = 'M290,190 H650', LO = 'M290,500 H624', LF = 'M290,500 H440 C520,500 500,214 580,214 H650', dash = ['Report', 'Message'];
    s += k.pipe(UP, k.OUT, { on: 1, off: '4@sends', now: [], wait: '@two' }) + k.pipe(UF, k.OUT, { on: 4, now: [], wait: '@sends' }) + k.pipe(LO, k.ERR, { on: 1, off: 6, now: [], wait: '@two' }) + k.pipe(LF, '#B4553F', { on: 6, now: [], wait: 0 });
    s += part('<rect class="hl" x="89" y="137" width="208" height="416" rx="20"/><rect class="sheet" x="96" y="144" width="194" height="402" rx="14"/>' + k.known('source', 193, 318, 76) + '<text class="mono" x="193" y="392" text-anchor="middle" style="font-size:21px">logsum.py</text>', KP({ on: 0, now: ['1@script'] }));
    s += part(label(400, 146, 'Standard output'), { on: 2, now: ['2@standard', '4@standard'], wait: '@standard', cls: 'keep' }) + t.txt(400, 236, 'For the report', { on: 2, wait: '@report' }, { a: 'middle', c: 'k' }) + part(label(400, 548, 'Standard error'), { on: 3, now: ['3@standard'], wait: '@standard', cls: 'keep' }) + t.txt(400, 594, 'For messages', { on: 3, wait: '@messages' }, { a: 'middle', c: 'k' });
    s += t.term(TX, TY, TW, 286, 'Terminal', { on: 0, now: ['1@screen'] });
    var pill = function (y, name, c, o) { return part('<g class="own"><rect x="' + (TX + 24) + '" y="' + (y - 22) + '" width="' + (k.tw2(name, 22, 650) + 76) + '" height="44" rx="12" fill="' + c + '"/><text x="' + (TX + 84) + '" y="' + (y + 8) + '" style="font-size:22px;font-weight:650;fill:#fff">' + name + '</text></g>' + k.known.sign(c === k.OUT ? 'document' : 'message', TX + 52, y, 24, '#fff'), KP(o)); };
    s += pill(430, 'The report', k.OUT, { on: 1, off: 4, now: [], wait: '@screen' }) + pill(500, 'A message', k.ERR, { on: 1, off: 4, now: [], wait: '@screen' });
    s += t.cmd(TX + 12, ty(0), TW - 24, '$ uv run logsum.py &gt; report.txt', { on: 4, off: 6, now: ['4@sign'], wait: '@tries' }) + t.cmd(TX + 12, ty(1), TW - 24, 'logsum: no such file: logs/access.log', { on: 5, off: 6, now: ['5@message'], wait: '@message' }) + t.cmd(TX + 12, ty(2), TW - 24, '$ cat report.txt', { on: 5, off: 6, now: ['5@empty'], wait: '@file' });
    s += t.cmd(TX + 12, ty(0), TW - 24, '$ uv run logsum.py &gt; report.txt', { on: 6, now: [], wait: 0 }) + t.cmd(TX + 12, ty(1), TW - 24, '<tspan fill="#9FA2A8">(nothing on the screen)</tspan>', { on: 6, now: ['6@nobody'], wait: '@nobody' });
    // the file
    s += part('<rect class="hl" x="643" y="105" width="548" height="180" rx="20"/><rect class="sheet" x="650" y="112" width="534" height="166" rx="14"/>' + k.head(650, 112, 534, 'document', 'report.txt', '#EDF1F8'), KP({ on: 4, now: ['4@report', '5@file'], wait: '@file' })) + t.txt(917, 228, '0 bytes: no false number', { on: 5, off: 6, wait: '@empty' }, { a: 'middle', s: 'font-weight:650' }) + t.txt(917, 228, 'Empty', { on: 4, off: '5@empty', wait: '@file' }, { a: 'middle', c: 'k' });
    s += part('<text class="mono" x="676" y="214" style="font-size:20px;fill:#8E4636">logsum: no such file: logs/access.log</text>' + text(676, 254, 'The message is lost in the file', { c: 'badt' }), KP({ on: 6, now: ['6@message'], wait: '@message' }));
    s += k.dot('m11a', k.OUT, 'document') + k.dot('m11b', k.ERR, 'message') + k.dot('m11c', k.OUT, 'document') + k.dot('m11d', k.ERR, 'message') + k.dot('m11e', k.ERR, 'message') + k.dot('m11f', k.ERR, 'message');
    return ({ s: s, dy: 0, go: each(6, function (n, mv) { ['a', 'b', 'c', 'd', 'e', 'f'].forEach(function (q) { k.see('m11' + q, 0); }); if (!mv) return;
      if (n === 1) { k.along('m11a', UP, mv, L(1, '@both', 0) - 200, 1000); k.along('m11b', LO, mv, L(1, '@both', 0), 900); }
      if (n === 2) k.along('m11c', UP, mv, L(2, '@report', 0) - 700, 1100); if (n === 3) k.along('m11d', LO, mv, L(3, '@messages', 0) - 100, 1000);
      if (n === 5) k.along('m11e', LO, mv, 0, 700); if (n === 6) k.along('m11f', LF, mv, L(6, '@goes', 0) - 300, 1100); }) });
  };

  // step 12: the path leaves the code and stands behind the name of the script
  S[12] = function () {
    k.dir = 'log-report';
    var s = '', X = 96, W = 1088, ly = 190;
    s += t.ide(X, 112, W, 108, 'logsum.py', { on: 0, now: ['1@code'] }) + t.src(X + 12, ly, W - 24, 5, '    ' + D.k('with') + ' ' + D.f('open') + '(' + D.s('"logs/access.log"') + ') ' + D.k('as') + ' log:', { on: 0, off: '3@takes+600', now: ['1@path'] }, 'bad') + t.src(X + 12, ly, W - 24, 50, '    requests, skipped, errors = read_log(' + D.p('args.file') + ')', { on: 3, now: ['3@gets'], wait: '@takes+600' });
    s += t.tag('New folder, new code', 1010, 254, { on: 1, off: 2, now: ['1@change'], wait: '@code#2' });
    var a = k.anatomy(148, 306, [['uv run logsum.py', 'The script', { on: 1, now: ['2@name'], wait: '@code#2' }, '#46536C', { on: 2, wait: '@name' }], ['shop/access.log', 'An argument', { on: 3, now: ['3@file'], wait: '@gets' }, '#2F6FD8', { on: 2, wait: '@argument' }], ['--max-error-rate 5', 'An option', { on: 4, now: ['4@option', '5@option'], wait: '@option' }, '#7A5FB4', { on: 4, wait: '@name' }]]);
    s += part('<rect class="own" x="' + a.x[1] + '" y="277" width="' + a.w[1] + '" height="58" rx="13" fill="#F3F6FB" stroke="#8EA3C6" stroke-width="1.8" stroke-dasharray="8 7"/>' + text(a.x[1] + a.w[1] / 2, 315, 'a word', { a: 'middle', c: 'k' }), KP({ on: 2, off: '3@gets', now: [], wait: '@word' })) + a.s;
    s += part('<g id="fly12"><g class="own"><rect x="0" y="0" width="232" height="38" rx="9" fill="#2F6FD8"/><text class="mono" x="14" y="26" style="font-size:20px;fill:#fff">logs/access.log</text></g></g>', KP({ on: 0, now: [] }));
    // the form of the clerk, one time; the limit in plain words
    s += part('<rect class="hl" x="89" y="425" width="422" height="122" rx="18"/><rect class="sheet" x="96" y="432" width="408" height="108" rx="12"/><path d="M96,444 a12,12 0 0 1 12,-12 H492 a12,12 0 0 1 12,12 v6 H96 Z" fill="#8DA3C4"/>' + text(120, 484, 'Like the form', B) + text(120, 516, 'The script gets its facts from it', { c: 'k' }), KP({ on: 2, off: 6, now: ['2@form'], wait: '@form' }));
    s += k.duo(536, 440, 648, 'You can leave it out', 'Its normal value is 1 percent', { on: 4, off: 6, now: ['4@leave'], wait: '@leave' }, '#7A5FB4', {}, { on: 4, off: 6, wait: '@normal' }) + t.tag('The limit: so many percent can fail', 860, 580, { on: 5, off: 6, now: ['5@limit'], wait: '@limit' });
    // argparse reads all words
    s += part('<path d="M' + a.x[0] + ',404 v10 q0,8 8,8 H' + (a.x[2] + a.w[2] - 8) + ' q8,0 8,-8 v-10" class="own" fill="none" stroke="#2F6FD8" stroke-width="3" stroke-linecap="round"/>', KP({ on: 6, off: 7, now: [], wait: '@reads' })) + k.duoI('python', 390, 446, 500, 'argparse', 'A part of Python: it reads the words', { on: 6, off: 7, now: ['6@argparse'], wait: 0 }, {}, { on: 6, off: 7, wait: '@part' });
    s += t.term(X, 418, 742, 176, 'Terminal', { on: 7, now: [], wait: 0 }) + t.cmd(X + 12, 488, 718, '$ uv run logsum.py', { on: 7, now: ['7@leaves'], wait: 0 }) + t.cmd(X + 12, 526, 718, 'usage: logsum [-h] [--max-error-rate PCT] [--json] file', { on: 7, now: [], wait: '@argparse' }) + t.cmd(X + 12, 564, 718, 'logsum: error: the following arguments are required: file', { on: 7, now: ['7@missing'], wait: '@says' }, 1);
    s += CODES(860, 418, 324, { on: 7, wait: '@ends' }, [], [], ['7@two']);
    var P0 = [X + 12 + 58 + 15 * 12 - 6, ly - 19], P1 = [a.x[1] + 10, 288];
    return { s: s, dy: 0, go: each(7, function (n, mv) { k.fly('fly12', false, [[0, P0, 0]]); if (mv && n === 3) { var u = L(3, '@takes', 0); k.fly('fly12', mv, [[0, P0, 0], [u, P0, 0], [u + 120, P0, 1, E], [Math.max(u + 900, L(3, '@gets', 0) - 200), P1, 1], [Math.max(u + 900, L(3, '@gets', 0) - 200) + 200, P1, 0]]); } }) };
  };

  // step 13: the true number, line by line and square by square
  var BADS = [18, 37, 42, 62, 88, 93, 99, 109, 121, 168, 175], CHECK = [18, 37, 88, 93, 99, 109, 121, 175];
  var REPORT = ['238 requests, 11 server errors (4.6%)', '  6  500 /api/checkout', '  3  502 /api/payments/charge', '  2  504 /api/checkout', 'logsum: 4.6% is above the limit of 1.0%'];
  S[13] = function () {
    k.dir = 'log-report';
    var s = '', X = 96, W = 640, y = function (i) { return 190 + i * 38; }, GX = 786, GY = 150, P = 23.4;
    s += t.term(X, 112, W, 298, 'Terminal', { on: 0, now: [] }) + t.typ('c13', X + 12, y(0), W - 24, '$ uv run logsum.py shop/access.log', { on: 1, now: ['1@path'], wait: 0 }, L(1, '@gives', 0), 46);
    [[2, '@reads', ['2@eleven', '3@percent']], [4, '@six', ['4@six']], [4, '@three', ['4@three']], [4, '@two', ['4@two']], [6, '@last', ['6@message']]].forEach(function (q, i) { s += t.cmd(X + 12, y(i + 1), W - 24, REPORT[i], { on: q[0], now: q[2], wait: q[1] }, i === 4); });
    s += k.folder(GX, 150, 398, 190, 'shop', { on: 0, off: 2, now: ['1@folder'] }) + k.file(GX + 30, 232, 'access.log', { on: 0, off: 2, now: [] }, { icon: 'log' }).s;
    s += t.txt(GX, 132, 'Each square is one request', { on: 2, wait: 0 }, { c: 'k', s: 'font-size:21px' }) + k.grid(GX, GY, 17, 238, P, '#C5D2E8', { on: 2, now: [], wait: 0 }) + k.grid(GX, GY, 17, 238, P, '#B4553F', { on: 2, now: [], wait: '@eleven' }, { pick: BADS }) + k.grid(GX, GY, 17, 238, P, '#B4553F', { on: 5, now: [], wait: '@eight' }, { pick: CHECK, ring: '#1F2A44' });
    // old and new report
    s += part('<rect class="hl" x="89" y="433" width="654" height="112" rx="18"/><rect class="sheet" x="96" y="440" width="640" height="98" rx="14"/>' + text(122, 480, 'Server errors', B) + text(122, 514, 'The old report, and the new one', { c: 'k' }), KP({ on: 0, now: ['2@eleven'] })) + part('<text x="560" y="506" text-anchor="middle" style="font-size:46px;font-weight:700;fill:#8794AE">0</text>', KP({ on: 0, now: [] })) + part('<path class="own" d="M540,508 L580,472" stroke="#B4553F" stroke-width="5" stroke-linecap="round"/>', KP({ on: 2, now: [], wait: '@eleven' })) + part('<text x="664" y="508" text-anchor="middle" style="font-size:52px;font-weight:700;fill:#A03E28">11</text>', KP({ on: 2, now: [], wait: '@eleven' }));
    s += t.tag('4.6% of this log', 416, 584, { on: 3, off: 5, now: ['3@percent'], wait: '@four' });
    s += k.duo(GX, 500, 398, '8 of 11 at the checkout', 'The customer met this fault', { on: 5, now: ['5@eight', '5@fault'], wait: '@eight' }, '#C07F6E', {}, { on: 5, wait: '@customer' }) + t.tag('The message: above the limit of 1%', 416, 584, { on: 6, now: ['6@above'], wait: '@above' });
    return k.typed({ s: s, dy: 0 }, 6);
  };

  // step 14: the scale and the limit
  S[14] = function () {
    k.dir = 'log-report';
    var s = '', X = 96, W = 640, y = function (i) { return 478 + i * 33; }, RX = 780, RW = 404;
    s += k.gauge('g14', 150, 218, 980, 6, 4.6, '4.6% failed', { on: 0 }, { limit: { on: 1, wait: '@limit' }, now: ['1@limit', '2@one', '5@limit', '6@one'], value: ['1@four', '4@same', '5@numbers'] });
    s += t.term(X, 412, W, 224, 'Terminal', { on: 2, now: [], wait: 0 }) + t.cmd(X + 12, y(0), W - 24, '$ uv run logsum.py shop/access.log', { on: 2, off: 3, now: ['2@gave'], wait: 0 }) + t.cmd(X + 12, y(1), W - 24, REPORT[4], { on: 2, off: 3, now: ['2@normal'], wait: 0 }) + t.cmd(X + 12, y(2), W - 24, '$ echo $?', { on: 2, off: 3, now: [], wait: '@exit' }) + t.cmd(X + 12, y(3), W - 24, '1', { on: 2, off: 3, now: ['2@one#2'], wait: '@one#2' });
    s += t.typ('c14a', X + 12, y(0), W - 24, '$ uv run logsum.py shop/access.log \\', { on: 3, now: [], wait: 420 }, 460, 40) + t.typ('c14b', X + 12, y(1), W - 24, '    --max-error-rate 5', { on: 3, now: ['3@option'], wait: 1900 }, Math.max(1950, L(3, '@sets', 0)), 46);
    s += t.cmd(X + 12, y(2), W - 24, REPORT[0], { on: 4, now: ['4@same'], wait: '@same' }) + t.cmd(X + 12, y(3), W - 24, '$ echo $?', { on: 4, now: [], wait: '@exit' }) + t.cmd(X + 12, y(4), W - 24, '0', { on: 4, now: ['4@zero'], wait: '@zero' });
    s += CODES(RX, 412, RW, { on: 2, wait: 0 }, ['4@zero'], ['2@one#2'], []);
    s += k.duo(RX, 532, RW, 'The report: facts', 'The limit: a decision of the team', { on: 5, off: 6, now: ['5@facts'], wait: '@facts' }, C.BLUE[1], {}, { on: 5, off: 6, wait: '@decision' }) + k.duo(RX, 532, RW, '1 failure in 20 is too much', 'The team keeps 1 percent', { on: 6, now: ['6@failure'], wait: '@failure' }, '#C07F6E', {}, { on: 6, wait: '@keeps' });
    return k.typed({ s: s, dy: 0, go: each(6, function (n, mv) { if (mv && n === 3) k.gaugeTo('g14', mv, 1, [[L(3, '@five', 0) - 100, 5]]); else if (mv && n === 6) k.gaugeTo('g14', mv, 5, [[L(6, '@keeps', 0) - 100, 1]]); else k.gaugeTo('g14', false, n >= 3 && n < 6 ? 5 : 1); }) }, 6);
  };

  // step 15: an empty log
  S[15] = function () {
    k.dir = 'log-report';
    var s = '', H = 218, page = function (x, name, o, now, off) { return part('<rect class="hl" x="' + (x - 7) + '" y="105" width="542" height="' + (H + 14) + '" rx="20"/><rect class="sheet" x="' + x + '" y="112" width="528" height="' + H + '" rx="14"/>' + k.head(x, 112, 528, 'log', name, '#EDF1F8'), KP(Object.assign({}, o, { now: now }))); };
    s += page(96, 'shop/access.log', { on: 0 }, ['4@requests']) + [['09:07:43', 'POST /api/cart/items', 201], ['09:07:54', 'POST /api/checkout', 200], ['09:08:06', 'POST /api/checkout', 500]].map(function (r, i) { return part('<text class="mono" xml:space="preserve" x="120" y="' + (194 + i * 32) + '" style="font-size:20px">' + r[0] + '  ' + r[1] + '</text><text class="mono" x="560" y="' + (194 + i * 32) + '" style="font-size:20px">' + r[2] + '</text>', KP({ on: 0, now: [] })); }).join('') + t.txt(120, 304, 'Requests: 238', { on: 0, now: [] }, { s: 'font-weight:650' });
    s += page(656, 'empty.log', { on: 1, wait: '@there' }, ['1@empty']) + t.txt(920, 222, 'No line in it', { on: 1, wait: '@empty' }, { a: 'middle', c: 'k' }) + t.txt(680, 304, 'Requests: 0', { on: 1, wait: '@empty' }, { s: 'font-weight:650' });
    s += part('<rect class="hl" x="650" y="342" width="540" height="72" rx="16"/><rect class="sheet" x="656" y="348" width="528" height="60" rx="12"/>' + text(690, 387, '0 errors in 0 requests', B), KP({ on: 2, now: ['2@zero'], wait: '@zero' })) + t.ok(1150, 378, { on: 2, off: '3@cannot', wait: '@perfect' }) + t.no(1150, 378, { on: 3, wait: '@cannot' }) + t.txt(1128, 387, 'Perfect?', { on: 2, off: '3@cannot', wait: '@perfect' }, { a: 'end', c: 'k' }) + t.txt(1128, 387, 'Not true', { on: 3, wait: '@cannot' }, { a: 'end', c: 'badt' });
    s += part('<rect class="hl" x="90" y="342" width="540" height="72" rx="16"/><rect class="sheet" x="96" y="348" width="528" height="60" rx="12"/>' + text(130, 387, 'The shop was open: a log has lines', B), KP({ on: 3, off: 4, now: ['3@open'], wait: '@open' })) + part('<rect class="hl" x="90" y="342" width="540" height="72" rx="16"/><rect class="sheet" x="96" y="348" width="528" height="60" rx="12"/>' + text(130, 387, 'So the script counts the requests too', B), KP({ on: 4, now: ['4@counts'], wait: 0 }));
    var y = function (i) { return 496 + i * 32; }; s += t.term(96, 428, 644, 222, 'Terminal', { on: 5, now: [], wait: 0 }) + t.cmd(108, y(0), 620, '$ touch empty.log', { on: 5, now: ['5@touch'], wait: '@makes' }) + t.cmd(108, y(1), 620, '$ uv run logsum.py empty.log', { on: 5, now: ['5@script'], wait: '@gives' }) + t.cmd(108, y(2), 620, 'logsum: no requests in empty.log', { on: 6, now: ['6@message'], wait: '@message' }, 0) + t.cmd(108, y(3), 620, '$ echo $?', { on: 6, now: [], wait: '@exit' }) + t.cmd(108, y(4), 620, '2', { on: 6, now: ['6@two'], wait: '@two' });
    s += CODES(780, 428, 404, { on: 5, wait: 0 }, [], [], ['6@two']) + t.tag('No requests read: no work done', 982, 584, { on: 6, now: ['6@no#2'], wait: '@did' });
    return { s: s, dy: -6 };
  };

  // step 16: the same numbers as JSON, and jq takes one
  S[16] = function () {
    k.dir = 'log-report';
    var s = '', y = function (i) { return 452 + i * 38; }, J = ['{', '  ' + D.p('"requests"') + ': ' + D.n('238') + ',', '  ' + D.p('"server_errors"') + ': ' + D.n('11') + ',', '  ' + D.p('"error_rate"') + ': ' + D.n('4.62'), '}'], RX = 660, jy = function (i) { return 188 + i * 32; };
    s += part('<rect class="hl" x="89" y="105" width="542" height="246" rx="20"/><rect class="sheet" x="96" y="112" width="528" height="232" rx="14"/>' + k.head(96, 112, 528, 'person', 'The report for a person', '#EDF1F8') + REPORT.slice(0, 4).map(function (q, i) { return '<text class="mono" xml:space="preserve" x="120" y="' + (202 + i * 36) + '" style="font-size:20px">' + q + '</text>'; }).join(''), KP({ on: 0, now: ['1@person', '2@sentence'] }));
    s += k.duoI('metric', RX, 112, 524, 'A program that draws a chart', 'It wants one number', { on: 1, off: '3@json', now: ['1@program'], wait: '@program' }, {}, { on: 1, off: '3@json', wait: '@one' }) + k.duo(RX, 232, 524, 'A sentence is hard to read for it', 'Words and spaces can change', { on: 2, off: '3@json', now: ['2@hard'], wait: '@hard' }, '#C07F6E', {}, { on: 2, off: '3@json', wait: '@change' });
    s += t.ide(RX, 112, 524, 232, 'JSON', { on: 3, now: ['3@json', '4@json'], wait: '@json' }, 'the report for a program'); J.forEach(function (q, i) { s += t.src(RX + 12, jy(i), 500, i + 1, q, { on: 3, now: i === 2 ? ['5@errors'] : [], wait: '@json' }); });
    s += part([0, 1, 2].map(function (i) { return '<rect class="own" x="' + (RX + 12 + 58 + 20) + '" y="' + (jy(i + 1) - 14) + '" width="' + [128, 188, 152][i] + '" height="29" rx="6" fill="none" stroke="#C77DBB" stroke-width="2"/>'; }).join(''), KP({ on: 3, off: 4, now: [], wait: '@name' })) + part([0, 1, 2].map(function (i) { return '<rect class="own" x="' + (RX + 12 + 58 + 20 + [144, 204, 168][i]) + '" y="' + (jy(i + 1) - 14) + '" width="' + [44, 32, 56][i] + '" height="29" rx="6" fill="none" stroke="#2AACB8" stroke-width="2"/>'; }).join(''), KP({ on: 3, off: 4, now: [], wait: '@value' }));
    s += t.txt(RX + 512, jy(2) + 7, 'name', { on: 3, off: 4, wait: '@name' }, { a: 'end', s: 'fill:#D79BCD;font-weight:650' }) + t.txt(RX + 512, jy(3) + 7, 'value', { on: 3, off: 4, wait: '@value' }, { a: 'end', s: 'fill:#56C6D0;font-weight:650' });
    // the command, and where its two texts go
    s += t.term(96, 372, 600, 244, 'Terminal', { on: 4, now: [], wait: 0 }) + t.cmd(108, y(0), 576, '$ uv run logsum.py shop/access.log \\', { on: 4, now: [], wait: '@option' }) + t.cmd(108, y(1), 576, '    --json | jq .server_errors', { on: 4, now: ['4@json', '5@jq'], wait: '@json' }) + t.cmd(108, y(2), 576, REPORT[4], { on: 5, now: ['6@message'], wait: '@eleven' }) + t.cmd(108, y(3), 576, '11', { on: 5, now: ['5@eleven'], wait: '@eleven' });
    var OUT = 'M800,440 H1014', ERR = 'M762,490 C762,580 800,582 880,582 H1040';
    s += k.pipe(OUT, k.OUT, { on: 5, now: [], wait: 0 }) + k.pipe(ERR, k.ERR, { on: 6, now: [], wait: '@message' });
    s += part('<rect class="hl" x="718" y="380" width="88" height="112" rx="18"/><rect class="sheet" x="724" y="386" width="76" height="100" rx="13"/>' + k.known('source', 762, 424, 46) + text(762, 474, 'logsum', { a: 'middle', s: 'font-size:20px;font-weight:600' }), KP({ on: 4, now: ['4@script'], wait: '@script' })) + part('<rect class="hl" x="1008" y="380" width="88" height="112" rx="18"/><rect class="sheet" x="1014" y="386" width="76" height="100" rx="13"/><text class="mono" x="1052" y="446" text-anchor="middle" style="font-size:28px;font-weight:700">jq</text>', KP({ on: 5, now: ['5@jq', '6@jq'], wait: 0 }));
    s += t.txt(908, 412, 'JSON', { on: 5, wait: 0 }, { a: 'middle', s: 'font-size:21px;font-weight:650' }) + t.ar('M1096,440 H1122', [1134, 440], { on: 5, now: [], wait: '@eleven' }, NAVY) + part('<text x="1162" y="454" text-anchor="middle" style="font-size:40px;font-weight:700;fill:#1F2A44">11</text>', KP({ on: 5, now: [], wait: '@eleven' }));
    s += part(label(1112, 582, 'Her screen'), { on: 6, now: ['6@screen'], wait: '@message', cls: 'keep' }) + t.txt(900, 552, 'The message', { on: 6, wait: '@message' }, { a: 'middle', s: 'font-size:21px;font-weight:650' });
    s += k.dot('m16a', k.OUT, 'json') + k.dot('m16b', k.OUT, 'json') + k.dot('m16c', k.ERR, 'message');
    return { s: s, dy: 6, go: each(6, function (n, mv) { ['a', 'b', 'c'].forEach(function (q) { k.see('m16' + q, 0); }); if (!mv) return; if (n === 5) k.along('m16a', OUT, mv, L(5, '@reads', 0) - 200, 800); if (n === 6) { k.along('m16b', OUT, mv, L(6, '@report', 0), 800); k.along('m16c', ERR, mv, L(6, '@message', 0) + 300, 1100); } }) };
  };
})();
