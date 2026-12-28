/* Steps 2 to 4: the log of the shop, how it goes away with its container, and the same on Kubernetes. The terminals are real (redo/brief/runs/d55/film.log, kube.log). */
(function () {
  var k = KIT, S = k.S, LG = k.logs, t = k.work, part = k.part, text = k.text, L = k.when, KP = t.KP, B = t.B, C = k.COL, each = k.each, E = 'cubic-bezier(.45,0,.2,1)', NAVY = k.NAVY;
  var EV = ['app started', 'order received', 'payment taken'], AT = ['@app', '@order', '@payment'];
  var J = [k.jl([['event', 'app started'], ['version', '1.4']]), k.jl([['event', 'order received'], ['order', '4709'], ['version', '1.4']]), k.jl([['event', 'payment taken'], ['order', '4709'], ['version', '1.4']])];

  // step 2: three lines come out of the container, Docker catches them, and docker logs shows them
  S[2] = function () {
    k.dir = 'train-tickets';
    var s = '<g id="g2">', TY = 392, y = function (i) { return TY + 70 + i * 36; }, LX = 900, LY = 164;
    s += t.who('Max', 150, 186, 1.0, { on: 0, now: ['1@max', '4@max'] }) + k.duo(222, 124, 296, 'Max, developer', 'Works on this shop', { on: 0, now: ['1@works'] }, C.BLUE[1]);
    s += LG.app(560, 112, 290, 110, '1.4', { on: 1, now: ['1@train', '2@program', '4@version'], wait: '@shop' }) + t.txt(705, 256, 'tickets-old', { on: 4, wait: '@name' }, { a: 'middle', s: 'font-size:22px;font-weight:650' });
    s += part(LG.hl(882, 104, 302, 256, 20) + '<g class="own"><rect x="882" y="104" width="302" height="256" rx="16" fill="#F1F7FC" stroke="#2C86B8" stroke-width="2.400"/></g>' + k.whale(918, 134, 44) + LG.tx(950, 142, 'Docker', 24, 0, 650), KP({ on: 3, now: ['3@docker'], wait: '@docker' }));
    s += LG.log(LX, LY, 266, 3, EV.map(function (e, i) { return [e, { on: 3, now: ['6@same'], wait: L(3, '@lines', 0) + 560 + i * 220 }]; }), { on: 3, now: ['3@log'], wait: '@docker' });
    s += EV.map(function (e, i) { return LG.line('l2' + i, e); }).join('') + '</g>';
    s += t.term(96, TY, 1088, 254, 'Terminal', { on: 4, now: [], wait: 0 });
    s += t.cmd(108, y(0), 1064, '$ docker build -q -t tickets:1.4 .', { on: 4, off: 6, now: ['4@builds'], wait: '@builds' }) + t.cmd(108, y(1), 1064, '$ docker run -d --name tickets-old \\', { on: 4, off: 6, now: ['4@starts', '4@name'], wait: '@starts' }) + t.cmd(108, y(2), 1064, '    -p 8000:8000 tickets:1.4', { on: 4, off: 6, now: ['4@starts'], wait: '@starts' });
    s += t.cmd(108, y(3), 1064, '$ curl -d amount=48 localhost:8000/orders/4709', { on: 5, off: 6, now: ['5@curl', '5@forty'], wait: '@curl' }) + t.cmd(108, y(4), 1064, 'order 4709: accepted', { on: 5, off: 6, now: ['5@euros'], wait: '@euros' });
    s += t.cmd(108, y(0), 1064, '$ docker logs tickets-old', { on: 6, now: ['6@docker'], wait: 0 }) + J.map(function (q, i) { return t.cmd(108, y(1 + i), 1064, q, { on: 6, now: ['6@same'], wait: L(6, '@sees', 0) + i * 160 }); }).join('');
    return { s: s, dy: 0, go: each(6, function (n, mv) {
      var up = [0, 0], low = [0, 110]; if (mv && n === 4) k.fly('g2', mv, [[0, low, 1, E], [560, up, 1]]); else k.fly('g2', false, [[0, n > 3 ? up : low, 1]]);
      EV.forEach(function (e, i) { var a = [705, 256 + i * 46], z = [LX + 118, LY + 58 + i * 34], u; if (n === 2) { u = L(2, AT[i], 0) - 200; k.fly('l2' + i, mv, mv ? [[0, [705, a[1] - 22], 0], [u, [705, a[1] - 22], 0, E], [u + 420, a, 1]] : [[0, a, 1]]); }
        else if (n === 3 && mv) { u = L(3, '@lines', 0) + i * 220 - 60; k.fly('l2' + i, mv, [[0, a, 1], [u, a, 1, E], [u + 620, z, 1], [u + 760, z, 0]]); } else k.fly('l2' + i, false, [[0, z, 0]]); }); }) };
  };

  // step 3: stop keeps the log, rm takes it away, and each new version does an rm
  S[3] = function () {
    k.dir = 'train-tickets';
    var s = '', W = 746, y = function (i) { return 176 + i * 38; }, UX = 874, UW = 310, Y5 = 452, NO = '<tspan fill="#F4A79A">No such container</tspan>';
    s += t.term(96, 104, W, 316, 'Terminal', { on: 0, now: [] });
    s += t.cmd(108, y(0), W - 24, '$ docker stop tickets-old', { on: 1, off: 3, now: ['1@stops'], wait: '@max' }) + t.cmd(108, y(1), W - 24, 'tickets-old', { on: 1, off: 3, now: [], wait: '@container' });
    s += t.cmd(108, y(2), W - 24, '$ docker logs tickets-old', { on: 2, off: 3, now: ['2@asks'], wait: 0 }) + J.map(function (q, i) { return t.cmd(108, y(3 + i), W - 24, q.replace(/, "version": "1.4"/, i ? ' ...' : '$&'), { on: 2, off: 3, now: ['2@lines'], wait: L(2, '@lines', 0) + i * 140 }); }).join('');
    s += t.typ('c3a', 108, y(0), W - 24, '$ docker rm tickets-old', { on: 3, now: ['3@docker'], wait: 0 }, L(3, '@uses', 0), 46) + t.cmd(108, y(1), W - 24, 'tickets-old', { on: 3, now: ['3@deletes'], wait: '@deletes' });
    s += t.cmd(108, y(3), W - 24, '$ docker logs tickets-old', { on: 4, now: ['4@asks'], wait: 0 }) + t.cmd(108, y(4), W - 24, 'Error response from daemon: ' + NO + ': tickets-old', { on: 4, now: ['4@no'], wait: '@answer' }, 1);
    s += LG.hole(UX, 116, UW, LG.unitH(3) - 6, ['No container'], { on: 3, off: '4@deleted', now: ['4@no'], wait: L(3, '@deletes', 0) + 560 }) + LG.hole(UX, 116, UW, LG.unitH(3) - 6, ['No container,', 'and no log'], { on: 4, now: ['4@deleted'], wait: '@deleted' });
    s += LG.unit('u3', UX, 116, UW, '1.4', 3, EV.map(function (e) { return [e, { now: ['2@lines'] }]; }), { on: 0, now: ['1@container'] }, { dead: { on: 1, wait: '@stops', now: ['2@stopped'] }, lo: { on: 0, now: ['1@log', '2@keeps'] } });
    // where the two things are now
    var st = function (x, name, sign, list) { return part(LG.hl(x, Y5 + 24, 532, 104, 16) + '<rect class="sheet" x="' + x + '" y="' + (Y5 + 24) + '" width="532" height="104" rx="12"/>' + k.known(sign, x + 50, Y5 + 76, 58) + text(x + 96, Y5 + 66, name, B), KP({ on: 0, off: 5, now: [] })) + list.map(function (q) { return part(LG.tx(x + 96, Y5 + 102, q[0], 24, { ok: '#1F5B3E', bad: '#A03E28', off: '#52627F' }[q[1]], 650), KP(q[2])); }).join(''); };
    s += st(96, 'The container', 'container', [['Runs', 'ok', { on: 0, off: '1@stops' }], ['Stopped', 'off', { on: 1, off: '3@deletes', wait: '@stops' }], ['Deleted', 'bad', { on: 3, off: 5, wait: '@deletes' }]]);
    s += st(652, 'Its log', 'log', [['Docker keeps it', 'ok', { on: 0, off: '2@still' }], ['Still there', 'ok', { on: 2, off: '3@deletes', wait: '@still' }], ['Is it there?', 'off', { on: 3, off: '4@deleted', wait: '@deletes' }], ['Deleted too', 'bad', { on: 4, off: 5, wait: '@deleted' }]]);
    // each new version
    var ONE = function (x, v, o) { return LG.app(x, Y5, 280, 92, v, o) ; }, PAP = function (x, v, o) { return part(LG.hl(x, Y5, 214, 92, 14) + '<rect class="sheet" x="' + x + '" y="' + Y5 + '" width="214" height="92" rx="10"/>' + k.known('log', x + 36, Y5 + 46, 44) + text(x + 68, Y5 + 54, 'Log of ' + v, B), KP(o)); };
    s += LG.hole(96, Y5, 280, 92, ['Deleted'], { on: 5, now: [], wait: '@deletes+500' }) + LG.hole(390, Y5, 214, 92, ['Log of 1.4: lost'], { on: 5, now: ['6@lost'], wait: '@deletes+500' });
    s += '<g id="v3">' + ONE(96, '1.4', { on: 5, now: [], wait: 0 }) + PAP(390, '1.4', { on: 5, now: [], wait: 0 }) + '</g>';
    s += t.ar('M612,' + (Y5 + 46) + ' H652', [664, Y5 + 46], { on: 5, now: [], wait: '@starts' }, NAVY) + ONE(676, '1.5', { on: 5, now: ['5@starts', '6@runs'], wait: '@starts' }) + PAP(970, '1.5', { on: 5, now: [], wait: '@starts' });
    s += k.pill(816, Y5 + 140, 'The shop runs on', 'ok', { on: 6, now: ['6@runs'], wait: '@runs' }) + k.pill(350, Y5 + 140, 'You see it when you need a line', 'bad', { on: 6, now: ['6@need'], wait: '@need' });
    return k.typed({ s: s, dy: 0, go: each(6, function (n, mv) { if (n < 3) LG.here('u3'); else if (n === 3 && mv) LG.gone('u3', mv, L(3, '@deletes', 0)); else LG.gone('u3'); if (n < 5) LG.here('v3'); else if (n === 5 && mv) LG.gone('v3', mv, L(5, '@deletes', 0), [0, 30]); else LG.gone('v3'); }) }, 6);
  };

  // step 4: one Pod, two containers one after the other; then a new version and a new Pod
  S[4] = function () {
    k.dir = 'train-tickets';
    var s = '', y = function (i) { return 488 + i * 33; }, PY = 158, OLD = 'tickets-b5cd6fc5b-n56l9', NEW = 'tickets-84c5c645b7-mr7pz';
    var pod = function (x, w, name, o) { return part(LG.hl(x, PY, w, 238, 18) + '<g class="own"><rect x="' + x + '" y="' + PY + '" width="' + w + '" height="238" rx="14" fill="#EAF1FF" stroke="#326CE5" stroke-width="2.400"/></g>' + k.known('pod', x + 28, PY + 27, 34) + LG.mo(x + 54, PY + 34, name), KP(o)); };
    var one = function (x, w, v, o, lo, f) { return LG.app(x, PY + 54, w, 66, v, o, Object.assign({ fs: 22, name: 'Tickets ' + v }, f)) + LG.log(x, PY + 130, w, 1, [['app started', {}]], lo, { c: LG.VER[v], head: 'Log' }); };
    s += '<g id="g4">' + part(LG.hl(96, 104, 1088, 308, 20) + '<g transform="translate(96 104)">' + k.rack(1088, 308, '', 'Kubernetes node') + '</g>', KP({ on: 0, now: ['1@kubernetes'] }));
    s += LG.hole(130, PY, 650, 238, ['The old Pod is deleted,', 'and its logs too'], { on: 4, off: '6@only', now: ['5@not'], wait: '@deletes+600' }) + LG.hole(130, PY, 650, 238, ['Here was the only copy', 'of the log'], { on: 6, now: ['6@only'], wait: '@only' });
    s += '<g id="p4">' + pod(130, 650, OLD, { on: 1, now: ['2@pod'], wait: '@better' }) + one(148, 296, '1.4', { on: 1, off: '2@crashes', now: [], wait: '@better' }, { on: 1, now: ['3@log'], wait: '@better' }) + LG.app(148, PY + 54, 296, 66, '1.4', { on: 2, now: ['2@crashes'], wait: '@crashes' }, { fs: 22, name: 'Crashed', c: '#B4553F' }) + one(466, 296, '1.4', { on: 2, now: ['2@new'], wait: '@new' }, { on: 2, now: [], wait: '@new' }) + '</g>';
    s += pod(806, 344, NEW, { on: 4, now: ['4@new#2'], wait: '@makes' }) + one(824, 308, '1.5', { on: 4, now: [], wait: '@makes' }, { on: 4, now: [], wait: '@makes' }) + '</g>';
    s += t.term(96, 426, 1088, 220, 'Terminal', { on: 3, now: [], wait: 0 }) + t.cmd(108, y(0), 1064, '$ kubectl logs deploy/tickets --previous', { on: 3, now: ['3@option'], wait: 0 }) + t.cmd(108, y(1), 1064, J[0], { on: 3, now: ['3@log'], wait: '@shows' });
    s += t.cmd(108, y(2), 1064, '$ kubectl logs ' + OLD, { on: 5, now: ['5@asks'], wait: 0 }) + t.cmd(108, y(3), 1064, 'error: error from server (NotFound): pods "' + OLD + '"', { on: 5, now: [], wait: '@answer' }, 1) + t.cmd(108, y(4), 1064, '<tspan fill="#F4A79A">not found</tspan> in namespace "default"', { on: 5, now: ['5@not'], wait: '@answer' }, 1);
    return { s: s, dy: 0, go: each(6, function (n, mv) { if (mv && n === 3) k.fly('g4', mv, [[0, [0, 90], 1, E], [480, [0, 0], 1]]); else k.fly('g4', false, [[0, [0, n < 3 ? 90 : 0], 1]]); if (n < 4) LG.here('p4'); else if (n === 4 && mv) LG.gone('p4', mv, L(4, '@deletes', 0)); else LG.gone('p4'); }) };
  };
})();
