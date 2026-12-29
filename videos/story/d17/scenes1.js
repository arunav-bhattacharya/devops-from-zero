/* Steps 2 to 4: the laptop and the server, each with its own Python. All lines of the terminals are from redo/brief/runs/d17/server.log. */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, text = k.text, L = k.when, KP = t.KP, B = t.B, NAVY = k.NAVY, each = k.each, T20 = 'font-size:20px;font-weight:600', D = k.tokd;

  // step 2: her laptop at the left, the server in the middle, the customers at the right
  S[2] = function () {
    var s = '', LX = 118, LY = 230, LW = 372, SX = 612, SY = 100, SW = 376, SH = 392, i;
    s += t.who('Nina', 146, 180, .96, { on: 0, now: ['1@nina', '2@she'] }, {}, 0) + k.duoI('nailbox', 206, 100, 306, 'Nailbox', 'A shop for tools', { on: 1, now: ['1@nailbox'], wait: '@nailbox' }, {}, { on: 1, wait: '@tools' });
    s += t.laptop(LX, LY, LW, { on: 0, now: ['2@laptop'] });
    s += k.folder(LX + 28, LY + 20, 316, 180, 'nailbox-first', { on: 0, now: ['2@code'] });
    s += part('<g id="f2">' + k.fileD(LX + 116, LY + 108, 'app.py') + '</g>', KP({ on: 0, now: [] }));
    s += k.nbPhone(700, 100, 300, 430, { on: 1, off: 3, now: ['1@online'], wait: '@online' }, [['Hammer', '€12', { on: 1, off: '2@nobody', wait: '@tools' }], ['Saw', '€18', { on: 1, off: '2@nobody', wait: '@tools+150' }], ['Drill', '€99', { on: 1, off: '2@nobody', wait: '@tools+300' }], ['No answer', '', { on: 2, off: 3, wait: '@nobody' }, 'bad']]).replace(/$/, '') + t.txt(850, 580, 'What a customer sees', { on: 1, off: 3, wait: '@online' }, { a: 'middle', c: 'k' });
    s += part('<g id="n2"><rect x="' + (LX + 3) + '" y="' + (LY + 3) + '" width="' + (LW - 6) + '" height="' + (LW * .6 - 6) + '" rx="9" fill="#1B2540"/>' + text(LX + LW / 2, LY + 104, 'Closed', { a: 'middle', s: 'font-size:30px;font-weight:700;fill:#fff' }) + text(LX + LW / 2, LY + 140, 'In the evening', { a: 'middle', s: 'font-size:22px;fill:#C9D3E6' }) + '</g>', KP({ on: 2, wait: 0, now: [] }));
    // the server
    s += part('<g transform="translate(' + SX + ' ' + SY + ')"><rect class="hl" x="-8" y="-8" width="' + (SW + 16) + '" height="' + (SH + 16) + '" rx="22"/>' + k.rack(SW, SH, '', 'Server') + '</g>', KP({ on: 3, now: ['3@server', '6@server'], wait: '@server' }));
    s += part(k.known('ubuntu', SX + 66, SY + 100, 56) + text(SX + 110, SY + 92, 'Ubuntu 22.04', B) + text(SX + 110, SY + 122, 'A Linux', { c: 'k' }), KP({ on: 4, now: ['4@ubuntu'], wait: '@ubuntu' }));
    s += part('<g id="g2">' + k.fileD(SX + 40, SY + 172, 'app.py') + '</g>' + '', KP({ on: 5, now: ['6@code'], wait: 0 })) + part(text(SX + 194, SY + 201, 'Her code', { s: 'font-size:22px;font-weight:600' }), KP({ on: 5, wait: '@server' }));
    s += part('<rect class="hl" x="' + (SX + 34) + '" y="' + (SY + 254) + '" width="308" height="76" rx="16"/>' + k.py(SX + 40, SY + 260, 296, '3.10', '', 'The Python of the server'), KP({ on: 6, now: ['6@python'], wait: '@uses' })) + t.ar('M' + (SX + 95) + ',' + (SY + 222) + ' V' + (SY + 246), [SX + 95, SY + 257], { on: 6, now: [], wait: '@uses' }, NAVY, { a: 90 });
    // the customers
    [150, 296, 442].forEach(function (y, i) { s += part(k.known('phone', 1130, y, 70) + (i === 2 ? '' : ''), KP({ on: 3, now: ['3@customers'], wait: L(3, '@customers', 0) - 200 + i * 160 })) + t.ar('M1086,' + y + ' H1008', [996, y], { on: 3, now: [], wait: L(3, '@customers', 0) + 150 + i * 160 }, NAVY, { a: 180 }); });
    s += t.txt(1130, 506, 'Customers', { on: 3, wait: '@customers' }, { a: 'middle', s: 'font-size:22px;font-weight:650' });
    s += t.ar('M512,322 H588', [600, 322], { on: 5, now: [], wait: '@copies' }, NAVY);
    s += k.duos(96, 546, 416, [['laptop', 'At night, it is closed', 'Nobody can reach it', 2, '@closes', '@nobody'], ['source', 'For each new version', 'She copies one file', 5, '@new', '@file'], ['source', 'Only her code goes', 'Not the Python with it', 6, '@only', '@code']]);
    s += k.duos(612, 546, 572, [['server', 'A server', 'A computer that is always on', 3, '@server', '@always', 0, 0], ['linux', 'Its system is Linux', 'Ubuntu is one kind of Linux', 4, '@linux', '@well', 0, 0], ['python', 'Its own Python', 'It is there before the shop comes', 6, '@python', '@already', 0, 0]]);
    return { s: s, dy: 0, go: each(6, function (n, mv) {
      k.see('n2', n === 2 || n === 3 || n === 4 ? 1 : 0); var a = [LX + 116 - SX - 40, LY + 108 - SY - 172]; k.go('g2', false, [[0, [0, 0], 1]]); if (!mv) return;
      if (n === 2) { var u = L(2, '@closes', 0); k.fly('n2', mv, [[0, [0, 0], 0], [u, [0, 0], 0], [u + 400, [0, 0], 1]]); }
      if (n === 5) { var c = L(5, '@copies', 0); k.fly('n2', mv, [[0, [0, 0], 1], [200, [0, 0], 1], [600, [0, 0], 0]]); k.go('g2', mv, [[0, a, 0], [c - 60, a, 0], [c, a, 1], [c + 1100, [0, 0], 1]]); }
    }) };
  };

  // step 3: the same command on the two computers
  S[3] = function () {
    var W = 720, RX = 840, RW = 344, s = '', A, Z, i, x0 = 560, x1 = 1130;
    k.dir = 'nailbox-first'; A = k.tt(96, 96, W, 120, 'Laptop'); s += A.s + A.idle('1@starts') + A.l(0, '$ python3 app.py', { on: 1, now: ['1@command'], wait: '@starts' }) + A.l(1, k.gd('Nailbox 0.9 on port 8000'), { on: 1, now: ['1@starts#2'], wait: '@starts#2' });
    k.shell = 'bash'; k.dir = 'nailbox'; Z = k.tt(96, 236, W, 246, 'Server', { on: 0, now: ['2@server'] }); s += Z.s + Z.idle('2@same') + Z.l(0, '$ python3 app.py', { on: 2, now: ['2@same'], wait: '@same' });
    ['Traceback (most recent call last):', '  File "/srv/nailbox/app.py", line 5, in &lt;module&gt;', '    from datetime import UTC, datetime'].forEach(function (q, i) { s += Z.l(1 + i, q, { on: 3, wait: '@prints' }); });
    s += Z.l(4, k.rd("ImportError: cannot import name 'UTC' from 'datetime'"), { on: 3, now: ['4@last'], wait: '@prints' }, 1) + Z.l(5, k.rd('(/usr/lib/python3.10/datetime.py)'), { on: 3, wait: '@prints' }, 1); k.shell = 'zsh';
    s += k.duos(RX, 108, RW, [['laptop', 'The laptop', 'The shop starts', 1, '@laptop', '@starts#2']]);
    s += k.duos(RX, 248, RW, [['server', 'The server', 'The same command', 2, '@server', '@same'], ['server', 'The server', 'An error, and the end', 3, '@python', '@ends', 'bad']], 99);
    s += k.duos(RX, 366, RW, [['find', 'First the last line', 'It tells the problem', 4, '@last', '@cannot'], ['source', 'Her code', 'She finds no fault', 5, '@looks', '@none']]);
    // the time that the shop is closed
    s += part('<rect class="hl" x="89" y="497" width="1102" height="150" rx="20"/><rect class="sheet" x="96" y="504" width="1088" height="136" rx="14"/>', KP({ on: 2, now: [], wait: '@stops' }));
    s += part(k.shopSign(216, 522, 150, 'closed'), KP({ on: 2, off: '6@opens', now: [], wait: '@stops' })) + part(k.shopSign(216, 522, 150, 'open'), KP({ on: 6, now: ['6@opens'], wait: '@opens' }));
    s += part(text(340, 562, 'The shop', B) + text(340, 596, 'on Saturday', { c: 'k' }), KP({ on: 2, wait: '@stops' }));
    s += part('<g class="own"><rect x="' + x0 + '" y="548" width="' + (x1 - x0) + '" height="26" rx="13" fill="#E3E9F4"/></g>' + text(x0, 612, 'Old version stops', { s: 'font-size:21px;font-weight:600' }), KP({ on: 2, now: [], wait: '@stops' }));
    s += part('<clipPath id="b3c"><rect x="' + x0 + '" y="548" width="' + (x1 - x0) + '" height="26" rx="13"/></clipPath><g clip-path="url(#b3c)" class="own"><rect id="b3" x="' + x0 + '" y="548" width="' + (x1 - x0) + '" height="26" fill="#B4553F"/></g>', KP({ on: 2, now: [], wait: '@stops' }));
    s += part(text(x1, 612, 'Old version starts again', { a: 'end', s: 'font-size:21px;font-weight:600' }), KP({ on: 6, now: [], wait: '@starts' })) + t.txt((x0 + x1) / 2, 536, '50 minutes closed', { on: 6, wait: '@fifty' }, { a: 'middle', s: 'font-size:24px;font-weight:700;fill:#8E3A26' });
    return { s: s, dy: 0, go: each(6, function (n, mv) { var w = x1 - x0, P = [1, 1, .08, .2, .35, .7, 1], a = function (q) { return [-(1 - q) * w, 0]; }; if (!mv || n < 2) { k.fly('b3', false, [[0, a(P[n]), 1]]); return; } var u = n === 2 ? L(2, '@stops', 0) : 0; k.fly('b3', mv, [[0, a(n === 2 ? 0 : P[n - 1]), 1], [u, a(n === 2 ? 0 : P[n - 1]), 1], [n === 6 ? Math.max(500, L(6, '@minutes', 0)) : u + 1800, a(P[n]), 1]]); }) };
  };

  // step 4: two versions, and the name that only one of them has
  S[4] = function () {
    var s = '', W = 532, X2 = 652, A, Z, VX = [130, 340, 550, 760, 970], VW = 182, VY = 398, i;
    k.dir = 'nailbox-first'; A = k.tt(96, 96, W, 122, 'Laptop'); s += A.s + A.idle('1@asks') + A.l(0, '$ python3 --version', { on: 1, now: ['1@version'], wait: L(1, '@asks', 0) }) + A.l(1, 'Python 3.14.7', { on: 2, now: ['2@fourteen'], wait: '@laptop' });
    k.shell = 'bash'; k.dir = 'nailbox'; Z = k.tt(X2, 96, W, 122, 'Server'); s += Z.s + Z.idle('1@asks') + Z.l(0, '$ python3 --version', { on: 1, now: ['1@version'], wait: L(1, '@asks', 0) + 300 }) + Z.l(1, 'Python 3.10.12', { on: 2, now: ['2@ten'], wait: '@server' }); k.shell = 'zsh';
    s += t.ide(96, 238, W, 116, 'app.py', { on: 3, now: [], wait: 0 }) + t.src(108, 312, W - 24, 5, D.k('from') + ' datetime ' + D.k('import') + ' UTC, datetime', { on: 3, now: ['3@line'], wait: 0 }) + part('<rect class="own" x="' + (108 + 59 + 21 * 12) + '" y="293" width="42" height="36" rx="7" fill="none" stroke="#5B9BF0" stroke-width="3"/>', KP({ on: 3, now: [], wait: '@utc' }));
    s += k.duos(X2, 249, W, [['python', 'datetime', 'The date library of Python', 3, '@date', '@library', 0, 0], ['python', 'UTC', 'New in Python 3.11', 4, '@name', '@three', 0, 0], ['test', 'Each test on the laptop is green', 'It has 3.14, so it knows the name', 5, '@test', '@laptop#2', 0, 0], ['ubuntu', 'Do not change this Python', 'Ubuntu needs it for its own work', 6, '@ubuntu', '@use', 0, 0], ['server', 'The next server', 'It has a different Python again', 7, '@next', '@different', 0, 0]]);
    // first, large: the two computers and their versions
    s += t.laptop(170, 262, 384, { on: 1, off: 3, now: ['2@laptop'], wait: '@computers' }, k.known('python', 362, 330, 76)) + part('<g transform="translate(726 254)"><rect class="hl" x="-8" y="-8" width="400" height="286" rx="22"/>' + k.rack(384, 270, '', 'Server') + k.known('python', 192, 104, 76) + '</g>', KP({ on: 1, off: 3, now: ['2@server'], wait: '@computers' }));
    s += t.txt(362, 440, 'Python 3.14', { on: 2, off: 3, wait: '@fourteen' }, { a: 'middle', s: 'font-size:44px;font-weight:700' }) + t.txt(918, 446, 'Python 3.10', { on: 2, off: 3, wait: '@ten' }, { a: 'middle', s: 'font-size:44px;font-weight:700' });
    s += part('<g class="own"><circle cx="640" cy="386" r="34" fill="#B4553F"/><path d="M622,378 h36 M622,394 h36 M650,364 l-20,44" stroke="#fff" stroke-width="5" stroke-linecap="round"/></g>', KP({ on: 2, off: 3, now: [], wait: '@ten' })) + t.txt(640, 610, 'Which version of Python?', { on: 1, off: '2@ten', wait: '@version' }, { a: 'middle', s: 'font-size:30px;font-weight:650' }) + t.txt(640, 610, 'Not the same version', { on: 2, off: 3, wait: '@ten' }, { a: 'middle', s: 'font-size:30px;font-weight:650;fill:#8E3A26' });
    // the versions of Python in a row
    s += part('<rect class="sheet" x="96" y="376" width="1088" height="158" rx="14"/>', KP({ on: 3, now: [], wait: '@python' }));
    ['3.10', '3.11', '3.12', '3.13', '3.14'].forEach(function (v, i) { var x = VX[i], now = i === 1 ? ['4@eleven'] : i === 4 ? ['5@laptop'] : i === 0 ? ['6@python'] : [];
      s += part('<rect class="hl" x="' + (x - 6) + '" y="' + (VY - 6) + '" width="' + (VW + 12) + '" height="76" rx="18"/>' + k.py(x, VY, VW, v), KP({ on: 3, now: now, wait: L(3, '@python', 0) + i * 130 }));
      s += i ? part(text(x + 78, 502, 'UTC', { a: 'middle', s: 'font-size:24px;font-weight:700;fill:#1F5B3E' }) + k.tick(x + 124, 494), KP({ on: 4, now: [], wait: L(4, '@eleven', 0) + (i - 1) * 170 })) : part(text(x + 74, 502, 'No UTC', { a: 'middle', s: 'font-size:24px;font-weight:700;fill:#8E3A26' }) + k.xmark(x + 138, 494), KP({ on: 4, now: [], wait: '@new' })); });
    // the result, and the programs that need the old one
    s += k.duoI('server', 96, 552, 350, 'The server: 3.10', 'The line fails', { on: 4, off: 6, now: [], wait: '@new+300' }) + k.duoI('laptop', 834, 552, 350, 'The laptop: 3.14', 'The line works', { on: 5, off: 6, now: ['5@works'], wait: '@line' }, {}, { on: 5, off: 6, wait: '@works' });
    s += t.ar('M221,584 V546', [221, 534], { on: 6, now: [], wait: '@programs' }, NAVY, { a: -90 });
    [['cloud-init', 96, 210], ['unattended-upgrades', 322, 316]].forEach(function (q, i) { s += part(k.fileD(q[1], 588, q[0], 'settings'), KP({ on: 6, now: ['6@programs'], wait: L(6, '@programs', 0) + i * 250 })); });
    s += part('<path class="own" d="M480,584 V562 H222" fill="none" stroke="' + NAVY + '" stroke-width="2.400"/>', KP({ on: 6, now: [], wait: '@programs' })) + t.txt(652, 617, 'Two programs of Ubuntu', { on: 6, wait: '@programs' }, { s: 'font-weight:650' });
    return { s: s, dy: 0 };
  };
})();
