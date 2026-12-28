/* Pictures of a log, for each film that looks into one (d04 first; d05, d54 and d55 can use them). They need lib.js, camera.js and term.js, and nothing else of this film: load the file as a part of the film.
   A line of a log is the real text: '2026-11-27 22:00:03 WARN payments bank login refused: key expired'. o = the options of part(): on, off, wait, now. mv = the second value that the engine gives to go[n].

     k.logText(line)                     the line with its colours for the dark screen: time grey, level in its colour, service pale, text white. '44612:' in front (grep -n) is green
     k.logOut(x, y, w, line, o, bad)     this line in a terminal, a place as in t.cmd. A line of 74 letters needs a terminal of 912 or more
     k.level(x, y, 'WARN', o, z)         the level as a round tag, 40 high at z = 1. (x, y) = its middle. INFO grey, WARN amber, ERROR red. k.LEVEL has the colours
     k.logPaper(id, x, y, w, h, o, f)    a long paper with equal grey lines, seen through a window of w x h. It looks endless. f.gap: the height of a line (19), f.c: the colour of the lines
     k.logRun(id, mv, keys)              lets the paper run: keys = [[ms, turns], ...]; one turn = 12 lines. Call it in EACH go[n]
     k.logTape(id, x, y, w, h, all, o)   the full log as one strip from left to right: the first line at the left, the last one at the right. It gives { s, at }: at(line) = the x of this line
     k.tapeMark(T, line, c, o, name, up) a mark at the true place of one line of this strip, with a name below it (up: 1 = above it)
     k.count(id, x, y, to, z, o, f)      a number that grows from 0 to `to`, with a comma for thousands. (x, y) as in k.roll, f.a = 'middle', f.c = colour
     k.countGo(id, mv, at, ms)           it begins to grow at `at` ms. mv = false: the last number stands there. In a sentence before the count, hide the part with `on` and `wait`
     k.sieve(id, x, y, w, rows, f)       a page with lines, and a frame (the filter) that goes over them. rows = [[text, 1 = the filter keeps it], ...], 44 high each. f.to = [x, y] of the first kept line at its new place,
                                         f.on, f.wait: when the lines come, f.frame: the options of the frame, f.tag: the words on the frame
     k.sieveGo(id, mv, state)            state 'before', 'after', or { at: ms, ms: length of the way }: the frame goes down, and each kept line gets blue and moves to its new place. Call it in EACH go[n]
     k.logGrid(x, y, cols, n, pw, ph, c, o, pick)      n small flat boxes (screens, lines), pw x ph each with its gap. pick = [from, to] draws only these */
(function () {
  var k = KIT, t = k.work, part = k.part, text = k.text, KP = t.KP, E = 'cubic-bezier(.45,0,.2,1)', N = {};
  var esc = function (s) { return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }, span = function (c, s, b) { return '<tspan fill="' + c + '"' + (b ? ' font-weight="700"' : '') + '>' + esc(s) + '</tspan>'; };
  k.LEVEL = { INFO: ['#7C879C', '#A9B4C6'], WARN: ['#C98A2B', '#F2BD62'], ERROR: ['#B4553F', '#F4A79A'] };
  k.logText = function (line) {
    var m = /^(\d+:)?(\S+ \S+ )(INFO|WARN|ERROR)( \S+ )(.*)$/.exec(line); if (!m) return esc(line);
    return (m[1] ? span('#6FD39A', m[1]) : '') + span('#8E98A8', m[2]) + span(k.LEVEL[m[3]][1], m[3], m[3] !== 'INFO') + span('#A9B4C6', m[4]) + span('#F1F3F6', m[5]);
  };
  k.logOut = function (x, y, w, line, o, bad) { return t.cmd(x, y, w, k.logText(line), o, bad); };
  k.level = function (x, y, name, o, z) { z = z || 1; var w = k.tw2(name, 22 * z, 700) + 30 * z, h = 40 * z; return part('<g class="own"><rect x="' + (x - w / 2) + '" y="' + (y - h / 2) + '" width="' + w + '" height="' + h + '" rx="' + h * .3 + '" fill="' + k.twoTone(k.LEVEL[name][0]) + '"/><text x="' + x + '" y="' + (y + 7.8 * z) + '" text-anchor="middle" style="font-size:' + 22 * z + 'px;font-weight:700;fill:#fff">' + name + '</text></g>', KP(o)); };

  // the paper: its lines repeat after 12, so it can run without an end
  k.logPaper = function (id, x, y, w, h, o, f) {
    f = f || {}; var g = f.gap || 19, turn = 12 * g, T = f.turns || 10, n = Math.ceil((h + turn * T) / g), s = '', i, c = f.c || '#C3CFE2', p = w * .08, W = w - 2 * p; N[id] = { turn: turn, T: T };
    for (i = 0; i < n; i++) s += '<path d="M' + (x + p) + ',' + (y + g * (i + .5)) + ' h' + W * .24 + ' m' + W * .05 + ',0 h' + W * [.6, .52, .66, .55][i % 4] + '" stroke="' + c + '" stroke-width="' + Math.max(2, g * .3) + '" stroke-linecap="round"/>';
    return part('<defs><clipPath id="' + id + 'c"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="8"/></clipPath></defs><rect class="hl" x="' + (x - 7) + '" y="' + (y - 7) + '" width="' + (w + 14) + '" height="' + (h + 14) + '" rx="14"/><rect class="own" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="8" fill="#fff" stroke="#B9C6DC" stroke-width="1.6"/>', KP(o)) + part('<g class="own" clip-path="url(#' + id + 'c)"><g id="' + id + '">' + s + '</g></g>', KP(Object.assign({}, o, { now: [] })));      // the lines are a part of their own, so that the check does not call the paper empty
  };
  k.logRun = function (id, mv, keys) { var q = N[id]; if (!mv || !keys) { k.fly(id, false, [[0, [0, 0], 1]]); return; } k.fly(id, mv, [[0, [0, 0], 1]].concat(keys.map(function (a) { return [a[0], [0, -q.turn * Math.min(q.T, a[1])], 1, E]; }))); };

  // the full log as a strip
  k.logTape = function (id, x, y, w, h, all, o) {
    var s = '', i, n = Math.floor((w - 16) / 6); for (i = 0; i < n; i++) s += '<path d="M' + (x + 10 + i * 6) + ',' + (y + 9) + ' v' + (h - 18) * [1, .82, .94, .76, .9][i % 5] + '" stroke="#C3CFE2" stroke-width="2.400" stroke-linecap="round"/>';
    return { x: x, y: y, w: w, h: h, at: function (l) { return x + 8 + (w - 16) * l / all; }, s: part('<rect class="hl" x="' + (x - 7) + '" y="' + (y - 7) + '" width="' + (w + 14) + '" height="' + (h + 14) + '" rx="16"/><rect class="own" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="10" fill="#fff" stroke="#B9C6DC" stroke-width="1.6"/><g class="own">' + s + '</g>', KP(o)) };
  };
  k.tapeMark = function (T, line, c, o, name, up) { var X = T.at(line); return part('<g class="own"><path d="M' + X + ',' + (T.y - 7) + ' V' + (T.y + T.h + 7) + '" stroke="#fff" stroke-width="11" stroke-linecap="round"/><path d="M' + X + ',' + (T.y - 7) + ' V' + (T.y + T.h + 7) + '" stroke="' + c + '" stroke-width="6" stroke-linecap="round"/></g>' + (name ? text(Math.max(T.x + 40, Math.min(T.x + T.w - 40, X)), up ? T.y - 18 : T.y + T.h + 34, name, { a: 'middle', s: 'font-size:22px;font-weight:650;fill:' + c }) : ''), KP(o)); };

  // a number that grows
  k.count = function (id, x, y, to, z, o, f) { var L = [], i; for (i = 0; i <= 18; i++) L.push(i === 18 ? to : Math.round(to * (1 - Math.pow(1 - i / 18, 2.2)))); return k.roll(id, x, y, L.map(function (v) { return String(v).replace(/\B(?=(\d{3})+$)/g, ','); }), z, o, f); };
  k.countGo = function (id, mv, at, ms) { if (!mv) { k.rollTo(id, 19, false, 18); return; } var K = [], i; for (i = 1; i <= 18; i++) K.push([at + (ms || 1100) * i / 18, i]); k.rollTo(id, 19, mv, 0, K); };

  // the filter
  k.sieve = function (id, x, y, w, rows, f) {
    f = f || {}; var H = 44, s = '', keep = 0; N[id] = { rows: rows, H: H, d: [] };
    s += part(rows.map(function (q, i) { return '<text class="mono" x="' + (x + 22) + '" y="' + (y + H * i + 29) + '" style="font-size:20px;fill:#5B6880">' + esc(q[0]) + '</text>'; }).join(''), KP({ on: f.on, wait: f.wait, now: [] }));
    rows.forEach(function (q, i) { if (!q[1]) return; N[id].d[i] = [f.to[0] - x, f.to[1] + H * keep++ - (y + H * i)];
      s += part('<g id="' + id + 'k' + i + '"><rect class="own" x="' + (x + 8) + '" y="' + (y + H * i + 4) + '" width="' + (q[0].length * 12 + 28) + '" height="' + (H - 8) + '" rx="9" fill="#2F6FD8"/><text class="mono" x="' + (x + 22) + '" y="' + (y + H * i + 29) + '" style="font-size:20px;fill:#fff">' + esc(q[0]) + '</text></g>', KP({ on: f.on, now: [] })); });
    var tw = f.tag ? f.tag.length * 12 + 28 : 0;
    return s + part('<g id="' + id + 'f" class="own"><rect x="' + (x - 8) + '" y="' + y + '" width="' + (w + 16) + '" height="' + H + '" rx="10" fill="#4680DB" fill-opacity=".14" stroke="#2F6FD8" stroke-width="4"/>' + (tw ? '<rect x="' + (x + w - tw - 2) + '" y="' + (y + 5) + '" width="' + tw + '" height="' + (H - 10) + '" rx="8" fill="#2F6FD8"/><text class="mono" x="' + (x + w - tw + 12) + '" y="' + (y + 29) + '" style="font-size:20px;fill:#fff">' + esc(f.tag) + '</text>' : '') + '</g>', KP(Object.assign({ now: [] }, f.frame)));
  };
  k.sieveGo = function (id, mv, st) {
    var q = N[id], n = q.rows.length, go = mv && typeof st === 'object', end = st !== 'before', a = go ? st.at : 0, u = go ? st.ms / n : 0, F = [[0, [0, 0], 1], [a, [0, 0], 1]];
    if (go) { q.rows.forEach(function (_, i) { if (i) F.push([a + u * i, [0, q.H * i], 1, E]); }); k.fly(id + 'f', mv, F); } else k.fly(id + 'f', false, [[0, [0, end ? q.H * (n - 1) : 0], 1]]);
    q.rows.forEach(function (r, i) { if (!r[1]) return; var b = a + u * (i + .4); if (go) k.fly(id + 'k' + i, mv, [[0, [0, 0], 0], [b, [0, 0], 0], [b + 160, [0, 0], 1, E], [b + 860, q.d[i], 1]]); else k.fly(id + 'k' + i, false, [[0, end ? q.d[i] : [0, 0], end ? 1 : 0]]); });
  };
  k.logGrid = function (x, y, cols, n, pw, ph, c, o, pick) { var s = '', i, a = pick ? pick[0] : 0, b = pick ? pick[1] : n; for (i = a; i < b; i++) s += 'M' + (x + i % cols * pw).toFixed(1) + ',' + (y + Math.floor(i / cols) * ph).toFixed(1) + 'h' + (pw * .76).toFixed(1) + 'v' + (ph * .7).toFixed(1) + 'h-' + (pw * .76).toFixed(1) + 'z'; return part('<path class="own" d="' + s + '" fill="' + c + '"/>', KP(Object.assign({ now: [] }, o))); };
})();
