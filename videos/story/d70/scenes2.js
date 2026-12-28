/* Steps 7 and 8: the rally car, the only comparison of the film. The far seat has the wheel (the driver, later Sam), the near one has the map (the reader, later the assistant). */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, text = k.text, L = k.when, KP = t.KP, H = k.n70, M = k.llm, o = M.o, big = M.big, mid = M.mid, E = 'cubic-bezier(.45,0,.2,1)';
  var X = 456, Y = 440, F = 2.15, at = function (u, v, z) { var q = PRO.Q(0, 0, u, v, z || 0); return [X + F * q[0], Y + F * q[1]]; };
  var D = function (name, u, v, f, z) { var p = at(u, v); return k.draw(name, p[0], p[1], z || F, f || {}); };
  var road = function (op) { return part(D('RallyRoad', 0, 0) + [[-92, 56], [-46, 62], [4, 56], [44, 66]].map(function (q) { return D('RallyTree', q[0], q[1]); }).join(''), KP(op)); };
  var front = function (op) { return part(D('RallyTree', -98, -50) + D('RallyTree', 100, -50, {}, F * .8), KP(op)); };
  var car = function (id, op) { return part('<g id="' + id + '">' + D('RallyCar', -36, -5) + '</g>', KP(op)); };
  var go = [F * 24, F * 12];
  var name = function (x, y, s, to, op, c) { var w = k.tw2(s, 23, 700) + 32; return part('<g class="own"><path d="M' + x + ',' + y + ' L' + to[0] + ',' + to[1] + '" stroke="#24345A" stroke-width="2.400"/><circle cx="' + to[0] + '" cy="' + to[1] + '" r="5" fill="#24345A"/><rect x="' + (x - w / 2) + '" y="' + (y - 21) + '" width="' + w + '" height="42" rx="12" fill="' + (c || '#1F3A78') + '"/><text x="' + x + '" y="' + (y + 8) + '" text-anchor="middle" style="font-size:23px;font-weight:700;fill:#fff">' + s + '</text></g>', KP(op)); };
  var DR = at(-47, 7, 62), RD = at(-46, -17, 56), BX = 826, BY = 104, BW = 352, BH = 250;

  S[7] = function () {
    var s = road(o(0, 0, ['1@roads'])), tp = H.bookTurn(BX, BY, BW, BH);
    s += car('c7', o(1, '@race', ['2@car', '4@road'])) + front(o(0));
    s += name(DR[0] + 70, 122, 'Driver', DR, o(2, '@wheel', ['2@wheel', '4@driver'])) + name(RD[0] - 110, 122, 'Reader of the map', RD, o(2, '@reads', ['2@reads', '3@reader', '4@reader']), '#6A58A8');
    s += H.book(BX, BY, BW, BH, o(2, '@map', ['2@map', '3@map']));
    s += part('<circle class="own" cx="' + tp[0] + '" cy="' + tp[1] + '" r="22" fill="none" stroke="#2F6FD8" stroke-width="5"/>', KP(o(3, '@finger'))) + H.hand('h7', tp[0] + 4, tp[1] + 16, 3.6, o(3, '@finger'));
    s += M.say(BX, 384, BW, ['Sharp turn to the left'], o(3, '@calls', ['3@turn']), { head: 'The reader calls', fs: 26 });
    s += M.box(700, 566, 232, 80, mid(816, 600, 'Reader', 23) + mid(816, 630, 'no wheel, no brake', 21, 550), o(4, '@no', ['4@no'])) + M.box(952, 566, 232, 80, mid(1068, 600, 'Driver', 23) + mid(1068, 630, 'looks and decides', 21, 550), o(4, '@looks', ['4@decides']), 'blue');
    return { s: s, dy: 0, go: M.each(4, function (n, mv) { if (n === 4 && mv) { var a = L(4, '@looks', 0); k.fly('c7', mv, [[0, [0, 0], 1], [a, [0, 0], 1, E], [a + 2200, go, 1]]); } else k.fly('c7', false, [[0, n < 4 ? [0, 0] : go, 1]]); }) };
  };

  S[8] = function () {
    var s = road(o(0)), GX = BX + BW / 2 + 8, GW = BW / 2 - 18;
    s += car('c8', o(0, 0, ['2@driver'])) + front(o(0));
    s += name(DR[0] + 70, 122, 'Driver', DR, o(0, 0, [], '3@sam')) + name(RD[0] - 110, 122, 'Reader of the map', RD, o(0, 0, ['1@reader'], '3@assistant'), '#6A58A8');
    s += name(DR[0] + 70, 122, 'Sam', DR, o(3, '@sam', ['3@sam'])) + name(RD[0] - 110, 122, 'AI assistant', RD, o(3, '@assistant', ['3@assistant', '4@model']), '#6A58A8');
    s += H.book(BX, BY, BW, BH, o(0, 0, ['3@map'], '1@missing')) + H.book(BX, BY, BW, BH, o(1, '@missing', ['1@map', '3@map']), { gone: 1 });
    s += part('<rect class="own" x="' + GX + '" y="' + (BY + 10) + '" width="' + GW + '" height="' + (BH - 20) + '" rx="8" fill="none" stroke="#7F8CA6" stroke-width="2.600" stroke-dasharray="9 8"/>', KP(o(1, '@missing', [], '4@pass'))) + part('<rect class="own" x="' + GX + '" y="' + (BY + 10) + '" width="' + GW + '" height="' + (BH - 20) + '" rx="8" fill="none" stroke="#B4553F" stroke-width="4" stroke-dasharray="11 8"/>', KP(o(4, '@pass', [], '5@program')));
    s += t.txt(GX + GW / 2, BY + BH / 2 - 6, 'Page is', o(1, '@missing', [], '5@program'), { a: 'middle', s: 'font-size:23px;font-weight:650;fill:#6B5A48' }) + t.txt(GX + GW / 2, BY + BH / 2 + 24, 'missing', o(1, '@missing', [], '5@program'), { a: 'middle', s: 'font-size:23px;font-weight:650;fill:#6B5A48' });
    s += part('<rect class="own" x="' + (GX + 6) + '" y="' + (BY + 66) + '" width="' + (GW - 12) + '" height="112" rx="6" fill="#F6DF9B" stroke="#C99A2E" stroke-width="2"/>' + mid(GX + GW / 2, BY + 132, 'Not read', 29, 700, '#6E4E12'), KP(o(5, '@program+500', ['5@tell'])));
    s += part(M.mid(BX + BW / 2, 388, 'The logs', 25, 700), KP(o(3, '@logs')));
    s += M.say(BX, 404, BW, ['The next part is not', 'on my map.'], o(1, '@says', ['1@says'], '4@pass'), { head: 'A good reader', fs: 25 }) + M.ghost(BX, 404, BW, 116, 'No word about it', o(4, '@tell', [], '5@program'), 1);
    s += M.box(BX, 540, BW, 88, mid(BX + BW / 2, 594, 'So the driver goes slowly', 24), o(2, '@slowly', ['2@slowly'], '4@pass'));
    s += H.prog(BX, 412, BW, 134, o(5, '@program', ['5@program'])) + t.txt(BX + 24, 498, 'The program writes it', o(5, '@tell'), { s: 'font-size:24px;font-weight:650' }) + t.txt(BX + 24, 528, 'into the gap', o(5, '@tell'), { s: 'font-size:24px;font-weight:650' });
    return { s: s, dy: 0, go: M.each(5, function (n, mv) { if (n === 2 && mv) { var a = L(2, '@goes', 0); k.fly('c8', mv, [[0, [0, 0], 1], [a, [0, 0], 1, 'linear'], [a + 2400, [go[0] * .5, go[1] * .5], 1]]); } else k.fly('c8', false, [[0, n < 2 ? [0, 0] : [go[0] * .5, go[1] * .5], 1]]); }) };
  };
})();
