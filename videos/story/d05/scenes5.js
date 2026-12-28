/* Steps 21 to 24: the correct address is blocked and the line is a script, when a table is enough, the rules, and the same morning with the pipe. */
(function () {
  var k = KIT, S = k.S, t = k.work, D = k.D5, o = D.o, cap = D.cap, part = k.part, text = k.text, L = k.when, KP = t.KP, B = t.B, NAVY = k.NAVY, X = 96, W = 1088, A66 = '203.0.113.66', S20 = '198.51.100.20';
  var prompt = function (x, y, q) { return part('<text class="mono term" x="' + (x + 12) + '" y="' + (y + 7) + '" xml:space="preserve"><tspan fill="#3FD36B" font-weight="700">➜</tspan>  <tspan fill="#3CCFE0">error-count</tspan></text>', KP(q)); };
  var ten = function (r) { return D.pad(r[0]) + ' ' + r[1]; }, Y = function (s) { return '<tspan fill="#E9CF5E">' + s + '</tspan>'; }, G = function (s) { return '<tspan fill="#8FD6A6">' + s + '</tspan>'; }, C = function (s) { return '<tspan fill="#7FC8E8">' + s + '</tspan>'; }, GR = function (s) { return '<tspan fill="#8E98A8">' + s + '</tspan>'; };

  // step 21: deny, reload, and the script for the team
  S[21] = function () {
    k.dir = 'error-count'; var s = '', q1 = { off: 6 }, T = {}, RX = 720, tw = 472;
    s += t.ide(X, 104, 500, 122, 'blocked.conf', o(2, 0, q1)) + t.src(X + 10, 190, 480, 1, C('deny') + ' ' + A66 + ';', o(2, '@writes', { off: 6, now: ['2@address', '3@deny'] }));
    s += t.txt(X, 270, 'deny: the server refuses this address', { on: 3, off: 6, wait: '@means' }, { s: 'font-size:25px;font-weight:650' });
    s += t.term(X, 296, 500, 118, 'Terminal', o(4, 0, q1)) + t.cmd(X + 14, 368, tw, '$ sudo nginx -s reload', o(4, '@reload', { off: 6, now: ['4@reload'] }));
    // first: each request comes to the web server
    s += D.card(X, 150, 420, 190, k.known('browser', X + 72, 245, 90) + text(X + 136, 236, 'A browser', { s: 'font-size:31px;font-weight:700' }) + text(X + 136, 276, 'Show me my cart', { c: 'k', s: 'font-size:25px' }), o(1, '@program', { off: 2 })) + t.ar('M532,216 H690', [708, 216], o(1, '@request', { off: 2 }), D.ATT, { w: 6, k: 1.8 }) + cap(616, 196, 'Request', o(1, '@request', { off: 2 }), 0, 25) + t.ar('M706,296 H552', [534, 296], o(1, '@server', { off: 2 }), D.GOOD, { a: 180, w: 6, k: 1.8 }) + cap(616, 336, 'Page', o(1, '@server', { off: 2 }), 0, 25) + cap(640, 556, 'The web server takes each request first', o(1, '@first', { off: 2 }), 0, 38);
    // the web server, and the two requests
    s += part('<rect class="hl" x="' + (RX - 7) + '" y="97" width="478" height="354" rx="22"/><g transform="translate(' + RX + ' 104)">' + k.rack(464, 340, '', 'Web server') + '</g>', KP({ on: 0, off: 6, now: ['1@nginx', '4@nginx'] })) + t.txt(RX + 36, 194, 'nginx', { on: 0, off: 6 }, { s: 'font-size:32px;font-weight:700' });
    s += D.card(RX + 30, 214, 404, 100, text(RX + 50, 248, 'Its list of blocked addresses', { c: 'k' }), o(0, 0, q1)) + D.at(RX + 48, 284, D.row('deny ' + A66, { h: 34, c: 'att' }), o(4, '@reads', q1)) + t.txt(RX + 420, 293, 'empty', { on: 0, off: '4@reads' }, { a: 'end', c: 'k' });
    s += k.duoI('bookshop', RX + 30, 326, 404, 'Bookshop', 'A book order comes', { on: 5, off: 6, now: ['5@books'], wait: '@orders' }, { c: 'k' });
    s += k.duoI('d5school', X, 440, 500, 'The school', 'Orders its books', { on: 5, off: 6, now: ['5@school'], wait: '@school' }, { c: 'k' }) + k.duoI('d5bad', X, 546, 500, 'The attacker', 'Gets no page: 403', { on: 5, off: 6, now: ['5@attacker'], wait: '@attacker' }, { c: 'k' }, { on: 5, off: 6, wait: '@no' });
    s += t.ar('M604,487 H658 V366 H702', [714, 366], o(5, '@orders', q1), D.GOOD, { w: 5, k: 1.5 }) + t.ar('M604,593 H686 V416 H702', [714, 416], o(5, '@attacker', q1), D.BAD, { w: 5, k: 1.5 }) + D.sign(686, 520, 1, o(5, '@no', q1), 1.25) + D.sign(658, 430, 0, o(5, '@orders', q1), 1.1);
    s += D.card(RX, 472, 464, 128, D.mono(RX + 24, 548, '403', 52, D.BAD, 0, 700) + text(RX + 142, 526, 'Forbidden', { s: 'font-size:27px;font-weight:700' }) + text(RX + 142, 562, 'The attacker sees no books', { c: 'k' }), o(5, '@page', q1));
    // the script
    s += t.ide(X, 104, 640, 200, 'top-errors.sh', o(6, 0)) + t.src(X + 10, 186, 620, 1, GR('#!/bin/bash'), o(6, '@saves')) + t.src(X + 10, 226, 620, 2, "awk " + Y("'$9 " + D.plain('&gt;=') + " 400 {print $1}'") + ' access.log |', o(6, '@long')) + t.src(X + 10, 266, 620, 3, '  sort | uniq -c | sort -rn | head', o(6, '@line'));
    s += k.duoI('person', 760, 104, 424, 'For the full team', 'One file for all', { on: 6, now: ['6@team'], wait: '@team' }, { c: 'k' }) + k.duoI('restart', 760, 210, 424, 'The next day', 'Run it one more time', { on: 7, now: [], wait: '@same' }, { c: 'k' });
    s += t.term(X, 330, 640, 300, 'Terminal', o(7, 0)) + t.cmd(X + 14, 402, 612, '$ bash top-errors.sh', o(7, '@bash', { now: ['7@bash'] }));
    D.TEN.slice(0, 5).forEach(function (q, i) { s += t.cmd(X + 14, 438 + i * 36, 612, ' ' + ten(q), o(7, L(7, '@ten', 0) + i * 80)); });
    s += D.sheet(760, 330, 424, 300, 'The same ten lines', o(7, '@same')) + D.TEN.map(function (q, i) { return D.at(776, 386 + i * 25.3, D.row(ten(q), { w: 392, h: 23, z: 20, c: i ? undefined : 'ok' }), o(7, L(7, '@ten', 0) + i * 50)); }).join('');
    return { s: s, dy: 2 };
  };

  // step 22: a table, a pipe, or a dashboard
  S[22] = function () {
    var s = '', H = 164, y = function (i) { return 104 + i * 182; }, i, ANS = 660;
    [['20 rows, one time', 'A table and your eyes', 2, '@twenty', '@table'], ['Thousands of rows, or again', 'Small tools with a pipe', 3, '@thousands', '@join'], ['Each hour, for the team', 'A dashboard', 4, '@hour', '@dashboard']].forEach(function (q, i) { var v = y(i);
      s += part('<rect class="own" x="' + X + '" y="' + v + '" width="' + W + '" height="' + H + '" rx="14" fill="#F3F6FB" stroke="#A9B9D6" stroke-width="1.600" stroke-dasharray="9 8"/>', KP(o(0, 0, { off: q[2] }))) + D.big(X + 60, v + 98, i + 1, 50, '#A9B9D6', o(0, 0, { off: q[2] }));
      s += D.card(X, v, W, H, text(X + 112, v + 74, q[0], { s: 'font-size:29px;font-weight:700' }), { on: q[2], now: [q[2] + q[3]] }) + D.big(X + 60, v + 98, i + 1, 50, D.ATT, o(q[2], 0)) + t.txt(X + 112, v + 116, q[1], { on: q[2], wait: q[4] }, { s: 'font-size:26px;font-weight:650;fill:#2F7D55' }) + D.sign(X + 526, v + 82, 0, o(q[2], q[4]), 1.2); });
    var v = y(0); s += part('<rect class="own" x="' + (ANS + 40) + '" y="' + (v + 18) + '" width="230" height="128" rx="10" fill="#fff" stroke="#8EA3C6" stroke-width="2"/>' + D.lines(ANS + 58, v + 34, [90, 74, 96, 82, 90, 70], '#9FB2D3', 18, 8) + D.lines(ANS + 180, v + 34, [60, 60, 60, 60, 60, 60], '#C9D5E8', 18, 8), KP(o(2, '@table'))) + part('<g class="own" transform="translate(' + (ANS + 390) + ' ' + (v + 82) + ')"><path d="M-62,0 Q0,-62 62,0 Q0,62 -62,0z" fill="#fff" stroke="#3D5080" stroke-width="6" stroke-linejoin="round"/><circle r="22" fill="#3E7CC9"/><circle r="9" fill="#16233F"/></g>', KP(o(2, '@eyes')));
    v = y(1) + 82; s += D.pipe('M' + ANS + ',' + v + ' H1160', o(3, '@pipe'), 0, 40); ['awk', 'sort', 'uniq', 'head'].forEach(function (q, i) { s += D.mach(ANS + 70 + i * 122, v, 92, 112, q, q, o(3, L(3, '@tools', 0) + i * 120), { z: 22 }); });
    v = y(2); s += part('<rect class="own" x="' + (ANS + 20) + '" y="' + (v + 16) + '" width="460" height="132" rx="12" fill="#fff" stroke="#8EA3C6" stroke-width="2"/><text class="own" x="' + (ANS + 42) + '" y="' + (v + 46) + '" style="font-size:21px;font-weight:650;fill:#1F2A44">Errors each hour</text><path class="own" d="M' + (ANS + 42) + ',' + (v + 130) + ' H' + (ANS + 460) + '" stroke="#C9D5E8" stroke-width="2.400"/>', KP(o(4, '@dashboard'))) + part('<path class="own" d="M' + (ANS + 44) + ',' + (v + 118) + ' L' + [[96, 112], [140, 116], [186, 100], [226, 62], [266, 104], [310, 114], [356, 70], [396, 108], [456, 112]].map(function (p) { return (ANS + p[0]) + ',' + (v + p[1]); }).join(' L') + '" fill="none" stroke="' + D.ATT + '" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>', KP(o(4, '@asks')));
    return { s: s, dy: 2 };
  };

  // step 23: the rules
  S[23] = function () {
    return { s: k.dos([['Add one tool at a time', 'You see which one is wrong', 2, '@add', '@see'], ['Put sort in front of uniq', 'uniq sees only the line before', 3, '@sort', '@sees'], ['Read the error output', 'A missing file: a count too small', 4, '@error', '@missing']], [['Write into the file you read', 'It is empty before the tool reads', 5, '@write', '@empty'], ['Count a long file by hand', 'A wrong total looks like a right one', 6, '@count', '@wrong'], ['Block an unknown address', 'Many people can share one', 7, '@block', '@many']]), dy: 10 };
  };

  // step 24: the same morning with the pipe, and one thing to do today
  S[24] = function () {
    k.dir = 'error-count'; var s = '', T = {}, i, q2 = { off: 5 }, tx = X + 14;
    s += t.who('Alice', 146, 178, 1, { on: 0, now: ['1@alice'] }, {}, 0) + k.duoI('find', 226, 104, 590, 'Which address sends the most errors?', 'The question of the morning', { on: 0, now: [] }, { c: 'k' });
    s += t.term(X, 230, 720, 150, 'Terminal', o(1, '@pipe')) + t.cmd(tx, 300, 692, "$ awk '$9 &gt;= 400 {print $1}' access.log \\", o(1, '@pipe')) + t.cmd(tx, 336, 692, '    | sort | uniq -c | sort -rn | head', o(1, '@pipe', { now: ['2@go'] }));
    // the table of the morning goes away
    s += D.mv('m24', '<rect class="sheet" x="0" y="0" width="338" height="532" rx="12"/><text x="20" y="38" style="font-size:22px;font-weight:650">Counted by hand</text>' + [['192.0.2.38', 96], [A66, 206], ['198.51.100.8', 64], ['192.0.2.188', 71], [S20, 238], ['192.0.2.113', 83], [A66, 206], ['192.0.2.7', 55]].map(function (q, i) { return '<g transform="translate(16 ' + (80 + i * 47) + ')">' + D.row(q[0], { w: 226, h: 40, z: 21, c: q[1] === 206 ? 'bad' : 'plain' }) + '</g>' + D.mono(318, 87 + i * 47, q[1], 22, 0, 'end', 700); }).join('') + '<text x="169" y="500" text-anchor="middle" style="font-size:24px;font-weight:650;fill:#5B6880">1,900 rows, one morning</text>', { off: '2@answer' });
    s += D.sheet(846, 104, 338, 532, 'Under 1 second', o(2, '@answer')); D.TEN.forEach(function (q, i) { s += D.at(862, 184 + i * 47, D.row(ten(q), { w: 306, h: 40, z: 22, c: 'plain' }), o(2, L(2, '@answer', 0) + 120 + i * 60)); if (!i) s += D.at(862, 184, D.row(ten(q), { w: 306, h: 40, z: 22, c: 'ok' }), o(3, '@one')); });
    s += k.duoI('d5bad', X, 404, 350, 'The attacker', 'Blocked, 412 errors', { on: 3, off: 5, now: ['3@attacker'], wait: '@attacker' }, { c: 'k' }, { on: 3, off: 5, wait: '@blocks' }) + k.duoI('d5school', X + 370, 404, 350, 'The school', 'Orders its books', { on: 3, off: 5, now: [], wait: '@correct' }, { c: 'k' }) + D.sign(X + 336, 412, 0, o(3, '@blocks', q2), .95) + D.sign(X + 706, 412, 0, o(3, '@correct', q2), .95);
    s += D.pipe('M' + X + ',576 H816', o(4, '@pipe', q2), 0, 42); ['awk', 'sort', 'uniq', 'sort', 'head'].forEach(function (q, i) { s += D.mach(X + 82 + i * 139, 576, 104, 116, q, q, o(4, L(4, '@tool', 0) + i * 130, q2), { z: 24 }); });
    // your turn
    s += D.card(X, 404, 720, 106, text(X + 76, 446, 'Take one log of your own', { s: 'font-size:27px;font-weight:700' }) + text(X + 76, 484, 'Ask: how many ...?', { s: 'font-size:25px;font-weight:600;fill:#1F4FA8' }), o(5, '@take')) + k.num(X + 38, 438, 1, o(5, '@take'));
    s += D.card(X, 528, 720, 108, D.mono(X + 76, 572, 'sort | uniq -c | sort -rn', 29, '#1F2A44', 0, 700), o(6, '@use')) + k.num(X + 38, 563, 2, o(6, '@use')) + t.txt(X + 76, 614, 'Together', { on: 6, wait: '@use' }, { c: 'k' }) + t.txt(X + 206, 614, 'Count', { on: 6, wait: '@uniq' }, { c: 'k' }) + t.txt(X + 372, 614, 'The largest first', { on: 6, wait: '@number' }, { c: 'k' });
    T.m24 = [[846, 104, 1], [2, '@go', { x: 900, o: 0 }, 420]];
    return { s: s, dy: 2, go: D.go(6, T) };
  };
})();
