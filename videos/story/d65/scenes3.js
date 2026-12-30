/* Steps 8 to 12: the form, the plan, the scan. The row of five places at the top (H.row) is the same in steps 8 to 16.
   The lines of the terminals are from docs/stories/notes/d65.md. */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, text = k.text, L = k.when, KP = t.KP, B = t.B, NAVY = k.NAVY, C = k.COL, D = k.tokd, H = k.h65, A = k.ai, o = H.o, mono = H.mono, mid = H.mid, big = H.big;
  // the row: a list of the states of each place in this step; a place with no list stays empty
  H.row = function (f, y) { return A.gates(96, y || 92, 1088, [['Form', 'source', f.form || []], ['Plan', 'find', f.plan || []], ['Scan', 'guardrail', f.scan || []], ['Team rule', 'test', f.own || []], ['Person', 'person', f.person || []]], { on: 0, now: [] }); };
  var Z = H.Z = function (st, now) { return [[st, { on: 0, now: now || [] }]]; };
  // a terminal and its lines: T = H.tm(x, y, w, h, op); T.s; T(i, text, op, bad)
  H.tm = function (x, y, w, h, op, g) { g = g || 32; var f = function (i, s, q, bad) { return t.cmd(x + 10, y + 66 + i * g, w - 20, s, q, bad); }; f.s = t.term(x, y, w, h, 'Terminal', op); f.idle = function (off, on) { return t.cmd(x + 10, y + 66, w - 20, '<tspan fill="#3FD36B" font-weight="700">➜</tspan>  <tspan fill="#3CCFE0">' + k.dir + '</tspan> <tspan fill="#E9EBEE">█</tspan>', { on: on || 0, off: off, now: [] }); }; f.type = function (id, i, s, q, at, ms) { return t.typ(id, x + 10, y + 66 + i * g, w - 20, s, q, at, ms || 44); }; return f; };
  var DIR = 'check-the-answer';

  S[8] = function () {
    k.dir = DIR; var s = '', N = H.net(96, 176, 1088, 470), T = H.tm(96, 390, 1088, 256, o(6, 0, []), 29), src = [H.kv('security_group_id', 'sg-0a1b2c3...'), H.kv('description', 'Report ...'), H.kv('protocol', 'tcp'), H.kv('from_port', '5432')];
    s += H.row({ form: [['open', o(2, '@form', ['2@form', '3@asks', '7@stops'], '7@stops')], ['bad', o(7, '@stops', [])]] });
    s += N.cloud(o(0, 0, [], 3)) + N.tool(o(0, 0, [], 3)) + N.db(o(0, 0, [], 3)) + N.wall(o(0, 0, [], 3)) + N.doors(o(0, 0, [], 3), [0, 1, 2]) + N.door(3, 'bad', o(0, 0, [], '1@closes')) + N.door(3, 'closed', o(1, '@closes', ['1@door'], 3)) + N.way('ok', o(0, 0, [], '1@closes')) + N.way('stop', o(1, '@closes+200', [], 3));
    // two questions of the form, then a name that does not exist
    s += '<g id="q7">' + k.duoI('find', 96, 176, 544, 'Does each name exist?', 'For example: ip_protocol', o(3, '@name', ['3@name']), { c: 'k' }) + k.duoI('settings', 96, 284, 544, 'Does each value have the correct type?', 'For example: a number for a port', o(3, '@value', ['3@value']), { c: 'k' });
    s += t.ide(660, 176, 524, 202, 'wrong-name/report.tf', o(4, 0, ['6@file'])) + src.map(function (r, i) { return t.src(668, 246 + i * 34, 508, i + 2, r, o(4, 0, i === 2 ? ['4@protocol'] : [])); }).join('');
    s += H.box(96, 408, 524, 110, mono(166, 476, 'protocol', 32, { b: 700, c: H.BAD }) + text(596, 474, 'Invented', { a: 'end', c: 'k' }), o(4, '@protocol', [], 6), 'bad') + t.no(132, 464, o(4, '@protocol', [], 6)) + H.box(660, 408, 524, 110, mono(730, 476, 'ip_protocol', 32, { b: 700, c: H.GOOD }) + text(1160, 474, 'Correct', { a: 'end', c: 'k' }), o(5, '@correct', [], 6), 'ok') + t.ok(696, 464, o(5, '@correct', [], 6)) + '</g>';
    s += T.s + T(0, '$ cp wrong-name/report.tf .', o(6, 0, ['6@file'])) + T(1, '$ terraform init', o(6, '@terraform', ['6@init'])) + T.type('v7', 2, '$ terraform validate', o(7, 0, []), 60, 44) + T(3, 'Error: Missing required argument', o(7, '@missing', ['7@missing']), 1) + T(4, 'The argument "ip_protocol" is required, but no definition was found.', o(7, '@missing+200', ['7@missing'])) + T(5, 'Error: Unsupported argument', o(7, '@not', ['7@not']), 1) + T(6, 'An argument named "protocol" is not expected here.', o(7, '@not+200', ['7@not']));
    return k.typed({ s: s, dy: 0, go: H.down('q7', 6, 90, 7) }, 7);
  };

  S[9] = function () {
    k.dir = DIR; var s = '', T = H.tm(96, 172, 1088, 176, o(0, 0, [])), N = H.net(560, 370, 624, 276, { tw: 0, bw: 272, at: .22 }), wx = N.wx;
    s += H.row({ form: [['open', o(0, 0, [], '2@success')], ['ok', o(2, '@success', ['2@valid', '5@valid'])]] });
    s += '<g id="t8">' + T.s + T.idle('1@draft') + T(0, '$ cp draft-1/report.tf .', o(1, '@draft', ['1@draft'])) + T(1, '$ terraform validate', o(1, '@command', ['1@command'])) + T(2, H.OK('Success!') + ' The configuration is valid.', o(2, '@success', ['2@success'])) + '</g>';
    s += H.box(96, 370, 436, 276, '', o(2, '@valid', [])) + big2(124, 440, 'Valid', H.GOOD, o(2, '@valid', ['2@valid'])) + t.ok(264, 428, o(2, '@valid')) + row(494, 'Each name exists', o(3, '@name', ['3@name'])) + row(542, 'Each value has its type', o(3, '@value', ['3@value'])) + t.ghost8(o(5, '@not', ['5@good']));
    s += N.cloud(o(4, 0, [])) + N.db(o(4, 0, [])) + N.wall(o(4, 0, [])) + N.doors(o(4, 0, []), [0, 1, 2]) + N.door(3, 'bad', o(4, '@door', ['4@door'])) + t.txt(wx + 154, 450, 'If this rule goes live:', o(4, '@door', []), { c: 'k' }) + t.txt(wx + 178, 482, 'Open for each address', o(4, '@each', []), { s: 'font-size:25px;font-weight:650;fill:#8E3A26' }) + t.no(wx + 154, 474, o(4, '@each'));
    s += [0, 1].map(function (i) { var x = 590, y = 440 + i * 110; return part('<path class="own" d="M' + (x + 28) + ',' + (y + 14) + ' L' + (wx - 14) + ',' + (N.py - 6 + i * 8) + '" stroke="#C98F80" stroke-width="3"/>' + k.known('laptop', x, y, 48, { c: '#A9604E' }), KP(o(4, L(4, '@each', 0) + i * 200, []))); }).join('');
    return { s: s, dy: 0, go: H.down('t8', 2, 130, 5) };
  };
  var big2 = function (x, y, s, c, op) { return t.txt(x, y, s, op, { s: 'font-size:46px;font-weight:700;fill:' + c }); };
  var row = function (y, a, op) { return part('<rect class="hl" x="108" y="' + (y - 26) + '" width="412" height="44" rx="9"/>' + text(156, y + 4, a, { s: 'font-size:25px;font-weight:600' }), KP(op)) + t.ok(134, y - 4, Object.assign({}, op, { now: [] })); };
  t.ghost8 = function (op) { return H.ghost(116, 578, 396, 50, 'Is the rule good? Not asked', op, 1); };

  S[10] = function () {
    k.dir = DIR; var s = '', T = H.tm(96, 172, 760, 300, o(2, 0, [])), RX = 880, RW = 304, i, long = '';
    s += H.row({ form: Z('ok'), plan: [['open', o(1, '@plan', ['1@plan'], '5@shows')], ['eye', o(5, '@shows', ['5@plan'])]] });
    s += T.s + T.type('p9', 0, '$ terraform plan -out=plan.out', o(2, 0, []), 250, 46) + T(1, '# aws_vpc_security_group_ingress_rule.report will be created', o(2, '@result', [])) + [['  ' + H.OK('+') + ' from_port   = 5432', []], ['  ' + H.OK('+') + ' to_port     = 5432', []], ['  ' + H.OK('+') + ' cidr_ipv4   = "0.0.0.0/0"', ['4@source', '5@fact']]].map(function (r, i) { return T(2 + i, r[0], o(2, L(2, '@result', 0) + 120 * (i + 1), r[1])); }).join('') + T(5, '<tspan font-weight="700">Plan:</tspan> 1 to add, 0 to change, 0 to destroy.', o(2, L(2, '@result', 0) + 520, ['3@one', '3@end']));
    s += k.duoI('find', RX, 172, RW, 'The plan', 'Before a change', o(2, 0, [], 6), { c: 'k' });
    // first: a list between the file and the cloud
    s += H.box(96, 230, 300, 300, k.known('source', 246, 336, 110) + mid(246, 446, 'Your file', 28, 700) + mid(246, 484, 'report.tf', 24, 550, '#4A5670'), o(1, 0, ['1@changes'], 2)) + t.ar('M408,380 H466', [478, 380], o(1, '@plan', [], 2), NAVY, { w: 5 }) + H.box(490, 230, 300, 300, k.known('find', 640, 336, 110) + mid(640, 446, 'The plan', 28, 700) + mid(640, 484, 'A list of changes', 24, 550, '#4A5670'), o(1, '@plan', ['1@plan', '1@list'], 2));
    s += t.ar('M802,380 H860', [872, 380], o(1, '@before', [], 2), '#8794AE', { w: 5, dash: 1 }) + H.ghost(884, 230, 300, 300, '', o(1, '@before', [], 2)) + part(k.known('cloud', 1034, 336, 110) + mid(1034, 446, 'The cloud', 28, 700) + mid(1034, 484, 'Not changed yet', 24, 550, '#4A5670'), KP(o(1, '@before', [], 2)));
    s += '<g id="f9">' + part(k.file(RX, 306, 'plan.out', { on: 0 }, { icon: 'document', w: 200 }).s.replace(/^<g class="part[^>]*><g class="in">/, '').replace(/<\/g><\/g>$/, ''), KP(o(2, '@file', ['2@file', '7@file']))) + '</g>' + t.txt(RX + 218, 339, 'saved', o(2, '@file', []), { c: 'k' });
    s += H.box(RX, 380, RW, 92, text(RX + 22, 418, 'The source', { c: 'k' }) + mono(RX + 22, 452, '0.0.0.0/0', 26, { b: 700, c: '#1D4FA3' }), o(4, '@source', ['4@zeros'], 6));
    // three numbers; what the plan says and what it does not say
    [['1', 'to add', '@one', '#3F8F5F'], ['0', 'to change', '@change', '#8794AE'], ['0', 'to destroy', '@destroy', '#8794AE']].forEach(function (q, i) { var x = 96 + i * 258; s += H.box(x, 494, 244, 72, '<text x="' + (x + 26) + '" y="545" style="font-size:42px;font-weight:700;fill:' + q[3] + '">' + q[0] + '</text>' + text(x + 66, 541, q[1], { s: 'font-size:25px;font-weight:650' }), o(3, q[2], ['3' + q[2]])); });
    s += H.box(96, 584, 374, 62, text(150, 624, 'It shows the fact', { s: 'font-size:25px;font-weight:650' }), o(5, '@shows', ['5@fact'])) + t.ok(124, 615, o(5, '@shows')) + H.ghost(486, 584, 370, 62, 'It does not say: bad', o(5, '@say', []), 1);
    // a long plan
    for (i = 0; i < 26; i++) { var y = 188 + i * 15, w = 90 + (i * 53) % 150; long += i === 15 ? '' : '<rect x="' + (RX + 26 + (i % 5 ? 14 : 0)) + '" y="' + y + '" width="' + w + '" height="6" rx="3" fill="' + (i % 5 ? '#C3D1E8' : '#8EA3C6') + '"/>'; }
    s += H.box(RX, 172, RW, 474, '<g class="own">' + long + '<rect x="' + (RX + 40) + '" y="412" width="96" height="8" rx="4" fill="#B4553F"/></g>', o(6, '@hundreds', ['6@lines'], 7)) + H.face9(RX + RW / 2, 634, o(6, '@tired', ['6@person'], 7));
    s += t.ar('M' + (RX + 100) + ',370 V452', [RX + 100, 464], o(7, '@later'), NAVY, { a: 90, w: 5 }) + k.duoI('test', RX, 478, RW, 'A later check', 'It reads this file', o(7, '@later', ['7@check']), { c: 'k' });
    return k.typed({ s: s, dy: 0 }, 7);
  };
  H.face9 = function (x, y, op) { return part('<rect class="own" x="' + (x - 132) + '" y="' + (y - 56) + '" width="264" height="52" rx="13" fill="#fff" stroke="#CF8F7C" stroke-width="2"/>' + mid(x, y - 21, 'Easy to miss', 24, 650, H.BAD), KP(op)); };

  S[11] = function () {
    k.dir = DIR; var s = '', T = H.tm(96, 470, 1088, 176, o(3, 0, [])), FX = 624, FW = 560, F = ['Port 22 open for all', 'Port 3389 open for all', 'Port 80 open for all', 'All ports open', 'No description'], y = function (i) { return 252 + i * 38; };
    s += H.row({ form: Z('ok'), plan: Z('eye'), scan: [['open', o(1, '@scan', ['1@scan'], '4@five')], ['ok', o(4, '@five', ['4@passed', '5@green'])]] });
    s += '<g id="t10">' + t.ide(96, 172, 500, 280, 'report.tf', o(0, 0, ['1@file', '3@file', '3@open'])) + [['  ip_protocol = ' + D.s('"tcp"'), 4], ['  from_port   = ' + D.n('5432'), 5], ['  to_port     = ' + D.n('5432'), 6], ['  cidr_ipv4   = ' + D.s('"0.0.0.0/0"'), 7]].map(function (r, i) { return t.src(106, 256 + i * 42, 480, r[1], r[0], { on: 0, now: i === 3 ? ['3@rule'] : [] }); }).join('');
    s += t.paper(FX, 172, FW, 280, 'Known faults', '#8793AC', o(1, '@list', ['1@list', '2@list'], 5)) + F.map(function (r, i) { return part('<rect class="hl" x="' + (FX + 10) + '" y="' + (y(i) - 18) + '" width="' + (FW - 20) + '" height="36" rx="8"/>' + text(FX + 28, y(i) + 8, r), KP(o(1, L(1, '@known', 0) + i * 130, [], 5))) + t.ok(FX + FW - 120, y(i), o(4, L(4, '@five', 0) + i * 90, [], 5)); }).join('') + t.txt(FX + FW - 28, 210, '... and many more', o(2, '@large', ['2@large'], '4@five'), { a: 'end', c: 'k', s: 'font-size:22px' });
    s += part('<g id="l10">' + k.known('find', FX + FW - 48, y(0), 52) + '</g>', KP(o(1, '@compares', [], 5))) + '</g>';
    s += T.s + T(0, '$ uvx checkov -f report.tf --compact --quiet', o(3, '@checkov', ['3@checkov'])) + T(1, 'terraform scan results:', o(4, '@result', [])) + T(2, H.OK('Passed checks: 5') + ', Failed checks: 0, Skipped checks: 0', o(4, '@five', ['4@five']));
    // green, and open
    s += H.box(FX, 172, FW, 130, k.known('guardrail', FX + 66, 237, 76) + big(FX + 124, 228, 'The scan: 0 faults', 30, 700, H.GOOD) + text(FX + 124, 264, 'A tool for security', { c: 'k' }), o(5, 0, ['5@green']), 'ok') + t.ok(FX + FW - 40, 237, o(5, 0)) + H.box(FX, 322, FW, 130, k.known('postgres', FX + 66, 387, 76) + big(FX + 124, 378, 'The rule: too open', 30, 700, H.BAD) + text(FX + 124, 414, 'It opens the database for all', { c: 'k' }), o(5, '@database', ['5@opens']), 'bad') + t.no(FX + FW - 40, 387, o(5, '@still'));
    return { s: s, dy: 0, go: H.both(H.down('t10', 3, 90, 5), H.each(5, function (n, mv) { var u = L(1, '@list', 0), E = 'cubic-bezier(.45,0,.2,1)'; if (n === 1 && mv) k.fly('l10', mv, [[0, [0, 0], 1], [u, [0, 0], 1, E], [u + 1300, [0, 152], 1]]); else k.fly('l10', false, [[0, [0, n < 1 ? 0 : 152], 1]]); })) };
  };

  S[12] = function () {
    k.dir = DIR; var s = '', T = H.tm(96, 442, 1088, 204, o(5, 0, [])), Q = [['22', 'open for all', '@twenty'], ['3389', 'open for all', '@thirty'], ['80', 'open for all', '@eighty'], ['All ports', 'in one rule', '@all'], ['Description', 'is it missing?', '@last']], W = 170;
    s += H.row({ form: Z('ok'), plan: Z('eye'), scan: Z('ok', ['1@checks']) });
    s += '<g id="c11">' + Q.map(function (q, i) { var x = 96 + i * 183.6; return H.box(x, 176, W, 238, '', o(1, L(1, '@five', 0) - 300 + i * 110, i === 0 ? ['6@doors'] : [])) + part(k.known('guardrail', x + W / 2, 266, 68) + mid(x + W / 2, 348, 'Check ' + (i + 1), 24), KP(o(1, L(1, '@five', 0) - 300 + i * 110, [], i < 3 ? 2 + q[2] : 3 + q[2]))) + part(k.known(i === 4 ? 'document' : 'firewall', x + W / 2, 234, 68) + mid(x + W / 2, 318, q[0], q[0].length > 5 ? 25 : 38, 700) + mid(x + W / 2, 356, q[1], 22, 560, '#4A5670'), KP(o(i < 3 ? 2 : 3, q[2], [(i < 3 ? 2 : 3) + q[2]]))); }).join('');
    s += H.ghost(96 + 5 * 183.6, 176, W, 238, '', o(4, 0, []), 1) + t.txt(96 + 5 * 183.6 + W / 2, 286, '5432', o(4, '@port', []), { a: 'middle', s: 'font-size:38px;font-weight:700;fill:#8E3A26' }) + t.txt(96 + 5 * 183.6 + W / 2, 326, 'No card', o(4, 0, []), { a: 'middle', s: 'font-size:24px;font-weight:650;fill:#8E3A26' }) + '</g>';
    s += T.s + T.idle('5@same', 5) + T(0, '$ uvx checkov -f port-22/report.tf --compact --quiet', o(5, '@same', ['5@open', '5@twenty'])) + T(1, 'Passed checks: 4, ' + H.RED('Failed checks: 1') + ', Skipped checks: 0', o(6, '@scan', ['6@stops'])) + T(2, 'Check: CKV_AWS_24: "Ensure no security groups allow ingress from 0.0.0.0:0 to port 22"', o(6, '@scan+150', [])) + T(3, H.RED('FAILED') + ' for resource: aws_vpc_security_group_ingress_rule.report', o(6, '@stops', ['6@stops']), 1);
    s += t.no(96 + W - 24, 200, o(6, '@stops'));
    return { s: s, dy: 0, go: H.down('c11', 5, 90, 6) };
  };
})();
