/* Steps 25 to 28: the test of Sam, twenty old evenings, the sure voice, a larger model. The cells stand at their real numbers: labs/night-assistant/recorded/cases-checked.json and redo/brief/runs/d70/cases-9b.json. */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, text = k.text, L = k.when, KP = t.KP, H = k.n70, M = k.llm, o = M.o, big = M.big, mid = M.mid, E = 'cubic-bezier(.45,0,.2,1)';
  var all = H.seq(0, 59);

  S[25] = function () {
    k.dir = 'night-assistant';
    var s = '', X = 96, W = 1088;
    s += '<g id="g25">' + M.box(X, 92, 532, 112, big(X + 26, 132, 'If this cause is true, and I ...', 24, 650) + k.known('report-py', X + 44, 172, 38) + big(X + 74, 180, 'stop report.py', 27, 700), o(1, '@true', ['1@cause', '2@stops'])) + M.ghost(652, 92, 532, 112, 'what must I see?', o(1, '@what', ['1@see'], '2@next')) + M.box(652, 92, 532, 112, big(678, 132, '... then I must see:', 24, 650) + k.known('bookshop', 696, 172, 38) + big(726, 180, 'the next order is saved', 27, 700), o(2, '@next', ['2@next', '4@order']), 'blue') + '</g>';
    s += M.box(X, 236, W, 96, k.known('report-py', X + 50, 284, 54) + big(X + 94, 276, 'If he is wrong: a late report', 27, 700) + text(X + 94, 312, 'This test costs little', { s: 'font-size:24px' }), o(3, '@report', ['3@report'], 4));
    k.shell = 'bash';
    s += t.term(X, 222, 910, 206, 'Server of the shop, our copy of the evening', o(4, 0, [])); k.shell = 'zsh';
    s += t.typ('c25', X + 12, 286, 886, '$ docker compose stop report', o(4, 0, []), L(4, '@copy', 0), 44) + t.cmd(X + 12, 322, 886, '$ docker compose logs --no-log-prefix --tail 2 shop', o(4, '@order', []));
    s += t.cmd(X + 12, 362, 886, '20:15:06 ' + H.R('ERROR') + ' order 1221 not saved: remaining connection slots ...', o(4, '@order+300', [])) + t.cmd(X + 12, 396, 886, H.G('20:15:11 INFO order 1222 saved'), o(4, '@twelve', ['4@saved']));
    s += part('<rect class="hl" x="1016" y="216" width="174" height="218" rx="20"/><rect class="own" x="1022" y="222" width="162" height="206" rx="16" fill="#F1F7F0" stroke="#8FB38A" stroke-width="2"/>' + mid(1103, 256, 'Sam', 24, 700, '#3F5F3B'), KP(o(4, 0, ['4@he']))) + H.sw(1103, 322, 1, 0, o(4, 0)) + H.hand('h25', 1100, 338, 2.9, o(4, '@stops'));
    s += M.box(X, 452, 532, 84, k.tick(X + 34, 494) + big(X + 62, 502, 'The test proves the cause', 26, 700, M.GOOD), o(5, '@proves', ['5@test']), 'ok') + M.box(652, 452, 532, 84, k.xmark(686, 494) + big(714, 502, 'The sure voice proves nothing', 26, 700, M.BAD), o(5, '@sure', ['5@voice']), 'bad');
    s += t.ide(X, 552, 640, 94, 'report.py', o(6, 0, ['6@script'])) + t.src(X + 10, 618, 620, 17, 'c.close()  <tspan fill="#7A7E85"># the shelf is ready</tspan>', o(6, '@closes', ['6@closes']), 'add');
    s += M.box(752, 552, 432, 94, big(774, 588, '20:15  report.py stopped', 23, 700) + text(774, 624, 'Evidence: ./count.sh', { s: 'font-size:22px' }), o(7, '@time', ['7@time', '7@evidence']), 'sand') + t.txt(1164, 624, 'Sam', o(7, '@own'), { a: 'end', s: 'font-size:28px;font-weight:700;font-style:italic;fill:#1D4FA3' });
    return k.typed({ s: s, dy: 0, go: M.down('g25', 3, 130, 7) }, 7);
  };

  var CAUSE = ['script holds all', 'mail holds all', 'import holds all', 'disk is full', 'backup fills disk', 'old certificate', 'old password', 'a name is gone', 'lock on a table', 'missing column', 'memory is full', 'wrong clock', 'network is down', 'read-only copy', 'firewall', 'bank is silent', 'rows removed', 'fault in the shop', 'web page is silent', 'a log is missing'];
  // the numbers 1 to 20 over the columns: blue = a log shows the cause, sand = no log does
  var heads = function (y, op) { return part(H.seq(0, 19).map(function (i) { return mid(96 + i * 54.7 + 23.5, y, String(i + 1), 20, 650, i > 15 ? '#8A5F22' : '#1D4FA3'); }).join(''), KP(op)); };
  S[26] = function () {
    k.dir = 'night-assistant';
    var s = '', chip = function (i, op, kind) { var x = 96 + Math.floor(i / 5) * 275, y = 122 + (i % 5) * 45, c = { b: ['#E3ECFB', '#8FB0E4'], s: ['#F8EFE0', '#D8BC8C'] }[kind] || ['#fff', '#C3CDDD']; return part('<rect class="own" x="' + x + '" y="' + y + '" width="263" height="39" rx="9" fill="' + c[0] + '" stroke="' + c[1] + '" stroke-width="1.600"/>' + big(x + 12, y + 27, String(i + 1), 20, 700, '#5A6884') + text(x + 44, y + 27, CAUSE[i], { s: 'font-size:21px;font-weight:600' }), KP(op)); };
    s += '<g id="t26">' + t.txt(96, 108, 'Test set: twenty evenings, each with its true cause', o(2, '@test'), { s: 'font-size:24px;font-weight:700' });
    H.seq(0, 19).forEach(function (i) { s += chip(i, o(2, L(2, '@twenty', 0) + i * 70, i === 3 ? ['2@disk'] : [], i < 16 ? '3@sixteen' : '3@four')) + chip(i, i < 16 ? o(3, '@sixteen') : o(3, '@four', ['3@four']), i < 16 ? 'b' : 's'); });
    s += t.txt(96, 370, '16: a log shows the cause', o(3, '@sixteen'), { s: 'font-size:23px;font-weight:700;fill:#1D4FA3' }) + t.txt(1184, 370, '4: no log does. Right answer: “not known”', o(3, '@four'), { a: 'end', s: 'font-size:23px;font-weight:700;fill:#8A5F22' }) + '</g>';
    s += part('<g id="o26">' + mid(640, 290, 'One evening says little', 40, 700) + mid(640, 340, 'How good is it with other faults?', 29, 600) + '</g>', KP(o(1, 0, [], 2)));
    var C = t.chip(96, 408, 560, '$ python3 measure.py cases 3', o(4, '@asks')), Y = 458;
    s += C + t.txt(1184, 416, '20 x 3 = 60 answers', o(4, '@sixty', ['4@sixty']), { a: 'end', s: 'font-size:25px;font-weight:700' }) + heads(448, o(4, '@each'));
    [0, 1, 2].forEach(function (r) { s += H.sixty(Y, H.seq(r * 20, r * 20 + 19), '', o(4, L(4, '@three', 0) + r * 300)); });
    s += H.sixty(Y, H.OK4, 'ok', o(5, '@twenty')) + H.sixty(Y, H.not(H.OK4), 'bad', o(5, '@less'));
    s += t.txt(96, 634, '26 of 60 have the right words', o(5, '@right'), { s: 'font-size:26px;font-weight:700' }) + H.sixty(Y, [1, 4, 22, 48], 'bad', o(6, '@sentence')) + part([1, 4, 22, 48].map(function (i) { var q = H.at(96, Y, 20, H.G60[0], H.G60[1], H.G60[2], i); return '<rect class="own" x="' + (q[0] - 4) + '" y="' + (q[1] - 4) + '" width="55" height="48" rx="10" fill="none" stroke="#24345A" stroke-width="4"/>'; }).join(''), KP(o(6, '@sentence', [], 7))) + t.txt(520, 634, 'Really right: 22', o(6, '@wrong'), { s: 'font-size:26px;font-weight:700' });
    s += part('<rect class="own" x="' + (96 + 16 * 54.7 - 5) + '" y="' + (Y - 5) + '" width="223" height="146" rx="12" fill="none" stroke="#B4553F" stroke-width="4"/>', KP(o(7, '@four'))) + t.txt(1184, 634, '“Not known”: 1 of 12', o(7, '@one', [], 8), { a: 'end', s: 'font-size:26px;font-weight:700;fill:#8A5F22' }) + part((function () { var q = H.at(96, Y, 20, H.G60[0], H.G60[1], H.G60[2], 18); return '<rect class="own" x="' + (q[0] - 4) + '" y="' + (q[1] - 4) + '" width="55" height="48" rx="10" fill="none" stroke="#24345A" stroke-width="4"/>'; })(), KP(o(7, '@one'))) + t.txt(1184, 634, 'It opened no log', o(8, '@single'), { a: 'end', s: 'font-size:26px;font-weight:700;fill:' + M.BAD });
    return { s: s, dy: 0, go: M.down('t26', 4, 110, 8) };
  };

  S[27] = function () {
    var s = '', X = 96, W = 1088, c1 = [26, 40, 6.18];
    s += '<g id="v27">' + t.txt(X, 116, '34 wrong answers', o(1, 0), { s: 'font-size:26px;font-weight:700' }) + H.cards(X, 130, 34, c1[0], c1[1], c1[2], H.seq(0, 33), 'bad', o(1, 0));
    s += H.cards(X, 130, 34, c1[0], c1[1], c1[2], H.seq(27, 33), 'sand', o(1, '@doubt')) + part('<g class="own"><path d="M' + X + ',178 v7 q0,7 7,7 H' + (X + 27 * 32.18 - 14) + ' q7,0 7,-7 v-7" fill="none" stroke="#B4553F" stroke-width="3"/><path d="M' + (X + 27 * 32.18) + ',178 v7 q0,7 7,7 H1176 q7,0 7,-7 v-7" fill="none" stroke="#B98A4C" stroke-width="3"/></g>' + mid(X + 13.5 * 32.18, 222, '27 sound sure: no word of doubt', 24, 700, M.BAD) + mid(X + 30.5 * 32.18, 222, '7 with doubt', 24, 700, '#8A5F22'), KP(o(1, '@doubt'))) + '</g>';
    s += M.box(X, 240, 532, 58, k.xmark(X + 30, 269) + big(X + 56, 278, 'Do not listen to the voice', 24, 700), o(2, '@listen', ['2@voice']), 'bad') + M.box(652, 240, 532, 58, k.tick(682, 269) + big(708, 278, 'Look at the lines of the program', 24, 700), o(2, '@look', ['2@lines']), 'ok');
    var pile = function (x, name, n, g, on, w1, w2, kind) { var C = [24, 34, 5.4]; return M.box(x, 314, 532, 142, H.lamp(x + 38, 338, kind, .9) + big(x + 68, 349, name, 23, 700), o(on, w1)) + H.cards(x + 20, 366, 17, C[0], C[1], C[2], H.seq(0, n - 1), 'bad', o(on, w1)) + H.cards(x + 20, 366, 17, C[0], C[1], C[2], H.seq(0, g - 1), 'ok', o(on, w2)) + t.txt(x + 512, 349, g + ' of ' + n + ' right', o(on, w2), { a: 'end', s: 'font-size:23px;font-weight:700;fill:' + (kind ? M.GOOD : M.BAD) }); };
    s += pile(X, 'All logs read', 34, 22, 3, 0, '@twenty', 1) + pile(652, 'A log still closed', 26, 4, 4, 0, '@four', 0);
    // the gate: all read, and all quotes the same
    s += H.cards(X, 502, 10, 26, 24, 4.6, H.seq(0, 49), 'grey', o(5, 0)) + part('<rect class="hl" x="440" y="464" width="322" height="188" rx="20"/><g class="own"><rect x="446" y="470" width="310" height="176" rx="14" fill="#EDF6F5" stroke="#2A8280" stroke-width="2.400"/></g>' + k.known('fetch-py', 480, 504, 38) + big(508, 512, 'The check', 25, 700, '#1F6665') + k.tick(480, 556) + big(504, 564, 'all logs read', 24, 600) + k.tick(480, 604) + big(504, 612, 'all quotes the same', 24, 600), KP(o(5, '@logs', ['5@open', '5@quotes', '6@check'])));
    s += t.ar('M764,558 H806', [820, 558], o(5, '@all#2'), '#2A8280', { w: 5 }) + H.cards(834, 508, 5, 38, 46, 6, H.seq(0, 9), 'ok', o(5, '@ten')) + t.txt(834, 494, '10 passed, 10 right', o(5, '@right'), { s: 'font-size:24px;font-weight:700;fill:' + M.GOOD }) + t.txt(X, 490, '50 stay outside', o(6, '@out'), { s: 'font-size:24px;font-weight:700' }) + H.sam(1124, 560, 1, o(6, '@left')) + t.txt(834, 632, 'Not many are left', o(6, '@many'), { s: 'font-size:24px;font-weight:600' });
    return { s: s, dy: 0, go: M.levels('v27', [[0, [0, 150]], [2, [0, 0]]], 6) };
  };

  S[28] = function () {
    var s = '', X = 96, W = 1088, Y = 246, no4 = H.not(H.OK9), a16 = function (l) { return l.filter(function (q) { return q % 20 < 16; }); }, a4 = function (l) { return l.filter(function (q) { return q % 20 > 15; }); };
    var file = function (x, name, gb, w, op) { return part(H.hl(x, 92, 532, 82, 14) + '<rect class="own" x="' + x + '" y="92" width="532" height="82" rx="14" fill="#F1EEFA" stroke="#9C8CC8" stroke-width="2"/>' + k.known('llm', x + 40, 133, 46) + big(x + 74, 126, name, 24, 700) + '<g class="own"><rect x="' + (x + 74) + '" y="140" width="' + w + '" height="20" rx="6" fill="#8A78C0"/></g>' + M.end(x + 512, 126, gb, 24, 700), KP(op)); };
    s += '<g id="m28">' + file(X, 'Our model', '4.0 GB', 228, o(1, 0)) + file(652, 'A larger model', '7.6 GB', 433, o(1, '@asks', ['1@one', '1@large'])) + '</g>';
    s += heads(236, o(2, 0)) + H.sixty(Y, all, '', o(2, 0)) + H.sixty(Y, a16(H.OK9), 'ok', o(2, '@forty')) + H.sixty(Y, a16(no4), 'bad', o(3, '@eight')) + H.sixty(Y, a4(H.OK9), 'ok', o(4, '@only')) + H.sixty(Y, a4(no4), 'bad', o(5, '@eleven'));
    s += t.txt(X, 210, 'The same twenty evenings, three times', o(2, 0), { s: 'font-size:23px;font-weight:600' }) + t.txt(1184, 210, 'Right: 45 of 60', o(2, '@forty'), { a: 'end', s: 'font-size:25px;font-weight:700;fill:' + M.GOOD });
    s += part('<rect class="own" x="' + (X - 4) + '" y="' + (Y + 140) + '" width="' + (16 * 54.7 - 2) + '" height="44" rx="11" fill="#E6F4EA" stroke="#7FB08F" stroke-width="1.800"/>' + mid(X + 8 * 54.7, Y + 170, 'A log shows the cause: 44 of 48', 24, 700, M.GOOD), KP(o(3, '@forty', ['3@found']))) + part('<rect class="own" x="' + (X + 16 * 54.7 - 1) + '" y="' + (Y + 140) + '" width="215" height="44" rx="11" fill="#FBEBE6" stroke="#CF8F7C" stroke-width="1.800"/>' + mid(X + 18 * 54.7 - 3, Y + 170, 'No log: 1 of 12', 24, 700, M.BAD), KP(o(4, '@twelve', ['4@known'])));
    s += H.file(X, 446, 700, 122, 'Answer 38 of 60', o(5, '@most')) + t.cmd(X + 12, 510, 676, H.Y('CAUSE:') + ' The database is full, preventing it from ...', o(5, '@most', ['5@sure'])) + t.cmd(X + 12, 544, 676, 'NOT READ  ' + H.G('nothing'), o(5, '@most', ['6@check']));
    s += M.box(812, 446, 372, 122, big(836, 494, '15 wrong answers', 26, 700) + big(836, 540, '12 passed the check', 26, 700, M.BAD), o(6, '@fifteen', ['6@passed']), 'bad');
    s += M.box(X, 584, W, 62, k.known('test', X + 40, 615, 40) + big(X + 74, 624, 'The test of Sam stays: is the next order saved?', 27, 700, M.GOOD), o(7, '@test', ['7@stays']), 'ok');
    return { s: s, dy: 0, go: M.levels('m28', [[0, [0, 170]], [2, [0, 0]]], 7) };
  };
})();
