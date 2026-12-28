/* Step 21: what a signature is. First a name that everybody can write, and a password that goes away; then two places, one above the other: bookshop makes a number from the text and the private part, archive checks it with the public part.
   One letter of the text changes, and the number does not fit. The text, the number and the two refusals come from a real run (redo/brief/runs/d07/sign-mac.log): the number is the start of a real signature. */
(function () {
  var k = KIT, S = k.S, t = k.work, D = k.D7, o = D.o, part = k.part, text = k.text, L = k.when, KP = t.KP, X = 96, W = 1088, NAVY = k.NAVY, i, SIG = 'db 38 f0 04 f8 a9 ...';
  // the text as a paper around 0, 0. bad: its last letter is wrong
  var note = function (w, bad) { return '<rect class="own" x="' + -w / 2 + '" y="-33" width="' + w + '" height="66" rx="10" fill="#fff" stroke="' + (bad ? '#B4553F' : '#2C4273') + '" stroke-width="2.400"/><text class="own" x="0" y="10" text-anchor="middle" style="font-size:29px;font-weight:700;fill:#1F2A44">I am Zo<tspan fill="' + (bad ? '#B24A31' : '#1F2A44') + '">' + (bad ? 'a' : 'e') + '</tspan></text>'; };
  var num = function (cx, cy, w) { return '<g class="own"><rect x="' + (cx - w / 2) + '" y="' + (cy - 33) + '" width="' + w + '" height="66" rx="10" fill="#15171A"/></g><text class="mono own" xml:space="preserve" x="' + cx + '" y="' + (cy + 10) + '" text-anchor="middle" style="font-size:26px;font-weight:700;fill:#8FE0AE">' + SIG + '</text>'; };
  var at = function (x, y, s) { return '<g transform="translate(' + x + ' ' + y + ')">' + s + '</g>'; };
  S[21] = function () {
    var s = '', T = {}, U3 = { off: 3 }, RX = 784, RW = 400, plus = function (x, y, c) { return text(x, y + 13, c || '+', { a: 'middle', s: 'font-size:40px;font-weight:700' }); };
    // who sends the text?
    s += t.who('Zoe', 168, 200, 1.15, { on: 0, off: 3, now: ['1@zoe'] }, {}, 0) + D.card(X, 392, 340, 190, k.known('d7bad', X + 66, 487, 84) + text(X + 128, 498, 'A stranger', { s: 'font-size:33px;font-weight:700' }), o(1, '@stranger', { off: 3, now: ['1@stranger'] }));
    s += D.rack(RX, 92, RW, 490, 'archive', o(0, 0, U3));
    s += D.mv('na21', note(210), { on: 1, off: 3 }) + D.mv('nb21', note(210), { on: 1, off: 3 }); T.na21 = [[380, 226, 0], [1, '@text', { o: 1 }, 160], [1, '@archive', { x: RX + 200, y: 226 }, 800]]; T.nb21 = [[570, 487, 0], [1, '@same', { o: 1 }, 160], [1, '@same', { x: RX + 200, y: 330 }, 700, 100]];
    s += t.txt(RX + 200, 446, 'Who is Zoe?', o(1, '@same+700', { off: 2 }), D.mid(38, D.BLUE, 700)) + t.txt(610, 640, 'Two equal texts prove nothing', o(1, '@same+700', { off: 2 }), D.mid(30, 0, 700));
    s += D.mv('pw21', D.box(-120, -36, 240, 72, '#fff', '#B4553F', 11) + k.known('key', -80, 0, 44) + text(24, 9, 'Password', { a: 'middle', s: 'font-size:26px;font-weight:700' }), { on: 2, off: 3 }); T.pw21 = [[400, 310, 0], [2, '@password', { o: 1 }, 160], [2, '@give', { x: RX + 200, y: 440 }, 800]];
    s += t.txt(610, 640, 'You give it away', o(2, '@give', U3), D.mid(34, D.CLAY, 700));
    // above: bookshop makes the number. Below: archive checks it
    var Y1 = 92, Y2 = 276, H = 166, c1 = Y1 + 104, c2 = Y2 + 104, band = function (y, name, icon, oo) { return D.card(X, y, W, H, k.known(icon, X + 34, y + 32, 38) + text(X + 62, y + 41, name, { s: 'font-size:25px;font-weight:700' }), oo); };
    s += band(Y1, 'bookshop: calculates', 'node', o(3, 0)) + part(at(X + 130, c1, note(200)), KP(o(3, '@text', { off: '5@change' }))) + part(at(X + 130, c1, note(200)), KP(o(5, '@change'))) + part(plus(X + 262, c1), KP(o(3, '@private'))) + D.half(X + 296, c1 - 46, 'private', o(3, 0, { now: ['3@private', '8@private'] })) + t.ar('M' + (X + 540) + ',' + c1 + ' H' + (X + 606), [X + 622, c1], o(3, '@calculates'), NAVY, { w: 4.5, k: 1.5 }) + part(num(X + 838, c1, 400), KP(o(3, '@number', { now: ['3@number'] })));
    s += t.txt(X + 838, Y1 + 42, 'A long number', o(3, '@number', { off: '6@signature' }), D.mid(24)) + t.txt(X + 838, Y1 + 42, 'The signature', o(6, '@signature'), D.mid(26, D.BLUE, 700));
    s += part(D.box(X, Y2, W, H, '#F6F8FC', '#C3CEE2', 14, 1) + text(X + 62, Y2 + 41, 'archive', { s: 'font-size:25px;font-weight:700;fill:#7C879C' }), KP(o(3, 0, { off: 4 }))) + t.txt(640, 560, 'Only this file knows the secret', o(3, '@secret', { off: 4 }), D.mid(42, D.BLUE, 700));
    s += band(Y2, 'archive: checks', 'node', o(4, 0)) + part(at(X + 130, c2, note(200)), KP(o(4, '@text', { off: '5@letter' }))) + part('<rect class="hl hbad" x="' + (X + 22) + '" y="' + (c2 - 41) + '" width="216" height="82" rx="15"/>' + at(X + 130, c2, note(200, 1)), KP(o(5, '@letter', { off: 6, now: ['5@letter'] }))) + part(at(X + 130, c2, note(200)), KP(o(6, 0)));
    s += part(plus(X + 262, c2) + num(X + 474, c2, 372), KP(o(4, '@number', { now: ['5@number'] }))) + part(plus(X + 690, c2), KP(o(4, '@public'))) + D.half(X + 714, c2 - 46, 'public', o(4, '@public', { now: ['4@public', '7@public'] }));
    s += D.sign(X + 1042, c2, 0, o(4, '@fit', { off: '5@letter' }), 2) + D.sign(X + 1042, c2, 1, o(5, '@not', { off: 6 }), 2) + D.sign(X + 1042, c2, 0, o(6, 0), 2);
    s += t.txt(640, 558, 'They fit', o(4, '@fit', { off: 5 }), D.mid(56, D.OK, 700)) + t.txt(640, 540, 'One letter is different', o(5, '@letter', { off: 6 }), D.mid(34, 0, 700)) + t.txt(640, 606, 'They do not fit', o(5, '@not', { off: 6 }), D.mid(52, D.CLAY, 700));
    // the name, who can do what, and the limits
    var Y3 = 464, H3 = 172, half = function (i, a, b, oo, c, icon) { var x = i ? 652 : X; return D.card(x, Y3, 532, H3, (icon ? k.known(icon, x + 66, Y3 + 86, 76) : D.signSvg(x + 66, Y3 + 86, c === D.CLAY ? 1 : 0, 2.1)) + text(x + 128, Y3 + 78, a, { s: 'font-size:32px;font-weight:700' + (c ? ';fill:' + c : '') }) + text(x + 128, Y3 + 120, b, { c: 'k', s: 'font-size:25px' }), oo, c === D.CLAY); };
    s += t.txt(640, 572, 'Signature', o(6, '@signature', { off: '6@two' }), D.mid(76, D.BLUE, 700)) + half(0, 'Who signed', 'Only Zoe has the private part', o(6, '@who', { off: 7, now: [] })) + half(1, 'The text is the same', 'No letter is different', o(6, '@that', { off: 7, now: [] }));
    s += half(0, 'Public part', 'Only checks', o(7, 0, { off: 8, now: [] }), 0, 'find') + half(1, 'Each person may have it', 'It cannot make a signature', o(7, '@nobody', { off: 8, now: [] }), D.OK);
    s += half(0, 'It hides nothing', 'Each person can read the text', o(8, '@hides', { now: [] }), 0, 'd7eye') + half(1, 'The thief can sign too', 'So the private part stays secret', o(8, '@thief', { now: [] }), D.CLAY);
    return { s: s, dy: 0, go: D.go(8, T) };
  };
})();
