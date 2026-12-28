/* An AI assistant at work, for d65 and d66 (the same Bookshop). It needs the engine, term.js and pr.js. No brand: the window has the name "Coding agent".
   (x, y) = the upper left corner if nothing else is said. op = the options of part(): on, off, wait, now. One letter in a dark window is 12 wide. All of it is k.ai.

   The session, in a dark terminal:
     A.win(x, y, w, h, op, f)              the window. Lines begin at y + 66, 36 for each. f.title: another name ('Coding agent'), f.folder: grey words at the right ('bookshop-db')
     A.you(x, y, w, rows, op)              what the person asks: rows = lines of text, 30 for each and 12. y = the UPPER edge of the grey box
     A.type(id, x, y, w, rows, op, at, ms) the same, but typed letter by letter from `at` ms on. The step gives its drawing through k.typed(...). It counts as one typed command
     A.did(x, y, w, tool, arg, op)         one thing that it did, for example A.did(.., 'Write', 'report.tf', ..). y = the middle of the line
     A.says(x, y, w, words, op, kind)      its summary. kind 'bad': red, when the picture shows that it is not true; 'ok': green
   The sentence of the assistant beside the line that proves the opposite:
     A.claim(x, y, w, words, op, bad)      a card, 96 high: portrait of the agent, "The assistant says" and its words in quotes. bad = options: the moment when a red cross comes
   The change:
     A.diff(x, y, w, name, rows, op, f)    a changed file on GitHub with its lines. rows: [text, kind, options, mark]: kind 'add' | 'del' | '', mark 'ok' | 'bad' = a green or red frame, with its own options as the fifth value.
                                           42 for the head, 32 for each row. f.from: the number of the first line, f.minus: the count of the removed lines
     A.frame(x, y, w, h, kind, op)         the green or red frame alone
   The checks that a change goes through:
     A.gates(x, y, w, places, op)          one row, 58 high. places: [[name, sign, [[state, options], ...]], ...]: state 'open' (its name, no result), 'ok' (green, a tick), 'bad' (red, a cross), 'eye' (blue, an eye: it shows and does not judge).
                                           Before its first state, a place is empty: a broken line. The signs are names of k.known. A.GX(x, w, n, i) = the middle of place i of n
   The model:
     A.model(x, y, w, h, op, f)            the box "AI model" with its sign. f.name: other words
     A.context(x, y, w, h, op, words)      the frame around all that the model reads for one answer, with its name at the top
     A.fact(x, y, w, name, words, op, f)   one card in this frame, 64 high: a small name and its text. f.mono: code, f.kind: 'ok' | 'bad' | '' */
(function () {
  var k = KIT, A = k.ai = {}, t = k.work, part = k.part, text = k.text, KP = t.KP, GOOD = '#2B6B49', BAD = '#8E3A26', DK = function (o) { return Object.assign({ cls: 'code dark' }, o); };
  var hl = function (x, y, w, h, r, c) { return '<rect class="hl ' + (c || '') + '" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="' + (h + 12) + '" rx="' + (r + 6) + '"/>'; };
  var mono = function (x, y, s, c, b, z) { return '<text class="mono cc" xml:space="preserve" x="' + x + '" y="' + y + '" style="fill:' + (c || '#E9E9E7') + (b ? ';font-weight:' + b : '') + (z ? ';font-size:' + z + 'px' : '') + '">' + s + '</text>'; };
  k.known.add('ai-agent', 'Coding agent', '#46536C', '<rect x="-6.600" y="-4.600" width="13.200" height="10.600" rx="3" fill="none" stroke="#fff" stroke-width="1.700"/><circle cx="-2.500" cy=".6" r="1.250" fill="#fff"/><circle cx="2.500" cy=".6" r="1.250" fill="#fff"/><path d="M0,-4.600 V-7.600 M-1.300,3.400 h2.600" stroke="#fff" stroke-width="1.600" stroke-linecap="round"/>');

  // ---- the session
  A.win = function (x, y, w, h, op, f) { f = f || {}; k.shell = f.folder || ''; var s = t.term(x, y, w, h, f.title || 'Coding agent', op); k.shell = 'zsh'; return s; };
  var box = function (x, y, w, n) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + (n * 30 + 12) + '" rx="8" fill="#33383F"/><path d="M' + (x + 13) + ',' + (y + 15) + ' l6,6 l-6,6" fill="none" stroke="#9A9A96" stroke-width="2.400" stroke-linecap="round" stroke-linejoin="round"/>'; };
  A.you = function (x, y, w, rows, op) { return part(box(x, y, w, rows.length) + rows.map(function (r, i) { return mono(x + 32, y + 28 + i * 30, r, '#fff'); }).join(''), DK(op)); };
  A.type = function (id, x, y, w, rows, op, at, ms) {
    var s = part(box(x, y, w, rows.length), DK(Object.assign({}, op, { now: [] }))), dir = k.dir; ms = ms || 42; rows.forEach(function (r, i) { k.LINES[r] = r; s += t.typ(id + i, x + 20, y + 21 + i * 30, w - 28, r, op, at, ms); at += r.length * ms; }); k.dir = dir; return s;
  };
  A.did = function (x, y, w, tool, arg, op) { return t.did(x, y, w, tool, arg, op); };
  A.says = function (x, y, w, s, op, kind) { return part('<rect class="hl hcc" x="' + x + '" y="' + (y - 16) + '" width="' + w + '" height="32" rx="5"/><circle cx="' + (x + 15) + '" cy="' + y + '" r="5.500" fill="#E9E9E7"/>' + mono(x + 32, y + 7, s, { bad: '#F4A79A', ok: '#6FD38F' }[kind]), DK(op)); };
  A.claim = function (x, y, w, s, op, bad) {
    if (k.tw2(s, 26, 650) + 150 > w) throw new Error('claim too narrow: ' + s);
    return part(hl(x, y, w, 96, 14) + '<rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="96" rx="14"/>' + k.known('ai-agent', x + 48, y + 48, 58) + text(x + 92, y + 38, 'The assistant says', { c: 'k', s: 'font-size:22px' }) + text(x + 92, y + 72, '“' + s + '”', { s: 'font-size:26px;font-weight:650' }), KP(op)) + (bad ? k.work.no(x + w - 30, y + 48, bad) : '');
  };

  // ---- the change
  A.frame = function (x, y, w, h, kind, op) { return part('<rect class="own" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="9" fill="' + (kind === 'bad' ? '#B4553F' : '#3F8F5F') + '" fill-opacity=".08" stroke="' + (kind === 'bad' ? '#B4553F' : '#3F8F5F') + '" stroke-width="3"/>', KP(Object.assign({ now: [] }, op))); };
  A.diff = function (x, y, w, name, rows, op, f) {
    f = f || {}; var n = f.from || 1, s = k.pr.file(x, y, w, 42 + rows.length * 32 + 8, name, op, { plus: rows.filter(function (r) { return r[1] === 'add'; }).length, minus: f.minus || 0 });
    rows.forEach(function (r, i) { var yy = y + 42 + i * 32 + 18; s += k.pr.line(x, yy, w, r[1] === 'del' ? n + i : '', r[1] === 'del' ? '' : n + i, r[0], r[1], Object.assign({}, op, { now: [] }, r[2])); if (r[3]) s += A.frame(x + 98, yy - 17, Math.min(w - 104, r[0].replace(/<[^>]+>/g, '').length * 12 + 18), 34, r[3], r[4] || r[2] || op); });
    return s;
  };

  // ---- the row of checks
  var GAP = 12; A.GX = function (x, w, n, i) { var g = (w - GAP * (n - 1)) / n; return x + i * (g + GAP) + g / 2; };
  var ST = { open: ['#FFFFFF', '#9DB2D3', '#1F2A44'], ok: ['#E3F1E8', '#7FB08F', GOOD], bad: ['#F8E5DF', '#CF8F7C', BAD], eye: ['#E3ECFB', '#8FB0E4', '#1D4FA3'] };
  A.gates = function (x, y, w, places, op) {
    var n = places.length, g = (w - GAP * (n - 1)) / n, s = '';
    places.forEach(function (p, i) {
      var gx = x + i * (g + GAP), first = p[2][0], b = Object.assign({}, op, { now: [] }), z = k.tw2(p[0], 22, 650);
      if (!first || first[1].on !== op.on || first[1].wait !== op.wait) s += part('<rect class="own" x="' + (gx + 1) + '" y="' + (y + 1) + '" width="' + (g - 2) + '" height="56" rx="14" fill="#F6F8FC" stroke="#A9B9D6" stroke-width="2" stroke-dasharray="8 7"/>', KP(Object.assign(b, first ? { off: first[1].wait ? first[1].on + first[1].wait.replace(/\+.*/, '') : first[1].on } : {})));
      p[2].forEach(function (q) { var c = ST[q[0]], cx = gx + g - 26, cy = y + 29;
        s += part(hl(gx, y, g, 58, 14) + '<rect class="own" x="' + gx + '" y="' + y + '" width="' + g + '" height="58" rx="14" fill="' + c[0] + '" stroke="' + c[1] + '" stroke-width="1.800"/>' + k.known(p[1], gx + 32, cy, 36) + text(gx + 58, cy + 7.8, p[0], { s: 'font-size:22px;font-weight:650;fill:' + c[2] }) + (q[0] === 'ok' ? k.tick(cx, cy) : q[0] === 'bad' ? k.xmark(cx, cy) : q[0] === 'eye' ? '<g class="own"><path d="M' + (cx - 13) + ',' + cy + ' q13,-16 26,0 q-13,16 -26,0 Z" fill="#fff" stroke="#2F6FD8" stroke-width="2.400" stroke-linejoin="round"/><circle cx="' + cx + '" cy="' + cy + '" r="4.200" fill="#2F6FD8"/></g>' : ''), KP(q[1])); });
      if (z + 58 + 40 > g) throw new Error('place too narrow: ' + p[0]);
    });
    return s;
  };

  // ---- the model
  A.model = function (x, y, w, h, op, f) { f = f || {}; var z = Math.min(78, h - 70); return part(hl(x, y, w, h, 20) + '<rect class="own" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="20" fill="#F1EEFA" stroke="#9C8CC8" stroke-width="2"/>' + k.known('llm', x + w / 2, y + h / 2 - 18, z) + text(x + w / 2, y + h / 2 + z / 2 + 18, f.name || 'AI model', { a: 'middle', s: 'font-size:26px;font-weight:700' }), KP(op)); };
  A.context = function (x, y, w, h, op, words) { return part(hl(x, y, w, h, 18) + '<rect class="own" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="18" fill="#F4F8FF" stroke="#5B8BE0" stroke-width="2.200"/>' + text(x + 22, y + 36, 'Context', { s: 'font-size:26px;font-weight:700' }) + (words ? text(x + w - 22, y + 36, words, { a: 'end', c: 'k', s: 'font-size:22px' }) : ''), KP(op)); };
  A.fact = function (x, y, w, name, s, op, f) {
    f = f || {}; var c = { ok: '#3F8F5F', bad: '#B4553F' }[f.kind] || '#2E5FB4', need = f.mono ? s.length * 12 : k.tw2(s, 22, 600), nw = f.nw || 118; if (need + nw + 36 > w) throw new Error('fact too narrow: ' + s + ' ' + (need + nw + 36));
    return part(hl(x, y, w, 58, 11) + '<rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="58" rx="11"/><path d="M' + x + ',' + (y + 11) + ' v36" stroke="' + c + '" stroke-width="4" stroke-linecap="round"/>' + text(x + 20, y + 37, name, { s: 'font-size:22px;font-weight:700' }) + (f.mono ? '<text class="mono" xml:space="preserve" x="' + (x + nw + 20) + '" y="' + (y + 36.5) + '" style="font-size:20px">' + s + '</text>' : text(x + nw + 20, y + 37, s, { s: 'font-size:22px;font-weight:600' })), KP(op));
  };
})();
