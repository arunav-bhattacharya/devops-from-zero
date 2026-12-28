/* Steps 2 to 4: the night of Max; the beach with the metal detector (the comparison, one time). */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, text = k.text, L = k.when, KP = t.KP, B = t.B, NAVY = k.NAVY, C = k.COL, E = 'cubic-bezier(.45,0,.2,1)', b4 = k.beach;

  // step 2: Max, the server with the log, his phone; one screen of 50 lines, then 960 of them
  S[2] = function () {
    var s = '', RX = 744, RW = 440, PX = 96, GX = 764, GY = 346, i;
    s += t.who('Max', 146, 186, 1.0, { on: 0, now: ['1@max'] }, {}, 0) + k.duoI('laptop', 226, 112, 324, 'Max, engineer', 'For the online shop', { on: 0, now: ['1@engineer'] }, { c: 'k' }, { on: 0, off: '2@call' }) + t.txt(320, 185, 'On call tonight', { on: 2, wait: '@call' }, { c: 'k' });
    s += part('<rect class="hl" x="' + (RX - 7) + '" y="93" width="' + (RW + 14) + '" height="136" rx="22"/><g transform="translate(' + RX + ' 100)">' + k.rack(RW, 122, '', 'Server') + '</g>' + k.known('bookshop', RX + 50, 184, 42) + text(RX + 82, 192, 'Bookshop', B), KP({ on: 1, now: ['1@bookshop'], wait: '@online' }));
    s += k.file(RX + 206, 158, 'payments.log', { on: 4, now: ['4@log', '7@log'], wait: '@log' }, { w: 218, icon: 'log' }).s;
    s += t.ar('M562,159 H' + (RX - 22), [RX - 10, 159], { on: 4, now: ['4@opened'], wait: '@opened' }, NAVY, { w: 3.2, k: 1.2 });
    s += t.phone(PX, 246, 274, { on: 2, now: ['2@phone', '3@rang'], wait: '@phone' }, { h: 396, name: 'Bookshop' }).replace('9:41', '22:10') + t.chat(PX, 246, 274, [{ t: ['A customer', 'cannot pay.'], o: { on: 3, wait: '@customer' } }, { t: 'Order: 5521', o: { on: 3, wait: '@order' } }], { at: 116 });
    // one screen: 50 lines
    var ln = ''; for (i = 0; i < 50; i++) ln += '<path d="M416,' + (300 + i * 6.7) + ' h54 m8,0 h32 m8,0 h' + [170, 190, 150, 180][i % 4] + '" stroke="#8E98A8" stroke-width="3" stroke-linecap="round"/>';
    s += t.term(400, 246, 334, 394, 'payments.log', { on: 4, off: 7, now: ['5@screen'], wait: '@first' }).replace('bash', '').replace('zsh', '') + part('<g class="own">' + ln + '</g>', KP({ on: 4, off: 7, now: [], wait: '@read' }));
    s += t.tag('One screen: 50 lines', 567, 264 + 180, { on: 5, off: 7, now: [], wait: '@fifty' });
    // 960 screens, 32 x 30, and how far Max gets
    s += k.logGrid(GX, GY, 32, 960, 13.1, 9.8, '#B9C8E0', { on: 5, off: 7, wait: '@sixty' });
    for (i = 0; i < 30; i++) s += k.logGrid(GX, GY, 32, 960, 13.1, 9.8, '#5F82BE', { on: 6, off: 7, wait: L(6, '@takes', 0) + i * 62 }, [i * 32, i * 32 + 32]);
    s += k.logGrid(GX, GY, 32, 960, 13.1, 9.8, '#C4472B', { on: 6, off: 7, wait: '@miss' }, [892, 893]) + k.ring(GX + 28 * 13.1 - 2, GY + 27 * 9.8 - 2, 14, 11, 5, { on: 6, off: 7, wait: '@miss' }).replace('#4F8AEA', '#C4472B');
    s += t.txt(GX, 316, '960', { on: 5, off: 7, wait: '@nine' }, { s: 'font-size:64px;font-weight:700' }) + t.txt(GX + 126, 314, 'screens', { on: 5, off: 7, wait: '@screens' }, { s: 'font-size:26px;font-weight:600' });
    s += k.clock4('k2', 1108, 293, ['22:10', '22:40', '23:10', '23:40', '00:10'], { on: 6, off: 7, wait: '@seven' });
    // a question is missing
    s += k.card(400, 246, 784, 394, k.logSign(792, 474, 270) + text(792, 292, 'Not more time, but a question', { a: 'middle', s: 'font-size:28px;font-weight:650' }), { on: 7, wait: '@help', now: [] });
    s += part('<g class="own"><circle cx="880" cy="392" r="58" fill="#fff"/><circle cx="880" cy="392" r="51" fill="' + k.twoTone('#2F6FD8') + '"/><text x="880" y="418" text-anchor="middle" style="font-size:74px;font-weight:700;fill:#fff">?</text></g>', KP({ on: 7, now: [], wait: '@question' }));
    return { s: s, dy: 4, go: k.each(7, function (n, mv) { var a = n === 6 ? L(6, '@takes', 0) : 0; k.rollTo('k2', 5, mv && n === 6, n < 6 ? 0 : n === 6 && mv ? 0 : 4, n === 6 ? [[a + 460, 1], [a + 920, 2], [a + 1380, 3], [a + 1840, 4]] : null); }) };
  };

  var PX = 836, PW = 348, RU = 50, RV = -30;      // the ring lies at (RU, RV)
  // step 3: the lost ring, the sand, the setting, the walk, the sound
  S[3] = function () {
    var s = b4.land({ on: 0, now: ['1@beach', '2@beach'] }), p0 = b4.feet(-62, RV), p1 = b4.feet(8, RV), p2 = b4.feet(RU, RV), R = b4.at(RU, RV), i, g = ['', '', ''], r = 11, rnd = function () { r = (r * 16807) % 2147483647; return r / 2147483647; };
    s += b4.track(-66, RU - 6, RV, { on: 5, wait: '@over' }) + b4.track(-66, 2, RV, { on: 4, wait: '@walks' });
    s += b4.hole(RU, RV, { on: 5, wait: '@digs' }) + b4.wave(RU, RV, { on: 5, off: '5@digs', wait: '@sound' });
    s += b4.alone(-62, RV, { on: 0, off: '3@takes', now: ['1@person'] }) + b4.man('m3', { on: 3, now: ['3@person'], wait: '@takes' }) + b4.shovel('v3', { on: 5, wait: '@digs' });
    s += part('<g id="r3"><circle class="own" cx="0" cy="-6" r="42" fill="#fff" stroke="#8FBFA2" stroke-width="3"/>' + b4.ring(1.7) + '</g>', KP({ on: 5, now: [], wait: '@place' }));
    // the ring that is lost
    s += k.card(PX, 104, PW, 120, '<circle class="own" cx="' + (PX + 66) + '" cy="164" r="46" fill="#F1F5FB"/><g transform="translate(' + (PX + 66) + ' 170)">' + b4.ring(1.9) + '</g>' + text(PX + 130, 156, 'A gold ring', B), { on: 1, now: ['1@ring'], wait: '@lost' }) + t.txt(PX + 130, 190, 'Lost in the sand', { on: 1, off: '5@place', wait: '@lost' }, { c: 'k' }) + part(text(PX + 130, 190, 'Found', { s: 'font-weight:650;fill:#2F7D55' }) + k.tick(PX + 214, 182), KP({ on: 5, now: [], wait: '@place+350' }));
    // the sand from near
    for (i = 0; i < 900; i++) { var a = rnd() * 6.283, d = Math.sqrt(rnd()) * 138; g[i % 3] += 'M' + (PX + PW / 2 + Math.cos(a) * d).toFixed(1) + ',' + (400 + Math.sin(a) * d).toFixed(1) + 'h.1'; }
    s += part('<g class="own"><circle cx="' + (PX + PW / 2) + '" cy="400" r="148" fill="#EFE8DC" stroke="#B5A68E" stroke-width="4"/><path d="' + g[0] + '" stroke="#C9B99F" stroke-width="8" stroke-linecap="round"/><path d="' + g[1] + '" stroke="#B5A68E" stroke-width="6" stroke-linecap="round"/><path d="' + g[2] + '" stroke="#D9CBB4" stroke-width="9" stroke-linecap="round"/></g>', KP({ on: 2, off: 3, now: [], wait: '@millions' })) + t.tag('Millions of grains', PX + PW / 2, 580, { on: 2, off: 3, now: ['2@sand'], wait: '@grains' });
    // the setting and the sound
    s += k.dial4('d3', PX, 246, PW, { on: 3, now: ['3@sets'], wait: '@takes' }, [['gold', '', { on: 3, wait: '@gold' }]]);
    s += k.sound4(PX, 536, PW, { on: 4, off: '5@sound', now: ['4@quiet'], wait: '@detector' }, 0, 'Quiet') + k.sound4(PX, 536, PW, { on: 5, now: ['5@sound'], wait: '@sound' }, 1, 'A sound');
    return { s: s, dy: 6, go: k.each(5, function (n, mv) {
      if (n === 4 && mv) { var u = L(4, '@quiet', 0); k.fly('m3', mv, [[0, p0, 1], [u, p0, 1, E], [u + 1700, p1, 1]]); } else if (n === 5 && mv) k.fly('m3', mv, [[0, p1, 1, E], [Math.max(600, L(5, '@sound', 0) - 80), p2, 1]]); else k.fly('m3', false, [[0, n < 4 ? p0 : n === 4 ? p1 : p2, 1]]);
      var h = [R[0] + 16, R[1] - 4], up = [R[0] + 20, R[1] - 34], v = L(5, n === 5 ? '@digs' : 0, 0); if (n === 5 && mv) k.fly('v3', mv, [[0, up, 1], [v + 200, up, 1, E], [v + 420, h, 1, E], [v + 640, up, 1, E], [v + 860, h, 1, E], [v + 1080, [R[0] + 78, R[1] + 4], 1]]); else k.fly('v3', false, [[0, [R[0] + 78, R[1] + 4], 1]]);
      var a = [R[0], R[1]], z = [R[0] + 66, R[1] - 96], w = L(5, n === 5 ? '@place' : 0, 0); if (n === 5 && mv) k.fly('r3', mv, [[0, a, 1], [w, a, 1, E], [w + 600, z, 1]]); else k.fly('r3', false, [[0, z, 1]]);
      k.dialGo('d3', mv && n === 3, n < 3 ? 'iron' : n === 3 && mv ? 'iron' : 'gold', n === 3 ? [[L(3, '@sets', 0), 'gold']] : []);
    }) };
  };

  // step 4: the wrong setting: the detector is quiet over the ring; then the second setting
  S[4] = function () {
    var s = b4.land({ on: 0, now: [] }), p0 = b4.feet(-62, RV), p2 = b4.feet(RU + 26, RV), p3 = b4.feet(RU, RV), R = b4.at(RU, RV);
    s += b4.track(-66, RU + 14, RV, { on: 2, wait: '@walks' }) + b4.under(RU, RV, { on: 2, off: '5@search', wait: '@ring' }) + b4.wave(RU, RV, { on: 4, off: 5, wait: '@setting+500' });
    s += b4.man('m4', { on: 0, now: ['2@person', '4@searcher'] });
    s += part('<g class="own"><circle cx="' + (R[0] + 62) + '" cy="' + (R[1] - 40) + '" r="25" fill="#fff"/><circle cx="' + (R[0] + 62) + '" cy="' + (R[1] - 40) + '" r="21" fill="#B24A31"/><path d="M' + (R[0] + 54) + ',' + (R[1] - 48) + ' l16,16 m0,-16 l-16,16" stroke="#fff" stroke-width="5" stroke-linecap="round"/></g>', KP({ on: 2, off: '4@tries', now: [], wait: '@no' }));
    s += part('<g class="own"><circle cx="' + (R[0] + 92) + '" cy="' + (R[1] - 62) + '" r="25" fill="#fff"/><circle cx="' + (R[0] + 92) + '" cy="' + (R[1] - 62) + '" r="21" fill="#2F7D55"/><path d="M' + (R[0] + 82) + ',' + (R[1] - 61) + ' l7,7 l12,-14" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></g>', KP({ on: 4, off: 5, now: [], wait: '@setting+700' }));
    s += t.ar('M' + (R[0] + 4) + ',' + (R[1] - 150) + ' V' + (R[1] - 46), [R[0] + 4, R[1] - 34], { on: 5, wait: '@says' }, '#2F6FD8', { a: 90, w: 6, k: 1.9 }) + t.tag('Dig here', R[0] + 46, R[1] - 172, { on: 5, wait: '@where', now: ['5@dig'] });
    s += k.dial4('d4', PX, 104, PW, { on: 0, now: [] }, [['silver', 'bad', { on: 1, off: '4@second', wait: '@silver' }], ['gold', 'good', { on: 4, wait: '@setting' }]]);
    s += k.sound4(PX, 394, PW, { on: 0, off: '4@setting', now: ['2@sound', '3@sound'] }, 0, 'No sound') + k.sound4(PX, 394, PW, { on: 4, off: '5@search', now: ['4@setting'], wait: '@setting+500' }, 1, 'A sound');
    s += k.card(PX, 510, 166, 112, text(PX + 83, 558, 'No ring', { a: 'middle', s: 'font-weight:650' }) + text(PX + 83, 592, 'is there', { a: 'middle', c: 'k' }), { on: 3, off: '5@search', now: ['3@ring'], wait: '@mean' }) + k.card(PX + 182, 510, 166, 112, text(PX + 265, 558, 'The setting', { a: 'middle', s: 'font-weight:650' }) + text(PX + 265, 592, 'is wrong', { a: 'middle', c: 'k' }), { on: 3, off: '5@search', now: ['3@setting'], wait: '@also' });
    // the tool of Max shows the line itself
    s += k.duoI('find', PX, 394, PW, 'The tool of Max', 'Shows the line itself', { on: 5, now: ['5@tool'], wait: '@search' }, {}, { on: 5, wait: '@shows' }) + part('<g class="own"><rect x="' + PX + '" y="510" width="' + PW + '" height="112" rx="14" fill="#15171A"/></g><text class="mono own" x="' + (PX + 22) + '" y="556" style="font-size:21px;fill:#F2BD62">WARN</text><text class="mono own" x="' + (PX + 82) + '" y="556" style="font-size:21px;fill:#F1F3F6">bank login refused:</text><text class="mono own" x="' + (PX + 82) + '" y="592" style="font-size:21px;fill:#F1F3F6">key expired</text>', KP({ on: 5, now: [], wait: '@line' }));
    return { s: s, dy: 6, go: k.each(5, function (n, mv) { if (n === 2 && mv) { var u = L(2, '@walks', 0); k.fly('m4', mv, [[0, p0, 1], [u, p0, 1, E], [u + 1600, p2, 1]]); } else if (n === 4 && mv) { var g = L(4, '@tries', 0); k.fly('m4', mv, [[0, p2, 1], [g, p2, 1, E], [g + 600, p3, 1]]); } else k.fly('m4', false, [[0, n < 2 ? p0 : n < 4 ? p2 : p3, 1]]);
      if (n === 1) k.dialGo('d4', mv, mv ? 'gold' : 'silver', mv ? [[L(1, '@silver', 0) - 300, 'silver']] : []); else if (n === 4) k.dialGo('d4', mv, mv ? 'silver' : 'gold', mv ? [[L(4, '@second', 0), 'gold']] : []); else k.dialGo('d4', false, n > 4 ? 'gold' : n < 1 ? 'gold' : 'silver', []); }) };
  };
})();
