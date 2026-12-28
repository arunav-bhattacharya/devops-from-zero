/* Steps 4 and 5: the kitchen from the catalogue, and the kitchen beside the shop. The form has the same form as the list of values later: an empty line means the standard. */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, L = k.when, KP = t.KP, tx = k.tx, mo = k.mo, H = k.hk, C = H.C;
  var KT = { std: {}, six: { drawers: 6, oven: 'large' }, blue: { door: 'blue' } };
  H.kit = function (id, X, Y, f) { return Object.keys(KT).map(function (q, i) { return '<g id="' + id + '-' + q + '" opacity="' + (i ? 0 : 1) + '">' + k.draw('CatKitchen', X, Y, f, KT[q]) + '</g>'; }).join(''); };
  H.kitTo = function (id, mv, start, keys) { k.svTurn(id + '-', Object.keys(KT), mv, start, keys); };

  S[4] = function () {
    var s = '', X = 884, Y = 478, f = 1.66, at = function (w) { return k.kitAt(X, Y, f, w); }, lab = function (x, y, s, w, o, c) { return part(k.label(x, y, s, at(w)), KP(o)); }, F = { rh: 84, z: 32, hd: 74 };
    s += part('<rect class="own" x="588" y="104" width="596" height="544" rx="10" fill="#FFFDF8" stroke="#C9B89A" stroke-width="2"/><path class="own" d="M610,158 H1162" stroke="#C9B89A" stroke-width="2.400"/>' + tx(610, 144, 'Catalogue: the standard kitchen', 26, 'start', 700), KP({ on: 1, off: '4@get', now: ['1@catalogue'], wait: '@kitchen' }));
    s += H.say(886, 140, 'Your kitchen', 28, { on: 4, off: 6, wait: '@get' }, C.OK, 'middle', 700) + H.say(886, 140, 'The kitchen of the second order', 28, { on: 6, wait: '@now' }, 0, 'middle', 700);
    s += part(k.under(X, Y, 104, 44, f) + H.kit('k4', X, Y, f), Object.assign({ on: 1, wait: '@kitchen' }, { cls: 'keep' }));
    [['White doors', '@white'], ['One drawer', '@drawer'], ['A small oven', '@oven']].forEach(function (q, i) { s += H.one(96, 150 + i * 116, 440, '', q[0], { on: 2, off: 3, now: ['2' + q[1]], wait: q[1] }, { h: 92, z: 34 }); });
    s += part(H.ask(150, 200, 34, '#2F6FD8') + tx(210, 190, 'Nobody changes a number,', 27, 'start', 700) + tx(210, 226, 'and it changes. How?', 27, 'start', 700), KP({ on: 1, off: 2, wait: '@number' }));
    s += H.form(96, 112, 464, 'Your wishes', [['Doors', ''], ['Drawers', '6', { on: 4, wait: '@six' }], ['Oven', 'large', { on: 4, wait: '@large' }]], { on: 3, off: 5, now: ['3@form', '4@write'], wait: '@form' }, F);
    s += part('<rect class="own" x="282" y="204" width="258" height="50" rx="10" fill="#F6ECD6" stroke="#C9A456" stroke-width="2"/>' + tx(411, 237, 'the standard', 26, 'middle', 700, C.SAND), KP({ on: 3, off: 5, now: [], wait: '@empty' })) + H.say(96, 510, 'An empty line = the standard', 29, { on: 3, wait: '@means' }, C.SAND, 0, 700);
    s += H.form(96, 112, 464, 'Second order', [['Doors', 'blue', { on: 5, wait: '@blue' }], ['Drawers', ''], ['Oven', '']], { on: 5, now: ['5@form'], wait: '@order' }, F);
    [1, 2].forEach(function (i) { s += part('<rect class="own" x="282" y="' + (204 + i * 84) + '" width="258" height="50" rx="10" fill="#F6ECD6" stroke="#C9A456" stroke-width="2"/>' + tx(411, 237 + i * 84, 'the standard', 26, 'middle', 700, C.SAND), KP({ on: 6, now: [], wait: i === 1 ? '@drawer' : '@oven' })); });
    s += H.say(96, 560, 'Some years later', 27, { on: 5, wait: '@years' }, 0, 0, 650);
    s += lab(680, 616, '6 drawers', 'drawer', { on: 4, off: 6, now: [], wait: '@exactly' }) + lab(1110, 628, 'Large oven', 'oven', { on: 4, off: 6, now: [], wait: '@exactly' }) + lab(680, 616, '1 drawer', 'drawer', { on: 6, now: [], wait: '@drawer' }) + lab(1110, 628, 'Small oven', 'oven', { on: 6, now: [], wait: '@oven' }) + lab(1080, 180, 'Blue doors', 'door', { on: 6, now: [], wait: '@blue' });
    return { s: s, dy: 0, go: H.each(6, function (n, mv) { H.kitTo('k4', mv && (n === 4 || n === 6), n < 4 ? 'std' : n === 4 ? (mv ? 'std' : 'six') : n === 5 ? 'six' : (mv ? 'six' : 'blue'), !mv ? [] : n === 4 ? [[L(4, '@get', 0), 'six']] : n === 6 ? [[L(6, '@now', 0) + 100, 'blue']] : []); }) };
  };

  S[5] = function () {
    var s = '', X = 270, Y = 300, f = 1.08, AX = 520, BX = 800, BW = 384, F = { rh: 32, z: 21, hd: 38, at: .5 };
    s += part(k.under(X, Y, 104, 44, f) + H.kit('k5', X, Y, f), { on: 0, cls: 'keep' });
    [['The standard kitchen', 1, 2, '@standard'], ['Kitchen of your form', 2, 3, '@form'], ['Kitchen of the second form', 3, 0, '@second']].forEach(function (q) { var o = { on: q[1], now: [q[1] + q[3]], wait: q[1] === 1 ? 0 : q[3] }; if (q[2]) o.off = q[2]; s += part(tx(X, 440, q[0], 25, 'middle', 700), KP(o)); });
    var ar = function (y, n, w) { return t.ar('M' + (AX + 236) + ',' + y + ' H' + (BX - 20), [BX - 8, y], { on: n, now: [], wait: w }, k.NAVY, { w: 4 }); };
    // 1 the standard, 2 the form and the list, 3 the second form and the command
    s += H.one(AX, 128, 226, '', 'One drawer', { on: 1, now: ['1@standard#2'], wait: '@standard#2' }, { h: 62, z: 25 }) + ar(159, 1, '@files') + part(H.hl(BX, 112, BW, 94, 13) + '<rect class="sheet" x="' + BX + '" y="112" width="' + BW + '" height="94" rx="13"/>' + k.known('source', BX + 44, 159, 56) + tx(BX + 86, 150, 'The app with its files', 24, 'start', 700), KP({ on: 1, now: ['1@files'], wait: '@files' })) + part(mo(BX + 86, 188, 'copies:', 22) + H.val(BX + 192, 180, '1', 's', 22), KP({ on: 1, now: ['1@setting'], wait: '@setting' }));
    s += H.form(AX, 220, 226, 'Your form', [['Doors', ''], ['Drawers', '6', { on: 2 }], ['Oven', 'large', { on: 2 }]], { on: 2, now: ['2@form'], wait: 0 }, F) + ar(294, 2, '@list') + H.list('l5', BX, 220, BW, 'Your settings', [['copies', '6', { now: ['2@copies'] }], ['memory', '256Mi'], ['text', 'Free delivery ...'], ['version', '"2.0"']], { on: 2, now: ['2@list'], wait: '@list' }, { mono: 0, rh: 31, hd: 40, z: 20 });
    s += H.form(AX, 386, 226, 'Second form', [['Doors', 'blue', { on: 3 }], ['Drawers', ''], ['Oven', '']], { on: 3, now: ['3@second'], wait: '@second' }, F) + ar(460, 3, '@command') + part(H.hl(BX, 414, BW, 92, 14) + '<rect class="own" x="' + BX + '" y="414" width="' + BW + '" height="92" rx="14" fill="#15171A"/><text class="mono" x="' + (BX + 22) + '" y="452" style="font-size:22px;font-weight:600;fill:#9BA6B8">One short command</text><text class="mono" x="' + (BX + 22) + '" y="486" style="font-size:22px;font-weight:600;fill:#E9EBEE">--set version=2.1</text>', KP({ on: 3, now: ['3@command'], wait: '@command' }));
    s += H.field(96, 560, 650, 80, { on: 4, now: ['4@calls'], wait: '@shop' }) + part(H.call(162, 600, 46, '#3F8F5F') + tx(240, 590, 'The kitchen shop calls:', 23, 'start', 600) + tx(240, 622, '“Only one drawer?”', 26, 'start', 700, C.OK), KP({ on: 4, wait: '@calls' }));
    s += part(H.hl(BX, 556, BW, 84, 14) + '<rect class="own" x="' + BX + '" y="556" width="' + BW + '" height="84" rx="14" fill="#15171A"/>' + k.known('helm', BX + 44, 598, 50), KP({ on: 5, now: ['5@helm'], wait: '@helm' })) + part('<text class="mono" x="' + (BX + 84) + '" y="587" style="font-size:22px;font-weight:600;fill:#E9EBEE">No call</text>', KP({ on: 5, wait: '@not' })) + part('<text class="mono" x="' + (BX + 84) + '" y="627" style="font-size:22px;font-weight:600;fill:#E9EBEE">STATUS: deployed</text>', KP({ on: 5, wait: '@deployed' }));
    return { s: s, dy: 0, go: H.each(5, function (n, mv) { H.kitTo('k5', mv && (n === 2 || n === 3), n < 2 ? 'std' : n === 2 ? (mv ? 'std' : 'six') : n === 3 ? (mv ? 'six' : 'blue') : 'blue', !mv ? [] : n === 2 ? [[L(2, '@form', 0), 'six']] : n === 3 ? [[L(3, '@second', 0), 'blue']] : []); }) };
  };
})();
