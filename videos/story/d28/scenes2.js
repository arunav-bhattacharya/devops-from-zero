/* Steps 4 and 5: the wood workshop, one time. At the right the plan, large: what goes in, what comes out, and the order. */
(function () {
  var k = KIT, S = k.S, W = k.wood, t = k.work, part = k.part, text = k.text, label = k.label, KP = t.KP, B = t.B, L = k.when, E = 'cubic-bezier(.45,0,.2,1)';
  var X = 770, WD = 414, Y = [186, 328, 470], IN = 958, OUT = 1108, NAME = ['Cut', 'Glue', 'Paint'];
  // one line of the large plan: its name, what goes in, what comes out
  var row = function (i, o, f) { f = f || {}; return part('<rect class="hl" x="' + (X + 8) + '" y="' + (Y[i] - 4) + '" width="' + (WD - 16) + '" height="134" rx="14"/>' + (i ? '<path d="M' + (X + 20) + ',' + (Y[i] - 9) + ' H' + (X + WD - 20) + '" stroke="#DCE5F2" stroke-width="1.6"/>' : '') + text(X + 26, Y[i] + 70, NAME[i], { s: 'font-size:26px;font-weight:650' + (f.pale ? ';fill:#66728A' : '') }), KP(o)); };
  var pic = function (kind, x, i, o, c, z) { var up = kind === 'raw' || kind === 'parts'; return part(W.small(x, Y[i] + (up ? 66 : 82), z || (up ? 1.18 : 1.9), kind, c), KP(Object.assign({ now: [] }, o))); };
  var way = function (i, o) { return t.ar('M' + (IN + 58) + ',' + (Y[i] + 62) + ' h22', [IN + 92, Y[i] + 62], Object.assign({ now: [] }, o), '#5F82B4', { w: 3 }); };
  var sheet = function (o) { return part('<rect class="hl" x="' + (X - 7) + '" y="101" width="' + (WD + 14) + '" height="518" rx="21"/><rect class="sheet" x="' + X + '" y="108" width="' + WD + '" height="504" rx="15"/>' + text(X + 26, 148, 'The plan', B), KP(o)); };
  var heads = function (o1, o2) { return t.txt(IN, 172, 'Goes in', o1, { a: 'middle', c: 'k', s: 'font-size:21px' }) + t.txt(OUT, 172, 'Comes out', o2, { a: 'middle', c: 'k', s: 'font-size:21px' }); };

  S[4] = function () {
    var cut = '@cut', s = W.room({ on: 0, now: [] }) + W.plan({ on: 2, now: [], wait: '@wall' }) + W.wallSaw({ on: 0, off: '4@goes', now: [] });
    NAME.forEach(function (q, i) { s += W.line(i, q, { on: 2, wait: '@' + q.toLowerCase(), now: ['2@' + q.toLowerCase()] }); });
    s += W.man({ on: 0, now: ['1@carpenter', '4@cut'] }, { pose: 'type' }) + W.bench({ on: 0, now: [] });
    s += W.on('b4r', 'raw', { on: 4, wait: '@raw' }) + W.on('b4p', 'parts', { on: 4, wait: 0 }) + W.saw('b4s', { on: 4, wait: 0 });
    s += part(label(300, 338, 'A carpenter', [414, 338]), KP({ on: 1, now: ['1@carpenter'], wait: '@carpenter' }));
    s += part(label(X + WD / 2, 250, 'What does Gradle do?'), KP({ on: 0, off: '1@carpenter', now: [] })) + part(W.small(X + WD / 2, 420, 4.2, 'table', 'blue') + label(X + WD / 2, 520, 'A new table'), KP({ on: 1, off: 2, now: [], wait: '@table' }));
    s += sheet({ on: 2, wait: '@plan', now: ['2@plan'] }) + heads({ on: 3, wait: '@goes' }, { on: 3, wait: '@out' });
    NAME.forEach(function (q, i) { s += row(i, { on: 2, wait: '@' + q.toLowerCase(), now: i ? [] : ['4@first'] }) + way(i, i ? { on: 5, wait: '@order' } : { on: 4, wait: '@out' }); });
    s += pic('raw', IN, 0, { on: 4, wait: '@raw' }) + pic('parts', OUT, 0, { on: 4, wait: '@parts' });
    // in sentence 3 each line has two empty places
    s += [0, 1, 2].map(function (i) { return [IN, OUT].map(function (x, j) { return part('<g class="own"><rect x="' + (x - 48) + '" y="' + (Y[i] + 26) + '" width="96" height="76" rx="12" fill="#F3F6FB" stroke="#A9B9D6" stroke-width="2" stroke-dasharray="7 6"/></g>', KP({ on: 3, off: i ? '5@order' : j ? '4@parts' : '4@raw', now: [], wait: j ? '@out' : '@goes' })); }).join(''); }).join('');
    s += pic('parts', IN, 1, { on: 5, wait: '@order' }) + pic('table', OUT, 1, { on: 5, wait: '@order+200' }) + pic('table', IN, 2, { on: 5, wait: '@order+300' }) + pic('table', OUT, 2, { on: 5, wait: '@order+400' }, 'blue');
    // the order: from the parts of line 1 to line 2, and from the table of line 2 to line 3
    s += [0, 1].map(function (i) { return t.ar('M' + (X + 46) + ',' + (Y[i] + 84) + ' V' + (Y[i + 1] + 28), [X + 46, Y[i + 1] + 41], { on: 5, now: [], wait: i ? '@important' : '@order' }, '#2F6FD8', { a: 90, w: 5, k: 1.5 }); }).join('');
    var see = function (a) { ['r', 'p', 's'].forEach(function (q, i) { k.see('b4' + q, a[i]); }); }, go = {};
    [0, 1, 2, 3, 4, 5].forEach(function (n) { go[n] = function (mv) { see(n < 4 ? [0, 0, 0] : [0, 1, 0]); if (!mv || n !== 4) return;
      var r = L(4, '@raw', 0), c = Math.max(L(4, '@cut', 0) - 500, r + 700), i, K = [[0, [0, -60], 0], [c - 120, [0, -60], 0], [c, [0, 0], 1, E]]; k.fade('b4r', mv, r - 200, 1); for (i = 1; i < 6; i++) K.push([c + i * 190, i % 2 ? [-20, 10] : [14, -7], 1, 'ease-in-out']); K.push([c + 1040, [0, -50], 0]); k.fly('b4s', mv, K);
      k.fly('b4r', mv, [[0, [0, 0], 0], [r - 150, [0, -30], 0], [r + 200, [0, 0], 1], [c + 940, [0, 0], 1], [c + 1000, [0, 0], 0]]); k.fade('b4p', mv, c + 880, 1, 120); }; });
    return { s: s, dy: 0, go: go };
  };

  S[5] = function () {
    var s = W.room({ on: 0, now: [] }) + W.plan({ on: 0, now: [] }) + W.wallSaw({ on: 0, now: [] }), CX = 770, CW = 414, chip = function (x, y, q, o, c) { return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="142" height="58" rx="15"/><rect class="own" x="' + x + '" y="' + y + '" width="130" height="46" rx="10" fill="' + (c || '#E8F0FC') + '" stroke="#8DB0E4" stroke-width="1.8"/><text class="mono" x="' + (x + 65) + '" y="' + (y + 31) + '" text-anchor="middle" style="font-size:24px;font-weight:700">' + q + '</text>', KP(o)); };
    NAME.forEach(function (q, i) { s += W.line(i, q, i < 2 ? { on: 0, off: '3@leaves', now: [] } : { on: 0, now: ['3@paints'] }) + (i < 2 ? W.line(i, q, { on: 3, wait: '@leaves', now: [] }, { done: 1, c: '#7E8AA2' }) : ''); });
    s += W.man({ on: 0, now: ['3@paints', '4@carpenter'] }, { pose: 'stand' }) + W.bench({ on: 0, now: [] });
    s += W.on('b5b', 'table', { on: 0, off: '3@paints' }, 'blue') + W.on('b5g', 'table', { on: 3, wait: '@paints' }, 'green') + W.brush('b5p', { on: 3, wait: '@only' });
    s += part(label(296, 338, 'The carpenter', [414, 338]), KP({ on: 0, now: ['4@carpenter'] }));
    s += part(k.bubble(400, 226, 'Cut and glue are done already', 428), KP({ on: 4, off: 5, now: ['4@remembers'], wait: '@remembers' }));
    s += sheet({ on: 0, off: 5, now: [] }) + heads({ on: 0, off: 5 }, { on: 0, off: 5 });
    [0, 1].forEach(function (i) { s += row(i, { on: 0, off: 5, now: ['2@' + (i ? 'glue' : 'cut')] }, {}) + way(i, { on: 0, off: '3@leaves' }) + part(text((IN + OUT) / 2 + 18, Y[i] + 70, 'Done', { a: 'middle', s: 'font-size:26px;font-weight:650;fill:#66728A' }) + k.tick((IN + OUT) / 2 - 36, Y[i] + 61), KP({ on: 3, off: 5, now: [], wait: '@leaves' })); });
    s += pic('raw', IN, 0, { on: 0, off: '3@leaves' }) + pic('parts', OUT, 0, { on: 0, off: '3@leaves' }) + pic('parts', IN, 1, { on: 0, off: '3@leaves' }) + pic('table', OUT, 1, { on: 0, off: '3@leaves' });
    s += row(2, { on: 0, off: 5, now: ['3@paints'] }) + way(2, { on: 0, off: 5 }) + pic('table', IN, 2, { on: 0, off: 5 }) + pic('table', OUT, 2, { on: 0, off: '1@different' }, 'blue') + pic('table', OUT, 2, { on: 1, off: 5, wait: '@different' }, 'green');
    s += k.duo(478, 104, 262, 'The customer', 'Green, not blue', { on: 1, off: '4@remembers', now: ['1@customer'], wait: '@customer' }, '#7FA487', {}, { on: 1, off: '4@remembers', wait: '@different' });
    // Gradle: a code for the file, and the code of the last build
    s += part('<rect class="hl" x="' + (CX - 7) + '" y="101" width="' + (CW + 14) + '" height="518" rx="21"/><rect class="sheet" x="' + CX + '" y="108" width="' + CW + '" height="504" rx="15"/>' + k.known('gradle', CX + 46, 154, 52) + text(CX + 84, 163, 'Gradle compares codes', B), KP({ on: 5, now: [], wait: 0 }));
    s += part(k.known('source', CX + CW / 2, 262, 76) + '<text class="mono" x="' + (CX + CW / 2) + '" y="334" text-anchor="middle" style="font-size:24px;font-weight:650">Fare.java</text>', KP({ on: 5, now: ['5@file'], wait: '@calculates' }));
    s += t.txt(CX + 95, 402, 'Now', { on: 5, wait: '@code' }, { a: 'middle', c: 'k' }) + chip(CX + 30, 420, 'a41f', { on: 5, now: ['5@code'], wait: '@code' }) + t.txt(CX + 319, 402, 'The last build', { on: 5, wait: '@compares' }, { a: 'middle', c: 'k' }) + chip(CX + 254, 420, 'a41f', { on: 5, now: ['5@codes'], wait: '@compares' }, '#F1F4F9');
    s += part('<g class="own"><circle cx="' + (CX + CW / 2) + '" cy="443" r="25" fill="#3F8F5F"/><path d="M' + (CX + CW / 2 - 10) + ',437 h20 M' + (CX + CW / 2 - 10) + ',449 h20" stroke="#fff" stroke-width="4.400" stroke-linecap="round"/></g>', KP({ on: 5, now: [], wait: '@codes' })) + t.txt(CX + CW / 2, 536, 'The same code: no work', { on: 5, wait: '@codes' }, { a: 'middle', s: 'font-weight:650;fill:#3F7A54' }) + t.txt(CX + CW / 2, 586, 'Example codes', { on: 5, wait: '@code' }, { a: 'middle', c: 'k', s: 'font-size:20px' });
    return { s: s, dy: 0, go: [0, 1, 2, 3, 4, 5].reduce(function (go, n) { go[n] = function (mv) { if (!mv || n !== 3) { k.see('b5p', 0); return; } var u = L(3, '@paints', 0) - 300, K = [[0, [30, -50], 0], [u - 400, [30, -50], 0], [u - 300, [30, -50], 1, E], [u, [-34, -8], 1, 'ease-in-out']], i; for (i = 1; i < 5; i++) K.push([u + i * 230, [i % 2 ? 24 : -20 + i * 8, i % 2 ? 6 : -6 + i * 2], 1, 'ease-in-out']); K.push([u + 1150, [40, -50], 0]); k.fly('b5p', mv, K); }; return go; }, {}) };
  };
})();
