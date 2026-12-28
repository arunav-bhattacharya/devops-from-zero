/* Steps 3 and 4: the tent on the camping site, and the Pod beside it. */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, text = k.text, L = k.when, KP = t.KP, B = t.B, NAVY = k.NAVY, E = 'cubic-bezier(.45,0,.2,1)', A = { who: 'cu9' }, Z = { who: 'cu12', flip: 1 }, V = { who: 'cu17' };
  var tx = function (x, y, s, z, a, w, c) { return '<text x="' + x + '" y="' + y + '" text-anchor="' + (a || 'start') + '" style="font-size:' + z + 'px;font-weight:' + (w || 600) + ';fill:' + (c || '#1F2A44') + '">' + s + '</text>'; };

  S[3] = function () {
    var s = '', C = k.camp(470, 420, 1.3), RX = 872, RW = 312, go = {}, TU = -40, TV = 12, P1 = [48, -18], P2 = [66, 26], IN = [150, 6];
    s += C.field({ on: 0, now: ['2@site'] }) + C.tent('c3t', TU, TV, 2, { on: 2, now: ['2@tent'], wait: 0 }) + C.lamp('c3l', TU + 88, TV, 86, 1.9, { on: 4, now: ['4@lamp'], wait: '@lamp' });
    s += C.person('c3b', Z, P2[0], P2[1], 1.62, { on: 0, cls: 'keep' }) + C.person('c3a', A, P1[0], P1[1], 1.62, { on: 0, cls: 'keep' }) + C.sign('c3s', 10, -78, 1.9, 12, { on: 2, now: ['2@number', '3@number'], wait: '@number' }) + C.person('c3v', V, 74, -86, 1.62, { on: 0, cls: 'keep' });
    var lab = function (q, u, v, o) { var p = C.at(u, v); return part(k.label(p[0], p[1] + 38, q), o); };
    s += lab('The people in the tent', 118, 22, { on: 3, off: '5@leave', now: ['3@people', '4@they'], wait: '@share' }) + lab('Visitor', 82, -78, { on: 3, off: 4, now: ['3@visitor'], wait: '@visitor' });
    // the Pod, open: one container, then two
    s += part('<rect class="hl" x="' + (RX - 7) + '" y="105" width="' + (RW + 14) + '" height="214" rx="24"/>' + k.podOpen(RX, 112, RW, 200, 'Pod'), KP({ on: 1, now: ['1@pod'], wait: '@pod' }));
    s += part(k.crate(RX + 24, 174, 264, 116, 'Container', { sign: 'container', fs: 22 }), KP({ on: 1, off: '1@some', now: [], wait: '@one' })) + [0, 1].map(function (i) { return part(k.crate(RX + 20 + i * 140, 174, 132, 116, '', {}) + '<g class="own"><rect x="' + (RX + 56 + i * 140) + '" y="202" width="60" height="60" rx="10" fill="#fff"/></g>' + k.known('container', RX + 86 + i * 140, 232, 46), KP({ on: 1, now: [], wait: '@some' })); }).join('');
    s += k.duo(RX, 330, RW, 'Place number 12', 'One number for all', { on: 2, now: ['2@number', '3@share'], wait: '@number' }, '#8DA3C4', 0, { on: 3, wait: '@share' }) + k.duo(RX, 436, RW, 'One lamp', 'Both use its light', { on: 4, now: ['4@lamp'], wait: '@lamp' }, '#8DA3C4') + k.duo(RX, 542, RW, 'Together', 'They arrive, they leave', { on: 5, now: ['5@together'], wait: '@arrive' }, '#8DA3C4');
    var a = C.to(P1, IN), b = C.to(P2, [IN[0] + 10, IN[1] + 40]), vv = C.to([74, -86], [150, -92]), out = [a, b];
    [0, 1, 2, 3, 4, 5].forEach(function (n) { go[n] = function (mv) {
      ['a', 'b'].forEach(function (q, i) { k.see('c3' + q, n >= 3 && n < 5); if (!mv) return; var u;
        if (n === 3) { u = L(3, '@people', 0) - 200; k.fly('c3' + q, mv, [[0, out[i], 0], [u, out[i], 0], [u + 160, out[i], 1, E], [u + 1100, [0, 0], 1]]); }
        if (n === 5) { u = L(5, '@leave', 0) - 100; k.fly('c3' + q, mv, [[0, [0, 0], 1], [u, [0, 0], 1, E], [u + 900, out[i], 1], [u + 1060, out[i], 0]]); } });
      k.see('c3v', n === 3); if (mv && n === 3) { var w = L(3, '@visitor', 0) - 100; k.fly('c3v', mv, [[0, vv, 0], [w, vv, 0], [w + 160, vv, 1, E], [w + 800, [0, 0], 1]]); }
      k.see('c3t', n >= 2 && n < 5); k.see('c3l', n === 4); if (mv && n === 5) { var z = L(5, '@leave', 0) + 500; k.fade('c3t', mv, z, 0, 400); k.fade('c3l', mv, z, 0, 300); } }; });
    return { s: s, dy: 0, go: go };
  };

  S[4] = function () {
    var s = '', C = k.camp(336, 288, .84), go = {}, RX = 604, RW = 580, PX = RX + 24, PW = RW - 48, P1 = [-28, -26], P2 = [-14, 20], T1 = [-104, 10], T2 = [82, 24], N2 = [158, -4];
    s += C.field({ on: 0, now: ['4@field'] }) + C.tent('c4u', T2[0], T2[1], 1, { on: 0, now: ['5@another'] }) + C.tent('c4t', T1[0], T1[1], 1, { on: 0, now: ['1@tent'] }) + C.lamp('c4l', T1[0] + 71, T1[1], 78, 1.1, { on: 0, now: ['3@lamp'] });
    s += C.person('c4b', Z, P2[0], P2[1], 1, { on: 0, now: ['1@people'] }) + C.person('c4a', A, P1[0], P1[1], 1, { on: 0, cls: 'keep', now: ['1@people', '5@people'] }) + C.sign('c4s', -78, -72, 1.35, 12, { on: 0, now: ['2@number'] });
    // the pairs
    s += part('<rect class="sheet" x="96" y="452" width="480" height="184" rx="14"/>', KP({ on: 1, wait: '@tent' }));
    [['Tent', 'Pod', 1, '@tent', '@pod'], ['People', 'Containers', 1, '@people', '@containers'], ['Place number', 'Network address', 2, '@number', '@address'], ['Lamp', 'Volume, a folder', 3, '@lamp', '@volume'], ['Field', 'Node, the server', 4, '@field', '@node']].forEach(function (q, i) { var y = 484 + i * 34, n = [q[2] + q[3]];
      s += part('<rect class="hl" x="104" y="' + (y - 23) + '" width="464" height="32" rx="8"/>' + tx(122, y, q[0], 22), KP({ on: q[2], now: n, wait: q[3] })) + part(tx(342, y, q[1], 22, 'start', 650), KP({ on: q[2], wait: q[4] })) + part('<path d="M286,' + (y - 7) + ' h30 m-8,-6 l8,6 l-8,6" fill="none" stroke="' + NAVY + '" stroke-width="2.400" stroke-linecap="round" stroke-linejoin="round"/>', KP({ on: q[2], wait: q[4] })); });
    // the nodes
    s += part('<rect class="hl" x="' + (RX - 7) + '" y="105" width="' + (RW + 14) + '" height="312" rx="22"/><g transform="translate(' + RX + ' 112)">' + k.rack(RW, 298, '', 'Node 1') + '</g>', KP({ on: 0, now: ['4@node'] })) + part('<g transform="translate(' + RX + ' 424)">' + k.rack(RW, 212, '', 'Node 2') + '</g>', KP({ on: 0, now: [] })) + part(tx(RX + RW / 2, 556, 'No Pod here', 24, 'middle', 600, '#5B6B85'), KP({ on: 0, off: 5 }));
    s += part('<rect class="hl" x="' + (PX - 6) + '" y="162" width="' + (PW + 12) + '" height="234" rx="24"/>' + k.podOpen(PX, 168, PW, 222, 'Pod'), KP({ on: 1, off: '6@never', now: ['1@pod'], wait: '@pod' })) + part(k.podOpen(PX, 168, PW, 222, '', { state: 'gone' }), KP({ on: 6, now: [], wait: '@never' })) + part(tx(PX + PW / 2, 286, 'The Pod does not move', 24, 'middle', 650, '#8E3A26'), KP({ on: 6, now: [], wait: '@never' }));
    [0, 1].forEach(function (i) { s += part('<g id="c4c' + i + '"><rect class="hl" x="' + (PX + 14 + i * 258) + '" y="220" width="246" height="82" rx="14"/>' + k.crate(PX + 20 + i * 258, 226, 234, 70, i ? 'Helper' : 'Reader', { sign: i ? 'container' : 'bookshop', fs: 21 }) + '</g>', KP({ on: 1, off: '6@never', now: ['1@containers', '2@one'], wait: L(1, '@containers', 0) + i * 200 })); });
    var chip = function (x, y, w, icon, q, o) { return part('<rect class="hl" x="' + (x - 5) + '" y="' + (y - 5) + '" width="' + (w + 10) + '" height="58" rx="15"/><rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="48" rx="11"/>' + k.known(icon, x + 26, y + 24, 32) + tx(x + 50, y + 32, q, 21), KP(o)); };
    s += chip(PX + 20, 322, 234, 'network', '10.244.0.6', { on: 2, off: '6@never', now: ['2@address'], wait: '@address' }) + chip(PX + 278, 322, 234, 'volume', 'Shared folder', { on: 3, off: '6@never', now: ['3@volume', '3@folder'], wait: '@volume' });
    // a container cannot leave
    s += part('<path d="M' + (PX + 296) + ',300 Q' + (PX + 266) + ',302 ' + (PX + 266) + ',326 V490" fill="none" stroke="#B4553F" stroke-width="4" stroke-dasharray="9 8" stroke-linecap="round"/>' + k.xmark(PX + 266, 410), KP({ on: 5, off: 6, now: [], wait: '@container' })) + t.tag('It never leaves', PX + 266, 520, { on: 5, off: 6, now: ['5@never'], wait: '@never' });
    // a new Pod on the second node
    s += part('<g id="c4n">' + k.podOpen(PX, 482, PW, 134, 'New Pod', { state: 'new' }) + k.crate(PX + 20, 538, 160, 60, 'Reader', { sign: 'bookshop', fs: 20 }) + k.crate(PX + 192, 538, 160, 60, 'Helper', { sign: 'container', fs: 20 }) + tx(PX + PW - 20, 516, 'New address', 20, 'end') + tx(PX + PW - 20, 576, '10.244.1.4', 22, 'end', 650) + '</g>', KP({ on: 6, now: ['6@new'], wait: '@kubernetes' }));
    var W = C.to(P1, N2); [0, 1, 2, 3, 4, 5, 6].forEach(function (n) { go[n] = function (mv) { k.fly('c4a', false, [[0, n >= 5 ? W : [0, 0], 1]]); if (mv && n === 5) { var u = L(5, '@people', 0); k.fly('c4a', mv, [[0, [0, 0], 1], [u, [0, 0], 1, E], [u + 1300, W, 1]]); } }; });
    return { s: s, dy: 0, go: go };
  };
})();
