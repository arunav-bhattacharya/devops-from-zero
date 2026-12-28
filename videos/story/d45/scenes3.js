/* Steps 8 to 11: one line with a hole, the names template and values, Helm fills the hole, the folder that is called a chart. */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, L = k.when, KP = t.KP, tx = k.tx, mo = k.mo, H = k.hk, C = H.C, E = H.E;
  var F1 = { z: 34, rh: 72, hd: 54, nz: 26, mono: 0 };

  S[8] = function () {
    var s = '', z = 58, g = z * .602, X0 = 128, HX = X0 + 10 * g, YA = 440, R = [168, 288], CX = 740, CW = 444, F = Object.assign({ icon: 'document' }, F1, { rh: 62 });
    // the two lines of today, and later the same two lines again, made from one
    [['6', 'Production', 0, ['1@line'], 0, '@first', C.BLUE], ['1', 'Test shop', 2, ['2@line'], '@test', '@second', C.SAND]].forEach(function (q, i) { var y = R[i], o = { on: q[2], wait: q[4] }; s += H.field(96, y - 54, 1088, 108, Object.assign({ now: q[3] }, o)) + part(mo(X0, y + 20, 'replicas:', z, 'start', 700) + tx(CX + 20, y + 13, q[1], 36, 'start', 700), KP(o)) + part(mo(HX, y + 20, q[0], z, 'start', 750, q[6]), KP(Object.assign({}, o, { now: [], off: '3@cut' })))
      + part('<g class="own"><rect x="96" y="' + (y - 54) + '" width="1088" height="108" rx="17" fill="none" stroke="#5E9E78" stroke-width="3"/></g>' + mo(HX, y + 20, q[0], z, 'start', 750, '#1F5B3E') + k.tick(1140, y), KP({ on: 6, now: [], wait: q[5] })); });
    s += t.txt(X0 + 2, 398, 'Kubernetes calls the copies replicas', { on: 1, off: 2, wait: '@calls' }, { s: 'font-size:28px;font-weight:650' }) + part(H.cut(HX + 18, 236, 1.5), KP({ on: 3, off: 4, now: [], wait: '@cut' }));
    s += H.field(96, YA - 60, 620, 120, { on: 3, now: ['3@line'], wait: '@hole' }) + part(mo(X0, YA + 20, 'replicas:', z, 'start', 700) + H.slot(HX, YA, H.vw('6', z), z), KP({ on: 3, wait: '@hole' })) + H.say(X0, 556, 'One line for both shops', 32, { on: 3, off: 4, wait: '@fits' }, 0, 0, 700);
    s += part('<path class="own" d="M' + (HX + 40) + ',492 V532" stroke="#2F6FD8" stroke-width="3"/>' + H.tag(HX - 26, 554, 'copies', 30), KP({ on: 4, now: [], wait: '@copies' })) + H.say(X0, 564, 'Name of the hole:', 30, { on: 4, wait: '@name' }, 0, 0, 650);
    s += H.list('a8', CX, 372, CW, 'Production', [['copies', '6', { on: 5, wait: '@copies' }]], { on: 5, now: ['5@list'], wait: '@list' }, F) + H.list('b8', CX, 512, CW, 'Test shop', [['copies', '1']], { on: 6, now: ['6@one'], wait: '@one' }, F);
    s += H.fly('v8a', '6', 'b', z) + H.fly('v8b', '1', 'b', z);
    return { s: s, dy: 0, go: H.each(6, function (n, mv) { var a = H.L.a8[0], b = H.L.b8[0], to = [HX, YA]; if (n < 6) { H.go('v8a', false, a, to, 0, 0); H.go('v8b', false, b, to, 0, 0); return; }
      if (!mv) { H.go('v8a', false, a, to, 0, 0); H.go('v8b', false, b, to, 0, 1); return; } var u = L(6, '@six', 0) - 100, w = Math.max(L(6, '@one', 0) + 200, u + 1500); k.fly('v8a', mv, [[0, a, 0], [u, a, 0], [u + 100, a, 1, E], [u + 800, to, 1], [w - 80, to, 1], [w, to, 0]]); H.go('v8b', mv, b, to, w, 1, 600); }) };
  };

  S[9] = function () {
    var s = '', z = 42, g = z * .602, X0 = 130, Y = 176, at = function (c) { return X0 + c * g; }, pc = function (c, q, o, col) { return part('<rect class="hl" x="' + (at(c) - 1) + '" y="' + (Y - 34) + '" width="' + (q.length * g - 2) + '" height="68" rx="10"/>' + mo(at(c), Y + z * .345, k.apart(q), z, 'start', 700, col), KP(o)); }, CX = 640, CY = 410;
    s += H.field(96, 112, 1088, 128, { on: 0, now: ['1@template'] }) + pc(0, 'replicas:', { on: 0 }) + part(H.slot(at(10), Y, 20 * g, z), KP({ on: 0, off: '3@pair', now: [] }));
    s += part(H.tag(934, 176, 'Template', 32), KP({ on: 1, now: [], wait: '@template' }));
    s += H.list('l9', CX, CY, 420, 'The list', [['copies', '6', { on: 0, now: ['5@copies'] }]], { on: 0, now: ['1@list', '5@list'] }, F1) + part(H.tag(CX + 250, CY + 28, 'Values', 28), KP({ on: 1, now: [], wait: '@values' }));
    s += part(H.ask(at(20), Y, 30, '#2F6FD8'), KP({ on: 2, off: '3@pair', wait: '@find' })) + part(k.known('shell', 150, 440, 72) + tx(206, 432, 'A program sees only text.', 28, 'start', 700) + tx(206, 470, 'Where is the hole?', 28, 'start', 700), KP({ on: 2, off: 3, wait: '@program' }));
    s += pc(10, '{{', { on: 3, now: ['3@open'], wait: '@pair' }, C.BLUE) + pc(28, '}}', { on: 3, now: ['3@close'], wait: '@pair' }, C.BLUE);
    s += part('<path class="own" d="M' + at(11) + ',246 V268" stroke="#5E8FDD" stroke-width="3"/>' + tx(at(11), 298, 'opens', 27, 'middle', 700, C.BLUE), KP({ on: 3, off: 5, now: [], wait: '@open' })) + part('<path class="own" d="M' + at(29) + ',246 V268" stroke="#5E8FDD" stroke-width="3"/>' + tx(at(29), 298, 'closes', 27, 'middle', 700, C.BLUE), KP({ on: 3, off: 5, now: [], wait: '@close' }));
    s += pc(13, '.Values', { on: 4, now: ['4@values', '5@values'], wait: '@values' }, '#7A4FA8') + pc(20, '.copies', { on: 4, now: ['4@copies', '5@copies'], wait: '@copies' }, '#2F7D6B');
    s += t.ar('M' + at(16.5) + ',246 V336 H' + (CX + 60) + ' V' + (CY - 18), [CX + 60, CY - 6], { on: 5, now: [], wait: '@list' }, '#7A4FA8', { a: 90, w: 5 }) + t.ar('M' + at(23.5) + ',246 V300 H' + (CX + 470) + ' V' + (CY + 94) + ' H' + (CX + 440), [CX + 428, CY + 94], { on: 5, now: [], wait: '@take' }, '#2F7D6B', { a: 180, w: 5 });
    s += part(k.num(116, 440, 1) + tx(146, 449, 'Go to the list Values', 29, 'start', 700, '#7A4FA8'), KP({ on: 5, wait: '@list' })) + part(k.num(116, 506, 2) + tx(146, 515, 'Take the line copies', 29, 'start', 700, '#2F7D6B'), KP({ on: 5, wait: '@take' }));
    return { s: s, dy: 0 };
  };

  S[10] = function () {
    k.dir = 'bookshop-chart'; var s = '', TX = 680, TW = 504, one = function (v, o) { return part(mo(128, 366, 'copies:', 23) + H.val(128 + 8 * 13.85, 358, v, 'b', 23), KP(o)); };
    s += k.folder(96, 112, 450, 528, 'hole', { on: 2, now: ['2@folder'], wait: '@folder' });
    s += part(H.hl(112, 170, 418, 104, 11) + '<rect class="sheet" x="112" y="170" width="418" height="104" rx="11"/>' + k.known('source', 138, 196, 32) + mo(162, 204, 'one.yaml', 22, 'start', 700) + mo(124, 250, 'replicas: <tspan fill="#2457B0">' + H.V('copies') + '</tspan>', 21.5), KP({ on: 2, now: ['2@hole', '3@hole'], wait: '@line' }));
    s += part(H.hl(112, 294, 418, 104, 11) + '<rect class="sheet" x="112" y="294" width="418" height="104" rx="11"/>' + k.known('document', 138, 320, 32) + mo(162, 328, 'values.yaml', 22, 'start', 700), KP({ on: 2, now: ['2@list', '4@list'], wait: '@list' })) + one('6', { on: 2, off: '4@one', now: [], wait: '@list' }) + one('1', { on: 4, now: ['4@one'], wait: '@one' });
    s += part('<rect class="own" x="112" y="418" width="418" height="64" rx="11" fill="#F5F6F9" stroke="#A9B4C6" stroke-width="2" stroke-dasharray="8 7"/>' + k.known('source', 138, 450, 32, { state: 'off' }) + mo(162, 457, 'Chart.yaml', 22, 'start', 700, C.MUT) + tx(512, 457, 'explained later', 21, 'end', 600, C.MUT), KP({ on: 2, now: [], wait: '@files' }));
    s += part(H.man(160, 250, 130, '#5F7D70') + tx(244, 246, 'By hand: slow,', 30, 'start', 700) + tx(244, 286, 'and with mistakes', 30, 'start', 700), KP({ on: 1, off: 2, wait: '@hand' }));
    s += part('<circle class="hl" cx="613" cy="250" r="56"/>' + k.known('helm', 613, 250, 88) + tx(613, 330, 'Helm', 28, 'middle', 700), KP({ on: 1, now: ['1@helm', '3@fills'], wait: '@helm' }));
    s += t.term(TX, 112, TW, 320, 'Terminal of Sam', { on: 3, now: [], wait: 0 });
    s += t.typ('y10', TX + 12, 180, TW - 24, '$ helm template hole', { on: 3, now: ['3@command'], wait: 0 }, L(3, '@command', 0) - 200, 46) + H.cmds(TX, 146, TW, [[H.S('---'), { on: 3, wait: '@prints' }], ['# Source: hole/templates/one.yaml', { on: 3, wait: '@prints' }], [H.B('replicas: 6'), { on: 3, now: ['3@replicas'], wait: '@prints' }]], 32);
    s += H.cmds(TX, 246, TW, [['$ helm template hole', { on: 4, now: ['4@command'], wait: '@starts' }], ['...', { on: 4, wait: '@again' }], [H.B('replicas: 1'), { on: 4, now: ['4@replicas'], wait: '@replicas' }]], 32);
    s += part('<rect class="own" x="' + TX + '" y="456" width="' + TW + '" height="184" rx="18" fill="#F6F8FB" stroke="#A9B4C6" stroke-width="2.200" stroke-dasharray="9 8"/>' + k.known('cluster', TX + 48, 502, 52, { state: 'off' }) + tx(TX + 90, 511, 'Cluster', 27, 'start', 700, C.MUT), KP({ on: 5, now: [], wait: '@cluster' })) + H.say(TX + 26, 580, 'Nothing goes here', 30, { on: 5, wait: '@cluster' }, 0, 0, 700) + part(k.known('laptop', 146, 560, 54) + tx(188, 552, 'On the laptop:', 24, 'start', 700) + tx(188, 584, 'files in, text out', 24), KP({ on: 5, now: ['5@laptop'], wait: '@laptop' }));
    return k.typed({ s: s, dy: 0 }, 5);
  };

  S[11] = function () {
    var s = '', RX = 742, RW = 442, HO = '<tspan fill="#2457B0">' + H.V('copies') + '</tspan>';
    s += k.folder(96, 112, 620, 528, 'chart', { on: 1, now: ['1@folder', '5@folder'], wait: '@folder' }) + k.folder(116, 170, 580, 166, 'templates', { on: 2, now: ['2@folder'], wait: '@folder' });
    s += part(H.hl(136, 226, 540, 96, 11) + '<rect class="sheet" x="136" y="226" width="540" height="96" rx="11"/>' + k.known('source', 162, 250, 32) + mo(186, 258, 'bookshop.yaml', 22, 'start', 700) + mo(150, 302, 'replicas: ' + HO, 23), KP({ on: 1, now: ['1@template', '2@files'], wait: '@template' }));
    s += part(H.hl(116, 352, 580, 104, 11) + '<rect class="sheet" x="116" y="352" width="580" height="104" rx="11"/>' + k.known('document', 142, 378, 32) + mo(130, 432, 'copies:', 23) + H.val(130 + 8 * 13.85, 424, '6', 'b', 23), KP({ on: 1, now: ['1@list', '2@list'], wait: '@list' })) + part(tx(166, 386, 'The list', 23, 'start', 700), KP({ on: 1, off: '2@list', now: [], wait: '@list' })) + part(mo(166, 386, 'values.yaml', 22, 'start', 700), KP({ on: 2, now: [], wait: '@list' }));
    s += part(H.hl(116, 472, 580, 150, 11) + '<rect class="sheet" x="116" y="472" width="580" height="150" rx="11"/>' + k.known('package', 142, 498, 32) + mo(166, 506, 'Chart.yaml', 22, 'start', 700), KP({ on: 3, now: ['3@file'], wait: '@file' })) + part(mo(130, 554, 'name: bookshop', 23), KP({ on: 3, now: ['3@name'], wait: '@name' })) + part(mo(130, 594, 'version: ', 23) + H.val(130 + 9 * 13.85, 586, '1.0.0', 'n', 23), KP({ on: 3, now: ['3@version'], wait: '@version' }));
    [['Nina', '1.0.0', 112], ['Tom', '1.1.0', 300]].forEach(function (q, i) { s += H.field(RX, q[2], RW, 170, { on: 4, off: 5, now: [i ? '4@which' : '4@people'], wait: i ? '@copy' : '@people' }) + t.who(q[0], RX + 90, q[2] + 94, 1.02, { on: 4, off: 5, wait: i ? '@copy' : '@people', now: [] }) + part(k.known('package', RX + 206, q[2] + 62, 58) + tx(RX + 246, q[2] + 58, 'bookshop', 25, 'start', 700) + H.val(RX + 246, q[2] + 94, q[1], i ? 'b' : 'n', 24), KP({ on: 4, off: 5, now: [], wait: i ? '@copy' : '@people' })); });
    s += H.say(RX + RW / 2, 530, 'Which one do I have?', 29, { on: 4, off: 5, wait: '@which' }, C.BLUE, 'middle', 700);
    s += part('<circle class="hl" cx="' + (RX + 78) + '" cy="180" r="64"/>' + k.known('package', RX + 78, 180, 104) + tx(RX + 154, 170, 'A chart', 40, 'start', 750, C.BLUE), KP({ on: 5, now: ['5@chart'], wait: '@chart' })) + part(tx(RX + 154, 208, 'an app as a package,', 26, 'start', 650) + tx(RX + 154, 240, 'ready for Kubernetes', 26, 'start', 650), KP({ on: 5, wait: '@package' }));
    s += part('<path class="own" d="M' + RX + ',424 H' + (RX + RW) + '" stroke="#B99A78" stroke-width="12" stroke-linecap="round"/>' + ['postgres', 'redis', 'grafana'].map(function (q, i) { return k.known(q, RX + 80 + i * 140, 366, 82); }).join('') + tx(RX + RW / 2, 306, 'Finished charts', 26, 'middle', 700), KP({ on: 6, now: ['6@finished'], wait: '@makers' })) + part(H.hl(RX, 470, RW, 130, 13) + '<rect class="sheet" x="' + RX + '" y="470" width="' + RW + '" height="130" rx="13"/>' + k.known('document', RX + 60, 535, 72) + tx(RX + 116, 526, 'You write only', 27, 'start', 650) + tx(RX + 116, 562, 'your own list', 27, 'start', 700, C.BLUE), KP({ on: 6, now: ['6@list'], wait: '@write' }));
    return { s: s, dy: 0 };
  };
})();
