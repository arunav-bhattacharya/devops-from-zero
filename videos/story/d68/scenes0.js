/* Step 1, the opening: Felix on the stairs in front of his house with the answer of the company; then his page on GitHub, large: many small folders, and an empty place at the top.
   At the title one project fills this place: the full way from a laptop to a phone, and fourteen green lamps. */
(function () {
  var k = KIT, S = k.S, t = k.studio, F = k.f68, OK = '#2F7D55', X = 556, W = 644, R = F.REPOS;
  var mail = function (q, T) { return T.t(q.x, q.y, 'Your interview', 25, { b: 2 }) + T.svg('<path d="M' + q.x + ' ' + (q.y + 42) + 'h' + q.w + '" stroke="#C6D1E4" stroke-width="1.4"/>')
    + ['Hello Felix,', 'thank you for the', 'interview.'].map(function (a, i) { return T.t(q.x, q.y + 58 + i * 32, a, 23); }).join('') + T.g('m1', T.t(q.x, q.y + 170, 'You know the tools well.', 23))
    + T.g('m2', T.svg(T.box(q.x - 4, q.y + 218, q.w + 8, 134, 12, '#EEF2F9', 1.3)) + ['But we chose a person', 'who showed us', 'a system that runs.'].map(function (a, i) { return T.t(q.x + 12, q.y + 234 + i * 38, a, 23, { b: i === 2 ? 2 : 1 }); }).join('')); };
  var head = function (T, x, y, w) { return T.svg(T.box(x, y, w, 0.1, 0, '#fff', 0) + '<path d="M' + (x + 1) + ' ' + (y + 54) + 'V' + (y + 14) + 'a13 13 0 0 1 13-13H' + (x + w - 14) + 'a13 13 0 0 1 13 13V' + (y + 54) + 'Z" fill="#F1F4F9"/><path d="M' + (x + 1) + ' ' + (y + 54) + 'H' + (x + w - 1) + '" stroke="#C6D1E4" stroke-width="1.4"/>' + k.logo('github', x + 34, y + 28, 30)) + T.row(x + 62, y + 1, 54, 'felix', 25, { b: 2 }); };
  var free = function (b, T) {
    var y = b.y, x = X + 24, w = W - 48, cw = (w - 16) / 2, ry = function (i) { return y + 262 + Math.floor(i / 2) * 88; }, rx = function (i) { return x + (i % 2) * (cw + 16); };
    return T.phone('ph', { x: X + 150, y: y, w: 344, h: b.h }, 'Mail', function (q) { return mail(q, T); }, { field: false })
      + T.g('pg', T.svg(T.box(X, y, W, b.h, 14, '#FFFFFF', 1.5)) + head(T, X, y, W) + T.row(x, y + 66, 36, 'The project at the top', 22, { b: 1, c: T.MUT })
        + T.g('p0', T.svg(T.dash(x, y + 108, w, 92, 12))) + T.g('p1', T.svg('<path d="' + T.box(x, y + 108, w, 92, 12, '').match(/d="([^"]+)"/)[1] + '" fill="#FBEDE8" stroke="#B24A31" stroke-width="3" stroke-dasharray="10 8"/>') + T.row(x, y + 108, 92, 'Nothing to show', 29, { b: 2, c: T.CLAY, w: w, al: 'center' }))
        + T.row(x, y + 214, 40, 'Folders', 22, { b: 1, c: T.MUT })
        + R.map(function (q, i) { return T.g('r' + i, T.svg(T.box(rx(i), ry(i), cw, 74, 11, '#FFFFFF', 1.4, '#C6D1E4') + k.known(q[1], rx(i) + 36, ry(i) + 37, 40) + T.tick(rx(i) + cw - 30, ry(i) + 37, 13)) + T.row(rx(i) + 68, ry(i), 74, q[0], 22, { b: 1 })); }).join(''), X + W / 2, 360);
  };
  var fin = function (B, T) {
    var x = B.x + 26, w = B.w - 52, y = B.y, g = [['laptop', 'git', 'pipeline'], ['image', 'argo', 'phone']], i, p = (w - 60) / 6;
    var L = ''; for (i = 0; i < 14; i++) { var lx = x + 34 + (i % 7) * ((w - 68) / 6), ly = y + 446 + Math.floor(i / 7) * 62; L += T.svg('<circle cx="' + lx + '" cy="' + ly + '" r="18" fill="#fff" stroke="#A9C9B8" stroke-width="2"/>') + T.g('g' + i, T.svg(T.tick(lx, ly, 19, OK))); }
    return T.svg('<path d="M' + (B.x + 1.5) + ' ' + (y + 54) + 'V' + (y + 26) + 'a25 25 0 0 1 25-24.500H' + (B.x + B.w - 26.5) + 'a25 25 0 0 1 25 24.500V' + (y + 54) + 'Z" fill="#F1F4F9"/><path d="M' + (B.x + 1) + ' ' + (y + 54) + 'H' + (B.x + B.w - 1) + '" stroke="#C6D1E4" stroke-width="1.4"/>' + k.logo('github', B.x + 38, y + 28, 30)) + T.row(B.x + 66, y + 1, 54, 'felix', 25, { b: 2 }) + T.row(x, y + 68, 36, 'The project at the top', 22, { b: 1, c: T.MUT }) + T.svg(T.box(x, y + 112, w, 460, 16, '#F1FAF4', 2.4, OK)) + T.svg(k.known('bookshop', x + 46, y + 160, 54)) + T.row(x + 86, y + 126, 68, 'bookshop', 34, { b: 2 })
      + T.svg('<path d="M' + (x + 52) + ' ' + (y + 262) + 'H' + (x + w - 52) + '" stroke="#BFD0EC" stroke-width="9" stroke-linecap="round"/>' + ['laptop', 'git', 'image', 'cluster', 'phone'].map(function (q, j) { return k.known(q, x + 48 + j * (w - 96) / 4, y + 262, 58); }).join(''))
      + T.row(x + 10, y + 302, 34, 'Your laptop', 21.5, { b: 1 }) + T.row(x + w - 150, y + 302, 34, 'Your users', 21.5, { b: 1, w: 140, al: 'right' }) + T.g('fc', T.row(x, y + 370, 44, 'Fourteen stages', 27, { b: 2, c: '#1F5B3E', w: w, al: 'center' })) + L;
  };
  var sc = k.scr({ id: 'o68', pair: 'cu4-stairs', clean: 1, tag: 'Felix', sad: [2, '@chose'], three: [0], off: [6, '@final'], cue: { want: ['One running system', [3, '@make']], got: ['Only small tests', [3, '@no']] }, ray: [0], x: X, wide: W, panelWidth: 452, fade: 520, free: free, fin: fin });
  sc.play('m1', { o: 0 }, [[2, '@tools', { o: 1 }, 260, -200]]); sc.play('m2', { o: 0 }, [[2, '@chose', { o: 1 }, 300, -100]]);
  sc.play('ph', {}, [[4, '@finished', { o: 0 }, 260]]); sc.play('pg', { s: .97, o: 0 }, [[4, '@finished', { s: 1, o: 1 }, 420, -160]]);
  R.forEach(function (q, i) { sc.play('r' + i, { o: 0 }, [[4, '@lesson', { o: 1 }, 220, -i * 110]]); });
  sc.play('p0', {}, [[5, '@nothing', { o: 0 }, 160]]); sc.play('p1', { o: 0 }, [[5, '@nothing', { o: 1 }, 280]]);
  sc.play('fc', { o: 0 }, [[7, '@fourteen', { o: 1 }, 260]]); for (var i = 0; i < 14; i++) sc.play('g' + i, { o: 0 }, [[7, '@fourteen', { o: 1 }, 160, -i * 70]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 86, ['Final', 'project'], ['One app, and one small change', 'that goes the full way to its users'], { on: 6, wait: '@final+800' }, '@one+500', 100) + t.promise(92, 462, [['Fourteen stages, a check for each one', '@fourteen'], ['Your own system, broken on purpose', '@break']], 7) };
  };
})();
