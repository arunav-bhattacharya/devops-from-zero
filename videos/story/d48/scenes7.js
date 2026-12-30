/* Steps 29 to 32: the full picture, when less is enough, dos and don'ts, Henry and the turn of the viewer. */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, L = k.when, KP = t.KP, O = k.gitops, G = k.git, X = k.X, tx = O.tx, mn = O.mn, NAVY = k.NAVY, C = O.C;

  S[29] = function () {
    var s = '', Y = 104, H = 542, F = [[96, 300, 'Build', '@build', '#F3F6FC', '#8DA3C4'], [416, 372, 'Choose', '@choose', '#FBF5EC', '#CDB07B'], [808, 376, 'Run', '@run', '#EEF4FF', '#326CE5']];
    F.forEach(function (f, i) { var o = { on: 1, now: ['1' + f[3]], wait: f[3] }; s += k.field(f[0], Y, f[1], H, { on: 0, now: ['1' + f[3]] }, { c: f[4], s: f[5] }) + k.num(f[0] + 34, Y + 32, i + 1, o) + O.words(f[0] + 60, Y + 41, f[2], o, { z: 26, w: 700 }); });
    var it = function (n, x, yy, a, o, z) { return part('<rect class="hl" x="' + (x - 76) + '" y="' + (yy - 40) + '" width="152" height="104" rx="18"/>' + k.known(n, x, yy, z || 60) + tx(x, yy + 54, a, 21, 'middle', 650), KP(o)); }, ch = function (x, yy, v, o) { return part(O.chip(x, yy, v, 36, { a: 'middle' }), KP(o)); };
    // build
    s += it('source', 170, 212, 'Code', { on: 2, now: ['2@code'], wait: '@machine' }) + it('pipeline', 322, 212, 'Machine', { on: 2, now: ['2@machine'], wait: '@machine' }) + O.wire('M208,212 H262', [278, 212], { on: 2, wait: '@machine' });
    s += k.store('r29', 118, 372, 256, 252, 'Registry', { on: 2, now: ['2@registry'], wait: '@registry' }, { shelves: [582] }) + X.box('', 156, 440, 180, 132, 'new', { on: 2, now: ['2@image', '6@content'], wait: '@image' }, { num: 1, fs: 34, at: .5 }) + O.wire('M322,284 C322,330 246,320 246,342', [246, 360], { on: 2, wait: '@image' }, { a: 90 });
    // choose
    var row = function (yy, n, a, o) { return k.one(434, yy, 336, a, o, { h: 60, icon: n, z: 22 }); };
    s += row(166, 'source', 'base', { on: 3, now: [], wait: '@place' }) + row(290, 'source', 'overlays/test', { on: 3, now: ['3@overlay', '4@test'], wait: '@overlay' }) + row(556, 'source', 'overlays/prod', { on: 3, now: ['3@overlay', '4@production', '7@line'], wait: '@overlay' }) + it('pull-request', 602, 418, 'Pull request', { on: 4, now: ['4@pull'], wait: '@pull' }) + part(k.tick(640, 390), KP({ on: 4, now: [], wait: '@brings' }));
    s += O.wire('M560,232 V270', [560, 284], { on: 3, wait: '@overlay' }, { a: 90, c: '#A8843F' }) + O.wire('M602,356 V360', [602, 374], { on: 4, wait: '@pull' }, { a: 90, w: 4, k: 1.3 }) + O.wire('M602,488 V532', [602, 550], { on: 4, wait: '@brings' }, { a: 90 });
    s += ch(716, 320, '6129', { on: 4, now: [], wait: '@test' }) + '<g id="v29-6129">' + ch(716, 586, '6129', { on: 4, now: [], wait: '@production' }) + '</g><g id="v29-6bb1">' + ch(716, 586, '6bb1', { on: 7, now: ['7@number'], wait: '@old' }) + '</g>';
    // run
    s += k.one(830, 166, 332, 'ApplicationSet', { on: 5, now: ['5@applicationset'], wait: '@applicationset' }, { h: 60, icon: 'argo', z: 24 }) + O.app('a29', 886, 446, 96, { on: 5, now: ['5@argo'], wait: '@argo' }, { name: 'Argo CD' }) + O.wire('M886,232 V360', [886, 378], { on: 5, wait: '@makes' }, { a: 90 });
    s += X.shop('test', 966, 250, 198, 170, { on: 5, now: ['5@place', '6@server'], wait: '@place' }) + X.shop('prod', 966, 446, 198, 178, { on: 5, now: ['5@place', '6@server'], wait: '@place' });
    s += X.box('', 996, 300, 138, 104, 'new', { on: 6, now: [], wait: '@exactly' }, { num: 1, fs: 28, at: .5 }) + '<g id="b29-6129">' + X.box('', 996, 500, 138, 104, 'new', { on: 6, now: [], wait: '@content' }, { num: 1, fs: 28, at: .5 }) + '</g><g id="b29-6bb1">' + X.box('', 996, 500, 138, 104, 'mon', { on: 7, now: [], wait: '@old' }, { num: 1, fs: 28, at: .5 }) + '</g>';
    s += O.wire('M778,320 C820,320 800,420 822,428', [832, 432], { on: 5, wait: '@follows' }, { a: 20 }) + O.wire('M778,586 C826,586 800,480 822,470', [832, 465], { on: 5, wait: '@follows' }, { a: -20 }) + O.wire('M934,416 L950,396', [958, 386], { on: 5, wait: '@place' }, { a: -52, w: 3, k: 1.1 }) + O.wire('M934,480 L950,506', [957, 517], { on: 5, wait: '@place' }, { a: 56, w: 3, k: 1.1 });
    s += O.words(886, 590, 'Way back', { on: 7, wait: '@back' }, { a: 'middle', z: 22, c: X.KIND.mon[1] });
    return { s: s, dy: 0, go: G.go(7, [O.spin('a29', [[5, '@argo', 1]], 886, 446), O.show('v29-6129', 1, [[7, '@old', 0]]), O.show('v29-6bb1', 0, [[7, '@old', 1]]), O.show('b29-6129', 1, [[7, '@old', 0]]), O.show('b29-6bb1', 0, [[7, '@old', 1]])]) };
  };

  S[30] = function () {
    var s = '', Xq = 146, W = 490, RX = 736, RW = 448;
    s += k.one(96, 112, 1088, 'Three questions', { on: 1, now: ['1@three'], wait: '@ask' }, { h: 60, icon: 'find', z: 26 });
    [['Only one place?', 'No second shop', 'No overlay, no promotion', 'But still write the digest', 'digest', 2, '@place', '@only', '@need', '@digest'], ['Can the registry lock a tag?', 'Some registries can', 'A second push stops', 'It ends with an error', 'registry', 3, '@registry', '@lock', '@second', '@error'], ['A try on your own laptop?', 'No customer uses it', 'A tag is enough', 'You see each change yourself', 'tag', 5, '@try', '@customer', '@tag', '@enough']].forEach(function (r, i) { var yy = 206 + i * 148;
      s += part('<rect class="own" x="' + Xq + '" y="' + yy + '" width="' + W + '" height="94" rx="12" fill="#fff" fill-opacity=".6" stroke="#A9B9D6" stroke-width="1.800" stroke-dasharray="8 7"/>', KP({ on: 1, off: r[5], now: [], wait: L(1, '@three', 0) + i * 140 })) + k.num(112, yy + 47, i + 1, { on: 1, wait: L(1, '@three', 0) + i * 140 });
      s += k.duo(Xq, yy, W, r[0], r[1], { on: r[5], now: [r[5] + r[6]], wait: r[6] }, '#8DA3C4', 0, { on: r[5], wait: r[7] }) + t.ar('M' + (Xq + W + 14) + ',' + (yy + 47) + ' H' + (RX - 28), [RX - 16, yy + 47], { on: r[5], now: [], wait: r[8] }, NAVY) + k.duoI(r[4], RX, yy, RW, r[2], r[3], { on: r[5], now: [r[5] + r[8]], wait: r[8] }, {}, { on: r[5], wait: r[9] }); });
    s += part(k.tick(756, 474) + tx(780, 482, 'The fault of this week cannot occur', 23, 0, 650, C.ok), KP({ on: 4, now: [], wait: '@fault' }));
    return { s: s, dy: 0 };
  };

  S[31] = function () {
    var s = k.dos([
      ['Build one time', 'Nobody tested a second build', 2, '@build', '@second'],
      ['Write the digest into Git', 'A tag can move to another image', 3, '@write', '@tag'],
      ['Send image and settings together', 'The program needs both', 4, '@send', '@both']], [
      ['Use a version number two times', 'Nobody knows which one runs', 5, '@version', '@nobody'],
      ['Trust Healthy alone', 'Only an order tests the voucher', 6, '@healthy', '@tests'],
      ['Change the base for a try', 'Production gets it at that moment', 7, '@base', '@production']], { H: 152 });
    s += k.duoI('image', 652, 116, 532, 'The tested program', 'It comes to your customers', { on: 1, off: 5, now: ['1@tested'], wait: '@tested' }, {}, { on: 1, off: 5, wait: '@customers' });
    return { s: s, dy: 0 };
  };

  S[32] = function () {
    k.dir = 'my-app';
    var s = '', PX = 292, PY = 104, PW = 250, PH = 276, Z = k.X.gate, z = .53, OX = 580, OY = 104, HX = 850, W = 334, c = X.PC, one = function (n, w, now) { return { on: n, now: now || [], wait: w }; };
    s += X.bust('cu12', 188, 320, 2.1, 'Henry', { on: 0, now: ['1@henry'] });
    s += part('<rect class="hl" x="' + (PX - 7) + '" y="' + (PY - 5) + '" width="' + (PW + 14) + '" height="' + (PH + 12) + '" rx="38"/><g class="own"><rect x="' + PX + '" y="' + PY + '" width="' + PW + '" height="' + PH + '" rx="32" fill="#fff" stroke="#1F2A44" stroke-width="7"/><rect x="' + (PX + PW / 2 - 31) + '" y="' + (PY + 13) + '" width="62" height="16" rx="8" fill="#1F2A44"/></g>' + k.known('bookshop', PX + 40, PY + 60, 34) + tx(PX + 64, PY + 67, 'Bookshop', 22, 0, 650), KP({ on: 0, now: [] }));
    s += part('<g class="own"><rect x="' + (PX + 18) + '" y="' + (PY + 88) + '" width="' + (PW - 36) + '" height="50" rx="12" fill="#EAF1FD"/></g>' + tx(PX + PW / 2, PY + 121, '2 euros back', 23, 'middle', 650), KP({ on: 1, now: [], wait: '@two' })) + part(tx(PX + 24, PY + 172, 'Voucher', 21) + mn(PX + PW - 24, PY + 172, 'book10', 22, 'end', 700), KP({ on: 1, now: ['1@voucher'], wait: '@voucher' }));
    s += part('<g class="own"><rect x="' + (PX + 18) + '" y="' + (PY + 188) + '" width="' + (PW - 36) + '" height="72" rx="12" fill="#CFE8DF"/></g>' + tx(PX + PW / 2, PY + 218, 'Voucher counted:', 22, 'middle', 700, '#1F5B3E') + tx(PX + PW / 2, PY + 247, '18 euros', 22, 'middle', 650, '#1F5B3E'), KP({ on: 2, now: ['2@counted'], wait: 0 }));
    // the gate of the opening, open, with the same number
    var pl = function (x, y, w, q, ok) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="52" rx="9" fill="' + (ok ? c.green : '#fff') + '" stroke="' + (ok ? c.ok : '#8EA3C6') + '" stroke-width="3"/><text x="' + (x + w / 2) + '" y="' + (y + 39) + '" text-anchor="middle" style="font-size:39px;font-weight:750;fill:' + (ok ? '#1F5B3E' : '#24345A') + '">' + q + '</text>'; }, p = Z.P, b = Z.B;
    s += part('<rect class="hl" x="' + (OX - 8) + '" y="' + (OY - 7) + '" width="256" height="' + (538 * z + 12) + '" rx="16"/><g class="own" transform="translate(' + OX + ' ' + OY + ') scale(' + z + ')">' + Z.frame(0, 0) + Z.open(0, 0) + Z.paper(0, 0) + Z.scale(0, 0) + Z.parcel(0, 0) + pl(p[0] + 14, p[1] + 46, 120, '1.4.3', 0) + pl(p[0] + 14, p[1] + 126, 120, '6129', 1) + pl(b[0] + 40, b[1] + 28, 130, '1.4.3', 0) + pl(b[0] + 40, b[1] + 98, 130, '6129', 1) + '</g>' + tx(OX + 120, OY + 20, 'To production', 20, 'middle', 650), KP({ on: 3, now: ['4@number'], wait: '@digest' }));
    s += k.duoI('tag', HX, 104, W, 'Tag', 'A person moves it', { on: 3, now: ['3@tag'], wait: '@tag' }, {}, { on: 3, wait: '@move' }) + k.duoI('digest', HX, 208, W, 'Digest', 'From the content', { on: 3, now: ['3@digest'], wait: '@digest' }, {}, { on: 3, wait: '@content' }) + k.one(HX, 312, W, 'Test it, send this number', { on: 4, now: ['4@send'], wait: '@test' }, { h: 66, icon: 'image', z: 22 });
    // the turn of the viewer
    s += t.term(96, 398, 800, 248, 'Your terminal', { on: 5, now: [], wait: 0 }) + k.lines(96, 398, 800, [['$ kubectl get pods -A -l app=my-app \\', one(5, '@take', ['5@ask'])], ['  -o "custom-columns=PLACE:.metadata.namespace,\\', one(5, '@take', ['5@ask'])], ['IMAGE:.spec.containers[0].image,\\', one(5, '@take', ['5@ask'])], ['IMAGE ID:.status.containerStatuses[0].imageID"', one(5, '@take', ['5@ask'])], ['PLACE   IMAGE        IMAGE ID', one(5, '@image')], ['prod    my-app:2.0   ' + k.GRN('sha256:3fa94c...'), one(5, '@image', ['6@numbers'])], ['test    my-app:2.0   ' + k.GRN('sha256:3fa94c...'), one(5, '@image', ['6@numbers'])]], 27);
    s += k.duoI('find', 916, 398, 268, 'Your turn', 'Two places', { on: 5, now: ['5@turn'], wait: '@turn' }, {}, { on: 5, wait: '@two' }) + part(k.tick(938, 528) + tx(962, 536, 'Equal: as tested', 23, 0, 650, C.ok), KP({ on: 6, now: [], wait: '@equal' })) + part(k.xmark(938, 580) + tx(962, 588, 'Not equal:', 23, 0, 650, '#8E3A26') + tx(962, 618, 'nobody tested it', 23, 0, 650, '#8E3A26'), KP({ on: 6, now: [], wait: '@not' }));
    return { s: s, dy: 0 };
  };
})();
