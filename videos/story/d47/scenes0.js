/* Step 1, the opening in three parts: Miriam in the waiting room, the booking page on her phone, and behind the scene a player piano. Its paper roll is the files, its keys are the running system.
   A hand holds the key "new" down, but the roll has only a hole for "old". On Monday the roll turns on, the hand is gone, and the old note comes back. At the title the roll has a hole for "new", in green. */
(function () {
  var k = KIT, S = k.S, t = k.studio, sc, OK = '#2F7D55', R = k.piano, O = k.gitops;
  var panel = function (B, T) {
    var d = T.d, x = B.x, y = B.y + 92, tint = { old: '#BFD0EE', bad: d.c.red, hand: d.c.deep, ok: OK };
    var key = function (id, i, fill) { return T.g(id, T.svg(R.keyD(x, y, i, fill, 1)), x + R.cx(i), y + 360); };
    var name = function (i, s) { return T.row(x + R.cx(i) - 40, y + 276, 29, s, 21, { b: 2, w: 80, al: 'center' }); };
    var paper = '<div class="a" style="left:' + (x + R.RX) + 'px;top:' + (y + R.RY) + 'px;width:' + R.RW + 'px;height:' + R.RH + 'px;overflow:hidden;background:#fff"><div class="a" style="left:' + -(x + R.RX) + 'px;top:' + -(y + R.RY) + 'px;width:1280px;height:720px">'
      + T.g('pp', T.svg(R.dots(x, y)), x, y) + T.g('ho', T.svg(R.hole(x, y, R.OLD, '#46536E', -200))) + T.g('hr', T.svg(R.hole(x, y, R.OLD, d.c.red, -200))) + T.g('hn', T.svg(R.hole(x, y, R.NEW, OK, -200))) + '</div></div>';
    return T.top('h0', '', 'The roll moves the keys') + T.top('h1', '', 'Held only by hand', T.CLAY) + T.top('h2', '', 'The old note again', T.CLAY) + T.top('h3', '', 'Now the roll has it', OK)
      + T.svg(R.body(x, y)) + T.row(x, y + 22, 40, 'Paper roll: the files', 24, { b: 2, w: 452, al: 'center' }) + paper + T.svg(R.top(x, y))
      + T.svg([0, 1, 2, 3, 4, 5, 6, 7].map(function (i) { return R.keyD(x, y, i); }).join(''))
      + key('ko', R.OLD, tint.old) + key('kh', R.NEW, tint.hand) + key('kb', R.OLD, tint.bad) + key('kg', R.NEW, tint.ok) + T.svg(R.blacks(x, y)) + name(R.OLD, 'old') + name(R.NEW, 'new')
      + T.row(x + 34, y + 448, 58, 'Keys: the running system', 24, { b: 2, w: 384, al: 'center' })
      + T.g('ha', T.svg(O.handD(x + R.cx(R.NEW), y + 346) + T.box(x + 334, y + 386, 84, 36, 9, '#fff', 1.4)) + T.row(x + 334, y + 386, 36, 'Friday', 21, { b: 2, w: 84, al: 'center' }), x + R.cx(R.NEW), y + 400)
      + T.g('mo', T.svg(T.box(x + 58, y + 386, 98, 36, 9, '#fff', 1.4)) + T.row(x + 58, y + 386, 36, 'Monday', 21, { b: 2, c: T.CLAY, w: 98, al: 'center' }), x + 107, y + 404)
      + T.g('tk', T.svg(T.tick(x + R.cx(R.NEW), y + 398, 19)), x + R.cx(R.NEW), y + 398);
  };
  var body = function (b, T) {
    var x = b.x, y = b.y, w = b.w;
    return T.t(x, y + 6, 'Next visit', 27, { b: 2 }) + T.line('p1', x, y + 62, w, 'Doctor', 'Eye doctor') + T.line('p2', x, y + 120, w, 'For', 'Miriam') + T.btn('bt', x, y + 192, w, 'Book')
      + T.g('nt', T.svg(T.dash(x, y + 268, w, 84, 12)) + T.row(x, y + 268, 84, 'Choose a time', 21, { c: T.MUT, w: w, al: 'center' })) + T.note('er', x, y + 268, w, ['Page error:', 'no calendar'], 'bad');
  };
  sc = k.scr({ id: 'o1', open: 1, pair: 'cu5-waiting', clean: 1, tag: 'Miriam, patient', app: 'Clinic Booking', icon: function (x, y) { return k.known('clinic', x, y, 34); }, field: false, sad: [1, '@error'], three: [2, '@page'], off: [6, '@gitops'], ray: [1, '@sits'],
    cue: { want: ['Visit booked', [1, '@visit']], got: ['Page error', [1, '@error']] }, panel: panel, body: body });
  ['p1', 'p2', 'bt'].forEach(function (q) { sc.play(q, {}, []); }); sc.play('nt', {}, [[1, '@error', { o: 0 }, 160]]); sc.play('er', { o: 0 }, [[1, '@error', { o: 1 }, 220, -120]]);
  [[null, [2, '@hand'], 'h0'], [[2, '@hand'], [4, '@old'], 'h1'], [[4, '@old'], [6, '@gitops'], 'h2'], [[6, '@git'], null, 'h3']].forEach(function (q) { sc.play(q[2], q[0] ? { o: 0 } : {}, (q[0] ? [[q[0][0], q[0][1], { o: 1 }, 260, -180]] : []).concat(q[1] ? [[q[1][0], q[1][1], { o: 0 }, 180]] : [])); });
  // the hand comes, and the old key goes up; on Monday the roll turns on, the hand is gone
  sc.play('ha', { y: 60, o: 0 }, [[2, '@hand', { y: 0, o: 1 }, 420, 200], [4, '@colleague', { y: 60, o: 0 }, 420]]); sc.play('ko', {}, [[2, '@hand', { o: 0 }, 160, -160]]); sc.play('kh', { o: 0 }, [[2, '@hand', { o: 1 }, 140, -200], [4, '@colleague', { o: 0 }, 140, -200]]);
  sc.play('pp', {}, [[4, '@version', { y: 84 }, 1500]]); sc.play('mo', { o: 0 }, [[4, '@monday', { o: 1 }, 260], [6, '@gitops', { o: 0 }, 160]]);
  sc.play('kb', { o: 0 }, [[4, '@old', { o: 1 }, 140], [6, '@gitops', { o: 0 }, 160]]); sc.play('ho', {}, [[4, '@old', { o: 0 }, 140], [6, '@gitops', { o: 0 }, 60]]); sc.play('hr', { o: 0 }, [[4, '@old', { o: 1 }, 140], [6, '@gitops', { o: 0 }, 160]]);
  sc.play('hn', { o: 0 }, [[6, '@git', { o: 1 }, 260, -160]]); sc.play('kg', { o: 0 }, [[6, '@git', { o: 1 }, 260, -300]]); sc.play('tk', { s: .4, o: 0 }, [[6, '@program', { s: 1, o: 1 }, 300]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 86, ['GitOps with', 'Argo CD'], ['Git holds what must run,', 'and a program keeps it so'], { on: 6, wait: '@gitops+800' }, '@holds+700', 88) + t.promise(92, 420, [['Let Argo CD follow Git', '@follows'], ['Change something by hand', '@manual'], ['Go back safely', '@back']], 7) };
  };
})();
