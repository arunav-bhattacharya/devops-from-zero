/* Step 1, the opening: Iris on her sofa, and beside her the full page that she sees on her phone. First the old one: 44 lines, no unit. At the cure the same place has the new page: four numbers, three graphs, one closed row.
   Nothing is hidden here, so there is no panel "Behind the scene". Beside the title stands the new page as on a phone: the errors first. */
(function () {
  var k = KIT, S = k.S, t = k.studio, G = k.graf, D = G.d, sc, OK = '#2F7D55', X = 530, W = 674, XT = [[5, '20:05'], [15, '20:15'], [25, '20:25']], AT = 26.5;
  var free = function (b, T) {
    var y = b.y, h = b.h, py = y + 100, ph = h - 100, gx = X + 12, gy = py + 54, gw = W - 24, gh = ph - 66, s = '';
    s += T.g('al', T.svg(T.box(X, y, W, 84, 16, '#FFFFFF', 1.4, '#A9B9D6') + k.known('alarm', X + 42, y + 42, 50)) + T.t(X + 80, y + 12, 'Alarm: Campus', 21, { b: 1, c: T.MUT }) + T.t(X + 80, y + 41, 'Students cannot open their courses', 24, { b: 2 }));
    s += T.g('c1', T.row(X + W - 122, y, 84, '20:30', 34, { b: 2, w: 100, al: 'right' })) + T.g('c2', T.row(X + W - 122, y, 84, '20:55', 34, { b: 2, w: 100, al: 'right', c: T.CLAY }));
    s += T.g('wa', T.svg(T.box(X, py, W, ph, 16, '#F3F6FB', 1.4, '#A9B9D6') + k.known('alarm', X + W / 2, py + 180, 190)) + T.t(X, py + 312, 'Half past eight', 44, { b: 2, w: W, al: 'center' }) + T.t(X, py + 376, 'The courses do not open', 29, { b: 1, w: W, al: 'center', c: T.CLAY }));
    s += T.g('ol', T.svg(D.page(X, py, W, ph, { logo: 0, crumb: ['Dashboards', 'Campus (old)'] }) + D.oldFrame('od', gx, gy, gw, gh, { xt: XT, names: 2 }) + D.oldLines('od', 0, 44, AT)));
    var Y = G.Y('od', .917), x9 = G.X('od', AT), q = G.box('od'), ly = gy + gh - 72 + 24 + 32;
    s += T.g('un', T.svg('<rect x="' + (gx + 6) + '" y="' + (q.y - 18) + '" width="38" height="' + (q.h + 34) + '" rx="10" fill="none" stroke="#C6CBD8" stroke-width="4"/>') + T.svg(T.box(gx + 58, q.y + 118, 168, 46, 10, '#DDE2EC', 0)) + T.row(gx + 58, q.y + 118, 46, 'no unit', 26, { b: 2, w: 168, al: 'center' }));
    s += T.g('va', T.svg('<rect x="' + (gx + 9) + '" y="' + (ly - 25) + '" width="188" height="34" rx="9" fill="none" stroke="#F6A043" stroke-width="4"/><path d="M' + (gx + 168) + ',' + (q.y + q.h - 30) + ' V' + (ly - 25) + '" stroke="#F6A043" stroke-width="4"/>') + T.svg(T.box(gx + 58, q.y + q.h - 74, 220, 44, 10, '#FAE3C2', 0)) + T.row(gx + 58, q.y + q.h - 74, 44, 'the same name', 25, { b: 2, w: 220, al: 'center' }));
    s += T.g('ho', T.svg(D.line('od', { c: 'red', w: 5.5, pts: G.oldLine(3, AT) }))) + T.g('h9', T.svg(T.box(q.x + q.w - 236, Y - 66, 112, 50, 10, '#D9534F', 0)) + T.row(q.x + q.w - 236, Y - 66, 50, '0.9', 32, { b: 2, c: '#fff', w: 112, al: 'center' }));
    s += T.g('qu', T.svg(T.box(gx + 250, q.y + 62, 210, 112, 14, '#FFFFFF', 0)) + T.t(gx + 250, q.y + 70, 'Good or bad?', 28, { b: 2, w: 210, al: 'center' }) + T.t(gx + 250, q.y + 106, '?', 50, { b: 2, w: 210, al: 'center', c: T.CLAY }));
    s += T.g('ca', T.svg(T.box(gx + 250, q.y + 62, 330, 112, 14, '#FFFFFF', 0) + k.known('phone', gx + 304, q.y + 118, 60)) + T.row(gx + 350, q.y + 62, 112, 'Calls a colleague', 27, { b: 2 }));
    s += T.g('ni', T.svg(T.box(gx + 120, q.y + 62, 460, 112, 14, '#F6D5CB', 0)) + T.t(gx + 120, q.y + 70, '9 of 10', 46, { b: 2, w: 460, al: 'center', c: T.CLAY }) + T.t(gx + 120, q.y + 128, 'requests failed', 27, { b: 2, w: 460, al: 'center', c: T.CLAY }));
    s += T.g('d1', T.svg(T.box(gx + 70, q.y + 46, 260, 150, 14, '#FFFFFF', 0) + ['Tom', 'Kate', 'Max'].map(function (n, i) { return k.ink.portrait(gx + 126 + i * 74, q.y + 126, .7, n, 1, {}); }).join('')) + T.t(gx + 70, q.y + 154, 'By day: they know it', 23, { b: 1, w: 260, al: 'center' }));
    s += T.g('d2', T.svg(T.box(gx + 350, q.y + 46, 260, 150, 14, '#F6D5CB', 0) + k.ink.portrait(gx + 480, q.y + 126, .7, 'cu14', 1, {})) + T.t(gx + 350, q.y + 154, 'Evening: she is alone', 23, { b: 1, w: 260, al: 'center', c: T.CLAY }));
    s += T.g('nw', T.svg(D.board('nd', X, py, W, ph, { bad: 1, mini: 1, first: 1, logo: 0, at: AT }) + G.place(X, py, W, ph).st.slice(1, 3).map(function (b, i) { return D.text(b[0] + b[2] / 2, b[1] + b[3] - 12, ['req/s', 'ms'][i], 25, '#ECEDF3', 600, 'middle'); }).join('')));
    return s;
  };
  var fin = function (B, T) {
    var x = B.x + 20, w = B.w - 40, y = B.y + 20, h = B.h - 40, g = w - 28, x1 = x + 14, y1 = y + 58;
    var s = D.page(x, y, w, h, { z: 23, logo: 0, crumb: ['Dashboards', 'Campus'] }) + D.stat(x1, y1, g, 176, 'Errors', '91.7', '%', { bg: 'red', tz: 24 }) + D.stat(x1, y1 + 188, (g - 12) / 2, 126, 'Requests', '6.0', 'req/s', { tz: 22 }) + D.stat(x1 + (g + 12) / 2, y1 + 188, (g - 12) / 2, 126, 'Time (95 of 100)', '414', 'ms', { tz: 22 });
    s += D.frame('nf', x1, y1 + 326, g, h - 58 - 326 - 14, 'Errors since when?', { max: 100, yt: [[0, '0%'], [100, '100%']], xt: XT, z: 23, tz: 24 }) + '<g class="own">' + D.line('nf', { c: 'red', fill: 1, pts: G.data.share(AT) }) + '</g>';
    return T.svg(s) + T.g('tk', T.svg('<rect x="' + (x - 5) + '" y="' + (y - 5) + '" width="' + (w + 10) + '" height="' + (h + 10) + '" rx="19" fill="none" stroke="' + OK + '" stroke-width="6"/>' + T.tick(x + w - 8, y + 8, 21)));
  };
  sc = k.scr({ id: 'o1', pair: 'cu1-sofa', clean: 1, tag: 'Iris, on call', sad: [4, '@good'], three: [0], off: [8, '@video'], ray: [0], x: X, wide: W, panelWidth: 480, shift: { x: 0 }, big: { x: 0 }, free: free, fin: fin,
    cue: { want: ['Answer in a minute', [2, '@opens']], got: ['Twenty-five minutes', [4, '@twenty']] } });
  var one = function (id, a, z, ms) { sc.play(id, { o: 0 }, [[a[0], a[1], { o: 1 }, ms || 240]].concat(z ? [[z[0], z[1], { o: 0 }, 160]] : [])); };
  sc.play('wa', {}, [[2, '@opens', { o: 0 }, 200]]); one('ol', [2, '@opens'], [7, '@cure']); sc.play('c1', {}, [[4, '@minutes', { o: 0 }, 140, -60], [7, '@cure', { o: 1 }, 240]]); one('c2', [4, '@minutes'], [7, '@cure']);
  one('un', [3, '@unit'], [4, '@good']); one('va', [3, '@name'], [4, '@good']); one('ho', [3, '@zero'], [7, '@cure']); one('h9', [3, '@zero'], [7, '@cure']);
  one('qu', [4, '@good'], [4, '@twenty']); one('ca', [4, '@calls'], [5, '@answer']); one('ni', [5, '@nine'], [6, '@day']); one('d1', [6, '@somebody'], [7, '@cure']); one('d2', [6, '@iris'], [7, '@cure']);
  one('nw', [7, '@page'], 0, 360); sc.play('tk', { o: 0 }, [[8, '@video', { o: 1 }, 300, 0]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(8), s: t.light() + sc.html + t.name(84, 86, ['Dashboard'], ['One page that says', 'if all is well'], { on: 8, wait: '@video+700' }, '@build+400', 92) + t.promise(92, 400, [['Build a page with Grafana', '@grafana'], ['Give it units', '@units'], ['Keep it in Git', '@git']], 8) };
  };
})();
