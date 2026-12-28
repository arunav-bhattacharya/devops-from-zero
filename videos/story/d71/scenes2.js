/* Steps 5 and 6: the comparison, one time. A baker, the rolls that are gone by ten, and a holiday. The numbers of the rolls are an example. */
(function () {
  var k = KIT, S = k.S, t = k.work, D = k.NM, part = k.part, label = k.label, text = k.text, L = k.when, KP = t.KP, P = D.P, E = D.E, big = D.big, mid = D.mid, A = D.BAKE.at;
  var X = 742, WD = 422, day = function (s, o, kind) { return P(D.cal(X + 78, 178, 148, s, kind), o); };
  var gone = function (n, o) { return P(big(X, 334, n, 58, '#1F2A44', 'start') + text(X + k.tw2(String(n), 58, 700) + 18, 332, 'rolls are gone by ten', { s: 'font-size:25px;font-weight:650' }), o); };

  S[5] = function () {
    var s = D.BAKE.room({ on: 0, now: ['1@baker'] }) + D.BAKE.baker('b5', -8, 2, { on: 0 }) + D.BAKE.front({ on: 0 }) + P(label(A(52, -18)[0], A(52, -18)[1], 'The baker'), { on: 0 });
    s += P(D.sheet(X - 24, 90, WD + 44, 408), { on: 0 }) + D.time(X + 200, 140, '10:00', { on: 0, now: ['5@time'] }, 1.3);
    s += day('Saturday', { on: 1, off: '2@tuesday', wait: 0 }) + day('Tuesday', { on: 2, off: '3@today', wait: '@tuesday' }) + day('Today', { on: 3, off: 5, wait: '@today' }) + day('Saturday', { on: 5, wait: 0 });
    s += gone(80, { on: 1, off: '2@forty', wait: '@eighty' }) + gone(40, { on: 2, off: 5, wait: '@forty' });
    s += P(D.rolls(X - 4, 364, 80, { on: 0 }), { on: 0 }).replace(/#D9A864/g, '#F6F1E8').replace(/#9A6F3A/g, '#D3C6B0') + D.rolls(X - 4, 364, 80, { on: 1, off: '2@forty', wait: '@eighty' }) + D.rolls(X - 4, 364, 40, { on: 2, wait: '@forty', off: 5 }) + D.rolls(X - 4, 364, 80, { on: 5, wait: 0 }) + gone(80, { on: 5, wait: 0 });
    s += D.words(X - 24, 516, WD + 44, 124, ['Good or bad?'], { on: 3, off: 4, wait: '@good' }, 'blue', 30);
    [['Tuesday', 'As usual', 'good', '@usual', X - 24], ['Saturday', 'Wrong', 'bad', '@wrong', X + 219]].forEach(function (q) { s += P(D.panel(q[4], 516, 223, 124, q[2]) + D.cal(q[4] + 54, 582, 78, '', q[2] === 'bad' ? 'red' : '') + text(q[4] + 104, 568, q[0], { s: 'font-weight:650' }) + text(q[4] + 104, 606, q[1], { s: 'font-weight:700;fill:' + D.KIND[q[2]][2] }), { on: 4, off: 5, wait: q[3] }); });
    s += [0, 1, 2, 3].map(function (i) { return P(D.cal(X + 32 + i * 118, 584, 106, 'Saturday'), { on: 5, wait: L(5, '@only', 0) + i * 200 }); }).join('');
    return { s: s, dy: 0, go: D.each(5, function () { k.fly('b5', false, [[0, [0, 0], 1]]); }) };
  };

  S[6] = function () {
    var s = D.BAKE.room({ on: 0, now: ['2@door'] }) + D.BAKE.baker('b6', -8, 2, { on: 0 }) + D.BAKE.front({ on: 0 }) + P(label(A(52, -18)[0], A(52, -18)[1], 'The baker'), { on: 0, off: '2@goes' });
    s += P(D.sheet(X - 24, 90, WD + 44, 408), { on: 0, off: '4@script' }) + D.time(X + 200, 140, '10:00', { on: 0, off: '4@script' }, 1.3) + day('Saturday', { on: 0, off: '3@public' }) + day('Holiday', { on: 3, off: '4@script', wait: '@public' }, 'red');
    s += gone(80, { on: 0, off: '1@seven' }) + D.rolls(X - 4, 364, 80, { on: 0, off: '1@seven' }) + gone(77, { on: 1, off: '2@forty', wait: '@seventy' }) + D.rolls(X - 4, 364, 77, { on: 1, off: '2@forty', wait: '@seventy' }) + gone(40, { on: 2, off: '4@script', wait: '@forty' }) + D.rolls(X - 4, 364, 40, { on: 2, off: '4@script', wait: '@forty' });
    s = s.replace(/1@seven'/g, "1@seventy'");
    s += D.words(X - 24, 516, WD + 44, 124, ['Three rolls less', 'This means nothing'], { on: 1, off: 2, wait: '@nothing' }, 'good', 27) + D.words(X - 24, 516, WD + 44, 124, ['Forty rolls less', 'This is far away'], { on: 2, off: 3, wait: '@far' }, 'bad', 27);
    s += P(D.street(X - 24, 512, WD + 44, 130), { on: 3, off: '4@script', wait: '@street' });
    // the script, and the two things that Nina needs
    s += part(D.sheet(X - 24, 90, WD + 44, 258) + k.logo('python', X + 24, 134, 44) + text(X + 58, 143, 'The script', { s: 'font-size:27px;font-weight:700' }) + [80, 80, 77, 40].map(function (v, i) { return big(X + 58 + i * 102, 230, v, 38); }).join('') + mid(X + WD / 2 - 2, 272, 'It knows only old numbers', 'font-weight:650') + mid(X + WD / 2 - 2, 312, 'No window, no calendar', D.RED), KP({ on: 4, now: ['4@numbers'], wait: '@script' }));
    s += P(D.sheet(X - 24, 374, WD + 44, 266) + text(X, 418, 'Nina needs two things', { s: 'font-size:25px;font-weight:700' }) + D.panel(X, 440, WD - 4, 78, 'grey') + D.panel(X, 538, WD - 4, 78, 'grey') + big(X + 34, 492, '1', 34) + big(X + 34, 590, '2', 34), { on: 5, wait: '@two' });
    s += P(D.panel(X, 440, WD - 4, 78, 'blue') + big(X + 34, 492, '1', 34, '#24478A') + text(X + 68, 488, 'What is usual?', { s: 'font-size:26px;font-weight:700;fill:#24478A' }), { on: 6, wait: '@usual' }) + P(D.panel(X, 538, WD - 4, 78, 'blue') + big(X + 34, 590, '2', 34, '#24478A') + text(X + 68, 586, 'How far is still normal?', { s: 'font-size:26px;font-weight:700;fill:#24478A' }), { on: 6, wait: '@far' });
    return { s: s, dy: 0, go: D.each(6, function (n, mv) { var a = A(-8, 2), b = A(66, 40), c = [b[0] - a[0], b[1] - a[1]]; if (n === 2 && mv) { var w = L(2, '@goes', 0); k.fly('b6', mv, [[0, [0, 0], 1], [w, [0, 0], 1, E], [w + 1100, c, 1]]); } else k.fly('b6', false, [[0, n < 2 ? [0, 0] : c, 1]]); }) };
  };
})();
