/* Steps 20 to 24: all parts in one map, three questions, dos and don'ts, the Saturday with a container, the turn of the viewer. */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, text = k.text, L = k.when, KP = t.KP, B = t.B, NAVY = k.NAVY, GREEN = k.GREEN, each = k.each, BLUE = '#2F6FD8';

  S[21] = function () {
    var s = '', F = [['Ask', 96, 274, '@ask', '#EEF3FB', '#A9BCDA', 1], ['Store', 392, 370, '@store', '#F6F1F6', '#C7A9C3', 1], ['Run', 784, 400, '@run', '#EAF4FA', '#8FBBD6', 1]], Y = 100, H = 432, ln = { w: 3.6 };
    F.forEach(function (f) { s += part('<g class="own"><rect x="' + f[1] + '" y="' + Y + '" width="' + f[2] + '" height="' + H + '" rx="18" fill="#F6F8FC" stroke="#A9B9D6" stroke-width="1.800" stroke-dasharray="8 7"/></g>', KP({ on: 0, off: '1' + f[3], now: [] })); });
    F.forEach(function (f) { s += part('<rect class="hl" x="' + (f[1] - 7) + '" y="' + (Y - 7) + '" width="' + (f[2] + 14) + '" height="' + (H + 14) + '" rx="24"/><g class="own"><rect x="' + f[1] + '" y="' + Y + '" width="' + f[2] + '" height="' + H + '" rx="18" fill="' + f[4] + '" stroke="' + f[5] + '" stroke-width="2"/></g>' + text(f[1] + 20, Y + 38, f[0], { s: 'font-size:28px;font-weight:700' }), KP({ on: 1, now: ['1' + f[3]], wait: f[3] })); });
    // the trip, under the parts
    s += t.ar('M350,206 H788', [802, 206], { on: 3, now: [], wait: '@gets' }, BLUE, ln) + t.ar('M860,262 V332 H760', [746, 332], { on: 4, now: [], wait: '@missing' }, BLUE, { a: 180, w: 3.6 }) + t.ar('M577,386 V410', [577, 424], { on: 4, now: [], wait: '@stores' }, BLUE, { a: 90, w: 3.6 }) + t.ar('M750,474 H792', [806, 474], { on: 5, now: [], wait: '@image' }, BLUE, ln);
    s += k.duoI('shell', 112, 159, 242, 'docker', 'You ask', { on: 2, now: ['2@docker'], wait: '@docker' }) + part(k.known('laptop', 233, 356, 92) + text(233, 440, 'On the laptop', { a: 'middle', s: 'font-size:23px;font-weight:650' }), KP({ on: 2, now: [], wait: '@ask' }));
    s += k.duoI('whale', 812, 159, 352, 'Docker Engine', 'It does the work', { on: 3, now: ['3@engine'], wait: '@engine' }, {}, { on: 3, wait: '@work' });
    s += k.duoI('cloud', 412, 285, 330, 'Registry', 'On the internet', { on: 4, now: ['4@registry'], wait: '@registry' }) + k.duoI('image', 412, 427, 330, 'Images', 'On your computer', { on: 4, now: ['4@stores', '5@image'], wait: '@stores' }, {}, { on: 4, wait: '@computer' });
    s += k.nbBox(0, 812, 346, 352, 170, 'Container', 'container', { on: 5, now: ['5@container'], wait: '@container' }) + part(k.known('nginx', 902, 442, 70) + text(952, 450, 'The program', { s: 'font-size:23px;font-weight:650' }), KP({ on: 5, now: ['5@program'], wait: '@program' }));
    s += part('<rect class="hl" x="941" y="503" width="94" height="58" rx="15"/><g class="own"><rect x="948" y="508" width="80" height="48" rx="9" fill="' + k.twoTone('#2C86B8') + '" stroke="#fff" stroke-width="3"/><text x="988" y="541" text-anchor="middle" style="font-size:24px;font-weight:700;fill:#fff">Port</text></g>', KP({ on: 6, now: ['6@port'], wait: '@port' }));
    s += t.ar('M906,608 H972 V578', [972, 566], { on: 6, now: [], wait: '@you' }, GREEN, { a: -90, w: 3.6 }) + part(k.known('laptop', 872, 608, 52) + text(834, 616, 'You', { a: 'end', s: 'font-size:23px;font-weight:650' }), KP({ on: 6, now: [], wait: '@you' }));
    s += t.ar('M1016,608 H1004 V578', [1004, 566], { on: 6, now: [], wait: '@customers' }, GREEN, { a: -90, w: 3.6 }) + part(k.known('phone', 1046, 608, 52) + text(1078, 616, 'Customers', { s: 'font-size:23px;font-weight:650' }), KP({ on: 6, now: [], wait: '@customers' }));
    s += k.dot('d20t', BLUE);
    return { s: s, dy: 0, go: each(6, function (n, mv) { k.along('d20t', 'M906,608 H972 V470', n === 6 && mv, n === 6 ? L(6, '@way', 0) : 0, 1100); }) };
  };

  S[22] = function () {
    var s = '', X = 146, WD = 450, RX = 728, RW = 456, Y = [124, 306, 488], Q = [
      ['A small script?', 'Only you use it', 2, '@script', '@only', 'python', 'A virtual environment', 'The libraries of one project', 3, '@virtual', '@libraries'],
      ['A second computer?', 'Or a second person starts it', 4, '@computer', '@person', 'container', 'A container', 'Python and all files come with it', 5, '@container', '@python'],
      ['A different kernel?', 'Or a window with buttons', 6, '@kernel', '@window', 'laptop', 'Not a container', 'It is the wrong tool here', 7, '@container', '@wrong']];
    Q.forEach(function (r, i) { var y = Y[i], g = { on: r[8], now: [r[8]], wait: r[9] };
      s += k.num(112, y + 47, i + 1, { on: 0, now: [] }) + part('<rect class="own" x="' + X + '" y="' + y + '" width="' + WD + '" height="94" rx="10" fill="#fff" fill-opacity=".6" stroke="#A9B9D6" stroke-width="1.800" stroke-dasharray="8 7"/>' + text(X + WD / 2, y + 58, '?', { a: 'middle', s: 'font-size:32px;font-weight:700;fill:#8EA3C6' }), KP({ on: 0, off: r[2] + r[3], now: [] }));
      s += k.duo(X, y, WD, r[0], r[1], { on: r[2], now: [r[2]], wait: r[3] }, '#8DA3C4', {}, { on: r[2], wait: r[4] });
      s += t.ar('M' + (X + WD + 10) + ',' + (y + 47) + ' H' + (RX - 24), [RX - 12, y + 47], g, GREEN) + part(text((X + WD + RX) / 2, y + 34, 'Yes', { a: 'middle', s: t.bold }), KP(Object.assign({}, g, { now: [] })));
      s += k.duoI(r[5], RX, y, RW, r[6], r[7], g, {}, { on: r[8], wait: r[10] }); });
    return { s: s, dy: 6 };
  };

  S[23] = function () {
    return { s: k.dos([
      ['Write a version', 'If not, you can get a different one', 2, '@write', '@without'],
      ['Give it a name, if it stays', 'Easier than a long ID', 3, '@give', '@harder'],
      ['Use --rm for a short test', 'Old containers fill your list', 4, '@use', '@old']], [
      ['Keep important files in it', 'docker rm deletes them', 5, '@keep', '@deletes'],
      ['Repair it by hand', 'The next one has no repair', 6, '@repair', '@next'],
      ['Open a port that nobody needs', 'Other computers can reach it', 7, '@open', '@computers']]) + k.duo(652, 120, 532, 'From the first day', 'Three things to do, three to avoid', { on: 1, off: 2, wait: '@rules' }), dy: 0 };
  };

  S[24] = function () {
    k.dir = 'nailbox'; k.shell = 'bash';
    var T = k.tt(96, 96, 640, 284, 'Server'), s = T.s + T.idle('3@starts'), RX = 764, RW = 420, CY = 150, X0 = RX + 24;
    s += T.l(0, '$ docker run -d --name nailbox \\', { on: 3, now: ['3@container'], wait: '@starts' }) + T.l(1, '    -p 8000:8000 \\', { on: 3, now: ['3@container'], wait: '@starts' }) + T.l(2, '    -v "$PWD":/app -w /app \\', { on: 3, now: ['3@container', '4@option'], wait: '@starts' }) + T.l(3, '    python:3.14-slim python app.py', { on: 3, now: ['3@container'], wait: '@starts' }) + T.l(4, 'f11b2e3f7b44...', { on: 3, wait: '@python' });
    s += T.l(5, '$ curl localhost:8000', { on: 6, now: ['6@asks'], wait: '@asks' }) + T.l(6, k.gd('Nailbox 0.9 is open. Time: 06:23 UTC'), { on: 6, now: ['6@open'], wait: '@answer' }); k.shell = 'zsh';
    // the server: its own Python, the folder of the shop, and the container
    s += part('<g transform="translate(' + RX + ' 96)"><rect class="hl" x="-7" y="-7" width="' + (RW + 14) + '" height="424" rx="22"/>' + k.rack(RW, 410, '', 'Server') + '</g>', KP({ on: 0, now: ['2@server'] }));
    s += k.nbPipe('M' + (X0 + 92) + ',402 V318', { on: 4, now: [], wait: '@shows' });
    s += part('<rect class="own" x="' + X0 + '" y="' + CY + '" width="372" height="180" rx="12" fill="#fff" fill-opacity=".6" stroke="#A9B9D6" stroke-width="1.800" stroke-dasharray="8 7"/>', KP({ on: 0, off: '3@container', now: [] })) + k.nbBox(0, X0, CY, 372, 180, 'nailbox', 'nailbox', { on: 3, now: ['3@container', '8@container'], wait: '@container' }, { inner: k.nbApp(X0 + 66, CY + 100, '', 'nailbox', 68) }) + part('<rect class="hl" x="' + (X0 + 122) + '" y="' + (CY + 62) + '" width="232" height="76" rx="17"/>' + k.py(X0 + 128, CY + 68, 220, '3.14', '', 'Its own Python'), KP({ on: 3, now: ['3@fourteen', '7@fourteen'], wait: '@python' }));
    s += part(k.nbDir(X0, 372, 184, 100, '/srv/nailbox', 0) + k.known('source', X0 + 34, 436, 34) + '<text class="mono" x="' + (X0 + 60) + '" y="443" style="font-size:20px">app.py</text>', KP({ on: 0, now: ['4@folder'] }));
    s += part('<rect class="hl" x="' + (X0 + 196) + '" y="396" width="182" height="76" rx="17"/>' + k.py(X0 + 202, 402, 170, '3.10', 'off', 'Server'), KP({ on: 0, now: ['2@python', '7@server'] }));
    // the sign of the shop, and beside it the words
    s += part('<rect class="sheet" x="96" y="402" width="236" height="238" rx="14"/>', KP({ on: 1, now: [], wait: 0 })) + part(k.shopSign(214, 422, 176, 'closed') + text(214, 586, '50 minutes', { a: 'middle', s: 'font-size:24px;font-weight:700;fill:#8E3A26' }), KP({ on: 1, off: '3@container', now: ['1@saturday'], wait: 0 })) + part(k.shopSign(214, 422, 176, 'open') + text(214, 586, 'Closed: 0 minutes', { a: 'middle', s: 'font-size:23px;font-weight:700;fill:#1F5B3E' }), KP({ on: 6, now: ['6@open'], wait: '@open' })) + part(k.known('nailbox', 214, 498, 104) + text(214, 590, 'It starts', { a: 'middle', s: 'font-size:26px;font-weight:650' }), KP({ on: 3, off: '6@open', now: [], wait: '@container' }));
    s += k.duos(352, 402, 384, [['container', 'Now with a container', 'The same shop', 1, '@container', '@container'], ['server', 'Still Python 3.10', 'Nobody changes it', 2, '@ten', '@change'], ['nailbox', 'The shop in a container', 'With Python 3.14', 3, '@shop', '@fourteen'], ['volume', '-v shows the folder', 'Into the container', 4, '@option', '@folder'], ['image', 'Later: an image', 'The code goes into it too', 5, '@later', '@image']], 7);
    s += k.duoI('whale', 352, 516, 384, 'Docker is on the server', 'One installation', { on: 2, off: 6, now: ['2@docker'], wait: '@docker' });
    s += k.duo(352, 516, 384, '“Nailbox is open”', 'The answer of the shop', { on: 6, off: 7, now: ['6@answer'], wait: '@answer' }, '#7FA487');
    s += part(k.cureD(376, 402, .9), KP({ on: 7, now: [], wait: '@fourteen' })) + t.txt(622, 500, 'Its own', { on: 7, wait: '@fourteen' }, { s: 'font-size:28px;font-weight:700' }) + t.txt(622, 536, 'Python', { on: 7, wait: '@fourteen' }, { s: 'font-size:28px;font-weight:700' });
    s += k.duo(RX, 532, RW, 'It brings its own files', 'The same on each computer', { on: 8, now: ['8@brings'], wait: '@brings' }, '#7FA487', {}, { on: 8, wait: '@same' });
    return { s: s, dy: 0 };
  };

  S[25] = function () {
    k.dir = '~';
    var T = k.tt(96, 96, 700, 236), s = T.s + T.idle('3@command'), RX = 816, RW = 368;
    s += T.l(0, '$ docker run --rm python:3.13-slim \\', { on: 3, now: ['3@docker'], wait: '@command' }) + T.l(1, '    python --version', { on: 3, now: ['3@version'], wait: '@asks' }) + T.l(2, k.gd('Python 3.13.18'), { on: 3, now: ['4@answer'], wait: L(3, '@version', 0) + 500 }) + T.l(3, '$ docker ps -a', { on: 4, now: ['4@docker'], wait: '@docker' }) + T.l(4, 'CONTAINER ID   IMAGE   STATUS   PORTS   NAMES', { on: 4, now: ['4@nothing'], wait: '@shows' });
    s += k.box17(0, RX, 96, RW, 236, '3.13', { on: 3, off: '4@answer', now: ['3@docker'], wait: '@docker' }, { name: 'Your container' }) + part('<rect class="own" x="' + RX + '" y="96" width="' + RW + '" height="236" rx="12" fill="#fff" fill-opacity=".6" stroke="#A9B9D6" stroke-width="1.800" stroke-dasharray="8 7"/>' + text(RX + RW / 2, 206, 'Nothing stays', { a: 'middle', s: 'font-size:27px;font-weight:700' }) + text(RX + RW / 2, 242, 'Because of --rm', { a: 'middle', s: 'font-size:22px' }), KP({ on: 4, off: 6, now: ['4@nothing'], wait: '@answer' }));
    s += part('<rect class="own" x="' + RX + '" y="96" width="' + RW + '" height="236" rx="12" fill="#fff" fill-opacity=".6" stroke="#A9B9D6" stroke-width="1.800" stroke-dasharray="8 7"/>' + text(RX + RW / 2, 222, 'Your container', { a: 'middle', s: 'font-size:27px;font-weight:650' }), KP({ on: 1, off: '3@docker', now: ['1@container'], wait: '@container' }));
    s += k.duoI('python', 96, 368, 532, 'A Python that you do not have', 'For example 3.13', { on: 2, now: ['2@version'], wait: '@python' }, {}, { on: 2, wait: '@example' }) + k.duoI('server', 652, 368, 532, 'Then the Python of your server', 'With one line of your own code', { on: 5, now: ['5@test'], wait: '@line' }, {}, { on: 5, wait: '@code' });
    s += k.anatomy(330, 530, [['python', 'The image', { on: 2, off: 6, now: ['2@python'], wait: '@python' }, '#3570A3'], [':', '', { on: 2, off: 6, now: [], wait: '@example' }, '#46536C'], ['3.13-slim', 'The version that you want', { on: 2, off: 6, now: ['2@three', '5@python'], wait: '@example' }, '#8A5C86']], { z: 48, gap: 14 }).s;
    // the end: the box of the opening, large, and what to remember
    s += part('<rect class="own" x="' + (RX - 8) + '" y="88" width="' + (RW + 16) + '" height="264" rx="12" fill="#fff" fill-opacity="0"/>' + k.cureD(RX + 63, 92, .97), KP({ on: 6, now: [], wait: 0 }));
    s += part('<rect class="sheet" x="96" y="490" width="1088" height="150" rx="14"/>' + k.known('laptop', 176, 565, 84), KP({ on: 6, now: [], wait: '@fails' })) + part(text(250, 554, 'It fails on your desk,', { s: 'font-size:34px;font-weight:700' }), KP({ on: 6, now: [], wait: '@desk' })) + part(text(250, 600, 'and not on a Saturday.', { s: 'font-size:34px;font-weight:700;fill:#2B6B49' }) + k.shopSign(1050, 502, 168, 'open'), KP({ on: 6, now: [], wait: '@not' }));
    return { s: s, dy: 0 };
  };
})();
