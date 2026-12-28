/* Steps 6 and 7: the rule on the map, and Emma's small script (labs/ticketline). The lines of the terminal are from redo/brief/runs/d61/film.log. */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, text = k.text, L = k.when, KP = t.KP, B = t.B, C = k.COL, W = k.wm, D = k.tokd;
  var SICK = { web: 'sick', checkout: 'sick', payments: 'sick', mail: 'sick', 'orders-db': 'sick' };

  S[6] = function () {
    var s = '', G = W.geo(196, 112, { w: 226, h: 76, g: 54, dx: 36 }), X = 846, w = 338;
    s += W.map('m6', G, { o: { on: 0, now: [] }, at: { web: { on: 0, now: ['2@web'] }, checkout: { on: 0, now: ['3@checkout'] }, payments: { on: 0, now: ['3@payments'] }, 'orders-db': { on: 0, now: ['4@database', '5@place'] }, mail: { on: 0, now: ['5@mail'] } } });
    s += W.ring('r6a', G, { on: 2, wait: 0 }) + W.ring('r6b', G, { on: 5, wait: 0 }, '#7FA6E8') + W.cause(G, 'orders-db', { on: 4, wait: '@probable' });
    ['web', 'checkout', 'payments', 'orders-db', 'mail'].forEach(function (n, i) { s += W.time(G, n, ['19:55', '19:54', '19:53', '19:52', '19:58'][i], { on: 6, now: [], wait: L(6, '@time', 0) + [3, 2, 1, 0, 4][i] * 260 }); });
    [['Start at a sick part', 'For example: web', 2, '@start', '@example'], ['Is a part below it sick?', 'Then go down', 2, '@does', '@go'], ['No sick part below?', 'Stop: probable cause', 4, '@calls', '@stop']].forEach(function (q, i) { var y = 118 + i * 118; s += k.num(X - 34, y + 47, i + 1, { on: q[2], wait: q[3] }) + k.duo(X, y, w, q[0], q[1], { on: q[2], now: [q[2] + q[3]].concat(i === 1 ? ['3@down'] : []), wait: q[3] }, i === 2 ? '#7FA487' : C.BLUE[1], {}, { on: q[2], wait: q[4] }); });
    s += k.duo(X, 118, w, 'With a map', 'The search is a simple rule', { on: 1, off: '2@start', now: ['1@map'], wait: '@map' }, C.BLUE[1], {}, { on: 1, off: '2@start', wait: '@simple' });
    s += k.duo(X, 472, w, 'From mail', 'The same place', { on: 5, now: ['5@same'], wait: '@mail' }, '#7FA487', {}, { on: 5, wait: '@same' }) + t.tag('Five parts in six minutes', X + w / 2, 606, { on: 6, now: ['6@six'], wait: '@all' });
    return { s: s, dy: 0, go: k.ev(6, function (n, mv) {
      var ch = null; if (n < 4) W.states('m6', false, SICK); else if (n === 4) W.states('m6', mv, SICK, { 'orders-db': [[L(4, '@probable', 0), 'cause']] }); else W.states('m6', false, Object.assign({}, SICK, { 'orders-db': 'cause' }));
      if (n < 2) W.walk('r6a', G, false, 0); else if (n === 2) W.walk('r6a', G, mv, 0, [[L(2, '@start', 0), 'web'], [L(2, '@go', 0), 'checkout']]); else if (n === 3) W.walk('r6a', G, mv, 'checkout', [[L(3, '@go', 0), 'payments'], [L(3, '@go#2', 0), 'orders-db']]); else W.walk('r6a', G, false, 'orders-db');
      if (n < 5) W.walk('r6b', G, false, 0); else if (n === 5) W.walk('r6b', G, mv, 0, [[L(5, '@mail', 0), 'mail'], [L(5, '@come', 0), 'orders-db']]); else W.walk('r6b', G, false, 0); }) };
  };

  S[7] = function () {
    k.dir = 'ticketline';
    var s = '', X = 96, w = 396, RX = 506, rw = 678, G = W.geo(X + 4, 378, { w: 180, h: 48, g: 24, dx: 20, fs: 20 }), y = function (i) { return 470 + i * 34; }, cm = function (a) { return a.map(function (q, i) { return (i ? ',' : '') + (i === 1 ? D.k(q) : D.s(q)); }).join(''); };
    s += t.ide(X, 104, w, 242, 'map.csv', { on: 1, now: ['1@file', '6@map'], wait: '@map' }) + t.src(X + 12, 181, w - 24, 1, 'from,link,to', { on: 1, now: [], wait: '@map' });
    var LN = [['web', 'checkout'], ['checkout', 'payments'], ['payments', 'orders-db'], ['mail', 'orders-db']], at = function (i) { return L(1, '@who', 0) - 700 + i * 420; };
    LN.forEach(function (q, i) { s += t.src(X + 12, 215 + i * 34 - (i > 3 ? 0 : 0), w - 24, i + 2, cm([q[0], 'calls', q[1]]), { on: 1, now: [], wait: at(i) }); });
    var ln = {}; LN.forEach(function (q, i) { ln[q.join('>')] = { on: 1, wait: at(i) + 120 }; });
    s += W.map('m7', G, { o: { on: 1, now: [], wait: '@map' }, lines: ln });
    s += t.who('Emma', RX + 110, 330, 2.1, { on: 0, off: 2, now: ['1@emma'] }) + k.duo(RX + 240, 180, 438, 'Does the rule work?', 'She writes who calls whom', { on: 1, off: 2, now: ['1@work'], wait: '@rule' }, C.BLUE[1], {}, { on: 1, off: 2, wait: '@writes' });
    // the file with the alarms
    s += t.ide(RX, 104, rw, 242, 'alarms.csv', { on: 2, off: '5@model', now: ['2@second'], wait: 0 }, '34 alarms');
    [['17,19:58,logs,mail', 'ERROR', 'Cannot read the paid o...'], ['18,19:59,logs,mail', 'ERROR', 'Next try in 60 seconds'], ['19,19:52,logs,orders-db', 'AVAILABILITY', 'remaining...'], ['20,19:53,logs,payments', 'ERROR', 'Cannot save the pa...'], ['21,19:54,logs,payments', 'ERROR', 'Payment stopped']].forEach(function (q, i) { s += t.src(RX + 12, 181 + i * 34, rw - 24, 18 + i, q[0] + ',' + D.k(q[1]) + ',' + D.s(q[2]), { on: 2, off: '5@model', now: [], wait: L(2, '@time', 0) + i * 200 }); });
    // the terminal
    s += t.term(RX, 392 - 20, rw, 270, 'Terminal', { on: 3, now: [], wait: 0 });
    var yy = function (i) { return 448 + i * 34; }, li = function (i, q, o) { return t.cmd(RX + 12, yy(i), rw - 24, q, Object.assign({ now: [] }, o)); };
    s += t.typ('c7', RX + 12, yy(0), rw - 24, '$ uv run find_cause.py alarms.csv map.csv', { on: 3, now: ['3@script'], wait: 0 }, L(3, '@starts', 0), 45);
    s += li(1, '34 alarms, 5 sick parts', { on: 4, wait: 0 }) + li(3, 'PROBLEM 1, alarms: 34', { on: 4, now: ['4@one'], wait: '@one' }) + li(4, '  probable cause: orders-db', { on: 4, now: ['4@cause'], wait: '@probable' }) + li(5, '  also affected:  checkout, mail, payments, web', { on: 4, wait: '@probable' });
    // the script is only a model, and the map gets old
    s += k.duo(RX, 112, rw, 'A model of the idea, not Dynatrace', 'A short Python script: it follows the lines of the map', { on: 5, off: 7, now: ['5@model'], wait: '@model+250' }, C.BLUE[1]);
    s += k.duo(RX, 238, rw, 'Four lines, written by hand', 'After a week, they are old', { on: 6, off: 7, now: ['6@four'], wait: '@four' }, '#C07F6E', {}, { on: 6, off: 7, wait: '@old' });
    s += k.duoI('smartscape', RX, 112, rw, 'Who draws the map?', 'New, each minute', { on: 7, now: ['7@draws'], wait: 0 }) + k.duoI('metric', RX, 238, rw, 'Who collects the signals?', 'From all tools and all servers', { on: 7, now: ['7@collects'], wait: '@collects' });
    return k.typed({ s: s, dy: 0, go: k.ev(7, function (n, mv) { if (n < 4) W.states('m7', false, 'good'); else W.states('m7', n === 4 && mv, n === 4 && mv ? 'good' : Object.assign({}, SICK, { 'orders-db': 'cause' }), n === 4 && mv ? { web: [[L(4, '@probable', 0), 'sick']], checkout: [[L(4, '@probable', 0), 'sick']], payments: [[L(4, '@probable', 0), 'sick']], mail: [[L(4, '@probable', 0), 'sick']], 'orders-db': [[L(4, '@database', 0), 'cause']] } : null); }) }, 7);
  };
})();
