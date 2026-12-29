/* Steps 12 to 14: the dry run, the start, the first session */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, text = k.text, L = k.when, KP = t.KP, I = k.ident, d = k.d14, X = d.TX, OK = d.OK, BAD = d.BAD, T26 = d.T26, E = 'cubic-bezier(.45,0,.2,1)', C = 108, W = 1088;
  var FOUR = ['1. app files: s3://practice-desk-app-' + X.account + '/app/', '2. role: practice-desk-server', '3. security group: ' + X.group, '4. dry run: the start is allowed'];
  d.FOUR = FOUR;

  S[12] = function () {
    k.dir = d.DIR; k.shell = 'zsh'; var s = '', y = function (i) { return 168 + i * 34; }, Y = 370, H = 256;
    s += t.term(96, 100, W, 226, 'Terminal', { on: 0, now: [] }) + t.cmd(C, y(0), W - 24, '$ ', { on: 0, off: '2@starts', now: [] }) + t.cmd(C, y(0), W - 24, '$ ./server-up.sh test', { on: 2, now: ['2@test'], wait: '@starts' });
    [[3, '@files'], [3, '@role'], [3, '@group'], [4, '@last']].forEach(function (q, i) { s += t.cmd(C, y(i + 1), W - 24, i === 3 ? d.GR(FOUR[3]) : FOUR[i], { on: q[0], off: i === 3 ? 6 : 0, now: i === 3 ? ['4@dry', '5@yes'] : [q[0] + q[1]], wait: q[1] }); });
    // the parts on their places
    var P = [[96, 214, 'The app files', 'bucket'], [330, 214, 'The role', 'role']];
    s += P.map(function (p, i) { return d.dash(p[0], Y, p[1], H, { on: 1, off: i ? '3@role' : '3@files', now: [], wait: '@parts' }, p[2]) + d.card(p[0], Y, p[1], H, { on: 3, off: 6, now: [], wait: i ? '@role' : '@files' }, k.known(p[3], p[0] + p[1] / 2, Y + 104, 96) + text(p[0] + p[1] / 2, Y + 204, p[2], { a: 'middle', s: 'font-size:23px;font-weight:650' })); }).join('');
    s += d.wall(570, Y, 330, H, { on: 3, now: ['3@group'], wait: '@group' }) + d.dash(606, Y + 50, 258, 164, { on: 1, now: ['2@no', '5@nothing'], wait: '@together' }, 'no server yet');
    s += I.gate(944, Y, 240, H, { on: 4, now: ['4@aws'], wait: '@asks' }, {}) + '<g id="q12">' + part(d.paper(966, Y + 90, 196, 84, '#2F74DA') + text(1064, Y + 128, 'May I start', { a: 'middle', s: 'font-size:22px;font-weight:650' }) + text(1064, Y + 158, 'this server?', { a: 'middle', s: 'font-size:22px;font-weight:650' }), KP({ on: 4, now: [], wait: '@may' })) + '</g>' + I.lamp(1064, Y + 214, 1, { on: 5, off: 6, wait: '@yes' }) + I.lamp(1064, Y + 214, 0, { on: 6, wait: '@missing' });
    s += k.duoI('role', 96, Y + 16, 448, 'If a right is missing', 'AWS refuses the start', { on: 6, now: [], wait: '@right' }, '#C07F6E') + k.duoI('cost', 96, Y + 142, 448, 'Nothing to pay', 'no server started', { on: 6, now: [], wait: '@pays' }, '#7FB59B');
    return { s: s, dy: 0, go: d.each(6, function (n, mv) { var F = [-330, 0]; if (n === 4 && mv) { var u = L(4, '@may', 0); k.fly('q12', mv, [[0, F, 0], [u, F, 0], [u + 100, F, 1, E], [u + 1000, [0, 0], 1]]); } else k.fly('q12', false, [[0, [0, 0], 1]]); }) };
  };

  S[13] = function () {
    k.dir = d.DIR; k.shell = 'zsh'; var s = '', y = function (i) { return 164 + i * 32; }, Y = 446, H = 190;
    s += t.term(96, 100, W, 322, 'Terminal', { on: 0, now: [] }) + t.cmd(C, y(0), W - 24, '$ ', { on: 0, off: 1, now: [] }) + t.typ('t13', C, y(0), W - 24, '$ ./server-up.sh', { on: 1, now: ['1@emma'], wait: 0 }, L(1, '@types', 0), 90);
    FOUR.forEach(function (q, i) { s += t.cmd(C, y(i + 1), W - 24, q, { on: 2, now: [], wait: L(2, '@first', 0) + i * 160 }); });
    s += t.cmd(C, y(5), W - 24, d.GR('5. server: ' + X.id + ' is running'), { on: 2, now: ['2@server'], wait: '@fifth' }) + t.cmd(C, y(6), W - 24, 'export INSTANCE_ID=' + X.id, { on: 2, now: [], wait: '@runs' }) + d.mark(C + 8 + 11 * 12, y(5), 19 * 12 + 8, { on: 3, off: 4, wait: '@number' }, '#7CC4F2') + t.cmd(C, y(7), W - 24, '$ export INSTANCE_ID=' + X.id, { on: 3, now: ['3@copies'], wait: '@copies' });
    s += d.dash(96, Y, 520, H, { on: 0, off: '2@runs', now: [] }, 'no server yet') + d.srv(96, Y, 520, H, 'practice-desk-server', { on: 2, now: ['2@runs'], wait: '@runs' }) + t.txt(356, Y + 110, 't4g.micro, Ubuntu 24.04', { on: 2, off: 4, wait: '@runs' }, { a: 'middle', s: T26 }) + t.txt(126, Y + 80, 'AWS says', { on: 4, wait: '@running' }, { c: 'k', s: 'font-size:22px' }) + d.pill(290, Y + 73, X.running, 'ok', { on: 4, now: ['4@running'], wait: '@running' }) + t.txt(370, Y + 80, 'the computer is on', { on: 4, wait: '@computer' }, { s: 'font-size:22px;font-weight:600' });
    s += t.txt(126, Y + 144, 'The app', { on: 6, wait: '@app' }, { c: 'k', s: 'font-size:22px' }) + d.pill(316, Y + 137, 'no answer yet', '', { on: 6, now: [], wait: '@no' });
    [0, 1, 2, 3].forEach(function (i) { s += part(d.script(650, Y, 260, H, 5, -1, i), KP({ on: 5, off: i < 3 ? '5@' + ['needs', 'minutes', 'all'][i] : '6@stops', wait: i ? '@' + ['needs', 'minutes', 'all'][i - 1] : '@script' })); });
    s += part(d.script(650, Y, 260, H, 5, 3, 3), KP({ on: 6, wait: '@stops' })) + part(I.clock(1050, Y + 66, 52) + text(1050, Y + 164, X.firstStart, { a: 'middle', s: T26 }), KP({ on: 5, now: [], wait: '@minutes' }));
    return k.typed({ s: s, dy: 0 }, 6);
  };

  // the way of step 9 in a lane: the laptop, Session Manager, the server in its wall. o: { join, agent, wall, srv, lap, a1, a2 } = the options of each part
  d.lane = function (y, h, o) {
    var cy = y + h * .42, s = '', a = o.all || { on: 0, now: [] };
    s += d.srv(832, y + 34, 304, h - 68, 'New server', o.srv || a) + d.wall(796, y, 388, h, o.wall || a) + d.lap(112, cy - 62, 176, o.lap || a, o.inner || k.known('shell', 200, cy - 10, 60));
    s += part('<g class="own">' + I.R(476, y, 200, h * .76, 18, '#E8EEF8', '#8DA3C4', 2.2) + '</g>' + k.known('cloud', 504, y + 26, 32) + text(526, y + 34, 'AWS', { s: 'font-size:21px;font-weight:650' }), KP(Object.assign({}, o.sm || a, { now: [] }))) + d.sm(576, cy, 72, o.sm || a, { fs: 21 });
    s += t.ar('M850,' + cy + ' H690', [678, cy], o.a1 || a, OK, { a: 180, w: 6 }) + t.ar('M302,' + cy + ' H460', [472, cy], o.a2 || { on: 9 }, '#2F74DA', { w: 6 }) + (o.join ? d.join('M302,' + cy + ' H536 M616,' + cy + ' H850', o.join) : '') + d.agent(852, cy - 25, 140, o.agent || a);
    return { s: s, cy: cy };
  };
  // the terminal in a session: the same window, and its shell is bash now
  d.bash = function (x, y, w, h, o, title) { k.shell = 'bash'; var r = t.term(x, y, w, h, title || 'Terminal', o); k.shell = 'zsh'; return r; };

  S[14] = function () {
    k.dir = d.DIR; k.shell = 'zsh'; var s = '', y = function (i) { return 166 + i * 34; }, Y = 330, H = 306, w;
    s += t.term(96, 100, W, 196, 'Terminal', { on: 0, now: [] }) + d.bash(96, 100, W, 196, { on: 4, now: [], wait: '@prompt' }) + t.cmd(C, y(0), W - 24, '$ ', { on: 0, off: 2, now: [] }) + t.typ('t14', C, y(0), W - 24, '$ aws ssm start-session --target $INSTANCE_ID', { on: 2, now: ['2@target'], wait: 0 }, L(2, '@types', 0), 45);
    s += t.cmd(C, y(1), W - 24, d.GY(X.started), { on: 4, now: ['4@session'], wait: '@session' }) + d.sh(C, y(2), W - 24, '$ ', { on: 4, off: '5@who', now: ['4@prompt'], wait: '@prompt' }) + d.sh(C, y(2), W - 24, '$ whoami', { on: 5, now: ['5@who'], wait: '@who' }) + t.cmd(C, y(3), W - 24, X.whoami, { on: 5, now: ['5@answer'], wait: '@answer' });
    w = d.lane(Y, H, { a1: { on: 0, off: '4@session', now: [] }, a2: { on: 2, off: '4@session', now: [], wait: '@types' }, join: { on: 4, wait: '@session' }, lap: { on: 0, now: ['1@emma', '3@laptop'] }, agent: { on: 0, now: ['5@agent'] }, srv: { on: 0, now: ['1@server', '4@server'] }, wall: { on: 0, now: ['6@in'] } }); s += w.s;
    s += d.pill(200, 602, 'with the plugin', '', { on: 3, now: ['3@plugin'], wait: '@plugin' }) + d.pill(990, 340, 'Way in: empty', 'ok', { on: 1, now: ['6@list'], wait: '@open' });
    s += t.txt(984, w.cy + 74, 'Emma is on the server', { on: 4, off: 5, wait: '@works' }, { a: 'middle', s: 'font-size:23px;font-weight:650' }) + t.txt(984, w.cy + 74, 'The user ' + X.whoami, { on: 5, off: 6, wait: '@answer' }, { a: 'middle', s: 'font-size:23px;font-weight:650' });
    s += I.stranger(720, 594, .72, { on: 6, now: [], wait: '@stranger' }, 0) + d.stop(764, 798, 594, { on: 6, now: [], wait: '@finds' });
    s += part(I.hl(330, 580, 336, 58, 12) + '<rect class="sheet" x="330" y="580" width="336" height="58" rx="12"/>' + k.known('log', 362, 609, 36) + text(390, 617, 'emma, a session, 10:14', { s: 'font-size:22px;font-weight:600' }), KP({ on: 7, now: ['7@writes'], wait: '@writes' }));
    return k.typed({ s: s, dy: 0 }, 7);
  };
})();
