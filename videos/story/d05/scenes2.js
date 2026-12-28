/* Steps 5 to 9: what output is, the pipe, the filter, awk, and awk with a condition. */
(function () {
  var k = KIT, S = k.S, t = k.work, D = k.D5, o = D.o, part = k.part, text = k.text, L = k.when, KP = t.KP, B = t.B, NAVY = k.NAVY, X = 96, W = 1088, MID = 'font-size:26px;font-weight:650';
  var cap = function (x, y, s, q, c, z) { return t.txt(x, y, s, q, { a: 'middle', s: 'font-size:' + (z || 24) + 'px;font-weight:650' + (c ? ';fill:' + c : '') }); };
  var paper = function (x, y, w, h, name, q, n) { var g = '', i; for (i = 0; i < (n || 7); i++) g += '<path class="own" d="M' + (x + 18) + ',' + (y + 66 + i * (h - 84) / (n || 7)) + ' h' + (w - 36) * .3 + ' m8,0 h' + (w - 36) * [.52, .6, .46, .56][i % 4] + '" stroke="#B9C8E0" stroke-width="7" stroke-linecap="round"/>'; return D.sheet(x, y, w, h, name, q, 'log') + part(g, KP(Object.assign({}, q, { now: [] }))); };
  D.paper = paper; D.cap = cap;

  // step 5: a tool reads something and writes a result; the result can go to three places
  S[5] = function () {
    k.dir = 'error-count'; var s = '', my = 360, i, dash = function (x, y, w, q) { return part('<rect class="own" x="' + x + '" y="' + y + '" width="' + w + '" height="40" rx="8" fill="#F3F6FB" stroke="#8EA3C6" stroke-width="2" stroke-dasharray="8 7"/>', KP(q)); };
    s += D.pipe('M300,' + my + ' H400', o(0)) + D.pipe('M540,' + my + ' H700', o(2, '@writes'));
    [[108, 170, 4, '@screen'], [313, 98, 5, '@file'], [450, 156, 5, '@second']].forEach(function (q) { s += part('<rect class="own" x="752" y="' + q[0] + '" width="432" height="' + q[1] + '" rx="14" fill="#F3F6FB" stroke="#8EA3C6" stroke-width="2" stroke-dasharray="9 8"/>', KP(o(0, 0, { off: q[2] + q[3] }))); });
    s += D.pipe('M700,360 H716 V196 H742', o(4, '@screen')) + D.pipe('M700,360 H742', o(5, '@file'), '#B9C6DC') + D.pipe('M700,360 H716 V528 H742', o(5, '@second'), '#B9C6DC');
    [0, 1, 2].forEach(function (i) { s += D.mv('l5' + i, D.row(['192.0.2.214 - - ...', '192.0.2.39 - - ...', '198.51.100.234 ...'][i], { c: 'plain', w: 230, z: 20, h: 30 }), {}, [312, 330, 78, 60]); });
    s += paper(X, 250, 214, 220, 'access.log', { on: 0, now: ['2@reads', '3@log'] }) + D.mach(470, my, 156, 176, 'wc', 'wc', { on: 0, now: ['1@tool', '2@job', '3@wc'] }, { z: 34 });
    s += cap(470, 236, 'A tool: one job', o(1, '@tool')) + cap(203, 510, 'It reads', o(2, '@reads')) + cap(470, 494, 'It counts', o(2, '@job')) + D.mv('n5', '<g>' + D.row('12400', { z: 30, h: 50, w: 118, mid: 1, c: 'att' }) + '</g>', { on: 3 });
    s += t.tag('The output', 622, 300, { on: 2, now: ['2@output', '3@output'], wait: '@output' });
    s += t.term(752, 108, 432, 170, 'The screen', { on: 4, now: ['4@screen'], wait: '@screen' }) + t.cmd(764, 178, 408, '$ wc -l access.log', o(4, '@screen')) + t.cmd(764, 214, 408, '   12400 access.log', o(4, '@screen+300'));
    s += k.duoI('document', 752, 313, 432, 'A file', 'It keeps the output', { on: 5, now: ['5@file'], wait: '@file' }, { c: 'k' }, { on: 5, wait: '@file+300' }) + dash(1088, 340, 80, o(5, '@file'));
    s += D.card(752, 450, 432, 156, '', { on: 5, now: ['5@tool'], wait: '@second' }) + D.mach(836, 528, 104, 120, 'tool 2', 'any', o(5, '@second'), { z: 21 }) + part(text(912, 520, 'A second tool', B) + text(912, 554, 'It reads the output', { c: 'k' }), KP(o(5, '@tool')));
    var T = { n5: [[470 - 59, my, 0], [3, '@one', { o: 1 }, 60], [3, '@one', { x: 562 }, 600]] };
    for (i = 0; i < 3; i++) T['l5' + i] = [[82, my, 0], [2, '@reads', { o: 1 }, 40, i * 420], [2, '@reads', { x: 390 }, 620], [2, '@reads', { o: 0 }, 60]];
    return { s: s, dy: 2, go: D.go(5, T) };
  };

  // step 6: the pipe between head and wc
  var R3 = ['192.0.2.214 - - ...', '192.0.2.39 - - ...', '198.51.100.234 ...'];
  S[6] = function () {
    k.dir = 'error-count'; var s = '', y = 232, i, HX = 416, WX = 930;
    s += D.pipe('M268,' + y + ' H340', o(3, '@takes')) + D.pipe('M480,' + y + ' H850', o(2, '@pipe', { off: '6@without' }), '#6E8FCB', 54);
    s += part('<rect class="own" x="500" y="' + (y - 40) + '" width="332" height="80" rx="14" fill="#F3F6FB" stroke="#8EA3C6" stroke-width="2" stroke-dasharray="9 8"/>', KP(o(0, 0, { off: '2@pipe' }))) + cap(666, y + 9, 'How?', o(1, '@next', { off: '2@upright' }), '#5B6880', 28);
    s += D.big(666, y + 24, '|', 78, D.ATT, o(2, '@upright', { off: '2@pipe' })) + t.tag('A pipe', 666, y - 62, { on: 2, off: '6@without', now: ['2@pipe', '4@pipe'], wait: '@pipe' });
    s += D.mv('p60', D.row(R3[0]), {}, [488, 200, 366, 64]) + D.mv('p61', D.row(R3[1]), {}, [488, 200, 366, 64]) + D.mv('p62', D.row(R3[2]), {}, [488, 200, 366, 64]);
    s += paper(X, y - 100, 176, 200, 'access.log', o(3, '@takes'), 6) + D.mach(HX, y, 134, 158, 'head', 'head', { on: 0, now: ['1@one', '3@head'] }, { z: 30 }) + D.mach(WX, y, 134, 158, 'wc', 'wc', { on: 0, now: ['1@next', '4@wc'] }, { z: 30 });
    s += cap(HX, y + 112, 'The first three lines', o(3, '@three', { off: 6 })) + cap(WX, y + 112, 'Counts them', o(4, '@counts', { off: 6 }));
    s += t.ar('M1008,' + y + ' H1062', [1074, y], o(4, '@counts'), NAVY, { w: 4, k: 1.3 }) + D.big(1128, y + 25, '3', 74, D.ATT, o(4, '@counts', { off: '6@without' }));
    // without a pipe
    s += part(k.halo(596, 372, 46, 18) + k.draw('Figure', 596, 374, 2.7, Object.assign({}, k.CAST.Alice, { pose: 'carry' })), KP(o(6, '@person'))) + D.at(604, 206, D.row(R3[0]), o(6, '@carries')) + D.at(604, 240, D.row(R3[1]), o(6, '@tool')) + D.at(640, 344, D.row(R3[2], { c: 'bad' }), o(6, '@mistakes')) + D.sign(904, 344, 1, o(6, '@mistakes'), 1.1) + D.big(1128, y + 25, '2', 74, D.BAD, o(6, '@mistakes')) + cap(1050, 352, 'One line is lost', o(6, '@mistakes'), '#8E3A26');
    // the terminal
    s += t.term(X, 410, W, 206, 'Terminal', o(3, 0)) + t.typ('ty6', X + 14, 480, W - 28, '$ head -n 3 access.log | wc -l', { on: 3, wait: 0 }, 500, 46) + t.cmd(X + 14, 518, W - 28, '       3', o(5, '@number', { now: ['5@number'] }));
    // before the first try: the two commands, large, and the sign between them
    s += part(D.mono(500, 520, 'head', 72, '#4A5D86', 'end', 700) + D.mono(832, 520, 'wc', 72, '#5B6C93', 0, 700), KP(o(1, '@output', { off: 3 }))) + part(D.mono(666, 520, '|', 84, D.ATT, 'middle', 700), KP(o(2, '@upright', { off: 3 }))) + cap(666, 586, 'One upright line between two commands', o(2, '@commands', { off: 3 }), 0, 28);
    s += t.txt(X + 26, 590, 'The three lines do not come here. They are in the pipe.', { on: 5, off: '6@without', wait: '@screen' }, { s: 'font-size:22px;font-weight:600;fill:#A9B4C6' });
    var T = {}; for (i = 0; i < 3; i++) T['p6' + i] = [[HX - 172, y, 0], [4, '@carries', { o: 1 }, 40, i * 380], [4, '@carries', { x: 860 }, 1000], [4, '@carries', { o: 0 }, 40]];
    // the lines go one after the other, so each one has its own clock
    return k.typed({ s: s, dy: 2, go: D.go(6, T) }, 6);
  };

  // step 7: a filter reads lines and writes lines
  S[7] = function () {
    var s = '', c = '#8FA9D6', LN = [190, 150, 176, 120, 164, 140], y = 200, i, mini = function (x, wd, name, a, b, col, q, b2) { var g = ''; g += D.card(x, 330, 348, 236, '', { on: 3, off: 5, now: ['3@' + wd], wait: '@' + wd }); g += D.pipe('M' + (x + 100) + ',430 H' + (x + 248), o(3, '@' + wd, { off: 5 }), 0, 32); g += part(a, KP(o(3, '@' + wd, { off: 5 }))) + D.mach(x + 174, 430, 84, 96, '', name, o(3, '@' + wd, { off: 5 }), { z: 8, c: '#7C8AA5' }) + part(b, KP(o(3, L(3, '@' + wd, 0) + 450, { off: 5 }))) + t.txt(x + 174, 542, q, { on: 3, off: 5, wait: '@' + wd }, { a: 'middle', s: 'font-weight:650' }); return g; };
    var P0 = o(0, 0, { off: 5 });
    s += D.pipe('M400,' + y + ' H880', P0, 0, 50) + part(D.lines(150, 118, LN, c, 29, 14), KP(o(1, '@reads', { off: 5 }))) + D.mach(640, y, 170, 168, '', 'any', o(0, 0, { off: '2@head' }), { blank: 1 }) + part('<text class="own" x="640" y="' + (y + 62) + '" text-anchor="middle" style="font-size:30px;font-weight:700;fill:#fff">filter</text>', KP(o(1, '@filter', { off: '2@head' }))) + D.mach(640, y, 170, 168, 'head', 'head', { on: 2, off: 5, now: ['2@head'], wait: '@head' }, { z: 32 });
    s += part(D.lines(930, 118, LN, c, 29, 14), KP(o(1, '@writes', { off: '2@head' }))) + part(D.lines(930, 118, LN.slice(0, 3), D.ATT, 29, 14), KP(o(2, '@first', { off: 5 }))) + cap(240, 318, 'Lines go in', o(1, '@reads', { off: '3@change' })) + cap(1024, 318, 'Lines come out', o(1, '@writes', { off: '3@change' }));
    s += t.txt(640, 470, 'A filter reads lines, and it writes lines', { on: 1, off: '3@filters', wait: '@filter' }, { a: 'middle', s: 'font-size:36px;font-weight:700' }) + t.txt(640, 520, 'Example: head gets all lines, and only the first ones come out', { on: 2, off: '3@filters', wait: '@head' }, { a: 'middle', c: 'k', s: 'font-size:26px' });
    s += mini(X, 'change', 'awk', D.lines(X + 18, 376, [70, 74, 62, 72, 66, 74], c, 20, 10), D.lines(X + 262, 376, [30, 34, 26, 32, 28, 34], D.ATT, 20, 10), 0, 'Change the lines') + mini(X + 370, 'count', 'wc', D.lines(X + 388, 376, [70, 74, 62, 72, 66, 74], c, 20, 10), '<text class="own" x="' + (X + 666) + '" y="446" text-anchor="middle" style="font-size:46px;font-weight:700;fill:' + D.ATT + '">6</text>', 0, 'Count them') + mini(X + 740, 'order', 'sort', D.lines(X + 758, 376, [70, 30, 60, 40, 74, 50], c, 20, 10), D.lines(X + 1002, 376, [24, 34, 44, 54, 64, 74], D.ATT, 20, 10), 0, 'Put them in order');
    s += t.txt(640, 616, 'Lines again: the next filter can read them', { on: 4, off: 5, wait: '@lines' }, { a: 'middle', s: MID });
    // joined: three filters that know nothing about each other; then their names
    var yy = 340, MX = [330, 640, 950]; s += D.pipe('M150,' + yy + ' H1130', o(5, '@join'), 0, 54); s += D.mv('q7', D.lines(0, -16, [70, 70, 70], ['#5F82BE', '#5F82BE', '#5F82BE'], 13, 7));
    MX.forEach(function (x, i) { s += D.mach(x, yy, 200, 220, '', 'any', o(5, L(5, '@join', 0) + i * 160, { off: 6 }), { blank: 1, c: '#7C8AA5' }) + D.mach(x, yy, 200, 220, ['awk', 'uniq', 'sort'][i], ['awk', 'uniq', 'sort'][i], { on: 6, now: ['6@' + ['awk', 'uniq', 'sort'][i]], wait: 0 }, { z: 38 }); });
    s += cap(640, 520, 'Each one only reads lines and writes lines', o(5, '@nothing', { off: 6 }), 0, 28); ['Cuts and selects', 'Counts equal lines', 'Puts in order'].forEach(function (q, i) { s += cap(MX[i], 498, q, o(6, '@' + ['awk', 'uniq', 'sort'][i]), 0, 27); });
    return { s: s, dy: 2, go: D.go(6, { q7: [[150, yy, 0], [5, '@filters', { o: 1 }, 40], [5, '@filters', { x: 1060 }, 1700], [5, '@filters', { o: 0 }, 60]] }) };
  };

  // step 8: awk cuts a line at its spaces
  var FLD = ['192.0.2.214', '-', '-', '[30/Oct/2026:00:00:50', '+0000]', '"GET', '/cart', 'HTTP/1.1"', '200'];
  S[8] = function () {
    k.dir = 'error-count'; var s = '', z = 21, cw = z * .6, y = 168, tot = FLD.reduce(function (a, q) { return a + q.length * cw + 20; }, 0), gap = (W - tot) / 8, x = X, px = [], i;
    FLD.forEach(function (q) { var w = q.length * cw + 20; px.push([x, w]); x += w + gap; });
    s += D.card(X, y - 44, W, 88, D.mono(X + 26, y + 7, FLD.join(' ') + ' 2026 ...', 21), o(0, 0, { off: '1@spaces' }));
    FLD.forEach(function (q, i) { var p = px[i], hot = i === 0 || i === 8, at = o(1, L(1, '@spaces', 0) + 200 + i * 60); s += part('<rect class="own" x="' + p[0] + '" y="' + (y - 27) + '" width="' + p[1] + '" height="54" rx="10" fill="#fff" stroke="#A9B9D6" stroke-width="1.600"/>' + D.mono(p[0] + 10, y + 7, q, z), KP(at)) + part('<text class="own" x="' + (p[0] + p[1] / 2) + '" y="' + (y + 58) + '" text-anchor="middle" style="font-size:23px;font-weight:650;fill:#5B6880">' + (i + 1) + '</text>', KP(o(1, L(1, '@field', 0) + i * 50, hot ? { off: i ? 3 : 2 } : {})));
      if (hot) s += part('<rect class="own" x="' + p[0] + '" y="' + (y - 27) + '" width="' + p[1] + '" height="54" rx="10" fill="' + (i ? '#C98A2B' : D.ATT) + '"/>' + D.mono(p[0] + 10, y + 7, q, z, '#fff'), KP(o(i ? 3 : 2, '@dollar'))) + part(D.mono(p[0] + p[1] / 2, y + 66, i ? '$9' : '$1', 32, i ? '#8A5A10' : '#1F4FA8', 'middle', 700), KP(o(i ? 3 : 2, '@dollar'))) + t.txt(i ? p[0] + p[1] : p[0], y + 102, i ? 'The status' : 'The address', { on: i ? 3 : 2, wait: i ? '@status' : '@address' }, { a: i ? 'end' : 'start', s: 'font-weight:650' }); });
    s += t.txt(640, y + 102, 'Each part is a field', { on: 1, wait: '@part' }, { a: 'middle', s: MID });
    s += D.pipe('M330,440 H950', o(0, 0, { off: 4 }), 0, 54) + part(D.lines(140, 408, [170, 150, 176, 160], '#9FB2D3', 22, 11), KP(o(1, '@line', { off: 4 }))) + D.mach(640, 440, 190, 210, 'awk', 'awk', { on: 0, off: 4, now: ['1@awk'] }, { z: 40 }) + cap(640, 594, 'It cuts each line into fields', o(1, '@cuts', { off: 4 }), 0, 30) + part('<g class="own">' + [0, 1, 2, 3].map(function (i) { return [0, 1, 2, 3, 4].map(function (j) { return '<rect x="' + (980 + j * 38) + '" y="' + (408 + i * 22) + '" width="28" height="11" rx="5" fill="' + (j ? j > 3 ? '#C98A2B' : '#B9C8E0' : D.ATT) + '"/>'; }).join(''); }).join('') + '</g>', KP(o(1, '@part', { off: 4 })));
    s += t.term(X, 306, 690, 236, 'Terminal', o(4, 0)) + t.cmd(X + 14, 376, 662, "$ awk '{print $1, $9}' access.log \\", o(4, '@tells', { now: ['4@print'] })) + t.cmd(X + 14, 410, 662, '    | head -n 3', o(4, '@head', { now: ['4@head'] }));
    ['192.0.2.214 200', '192.0.2.39 200', '198.51.100.234 200'].forEach(function (q, i) { s += t.cmd(X + 14, 444 + i * 34, 662, q, o(4, L(4, '@lines', 0) + i * 160, { now: ['4@lines'] })); });
    // the braces and the quotes
    [["{ }", 'The job for each line', '@braces'], ["' '", 'One argument for awk', '@quotes']].forEach(function (q, i) { s += D.card(i ? 652 : X, 562, 532, 76, D.mono((i ? 652 : X) + 34, 612, q[0], 36, i ? '#8A5A10' : '#1F4FA8', 0, 700) + text((i ? 652 : X) + 134, 611, q[1], { s: 'font-size:28px;font-weight:700' }), o(5, q[2], { off: 6 })); });
    // much goes in, little comes out
    s += D.mach(1000, 398, 150, 150, 'awk', 'awk', { on: 4, now: ['4@awk'], wait: '@awk' }, { z: 30 }) + part(D.lines(810, 346, [96, 96, 96, 96], '#9FB2D3', 28, 14), KP(o(4, '@awk'))) + part('<g class="own">' + [0, 1, 2, 3].map(function (i) { return '<rect x="1094" y="' + (346 + i * 28) + '" width="44" height="14" rx="7" fill="' + D.ATT + '"/><rect x="1146" y="' + (346 + i * 28) + '" width="24" height="14" rx="7" fill="#C98A2B"/>'; }).join('') + '</g>', KP(o(4, '@print')));
    s += part(D.lines(X, 582, [330], '#B9C8E0', 0, 16) + '<rect class="own" x="440" y="582" width="150" height="16" rx="8" fill="#B9C8E0"/>', KP(o(6, '@long'))) + cap(343, 630, 'One long line', o(6, '@long')) + t.ar('M612,590 H716', [728, 590], o(6, '@address'), NAVY, { w: 3.6, k: 1.3 }) + D.at(752, 590, D.row('192.0.2.214', { z: 26, h: 50, c: 'att' }), o(6, '@address')) + part('<g transform="translate(966 590)">' + D.row('200', { z: 26, h: 50, c: 'plain' }).replace('fill="#fff"', 'fill="#C98A2B"').replace('fill:#1F2A44', 'fill:#fff') + '</g>', KP(o(6, '@number')));
    return { s: s, dy: 0 };
  };

  // step 9: a condition in front of the braces
  S[9] = function () {
    k.dir = 'error-count'; var s = '', IN = [['192.0.2.22', 404, 1], ['192.0.2.214', 200, 0], ['203.0.113.66', 401, 1], ['192.0.2.39', 200, 0], ['203.0.113.66', 401, 1]], y0 = 264, i, out = 0, T = {};
    // two blocks with their real width
    var blk = function (x, w, code, c, q, name, qn) { return part('<rect class="hl" x="' + (x - 6) + '" y="' + 102 + '" width="' + (w + 12) + '" height="74" rx="19"/><rect class="own" x="' + x + '" y="108" width="' + w + '" height="62" rx="14" fill="' + k.twoTone(c) + '"/>' + D.mono(x + w / 2, 149, code, 29, '#fff', 'middle'), KP(q)) + cap(x + w / 2, 206, name, qn); };
    s += blk(300, 260, "'$9 " + D.plain('&gt;=') + ' 400', '#B57A22', { on: 0, now: ['2@condition'] }, 'The status is 400 or more', o(2, '@status')) + blk(620, 260, "{print $1}'", D.ATT, { on: 0, now: ['3@prints'] }, 'Print the address', o(3, '@prints')) + D.mono(X + 60, 149, 'awk', 32, '#1F6A74', 0, 700);
    s += D.pipe('M380,350 H820', o(1, '@awk'), 0, 50);
    IN.forEach(function (q, i) { var a = q[0] + '  ' + q[1], y = y0 + i * 42; s += D.at(X, y, D.row(a, { w: 230, c: q[2] ? undefined : 'pale' }), o(1, '@rows')); });
    IN.forEach(function (q, i) { var a = q[0] + '  ' + q[1], y = y0 + i * 42; s += D.mv('m9' + i, D.row(a, { w: 230, c: q[2] ? undefined : 'pale' }), { on: 3 }, [90, 240, 534, 220]); T['m9' + i] = [[X, y, 0], [3, '@fits', { o: 1 }, 30, i * 60], [3, '@fits', { x: q[2] ? 626 : 340, y: q[2] ? 350 : y }, 620], [3, '@fits', { o: q[2] ? 0 : 1 }, 60]];
      if (q[2]) { s += D.at(870, y0 + 42 + out * 42, D.row(q[0]), o(3, L(3, '@address', 0) + out * 200)); out++; } else s += D.sign(594, y, 2, o(3, '@nothing'), .8); });
    s += D.mach(690, 350, 130, 176, 'awk', 'awk', { on: 1, now: ['1@awk', '6@awk'], wait: '@awk' }, { z: 32 }) + t.txt(870, y0 - 0 + 8, 'Only addresses', { on: 3, wait: '@address' }, { s: 'font-weight:650' });
    s += k.duo(X, 516, 532, '200: the line does not fit', 'awk prints nothing', { on: 3, off: 4, now: [], wait: '@not' }, '#7C8AA5', 0, { on: 3, off: 4, wait: '@nothing' }) + k.duo(X + 556, 516, 532, '401 or 404: the line fits', 'awk prints its address', { on: 3, off: 4, now: [], wait: '@fits' }, D.GOOD, 0, { on: 3, off: 4, wait: '@prints' });
    s += t.term(X, 482, 700, 150, 'Terminal', o(4, 0)) + t.cmd(X + 14, 547, 672, "$ awk '$9 &gt;= 400 {print $1}' access.log \\", o(4, 0, { now: ['4@counts'] })) + t.cmd(X + 14, 579, 672, '    | wc -l', o(4, '@wc', { now: ['4@wc'] })) + t.cmd(X + 14, 611, 672, '    1900', o(4, '@nineteen', { now: ['4@nineteen'] }));
    // the table of the morning has the same rows
    s += D.sheet(850, 482, 334, 150, 'Her table', { on: 5, now: ['5@table'], wait: '@rows' }) + part(D.lines(870, 534, [118, 112, 118, 106], '#B9C8E0', 22, 9), KP(o(5, '@rows'))) + D.big(1096, 592, '1,900', 50, D.ATT, o(5, '@rows')) + D.big(824, 572, '=', 44, 0, o(5, '@same'));
    s += D.card(930, 100, 254, 118, '<circle class="own" cx="988" cy="164" r="34" fill="#fff" stroke="#5F74A0" stroke-width="6"/><path class="own" d="M988,164 V142 M988,164 L996,157 M979,121 h18" stroke="#5F74A0" stroke-width="5" stroke-linecap="round"/>' + text(1040, 156, 'Under', B) + text(1040, 188, '1 second', { s: 'font-weight:650;fill:#2F7D55' }), { on: 6, now: ['6@second'], wait: '@less' });
    return { s: s, dy: 2, go: D.go(6, T) };
  };
})();
