/* Steps 2 and 3: the log of the server ends with a normal line, and the same image stops on the laptop of Daniel too. */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, text = k.text, L = k.when, KP = t.KP, B = t.B, C = k.COL, GOOD = '#3F8F5F', BAD = '#B4553F';
  var each = function (n, f) { var go = {}, i; for (i = 0; i <= n; i++) (function (j) { go[j] = function (mv) { f(j, mv); }; })(i); return go; };

  S[2] = function () {
    k.dir = '~'; k.shell = 'bash';
    var s = '', X = 96, W = 700, RX = 820, RW = 364, y = [284, 322, 360, 398, 436, 530, 578], G = 40;
    s += t.who({ who: 'cu10' }, 132, 192, .92, { on: 0, now: ['1@frank'] }, {}, 0) + k.duo(186, 104, 236, 'Frank', 'No boarding pass', { on: 0, now: ['1@passenger'] }, '#C07F6E');
    s += k.duoI('cloudbird', 444, 104, 352, 'Cloudbird', 'App of a small airline', { on: 1, now: ['1@cloudbird'], wait: '@cloudbird' }, {}, { on: 1, wait: '@airline' });
    s += t.who('Daniel', RX + 38, 192, .92, { on: 2, now: ['2@daniel'], wait: 0 }, {}, 0) + k.duo(RX + 92, 104, RW - 92, 'Daniel', 'Developer', { on: 2, now: ['2@developer'], wait: 0 }, C.BLUE[1]);
    s += part('<g transform="translate(' + X + ' 226)">' + k.rack(1088, 392, '', 'The server') + '</g>' + k.crate(430, 330, 420, 220, 'cloudbird', { sign: 'cloudbird', fs: 34 }), KP({ on: 1, off: '2@opens', now: ['1@app'], wait: '@app' }));
    s += t.term(X, 222, W, 396, 'Terminal: the server', { on: 2, now: [], wait: '@opens' }) + t.cmd(X + 12, y[0], W - 24, k.idle(), { on: 2, off: '2@log', now: [], wait: '@opens' }) + t.cmd(X + 12, y[0], W - 24, '$ docker logs --tail 4 cloudbird', { on: 2, now: ['2@docker'], wait: '@log' });
    s += t.cmd(X + 12, y[1], W - 24, 'GET /pass 200', { on: 2, wait: '@docker+500', now: ['3@first'] }) + t.cmd(X + 12, y[2], W - 24, 'GET /pass 200', { on: 2, wait: '@docker+500', now: ['3@first'] });
    s += '<g id="g2l">' + t.cmd(X + 12, y[3], W - 24, 'Cloudbird listens on port 8080', { on: 2, wait: '@docker+500', now: ['4@listens'] }) + t.cmd(X + 12, y[4], W - 24, 'GET /pass 200', { on: 2, wait: '@docker+500', now: [] }) + '</g>';
    s += part('<g class="own"><rect x="' + (X + 14) + '" y="' + (y[3] - 17) + '" width="' + (W - 28) + '" height="36" rx="7" fill="#5A2A22" stroke="#E08D7A" stroke-width="2" stroke-dasharray="9 7"/></g><text class="own" x="' + (X + 28) + '" y="' + (y[3] + 8) + '" style="font-size:22px;font-weight:650;fill:#FBD9D0">The app stopped here: no error, no warning</text>', KP({ on: 5, now: ['5@stopped'], wait: '@stopped' }));
    s += t.cmd(X + 12, y[5], W - 24, "$ docker inspect -f '{{.RestartCount}}' cloudbird", { on: 6, now: ['6@inspect'], wait: '@asks' }) + t.cmd(X + 12, y[6], W - 24, '14', { on: 6, now: ['6@fourteen'], wait: '@answer' }, 1);
    s += k.duo(RX, 222, RW, '200', 'The number for success', { on: 3, now: ['3@number'], wait: '@two' }, '#7FA487', {}, { on: 3, wait: '@success' });
    s += k.duo(RX, 338, RW, 'Cloudbird listens', 'The first line after a new start', { on: 4, now: ['4@first'], wait: '@listens' }, '#C9A36A', {}, { on: 4, wait: '@first' });
    s += part('<rect class="hl hbad" x="' + (RX - 6) + '" y="448" width="' + (RW + 12) + '" height="176" rx="20"/><rect class="sheet" x="' + RX + '" y="454" width="' + RW + '" height="164" rx="14"/>' + k.known('restart', RX + 74, 536, 92, { c: BAD }) + text(RX + 142, 492, 'Restarts', { s: 'font-size:26px;font-weight:650' }) + '<text class="own" x="' + (RX + 140) + '" y="600" style="font-size:80px;font-weight:700;fill:#8E3A26">14</text>', KP({ on: 6, now: ['6@fourteen'], wait: '@answer' }));
    var go = each(6, function (n, mv) { var u = mv && n === 5 ? L(5, '@stopped', 0) : 0; k.fly('g2l', mv && n === 5, n < 5 ? [[0, [0, 0], 1]] : u ? [[0, [0, 0], 1], [Math.max(0, u - 460), [0, 0], 1, 'cubic-bezier(.45,0,.2,1)'], [u, [0, G], 1]] : [[0, [0, G], 1]]); });
    var r = { s: s, dy: 0, go: go }; k.shell = 'zsh'; return r;
  };

  S[3] = function () {
    k.dir = 'cloudbird'; k.shell = 'zsh';
    var s = '', X = 96, W = 640, RX = 764, RW = 420, y = function (i) { return 170 + i * 38; }, a = function (o) { return Object.assign({ off: 6 }, o); };
    s += t.term(X, 104, W, 332, 'Daniel’s terminal', { on: 0, now: [] });
    s += t.typ('c3a', X + 12, y(0), W - 24, '$ docker run -d --name cloudbird \\', a({ on: 1, now: ['1@starts'], wait: 0 }), 200, 42);
    s += t.typ('c3b', X + 12, y(1), W - 24, '    -m 512m --memory-swap 512m \\', a({ on: 1, now: ['2@option', '3@option'], wait: 1600 }), 1620, 42) + t.typ('c3c', X + 12, y(2), W - 24, '    -p 8080:8080 cloudbird:2.0', a({ on: 1, now: [], wait: 2820 }), 2840, 42) + t.cmd(X + 12, y(3), W - 24, '9e6cce8441e9...', a({ on: 2, wait: 0, now: [] }));
    s += k.ring(X + 24 + 48, y(1) - 14, 84, 28, 5, { on: 2, off: 3, wait: '@m' }) + k.ring(X + 24 + 144, y(1) - 14, 216, 28, 5, { on: 3, off: 4, wait: '@swap' });
    s += t.cmd(X + 12, y(4), W - 24, '$ ./load.sh 300', a({ on: 4, now: ['4@script'], wait: '@script' })) + t.cmd(X + 12, y(5), W - 24, '248 got no answer', a({ on: 5, now: ['5@nobody'], wait: '@nobody' }), 1) + t.cmd(X + 12, y(6), W - 24, '52 passes arrived', a({ on: 5, now: ['5@fifty'], wait: 0 }));
    s += t.cmd(X + 12, y(0), W - 24, '$ docker ps -a', { on: 6, now: ['6@lists'], wait: 0 }) + t.cmd(X + 12, y(1), W - 24, 'cloudbird   Exited (137)', { on: 6, now: ['6@exited'], wait: '@container' }, 1);
    s += t.cmd(X + 12, y(3), W - 24, '$ docker logs --tail 2 cloudbird', { on: 7, now: ['7@log'], wait: 0 }) + t.cmd(X + 12, y(4), W - 24, 'GET /pass 200', { on: 7, wait: '@log+200', now: ['7@normal'] }) + t.cmd(X + 12, y(5), W - 24, 'GET /pass 200', { on: 7, wait: '@log+200', now: ['7@normal'] });
    // below the terminal
    s += t.who('Daniel', X + 46, 562, 1.1, { on: 0, off: 6, now: ['1@daniel'] }, {}, 0) + k.duoI('whale', X + 112, 482, W - 112, 'cloudbird:2.0', 'The same image as on the server', { on: 1, off: 6, now: ['1@image'], wait: '@image' });
    s += k.exit(X + 88, 526, 137, { on: 6, now: ['6@number', '6@hundred'], wait: '@number' }, { z: 104, cap: 'exit code' }) + k.duo(X + 200, 482, W - 200, 'What is this number?', 'Docker says it, the log does not', { on: 6, now: [], wait: '@number' }, '#C07F6E', {}, { on: 7, wait: '@again' });
    // at the right: the two options, then the 300 phones
    s += k.duo(RX, 104, RW, '-m 512m', 'The same limit as on the server', { on: 2, off: 4, now: ['2@limit'], wait: '@gives' }, C.BLUE[1], {}, { on: 2, off: 4, wait: '@same' });
    s += part('<g class="own">' + k.crate(RX + 60, 236, 300, 150, '512 MB', { fs: 34 }) + '</g>', KP({ on: 2, off: 4, now: ['2@five'], wait: '@five' }));
    s += k.duo(RX, 410, RW, '--memory-swap 512m', 'No extra room on the disk', { on: 3, off: 4, now: ['3@swap'], wait: '@swap' }, C.BLUE[1], {}, { on: 3, off: 4, wait: '@no' }) + part('<g class="own" opacity=".95">' + k.known('disk', RX + 210, 574, 92, { c: '#9AA5B8' }) + '</g>' + k.xmark(RX + 256, 536), KP({ on: 3, off: 4, now: [], wait: '@disk' }));
    s += part('<rect class="hl" x="' + (RX - 7) + '" y="97" width="' + (RW + 14) + '" height="528" rx="20"/><rect class="sheet" x="' + RX + '" y="104" width="' + RW + '" height="514" rx="14"/>' + text(RX + 24, 146, '300 boarding passes', { s: 'font-size:26px;font-weight:650' }), KP({ on: 4, now: ['4@three'], wait: '@asks' })) + t.txt(RX + 24, 178, 'Eight at the same time', { on: 4, wait: '@eight', off: 5 }, { c: 'k' });
    s += k.phones30(RX + 22, 200, 20, 300, 18.9, 23.4, '#BBD0F0', '#7FA3DB', { on: 4, off: 5, wait: '@boarding' }) + k.phones30(RX + 22, 200, 20, 300, 18.9, 23.4, '#8CCBA8', GOOD, { on: 5, wait: 0 }, 0, 52) + k.phones30(RX + 22, 200, 20, 300, 18.9, 23.4, '#BBD0F0', '#7FA3DB', { on: 5, off: '5@nobody', wait: 0 }, 52, 300) + k.phones30(RX + 22, 200, 20, 300, 18.9, 23.4, '#F0B7A8', BAD, { on: 5, wait: '@nobody' }, 52, 300);
    s += t.txt(RX + 18, 594, '52 arrived', { on: 5, now: ['5@fifty'], wait: 0 }, { s: 'font-size:26px;font-weight:700;fill:#3F7A54' }) + t.txt(RX + RW - 44, 594, '248 got no answer', { on: 5, now: ['5@nobody'], wait: '@nobody' }, { a: 'end', s: 'font-size:26px;font-weight:700;fill:#8E3A26' });
    return k.typed({ s: s, dy: 0 }, 7);
  };
})();
