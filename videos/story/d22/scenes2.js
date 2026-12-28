/* Steps 7 and 8: the kitchen of a restaurant. Only the plate goes through the small window to the guest. Then the names: build stage, final stage, scan. */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, text = k.text, L = k.when, KP = t.KP, B = t.B, NAVY = k.NAVY, each = k.each, F = 1.5, X = 398, Y = 392, draw = k.draw;
  var at = function (u, v, z) { return k.R22.at(X, Y, F, u, v, z); }, d = function (name, u, v, z, f, s) { var p = at(u, v, z); return draw(name, p[0], p[1], F * (s || 1), f || {}); };
  var COOK = { who: 'work', nr: 1, pose: 'type', flip: 1, hair: '#5A3A28', skin: '#C79A78', skinD: '#AF8262', top: '#F1EEE8', topD: '#C9CEDA', pants: '#36425C', pantsD: '#2B3650' }, GUEST = { top: '#5E9698', topD: '#47787B', hair: '#6B4A35', pants: '#3F4B66', pantsD: '#323D56', cut: 'short' };
  // the things and their places
  var TA = [-34, -26], TB = [192, -30], PL = { cook: at(-14, -32, 30.5), hatch: at(120, 2, 42), guest: at(166, -36, 30.5) };
  var name = function (u, v, z, s, to, o) { var p = at(u, v, z); return part(k.label(p[0], p[1], s, to), KP(o)); };
  var scene = function (id, o) {      // o.kitchen, o.guest: when the voice names them
    var kit = part(k.under(X, Y, 118, 76, F), KP({ on: 0, now: o.kitchen || [] })) + part(draw('Kitchen', X, Y, F, {}), KP({ on: 0, now: [] }));
    kit += part(d('KnifeRail', -26, 76, 36), KP({ on: 0, now: [] })) + part(draw('D22Paper', X, Y, F, {}), KP({ on: 0, now: [] }));
    kit += part(d('KitchenTable', TA[0], TA[1]), KP({ on: 0, now: [] })) + part(d('D22Pan', TA[0] - 14, TA[1] + 2, 30, {}), KP({ on: 0, off: o.cooked, now: [] })) + (o.cooked ? part(d('D22Pan', TA[0] - 14, TA[1] + 2, 30, { food: 1 }), KP({ on: 3, now: [], wait: o.cooked.substr(1) })) : '');
    kit += part(k.halo(at(28, -20)[0], at(28, -20)[1], 40, 19) + d('Figure', 28, -20, 0, COOK), KP({ on: 0, now: o.cook || [] }));
    var room = part(draw('D22Room', X, Y, F, {}), KP({ on: 0, now: [] })) + part(draw('D22Wall', X, Y, F, {}), KP({ on: 0, now: o.window || [] }));
    room += part(k.halo(at(150, -8)[0], at(150, -8)[1], 40, 19) + d('Seated', 152, -10, 0, { who: GUEST }), KP({ on: 0, now: o.guest || [] })) + part(d('KitchenTable', TB[0], TB[1]), KP({ on: 0, now: [] }));
    return kit + room;
  };
  var plate = function (id, o) { return '<g id="' + id + '">' + part(k.halo(0, 2, 34, 16) + draw('CurryPlate', 0, 0, F * 1.25, {}), KP(o)) + '</g>'; };
  var paperAt = (function () { var p = PRO.Q(0, 0, -118, 8, 58); return [X + F * p[0], Y + F * p[1]]; })(), knives = at(-20, 76, 56), pan = at(TA[0] - 14, TA[1] + 2, 36);
  var card = function (x, y, w, ic, a, b, o, o2) { return k.duoI(ic, x, y, w, a, b, o, {}, o2); };

  S[7] = function () {
    var s = scene('a', { kitchen: ['1@restaurant', '2@kitchen'], cook: ['3@cook', '5@cook'], guest: ['4@guest'], window: ['5@goes'], cooked: '3@make' });
    s += part(k.label(200, 610, 'Kitchen'), KP({ on: 1, now: ['2@kitchen'], wait: '@restaurant' })) + part(k.label(716, 452, 'Guest', [at(152, -10, 30)[0] + 14, at(152, -10, 30)[1] - 6], { from: [680, 454] }), KP({ on: 1, now: ['4@guest'], wait: '@restaurant' })) + part(k.label(at(28, -20)[0] + 6, at(28, -20)[1] + 40, 'Cook'), KP({ on: 3, now: ['3@cook', '5@cook'], wait: 0 }));
    s += part(k.label(pan[0] - 80, pan[1] + 74, 'Pans', [pan[0] - 6, pan[1] + 6]), KP({ on: 2, off: '4@guest', now: ['2@pans', '3@all'], wait: '@pans' })) + part(k.label(knives[0] + 130, knives[1] - 116, 'Knives', [knives[0] + 14, knives[1] - 4], { from: [knives[0] + 110, knives[1] - 96] }), KP({ on: 2, off: '4@guest', now: ['2@knives', '3@all'], wait: '@knives' })) + part(k.label(180, 126, 'Secret recipe', [paperAt[0], paperAt[1] - 34]), KP({ on: 2, off: '4@guest', now: ['2@paper', '3@all'], wait: '@paper' }));
    s += card(720, 96, 464, 'schedule', 'Each evening', 'Many meals, one secret recipe', { on: 1, off: 3, now: ['1@evening'], wait: '@solves' }, { on: 1, off: 3, wait: '@evening' });
    s += card(720, 96, 464, 'find', 'The cook needs all of them', 'To make the meal', { on: 3, off: 4, now: ['3@needs'], wait: '@needs' }, { on: 3, off: 4, wait: '@make' });
    s += card(720, 96, 464, 'person', 'The guest gets only the plate', 'No pan, no knife, no recipe', { on: 4, off: 5, now: ['4@plate'], wait: '@gets' }, { on: 4, off: 5, wait: '@meal' });
    s += card(720, 96, 464, 'find', 'One last look at the plate', 'Then it goes out', { on: 5, now: ['5@looks'], wait: '@looks' }, { on: 5, wait: '@more' });
    s += plate('p7', { on: 3, now: ['4@plate'], wait: '@meal' }) + plate('q7', { on: 5, now: ['5@plate', '5@looks'], wait: 0 });
    // the look of the cook
    var e = at(28, -20, 70), h = PL.hatch; s += part('<path class="own" d="M' + (e[0] + 18) + ',' + (e[1] + 6) + ' L' + (h[0] - 26) + ',' + (h[1] - 22) + '" stroke="#2F6FD8" stroke-width="3.400" stroke-dasharray="8 7" stroke-linecap="round"/>' + k.tick(h[0] + 34, h[1] - 34), KP({ on: 5, now: [], wait: '@looks' }));
    return { s: s, dy: 0, go: each(5, function (n, mv) {
      if (n === 4 && mv) { var u = L(4, '@gets', 0); k.go('p7', mv, [[0, PL.cook], [u, PL.cook], [u + 900, PL.hatch], [u + 1200, PL.hatch], [u + 2100, PL.guest]]); } else k.go('p7', false, [[0, n < 4 ? PL.cook : PL.guest]]);
      if (n === 5 && mv) { var v = L(5, '@plate', 0); k.go('q7', mv, [[0, PL.cook], [v, PL.cook], [v + 900, PL.hatch]]); } else k.go('q7', false, [[0, PL.hatch]]); }) };
  };

  S[8] = function () {
    var s = '<g id="rest8">', i, g3 = [['a8', at(214, -42, 30), draw('D22Pan', 0, 0, F, { food: 0 }), at(TA[0] - 14, TA[1] + 2, 30)], ['b8', at(206, -17, 30), draw('D22Knives', 0, 0, F, {}), knives], ['c8', at(182, -21, 30), draw('D22Sheet', 0, 0, F, {}), paperAt]];
    s += scene('b', { kitchen: ['1@kitchen', '3@kitchen'], cook: ['4@look'], guest: ['1@guest'] });
    s += '<g id="h8">' + part(draw('D22Shut', X, Y, F, {}), KP({ on: 0, now: [] })) + '</g>' + plate('p8', { on: 0, now: ['3@plate'] });
    g3.forEach(function (q, i) { s += '<g id="' + q[0] + '">' + part(k.halo(0, 0, 30, 14) + q[2], KP({ on: 1, off: 3, now: [i === 2 ? '1@recipe' : '1@full'], wait: i === 2 ? '@secret' : '@full' })) + '</g>'; });
    s += part(k.label(at(190, -16)[0] + 320, at(190, -16)[1] - 30, 'Secret recipe', [at(182, -21, 30)[0] + 18, at(182, -21, 30)[1]], { from: [at(190, -16)[0] + 242, at(190, -16)[1] - 30] }), KP({ on: 1, off: '2@places', now: ['1@recipe'], wait: '@secret' }));
    var stage = function (x, y, a, b, o, c) { var w = Math.max(k.tw2(a, 27, 700), k.tw(b)) + 40; return part('<rect class="hl" x="' + (x - w / 2 - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="86" rx="17"/><rect class="own" x="' + (x - w / 2) + '" y="' + y + '" width="' + w + '" height="74" rx="12" fill="' + k.twoTone(c) + '"/><text class="own" x="' + x + '" y="' + (y + 32) + '" text-anchor="middle" style="font-size:27px;font-weight:700;fill:#fff">' + a + '</text><text class="own" x="' + x + '" y="' + (y + 60) + '" text-anchor="middle" style="font-size:22px;font-weight:600;fill:#fff">' + b + '</text>', KP(o)); };
    s += part(k.label(200, 610, 'Kitchen'), KP({ on: 0, off: '3@build', now: ['1@kitchen'] })) + part(k.label(716, 452, 'Guest', [at(152, -10, 30)[0] + 14, at(152, -10, 30)[1] - 6], { from: [680, 454] }), KP({ on: 0, off: '3@final', now: ['1@guest'] }));
    s += stage(210, 560, 'Build stage', 'The kitchen', { on: 3, now: ['3@build'], wait: '@build' }, '#6A5BA6') + stage(930, 540, 'Final stage', 'The plate', { on: 3, now: ['3@final'], wait: '@final' }, '#3F8F5F');
    s += part('<path class="own" d="M' + (at(28, -20, 70)[0] + 18) + ',' + (at(28, -20, 70)[1] + 6) + ' L' + (PL.hatch[0] - 26) + ',' + (PL.hatch[1] - 22) + '" stroke="#2F6FD8" stroke-width="3.400" stroke-dasharray="8 7" stroke-linecap="round"/>', KP({ on: 4, off: 5, now: [], wait: '@look' })) + plate('q8', { on: 4, off: 5, now: ['4@plate'], wait: 0 }) + stage(960, 380, 'Scan', 'The last look', { on: 4, now: ['4@scan'], wait: '@scan' }, '#2F6FD8');
    s += k.duos(720, 96, 464, [['person', 'The guest got the full kitchen', 'And the secret recipe', 1, '@guest', '@secret'], ['nailbox', 'Helen wants two places', 'One to build, one for the result', 2, '@wants', '@one'], ['dockerfile' && 'source', 'The words of Docker', 'Build stage and final stage', 3, '@build', '@final'], ['find', 'The last look is the scan', 'Before the image goes out', 4, '@last', '@scan'], ['find', 'Here an image is different', 'No guest sees the kitchen', 5, '@different', '@cannot']], 6) + '</g>';
    // the image with one stage: everybody can open it
    s += k.sheet22(96, 96, 470, 550, k.known('image', 136, 132, 38) + text(166, 141, 'An image with one stage', B), { on: 6, now: ['6@image'], wait: 0 }) + part(k.stkD22('11', 120, 168, 422, 40, 6.6, { kind: function (q, c) { return c; } }), KP({ on: 6, now: [], wait: 0 }));
    s += part(k.keyD(462, 168 + 4 * 46.6 + 20, .95, '#fff'), KP({ on: 6, now: [], wait: '@still' }));
    ['Tom', 'Rosa', 'Leo', 'Zoe'].forEach(function (q, i) { s += part(k.known('person', 672 + i * 130, 200, 84, { c: '#66789A' }), KP({ on: 6, now: [], wait: L(6, '@everybody', 0) + i * 120 })); }); s += t.ar('M868,262 V332 H604', [592, 332], { on: 6, now: [], wait: '@can' }, NAVY, { a: 180, w: 3.4, k: 1.3 });
    s += k.duoI('image', 620, 400, 564, 'Everybody can see the kitchen', 'Each layer is still there', { on: 6, now: ['6@everybody'], wait: '@can' }, {}, { on: 6, wait: '@layer' });
    return { s: s, dy: 0, go: each(6, function (n, mv) {
      k.see('rest8', n < 6 ? 1 : 0); k.go('p8', false, [[0, PL.guest]]); k.go('q8', false, [[0, PL.hatch]]); k.see('h8', n === 5 ? 1 : 0); if (n === 5 && mv) k.fade('h8', mv, L(5, '@cannot', 0), 1, 300);
      g3.forEach(function (q, i) { var A = q[1], Z = q[3]; if (n === 1 && mv) { var u = L(1, i === 2 ? '@secret' : '@full', 0) + i * 150; k.go(q[0], mv, [[0, Z], [u, Z], [u + 900, A]]); } else if (n === 2 && mv) { var v = L(2, '@places', 0) + i * 120; k.go(q[0], mv, [[0, A], [v, A], [v + 900, Z, 1], [v + 1050, Z, 0]]); } else k.go(q[0], false, [[0, n < 2 ? A : Z, n < 2 ? 1 : 0]]); }); }) };
  };
})();
