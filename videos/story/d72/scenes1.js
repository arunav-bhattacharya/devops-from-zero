/* Steps 2 to 4: the health check that does not read the answer, and the call centre with its three questions and its test calls. */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, text = k.text, L = k.when, KP = t.KP, H = k.h72, M = k.llm, o = M.o, big = M.big, mid = M.mid, E = 'cubic-bezier(.45,0,.2,1)';

  S[2] = function () {
    k.dir = 'shoehouse';
    var s = '', X = 96, TW = 560, RX = 688, RW = 496, FY = 214;
    s += '<g id="p2">' + t.who('Tom', 146, 184, 1, { on: 0, now: ['1@tom', '4@tom'] }, {}, 0) + k.duo(214, 98, 400, 'Tom, developer', 'He works at home today', { on: 0, now: ['1@developer'] }, k.COL.BLUE[1], 0, o(1, '@works')) + k.duoI('shoehouse', 640, 98, 544, 'Shoehouse', 'An online shop for shoes', o(1, '@shoehouse', ['1@shoehouse'])) + '</g>';
    s += M.flow(96, FY, 1088, { q: ['A question', o(2, '@question', ['2@question'])], h: ['Chat helper', o(2, '@chat', ['2@program', '3@helper'])], a: [['An answer', o(2, '@answer', ['2@answer', '5@answer'])]], in: o(2, '@question') });
    // the health check asks from below, again and again
    s += k.duoI('schedule', 96, 336, 420, 'Health check, each minute', 'Does the helper still work?', o(3, '@health', ['3@health', '6@check']), {}, o(3, '@asks'));
    s += t.ar('M524,383 H624 q16,0 16,-16 V308', [640, 296], Object.assign(o(3, '@sends'), { cls: 'draw keep' }), k.NAVY, { a: -90, w: 4 }) + part('<g id="h2"><rect class="own" x="536" y="362" width="92" height="42" rx="21" fill="#2F6FD8"/>' + mid(582, 391, 'Hello', 23, 700, '#fff') + '</g>', KP(o(3, '@sends')));
    s += H.term(X, 450, TW, [['$ python3 health.py old.txt', o(4, '@old', ['4@old'])], ['200 healthy', o(5, '@result', ['5@healthy'])], ['$ python3 health.py new.txt', o(4, '@new', ['4@new'])], ['200 healthy', o(5, '@result+200', ['5@healthy'])]], o(4, '@starts'), { p: 34, h: 196 });
    // the envelope: the check reads only the number
    s += part('<rect class="hl" x="' + (RX - 6) + '" y="334" width="' + (RW + 12) + '" height="318" rx="20"/><rect class="sheet" x="' + RX + '" y="340" width="' + RW + '" height="306" rx="14"/><g class="own"><rect x="' + (RX + 88) + '" y="430" width="320" height="188" rx="12" fill="#F4F7FC" stroke="#7E93B8" stroke-width="2.400"/><path d="M' + (RX + 92) + ',436 L' + (RX + 248) + ',500 L' + (RX + 404) + ',436" fill="#E6EEFB" stroke="#7E93B8" stroke-width="2.400" stroke-linejoin="round"/></g>' + big(RX + 26, 382, 'What the check sees', 25), KP(o(5, '@status', ['5@status'])));
    s += part('<rect class="own" x="' + (RX + 168) + '" y="404" width="160" height="60" rx="30" fill="#3F8F5F"/>' + mid(RX + 248, 444, '200', 32, 700, '#fff'), KP(o(5, '@code', [])));
    s += t.txt(RX + 248, 534, 'The answer, not read', o(6, '@read'), { a: 'middle', s: 'font-size:25px;font-weight:700;fill:' + M.BAD }) + t.txt(RX + 248, 568, 'Late, long or invented:', o(6, '@late', [], '7@better'), { a: 'middle', s: 'font-size:23px' }) + t.txt(RX + 248, 598, 'the same code', o(6, '@code', [], '7@better'), { a: 'middle', s: 'font-size:23px' });
    s += t.txt(RX + 248, 598, '?', o(7, '@better'), { a: 'middle', s: 'font-size:58px;font-weight:700;fill:#1D4FA3' });
    var UP = M.each(7, function (n, mv) { if (n !== 3 || !mv) { k.fly('h2', false, [[0, [0, 0], 1]]); return; } var a = L(3, '@sends', 0), K = [[0, [0, 0], 0], [a, [0, 0], 1]], i; for (i = 0; i < 2; i++) { var b = a + 250 + i * 1050; K.push([b, [0, 0], 1, E], [b + 330, [58, 0], 1, E], [b + 700, [58, -86], 0], [b + 720, [0, 0], 0], [b + 980, [0, 0], 1]); } k.fly('h2', mv, K); });
    return { s: s, dy: 0, go: M.both(M.down('p2', 2, 150, 7), UP) };
  };

  // ---- the call centre
  var W1 = { who: 'work2', nr: 3 }, W2 = { who: 'cu9' }, W3 = { who: 'cu10' }, BOSS = { who: 'cu25', pose: 'carry' };
  var room = function (op, first) { return H.call.room(op); };
  S[3] = function () {
    var s = '', RX = 800, RW = 384, q = function (y, ic, a, b, op, op2) { return k.duoI(ic, RX, y, RW, a, b, op, {}, op2); }, p = H.call.at(-24, 14), m = H.call.at(98, -50);
    s += room(o(0, 0, ['1@call'])) + H.call.desk(2, W3, o(0, 0, ['1@workers'])) + H.call.desk(1, W2, o(0, 0, ['1@workers'], '2@pick')) + H.call.desk(1, W2, o(2, '@pick', ['2@phone']), 1) + H.call.desk(0, W1, o(0, 0, ['1@workers']));
    s += part('<circle class="own" cx="' + (p[0]) + '" cy="' + (p[1] - 62) + '" r="24" fill="#8FD0AC" fill-opacity=".45"/><circle class="own" cx="' + (p[0]) + '" cy="' + (p[1] - 62) + '" r="13" fill="#3C9A6B" stroke="#1F5B3E" stroke-width="1.600"/>', KP(o(2, '@pick', []))) + t.tag('Picked up', H.call.at(0, -50)[0], H.call.at(0, -50)[1] + 28, o(2, '@pick', ['2@phone']));
    s += t.tag('Workers', H.call.at(-82, -30)[0] - 10, H.call.at(-82, -30)[1] + 30, o(1, '@workers', ['1@workers'], '2@manager'));
    s += H.call.man('b3', 98, -50, BOSS, o(2, '@manager', ['2@manager', '3@she'])) + t.tag('Manager', m[0], m[1] + 34, o(2, '@manager', ['2@manager', '3@she']));
    s += t.txt(RX, 146, 'About each call, she asks:', o(3, '@asks'), { s: 'font-size:26px;font-weight:650' });
    s += q(182, 'llm-time', '1. The wait', 'How long did you wait?', o(3, '@first', ['3@wait']), o(3, '@long')) + q(312, 'cost', '2. The cost', 'Each minute costs', o(4, '@second', ['4@cost', '4@minute']), o(4, '@pays')) + q(442, 'llm-right', '3. The answer', 'Was it right?', o(5, '@third', ['5@answer']), o(5, '@right'));
    return { s: s, dy: 0 };
  };

  S[4] = function () {
    var s = '', X = 800, W = 384, i, Q = [['Phone number?', '555-0142'], ['How long is delivery?', '3 days'], ['What does it cost?', '4 dollars'], ['A new size?', 'Free']], m = H.call.at(98, -50), G = 3, d = H.call.at(-82, -30), KINDS = ['ok', 'ok', 'bad', 'ok'];
    s += room(o(0, 0, [], G)) + H.call.desk(2, W3, o(0, 0, [], G)) + H.call.desk(1, W2, o(0, 0, [], G)) + H.call.desk(0, W1, o(0, 0, ['2@worker'], G), 1) + H.call.man('b4', 98, -50, BOSS, o(0, 0, ['1@she'], G)) + t.tag('Manager', m[0], m[1] + 34, o(0, 0, ['1@she'], G));
    s += t.tag('New worker, first day', d[0] - 10, d[1] + 30, o(2, '@new', ['2@worker'], G));
    s += t.paper(X, 100, W, 284, 'Test calls', '#8793AC', o(1, '@list', ['1@list', '2@test'], G)) + t.txt(X + W - 24, 140, 'Right answer', o(1, '@right#2', ['1@right#2'], G), { a: 'end', s: 'font-size:22px;font-weight:650;fill:' + M.GOOD });
    Q.forEach(function (q, j) { var y = 198 + j * 52; s += part(text(X + 22, y, q[0], { s: 'font-size:22px' }), KP(o(1, L(1, '@questions', 0) + j * 130, [], G))) + part(M.end(X + W - 56, y, q[1], 22, 650), KP(o(1, L(1, '@right#2', 0) + j * 130, [], G))) + part(KINDS[j] === 'ok' ? k.tick(X + W - 28, y - 8) : k.xmark(X + W - 28, y - 8), KP(o(2, L(2, '@gets', 0) + j * 260, [], G))); });
    // the barrier in front of the real customers
    var bar = function (op, open) { return part('<g class="own"><rect x="' + (X + 128) + '" y="516" width="14" height="108" rx="4" fill="#6E86AB"/><g' + (open ? ' transform="rotate(-62 ' + (X + 135) + ' 536)"' : '') + '><rect x="' + (X + 135) + '" y="528" width="126" height="16" rx="6" fill="' + (open ? '#5FA37C' : '#C46F57') + '"/></g></g>', KP(op)); };
    s += H.card(X, 402, W, 238, '', '', o(2, '@test', [], G)) + bar(o(2, '@test', [], '2@real'), 0) + bar(o(2, '@real', [], G), 1) + part([0, 1, 2].map(function (j) { return k.known('person', X + 246 + j * 46, 590, 40); }).join('') + mid(X + 290, 552, 'Real customers', 22), KP(o(2, '@real', ['2@customers'], G))) + part(k.known('phone', X + 66, 570, 56), KP(o(2, '@test', [], G)));
    // two days, a worker and a model
    var row = function (y, head, sign, a, b, kind, op, opB) { return M.box(96, y, 1088, 178, sign + big(220, y + 74, head[0], 28, 700) + text(220, y + 110, head[1], { c: 'k', s: 'font-size:23px' }), op) + M.say(560, y + 46, 290, [a], Object.assign({}, op, { now: [] }), { head: 'Today' }) + M.say(870, y + 46, 290, [b], opB, { head: 'Tomorrow' }); };
    s += '<g id="r4">' + row(100, ['A good worker', 'The same question'], H.face(160, 238, 1.15, 'work2'), '“14 days”', '“14 days”', 'ok', o(3, 0, ['3@worker']), o(3, '@tomorrow', ['3@same'])) + t.ok(1130, 178, o(3, '@tomorrow')) + '</g>' + row(298, ['An AI model', 'The same question'], k.known('llm', 160, 387, 84), '“14 days”', '“30 days”', 'bad', o(4, 0, ['4@model']), o(4, '@differently', ['4@differently']));
    s += part('<path class="own" d="M1118,376 h24 M1118,388 h24 M1138,366 l-16,32" stroke="#A8783C" stroke-width="4" stroke-linecap="round"/>', KP(o(4, '@differently', [])));
    s += part(big(96, 540, 'Many test calls', 26), KP(o(4, '@many', []))); for (i = 0; i < 20; i++) s += H.card(96 + i * 54.8, 562, 46, 72, '', i ? 'blue' : 'sand', o(4, i ? L(4, '@many', 0) + i * 40 : '@one', []));
    return { s: s, dy: 0, go: M.down('r4', 4, 150, 4) };
  };
})();
