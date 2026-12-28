/* Steps 2 to 5: the old test, the grandstand, the pairs, and how many guests come in one second */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, L = k.when, tx = k.tx, T = k.t7, C = T.C, O = T.O, BIG = 'font-size:30px;font-weight:700';

  S[2] = function () {
    var s = '', X = 452, W = 732;
    s += t.who('cu11', 250, 540, 3.6, { on: 0, now: ['1@ingrid', '6@she'] }, { pose: 'hold' }, 0) + T.tx(250, 602, 'Ingrid', 30, { on: 1, wait: '@ingrid' }, 'middle', INK, 700) + T.tx(250, 634, 'She leads the team of Ticketline', 23, { on: 1, wait: '@leads' }, 'middle');
    s += t.win(X, 112, W, 226, 'The old test', 'test', { on: 1, now: ['1@test'], wait: '@old' });
    [['1', 'guest', '@guest'], ['1', 'ticket', '@ticket'], ['0.2 s', 'for the answer', '@tenths']].forEach(function (q, i) { var x = X + 116 + i * 196; s += T.tx(x, 236, q[0], 54, { on: 2, wait: q[2] }, 'middle', INK, 750) + T.tx(x, 278, q[1], 24, { on: 2, wait: q[2] }, 'middle'); });
    s += part('<g class="own" transform="translate(' + (X + 664) + ' 232) scale(2.300)"><circle r="14" fill="' + C.OK + '"/><path d="M-6.500,.5 l4.500,4.700 l8,-9.600" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></g>', O({ on: 2, wait: '@correct' })) + T.tx(X + 664, 300, 'Correct', 23, { on: 2, wait: '@correct' }, 'middle', C.OKT, 700);
    s += T.field(X, 362, W, 118, { on: 4, now: ['4@one'], wait: '@asked' }) + T.tx(X + 30, 430, 'Does it work for one person?', 28, { on: 4, wait: '@asked' }, 'start', INK, 700) + part('<g transform="translate(' + (X + 664) + ' 421) scale(1.500)">' + k.tick(0, 0) + '</g>', O({ on: 4, wait: '@one' }));
    s += T.field(X, 504, W, 130, { on: 5, now: ['5@all', '6@crowd'], wait: '@asked' }) + T.tx(X + 30, 560, 'Does it work for all,', 28, { on: 5, wait: '@asked' }, 'start', INK, 700) + T.tx(X + 30, 598, 'at the same time?', 28, { on: 5, wait: '@same' }, 'start', INK, 700);
    s += part('<rect class="own" x="' + (X + 638) + '" y="543" width="52" height="52" rx="12" fill="#fff" stroke="#8794AE" stroke-width="2.600" stroke-dasharray="7 6"/>', O({ on: 5, off: 6, wait: '@asked' })) + T.many(X + 390, 516, 12, 36, 26, 35, 34, C.G, { on: 6, wait: '@crowd' });
    s += T.one(X, 362, W, 'A different question', { on: 3, off: '4@asked', wait: '@different' }, 'look', { h: 74, z: 28 });
    return { s: s, dy: 0 };
  };

  var WORK = [{ top: '#C08A4E', topD: '#A5733C', hair: '#3A2F2B', pants: '#46536C', pantsD: '#394259' }, { top: '#C08A4E', topD: '#A5733C', hair: '#8A5F3F', skin: '#A97C5F', skinD: '#946A50', pants: '#46536C', pantsD: '#394259' }];
  S[3] = function () {
    var s = '', V = k.stand77(392, 420, 1.84), X = 800, W = 384, pl = {}, r, sk = L(1, '@workers', 0);
    s += V.stand({ on: 0, now: ['1@grandstand'] }); for (r = 4; r >= 0; r--) s += V.sacks(r, { on: 1, off: '5@visitors', wait: sk + 200 + (4 - r) * 360 }) + V.guests(r, { on: 5, wait: L(5, '@visitors', 0) + 200 + (4 - r) * 180 });
    s += T.tx(392, 636, 'A new grandstand', 27, { on: 1, wait: '@grandstand' }, 'middle', INK, 700);
    var a = V.at(-60, -88), b = V.at(56, -92), a1 = V.at(-104, -84), b1 = V.at(118, -88);
    s += V.man('w31', WORK[0], { on: 1, off: 5, wait: '@workers' }, 1.15) + V.man('w32', WORK[1], { on: 1, off: 5, wait: '@workers' }, 1.15); pl.w31 = { start: a1, 1: [['@workers', a, 900]] }; pl.w32 = { start: b1, 1: [['@workers+200', b, 900]] };
    s += T.field(X, 104, W, 536, { on: 2, now: ['2@below'], wait: '@look' }) + T.tx(X + W / 2, 146, 'Below the stand', 27, { on: 2, wait: '@look' }, 'middle', INK, 700) + T.beams('b3', X + 16, 190, W - 32, { on: 2, wait: '@look' }, { on: 2, wait: '@mark' }, 136);
    s += T.one(X + 20, 576, W - 40, 'One beam bends too far', { on: 3, off: '4@stronger', wait: '@far' }, 'bad', { h: 50 }) + T.one(X + 20, 576, W - 40, 'A second beam below it', { on: 4, off: '5@stays', wait: '@stronger' }, 'ok', { h: 50 }) + T.one(X + 20, 576, W - 40, 'No beam passes the mark', { on: 5, wait: '@stays' }, 'ok', { h: 50 });
    pl.b30 = pl.b32 = { pick: ['g', 'l'], start: 'g', 2: [['@bend', 'l']] }; pl.b31 = { pick: ['g', 'm', 'b', 'o'], start: 'g', 2: [['@bend', 'm']], 3: [['@far', 'b']], 4: [['@stronger', 'o']] };
    return { s: s, dy: 0, go: T.play(5, pl) };
  };

  S[4] = function () {
    var s = '', V = k.stand77(340, 372, 1.68), X = 650, W = 534, r, P = [['The sacks', 'Invented guests', 1, '@sacks', '@invented'], ['The stand', 'The shop', 1, '@stand', '@shop'], ['How far it bends', 'How long a guest waits', 2, '@far', '@long'], ['The mark', 'The longest wait you accept', 2, '@mark', '@longest'], ['The one beam', 'The part that is full first', 3, '@beam', '@full']];
    s += V.stand({ on: 0, now: ['1@stand'] }); for (r = 4; r >= 0; r--) s += V.sacks(r, { on: 0, now: ['1@sacks'] });
    P.forEach(function (q, i) { var y = 104 + i * 108; s += T.field(X, y, W, 92, { on: q[2], off: 4, now: [q[2] + q[4]], wait: q[3] }) + T.tx(X + 24, y + 38, q[0], 24, { on: q[2], off: 4, wait: q[3] }, 'start', C.MUT) + T.tx(X + 24, y + 73, '= ' + q[1], 27, { on: q[2], off: 4, wait: q[4] }, 'start', INK, 700); });
    // guests come and go
    s += T.field(X, 104, W, 250, { on: 4, now: ['4@come'], wait: '@sits' }) + T.tx(X + 24, 146, 'Sacks sit still', 25, { on: 4, wait: '@still' }, 'start', C.MUT) + T.tx(X + 24, 182, 'Guests come and go', 27, { on: 4, wait: '@guests' }, 'start', INK, 700) + T.crate(X + 178, 222, 178, 100, 'Shop', 'tl-ticket', C.SHOP, { on: 4, wait: '@guests' });
    var ids = [], pl = {}, i; for (i = 0; i < 8; i++) { ids.push('g4' + i); var y0 = 246 + (i % 2) * 50, lo = [X + 40, y0], mi = [X + 150, y0], ou = [X + 384, y0], en = [X + 494, y0], p = pl['g4' + i] = { start: null }; p[4] = [['@come+' + i * 260, lo], ['@come+' + (i * 260 + 200), mi, 420], ['@come+' + (i * 260 + 660), null], ['@come+' + (i * 260 + 900), ou], ['@come+' + (i * 260 + 1100), en, 420]]; if (i < 6) p[4].push(['@come+' + (i * 260 + 1560), null]); }
    ['g48', 'g49'].forEach(function (q, i) { ids.push(q); pl[q] = { start: null, 4: [['@each+' + i * 200, [X + 50, 246 + i * 50]], ['@each+' + (i * 200 + 300), [X + 130, 246 + i * 50], 500]] }; });
    s += T.men(ids, 46, C.G, { on: 4, wait: '@guests' });
    s += T.one(X, 374, W, 'So count: how many come in one second?', { on: 5, now: ['5@one'], wait: '@count#2' }, 'look', { h: 72, z: 25 });
    s += part('<g class="own"><rect x="' + X + '" y="466" width="256" height="168" rx="16" fill="#E1F0E6" stroke="' + C.OK + '" stroke-width="2.200"/><rect x="' + (X + 278) + '" y="466" width="256" height="168" rx="16" fill="#F1F4F9" stroke="#A9B6CB" stroke-width="2.200"/></g>', O({ on: 6, wait: '@copy' }));
    s += T.crate(X + 28, 486, 200, 80, 'A copy', 0, C.SHOP, { on: 6, wait: '@copy' }) + T.tx(X + 128, 608, 'Test this one', 25, { on: 6, wait: '@copy' }, 'middle', C.OKT, 700) + T.crate(X + 306, 486, 200, 80, 'Live shop', 0, '#8A93A5', { on: 6, wait: '@live' }) + T.tx(X + 406, 608, 'Not this one', 25, { on: 6, wait: '@live' }, 'middle', C.BADT, 700);
    s += T.one(130, 566, 400, 'In the test, the stand is empty', { on: 6, wait: '@empty' }, 'look', { h: 62 });
    return { s: s, dy: 0, go: T.play(6, pl) };
  };

  S[5] = function () {
    var s = '', i, p = [], ph = function (x, y) { return '<rect x="' + x + '" y="' + y + '" width="26" height="44" rx="6" fill="#fff" stroke="#46536E" stroke-width="2.600"/><path d="M' + (x + 9) + ',' + (y + 38) + ' h8" stroke="#46536E" stroke-width="2.200" stroke-linecap="round"/>'; }, dot = '', all = ''; for (i = 0; i < 48; i++) { var x = 116 + (i % 12) * 42, y = 178 + Math.floor(i / 12) * 53; all += ph(x, y); dot += '<rect x="' + (x + 5) + '" y="' + (y + 9) + '" width="16" height="12" rx="3" fill="' + C.BLUE + '"/>'; }
    s += t.who('cu11', 370, 470, 3, { on: 0, off: 2 }, {}, 0) + T.tx(610, 340, 'How large must', 44, { on: 1, off: 2, wait: '@how' }, 'start', INK, 700) + T.tx(610, 396, 'the crowd be?', 44, { on: 1, off: 2, wait: '@crowd' }, 'start', INK, 700);
    s += T.field(96, 104, 532, 292, { on: 2, now: ['2@message'], wait: 0 }) + T.tx(362, 146, 'The message: the hall, not the park', 25, { on: 2, wait: '@message' }, 'middle', INK, 700) + part('<g class="own">' + all + '</g>', O({ on: 2, wait: 0 })) + part('<g class="own">' + dot + '</g>', O({ on: 2, wait: '@same' }));
    s += T.field(652, 104, 532, 292, { on: 2, now: ['2@twenty', '3@minute'], wait: '@twenty' }) + T.tx(918, 176, '20,000 phones', 44, { on: 2, wait: '@twenty' }, 'middle', INK, 750) + T.clock('c5', 760, 290, 74, { on: 3, wait: '@one' }) + T.tx(866, 282, '1 minute', 34, { on: 3, wait: '@one' }, 'start', INK, 700) + T.tx(866, 324, '= 60 seconds', 30, { on: 3, wait: '@sixty' }, 'start');
    s += T.field(96, 420, 1088, 104, { on: 4, now: ['4@guests', '5@rate'], wait: '@twenty' }) + T.sum(480, 490, [['20,000', { on: 4, wait: '@twenty' }], [':', { on: 4, wait: '@divided' }], ['60', { on: 4, wait: '@sixty' }], ['=', { on: 4, wait: '@about' }], ['333', { on: 4, wait: '@three' }, C.BLUE]], 54) + T.tx(1000, 466, 'guests in each', 27, { on: 4, off: 5, wait: '@guests' }, 'middle') + T.tx(1000, 498, 'second', 27, { on: 4, off: 5, wait: '@each' }, 'middle');
    s += T.tx(1000, 466, 'in each second:', 25, { on: 5, wait: 0 }, 'middle') + T.tx(1000, 502, 'this is a rate', 30, { on: 5, wait: '@rate' }, 'middle', C.BLUE, 750);
    s += k.duo(96, 546, 532, 'Over the full hour', '6 guests in each second', { on: 6, now: [], wait: '@hour' }, '#A9B6CB') + k.duo(652, 546, 532, 'All in the worst minute', '333 guests in each second', { on: 6, now: ['6@worst'], wait: '@worst' }, C.BLUE);
    return { s: s, dy: 0, go: T.play(6, { c5: { spin: 1, start: 0, 3: [['@minute', 1, 1500]] } }) };
  };
  var INK = '#1F2A44';
})();
