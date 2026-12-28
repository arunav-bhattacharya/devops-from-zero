/* Steps 22 to 24: which way for which setting, dos and don'ts, the turn of the viewer. */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, L = k.when, KP = t.KP, tx = k.tx, mn = k.mn, C = k.C, NAVY = k.NAVY;

  S[22] = function () {
    var s = '', X = 146, W = 500, RX = 746, RW = 438;
    [['One short value?', 'A price, or an address', 'Variable', 'From a ConfigMap', 'configmap', 2, '@short', '@price', '@variable', '@configmap'], ['A long file, or a change?', 'While the app runs', 'Mounted file', 'From a ConfigMap, as a folder', 'volume', 3, '@long', '@changes', '@mounted', '@file#2'], ['A password, or a key?', 'Not for all people', 'Secret', 'And protect it', 'secret', 4, '@password', '@key', '@secret', '@protect'], ['One app, one computer?', 'It needs none of this', 'An env file', 'Outside of Git', 'source', 5, '@app', '@none', '@env', '@outside']].forEach(function (r, i) { var y = 122 + i * 136;
      s += part('<rect class="own" x="' + X + '" y="' + y + '" width="' + W + '" height="94" rx="12" fill="#fff" fill-opacity=".6" stroke="#A9B9D6" stroke-width="1.800" stroke-dasharray="8 7"/>', KP({ on: 1, off: r[5], now: [], wait: L(1, '@kind', 0) + i * 140 }));
      s += k.num(112, y + 47, i + 1, { on: 1, wait: L(1, '@kind', 0) + i * 140 }) + k.duo(X, y, W, r[0], r[1], { on: r[5], now: [r[5] + r[6]], wait: i === 3 ? r[6] : 0 }, C.GR, 0, { on: r[5], wait: r[7] });
      s += t.ar('M' + (X + W + 12) + ',' + (y + 47) + ' H' + (RX - 26), [RX - 14, y + 47], { on: r[5], now: [], wait: r[8] }, NAVY) + k.duoI(r[4], RX, y, RW, r[2], r[3], { on: r[5], now: [r[5] + r[8]], wait: r[8] }, {}, { on: r[5], wait: r[9] }); });
    return { s: s, dy: 0 };
  };

  S[23] = function () {
    var s = k.dos([
      ['Restart the copies after each change', 'Variables come only at the start', 2, '@restart', '@variables'],
      ['Ask more than one copy', 'Two copies can have two values', 3, '@ask', '@two'],
      ['Give a change a new name', 'Then an undo brings the old value', 4, '@give', '@undo']], [
      ['Read configured as done', 'It says only: the list is stored', 5, '@configured', '@stored'],
      ['Put a password into a ConfigMap', 'All people of the team can read it', 6, '@password', '@people'],
      ['Put a Secret file into Git', 'base64 hides nothing', 7, '@secret', '@hides']], { H: 152 });
    s += k.duoI('settings', 652, 116, 532, 'For each setting', 'Three things to do, three to avoid', { on: 1, off: 5, now: ['1@rules'], wait: '@rules' }, {}, { on: 1, off: 5, wait: '@each' });
    return { s: s, dy: 0 };
  };

  S[24] = function () {
    var s = '', PX = 292, PY = 112, PW = 228, PH = 290, LX = 556, LW = 628, BW = 330, i;
    s += t.who({ who: 'cu6' }, 182, 306, 2.2, { on: 0, now: ['1@adam'] }, {}, 'Adam');
    s += part('<rect class="hl" x="' + (PX - 7) + '" y="' + (PY - 7) + '" width="' + (PW + 14) + '" height="' + (PH + 14) + '" rx="38"/><g class="own"><rect x="' + PX + '" y="' + PY + '" width="' + PW + '" height="' + PH + '" rx="32" fill="#fff" stroke="#1F2A44" stroke-width="7"/><rect x="' + (PX + 84) + '" y="' + (PY + 14) + '" width="62" height="18" rx="9" fill="#1F2A44"/></g>' + tx(PX + 24, PY + 32, '19:20', 20, 0, 650) + k.known('bookshop', PX + 42, PY + 66, 34) + tx(PX + 68, PY + 74, 'Bookshop', 22) + tx(PX + 22, PY + 124, 'Travel guide', 25, 0, 700), KP({ on: 0, now: ['1@travel'] }));
    s += part(tx(PX + 22, PY + 162, 'Delivery', 22) + '<rect class="own" x="' + (PX + 20) + '" y="' + (PY + 174) + '" width="188" height="44" rx="11" fill="#CFE8DF"/>' + tx(PX + PW / 2, PY + 204, '6.00 euros', 25, 'middle', 750, '#1F5B3E'), KP({ on: 2, now: [], wait: '@six' })) + part('<g id="ld24">' + k.known('restart', 0, 0, 40) + '</g>', { on: 2, off: 3, cls: 'keep', wait: '@loads' });
    s += part('<g class="own"><rect x="' + (PX + 20) + '" y="' + (PY + 228) + '" width="188" height="44" rx="22" fill="#2E5FB4"/></g>' + tx(PX + PW / 2, PY + 258, 'Order', 23, 'middle', 650, '#fff'), KP({ on: 0, off: '3@orders', now: [] })) + part('<g class="own"><rect x="' + (PX + 20) + '" y="' + (PY + 228) + '" width="188" height="44" rx="22" fill="#2F7D55"/></g>' + tx(PX + PW / 2, PY + 258, 'Ordered', 23, 'middle', 650, '#fff'), KP({ on: 3, now: [], wait: '@orders' }));
    s += k.duoI('schedule', LX, 112, LW, 'In the evening', 'One more look at the same page', { on: 1, off: 3, now: ['1@evening'], wait: 0 }, {}, { on: 1, off: 3, wait: '@looks' }) + [['First look', '@six'], ['Second look', '@six#2']].map(function (q, j) { return part(tx(LX + 157 + j * 314, 268, q[0], 24, 'middle', 650) + k.price(LX + 157 + j * 314, 330, 6, 82), KP({ on: 2, off: 3, now: [], wait: q[1] })); }).join('');
    // the board of the opening, with one clear number
    var cell = function (x, w, v, c) { return '<rect x="' + x + '" y="168" width="' + w + '" height="100" rx="7" fill="' + c + '" stroke="#24345A" stroke-width="1.500"/><path d="M' + (x - 3) + ',218 H' + (x + w + 3) + '" stroke="#BFD0EE" stroke-width="3"/><text x="' + (x + w / 2) + '" y="248" text-anchor="middle" style="font-size:86px;font-weight:700;fill:#fff">' + v + '</text>'; };
    s += part('<rect class="hl" x="' + (LX - 7) + '" y="105" width="' + (BW + 14) + '" height="186" rx="17"/><g class="own"><rect x="' + LX + '" y="112" width="' + BW + '" height="172" rx="10" fill="#BFD0EE" stroke="#24345A" stroke-width="1.800"/><path d="M' + LX + ',156 V122 a10,10 0 0 1 10,-10 H' + (LX + BW - 10) + ' a10,10 0 0 1 10,10 V156 Z" fill="#2E5FB4" stroke="#24345A" stroke-width="1.800"/>' + cell(LX + 20, 88, 6, '#2F7D55') + cell(LX + 134, 82, 0, '#22304F') + cell(LX + 228, 82, 0, '#22304F') + '<circle cx="' + (LX + 121) + '" cy="258" r="5" fill="#22304F"/></g>' + tx(LX + BW / 2, 143, 'Delivery, euros', 23, 'middle', 650, '#fff'), KP({ on: 3, now: ['3@clear'], wait: '@price' }));
    s += part([0, 1, 2].map(function (j) { var x = LX + BW + 62 + j * 92; return '<circle class="own" cx="' + x + '" cy="198" r="38" fill="#CFE8DF" stroke="#2F7D55" stroke-width="2.400"/>' + tx(x, 213, '6', 42, 'middle', 750, '#1F5B3E'); }).join('') + tx(LX + BW + 154, 274, 'All copies say 6', 23, 'middle', 650, '#2F7D55'), KP({ on: 3, now: [], wait: '@clear' }));
    s += part(k.shop('p24', ['copy 1', 'copy 2', 'copy 3'].map(function (q, j) { return { x: LX + j * 212, y: 312, n: q }; }), { w: 204, h: 168, use: ['6'] }), KP({ on: 4, now: ['4@copy'], wait: '@running' }));
    s += k.duo(96, 420, 424, 'A change is ready', 'When all copies have it', { on: 4, now: ['4@ready'], wait: '@change' }, C.OK, 0, { on: 4, wait: '@all' });
    // the turn of the viewer
    s += k.field(96, 534, 424, 106, { on: 5, now: ['5@turn'], wait: 0 }) + part(k.known('settings', 134, 587, 46) + tx(170, 579, 'One setting', 25, 0, 700) + tx(170, 611, 'of your app', 23), KP({ on: 5, wait: '@one' }));
    [['restart', 'Restart', '@find'], ['schedule', 'Wait', '@must'], ['image', 'New version', '@before']].forEach(function (q, j) { s += k.one(LX + j * 212, 555, 204, q[0], q[1], { on: 6, now: [], wait: q[2] }, { h: 64, z: 21 }); });
    s += t.ar('M528,587 H538', [550, 587], { on: 6, now: [], wait: '@find' }, NAVY);
    return { s: s, dy: 0, go: k.each42(6, function (n, mv) { k.shopTo('p24', false, '666'); var P = [PX + PW - 34, PY + 156]; if (mv && n === 2) { var u = L(2, '@loads', 0); k.fly('ld24', mv, [[0, P, 0], [u, P, 0], [u + 200, P, 1], [u + 900, P, 1], [u + 1100, P, 0]]); } else k.see('ld24', 0); }) };
  };
})();
