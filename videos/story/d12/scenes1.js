/* Steps 2 to 4: the old plan of Kate, and the taxi company with its two flats, one time */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, text = k.text, draw = k.draw, L = k.when, KP = t.KP, B = t.B, C = k.COL, OK = '#3F8F5F', BAD = '#B4553F', T20 = 'font-size:20px;font-weight:600', H = k.h12;
  var each = function (n, f) { var go = {}, i; for (i = 0; i <= n; i++) (function (j) { go[j] = function (mv) { f(j, mv); }; })(i); return go; };

  // step 2: the list of the places, the frame of the zone, and all goes dark at once
  S[2] = function () {
    var s = '', RX = 470, RW = 726, Y = [240, 368, 496];
    s += t.who('Kate', 156, 208, 1.15, { on: 0, now: ['1@kate'] }) + k.duo(222, 146, 236, 'Engineer', 'of Practice Desk', { on: 1, now: ['1@engineer'], wait: '@engineer' }, C.BLUE[1]);
    s += part('<rect class="sheet" x="' + RX + '" y="104" width="' + RW + '" height="532" rx="14"/>' + text(RX + 28, 142, 'Part', { c: 'k' }) + text(RX + 430, 142, 'Place', { c: 'k' }) + '<path d="M' + (RX + 24) + ',160 H' + (RX + RW - 24) + '" stroke="#C3D1E8" stroke-width="1.800"/>', KP({ on: 1, now: [], wait: '@plan' }));
    [['practice-desk', 'App, copy 1', 2, '@first', '@private'], ['practice-desk', 'App, copy 2', 3, '@second', '@private'], ['database', 'Database', 4, '@database', '@there']].forEach(function (q, i) { var y = Y[i];
      s += part('<rect class="hl" x="' + (RX + 14) + '" y="' + (y - 46) + '" width="' + (RW - 28) + '" height="92" rx="12"/>' + k.known(q[0], RX + 58, y, 48) + text(RX + 98, y + 9, q[1], { s: 'font-size:26px;font-weight:650' }), KP({ on: q[2], now: [q[2] + q[3]], wait: q[3] }));
      s += part('<text class="mono" x="' + (RX + 430) + '" y="' + (y + 9) + '" style="font-size:28px">private-a</text>', KP({ on: q[2], wait: q[4] })); });
    // the zone is the letter a
    Y.forEach(function (y, i) { s += part('<rect class="own" x="' + (RX + 560) + '" y="' + (y - 23) + '" width="28" height="44" rx="7" fill="none" stroke="#326CE5" stroke-width="3"/>', KP({ on: 4, off: '5@dark', wait: '@letter' })); });
    s += part('<g class="own"><rect x="' + (RX + 412) + '" y="180" width="286" height="424" rx="18" fill="none" stroke="#326CE5" stroke-width="3" stroke-dasharray="9 7"/></g>' + text(RX + 672, 586, 'Zone a', { a: 'end', s: 'font-size:22px;font-weight:650' }), KP({ on: 4, off: '5@dark', wait: '@zone' }));
    s += part('<g class="own"><rect x="' + RX + '" y="164" width="' + RW + '" height="472" rx="14" fill="#232C40" fill-opacity=".82"/></g>' + k.known('power', RX + 60, 590, 32, { state: 'dead' }) + '<text class="onb" x="' + (RX + 88) + '" y="598" style="font-size:24px;font-weight:650;fill:#fff">Zone a: no power, all three are dark</text>', KP({ on: 5, now: [], wait: '@dark' }));
    // one server breaks, or the building has no power
    [[282, 'One server breaks', 'The second copy works', '', '@copies', '6@server'], [462, 'No power in the building', 'No copy works', 'dead', '@not', '6@building']].forEach(function (q, i) { s += part('<rect class="hl" x="89" y="' + (q[0] - 7) + '" width="364" height="180" rx="21"/><rect class="sheet" x="96" y="' + q[0] + '" width="350" height="166" rx="14"/><g transform="translate(116 ' + (q[0] + 18) + ')">' + k.rack(132, 52, 'dead', '') + '</g><g transform="translate(260 ' + (q[0] + 18) + ')">' + k.rack(132, 52, q[3], '') + '</g>' + text(118, q[0] + 108, q[1], B) + text(118, q[0] + 142, q[2], { c: 'k' }) + (i ? k.xmark : k.tick)(418, q[0] + 134), KP({ on: 6, now: [q[5]], wait: q[4] })); });
    return { s: s, dy: 0 };
  };

  // step 3: one house with its own cable; two flats in it; then the second flat in another house
  S[3] = function () {
    var s = '', A = H.A, Z = H.Z;
    s += H.house(A, { on: 2, now: [], wait: '@house' }) + H.house(Z, { on: 5, now: [], wait: '@different' });
    s += H.street({ a: { on: 2, wait: '@house' }, b: { on: 5, wait: '@different' } });
    s += t.pic('PhoneDesk', 640, 420, 2.9, { on: 1, off: 2, wait: '@taxi' }, { who: { top: '#6F8F6B', topD: '#587455', hair: '#4A3325' } }, [62, 28]) + t.pic('Car', 300, 450, 2.2, { on: 1, wait: '@taxi', off: 2 }, {}, [50, 24]) + t.tag('A taxi company', 640, 540, { on: 1, off: 2, now: [], wait: '@taxi' }) + t.tag('Day and night', 640, 598, { on: 1, off: 2, now: ['1@day'], wait: '@day' });
    s += H.lit(A, 0, { on: 2, off: '3@dark', wait: '@flat' }) + H.lit(A, 0, { on: 4, off: '4@dark', wait: 0 }) + H.lit(A, 1, { on: 4, off: '4@dark', wait: '@flat' }) + H.lit(A, 0, { on: 5, off: '6@dark', wait: 0 }) + H.lit(Z, 0, { on: 5, wait: '@power' });
    s += H.night(A, { on: 3, off: 4, wait: '@dark' }) + H.night(A, { on: 4, off: 5, wait: '@dark' }) + H.night(A, { on: 6, wait: '@dark' });
    s += H.tel(A, 0, 'on', 'Flat 1', { on: 2, off: '3@dark', now: ['2@telephone'], wait: '@telephone' }) + H.tel(A, 0, 'dead', 'Flat 1', { on: 3, off: 4, wait: '@dark' }) + H.tel(A, 0, 'on', 'Flat 1', { on: 4, off: '4@dark', wait: 0 }) + H.tel(A, 0, 'dead', 'Flat 1', { on: 4, off: 5, wait: '@dark' });
    s += H.tel(A, 1, 'on', 'Flat 2', { on: 4, off: '4@dark', now: ['4@second'], wait: '@second' }) + H.tel(A, 1, 'dead', 'Flat 2', { on: 4, off: 5, wait: '@dark' });
    s += H.tel(A, 0, 'on', 'Flat 1', { on: 5, off: '6@dark', wait: 0 }) + H.tel(A, 0, 'dead', 'Flat 1', { on: 6, wait: '@dark' }) + H.tel(Z, 0, 'on', 'Flat 2', { on: 5, off: '6@calls', now: ['5@second'], wait: '@power' }) + H.tel(Z, 0, 'ok', 'Rings', { on: 6, wait: '@calls' });
    s += t.pic('PhoneDesk', 930, 440, 2.5, { on: 2, off: 4, wait: '@desk' }, { who: { top: '#6F8F6B', topD: '#587455', hair: '#4A3325' } }, [62, 28]) + t.tag('No taxi comes', 940, 570, { on: 3, off: 4, now: [], wait: '@taxi' }) + t.no(832, 570, { on: 3, off: 4, wait: '@taxi' }) + k.duoI('power', 720, 316, 420, 'One cable', 'Both flats go dark together', { on: 4, off: 5, now: [], wait: '@two' }, { c: 'k' });
    s += t.ar('M610,320 H672', [684, 320], { on: 6, now: [], wait: '@calls' }, OK, { w: 4 });
    return { s: s, dy: 0 };
  };

  // step 4: the owner, the keys, the rent, and the three things for Kate
  S[4] = function () {
    var s = '', A = H.A, Z = H.Z4, X = [96, 468, 840], W = 356;
    s += H.house(A, { on: 0, off: 5, now: [] }) + H.house(Z, { on: 0, off: 5, now: [] }) + H.street({ a: { on: 0, off: 5 }, b: { on: 0, off: 5 } }, Z) + H.lit(A, 0, { on: 0, off: 5 }) + H.lit(Z, 0, { on: 0, off: '4@empty' });
    // the owner
    s += t.pic('Figure', 640, 600, 2.1, { on: 1, off: '2@company', now: [], wait: '@owner' }, { who: 'site', nr: 1 }, [24, 11]) + t.tag('The owner of the houses', 640, 640 - 418, { on: 1, off: '2@company', now: [], wait: '@owner' });
    [['The roof', '@roof'], ['The walls', '@walls'], ['The power', '@power']].forEach(function (q, i) { s += t.tag(q[0], 640, 272 + i * 52, { on: 1, off: '2@company', now: [], wait: q[1] }); });
    // the key of the cleaner
    s += part('<rect class="sheet" x="474" y="110" width="332" height="196" rx="14"/>' + draw('Keys', 540, 176, 2.1, {}) + text(620, 196, 'The company', B) + text(620, 230, 'gives the keys', { c: 'k' }), KP({ on: 2, off: 3, now: [], wait: '@company' }));
    s += t.pic('Figure', 540, 600, 2.1, { on: 3, off: 4, now: [], wait: '@cleaner' }, { who: 'cu9' }, [24, 11]) + t.pic('Bucket', 586, 604, 2.4, { on: 3, off: 4, now: [], wait: '@cleaner' }, {}, [12, 6]) + t.tag('The cleaner', 694, 616, { on: 3, off: 4, now: [], wait: '@cleaner' });
    s += part(k.known('key', 616, 470, 54, { c: '#B0832A' }), KP({ on: 3, off: 4, wait: '@key' }));
    s += H.door(470, 110, 'Office', 1, { on: 3, off: 4, now: [], wait: '@one' }) + H.door(644, 110, 'Money room', 0, { on: 3, off: 4, now: [], wait: '@only' });
    // the rent
    s += t.paper(474, 110, 332, 214, 'Rent, each month', '#B0832A', { on: 4, off: 5, now: [], wait: '@rent' }) + t.row(474, 210, 332, 'Flat 1', '900', { on: 4, off: 5, now: [], wait: '@month' }) + t.row(474, 260, 332, 'Flat 2, empty', '900', { on: 4, off: 5, now: ['4@empty'], wait: '@month+250' }) + t.txt(640, 306, 'Example amounts', { on: 4, off: 5, wait: '@month' }, { a: 'middle', c: 'k', s: 'font-size:20px' });
    s += t.tag('Flat 1', 270, 172, { on: 4, off: 5, now: [], wait: 0 }) + t.tag('Flat 2: empty', 1010, 172, { on: 4, off: 5, now: [], wait: '@empty' });
    // the three things
    s += t.who('Kate', 640, 186, 1.35, { on: 5, now: ['5@kate'], wait: 0 });
    [['@houses', 'Two houses', 'Two zones'], ['@keys', 'Small keys', 'Small rights'], ['@rent', 'The rent', 'The bill']].forEach(function (q, i) { var x = X[i]; s += part('<rect class="hl" x="' + (x - 7) + '" y="293" width="' + (W + 14) + '" height="334" rx="21"/><rect class="sheet" x="' + x + '" y="300" width="' + W + '" height="320" rx="16"/>' + (i === 1 ? k.known('key', x + W / 2, 420, 118, { c: '#B0832A' }) : i === 2 ? k.known('cost', x + W / 2, 420, 118) : draw('HomeHouse', x + 112, 478, 1.25, { flats: 1, tone: 'brick' }) + draw('HomeHouse', x + 246, 478, 1.25, { flats: 1, tone: 'blue' })) + text(x + W / 2, 548, q[1], { a: 'middle', s: 'font-size:28px;font-weight:650' }), KP({ on: 5, now: ['5' + q[0]], wait: q[0] })) + t.txt(x + W / 2, 588, q[2], { on: 5, wait: '@same' }, { a: 'middle', c: 'k' }); });
    return { s: s, dy: 0 };
  };
})();
