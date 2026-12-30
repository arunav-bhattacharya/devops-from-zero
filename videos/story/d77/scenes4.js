/* Steps 15 and 16: twenty times in a row, and the limit that comes before the test */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, L = k.when, tx = k.tx, T = k.t7, C = T.C, O = T.O, D = k.tokd, INK = '#1F2A44';

  S[15] = function () {
    var s = '', pl = {}, i, X = function (i) { return 128 + i * 53.9; }, Y = 430, U = 48, SLOW = [5, 12], n = 0, m = 18;
    s += part('<path class="own" d="M100,' + Y + ' H1180" stroke="#8794AE" stroke-width="2.600" stroke-linecap="round"/>', O({ on: 1, wait: '@twenty' }));
    s += T.tx(640, 250, 'Which number says: all is well?', 34, { on: 1, off: 2, wait: '@which' }, 'middle', INK, 750);
    for (i = 0; i < 20; i++) { var sl = SLOW.indexOf(i) > -1, to = sl ? m++ : n++, h = (sl ? 6.2 : .2) * U, id = 'p15' + i, c = sl ? '#C06A54' : C.G, w1 = L(1, '@crowd', 0) + i * 50;
      s += part('<g id="' + id + '"><g class="own">' + T.man(0, Y + 40, 58, C.G) + '</g></g>', { cls: 'keep', on: 1, now: [], wait: w1 }) + part('<g id="' + id + 'b"><g class="own">' + (sl ? T.man(0, Y + 40, 58, c) : '') + '<rect x="-17" y="' + (Y - h) + '" width="34" height="' + (h - 1) + '" rx="' + (sl ? 6 : 3) + '" fill="' + (sl ? C.BAD : C.OK) + '"/></g>' + tx(0, Y - h - (sl ? 9 : 6), sl ? '6.2' : '0.2', sl ? 25 : 20, 'middle', 700, sl ? C.BADT : C.OKT) + '</g>', { cls: 'keep', on: 2, now: [], wait: sl ? '@two#2' : '@eighteen' });
      [id, id + 'b'].forEach(function (q) { pl[q] = { start: [X(i), 0], 5: [['@row', [X(to), 0], 900]] }; }); }
    s += part('<path class="own" d="M100,' + (Y - .8 * U) + ' H1180" stroke="' + C.BLUE + '" stroke-width="3.400" stroke-dasharray="11 8"/>', O({ on: 3, off: '5@put', wait: '@average' }));
    s += T.tx(434, 340, 'Average: 0.8 seconds', 28, { on: 3, off: '5@put', wait: '@average' }, 'start', C.BLUE, 750) + part('<g transform="translate(735 331) scale(1.300)">' + k.tick(0, 0) + '</g>', O({ on: 3, off: '4@nobody', wait: '@fine' })) + T.tx(724, 345, '?', 40, { on: 4, off: '5@put', wait: '@nobody' }, 'start', C.BADT, 800);
    s += T.field(96, 524, 1088, 116, { on: 3, off: '5@put', now: [], wait: '@average' }) + T.sum(400, 594, [['18 × 0.2', { on: 3, off: '5@put', wait: '@average' }], ['+', { on: 3, off: '5@put', wait: '@average' }], ['2 × 6.2', { on: 3, off: '5@put', wait: '@average' }], ['= 16', { on: 3, off: '5@put', wait: '@eight' }]], 34) + T.sum(930, 594, [['16 : 20', { on: 3, off: '5@put', wait: '@tenths' }], ['= 0.8 s', { on: 3, off: '5@put', wait: '@tenths' }, C.BLUE]], 34);
    s += T.tx(586, 240, 'Nobody waits 0.8 s', 27, { on: 4, off: '5@put', wait: '@nobody' }, 'middle', C.BADT, 750);
    for (i = 0; i < 20; i++) s += T.tx(X(i), 524, i + 1, i === 18 ? 27 : 22, { on: 5, wait: L(5, '@fast', 0) + i * 30 }, 'middle', i === 18 ? C.BLUE : INK, i === 18 ? 800 : 600);
    s += k.ring(X(18) - 24, 104, 48, 424, 10, { on: 5, off: '8@last', wait: '@number' });
    s += T.one(96, 560, 1088, 'Number 19 of 20: more than 6 seconds', { on: 6, off: '7@nineteen', wait: '@more' }, 'bad', { h: 80, z: 32 });
    s += k.ring(X(19) - 24, 104, 48, 424, 10, { on: 8, wait: '@last' }) + T.one(96, 552, 1088, 'The last one alone: perhaps only bad luck', { on: 8, wait: '@chance' }, 'look', { h: 88, z: 32 }) + T.field(96, 552, 1088, 92, { on: 7, off: '8@chance', now: ['7@p95'], wait: '@nineteen' }) + T.sum(440, 612, [['19 of 20', { on: 7, off: '8@chance', wait: '@nineteen' }], ['=', { on: 7, off: '8@chance', wait: '@same' }], ['95 of 100', { on: 7, off: '8@chance', wait: '@ninety' }]], 38) + T.tx(1010, 616, 'p95', 52, { on: 7, off: '8@chance', wait: '@p95' }, 'middle', C.BLUE, 800);
    return { s: s, dy: 0, go: T.play(8, pl) };
  };

  S[16] = function () {
    var s = '', w = 590, RX = 710, rw = 474, ST = D.s;
    s += T.field(96, 104, 1088, 216, { on: 1, off: 3, wait: '@long' }) + T.tx(640, 178, 'How long may a guest wait?', 36, { on: 1, off: 3, wait: '@long' }, 'middle', INK, 750) + T.tx(640, 264, '3 seconds', 60, { on: 1, off: 3, wait: '@three' }, 'middle', C.BLUE, 750) + k.duo(96, 352, 532, 'Longer', 'People tap again', { on: 2, off: 3, now: ['2@longer'], wait: '@longer' }, C.BAD) + k.duo(652, 352, 532, 'Much shorter', 'Each small delay stops the test', { on: 2, off: 3, now: ['2@shorter'], wait: '@shorter' }, C.BAD);
    s += t.who('cu11', 640, 566, 2.2, { on: 1, off: 2, wait: '@ingrid' }, {}, 0) + T.tx(640, 620, 'Ingrid and the team agree', 25, { on: 1, off: 2, wait: '@agree' }, 'middle', INK, 700);
    s += t.ide(96, 104, w, 72 + 4 * 36 + 8, 'crowd.js', { on: 3, now: ['5@threshold'], wait: 0 }) + T.src(96, 104, w, [[13, '  thresholds: {', { on: 3, wait: 0 }], [14, '    http_req_duration: [' + ST("'p(95)&lt;3000'") + '],', { on: 3, now: ['3@p95'], wait: '@writes' }], [15, '    http_req_failed: [' + ST("'rate&lt;0.01'") + '],', { on: 4, now: ['4@errors'], wait: '@errors' }], [16, '  },', { on: 4, wait: '@errors' }]]);
    s += k.duo(RX, 104, rw, 'The wait', '95 of 100 guests: under 3 seconds', { on: 3, now: ['3@stay'], wait: '@stay' }, C.BLUE) + k.duo(RX, 234, rw, 'The errors', 'Fewer than 1 of 100 requests', { on: 4, now: ['4@fewer'], wait: '@fewer' }, C.BLUE);
    s += T.field(96, 352, 1088, 100, { on: 5, now: ['5@threshold'], wait: '@limit' }, { c: '#E3ECFA', s: C.BLUE }) + T.tx(130, 416, 'Threshold', 40, { on: 5, wait: '@threshold' }, 'start', C.BLUE, 750) + T.tx(360, 414, 'A limit in the test', 27, { on: 5, wait: '@limit' }) + T.tx(1150, 414, 'k6 says yes or no', 27, { on: 5, wait: '@says' }, 'end', INK, 700);
    [['“4 seconds is good”', 'ok', '@person'], ['“4 seconds is bad”', 'bad', '@reason']].forEach(function (q, i) { var x = 96 + i * 556; s += T.field(x, 476, 532, 164, { on: 6, wait: q[2] }) + part('<g class="own">' + T.man(x + 84, 562, 116, i ? '#8E78A8' : '#5E9698') + '</g>', O({ on: 6, wait: q[2] })) + T.tx(x + 160, 548, q[0], 28, { on: 6, wait: q[2] }, 'start', INK, 700) + T.tx(x + 160, 588, 'after the test', 24, { on: 6, wait: q[2] }, 'start', C.MUT); });
    return { s: s, dy: 0 };
  };
})();
