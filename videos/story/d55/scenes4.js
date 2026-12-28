/* Steps 12 to 17: Max starts all parts, the first ticket, tokens, text and keyword, the evening of Carl again, and the two logs. The terminals are real (redo/brief/runs/d55/film.log). */
(function () {
  var k = KIT, S = k.S, LG = k.logs, t = k.work, part = k.part, text = k.text, L = k.when, KP = t.KP, B = t.B, C = k.COL, D = k.tokd, each = k.each, E = 'cubic-bezier(.45,0,.2,1)', NAVY = k.NAVY, INK = '#1F2A44', MUT = '#52627F', OK = '#1F5B3E', RED = '#A03E28';
  var sheet = function (x, y, w, h, o, more) { return part(LG.hl(x, y, w, h, 16) + '<rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="12"/>' + (more || ''), KP(o)); };
  // a word as a tile, 50 high. (x, y) = its left end and its middle. kind: '' blue, 'bad', 'good', 'ask' (white, a question)
  var TK = { '': ['#DCE8FC', '#4F7FC4', INK], bad: ['#FBEEEA', '#C4573F', RED], good: ['#E3F2E9', '#3F8F5F', OK], ask: ['#fff', '#46536E', INK] }, tw = function (s) { return s.length * 13.2 + 32; };
  var tile = function (x, y, s, kind, o) { var c = TK[kind || ''], w = tw(s); return part(LG.hl(x, y - 25, w, 50, 13) + '<g class="own"><rect x="' + x + '" y="' + (y - 25) + '" width="' + w + '" height="50" rx="10" fill="' + c[0] + '" stroke="' + c[1] + '" stroke-width="2"/></g>' + LG.mo(x + 16, y + 8, s, 22, c[2]), KP(o)); };

  S[12] = function () {
    k.dir = 'train-tickets';
    var s = '', W = 652, H = 446, y = function (i) { return 194 + i * 45; }, ty = function (i) { return 182 + i * 34; }, SR = [[7, D.k('services') + ':'], [8, '  ' + D.k('app') + ':'], [16, '    ' + D.k('logging') + ':'], [17, '      ' + D.k('driver') + ': fluentd'], [19, '        ' + D.k('fluentd-address') + ': 127.0.0.1:24224'], [26, '  ' + D.k('fluent-bit') + ':'], [34, '  ' + D.k('elasticsearch') + ':'], [51, '  ' + D.k('kibana') + ':']];
    s += t.ide(96, 112, W, H, 'compose.yaml', { on: 0, off: '3@starts', now: ['1@file'] }, 'in short');
    SR.forEach(function (q, i) { s += t.src(108, y(i), W - 24, q[0], q[1], { on: 0, off: '3@starts', now: i > 1 && i < 5 ? ['2@three'] : i === 1 ? ['1@shop'] : [] }); });
    // the four parts and their states
    var P = [['tickets', 'app: the shop'], ['fluent-bit', 'fluent-bit'], ['elasticsearch', 'elasticsearch'], ['kibana', 'kibana']], px = 790, py = function (i) { return 112 + i * 117; };
    var ST = [[[1, '@names', '2@send', 'In a container', MUT], [2, '@send', '3@starts', 'Sends its lines to Fluent Bit', MUT], [3, '@starts', '4@healthy', 'Waits', MUT], [4, '@healthy+360', 5, 'Started', OK], [5, 0, 99, 'Up', OK]], [[1, '@four', '2@send', 'The collector', MUT], [2, '@send', '3@starts', 'Gets each line', MUT], [3, '@starts', '4@healthy', 'Waits', MUT], [4, '@healthy+240', 5, 'Started', OK], [5, 0, 99, 'Up', OK]], [[1, '@four', '3@starts', 'The store', MUT], [3, '@starts', '4@healthy', 'Starts, this needs time', '#8A6114'], [4, '@healthy', 5, 'Healthy', OK], [5, 0, 99, 'Up and healthy', OK]], [[1, '@four', '3@starts', 'A page to look at the logs', MUT], [3, '@starts', '4@healthy', 'Waits', MUT], [4, '@healthy+120', 5, 'Started', OK], [5, 0, 99, 'Up', OK]]];
    P.forEach(function (q, i) { var at = L(1, i ? '@four' : '@names', 0) + i * 200; s += sheet(px, py(i), 394, 95, { on: 1, now: i === 2 ? ['4@elasticsearch'] : i ? ['5@four'] : ['1@shop', '5@four'], wait: at }, k.known(q[0], px + 48, py(i) + 47, 58) + text(px + 92, py(i) + 40, q[1], B));
      ST[i].forEach(function (r) { s += part(LG.tx(px + 92, py(i) + 74, r[3], 22, r[4], 600), KP({ on: r[0], off: r[2] === 99 ? undefined : r[2], now: [], wait: r[0] === 1 ? L(1, r[1], 0) + i * 200 : r[1] || '@all' })); }); });
    s += t.ar('M' + (px + 340) + ',210 V214', [px + 340, 227], { on: 2, off: 3, now: ['2@send'], wait: '@send' }, NAVY, { a: 90, w: 4, k: 1.3 });
    s += t.term(96, 112, W, H, 'Terminal', { on: 3, now: [], wait: '@starts' }) + t.typ('c12', 108, ty(0), W - 24, '$ docker compose up -d --build', { on: 3, now: ['3@docker'], wait: '@starts' }, L(3, '@docker', 0) - 100, 44);
    [['elasticsearch', 'Healthy', 0], ['kibana', 'Started', 120], ['fluent-bit', 'Started', 240], ['app', 'Started', 360]].forEach(function (q, i) { s += t.cmd(108, ty(1 + i), W - 24, ' Container train-tickets-' + q[0] + '-1 ' + q[1], { on: 4, now: i ? [] : ['4@healthy'], wait: L(4, '@healthy', 0) + q[2] }); });
    s += t.cmd(108, ty(5), W - 24, '$ docker compose ps', { on: 5, now: ['5@docker'], wait: 0 }) + ['SERVICE         STATUS', 'app             Up 1 second', 'elasticsearch   Up 39 seconds (healthy)', 'fluent-bit      Up 2 seconds', 'kibana          Up 2 seconds'].map(function (q, i) { return t.cmd(108, ty(6 + i), W - 24, q, { on: 5, now: i ? ['5@all'] : [], wait: L(5, '@shows', 0) + i * 90 }); }).join('');
    s += t.tag('The others wait until then', px + 197, 604, { on: 4, off: 5, now: ['4@wait'], wait: '@wait' }) + k.pill(px + 197, 604, 'Four parts are up', 'ok', { on: 5, now: ['5@up'], wait: '@up' });
    return k.typed({ s: s, dy: 6 }, 5);
  };

  S[13] = function () {
    k.dir = 'train-tickets';
    var s = '', y = function (i) { return 316 + i * 31; }, W = 1064;
    s += LG.app(96, 98, 270, 96, '1.4', { on: 0, now: ['2@shop', '4@shop'] }) + k.duoI('fluent-bit', 432, 99, 296, 'Fluent Bit', 'Sends it on', { on: 0, now: ['2@fluent'] }, {}, { on: 0 }) + k.duoI('elasticsearch', 794, 99, 390, 'Elasticsearch', '', { on: 0, now: ['2@elasticsearch', '3@store'] }) + t.txt(888, 172, 'Keeps each line', { on: 0, off: '2@elasticsearch' }, { c: 'k' }) + t.txt(888, 172, 'The line is here', { on: 2, off: '3@store', wait: L(2, '@elasticsearch', 0) + 300 }, { c: 'k' }) + t.txt(888, 172, 'Found after some seconds', { on: 3, wait: '@gets' }, { c: 'k' });
    s += t.ar('M372,146 H412', [424, 146], { on: 0, now: [] }, NAVY) + t.ar('M734,146 H774', [786, 146], { on: 0, now: [] }, NAVY);
    s += t.term(96, 246, 1088, 400, 'Terminal', { on: 0, now: [] }) + t.cmd(108, y(0), W, '$ curl -d amount=48 localhost:8000/orders/4710', { on: 1, now: ['1@buys'], wait: 0 }) + t.cmd(108, y(1), W, 'order 4710: accepted', { on: 1, now: ['1@order'], wait: '@order' });
    s += t.cmd(108, y(2), W, "$ curl 'localhost:9200/tickets-logs-*/_search?q=order:4710' \\", { on: 3, now: ['3@asks'], wait: 0 }) + t.cmd(108, y(3), W, "    | jq '.hits.hits[0]._source'", { on: 3, now: ['3@asks'], wait: 0 });
    [['{', []], ['  "@timestamp": "2026-12-28T07:36:00.107Z",', ['5@time']], ['  "event": "order received",', ['4@event']], ['  "order": "4710",', ['4@order']], ['  "version": "1.4",', ['4@version']], ['  "container_id": "65d0aeda8358..." ...', ['5@number']], ['}', []]].forEach(function (q, i) { s += t.cmd(108, y(4 + i), W, q[0], { on: 3, now: q[1], wait: L(3, '@gets', 0) + i * 60 }); });
    s += t.tag('When the line came', 960, y(5), { on: 5, now: ['5@time'], wait: '@time' }) + t.tag('Which container wrote it', 960, y(9), { on: 5, now: ['5@container'], wait: '@number' }) + LG.line('l13', 'order received');
    return { s: s, dy: 0, go: each(5, function (n, mv) { if (n === 2 && mv) { var a = L(2, '@goes', 0), b = L(2, '@fluent', 0), c = L(2, '@there', 0), d = L(2, '@elasticsearch', 0), P = function (x) { return [x, 220]; }; k.fly('l13', mv, [[0, P(231), 0], [a - 200, P(231), 0], [a, P(231), 1, E], [Math.max(b, a + 500), P(580), 1], [Math.max(c, b + 600), P(580), 1, E], [Math.max(d, c + 600) + 100, P(989), 1], [d + 700, P(989), 1], [d + 900, P(989), 0]]); } else k.see('l13', 0); }) };
  };

  // step 14: the word that is not a token
  S[14] = function () {
    k.dir = 'train-tickets';
    var s = '', W = 1064, y = function (i) { return 174 + i * 32; }, TY = 524, TOK = ['payment', 'for', 'order', '4710', 'is', 'done'], X = [], x = 218, MSG = 'Payment for order 4710 is done';
    TOK.forEach(function (q) { X.push(x); x += tw(q) + 18; });
    s += t.term(96, 104, 1088, 292, 'Terminal', { on: 0, now: [] });
    var q2 = function (w, n, b, off, w0, w1, bad) { return t.cmd(108, y(0), W, "$ curl 'localhost:9200/tickets-logs-*/_count?q=message:" + w + "' \\", { on: b, off: off, now: [b + w0], wait: w0 }) + t.cmd(108, y(1), W, '    | jq .count', { on: b, off: off, now: [b + w0], wait: w0 }) + t.cmd(108, y(2), W, n, { on: b, off: off, now: [b + w1], wait: w1 }, bad); };
    s += q2('payments', '0', 1, 3, '@searches', '@answer', 1);
    ["$ curl -H 'Content-Type: application/json' \\", '    localhost:9200/_analyze \\', '    -d \'{"text": "' + MSG + '"}\' \\', "    | jq -r '.tokens[].token'"].forEach(function (q, i) { s += t.cmd(108, y(i), W, q, { on: 3, off: 6, now: ['3@asks'], wait: 0 }); });
    ['payment', 'for', '...'].forEach(function (q, i) { s += t.cmd(108, y(4 + i), W, q, { on: 3, off: 6, now: ['3@makes'], wait: L(3, '@makes', 0) + i * 120 }); });
    s += q2('payment', '1', 6, undefined, '@searches', '@there');
    // the line, and its words
    s += sheet(96, 412, 1088, 62, { on: 1, now: ['2@line', '3@text'], wait: 0 }, LG.tx(120, 451, 'The line', 22, MUT, 600) + LG.mo(250, 452, MSG, 24));
    s += part('<g class="own"><circle cx="830" cy="443" r="19" fill="' + k.twoTone('#C98A2B') + '"/><text x="830" y="452" text-anchor="middle" style="font-size:26px;font-weight:700;fill:#fff">?</text></g>', KP({ on: 2, off: 3, now: [], wait: '@why' }));
    s += part(LG.hl(96, 486, 1088, 76, 16) + '<g class="own"><rect x="96" y="486" width="1088" height="76" rx="13" fill="#F1F7F9" stroke="#1B6F86" stroke-width="2.200"/></g>', KP({ on: 4, now: ['4@list'], wait: '@list' })) + part(LG.tx(120, 532, 'Tokens', 23, INK, 650), KP({ on: 4, now: [], wait: '@token' })) + part(LG.tx(1160, 532, 'The list of words', 22, MUT, 600, 'end'), KP({ on: 4, now: [], wait: '@list' }));
    TOK.forEach(function (q, i) { s += tile(X[i], TY, q, '', { on: 3, off: i ? undefined : '6@payment', now: i ? ['4@token'] : ['4@token', '5@payment'], wait: L(3, '@makes', 0) + i * 190 }); });
    s += tile(X[0], TY, 'payment', 'good', { on: 6, now: ['6@there'], wait: '@payment' });
    s += tile(X[0], 608, 'payments', 'bad', { on: 5, off: 6, now: ['5@no'], wait: '@no' }) + part(k.xmark(X[0] + tw('payments') + 20, 608) + LG.tx(X[0] + tw('payments') + 42, 616, 'No such token', 23, RED, 650), KP({ on: 5, off: 6, now: [], wait: '@full' }));
    s += tile(X[0], 608, 'payment', 'ask', { on: 6, now: [], wait: '@searches' }) + part(k.tick(X[0] + tw('payment') + 20, 608) + LG.tx(X[0] + tw('payment') + 42, 616, 'One line', 23, OK, 650), KP({ on: 6, now: [], wait: '@there' }));
    s += part(k.label(900, 608, 'Zero? Maybe it is the wrong word'), KP({ on: 7, now: ['7@wrong'], wait: '@maybe' }));
    return { s: s, dy: 0 };
  };

  // step 15: one value in two forms
  S[15] = function () {
    k.dir = 'train-tickets';
    var s = '', W = 1064, TY = 462, y = function (i) { return TY + 68 + i * 36; }, RX = 420, RW = 764, A = 104, Z = 284, QX = 880;
    s += sheet(96, 220, 236, 104, { on: 2, now: ['2@text'], wait: 0 }, LG.tx(116, 260, 'One value', 23, INK, 650) + LG.mo(116, 298, 'payment taken', 22));
    s += part(LG.tx(300, 196, 'The parts of a value', 26, MUT, 600, 'middle'), KP({ on: 1, off: 2, now: [], wait: '@parts' })) + tile(208, 252, 'payment', '', { on: 1, off: 2, now: [], wait: '@parts' }) + tile(346, 252, 'taken', '', { on: 1, off: 2, now: [], wait: '@parts+160' }) + part(LG.tx(860, 196, 'The full value', 26, INK, 650, 'middle'), KP({ on: 1, off: 2, now: [], wait: '@full' })) + tile(758, 252, 'payment taken', 'good', { on: 1, off: 2, now: ['1@full'], wait: '@full' }) + part(k.tick(984, 252), KP({ on: 1, off: 2, now: [], wait: '@full' }));
    var row = function (yy, name, type, use, o, o2) { return part(LG.hl(RX, yy, RW, 160, 18) + '<g class="own"><rect x="' + RX + '" y="' + yy + '" width="' + RW + '" height="160" rx="14" fill="#F1F7F9" stroke="#1B6F86" stroke-width="2.200"/></g>' + LG.mo(RX + 20, yy + 36, name, 22) + LG.tx(RX + 34 + name.length * 13.2, yy + 36, type, 23, '#1B6F86', 700), KP(o)) + part(LG.tx(RX + 20, yy + 142, use, 22, MUT), KP(o2)); };
    s += t.ar('M340,262 C378,262 366,184 400,184', [412, 184], { on: 2, now: [], wait: '@two' }, NAVY) + t.ar('M340,288 C378,288 366,364 400,364', [412, 364], { on: 2, now: [], wait: '@two' }, NAVY) + LG.hole(RX, A, RW, 160, ['Form 1'], { on: 2, off: 3, now: [], wait: '@two' }, { c: 'grey' }) + LG.hole(RX, Z, RW, 160, ['Form 2'], { on: 2, off: 4, now: [], wait: '@two' }, { c: 'grey' });
    s += row(A, 'event', 'text', 'Good for sentences', { on: 3, now: ['3@text'], wait: 0 }, { on: 3, now: [], wait: '@sentences' }) + tile(RX + 20, A + 82, 'payment', '', { on: 3, now: ['3@tokens'], wait: '@cut' }) + tile(RX + 162, A + 82, 'taken', '', { on: 3, now: ['3@tokens'], wait: '@cut+200' });
    s += row(Z, 'event.keyword', 'keyword', 'Good for names and numbers', { on: 4, now: ['4@keyword'], wait: 0 }, { on: 4, now: [], wait: '@names' }) + tile(RX + 20, Z + 82, 'payment taken', '', { on: 4, now: ['4@one'], wait: '@stays' });
    // the questions, and how many lines they find
    var res = function (yy, n, o) { var g = n > 0; return part('<g class="own"><rect x="' + (RX + RW - 72) + '" y="' + (yy + 50) + '" width="54" height="62" rx="14" fill="' + k.twoTone(g ? '#3F8F5F' : '#B4553F') + '"/><text x="' + (RX + RW - 45) + '" y="' + (yy + 92) + '" text-anchor="middle" style="font-size:34px;font-weight:700;fill:#fff">' + n + '</text></g>', KP(Object.assign({ now: [] }, o))); }, q = function (yy, w, o, c) { return part(LG.tx(QX, yy + 36, 'Max searches', 21, MUT), KP(o)) + tile(QX - (c || 0), yy + 82, w, 'ask', o); };
    s += q(A, 'payment', { on: 5, now: ['5@text'], wait: '@searches' }) + res(A, 1, { on: 5, wait: '@one' }) + q(Z, 'payment', { on: 5, off: '6@needs', now: ['5@keyword'], wait: '@searches' }) + res(Z, 0, { on: 5, off: '6@needs', wait: '@zero' }) + q(Z, 'payment taken', { on: 6, off: '7@number', now: ['6@payment'], wait: '@full' }, 0) + res(Z, 1, { on: 6, off: '7@number', wait: '@taken' });
    s += tile(QX + 20, Z + 82, '4711', '', { on: 7, now: ['7@number', '7@count', '7@never'], wait: '@number' }) + part(LG.tx(QX + 20, Z + 36, 'Order number', 22, INK, 650) + k.tick(QX + 136, Z + 82), KP({ on: 7, now: [], wait: '@number' }));
    s += t.term(96, TY, 1088, 184, 'Terminal', { on: 5, off: 6, now: [], wait: 0 });
    var c = function (f, n, o, o2, bad) { return t.cmd(108, y(0), W, "$ curl 'localhost:9200/tickets-logs-*/_count?q=" + f + ":payment' \\", o) + t.cmd(108, y(1), W, '    | jq .count', o) + t.cmd(108, y(2), W, n, o2, bad); };
    s += c('event', '1', { on: 5, off: '5@keyword', now: ['5@searches'], wait: 0 }, { on: 5, off: '5@keyword', now: ['5@one'], wait: '@one' }) + c('event.keyword', '0', { on: 5, off: 6, now: ['5@keyword'], wait: '@keyword' }, { on: 5, off: 6, now: ['5@zero'], wait: '@zero' }, 1);
    return { s: '<g id="g15">' + s + '</g>', dy: 0, go: each(7, function (n, mv) { if (n === 6 && mv) k.fly('g15', mv, [[0, [0, 0], 1, E], [520, [0, 84], 1]]); else if (n > 5) k.fly('g15', false, [[0, [0, 84], 1]]); else k.lift('g15', mv, n, 5, [0, 84]); }) };
  };

  // step 16: three open orders, and a new version in the middle of the work
  S[16] = function () {
    k.dir = 'train-tickets';
    var s = '', W = 1064, y = function (i) { return 456 + i * 32; }, O = [['4711', '€48.00', '48'], ['4712', '€31.50', '31.50'], ['4713', '€96.00', '96']], ry = function (i) { return 214 + i * 54; }, CX = [250, 366, 482], CW = 106;
    var frame = function (o, v) { return part('<g class="own"><rect x="96" y="104" width="506" height="270" rx="16" fill="#F1F7FC" stroke="' + LG.VER[v] + '" stroke-width="2.600"/></g>', KP(Object.assign({}, o, { now: [] }))) + LG.app(108, 114, 482, 56, v, o, { fs: 22, name: 'Train Tickets ' + v }); };
    var heads = function (o) { return ['Pay', 'Ticket', 'Save'].map(function (q, i) { return part(LG.tx(CX[i] + CW / 2, 198, q, 21, INK, 650, 'middle'), KP(o(i))); }).join(''); };
    var name = function (i, o) { return part(LG.tx(116, ry(i) + 29, O[i][0], 23, INK, 650) + (i ? '' : LG.tx(174, ry(0) + 29, 'Carl', 21, '#2457B0', 650)), KP(o)); };
    var cell = function (i, j, s, kind, o) { var c = { ok: ['#E3F2E9', '#3F8F5F', OK], wait: ['#FBF1DD', '#C98A2B', '#7A5412'], no: ['#F6F8FC', '#A9B9D6', MUT], bad: ['#FBEEEA', '#C4573F', RED] }[kind]; return part('<g class="own"><rect x="' + CX[j] + '" y="' + ry(i) + '" width="' + CW + '" height="42" rx="9" fill="' + c[0] + '" stroke="' + c[1] + '" stroke-width="1.800"' + (kind === 'no' ? ' stroke-dasharray="6 6"' : '') + '/></g>' + LG.tx(CX[j] + CW / 2, ry(i) + 28, s, 21, c[2], 650, 'middle'), KP(Object.assign({ now: [] }, o))); };
    s += LG.hole(96, 104, 506, 270, ['Version 1.4 is deleted', 'It saved nothing'], { on: 4, off: '5@starts', now: ['4@nothing'], wait: L(4, '@deletes', 0) + 560 });
    s += '<g id="c16">' + frame({ on: 0, now: ['2@shop'] }, '1.4') + heads(function (i) { return { on: 2, now: [], wait: ['@takes', '@makes', '@saves'][i] }; });
    O.forEach(function (q, i) { var d = i * 220; s += name(i, { on: 1, now: i ? [] : ['1@carl'], wait: L(1, '@three', 0) + i * 420 }) + cell(i, 0, 'taken', 'ok', { on: 2, wait: L(2, '@payment', 0) + d }) + cell(i, 1, 'works', 'wait', { on: 2, off: '3@twenty', wait: L(2, '@ticket', 0) + d }) + cell(i, 1, '20 s', 'wait', { on: 3, now: ['3@twenty'], wait: '@twenty' }) + cell(i, 2, 'not yet', 'no', { on: 2, wait: L(2, '@order#2', 0) + d }); });
    s += '</g>';
    s += frame({ on: 5, now: ['5@container'], wait: '@starts' }, '1.5') + heads(function () { return { on: 5, now: [], wait: '@starts' }; });
    O.forEach(function (q, i) { s += name(i, { on: 5, now: [], wait: L(5, '@three', 0) + i * 200 }) + cell(i, 0, 'taken', 'bad', { on: 6, now: ['6@payment'], wait: L(6, '@payment', 0) + i * 300 }); });
    // the volume with the orders, and the payment service with what it took
    var bx = function (x, w, sign, nm, now, o) { return part(LG.hl(x, 104, w, 270, 20) + '<rect class="sheet" x="' + x + '" y="104" width="' + w + '" height="270" rx="14"/>' + k.known(sign, x + 32, 138, 40) + LG.tx(x + 62, 146, nm, 23, INK, 650), KP(Object.assign({ on: 0, now: now }, o))); };
    s += bx(618, 262, 'volume', 'Orders', ['5@finds']) + bx(896, 288, 'cost', 'Payments', ['2@payment'], { on: 2, wait: '@takes' });
    O.forEach(function (q, i) { s += part(LG.tx(638, ry(i) + 29, q[0], 23, INK, 650), KP({ on: 1, now: [], wait: L(1, '@three', 0) + i * 420 })) + part('<rect class="hl" x="744" y="' + (ry(i) - 4) + '" width="120" height="50" rx="12"/><g class="own"><rect x="750" y="' + ry(i) + '" width="108" height="42" rx="9" fill="#FBF1DD" stroke="#C98A2B" stroke-width="1.800"/></g>' + LG.tx(804, ry(i) + 28, 'open', 21, '#7A5412', 650, 'middle'), KP({ on: 1, now: ['4@nothing', '5@open'], wait: L(1, '@three', 0) + i * 420 }));
      var pay = function (x, kind, o) { var c = kind ? ['#FBEEEA', '#C4573F', RED] : ['#E3F2E9', '#3F8F5F', OK]; return part(LG.hl(x, ry(i), 122, 42, 12) + '<g class="own"><rect x="' + x + '" y="' + ry(i) + '" width="122" height="42" rx="21" fill="' + c[0] + '" stroke="' + c[1] + '" stroke-width="1.800"/></g>' + LG.tx(x + 61, ry(i) + 28.5, q[1], 21, c[2], 650, 'middle'), KP(o)); };
      s += pay(912, 0, { on: 2, now: ['4@payments'], wait: L(2, '@payment', 0) + 200 + i * 220 }) + pay(1046, 1, { on: 6, now: ['6@again'], wait: L(6, '@payment', 0) + 300 + i * 300 }); });
    s += t.term(96, 388, 1088, 258, 'Terminal', { on: 0, now: [] });
    O.forEach(function (q, i) { var at = L(1, '@three', 0) + i * 420; s += t.cmd(108, y(2 * i), W, '$ curl -d amount=' + q[2] + ' localhost:8000/orders/' + q[0], { on: 1, off: 3, now: ['1@three'], wait: at - 160 }) + t.cmd(108, y(2 * i + 1), W, 'order ' + q[0] + ': accepted', { on: 1, off: 3, now: [], wait: at }); });
    s += t.typ('c16t', 108, y(0), W, '$ VERSION=1.5 docker compose up -d --build app', { on: 3, now: ['3@starts'], wait: 0 }, L(3, '@this#2', 0), 42) + t.cmd(108, y(1), W, ' Container train-tickets-app-1 Recreated', { on: 4, now: ['4@deletes'], wait: '@deletes' }) + t.cmd(108, y(2), W, ' Container train-tickets-app-1 Started', { on: 5, now: ['5@starts'], wait: '@starts' });
    return k.typed({ s: s, dy: 0, go: each(6, function (n, mv) { if (n < 4) LG.here('c16'); else if (n === 4 && mv) LG.gone('c16', mv, L(4, '@deletes', 0)); else LG.gone('c16'); }) }, 6);
  };

  // step 17: Docker has one half, the store has both
  S[17] = function () {
    k.dir = 'train-tickets';
    var s = '', W = 580, y = function (i) { return 178 + i * 42; }, a = function (e) { return 'app-1  | {... "event": "' + e + '" ...}'; }, SX = 708, SW = 476, ly = function (i) { return 164 + i * 64 + (i > 1 ? 14 : 0); }, EV = [['order received', '1.4'], ['payment taken', '1.4'], ['order open', '1.5'], ['payment taken', '1.5'], ['order saved', '1.5']];
    s += '<g id="g17">';
    s += t.term(96, 104, W, 296, 'Terminal', { on: 0, now: [] }) + t.cmd(108, y(0), W - 24, '$ docker compose logs app', { on: 1, now: ['1@docker'], wait: 0 });
    ['app started', 'order open', 'payment taken', 'order saved'].forEach(function (q, i) { s += t.cmd(108, y(1 + i), W - 24, a(q), { on: 1, now: i === 2 ? ['3@one'] : i ? [] : ['1@begins'], wait: L(1, '@begins', 0) + i * 160 }); });
    s += k.duo(96, 420, W, 'Version 1.5, order 4711', 'Only the lines of this order are shown', { on: 1, now: [], wait: '@version' }, LG.VER['1.5']) + LG.hole(96, 532, W, 96, ['Version 1.4: no line'], { on: 2, now: ['2@gone'], wait: '@gone' }) + part(k.xmark(96 + W - 4, 536), KP({ on: 2, now: [], wait: '@gone' })) + '</g>';
    s += LG.store(SX, 104, SW, 412, { on: 4, now: ['4@elasticsearch'], wait: 0 }, { note: 'Order 4711' });
    EV.forEach(function (q, i) { s += sheet(SX + 16, ly(i), SW - 32, 54, { on: 4, now: i < 2 ? ['5@old'] : [], wait: L(4, '@lines', 0) + i * 200 }, LG.ver(SX + 58, ly(i) + 27, q[1]) + LG.mo(SX + 100, ly(i) + 34, q[0], 22)); });
    s += k.pill(SX + SW / 2, 556, 'The lines of both containers', 'ok', { on: 4, off: 5, now: ['4@both'], wait: '@both' }) + part(k.label(SX + SW / 2, 556, 'What did the old one do?'), KP({ on: 5, now: ['5@ask'], wait: '@ask' }));
    return { s: s, dy: 6, go: each(5, function (n, mv) { k.lift('g17', mv, n, 4, [254, 0]); }) };
  };
})();
