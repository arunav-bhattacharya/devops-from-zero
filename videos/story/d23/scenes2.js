/* Steps 5 and 6: the comparison, one time. A cockpit with a row of five switches; the same row stands large at the right. */
(function () {
  var k = KIT, S = k.S, D = k.D, A = D.A, G = k.git, t = k.work, part = k.part, text = k.text, KP = t.KP, L = k.when, X = 690, W = 494, Y = 96, RH = 62, ry = function (i) { return Y + 58 + RH * (i + .5); };
  var head = function (i, dy) { var p = D.cock(10, [-30, 28][i], 76); return [p[0] - 8, p[1] + (dy || 0)]; }, tag = function (i, s, o) { var h = head(i, -30); return part(k.label(h[0], h[1], s), KP(o)); };
  var rows = function (o, more) { return D.SW.map(function (n, i) { return part('<rect class="hl' + (more && more.bad && i === 2 ? ' hbad' : '') + '" x="' + (X + 10) + '" y="' + (ry(i) - 26) + '" width="' + (W - 20) + '" height="52" rx="11"/>' + (i ? '<path d="M' + (X + 20) + ',' + (ry(i) - RH / 2) + ' h' + (W - 40) + '" stroke="#E3E7EF" stroke-width="1.6"/>' : '') + text(X + 28, ry(i) + 9, n, { s: 'font-size:26px;font-weight:600' }), KP(Object.assign({}, o, { now: more && more.now && more.now[i] || [] }))); }).join(''); };
  // the mark that goes along the rows: the look of a pilot
  var eye = function (id, o) { return part('<g id="' + id + '"><rect class="own" x="' + (X + 8) + '" y="-28" width="' + (W - 16) + '" height="56" rx="13" fill="none" stroke="#4F8AEA" stroke-width="5"/></g>', KP(o)); };

  S[5] = function () {
    var s = D.cockpit(A(0, 0, ['1@aircraft'])) + D.panel3(A(0, 0, [], '2@sets'), { set: 0 }) + [1, 2, 3, 4, 5].map(function (n, i) { return D.panel3({ on: 2, wait: L(2, '@sets', 0) + i * 330, off: i < 4 ? 99 : 99 }, { set: n, bad: 2 }); }).join('');
    s += D.pilot(1, 0, A(0, 0, ['4@people'])) + D.pilot(0, D.P1, A(0, 0, ['1@pilot', '2@pilot', '3@pilot'])) + tag(0, 'Pilot', A(1, '@pilot', ['1@pilot']));
    s += t.win(X, Y, W, 384, 'Switches for the start', 'settings', A(1, '@minutes', ['1@flight', '2@switches'])) + rows(A(1, '@minutes'));
    s += [0, 1, 2, 3, 4].map(function (i) { var at = L(2, '@sets', 0) + i * 330, sx = X + W - 124; return D.sw(sx, ry(i), 'off', { on: 1, wait: '@minutes', off: i === 2 ? '2@wrong' : '2@sets+' + (i * 330) }) + (i === 2 ? D.sw(sx, ry(i), 'bad', A(2, '@wrong')) : D.sw(sx, ry(i), 'on', { on: 2, wait: at })); }).join('');
    s += eye('e5', A(3, '@looks', [], 4)) + k.duo(X, 504, W, 'The second look of the pilot', 'All switches seem right', A(3, '@again', ['3@see'], 4), D.CLAY, {}, A(3, '@see', [], 4));
    s += k.duo(X, 504, W, 'Their own mistake', 'They see what they wanted to do', A(4, '@own', ['4@own']), D.CLAY, {}, A(4, '@wanted'));
    var q = head(1, 10); s += part('<g class="own"><circle cx="' + q[0] + '" cy="' + q[1] + '" r="34" fill="#fff" stroke="#2F6FD8" stroke-width="4"/><text x="' + q[0] + '" y="' + (q[1] + 16) + '" text-anchor="middle" style="font-size:46px;font-weight:700;fill:#2F6FD8">?</text></g>', KP(A(4, '@see')));
    return { s: s, dy: 0, go: D.go(4, G.track('e5', [0, ry(0), 1], [1, 2, 3, 4].map(function (i) { return [3, '@looks+' + (300 + i * 420), [0, ry(i), 1], 300]; }))) };
  };

  S[6] = function () {
    var s = D.cockpit(A(0, 0)) + D.panel3(A(0, 0), { set: 5, bad: 2 }) + D.panel3(A(4, '@right'), { set: 5 }), sx = X + W - 196, tx = X + W - 50;
    s += D.pilot(1, D.P2, A(1, '@two', ['1@pilots', '2@other', '5@second'])) + D.pilot(0, D.P1, A(0, 0, ['1@pilots', '2@one'])) + tag(0, 'Pilot', A(1, '@pilots', [], '5@list')) + tag(1, 'Second pilot', A(1, '@pilots', ['2@other'], '5@reviewer')) + tag(0, 'Author', A(5, '@list')) + tag(1, 'Reviewer', A(5, '@reviewer', ['5@reviewer', '6@reviewer']));
    s += t.win(X, Y, W, 384, 'The list for the start', 'document', A(1, '@list', ['1@list'], '5@pull')) + t.win(X, Y, W, 384, 'The pull request', 'pull-request', A(5, '@pull', ['5@pull', '7@request']));
    s += rows(A(1, '@list'), { bad: 1, now: [['2@reads'], [], ['3@third'], [], []] });
    s += [0, 1, 2, 3, 4].map(function (i) { return i === 2 ? D.sw(sx, ry(i), 'bad', A(1, '@list', [], '4@right')) + D.sw(sx, ry(i), 'ok', A(4, '@right')) : D.sw(sx, ry(i), 'on', A(1, '@list')); }).join('');
    var ok = function (i, o) { return part('<g class="own">' + '<circle cx="' + tx + '" cy="' + ry(i) + '" r="18" fill="#3F8F5F"/><path d="M' + (tx - 8) + ',' + (ry(i) + 1) + ' l5.800,6 l10.400,-12.200" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></g>', KP(o)); }, no = part('<g class="own"><circle cx="' + tx + '" cy="' + ry(2) + '" r="16" fill="#fff" stroke="#B4553F" stroke-width="3" stroke-dasharray="6 5"/></g>', KP(A(3, '@answer', [], '4@right')));
    s += ok(0, A(2, '@looks')) + ok(1, A(2, '@answers')) + no + ok(2, A(4, '@right+350')) + ok(3, A(4, '@right+700')) + ok(4, A(4, '@right+950'));
    s += eye('e6', A(2, '@reads', [], 5));
    // below: what they say, the start, the hours between
    s += k.duo(X, 504, W, '“Lights?”', '“On.”', A(2, '@reads', ['2@answers'], 3), 0, {}, A(2, '@answers', [], 3)) + k.duo(X, 504, W, '“Window heat?”', 'No answer', A(3, '@third', ['3@answer'], 4), D.CLAY, {}, A(3, '@not', [], 4));
    s += part('<rect class="hl" x="' + (X - 6) + '" y="498" width="' + (W + 12) + '" height="136" rx="22"/><g class="own"><rect x="' + X + '" y="504" width="' + W + '" height="124" rx="16" fill="#E3EDF8" stroke="#A9BEDD" stroke-width="1.6"/><path d="M' + (X + 1) + ',594 h' + (W - 2) + ' v18 a15,15 0 0 1 -15,15 H' + (X + 16) + ' a15,15 0 0 1 -15,-15 Z" fill="#A9B2C4"/><path d="M' + (X + 24) + ',611 h' + (W - 48) + '" stroke="#fff" stroke-width="4" stroke-dasharray="30 22"/></g>', KP(A(4, '@only', [], 5))) + D.plane('a6', 0, 562, 1.8, A(4, '@only', [], 5));
    s += k.duo(X, 504, 238, 'The list', 'pull request', A(5, '@list', ['5@pull'], 6), 0, {}, A(5, '@pull', [], 6)) + k.duo(X + 256, 504, 238, 'Second pilot', 'reviewer', A(5, '@second', ['5@reviewer'], 6), 0, {}, A(5, '@reviewer', [], 6));
    s += k.duoI('schedule', X, 504, W, 'One thing is different', 'A reviewer often reads later', A(6, '@different', ['6@hours'], 7), {}, A(6, '@hours', [], 7));
    s += k.duoI('pull-request', X, 504, W, 'Why is the change there?', 'The page must say it', A(7, '@must', ['7@why']), {}, A(7, '@say'));
    var R = X + 110;
    return { s: s, dy: 0, go: D.go(7, [G.track('e6', [0, ry(0), 1], [[2, '@looks+400', [0, ry(1), 1], 350], [3, '@third-200', [0, ry(2), 1], 400], [4, '@right+500', [0, ry(3), 1], 250], [4, '@right+800', [0, ry(4), 1], 250]]), G.track('a6', [R, 0, 1], [[4, '@starts', [R + 280, 0, 1], 1300]])]) };
  };
})();
