/* Steps 2 and 3: the evening in four tools, and the map of the shop that no tool had. The four lines of the log stand in labs/ticketline/alarms.csv (numbers 17, 19, 20, 21), cut where the window ends. */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, text = k.text, L = k.when, KP = t.KP, B = t.B, C = k.COL, W = k.wm, D = k.tokd, BAD = '#B4553F';

  S[2] = function () {
    var s = '', X = [96, 672], Y = [218, 436], w = 512, h = 192, tl = [['metric', 'Graphs', 4, '@graphs'], ['log', 'Logs', 5, '@logs'], ['trace', 'Requests', 6, '@requests'], ['browser', 'Page check', 6, '@fourth']], P = function (i) { return [X[i % 2], Y[Math.floor(i / 2)]]; };
    // the two people, large, until the tools come; then small at the top
    var big = function (n, x, look, a, c, o, w2, pose) { return t.who(n, x, 500, 3.5, Object.assign({ off: 3 }, o), Object.assign({ pose: pose }, look), 0) + t.txt(x, 584, a, Object.assign({ off: 3 }, o, { now: [] }), { a: 'middle', s: 'font-size:30px;font-weight:700' }) + t.txt(x, 620, c, Object.assign({ off: 3 }, o, { now: [], wait: w2 }), { a: 'middle', c: 'k' }); };
    s += big('cu11', 250, {}, 'Ingrid', 'Head of operations', { on: 0, now: ['1@ingrid'] }, '@head', 'phone') + big('Emma', 640, {}, 'Emma, the next morning', 'She looks after the systems', { on: 2, now: ['2@emma'], wait: '@emma' }, '@looks#2', 'stand');
    s += part(k.known('tl-ticket', 1020, 380, 170) + text(1020, 584, 'Ticketline', { a: 'middle', s: 'font-size:30px;font-weight:700' }) + text(1020, 620, 'A shop for concert tickets', { a: 'middle', c: 'k' }), KP({ on: 1, off: 3, now: ['1@ticketline'], wait: '@ticketline' }));
    s += t.who('Emma', 134, 176, .95, { on: 3, wait: 0 }, {}, 0) + t.txt(186, 138, 'Emma looks at the evening', { on: 3, wait: 0 }, B) + t.txt(186, 170, 'Four tools, 34 alarms', { on: 3, wait: '@four' }, { c: 'k' });
    s += part(k.known('tl-ticket', 910, 146, 62) + text(954, 138, 'Ticketline', B) + text(954, 170, 'Concert tickets', { c: 'k' }), KP({ on: 3, wait: 0 }));
    tl.forEach(function (q, i) { var p = P(i); s += t.win(p[0], p[1], w, h, q[1], q[0], { on: 3, now: ['3@each', q[2] + q[3]], wait: L(3, '@four', 0) + i * 200 }) + part(k.note(p[0] + w - 20, p[1] + 33, 'Example', 'end'), KP({ on: 3, wait: L(3, '@four', 0) + i * 200 })); });
    ['Numbers over time', 'Lines of text', 'The way of one request', 'The page from outside'].forEach(function (q, i) { var p = P(i); s += t.txt(p[0] + w / 2 + (i ? 0 : 30), p[1] + 122, q, { on: 3, off: ['4@draws', '5@lines', '6@third', '6@opens'][i], wait: L(3, '@each', 0) + i * 160 }, { a: 'middle', c: 'k', s: 'font-size:26px' }); });
    // graphs: the response time goes up at 19:55
    var gx = X[0] + 76, gy = Y[0] + 156, line = 'M' + gx + ',' + (gy - 14) + ' l40,-4 l40,5 l40,-5 l40,4 l36,-2 q24,-4 34,-66 l30,-8 l36,6 l40,-7 l34,4';
    s += part('<path d="M' + gx + ',' + (gy - 92) + ' V' + gy + ' H' + (X[0] + w - 26) + '" fill="none" stroke="#A9B9D6" stroke-width="2"/>' + text(gx - 10, gy + 2, '0', { a: 'end', s: 'font-size:20px' }) + text(gx - 10, gy - 74, '8 s', { a: 'end', s: 'font-size:20px' }), KP({ on: 3, wait: '@each' }));
    s += part('<path class="own" d="' + line + '" fill="none" stroke="#2F74DA" stroke-width="4.500" stroke-linejoin="round" stroke-linecap="round"/>', KP({ on: 4, now: [], wait: '@draws', cls: 'draw keep' })) + part('<path d="M' + (gx + 214) + ',' + (gy - 92) + ' V' + gy + '" stroke="' + BAD + '" stroke-width="2.200" stroke-dasharray="7 6"/>' + text(gx + 206, gy + 25, '19:55', { a: 'middle', s: 'font-size:21px;font-weight:650' }) + text(gx + 200, gy - 62, 'Slow', { a: 'end', s: 'font-size:23px;font-weight:650;fill:#8E3A26' }), KP({ on: 4, wait: '@five' }));
    // logs
    [['19:58 mail      Cannot read the paid ...', 0], ['19:52 orders-db remaining connection ...', 1], ['19:53 payments  Cannot save the paym...', 0]].forEach(function (q, i) { var yy = Y[0] + 84 + i * 36; s += part('<text class="mono" xml:space="preserve" x="' + (X[1] + 22) + '" y="' + yy + '" style="font-size:20px">' + q[0] + '</text>', KP({ on: 5, now: [], wait: L(5, '@lines', 0) + i * 260 })); });
    // one request with its parts; the page from outside
    s += part('<text class="mono" x="' + (X[0] + 24) + '" y="' + (Y[1] + 84) + '" style="font-size:21px">POST /pay</text>', KP({ on: 6, wait: '@third' }));
    [[0, 330, '#8FB0E6', '8.0 s'], [22, 300, '#5B86D0', '7.8 s']].forEach(function (q, i) { var yy = Y[1] + 102 + i * 38; s += part('<g class="own"><rect x="' + (X[0] + 24 + q[0]) + '" y="' + yy + '" width="' + q[1] + '" height="28" rx="6" fill="' + q[2] + '"/></g>' + text(X[0] + 24 + q[0] + q[1] + 12, yy + 22, q[3], { s: 'font-size:21px;font-weight:600' }), KP({ on: 6, wait: L(6, '@follows', 0) + i * 260 })); });
    ['Berlin', 'Madrid'].forEach(function (q, i) { var yy = Y[1] + 90 + i * 54; s += part(k.known('network', X[1] + 48, yy, 38) + text(X[1] + 80, yy + 8, q, { s: 'font-weight:600' }) + text(X[1] + 370, yy + 8, 'Page is slow', { a: 'end', s: 'fill:#8E3A26;font-weight:600' }) + k.xmark(X[1] + 400, yy), KP({ on: 6, wait: L(6, '@opens', 0) + i * 240 })); });
    // the gaps between the four
    [[640, 314], [640, 532], [214, 423], [1066, 423]].forEach(function (q, i) { s += part('<g class="own"><circle cx="' + q[0] + '" cy="' + q[1] + '" r="25" fill="#fff" stroke="' + BAD + '" stroke-width="3"/><text x="' + q[0] + '" y="' + (q[1] + 11) + '" text-anchor="middle" style="font-size:31px;font-weight:700;fill:#8E3A26">?</text></g>', KP({ on: 7, now: [], wait: L(7, '@link', 0) - 300 + i * 140 })); });
    return { s: s, dy: 6 };
  };

  // the map grows with the calls; at the right the 100 places of the database, then the alarms of each part
  S[3] = function () {
    var s = '', G = W.geo(104, 118, { w: 232, h: 78, g: 58, dx: 54 }), X = 716, w = 468, Z = 36, gx = X + 54, gy = 178, all = [], i;
    s += W.map('m3', G, { at: { web: { on: 1, now: ['1@web', '8@web'], wait: '@web' }, checkout: { on: 1, now: ['1@checkout'], wait: '@checkout' }, payments: { on: 1, now: ['1@payments'], wait: '@payments' }, 'orders-db': { on: 2, now: ['2@database', '3@database', '8@database'], wait: '@database' }, mail: { on: 2, now: ['2@mail', '6@mail'], wait: '@mail' } },
      lines: { 'web>checkout': { on: 1, off: '8@map', wait: '@calls' }, 'checkout>payments': { on: 1, off: '8@map', wait: '@calls#2' }, 'payments>orders-db': { on: 2, off: '8@map', wait: '@save' }, 'mail>orders-db': { on: 2, off: '8@map', wait: '@reads' } } });
    s += k.duo(X, 246, w, 'The parts of the shop', 'An arrow means: this part calls it', { on: 1, off: 3, now: ['1@calls'], wait: '@calls' }, C.BLUE[1]);
    s += k.duo(X, 518, w, 'orders-db', 'The database with all orders', { on: 2, off: 3, now: ['2@database'], wait: '@database' }, C.BLUE[1]);
    // the places
    s += part(k.hlr(X, 112, w, 528, 24) + '<rect class="sheet" x="' + X + '" y="112" width="' + w + '" height="528" rx="16"/>' + text(X + 28, 154, '100 places for connections', B), KP({ on: 3, off: 8, now: ['3@places', '4@places'], wait: '@has' }));
    s += k.grid(gx, gy, 10, 100, Z, '#D5E0F0', { on: 3, off: 8, now: [], wait: '@places' }); for (i = 0; i < 97; i++) all.push(i);
    [0, 1, 2, 3].forEach(function (q) { s += k.grid(gx, gy, 10, 100, Z, '#C27A66', { on: 4, off: 8, now: [], wait: L(4, '@evening', 0) + q * 260 }, { pick: all.slice(q * 25, Math.min(97, q * 25 + 25)) }); });
    s += k.grid(gx, gy, 10, 100, Z, '#5F6F8C', { on: 4, off: 8, now: [], wait: '@no' }, { pick: [97, 98, 99] });
    s += part('<g class="own"><rect x="' + (X + 28) + '" y="560" width="26" height="26" rx="5" fill="#C27A66"/><rect x="' + (X + 28) + '" y="598" width="26" height="26" rx="5" fill="#5F6F8C"/></g>' + text(X + 66, 581, '97 taken: no free place', { s: 'font-weight:650;fill:#8E3A26' }) + text(X + 66, 619, '3 for administrators only'), KP({ on: 4, off: 8, wait: '@no' }));
    // the alarms of each part
    s += part('<rect class="sheet" x="' + X + '" y="112" width="' + w + '" height="528" rx="16"/>' + text(X + 28, 160, '34 alarms, sorted by part', B), KP({ on: 8, now: [], wait: 0 }));
    s += W.bars(X + 24, 190, w - 40, [['web', 12, { wait: '@twelve', now: ['8@twelve'] }], ['checkout', 9, { wait: '@twelve' }], ['payments', 8, { wait: '@twelve' }], ['mail', 4, { wait: '@twelve' }], ['orders-db', 1, { wait: '@only', now: ['8@one'] }, BAD]], { on: 8 });
    s += k.duo(X + 24, 512, w - 48, 'The cause is in the smallest row', 'And no tool says so', { on: 8, now: [], wait: '@one' }, '#C07F6E');
    var sick = { web: 'sick', checkout: 'sick', payments: 'sick', mail: 'sick', 'orders-db': 'cause' };
    return { s: s, dy: 0, go: k.ev(8, function (n, mv) {
      if (n < 4) return W.states('m3', false, 'good'); if (n === 4) return W.states('m3', mv, 'good', { 'orders-db': [[L(4, '@no', 0), 'cause']] });
      if (n === 5) return W.states('m3', mv, { 'orders-db': 'cause' }, { payments: [[L(5, '@cannot', 0), 'sick']], checkout: [[L(5, '@waits', 0), 'slow']], web: [[L(5, '@slow', 0), 'slow']] });
      if (n === 6) return W.states('m3', mv, { 'orders-db': 'cause', payments: 'sick', checkout: 'slow', web: 'slow' }, { mail: [[L(6, '@cannot', 0), 'sick']] });
      if (n === 7 && mv) { var a = L(7, '@four', 0), b = Math.max(300, L(7, '@fault', 0) - 100); return W.states('m3', mv, 'good', { 'orders-db': [[b, 'cause']], payments: [[a, 'sick']], mail: [[a + 160, 'sick']], checkout: [[a + 420, 'sick']], web: [[a + 800, 'sick']] }); }
      W.states('m3', false, sick); }) };
  };
})();
