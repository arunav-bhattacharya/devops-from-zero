/* Steps 4 and 5: the truck and the low bridge, one time. At the left the two heights side by side, flat. */
(function () {
  var k = KIT, S = k.S, R = k.road30, t = k.work, part = k.part, text = k.text, label = k.label, L = k.when, KP = t.KP, B = t.B, E = 'cubic-bezier(.45,0,.2,1)', BLUE = '#2F6FD8', SAND = '#A87B2E', GOOD = '#3F8F5F', BAD = '#B4553F';
  var each = function (n, f) { var go = {}, i; for (i = 0; i <= n; i++) (function (j) { go[j] = function (mv) { f(j, mv); }; })(i); return go; };
  // the flat picture of the heights: ground at y = 316
  var GX = 128, GY = 326, Z = 3, sheet = function (o) { return part('<rect class="hl" x="89" y="93" width="314" height="284" rx="20"/><rect class="sheet" x="96" y="100" width="300" height="270" rx="14"/><path d="M112,' + GY + ' H380" stroke="#8794AE" stroke-width="2.5" stroke-linecap="round"/>', KP(o)); };
  var col = function (x, h0, h1, c, o) { return part('<g class="own"><path d="M' + x + ',' + (GY - h0 * Z) + ' V' + (GY - h1 * Z) + ' m-8,0 h16 M' + (x - 8) + ',' + (GY - h0 * Z) + ' h16" stroke="' + c + '" stroke-width="5" stroke-linecap="round"/></g>', KP(Object.assign({ now: [] }, o))); };
  var gate = function (o, bad) { var x = 262, y = GY - 46 * Z, c = bad ? BAD : '#9E927E'; return part('<g class="own"><path d="M' + (x - 14) + ',' + GY + ' V' + (y - 34) + ' H' + (x + 114) + ' V' + GY + ' H' + (x + 100) + ' V' + y + ' H' + x + ' V' + GY + ' Z" fill="' + (bad ? '#F0B7A8' : '#DDD5C7') + '" stroke="' + c + '" stroke-width="2"/></g>', KP(Object.assign({ now: [] }, o))); };
  var pos = function (n, step) { var w = R.way; ['a', 'b', 'x', 'y', 'z'].forEach(function (q) { if (document.getElementById('t' + step + q)) k.fly('t' + step + q, false, [[0, n ? w : [0, 0], 1]]); }); };

  S[4] = function () {
    var s = R.ground({ on: 0, now: [] }), p = R.at(34, -84), bx = R.at(12, -118, 0), P;
    s += R.truck('t4a', 'a', { on: 1, wait: '@truck', now: [] }) + R.bridge({ on: 0, now: ['1@bridge'] }) + R.truck('t4b', 'b', { on: 1, wait: '@truck', now: [] });
    s += R.boxes('t4x', 0, 0, { on: 2, wait: '@boxes' }) + R.boxes('t4y', 1, 1, { on: 2, wait: '@one' }) + R.boxes('t4z', 2, 2, { on: 2, wait: '@other' }) + R.boxes('t4w', 3, 3, { on: 4, wait: '@adds' });
    s += part(k.halo(p[0], p[1], 40, 20) + k.draw('Figure', p[0], p[1], 1.24, { who: 'cu19', pose: 'stand' }), KP({ on: 1, off: '4@drives', now: ['2@driver', '3@he'], wait: '@truck' })) + part(label(p[0] + 170, p[1] + 74, 'The driver', [p[0] + 12, p[1] - 20]), KP({ on: 2, off: '4@drives', now: ['2@driver'], wait: '@driver' }));
    s += part(label(1080, 170, 'A low bridge', [R.at(60, 84, 54)[0] - 6, R.at(60, 84, 54)[1]]), KP({ on: 1, now: ['1@bridge'], wait: '@low' }));
    s += R.tape(15, -122, 16, 49, BLUE, { on: 3, off: 4, wait: '@measures' }) + R.tape(15, -122, 16, 60, BLUE, { on: 4, off: '4@drives', wait: '@up' });
    s += R.tape(26, 64, 0, 46, '#6B5A3E', { on: 3, wait: '@bridge' });
    // the two heights
    s += sheet({ on: 3, now: [], wait: '@measures' }) + part(R.small(GX, GY, Z, 3), KP({ on: 3, now: [], wait: '@measures' })) + part('<g class="own"><rect x="' + (GX + 4) + '" y="' + (GY - 44 * Z) + '" width="88" height="31" rx="4" fill="' + k.twoTone(BLUE) + '"/></g>', KP({ on: 4, now: [], wait: '@adds' })) + t.txt(GX + 48, 356, 'The boxes', { on: 3, wait: '@boxes' }, { a: 'middle', s: 'font-weight:650' }) + gate({ on: 3, wait: '@lower' }) + t.txt(312, 356, 'The bridge', { on: 3, wait: '@lower' }, { a: 'middle', s: 'font-weight:650' });
    s += part('<g class="own"><path d="M' + (GX - 8) + ',' + (GY - 46 * Z) + ' H262" stroke="' + GOOD + '" stroke-width="3" stroke-dasharray="8 7"/></g>' + k.tick(GX + 48, GY - 46 * Z - 24), KP({ on: 3, now: [], wait: '@lower+350' }));
    s += k.duo(760, 470, 424, 'The boxes are lower', 'So he drives away', { on: 3, now: ['3@lower'], wait: '@lower' }, '#7FA487', {}, { on: 4, wait: '@drives' });
    return { s: s, dy: 0, go: each(4, function (n, mv) { var ids = ['a', 'b', 'x', 'y', 'z', 'w'], w = [R.way[0] * .5, R.way[1] * .5];
      ids.forEach(function (q, i) { var id = 't4' + q; if (mv && n === 2 && i > 1 && i < 5) { var u = L(2, ['@boxes', '@one', '@other'][i - 2], 0); k.fly(id, mv, [[0, [0, -70], 0], [Math.max(0, u - 60), [0, -70], 0, E], [u + 420, [0, 0], 1]]); return; }
        if (mv && n === 4) { var d = L(4, '@drives', 0), K = i === 5 ? [[0, [0, -70], 0], [L(4, '@adds', 0), [0, -70], 0, E], [L(4, '@adds', 0) + 420, [0, 0], 1]] : [[0, [0, 0], 1]]; k.fly(id, mv, K.concat([[Math.max(d, L(4, '@adds', 0) + 430), [0, 0], 1, E], [d + 1100, w, 1]])); return; }
        k.fly(id, false, [[0, n === 4 ? w : [0, 0], 1]]); }); }) };
  };

  S[5] = function () {
    var s = R.ground({ on: 0, now: [] }), w0 = [R.way[0] * .5, R.way[1] * .5], ids = ['a', 'b', 'x', 'w'], c = R.at(6, 66, 54), e = 14;
    s += R.truck('t5a', 'a', { on: 0, now: [] }) + R.bridge({ on: 0, now: ['4@bridge'] }) + R.truck('t5b', 'b', { on: 0, now: [] }) + R.boxes('t5x', 0, 2, { on: 0 }) + R.boxes('t5w', 3, 3, { on: 0 });
    s += part('<g class="own">' + [0, 1, 2, 3, 4, 5, 6, 7].map(function (i) { var a = i * Math.PI / 4 + .2; return '<path d="M' + (c[0] + 17 * Math.cos(a)) + ',' + (c[1] + 17 * Math.sin(a)) + ' L' + (c[0] + 38 * Math.cos(a)) + ',' + (c[1] + 38 * Math.sin(a)) + '" stroke="' + BAD + '" stroke-width="5.500" stroke-linecap="round"/>'; }).join('') + '</g>' + k.xmark(c[0], c[1]), KP({ on: 2, now: [], wait: '@stops' }));
    // the heights
    s += sheet({ on: 0, now: [] }) + part('<g id="h5b">' + R.small(GX, GY, Z, 4) + '</g>', KP({ on: 0, now: ['3@boxes'] })) + part(R.small(GX, GY, Z, 0, 1), KP({ on: 1, now: ['3@truck'], wait: '@height' })) + gate({ on: 0, off: '2@stops' }) + gate({ on: 2, wait: '@stops' }, 1);
    s += part('<g class="own"><path d="M' + (GX - 8) + ',' + (GY - 60 * Z) + ' H384" stroke="' + BAD + '" stroke-width="3" stroke-dasharray="8 7"/></g>', KP({ on: 2, now: [], wait: '@high' }));
    s += t.txt(GX + 48, 356, 'The boxes', { on: 0, off: '1@height' }, { a: 'middle', s: 'font-weight:650' }) + t.txt(GX + 48, 356, 'Together', { on: 1, wait: '@height+300' }, { a: 'middle', s: 'font-weight:650' }) + t.txt(320, 356, 'The bridge', { on: 0 }, { a: 'middle', s: 'font-weight:650' });
    // what each thing is
    var RX = 790, RW = 394, row = function (i, a, b, c, o, o2) { var y = 446 + i * 66; return part('<rect class="hl" x="' + (RX - 6) + '" y="' + (y - 6) + '" width="' + (RW + 12) + '" height="64" rx="16"/><rect class="sheet" x="' + RX + '" y="' + y + '" width="' + RW + '" height="52" rx="11"/><rect class="own" x="' + (RX + 16) + '" y="' + (y + 11) + '" width="30" height="30" rx="7" fill="' + k.twoTone(c) + '"/>' + text(RX + 58, y + 34, a, B), KP(o)) + t.txt(RX + 142, y + 34, b, o2); };
    s += row(0, 'Boxes', 'The data of Java', BLUE, { on: 3, now: ['3@boxes'], wait: '@boxes' }, { on: 3, wait: '@data' }) + row(1, 'Truck', 'Memory for Java itself', '#C9A36A', { on: 3, now: ['3@truck'], wait: '@truck' }, { on: 3, wait: '@itself' }) + row(2, 'Bridge', 'The limit: 512 MB', '#8E8471', { on: 4, now: ['4@bridge'], wait: 0 }, { on: 4, wait: '@limit' });
    // the signs
    var g = R.at(46, 8, 0), sign = function (x, y, z, a, b) { return '<g class="own"><path d="M' + x + ',' + y + ' v' + -78 * z + '" stroke="#6E7C97" stroke-width="' + 6 * z + '" stroke-linecap="round"/><circle cx="' + x + '" cy="' + (y - 100 * z) + '" r="' + 36 * z + '" fill="#fff" stroke="#C0392B" stroke-width="' + 8 * z + '"/><text x="' + x + '" y="' + (y - 100 * z + (b ? -2 : 8) * z) + '" text-anchor="middle" style="font-size:' + 23 * z + 'px;font-weight:700;fill:#1F2A44">' + a + '</text>' + (b ? '<text x="' + x + '" y="' + (y - 81 * z) + '" text-anchor="middle" style="font-size:' + 21 * z + 'px;font-weight:700;fill:#1F2A44">' + b + '</text>' : '') + '</g>'; };
    s += part(sign(g[0], g[1], 1, '3 m'), KP({ on: 5, now: ['5@sign'], wait: '@sign' })) + part(label(g[0] - 122, g[1] + 24, 'A sign', [g[0] - 6, g[1] - 14]), KP({ on: 5, now: ['5@sign'], wait: '@sign' }));
    s += part('<rect class="hl hbad" x="976" y="93" width="214" height="286" rx="20"/><rect class="sheet" x="982" y="100" width="202" height="272" rx="14"/>' + sign(1083, 350, 1.42, '512', 'MB') + text(1083, 132, 'The sign for Java', { a: 'middle', s: 'font-size:20px;font-weight:650' }), KP({ on: 6, now: ['6@sign'], wait: '@java' })) + part('<g class="own"><rect x="994" y="184" width="178" height="48" rx="9" fill="#15171A" stroke="#E08D7A" stroke-width="2.500"/><text class="mono" x="1083" y="217" text-anchor="middle" style="font-size:28px;font-weight:700;fill:#fff">-Xmx1g</text></g>', KP({ on: 6, now: [], wait: '@line' }));
    return { s: s, dy: 0, go: each(6, function (n, mv) {
      ids.forEach(function (q) { var id = 't5' + q; if (mv && n === 2) { var u = Math.max(900, L(2, '@stops', 0)); k.fly(id, mv, [[0, w0, 1], [Math.max(0, u - 1300), w0, 1, 'cubic-bezier(.4,0,.7,1)'], [u, R.way, 1]].concat(q === 'w' ? [[u + 160, [R.way[0] - 12, R.way[1] + 6], 1]] : [])); return; } k.fly(id, false, [[0, n < 2 ? w0 : q === 'w' ? [R.way[0] - 12, R.way[1] + 6] : R.way, 1]]); });
      var up = [0, -16 * Z]; if (mv && n === 1) { var h = L(1, '@height', 0); k.fly('h5b', mv, [[0, [0, 0], 1], [Math.max(0, h - 200), [0, 0], 1, E], [h + 300, up, 1]]); } else k.fly('h5b', false, [[0, n ? up : [0, 0], 1]]); }) };
  };
})();
