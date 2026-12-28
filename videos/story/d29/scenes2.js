/* Steps 4 and 5: the kitchen, one time. A cake and a pie, two kinds of butter, and a refrigerator with room for one. */
(function () {
  var k = KIT, S = k.S, H = k.kit29, V = k.v29, t = k.work, part = k.part, text = k.text, label = k.label, KP = t.KP, B = t.B, L = k.when, E = 'cubic-bezier(.45,0,.2,1)', X = 740, W = 444, ck = H.at(-20, 14), hp = H.at(64, 14);

  S[4] = function () {
    var s = H.room({ on: 0, now: [] }) + H.board({ on: 0, now: [] }) + H.cook({ on: 0, now: ['1@dinner'] }, { pose: 'type' }) + H.table({ on: 0, now: [] });
    s += H.on('D29Cake', -20, 1.35, { on: 1, wait: '@cake', now: [] }) + H.on('D29Pie', 20, 1.35, { on: 1, wait: '@pie', now: [] });
    s += part(label(ck[0] - 172, ck[1] - 52, 'The cook', [ck[0] - 112, ck[1] - 52]), KP({ on: 0, now: [] }));
    // the two recipes
    [['Cake', 'D29Cake', 'old', 'The old kind', 'Soft', 3, '@cake', '@soft', '#C98A5E'], ['Pie', 'D29Pie', 'new', 'The new kind', 'Hard', 4, '@pie', '@hard', '#A64B45']].forEach(function (q, i) {
      var y = 104 + i * 272, lit = [q[5] + q[6]];
      s += V.sheet(X, y, W, 250, text(X + 28, y + 44, 'Recipe: ' + q[0].toLowerCase(), { s: 'font-size:28px;font-weight:650' }) + '<path class="own" d="M' + (X + 28) + ',' + (y + 62) + ' H' + (X + W - 28) + '" stroke="#C6D1E4" stroke-width="1.6"/>', { on: 1, wait: q[6], now: ['1' + q[6]].concat(lit) });
      s += H.pic(q[1], X + 112, y + 180, 2.5, { on: 1, wait: q[6], now: [] });
      s += V.hole(X + 214, y + 84, 202, 142, '', { on: 2, off: q[5] + '@kind', now: [], wait: '@butter' }) + t.txt(X + 315, y + 164, 'Butter', { on: 2, off: q[5] + '@kind', wait: '@butter' }, { a: 'middle', c: 'k' });
      s += H.pic('D29Butter', X + 315, y + 146, 1.9, { on: q[5], wait: '@kind', now: [] }, { kind: q[2] }) + t.txt(X + 315, y + 194, q[3], { on: q[5], wait: '@kind' }, { a: 'middle', s: B.s }) + t.txt(X + 315, y + 226, q[4], { on: q[5], wait: q[7] }, { a: 'middle', c: 'k' });
      s += t.ok(X + W - 34, y + 34, { on: 5, wait: '@good+' + i * 200 });
    });
    return { s: s, dy: 0 };
  };

  S[5] = function () {
    var s = H.room({ on: 0, now: [] }) + H.board({ on: 0, now: [] }), z = 2.75, fx = X + 262, fy = 494;
    s += H.cook({ on: 0, off: '4@cook', now: [] }, { pose: 'type' }) + H.cook({ on: 4, wait: '@cook', now: ['4@cook'] }, { pose: 'raise' }) + H.helper('h5', { on: 2, wait: 0, now: ['2@helper'] }) + H.table({ on: 0, now: [] });
    s += H.on('D29Pie', 20, 1.35, { on: 3, wait: '@pie', now: ['3@good'] }) + H.on('D29Cake', -20, 1.35, { on: 3, wait: '@cake', now: ['3@flat'] }, { flat: 1 });
    s += part(label(ck[0] - 172, ck[1] - 52, 'The cook', [ck[0] - 112, ck[1] - 52]), KP({ on: 0, now: ['4@cook'] })) + part(label(hp[0], hp[1] + 44, 'The helper'), KP({ on: 2, now: ['2@helper'], wait: '@helper' }));
    s += part(k.bubble(ck[0] + 84, ck[1] - 188, 'The butter is wrong!', ck[0] - 4), KP({ on: 4, wait: '@tastes', now: [] }));
    // the refrigerator from near, with one place
    s += t.tag('Pie: good', 340, 528, { on: 3, wait: '@good', now: [] }) + t.tag('Cake: flat', 225, 478, { on: 3, wait: '@flat', now: [] });
    s += V.sheet(X, 104, W, 522, text(X + 28, 146, 'Room for one kind', { s: 'font-size:28px;font-weight:650' }), { on: 0, off: 5, now: [] });
    s += H.pic('D29Fridge', fx, fy, z, { on: 0, off: 5, now: [] }) + H.pic('D29Slot', fx, fy, z, { on: 1, off: 5, wait: '@room', now: [] });
    var by = PRO.Q(0, 0, 0, -13, 0), bx = fx + by[0] * z, ty = fy + by[1] * z - 41.500 * z;
    s += H.pic('D29Butter', bx, ty, 1.2, { on: 0, off: 5, now: [] }, { kind: 'old' }, 'o5') + H.pic('D29Butter', bx, ty, 1.2, { on: 2, off: 5, now: [] }, { kind: 'new' }, 'n5');
    s += t.txt(X + W / 2, 602, 'Butter: the old kind', { on: 1, off: '2@always', wait: '@kind' }, { a: 'middle', s: B.s }) + t.txt(X + W / 2, 602, 'Butter: the new kind', { on: 2, off: 5, wait: '@newest' }, { a: 'middle', s: B.s });
    // Gradle, with two numbers
    s += V.sheet(X, 104, W, 522, k.known('gradle', X + 50, 156, 54) + text(X + 92, 165, 'Gradle', { s: 'font-size:28px;font-weight:650' }), { on: 5, now: [], wait: 0 }) + t.txt(X + W - 28, 165, 'It tastes nothing', { on: 5, wait: '@tastes' }, { a: 'end', c: 'k' });
    s += V.big(X + 28, 214, W - 56, 'PDFBox', '2.0.35', { on: 5, wait: '@compares', now: [] }, 'pale') + V.big(X + 28, 330, W - 56, 'PDFBox', '3.0.5', { on: 5, wait: '@compares+250', now: ['5@numbers'] }, 'hot') + t.txt(X + W / 2, 430, 'The higher number wins', { on: 5, wait: '@numbers' }, { a: 'middle', s: B.s });
    s += V.hole(X + 28, 474, W - 56, 118, 'Who finds the fault?', { on: 5, wait: '@something', now: ['5@fault'] });
    return { s: s, dy: 0, go: V.each(5, function (n, mv) {
      if (n === 2 && mv) { var u = L(2, '@always', 0), g = Math.max(L(2, '@helper', 0) - 300, 0); k.fly('h5', mv, [[0, [150, 60], 0], [g, [150, 60], 0], [g + 120, [150, 60], 1, E], [g + 1000, [0, 0], 1]]);
        k.fly('o5', mv, [[0, [0, 0], 1], [u, [0, 0], 1, E], [u + 420, [90, 10], 0]]); k.fly('n5', mv, [[0, [-150, 60], 0], [u + 420, [-150, 60], 0], [u + 520, [-150, 60], 1, E], [u + 1150, [0, 0], 1]]); }
      else { k.see('h5', n > 1); k.see('o5', n < 2); k.see('n5', n > 1); } }) };
  };
})();
