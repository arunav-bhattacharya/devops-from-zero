/* Steps 13 to 17: the own rule and its tests, the plan as data, the context, the second draft, the review. */
(function () {
  var k = KIT, S = k.S, t = k.work, R = k.pr, part = k.part, text = k.text, L = k.when, KP = t.KP, B = t.B, NAVY = k.NAVY, C = k.COL, D = k.tokd, H = k.h65, A = k.ai, o = H.o, mono = H.mono, mid = H.mid, big = H.big, DIR = 'check-the-answer';
  var Z = H.Z;

  S[13] = function () {
    k.dir = DIR; var s = '', T = H.tm(96, 482, 652, 164, o(7, 0, [])), ok = Z('ok'), i;
    s += H.row({ form: ok, plan: Z('eye'), scan: ok, own: [['open', o(1, '@team#2', ['1@team#2'], '7@pass')], ['ok', o(7, '@pass', ['7@trust'])]] });
    // the rule: one sentence, then a small script
    s += '<g id="b12"><g id="a12">' + H.box(96, 176, 1088, 92, k.known('test', 146, 222, 58), o(1, '@team', ['1@writes'])) + t.txt(196, 232, 'Each team knows something of its own', o(1, '@team', [], '2@port'), { s: 'font-size:30px;font-weight:650' }) + t.txt(196, 232, 'Port 5432 never opens for all addresses', o(2, '@port', ['2@never']), { s: 'font-size:32px;font-weight:700' }) + part(k.file(0, 0, 'check_plan.py', { on: 0 }).s.replace(/^<g class="part[^>]*><g class="in">/, '<g transform="translate(948 196)">').replace(/<\/g><\/g>$/, '</g>'), KP(o(3, '@python', ['3@script']))) + '</g>';
    // two questions and the stop
    var q = function (x, a, b, w, w2) { return H.box(x, 292, 330, 108, text(x + 24, 334, a, { c: 'k' }) + big(x + 24, 374, b, 28, 700), o(4, w, ['4' + w])) + part('<g class="own"><rect x="' + (x + 250) + '" y="306" width="66" height="38" rx="11" fill="#1F3A78"/></g><text x="' + (x + 283) + '" y="333" text-anchor="middle" style="font-size:23px;font-weight:700;fill:#fff">Yes</text>', KP(o(4, w2, []))); };
    s += H.box(96, 292, 1088, 108, mid(640, 356, 'Two questions about each firewall rule', 30, 650), o(3, '@two', ['3@questions'], 4));
    s += q(96, 'Is it our port?', '5432', '@port', '@two') + t.ar('M434,346 H456', [466, 346], o(4, '@source'), NAVY, { w: 4 }) + q(474, 'Is the source', 'all addresses?', '@source', '@times') + t.ar('M812,346 H842', [854, 346], o(4, '@stop'), '#B4553F', { w: 5 }) + part('<rect class="hl hbad" x="858" y="286" width="332" height="120" rx="20"/><g class="own"><rect x="864" y="292" width="320" height="108" rx="14" fill="' + k.twoTone('#B4553F') + '"/></g><text x="1024" y="362" text-anchor="middle" style="font-size:46px;font-weight:700;fill:#fff">STOP</text>', KP(o(4, '@stop', ['4@stop']))) + '</g>';
    // a check that never stops anything; then the six tests
    s += H.box(96, 440, 1088, 120, k.known('test', 156, 500, 66) + big(210, 492, 'A check that never stops anything', 28, 650) + text(210, 528, 'It is green too, and it proves nothing', { c: 'k' }), o(5, 0, ['5@check'], 6), 'bad') + t.no(1142, 500, o(5, '@green', [], 6));
    var G = ['5432, all', '5000-6000', 'All ports', 'One address', 'Port 443, all', 'Goes away'];
    s += '<g id="g12">'; for (i = 0; i < 6; i++) { var bad = i < 3, x = 764 + (i % 3) * 142, y = 426 + (bad ? 0 : 112); s += H.box(x, y, 136, 100, mid(x + 62, y + 38, bad ? 'Stop' : 'Go', 25, 700, bad ? H.BAD : H.GOOD) + mid(x + 68, y + 74, G[i], 20, 560), o(6, L(6, bad ? '@three' : '@three#2', 0) + (i % 3) * 170, []), bad ? 'bad' : 'ok') + t.ok(x + 118, y + 20, o(7, L(7, '@all', 0) + i * 90)); } s += '</g>';
    s += T.s + T(0, '$ uv run --with pytest pytest -q', o(7, 0, ['7@all'])) + T(1, H.OK('......') + '  [100%]', o(7, '@six', [])) + T(2, H.OK('6 passed') + ' in 0.02s', o(7, '@pass', ['7@pass']));
    s += H.box(96, 426, 652, 220, big(124, 474, 'Six tests', 30, 700) + text(124, 526, 'Three bad rules: it must stop them', { s: 'font-size:25px' }) + text(124, 572, 'Three good rules: they go through', { s: 'font-size:25px' }), o(6, 0, ['6@tests'], 7));
    return { s: s, dy: 0, go: H.each(7, function (n, mv) { var Y = function (j) { return j < 3 ? 150 : j < 5 ? 70 : 0; }; if (mv && n && Y(n) !== Y(n - 1)) k.fly('b12', mv, [[0, [0, Y(n - 1)], 1, 'cubic-bezier(.45,0,.2,1)'], [480, [0, Y(n)], 1]]); else k.fly('b12', false, [[0, [0, Y(n)], 1]]); }) };
  };

  S[14] = function () {
    k.dir = DIR; var s = '', T = H.tm(96, 452, 1088, 194, o(1, '@command', [])), ok = Z('ok');
    s += H.row({ form: ok, plan: Z('eye', ['1@data']), scan: ok, own: [['ok', o(0, 0, [], '2@own')], ['open', o(2, '@own', ['2@own'], '3@deny')], ['bad', o(3, '@deny', ['5@sentence', '6@found'])]] });
    s += k.file(96, 246, 'plan.out', { on: 0, now: ['1@data'] }, { icon: 'document', w: 210 }).s + t.ar('M318,272 H372', [384, 272], o(1, '@writes'), NAVY, { w: 5 }) + t.ide(396, 172, 440, 262, 'plan.json', o(1, '@json', ['1@json', '2@plan']));
    s += [['"address": ' + D.s('"aws_vpc_..report"'), '6@open'], ['"from_port": ' + D.n('5432'), ''], ['"to_port": ' + D.n('5432'), '3@port'], ['"cidr_ipv4": ' + D.s('"0.0.0.0/0"'), '3@addresses']].map(function (r, i) { return t.src(406, 256 + i * 42, 420, '', '  ' + r[0], o(1, L(1, '@json', 0) + 150 + i * 120, i > 1 ? [r[1]] : [])); }).join('');
    s += t.ar('M848,272 H902', [914, 272], o(2, '@gives'), NAVY, { w: 5 }) + H.box(926, 172, 258, 262, k.known('test', 1055, 234, 76) + mid(1055, 306, 'Her own rule', 26, 700) + mono(1055, 338, 'check_plan.py', 20, { a: 'middle', b: 500 }), o(2, '@own', ['2@own', '6@first']));
    s += part('<g class="own"><rect x="956" y="358" width="198" height="56" rx="14" fill="' + k.twoTone('#B4553F') + '"/></g><text x="1055" y="396" text-anchor="middle" style="font-size:32px;font-weight:700;fill:#fff">DENY</text>', KP(o(3, '@deny', ['3@deny'])));
    s += T.s + T(0, '$ terraform show -json plan.out &gt; plan.json', o(1, '@command', ['1@terraform'])) + T.type('r13', 1, '$ uv run check_plan.py plan.json', o(2, 0, []), 300, 44) + T(2, 'DENY aws_vpc_security_group_ingress_rule.report: port 5432 is open for 0.0.0.0/0', o(3, '@deny', ['3@deny', '3@open']), 1);
    s += H.box(96, 324, 278, 110, text(120, 366, 'Exit code', { c: 'k' }) + text(120, 402, 'A pipeline stops', { s: 'font-size:22px;font-weight:650' }), o(4, '@exit', ['4@pipeline'])) + k.exit(330, 379, 1, o(4, '@one', []), { z: 58 });
    return k.typed({ s: s, dy: 0 }, 6);
  };

  S[15] = function () {
    var s = '', CX = 96, CW = 720, y = function (i) { return 176 + i * 70; };
    s += '<g id="z14">' + A.context(CX, 96, CW, 550, o(2, '@context', ['2@context']), 'All that the model reads for one answer') + A.model(884, 96, 300, 230, o(0, 0, ['2@model', '5@model'])) + part(k.known('ai-agent', 1130, 140, 48), KP(o(1, '@assistant', [])));
    s += H.box(96, 96, CW, 230, k.known('ai-agent', 190, 211, 110) + big(280, 200, 'A second try', 34, 700) + text(280, 244, 'With a better context', { s: 'font-size:27px' }), o(0, 0, ['1@second', '1@context'], 2)) + t.ar('M826,211 H862', [874, 211], o(1, '@assistant', [], 2), NAVY, { w: 5 }) + t.ar('M826,211 H862', [874, 211], o(2, '@reads'), NAVY, { w: 5 }) + '</g>';
    s += A.fact(118, y(0), CW - 44, 'Words', 'The report tool cannot reach the database ...', o(2, '@words', ['2@words'])) + H.ghost(118, y(1), CW - 44, 198, 'Nothing here yet', o(2, '@files', [], '3@address'));
    s += A.fact(118, y(1), CW - 44, 'Address', '203.0.113.25', o(3, '@address', ['3@address', '5@address']), { mono: 1, kind: 'ok' }) + A.fact(118, y(2), CW - 44, 'Plan', '+ cidr_ipv4 = "0.0.0.0/0"', o(3, '@plan', ['3@plan']), { mono: 1 }) + A.fact(118, y(3), CW - 44, 'Error', 'DENY ... port 5432 is open for 0.0.0.0/0', o(3, '@message', ['3@message']), { mono: 1, kind: 'bad' });
    s += A.fact(118, y(4), CW - 44, 'Limit', 'Change only this one rule', o(4, '@limit', ['4@change']));
    s += t.ar('M1034,336 V372', [1034, 384], o(5, 0, []), NAVY, { a: 90, w: 5 }) + H.box(884, 396, 300, 118, text(908, 438, 'The source', { c: 'k' }) + mono(908, 482, '203.0.113.25', 30, { b: 700, c: H.GOOD }), o(5, '@need', ['5@invent']), 'ok') + t.ok(1156, 424, o(5, '@invent'));
    // the file with the rules
    s += H.box(118, y(5), CW - 44, 104, k.known('document', 156, y(5) + 52, 52) + mono(196, y(5) + 34, 'AGENTS.md', 22, { b: 700 }) + text(196, y(5) + 66, 'A firewall rule names one source.', { s: 'font-size:22px' }) + text(196, y(5) + 92, 'If you do not know an address, ask.', { s: 'font-size:22px' }), o(6, '@file', ['6@name', '7@file']));
    s += H.box(884, 532, 300, 114, k.known('github', 932, 589, 54) + text(972, 580, 'In the repository', { s: 'font-weight:650' }) + text(972, 614, 'Read at each start', { c: 'k' }), o(6, '@repository', ['6@repository', '7@start']));
    return { s: s, dy: 0, go: H.down('z14', 2, 140, 7) };
  };

  S[16] = function () {
    k.dir = DIR; var s = '', T = H.tm(96, 388, 1088, 258, o(4, 0, [])), LIM = '4@sends', tf = [D.k('resource') + ' ' + D.s('"aws_vpc_security_group_ingress_rule"') + ' ' + D.s('"report"') + ' {', H.kv('ip_protocol', 'tcp'), H.kv('to_port', '5432'), H.kv('cidr_ipv4', '203.0.113.25/32'), '}   ' + D.c('... one more block, folded')], no = [1, 4, 6, 7, 8];
    s += H.row({ form: [['open', o(0, 0, ['3@check'], '5@valid')], ['ok', o(5, '@valid', ['5@form', '6@green'])]], plan: [['open', o(0, 0, [], '4@plan')], ['eye', o(4, '@plan', ['4@plan'])]], scan: [['open', o(0, 0, [], '5@scan')], ['ok', o(5, '@scan', ['5@scan', '6@green'])]], own: [['open', o(0, 0, [], '5@ok')], ['ok', o(5, '@ok', ['5@own', '6@green'])]] });
    s += '<g id="u15">' + t.ide(96, 168, 760, 206, 'draft-2/report.tf', { on: 0, now: ['1@second'] }) + tf.map(function (r, i) { return t.src(104, 234 + i * 31, 744, no[i], r, { on: 0, now: i === 3 ? ['1@address', '1@with'] : [] }); }).join('');
    s += H.box(880, 168, 304, 206, k.known('laptop', 1032, 232, 78) + mid(1032, 310, 'One computer', 28, 700, H.GOOD) + mid(1032, 346, '/32 at the end', 23, 560), o(1, '@one#2', ['1@computer'], 2), 'ok');
    // our five runs
    var five = function (y, a, f, op, w) { return H.box(880, y, 304, 96, text(904, y + 36, a, { s: 'font-size:23px;font-weight:650' }), op) + [0, 1, 2, 3, 4].map(function (i) { return (f(i) ? t.ok : t.no)(916 + i * 48, y + 66, Object.assign({}, op, { on: op.on, wait: L(op.on, w, 0) + i * 100, now: [] })); }).join(''); };
    s += five(168, 'Correct address: 5 of 5', function () { return 1; }, o(2, '@correct', ['2@five'], 6), '@correct') + five(278, 'Wrong name: 4 of 5', function (i) { return i === 4; }, o(3, 0, ['3@wrong'], 6), '@four') + '</g>';
    s += T.s + T(0, '$ cp draft-2/report.tf .', o(4, 0, [], 5)) + T(1, '$ terraform plan -out=plan.out', o(4, '@plan', ['4@plan'], 5)) + T(2, 'Plan: 2 to add, 0 to change, 0 to destroy.', o(4, '@plan+500', [], 5)) + T(3, '$ terraform show -json plan.out &gt; plan.json', o(4, '@sends', ['4@sends'], 5));
    s += T(0, '$ terraform validate', o(5, 0, [])) + T(1, H.OK('Success!') + ' The configuration is valid.', o(5, '@valid', ['5@valid'])) + T(2, '$ uvx checkov -f report.tf --compact --quiet', o(5, '@scan', [])) + T(3, H.OK('Passed checks: 10') + ', Failed checks: 0, Skipped checks: 0', o(5, '@failure', ['5@failure'])) + T(4, '$ uv run check_plan.py plan.json', o(5, '@own', [])) + T(5, H.OK('OK') + ' 2 firewall rule(s) read, port 5432 is not open for all', o(5, '@ok', ['5@ok', '6@two']));
    s += part('<rect class="own" x="147" y="598" width="26" height="33" rx="7" fill="none" stroke="#E3B45A" stroke-width="3.400"/>', KP(o(6, '@number', [])));
    // two rules read, one asked for
    s += H.box(880, 168, 304, 96, big(904, 230, '2', 48, 700) + text(950, 226, 'firewall rules read', { s: 'font-size:24px;font-weight:650' }), o(6, '@two', ['6@two'])) + H.box(880, 278, 304, 96, big(904, 340, '1', 48, 700) + text(950, 336, 'rule asked for', { s: 'font-size:24px;font-weight:650' }), o(7, '@asked', ['7@one'])) + part('<circle class="own" cx="1144" cy="326" r="21" fill="#E3B45A"/><text x="1144" y="335" text-anchor="middle" style="font-size:27px;font-weight:700;fill:#1F2A44">?</text>', KP(o(7, '@one', [])));
    return { s: s, dy: 0, go: H.down('u15', 4, 110, 7) };
  };

  S[17] = function () {
    k.dir = DIR; var s = '', X = 480, W = 704, y0 = 92, ROW = [[H.RES('report').replace('aws_vpc_security_group_ingress_rule', 'aws_vpc_...ingress_rule'), 1], [H.kv('to_port', '5432'), 6], [H.kv('cidr_ipv4', '203.0.113.25/32'), 7], ['}', 8], [H.RES('ssh').replace('aws_vpc_security_group_ingress_rule', 'aws_vpc_...ingress_rule'), 10], [H.kv('to_port', '22'), 15], [H.kv('cidr_ipv4', '10.0.0.0/16'), 16], ['}', 17]], plain = function (r) { return r.replace(/<[^>]+>/g, ''); }, OUT = '7@takes', FY = 212, yy = function (i) { return FY + 60 + i * 32; };
    s += R.page(X, y0, W, 554, { on: 0, now: ['1@change'], off: 7 }, { title: 'Report tool: firewall rule', no: 58, repo: 'bookshop / cloud', from: 'report-tool' });
    s += '<g id="d16">' + R.file(X + 16, FY + 34, W - 32, 310, 'report.tf', { on: 0, now: [], off: 7 }, { plus: 17, minus: 0 }) + ROW.map(function (r, i) { return R.line(X + 16, yy(i) + 34, W - 32, '', r[1], plain(r[0]), 'add', { on: 0, now: i === 2 ? ['2@address'] : i > 3 ? ['3@second'] : [], off: 7 }); }).join('') + '</g>';
    s += A.frame(X + 114, yy(2) + 17, 478, 34, 'ok', o(2, '@one', [], 7)) + A.frame(X + 114, yy(4) + 17, W - 138, 130, 'bad', o(3, '@second', [], 7));
    s += R.box(X + 16, 572, W - 32, ['After the change: start the report one time'], o(6, '@test', ['6@start'], 7), { btn: 0 }) + H.ghost(X + 16, 572, W - 32, 50, 'No line about a test', o(6, '@missing', [], '6@test'), 1);
    // the three questions of the review
    var Q = function (y, n, a, b, w, bad, op2) { return H.box(96, y, 360, 130, text(150, y + 46, a, { s: 'font-size:24px;font-weight:700' }), Object.assign({}, w, { off: 7 })) + k.num(126, y + 38, n, Object.assign({}, w, { now: [], off: 7 })) + (b ? t.txt(150, y + 86, b, Object.assign({}, op2, { off: 7 }), { s: 'font-size:23px;font-weight:650;fill:' + (bad ? H.BAD : H.GOOD) }) + (bad ? t.no : t.ok)(126, y + 78, Object.assign({}, op2, { off: 7 })) : ''); };
    s += k.duoI('person', 96, 92, 360, 'The review', 'By a person', o(1, '@person', ['1@review'], 7), { c: 'k' });
    s += Q(204, 1, 'Who can come in?', 'One address', o(2, '@who', ['2@who']), 0, o(2, '@good', [])) + Q(348, 2, 'What did nobody ask for?', 'A second rule', o(3, '@nobody', ['3@nobody']), 1, o(3, '@second', [])) + Q(492, 3, 'What is missing?', 'A test of the report', o(6, '@missing', ['6@missing']), 1, o(6, '@test', []));
    s += t.txt(150, 462, 'No check asked for it', o(4, '@no', ['4@question'], '5@two'), { c: 'k', s: 'font-size:22px' }) + t.txt(150, 462, '2 of our 10 answers did it', o(5, '@two', ['5@ten'], 7), { c: 'k', s: 'font-size:22px' });
    // the third draft
    var N = H.net(96, 268, 1088, 378), T = H.tm(96, 92, 560, 116, o(7, 0, []));
    s += T.s + T.idle('7@third', 7) + T(0, '$ cp draft-3/report.tf .', o(7, '@third', ['7@third'])) + H.box(680, 92, 504, 116, k.known('source', 736, 150, 62) + big(784, 142, 'The third draft', 28, 700) + text(784, 178, 'One rule, one address', { s: 'font-size:25px' }), o(7, '@third', ['7@draft'])) + t.ok(1152, 126, o(7, '@address'));
    s += N.cloud(o(7, 0, [])) + N.tool(o(7, 0, [])) + N.db(o(7, 0, [])) + N.wall(o(7, 0, [])) + N.door(0, 'open', o(7, 0, [], '7@out')) + N.door(0, 'closed', o(7, '@out', ['7@out'])) + N.doors(o(7, 0, []), [1, 2]) + N.door(3, 'ok', o(7, 0, ['7@one'])) + N.way('ok', o(7, 0)) + t.txt(230, N.py - 84, '203.0.113.25/32', o(7, '@one', []), { s: 'font-size:24px;font-weight:650;fill:#2B6B49' });
    return { s: s, dy: 0 };
  };
})();
