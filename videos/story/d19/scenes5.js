/* Steps 20 to 22: two questions, dos and don'ts, the day of Ines with the new order, and the turn of the viewer. */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, text = k.text, L = k.when, KP = t.KP, B = t.B, GREEN = k.GREEN, each = k.each, G = k.L19, W = 736;

  S[21] = function () {
    var s = '', X = 146, WD = 484, RX = 748, RW = 436, Y = [112, 262];
    [['A finished program?', 'For example the database Redis', 2, '@program', '@redis', 'redis', 'Take its finished image', 'No Dockerfile', 3, '@image', '@no'], ['Your own app?', 'Or your own files in a program', 4, '@own', '@files', 'nailbox', 'Write a Dockerfile', 'In Git, beside the code', 5, '@dockerfile', '@git']].forEach(function (r, i) { var y = Y[i], g = { on: r[8], now: [r[8]], wait: r[9] };
      s += k.num(112, y + 47, i + 1, { on: 0, now: [] }) + part('<rect class="own" x="' + X + '" y="' + y + '" width="' + WD + '" height="94" rx="10" fill="#fff" fill-opacity=".6" stroke="#A9B9D6" stroke-width="1.800" stroke-dasharray="8 7"/>' + text(X + WD / 2, y + 58, '?', { a: 'middle', s: 'font-size:32px;font-weight:700;fill:#8EA3C6' }), KP({ on: 0, off: r[2] + r[3], now: [] }));
      s += k.duo(X, y, WD, r[0], r[1], { on: r[2], now: [r[2]], wait: r[3] }, '#8DA3C4', {}, { on: r[2], wait: r[4] });
      s += t.ar('M' + (X + WD + 10) + ',' + (y + 47) + ' H' + (RX - 24), [RX - 12, y + 47], g, GREEN) + part(text((X + WD + RX) / 2, y + 34, 'Yes', { a: 'middle', s: t.bold }), KP(Object.assign({}, g, { now: [] })));
      s += k.duoI(r[5], RX, y, RW, r[6], r[7], g, {}, { on: r[8], wait: r[10] }); });
    s += k.hole(96, 440, 1088, 200, ['Where do you meet a Dockerfile?'], { on: 1, off: 6, wait: '@two' }, 'font-size:27px;font-weight:650');
    s += t.txt(640, 416, 'Where you meet it', { on: 6, wait: '@meet' }, { a: 'middle', s: 'font-size:25px;font-weight:700' });
    [['source', 'Main folder of a project', '@folder'], ['pull-request', 'Code reviews', '@reviews'], ['pipeline', 'Build pipelines', '@pipeline']].forEach(function (q, i) { var x = 96 + i * 370; s += k.card19(x, 440, 348, 200, k.known(q[0], x + 174, 516, 88) + text(x + 174, 606, q[1], { a: 'middle', s: 'font-size:26px;font-weight:650' }), { on: 6, now: ['6' + q[2]], wait: q[2] }); });
    return { s: s, dy: 0 };
  };

  S[22] = function () {
    return { s: k.dos([
      ['Copy the list first, the code last', 'The code changes each day', 2, '@copy', '@because'],
      ['Write exact versions', 'A cached install looks for no new ones', 3, '@write', '@because'],
      ['Write .dockerignore on day one', 'COPY takes all that it finds', 4, '@write', '@because']], [
      ['Put a password into an image', 'Each person with it can read it', 5, '@password', '@because'],
      ['Turn the cache off', 'Then each step runs each time', 6, '@turn', '@because'],
      ['Just accept a slow build', 'Read the output, find the slow line', 7, '@accept', '@read']]) + k.duo(652, 120, 532, 'Rules for your builds', 'Three things to do, three to avoid', { on: 1, off: 2, wait: '@rules' }), dy: 0 };
  };

  S[23] = function () {
    k.dir = 'my-app';
    var N = Array.from({ length: 21 }, function (_, i) { return String(i); }), s = '', a = { on: 0, off: 4 }, ks = ['base', 'dir', 'list', 'libs'];
    s += part('<rect class="sheet" x="96" y="96" width="330" height="410" rx="16"/>', KP({ on: 0, off: 4, now: [] })) + t.who('cu3', 261, 352, 2.5, { on: 0, off: 4, now: ['1@ines', '2@she', '3@she'] }, {}, 0) + t.txt(261, 488, 'Ines', { on: 0, off: 4 }, { a: 'middle', s: 'font-size:29px;font-weight:700' });
    s += k.card19(450, 96, 382, 240, text(641, 304, 'changes in one day', { a: 'middle', s: 'font-size:26px;font-weight:650' }), { on: 1, off: 4, now: ['1@day', '2@twenty'], wait: '@day' }) + k.roll('n22', 641, 248, N, 118, { on: 1, off: 4, wait: '@day', now: [] }, { a: 'middle', c: '#1D3F7C' });
    s += k.card19(450, 360, 382, 146, k.watchD(526, 442, 46) + text(596, 426, 'Each build', { c: 'k' }) + text(596, 466, 'Some seconds', { s: 'font-size:29px;font-weight:700;fill:#1F5B3E' }), { on: 2, off: 4, now: ['2@seconds'], wait: '@waits' });
    s += k.hole(450, 360, 382, 146, ['How long does she wait?'], { on: 0, off: '2@waits' }) + k.hole(96, 530, W, 116, ['What did she change?'], { on: 1, off: 3, wait: '@day' }, 'font-size:25px;font-weight:650');
    s += k.duoI('laptop', 96, 541, 356, 'The same computer', 'Not a faster one', { on: 3, off: 4, now: ['3@computer'], wait: '@computer' }) + k.duoI('image', 476, 541, 356, 'A new order', 'Of the steps', { on: 3, off: 4, now: ['3@order'], wait: '@changed' });
    // the claim
    s += part('<rect class="sheet" x="96" y="96" width="' + W + '" height="550" rx="16"/>', KP({ on: 4, off: 5, now: [], wait: 0 })) + [['Docker makes a changed step again,', 230, '#1F2A44', '@docker'], ['and all steps after it.', 286, '#1F2A44', '@all'], ['Copy what changes often last.', 440, '#1F5B3E', '@copy']].map(function (q) { return t.txt(464, q[1], q[0], { on: 4, off: 5, wait: q[3] }, { a: 'middle', s: 'font-size:' + (q[1] > 400 ? 44 : 38) + 'px;font-weight:700;fill:' + q[2] }); }).join('');
    // the turn of the viewer
    var T = k.tt(96, 96, W, 340, 'Terminal', { on: 5, wait: 0 }, 38, 76), BM = '$ docker build -t my-app .'; s += T.s + T.idle('5@build', 5) + T.l(0, BM, { on: 5, now: ['5@build'], wait: '@build' }) + T.l(2, BM, { on: 5, now: ['5@again'], wait: '@build#2' });
    [['2/5', 'WORKDIR /app', '@count'], ['3/5', 'COPY requirements.txt .', '@lines'], ['4/5', 'RUN pip install -r requirements.txt', '@install']].forEach(function (q, i) { s += T.l(3 + i, k.bl(1, q[0], q[1], '0.0s'), { on: 6, now: ['6' + q[2]], wait: i < 2 ? q[2] : '@say' }); });
    [['1', 'Build it', '@build'], ['2', 'Change one word', '@change'], ['3', 'Build it again', '@again']].forEach(function (q, i) { var y = 460 + i * 64; s += part(k.hl19(96, y, 356, 54, 10) + '<rect class="sheet" x="96" y="' + y + '" width="356" height="54" rx="10"/>' + text(166, y + 36, q[1], { s: 'font-size:25px;font-weight:650' }), KP({ on: 5, now: ['5' + q[2]], wait: q[2] })) + k.num(130, y + 27, q[0], { on: 5, wait: q[2] }); });
    s += k.hole(476, 460, 356, 182, ['Which lines say CACHED?'], { on: 5, off: 6, wait: '@again' }) + k.card19(476, 460, 356, 182, text(654, 608, 'lines say CACHED', { a: 'middle', s: 'font-size:26px;font-weight:650' }), { on: 6, now: ['6@cached'], wait: 0 }) + k.roll('c22', 654, 562, ['0', '1', '2', '3'], 90, { on: 6, now: [], wait: 0 }, { a: 'middle', c: '#1F5B3E' });
    // the stack of Ines
    s += G.frame({ on: 0, off: 5 }, 'nailbox:1.1') + G.lays('good', ks, { on: 0, off: 5, now: ['1@day'] }, 'cached') + '<g id="f22">' + G.lay(0, 'good', 'files', { on: 0, off: 5, now: ['2@word', '4@last'] }, 'new') + '</g>';
    s += G.frame({ on: 5, wait: 0 }, 'my-app (example)') + G.lays('good', ks, { on: 5, off: 6, wait: 0 }) + G.lay(0, 'good', 'files', { on: 5, off: '5@change', wait: 0 }, '', { name: 'Your files' }) + G.lay(0, 'good', 'files', { on: 5, now: ['5@word'], wait: '@change' }, 'new', { name: 'Your files' }) + ['base', 'dir', 'list'].map(function (q, i) { return G.lay(0, 'good', q, { on: 6, wait: 0 }, 'cached'); }).join('') + G.lay(0, 'good', 'libs', { on: 6, now: ['6@install'], wait: 0 }, 'cached');
    return { s: s, dy: 0, go: each(6, function (n, mv) {
      k.rollTo('n22', 21, mv && n === 2, n > 1 ? 20 : 0, n === 2 ? (mv ? N.map(function (_, i) { return [L(2, '@changes', 0) + i * 150, i]; }).slice(1) : [[0, 20]]) : null);
      var c = n < 6 ? 0 : 3; k.rollTo('c22', 4, mv && n === 6, n === 6 ? 0 : c, n === 6 ? (mv ? [[L(6, '@count', 0) + 200, 1], [L(6, '@lines', 0) + 200, 2], [L(6, '@say', 0) + 200, 3]] : [[0, 3]]) : null);
      if (n === 2 && mv) { var u = L(2, '@changes', 0), K = [[0, [0, 0]]], i; for (i = 0; i < 6; i++) K.push([u + i * 480, [0, 0]], [u + i * 480 + 200, [0, -14]], [u + i * 480 + 400, [0, 0]]); k.go('f22', mv, K); } else k.go('f22', false, [[0, [0, 0]]]); }) };
  };
})();
