/* Steps 4 and 5: the comparison. A stairwell at night with three lamps, and the wire that goes to the wrong place. */
(function () {
  var k = KIT, S = k.S, D = k.D, A = D.A, G = k.git, J = k.J, t = k.work, part = k.part, text = k.text, KP = t.KP, L = k.when, PX = D.PX, PW = D.PW;
  var ON = { normal: 1 }, EM = { em: 1 }, NO = {}, one = { who: 'cu5' }, two = { who: 'cu6' };
  // the strip that says if there is power
  var power = function (good, o) { var c = good ? ['#E3F1E7', '#7FB59B', '#1F5B3E'] : ['#F9E5DF', '#CF8F7C', '#8E3A26']; return part('<rect class="hl' + (good ? '' : ' hbad') + '" x="' + (PX - 6) + '" y="86" width="' + (PW + 12) + '" height="80" rx="20"/><g class="own"><rect x="' + PX + '" y="92" width="' + PW + '" height="68" rx="14" fill="' + c[0] + '" stroke="' + c[1] + '" stroke-width="1.8"/>' + k.known('power', PX + 42, 126, 44, good ? 0 : { c: '#B4553F' }) + '</g>' + text(PX + 80, 135, good ? 'The power is good' : 'The power fails', { s: 'font-size:27px;font-weight:700;fill:' + c[2] }), KP(o)); };
  // a lamp with its rule: on = the light, in the list of states [[on, sentence, word, now], ...]
  var Y = [180, 338, 496], KN = ['normal', 'em', 'exit'], NM = ['The normal lamp', 'The emergency lamp', 'The exit sign'];
  var card = function (i, o) { return part('<rect class="hl" x="' + (PX - 6) + '" y="' + (Y[i] - 6) + '" width="' + (PW + 12) + '" height="152" rx="22"/><rect class="sheet" x="' + PX + '" y="' + Y[i] + '" width="' + PW + '" height="140" rx="16"/>' + text(PX + 136, Y[i] + 58, NM[i], { s: 'font-size:29px;font-weight:700' }), KP(o)); };
  var bulb = function (i, list) { return list.map(function (q, j) { var n = list[j + 1]; return D.lamp(KN[i], PX + 70, Y[i] + 72, 1.25, q[0], { on: q[1], wait: q[2] || 0, off: n ? (n[2] ? n[1] + n[2] : n[1]) : undefined }); }).join(''); };

  S[4] = function () {
    var s = '', st = [[ON, 0, 0], [EM, 3, '@fails'], [ON, 5, '@with'], [EM, 5, '@without'], [ON, 6, 0]], q = function (u, z) { var p = D.at(u, 34, z); return [p[0], p[1], 1]; }, p0 = [0, 0, 1], b = D.at(-80, 34, 63), d = function (u, z, v) { var p = D.at(u, v === undefined ? 34 : v, z); return [p[0] - b[0], p[1] - b[1], 1]; };
    st.forEach(function (x, i) { var n = st[i + 1]; s += D.stair(x[0], { on: x[1], wait: x[2], now: [], off: n ? (n[2] ? n[1] + n[2] : n[1]) : undefined }); });
    s += D.guy('p4', one, -80, 34, 63, A(0, 0, []), { pose: 'stand' });
    [['Normal lamp', 510, 116, D.LN, -10, 2, '@normal', 3], ['Emergency lamp', 606, 168, D.LE, -14, 3, '@emergency', 4], ['Exit sign', 648, 212, D.LX, -8, 5, '@exit', 6]].forEach(function (q) { var p = D.wp(q[3][0], q[3][1] + q[4]); s += part(k.label(q[1], q[2], q[0], [p[0], p[1]]), KP(A(q[5], q[6], [q[5] + q[6]], q[7]))); });
    s += D.battery(A(3, '@battery', [])) + part(k.label(D.at(-80, 20, 24)[0], D.at(-80, 20, 24)[1], 'Resident'), KP(A(1, '@house', [], '4@light')));
    s += power(1, A(2, '@power', ['2@power'], '3@fails')) + power(0, A(3, '@fails', ['3@fails'], '5@with')) + power(1, A(5, '@with', ['5@with'], '5@without')) + power(0, A(5, '@without', ['5@without'], 6)) + power(1, A(6, 0, []));
    s += [0, 1, 2].map(function (i) { return card(i, A(1, '@three+' + i * 200, [['2@normal'], ['3@emergency'], ['5@exit']][i].concat('6@rule'))); }).join('');
    s += bulb(0, [[1, 1, '@three'], [0, 3, '@fails'], [1, 5, '@with'], [0, 5, '@without'], [1, 6]]) + bulb(1, [[0, 1, '@three+200'], [1, 3, '@fails'], [0, 5, '@with'], [1, 5, '@without'], [0, 6]]) + bulb(2, [[1, 1, '@three+400']]);
    [['While the power is good', 2, '@while'], ['Only if the power fails', 3, '@only'], ['Always', 5, '@always']].forEach(function (r, i) { s += D.t(PX + 136, Y[i] + 98, r[0], 26, A(r[1], r[2]), D.BLUET, 0, 650); });
    // the person goes down the stairs in the light of the emergency lamp, and to the door
    var walk = G.track('p4', p0, [[1, '@stairwell', d(-55.5, 55.1), 700], [4, '@light', d(-55.5, 55.1), 60], [4, '@people', d(-16.5, 31.4), 900], [4, '@stairs', d(22.5, 7.7), 900], [4, '@find', d(38, 0, 26), 420], [4, '@way', d(66, 0, 36), 700]]);
    return { s: s, dy: 0, go: D.go(6, walk) };
  };

  S[5] = function () {
    var s = '', st = [[ON, 0, 0], [NO, 3, '@fails'], [EM, 6, '@comes']], LN = D.LN, LE = D.LE, RED = '#B4553F', GR = '#2F8A5B', BL = '#3F74C4';
    st.forEach(function (x, i) { var n = st[i + 1]; s += D.stair(x[0], { on: x[1], wait: x[2], now: [], off: n ? n[1] + n[2] : undefined }); });
    // the wires on the wall: the power to the normal lamp, and from there to the emergency lamp
    s += D.wire([[-92, 14], [LN[0] - 14, 14]], BL, A(1, 0, [])) + D.wire([[LN[0] + 14, 14], [LE[0], 14], [LE[0], LE[1] - 14]], RED, A(1, '@behind', [], '6@wire')) + D.battery(A(0, 0, [])) + D.wire([[LE[0], D.BT[1] - 7], [LE[0], LE[1] + 10]], GR, A(6, '@wire', []));
    // two people on the stairs
    s += D.guy('p5a', one, -55.5, 34, 55.1, A(3, '@fails', [], '6@comes'), { pose: 'stand' }, 1) + D.guy('p5b', two, -3.5, 34, 23.5, A(3, '@fails', [], '6@comes'), { pose: 'stand' }, 1) + D.guy('p5c', one, -55.5, 34, 55.1, A(0, 0, [], '3@fails')) + D.guy('p5d', two, -3.5, 34, 23.5, A(0, 0, [], '3@fails')) + D.guy('p5e', one, -55.5, 34, 55.1, A(6, '@comes', [])) + D.guy('p5f', two, -3.5, 34, 23.5, A(6, '@comes', []));
    s += part(k.label(D.at(-22, 0, 0)[0], D.at(-22, 0, 0)[1], 'Two residents'), KP(A(0, 0, ['4@people'], 7)));
    // the same wires, flat, at the right
    s += power(1, A(0, 0, [], '3@power')) + power(0, A(3, '@power', ['3@power'], 7));
    var CX = PX + 74, box = function (y, kind, name, list, now) { return part('<rect class="hl" x="' + (PX - 6) + '" y="' + (y - 6) + '" width="' + (PW + 12) + '" height="132" rx="22"/><rect class="sheet" x="' + PX + '" y="' + y + '" width="' + PW + '" height="120" rx="16"/>' + text(PX + 146, y + 50, name, { s: 'font-size:28px;font-weight:700' }), KP(A(0, 0, now, 7))) + list.map(function (q, j) { var n = list[j + 1]; return D.lamp(kind, CX, y + 62, 1.15, q[0], { on: q[1], wait: q[2] || 0, off: n ? n[1] + n[2] : 7 }) + (q[3] ? D.t(PX + 146, y + 90, q[3], 25, { on: q[1], wait: j ? q[2] + '+240' : 0, off: n ? n[1] + n[2] : 7 }, q[4]) : ''); }).join(''); };
    var Y1 = 204, Y2 = 384;
    s += D.svg('<path d="M' + CX + ',160 V' + Y1 + '" stroke="' + BL + '" stroke-width="7"/>', A(0, 0, [], '6@wire')) + D.svg('<path d="M' + CX + ',' + (Y1 + 120) + ' V' + Y2 + '" stroke="' + RED + '" stroke-width="7"/>', A(1, '@behind', [], '6@wire'));
    s += box(Y1, 'normal', 'The normal lamp', [[1, 0, 0, 'On', D.OKT], [0, 3, '@fails', 'Dark', D.GREYT]], ['1@normal']) + box(Y2, 'em', 'The emergency lamp', [[0, 0, 0, 'Dark', D.GREYT], [0, 2, '@looks', 'Dark, and it looks right', D.GREYT], [0, 3, '@must', 'It must come on now', '#1F2A44'], [0, 4, '@dark', 'Still dark', D.BADT], [1, 6, '@comes', 'On', D.OKT]], ['1@emergency', '3@must']);
    s += D.t(PX + 116, 364, 'behind the normal lamp', 24, A(1, '@behind', ['5@front'], '6@wire'), D.BADT, 0, 650);
    s += k.duo(PX, 536, PW, 'The rule is correct', 'But it can never come on', A(5, '@rule', ['5@rule'], '6@wire'), D.CLAY, {}, A(5, '@never', [], '6@wire')) + D.svg('<path d="M' + CX + ',504 V552" stroke="' + GR + '" stroke-width="7"/>', A(6, '@wire', [], 7)) + part('<rect class="hl" x="' + (PX - 6) + '" y="540" width="' + (PW + 12) + '" height="98" rx="20"/><rect class="sheet" x="' + PX + '" y="546" width="' + PW + '" height="86" rx="14"/><g class="own"><rect x="' + (CX - 26) + '" y="570" width="48" height="34" rx="6" fill="#3F8F5F"/><rect x="' + (CX + 22) + '" y="579" width="6" height="16" fill="#1F5B3E"/><path d="M' + (CX - 18) + ',587 h12 m-6,-6 v12 M' + (CX + 2) + ',587 h12" stroke="#fff" stroke-width="3" stroke-linecap="round"/></g>' + text(PX + 146, 598, 'Battery, a wire of its own', { s: 'font-size:26px;font-weight:650' }), KP(A(6, '@wire', ['6@wire'], 7)));
    // the end of the comparison: a step gets one turn, in its order
    s += D.sheet(PX, 92, PW, 200, A(7, 0, [])) + D.lamp('em', PX + 82, 196, 1.7, 1, A(7, '@lamp')) + D.t(PX + 172, 180, 'A lamp', 30, A(7, 0), 0, 0, 700) + D.t(PX + 172, 222, 'Can come on at any time', 25, A(7, '@any'));
    s += D.sheet(PX, 312, PW, 334, A(7, '@step', [])) + D.t(PX + 28, 360, 'A step gets one turn', 28, A(7, '@step'), 0, 0, 700) + D.STEPS.map(function (n, i) { return J.card(PX + 74, 382 + i * 62, PW - 100, n, '', A(7, '@step', []), { h: 52, fs: 24 }); }).join('') + part('<g id="turn5"><g class="own"><circle r="15" fill="#2F6FD8"/><path d="M-5,-7 L7,0 L-5,7 Z" fill="#fff"/></g></g>', KP(A(7, '@step', [])));
    return { s: s, dy: 0, go: D.go(7, G.track('turn5', [PX + 40, 408, 1], [[7, '@gets', [PX + 40, 470, 1], 330], [7, '@gets+420', [PX + 40, 532, 1], 330], [7, '@gets+840', [PX + 40, 594, 1], 330]])) };
  };
})();
