/* Steps 19 to 24: the likeness of two texts, the limit, the alarm to read first, and the second night, in which the rules fail. All numbers are from redo/brief/runs/d69/film.log. */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, text = k.text, L = k.when, KP = t.KP, W = k.watch, A = k.al, D = A.D, TT = k.d69term, small = k.d69small, BLUE = '#2F6FD8', BAD = '#B4553F', E = 'cubic-bezier(.45,0,.2,1)';
  var P1 = 'page check /cart does not answer'.split(' '), P2 = 'page check /search does not answer'.split(' '), PB = 'payment check bank does not answer'.split(' '), PAGE = '#3F74C4', BANK = '#2F8487', SY = 550, SX = 480, SW = 660;
  // a large number with its words, at the right of the two texts
  var big = function (y, n, a, o) { return part(A.hl(944, y, 240, 118, 22) + '<rect class="sheet" x="944" y="' + y + '" width="240" height="118" rx="16"/>' + text(980, y + 80, n, { s: 'font-size:62px;font-weight:700' }) + text(1034, y + 53, a[0], { s: 'font-size:23px;font-weight:600' }) + text(1034, y + 84, a[1], { s: 'font-size:23px;font-weight:600' }), KP(o)); };
  var frac = function (x, a, b, v, o, o2) { return part(A.hl(x, 480, 300, 158, 24) + '<rect class="sheet" x="' + x + '" y="480" width="300" height="158" rx="18"/>' + text(x + 62, 546, a, { a: 'middle', s: 'font-size:46px;font-weight:700' }) + '<path class="own" d="M' + (x + 30) + ',564 h64" stroke="#1F2A44" stroke-width="4" stroke-linecap="round"/>' + text(x + 62, 612, b, { a: 'middle', s: 'font-size:46px;font-weight:700' }), KP(o)) + part(text(x + 118, 579, '=', { s: 'font-size:40px;font-weight:600' }) + text(x + 160, 580, v, { s: 'font-size:48px;font-weight:700;fill:#1F4F9E' }), KP(o2)); };
  // a scale from here to the end: its middle line lies on SY
  var ends = function (o) { return small(SX, SY + 84, 'No word in both', o, '', '#5F6F8C') + small(SX + SW, SY + 84, 'All words in both', o, 'end', '#5F6F8C'); };

  S[19] = function () {
    var s = '', w = A.words('p19', 96, 118, P1, P2, { same: [0, 1, 3, 4, 5], one: { on: 0, now: ['2@cart'] }, two: { on: 0, now: ['2@search'] }, join: function (j) { return { on: 3, wait: L(3, ['@page', '@check', '@does', '@not', '@answer'][j], 0) }; }, all: function (i) { return { on: 4, wait: L(4, '@two', 0) + i * 150 }; } });
    s += w.s + big(118, '5', ['words', 'in both'], { on: 3, now: ['3@both'], wait: '@five' }) + big(344, '7', ['different', 'words'], { on: 4, now: ['4@seven'], wait: '@seven' });
    s += part(k.note(96, 352, 'All words, each one only one time'), KP({ on: 4, wait: '@together' }));
    s += D(96, 512, 560, 'Almost the same text', 'How can a script see this?', 1, '@how', '', { off: 5, now: [1] });
    s += frac(96, '5', '7', '0.71', { on: 5, now: ['5@five'], wait: '@five' }, { on: 5, wait: '@zero' }) + part(text(SX, 510, 'The likeness', { s: 'font-size:32px;font-weight:700;fill:#1F4F9E' }), KP({ on: 5, now: [], wait: '@likeness' }));
    s += A.scale('p19s', SX, SY, SW, { on: 5, now: [], wait: '@calls' }) + A.needle(SX, SY, SW, 5 / 7, '0.71', PAGE, { on: 5, now: [], wait: '@number' }) + small(SX, SY + 84, 'No word in both', { on: 6, wait: '@no' }, '', '#5F6F8C') + small(SX + SW, SY + 84, 'All words in both', { on: 6, wait: '@all' }, 'end', '#5F6F8C');
    return { s: s, dy: 0 };
  };

  S[20] = function () {
    var s = '', w = A.words('p20', 96, 118, P1, PB, { same: [1, 3, 4, 5], one: { on: 0, now: ['1@page'] }, two: { on: 1, now: ['1@bank'], wait: '@alarm' }, join: function (j) { return { on: 2, wait: L(2, ['@check', '@does', '@not', '@answer'][j], 0) }; }, all: function (i) { return { on: 2, wait: L(2, '@together', 0) + i * 110 }; } });
    s += w.s + big(118, '4', ['words', 'in both'], { on: 2, now: ['2@both'], wait: '@four' }) + big(344, '8', ['different', 'words'], { on: 2, now: ['2@eight'], wait: '@eight' });
    s += frac(96, '4', '8', '0.5', { on: 3, off: 4, now: ['3@four'], wait: 0 }, { on: 3, off: 4, wait: '@half' }) + D(96, 512, 300, 'A limit', 'From here on: join', 4, '@limit', 'blue', { w2: '@join' });
    s += A.scale('p20s', SX, SY, SW, { on: 0, now: [] }) + A.needle(SX, SY, SW, 5 / 7, 'page checks', PAGE, { on: 0, now: [] }) + A.needle(SX, SY, SW, .5, 'bank', BANK, { on: 3, now: [], wait: '@half' });
    s += small(SX + SW / 2, SY + 84, 'Similar texts, different causes', { on: 3, off: 4, wait: '@similar' }, 'middle');
    s += A.limit('p20l', SX, SY, SW, 0, { on: 4, now: [], wait: '@limit' });
    return { s: s, dy: 0, go: A.ev(5, function (n, mv) { if (n === 5 && mv) { var a = L(5, '@half', 0), b = L(5, '@higher', 0), p = [SW * .5, 0], q = [SW * .6, 0]; k.fly('p20l', mv, [[0, p, 1], [b, p, 1, E], [b + 800, q, 1]]); } else A.limitTo('p20l', SW, false, 0, n === 5 ? .6 : .5); }) };
  };

  S[21] = function () {
    k.dir = 'alarm-storm'; var s = '', X = 96, Y = 152, a = [' 272  network box rack-7 does not answer', '  21  page check: /login does not answer', '   6  mail-1: certificate is too old', '   1  too few orders in the last minute', '4 groups', 'hidden: 1, split: 21, right: 278'], b = [' 272  network box rack-7 does not answer', '  20  page check: /login does not answer', '   6  mail-1: certificate is too old', '   1  payment check: bank does not answer', '   1  too few orders in the last minute', '5 groups', 'hidden: 0, split: 21, right: 279'];
    s += A.zone(X, Y, 'half', { on: 2, off: '3@alone', wait: '@groups' }) + A.zone(X, Y, 'six', { on: 3, now: [], wait: '@alone' }) + part(A.hl(X - 12, Y - 44, 351, 494, 20) + '<rect class="sheet" x="' + (X - 12) + '" y="' + (Y - 44) + '" width="351" height="494" rx="15"/>', KP({ on: 0, off: '2@groups', now: [] })) + A.night('p21n', X, Y, { on: 0 }, { show: { on: 0 } });
    s += part('<rect class="own" x="' + (X + 366 + 40) + '" y="' + (Y + 222) + '" width="25" height="25" rx="7" fill="none" stroke="' + BAD + '" stroke-width="3.8"/>', KP({ on: 2, off: '3@limit', now: [], wait: '@bank' })) + A.pill(X + 420, Y + 266, 'bank: hidden', 'bad', { on: 2, off: '3@limit', wait: '@bank' }, 'middle');
    s += TT.box(9) + TT.line(0, '$ python3 group.py \\', { on: 0, off: '3@with', now: [], wait: 0 }) + TT.line(1, '    --by time,place,words --like 0.5', { on: 0, off: '3@with', now: ['1@limit'], wait: 0 });
    a.forEach(function (q, i) { s += TT.line(i + 2, q, { on: 2, off: '3@with', now: i === 4 ? ['2@four'] : i === 5 ? ['2@hidden'] : i === 1 ? ['2@page'] : [], wait: i < 4 ? i * 80 : i === 4 ? '@four' : '@hidden' }); });
    s += t.typ('c21a', TT.X + 12, TT.y(0), TT.W - 24, '$ python3 group.py \\', { on: 3, now: [], wait: L(3, '@with', 0) + 200 }, L(3, '@with', 0) + 250, 42) + t.typ('c21b', TT.X + 12, TT.y(1), TT.W - 24, '    --by time,place,words --like 0.6', { on: 3, now: [], wait: L(3, '@with', 0) + 200 }, L(3, '@with', 0) + 1150, 42);
    b.forEach(function (q, i) { var w = i < 5 ? [3, i === 3 ? L(3, '@alone', 0) : L(3, '@bank', 0) + 600 + i * 60] : [4, i === 5 ? '@five' : '@nothing']; s += TT.line(i + 2, q, { on: w[0], now: i === 3 ? ['3@alone'] : i === 4 ? ['5@orders'] : i === 5 ? ['4@five'] : i === 6 ? ['4@hidden', '5@split'] : i === 1 ? ['5@page'] : [], wait: w[1] }); });
    s += D(TT.X, 486, TT.W, 'Words only for an alarm with no place', 'The first limit: one half', 1, '@rule', '', { off: 2, w2: '@limit' });
    s += A.score(TT.X, 486, TT.W, [1, 21, 278], [{ on: 2, off: 3, now: ['2@hidden'], wait: '@hidden' }, { on: 2, off: 3, now: [], wait: '@hidden' }, { on: 2, off: 3, now: [], wait: '@hidden' }]) + A.score(TT.X, 486, TT.W, [0, 21, 279], [{ on: 4, off: 6, now: ['4@hidden'], wait: '@nothing' }, { on: 4, off: 6, now: ['5@split'], wait: '@nothing' }, { on: 4, off: 6, now: [], wait: '@nothing' }]);
    s += D(TT.X, 486, TT.W, 'Five lines, not 300', 'Each fault has its line', 6, 0, 'good', { now: ['6@five'], w2: '@fault' });
    return k.typed({ s: s, dy: 0, go: A.ev(6, function (n, mv) { if (n < 2) A.nightTo('p21n', false, 'place', 'place'); else if (n === 2) A.nightTo('p21n', mv, 'place', 'half', L(2, '@night', 0)); else if (n === 3) A.nightTo('p21n', mv, 'half', 'six', L(3, '@alone', 0) - 500); else A.nightTo('p21n', false, 'six', 'six'); }) }, 6);
  };

  S[22] = function () {
    var s = '', X = 100, Y = 200, RX = 500, w = 684, c0 = A.cell(X, Y, 0), c1 = A.cell(X, Y, 186), i, web = ['01:40:02', 'web-17 does not answer', 'box'], box = ['01:42:32', 'network box rack-7 does not answer', 'box'], CB = 430, BL = part('', { on: 0 });
    s += A.zone(X, Y, 'place', { on: 0 }).split('</g></g>')[0] + '</g></g>';
    var g = '', out = {}; A.OUT.forEach(function (q) { out[q[0]] = 1; }); for (i = 0; i < 300; i++) if (!out[i]) { var c = A.cell(X, Y, i); g += A.pc(c[0], c[1], '#8FB0E2'); } s += part('<g class="own">' + g + '</g>', KP({ on: 0, now: [] }));
    // the first one of the time, and its healthy server
    s += part('<g class="own">' + A.pc(c0[0], c0[1], '#46536C') + '<rect x="' + (c0[0] - 4) + '" y="' + (c0[1] - 4) + '" width="25" height="25" rx="7" fill="none" stroke="#46536C" stroke-width="3"/></g><path class="own" d="M' + (c0[0] + 24) + ',' + (Y + 8) + ' H400 C440,' + (Y + 8) + ' 450,226 ' + (RX - 6) + ',226" fill="none" stroke="#46536C" stroke-width="2.6"/>', KP({ on: 2, off: 5, now: [], wait: '@first' }));
    s += D(RX, 98, w, '272 alarms in one group', 'Which one does the script show?', 1, 0, '', { off: 5, w2: '@which' }) + A.card('p22a', 0, RX, 206, { on: 2, now: ['2@web'], wait: '@first' }, { a: web }) + A.pill(RX + 512, 209, 'first in time', '', { on: 2, off: 5, wait: '@time' });
    s += D(RX, 260, w, 'web-17 is healthy', 'So Max looked at the wrong place', 2, '@sent', 'bad', { w2: '@wrong', off: 5 });
    s += part('<path class="own" d="M' + (c0[0] + 8) + ',' + (Y + 34) + ' V' + (c1[1] - 12) + '" stroke="' + BLUE + '" stroke-width="4" stroke-dasharray="2 9" stroke-linecap="round"/>', KP({ on: 3, off: 4, now: [], wait: '@looks' })) + D(RX, 368, w, 'It looks for the name of the place', 'rack-7, and not a server in it', 3, '@names', 'blue', { off: 5, w2: '@not' });
    s += part('<g class="own">' + A.pc(c1[0], c1[1], '#1F4F9E') + '<rect x="' + (c1[0] - 4) + '" y="' + (c1[1] - 4) + '" width="25" height="25" rx="7" fill="none" stroke="' + BLUE + '" stroke-width="4"/></g>', KP({ on: 4, now: [], wait: '@one' })) + part('<path class="own" d="M' + (c1[0] + 24) + ',' + (c1[1] + 8) + ' H400 C440,' + (c1[1] + 8) + ' 450,496 ' + (RX - 6) + ',496" fill="none" stroke="' + BLUE + '" stroke-width="3"/>', KP({ on: 4, off: '5@now', now: [], wait: '@one' }));
    s += A.card('p22b', 9, RX, 476, { on: 4, now: ['4@network', '5@first'], wait: '@one' }, { a: box }) + A.pill(RX + 512, 479, 'No. 187', '', { on: 5, off: '5@now', wait: '@one' });
    s += A.pill(X + 508, 104, 'the first line', 'good', { on: 5, wait: '@first' });
    s += D(RX, 200, w, 'Number 187 in the storm', 'Now the first line of the group', 5, '@now', 'good', {}) + D(RX, 314, w, 'A good guess, not a proof', 'The script does not know if it is true', 6, '@guess', '', {}) + part(A.hl(RX, 428, w, 104, 20) + '<rect class="sheet" x="' + RX + '" y="428" width="' + w + '" height="104" rx="15"/>' + text(RX + 24, 490, 'Max looks at the box', { s: 'font-size:26px;font-weight:650' }), KP({ on: 6, now: ['6@look'], wait: '@max' })) + A.nbox(RX + 330, 450, 320, 60, 'dead', { on: 6, now: [], wait: '@look' }, 'network box');
    return { s: s, dy: 0, go: A.ev(6, function (n, mv) { k.see('p22a', n < 5); var d = [X - 12 - RX, 101 - 476]; if (n === 5 && mv) { var a = L(5, '@now', 0); k.fly('p22b', mv, [[0, [0, 0], 1], [a, [0, 0], 1, E], [a + 900, d, 1]]); } else k.fly('p22b', false, [[0, n >= 5 ? d : [0, 0], 1]]); }) };
  };

  // the second night: the racks in the order of the output, [name, alarms, the first machine]
  var RK = [['rack-4', 20], ['rack-3', 18], ['rack-2', 18], ['rack-6', 15], ['rack-5', 15], ['rack-1', 10]], NS = '#8C7A3E', DISK = '#7A5FB4';
  var dns = function (x, y, w, dead, o) { return part(A.hl(x, y, w, 104, 22, dead) + '<g transform="translate(' + x + ' ' + y + ')">' + k.rack(w, 104, dead ? 'dead' : '', 'dns-1') + '</g>' + k.known('dns', x + 42, y + 70, 34, dead ? { state: 'dead' } : 0) + text(x + 68, y + 78, 'name server', { s: 'font-size:22px;font-weight:650' }), KP(o)); };

  S[23] = function () {
    var s = '', i, X = 96, sheet = function (x, name, n, sub, o) { var g = '', j; for (j = 0; j < n; j++) g += A.pc(x + 22 + j % 20 * 16.6, 178 + Math.floor(j / 20) * 16.6, '#8FB0E2').replace(/width="17" height="17"/, 'width="13" height="13"'); return part(A.hl(x, 104, 374, 330, 20) + '<rect class="sheet" x="' + x + '" y="104" width="374" height="330" rx="14"/>' + k.known('document', x + 36, 140, 38) + text(x + 66, 148, name, { s: 'font-size:25px;font-weight:650' }) + text(x + 352, 148, sub, { a: 'end', c: 'k', s: 'font-size:21px' }) + '<g class="own">' + g + '</g>', KP(o)); };
    s += sheet(X, 'alarms.csv', 300, 'night 1', { on: 0, off: 4, now: ['1@night'] });
    [['1. near in time', '@rules'], ['2. the same place', '@rules'], ['3. equal words, limit 0.6', '@limit']].forEach(function (q, i) { var y = 128 + i * 98, o = { on: 1, off: 4, now: ['1' + q[1]], wait: L(1, q[1], 0) + (i === 1 ? 260 : 0) }; s += part('<path class="own" d="M476,' + (y + 39) + ' H506" stroke="' + BLUE + '" stroke-width="3.4" stroke-linecap="round"/>' + A.hl(512, y, 274, 78, 18) + '<rect class="sheet" x="512" y="' + y + '" width="274" height="78" rx="13"/>' + text(532, y + 47, q[0], { s: 'font-size:22px;font-weight:650' }), KP(o)); });
    s += D(X, 462, 690, 'The good result is no surprise', 'Max knew the questions before the test', 2, '@surprise', '', { off: 4, w2: '@knew' });
    s += sheet(810, 'night2.csv', 96, '96 alarms', { on: 3, off: 4, now: ['3@second'], wait: '@takes' }) + D(810, 462, 374, 'A new night', 'It made no rule', 3, '@not', 'blue', { off: 4 });
    s += part('<g class="own"><rect x="810" y="104" width="374" height="330" rx="14" fill="#fff" fill-opacity=".6" stroke="#A9B9D6" stroke-width="2" stroke-dasharray="9 7"/></g>' + text(997, 278, 'And a new night?', { a: 'middle', c: 'k', s: 'font-size:27px;font-weight:600' }), KP({ on: 2, off: '3@takes', now: [], wait: '@test' }));
    // the map: the name server and the machines that ask it
    var PQ = [[96, 112], [96, 292], [96, 472], [944, 112], [944, 292], [944, 472]], NM = [['web-1', 'web-2'], ['web-6', 'web-7'], ['app-1', 'app-2'], ['db-1', 'db-2'], ['mail-1', 'mail-2'], ['app-9', 'app-10']], RN = ['rack-5', 'rack-6', 'rack-3', 'rack-1', 'rack-2', 'rack-4'], CX = 500, CY = 312, ask = ['orders?', 'prices?', 'bank?', 'orders?', 'orders?', 'bank?'];
    PQ.forEach(function (p, i) { var left = i < 3, ax = left ? p[0] + 240 : p[0], bx = left ? CX - 8 : CX + 288, my = p[1] + 72, ty = CY + 26 + (i % 3) * 26, o = { on: 5, now: ['5@machines'], wait: L(5, '@all', 0) + i * 110 }, o4 = { on: 4, now: ['5@machines'], wait: L(4, '@gives', 0) + i * 110 };
      s += A.frame(p[0], p[1], 240, 144, RN[i], o4) + part(NM[i].map(function (q, j) { return '<g class="own"><rect x="' + (p[0] + 16) + '" y="' + (p[1] + 42 + j * 46) + '" width="208" height="38" rx="8" fill="#fff" stroke="#8896AE" stroke-width="1.6"/><circle cx="' + (p[0] + 206) + '" cy="' + (p[1] + 61 + j * 46) + '" r="5" fill="#38B26A"/></g>' + text(p[0] + 30, p[1] + 69 + j * 46, q, { s: 'font-size:22px;font-weight:600' }); }).join(''), KP(Object.assign({}, o4, { now: [] })));
      s += part('<path class="own" d="M' + ax + ',' + my + ' C' + (ax + (left ? 70 : -70)) + ',' + my + ' ' + (bx + (left ? -70 : 70)) + ',' + ty + ' ' + bx + ',' + ty + '" fill="none" stroke="' + '#C07F6E' + '" stroke-width="3" stroke-dasharray="8 7"/>', KP(Object.assign({}, o, { now: [] }))) + part(text(ax + (left ? 14 : -14), my - (i % 3 === 0 ? 18 : i % 3 === 1 ? 18 : -30), ask[i], { a: left ? 'start' : 'end', s: 'font-size:22px;font-weight:600;fill:#5F6F8C' }), KP(Object.assign({}, o, { now: [] }))); });
    s += dns(CX, CY, 280, 1, { on: 4, now: ['4@dead', '5@without'], wait: 0 }) + D(CX - 40, 112, 360, 'A name server', 'Gives the address for a name', 4, '@machine', '', { w2: '@address' });
    s += part(text(640, 456, 'No address', { a: 'middle', s: 'font-size:25px;font-weight:650;fill:#8E3A26' }), KP({ on: 5, now: [], wait: '@without' }));
    s += part('<g class="own"><rect x="956" y="511" width="216" height="44" rx="10" fill="none" stroke="' + BAD + '" stroke-width="3.6"/></g>' + k.known('disk', 1118, 533, 32, { state: 'dead' }), KP({ on: 6, now: [], wait: '@broken' })) + D(CX - 40, 520, 360, 'A second fault: app-9', 'Its disk is broken', 6, '@one', 'bad', { w2: '@broken' });
    return { s: s, dy: 0 };
  };

  S[24] = function () {
    k.dir = 'alarm-storm'; var s = '', X = 88, w = 172, h = 138, out = ['  20  app-12: cannot find the name bank', '  18  app-2: cannot find the name bank', '  18  mail-1: cannot find the name orders', '  15  web-10: cannot find the name orders', '  15  web-4: cannot find the name orders', '  10  db-2: cannot find the name bank', '6 groups', 'hidden: 2, split: 76, right: 18'];
    RK.forEach(function (q, i) { var x = X + i % 3 * (w + 10), y = 98 + Math.floor(i / 3) * (h + 12), g = '', j; for (j = 0; j < q[1]; j++) g += A.pc(x + 14 + j % 7 * 21, y + 44 + Math.floor(j / 7) * 24, i === 0 && (j === 10 || j === 13) ? DISK : NS);
      s += A.frame(x, y, w, h, q[0], { on: 1, now: ['1@rack'], wait: L(1, '@six', 0) + i * 90 }, '', String(q[1])) + part('<g class="own">' + g + '</g>', KP({ on: 1, now: [], wait: L(1, '@six', 0) + i * 90 })) + part('<path class="own" d="M' + (x + w / 2) + ',' + (y + h + 1) + ' V' + 404 + '" stroke="' + NS + '" stroke-width="3"/>', KP({ on: 1, now: [], wait: '@one#2' })); });
    s = s.replace(/<path class="own" d="M[\d.]+,237 V404"[^>]*>/g, '');
    s += part('<path class="own" d="M' + (X + w / 2) + ',404 H' + (X + 2 * (w + 10) + w / 2) + '" stroke="' + NS + '" stroke-width="3"/><path class="own" d="M' + (X + w + 10 + w / 2) + ',404 V420" stroke="' + NS + '" stroke-width="3"/>', KP({ on: 1, now: [], wait: '@one#2' })) + dns(X + 128, 424, 280, 1, { on: 1, now: ['1@server', '5@server'], wait: '@name' });
    [10, 13].forEach(function (j, i) { s += part('<rect class="own" x="' + (X + 14 + j % 7 * 21 - 4) + '" y="' + (98 + 44 + Math.floor(j / 7) * 24 - 4) + '" width="25" height="25" rx="7" fill="none" stroke="' + BAD + '" stroke-width="3.8"/>', KP({ on: 2, now: [], wait: '@disk' })); });
    s += TT.box(10) + TT.line(0, '$ python3 group.py night2.csv \\', { on: 0, now: [], wait: 0 }) + TT.line(1, '    --by time,place,words', { on: 0, now: [], wait: 0 });
    out.forEach(function (q, i) { s += TT.line(i + 2, q, { on: i < 7 ? 1 : 2, now: i === 6 ? ['1@six'] : i === 7 ? ['2@split', '3@eighteen'] : [], wait: i < 7 ? 100 + i * 60 : 0 }); });
    s += A.score(TT.X, 520, TT.W, [2, 76, 18], [{ on: 2, off: 4, now: ['2@hidden'], wait: '@hidden' }, { on: 2, off: 4, now: ['2@split'], wait: '@seventy' }, { on: 3, off: 4, now: ['3@eighteen'], wait: '@eighteen' }]);
    s += D(TT.X, 520, TT.W, 'The rule asks: which rack is broken?', 'But this fault was not in one rack', 4, '@rule', 'bad', { off: 5, w2: '@fault' });
    s += k.duoI('document', TT.X, 520, TT.W, 'places.csv: who stands where', 'Not in the list: who needs whom', { on: 5, off: 6, now: ['5@list'], wait: '@list' }, {}, { on: 5, off: 6, wait: '@not' });
    [['Fault of a rack', 'Trust the script', 'good', '@trust', X], ['Fault of a shared service', 'Do not trust it', 'bad', '@not', X + 550]].forEach(function (q) { s += D(q[4], 546, q[4] === X ? 536 : 546, q[0], q[1], 6, q[3], q[2], {}); });
    return { s: s, dy: 0 };
  };
})();
