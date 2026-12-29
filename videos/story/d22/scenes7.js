/* Steps 21 to 23: when one stage is enough, dos and don'ts, the stranger looks again. */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, text = k.text, L = k.when, KP = t.KP, B = t.B, NAVY = k.NAVY, GREEN = k.GREEN, each = k.each, D = k.tokd;

  S[21] = function () {
    var s = '', X = 146, WD = 474, RX = 748, RW = 436, Y = [104, 222, 340], Q = [
      ['A secret in the build?', 'For example a token', 2, '@secret', 'secret', 'A secret mount', 'Each time', '@use', '@each'],
      ['Tools only for the build?', 'For example pip or a compiler', 3, '@tools', 'image', 'Two stages', 'Only the last one goes out', '@use', '@two'],
      ['Does it leave your laptop?', 'To a server, or to the world', 4, '@leave', 'trivy', 'A normal user, and a scan', 'Before it goes out', '@use', '@scan']];
    Q.forEach(function (r, i) { var y = Y[i], g = { on: r[2], now: [r[2]], wait: r[7] };
      s += k.num(112, y + 47, i + 1, { on: 0, now: [] }) + part('<rect class="own" x="' + X + '" y="' + y + '" width="' + WD + '" height="94" rx="10" fill="#fff" fill-opacity=".6" stroke="#A9B9D6" stroke-width="1.800" stroke-dasharray="8 7"/>' + text(X + WD / 2, y + 58, '?', { a: 'middle', s: 'font-size:32px;font-weight:700;fill:#8EA3C6' }), KP({ on: 0, off: r[2] + r[3], now: [] }));
      s += k.duo(X, y, WD, r[0], r[1], { on: r[2], now: [r[2]], wait: r[3] }, '#8DA3C4');
      s += t.ar('M' + (X + WD + 10) + ',' + (y + 47) + ' H' + (RX - 24), [RX - 12, y + 47], { on: r[2], now: [], wait: r[7] }, GREEN) + part(text((X + WD + RX) / 2, y + 34, 'Yes', { a: 'middle', s: t.bold }), KP({ on: r[2], now: [], wait: r[7] }));
      s += k.duoI(r[4], RX, y, RW, r[5], r[6], g, {}, { on: r[2], wait: r[8] });
      s += part('<rect class="own" x="' + (X + WD - 82) + '" y="' + (y + 24) + '" width="64" height="46" rx="10" fill="#8794AE"/><text class="own" x="' + (X + WD - 50) + '" y="' + (y + 55) + '" text-anchor="middle" style="font-size:24px;font-weight:700;fill:#fff">No</text>', KP({ on: 5, off: 6, now: [], wait: L(5, '@no', 0) + i * 140 })); });
    s += t.ide(X, 456, 566, 190, 'Dockerfile', { on: 5, now: ['5@one'], wait: '@small' }) + [[1, D.k('FROM') + ' python:3.13-slim'], [2, D.k('COPY') + ' app.py .'], [3, D.k('CMD') + ' [' + D.s('"python"') + ', ' + D.s('"app.py"') + ']']].map(function (q, i) { return t.src(X + 12, 532 + i * 36, 542, q[0], q[1], { on: 5, wait: '@small' }); }).join('');
    s += k.sheet22(748, 456, 436, 190, k.known('image', 808, 551, 72) + text(860, 542, 'One simple stage', k.fz(27)) + text(860, 580, 'It is enough for a small test', { s: 'font-size:22px' }), { on: 5, off: 6, now: ['5@enough'], wait: '@one' }) + part(k.tick(1160, 482), KP({ on: 5, off: 6, now: [], wait: '@enough' }));
    s += k.duoI('git', 748, 450, 436, 'Many projects', 'These lines in the Dockerfile', { on: 6, now: ['6@projects'], wait: '@meet' }) + k.duoI('pipeline', 748, 552, 436, 'Their pipelines', 'The scan runs there', { on: 6, now: ['6@pipelines'], wait: '@scan' });
    return { s: s, dy: 0 };
  };

  S[22] = function () {
    return { s: k.dos([
      ['Open the layers before the push', 'The container does not show all files', 2, '@open', '@container'],
      ['Copy files by name', 'Nothing comes in by accident', 3, '@copy', '@nothing'],
      ['Scan your old images again', 'People find new faults each day', 4, '@scan', '@people']], [
      ['Give a secret with COPY, ARG, ENV', 'The image keeps it', 5, '@give', '@keeps'],
      ['Delete a secret in a later step', 'The layer below still has it', 6, '@delete', '@layer'],
      ['Only delete an image with a secret', 'Make the secret invalid first', 7, '@delete', '@invalid']]) + k.duo(652, 120, 532, 'Before an image goes out', 'Three things to do, three to avoid', { on: 1, off: 2, wait: '@rules' }), dy: 0 };
  };

  S[23] = function () {
    k.dir = '~'; var s = '', CX = 812, CW = 270, CY = 92, CH = 440, IX = CX + 14, IW = CW - 28, LW = 660, T = k.tt(96, 330, LW, 150, 'Terminal', { on: 5, wait: 0 }, 32, 68), OK = '#1F5B3E';
    // Helen and her answer
    s += t.who('Helen', 184, 290, 2, { on: 1, now: ['1@helen'], wait: 0 }, {}, 0);
    s += t.win(290, 96, 466, 214, 'Mail', 'message' && 'chat', { on: 1, now: ['1@writes'], wait: '@writes' }) + t.txt(316, 184, 'To the stranger', { on: 1, wait: '@stranger' }, k.fz(24)) + t.txt(316, 232, 'Thank you.', { on: 1, wait: '@thank' }, { s: 'font-size:25px' }) + t.txt(316, 270, 'Please look again.', { on: 1, wait: '@please' }, { s: 'font-size:25px' });
    // the suitcase of the opening
    s += part(k.hl22(CX, CY + 36, CW, CH - 40, 18) + k.caseD22(CX, CY, CW, CH), KP({ on: 2, now: ['2@image'], wait: '@downloads' })) + part('<rect class="own" x="' + (CX + 40) + '" y="' + (CY + CH + 6) + '" width="' + (CW - 80) + '" height="38" rx="8" fill="#fff" stroke="#24345A" stroke-width="1.800"/><text class="mono own" x="' + (CX + CW / 2) + '" y="' + (CY + CH + 32) + '" text-anchor="middle" style="font-size:21px;font-weight:650;fill:#1F2A44">nailbox:1.2</text>', KP({ on: 2, now: [], wait: '@downloads' }));
    var blk = function (y, h, a, o) { return part('<rect class="own" x="' + IX + '" y="' + y + '" width="' + IW + '" height="' + h + '" rx="6" fill="#CFE8DF" stroke="#2F7D55" stroke-width="2"/><text class="own" x="' + (IX + 20) + '" y="' + (y + h / 2 + 10) + '" style="font-size:29px;font-weight:700;fill:' + OK + '">' + a + '</text>', KP(o)); }, y0 = CY + 54;
    s += part('<rect class="own" x="' + IX + '" y="' + y0 + '" width="' + IW + '" height="364" rx="6" fill="#fff" stroke="#8794AE" stroke-width="2" stroke-dasharray="8 7"/>', KP({ on: 2, off: 3, now: [], wait: '@downloads' })) + blk(y0, 110, 'App', { on: 3, now: [], wait: '@app' }) + blk(y0 + 116, 118, 'Libraries', { on: 3, now: [], wait: '@libraries' }) + blk(y0 + 240, 124, 'Linux, Python', { on: 3, now: [], wait: '@python' });
    s += part('<g id="b23"><rect class="own" x="' + (CX - 14) + '" y="' + (y0 - 6) + '" width="' + (CW + 28) + '" height="16" rx="8" fill="#F6C65B" fill-opacity=".85"/></g>', KP({ on: 2, off: '3@only', now: [], cls: 'keep', wait: '@opens' })) + part(k.tick(CX + CW - 4, CY + 48), KP({ on: 3, now: [], wait: '@only' }));
    s += part(k.keyD(1114, 438, 1.3, '#2E5FB4') + text(1100, 484, 'Token,', k.fz(22)) + text(1100, 512, 'outside', k.fz(22)), KP({ on: 3, now: [], wait: '@only' }));
    // the claim, then the thing to do today
    s += k.duoI('person', 96, 340, LW, 'The stranger looks again', 'He opens each layer', { on: 2, off: 4, now: ['2@downloads'], wait: '@downloads' }, {}, { on: 2, off: 4, wait: '@opens' }) + k.duoI('image', 96, 454, LW, 'Only Python, the libraries and the app', 'No token in any layer', { on: 3, off: 4, now: ['3@finds'], wait: '@finds' }, {}, { on: 3, off: 4, wait: '@libraries' });
    s += k.sheet22(96, 340, LW, 260, text(130, 404, 'All that ever went into a layer', k.fz(33)) + text(130, 448, 'goes out with the image.', k.fz(33)), { on: 4, off: 5, now: [], wait: 0 }) + t.txt(130, 516, 'So bring in only', { on: 4, off: 5, wait: '@bring' }, k.fz(33, OK)) + t.txt(130, 560, 'what the app needs.', { on: 4, off: 5, wait: '@bring' }, k.fz(33, OK));
    s += T.s + T.l(0, '$ docker history --no-trunc my-app:1.0', { on: 5, now: ['5@docker'], wait: '@docker' });
    [0, 1].forEach(function (i) { s += part('<rect class="own" x="120" y="' + (424 + i * 24) + '" width="' + (430 - i * 110) + '" height="11" rx="5" fill="#5A6884"/>', KP({ on: 5, now: [], wait: '@trunc' })); });
    s += '<g id="r23">' + part('<rect class="own" x="106" y="416" width="' + (LW - 20) + '" height="26" rx="7" fill="#F0B94A" fill-opacity=".22" stroke="#F0B94A" stroke-width="2.600"/>', KP({ on: 6, now: [], cls: 'keep', wait: '@read' })) + '</g>';
    s += k.duoI('nailbox' && 'image', 96, 500, LW, 'One of your own images', 'Look at the text of each step', { on: 5, off: 6, now: ['5@own'], wait: '@own' }) + k.duoI('key', 96, 500, 318, 'A token?', 'In a line', { on: 6, now: ['6@token'], wait: '@token' }) + k.duoI('source', 438, 500, 318, 'A file?', 'Deleted later', { on: 6, now: ['6@file'], wait: '@file' });
    return { s: s, dy: 0, go: each(6, function (n, mv) { if (n === 2 && mv) { var u = L(2, '@opens', 0); k.go('b23', mv, [[0, [0, 0]], [u, [0, 0]], [u + 1500, [0, 358]]]); } else k.go('b23', false, [[0, [0, n < 2 ? 0 : 358]]]); if (n === 6 && mv) { var v = L(6, '@line', 0); k.go('r23', mv, [[0, [0, 0]], [v, [0, 0]], [v + 700, [0, 24]]]); } else k.go('r23', false, [[0, [0, n < 6 ? 0 : 24]]]); }) };
  };
})();
