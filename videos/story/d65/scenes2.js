/* Steps 6 and 7: the fast trainee in the hotel, one time. The corridor has the same place in both steps. */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, text = k.text, L = k.when, KP = t.KP, H = k.h65, A = k.ai, o = H.o, mid = H.mid, big = H.big, W = H.WHO, E = 'cubic-bezier(.45,0,.2,1)';
  var said = function (x, y, w, rows, tail, op) { var h = rows.length * 32 + 24; return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="' + (h + 12) + '" rx="22"/><path class="own" d="M' + (tail - 13) + ',' + (y + h - 2) + ' L' + tail + ',' + (y + h + 20) + ' L' + (tail + 13) + ',' + (y + h - 2) + ' Z" fill="#fff" stroke="#B9C6DE" stroke-width="1.600"/><rect class="own" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="16" fill="#fff" stroke="#B9C6DE" stroke-width="1.600"/><path class="own" d="M' + (tail - 14) + ',' + (y + h - 2) + ' h28" stroke="#fff" stroke-width="4"/>' + rows.map(function (r, i) { return mid(x + w / 2, y + 40 + i * 32, r, 25, 600); }).join(''), KP(op)); };
  H.said = said;

  S[6] = function () {
    var s = '', p = H.at(-128, -34), i;
    s += H.hall(o(1, '@hotel', ['1@hotel', '5@hotel'])) + [0, 1, 2, 3, 4].map(function (i) { return H.door(i, 'closed', o(1, '@hotel')); }).join('') + t.tag('The hotel', 1110, 212, o(1, '@hotel', ['1@hotel']));
    // the desk with the trainee
    s += part(k.halo(214, 540, 100, 52) + k.draw('HotelCounter', 214, 540, 2.15, { who: W.trainee, bell: 1 }), KP({ on: 0, now: ['1@trainee', '5@trainee'] })) + t.tag('Trainee, first day', 214, 626, { on: 0, now: ['1@trainee', '5@trainee'] });
    s += H.man3(440, 566, 2.15, Object.assign({ flip: 1 }, W.boss), 'Manager', o(2, 0, ['2@you'])) + said(150, 104, 340, ['“A key for the', 'window cleaner, please.”'], 424, o(2, '@ask', ['2@ask'], '2@minute'));
    s += k.duoI('schedule', 96, 100, 230, '1 minute', 'Very fast', o(2, '@minute', ['2@minute'], 5));
    s += H.key(356, 104, 'Window cleaner', o(2, '@key#2', ['2@ready', '3@label', '4@same']), 'k5');
    // the window cleaner; one door is right, the others are too many
    s += H.man3(p[0], p[1], 1.85, W.cleaner, 'Window cleaner', o(3, '@window', ['3@window']), 'c5');
    s += H.door(0, 'ok', o(3, '@first', ['3@room'])) + t.ok(H.at(-104, 0)[0] + 8, H.at(-104, 0)[1] - 178, o(3, '@first'));
    for (i = 1; i < 5; i++) { var w = i === 4 ? '@safe' : L(4, '@opens', 0) + (i - 1) * 330, q = H.at([-104, -52, 0, 52, 104][i], 0); s += H.door(i, 'bad', o(4, w, i === 4 ? ['4@safe'] : [])) + t.no(q[0] + 8, q[1] - 178, o(4, w)); }
    s += k.duo(96, 100, 236, 'The trainee', 'Fast, and new', o(5, 0, ['5@trainee'], '5@know'), k.COL.BLUE[1]) + H.box(96, 100, 236, 58, text(118, 137, 'Did not know', { s: 'font-weight:650;fill:#8E3A26' }), o(5, '@know', ['5@know']), 'bad') + t.no(306, 129, o(5, '@know')) + H.box(96, 170, 236, 58, text(118, 207, 'Did not ask', { s: 'font-weight:650;fill:#8E3A26' }), o(5, '@ask', ['5@ask']), 'bad') + t.no(306, 199, o(5, '@ask'));
    return { s: s, dy: 0, go: H.each(5, function (n, mv) { H.come('k5', n, mv, 2, L(2, '@key#2', 0), [-190, 250], 800); H.come('c5', n, mv, 3, L(3, '@window', 0) - 200, [-90, 60], 800); }) };
  };

  S[7] = function () {
    var s = '', X = 96, w = 372, i, G = 5, row = function (y, a, op) { return part('<rect class="hl" x="' + (X + 10) + '" y="' + (y - 27) + '" width="' + (w - 20) + '" height="50" rx="10"/>' + text(X + 26, y + 6, a, { s: 'font-size:25px;font-weight:600' }), KP(op)); };
    s += H.hall(o(0, 0, [], G)) + [0, 1, 2, 3, 4].map(function (i) { return H.door(i, 'closed', o(0, 0, [], G)); }).join('');
    s += t.paper(X, 100, w, 218, 'The list', '#8793AC', o(0, 0, ['1@list', '2@list'], G)) + row(186, 'Is the label correct?', o(1, '@label', ['1@label'], G)) + t.ok(X + w - 32, 184, o(1, '@correct', [], G)) + row(236, 'Does the key turn?', o(1, '@key#2', ['1@turn'], G)) + t.ok(X + w - 32, 234, o(1, '@turn+250', [], G));
    s += H.ghost(X + 14, 260, w - 28, 46, 'Which rooms? Not on it', o(2, '@only', [], G), 1);
    s += H.man3(200, 584, 2.2, W.colleague, 'Colleague', o(0, 0, ['1@colleague', '3@colleague'], G)) + H.key(300, 494, 'Window cleaner', o(1, '@key', ['1@key', '2@fast', '3@key'], '4@tour'), 'k6');
    s += said(262, 344, 300, ['“Who else can', 'use this key?”'], 284, o(3, '@who', ['3@who'], '4@trainee'));
    for (i = 0; i < 5; i++) s += H.door(i, 'bad', o(3, L(3, '@else', 0) + i * 170, [], '4@next'));
    // the tour, and a key for one room
    s += H.box(800, 96, 384, 134, H.face(850, 196, .92, 'cu23') + text(910, 134, 'The tour', { c: 'k', s: 'font-size:22px' }) + '<g class="own"><rect x="910" y="148" width="236" height="62" rx="5" fill="#F4F7FC" stroke="#2E5FB4" stroke-width="2.400"/><path d="M957,148 v36 M1004,148 v36 M1051,148 v36 M1098,148 v36 M910,184 h30 M957,184 h30 M1004,184 h30 M1051,184 h30 M1098,184 h30" stroke="#2E5FB4" stroke-width="2.400"/></g>' + ['1', '2', '3', '4', 'S'].map(function (q, i) { return mid(934 + i * 47, 174, q, 20, 650); }).join(''), o(4, '@trainee', ['4@tour'], G)) + H.key(300, 494, 'Room 1 only', o(4, '@next', ['4@next'], G), '', '#6FAE8A');
    s += H.door(0, 'ok', o(4, '@opens', ['4@room'], G)) + t.ok(H.at(-104, 0)[0] + 8, H.at(-104, 0)[1] - 178, o(4, '@opens', [], G));
    // where the picture stops: the trainee remembers, the assistant does not
    s += '<g id="e6">' + H.box(96, 100, 530, 290, H.face(216, 300, 2, 'cu23') + big(340, 180, 'The trainee', 30, 700) + text(340, 222, 'remembers a mistake', { s: 'font-size:25px' }), o(5, 0, ['5@trainee'])) + t.ok(356, 270, o(5, '@remembers')) + t.txt(382, 278, 'The mistake of today', o(5, '@remembers'), { s: 'font-weight:650;fill:#2B6B49' });
    s += H.box(654, 100, 530, 290, k.known('ai-agent', 762, 236, 130) + big(866, 180, 'The assistant', 30, 700) + text(866, 222, 'starts new each time', { s: 'font-size:25px' }), o(5, '@assistant', ['5@assistant'])) + t.no(882, 270, o(5, '@zero')) + t.txt(908, 278, 'No memory of it', o(5, '@zero'), { s: 'font-weight:650;fill:#8E3A26' }) + '</g>';
    s += H.box(96, 414, 1088, 232, big(128, 468, 'So your rule stands here:', 28), o(6, 0, [])) + k.duoI('source', 128, 506, 490, 'In a file', 'The assistant reads it each time', o(6, '@file', ['6@file'])) + k.duoI('test', 662, 506, 490, 'In a check', 'It stops a bad change each time', o(6, '@check', ['6@check']));
    return { s: s, dy: 0, go: H.both(H.down('e6', 6, 120, 6), H.each(6, function (n, mv) { H.come('k6', n, mv, 1, L(1, '@key', 0), [90, 70], 600); })) };
  };
})();
