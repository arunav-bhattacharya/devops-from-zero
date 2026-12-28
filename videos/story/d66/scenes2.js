/* Steps 6 and 7: the house sitter, one time. The house has the same place in both steps. */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, text = k.text, L = k.when, KP = t.KP, H = k.h66, o = H.o, mid = H.mid, big = H.big, at = H.at, CX = 838, CW = 346, GR = '#8CC7A5', GS = '#3F8F5F';
  var note = function (x, y, w, op, f) { return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="118" rx="12"/><g class="own"><path d="M' + x + ',' + y + ' H' + (x + w - 24) + ' l24,24 V' + (y + 106) + ' H' + x + ' Z" fill="#FFFDF7" stroke="#CF8F7C" stroke-width="2"/><path d="M' + (x + w - 24) + ',' + y + ' v24 h24" fill="#F6E4DE" stroke="#CF8F7C" stroke-width="2"/></g>' + text(x + 22, y + 40, 'From a stranger', { c: 'k', s: 'font-size:22px' }) + big(x + 22, y + 78, f || 'Please open the safe', 27, 700, H.BAD), KP(op)); };
  var man = function (id, op, f) { return part('<g id="' + id + '">' + k.halo(0, 0, 40, 18) + k.draw('Figure', 0, 0, 1.75, Object.assign({}, H.SITTER, f)) + '</g>', KP(op)); };
  var HALL = at(92, -22), OFF = at(0, -20), OUT = [HALL[0] + 90, HALL[1] + 60], paper = function (id, op) { return part('<g id="' + id + '">' + k.draw('D66Note', H.HX, H.HY, H.HZ, {}) + '</g>', KP(op)); };

  S[6] = function () {
    var s = H.house(o(0, 0, ['1@house'])) + part(k.draw('D66Green', H.HX, H.HY, H.HZ, {}), KP(o(2, '@room', ['2@room', '2@plants'])));
    s += t.tag('Plants', at(-100, -20)[0], at(-100, -20)[1] - 4, o(2, '@plants', ['2@plants'])) + paper('n6', o(3, '@note', ['3@note'])) + t.tag('The safe', at(21, 18)[0] + 4, at(21, 18)[1] - 108, o(3, '@safe', ['3@safe', '4@safe', '5@safe']));
    s += man('m6', o(1, '@sitter', ['1@sitter', '2@sitter', '4@sitter']));
    s += k.duoI('person', CX, 100, CW, 'The house sitter', 'One week with you', o(1, '@sitter', ['1@week'])) + H.box(CX, 212, CW, 124, H.keyPic(CX + 20, 234, 1, GR, GS) + big(CX + 196, 268, 'One key', 26, 700) + text(CX + 196, 302, 'Plants', { c: 'k' }), o(2, '@key', ['2@key', '4@key'])) + note(CX, 356, CW, o(3, '@note', ['3@open', '5@note']));
    s += H.ghost(CX, 482, CW, 60, 'No key for the safe', o(4, '@no', [])) + H.box(CX, 562, CW, 78, k.known('lock66', CX + 42, 601, 46) + big(CX + 78, 610, 'The safe stays closed', 24, 700, H.GOOD), o(5, '@closed', ['5@closed']), 'ok') + t.ok(at(21, 18)[0] + 40, at(21, 18)[1] - 66, o(5, '@closed'));
    return { s: s, dy: 0, go: H.each(5, function (n, mv) { if (n < 4) H.go('m6', n, mv, 1, L(1, '@sitter', 0), OUT, HALL, 900, 0); else H.go('m6', n, mv, 4, L(4, '@sitter', 0) - 200, HALL, OFF, 900); H.go('n6', n, mv, 3, L(3, '@note', 0), [30, -34], [0, 0], 700, 0); }) };
  };
  k.known.add('lock66', 'Lock', '#4C7F62', '<g fill="none" stroke="#fff" stroke-width="1.700" stroke-linecap="round" stroke-linejoin="round"><rect x="-5.500" y="-1" width="11" height="7.500" rx="1.600" fill="#fff"/><path d="M-3.600,-1 V-3.400 a3.600,3.600 0 0 1 7.200,0 V-1"/></g>');

  S[7] = function () {
    var s = H.house(o(0, 0, [])) + part(k.draw('D66Green', H.HX, H.HY, H.HZ, {}), KP(o(0, 0, ['2@room']))) + paper('n7', o(0, 0, ['1@note'])) + man('m7', o(0, 0, ['1@sitter', '3@sitter'], '4@laughs')) + man('l7', o(4, '@laughs', []), { mood: 'happy' });
    s += t.tag('The safe', at(21, 18)[0] + 4, at(21, 18)[1] - 108, o(0, 0, []));
    var P = [['agent', 'The agent', 'The sitter', 1, '@agent'], ['ticket66', 'The text of the issue', 'The note', 1, '@text'], ['key', 'The small right', 'The key for one room', 2, '@small'], ['person', 'The yes of a person', 'A call to you', 3, '@yes']];
    s += P.map(function (q, i) { return k.duoI(q[0], CX, 100 + i * 108, CW, q[1], q[2], o(q[3], q[4], [q[3] + q[4]].concat(i === 0 ? ['4@agent'] : [])), { c: 'k' }); }).join('');
    // the call, the laugh, and the agent that follows the note
    s += H.box(OFF[0] - 190, OFF[1] - 208, 160, 62, k.known('phone', OFF[0] - 158, OFF[1] - 177, 42) + big(OFF[0] - 126, OFF[1] - 168, 'A call', 24, 700), o(3, '@calls', ['3@calls'], 4));
    s += H.box(OFF[0] - 190, OFF[1] - 208, 160, 62, mid(OFF[0] - 110, OFF[1] - 168, '“Ha ha!”', 26, 700), o(4, '@laughs', []));
    s += part('<g id="a7">' + k.known('agent', 0, 0, 66) + '</g>', KP(o(4, '@agent', []))) + t.ok(at(21, 18)[0] + 40, at(21, 18)[1] - 66, o(4, '@follow+900', []));
    s += H.box(CX, 540, CW, 100, H.keyPic(CX + 18, 562, .82, GR, GS) + big(CX + 164, 584, 'Count on', 26, 700) + big(CX + 164, 618, 'the key', 26, 700, H.GOOD), o(5, '@count#2', ['5@key']), 'ok') + H.ghost(CX, 540, CW, 100, 'A good agent?', o(5, '@good', [], '5@count#2'));
    return { s: s, dy: 0, go: H.each(5, function (n, mv) { k.fly('m7', false, [[0, OFF, 1]]); k.fly('l7', false, [[0, OFF, 1]]); k.fly('n7', false, [[0, [0, 0], 1]]); H.go('a7', n, mv, 4, L(4, '@agent', 0), [at(100, 10)[0], at(100, 10)[1] - 20], [at(52, -14)[0] + 22, at(52, -14)[1] - 44], 1000, 0); }) };
  };
})();
