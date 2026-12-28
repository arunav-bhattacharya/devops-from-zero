/* Step 5: why a shop needs a server. Step 19: the second copy of the night, and the three photos that are younger. */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, text = k.text, L = k.when, KP = t.KP, B = t.B, NAVY = k.NAVY, C = k.COL, BLUE = '#2F6FD8', BAD = '#B4553F', GOOD = '#3F8F5F', GREY = '#7C879C', CU = ['cu4', 'cu20', 'cu12'];
  var MID = function (s) { return { a: 'middle', s: s }; }, RED = 'font-weight:650;fill:#8E3A26', GRN = 'font-weight:650;fill:#2F7D55';
  var face = function (x, y, z, i, o) { return part(k.ink.portrait(x, y + 43 * z, z, CU[i], 1, {}), KP(o)); };

  // step 5: the shop on a laptop that closes, then on a computer that nobody closes
  S[5] = function () {
    var s = '', X = 610, W = 480, Y = 116, CX = 190, CY = 254, off = '4@computer';
    var shop = function (x, y, o) { return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="272" height="116" rx="18"/><rect class="sheet" x="' + x + '" y="' + y + '" width="260" height="104" rx="13"/>' + k.known('bookshop', x + 52, y + 52, 64) + text(x + 98, y + 46, 'The shop', { s: 'font-size:26px;font-weight:650' }) + text(x + 98, y + 78, 'a program', { c: 'k' }), KP(o)); };
    s += t.who('Jack', 640, 380, 2.500, { on: 1, off: 2, wait: 0, now: ['1@mistake'] }, {}, 0) + t.tag('Ten minutes before the mistake', 640, 440, { on: 1, off: 2, now: ['1@ten'], wait: '@ten' }) + t.txt(640, 540, 'Why does a shop need a server?', { on: 1, off: 2, wait: '@why' }, MID('font-size:34px;font-weight:700'));
    // the customer and the phone
    s += face(CX, CY, 1.700, 0, { on: 2, wait: '@customer', now: ['2@customer', '5@customer'] }) + t.txt(CX, CY + 108, 'A customer', { on: 2, wait: '@customer' }, MID('font-size:25px;font-weight:650')) + part(k.known('phone', CX + 98, CY + 34, 74), KP({ on: 2, wait: '@customer', now: ['5@phone'] }));
    var ask = function (o, o2) { return t.ar('M348,226 H' + (X - 70), [X - 56, 226], o, NAVY, { w: 4.500, k: 1.500 }) + t.txt(446, 206, 'A page, please', o, MID('font-size:22px;font-weight:600')) + t.ar('M' + (X - 56) + ',292 H362', [348, 292], o2, GOOD, { a: 180, w: 4.500, k: 1.500 }) + t.txt(446, 330, 'The page', o2, MID('font-size:22px;' + GRN)); };
    s += ask({ on: 2, off: '3@closes', wait: '@asks', now: [] }, { on: 2, off: '3@closes', wait: '@gets', now: [] }) + ask({ on: 5, off: '8@stops', wait: '@asks', now: [] }, { on: 5, off: '8@stops', wait: '@sends', now: [] });
    // the laptop
    s += t.laptop(X, Y, W, { on: 2, off: off, wait: '@laptop', now: ['2@laptop'] }) + t.txt(X + W / 2, Y + 366, 'The laptop of Jack', { on: 2, off: off, wait: '@laptop' }, MID('font-size:25px;font-weight:650')) + shop(X + 110, Y + 90, { on: 2, off: '3@closes', wait: '@shop', now: ['2@shop'] });
    s += part('<rect class="own" x="' + (X - 3) + '" y="' + (Y - 3) + '" width="' + (W + 6) + '" height="' + (W * .6 + 6) + '" rx="13" fill="#2B313D"/><g transform="translate(' + (X + W / 2) + ' ' + (Y + 112) + ') scale(2)">' + k.xmark(0, 0) + '</g><text class="own" x="' + (X + W / 2) + '" y="' + (Y + 190) + '" text-anchor="middle" style="font-size:30px;font-weight:650;fill:#F4A79A">The laptop is closed</text>', KP({ on: 3, off: off, wait: '@closes', now: ['3@closes'] }));
    s += k.duo(X, 526, W, 'The shop stops', 'No customer gets an answer', { on: 3, off: off, wait: '@stops', now: ['3@stops'] }, '#C07F6E', {}, { on: 3, off: off, wait: '@no' }) + part('<circle class="own" cx="448" cy="258" r="30" fill="#fff"/><g transform="translate(448 258) scale(2)">' + k.xmark(0, 0) + '</g>', KP({ on: 3, off: off, wait: '@no', now: [] }));
    // the server
    var rack = function (st, o) { return part('<rect class="hl" x="' + (X - 47) + '" y="' + (Y - 7) + '" width="' + (W + 108) + '" height="338" rx="22"/><g transform="translate(' + (X - 40) + ' ' + Y + ')">' + k.rack(W + 94, 324, st, '') + '</g>', KP(o)); };
    s += rack('', { on: 4, off: '8@stops', wait: '@computer', now: ['4@computer', '5@computer', '6@computer', '7@computer'] }) + rack('dead', { on: 8, wait: '@stops', now: ['8@stops'] });
    s += shop(X + 120, Y + 80, { on: 4, off: '8@stops', wait: '@computer+350', now: [] }) + t.txt(X - 14, Y + 142, 'A server', { on: 6, off: '8@stops', wait: '@server', now: ['6@server'] }, { s: 'font-size:28px;font-weight:700' });
    [['disk', 'A disk', '@disk'], ['document', 'Files', '@files'], ['d3prog', 'Programs', '@programs']].forEach(function (q, i) { var x = X - 8 + i * 176; s += part('<rect class="hl" x="' + (x - 5) + '" y="' + (Y + 221) + '" width="166" height="82" rx="16"/><rect class="sheet" x="' + x + '" y="' + (Y + 226) + '" width="156" height="72" rx="12"/>' + k.known(q[0], x + 32, Y + 262, 40) + text(x + 58, Y + 270, q[1], { s: 'font-size:20px;font-weight:650' }), KP({ on: 7, off: '8@stops', wait: q[2], now: ['7' + q[2]] })); });
    s += k.duo(X - 40, 474, W + 94, 'Always on', 'By day and by night: nobody closes it', { on: 4, off: 6, wait: '@nobody', now: ['4@day'] }, C.OK[1], {}, { on: 4, off: 6, wait: '@day' });
    s += k.duoI('schedule', 570, 474, 278, 'It waits', 'day and night', { on: 6, off: 8, wait: '@waits', now: ['6@waits'] }, { c: 'k' }) + k.duoI('browser', 866, 474, 278, 'It answers', 'each customer', { on: 6, off: 8, wait: '@answers', now: ['6@answers'] }, { c: 'k' });
    s += t.txt(X + W / 2 + 7, Y + 200, 'The server stops', { on: 8, wait: '@stops' }, MID('font-size:32px;' + RED));
    s += [1, 2].map(function (i) { return face(CX + (i - 1.500) * 150, CY + 220, 1.250, i, { on: 8, wait: L(8, '@all', 0) + (i - 1) * 180, now: [] }) + part(k.xmark(CX + (i - 1.500) * 150 + 50, CY + 180), KP({ on: 8, wait: L(8, '@all', 0) + i * 180, now: [] })); }).join('') + part(k.xmark(CX + 60, CY - 50), KP({ on: 8, wait: '@closed', now: [] }));
    s += k.duo(X - 40, 474, W + 94, 'The shop is closed', 'For all customers at the same time', { on: 8, wait: '@closed', now: ['8@closed'] }, '#C07F6E', {}, { on: 8, wait: '@all' });
    return { s: s, dy: 26 };
  };

  // step 19: two computers and one line of time
  S[19] = function () {
    var s = '', X1 = 96, X2 = 722, W = 462, Y = 108, H = 262, NM = ['app', 'config', 'logs', 'photos'], TY = 470, tx = [250, 480, 640, 800, 1030];
    var rack = function (x, st, name, o) { return part('<rect class="hl" x="' + (x - 7) + '" y="' + (Y - 7) + '" width="' + (W + 14) + '" height="' + (H + 14) + '" rx="22"/><g transform="translate(' + x + ' ' + Y + ')">' + k.rack(W, H, st, name) + '</g>', KP(o)); };
    var shop = function (x, o) { return part(NM.map(function (q, i) { return k.folderSign(x + 72 + i * 106, Y + 92, 58) + '<text class="mono own" x="' + (x + 72 + i * 106) + '" y="' + (Y + 144) + '" text-anchor="middle" style="font-size:20px;font-weight:650">' + q + '</text>'; }).join(''), KP(o)); };
    var gone = function (o) { return part('<rect class="own" x="' + (X1 + 32) + '" y="' + (Y + 66) + '" width="' + (W - 64) + '" height="170" rx="14" fill="#FBEAE4" stroke="' + BAD + '" stroke-width="2.200" stroke-dasharray="9 7"/><g transform="translate(' + (X1 + W / 2) + ' ' + (Y + 126) + ') scale(1.800)">' + k.xmark(0, 0) + '</g>' + text(X1 + W / 2, Y + 194, 'The files are gone', MID('font-size:27px;' + RED)), KP(o)); };
    s += rack(X1, '', 'Server', { on: 0, off: '2@broken', now: ['1@files'] }) + rack(X1, 'dead', 'Server', { on: 2, off: 3, wait: '@broken', now: ['2@broken'] }) + rack(X1, '', 'Server', { on: 3, wait: 0, now: ['5@server'] });
    s += rack(X2, '', '', { on: 1, off: '2@another', wait: '@second', now: ['1@copy'] }) + rack(X2, '', 'Another computer', { on: 2, wait: '@another', now: ['2@another', '6@backup'] });
    s += gone({ on: 1, off: '2@broken', wait: '@wrong', now: ['1@wrong'] }) + t.txt(X1 + W / 2, Y + 160, 'The computer is broken', { on: 2, off: 3, wait: '@broken' }, MID('font-size:27px;' + RED)) + shop(X1, { on: 3, off: '5@gone', wait: 0, now: ['3@copy'] }) + gone({ on: 5, off: '6@brings', wait: '@gone', now: ['5@gone'] }) + shop(X1, { on: 6, wait: '@brings', now: ['6@shop'] });
    s += shop(X2, { on: 1, wait: '@second', now: ['2@copies', '3@copy'] }) + t.txt(X2 + W / 2, Y + 208, 'The second copy', { on: 1, off: '6@backup', wait: '@copy' }, MID('font-size:26px;font-weight:650')) + t.txt(X2 + W / 2, Y + 212, 'A backup', { on: 6, wait: '@backup' }, MID('font-size:34px;font-weight:700')) + part(k.tick(X2 + W - 40, Y + 78), KP({ on: 2, off: 3, wait: '@take', now: [] }));
    s += t.ar('M572,' + (Y + 116) + ' H696', [710, Y + 116], { on: 3, off: 4, wait: '@makes', now: [] }, BLUE, { w: 6, k: 1.900 }) + t.txt(640, Y + 92, 'Copy', { on: 3, off: 4, wait: '@copy' }, MID('font-size:24px;font-weight:650')) + t.ar('M708,' + (Y + 116) + ' H584', [570, Y + 116], { on: 6, wait: '@brings', now: [] }, GOOD, { a: 180, w: 6, k: 1.900 }) + t.txt(640, Y + 92, 'Back', { on: 6, wait: '@back' }, MID('font-size:24px;' + GRN));
    // the photos in the server
    [0, 1, 2].forEach(function (i) { var w = ['@nine', '@eleven', '@one'][i]; s += part(k.known('d3photo', X1 + 256 + i * 66, Y + 200, 50), KP({ on: 4, off: '5@gone', wait: w, now: [] })); }); s += t.txt(X1 + 210, Y + 208, 'New photos', { on: 4, off: '5@gone', wait: '@photos' }, { a: 'end', s: 'font-size:23px;font-weight:650' });
    // the line of time
    s += part('<rect class="hl" x="90" y="398" width="1100" height="168" rx="19"/><rect class="sheet" x="96" y="404" width="1088" height="156" rx="14"/><path class="own" d="M210,' + TY + ' H1130" stroke="#A9B9D6" stroke-width="6" stroke-linecap="round"/>', KP({ on: 3, wait: '@night', now: ['3@night'] }));
    s += part(k.known('backup', tx[0], TY, 62) + text(tx[0], TY + 62, '2:00 copy', MID('font-size:23px;font-weight:650')), KP({ on: 3, wait: '@two', now: ['3@two', '8@last'] }));
    ['9:00', '11:00', '13:00'].forEach(function (q, i) { var w = ['@nine', '@eleven', '@one'][i]; s += part(k.known('d3photo', tx[i + 1], TY, 54) + text(tx[i + 1], TY + 62, q, MID('font-size:23px;font-weight:650')), KP({ on: 4, wait: w, now: ['7@photos'] })) + part(k.xmark(tx[i + 1] + 27, TY - 27), KP({ on: 7, wait: L(7, '@younger', 0) + i * 160, now: [] })); });
    s += part('<g transform="translate(' + tx[4] + ' ' + TY + ') scale(2.100)">' + k.xmark(0, 0) + '</g>' + text(tx[4], TY + 62, 'Afternoon: rm', MID('font-size:23px;' + RED)), KP({ on: 5, wait: '@line', now: ['5@line'] }));
    s += t.txt(640, 616, 'Not in the copy', { on: 7, off: 8, wait: '@lost' }, MID('font-size:28px;' + RED)) + t.txt(640, 616, 'The last copy, not the last minute', { on: 8, wait: '@last' }, MID('font-size:30px;font-weight:700'));
    return { s: s, dy: 0 };
  };
})();
