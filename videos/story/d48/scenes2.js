/* Steps 6 to 9: the theatre, the theatre beside the software, the tag as a sticker, two files with one name. */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, L = k.when, KP = t.KP, O = k.gitops, G = k.git, X = k.X, tx = O.tx, mn = O.mn, NAVY = k.NAVY, Q = PRO.Q;
  var at = function (x, y, z, u, v, h) { var p = Q(0, 0, u, v, h || 0); return [x + z * p[0], y + z * p[1]]; };
  // the theatre: a rehearsal stage and the main stage with seats. It gives the places of the set
  var theatre = function (rx, ry, rz, mx, my, mz, o1, o2) { var d = k.draw, q = at(mx, my, mz, -10, -78); return { s: part(d('Stage48', rx, ry, rz, { U: 52, V: 34, H: 76 }), KP(o1)) + part(d('Stage48', mx, my, mz, { U: 66, V: 40, H: 96 }) + d('Seats48', q[0], q[1], mz, { n: 6 }), KP(o2)), r: at(rx, ry, rz, 4, 0, 12), m: at(mx, my, mz, 4, 4, 12) }; };
  var set = function (id, z, f, o, extra) { return part('<g id="' + id + '">' + k.draw('Set48', 0, 0, z, f) + (extra || '') + '</g>', Object.assign({ cls: 'keep' }, o)); };

  S[6] = function () {
    var s = '', WX = 254, WY = 408, z = 1.7, T = theatre(560, 346, 1.55, 940, 430, 1.86, { on: 2, now: [], wait: '@rehearsal' }, { on: 3, now: [], wait: '@carry' }), w = at(WX, WY, 1.48, 4, -8), w2 = w, g = function (id, x, y, who, pose, flip, o) { return part('<g id="' + id + '">' + k.draw('Figure', x, y, 1.55, { pose: pose, who: who, flip: flip }) + '</g>', Object.assign({ cls: 'keep' }, o)); }, up = [T.r[0], T.r[1]], mm = [T.m[0], T.m[1]];
    s += part(PRO && k.draw('Shop48', WX, WY, 1.48), KP({ on: 0, now: [] })) + T.s;
    s += t.tag('Workshop', WX, 546, { on: 1, now: ['1@workshop', '5@workshop'], wait: '@workshop' }) + t.tag('Rehearsal stage', 540, 486, { on: 2, now: ['2@rehearsal'], wait: '@rehearsal' }) + t.tag('Main stage', 990, 608, { on: 3, now: ['3@set'], wait: '@carry' });
    s += g('b6', WX - 88, WY + 16, 'cu10', 'raise', 0, { on: 1, wait: '@workshop' }) + g('c6', WX + 60, WY + 54, 'cu12', 'stand', 1, { on: 1, wait: '@workshop' });
    s += set('n6', z, { grey: 1 }, { on: 4, wait: '@new' }) + set('set6', z, {}, { on: 1 }) + set('o6', z, { open: 1 }, { on: 2 }) + set('q6', z, { num: '71' }, { on: 5 });
    s += g('a6', up[0] - 78, up[1] + 46, 'cu14', 'raise', 0, { on: 2, wait: '@actors' }) + part(k.label(up[0] - 84, up[1] - 100, 'Actor'), KP({ on: 2, off: 3, now: ['2@actors'], wait: '@actors' }));
    s += g('d6', 0, 0, 'cu10', 'hold', 0, { on: 3 }) + g('e6', 0, 0, 'cu13', 'hold', 1, { on: 3 }) + part(k.label(mm[0] - 40, mm[1] - 158, 'Workers'), KP({ on: 3, off: 4, now: ['3@workers'], wait: '@same' }));
    s += X.sign(w[0] + 14, w[1] - 118, 46, '?', { on: 4, off: 5, wait: '@tested' }, X.BAD) + O.words(WX, 592, 'Nobody tested this door', { on: 4, off: 5, wait: '@nobody#2' }, { a: 'middle', z: 21, c: '#8E3A26' });
    s += k.duoI('digest', 386, 546, 352, 'The number 71', 'Burned into the wood', { on: 5, now: ['5@number'], wait: '@number' }, {}, { on: 5, wait: '@same' });
    var way = function (dx, dy) { return G.track(dx < 0 ? 'd6' : 'e6', [up[0] + dx, up[1] + dy, 0], [[3, '@workers', [up[0] + dx, up[1] + dy, 1], 200], [3, '@carry+250', [mm[0] + dx, mm[1] + dy, 1], 1500], [4, 0, [mm[0] + dx, mm[1] + dy, 0], 300]]); };
    return { s: s, dy: 0, go: G.go(5, [G.track('set6', [w[0], w[1], 0], [[1, '@set', [w[0], w[1], 1], 300], [2, '@stands', [up[0], up[1], 1], 900], [2, '@door', [up[0], up[1], 0], 60], [3, 0, [up[0], up[1], 1], 60], [3, '@carry+250', [mm[0], mm[1], 1], 1500], [5, '@burns', [mm[0], mm[1], 0], 80]]), G.track('o6', [up[0], up[1], 0], [[2, '@door', [up[0], up[1], 1], 60], [3, 0, [up[0], up[1], 0], 60]]), G.track('q6', [mm[0], mm[1], 0], [[5, '@burns', [mm[0], mm[1], 1], 80]]), G.track('n6', [w2[0], w2[1], 0], [[4, '@new', [w2[0], w2[1], 1], 300], [5, 0, [w2[0], w2[1], 0], 300]]), G.track('a6', [0, 0, 1], [[3, 0, [0, 0, 0], 260]]), way(-86, 8), way(92, 44)]) };
  };

  S[7] = function () {
    var s = '', T = theatre(188, 246, .84, 396, 262, .94, { on: 0, now: [] }, { on: 0, now: [] }), Y = 380, z = .9, up = T.r, mm = T.m, FX = 604;
    s += k.field(80, 104, 480, 258, { on: 0, now: [] }) + T.s + set('set7', z, {}, { on: 0 }, '<g class="own"><rect x="-6" y="-13" width="38" height="27" rx="5" fill="#F2E3CC" stroke="#8A6A48" stroke-width="1.600"/></g>' + mn(13, 8, '71', 21, 'middle', 750, '#4A2E1A'));
    [['Rehearsal stage', 'test', 'The test', 1, '@rehearsal', '@test'], ['Main stage', 'bookshop', 'Production', 1, '@main', '@production'], ['The set', 'image', 'The image', 2, '@set', '@image'], ['Burned number', 'digest', 'Its number', 3, '@burned', '@content'], ['Director', 'person', 'A colleague', 4, '@director', '@colleague']].forEach(function (q, i) { var y = Y + i * 54;
      s += k.one(80, y, 200, q[0], { on: q[3], now: [q[3] + q[4]], wait: q[4] }, { h: 46, z: 22 }) + t.ar('M286,' + (y + 23) + ' H302', [314, y + 23], { on: q[3], now: [], wait: q[5] }, NAVY) + k.one(322, y, 238, q[2], { on: q[3], now: [q[3] + q[5]], wait: q[5] }, { h: 46, icon: q[1], z: 22 }); });
    // the same as software: two shops, one box, its number, the page that somebody reads
    s += X.shop('test', FX, 104, 280, 270, { on: 1, now: ['1@test'], wait: '@test' }) + X.shop('prod', FX + 300, 104, 280, 270, { on: 1, now: ['1@production'], wait: '@production' });
    var bx = function (id, o, num) { return part('<g id="' + id + '">' + X.boxD(-90, -72, 180, 144, 'mon') + '<g id="' + id + 'n">' + X.boxD(-90, -72, 180, 144, 'mon', { num: 1, fs: 30, at: .5 }) + '</g></g>', Object.assign({ cls: 'keep' }, o)); }, a = [FX + 140, 254], b = [FX + 440, 254];
    s += bx('c7', { on: 2 }) + bx('b7', { on: 2, wait: '@image' });
    s += O.words(FX + 290, 412, 'Built one time, used in both', { on: 2, wait: '@one' }, { a: 'middle', z: 24 });
    s += k.duoI('digest', FX, 436, 580, 'sha256:6bb11f...', 'The number of the content', { on: 3, now: ['3@number#2'], wait: '@number#2' }, {}, { on: 3, wait: '@content' });
    s += t.who('Sam', FX + 46, 632, .98, { on: 4, now: ['4@colleague'], wait: '@colleague' }, 0, 0) + k.one(FX + 104, 566, 250, 'Reads one line', { on: 4, now: [], wait: '@colleague' }, { h: 54, icon: 'pull-request', z: 22 }) + part(k.tick(FX + 390, 593) + tx(FX + 414, 602, 'Yes', 26, 0, 700, O.C.ok), KP({ on: 4, now: [], wait: '@yes' }));
    s += O.words(FX + 470, 594, 'Before', { on: 4, wait: '@before' }, { z: 22 }) + O.words(FX + 470, 620, 'it moves', { on: 4, wait: '@moves' }, { z: 22 });
    s += part(tx(up[0] - 6, 334, 'Empty', 21, 'middle', 650, O.C.mut), KP({ on: 5, now: [], wait: '@moves' })) + O.words(FX + 290, 412, '', { on: 6, wait: 0 });
    return { s: s, dy: 0, go: G.go(6, [G.track('set7', [up[0], up[1], 1], [[2, '@used', [mm[0], mm[1], 1], 900], [3, 0, [up[0], up[1], 1], 300], [5, '@moves', [mm[0], mm[1], 1], 1000]]), G.track('b7', [a[0], a[1], 1], []), G.track('c7', [a[0], a[1], 0], [[2, '@used', [a[0], a[1], 1], 60], [2, '@used+80', [b[0], b[1], 1], 900], [5, 0, [b[0], b[1], 0], 260], [6, '@copied', [a[0], a[1], 0], 20], [6, '@copied+30', [a[0], a[1], 1], 60], [6, '@copied+100', [b[0], b[1], 1], 900]]), O.show('b7n', 0, [[3, '@number', 1]]), O.show('c7n', 0, [[3, '@number', 1]])]) };
  };

  S[8] = function () {
    var s = '', A = [150, 200, 260, 208], B = [486, 200, 260, 208], sa = [A[0] + 130, A[1] + 74], sb = [B[0] + 130, B[1] + 74], big = [1000, 236], cap = function (x, q, o) { return O.words(x, 466, q, o, { a: 'middle', z: 25 }); };
    s += k.store('r8', 96, 104, 704, 392, 'Registry', { on: 2, now: ['4@registry'], wait: 0 }, { shelves: [410] });
    s += X.box('', A[0], A[1], A[2], A[3], 'mon', { on: 2, now: ['2@box', '5@old'], wait: '@box' }) + X.box('', B[0], B[1], B[2], B[3], 'wed', { on: 3, now: ['3@box'], wait: '@box' }) + cap(sa[0], 'Box of Monday', { on: 2, wait: '@monday' }) + cap(sb[0], 'Box of Wednesday', { on: 3, wait: '@wednesday' });
    s += part('<g id="k8"><g transform="scale(1.5)">' + X.stkD(0, 0, '1.4.2', 26) + '</g></g>', { on: 1, cls: 'keep', wait: '@tag' });
    s += O.words(big[0], 330, 'Tag = sticker', { on: 1, wait: '@sticker' }, { a: 'middle', z: 32, w: 700 });
    s += O.words(sa[0], sa[1] + 10, 'No sticker', { on: 5, wait: '@sticker' }, { a: 'middle', z: 26, w: 700, c: '#fff' });
    // a person writes on a sticker, and the box is closed
    s += k.field(832, 104, 352, 392, { on: 6, now: [], wait: 0 }) + X.box('', 878, 236, 260, 208, 'plain', { on: 6, now: ['6@box'], wait: '@what' }) + X.sign(1008, 384, 60, '?', { on: 6, wait: '@in' }, X.GREY) + part('<g transform="translate(1008 300) scale(1.5)">' + X.stkD(0, 0, '1.4.2', 26) + '</g><g class="own" transform="translate(1086 268)"><path d="M-14,40 L-8,26 L44,-26 L54,-16 L2,36 Z" fill="#5E7FB8" stroke="#24345A" stroke-width="2" stroke-linejoin="round"/><path d="M-14,40 L-8,26 L2,36 Z" fill="#F2E3CC" stroke="#24345A" stroke-width="2" stroke-linejoin="round"/></g>' + tx(1008, 156, 'A person writes this', 23, 'middle', 650), KP({ on: 6, now: ['6@person'], wait: '@wrote' }));
    s += k.duoI('tag', 96, 526, 530, 'The sticker', 'Says what a person wrote', { on: 6, now: ['6@sticker'], wait: '@sticker' }, {}, { on: 6, wait: '@wrote' }) + k.duoI('image', 654, 526, 530, 'The content', 'The sticker does not tell it', { on: 6, now: ['6@box'], wait: '@not' }, {}, { on: 6, wait: '@what#2' });
    var h = function (p, o) { return [p[0], p[1], o === undefined ? 1 : o]; };
    return { s: s, dy: 0, go: G.go(6, [G.track('k8', [big[0], big[1], 1], [[2, '@sticker', h(sa), 800], [4, '@off', [sa[0], sa[1] - 128, 1], 500], [4, '@put', h(sb), 700]])]) };
  };

  // a sheet with one large text. (x, y) = its corner
  X.sheet = function (x, y, w, h, q, name, o, f) { f = f || {}; return part('<rect class="hl" x="' + (x - 7) + '" y="' + (y - 7) + '" width="' + (w + 14) + '" height="' + (h + 14) + '" rx="13"/><g class="own"><path d="M' + (x + 5) + ',' + y + ' H' + (x + w - 26) + ' L' + (x + w) + ',' + (y + 26) + ' V' + (y + h - 5) + ' q0,5 -5,5 H' + (x + 5) + ' q-5,0 -5,-5 V' + (y + 5) + ' q0,-5 5,-5 Z" fill="#fff" stroke="' + (f.c || '#8DA3C4') + '" stroke-width="2.400"/><path d="M' + (x + w - 26) + ',' + y + ' V' + (y + 26) + ' H' + (x + w) + ' Z" fill="#E4ECF9" stroke="' + (f.c || '#8DA3C4') + '" stroke-width="2" stroke-linejoin="round"/></g>' + (name ? mn(x + 14, y + 30, name, 20, 0, 650) : ''), KP(o)) + (q ? part(mn(x + w / 2, y + h * (name ? .74 : .64), q, f.z || 58, 'middle', 700, f.c), KP(Object.assign({}, o, { now: [] }, f.o))) : ''); };
  S[9] = function () {
    k.dir = 'names';
    var s = '', Y = 104, H = 296, i;
    s += k.folder(96, Y, 316, H, 'monday', { on: 1, now: ['2@monday'], wait: '@two' }) + k.folder(440, Y, 316, H, 'wednesday', { on: 1, now: ['2@wednesday'], wait: '@files' });
    s += X.sheet(154, 176, 200, 196, '18', '1.4.2.txt', { on: 1, now: ['2@name'], wait: '@two' }, { c: X.KIND.mon[1], z: 72, o: { on: 3, wait: '@eighteen' } }) + X.sheet(498, 176, 200, 196, '20', '1.4.2.txt', { on: 1, now: ['2@name'], wait: '@files' }, { c: X.KIND.wed[1], z: 72, o: { on: 3, wait: '@twenty' } });
    s += t.term(96, 424, 660, 222, 'Terminal of Grace', { on: 3, now: [], wait: 0 }) + k.lines(96, 424, 660, [['$ cat monday/1.4.2.txt wednesday/1.4.2.txt', { on: 3, now: ['3@prints'], wait: '@prints' }], [k.VIO('18'), { on: 3, now: ['3@eighteen'], wait: '@eighteen' }], [k.ORA('20'), { on: 3, now: ['3@twenty'], wait: '@twenty' }]], 36);
    s += O.words(420, 540, 'With the voucher', { on: 4, wait: '@with' }, { z: 22, c: '#C9B4FF' }) + O.words(420, 576, 'Without it', { on: 4, wait: '@without' }, { z: 22, c: '#FFBE6B' });
    // an image has thousands of files: the stack goes over the edge of its window
    s += k.field(790, Y, 394, 380, { on: 5, now: ['5@image'], wait: '@image' }) + O.words(987, Y + 40, 'An image', { on: 5, wait: '@image' }, { a: 'middle', z: 26, w: 700 });
    var st = ''; for (i = 0; i < 22; i++) st += '<rect x="' + (892 + i % 3 * 3) + '" y="' + (466 - i * 14) + '" width="184" height="12" rx="3" fill="#fff" stroke="#8DA3C4" stroke-width="1.600"/>';
    s += part('<g class="own">' + st + '</g>', KP({ on: 5, now: [], wait: '@thousands' })) + part('<rect class="own" x="902" y="282" width="172" height="76" rx="12" fill="#fff" stroke="#8DA3C4" stroke-width="2"/>' + tx(988, 314, 'Thousands', 24, 'middle', 700) + tx(988, 343, 'of files', 22, 'middle'), KP({ on: 5, now: [], wait: '@thousands' }));
    s += O.wire('M987,492 V518', [987, 534], { on: 6, wait: '@need' }, { a: 90, w: 5, k: 1.7 }) + part('<rect class="hl" x="863" y="535" width="248" height="76" rx="16"/><rect class="own" x="870" y="542" width="234" height="62" rx="9" fill="#F2E3CC" stroke="#8A6A48" stroke-width="2.200"/>' + tx(987, 586, '?', 40, 'middle', 750, '#4A2E1A') + tx(987, 638, 'A short number', 24, 'middle', 650), KP({ on: 6, now: ['6@short'], wait: '@short' }));
    return { s: s, dy: 0 };
  };
})();
