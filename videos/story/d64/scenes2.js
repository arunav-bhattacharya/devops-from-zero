/* Steps 7 and 8: the lost house key, and what each part of it is in the work of Daniel. The big things are soft 3D; the door is seen from the front, because its lock is the point. */
(function () {
  var k = KIT, S = k.S, t = k.work, L = k.when, Z = k.d64, O = Z.O, C = Z.C, tx = Z.tx, OWN = { top: '#B4705A', topD: '#965944', hair: '#6E4A35', cut: 'bob', wears: 'cardigan', pants: '#46506A', pantsD: '#39425A' }, GREY = { top: '#8A93A5', topD: '#727B8E', hair: '#5E6678', skin: '#B9C0CC', skinD: '#A2AABA', pants: '#66718A', pantsD: '#566079' };
  var fig = function (x, y, z, f) { return k.halo(x, y, 30 * z, 14 * z) + k.draw('Figure', x, y, z, Object.assign({ pose: 'stand' }, f)); };
  // a front door, w x h. lock: 'old' brass, 'new' green; open: 1 = the door stands open
  var door = function (x, y, w, h, lock, open) {
    var c = lock === 'new' ? C.OK : '#94732F', s = Z.R(x - 11, y - 11, w + 22, h + 11, 6, '#F1ECE3', '#B9A98F', 2);
    if (open) return s + Z.R(x, y, w, h, 3, '#33415F') + '<path class="own" d="M' + x + ',' + y + ' l' + w * .6 + ',' + h * .06 + ' V' + (y + h * .97) + ' L' + x + ',' + (y + h) + ' Z" fill="#5E9698" stroke="#3C6A6C" stroke-width="2.200" stroke-linejoin="round"/><circle class="own" cx="' + (x + w * .5) + '" cy="' + (y + h * .54) + '" r="7" fill="' + c + '" stroke="#fff" stroke-width="1.600"/>';
    s += Z.R(x, y, w, h, 3, '#5E9698', '#3C6A6C', 2.2) + Z.R(x + w * .16, y + h * .09, w * .68, h * .3, 4, '#79AFB1', '#3C6A6C', 1.6) + Z.R(x + w * .16, y + h * .66, w * .68, h * .26, 4, '#6FA5A7', '#3C6A6C', 1.6);
    return s + Z.R(x + w * .62, y + h * .43, w * .28, h * .19, 6, c, '#fff', 2) + '<circle class="own" cx="' + (x + w * .76) + '" cy="' + (y + h * .505) + '" r="6" fill="#fff"/><path class="own" d="M' + (x + w * .76) + ',' + (y + h * .5) + ' v' + h * .06 + '" stroke="#fff" stroke-width="5" stroke-linecap="round"/>';
  };
  var key = k.ident.keyArt, KEYS = ['House', 'Garden gate', 'Cellar', 'Car'];
  var gate = function (x, y, w, h) { var s = '', i; for (i = 0; i < 6; i++) s += Z.R(x + i * w / 5 - 6, y + (i % 5 ? 10 : 0), 12, h - (i % 5 ? 10 : 0), 4, '#C9B08F', '#94784F', 1.6); return Z.R(x, y + h * .3, w, 9, 3, '#C9B08F', '#94784F', 1.6) + Z.R(x, y + h * .72, w, 9, 3, '#C9B08F', '#94784F', 1.6) + s; };
  var man = function (x, y, z) { return fig(x, y, z, { top: '#3A4B78', topD: '#2C3A60', hair: '#4A3B30', cut: 'short', wears: 'blazer', tie: '#A8604F', pants: '#2F3A52', pantsD: '#262F45' }); };
  var bag = function (x, y, z) { return '<g class="own" transform="translate(' + x + ' ' + y + ') scale(' + z + ')"><path d="M-16,-20 q0,-20 16,-20 q16,0 16,20" fill="none" stroke="#7A5A3A" stroke-width="5"/><path d="M-32,-22 h64 l5,46 a6,6 0 0 1 -6,6 h-62 a6,6 0 0 1 -6,-6 z" fill="#B98A5C" stroke="#7A5A3A" stroke-width="2.400" stroke-linejoin="round"/><path d="M-30,-22 q30,16 60,0" fill="#5E4630" stroke="#7A5A3A" stroke-width="2"/></g>'; };

  S[7] = function () {
    var s = '', RX = 732, RW = 452;
    s += Z.p(k.halo(352, 470, 230, 110) + k.draw('HomeHouse', 352, 452, 4.3, { tone: 'teal' }), O(0, 0, { off: 6, n: ['1@house'] }));
    s += Z.p(Z.g('w7', fig(560, 560, 1.9, OWN)), O(0, 0, { off: 5 })) + Z.t(560, 622, 'You', O(1, '@you', { off: 3 }), 23, 'middle', 650);
    s += Z.p('<g id="k7">' + key(0, 0, .62) + '</g>', O(1, '@lose', { off: '3@finds' })) + Z.word(420, 622, 'Lost', 'bad', O(1, '@somewhere', { off: 3 }), 22);
    // the list
    s += Z.role(RX, 112, RW, 'document', 'My keys', KEYS.map(function (q, i) { return [q, O(2, i ? '@list' : '@list', { n: i ? [] : ['2@take'] })]; }), O(2, '@list', { off: 5 }), { c: C.GR, t: '#E3ECF8' }).replace(/data-off="99"/g, 'data-off="5"') + Z.p(Z.ln('M' + (RX + 16) + ',194 H' + (RX + 120), C.BAD, 4) + tx(RX + RW - 22, 202, 'Off the list', 22, 'end', 650, C.BADT), O(2, '@take', { off: 5 }));
    // the door
    s += Z.sheet(RX, 378, RW, 262, '', O(3, '@does', { off: 6 })) + Z.p(door(RX + 40, 404, 132, 236, 'old'), O(3, '@does', { off: '3@open' })) + Z.p(door(RX + 40, 404, 132, 236, 'old', 1), O(3, '@open', { off: 4 })) + Z.p(door(RX + 40, 404, 132, 236, 'old'), O(4, 0, { off: '4@new' })) + Z.p(door(RX + 40, 404, 132, 236, 'new'), O(4, '@new', { off: 6 }));
    s += Z.p(key(RX + 310, 440, 1.2), O(3, '@finds', { off: 6 })) + Z.p(k.xmark(RX + 212, 510) + tx(RX + 236, 518, 'The lost key', 24, 0, 650, C.BADT) + tx(RX + 236, 550, 'still opens it', 24, 0, 650, C.BADT), O(3, '@open', { off: 4 }));
    s += Z.p(k.tick(RX + 212, 510) + tx(RX + 236, 518, 'A new lock', 24, 0, 650, C.OKT), O(4, '@new', { off: 6 })) + Z.t(RX + 236, 550, 'The old key', O(4, '@old', { off: 6 }), 24, 0, 650) + Z.t(RX + 236, 582, 'opens nothing', O(4, '@opens', { off: 6 }), 24, 0, 650);
    s += Z.p(Z.g('f7', fig(430, 590, 1.9, GREY)), O(3, '@person', { off: 4 })) + Z.p(fig(300, 586, 1.9, { top: '#4F6FA0', topD: '#3E5A86', hair: '#8C9099', cut: 'crop', wears: 'shirt', pants: '#3F4B66', pantsD: '#323D56', hat: 'cap', hatC: '#36425C' }) + tx(300, 630, 'Locksmith', 22, 'middle', 650), O(4, '@new', { off: 5 }));
    // the gardener
    s += Z.p(fig(560, 560, 1.9, { top: '#7F9158', topD: '#677843', hair: '#8C9099', beard: 1, wears: 'shirt', hat: 'straw', pants: '#5A5346', pantsD: '#484237' }) + tx(560, 622, 'Gardener', 23, 'middle', 650), O(5, '@gardener', { off: 6 }));
    s += Z.sheet(RX, 112, RW, 250, tx(RX + 24, 152, 'One small key', 25, 0, 700), O(5, '@fewer', { off: 6, h: 1 })) + Z.p(gate(RX + 40, 196, 150, 130) + key(RX + 326, 226, 1) + k.tick(RX + 226, 226), O(5, '@garden', { off: 6 })) + Z.p(k.xmark(RX + 226, 300) + tx(RX + 250, 308, 'Not the house', 23, 0, 650), O(5, '@not', { off: 6 }));
    // the large house with its doorman
    s += Z.p(k.halo(330, 560, 200, 92) + k.draw('GrandHotel', 330, 566, 2.45, {}), O(6, 0, { n: ['6@large'] })) + Z.p(man(720, 590, 3.2) + tx(720, 632, 'Doorman', 24, 'middle', 650), O(6, '@doorman')) + Z.p(fig(1060, 590, 3.2, OWN), O(6, '@looks')) + Z.p(bag(890, 520, 1.7), O(6, '@bag')) + Z.p(Z.eye(890, 392, 1.8, C.NAVY) + Z.ln('M890,424 V446', C.NAVY, 4, '2 9'), O(6, '@bag'));
    s += Z.word(890, 308, 'What is in it?', '', O(6, '@bag'), 26);
    return { s: s, dy: 0, go: Z.each(6, function (n, mv) { var a = L(1, '@lose', 0); if (mv && n === 1) Z.go('k7', mv, [[0, [540, 480], 0], [a, [540, 480], 1], [a + 700, [420, 580], 1]]); else k.fly('k7', false, [[0, [420, 580], 1]]);
      if (mv && n === 3) { a = L(3, '@person', 0); Z.go('f7', mv, [[0, [40, 14], 0], [a, [40, 14], 1], [a + 900, [-140, -4], 1]]); } else k.fly('f7', false, [[0, [-140, -4], 1]]); }) };
  };

  S[8] = function () {
    var s = '', W = 204, G = 17, X = function (i) { return 96 + i * (W + G); }, m = function (i) { return X(i) + W / 2; };
    var A = [['The lost key', '@lost', 'Old password', '@password', ''], ['Off the list', '@list', 'Deleted code', '@delete', 'bad'], ['New lock', '@lock', 'New password', '@password', 'ok'], ['Few keys', '@keys', 'A role', '@roles', ''], ['Look into bags', '@look', 'A rule', '@rule', '']];
    var pic = [key(m(0), 206, 1.25), Z.R(m(1) - 60, 136, 120, 140, 8, '#fff', C.GR, 2) + [0, 1, 2].map(function (i) { return Z.R(m(1) - 42, 160 + i * 36, [70, 84, 58][i], 12, 6, i ? '#C3D1E8' : '#E0A996'); }).join('') + Z.ln('M' + (m(1) - 50) + ',166 h98', C.BAD, 4), door(m(2) - 44, 138, 88, 146, 'new'), key(m(3) - 26, 172, .85) + gate(m(3) - 56, 208, 112, 76), man(m(4) - 34, 284, 1.75) + bag(m(4) + 48, 254, .82)];
    A.forEach(function (q, i) { var n = i + 1; s += Z.sheet(X(i), 112, W, 240, tx(m(i), 332, q[0], 23, 'middle', 650), O(0, 0, { n: [n + q[1]] })) + Z.p(pic[i], O(0, 0));
      s += t.ar('M' + m(i) + ',366 V398', [m(i), 412], O(n, q[3]), C.NAVY, { a: 90 }) + Z.sheet(X(i), 426, W, 74, tx(m(i), 471, q[2], 24, 'middle', 700, q[4] === 'ok' ? C.OKT : q[4] ? C.BADT : 0), O(n, q[3], { h: 1 }), q[4] === 'ok' ? { c: '#EAF5EE', s: C.OK } : q[4] ? { c: '#FBEDE8', s: C.BAD } : {}); });
    s += Z.t(m(1), 526, 'Not a cure', O(2, '@only', { off: 6 }), 23, 'middle', 650, C.BADT) + Z.t(m(3), 526, 'Later', O(4, '@later', { off: 6 }), 23, 'middle', 650, C.MUT);
    // a password has many copies
    s += Z.t(96, 560, 'One key', O(6, '@one', { off: 7 }), 25, 0, 650) + Z.p(key(250, 550, .7), O(6, '@one', { off: 7 }));
    var c = [], i; for (i = 0; i < 26; i++) c.push(key(480 + (i % 13) * 56, 548 + Math.floor(i / 13) * 52, .4, '')); [0, 1].forEach(function (r) { for (var j = 0; j < 13; j++) s += Z.p(c[r * 13 + j], O(6, L(6, '@thousand', 0) - 500 + (r * 13 + j) * 55, { off: 7 })); });
    s += Z.t(96, 610, 'A password: many copies', O(6, '@password', { off: 7 }), 25, 0, 650, C.BADT);
    s += Z.sheet(96, 540, 1088, 92, k.tick(420, 586) + tx(450, 595, 'Daniel begins with the lock', 29, 0, 700, C.OKT), O(7, '@daniel'), { c: '#EAF5EE', s: C.OK });
    return { s: s, dy: 0 };
  };
})();
