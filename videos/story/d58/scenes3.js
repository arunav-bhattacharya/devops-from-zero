/* Steps 12 to 18: the proxy starts, the two limits, the retry and its price, the copy that goes out of the list, the flag, the twenty orders again. The output is real (redo/brief/runs/d58/film.log). */
(function () {
  var k = KIT, S = k.S, M = k.mesh, t = k.work, part = k.part, text = k.text, L = k.when, KP = t.KP, B = t.B, NAVY = k.NAVY, C = k.COL, D = k.tokd, each = k.each, OKC = '#3F8F5F', BADC = '#B4553F';
  var OK = function (s) { return '<tspan fill="#7FD3A2">' + s + '</tspan>'; }, RED = function (s) { return '<tspan fill="#F4A79A">' + s + '</tspan>'; }, HOT = function (s) { return '<tspan fill="#FFD479" font-weight="700">' + s + '</tspan>'; };
  var JS = function (c) { return '{"copy": "' + HOT(c) + '", "day": "Thursday"}'; }, G = { s: 'font-weight:650;fill:#2F7D55' };
  var WX = 880, WY = 104, P = k.WAY(WX, WY), p = function (l) { return 'M' + l.map(function (q) { return q.join(','); }).join(' L'); };
  var E0 = [P.env[0], WY + 134], ET = [P.env[0], WY + 108], AT = [P.a[0], WY + 268], BT = [P.b[0], WY + 268], BM = [WX + 208, WY + 238], AM = [WX + 96, WY + 238];
  var DOWN = 'M' + P.env[0] + ',' + (WY + 82) + ' V' + (WY + 128), GOA = p([[P.env[0] - 26, WY + 222], AM]), GOB = p([[P.env[0] + 26, WY + 222], BM]), BA = p([AM, [P.env[0] - 26, WY + 222]]), UP = 'M' + P.env[0] + ',' + (WY + 128) + ' V' + (WY + 82);

  // step 12
  S[12] = function () {
    k.dir = 'wheelhouse';
    var s = '', X = 96, W = 772, y = function (i) { return 172 + i * 34; }, cw = W - 24, n3 = { on: 3, now: [] };
    s += part('<g class="own"><path d="M1002,180 L956,358 M1062,180 L1108,358" fill="none" stroke="#9DB0D0" stroke-width="3.400" stroke-linecap="round"/></g>', KP({ on: 0, off: '2@adds', now: [] })) + k.way(WX, WY, { top: { on: 0, now: ['4@shop', '5@shop'] }, env: { on: 2, now: ['2@envoy', '4@envoy'], wait: '@envoy' }, a: { on: 0, now: ['3@copy'] }, b: { on: 0, now: ['1@copy', '3@copy#2'] }, ta: { on: 0, now: [] }, tb: { on: 0, now: ['1@timetable'] } });
    s += M.pause(WX + 296, WY + 392, 22, { on: 0, off: '1@run' });
    s += t.term(X, 104, W, 334, 'Terminal', { on: 0, now: [] }) + t.cmd(X + 12, y(0), cw, '$ docker compose unpause timetable-b', { on: 1, off: 2, now: ['1@timetable'], wait: 0 }) + t.cmd(X + 12, y(1), cw, ' Container wheelhouse-timetable-b-1 Unpaused', { on: 1, off: 2, now: [], wait: '@run' });
    s += t.typ('c12a', X + 12, y(0), cw, '$ docker compose -f compose.yaml \\', { on: 2, now: ['2@starts'], wait: 0 }, 250, 42) + t.typ('c12b', X + 12, y(1), cw, '  -f compose.proxy.yaml up -d', { on: 2, now: ['2@second'], wait: 250 + 32 * 42 + 20 }, 250 + 32 * 42 + 60, 42);
    s += t.cmd(X + 12, y(2), cw, ' Container wheelhouse-envoy-1 ' + OK('Started'), { on: 2, now: [], wait: '@envoy' }) + t.cmd(X + 12, y(3), cw, ' Container wheelhouse-shop-1 ' + OK('Started'), { on: 2, now: [], wait: '@envoy+240' });
    s += t.cmd(X + 12, y(4), cw, '$ curl localhost:10000/day', { on: 3, now: ['3@ten'], wait: '@sends' }) + t.cmd(X + 12, y(5), cw, JS('a'), { on: 3, now: ['3@copy'], wait: '@answers' }) + t.cmd(X + 12, y(6), cw, '$ curl localhost:10000/day', { on: 3, now: [], wait: '@then' }) + t.cmd(X + 12, y(7), cw, JS('b'), { on: 3, now: ['3@copy#2'], wait: '@answers#2' });
    var F = { 14: D.k('shop') + ':', 15: '  ' + D.k('environment') + ':', 16: '    ' + D.k('DELIVERY_URL') + ': http://envoy:10000' };
    s += k.lines(X, 454, 532, 'compose.proxy.yaml', F, [[14], [15], [16, ['4@line', '4@envoy']]], { on: 4, wait: 0 });
    s += part(M.hl(648, 454, 220, 168, 14) + '<rect class="sheet" x="648" y="454" width="220" height="168" rx="13"/>' + k.known('source', 688, 498, 46) + '<text class="mono" x="722" y="506" style="font-size:22px;font-weight:700">shop.py</text><path class="rule" d="M670,538 H846"/>' + k.tick(684, 580) + text(706, 588, 'Not changed', G), KP({ on: 5, now: ['5@code'], wait: '@code' }));
    s += M.call('q12');
    return k.typed({ s: s, dy: 0, go: each(5, function (n, mv) { if (n === 3) { var u = L(3, '@sends', 0), a = Math.max(u + 1500, L(3, '@answers', 0)), b = Math.max(a + 700, L(3, '@then', 0)), c = Math.max(b + 1200, L(3, '@answers#2', 0));
      M.callTo('q12', mv, [{ at: u + 200, to: DOWN, ms: 400, s: 'go' }, { at: u + 750, to: GOA, ms: 400 }, { at: a, to: BA, ms: 400, s: 'ok' }, { at: a + 420, off: 1 }, { at: b, to: GOB, ms: 450, s: 'go' }, { at: c, to: p([BM, [P.env[0] + 26, WY + 222]]), ms: 400, s: 'ok' }, { at: c + 450, to: UP, ms: 350 }, { at: c + 1100, off: 1 }]); } else M.callOff('q12'); }) }, 5);
  };

  // step 13: the full request and one try, on one line of time
  S[13] = function () {
    var s = '', X0 = 120, W = 1040, T = 548, U = W / 3, now = { on: 0 };
    s += k.lines(96, 104, 500, 'envoy.yaml', k.ENVOY, [[21, ['1@numbers', '2@three']], [22, []], [24, ['3@second']], [25, ['1@numbers', '3@one']]], { on: 0 });
    s += k.duo(636, 104, 548, 'timeout: 3 s', 'The longest time for the full request', { on: 2, now: ['2@full'], wait: '@three' }, OKC, { c: 'k' }) + k.duo(636, 212, 548, 'per_try_timeout: 1 s', 'The longest time for one try', { on: 3, now: ['3@try'], wait: '@try' }, '#2F6FD8', { c: 'k' });
    // the axis from 0 to 3 seconds, and the one from 0 to 15 seconds
    var ax = function (n, st, o) { var q = '<path d="M' + X0 + ',' + T + ' H' + (X0 + W) + '" stroke="#8794AE" stroke-width="2.400" stroke-linecap="round"/>'; for (var i = 0; i <= n; i += st) q += '<path d="M' + (X0 + W * i / n) + ',' + (T - 8) + ' v16" stroke="#8794AE" stroke-width="2.400" stroke-linecap="round"/>' + text(X0 + W * i / n, T + 40, i + ' s', { a: 'middle', s: 'font-weight:600' }); return part(q, KP(o)); };
    s += ax(3, 1, { on: 1, off: '4@fifteen', wait: '@time' }) + ax(15, 3, { on: 4, wait: '@fifteen' });
    var bar = function (id, x, w, y, h, c) { return '<g class="own" transform="translate(' + X0 + ' 0)"><g id="' + id + '"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="8" fill="' + k.twoTone(c) + '"/></g></g>'; }, wt = function (x, y, q) { return '<text x="' + x + '" y="' + y + '" text-anchor="middle" style="font-size:23px;font-weight:650;fill:#fff">' + q + '</text>'; };
    s += part(bar('b13', 0, W, 384, 54, OKC), KP({ on: 2, wait: '@three' })) + part(wt(X0 + W / 2, 419, 'The full request: 3 s'), KP({ on: 2, off: '4@fifteen', wait: '@seconds' })) + t.txt(X0 + W / 5 + 18, 419, 'Tom: 3 s', { on: 4, wait: '@fifteen+700' }, G);
    s += part(bar('b13t', 0, U - 6, 460, 54, '#2F6FD8') , KP({ on: 3, off: '4@fifteen', wait: '@one' })) + part(wt(X0 + U / 2, 495, 'Try 1'), KP({ on: 3, off: '4@fifteen', wait: '@one' }));
    s += [1, 2].map(function (i) { return part('<g class="own"><rect x="' + (X0 + U * i + 3) + '" y="460" width="' + (U - 9) + '" height="54" rx="8" fill="#E4EDFD" stroke="#2F6FD8" stroke-width="2" stroke-dasharray="8 6"/></g>' + text(X0 + U * (i + .5), 495, 'Time for try ' + (i + 1), { a: 'middle', s: 'font-size:23px;font-weight:600;fill:#2457B0' }), KP({ on: 3, off: '4@fifteen', wait: L(3, '@left', 0) + (i - 1) * 500 })); }).join('');
    s += part(bar('b13l', 0, W, 460, 54, '#8E9AAF'), KP({ on: 4, wait: '@fifteen' })) + part(wt(X0 + W / 2, 495, 'With no number in the file: 15 s'), KP({ on: 4, now: [], wait: '@fifteen+900' })) + part(text(X0, 356, 'A customer waits up to 15 s', { s: 'font-weight:650;fill:#8E4636' }), KP({ on: 5, now: [], wait: '@long' }));
    return { s: s, dy: 6, go: each(5, function (n, mv) { var u = n === 2 ? L(2, '@three', 0) : n === 4 ? L(4, '@fifteen', 0) : 0; if (n === 2) M.anim('b13', mv, 'scaleX', [[u, .02], [u + 900, 1]]); else if (n === 4) M.anim('b13', mv, 'scaleX', [[u, 1], [u + 700, .2]]); else M.anim('b13', false, 'scaleX', [[0, n > 4 ? .2 : n > 1 ? 1 : .02]]); if (n === 4) M.anim('b13l', mv, 'scaleX', [[u, .02], [u + 1100, 1]]); else M.anim('b13l', false, 'scaleX', [[0, 1]]); if (n === 3) { u = L(3, '@one', 0); M.anim('b13t', mv, 'scaleX', [[u, .02], [u + 600, 1]]); } else M.anim('b13t', false, 'scaleX', [[0, 1]]); }) };
  };

  // step 14: the first request, the second one with its second try
  var CURL = "$ curl -w '%{time_total} s\\n' localhost:10000/day";
  S[14] = function () {
    k.dir = 'wheelhouse';
    var s = '', X = 96, W = 772, y = function (i) { return 172 + i * 34; }, cw = W - 24, Y1 = 492, Y2 = 564, BX = 220, S1 = 420;
    s += k.way(WX, WY, { caller: 'Tom', top: { on: 0, now: [] }, env: { on: 0, now: ['4@envoy'] }, a: { on: 0, now: ['2@copy', '4@copy', '5@copy'] }, b: { on: 0, now: ['3@copy'] }, ta: { on: 0, now: [] }, tb: { on: 0, now: ['1@timetable'] } });
    s += M.pause(WX + 296, WY + 392, 22, { on: 1, now: ['1@stops'], wait: '@stops' });
    s += t.term(X, 104, W, 334, 'Terminal', { on: 0, now: [] }) + t.typ('c14a', X + 12, y(0), cw, '$ docker compose pause timetable-b', { on: 1, now: ['1@stops'], wait: 0 }, 150, 42) + t.cmd(X + 12, y(1), cw, ' Container wheelhouse-timetable-b-1 Paused', { on: 1, now: [], wait: '@measures' });
    s += t.cmd(X + 12, y(2), cw, CURL, { on: 2, now: ['2@request'], wait: 0 }) + t.cmd(X + 12, y(3), cw, JS('a'), { on: 2, now: ['2@answer'], wait: '@answer' }) + t.cmd(X + 12, y(4), cw, '0.038220 s', { on: 2, now: ['2@once'], wait: '@once' });
    s += t.cmd(X + 12, y(5), cw, CURL, { on: 3, now: ['3@request'], wait: 0 }) + t.cmd(X + 12, y(6), cw, JS('a'), { on: 5, now: ['5@copy'], wait: '@answers' }) + t.cmd(X + 12, y(7), cw, HOT('1.056649 s'), { on: 5, now: ['5@one'], wait: '@about' });
    // the time of each request
    s += part('<rect class="sheet" x="96" y="448" width="772" height="188" rx="13"/>', KP({ on: 2, now: [], wait: 0 })) + t.txt(118, Y1 + 8, 'Request 1', { on: 2, wait: 0 }, { s: 'font-size:21px;font-weight:600' }) + t.txt(118, Y2 + 8, 'Request 2', { on: 3, wait: 0 }, { s: 'font-size:21px;font-weight:600' });
    s += part('<g class="own"><rect x="' + BX + '" y="' + (Y1 - 20) + '" width="16" height="40" rx="5" fill="' + k.twoTone(OKC) + '"/></g>' + text(BX + 30, Y1 + 8, 'Copy A: 0.04 s', G), KP({ on: 2, now: [], wait: '@once' }));
    s += part('<g class="own" transform="translate(' + BX + ' 0)"><g id="b14"><rect x="0" y="' + (Y2 - 20) + '" width="' + S1 + '" height="40" rx="5" fill="' + k.grad(['#EFC9BD', '#DDA28F']) + '"/></g></g>', KP({ on: 3, now: [], wait: '@goes' })) + t.txt(BX + S1 / 2, Y2 + 8, 'Copy B: no answer', { on: 3, wait: '@no' }, { a: 'middle', s: 'font-size:22px;font-weight:650;fill:#7E3624' });
    s += part('<g class="own"><rect x="' + (BX + S1 + 4) + '" y="' + (Y2 - 20) + '" width="22" height="40" rx="5" fill="' + k.twoTone(OKC) + '"/></g>' + text(BX + S1 + 38, Y2 + 8, 'Copy A', G), KP({ on: 5, now: [], wait: '@answers' })) + part('<path d="M' + (BX + S1 + 1) + ',' + (Y2 - 30) + ' V' + (Y2 + 30) + '" stroke="#5F6F8C" stroke-width="2.400"/>' + text(BX + S1, Y2 + 54, '1 s', { a: 'middle', s: 'font-size:21px;font-weight:650' }), KP({ on: 3, now: [], wait: '@by' }));
    s += t.tag('Retry', BX + S1 + 20, Y2 - 52, { on: 4, now: ['4@retry'], wait: '@retry' }) + part(k.tick(BX + S1 + 150, Y2), KP({ on: 5, now: [], wait: '@success' }));
    s += t.txt(BX, Y2 + 54, 'Without a retry: an error', { on: 6, now: [], wait: '@error' }, { s: 'font-size:21px;font-weight:650;fill:#8E4636' });
    s += M.clock('k14', WX + 292, WY + 134, 28, { on: 3, wait: '@goes' }, { c: BADC }) + M.call('q14');
    return k.typed({ s: s, dy: 0, go: each(6, function (n, mv) { var u, v, w;
      if (n === 3) { u = L(3, '@goes', 0); v = Math.max(u + 1500, L(3, '@no', 0)); M.clockTo('k14', mv, [[u + 500, 0], [v, 1]]); M.anim('b14', mv, 'scaleX', [[u + 400, .02], [v, 1]]); M.callTo('q14', mv, [{ at: u - 500, to: DOWN, ms: 350, s: 'go' }, { at: u, to: GOB, ms: 450 }, { at: u + 560, s: 'wait' }, { at: v, s: 'bad' }]); return; }
      M.clockTo('k14', false, [[0, n > 3 ? 1 : 0]]); M.anim('b14', false, 'scaleX', [[0, n > 3 ? 1 : .02]]);
      if (n === 2) { u = L(2, '@goes', 0); v = Math.max(u + 800, L(2, '@answer', 0)); M.callTo('q14', mv, [{ at: u - 600, to: DOWN, ms: 350, s: 'go' }, { at: u, to: GOA, ms: 450 }, { at: v, to: BA, ms: 350, s: 'ok' }, { at: v + 400, to: UP, ms: 350 }, { at: v + 1100, off: 1 }]); }
      else if (n === 4) { u = L(4, '@retry', 0); v = Math.max(u + 900, L(4, '@other', 0)); M.callTo('q14', mv, [{ at: 0, p: BM, s: 'bad' }, { at: Math.max(150, u - 500), to: p([BM, [P.env[0] + 26, WY + 222]]), ms: 400 }, { at: Math.max(600, u), to: 'M' + (P.env[0] + 26) + ',' + (WY + 222) + ' H' + (P.env[0] - 26), ms: 300, s: 'retry' }, { at: v, to: GOA, ms: 500 }]); }
      else if (n === 5) { u = L(5, '@answers', 0); M.callTo('q14', mv, [{ at: 0, p: AM, s: 'retry' }, { at: u, to: BA, ms: 400, s: 'ok' }, { at: u + 450, to: UP, ms: 400 }, { at: u + 1500, off: 1 }]); } else M.callOff('q14'); }) }, 6);
  };

  // step 15: twenty-seven calls, and a payment that comes two times
  S[15] = function () {
    var s = '', X = [300, 610, 920], Y = 200, n3 = [3, 9, 27];
    s += part(M.hl(96, 156, 130, 88, 14) + '<rect class="sheet" x="96" y="156" width="130" height="88" rx="13"/>' + k.known('phone', 161, 200, 54), KP({ on: 1, off: 4, now: ['3@click'], wait: 0 })) + t.txt(161, 284, 'One click', { on: 1, off: 4, wait: 0 }, { a: 'middle', s: 'font-weight:650' });
    ['Service 1', 'Service 2', 'Service 3'].forEach(function (q, i) { s += M.app(X[i], 148, 200, 104, q, { on: 1, off: 4, now: i === 2 ? ['1@slow', '3@last'] : [], wait: 0 }, { c: M.C.delivery }); });
    [0, 1, 2].forEach(function (i) { var x0 = i ? X[i - 1] + 204 : 232, x1 = X[i] - 6; [-34, 0, 34].forEach(function (d, j) { s += t.ar('M' + x0 + ',' + (Y + d) + ' H' + (x1 - 12), [x1, Y + d], { on: 2, off: 4, now: [], wait: L(2, ['@calls', '@row', '@makes'][i], 0) + j * 160 }, j ? BADC : '#2F6FD8', { w: 3 }); }); });
    s += t.tag('Slow already', 1020, 300, { on: 1, off: '3@click', now: ['1@slow'], wait: '@slow' });
    s += [0, 1, 2].map(function (i) { return part('<rect class="hl' + (i === 2 ? ' hbad' : '') + '" x="' + (X[i] + 30) + '" y="286" width="140" height="102" rx="18"/><g class="own"><rect x="' + (X[i] + 36) + '" y="292" width="128" height="90" rx="14" fill="' + (i === 2 ? '#F6E4DE' : '#F4F7FC') + '" stroke="' + (i === 2 ? BADC : '#A9B9D6') + '" stroke-width="1.800"/></g><text x="' + (X[i] + 100) + '" y="355" text-anchor="middle" style="font-size:52px;font-weight:700;fill:' + (i === 2 ? '#8E3A26' : '#1F2A44') + '">' + n3[i] + '</text>' + text(X[i] + 100, 420, 'calls', { a: 'middle', c: 'k' }), KP({ on: i === 2 ? 3 : 2, off: 4, now: i === 2 ? ['3@twenty'] : [], wait: i === 2 ? '@twenty' : ['@three#2', '@tries'][i] })); }).join('');
    s += [0, 1].map(function (i) { return t.txt([255, 560][i] + (i ? 0 : 0), 345, '× 3', { on: 2, off: 4, wait: ['@three#2', '@tries'][i] }, { a: 'middle', s: 'font-weight:650;fill:#52627F' }); }).join('') + t.txt(866, 345, '× 3', { on: 3, off: 4, wait: '@click' }, { a: 'middle', s: 'font-weight:650;fill:#52627F' });
    s += k.grid(300, 470, 27, 27, 30.5, '#C98F80', { on: 3, off: 4, wait: '@twenty' }) + t.txt(300, 540, '27 calls to a service that is slow already', { on: 3, off: 4, wait: '@last' }, { s: 'font-weight:650;fill:#8E4636' });
    // the second picture
    var RT = function (x, y, o) { return part(k.known('restart', x, y, 48), KP(Object.assign({ now: [] }, o))); }, col = function (x, icon, head, sub, o) { return part(M.hl(x, 116, 526, 100, 15) + '<rect class="sheet" x="' + x + '" y="116" width="526" height="100" rx="14"/>' + k.known(icon, x + 52, 166, 60) + text(x + 98, 158, head, { s: 'font-size:27px;font-weight:650' }) + '<text class="mono" x="' + (x + 98) + '" y="194" style="font-size:20px;fill:#4A5670">' + sub + '</text>', KP(o)); };
    var row = function (x, y, a, b, o, c, o2) { return part('<rect class="hl' + (c === 2 ? ' hbad' : '') + '" x="' + (x - 6) + '" y="' + (y - 6) + '" width="538" height="82" rx="17"/><g class="own"><rect x="' + x + '" y="' + y + '" width="526" height="70" rx="12" fill="' + ['#E6F4EA', '#F6F8FC', '#F6E4DE'][c] + '" stroke="' + ['#7FB59B', '#A9B9D6', BADC][c] + '" stroke-width="1.600"/></g>' + text(x + 24, y + 43, a, { s: 'font-weight:600' }), KP(o)) + part(text(x + 502, y + 43, b, { a: 'end', s: 'font-weight:650;fill:' + ['#2F7D55', '#1F2A44', '#8E3A26'][c] }), KP(o2 || Object.assign({}, o, { now: [] }))); };
    s += col(96, 'schedule', 'Which day?', 'GET /day', { on: 4, now: ['4@question'], wait: '@question' }) + RT(576, 166, { on: 4, wait: '@question' }) + row(96, 244, 'Try 1: only reads', 'Thursday', { on: 4, now: ['4@reads'], wait: '@reads' }, 0) + row(96, 330, 'Try 2: only reads', 'Thursday', { on: 4, now: ['4@reads'], wait: '@reads+300' }, 0) + part(k.tick(118, 446) + text(142, 454, 'Safe to repeat', G), KP({ on: 4, now: [], wait: '@safe#2' }));
    s += col(658, 'payments', 'Pay 32 euros', 'POST /pay', { on: 5, now: ['5@payment'], wait: '@payment' }) + RT(1138, 166, { on: 6, wait: '@retry' }) + row(658, 244, 'Try 1: paid', 'The answer is late', { on: 5, now: ['5@first'], wait: '@first' }, 1, { on: 5, wait: '@answer' }) + row(658, 330, 'Try 2: paid again', '64 euros', { on: 6, now: ['6@two'], wait: '@pays' }, 2, { on: 6, wait: '@two' }) + part(k.xmark(680, 446) + text(704, 454, 'Not without a protection', { s: 'font-weight:650;fill:#8E4636' }), KP({ on: 6, now: [], wait: '@not' }));
    s += row(658, 524, 'Try 2, with the same key', 'Takes no money', { on: 7, now: ['7@key', '7@second'], wait: '@key' }, 0, { on: 7, wait: '@knows' });
    s += t.txt(1184, 508, 'The amount is an example', { on: 5, wait: '@payment' }, { a: 'end', c: 'k', s: 'font-size:20px' });
    return { s: s, dy: 40 };
  };

  // the way from left to right: Envoy, two copies, their timetables (step 16)
  S[16] = function () {
    var s = '', EX = 96, EW = 210, CX = 640, YA = 168, YB = 330, LN = function (d) { return part('<g class="own"><path d="' + d + '" fill="none" stroke="#9DB0D0" stroke-width="3.600" stroke-linecap="round"/></g>', KP({ on: 0 })); };
    s += LN('M310,248 L634,' + YA + ' M310,248 L634,' + YB) + LN('M882,' + YA + ' H924 M882,' + YB + ' H924') + M.proxy(EX, 188, EW, 120, { on: 0, now: ['1@envoy', '3@envoy'] }, { fs: 27 }) + M.app(CX, YA - 52, 240, 104, 'Copy A', { on: 0, now: ['5@copy'] }, { sign: 'python', c: M.C.delivery }) + M.app(CX, YB - 52, 240, 104, 'Copy B', { on: 0, now: ['3@copy', '6@copy'] }, { sign: 'python', c: M.C.delivery });
    s += M.timetable(928, YA - 48, 170, 96, 'Thursday', { on: 0, now: [] }) + M.timetable(928, YB - 48, 170, 96, 'Thursday', { on: 0, now: [] }) + M.pause(1094, YB - 42, 22, { on: 0 });
    // the counter of copy B
    var CT = [[2, L(2, '@silent', 0)], [3, L(3, '@three', 0)], [3, L(3, '@failures', 0)]];
    s += part(text(642, 424, 'Failed answers', { s: 'font-size:22px;font-weight:600' }) + [0, 1, 2].map(function (i) { return '<circle cx="' + (820 + i * 42) + '" cy="416" r="15" fill="#fff" stroke="#A9B9D6" stroke-width="2.200" stroke-dasharray="5 4"/>'; }).join(''), KP({ on: 2, now: [], wait: '@counts' })) + CT.map(function (q, i) { return part(k.cross(820 + i * 42, 416), KP({ on: q[0], now: [], wait: q[1] })); }).join('');
    s += M.closed(560, 292, 1.15, { on: 3, now: ['3@out'], wait: '@takes' }) + t.tag('Out for 30 s', 1060, 416, { on: 3, off: '6@tries', now: ['3@thirty'], wait: '@thirty' }) + t.tag('Out for longer', 1070, 416, { on: 6, now: ['6@longer'], wait: '@longer' });
    s += k.lines(96, 462, 500, 'envoy.yaml', k.ENVOY, [[49, ['4@outlier']], [50, ['3@three']], [52, ['3@thirty']]], { on: 3, wait: 0 });
    // after the first request, each one goes to copy B first: its retry took the turn of copy A (extra.log: 9 of 10 are slow)
    s += part('<rect class="sheet" x="630" y="462" width="554" height="168" rx="13"/>', KP({ on: 1, now: [], wait: '@requests' })) + part(text(656, 504, 'The next requests wait too', B), KP({ on: 1, off: 4, now: [], wait: '@next' })) + t.txt(656, 612, 'Each retry takes the turn of copy A', { on: 1, off: 4, wait: '@also' }, { c: 'k' }) + [0, 1, 2, 3, 4, 5, 6, 7].map(function (i) { return part(M.callS(682 + i * 64, 552, i ? 'wait' : 'ok', 1.4), KP({ on: 1, off: 4, now: [], wait: L(1, '@next', 0) + i * 110 })); }).join('');
    s += t.txt(656, 504, 'Outlier: not like the others', { on: 4, off: 5, wait: '@outlier' }, B) + t.txt(656, 546, 'Copy A: 0 failures', { on: 4, off: 5, wait: '@others' }, { s: 'font-weight:650;fill:#2F7D55' }) + t.txt(656, 586, 'Copy B: 3 failures, one after the other', { on: 4, off: 5, wait: '@copy' }, { s: 'font-weight:650;fill:#8E4636' });
    s += t.txt(656, 504, 'Nobody waits', { on: 5, off: 6, wait: '@nobody' }, { s: 'font-weight:650;fill:#2F7D55' }) + [0, 1, 2, 3, 4, 5, 6, 7].map(function (i) { return part(M.callS(682 + i * 64, 566, 'ok', 1.4), KP({ on: 5, off: 6, now: [], wait: L(5, '@requests', 0) + i * 120 })); }).join('');
    s += t.txt(656, 504, 'After 30 s: one more try', { on: 6, wait: '@tries' }, B) + t.txt(656, 546, 'It answers: back into the list', { on: 6, wait: '@again' }, { c: 'k' }) + t.txt(656, 586, 'It fails: out for longer', { on: 6, wait: '@fails' }, { c: 'k' });
    s += M.call('q16', { z: 1.3 });
    var TB = 'M310,248 L560,310', RB = 'M560,310 L310,248', TA = 'M310,248 L630,' + YA, RA = 'M630,' + YA + ' L310,248';
    return { s: s, dy: 0, go: each(6, function (n, mv) { var u, v, w;
      if (n === 1) { u = L(1, '@requests', 0); M.callTo('q16', mv, [{ at: u, to: TB, ms: 500, s: 'go' }, { at: u + 550, s: 'wait' }]); }
      else if (n === 2) { u = L(2, '@silent', 0); M.callTo('q16', mv, [{ at: 0, p: [560, 310], s: 'wait' }, { at: u, s: 'bad' }, { at: u + 250, to: RB, ms: 450 }, { at: u + 760, off: 1 }]); }
      else if (n === 3) { u = L(3, '@three', 0); v = Math.max(u + 900, L(3, '@failures', 0)); M.callTo('q16', mv, [{ at: Math.max(0, u - 600), to: TB, ms: 400, s: 'go' }, { at: u, to: RB, ms: 350, s: 'bad' }, { at: v - 450, to: TB, ms: 350, s: 'go' }, { at: v, to: RB, ms: 350, s: 'bad' }, { at: v + 420, off: 1 }]); }
      else if (n === 5) { u = L(5, '@requests', 0); var K = [], i; for (i = 0; i < 3; i++) K.push({ at: u + i * 1100, to: TA, ms: 480, s: 'go' }, { at: u + 520 + i * 1100, to: RA, ms: 420, s: 'ok' }); K.push({ at: u + 3400, off: 1 }); M.callTo('q16', mv, K); }
      else if (n === 6) { u = L(6, '@tries', 0); v = Math.max(u + 700, L(6, '@fails', 0)); M.callTo('q16', mv, [{ at: u, to: 'M310,248 L510,298', ms: 500, s: 'retry' }, { at: v, s: 'bad' }]); } else M.callOff('q16'); }) };
  };

  // step 17: the flag on the admin page
  S[17] = function () {
    k.dir = 'wheelhouse';
    var s = '', X = 96, W = 1088, y = function (i) { return 172 + i * 34; }, cw = W - 24, F = 'delivery::172.24.0.', now;
    s += t.term(X, 104, W, 268, 'Terminal', { on: 0, now: [] });
    [['1.039513 s', '@two', '@slow'], ['1.031306 s', '@more#2', '@slow+500'], ['0.019942 s', '@then', '@once']].forEach(function (q, i) { s += t.cmd(X + 12, y(i * 2), cw, CURL, { on: 1, off: 3, now: [], wait: q[1] }) + t.cmd(X + 12, y(i * 2 + 1), cw, i === 2 ? OK(q[0]) : RED(q[0]), { on: 1, off: 3, now: i === 2 ? ['1@once'] : ['1@slow'], wait: q[2] }); });
    s += t.typ('c17a', X + 12, y(0), cw, '$ curl -s localhost:9901/clusters \\', { on: 3, now: ['3@clusters'], wait: 0 }, 150, 42) + t.typ('c17b', X + 12, y(1), cw, "  | grep -E 'hostname|health_flags'", { on: 3, now: ['3@names', '3@flags'], wait: 150 + 33 * 42 + 40 }, 150 + 33 * 42 + 80, 42);
    s += t.cmd(X + 12, y(2), cw, F + '2:8000::hostname::' + HOT('delivery-a'), { on: 4, now: ['4@copy'], wait: 0 }) + t.cmd(X + 12, y(3), cw, F + '2:8000::health_flags::' + OK('healthy'), { on: 4, now: ['4@healthy'], wait: '@healthy' }) + t.cmd(X + 12, y(4), cw, F + '3:8000::hostname::' + HOT('delivery-b'), { on: 4, now: ['4@copy#2'], wait: '@copy#2' }) + t.cmd(X + 12, y(5), cw, F + '3:8000::health_flags::' + RED('/failed_outlier_check'), { on: 4, now: ['4@failed'], wait: '@failed' }, 1);
    // below: the counter, then the admin page, then two cards
    s += part(M.hl(96, 400, 520, 104, 14) + '<rect class="sheet" x="96" y="400" width="520" height="104" rx="13"/>' + text(122, 446, 'Copy B: failed answers', B) + text(122, 480, 'One in the first test, two now', { c: 'k', s: 'font-size:21px' }), KP({ on: 1, off: 5, now: [], wait: 0 })) + [0, 1, 2].map(function (i) { return part(k.cross(480 + i * 44, 452), KP({ on: i ? 1 : 0, off: 5, now: [], wait: i ? ['@slow', '@slow+500'][i - 1] : 0 })); }).join('');
    s += t.ar('M622,452 H664', [676, 452], { on: 1, off: 5, now: [], wait: '@each' }, NAVY) + M.closed(714, 452, 1.1, { on: 1, off: 5, now: [], wait: '@each' }, 'Copy B is out: no more waits');
    s += M.proxy(96, 532, 240, 92, { on: 2, now: ['2@envoy'], wait: '@envoy' }) + part('<g class="own"><path d="M338,578 H420" stroke="#9DB0D0" stroke-width="3.400"/></g>', KP({ on: 2, wait: '@admin' })) + k.duoI('settings', 424, 531, 440, 'Admin page of Envoy', 'It shows what Envoy knows', { on: 2, now: ['2@admin'], wait: '@admin' }) + part('<rect class="hl" x="882" y="546" width="162" height="64" rx="16"/><g class="own"><rect x="888" y="552" width="150" height="52" rx="12" fill="' + k.twoTone(M.C.proxy) + '"/><text class="mono" x="963" y="585" text-anchor="middle" style="font-size:24px;font-weight:700;fill:#fff">:9901</text></g>', KP({ on: 2, now: ['2@port'], wait: '@port' }));
    s += k.duo(96, 405, 520, 'Health page: ok', 'It does not read the timetable', { on: 5, now: ['5@health'], wait: 0 }, OKC, { c: 'k' }) + k.duo(664, 405, 520, 'Real requests: 3 failed', 'Envoy looks at these', { on: 5, now: ['5@real'], wait: '@envoy' }, BADC, { c: 'k' });
    return k.typed({ s: s, dy: 0 }, 5);
  };

  // step 18: the test of step 3 with Envoy between
  S[18] = function () {
    k.dir = 'wheelhouse';
    var s = k.view58('w18', { env: { on: 0, now: ['5@proxy'] }, b: { on: 0, now: ['1@copy'] }, nowT: ['4@timetable'], o2: 0 }), y = function (i) { return 494 + i * 34; }, WK = function (i) { return [552, k.WK(200, 104, i)[1]]; };
    s += M.closed(833, 332, .85, { on: 0 });
    s += t.term(96, 424, 640, 212, 'Terminal', { on: 0, now: [] }) + t.cmd(108, y(0), 616, '$ python3 orders.py 20', { on: 1, now: ['1@twenty'], wait: 0 }) + t.cmd(108, y(1), 616, '20 orders, ' + OK('20 sent') + ', 0 with no good answer', { on: 2, now: ['2@sent'], wait: '@twenty' }) + t.cmd(108, y(2), 616, 'time: ' + OK('0.1 seconds'), { on: 2, now: ['2@second'], wait: '@small' }) + t.cmd(108, y(3), 616, 'front page: ' + OK('open'), { on: 3, now: ['3@open'], wait: '@open' });
    s += part(M.hl(760, 424, 424, 96, 12) + '<rect class="sheet" x="760" y="424" width="424" height="96" rx="12"/>' + text(784, 458, 'With the proxy', B), KP({ on: 1, now: ['2@sent'], wait: '@orders' })) + t.txt(1160, 458, '20 sent', { on: 2, wait: '@sent' }, { a: 'end', s: 'font-weight:650;fill:#2F7D55' }) + k.grid(784, 478, 20, 20, 18.900, '#C9D5E8', { on: 1, wait: '@orders' }) + k.grid(784, 478, 20, 20, 18.900, OKC, { on: 2, wait: '@sent' });
    s += part('<rect class="sheet" x="760" y="540" width="424" height="96" rx="12"/>' + text(784, 574, 'Before', { c: 'k' }) + text(1160, 574, '5 sent, front page closed', { a: 'end', c: 'k', s: 'font-size:21px' }), KP({ on: 1, off: 4, now: [], wait: '@start' })) + k.grid(784, 594, 20, 20, 18.900, '#D9DEE8', { on: 1, off: 4, wait: '@start' }) + k.grid(784, 594, 20, 20, 18.900, '#9AA5B8', { on: 1, off: 4, wait: '@start' }, { pick: [0, 1, 2, 3, 4] });
    s += k.duo(760, 541, 424, 'The fault is still there', 'Tom repaired nothing', { on: 4, off: 5, now: ['4@still'], wait: '@still' }, '#C07F6E', { c: 'k' }, { on: 4, off: 5, wait: '@repaired' }) + k.duo(760, 541, 424, 'The fault stays small', 'Tom has time for the cause', { on: 5, now: ['5@small'], wait: '@small' }, OKC, { c: 'k' }, { on: 5, wait: '@time' });
    s += ['a', 'b', 'c', 'd'].map(function (q) { return M.call('q18' + q); }).join('');
    return { s: s, dy: 0, go: each(5, function (n, mv) { [0, 1, 2, 3].forEach(function (j) { var id = 'q18' + 'abcd'[j]; if (n === 1 || n === 2) { var u = n === 1 ? L(1, '@same', 0) : L(2, '@twenty', 0), K = [], W = [], i; for (i = 0; i < (n === 1 ? 1 : 3); i++) { var a = u + j * 90 + i * 1300; W.push([a, 'busy'], [a + 1050, 'ok']); K.push({ at: a, to: 'M' + WK(j) + ' L644,256', ms: 260, s: 'go' }, { at: a + 270, to: 'M806,240 L850,190', ms: 220 }, { at: a + 560, to: 'M850,190 L806,240', ms: 200, s: 'ok' }, { at: a + 770, to: 'M644,256 L' + WK(j), ms: 260 }); } W.push([W[W.length - 1][0] + 500, 'free']); K.push({ at: K[K.length - 1].at + 400, off: 1 }); k.workerTo('w18', j, mv, 'free', W); M.callTo(id, mv, K); } else { k.workerTo('w18', j, false, 'free'); M.callOff(id); } }); }) };
  };
})();
