/* Steps 18 to 24: the Playground, from the card to one request, one question, the limits, when to use it, dos and don'ts, the call again. Steps 18 to 20 draw ideas, never a screen of Dynatrace; nobody ran the query. Step 21: redo/brief/runs/d61/film.log, with the empty lines and "no link on the map" left out. */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, text = k.text, L = k.when, KP = t.KP, B = t.B, C = k.COL, W = k.wm, D = k.tokd, NAVY = k.NAVY, BLUE = '#2F6FD8', GR = '#7FA487', RD = '#C07F6E', BAD = '#B4553F';
  var fld = function (x, y, w, h, fill, st, o) { return part(k.hlr(x, y, w, h, 24) + '<g class="own"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="17" fill="' + fill + '" stroke="' + st + '" stroke-width="2"/></g>', KP(o)); };
  var ln = function (x, y, w, a, o, bad, b) { return part(k.hlr(x, y, w, 50, 15) + '<g class="own"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="50" rx="10" fill="' + (bad ? '#F8E3DC' : '#F3F6FB') + '" stroke="' + (bad ? '#D09A88' : '#C6D1E4') + '" stroke-width="1.500"/></g>' + text(x + 16, y + 33, a, { s: 'font-size:22px;font-weight:600' + (bad ? ';fill:#8E3A26' : '') }) + (b ? text(x + w - 16, y + 33, b, { a: 'end', s: 'font-size:21px' + (bad ? ';fill:#8E3A26' : '') }) : ''), KP(o)); };

  S[18] = function () {
    var s = '', X = 476, w = 708, i;
    s += t.who('Emma', 262, 306, 2.1, { on: 0, now: ['1@emma'] });
    s += fld(X, 112, w, 226, '#FBF6EC', '#D9C49A', { on: 1, now: ['1@playground'], wait: '@playground' }) + part(text(X + 26, 150, 'Playground', { s: 'font-size:26px;font-weight:700' }) + text(X + w - 24, 150, 'Free, with example data', { a: 'end', c: 'k' }), KP({ on: 1, wait: '@playground' }));
    ['Astroshop', 'Shop 2', 'Shop 3', 'Shop 4'].forEach(function (q, i) { var x = X + 24 + i * 168; s += part('<rect class="sheet" x="' + x + '" y="172" width="156" height="142" rx="13"/>' + k.known(i ? 'browser' : 'tl-checkout', x + 78, 222, 62) + text(x + 78, 292, q, { a: 'middle', s: 'font-size:22px;font-weight:600' }), KP({ on: 1, now: ['3@other'], wait: L(1, '@shops', 0) + i * 160 })) + (i % 2 ? '' : t.no(x + 134, 194, { on: 3, wait: L(3, '@faults', 0) + i * 150 })); });
    ['Try it free', 'Explore Playground'].forEach(function (q, i) { var y = 412 + i * 78; s += part(k.hlr(130, y, 264, 54, 33) + '<g class="own"><rect x="130" y="' + y + '" width="264" height="54" rx="27" fill="' + BLUE + '"/><text x="262" y="' + (y + 35) + '" text-anchor="middle" style="font-size:24px;font-weight:650;fill:#fff">' + q + '</text></g>', KP({ on: 2, now: i ? [] : ['2@try'], wait: i ? L(2, '@free', 0) + 300 : '@try' })); });
    s += t.ar('M262,470 v3', [262, 485], { on: 2, now: [], wait: L(2, '@free', 0) + 300 }, NAVY, { a: 90 }) + part(text(262, 584, 'Email and password', { a: 'middle', s: 'font-weight:600' }), KP({ on: 2, wait: '@email' })) + part(text(262, 618, 'Names from the documentation', { a: 'middle', c: 'k', s: 'font-size:20px' }), KP({ on: 2, wait: '@try' }));
    s += t.win(X, 362, w, 278, 'Problems', 'alarm', { on: 4, now: ['4@problems'], wait: '@problems' }) + part(text(X + w - 24, 395, 'Last 2 hours, example', { a: 'end', c: 'k', s: 'font-size:21px' }), KP({ on: 4, wait: '@last' }));
    [['P-2071', 'Response time increase', 'Cause: found'], ['P-2068', 'Failure rate increase', 'Cause: open'], ['P-2063', 'Response time increase', 'Cause: open']].forEach(function (q, i) { var y = 424 + i * 68; s += part(k.hlr(X + 18, y, w - 36, 56, 16) + '<g class="own"><rect x="' + (X + 18) + '" y="' + y + '" width="' + (w - 36) + '" height="56" rx="10" fill="#F3F6FB"/></g>' + text(X + 38, y + 36, q[0], { s: 'font-weight:700;fill:#2457B0' }) + text(X + 150, y + 36, q[1], { s: 'font-size:23px' }) + text(X + w - 38, y + 36, q[2], { a: 'end', s: 'font-size:22px;font-weight:600' + (i ? ';fill:#5B6780' : ';fill:#1F5B3E') }), KP({ on: 4, now: ['5@rows'].concat(i ? [] : ['6@one']), wait: L(4, '@lists', 0) + i * 200 })); });
    s += k.ring(X + 26, 432, 100, 40, 8, { on: 6, wait: '@number' });
    return { s: s, dy: 0 };
  };

  S[19] = function () {
    var s = '', w = 262, X = [96, 372, 648, 924 - 2], H = 396, hd = [['Problem', 'alarm', 1, '@overview'], ['Impact', 'network', 2, '@impact'], ['Root cause', 'find', 3, '@root'], ['Requests', 'trace', 5, '@view']];
    hd.forEach(function (q, i) { s += t.win(X[i], 126, w, H, q[0], q[1], { on: 1, now: [q[2] + q[3]].concat(i === 2 ? ['4@graph'] : i === 3 ? ['6@longest'] : []), wait: L(1, '@reads', 0) + i * 200 }); });
    [['Who is sick?', '2@services'], ['Who began it?', '3@service'], ['What takes long?', '5@view']].forEach(function (q, i) { s += t.txt(X[i + 1] + w / 2, 330, q[0], { on: 1, off: q[1], wait: L(1, '@reads', 0) + (i + 1) * 200 }, { a: 'middle', s: 'font-size:25px;font-weight:600;fill:#5B6780' }); });
    s += part(k.note(1184, 112, 'Example, drawn as an idea', 'end'), KP({ on: 1, wait: '@overview' }));
    s += ln(X[0] + 14, 194, w - 28, 'P-2071', { on: 1, now: [], wait: '@overview' }) + ln(X[0] + 14, 256, w - 28, 'Slow answers', { on: 1, now: [], wait: '@overview' }) + ln(X[0] + 14, 318, w - 28, 'Active', { on: 1, now: [], wait: '@overview' }, 1) + part(text(X[0] + 24, 420, 'She reads from', { c: 'k' }) + text(X[0] + 24, 450, 'left to right', { c: 'k' }), KP({ on: 1, wait: '@order' }));
    ['shop page', 'cart', 'orders'].forEach(function (q, i) { s += ln(X[1] + 14, 194 + i * 62, w - 28, q, { on: 2, now: [], wait: L(2, '@services', 0) - 200 + i * 220 }, 1, 'sick'); });
    s += ln(X[2] + 14, 194, w - 28, 'orders', { on: 3, now: [], wait: '@service' }, 1, 'service') + ln(X[2] + 14, 256, w - 28, 'java', { on: 3, now: [], wait: '@program' }, 0, 'program') + ln(X[2] + 14, 318, w - 28, 'server-7', { on: 3, now: [], wait: '@server' }, 0, 'server');
    [0, 1, 2].forEach(function (i) { var cx = X[2] + 50 + i * 81; s += (i ? t.ar('M' + (cx - 58) + ',440 h22', [cx - 25, 440], { on: 4, now: [], wait: L(4, '@path', 0) + i * 220 }, '#4F6FA5') : '') + part('<circle class="own" cx="' + cx + '" cy="440" r="21" fill="' + (i === 2 ? BAD : '#fff') + '" stroke="' + (i === 2 ? '#7E2F1D' : BAD) + '" stroke-width="3"/>', KP({ on: 4, now: [], wait: L(4, '@path', 0) + i * 220 })); }); s += part(text(X[2] + w / 2, 502, 'The path between them', { a: 'middle', s: 'font-size:21px;font-weight:600' }), KP({ on: 4, wait: '@path' }));
    s += part(text(X[3] + 20, 212, 'View traces', { s: 'font-weight:650;fill:#2457B0' }) + text(X[3] + 20, 246, 'One failed request', { c: 'k', s: 'font-size:22px' }), KP({ on: 5, wait: '@view' }));
    [['shop page', 0, 26, '#8FB0E6'], ['cart', 28, 28, '#8FB0E6'], ['orders', 58, 160, '#4F7CCB']].forEach(function (q, i) { var y = 290 + i * 74, x = X[3] + 22; s += part(text(x + q[1], y - 8, q[0], { s: 'font-size:20px;font-weight:600' }) + '<g class="own"><rect x="' + (x + q[1]) + '" y="' + y + '" width="' + q[2] + '" height="28" rx="6" fill="' + q[3] + '"/></g>', KP({ on: 5, wait: L(5, '@opens', 0) + i * 220 })); });
    s += part('<g class="own"><rect x="' + (X[3] + 80) + '" y="438" width="160" height="28" rx="6" fill="' + BAD + '"/></g>' + text(X[3] + 80, 500, 'Longest here', { s: 'font-size:21px;font-weight:650;fill:#8E3A26' }), KP({ on: 6, now: [], wait: '@longest' }));
    s += k.duo(96, 538, 536, 'The longest bar: orders', 'Look for it in the request', { on: 6, now: ['6@bar'], wait: '@longest' }, RD) + k.duo(648, 538, 536, 'The same service as in the card', 'So the card is probably right', { on: 6, now: ['6@same'], wait: '@same' }, GR, {}, { on: 6, wait: '@probably' });
    return { s: s, dy: 4 };
  };

  S[20] = function () {
    var s = '', X = 96, w = 610, y = function (i) { return 190 + i * 62; }, RX = 730, rw = 454;
    s += t.ide(X, 112, w, 376, 'Notebook', { on: 2, now: ['2@notebook'], wait: '@language' }, 'DQL');
    [[D.k('fetch') + ' dt.davis.problems, ' + D.k('from') + ':' + D.f('now') + '() - ' + D.n('7d'), 3, '@first'], ['| ' + D.k('filter') + ' ' + D.f('not') + '(dt.davis.is_duplicate)', 4, '@second'], ['| ' + D.k('fields') + ' event.start, display_id, event.name,', 5, '@third'], ['    root_cause.smartscape_entity', 5, '@third'], ['| ' + D.k('sort') + ' event.start ' + D.k('desc'), 6, '@last']].forEach(function (q, i) { s += t.src(X + 12, y(i), w - 24, i + 1, q[0], { on: q[1], now: [q[1] + q[2]], wait: q[2] }); });
    [['database', 'Problems of the last seven days', 0, 3, '@last'], ['find', 'Each problem only one time', 1, 4, '@removes'], ['dashboard', 'Four columns', 2.5, 5, '@columns'], ['schedule', 'The newest first', 4, 6, '@newest']].forEach(function (q) { var yy = y(q[2]) - 28; s += part(k.hlr(RX, yy, rw, 56, 17) + '<rect class="sheet" x="' + RX + '" y="' + yy + '" width="' + rw + '" height="56" rx="12"/>' + k.known(q[0], RX + 32, yy + 28, 38) + text(RX + 62, yy + 36, q[1], { s: 'font-weight:600' }), KP({ on: q[3], now: [q[3] + q[4]], wait: q[4] })); });
    s += t.who('Emma', 330, 440, 2.8, { on: 0, off: '2@language', now: [] }) + k.duo(520, 300, 480, 'The list: two hours', 'She wants the full week', { on: 1, off: '2@language', now: ['1@list'], wait: '@list' }, C.BLUE[1], {}, { on: 1, off: '2@language', wait: '@full' });
    s += k.duo(RX, 112, rw, 'DQL', 'The language for Grail', { on: 2, off: 3, now: ['2@dql'], wait: '@dql' }, BLUE) + k.duo(RX, 230, rw, 'A notebook', 'The place for a question', { on: 2, off: 3, now: ['2@notebook'], wait: '@notebook' }, BLUE) + t.txt(RX + 62, 252, 'dt.davis: the older name', { on: 3, off: 4, wait: '@davis' }, { s: 'font-weight:600;fill:#5B6780' });
    var cols = [['event.start', 'Start'], ['display_id', 'Number'], ['event.name', 'Title'], ['smartscape_entity', 'Root cause']];
    s += part(k.hlr(X, 512, 1088, 124, 20) + '<rect class="sheet" x="' + X + '" y="512" width="1088" height="124" rx="13"/><g class="own"><path d="M' + X + ',560 V525 a13,13 0 0 1 13,-13 H1171 a13,13 0 0 1 13,13 V560 Z" fill="#EDF1F8"/></g>', KP({ on: 5, now: [], wait: '@columns' })) + cols.map(function (q, i) { return part(text(X + 28 + i * 272, 545, q[1], B), KP({ on: 5, wait: ['@start', '@number', '@title', '@root'][i] })); }).join('') + part(text(640, 607, 'Here comes your own result', { a: 'middle', c: 'k' }), KP({ on: 5, off: 7, wait: '@columns' }));
    s += part(text(X + 28, 607, 'What broke?', { s: 'font-size:26px;font-weight:700;fill:#2457B0' }), KP({ on: 7, wait: '@what' })) + part(text(1160, 607, 'Which part began it?', { a: 'end', s: 'font-size:26px;font-weight:700;fill:#2457B0' }), KP({ on: 7, wait: '@which' }));
    return { s: s, dy: 0 };
  };

  S[21] = function () {
    k.dir = 'ticketline';
    var s = '', X = 96, w = 836, RX = 952, y = function (i) { return 170 + i * 30; }, li = function (i, q, o) { return t.cmd(X + 12, y(i), w - 24, q, Object.assign({ off: 5, now: [] }, o)); };
    var G = { web: [116, 562, 178, 60], checkout: [342, 562, 206, 60], payments: [596, 562, 216, 60], 'orders-db': [956, 562, 208, 60], mail: [956, 462, 208, 60] };
    // the map, this time from left to right
    s += t.ar('M298,592 H326', [338, 592], { on: 0, off: 5 }, '#4F6FA5', { w: 3.4 }) + t.ar('M552,592 H580', [592, 592], { on: 0, off: 5 }, '#4F6FA5', { w: 3.4 }) + t.ar('M816,592 H940', [952, 592], { on: 0, off: '1@off', now: [] }, '#4F6FA5', { w: 3.4 }) + t.ar('M1060,526 V546', [1060, 558], { on: 0, off: '1@off', now: [] }, '#4F6FA5', { a: 90, w: 3.4 });
    W.ALL.forEach(function (n) { s += W.node('m21', G[n], n, { on: 0, off: 5, now: n === 'orders-db' ? ['1@database'] : [] }, 22); });
    s += t.who('Emma', 180, 280, 1.9, { on: 0, off: '2@this', now: ['1@emma'] }) + k.duo(320, 180, 612, 'The limits', 'The same script, but a map with no database', { on: 1, off: '2@this', now: ['1@limits'], wait: '@limits' }, C.BLUE[1], {}, { on: 1, off: '2@this', wait: '@takes' });
    s += t.term(X, 100, w, 336, 'Terminal: a model, not Dynatrace', { on: 2, off: 5, now: [], wait: '@this' }) + t.typ('c21', X + 12, y(0), w - 24, '$ uv run find_cause.py alarms.csv map-no-database.csv', { on: 2, off: 5, now: [], wait: '@this' }, L(2, '@this', 0) + 200, 44);
    s += li(1, '34 alarms, 5 sick parts', { on: 3, wait: 0 }) + li(2, 'PROBLEM 1, alarms: 1', { on: 3, now: ['3@three'], wait: '@three' }) + li(3, '  probable cause: orders-db', { on: 3, wait: '@three' }) + li(4, 'PROBLEM 2, alarms: 29', { on: 3, now: ['3@three'], wait: '@three+200' }) + li(5, '  probable cause: payments', { on: 3, now: ['3@wrong'], wait: '@three+200' }, 1) + li(6, '  also affected:  checkout, web', { on: 3, wait: '@three+200' }) + li(7, 'PROBLEM 3, alarms: 4', { on: 3, now: ['3@three'], wait: '@three+400' }) + li(8, '  probable cause: mail', { on: 3, now: ['3@wrong'], wait: '@three+400' });
    s += W.frame(102, 546, 724, 92, 'Problem 2', { on: 3, off: 5, wait: '@three' }) + W.frame(942, 454, 236, 76, '', { on: 3, off: 5, wait: '@three+400' }) + W.frame(942, 554, 236, 76, '', { on: 3, off: 5, wait: '@three' });
    [['An ActiveGate', 'with no order', '@activegate']].forEach(function (q) { s += part(k.hlr(RX, 112, 232, 176, 18) + '<rect class="sheet" x="' + RX + '" y="112" width="232" height="176" rx="12"/>' + k.known('activegate', RX + 116, 154, 54) + text(RX + 116, 216, 'Nobody told it', { a: 'middle', s: 'font-weight:650' }) + text(RX + 116, 250, 'about orders-db', { a: 'middle', c: 'k' }), KP({ on: 2, off: 5, now: ['2@activegate'], wait: '@nobody' })); });
    s += part(k.hlr(RX, 306, 232, 116, 18) + '<rect class="sheet" x="' + RX + '" y="306" width="232" height="116" rx="12"/>' + text(RX + 116, 353, 'A good map', { a: 'middle', s: 'font-weight:650' }) + text(RX + 116, 388, 'needs all parts', { a: 'middle', c: 'k' }), KP({ on: 4, off: 5, now: ['4@map'], wait: '@good' }));
    // inside the database: who has the places
    var all = [], i; for (i = 0; i < 97; i++) all.push(i); var gx = 128, gy = 196, Z = 36;
    s += part(k.hlr(X, 112, 780, 336, 21) + '<rect class="sheet" x="' + X + '" y="112" width="780" height="336" rx="14"/>' + k.known('postgres', X + 42, 150, 44) + text(X + 76, 159, 'orders-db: the 100 places', B), KP({ on: 5, now: ['5@place', '5@database'], wait: 0 }));
    s += k.grid(gx, gy, 20, 100, Z, '#C27A66', { on: 5, now: [], wait: 0 }, { pick: all }) + k.grid(gx, gy, 20, 100, Z, '#5F6F8C', { on: 5, now: [], wait: 0 }, { pick: [97, 98, 99] });
    s += part(text(gx, 418, '97 taken. By whom?', { s: 'font-weight:650;fill:#8E3A26' }), KP({ on: 5, off: '6@sales', wait: '@why' })) + part(text(gx, 418, 'sales-report: 97 connections, 0 closed', { s: 'font-weight:700;fill:#8E3A26' }), KP({ on: 6, now: [], wait: '@sales' }));
    s += t.who('Emma', 1040, 330, 2.3, { on: 5, now: ['6@emma'], wait: 0 });
    s += k.duo(X, 480, 532, 'The card gives a place: orders-db', 'It does not give the reason', { on: 5, now: ['5@place'], wait: '@place' }, C.BLUE[1], {}, { on: 5, wait: '@reason' }) + k.duo(652, 480, 532, 'The reason: a sales report', 'Emma finds it herself', { on: 6, now: ['6@finds'], wait: '@finds' }, GR);
    s += t.tag('Read the card as a strong hint, and not as a proof', 640, 612, { on: 7, now: ['7@hint'], wait: '@hint' });
    var SK = { web: 'sick', checkout: 'sick', payments: 'sick', mail: 'sick', 'orders-db': 'sick' };
    return k.typed({ s: s, dy: 0, go: k.ev(7, function (n, mv) { W.states('m21', n === 1 && mv, n === 1 && mv ? SK : SK); }) }, 7);
  };

  S[22] = function () {
    var s = '', X = 146, w = 476, RX = 736, rw = 448, Y = [112, 236, 478], P = [
      ['Can one person draw it?', 'From memory, the full system', 2, '@one', '@memory', 'Free tools are enough', 'And good alarm groups', 2, '@free', '@good', GR, 'prometheus', 'Yes'],
      ['Many teams and services?', 'Nobody knows all the lines', 3, '@many', '@nobody', 'A platform with a map', 'Then it is worth its price', 3, '@map', '@worth', NAVY, 'smartscape', 'Yes'],
      ['May your logs leave?', 'Out of your own network', 6, '@logs', '@leave', 'Ask before you begin', 'It is a cloud service', 6, '@ask', '@before', GR, 'cloud', 'Not sure']];
    P.forEach(function (r, i) { var y = Y[i], g = { on: r[7], now: [r[7] + r[8]], wait: r[8] };
      s += k.num(112, y + 47, i + 1, { on: 1, wait: L(1, '@ask', 0) + i * 200 }) + k.duo(X, y, w, r[0], r[1], { on: 1, now: [r[2] + r[3]], wait: L(1, '@three', 0) + i * 240 }, '#8DA3C4');
      s += t.ar('M' + (X + w + 10) + ',' + (y + 47) + ' H' + (RX - 24), [RX - 12, y + 47], Object.assign({}, g, { now: [] }), i === 1 ? NAVY : k.GREEN) + part(text((X + w + RX) / 2 - 4, y + 32, r[12], { a: 'middle', s: 'font-weight:650;font-size:21px' }), KP(Object.assign({}, g, { now: [] }))) + k.duoI(r[11], RX, y, rw, r[5], r[6], g, {}, { on: r[7], wait: r[9] }); });
    [['node', 'Servers', '@server'], ['database', 'Stored data', '@data'], ['find', 'Questions', '@questions']].forEach(function (q, i) { var x = [RX - 590, RX - 590 + 190, RX - 590 + 414][i]; s += part(k.known(q[0], x + 20, 362, 36) + text(x + 46, 370, q[1], { s: 'font-weight:600' }), KP({ on: 4, wait: q[2] })); });
    s += part(text(RX, 370, 'The price: money for these three', { s: 'font-weight:650;fill:#8E3A26' }), KP({ on: 4, wait: '@money' }));
    s += part(k.known('schedule', X + 20, 418, 36) + text(X + 46, 426, 'A contract for one to three years', { s: 'font-weight:600' }), KP({ on: 5, wait: '@contracts' })) + part(text(RX, 426, 'A strong tie to one company', { s: 'font-weight:650;fill:#8E3A26' }), KP({ on: 5, wait: '@tie' }));
    return { s: s, dy: 10 };
  };

  S[23] = function () {
    return { s: k.dos([
      ['Watch the databases too', 'Or the card names a wrong part', 2, '@watch', '@without'],
      ['Start your programs again', 'The agent sees them from their start', 3, '@start', '@sees'],
      ['Open one request first', 'The cause is only probable', 4, '@open', '@probable']], [
      ['Join alarms only by their time', 'Two things can break in one minute', 5, '@join', '@two'],
      ['Keep all your old alarms on', '34 messages hide the one that counts', 6, '@keep', '@hide'],
      ['Start the free trial too early', 'It ends after 15 days', 7, '@start', '@ends']]) + k.duo(652, 120, 532, 'For each tool of this kind', 'Three things to do, three to avoid', { on: 1, off: 2, wait: '@rules' }, null, {}, { on: 1, off: 2, wait: '@kind' }), dy: 0 };
  };

  S[24] = function () {
    var s = '', d = k.dtool, V = k.web(d, 0, 0), X = 760, cw = 424;
    s += t.who('cu11', 190, 280, 2, { on: 0, off: 5, now: ['2@ingrid', '3@she'] }, {}, 0) + part(text(190, 336, 'Ingrid', { a: 'middle', s: 'font-size:25px;font-weight:650' }), KP({ on: 0, off: 5 })) + part(text(190, 368, '20:00', { a: 'middle', c: 'k' }), KP({ on: 2, off: 5, wait: '@eight' }));
    // the web of the opening, with the green knot
    s += part('<g class="own" transform="translate(' + (X + 28) + ' 108) scale(.92)">' + V.base + V.blue + V.dropsB + V.fixed + '</g>', KP({ on: 0, off: 5, now: [] })) + t.tag('34 true alarms, one cause', X + 212, 616, { on: 4, off: 5, now: ['4@map'], wait: '@map' });
    s += part(k.hlr(330, 126, 380, 208, 20) + '<rect class="sheet" x="330" y="126" width="380" height="208" rx="14"/><g class="own"><path d="M330,180 V140 a14,14 0 0 1 14,-14 H696 a14,14 0 0 1 14,14 V180 Z" fill="#1F3A78"/><text x="352" y="162" style="font-size:25px;font-weight:700;fill:#fff">1 problem</text><text x="690" y="161" text-anchor="end" style="font-size:20px;fill:#DCE6F6">Example</text></g>' + text(352, 224, 'Probable cause', { c: 'k' }) + text(352, 264, 'orders-db', { s: 'font-size:32px;font-weight:700;fill:#8E3A26' }) + text(352, 308, 'Database with the orders', { c: 'k', s: 'font-size:21px' }), KP({ on: 2, off: 5, now: ['2@one', '2@database'], wait: '@shows' }));
    ['Web', 'Checkout', 'Payments', 'Mail', 'Database'].forEach(function (q, i) { var x = 96 + i * 125, hot = i === 4; s += part(k.hlr(x, 410, 114, 100, 17) + '<g class="own"><rect x="' + x + '" y="410" width="114" height="100" rx="12" fill="' + (hot ? '#DCE8FC' : '#EEF1F6') + '" stroke="' + (hot ? BLUE : '#C6D1E4') + '" stroke-width="' + (hot ? 3 : 1.5) + '"/></g>' + k.known('phone', x + 57, 446, 40, hot ? { c: BLUE } : { state: 'off' }) + text(x + 57, 495, q, { a: 'middle', s: 'font-size:21px;font-weight:600' + (hot ? '' : ';fill:#5B6780') }), KP({ on: 3, off: 5, now: hot ? ['3@team'] : [], wait: hot ? '@one' : 0 })); });
    s += k.duo(96, 536, 614, 'The report stops, the shop sells again', 'One call to one team', { on: 3, off: 5, now: ['3@sells'], wait: '@stop' }, GR);
    // the turn of the viewer
    s += part(k.hlr(96, 112, 560, 528, 22) + '<rect class="sheet" x="96" y="112" width="560" height="528" rx="15"/>' + text(128, 160, 'Your last incident', { s: 'font-size:30px;font-weight:700' }) + '<path class="rule" d="M128,182 H624"/>', KP({ on: 5, now: ['5@incident'], wait: 0 }));
    [['The first alarm', '@first'], ['The cause', '@cause'], ['The parts between them', '@parts']].forEach(function (q, i) { var y = 232 + i * 136; s += k.num(144, y, i + 1, { on: 5, wait: q[1] }) + part(text(176, y + 9, q[0], { s: 'font-size:27px;font-weight:650' }) + '<path d="M176,' + (y + 66) + ' H616" stroke="#A9B9D6" stroke-width="2" stroke-dasharray="3 7" stroke-linecap="round"/>', KP({ on: 5, now: ['5' + q[1]], wait: q[1] })); });
    var N = [['First alarm', 712, 130], ['?', 712, 330], ['Cause', 712, 530]], bx = function (i, o, q) { return part('<g class="own"><rect x="780" y="' + (130 + i * 200) + '" width="330" height="96" rx="16" fill="' + (q ? '#FBF1EC' : '#fff') + '" stroke="' + (q ? BAD : '#24345A') + '" stroke-width="2.600"' + (q ? ' stroke-dasharray="10 8"' : '') + '/></g>' + text(945, 188 + i * 200, N[i][0], { a: 'middle', s: 'font-size:' + (q ? 40 : 28) + 'px;font-weight:700' + (q ? ';fill:#8E3A26' : '') }), KP(o)); };
    s += bx(0, { on: 5, now: [], wait: '@first' }) + bx(2, { on: 5, now: [], wait: '@cause' }) + bx(1, { on: 5, now: [], wait: '@parts' }, 1);
    [230, 430].forEach(function (y, i) { s += t.ar('M945,' + y + ' v84', [945, y + 96], { on: 6, now: [], wait: L(6, '@lines', 0) + i * 260 }, BAD, { a: 90, w: 4, dash: '10 8' }); });
    s += part(text(965, 282, 'Which line?', { s: 'font-weight:650;fill:#8E3A26' }) + text(965, 482, 'Which line?', { s: 'font-weight:650;fill:#8E3A26' }), KP({ on: 6, wait: '@missing' })) ;
    return { s: s, dy: 0 };
  };
})();
