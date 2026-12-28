/* Steps 5 to 9: the clerk (one time), the exit code, the exception, and the three numbers of the team. */
(function () {
  var k = KIT, S = k.S, O = k.office, t = k.work, part = k.part, draw = k.draw, label = k.label, text = k.text, L = k.when, KP = t.KP, B = t.B, NAVY = k.NAVY, C = k.COL, D = k.tokd, E = 'cubic-bezier(.45,0,.2,1)', OK = '#2F7D55', RED = '#A03E28';
  var each = function (n, f) { var go = {}, i; for (i = 0; i <= n; i++) (function (j) { go[j] = function (mv) { f(j, mv); }; })(i); return go; }, G = each;
  var CLERK = { who: 'bank', nr: 1, flip: 1 }, YOU = { who: 'cu10' }, WORKER = { who: 'bank', nr: 4, flip: 1 }, QUEUE = ['cu3', 'cu12', 'cu18'];
  var A = [30, 16], CAB = [-34, 2], ME = [34, -50], SH = [22, -11, 37], name = function (s, u, v, dy, o, dx) { var p = O.at(u, v); return part(label(p[0] + (dx || 0), p[1] + dy, s), KP(o)); };
  // the second office at the right, below the paper
  var NX = 992, NY = 526, NF = 1.5, nat = function (u, v, z) { var q = PRO.Q(0, 0, u, v, z || 0); return [NX + NF * q[0], NY + NF * q[1]]; };
  var next = function (id, o, now, qnow) {
    var w = nat(20, 24), d = nat(20, 6), s = part(k.under(NX, NY, 78, 46, NF) + draw('D15Next', NX, NY, NF) + draw('Figure', w[0], w[1], NF, WORKER) + draw('D15Desk', d[0], d[1], NF), KP(Object.assign({}, o, { now: now })));
    s += part(label(1118, 344, 'Next office'), KP(Object.assign({}, o, { now: now })));
    return s + part([[-52, -14], [-24, -18], [4, -22]].map(function (q, i) { var p = nat(q[0], q[1]); return k.halo(p[0], p[1], 34, 15) + draw('Figure', p[0], p[1], NF, { who: QUEUE[i] }); }).join(''), KP(Object.assign({}, o, { now: qnow || [], wait: o.wait2 === undefined ? o.wait : o.wait2 })));
  };

  // step 5: the form, the paper, the words, the stamp, the next office
  S[5] = function () {
    var s = '', PX = 800, PW = 384, foot = O.at(SH[0] + 4, SH[1] - 3, SH[2]);
    s += O.room({ on: 0 }) + O.cabinet({ on: 0, now: [] }, {}) + O.cabinet({ on: 2, now: [], wait: '@cabinet' }, { open: 1, full: 1 });
    s += O.person('o5c', CLERK, A[0], A[1], { on: 0, now: ['1@clerk', '3@clerk'] }) + O.counter({ on: 0, now: [] });
    s += name('Clerk', A[0], A[1], -176, { on: 1, off: '2@clerk', now: ['1@clerk'], wait: '@clerk' }, 60) + name('Counter', 44, -22, 34, { on: 1, off: 2, now: ['1@counter'], wait: '@counter' }, -40);
    s += O.person('o5y', YOU, ME[0], ME[1], { on: 2, now: ['2@fill', '5@next'], wait: 0 }) + name('You', ME[0], ME[1], 34, { on: 2, now: ['2@you'], wait: 0 });
    s += O.thing('o5f', 'D15Sheet', SH[0] - 4, SH[1], SH[2], { on: 2, off: 3, wait: '@form' }, { kind: 'form' }) + O.thing('o5a', 'D15Sheet', SH[0], SH[1], SH[2], { on: 3, wait: 0 }, { kind: 'answer' }) + O.thing('o5s', 'D15Stamp', 68, -11, 39.4, { on: 0 });
    s += part('<g id="o5m">' + draw('D15Sheet', O.at(SH[0], SH[1], SH[2])[0], O.at(SH[0], SH[1], SH[2])[1], O.F, { kind: 'answer', stamp: 1 }) + '</g>', KP({ on: 4, now: [], wait: '@stamp+360' }));
    s += part(k.bubble(O.at(A[0], A[1])[0] - 10, O.at(A[0], A[1])[1] - 236, 'One line is not clear!', O.at(A[0], A[1])[0] + 4), { on: 3, off: 4, now: ['3@tells'], wait: '@wrong' });
    // the paper, large: first the form, then the answer
    s += k.bigPaper(PX, 112, PW, 178, 'Your form', { on: 2, off: 3, now: ['2@form'], wait: '@form' }) + [['Name', 'You'], ['Question', 'My house number']].map(function (q, i) { return part(text(PX + 24, 208 + i * 42, q[0], { c: 'k' }) + text(PX + PW - 24, 208 + i * 42, q[1], { a: 'end', s: 'font-weight:650' }), KP({ on: 2, off: 3, now: [], wait: L(2, '@form', 0) + 200 + i * 260 })); }).join('');
    s += k.bigPaper(PX, 112, PW, 178, 'The paper with the answer', { on: 3, now: ['3@paper'], wait: '@paper' }) + part(text(PX + 24, 218, 'House number', { c: 'k' }) + '<text x="' + (PX + 24) + '" y="264" style="font-size:38px;font-weight:700;fill:#1F2A44">14</text>', KP({ on: 3, now: [], wait: '@answer' }));
    s += k.stampMark(PX + PW - 90, 242, 'DONE', OK, { on: 4, wait: '@done' }) + k.stampMark(PX + 102, 338, 'DONE', OK, { on: 4, off: 5, wait: '@done' }) + part(text(PX + 192, 347, 'or', { a: 'middle' }), KP({ on: 4, off: 5, wait: '@or' })) + k.stampMark(PX + 294, 338, 'REFUSED', RED, { on: 4, off: 5, wait: '@refused' });
    s += next('o5n', { on: 5, wait: 0 }, ['5@next'], ['5@queue']) + part(label(1080, 624, 'Looks only at the stamp'), KP({ on: 5, now: ['5@stamp'], wait: '@only' })) + k.ring(PX + PW - 152, 214, 124, 56, 8, { on: 5, wait: '@stamp' });
    var W1 = O.to(A[0], A[1], CAB[0], CAB[1]), out = O.to(SH[0] - 4, SH[1], ME[0] - 4, ME[1] + 6, SH[2], 46), back = O.to(SH[0], SH[1], A[0] - 6, A[1] - 4, SH[2], 46), up = [foot[0] - O.at(68, -11, 39.4)[0], foot[1] - O.at(68, -11, 39.4)[1]], hi = [up[0], up[1] - 60];
    return { s: s, dy: 0, go: G(5, function (n, mv) {
      k.fly('o5c', false, [[0, n === 2 ? W1 : [0, 0], 1]]); k.fly('o5y', false, [[0, [0, 0], 1]]); k.fly('o5f', false, [[0, [0, 0], 1]]); k.fly('o5a', false, [[0, [0, 0], n < 4 ? 1 : 0]]); k.fly('o5s', false, [[0, [0, 0], 1]]); k.see('o5m', n === 4 || !n); if (!mv) return; var u;
      if (n === 2) { u = L(2, '@form', 0); k.fly('o5f', mv, [[0, out, 0], [u - 260, out, 0], [u - 120, out, 1, E], [u + 460, [0, 0], 1]]); u = L(2, '@clerk', 0); k.fly('o5c', mv, [[0, [0, 0], 1], [u, [0, 0], 1, E], [u + 900, W1, 1]]); }
      if (n === 3) { k.fly('o5c', mv, [[0, W1, 1], [80, W1, 1, E], [900, [0, 0], 1]]); k.fly('o5a', mv, [[0, back, 0], [900, back, 0], [1000, back, 1, E], [1500, [0, 0], 1]]); }
      if (n === 4) { u = L(4, '@stamp', 0) - 460; k.fly('o5s', mv, [[0, [0, 0], 1], [u, [0, 0], 1, E], [u + 460, hi, 1, 'ease-in'], [u + 680, up, 1], [u + 860, up, 1, E], [u + 1120, hi, 1, E], [u + 1620, [0, 0], 1]]); k.fly('o5a', mv, [[0, [0, 0], 1], [u + 900, [0, 0], 1], [u + 960, [0, 0], 0]]); }
      if (n === 5) { var g = O.to(SH[0], SH[1], ME[0] - 4, ME[1] + 6, SH[2], 46); k.fly('o5m', mv, [[0, [0, 0], 1], [100, [0, 0], 1, E], [800, g, 1], [1100, g, 0]]); } }) };
  };

  // step 6: the empty drawer, the wrong stamp, and a script that never asks
  S[6] = function () {
    var s = '', PX = 800, PW = 384, foot = O.at(SH[0] + 4, SH[1] - 3, SH[2]), cl = O.at(CAB[0], CAB[1]);
    s += O.room({ on: 0 }) + O.cabinet({ on: 0, now: [] }, {}) + O.cabinet({ on: 1, now: [], wait: '@drawer' }, { open: 1 });
    s += O.person('o6c', CLERK, A[0], A[1], { on: 0, now: ['1@clerk', '2@clerk', '4@clerk'] }) + O.counter({ on: 0, now: [] }) + O.person('o6y', YOU, ME[0], ME[1], { on: 0, now: [] });
    s += part(label(292, 624, 'The drawer is empty', O.at(-64, 6, 34)), KP({ on: 1, off: '4@good', now: ['1@empty'], wait: '@empty' }));
    s += O.thing('o6a', 'D15Sheet', SH[0], SH[1], SH[2], { on: 2, wait: 0 }, { kind: 'answer', stamp: 1 }) + O.thing('o6s', 'D15Stamp', 68, -11, 39.4, { on: 0 });
    s += k.bigPaper(PX, 112, PW, 178, 'Your form', { on: 0, off: 2, now: [] }) + [['Name', 'You'], ['Question', 'My house number']].map(function (q, i) { return part(text(PX + 24, 208 + i * 42, q[0], { c: 'k' }) + text(PX + PW - 24, 208 + i * 42, q[1], { a: 'end', s: 'font-weight:650' }), KP({ on: 0, off: 2, now: [] })); }).join('');
    s += k.bigPaper(PX, 112, PW, 178, 'The paper with the answer', { on: 2, now: ['2@writes'], wait: 0 }) + part(text(PX + 24, 218, 'House number', { c: 'k' }) + '<text x="' + (PX + 24) + '" y="266" style="font-size:42px;font-weight:700;fill:' + RED + '">0</text>', KP({ on: 2, now: [], wait: '@zero' })) + k.stampMark(PX + PW - 90, 242, 'DONE', OK, { on: 2, wait: '@done' });
    s += next('o6n', { on: 3, off: 4, wait: 0 }, ['3@office'], []) + part('<g id="o6p">' + k.known('document', 0, 0, 44) + '</g>', KP({ on: 3, off: 4, now: [], wait: 0 })) + part(label(1080, 624, 'Nobody asks a question'), KP({ on: 3, off: 4, now: ['3@nobody'], wait: '@nobody' }));
    // the clerk who asks, and the script that never asks
    s += part(k.bubble(O.at(A[0], A[1])[0] + 4, O.at(A[0], A[1])[1] - 236, 'Which house do you mean?', O.at(A[0], A[1])[0] + 4), { on: 4, off: '4@script', now: ['4@asks'], wait: '@asks' });
    s += k.duo(PX, 336, PW, 'A good clerk', 'Asks when it is not clear', { on: 4, now: ['4@clerk'], wait: '@good' }, C.OK[1], {}, { on: 4, wait: '@asks' }) + k.duoI('source', PX, 450, PW, 'A script', 'Never asks', { on: 4, now: ['4@script'], wait: '@script' }, {}, { on: 4, wait: '@never' });
    s += t.tag('The code must say what a failure is', PX + PW / 2, 590, { on: 5, now: ['5@failure'], wait: '@code' });
    var W1 = O.to(A[0], A[1], CAB[0], CAB[1]), up = [foot[0] - O.at(68, -11, 39.4)[0], foot[1] - O.at(68, -11, 39.4)[1]], hi = [up[0], up[1] - 60], back = O.to(SH[0], SH[1], A[0] - 6, A[1] - 4, SH[2], 46), T = nat(6, 0, 46), F0 = [PX + 60, 330];
    return { s: s, dy: 0, go: G(5, function (n, mv) {
      k.fly('o6c', false, [[0, n === 1 ? W1 : [0, 0], 1]]); k.fly('o6s', false, [[0, [0, 0], 1]]); k.fly('o6a', false, [[0, [0, 0], n < 3 ? 1 : 0]]); k.fly('o6p', false, [[0, T, 1]]); if (!mv) return; var u;
      if (n === 1) { u = L(1, '@day', 0); k.fly('o6c', mv, [[0, [0, 0], 1], [u, [0, 0], 1, E], [u + 800, W1, 1]]); }
      if (n === 2) { k.fly('o6c', mv, [[0, W1, 1], [60, W1, 1, E], [860, [0, 0], 1]]); k.fly('o6a', mv, [[0, back, 0], [860, back, 0], [960, back, 1, E], [1400, [0, 0], 1]]); u = L(2, '@stamps', 0) - 300; k.fly('o6s', mv, [[0, [0, 0], 1], [u, [0, 0], 1, E], [u + 460, hi, 1, 'ease-in'], [u + 680, up, 1], [u + 860, up, 1, E], [u + 1120, hi, 1, E], [u + 1500, [0, 0], 1]]); }
      if (n === 3) { u = L(3, '@office', 0); k.fly('o6p', mv, [[0, F0, 0], [u, F0, 0], [u + 140, F0, 1, E], [u + 1000, T, 1]]); } }) };
  };

  // step 7: the number that each program gives back, how to see it, and who reads it
  S[7] = function () {
    k.dir = 'log-report';
    var s = '', y = function (i) { return 392 + i * 36; }, RX = 640, RW = 544, fl = k.file(110, 142, 'logsum.py', { on: 0, now: ['1@script', '2@program'] }, { w: 196 });
    s += fl.s + t.ar('M314,168 H402', [414, 168], { on: 1, now: ['2@gives'], wait: '@stamp' }, NAVY) + k.stampMark(478, 168, 'DONE', OK, { on: 1, off: '1@exit', wait: '@stamp' }, .95) + k.exit(478, 168, 0, { on: 1, now: ['1@exit', '2@number'], wait: '@exit' }, { z: 76, cap: 'Exit code' });
    s += t.txt(110, 230, 'The program ends', { on: 2, wait: '@ends' }, { c: 'k' }) + t.txt(110, 262, 'and gives back one number', { on: 2, wait: '@ends' }, { c: 'k' });
    // good and wrong
    s += part('<rect class="hl" x="' + (RX - 6) + '" y="106" width="174" height="172" rx="18"/><rect class="sheet" x="' + RX + '" y="112" width="162" height="160" rx="14"/>' + text(RX + 81, 252, 'Success', { a: 'middle', s: 'font-weight:650;fill:#2B6B49' }), KP({ on: 3, now: ['3@zero'], wait: '@zero' })) + k.exit(RX + 81, 176, 0, { on: 3, now: [], wait: '@zero' });
    s += part('<rect class="hl" x="' + (RX + 176) + '" y="106" width="374" height="172" rx="18"/><rect class="sheet" x="' + (RX + 182) + '" y="112" width="362" height="160" rx="14"/>' + text(RX + 363, 252, 'Something went wrong', { a: 'middle', s: 'font-weight:650;fill:#8E4636' }), KP({ on: 3, now: ['3@wrong'], wait: '@each' })) + [1, 2, 127].map(function (n, i) { return k.exit(RX + 242 + i * 110 + (i === 2 ? 14 : 0), 176, n, { on: 3, now: [], wait: L(3, '@other', 0) + i * 220 }); }).join('');
    // the terminal keeps the number
    s += t.term(96, 312, 500, 222, 'Terminal', { on: 4, now: [], wait: 0 }) + t.cmd(108, y(0), 476, '$ uv run logsum.py', { on: 4, now: [], wait: 0 }) + t.cmd(108, y(1), 476, 'server errors: 0', { on: 4, now: [], wait: 0 }) + t.typ('c7a', 108, y(2), 476, '$ echo $?', { on: 4, now: ['4@echo'], wait: '@keeps' }, L(4, '@asks', 0), 48) + t.cmd(108, y(3), 476, '0', { on: 5, now: ['5@zero'], wait: '@gave' });
    // the pipeline reads only this number
    s += k.run(RX, 312, RW, 222, 'fjord-shop / log-report', 'A pipeline', { on: 6, now: ['6@pipeline'], wait: 0 });
    s += k.runStep(RX + 12, 408, RW - 24, 'Error report', 'wait', { on: 6, off: '6@zero', now: [], wait: 0 }) + k.runStep(RX + 12, 408, RW - 24, 'Error report', 'ok', { on: 6, now: ['6@green'], wait: '@zero' }) + k.runStep(RX + 12, 476, RW - 24, 'Tests', 'wait', { on: 6, off: '6@other', now: [], wait: 0 }) + k.runStep(RX + 12, 476, RW - 24, 'Tests', 'bad', { on: 6, now: ['6@red'], wait: '@other' });
    s += k.exit(RX + RW - 50, 408, 0, { on: 6, now: [], wait: '@zero' }, { z: 44 }) + k.exit(RX + RW - 50, 476, 2, { on: 6, now: [], wait: '@other' }, { z: 44 });
    [['pipeline', 'Pipeline', '@pipeline'], ['schedule', 'Timed job', '@timed'], ['container', 'Container that stops', '@container']].forEach(function (q, i) { var x = [96, 444, 792][i], w = [320, 320, 392][i]; s += part('<rect class="hl" x="' + (x - 6) + '" y="554" width="' + (w + 12) + '" height="80" rx="16"/><rect class="sheet" x="' + x + '" y="560" width="' + w + '" height="68" rx="12"/>' + k.known(q[0], x + 40, 594, 42) + text(x + 76, 602, q[1], B), KP({ on: 7, now: ['7' + q[2]], wait: q[2] })); });
    return k.typed({ s: s, dy: 0 }, 7);
  };

  // step 8: Python writes an exception, and the step is red
  S[8] = function () {
    k.dir = 'log-report';
    var s = '', X = 96, W = 700, y = function (i) { return 186 + i * 32; }, ty = function (i) { return 460 + i * 34; }, RX = 836, RW = 348;
    s += t.ide(X, 112, W, 354, 'logsum.py', { on: 0, off: '2@starts', now: [] });
    k.SILENT.forEach(function (q, i) { var cut = i === 1 || i > 5 && i < 8; s += t.src(X + 12, y(i), W - 24, i + 1, cut ? q : q, { on: 0, off: cut ? '1@takes' : '2@starts', now: cut ? ['1@hides'] : [] }); if (cut) s += t.src(X + 12, y(i), W - 24, 0, '    ' + q, { on: 1, off: '2@starts', now: [], wait: ['@try', '@except', '@pass'][i === 1 ? 0 : i - 6] }, 'del'); });
    s += t.ide(X, 112, W, 266, 'logsum.py', { on: 2, now: [], wait: '@starts' }); k.CRASH.forEach(function (q, i) { s += t.src(X + 12, y(i), W - 24, i + 1, q, { on: 2, now: i === 1 ? ['2@line', '3@place'] : [], wait: '@starts' }, i === 1 ? 'bad' : ''); });
    s += t.term(X, 390, W, 236, 'Terminal', { on: 2, now: [], wait: '@starts' }) + t.cmd(X + 12, ty(0), W - 24, '$ uv run logsum.py', { on: 2, now: [], wait: '@starts' });
    s += t.cmd(X + 12, ty(1), W - 24, '  File "logsum.py", line 2, in &lt;module&gt;', { on: 3, now: ['3@place'], wait: '@writes' }, 1) + t.cmd(X + 12, ty(2), W - 24, 'FileNotFoundError: [Errno 2] No such file or directory', { on: 3, now: ['3@name', '4@name'], wait: '@writes' }, 1);
    s += t.cmd(X + 12, ty(3), W - 24, '$ echo $?', { on: 5, now: ['5@exit'], wait: 0 }) + t.cmd(X + 12, ty(4), W - 24, '1', { on: 5, now: ['5@one'], wait: '@now' });
    s += k.duo(RX, 112, RW, 'What does Python do', 'when nobody hides it?', { on: 0, off: '2@stops', now: ['1@what'] }, C.BLUE[1]);
    s += t.tag('Python stops here', RX + 130, y(1), { on: 2, off: 3, now: ['2@stops'], wait: '@stops' }) + t.ar('M' + (RX - 2) + ',' + y(1) + ' H' + (X + W + 20), [X + W + 8, y(1)], { on: 2, off: 3, now: [], wait: '@stops' }, '#B4553F', { a: 180 });
    s += k.duo(RX, 112, RW, 'An exception', 'Its name and its place', { on: 3, now: ['3@exception'], wait: '@exception' }, C.BLUE[1], {}, { on: 3, wait: '@name' }) + k.duo(RX, 226, RW, 'FileNotFoundError', 'The file is not there', { on: 4, now: ['4@name'], wait: 0 }, '#C07F6E', {}, { on: 4, wait: '@file' });
    s += part('<rect class="hl" x="' + (RX - 6) + '" y="334" width="' + (RW + 12) + '" height="110" rx="16"/><rect class="sheet" x="' + RX + '" y="340" width="' + RW + '" height="98" rx="12"/>' + text(RX + 104, 380, 'Exit code', B) + text(RX + 104, 414, 'The step is red', { c: 'k' }), KP({ on: 5, now: ['5@one', '5@red'], wait: '@one' })) + k.exit(RX + 54, 389, 1, { on: 5, now: [], wait: '@one' }, { z: 60 });
    s += t.tag('Better than a wrong zero', RX + RW / 2, 474, { on: 6, now: ['6@better'], wait: '@better' });
    s += k.duo(RX, 520, RW, 'This is for a programmer', 'Others need one clear line', { on: 7, now: ['7@programmer'], wait: '@programmer' }, '#C07F6E', {}, { on: 7, wait: '@needs' });
    return { s: s, dy: 0 };
  };

  // step 9: three numbers, and who acts
  S[9] = function () {
    var s = '', Y = 218, H = 300, W = 344, R = [['The shop is good', 'The script read the log', 'Nobody must act', 0], ['Too many errors', 'The script read the log', 'Look at the shop', 'shop'], ['No work done', 'A wrong file or option', 'Look at the script', 'source']], w = [['@zero', '@read', '@good'], ['@one', '@read', '@many'], ['@two', '@file', '@no']];
    ['Helen', 'Max', 'Olivia'].forEach(function (q, i) { s += t.who(q, 136 + i * 78, 194, .72, { on: 0, now: ['1@team'] }, {}, 0); });
    s += t.txt(356, 154, 'One number can say more than good or bad', { on: 0, now: [] }, { s: 'font-weight:650' }) + t.txt(356, 186, 'The team agrees on three', { on: 1, wait: '@agrees' }, { c: 'k' });
    R.forEach(function (r, i) { var x = 96 + i * (W + 28), b = i + 2;
      s += part('<rect class="own" x="' + x + '" y="' + Y + '" width="' + W + '" height="' + H + '" rx="18" fill="none" stroke="#B4C3DD" stroke-width="1.8" stroke-dasharray="9 8"/>', KP({ on: 1, off: b + w[i][0], now: [], wait: L(1, '@three', 0) + i * 160 }));
      s += part('<rect class="hl" x="' + (x - 7) + '" y="' + (Y - 7) + '" width="' + (W + 14) + '" height="' + (H + 14) + '" rx="24"/><rect class="sheet" x="' + x + '" y="' + Y + '" width="' + W + '" height="' + H + '" rx="18"/>', KP({ on: b, now: [b].concat(i ? ['5' + ['', '@one', '@two'][i]] : []), wait: w[i][0] })) + k.exit(x + W / 2, Y + 74, i, { on: b, now: [], wait: w[i][0] }, { z: 100 });
      s += t.txt(x + W / 2, Y + 176, r[0], { on: b, wait: w[i][2] }, { a: 'middle', s: 'font-size:26px;font-weight:650' }) + t.txt(x + W / 2, Y + 212, r[1], { on: b, wait: w[i][1] }, { a: 'middle', c: 'k' });
      if (i) s += part('<path class="rule" d="M' + (x + 24) + ',' + (Y + 234) + ' H' + (x + W - 24) + '"/>' + k.known(r[3], x + 62, Y + 268, 40) + text(x + 94, Y + 276, r[2], B), KP({ on: 5, now: [], wait: ['', '@look', '@look#2'][i] })); else s += part('<path class="rule" d="M' + (x + 24) + ',' + (Y + 234) + ' H' + (x + W - 24) + '"/>' + text(x + W / 2, Y + 276, r[2], { a: 'middle', c: 'k' }), KP({ on: 5, now: [], wait: 0 })); });
    s += t.tag('The right person starts at the right place', 640, 578, { on: 6, now: ['6@right'], wait: '@right' });
    return { s: s, dy: 4 };
  };
})();
