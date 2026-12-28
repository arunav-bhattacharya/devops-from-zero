/* Steps 11 and 12: the walk through the house, and the same walk through the code. The house, the builder and the doormat are in parts.js. */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, text = k.text, L = k.when, KP = t.KP, NAVY = k.NAVY, V = k.V84, C = V.C, draw = k.draw, H = V.H;
  var at = function (p, f, u, v, z) { return [p[0] + f * (u + v), p[1] + f * ((u - v) / 2 - (z || 0))]; };
  var fig = function (id, p, z, f, o) { return part(V.g(id, k.halo(p[0], p[1], 38, 17) + draw('Inspector', p[0], p[1], z, f)), KP(o)); };
  var waves = function (x, y, o) { return part('<path class="own" d="M' + (x - 10) + ',' + (y - 16) + ' q-12,16 0,32 M' + (x - 24) + ',' + (y - 26) + ' q-20,26 0,52 M' + (x - 38) + ',' + (y - 36) + ' q-28,36 0,72" fill="none" stroke="#2F6FD8" stroke-width="4.500" stroke-linecap="round"/>', KP(Object.assign({ now: [] }, o))); };
  var OPEN = [[-31.5, -H.V, 30], [-.5, -H.V, 20], [30.5, -H.V, 30], [30.5, -H.V, 7.5], [H.U, 17, 28]];      // window, door, window, cellar window, window at the side

  S[11] = function () {
    var s = '', P = [560, 416], f = 3.2, Z = 1.55, house = function (o, x) { return part(k.halo(P[0], P[1] + 40, 300, 130) + draw('House84', P[0], P[1], f, x || {}), KP(o)); };
    // the hole that she knows, and the next one
    s += V.sheet(180, 240, 420, 180, k.known('nailbox', 250, 330, 84) + text(312, 318, 'The search', V.fz(30)) + text(312, 356, 'SQL injection', V.fz(26, C.bad[2])), { on: 1, off: 2, now: ['1@hole'], wait: '@knows' }) + V.hole(680, 240, 420, 180, 'The next hole?', { on: 1, off: 2, now: ['1@next'], wait: '@where' }, 32);
    s += house({ on: 2, off: 5, now: ['2@house'], wait: 0 }) + house({ on: 5, now: ['5@plate'], wait: 0 }, { plate: 1 });
    s += part(draw('Mat84', P[0], P[1], f, {}), KP({ on: 2, off: '6@looks', now: [], wait: 0 })) + part(draw('Mat84', P[0], P[1], f, { up: 1 }), KP({ on: 6, now: ['6@doormat'], wait: '@looks' }));
    // the builder: with the list along the front, with the device at the wall, and at the doormat
    var walk = [-64, -32, -2, 28].map(function (u) { return at(P, f, u, -H.V - 34); }), wall = at(P, f, 78.5, -11.5), dv = at(P, f, 48, 3.6, 17), door = at(P, f, -22, -H.V - 22);
    s += fig('w11', [0, 0], Z, { flip: 1 }, { on: 2, off: 4, now: ['2@builder', '3@builder'], wait: '@builder' }) + t.tag('A builder', walk[0][0] + 6, walk[0][1] + 34, { on: 2, off: 3, now: [], wait: '@builder' });
    OPEN.forEach(function (q, i) { var p = at(P, f, q[0], q[1], q[2]); s += V.ask(p[0], p[1], { on: 3, off: 4, wait: i < 4 ? L(3, i === 0 ? '@door' : '@door', 0) + i * 420 : '@asks' }, 21); });
    s += part(k.label(walk[3][0] + 262, walk[3][1] + 24, 'How can a thief come in here?', [walk[3][0] + 26, walk[3][1] - 70]), KP({ on: 3, off: 4, now: [], wait: '@how' }));
    s += fig('v11', wall, Z, {}, { on: 4, off: 6, now: ['4@device'], wait: 0 }) + t.tag('A small device', wall[0] + 128, wall[1] - 66, { on: 4, off: 6, now: [], wait: '@device' });
    s += part(V.devD(dv[0], dv[1], wall[0] - 20, wall[1] - 74), KP({ on: 4, off: 6, now: [], wait: 0 })) + waves(dv[0] - 20, dv[1], { on: 4, off: '5@steel', wait: '@beeps' }) + V.pill(980, 250, 'It beeps: weak here?', 0, { on: 4, off: 5, now: [], wait: '@weak' }, 26);
    var pl = at(P, f, H.U, -13, 24); s += k.label(1000, 250, 'A steel plate', [pl[0] + 26, pl[1] - 14]).replace(/^/, '').replace(/^([\s\S]*)$/, function (q) { return part(q, KP({ on: 5, off: 6, now: [], wait: '@steel' })); }) + V.pill(1000, 194, 'This place is safe', 'ok', { on: 5, off: 6, now: [], wait: '@safe' }, 24) + t.ok(1000 + V.pw('This place is safe', 24) / 2 + 2, 174, { on: 5, off: 6, wait: '@safe' });
    s += fig('x11', door, Z, { flip: 1 }, { on: 6, now: [], wait: 0 }); var m = at(P, f, -5, -H.V - 11); s += part(k.label(m[0] + 150, m[1] + 98, 'A key under the doormat', [m[0] + 2, m[1] + 4]), KP({ on: 6, now: ['6@key'], wait: '@key' }));
    return { s: s, dy: 0, go: V.each(6, function (n, mv) {
      if (n === 2 && mv) { var a = L(2, '@walks', 0); V.go('w11', mv, [[0, [walk[0][0] - 110, walk[0][1] - 55]], [a, [walk[0][0] - 110, walk[0][1] - 55]], [a + 900, walk[0]]]); }
      else if (n === 3 && mv) { var b = L(3, '@door', 0); V.go('w11', mv, [[0, walk[0]], [b - 300, walk[0]], [b + 300, walk[1]], [b + 600, walk[1]], [b + 1200, walk[2]], [b + 1500, walk[2]], [b + 2100, walk[3]]]); }
      else V.go('w11', false, [[0, n < 3 ? walk[0] : walk[3]]]);
      ['v11', 'x11'].forEach(function (id) { V.go(id, false, [[0, [0, 0]]]); }); }) };
  };

  S[12] = function () {
    var s = '', P = [376, 416], f = 2.8, Z = 1.4, X = 700, W = 484, now = { on: 0, now: [] }, wall = at(P, f, 78.5, -11.5), dv = at(P, f, 48, 3.6, 17), list = at(P, f, -48, -H.V - 22), Y = [104, 226, 348];
    s += part(k.halo(P[0], P[1] + 36, 268, 116) + draw('House84', P[0], P[1], f, { plate: 1 }), KP(Object.assign({}, now, { now: ['5@house'] }))) + part(draw('Mat84', P[0], P[1], f, { up: 1 }), KP({ on: 0, now: ['4@look'] }));
    s += fig('l12', list, Z, { flip: 1 }, { on: 0, off: 3, now: ['2@list'] }) + fig('d12', wall, Z, {}, { on: 3, off: 4, now: ['3@device'], wait: 0 }) + part(V.devD(dv[0], dv[1], wall[0] - 18, wall[1] - 67), KP({ on: 3, off: 4, now: [], wait: 0 })) + fig('m12', list, Z, { flip: 1 }, { on: 4, now: ['6@walk'], wait: 0 }) + waves(dv[0] - 20, dv[1], { on: 3, off: 4, wait: '@device' });
    [['document', 'A list of threats', 'What can go wrong?', 2, '@threats', '@what'], ['source', 'A scan of the code', 'Which line is dangerous?', 3, '@scan', '@which'], ['key', 'A scan for keys', 'Does a key lie in the files?', 4, '@scan', '@does']].forEach(function (q, i) {
      s += V.hole(X, Y[i], W, 94, String(i + 1), { on: 1, off: q[3] + q[4], wait: L(1, '@three', 0) + i * 200 }, 30) + k.duoI(q[0], X, Y[i], W, q[1], q[2], { on: q[3], now: [q[3] + q[4]], wait: q[4] }, {}, { on: q[3], wait: q[5] }); });
    // a house keeps its windows, code gets new ones
    s += k.duoI('schedule', X, 500, W, 'A house keeps its windows', 'This picture is wrong for code', { on: 5, off: 6, now: ['5@keeps'], wait: '@keeps' }, {}, { on: 5, off: 6, wait: '@keeps' }) + k.duoI('commit', X, 500, W, 'Code grows', 'A change can bring a new window', { on: 6, now: ['6@code'], wait: 0 }, {}, { on: 6, wait: '@change' });
    [['new1', -16, -H.V, 27.5], ['new2', 15.8, -H.V, 27.5]].forEach(function (q, i) { var p = at(P, f, q[1], q[2], q[3]); s += part(draw('HousePart84', P[0], P[1], f, { p: q[0] }), KP({ on: 6, now: [], wait: L(6, '@new', 0) + i * 500 })) + V.ask(p[0], p[1] - 36, { on: 6, wait: L(6, '@new', 0) + 200 + i * 500 }, 17); });
    return { s: s, dy: 0, go: V.each(6, function (n, mv) { ['l12', 'd12'].forEach(function (id) { V.go(id, false, [[0, [0, 0]]]); }); var e = at([0, 0], f, 22, 0); if (n === 6 && mv) { var u = L(6, '@walk', 0); V.go('m12', mv, [[0, e], [u, e], [u + 1100, [0, 0]]]); } else V.go('m12', false, [[0, n < 6 ? e : [0, 0]]]); }) };
  };
})();
