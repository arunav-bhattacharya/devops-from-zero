/* Steps 2 to 6: what green meant, the spare wheel (night and day), and the line of time with its two lengths. */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, text = k.text, L = k.when, KP = t.KP, NAVY = k.NAVY, V = k.V74, db = k.db, o = V.o;

  S[2] = function () {
    var s = '', Y = 280, card = function (x, w, h, inner, q) { return V.sheet(x, Y - h / 2, w, h, inner, q); };
    s += V.who('Emma', 300, 470, 3.4, 'Emma, engineer', o(1, 0, 2, ['1@emma']));
    s += k.duoI('practice-desk', 600, 170, 500, 'Practice Desk', 'The app for medical practices', o(1, '@practice', 2, ['1@practice']), {}, o(1, '@practice', 2));
    s += V.sheet(600, 320, 500, 130, V.lampD(652, 385, 1) + text(690, 380, 'The backup: green', V.fz(30, V.OK, 700)) + text(690, 420, 'each night', V.fz(24)), o(1, '@green', 2)) + V.ask(1100, 320, o(1, '@test', 2), 26);
    // the way of the night job
    s += db.cyl(548, Y - 105, 184, 210, 'practice', o(2, '@database', 0, ['2@database'])) + V.cx(640, Y - 128, 'The database', o(2, '@database'), 26);
    s += V.pill(640, Y + 144, 'It keeps the lists of medicines', 0, o(2, '@keeps', 3), 25);
    s += card(96, 290, 180, V.clockD(166, Y - 24, 46, 1, 0) + text(232, Y - 26, '01:00', V.fz(34, 0, 700)) + text(232, Y + 8, 'each night', V.fz(23, V.MUT, 550)) + k.known('shell', 134, Y + 60, 36) + text(166, Y + 68, 'backup.sh', V.fz(24)), o(3, '@morning', 0, ['3@script'])) + V.cx(241, Y - 128, 'The script', o(3, '@script'), 26);
    s += V.arr('M400,' + Y + ' H520', [534, Y], o(3, '@database'), NAVY, { w: 4, k: 1.3 }) + V.arr('M746,' + Y + ' H880', [894, Y], o(3, '@write'), NAVY, { w: 4, k: 1.3 });
    s += card(908, 276, 180, k.known('source', 1046, Y - 34, 62) + '<text class="mono own" x="1046" y="' + (Y + 34) + '" text-anchor="middle" style="font-size:24px;font-weight:650;fill:#1F2A44">practice.sql</text>', o(3, '@file', 0, ['3@file', '4@file'])) + V.p(text(1046, Y + 68, 'All the data', V.mid(23, V.MUT, 550)), o(3, '@file', '7@patient')) + V.cx(1046, Y - 128, 'One file', o(3, '@file', '4@backup'), 26) + V.cx(1046, Y - 128, 'The backup', o(4, '@backup'), 28, V.OK);
    s += V.pill(1046, Y + 124, 'A second copy', 0, o(4, '@copy', 5), 24);
    s += k.exit(166, 456, 0, o(5, '@zero', 0, ['5@zero']), { z: 72 }) + V.tx(218, 465, 'The code', o(5, '@code'), 24) + V.arr('M166,376 V396', [166, 410], o(5, '@ends'), NAVY, { a: 90 });
    s += V.arr('M340,456 H440', [454, 456], o(5, '@sign'), '#3F8F5F', { w: 4, k: 1.3 }) + V.sheet(470, 412, 340, 88, V.lampD(516, 456, 1) + text(550, 465, 'The sign is green', V.fz(27, V.OK, 700)), o(5, '@sign', 0, ['5@green', '6@green']), 'ok');
    s += V.sign(1184, Y - 90, 0, o(6, '@there'), 1.3);
    [['What is in the file?', 96, '@what'], ['How long is the way back?', 654, '@come']].forEach(function (q) { s += V.sheet(q[1], 546, 530, 92, text(q[1] + 92, 603, q[0], V.fz(30, 0, 700)), o(6, q[2], 0, ['6' + q[2]])) + V.ask(q[1] + 48, 592, o(6, q[2]), 25); });
    // the proof: one wrong option (boxes.log)
    s += k.exit(166, 456, 0, o(7, 0, 0, ['7@zero']), { z: 72 }) + V.pill(1010, 404, 'One wrong option', 0, o(7, '@option'), 25) + V.pill(1010, 458, '0 patients in the file', 'bad', o(7, '@patient', 0, ['7@patient']), 28);
    return { s: s, dy: 0 };
  };

  // the two places of the wheel: a dark road, and a house by day
  var night = function () { var i, s = '<g class="own"><rect x="96" y="92" width="1088" height="552" rx="24" fill="#26314D"/><path d="M96,430 H1184 V620 a24,24 0 0 1 -24,24 H120 a24,24 0 0 1 -24,-24 Z" fill="#3A4560"/><path d="M96,430 H1184" stroke="#5A6786" stroke-width="2.400"/>'; for (i = 0; i < 34; i++) s += '<circle cx="' + (120 + (i * 197) % 1040) + '" cy="' + (112 + (i * 83) % 250) + '" r="' + (1.6 + i % 3 * .6) + '" fill="#C9D6F0" fill-opacity=".8"/>'; for (i = 0; i < 9; i++) s += '<path d="M' + (120 + i * 122) + ',612 h64" stroke="#8D9AB8" stroke-width="7" stroke-linecap="round"/>'; return s + '<path d="M196,140 a34,34 0 1 0 26,56 a28,28 0 0 1 -26,-56 z" fill="#E7ECF7"/></g>'; };
  var ct = function (x, y, s, q, z, c) { return V.cx(x, y, s, q, z || 26, c || '#F1F4FA'); };
  S[3] = function () {
    var s = '', CX = 372, CY = 432, Z = 4.9, car = function (f, q) { return part(k.draw('Car74', CX, CY, Z, Object.assign({ night: 1 }, f)), KP(Object.assign({ now: [] }, q))); }, WX = 890, WY = 300, R = 118;
    s += V.p(night(), o(0));
    s += car({}, o(0, 0, '1@lies')) + car({ open: 1 }, o(1, '@lies', '1@floor')) + car({ open: 1, floor: 1 }, o(1, '@floor', '2@loses')) + car({ open: 1, floor: 1, flat: 1 }, o(2, '@loses'));
    // the wheel under the floor, large
    s += V.p('<g class="own"><circle cx="' + WX + '" cy="' + WY + '" r="' + (R + 26) + '" fill="#4A5672" stroke="#8D9AB8" stroke-width="3"/><path d="M' + (WX - R - 24) + ',' + (WY + 20) + ' L516,428" stroke="#8D9AB8" stroke-width="3" stroke-dasharray="3 9" stroke-linecap="round"/></g>' + V.wheelD(WX, WY, R, { dust: 1 }), o(1, '@wheel')) + ct(WX, 182 - 44, 'The spare wheel', o(1, '@wheel'), 28);
    s += ct(WX, 484, 'Under the floor, for years', o(1, '@years', 2), 26);
    s += V.pill(330, 590, 'No air', 'bad', o(2, '@loses', 0, ['2@loses']), 26);
    s += part(k.draw('Figure', 676, 590, 3.1, { who: 'cu4' }), KP(o(2, '@you'))) + V.pill(676, 618, 'You', 0, o(2, '@you'), 22);
    s += V.pill(1080, 236, 'Air in it?', 'look', o(3, '@air', 0, ['3@air']), 27) + V.hole(800, 510, 180, 92, '', o(3, '@tool')) + V.pill(890, 556, 'The tool?', 'look', o(3, '@tool', 0, ['3@tool']), 27);
    s += V.pill(1080, 400, 'The first time', 'look', o(4, '@never', 0, ['4@never']), 27) + V.p(V.clockD(1080, 530, 52, 1, 20), o(4, '@how')) + V.pill(1080, 612, 'How long?', 'look', o(4, '@how', 0, ['4@how']), 24);
    s += V.pill(390, 132, 'Too late to ask', 'bad', o(5, '@late', 0, ['5@late']), 30);
    return { s: s, dy: 0 };
  };

  S[4] = function () {
    var s = '', T = {}, CX = 372, CY = 452, Z = 4.9, car = function (f, q) { return part(k.draw('Car74', CX, CY, Z, f), KP(Object.assign({ now: [] }, q))); }, WX = 806, WY = 470, R = 74;
    s += V.p('<g class="own"><rect x="96" y="92" width="1088" height="552" rx="24" fill="#EAF2FB"/><path d="M96,430 H1184 V620 a24,24 0 0 1 -24,24 H120 a24,24 0 0 1 -24,-24 Z" fill="#D9E5DA"/><path d="M96,430 H1184" stroke="#B9CDBB" stroke-width="2.400"/><circle cx="1110" cy="160" r="32" fill="#F0D68A"/></g>', o(0));
    s += part(k.draw('HomeHouse', 640, 316, 2.2, { tone: 'blue' }), KP(o(0)));
    s += car({ open: 1, floor: 1 }, o(0, 0, '1@try')) + car({ open: 1, floor: 1, noSpare: 1 }, o(1, '@try'));
    s += part(k.draw('Figure', 668, 600, 3, { who: 'cu4' }), KP(o(0))) + V.pill(668, 624, 'You', 0, o(0), 21);
    s += V.p(V.wheelD(WX, WY, R, { flat: 1, dust: 1 }), o(1, '@try', '2@pump')) + V.p(V.wheelD(WX, WY, R), o(2, '@pump', '3@change')) + V.g('v4', V.wheelD(0, 0, R)) + V.g('q4', V.wheelD(0, 0, R, { dust: 1 })) + V.pill(WX, 374, 'No air', 'bad', o(2, '@no', '2@pump'), 25) + V.pill(WX, 374, 'Air again', 'ok', o(2, '@pump', '3@change'), 25) + V.pill(WX, 374, 'The old wheel', 0, o(3, L(3, '@change', 0) + 900), 23);
    s += V.pill(290, 130, 'Saturday, in daylight', 0, o(1, '@saturday', '5@saturday'), 27);
    s += V.p(V.pumpD(930, 550, 1.35), o(2, '@pump', '4@spare')) + V.p(V.clockD(1090, 330, 62, 10, 25), o(3, '@clock')) + V.pill(1090, 426, '25 minutes', 'ok', o(3, '@twenty', '4@restore'), 27);
    s += V.pill(300, 606, 'The spare wheel = the backup', 'look', o(4, '@spare', 0, ['4@backup']), 25) + V.pill(1022, 430, 'The change = the restore', 'look', o(4, '@restore', 0, ['4@restore']), 24);
    s += V.pill(290, 130, 'This Saturday = the test', 'look', o(5, '@saturday', 0, ['5@test']), 29) + V.pill(880, 130, 'Practice Desk: no test', 'bad', o(5, '@practice', 6), 27);
    s += V.p('<g class="own" transform="translate(170 478)"><rect width="128" height="96" rx="9" fill="#fff" stroke="#5B6B85" stroke-width="2"/><path d="M0,28 V9 a9,9 0 0 1 9,-9 H119 a9,9 0 0 1 9,9 V28 Z" fill="#7A5FB4"/></g>' + text(234, 536, 'Older', V.mid(24, 0, 700)) + text(234, 563, 'than today', V.mid(20, V.MUT, 600)), o(6, '@older'));
    T.v4 = [[WX, WY, 0], [3, '@change', { o: 1 }, 40], [3, '@change', { x: CX + 9 * Z, y: CY + 13.3 * Z, s: .5 }, 900], [3, '@change', { o: 0 }, 120]]; T.q4 = [[CX + 9 * Z, CY + 13.3 * Z, 0, .5], [3, '@change', { o: 1 }, 60], [3, '@change', { x: WX, y: WY, s: 1 }, 900]];
    return { s: s, dy: 0, go: V.life(6, T) };
  };

  // the doctors and Emma, below the line
  var talk = function (n, q1, a1, w) { return V.who('Emma', 152, 622, 1.15, '', o(n, '@emma')) + V.say(224, 546, 430, q1, 'l', o(n, '@how')) + V.who(V.clara, 1130, 622, 1.15, '', o(n, '@doctors')) + V.say(1056 - w, 546, w, a1, 'r', o(n, '@they')); };
  S[5] = function () {
    var s = '', X = V.tl.X, Y = V.tl.y, sh = 26, T = { b5: [[0, 0], [4, '@five', { x: V.bandAt('rpo', sh) }, 900]] };
    s += V.cx(640, 330, 'What is missing?', o(1, '@what', '1@line'), 58, V.BLUE, 700);
    s += V.axis(o(1, '@line')) + V.band('b5', 'rpo', o(3, '@fourteen')) + V.papers('rpo', 14, o(3, '@fourteen', '4@five'));
    s += V.mark(1, '01:00', 'backup', 0, o(2, '@backup')) + V.mark(15, '15:00', 'wrong command', 'bad', o(2, '@wrong'));
    s += V.pill(X(8), Y - 118, '14 hours of work: lost', 'bad', o(3, '@lost', '4@five'), 29);
    s += talk(4, ['How much can you write again?'], ['Five minutes'], 190);
    s += V.pill(X(15) - 10, Y - 118, '5 minutes', V.RPO, o(4, '@five'), 29);
    s += V.name('rpo', 96, 480, o(5, '@called', 0, ['5@recovery'])) + V.stem('rpo', X(15) - 10, 160, Y - 146, o(5, '@called')) + V.p('<path class="own" d="M580,160 H' + (X(15) - 10) + '" stroke="' + V.RPO[1] + '" stroke-width="3.500" stroke-linecap="round" stroke-dasharray="1 9"/>', o(5, '@called'));
    s += V.arr('M' + (X(15) - 100) + ',' + (Y - 42) + ' H' + (X(15) - sh - 18), [X(15) - sh - 5, Y - 42], o(6, '@last'), V.RPO[1], { w: 4, k: 1.4 }) + V.pill(X(15) - 304, Y - 42, 'The last moment that comes back', V.RPO, o(6, '@last', 0, ['6@last']), 25);
    return { s: s, dy: 0, go: V.life(6, T) };
  };

  S[6] = function () {
    var s = '', X = V.tl.X, Y = V.tl.y, T = { b6a: [[V.bandAt('rpo', 26), 0]], b6: [[0, 0], [4, '@one', { x: V.bandAt('rto', 39) }, 900]] };
    s += V.axis(o(0)) + V.band('b6a', 'rpo', o(0)) + V.band('b6', 'rto', o(3, '@eleven')) + V.mark(1, '01:00', 'backup', 0, o(0)) + V.mark(15, '15:00', 'wrong command', 'bad', o(0));
    s += V.name('rpo', 96, 480, o(0, 0, 0, ['7@rpo', '7@back']));
    s += V.pill(X(20.5), Y - 42, 'What comes after it?', V.RTO, o(1, '@after', '3@eleven'), 28);
    s += k.duoI('practice-desk', 96, 540, 420, 'Practice Desk is stopped', 'Nobody can trust a list', o(2, '@stops', 4, ['2@stops']), {}, o(2, '@nobody', 4)) + V.who(V.clara, 700, 622, 1.15, '', o(2, '@doctors', 4)) + V.note(784, 536, 250, 104, o(2, '@paper', 4), 'The doctors') + V.tx(804, 610, 'write on paper', o(2, '@paper', 4), 25);
    s += V.mark(26, '02:00', 'the app is back', 0, o(3, '@morning', '4@one')) + V.pill(X(20.5), Y - 118, '11 hours', 'bad', o(3, '@eleven', '4@one'), 29);
    s += talk(4, ['How long can you work on paper?'], ['One hour'], 146);
    s += V.pill(X(16) + 42, Y - 110, '1 hour', V.RTO, o(4, '@one', '7@forward'), 29);
    s += V.name('rto', 704, 480, o(6, '@called', 0, ['6@recovery', '7@rto', '7@forward']));
    s += V.note(662, 536, 236, 104, o(5, '@sheets'), 'After one hour') + V.tx(680, 610, 'too many sheets', o(5, '@sheets'), 25, V.CLAY);
    // the two directions
    s += V.arr('M' + (X(15) - 40) + ',' + (Y - 42) + ' H' + (X(8)), [X(8) - 14, Y - 42], o(7, '@back'), V.RPO[1], { a: 180, w: 7, k: 2 }) + V.arr('M' + (X(16) + 14) + ',' + (Y - 42) + ' H' + X(22), [X(22) + 14, Y - 42], o(7, '@forward'), V.RTO[1], { w: 7, k: 2 });
    s += V.cx(X(11), Y - 64, 'looks back', o(7, '@back'), 27, V.RPO[2]) + V.cx(X(19.4), Y - 64, 'looks forward', o(7, '@forward'), 27, V.RTO[2]);
    return { s: s, dy: 0, go: V.life(7, T) };
  };
})();
