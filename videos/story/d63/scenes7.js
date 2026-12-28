/* Steps 21 to 24: the big picture with the question of each check, when less is enough, dos and don'ts, the second letter and the chain with names. */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, text = k.text, L = k.when, KP = t.KP, B = t.B, NAVY = k.NAVY, GREEN = k.GREEN, each = k.each, OK = '#1F5B3E', RED = '#8E3A26', BAD = '#B4553F';

  S[21] = function () {
    var s = '', W = 346, G = 25, CW = 318, CH = 90, FX = function (c) { return 96 + c * (W + G); }, FIELD = [['Choose', 2, '@choose', '#F1F5FC'], ['Build', 3, '@build', '#F1F5FC'], ['Run', 4, '@run', '#F1F5FC']];
    var ST = [[['greenleaf', 'Your code', 'Helen writes it', '@code'], ['package', 'Parts from other people', 'They bring more parts', '@parts'], ['settings', 'Fixed versions', 'Did a part change?', '@fixed']], [['image', 'Image', 'All parts in one package', '@image'], ['document', 'SBOM', 'What is in it?', '@list'], ['trivy', 'Scan', 'Is a fault known?', '@scan'], ['certificate', 'Signature', 'Who signed it?', '@signature']], [['registry', 'Registry', 'The store of images', '@registry'], ['guardrail', 'Admission check', 'Is our signature there?', '@admission'], ['cluster', 'Cluster', 'The shop runs', '@cluster']]];
    var CHECK = { 'Fixed versions': 5, SBOM: 6, Scan: 6, 'Admission check': 7, Signature: 7 }, yy = function (c, r) { return c === 1 ? 162 + r * 118 : 162 + r * 177; };
    FIELD.forEach(function (f, c) { var x = FX(c); s += part('<rect class="own" x="' + x + '" y="96" width="' + W + '" height="548" rx="18" fill="' + f[3] + '" stroke="#A9B9D6" stroke-width="2"/>' + text(x + W / 2, 138, f[0], k.mid(28)), KP({ on: 1, now: [], wait: L(1, '@three', 0) + c * 200 })) + part(k.known(['package', 'image', 'cluster'][c], x + W / 2, 370, 130), KP({ on: 1, off: f[1] + f[2], now: [], wait: L(1, '@three', 0) + c * 200 }));
      if (c) s += t.ar('M' + (x - G - 10) + ',' + (yy(c - 1, c === 1 ? 2 : 3) + 45) + ' H' + (x - G / 2) + ' V207 H' + (x + 1), [x + 12, 207], { on: f[1], now: [], wait: f[2] }, NAVY, { w: 3.4 });
      ST[c].forEach(function (q, r) { var y = yy(c, r), cx = x + 14, ck = CHECK[q[1]], now = [f[1] + q[3]]; if (ck) now.push(ck + { 'Fixed versions': '@fixed', SBOM: '@list', Scan: '@scan', 'Admission check': '@check', Signature: '@signature' }[q[1]]);
        s += part(k.hl63(cx, y, CW, CH, 12) + '<rect class="sheet" x="' + cx + '" y="' + y + '" width="' + CW + '" height="' + CH + '" rx="12"/>' + k.known(q[0], cx + 38, y + CH / 2, 50) + text(cx + 72, y + 38, q[1], { s: 'font-size:21px;font-weight:700' }) + text(cx + 72, y + 69, q[2], { s: 'font-size:20.5px' + (ck ? ';font-weight:650;fill:#2C5CB0' : '') }), KP({ on: f[1], now: now, wait: q[3] }));
        if (r) { var py = yy(c, r - 1) + CH + 4, off = c === 0 && r === 2 ? '5@new' : c === 2 && r === 1 ? '7@stops' : undefined; s += t.ar('M' + (cx + CW / 2) + ',' + py + ' V' + (y - 14), [cx + CW / 2, y - 4], { on: f[1], off: off, now: [], wait: q[3] }, '#7F95BB', { a: 90, k: .9 }); } }); });
    // the poisoned part stops at the fixed versions, the strange image at the admission check
    var stop = function (id, x, y, w, a, o, m) { return k.g63(id, part('<rect class="own" x="' + x + '" y="' + y + '" width="' + w + '" height="46" rx="10" fill="#F6D5CB" stroke="#B4553F" stroke-width="2.200"/>' + k.mo(x + w / 2, y + 30, a, 21, RED, 'middle', 700), KP(o))) + part(k.xmark(x + w + 2, y), KP(m)); };
    s += stop('r21', FX(0) + 60, yy(0, 1) + CH + 20, 220, 'textfix 3.2.0', { on: 5, now: [], wait: '@surprise' }, { on: 5, now: [], wait: '@new' }) + stop('q21', FX(2) + 60, yy(2, 0) + CH + 20, 220, 'strange image', { on: 7, now: [], wait: '@stops' }, { on: 7, now: [], wait: '@not' });
    return { s: s, dy: 0, go: each(7, function (n, mv) { if (n === 5 && mv) { var u = L(5, '@surprise', 0); k.go('r21', mv, [[0, [-110, 0], 0], [u, [-110, 0], 0], [u + 60, [-110, 0], 1], [u + 800, [0, 0], 1]]); } else k.go('r21', false, [[0, [0, 0]]]);
      if (n === 7 && mv) { var v = L(7, '@stops', 0); k.go('q21', mv, [[0, [70, 0], 0], [v, [70, 0], 0], [v + 60, [70, 0], 1], [v + 700, [0, 0], 1]]); } else k.go('q21', false, [[0, [0, 0]]]); }) };
  };

  S[22] = function () {
    var s = '', X = 146, WD = 450, RX = 716, RW = 468, Y = [104, 226, 348], Q = [
      ['A small tool', 'Only you use it', 2, '@small', '@only', 'settings', 'Fixed versions and one scan', 'In the pipeline', '@fixed', '@pipeline'],
      ['An app with data of customers', 'Other people trust you', 3, '@app', '@customers', 'document', 'Also a list of parts', 'For each version that you ship', '@keep', '@version'],
      ['A cluster for many people', 'Many people start images', 4, '@cluster', '@many', 'certificate', 'Also a signature, and the check', 'The cluster looks at each image', '@sign', '@let']];
    Q.forEach(function (r, i) { var y = Y[i], g = { on: r[2], now: [r[2]], wait: r[8] };
      s += k.num(112, y + 47, i + 1, { on: 1, wait: L(1, '@ask', 0) + i * 200 }) + part('<rect class="own" x="' + X + '" y="' + y + '" width="' + WD + '" height="94" rx="10" fill="#fff" fill-opacity=".6" stroke="#A9B9D6" stroke-width="1.800" stroke-dasharray="8 7"/>', KP({ on: 1, off: r[2] + r[3], now: [], wait: L(1, '@ask', 0) + i * 200 }));
      s += k.duo(X, y, WD, r[0], r[1], { on: r[2], now: [r[2]], wait: r[3] }, '#8DA3C4', 0, { on: r[2], wait: r[4] }) + t.ar('M' + (X + WD + 10) + ',' + (y + 47) + ' H' + (RX - 24), [RX - 12, y + 47], { on: r[2], now: [], wait: r[8] }, GREEN) + k.duoI(r[5], RX, y, RW, r[6], r[7], g, {}, { on: r[2], wait: r[9] }); });
    s += t.txt(RX, 156, 'Who uses the app?', { on: 1, off: 2, wait: '@uses' }, k.fz(32)) + t.txt(RX, 206, 'Who can start images?', { on: 1, off: 2, wait: '@start' }, k.fz(32));
    [['source', 'requirements.txt', 'Your libraries', '@file'], ['pipeline', 'A pipeline', 'The scan runs there', '@pipeline'], ['cluster', 'A cluster', 'It checks each image', '@cluster']].forEach(function (q, i) { var x = 96 + i * 371; s += k.duoI(q[0], x, 520, 346, q[1], q[2], { on: 5, now: ['5' + q[3]], wait: q[3] }); });
    s += t.txt(96, 496, 'Where you meet these things', { on: 5, wait: '@meet' }, k.fz(24));
    return { s: s, dy: 0 };
  };

  S[23] = function () {
    return { s: k.dos([
      ['Fix each version, with its fingerprint', 'No new part comes in by itself', 2, '@fix', '@no'],
      ['Keep the list of each image that runs', 'A warning can come months later', 3, '@keep', '@warning'],
      ['Scan your old lists again', 'People report new faults each day', 4, '@scan', '@people']], [
      ['Sign a name', 'A name can move. Sign the digest', 5, '@sign', '@move'],
      ['Read a signature as clean', 'It says only who signed', 6, '@read', '@who'],
      ['Put the private key into Git', 'Each person with it can sign as you', 7, '@put', '@person']]) + k.duo(652, 120, 532, 'For each image', 'Three things to do, three to avoid', { on: 1, off: 2, wait: '@rules' }), dy: 0 };
  };

  S[24] = function () {
    k.dir = '~'; var s = '', LK = [['The app', '1.4.1'], ['Flask', '3.1.3'], ['gunicorn', '23.0.0'], ['Jinja2', '3.1.6'], ['textfix', '3.1.0'], ['click', '8.5.1'], ['Werkzeug', '3.1.9'], ['pip', '26.2.2'], ['Debian', '13.8']], P = 113, X = 96 + 74, CY = 470, x = function (i) { return X + i * P; }, T = k.tt(96, 330, 1088, 116, 'Terminal', { on: 6, wait: 0 });
    // the second letter
    s += '<g id="w24">' + part('<circle class="hl" cx="190" cy="196" r="100"/>' + k.ink.portrait(190, 272, 1.75, 'cu15', 1, {}), KP({ on: 1, off: 4, now: [], wait: 0 })) + t.txt(190, 322, 'Simon', { on: 1, off: 4, wait: 0 }, k.mid(24));
    s += part(k.hl63(320, 96, 864, 216, 8) + '<rect class="own" x="320" y="96" width="864" height="216" rx="8" fill="#FFFEFA" stroke="#8A7A5C" stroke-width="1.800"/>' + k.known('greenleaf', 368, 140, 48) + text(404, 149, 'Greenleaf', { s: 'font-size:27px;font-weight:700' }), KP({ on: 1, off: 4, now: ['1@letter'], wait: '@second' })) + t.txt(348, 206, 'The bad part is out: textfix 3.2.0.', { on: 1, off: 4, wait: '@bad' }, k.fz(27)) + t.txt(348, 246, 'It came in with a new build, by itself.', { on: 1, off: 4, wait: '@tells' }, { s: 'font-size:25px' }) + t.txt(348, 286, 'Now each part has a name and a fixed version.', { on: 1, off: 4, wait: '@how' }, { s: 'font-size:25px' }) + '</g>';
    // the chain of the opening, now from the left to the right
    var BL = ['#BFD0EE', '#24345A'], GN = ['#CFE8DF', '#2F7D55'], c2 = { on: 2, off: 6, now: [], wait: '@chain' };
    s += part('<g class="own">' + LK.map(function (q, i) { return i % 2 || i === 4 ? '' : k.linkD63(x(i), CY, 148, 66, 0, BL); }).join('') + '</g>', KP(c2)) + part('<g class="own">' + k.linkD63(x(4), CY, 148, 66, 0, BL) + '</g>', KP({ on: 2, off: '2@good', now: [], wait: '@chain' })) + k.g63('g24', part('<g class="own">' + k.linkD63(x(4), CY, 160, 80, 0, GN) + '</g>', KP({ on: 2, off: 6, now: [], wait: '@good' })));
    s += part('<g class="own">' + LK.map(function (q, i) { return i % 2 ? k.linkD63(x(i), CY, 148, 66, 1, BL) : ''; }).join('') + '</g>', KP(c2)) + part(k.sealD63(x(8) + 74, CY, 62), KP({ on: 2, off: 6, now: [], wait: '@place' })) + part(k.tick(x(4) + 60, CY - 44), KP({ on: 2, off: 6, now: [], wait: '@place' }));
    LK.forEach(function (q, i) { var u = i % 2, y = u ? CY - 72 : CY + 68, g = i === 4, o = { on: g ? 2 : 3, off: 6, now: [], wait: g ? '@stands' : L(3, '@each', 0) + i * 130 }; s += part(text(x(i), y, q[0], k.mid(g ? 26 : 22, g ? OK : '')) + (g ? '' : ''), KP(o)) + part(k.mo(x(i), y + 28, q[1], 20, g ? OK : '#2C5CB0', 'middle', 700), KP({ on: g ? 2 : 3, off: 6, now: [], wait: g ? '@stands' : L(3, '@exact', 0) + i * 60 })); });
    // the claim
    s += k.sheet63(96, 96, 1088, 210, text(130, 154, 'Know each part in your image,', k.fz(34)) + text(130, 200, 'and check a new version before you take it.', k.fz(34)), { on: 4, now: [], wait: 0 }) + t.txt(130, 266, 'A signature proves only who signed the image.', { on: 5, wait: 0 }, k.fz(34, '#2C5CB0'));
    // the job for today
    s += T.s + T.l(0, '$ syft my-app:1.0', { on: 6, now: ['6@syft'], wait: '@syft' }) + k.sheet63(96, 466, 1088, 178, k.known('document', 134, 502, 40) + text(166, 510, 'The parts of your image', B) + k.lines63(120, 540, 420, 4, 26), { on: 6, now: ['6@image'], wait: '@image' });
    s += k.g63('l24', part('<rect class="own" x="110" y="530" width="450" height="28" rx="8" fill="#2F6FD8" fill-opacity=".16" stroke="#2F6FD8" stroke-width="2.400"/>', KP({ on: 7, now: [], cls: 'keep', wait: '@count' }))) + part('<circle class="own" cx="596" cy="596" r="21" fill="#2F6FD8"/><text class="own" x="596" y="605" text-anchor="middle" style="font-size:27px;font-weight:700;fill:#fff">?</text>' + text(636, 588, 'Who made this one?', k.fz(27)) + text(636, 622, 'These people are in your supply chain', { s: 'font-size:23px' }), KP({ on: 7, now: [], wait: '@know' }));
    return { s: s, dy: 0, go: each(7, function (n, mv) { k.low63('w24', n, mv, 2, '@chain', 120); if (n === 2 && mv) { var u = L(2, '@good', 0); k.go('g24', mv, [[0, [0, -60], 0], [u, [0, -60], 0], [u + 60, [0, -60], 1], [u + 600, [0, 0], 1]]); } else k.go('g24', false, [[0, [0, 0]]]);
      if (n === 7 && mv) { var v = L(7, '@count', 0); k.go('l24', mv, [[0, [0, 0]], [v, [0, 0]], [v + 900, [0, 52]]]); } else k.go('l24', false, [[0, [0, n < 7 ? 0 : 52]]]); }) };
  };
})();
