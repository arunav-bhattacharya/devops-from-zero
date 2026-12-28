/* Step 1, the opening: Tom at his desk at home, the terminal on his laptop, and behind the scene a railway from above. The wagon of Nina stands before the station; the push with force puts the wagon of Tom there and hers beside the track. At the title both stand on one track, in green. */
(function () {
  var k = KIT, S = k.S, t = k.studio, sc, OK = '#2F7D55';
  var panel = function (B, T) {
    var d = T.d, x0 = B.x, y0 = B.y + 92, W = 345, xm = x0 + 172, xs = x0 + 56, w = 108, h = 104, y1 = y0 + 98, end = B.y + 628, s = '';
    var wg = function (x, y, st) { return T.svg(k.wagon(d, x, y, w, h, st)); }, wt = function (x, y, a, z) { return T.row(x, y, 34, a, z, { b: z > 22 ? 2 : 1, w: w, al: 'center' }); };
    s += T.top('h0', '', 'The shared branch') + T.top('h1', '', 'Two days of work: away', T.CLAY) + T.top('h2', '', 'Look first, then push', OK);
    s += T.svg(k.rails(d, xm, xs, y0 + 70, end, B.y + 420, B.y + 520) + d.box(x0 + 52, y0, 240, 72, 10, d.c.mid, 2)) + T.row(x0 + 52, y0 + 6, 32, 'Station', 21, { b: 1, w: 240, al: 'center' }) + T.row(x0 + 52, y0 + 34, 32, 'shared branch', 23, { b: 2, w: 240, al: 'center' });
    s += T.g('nn', wg(xm - w / 2, y1, 0) + T.g('nr', wg(xm - w / 2, y1, 'bad')) + T.g('ng', wg(xm - w / 2, y1, 'ok')) + wt(xm - w / 2, y1 + 22, 'Nina', 25) + wt(xm - w / 2, y1 + 51, '2 days', 21));
    s += T.g('tt', wg(xs - w / 2, end - h, 0) + T.g('tg', wg(xs - w / 2, end - h, 'ok')) + wt(xs - w / 2, end - h + 22, 'Tom', 25) + T.g('tf', wt(xs - w / 2, end - h + 51, 'force', 21)) + T.g('tp', wt(xs - w / 2, end - h + 51, 'push', 21)));
    s += T.g('lk', T.svg('<circle cx="' + (x0 + 276) + '" cy="' + (B.y + 478) + '" r="38" fill="#fff" stroke="' + d.c.ok + '" stroke-width="2"/>' + d.lock(x0 + 276, B.y + 474, 1.25, d.c.ok)) + T.row(x0 + 216, B.y + 522, 30, 'lease', 23, { b: 2, c: OK, w: 120, al: 'center' }));
    return s;
  };
  var body = function (b, T) {
    var x = b.x, y = b.y, w = b.w, D = T.dark, s = '';
    s += T.ttl('w0', b, 'Terminal', { dark: 1 }) + T.ttl('w1', b, 'Bookshop', { dark: 1 }) + T.ttl('w2', b, 'Terminal', { dark: 1 });
    s += T.cmd('a0', x, y, 'git push', { b: 1, c: '#fff' }) + T.cmd('a1', x, y + 34, '! [rejected]', { c: D.bad }) + T.cmd('a2', x, y + 66, '  (fetch first)', { c: D.bad });
    s += T.cmd('b0', x, y + 114, 'git push --force', { b: 1, c: '#fff' }) + T.cmd('b1', x, y + 148, '+ (forced update)');
    s += T.cmd('c0', x, y + 196, 'python3 -m unittest', { b: 1, c: '#fff' }) + T.cmd('c1', x, y + 230, 'Ran 2 tests') + T.cmd('c2', x, y + 262, 'OK', { c: D.ok, b: 1 });
    s += T.card2('live', x, y + 318, w, 'Noon', 'Gift cards are live', 'ok');
    s += T.g('sh', T.t(x, y, 'Gift card BOOK-20', 21, { b: 1, c: '#fff' })) + T.card2('p1', x, y + 44, w, 'First payment', '€20 paid') + T.card2('p2', x, y + 136, w, 'Second payment', '€20 paid again', 'bad') + T.card2('ls', x, y + 228, w, 'The shop loses', '€20', 'bad');
    s += T.g('rh', T.t(x, y, 'The work of Nina', 21, { b: 1, c: '#fff' })) + T.card2('r1', x, y + 44, w, 'The rule', 'One card, one pay' + 'ment') + T.did('r2', x, y + 144, 'Not on the branch now', { bad: 1 }) + T.card2('r3', x, y + 196, w, 'Her test', 'Away too', 'bad') + T.did('r4', x, y + 292, '2 tests: nothing is red', { ok: 1 }) + T.did('r5', x, y + 330, 'Nina is free today', {});
    return s;
  };
  sc = k.scr({ id: 'g1', open: 1, pair: 'tom-office', clean: 1, dark: 1, tag: 'Tom, developer', title: ' ', sad: [3, '@two'], three: [4, '@colleague'], off: [7, '@safe'], ray: [1, '@refuses'], x: 420, wide: 330, panelWidth: 345, shift: { x: 96 }, fade: 560,
    cue: { want: ['A card works once', [4, '@one']], got: ['The card pays twice', [3, '@two']] }, panel: panel, body: body });
  var one = function (id, on, off) { sc.play(id, on ? { o: 0 } : {}, (on ? [[on[0], on[1], { o: 1 }, 260, on[2] || 0]] : []).concat(off ? [[off[0], off[1], { o: 0 }, 180, off[2] || 0]] : [])); }, C3 = [3, '@customer', 160];
  one('a0', 0, C3); one('a1', [1, '@refuses'], C3); one('a2', [1, '@refuses', -200], C3); one('b0', [1, '@force'], C3); one('b1', [1, '@takes'], C3); one('c0', [2, '@tests'], C3); one('c1', [2, '@tests', -250], C3); one('c2', [2, '@green'], C3); one('live', [2, '@noon'], C3);
  one('w0', 0, C3); one('w1', [3, '@customer', -60], [4, '@nina', 160]); one('w2', [4, '@nina', -60]);
  var N4 = [4, '@nina', 160]; one('sh', [3, '@customer', -60], N4); one('p1', [3, '@pays'], N4); one('p2', [3, '@two'], N4); one('ls', [3, '@loses'], N4);
  one('rh', [4, '@nina', -60]); one('r1', [4, '@rule']); one('r2', [5, '@away']); one('r3', [6, '@test']); one('r4', [6, '@nothing']); one('r5', [6, '@free']);
  // the railway
  one('h0', 0, [5, '@took']); one('h1', [5, '@took', -200], [6, '@free']); one('h2', [7, '@looks', -200]);
  sc.play('nn', {}, [[5, '@took', { x: 116 }, 620], [7, '@removes', { x: 0 }, 760]]); sc.play('nr', { o: 0 }, [[5, '@took', { o: 1 }, 300, -200], [7, '@removes', { o: 0 }, 260]]); sc.play('ng', { o: 0 }, [[7, '@removes', { o: 1 }, 260]]);
  sc.play('tt', { x: 0, y: 0 }, [[5, '@push', { x: 0, y: -70 }, 420], [5, '@push', { x: 116, y: -200 }, 520, -430], [5, '@took', { x: 116, y: -334 }, 520, -120], [7, '@never', { x: 116, y: -216 }, 620]]); sc.play('tg', { o: 0 }, [[7, '@never', { o: 1 }, 260]]);
  sc.play('tf', {}, [[7, '@never', { o: 0 }, 160]]); sc.play('tp', { o: 0 }, [[7, '@never', { o: 1 }, 200, -170]]);
  sc.play('lk', { o: 0 }, [[7, '@looks', { o: 1 }, 300]]);
  S[1] = function () { return { bare: 1, go: sc.all(8), s: t.light() + sc.html + t.name(84, 86, ['Branches and', 'a safe push'], ['Never remove a commit', 'that you did not see'], { on: 7, wait: '@safe+800' }, '@safe+1300', 78) + t.promise(92, 400, [['Join two branches', '@join'], ['Solve a conflict', '@solve'], ['Push with no damage', '@push']], 8) }; };
})();
