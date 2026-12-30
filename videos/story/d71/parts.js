/* What only this film has (all in k.NM, here D; the data are in parts-data.js): numbers as columns, one line of numbers with its distances and its band, one sheet with a field for each hour of four weeks, the water gauge, the stock list, the bakery.
   o = the options of part(). id = a name that stands only one time in the film.
     D.P(svg, o)                                  a finished part, with no highlight if o.now is not there
     D.big, D.mono, D.sheet, D.panel(x, y, w, h, kind, r)     words, white sheets, coloured fields ('good', 'bad', 'blue', 'grey', 'warn')
     D.words(x, y, w, h, [lines], o, kind)        a coloured field with lines of words in its middle
     D.pill(x, y, words, kind, z)                 a small round label (svg), (x, y) = its middle
     D.col(id, x, base, w, h, number, o, f)       one column with its number on top. f: { kind, label: words below, z, low: 1 = the number stands in its foot }
     D.axis(x, y, w, min, max, step, o)           the line of numbers. It gives { s, X }
     D.dot(x, y, kind, r)                         one hour on this line (svg)
     D.reach(x1, x2, y, words, o, c)              the distance between two places, as an arrow with its length
     D.sheet4(o)                                  the sheet of four weeks: 28 days, 24 hours. D.cell(n) = the corner of a field; D.G = its places
     D.fields(list, o, kind)                      some fields of it: 'bad' the shop was broken, 'grey', 'holiday'
     D.bells(list, o, kind)                       bells on some fields: 'false' red, 'found' green
     D.count(y, kind, value, words, o)            the count at the right of the sheet, 84 high
     D.term(x, y, w, h, o) and D.line(...)        the terminal of this film
     D.gauge(d, x, y, w, h)                       the water gauge, as a set of drawings; d = the drawing tools
     D.stock(x, y, z, state, o)                   the stock list: 'full', 'half', 'ok'
     D.cal(x, y, z, word, kind)                   a page of a calendar (svg); on a small one the word stands below it
     D.time(x, y, 'HH:MM', o, off)                a small clock with its time
     D.BAKE                                       the bakery: room(o), baker(id, o), at(u, v, z) */
(function () {
  var k = KIT, P = PRO, K = P.K, Q = P.Q, t = k.work, part = k.part, text = k.text, KP = t.KP, W = k.watch, D = k.NM, E = 'cubic-bezier(.45,0,.2,1)', f1 = function (v) { return Math.round(v * 10) / 10; };
  D.RED = 'font-weight:650;fill:#8E3A26'; D.GRN = 'font-weight:650;fill:#2F7D55'; D.BLU = 'font-weight:650;fill:#2F5FAE'; D.SB = '#2F74DA'; D.CLAY = '#B4553F'; D.OK = '#3F8F5F'; D.E = E;
  var KIND = { good: ['#E1F0E6', '#8CBF9F', '#1F5B3E', '#3F8F5F'], bad: ['#F8E3DC', '#D39C8B', '#8E3A26', '#B4553F'], blue: ['#E4EDFB', '#8DA9D8', '#24478A', '#2F74DA'], grey: ['#F1F4F9', '#B7C3D6', '#34456B', '#8794AE'], warn: ['#FBF1D8', '#D9B35A', '#6B4E0E', '#C08A2B'] };
  KIND.ok = KIND.good; D.KIND = KIND;
  D.each = function (n, f) { var go = {}, i; for (i = 0; i <= n; i++) (function (j) { go[j] = function (mv) { f(j, mv); }; })(i); return go; };
  D.P = function (s, o) { return part(s, KP(Object.assign({ now: [] }, o))); };
  D.big = function (x, y, q, z, c, a) { return '<text x="' + f1(x) + '" y="' + f1(y) + '" text-anchor="' + (a || 'middle') + '" style="font-size:' + z + 'px;font-weight:700;fill:' + (c || '#1F2A44') + '">' + q + '</text>'; };
  D.mono = function (x, y, q, z, c, a, w) { return '<text class="mono" xml:space="preserve" x="' + x + '" y="' + y + '" text-anchor="' + (a || 'start') + '" style="font-size:' + (z || 20) + 'px;font-weight:' + (w || 500) + ';fill:' + (c || '#1F2A44') + '">' + q + '</text>'; };
  D.mid = function (x, y, q, st) { return text(x, y, q, { a: 'middle', s: st || 'font-weight:600' }); };
  D.sheet = function (x, y, w, h, r) { return '<rect class="hl" x="' + (x - 7) + '" y="' + (y - 7) + '" width="' + (w + 14) + '" height="' + (h + 14) + '" rx="' + ((r || 14) + 6) + '"/><rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 14) + '"/>'; };
  D.panel = function (x, y, w, h, kind, r) { var c = KIND[kind]; return '<rect class="own" x="' + f1(x) + '" y="' + f1(y) + '" width="' + f1(w) + '" height="' + f1(h) + '" rx="' + (r || 14) + '" fill="' + c[0] + '" stroke="' + c[1] + '" stroke-width="1.8"/>'; };
  D.words = function (x, y, w, h, L, o, kind, z) { z = z || 24; var c = KIND[kind || 'grey'], g = z * 1.36, y0 = y + h / 2 - (L.length - 1) * g / 2 + z * .35; L.forEach(function (q) { if (k.tw2(q, z, 650) + 22 > w) throw new Error('field too narrow: ' + q); }); return D.P(D.panel(x, y, w, h, kind || 'grey') + L.map(function (q, i) { return D.mid(x + w / 2, f1(y0 + i * g), q, 'font-size:' + z + 'px;font-weight:650;fill:' + c[2]); }).join(''), o); };
  D.pill = function (x, y, s, kind, z) { z = z || 22; var w = k.tw2(s, z, 650) + z * 1.3, h = z * 1.62, c = KIND[kind || 'blue'][3]; return '<g class="own"><rect x="' + f1(x - w / 2) + '" y="' + f1(y - h / 2) + '" width="' + f1(w) + '" height="' + f1(h) + '" rx="' + f1(h / 2) + '" fill="' + c + '"/><text x="' + f1(x) + '" y="' + f1(y + z * .35) + '" text-anchor="middle" style="font-size:' + z + 'px;font-weight:650;fill:#fff">' + s + '</text></g>'; };
  D.arrow = function (d, tip, o, c, a) { return t.ar(d, tip, Object.assign({ now: [] }, o), c || D.SB, { a: a, w: 3.6, k: 1.3 }); };

  // a round portrait with its name; z = 1 is 84 wide, y = its lower edge
  D.face = function (who, x, y, z, name, o) { return part('<circle class="hl" cx="' + x + '" cy="' + f1(y - 42 * z) + '" r="' + f1(42 * z + 8) + '"/>' + k.ink.portrait(x, y, z, who, 1, {}) + (name ? k.label(x, y + 34, name) : ''), KP(Object.assign({ now: [] }, o))); };
  // a row on the page of the shop, on a phone; i = its number
  D.prow = function (x, y, w, i, a, b, o, kind) { var c = KIND[kind], Y = y + i * 62; return D.P(D.panel(x, Y, w, 52, kind, 12) + text(x + 14, Y + 34, a, { s: 'font-size:22px;font-weight:600;fill:' + c[2] }) + text(x + w - 14, Y + 34, b, { a: 'end', s: 'font-size:22px;font-weight:700;fill:' + c[2] }), o); };

  // ---- columns
  D.col = function (id, x, base, w, h, v, o, f) { f = f || {}; var c = { blue: ['#8DB2EE', '#3F74C4'], bad: ['#E3A08E', '#B4553F'], good: ['#9CCBB0', '#3F8F5F'], grey: ['#D3DBE8', '#98A5BC'] }[f.kind || 'blue'], z = f.z || 32;
    return part('<g id="' + id + '"><rect class="hl" x="' + (x - 6) + '" y="' + f1(base - h - z * 1.35) + '" width="' + (w + 12) + '" height="' + f1(h + z * 1.35 + 6) + '" rx="13"/><g class="own"><rect x="' + x + '" y="' + f1(base - Math.max(h, 3)) + '" width="' + w + '" height="' + f1(Math.max(h, 3)) + '" rx="' + Math.min(8, Math.max(h, 3) / 2) + '" fill="' + k.grad([c[0], c[1]]) + '"/></g>' + (f.low ? D.big(x + w / 2, base - 16, v, z, '#fff') : D.big(x + w / 2, base - Math.max(h, 3) - z * .34, v, z)) + (f.label ? D.mid(x + w / 2, base + 31, f.label, 'font-size:21px;font-weight:600;fill:#4A5670') : '') + '</g>', KP(Object.assign({ now: [] }, o))); };
  D.ground = function (x, y, w, o) { return D.P('<path class="own" d="M' + x + ',' + (y + 1.5) + ' h' + w + '" stroke="#8794AE" stroke-width="3" stroke-linecap="round"/>', o); };

  // ---- the line of numbers
  D.axis = function (x, y, w, a, b, step, o, z) { var X = function (v) { return f1(x + w * (v - a) / (b - a)); }, s = '<path class="own" d="M' + (x - 14) + ',' + y + ' h' + (w + 28) + '" stroke="#5F6F8C" stroke-width="3" stroke-linecap="round"/>', v; z = z || 22;
    for (v = Math.ceil(a / step) * step; v <= b; v += step) s += '<path class="own" d="M' + X(v) + ',' + (y - 7) + ' v14" stroke="#5F6F8C" stroke-width="2.4" stroke-linecap="round"/>' + D.mid(X(v), y + 38, v < 0 ? '−' + -v : v, 'font-size:' + z + 'px;font-weight:600;fill:#4A5670');
    return { s: D.P(s, o), X: X, y: y }; };
  D.dot = function (x, y, kind, r) { var c = { bad: '#B4553F', good: '#3F8F5F', grey: '#98A5BC', blue: '#3F74C4' }[kind || 'blue']; return '<g class="own"><circle cx="' + x + '" cy="' + y + '" r="' + ((r || 12) + 2.5) + '" fill="#fff"/><circle cx="' + x + '" cy="' + y + '" r="' + (r || 12) + '" fill="' + c + '"/></g>'; };
  D.reach = function (x1, x2, y, s, o, c) { c = c || '#3F74C4'; var q = x2 > x1 ? 1 : -1, m = (x1 + x2) / 2; return part('<g class="own"><path d="M' + x1 + ',' + (y - 10) + ' v20 M' + x1 + ',' + y + ' H' + (x2 - q * 7) + '" stroke="' + c + '" stroke-width="4" stroke-linecap="round" fill="none"/><path d="M' + x2 + ',' + y + ' l' + -q * 15 + ',-9 v18 z" fill="' + c + '" stroke="' + c + '" stroke-width="1.5" stroke-linejoin="round"/></g>' + (s === '' ? '' : D.big(m, y - 14, s, 26, c)), KP(Object.assign({ now: [] }, o))); };
  // the band on the line, from X1 to X2, h high, standing on the line
  D.band = function (x1, x2, y, h, o, kind) { var c = { good: ['#CFE8DA', '#3F8F5F'], blue: ['#D6E4FA', '#3F74C4'], grey: ['#E6EAF1', '#98A5BC'] }[kind || 'good']; return D.P('<g class="own"><rect x="' + x1 + '" y="' + (y - h) + '" width="' + f1(x2 - x1) + '" height="' + (h - 2) + '" fill="' + c[0] + '" fill-opacity=".85"/><path d="M' + x1 + ',' + (y - h) + ' V' + (y - 2) + ' M' + x2 + ',' + (y - h) + ' V' + (y - 2) + '" stroke="' + c[1] + '" stroke-width="4" stroke-linecap="round"/></g>', o); };

  // ---- the sheet of four weeks. The same place in each step
  var G = D.G = { x: 150, y: 283, cw: 25, ch: 14.8, w: 700, h: 355.2 };
  D.cell = function (n) { return [G.x + Math.floor(n / 24) * G.cw, f1(G.y + n % 24 * G.ch)]; };
  var fieldsD = function (L, m) { m = m || 0; return L.map(function (n) { var c = D.cell(n); return 'M' + (c[0] + 1.2 - m) + ',' + f1(c[1] + 1.2 - m) + ' h' + (G.cw - 2.4 + 2 * m) + ' v' + f1(G.ch - 2.4 + 2 * m) + ' h' + -(G.cw - 2.4 + 2 * m) + ' z'; }).join(''); }, ALL = []; for (var i = 0; i < 672; i++) ALL.push(i);
  D.sheet4 = function (o) {
    var s = '<rect class="sheet" x="' + (G.x - 54) + '" y="' + (G.y - 34) + '" width="' + (G.w + 66) + '" height="' + (G.h + 40) + '" rx="12"/><path class="own" d="' + fieldsD(ALL) + '" fill="#D8EBDF"/>';
    s += ['7 Sept', '14 Sept', '21 Sept', '28 Sept'].map(function (q, i) { return text(G.x + 3 + i * 175, G.y - 10, 'Mon ' + q, { s: 'font-size:20px;font-weight:600' }) + (i ? '<path class="own" d="M' + (G.x + i * 175) + ',' + (G.y - 26) + ' V' + (G.y + G.h) + '" stroke="#8794AE" stroke-width="2"/>' : ''); }).join('');
    s += [0, 6, 12, 18].map(function (h) { return text(G.x - 10, f1(G.y + h * G.ch + 15), (h < 10 ? '0' : '') + h, { a: 'end', s: 'font-size:20px;font-weight:600' }); }).join('');
    return D.P(s, o);
  };
  D.fields = function (L, o, kind) { var c = { bad: '#B4553F', grey: '#A3AEC2', holiday: '#C4CBD8' }[kind]; return D.P('<path class="own" d="' + fieldsD(L) + '" fill="' + c + '"/>', o); };
  D.bells = function (L, o, kind) { var g = kind === 'found'; return D.P('<path class="own" d="' + fieldsD(L, g ? .8 : 0) + '" fill="' + (g ? '#2F7D55' : '#F3C6B8') + '"/>' + L.map(function (n) { var c = D.cell(n); return W.bellD(c[0] + G.cw / 2, f1(c[1] + G.ch / 2 + .4), 11.5, g ? '#fff' : '#A03E28'); }).join(''), o); };
  D.split = function (rule) { var L = D.DATA[rule], b = D.DATA.BAD; return { found: L.filter(function (n) { return b.indexOf(n) > -1; }), wrong: L.filter(function (n) { return b.indexOf(n) < 0; }), missed: b.filter(function (n) { return L.indexOf(n) < 0; }) }; };
  D.ringF = function (L, o, c) { var a = D.cell(L[0]), b = D.cell(L[L.length - 1]); return D.P('<rect class="own" x="' + (a[0] - 3) + '" y="' + (a[1] - 3) + '" width="' + (b[0] - a[0] + G.cw + 6) + '" height="' + f1(b[1] - a[1] + G.ch + 6) + '" rx="6" fill="none" stroke="' + (c || '#1F3A78') + '" stroke-width="3.4"/>', o); };
  // the count at the right of the sheet
  var CX = 890, CW = 294; D.C = { x: CX, w: CW };
  D.count = function (y, kind, v, s, o) { var c = { 'false': KIND.bad, found: KIND.good, missed: ['#fff', '#B4553F', '#8E3A26', '#B4553F'], grey: KIND.grey }[kind], tile = kind === 'found' ? '<rect x="' + (CX + 18) + '" y="' + (y + 24) + '" width="46" height="34" rx="6" fill="#2F7D55"/>' + W.bellD(CX + 41, y + 41, 24, '#fff') : kind === 'false' ? '<rect x="' + (CX + 18) + '" y="' + (y + 24) + '" width="46" height="34" rx="6" fill="#F3C6B8"/>' + W.bellD(CX + 41, y + 41, 24, '#A03E28') : kind === 'missed' ? '<rect x="' + (CX + 18) + '" y="' + (y + 24) + '" width="46" height="34" rx="6" fill="#B4553F"/>' : W.bellD(CX + 41, y + 41, 32, '#5F6F8C');
    return part('<rect class="hl" x="' + (CX - 6) + '" y="' + (y - 6) + '" width="' + (CW + 12) + '" height="94" rx="18"/><g class="own"><rect x="' + CX + '" y="' + y + '" width="' + CW + '" height="82" rx="13" fill="' + c[0] + '" stroke="' + c[1] + '" stroke-width="1.8"/>' + tile + '</g>' + text(CX + 82, y + 49, s, { s: 'font-size:22px;font-weight:650;fill:' + c[2] }) + D.big(CX + CW - 18, y + 53, v, String(v).length > 6 ? 28 : 36, c[2], 'end'), KP(Object.assign({ now: [] }, o))); };

  // ---- the terminal
  D.term = function (x, y, w, h, o) { return t.term(x, y, w, h, 'Terminal, example orders', Object.assign({ now: [] }, o)); };
  D.line = function (x, y, w, i, q, o, bad) { return t.cmd(x + 10, y + 64 + i * 32, w - 20, q, Object.assign({ now: [] }, o), bad); };
  // the prompt that waits, until its first command comes
  D.idle = function (x, y, w, o) { return D.line(x, y, w, 0, '<tspan fill="#3FD36B" font-weight="700">➜</tspan>  <tspan fill="#3CCFE0">' + k.dir + '</tspan> <tspan fill="#E9EBEE">█</tspan>', o); };

  // ---- small things
  D.cal = function (x, y, z, s, kind) { var fs = s ? s.length > 6 ? z * .19 : s.length > 5 ? z * .24 : z * .3 : 0; if (s && fs < 20) return D.cal(x, y, z, '', kind) + D.mid(x, y + z * .47 + 23, s, 'font-size:21px;font-weight:700;fill:' + (kind === 'red' ? '#8E3A26' : '#1F2A44')); var c = kind === 'red' ? '#B4553F' : '#3F74C4', w = z, h = z * .94; return '<g class="own"><rect x="' + f1(x - w / 2) + '" y="' + f1(y - h / 2) + '" width="' + w + '" height="' + f1(h) + '" rx="' + f1(z * .13) + '" fill="#fff" stroke="' + c + '" stroke-width="' + Math.max(1.6, z * .025) + '"/><path d="M' + f1(x - w / 2) + ',' + f1(y - h * .2) + ' V' + f1(y - h / 2 + z * .13) + ' a' + f1(z * .13) + ',' + f1(z * .13) + ' 0 0 1 ' + f1(z * .13) + ',' + f1(-z * .13) + ' h' + f1(w - z * .26) + ' a' + f1(z * .13) + ',' + f1(z * .13) + ' 0 0 1 ' + f1(z * .13) + ',' + f1(z * .13) + ' V' + f1(y - h * .2) + ' z" fill="' + c + '"/><path d="M' + f1(x - w * .24) + ',' + f1(y - h * .6) + ' v' + f1(h * .2) + ' M' + f1(x + w * .24) + ',' + f1(y - h * .6) + ' v' + f1(h * .2) + '" stroke="#46536E" stroke-width="' + f1(z * .06) + '" stroke-linecap="round"/>' + (s ? '' : '<circle cx="' + x + '" cy="' + f1(y + h * .15) + '" r="' + f1(z * .14) + '" fill="' + c + '"/>') + '</g>' + (s ? D.big(x, y + h * .24, s, fs, kind === 'red' ? '#8E3A26' : '#1F2A44') : ''); };
  D.time = function (x, y, s, o, z) { z = z || 1; var a = s.split(':'), H = (+a[0] % 12 + a[1] / 60) * 30, M = a[1] * 6, cx = x + 32, cy = y + 27, hand = function (d, l, w) { var r = d * Math.PI / 180; return 'M' + cx + ',' + cy + ' L' + f1(cx + Math.sin(r) * l) + ',' + f1(cy - Math.cos(r) * l); }; return part('<g transform="translate(' + x + ' ' + y + ') scale(' + z + ') translate(' + -x + ' ' + -y + ')"><rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="152" height="66" rx="16"/><rect class="sheet" x="' + x + '" y="' + y + '" width="140" height="54" rx="12"/><g class="own"><circle cx="' + cx + '" cy="' + cy + '" r="17" fill="#fff" stroke="#5F78A6" stroke-width="2.6"/><path d="' + hand(H, 8.5) + ' ' + hand(M, 13) + '" stroke="#1F2A44" stroke-width="2.6" stroke-linecap="round"/></g>' + text(x + 60, y + 36, s, { s: 'font-size:26px;font-weight:700' }) + '</g>', KP(Object.assign({ now: [] }, o))); };
  D.moon = function (x, y, z) { return '<path class="own" transform="translate(' + x + ' ' + y + ') scale(' + z / 20 + ')" d="M3,-9 A9.5,9.5 0 1 0 9,3.6 A8,8 0 0 1 3,-9 Z" fill="#7A8CC0"/>'; };
  D.sun = function (x, y, z) { var i, s = ''; for (i = 0; i < 8; i++) s += '<path d="M0,-9.5 v-3.4" transform="rotate(' + i * 45 + ')" stroke="#D9A33C" stroke-width="2.4" stroke-linecap="round"/>'; return '<g class="own" transform="translate(' + x + ' ' + y + ') scale(' + z / 20 + ')"><circle r="6.4" fill="#E8BC5C"/>' + s + '</g>'; };
  // a phone that lies on its face: nobody looks at it
  D.facedown = function (x, y, w, h) { return '<g class="own"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="22" fill="' + k.grad(['#6C7A96', '#46536E']) + '" stroke="#2C3852" stroke-width="2.4"/><rect x="' + (x + 14) + '" y="' + (y + 14) + '" width="46" height="46" rx="14" fill="#38445E"/><circle cx="' + (x + 28) + '" cy="' + (y + 28) + '" r="7" fill="#1F2A44" stroke="#8794AE" stroke-width="2"/><circle cx="' + (x + 46) + '" cy="' + (y + 46) + '" r="7" fill="#1F2A44" stroke="#8794AE" stroke-width="2"/></g>'; };
  // the stock list. The tools of the lower half are the ones that the shop does not find
  D.stock = function (x, y, z, state, o) {
    var w = 250, h = 330, half = state === 'half', ok = state === 'ok', L = [['Hammer', 40], ['Drill', 12], ['Saw', 25]], up = [[70, 30], [92, 26], [60, 34]], s, c = ok ? '#3F8F5F' : '#8DA3C4';
    s = '<path class="own" d="' + (half ? 'M0,14 a14,14 0 0 1 14,-14 H236 a14,14 0 0 1 14,14 V186 l-21,-12 l-21,14 l-21,-15 l-21,13 l-21,-14 l-21,15 l-21,-13 l-21,14 l-21,-15 l-21,13 l-20,-14 l-20,12 Z' : 'M0,14 a14,14 0 0 1 14,-14 H236 a14,14 0 0 1 14,14 V316 a14,14 0 0 1 -14,14 H14 a14,14 0 0 1 -14,-14 Z') + '" fill="#fff" stroke="' + c + '" stroke-width="' + (ok ? 3.4 : 2.2) + '" stroke-linejoin="round" filter="url(#lift)"/>' + text(20, 36, 'Stock list', { s: 'font-size:25px;font-weight:700' }) + '<path class="own" d="M20,52 H230" stroke="#C3CDDD" stroke-width="2"/>';
    s += up.map(function (q, i) { return '<path class="own" d="M22,' + (78 + i * 36) + ' h' + q[0] + ' M' + (228 - q[1]) + ',' + (78 + i * 36) + ' h' + q[1] + '" stroke="#B7C3D6" stroke-width="9" stroke-linecap="round"/>'; }).join('');
    if (half) s += '<rect class="own" x="2" y="204" width="246" height="124" rx="14" fill="#F8E3DC" stroke="#B4553F" stroke-width="2.6" stroke-dasharray="9 7"/>' + D.mid(125, 260, 'This half', 'font-size:26px;font-weight:650;fill:#8E3A26') + D.mid(125, 292, 'did not come', 'font-size:26px;font-weight:650;fill:#8E3A26');
    else s += L.map(function (q, i) { return text(20, 210 + i * 42, q[0], { s: 'font-size:25px;font-weight:600' }) + D.big(230, 210 + i * 42, q[1], 26, 0, 'end'); }).join('') + (ok ? k.tick(222, 28) : '');
    return part('<g transform="translate(' + x + ' ' + y + ') scale(' + z + ')"><rect class="hl' + (half ? ' hbad' : '') + '" x="-7" y="-7" width="' + (w + 14) + '" height="' + (h + 14) + '" rx="20"/>' + s + '</g>', KP(Object.assign({ now: [] }, o)));
  };

  // ---- the water gauge: a staff with exact marks at the wall of a harbour, and the water through one day. The curves are the real Monday (extra.log): the usual number, the limit of the band, and the orders of the day until noon
  var US = [1, 1.5, 1, 1, .5, 3, 4.5, 13, 20.5, 20, 24, 22, 15.5, 16, 17, 16.5, 18.5, 13.5, 16.5, 15.5, 18, 13.5, 5, 4], LIM = [0, 0, 0, 0, 0, 0, 0, 7, 13, 14, 15, 10, 8, 4, 11, 6, 12.5, 6, 7.5, 9.5, 4.5, 7.5, 0, 0], NOW = [1, 0, 1, 1, 2, 3, 3, 3, 3, 2, 3, 3];
  D.MON = { usual: US, limit: LIM, now: NOW };
  D.gauge = function (d, x, y, w, h, z, hours) {
    var NOW = D.MON.now.slice(0, hours || 12);
    z = z || 1; var SM = function (A) { return A.map(function (v, i) { var a = A.slice(Math.max(0, i - 1), i + 2); return a.reduce(function (p, q) { return p + q; }, 0) / a.length; }); }, US = SM(D.MON.usual), LIM = SM(D.MON.limit), sx = x + 34 * z, sw = 58 * z, gx = sx + sw, gw = x + w - 26 * z - gx, y0 = y + h - 34 * z, U = (h - 34 * z - 26 * z) / 31, X = function (i) { return f1(gx + gw * i / 23); }, Y = function (v) { return f1(y0 - v * U); }, i, st = '';
    var curve = function (A, rev) { var p = A.map(function (v, i) { return [+X(i), +Y(v)]; }), s = 'L' + p[0].join(' '), j, a, b, m; if (rev) { p.reverse(); s = 'L' + p[0].join(' '); } for (j = 1; j < p.length; j++) { a = p[j - 1]; b = p[j]; m = f1((a[0] + b[0]) / 2); s += 'C' + m + ' ' + a[1] + ' ' + m + ' ' + b[1] + ' ' + b[0] + ' ' + b[1]; } return s; }, top = function (A) { return curve(A).replace('L', 'M'); };
    var up = US.map(function (v, i) { return Math.min(30.5, v + (v - LIM[i]) * .7); }), end = X(NOW.length - 1);
    for (i = 0; i <= 30; i++) st += i % 10 ? d.line('M' + (sx + sw - (i % 5 ? 12 : 19) * z) + ' ' + Y(i) + 'H' + (sx + sw), 0, i % 5 ? 1.2 : 1.8) : d.box(sx, +Y(i) - 1.6 * z, sw, 3.2 * z, 0, '#24345A', 0);
    return { Y: Y, X: X, sx: sx, sw: sw, gx: gx, gw: gw, y0: y0,
      wall: d.box(x, y, 34 * z, h, 3, '#DCE6F6', 1.8) + d.many(7, function (q) { return d.line('M' + x + ' ' + f1(y + (q + 1) * h / 8) + 'h' + 34 * z, '#8EA3C6', 1.4) + d.line('M' + f1(x + (q % 2 ? 11 : 23) * z) + ' ' + f1(y + q * h / 8 + 2) + 'v' + f1(h / 8 - 4), '#8EA3C6', 1.2); }) + d.box(x + w - 26 * z, y, 26 * z, h, 3, '#DCE6F6', 1.8) + d.many(7, function (q) { return d.line('M' + (x + w - 26 * z) + ' ' + f1(y + (q + 1) * h / 8) + 'h' + 26 * z, '#8EA3C6', 1.4); }) + d.box(x - 6 * z, y - 12 * z, 46 * z, 14 * z, 3, '#BFD0EE', 1.8) + d.box(x + w - 32 * z, y - 12 * z, 38 * z, 14 * z, 3, '#BFD0EE', 1.8) + d.box(x, y0 + 0, w, h - (y0 - y), 0, '#BFD0EE', 1.8) + d.box(sx, y, sw, y0 - y, 0, '#fff', 1.6) + st + d.box(gx, y, gw, y0 - y, 0, '#FBFDFF', 1.2),
      usual: d.shape('M' + gx + ' ' + y0 + curve(US) + 'L' + X(23) + ' ' + y0 + 'Z', '#D6E6FB', 0) + d.line(top(US), '#6E9BDD', 3),
      now: d.shape('M' + gx + ' ' + y0 + curve(NOW) + 'L' + end + ' ' + y0 + 'Z', '#2E5FB4', 0) + d.line(top(NOW), '#1D3F7C', 3),
      gap: d.shape(top(US.slice(0, NOW.length).map(function (v, i) { return i < 6 ? NOW[i] : v; })) + 'L' + end + ' ' + Y(3) + curve(NOW, 1).replace('L' + end + ' ' + Y(3), '') + 'Z', '#EDB3A2', 0) + d.line('M' + end + ' ' + Y(US[NOW.length - 1]) + 'V' + Y(3), '#B24A31', 2.4),
      band: d.shape(top(up) + curve(LIM, 1) + 'Z', '#BFE2CF', 0) + d.line(top(up), '#2F7D55', 2.4) + d.line(top(LIM), '#2F7D55', 4), red: d.line('M' + gx + ' ' + Y(1) + 'H' + (gx + gw), '#B24A31', 4.4, '12 7') };
  };

  // ---- the bakery: a room with the oven, the counter with rolls, and the door
  var F = 1.72, BX = 366, BY = 418, U = 96, V = 62, H = 92, BO = { t: '#E9DDCD', l: '#D9C6AC', r: '#C0A98A' }, ST = { t: '#DDE2EB', l: '#C3CBD9', r: '#A3AEC2' };
  K.D71Bakery = function (x, y) {
    var r = P.r, q, s, i, g = r(-30, 26, 66, 2.6, '#C0AD95', { s: 1 }) + [-22, -4, 14, 30].map(function (u) { return '<path d="M' + (u - 8) + ',26 c0,-8 16,-8 16,0 z" fill="#DDB077" stroke="#A97C46" stroke-width=".8"/>'; }).join('') + r(54, 18, 34, H - 18, '#7D94BC', { s: 1 }) + P.glass(59, 24, 24, 34, '#DCE9F6') + '<circle cx="59" cy="70" r="2" fill="#F7F5F1"/>';
    s = P.room(x, y, U, V, H, P.T.teal, g, P.view(-34, 20, 58, 36, 3), null); q = Q(x, y, -64, 44); s += K.CakeOven(q[0], q[1]);
    return s;
  };
  K.D71Counter = function (x, y, o) {
    var s = P.shadow(x, y, -58, 46, -52, -28) + P.box(x, y, -58, 46, -50, -30, 0, 30, BO) + P.box(x, y, -60, 48, -52, -28, 30, 33, { t: '#F6EFE4', l: '#E4D5BF', r: '#CDB998' }), q, i;
    for (i = 0; i < 3; i++) { q = Q(x, y, -42 + i * 34, -40, 33); s += P.box(q[0], q[1], -14, 14, -8, 8, 0, 6, { t: '#B98F5E', l: '#C9A272', r: '#A67F50' }, { R: 3 }) + '<g transform="translate(' + q[0] + ' ' + (q[1] - 7) + ') scale(.9)">' + K.BreadRolls(0, 0) + '</g>'; }
    return s;
  };
  D.BAKE = { at: function (u, v, z) { var q = Q(0, 0, u, v, z || 0); return [BX + F * q[0], BY + F * q[1]]; },
    room: function (o) { return part(k.under(BX, BY, U, V, F) + k.draw('D71Bakery', BX, BY, F), KP(Object.assign({ now: [] }, o))); },
    front: function (o) { return part(k.draw('D71Counter', BX, BY, F), KP(Object.assign({ now: [] }, o))); },
    baker: function (id, u, v, o) { var a = D.BAKE.at(u, v); return part('<g id="' + id + '">' + k.halo(a[0], a[1], 36, 17) + k.draw('Figure', a[0], a[1], F, { who: 'cu17' }) + '</g>', KP(Object.assign({ now: [] }, o))); } };
  // the rolls of one morning, each one small: n are gone, the others are still there
  D.rolls = function (x, y, n, o) { var s = '', i, R = function (i, on) { var a = x + i % 16 * 27, b = y + Math.floor(i / 16) * 25; return '<path d="M' + a + ',' + (b + 15) + ' c-1,-17 24,-17 23,0 c0,5 -23,5 -23,0 z" fill="' + (on ? '#D9A864' : '#F6F1E8') + '" stroke="' + (on ? '#9A6F3A' : '#D3C6B0') + '" stroke-width="1.4"/>'; }; for (i = 0; i < 80; i++) s += R(i, i < n); return D.P('<g class="own">' + s + '</g>', o); };
  // a street with no people
  D.street = function (x, y, w, h) { var s = '<rect class="own" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="12" fill="#EAF2FC" stroke="#B7C3D6" stroke-width="1.6"/><g class="own"><path d="M' + (x + 1) + ',' + (y + h - 36) + ' h' + (w - 2) + ' v24 a12,12 0 0 1 -12,11 H' + (x + 13) + ' a12,12 0 0 1 -12,-11 z" fill="#C6CEDB"/><path d="M' + (x + 20) + ',' + (y + h - 16) + ' H' + (x + w - 14) + '" stroke="#fff" stroke-width="4" stroke-dasharray="22 18"/>', n = 5, bw = (w - 30) / n, i, C = ['#E9D8C4', '#D7E1EF', '#E6D3CE', '#DCE6DA', '#E2DAEA'], hh = [.62, .7, .56, .74, .6];
    for (i = 0; i < n; i++) { var X = x + 15 + i * bw, Hh = (h - 36) * hh[i], Y = y + h - 36 - Hh; s += '<path d="M' + f1(X - 2) + ',' + f1(Y) + ' L' + f1(X + bw / 2) + ',' + f1(Y - 20) + ' L' + f1(X + bw + 0) + ',' + f1(Y) + ' z" fill="#A98474"/><rect x="' + f1(X) + '" y="' + f1(Y) + '" width="' + f1(bw - 4) + '" height="' + f1(Hh) + '" fill="' + C[i] + '" stroke="#8794AE" stroke-width="1.2"/><rect x="' + f1(X + bw / 2 - 11) + '" y="' + f1(y + h - 36 - 34) + '" width="18" height="34" rx="2" fill="#6E7FA0"/>' + [.2, .62].map(function (q) { return '<rect x="' + f1(X + bw * q) + '" y="' + f1(Y + 12) + '" width="13" height="17" rx="2" fill="#fff" stroke="#8794AE" stroke-width="1.2"/>'; }).join(''); } return s + '</g>'; };
})();
