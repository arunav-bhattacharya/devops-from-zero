/* Step 1, the opening in three parts: Zoe at home in the night, on her laptop the empty folder and a log that says "backup done" eleven times, and behind the scene a key cabinet for the night shift.
   One hook is empty: the folder of the export tool. At the title the key hangs there, green, and the backup has a size. */
(function () {
  var k = KIT, S = k.S, t = k.studio, D = k.D7, sc, OK = '#23614A', i;
  var C = function (c, q) { return '<span style="color:' + c + '">' + q + '</span>'; }, G = '#3FD36B', PR = C(G, '➜') + ' ';
  var body = function (b, T) {
    var x = b.x, y = b.y, w = b.w, s = '', g = (w - 5 * 8) / 6;
    s += T.card2('db', x, y, w, 'Bookshop', 'The orders: error', 'bad');
    s += T.cmd('l1', x, y + 100, PR + C(G, 'ls') + ' ' + C('#3CCFE0', '-l') + ' /srv/backup') + T.cmd('l2', x, y + 130, 'total 0', { c: '#F4A79A', b: 1 });
    s += T.cmd('l3', x, y + 172, PR + C(G, 'cat') + ' ' + C('#D392F0', 'backup.log')); for (i = 0; i < 11; i++) s += T.cmd('n' + i, x, y + 204 + i * 28, 'backup done');
    s += T.g('dk', T.svg(T.box(x, y + 182, w, 104, 11, '#2C3444', 0) + k.known('disk', x + 46, y + 234, 56)) + T.t(x + 88, y + 200, 'Old disk', 21, { c: '#D9E1F0' }) + T.t(x + 88, y + 230, 'shop.db', 24, { b: 2, c: '#fff' }));
    s += T.g('od', T.t(x, y + 306, '11 days old', 26, { b: 2, c: '#F4B3A3' }));
    for (i = 0; i < 11; i++) { var X = x + i % 6 * (g + 8), Y = y + 352 + Math.floor(i / 6) * (g + 8); s += T.g('e' + i, T.svg(T.box(X, Y, g, g, 8, '#4A2B2B', 0)) + T.row(X, Y, g, '−' + (11 - i), 21, { b: 1, c: '#F4B3A3', w: g, al: 'center' })); }
    s += T.g('go', T.t(x, y + 352 + 2 * (g + 8) + 10, 'New orders: gone', 24, { b: 2, c: '#F4B3A3' }));
    return s;
  };
  var panel = function (B, T) {
    var d = T.d, W = 345, x = B.x, y = B.y + 92, s = '', c = d.c, g = (W - 20) / 5, hx = function (i) { return x + 10 + g * (i % 5 + .5); }, Y1 = y + 76, Y2 = y + 190, fy = y + 296, ly = fy + 138;
    s += T.top('h0', '', 'The key cabinet') + T.top('h1', '', 'One key is missing', T.CLAY) + T.top('h2', '', 'Each key is there', OK);
    s += T.svg(d.box(x, y, W, 272, 12, c.mid, 1.7) + d.box(x + 10, y + 46, W - 20, 216, 7, c.pale, 1.2) + d.box(x + 12, y + 8, 132, 32, 6, '#24345F', 0)) + T.row(x + 12, y + 8, 32, 'Night shift', 21, { b: 2, c: '#fff', w: 132, al: 'center' });
    s += T.svg(d.many(10, function (i) { return D.hookSvg(hx(i), i < 5 ? Y1 : Y2, 1) + (i ? D.keySvg(hx(i), (i < 5 ? Y1 : Y2) + 4, 1, '#8EA3C6') : ''); }));
    var plate = function (fill, cc) { return T.svg(d.line('M' + hx(0) + ' ' + (Y1 + 50) + 'v10', cc, 2) + T.box(x + 18, Y1 + 58, 232, 34, 7, fill, 0)) + T.row(x + 18, Y1 + 58, 34, T.mono('/opt/bookshop/bin'), 20.5, { b: 2, w: 232, al: 'center', c: '#fff' }); };
    s += T.g('em', T.svg('<g transform="translate(' + hx(0) + ' ' + Y1 + ')"><path d="M-4,13 V46 H4 V42 H11 V35 H4 V31 H9 V24 H4 V13 M13,2 a13,13 0 1 1 -26,0 a13,13 0 1 1 26,0" fill="#F6D5CB" stroke="#B24A31" stroke-width="2.200" stroke-dasharray="4 3.500"/></g>' + D.hookSvg(hx(0), Y1, 1, '#C9705A')) + plate('#B24A31', '#B24A31'), hx(0), Y1);
    s += T.g('gk', T.svg(D.keySvg(hx(0), Y1 + 4, 1, c.ok) + D.hookSvg(hx(0), Y1, 1, c.ok)) + plate(c.ok, c.ok), hx(0), Y1);
    // the folder and the log
    s += T.t(x, fy, 'The backup folder', 22, { b: 1 }) + T.g('f0', T.svg(T.dash(x, fy + 34, W, 80, 11)) + T.row(x, fy + 34, 80, 'No file', 25, { b: 2, c: T.CLAY, w: W, al: 'center' }));
    s += T.g('f1', T.svg(T.box(x, fy + 34, W, 80, 11, c.green, 1.6) + T.tick(x + W - 32, fy + 74, 16)) + T.row(x + 18, fy + 38, 38, T.mono('shop.dump'), 22, { b: 2 }) + T.row(x + 18, fy + 70, 36, '212434 bytes', 21, { b: 1, c: OK }));
    s += T.g('lg', T.svg(T.box(x, ly, W, 62, 11, '#15171A', 0)) + T.row(x + 18, ly, 62, T.mono('backup done'), 22, { b: 2, c: '#E9EBEE' })) + T.g('lx', T.row(x + W - 128, ly, 62, 'Not true', 22, { b: 2, c: '#F4B3A3', w: 112, al: 'right' })) + T.g('lt', T.row(x + W - 128, ly, 62, 'True', 22, { b: 2, c: '#A9E0BC', w: 112, al: 'right' }));
    return s;
  };
  sc = k.scr({ id: 'o7', open: 1, pair: 'zoe-night', clean: 1, title: 'Terminal', dark: 1, screen: 'window', tag: 'Zoe, engineer', sad: [1, '@breaks'], three: [5, '@night'], off: [6, '@script'], ray: [1, '@bookshop'], x: 506, wide: 332, panelWidth: 350, shift: { x: -96 }, fade: 580,
    cue: { want: ['A backup each night', [1, '@need']], got: ['An empty folder', [2, '@empty']] }, panel: panel, body: body });
  var one = function (id, on, off) { sc.play(id, on ? { o: 0 } : {}, (on ? [[on[0], on[1], { o: 1 }, 220, on[2] || 0]] : []).concat(off ? [[off[0], off[1], { o: 0 }, 180, off[2] || 0]] : [])); }, T4 = [4, '@last'];
  one('db', [1, '@breaks']); one('l1', [2, '@opens']); one('l2', [2, '@empty']); one('l3', [3, '@log'], T4); for (i = 0; i < 11; i++) one('n' + i, [3, '@says', -i * 170], T4);
  one('dk', [4, '@disk']); one('od', [4, '@eleven']); for (i = 0; i < 11; i++) one('e' + i, [4, '@eleven', -i * 90]); one('go', [4, '@gone']);
  one('h0', 0, [5, '@find']); one('h1', [5, '@find', -160], [6, '@script', 200]); one('h2', [6, '@commands']);
  one('em', [5, '@find', 0], [6, '@commands']); one('gk', [6, '@commands', -160]); one('f0', 0, [6, '@runs']); one('f1', [6, '@runs', -160]); one('lg', [5, '@wrote']); one('lx', [5, '@done'], [6, '@runs']); one('lt', [6, '@runs', -200]);
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 86, ['Scripts that', 'you can trust'], ['A file of commands that', 'a computer runs alone'], { on: 6, wait: '@script+800' }, '@runs+500', 88) + t.promise(92, 440, [['Stop at the first error', '@stops'], ['Run alone at night', '@runs'], ['Copy the backup away', '@copies']], 7) };
  };
})();
