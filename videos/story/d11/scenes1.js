/* Steps 2 to 4: the red page on the laptop of Emma and the question to the server; then the comparison: the reception with the identity card. */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, label = k.label, text = k.text, L = k.when, KP = t.KP, B = t.B, NAVY = k.NAVY, C = k.COL, E = CP.E, G = k.each, H = CP.HALL;

  // step 2: the same red page, and the error in the terminal
  S[2] = function () {
    var s = '', RX = 620, RW = 564, T;
    s += t.who('Emma', 146, 190, 1.0, { on: 0, now: ['1@emma', '3@she', '7@emma'] }) + k.duo(236, 116, 360, 'Emma, engineer', 'Looks after this page', { on: 0, now: ['1@engineer'] }, C.BLUE[1], {}, { on: 1, wait: '@looks' });
    s += part(CP.hl([RX, 104, RW, 336], 16) + '<g transform="translate(' + RX + ' 104)">' + k.rack(RW, 336, '', 'City Power') + '</g>' + k.known('citypower', RX + 100, 288, 104) + text(RX + 176, 280, 'The payment page', { s: 'font-size:28px;font-weight:700' }) + text(RX + 176, 318, 'pay.citypower.example', { c: 'k' }), KP({ on: 0, off: 3, now: ['1@payment'] }));
    s += k.duoI('phone', 96, 262, 500, 'The support team, 8:00', 'No customer can pay', { on: 2, now: ['2@support'], wait: '@eight' }, {}, { on: 2, wait: '@no' });
    s += CP.browser(RX, 104, RW, 336, { on: 3, now: ['3@page'], wait: 0 }) + CP.redPage(RX, 104, RW, { on: 3, wait: '@red' });
    s += CP.chip(96, 376, 500, 'shell', 'curl: a request, the answer as text', { on: 4, now: ['4@curl', '5@sends'], wait: '@curl' });
    T = CP.tt(96, 452, 760, 188, 'laptop', { on: 4, now: ['4@terminal'], wait: '@asks' }); s += T.s + T.idle(0, { on: 4, off: 5, wait: '@asks' });
    s += T.typ('c2a', 0, '$ curl -I https://pay.citypower.example', { on: 5, now: ['5@sends'], wait: 0 }, L(5, '@sends', 0), 42) + T.l(1, 'curl: (60) SSL certificate problem: ' + k.bd('certificate has expired'), { on: 6, now: ['6@error'], wait: '@error' }, 1);
    s += CP.card('', 880, 450, '30 November', 'bad', { on: 6, now: ['6@last'], wait: '@last' }, 304) + CP.card('', 880, 554, 'A new one', 'grey', { on: 7, now: ['7@new'], wait: '@new' }, 304).replace('valid until', 'On the server') + part('<g class="own"><circle cx="1148" cy="607" r="20" fill="#2E5FB4"/></g><text x="1148" y="616" text-anchor="middle" style="font-size:26px;font-weight:700;fill:#fff">?</text>', KP({ on: 7, now: [], wait: '@why' }));
    return k.typed({ s: s, dy: 0 }, 7);
  };

  var ME = [-50, -48], RE = [6, 18], YOU = { who: 'cu10' }, REC = { who: 'bank', nr: 2, flip: 1 }, X = 762, WD = 422;
  var nm = function (s, u, v, dx, dy, o) { var p = H.at(u, v); return part(label(p[0] + dx, p[1] + dy, s), KP(o)); };
  var rows = function (y, n, state, now) { var c = CP.ST[state][2]; return [['Name', 'City Power', '@name'], ['Last date', '30 November', '@date'], ['Stamp', 'Example Authority', '@stamp']].map(function (r, i) { return CP.bigRow(X, y, WD, i, r[0], r[1], n ? { on: n, now: [n + r[2]], wait: r[2] } : { on: 0, now: i === 1 ? now : [] }, { pw: 92, z: i === 2 ? 20 : 22, H: 54, c: i === 1 && state === 'bad' ? c : 0 }); }).join(''); };

  // step 3: the letter, the card, the clerk
  S[3] = function () {
    var s = H.back({ on: 0 }) + H.clerks('r3', { on: 0, now: ['6@clerk'] }), hand = H.at(ME[0] + 10, ME[1] + 6, 42), desk = H.at(4, -6, 44), work = H.at(40, 46, 36);
    s += H.man('r3r', REC, RE[0], RE[1], { on: 0, now: ['3@receptionist', '4@receptionist'] }) + H.pic('C11Counter', { on: 0 }) + H.man('r3y', YOU, ME[0], ME[1], { on: 0, now: ['1@you', '6@you'] });
    s += '<g>' + CP.thing('r3l', CP.env(.62)) + '</g>';
    s += nm('You', ME[0], ME[1], -64, 26, { on: 1, now: ['1@you'], wait: 0 }) + nm('Receptionist', RE[0], RE[1], -20, 124, { on: 3, now: ['3@receptionist'], wait: '@receptionist' }) + nm('Clerk', 40, 62, 26, -166, { on: 6, now: ['6@clerk'], wait: '@clerk' });
    // the letter, large: open, then closed
    s += part(CP.hl([X, 112, WD, 150], 12) + '<rect class="sheet" x="' + X + '" y="112" width="' + WD + '" height="150" rx="12"/>' + text(X + 26, 154, 'Your letter', B) + '<path class="rule" d="M' + (X + 26) + ',172 H' + (X + WD - 26) + '"/>' + text(X + 26, 216, 'Bank number', { c: 'k' }) + text(X + WD - 26, 216, '4417 2093', { a: 'end', s: 'font-weight:700' }), KP({ on: 1, off: '2@sealed', now: ['1@letter', '1@bank'], wait: '@letter' }));
    s += part('<g transform="translate(' + (X + 104) + ' 186)">' + CP.env(2.7) + '</g>' + text(X + 212, 178, 'Sealed', { s: 'font-size:26px;font-weight:700' }), KP({ on: 2, now: ['2@sealed'], wait: '@sealed' })) + t.txt(X + 212, 212, 'Nobody can read it', { on: 2, wait: '@nobody' }, { c: 'k' });
    s += part(k.bubble(H.at(ME[0], ME[1])[0] + 70, H.at(ME[0], ME[1])[1] - 218, 'Are you from the company?', H.at(ME[0], ME[1])[0] + 16), { on: 3, off: 4, now: ['3@but'], wait: '@but' });
    s += CP.big(X, 296, WD, 252, 'Identity card', { on: 4, now: ['4@identity'], wait: '@identity' }, { face: 'bank', nr: 2, pw: 92, ph: 156 }) + rows(296, 5, 'old');
    s += CP.chip(X, 572, WD, 'ok', 'All three are right', { on: 6, now: ['6@all'], wait: '@three' });
    var w3 = 'M' + hand + ' Q' + (hand[0] + 50) + ',' + (hand[1] - 40) + ' ' + desk, w4 = 'M' + desk + ' Q' + (desk[0] + 60) + ',' + (desk[1] - 90) + ' ' + work;
    return { s: s, dy: 0, go: G(6, function (n, mv) { if (!mv || n < 6) k.fly('r3l', false, [[0, n > 5 ? work : hand, 1]]); else { var u = L(6, '@give', 0), v = Math.max(u + 900, L(6, '@clerk', 0)); k.fly('r3l', mv, [[0, hand, 1], [u, hand, 1, E], [u + 700, desk, 1], [v, desk, 1, E], [v + 800, work, 1]]); } }) };
  };

  // step 4: the card is over, the new one lies in the drawer
  S[4] = function () {
    var out = H.to(ME[0], ME[1], -92, -74), hand = H.at(ME[0] + 10, ME[1] + 6, 42), MG = [44, 18], s = H.back({ on: 0 }) + H.clerks('r4', { on: 0, now: [] });
    s += H.man('r4m', { who: 'bank', nr: 1, flip: 1 }, MG[0], MG[1], { on: 4, off: 5, now: ['4@manager'], wait: 0 }) + H.man('r4r', REC, RE[0], RE[1], { on: 0, now: ['3@receptionist'] }) + H.pic('C11Counter', { on: 0 }) + H.man('r4y', YOU, ME[0], ME[1], { on: 0, now: ['2@you', '5@you'] }) + CP.thing('r4l', CP.env(.62));
    s += nm('You', ME[0], ME[1], -64, 26, { on: 1, off: '2@go', now: [], wait: 0 }) + nm('You go home', -92, -74, 50, 30, { on: 2, off: 5, now: ['2@go'], wait: '@home' }) + nm('Manager', MG[0], MG[1], 90, -40, { on: 4, off: 5, now: ['4@manager'], wait: 0 });
    s += part(k.bubble(H.at(MG[0], MG[1])[0] + 6, H.at(MG[0], MG[1])[1] - 218, 'All is well', H.at(MG[0], MG[1])[0]), { on: 4, off: 5, now: ['4@well'], wait: '@thinks' });
    s += CP.big(X, 104, WD, 230, 'Identity card', { on: 0, off: '1@yesterday', now: ['1@card'] }, { face: 'bank', nr: 2, pw: 92, ph: 142 }) + CP.big(X, 104, WD, 230, 'Identity card', { on: 1, now: [], wait: '@yesterday' }, { face: 'bank', nr: 2, pw: 92, ph: 142, state: 'bad' });
    s += [['Name', 'City Power'], ['Last date', '30 November'], ['Stamp', 'Example Authority']].map(function (r, i) { return CP.bigRow(X, 104, WD, i, r[0], r[1], i === 1 ? { on: 0, off: '1@yesterday', now: ['1@last'] } : { on: 0, now: [] }, { pw: 92, z: i === 2 ? 20 : 22, H: 54 }); }).join('') + CP.bigRow(X, 104, WD, 1, 'Last date', '30 November', { on: 1, now: ['1@yesterday'], wait: '@yesterday' }, { pw: 92, z: 23, H: 54, c: '#A03E28', bad: 1 });
    // the drawer, open
    s += part(CP.hl([X, 346, WD, 154], 12) + '<g class="own"><rect x="' + X + '" y="346" width="' + WD + '" height="154" rx="12" fill="#E9DFCF" stroke="#A68F70" stroke-width="1.800"/><rect x="' + (X + 14) + '" y="356" width="' + (WD - 28) + '" height="110" rx="6" fill="#6B5A48"/></g>', KP({ on: 3, now: ['3@drawer', '4@drawer'], wait: 0 })) + CP.card('r4n', X + 46, 360, '29 January', 'ok', { on: 3, now: ['3@new', '4@good'], wait: 0 }, WD - 92, { face: 'bank', nr: 2 });
    s += part('<g class="own"><rect x="' + (X - 4) + '" y="454" width="' + (WD + 8) + '" height="50" rx="9" fill="#D9C7AC" stroke="#A68F70" stroke-width="1.800"/><rect x="' + (X + WD - 116) + '" y="473" width="80" height="12" rx="6" fill="#8A6F55"/></g>' + text(X + 24, 487, 'The drawer', { s: 'font-size:22px;font-weight:650' }), KP({ on: 3, now: [], wait: 0 }));
    s += CP.chip(X, 516, WD, 'person', 'You look one time', { on: 5, now: ['5@you'], wait: '@look' }) + CP.chip(X, 584, WD, 'browser', 'Each new connection', { on: 5, now: ['5@browser'], wait: '@browser' }) + [0, 1, 2].map(function (i) { return part(k.tick(X + WD - 88 + i * 30, 612), KP({ on: 5, now: [], wait: L(5, '@each', 0) + i * 300 })); }).join('');
    return { s: s, dy: 0, go: G(5, function (n, mv) { var gone = n >= 2, h2 = [hand[0] + out[0], hand[1] + out[1]]; k.fly('r4y', false, [[0, gone ? out : [0, 0], 1]]); k.fly('r4l', false, [[0, gone ? h2 : hand, 1]]); k.fly('r4n', false, [[0, [0, 0], 1]]); if (n > 3 && n < 5) k.fly('r4m', false, [[0, [0, 0], 1]]); if (!mv) return;
      if (n === 2) { var u = L(2, '@go', 0); k.fly('r4y', mv, [[0, [0, 0], 1], [u, [0, 0], 1, E], [u + 900, out, 1]]); k.fly('r4l', mv, [[0, hand, 1], [u, hand, 1, E], [u + 900, h2, 1]]); }
      if (n === 3) k.fly('r4n', mv, [[0, [0, -30], 0], [L(3, '@new', 0), [0, -30], 0], [L(3, '@new', 0) + 420, [0, 0], 1]]); }) };
  };
})();
