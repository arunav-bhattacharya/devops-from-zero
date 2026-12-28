/* Steps 15 to 20: two faults with two speeds, the page, the ticket, a place for each alarm, and the note of the page. The lines of the terminals are from redo/brief/runs/d49/film.log. */
(function () {
  var k = KIT, S = k.S, t = k.work, W = k.watch, part = k.part, label = k.label, text = k.text, L = k.when, KP = t.KP, B = t.B, NAVY = k.NAVY, C = k.COL, each = k.each, CL = '#C07F6E', OKC = '#7FA487', M = { a: 'middle' }, E = 'cubic-bezier(.45,0,.2,1)', RED = 'font-weight:650;fill:#8E3A26', GRN = 'font-weight:650;fill:#2F7D55';
  var big = function (x, y, q, z, c, a) { return '<text x="' + x + '" y="' + y + '" text-anchor="' + (a || 'middle') + '" style="font-size:' + z + 'px;font-weight:700;fill:' + (c || '#1F2A44') + '">' + q + '</text>'; }, sheet = function (x, y, w, h, r) { return '<rect class="hl" x="' + (x - 7) + '" y="' + (y - 7) + '" width="' + (w + 14) + '" height="' + (h + 14) + '" rx="' + ((r || 14) + 6) + '"/><rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 14) + '"/>'; };
  var OCHRE = '#A8741A';

  // step 15: the used budget of two faults, on one chart
  S[15] = function () {
    k.dir = 'bookshop-watch';
    var s = '', X = 96, TW = 1088, y = function (i) { return 172 + i * 34; }, w = TW - 24, RX = 876, RW = 308, c = function (i, q, o) { return t.cmd(X + 12, y(i), w, q, Object.assign({ now: [] }, o)); };
    s += t.term(X, 104, TW, 192, 'Terminal', { on: 0, now: [] });
    s += c(0, '$ python3 error_budget.py 99.9 30 10000 --failed 2 --hours 1', { on: 1, off: 3, now: ['1@two'], wait: '@first' }) + c(1, 'burn rate: 20.0', { on: 2, off: 3, now: ['2@twenty'], wait: 0 }) + c(2, 'the full budget lasts 1.5 days', { on: 2, off: 3, now: ['2@days'], wait: '@budget' }) + c(3, 'used in 1 h: 2.8% of the budget', { on: 2, off: 3, wait: '@budget+400' });
    s += c(0, '$ python3 error_budget.py 99.9 30 10000 --failed 0.3 --hours 168', { on: 3, now: ['3@three'], wait: 0 }) + c(1, 'burn rate: 3.0', { on: 4, now: ['4@three'], wait: 0 }) + c(2, 'the full budget lasts 10.0 days', { on: 4, now: ['4@ten'], wait: '@budget' }) + c(3, 'used in 168 h: 70.0% of the budget', { on: 5, now: ['5@seventy'], wait: '@takes' });
    s += W.chart('c15', 176, 372, 650, 196, { on: 1, now: [], wait: 0 }, { max: 120, xmax: 12, yt: [[0, '0'], [50, '50%'], [100, '100%']], xt: [[0, '0'], [2, '2'], [4, '4'], [6, '6'], [8, '8'], [10, '10'], [12, '12']], unit: 'Used budget', xname: 'Days', limit: { v: 100, name: 'The budget is empty', at: 3, o: { on: 1, now: [], wait: 0 } },
      lines: [{ id: 'a', c: W.BLUE, pts: [[0, 0], [1.8, 120]], o: { on: 2, now: [], wait: 0 } }, { id: 'b', c: OCHRE, pts: [[0, 0], [12, 120]], o: { on: 4, now: [], wait: 0 } }] });
    s += W.point('c15', 1.5, 100, '1.5 days', { on: 2, now: [], wait: '@half' }, { a: 'start', dx: 16, dy: 30, c: W.BAD }) + W.point('c15', 10, 100, '10 days', { on: 4, now: [], wait: '@ten' }, { a: 'start', dx: 8, dy: 32, c: W.BAD }) + W.point('c15', 7, 70, '70% in a week', { on: 5, now: [], wait: '@seventy' }, { a: 'start', dx: 16, dy: 24, c: OCHRE });
    var card = function (yy, a, b, n, now, c1, o, o2, o3) { return part(sheet(RX, yy, RW, 134) + '<path d="M' + RX + ',' + (yy + 12) + ' v110" stroke="' + c1 + '" stroke-width="6" stroke-linecap="round"/>' + text(RX + 26, yy + 40, a, B), KP(o)) + part(text(RX + 26, yy + 74, b), KP(o2)) + part(big(RX + 26, yy + 116, now, 30, n, 'start'), KP(o3)); };
    s += card(334, '2% fail, one hour', 'Burn rate 20', '#8E3A26', 'Now', W.BLUE, { on: 1, now: ['1@first', '6@first'], wait: '@two#2' }, { on: 2, wait: '@twenty' }, { on: 6, now: [], wait: '@now' });
    s += card(494, '0.3% fail, all week', 'Burn rate 3', '#2F5FAE', 'This week', OCHRE, { on: 3, now: ['3@three', '6@second'], wait: '@three' }, { on: 4, wait: '@three' }, { on: 6, now: [], wait: '@week' });
    return { s: s, dy: 0, go: each(6, function (n, mv) { W.grow('c15', 'a', mv && n === 2, n === 2 ? L(2, '@nobody', 0) : 0, 1500, 0, n > 1 ? 1.8 : 0); W.grow('c15', 'b', mv && n === 4, n === 4 ? L(4, '@slow', 0) : 0, 2300, 0, n > 3 ? 12 : 0); }) };
  };

  // step 16: an alarm that wakes a person
  S[16] = function () {
    var s = '', Q1 = 440, Q2 = 712, QW = 252, PX = 1080, CX = 300, CY = 612, RX = 560, RW = 624;
    s += part(sheet(96, 108, 560, 104) + W.bellD(148, 160, 50, W.BAD).replace('<g ', '<g class="own" ') + big(196, 152, 'A page', 32, 0, 'start') + text(196, 190, 'An alarm that wakes a person'), KP({ on: 1, now: ['1@page', '3@page'], wait: '@alarm' }));
    s += part(k.halo(366, 382, 230, 140) + '<g transform="translate(182 276) scale(1.6)">' + k.pager(0, 0) + '</g>', KP({ on: 2, off: 3, now: ['2@pager'], wait: '@pager' })) + part(text(366, 556, 'A pager', { a: 'middle', s: B.s }), KP({ on: 2, off: 3, now: [], wait: '@pager' })) + part(k.arrow('M600,380 H716', [730, 380], NAVY, { w: 3.4, k: 1.3 }) + k.known('phone', 880, 380, 176) + text(880, 556, 'Today: the phone', { a: 'middle', s: B.s }), KP({ on: 2, off: 3, now: [], wait: '@phone' })) + part(text(690, 154, 'It costs sleep', { s: RED }) + text(690, 188, 'So it must pass two questions'), KP({ on: 3, now: [], wait: '@sleep' }));
    // the alarm in the night, in large
    s += part('<g class="own"><path transform="translate(400 330) scale(3.4)" d="M6,-18 a20,20 0 1 0 11,30 a17.500,17.500 0 0 1 -11,-30 Z" fill="#5F78A6"/></g>' + k.known('phone', 700, 410, 160) + '<g class="own">' + W.wavesD(700, 410, 140, W.BAD) + '</g>' + text(700, 616, 'It rings in the night', { a: 'middle', s: B.s }), KP({ on: 1, off: 2, now: [], wait: '@wakes' }));
    // two questions, two alarms
    [[Q1, 'Do customers', 'feel it now?', '@customers', '@two'], [Q2, 'Can a person', 'do something now?', '@person', '@questions']].forEach(function (q, i) { s += part('<rect class="hl" x="' + (q[0] - 6) + '" y="230" width="' + (QW + 12) + '" height="204" rx="19"/><rect class="own" x="' + q[0] + '" y="236" width="' + QW + '" height="192" rx="15" fill="#E9F0FB" stroke="#8DA3C4" stroke-width="1.8"/>' + k.num(q[0] + 32, 272, i + 1, {}).replace(/<g class="part[^>]*><g class="in">/, '<g><g>'), KP({ on: 3, now: ['4' + q[3]], wait: q[4] })) + part(text(q[0] + 58, 266, q[1], { s: 'font-size:22px;font-weight:650' }) + text(q[0] + 58, 294, q[2], { s: 'font-size:22px;font-weight:650' }), KP({ on: 4, now: [], wait: q[3] })); });
    s += W.alarm(96, 312, 314, 'Customers cannot pay', '', { on: 4, now: ['4@customers'], wait: 0 }, 'bad') + W.alarm(96, 374, 314, 'Processor busy', '', { on: 4, now: ['4@customers'], wait: 0 });
    var mk = function (x, y, ok, o) { return part((ok ? k.tick : k.xmark)(x, y), KP(o)); };
    s += mk(Q1 + QW / 2, 338, 1, { on: 4, now: [], wait: '@feel' }) + mk(Q1 + QW / 2, 400, 0, { on: 4, now: [], wait: '@feel+500' }) + mk(Q2 + QW / 2, 338, 1, { on: 4, now: [], wait: '@something' });
    s += part('<path class="own" d="M416,338 h18 M' + (Q1 + QW + 4) + ',338 h16 M' + (Q2 + QW + 4) + ',338 h56" stroke="#B4553F" stroke-width="3.4" stroke-linecap="round"/><path class="own" d="M416,400 h18" stroke="#8794AE" stroke-width="3.4" stroke-linecap="round"/>', KP({ on: 4, now: [], wait: '@feel' })) + part(k.known('phone', PX + 20, 338, 84) + W.wavesD(PX + 20, 338, 50, W.BAD).replace(/^/, '<g class="own">') + '</g>' + text(PX + 20, 414, 'It rings', { a: 'middle', s: RED }), KP({ on: 4, now: [], wait: '@something+500' }));
    // the speed that is too fast
    s += W.speed('m16', CX, CY, 136, { on: 5, now: ['6@hour'], wait: 0 }, { num: 21, marks: [[14.4, '14.4', { on: 5, now: ['5@fourteen'], wait: '@fourteen' }, W.BAD, 18, 6]] });
    s += k.duo(RX, 456, RW, 'Burn rate 14.4 in the last hour', 'A value from a book of Google', { on: 5, now: ['5@value', '6@faster'], wait: '@value' }, W.BAD, {}, { on: 5, wait: '@book' });
    s += W.alarm(RX, 570, 300, 'One lost payment', 'Frida sleeps', { on: 7, now: ['7@one'], wait: 0 }, 'ok') + W.alarm(RX + 324, 570, 300, 'All payments fail', 'The phone rings', { on: 7, now: ['7@all'], wait: '@when' }, 'bad');
    return { s: s, dy: 0, go: each(7, function (n, mv) { if (mv && n === 6) W.turn('m16', mv, 0, [[L(6, '@faster', 0), 30, 700]]); else if (mv && n === 7) W.turn('m16', mv, 0, [[L(7, '@lost', 0), 2.4, 500], [L(7, '@when', 0), 100, 1500]]); else W.turn('m16', false, n < 6 ? 0 : n === 6 ? 30 : 100); }) };
  };

  // step 17: why 14.4. The bar has the true scale: 30 days, and two percent of it are 0.6 days
  S[17] = function () {
    var s = '', X = 96, W1 = 1088, BX = 120, BW = 1040, i, AM = '#C98A2B', duo2 = function (x, y, w, h, q, o) { return part(sheet(x, y, w, h) + q, KP(o)); };
    s += duo2(X, 100, W1, 142, text(BX, 140, 'The budget of 30 days', B), { on: 1, now: ['2@budget'], wait: 0 }) + t.txt(BX + BW, 140, '720 hours', { on: 2, wait: '@seven' }, { a: 'end', s: 'font-size:28px;font-weight:700' });
    s += part('<g class="own">' + Array.from({ length: 30 }, function (_, j) { return '<rect x="' + (BX + j * BW / 30 + 1) + '" y="164" width="' + (BW / 30 - 2) + '" height="54" rx="4" fill="#DCE8FC" stroke="#8FB0E4" stroke-width="1.400"/>'; }).join('') + '</g>', KP({ on: 1, now: [], wait: '@calculate' }));
    s += part('<rect class="own" x="' + (BX + 1) + '" y="160" width="' + BW * .02 + '" height="62" rx="4" fill="' + AM + '" stroke="#7D5A00" stroke-width="2"/>', KP({ on: 3, now: [], wait: '@two' }));
    // the calculation
    s += duo2(X, 262, 532, 116, big(X + 266, 336, '2% of 720 hours = ?', 38), { on: 3, off: '4@fourteen', now: ['3@two'], wait: '@two' }) + duo2(X, 262, 532, 116, big(X + 266, 336, '2% of 720 hours = 14.4', 38, '#1D4FA3'), { on: 4, now: ['4@fourteen'], wait: '@fourteen' });
    s += duo2(652, 262, 532, 116, k.known('schedule', 700, 320, 58) + text(744, 308, 'One hour on the clock', B) + text(744, 346, '14.4 hours of the budget', { s: 'font-size:26px;font-weight:700;fill:#8E3A26' }), { on: 5, now: ['5@hour'], wait: '@speed' });
    // what is left
    [['After 1 hour', '98% left', .98, '@wait', '#7FA487'], ['After a night of 8 hours', '84% left', .84, '@eight', AM], ['After about 2 days', 'Nothing left', 0, '@two', '#B4553F']].forEach(function (q, j) { var x = X + j * 368; s += duo2(x, 398, 352, 118, text(x + 22, 434, q[0], { s: 'font-size:23px' }) + big(x + 22, 468, q[1], 27, j === 2 ? '#8E3A26' : 0, 'start') + '<g class="own"><rect x="' + (x + 22) + '" y="484" width="308" height="16" rx="8" fill="#F1F3F8" stroke="#C3CEE0" stroke-width="1.400"/>' + (q[2] ? '<rect x="' + (x + 22) + '" y="484" width="' + 308 * q[2] + '" height="16" rx="8" fill="' + q[4] + '"/>' : '') + '</g>', { on: 6, now: ['6' + q[3]], wait: q[3] }); });
    // in this shop
    s += duo2(X, 536, 700, 106, text(X + 24, 574, 'This shop: 300 payments can fail in 30 days', { s: 'font-size:23px' }) + big(X + 24, 618, '2% of 300 = 6 in one hour', 32, 0, 'start'), { on: 7, now: ['7@six'], wait: 0 }) + duo2(816, 536, 368, 106, k.known('phone', 868, 589, 64) + big(918, 582, 'More than 6', 28, '#8E3A26', 'start') + text(918, 616, 'The phone rings', B), { on: 8, now: ['8@phone'], wait: '@more' });
    return { s: s, dy: 0 };
  };

  // step 18: the slow leak
  S[18] = function () {
    var s = '', X = 96, W1 = 580, CX = 940, CY = 372, y = function (i) { return 212 + i * 74; };
    s += part(sheet(X, 112, W1, 306) + k.head(X, 112, W1, 'ticket', 'Work for today', '#EDF1F8'), KP({ on: 1, now: ['2@list'], wait: '@morning' }));
    ['New payment method', 'Update the documentation', 'Payments: 0.3% fail, all week'].forEach(function (q, i) { var o = i === 2; s += part('<rect class="hl" x="' + (X + 14) + '" y="' + (y(i) - 30) + '" width="' + (W1 - 28) + '" height="60" rx="10"/>' + (o ? '<rect class="own" x="' + (X + 14) + '" y="' + (y(i) - 30) + '" width="' + (W1 - 28) + '" height="60" rx="10" fill="#4680DB" fill-opacity=".14"/>' : '') + '<rect class="own" x="' + (X + 32) + '" y="' + (y(i) - 14) + '" width="28" height="28" rx="7" fill="#fff" stroke="' + (o ? '#2F6FD8' : '#8794AE') + '" stroke-width="2.6"/>' + text(X + 78, y(i) + 8, q, o ? B : {}), KP({ on: o ? 2 : 1, now: o ? ['2@ticket', '5@ticket'] : [], wait: o ? '@ticket' : '@morning' })); });
    s += part(text(X + W1 - 36, y(2) + 8, 'Ticket', { a: 'end', s: 'font-weight:650;fill:#2F5FAE' }), KP({ on: 2, now: [], wait: '@ticket' }));
    // its speed: over the line of the ticket and under the line of the page
    s += W.speed('m17', CX, CY, 186, { on: 1, now: ['1@leak'], wait: '@slow' }, { num: 22, marks: [[1, 'Ticket', { on: 3, now: ['3@one'], wait: '@one' }, '#2F5FAE', 44, 0], [14.4, 'Page', { on: 3, now: [], wait: '@value' }, W.BAD, 22, 16]] }) + part(big(CX, CY + 62, '3', 46, '#2F6FD8') , KP({ on: 1, now: [], wait: '@slow' })) + part(text(CX, CY + 98, 'Burn rate of the leak', M), KP({ on: 1, now: [], wait: '@slow' }));
    s += part('<rect class="own" x="' + X + '" y="436" width="' + W1 + '" height="58" rx="14" fill="#E9F0FB" stroke="#8DA3C4" stroke-width="1.8"/>' + text(X + 24, 473, 'Ticket: burn rate above 1, for 3 days', { s: 'font-weight:650;fill:#2F5FAE' }), KP({ on: 3, now: [], wait: '@above' }));
    s += k.duo(X, 516, W1, '3 of 30 days', '10% of the budget is used', { on: 4, off: 6, now: ['4@three', '4@ten'], wait: '@three' }, '#2F5FAE');
    s += part('<g class="own"><path d="M1146,530 a20,20 0 1 0 11,30 a17.500,17.500 0 0 1 -11,-30 Z" fill="#5F78A6"/></g>', KP({ on: 6, now: [], wait: '@sleep' })) + t.who(k.FRIDA, 800, 596, 1, { on: 6, now: ['6@sleep'], wait: '@nobody' }, {}, 'Frida') + k.duo(870, 516, 314, 'Frida sleeps', 'No alarm in the night', { on: 6, now: ['6@sleep'], wait: '@nobody' }, OKC);
    s += t.who('Leo', 146, 596, 1, { on: 6, now: ['6@leo'], wait: 0 }) + k.duo(236, 516, 440, 'Leo, in the morning', 'Looks for the cause', { on: 6, now: ['6@leo'], wait: 0 }, C.BLUE[1], {}, { on: 6, wait: '@cause' });
    return { s: s, dy: 0, go: each(6, function (n, mv) { if (mv && n === 1) W.turn('m17', mv, 0, [[L(1, '@slow', 0) + 200, 3, 800]]); else W.turn('m17', false, n ? 3 : 0); }) };
  };

  // step 19: each alarm goes to its place
  S[19] = function () {
    var s = '', X = 96, W0 = 372, PXX = 560, PW = 624, SX = 796, SW = 372, P = [['Page', 'Wakes a person', 'alarm', '#B4553F', 104, 202], ['Ticket', 'Work for the day', 'ticket', '#3F74C4', 320, 82], ['Dashboard', 'You look', 'dashboard', '', 416, 142], ['Delete', '', 'bin', '', 572, 74]];
    P.forEach(function (q, i) { var y = q[4], h = q[5], my = y + h / 2; s += part('<rect class="hl" x="' + (PXX - 6) + '" y="' + (y - 5) + '" width="' + (PW + 12) + '" height="' + (h + 10) + '" rx="18"/><rect class="sheet" x="' + PXX + '" y="' + y + '" width="' + PW + '" height="' + h + '" rx="13"/>' + k.known(q[2], PXX + 40, my, 48, q[3] ? { c: q[3] } : 0) + text(PXX + 74, my + (q[1] ? -4 : 8), q[0], B) + (q[1] ? text(PXX + 74, my + 26, q[1], { c: 'k', s: 'font-size:20px' }) : ''), KP({ on: 1, now: [['6@night'], ['4@ticket'], ['2@dashboard', '3@there'], ['5@deletes']][i], wait: L(1, '@place', 0) + (i - 3) * 160 })); });
    // the four rows of the week, and where they go
    var R = [['Processor busy', 428, 2, '@goes'], ['Program restarted', 492, 3, '@go'], ['Disk half full', 335, 4, '@ticket'], ['Test server', 583, 5, '@deletes']], y0 = function (i) { return 128 + i * 70; };
    s += part('<rect class="own" x="' + (X - 6) + '" y="112" width="' + (W0 + 12) + '" height="286" rx="18" fill="#EDF1F8" stroke="#C3CDDD" stroke-width="1.5"/>', KP({ on: 0, now: [] }));
    R.forEach(function (q, i) { var dead = i === 3; s += '<g id="v18' + i + '">' + (i === 2 ? W.alarm(X + 4, y0(i), W0 - 8, q[0], '', { on: 0, off: '4@almost', now: ['1@list', '4@disk'] }) + W.alarm(X + 4, y0(i), W0 - 8, 'Disk almost full', '', { on: 4, now: [], wait: '@almost' }) : dead ? W.alarm(X + 4, y0(i), W0 - 8, q[0], '', { on: 0, now: ['1@list', '5@test'] }) : W.alarm(X + 4, y0(i), W0 - 8, q[0], '', { on: 0, now: ['1@list', q[2] + q[3]] })) + '</g>'; });
    s += part('<path class="own" d="M' + (SX + 50) + ',609 h130" stroke="#B4553F" stroke-width="3.6" stroke-linecap="round"/>', KP({ on: 5, now: [], wait: '@alarms' }));
    s += part(text(X + 6, 432, 'It helps to find the cause', { s: GRN }), KP({ on: 3, off: 4, now: [], wait: '@help' })) + part(text(X + 6, 432, 'It is a cause', { s: B.s }), KP({ on: 2, off: 3, now: [], wait: '@cause' })) + part(text(X + 6, 432, 'Only when it is almost full', { s: B.s }), KP({ on: 4, off: 5, now: [], wait: '@only' }));
    // three symptoms for the night
    ['Customers cannot pay', 'The shop is very slow', 'The shop does not answer'].forEach(function (q, i) { s += W.alarm(SX, 114 + i * 63, SW, q, '', { on: 7, now: ['7' + ['@customers', '@slow', '@answer'][i]], wait: ['@customers', '@shop', '@shop#2'][i] }, 'bad'); });
    s += part([0, 1, 2].map(function (i) { return '<rect class="own" x="' + SX + '" y="' + (114 + i * 63) + '" width="' + SW + '" height="52" rx="13" fill="none" stroke="#D39C8B" stroke-width="2.4" stroke-dasharray="8 7"/>'; }).join(''), KP({ on: 6, off: 7, now: [], wait: '@three' }));
    s += part(k.tick(X + 116, 255) + text(X + 142, 263, 'All sorted', { s: GRN }), KP({ on: 5, now: [], wait: '@alarms+900' }));
    s += part(sheet(X - 6, 462, W0 + 12, 180) + text(X + W0 / 2, 504, 'Alarms that can wake Frida', { a: 'middle', s: B.s }), KP({ on: 1, now: ['6@three'], wait: 0 })) + k.roll('n18', X + W0 / 2, 588, ['200', '110', '60', '20', '0', '3'], 76, { on: 1, wait: 0 }, { a: 'middle' });
    s += part(text(X + W0 / 2, 622, 'in one week', M), KP({ on: 1, off: '6@three', now: [], wait: 0 })) + part(text(X + W0 / 2, 622, 'kinds of alarms', M), KP({ on: 6, now: [], wait: '@three' }));
    return { s: s, dy: 0, go: each(7, function (n, mv) { R.forEach(function (q, i) { var D = [SX - X - 4, q[1] - y0(i)], u; if (mv && n === q[2]) { u = L(n, q[3], 0); k.fly('v18' + i, mv, [[0, [0, 0], 1], [u, [0, 0], 1, E], [u + 900, D, 1]]); } else k.fly('v18' + i, false, [[0, n >= q[2] ? D : [0, 0], 1]]); });
      if (n >= 2 && n <= 5) k.rollTo('n18', 6, mv, n - 2, [[L(n, R[n - 2][3], 0) + 900, n - 1]]); else if (n === 6) k.rollTo('n18', 6, mv, 4, [[L(6, '@three', 0), 5]]); else k.rollTo('n18', 6, false, n < 2 ? 0 : 5); }) };
  };

  // step 20: the note of the page
  S[20] = function () {
    k.dir = 'bookshop-watch';
    var s = '', X = 96, W1 = 424, TX = 536, TW = 648, y = function (i) { return 176 + i * 36; };
    s += part(sheet(X, 104, W1, 534), KP({ on: 1, now: ['2@note'], wait: 0 })) + W.alarm(X + 18, 122, W1 - 36, 'Customers cannot pay', '02:00', { on: 1, now: ['2@page'], wait: 0 }, 'bad');
    [['1', 'What does it mean?', 'Payments fail', '@mean', 3, '@payments'], ['2', 'What do I look at first?', 'The store Redis', '@first', 3, '@store'], ['3', 'Who can help me?', 'Leo', '@who', 3, '@note']].forEach(function (q, i) { var yy = 232 + i * 122; s += part('<path d="M' + (X + 24) + ',' + (yy - 14) + ' h' + (W1 - 48) + '" stroke="#E3E7EF" stroke-width="1.8"/><circle cx="' + (X + 42) + '" cy="' + (yy + 25) + '" r="16" fill="' + NAVY + '"/>' + big(X + 42, yy + 33, q[0], 22, '#fff'), KP({ on: 2, now: [], wait: L(2, '@three', 0) + i * 160 })) + part('<rect class="hl" x="' + (X + 68) + '" y="' + (yy - 4) + '" width="' + (W1 - 84) + '" height="92" rx="10"/>' + text(X + 76, yy + 33, q[1], B), KP({ on: 3, now: ['3' + q[3]].concat(i === 1 ? ['4@look'] : []), wait: q[3] })) + part(text(X + 76, yy + 72, q[2], { s: 'font-size:26px;font-weight:650;fill:#2F5FAE' }), KP({ on: 4, now: [], wait: q[5] })); });
    s += part('<rect class="own" x="' + (X + 18) + '" y="578" width="' + (W1 - 36) + '" height="46" rx="11" fill="#E1F0E6" stroke="#8CBF9F" stroke-width="1.6"/>' + k.tick(X + 44, 601) + text(X + 70, 609, 'The note is correct', { s: 'font-weight:650;fill:#1F5B3E' }), KP({ on: 6, now: [], wait: '@note' }));
    // at first: nobody thinks fast; then the test on the laptop
    s += part(sheet(TX, 104, TW, 260) + '<g class="own"><path d="M' + (TX + 112) + ',188 a46,46 0 1 0 24,66 a40,40 0 0 1 -24,-66 Z" fill="#5F78A6"/></g>' + big(TX + 390, 230, '02:00', 76) + text(TX + 390, 290, 'Nobody thinks fast', M), KP({ on: 1, off: 5, now: ['1@two'], wait: 0 }));
    s += t.term(TX, 104, TW, 260, 'Terminal', { on: 5, now: [], wait: 0 }) + t.cmd(TX + 12, y(0), TW - 24, '$ docker compose start --wait redis', { on: 5, now: ['5@starts'], wait: '@starts' }) + t.cmd(TX + 12, y(1), TW - 24, ' Container bookshop-watch-redis-1 Healthy', { on: 5, now: [], wait: '@store' }) + t.cmd(TX + 12, y(2), TW - 24, '$ curl -X POST localhost:8000/pay', { on: 5, now: ['5@pays'], wait: '@pays' }) + t.cmd(TX + 12, y(3), TW - 24, 'paid: order 202', { on: 6, now: ['6@paid'], wait: '@answers' });
    s += k.shopBox(TX, 392, TW, 94, { on: 4, now: ['6@shop'], wait: 0 }) + k.redisBox(TX, 544, TW, 94, { on: 4, off: '5@store', now: ['4@redis'], wait: 0 }, { state: 'dead' }) + k.redisBox(TX, 544, TW, 94, { on: 5, now: ['5@store'], wait: '@store' }, { state: 'new' });
    s += part('<path class="own" d="M' + (TX + TW / 2) + ',492 v10 M' + (TX + TW / 2) + ',528 v10" stroke="#B4553F" stroke-width="4" stroke-linecap="round"/>' + k.xmark(TX + TW / 2, 515), KP({ on: 4, off: '5@store', now: [], wait: 0 })) + part('<path class="own" d="M' + (TX + TW / 2) + ',492 V538" stroke="#3F8F5F" stroke-width="4" stroke-linecap="round"/>', KP({ on: 5, now: [], wait: '@store' }));
    return { s: s, dy: 0 };
  };
})();
