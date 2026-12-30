/* Steps 2 to 4: numbers that become a line and then a dashboard, how 44 lines came together, and the three questions on paper. */
(function () {
  var k = KIT, S = k.S, t = k.work, W = k.watch, A = k.DB, G = k.graf, D = G.d, p = A.p, text = k.text, L = k.when, each = A.each, big = A.big, mid = A.mid, M = { a: 'middle' };

  // step 2: three numbers, a line, a page
  S[2] = function () {
    var s = '', X = 812, XW = 372, CX = 204, i, row = function (i, a, b, o, bad) { var y = 214 + i * 74; return p('<rect class="hl' + (bad ? ' hbad' : '') + '" x="' + (X + 10) + '" y="' + (y - 40) + '" width="' + (XW - 20) + '" height="62" rx="12"/>' + mid(X + 34, y + 2, a, 34, '#46536C') + big(X + XW - 40, y + 4, b, 44, bad ? A.CLAY : 0, 'end'), o); };
    // the site and its server, side by side
    s += A.web(96, 104, 440, 330, 'campus.example', { on: 0, off: 5, now: ['1@site'] }) + p(k.known('document', 176, 218, 74) + big(236, 214, 'Campus', 40, 0, 'start') + mid(236, 254, 'courses, library, homework', 22, '#46536C') + '<g class="own">' + [0, 1, 2].map(function (i) { return '<rect x="126" y="' + (292 + i * 42) + '" width="' + [360, 380, 320][i] + '" height="26" rx="8" fill="#E3EAF6"/>'; }).join('') + '</g>', { on: 0, off: 5 });
    s += p('<g transform="translate(330 330)"><rect class="hl" x="-7" y="-7" width="454" height="324" rx="22"/>' + k.rack(440, 310, '', 'Server') + '</g>', { on: 1, off: 5, now: ['1@server'], wait: '@program' }) + p(big(700, 236, '?', 150, A.CLAY), { on: 1, off: '2@program', wait: '@nobody' }) + A.pill(370, 424, 360, 176, ['The program', 'draws the pages'], 'grey', { on: 1, off: '2@counts', wait: '@program' }, { z: 38 }) + A.pill(370, 424, 360, 176, ['The program', 'counts its answers'], 'blue', { on: 2, off: 5, wait: '@counts' }, { z: 38 });
    // the numbers
    s += p(A.sheet(X, 104, XW, 538), { on: 2, off: 6, wait: '@counts' }) + p(mid(X + 24, 148, 'failed of ten requests', 25, '#46536C'), { on: 2, off: 6, wait: '@ten' });
    s += row(0, '20:10', '0', { on: 2, off: 6, now: ['2@none'], wait: '@ten#2' }) + row(1, '20:20', '0', { on: 3, off: 6, now: ['3@none'], wait: '@twenty' }) + row(2, '20:30', '9', { on: 3, off: 6, now: ['3@nine'], wait: '@half' }, 1);
    s += A.lines(X + 34, 412, [300, 290, 300, 286, 300, 294, 300], { on: 4, off: 6, wait: '@day' }, '#CBD5E4', 26) + p(mid(X + XW / 2, 616, 'thousands in one day', 25, A.RED, 'middle'), { on: 4, off: 6, wait: '@thousands' });
    // the line
    s += p(A.sheet(96, 104, 690, 538), { on: 5, off: 6, wait: 0 }) + W.chart('c2', CX, 190, 540, 350, { on: 5, off: 6, wait: 0 }, { max: 10, yt: [[0, '0'], [5, '5'], [10, '10']], xt: [[.3, '20:10'], [1.5, '20:20'], [2.7, '20:30']], xmax: 3, unit: 'failed of ten requests', lines: [{ id: 'l', c: '#B4553F', pts: [[.3, 0], [1.5, 0], [2.7, 9]], o: { on: 5, off: 6, wait: '@line' } }] });
    s += [[.3, 0], [1.5, 0], [2.7, 9]].map(function (q) { return p('<circle class="own" cx="' + (CX + 180 * q[0]) + '" cy="' + (540 - 35 * q[1]) + '" r="13" fill="' + (q[1] ? A.CLAY : A.BLUE) + '" stroke="#fff" stroke-width="4"/>', { on: 5, off: 6, wait: '@numbers' }); }).join('');
    s += [['flat', '@flat', .3, 0, A.BLUE], ['flat', '@flat#2', 1.28, 0, A.BLUE], ['up', '@up', 1.9, 6.2, A.CLAY]].map(function (q) { return p(big(CX + 180 * q[2], 540 - 35 * q[3] - 22, q[0], 34, q[4]), { on: 5, off: 6, wait: q[1] }); }).join('');
    // the page
    s += p(big(96, 146, 'A dashboard', 44, '#1F4C9A', 'start') + text(384, 146, 'shows if all is well', { s: 'font-size:29px;font-weight:600' }), { on: 6, now: [], wait: '@dashboard' }) + G.page(96, 172, 1088, 470, { on: 6, now: ['6@page'], wait: 0 }, { logo: 0, crumb: ['Campus'] });
    s += [['Failed requests', 'red', 10, G.data.share(20).map(function (q) { return [q[0], q[1] / 10.2]; })], ['All requests', 'blue', 8, G.data.good()], ['Time for one answer', 'green', 600, G.data.time(20)]].map(function (q, i) { return G.graph('g2n' + i, 112 + i * 356, 234, 344, 390, q[0], { on: 6, now: [], wait: L(6, '@pictures', 0) + i * 220 }, { max: q[2], yt: [[0, ''], [q[2] / 2, ''], [q[2], '']], xt: [[10, '20:10'], [20, '20:20'], [29, '']], lines: [{ id: 'l', c: q[1], fill: 1, pts: q[3] }] }); }).join('');
    return { s: s, dy: 0, go: each(6, function (n, mv) { W.grow('c2', 'l', mv && n === 5, n === 5 ? L(5, '@line', 0) : 0, 2600, 0, 3); [0, 1, 2].forEach(function (i) { G.grow('g2n' + i, 'l', mv && n === 6, n === 6 ? L(6, '@pictures', 0) + 200 + i * 220 : 0, 1200, 0, 30); }); }) };
  };

  // step 3: the old page grows from one line to forty-four
  S[3] = function () {
    var s = '', X = 330, Y = 104, WW = 826, HH = WW * .6, id = 'o3', gx = X + 16, gy = Y + 14, gw = WW - 32, gh = HH - 28, AT = 24, XT = [[4, '20:05'], [14, '20:15'], [24, '20:25']], z = [[1, 1, 0], [2, 4, '@three'], [3, 14, '@ten']];
    s += t.laptop(X, Y, WW, { on: 0, now: ['1@dashboard'] }) + p(D.oldFrame(id, gx, gy, gw, gh, { xt: XT, names: 1, z: 21, blank: 1 }), { on: 0 });
    s += p(D.oldNames(gx + 16, gy + gh - 41 + 25, gw - 28, 1, 21), { on: 0, off: 2 });
    s += p(D.oldLines(id, 0, 44, AT), { on: 0, off: '2@began' });
    s += p(D.oldLines(id, 0, 1, AT), { on: 2, wait: '@one' }) + p(D.oldLines(id, 1, 4, AT), { on: 2, wait: '@three' }) + p(D.oldLines(id, 4, 14, AT), { on: 3, wait: '@ten' }) + p(D.oldLines(id, 14, 29, AT), { on: 3, wait: '@so' }) + p(D.oldLines(id, 29, 44, AT), { on: 3, wait: L(3, '@so', 0) + 500 });
    // who is there
    s += A.clock(96, 108, '09:10', { on: 0, now: ['1@morning'] }, 30) + A.face('Alice', 206, 262, 1.75, { on: 0, off: 2, now: ['1@alice'] }, 'Alice') + A.face('cu14', 206, 492, 1.75, { on: 0, off: 2, now: ['1@iris'] }, 'Iris');
    // why each line came
    var why = function (i, a, b, o) { return p(A.sheet(96, 196 + i * 118, 214, 96, 10) + text(116, 236 + i * 118, a, { s: 'font-size:26px;font-weight:650' }) + text(116, 270 + i * 118, b, { s: 'font-size:22px;fill:#46536C' }), o); };
    s += why(0, '1 line', 'the first day', { on: 2, off: 4, now: ['2@one'], wait: '@one' }) + why(1, '+ 3 lines', 'after an update', { on: 2, off: 4, now: ['2@three'], wait: '@three' }) + why(2, '+ 10 lines', 'for an exam', { on: 3, off: 4, now: ['3@exam'], wait: '@ten' }) + why(3, '+ 30 lines', 'and so on', { on: 3, off: 4, now: ['3@so'], wait: '@so' });
    s += p('<rect class="own" x="' + (gx + 260) + '" y="' + (gy + 76) + '" width="290" height="100" rx="14" fill="#fff"/>' + big(gx + 405, gy + 146, '44 lines', 58), { on: 3, off: 4, wait: '@went' });
    // three people and their lines; and the one who has none
    [['Tom', 6], ['Kate', 3], ['Max', 1.5]].forEach(function (q, i) { var y = 238 + i * 150; s += A.face(q[0], 186, y - 10, 1.15, { on: 4, off: 5, wait: L(4, '@person', 0) + i * 260 }, q[0]) + A.line('M240,' + (y - 10) + ' H290 L' + (gx + 44) + ',' + (gy + 48 + (gh - 41 - 48 - 39) * (1 - q[1] / 8)), '#F6A043', 4.5, { on: 4, off: 5, wait: L(4, '@lines', 0) + i * 200 }); });
    s += A.face('cu14', 206, 300, 2.1, { on: 5, now: ['5@person'], wait: 0 }, 'Iris, on call') + p(big(206, 560, '0 of 44', 46, A.CLAY) + text(206, 598, 'are her lines', { a: 'middle', s: 'font-size:25px;font-weight:600' }), { on: 5, wait: '@all' });
    s += p('<rect class="own" x="' + (gx + 230) + '" y="' + (gy + 76) + '" width="350" height="100" rx="14" fill="#fff"/>' + big(gx + 405, gy + 144, 'Read all 44', 54, A.CLAY), { on: 5, wait: '@read' });
    return { s: s, dy: 0 };
  };

  // step 4: the paper
  S[4] = function () {
    var s = '', X = 96, WW = 1088, y = function (i) { return 206 + i * 150; };
    s += t.laptop(300, 116, 680, { on: 0, off: '1@takes', now: ['1@page'] }) + p('<rect class="own" x="306" y="122" width="668" height="396" rx="8" fill="#111318"/>', { on: 0, off: '1@takes' }) + p(D.old('o4', 314, 128, 652, 384, { names: 0, at: 24, xt: [[4, '20:05'], [14, '20:15'], [24, '20:25']], z: 21 }), { on: 0, off: '1@page' }) + '';
    s += p('<g class="own"><rect x="' + X + '" y="104" width="' + WW + '" height="538" rx="8" fill="#FFFEFA" stroke="#B9B4A4" stroke-width="2" filter="url(#lift)"/>' + [0, 1].map(function (i) { return '<path d="M' + (X + 40) + ',' + (y(i) + 84) + ' H' + (X + WW - 40) + '" stroke="#DAD5C4" stroke-width="2"/>'; }).join('') + '</g>', { on: 1, wait: '@paper' });
    s += t.who('Alice', 640, 420, 2.3, { on: 1, off: 2, now: [], wait: '@paper' }) + p(big(420, 372, '?', 120, '#8EA3C6') + big(860, 372, '?', 120, '#8EA3C6'), { on: 1, off: 2, wait: '@know' });
    [['Is it broken?', 'No: close the page again', '@broken', '@not', 2], ['Since when?', 'What changed in this minute?', '@when', '@ask', 3], ['Where?', 'Which part must she repair?', '@where', '@part', 4]].forEach(function (q, i) {
      s += p('<rect class="own" x="' + (X + 20) + '" y="' + (y(i) - 58) + '" width="' + (WW - 40) + '" height="124" rx="12" fill="#DCE8FC"/>', { on: q[4], off: q[4] + 1, wait: 0 }) + p(big(X + 60, y(i) + 20, (i + 1) + '. ' + q[0], 50, 0, 'start'), { on: q[4], wait: q[2] }) + p('<path class="own" d="M' + (X + 500) + ',' + y(i) + ' h30 m-10,-10 l10,10 l-10,10" fill="none" stroke="#5F78A6" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>' + mid(X + 556, y(i) + 11, q[1], 32, '#46536C'), { on: q[4], wait: q[3] });
    });
    s += A.clock(X + WW - 210, 566, '1:00', { on: 5, now: ['5@one'], wait: '@one' }, 34);
    s += p('<rect class="own" x="' + (X + 60) + '" y="572" width="700" height="52" rx="12" fill="#EEF0F4" stroke="#AEB8CB" stroke-width="2"/>' + text(X + 84, 607, 'A line that answers none of these: not on the page', { s: 'font-size:27px;font-weight:600;fill:#46536C' }), { on: 6, wait: '@line' });
    return { s: s, dy: 0 };
  };
})();
