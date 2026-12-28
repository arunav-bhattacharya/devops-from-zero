/* Steps 12 to 16: what still works after the end, the restart, the warning that nobody read, the repair. Times and output: redo/brief/runs/d60 (end.log, film.log). */
(function () {
  var k = KIT, S = k.S, M = k.mesh, X = k.rb, I = k.ident, t = k.work, part = k.part, text = k.text, L = k.when, KP = t.KP, B = t.B, o = X.o, c = X.c, each = X.each, tx = M.tx, mo = k.mo, G = X.geo(), E = 'cubic-bezier(.45,0,.2,1)', LK = { t: '', sign: 'linkerd' };

  // ---- one line of time with the real minutes: 0 = the end of the anchor, 4 minutes after it
  S[12] = function () {
    var s = '<g id="y12">', A = [96, 110, 300, 120], Z = [884, 110, 300, 120], yL = 170, T0 = 420, MIN = 172, TX = function (m) { return T0 + m * MIN; };
    var side = function (q, n, now) { var L1 = n === 'app'; return X.podBox(q[0], q[1], q[2], q[3], o(0), { name: n }) + X.px([q[0] + 12, q[1] + 38, q[2] - 24, 70], o(0, 0, now), LK) ; };
    s += side(A, 'app', ['1@proxy', '2@proxies']) + side(Z, 'boats', ['1@proxy', '2@proxies']);
    var ce = function (x, q, f) { return X.cert(x, 246, 300, 58, f && f.bad ? 'Name: ended' : 'Name: good', [], q, Object.assign({ z: 11, fs: 22 }, f)); };
    s += [A[0], Z[0]].map(function (x) { return ce(x, o(1, '@date', ['1@date', '3@papers'], '4@test')) + ce(x, o(4, '@test', ['5@paper']), { bad: 1 }); }).join('');
    s += X.wire('M400,' + yL + ' H880', o(2, '@line', ['2@line'], '5@closed'), 'ok') + X.lab(640, 132, 'a line: one connection', o(2, '@connection', ['2@connection'], 3)) + X.lab(640, 132, 'papers only at its start', o(3, '@start', ['3@start'], 4)) + X.lab(640, 132, 'the open line goes on', o(4, '@arrived', ['4@arrived'], 5));
    s += part(k.tick(410, 275) + k.tick(870, 275), KP(o(3, '@papers', [], '4@test'))) + X.wire('M400,' + yL + ' H880', o(5, '@closed', [], '5@new'), 'dash') + X.lab(640, 132, 'quiet: closed', o(5, '@closed', [], '5@new')) + X.wire('M400,' + yL + ' H620', o(5, '@new#1'), 'red') + part('<g transform="translate(640 ' + yL + ') scale(1.5)">' + k.xmark(0, 0) + '</g>', KP(o(5, '@new#1', []))) + X.lab(640, 132, 'a new line: refused', o(5, '@valid', [], 6)) + [0, 1, 2, 3].map(function (i) { return k.dot('d12' + i, X.C.OK); }).join('') + '</g>';
    // the chart
    s += X.sheet(96, 330, 1088, 310, o(4, 0), '') + part('<g class="own"><path d="M130,592 H1150" stroke="#8794AE" stroke-width="2.600"/>' + [0, 1, 2, 3, 4].map(function (m) { return '<path d="M' + TX(m) + ',585 v14" stroke="#8794AE" stroke-width="2.600"/>'; }).join('') + '</g>' + [1, 2, 3, 4].map(function (m) { return tx(TX(m), 624, m + ' min', 20, '#3A4866', 600, 'middle'); }).join(''), KP(o(4, 0))) + part('<g class="own"><path d="M' + T0 + ',344 V592" stroke="#B4553F" stroke-width="4"/></g>' + tx(T0, 624, 'the anchor ends', 20, X.C.DR, 700, 'middle'), KP(o(4, '@test', [])));
    var lane = function (i, a, q) { return part(tx(120, 372 + i * 58, a, 22, X.C.INK, 650), KP(q)); }, tk = '', i; for (i = -21; i <= 120; i++) if (i) tk += '<path d="M' + (T0 + i * MIN / 30).toFixed(1) + ',350 v30" stroke="#3F8F5F" stroke-width="3"/>';
    s += lane(0, 'Open line, in use', o(4, 0, ['4@test'])) + part('<clipPath id="c12"><rect id="c12r" x="288" y="340" width="' + (TX(4) - 284) + '" height="50"/></clipPath><g clip-path="url(#c12)"><g class="own">' + tk + '</g></g>', KP(o(4, 0)));
    s += lane(1, 'Quiet line', o(5, 0, ['5@line'])) + part('<g class="own"><rect x="290" y="412" width="' + (TX(22 / 60) - 290) + '" height="22" rx="6" fill="#A9B4C8"/></g>' + tx(TX(22 / 60) + 14, 430, 'closed after 22 seconds at most', 21, '#3A4866', 600), KP(o(5, '@closed', [])));
    s += lane(2, 'New line', o(5, '@new#1', ['5@new#1'])) + part('<g class="own"><rect x="' + TX(4 / 60) + '" y="466" width="' + (TX(4) - TX(4 / 60)) + '" height="30" rx="7" fill="#F9E1DB"/></g>' + k.xmark(TX(4 / 60) + 4, 481) + tx(TX(4 / 60) + 32, 489, 'refused from the first try, after 4 seconds', 21, X.C.DR, 650), KP(o(5, '@needs', [])));
    s += lane(3, 'List of the Pods', o(6, 0, [])) + part('<g class="own">' + [-.6, -.1].concat([0, 1, 2, 3, 4, 5, 6, 7, 8].map(function (q) { return .3 + q * .43; })).map(function (m) { return X.lampS(TX(m), 539, 13); }).join('') + '</g>', KP(o(6, 0, [])));
    // the night
    s += X.sheet(430, 220, 420, 92, o(6, '@guest', ['6@guest']), k.known('phone', 480, 266, 52) + text(524, 258, 'The first guest:', B) + tx(524, 292, 'Sorry, no boats now', 23, X.C.DR, 700), X.RED) + X.sheet(430, 220, 420, 92, o(6, '@night', ['6@night'], '6@guest'), X.moon(480, 266, 28) + text(524, 258, 'In the night: no call', B) + text(524, 290, 'so no line stays open', { c: 'k', s: 'font-size:21px' }));
    return { s: s, dy: 0, go: each(6, function (n, mv) { X.sh('y12', n, mv, [120, 120, 120, 120, 0, 0, 0]); [0, 1, 2, 3].forEach(function (i) { if (n === 2 || n === 4) k.along('d12' + i, 'M400,' + yL + ' H880', mv, L(n, n === 2 ? '@calls' : '@call', 0) + i * (n === 2 ? 260 : 620), 800); else k.see('d12' + i, 0); }); var W = TX(4) - 284; if (n === 4 && mv) { var u = L(4, '@call', 0); k.fly('c12r', mv, [[0, [-W, 0], 1], [u, [-W, 0], 1, 'linear'], [u + 3400, [0, 0], 1]]); } else k.fly('c12r', false, [[0, [0, 0], 1]]); }) };
  };

  // step 13: two Pods of boats; the center at the right cannot sign
  S[13] = function () {
    k.dir = 'rowboat';
    var g = X.geo({ w: 836, pod: 300, px: 92, old: 1 }), s = '', N = g.pod.neu, q0 = o(2, '@pod', ['2@pod', '3@proxy']);
    s += X.frame(g, o(0)) + X.pods(g, o(0), { px: 1, look: LK, now: { 'boats.pod': ['1@boats', '4@old', '5@old'], 'app.pod': ['5@programs'], 'booking.pod': ['5@programs'] } });
    s += X.podBox(N[0], N[1], N[2], N[3], q0, { bad: 1, name: 'boats, new', right: '' }) + X.px(g.px.neu, q0, { t: '', sign: 'linkerd', dash: 1, c: ['#F6F8FC', '#8A93A5'] }) + part(k.crate(g.app.neu[0], g.app.neu[1], g.app.neu[2], g.app.neu[3], '', { c: '#B9C0CD' }) + tx(g.app.neu[0] + g.app.neu[2] / 2, g.app.neu[1] + 39, 'waits', 22, X.C.INK, 650, 'middle'), KP(o(2, '@pod', ['3@program', '3@waits'])));
    s += X.center(952, 120, 232, 76, o(0, 0, ['2@linkerd']), '') + X.cert(952, 214, 232, 118, 'Issuer', ['!ended'], o(2, '@issuer', ['2@ended']), { bad: 1, fs: 24 });
    s += X.wire('M917,314 H942 V158 H950', o(2, '@asks'), 'dash') + X.say(1068, 366, 'signs nothing', o(2, '@nothing', []), 'bad', 'middle', 22);
    s += X.line(g, 'boats', o(5, '@lines'), 'red') + part(k.xmark(g.mid, 206), KP(o(5, '@fail', []))) + part(k.tick(g.pod.app[0] + 288, g.pod.app[1] + 10) + k.tick(g.pod.booking[0] + 288, g.pod.booking[1] + 10) + k.tick(g.pod.boats[0] + 288, g.pod.boats[1] + 10), KP(o(5, '@go', []))) + part(k.xmark(N[0] + 288, N[1] + 10), KP(o(3, '@zero', [])));
    s += X.term(o(1, 0)) + c(0, '$ kubectl rollout restart deployment/boats', o(1, '@starts', ['1@starts'], 3)) + c(1, 'deployment.apps/boats restarted', o(1, '@again#2', [], 3));
    s += c(0, '$ kubectl get pods', o(3, 0)) + c(1, X.LIST[0], o(3, 60)) + [1, 2, 3].map(function (i) { return c(1 + i, X.run(X.LIST[i]), o(3, 120, i === 2 ? ['4@old', '5@old'] : [])); }).join('') + c(5, 'boats-...                  0/2     Init:1/2  0', o(3, 180, [], '3@zero')) + c(5, 'boats-...                  ' + X.R('0/2') + '     Init:1/2  0', o(3, '@zero', ['3@zero', '4@new', '5@new#2']), { bad: 1 });
    return { s: s, dy: 0 };
  };

  S[14] = function () {
    k.dir = 'rowboat';
    var s = '', X0 = 130, W = 1010, XE = X0 + W, Y = 330, D = function (d) { return X0 + W * d / 365; }, y1 = Y + 62, y2 = Y + 122, i, a = '', b = '';
    s += part('<g class="own"><path d="M' + X0 + ',' + Y + ' H' + XE + '" stroke="#8794AE" stroke-width="5" stroke-linecap="round"/><circle cx="' + X0 + '" cy="' + Y + '" r="10" fill="#5F6F8C"/></g>' + tx(X0 - 8, Y - 26, 'install', 22, '#3A4866', 650), KP(o(0))) + part('<g class="own"><circle cx="' + XE + '" cy="' + Y + '" r="13" fill="#B4553F"/></g>' + tx(XE + 14, Y - 26, 'the end', 22, X.C.DR, 700, 'end'), KP(o(1, '@date', [])));
    s += part('<g class="own"><rect x="' + D(305) + '" y="' + (Y - 9) + '" width="' + (XE - 14 - D(305)) + '" height="18" rx="6" fill="#E9B94C"/><path d="M' + D(305) + ',' + (Y - 34) + ' V' + (Y + 16) + '" stroke="#B08A3E" stroke-width="5"/></g>' + tx(D(305) - 12, Y - 26, '60 days before', 22, '#7D5F1F', 700, 'end'), KP(o(1, '@sixty', [])));
    s += X.term(o(1, '@warning'), { y: 96, h: 176, t: 'What linkerd check says in these 60 days' }) + c(0, '$ linkerd check', o(1, '@warning', ['2@check']), { y: 96 }) + c(1, X.H('‼ trust anchors are valid for at least 60 days'), o(1, '@warning+200', ['1@warning', '2@output', '4@date']), { y: 96 }) + c(2, '    * ... root.linkerd.cluster.local will expire on ...', o(1, '@warning+300', ['2@output', '4@date']), { y: 96 });
    for (i = 0; i < 52; i++) { var x = X0 + i * W / 52; a += '<rect x="' + (x + 2) + '" y="' + (y1 - 14) + '" width="' + (W / 52 - 5) + '" height="28" rx="4" fill="#fff" stroke="#A9B4C8" stroke-width="1.800" stroke-dasharray="4 3"/>'; b += X.lampS(x + W / 104, y2 + 34, 9); }
    s += part('<g class="own">' + a + '</g>' + tx(X0, y1 + 46, 'linkerd check, each week: nobody started it', 22, X.C.DR, 650), KP(o(2, '@nobody', []))) + part('<g class="own">' + b + '</g>' + tx(X0, y2 + 76, 'The list of the Pods: green in each week', 22, X.C.DG, 650), KP(o(3, '@lights', [])));
    s += X.cal(864, 524, 320, 116, 'The team, each week', 'the end date', o(4, '@write', ['4@write', '4@week']), { c: X.C.OK, z: 27 }) + part('<g class="own"><ellipse cx="1024" cy="600" rx="104" ry="27" fill="none" stroke="#3F8F5F" stroke-width="4.500"/></g>', KP(o(4, '@looks', [])));
    return { s: s, dy: 0 };
  };

  var FLAGS = ['  --identity-trust-anchors-file new/ca.crt \\', '  --identity-issuer-certificate-file new/issuer.crt \\', '  --identity-issuer-key-file new/issuer.key \\', '  | kubectl apply -f -'];
  S[15] = function () {
    k.dir = 'rowboat';
    var s = X.term(o(0), { y: 96, h: 308 }), y = { y: 96 };
    s += c(0, '$ ./certificates.sh new "1 year"', o(1, '@script', ['1@script'], 3), y) + c(1, 'ca.crt, issuer.crt, issuer.key: good for 1 year', o(2, 0, ['2@files', '2@year'], 3), y);
    s += c(0, '$ linkerd upgrade \\', o(3, 0, ['3@upgrade'], 5), y) + FLAGS.map(function (f, i) { return c(1 + i, f, o(3, 80 + i * 60, ['3@gives'], 5), y); }).join('') + c(5, 'These pods do not have the current trust bundle and must be restarted.', o(4, '@refuses', ['4@refuses'], 5), { y: 96, bad: 1 }) + c(6, 'Use the --force flag to proceed anyway ...', o(4, '@refuses+150', ['4@warning'], 5), y) + c(5, 'secret/linkerd-config-overrides configured', o(5, '@force', []), y);
    s += t.typ('c15', 108, X.Y(0, 96), 1064, '$ linkerd upgrade --force \\', o(5, 0, ['5@force']), Math.max(150, L(5, '@nothing', 0)), 44) + FLAGS.map(function (f, i) { return c(1 + i, f, o(5, L(5, '@adds', 0) + i * 60, []), y); }).join('');
    // the new papers, the center, the old proxies
    var PX = [96, 270, 444], put = function (i, id, inner) { return '<g id="' + id + '">' + inner + '</g>'; };
    s += put(0, 'n150', X.cert(96, 430, 220, 96, 'Anchor', ['1 year'], o(1, '@anchor', ['1@anchor', '2@files', '3@gives']), { 'new': 1, seal: X.C.OK, z: 15 })) + put(1, 'n151', X.cert(96, 540, 220, 96, 'Issuer', ['1 year'], o(1, '@issuer', ['1@issuer', '2@files', '3@gives']), { 'new': 1, seal: X.C.OK, z: 15 })) + part(I.keyArt(376, 588, .75), KP(o(1, '@issuer', [])));
    s += X.sheet(440, 452, 330, 130, o(2, '@openssl', ['2@openssl'], 3), k.known('certificate', 490, 517, 54) + text(530, 508, 'openssl', { s: 'font-size:26px;font-weight:700' }) + text(530, 542, 'makes certificates', { c: 'k' }));
    s += X.center(470, 480, 250, 96, o(3, 0, ['3@linkerd', '4@linkerd'])) + X.arrow(322, 478, 462, 512, o(3, '@gives', []), X.C.OK) + X.arrow(430, 588, 464, 556, o(3, '@gives', []), X.C.OK);
    s += X.ALL.map(function (n, i) { var y0 = 424 + i * 74; return X.px([850, y0, 334, 64], o(4, '@old', ['4@proxies']), { t: '', c: ['#EEF1F6', '#8A93A5'] }) + part(k.known('linkerd', 884, y0 + 32, 36, { c: '#8A93A5' }) + tx(914, y0 + 40, n + ': old anchor', 22, X.C.INK, 650) + M.badgeS(1156, y0 + 32, 'certificate', 28).replace(/#1F2A44/g, '#8A93A5'), KP(o(4, '@old', []))) + X.arrow(726, 528, 842, y0 + 32, o(4, '@refuses', [], 5), '#A9B4C8'); }).join('');
    s += part(k.xmark(784, 528), KP(o(4, '@refuses', [], 5))) + X.lab(595, 446, 'Nothing works, so nothing can break', o(5, '@break', []));
    return k.typed({ s: s, dy: 0 }, 5);
  };

  S[16] = function () {
    k.dir = 'rowboat';
    var s = '', NEW = { t: '', sign: 'linkerd', badge: 'certificate' };
    s += X.frame(G, o(0, 0, [], 3)) + X.pods(G, o(0, 0, [], 3), { px: 1, look: { t: '', sign: 'linkerd', c: ['#EEF1F6', '#8A93A5'] }, now: { 'app.pod': ['1@programs'], 'boats.pod': ['1@programs'], 'booking.pod': ['1@programs'] } });
    s += X.ALL.map(function (n, i) { var q = o(1, L(1, '@reads', 0) + i * 250, ['1@anchor'], 3); return X.px(G.px[n], q, { t: '', sign: 'linkerd' }) + part(M.badgeS(G.px[n][0] + (n === 'app' ? 104 : 8), G.px[n][1] + 54, 'certificate', 34).replace(/#1F2A44/g, '#3F8F5F'), KP(Object.assign({}, q, { now: ['1@anchor'] }))); }).join('');
    s += X.lab(604, 134, 'Each proxy reads the new anchor', o(1, '@reads', [], 2)) + X.line(G, 'boats', o(2, '@asks', [], 3), 'pipe') + X.line(G, 'booking', o(2, '@asks', [], 3), 'pipe') + X.phone(470, 98, 184, 118, ['Boat rented'], o(2, '@phone', ['2@phone'], 3), 'ok');
    s += X.term(o(0)) + c(0, '$ kubectl rollout restart deployment', o(1, '@third', ['1@starts'], 3)) + X.ALL.map(function (n, i) { return c(1 + i, 'deployment.apps/' + n + ' restarted', o(1, L(1, '@programs', 0) + i * 150, [], 3)); }).join('');
    s += c(4, '$ curl localhost:8600/rent', o(2, '@asks', ['2@asks'], 3)) + c(5, X.K('Boat rented: boat 7, from version 1'), o(2, '@boat#2', ['2@rented'], 3));
    s += c(0, '$ openssl x509 -noout -enddate -in new/ca.crt', o(3, 0, ['3@reads'])) + c(1, 'notAfter=Dec 28 ... 2027 GMT', o(3, '@date', ['3@date']));
    // the new chain, and the calendar of the team
    var P = [['Trust anchor', 'Dec 28, 2027', '3@anchor'], ['Issuer', 'Dec 28, 2027', ''], ['Name: boats', '1 day', '']]; P.forEach(function (p, i) { s += X.cert(96 + i * 384, 110, 320, 116, p[0], ['Ends: ' + p[1]], o(3, 0, p[2] ? ['3@anchor', '3@year'] : []), { 'new': 1, seal: X.C.OK, fs: 24 }) + (i ? X.arrow(96 + i * 384 - 58, 168, 96 + i * 384 - 8, 168, o(3, 0), X.C.OK) : ''); });
    s += X.cal(652, 252, 532, 128, 'Calendar of the team', '', o(4, 0)) + part(tx(796, 345, 'Oct 28: renew', 25, X.C.INK, 650, 'middle'), KP(o(4, '@second', []))) + part(tx(1048, 345, 'Dec 28: the end', 25, X.C.INK, 650, 'middle'), KP(o(4, '@writes', [])));
    s += X.lab(330, 316, 'Two notes, two months apart', o(4, '@earlier', ['4@earlier'], 5)) + X.sheet(96, 262, 532, 108, o(5, '@asks', ['5@mesh']), text(362, 326, 'Do we need this mesh at all?', { a: 'middle', s: 'font-size:28px;font-weight:700' }), X.SKY);
    return { s: s, dy: 0 };
  };
})();
