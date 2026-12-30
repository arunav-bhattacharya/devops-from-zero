/* Steps 18 to 20: the four connections and who holds them, the repair with one worker, and a program that does not send the number on. Outputs: redo/brief/runs/d57/film.log. */
(function () {
  var k = KIT, S = k.S, LG = k.logs, TR = k.tr, SV = TR.SV, t = k.work, part = k.part, text = k.text, L = k.when, KP = t.KP, B = t.B, each = k.each, NAVY = k.NAVY, INK = '#1F2A44', MUT = '#52627F', OK = '#1F5B3E', BAD = '#8E3A26', E = 'cubic-bezier(.45,0,.2,1)';
  // the order goes through the connection i, or stands before the four of them
  var IN = function (i) { return [366, TR.PY(i)]; }, OUT = function (i) { return [914, TR.PY(i)]; }, WAIT = [428, 253];

  S[18] = function () {
    k.dir = 'tracing';
    var s = '', T = L(5, '@takes', 0), y = function (i) { return 508 + i * 33; }, tk = [0, 1, 2, 3].map(function (i) { return { on: 5, off: i ? 99 : '6@free', now: i ? ['6@four'] : [], wait: T + i * 260 }; });
    s += TR.wires({ on: 0, tn: ['1@ticket'], sn: ['1@store'] }, tk) + t.tag('4 connections', 640, 398, { on: 1, off: '4@code', now: ['1@connections'], wait: '@connections' });
    s += k.duo(96, 430, 532, 'A new connection for each order', 'Each time, it takes time to open', { on: 2, off: 3, now: ['2@open'], wait: '@open' }, '#C4573F') + k.duo(652, 430, 532, 'These four, again and again', 'All orders share them', { on: 2, off: 3, now: ['2@share'], wait: '@share' }, '#3F8F5F');
    s += [0, 1, 2, 3].map(function (i) { return TR.worker('w18', i, { on: 4, wait: L(4, '@workers', 0) + i * 120 }); }).join('') + TR.req('r18', '4902', { on: 1, wait: '@write' });
    s += k.pill(640, 414, 'All four are taken: the order waits', 'bad', { on: 6, off: '6@free', now: [], wait: '@waits' });
    s += t.term(96, 444, 1088, 204, 'Terminal', { on: 3, now: [], wait: 0 }) + t.cmd(108, y(0), 1064, '$ docker compose logs --no-log-prefix ticket | tail -3', { on: 3, now: ['3@log'], wait: '@log' });
    s += t.cmd(108, y(1), 1064, '{"level": "INFO", "event": "clean-up started", "carts": 40000}', { on: 3, now: ['3@started'], wait: L(3, '@log', 0) + 260 }) + t.cmd(108, y(2), 1064, '{"level": "INFO", "event": "ticket sold", "order": "4902", "ms": 7860.2}', { on: 3, now: ['3@order'], wait: L(3, '@log', 0) + 360 }) + t.cmd(108, y(3), 1064, '{"level": "INFO", "event": "clean-up done", "ms": 9537}', { on: 3, now: ['3@ended'], wait: L(3, '@log', 0) + 460 });
    s += t.tag('The trace showed the place', 640, 414, { on: 7, off: 8, now: ['7@place'], wait: '@place' }) + k.pill(640, 414, 'Without it: 5 programs to search', 'bad', { on: 8, now: ['8@five'], wait: '@without' });
    return { s: '<g id="g18">' + s + '</g>', dy: 0, go: each(8, function (n, mv) {
      k.lift('g18', mv, n, 3, [0, 110]); var ROW = function (i) { return [232 + i * 272 - 640, 414 - TR.PY(i)]; };
      var a = L(1, '@write', 0) + 200, f = L(6, '@free', 0), HOLD = [0, 0], LOW = [0, 0], q = L(6, '@order', 0) - 200;
      if (n < 1) k.fly('r18', false, [[0, IN(0), 0]]); else if (n === 1) k.fly('r18', mv, mv ? [[0, IN(0), 1], [a, IN(0), 1, E], [a + 700, OUT(0), 1, E], [a + 1500, IN(0), 1], [a + 1700, IN(0), 0]] : [[0, IN(0), 0]]);
      else if (n < 6) k.fly('r18', false, [[0, WAIT, 0]]); else if (n === 6) k.fly('r18', mv, mv ? [[0, WAIT, 0], [q, WAIT, 0], [q + 200, WAIT, 1], [f + 300, WAIT, 1, E], [f + 560, IN(0).map(function (v, i) { return i ? v : v + 40; }), 1, E], [f + 1100, OUT(0), 1]] : [[0, OUT(0), 1]]); else k.fly('r18', false, [[0, OUT(0), 1]]);
      [0, 1, 2, 3].forEach(function (i) { var up = [0, 0]; if (n < 5) k.fly('w18' + i, false, [[0, ROW(i), 1]]); else if (n === 5 && mv) k.fly('w18' + i, mv, [[0, ROW(i), 1], [Math.max(0, T + i * 260 - 300), ROW(i), 1, E], [T + i * 260 + 200, up, 1]]); else if (i || n < 6) k.fly('w18' + i, false, [[0, up, 1]]); else if (n === 6 && mv) k.fly('w18' + i, mv, [[0, up, 1], [f - 100, up, 1, E], [f + 300, [0, -40], 0]]); else k.fly('w18' + i, false, [[0, [0, -40], 0]]); }); }) };
  };

  S[19] = function () {
    k.dir = 'tracing';
    var s = '', y = function (i) { return 508 + i * 33; }, G = L(1, '@one', 0), tk = [0, 1, 2, 3].map(function (i) { return { on: 0, off: i ? '1@one' : 99, now: [] }; });
    s += TR.wires({ on: 0, tn: [], sn: ['5@store'] }, tk) + [0, 1, 2, 3].map(function (i) { return TR.worker('w19', i, { on: 0 }); }).join('') + TR.req('r19', '4902', { on: 4, wait: 0 });
    [1, 2, 3].forEach(function (i) { s += part(LG.hl(560, TR.PY(i) - 20, 160, 40, 12) + '<g class="own"><rect x="566" y="' + (TR.PY(i) - 18) + '" width="148" height="36" rx="10" fill="#fff" stroke="#3F8F5F" stroke-width="2"/></g>' + LG.tx(640, TR.PY(i) + 7.5, 'free', 22, OK, 650, 'middle'), KP({ on: 2, now: ['2@free'], wait: L(2, '@three', 0) + i * 100 - 100 })); });
    var ON = { on: 3, now: [], wait: 0, off: 5 }, PL = L(3, '@plays', 0);
    s += t.term(96, 444, 1088, 204, 'Terminal', ON) + t.cmd(108, y(0), 1064, '$ WORKERS=1 docker compose up -d ticket', { on: 3, off: '3@plays', now: ['3@starts'], wait: '@starts' }) + t.cmd(108, y(1), 1064, ' Container train-tickets-tracing-ticket-1 Started', { on: 3, off: '3@plays', now: [], wait: '@setting' });
    s += t.cmd(108, y(0), 1064, '$ docker compose exec ticket python fill.py 40000', { on: 3, off: 4, now: [], wait: PL + 200 }) + t.cmd(108, y(1), 1064, '40000 old carts are in the store', { on: 3, off: 4, now: [], wait: PL + 700 }) + t.cmd(108, y(2), 1064, '$ curl -X POST localhost:8000/clean-up', { on: 3, off: 4, now: [], wait: PL + 1100 }) + t.cmd(108, y(3), 1064, 'clean-up started', { on: 3, off: 4, now: [], wait: PL + 1500 });
    s += t.cmd(108, y(0), 1064, '$ curl -X POST localhost:8000/orders/4902', { on: 4, off: 5, now: ['4@order'], wait: 0 }) + t.cmd(108, y(1), 1064, 'order 4902: seat 3C, 19.50 euros', { on: 4, off: 5, now: ['4@ready'], wait: '@ready' }) + k.pill(640, 414, '83 milliseconds', 'ok', { on: 4, off: 5, now: ['4@eighty'], wait: '@eighty' });
    // before and now, on one scale
    var X = 392, W = 700, w = function (v) { return Math.max(8, W * v / 14.3); }, r = [['Order 4902, before', 7.9, '7.9 s', '#B4553F', 5, '@trace'], ['Order 4902, now', .083, '0.08 s · the write in it: 2.5 ms', '#3F8F5F', 5, '@write'], ['Clean-up, before', 9.5, '9.5 s', '#8A97AE', 6, '@clean'], ['Clean-up, now', 14.3, '14.3 s', '#8A97AE', 6, '@clean']];
    s += TR.sheet(96, 416, 1088, 230, { on: 5, now: [], wait: 0 });
    r.forEach(function (q, i) { var yy = 434 + i * 52 + (i > 1 ? 4 : 0), ww = w(q[1]); s += part(LG.tx(120, yy + 26, q[0], 23, INK, 600), KP({ on: q[4], now: [], wait: q[5] })) + TR.bar('b19' + i, X, yy, ww, 36, q[3], { on: q[4], now: i === 1 ? ['5@needs'] : i === 3 ? ['6@fourteen'] : [], wait: q[5] }, ww > 100 ? { 'in': q[2], z: 22 } : { out: q[2], z: 22 }); });
    return { s: '<g id="g19">' + s + '</g>', dy: 0, go: each(6, function (n, mv) {
      k.lift('g19', mv, n, 3, [0, 110]);
      [1, 2, 3].forEach(function (i) { if (n < 1) k.fly('w19' + i, false, [[0, [0, 0], 1]]); else if (n === 1 && mv) k.fly('w19' + i, mv, [[0, [0, 0], 1], [G + i * 110, [0, 0], 1, E], [G + i * 110 + 460, [0, 60], 0]]); else k.fly('w19' + i, false, [[0, [0, 60], 0]]); }); k.fly('w190', false, [[0, [0, 0], 1]]);
      var a = L(4, '@order', 0) + 300; if (n === 4 && mv) k.fly('r19', mv, [[0, IN(1), 0], [a - 200, IN(1), 1, E], [a + 500, OUT(1), 1]]); else k.fly('r19', false, [[0, n < 4 ? IN(1) : OUT(1), n < 4 ? 0 : 1]]);
      r.forEach(function (q, i) { TR.grow('b19' + i, w(q[1]), mv && n === q[4], L(q[4], q[5], 0) + 60 + (i === 3 ? 500 : 0), q[1] > 1 ? 600 : 100); }); }) };
  };

  // step 20: one number for all spans; then a program does not send it on, and there are four numbers
  S[20] = function () {
    k.dir = 'tracing';
    var s = '', y = function (i) { return [162, 194, 226, 268, 300, 342, 374][i]; }, TW = 1108, X0 = 86, Y = 420, row = function (n, on, o) { return '<g class="own"><rect x="' + n + '" y="' + on + '" width="1" height="1" fill="none"/></g>'; };
    s += t.term(80, 100, 1120, 302, 'Terminal', { on: 2, now: [], wait: 0 }) + '<g id="g20">';
    var T1 = t.typ('c20a', X0, y(0), TW, '$ curl -H \'traceparent: 00-4bf92f3577b34da6a3ce929d0e0e4736-00f067aa0ba902b7-01\' \\', { on: 2, now: ['2@header'], wait: 0 }, L(2, '@writes', 0) - 200, 42) + t.typ('c20b', X0, y(1), TW, '    -X POST localhost:8000/orders/4903', { on: 2, now: ['2@curl'], wait: L(2, '@writes', 0) - 200 + 80 * 42 - 20 }, L(2, '@writes', 0) - 200 + 80 * 42 + 40, 42) + t.cmd(X0, y(2), TW, 'order 4903: seat 4D, 19.50 euros', { on: 3, now: [], wait: 0 });
    T1 += t.cmd(X0, y(3), TW, '$ WITHOUT=requests docker compose up -d ticket', { on: 4, now: ['4@switches'], wait: '@switches' }) + t.cmd(X0, y(4), TW, ' Container train-tickets-tracing-ticket-1 Started', { on: 4, now: [], wait: '@adds' }) + t.cmd(X0, y(5), TW, '$ curl -X POST localhost:8000/orders/4904', { on: 5, now: ['5@order'], wait: 0 }) + t.cmd(X0, y(6), TW, 'order 4904: seat 5A, 19.50 euros', { on: 5, now: ['5@works'], wait: '@works' });
    // the four services with the number that goes along
    var bx = [96, 482, 748, 1014], w = [230, 170, 170, 170], LET = function (o, bad, id) { return part('<g class="own"><rect x="346" y="' + (Y + 10) + '" width="100" height="60" rx="10" fill="#fff" stroke="' + (bad ? '#C4573F' : '#3F8F5F') + '" stroke-width="2.200"/><rect x="358" y="' + (Y + 24) + '" width="60" height="8" rx="4" fill="#C3CDDD"/>' + (bad ? '<rect x="357" y="' + (Y + 42) + '" width="78" height="20" rx="5" fill="#FBEEEA" stroke="#C4573F" stroke-width="1.800" stroke-dasharray="5 4"/>' : '<rect x="357" y="' + (Y + 42) + '" width="78" height="20" rx="5" fill="#CFE8DF" stroke="#3F8F5F" stroke-width="1.800"/>') + '</g>', KP(o)); };
    TR.NAMES.forEach(function (n, i) { s += TR.svc(bx[i], Y, w[i], 80, n, { on: 1, now: i ? ['6@' + n] : ['1@program'], wait: L(1, '@each', 0) + i * 110 }, { fs: 21 }); });
    s += LET({ on: 1, off: '4@switches', now: [], wait: '@number' }) + LET({ on: 4, now: ['4@header'], wait: '@switches' }, 1);
    s += part(k.xmark(446, Y + 10), KP({ on: 4, now: [], wait: '@header' }));
    // the number that each service has
    var card = function (i, id, n, bad, o) { return part(LG.hl(bx[i], Y + 90, w[i], 76, 14) + '<g class="own"><rect x="' + bx[i] + '" y="' + (Y + 90) + '" width="' + w[i] + '" height="76" rx="11" fill="' + (bad ? '#FBEEEA' : '#EAF6EF') + '" stroke="' + (bad ? '#C4573F' : '#3F8F5F') + '" stroke-width="2.200"/></g>' + LG.mo(bx[i] + w[i] / 2, Y + 122, id, 22, bad ? BAD : OK, 'middle') + LG.tx(bx[i] + w[i] / 2, Y + 153, n + (n > 1 ? ' spans' : ' span'), 22, INK, 600, 'middle'), KP(o)); };
    [5, 1, 1, 1].forEach(function (n, i) { s += card(i, '4bf92f3', n, 0, { on: 3, off: '5@four', now: ['3@spans'], wait: L(3, '@all', 0) + i * 120 }); });
    [['ad592b4', 2], ['b09a61c', 1], ['81e4648', 1], ['36a00c7', 1]].forEach(function (q, i) { s += card(i, q[0], q[1], 1, { on: 5, now: i ? ['6@' + TR.NAMES[i]] : ['7@last'], wait: L(5, '@four', 0) + i * 120 }); });
    s += k.pill(640, 618, 'One trace', 'ok', { on: 3, off: '5@four', now: [], wait: '@sends' }) + k.pill(640, 618, 'Four short traces', 'bad', { on: 5, now: [], wait: '@short' }) + '</g>' + T1;
    return k.typed({ s: s, dy: 0, go: each(7, function (n, mv) { k.lift('g20', mv, n, 2, [0, -110]); }) }, 7);
  };
})();
