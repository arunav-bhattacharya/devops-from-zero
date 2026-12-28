/* Steps 6 and 7: the museum with one entrance, in soft 3D; then each of its things beside the thing of the shop. */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, L = k.when, KP = t.KP, D = k.d44, tx = k.tx, mo = k.mo, E = 'cubic-bezier(.45,0,.2,1)';
  // a visitor walks from point to point. ms for each part
  var walk = function (M, id, mv, keys, show) { var K = [], p; keys.forEach(function (q, i) { p = M.at(q[1], q[2]); if (!i) K.push([0, p, 0], [q[0], p, 0], [q[0] + 160, p, 1, E]); else K.push([q[0], p, 1, E]); }); if (!mv) K = [[0, p, show === 0 ? 0 : 1]]; k.fly(id, mv, K); };

  S[6] = function () {
    var M = D.museum(424, 352, 1.36), s = '', e = M.at(0, -92), BX = 868, BW = 316;
    s += M.room({ on: 0, now: ['1@museum'] }) + M.things({ on: 0, now: [] }) + M.front({ on: 0, off: '6@builds', now: [] }) + M.maps({ on: 6, now: [], wait: '@builds' });
    s += M.stand(D.GUARD, -54, -42, { on: 2, now: ['2@guard', '4@guard'], wait: '@guard' }, .82);
    s += M.man('m6a', D.V1W, { on: 0 }, .8) + M.man('m6b', D.V2W, { on: 0 }, .8) + M.street({ on: 0, now: [] });
    s += part(k.arrow('M' + (e[0] - 118) + ',' + (e[1] + 68) + ' L' + (e[0] - 46) + ',' + (e[1] + 32), [e[0] - 36, e[1] + 27], '#2F6F9E', { a: -27, w: 6 }), KP({ on: 2, now: [], wait: '@entrance' }));
    s += part(k.label(204, 552, 'The one entrance'), KP({ on: 2, now: ['2@entrance'], wait: '@entrance' })) + D.t(640, 612, 'No other door to the street', 25, { on: 1, wait: '@not' }, 'middle', D.MUT, 650);
    // his identity card, and what the visitors say
    s += D.mini(BX, 112, BW, '', 'Museum guard', 'old', { on: 2, now: ['2@identity'], wait: '@identity' }, { l1: 'Identity card' });
    s += part(k.bubble(372, 194, 'The paintings, please', 362), KP({ on: 3, off: '4@goes', now: ['3@paintings'], wait: '@says' })) + part(k.bubble(372, 194, 'The old coins, please', 362), KP({ on: 5, off: '5@different', now: ['5@coins'], wait: '@wants' }));
    // the board with the signs
    s += D.box(BX, 236, BW, 300, { on: 4, now: ['4@signs', '5@sign', '6@sign'], wait: '@signs' }, { c: '#FBF7F0', s: '#CDB899' }) + D.t(BX + BW / 2, 280, 'The signs on the wall', 25, { on: 4, wait: '@signs' }, 'middle', 0, 700);
    [['Paintings', 'left', 'M34,0 H0 m14,-13 l-14,13 l14,13', 4, '@signs+200', 4], ['Coins', 'right', 'M0,0 H34 m-14,-13 l14,13 l-14,13', 4, '@signs+400', 5], ['Maps', 'straight on', 'M17,17 V-17 m-13,14 l13,-14 l13,14', 6, '@sign', 6]].forEach(function (q, i) { var y = 304 + i * 76; s += part(D.hl(BX + 18, y, BW - 36, 64, 9) + '<rect class="own" x="' + (BX + 18) + '" y="' + y + '" width="' + (BW - 36) + '" height="64" rx="9" fill="#fff" stroke="#CDB899" stroke-width="2"/><path class="own" transform="translate(' + (BX + 34) + ' ' + (y + 32) + ')" d="' + q[2] + '" fill="none" stroke="#2F6F9E" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>' + tx(BX + 84, y + 41, q[0], 26, 'start', 700) + tx(BX + BW - 30, y + 41, q[1], 23, 'end', 600, D.MUT), KP({ on: q[3], now: i === 1 ? ['5@different'] : i ? ['6@sign'] : ['4@paintings'], wait: q[4] })); });
    s += D.t(BX + BW / 2, 586, 'New room, new sign,', 25, { on: 6, wait: '@needs' }, 'middle', D.OK, 700) + D.t(BX + BW / 2, 632, 'the same entrance', 25, { on: 6, wait: '@entrance' }, 'middle', D.OK, 700);
    return { s: s, dy: 0, go: D.each(6, function (n, mv) { var a;
      if (n < 3) k.see('m6a', 0); else if (n === 3) { a = L(3, '@visitor', 0); walk(M, 'm6a', mv, [[a, -10, -150], [a + 1100, -8, -40]]); } else if (n === 4) { a = L(4, '@goes', 0) - 300; if (mv) k.fly('m6a', mv, [[0, M.at(-8, -40), 1], [a, M.at(-8, -40), 1, E], [a + 900, M.at(-101, -40), 1, E], [a + 1700, M.at(-101, 46), 1]]); else k.fly('m6a', false, [[0, M.at(-101, 46), 1]]); } else k.fly('m6a', false, [[0, M.at(-101, 46), 1]]);
      if (n < 5) k.see('m6b', 0); else if (n === 5) { a = L(5, '@visitor', 0) - 200; walk(M, 'm6b', mv, [[a, -10, -150], [a + 900, -8, -40], [Math.max(a + 1300, L(5, '@different', 0)), -8, -40], [Math.max(a + 1300, L(5, '@different', 0)) + 800, 99, -46], [Math.max(a + 1300, L(5, '@different', 0)) + 1300, 99, 6]]); } else k.fly('m6b', false, [[0, M.at(99, 6), 1]]); }) };
  };

  S[7] = function () {
    var M = D.museum(344, 292, 1), s = '', e = M.at(0, -92), X = 660, W = 524, AX = 1016, ap = ['bookshop', 'invoices', 'help'], nm = ['shop', 'invoices', 'help'];
    s += part(tx(96, 122, 'The museum', 22, 'start', 700, D.MUT), KP({ on: 0 })) + D.t(X + W / 2, 128, 'The shop', 25, { on: 1, wait: '@door' }, 'middle', D.MUT, 700);
    s += M.room({ on: 0, now: ['1@rooms'] }) + M.things({ on: 0, now: [] }) + M.maps({ on: 0, now: [] }) + M.stand(D.GUARD, -54, -42, { on: 0, now: ['2@guard'] }, .82) + M.stand(D.GUARD2, 40, -40, { on: 6, now: ['6@second'], wait: '@second' }, .82) + M.street({ on: 0, now: ['1@entrance'] });
    s += M.dark({ on: 5, off: 6, now: [], wait: '@rooms' }) + part(k.arrow('M' + (e[0] - 100) + ',' + (e[1] + 58) + ' L' + (e[0] - 40) + ',' + (e[1] + 28), [e[0] - 30, e[1] + 23], '#2F6F9E', { a: -27, w: 5 }), KP({ on: 0, off: '5@closed', now: ['1@entrance'] })) + part('<path class="own" d="M' + M.at(-24, -92, 20).join(',') + ' L' + M.at(24, -92, 20).join(',') + '" stroke="#B4553F" stroke-width="12" stroke-linecap="round"/>' + k.xmark(e[0], e[1] - 16), KP({ on: 5, off: 6, now: [], wait: '@closed' }));
    // the store in the cellar
    s += D.box(150, 498, 388, 142, { on: 4, now: ['4@cellar'], wait: '@cellar' }, { c: '#FBF7F0', s: '#CDB899' }) + part(tx(174, 532, 'The store in the cellar', 23, 'start', 700) + [0, 1, 2, 3].map(function (i) { var x = 178 + i * 86; return '<g class="own"><rect x="' + x + '" y="552" width="70" height="70" rx="4" fill="#D8C6A4" stroke="#8C7449" stroke-width="1.600"/><rect x="' + (x + 7) + '" y="559" width="56" height="56" rx="2" fill="' + ['#DCE6F0', '#EFE0DA', '#E6E0EE', '#E3ECEA'][i] + '"/><path d="M' + (x + 7) + ',615 v-16 q14,-18 28,-2 q12,-12 28,2 v16 z" fill="' + ['#8FAE94', '#B98F8C', '#84749B', '#5E9698'][i] + '"/></g>'; }).join(''), KP({ on: 4, now: [], wait: '@pictures' }));
    // the shop, flat
    s += D.wall(X + 166, 150, 330, 250, 100, { on: 1, now: ['1@door', '2@door'], wait: '@door' });
    ap.forEach(function (q, i) { s += D.app('p7' + i, AX, 150 + i * 114, 168, q, nm[i], { on: 1, now: i ? [] : ['1@apps'], wait: L(1, '@apps', 0) + i * 160 }); });
    s += D.mini(X - 32, 150, 180, '', 'Certificate', 'old', { on: 2, now: ['2@certificate'], wait: '@door' }, { l1: 'One card', z: 21 });
    s += part(D.hl(X + 206, 262, 134, 76, 10) + '<rect class="own" x="' + (X + 206) + '" y="262" width="134" height="76" rx="10" fill="#fff" stroke="#5F7FB4" stroke-width="2.200"/>' + tx(X + 273, 292, 'invoices:', 21, 'middle', 700) + tx(X + 273, 322, 'to its app', 21, 'middle', 600), KP({ on: 3, now: ['3@rule'], wait: '@rule' })) + part('<path class="own" d="M' + (X + 344) + ',300 h6 m-7,-8 l8,8 l-8,8" fill="none" stroke="#5F7FB4" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>', KP({ on: 3, now: [], wait: '@goes' }));
    s += D.disk(X + 134, 516, 390, 116, 'A store under the apps', { on: 4, now: ['4@app'], wait: '@app' }, { z: 23 });
    s += part('<rect class="own" x="' + (X + 172) + '" y="250" width="16" height="100" fill="#B4553F"/>' + k.xmark(X + 180, 300), KP({ on: 5, off: 6, now: [], wait: '@closed' })) + part('<rect class="own" x="' + (AX - 6) + '" y="144" width="180" height="344" rx="16" fill="#2B3550" fill-opacity=".45"/>', KP({ on: 5, off: 6, now: [], wait: '@rooms' })) + D.t(X - 32, 420, 'All closed', 25, { on: 5, off: 6, wait: '@rooms' }, 'start', D.BAD, 700);
    [0, 1].forEach(function (i) { s += D.one(X - 32, 366 + i * 66, 138, 'proxy', i ? 'Two' : 'One', { on: 6, now: [], wait: i ? '@program+300' : '@program' }, { h: 54, bg: i ? '#E3F1EA' : '#fff', s: i ? '#3F8F5F' : '#8DA3C4' }); });
    s += D.t(X - 32, 512, 'Programs', 21, { on: 6, wait: '@program' }, 'start', D.MUT, 650);
    return { s: s, dy: 0 };
  };
})();
