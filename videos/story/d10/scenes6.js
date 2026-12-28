/* Steps 21 to 23: when you need the plan, the rules, the morning of Laura again and the turn of the viewer. */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, text = k.text, L = k.when, KP = t.KP, B = t.B, NAVY = k.NAVY, C = k.COL, G = NA.each, SH = NA.sheet, M = NA.M, O1 = NA.O1, N8 = NA.N8, OKC = NA.OK, GREEN = NA.GREEN;

  // step 21: three questions, and the case that needs the full plan
  S[23] = function () {
    var s = '', Y = [104, 240, 376, 530], LX = 146, LW = 452, RX = 690, RW = 494, g = { s: 'font-weight:650;fill:' + OKC };
    var q = function (i, sign, a, b, n, w, now) { return k.num(112, Y[i] + 47, i + 1, { on: 1, wait: L(1, '@three', 0) + i * 250 }) + k.duoI(sign, LX, Y[i], LW, a, b, { on: n, now: now, wait: w }); }, ar = function (i, o, c) { return t.ar('M' + (LX + LW + 10) + ',' + (Y[i] + 47) + ' H' + (RX - 22), [RX - 10, Y[i] + 47], Object.assign({ now: [] }, o), c || GREEN); };
    s += [0, 1, 2].map(function (i) { return part('<g class="own"><rect x="' + LX + '" y="' + Y[i] + '" width="' + LW + '" height="94" rx="10" fill="#F6F8FC" stroke="#8EA3C6" stroke-width="1.800" stroke-dasharray="8 7"/></g>' + text(LX + LW / 2, Y[i] + 55, '?', { a: 'middle', s: 'font-size:32px;font-weight:700;fill:#8EA3C6' }), KP({ on: 1, off: [2, 3, 5][i], now: [], wait: L(1, '@three', 0) + i * 250 })); }).join('');
    s += q(0, 'source', 'Only the program changes', 'The address stays', 2, 0, ['2@program']) + q(1, 'service', 'A load balancer in front', 'It shares the requests', 3, 0, ['3@load', '3@request']) + q(2, 'document', 'Your page only shows text', 'Nobody writes data', 5, 0, ['5@page', '5@text']);
    s += ar(0, { on: 2, wait: '@then' }) + k.duoI('dns', RX, Y[0], RW, 'Do not touch DNS', 'The same address, 203.0.113.80', { on: 2, now: ['2@dns'], wait: '@then' }, {}, { on: 2, wait: '@touch' });
    s += ar(1, { on: 4, wait: '@change' }) + SH(RX, Y[1], RW, 94, k.known('service', RX + 48, Y[1] + 47, 54) + [0, 1].map(function (i) { return '<g class="own"><path d="M' + (RX + 80) + ',' + (Y[1] + 47) + ' H' + (RX + 104) + ' V' + (Y[1] + 25 + i * 44) + ' H' + (RX + 124) + '" fill="none" stroke="#6F84A8" stroke-width="2.600"/></g>' + k.known('node', RX + 146, Y[1] + 25 + i * 44, 36, i ? { state: 'new' } : 0); }).join('') + text(RX + 186, Y[1] + 39, 'The name stays', g) + text(RX + 186, Y[1] + 73, 'One server behind changes', { c: 'k', s: 'font-size:23px' }), { on: 4, now: ['4@server', '4@name'], wait: '@change' });
    s += ar(2, { on: 5, wait: '@let' }) + SH(RX, Y[2], RW, 94, [0, 1].map(function (i) { return k.known('node', RX + 42 + i * 56, Y[2] + 47, 48); }).join('') + text(RX + 142, Y[2] + 39, 'Let both run for one day', g) + text(RX + 142, Y[2] + 73, 'Nothing gets lost', { c: 'k' }), { on: 5, now: ['5@servers', '5@nothing'], wait: '@let' });
    s += part('<path class="rule" d="M96,500 H1184"/>', KP({ on: 6, now: [], wait: 0 })) + k.duoI('database', LX, Y[3], LW, 'Customers write data', 'For example, orders', { on: 6, now: ['6@customers', '6@orders'], wait: 0 }) + ar(3, { on: 6, wait: '@use' }, NAVY) + SH(RX, Y[3], RW, 94, k.known('schedule', RX + 48, Y[3] + 47, 54) + text(RX + 92, Y[3] + 58, 'The full plan', { s: 'font-size:30px;font-weight:700;fill:#2E5FB4' }), { on: 6, now: ['6@plan'], wait: '@use' });
    return { s: s, dy: 0 };
  };

  // step 22
  S[24] = function () {
    var s = k.dos([
      ['Make the time short before the move', 'Old answers must end first', 2, '@make', '@old#2'],
      ['Let the old server send all on', 'Some programs keep an address longer', 3, '@let', '@some'],
      ['Ask from a different network too', 'Your cache is not the one of a customer', 4, '@ask', '@cache']], [
      ['Let two servers write orders', 'Then you have two lists', 5, '@do', '@then'],
      ['Restart before you read the error', 'The error names the part', 6, '@do', '@names'],
      ['Keep sixty seconds for all time', 'The resolvers ask much more often', 7, '@do', '@resolvers']]);
    s += k.duo(652, 130, 532, 'For each name and each move', 'Three things to do, three to avoid', { on: 1, off: 5, wait: '@rules' }, C.BLUE[1]);
    return { s: s, dy: 0 };
  };

  // step 23: the same morning, with the plan
  S[25] = function () {
    var s = '', U = '$ dig +noall +answer your-app.example', o = function (q) { return Object.assign({ on: 0, off: 4, now: [] }, q); }, y;
    s += NA.ph(o({ now: ['1@laura', '2@phone'] })) + NA.page('book', o({ off: '3@takes' })) + NA.page('paid', { on: 3, off: 4, now: ['3@order'], wait: '@takes' }) + NA.res(o({ now: ['2@cache'] })) + NA.mem('m23', o({ now: ['2@answer', '2@minute'] }), 0, N8, 'less than 1 min', .6, 'ok') + NA.ns(o()) + NA.rec(o({ now: ['1@plan'] }), 0, N8, '60 seconds', 'ok') + NA.rack(o(), M.OLD, 'Old server', O1) + NA.rack(o({ now: ['3@server'] }), M.NEW, 'New server', N8) + NA.wire(o(), M, 'ask') + NA.wire({ on: 2, off: 4, wait: '@gets' }, M, 'new', GREEN, { w: 4 });
    s += t.who('cu1', 160, 510, 1.2, { on: 0, off: 4, now: ['1@laura'] }, {}, 'Laura') + NA.chip(270, 436, 470, 'schedule', 'The same morning, now with the plan', { on: 1, off: 4, now: ['1@plan'], wait: '@morning' }) + NA.chip(270, 508, 470, 'ok', 'Her phone gets the new address', { on: 2, off: 4, now: ['2@new'], wait: '@gets' }) + NA.chip(270, 580, 470, 'ok', 'The new server has the order', { on: 3, off: 4, now: ['3@takes'], wait: '@takes' });
    s += SH(800, 436, 384, 200, NA.cover(832, 460, 110, 152) + text(972, 516, 'The Blue', { s: 'font-size:26px;font-weight:700' }) + text(972, 548, 'Harbour', { s: 'font-size:26px;font-weight:700' }), { on: 3, off: 4, now: ['3@book'], wait: '@packs' }) + part(k.tick(984, 584) + text(1008, 592, 'It arrives', { s: 'font-weight:650;fill:' + OKC }), KP({ on: 3, off: 4, now: [], wait: '@arrives' }));
    // the two sentences of the film
    s += k.duoI('dns', 96, 160, 330, 'A name', 'bookshop.example', { on: 4, off: 6, now: ['4@name'], wait: 0 }) + t.ar('M434,207 H458', [472, 207], { on: 4, off: 6, now: [], wait: '@leads' }, NAVY) + k.duoI('node', 482, 160, 320, 'An address', N8, { on: 4, off: 6, now: ['4@address'], wait: '@address' }) + t.ar('M810,207 H834', [848, 207], { on: 4, off: 6, now: [], wait: '@resolver' }, NAVY) + k.duoI('clock10', 858, 160, 326, 'A resolver', 'keeps it for a time', { on: 4, off: 6, now: ['4@resolver', '4@time'], wait: '@resolver' });
    var Q = { PH: [96, 324, 190, 180], OLD: [354, 324, 376, 180], NEW: [808, 324, 376, 180] }; s += NA.chip(96, 386, 190, 'phone', 'Customers', { on: 5, off: 6, now: [], wait: 0 }) + NA.rack({ on: 5, off: 6, now: ['5@old'], wait: 0 }, Q.OLD, 'Old server', O1) + NA.rack({ on: 5, off: 6, now: [], wait: 0 }, Q.NEW, 'New server', N8) + NA.wire({ on: 5, off: 6, wait: 0 }, Q, 'old') + NA.wire({ on: 5, off: 6, wait: '@send' }, Q, 'on', GREEN, { w: 4 }) + NA.big(640, 584, 'The old server sends all on, until this time is over', { on: 5, off: 6, wait: '@send' }, 34, OKC, 'middle');
    // the turn of the viewer
    s += part('<rect x="96" y="104" width="1088" height="534" rx="16" fill="#EDF1F8" stroke="#8DA3C4" stroke-width="1.4"/>' + text(130, 158, 'Your turn', { s: 'font-size:32px;font-weight:700' }), KP({ on: 6, now: [], wait: 0 })) + k.num(146, 208, 1, { on: 6, wait: '@ask' }) + t.txt(176, 217, 'Ask dig for the name of your own app, two times', { on: 6, now: [], wait: '@ask' }, { s: 'font-size:27px;font-weight:650' });
    var T = NA.tt(130, 244, 1020, 222, 'your laptop', { on: 6, now: [], wait: '@ask' }); k.dir = '~'; s += T.s + T.l(0, U, { on: 6, now: ['6@dig', '6@name'], wait: '@name' }) + T.l(1, 'your-app.example. <tspan fill="#8CB8FF" font-weight="700">3412</tspan> IN A 203.0.113.80', { on: 6, now: ['7@seconds'], wait: '@app' }) + T.l(2, U, { on: 6, now: ['6@two'], wait: '@two' }) + T.l(3, 'your-app.example. <tspan fill="#8CB8FF" font-weight="700">3405</tspan> IN A 203.0.113.80', { on: 6, now: ['7@seconds'], wait: '@times' });
    s += t.txt(1140, 217, 'Example output', { on: 6, wait: '@app' }, { a: 'end', c: 'k', s: 'font-size:21px' });
    s += k.num(146, 512, 2, { on: 7, wait: '@look' }) + t.txt(176, 521, 'Look at the seconds', { on: 7, now: [], wait: '@look' }, { s: 'font-size:27px;font-weight:650' }) + SH(176, 546, 974, 70, k.known('clock10', 220, 581, 44) + text(256, 590, 'So long can your network keep an old address', { s: 'font-size:26px;font-weight:700;fill:#2E5FB4' }), { on: 7, now: ['7@old'], wait: '@so' });
    s += NA.thing('o23', NA.slip(1)) + NA.thing('q23', NA.ask(.9)) + NA.thing('a23', NA.slip(.75, GREEN));
    var w = NA.way(M, 'ask'), v = NA.way(M, 'new');
    return { s: s, dy: 0, go: G(7, function (n, mv) { NA.go('q23', mv && n === 2, [[n === 2 ? L(2, '@answer', 0) - 300 : 0, w.go, 500]]); NA.go('a23', mv && n === 2, [[n === 2 ? L(2, '@gets', 0) - 300 : 0, w.back, 600]]); NA.go('o23', mv && n === 3, [[n === 3 ? L(3, '@takes', 0) - 900 : 0, v.go, 1300]]); NA.run('m23', false, 0, 0, .6, .6, M.RS[2], .6); }) };
  };
})();
