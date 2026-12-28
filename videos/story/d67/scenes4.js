/* Steps 15 to 19: the label on the Pod, its right place in the file, the check at the entrance, first a report, then a no. */
(function () {
  var k = KIT, S = k.S, t = k.work, L = k.when, Z = k.d67, O = Z.O, C = Z.C, tx = Z.tx, mn = Z.mn, INK = '#1F2A44', A = Z.a, Y = Z.y;
  var gr = function (q) { return '<tspan fill="#8FE0AE" font-weight="700">' + q + '</tspan>'; }, rd = function (q) { return '<tspan fill="#FFA79C" font-weight="700">' + q + '</tspan>'; };
  // one Pod with its label below the name, w x 104
  var pod = function (x, y, w, name, team, o, kind) { return Z.p(k.podOpen(x, y, w, 112, name, { state: kind === 'none' ? 'error' : 0 }) + Z.tagArt(x + w / 2, y + 80, team || ' ', kind || 'ok', 20, w - 30), o); };

  S[15] = function () {
    k.dir = 'cargobird'; var s = '', TY = 330, T = Z.term(96, TY, 1088, 312, 'Terminal of Olivia', O(4, '@builds')), i;
    // the page and the computers
    s += Z.sheet(96, 150, 440, 330, Z.R(96, 150, 440, 60, 14, '#E4ECFA') + tx(122, 190, 'The catalog', 26, 0, 700) + mn(122, 268, 'parcel-track', 24) + tx(410, 268, 'tracking', 24, 0, 700) + mn(122, 330, 'parcel-photo', 24) + tx(410, 330, 'delivery', 24, 0, 700) + mn(122, 392, 'parcel-print', 24) + tx(410, 392, 'print', 24, 0, 700, Z.COL.print), O(1, 0, { off: 2, n: ['1@catalog'] }));
    s += Z.room(780, 150, 404, 330, 'cluster', 'The computers', O(1, '@computers', { off: 2 })) + [0, 1].map(function (j) { return Z.p(Z.rackAt(806, 212 + j * 126, 352, 112), O(1, '@computers', { off: 2 })); }).join('') + Z.t(658, 300, 'They do not', O(1, '@read', { off: 2 }), 26, 'middle', 700, C.BADT) + Z.t(658, 334, 'read this page', O(1, '@read', { off: 2 }), 26, 'middle', 700, C.BADT);
    s += Z.sheet(780, 510, 404, 100, k.known('cost', 832, 560, 58) + tx(878, 569, 'The bill comes from here', 25, 0, 700), O(1, '@bill', { off: 2 }));
    // a label, large
    s += Z.pod(96, 130, 660, 330, 'A Pod', O(2, '@pod', { off: 4 }), '') + Z.p(Z.tagArt(426, 320, 'label', '', 40), O(2, '@labels', { off: '3@key' })) + Z.p(Z.tagArt(426, 320, 'team: print', 'ok', 48), O(3, '@key', { off: 4 }));
    s += Z.sheet(800, 170, 384, 130, tx(826, 224, 'A label', 32, 0, 750) + tx(826, 268, 'a small note on a thing', 26, 0, 600, C.MUT), O(2, '@labels', { off: 4, h: 1 }));
    var W = Z.tagW('team: print', 48), kx = 426 - W / 2 + 48 * 1.45, ch = 48 * .602;
    s += Z.p(Z.ln('M' + kx + ',376 v14 h' + ch * 4 + ' v-14', '#4F7DB8', 4) + tx(kx + ch * 2, 428, 'key', 30, 'middle', 700), O(3, '@key', { off: 4 })) + Z.p(Z.ln('M' + (kx + ch * 6) + ',376 v14 h' + ch * 5 + ' v-14', '#4F7DB8', 4) + tx(kx + ch * 8.5, 428, 'value', 30, 'middle', 700), O(3, '@value', { off: 4 }));
    s += Z.sheet(800, 326, 384, 130, tx(826, 380, 'team: whose is it?', 26, 0, 700) + tx(826, 422, 'print: this team', 26, 0, 700, C.OKT), O(3, '@here', { off: 4, h: 1 }));
    // into the cluster
    s += Z.room(740, 108, 444, 206, 'cluster', 'Practice cluster', O(4, 0));
    s += Z.sheet(96, 108, 270, 206, k.known('image', 231, 176, 84) + mn(231, 268, 'parcel-print:1.0', 21, 'middle'), O(4, '@image', { n: ['4@image'], off: '7@template' })) + Z.sheet(394, 108, 230, 206, k.known('helm', 509, 176, 84) + tx(509, 268, 'The chart', 24, 'middle', 650), O(5, '@helm', { h: 1, off: '7@template' }));
    s += Z.t(962, 218, 'Six apps run here', O(4, 0, { off: '5@sends' }), 25, 'middle', 650) + Z.t(962, 254, 'with one Pod or two', O(4, 0, { off: '5@sends' }), 22, 'middle', 600, C.MUT) + Z.wayAr(211, 640, 728, O(4, '@copies', { off: '7@template' }));
    [0, 1].forEach(function (j) { s += Z.p('<g id="p15-' + j + '">' + k.podOpen(762 + j * 206, 170, 194, 126, 'Pod ' + (j + 1), {}) + '</g>', O(5, '@sends+' + (500 + j * 160))) + Z.tag(859 + j * 206, 260, 'team: print', 'ok', O(6, '@both', { n: ['7@label'] }), 20, 182); });
    s += T.s + T.l(0, '$ docker build -t parcel-print:1.0 parcel-print', O(4, '@builds', { off: 6, h: 1 })) + T.l(1, '$ kind load docker-image parcel-print:1.0 --name cargobird', O(4, '@copies', { off: 6, h: 1 })) + T.l(2, 'Image: "parcel-print:1.0" ... not yet present on node ..., loading...', O(4, '@practice', { off: 6 }));
    s += T.l(3, '$ helm install parcel-print \\', O(5, '@helm', { off: 6, h: 1 })) + T.l(4, '    parcel-print/chart/parcel-print -n cargo', O(5, '@helm+120', { off: 6 })) + T.l(5, 'NAME: parcel-print', O(5, '@sends', { off: 6 })) + T.l(6, 'STATUS: deployed', O(5, '@sends', { off: 6 }));
    ['$ kubectl get pods -n cargo -L team', 'NAME                            READY   STATUS    RESTARTS   AGE   TEAM', 'address-check-dd754ffb4-q8zdh   1/1     Running   0          23s', 'driver-app-58bcfc8b45-5ngfl     1/1     Running   0          23s   drivers', 'parcel-print-6584c9b89-4c564    1/1     Running   0          2s    ' + gr('print'), 'parcel-print-6584c9b89-pxvhw    1/1     Running   0          2s    ' + gr('print'), '...'].forEach(function (q, j) { s += T.l(j, q, O(6, j ? '@again' : '@asks', { n: j === 4 || j === 5 ? ['6@both'] : [] })); });
    s += Z.p(Z.R(96, 108, 528, 206, 14, '#15171A') + '<text class="mono own" x="124" y="160" style="font-size:22px;font-weight:600;fill:#9AA3B2">values.yaml of the chart</text><text class="mono own" x="124" y="236" style="font-size:36px;font-weight:700;fill:#8FE0AE">team: print</text>', O(7, '@template')) + Z.wayAr(224, 636, 728, O(7, '@template'), C.OK) + Z.word(490, 272, 'The team label', 'ok', O(7, '@team'), 27);
    return { s: s, dy: 0 };
  };

  S[16] = function () {
    var s = '', X = 96, W = 610, YY = function (i) { return 170 + i * 28.5; }, RX = 740, RW = 444;
    var LN = [Y('apiVersion', A('apps/v1')), Y('kind', A('Deployment')), Y('metadata'), '  ' + Y('name', A('route-plan')), '  ' + Y('namespace', A('cargo')), '  ' + Y('labels'), '    ' + Y('team', A('routes')), Y('spec'), '  ' + Y('replicas', A('1')), '  ' + Y('selector'), '    ' + Y('matchLabels'), '      ' + Y('app', A('route-plan')), '  ' + Y('template'), '    ' + Y('metadata'), '      ' + Y('labels'), '        ' + Y('app', A('route-plan'))];
    s += t.ide(X, 104, W, 542, 'route-plan.yaml', { on: 2, wait: '@opens', now: [] });
    LN.forEach(function (q, i) { s += t.src(X + 12, YY(i), W - 24, i + 1, q, { on: 2, wait: '@opens', now: i === 5 || i === 6 ? ['2@label'] : i < 5 ? [] : [] }); });
    s += t.src(X + 12, YY(16), W - 24, 17, '        ' + Y('team', A('routes')), { on: 7, wait: '@lower', now: ['7@lower'] }, 'add');
    s += Z.p(Z.R(X + 110, YY(16) - 14, 330, 28, 6, 'none', '#FF9C8E', 2.4, '8 6') + '<text class="onb" x="' + (X + 126) + '" y="' + (YY(16) + 8) + '" style="font-size:21px;font-weight:650;fill:#FFA79C">no team here</text>', O(5, '@missing', { off: '7@lower' }));
    // who says it
    s += Z.p(k.draw('Figure', 230, 560, 4.2, Object.assign({ pose: 'stand' }, k.CAST.Max)) + k.label(230, 610, 'Team routes'), O(1, 0, { off: '2@opens' })) + Z.sheet(420, 190, 764, 120, k.known('person', 484, 250, 68, { c: Z.COL.routes }) + tx(540, 262, 'route-plan has our label', 36, 0, 700), O(1, '@team', { off: '2@opens', h: 1 })) + Z.sheet(420, 340, 764, 170, mn(450, 396, 'NAME              TEAM', 25, 0, 600, C.MUT) + mn(450, 460, 'route-plan-...', 27, 0, 700) + Z.R(706, 432, 220, 42, 8, '#FFF3EF', C.BAD, 2, '8 7') + tx(960, 462, 'but it is empty', 26, 0, 700, C.BADT), O(1, '@strange', { off: '2@opens' }));
    // the two parts of the file
    s += Z.tag(RX + RW / 2, 200, 'team: routes', 'ok', O(2, '@label', { off: 3 }), 38) + Z.t(RX + RW / 2, 290, 'It is there, at the top', O(2, '@stands', { off: 3 }), 30, 'middle', 700) + Z.p(Z.ln('M' + (X + W + 6) + ',160 h12 V' + (YY(6) + 12) + ' h-12', '#4F7DB8', 4), O(3, '@top')) + Z.p(Z.ln('M' + (X + W + 6) + ',' + (YY(12) - 12) + ' h12 V' + (YY(16) + 12) + ' h-12', '#4F7DB8', 4), O(4, '@lower'));
    s += Z.sheet(RX, 160, RW, 190, k.known('deployment', RX + 50, 212, 56) + tx(RX + 90, 222, 'The Deployment', 28, 0, 700) + tx(RX + 24, 282, 'keeps the right number', 24, 0, 600, C.MUT) + tx(RX + 24, 314, 'of Pods', 24, 0, 600, C.MUT) + Z.tagArt(RX + 326, 306, 'team: routes', 'ok', 20), O(3, '@deployment', { h: 1, off: 6 }));
    var P = function (team, o, o2) { return Z.p('<g id="' + (team ? 'n16' : 'o16') + '">' + k.podOpen(RX + 40, 478, RW - 80, 150, team ? 'A new Pod' : 'The new Pod', { state: team ? 'new' : 0 }) + '</g>', o) + Z.p(Z.tagArt(RX + RW / 2, 580, team || 'no label', team ? 'ok' : 'none', 24), o2); };
    s += Z.t(RX + RW / 2, 420, 'Makes each Pod', O(4, '@makes'), 28, 'middle', 700) + Z.p(Z.ln('M' + (RX + RW / 2) + ',434 V456', C.NAVY, 4) + '<path class="own" d="M' + (RX + RW / 2) + ',470 l-9,-16 h18 z" fill="' + C.NAVY + '"/>', O(4, '@makes'));
    s += P('', O(4, '@each', { off: '7@makes' }), O(5, '@no', { off: '7@makes' })) + P('team: routes', O(7, '@makes'), O(7, '@makes+200'));
    s += Z.sheet(RX, 160, RW, 190, k.known('cost', RX + 50, 212, 56) + tx(RX + 90, 222, 'The cost', 28, 0, 700) + tx(RX + 24, 282, 'Only a Pod uses a server.', 25, 0, 650) + tx(RX + 24, 318, 'So the label belongs there.', 25, 0, 650, C.OKT), O(6, '@cost', { h: 1 }));
    return { s: s, dy: 0 };
  };

  // the lines of the policy
  var PL = { 5: Y('spec'), 6: '  ' + Y('validationActions', '[' + A('Audit') + ']'), 7: '  ' + Y('failurePolicy', A('Ignore')), 12: '    ' + Y('namespaceSelector'), 13: '      ' + Y('matchLabels'), 14: '        ' + Y('kubernetes.io/metadata.name', A('cargo')), 15: '    ' + Y('resourceRules'), 16: '      - ' + Y('apiGroups', A('[apps]')), 17: '        ' + Y('apiVersions', A('[v1]')), 18: '        ' + Y('resources', A('[deployments, statefulsets, daemonsets]')), 19: '        ' + Y('operations', A('[CREATE, UPDATE]')), 20: '  ' + Y('validations'), 21: '    - ' + Y('message', A('Write the label "team" into the part that makes the Pods.')), 22: '      ' + Y('expression', A('&gt;-')), 23: '        ' + A("object.spec.template.metadata.?labels.?team.orValue('') != ''") };

  S[17] = function () {
    var s = '', i, x, y;
    Z.APPS.forEach(function (q, j) { s += Z.app(96 + j % 3 * 371, 120 + Math.floor(j / 3) * 116, 346, q[0], q[2] ? 'team: ' + q[1] : '', O(1, 0, { off: 3 }), O(1, q[2] ? 0 : '@four', { off: 3 })); });
    for (i = 0; i < 6; i++) { x = 96 + i % 3 * 371; y = 366 + Math.floor(i / 3) * 116; s += Z.hole(x, y, 346, 92, 'A new app: team?', O(1, '@more+' + i * 90, { off: 2 }), C.BADT); }
    s += Z.p(k.draw('Figure', 230, 586, 2.75, Object.assign({ pose: 'stand' }, k.CAST.Olivia)) + k.label(230, 624, 'Olivia'), O(2, 0, { off: 3 })) + Z.p([0, 1, 2, 3, 4, 5, 6].map(function (j) { return Z.R(350 + (j % 2) * 8, 584 - j * 28, 260, 36, 5, '#fff', '#8DA3C4', 2) + mn(368 + (j % 2) * 8, 609 - j * 28, 'app-' + (7 - j) + '.yaml', 20); }).join(''), O(2, '@each', { off: 3 })) + Z.word(480, 382, 'Again and again', 'bad', O(2, '@again', { off: 3 }), 25);
    s += Z.sheet(760, 410, 424, 170, k.known('find', 830, 495, 84) + tx(890, 486, 'A program', 32, 0, 750) + tx(890, 526, 'must look for her', 25, 0, 600, C.MUT), O(2, '@program', { off: 3, h: 1 }));
    // the entrance
    s += Z.p('<g id="a17">' + k.podOpen(96, 132, 250, 130, 'An app', {}) + '</g>', O(3, '@app')) + Z.way(112, { gate: O(3, '@entrance', { h: 1 }), guard: O(4, '@kyverno'), room: O(3, 0) }) + Z.wayAr(207, 360, 458, O(3, '@comes')) + Z.wayAr(207, 712, 818, O(3, '@comes'));
    s += Z.sheet(96, 340, 1088, 190, k.known('find', 190, 435, 110) + tx(280, 424, 'Each app must come through here', 36, 0, 750) + tx(280, 476, 'So one check here sees all of them', 29, 0, 600, C.MUT), O(3, '@place', { off: 4, h: 1 }));
    s += Z.sheet(96, 340, 532, 240, k.known('guardrail', 166, 414, 84) + tx(230, 408, 'Kyverno', 36, 0, 750) + tx(230, 450, 'a free tool in the cluster', 25, 0, 600, C.MUT) + tx(122, 534, 'It stands at the entrance', 27, 0, 650), O(4, '@kyverno', { off: 5, h: 1 })) + Z.sheet(652, 340, 532, 240, k.known('source', 722, 414, 84) + tx(786, 408, 'A policy', 36, 0, 750) + tx(786, 450, 'the rule of Olivia', 25, 0, 600, C.MUT) + mn(678, 534, 'team-label.yaml', 25, 0, 700), O(4, '@policy', { off: 5, h: 1 }));
    var K = Z.code(96, 322, 1088, 'team-label.yaml', [12, 13, 14, 15, 16, 17, 18, 19].map(function (n) { return [n, PL[n], { off: 6, now: n === 14 ? ['5@part#2'] : n === 18 ? ['5@apps'] : [] }]; }), O(5, 0), 324); s += K.s;
    s += Z.word(1040, K.y(2), 'This part', '', O(5, '@part#2', { off: 6 }), 23) + Z.word(1040, K.y(6), 'All apps', '', O(5, '@apps', { off: 6 }), 23);
    [20, 21, 22, 23].forEach(function (n, j) { s += K.l(j, n, PL[n], O(6, 0, { n: n === 23 ? ['6@makes', '6@team'] : [] })); });
    s += Z.sheet(120, 530, 1040, 96, tx(146, 588, 'In words:', 25, 0, 600, C.MUT) + tx(270, 589, 'in the part that makes the Pods, team is not empty', 30, 0, 700), O(6, '@team'));
    return { s: s, dy: 0, go: Z.each(6, function (n, mv) { var a = L(3, '@comes', 0) + 300; if (n === 3) Z.go('a17', mv, [[0, [-40, 0], 0], [a - 200, [-40, 0], 0], [a, [0, 0], 1]]); else k.fly('a17', false, [[0, [0, 0], 1]]); }) };
  };

  S[18] = function () {
    k.dir = 'cargobird'; var s = '', T = Z.term(96, 290, 1088, 354, 'Terminal of Olivia', O(5, 0, { off: 7 }));
    // the question
    s += Z.way(150, { gate: O(1, 0, { off: 4, n: ['1@check'] }), guard: O(1, 0, { off: 4 }), room: O(1, 0, { off: 4 }) }) + Z.app(96, 200, 300, 'an old app', '', O(1, '@app', { off: 3 })) + Z.wayAr(245, 406, 458, O(1, '@app', { off: 4 }));
    s += Z.p(tx(640, 460, 'Refuse it?', 60, 'middle', 750) + tx(640, 516, 'The check can say no', 28, 'middle', 600, C.MUT), O(1, '@refuse', { off: 2 }));
    // what if
    s += Z.whatif(640, 124, O(2, 0, { off: 4 }), 'What if: this did not happen');
    s += Z.sheet(96, 380, 520, 230, k.known('alarm', 150, 432, 58) + mn(192, 440, 'address-check', 26, 0, 700) + tx(122, 508, 'It has a fault', 28, 0, 700, C.BADT) + tx(122, 556, 'It has no label too', 26, 0, 600, C.MUT), O(2, '@fault', { off: 4 }), { c: '#FFF6F3', s: C.BAD });
    s += Z.p('<g id="r18">' + Z.R(96, 200, 300, 92, 13, '#fff', '#4F7DB8', 2.4) + k.known('tool', 140, 246, 54) + tx(178, 240, 'Urgent repair', 26, 0, 700) + mn(178, 272, 'address-check', 20) + '</g>', O(3, '@check', { off: 4 })) + Z.sheet(96, 200, 300, 92, k.known('tool', 140, 246, 54) + tx(178, 240, 'Urgent repair', 26, 0, 700) + mn(178, 272, 'address-check', 20), O(2, '@urgent', { off: '3@check' }));
    s += Z.p('<circle class="own" cx="764" cy="245" r="44" fill="' + C.BAD + '"/>' + tx(764, 257, 'No', 34, 'middle', 750, '#fff'), O(3, '@no', { off: 4 })) + Z.word(245, 326, 'It waits outside', 'bad', O(3, '@waits', { off: 4 }), 25);
    s += Z.sheet(652, 380, 532, 230, [0, 1, 2, 3].map(function (j) { return k.draw('Figure', 716 + j * 76, 560, 1.9, Object.assign({ pose: 'stand' }, [k.CAST.Alice, k.CAST.Jack, k.CAST.Grace, k.CAST.Tom][j])); }).join('') + tx(1010, 480, 'Customers', 27, 0, 700) + tx(1010, 520, 'wait too', 27, 0, 700, C.BADT), O(3, '@customers', { off: 4 }));
    // the word Audit
    var E = Z.code(96, 108, 620, 'team-label.yaml', [[5, PL[5], {}], [6, PL[6], { now: ['4@audit'] }], [7, PL[7], { now: ['8@ignore'] }]], O(4, 0), 166); s += E.s;
    s += Z.sheet(740, 108, 444, 166, mn(766, 162, 'Audit', 34, 0, 700, '#1F4FA0') + k.tick(780, 202) + tx(806, 211, 'let it in', 27, 0, 650), O(4, '@audit', { off: 6 })) + Z.p(k.tick(780, 242) + tx(806, 251, 'write a report', 27, 0, 650), O(4, '@write', { off: 6 }));
    s += Z.g('w18', Z.way(340, { gate: O(4, '@let', { off: 5 }), guard: O(4, '@let', { off: 5 }), room: O(4, '@let', { off: 5 }) }) + Z.wayAr(435, 356, 458, O(4, '@let', { off: 5 })) + Z.wayAr(435, 712, 818, O(4, '@let', { off: 5 }), C.OK) + Z.p('<g id="a18">' + Z.R(96, 392, 250, 86, 13, '#fff', '#4F7DB8', 2.2) + k.known('pod', 136, 435, 48) + tx(170, 429, 'An app', 25, 0, 700) + tx(170, 460, 'no team', 22, 0, 650, C.BADT) + '</g>', O(4, '@let', { off: 5 })) + Z.sheet(470, 556, 714, 86, k.known('document', 516, 599, 54) + tx(556, 608, 'Report: this app has no team', 27, 0, 700), O(4, '@report', { off: 5, h: 1 })));
    // the report
    s += T.s + T.l(0, '$ kubectl apply -f team-label.yaml', O(5, '@sends', { off: 6, h: 1 })) + T.l(1, 'validatingpolicy.policies.kyverno.io/team-label created', O(5, '@policy', { off: 6 })) + T.l(3, '$ kubectl get policyreports -n cargo', O(5, '@looks', { off: 6, h: 1 }));
    s += Z.word(900, T.y(5), 'It reads the seven apps that run', '', O(5, '@already', { off: 6 }), 24);
    s += T.l(0, '$ kubectl get policyreports -n cargo', O(6, 0, { off: 7 })) + T.l(1, HEAD, O(6, 0, { off: 7 }));
    REP.forEach(function (q, j) { s += T.l(j + 2, line(q, q[2]), O(6, '@report', { off: 7, n: q[2] ? ['6@three'] : ['6@four'] }), 0); });
    s += Z.sheet(740, 108, 210, 166, tx(845, 196, '3', 76, 'middle', 750, C.OKT) + tx(845, 246, 'pass', 28, 'middle', 700), O(6, '@three', { off: 7 })) + Z.sheet(974, 108, 210, 166, tx(1079, 196, '4', 76, 'middle', 750, C.BADT) + tx(1079, 246, 'fail', 28, 'middle', 700), O(6, '@four', { off: 7 }));
    // Kyverno itself stops
    var rep = Z.R(96, 392, 300, 86, 13, '#fff', '#4F7DB8', 2.2) + k.known('tool', 136, 435, 48) + tx(172, 429, 'Urgent repair', 25, 0, 700) + mn(172, 461, 'address-check', 20);
    s += Z.way(340, { gate: O(7, 0), guard: O(7, 0, { off: '7@stop' }), room: O(7, 0) }) + Z.p(k.known('guardrail', 638, 416, 72, { state: 'dead' }), O(7, '@stop')) + Z.wayAr(435, 406, 458, O(7, 0)) + Z.p('<g id="q18">' + rep + '</g>', O(7, 0));
    s += Z.whatif(585, 307, O(7, '@stop'));
    s += Z.word(585, 580, 'Kyverno does not answer', 'bad', O(7, '@nobody', { off: '8@ignore' }), 27);
    s += Z.sheet(740, 108, 444, 166, mn(766, 162, 'Ignore', 34, 0, 700, '#1F4FA0') + tx(766, 204, 'If Kyverno does not answer:', 25, 0, 650, C.MUT) + k.tick(780, 238) + tx(806, 247, 'let it in', 27, 0, 650), O(8, '@ignore', { h: 1 })) + Z.wayAr(435, 712, 818, O(8, '@let'), C.OK);
    s += Z.sheet(96, 556, 1088, 86, k.known('tool', 146, 599, 54, { state: 'new' }) + tx(190, 608, 'A missing name does not stop a repair', 29, 0, 700, C.OKT), O(8, '@missing'));
    return { s: s, dy: 0, go: Z.each(8, function (n, mv) { var c = L(8, '@let', 0); if (n === 8) Z.go('q18', mv, [[0, [0, 0]], [c + 100, [0, 0]], [c + 1000, [761, 14]]]); else k.fly('q18', false, [[0, [0, 0], 1]]); var a = L(3, '@no', 0), b = L(4, '@let', 0); if (n === 3) Z.go('r18', mv, [[0, [0, 0]], [Math.max(50, a - 700), [0, 0]], [Math.max(200, a - 200), [64, 0]], [Math.max(500, a + 100), [0, 0]]]); else k.fly('r18', false, [[0, [0, 0], 1]]); if (n === 4) Z.go('a18', mv, [[0, [0, 0]], [b + 200, [0, 0]], [b + 1100, [786, 14]]]); else k.fly('a18', false, [[0, [0, 0], 1]]); }) };
  };
  var HEAD = 'NAME      KIND         NAME            PASS   FAIL   WARN   ERROR   SKIP   AGE', REP = [['09e0...', 'parcel-print ', 1], ['157e...', 'route-plan   ', 0], ['5254...', 'pickup-time  ', 0], ['7091...', 'price-list   ', 0], ['7b52...', 'driver-app   ', 1], ['8b1a...', 'parcel-track ', 1], ['faf0...', 'address-check', 0]];
  var line = function (q, ok, age) { return q[0] + '   Deployment   ' + q[1] + '   ' + (ok ? gr('1') + '      0' : '0      ' + rd('1')) + '      0      0       0      ' + (age || '10s'); };

  S[19] = function () {
    k.dir = 'cargobird'; var s = '', T = Z.term(96, 290, 1088, 354, 'Terminal of Olivia', O(4, 0, { off: 6 })), N = [['address-check', 'addresses', 'grace'], ['pickup-time', 'pickup', 'tom'], ['price-list', 'prices', 'zoe'], ['route-plan', 'routes', 'max']], X = function (i) { return 96 + i * 278; };
    // whose is this?
    N.forEach(function (q, i) { s += Z.app(X(i), 120, 254, q[0], '', O(1, 0, { off: 2 })) + Z.p(Z.ln('M' + (X(i) + 127) + ',222 V300', C.OK, 4), O(1, '@owner+' + i * 140, { off: 2 })) + Z.p(k.draw('Figure', X(i) + 127, 570, 3.1, Object.assign({ pose: 'raise' }, Z.WHO[q[2]][1])) + k.label(X(i) + 127, 614, 'Team ' + q[1]), O(1, '@owner+' + i * 140, { off: 2 })); });
    // one line in each file
    var E = Z.code(96, 120, 590, 'apps-named.yaml', [[18, '  ' + Y('template'), {}], [19, '    ' + Y('metadata'), {}], [20, '      ' + Y('labels'), {}], [21, '        ' + Y('app', A('address-check')), {}]], O(2, 0, { off: 4 }), 250); s += E.s + E.l(4, 22, '        ' + Y('team', A('addresses')), O(2, '@line', { off: 4, h: 1 }), 'add');
    s += Z.sheet(720, 120, 464, 250, tx(748, 166, 'One line for each app', 27, 0, 700), O(2, '@each', { off: 4 }));
    N.forEach(function (q, i) { s += Z.p(mn(748, 214 + i * 42, q[0], 22) + mn(1160, 214 + i * 42, 'team: ' + q[1], 21, 'end', 700, C.OKT), O(2, '@line+' + i * 120, { off: 4 })); });
    // the new Pod first, then the old one goes
    s += Z.sheet(96, 400, 1088, 236, tx(124, 446, 'address-check', 25, 0, 700), O(2, '@makes', { off: 4 })) + Z.p('<g id="o19">' + k.podOpen(320, 440, 320, 160, 'The old Pod', {}) + Z.tagArt(480, 552, 'no label', 'none', 22) + '</g>', O(2, '@makes', { off: 4 })) + Z.p('<g id="n19">' + k.podOpen(700, 440, 380, 160, 'The new Pod', { state: 'new' }) + Z.tagArt(890, 552, 'team: addresses', 'ok', 22) + '</g>', O(3, 0, { off: 4 })) + Z.word(195, 540, 'A calm hour', 'ok', O(3, '@calm', { off: 4 }), 24);
    // the files and the report
    N.forEach(function (q, i) { s += Z.app(X(i), 130, 254, q[0], q[1], O(4, 0, { off: 6 })); });
    s += Z.t(640, 262, 'Each app names its team now', O(5, '@each', { off: 6 }), 25, 'middle', 700, C.OKT);
    s += T.s + T.l(0, '$ kubectl apply -f apps-named.yaml', O(4, '@files', { off: 5, h: 1 })) + ['namespace/cargo unchanged', 'deployment.apps/address-check configured', 'deployment.apps/driver-app unchanged', 'deployment.apps/parcel-track unchanged', 'deployment.apps/pickup-time configured', 'deployment.apps/price-list configured', 'deployment.apps/route-plan configured'].map(function (q, j) { return T.l(j + 1, q, O(4, '@cluster', { off: 5 })); }).join('');
    s += T.l(8, '$ kubectl get policyreports -n cargo', O(4, '@asks', { off: 5, h: 1 })) + T.l(0, '$ kubectl get policyreports -n cargo', O(5, 0, { off: 6 })) + T.l(1, HEAD, O(5, 0, { off: 6 })) + REP.map(function (q, j) { return T.l(j + 2, line(q, 1, '88s'), O(5, '@seven+' + j * 40, { off: 6 })); }).join('');
    s += Z.word(1085, T.y(0) - 11, '7 pass', 'ok', O(5, '@pass', { off: 6 }), 24);
    // Deny
    var D = Z.code(96, 112, 1088, 'team-label.yaml', [[5, PL[5], {}], [6, PL[6], { off: '6@audit', now: ['6@word'] }], [7, PL[7], { now: ['9@stops'] }]], O(6, 0), 166); s += D.s + D.l(1, 6, '  ' + Y('validationActions', '[' + gr('Deny') + ']'), O(6, '@audit', { h: 1 }));
    s += Z.word(960, D.y(1), 'Deny: say no', 'ok', O(6, '@deny'), 27);
    s += Z.way(316, { gate: O(6, 0), guard: O(6, 0, { off: '9@stops' }), room: O(6, 0) }) + Z.wayAr(411, 366, 458, O(7, 0)) + Z.t(1007, 424, '7 apps run here,', O(6, 0, { off: 8 }), 26, 'middle', 700) + Z.t(1007, 460, 'each with its team', O(6, 0, { off: 8 }), 24, 'middle', 650, C.OKT);
    s += Z.app(96, 356, 254, 'new-app', '', O(7, '@app', { off: 8 })) + Z.p('<circle class="own" cx="764" cy="411" r="38" fill="' + C.OK + '"/>' + tx(764, 422, 'No', 30, 'middle', 750, '#fff'), O(7, '@refuses', { off: 8 })) + Z.sheet(96, 540, 1088, 92, k.known('guardrail', 146, 586, 56) + tx(190, 595, 'An app with no team stays outside', 29, 0, 700, C.OKT), O(7, '@refuses', { off: 8 }));
    s += Z.p('<g id="a19">' + Z.R(96, 356, 254, 92, 13, '#fff', C.OK, 2.2) + k.known('pod', 122, 382, 30) + mn(144, 389, 'address-check', 20, 0, 700) + Z.tagArt(223, 422, 'addresses', 'ok', 20, 226) + '</g>', O(8, 0, { off: 9 })) + Z.wayAr(411, 712, 818, O(8, '@send', { off: 9 }), C.OK) + Z.sheet(96, 540, 1088, 92, k.known('tool', 146, 586, 56, { state: 'new' }) + tx(190, 595, 'It has a name, so its repair comes in', 29, 0, 700, C.OKT), O(8, '@repairs', { off: 9 }));
    // the gap: Kyverno stops
    s += Z.whatif(585, 297, O(9, 0));
    s += Z.p(k.known('guardrail', 638, 392, 72, { state: 'dead' }), O(9, '@stops')) + Z.p('<g id="g19">' + Z.R(96, 356, 254, 92, 13, '#fff', C.BAD, 2.2) + k.known('pod', 122, 382, 30) + mn(144, 389, 'new-app', 20, 0, 700) + Z.tagArt(223, 422, ' ', 'none', 20, 226) + '</g>', O(9, 0)) + Z.wayAr(411, 712, 818, O(9, '@comes'), C.BAD);
    s += Z.sheet(96, 540, 1088, 92, k.known('document', 146, 586, 54) + tx(190, 595, 'The report names it later, so she reads it each week', 29, 0, 700), O(9, '@report', { h: 1 }));
    return { s: s, dy: 0, go: Z.each(9, function (n, mv) { var e = L(9, '@comes', 0); if (n === 9) Z.go('g19', mv, [[0, [0, 0]], [e, [0, 0]], [e + 1000, [784, 14]]]); else k.fly('g19', false, [[0, [0, 0], 1]]); var a = L(3, '@new', 0), b = L(3, '@old', 0); if (n === 3) { Z.go('n19', mv, [[0, [0, -30], 0], [a, [0, -30], 0], [a + 400, [0, 0], 1]]); Z.go('o19', mv, [[0, [0, 0], 1], [Math.max(a + 1000, b), [0, 0], 1], [Math.max(a + 1000, b) + 400, [0, 30], 0]]); } else { k.see('n19', 1); k.see('o19', n < 3); } var c = L(8, '@send', 0); if (n === 8) Z.go('a19', mv, [[0, [0, 0]], [c, [0, 0]], [c + 1000, [784, 14]]]); else k.fly('a19', false, [[0, [0, 0], 1]]); }) };
  };
})();
