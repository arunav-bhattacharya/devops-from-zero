/* Steps 2 to 4: the page that knows only this moment, and the nurse on her round (one time). */
(function () {
  var k = KIT, S = k.S, t = k.work, W = k.watch, D = k.PR, part = k.part, label = k.label, text = k.text, L = k.when, KP = t.KP, B = t.B, NAVY = k.NAVY, C = k.COL, M = { a: 'middle' }, E = 'cubic-bezier(.45,0,.2,1)', each = D.each, big = D.big, mono = D.mono;

  // step 2: the shop still answers, but its page has only one moment
  S[2] = function () {
    var s = '', X = 96, W1 = 430, CX = 690, CW = 450, CY = 330, CH = 232;
    s += D.box('bookshop', 'Bookshop', X, 112, W1, 104, { on: 0, now: ['1@shop'] }) + part(D.badge(X + W1 - 6, 114, 'wait', 1.2), KP({ on: 0, now: [] }));
    s += t.who('Leo', 1090, 190, 1.12, { on: 0, now: ['1@leo', '2@he'] }) + k.duo(690, 116, 310, 'Leo, on call', 'Can he ask the shop?', { on: 1, now: ['1@leo'], wait: 0 }, C.BLUE[1], {}, { on: 1, off: '2@yes', wait: '@ask' }) + part(text(714, 189, 'Yes, he asks its page', { c: 'k' }), KP({ on: 2, now: [], wait: '@yes' }));
    s += t.ar('M682,162 H550', [538, 162], { on: 1, now: [], wait: '@ask' }, NAVY, { a: 180 });
    // the page of the shop
    s += D.page(X, 250, W1, 296, '/metrics', { on: 2, now: ['2@page', '5@page'], wait: '@small' }) + D.lines(X + 28, 318, [300, 340], { on: 2, wait: '@numbers' }) + part('<rect class="hl" x="' + (X + 14) + '" y="366" width="' + (W1 - 28) + '" height="96" rx="12"/>' + text(X + 28, 424, 'Requests that wait now', B), KP({ on: 3, now: ['3@requests'], wait: 0 })) + part(big(X + W1 - 30, 440, '40', 62, '#2F6FD8', 'end'), KP({ on: 3, now: [], wait: '@forty' })) + D.lines(X + 28, 500, [320, 260], { on: 2, wait: '@numbers' });
    s += part('<rect class="own" x="' + X + '" y="572" width="' + W1 + '" height="60" rx="14" fill="#E9F0FB" stroke="#8DA3C4" stroke-width="1.8"/>' + text(X + 24, 610, 'It knows only this moment', { s: D.BLU }), KP({ on: 5, now: [], wait: '@only' }));
    // the dashboard of the opening, loaded again: the program that has the last hour gives no answer
    s += part(D.sheet(CX - 62, 272, CW + 62, 190) + text(CX - 34, 322, 'The graphs, loaded again', B) + k.xmark(CX - 18, 386) + text(CX + 12, 395, 'No answer from Prometheus', { s: D.RED }), KP({ on: 1, off: 4, now: [], wait: 0 }));
    // the graph that he needs: one point at its end
    s += W.chart('c2', CX, CY, CW, CH, { on: 4, now: [], wait: 0 }, { max: 60, xmax: 60, yt: [[0, '0'], [20, '20'], [40, '40'], [60, '60']], xt: [[0, '14:10'], [30, '14:40'], [60, '15:10']], unit: 'Requests that wait', lines: [] });
    s += W.point('c2', 60, 40, '40', { on: 4, now: ['4@forty'], wait: '@forty' }, { c: '#2F6FD8', dy: -20 });
    s += part(big(CX + 190, CY + 122, '?', 92, '#2F6FD8'), KP({ on: 4, off: '6@gone', now: [], wait: '@before' }));
    s += part(text(CX + CW, CY + 116, 'now', { a: 'middle', s: D.BLU }), KP({ on: 5, now: [], wait: '@moment' }));
    s += part('<rect class="own" x="' + (CX + 6) + '" y="' + (CY + 8) + '" width="' + (CW - 50) + '" height="' + (CH - 16) + '" rx="12" fill="#F8E3DC" stroke="#B4553F" stroke-width="3" stroke-dasharray="10 8"/>' + big(CX + 203, CY + 96, 'The last hour', 34, '#8E3A26') + text(CX + 203, CY + 134, 'is gone', { a: 'middle', s: D.RED }), KP({ on: 6, now: [], wait: '@gone' }));
    s += D.note(CX + CW + 30, 640, 'Example numbers', { on: 3, wait: '@forty' }, 'end');
    return { s: s, dy: 0 };
  };

  // steps 3 and 4: the hospital
  var A = D.ward.at, VV = D.ward.v, V0 = [62, 71, 68, 80], V1 = [62, 74, 68, 80], V2 = [64, 73, 70, 79], V3 = [63, 72, '', 81];
  var scr = function (i) { var p = A(-66, VV[i] + 24, 66); return [p[0] + 14, p[1]]; };
  var chart = function (x, y, w, cols, rh, o, now) {      // the chart of the nurse: a board with a clip
    var h = 66 + 4 * rh, s = part('<rect class="hl" x="' + (x - 8) + '" y="' + (y - 8) + '" width="' + (w + 16) + '" height="' + (h + 16) + '" rx="20"/><g class="own"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="14" fill="#D9BF9A" stroke="#A98A5E" stroke-width="2"/><rect x="' + (x + 10) + '" y="' + (y + 14) + '" width="' + (w - 20) + '" height="' + (h - 24) + '" rx="6" fill="#fff" stroke="#C9B08F" stroke-width="1.2"/><rect x="' + (x + w / 2 - 44) + '" y="' + (y - 8) + '" width="88" height="24" rx="8" fill="#5A6884"/></g>', KP(o));
    for (var i = 0; i < 4; i++) s += part('<rect class="hl" x="' + (x + 16) + '" y="' + (y + 60 + i * rh) + '" width="' + (w - 32) + '" height="' + (rh - 4) + '" rx="8"/><path d="M' + (x + 22) + ',' + (y + 57 + i * rh) + ' h' + (w - 44) + '" stroke="#DCE4F0" stroke-width="2"/>' + text(x + 28, y + 58 + (i + .5) * rh + 8, 'Bed ' + (i + 1) + ', pulse', B), KP(Object.assign({}, o, { now: now && now[i] || [] })));
    return s;
  };
  S[3] = function () {
    var s = '', i, CX = 748, CY = 176, CW = 436, RH = 94, cx = [990, 1106], ROUTE = [[56, -112], [56, VV[0] - 4], [56, VV[1] - 4], [56, VV[2] - 4], [56, VV[3] - 10]];
    s += D.ROOM({ on: 0, now: ['1@hospital'] });
    for (i = 3; i >= 0; i--) { s += part(k.halo(A(-14, VV[i])[0], A(-14, VV[i])[1] - 22, 88, 52) + D.bed(i, 1), KP({ on: 0, now: i === 1 ? ['2@patient'] : ['1@bed'] })); }
    for (i = 0; i < 4; i++) { var p = scr(i), O = { on: 1, wait: '@screen' }; s += part('<g transform="translate(' + p[0] + ' ' + p[1] + ') scale(.86)"><rect class="hl" x="-51" y="-34" width="102" height="68" rx="13"/>' + D.screen(0, 0) + '</g>', KP(Object.assign({ now: ['1@screen'].concat(i === 1 ? ['2@pulse', '3@screen'] : []) }, O)));
      s += i === 1 ? D.pulse(p[0], p[1], V0[1], Object.assign({ off: '3@new' }, O)) + D.pulse(p[0], p[1], V1[1], { on: 3, off: '5@later', wait: '@new' }) : D.pulse(p[0], p[1], V0[i], Object.assign({ off: '5@later' }, O)); s += D.pulse(p[0], p[1], V2[i], { on: 5, wait: '@later' }); }
    s += part('<g id="n3">' + k.halo(A(0, 0)[0], A(0, 0)[1], 36, 17) + D.nurse(A(0, 0)[0], A(0, 0)[1], 1.5) + label(A(0, 0)[0], A(0, 0)[1] + 34, 'Nurse') + '</g>', KP({ on: 4, now: ['4@nurse', '5@she'], wait: '@nurse' }));
    // at the right: one patient, then what the screen forgot, then the chart
    s += part(D.sheet(CX, 184, CW, 212) + D.screen(CX + 116, 290).replace('<g class="own">', '<g class="own" transform="translate(' + (CX + 116) + ' 290) scale(2) translate(' + -(CX + 116) + ' -290)">') + text(CX + 230, 282, 'Pulse of bed 2', B) + text(CX + 230, 318, 'at this moment', { c: 'k' }), KP({ on: 2, off: '4@nurse', now: ['2@pulse'], wait: '@shows' })) + part('<text class="own" x="' + (CX + 116) + '" y="335" text-anchor="middle" style="font-size:46px;font-weight:700;fill:#fff">71</text>', KP({ on: 2, off: '3@new', now: [], wait: '@pulse' })) + part('<text class="own" x="' + (CX + 116) + '" y="335" text-anchor="middle" style="font-size:46px;font-weight:700;fill:#fff">74</text>', KP({ on: 3, off: '4@nurse', now: [], wait: '@new' }));
    s += part('<rect class="own" x="' + CX + '" y="424" width="' + CW + '" height="130" rx="14" fill="#F8E3DC" stroke="#D39C8B" stroke-width="1.8"/>' + big(CX + 116, 508, '71', 58, '#B08478') + '<path class="own" d="M' + (CX + 68) + ',488 h96" stroke="#B4553F" stroke-width="4.4" stroke-linecap="round"/>' + text(CX + 190, 497, 'The old value is gone', { s: D.RED }), KP({ on: 3, off: '4@nurse', now: [], wait: '@old' }));
    s += chart(CX, CY, CW, 2, RH, { on: 4, now: [], wait: '@goes' }, [0, 1, 2, 3].map(function (q) { return []; }));
    ['1:00', '2:00'].forEach(function (q, j) { s += part(text(cx[j], CY + 46, q, { a: 'middle', s: 'font-weight:700;fill:#2F5FAE' }), KP({ on: 4 + j, now: [], wait: j ? '@hour' : '@goes' })); for (i = 0; i < 4; i++) s += part(big(cx[j], CY + 69 + (i + .5) * RH, (j ? V2 : V1)[i], 32), KP({ on: 4 + j, now: [], wait: j ? L(5, '@makes', 0) + 250 + i * 430 : L(4, '@goes', 0) + 500 + i * 720 })); });
    s += part('<rect class="hl" x="' + (CX - 6) + '" y="98" width="196" height="62" rx="16"/><rect class="sheet" x="' + CX + '" y="104" width="184" height="50" rx="12"/>', KP({ on: 0, now: ['5@hour'] })) + D.clock('k3', CX + 32, 129, 18, { on: 0, now: [] }) + part(text(CX + 66, 139, '1:00', { s: 'font-size:28px;font-weight:700' }), KP({ on: 0, off: '5@hour', now: [] })) + part(text(CX + 66, 139, '2:00', { s: 'font-size:28px;font-weight:700' }), KP({ on: 5, now: [], wait: '@hour' }));
    return { s: s, dy: 0, go: each(5, function (n, mv) { var O = A(0, 0), P = function (j) { var q = A(ROUTE[j][0], ROUTE[j][1]); return [q[0] - O[0], q[1] - O[1]]; }, walk = function (u, g) { var K = [[0, P(0), 1], [u, P(0), 1, E]]; for (var j = 1; j < 5; j++) { K.push([u + j * g - g * .35, P(j), 1]); K.push([u + j * g, P(j), 1, E]); } return K; };
      if (mv && n === 4) k.fly('n3', mv, walk(L(4, '@goes', 0) - 100, 720)); else if (mv && n === 5) k.fly('n3', mv, walk(L(5, '@makes', 0) - 100, 430)); else k.fly('n3', false, [[0, n < 4 ? P(0) : P(4), 1]]);
      D.tick('k3', mv && n === 5, n === 5 ? L(5, '@hour', 0) : 0, 600, 0, n === 5 ? 60 : 0); }) };
  };

  S[4] = function () {
    var s = '', i, X = 96, CY = 114, CW = 612, RH = 72, cx = [372, 492, 612], RX = 752, RW = 432, rowY = function (q) { return CY + 58 + (q + .5) * RH; };
    s += chart(X, CY, CW, 3, RH, { on: 0, now: ['1@chart', '5@line'] }, [[], [], ['3@empty'], ['2@four']]);
    ['1:00', '2:00', '3:00'].forEach(function (q, j) { s += part(text(cx[j], CY + 46, q, { a: 'middle', s: 'font-weight:700;fill:#2F5FAE' }), KP({ on: 0, now: [] })); for (i = 0; i < 4; i++) { var v = [V1, V2, V3][j][i]; s += v === '' ? part('<path class="own" d="M' + (cx[j] - 18) + ',' + (rowY(i) + 1) + ' h36" stroke="#B4553F" stroke-width="4.4" stroke-linecap="round"/>', KP({ on: 0, now: [] })) : part(big(cx[j], rowY(i) + 10, v, 29), KP({ on: 0, now: [] })); } });
    s += part('<rect class="own" x="' + (X + 14) + '" y="' + (rowY(3) - RH / 2 + 1) + '" width="' + (CW - 28) + '" height="' + (RH - 4) + '" rx="10" fill="none" stroke="#4F8AEA" stroke-width="4"/>', KP({ on: 2, off: 3, now: [], wait: '@four' })) + part(text(652, rowY(2) + 8, '', M), KP({ on: 3 }));
    // the doctor; bed four; the empty bed
    s += part(k.halo(RX + 110, 520, 82, 36) + k.draw('Figure', RX + 110, 520, 4.1, { who: 'cu13', nr: 4 }) + label(RX + 110, 582, 'Doctor'), KP({ on: 1, off: 3, now: ['1@doctor'], wait: 0 })) + part(D.sheet(RX + 226, 180, RW - 226, 118) + text(RX + 250, 226, 'The full night', B) + text(RX + 250, 262, '1:00 to 3:00', { c: 'k' }), KP({ on: 1, off: 2, now: ['1@night'], wait: '@full' })) + part(D.sheet(RX + 226, 180, RW - 226, 150) + text(RX + 250, 222, 'One line:', B) + text(RX + 250, 262, '1 bed') + text(RX + 250, 298, '1 measurement'), KP({ on: 2, off: 3, now: [], wait: '@one' }));
    s += part(k.halo(RX + 140, 440, 150, 70) + D.bed(2, 0, [RX + 140, 430, 2.3]) + label(RX + 140, 582, 'Bed 3: empty'), KP({ on: 3, off: 4, now: ['3@empty'], wait: 0 })) + part(k.halo(RX + 362, 520, 62, 28) + D.nurse(RX + 362, 520, 3.4, 1) + label(RX + 362, 582, 'Nurse'), KP({ on: 3, off: 4, now: ['3@she'], wait: '@sees' }));
    // two pairs
    var pr = function (y, pic, a, tile, b, o, o2) { return part(D.sheet(RX, y, 186, 250) + pic + text(RX + 93, y + 232, a, { a: 'middle', s: B.s }), KP(o)) + part(big(RX + 216, y + 134, '=', 44), KP(o2)) + part(D.sheet(RX + 246, y, 186, 250) + tile + text(RX + 339, y + 232, b, { a: 'middle', s: B.s }), KP(Object.assign({}, o2, { now: o.now }))); };
    s += pr(114, D.nurse(RX + 90, 306, 1.95), 'Nurse', k.known('prometheus', RX + 339, 212, 112), 'Prometheus', { on: 4, off: 6, now: ['4@prometheus'], wait: 0 }, { on: 4, off: 6, wait: '@nurse' });
    s += pr(384, D.screen(RX + 93, 486).replace('<g class="own">', '<g class="own" transform="translate(' + (RX + 93) + ' 486) scale(1.6) translate(' + -(RX + 93) + ' -486)">') + '<text class="own" x="' + (RX + 93) + '" y="521" text-anchor="middle" style="font-size:36px;font-weight:700;fill:#fff">80</text>', 'Screen', '<g class="own" transform="translate(' + (RX + 339) + ' 486) scale(1.18) translate(' + -(RX + 339) + ' -366)"><rect x="' + (RX + 279) + '" y="318" width="120" height="96" rx="9" fill="#fff" stroke="#8DA3C4" stroke-width="1.8"/><path d="M' + (RX + 279) + ',344 v-17 a9,9 0 0 1 9,-9 h102 a9,9 0 0 1 9,9 v17 z" fill="#CFDFF6"/><path d="M' + (RX + 293) + ',362 h88 M' + (RX + 293) + ',380 h70 M' + (RX + 293) + ',398 h80" stroke="#8DA3C4" stroke-width="6" stroke-linecap="round"/></g>', '/metrics', { on: 4, off: 6, now: ['4@page'], wait: '@page' }, { on: 4, off: 6, wait: '@screen' });
    // right here, wrong there
    s += part('<rect class="own" x="' + X + '" y="490" width="' + CW + '" height="64" rx="14" fill="#E1F0E6" stroke="#8CBF9F" stroke-width="1.8"/>' + k.tick(X + 36, 522) + text(X + 66, 530, 'In a hospital: one line for each patient', { s: 'font-weight:650;fill:#1F5B3E' }), KP({ on: 5, now: [], wait: '@right' }));
    s += part('<rect class="own" x="' + X + '" y="572" width="' + CW + '" height="64" rx="14" fill="#F8E3DC" stroke="#D39C8B" stroke-width="1.8"/>' + k.xmark(X + 36, 604) + text(X + 66, 612, 'In Prometheus: one line for each customer', { s: D.RED }), KP({ on: 6, now: [], wait: '@fault' }));
    s += '<defs><clipPath id="c4"><rect x="' + (RX - 12) + '" y="100" width="' + (RW + 24) + '" height="540"/></clipPath></defs><g clip-path="url(#c4)">' + part('<g class="own"><rect x="' + RX + '" y="114" width="' + RW + '" height="700" rx="14" fill="#fff" stroke="#D39C8B" stroke-width="2"/></g>', KP({ on: 6, now: [], wait: '@line' }));
    for (i = 0; i < 9; i++) s += part('<rect class="own" x="' + (RX + 12) + '" y="' + (126 + i * 58) + '" width="' + (RW - 24) + '" height="50" rx="8" fill="#F8E3DC"/>' + (i < 8 ? text(RX + 32, 159 + i * 58, 'Customer ' + (i + 1), { s: D.RED }) + '<path class="own" d="M' + (RX + 210) + ',' + (152 + i * 58) + ' l40,-8 l40,14 l40,-10 l50,4" fill="none" stroke="#B4553F" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>' : ''), KP({ on: 6, now: [], wait: L(6, '@line', 0) + i * 130 }));
    s += '</g>';
    return { s: s, dy: 0 };
  };
})();
