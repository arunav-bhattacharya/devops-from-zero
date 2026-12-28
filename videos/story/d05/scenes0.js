/* Step 1, the opening: Alice at her desk, and beside her the full screen: the table with 1,900 rows and her count by hand. One address stands in two places of the count, each with half of its errors, so the wrong address is at the top.
   At the title the tables are gone: one command line and its ten sorted rows, and the attacker stands there one time, in green. */
(function () {
  var k = KIT, S = k.S, t = k.studio, D = k.D5, sc, OK = '#23614A';
  var TX = 48, TW = 286, CX = 350, CW = 306;
  // real rows of the log with an error: the beginning, the end of the first visit, and what comes after the second one
  var L1 = '192.0.2.22 404,203.0.113.66 401,203.0.113.66 401,203.0.113.66 401,203.0.113.66 401,203.0.113.66 401,203.0.113.66 401,203.0.113.66 401,203.0.113.66 401,198.51.100.106 404,192.0.2.176 401,203.0.113.66 401,203.0.113.66 401,203.0.113.66 401,203.0.113.66 401,203.0.113.66 401,192.0.2.57 401,192.0.2.177 404,192.0.2.147 401,192.0.2.17 404,192.0.2.92 401,192.0.2.87 404,192.0.2.227 401,203.0.113.193 404,198.51.100.52 401'.split(',').map(function (q) { return q.split(' '); });
  var CNT = [['192.0.2.38', 96], ['203.0.113.66', 206], ['198.51.100.8', 64], ['192.0.2.188', 71], ['198.51.100.20', 238], ['192.0.2.113', 83], ['203.0.113.66', 206], ['192.0.2.7', 55]], RH = 45;
  var free = function (b, T) {
    var s = '', y = b.y, h = b.h, cy = y + 196, line = function (id, x, yy, w, a, n, fill, c, bold) { return T.g(id, T.svg(fill ? T.box(x, yy, w, RH - 5, 8, fill, 0) : '') + T.row(x + 12, yy, RH - 5, T.mono(a), 21, { c: c, b: bold ? 1 : 0 }) + T.row(x + w - 62, yy, RH - 5, T.mono(n), 21, { c: c, b: 1, w: 50, al: 'right' }), x + w / 2, yy + 20); };
    // the table with all rows
    s += T.win('tb', TX, y, TW, h, 'Errors', {}, T.svg('<path d="M' + (TX + 1) + ' ' + (y + 76) + 'H' + (TX + TW - 1) + '" stroke="#C6D1E4" stroke-width="1.4"/>') + T.row(TX + 18, y + 40, 36, 'Address', 20.5, { b: 1, c: T.MUT }) + T.row(TX + TW - 88, y + 40, 36, 'Status', 20.5, { b: 1, c: T.MUT, w: 70, al: 'right' })
      + '<div class="a" style="left:' + TX + 'px;top:' + (y + 78) + 'px;width:' + TW + 'px;height:' + (h - 128) + 'px;overflow:hidden">' + T.g('ls', L1.map(function (q, i) { return T.row(18, i * 34, 34, T.mono(q[0]), 21) + T.row(TW - 68, i * 34, 34, T.mono(q[1]), 21, { w: 50, al: 'right', c: T.CLAY }); }).join('')) + '</div>'
      + T.svg('<path d="M' + (TX + 1) + ' ' + (y + h - 48) + 'H' + (TX + TW - 1) + '" stroke="#C6D1E4" stroke-width="1.4"/>') + T.row(TX, y + h - 47, 46, '1,900 rows', 25, { b: 2, w: TW, al: 'center' }));
    // the count by hand, in no order
    s += T.win('ct', CX, y, CW, h, 'Counted by hand', {}, T.row(CX + 16, y + 42, 34, 'Top of the list', 20.5, { b: 1, c: T.MUT }) + T.svg(T.dash(CX + 12, y + 78, CW - 24, 78, 10))
      + CNT.map(function (q, i) { return T.g('r' + i, line('q' + i, CX + 12, cy + i * RH, CW - 24, q[0], q[1], '#F3F6FB')); }).join('')
      + T.g('hi', [1, 6].map(function (i) { return line('hi' + i, CX + 12, cy + i * RH, CW - 24, CNT[i][0], CNT[i][1], '#F6D5CB', T.CLAY, 1); }).join(''))
      + T.g('hf', T.svg(T.cross(CX + 30, cy + 8 * RH + 22, 13)) + T.row(CX + 52, cy + 8 * RH + 2, 40, 'One address, two halves', 21.5, { b: 2, c: T.CLAY }))
      + T.g('tp', T.svg(T.box(CX + 12, y + 78, CW - 24, 78, 10, '#DCE6F6', 1.5)) + T.row(CX + 26, y + 80, 40, T.mono('198.51.100.20'), 21, { b: 1 }) + T.row(CX + CW - 80, y + 80, 40, T.mono('238'), 21, { b: 1, w: 50, al: 'right' }) + T.row(CX + 26, y + 114, 38, 'Blocked', 22, { b: 2 }), CX + CW / 2, y + 117)
      + T.g('sl', T.svg(T.box(CX + 12, y + 78, CW - 24, 78, 10, '#F6D5CB', 1.5)) + T.row(CX + 26, y + 80, 40, T.mono('198.51.100.20'), 21, { b: 1 }) + T.row(CX + CW - 80, y + 80, 40, T.mono('238'), 21, { b: 1, w: 50, al: 'right' }) + T.svg(T.cross(CX + 38, y + 134, 12)) + T.row(CX + 58, y + 114, 38, 'A school, 200 readers', 22, { b: 2, c: T.CLAY }), CX + CW / 2, y + 117));
    return s;
  };
  var fin = function (B, T) {
    var x = B.x + 22, w = B.w - 44, y = B.y + 22, W = function (c, s) { return '<span style="color:' + c + '">' + s + '</span>'; }, G = '#3FD36B', Y = '#E9CF5E', C = '#3CCFE0', V = '#D392F0', ls = [W(G, 'awk') + ' ' + W(Y, "'$9 <span style=\"font-feature-settings:'calt' 0,'liga' 0!important\">&gt;=</span> 400 {print $1}'") + ' \\', '&nbsp; ' + W(V, 'access.log') + ' | ' + W(G, 'sort') + ' | ' + W(G, 'uniq') + ' ' + W(C, '-c') + ' \\', '&nbsp; | ' + W(G, 'sort') + ' ' + W(C, '-rn') + ' | ' + W(G, 'head')];
    return T.svg(T.box(x, y, w, 124, 13, '#15171A', 0)) + ls.map(function (q, i) { return T.row(x + 14, y + 12 + i * 34, 32, T.mono(q), 22.5, { c: '#E9EBEE' }); }).join('')
      + D.TEN.map(function (q, i) { var v = y + (i ? 206 + (i - 1) * 42.5 : 138), first = !i; return T.svg(T.box(x, v, w, first ? 58 : 37, 9, first ? '#CFE8DF' : '#F3F6FB', first ? 1.8 : 0)) + T.row(x + 18, v, first ? 58 : 37, T.mono(String(q[0]).padStart(3, '\u00a0')), first ? 27 : 22.5, { b: first ? 2 : 1, c: first ? OK : 0 }) + T.row(x + (first ? 92 : 92), v, first ? 58 : 37, T.mono(q[1]), first ? 27 : 22.5, { b: first ? 2 : 0, c: first ? OK : 0 }); }).join('')
      + T.g('tk', T.svg(T.tick(x + w - 34, y + 167, 17)), x + w - 34, y + 167);
  };
  // what an address is, and what the attacker does: two cards on the windows
  var free0 = free; free = function (b, T) { var y = b.y + 214, X1 = CX + 14, W1 = CW - 28, X2 = TX + 12, W2 = TW - 24, y2 = b.y + 196;
    return free0(b, T) + T.g('ad', T.svg(T.box(X1, y, W1, 168, 12, '#DCE6F6', 1.5)) + T.row(X1, y + 12, 36, 'An address', 22, { b: 1, c: T.MUT, w: W1, al: 'center' }) + T.row(X1, y + 54, 46, T.mono('192.0.2.22'), 30, { b: 2, w: W1, al: 'center' }) + T.row(X1, y + 112, 36, 'one computer', 23, { b: 1, w: W1, al: 'center' }), CX + CW / 2, y + 84)
      + T.g('pw', T.svg(T.box(X2, y2, W2, 262, 12, '#F6D5CB', 1.8)) + T.row(X2 + 14, y2 + 10, 34, 'The attacker', 23, { b: 2, c: T.CLAY }) + T.row(X2 + 14, y2 + 44, 34, T.mono('203.0.113.66'), 21.5, { b: 1 })) + ['Password 1', 'Password 2', 'Password 3'].map(function (q, i) { var v = y2 + 90 + i * 54; return T.g('pw' + i, T.svg(T.box(X2 + 12, v, W2 - 24, 44, 8, '#fff', 0) + T.cross(X2 + W2 - 36, v + 22, 13)) + T.row(X2 + 26, v, 44, q, 21.5, { b: 1 }), X2 + W2 / 2, v + 22); }).join(''); };
  sc = k.scr({ id: 'o5', pair: 'alice-office', clean: 1, tag: 'Alice, developer', sad: [4, '@school'], three: [0], off: [8, '@pipe'], ray: [0], x: TX, wide: 608, panelWidth: 470, shift: { x: 96 }, big: { x: 96 }, fade: 540, free: free, fin: fin,
    cue: { want: ['Block the attacker', [3, '@blocks']], got: ['A school is blocked', [4, '@school']] } });
  sc.play('ls', {}, [[2, '@copies', { y: -4 * 34 }, 1000], [2, '@counts', { y: -8 * 34 }, 1400], [3, '@full', { y: -10 * 34 }, 1000]]);
  CNT.forEach(function (q, i) { sc.play('r' + i, { o: 0 }, i < 4 ? [[2, '@counts', { o: 1 }, 200, -420 * i]] : [[3, '@takes', { o: 1 }, 200, -(i - 4) * 260]]); });
  sc.play('tp', { y: 118 + 4 * RH, s: .96, o: 0 }, [[3, '@blocks', { o: 1 }, 160], [3, '@top', { y: 0, s: 1 }, 560], [4, '@school', { o: 0 }, 160]]);
  sc.play('sl', { o: 0 }, [[4, '@school', { o: 1 }, 260, 60]]);
  sc.play('hi', { o: 0 }, [[6, '@two', { o: 1 }, 260]]); sc.play('hf', { in: 1 }, [[7, '@half']]);
  sc.play('tk', { s: .4, o: 0 }, [[8, '@pipe', { s: 1, o: 1 }, 280, -1100]]);
  sc.play('ad', { o: 0 }, [[1, '@number', { o: 1 }, 240], [2, '@copies', { o: 0 }, 160]]);
  ['pw', 'pw0', 'pw1', 'pw2'].forEach(function (id, i) { sc.play(id, { o: 0 }, [[5, i ? '@tries' : '@attacker', { o: 1 }, 200, i ? (i - 1) * 380 : 0], [6, '@two', { o: 0 }, 160, -200]]); });
  S[1] = function () {
    return { bare: 1, go: sc.all(9), s: t.light() + sc.html + t.name(84, 92, ['Pipes'], ['Small tools', 'that work together'], { on: 8, wait: '@pipe+800' }, '@small+500', 112) + t.promise(92, 420, [['Join small tools with a pipe', '@join'], ['Keep errors in a file', '@errors'], ['Read JSON', '@read']], 9) };
  };
})();
