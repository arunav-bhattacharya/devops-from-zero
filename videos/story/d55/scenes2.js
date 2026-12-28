/* Steps 5 and 6, the comparison: a ship writes a log book and sends each line to the archive in the harbour; the ship goes down, and the lines in the harbour stay. */
(function () {
  var k = KIT, S = k.S, M = k.sea, LG = k.logs, t = k.work, part = k.part, text = k.text, L = k.when, KP = t.KP, B = t.B, C = k.COL, each = k.each, E = 'cubic-bezier(.45,0,.2,1)';
  var R = ['Wind is strong', 'Waves are high', 'Water comes in'], BX = 96, BY = 104, AX = 884, W = 300, CAP = { who: 'site', nr: 2 }, LADY = { who: 'bank', nr: 1 };
  var sub = M.at(-22, -30, 74), lead = function (d, o) { return part('<path class="lead" d="' + d + '"/>', KP(Object.assign({ now: [] }, o))); };
  var chip = function (id, s) { return LG.line(id, s, '#2F74DA'); };
  S[5] = function () {
    var s = M.water({ on: 0 }) + M.house({ on: 3, now: ['3@harbour', '4@archive'], wait: '@operator' }) + M.ship('ship5', { on: 0 }, CAP);
    s += lead('M' + (BX + 180) + ',270 L' + (sub[0] - 8) + ',' + (sub[1] + 6), { on: 1, wait: '@book' }) + LG.log(BX, BY, W, 3, R.map(function (q, i) { return [q, { on: 1, now: ['3@line'], wait: L(1, i ? '@event' : '@writes', 0) + (i > 1 ? 420 : 0) }]; }), { on: 1, now: ['2@book'], wait: L(1, '@writes', 0) - 260 }, { head: 'Log book of the ship' });
    s += part(k.label(650, 190, 'Captain', [M.at(-22, -30, 72)[0] + 6, M.at(-22, -30, 72)[1] - 2]), KP({ on: 1, off: 3, now: ['1@captain'], wait: '@captain' }));
    s += lead('M' + (AX + 130) + ',270 L' + M.at(80, 40, 62).join(','), { on: 3, wait: '@harbour' }) + LG.log(AX, BY, W, 3, R.map(function (q, i) { return [q, { on: 3, now: ['4@lines'], wait: L(3, '@sends', 0) + 1250 + i * 620 }]; }), { on: 3, now: ['4@archive'], wait: L(3, '@operator', 0) }, { head: 'Archive in the harbour' });
    s += k.pill(290, 560, 'The book sinks too', 'bad', { on: 2, off: 3, now: ['2@sinks'], wait: '@too' }) + part(k.label(250, 480, 'Radio operator', M.at(-98, -46, 36)), KP({ on: 3, now: ['3@radio'], wait: '@radio' }));
    // the index: a word and the pages that have it
    s += part(LG.hl(884, 540, 300, 96, 14) + '<rect class="sheet" x="884" y="540" width="300" height="96" rx="11"/>' + text(906, 576, 'Index of all words', B) + LG.tx(906, 614, 'water', 24, '#35609F', 650) + LG.tx(1164, 614, 'line 3', 22, 0, 600, 'end'), KP({ on: 4, now: ['4@index'], wait: '@index' }));
    return { s: s + R.map(function (q, i) { return chip('r5' + i, q); }).join(''), dy: 0, go: each(4, function (n, mv) { LG.here('ship5'); R.forEach(function (q, i) { if (n === 3 && mv) { var a = M.MAST, z = M.ANT; k.along('r5' + i, 'M' + a[0] + ',' + (a[1] + 4) + ' Q' + (a[0] + z[0]) / 2 + ',' + (Math.min(a[1], z[1]) - 70) + ' ' + (z[0] - 70) + ',' + (z[1] + 10), mv, L(3, '@sends', 0) + i * 620, 1000); } else k.see('r5' + i, 0); }); }) };
  };
  S[6] = function () {
    var s = M.water({ on: 0 }) + M.house({ on: 0, now: ['1@harbour'] }), DOWN = [0, 190], u0 = L(1, '@sinks', 0) - 200;
    s += M.person(4, 70, LADY, { on: 2, wait: 0 }) + M.desk(4, 50, { on: 2, wait: 0 }) + part(k.label(652, 318, 'Desk'), KP({ on: 2, off: 3, now: ['2@desk'], wait: '@desk' })) + M.person(-84, 62, CAP, { on: 0, now: [] }) + M.ship('ship6', { on: 0 });
    s += part('<g class="own">' + [34, 62, 92].map(function (r) { return '<ellipse cx="' + (M.SHIP[0] + 4) + '" cy="' + (M.SHIP[1] + 6) + '" rx="' + r + '" ry="' + r * .48 + '" fill="none" stroke="#fff" stroke-width="3.400"/>'; }).join('') + '</g>', KP({ on: 1, now: [], wait: u0 + 1300 }));
    s += '<g id="b6">' + LG.log(BX, BY, W, 3, R.map(function (q) { return [q, {}]; }), { on: 0, now: [] }, { head: 'Log book of the ship' }) + '</g>' + LG.hole(BX, BY, W, 164, ['The log book', 'is lost'], { on: 1, now: [], wait: u0 + 1300 });
    s += LG.log(AX, BY, W, 3, R.map(function (q, i) { return [q, { now: i > 1 ? ['1@last', '2@word'] : ['1@each'] }]; }), { on: 0, now: ['1@harbour'] }, { head: 'Archive in the harbour' }) + part(k.tick(AX + W - 24, BY + 126), KP({ on: 1, now: [], wait: '@last' }));
    // the question at the desk
    s += part(k.bubble(764, 192, 'Water?', 764), KP({ on: 2, off: 3, wait: '@ask' })) + part(LG.hl(908, 552, 276, 76, 14) + '<rect class="sheet" x="908" y="552" width="276" height="76" rx="11"/>' + text(930, 582, 'Water comes in', B) + LG.tx(930, 612, '1 line with this word', 21, '#52627F'), KP({ on: 2, off: 3, now: ['2@lines'], wait: '@get' }));
    // what the parts are
    s += part(k.label(M.SHIP[0], M.SHIP[1] + 8, 'Ship: the container'), KP({ on: 3, now: ['3@ship'], wait: '@ship' })) + part(k.label(1006, 306, 'Harbour: one store for all logs'), KP({ on: 3, now: ['3@leave'], wait: '@leave' }));
    s += k.duo(96, 540, 300, 'A ship', 'Sinks by accident', { on: 4, now: ['4@ship'], wait: '@picture' }, C.BLUE[1], {}, { on: 4, wait: '@accident' }) + k.duo(884, 540, 300, 'A container', 'Deleted on purpose', { on: 5, now: ['5@container'], wait: '@delete' }, '#C07F6E', {}, { on: 5, wait: '@purpose' });
    return { s: s, dy: 0, go: each(5, function (n, mv) { if (n < 1) { LG.here('ship6'); LG.here('b6'); } else if (n === 1 && mv) { k.fly('ship6', mv, [[0, [0, 0], 1], [u0, [0, 0], 1, 'cubic-bezier(.5,0,.7,.6)'], [u0 + 1900, DOWN, 1], [u0 + 1950, DOWN, 0]]); LG.gone('b6', mv, u0 + 700, [0, 60]); } else { k.fly('ship6', false, [[0, DOWN, 0]]); LG.gone('b6'); } }) };
  };
})();
