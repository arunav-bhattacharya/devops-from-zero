/* Steps 5 and 6, the comparison: a locker in a swimming pool, and a safe at home. The two rooms stand at the same places in both steps: the lockers at the left, the pool and then the home at the right. */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, text = k.text, L = k.when, KP = t.KP, B = t.B, C = k.COL, each = k.each, R = k.ROOMS, at = k.at, A = R.L, H = R.R;
  var LK = [18, 44], F = R.F;      // the lockers in their room (u, v)
  // the middle of the locker with the number i, on the page
  var inLock = function (i, dz) { var u = LK[0] - 44.5 + (i % 3) * 30 + 14, z = 80 - (3.5 + Math.floor(i / 3) * 38 + 31) + (dz || 0); return at(A, u, LK[1] - 14, z); };
  var lockers = function (o, open) { var p = at(A, LK[0], LK[1]); return k.obj(0, 'D20Lockers', p, o, { open: open }); };

  S[5] = function () {
    var s = '', G = at(A, -70, -30), D = at(A, 100, -10), P0 = at(A, -40, 12), bag = inLock(1);
    s += k.room('D20Change', A, { on: 0, now: ['1@locker'] }) + k.room('SwimHall', H, { on: 0, now: ['1@swimming'] }, { swim: 0 });
    s += lockers({ on: 0, off: '2@put+350' }, []) + lockers({ on: 2, off: '2@swim+350', wait: '@put' }, [1]) + lockers({ on: 2, off: '3@bag+350', wait: '@swim' }, []) + lockers({ on: 3, off: '4@swim+350', wait: '@bag' }, [1]) + lockers({ on: 4, off: '5@empty+350', wait: '@swim' }, []) + lockers({ on: 5, wait: '@empty' }, [0, 1, 2, 3, 4, 5]);
    s += k.obj('g5b', 'D20Bag', [0, 0], { on: 0 }, {}, F * 1.16) + k.obj('g5t', 'D20Towel', [0, 0], { on: 0 }, {}, F * .9);
    s += k.man('g5g', k.GUEST, [0, 0], { on: 0, now: ['2@you'] }) + k.man('g5s', k.STAFF, [0, 0], { on: 5, now: ['5@staff'], wait: '@staff' });
    s += part('<g id="g5w">' + k.draw('Swimmer', 0, 0, F, { c: '#C07F6E' }) + '</g>', KP({ on: 0, now: [] }));
    s += t.tag('Your locker', 356, 110, { on: 1, off: 2, now: ['1@locker'], wait: '@locker' }) + t.tag('Your bag is there', 356, 110, { on: 3, off: 4, now: ['3@bag'], wait: '@still' }) + t.tag('Nothing is lost', 356, 110, { on: 4, off: 5, now: ['4@nothing'], wait: '@nothing' });
    s += t.tag('Noon', 1080, 110, { on: 4, off: 5, now: ['4@noon'], wait: '@noon' }) + t.tag('Evening', 1080, 110, { on: 5, now: ['5@evening'], wait: '@evening' }) + t.tag('The staff empty each locker', 356, 110, { on: 5, off: 6, now: ['5@staff'], wait: '@empty' }) + t.tag('Your bag is gone', 356, 110, { on: 6, now: ['6@not'], wait: '@not' });
    s += t.tag('You', G[0], G[1] + 34, { on: 1, off: '2@put', now: [], wait: 0 }) + t.tag('Staff', at(A, -40, 12)[0], at(A, -40, 12)[1] + 34, { on: 5, now: [], wait: '@locker' });
    s += t.tag('For the guests of the next day', 356, 624, { on: 5, now: ['5@guests'], wait: '@guests' });
    var IN = [at(H, -20, -24)[0], at(H, -20, -24)[1]], OUT = [at(H, 60, -24)[0], at(H, 60, -24)[1]];
    var hand = [G[0] + 26, G[1] - 40], far = [D[0], D[1]];
    return { s: s, dy: 0, go: each(6, function (n, mv) {
      var bg = [bag[0], bag[1]];
      var end = !mv;
      k.go('g5g', false, [[0, n < 2 ? G : P0, n < 4 || n === 4 && mv ? 1 : 0]]); k.go('g5b', false, [[0, n < 2 ? hand : bg, n < 2 || n === 3 ? 1 : 0, n < 2 ? 1 : .86]]); k.go('g5w', false, [[0, n === 4 ? OUT : IN, n === 4 && end ? 1 : 0]]); k.go('g5t', false, [[0, [P0[0] + 24, P0[1] - 44], 0]]);
      k.go('g5s', false, [[0, at(A, -40, 12), n > 4 ? 1 : 0]]);
      if (!mv) return;
      if (n === 2) { var a = L(2, '@put', 0), b = L(2, '@swim', 0), c = L(2, '@come', 0); k.go('g5b', mv, [[0, hand, 1, 1], [a, hand, 1, 1], [a + 700, bg, 1, .86], [b, bg, 1, .86], [b + 60, bg, 0, .86]]);
        k.go('g5g', mv, [[0, G, 1], [a, G, 1], [a + 600, P0, 1], [b - 200, P0, 1], [b + 260, far, 1], [b + 380, far, 0], [c, far, 0], [c + 120, far, 1], [c + 700, P0, 1]]); k.go('g5w', mv, [[0, IN, 0], [b + 300, IN, 0], [b + 440, IN, 1], [Math.max(b + 1100, c - 60), OUT, 1], [Math.max(b + 1220, c + 60), OUT, 0]]); }
      if (n === 3) { var e = L(3, '@bag', 0); k.go('g5b', mv, [[0, bg, 0, .86], [e - 160, bg, 0, .86], [e + 60, bg, 1, .86]]); }
      if (n === 4) { var f = L(4, '@towel', 0), g = L(4, '@swim', 0), h = Math.max(g + 1500, L(4, '@lost', 0) - 300), T0 = [bg[0], bg[1] - 16], T1 = [P0[0] + 24, P0[1] - 44]; k.go('g5t', mv, [[0, T0, 0], [f - 200, T0, 0], [f, T0, 1], [f + 600, T1, 1], [g - 100, T1, 1], [g + 100, T1, 0]]); k.go('g5b', mv, [[0, bg, 1, .86], [g, bg, 1, .86], [g + 60, bg, 0, .86]]);
        k.go('g5g', mv, [[0, P0, 1], [g - 100, P0, 1], [g + 360, far, 1], [g + 480, far, 0]]); k.go('g5w', mv, [[0, IN, 0], [g + 400, IN, 0], [g + 540, IN, 1], [h + 900, OUT, 1]]); }
      if (n === 5) { var u = L(5, '@staff', 0), v = L(5, '@empty', 0), Q0 = at(A, -80, -36), Q1 = at(A, -40, 12), cart = [Q1[0] + 26, Q1[1] - 40]; k.go('g5s', mv, [[0, Q0, 0], [u - 300, Q0, 0], [u - 100, Q0, 1], [u + 600, Q1, 1]]); k.go('g5b', mv, [[0, bg, 0, .86], [v, bg, 0, .86], [v + 60, bg, 1, .86], [v + 300, bg, 1, .86], [v + 1000, cart, 1, 1], [v + 1500, cart, 1, 1], [v + 1900, [cart[0] - 40, cart[1] + 60], 0, .8]]); }
    }) };
  };

  S[6] = function () {
    var s = '', sf = at(H, 6 + 24, 62, 98 - 22 - 20), Gh = at(H, 6, 0), hand = [Gh[0] + 26, Gh[1] - 48], NW = inLock(3), i;
    s += k.room('D20Change', A, { on: 0, now: [] }) + k.room('D20Home', H, { on: 1, off: '2@safe+350', now: ['1@safe'], wait: 0 }, { door: 'open' }) + k.room('D20Home', H, { on: 2, off: '3@ring+350', now: ['2@safe'], wait: '@safe' }, { door: 'shut' }) + k.room('D20Home', H, { on: 3, off: '4@you+350', now: ['3@safe'], wait: '@ring' }, { door: 'open' }) + k.room('D20Home', H, { on: 4, now: ['5@safe'], wait: '@you' }, { door: 'shut' });
    s += lockers({ on: 0, off: '3@different+350' }, [1]) + lockers({ on: 3, off: '4@empty+350', wait: '@different' }, [3]) + lockers({ on: 4, wait: '@empty' }, [0, 1, 2, 3, 4, 5]);
    s += k.man('g6g', k.GUEST, [0, 0], { on: 1, now: ['1@you'], wait: 0 }) + k.obj('g6r', 'D20Ring', [0, 0], { on: 1, wait: '@ring' }, {}, F * 1.2) + k.man('g6s', k.STAFF, [0, 0], { on: 4, now: ['4@staff'], wait: '@staff' });
    s += k.obj('g6b', 'D20Bag', [0, 0], { on: 3, wait: '@different' }, { towel: 0 }, F);
    s += t.tag('Not the ring', 356, 110, { on: 1, off: 2, now: ['1@not'], wait: '@not' }) + t.tag('One day', 356, 110, { on: 2, off: 3, now: ['2@day'], wait: '@day' }) + t.tag('Years', 926, 110, { on: 2, off: 3, now: ['2@years'], wait: '@years' }) + t.tag('A different locker', 356, 110, { on: 3, off: 4, now: ['3@different'], wait: '@different' }) + t.tag('The ring is still here', 926, 110, { on: 3, off: 4, now: ['3@ring'], wait: '@still' });
    s += t.tag('All lockers are empty', 356, 110, { on: 4, off: 5, now: ['4@empty'], wait: '@lockers' }) + t.tag('You lose nothing important', 926, 110, { on: 4, off: 5, now: ['4@lose'], wait: '@lose' });
    s += part(k.label(356, 624, 'The container is the locker', null, { icon: 'container' }), { on: 5, now: ['5@container'], wait: '@container' }) + part(k.label(926, 624, 'The volume is the safe', null, { icon: 'volume' }), { on: 5, now: ['5@volume'], wait: '@volume' });
    return { s: s, dy: 0, go: each(5, function (n, mv) {
      var vis = n === 2 || n > 3 ? 0 : 1; k.go('g6g', false, [[0, Gh, 1]]); k.go('g6r', false, [[0, sf, n === 1 || n === 3 ? 1 : 0]]); k.go('g6b', false, [[0, NW, n === 3 ? 1 : 0, 1]]); k.go('g6s', false, [[0, at(A, -40, 12), n > 3 ? 1 : 0]]); if (!mv) return;
      if (n === 1) { var a = L(1, '@ring', 0), b = L(1, '@safe', 0); k.go('g6r', mv, [[0, hand, 0], [a, hand, 1], [Math.max(a + 400, b - 400), hand, 1], [Math.max(a + 1200, b + 400), sf, 1]]); }
      if (n === 2) { var c = L(2, '@safe', 0); k.go('g6r', mv, [[0, sf, 1], [c - 200, sf, 1], [c - 100, sf, 0]]); }
      if (n === 3) { var d = L(3, '@ring', 0); k.go('g6r', mv, [[0, sf, 0], [d - 60, sf, 0], [d + 160, sf, 1]]); }
      if (n === 4) { var u = L(4, '@staff', 0), Q0 = at(A, -80, -36), e = L(4, '@empty', 0), y = L(4, '@you', 0); k.go('g6s', mv, [[0, Q0, 0], [u - 300, Q0, 0], [u - 100, Q0, 1], [u + 700, at(A, -40, 12), 1]]); k.go('g6b', mv, [[0, NW, 1], [e + 100, NW, 1], [e + 700, [NW[0] + 40, NW[1] + 60], 0]]); k.go('g6r', mv, [[0, sf, 1], [y - 200, sf, 1], [y - 100, sf, 0]]); }
    }) };
  };
})();
