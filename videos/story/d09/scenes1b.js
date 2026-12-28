/* Steps 3 and 4: one travel plan and two copies. The three places stand as the three copies later: the first home left, the kitchen in the middle, the second home right. */
(function () {
  var k = KIT, S = k.S, P = PRO, K = P.K, G = k.git, U = k.U, t = k.work, part = k.part, draw = k.draw, text = k.text, L = k.when, KP = t.KP, B = t.B, o0 = U.o0, AT = U.AT || function (on, w, now, off) { return { on: on, off: off, now: now || [], wait: w }; };
  var CX = [240, 640, 1040], W = 300, Y = 98, RH = 33, DAY = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'], WORD = [0, 0, 'Lake', 'Old town', 0, 'Concert', 'Home'], X = function (i) { return CX[i] - W / 2; }, H = 54 + 7 * RH + 8;
  // the plan: a sheet with seven lines; row i has its middle at rowY(i)
  var rowY = function (r) { return Y + 54 + r * RH + RH / 2; };
  var sheet = function (i, o, name, c, pile) { return part('<rect class="hl" x="' + (X(i) - 6) + '" y="' + (Y - 6) + '" width="' + (W + 12) + '" height="' + (H + 12) + '" rx="17"/><rect class="sheet' + (pile ? ' pile' : '') + '" x="' + X(i) + '" y="' + Y + '" width="' + W + '" height="' + H + '" rx="11"/><path class="own" d="M' + X(i) + ',' + (Y + 44) + ' v-33 a11,11 0 0 1 11,-11 h' + (W - 22) + ' a11,11 0 0 1 11,11 v33 z" fill="' + (c || '#E7EEFA') + '"/>' + text(X(i) + 18, Y + 31, name || 'Travel plan', { s: 'font-size:23px;font-weight:700' }) + DAY.map(function (d, r) { return (r ? '<path class="rule" d="M' + (X(i) + 14) + ',' + (Y + 54 + r * RH) + ' h' + (W - 28) + '"/>' : '') + text(X(i) + 18, rowY(r) + 7.5, d, { c: 'k', s: 'font-size:21px;font-weight:600' }) + (WORD[r] ? text(X(i) + 82, rowY(r) + 7.5, WORD[r], { s: 'font-size:21px' }) : ''); }).join(''), KP(o)); };
  var entry = function (i, r, w, kind, o) { var c = { a: ['#DDF0F0', '#2E8A8C', '#1C5E60'], b: ['#ECE2F6', '#8659B5', '#5B3787'], bad: ['#F9E1DB', '#B4553F', '#8E3A26'], ok: ['#E3F1E7', '#3F8F5F', '#1F5B3E'] }[kind]; return part('<rect class="hl" x="' + (X(i) + 68) + '" y="' + (rowY(r) - 17) + '" width="' + (W - 72) + '" height="34" rx="11"/><g class="own"><rect x="' + (X(i) + 73) + '" y="' + (rowY(r) - 14.5) + '" width="' + (W - 84) + '" height="29" rx="8" fill="' + c[0] + '" stroke="' + c[1] + '" stroke-width="1.6"/></g>' + text(X(i) + 82, rowY(r) + 7.5, w, { s: 'font-size:21px;font-weight:650;fill:' + c[2] }), KP(o)); };
  U.planRow = rowY;
  // the two people: no names
  var ONE = { top: '#D0895F', topD: '#B06F48', hair: '#3A2A22', cut: 'crop', wears: 'jumper', pants: '#4A5568', pantsD: '#3A4456' }, TWO = { top: '#6F8FB8', topD: '#577499', hair: '#A9744F', cut: 'pony', wears: 'cardigan', pants: '#5A5346', pantsD: '#484237' };
  var FY = 530, room = function (i, o) { return part(k.under(CX[i], FY, 84, 56, 1.12) + draw('D09Home', CX[i], FY, 1.12, { tone: i ? 'plum' : 'teal' }), KP(o)); };
  K.D09Home = function (x, y, o) { return P.room(x, y, 84, 56, 58, P.T[o.tone] || P.T.blue, '', '', null) + K.KitchenTable(x - 14, y - 8); };
  var kitchen = function (o) { return part(k.under(CX[1], FY + 6, 118, 76, .86) + draw('Kitchen', CX[1], FY + 6, .86), KP(o)); };
  var man = function (id, who, o, f) { return part('<g id="' + id + '">' + k.halo(0, 0, 30, 14) + draw('Figure', 0, 0, 1.12, Object.assign({}, who, f)) + '</g>', KP(o)); };
  var INK = [[592, 604], [700, 604]], HOME = [[262, 596], [1062, 596]];
  var names = function (o1, o2) { return t.tag('Kitchen', 522, 625, o1) + t.tag('First home', 153, 626, o2) + t.tag('Second home', 918, 625, o2); };

  S[3] = function () {
    var s = kitchen({ on: 1, now: ['1@kitchen'], wait: 0 }) + room(0, AT(2, '@home')) + room(2, AT(2, '@home')) + names(AT(1, '@kitchen'), AT(2, '@home'));
    s += sheet(1, AT(1, '@plan#2', ['1@hangs', '4@new'])) + '<g id="a3">' + sheet(0, AT(2, '@takes', ['2@copy']), 'His copy'.replace('His', 'First'), '#DDF0F0') + '</g><g id="b3">' + sheet(2, AT(2, '@takes', ['2@copy']), 'Second copy', '#ECE2F6') + '</g>';
    s += entry(0, 0, 'Museum', 'a', AT(3, '@museum', ['3@museum'])) + entry(2, 4, 'Boat trip', 'b', AT(3, '@boat', ['3@boat']));
    s += '<g id="c3">' + entry(1, 0, 'Museum', 'a', AT(4, '@changes', ['4@changes'])) + '</g><g id="d3">' + entry(1, 4, 'Boat trip', 'b', AT(4, '@changes', ['4@changes'])) + '</g>';
    s += entry(0, 1, 'Beach', 'a', AT(5, '@beach', ['5@beach'])) + entry(2, 1, 'Market', 'b', AT(5, '@market', ['5@market'])) + entry(1, 1, 'Beach or market?', 'bad', AT(6, '@line', ['6@conflict']));
    s += t.ok(X(1) + W, rowY(0), AT(4, '@merge', [], 6)) + t.ok(X(1) + W, rowY(4), AT(4, '@merge', [], 6));
    s += man('m3', ONE, { on: 1, wait: 0, now: ['1@people', '6@somebody'] }, { pose: 'stand' }) + man('w3', TWO, { on: 1, wait: 0, now: ['1@people', '6@somebody'] }, { pose: 'stand', flip: 1 });
    return { s: s, dy: 0, go: G.go(6, [G.track('a3', [400, 0, 0], [[2, '@takes', [400, 0, 1], 140], [2, '@copy', [0, 0, 1], 1100]]), G.track('b3', [-400, 0, 0], [[2, '@takes', [-400, 0, 1], 140], [2, '@copy', [0, 0, 1], 1100]]), G.track('c3', [-400, 0, 0], [[4, '@changes', [-400, 0, 1], 140], [4, '@go', [0, 0, 1], 900]]), G.track('d3', [400, 0, 0], [[4, '@changes', [400, 0, 1], 140], [4, '@go', [0, 0, 1], 900]]),
      G.track('m3', INK[0], [[2, '@copy', HOME[0], 1300], [6, '@conflict', INK[0], 1300]]), G.track('w3', INK[1], [[2, '@copy', HOME[1], 1300], [6, '@conflict', INK[1], 1300]])]) };
  };

  S[4] = function () {
    var s = kitchen(o0) + room(0, { on: 0, off: 5, now: [] }) + room(2, { on: 0, now: ['4@home'] }) + t.tag('Kitchen', 522, 625, { on: 0, off: 5, now: [] }) + t.tag('First home', 153, 626, { on: 0, off: 5, now: [] }) + t.tag('Second home', 918, 625, { on: 0, now: [] });
    s += sheet(1, { on: 0, now: ['1@plan'] }, 0, 0, 1) + entry(1, 1, 'Market', 'b', o0) + entry(1, 4, 'Boat trip', 'b', { on: 0, now: ['1@wall'] }) + sheet(2, { on: 0, now: ['4@copy'] }, 'Second copy', '#ECE2F6') + entry(2, 1, 'Market', 'b', o0) + entry(2, 4, 'Boat trip', 'b', { on: 0, now: [] }) + t.ok(X(2) + W, rowY(4), AT(4, '@still'));
    s += '<g id="a4">' + sheet(0, { on: 0, now: ['1@copy'] }, 'First copy', '#DDF0F0', 1) + entry(0, 0, 'Museum', 'a', o0) + entry(0, 1, 'Beach', 'a', o0) + part('<rect class="own" x="' + (X(0) + 73) + '" y="' + (rowY(4) - 14.5) + '" width="' + (W - 84) + '" height="29" rx="8" fill="#FBF1EE" stroke="#B4553F" stroke-width="2" stroke-dasharray="7 6"/>' + text(X(0) + 82, rowY(4) + 7.5, 'No boat trip', { s: 'font-size:21px;font-weight:650;fill:#8E3A26' }) + k.xmark(X(0) + W, rowY(4)), KP(AT(2, '@boat'))) + '</g>';
    s += k.duo(90, 160, 300, 'A push with force', 'Over the shared plan', AT(3, '@push', ['3@force'], 5), U.CLAY);
    s += man('m4', ONE, { on: 0, now: ['1@hurry', '5@people'] }, { pose: 'stand' }) + man('w4', TWO, { on: 0, now: ['5@people'] }, { pose: 'stand', flip: 1 });
    s += part(k.bubble(560, 440, 'Beach?', 592), KP(AT(5, '@talk', [], 6))) + part(k.bubble(742, 440, 'Market?', 704), KP(AT(5, '@talk+500', [], 6)));
    // what Git does
    var MK = U.MK; s += t.ide(80, 120, 326, 254, 'Git', AT(5, '@git', ['5@git'])) + ['&lt;&lt;&lt;&lt;&lt;&lt;&lt;', 'Tue  Beach', '=======', 'Tue  Market', '&gt;&gt;&gt;&gt;&gt;&gt;&gt;'].map(function (q, i) { return t.src(90, 192 + i * 38, 306, i + 1, i % 2 ? q : MK(q), AT(5, i % 2 ? '@both' : '@stops', i % 2 ? ['5@both'] : [])); }).join('');
    s += t.who('Tom', 170, 520, 1.5, AT(6, '@person', ['6@tom'])) + part(text(262, 520, 'He decides', B), KP(AT(6, '@decides')));
    return { s: s, dy: 0, go: G.go(6, [G.track('a4', [0, 0, 1], [[1, '@hangs', [CX[1] - CX[0] + 12, 12, 1], 1100]]), G.track('m4', HOME[0], [[1, '@hangs', INK[0], 1200]]), G.track('w4', HOME[1], [[5, '@two', INK[1], 1100]])]) };
  };
})();
