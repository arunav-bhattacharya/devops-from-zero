/* Helpers for all films of this course ("shared" in videos/story/cv.json), first made for d15. A film can have its own form of one of them in its parts.js: that one wins.
   The camera for one big picture (k.VIEW, k.pose, k.cam) is in camera.js. The coordinator changes this file; a drawer puts a new helper into the parts.js of the film and names it in the report.
   (x, y) is the upper left corner if nothing else is said. o = the options of part(): on, off, wait, now. mv = the second value that the engine gives to go[n].

   From d38 (parts.js, parts-world.js), because each film needs them (k.dos has a new option, H; k.dot takes a colour for its tile):
     k.COL, k.num, k.duo, k.dos, k.see, k.fade, k.dot, k.along, k.ring
   New:
     k.exit      the number that a program gives back           k.codes    the strip with some exit codes, for the corner of a step
     k.run, k.runStep, k.runLog, k.runLine                      the page of a run in GitHub Actions
     k.pipe      a pipe between two things                      k.folder, k.file     a folder, a file with its name
     k.roll, k.rollTo     a number that counts                  k.grid     many small squares, some of them marked
     k.gauge, k.gaugeTo   a scale with a value and a limit that moves
     k.anatomy   a command, large, each word with its name      k.scan     a mark that goes over the lines of a file */
(function () {
  var k = KIT, t = k.work, part = k.part, text = k.text, KP = t.KP, B = t.B, NAVY = k.NAVY, GOOD = '#3F8F5F', BAD = '#B4553F', T20 = 'font-size:20px;font-weight:600';
  k.COL = { BLUE: ['#DCE5F4', '#8DA3C4'], OK: ['#E3EFE3', '#7FA487'], RED: ['#F6E9E3', '#C79C8C'], GREY: ['#EEF0F4', '#AEB8CB'] };

  // signs that must stay as they are typed: k.apart('~&gt;') inside a code text. The code font joins ~>, rw------- and [INFO], and the engine asks for it with !important
  k.apart = function (s) { return '<tspan style="font-feature-settings:\'calt\' 0,\'liga\' 0!important">' + s + '</tspan>'; };
  // ---- from d38
  // a round number: k.num(112, 160, 1, { on: 1 }). (x, y) is its middle
  k.num = function (x, y, n, o) { return part('<circle cx="' + x + '" cy="' + y + '" r="15" fill="' + NAVY + '"/><text x="' + x + '" y="' + (y + 7.4) + '" text-anchor="middle" style="font-size:21px;font-weight:700;fill:#fff">' + n + '</text>', KP(o)); };
  // a card with two lines, 94 high. c: the colour of its bar, f: the style of the second line, o2: the second line comes at its own word. k.duo(96, 400, 372, 'The order', 'Six cartons', { on: 2, wait: '@tells' })
  k.duo = function (x, y, w, a, b, o, c, f, o2) {
    if (k.tw2(a, 24, 650) + 42 > w || k.tw(b) + 42 > w) throw new Error('card too narrow: ' + a + ' / ' + b);
    return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="106" rx="13"/><rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="94" rx="10"/><path d="M' + x + ',' + (y + 10) + ' v74" stroke="' + (c || NAVY) + '" stroke-width="4" stroke-linecap="round"/>' + text(x + 24, y + 39, a, B), KP(o)) + part(text(x + 24, y + 73, b, f || { c: 'k' }), KP(o2 || Object.assign({}, o, { now: [] })));
  };
  // dos and don'ts, two columns: a rule is [head line, reason, sentence, word of the head, word of the reason]. f.H: the height of one rule (140; 122 leaves room for a line below)
  k.dos = function (yes, no, f) {
    var s = '', W = 532, X = [96, 652], Y = 116, HD = 60, H = f && f.H || 140, first = Math.min.apply(null, no.map(function (r) { return r[2]; }));
    [['Do', '#E3EFE3', yes], ['Do not', '#F6E9E3', no]].forEach(function (c, j) { var x = X[j], n = c[2].length;
      s += part('<rect class="sheet" x="' + x + '" y="' + Y + '" width="' + W + '" height="' + (HD + n * H + 6) + '" rx="12"/><path d="M' + x + ',' + (Y + HD) + ' V' + (Y + 12) + ' a12,12 0 0 1 12,-12 H' + (x + W - 12) + ' a12,12 0 0 1 12,12 V' + (Y + HD) + ' Z" fill="' + c[1] + '"/>' + text(x + 28, Y + 39, c[0], B), KP({ on: j ? first : 0, wait: 0 }));
      c[2].forEach(function (r, i) { var y = Y + HD + 4 + i * H, m = (H - 32) / 2; if (k.tw2(r[0], 24, 650) + 76 > W || k.tw(r[1]) + 76 > W) throw new Error('card too narrow: ' + r[0] + ' / ' + r[1]);
        if (i) s += part('<path d="M' + (x + 24) + ',' + y + ' H' + (x + W - 24) + '" stroke="#E3E7EF" stroke-width="1.6"/>', KP({ on: j ? first : 0, wait: 0 }));
        s += part('<rect class="hl' + (j ? ' hbad' : '') + '" x="' + (x + 10) + '" y="' + (y + 16) + '" width="' + (W - 20) + '" height="' + (H - 32) + '" rx="9"/>' + (j ? k.xmark(x + 36, y + m - 1) : k.tick(x + 35, y + m - 1)) + text(x + 62, y + m + 7, r[0], B), KP({ on: r[2], now: [r[2]], wait: r[3] })) + t.txt(x + 62, y + m + 43, r[1], { on: r[2], wait: r[4] }, { c: 'k' }); }); });
    return s;
  };
  // show or hide a group with an id at once: k.see('box', n >= 3). Fade it at a time: k.fade('box', mv, k.when(3, '@goes', 0), 0)
  k.see = function (id, on) { k.fly(id, false, [[0, [0, 0], on ? 1 : 0]]); };
  k.fade = function (id, mv, at, on, ms) { var a = on ? 0 : 1, b = on ? 1 : 0; k.fly(id, mv, [[0, [0, 0], a], [at, [0, 0], a], [at + (ms || 260), [0, 0], b]]); };
  // a thing that goes along a line: a dot (c = its colour) or a tile (tile = a name of k.known). In go: k.along('id', 'M100,200 H400', mv, k.when(3, '@goes', 0), 900). Hide it in each other sentence with k.see(id, 0)
  k.dot = function (id, c, tile) { return part('<g id="' + id + '">' + (tile ? k.known(tile, 0, 0, 38, c ? { c: c } : 0) : '<g class="own"><circle r="10" fill="#fff"/><circle r="7.500" fill="' + (c || '#2F74DA') + '"/></g>') + '</g>', { on: 0, cls: 'keep' }); };
  k.along = function (id, d, mv, at, ms) {
    if (!mv) { k.see(id, 0); return; } var p = document.createElementNS('http://www.w3.org/2000/svg', 'path'); p.setAttribute('d', d); var T = p.getTotalLength(), M = 18, i, P = function (f) { var q = p.getPointAtLength(T * f); return [q.x, q.y]; }, K = [[0, P(0), 0], [at, P(0), 0]];
    for (i = 0; i <= M; i++) { var f = i / M; K.push([at + 80 + ms * f, P(f < .5 ? 2 * f * f : 1 - 2 * (1 - f) * (1 - f)), 1]); } K.push([at + ms + 200, P(1), 0]); k.fly(id, mv, K);
  };
  // a blue frame around a thing
  k.ring = function (x, y, w, h, r, o) { return part('<rect class="own" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="' + (h + 12) + '" rx="' + (r + 6) + '" fill="none" stroke="#4F8AEA" stroke-opacity=".75" stroke-width="6"/>', KP(Object.assign({ now: [] }, o))); };

  // ---- new
  // the exit code of a program: a tile with the number, green for 0 and red for all others. (x, y) is its middle. f.z: its size (76), f.cap: words below it, f.id: for a movement, f.c: another colour
  //   k.exit(300, 200, 2, { on: 3, wait: '@two' }, { cap: 'exit code' })
  k.exit = function (x, y, n, o, f) {
    f = f || {}; var z = f.z || 76, w = Math.max(z, k.tw2(String(n), z * .54, 700) + z * .5);
    return part('<g' + (f.id ? ' id="' + f.id + '"' : '') + '><rect class="hl" x="' + (x - w / 2 - 6) + '" y="' + (y - z / 2 - 6) + '" width="' + (w + 12) + '" height="' + (z + 12) + '" rx="' + (z * .26 + 6) + '"/><g class="own"><rect x="' + (x - w / 2) + '" y="' + (y - z / 2) + '" width="' + w + '" height="' + z + '" rx="' + z * .26 + '" fill="' + k.twoTone(f.c || (String(n) === '0' ? GOOD : BAD)) + '"/><text x="' + x + '" y="' + (y + z * .195) + '" text-anchor="middle" style="font-size:' + z * .54 + 'px;font-weight:700;fill:#fff">' + n + '</text></g>' + (f.cap ? text(x, y + z / 2 + 28, f.cap, { a: 'middle', s: T20 }) : '') + '</g>', KP(o));
  };
  // a strip with the agreed exit codes, 104 high, for the corner of a step. rows: [[0, 'Good', ['14@zero']], [1, 'Shop', []], ...]: the number, one word, and when it lights up
  k.codes = function (x, y, w, rows, o, head) {
    var n = rows.length, hw = head === 0 ? 0 : 124, g = (w - hw - 12) / n, s = part('<rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="104" rx="14"/>' + (hw ? text(x + 22, y + 46, (head || 'Exit code').split(' ')[0], B) + text(x + 22, y + 76, (head || 'Exit code').split(' ')[1] || '', B) : ''), KP(o));
    rows.forEach(function (r, i) { var cx = x + hw + g * (i + .5), c = String(r[0]) === '0' ? GOOD : BAD;
      s += part('<rect class="hl" x="' + (cx - g / 2 + 4) + '" y="' + (y + 7) + '" width="' + (g - 8) + '" height="90" rx="12"/><g class="own"><rect x="' + (cx - 23) + '" y="' + (y + 13) + '" width="46" height="46" rx="13" fill="' + k.twoTone(c) + '"/><text x="' + cx + '" y="' + (y + 45) + '" text-anchor="middle" style="font-size:25px;font-weight:700;fill:#fff">' + r[0] + '</text></g>' + text(cx, y + 84, r[1], { a: 'middle', s: T20 }), KP(Object.assign({}, o, { now: r[2] || [] }))); });
    return s;
  };

  // the page of a run in GitHub Actions: head with the repository, the name of the workflow and its state; at the left the steps, at the right the dark log of the open step.
  //   s += k.run(96, 350, 1088, 280, 'fjord-shop / log-report', 'Shop report', { on: 1 })
  //   s += k.runStep(96 + 12, 440, 330, 'Error report', 'ok' | 'bad' | 'busy' | 'wait', { on: 3, off: '4@red', now: [...] })      40 high, y is its middle
  //   s += k.runLog(460, 404, 710, 212, { on: 3 }) + k.runLine(472, 430, 686, 'Error: Process completed with exit code 2.', { on: 4 }, 1)      12 units for each letter, 30 for each line
  var G = k.real.gh, gx = function (x, y, s, z, c, w, a) { return '<text x="' + x + '" y="' + y + '"' + (a ? ' text-anchor="' + a + '"' : '') + ' style="font-size:' + z + 'px;fill:' + c + ';font-weight:' + (w || 560) + '">' + s + '</text>'; };
  k.run = function (x, y, w, h, repo, title, o) {
    var a = repo.split(' / '), rw = k.tw2(a[0], 20, 500);
    return part('<rect class="hl" x="' + (x - 7) + '" y="' + (y - 7) + '" width="' + (w + 14) + '" height="' + (h + 14) + '" rx="18"/><rect class="own" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="12" fill="#fff" stroke="' + G.edge + '" stroke-width="1.400" filter="url(#lift)"/><g class="own"><path d="M' + x + ',' + (y + 44) + ' V' + (y + 12) + ' a12,12 0 0 1 12,-12 H' + (x + w - 12) + ' a12,12 0 0 1 12,12 V' + (y + 44) + ' Z" fill="' + G.bar + '" stroke="' + G.edge + '" stroke-width="1.400"/>' + k.logo('github', x + 26, y + 22, 25) + gx(x + 48, y + 29, a[0], 20, G.soft, 500) + gx(x + 48 + rw + 8, y + 29, '/', 20, '#A3ACB7', 500) + gx(x + 48 + rw + 22, y + 29, a[1], 20, G.ink, 650) + gx(x + w - 18, y + 29, title, 20, G.ink, 600, 'end') + '</g>', KP(o));
  };
  var STATE = { ok: function (x, y) { return '<circle cx="' + x + '" cy="' + y + '" r="11" fill="' + G.green + '"/><path d="M' + (x - 5) + ',' + (y + .4) + ' l3.700,3.800 l6.500,-7.600" fill="none" stroke="#fff" stroke-width="2.500" stroke-linecap="round" stroke-linejoin="round"/>'; },
    bad: function (x, y) { return '<circle cx="' + x + '" cy="' + y + '" r="11" fill="#B4553F"/><path d="M' + (x - 4) + ',' + (y - 4) + ' l8,8 m0,-8 l-8,8" stroke="#fff" stroke-width="2.500" stroke-linecap="round"/>'; },
    busy: function (x, y) { return '<circle cx="' + x + '" cy="' + y + '" r="9.500" fill="none" stroke="#E3C98A" stroke-width="3.400"/><path d="M' + x + ',' + (y - 9.5) + ' a9.500,9.500 0 0 1 9.500,9.500" fill="none" stroke="#A87B1E" stroke-width="3.400" stroke-linecap="round"/>'; },
    wait: function (x, y) { return '<circle cx="' + x + '" cy="' + y + '" r="9.500" fill="none" stroke="#A3ACB7" stroke-width="2.200" stroke-dasharray="4 4"/>'; } };
  k.runStep = function (x, y, w, name, state, o, right) { return part('<rect class="hl' + (state === 'bad' ? ' hbad' : '') + '" x="' + x + '" y="' + (y - 21) + '" width="' + w + '" height="42" rx="8"/><g class="own">' + STATE[state](x + 22, y) + gx(x + 44, y + 7.6, name, 21, state === 'wait' ? G.soft : G.ink, 560) + (right ? gx(x + w - 12, y + 7.6, right, 20, G.soft, 500, 'end') : '') + '</g>', KP(o)); };
  k.runLog = function (x, y, w, h, o) { return part('<rect class="own" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="9" fill="#15171A"/>', KP(Object.assign({ now: [] }, o))); };
  k.runLine = function (x, y, w, s, o, bad) { return part('<rect class="hl ' + (bad ? 'hdel' : 'hterm') + '" x="' + x + '" y="' + (y - 15) + '" width="' + w + '" height="30" rx="5"/><text class="mono cc" xml:space="preserve" x="' + (x + 10) + '" y="' + (y + 7) + '"' + (bad ? ' style="fill:#F4A79A"' : '') + '>' + s + '</text>', Object.assign({ cls: 'code dark' }, o)); };

  // a pipe along a line, for a stream of text: k.pipe('M300,200 H620', '#3F74C4', { on: 2 }). f.w: its thickness (24). It lies under the things at its ends, so draw it before them
  var tone = function (h, to, a) { return '#' + [1, 3, 5].map(function (i) { return Math.round(parseInt(h.substr(i, 2), 16) * (1 - a) + parseInt(to.substr(i, 2), 16) * a).toString(16).padStart(2, '0'); }).join(''); };
  k.pipe = function (d, c, o, f) { var w = f && f.w || 24, P = function (col, z, x) { return '<path d="' + d + '" fill="none" stroke="' + col + '" stroke-width="' + z + '" stroke-linejoin="round"' + (x || '') + '/>'; }; return part('<g class="own">' + P(tone(c, '#0B1B3A', .25), w) + P(tone(c, '#FFFFFF', .62), w - 3.6) + P('#FFFFFF', w * .22, ' stroke-opacity=".7" transform="translate(0 ' + -w * .22 + ')"') + '</g>', KP(o)); };

  // a folder with its name on the tab, w x h. state 'bad': clay. Files stand in it with k.file
  k.folder = function (x, y, w, h, name, o, state) { var c = state === 'bad' ? ['#F6E4DE', '#C98F80', '#EBCDC4'] : ['#E9F0FB', '#8DA3C4', '#CBDAF1'], tw = k.tw2(name, 22, 650) + 74; return part('<rect class="hl" x="' + (x - 7) + '" y="' + (y - 7) + '" width="' + (w + 14) + '" height="' + (h + 14) + '" rx="20"/><g class="own"><path d="M' + x + ',' + (y + 60) + ' V' + (y + 14) + ' a14,14 0 0 1 14,-14 H' + (x + tw - 18) + ' q10,0 14,9 l6,14 q3,7 12,7 H' + (x + w - 14) + ' a14,14 0 0 1 14,14 V' + (y + 60) + ' Z" fill="' + c[2] + '" stroke="' + c[1] + '" stroke-width="1.600"/><rect x="' + x + '" y="' + (y + 42) + '" width="' + w + '" height="' + (h - 42) + '" rx="14" fill="' + c[0] + '" stroke="' + c[1] + '" stroke-width="1.600"/><path d="M' + (x + 20) + ',' + (y + 14) + ' h7 l3,3 h10 v12 h-20 z" fill="' + c[1] + '"/></g>' + text(x + 50, y + 29, name, { s: 'font-size:22px;font-weight:650' }), KP(o)); };
  // a file: its sign and its name in the font of the code, 52 high. f.id: for a movement, f.icon: a name of k.known (source), f.w: a fixed width. It gives { s, w }
  k.file = function (x, y, name, o, f) { f = f || {}; var w = f.w || name.length * 12.1 + 72; return { w: w, s: part('<g' + (f.id ? ' id="' + f.id + '"' : '') + '><rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="64" rx="16"/><rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="52" rx="11"/>' + k.known(f.icon || 'source', x + 30, y + 26, 34) + '<text class="mono" x="' + (x + 56) + '" y="' + (y + 33) + '" style="font-size:20px">' + name + '</text></g>', KP(o)) }; };

  // a number that counts: k.roll('cnt', 900, 300, [0, 1, 2, 11], 64, { on: 2 }) draws it, (x, y) = the right end of its base line, or its middle with f.a = 'middle'. In EACH go: k.rollTo('cnt', 4, mv, start, [[ms, index], ...]): start = the index before this sentence; with mv false the last index stands there
  k.roll = function (id, x, y, list, z, o, f) { f = f || {}; return part(list.map(function (n, i) { return '<g id="' + id + i + '"><text x="' + x + '" y="' + y + '" text-anchor="' + (f.a || 'end') + '" style="font-size:' + z + 'px;font-weight:700;fill:' + (f.c || '#1F2A44') + '">' + n + '</text></g>'; }).join(''), KP(o)); };
  k.rollTo = function (id, len, mv, start, keys) {
    var end = keys && keys.length ? keys[keys.length - 1][1] : start, i; for (i = 0; i < len; i++) { if (!mv || !keys || !keys.length) { k.see(id + i, i === end); continue; }
      var K = [[0, [0, 0], i === start ? 1 : 0, 'steps(1,end)']]; keys.forEach(function (q) { K.push([q[0], [0, 0], q[1] === i ? 1 : 0, 'steps(1,end)']); }); K.push([keys[keys.length - 1][0] + 20, [0, 0], i === end ? 1 : 0]); k.fly(id + i, mv, K); }
  };
  // n small squares in rows, for "so many of so many". pick = [indexes] draws only these. k.grid(800, 130, 17, 238, 22, '#C9D5E8', { on: 2 }) and over it k.grid(800, 130, 17, 238, 22, '#B4553F', { on: 2, wait: '@errors' }, { pick: [18, 37] })
  k.grid = function (x, y, cols, n, pitch, c, o, f) { var s = '', i, z = pitch - 5, P = f && f.pick; for (i = 0; i < n; i++) if (!P || P.indexOf(i) > -1) s += '<rect x="' + (x + i % cols * pitch) + '" y="' + (y + Math.floor(i / cols) * pitch) + '" width="' + z + '" height="' + z + '" rx="4" fill="' + c + '"' + (f && f.ring ? ' stroke="' + f.ring + '" stroke-width="3"' : '') + '/>'; return part('<g class="own">' + s + '</g>', KP(o)); };

  // a scale from 0 to max with a value (a needle) and a limit that moves: green below the limit, red above it. o: when it comes. It is 40 high; the numbers stand below it, the value above it needs 84, the sign of the limit below it 110.
  //   s += k.gauge('g14', 160, 230, 960, 6, 4.6, '4.6%', { on: 0 }, { limit: { on: 2, wait: '@normal' } });   in EACH go: k.gaugeTo('g14', mv, 1, [[ms, 5]])   the limit before this sentence, and where it goes
  var GA = {};
  k.gauge = function (id, x, y, w, max, v, name, o, f) {
    f = f || {}; var X = function (q) { return x + w * q / max; }, i, s = ''; GA[id] = { w: w, max: max };
    s += part('<defs><clipPath id="' + id + 'c"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="40" rx="12"/></clipPath></defs><g class="own"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="40" rx="12" fill="#DDE5F1"/></g>' + Array.from({ length: max + 1 }, function (_, q) { return '<path d="M' + X(q) + ',' + (y + 46) + ' v10" stroke="#8794AE" stroke-width="2" stroke-linecap="round"/>' + text(X(q), y + 82, q + '%', { a: 'middle', s: 'font-size:22px;font-weight:600' }); }).join(''), KP(o));
    s += part('<g clip-path="url(#' + id + 'c)" class="own"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="40" fill="#E9B3A4"/><g id="' + id + 'g"><rect x="' + (x - w) + '" y="' + y + '" width="' + w + '" height="40" fill="#9CCBB0"/></g></g>', KP(f.limit || o));
    s += part('<g id="' + id + 'l"><rect class="hl" x="' + (x - 80) + '" y="' + (y + 86) + '" width="160" height="56" rx="16"/><g class="own"><path d="M' + x + ',' + (y - 10) + ' V' + (y + 56) + '" stroke="#1F3A78" stroke-width="5" stroke-linecap="round"/><rect x="' + (x - 74) + '" y="' + (y + 92) + '" width="148" height="44" rx="12" fill="#1F3A78"/><path d="M' + (x - 9) + ',' + (y + 93) + ' l9,-8 l9,8 z" fill="#1F3A78"/><text x="' + x + '" y="' + (y + 122) + '" text-anchor="middle" style="font-size:23px;font-weight:650;fill:#fff">The limit</text></g></g>', KP(Object.assign({}, f.limit || o, { now: f.now || [] })));
    var W = k.tw2(name, 32, 700) + 44, vx = X(v); s += part('<rect class="hl" x="' + (vx - W / 2 - 6) + '" y="' + (y - 84) + '" width="' + (W + 12) + '" height="66" rx="17"/><rect class="sheet" x="' + (vx - W / 2) + '" y="' + (y - 78) + '" width="' + W + '" height="54" rx="13"/>' + text(vx, y - 40, name, { a: 'middle', s: 'font-size:32px;font-weight:700' }) + '<g class="own"><path d="M' + (vx - 13) + ',' + (y - 20) + ' h26 l-13,19 z" fill="#1F2A44"/><path d="M' + vx + ',' + (y - 4) + ' v44" stroke="#1F2A44" stroke-width="4"/></g>', KP(Object.assign({}, o, { now: f.value || [] })));
    return s;
  };
  k.gaugeTo = function (id, mv, start, keys) { var g = GA[id], P = function (q) { return [g.w * q / g.max, 0]; }, K = [[0, P(start), 1]], at = start; (keys || []).forEach(function (q) { K.push([q[0], P(at), 1, 'cubic-bezier(.45,0,.2,1)'], [q[0] + 900, P(q[1]), 1]); at = q[1]; }); if (!mv) K = [[0, P(at), 1]]; k.fly(id + 'g', mv, K); k.fly(id + 'l', mv, K); };

  // a command, large, cut into its parts: each part has its own block and its name below. y = the middle of the blocks, 58 high; the names stand 72 lower. c: the colour of the block. It gives { s, x: [...], w: [...] } with the place of each block
  //   k.anatomy(140, 260, [['uv run logsum.py', 'The script', { on: 2 }, '#46536C'], ['shop/access.log', 'An argument', { on: 3 }, '#2F6FD8', { on: 3, wait: '@argument' }]]);      the fifth value: the name comes at its own word
  k.anatomy = function (x, y, rows, f) {
    f = f || {}; var z = f.z || 26, g = f.gap || 18, s = '', X = [], W = []; rows.forEach(function (r) { var w = r[0].length * z * .6 + 34, cx = x + w / 2; X.push(x); W.push(w);
      s += part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 35) + '" width="' + (w + 12) + '" height="70" rx="18"/><g class="own"><rect x="' + x + '" y="' + (y - 29) + '" width="' + w + '" height="58" rx="13" fill="' + k.twoTone(r[3]) + '"/><text class="mono" x="' + (x + 17) + '" y="' + (y + z * .35) + '" style="font-size:' + z + 'px;fill:#fff">' + r[0] + '</text></g>', KP(r[2]));
      if (r[1]) s += part('<g class="own"><path d="M' + (x + 6) + ',' + (y + 38) + ' v6 q0,7 7,7 H' + (cx - 8) + ' q8,0 8,8 q0,-8 8,-8 H' + (x + w - 13) + ' q7,0 7,-7 v-6" fill="none" stroke="' + r[3] + '" stroke-width="2.400" stroke-linecap="round" stroke-linejoin="round"/></g>' + text(cx, y + 86, r[1], { a: 'middle', s: 'font-weight:650' }), KP(Object.assign({ now: [] }, r[4] || r[2], { now: [] }))); x += w + g; });
    return { s: s, x: X, w: W };
  };
  // a mark that goes over the lines of a file: k.scan('m2', x, y, w, h) draws it at the first line; move it with k.fly('m2', mv, [[ms, [0, 33 * line], 1], ...])
  k.scan = function (id, x, y, w, h, o, c) { return part('<g id="' + id + '" class="own"><rect x="' + x + '" y="' + (y - h / 2) + '" width="' + w + '" height="' + h + '" rx="7" fill="' + (c || '#4680DB') + '" fill-opacity=".2" stroke="' + (c || '#4680DB') + '" stroke-width="2.200"/></g>', KP(Object.assign({ now: [] }, o))); };
})();
