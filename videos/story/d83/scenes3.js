/* Steps 8 and 9: the school. Two class rooms, and above them the head with one rule for all */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, text = k.text, L = k.when, KP = t.KP, I = k.ident, d = k.d83, OK = d.OK, BAD = d.BAD, E = 'cubic-bezier(.45,0,.2,1)', T1 = { who: 'cu11' }, T2 = { who: 'cu15' }, HEAD = { who: 'cu16' };

  S[8] = function () {
    var s = '', Z = 1.42, X = [352, 928], Y = 372, CW = 420, sheet = function (i) { return X[i] - CW / 2; }, LY = 540;
    [0, 1].forEach(function (i) {
      s += t.pic('D83Class', X[i], Y, Z, { on: 1, now: i ? ['4@next'] : [], wait: '@school' }, {}, [0, 0]) + d.wallU(X[i], Y, Z, d.LISTW, { on: 2, off: i ? undefined : '3@wipes', wait: '@list' });
      s += d.man(i ? T2 : T1, X[i] + 118, Y - 10, Z, { on: 1, now: i ? [] : ['3@teacher'], wait: '@class' }, { pose: 'stand', flip: 1 }) + t.pic('D83Desks', X[i], Y, Z, { on: 1, now: [], wait: '@school' }, {}, [0, 0]);
      s += t.tag('Class ' + (i + 1), X[i] - 190, 476, { on: 1, now: ['1@door'], wait: '@door' }) + t.tag('Teacher', X[i] + 214, 492, { on: 1, now: [], wait: '@class' });
      s += d.box(sheet(i), LY, CW, 102, { on: 2, now: i ? ['4@list'] : ['2@pupils'], wait: '@list' }, '<g class="own"><path d="M' + sheet(i) + ',' + (LY + 42) + ' V' + (LY + 14) + ' a14,14 0 0 1 14,-14 H' + (sheet(i) + CW - 14) + ' a14,14 0 0 1 14,14 V' + (LY + 42) + ' Z" fill="#3F6FA6"/></g><text class="onb" x="' + X[i] + '" y="' + (LY + 30) + '" text-anchor="middle" style="font-size:24px;font-weight:700;fill:#fff">pupils</text>');
      (i ? ['Jan', 'Eva', 'Nik'] : ['Ida', 'Tim', 'Lea']).forEach(function (n, j) { s += part(text(X[i] - 130 + j * 130, LY + 82, n, { a: 'middle', s: 'font-size:28px;font-weight:650' }), KP({ on: 2, off: i ? undefined : '3@wipes', now: [], wait: '@list' })); });
    });
    s += part(text(X[0], LY + 81, 'empty', { a: 'middle', c: 'k', s: 'font-size:26px' }), KP({ on: 3, now: [], wait: '@away' })) + part(k.tick(X[1] + CW / 2, LY), KP({ on: 4, now: [], wait: '@changes' }));
    s += part('<g class="own">' + I.R(631, 130, 18, 510, 6, '#4F8AEA') + '</g>', KP({ on: 6, now: [], wait: '@wall' })) + t.tag('The wall', 640, 112, { on: 6, wait: '@wall' });
    return { s: s, dy: 0 };
  };

  S[9] = function () {
    var s = '', Z = 1.12, X = [298, 982], Y = 528, HX = 640, HY = 262, HZ = .92;
    [0, 1].forEach(function (i) { s += t.pic('D83Class', X[i], Y, Z, { on: 0, now: [] }, {}, [0, 0]) + (i ? d.wallU(X[i], Y, Z, d.LISTW, { on: 0 }) : '') + d.wallU(X[i], Y, Z, d.RULEW, { on: 1, wait: '@hangs' }); });
    s += d.wallV(X[0], Y, Z, d.WINOPEN, { on: 5, wait: '@ignore' });
    s += d.man(T1, X[0] + 60, Y - 26, Z, { on: 0, now: ['3@teacher', '4@teacher', '5@teacher'] }, { pose: 'stand', flip: 1, id: 't9' }) + d.man(T2, X[1] + 60, Y - 26, Z, { on: 0, now: [] }, { pose: 'stand', flip: 1 });
    [0, 1].forEach(function (i) { s += t.pic('D83Desks', X[i], Y, Z, { on: 0, now: [] }, {}, [0, 0]) + t.tag('Class ' + (i + 1), X[i] - 146, Y + 92, { on: 0, now: [] }); });
    s += t.pic('OfficeRoom', HX, HY, HZ, { on: 1, now: [], wait: '@head' }, {}, [0, 0]) + d.man(HEAD, HX + 4, HY + 6, HZ, { on: 1, now: ['1@head', '4@head'], wait: '@head' }, { pose: 'stand' }) + t.tag('Head of the school', HX + 206, 150, { on: 1, now: ['1@head'], wait: '@head' });
    [0, 1].forEach(function (i) { s += part('<g id="r9' + i + '"><g class="own">' + I.R(HX - 17, HY - 60, 34, 42, 3, '#fff', OK, 2.2) + '<path d="M' + (HX - 9) + ',' + (HY - 50) + ' h18 M' + (HX - 9) + ',' + (HY - 42) + ' h14" stroke="#5B7195" stroke-width="2.600" stroke-linecap="round"/><circle cx="' + HX + '" cy="' + (HY - 29) + '" r="5" fill="' + OK + '"/></g></g>', { on: 1, cls: 'keep', now: [], wait: 0 }); });
    s += d.box(510, 382, 260, 148, { on: 1, now: ['1@rule', '2@storm'], wait: '@rule' }, text(640, 418, 'House rule', { a: 'middle', s: 'font-size:25px;font-weight:700' }) , 'ok') + part(text(640, 462, 'In a storm, all', { a: 'middle' }) + text(640, 496, 'windows stay closed', { a: 'middle' }), KP({ on: 2, now: [], wait: '@storm' }));
    s += d.say(96, 116, 330, ['The teacher decides', 'the work, chairs, board'], { on: 3, off: 5, now: [], wait: '@decides' }, 'look', { z: 23 }) + d.say(510, 548, 260, 'Only the head', { on: 4, off: 6, now: [], wait: '@only' }, 'ok', { z: 24, h: 60 }) + d.say(96, 116, 330, ['On the wall, and still', 'the window is open'], { on: 5, now: [], wait: '@ignore' }, 'grey', { z: 23 });
    s += d.card(870, 196, 314, 'cloud', 'The cloud', 'checks each request', { on: 6, now: ['6@cloud'], wait: '@cloud' }, 'ok') + part(k.known('lock', 1184, 196, 38, { c: OK }), KP({ on: 6, now: [], wait: '@checks' }));
    return { s: s, dy: 0, go: d.each(6, function (n, mv) {
      [0, 1].forEach(function (i) { var F = [X[i] + 159 - HX, Y - 68 - (HY - 40)]; if (n === 1 && mv) { var a = L(1, '@same', 0); k.fly('r9' + i, mv, [[0, [0, 0], 0], [a, [0, 0], 0], [a + 150, [0, 0], 1, E], [a + 900, F, 1], [a + 1060, F, 0]]); } else k.fly('r9' + i, false, [[0, F, 0]]); });
      var A = [0, 0], B = [52, 26]; if (n === 4 && mv) { var b = L(4, '@take', 0); k.fly('t9', mv, [[0, A, 1], [b, A, 1, E], [b + 700, B, 1]]); } else if (n === 5 && mv) { k.fly('t9', mv, [[0, B, 1, E], [900, [-183, -2], 1]]); } else k.fly('t9', false, [[0, n === 4 ? B : n >= 5 ? [-183, -2] : A, 1]]);
    }) };
  };
})();
