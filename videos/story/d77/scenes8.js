/* Steps 31 to 33: when a small test is enough, dos and don'ts, the rain again */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, L = k.when, tx = k.tx, T = k.t7, C = T.C, O = T.O, INK = '#1F2A44';

  S[31] = function () {
    var s = '', w = 348, X = [96, 466, 836], y = 104, h = 318, m = function (i) { return X[i] + w / 2; };
    s += T.field(X[0], y, w, h, { on: 1, now: ['1@app'], wait: '@app' }) + T.many(m(0) - 100, 196, 5, 10, 40, 52, 46, C.G, { on: 1, wait: '@ten' }) + T.tx(m(0), 152, 'An app for 10 users', 26, { on: 1, wait: '@app' }, 'middle', INK, 750) + T.tx(m(0), 352, 'One small test:', 25, { on: 1, wait: '@one' }, 'middle') + T.tx(m(0), 388, 'one time, before it starts', 25, { on: 1, wait: '@before' }, 'middle', C.OKT, 700);
    s += T.field(X[1], y, w, h, { on: 2, now: ['2@big', '3@count'], wait: '@need' }) + T.tx(m(1), 152, 'A big day', 26, { on: 2, wait: '@big' }, 'middle', INK, 750); [['tl-ticket', 'concert', '@concert', 1], ['cost', 'sale', '@sale', 0], ['document', 'last day', '@last', 2]].forEach(function (q) { var x = m(1) - 108 + q[3] * 108; s += part(k.known(q[0], x, 222, 62) + tx(x, 282, q[1], 23, 'middle', 650), O({ on: 2, wait: q[2] })); }); s += T.tx(m(1), 352, 'The full test:', 25, { on: 2, wait: '@full' }, 'middle') + T.tx(m(1), 388, 'the worst minute, one copy', 25, { on: 3, wait: '@worst' }, 'middle', C.OKT, 700);
    s += T.field(X[2], y, w, h, { on: 4, now: ['4@own', '5@attack'], wait: '@rule' }) + T.tx(m(2), 152, 'Only your own system', 26, { on: 4, wait: '@own' }, 'middle', INK, 750) + T.crate(m(2) - 110, 184, 220, 86, 'Your shop', 0, C.SHOP, { on: 4, off: 5, wait: '@own' }) + T.tx(m(2), 352, 'Or with a written yes', 25, { on: 4, off: 5, wait: '@written' }, 'middle', C.OKT, 700);
    s += T.crate(m(2) - 110, 184, 220, 72, 'Somebody else', 0, '#8A93A5', { on: 5, wait: 0 }) + T.many(m(2) - 132, 268, 11, 22, 24, 27, 26, '#C06A54', { on: 5, wait: '@crowd' }) + T.tx(m(2), 358, 'This is an attack', 28, { on: 5, wait: '@attack' }, 'middle', C.BADT, 750) + T.tx(m(2), 392, 'Real customers cannot buy', 23, { on: 5, wait: '@stops' }, 'middle', INK, 650);
    // the laptop with all parts
    s += T.field(96, 442, 1088, 198, { on: 6, now: ['6@laptop'], wait: '@parts' }, { c: '#F4F8FE', s: '#46536E', sw: 5 }) + T.tx(126, 484, 'One laptop: localhost', 25, { on: 6, wait: '@laptop' }, 'start', INK, 700);
    [['k6', 'k6', C.K6], ['Shop', 'tl-ticket', C.SHOP], ['Database', 'postgres', C.DB], ['The hall', 'hall77', C.HALL]].forEach(function (q, i) { s += T.crate(126 + i * 260, 506, 248, 76, q[0], q[1], q[2], { on: 6, wait: L(6, '@parts', 0) + i * 120 }); });
    s += T.tx(640, 620, 'The crowd never leaves it', 26, { on: 6, wait: '@never' }, 'middle', C.OKT, 750);
    return { s: s, dy: 0 };
  };

  S[32] = function () {
    return { s: k.dos([
      ['Let the guests come at a rate', 'Real people do not wait for each other', 2, '@rate', '@real'],
      ['Write the limit before the test', 'After it, each number looks good enough', 3, '@limit', '@after'],
      ['Do the sum: lines and seconds', 'Then you know if the test is right', 4, '@sum', '@know']], [
      ['Change two things between tests', 'You do not know what helped', 5, '@change', '@know'],
      ['Look only at the processor', 'A full part can wait and do nothing', 6, '@processor', '@full'],
      ['Test the live shop in the day', 'Your crowd takes the place of guests', 7, '@live', '@place']]) + k.duo(652, 330, 532, 'For your next load test', 'Three things to do, three to avoid', { on: 1, off: 2, wait: '@rules' }, null, {}, { on: 1, off: 2, wait: '@next' }), dy: 0 };
  };

  S[33] = function () {
    var s = '', pl = {}, I = T.ice(T.d, 0, 0), a = { off: 4 }, on = function (n, w, now) { return { on: n, off: 4, wait: w, now: now || [] }; }, g = function (h) { return '<g class="own" transform="translate(820 108) scale(.88)">' + h + '</g>'; };
    s += t.who('cu4', 250, 340, 2.7, { on: 0, off: 4, now: ['1@felix'] }, { pose: 'phone' }, 0) + T.tx(250, 404, 'Felix', 28, { on: 0, off: 4 }, 'middle', INK, 750);
    s += t.phone(470, 104, 262, { on: 0, off: 4, now: ['3@page'] }, { name: 'Ticketline', input: 0, h: 536 }).replace('>9:41<', '>18:00<') + part(k.known('tl-ticket', 601, 256, 84), O(on(0, 0))) + T.tx(601, 340, 'Tonight: the hall', 24, on(1, '@concert'), 'middle', INK, 700);
    [['Place', 'Hall', '@hall'], ['Seat', '1', '@seat'], ['Code', 'H00001', '@code']].forEach(function (q, i) { var y = 372 + i * 66; s += part('<rect class="own" x="494" y="' + y + '" width="214" height="54" rx="11" fill="#E1F0E6" stroke="' + C.OK + '" stroke-width="2"/>' + tx(510, y + 35, q[0], 23, 'start', 600) + tx(694, y + 35, q[1], 24, 'end', 750, C.OKT), O(on(3, q[2]))); });
    s += part(g(I.water + I.patch + I.ice + I.tube + I.ticks), O(on(1, '@twenty'))) + part(g(I.kg + I.mark), O(on(2, '@crowd'))) + part(g(I.few + I.f3), O(on(3, '@page'))) + T.tx(968, 560, 'Tested before', 26, on(2, '@before'), 'middle', C.OKT, 750);
    s += T.one(96, 452, 330, 'Found: 4 full lines', on(2, '@four'), 'look', { h: 70, z: 27 }) + T.one(96, 540, 330, 'He has his ticket', on(3, '@answers'), 'ok', { h: 70, z: 27 });
    // the number of a shop, then the turn of the viewer
    s += T.field(96, 104, 1088, 168, { on: 4, now: ['4@number'], wait: '@number' }) + T.sum(640, 176, [['4 lines', { on: 4, wait: '@number' }], [': 0.2 seconds', { on: 4, wait: '@calculate' }], ['= 20 in each second', { on: 4, wait: '@calculate' }, C.BLUE]], 40) + T.tx(640, 240, 'First calculate it, then test it', 28, { on: 4, wait: '@test' }, 'middle', INK, 700);
    s += T.field(96, 296, 1088, 344, { on: 5, now: ['5@turn'], wait: 0 }) + T.tx(130, 348, 'Now it is your turn', 34, { on: 5, wait: '@turn' }, 'start', INK, 750);
    s += k.num(150, 412, 1, { on: 5, wait: '@many' }) + T.tx(184, 422, 'How many customers come in the worst minute?', 29, { on: 5, wait: '@many' }, 'start', INK, 700) + k.num(150, 474, 2, { on: 6, wait: '@divide' }) + T.tx(184, 484, 'Divide by 60, and write it down', 29, { on: 6, wait: '@divide' }, 'start', INK, 700);
    var box = function (x, w, sub, o) { return part('<rect class="own" x="' + x + '" y="516" width="' + w + '" height="70" rx="13" fill="#F6F9FE" stroke="' + C.BLUE + '" stroke-width="2.600" stroke-dasharray="10 8"/>' + tx(x + w / 2, 620, sub, 24, 'middle', 650), O(o)); };
    s += box(150, 330, 'customers in one minute', { on: 5, wait: '@customers' }) + T.tx(552, 566, ': 60', 42, { on: 6, wait: '@sixty' }, 'middle', INK, 750) + T.tx(646, 566, '=', 42, { on: 6, wait: '@write' }, 'middle', INK, 750) + box(700, 330, 'the rate of your first test', { on: 6, now: ['6@rate'], wait: '@write' });
    return { s: s, dy: 0, go: T.play(6, pl) };
  };
})();
