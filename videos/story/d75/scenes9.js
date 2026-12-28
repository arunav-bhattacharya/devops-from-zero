/* Steps 26 to 29: the full way in one picture, when it is too much, dos and don'ts, and Frank again. */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, text = k.text, L = k.when, KP = t.KP, V = k.V75, db = k.db, o = V.o;

  S[26] = function () {
    var s = '', P = 183, X = function (i) { return 96 + i * P; }, Y = 164, F = { hh: 38, rh: 34, z: 20 }, a = '4417', b = '8850';
    // [columns, second values, sentence, word]
    var TB = [['c', 1, '@table'], ['ck', 2, '@new'], ['cK', 3, '@values'], ['cK', 4, '@reads'], ['-K', 4, '@forgets'], ['K', 5, '@old']];
    // the four words above their tables
    [['1 &#160;add', 1, 1, 2, '@add'], ['2 &#160;copy', 2, 1, 3, '@copy'], ['3 &#160;change', 3, 2, 4, '@change'], ['4 &#160;remove', 5, 1, 5, '@remove']].forEach(function (q) { var w = q[2] * P - 15; s += V.p('<rect class="own" x="' + X(q[1]) + '" y="104" width="' + w + '" height="42" rx="12" fill="' + k.twoTone('#2F6FD8') + '"/><text class="own" x="' + (X(q[1]) + w / 2) + '" y="132.500" text-anchor="middle" style="font-size:23px;font-weight:700;fill:#fff">' + q[0] + '</text>', o(q[3], q[4])); });
    TB.forEach(function (q, i) {
      var on = o(q[1], q[2]), two = q[0].length > 1, G = db.grid(two ? X(i) - 3 : X(i) + (i ? 29 : 45), Y, two ? [64, 110] : [i ? 110 : 78], 2, F), kc = two ? 1 : 0;
      s += db.sheet(G, '', on);
      if (q[0] !== 'K') s += db.head(G, 0, 'code', on, i === 4 ? 'grey' : 0) + (i === 4 ? [0, 1].map(function (r) { return db.cell(G, r, 0, r ? '' : a, on, r ? 'empty' : 0); }).join('') : db.vals(G, 0, [a, b], on));
      if (/k/i.test(q[0])) s += db.head(G, kc, 'key_code', on, 'new') + (q[0] === 'ck' ? [0, 1].map(function (r) { return db.cell(G, r, 1, '', on, 'empty'); }).join('') : db.vals(G, kc, [a, b], on));
    });
    s += V.cx(X(4) + 84, 294, 'can be empty', o(4, '@forgets'), 20, V.MUT);
    // the versions: two neighbours overlap, never more
    var BAR = [[1, 96, 352, 1, 0], [2, 290, 694, 2, '@two'], [3, 632, 936, 4, '@three'], [4, 874, 1184, 4, '@four']], y = function (i) { return 324 + i * 48; };
    [[290, 352], [632, 694], [874, 936]].forEach(function (q, i) { s += V.p('<rect class="own" x="' + q[0] + '" y="312" width="' + (q[1] - q[0]) + '" height="202" rx="10" fill="#CFE8D8" stroke="#3F8F5F" stroke-width="2"/>', o(6, L(6, '@two', 0) + i * 260)); });
    BAR.forEach(function (q, i) { s += V.p('<rect class="hl" x="' + (q[1] - 5) + '" y="' + (y(i) - 5) + '" width="' + (q[2] - q[1] + 10) + '" height="48" rx="14"/><g class="own"><rect x="' + q[1] + '" y="' + y(i) + '" width="' + (q[2] - q[1]) + '" height="38" rx="10" fill="' + db.VER[q[0]] + '"/><text x="' + (q[1] + q[2]) / 2 + '" y="' + (y(i) + 27) + '" text-anchor="middle" style="font-size:22px;font-weight:700;fill:#fff">version ' + q[0] + '</text></g>', o(q[3], q[4], 0, i === 0 || i === 3 ? ['7@never'] : [])); });
    s += V.cx(640, 548, 'Two versions at most, and each table fits both', o(6, '@fits', 7), 26, V.OK);
    // can she still go back?
    s += V.tx(96, 614, 'Can she go back?', o(6, '@each', 0), 22, V.MUT) + ['yes', 'yes', 'yes', 'yes', 'to version 3', 'no'].map(function (q, i) { return i ? V.pill(X(i) + 84, 606, q, i < 4 ? 'ok' : i === 4 ? 'look' : 'bad', o(6, L(6, '@each', 0) + i * 170), 22) : ''; }).join('');
    s += V.p('<path class="own" d="M362,344 H1030 V452" fill="none" stroke="#B4553F" stroke-width="4" stroke-dasharray="9 8" stroke-linecap="round"/>', o(7, '@never')) + V.pill(790, 344, 'never together', 'bad', o(7, '@never'), 25) + V.cx(640, 552, 'At the airport, version 1 met version 4', o(7, '@airport'), 26, V.CLAY);
    return { s: s, dy: 0 };
  };

  S[27] = function () {
    var s = '', Y = [100, 212, 324], q = [['w75moon', 'Nobody uses it at night', 'You can close the app', 2, '@nobody', '@app', 'Stop, rename, start', 'two minutes', '@stop'], ['source', 'Hard to understand', 'The name is only old', 3, '@old', '@understand', 'Keep it in the table', '', '@keep'], ['w75plus', 'One more column', 'No old name goes', 4, '@column', '@more', 'Add it, then the new version', 'two steps', '@add']];
    s += [['1 &#160;add', 0], ['2 &#160;copy', 1], ['3 &#160;change', 2], ['4 &#160;remove', 3]].map(function (r) { return V.p('<rect class="own" x="' + (96 + r[1] * 276) + '" y="250" width="260" height="96" rx="18" fill="' + k.twoTone('#2F6FD8') + '"/><text class="own" x="' + (226 + r[1] * 276) + '" y="309" text-anchor="middle" style="font-size:32px;font-weight:700;fill:#fff">' + r[0] + '</text>', o(1, L(1, '@four', 0) + r[1] * 120, 2)); }).join('') + V.cx(640, 416, 'Four versions for one new name', o(1, '@new', 2), 30) + V.pill(640, 490, 'Always? No', 0, o(1, '@always', 2), 30);
    q.forEach(function (r, i) {
      s += k.duoI(r[0], 96, Y[i], 460, r[1], r[2], o(r[3], r[4]), {}, o(r[3], r[5])) + t.ar('M570,' + (Y[i] + 47) + ' H632', [646, Y[i] + 47], o(r[3], r[8]), '#3F8F5F');
      if (i !== 1) s += V.p('<rect class="own" x="660" y="' + Y[i] + '" width="524" height="94" rx="13" fill="#EFF8F2" stroke="#3F8F5F" stroke-width="2"/>' + text(686, Y[i] + 40, r[6], V.fz(24)) + text(686, Y[i] + 74, r[7], V.fz(22, V.OK)), o(r[3], r[8]));
      else s += V.p('<rect class="own" x="660" y="' + Y[i] + '" width="524" height="94" rx="13" fill="#EFF8F2" stroke="#3F8F5F" stroke-width="2"/>' + text(686, Y[i] + 38, r[6], V.fz(24)), o(3, '@keep')) + V.p('<rect class="own" x="682" y="' + (Y[1] + 50) + '" width="352" height="34" rx="8" fill="#191A1C"/><text class="mono ide" xml:space="preserve" x="696" y="' + (Y[1] + 74) + '">' + k.tokd.k('SELECT') + ' code ' + k.tokd.k('AS') + ' <tspan fill="#8FE0AE" font-weight="700">key_code</tspan></text>', o(3, '@better')) + V.tx(1050, Y[1] + 75, 'in code', o(3, '@better'), 22, V.OK);
    });
    s += V.sheet(96, 440, 1088, 206, '', o(5, 0)) + ['add', 'copy', 'change', 'remove'].map(function (w, i) { return V.p('<rect class="own" x="' + (120 + i * 162) + '" y="462" width="148" height="50" rx="12" fill="' + k.twoTone('#2F6FD8') + '"/><text class="own" x="' + (194 + i * 162) + '" y="495" text-anchor="middle" style="font-size:23px;font-weight:700;fill:#fff">' + (i + 1) + ' &#160;' + w + '</text>', o(5, L(5, '@four', 0) + i * 120)); }).join('') + V.tx(782, 482, 'The app is always open', o(5, '@open'), 23) + V.tx(782, 512, 'The old version loses something', o(5, '@loses'), 23);
    s += [['tag', 'A new name', '@name'], ['settings', 'A new type of value', '@type'], ['d', 'A column that goes', '@column']].map(function (q, i) { var x = [120, 422, 800][i], w = [288, 364, 360][i]; return V.p(db.hl(x, 540, w, 82, 13) + '<rect class="sheet" x="' + x + '" y="540" width="' + w + '" height="82" rx="13"/>' + (i === 0 ? k.known('document', x + 42, 581, 46) : i === 1 ? k.known('settings', x + 42, 581, 46) : k.known('database', x + 42, 581, 46)) + text(x + 78, 589, q[1], V.fz(24)), o(6, q[2])); }).join('');
    return { s: s, dy: 0 };
  };

  S[28] = function () {
    return { s: k.dos([['Set a lock timeout first', 'A long report can run at each moment', 2, '@set', '@report'], ['Try it with the real size', 'With three rows, each command is fast', 3, '@try', '@three'], ['Count the different rows', 'A missing value gives no error', 4, '@count', '@missing']],
      [['Rename a column in use', 'It fails at once', 5, '@rename', '@fails'], ['Copy all rows with one command', 'Its row locks stay until the end', 6, '@copy', '@locks'], ['Remove it on the first day', 'Then you have no way back', 7, '@remove', '@way']]), dy: 0 };
  };

  S[29] = function () {
    var s = '', d = V.d, X = 560, W = 624, E = 5;
    s += t.who(V.frank, 220, 452, 4, o(0, 0, E, ['1@frank']), {}, 0) + t.tag('Frank, at the airport', 220, 506, o(0, 0, E));
    // the platform of the opening, with both signs and both doors open
    var coach = function (x, open, q) { return V.p('<svg class="own" x="' + x + '" y="212" width="300" height="250" viewBox="0 0 300 250" overflow="visible">' + V.coachD(d, 0, 0, 300, open) + '</svg>', q); }, board = function (x, s1, c, q) { return V.p('<g class="own">' + V.boardD(d, x + 45, 132, 210, c) + '</g>' + db.mono(x + 150, 170, s1, 27, '#fff', 'middle', 700), q); };
    s += V.p('<path class="own" d="M' + X + ',107 H' + (X + W) + '" stroke="#24345A" stroke-width="4"/><g class="own">' + V.railD(d, X, 442, W) + '</g>', o(0, 0, E)) + coach(X, 1, o(0, 0, E)) + coach(X + 324, 1, o(0, 0, E)) + board(X, 'code', '#24345F', o(0, 0, E)) + board(X + 324, 'key_code', '#2F7D85', o(0, 0, E));
    s += V.cx(X + 150, 500, 'old version', o(4, '@old', E), 24) + V.cx(X + 474, 500, 'new version', o(4, '@new', E), 24) + V.pill(X + 312, 552, 'The table fits both', 'ok', o(4, '@fit', E), 28);
    s += V.phone(368, 210, '...', '', o(1, '@lands', '2@forty'), { w: 160, h: 216, head: 'Code of the car' }) + V.phone(368, 210, '4417', 'ok', o(2, '@forty', E), { w: 160, h: 216, head: 'Code of the car', z: 30 });
    var plate = function (v, q) { return V.p('<g class="own"><rect x="392" y="372" width="112" height="36" rx="10" fill="' + db.VER[v] + '"/><text x="448" y="397" text-anchor="middle" style="font-size:20px;font-weight:700;fill:#fff">version ' + v + '</text></g>', q); };
    s += plate(1, o(2, '@old', '3@new')) + plate(2, o(3, '@new', E));
    s += V.clock('k29', 96, 544, 214, ['3 min'], o(1, '@minutes', 3), 36) + V.g('b29', '<g transform="scale(1)">' + bus() + '</g>', o(1, '@bus', E)) + V.pill(X + 312, 614, 'He gets his car', 'ok', o(3, '@car', E), 26);
    // your turn
    s += V.cx(640, 150, 'Your turn', o(5, 0), 40, '#1F3F86', 700);
    [['Open the next change of your database', 5, '@open', 200], ['Ask: does the version of now still work after it?', 6, '@version', 306]].forEach(function (q, i) { s += V.sheet(190, q[3], 900, 86, text(268, q[3] + 53, q[0], V.fz(28)), o(q[1], q[2])) + k.num(230, q[3] + 43, i + 1, o(q[1], q[2])); });
    s += V.p('<rect class="own" x="240" y="446" width="320" height="110" rx="16" fill="#FBEEEA" stroke="#B4553F" stroke-width="2.400"/>' + text(400, 492, 'One change', V.mid(28, V.CLAY)) + text(400, 530, 'The answer is no', V.mid(23, V.CLAY)), o(7, '@no')) + t.ar('M580,501 H676', [692, 501], o(7, '@two'), k.NAVY) + ['First change', 'Second change'].map(function (q, i) { return V.p('<rect class="own" x="' + (712 + i * 190) + '" y="446" width="178" height="110" rx="16" fill="#EFF8F2" stroke="#3F8F5F" stroke-width="2.400"/>' + text(801 + i * 190, 510, q, V.mid(23, V.OK)), o(7, L(7, '@two', 0) + 200 + i * 260)); }).join('');
    return { s: s, dy: 0, go: V.life(7, { b29: [[446, 610], [3, '@gets', { x: 570 }, 1500]] }, function (n) { k.rollTo('k29', 1, false, 0); }) };
  };
  // the bus from the side, 0, 0 = the middle of its wheels
  function bus() { return '<g class="own"><rect x="-110" y="-74" width="220" height="70" rx="13" fill="' + k.twoTone('#3E7F9A') + '" stroke="#24345A" stroke-width="2"/>' + [0, 1, 2, 3].map(function (i) { return '<rect x="' + (-98 + i * 46) + '" y="-62" width="39" height="30" rx="5" fill="#EAF3FB" stroke="#24345A" stroke-width="1.400"/>'; }).join('') + '<rect x="86" y="-62" width="18" height="54" rx="4" fill="#EAF3FB" stroke="#24345A" stroke-width="1.400"/><text x="-6" y="-14" text-anchor="middle" style="font-size:20px;font-weight:700;fill:#fff">Rental cars</text><circle cx="-62" cy="-2" r="12" fill="#24345A"/><circle cx="-62" cy="-2" r="4.500" fill="#DCE1EA"/><circle cx="62" cy="-2" r="12" fill="#24345A"/><circle cx="62" cy="-2" r="4.500" fill="#DCE1EA"/></g>'; }
})();
