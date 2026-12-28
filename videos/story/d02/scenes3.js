/* Steps 11 to 15: the package manager, one check for each tool, the container and its engine, a check that starts one, and the first project. */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, text = k.text, L = k.when, KP = t.KP, B = t.B, NAVY = k.NAVY, C = k.COL, E = 'cubic-bezier(.45,0,.2,1)', RED = '#B4553F', OK = '#3F8F5F', BLUE = '#2F6FD8', SAND = '#C98A2B', BREW = k.BREW;
  var badS = { s: 'font-weight:650;fill:#8E3A26' }, okS = { s: 'font-weight:650;fill:#2F7D55' }, big = { s: 'font-size:28px;font-weight:650' };

  // step 11: five websites, one package manager, one folder of links
  S[11] = function () {
    var s = '', N = ['git', 'python', 'gh', 'kind', 'docker'], OFF = '2@package', T = k.tt(96, 226, 1088, 112, 'Terminal', { on: 4, now: [], wait: 0 }, 78, 38);
    N.forEach(function (n, i) { var x = 96 + i * 222, q = k.T2[n], o = { on: 1, off: OFF, now: ['1@each'], wait: L(1, '@each', 0) + i * 140 };
      s += t.win(x, 170, 200, 250, q[1], 'browser', o) + part(k.known(q[0], x + 100, 280, 76) + '<g class="own"><rect x="' + (x + 24) + '" y="350" width="152" height="46" rx="12" fill="' + k.twoTone(BLUE) + '"/><text x="' + (x + 100) + '" y="381" text-anchor="middle" style="font-size:23px;font-weight:650;fill:#fff">Download</text></g>', KP({ on: 1, off: OFF, now: [], wait: o.wait }));
      s += part(k.known('restart', x + 40, 480, 44, { c: '#B4553F' }) + text(x + 74, 488, 'By hand', badS), KP({ on: 1, off: OFF, now: [], wait: L(1, '@update', 0) + i * 160 })); });
    s += t.txt(640, 580, 'Five pages, and five updates each time', { on: 1, off: OFF, wait: '@hand' }, { a: 'middle', s: 'font-size:28px;font-weight:650' });
    s += k.duoI('homebrew', 96, 108, 392, 'A package manager', 'One program for all tools', { on: 2, off: '3@homebrew', now: ['2@manager'], wait: '@package' }) + k.duoI('homebrew', 96, 108, 392, 'Homebrew', 'Its command is brew', { on: 3, now: ['3@homebrew'], wait: '@homebrew' }, {}, { on: 3, wait: '@brew' });
    [['Gets a tool', '@gets'], ['Puts it there', '@puts'], ['Updates it', '@updates']].forEach(function (q, i) { s += t.duoS(q[0], [506, 724, 978][i], 124, [210, 246, 206][i], { on: 2, now: ['2' + q[1]], wait: q[1] }, 'ok'); });
    s += part('<g class="own"><path d="M640,400 V452 M186,480 V462 q0,-10 10,-10 H1084 q10,0 10,10 V480 M413,480 V452 M867,480 V452 M640,452 V480" fill="none" stroke="#A9B9D6" stroke-width="4" stroke-linecap="round"/></g>' + k.known('homebrew', 640, 326, 128), KP({ on: 2, off: 4, now: ['3@brew'], wait: '@package' })) + N.map(function (n, i) { return k.toolC(96 + i * 227, 486, 180, n, { on: 2, off: 4, now: [], wait: L(2, '@gets', 0) + i * 120 }); }).join('');
    s += T.s + T.cmd(0, '$ brew install git gh kind python@3.14', { on: 4, now: ['4@line', '4@brew'], wait: 0 });
    // a folder for each tool, and the links
    var D = [['git', 'Cellar/git/2.56.0'], ['gh', 'Cellar/gh/2.105.0'], ['kind', 'Cellar/kind/0.33.0'], ['python3.14', 'Cellar/python@3.14/3.14.7']], SG = ['git', 'github', 'cluster', 'python'], y = function (i) { return 432 + i * 57; };
    s += t.txt(98, 386, 'A folder for each tool', { on: 5, wait: '@folder' }, B);
    D.forEach(function (q, i) { s += k.prow(96, y(i), 470, 0, q[1], { on: 5, now: ['5@version'], wait: L(5, '@folder', 0) + i * 200 }, { h: 50 }) + part('<rect class="own" x="96" y="' + (y(i) - 25) + '" width="470" height="50" rx="10" fill="none" stroke="#A9B9D6" stroke-width="1.600"/>' + k.known(SG[i], 536, y(i), 34), KP({ on: 5, now: [], wait: L(5, '@folder', 0) + i * 200 })); });
    s += k.folder(760, 362, 424, 274, BREW, { on: 6, now: ['6@shared', '7@one'], wait: '@link' });
    D.forEach(function (q, i) { s += k.file(784, y(i) - 24, q[0], { on: 6, now: ['6@link'], wait: L(6, '@link', 0) + 200 + i * 220 }, { w: 376, icon: SG[i] }).s + part(text(1140, y(i) + 9, 'link', { a: 'end', c: 'k', s: 'font-size:22px' }), KP({ on: 6, now: [], wait: L(6, '@link', 0) + 200 + i * 220 })) + t.ar('M776,' + (y(i) + 2) + ' H592', [578, y(i) + 2], { on: 6, now: [], wait: L(6, '@link', 0) + 300 + i * 220 }, NAVY, { a: 180, w: 3, k: 1.2 }); });
    s += part('<g class="own"><rect x="1036" y="350" width="152" height="42" rx="13" fill="' + k.twoTone(OK) + '"/></g><text x="1112" y="378" text-anchor="middle" style="font-size:22px;font-weight:700;fill:#fff">On the PATH</text>', KP({ on: 7, now: [], wait: '@path' }));
    return { s: s, dy: 6 };
  };

  // the check list with its five rows. done: how many have their number already
  var LIST = ['gh', 'git', 'python', 'kind', 'docker'];
  // step 12: one tool after the other answers
  S[12] = function () {
    var s = '', X = 96, W = 470, y = function (i) { return 212 + i * 74; }, X2 = 598, W2 = 586, T = k.tt(X2, 112, W2, 176, 'Terminal', { on: 0 }, 80, 44), w = [0, '2@answers', '3@answers', '4@answers'];
    s += t.paper(X, 112, W, 470, 'The check list', '#8DA3C4', { on: 0, now: ['1@asks'] });
    LIST.forEach(function (n, i) { var q = String(w[i] || '').split('@'); s += k.chk(X + 16, y(i), W - 32, n, { on: 0, now: i && i < 4 ? [i + 1 + '@' + ['', 'git', 'python', 'kind'][i]] : [] }, i === 0 ? { on: 0 } : i < 4 ? { on: +q[0], wait: '@' + q[1] } : 0, { h: 66 }); });
    s += T.s + T.idle(0, { on: 0, off: '2@asks' });
    [['$ git --version', 'git version 2.56.0', 'git', 'git', 'Keeps the history of the code', '@keeps'], ['$ python3.14 --version', 'Python 3.14.7', 'python', 'Python', 'The language of her first app', '@language'], ['$ kind --version', 'kind version 0.33.0', 'cluster', 'kind', 'One laptop, a group of servers', '@lets']].forEach(function (q, i) { var n = i + 2, end = i < 2 ? (n + 1) + '@asks' : 99;
      s += T.cmd(0, q[0], { on: n, off: end, now: [n + '@asks'], wait: '@asks' }) + T.out(1, q[1], { on: n, off: end, now: [n + '@answers'], wait: '@answers' });
      s += k.card(X2, 320, W2, 150, k.known(q[2], X2 + 78, 395, 84) + text(X2 + 142, 384, q[3], { s: 'font-size:30px;font-weight:700' }) + text(X2 + 142, 424, q[4], { c: 'k', s: 'font-size:26px' }), { on: n, off: i < 2 ? end : 5, now: [n + q[5]], wait: '@asks' }); });
    s += t.duoS('The shell finds the tool', X2, 320, W2, { on: 5, now: ['5@finds'], wait: '@finds' }, 'ok', 68) + t.duoS('The tool can start', X2, 406, W2, { on: 5, now: ['5@start'], wait: '@start' }, 'ok', 68);
    s += k.card(X2, 500, W2, 82, k.known('python', X2 + 50, 541, 48, { c: SAND }) + text(X2 + 88, 550, 'Python 3.9.6, from Apple', { s: 'font-size:25px;font-weight:650' }) + text(X2 + W2 - 24, 550, 'Too old', { a: 'end', s: 'font-size:25px;font-weight:650;fill:#8A5A12' }), { on: 6, now: ['6@old'], wait: '@old' });
    return { s: s, dy: 14 };
  };

  // step 13: a container in the laptop, a second one, and the small Linux computer around them
  S[13] = function () {
    var s = '', X = 118, Y = 108, W = 720, H = 432, mac = '<rect class="own" x="' + (X + 4) + '" y="' + (Y + 4) + '" width="' + (W - 8) + '" height="' + (H - 8) + '" rx="8" fill="#F4F7FC"/>';
    s += t.laptop(X, Y, W, { on: 0, now: ['4@laptop', '5@mac'] }, mac + text(X + 28, Y + 44, 'Laptop of Mia', B));
    [['browser', 'Browser'], ['source', 'Editor'], ['git', 'git']].forEach(function (q, i) { s += part('<rect class="hl" x="' + (X + 20) + '" y="' + (Y + 64 + i * 72) + '" width="180" height="64" rx="14"/>' + k.known(q[0], X + 50, Y + 96 + i * 72, 44) + text(X + 82, Y + 104 + i * 72, q[1], { s: 'font-weight:600' }), KP({ on: 0, now: ['3@other'] })); });
    // the small Linux computer
    s += part('<rect class="hl" x="' + (X + 222) + '" y="' + (Y + 18) + '" width="480" height="396" rx="22"/><g class="own"><rect x="' + (X + 228) + '" y="' + (Y + 24) + '" width="468" height="384" rx="17" fill="#E9EEF7" stroke="#5F6F8C" stroke-width="2.600"/></g>' + k.known('linux', X + 262, Y + 58, 42) + text(X + 292, Y + 66, 'Small Linux computer', B), KP({ on: 5, now: ['5@linux#2'], wait: '@small' }));
    s += part(k.crate(X + 250, Y + 100, 424, 140, 'Redis', { sign: 'redis', fs: 30 }), KP({ on: 2, now: ['2@container'], wait: '@container' })) + part('<rect class="own" x="' + (X + 240) + '" y="' + (Y + 90) + '" width="444" height="160" rx="16" fill="none" stroke="' + BLUE + '" stroke-width="3" stroke-dasharray="9 8"/>', KP({ on: 3, off: '4@so', now: [], wait: '@apart' }));
    s += part(k.crate(X + 250, Y + 258, 424, 132, 'Another program', { fs: 26, c: '#5F7FA8' }), KP({ on: 3, now: [], wait: '@own' }));
    // the command docker, outside of the Linux computer
    s += part('<g class="own"><rect x="' + (X + 22) + '" y="' + (Y + 296) + '" width="176" height="62" rx="11" fill="#15171A"/></g>' + k.known('docker', X + 54, Y + 327, 38) + '<text class="mono" x="' + (X + 82) + '" y="' + (Y + 334) + '" style="font-size:22px;fill:#E9EBEE">docker</text>', KP({ on: 6, now: ['6@command'], wait: '@command' })) + text(0, 0, '') + t.ar('M' + (X + 202) + ',' + (Y + 327) + ' H' + (X + 222), 0, { on: 99 }) + k.dot('p13', '#1D63ED');
    s += part('<g class="own"><path d="M' + (X + 200) + ',' + (Y + 327) + ' H' + (X + 226) + '" stroke="' + NAVY + '" stroke-width="4" stroke-linecap="round"/></g>', KP({ on: 6, now: [], wait: '@orders' }));
    // the explanations
    var RX = 884, RW = 300;
    s += part(k.known('docker', RX + 150, 176, 92) + text(RX + 150, 262, 'Docker', { a: 'middle', s: 'font-size:32px;font-weight:700' }) + text(RX + 150, 300, 'The fifth tool', { a: 'middle', c: 'k' }), KP({ on: 1, off: '2@container', now: ['1@docker'], wait: '@fifth' })) + k.card(RX, 340, RW, 104, text(RX + 22, 382, 'A better check', { s: 'font-size:26px;font-weight:650' }) + text(RX + 22, 418, 'A version is not enough', { c: 'k' }), { on: 1, off: '2@container', now: ['1@better'], wait: '@better' });
    s += t.paper(RX, 112, RW, 236, 'In a container', '#8DA3C4', { on: 2, off: 5, now: ['2@packed'], wait: '@container' }) + [['redis', 'The program', '@program'], ['package', 'What it needs', '@needs'], ['document', 'Its own files', '@needs+400']].map(function (q, i) { return part(k.known(q[0], RX + 44, 204 + i * 50, 36) + text(RX + 74, 212 + i * 50, q[1], { s: 'font-weight:600' }), KP({ on: 2, off: 5, now: i === 2 ? ['3@files'] : [], wait: q[2] })); }).join('');
    s += k.card(RX, 384, RW, 104, text(RX + 22, 426, 'Redis, a database', { s: 'font-size:26px;font-weight:650' }) + text(RX + 22, 462, 'Mia did not install it', { c: 'k' }), { on: 4, off: 5, now: ['4@not'], wait: '@not' }) + k.card(RX, 384, RW, 104, text(RX + 22, 426, 'Apart', { s: 'font-size:26px;font-weight:650' }) + text(RX + 22, 462, 'From other programs', { c: 'k' }), { on: 3, off: '4@so', now: ['3@apart'], wait: '@apart' });
    s += k.card(RX, 112, RW, 176, k.known('linux', RX + 52, 164, 56) + text(RX + 92, 174, 'Linux inside', { s: 'font-size:26px;font-weight:650' }) + text(RX + 24, 228, 'Containers need Linux,', { c: 'k' }) + text(RX + 24, 262, 'and a Mac is not Linux', { c: 'k' }), { on: 5, now: ['5@containers'], wait: '@need' });
    s += k.card(RX, 312, RW, 104, text(RX + 22, 354, 'The engine', { s: 'font-size:26px;font-weight:650' }) + text(RX + 22, 390, 'It runs the containers', { c: 'k' }), { on: 6, now: ['6@engine'], wait: '@engine' }) + k.card(RX, 440, RW, 104, text(RX + 22, 482, 'The command', { s: 'font-size:26px;font-weight:650' }) + text(RX + 22, 518, 'It only sends orders', { c: 'k' }), { on: 6, now: ['6@orders'], wait: '@command' });
    s += part('<g class="own"><rect x="' + (X + 558) + '" y="' + (Y + 38) + '" width="118" height="42" rx="12" fill="' + k.twoTone(NAVY) + '"/></g><text x="' + (X + 617) + '" y="' + (Y + 67) + '" text-anchor="middle" style="font-size:24px;font-weight:650;fill:#fff">Engine</text>', KP({ on: 6, now: [], wait: '@engine' }));
    return { s: s, dy: 14, go: k.each(6, function (n, mv) { k.along('p13', 'M' + (X + 186) + ',' + (Y + 327) + ' H' + (X + 330), mv && n === 6, L(6, n === 6 ? '@orders' : 0, 0), 900); }) };
  };

  // step 14: the version answers, but the engine is off
  S[14] = function () {
    var s = '', T = k.tt(96, 292, 700, 344, 'Terminal', { on: 0 }, 78, 38), IDS = 5;
    s += k.duoI('docker', 96, 128, 330, 'docker', 'The command', { on: 0, now: ['1@first', '2@version'] }) + part('<circle class="own" cx="418" cy="134" r="18" fill="#fff"/><g transform="translate(418 134) scale(1.150)">' + k.tick(0, 0) + '</g>', KP({ on: 2, now: [], wait: '@number' }));
    var eng = function (on) { return '<rect class="hl" x="678" y="98" width="512" height="154" rx="22"/><g class="own"><rect x="684" y="104" width="500" height="142" rx="16" fill="' + (on ? '#E9EEF7' : '#3A4255') + '" stroke="' + (on ? '#5F6F8C' : '#2B313D') + '" stroke-width="2.400"/><circle cx="1156" cy="132" r="9" fill="' + (on ? '#3FB06A' : '#7C879C') + '"/></g>' + k.known('linux', 720, 140, 42, on ? 0 : { c: '#6B7488' }) + text(752, 148, 'The engine', { s: 'font-size:26px;font-weight:650;fill:' + (on ? '#1F2A44' : '#D9DFEA') }) + text(1138, 140, on ? 'On' : 'Off', { a: 'end', s: 'font-weight:650;fill:' + (on ? '#2F7D55' : '#D9DFEA') }); };
    s += part(eng(0), KP({ on: 0, off: '4@engine', now: ['3@engine'] })) + part(eng(1), KP({ on: 4, now: ['4@engine'], wait: '@engine' }));
    s += part('<g class="own"><path d="M430,175 H680" stroke="' + NAVY + '" stroke-width="4" stroke-linecap="round" stroke-dasharray="2 11"/></g>', KP({ on: 0, now: [] })) + part('<circle class="own" cx="555" cy="175" r="24" fill="#fff"/><g transform="translate(555 175) scale(1.600)">' + k.xmark(0, 0) + '</g>' + text(555, 224, 'No connection', { a: 'middle', s: 'font-weight:650;fill:#8E3A26' }), KP({ on: 3, off: '4@engine', now: [], wait: '@cannot' })) + k.dot('p14', '#1D63ED');
    s += part(k.crate(752, 168, 396, 68, 'Redis', { sign: 'redis', fs: 26 }), KP({ on: 5, off: 7, now: ['5@redis'], wait: '@redis' }));
    var DR = ['$ docker run --rm redis:8.10.3 \\', '    redis-server --version'];
    s += T.s + T.idle(0, { on: 0, off: '2@asks' }) + T.cmd(0, '$ docker --version', { on: 2, now: ['2@asks'], wait: '@asks' }) + T.out(1, 'Docker version 29.5.3, build d1c06ef', { on: 2, now: ['2@number'], wait: '@number' }) + T.idle(2, { on: 2, off: '3@starts', wait: '@number' });
    s += T.cmd(2, DR[0], { on: 3, off: '5@runs', now: ['3@starts'], wait: '@starts' }) + T.cmd(3, DR[1], { on: 3, off: '5@runs', now: ['3@starts'], wait: '@starts' }) + T.out(4, 'failed to connect to the docker API', { on: 3, off: '5@runs', now: ['3@cannot'], wait: '@cannot' }, 1) + T.idle(5, { on: 3, off: '5@runs', wait: '@cannot' });
    s += T.cmd(2, DR[0], { on: 5, now: ['5@line', '7@job'], wait: '@runs' }) + T.cmd(3, DR[1], { on: 5, now: ['5@line', '7@job'], wait: '@runs' }) + T.out(4, 'Starting Redis Server', { on: 5, now: ['5@starts'], wait: '@container' }) + T.out(5, 'Redis server v=8.10.3', { on: 6, now: ['6@answer', '6@version'], wait: '@answer' });
    // the app, and the last row of the check list
    s += t.win(824, 292, 360, 200, 'Docker Desktop', 'docker', { on: 4, now: ['4@app'], wait: '@opens' }) + part('<g class="own"><rect x="848" y="366" width="312" height="100" rx="12" fill="#E9F6EE" stroke="#7FB59B" stroke-width="1.600"/><circle cx="888" cy="416" r="12" fill="#3FB06A"/></g>' + text(916, 425, 'Engine running', { s: 'font-size:26px;font-weight:650;fill:#1F5B3E' }), KP({ on: 4, now: [], wait: '@engine' }));
    s += t.win(824, 292, 360, 200, 'Mia asks', 'shell', { on: 1, off: '4@opens', now: [], wait: '@asks' }) + part(k.known('docker', 882, 392, 56) + text(924, 401, 'The command', B) + k.tick(1150, 393), KP({ on: 1, off: '4@opens', now: ['1@first'], wait: '@first' })) + part(k.known('linux', 882, 454, 48) + text(924, 462, 'The engine: not asked', badS), KP({ on: 2, off: '4@opens', now: [], wait: '@looks' }));
    s += k.card(824, 518, 360, 118, '', { on: 0, now: [] }) + k.chk(832, 577, 344, 'docker', { on: 0, now: ['7@tool'] }, { on: 6, wait: '@version' }, { vw: 110 });
    return { s: s, dy: 6, go: k.each(7, function (n, mv) { k.along('p14', 'M436,175 H672', mv && n === 5, L(5, n === 5 ? '@runs' : 0, 0), 900); }) };
  };

  // step 15: a folder and its five files
  S[15] = function () {
    var s = '', X = 660, W = 524, T = k.tt(96, 214, 534, 422, 'Terminal', { on: 0 }, 76, 38), H = { dir: 'hello-devops' }, FI = ['.gitignore', 'app.py', 'requirements-dev.txt', 'requirements.txt', 'test_app.py'];
    LIST.forEach(function (n, i) { s += k.toolS(96 + i * 108, 112, 100, n, { on: 0, now: ['1@five'] }); });
    s += T.s + T.idle(0, { on: 0, off: '2@makes' }) + T.cmd(0, '$ mkdir hello-devops', { on: 2, now: ['2@makes'], wait: '@makes' }) + T.cmd(1, '$ cd hello-devops', { on: 2, now: ['2@goes'], wait: '@goes' }) + T.idle(2, { on: 2, off: '6@last', wait: '@goes+400' }, H);
    s += T.cmd(2, '$ ls -A', { on: 6, now: [], wait: '@last' }, H); FI.forEach(function (q, i) { s += T.out(3 + i, q, { on: 6, now: i ? [] : ['6@file'], wait: '@last+' + (200 + i * 60) }); });
    s += k.duoI('python', X, 212, W, 'hello-devops', 'A small web app, in Python', { on: 1, off: '2@folder', now: ['1@project'], wait: '@hello' });
    s += k.folder(X, 104, W, 532, 'hello-devops', { on: 2, now: ['2@folder'], wait: '@folder' });
    var R = [['app.py', 'python', 'The app itself', 3, '@app'], ['test_app.py', 'test', 'Three tests: they check the app', 4, '@three'], ['requirements.txt', 'package', 'The app needs flask==3.1.*', 5, '@name'], ['requirements-dev.txt', 'package', 'The tests need pytest==9.*', 5, '@tests'], ['.gitignore', 'git', 'Git must not keep: .venv/', 6, '@git']];
    R.forEach(function (q, i) { var y = 162 + i * 93, w = L(3, '@five', 0) + i * 180;
      s += part('<rect class="hl" x="' + (X + 14) + '" y="' + (y - 4) + '" width="' + (W - 28) + '" height="92" rx="15"/><rect class="sheet" x="' + (X + 20) + '" y="' + y + '" width="' + (W - 40) + '" height="84" rx="11"/>' + k.known(q[1], X + 60, y + 42, 50) + k.mono2(X + 100, y + 35, q[0], 22, '#1F2A44'), KP({ on: 3, now: [q[3] + q[4]].concat(i === 3 || i === 2 ? ['5@two'] : i === 0 ? ['3@first'] : i === 1 ? ['4@second'] : ['6@last']), wait: w })) + t.txt(X + 100, y + 68, q[2], { on: q[3], wait: q[4] }, { c: 'k' }); });
    [0, 1, 2].forEach(function (i) { s += part('<circle class="own" cx="' + (X + 400 + i * 36) + '" cy="279" r="13" fill="none" stroke="#4F8A6A" stroke-width="2.600"/>', KP({ on: 4, now: [], wait: L(4, '@three', 0) + i * 160 })); });
    return { s: s, dy: 6 };
  };
})();
