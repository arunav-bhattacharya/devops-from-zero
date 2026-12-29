/* Steps 2 and 3: three orders with no question, and what goes away with a deleted Pod. */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, L = k.when, KP = t.KP, tx = k.tx, mo = k.mo, Q = k.q46, C = Q.C, TX = 200;

  S[2] = function () {
    var s = '', X = 400, W = 784, i, RK = [[18, 394], [424, 342]], px = function (i) { return X + [27, 217, 505][i]; };      // three copies on two servers, as in step 17
    s += t.who('Daniel', 239, 320, 2.1, { on: 0, now: ['1@daniel'] }) + Q.time(164, 412, '10:20', { on: 0, now: [] }) + Q.one(96, 484, 286, 'alarm', 'On call today', { on: 1, off: 5, now: ['1@call'], wait: '@call' }, { z: 25, h: 60 });
    s += part(Q.hl(X, 104, W, 330, 20) + '<rect class="own" x="' + X + '" y="104" width="' + W + '" height="330" rx="20" fill="#EEF4FF" stroke="#326CE5" stroke-width="2.400"/>' + k.known('cluster', X + 36, 134, 36) + tx(X + 64, 143, 'Cluster: a group of servers', 25, 'start', 700), KP({ on: 2, now: ['2@cluster'], wait: 0 }));
    s += Q.field(X, 104, W, 330, { on: 0, off: 2, now: ['1@alarms'] }, { c: '#FBF3EE', s: '#C98F80' }) + part(k.known('alarm', X + 170, 268, 150) + tx(X + 280, 258, 'Payment fails', 46, 'start', 750, C.BAD) + tx(X + 280, 306, 'Alarm of 10:12', 28, 'start', 650), KP({ on: 0, off: 2, now: [] }));
    RK.forEach(function (r, i) { s += Q.rack(X + r[0], 164, r[1], 252, 'web-' + (i + 1), { on: 2, wait: L(2, '@group', 0) + i * 160 }); });
    [0, 1, 2].forEach(function (i) { s += part(k.crate(px(i) + 13, 262, 152, 78, '', { c: '#7A5FB4' }) + '<rect x="' + (px(i) + 65) + '" y="279" width="48" height="44" rx="9" fill="#fff"/>' + k.known('cost', px(i) + 89, 301, 32, { c: '#7A5FB4' }), KP({ on: 2, off: '3@pod', now: [], wait: L(2, '@servers', 0) + i * 120 })); });
    [0, 1, 2].forEach(function (i) { s += part(k.pod('q2' + i, px(i), 240, { name: 'Pod', states: ['runs', 'error', 'gone'].slice(1), z: .96, app: 'cost' }), KP({ on: 3, now: ['3@pod', i ? '' : '5@new'].filter(String), wait: L(3, '@pod', 0) + i * 140 })); });
    s += t.ar('M330,250 H376', [388, 250], { on: 4, now: [], wait: '@kubectl' }, '#46536C', { w: 5 }) + part('<rect class="own" x="292" y="176" width="104" height="38" rx="9" fill="#15171A"/>' + mo(344, 202, 'kubectl', 20, 'middle', 700, '#8FE0AE'), KP({ on: 4, now: [], wait: '@kubectl' }));
    [['Payment app', '@start'], ['Database', 1], ['Server', 2]].forEach(function (q, i) { s += k.duoI('restart', X + i * 265.5, 456, 253, q[0], 'Start again', { on: 4, now: ['6@orders'], wait: i ? L(4, '@start', 0) + i * 330 : '@start' }, {}); });
    [0, 1, 2].forEach(function (i) { s += Q.one(X + i * 265.5, 566, 253, 0, 'A guess', { on: 6, now: [], wait: L(6, '@guess', 0) - 500 + i * 220 }, { kind: 'r', mid: 1, z: 25, h: 62 }); });
    s += Q.field(96, 484, 286, 144, { on: 5, now: ['6@question'], wait: '@fault' }, { dash: 1, s: '#8794AE' }) + Q.say(120, 526, 'What is wrong?', 27, { on: 5, wait: '@fault' }, 0, 0, 700) + Q.say(120, 572, 'Nobody asked', 24, { on: 6, wait: '@no' }, C.BAD);
    return { s: s, dy: 0, go: Q.each(6, function (n, mv) { [0, 1, 2].forEach(function (i) { if (n === 5 && mv && !i) k.podTo('q20', mv, 'error', [[L(5, '@new', 0), 'gone'], [L(5, '@came', 0) + 200, 'error']]); else k.podTo('q2' + i, false, 'error'); }); }) };
  };

  S[3] = function () {
    k.dir = 'bookshop-broken'; var s = '', PW = 700, TY = 384, TH = 262, ln = function (n) { return TY + 64 + n * 30; }, OLD = 'letters-6d884ff685-268r9', NEW = 'letters-6d884ff685-qm9ht', a = { on: 4, off: 6 }, b = { on: 7 };
    var box = function (id, o) { return part('<g id="' + id + '">' + k.podOpen(96, 104, PW, 262, 'letters', { state: id === 'n3' ? 'new' : 0 }) + '</g>', KP(o)); };
    s += part(k.podOpen(96, 104, PW, 262, 'x', { state: 'gone' }), KP({ on: 6, now: [] }));
    // the old Pod with all that it has
    s += '<g>' + part('<g id="o3">' + k.podOpen(96, 104, PW, 262, 'letters') + k.crate(120, 180, 226, 118, 'letters', { sign: 'document', c: '#5E86B0' }) + '<g id="o3x">' + k.crate(120, 180, 226, 118, 'letters', { sign: 'document', state: 'dead' }) + '</g>' + tx(120, 342, 'RESTARTS', 22, 'start', 700) + '<g id="o3r-0">' + tx(250, 344, '0', 30, 'start', 750) + '</g><g id="o3r-1">' + tx(250, 344, '1', 30, 'start', 750, C.BAD) + '</g></g>', KP({ on: 1, off: 7, now: [], wait: '@letters' })) + '</g>';
    s += Q.diary(372, 176, 226, 172, 'Before', { on: 3, off: '6@delete+300', now: ['3@diary', '4@before'], wait: '@log' }, [['order 1042', { on: 3, wait: '@answer' }], ['stops', { on: 3, wait: '@answer' }, C.BAD]]) + Q.diary(614, 176, 164, 172, 'Now', { on: 3, off: '6@delete+300', now: [], wait: '@answer' }, []);
    // the new Pod
    s += part(k.podOpen(96, 104, PW, 262, 'letters', { state: 'new' }) + k.crate(120, 180, 226, 118, 'letters', { sign: 'document', c: '#5E86B0' }) + tx(120, 342, 'RESTARTS', 22, 'start', 700) + tx(250, 344, '0', 30, 'start', 750), KP({ on: 6, now: ['6@healthy'], wait: '@new' })) + Q.diary(614, 176, 164, 172, 'Now', { on: 6, now: [], wait: '@healthy' }, []);
    s += part('<rect class="own" x="372" y="176" width="226" height="172" rx="12" fill="#fff" stroke="#C0664F" stroke-width="2.200" stroke-dasharray="8 7"/>' + tx(485, 256, 'Before', 23, 'middle', 700, C.BAD) + tx(485, 290, 'not there', 23, 'middle', 650, C.BAD), KP({ on: 7, now: [], wait: '@not' }));
    // the order that it stops at
    s += Q.one(812, 104, 372, 'document', 'letters prints labels', { on: 1, off: 5, now: ['1@labels'], wait: '@labels' }, { z: 25, h: 66 });
    s += Q.one(812, 190, 372, 'clock46', 'Night: it stopped', { on: 2, off: 5, now: [], wait: '@stopped' }, { z: 25, h: 66 }) + Q.one(812, 276, 372, 'restart', 'Then it runs again', { on: 2, off: 5, now: [], wait: '@runs' }, { z: 25, h: 66 });
    s += Q.field(812, 104, 372, 176, { on: 5, now: ['5@order', '8@order'], wait: '@order' }) + part(k.known('package', 858, 154, 58) + tx(900, 163, 'Order 1042', 31, 'start', 750) + '<rect class="own" x="836" y="200" width="324" height="58" rx="10" fill="#F8E3DC" stroke="#C0664F" stroke-width="2" stroke-dasharray="8 6"/>' + tx(998, 237, 'No address', 25, 'middle', 700, C.BAD), KP({ on: 5, now: [], wait: '@order' }));
    s += Q.one(812, 298, 372, 'person', 'Somebody can repair it', { on: 5, off: 6, now: [], wait: '@somebody' }, { kind: 'g', z: 25, h: 66 }) + Q.one(812, 298, 372, 'restart', 'The next stop will come', { on: 8, now: [], wait: '@next' }, { kind: 'r', z: 25, h: 66 });
    s += Q.field(96, TY, 1088, TH, { on: 0, off: 4, now: ['1@try'] }, { dash: 1 }) + Q.say(640, TY + 110, 'A restart as a first try?', 34, { on: 0, off: '3@why' }, 0, 'middle', 700) + Q.say(640, TY + 160, 'Look at one small app', 26, { on: 1, off: '3@why', wait: '@take' }, C.MUT, 'middle') + Q.say(640, TY + 142, 'Why did it stop?', 38, { on: 3, off: 4, wait: '@why' }, 0, 'middle', 750);
    s += t.term(96, TY, 1088, TH, 'Terminal of Daniel', { on: 4, now: [], wait: 0 });
    [['$ kubectl logs ' + OLD + ' \\', 0], ['    --previous', '@option'], ['letters 3.0 starts', '@shows'], ['ready on port 8000', '@shows'], ['/ 200', '@shows']].forEach(function (q, i) { s += t.cmd(108, ln(i), 1064, q[0], { on: 4, off: 6, now: i < 2 ? ['4@logs'] : [], wait: q[1] }); });
    s += t.cmd(108, ln(5), 1064, 'order 1042', { on: 4, off: 6, now: [], wait: '@shows' }) + t.cmd(108, ln(6), 1064, 'letters stops: ' + Q.R('order 1042 has no address'), { on: 4, off: 6, now: ['5@last'], wait: '@shows' });
    s += t.cmd(108, ln(0), 1064, '$ kubectl delete pod ' + OLD, { on: 6, now: ['6@delete'], wait: '@delete' }) + t.cmd(108, ln(1), 1064, 'pod "' + OLD + '" deleted from default namespace', { on: 6, now: [], wait: '@delete+300' });
    s += t.cmd(108, ln(2), 1064, '$ kubectl logs ' + NEW + ' \\', { on: 7, now: ['7@ask'], wait: 0 }) + t.cmd(108, ln(3), 1064, '    --previous', { on: 7, now: [], wait: 0 }) + t.cmd(108, ln(4), 1064, 'Error from server (BadRequest): previous terminated container "letters"', { on: 7, now: [], wait: '@answer' }) + t.cmd(108, ln(5), 1064, 'in pod "' + NEW + '" ' + Q.R('not found'), { on: 7, now: ['7@not'], wait: '@answer' });
    return { s: s, dy: 0, go: Q.each(8, function (n, mv) {
      var st = n === 2 && mv ? L(2, '@stopped', 0) : 0, up = n === 2 && mv ? L(2, '@started', 0) : 0; if (st) { k.fly('o3x', mv, [[0, [0, 0], 0, 'steps(1,end)'], [st, [0, 0], 1, 'steps(1,end)'], [up, [0, 0], 0]]); k.svTurn('o3r-', ['0', '1'], mv, '0', [[up, '1']]); } else { k.see('o3x', 0); k.svTurn('o3r-', ['0', '1'], false, n < 2 ? '0' : '1'); }
      if (n === 6 && mv) { var d = L(6, '@delete', 0) + 300; k.fly('o3', mv, [[0, [0, 0], 1], [d, [0, 0], 1], [d + 400, [0, 26], 0]]); } else k.see('o3', n < 6); }) };
  };
})();
