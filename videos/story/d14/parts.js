/* What only this film has (k.d14): the server in its wall, the agent, Session Manager and the two lines that go TO it, the lists of a security group, the prompt inside a session, the front of the house of the opening.
   The rule of all pictures here: the agent calls OUT. The line begins at the server and its head is at Session Manager. The line of Emma begins at her laptop and ends at Session Manager too. */
(function () {
  var k = KIT, t = k.work, part = k.part, text = k.text, KP = t.KP, B = t.B, I = k.ident, R = I.R, d = k.d14 = {}, OK = '#3F8F5F', BAD = '#B4553F', BLUE = '#2F74DA', T26 = 'font-size:26px;font-weight:650', T20 = 'font-size:20px;font-weight:600';
  k.LINES['$ '] = ' ';      // a prompt that waits
  d.OK = OK; d.BAD = BAD; d.T26 = T26; d.BIG = 'font-size:34px;font-weight:700';
  // THE TEXTS OF AWS. A real run can change a word: change it here, one time. The first five have no real run yet (notes, "To run")
  d.TX = {
    started: 'Starting session with SessionId: emma-...', whoami: 'ssm-user', opened: 'Port 8000 opened for sessionId emma-...', waiting: 'Waiting for connections...', running: 'running', mail: 'ALARM: practice-desk-cpu', firstStart: 'some minutes',
    account: '123456789012', id: 'i-8469058dcb4841d0b', group: 'sg-71911b43d8b2f6776', oldGroup: 'sg-2cb1f49407027dd7c', answer: '{"app":"Practice Desk","server":"practice-desk-server","status":"ok","user":"desk"}'
  };
  d.DIR = 'practice-desk-server';
  d.each = function (n, f) { var go = {}, i; for (i = 0; i <= n; i++) (function (j) { go[j] = function (mv) { f(j, mv); }; })(i); return go; };
  d.GR = function (q) { return '<tspan fill="#7FD3A2">' + q + '</tspan>'; }; d.RD = function (q) { return '<tspan fill="#FFA79C">' + q + '</tspan>'; }; d.GY = function (q) { return '<tspan fill="#9AA3B2">' + q + '</tspan>'; };
  // a line on the server, in a session: the prompt is a plain $
  d.sh = function (x, y, w, s, o) { if (s !== '$ ' && !k.LINES[s]) throw new Error('no colours for: ' + s); return t.cmd(x, y, w, '<tspan fill="#C9CED8">$</tspan> ' + (k.LINES[s] || ''), o); };

  k.known.add('telephone', 'Telephone', '#3F8F5F', '<path d="M-6.600,-5.400 c0,-1.200 1.600,-2 2.700,-1.900 c1.200,.1 2,2.600 2.100,3.600 c.1,1 -1.500,1.700 -1.400,2.500 c.2,1.700 2.900,4.400 4.600,4.600 c.8,.1 1.500,-1.500 2.500,-1.400 c1,.1 3.500,.9 3.600,2.100 c.1,1.100 -.7,2.700 -1.900,2.700 c-6.500,.3 -12.300,-5.500 -12.200,-12.200 Z" fill="#fff"/>');
  k.known.add('session', 'Session Manager', '#2F6F9F', '<rect x="-7.600" y="-6" width="15.200" height="12" rx="2.600" fill="none" stroke="#fff" stroke-width="1.800"/><path d="M-4.200,-2.400 L-1.400,0 L-4.200,2.400 M.6,2.600 H4.200" fill="none" stroke="#fff" stroke-width="1.900" stroke-linecap="round" stroke-linejoin="round"/>');
  k.known.add('lock', 'Lock', '#5B6B85', '<rect x="-6" y="-1.500" width="12" height="9" rx="2" fill="#fff"/><path d="M-3.600,-2 v-2 a3.600,3.600 0 0 1 7.200,0 v2" fill="none" stroke="#fff" stroke-width="1.900" stroke-linecap="round"/><circle cy="3" r="1.400" fill="@"/>');
  k.known.add('mail', 'Email', '#4F7FA8', '<rect x="-7.400" y="-5.400" width="14.800" height="10.800" rx="2" fill="none" stroke="#fff" stroke-width="1.800"/><path d="M-6.600,-4 L0,1.200 L6.600,-4" fill="none" stroke="#fff" stroke-width="1.800" stroke-linecap="round" stroke-linejoin="round"/>');
  k.known.add('bucket', 'Bucket', '#5C9A78', '<path d="M-6.600,-4.800 L-4.800,6 q4.800,2 9.600,0 L6.600,-4.800" fill="none" stroke="#fff" stroke-width="1.800" stroke-linejoin="round"/><ellipse cy="-5" rx="6.600" ry="1.900" fill="none" stroke="#fff" stroke-width="1.800"/>');

  // a server: the front of a rack, with the blue place for the highlight. inner: a drawing in its white field, with its corner at 0, 0 of the server
  d.srv = function (x, y, w, h, name, o, state, inner) { return part('<rect class="hl" x="' + (x - 7) + '" y="' + (y - 7) + '" width="' + (w + 14) + '" height="' + (h + 14) + '" rx="22"/><g transform="translate(' + x + ' ' + y + ')">' + k.rack(w, h, state || '', name) + (inner || '') + '</g>', KP(o)); };
  // the wall around a server: 18 thick, with the joints of stones. It has no door
  d.wall = function (x, y, w, h, o, c) {
    var T = 18, i, j = '', col = c || '#6F82A3', n = Math.round(w / 46), m = Math.round(h / 46); for (i = 1; i < n; i++) j += 'M' + (x + i * w / n) + ',' + y + ' v' + T + ' M' + (x + i * w / n) + ',' + (y + h - T) + ' v' + T + ' '; for (i = 1; i < m; i++) j += 'M' + x + ',' + (y + i * h / m) + ' h' + T + ' M' + (x + w - T) + ',' + (y + i * h / m) + ' h' + T + ' ';
    return part('<path class="hl" fill-rule="evenodd" d="M' + (x - 8) + ',' + (y - 8) + ' h' + (w + 16) + ' v' + (h + 16) + ' h' + (-w - 16) + ' Z M' + (x + T) + ',' + (y + T) + ' h' + (w - 2 * T) + ' v' + (h - 2 * T) + ' h' + (2 * T - w) + ' Z"/><g class="own"><path fill-rule="evenodd" d="M' + x + ',' + y + ' h' + w + ' v' + h + ' h' + -w + ' Z M' + (x + T) + ',' + (y + T) + ' v' + (h - 2 * T) + ' h' + (w - 2 * T) + ' v' + (2 * T - h) + ' Z" fill="' + col + '" stroke="#4E5F80" stroke-width="1.600" stroke-linejoin="round"/><path d="' + j + '" stroke="#DCE4F1" stroke-opacity=".75" stroke-width="2"/></g>', KP(o));
  };
  // the agent: a green block with a telephone, 50 high
  d.agent = function (x, y, w, o, off) { var c = off ? '#A9B4C8' : OK; return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="62" rx="16"/><g class="own">' + R(x, y, w, 50, 11, off ? '#EEF1F6' : '#DDF0E3', c, 2.4) + '</g>' + k.known('telephone', x + 27, y + 25, 34, { c: c }) + text(x + 52, y + 33, 'agent', { s: 'font-size:23px;font-weight:650' }), KP(o)); };
  // Session Manager: its tile with the name below; (x, y) = the middle of the tile
  d.sm = function (x, y, z, o, f) { f = f || {}; return part('<rect class="hl" x="' + (x - z / 2 - 8) + '" y="' + (y - z / 2 - 8) + '" width="' + (z + 16) + '" height="' + (z + 16) + '" rx="' + (z * .24 + 8) + '"/>' + k.known('session', x, y, z) + text(x, y + z / 2 + 30, 'Session Manager', { a: 'middle', s: 'font-size:' + (f.fs || 22) + 'px;font-weight:650' }) + (f.sub ? text(x, y + z / 2 + 58, f.sub, { a: 'middle', c: 'k', s: 'font-size:20px' }) : ''), KP(o)); };
  // the laptop of Emma: (x, y) its corner, w its width
  d.lap = function (x, y, w, o, inner, name) { return t.laptop(x, y, w, o, '') + part((inner || '') + (name === 0 ? '' : text(x + w / 2, y + w * .6 + 50, name || 'Laptop of Emma', { a: 'middle', s: 'font-size:22px;font-weight:650' })), KP(Object.assign({}, o, { now: [] }))); };
  // the green line of a connected session: one line from the laptop through Session Manager to the agent
  d.join = function (path, o) { return part('<g class="own"><path d="' + path + '" fill="none" stroke="#BFE3CC" stroke-width="15" stroke-linecap="round" stroke-linejoin="round"/><path d="' + path + '" fill="none" stroke="' + OK + '" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></g>', KP(Object.assign({ now: [] }, o))); };
  // a list of a security group: its head, and rows [text, options, 'ok' | 'bad' | 'grey']. 62 + 52 for each place
  d.list = function (x, y, w, head, n, rows, o, icon, c) {
    var h = 66 + n * 54, s = part('<rect class="hl" x="' + (x - 7) + '" y="' + (y - 7) + '" width="' + (w + 14) + '" height="' + (h + 14) + '" rx="20"/><rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="14"/>' + k.known(icon || 'firewall', x + 32, y + 32, 38, { c: c || '#5B6B85' }) + text(x + 60, y + 41, head, { s: 'font-size:25px;font-weight:650' }), KP(o));
    rows.forEach(function (r) { var i = r[3] || 0, Y = y + 60 + i * 54, bad = r[2] === 'bad', ok = r[2] === 'ok'; s += part('<rect class="hl' + (bad ? ' hbad' : '') + '" x="' + (x + 8) + '" y="' + (Y - 4) + '" width="' + (w - 16) + '" height="54" rx="12"/><g class="own">' + (r[2] === 'grey' ? '<path d="M' + (x + 24) + ',' + Y + ' h' + (w - 48) + ' a10,10 0 0 1 10,10 v26 a10,10 0 0 1 -10,10 h' + (48 - w) + ' a10,10 0 0 1 -10,-10 v-26 a10,10 0 0 1 10,-10 Z" fill="#F7F9FD" stroke="#8EA3C6" stroke-width="2" stroke-dasharray="8 7"/>' : R(x + 14, Y, w - 28, 46, 10, bad ? '#FBE4DC' : ok ? '#DDF0E3' : '#EEF3FB', bad ? BAD : ok ? OK : '#A9B9D6', 1.8)) + '</g>' + text(r[2] === 'grey' ? x + w / 2 : x + 30, Y + 31, r[0], { a: r[2] === 'grey' ? 'middle' : 'start', s: 'font-size:22px;font-weight:600' }), KP(r[1])); });
    return s;
  };
  // a pill with a word. kind 'ok', 'bad', ''; (x, y) = its middle, 44 high
  d.pill = function (x, y, s, kind, o) { var w = k.tw2(s, 22, 650) + 36, c = kind === 'ok' ? ['#DDF0E3', OK] : kind === 'bad' ? ['#FBE4DC', BAD] : ['#EEF3FB', '#8DA3C4']; return part('<rect class="hl" x="' + (x - w / 2 - 6) + '" y="' + (y - 28) + '" width="' + (w + 12) + '" height="56" rx="28"/><g class="own">' + R(x - w / 2, y - 22, w, 44, 22, c[0], c[1], 2) + '</g>' + text(x, y + 8, s, { a: 'middle', s: 'font-size:22px;font-weight:650' }), KP(o)); };
  d.dash = function (x, y, w, h, o, s, c) { return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="' + (h + 12) + '" rx="22"/><g class="own">' + R(x, y, w, h, 16, '#F7F9FD', c || '#8EA3C6', 2.4, '10 8') + '</g>' + (s ? text(x + w / 2, y + h / 2 + 8, s, { a: 'middle', c: 'k', s: 'font-size:23px;font-weight:600' }) : ''), KP(o)); };
  // a call that stops: a grey line from (x1, y) to the wall at x2, with a short bar at its end
  d.stop = function (x1, x2, y, o, c) { return part('<path class="own" d="M' + x1 + ',' + y + ' H' + (x2 - 9) + '" stroke="' + (c || '#8794AE') + '" stroke-width="4" stroke-dasharray="10 8" stroke-linecap="round"/><path class="own" d="M' + (x2 - 8) + ',' + (y - 15) + ' v30" stroke="' + (c || '#8794AE') + '" stroke-width="6" stroke-linecap="round"/>', Object.assign({ cls: 'keep' }, o)); };
  // a bar for the processor, with its percent
  d.cpu = function (x, y, w, p, o, bad) { return part(k.known('cpu', x + 20, y + 20, 38, bad ? { state: 'dead' } : 0) + '<g class="own">' + R(x + 50, y + 6, w - 130, 28, 8, '#DDE4F0') + R(x + 50, y + 6, (w - 130) * p / 100, 28, 8, bad ? BAD : OK) + '</g>' + text(x + w, y + 28, p + '%', { a: 'end', s: 'font-size:24px;font-weight:700' + (bad ? ';fill:#8E4636' : '') }), KP(o)); };
  // the load balancer and a small rack behind it
  d.paper = function (x, y, w, h, c) { return '<g class="own"><path d="M' + x + ',' + (y + 8) + ' a8,8 0 0 1 8,-8 H' + (x + w - 18) + ' l18,18 V' + (y + h - 8) + ' a8,8 0 0 1 -8,8 H' + (x + 8) + ' a8,8 0 0 1 -8,-8 Z" fill="#fff" stroke="' + (c || '#8DA3C4') + '" stroke-width="2"/><path d="M' + (x + w - 18) + ',' + y + ' v12 a6,6 0 0 0 6,6 h12" fill="#E4ECF8" stroke="' + (c || '#8DA3C4') + '" stroke-width="1.600"/></g>'; };
  // a script paper with lines. n lines; bad = the index of the line with a wrong word: the lines below it stay grey. done = how many have a tick
  d.script = function (x, y, w, h, n, bad, done) { var g = (h - 30) / n, i, s = d.paper(x, y, w, h); for (i = 0; i < n; i++) { var Y = y + 24 + g * (i + .35), c = i === bad ? BAD : bad >= 0 && i > bad ? '#CFD6E2' : '#8DA3C4'; s += '<path class="own" d="M' + (x + 44) + ',' + Y + ' h' + (w - 72) * [1, .7, .85, .6, .9][i % 5] + '" stroke="' + c + '" stroke-width="' + Math.min(9, g * .3) + '" stroke-linecap="round"/>' + (i === bad ? k.xmark(x + 23, Y) : i < done ? k.tick(x + 23, Y) : ''); } return s; };
})();
/* The front of the house of the opening and of the last step: d.front(x, y, w, h) = a wall of stones with a roof line and two windows; d.door22 = the door */
(function () {
  var k = KIT, d = k.d14, INK = '#24345A', b = function (x, y, w, h, r, f, sw, st) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + r + '" fill="' + f + '"' + (sw ? ' stroke="' + (st || INK) + '" stroke-width="' + sw + '"' : '') + '/>'; };
  d.front = function (x, y, w, h) {
    var s = '<path d="M' + (x - 8) + ',' + (y + 44) + ' L' + (x + 34) + ',' + y + ' H' + (x + w - 34) + ' L' + (x + w + 8) + ',' + (y + 44) + ' Z" fill="#8FA9D6" stroke="' + INK + '" stroke-width="1.800" stroke-linejoin="round"/>' + b(x, y + 44, w, h - 44, 0, '#EAF0FA', 1.8), r, c, H = (h - 44) / 8, W = w / 8;
    for (r = 1; r < 8; r++) s += '<path d="M' + x + ',' + (y + 44 + r * H) + ' h' + w + '" stroke="#B7C6E0" stroke-width="1.400"/>'; for (r = 0; r < 8; r++) for (c = r % 2 ? .5 : 1; c < 8; c++) s += '<path d="M' + (x + c * W) + ',' + (y + 44 + r * H) + ' v' + H + '" stroke="#B7C6E0" stroke-width="1.400"/>';
    [x + w * .06, x + w * .74].forEach(function (X) { s += b(X, y + 70, w * .2, h * .27, 3, '#BFD8F2', 1.8) + '<path d="M' + (X + w * .1) + ',' + (y + 70) + ' v' + h * .27 + ' M' + X + ',' + (y + 70 + h * .135) + ' h' + w * .2 + '" stroke="' + INK + '" stroke-width="1.400"/>'; }); return s;
  };
  // the door, closed or open. (x, y) = its upper left corner
  d.door22 = function (x, y, w, h, open) { return b(x - 7, y - 7, w + 14, h + 7, 3, '#6F82A3', 1.8) + b(x, y, w, h, 2, open ? '#1B2438' : '#4E7FC4', 1.6) + (open ? '<path d="M' + x + ',' + y + ' l' + w * .4 + ',' + h * .08 + ' v' + h * .9 + ' l' + -w * .4 + ',' + h * .02 + ' z" fill="#E0A08F" stroke="' + INK + '" stroke-width="1.600" stroke-linejoin="round"/>' : b(x + w * .16, y + h * .4, w * .68, h * .2, 2, 'none', 1.2, '#CFE0F8') + b(x + w * .16, y + h * .68, w * .68, h * .22, 2, 'none', 1.2, '#CFE0F8') + '<circle cx="' + (x + w * .86) + '" cy="' + (y + h * .55) + '" r="4" fill="#fff"/>'); };
  // a small person with a key, straight from the front, 40 high
  d.mini = function (x, y, c, line) { return '<circle cx="' + x + '" cy="' + (y + 8) + '" r="7" fill="' + c + '" stroke="' + line + '" stroke-width="1.300"/><path d="M' + (x - 11) + ',' + (y + 38) + ' v-10 a11,11 0 0 1 22,0 v10 z" fill="' + c + '" stroke="' + line + '" stroke-width="1.300" stroke-linejoin="round"/>'; };
})();
/* The door with its number on a page, and the old server with this door in its wall (steps 2, 3, 8) */
(function () {
  var k = KIT, t = k.work, part = k.part, text = k.text, KP = t.KP, d = k.d14, P = PRO;
  d.door = function (x, y, w, h, open, o) { return part('<rect class="hl" x="' + (x - 13) + '" y="' + (y - 13) + '" width="' + (w + 26) + '" height="' + (h + 20) + '" rx="10"/><g class="own">' + d.door22(x, y, w, h, open) + '<rect x="' + (x + w / 2 - 25) + '" y="' + (y + 12) + '" width="50" height="34" rx="7" fill="#fff" stroke="#24345A" stroke-width="1.600"/></g>' + text(x + w / 2, y + 38, '22', { a: 'middle', s: 'font-size:26px;font-weight:700' }), KP(o)); };
  // the house of the comparison: a HomeHouse. o.door: 1 = its front door with the number 22, 0 = a plain wall there
  P.K.House14 = function (x, y, o) { var s = P.K.HomeHouse(x, y, { tone: 'blue' }), V = 24, H = 34, j = '', r; if (o.door) return s + '<g class="own" transform="' + P.onU(x, y, -V, H) + '"><rect x="-3.600" y="12" width="7.200" height="5.200" rx="1" fill="#fff"/><text x="0" y="16.200" text-anchor="middle" style="font-size:4.600px;font-weight:700;fill:#1F2A44">22</text></g>';
    for (r = 0; r < 6; r++) j += 'M-7.500,' + (8.2 + r * 4) + ' h15 M' + (r % 2 ? -3 : 0) + ',' + (8.2 + r * 4) + ' v4 M' + (r % 2 ? 4 : 7) + ',' + (8.2 + r * 4) + ' v4 '; return s + '<g class="own" transform="' + P.onU(x, y, -V, H) + '"><rect x="-7.500" y="7.800" width="15" height="24.800" fill="#E7EBF3"/><path d="' + j + '" stroke="#A9B4C8" stroke-width=".5" fill="none"/></g>'; };
  // the same house from the inside, with its two front walls away: empty, one window
  P.K.Inside14 = function (x, y, o) { return P.room(x, y, 78, 54, 84, P.T.blue, o.shelf ? P.view(-10, 18, 50, 30, 2) : '', P.view(-24, 18, 46, 32, 2), 0, { ground: 'tile' }); };
  P.K.Office14 = function (x, y) { return P.room(x, y, 78, 54, 84, P.T.sage, P.view(-52, 18, 60, 32, 2) + '<circle cx="40" cy="30" r="11" fill="#fff" stroke="#8793AC" stroke-width="2"/><path d="M40,30 V23 M40,30 L45,33" stroke="#46536E" stroke-width="1.600"/>', P.view(-24, 18, 46, 32, 2), 0, { ground: 'tile' }); };
})();
