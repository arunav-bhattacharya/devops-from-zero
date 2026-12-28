/* Steps 2 to 4: Nina reads the proof, why a machine must stop, a copy does not move. */
(function () {
  var k = KIT, N = k.nodes, F = k.F78, S = k.S, t = k.work, part = k.part, KP = t.KP, C = F.C, L = k.when, tx = k.tx;

  S[2] = function () {
    k.dir = 'tabletop'; var s = '', X = 356, W = 828, T = F.term(X, 344, W, 4, 0, { on: 3, wait: 0 }), HD = 'NAME                      READY   STATUS    ...  ';
    s += t.who('Nina', 214, 292, 2.1, { on: 0, now: ['1@nina'] });
    s += part(N.fleet('f2', { x: X, y: 96, w: W, h: 234, names: ['worker', 'worker2', 'worker3'], gap: 0, app: 'orders', copies: [[0, 0, 'before'], [0, 1, 'before'], [1, 0, 'g7vmk'], [1, 1, 'gq784']] }), { on: 1, cls: 'keep', wait: '@cluster' });
    s += F.tx(X + W / 2, 380, 'Cluster: three computers, one group', 27, { on: 1, off: 3, now: [], wait: '@group' }, 'middle', 700);
    s += part(N.copy('p2', 96, 400, 236, 150, { name: 'Pod', app: 'orders', icon: 'orders' }), KP({ on: 2, wait: '@pod' })) + F.tx(214, 584, 'Pod: one copy', 23, { on: 2, wait: '@pod' }, 'middle', 650) + F.tx(214, 612, 'of the app', 23, { on: 2, wait: '@pod' }, 'middle', 650) + k.ring(96, 400, 236, 150, 14, { on: 2, off: 3, wait: '@container' });
    s += T.s + T.l(0, '$ kubectl get pods -o wide', { on: 3, now: ['3@option'], wait: '@asks' }) + T.l(1, HD + 'NODE', { on: 3, now: ['3@machine'], wait: '@column' }) + T.l(2, 'orders-7b4b57968c-g7vmk   1/1     Running   ...  tabletop-worker2', { on: 3, now: ['4@same'], wait: '@column' }) + T.l(3, 'orders-7b4b57968c-gq784   1/1     Running   ...  tabletop-worker2', { on: 3, now: ['4@same'], wait: '@column' });
    s += N.look('f2', 1, { on: 4, off: 5, wait: '@same' });
    s += k.duoI('schedule', X, 546, W, 'Record: worker got its update at noon', 'Before it, both copies stood there', { on: 5, now: ['5@record'], wait: '@record' }, {}, { on: 5, wait: '@before' });
    return { s: s, dy: 0, go: N.tell(6, [[function (mv, a, K) { N.to('f2', mv, a, K); }, '....', { 4: [['@both', 0, '..RR']], 5: [['@stood', 0, 'EERR']] }], [function (mv, a, K) { N.copyTo('p2', mv, a, K); }, 'R']]) };
  };

  S[3] = function () {
    var s = '', X = 96, W = 560, Y = 100, H = 540, bar = function (y, icon, a, o) { return part('<rect class="hl" x="' + (X + 28) + '" y="' + (y - 6) + '" width="' + (W - 56) + '" height="84" rx="16"/><rect class="own" x="' + (X + 34) + '" y="' + y + '" width="' + (W - 68) + '" height="72" rx="12" fill="#fff" stroke="#8DA3C4" stroke-width="2"/>' + k.known(icon, X + 74, y + 36, 46) + tx(X + 112, y + 45, a, 27, 'start', 700), KP(o)); };
    s += part('<g transform="translate(' + X + ' ' + Y + ')">' + k.rack(W, H, '', 'worker') + '</g>', { on: 0, cls: 'keep' });
    s += bar(544, 'linux', 'Linux', { on: 2, now: ['2@linux'], wait: '@linux' }) + bar(456, 'kubelet', 'kubelet', { on: 2, now: ['2@kubelet'], wait: '@kubelet' });
    ['orders', 'menus', 'bills'].forEach(function (q, i) { s += part(N.copy('a3' + i, X + 34 + i * 168, 170, 156, 200, { name: ['Order app', 'Menus', 'Bills'][i], app: q }), { on: 1, cls: 'keep', wait: '@touch' }); });
    s += F.tx(X + W / 2, 420, 'It starts the copies', 25, { on: 2, off: 3, wait: '@starts' }, 'middle', 650);
    // the new versions
    [456, 544].forEach(function (y, i) { s += part('<g class="own"><rect x="' + (X + W - 250) + '" y="' + (y + 14) + '" width="200" height="44" rx="11" fill="#DCE6F6" stroke="#6C9BE4" stroke-width="2"/></g>' + tx(X + W - 150, y + 44, 'New version', 24, 'middle', 700, C.BLUE), KP({ on: 3, off: '6@update', now: [], wait: L(3, '@new', 0) + i * 200 })) + part('<g class="own"><rect x="' + (X + W - 250) + '" y="' + (y + 14) + '" width="200" height="44" rx="11" fill="#E1F0E6" stroke="#3F8F5F" stroke-width="2"/></g>' + tx(X + W - 150, y + 44, 'Updated', 24, 'middle', 700, C.OK), KP({ on: 6, now: [], wait: '@update' })); });
    s += k.duoI('firewall', 690, 100, 494, 'An old version', 'Its hole is open for attackers', { on: 3, off: 6, now: ['3@hole'], wait: '@hole' });
    s += k.duoI('restart', 690, 100, 494, 'The worker needs an update', 'So it must stop one time', { on: 1, off: '3@hole', now: ['1@update'], wait: '@update' }, {}, { on: 1, off: '3@hole', wait: '@update' });
    // the laptop: work, the update, dark, empty
    var lx = 752, ly = 236, lw = 370, lh = 222, scr = function (q, html) { return '<g id="l3-' + q + '" opacity="0">' + html + '</g>'; }, wn = function (x, y, w, h, c, a) { return '<g class="own"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="7" fill="#fff" stroke="#8DA3C4" stroke-width="1.800"/><path d="M' + x + ',' + (y + 28) + ' V' + (y + 7) + ' a7,7 0 0 1 7,-7 H' + (x + w - 7) + ' a7,7 0 0 1 7,7 V' + (y + 28) + ' Z" fill="' + c + '"/></g>' + tx(x + 10, y + 21, a, 20, 'start', 650); };
    s += part('<rect class="own" x="' + lx + '" y="' + ly + '" width="' + lw + '" height="' + lh + '" rx="12" fill="#EAF0FA" stroke="#46536E" stroke-width="8"/>' + scr('w', wn(lx + 22, ly + 24, 180, 118, '#DCE5F4', 'Letter') + wn(lx + 168, ly + 74, 178, 120, '#E3EFE3', 'Photos')) + scr('u', tx(lx + lw / 2, ly + 100, 'Update', 30, 'middle', 700) + '<g class="own"><rect x="' + (lx + 85) + '" y="' + (ly + 124) + '" width="200" height="14" rx="7" fill="#C9D5E8"/><rect x="' + (lx + 85) + '" y="' + (ly + 124) + '" width="140" height="14" rx="7" fill="#2F74DA"/></g>') + scr('d', '<rect class="own" x="' + (lx + 4) + '" y="' + (ly + 4) + '" width="' + (lw - 8) + '" height="' + (lh - 8) + '" rx="8" fill="#20283A"/>') + scr('e', tx(lx + lw / 2, ly + 120, 'No window is open', 25, 'middle', 650, C.MUT)) + '<path class="own" d="M' + (lx - 26) + ',' + (ly + lh + 6) + ' h' + (lw + 52) + ' l-10,16 h-' + (lw + 32) + ' Z" fill="#A9B6CB"/>', { on: 4, cls: 'keep', wait: '@laptop' }) + F.tx(lx + lw / 2, 520, 'Your laptop', 25, { on: 4, wait: '@laptop' }, 'middle', 650);
    s += k.duo(690, 546, 494, 'Each open program stops', 'Here: each copy of each app', { on: 5, off: 6, now: ['5@each'], wait: '@each' }, C.RED, 0, { on: 5, off: 6, wait: '@copy' }) + k.duo(690, 546, 494, 'First: empty the machine', 'Then: its update', { on: 6, now: ['6@empty'], wait: '@empty' }, C.GRN, 0, { on: 6, wait: '@update' });
    var cp = function (id) { return function (mv, a, K) { N.copyTo(id, mv, a, K); }; }, A = [0, 1, 2].map(function (i) { return [cp('a3' + i), 'R', { 5: [['@copy', i * 120, 'X']], 6: [[60, 0, '.']] }]; });
    A.push([function (mv, a, K) { k.svTurn('l3-', ['w', 'u', 'd', 'e'], mv, a, K); }, 'w', { 4: [['@takes', 0, 'u'], ['@then', 0, 'd'], ['@again', 0, 'e']] }]);
    return { s: s, dy: 0, go: N.tell(6, A) };
  };

  S[4] = function () {
    var s = '', G; s += part(N.fleet('f4', { x: 96, y: 96, w: 1088, h: 292, names: ['worker', 'worker2'], cp: 0, gap: 0, cw: 210, ch: 160, app: 'orders', icon: 'orders', copies: [[0, 0, 'k4w2p'], [1, 0, 'm9x7c'], [1, 1, 't6b8n']] }), { on: 0, cls: 'keep' }); G = N.G.f4;
    var a = G.place(0, 0), b = G.place(1, 1), y = 410;
    s += part('<path class="own" d="M' + (a[0] + a[2] / 2) + ',' + (a[1] + a[3] + 26) + ' V' + (y + 34) + ' H' + (b[0] + b[2] / 2) + ' V' + (b[1] + b[3] + 26) + '" fill="none" stroke="#8794AE" stroke-width="5" stroke-dasharray="12 10"/>', KP({ on: 1, off: 3, now: [], wait: '@carry' })) + part('<g class="own"><rect x="478" y="' + (y + 8) + '" width="324" height="52" rx="13" fill="#fff" stroke="#8794AE" stroke-width="2"/></g>' + tx(640, y + 43, 'Nobody can carry it', 27, 'middle', 700), KP({ on: 1, off: 3, now: [], wait: '@carry' }));
    s += k.duoI('memory', 96, 506, 532, 'Its memory', 'Only on this computer', { on: 2, off: 3, now: ['2@memory'], wait: '@memory' }) + k.duoI('queue', 652, 506, 532, 'Its open requests', 'Only on this computer too', { on: 2, off: 3, now: ['2@requests'], wait: '@requests' });
    // the plan
    s += k.duoI('deployment', 96, 416, 532, 'Deployment orders: the plan', 'Wanted: 2 copies', { on: 3, off: 5, now: ['3@plan', '4@orders'], wait: '@plan' }, {}, { on: 3, off: 5, wait: '@wants' }) + F.box(652, 416, 532, 94, { on: 3, off: 5, now: ['3@counts'], wait: '@counts' }) + F.tx(680, 474, 'Copies that are there', 26, { on: 3, off: 5, wait: '@counts' }, 'start', 650) + part([1, 2].map(function (q) { return '<g id="n4-' + q + '">' + tx(1130, 484, q, 54, 'middle', 750, q === 1 ? C.BAD : C.OK) + '</g>'; }).join(''), { on: 3, off: 5, cls: 'keep', wait: '@counts' });
    s += k.duo(96, 536, 1088, 'A new Pod with a new name, on a different machine', 'The old one does not come back', { on: 4, off: 5, now: ['4@new'], wait: '@new' }, C.GR, 0, { on: 4, off: 5, wait: '@different' });
    // the time of a start
    s += F.box(96, 410, 1088, 230, { on: 5, now: [] }) + F.tx(120, 450, 'Until the new copy is ready', 26, { on: 5, wait: 0 }, 'start', 700) + F.tx(120, 505, 'In the test', 25, { on: 6, wait: '@test' }, 'start', 650) + part('<rect class="own" x="280" y="482" width="21" height="32" rx="6" fill="#6C9BE4"/>' + tx(316, 507, '10 seconds', 26, 'start', 700, C.BLUE), KP({ on: 6, wait: '@ten' })) + F.tx(120, 575, 'At noon', 25, { on: 6, wait: '@noon' }, 'start', 650) + part('<rect class="own" x="280" y="552" width="756" height="32" rx="6" fill="#C4573F"/>' + tx(1052, 577, '6 minutes', 26, 'start', 700, C.BAD), KP({ on: 6, wait: '@six' })) + F.tx(280, 620, 'First, the machine had to download the app', 23, { on: 6, wait: '@download' }, 'start', 600);
    s += part(k.known('document', 150, 546, 60) + tx(196, 556, 'It reads the menus of all cafés first', 27, 'start', 650), KP({ on: 5, off: 6, now: [], wait: '@menus' }));
    return { s: s, dy: 0, go: N.tell(6, [[function (mv, q, K) { N.to('f4', mv, q, K); }, 'RR.', { 3: [['@stops', 0, 'ER.'], ['@stops', 1300, '.R.']], 4: [['@starts', 0, '.RS']], 6: [['@ten', 700, '.RR']] }], [function (mv, q, K) { k.svTurn('n4-', ['1', '2'], mv, q, K); }, '1', {}]]) };
  };
})();
