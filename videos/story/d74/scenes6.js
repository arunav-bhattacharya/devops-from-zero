/* Steps 30 to 32: when a dump is enough, dos and don'ts, the afternoon again. */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, text = k.text, L = k.when, KP = t.KP, NAVY = k.NAVY, V = k.V74, db = k.db, o = V.o;

  S[30] = function () {
    var s = '', Q = [['One day', 'and a small database', 'source', 'A dump each night', 'is enough', 2, '@day', '@enough'], ['Only minutes', 'may be lost', 'w74journal', 'Base copy and journal', 'as Emma has it now', 3, '@minutes', '@base'], ['It runs in a cloud', '', 'cloud', 'The backup of the cloud', 'you choose the time', 4, '@cloud', '@both']];
    s += V.tx(96, 126, 'How much may you lose?', o(1, 0), 34, V.BLUE, 700);
    Q.forEach(function (q, i) { var y = 152 + i * 126, lost = o(1, L(1, '@ask', 0) + i * 140, 0, [q[5] + q[6]]); s += V.sheet(96, y, 420, 106, '<circle class="own" cx="142" cy="' + (y + 53) + '" r="24" fill="#E3EAF5"/><text class="own" x="142" y="' + (y + 63) + '" text-anchor="middle" style="font-size:27px;font-weight:700;fill:#33529C">' + (i + 1) + '</text>' + text(184, y + (q[1] ? 48 : 63), q[0], V.fz(28, 0, 700)) + (q[1] ? text(184, y + 82, q[1], V.fz(24, V.MUT, 600)) : ''), lost);
      s += V.arr('M530,' + (y + 53) + ' H586', [600, y + 53], o(q[5], q[7]), NAVY, { w: 4, k: 1.3 }) + V.sheet(616, y, 568, 106, k.known(q[2], 670, y + 53, 60) + text(720, y + 48, q[3], V.fz(28, V.OK, 700)) + text(720, y + 82, q[4], V.fz(24, V.MUT, 600)), o(q[5], q[7], 0, [q[5] + q[7]])); });
    s += V.sheet(96, 540, 1088, 96, V.signD(146, 588, 0, 1.4) + text(190, 599, 'In all three: bring one back, and look at the clock', V.fz(32, V.OK, 700)), o(5, '@bring', 0, ['5@clock']), 'ok');
    return { s: s, dy: 0 };
  };

  S[31] = function () {
    return { s: k.dos([['The backup on a different computer', 'One broken disk can take all', 2, '@copy', '@because'], ['Look at the counter of failed pieces', 'Postgres goes on without the archive', 3, '@look', '@because'], ['Write the steps down', 'On a bad day, nobody remembers', 4, '@write', '@because']],
      [['Do not try it in the live database', 'It still has good data', 5, '@not', '@because'], ['A follower is not a backup', 'It copies each mistake', 6, '@not', '@because'], ['Do not trust green alone', 'First ask: what did it test?', 7, '@not', '@before']]), dy: 0 };
  };

  S[32] = function () {
    var s = '', X = function (h) { return 120 + (h - 14.6) * 560; }, Y = 300, c15 = X(15);
    s += V.who(V.clara, 226, 588, 2.1, 'Clara', o(0, 0, 4));
    s += V.sheet(420, 430, 500, 190, k.known('practice-desk', 470, 480, 52) + text(510, 490, 'Ines Holm', V.fz(30, 0, 700)), o(0, 0, 4)) + V.p('<g class="own"><rect x="444" y="526" width="452" height="70" rx="13" fill="#F6D5CB" stroke="#CF8F7C" stroke-width="1.800"/></g>' + text(468, 571, 'Medicine', V.fz(26, V.CLAY, 600)) + text(872, 571, 'Vitamin D', { a: 'end', s: 'font-size:30px;font-weight:700;fill:' + V.CLAY }), o(0, 0, '3@iron')) + V.p('<g class="own"><rect x="444" y="526" width="452" height="70" rx="13" fill="#DDF0E4" stroke="#3F8F5F" stroke-width="2"/></g>' + text(468, 571, 'Medicine', V.fz(26, V.OK, 600)) + text(872, 571, 'Iron', { a: 'end', s: 'font-size:30px;font-weight:700;fill:' + V.OK }), o(3, '@iron', 4)) + V.pill(1064, 560, '2 appointments: there', 'ok', o(3, '@appointment', 4), 21) + V.sign(920, 430, 0, o(3, '@iron', 4), 1.4);
    // the line of steps 5 and 6, now near the accident
    var ax = '<g class="own"><path d="M96,' + Y + ' H1168" stroke="#5B6B85" stroke-width="5" stroke-linecap="round"/><path d="M1164,' + (Y - 11) + ' L1184,' + Y + ' L1164,' + (Y + 11) + ' Z" fill="#5B6B85"/></g>';
    s += V.p(ax, o(0, 0, 4)) + V.p('<g class="own"><path d="M' + c15 + ',' + (Y - 86) + ' V' + (Y + 16) + '" stroke="#B4553F" stroke-width="4.500" stroke-linecap="round"/><circle cx="' + c15 + '" cy="' + Y + '" r="12" fill="#B4553F" stroke="#fff" stroke-width="3"/></g>' + text(c15, Y + 52, '15:00', V.mid(30, V.CLAY, 700)) + text(c15, Y + 82, 'wrong command', V.mid(23, V.CLAY, 600)), o(2, '@wrong', 4));
    s += V.p('<g class="own"><rect x="' + (c15 - 18) + '" y="' + (Y - 72) + '" width="16" height="62" rx="5" fill="' + V.RPO[1] + '"/></g>', o(2, '@minutes', 4)) + V.p('<path class="own" d="M' + (c15 - 26) + ',' + (Y - 41) + ' H' + (c15 - 40) + '" stroke="' + V.RPO[1] + '" stroke-width="3"/>' + V.pillD(c15 - 142, Y - 41, 'RPO: 1 minute', V.RPO, 24), o(2, '@minutes', 4));
    s += V.p('<g class="own"><rect x="' + (c15 + 3) + '" y="' + (Y - 72) + '" width="' + 560 + '" height="62" rx="9" fill="none" stroke="' + V.RTO[1] + '" stroke-width="2.600" stroke-dasharray="8 7"/></g>' + text(c15 + 560, Y + 48, '16:00', V.mid(28, 0, 700)) + text(c15 + 560, Y + 78, 'the limit', V.mid(23, V.RTO[2], 600)), o(2, '@knows', 4));
    s += V.p('<g class="own"><rect x="' + (c15 + 3) + '" y="' + (Y - 72) + '" width="373" height="62" rx="9" fill="' + V.RTO[0] + '" stroke="' + V.RTO[1] + '" stroke-width="2.600"/></g>' + text(c15 + 190, Y - 32, 'RTO: 40 minutes', V.mid(28, V.RTO[2], 700)), o(3, '@forty', 4)) + V.sign(c15 + 376, Y - 72, 0, o(3, '@forty', 4), 1.3);
    s += V.pill(640, 160, 'Look one more time', 0, o(1, '@look', 2), 30);
    // your turn
    s += V.cx(640, 150, 'Your turn', o(4, 0), 46, V.BLUE, 700);
    [['backup', 'Take the newest backup', 'of one database', 4, '@newest'], ['postgres', 'Bring it back', 'beside the live one', 5, '@bring'], ['schedule', 'Write down', 'the minutes', 5, '@write']].forEach(function (q, i) { var x = 96 + i * 372; s += V.sheet(x, 196, 344, 216, k.known(q[0], x + 172, 258, 76) + text(x + 172, 340, q[1], V.mid(27, 0, 700)) + text(x + 172, 376, q[2], V.mid(26, V.MUT, 600)), o(q[3], q[4], 0, [q[3] + q[4]])); });
    s += V.sheet(96, 456, 1088, 160, text(640, 526, 'A backup is only good', V.mid(42, V.OK, 700)) + text(640, 582, 'when you came back from it.', V.mid(42, V.OK, 700)), o(6, '@backup'), 'ok');
    return { s: s, dy: 0 };
  };
})();
