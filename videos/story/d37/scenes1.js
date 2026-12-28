/* Steps 2 to 4: the change that changed nothing, and the comparison (one time): a director and a team leader, two papers on one wall. */
(function () {
  var k = KIT, S = k.S, F = k.fleet, G = k.office, t = k.work, part = k.part, text = k.text, L = k.when, KP = t.KP, B = t.B, NAVY = k.NAVY, C = k.COL, D = k.tokd, E = 'cubic-bezier(.45,0,.2,1)', GOOD = '#3F8F5F', BAD = '#B4553F';

  // step 2: a new mail server, one new line, a run with three zeros, and emails that wait
  S[2] = function () {
    k.dir = 'emails'; k.shell = 'zsh';
    var s = '', X = 96, W = 680, i, y = function (n) { return 503 + n * 30.5; }, line = function (n, q, o, bad) { return t.cmd(X + 12, y(n), W - 24, q, Object.assign({ now: [] }, o), bad); }, OLD = '#8E9BB3';
    s += t.who('Grace', 146, 172, .88, { on: 0, now: ['1@grace', '4@grace'] }, {}, 0) + k.duoI('parcelpost', 206, 104, 400, 'Parcelpost', 'Grace is its engineer', { on: 0, off: 7, now: ['1@parcel'] }, {}, { on: 1, off: 7, wait: '@grace' });
    s += k.duo(206, 104, 570, 'A new value, and no server changed', 'The first sign, and she did not see it', { on: 7, now: ['7@changed'], wait: '@changed' }, BAD, {}, { on: 7, wait: '@sign' });
    s += F.racks({ on: 0, now: ['2@three'] });
    for (i = 0; i < 3; i++) s += F.cell(i, 0, '', { on: 2, now: ['2@parcels'], wait: '@parcels' }, { wide: 1, text: 'Takes the parcels', icon: 'package' }) + k.mailCell(i, 'Sends the emails', '', { on: 2, off: '8@wait', now: ['2@sends'], wait: '@sends' }) + F.badge(i, 'changed=0', { on: 7, wait: '@no' }, 'grey') + k.mailCell(i, '1 email waits', 'wrong', { on: 8, now: ['8@queue'], wait: L(8, '@wait', 0) + i * 160 });
    // the two mail servers
    s += k.box1(446, 212, 330, 96, 'mail-old', '', 'mail server', 'mail', { on: 2, off: '3@switched', wait: '@emails' }) + k.box1(446, 212, 330, 96, 'mail-old', 'dead', 'switched off', 'mail', { on: 3, now: ['3@old'], wait: '@switched' }) + k.box1(96, 212, 330, 96, 'mail-new', '', 'mail server', 'mail', { on: 3, now: ['3@new'], wait: '@new' });
    // one line in the settings
    s += t.ide(X, 322, W, 108, 'group_vars/web.yml', { on: 4, now: ['4@settings'], wait: '@settings' }, 'the settings');
    s += t.src(X + 12, 400, W - 24, 2, k.yam('mail_host', 'mail-old.parcelpost.example'), { on: 4, off: '4@new', now: ['4@line'], wait: '@settings' }) + t.src(X + 12, 400, W - 24, 2, k.yam('mail_host', 'mail-new.parcelpost.example'), { on: 4, now: ['4@new', '7@value'], wait: '@new' });
    // the run
    s += t.term(X, 442, W, 204, 'The laptop of Grace', { on: 5, now: ['5@ran'], wait: '@ran' }) + line(0, '$ ansible-playbook site.yml', { on: 5, now: ['5@playbook'], wait: '@playbook' }) + line(1, 'PLAY RECAP ***', { on: 6, wait: '@recap' });
    for (i = 0; i < 3; i++) s += line(2 + i, k.GR('web' + (i + 1)) + ' : ' + k.GR('ok=3') + ' changed=0 unreachable=0 failed=0', { on: 6, wait: '@recap' }) + part('<rect class="own" x="' + (X + 24 + 12 * 12 - 5) + '" y="' + (y(2 + i) - 14) + '" width="118" height="28" rx="7" fill="none" stroke="#E9CF5E" stroke-width="2.600"/>', KP({ on: 6, now: [], wait: '@zero' }));
    // an email tries it two times
    s += part('<g id="e2">' + k.env(0, 0, 58) + '</g>', { on: 8, cls: 'keep', wait: '@app' }) + t.no(790, 260, { on: 8, wait: '@again+500' });
    return { s: s, dy: 0, go: k.each(8, function (n, mv) { var A = [842, 233], Z = [700, 262]; if (n !== 8 || !mv) { k.fly('e2', false, [[0, A, 0]]); return; } var a = L(8, '@app', 0) + 200, b = Math.max(a + 1300, L(8, '@again', 0)); k.fly('e2', mv, [[0, A, 1], [a, A, 1, E], [a + 550, Z, 1, E], [a + 1150, A, 1], [b, A, 1, E], [b + 550, Z, 1, E], [b + 1150, A, 1], [b + 1400, A, 0]]); }) };
  };

  // ---- the office, the same in steps 3 and 4
  var DIR = { who: 'bank', nr: 4 }, LEAD = { who: 'cu23' }, OWN = { who: 'cu16' }, RX = 872, RW = 312, CD = '#3F63A8', CL = '#3F8F5F';
  var DP = [-40, 50], LP = [-2, -43], DESK = [58, 10], OLDC = '#A8703A';
  var paper = function (y, who, a, c, o, sub) { return part('<rect class="hl" x="' + (RX - 6) + '" y="' + (y - 6) + '" width="' + (RW + 12) + '" height="122" rx="14"/><rect class="sheet" x="' + RX + '" y="' + y + '" width="' + RW + '" height="110" rx="9"/><path d="M' + RX + ',' + (y + 12) + ' V' + (y + 9) + ' a9,9 0 0 1 9,-9 H' + (RX + RW - 9) + ' a9,9 0 0 1 9,9 v3 Z" fill="' + c + '"/>' + text(RX + 20, y + 42, who, { c: 'k', s: 'font-size:21px' }) + text(RX + 20, y + 74, 'All letters:', { s: 'font-size:22px' }) + text(RX + 20, y + 100, a, B), KP(o)); };
  var house = function (x, shut, name, o) { return part('<rect class="hl' + (shut ? ' hbad' : '') + '" x="' + (x - 6) + '" y="362" width="162" height="214" rx="17"/><rect class="sheet" x="' + x + '" y="368" width="150" height="202" rx="13"/>' + k.postHouse(x + 8, 384, shut) + text(x + 75, 532, name, { a: 'middle', s: 'font-size:21px;font-weight:650' }) + text(x + 75, 558, shut ? 'closed' : 'post company', { a: 'middle', s: 'font-size:20px' + (shut ? ';fill:#8E3A26' : '') }), KP(o)); };
  var base = function () { var d = G.at(DESK[0], DESK[1]); return G.room({ on: 0 }) + part(k.halo(d[0], d[1], 80, 36) + k.draw('LawyerDesk', d[0], d[1], G.F, { pages: 1 }), KP({ on: 0 })); };
  var letter = function (id, x, y, o) { return part('<g id="' + id + '">' + k.env(x, y, 46, OLDC) + '</g>', KP(Object.assign({ now: [] }, o))); };

  // step 3: two rules, and the letters go to a closed door
  S[3] = function () {
    var s = base(), d = G.at(DESK[0] - 12, DESK[1], 34);
    s += G.paper(-20, 10, OLDC, { on: 2, now: ['2@rule', '5@both', '6@rule'], wait: '@rule' }) + G.paper(-20, 50, CL, { on: 3, now: ['3@rule', '5@both'], wait: '@rule' });
    s += G.person('d3', DIR, DP[0], DP[1], { on: 0, now: ['1@director', '2@director'] }) + G.person('l3', LEAD, LP[0], LP[1], { on: 0, now: ['1@team', '3@team', '4@team'] });
    s += G.name('Director', DP[0], DP[1], { on: 1, now: ['1@director', '2@director'], wait: '@director' }, -20) + G.name('Team leader', LP[0], LP[1], { on: 1, now: ['1@team', '3@team'], wait: '@team' });
    s += paper(104, 'Director, last year', 'old post company', OLDC, { on: 2, now: ['2@rule', '5@both', '6@stronger'], wait: '@rule' }) + paper(230, 'Team leader, today', 'new post company', CL, { on: 3, now: ['3@rule', '5@newer'], wait: '@rule' });
    s += house(RX, 0, 'Old', { on: 2, off: '4@closes', now: ['2@old'], wait: '@old' }) + house(RX, 1, 'Old', { on: 4, now: ['4@closes', '6@old', '7@closed'], wait: '@closes' }) + house(RX + 162, 0, 'New', { on: 3, now: ['3@new'], wait: '@new#2' });
    s += t.txt(RX, 612, 'The stronger rule sends them there', { on: 6, off: 7, wait: '@stronger' }, { s: 'font-size:20px;font-weight:600' }) + t.txt(RX, 612, 'Nobody in the office knows it', { on: 7, now: ['7@nobody'], wait: '@nobody' }, { s: 'font-size:22px;font-weight:650' });
    [0, 1, 2].forEach(function (i) { s += letter('m3' + i, 0, 0, { on: 6, wait: L(6, '@letters', 0) + i * 260 }); });
    return { s: s, dy: 0, go: k.each(7, function (n, mv) { [0, 1, 2].forEach(function (i) { var a = [d[0] - 20 + i * 22, d[1] - i * 6], z = [RX + 32 + i * 44, 483], u = L(6, '@letters', 0) + 300 + i * 420; k.fly('m3' + i, mv && n === 6, mv && n === 6 ? [[0, a, 0], [u - 300, a, 0], [u - 160, a, 1], [u, a, 1, E], [u + 900, z, 1]] : [[0, n > 5 ? z : a, n > 5 ? 1 : 0]]); }); }) };
  };

  // step 4: the rank as a ladder, the owner, and the difference: Ansible does not ask
  S[4] = function () {
    var A = k.ladder(RX, 128, RW, { rh: 84, gap: 14, fs: 22, nw: 100, names: ['Standard rules', 'Team leader', 'Director', 'Owner'] }), off = '4@person', s = '', W = 532, OP = [-92, -6], x2 = 652;
    var O = function (o) { return Object.assign({ off: off }, o); }, d = G.at(DESK[0], DESK[1]);
    s += G.room({ on: 0, off: off }) + part(k.halo(d[0], d[1], 80, 36) + k.draw('LawyerDesk', d[0], d[1], G.F, { pages: 1 }), KP({ on: 0, off: off }));
    s += G.paper(-20, 10, OLDC, { on: 0, off: off, now: ['1@director'] }) + G.paper(-20, 50, CL, { on: 0, off: off, now: ['1@team'] });
    s += G.person('d4', DIR, DP[0], DP[1], O({ on: 0, now: ['1@director'] })) + G.person('l4', LEAD, LP[0], LP[1], O({ on: 0, now: ['1@team'] })) + G.name('Director', DP[0], DP[1], O({ on: 0, now: ['1@director'] }), -20) + G.name('Team leader', LP[0], LP[1], O({ on: 0, now: ['1@team'] }));
    s += A.step(1, O({ on: 1, now: ['1@team'], wait: '@rank' })) + A.step(2, O({ on: 1, now: ['1@director'], wait: '@rank+200' })) + A.note(1, 'new', '', O({ on: 1, wait: '@rank' }), { w: 80 }) + A.note(2, 'old', '', O({ on: 1, off: off, wait: '@rank+200' }), { w: 80 });
    var bk = G.at(24, 50); s += part(k.halo(bk[0], bk[1], 44, 20) + k.draw('D37Book', bk[0], bk[1], G.F), KP(O({ on: 2, now: ['2@standard'], wait: '@standard' })));
    s += A.step(0, O({ on: 2, now: ['2@standard'], wait: '@standard' })) + A.step(3, O({ on: 3, now: ['3@owner', '3@beats'], wait: '@owner' }));
    s += t.txt(RX, 550, 'The rank counts,', O({ on: 1, wait: '@rank' }), B) + t.txt(RX, 580, 'and not the date', O({ on: 1, wait: '@date' }), { c: 'k' });
    s += t.txt(RX, 616, 'Only when nobody wrote a rule', { on: 2, off: 3, wait: '@only' }, { s: 'font-size:21px' }) + t.txt(RX, 616, 'This beats all papers', { on: 3, off: off, wait: '@beats' }, { s: 'font-size:22px;font-weight:650' });
    s += G.person('o4', OWN, OP[0], OP[1], { on: 3, off: off, now: ['3@owner'], wait: '@owner' }) + G.name('Owner', OP[0], OP[1], { on: 3, off: off, now: ['3@owner'], wait: '@owner+1100' });
    var op = G.at(OP[0], OP[1]); s += part(k.bubble(op[0] + 62, op[1] - 226, 'A new rule!', op[0] + 4), KP({ on: 3, off: off, now: [], wait: '@says' }));
    // the difference
    var frame = function (x, head, o) { return part('<rect class="hl" x="' + (x - 6) + '" y="106" width="' + (W + 12) + '" height="540" rx="20"/><rect class="sheet" x="' + x + '" y="112" width="' + W + '" height="528" rx="15"/>' + text(x + 28, 158, head, { s: 'font-size:27px;font-weight:650' }), KP(o)); };
    var two = function (x, w1, now) { return part(k.sticky(x, 250, 196, 76, 'new', 'blue', 28) + text(x + 98, 354, 'Team leader', { a: 'middle', c: 'k', s: 'font-size:21px' }), KP(Object.assign({ on: 4, now: [], wait: w1 }))) + part(k.sticky(x, 390, 196, 76, 'old', '', 28) + text(x + 98, 494, 'Director', { a: 'middle', c: 'k', s: 'font-size:21px' }), KP({ on: 4, now: [], wait: w1 })); };
    s += frame(96, 'A person asks', { on: 4, now: ['4@person'], wait: '@person' }) + t.who('cu25', 244, 470, 2.6, { on: 4, now: ['4@person'], wait: '@person' }, {}, 0) + two(396, '@rules') + part('<g class="own"><circle cx="494" cy="560" r="38" fill="#2F6FD8"/><text x="494" y="579" text-anchor="middle" style="font-size:54px;font-weight:700;fill:#fff">?</text></g>', KP({ on: 4, now: [], wait: '@agree' }));
    s += part(k.bubble(270, 186, 'Which one?', 244), KP({ on: 4, now: [], wait: '@asks' }));
    s += frame(x2, 'Ansible does not ask', { on: 5, now: ['5@ansible'], wait: 0 }) + part(k.known('ansible', x2 + 118, 316, 128), KP({ on: 5, now: [], wait: 0 })) + part(k.sticky(x2 + 300, 250, 196, 76, 'old', 'blue', 28) + text(x2 + 398, 354, 'the stronger one', { a: 'middle', c: 'k', s: 'font-size:21px' }), KP({ on: 5, now: [], wait: '@stronger' })) + part(k.sticky(x2 + 300, 390, 196, 76, 'new', 'lose', 28), KP({ on: 5, now: [], wait: '@stronger' })) + t.ar('M' + (x2 + 196) + ',288 H' + (x2 + 276), [x2 + 288, 288], { on: 5, wait: '@stronger' }, NAVY, { w: 4, k: 1.3 }) + t.txt(x2 + 392, 500, 'no question, no message', { on: 5, wait: '@goes' }, { a: 'middle', s: 'font-size:20px;fill:#8E3A26;font-weight:600' }) + t.ar('M' + (x2 + 60) + ',568 H' + (x2 + 440), [x2 + 452, 568], { on: 5, wait: '@goes' }, NAVY, { w: 5, k: 1.6 }) + t.txt(x2 + 60, 548, 'It goes on', { on: 5, wait: '@goes' }, B);
    var W0 = [G.at(-70, -62)[0] - op[0], G.at(-70, -62)[1] - op[1]]; return { s: s, dy: 0, go: k.each(5, function (n, mv) { var u = L(3, '@owner', 0); k.fly('o4', mv && n === 3, mv && n === 3 ? [[0, W0, 1], [u + 150, W0, 1, E], [u + 1100, [0, 0], 1]] : [[0, [0, 0], 1]]); }) };
  };
})();
