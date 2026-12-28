/* Steps 7 to 9: the writable layer of a container, the volume, the mount. In steps 8 and 9 the camera is near to the right half of the big picture (k.W20): the place of the database container and of the volume. */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, text = k.text, L = k.when, KP = t.KP, B = t.B, NAVY = k.NAVY, C = k.COL, NB = k.NB, W = k.W20, P = W.P, each = k.each, T20 = 'font-size:20px;font-weight:600', none = { now: [] };

  // step 7: one image, and a thin layer on it for each container
  S[7] = function () {
    k.dir = 'nailbox';
    var s = '', X = [96, 420], CW = 308, LY = 236, LH = 104, IY = 366, RX = 772, RW = 412, i;
    var frame = function (id, x, name, o) { return part('<g' + (id ? ' id="' + id + '"' : '') + '><g class="own"><rect x="' + x + '" y="112" width="' + CW + '" height="244" rx="16" fill="#EAF4FA" stroke="#2C86B8" stroke-width="2.200" stroke-dasharray="9 7"/></g>' + k.known('container', x + 34, 146, 38) + text(x + 62, 154, name, B) + '<g class="own"><rect x="' + (x + 14) + '" y="' + LY + '" width="' + (CW - 28) + '" height="' + LH + '" rx="10" fill="#CFE0FB" stroke="#2F6FD8" stroke-width="2.200"/></g>' + text(x + 30, LY - 14, 'Writable layer', { s: 'font-size:22px;font-weight:650;fill:#1F4FA0' }) + '</g>', KP(o)); };
    s += k.nbBox('c7', 96, 100, 632, 254, 'nailbox', 'nailbox', { on: 1, off: '2@starts', now: ['1@container'], wait: 0 }, { inner: k.nbApp(200, 226, 'The app', 'nailbox', 84) + k.nbDir(420, 158, 240, 168, '/app') + text(540, 312, 'orders.txt', { a: 'middle', s: T20 }) + '<g transform="translate(540 240)">' + k.nbSlip() + '</g>' });
    // the image: one block for all containers
    s += part('<rect class="hl" x="89" y="' + (IY - 7) + '" width="646" height="264" rx="20"/><g class="own"><rect x="96" y="' + IY + '" width="632" height="250" rx="14" fill="#F4EDF3" stroke="#8A5C86" stroke-width="2"/>' + [0, 1, 2, 3].map(function (q) { return '<rect x="112" y="' + (IY + 74 + q * 41) + '" width="600" height="33" rx="7" fill="' + ['#A87FA4', '#9A6F96', '#8A5C86', '#7A4F76'][q] + '"/>'; }).join('') + '</g>' + k.known('image', 136, IY + 37, 42) + text(168, IY + 45, 'Image nailbox:1.0', B), KP({ on: 2, now: ['2@image', '5@image', '6@removes'], wait: '@image' }));
    s += part('<g class="own" transform="translate(694 ' + (IY + 40) + ')"><path d="M-9,-3 v-7 a9,9 0 0 1 18,0 v7" fill="none" stroke="#5E3F5B" stroke-width="3.600"/><rect x="-15" y="-4" width="30" height="23" rx="5" fill="#8A5C86"/><circle cy="6" r="3" fill="#fff"/></g>' + text(670, IY + 45, 'Never changes', { a: 'end', s: 'font-weight:650;fill:#6B4568' }), KP({ on: 2, now: [], wait: '@never' }));
    s += frame('l7', X[0], 'nailbox', { on: 3, now: ['3@layer'], wait: '@puts' }) + k.nbOrder('o7', X[0] + 236, LY + 52, { on: 4, now: [], wait: 0 }) + part('<g id="n7">' + text(X[0] + 32, LY + 60, 'orders.txt', { s: 'font-size:22px;font-weight:600' }) + '</g>', KP({ on: 4, now: [], wait: '@list' }));
    s += frame(0, X[1], 'nailbox-2', { on: 5, now: ['5@each'], wait: '@each' }) + t.txt(X[1] + CW / 2, LY + 60, 'Its own files', { on: 5, wait: '@own' }, { a: 'middle', s: 'font-size:22px;font-weight:600' });
    // the words
    s += k.duoI('image', RX, 112, RW, 'The image', 'Fixed, for each container', { on: 2, now: ['2@image'], wait: '@image' }, {}, { on: 2, wait: '@never' }) + k.duoI('container', RX, 222, RW, 'The writable layer', 'Thin, and empty at the start', { on: 3, now: ['3@writable'], wait: '@layer' }, {}, { on: 3, wait: '@empty' });
    s += k.duo(RX, 332, RW, 'Two containers, two layers', 'One image under both', { on: 5, off: 6, now: ['5@two'], wait: '@two' }, '#8DA3C4', {}, { on: 5, off: 6, wait: '@same' }) + k.duo(RX, 332, RW, 'Remove: the layer goes too', 'And 1042 goes with it', { on: 6, now: ['6@layer'], wait: '@deletes' }, '#C07F6E', {}, { on: 6, wait: '@layer' });
    var T = k.tt(RX, 450, RW, 176, 'Before the remove', { on: 7, now: [], wait: 0 }, 36); s += T.s + T.l(0, '$ docker diff nailbox', { on: 7, now: ['7@docker'], wait: 0 }) + T.l(1, 'C /app', { on: 7, wait: '@layer' }) + T.l(2, 'A /app/orders.txt', { on: 7, now: ['7@new'], wait: '@new' });
    return { s: s, dy: 0, go: each(7, function (n, mv) {
      var gone = n === 6; k.see('l7', gone ? 0 : 1); k.see('o7', gone ? 0 : 1); k.see('n7', gone ? 0 : 1); if (!mv) return;
      if (n === 4) { var a = L(4, '@writes', 0); k.go('o7', mv, [[0, [0, -90], 0], [a - 200, [0, -90], 0], [a, [0, -90], 1], [a + 700, [0, 0], 1]]); }
      if (n === 6) { var u = L(6, '@deletes', 0); ['l7', 'o7', 'n7'].forEach(function (q) { k.fly(q, mv, [[0, [0, 0], 1], [u, [0, 0], 1], [u + 600, [0, -26], 0]]); }); }
      if (n === 7) { var v = L(7, '@shows', 0); ['l7', 'o7', 'n7'].forEach(function (q) { k.fly(q, mv, [[0, [0, 0], 0], [v, [0, 0], 0], [v + 400, [0, 0], 1]]); }); }
    }) };
  };

  // the camera for steps 8 and 9: the right half of the big picture, large. What stands in it has the coordinates of k.W20
  var near = function (s, y) { return '<g transform="translate(' + (640 - 879 * 1.7) + ' ' + (y - 526 * 1.7) + ') scale(1.7)">' + s + '</g>'; };
  k.NEAR = [[569, 416, 620, 220], [113, 119, 1054, 374]];
  var bx = W.REDIS, plain = function (id, name, o, f, inner) { return k.nbBox(id, bx[0], bx[1], bx[2], bx[3], name, 'container', o, Object.assign({ inner: inner }, f)); };

  S[8] = function () {
    var s = '', Y = 306, lay = function () { return '<g class="own"><rect x="' + (bx[0] + 24) + '" y="' + (bx[1] + 88) + '" width="' + (bx[2] - 48) + '" height="98" rx="8" fill="#CFE0FB" stroke="#2F6FD8" stroke-width="1.600"/></g>' + text(bx[0] + 26, bx[1] + 76, 'Writable layer', { s: 'font-size:17px;font-weight:600;fill:#1F4FA0' }); }, o0 = [bx[0] + 145, bx[1] + 137], w = '';
    w += plain('c8', 'The container', { on: 0, now: ['1@container'] }, 0, lay());
    w += k.w20.hole(W.VOL, '', { on: 1, off: '2@volume', wait: '@place' }) + k.w20.vol(0, { on: 2, off: '3@name', now: ['2@volume'], wait: '@volume' }, { name: 'A volume', plain: 1, fs: 24 }) + k.w20.vol(0, { on: 3, now: ['4@volume', '5@volume'], wait: '@name' });
    w += plain('c8n', 'A new container', { on: 0, now: ['5@new'] }, 0, lay()) + k.nbOrder('o8', P.vol[0], P.vol[1], { on: 0, now: [] });
    s += near(w, 306);
    // the words below
    s += k.duo(96, 550, 520, 'The orders need another place', 'A container does not live for long', { on: 1, off: 2, now: ['1@orders'], wait: '@orders' }, '#8DA3C4', {}, { on: 1, off: 2, wait: '@longer' }) + k.duoI('whale', 96, 550, 520, 'A folder that Docker keeps', 'Outside of all containers', { on: 2, off: 3, now: ['2@folder'], wait: '@folder' }, {}, { on: 2, off: 3, wait: '@outside' });
    s += k.duo(96, 550, 520, 'It has a name of its own', 'And no container owns it', { on: 3, off: 4, now: ['3@name'], wait: '@name' }, NB.vol, {}, { on: 3, off: 4, wait: '@belongs' }) + k.duo(96, 550, 520, 'The container goes', 'The volume stays', { on: 4, off: 5, now: ['4@remove'], wait: '@remove' }, NB.vol, {}, { on: 4, off: 5, wait: '@stays' }) + k.duo(96, 550, 520, 'A new container', 'The same volume, the same data', { on: 5, off: 6, now: ['5@new'], wait: '@new' }, NB.vol, {}, { on: 5, off: 6, wait: '@same' });
    s += k.duo(96, 550, 520, 'Only on your order', 'Docker does not delete it by itself', { on: 6, now: ['6@only'], wait: '@deletes' }, NB.vol, {}, { on: 6, wait: '@only' }) + part('<rect class="hl" x="737" y="566" width="334" height="62" rx="16"/><g class="own"><rect x="744" y="573" width="320" height="48" rx="11" fill="#15171A"/></g><text class="mono" x="904" y="604" text-anchor="middle" style="font-size:22px;fill:#E9EBEE">docker volume rm</text>', KP({ on: 6, now: ['6@order'], wait: '@order' }));
    var inC = [o0[0] - P.vol[0], o0[1] - P.vol[1]];
    return { s: s, dy: 0, go: each(6, function (n, mv) {
      k.see('c8', n < 4 ? 1 : 0); k.see('c8n', n > 4 ? 1 : 0); k.go('o8', false, [[0, n < 2 ? inC : [0, 0], 1]]); if (!mv) return;
      if (n === 2) { var a = L(2, '@folder', 0); k.go('o8', mv, [[0, inC, 1], [a, inC, 1], [a + 1100, [0, 0], 1]]); }
      if (n === 4) { var u = L(4, '@remove', 0); k.fly('c8', mv, [[0, [0, 0], 1], [u, [0, 0], 1], [u + 700, [-40, 0], 0]]); }
      if (n === 5) { var v = L(5, '@new', 0); k.fly('c8n', mv, [[0, [-40, 0], 0], [v - 200, [-40, 0], 0], [v + 500, [0, 0], 1]]); }
    }) };
  };

  S[9] = function () {
    var s = '', w = '', D = W.DIR, A = [bx[0] + 20, D[1], 116, D[3]], p1 = P.data, p2 = [A[0] + 58, p1[1]];
    w += plain(0, 'The container', { on: 0, now: ['2@container'] });
    w += part(k.nbDir(A[0], A[1], A[2], A[3], '/app'), KP({ on: 0, now: [] })) + part(k.nbDir(D[0], D[1], D[2], D[3], '/data'), KP({ on: 2, off: '3@connection', now: [], wait: '@folder' }));
    w += k.w20.vol(0, { on: 0, now: ['2@volume', '4@volume'] }) + part(text(P.vol[0], P.vol[1] + 7, 'Empty', { a: 'middle', c: 'k' }), KP({ on: 0, off: 4, now: [] })) + part(k.known('source', p2[0], p2[1] - 10, 38) + text(p2[0], p2[1] + 30, 'The code', { a: 'middle', s: T20 }), KP({ on: 0, off: 5, now: [] }));
    w += k.nbPipe('M' + (bx[0] + 262) + ',558 H' + (W.VOL[0] + 8), { on: 3, now: [], wait: '@connection' }) + part(k.nbDir(D[0], D[1], D[2], D[3], '/data', 1), KP({ on: 3, now: [], wait: '@connection' })) + part(text(p1[0], p1[1] - 4, 'Joined with', { a: 'middle', s: 'font-size:17px;font-weight:600' }) + text(p1[0], p1[1] + 20, 'the volume', { a: 'middle', s: 'font-size:17px;font-weight:600' }), KP({ on: 3, now: [], wait: '@mount' }));
    w += k.nbOrder('p9', 0, 0, { on: 4, wait: 0, now: [] }) + part('<g transform="translate(' + p2[0] + ' ' + p2[1] + ')"><g id="q9">' + k.nbSlip({ n: 'notes', t: '.txt', bad: 1 }) + '</g></g>', KP({ on: 5, now: [], wait: 0 }));
    s += near(w, 306);
    s += part(text(684, 386, '?', { a: 'middle', s: 'font-size:60px;font-weight:700;fill:#2F6FD8' }), KP({ on: 1, off: '2@place', now: [], wait: '@how' })) + t.tag('A mount', 684, 312, { on: 3, now: ['3@mount'], wait: '@mount' });
    s += k.duo(96, 530, 500, 'How does the app get there?', 'The folder is outside', { on: 1, off: 2, now: ['1@app'], wait: '@app' }, '#8DA3C4', {}, { on: 1, off: 2, wait: '@outside' }) + k.duo(96, 530, 500, 'The volume gets a place', 'A folder, for example /data', { on: 2, off: 3, now: ['2@place'], wait: '@place' }, NB.vol, {}, { on: 2, off: 3, wait: '@folder' }) + k.duo(96, 530, 500, 'A mount', 'It joins the volume and a folder', { on: 3, off: 4, now: ['3@mount'], wait: '@mount' }, NB.vol) + k.duo(96, 530, 500, 'The app writes into /data', 'The file lands in the volume', { on: 4, off: 5, now: ['4@writes'], wait: '@writes' }, C.OK[1], {}, { on: 4, off: 5, wait: '@lands' }) + k.duo(96, 530, 500, 'The app writes into /app', 'The file stays in the container', { on: 5, off: 6, now: ['5@file'], wait: '@file' }, '#C07F6E', {}, { on: 5, off: 6, wait: '@layer' });
    s += k.anatomy(330, 550, [['nailbox-data', 'First the volume', { on: 6, now: ['6@volume'], wait: '@two' }, NB.vol, { on: 6, wait: '@volume' }], [':', '', { on: 6, now: ['6@colon'], wait: '@colon' }, '#46536C'], ['/data', 'Then the folder', { on: 6, now: ['6@folder'], wait: '@folder' }, '#2C86B8']], { z: 30 }).s;
    return { s: s, dy: 0, go: each(6, function (n, mv) {
      k.go('p9', false, [[0, P.vol, 1]]); k.go('q9', false, [[0, [0, 0], 1]]); if (!mv) return;
      if (n === 4) { var a = L(4, '@writes', 0), b = L(4, '@lands', 0); k.go('p9', mv, [[0, [p1[0], p1[1] - 40], 0], [a, [p1[0], p1[1] - 40], 0], [a + 400, p1, 1], [Math.max(a + 700, b - 100), p1, 1], [Math.max(a + 1700, b + 900), P.vol, 1]]); }
      if (n === 5) { var u = L(5, '@file', 0); k.go('q9', mv, [[0, [0, -40], 0], [u, [0, -40], 0], [u + 500, [0, 0], 1]]); }
    }) };
  };
})();
