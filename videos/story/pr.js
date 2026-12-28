/* The page of a pull request, as it looks at GitHub (light). Made for d23; d24, d25 and d48 can copy this file or load it as shared. It needs only the engine (real.js, known.js) and lib.js.
   (x, y) is the upper left corner, o = the options of part(): on, off, wait, now. All of it is k.pr.
     R.page(x, y, w, h, o, f)            the page: bar with the repository, title and number, state, the line with the branches. f: { title, no, state: 'Open' | 'Merged' | 'Closed', repo, by, commits, into, from }.
                                         Below w 900 the line has only the two branch names. Without tabs the body begins at y + 146, with tabs at y + 200
     R.state(x, y, 'Merged', o)          another state, laid over the first one: same x, y as the page
     R.tabs(x, y, w, active, o, f)       the four tabs of the page at (x, y) = the corner of the PAGE. active: 0 Conversation, 1 Commits, 2 Checks, 3 Files changed. f.n: the numbers [2, 1, 1, 1]; f.short: only some, e.g. [0, 3]
     R.tab(x, y, w, i, o, f)             a frame around tab i of the same page (blue), when the voice names it
     R.file(x, y, w, h, name, o, f)      the frame of one changed file, its head is 42 high. f.plus, f.minus: the count at the right
     R.line(x, y, w, old, now, html, kind, o)   one line of the diff, 32 high, y = its middle. kind: 'add' green, 'del' red, '' grey. old, now = its numbers, '' for none. One letter is 12 wide, the text begins at x + 104
     R.box(x, y, w, rows, o, f)          the field for a comment that somebody writes: rows = lines of text. 30 for each line, 62 more with its button. f.btn: words of the button (0 = none), f.bad: clay letters
     R.comment(x, y, w, who, rows, o, f) a comment that was sent: portrait, name, lines. 56 + 30 for each line. f.did: the word after the name ('commented')
     R.event(x, y, w, who, words, kind, o)      a line of the conversation, 46 high, y = its middle. kind: 'ok' (approved), 'bad' (requested changes), 'commit', 'eye' (review requested), 'merge'
     R.checks(x, y, w, rows, o)          the box at the foot of the page. rows: [[name, 'ok' | 'bad' | 'busy' | 'wait', words at the right, options], ...], 48 for each row
     R.menu(x, y, w, rows, o, f)         the menu "Review changes": rows [[name, words, options, options of the mark]], 60 for each row; f.pick = [row, options]: the row that stays marked; f.btn: options of the button "Submit review"
     R.btn(x, y, words, kind, o, f)      a button, 42 high. kind: 'green', 'grey', 'off'. f.w: its width. R.bw(words) = its width
     R.side(x, y, w, head, who, words, o, o2)    the part "Reviewers" at the right side of the page; o2: when the name comes
     R.commit(x, y, w, sha, words, o, state)     one row of the tab Commits, 52 high */
(function () {
  var k = KIT, R = k.pr = {}, part = k.part, KP = k.work.KP, G = k.real.gh, f1 = function (v) { return Math.round(v * 10) / 10; };
  var C = R.C = { red: '#CF222E', redBg: '#FFEBE9', redNo: '#FFD7D5', add: '#1A7F37', addBg: '#E6F6EA', addNo: '#CDEFD6', blueBg: '#DDF0FF', grey: '#59636E' };
  var tx = R.tx = function (x, y, s, z, c, w, a) { return '<text x="' + f1(x) + '" y="' + f1(y) + '"' + (a ? ' text-anchor="' + a + '"' : '') + ' style="font-size:' + z + 'px;fill:' + (c || G.ink) + ';font-weight:' + (w || 500) + '">' + s + '</text>'; };
  var mono = function (x, y, s, c, a) { return '<text class="mono" xml:space="preserve" x="' + f1(x) + '" y="' + f1(y) + '"' + (a ? ' text-anchor="' + a + '"' : '') + ' style="font-size:20px;fill:' + (c || G.ink) + '">' + s + '</text>'; };
  var hl = function (x, y, w, h, r, c) { return '<rect class="hl ' + (c || '') + '" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="' + (h + 12) + '" rx="' + (r + 6) + '"/>'; };
  var rect = function (x, y, w, h, r, fill, st, sw) { return '<rect x="' + f1(x) + '" y="' + f1(y) + '" width="' + f1(w) + '" height="' + f1(h) + '" rx="' + r + '" fill="' + fill + '"' + (st ? ' stroke="' + st + '" stroke-width="' + (sw || 1.4) + '"' : '') + '/>'; };
  var head = function (x, y, w, h, r, fill) { return '<path d="M' + x + ',' + (y + h) + ' V' + (y + r) + ' a' + r + ',' + r + ' 0 0 1 ' + r + ',' + -r + ' H' + (x + w - r) + ' a' + r + ',' + r + ' 0 0 1 ' + r + ',' + r + ' V' + (y + h) + ' Z" fill="' + (fill || G.bar) + '" stroke="' + G.edge + '" stroke-width="1.4"/>'; };
  var own = function (s) { return '<g class="own">' + s + '</g>'; };
  var ICON = R.icon = {
    pull: function (x, y, c) { return k.real.pull(x, y, c); },
    ok: function (x, y, c) { return '<circle cx="' + x + '" cy="' + y + '" r="11" fill="' + (c || G.green) + '"/><path d="M' + (x - 5) + ',' + (y + .4) + ' l3.7,3.8 l6.5,-7.6" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>'; },
    bad: function (x, y) { return '<circle cx="' + x + '" cy="' + y + '" r="11" fill="' + C.red + '"/><path d="M' + (x - 4) + ',' + (y - 4) + ' l8,8 m0,-8 l-8,8" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/>'; },
    busy: function (x, y) { return '<circle cx="' + x + '" cy="' + y + '" r="9.5" fill="none" stroke="#E3C98A" stroke-width="3.4"/><path d="M' + x + ',' + (y - 9.5) + ' a9.5,9.5 0 0 1 9.5,9.5" fill="none" stroke="#A87B1E" stroke-width="3.4" stroke-linecap="round"/>'; },
    wait: function (x, y) { return '<circle cx="' + x + '" cy="' + y + '" r="9.5" fill="none" stroke="#A3ACB7" stroke-width="2.2" stroke-dasharray="4 4"/>'; },
    commit: function (x, y, c) { return '<path d="M' + (x - 13) + ',' + y + ' h26" stroke="' + (c || C.grey) + '" stroke-width="2.4"/><circle cx="' + x + '" cy="' + y + '" r="6" fill="#fff" stroke="' + (c || C.grey) + '" stroke-width="2.4"/>'; },
    eye: function (x, y) { return '<path d="M' + (x - 12) + ',' + y + ' q12,-15 24,0 q-12,15 -24,0 Z" fill="none" stroke="' + C.grey + '" stroke-width="2.2" stroke-linejoin="round"/><circle cx="' + x + '" cy="' + y + '" r="3.6" fill="' + C.grey + '"/>'; },
    merge: function (x, y) { return '<circle cx="' + x + '" cy="' + y + '" r="14" fill="' + G.violet + '"/><g transform="translate(' + x + ' ' + y + ') scale(.8)" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round"><circle cx="-5" cy="-7" r="2.7"/><circle cx="-5" cy="7" r="2.7"/><circle cx="7" cy="2" r="2.7"/><path d="M-5,-4 V4 M-5,-4 q1,6 9,6"/></g>'; }
  };
  var ST = { Open: [G.green, 'pull'], Merged: [G.violet, 'pull'], Closed: ['#CF222E', 'pull'] };
  var pill = function (x, y, s) { var w = k.tw2(s, 20, 600) + 50; return rect(x, y, w, 32, 16, ST[s][0]) + ICON.pull(x + 20, y + 16, '#fff') + tx(x + 35, y + 23, s, 20, '#fff', 600); };
  var chip = function (x, y, s) { var w = s.length * 12 + 18; return [rect(x, y, w, 28, 7, C.blueBg) + mono(x + 9, y + 20.6, s, G.blue), w]; };
  R.page = function (x, y, w, h, o, f) {
    f = Object.assign({ title: '5 percent off', no: 12, state: 'Open', repo: 'bookshop / shop', by: 'olivia', commits: 1, into: 'main', from: 'five-percent-off' }, f);
    var a = f.repo.split(' / '), rw = k.tw2(a[0], 20, 500), tw = k.tw2(f.title, 27, 650), px = x + 20 + k.tw2('Merged', 20, 600) + 64, yy = y + 125, s, c, long = w >= 900;
    s = head(x, y, w, 44, 12) + k.logo('github', x + 28, y + 22, 25) + tx(x + 52, y + 29, a[0], 20, G.soft) + tx(x + 61 + rw, y + 29, '/', 20, '#A3ACB7') + tx(x + 76 + rw, y + 29, a[1], 20, G.ink, 650);
    s += tx(x + 20, y + 82, f.title, 27, G.ink, 650) + tx(x + 30 + tw, y + 82, '#' + f.no, 27, G.soft, 400) + pill(x + 20, y + 102, f.state);
    if (long) { var q = [f.by, 'wants to merge ' + f.commits + (f.commits === 1 ? ' commit' : ' commits') + ' into']; if (f.state === 'Merged') q[1] = 'merged ' + f.commits + (f.commits === 1 ? ' commit' : ' commits') + ' into'; s += tx(px, yy, q[0], 20, G.ink, 650); px += k.tw2(q[0], 20, 650) + 7; s += tx(px, yy, q[1], 20, G.soft); px += k.tw2(q[1], 20, 500) + 9; }
    c = chip(px, y + 104, f.into); s += c[0]; px += c[1] + 9; s += long ? tx(px, yy, 'from', 20, G.soft) : '<path d="M' + (px + 20) + ',' + (y + 118) + ' h-18 m6,-6 l-6,6 l6,6" fill="none" stroke="' + G.soft + '" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>'; px += long ? k.tw2('from', 20, 500) + 9 : 30; c = chip(px, y + 104, f.from); s += c[0];
    if (px + c[1] > x + w - 6) throw new Error('page of the pull request too narrow: ' + w);
    return part(hl(x, y, w, h, 12) + '<rect class="own" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="12" fill="#fff" stroke="' + G.edge + '" stroke-width="1.4" filter="url(#lift)"/>' + own(s), KP(o));
  };
  R.state = function (x, y, st, o) { return part(own(rect(x + 18, y + 100, 126, 36, 4, '#fff') + pill(x + 20, y + 102, st)), KP(o)); };
  var TABS = ['Conversation', 'Commits', 'Checks', 'Files changed'], lay = function (x, f) { f = f || {}; var at = x + 14, n = f.n || [0, 1, 1, 1], L = []; (f.short || [0, 1, 2, 3]).forEach(function (i) { var w = k.tw2(TABS[i], 20, 560) + 24 + 36; L[i] = [at, w, n[i]]; at += w + 4; }); L.end = at; return L; };
  R.tabs = function (x, y, w, act, o, f) {
    var L = lay(x, f), s = '<path d="M' + x + ',' + (y + 190) + ' h' + w + '" stroke="' + G.edge + '" stroke-width="1.4"/>'; if (L.end > x + w) throw new Error('tabs too wide: ' + (L.end - x) + ' for ' + w);
    TABS.forEach(function (t, i) { var q = L[i]; if (!q) return; var a = i === act; if (a) s += rect(q[0], y + 152, q[1], 39, 8, '#fff', G.edge) + rect(q[0] + 1, y + 186, q[1] - 2, 6, 0, '#fff') + rect(q[0] + 8, y + 150.6, q[1] - 16, 3, 1.5, '#FD8C73'); s += tx(q[0] + 12, y + 178, t, 20, a ? G.ink : G.soft, a ? 650 : 500) + rect(q[0] + q[1] - 34, y + 161, 26, 24, 12, '#E8ECF0') + tx(q[0] + q[1] - 21, y + 179.6, q[2], 20, G.ink, 500, 'middle'); });
    return part(own(s), KP(Object.assign({ now: [] }, o)));
  };
  R.tab = function (x, y, w, i, o, f) { var q = lay(x, f)[i]; return k.ring(q[0], y + 152, q[1], 38, 8, o); };
  R.file = function (x, y, w, h, name, o, f) { f = f || {}; return part(hl(x, y, w, h, 9) + own(rect(x, y, w, h, 9, '#fff', G.edge) + head(x, y, w, 42, 9) + '<path d="M' + (x + 18) + ',' + (y + 17) + ' l6,6 l6,-6" fill="none" stroke="' + G.soft + '" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>' + mono(x + 42, y + 28.5, name) + (f.plus !== undefined ? tx(x + w - 50, y + 28.5, '+' + f.plus, 20, C.add, 650, 'end') + tx(x + w - 18, y + 28.5, '−' + f.minus, 20, C.red, 650, 'end') : '')), KP(o)); };
  R.line = function (x, y, w, a, b, s, kind, o) {
    var q = { add: [C.addBg, C.addNo, '+', C.add], del: [C.redBg, C.redNo, '-', C.red] }[kind] || ['#fff', '#fff', ' ', G.soft];
    return part(own(rect(x + 1, y - 16, w - 2, 32, 0, q[0]) + rect(x + 1, y - 16, 76, 32, 0, q[1]) + mono(x + 34, y + 7, a, G.soft, 'end') + mono(x + 70, y + 7, b, G.soft, 'end') + mono(x + 85, y + 7, q[2], q[3])) + '<rect class="hl' + (kind === 'del' ? ' hbad' : '') + '" x="' + (x + 99) + '" y="' + (y - 15) + '" width="' + (w - 103) + '" height="30" rx="5"/>' + mono(x + 104, y + 7, s, kind ? G.ink : '#57606A'), KP(Object.assign({ now: [] }, o)));
  };
  R.bw = function (s) { return Math.round(k.tw2(s, 21, 600) + 36); };
  var btn = function (x, y, s, kind, w) { var c = { green: [G.green, '#fff', '#1A7435'], grey: ['#F3F5F8', G.ink, G.edge], off: ['#EEF1F4', '#9AA4AF', '#DDE3E9'] }[kind || 'green']; return rect(x, y, w || R.bw(s), 42, 9, c[0], c[2]) + tx(x + (w || R.bw(s)) / 2, y + 28.4, s, 21, c[1], 600, 'middle'); };
  R.btn = function (x, y, s, kind, o, f) { var w = f && f.w || R.bw(s); return part(hl(x, y, w, 42, 9) + own(btn(x, y, s, kind, w)), KP(o)); };
  R.box = function (x, y, w, rows, o, f) { f = f || {}; var h = 20 + rows.length * 30; return part(hl(x, y, w, h + (f.btn === 0 ? 0 : 62), 9) + own(rect(x, y, w, h + (f.btn === 0 ? 0 : 62), 9, '#fff', G.edge) + rect(x + 10, y + 10, w - 20, h - 6, 7, '#fff', G.blue, 2)) + rows.map(function (t, i) { return tx(x + 24, y + 38 + i * 30, t, 22, f.bad ? '#8E3A26' : G.ink, 560); }).join('') + (f.btn === 0 ? '' : own(btn(x + w - 12 - R.bw(f.btn || 'Start a review'), y + h + 12, f.btn || 'Start a review', 'green'))), KP(o)); };
  R.comment = function (x, y, w, who, rows, o, f) { f = f || {}; var h = 56 + rows.length * 30, nm = who.toLowerCase(); return part(hl(x, y, w, h, 9) + own(rect(x, y, w, h, 9, '#fff', G.edge) + k.ink.portrait(x + 30, y + 44, .5, who, 1, {})) + tx(x + 58, y + 32, nm, 21, G.ink, 650) + tx(x + 66 + k.tw2(nm, 21, 650), y + 32, f.did || 'commented', 20, G.soft) + rows.map(function (t, i) { return tx(x + 58, y + 65 + i * 30, t, 22, G.ink, 560); }).join(''), KP(o)); };
  R.event = function (x, y, w, who, words, kind, o) { var nm = who.toLowerCase(), c = { ok: 'ok', bad: 'bad', commit: 'commit', eye: 'eye', merge: 'merge' }[kind]; return part('<rect class="hl' + (kind === 'bad' ? ' hbad' : '') + '" x="' + x + '" y="' + (y - 23) + '" width="' + w + '" height="46" rx="9"/>' + own(ICON[c](x + 24, y)) + tx(x + 50, y + 7.4, nm, 21, G.ink, 650) + tx(x + 57 + k.tw2(nm, 21, 650), y + 7.4, words, 21, G.soft), KP(o)); };
  R.checks = function (x, y, w, rows, o) {
    var h = rows.length * 48; return part(hl(x, y, w, h, 9) + own(rect(x, y, w, h, 9, '#fff', G.edge)), KP(Object.assign({}, o, { now: [] }))) + rows.map(function (r, i) { var yy = y + 24 + i * 48; return part((i ? '<path d="M' + x + ',' + (yy - 24) + ' h' + w + '" stroke="' + G.edge + '" stroke-width="1.4"/>' : '') + '<rect class="hl' + (r[1] === 'bad' ? ' hbad' : '') + '" x="' + (x + 5) + '" y="' + (yy - 19) + '" width="' + (w - 10) + '" height="38" rx="7"/>' + own(ICON[r[1]](x + 26, yy)) + tx(x + 48, yy + 7.4, r[0], 21, G.ink, 650) + (r[2] ? tx(x + w - 16, yy + 7.4, r[2], 20, G.soft, 500, 'end') : ''), KP(r[3] || o)); }).join('');
  };
  R.menu = function (x, y, w, rows, o, f) {
    f = f || {}; var h = 52 + rows.length * 60 + 62, s = part(hl(x, y, w, h, 12) + own('<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="12" fill="#fff" stroke="' + G.edge + '" stroke-width="1.4" filter="url(#lift)"/>' + head(x, y, w, 46, 12) + tx(x + 20, y + 31, 'Review changes', 21, G.ink, 650)), KP(o));
    rows.forEach(function (r, i) { var yy = y + 52 + i * 60 + 30; s += part('<rect class="hl" x="' + (x + 8) + '" y="' + (yy - 28) + '" width="' + (w - 16) + '" height="56" rx="9"/>' + own('<circle cx="' + (x + 32) + '" cy="' + yy + '" r="9" fill="#fff" stroke="#8B949E" stroke-width="1.8"/>') + tx(x + 54, yy - 3, r[0], 21, G.ink, 650), KP(r[2] || o)) + part(tx(x + 54, yy + 21, r[1], 20, G.soft), KP(Object.assign({}, r[3] || r[2] || o, { now: [] }))); });
    if (f.pick) s += part(own('<circle cx="' + (x + 32) + '" cy="' + (y + 82 + f.pick[0] * 60) + '" r="9" fill="#fff" stroke="' + G.blue + '" stroke-width="2"/><circle cx="' + (x + 32) + '" cy="' + (y + 82 + f.pick[0] * 60) + '" r="5" fill="' + G.blue + '"/>'), KP(Object.assign({ now: [] }, f.pick[1])));
    return s + R.btn(x + w - 14 - R.bw('Submit review'), y + h - 54, 'Submit review', 'green', f.btn || Object.assign({}, o, { now: [] }));
  };
  R.side = function (x, y, w, h, who, words, o, o2) { return part(own('<path d="M' + x + ',' + (y + 84) + ' h' + w + '" stroke="' + G.edge + '" stroke-width="1.4"/>') + tx(x, y + 22, h, 21, G.soft, 650), KP(Object.assign({}, o, { now: [] }))) + part('<rect class="hl" x="' + (x - 8) + '" y="' + (y + 32) + '" width="' + (w + 16) + '" height="46" rx="9"/>' + own(k.ink.portrait(x + 16, y + 70, .46, who, 1, {})) + tx(x + 42, y + 62, who.toLowerCase(), 21, G.ink, 650) + (words ? tx(x + w, y + 62, words, 20, G.soft, 500, 'end') : ''), KP(o2 || o)); };
  R.commit = function (x, y, w, sha, words, o, state) { return part(hl(x, y, w, 52, 9) + own(rect(x, y, w, 52, 9, '#fff', G.edge) + ICON.commit(x + 28, y + 26) + (state ? ICON[state](x + w - 130, y + 26) : '')) + tx(x + 54, y + 33.4, words, 21, G.ink, 600) + mono(x + w - 14, y + 33, sha, G.soft, 'end'), KP(o)); };
})();
