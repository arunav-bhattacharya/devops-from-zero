/* Steps 19 to 23: all parts in one map, when a tag is enough, dos and don'ts, one price for Alice, the turn of the viewer. */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, text = k.text, L = k.when, KP = t.KP, B = t.B, NAVY = k.NAVY, each = k.each, D = k.tokd, W = k.W18, BLUE = '#2F6FD8', GREEN = k.GREEN;

  S[19] = function () {
    var s = '', A = W.LAP, R = [452, 96, 326, 550], ix = 476, Y1 = 158, Y2 = 398, IW = 118, IH = 126, TX = 612, q1 = W.S1, q2 = W.S2, lx = A[0] + 26, lw = A[2] - 52;
    s += k.hole18(R[0], R[1], R[2], R[3], [], { on: 1, off: '5@registry', wait: '@all' }) + t.txt(R[0] + R[2] / 2, R[1] + R[3] / 2 + 8, 'Registry', { on: 1, off: 4, wait: '@all' }, { a: 'middle', s: 'font-size:27px;font-weight:650' }) + k.hole18(q1[0], q1[1], q1[2], 550, ['Servers'], { on: 1, off: 5, wait: '@all' }, 'font-size:27px;font-weight:650');
    // the laptop: the steps, the stack, the image
    s += part('<rect class="hl" x="' + (A[0] - 7) + '" y="' + (A[1] - 7) + '" width="' + (A[2] + 14) + '" height="' + (A[3] + 14) + '" rx="23"/><rect class="own" x="' + A[0] + '" y="' + A[1] + '" width="' + A[2] + '" height="' + A[3] + '" rx="16" fill="#F3F6FB" stroke="#46536E" stroke-width="4"/>' + k.known('laptop', A[0] + 36, 128, 36) + text(A[0] + 64, 136, 'The laptop', B), KP({ on: 1, now: [], wait: 0 }));
    s += k.duoI('source', lx, 160, lw, 'The steps', 'Dockerfile', { on: 2, now: ['2@step'], wait: '@step' }) + t.ar('M' + (lx + lw / 2) + ',258 V276', [lx + lw / 2, 288], { on: 2, now: [], wait: '@layer' }, NAVY, { a: 90 });
    s += k.stack(lx, 296, lw, [{ k: 89, t: 'price.py', o: { on: 2, now: ['2@layer', '2@stack'], wait: '@layer' } }, { k: 'app', t: 'app.py', o: { on: 2, now: ['2@layer', '2@stack'], wait: '@layer' } }, { k: 'app', t: '/app', o: { on: 2, now: ['2@layer', '2@stack'], wait: '@layer' } }, { k: 'base', t: 'The base', n: 4, h: 72, o: { on: 2, now: ['2@stack'], wait: '@stack' } }], { h: 44 }).s;
    s += t.txt(lx + lw / 2, 556, 'The image', { on: 2, wait: '@image' }, { a: 'middle', s: 'font-size:26px;font-weight:700' }) + k.digest(0, lx, 576, lw, 'sha256:cce9...', { on: 3, now: ['3@digest'], wait: '@digest' }, { kind: 89, h: 48, fs: 21 });
    // the registry with two images. The label moves, the plate does not
    s += k.store(0, R[0], R[1], R[2], R[3], 'Registry', { on: 5, now: ['5@registry'], wait: '@registry' }, { shelves: [338, 578] });
    s += k.img(0, ix, Y1, IW, IH, 79, { on: 4, now: ['4@image'], wait: '@image' }) + k.digest(0, ix, Y1 + IH + 6, 160, '1da0...', { on: 4, now: [], wait: '@image' }, { kind: 79, h: 40, fs: 21 }) + k.img(0, ix, Y2, IW, IH, 89, { on: 4, now: ['4@different', '6@image'], wait: '@tomorrow' }) + k.digest(0, ix, Y2 + IH + 6, 160, 'cce9...', { on: 4, now: ['7@content'], wait: '@tomorrow' }, { kind: 89, h: 40, fs: 21 });
    s += '<g id="t19">' + part(k.tagD(TX, Y1 + 38, 'latest', { fs: 22, h: 42 }), KP({ on: 4, now: ['4@tag', '6@label'], wait: '@tag' })) + '</g>' + k.label18(0, TX, Y2 + 78, '1.1', { on: 5, now: [], wait: '@images' }, { fs: 22, h: 42 });
    // the servers, each with its question
    [1, 2].forEach(function (n) { var q = n === 1 ? q1 : q2, y = q[1], ask = n === 1 ? 'nailbox:latest' : 'nailbox@sha256:cce9...', o = n === 1 ? [6, '@asks', '@gets'] : [7, '@asks', '@gets'];
      s += k.server18(n, { on: 5, now: ['5@server', n === 1 ? '6@server' : '7@server'], wait: '@server' });
      s += part('<rect class="own" x="' + (q[0] + 26) + '" y="' + (y + 58) + '" width="280" height="40" rx="8" fill="#E9EFF9"/><text class="mono" x="' + (q[0] + 166) + '" y="' + (y + 85) + '" text-anchor="middle" style="font-size:20px;font-weight:650">' + ask + '</text>', KP({ on: o[0], now: [], wait: o[1] })) + k.img(0, q[0] + 26, y + 108, 118, 136, 89, { on: o[0], now: [], wait: o[2] }) + part(text(q[0] + 164, y + 160, n === 1 ? 'The label' : 'Always', B) + text(q[0] + 164, y + 194, n === 1 ? 'is here today' : 'this content', { c: 'k' }), KP({ on: o[0], now: [], wait: o[2] })); });
    [[q1, '6@asks'], [q2, '7@asks']].forEach(function (q) { s += part(text(q[0][0] + 166, q[0][1] + 142, 'It gets the layers', { a: 'middle', s: 'font-size:24px;font-weight:650' }) + text(q[0][0] + 166, q[0][1] + 174, 'that it does not have', { a: 'middle', s: 'font-size:22px' }), KP({ on: 5, off: q[1], now: [], wait: '@layers' })); });
    s += t.txt(q2[0] + 164, q2[1] + 228, 'or an error', { on: 7, wait: '@error' }, { c: 'k' });
    s += t.ar('M400,430 H432', [444, 430], { on: 5, now: [], wait: '@registry' }, NAVY) + k.dot('q19a', BLUE) + k.dot('q19b', k.IMG[89]) + part('<path class="own" d="M848,230 H814 V457 H748" fill="none" stroke="' + BLUE + '" stroke-width="3" stroke-dasharray="7 6"/>', KP({ on: 6, off: 7, now: [], wait: '@asks' })) + part('<path class="own" d="M848,550 H640" fill="none" stroke="' + k.IMG[89] + '" stroke-width="3.400"/>', KP({ on: 7, now: [], wait: '@asks' }));
    return { s: s, dy: 0, go: each(7, function (n, mv) { var b = [0, Y2 - Y1 - 16]; if (n < 4) k.go('t19', false, [[0, [0, 0]]]); else if (n === 4 && mv) { var u = L(4, '@tomorrow', 0) + 300; k.go('t19', mv, [[0, [0, 0]], [u, [0, 0]], [u + 1100, b]]); } else k.go('t19', false, [[0, b]]);
      k.along('q19a', 'M848,230 H814 V457 H594', n === 6 && mv, n === 6 ? L(6, '@asks', 0) : 0, 1500); k.along('q19b', 'M848,550 H638', n === 7 && mv, n === 7 ? L(7, '@asks', 0) : 0, 1100); }) };
  };

  S[20] = function () {
    var s = '', X = 146, WD = 474, RX = 748, RW = 436, Y = [124, 306, 488], Q = [
      ['A test on your laptop?', 'Only you see it', 2, '@test', '@own', 'tag', 'A tag is enough', 'nailbox:latest', 2, '@tag', '@enough'],
      ['A base image?', 'You want the newest corrections', 3, '@base', '@corrections', 'tag', 'A tag that moves', 'python:3.13-slim', 4, '@tag', '@python'],
      ['A server for customers?', 'All must see the same shop', 5, '@server', '@customers', 'digest', 'A version and a digest', 'For people, and for the server', 6, '@version', '@digest']];
    Q.forEach(function (r, i) { var y = Y[i], g = { on: r[8], now: [r[8]], wait: r[9] };
      s += k.num(112, y + 47, i + 1, { on: 1, wait: L(1, '@three', 0) + i * 200 }) + part('<rect class="own" x="' + X + '" y="' + y + '" width="' + WD + '" height="94" rx="10" fill="#fff" fill-opacity=".6" stroke="#A9B9D6" stroke-width="1.800" stroke-dasharray="8 7"/>', KP({ on: 1, off: r[2] + r[3], now: [], wait: L(1, '@three', 0) + i * 200 }));
      s += k.duo(X, y, WD, r[0], r[1], { on: r[2], now: [r[2]], wait: r[3] }, '#8DA3C4', {}, { on: r[2], wait: r[4] });
      s += t.ar('M' + (X + WD + 10) + ',' + (y + 47) + ' H' + (RX - 24), [RX - 12, y + 47], g, GREEN) + part(text((X + WD + RX) / 2, y + 34, 'Yes', { a: 'middle', s: t.bold }), KP(Object.assign({}, g, { now: [] })));
      s += k.duoI(r[5], RX, y, RW, r[6], r[7], g, {}, { on: r[8], wait: r[10] }); });
    s += t.txt(RX + 94, 436, 'But test each new build', { on: 4, wait: '@but' }, { s: 'font-size:24px;font-weight:650' });
    return { s: s, dy: 6 };
  };

  S[21] = function () {
    return { s: k.dos([
      ['Give each build its own version', 'You can say which one runs', 2, '@give', '@say'],
      ['Start servers with a digest', 'Each one has the same content', 3, '@start', '@same'],
      ['Keep the digests in Git', 'They are your way back', 4, '@keep', '@way']], [
      ['Use latest on a server', 'Nobody sees which build it is', 5, '@use', '@nobody'],
      ['Push one version two times', 'Old and new look equal', 6, '@push', '@old'],
      ['Copy a password into an image', 'A later step only hides it', 7, '@copy', '@later']]) + k.duo(652, 120, 532, 'For clear versions', 'Three things to do, three to avoid', { on: 1, off: 2, wait: '@rules' }), dy: 0 };
  };

  S[22] = function () {
    var s = '', J = [700, 954], w = 226, i;
    s += k.nbPhone(96, 96, 280, 440, { on: 1, now: ['3@page'], wait: 0 }, [['Drill', '89', { on: 3, wait: '@eighty' }, 'ok'], ['Drill', '89', { on: 3, wait: '@eighty#2' }, 'ok'], ['Back', '10 euros', { on: 4, wait: '@ten' }, 'ok']]);
    s += part(k.drillD(236, 300, 1.5), KP({ on: 1, off: '3@eighty', now: [], wait: 0 }));
    s += t.who('Alice', 520, 250, 1.7, { on: 1, now: ['1@alice', '3@alice'], wait: 0 }, {}, 0) + t.txt(520, 282, 'Alice', { on: 1, wait: 0 }, { a: 'middle', s: 'font-size:25px;font-weight:650' });
    J.forEach(function (x, i) { s += part('<rect class="hl" x="' + (x - 9) + '" y="89" width="' + (w + 18) + '" height="394" rx="30"/>' + k.jarD(x, 96, w, 380, '89', 'cce9ac...', { name: 'Server ' + (i + 1) }), KP({ on: 2, now: ['2@servers', '5@servers'], wait: L(2, '@servers', 0) + i * 200 })) + part(k.tick(x + w - 6, 342), KP({ on: 2, now: [], wait: '@same' })); });
    s += k.img(0, 452, 322, 136, 152, 12, { on: 5, now: ['5@builds'], wait: '@version' }, { word: '1.2', fs: 38 }) + t.ar('M594,430 H672', [684, 430], { on: 5, now: [], wait: '@both' }, NAVY);
    J.forEach(function (x, i) { s += part(text(x, 521, 'Next', { s: 'font-size:23px;font-weight:650' }) + k.tagD(x + 56, 490, '1.2', { fs: 24, h: 46 }) + k.known.sign('digest', x + 170, 513, 34, k.IMG[12]) + text(x + 192, 521, 'new', { s: 'font-size:23px;font-weight:650' }), KP({ on: 5, now: ['5@digest'], wait: L(5, '@both', 0) + i * 200 })); });
    s += part('<rect class="sheet" x="96" y="552" width="1088" height="94" rx="14"/>' + k.known('tag', 146, 599, 56), KP({ on: 6, now: [], wait: 0 })) + part(text(192, 590, 'A tag is a label that can move.', { s: 'font-size:27px;font-weight:700' }), KP({ on: 6, now: [], wait: '@tag' })) + part(text(192, 628, 'A digest names exactly one content, on each server.', { s: 'font-size:27px;font-weight:700;fill:#1F5B3E' }) + k.known('digest', 1134, 599, 56), KP({ on: 6, now: [], wait: '@digest' }));
    return { s: s, dy: 0 };
  };

  S[23] = function () {
    k.dir = '~';
    var s = '', WD = 640, RX = 764, RW = 420, T = k.tt(96, 356, WD, 156, 'Terminal', { on: 5, wait: 0 }, 32, 64);
    s += t.ide(96, 96, WD, 240, 'compose.yaml', { on: 0, now: ['2@open', '2@compose', '3@file'] }); [['services', ':', 0], ['shop', ':', 1], ['', '', 2], ['ports', ':', 2], ['', '- ' + D.s('"8000:8000"'), 3]].forEach(function (q, i) { if (i === 2) return; s += t.src(108, 172 + i * 34, WD - 24, i + 1, Array(q[2] * 2 + 1).join(' ') + (q[0] ? D.k(q[0]) : '') + q[1], { on: 0, now: [] }); });
    s += t.src(108, 240, WD - 24, 3, '    ' + D.k('image') + ': nailbox:latest', { on: 0, off: '6@write', now: ['2@images', '4@latest'] }) + t.src(108, 240, WD - 24, 3, '    ' + D.k('image') + ': nailbox:1.1@sha256:cce9aceb19a9...', { on: 6, now: ['6@version', '7@content'], wait: '@write' });
    s += T.s + T.idle('5@ask', 5) + k.hole18(96, 356, WD, 284, ['Which content runs behind this name?'], { on: 4, off: 5, wait: '@latest' }, 'font-size:27px;font-weight:650') + T.l(0, '$ docker images --digests', { on: 5, now: ['5@docker'], wait: '@ask' }) + T.l(1, '<tspan fill="#AEB6C2">TAG      DIGEST</tspan>', { on: 5, wait: '@images' }) + T.l(2, 'latest   sha256:cce9aceb19a9...', { on: 5, now: ['5@digest'], wait: '@digests' });
    s += k.duoI('nailbox', RX, 96, RW, 'Your own project', 'Which images does it start?', { on: 1, now: ['1@project', '2@images'], wait: '@project' }, {}, { on: 2, wait: '@images' }) + k.duoI('tag', RX, 212, RW, 'No tag is also latest', 'nailbox = nailbox:latest', { on: 4, now: ['4@tag'], wait: '@images' }, {}, { on: 4, wait: '@no' });
    s += k.duoI('digest', 96, 534, WD, 'Ask for the digest', 'Then you know the content', { on: 5, off: 6, now: ['5@digest'], wait: '@digest' }) + k.duoI('source', 96, 534, WD, 'A version for people', 'A digest for the server', { on: 6, now: ['6@write'], wait: '@version' }, {}, { on: 6, wait: '@digest' });
    [['The old server', '@old'], ['A new server', '@new']].forEach(function (q, i) { var x = RX + i * 216; s += k.hole18(x, 330, 204, 310, [q[0]], { on: 5, off: 7, wait: '@digest' }) + part(k.jarD(x + 2, 326, 200, 318, '89', 'cce9ac...', { name: i ? 'New' : 'Old' }), KP({ on: 7, now: [], wait: q[1] })); });
    s += k.duoI('container', RX, 212, RW, 'A compose file', 'All containers of one app', { on: 3, off: 4, now: ['3@compose'], wait: '@compose' }, {}, { on: 3, off: 4, wait: '@list' });
    return { s: s, dy: 0 };
  };
})();
