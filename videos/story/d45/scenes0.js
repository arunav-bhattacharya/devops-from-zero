/* Step 1, the opening: Carl in his garden with the page of the bookshop, and behind the scene a mixing desk with one slider for each setting. A small sand mark beside each slider = the standard of the factory.
   One slider goes up (the version), the others fall back to their marks. At the title the full list stands under the desk, and all four sliders stand at its lines. */
(function () {
  var k = KIT, S = k.S, t = k.studio, sc, OK = '#2F7D55', SAND = '#B08A3E';
  var NM = ['copies', 'memory', 'text', 'version'], UP = ['6', '256', 'own', '2.1'], LOW = ['1', '128', 'plain', '2.0'];
  var panel = function (B, T) {
    var d = T.d, x = B.x + 4, w = B.w - 8, y = B.y + 90, H = 352, cw = (w - 28) / 4, X = function (i) { return x + 14 + cw * (i + .5); }, y1 = y + 66, y2 = y + H - 74, LO = y2 - 32, HI = y1 + 34, s = '', i, j;
    s += d.box(x, y, w, H, 14, '#E9EFF9', 1.8); [[14, 14], [w - 14, 14], [14, H - 14], [w - 14, H - 14]].forEach(function (q) { s += d.disc(x + q[0], y + q[1], 4.5, '#BFD0EE', 1.2); });
    for (i = 0; i < 4; i++) { s += d.box(X(i) - cw / 2 + 5, y + 24, cw - 10, H - 48, 8, '#fff', 1.3) + d.box(X(i) - 4.5, y1, 9, y2 - y1, 4.5, '#24345A', 0); for (j = 0; j < 9; j++) s += d.line('M' + (X(i) + 17) + ' ' + (y1 + 10 + j * (y2 - y1 - 20) / 8) + 'h' + (j % 4 ? 9 : 15), '#8794AE', 1.6); s += d.shape('M' + (X(i) - 27) + ' ' + LO + 'l-13 -9v18z', SAND, 0) + d.line('M' + (X(i) - 27) + ' ' + LO + 'h12', SAND, 3); }
    var txt = ''; for (i = 0; i < 4; i++) txt += T.row(X(i) - cw / 2, y + 28, 34, NM[i], 21, { b: 1, w: cw, al: 'center' });
    // a knob, 62 wide: its colour tells how it is
    var knob = function (id, i, c, up) { var cy = up ? HI : LO; return T.g(id, T.svg(d.box(X(i) - 28, cy - 17, 56, 34, 7, c, 1.8) + d.line('M' + (X(i) - 18) + ' ' + cy + 'h36', '#fff', 3.4)), X(i), cy); };
    var num = function (id, i, s, c, bg) { return T.g(id, T.svg(d.box(X(i) - 40, y2 + 10, 80, 34, 7, bg || '#DCE6F6', 1.2)) + T.row(X(i) - 40, y2 + 10, 34, s, 23, { b: 2, c: c, w: 80, al: 'center' })); };
    var k4 = ''; for (i = 0; i < 4; i++) k4 += (i < 3 ? knob('ku' + i, i, '#2E5FB4', 1) + num('nu' + i, i, UP[i]) : knob('ku3', 3, '#8794AE', 0) + num('nu3', 3, '2.0', 0, '#F6ECD6')) + (i < 3 ? knob('kd' + i, i, i ? SAND : '#B24A31', 0) + num('nd' + i, i, LOW[i], i ? '#7D5F1F' : '#A03E28', i ? '#F6ECD6' : '#F6D5CB') : knob('kd3', 3, '#2E5FB4', 1) + num('nd3', 3, '2.1')) + knob('kg' + i, i, OK, 1) + num('ng' + i, i, UP[i], '#1F5B3E', '#CFE8DF');
    var cy = y + H + 16, L = ['copies: 6', 'memory: 256Mi', 'text: Free delivery for books', 'version: "2.1"'], M = function (s) { return T.mono(s); };
    return T.top('h0', '', 'One short command') + T.top('h1', '', 'One copy, not six', T.CLAY) + T.top('hh', '', 'The tool: Helm') + T.top('h2', '', 'Back to the standard') + T.top('h3', '', 'The full list', OK)
      + T.svg(s) + txt + k4
      + T.g('cm', T.svg(d.box(x, cy, w, 96, 12, '#15171A', 0)) + T.row(x + 20, cy + 12, 36, M('--set version=2.1'), 22, { c: '#E9EBEE' }) + T.g('dp', T.row(x + 20, cy + 50, 36, M('STATUS: deployed'), 22, { c: '#8FE0AE' })), x + w / 2, cy + 48)
      + T.g('mk', T.svg(d.shape('M' + (x + 26) + ' ' + (cy + 128) + 'l-13 -9v18z', SAND, 0)) + T.row(x + 40, cy + 110, 36, 'The standard of the factory', 22, { b: 1, c: '#7D5F1F' }), x + w / 2, cy + 128)
      + T.g('cd', T.svg(d.box(x, cy, w, 172, 12, '#fff', 2, OK) + d.shape('M' + (x + 1) + ' ' + (cy + 40) + 'V' + (cy + 12) + 'a11 11 0 0 1 11 -11H' + (x + w - 12) + 'a11 11 0 0 1 11 11V' + (cy + 40) + 'Z', '#CFE8DF', 0)) + T.row(x + 18, cy + 3, 36, M('values-prod.yaml'), 21, { b: 2, c: '#1F5B3E' }) + L.map(function (q, i) { return T.row(x + 18, cy + 44 + i * 31, 31, M(q), 21, { b: 1 }); }).join(''), x + w / 2, cy + 86);
  };
  var body = function (b, T) {
    var x = b.x, y = b.y + 2, w = b.w, d = T.d, cw = 128, cx = x + w / 2, bk = d.box(cx - cw / 2, y + 46, cw, 158, 6, '#A8506A', 1.6) + d.line('M' + (cx - cw / 2 + 12) + ' ' + (y + 46) + 'v158', '#fff', 1.6), i;
    for (i = 0; i < 6; i++) { var a = i * Math.PI / 3; bk += d.disc(cx + 6 + 17 * Math.cos(a), y + 122 + 17 * Math.sin(a), 13, '#F6D5CB', 1.2, '#7E3A50'); } bk += d.disc(cx + 6, y + 122, 9, '#F3D9A8', 1.2, '#7E3A50');
    return T.g('pg', T.t(x, y, 'Old garden roses', 25, { b: 2 }) + T.svg(bk) + T.line('pr', x, y + 224, w, 'Price', '24 euros') + T.btn('bt', x, y + 288, w, 'Order') + T.btn('bw', x, y + 288, w, '', { off: 1 }) + T.ring('rg', x + 46, y + 312, 13) + ['5', '15', '30', '45', '60'].map(function (q, i) { return T.g('c' + i, T.row(x + 76, y + 288, 48, q + ' seconds', 22, { b: 2, c: i > 2 ? T.CLAY : 0 })); }).join(''))
      + T.g('no', T.svg(T.box(x, y + 288, w, 48, 24, '#F6D5CB', 1.3, '#CF8F7C')) + T.row(x, y + 288, 48, 'No order', 22, { b: 2, c: T.CLAY, w: w, al: 'center' }));
  };
  sc = k.scr({ id: 'o1', open: 1, pair: 'cu2-garden', clean: 1, tag: 'Carl, customer', app: 'Bookshop', field: false, sad: [1, '@minute'], three: [3, '@hour'], off: [7, '@cure'], ray: [1, '@garden'],
    cue: { want: ['Order in one second', [1, '@button']], got: ['Order takes a minute', [1, '@minute']] }, panel: panel, body: body });
  var P = function (id, on, L) { sc.play(id, on ? {} : { o: 0 }, L || []); }, IN = function (a, b, ms, lead) { return [a, b, { o: 1 }, ms || 240, lead || 0]; }, OUT = function (a, b, ms, lead) { return [a, b, { o: 0 }, ms || 180, lead || 0]; };
  P('pg', 1); P('pr', 1); P('bt', 1, [OUT(1, '@button')]); P('bw', 0, [IN(1, '@button')]); P('rg', 0, [IN(1, '@button'), OUT(2, '@gives')]); sc.turn('rg', [[1, '@button', 3]]);
  [0, 1, 2, 3, 4].forEach(function (i) { var at = i * 330, L = [[1, '@button', { o: 1 }, 60, -200 - at]]; L.push(i < 4 ? [1, '@button', { o: 0 }, 60, -200 - at - 330] : OUT(2, '@gives')); P('c' + i, 0, L); });
  P('no', 0, [IN(2, '@gives', 260, -160)]);
  [[null, [4, '@one'], 'h0'], [[4, '@one'], [5, '@helm'], 'h1'], [[5, '@helm'], [6, '@only'], 'hh'], [[6, '@only'], [7, '@cure'], 'h2'], [[7, '@cure'], null, 'h3']].forEach(function (q) { P(q[2], !q[0], (q[0] ? [IN(q[0][0], q[0][1], 260, -180)] : []).concat(q[1] ? [OUT(q[1][0], q[1][1])] : [])); });
  var FALL = [[4, '@one'], [6, '@others'], [6, '@fell']], cure = [7, '@cure'];
  [0, 1, 2].forEach(function (i) { var f = FALL[i]; sc.play('ku' + i, {}, [[f[0], f[1], { y: 180 }, 420], [f[0], f[1], { y: 180, o: 0 }, 60, -430]]); P('kd' + i, 0, [IN(f[0], f[1], 60, -400), OUT(7, '@cure')]); P('nu' + i, 1, [OUT(f[0], f[1], 100, -200)]); P('nd' + i, 0, [IN(f[0], f[1], 160, -320), OUT(7, '@cure')]); });
  sc.play('ku3', {}, [[3, '@short', { y: -180 }, 420], [3, '@short', { y: -180, o: 0 }, 60, -430]]); P('kd3', 0, [IN(3, '@short', 60, -400), OUT(7, '@cure')]); P('nu3', 1, [OUT(3, '@short', 100, -200)]); P('nd3', 0, [IN(3, '@short', 160, -320), OUT(7, '@cure')]);
  [0, 1, 2, 3].forEach(function (i) { P('kg' + i, 0, [IN(7, '@cure', 200, -120)]); P('ng' + i, 0, [IN(7, '@cure', 200, -120)]); });
  P('cm', 0, [IN(3, '@short', 240, 200), OUT(7, '@cure')]); P('dp', 0, [IN(3, '@deployed')]); P('mk', 0, [IN(6, '@standard'), OUT(7, '@cure')]); P('cd', 0, [IN(7, '@cure', 300, -200)]);
  S[1] = function () { return { bare: 1, go: sc.all(8), s: t.light() + sc.html.replace('>9:41<', '>15:00<') + t.name(84, 86, ['Helm and', 'Kustomize'], ['Your settings, put', 'into the files of an app'], { on: 7, wait: '@cure+800' }, '@list', 92) + t.promise(92, 440, [['Build the full list', '@list'], ['Make the mistake, go back', '@mistake'], ['Try a second tool', '@second']], 8) }; };
})();
