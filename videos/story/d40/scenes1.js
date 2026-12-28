/* Steps 2 to 4: the report and the test payment, the bridge with three lanes, the bridge beside the Deployment. The lines of the terminals are from the real run (redo/brief/runs/d40/film.log). */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, L = k.when, KP = t.KP, tx = k.tx, C = k.C, NAVY = k.NAVY, E = 'cubic-bezier(.45,0,.2,1)';

  S[2] = function () {
    k.dir = 'bookshop-shop';
    var s = '', X = 400, W = 784, T2 = 262, ln = function (y, q, o, bad) { return t.cmd(X + 12, y, W - 24, q, Object.assign({ now: [] }, o), bad); };
    s += t.who('Sam', 236, 380, 2.2, { on: 0, now: ['1@sam'] });
    s += k.time(126, 470, 220, '9:00', { on: 1, off: '4@ten', wait: '@nine', now: ['1@nine'] }) + k.time(126, 470, 220, '9:10', { on: 4, wait: '@ten', now: ['4@ten'] });
    s += k.one(X, 112, W, 'image', 'The new version: bookshop:1.2', { on: 1, off: '2@asked', now: ['1@version'], wait: '@version' }, { h: 70, z: 25 });
    s += t.term(X, 112, W, 134, 'Nine o’clock', { on: 2, now: ['2@asked'], wait: '@asked' }) + t.typ('t2', X + 12, 184, W - 24, '$ kubectl rollout status deployment/bookshop', { on: 2, now: ['2@kubectl'], wait: '@asked' }, L(2, '@report', 0), 44) + ln(220, k.GRN('deployment "bookshop" successfully rolled out'), { on: 3, now: ['3@successfully'], wait: '@successfully' });
    s += k.duo(X, 290, 384, 'Sam goes on', 'With other work', { on: 3, off: '5@starts', now: ['3@work'], wait: '@work' }, C.GR);
    s += t.term(X, T2, W, 194, 'Ten past nine', { on: 5, now: ['5@starts'], wait: '@starts' }) + ln(T2 + 70, '$ kubectl exec deployment/bookshop \\', { on: 5, now: ['5@kubectl'], wait: '@test' }) + ln(T2 + 103, '    -- python pay.py', { on: 5, now: ['5@kubectl'], wait: '@test+200' }) + ln(T2 + 136, k.RED('500 Payment not possible'), { on: 6, now: ['6@error'], wait: '@error' }, 1) + ln(T2 + 169, 'command terminated with exit code 1', { on: 6, wait: '@payment' });
    [0, 1, 2].forEach(function (i) { s += k.one(X + i * 265, 474, 254, 'phone', 'I cannot pay', { on: 4, now: i ? [] : ['4@cannot'], wait: L(4, '@customers', 0) + i * 330 }); });
    s += k.duo(X, 546, 384, 'The rollout', 'Complete', { on: 7, now: ['7@complete'], wait: '@rollout' }, C.OK, 0, { on: 7, wait: '@complete' }) + k.duo(X + 400, 546, 384, 'The shop', 'Broken', { on: 7, now: ['7@broken'], wait: '@shop' }, C.RED, 0, { on: 7, wait: '@broken' });
    return k.typed({ s: s, dy: 0 }, 7);
  };

  S[3] = function () {
    var s = '', B = k.bridge3(468, 318, 1.29), RX = 872, RW = 312, go = {}, CR = { builder: 1 };
    s += B.deck({ on: 0, now: ['1@bridge'] });
    // lane 1 is the back one, lane -1 the front one. The front lane is the first one, then the middle one
    [1, 0, -1].forEach(function (v) { var id = 'c3l' + (v + 1); s += B.lane(id + 'o', v, 'old', { on: 0, now: v === 1 ? [] : v ? ['1@each'] : [] }) + (v < 1 ? B.lane(id + 'c', v, 'closed', { on: 0 }) + B.lane(id + 'n', v, 'new', { on: 0 }) : ''); });
    s += B.car('c3c1', 0, 1, 'teal', { on: 0 }) + B.car('c3c0', 0, 0, 'blue', { on: 0 }) + B.car('c3d', 0, -1, 'teal', { on: 0 }) + B.block('c3b0', 0, { on: 0 }) + B.car('c3t', 0, -1, 'sage', { on: 0, now: ['3@test'] }) + B.roll('c3r', 0, -1, { on: 0 }) + B.man('c3w', 96, -1.05 * 36, CR, { on: 0 }) + B.block('c3b1', -1, { on: 0, now: ['2@closes'] }) + B.rail({ on: 0 });
    s += B.boss(152, 588, 1.95, { on: 2, now: ['2@manager'], wait: '@manager' }) + part(k.label(152, 622, 'Manager'), { on: 2, now: ['2@manager'], wait: '@manager' }) + B.plan(236, 516, { on: 2, now: [], wait: '@manager' }) + B.mark(236, 516, 0, { on: 4, wait: '@good' });
    s += part(k.label(470, 598, 'Test drive', [B.at(70, -36)[0] - 6, B.at(70, -36)[1] + 4]), { on: 3, off: '4@opens', now: ['3@test'], wait: '@test' });
    s += k.duo(RX, 112, RW, 'Three lanes', 'The surface is old', { on: 1, now: ['1@three'], wait: '@three' }, C.GR, 0, { on: 1, wait: '@surface' }) + k.duo(RX, 218, RW, 'One lane is closed', 'The others stay open', { on: 2, now: ['2@one'], wait: '@one' }, C.GR, 0, { on: 2, wait: '@cars' }) + k.duo(RX, 324, RW, 'Repair, then test', 'One car drives over it', { on: 3, now: ['3@repair'], wait: '@repair' }, C.GR, 0, { on: 3, wait: '@test' }) + k.duo(RX, 430, RW, 'After a good test', 'Open it, close the next', { on: 4, now: ['4@good'], wait: '@good' }, C.OK, 0, { on: 4, wait: '@opens' });
    // the small second picture: three new lanes with holes
    var hx = RX, hy = 536, lane = function (i) { var y = hy + 12 + i * 29; return '<rect x="' + (hx + 12) + '" y="' + y + '" width="136" height="24" rx="4" fill="#46536E"/>' + [28, 66, 108].map(function (q, j) { return '<ellipse cx="' + (hx + 12 + q) + '" cy="' + (y + 12 + (j % 2 ? 3 : -2)) + '" rx="9" ry="5" fill="#1E2636" stroke="#E39A86" stroke-width="1.800"/>'; }).join(''); };
    s += part('<rect class="hl" x="' + (hx - 6) + '" y="' + (hy - 6) + '" width="' + (RW + 12) + '" height="118" rx="16"/><rect class="sheet" x="' + hx + '" y="' + hy + '" width="' + RW + '" height="106" rx="12"/>' + tx(hx + 164, hy + 46, 'No test drive', 22, 'start', 650), KP({ on: 5, now: ['5@no'], wait: '@no' })) + [0, 1, 2].map(function (i) { return part('<g class="own">' + lane(i) + '</g>', KP({ on: 5, wait: L(5, '@three', 0) + i * 260 })); }).join('') + part(tx(hx + 164, hy + 78, 'All bad', 22, 'start', 650, '#8E3A26'), KP({ on: 5, wait: '@bad' }));
    var W = function (u) { return B.way(u); }, lane2 = function (l, st) { ['o', 'c', 'n'].forEach(function (q) { if (l === 2 && q !== 'o') return; k.see('c3l' + l + q, q === st); }); };
    // a car goes over the bridge, from u = -200 to 200; again and again while the sentence goes on
    var drive = function (id, mv, from, times, gap, ms) { if (!mv) { k.fly(id, false, [[0, W(from), 1]]); return; } var K = [[0, W(-190), 0]], i, a = 0; for (i = 0; i < times; i++) { K.push([a, W(-190), 0], [a + 200, W(-170), 1], [a + ms, W(170), 1], [a + ms + 200, W(190), 0], [a + ms + 201, W(-190), 0]); a += ms + gap; } K.push([a, W(-190), 0], [a + 200, W(-170), 1, 'cubic-bezier(.2,.6,.4,1)'], [a + 1500, W(from), 1]); k.fly(id, mv, K); };
    [0, 1, 2, 3, 4, 5].forEach(function (n) { go[n] = function (mv) { var u, v;
      lane2(2, 'o'); lane2(1, n >= 4 ? 'c' : 'o'); lane2(0, n < 2 ? 'o' : n < 3 ? 'c' : 'n');
      k.see('c3b1', n === 2 || n === 3); k.see('c3b0', n >= 4); k.see('c3w', n === 3 || n >= 4); k.see('c3r', false); k.see('c3t', false); k.fly('c3w', false, [[0, n >= 4 ? [B.at(96, 0)[0] - B.at(96, -1.05 * 36)[0], B.at(96, 0)[1] - B.at(96, -1.05 * 36)[1]] : [0, 0], n >= 4 ? 1 : 0]]);
      drive('c3c1', mv && n < 5, 60, n === 1 ? 2 : 1, 500, 2200); if (n < 4) drive('c3c0', mv, -60, 1, 700, 2500); else k.see('c3c0', 0);
      if (n < 2) drive('c3d', mv && n === 1, 20, 1, 200, 2700); else if (n >= 4) k.fly('c3d', false, [[0, W(-40), 1]]); else k.see('c3d', 0);
      if (n === 3) k.fly('c3t', false, [[0, W(70), 1]]);
      if (!mv) return;
      if (n === 2) { u = L(2, '@closes', 0); k.fly('c3d', mv, [[0, W(20), 1, E], [u - 200, W(180), 1], [u, W(190), 0]]); k.fade('c3l0o', mv, u, 0, 300); k.fade('c3l0c', mv, u, 1, 300); k.fade('c3b1', mv, u, 1, 300); }
      if (n === 3) { u = L(3, '@workers', 0) - 200; v = L(3, '@test', 0); k.see('c3l0c', 1); k.see('c3l0o', 0); k.fly('c3w', mv, [[0, [0, 0], 0], [u, [0, 0], 0], [u + 200, [0, 0], 1], [v - 100, [0, 0], 1], [v + 150, [0, 0], 0]]); k.fly('c3r', mv, [[0, W(-120), 0], [u, W(-120), 0], [u + 200, W(-120), 1, E], [v - 300, W(40), 1], [v - 50, W(60), 0]]); k.fade('c3l0n', mv, Math.max(u + 500, v - 700), 1, 500); k.fly('c3t', mv, [[0, W(-170), 0], [v, W(-170), 0], [v + 200, W(-160), 1, E], [v + 1500, W(70), 1]]); }
      if (n === 4) { u = L(4, '@opens', 0); v = L(4, '@next', 0); k.fly('c3b1', mv, [[0, [0, 0], 1], [u, [0, 0], 1], [u + 300, [0, -20], 0]]); k.fly('c3t', mv, [[0, W(70), 1, E], [u, W(180), 1], [u + 200, W(190), 0]]); k.fly('c3d', mv, [[0, W(-180), 0], [u + 300, W(-180), 0], [u + 500, W(-170), 1, E], [u + 1700, W(-40), 1]]); k.fade('c3l1o', mv, v, 0, 300); k.fade('c3l1c', mv, v, 1, 300); k.fade('c3b0', mv, v, 1, 300); var z = [B.at(96, 0)[0] - B.at(96, -1.05 * 36)[0], B.at(96, 0)[1] - B.at(96, -1.05 * 36)[1]]; k.fly('c3w', mv, [[0, z, 0], [v + 300, z, 0], [v + 600, z, 1]]); }
    }; });
    return { s: s, dy: 0, go: go };
  };

  S[4] = function () {
    var s = '', B = k.bridge3(312, 226, .72), go = {}, RX = 548, RW = 636, G = 10, PW = (RW - 3 * G) / 4, PY = 300, PH = 160, px = function (i) { return RX + i * (PW + G); };
    s += B.deck({ on: 0 }) + [1, 0, -1].map(function (v) { return B.lane('c4l' + (v + 1), v, v < 0 ? 'new' : v ? 'old' : 'closed', { on: 0, now: ['1@lanes', '4@lane'] }); }).join('') + B.car('c4a', 40, 1, 'teal', { on: 0 }) + B.block('c4b', 0, { on: 0 }) + B.car('c4t', -30, -1, 'sage', { on: 0, now: ['2@test'] }) + B.rail({ on: 0 }) + B.boss(128, 402, 1.15, { on: 0, now: ['1@manager'] });
    // the pairs
    s += part('<rect class="sheet" x="96" y="426" width="436" height="214" rx="14"/>', KP({ on: 1, wait: '@lanes' }));
    [['Lanes', 'Copies of the shop', 1, '@lanes', '@copies'], ['Manager', 'Deployment', 1, '@manager', '@deployment'], ['Test drive', 'Readiness check', 2, '@test', '@readiness']].forEach(function (q, i) { var y = 474 + i * 62;
      s += part('<rect class="hl" x="106" y="' + (y - 34) + '" width="416" height="52" rx="10"/>' + tx(124, y, q[0], 24), KP({ on: q[2], now: [q[2] + q[3]], wait: q[3] })) + part(tx(296, y, q[1], 24, 'start', 650) + '<path d="M250,' + (y - 8) + ' h30 m-8,-6 l8,6 l-8,6" fill="none" stroke="' + NAVY + '" stroke-width="2.400" stroke-linecap="round" stroke-linejoin="round"/>', KP({ on: q[2], wait: q[4] })); });
    s += k.duoI('deployment', RX, 112, 306, 'Deployment', 'The plan', { on: 1, now: ['1@deployment'], wait: '@deployment' }, {}, { on: 1, wait: '@deployment' });
    s += part('<rect class="own" x="' + (RX + 322) + '" y="112" width="314" height="94" rx="12" fill="#fff" fill-opacity=".7" stroke="#8DA3C4" stroke-width="2" stroke-dasharray="9 8"/>' + tx(RX + 346, 151, 'Readiness check', 24, 'start', 650), KP({ on: 2, wait: '@readiness' })) + part(tx(RX + 346, 185, 'Not there', 24, 'start', 500, '#8E3A26') + '<rect class="own" x="' + (RX + 322) + '" y="112" width="314" height="94" rx="12" fill="none" stroke="#B4553F" stroke-width="2.200" stroke-dasharray="9 8"/>', KP({ on: 3, wait: '@no' }));
    s += t.ar('M' + (RX + 153) + ',206 V246 H' + (RX + RW / 2) + ' V' + (PY - 28), [RX + RW / 2, PY - 14], { on: 1, wait: '@deployment+300' }, '#8DA3C4', { a: 90 });
    s += part([0, 1, 2].map(function (i) { return k.podHole(px(i), PY, PW, PH); }).join(''), KP({ on: 1, wait: '@copies' })) + part(k.podHole(px(3), PY, PW, PH), KP({ on: 5, wait: '@add' }));
    s += part(k.pods('p4', [{ x: px(0), y: PY, v: '1.1', name: 'old' }, { x: px(1), y: PY, v: '1.1', name: 'old' }, { x: px(2), y: PY, v: '1.1', name: 'old' }, { x: px(2), y: PY, v: '1.2', name: 'new' }, { x: px(3), y: PY, v: '1.2', name: 'new' }], { w: PW, h: PH, word: { R: 'Runs', S: 'Starts' } }), KP({ on: 1, wait: '@copies' }));
    s += k.ring(px(0), PY, 3 * PW + 2 * G, PH, 13, { on: 1, off: 2, wait: '@copies' });
    s += k.duo(RX, 494, 310, 'An old lane', 'It is repaired', { on: 4, now: ['4@lane'], wait: '@lane' }, C.GR, 0, { on: 4, wait: '@repaired' }) + k.duo(RX + 326, 494, 310, 'An old copy goes', 'A new one comes', { on: 4, now: ['4@copy'], wait: '@copy' }, NAVY, 0, { on: 4, wait: '@comes' });
    s += k.one(RX, 596, RW, 'deployment', 'First an extra copy, so none is missing', { on: 5, now: ['5@extra'], wait: '@extra' }, { h: 48 });
    [0, 1, 2, 3, 4, 5].forEach(function (n) { go[n] = function (mv) { if (n < 4 || !mv) { k.podsTo('p4', false, n < 4 ? 'RRR..' : n < 5 ? 'RR.R.' : 'R..RR'); return; } var u;
      if (n === 4) { u = L(4, '@goes', 0); k.podsTo('p4', mv, 'RRR..', [[u, 'RR...'], [L(4, '@comes', 0) - 100, 'RR.S.'], [L(4, '@comes', 0) + 900, 'RR.R.']]); } else { u = L(5, '@extra', 0); k.podsTo('p4', mv, 'RR.R.', [[u, 'RR.RS'], [u + 1100, 'RR.RR'], [L(5, '@missing', 0) + 100, 'R..RR']]); } }; });
    return { s: s, dy: 0, go: go };
  };
})();
