/* Steps 2 to 5: the twelve small jobs of Monday, and the comparison (one time): a trainer, three teams, one instruction. */
(function () {
  var k = KIT, S = k.S, F = k.fleet, G = k.field, t = k.work, part = k.part, draw = k.draw, label = k.label, text = k.text, L = k.when, KP = t.KP, B = t.B, NAVY = k.NAVY, C = k.COL, E = 'cubic-bezier(.45,0,.2,1)', GOOD = '#3F8F5F', BAD = '#B4553F';
  var each = function (n, f) { var go = {}, i; for (i = 0; i <= n; i++) (function (j) { go[j] = function (mv) { f(j, mv); }; })(i); return go; };
  var mono = function (x, y, s, z, c, a) { return '<text class="mono" x="' + x + '" y="' + y + '"' + (a ? ' text-anchor="' + a + '"' : '') + ' style="font-size:' + (z || 21) + 'px' + (c ? ';fill:' + c : '') + '">' + s + '</text>'; };

  // step 2: a new address and a new certificate, three logins, four steps on each server, and a telephone
  S[2] = function () {
    var s = '', w = [['@package', 'Install the package'], ['@setting', 'Write the setting'], ['@certificate', 'Copy the certificate'], ['@start', 'Start the service again']], J = ['', '', '', ''], j;
    s += t.who('Grace', 146, 184, 1.0, { on: 0, now: ['1@grace', '4@grace'] }) + k.duoI('parcelpost', 236, 124, 340, 'Parcelpost', 'Grace is its engineer', { on: 0, now: ['1@company'] }, {}, { on: 1, wait: '@grace' });
    s += F.racks({ on: 0, now: ['4@logged'] });
    s += [0, 1, 2].map(function (i) { return F.cell(i, 0, '', { on: 0, off: '4@four' }, { wide: 1, text: 'Takes the payments', icon: 'payments' }); }).join('');
    // the bank: its new address, its new certificate
    s += part('<rect class="hl" x="90" y="262" width="312" height="166" rx="16"/><rect class="sheet" x="96" y="268" width="300" height="154" rx="13"/>' + k.bankHouse(168, 276, 1.02) , KP({ on: 2, now: ['2@bank'], wait: '@bank' })) + part('<rect class="own" x="108" y="378" width="276" height="38" rx="9" fill="#2F6FD8"/>' + mono(246, 404, 'pay.bank.example', 22, '#fff', 'middle'), KP({ on: 2, now: [], wait: '@address' }));
    s += part('<rect class="hl" x="416" y="262" width="366" height="166" rx="16"/><rect class="sheet" x="422" y="268" width="354" height="154" rx="13"/>' + k.certPaper(442, 286, 1.02) + mono(560, 316, 'bank-ca.crt', 22), KP({ on: 2, now: ['2@certificate', '3@file'], wait: '@certificate' })) + t.txt(560, 352, 'A file', { on: 3, wait: '@file' }, { c: 'k', s: 'font-size:22px' }) + t.txt(560, 388, 'The real bank?', { on: 3, wait: '@check' }, { s: 'font-size:22px;font-weight:650' }) + t.ok(742, 380, { on: 3, wait: '@really' });
    // three logins
    [['@one', 0], ['@two', 1], ['@three', 2]].forEach(function (q) { s += F.badge(q[1], 'login', { on: 4, off: q[1] < 2 ? 5 : 8, wait: q[0] }, 'grey'); });
    // the four steps
    w.forEach(function (q, i) { var x = 96 + i % 2 * 346, y = 440 + Math.floor(i / 2) * 58; s += part('<rect class="hl" x="' + (x - 5) + '" y="' + (y - 5) + '" width="344" height="60" rx="14"/><rect class="sheet" x="' + x + '" y="' + y + '" width="334" height="50" rx="11"/>', KP({ on: 5, now: ['5' + q[0]], wait: q[0] })) + part('<rect class="own" x="' + x + '" y="' + y + '" width="334" height="50" rx="11" fill="none" stroke="#A9B9D6" stroke-width="1.800" stroke-dasharray="7 6"/>', KP({ on: 4, off: '5' + q[0], now: [], wait: '@four' })) + k.num(x + 26, y + 25, i + 1, { on: 4, wait: '@four' }) + t.txt(x + 52, y + 33, q[1], { on: 5, wait: q[0] }, { s: 'font-weight:600' }); });
    s += F.all([J, J, J].map(function () { return ['wait', 'wait', 'wait', 'wait']; }), { on: 4, off: 5, wait: '@four' });
    w.forEach(function (q, i) { s += F.cell(0, i, 'wait', { on: 5, off: '5' + q[0], wait: 0 }) + F.cell(0, i, 'ok', { on: 5, wait: q[0] }) + F.cell(1, i, 'wait', { on: 5, off: '6@four+' + i * 260, wait: 0 }) + F.cell(1, i, 'ok', { on: 6, wait: L(6, '@four', 0) + i * 260 }); });
    s += F.cell(2, 0, 'wait', { on: 5, off: '7@three' }) + F.cell(2, 0, 'ok', { on: 7, wait: '@three' }) + F.cell(2, 1, 'wait', { on: 5, off: '7@three+500' }) + F.cell(2, 1, 'ok', { on: 7, wait: '@three+500' }) + F.cell(2, 2, 'wait', { on: 5, off: '7@last' }) + F.cell(2, 2, 'miss', { on: 7, now: ['8@certificate'], wait: '@last' }) + F.cell(2, 3, 'wait', { on: 5, off: '7@last+500' }) + F.cell(2, 3, 'ok', { on: 7, wait: '@last+500' });
    // twelve
    s += k.roll('j2', 176, 628, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], 62, { on: 6, wait: '@twelve' }) + t.txt(196, 604, 'small jobs', { on: 6, wait: '@twelve' }, B) + t.txt(196, 634, 'No list, nobody wrote them down', { on: 6, off: '7@telephone', wait: '@nobody' }, { c: 'k', s: 'font-size:22px' });
    s += part('<g class="own"><path d="M702,574 q-14,28 0,56 M770,574 q14,28 0,56 M690,564 q-20,38 0,76 M782,564 q20,38 0,76" fill="none" stroke="#B4553F" stroke-width="3.600" stroke-linecap="round"/></g>' + k.known('call', 736, 602, 56), KP({ on: 7, off: 8, wait: '@telephone' })) + t.txt(666, 610, 'The telephone rings', { on: 7, off: 8, wait: '@telephone' }, { a: 'end', s: 'font-size:22px;font-weight:650' });
    s += t.tag('No error, no message', 610, 602, { on: 8, now: ['8@nothing'], wait: '@nothing' });
    return { s: s, dy: 0, go: each(8, function (n, mv) { if (n === 6 && mv) { var u = L(6, '@twelve', 0) + 60, K = [], i; for (i = 1; i < 13; i++) K.push([u + i * 75, i]); k.rollTo('j2', 13, mv, 0, K); } else k.rollTo('j2', 13, false, n >= 6 ? 12 : 0); }) };
  };

  // step 3: the card of the bank, who can check it, and the one file that web3 does not have
  S[3] = function () {
    var s = '', X = 96, W = 664, box = function (x, y, w, h, q, o, kind) { return part('<rect class="hl' + (kind ? ' hbad' : '') + '" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="' + (h + 12) + '" rx="18"/><rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="13"/>' + q, KP(o)); }, big = function (x, y, q, z, c) { return text(x, y, q, { s: 'font-size:' + (z || 26) + 'px;font-weight:650' + (c ? ';fill:' + c : '') }); };
    s += F.racks({ on: 0, now: ['1@server'] }) + [0, 1, 2].map(function (i) { return F.cell(i, 0, '', { on: 0, now: [] }, { wide: 1, text: 'Takes the payments', icon: 'payments' }); }).join('');
    // the bank, the question, the card
    s += box(X, 100, 250, 166, k.bankHouse(X + 50, 112, 1) + text(X + 125, 254, 'The bank', { a: 'middle', s: 'font-size:22px;font-weight:650' }), { on: 0, now: ['1@bank', '2@bank'] });
    s += box(X + 270, 100, 394, 166, big(X + 294, 170, 'Is this really', 34) + big(X + 294, 214, 'the bank?', 34), { on: 1, off: 2, now: ['1@asks'], wait: '@asks' });
    s += box(X + 270, 100, 394, 166, k.certPaper(X + 292, 124, 1.02) + big(X + 412, 156, 'Its card', 28) + text(X + 412, 188, 'pay.bank.example', { c: 'k', s: 'font-size:22px' }) , { on: 2, now: ['2@card', '6@card'], wait: '@shows' }) + t.txt(X + 412, 228, 'With a signature', { on: 2, now: ['2@signature'], wait: '@signature' }, { s: 'font-size:24px;font-weight:650;fill:#1D4FA3' });
    // the offices that a computer knows
    s += box(X, 286, W, 150, k.known('browser', X + 48, 334, 56) + big(X + 90, 343, 'Your browser knows these offices', 26), { on: 3, now: ['3@browser'], wait: '@browser' });
    ['Office A', 'Office B', 'Office C'].forEach(function (q, i) { var x = X + 20 + i * 156; s += part('<rect class="own" x="' + x + '" y="378" width="146" height="44" rx="10" fill="#E3F1E8" stroke="#7FB08F" stroke-width="1.800"/>' + big(x + 14, 408, q, 22, '#2B6B49') + F.tick(x + 126, 400), KP({ on: 3, now: ['3@offices'], wait: L(3, '@offices', 0) + i * 160 })); });
    s += part('<rect class="own" x="' + (X + 488) + '" y="378" width="158" height="44" rx="10" fill="#FBEAE4" stroke="#B4553F" stroke-width="2.200" stroke-dasharray="7 6"/>' + big(X + 502, 408, 'This bank', 22, '#8E3A26') + F.cross(X + 626, 400), KP({ on: 4, now: ['4@bank', '4@no'], wait: '@bank' }));
    // the one file
    s += box(X, 456, W, 132, k.certPaper(X + 26, 464, .98, '#2F6FD8') + mono(X + 146, 508, 'bank-ca.crt', 28) + text(X + 146, 546, 'It shows how the bank signs', { s: 'font-size:24px' }), { on: 5, now: ['5@file', '6@file'], wait: '@file' });
    // the servers with it, and the one without it
    [0, 1].forEach(function (i) { var w = i ? '@two' : '@one'; s += F.cell(i, 2, '', { on: 6, off: '6@check', wait: w }, { wide: 1, text: 'bank-ca.crt' }) + F.cell(i, 2, 'ok', { on: 6, wait: '@check' }, { wide: 1, text: 'bank-ca.crt' }) + F.badge(i, 'paid', { on: 6, wait: '@payment' }, 'ok'); });
    s += F.cell(2, 2, 'miss', { on: 7, now: ['7@not'], wait: '@not' }, { wide: 1, text: 'no bank-ca.crt' }) + F.badge(2, 'payment failed', { on: 7, wait: '@fails' }, 'bad');
    s += t.tag('The card: at the bank', X + 170, 620, { on: 8, now: [], wait: '@card' }) + t.tag('The file: on each server', X + 490, 620, { on: 8, now: [], wait: '@file' });
    return { s: s, dy: 0 };
  };

  // ---- the field, the same in steps 4 and 5
  var RX = 872, RW = 312, HOME = [8, -62], WAY = [[-44, -34], [26, -34], [96, -34]], TR = [-74, -58];
  var ground = function () { var s = part(k.under(G.RX, G.RY, G.U, G.V, G.F) + draw('D36Field', G.RX, G.RY, G.F), KP({ on: 0 })), a, b; for (a = 0; a < 3; a++) s += G.mat(a, { on: 0 }); return s; };
  var teams = function () { var s = '', a, b; for (b = 0; b < 3; b++) for (a = 0; a < 3; a++) s += G.player(a, b, { on: 0 }); return s; };
  var list = function (o, now) { return part('<rect class="hl" x="' + (RX - 6) + '" y="106" width="' + (RW + 12) + '" height="216" rx="17"/><rect class="sheet" x="' + RX + '" y="112" width="' + RW + '" height="204" rx="13"/>' + text(RX + 22, 150, 'The list of the teams', B) + '<path class="rule" d="M' + (RX + 20) + ',166 H' + (RX + RW - 20) + '"/>' + ['Blue', 'Yellow', 'Violet'].map(function (q, i) { return '<rect class="own" x="' + (RX + 22) + '" y="' + (182 + i * 44) + '" width="24" height="24" rx="6" fill="' + G.TEAMS[i].c + '"/>' + text(RX + 58, 202 + i * 44, q); }).join(''), KP(Object.assign({ now: now }, o))); };
  var answer = function (i, s, o, c) { return t.txt(RX + RW - 22, 202 + i * 44, s, o, { a: 'end', s: 'font-weight:650;fill:' + (c || '#2B6B49') }); };
  var name = function (s, u, v, dy, o, dx) { var p = G.at(u, v); return part(label(p[0] + (dx || 0), p[1] + dy, s), KP(o)); };
  var shoes = function (o, tied, cap, c) { return part('<rect class="hl' + (c === BAD ? ' hbad' : '') + '" x="' + (RX - 6) + '" y="338" width="' + (RW + 12) + '" height="246" rx="17"/><rect class="sheet" x="' + RX + '" y="344" width="' + RW + '" height="234" rx="13"/>' + k.shoe(RX + 50, 386, tied, 1.06, tied === 1 ? '#4F7FC4' : '#8A62B8') + text(RX + RW / 2, 552, cap, { a: 'middle', s: 'font-weight:650;fill:' + (c || '#1F2A44') }), KP(o)); };
  var HT = [0, 1, 2].map(function (i) { return G.to(HOME[0], HOME[1], WAY[i][0], WAY[i][1]); });

  // step 4: one instruction, a helper, one open shoe
  S[4] = function () {
    var s = ground() + teams(), op = G.at(G.spot(2, 2)[0], G.spot(2, 2)[1]);
    s += G.person('h3', { who: 'cu3' }, HOME[0], HOME[1], { on: 3, now: ['3@helper'], wait: 0 }) + G.person('t3', { who: 'cu15' }, TR[0], TR[1], { on: 0, now: ['1@trainer', '2@trainer', '5@trainer'] });
    s += name('Trainer', TR[0], TR[1], 32, { on: 1, now: ['1@trainer'], wait: '@trainer' }) + part('<g id="h3n">' + label(G.at(HOME[0], HOME[1])[0], G.at(HOME[0], HOME[1])[1] + 32, 'Helper') + '</g>', KP({ on: 3, now: ['3@helper'], wait: 0 }));
    s += list({ on: 2, wait: '@list' }, ['2@list', '5@answer']);
    s += part(k.bubble(G.at(TR[0], TR[1])[0] - 8, G.at(TR[0], TR[1])[1] - 236, 'All shoes are tied!', G.at(TR[0], TR[1])[0]), { on: 2, off: 3, now: ['2@instruction'], wait: '@instruction' });
    s += shoes({ on: 2, off: 3, now: [], wait: '@shoes' }, 1, 'The instruction: tied') + shoes({ on: 3, off: '4@tied', now: [], wait: '@looks' }, 1, 'The helper looks') + shoes({ on: 4, off: '4@open', now: [], wait: '@tied' }, 1, 'It stays as it is', '#2B6B49') + shoes({ on: 4, off: '4@knot', now: [], wait: '@open' }, 0, 'An open shoe', BAD) + shoes({ on: 4, now: [], wait: '@knot' }, 2, 'Now it has a knot', '#2B6B49');
    s += part(label(op[0] + 92, op[1] + 52, 'Open', [op[0] + 6, op[1] - 2]), KP({ on: 4, off: '4@knot', now: ['4@open'], wait: '@open' }));
    s += answer(0, 'all right', { on: 5, wait: '@right' }) + answer(1, 'all right', { on: 5, wait: '@right+300' }) + answer(2, 'repaired', { on: 5, wait: '@repaired' }, '#8A6212');
    return { s: s, dy: 0, go: each(5, function (n, mv) { var end = n < 3 ? [0, 0] : HT[2]; if (!mv || n !== 3) { ['h3', 'h3n'].forEach(function (q) { k.fly(q, false, [[0, end, 1]]); }); return; }
      var u = L(3, '@goes', 0), v = Math.max(u + 1500, L(3, '@instruction', 0)), z = Math.max(v + 1500, L(3, '@looks', 0)), K = [[0, [0, 0], 1], [u, [0, 0], 1, E], [u + 800, HT[0], 1], [v, HT[0], 1, E], [v + 800, HT[1], 1], [z, HT[1], 1, E], [z + 800, HT[2], 1]]; k.fly('h3', mv, K); k.fly('h3n', mv, K); }) };
  };

  // step 5: the second time, and the difference: Ansible looks only when you start it
  S[5] = function () {
    var s = ground() + teams(), op = G.at(G.spot(1, 2)[0], G.spot(1, 2)[1]), X2 = RX + 56, y2 = 296;
    s += G.person('h4', { who: 'cu3' }, WAY[2][0], WAY[2][1], { on: 0, off: '3@different', now: ['2@second'] }) + G.person('t4', { who: 'cu15' }, TR[0], TR[1], { on: 0, now: ['2@trainer', '3@trainer'] }) + name('Trainer', TR[0], TR[1], 32, { on: 0, now: ['3@trainer'] });
    s += part(k.bubble(G.at(TR[0], TR[1])[0] - 8, G.at(TR[0], TR[1])[1] - 236, 'All shoes are tied!', G.at(TR[0], TR[1])[0]), { on: 1, off: 3, now: ['1@instruction', '2@give'], wait: '@instruction' });
    s += list({ on: 0, off: 3 }, ['2@nobody']) + answer(0, 'all right', { on: 0, off: '2@give' }) + answer(1, 'all right', { on: 0, off: '2@give' }) + answer(2, 'repaired', { on: 0, off: '2@give' }, '#8A6212') + [0, 1, 2].map(function (i) { return answer(i, 'all right', { on: 2, off: 3, wait: L(2, '@second', 0) + 300 + i * 420 }); }).join('');
    s += k.duo(RX, 344, RW, 'The instruction', 'The shoes must be tied', { on: 1, off: 3, now: ['1@how'], wait: '@says' }, C.OK[1], {}, { on: 1, off: 3, wait: '@must' }) + t.ok(RX + RW - 26, 370, { on: 1, off: 3, wait: '@must' }) + k.duo(RX, 462, RW, 'Not in it', 'What the helper must do', { on: 1, off: 3, now: ['1@not'], wait: '@not' }, C.GREY[1], {}, { on: 1, off: 3, wait: '@helper' });
    // two eyes
    s += part('<rect class="hl" x="' + (RX - 6) + '" y="106" width="' + (RW + 12) + '" height="142" rx="17"/><rect class="sheet" x="' + RX + '" y="112" width="' + RW + '" height="130" rx="13"/>' + k.eye(RX + 56, 177, 1, 1.2) + text(RX + 108, 169, 'The trainer', B) + text(RX + 108, 203, 'Sees all day', { c: 'k' }), KP({ on: 3, now: ['3@sees'], wait: '@trainer' }));
    s += part('<g class="own"><circle cx="142" cy="150" r="24" fill="#F3D27A" stroke="#C79A34" stroke-width="2"/><path d="M142,112 v-12 M142,188 v12 M104,150 h-12 M180,150 h12 M115,123 l-8,-8 M169,177 l8,8 M169,123 l8,-8 M115,177 l-8,8" stroke="#C79A34" stroke-width="4" stroke-linecap="round"/></g>', KP({ on: 3, now: [], wait: '@day' }));
    var lap = function (o, on) { return part('<rect class="hl" x="' + (RX - 6) + '" y="256" width="' + (RW + 12) + '" height="328" rx="17"/><rect class="sheet" x="' + RX + '" y="262" width="' + RW + '" height="316" rx="13"/><g class="own"><rect x="' + X2 + '" y="' + y2 + '" width="200" height="124" rx="10" fill="' + (on ? '#fff' : '#2B313D') + '" stroke="#46536E" stroke-width="6"/><path d="M' + (X2 - 16) + ',' + (y2 + 128) + ' h232 l-8,12 h-216 z" fill="#A9B4C8" stroke="#6E7C97" stroke-width="1.300"/></g>' + k.known('ansible', X2 + 100, y2 + 62, 66, on ? 0 : { c: '#5D6677' }), KP(o)); };
    s += lap({ on: 4, off: '4@start', now: [], wait: 0 }, 0) + lap({ on: 4, off: '4@between', now: ['4@start'], wait: '@start' }, 1) + lap({ on: 4, now: [], wait: '@between' }, 0);
    s += part(k.eye(RX + 56, 500, 1, 1.05), KP({ on: 4, off: '4@between', wait: '@start' })) + t.txt(RX + 104, 494, 'You start it:', { on: 4, off: '4@between', wait: '@start' }, B) + t.txt(RX + 104, 528, 'it looks', { on: 4, off: '4@between', wait: '@start' }, { c: 'k' });
    s += part(k.eye(RX + 56, 500, 0, 1.05), KP({ on: 4, wait: '@between' })) + t.txt(RX + 104, 494, 'Between two', { on: 4, wait: '@between' }, B) + t.txt(RX + 104, 528, 'runs: nothing', { on: 4, wait: '@between' }, { c: 'k' });
    s += part(label(op[0] + 6, op[1] + 66, 'A shoe opens', [op[0] + 4, op[1] - 2]), KP({ on: 4, now: [], wait: '@nothing' }));
    var BK = [0, 1, 2].map(function (i) { return G.to(WAY[2][0], WAY[2][1], WAY[i][0], WAY[i][1]); });
    return { s: s, dy: 0, go: each(4, function (n, mv) { if (!mv || n !== 2) { k.fly('h4', false, [[0, [0, 0], 1]]); return; } var u = L(2, '@two', 0); k.fly('h4', mv, [[0, [0, 0], 1], [u - 900, [0, 0], 1, E], [u, BK[0], 1], [u + 500, BK[0], 1, E], [u + 1200, BK[1], 1], [u + 1700, BK[1], 1, E], [u + 2400, [0, 0], 1]]); }) };
  };
})();
