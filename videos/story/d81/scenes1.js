/* Steps 2 to 4: what the script does, the missing letter, the two faults */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, text = k.text, L = k.when, KP = t.KP, I = k.ident, d = k.d81, D = k.tokd, OK = '#3F8F5F', BAD = '#B4553F', E = 'cubic-bezier(.45,0,.2,1)';

  S[2] = function () {
    var s = '', X = 292, Y = 128, W = 600, H = 400, g = d.geo(X, Y, W, H), CX = 930, p = g.paper, home = [CX + 64 - p[0], 372 - p[1]], NW = 254;
    s += t.who('Victor', 178, 230, 1.5, { on: 0, now: ['1@victor'] }) + part(text(178, 344, 'Engineer', { a: 'middle', c: 'k' }) + text(178, 374, 'at Bookshop', { a: 'middle', c: 'k' }), KP({ on: 1, wait: '@engineer' }));
    s += d.bucket(X, Y, W, H, { on: 2, wait: '@bucket' }, { long: 1, o: { now: ['2@bucket'] }, inv: { now: ['3@names'] }, lists: { now: ['4@lists'] }, files: { on: 2, wait: '@invoices' } }) + t.tag('A store for files in the cloud', X + W / 2, 578, { on: 2, off: 3, now: [], wait: '@store' });
    s += d.sc(CX, 128, NW, { on: 1, now: ['1@script', '3@first'], wait: '@script' }, { b: 'each night' });
    // twelve short names go from the folder to the list
    s += part(I.R(CX, 292, NW, 208, 14, '#F6F8FC', '#A9B9D6', 1.8) + text(CX + 20, 328, 'Its list', { s: 'font-size:22px;font-weight:650' }), KP({ on: 3, now: [], wait: '@writes' }));
    s += part('<g id="n2">' + d.sheet(p[0], p[1], p[2], p[3], 'names.txt', ['#E8F0FC', '#4F7FC4']) + '</g>', KP({ on: 3, now: [], wait: '@list' }));
    s += t.ar('M' + (g.a[0] + 150) + ',118 V114 q0,-10 10,-10 H905 q10,0 10,10 V386 q0,10 6,10', [CX - 6, 396], { on: 3, off: 4, now: [], wait: '@names' });
    s += part(text(CX + 20, 482, '12 names', { s: 'font-size:22px;font-weight:600' }), KP({ on: 3, off: 5, now: [], wait: '@writes' })) + part(I.hl(CX + 14, 446, NW - 28, 46, 8) + text(CX + 24, 478, 'invoices: 12', { s: 'font-size:26px;font-weight:700' }), KP({ on: 5, wait: '@counts' }));
    [['Ask for the names', 3, '@first'], ['Write the list', 4, '@puts'], ['Count its lines', 5, '@counts'], ['Delete the list', 6, '@deletes']].forEach(function (q, i) { var x = 96 + i * 274; s += part(I.hl(x, 566, 260, 62, 12) + '<rect class="sheet" x="' + x + '" y="566" width="260" height="62" rx="12"/><circle class="own" cx="' + (x + 30) + '" cy="597" r="15" fill="#1F3A78"/><text x="' + (x + 30) + '" y="604" text-anchor="middle" style="font-size:20px;font-weight:700;fill:#fff">' + (i + 1) + '</text>' + text(x + 56, 605, q[0], { s: 'font-size:22px;font-weight:600' }), KP({ on: q[1], now: [q[1]], wait: q[2] })); });
    s += part('<g class="own">' + I.R(CX, 232, NW, 48, 12, '#EEF0F4', '#8794AE', 2, '8 6') + '</g>' + text(CX + NW / 2, 264, 'What if it stops?', { a: 'middle', s: 'font-size:23px;font-weight:650' }), KP({ on: 7, wait: '@stops' }));
    return { s: s, dy: 0, go: d.each(7, function (n, mv) {
      var F = [0, 0], O = [0, -90];
      if (n === 4 && mv) { var u = L(4, '@puts', 0); k.fly('n2', mv, [[0, home, 1], [u, home, 1, E], [u + 900, F, 1]]); }
      else if (n === 6 && mv) { var v = L(6, '@deletes', 0); k.fly('n2', mv, [[0, F, 1], [v, F, 1, E], [v + 600, O, 0]]); }
      else if (n === 7 && mv) { var w = L(7, '@still', 0); k.fly('n2', mv, [[0, F, 0], [w, F, 0], [w + 300, F, 1]]); }
      else k.fly('n2', false, [[0, n < 4 ? home : F, n === 6 ? 0 : 1]]); }) };
  };

  S[3] = function () {
    var s = '', X = 96, W = 1088, y = function (i) { return 172 + i * 34; }, X2 = X + 58 + 12, col = function (n) { return X2 + 12 * n; }, last = d.SCRIPT[8];
    s += t.ide(X, 104, W, 372, 'count-invoices.sh', { on: 0, now: ['1@script'] });
    d.SCRIPT.forEach(function (q, i) { s += t.src(X + 12, y(i), W - 24, i + 1, q, { on: 0, now: i === 3 ? ['1@four'] : i === 8 ? ['2@nine', '3@nine'] : [] }); });
    // the name in line nine: $LIST, and the place of the missing S. aws s3 rm "$BUCKET/ has 19 letters
    var nx = X + 12 + 58 + 12 * 19;
    s += part('<g class="own"><rect x="' + (nx - 3) + '" y="' + (y(8) - 17) + '" width="66" height="34" rx="6" fill="none" stroke="#F4806E" stroke-width="3"/></g>', KP({ on: 3, now: [], wait: '@list' }));
    s += part('<g class="own"><path d="M' + (nx + 66) + ',' + (y(8) + 20) + ' v26" stroke="' + BAD + '" stroke-width="3"/>' + I.R(nx - 62, 492, 256, 48, 12, '#FBE4DC', BAD, 2.2) + '</g>' + text(nx + 66, 524, 'The S is missing', { a: 'middle', s: 'font-size:23px;font-weight:650' }), KP({ on: 3, off: 4, now: [], wait: '@missing' }));
    s += k.duo(X, 526, 370, 'LISTS', 'Its value: lists', { on: 1, off: 3, now: ['1@variable', '2@value'], wait: '@variable' }, '#8A5C9E');
    // below: what the line says
    var A = 528, B2 = 590, row = function (yy, name, end, o, o2, bad) { return part(I.hl(X, yy - 26, W, 52, 12) + '<g class="own">' + I.R(X, yy - 26, W, 52, 12, bad ? '#FBEDE8' : '#EDF6F0', bad ? BAD : OK, 2) + '</g><text class="mono" x="' + (X + 20) + '" y="' + (yy + 7) + '" style="font-size:21px;font-weight:700">' + name + '</text><text class="mono" x="' + (X + 160) + '" y="' + (yy + 7) + '" style="font-size:21px">delete s3://bookshop-invoices/' + end + '</text>' + (bad ? '<rect class="own" x="' + (X + 164 + 30 * 12.7) + '" y="' + (yy - 16) + '" width="76" height="32" rx="7" fill="#fff" stroke="' + BAD + '" stroke-width="2.200" stroke-dasharray="7 6"/>' : ''), KP(o)) + part(text(X + W - 24, yy + 8, bad ? 'all in the bucket' : 'only this folder', { a: 'end', s: 'font-size:23px;font-weight:650;fill:' + (bad ? '#8E4636' : '#2B6B49') }), KP(o2)); };
    s += part('<text class="mono" x="' + (X + 330) + '" y="582" style="font-size:44px;font-weight:700">$LIST</text>' + '<path class="own" d="M' + (X + 486) + ',567 H' + (X + 556) + ' m-12,-9 l12,9 l-12,9" fill="none" stroke="#1F3A78" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>', KP({ on: 4, off: 5, now: [], wait: '@know' })) + part('<g class="own">' + I.R(X + 582, 532, 160, 70, 12, '#fff', BAD, 2.6, '9 8') + '</g>' + text(X + 760, 576, 'nothing', { s: 'font-size:28px;font-weight:650' }), KP({ on: 4, off: 5, wait: '@nothing' }));
    s += row(A, '$LISTS', 'lists', { on: 5, now: ['5@right'], wait: '@right' }, { on: 5, wait: '@folder' }) + row(B2, '$LIST', '', { on: 6, now: ['6@wrong'], wait: '@wrong' }, { on: 6, wait: '@all' }, 1);
    return { s: s, dy: 0 };
  };

  S[4] = function () {
    var s = '', X = [96, 664], W = 520, Y = 140, H = 440, i;
    // the emails that bring the invoices back
    s += d.card(96, 170, 480, 210, { on: 1, off: 3, now: ['1@customers'], wait: '@customers' }, k.known('document', 180, 274, 100) + text(256, 266, 'The customers', { s: 'font-size:28px;font-weight:650' }) + text(256, 304, 'have them in emails', { c: 'k' })) + d.card(704, 170, 480, 210, { on: 1, off: 3, now: ['1@two'], wait: '@office' }, k.known('schedule', 788, 274, 100) + text(864, 266, 'The office', { s: 'font-size:28px;font-weight:650' })) + part(text(864, 304, 'two weeks of work', { c: 'k' }), KP({ on: 1, off: 3, wait: '@two' })) + t.ar('M590,275 H678', [690, 275], { on: 1, off: 3, now: [], wait: '@office' });
    s += d.big(640, 510, 'Why was this possible at all?', { on: 2, off: 3, wait: '@why' }, 42);
    s += d.card(X[0], Y, W, H, { on: 3, now: ['3@first'], wait: '@first' }, text(X[0] + 74, Y + 53, 'A wrong letter', { s: 'font-size:29px;font-weight:700' })) + k.num(X[0] + 42, Y + 43, 1, { on: 3, wait: '@first' }) + part('<text class="mono" x="' + (X[0] + 40) + '" y="' + (Y + 142) + '" style="font-size:44px;font-weight:700">$LIST</text>' + k.xmark(X[0] + 200, Y + 127), KP({ on: 3, now: [], wait: '@letter' })) + part(k.known('clock', X[0] + 330, Y + 126, 46) + text(X[0] + 364, Y + 135, '1 minute', { s: 'font-size:26px;font-weight:650' }), KP({ on: 3, wait: '@minute' }));
    [['next month', '$BUKET', '@month'], ['some day', '$LSITS', '@each']].forEach(function (q, j) { var y = Y + 230 + j * 90; s += part('<g class="own">' + I.R(X[0] + 28, y, W - 56, 66, 12, '#FBEDE8', BAD, 1.8, '9 7') + '</g>' + text(X[0] + 48, y + 41, q[0], { s: 'font-size:23px;font-weight:600' }) + '<text class="mono" x="' + (X[0] + W - 50) + '" y="' + (y + 43) + '" text-anchor="end" style="font-size:30px;font-weight:700">' + q[1] + '</text>', KP({ on: 4, now: [], wait: q[2] })); });
    s += d.card(X[1], Y, W, H, { on: 5, now: ['5@second', '7@rights'], wait: '@second' }, text(X[1] + 74, Y + 53, 'All rights', { s: 'font-size:29px;font-weight:700' })) + k.num(X[1] + 42, Y + 43, 2, { on: 5, wait: '@second' });
    s += d.sc(X[1] + 28, Y + 84, 266, { on: 5, now: [], wait: '@script' }) + part(text(X[1] + 28, Y + 226, '“Delete all invoices?”', { s: 'font-size:25px;font-weight:650' }), KP({ on: 5, now: [], wait: '@asked' })) + part(k.known('cloud', X[1] + 420, Y + 132, 104) + text(X[1] + 420, Y + 226, 'AWS', { a: 'middle', s: 'font-size:25px;font-weight:650' }), KP({ on: 5, now: [], wait: '@cloud' })) + t.ar('M' + (X[1] + 302) + ',' + (Y + 132) + ' H' + (X[1] + 346), [X[1] + 358, Y + 132], { on: 5, now: [], wait: '@asked' });
    s += part('<g class="own">' + I.R(X[1] + 28, Y + 300, W - 56, 96, 14, '#FBE4DC', BAD, 2.4) + '</g>' + text(X[1] + W / 2, Y + 361, 'Yes', { a: 'middle', s: 'font-size:38px;font-weight:700;fill:#8E4636' }), KP({ on: 5, off: 6, now: [], wait: '@yes' })) + part('<g class="own">' + I.R(X[1] + 28, Y + 300, W - 56, 96, 14, '#FBE4DC', BAD, 2.4) + '</g>' + text(X[1] + W / 2 + 14, Y + 357, 'It never needs this yes', { a: 'middle', s: 'font-size:27px;font-weight:700;fill:#8E4636' }) + k.xmark(X[1] + 62, Y + 348), KP({ on: 6, now: [], wait: 0 }));
    s += k.ring(X[1], Y, W, H, 16, { on: 7, wait: '@rights' }) + t.tag('First', X[1] + W - 70, Y + 42, { on: 7, wait: '@begins' });
    return { s: s, dy: 0 };
  };
})();
