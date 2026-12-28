/* The parts that several steps share: cards with two lines, numbers, the dos and don'ts, the milk shelf of the supermarket (steps 3 and 4), the two servers with their Pods (steps 6, 13 and 16), a flat server.
   The signs of the known things (Pod, node, etcd, container ...) come from ../known.js. */
(function () {
  var k = KIT, P = PRO, K = P.K, Q = P.Q, t = k.work, part = k.part, draw = k.draw, label = k.label, text = k.text, KP = t.KP, B = t.B, NAVY = k.NAVY, L = k.when, E = 'cubic-bezier(.45,0,.2,1)';
  k.COL = { BLUE: ['#DCE5F4', '#8DA3C4'], OK: ['#E3EFE3', '#7FA487'], RED: ['#F6E9E3', '#C79C8C'], GREY: ['#EEF0F4', '#AEB8CB'] };
  k.num = function (x, y, n, o) { return part('<circle cx="' + x + '" cy="' + y + '" r="15" fill="' + NAVY + '"/><text x="' + x + '" y="' + (y + 7.4) + '" text-anchor="middle" style="font-size:21px;font-weight:700;fill:#fff">' + n + '</text>', KP(o)); };
  // a card with two lines, 94 high; o2: the second line comes at its own word
  k.duo = function (x, y, w, a, b, o, c, f, o2) {
    if (k.tw2(a, 24, 650) + 42 > w || k.tw(b) + 42 > w) throw new Error('card too narrow: ' + a + ' / ' + b);
    return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="106" rx="13"/><rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="94" rx="10"/><path d="M' + x + ',' + (y + 10) + ' v74" stroke="' + (c || NAVY) + '" stroke-width="4" stroke-linecap="round"/>' + text(x + 24, y + 39, a, B), KP(o)) + part(text(x + 24, y + 73, b, f || { c: 'k' }), KP(o2 || Object.assign({}, o, { now: [] })));
  };
  // two columns of rules: [head line, reason, beat, word of the head, word of the reason]
  k.dos = function (yes, no) {
    var s = '', W = 532, X = [96, 652], Y = 116, HD = 60, H = 140, first = Math.min.apply(null, no.map(function (r) { return r[2]; }));
    [['Do', '#E3EFE3', yes], ['Do not', '#F6E9E3', no]].forEach(function (c, j) { var x = X[j], n = c[2].length;
      s += part('<rect class="sheet" x="' + x + '" y="' + Y + '" width="' + W + '" height="' + (HD + n * H + 6) + '" rx="12"/><path d="M' + x + ',' + (Y + HD) + ' V' + (Y + 12) + ' a12,12 0 0 1 12,-12 H' + (x + W - 12) + ' a12,12 0 0 1 12,12 V' + (Y + HD) + ' Z" fill="' + c[1] + '"/>' + text(x + 28, Y + 39, c[0], B), KP({ on: j ? first : 0, wait: 0 }));
      c[2].forEach(function (r, i) { var y = Y + HD + 4 + i * H; if (k.tw2(r[0], 24, 650) + 76 > W || k.tw(r[1]) + 76 > W) throw new Error('card too narrow: ' + r[0] + ' / ' + r[1]);
        if (i) s += part('<path d="M' + (x + 24) + ',' + y + ' H' + (x + W - 24) + '" stroke="#E3E7EF" stroke-width="1.6"/>', KP({ on: j ? first : 0, wait: 0 }));
        s += part('<rect class="hl' + (j ? ' hbad' : '') + '" x="' + (x + 10) + '" y="' + (y + 16) + '" width="' + (W - 20) + '" height="' + (H - 32) + '" rx="9"/>' + (j ? k.xmark(x + 36, y + 53) : k.tick(x + 35, y + 53)) + text(x + 62, y + 61, r[0], B), KP({ on: r[2], now: [r[2]], wait: r[3] })) + t.txt(x + 62, y + 97, r[1], { on: r[2], wait: r[4] }, { c: 'k' }); }); });
    return s;
  };
  // a flat server from the front, with its name (known.js). dead: no light
  k.srv = function (x, y, w, h, name, dead) { return '<g transform="translate(' + x + ' ' + y + ')">' + k.rack(w, h, dead ? 'dead' : '', name) + '</g>'; };
  // a container that a sentence can name: the blue frame around it lights up at its word
  k.box = function (x, y, w, h, t, o, f) { return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="' + (h + 12) + '" rx="14"/>' + k.crate(x, y, w, h, t, f), KP(o)); };

  // ---- the supermarket: a room with one shelf for six cartons of milk. F = its size, (RX, RY) = the middle of the floor
  var F = 2.2, RX = 386, RY = 456, U = 84, V = 44, H = 92, STEEL = { t: '#E3E8F0', l: '#CBD3E0', r: '#AAB5C8' }, S0 = [-26, 66], SV = [18, 38], LV = [6, 45], SLOT = [];
  var at = function (u, v, z) { var q = Q(0, 0, u, v, z || 0); return [RX + F * q[0], RY + F * q[1]]; };
  [1, 0].forEach(function (b) { [0, 1, 2].forEach(function (i) { SLOT.push([S0[0] + 16 + i * 30, 27, LV[b]]); }); });
  K.MilkRoom = function (x, y) {
    var s = P.room(x, y, U, V, H, P.T.blue, '', '', null) + P.shadow(x, y, S0[0] - 2, S0[1] + 2, SV[0], SV[1]);
    s += P.box(x, y, S0[0], S0[1], SV[1] - 2, SV[1], 0, 82, { t: '#F4F7FB', l: '#EEF3F9', r: '#CBD3E0' }) + P.box(x, y, S0[0] - 3, S0[0], SV[0], SV[1], 0, 82, STEEL);
    LV.forEach(function (z) { s += P.box(x, y, S0[0], S0[1], SV[0], SV[1], z - 3, z, STEEL); });
    return s + P.box(x, y, S0[1], S0[1] + 3, SV[0], SV[1], 0, 82, STEEL) + P.box(x, y, S0[0] - 3, S0[1] + 3, SV[0], SV[1], 82, 85, STEEL);
  };
  // the plan: a sign on the upper edge of the shelf
  K.PlanSign = function (x, y) { return P.box(x, y, S0[0] + 6, S0[1] - 6, SV[0] - 2, SV[0], 86, 110, { t: '#FFFFFF', l: '#FFFFFF', r: '#CBD3E0' }) + '<g transform="' + P.onU(x, y, SV[0] - 2, 110) + '"><rect x="' + (S0[0] + 6) + '" y="0" width="5" height="24" fill="#2C4273"/><text x="' + ((S0[0] + S0[1]) / 2 + 2) + '" y="17" text-anchor="middle" style="font-size:14px;font-weight:700;fill:#1F2A44">Always 6</text></g>'; };
  k.milk = {
    at: at, F: F, SLOT: SLOT,
    room: function (o) { return part(k.under(RX, RY, U, V, F) + draw('MilkRoom', RX, RY, F), KP(o)); },
    sign: function (id, o) { return part('<g id="' + id + '">' + draw('PlanSign', RX, RY, F) + '</g>', KP(o)); },
    // one carton at its place on the shelf. id: for its way
    box: function (id, i, o) { var p = at.apply(null, SLOT[i]); return part('<g id="' + id + '">' + draw('CreamBox', p[0], p[1], F * .98, { c: '#6C92D6' }) + '</g>', KP(Object.assign({ now: [] }, o))); },
    free: function (i, o) { var a = at(SLOT[i][0], SV[0], SLOT[i][2]), z = 27 * F; return part('<path d="M' + (a[0] - 17 * F * .5) + ',' + (a[1] - 5 - 17 * F * .25) + ' l' + 17 * F + ',' + 17 * F * .5 + ' v' + -z + ' l' + -17 * F + ',' + -17 * F * .5 + ' Z" fill="none" stroke="#A03E28" stroke-width="2.200" stroke-dasharray="6 5" stroke-linejoin="round"/>', KP(o)); },
    person: function (id, look, u, v, o, f) { var p = at(u, v); return part('<g id="' + id + '">' + k.halo(p[0], p[1], 50, 24) + draw('Figure', p[0], p[1], F * 1.06, look) + '</g>', o); },
    to: function (u, v, u2, v2) { var a = at(u, v), b = at(u2, v2); return [b[0] - a[0], b[1] - a[1]]; }
  };

  // ---- the two servers of a cluster, each with an open bay, and the Pods in it as tiles. id: a short name for this step. o: y, names (in the head of each server)
  k.trays = function (id, o) {
    var v = k.studio, W = 470, HT = 200, Y = o.y || 300, N = o.names || [], X = [96 + W / 2 + 14, 1184 - W / 2 - 14], T = { W: W, H: HT, X: X, Y: Y }, p = function (n) { return { x: X[n], y: Y, rx: -15, ry: 0 }; }, STEP = 142;
    T.at = function (n, i, more) { return v.on(p(n), Object.assign({ x: (i - 1) * STEP, y: 1, z: 28 }, more)); };
    T.none = { x: 0, y: 0, o: 0 };
    // blocks: [name, text, 'dead' | 'new' | nothing]
    T.scene = function (blocks, on) { return v.scene([0, 1].map(function (n) { return v.rack3(id + 'g' + n, W, HT, { name: N[n] }) + (n ? '' : v.rack3(id + 'gx', W, HT, { state: 'dead', name: o.stopped || N[0] })); }).join('') + blocks.map(function (b) { return v.tile3(id + b[0], 'pod', 78, { d: 26, text: b[1], state: b[2] }); }).join(''), on || { on: 0 }, id + 'cam', [2600, '50% 30%']); };
    // dead: the first server is off. at: the moment (ms) when it goes off
    T.glass = function (dead) { v.move(id + 'g0', false, [[0, p(0)]]); v.move(id + 'g1', false, [[0, p(1)]]); v.move(id + 'gx', false, [[0, T.over(dead ? 1 : 0)]]); };
    T.over = function (q) { return Object.assign(v.on(p(0), { x: 0, y: 0, z: 2 }), { o: q }); };
    T.off = function (at) { v.move(id + 'gx', true, [[0, T.over(0)], [at, T.over(0)], [at + 160, T.over(1)]]); };
    T.put = function (b, pose) { v.move(id + b, false, [[0, pose || T.none]]); };
    T.p = p; T.id = function (b) { return id + b; };
    return T;
  };
  // the card of the plan: as k.duoI, with a written page on its tile (the plan is a file, not a loop)
  k.duoPlan = function (x, y, w, a, b, o, o2) {
    var z = 58, tx = x + 20 + z + 16;
    return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="106" rx="13"/><rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="94" rx="10"/><g class="own" transform="translate(' + (x + 18 + z / 2) + ' ' + (y + 47) + ')">' + k.squircle(z, k.twoTone('#46536C')) + '<path d="M-11,-16 H5 L13,-8 V16 H-11 Z" fill="#fff" stroke="#fff" stroke-width="3" stroke-linejoin="round"/><path d="M-6,-5 H4 M-6,3 H8 M-6,11 H8" stroke="#46536C" stroke-width="3" stroke-linecap="round"/></g>' + k.text(tx, y + 39, a, t.B), KP(o)) + part(k.text(tx, y + 73, b, { c: 'k' }), KP(o2));
  };
  // a thing with a body changes its state at `at` ms: the second one comes over the first one, and only then the first one goes. So nothing gets pale in between
  k.swap = function (id, id2, mv, p, at) { var v = k.studio, q = Object.assign({}, p, { z: (p.z || 0) + 1 }), off = function (x) { return Object.assign({}, x, { o: 0 }); }; v.move(id2, mv, [[0, off(q)], [at, off(q)], [at + 110, q]]); v.move(id, mv, [[0, p], [at + 150, p], [at + 152, off(p)]]); };
  // the names of the Pods of the real run: the last five letters
  k.flyIn = function (id, mv, u, from, d) { k.fly(id, mv, [[0, from, 0], [u, from, 0], [u + 160, from, 1, E], [u + 160 + (d || 640), [0, 0], 1]]); };
})();
