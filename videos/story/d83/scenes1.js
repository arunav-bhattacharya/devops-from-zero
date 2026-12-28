/* Steps 2 to 4: what the test script does, the size of a table, the practice cloud */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, text = k.text, L = k.when, KP = t.KP, I = k.ident, d = k.d83, OK = d.OK, BAD = d.BAD, E = 'cubic-bezier(.45,0,.2,1)';

  S[2] = function () {
    var s = '', X = 340, W = 360, Y = 206, X2 = 800;
    s += t.who('Leo', 190, 240, 1.5, { on: 0, now: ['1@leo'] }) + part(text(190, 354, 'Developer', { a: 'middle', c: 'k' }) + text(190, 384, 'at Teashop', { a: 'middle', c: 'k' }), KP({ on: 1, now: [], wait: '@developer' }));
    s += part(k.known('teashop', 640, 250, 150) + text(640, 372, 'Teashop', { a: 'middle', s: 'font-size:44px;font-weight:700' }) + text(640, 412, 'an online shop for tea', { a: 'middle', c: 'k', s: 'font-size:26px' }), KP({ on: 1, off: 2, now: [], wait: '@teashop' }));
    s += part('<g class="own">' + I.R(X - 24, 112, W + 48, 372, 26, '#EDF4FC', '#8FB2DE', 2.4) + '</g>' + k.known('cloud', X + 18, 152, 48) + text(X + 54, 161, 'AWS', { s: 'font-size:26px;font-weight:700' }), KP({ on: 3, now: ['3@cloud'], wait: '@cloud' })) + part(k.known('database', X + 170, 152, 48) + text(X + 206, 161, 'DynamoDB', { s: 'font-size:26px;font-weight:700' }), KP({ on: 3, now: [], wait: '@dynamodb' }));
    s += d.names(X, Y, W, 3, { on: 2, now: ['2@table'], wait: '@table' }) + ['anna@example.com', 'ben@example.com', 'carla@example.com'].map(function (n, i) { return d.name(X, Y, W, i, n, { on: 2, now: ['2@row'], wait: '@list+' + (300 + i * 260) }); }).join('');
    s += d.names(X2, Y, W, 3, { on: 4, now: ['4@own'], wait: '@own' }, { dash: 1 }) + t.tag('Only for tests', X2 + W / 2, 170, { on: 4, off: '5@same', now: [], wait: '@own' });
    s += d.name(X2, Y, W, 0, 'test@example.com', { on: 6, now: ['6@test'], wait: '@puts' }, 'r2');
    s += d.card(X + 20, 540, 320, 'teashop', 'The shop', 'looks for “customers”', { on: 3, now: ['3@shop', '5@program'], wait: '@shop' }) + t.ar('M520,534 V436', [520, 424], { on: 3, now: [], wait: '@reads' }, 0, { a: -90 });
    s += k.ring(X, Y, W, 46, 10, { on: 5, off: 6, wait: '@name' }) + k.ring(X2, Y, W, 46, 10, { on: 5, off: 6, wait: '@same' }) + part('<path class="own" d="M712,229 H788" stroke="#4F8AEA" stroke-width="4" stroke-dasharray="3 9" stroke-linecap="round"/>', KP({ on: 5, now: [], wait: '@same' })) + t.tag('The same name', X2 + W / 2, 170, { on: 5, off: 6, now: [], wait: '@same' });
    s += d.card(X2 + 30, 540, 300, 'shell', 'The test script', 'one test customer', { on: 4, now: ['4@script', '6@script'], wait: '@script' }) + t.ar('M980,534 V436', [980, 424], { on: 6, now: [], wait: '@puts' }, 0, { a: -90 });
    return { s: s, dy: 0, go: d.each(6, function (n, mv) { if (n === 6 && mv) { var a = L(6, '@puts', 0), b = L(6, '@deletes', 0); k.fly('r2', mv, [[0, [0, 240], 0], [a, [0, 240], 0], [a + 120, [0, 240], 1, E], [a + 800, [0, 0], 1], [b, [0, 0], 1, E], [b + 600, [0, 240], 0]]); } else k.fly('r2', false, [[0, [0, 240], 0]]); }) };
  };

  S[3] = function () {
    var s = '', i, Y = function (j) { return 128 + j * 54; }, GX = 640;
    for (i = 0; i < 10; i++) {
      s += part(k.known('person', 124, Y(i), 42) + (i ? '' : ''), KP({ on: i ? 4 : 1, now: i ? [] : ['1@sign'], wait: i ? '@ten' : '@sign' })) + part(text(156, Y(i) + 8, 'sign in', { s: 'font-size:22px;font-weight:600' }), KP({ on: i ? 4 : 1, now: [], wait: i ? '@ten' : '@sign' }));
      s += t.ar('M242,' + Y(i) + ' H600', [612, Y(i)], { on: i ? 4 : 1, off: 5, now: [], wait: i ? '@ten#2' : '@reads' }, i ? OK : 0) + (i ? '' : '');
      s += part(k.tick(540, Y(i)), KP({ on: 4, off: 5, now: [], wait: '@all' }));
      s += i ? part('<path class="own" d="M242,' + Y(i) + ' H510" stroke="' + BAD + '" stroke-width="3" stroke-dasharray="9 8" stroke-linecap="round"/>' + k.xmark(540, Y(i)), KP({ on: 5, now: [], wait: '@nine' })) : t.ar('M242,' + Y(0) + ' H600', [612, Y(0)], { on: 5, now: [], wait: '@one#2' }, OK) + part(k.tick(540, Y(0)), KP({ on: 5, now: [], wait: '@one#2' }));
    }
    s += d.say(286, Y(5) - 24, 230, 'Too many reads', { on: 5, now: [], wait: '@error' }, 'bad', { z: 23, h: 48 });
    // the gate with the size on it
    s += part('<g class="own">' + I.R(GX, 104, 34, 536, 8, '#D8E1F0', '#7F90AE', 2) + '</g>' + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(function (j) { return '<rect class="own" x="' + (GX + 4) + '" y="' + (Y(j) - 13) + '" width="26" height="26" rx="5" fill="#fff"/>'; }).join(''), KP({ on: 1, now: ['1@table'], wait: '@table' }));
    s += k.known ? part(k.known('database', 760, 176, 100) + text(828, 164, 'The table', { s: 'font-size:28px;font-weight:700' }) + text(828, 200, 'customers', { c: 'k' }), KP({ on: 1, now: [], wait: '@table' })) : '';
    var num = function (n, o, kind) { return d.box(706, 250, 478, 104, o, text(730, 322, n, { s: 'font-size:58px;font-weight:700' }) + text(746 + d.nw(n, 58), 296, 'Its size:', { c: 'k', s: 'font-size:22px' }) + text(746 + d.nw(n, 58), 328, 'reads in one second', { s: 'font-size:24px;font-weight:650' }), kind); };
    s += d.say(706, 250, 478, 'How many reads in one second?', { on: 1, off: 3, now: ['2@number'], wait: '@many' }, 'look', { h: 104, z: 26 }) + num('500', { on: 3, off: '5@one', now: ['3@five', '4@ten'], wait: '@five' }, 'ok') + num('1', { on: 5, now: ['5@one'], wait: '@one' }, 'bad');
    s += d.note(728, 390, 'Not the number of rows: it has three in each case', { on: 2, off: 6, wait: '@not' });
    // what it costs
    s += d.box(706, 372, 478, 104, { on: 6, now: ['6@pay'], wait: '@large' }, text(730, 412, 'Size 500', { s: 'font-size:23px;font-weight:650' }) + text(730, 456, 'Size 1', { s: 'font-size:23px;font-weight:650' }) + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(function (j) { return k.known('cost', 866 + j * 32, 404, 28); }).join('') + k.known('cost', 866, 449, 28));
    // the afternoon and the evening
    s += d.box(706, 494, 478, 146, { on: 7, now: [], wait: '@quiet' }, text(730, 532, 'At size 1', { c: 'k', s: 'font-size:22px' }) + text(730, 572, '16:00', { s: 'font-size:25px;font-weight:700' }) + k.known('person', 850, 563, 36) + k.tick(1140, 563)) + part(text(730, 620, '19:00', { s: 'font-size:25px;font-weight:700' }) + [0, 1, 2, 3, 4, 5, 6, 7].map(function (j) { return k.known('person', 850 + j * 34, 611, 30); }).join('') + k.xmark(1140, 611), KP({ on: 7, now: [], wait: '@evening' }));
    return { s: s, dy: 0 };
  };

  S[4] = function () {
    d.prof(); var s = '', TX = 96, TY = 398, TW = 690, y = TY + 64;
    s += t.who('Leo', 190, 320, 1.4, { on: 0, off: 4, now: ['1@leo'] });
    s += d.tbl(510, 250, 260, 1, 'bad', { on: 1, off: '1@back', now: [], wait: '@small' }) + d.tbl(510, 250, 260, 500, 'ok', { on: 1, off: 2, wait: '@back' }) + d.big(640, 420, 'Why did this happen?', { on: 1, off: 2, now: [], wait: '@why' }, 30) + t.tag('The live shop', 640, 222, { on: 1, off: 2, now: [], wait: '@small' });
    s += '<g id="l4">' + t.laptop(340, 118, 400, { on: 2, now: ['2@moto', '3@laptop'], wait: '@moto' }, k.known('cloud', 440, 216, 92, { c: '#6E7686' }) + text(504, 208, 'moto', { s: 'font-size:36px;font-weight:700' }) + text(504, 244, 'stand-in for AWS', { c: 'k', s: 'font-size:23px' }) + text(540, 312, 'No real customer in it', { a: 'middle', s: 'font-size:23px;font-weight:600' })) + '</g>';
    s += d.box(920, 208, 264, 240, { on: 3, off: 4, now: ['3@real'], wait: '@real' }, k.known('cloud', 1052, 294, 92, { c: '#A9B4C8' }) + text(1052, 384, 'The real shop', { a: 'middle', s: 'font-size:25px;font-weight:650' }) + text(1052, 418, 'feels nothing', { a: 'middle', c: 'k', s: 'font-size:22px' }), 'grey') + part('<path class="own" d="M768,326 H900" stroke="#A9B4C8" stroke-width="3" stroke-dasharray="4 12" stroke-linecap="round"/>' + text(834, 300, 'No line', { a: 'middle', s: 'font-size:22px;font-weight:650' }), KP({ on: 3, off: 4, now: [], wait: '@no' }));
    s += d.term(TX, TY, TW, 242, { on: 4, wait: 0 }, 'old') + d.L(TX, y, TW, [['$ ./practice.sh', { on: 4, now: ['4@command'], wait: '@command' }], ['practice AWS: one account, 123456789012', { on: 4, now: ['4@one'], wait: '@builds' }], ['Now type: source practice/env', { on: 4, now: [], wait: '@builds' }], ['$ source practice/env', { on: 5, now: ['5@command'], wait: '@command' }], ['$ ./size.sh', { on: 6, now: ['6@script'], wait: '@script' }], ['live table customers, reads in a second: <tspan style="font-weight:700">500</tspan>', { on: 6, now: ['6@five'], wait: '@five' }]], 30);
    s += d.room(826, 112, 358, 528, 'old', { on: 4, now: ['4@account'], wait: '@account' }, { name: 'one account', num: 0 }) + d.note(1005, 182, '123456789012', { on: 4, wait: '@account' }, 'middle').replace('class="', 'class="mono ');
    s += d.box(850, 206, 310, 200, { on: 4, now: [], wait: '@table' }, text(870, 240, 'Frankfurt', { s: 'font-size:24px;font-weight:650' })) + d.tbl(870, 264, 268, 500, 'ok', { on: 4, now: ['4@live', '6@table'], wait: '@live' }) + d.box(850, 426, 310, 190, { on: 4, now: [], wait: '@table' }, text(870, 460, 'Ireland', { s: 'font-size:24px;font-weight:650' }) + text(1005, 540, 'empty', { a: 'middle', c: 'k' }));
    return { s: s, dy: 0, go: d.each(6, function (n, mv) { var F = [-240, -8], H = [0, 90]; if (n === 4 && mv) k.fly('l4', mv, [[0, H, 1, E], [600, F, 1]]); else k.fly('l4', false, [[0, n < 4 ? H : F, 1]]); }) };
  };
})();
