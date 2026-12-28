/* Steps 8 to 12, the parts of Dynatrace one by one, each drawn for the shop of Emma: OneAgent, the new start, ActiveGate, Grail, Smartscape. All facts are from the documentation; the shop is an example. Step 9: the two numbers are from redo/brief/runs/d61/film.log. */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, text = k.text, L = k.when, KP = t.KP, B = t.B, C = k.COL, W = k.wm, D = k.tokd, BLUE = '#2F6FD8', GR = '#7FA487', RD = '#C07F6E';
  var rack = function (x, y, w, h, name, o) { return part(k.hlr(x, y, w, h, 22) + '<g transform="translate(' + x + ' ' + y + ')">' + k.rack(w, h, '', name) + '</g>', KP(o)); };
  var hole = function (x, y, w, h, s, o, f) { return part('<g class="own"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="12" fill="#fff" fill-opacity=".75" stroke="#A9B9D6" stroke-width="1.800" stroke-dasharray="8 7"/></g>' + (s ? text(x + w / 2, y + h / 2 + 8, s, f || { a: 'middle', c: 'k' }) : ''), KP(Object.assign({ now: [] }, o))); };
  var row = function (x, y, w, h, tile, s, o) { return part(k.hlr(x, y, w, h, 16) + '<rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="11"/>' + k.known(tile, x + 32, y + h / 2, 38) + text(x + 62, y + h / 2 + 8, s, { s: 'font-size:24px;font-weight:600' }), KP(o)); };

  S[8] = function () {
    var s = '', RX = 96, RY = 250, w = 470, X = 836, cw = 348, SG = [['metric', 'Numbers', '@numbers', '#C06A3C'], ['log', 'Log lines', '@log', '#6E7686'], ['trace', 'Requests', '@way', '#8460A8']], y = function (i) { return 306 + i * 74; };
    s += t.who('Emma', 146, 186, 1, { on: 0, now: ['1@emma'] }, {}, 0) + k.duo(236, 112, 330, 'The documentation', 'Emma reads, and draws', { on: 0, now: ['1@documentation'] }, C.BLUE[1]);
    s += rack(RX, RY, w, 390, 'Server', { on: 1, now: ['3@server'], wait: '@shop' }) + part(k.note(X + cw, 624, 'Example shop', 'end'), KP({ on: 1, off: 6, wait: '@shop' }));
    [['checkout', 'java'], ['payments', 'java'], ['mail', 'python']].forEach(function (q, i) { var yy = 306 + i * 74; s += k.prog(RX + 20, yy, w - 40, q[0], { on: 1, now: ['4@programs'], wait: '@shop' }) + part(k.known(q[1], RX + w - 96, yy + 31, 36), KP({ on: 4, wait: L(4, '@kind', 0) + i * 200 })) + t.ok(RX + w - 48, yy + 31, { on: 4, wait: L(4, '@finds', 0) + i * 260 }); });
    s += hole(RX + 20, 548, w - 40, 60, '', { on: 1, off: '3@one', wait: '@shop' }) + k.agentBlock(RX + 20, 548, w - 40, { on: 3, now: ['3@oneagent', '4@finds', '7@oneagent'], wait: '@one' }, 60);
    s += k.dyna(X, 232, cw, 306, { on: 2, now: ['2@dynatrace'], wait: 0 }, 0, 'Paid') ;
    SG.forEach(function (q, i) { var yy = 304 + i * 74, m = yy + 30, u = L(5, q[2], 0); s += k.pipe('M' + (RX + w + 6) + ',' + m + ' H' + (X + 22), q[3], { on: 5, now: [], wait: u }) + hole(X + 20, yy, cw - 40, 60, i ? '' : 'It needs signals', { on: 2, off: '5' + q[2], wait: '@needs' }) + row(X + 20, yy, cw - 40, 60, q[0], q[1], { on: 5, now: ['5' + q[2]], wait: u + 200 }) + k.dot('s8' + i, 0, q[0]); });
    s += part(text(701, 292, 'Signals', { a: 'middle', s: 'font-weight:650' }), KP({ on: 5, wait: '@three' }));
    s += t.ide(X, 552, cw, 100, 'mail.py', { on: 6, now: ['6@code'], wait: 0 }, 'no change') + t.src(X + 12, 629, cw - 24, 1, D.f('send_tickets') + '(order)', { on: 6, now: [], wait: 0 });
    s += k.duo(X, 112, cw, 'As in the story', 'OneAgent takes the photos', { on: 7, now: ['7@photos'], wait: 0 }, GR);
    return { s: s, dy: -4, go: k.ev(7, function (n, mv) { [0, 1, 2].forEach(function (i) { if (n === 5 && mv) k.along('s8' + i, 'M' + (RX + w + 10) + ',' + (334 + i * 74) + ' H' + (X + 10), mv, L(5, SG[i][2], 0) + 160, 900); else k.see('s8' + i, 0); }); }) };
  };

  S[9] = function () {
    k.dir = 'lab'; k.shell = 'bash';
    var s = '', X = 96, w = 1088, Y1 = 172, Y2 = 296, end = 760, PX = 130;
    s += rack(X, 112, w, 296, 'Linux server', { on: 0, now: [] });
    // the old program, and its requests
    s += part('<g id="p9o">' + k.prog(PX, Y1, 250, 'payments', { on: 0 }).replace(/data-now="[^"]*"/, 'data-now=""') + '</g>', KP({ on: 0, now: [] })) + part(text(PX + 270, Y1 + 38, 'Runs since Monday'), KP({ on: 3, off: '6@starts', wait: '@monday' }));
    s += hole(end, Y1 - 6, 390, 76, 'No request visible', { on: 1, off: '6@program', wait: '@no' }, { a: 'middle', s: 'font-weight:600;fill:#8E3A26' });
    s += part('<rect class="sheet" x="' + end + '" y="' + (Y1 - 6) + '" width="390" height="76" rx="12"/>' + '<g class="own"><rect x="' + (end + 20) + '" y="' + (Y1 + 6) + '" width="290" height="22" rx="6" fill="#8FB0E6"/><rect x="' + (end + 44) + '" y="' + (Y1 + 35) + '" width="250" height="22" rx="6" fill="#5B86D0"/></g>' + k.tick(end + 354, Y1 + 32), KP({ on: 6, now: [], wait: L(6, '@program', 0) + 1500 }));
    // the gate at the start of a program
    s += '<g id="p9n">' + k.prog(PX, Y2 + 8, 250, 'source', { on: 2, off: 6, now: [], wait: '@goes' }, { name: 'New program' }) + '</g>' + '<g id="p9p">' + k.prog(PX, Y2 + 8, 250, 'payments', { on: 6, now: [], wait: '@starts' }) + '</g>';
    s += k.agentBlock(440, Y2, 230, { on: 1, now: ['1@agent', '2@oneagent'], wait: '@agent' }, 78);
    s += part(k.known('oneagent', end + 40 + 250, Y2 + 12, 34) + text(end + 318, Y2 + 47, 'with it', { c: 'k' }), KP({ on: 2, off: 6, wait: L(2, '@goes', 0) + 1700 })) + part(k.known('oneagent', end + 40 + 250, Y2 + 12, 34) + text(end + 318, Y2 + 47, 'with it', { c: 'k' }), KP({ on: 6, wait: L(6, '@program', 0) + 1200 }));
    // below: first the words, then the test
    s += k.duo(X, 460, 350, 'The agent is there', 'But no request is visible', { on: 1, off: 4, now: ['1@visible'], wait: '@surprises' }, RD, {}, { on: 1, off: 4, wait: '@no' }) + k.duo(X + 369, 460, 350, 'A program starts', 'At this moment, it goes in', { on: 2, off: 4, now: ['2@moment'], wait: '@moment' }, BLUE, {}, { on: 2, off: 4, wait: '@program#2' }) + k.duo(X + 738, 460, 350, 'payments: too early', 'It runs without OneAgent', { on: 3, off: 4, now: ['3@without'], wait: '@before' }, RD, {}, { on: 3, off: 4, wait: '@without' });
    s += t.term(X, 432, 520, 206, 'Terminal in a container', { on: 4, now: ['4@script'], wait: '@tests' }) + t.cmd(X + 12, 512, 496, '$ bash old-and-new.sh', { on: 4, now: [], wait: '@script' }) + t.cmd(X + 12, 550, 496, 'old: 0', { on: 5, now: ['5@zero'], wait: '@old' }) + t.cmd(X + 12, 588, 496, 'new: 4', { on: 5, now: ['5@four'], wait: '@new' });
    s += k.duo(640, 432, 544, 'A small test', 'With a normal library, and not with OneAgent', { on: 4, off: 6, now: ['4@library'], wait: '@small' }, C.BLUE[1], {}, { on: 4, off: 6, wait: '@normal' }) + k.duo(640, 544, 262, 'Old program', '0 parts', { on: 5, off: 6, now: ['5@zero'], wait: '@old' }, RD, {}, { on: 5, off: 6, wait: '@zero' }) + k.duo(922, 544, 262, 'New program', '4 parts', { on: 5, off: 6, now: ['5@four'], wait: '@new' }, GR, {}, { on: 5, off: 6, wait: '@four' });
    s += k.duoI('restart', 640, 432, 544, 'Start each old program again', 'One after the other', { on: 6, now: ['6@starts'], wait: '@starts' }, {}, { on: 6, wait: '@one' }) + k.duoI('schedule', 640, 544, 544, 'In a quiet hour', 'Then few customers notice it', { on: 6, now: ['6@quiet'], wait: '@quiet' });
    k.shell = 'zsh';
    var D0 = [end + 40 - PX, 0], E = 'cubic-bezier(.45,0,.2,1)';
    return { s: s, dy: 2, go: k.ev(6, function (n, mv) {
      var a, b; if (n === 2 && mv) { a = L(2, '@goes', 0) + 300; k.fly('p9n', mv, [[0, [0, 0], 1], [a, [0, 0], 1, E], [a + 1300, D0, 1]]); } else k.fly('p9n', false, [[0, n >= 2 ? D0 : [0, 0], 1]]);
      if (n === 6 && mv) { a = L(6, '@starts', 0); b = Math.max(a + 400, L(6, '@old', 0)); k.fly('p9o', mv, [[0, [0, 0], 1], [a, [0, 0], 1], [a + 260, [0, 0], 0]]); k.fly('p9p', mv, [[0, [0, 0], 1], [b, [0, 0], 1, E], [b + 1300, D0, 1]]); } else { k.see('p9o', n < 6); k.fly('p9p', false, [[0, n === 6 ? D0 : [0, 0], 1]]); } }) };
  };

  S[10] = function () {
    var s = '', X = 96, w = 640, Y = [172, 284, 396], GX = 630, GY = 288, gm = GY + 52, DB = [124, 536, 250, 82], cx = 930, i;
    s += part(k.hlr(X, 112, w, 528, 26) + '<g class="own"><rect x="' + X + '" y="112" width="' + w + '" height="528" rx="20" fill="#F6F9FE" stroke="#8DA3C4" stroke-width="2.400"/></g>' + k.known('network', X + 34, 142, 34) + text(X + 60, 150, 'The network of Ticketline', { s: 'font-size:23px;font-weight:650' }), KP({ on: 0, now: ['2@network'] }));
    Y.forEach(function (y, i) { s += rack(124, y, 250, 100, 'Server ' + (i + 1), { on: 1, now: ['1@servers', '3@agents'], wait: L(1, '@servers', 0) + i * 200 }) + part(k.known('oneagent', 162, y + 66, 32) + text(186, y + 74, 'OneAgent', { s: 'font-size:22px;font-weight:600' }), KP({ on: 1, wait: L(1, '@servers', 0) + 300 + i * 200 })); });
    s += k.dyna(cx, 252, 254, 178, { on: 1, now: ['3@cloud'], wait: 0 }) + part(text(cx + 127, 356, 'In the cloud', { a: 'middle', c: 'k' }), KP({ on: 1, wait: '@internet' }));
    // no way out
    s += t.ar('M384,222 H690', [702, 222], { on: 1, off: 2, now: [], wait: '@no' }, '#B4553F') + part(k.known('firewall', 736, 222, 58), KP({ on: 1, now: [], wait: '@no' }));
    s += k.duo(cx - 90, 112, 344, 'No open way out', 'This is safer', { on: 1, off: 6, now: ['1@safer'], wait: '@no' }, GR, {}, { on: 1, off: 6, wait: '@makes' });
    // the door
    s += part(k.hlr(GX, GY, 220, 104, 20) + '<g class="own"><rect x="' + GX + '" y="' + GY + '" width="220" height="104" rx="15" fill="#E0ECF6" stroke="#3B6E9E" stroke-width="2.800"/></g>' + k.known('activegate', GX + 42, gm, 54) + text(GX + 78, gm - 4, 'ActiveGate', { s: 'font-size:24px;font-weight:700' }) + text(GX + 78, gm + 26, 'One door', { c: 'k', s: 'font-size:22px' }), KP({ on: 2, now: ['2@activegate', '3@door', '4@activegate'], wait: '@activegate' }));
    ['M382,222 H470 q16,0 16,16 V' + (gm - 30) + ' q0,16 16,16 H' + (GX - 16), 'M382,' + (Y[1] + 50) + ' H' + (GX - 16), 'M382,446 H470 q16,0 16,-16 V' + (gm + 28) + ' q0,-16 16,-16 H' + (GX - 16)].forEach(function (d, i) { s += t.ar(d, [GX - 4, [gm - 14, Y[1] + 50, gm + 12][i]], { on: 3, now: [], wait: L(3, '@send', 0) + i * 160 }, BLUE, { w: 3.4 }); });
    s += t.ar('M' + (GX + 226) + ',' + gm + ' H' + (cx - 16), [cx - 4, gm], { on: 3, now: ['3@talks'], wait: '@only' }, BLUE, { w: 5, k: 1.3 }) + k.dot('s10a') + k.dot('s10b') + k.dot('s10q', '#3B6E9E') + k.dot('s10r', '#B4553F');
    // the database
    s += W.node('n10', DB, 'orders-db', { on: 1, now: ['5@database', '6@database'], wait: '@servers' }, 24, 'grey') + part(text(392, 592, 'No agent inside', { c: 'k' }), KP({ on: 4, off: '5@database', wait: '@no' }));
    s += t.ar('M' + (GX + 110) + ',' + (GY + 110) + ' V561 q0,16 -16,16 H390', [378, 577], { on: 5, off: '6@without', now: [], wait: 0 }, '#3B6E9E', { a: 180, w: 4 }) + part(text(556, 562, 'Asks for its state', { a: 'middle', s: 'font-size:22px;font-weight:600' }), KP({ on: 5, off: '6@without', wait: '@reads' }));
    s += k.duo(cx - 90, 444, 344, 'It asks the others', 'Things with no agent inside', { on: 4, off: 5, now: ['4@asks'], wait: '@asks' }, '#3B6E9E') + k.duo(cx - 90, 444, 344, 'Signs in with its own user', 'And reads the state', { on: 5, off: 6, now: ['5@signs'], wait: '@signs' }, '#3B6E9E', {}, { on: 5, off: 6, wait: '@reads' }) + k.duo(cx - 90, 548, 344, 'Free places: 0', 'The answer of orders-db', { on: 5, off: 6, now: ['5@state'], wait: '@state' }, RD);
    s += k.duo(cx - 90, 444, 344, 'Without this step', 'A wall with no camera', { on: 6, now: ['6@camera'], wait: 0 }, RD, {}, { on: 6, wait: '@wall' }) + part(text(392, 592, 'Not watched', { s: 'font-weight:650;fill:#8E3A26' }), KP({ on: 6, wait: '@without' }));
    return { s: s, dy: -2, go: k.ev(6, function (n, mv) {
      ['a', 'b', 'q', 'r'].forEach(function (q) { k.see('s10' + q, 0); }); if (n === 5) W.state('n10', 'orders-db', mv, 'grey', [[L(5, '@signs', 0), 'good']]); else if (n === 6) W.state('n10', 'orders-db', mv, 'good', [[L(6, '@without', 0), 'grey']]); else W.state('n10', 'orders-db', false, 'grey');
      if (mv && n === 3) { k.along('s10a', 'M382,' + (Y[1] + 50) + ' H' + GX, mv, L(3, '@send', 0) + 200, 800); k.along('s10b', 'M' + (GX + 220) + ',' + gm + ' H' + cx, mv, L(3, '@only', 0) + 300, 800); }
      if (mv && n === 5) { var d = 'M' + (GX + 110) + ',' + (GY + 110) + ' V577 H378'; k.along('s10q', d, mv, L(5, '@signs', 0), 1000); k.along('s10r', 'M378,577 H' + (GX + 110) + ' V' + (GY + 110), mv, L(5, '@reads', 0) + 200, 900); } }) };
  };

  S[11] = function () {
    var s = '', X = 96, w = 372, GX = 580, gw = 604, i, RW = gw - 48, y = function (i) { return 190 + i * 104; };
    s += k.dyna(GX, 112, gw, 410, { on: 0, now: ['1@store', '3@grail'] }, 'Grail', 'One store');
    s += part(text(GX + gw - 4, 546, 'Example records', { a: 'end', c: 'k', s: 'font-size:21px' }), KP({ on: 3, wait: '@numbers' }));
    [['metric', 'Numbers'], ['log', 'Log lines'], ['trace', 'Requests']].forEach(function (q, i) { var yy = 190 + i * 104; s += row(X, yy, w, 78, q[0], q[1], { on: 1, off: '2@before', now: ['1@signals'], wait: L(1, '@signals', 0) + i * 160 }) + t.ar('M' + (X + w + 10) + ',' + (yy + 39) + ' H' + (GX - 16), [GX - 4, yy + 39], { on: 1, off: '2@before', now: [], wait: L(1, '@go', 0) + i * 160 }, BLUE, { w: 4 }); });
    s += [0, 1, 2].map(function (i) { return hole(GX + 24, y(i), RW, 88, '', { on: 1, off: '3@' + ['numbers', 'log', 'requests'][i], wait: '@store' }); }).join('');
    // before: four tools, each with its own store
    [['metric', 'Graphs'], ['log', 'Logs'], ['trace', 'Requests'], ['browser', 'Page check']].forEach(function (q, i) { var yy = 118 + i * 102; s += '<g id="t11' + i + '">' + row(X, yy, w, 84, q[0], q[1], { on: 2, now: ['2@tools'], wait: L(2, '@four', 0) + i * 160 }) + part(k.known('database', X + w - 40, yy + 42, 44, { c: '#8794AE' }), KP({ on: 2, wait: L(2, '@stores', 0) + i * 160 })) + '</g>'; });
    s += k.duo(X, 546, w, 'Four stores', 'She compares by hand', { on: 2, off: 3, now: ['2@compare'], wait: '@compare' }, RD);
    // the records
    var R = [['metric', '7.8 s', 'Response time', '@numbers'], ['log', 'Cannot save the payment', 'ERROR, 19:53', '@log'], ['trace', 'POST /pay', 'One slow request', '@requests']];
    R.forEach(function (q, i) { s += part(k.hlr(GX + 24, y(i), RW, 88, 17) + '<rect class="sheet" x="' + (GX + 24) + '" y="' + y(i) + '" width="' + RW + '" height="88" rx="12"/>' + k.known(q[0], GX + 64, y(i) + 44, 46) + text(GX + 100, y(i) + 37, q[1], { s: 'font-size:23px;font-weight:650' }) + text(GX + 100, y(i) + 69, q[2], { c: 'k', s: 'font-size:22px' }), KP({ on: 3, now: ['3' + q[3]].concat(i ? ['5@' + (i === 1 ? 'error' : 'slow')] : []), wait: q[3] }));
      s += part('<g class="own"><rect x="' + (GX + gw - 192) + '" y="' + (y(i) + 22) + '" width="150" height="44" rx="22" fill="#EEE8F8" stroke="#7A5FB4" stroke-width="2"/></g>' + k.known('tl-payments', GX + gw - 168, y(i) + 44, 28) + '<text x="' + (GX + gw - 148) + '" y="' + (y(i) + 51) + '" style="font-size:21px;font-weight:650;fill:#4D3A80">payments</text>', KP({ on: 4, now: [], wait: L(4, '@label', 0) + i * 200 })); });
    s += part('<path class="own" d="M' + (GX + gw - 36) + ',' + (y(1) + 44) + ' h14 q14,0 14,14 V' + (y(2) + 30) + ' q0,14 -14,14 h-14" fill="none" stroke="' + BLUE + '" stroke-width="5" stroke-linecap="round"/>', KP({ on: 5, now: [], wait: '@find', cls: 'draw keep' }));
    s += k.duo(X, 190, w, 'One place', 'For all three kinds of signals', { on: 3, now: ['3@place'], wait: '@one' }, GR) + k.duo(X, 306, w, 'A label on each record', 'Which part sent me?', { on: 4, now: ['4@label'], wait: '@label' }, '#7A5FB4', {}, { on: 4, wait: '@which' }) + k.duo(X, 422, w, 'Same label: payments', 'They find each other', { on: 5, now: ['5@find'], wait: '@payments' }, BLUE, {}, { on: 5, wait: '@find' });
    s += part(k.hlr(GX, 556, gw, 72, 42) + '<g class="own"><rect x="' + GX + '" y="556" width="' + gw + '" height="72" rx="36" fill="#fff" stroke="' + BLUE + '" stroke-width="3"/></g>' + k.known('find', GX + 44, 592, 42) + text(GX + 78, 601, 'One language for all questions', { s: 'font-size:26px;font-weight:650' }), KP({ on: 6, now: ['6@language'], wait: '@language' }));
    return { s: s, dy: -2, go: k.ev(6, function (n, mv) { [0, 1, 2, 3].forEach(function (i) { var d = [GX + 100 - X, (1.5 - i) * 70], a; if (n === 3 && mv) { a = 200 + i * 130; k.fly('t11' + i, mv, [[0, [0, 0], 1], [a, [0, 0], 1, 'cubic-bezier(.45,0,.2,1)'], [a + 600, d, 1], [a + 720, d, 0]]); } else k.fly('t11' + i, false, [[0, n > 2 ? d : [0, 0], n > 2 ? 0 : 1]]); }); }) };
  };

  S[12] = function () {
    var s = '', G = W.geo(340, 112, { w: 220, h: 78, g: 62, dx: 30 }), X = 840, w = 344, CP = [88, G.payments[1], 222, 78], ln = {}, U = [['web', 'checkout', 2, '@request', 200], ['checkout', 'payments', 3, '@line', 300], ['payments', 'orders-db', 3, '@line', 900], ['mail', 'orders-db', 3, '@line', 1500]];
    U.forEach(function (q) { ln[q[0] + '>' + q[1]] = { on: 3, wait: q[0] === 'web' ? '@line' : L(3, '@line', 0) + q[4] + 700 }; });
    s += W.map('m12', G, { o: { on: 0, now: ['1@map'] }, lines: ln, at: { web: { on: 0, now: ['1@map', '2@web'] }, checkout: { on: 0, now: ['1@map', '2@checkout'] }, payments: { on: 0, now: ['1@map', '4@program'] } } });
    ['web', 'checkout'].forEach(function (n) { s += part(k.known('oneagent', G[n][0] + G[n][2], G[n][1], 38), KP({ on: 2, wait: '@agents' })); }); s += U.map(function (q, i) { return k.dot('d12' + i, '#E08A2E'); }).join('');
    s += k.duoI('smartscape', X, 112, w, 'Smartscape', 'Nobody draws it', { on: 1, now: ['1@smartscape'], wait: '@smartscape' }, {}, { on: 1, wait: '@nobody' });
    s += k.duo(X, 228, w, 'One request, two ends', 'The two agents see it', { on: 2, off: 6, now: ['2@ends'], wait: '@see' }, BLUE) + k.duo(X, 344, w, 'The line stays', 'web calls checkout', { on: 3, off: 4, now: ['3@stays'], wait: '@stays' }, GR);
    // the second kind of line
    s += k.prog(X, 356, w, 'payments', { on: 4, off: 6, now: ['4@program'], wait: '@program' }) + part('<path class="own" d="M' + (X + 120) + ',424 V478" stroke="#5F6F8C" stroke-width="4" stroke-dasharray="9 7"/><path class="own" d="M' + (X + 111) + ',476 h18 l-9,13 z" fill="#5F6F8C"/>' + text(X + 142, 462, 'runs on', { s: 'font-weight:650' }), KP({ on: 4, off: 6, now: [], wait: '@runs' })) + rack(X, 496, w, 120, 'Server 2', { on: 4, off: 6, now: ['4@server'], wait: '@server' }) + part(k.known('oneagent', X + 48, 576, 34) + text(X + 74, 584, 'OneAgent sees it', { s: 'font-size:22px;font-weight:600' }), KP({ on: 4, off: 6, wait: '@server' }));
    // a new copy
    s += W.node('c12', CP, 'payments', { on: 5, now: ['5@copy'], wait: '@starts' }, 23) + t.tag('New copy', CP[0] + CP[2] / 2, CP[1] - 38, { on: 5, now: [], wait: '@copy' });
    s += t.ar('M' + (G.checkout[0] - 4) + ',' + (G.checkout[1] + 39) + ' H212 q-14,0 -14,14 V' + (CP[1] - 78), [198, CP[1] - 66], { on: 5, now: [], wait: L(5, '@comes', 0) }, '#4F6FA5', { a: 90, w: 3.4, k: 1.15 }) + t.ar('M198,' + (CP[1] + 82) + ' V' + (G['orders-db'][1] + 25) + ' q0,14 14,14 H' + (G.web[0] - 16), [G.web[0] - 4, G['orders-db'][1] + 39], { on: 5, now: [], wait: L(5, '@comes', 0) + 300 }, '#4F6FA5', { w: 3.4, k: 1.15 });
    s += k.duo(X, 228, w, 'map.csv, by hand', 'Four lines, old after a week', { on: 6, now: ['6@file'], wait: '@file' }, '#9AA5B8') + k.duo(X, 344, w, 'Smartscape', 'The same lines, always new', { on: 6, now: ['6@new'], wait: '@always' }, GR) + k.duo(X, 500, w, 'For the detective', 'These are the threads', { on: 7, now: ['7@threads'], wait: 0 }, BLUE);
    return { s: s, dy: 0, go: k.ev(7, function (n, mv) { W.states('m12', false, 'good'); W.state('c12', 'payments', n === 5 && mv, 'good', n < 5 ? null : [[L(5, '@itself', 0), 'fine']]); U.forEach(function (q, i) { if (mv && n === q[2]) k.along('d12' + i, W.path(G, q[0], q[1]), mv, L(n, q[3], 0) + q[4], 800); else k.see('d12' + i, 0); }); }) };
  };
})();
