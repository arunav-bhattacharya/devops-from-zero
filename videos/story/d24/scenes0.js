/* Step 1, the opening: Victor in the café. His screen: the new page, two green tests, git push; then it is dark (the train); then the screen of the colleague with the red line.
   Behind the scene stands a table with the app on it. It is straight only because the book discount.py lies under its short leg. The commit leaves the book out, so the table leans.
   At the title the table has a leg of the full length, green, with the same name. */
(function () {
  var k = KIT, S = k.S, t = k.studio, TB = k.D.table, sc, OK = '#2F7D55', ang = 9.6;
  var panel = function (B, T) {
    var d = T.d, x = B.x, fl = B.y + 596, px = x + TB.lx + 13;
    return T.top('h0', '', 'Only on your laptop') + T.top('h1', '', 'In the commit', '#24345A') + T.top('h2', '', 'The file is in it', OK) + T.svg(TB.floor(d, x, fl))
      + T.g('bk', T.svg(TB.bookAt(d, x, fl)) + T.row(x + 187, fl - 34, 26, T.mono('discount.py'), 20.5, { b: 2, w: 150, al: 'center' }))
      + T.g('gp', T.svg('<rect x="' + (x + 187) + '" y="' + (fl - 42) + '" width="158" height="41" rx="4" fill="#F6D5CB" stroke="' + T.CLAY + '" stroke-width="2.2" stroke-dasharray="8 6"/>'))
      + T.g('tb', T.g('ls', T.svg(TB.leg(d, x, fl, 1, 42))) + T.g('lg', T.svg(TB.leg(d, x, fl, 1, 0, '#8CCBAE', OK) + d.box(x + 186, fl - 104, 156, 40, 8, '#CFE8DF', 2, OK)) + T.row(x + 186, fl - 104, 40, T.mono('discount.py'), 20.5, { b: 2, c: '#1F5B3E', w: 156, al: 'center' }))
        + T.svg(TB.leg(d, x, fl, 0) + TB.top(d, x, fl) + k.known('bookshop', x + 173, fl - 336, 54)) + T.row(x + 62, fl - 300, 34, 'Bookshop', 24, { b: 2, w: 222, al: 'center' }), px, fl)
      + T.g('tk', T.svg(T.tick(x + 284, fl - 412, 17)), x + 284, fl - 412);
  };
  var body = function (b, T) {
    var x = b.x, y = b.y, w = b.w, D = T.dark, s = '', m = function (id, i, v, o) { return T.cmd(id, x, y + 104 + i * 36, v, o); }, c = function (id, i, v, o) { return T.cmd(id, x, y + i * 36, v, o); };
    s += T.ttl('w0', b, 'Victor', { dark: 1 }) + T.ttl('w1', b, 'Colleague', { dark: 1 });
    s += T.card2('pg', x, y, w, 'Harbour Lights: 20.00', 'now 18.00 dollars', '') + m('g0', 0, 'pytest', { b: 1, c: '#fff' }) + m('g1', 1, '2 passed', { c: D.ok, b: 1 }) + m('g2', 2.4, 'git push', { b: 1, c: '#fff' });
    s += T.g('off', T.svg('<rect x="' + (x - 14) + '" y="' + (y - 12) + '" width="' + (w + 28) + '" height="' + (b.h + 20) + '" rx="12" fill="#07080A"/>')) + T.g('nn', T.svg('<path d="M' + (x + w / 2 - 34) + ' ' + (y + 176) + 'q34 -34 68 0m-54 15q20 -19 40 0" fill="none" stroke="#A9B0BD" stroke-width="6" stroke-linecap="round"/><circle cx="' + (x + w / 2) + '" cy="' + (y + 204) + '" r="5" fill="#A9B0BD"/><path d="M' + (x + w / 2 - 36) + ' ' + (y + 212) + 'l72 -62" stroke="#F4B3A3" stroke-width="6" stroke-linecap="round"/>') + T.row(x, y + 228, 34, 'No network', 24, { b: 1, c: '#D9E1F0', w: w, al: 'center' }));
    s += T.g('dm', T.t(x, y, 'One hour before the demo', 21, { c: '#D9E1F0' }));
    s += c('c0', 1.5, 'python app.py', { b: 1, c: '#fff' }) + T.g('er', T.svg('<rect x="' + (x - 8) + '" y="' + (y + 104) + '" width="' + (w + 16) + '" height="126" rx="10" fill="#4A2B2B"/>') + [ 'ModuleNotFoundError:', 'No module named', "'discount'"].map(function (v, i) { return T.row(x + 6, y + 114 + i * 35, 34, T.mono(v), 20.5, { c: D.bad, b: 1 }); }).join(''));
    s += T.did('nd', x, y + 262, 'The app does not start', { bad: 1 });
    return s;
  };
  sc = k.scr({ id: 'o24', open: 1, pair: 'victor-cafe', clean: 1, dark: 1, tag: 'Victor, developer', title: ' ', sad: [3, '@stops'], three: [4, '@discount'], off: [6, '@actions'], ray: [1, '@page'], x: 506, wide: 332, panelWidth: 350, shift: { x: -96 }, fade: 580,
    cue: { want: ['It starts', [3, '@app']], got: ["No module ‘discount’", [3, '@stops']] }, panel: panel, body: body });
  var one = function (id, on, off) { sc.play(id, on ? { o: 0 } : {}, (on ? [[on[0], on[1], { o: 1 }, 240, on[2] || 0]] : []).concat(off ? [[off[0], off[1], { o: 0 }, 180, off[2] || 0]] : [])); }, C = [3, '@colleague'], CI = [3, '@colleague', -200];
  one('w0', 0, C); one('w1', CI); one('pg', [1, '@page'], [2, '@close', -300]); one('g0', [1, '@tests'], [2, '@close', -300]); one('g1', [1, '@green'], [2, '@close', -300]); one('g2', [2, '@push'], [2, '@close', -300]);
  one('off', [2, '@close'], C); one('nn', [2, '@no'], C); one('dm', [3, '@colleague', -200]); one('c0', [3, '@code']); one('er', [3, '@stops']); one('nd', [4, '@nobody']);
  one('h0', 0, [5, '@commit', 60]); one('h1', [5, '@commit', -160], [6, '@actions', 100]); one('h2', [6, '@clean', -100]);
  // the book, its empty place, the table that leans, the green leg
  one('bk', 0, [5, '@commit', -300]); sc.play('gp', { o: 0 }, [[5, '@commit', { o: 1 }, 240, -300], [6, '@actions', { o: 0 }, 180]]);
  sc.play('tb', {}, [[5, '@files', { rz: ang }, 520], [6, '@actions', { rz: 0 }, 420, 60]]);
  one('ls', 0, [6, '@actions', -420]); one('lg', [6, '@actions', -420]); sc.play('tk', { s: .4, o: 0 }, [[6, '@clean', { s: 1, o: 1 }, 300]]);
  S[1] = function () { return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 86, ['Your first GitHub', 'Actions workflow'], ['A clean machine tests each push,', 'with only what you pushed'], { on: 6, wait: '@actions+800' }, '@clean+500', 70) + t.promise(92, 400, [['Write your first workflow', '@write'], ['Watch it run', '@watch'], ['Read its log', '@read']], 7) }; };
})();
