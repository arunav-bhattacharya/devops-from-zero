/* Step 1, the opening: Sam in the dark office. His screen: he starts the deploy, then the list of the night, then the closed shop.
   Behind the scene a lock of a canal, straight from the side: the boat with the alarm waits in front of a gate with the words "only if all is green". At the title the words are "if something failed", the gate goes up, and the boat gets to the phone. */
(function () {
  var k = KIT, S = k.S, t = k.studio, W = k.D.lock, sc, OK = '#2F7D55';
  var panel = function (B, T) {
    var d = T.d, x = B.x + 4, y = B.y + 108, sign = function (id, a, b, fill, st, c) { return T.g(id, T.svg(d.box(x + 100, y - 18, 212, 76, 6, fill, st ? 2.4 : 1.8, st)) + T.row(x + 100, y - 15, 36, a, 24, { b: 2, w: 212, al: 'center', c: c }) + T.row(x + 100, y + 18, 36, b, 24, { b: 2, w: 212, al: 'center', c: c })); };
    var ph = function (id, c, fill) { return T.svg(d.box(x + 285, y + 226, 58, 106, 10, '#24345A', 0) + d.box(x + 290, y + 234, 48, 90, 5, fill, 0) + d.box(x + 306, y + 332, 14, 84, 0, d.c.mid, 1.6) + k.watch.bellD(x + 314, y + 278, 32, c)); };
    return T.top('h0', '', 'The alarm waits') + T.top('h1', '', 'No chance to ring', T.CLAY) + T.top('h2', '', 'The alarm goes out', OK)
      + T.svg(W.back(d, x, y)) + T.g('lf', T.g('l0', T.svg(W.leaf(d, x, y))) + T.g('l1', T.svg(W.leaf(d, x, y, 1))) + T.g('l2', T.svg(W.leaf(d, x, y).replace(/#DCE6F6/g, '#CFE8DF').replace(/#9DB1D3/g, '#8CBF9F')))) + T.svg(W.posts(d, x, y))
      + sign('s0', 'only if', 'all is green', '#FFFFFF') + sign('s1', 'only if', 'all is green', '#DCE6F6', d.c.deep, '#1F3A78') + sign('s2', 'only if', 'all is green', '#F6D5CB', d.c.red, T.CLAY) + sign('s3', 'if something', 'failed', '#CFE8DF', OK, '#1F5B3E')
      + T.svg(d.box(x - 2, y + 150, 124, 50, 8, '#F6D5CB', 1.8, d.c.red) + T.cross(x + 24, y + 175, 13)) + T.row(x + 44, y + 150, 50, 'deploy', 22, { b: 2, c: T.CLAY })
      + T.g('p0', ph('p0', '#8794AE', '#EDF1F8')) + T.g('p1', ph('p1', OK, '#CFE8DF') + T.svg(k.watch.wavesD(x + 314, y + 278, 36, OK)))
      + T.g('bt', T.svg(W.boat(d, x + 4, y)) + T.row(x + 18, y + 359, 38, 'alarm', 23, { b: 2, w: 92, al: 'center' }));
  };
  var body = function (b, T) {
    var x = b.x, y = b.y, w = b.w, D = T.dark, m = function (id, i, v, o) { return T.cmd(id, x, y + 134 + i * 36, v, o); }, tm = function (id, s, moon) { return T.g(id, T.svg(moon ? k.D.moonD(x + 12, y + 15, 11, '#D9E1F0') : '<circle cx="' + (x + 13) + '" cy="' + (y + 16) + '" r="8" fill="#D9E1F0"/><path d="M' + (x - 1) + ' ' + (y + 28) + 'h28" stroke="#D9E1F0" stroke-width="2.6" stroke-linecap="round"/>') + T.row(x + 36, y, 32, s, 22, { b: 1, c: '#D9E1F0' })); };
    return tm('t0', 'Late in the evening', 1) + tm('t1', 'At night', 1) + tm('t2', 'In the morning', 0)
      + T.cmd('c0', x, y + 46, 'gh workflow run', { b: 1, c: '#fff' }) + T.cmd('c1', x, y + 78, '  deploy.yml', { b: 1, c: '#fff' })
      + m('g0', 0, '✓ Get the code', { c: D.ok }) + m('g1', 1, '✓ Get the package', { c: D.ok }) + T.g('rb', T.svg('<rect x="' + (x - 8) + '" y="' + (y + 134 + 72) + '" width="' + (w + 16) + '" height="34" rx="8" fill="#4A2B2B"/>')) + m('g2', 2, 'X Deploy', { c: D.bad, b: 1 }) + m('g3', 3, '- Ring the alarm', { c: D.dim }) + T.g('sk', T.svg('<rect x="' + (x + w - 92) + '" y="' + (y + 243) + '" width="94" height="32" rx="16" fill="#5A6376"/>') + T.row(x + w - 92, y + 243, 32, 'skipped', 20.5, { b: 1, c: '#fff', w: 94, al: 'center' }))
      + T.card2('al', x, y + 134, w, 'If the deploy fails', 'Ring my phone', '') + T.card2('sh', x, y + 300, w, 'Bookshop', 'Closed all night', 'bad');
  };
  sc = k.scr({ id: 'o26', open: 1, pair: 'sam-office', clean: 1, dark: 1, screen: 'window', tag: 'Sam, engineer', title: 'Terminal', sad: [5, '@morning'], three: [4, '@alarm'], off: [8, '@video'], ray: [1, '@start'], x: 420, wide: 330, panelWidth: 360, shift: { x: 96 }, fade: 580,
    cue: { want: ['The alarm rings', [2, '@ring']], got: ['Alarm step skipped', [4, '@not']] }, panel: panel, body: body });
  var one = function (id, on, off) { sc.play(id, on ? { o: 0 } : {}, (on ? [[on[0], on[1], { o: 1 }, 240, on[2] || 0]] : []).concat(off ? [[off[0], off[1], { o: 0 }, 180, off[2] || 0]] : [])); }, N = [3, '@night'], M = [5, '@morning'], END = [8, '@video', -200];
  one('t0', 0, N); one('t1', [3, '@night', -160], M); one('t2', [5, '@morning', -160]); one('c0', 0); one('c1', 0);
  one('g0', [3, '@old']); one('g1', [3, '@old', -200]); one('rb', [3, '@not']); one('g2', [3, '@not']); one('g3', [4, '@alarm']); one('sk', [4, '@not']); one('al', [2, '@fails'], N); one('sh', [5, '@closed']);
  one('h0', 0, [7, '@never', 60]); one('h1', [7, '@never', -160], END); one('h2', [8, '@failure', 0]);
  one('l0', 0, [4, '@quiet']); one('l1', [4, '@quiet', 60], [8, '@failure', 60]); one('l2', [8, '@failure', -80]); one('s0', 0, [6, '@condition']); one('s1', [6, '@condition', -60], [7, '@only']); one('s2', [7, '@only', -60], [8, '@failure', 60]); one('s3', [8, '@failure', -80]);
  sc.play('lf', {}, [[8, '@failure', { y: -158 }, 700, -120]]); one('p0', 0, [8, '@value']); one('p1', [8, '@value', 0]);
  sc.play('bt', {}, [[8, '@failure', { x: 212 }, 1500, -700]]); 
  // at night nobody sits here: the office goes dark, and Sam is at home. In the morning he is back and sees it
  one('vl', [3, '@night', -100], M);
  sc.html = sc.html.replace(/(<img id="o26rq"[^>]*>)/, '$1<div class="a" id="o26hvl" style="inset:0;background:#1B2742"><svg class="a" style="left:0;top:0" width="1280" height="720">' + k.D.moonD(980, 180, 46, '#D9E1F0') + '</svg><div class="a hand norm" style="left:800px;top:252px;width:360px;text-align:center;font-size:27px;line-height:1.3;font-weight:650;color:#fff"><span class="t" style="color:#fff">Sam is at home</span></div></div>');
  S[1] = function () { return { bare: 1, go: sc.all(8), s: t.light() + sc.html + t.name(84, 86, ['When does', 'a step run?'], ['Each step has a condition:', 'a question that GitHub asks first'], { on: 8, wait: '@video+800' }, '@video+1100', 70) + t.promise(92, 400, [['Run a step after a failure', '@failure'], ['Send a value to the next job', '@value'], ['Repeat less', '@repeat']], 8) }; };
})();
