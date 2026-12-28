/* Step 1, the opening in three parts: Ingrid at the counter of the post office, her orders on the phone, and behind the scene three people in a row who pass a full bucket: pay, reserve, email. The third place is empty, and the water falls on the floor.
   At the title a table stands at the third place, with full buckets in a row, and the third person takes one after the other. */
(function () {
  var k = KIT, S = k.S, t = k.studio, sc, OK = '#23614A';
  var panel = function (B, T) {
    var D = T.d, c = D.c, X = [B.x + 74, B.x + 226, B.x + 378], Y = B.y + 190, FL = Y + 330;
    // a person from the front: head, body, legs; the arms reach to both sides
    var man = function (x, fill, st, dash) { var l = function (s) { return dash ? s.replace(/\/>/g, ' stroke-dasharray="9 8"/>') : s; };
      return l(D.shape('M' + (x - 22) + ' ' + (Y + 172) + 'h20v148h-22zM' + (x + 2) + ' ' + (Y + 172) + 'h20l2 148h-22z', dash ? '#fff' : c.mid, 1.6, st) + D.shape('M' + (x - 34) + ' ' + (Y + 62) + 'q0 -22 22 -22h24q22 0 22 22v112h-68z', fill, 1.8, st) + D.disc(x, Y, 31, dash ? '#fff' : '#F4F7FC', 1.8, st)); };
    var arm = function (x, a, z) { return D.line('M' + (x + a * 30) + ' ' + (Y + 66) + 'L' + (x + a * z) + ' ' + (Y + 104), D.c.ink, 11) + D.line('M' + (x + a * 30) + ' ' + (Y + 66) + 'L' + (x + a * z) + ' ' + (Y + 104), '#F4F7FC', 7.5); };
    var bk = function (x, y, z, col) { return D.line('M' + (x - 24 * z) + ' ' + y + 'a' + 24 * z + ' ' + 24 * z + ' 0 0 1 ' + 48 * z + ' 0', c.ink, 2) + D.shape('M' + (x - 27 * z) + ' ' + y + 'h' + 54 * z + 'l' + -7 * z + ' ' + 50 * z + 'h' + -40 * z + 'z', col || '#fff', 1.8) + D.shape('M' + (x - 25.6 * z) + ' ' + (y + 9 * z) + 'h' + 51.2 * z + 'l' + -5.6 * z + ' ' + 40 * z + 'h' + -40 * z + 'z', c.deep, 0); };
    var word = function (id, i, s, col) { return T.g(id, T.row(X[i] - 74, Y - 84, 40, s, 27, { b: 2, w: 148, al: 'center', c: col })); }, s = '';
    s += T.top('h0', '', 'Three jobs, one order') + T.top('h1', '', 'The third place is empty', T.CLAY) + T.top('h2', '', 'In each test: all there') + T.top('h3', '', 'Here the work waits', OK);
    s += T.svg(D.line('M' + B.x + ' ' + FL + 'h452', c.ink, 2));
    s += T.svg(arm(X[0], 1, 60) + arm(X[1], -1, 60) + arm(X[1], 1, 60) + man(X[0], c.blue) + man(X[1], c.blue)) + word('w0', 0, 'pay') + word('w1', 1, 'reserve') + word('w2', 2, 'email') + word('w3', 2, 'email', T.CLAY) + word('w4', 2, 'email', OK);
    s += T.g('m3', T.svg(arm(X[2], -1, 60) + man(X[2], c.blue))) + T.g('b2', T.svg(bk(X[1] + 76, Y + 100, 1)));
    s += T.g('b1', T.svg(bk(X[0] + 76, Y + 100, 1)));
    s += T.g('hole', T.svg(man(X[2], '#fff', c.red, 1))) + T.g('fall', T.svg(D.shape('M' + (X[1] + 56) + ' ' + (Y + 150) + 'q28 60 24 ' + (FL - Y - 156) + 'h34q6 -90 -18 ' + (156 + Y - FL) + 'z', '#7FA6E8', 1.4) + D.shape('M' + (X[1] + 34) + ' ' + (FL + 14) + 'q-6 -16 40 -18h118q46 2 40 18q-6 16 -60 16h-78q-54 0 -60 -16z', c.clay, 2.2, c.red)));
    var TX = X[2] - 74, TY = Y + 196;      // the table with its three buckets
    s += T.g('m4', T.svg(man(X[2], c.green, c.ok))) + T.g('tab', T.svg(D.box(TX + 8, TY + 12, 12, FL - TY - 12, 0, c.green, 1.6, c.ok) + D.box(TX + 128, TY + 12, 12, FL - TY - 12, 0, c.green, 1.6, c.ok) + D.box(TX - 4, TY, 156, 14, 3, c.ok, 1.6)));
    s += [0, 1, 2].map(function (i) { return T.g('q' + i, T.svg(bk(TX + 26 + i * 49, TY - 37, .74)), TX + 26 + i * 49, TY - 20); }).join('');
    return s;
  };
  var body = function (b, T) { var x = b.x, y = b.y + 2, w = b.w;
    return T.t(x, y, 'Your orders', 25, { b: 2 }) + T.g('r1', T.line('o1', x, y + 44, w, '4711&nbsp; tea', '€89.00', { h: 54 }) + T.t(x + 14, y + 102, 'paid, sent: parcel 1', 20.5, { c: T.MUT })) + T.g('r2', T.line('o2', x, y + 144, w, '4712&nbsp; tea', '€89.00', { h: 54 }) + T.t(x + 14, y + 202, 'paid, sent: parcel 2', 20.5, { c: T.MUT })) + T.note('er', x, y + 252, w, ['An error happened.', 'Please try again.'], 'bad') + T.sum('su', x, y + 344, w, 'Paid for one wish', '€178.00', { bad: 1 }); };
  sc = k.scr({ id: 'o80', open: 1, pair: 'cu11-post', clean: 1, tag: 'Ingrid, customer', app: 'Teashop', field: false, sad: [3, '@paid'], three: [4, '@program'], off: [6, '@cure'], ray: [1, '@parcels'], cue: { want: ['One parcel', [1, '@one']], got: ['Two parcels, €178.00', [1, '@two']] }, panel: panel, body: body });
  var one = function (id, on, off) { sc.play(id, on ? { o: 0 } : {}, (on ? [[on[0], on[1], { o: 1 }, 240, on[2] || 0]] : []).concat(off ? [[off[0], off[1], { o: 0 }, 180, off[2] || 0]] : [])); };
  one('r1', [1, '@parcels']); one('r2', [1, '@teashop']); one('er', [2, '@error'], [3, '@worked']); one('su', [3, '@paid']);
  one('h0', 0, [4, '@down']); sc.play('h1', { o: 0 }, [[4, '@down', { o: 1 }, 240], [5, '@test', { o: 0 }, 180], [5, '@nobody', { o: 1 }, 240, -200], [6, '@cure', { o: 0 }, 180]]); one('h2', [5, '@test'], [5, '@nobody']); one('h3', [6, '@queue']); sc.play('w2', {}, [[4, '@down', { o: 0 }, 180], [5, '@test', { o: 1 }, 240, -160], [5, '@nobody', { o: 0 }, 180]]); sc.play('w3', { o: 0 }, [[4, '@down', { o: 1 }, 240, -160], [5, '@test', { o: 0 }, 180], [5, '@nobody', { o: 1 }, 240, -160], [6, '@cure', { o: 0 }, 180]]); one('w4', [6, '@queue']);
  sc.play('m3', {}, [[4, '@down', { o: 0 }, 260], [5, '@test', { o: 1 }, 260], [5, '@nobody', { o: 0 }, 260]]);
  sc.play('hole', { o: 0 }, [[4, '@down', { o: 1 }, 260, -200], [5, '@test', { o: 0 }, 160], [5, '@nobody', { o: 1 }, 260, -200], [6, '@cure', { o: 0 }, 200]]);
  sc.play('fall', { o: 0 }, [[4, '@error', { o: 1 }, 300], [5, '@test', { o: 0 }, 160], [5, '@down', { o: 1 }, 260], [6, '@cure', { o: 0 }, 200]]);
  one('tab', [6, '@place']); [0, 1, 2].forEach(function (i) { sc.play('q' + i, { o: 0, x: -130 }, [[6, '@waits', { o: 1 }, 100, -i * 260], [6, '@waits', { x: 0 }, 420, -i * 260 - 100]].concat(i ? [] : [[7, '@function', { y: -118, x: 23 }, 600]])); }); one('m4', [6, '@somebody']);
  S[1] = function () {
    return { bare: 1, go: sc.all(8), s: t.light() + sc.html + t.name(84, 86, ['Functions', 'and queues'], ['A queue: a place where work', 'waits until somebody can do it'], { on: 6, wait: '@cure+800' }, '@place', 88) + t.promise(92, 430, [['Put a queue behind the order', '@put'], ['Let a function send the email', '@function']], 7) + t.promise(92, 524, [['Get a message twice, with no harm', '@two']], 8) };
  };
})();
