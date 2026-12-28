/* Steps 4 and 5, the comparison: a detective and a wall of photos of one evening, first with no thread, then with threads that lead to one person. One place on the wall has no photo. */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, text = k.text, L = k.when, KP = t.KP, B = t.B, C = k.COL, V = k.wall, BLUE = '#2F6FD8', GR = '#3F8F5F', X = 800;
  var ask = function (c, r, o) { var p = V.mid(c, r); return part('<g class="own"><circle cx="' + p[0] + '" cy="' + p[1] + '" r="17" fill="#fff" stroke="#B4553F" stroke-width="2.600"/><text x="' + p[0] + '" y="' + (p[1] + 8) + '" text-anchor="middle" style="font-size:23px;font-weight:700;fill:#8E3A26">?</text></g>', KP(Object.assign({ now: [] }, o))); };

  S[4] = function () {
    var s = V.room({ on: 0, now: ['1@wall', '5@wall'] }) + V.man({ on: 0, now: ['1@detective'] }), i;
    for (i = 0; i < 8; i++) s += V.frame(i, 0, BLUE, { on: 2, off: 3, wait: L(2, '@each', 0) + i * 130 }, 0, 3) + V.frame(i, 1, BLUE, { on: 2, off: 3, wait: L(2, '@each', 0) + 300 + i * 130 }, 0, 3) + (i === V.NO[0] ? '' : V.frame(i, 2, BLUE, { on: 2, off: 3, wait: L(2, '@each', 0) + 600 + i * 130 }, 0, 3));
    s += V.frame(2, 0, BLUE, { on: 3, off: 5, wait: '@one' }, 0, 6);
    s += k.duo(X, 150, 384, 'A wall full of photos', 'Who began it?', { on: 1, off: '3@one', now: ['1@wall'], wait: '@photos' }, C.BLUE[1], {}, { on: 1, off: '3@one', wait: '@photos+500' });
    s += k.duo(X, 276, 384, 'All from one evening', 'And each one is real', { on: 2, off: '3@one', now: ['2@same'], wait: '@same' }, C.BLUE[1], {}, { on: 2, off: '3@one', wait: '@real' });
    s += k.bigPhoto(X, 120, 'A man near a shop', { on: 3, off: '4@two', now: ['3@one'], wait: '@one' }, { shop: 1, c: '#A8604F' }) + k.bigPhoto(X, 120, 'Two strangers, one shop', { on: 4, off: 5, now: ['4@two'], wait: '@two' }, { shop: 1, two: 1, c: '#A8604F' });
    s += k.duo(X, 420, 384, 'One photo alone', 'It does not say who began', { on: 3, off: 4, now: [], wait: '@say' }, '#C07F6E') + k.duo(X, 420, 384, 'The same evening', 'This is no proof', { on: 4, off: 5, now: ['4@proof'], wait: '@same' }, '#C07F6E', {}, { on: 4, off: 5, wait: '@proof' });
    [[0, 1], [2, 0], [3, 2], [5, 1], [6, 0], [7, 2]].forEach(function (q, j) { s += ask(q[0], q[1], { on: 5, wait: L(5, '@still', 0) + j * 170 }); });
    s += k.duo(X, 212, 384, 'The wall is full', 'Photos in each row', { on: 5, now: ['5@full'], wait: 0 }, C.BLUE[1]) + k.duo(X, 338, 384, 'Who is the first to ask?', 'Nobody knows', { on: 5, now: ['5@ask'], wait: '@who' }, '#C07F6E');
    return { s: s, dy: 0 };
  };

  // the net: five ways that end at the same photo (6, 2). The light runs along the first one
  var MAIN = [[1, 0], [2, 1], [4, 0], [5, 1], [6, 2]], NET = [[[0, 1], [2, 1]], [[1, 2], [2, 1]], [[3, 1], [4, 0]], [[6, 0], [5, 1]], [[7, 1], [6, 2]]];
  S[5] = function () {
    var s = V.room({ on: 0, now: [] }) + V.man({ on: 0, now: ['1@detective'] }), i, q;
    for (i = 0; i < 4; i++) s += V.thread([MAIN[i], MAIN[i + 1]], { on: 1, wait: L(1, '@joins', 0) + i * 320 }, BLUE, 5);
    NET.forEach(function (n, j) { s += V.thread(n, { on: 1, wait: L(1, '@threads', 0) + 500 + j * 160 }, '#6E93D6', 3.4); });
    s += V.frame(MAIN[0][0], MAIN[0][1], BLUE, { on: 2, wait: '@follows' }) + V.frame(6, 2, GR, { on: 2, wait: '@end' }, 0, 7) + k.dot('lt5', '#E08A2E');
    s += k.duo(X, 150, 384, 'A thread', 'This person met that person', { on: 1, off: 4, now: ['1@threads'], wait: '@threads' }, BLUE, {}, { on: 1, off: 4, wait: '@this' });
    s += k.duo(X, 276, 384, 'Follow the threads', 'From photo to photo', { on: 2, off: 4, now: ['2@follows'], wait: '@follows' }, BLUE, {}, { on: 2, off: 4, wait: '@photo' });
    s += k.duo(X, 402, 384, 'All ways end here', 'Ask this person first', { on: 2, off: 4, now: ['3@person'], wait: '@end' }, '#7FA487', {}, { on: 3, off: 4, wait: '@person' });
    [['Photos', 'Signals', 4, '@photos', '@signals'], ['Threads', 'The map', 4, '@threads', '@map']].forEach(function (r, j) { var y = 150 + j * 126; s += part(k.hlr(X, y, 384, 94) + '<rect class="sheet" x="' + X + '" y="' + y + '" width="384" height="94" rx="10"/>' + text(X + 24, y + 56, r[0], B), KP({ on: r[2], now: [r[2] + r[3]], wait: r[3] })) + t.ar('M' + (X + 140) + ',' + (y + 47) + ' h42', [X + 194, y + 47], { on: r[2], now: [], wait: r[4] }) + part(text(X + 212, y + 56, r[1], { s: 'font-size:26px;font-weight:700;fill:#2457B0' }), KP({ on: r[2], wait: r[4] })); });
    s += part(k.known('dynatrace', X + 40, 122, 40) + text(X + 70, 131, 'Dynatrace, with software', B), KP({ on: 4, now: [], wait: '@dynatrace' }));
    var a = V.pin(3, 1), b = V.mid(V.NO[0], V.NO[1]);
    s += V.frame(V.NO[0], V.NO[1], '#8E4636', { on: 5, wait: '@no' }, 1, 3) + part('<path class="own" d="M' + a.join(',') + ' L' + b.join(',') + '" fill="none" stroke="#B4553F" stroke-width="4" stroke-dasharray="9 8" stroke-linecap="round"/>', KP({ on: 5, now: [], wait: '@thread' }));
    s += k.duo(X, 418, 384, 'No camera, no photo', 'The thread ends too early', { on: 5, now: ['5@camera'], wait: '@camera' }, '#C07F6E', {}, { on: 5, wait: '@ends' });
    return { s: s, dy: 0, go: k.ev(5, function (n, mv) { if (n === 2 && mv) k.along('lt5', V.way(MAIN), mv, L(2, '@follows', 0), 2600); else k.see('lt5', 0); }) };
  };
})();
