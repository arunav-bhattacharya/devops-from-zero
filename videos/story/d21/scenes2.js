/* Steps 4 and 5: the comparison. A conductor, four players, one score. The people stay at the same places in the two steps. */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, draw = k.draw, text = k.text, L = k.when, KP = t.KP, B = t.B, each = k.each, F = k.HF, all = { on: 0, now: [] }, PL = k.PLAY, SX = 842, SW = 342, CO = ['#3F74C4', '#7F6CB4', '#B98A2E', '#A9606C'];
  var HAND = [k.COND[0] - 21, k.COND[1] - 74], lead = function (id, o) { return part('<g id="' + id + '">' + k.halo(k.COND[0], k.COND[1], 46, 21) + draw('Figure', k.COND[0], k.COND[1], F, k.LEAD21) + '</g>', KP(o)); };
  var stick = function (up, o, id) { return part((id ? '<g id="' + id + '">' : '') + k.stick21(HAND[0], HAND[1], up, F) + (id ? '</g>' : ''), KP(Object.assign({ now: [] }, o))); };
  var base = function (o, desk) { return k.hall21(o) + draw('D21Podium', k.PODI[0], k.PODI[1], F).replace(/^/, '') + (desk || ''); };
  var desk = function (o, sc) { return part(k.halo(k.DESK[0], k.DESK[1], 34, 16) + draw('D21Desk', k.DESK[0], k.DESK[1], F, sc === 0 ? { score: 0 } : {}), KP(o)); };
  var top = function (i, s, o, dx, dy) { return t.tag(s, PL[i].top[0] + (dx || 0), PL[i].top[1] + (dy || 0), o); };
  var ROW = [[0, 16], [2, 16], [10, 16], [5, 9]];
  var rows = function (os) { return PL.map(function (q, i) { return [q.name, i === 3 ? [[5, 8], [11, 16]] : [ROW[i]], CO[i], os[i]]; }); };

  S[4] = function () {
    var s = base({ on: 0, now: ['1@orchestra'] }), i;
    [0, 1, 2, 3].forEach(function (q) { s += k.player21(q, { on: 0, now: ['2@players', '5@begin'].concat(q === 0 ? ['3@violin'] : q === 2 ? ['3@trumpet'] : []) }); });
    s += desk({ on: 4, off: '6@without', now: ['4@score', '5@score'], wait: '@score' }) + desk({ on: 6, now: [], wait: '@without' }, 0) + lead('l4', { on: 0, now: ['5@conductor', '6@conductor'] });
    s += stick(0, { on: 1, off: '5@begin', wait: 0 }) + stick(1, { on: 5, off: 6, wait: '@begin' });
    s += top(0, 'Violin', { on: 2, off: 5, now: ['3@violin'], wait: '@different' }) + top(1, 'Cello', { on: 2, off: 5, now: [], wait: '@different+150' }) + top(2, 'Trumpet', { on: 2, off: 5, now: ['3@trumpet'], wait: '@different+300' }) + top(3, 'Drum', { on: 2, off: 5, now: [], wait: '@different+450' });
    s += k.notes21(PL[0].np[0] + 76, PL[0].np[1] + 6, { on: 3, off: 4, wait: '@plays' }, CO[0]) + k.notes21(PL[2].np[0] + 62, PL[2].np[1] + 40, { on: 3, off: 4, wait: '@later' }, CO[2]);
    for (i = 0; i < 4; i++) s += k.notes21(PL[i].np[0], PL[i].np[1], { on: 5, off: 6, wait: L(5, '@begin', 0) + 260 }, CO[i]);
    s += t.tag('Conductor', k.COND[0] + 4, k.COND[1] + 46, { on: 1, off: 6, now: ['5@conductor'], wait: '@old' });
    // at the right: who plays when, first loose, then on the score
    s += k.duos(SX, 104, SW, [[0, 'An orchestra', 'Many must play together', 1, '@orchestra', '@problem']], '3@violin');
    s += k.duo(SX, 218, SW, 'Four different parts', 'One for each player', { on: 2, off: '3@violin', now: ['2@different'], wait: '@different' }, '#8DA3C4');
    s += part('<rect class="sheet" x="' + SX + '" y="104" width="' + SW + '" height="196" rx="12"/><path class="own" d="M' + (SX + 24) + ',142 h294 M' + (SX + 24) + ',224 h294" stroke="none"/>' + text(SX + 24, 146, 'Violin', { s: 'font-size:22px;font-weight:650' }) + text(SX + 24, 226, 'Trumpet', { s: 'font-size:22px;font-weight:650' }) + '<path class="own" d="M' + (SX + 24) + ',174 h294 M' + (SX + 24) + ',254 h294" stroke="#D5DEEC" stroke-width="3"/>', KP({ on: 3, off: '4@score', now: [], wait: '@violin' })) + part('<rect class="own" x="' + (SX + 24) + '" y="161" width="294" height="26" rx="8" fill="' + k.twoTone(CO[0]) + '"/>', KP({ on: 3, off: '4@score', now: [], wait: '@plays' })) + part('<rect class="own" x="' + (SX + 24 + 184) + '" y="241" width="110" height="26" rx="8" fill="' + k.twoTone(CO[2]) + '"/>', KP({ on: 3, off: '4@score', now: [], wait: '@later' }));
    var g = function (w) { return { on: 4, off: '6@without', wait: w }; };
    s += k.score21(SX, 104, SW, 330, { on: 4, off: '6@without', now: ['4@score', '5@score'], wait: '@score' }, rows([g('@what'), g('@what+150'), g('@what+300'), g('@what+450')]));
    s += k.duo(SX, 462, SW, 'One score for all', 'Who plays, and what', { on: 4, off: '6@without', now: ['4@who'], wait: '@who' }, '#8DA3C4', {}, { on: 4, off: '6@without', wait: '@what' });
    s += part('<rect class="own" x="' + SX + '" y="104" width="' + SW + '" height="200" rx="12" fill="#fff" fill-opacity=".6" stroke="#C98F80" stroke-width="2" stroke-dasharray="9 8"/>' + text(SX + SW / 2, 212, 'No score', { a: 'middle', s: 'font-size:28px;font-weight:700;fill:#8E3A26' }), KP({ on: 6, now: [], wait: '@without' })) + k.duo(SX, 332, SW, 'From player to player', 'He tells each part'.replace('He tells', 'To tell'), { on: 6, now: ['6@each'], wait: '@each' }, '#C07F6E') + k.duo(SX, 446, SW, 'Each evening again', 'And nothing is written', { on: 6, now: ['6@evening'], wait: '@evening' }, '#C07F6E');
    var way = [1, 3, 2, 0].map(function (q) { return [PL[q].at[0] + 60 - k.COND[0], PL[q].at[1] + 14 - k.COND[1]]; });
    return { s: s, dy: 0, go: each(6, function (n, mv) { var e = way[way.length - 1]; k.fly('l4', false, [[0, n > 5 ? e : [0, 0], 1]]); if (!mv || n !== 6) return; var u = L(6, '@go', 0), K = [[0, [0, 0], 1], [u, [0, 0], 1]]; way.forEach(function (p, i) { K.push([u + 650 + i * 1000, p, 1]); if (i < 3) K.push([u + 1000 + i * 1000, p, 1]); }); k.fly('l4', mv, K); }) };
  };

  S[5] = function () {
    var s = base({ on: 0, now: [] }), v = PL[0], i;
    [0, 1, 2, 3].forEach(function (q) { s += k.player21(q, { on: 0, now: (q === 0 ? ['1@player', '2@player', '3@misses', '5@sign'] : ['3@begins']).concat(['6@music', '7@players']) }); });
    s += desk({ on: 0, now: ['7@score'] }) + lead('l5', { on: 0, now: ['3@conductor', '5@conductor'] });
    s += stick(0, { on: 0, off: '3@begins' }) + stick(1, { on: 3, off: 5, wait: '@begins' }) + stick(0, { on: 5, off: '6@music', wait: 0 }) + stick(1, { on: 6, wait: '@music' });
    // the player with the violin is not ready
    s += top(0, 'Ready?', { on: 1, off: '2@tunes', now: ['1@ready'], wait: '@always' }) + top(0, 'Still tunes', { on: 2, off: '3@misses', now: ['2@tunes'], wait: '@tunes' }) + top(0, 'Not ready', { on: 3, off: 5, now: [], wait: '@misses' }) + top(0, 'I am ready', { on: 5, off: 7, now: [], wait: '@sign' });
    s += part('<g class="own" transform="translate(' + (v.top[0] - 98) + ' ' + (v.top[1] + 2) + ')"><circle r="25" fill="#fff" stroke="#46536E" stroke-width="3"/><g id="h5"><path d="M0,3 V-16" stroke="#2F6FD8" stroke-width="3.600" stroke-linecap="round"/></g><circle r="3.400" fill="#1F2A44"/></g>', KP({ on: 2, off: '5@sign', now: [], wait: '@tunes' }));
    [1, 2, 3].forEach(function (q) { s += k.notes21(PL[q].np[0], PL[q].np[1], { on: 3, off: 5, wait: L(3, '@begins', 0) + 260 }, CO[q]); });
    for (i = 0; i < 4; i++) s += k.notes21(PL[i].np[0] + (i ? 0 : 76), PL[i].np[1] + (i ? 0 : 6), { on: 6, off: 7, wait: L(6, '@music', 0) + 260 }, '#3F8F5F');
    // at the right: the score, and what is played
    s += k.score21(SX, 104, SW, 330, { on: 0, now: ['7@score'] }, rows([{ on: 0, off: '3@misses' }, all, all, all]));
    var y0 = 104 + 74 + 238 / 8, X = SX + 116, W = SW - 138; s += part('<g class="own"><rect x="' + X + '" y="' + (y0 - 13) + '" width="' + W * .34 + '" height="26" rx="8" fill="#F9E3DC" stroke="#B4553F" stroke-width="2" stroke-dasharray="6 5"/><rect x="' + (X + W * .36) + '" y="' + (y0 - 13) + '" width="' + W * .64 + '" height="26" rx="8" fill="' + k.twoTone(CO[0]) + '"/></g>', KP({ on: 3, off: 5, now: [], wait: '@misses' })) + part('<rect class="own" x="' + X + '" y="' + (y0 - 13) + '" width="' + W + '" height="26" rx="8" fill="' + k.twoTone(CO[0]) + '"/>', KP({ on: 5, now: [], wait: 0 }));
    s += k.duos(SX, 462, SW, [[0, 'On the chair', 'But not ready to play', 1, '@sits', '@ready'], [0, 'A few seconds more', 'The violin needs them', 2, '@few', '@seconds'], [0, 'The first notes', 'Missing in the violin', 3, '@first', '@notes', 'bad'], [0, 'A bad start', 'For the full evening', 4, '@bad', '@start', 'bad'], [0, 'First the sign', 'Then the music', 5, '@waits', '@sign', 'ok'], [0, 'All play together', 'From the first note', 6, '@nobody', '@alone', 'ok']], 7);
    // the names of the real things
    s += k.duoI('source', SX, 448, SW, 'The score', 'The Compose file', { on: 7, now: ['7@score'], wait: '@score' }, {}, { on: 7, wait: '@compose' }) + t.tag('The players = the containers', 262, 620, { on: 7, now: ['7@containers'], wait: '@players' }) + top(0, 'The sign = health check', { on: 8, now: ['8@health'], wait: '@sign' }, 34, 0);
    s += k.duo(SX, 552, SW, 'The file of Kate', 'It had no such sign', { on: 8, now: ['8@kate'], wait: '@kate' }, '#C07F6E', {}, { on: 8, wait: '@no' });
    return { s: s, dy: 0 };
  };
})();
