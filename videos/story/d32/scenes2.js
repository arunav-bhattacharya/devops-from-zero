/* Steps 4 and 5: the wedding, one time. First the cards have only a number: Anna does not come, and Ben and Clara must move. Then the cards have names: nobody moves. */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, text = k.text, L = k.when, KP = t.KP, B = t.B, H = k.h32, o = H.o, each = H.each, w = H.wed, E = 'cubic-bezier(.45,0,.2,1)', N = ['Anna', 'Ben', 'Clara'];
  // the way back of a guest, over the heads: from place i to place i - 1
  var way = function (i, op) { var a = w.at(w.U[i], 34, 58), b = w.at(w.U[i - 1], 34, 58), x0 = a[0] - 24, y0 = a[1] - 4, x1 = b[0] + 40, y1 = b[1] + 6; return t.ar('M' + x0 + ',' + y0 + ' C' + (x0 - 20) + ',' + (y0 - 74) + ' ' + (x1 + 54) + ',' + (y1 - 50) + ' ' + (x1 + 11) + ',' + (y1 - 6), [x1, y1], op, '#B4553F', { a: 146, w: 5, k: 1.7 }); };
  var list = function (y0, now) { return t.paper(96, 104, 264, 262, 'List of guests', '#A9772A', now); }, row = function (i, n, op, c) { return part('<rect class="hl" x="108" y="' + (178 + i * 58) + '" width="240" height="50" rx="9"/>' + (n[0] ? text(126, 212 + i * 58, n[0], { s: 'font-size:26px;font-weight:700;fill:#5A6884' }) : '') + text(164, 212 + i * 58, n[1], { s: 'font-size:26px;font-weight:650' + (c ? ';fill:' + c : '') }), KP(op)); };

  S[4] = function () {
    var s = '', i;
    for (i = 0; i < 3; i++) s += w.chair(i, { on: 0, now: [] }, 'ch4' + i);
    s += w.guest(0, o(2, '@anna', ['2@anna']), 'g40', 'Anna') + w.guest(1, o(2, '@ben', ['2@ben']), 'g41', 'Ben') + w.guest(2, o(2, '@clara', ['2@clara']), 'g42', 'Clara') + w.table({ on: 0, now: [] });
    [1, 2].forEach(function (n) { s += w.card(n - 1, String(n), { on: 0, now: ['1@card', '1@number', '4@' + (n === 1 ? 'one' : 'two')] }, 'cd4' + n); });
    s += w.card(2, '3', { on: 0, now: ['1@card', '1@number'] }, 'cd43');
    s += list(0, o(2, '@list', ['2@list'])) + row(0, ['1', 'Anna'], o(2, '@anna', ['2@first'], '3@takes')) + row(1, ['2', 'Ben'], o(2, '@ben', ['2@second'], '4@ben')) + row(2, ['3', 'Clara'], o(2, '@clara', ['2@third'], '4@clara'));
    s += row(0, ['1', 'Anna'], o(3, '@takes', [], '4@ben'), '#A03E28') + part('<path class="own" d="M158,' + 203 + ' h76" stroke="#A03E28" stroke-width="4" stroke-linecap="round"/>', KP(o(3, '@takes', [], '4@ben'))) + row(0, ['1', 'Ben'], o(4, '@ben', ['4@first'])) + row(1, ['2', 'Clara'], o(4, '@clara', ['4@clara']));
    s += way(1, o(4, '@go')) + way(2, o(4, '@two'));
    s += k.duo(96, 420, 334, 'One guest does not come', 'Two guests move', o(5, '@one', ['5@move']), '#C07F6E', { c: 'badt' }, o(5, '@move'));
    return { s: s, dy: 0, go: each(5, function (n, mv) {
      var u, b = w.step(-1), m = function (id, on, word, lead) { if (n < on) k.fly(id, false, [[0, [0, 0], 1]]); else if (n > on || !mv) k.fly(id, false, [[0, b, 1]]); else { u = L(on, word, 0) + (lead || 0); k.fly(id, mv, [[0, [0, 0], 1], [u, [0, 0], 1, E], [u + 900, b, 1]]); } };
      m('g41', 4, '@go'); m('g42', 4, '@must#2');
      if (n < 3) k.see('g40', 1); else if (n > 3 || !mv) k.see('g40', 0); else { u = L(3, '@cannot', 0); k.fly('g40', mv, [[0, [0, 0], 1], [u, [0, 0], 1, 'ease-in'], [u + 700, [-70, -50], 0]]); }
      ['cd43', 'ch42'].forEach(function (id) { if (n < 5) k.see(id, 1); else if (mv) k.fade(id, mv, L(5, '@only', 0), 0, 500); else k.see(id, 0); }); }) };
  };

  S[5] = function () {
    var s = '', i;
    for (i = 0; i < 3; i++) s += w.chair(i, { on: 0, now: [] }, 'ch5' + i);
    for (i = 0; i < 3; i++) s += w.guest(i, { on: 0, now: i ? ['4@else'] : [] }, 'g5' + i); s += w.table({ on: 0, now: [] });
    for (i = 0; i < 3; i++) s += w.card(i, N[i], Object.assign({ on: 0, now: ['1@' + N[i].toLowerCase()].concat(i === 1 ? ['3@card'] : []) }, i ? { off: i === 1 ? '3@same' : '4@name' } : {}), 'cd5' + i);
    s += w.card(1, 'Ben', o(3, '@same', []), 'cd5b', 'ok') + w.card(2, 'Clara', o(4, '@name', []), 'cd5c', 'ok');
    [1, 2].forEach(function (i) { var p = w.at(w.U[i], 34, 50); s += t.ok(p[0] + 58, p[1] + 14, i === 1 ? o(3, '@place') : o(4, '@nobody')); });
    s += list(0, { on: 0, now: [] }) + row(0, ['', 'Anna'], { on: 0, off: '2@anna', now: [] }) + row(1, ['', 'Ben'], { on: 0, now: ['3@ben'] }) + row(2, ['', 'Clara'], { on: 0, now: [] }) + row(0, ['', 'Anna'], o(2, '@anna'), '#6B7690') + part('<path class="own" d="M158,203 h76" stroke="#6B7690" stroke-width="4" stroke-linecap="round"/>', KP(o(2, '@anna')));
    s += k.duo(96, 420, 334, 'One card goes away', 'Nobody else moves', o(2, '@card', ['4@nobody']), C5, { c: 'k' }, o(2, '@chair', [], '4@nobody')).replace('Nobody else moves', 'Her chair goes too') + t.txt(120, 493, 'Nobody else moves', o(4, '@nobody'), { s: 'font-weight:650;fill:#2B6B49' });
    return { s: s, dy: 0, go: each(4, function (n, mv) {
      if (n < 2) k.see('g50', 1); else if (n > 2 || !mv) k.see('g50', 0); else { var u = L(2, '@cannot', 0); k.fly('g50', mv, [[0, [0, 0], 1], [u, [0, 0], 1, 'ease-in'], [u + 700, [-70, -50], 0]]); }
      [['cd50', '@card'], ['ch50', '@chair']].forEach(function (q) { if (n < 2) k.see(q[0], 1); else if (n > 2 || !mv) k.see(q[0], 0); else k.fade(q[0], mv, L(2, q[1], 0), 0, 400); }); }) };
  };
  var C5 = k.COL.OK[1];
})();
