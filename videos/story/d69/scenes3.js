/* Steps 9 to 13: the ten alarms as text and as cards, the answers of Max, the rule of the time, one group, and the hidden alarm. The ten cards stay the same until step 17: they only move. All output is real (redo/brief/runs/d69/film.log). */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, text = k.text, L = k.when, KP = t.KP, W = k.watch, A = k.al, D = A.D, BLUE = '#2F6FD8', BAD = '#B4553F', CX = 88, CY = 176;
  var ed = function (n) { return { on: n || 0 }; };
  var small = k.d69small = function (x, y, s, o, a, c) { return part(text(x, y, s, { a: a, s: 'font-size:21px;font-weight:600' + (c ? ';fill:' + c : '') }), KP(Object.assign({ now: [] }, o))); };
  k.alarmsAt = [CX, CY];

  S[9] = function () {
    k.dir = 'alarm-storm'; var s = '', TX = 80, TW = 592, y = function (i) { return 172 + i * 44; }, X = 696, w = 480, i;
    s += t.term(TX, 98, TW, 548, 'Terminal', { on: 0, now: [] }) + t.cmd(TX + 12, y(0), TW - 24, '$ cat ten.csv', { on: 1, now: [], wait: 0 });
    A.TEN.forEach(function (q, i) { s += t.cmd(TX + 12, y(i + 1), TW - 24, q[0] + ',' + q[1], { on: 2, now: i ? [] : ['3@line', '5@first'], wait: L(2, '@ten', 0) + i * 170 }); });
    s += t.who('Max', X + 50, 160, 1, { on: 0, off: 5, now: ['1@max'] }) + D(X + 140, 98, 340, 'First by hand', 'Then the script', 1, '@first', '', { off: 5 });
    s += part('<rect class="sheet" x="' + X + '" y="244" width="' + w + '" height="164" rx="14"/>', KP({ on: 2, off: 5, now: [], wait: 0 })) + k.grid(X + 25, 257, 32, 300, 14, '#C3D1E8', { on: 2, off: 5, now: [], wait: 0 });
    s += k.grid(X + 25, 257, 32, 300, 14, '#2F6FD8', { on: 2, off: 5, now: [], wait: '@ten' }, { pick: [0, 2, 62, 68, 97, 117, 140, 158, 163, 186] });
    var a = k.anatomy(X, 450, [['01:40:02', 'The time', { on: 3, off: 5, now: ['3@time'], wait: '@alarm' }, '#46536C', { on: 3, off: 5, wait: '@time' }], [',', '', { on: 3, off: 5, now: ['3@comma'], wait: '@alarm' }, '#2F6FD8'], ['web-17 does not answer', 'The text', { on: 3, off: 5, now: ['3@text'], wait: '@alarm' }, '#46536C', { on: 3, off: 5, wait: '@text' }]], { z: 20, gap: 3 }); s += a.s;
    s += D(X, 552, w, 'A CSV file', 'Comma-separated values', 4, '@csv', '', { off: 5, icon: 'document', w2: '@comma' });
    A.TEN.forEach(function (q, i) { s += A.card('p9c' + i, i, X, y(i + 1) - 20, { on: 5, now: i ? [] : ['5@first'], wait: i ? L(5, '@after', 0) + i * 90 : 0 }); });
    s += D(X, 86, w, 'web-17', 'One server in rack-7', 6, 0, '', { icon: 'node', w2: '@rack' }) + part('<rect class="own" x="' + (X + 113) + '" y="201" width="68" height="30" rx="8" fill="none" stroke="' + BLUE + '" stroke-width="3.4"/>', KP({ on: 6, now: [], wait: '@name' }));
    return { s: s, dy: 0 };
  };

  S[10] = function () {
    var s = '', KX = 600, FX = 956, i, c = A.TEN.map(function (q) { return q[2]; });
    s += small(CX + 8, 156, 'The alarm', { on: 0 }) + small(KX + 8, 156, 'The cause', { on: 0, off: '4@second' });
    s += A.column('p10c', CX, CY, function (i) { return { on: 0, now: ['2@' + { box: 'seven', certificate: 'two', bank: 'one' }[c[i]]] }; }, { edge: function (i) { return { on: 1, wait: L(1, '@writes', 0) + i * 200 }; } });
    s += part('<g class="own"><rect x="' + FX + '" y="112" width="228" height="520" rx="14" fill="#fff" stroke="#8DA3C4" stroke-width="2"/></g>' + k.known('document', FX + 30, 142, 32) + text(FX + 54, 150, 'ten-causes.csv', { s: 'font-size:21px;font-weight:650' }), KP({ on: 4, now: [], wait: '@second' }));
    A.TEN.forEach(function (q, i) { s += '<g id="p10k' + i + '">' + A.cause(KX, CY + i * 44, i, { on: 1, now: [], wait: L(1, '@writes', 0) + i * 200 }) + '</g>'; });
    s += t.who('Max', 846, 172, 1, { on: 0, off: 4, now: ['1@max'] }) + D(936, 118, 248, 'Max knows it', 'From the night', 1, '@knows', '', { off: 4 });
    [['7', 'The box', '@seven', A.C.box], ['2', 'The certificate', '@two', A.C.certificate], ['1', 'The bank', '@one', A.C.bank]].forEach(function (q, i) { var y = 258 + i * 92; s += part(A.hl(796, y, 388, 82, 18) + '<rect class="sheet" x="796" y="' + y + '" width="388" height="82" rx="14"/><g class="own"><rect x="814" y="' + (y + 16) + '" width="50" height="50" rx="12" fill="' + q[3] + '"/><text x="839" y="' + (y + 52) + '" text-anchor="middle" style="font-size:31px;font-weight:700;fill:#fff">' + q[0] + '</text></g>' + text(884, y + 50, q[1], { s: 'font-size:25px;font-weight:650' }), KP({ on: 2, off: 4, now: ['2' + q[2]], wait: q[2] })); });
    s += D(796, 536, 388, 'Correct: three groups', 'One for each cause', 3, '@three', 'good', { off: 4 });
    s += D(604, 112, 296, 'group.py', 'The rules', 4, '@rules', '', { icon: 'python' }) + part('<path class="own" d="M928,112 V632" stroke="#5F6F8C" stroke-width="4" stroke-dasharray="12 9" stroke-linecap="round"/>' + text(752, 248, 'It does not see the answers', { a: 'middle', s: 'font-size:21px;font-weight:600' }), KP({ on: 4, now: [], wait: '@not' }));
    s += D(604, 290, 296, 'Like a teacher', 'Paper with the answers', 5, '@paper', '') + D(604, 410, 296, '1. Make groups', 'group.py', 6, '@first', 'blue') + D(604, 530, 296, '2. Find mistakes', 'ten-causes.csv', 6, '@file', 'blue', { w2: '@shows' });
    return { s: s, dy: 0, go: A.ev(6, function (n, mv) { A.move('p10c', mv && n === 1, A.zero.map(function () { return n === 1 ? [608, 20] : [0, 0]; }), A.zero, 0, 0, 600);
      A.TEN.forEach(function (_, i) { var d = [FX + 39 - KX, 0]; if (n === 4 && mv) { var a = L(4, '@second', 0) + 250 + i * 40; k.fly('p10k' + i, mv, [[0, [0, 0], 1], [a, [0, 0], 1, 'cubic-bezier(.45,0,.2,1)'], [a + 700, d, 1]]); } else k.fly('p10k' + i, false, [[0, n >= 4 ? d : [0, 0], 1]]); }); }) };
  };

  S[11] = function () {
    var s = '', Y = 392, B = [[220, '10:00:00', '@ten'], [400, '10:00:20', '@twenty'], [1010, '10:05:00', '@five']];
    s += D(96, 104, 520, 'Two alarms', 'What can a script see?', 0, 0, '', { off: 6, now: ['1@alarms'] }) + D(664, 104, 520, 'First, their times', 'When did each one come?', 1, '@times', '', { icon: 'schedule', off: 2 }) + D(664, 104, 520, 'One fault, many alarms', 'Quickly, one after the other', 2, 0, '', { off: 6, w2: '@quickly' });
    s += A.frame(150, 250, 320, 230, 'Group 1', { on: 4, now: ['4@same'], wait: '@same' }) + A.frame(890, 250, 240, 230, 'Group 2', { on: 5, now: ['5@new'], wait: '@new' });
    s += part('<path class="own" d="M130,' + Y + ' H690 M720,' + Y + ' H1160" stroke="#5F6F8C" stroke-width="3" stroke-linecap="round"/><path class="own" d="M684,' + (Y + 13) + ' l12,-26 M714,' + (Y + 13) + ' l12,-26" stroke="#5F6F8C" stroke-width="3" stroke-linecap="round"/>', KP({ on: 0, now: [] })) + [220, 400].map(function (x) { return part('<g class="own">' + W.bellD(x, Y - 50, 52, '#8DA3C4') + '</g>' + text(x, Y + 46, 'time?', { a: 'middle', c: 'k', s: 'font-size:24px;font-weight:600' }), KP({ on: 1, off: 2, now: [], wait: '@two' })); }).join('') + small(1184, 520, 'Example times', { on: 3, wait: '@three' }, 'end', '#5F6F8C');
    s += '<g>' + [0, 1, 2, 3, 4].map(function (i) { return part('<g class="own">' + W.bellD(230 + i * 48, Y - 46, 40, '#8DA3C4') + '</g>', KP({ on: 2, off: 3, now: [], wait: L(2, '@many', 0) + i * 170 })); }).join('') + '</g>';
    B.forEach(function (q) { s += part('<g class="own"><circle cx="' + q[0] + '" cy="' + Y + '" r="8" fill="#46536C"/>' + W.bellD(q[0], Y - 50, 52, '#46536C') + '</g>' + text(q[0], Y + 46, q[1], { a: 'middle', s: 'font-size:24px;font-weight:650' }), KP({ on: 3, now: [], wait: q[2] })); });
    s += small(310, Y - 34, '20 s', { on: 4, wait: '@near' }, 'middle', '#1F5B3E') + part('<path class="own" d="M' + 262 + ',' + (Y - 22) + ' H' + 358 + '" stroke="#3F8F5F" stroke-width="4" stroke-linecap="round"/>', KP({ on: 4, now: [], wait: '@near' }));
    s += part('<path class="own" d="M478,' + (Y - 64) + ' H882" stroke="' + BLUE + '" stroke-width="3.4" stroke-linecap="round"/>' + text(680, Y - 78, '280 seconds: much later', { a: 'middle', s: 'font-size:23px;font-weight:650' }), KP({ on: 5, now: [], wait: '@later' }));
    s += part(A.hl(96, 104, 1088, 100, 20) + '<g class="own"><rect x="96" y="104" width="1088" height="100" rx="16" fill="#E4EDFB" stroke="#4F7FCB" stroke-width="2.4"/></g>' + text(640, 166, 'Less than 60 seconds after the last one: the same group', { a: 'middle', s: 'font-size:32px;font-weight:650' }), KP({ on: 6, now: ['6@sixty'], wait: '@limit' }));
    s += D(96, 544, 520, '20 is less than 60', 'The same group', 6, '@sixty', 'good', { off: 7 }) + D(664, 544, 520, '280 is more than 60', 'A new group', 6, '@seconds', 'blue', { off: 7 }) + D(96, 544, 1088, 'Why 60 seconds?', 'In one minute, each check asks at least one time', 7, 0, '', { icon: 'schedule', w2: '@minute' });
    return { s: s, dy: 0 };
  };

  // the terminal at the right of the cards: X, width; its lines. T(i) = the middle of line i
  var TX = 638, TW = 550, T0 = 172, TP = 32; k.d69term = { X: TX, W: TW, y: function (i) { return T0 + i * TP; }, box: function (n, o) { return t.term(TX, 98, TW, 76 + n * TP + 4, 'Terminal', o || { on: 0, now: [] }); }, line: function (i, q, o, bad) { return t.cmd(TX + 12, T0 + i * TP, TW - 24, q, o, bad); } };
  var TT = k.d69term;

  S[12] = function () {
    k.dir = 'alarm-storm'; var s = '';
    s += A.frame(CX - 12, CY - 46, 520, 498, 'web-17 does not answer', { on: 4, now: ['4@one'], wait: '@one' }, '', '10');
    s += small(CX + 480, 112, 'Color: the true cause, only for you', { on: 0 }, 'end', '#5F6F8C');
    s += A.column('p12c', CX, CY, function (i) { return { on: 0, now: A.TEN[i][2] === 'box' ? [] : ['5@three'] }; }, { edge: { on: 0 } });
    s += TT.box(5) + t.typ('c12a', TX + 12, TT.y(0), TW - 24, '$ python3 group.py ten.csv \\', { on: 1, now: [], wait: 0 }, L(1, '@writes', 0), 44) + t.typ('c12b', TX + 12, TT.y(1), TW - 24, '    --by time', { on: 1, now: ['2@option'], wait: L(1, '@gives', 0) - 60 }, L(1, '@gives', 0), 46);
    s += TT.line(2, '  10  web-17 does not answer', { on: 4, now: ['4@ten'], wait: 0 }) + TT.line(3, '1 group', { on: 4, now: ['4@one'], wait: '@one' }) + TT.line(4, 'hidden: 3, split: 0, right: 7', { on: 5, now: ['5@three', '6@line'], wait: '@three' });
    s += D(TX, 382, TW, 'The option by', 'The rules: here, only the time', 2, '@option', '', { w2: '@rules', off: 4 });
    s += part('<path class="own" d="M' + (CX + 456) + ',' + (CY + 66) + ' v40" stroke="' + BLUE + '" stroke-width="4" stroke-linecap="round"/>', KP({ on: 3, off: 5, now: [], wait: '@longest' })) + A.pill(CX + 384, CY + 47, '40 s', '', { on: 3, off: 5, wait: '@forty' });
    s += D(TX, 496, TW, 'The longest pause: 40 seconds', 'Less than 60, so no new group', 3, '@longest', '', { w2: '@new', off: 5 });
    s += D(TX, 382, TW, 'Ten alarms, one line', 'Easy to read', 4, '@easy', '', {}) + D(TX, 496, TW, 'Three do not belong to the box', 'Two certificates and the bank', 5, '@three', 'bad', { w2: '@not' });
    return k.typed({ s: s, dy: 0 , go: A.ev(6, function (n, mv) { A.move('p12c', false, A.zero, A.zero); }) }, 6);
  };

  S[13] = function () {
    var s = '', X = 704, w = 480, bad = [4, 7, 8];
    s += A.frame(CX - 12, CY - 46, 520, 498, 'web-17 does not answer', { on: 0, now: [] }, '', '10');
    s += A.column('p13c', CX, CY, function (i) { return { on: 0, now: bad.indexOf(i) > -1 ? ['2@certificates'] : ['1@most'] }; }, { edge: { on: 0 } });
    bad.forEach(function (i, j) { s += part('<rect class="own" x="' + (CX - 2) + '" y="' + (CY + i * 44 - 1) + '" width="500" height="42" rx="11" fill="none" stroke="' + BAD + '" stroke-width="3.4"/>', KP({ on: 3, now: [], wait: L(3, '@hidden', 0) + j * 200 })) + A.pill(CX + 511, CY + 3 + i * 44, 'hidden', 'bad', { on: 3, wait: L(3, '@hidden', 0) + j * 200 }, ''); });
    s += part(A.hl(X, 98, w, 94, 18) + '<rect class="sheet" x="' + X + '" y="98" width="' + w + '" height="94" rx="14"/>' + text(X + 24, 137, 'Most come from the box', t.B) + text(X + 24, 170, 'So a person repairs the box', { c: 'k' }), KP({ on: 1, now: ['1@person'], wait: 0 })) + A.nbox(X + 334, 122, 126, 46, 'dead', { on: 1, off: '6@repair', now: [] }, '') + A.nbox(X + 334, 122, 126, 46, 'new', { on: 6, now: ['6@repair'], wait: '@repair' }, '');
    s += D(X, 208, w, 'Two certificates and the bank', 'Nobody looks for them', 2, '@certificates', '', { off: 3, w2: '@nobody' }) + D(X, 208, w, 'A hidden alarm', 'Most others have another cause', 3, '@hidden', 'bad', { w2: '@most' });
    s += D(X, 318, w, 'The dark lamp', 'On the paper of the broken pipe', 4, '@lamp', '', { icon: 'lamp-off', w2: '@paper' });
    s += A.score(X, 428, w, [3, 0, 7], [{ on: 5, now: ['5@three'], wait: '@counts' }, { on: 5, now: [], wait: '@counts' }, { on: 5, now: [], wait: '@counts' }]);
    s += D(X, 542, 233, 'The box', 'Is repaired', 6, '@repair', 'good') + D(X + 247, 542, 233, 'Second fault', 'It stays', 6, '@second', 'bad', { w2: '@stays' });
    return { s: s, dy: 0, go: A.ev(6, function () { A.move('p13c', false, A.zero, A.zero); }) };
  };
})();
