/* Steps 15 to 17: the page of Jaeger with a good order, the evening again on the test system, and the page with the slow order. Names and times: redo/brief/runs/d57 (jaeger-normal.png, jaeger-slow.png, film.log). */
(function () {
  var k = KIT, S = k.S, LG = k.logs, TR = k.tr, SV = TR.SV, t = k.work, part = k.part, text = k.text, L = k.when, KP = t.KP, B = t.B, each = k.each, NAVY = k.NAVY, INK = '#1F2A44', MUT = '#52627F', OK = '#1F5B3E', BAD = '#8E3A26', E = 'cubic-bezier(.45,0,.2,1)';

  S[15] = function () {
    k.dir = 'tracing';
    var s = '', J, a0 = L(2, '@each', 0), at = function (i) { return a0 + i * 190; };
    s += t.term(96, 100, 1088, 124, 'Terminal', { on: 0, now: [] }) + t.cmd(108, 168, 1064, '$ curl -X POST localhost:8000/orders/4901', { on: 1, now: ['1@buys'], wait: '@buys' }) + t.cmd(108, 201, 1064, 'order 4901: seat 2B, 19.50 euros', { on: 1, now: ['1@forty'], wait: '@forty' });
    J = TR.jaeger('f15', 96, 238, 1088, TR.GOOD, { on: 2, now: ['2@page'], wait: '@opens' }, { ro: function (i) { return { on: 2, now: i === 0 ? ['5@top'] : i === 6 ? ['6@payment'] : [], wait: at(i) }; }, bo: function (i) { return { on: 2, now: i === 0 ? ['3@bar', '5@thirty'] : i === 6 ? ['6@thirty'] : i === 5 ? ['6@payment'] : [], wait: at(i) }; } });
    s += J.s; var st = '', q; for (var i = 0; i < 8; i++) { q = [Math.min(J.X(TR.GOOD.t[i][0]), J.bx + J.bw - 7), J.y(i) + 3]; st += (i ? ' H' + q[0] + ' V' + (q[1] + 28) : 'M' + (q[0] - 0) + ',' + q[1] + ' V' + (q[1] + 28)); }
    s += part('<g class="own"><path d="' + st + '" fill="none" stroke="#fff" stroke-width="8" stroke-linejoin="round" stroke-opacity=".85"/><path d="' + st + '" fill="none" stroke="#C98A2B" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/></g>', KP({ on: 3, off: 5, now: [], wait: '@stairs' })) + t.tag('Waterfall', J.bx + 420, J.y(2) + 17, { on: 4, off: 5, now: ['4@waterfall'], wait: '@waterfall' });
    return { s: '<g id="g15">' + s + '</g>', dy: 0, go: each(6, function (n, mv) { k.lift('g15', mv, n, 2, [0, 170]); for (var i = 0; i < 8; i++) TR.grow('f15' + i, J.W(i), mv && n === 2, at(i) + 80, 320); }) };
  };

  S[16] = function () {
    k.dir = 'tracing';
    var s = '', Y = function (i) { return [300, 336, 392, 428, 484, 520][i]; }, W = 736, CUP = L(6, '@waits', 0), N = 80, list = [], i;
    for (i = 0; i <= N; i++) list.push(i === N ? '7.9 s' : (i / 10).toFixed(1) + ' s'); list = [0, 1, 2, 3, 4, 5, 6, 7, 7.9].map(function (v) { return v + ' s'; });
    s += k.duoI('test', 96, 112, 346, 'Test system', 'The same evening', { on: 1, now: ['1@test'], wait: '@max' }) + k.duoI('schedule', 460, 112, 364, 'Clean-up', 'Deletes old carts', { on: 2, now: ['2@clean', '4@clean'], wait: '@job' }, {}, { on: 2, wait: '@deletes' });
    s += part(LG.hl(842, 112, 342, 94, 16) + '<rect class="sheet" x="842" y="112" width="342" height="94" rx="12"/>' + LG.tx(862, 151, 'Old carts', 24, INK, 650) + LG.tx(862, 184, 'nobody paid them', 22, MUT, 560), KP({ on: 2, now: ['2@carts', '4@carts'], wait: '@carts' })) + part(LG.tx(1166, 168, '40,000', 31, '#2457B0', 700, 'end'), KP({ on: 4, now: [], wait: '@forty' }));
    // what ran at the same time
    s += TR.sheet(96, 232, 1088, 326, { on: 1, off: 4, now: ['3@everything'], wait: '@evening' }, LG.tx(120, 276, 'The evening of Ivo', 25, INK, 650) + '<path class="rule" d="M96,300 H1184"/>');
    [['The shop', 1, '@evening', 330, 830, '#2F6FD8', 'runs'], ['Clean-up', 2, '@beside', 470, 560, '#8C5A4A', 'runs beside the shop'], ['Order 4902', 2, '@beside', 540, 420, '#B4553F', 'waits 8 seconds']].forEach(function (q, i) { var y = 322 + i * 74; s += part(LG.tx(120, y + 32, q[0], 24, INK, 600), KP({ on: q[1], off: 4, now: [], wait: q[2] })) + TR.bar('b16' + i, q[3], y, q[4], 48, q[5], { on: q[1], off: 4, now: i === 1 ? ['2@job', '3@this'] : [], wait: q[2] }, { 'in': q[6], z: 23, left: 1 }); });
    s += TR.ask(1096, 420, { on: 3, off: 4, wait: '@know' }) + part(LG.tx(1096, 463, 'important?', 21, BAD, 650, 'middle'), KP({ on: 3, off: 4, now: [], wait: '@know' }));
    s += t.term(96, 232, 760, 326, 'Terminal', { on: 4, now: [], wait: 0 }) + t.cmd(108, Y(0), W, '$ docker compose exec ticket python fill.py 40000', { on: 4, now: ['4@puts'], wait: '@puts' }) + t.cmd(108, Y(1), W, '40000 old carts are in the store', { on: 4, now: ['4@old'], wait: '@old' }) + t.cmd(108, Y(2), W, '$ curl -X POST localhost:8000/clean-up', { on: 4, now: ['4@starts'], wait: '@starts' }) + t.cmd(108, Y(3), W, 'clean-up started', { on: 4, now: [], wait: L(4, '@starts', 0) + 500 });
    s += t.typ('c16', 108, Y(4), W, '$ curl -X POST localhost:8000/orders/4902', { on: 5, now: ['5@buys'], wait: 0 }, L(5, '@buys', 0) - 200, 44) + t.cmd(108, Y(5), W, 'order 4902: seat 3C, 19.50 euros', { on: 6, now: ['6@answer'], wait: '@answer' });
    s += TR.sheet(880, 232, 304, 326, { on: 6, now: ['6@waits'], wait: 0 }, LG.tx(1032, 278, 'The terminal waits', 24, INK, 650, 'middle')) + TR.clock('k16', 1032, 376, 66, 9, { on: 6, now: [], wait: 0 }, 1 / 12, '#B4553F') + k.roll('r16', 1032, 520, list, 50, { on: 6, now: [], wait: 0 }, { a: 'middle', c: '#A03E28' });
    s += TR.sheet(880, 232, 304, 326, { on: 4, off: 6, now: [], wait: 0 }, LG.tx(1032, 278, 'In the test', 24, INK, 650, 'middle')) + part(k.tick(916, 330) + LG.tx(940, 338, 'The shop', 23, INK, 600), KP({ on: 4, off: 6, now: [], wait: 0 })) + part(k.tick(916, 384) + LG.tx(940, 392, 'The clean-up', 23, INK, 600), KP({ on: 4, off: 6, now: [], wait: '@starts' })) + part(k.tick(916, 438) + LG.tx(940, 446, 'Order 4902', 23, INK, 600), KP({ on: 5, off: 6, now: [], wait: '@ticket' }));
    return k.typed({ s: '<g id="g16">' + s + '</g>', dy: 24, go: each(6, function (n, mv) { [830, 560, 420].forEach(function (w, i) { TR.grow('b16' + i, w, mv && n === (i ? 2 : 1), L(i ? 2 : 1, i ? '@beside' : '@evening', 0) + 60, 500); }); var K = [1, 2, 3, 4, 5, 6, 7, 8].map(function (j) { return [CUP + j * Math.max(160, (L(6, '@answer', 0) - CUP - 300) / 8), j]; }); ['k16', 'r16'].forEach(function (id) { k.rollTo(id, 9, mv && n === 6, n < 6 || mv ? 0 : 8, n === 6 && mv ? K : []); }); }) }, 6);
  };

  // step 17: the same page with the slow order. Below it: who waits, and for how long the store works
  S[17] = function () {
    var s = '', J, a0 = L(1, '@eight', 0), at = function (i) { return a0 + i * 120; }, Y = 526, X1 = 318, X2 = 962;
    J = TR.jaeger('f17', 96, 100, 1088, TR.SLOW, { on: 1, now: [], wait: 0 }, { ro: function (i) { return { on: 1, now: i === 0 ? ['2@first'] : i === 7 ? ['3@last', '5@name'] : [], wait: at(i) }; }, bo: function (i) { return { on: 1, now: i === 0 ? ['1@two', '2@first'] : i === 7 ? ['1@two', '2@inside', '3@set'] : ['2@inside'], wait: at(i) }; } });
    s += J.s + part('<g class="own"><path d="M' + (J.bx + 140) + ',' + (J.y(1) + 6) + ' h12 V' + (J.y(6) + 28) + ' h-12" fill="none" stroke="#5B7FB8" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/></g>' + LG.tx(J.bx + 170, J.y(3) + 40, 'All seven are inside the first bar', 23, INK, 600), KP({ on: 2, off: 5, now: [], wait: '@inside' }));
    s += TR.mark(J.bx + 6, J.y(7) + 5, J.bw - 6, 24, 'bad', { on: 3, wait: '@last' });
    // the strip
    s += TR.svc(96, Y, 190, 116, 'ticket', { on: 5, now: ['5@ticket', '6@ticket'], wait: '@ticket' }) + TR.store(994, Y, 190, 116, { on: 4, now: ['4@store', '7@store'], wait: '@store' }, { dy: -18 }) + part(LG.tx(1089, Y + 101, 'writes the order', 21, MUT, 600, 'middle'), KP({ on: 4, off: 7, now: [], wait: '@writes' })) + TR.ask(1184, Y + 4, { on: 4, off: 5, wait: '@slow' });
    s += TR.bar('b17', X1, Y + 34, X2 - X1, 34, SV.ticket[0], { on: 6, now: ['6@bar'], wait: '@bar' }, {}) + part(LG.tx(X1, Y + 22, 'Wants to write', 22, INK, 600), KP({ on: 6, now: [], wait: '@wants' })) + part(LG.tx(X2, Y + 22, 'Has the answer', 22, INK, 600, 'end'), KP({ on: 6, now: [], wait: '@answer' }));
    s += part(LG.tx((X1 + X2) / 2, Y + 58.5, 'SET  7.8 s', 23, '#fff', 650, 'middle'), KP({ on: 6, now: [], wait: L(6, '@answer', 0) }));
    s += part('<g class="own"><path d="M' + X1 + ',' + (Y + 78) + ' v8 H' + (X2 - 14) + ' v-8" fill="none" stroke="#C4573F" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/></g>' + LG.tx((X1 + X2) / 2, Y + 112, 'A wait in front of the store', 23, BAD, 650, 'middle'), KP({ on: 7, now: [], wait: '@wait' }));
    s += part('<g class="own"><rect x="' + (X2 - 8) + '" y="' + (Y + 34) + '" width="8" height="34" rx="3" fill="#3FBF7F"/></g>', KP({ on: 7, now: [], wait: '@less' })) + part(LG.hl(996, Y + 76, 186, 36, 12) + '<g class="own"><rect x="1000" y="' + (Y + 77) + '" width="178" height="34" rx="10" fill="#E3F2E9" stroke="#3F8F5F" stroke-width="1.800"/></g>' + LG.tx(1089, Y + 101, '0.4 µs on average', 21, OK, 650, 'middle'), KP({ on: 7, now: [], wait: '@less' }));
    return { s: '<g id="g17">' + s + '</g>', dy: 0, go: each(7, function (n, mv) { k.lift('g17', mv, n, 4, [0, 60]); for (var i = 0; i < 8; i++) TR.grow('f17' + i, J.W(i), mv && n === 1, at(i) + 80, i === 0 ? 1500 : i === 7 ? 900 : 100); var b = L(6, '@starts', 0); TR.grow('b17', X2 - X1, mv && n === 6, b, Math.max(900, L(6, '@answer', 0) - b)); }) };
  };
})();
