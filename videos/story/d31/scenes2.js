/* Steps 4 and 5: the builder (one time), first with no drawing, then with a drawing, a notebook and the house. */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, draw = k.draw, label = k.label, text = k.text, L = k.when, KP = t.KP, B = t.B, NAVY = k.NAVY, C = k.COL, E = 'cubic-bezier(.45,0,.2,1)';
  var each = function (n, f) { var go = {}, i; for (i = 0; i <= n; i++) (function (j) { go[j] = function (mv) { f(j, mv); }; })(i); return go; };
  var o = function (on, w, now, off) { return { on: on, wait: w, now: now || [], off: off }; };

  S[4] = function () {
    var s = '', Z = 2.5, A = [350, 410], Bx = [930, 410], lawn = function (p, q) { return part(k.under(p[0], p[1], 66, 52, Z) + draw('D31Lawn', p[0], p[1], Z, { U: 58, V: 48 }), KP(q)); };
    s += lawn(A, { on: 0, now: [] }) + part('<g id="h4a">' + draw('D31House', A[0], A[1] - 10, Z, { door: -6, win: [-26, 13] }) + '</g>', KP({ on: 0, now: ['1@house', '3@house'] }));
    s += lawn(Bx, { on: 0, now: [] }) + part(label(930, 578, 'The same house, one more time?'), KP(o(4, '@same', ['4@same'], '5@door')));
    s += part(draw('D31House', Bx[0], Bx[1] - 10, Z, { door: -27, win: [-9, 6, 20], bad: 1 }), KP(o(5, '@door', ['5@door', '5@window'])));
    s += k.builder('bld4', 640, 590, 2.2, { on: 0, now: ['1@builder', '2@head', '5@builder'] }) + part(label(640, 624, 'Builder'), KP({ on: 0, now: ['1@builder'] }));
    // what is in the head
    s += part(k.cloud(640, 200, 300, 150, 644, 396), KP(o(2, '@head', ['2@head'])));
    [['Walls', '@walls'], ['Door', '@door'], ['Windows', '@windows']].forEach(function (q, i) { s += t.txt(640, 168 + i * 38, q[0], o(2, q[1], [], '5@builder'), { a: 'middle', s: 'font-size:26px;font-weight:650' }); });
    s += part('<text x="640" y="232" text-anchor="middle" style="font-size:88px;font-weight:700;fill:#A03E28">?</text>', KP(o(5, '@builder')));
    s += t.txt(640, 306, 'No drawing', { on: 1, off: 2, wait: '@no' }, { a: 'middle', s: 'font-size:30px;font-weight:700;fill:#8E4636' });
    s += t.tag('The first house: good', 350, 594, o(3, '@good', ['3@good'])) + t.tag('Two years later', 930, 628, o(4, 0, ['4@two'], '5@door'));
    s += part(label(930, 574, 'The door: another place'), KP(o(5, '@place', ['5@place']))) + part(label(930, 628, 'One window too many'), KP(o(5, '@window', ['5@window'])));
    return { s: s, dy: -6 };
  };

  // the drawing left, the builder in the middle, the house right
  S[5] = function () {
    var s = '', Z = 2.4, LW = [950, 392], H = [878, 346], SH = [1051, 442], X = 104, Y = 112, W = 306, HH = 214, NX = 96, NY = 440, NW = 430, P = [622, 560];
    s += k.board31(X, Y, W, HH, { on: 0, now: ['1@drawing', '3@drawing'] }) + k.boardShed(X, Y, W, HH, { on: 0, now: ['3@drawing', '4@missing', '5@shed'] });
    s += part(k.under(LW[0], LW[1], 58, 34, Z) + draw('D31Lawn', LW[0], LW[1], Z, { U: 66, V: 40 }) + draw('D31House', H[0], H[1], Z, { door: -6, win: [-26, 13] }), KP({ on: 0, now: ['3@house'] }));
    s += part(draw('D31Shed', SH[0], SH[1], Z, { ghost: 1 }), KP(o(4, '@missing', [], '5@builds'))) + part('<g id="shed5">' + k.halo(SH[0], SH[1], 80, 38) + draw('D31Shed', SH[0], SH[1], Z, {}) + '</g>', KP(o(5, '@builds', ['5@shed#2'])));
    s += k.builder('bld5', P[0], P[1], 2.2, { on: 0, now: ['2@builder', '3@builder'] });
    s += part(label(P[0], 626, 'Builder'), KP({ on: 0, off: '6@goes', now: ['2@builder'] }));
    // the notebook, large
    s += t.paper(NX, NY, NW, 192, 'Notebook', '#B9A77C', o(2, '@notebook', ['2@notebook', '3@notebook'])) + t.row(NX, NY + 104, NW, 'House', 'plot 1', o(2, '@built', ['2@built'])) + t.row(NX, NY + 156, NW, 'Shed', 'beside the house', o(5, '@else', ['5@else']));
    // the three looks
    s += t.ar('M560,330 H440', [428, 330], o(3, '@drawing', [], 4), '#2F6FD8', { a: 180, w: 4 }) + t.ar('M590,512 H556', [542, 512], o(3, '@notebook', [], 4), '#2F6FD8', { a: 180, w: 4 }) + t.ar('M680,430 H730', [744, 430], o(3, '@house', [], 4), '#2F6FD8', { w: 4 });
    // the list
    s += part('<rect class="hl" x="448" y="98" width="256" height="150" rx="20"/><rect class="sheet" x="454" y="104" width="244" height="138" rx="14"/>' + text(476, 142, 'List of work', B) + '<path class="rule" d="M454,158 H698"/>', KP(o(4, '@list', ['4@list', '6@list'])));
    s += part('<g class="own"><rect x="476" y="180" width="40" height="40" rx="11" fill="' + k.twoTone('#3F8F5F') + '"/><path d="M486,200 h20 m-10,-10 v20" stroke="#fff" stroke-width="4.4" stroke-linecap="round"/></g>' + text(532, 209, 'One shed', { s: 'font-size:26px;font-weight:650' }), KP(o(4, '@work', ['4@missing', '5@shed'], 6))) + t.txt(476, 209, 'Empty', o(6, '@empty'), { s: 'font-size:26px;font-weight:650' });
    s += part(k.bubble(626, 262, 'Yes?', 626), KP(o(4, '@waits', ['4@yes'], 5))) + part(k.bubble(626, 262, 'Yes!', 626), KP(o(5, 0, [], '5@builds'))) + t.tag('The house', 950, 596, { on: 0, now: ['3@house', '6@nothing'] });
    return { s: s, dy: 0, go: each(6, function (n, mv) { k.see('bld5', 1); if (n === 5 && mv) { var u = L(5, '@builds', 0); k.fly('shed5', mv, [[0, [0, -70], 0], [u, [0, -70], 0], [u + 120, [0, -70], 1, 'ease-in'], [u + 560, [0, 0], 1]]); } else k.fly('shed5', false, [[0, [0, 0], 1]]);
      if (n === 6 && mv) { var w = L(6, '@goes', 0); k.fly('bld5', mv, [[0, [0, 0], 1], [w, [0, 0], 1, E], [w + 1100, [40, 60], 0]]); } else if (n === 6) k.fly('bld5', false, [[0, [40, 60], 0]]); }) };
  };
})();
