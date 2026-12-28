/* Steps 22 to 24: when you need a shared state, dos and don'ts, the meeting again with the one stock book of the opening. */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, text = k.text, L = k.when, KP = t.KP, B = t.B, NAVY = k.NAVY, C = k.COL, H = k.h33, o = H.o, each = H.each, mono = H.mono, N0 = { on: 0, now: [] };
  var note = function (x, y, z) { return '<g class="own" transform="translate(' + x + ' ' + y + ') scale(' + (z || 1) + ')"><rect x="-27" y="-28" width="54" height="62" rx="7" fill="#FFFDF6" stroke="#B9A77C" stroke-width="2.400"/>' + [0, 1, 2, 3].map(function (i) { return '<path d="M' + (-18 + i * 12) + ',-35 v13" stroke="#7D8CA8" stroke-width="4" stroke-linecap="round"/>'; }).join('') + '<path d="M-17,-6 h34 M-17,7 h34 M-17,20 h22" stroke="#B9A77C" stroke-width="3" stroke-linecap="round"/></g>'; };

  S[22] = function () {
    var s = '', Y = [104, 288, 472], HH = 168, W = [624, 470, 470], Q = [['You work alone,', 'on one laptop?', '2@alone'], ['Two people', 'run it?', '3@people'], ['A pipeline', 'runs it?', '4@pipeline']], A = [['A file in your folder', 'and a safe copy of it', '2@file'], ['One state', 'in one place, with a lock', '3@one'], ['One state, too', 'Its folder begins empty', '4@this']];
    Q.forEach(function (q, i) { var y = Y[i], a = A[i], w = L(1, '@ask', 0) + i * 200;
      s += H.box(96, y, 370, HH, text(170, y + 78, q[0], { s: 'font-size:27px;font-weight:650' }) + text(170, y + 113, q[1], { s: 'font-size:27px;font-weight:650' }), { on: 1, wait: w, now: [q[2]] }) + k.num(134, y + 69, i + 1, { on: 1, wait: w, now: [] });
      s += t.ar('M474,' + (y + 84) + ' H532', [546, y + 84], o(+a[2][0], a[2].slice(1)), NAVY, { w: 4 }) + H.box(560, y, W[i], HH, text(584, y + 52, a[0], { s: 'font-size:29px;font-weight:700' }) + text(584, y + 86, a[1], { c: 'k' }), o(+a[2][0], a[2].slice(1), [a[2]])); });
    s += part(k.known('laptop', 920, Y[0] + 84, 92) + note(1016, Y[0] + 82, 1.25), KP(o(2, '@file'))) + part(note(1122, Y[0] + 82, 1.25) + text(1122, Y[0] + 150, 'copy', { a: 'middle', c: 'k', s: 'font-size:21px' }), KP(o(2, '@copy', ['2@copy']))) + t.ok(1066, Y[0] + 84, o(2, '@enough'));
    [[1, '3@one', ['laptop', 'laptop'], '3@lock'], [2, '4@this', ['pipeline'], '4@this']].forEach(function (q) { var y = Y[q[0]] + 128, on = +q[1][0]; s += q[2].map(function (n, i) { return part(k.known(n, 612 + i * 268, y, 50), KP(o(on, q[1].slice(1)))); }).join('') + part('<path class="own" d="M646,' + y + ' H700' + (q[2].length > 1 ? ' M792,' + y + ' H846' : '') + '" stroke="#3F8F5F" stroke-width="4.600" stroke-linecap="round"/>' + note(740, y - 2, .8), KP(o(on, q[1].slice(1)))) + part(k.known('lock33', 772, y + 12, 32), KP(o(on, q[3].slice(1)))); });
    s += H.box(1046, Y[1], 138, 352, k.known('schedule', 1115, Y[1] + 108, 84) + H.mid(1115, Y[1] + 196, 'From', 26, 700) + H.mid(1115, Y[1] + 230, 'the first', 26, 700) + H.mid(1115, Y[1] + 264, 'day', 26, 700), o(5, '@first', ['5@first']));
    return { s: s, dy: 0 };
  };

  S[23] = function () {
    var s = k.dos([
      ['Read the number of “add” too', 'Too many new things: an empty state', 2, '@read', '@many'],
      ['Protect the state like a password', 'It has passwords in plain text', 3, '@protect', '@passwords'],
      ['Import only with 0 to destroy', 'A wrong block can replace the real thing', 4, '@apply', '@wrong']], [
      ['Edit the state by hand', 'One wrong id joins another thing', 5, '@edit', '@wrong'],
      ['Put the state into Git', 'Git keeps each old copy', 6, '@put', '@keeps'],
      ['Break a lock that a run needs', 'Then two runs write at the same time', 7, '@break', '@two']], { H: 148 });
    s += k.duo(652, 120, 532, 'For each state', 'Three things to do, three to avoid', { on: 1, off: 5, wait: '@rules' }, C.BLUE[1]);
    s += H.box(652, 236, 532, 390, k.known('terraform', 716, 296, 66) + text(766, 306, 'The last line of the plan', B) + mono(676, 400, 'Plan: <tspan fill="#A03E28" font-weight="700">4 to add</tspan>,', 40) + mono(676, 452, '0 to change, 0 to destroy', 26) + text(676, 546, 'You expected one change', { s: 'font-size:26px;font-weight:650;fill:#8E3A26' }), o(2, '@number', ['2@add'], 3));
    s += H.box(652, 236, 532, 390, '', o(3, '@state', [], 4)) + part(note(812, 408, 3.2) + mono(918, 592, 'practice-only', 26, { a: 'middle', b: 700, c: H.BAD }), KP(o(3, '@state', [], 4))) + part(k.known('lock33', 1010, 400, 150, { state: 'new' }), KP(o(3, '@protect', [], 4)));
    s += H.box(652, 236, 532, 390, mono(780, 392, '1', 92, { a: 'middle', b: 700, c: '#1D4FA3' }) + text(850, 376, 'to import', { s: 'font-size:32px;font-weight:700' }) + mono(780, 542, '0', 92, { a: 'middle', b: 700, c: H.GOOD }) + text(850, 526, 'to destroy', { s: 'font-size:32px;font-weight:700' }), o(4, '@import', ['4@zero'], 5));
    return { s: s, dy: 0 };
  };

  S[24] = function () {
    var s = '', d = k.pen33, Y0 = 92, TEA = ['Assam', 'Sencha', 'Earl Grey', 'Rooibos', 'Darjeeling', 'Green tea', 'Chai'], G = 470;
    s += t.win(96, Y0, 390, 384, 'Orders of the store', 'teashop', { on: 0, now: ['1@store'] });
    H.MORN.concat(H.NOON).forEach(function (n, i) { var y = Y0 + 84 + i * 43, g = i > 3; s += part('<rect class="hl" x="108" y="' + (y - 24) + '" width="366" height="38" rx="8"/>' + text(124, y + 4, String(n), { s: 'font-size:25px;font-weight:700' + (g ? ';fill:#2B6B49' : '') }) + text(208, y + 4, TEA[i], { s: 'font-size:25px' + (g ? ';fill:#2B6B49' : '') }), KP(o(g ? 1 : 0, g ? L(1, '@seven', 0) + (i - 4) * 120 : 0, []))); });
    s += t.ok(452, Y0 + 80, o(1, '@orders'));
    s += t.who('Zoe', 556, 180, 1, { on: 0, now: ['1@meeting'] }, {}, 0) + t.txt(626, 136, 'Zoe, in the meeting', N0, { s: 'font-size:26px;font-weight:650' }) + t.txt(626, 170, 'One shop, one database', o(1, '@one', ['1@one']), { s: 'font-weight:650;fill:#2B6B49' });
    // the two desks, and the book on its stand
    var T = function (x, y, q, z, w, c, a) { return '<text x="' + x + '" y="' + y + '"' + (a ? ' text-anchor="' + a + '"' : '') + ' style="font-size:' + z + 'px;font-weight:' + w + ';fill:' + c + '">' + q + '</text>'; };
    s += part('<g class="own">' + k.desk33(d, 520, 392, 170, 84) + k.desk33(d, 1006, 392, 170, 84) + '</g>' + T(605, 434, 'Tom', 23, 700, '#24345A', 'middle') + T(1091, 434, 'Zoe', 23, 700, '#24345A', 'middle'), KP({ on: 0, now: ['2@laptops'] }));
    var small = function (x, kind, a, op) { return part('<g class="own">' + k.book33(d, x, 236, 166, 154, kind) + '</g>' + T(x + 32, 268, 'State', 22, 700, '#17233F') + T(x + 32, 318, a, 23, 700, kind === 'bad' ? H.BAD : '#17233F') + T(x + 32, 350, kind === 'bad' ? '3 orders' : '4 orders', 21, 500, '#4A5670'), KP(op)); };
    s += small(522, 'calm', 'calm-owl', o(2, '@two', [], 3)) + small(1008, 'bad', 'brave-fox', o(2, '@two+250', ['2@states'], 3));
    var big = function (on, off) { var op = on ? o(on, on === 3 ? '@one' : 0, ['3@one', '4@state', '3@lock'], off) : { on: 0, off: off, now: ['1@one'] }; return part('<rect class="hl" x="712" y="202" width="272" height="196" rx="16"/><g class="own">' + k.stand33(d, 848, 394, 82) + k.book33(d, 720, 210, 256, 180, 'ok') + d.lock(944, 238, .9, '#2F7D55') + '</g>' + T(754, 244, 'State', 24, 700, '#1F5B3E') + T(754, 294, 'tea-db-calm-owl', 24, 700, '#1F5B3E') + T(754, 328, '7 orders', 22, 500, '#4A5670') + T(754, 368, 'Tom, Zoe', 22, 650, '#1F5B3E'), KP(op)); };
    s += big(0, 2) + big(3, 99) + t.ok(984, 212, o(3, '@lock'));
    // the task
    s += H.box(96, 498, 1088, 142, text(124, 562, 'The same files on both laptops', { s: 'font-size:30px;font-weight:650' }) + text(124, 608, 'But two states', { s: 'font-size:30px;font-weight:700;fill:#8E3A26' }), o(2, '@files', ['2@files'], 3)) + H.box(96, 498, 1088, 142, text(124, 578, 'One state, in one place, with a lock', { s: 'font-size:34px;font-weight:700;fill:#2B6B49' }), o(3, 0, ['3@one'], 4));
    s += H.box(96, 498, 1088, 142, text(124, 578, 'Terraform knows only what is in its state', { s: 'font-size:34px;font-weight:700;fill:#1D4FA3' }), o(4, 0, ['4@knows'], 5));
    s += part('<rect class="own" x="96" y="498" width="1088" height="142" rx="12" fill="#EDF1F8" stroke="#8DA3C4" stroke-width="1.4"/>' + text(122, 545, 'Your turn', B), KP(o(5, 0))) + k.num(286, 537, 1, o(5, '@where')) + t.txt(314, 546, 'Where is the state file, and who has it?', o(5, '@where', ['5@state', '5@who']), { s: 'font-size:27px;font-weight:650' }) + k.num(286, 600, 2, o(6, '@laptop')) + t.txt(314, 609, 'A laptop? Move it to a backend with a lock', o(6, '@laptop', ['6@move', '6@lock']), { s: 'font-size:27px;font-weight:650' });
    return { s: s, dy: 0 };
  };
})();
