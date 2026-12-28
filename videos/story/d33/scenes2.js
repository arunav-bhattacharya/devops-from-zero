/* Steps 4 to 6: the library, one time, and its pairs. The first clerk has a full catalogue, the second one an empty catalogue, so she buys each book again. */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, text = k.text, L = k.when, KP = t.KP, B = t.B, NAVY = k.NAVY, C = k.COL, H = k.h33, o = H.o, each = H.each, mono = H.mono, NM = ['Tea', 'Maps', 'Birds'], E = 'cubic-bezier(.45,0,.2,1)';
  var RY = function (i) { return 200 + i * 54; }, LX = 96, LW = 250, BX = 384, BW = 356, TT = 'font-size:26px;font-weight:650';
  var wish = function (op) { return t.paper(LX, 100, LW, 240, 'List of wishes', '#A9772A', op); };
  var wrow = function (i, op, c) { return part('<rect class="hl" x="' + (LX + 10) + '" y="' + (RY(i) - 33) + '" width="' + (LW - 20) + '" height="48" rx="9"/>' + text(LX + 28, RY(i), NM[i], { s: TT + (c ? ';fill:' + c : '') }), KP(op)); };
  var crow = function (i, op, c) { return part('<rect class="hl" x="' + (BX + 14) + '" y="' + (RY(i) - 33) + '" width="' + (BW - 28) + '" height="48" rx="9"/>' + text(BX + 24, RY(i), NM[i], { s: TT + (c ? ';fill:' + c : '') }) + text(BX + BW / 2 + 18, RY(i), 'shelf ' + (3 - i), { s: 'font-size:26px' + (c ? ';fill:' + c : '') }), KP(op)); };
  var lev = function (i) { return 2 - i; }, levels = function (op) { return part([0, 1, 2].map(function (l) { return text(H.SX - 158, H.SY - H.SZ * ([10, 58, 106][l] + 26) - 22, String(l + 1), { a: 'middle', s: 'font-size:26px;font-weight:700;fill:#5A6884' }); }).join(''), KP(op)); };
  var bad = function (x, y, w, h, op) { return part('<rect class="own" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="10" fill="none" stroke="#B4553F" stroke-width="3" stroke-dasharray="8 7"/>', KP(op)); };

  S[4] = function () {
    var s = '', p = H.spot(0, 0);
    s += H.shelf({ on: 0, now: ['2@shelf', '5@equal'] }) + levels(o(2, '@shelf')) + H.title(2, 0, 'Tea', { on: 0, now: ['2@book'] }) + H.title(1, 0, 'Maps', { on: 0, now: ['2@book'] });
    s += H.clerk(400, 540, 1.9, H.WHO[0], 'Clerk', { on: 0, now: ['2@clerk', '3@walk'] });
    s += wish(o(1, '@list', ['1@list', '3@list'])) + [0, 1, 2].map(function (i) { return wrow(i, o(1, L(1, '@books', 0) + i * 160, i === 2 ? ['4@list'] : [])); }).join('');
    s += H.open(BX, 100, BW, 240, 'Catalogue', 'Place', o(2, '@catalogue', ['2@catalogue', '3@catalogue', '4@catalogue'])) + [0, 1].map(function (i) { return crow(i, o(2, L(2, '@says', 0) + i * 200)); }).join('');
    // he compares the two papers; he does not go to the shelf
    s += t.ar('M560,470 H700', [714, 470], o(3, '@walk', [], '3@compares'), '#B4553F', { w: 5, dash: 1 }) + t.no(637, 470, o(3, '@walk+300', [], '3@compares'));
    s += [0, 1].map(function (i) { return t.ok(365, RY(i) - 8, o(3, L(3, '@compares', 0) + 300 + i * 260)); }).join('');
    s += bad(BX + 16, RY(2) - 32, BW - 32, 46, o(4, '@not', [], '4@writes')) + t.no(365, RY(2) - 8, o(4, '@not', [], '4@writes')) + t.txt(BX + 24, RY(2), 'Not here', o(4, '@not', [], '4@writes'), { c: 'badt' });
    s += H.title(0, 0, 'Birds', o(4, '@buys', ['4@buys']), 'b4') + crow(2, o(4, '@writes', ['4@writes']), H.GOOD) + t.ok(365, RY(2) - 8, o(4, '@writes+300'));
    s += t.tag('Nothing to do', 637, 440, o(5, '@nothing', ['5@nothing'])) + [0, 1, 2].map(function (i) { return t.ok(BX + BW + 22, RY(i) - 8, o(5, L(5, '@equal', 0) + i * 120)); }).join('');
    return { s: s, dy: 0, go: each(5, function (n, mv) { if (n === 4 && mv) { var u = L(4, '@buys', 0); k.fly('b4', mv, [[0, [-430, 30], 0], [u, [-430, 30], 0], [u + 120, [-430, 30], 1, E], [u + 1000, [0, 0], 1]]); } else k.fly('b4', false, [[0, [0, 0], n < 4 ? 0 : 1]]); }) };
  };

  S[5] = function () {
    var s = '', i;
    s += H.shelf({ on: 0, now: [] }) + levels({ on: 0, now: [] }) + [0, 1, 2].map(function (i) { return H.title(lev(i), 0, NM[i], { on: 0, now: ['2@books'] }); }).join('');
    s += H.clerk(230, 554, 1.62, H.WHO[0], 'First clerk', { on: 0, now: [] }) + H.clerk(560, 554, 1.62, H.WHO[1], 'Second clerk', o(1, '@second', ['1@second', '4@she']), 'c5');
    s += wish({ on: 0, now: ['1@list'] }) + [0, 1, 2].map(function (i) { return wrow(i, { on: 0, now: [] }); }).join('');
    s += H.open(BX, 100, BW, 240, 'His catalogue', 'Place', { on: 0, now: [], off: '1@but' }) + [0, 1, 2].map(function (i) { return crow(i, { on: 0, now: [], off: '1@but' }); }).join('');
    s += H.open(BX, 100, BW, 240, 'Her catalogue', 'Place', o(1, '@but', ['1@catalogue', '2@catalogue', '3@catalogue']), '#5B7195') + t.txt(BX + BW / 4 + 4, 258, 'Empty', o(1, '@empty', ['1@empty'], '3@buys'), { a: 'middle', s: 'font-size:30px;font-weight:650;fill:#8E3A26' });
    s += t.ar('M632,446 V368', [632, 354], o(2, '@looks', [], 3), NAVY, { a: -90, w: 5 }) + t.ar('M672,470 H756', [770, 470], o(2, '@stand', [], 3), '#B4553F', { w: 5, dash: 1 }) + t.no(712, 470, o(2, '@only', [], 3));
    s += [0, 1, 2].map(function (i) { var w = L(3, '@buys', 0) + i * 620; return H.title(lev(i), 1, NM[i], o(3, w), 'n5' + i) + crow(i, o(3, w + 700)); }).join('');
    s += [0, 1, 2].map(function (i) { var a = H.spot(lev(i), 0), b = H.spot(lev(i), 1); return t.no(b[0] + 58, b[1] - 6, o(4, L(4, '@two', 0) + i * 160)); }).join('') + t.tag('Each book two times', 706, 376, o(4, '@two', ['4@two']));
    return { s: s, dy: 0, go: each(4, function (n, mv) { [0, 1, 2].forEach(function (i) { if (n === 3 && mv) { var u = L(3, '@buys', 0) + i * 620; k.fly('n5' + i, mv, [[0, [-360, 60], 0], [u, [-360, 60], 0], [u + 100, [-360, 60], 1, E], [u + 760, [0, 0], 1]]); } else k.fly('n5' + i, false, [[0, [0, 0], n < 3 ? 0 : 1]]); }); if (n === 1 && mv) { var v = L(1, '@second', 0); k.fly('c5', mv, [[0, [0, 60], 0], [v, [0, 60], 0, E], [v + 600, [0, 0], 1]]); } else k.fly('c5', false, [[0, [0, 0], n < 1 ? 0 : 1]]); }) };
  };

  // step 6: the pairs, then the point where the picture stops
  S[6] = function () {
    var s = '', G = 4, ev = function (q) { return { on: +q[0], wait: q.slice(1), off: G }; }, R = [
      ['The list of wishes', 'The books that we must have', '1@list', 'The Terraform files', 'main.tf', '1@terraform', 'source'],
      ['The books on the shelves', 'They really stand there', '1@books', 'The real containers', 'tea-db-calm-owl', '1@containers', 'docker'],
      ['The catalogue', 'Which book is on which shelf', '2@catalogue', 'The state', 'Which real thing belongs to which line', '2@state', ''],
      ['The second clerk', 'Her catalogue is empty', '3@second', 'Terraform on the laptop of Zoe', 'Its state is empty', '3@terraform', 'laptop']];
    var icon = [function (x, y) { return k.known('document', x, y, 68, { c: '#A9772A' }); },
      function (x, y) { return '<g class="own">' + [['#5E8A5A', -26, 50], ['#3F74C4', -8, 58], ['#8E6AAE', 10, 46]].map(function (q) { return '<rect x="' + (x + q[1]) + '" y="' + (y + 28 - q[2]) + '" width="16" height="' + q[2] + '" rx="2.500" fill="' + k.twoTone(q[0]) + '"/><path d="M' + (x + q[1] + 4) + ',' + (y + 38 - q[2]) + ' h8" stroke="#fff" stroke-width="3" stroke-linecap="round"/>'; }).join('') + '<rect x="' + (x - 34) + '" y="' + (y + 28) + '" width="68" height="7" rx="3" fill="#C6A878"/></g>'; },
      function (x, y) { return '<g class="own"><path d="M' + (x - 36) + ',' + (y - 24) + ' h30 q6,0 6,6 q0,-6 6,-6 h30 v48 h-30 q-6,0 -6,5 q0,-5 -6,-5 h-30 Z" fill="#FFFDF6" stroke="#8A6A44" stroke-width="3" stroke-linejoin="round"/><path d="M' + x + ',' + (y - 18) + ' v44 M' + (x - 28) + ',' + (y - 10) + ' h18 M' + (x - 28) + ',' + y + ' h18 M' + (x + 10) + ',' + (y - 10) + ' h18 M' + (x + 10) + ',' + y + ' h18" stroke="#8A6A44" stroke-width="2.400" stroke-linecap="round"/></g>'; },
      function (x, y) { return H.face(x, y + 36, .84, 'cu22'); }];
    var note = function (x, y) { return '<g class="own"><rect x="' + (x - 27) + '" y="' + (y - 28) + '" width="54" height="62" rx="7" fill="#FFFDF6" stroke="#B9A77C" stroke-width="2.400"/>' + [0, 1, 2, 3].map(function (i) { return '<path d="M' + (x - 18 + i * 12) + ',' + (y - 35) + ' v13" stroke="#7D8CA8" stroke-width="4" stroke-linecap="round"/>'; }).join('') + '<path d="M' + (x - 17) + ',' + (y - 6) + ' h34 M' + (x - 17) + ',' + (y + 7) + ' h34 M' + (x - 17) + ',' + (y + 20) + ' h22" stroke="#B9A77C" stroke-width="3" stroke-linecap="round"/></g>'; };
    R.forEach(function (q, i) { var y = 104 + i * 136;
      s += part('<rect class="hl" x="90" y="' + (y - 6) + '" width="462" height="128" rx="18"/><rect class="own" x="96" y="' + y + '" width="450" height="116" rx="14" fill="#FBF6EC" stroke="#CDB88E" stroke-width="1.6"/>' + icon[i](156, y + 58) + text(212, y + 51, q[0], { s: 'font-size:26px;font-weight:650' }) + text(212, y + 87, q[1], { c: 'k' }), KP(Object.assign(ev(q[2]), { now: [q[2]] })));
      s += t.ar('M562,' + (y + 58) + ' H628', [642, y + 58], ev(q[5]), NAVY, { w: 4 }) + part('<rect class="hl" x="650" y="' + (y - 6) + '" width="540" height="128" rx="18"/><rect class="sheet" x="656" y="' + y + '" width="528" height="116" rx="14"/>' + (q[6] ? k.known(q[6], 716, y + 58, 70) : note(716, y + 56)) + text(770, y + 50, q[3], { s: 'font-size:26px;font-weight:650' }) + (i < 2 ? mono(770, y + 87, q[4], 21, { b: 500 }) : text(770, y + 87, q[4], { c: 'k', s: i === 3 ? 'fill:#8E3A26;font-weight:650' : '' })), KP(Object.assign(ev(q[5]), { now: [q[5]] }))); });
    // a clerk can look at the shelf
    var Y = 100, Y2 = 384;
    s += H.box(96, Y, 1088, 262, text(124, Y + 44, 'In the library', { s: 'font-size:26px;font-weight:650' }), o(4, 0)) + part('<g class="own">' + ['#5E8A5A', '#3F74C4', '#8E6AAE', '#5E8A5A', '#3F74C4', '#8E6AAE'].map(function (c, i) { var h = [120, 140, 112][i % 3]; return '<rect x="' + (846 + i * 40) + '" y="' + (Y + 212 - h) + '" width="35" height="' + h + '" rx="4" fill="' + k.twoTone(c) + '"/><rect x="' + (852 + i * 40) + '" y="' + (Y + 230 - h) + '" width="23" height="14" rx="2" fill="#fff"/>'; }).join('') + '<rect x="826" y="' + (Y + 212) + '" width="280" height="13" rx="4" fill="#C6A878"/><path d="M826,' + (Y + 50) + ' v180 M1106,' + (Y + 50) + ' v180" stroke="#C6A878" stroke-width="12" stroke-linecap="round"/></g>', KP(o(4, 0, ['4@look'])));
    s += part('<g id="w6">' + k.halo(330, Y + 224, 40, 14) + k.draw('Figure', 330, Y + 226, 2.05, H.WHO[0]) + '</g>', KP(o(4, 0, ['4@clerk']))) + t.txt(560, Y + 110, 'He can see the books', o(4, '@look'), { a: 'middle', s: 'font-size:26px;font-weight:650;fill:#2B6B49' }) + t.ok(560, Y + 146, o(4, '@look'));
    // Terraform looks only into its notebook
    s += H.box(96, Y2, 1088, 262, text(124, Y2 + 44, 'In Terraform', { s: 'font-size:26px;font-weight:650' }), o(5, 0));
    s += H.nb(124, Y2 + 74, 290, 160, 'State', o(5, 0, ['5@state'])) + t.txt(269, Y2 + 180, 'Empty', o(5, 0), { a: 'middle', s: 'font-size:28px;font-weight:650;fill:#8E3A26' }) + t.ar('M520,' + (Y2 + 150) + ' H442', [428, Y2 + 150], o(5, '@terraform'), NAVY, { a: 180, w: 5 }) + part(k.known('terraform', 580, Y2 + 150, 96), KP(o(5, '@terraform', ['5@terraform'])));
    s += t.ar('M642,' + (Y2 + 150) + ' H748', [762, Y2 + 150], o(5, '@search'), '#B4553F', { w: 5, dash: 1 }) + t.no(700, Y2 + 150, o(5, '@not')) + H.docker(o(5, 0, ['5@things']), 'This morning', { x: 780, y: Y2 + 26, w: 390, h: 210 }) + H.db(800, Y2 + 74, 350, 146, 'calm', o(5, 0), { z: 26 }) + t.txt(975, Y2 + 194, 'Not in its state', o(5, '@not', ['5@not']), { a: 'middle', s: 'font-size:24px;font-weight:700;fill:#fff' });
    return { s: s, dy: 0, go: each(5, function (n, mv) { if (n === 4 && mv) { var u = L(4, '@walk', 0); k.fly('w6', mv, [[0, [0, 0], 1], [u, [0, 0], 1, E], [u + 1300, [420, 0], 1]]); } else k.fly('w6', false, [[0, [n < 4 ? 0 : 420, 0], 1]]); }) };
  };
})();
