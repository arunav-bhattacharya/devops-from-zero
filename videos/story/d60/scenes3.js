/* Steps 7 to 11: what Linkerd does, how a program proves its name, the trust anchor, the issuer, and the end dates. */
(function () {
  var k = KIT, S = k.S, M = k.mesh, X = k.rb, I = k.ident, t = k.work, part = k.part, text = k.text, L = k.when, KP = t.KP, B = t.B, o = X.o, each = X.each, tx = M.tx, mo = k.mo, G = X.geo(), E = 'cubic-bezier(.45,0,.2,1)', STR = '#8C5A86';

  S[7] = function () {
    var s = '<g id="y7">', LK = { t: '', sign: 'linkerd' }, m = G.at('boats', .5);
    s += X.frame(G, o(0, 0, ['1@rowboat'])) + X.pods(G, o(0), { px: o(2, '@proxy', ['2@proxy']), look: LK, now: { 'app.px': ['2@proxies', '4@sides'], 'boats.px': ['2@proxies', '4@sides'] } });
    s += X.ALL.map(function (n) { return X.app(G.wide[n], n, o(0, 0, [], '2@proxy')); }).join('');
    s += X.lab(640, 134, 'Linkerd', o(1, '@linkerd', ['1@linkerd'], 2), { icon: 'linkerd' }) + X.line(G, 'boats', o(2, '@call', [], '3@encrypt')) + X.line(G, 'booking', o(2, '@call', [], '3@encrypt')) + X.line(G, 'boats', o(3, '@encrypt'), 'pipe') + X.line(G, 'booking', o(3, '@encrypt'), 'pipe');
    s += X.lab(m[0], m[1] - 44, 'GET /free', o(2, '@call', ['2@call'], '3@encrypt')) + X.lab(m[0], m[1] - 44, 'k7#V]..x9%', o(3, '@encrypt', ['3@random'], '4@proof'));
    s += X.lab(m[0], m[1] - 44, 'Mutual TLS', o(5, '@mutual', ['5@mutual'])) + X.lab(m[0], m[1] - 44, 'names: app and boats', o(4, '@proof', ['4@proof'], '5@mutual'));
    s += part(M.badgeS(G.px.app[0] + 104, G.px.app[1] + 54, 'certificate', 34) + M.badgeS(G.px.boats[0] + 8, G.px.boats[1] + 54, 'certificate', 34), KP(o(4, '@proof', ['4@proof']))) + '</g>';
    var card = function (x, n, a, q) { return X.sheet(x, 410, 532, 142, q, '') + k.num(x + 34, 446, n, { on: q.on, wait: q.wait }) + part(text(x + 62, 455, a, { s: 'font-size:25px;font-weight:700' }), KP(Object.assign({}, q, { now: [] }))); };
    s += card(96, 1, 'The text is hidden', o(3, 0, ['3@first', '5@together'])) + card(652, 2, 'The names are proven', o(4, 0, ['4@second', '5@together']));
    s += I.stranger(146, 512, .5, o(3, '@somebody', []), 0) + part(text(184, 500, 'Somebody who listens sees:', { c: 'k', s: 'font-size:21px' }), KP(o(3, '@listens', []))) + part(mo(184, 532, 'k7#V]..x9%', 23, 'start', 700), KP(o(3, '@only', [])));
    s += part(k.tick(692, 510) + text(716, 518, 'The app: a proof', { s: 'font-size:22px' }), KP(o(4, '@proof', []))) + part(k.tick(924, 510) + text(948, 518, 'boats: a proof', { s: 'font-size:22px' }), KP(o(4, '@both', [])));
    s += X.sheet(96, 572, 532, 68, o(6, 0, []), k.known('browser', 140, 606, 42) + text(174, 615, 'TLS: as in your browser', { s: 'font-size:24px;font-weight:650' })) + X.sheet(96, 572, 1088, 68, o(5, '@tls', ['5@name', '5@lock'], 6), k.known('browser', 140, 606, 42) + text(174, 615, 'TLS: the lock of your browser, here on both sides', { s: 'font-size:24px;font-weight:650' }));
    s += X.sheet(652, 572, 532, 68, o(6, '@nobody', ['6@setting']), tx(700, 615, '0', 30, X.C.BLUE, 750) + text(730, 615, 'settings, written by Rowboat', { s: 'font-size:24px;font-weight:650' }));
    return { s: s, dy: 0, go: each(6, function (n, mv) { X.sh('y7', n, mv, [110, 110, 110, 0, 0, 0, 0]); }) };
  };

  // ---- the door of boats. Two callers at the left, their papers in the middle, the door at the right
  var DX = 930, DY = 150, DW = 230, DH = 380, R1 = 108, R2 = 372;
  var caller = function (y, name, q, bad) { return (bad ? I.stranger(150, y + 118, .88, q, 0) + part(tx(150, y + 196, '?', 26, X.C.INK, 700, 'middle'), KP(q)) : X.app([96, y + 82, 168, 84], 'app', q, { fs: 25 })) ; };
  var saying = function (y, q) { return part(k.bubble(196, y + 34, 'I am the app', 160), KP(q)); };
  // the paper of a caller, 400 x 176, its rows at their words
  var PAPER = function (y, f) { var x = 330, w = 400, h = 184, c = f.seal; return X.cert(x, y, w, h, 'Certificate', [], f.o, { seal: 0, fs: 23, grey: f.grey }) + part(text(x + 22, y + 82, 'Name:', { c: 'k' }) + tx(x + 128, y + 82, 'app', 25, X.C.INK, 700), KP(f.a)) + part(text(x + 22, y + 118, 'Ends:', { c: 'k' }) + tx(x + 128, y + 118, f.end || 'tomorrow', 23, X.C.INK, 600), KP(f.b)) + part(text(x + 22, y + 156, 'Signature:', { c: 'k' }) + I.sign(x + 142, y + 150, 1.2, c) + X.seal(x + w - 52, y + h - 62, 27, c), KP(f.c)); };
  var door = function (st, q) { return I.door(DX, DY, DW, DH, 'boats', st, q); };
  S[8] = function () {
    var s = door('', o(0, 0, ['5@proxy'])) + X.lab(DX + DW / 2, DY + DH + 42, 'The proxy of boats', o(0, 0, ['5@proxy']));
    s += caller(R1, 'app', o(0, 0, ['1@app', '3@pod'])) + saying(R1, o(1, '@say', [])) + caller(R2, '?', o(1, '@each', ['4@stranger']), 1) + saying(R2, o(1, L(1, '@app', 0) + 250, [])) + X.wire('M290,200 H920', o(1, '@say', [], 2), 'dash');
    s += PAPER(R1, { seal: X.C.BLUE, o: o(2, '@certificate', ['2@certificate']), a: o(2, '@name', []), b: o(2, '@end', []), c: o(2, '@signature', []) });
    s += X.center(330, 306, 400, 54, o(3, '@linkerd', ['3@linkerd', '3@signs']), '', { t: 'Linkerd signs' }) + part(k.tick(752, 333), KP(o(3, '@then', [], 4))) + X.arrow(326, 326, 268, 276, o(3, '@checks', [], 4), '#1F8C97') + X.lab(186, 318, 'pass of the Pod', o(3, '@pass', ['3@pass'], 4));
    s += PAPER(R2, { grey: 1, seal: STR, o: o(4, '@write', ['4@file']), a: o(4, '@write', []), b: o(4, '@file', []), c: o(4, '@signature', []) });
    s += part('<g class="own"><rect x="636" y="' + (R1 + 78) + '" width="84" height="98" rx="14" fill="none" stroke="#2F6FD8" stroke-opacity=".7" stroke-width="5"/><rect x="636" y="' + (R2 + 78) + '" width="84" height="98" rx="14" fill="none" stroke="#2F6FD8" stroke-opacity=".7" stroke-width="5"/></g>', KP(o(5, '@signatures', []))) + X.lab(DX + DW / 2, 118, 'Which seal is good?', o(5, '@question', ['5@question']));
    return { s: s, dy: 0 };
  };

  S[9] = function () {
    var s = '', D = 636, IX = 836, end = '6@anchor';
    // a wall: outside at the left, inside at the right
    s += part('<g class="own"><rect x="744" y="96" width="440" height="544" rx="18" fill="#EEF4FF" stroke="#2F5FD0" stroke-width="2.600"/></g>', KP(o(0))) + part(text(IX + 6, 136, 'Inside: the proxy of boats', { s: 'font-size:23px;font-weight:650' }), KP(o(0)));
    [['', o(0, 0, ['2@proxy'], '3@fits')], ['open', o(3, '@fits', ['3@goes'], 4)], ['shut', o(4, 0, ['4@ends'], 5)], ['', o(5, 0, [], '6@fits')], ['shut', o(6, '@fits', [])]].forEach(function (q) { s += I.door(D, 236, 150, 260, '', q[0], q[1]); });
    // the chain of questions
    s += [['Who are you?', '@chain', 'the app'], ['Who signed this?', '@questions', 'Linkerd'], ['And who says that', '@questions+500', 'this is Linkerd?']].map(function (q, i) { return X.sheet(96 + i * 34, 140 + i * 128, 400, 98, o(1, q[1], [], 2), text(120 + i * 34, 180 + i * 128, q[0], B) + text(120 + i * 34, 214 + i * 128, i < 2 ? q[2] : q[2], { c: 'k' })); }).join('') + X.sheet(198, 524, 400, 90, o(1, '@believe', ['1@believe'], 2), text(222, 578, 'Here you must believe', B), X.SKY);
    // the papers outside
    s += X.app([96, 268, 150, 78], 'app', o(3, 0, ['3@app'], '4@stranger')) + '<g id="p9a">' + X.cert(270, 230, 300, 150, 'Name: app', ['Ends: tomorrow'], o(3, 0, ['3@paper'], '4@stranger'), {}) + '</g>' + part(k.tick(300, 424) + tx(322, 432, 'the same seal', 23, X.C.DG, 650), KP(o(3, '@fits', [], '4@stranger')));
    s += I.stranger(168, 306, .9, o(4, '@stranger', [], 5), 0) + X.cert(270, 230, 300, 150, 'Name: app', ['Ends: tomorrow'], o(4, '@paper', ['4@paper'], 5), { grey: 1, seal: STR }) + part(k.xmark(300, 424) + tx(322, 432, 'a different seal', 23, X.C.DR, 650), KP(o(4, '@fit', [], 5)));
    s += X.sheet(96, 210, 440, 180, o(2, '@advance', ['2@advance', '2@starts'], 3), text(120, 262, 'Before any caller comes', { s: 'font-size:27px;font-weight:700' }) + text(120, 306, 'The proxy starts, and it gets', { c: 'k' }) + text(120, 340, 'one certificate', { c: 'k' }));
    // the certificate that was there before
    var A = [IX, 236, 316, 196];
    s += '<g id="a9">' + X.cert(A[0], A[1], A[2], A[3], 'Certificate', ['no name of a program', 'given in advance'], o(2, '@certificate', ['2@certificate', '2@believes', '3@one', '4@fit'], '5@trust'), { fs: 25 }) + X.cert(A[0], A[1], A[2], A[3], 'Trust anchor', ['no name of a program', 'given in advance'], o(5, '@trust', ['5@trust', '5@root'], '6@anchor'), { fs: 27 }) + X.cert(A[0], A[1], A[2], A[3], 'Trust anchor', ['!ended', 'given in advance'], o(6, '@anchor', []), { fs: 27, bad: 1 }) + '</g>';
    s += X.sheet(IX, 456, 316, 70, o(2, '@believes', [], 5), text(IX + 158, 499, 'It is believed at once', { a: 'middle', s: 'font-weight:650' })) + X.sheet(IX, 456, 316, 70, o(5, '@root', ['5@root']), text(IX + 158, 499, 'also: root certificate', { a: 'middle', s: 'font-weight:650' }));
    s += X.sheet(96, 190, 440, 150, o(5, '@first', ['5@first'], 6), text(120, 240, 'The first certificate', { s: 'font-size:27px;font-weight:700' }) + text(120, 280, 'All others are compared', { c: 'k' }) + text(120, 312, 'with this one', { c: 'k' })) ;
    s += X.app([96, 268, 150, 78], 'app', o(6, 0, ['6@app'])) + X.cert(270, 230, 300, 150, 'Name: app', ['Ends: tomorrow'], o(6, 0, ['6@paper']), {}) + part(k.xmark(300, 424) + tx(322, 432, 'no paper fits any more', 23, X.C.DR, 650), KP(o(6, '@fits', [])));
    s += M.call('q9', { z: 1.3 });
    return { s: s, dy: 0, go: each(6, function (n, mv) { var u = n === 2 ? L(2, '@advance', 0) : 0; if (mv && n === 2) k.fly('a9', mv, [[0, [0, -60], 0], [u - 200, [0, -60], 0], [u, [0, -60], 1, E], [u + 700, [0, 0], 1]]); else k.fly('a9', false, [[0, [0, 0], 1]]); if (n === 3) { var v = L(3, '@goes', 0); M.callTo('q9', mv, [{ at: v - 200, to: 'M590,400 H770', ms: 800, s: 'go' }, { at: v + 650, s: 'ok' }]); } else M.callOff('q9'); }) };
  };

  S[10] = function () {
    var s = '', C = [96, 96, 740, 548], A = [120, 146, 270, 128], IS = [470, 146, 270, 128], PY = 520, PX = [120, 356, 592];
    s += X.frame({ x: C[0], y: C[1], w: C[2], h: C[3] }, o(0, 0, ['2@cluster', '5@cluster']), { t: 'The cluster', icon: 'cluster', solid: 1, c: '#5F7393' });
    s += X.cert(A[0], A[1], A[2], A[3], 'Trust anchor', ['Ends: in 1 year'], o(0, 0, ['1@certificate', '4@anchor', '7@anchor']), { fs: 24 });
    // the secret key: in the cluster, then stolen, then in the safe
    s += I.safe(880, 200, 280, 300, o(4, '@key', []), 1) + part('<g id="k10">' + I.keyArt(0, 0, 1.15) + '</g>', KP(o(1, '@secret', ['1@secret', '1@key', '2@key', '3@key', '4@key']))) + I.safe(880, 200, 280, 300, o(4, '@safe', ['4@safe'])) + part(k.tick(1160, 200), KP(o(4, '@safe', [])));
    s += X.lab(255, 372, 'Its secret key', o(1, '@secret', [], 3)) + X.lab(1020, 540, 'The key of the anchor', o(4, '@safe', []));
    s += X.say(150, 442, 'signs', o(1, '@signatures', [], 2), '', 'start', 23) + part(I.sign(222, 434, 1.4, X.C.BLUE), KP(o(1, '@signatures', [], 2)));
    X.ALL.forEach(function (n, i) { var x = PX[i], w = o(2, L(2, '@start', 0) - 200 + i * 220, []); s += X.px([x, PY, 220, 100], w, { t: '', sign: 'linkerd' }) + X.cert(x + 12, PY + 12, 196, 76, n, [], o(2, L(2, '@sign', 0) + i * 160, i === 1 ? ['5@names', '7@name', '7@boats'] : ['5@names'], '4@anchor'), { fs: 24, z: 13 }) + X.cert(x + 12, PY + 12, 196, 76, n, [], o(5, L(5, '@signs', 0) + i * 160, i === 1 ? ['5@names', '7@name', '7@boats'] : ['5@names']), { fs: 24, z: 13 }); });
    s += [0, 1, 2].map(function (i) { return X.arrow(255 + i * 20, 404, PX[i] + 110, PY - 8, o(2, L(2, '@time', 0) + i * 160, [], 3), '#B0832A'); }).join('');
    // a thief
    s += I.stranger(1070, 190, 1.05, o(3, '@somebody', ['3@person'], 4), 0) + X.lab(1070, 280, 'has the key', o(3, '@steals', [], 4)) + X.ALL.map(function (n, i) { return X.cert(876, 330 + i * 98, 268, 84, 'Name: ' + n, [], o(3, L(3, '@sign', 0) + i * 200, [], 4), { bad: 1, z: 14, fs: 24 }) + part(k.xmark(1144, 332 + i * 98), KP(o(3, L(3, '@sign', 0) + i * 200, [], 4))); }).join('');
    // the issuer
    s += X.cert(IS[0], IS[1], IS[2], IS[3], 'A helper', ['Ends: in 1 year'], o(4, '@helper', ['4@helper', '5@helper'], '5@issuer'), { fs: 24 }) + X.cert(IS[0], IS[1], IS[2], IS[3], 'Issuer', ['Ends: in 1 year'], o(5, '@issuer', ['5@issuer'], '6@change'), { fs: 24 }) + X.cert(IS[0], IS[1], IS[2], IS[3], 'New issuer', ['signed by the anchor'], o(6, '@change', ['6@change'], 7), { fs: 24, 'new': 1, seal: X.C.OK }) + X.cert(IS[0], IS[1], IS[2], IS[3], 'Issuer', ['Ends: in 1 year'], o(7, 0, ['7@issuer']), { fs: 24 }) + I.stranger(785, 345, .8, o(6, '@thief', ['6@thief'], '6@change'), 0) + X.lab(232, 408, 'The proxies stay', o(6, '@proxies', ['6@proxies'], 7)) + X.arrow(394, 210, 464, 210, o(4, '@signs', ['7@signs']), X.C.BLUE);
    s += part(I.keyArt(560, 330, .85), KP(o(5, '@stays', ['5@stays']))) + [0, 1, 2].map(function (i) { return X.arrow(570 + i * 16, 364, PX[i] + 110, PY - 8, o(5, L(5, '@signs', 0) + i * 160, i === 1 ? ['7@name'] : []), X.C.BLUE); }).join('');
    s += X.lab(232, 408, 'A chain of three', o(7, '@chain', ['7@chain']));
    return { s: s, dy: 0, go: each(7, function (n, mv) { var a = [255, 316], b = [1010, 200 + 100 - 64], f = [1020, 350], u; b = [930, 200];
      if (mv && n === 3) { u = L(3, '@steals', 0); k.fly('k10', mv, [[0, a, 1], [u - 100, a, 1, E], [u + 800, b, 1]]); } else if (mv && n === 4) { u = L(4, '@key', 0); k.fly('k10', mv, [[0, b, 0], [60, a, 0], [200, a, 1], [u, a, 1, E], [u + 700, f, 1]]); } else k.fly('k10', false, [[0, n < 3 ? a : n === 3 ? b : f, 1]]); }) };
  };

  S[11] = function () {
    var s = '', X0 = 400, X1 = 1096, Y = [100, 282, 464], H = 150, N = ['Trust anchor', 'Issuer', 'Name: boats'], g3 = o(3, 0);
    // why an end at all: a stolen key
    s += X.cert(96, 130, 330, 190, 'Name: boats', ['Ends: ?'], o(1, 0, ['1@file'], 2), { fs: 28, gap: 40 }) + I.stranger(900, 230, 1.2, o(1, '@thief', ['1@thief'], 3), 0) + '<g id="p11">' + part(I.keyArt(105, 60, 1.3), KP(o(1, '@steal', [], 3))) + X.lab(105, 120, 'its secret key', o(1, '@secret', ['1@key', '2@key'], 3)) + '</g>';
    s += X.sheet(96, 400, 1088, 100, o(2, '@stolen', ['2@all'], 3), text(120, 442, 'With no end', B) + part('<g class="own"><path d="M352,450 H1120" stroke="#B4553F" stroke-width="20"/><path d="M1118,430 l30,20 l-30,20 z" fill="#B4553F"/></g>', KP(o(2, '@all', [], 3))) + text(120, 474, 'good for all time', { c: 'k', s: 'font-size:21px' })) + X.sheet(96, 520, 1088, 100, o(2, '@end', ['2@short'], 3), text(120, 562, 'With an end', B) + '<g class="own"><rect x="352" y="560" width="70" height="20" rx="6" fill="#3F8F5F"/></g>' + text(120, 594, 'good for a short time', { c: 'k', s: 'font-size:21px' })) + X.cert(96, 130, 330, 190, 'Name: boats', ['Ends: tomorrow'], o(2, 0, ['2@date'], 3), { fs: 28, gap: 40 });
    // the three papers and their lines of time
    N.forEach(function (a, i) { var w = i === 2 ? o(3, 0, ['3@name'], '6@end') : o(4, i ? '@issuer' : '@anchor', ['4@' + (i ? 'issuer' : 'anchor'), '5@two'], '6@end'), r = ['Lives 1 year', 'Lives 1 year', 'Lives 1 day'][i]; s += X.cert(96, Y[i], 270, H, a, [r], w, { fs: 25 }) + X.cert(96, Y[i], 270, H, a, ['!ended'], o(6, '@end', []), { fs: 25, bad: 1 }); });
    s += part('<g class="own"><path d="M' + X0 + ',628 H' + (X1 + 60) + '" stroke="#8794AE" stroke-width="2.600"/><path d="M' + X0 + ',620 v16 M' + X1 + ',620 v16" stroke="#8794AE" stroke-width="2.600"/></g>', KP(o(3, 0))) + part(tx(X0, 606, 'install', 21, '#3A4866', 600), KP(o(3, 0))) + part(tx(X1 + 8, 606, '1 year', 21, '#3A4866', 600), KP(o(4, '@year')));
    [0, 1].forEach(function (i) { var y = Y[i] + H / 2 - 16, id = 'l11' + i; s += part('<clipPath id="' + id + 'c"><rect x="' + X0 + '" y="' + y + '" width="' + (X1 - X0) + '" height="34" rx="9"/></clipPath><g class="own" clip-path="url(#' + id + 'c)"><g id="' + id + '"><rect x="' + X0 + '" y="' + y + '" width="' + (X1 - X0) + '" height="34" fill="' + ['#4F78C8', '#7C9BDB'][i] + '"/></g></g>', KP(o(4, i ? '@issuer' : '@anchor', []))) + part(tx(X1 + 34, y + 27, '?', 34, X.C.DR, 750, 'middle'), KP(o(5, '@renews', [], 6))); });
    // the days: ten bars, a gap, and the last ones
    var y = Y[2] + H / 2 - 16, bar = function (x, w, q) { return part('<g class="own"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="34" rx="7" fill="#3F8F5F"/></g>', KP(q)); }, u0 = L(3, '@makes', 0); s += bar(X0, 44, o(3, '@one', [])); for (var i = 1; i < 6; i++) s += bar(X0 + i * 48, 44, o(3, u0 + i * 260, [])); s += part(tx(X0 + 340, y + 26, 'each day a new one ...', 22, X.C.DG, 650), KP(o(3, u0 + 1700, []))) + [0, 1, 2].map(function (j) { return bar(X1 - 4 - (3 - j) * 32 - 8, j === 2 ? 40 : 30, o(5, 0)); }).join('');
    s += X.say(X0, Y[0] + 30, 'Nobody renews these two for you', o(5, '@nobody', ['5@nobody'], 6), 'bad') + part('<g class="own"><path d="M' + X1 + ',96 V636" stroke="#B4553F" stroke-width="5"/></g>', KP(o(6, '@longer', []))) + X.say(X1 - 14, Y[0] + 30, 'All end at the same second', o(6, '@same', []), 'bad', 'end') + Y.map(function (v) { return part(k.xmark(X1, v + H / 2), KP(o(6, '@end', []))); }).join('');
    return { s: s, dy: 0, go: each(6, function (n, mv) { [0, 1].forEach(function (i) { var w = n === 4 ? L(4, i ? '@issuer' : '@anchor', 0) + 200 : 0; if (mv && n === 4) k.fly('l11' + i, mv, [[0, [-700, 0], 1], [w, [-700, 0], 1, 'linear'], [w + 1500, [0, 0], 1]]); else k.fly('l11' + i, false, [[0, [0, 0], 1]]); }); var v = n === 1 ? L(1, '@steal', 0) : 0; if (mv && n === 1) k.fly('p11', mv, [[0, [180, 190], 0], [v - 200, [180, 190], 0], [v, [180, 190], 1, E], [v + 900, [600, 180], 1]]); else k.fly('p11', false, [[0, [600, 180], 1]]); }) };
  };
})();
