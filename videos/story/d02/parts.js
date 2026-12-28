/* What only this film has: the five tools, the PATH as a list of folders, the check list, a terminal with the prompt of a virtual environment and a branch, and the hall of the flat with its keys (steps 3 and 4). */
(function () {
  var k = KIT, P = PRO, K = P.K, Q = P.Q, t = k.work, part = k.part, text = k.text, draw = k.draw, KP = t.KP, B = t.B;
  k.known.add('homebrew', 'Homebrew', '#B9782A', '<g transform="scale(.62) translate(-12 -12)" fill="none" stroke="#fff" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round"><path d="M17 11h1a3 3 0 0 1 0 6h-1M9 12v6M13 12v6M5 8v12a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V8"/><path d="M14 7.500c-1 0-1.440.500-3 .500s-2-.500-3-.500-1.720.500-2.500.500a2.500 2.500 0 0 1 0-5c.780 0 1.570.500 2.500.500S9.440 2 11 2s2 1.500 3 1.500 1.720-.500 2.500-.500a2.500 2.500 0 0 1 0 5c-.780 0-1.500-.500-2.500-.500"/></g>');
  // the five tools: [sign, name, version]
  k.T2 = { git: ['git', 'git', '2.56.0'], python: ['python', 'Python', '3.14.7'], docker: ['docker', 'Docker', '29.5.3'], gh: ['github', 'gh', '2.105.0'], kind: ['cluster', 'kind', '0.33.0'] };
  k.NOTFOUND = 'zsh: command not found: gh';
  k.PATH5 = ['/usr/local/bin', '/usr/bin', '/bin', '/usr/sbin', '/sbin']; k.BREW = '/opt/homebrew/bin';
  // one go for each sentence: k.each(8, function (n, mv) { ... })
  k.each = function (n, f) { var go = {}, i; for (i = 0; i <= n; i++) (function (j) { go[j] = function (mv) { f(j, mv); }; })(i); return go; };
  k.mono2 = function (x, y, s, z, c, a, w) { return '<text class="mono" xml:space="preserve" x="' + x + '" y="' + y + '"' + (a ? ' text-anchor="' + a + '"' : '') + ' style="font-size:' + (z || 20) + 'px;fill:' + (c || '#1F2A44') + (w ? ';font-weight:' + w : '') + '">' + s + '</text>'; };
  k.pale = function (s, a) { return '<g opacity="' + (a || .32) + '">' + s + '</g>'; };
  // a white card with a free drawing in it; bad = its light is red
  k.card = function (x, y, w, h, inner, o, bad) { return part('<rect class="hl' + (bad ? ' hbad' : '') + '" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="' + (h + 12) + '" rx="17"/><rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="12"/>' + inner, KP(o)); };
  // a dashed free place
  k.gap = function (x, y, w, h, o, c, r) { return part('<rect class="own" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 11) + '" fill="' + (c ? c : '#8794AE') + '" fill-opacity=".07" stroke="' + (c || '#A3AFC5') + '" stroke-width="2" stroke-dasharray="8 7"/>', KP(Object.assign({ now: [] }, o))); };

  // ---- the terminal. T = k.tt(x, y, w, h, title, o, first line, line height); f = { venv: 1, branch: 1, dir: '~' }: the prompt of a line. T.cmd(i, '$ gh --version', o, f), T.out(i, text, o, bad), T.idle(i, o, f), T.typ(id, i, '$ ...', o, at, ms, f)
  var C = function (c, s, b) { return '<tspan fill="' + c + '"' + (b ? ' font-weight="700"' : '') + '>' + s + '</tspan>'; };
  var prompt = function (f) { return (f.venv ? '(.venv) ' : '') + C('#3FD36B', '➜', 1) + '  ' + C('#3CCFE0', f.dir || '~') + ' ' + (f.branch ? C('#5C9DFF', 'git:(', 1) + C('#F4877B', 'main', 1) + C('#5C9DFF', ')', 1) + ' ' : ''); };
  var plen = function (f) { return (f.venv ? 8 : 0) + 4 + (f.dir || '~').length + (f.branch ? 11 : 0); };
  k.tt = function (x, y, w, h, title, o, top, lh, base) {
    base = base || {}; lh = lh || 38; top = top || 72; var Y = function (i) { return y + top + i * lh; }, a = x + 12, W = w - 24, F = function (f) { return Object.assign({}, base, f); };
    return { s: t.term(x, y, w, h, title || 'Terminal', Object.assign({ now: [] }, o)), y: Y,
      cmd: function (i, s, o2, f) { if (!k.LINES[s]) throw new Error('no colours for the command: ' + s); return t.cmd(a, Y(i), W, (/^\$ /.test(s) ? prompt(F(f)) : '') + k.LINES[s], o2); },
      out: function (i, s, o2, bad) { return t.cmd(a, Y(i), W, bad ? C('#F4A79A', s) : s, o2, bad); },
      idle: function (i, o2, f) { f = F(f); return part('<text class="mono term" xml:space="preserve" x="' + (a + 12) + '" y="' + (Y(i) + 7) + '">' + prompt(f) + '</text><rect class="own" x="' + (a + 13 + 12 * plen(f)) + '" y="' + (Y(i) - 12) + '" width="10" height="24" fill="#E9EBEE"/>', KP(Object.assign({ now: [] }, o2))); },
      typ: function (id, i, s, o2, at, ms, f) { f = F(f); var d = k.dir, r, g = f.branch ? ' git:(main)' : ''; k.dir = (f.dir || '~') + g; r = t.typ(id, a + (f.venv ? 96 : 0), Y(i), W - (f.venv ? 96 : 0), s, o2, at, ms); k.dir = d; if (g) r = r.replace(g + '</tspan>', '</tspan> ' + C('#5C9DFF', 'git:(', 1) + C('#F4877B', 'main', 1) + C('#5C9DFF', ')', 1)); return r + (f.venv ? part('<text class="mono term" xml:space="preserve" x="' + (a + 12) + '" y="' + (Y(i) + 7) + '">(.venv)</text>', KP(Object.assign({}, o2, { now: [] }))) : ''); } };
  };

  // ---- the PATH: a sheet, and its rows. (x, y) of a row = its left edge and its middle. f.state: 'good', 'bad' (a red free place), 'pale'; f.right: words at the right; f.h: height (44)
  k.prow = function (x, y, w, n, path, o, f) {
    f = f || {}; var h = f.h || 44, st = f.state, c = { good: ['#E9F6EE', '#7FB59B'], bad: ['#FBEAE4', '#C9705A'], sand: ['#FBF3E3', '#D9B878'] }[st];
    var s = '<rect class="hl' + (st === 'bad' ? ' hbad' : '') + '" x="' + (x - 3) + '" y="' + (y - h / 2 - 3) + '" width="' + (w + 6) + '" height="' + (h + 6) + '" rx="11"/>' + (c ? '<rect class="own" x="' + x + '" y="' + (y - h / 2) + '" width="' + w + '" height="' + h + '" rx="9" fill="' + c[0] + '" stroke="' + c[1] + '" stroke-width="1.800"' + (st === 'bad' ? ' stroke-dasharray="8 6"' : '') + '/>' : '');
    s += (n ? '<g class="own"><circle cx="' + (x + 24) + '" cy="' + y + '" r="15" fill="' + (st === 'pale' ? '#A9B5CD' : k.NAVY) + '"/><text x="' + (x + 24) + '" y="' + (y + 7.4) + '" text-anchor="middle" style="font-size:21px;font-weight:700;fill:#fff">' + n + '</text></g>' : '') + k.folderSign(x + (n ? 64 : 28), y + 1, 34, st === 'bad' ? 'bad' : st === 'good' ? 'good' : st === 'pale' ? 'pale' : '') + k.mono2(x + (n ? 90 : 54), y + 7, path, 20, st === 'pale' ? '#8794AE' : st === 'bad' ? '#8E3A26' : st === 'good' ? '#1F5B3E' : 0) + (f.right ? text(x + w - 14, y + 8, f.right, { a: 'end', s: 'font-size:22px;font-weight:650' + (st === 'bad' ? ';fill:#8E3A26' : st === 'good' ? ';fill:#2F7D55' : '') }) : '');
    return part((f.id ? '<g id="' + f.id + '">' : '') + s + (f.id ? '</g>' : ''), KP(Object.assign({ now: [] }, o)));
  };

  // ---- the check list: a sheet with a row for each tool. row: k.chk(x, y, w, 'gh', o, oVersion, f); y = its middle
  k.chk = function (x, y, w, name, o, ov, f) {
    f = f || {}; var q = k.T2[name], h = f.h || 58, vw = f.vw || 128;
    return part('<rect class="hl" x="' + (x - 3) + '" y="' + (y - h / 2 - 1) + '" width="' + (w + 6) + '" height="' + (h + 2) + '" rx="11"/>' + k.known(q[0], x + 30, y, 40) + text(x + 62, y + 8.5, q[1], { s: 'font-size:25px;font-weight:650' }) + '<rect class="own" x="' + (x + w - 58 - vw) + '" y="' + (y - 20) + '" width="' + vw + '" height="40" rx="10" fill="none" stroke="#A3AFC5" stroke-width="1.800" stroke-dasharray="7 6"/><circle class="own" cx="' + (x + w - 26) + '" cy="' + y + '" r="14" fill="none" stroke="#A3AFC5" stroke-width="1.800" stroke-dasharray="5 5"/>', KP(o))
      + (ov ? part('<rect class="own" x="' + (x + w - 59 - vw) + '" y="' + (y - 21) + '" width="' + (vw + 2) + '" height="42" rx="10" fill="#E3EFE3" stroke="#7FA487" stroke-width="1.600"/>' + text(x + w - 58 - vw / 2, y + 8.5, f.ver || q[2], { a: 'middle', s: 'font-size:24px;font-weight:650;fill:#1F5B3E' }) + '<circle class="own" cx="' + (x + w - 26) + '" cy="' + y + '" r="16" fill="#fff"/>' + k.tick(x + w - 26, y), KP(Object.assign({ now: [] }, ov))) : '');
  };
  // a tool as a small card: sign and name, 70 high
  k.toolC = function (x, y, w, name, o, f) { f = f || {}; var q = k.T2[name], fs = f.fs || 25, z = fs * 1.6, tw = k.tw2(q[1], fs, 650), x0 = x + (w - z - 12 - tw) / 2, s = '<rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="70" rx="13"/>' + k.known(q[0], x0 + z / 2, y + 35, z) + text(x0 + z + 12, y + 35 + fs * .35, q[1], { s: 'font-size:' + fs + 'px;font-weight:650' }); return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="82" rx="18"/>' + (f.pale ? k.pale(s) : s) + (f.tick ? '<circle class="own" cx="' + (x + w - 6) + '" cy="' + (y + 6) + '" r="16" fill="#fff"/>' + k.tick(x + w - 6, y + 6) : ''), KP(o)); };

  // a tool as a sign alone, with its tick, 78 high
  k.toolS = function (x, y, w, name, o, f) { f = f || {}; return part('<rect class="hl" x="' + (x - 5) + '" y="' + (y - 5) + '" width="' + (w + 10) + '" height="88" rx="18"/><rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="78" rx="13"/>' + k.known(k.T2[name][0], x + w / 2, y + 39, 50) + (f.tick === 0 ? '' : '<circle class="own" cx="' + (x + w - 8) + '" cy="' + (y + 8) + '" r="15" fill="#fff"/>' + k.tick(x + w - 8, y + 8)), KP(o)); };

  // ---- the hall of the house, with its five locks. F = its size, (RX, RY) = the middle of the floor
  var F = 1.62, RX = 424, RY = 436, U = 150, V = 45, H = 100, r = P.r, DU = [-116, -62, -8, 48, 104];
  var at = function (u, v, z) { var q = Q(0, 0, u, v, z || 0); return [RX + F * q[0], RY + F * q[1]]; };
  k.KEYS = [['Front door', '#4A6FA5'], ['Flat', '#3E8C8C'], ['Letter box', '#B9782A'], ['Cellar', '#8460A8'], ['Bike room', '#6F8348']];
  K.D02Hall = function (x, y) {
    var door = function (u, c) { var d = P.mix(c, '#FFFFFF', .22); return r(u - 21, 25, 42, H - 25, '#C9B08F', { s: 1 }) + r(u - 18, 28, 36, H - 28, c, { s: 1, w: .8 }) + r(u - 13, 34, 26, 24, d, { rx: 1 }) + r(u - 13, 64, 26, 28, d, { rx: 1 }) + '<circle cx="' + (u + 13) + '" cy="66" r="2.200" fill="#F1E8DC"/>'; };
    var box = function (u, c) { return r(u - 17, 38, 34, 26, c, { s: 1, w: .8, rx: 2 }) + r(u - 12, 42, 24, 4, '#2B313D', { rx: 1 }) + r(u - 12, 50, 14, 8, '#fff', { rx: 1 }) + '<circle cx="' + (u + 10) + '" cy="55" r="2" fill="#F1E8DC"/>'; }, s = '', i;
    for (i = 0; i < 5; i++) s += (i === 2 ? box : door)(DU[i], k.KEYS[i][1]);
    var w = P.glass(-26, 18, 52, 40, '#D5E4F0') + '<path d="M0,18 V58" stroke="#fff" stroke-width="1.800"/>' + r(-28, 58, 56, 3, '#fff', { s: 1 });
    return P.room(x, y, U, V, H, P.T.blue, s, w, null);
  };
  var iso = function (a) { return a.map(function (p, i) { return (i ? 'L' : 'M') + at(p[0], p[1], p[2]).map(function (v) { return v.toFixed(1); }).join(','); }).join(' ') + ' Z'; };
  k.hall = { at: at, F: F, DU: DU,
    room: function (o) { return part(k.under(RX, RY, U, V, F) + draw('D02Hall', RX, RY, F), KP(o)); },
    // the evening: a dark window with a moon, and a soft shade over the hall
    night: function (o) { return part('<g class="own"><path d="' + iso([[-U, -V, H], [-U, V, H], [U, V, H], [U, V, 0], [U, -V, 0], [-U, -V, 0]]) + '" fill="#1F2F57" fill-opacity=".2"/><path d="' + iso([[-U, -26, 82], [-U, 26, 82], [-U, 26, 42], [-U, -26, 42]]) + '" fill="#2B3F6E"/><circle cx="' + at(-U, 10, 70)[0] + '" cy="' + at(-U, 10, 70)[1] + '" r="9" fill="#F6E7B8"/></g>', KP(Object.assign({ now: [] }, o))); },
    lab: function (i, o) { var p = at(DU[i], V, H + 13); return part(k.label(p[0], p[1], k.KEYS[i][0]), o); },
    mark: function (i, o, bad) { var p = at(DU[i], V, 50); return part('<circle class="own" cx="' + p[0] + '" cy="' + p[1] + '" r="22" fill="#fff"/><g transform="translate(' + p[0] + ' ' + p[1] + ') scale(1.5)">' + (bad ? k.xmark(0, 0) : k.tick(0, 0)) + '</g>', KP(Object.assign({ now: [] }, o))); },
    mia: function (id, o) { return part('<g id="' + id + '">' + k.halo(0, 0, 44, 20) + draw('Figure', 0, 0, F, Object.assign({ pose: 'stand' }, k.CAST.Mia)) + '</g>', KP(o)); },
    // where she stands in front of door i
    spot: function (i) { return at(DU[i] - 6, 22); } };

  // ---- the keys, large, at the right. (KX, KY) = the corner of the ring card; row i: its middle
  var KX = 790, KY = 104, KW = 394, KH = 300, row = function (i) { return KY + 86 + i * 46; }, DX = KX, DY = 422;
  var key = function (x, y, c) { return '<g class="own" transform="translate(' + x + ' ' + y + ')"><path d="M12,-4 H62 V11 H55 V4 H48 V9 H41 V4 H12 Z" fill="' + c + '" stroke="' + P.mix(c, '#0B1B3A', .3) + '" stroke-width="1.200" stroke-linejoin="round"/><circle r="15" fill="' + k.twoTone(c) + '" stroke="' + P.mix(c, '#0B1B3A', .3) + '" stroke-width="1.200"/><circle r="6" fill="#fff" stroke="' + P.mix(c, '#0B1B3A', .3) + '" stroke-width="1.200"/></g>'; };
  k.keyD = key;
  k.kc = { x: KX, y: KY, w: KW, h: KH, row: row,
    card: function (o) { return k.card(KX, KY, KW, KH, '', o); }, title: function (s, o) { return t.txt(KX + 24, KY + 42, s, o, B); },
    ring: function (n, o) { var y0 = row(0) - 24, y1 = row(n - 1) + 24; return part('<g class="own"><rect x="' + (KX + 33) + '" y="' + y0 + '" width="26" height="' + (y1 - y0) + '" rx="13" fill="none" stroke="#5F6F8C" stroke-width="6"/><rect x="' + (KX + 33) + '" y="' + y0 + '" width="26" height="' + (y1 - y0) + '" rx="13" fill="none" stroke="#C3CDDD" stroke-width="2.400"/></g>', KP(Object.assign({ now: [] }, o))); },
    // key i in its row, with its name; it can fly to the drawer
    key: function (id, i, o) { var y = row(i), q = k.KEYS[i]; return part('<g id="' + id + '"><rect class="hl" x="' + (KX + 28) + '" y="' + (y - 21) + '" width="' + (104 + k.tw2(q[0], 24, 600)) + '" height="42" rx="10"/>' + key(KX + 60, y, q[1]) + text(KX + 138 - 6, y + 8, q[0], { s: 'font-weight:600' }) + '</g>', KP(o)); },
    toDrawer: function (i) { return [70, DY + (i === 3 ? 60 : 97) - row(i)]; },
    none: function (i, s, o, bad) { return k.gap(KX + 28, row(i) - 20, KW - 56, 40, o, bad ? '#B4553F' : 0) + (s ? t.txt(KX + 52, row(i) + 8, s, o, { s: 'font-weight:650;fill:' + (bad ? '#8E3A26' : '#7C879C') }) : ''); },
    // the kitchen cabinet: its body with the open drawer behind the front, and the front, which moves by OPEN
    OPEN: 96,
    body: function (o) { return part('<rect class="hl" x="' + (DX - 6) + '" y="' + (DY - 6) + '" width="' + (KW + 12) + '" height="236" rx="17"/><g class="own"><rect x="' + DX + '" y="' + (DY + 6) + '" width="' + KW + '" height="218" rx="8" fill="#E9E3D9" stroke="#B7AA96" stroke-width="1.600"/><rect x="' + (DX - 6) + '" y="' + DY + '" width="' + (KW + 12) + '" height="20" rx="6" fill="' + k.grad(['#D9C6AB', '#C0AD95']) + '" stroke="#A8957B" stroke-width="1.400"/><rect x="' + (DX + 14) + '" y="' + (DY + 32) + '" width="' + (KW - 28) + '" height="92" rx="6" fill="#CFC5B5" stroke="#A8957B" stroke-width="1.400"/><rect x="' + (DX + 24) + '" y="' + (DY + 40) + '" width="' + (KW - 48) + '" height="76" rx="4" fill="#F4F0E9"/></g>', KP(Object.assign({}, o))); },
    front: function (id, o) { return part('<g id="' + id + '" class="own"><rect x="' + (DX + 10) + '" y="' + (DY + 28) + '" width="' + (KW - 20) + '" height="98" rx="8" fill="' + k.grad(['#FFFFFF', '#EDE7DC']) + '" stroke="#A8957B" stroke-width="1.600"/><rect x="' + (DX + KW / 2 - 40) + '" y="' + (DY + 44) + '" width="80" height="12" rx="6" fill="#8D9AB5"/><text x="' + (DX + KW / 2) + '" y="' + (DY + 98) + '" text-anchor="middle" style="font-size:24px;font-weight:650;fill:#1F2A44">Kitchen drawer</text></g>', KP(Object.assign({ now: [] }, o))); },
    // the cellar key, seen through the closed front
    ghost: function (o) { return part('<g class="own"><rect x="' + (DX + 76) + '" y="' + (DY + 132) + '" width="242" height="62" rx="12" fill="#fff" stroke="#8460A8" stroke-width="2" stroke-dasharray="8 6"/><path d="M' + (DX + KW / 2 - 12) + ',' + (DY + 133) + ' l12,-10 l12,10 z" fill="#8460A8"/></g><g opacity=".7">' + key(DX + 110, DY + 163, k.KEYS[3][1]) + '</g>' + text(DX + 186, DY + 171, 'Cellar key', { s: 'font-weight:600' }), KP(Object.assign({ now: [] }, o))); } };
})();
