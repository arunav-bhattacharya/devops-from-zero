/* Steps 4 and 5: the hotel, one time: the master key in the safe, the guest with a card that ends, the worker with a card for one door */
(function () {
  var k = KIT, P = PRO, S = k.S, t = k.work, part = k.part, text = k.text, draw = k.draw, L = k.when, KP = t.KP, B = t.B, I = k.ident, d = k.d13, OK = '#3F8F5F', BAD = '#B4553F', E = 'cubic-bezier(.45,0,.2,1)';
  var F = 1.86, RX = 384, RY = 456, at = function (u, v, z) { var q = P.Q(0, 0, u, v, z || 0); return [RX + F * q[0], RY + F * q[1]]; };
  var CLERK = { who: 'bank', nr: 1 }, GUEST = { who: 'cu8' }, ONE = { who: 'site', nr: 1, flip: 1 }, TWO = { who: 'work2', nr: 2 };
  var room = function (o) { return part(k.under(RX, RY, 104, 68, F) + draw('HotelLobby', RX, RY, F, {}), KP(o)); };
  var desk = function (o) { var p = at(30, 14); return part(draw('HotelCounter', p[0], p[1], F, { who: CLERK, book: 'open' }), KP(o)); };
  var who = function (id, look, u, v, o) { var p = at(u, v); return part('<g id="' + id + '">' + k.halo(p[0], p[1], 46, 21) + draw('Figure', p[0], p[1], F * 1.02, look) + '</g>', KP(o)); };
  var DOOR = [-70, -48], ME = [22, -46], way = function (a, b) { var p = at(a[0], a[1]), q = at(b[0], b[1]); return [q[0] - p[0], q[1] - p[1]]; };
  var X = 792, W = 392;

  S[4] = function () {
    var s = '', i, me = at(ME[0], ME[1]);
    s += part(I.keyArt(640, 350, 4, ''), KP({ on: 0, off: '1@hotel', now: [] })) + t.txt(640, 510, 'It opens for each person, and for ever', { on: 1, off: '1@hotel', wait: '@key' }, { a: 'middle', s: 'font-size:27px;font-weight:650' });
    s += room({ on: 1, now: [], wait: '@hotel' }) + desk({ on: 1, now: [], wait: '@hotel' }) + t.tag('A hotel', 160, 600, { on: 1, off: 2, now: [], wait: '@hotel' });
    // the master key and its safe
    s += I.safe(X + 66, 330, 260, 220, { on: 2, off: 3, now: ['2@safe'], wait: '@safe' }, 1) + '<g id="k4">' + part(I.keyArt(X + 196, 196, 1.6, ''), KP({ on: 2, off: 3, wait: '@master' })) + '</g>' + t.txt(X + 196, 132, 'The master key: all doors', { on: 2, off: '2@safe', wait: '@master' }, { a: 'middle', s: 'font-size:25px;font-weight:650' }) + t.txt(X + 196, 604, 'Nobody uses it each day', { on: 2, off: 3, wait: '@nobody' }, { a: 'middle', c: 'k' }) + t.txt(X + 196, 296, 'The safe', { on: 2, off: 3, wait: '@safe' }, { a: 'middle', s: 'font-weight:650' });
    // the thief
    s += I.stranger(X + 90, 160, 1.15, { on: 3, off: 4, now: [], wait: '@thief' }, 'A thief') + part(I.keyArt(X + 262, 160, 1.7, ''), KP({ on: 3, off: 4, wait: '@thief' }));
    ['11', '12', '13', '14'].forEach(function (n, j) { s += I.door(X + 4 + j * 98, 290, 84, 170, n, '', { on: 3, off: 4, now: [], wait: '@opens' }); s += part('<g class="own"><rect x="' + (X + 4 + j * 98) + '" y="290" width="84" height="170" rx="7" fill="#6B4038" stroke="' + BAD + '" stroke-width="4"/><path d="M' + (X + 7 + j * 98) + ',293 l50,16 v146 l-50,2 z" fill="#FBE4DC" stroke="#8E4636" stroke-width="2.400" stroke-linejoin="round"/></g><text x="' + (X + 31 + j * 98) + '" y="352" text-anchor="middle" style="font-size:26px;font-weight:700">' + n + '</text>', KP({ on: 3, off: 4, wait: L(3, '@opens', 0) + 300 + j * 170 })) + part(k.known('lock', X + 46 + j * 98, 500, 44, { c: BAD }), KP({ on: 3, off: 4, wait: L(3, '@change', 0) + j * 170 })); });
    s += t.txt(X + 196, 572, 'All the locks must change', { on: 3, off: 4, wait: '@locks' }, { a: 'middle', s: 'font-size:25px;font-weight:650;fill:#8E4636' });
    // the guest
    s += who('g4', GUEST, ME[0], ME[1], { on: 4, now: ['4@guest'], wait: 0 }) + k.part(k.bubble(me[0] - 20, me[1] - 232, 'I am Tim Berg', me[0]), { on: 4, off: 5, now: [], wait: '@name' });
    s += part('<g class="own">' + I.R(X + 76, 150, 240, 316, 16, '#7A3F48', '#59292F', 2.4) + '<circle cx="' + (X + 196) + '" cy="282" r="50" fill="none" stroke="#E9C987" stroke-width="4"/><path d="M' + (X + 146) + ',282 h100 M' + (X + 196) + ',232 v100 M' + (X + 196) + ',232 q-38,50 0,100 q38,-50 0,-100" fill="none" stroke="#E9C987" stroke-width="3"/></g><text class="onb" x="' + (X + 196) + '" y="396" text-anchor="middle" style="font-size:27px;font-weight:700;fill:#F4DDAE">PASSPORT</text>', KP({ on: 4, off: 5, wait: '@passport' })) + t.txt(X + 196, 520, 'Tim Berg', { on: 4, off: 5, wait: '@passport' }, { a: 'middle', s: 'font-size:27px;font-weight:650' });
    // the card
    s += I.pass('p4', X, 120, W, 'Room 14', 'One door', { on: 5, off: 6, now: ['5@card'], wait: '@card' }, { icon: 'key', time: 'Sunday' }) + I.door(X + 116, 316, 160, 290, '14', '', { on: 5, off: '5@opens', now: [], wait: '@card' }) + I.door(X + 116, 316, 160, 290, '14', 'open', { on: 5, off: 6, wait: '@opens' });
    // the card is lost
    s += I.pass('p5', X, 120, W, 'Room 14', 'Lost on the street', { on: 6, now: [], wait: 0 }, { icon: 'key', time: 'Sunday' }) + I.stranger(X + 80, 400, 1.2, { on: 6, now: [], wait: '@loses' }, 'A thief') + I.door(X + 216, 316, 160, 290, '14', '', { on: 6, off: '6@ends', now: [], wait: 0 }) + I.door(X + 216, 316, 160, 290, '14', 'shut', { on: 6, now: [], wait: '@ends' }); s += t.tag('The card has ended', X + W / 2, 284, { on: 6, now: [], wait: '@ends' });
    var IN = way(ME, DOOR), WB = W - 40 - k.tw2('Sunday', 20, 600) - 14;
    return { s: s, dy: 0, go: d.each(6, function (n, mv) {
      if (n === 2 && mv) { var u = L(2, '@lies', 0); k.fly('k4', mv, [[0, [0, 0], 1], [u, [0, 0], 1, E], [u + 900, [0, 244], 1]]); } else k.fly('k4', false, [[0, n > 1 ? [0, 244] : [0, 0], 1]]);
      if (n === 4 && mv) k.fly('g4', mv, [[0, IN, 0], [120, IN, 1, E], [1100, [0, 0], 1]]); else k.fly('g4', false, [[0, [0, 0], 1]]);
      I.passTime('p4', WB, n === 5 && mv, 1, n === 5 ? [[L(5, '@ends', 0), .6, 900]] : []); I.passTime('p5', WB, n === 6 && mv, .6, n === 6 ? [[L(6, '@damage', 0), 0, Math.max(400, L(6, '@ends', 0) - L(6, '@damage', 0))]] : []); }) };
  };

  S[5] = function () {
    var s = '', me = at(ME[0], ME[1]), dk = at(20, 2, 40);
    s += room({ on: 0, off: 7, now: [] }) + desk({ on: 0, off: 7, now: [] });
    s += I.policy(X, 120, W, 'The list: card and door', [['Card of the guest: room 14', { on: 1, off: 2, now: [], wait: '@which' }], ['Card of the worker: room 12', { on: 1, off: 2, now: [], wait: '@each' }]], { on: 1, off: 2, now: ['1@list'], wait: '@list' }, { H: 60 }) + t.txt(X + 196, 360, 'Which card opens which door', { on: 1, off: 2, wait: '@doors' }, { a: 'middle', c: 'k' });
    // the worker
    s += who('w5', ONE, ME[0], ME[1], { on: 2, off: '5@different', now: ['2@worker'], wait: 0 }) + who('v5', TWO, ME[0], ME[1], { on: 5, off: 6, now: [], wait: '@different' });
    s += t.tag('A worker', me[0], me[1] + 34, { on: 2, off: '4@evening', now: [], wait: '@worker' }) + t.tag('A different worker', me[0] + 50, me[1] + 30, { on: 5, off: 6, now: [], wait: '@different' });
    s += I.door(X + 106, 200, 180, 320, '12', '', { on: 2, off: 3, now: [], wait: '@room' }) + t.txt(X + 196, 164, 'A lamp to repair', { on: 2, off: 3, wait: '@lamp' }, { a: 'middle', s: 'font-size:25px;font-weight:650' });
    s += part(I.keyArt(X + 196, 176, 2.1, 'grey') + k.xmark(X + 330, 150) + text(X + 196, 268, 'The master key: no', { a: 'middle', s: 'font-weight:650' }), KP({ on: 3, off: 4, now: [], wait: '@master' })) + I.door(X + 116, 316, 160, 290, '12', '', { on: 3, off: 4, now: ['3@door'], wait: '@one' });
    s += I.pass('p6', X, 120, W, 'Lamp repair', 'Room 12 only', { on: 4, off: 6, now: ['4@card'], wait: '@card' }, { icon: 'tool', time: 'evening', c: '#6D7F52' }) + I.door(X + 14, 316, 160, 290, '12', 'open', { on: 4, off: 6, now: [], wait: '@room' }) + I.door(X + 218, 316, 160, 290, '14', 'shut', { on: 4, off: 6, now: [], wait: '@only' });
    s += part('<g class="own">' + I.R(dk[0] - 58, dk[1] - 20, 116, 40, 6, '#fff', '#6D7F52', 2) + I.R(dk[0] - 48, dk[1] + 6, 96, 6, 3, '#DDE4F0') + '</g>' + k.known('tool', dk[0] - 36, dk[1] - 5, 20, { c: '#6D7F52' }), KP({ on: 4, off: '5@takes', now: [], wait: L(4, '@gives', 0) + 1300 }));
    s += t.tag('Back in the evening', me[0] + 50, me[1] + 30, { on: 4, off: 5, now: [], wait: '@evening' }) + t.tag('The card belongs to the job', X + 196, 284, { on: 5, off: 6, now: [], wait: '@belongs' });
    // stolen
    s += I.stranger(X + 80, 176, 1.2, { on: 6, off: 7, now: [], wait: 0 }, 'A thief') + I.pass('p7', X, 300, W, 'Lamp repair', 'Room 12 only', { on: 6, off: 7, now: [], wait: 0 }, { icon: 'tool', time: 'evening', c: '#6D7F52' }) + t.txt(X + 160, 186, 'The card still works', { on: 6, off: '6@itself', wait: '@dangerous' }, { s: 'font-weight:650;fill:#8E4636' }) + t.txt(X + 160, 186, 'The card has ended', { on: 6, off: 7, wait: '@itself' }, { s: 'font-weight:650;fill:#2B6B49' });
    s += I.key(X, 476, W, 'The master key', 'No end', { on: 6, off: 7, now: [], wait: '@master' }, 'bad');
    // the four things
    s += t.who('Kate', 640, 200, 1.5, { on: 7, now: ['7@kate'], wait: 0 });
    [['A safe', '@safe'], ['A reception', '@reception'], ['A card', '@card'], ['A list', '@list']].forEach(function (q, i) { var x = 96 + i * 276, w = 260, m = x + w / 2; s += part(I.hl(x, 316, w, 300, 18) + '<rect class="sheet" x="' + x + '" y="316" width="' + w + '" height="300" rx="18"/>' + text(m, 584, q[0], { a: 'middle', s: 'font-size:29px;font-weight:650' }), KP({ on: 7, now: ['7' + q[1]], wait: q[1] }));
      var o = { on: 7, now: [], wait: q[1] }; s += i === 0 ? I.safe(x + 45, 356, 170, 150, o) : i === 1 ? part(draw('HotelCounter', m + 4, 500, 1.35, { who: CLERK, book: 'open' }), KP(o)) : i === 2 ? part('<g class="own">' + I.R(x + 40, 372, 180, 118, 16, '#fff', '#2F74DA', 3) + I.R(x + 58, 452, 144, 16, 8, '#DDE4F0') + I.R(x + 58, 452, 84, 16, 8, '#2F74DA') + '</g>' + k.known('key', x + 82, 414, 46, { c: '#2F74DA' }) + I.clock(x + 186, 412, 19), KP(o)) : part('<g class="own">' + I.R(x + 66, 346, 128, 168, 10, '#fff', '#5E86B0', 3) + '</g>' + [0, 1, 2].map(function (j) { return (j < 2 ? k.tick : k.xmark)(x + 92, 386 + j * 44) + '<path class="own" d="M' + (x + 116) + ',' + (386 + j * 44) + ' h56" stroke="#8DA3C4" stroke-width="7" stroke-linecap="round"/>'; }).join(''), KP(o)); });
    var IN = way(ME, DOOR), WB = W - 40 - k.tw2('evening', 20, 600) - 14, Z = .3, HOME = [dk[0] - Z * (X + W / 2), dk[1] - Z * 186];
    return { s: s, dy: 0, go: d.each(7, function (n, mv) {
      if (n === 2 && mv) k.fly('w5', mv, [[0, IN, 0], [200, IN, 1, E], [1300, [0, 0], 1]]); else k.fly('w5', false, [[0, [0, 0], 1]]);
      if (n === 5 && mv) { var u = L(5, '@different', 0); k.fly('v5', mv, [[0, IN, 0], [u, IN, 0], [u + 100, IN, 1, E], [u + 1000, [0, 0], 1]]); } else k.fly('v5', false, [[0, [0, 0], 1]]);
      if (n === 4 && mv) { var g = L(4, '@gives', 0); k.morph('p6', mv, [[0, [0, 0], 1, 1], [g + 200, [0, 0], 1, 1, E], [g + 1000, HOME, Z, 1], [g + 1100, HOME, Z, 0]]); } else if (n === 5 && mv) { var h = L(5, '@takes', 0); k.morph('p6', mv, [[0, HOME, Z, 0], [h, HOME, Z, 0], [h + 100, HOME, Z, 1, E], [h + 900, [0, 0], 1, 1]]); } else k.morph('p6', false, [[0, [0, 0], 1, n === 4 ? 0 : 1]]);
      I.passTime('p6', WB, n === 4 && mv, n > 4 ? 1 : 1, n === 4 ? [[L(4, '@gives', 0), .1, 900]] : []); I.passTime('p7', WB, n === 6 && mv, .5, n === 6 ? [[L(6, '@until', 0), 0, Math.max(500, L(6, '@itself', 0) - L(6, '@until', 0))]] : []); }) };
  };
})();
