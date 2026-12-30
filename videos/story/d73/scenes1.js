/* Steps 2 to 4: the shop and its bank on Monday, the call with twelve people and the chat of the next morning, and the page incident.md with its holes. */
(function () {
  var k = KIT, S = k.S, t = k.work, text = k.text, L = k.when, V = k.V73, o = V.o, db = k.db, NAVY = k.NAVY;

  S[2] = function () {
    var s = '', i, GY = 562, PX = 470, PY = 178;
    // the phone of a customer
    s += k.watch.phone(96, 108, 196, o(1, 0), { app: 'Bookshop', clocks: [] }) + V.p(text(118, 226, 'Travel guide', V.fz(24)) + text(118, 258, '12.50', V.fz(24, V.MUT, 600)), o(1, 0, 0));
    s += V.p('<rect class="own" x="116" y="286" width="156" height="54" rx="14" fill="#2F6FD8"/><text class="own" x="194" y="321" text-anchor="middle" style="font-size:25px;font-weight:700;fill:#fff">Pay</text>', o(1, 0));
    s += V.p(V.coinD(136, 388, 17, 'ok') + text(162, 397, 'Paid', V.fz(24, V.OK)), o(2, '@pay', '6@no')) + V.p(V.coinD(136, 388, 17, 'bad') + text(162, 397, 'Failed', V.fz(24, V.CLAY)), o(6, '@no'));
    // the shop, with a place for its version
    s += V.sheet(400, 108, 330, 290, k.known('bookshop', 440, 146, 46) + text(474, 155, 'The shop', V.fz(26)), o(1, '@bookshop', 0, ['1@bookshop', '4@program']));
    s += V.p(V.coinD(565, 236, 44, 'ok') + text(565, 330, 'Payment', V.mid(32)), o(1, '@payment', '4@version'));
    s += t.txt(400 + 165, 382, 'A program', o(4, '@program', 5), V.mid(24, V.MUT, 600));
    s += V.pkg(PX, PY, 190, '2.3', 'navy', o(4, '@version', '5@takes', ['4@version'])) + V.pkg(PX, PY, 190, '2.4', 'navy', o(5, '@takes', '6@bank')) + V.pkg(PX, PY, 190, '2.4', 'bad', o(6, '@bank'));
    s += V.time(490, 412, '18:02', o(5, 0, 7)) + V.pill(642 + 84, 441, 'Going live', 'look', o(5, '@called', 7), 24);
    // the bank
    s += V.arr('M302,313 H382', [394, 313], o(3, '@payment')) + V.sheet(906, 108, 278, 290, k.known('w73bank', 1045, 184, 84) + text(1045, 266, 'The bank', V.mid(28)), o(3, '@bank', 0, ['3@bank#2']));
    s += V.arr('M738,190 H884', [898, 190], o(3, '@asks')) + V.cx(816, 174, 'Pay 12.50?', o(3, '@asks'), 23) + V.arr('M898,316 H754', [740, 316], o(3, '@yes', '6@no'), V.C.ok[1], { a: 180 }) + V.pill(816, 280, 'Yes', 'ok', o(3, '@yes', '6@no'), 25) + V.arr('M898,316 H754', [740, 316], o(6, '@no'), V.C.bad[1], { a: 180 }) + V.pill(816, 280, 'No', 'bad', o(6, '@no'), 25);
    s += V.p(text(1045, 340, 'Why?', V.mid(27, V.BLUE)), o(6, '@why')) ;
    // ten customers in one minute, one coin each six seconds
    s += V.sheet(96, GY - 48, 1088, 126, '', o(2, 0)) + V.tx(122, GY + 24, 'One minute', o(2, '@minute', '6@each'), 25) + V.tx(122, GY + 24, 'Now', o(6, '@each'), 25);
    for (i = 0; i < 10; i++) s += V.p(V.coinD(332 + i * 88, GY + 15, 31, 'ok'), o(2, L(2, '@ten', 0) + i * 110, '6@each')) + V.p(V.coinD(332 + i * 88, GY + 15, 31, 'bad'), o(6, L(6, '@each', 0) + i * 70));
    // the way back
    s += V.pkg(790, 412, 110, '2.3', 'ok', o(7, 0)) + V.p('<g class="own"><path d="M780,452 H700 Q684,452 684,436 V348" fill="none" stroke="#3F8F5F" stroke-width="5" stroke-linecap="round"/><path d="M672,358 L684,336 L696,358 Z" fill="#3F8F5F"/></g>', o(7, '@puts')) + V.pill(988, 452, 'Rollback', 'ok', o(7, '@called'), 25) + V.tx(498, 460, 'One command', o(7, '@command'), 25);
    return { s: s, dy: 0 };
  };

  // the chat, one line for each message
  var CH = k.CHAT73, chatLine = function (x, y, q, bold) { var a = q.indexOf(' '), b = q.indexOf(':', 6), tm = q.slice(0, a), wh = q.slice(a + 1, b), tx = q.slice(b + 2); return text(x, y, tm, V.fz(20, '#6C7FA6', 600)) + text(x + 62, y, wh, V.fz(20, V.BLUE, 700)) + text(x + 62 + k.tw2(wh, 20, 700) + 12, y, tx, V.fz(20, V.INK, bold ? 650 : 500)); };
  S[3] = function () {
    var s = '', N = ['Zoe', 'Nina', 'Tom', 'Leo', 'Sam', 'Max', 'Emma', 'Kate', 'Daniel', 'Victor', 'Olivia', 'cu19'], i, X = 96, Y = 176, W = 1088, cw = 172, ch = 212, HD = 72;
    s += V.time(96, 104, '18:05', o(1, 0, 3), 'bad') + V.p(k.watch.bellD(286, 133, 40, '#B4553F') + text(320, 142, 'An alarm: many payments fail', V.fz(26, V.CLAY)), o(1, '@alarm', '1@three')) + V.p('<rect class="own" x="94" y="102" width="156" height="62" rx="17" fill="#F9FBFE"/>', o(1, '@three', 3)) + V.time(96, 104, '18:08', o(1, '@three', 3)) + V.tx(272, 142, 'One call, twelve people', o(1, '@twelve', 3), 26);
    s += V.p(db.hl(X, Y, W, 460, 16) + '<rect class="own" x="' + X + '" y="' + Y + '" width="' + W + '" height="460" rx="16" fill="#22304F"/>', o(1, '@twelve', 3));
    N.forEach(function (n, j) { var x = X + 16 + (j % 6) * 178, y = Y + 14 + Math.floor(j / 6) * 220; s += V.p('<rect class="own" x="' + x + '" y="' + y + '" width="166" height="212" rx="12" fill="#33446B"/>', o(1, L(1, '@twelve', 0) + j * 60, 3)) + V.face(n, x + 83, y + 134, 52, o(1, L(1, '@twelve', 0) + j * 60, 3)) + V.p('<text class="own" x="' + (x + 83) + '" y="' + (y + 206) + '" text-anchor="middle" style="font-size:20px;font-weight:600;fill:#E3EAF5">' + (n === 'cu19' ? 'The boss' : n) + '</text>', o(1, L(1, '@twelve', 0) + j * 60, 3)); });
    // all of them speak: clouds over clouds, no word can be read
    for (i = 0; i < 12; i++) (function (j) { var x = X + 26 + (j % 6) * 178 + (j % 6 === 5 ? -20 : j % 2 ? 26 : -8), y = Y + 24 + Math.floor(j / 6) * 220 + (j % 3) * 12, w = 170; s += V.p('<g class="own"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="62" rx="16" fill="#fff" stroke="#8DA3C4" stroke-width="1.600"/><path d="M' + (x + 50) + ',' + (y + 60) + ' l8,18 l12,-18 Z" fill="#fff" stroke="#8DA3C4" stroke-width="1.600"/><path d="M' + (x + 49) + ',' + (y + 59) + ' h23" stroke="#fff" stroke-width="4"/><path d="M' + (x + 20) + ',' + (y + 23) + ' h' + (w - 44) + ' M' + (x + 20) + ',' + (y + 41) + ' h' + (w - 80) + '" stroke="#C3CDDD" stroke-width="8" stroke-linecap="round"/></g>', o(2, L(2, j < 5 ? '@speak' : '@many', 0) + (j < 5 ? j : j - 5) * 120, 3)); })(i);
    // the next morning
    var CX = 96, CW = 680, CY = 176, RH = 33;
    s += V.pill(204, 133, 'Tuesday, 9:00', 0, o(3, 0), 25) + V.man('Zoe', 1090, 338, 2.6, o(3, '@zoe')) ;
    s += V.p(db.hl(CX, CY, CW, 464, 14) + '<rect class="sheet" x="' + CX + '" y="' + CY + '" width="' + CW + '" height="464" rx="14"/><path class="own" d="M' + CX + ',' + (CY + 44) + ' V' + (CY + 14) + ' a14,14 0 0 1 14,-14 H' + (CX + CW - 14) + ' a14,14 0 0 1 14,14 V' + (CY + 44) + ' Z" fill="#E6ECF6"/>' + k.known('w73chat', CX + 28, CY + 22, 30) + text(CX + 52, CY + 30, 'The chat of Monday evening', V.fz(22)), o(3, '@chat', 0, ['3@chat']));
    s += V.p('<clipPath id="c73ch"><rect x="' + CX + '" y="' + (CY + 56) + '" width="' + CW + '" height="400"/></clipPath><g clip-path="url(#c73ch)"><g id="c73in">' + CH.map(function (q, j) { return chatLine(CX + 20, CY + 80 + j * RH, q); }).join('') + '</g></g>', o(3, '@chat', '6@finds'));
    s += V.pill(640, 133, '43 messages', 0, o(4, '@messages'), 25);
    // guesses, and the boss
    var G = CH.filter(function (q) { return /network$|long enough/.test(q); }).slice(0, 3), BO = CH.filter(function (q) { return / boss: how/.test(q); });
    G.forEach(function (q, j) { s += V.p('<rect class="own" x="' + (CX + 12) + '" y="' + (CY + 62 + j * 42) + '" width="' + (CW - 24) + '" height="38" rx="8" fill="#EEF1F6"/>' + chatLine(CX + 22, CY + 88 + j * 42, q, 1), o(6, L(6, '@guesses', 0) + j * 160)); });
    s += V.tx(CX + 22, CY + 212, '...', o(6, '@boss'), 24, V.MUT);
    BO.forEach(function (q, j) { s += V.p('<rect class="own" x="' + (CX + 12) + '" y="' + (CY + 230 + j * 50) + '" width="' + (CW - 24) + '" height="42" rx="8" fill="#DCE8FA" stroke="#4F8AEA" stroke-width="1.600"/>' + chatLine(CX + 22, CY + 258 + j * 50, q.replace(' I must call the owner', ''), 1), o(6, L(6, '@boss', 0) + j * 260)); });
    ['Who decided?', 'Who changed what?', 'When?'].forEach(function (q, j) { var y = 352 + j * 100, wd = ['@decided', '@changed', '@when']; s += V.sheet(806, y, 378, 88, text(832, y + 54, q, V.fz(27)), o(4, L(4, '@three', 0) + j * 150, 0, j < 2 ? ['5' + wd[j]] : [])) + V.p(text(1164, y + 53, j ? 'Not all' : 'None', { a: 'end', s: 'font-size:23px;font-weight:700;fill:' + V.CLAY }), o(7, j === 0 ? '@decision' : L(7, '@changes', 0) + (j - 1) * 150)); });
    return { s: s, dy: 0, go: V.each(7, function (n, mv) { var K = function (j) { return [0, -RH * j]; }; if (n < 4) k.fly('c73in', false, [[0, [0, 0], 1]]); else if (n === 4) k.fly('c73in', mv, mv ? [[0, [0, 0], 1], [L(4, '@messages', 0), [0, 0], 1, 'cubic-bezier(.45,0,.2,1)'], [L(4, '@messages', 0) + 2600, K(14), 1]] : [[0, K(14), 1]]); else if (n === 5) k.fly('c73in', mv, mv ? [[0, K(14), 1, 'cubic-bezier(.45,0,.2,1)'], [2600, K(31), 1]] : [[0, K(31), 1]]); else k.fly('c73in', false, [[0, K(31), 1]]); }) };
  };

  S[4] = function () {
    var s = '', P = V.page(96, 104, 640, 536, o(1, 0, 0, ['1@page']), { z: 25, st: 41 });
    s += P.s + V.man('Zoe', 1096, 616, 5.4, o(1, 0, 6)) + V.card(764, 160, 200, 88, 'A text file', o(1, '@simple', 2), 'look', 26);
    s += P.t(0, '# Incident: nobody can pay', o(1, '@page')) + P.t(1, '## Times', o(2, '@line'));
    s += V.card(764, 150, 230, 84, 'The time', o(2, '@time', 3), 'look', 26) + V.card(764, 252, 230, 84, 'What happened', o(2, '@happened', 3), 'look', 26);
    s += P.l(2, '18:02', 'version 2.4 goes live', o(3, '@version', 0, ['3@version'])) + P.l(3, '18:05', 'the alarm comes', o(3, '@alarm', 0, ['3@alarm'])) + P.l(4, '18:08', 'twelve people in one call', o(3, '@alarm+500'));
    s += P.l(6.6, '18:23', ['Nina: the old version', 'did not help'], o(4, '@nina', '6@failed', ['4@nina'])) + P.l(6.6, '18:23', ['Nina: the old version', 'did not help'], o(6, '@failed'), 'bad');
    s += P.l(10.4, '20:04', 'Nina: the old version works', o(5, '@nina', '6@helped', ['5@nina'])) + P.l(10.4, '20:04', 'Nina: the old version works', o(6, '@helped'), 'ok');
    s += P.hole(5.05, 1.4, o(7, '@holes')) + P.hole(8.75, 1.5, o(7, '@holes+250'));
    // the same command, two results
    var bx = function (y, tm, a, kind, op) { return V.sheet(800, y, 384, 126, text(826, y + 48, tm, V.fz(30, V.C[kind][2], 700)) + text(826, y + 92, a, V.fz(27, V.C[kind][2])), op, kind); };
    s += bx(400 - 262 + 40, '18:23', 'It did not help', 'bad', o(6, '@failed')) + V.sign(1184, 178, 1, o(6, '@failed'), 1.2) + bx(464, '20:04', 'It helped', 'ok', o(6, '@helped')) + V.sign(1184, 464, 0, o(6, '@helped'), 1.2);
    s += V.p('<path class="own" d="M992,304 V352 M992,416 V464" stroke="#8DA3C4" stroke-width="4" stroke-linecap="round"/>', o(6, 0)) + V.card(822, 352, 340, 64, 'The same command', o(6, 0, 0, ['6@command']), 'look', 27) + V.ask(1206 - 40, 384, o(6, '@how'), 25);
    return { s: s, dy: 0 };
  };
})();
