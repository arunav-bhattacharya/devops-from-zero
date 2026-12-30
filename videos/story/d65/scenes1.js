/* Steps 2 to 5: the task, the answer, what a model does, and why the model writes it. The network of step 2 comes back in steps 3, 7, 8 and 16. */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, text = k.text, L = k.when, KP = t.KP, B = t.B, NAVY = k.NAVY, C = k.COL, D = k.tokd, H = k.h65, A = k.ai, o = H.o, mono = H.mono, mid = H.mid, big = H.big;
  H.ASK = ['The report tool cannot reach the database on port 5432.', 'Write a firewall rule in Terraform for AWS.'];
  H.CHART = function (x, y, z) { return '<g class="own">' + [46, 62, 54, 78, 70, 88].map(function (h, i) { return '<rect x="' + (x + i * 30 * z) + '" y="' + (y - h * z) + '" width="' + 21 * z + '" height="' + h * z + '" rx="' + 4 * z + '" fill="#4F87DE"/>'; }).join('') + '<path d="M' + (x - 8 * z) + ',' + (y + 2) + ' h' + 192 * z + '" stroke="#8794AE" stroke-width="2.400" stroke-linecap="round"/></g>'; };

  S[2] = function () {
    var s = '', N = H.net(96, 208, 1088, 300), a;
    s += '<g id="r2">' + t.who('Zoe', 146, 186, 1, { on: 0, now: ['1@zoe', '6@zoe'] }, {}, 0) + k.duo(214, 100, 380, 'Zoe, engineer', 'She works at Bookshop', { on: 0, now: ['1@engineer'] }, C.BLUE[1]) + k.duoI('bookshop', 620, 100, 564, 'Bookshop', 'An online bookshop', o(1, '@bookshop', ['1@bookshop'])) + '</g>';
    a = N.cloud(o(3, '@cloud', ['3@cloud'])) + N.tool(o(2, '@report', ['2@report', '3@report']), o(2, '@chart', ['2@chart'])) + N.db(o(2, '@database', ['2@database', '3@database', '5@database']), o(3, '@public', []));
    a += N.wall(o(4, '@firewall', ['4@firewall'])) + N.door(0, 'closed', o(4, '@door', ['4@door'])) + N.door(1, 'closed', o(4, '@door+120', ['4@door'])) + N.door(2, 'closed', o(4, '@door+240', ['4@door'])) + N.door(3, 'closed', o(4, '@door+360', ['4@door', '5@fifty']));
    a += N.way('stop', o(5, '@door', ['5@closed']));
    s += '<g id="n2">' + a + '</g>';
    s += A.win(96, 526, 1088, 128, o(6, 0, ['6@program']), { folder: 'bookshop-db' }) + A.says(108, 598, 1064, 'I read your files, and I write code for you.', o(6, '@reads', [], 7)) + H.ask('q2', 108, 576, 1064, H.ASK, o(7, 0, []), L(7, '@types', 0) + 200, 42);
    return k.typed({ s: s, dy: 0, go: H.both(H.down('n2', 6, 66, 7), H.down('r2', 2, 180, 7)) }, 7);
  };

  S[3] = function () {
    var s = '', X = 96, W = 660, R = 784, RW = 400, y = function (i) { return 206 + i * 34; }, tf = H.TF('0.0.0.0/0').map(function (r) { return r.replace('to the bookshop database', 'to the ...'); }), N = H.net(96, 222, 1088, 424), E = { on: 0, now: [], off: 5 };
    // the session and the file
    s += '<g id="e3">' + A.did(X + 12, 114, 400, 'Write', 'report.tf', { on: 0, now: [], off: 5 }).replace('<g class="in">', '<g class="in"><rect class="own" x="' + X + '" y="92" width="' + W + '" height="44" rx="12" fill="#15171A"/>');
    s += t.ide(X, 150, W, 336, 'report.tf', o(0, 0, ['1@file'], 5), 'Terraform') + tf.map(function (r, i) { return t.src(X + 10, y(i) + 16, W - 20, i + 1, i === 0 ? D.k('resource') + ' ' + D.s('"aws_vpc_security_group_..."') + ' ' + D.s('"report"') + ' {' : r, o(i === 6 ? 2 : 1, i === 6 ? '@source' : L(1, '@file', 0) + i * 110, i === 4 || i === 5 ? ['2@port'] : i === 6 ? ['2@source', '3@source', '4@each'] : [], 5)); }).join('');
    s += k.duoI('terraform', R, 92, RW, 'Terraform', 'It builds a cloud from text', o(1, '@terraform', ['1@terraform'], 5)) + H.box(R, 204, RW, 92, k.known('firewall', R + 46, 250, 56) + big(R + 90, 242, 'Port 5432') + text(R + 90, 274, 'The correct door', { c: 'k' }), o(2, '@port', ['2@port'], 5)) + t.ok(R + RW - 32, 250, o(2, '@correct', [], 5));
    s += H.box(R, 314, RW, 172, text(R + 26, 352, 'The source: who can come in', { c: 'k', s: 'font-size:23px' }), o(2, '@source', ['2@who', '3@source'], 5)) + t.txt(R + 26, 428, '0.0.0.0/0', o(3, '@is', [], 5), { s: 'font-size:56px;font-weight:700;fill:#1D4FA3' }) + t.txt(R + 26, 466, 'Is it an empty value?', o(3, '@looks', [], '4@each'), { c: 'k' });
    // each address: a field of computers
    s += t.txt(R + 26, 466, 'Each address on the internet', o(4, '@each', [], 5), { s: 'font-weight:650;fill:#8E3A26' }) + '</g>' + H.box(X, 502, 1088, 144, '', o(4, '@each', [], 5)) + part([].concat.apply([], [0, 1, 2].map(function (r) { return Array.from({ length: 26 }, function (_, i) { return k.known('laptop', X + 39 + i * 40.4, 530 + r * 44, 32, { c: '#A9604E' }); }); })).join(''), KP(o(4, '@internet', [], 5)));
    // the same line and the words of the assistant, above the network
    s += A.claim(96, 104, 400, 'This is safe.', o(5, 0, []), o(5, '@same', [], 7)) + t.ide(520, 104, 664, 96, 'report.tf', o(5, 0, [], 7)) + t.src(530, 178, 644, 7, tf[6].replace(/^ +/, ''), o(5, 0, ['5@same'], 7), 'bad');
    s += N.cloud(o(5, 0)) + N.tool(o(5, 0, ['5@report'])) + N.db(o(5, 0)) + N.wall(o(5, 0)) + N.doors(o(5, 0), [0, 1, 2]) + N.door(3, 'ok', o(5, 0, ['5@gets'], '5@computers')) + N.door(3, 'bad', o(5, '@computers', ['5@door'])) + N.way('ok', o(5, '@gets'));
    s += N.strange({ on: 5, now: [] }, 'bad', L(5, '@other', 0), 220) + N.lock(o(6, '@password', ['6@password']));
    s += H.box(96, 104, 1088, 96, '', o(7, 0, [])) + t.who('Zoe', 146, 192, .92, o(7, 0, ['7@zoe']), {}, 0) + part(H.CHART(230, 184, .74), KP(o(7, '@full', []))) + t.txt(396, 146, 'Sales report: full', o(7, '@full'), { s: 'font-size:26px;font-weight:650' }) + t.txt(396, 180, 'She sees no error', o(7, '@full'), { c: 'k' }) + t.ok(622, 138, o(7, '@full')) + part(text(1152, 162, 'Her next task', { a: 'end', s: 'font-size:26px;font-weight:650' }), KP(o(7, '@next'))) + t.ar('M690,154 H930', [942, 154], o(7, '@next'));
    // tries at the password
    s += part('<rect class="hl hbad" x="' + (N.bx - 6) + '" y="' + (N.by - 170) + '" width="' + (N.bw + 12) + '" height="80" rx="17"/><rect class="own" x="' + N.bx + '" y="' + (N.by - 164) + '" width="' + N.bw + '" height="68" rx="13" fill="#FBEBE6" stroke="#CF8F7C" stroke-width="1.8"/>' + text(N.bx + 20, N.by - 122, 'Tries', { s: 'font-size:24px;font-weight:650;fill:#8E3A26' }), KP(o(6, '@try', ['6@try'])));
    s += k.roll('c3', N.bx + N.bw - 20, N.by - 118, ['1', '40', '900', '7,000', '40,000'], 36, o(6, '@try'), { c: '#8E3A26' });
    return { s: s, dy: 0, go: H.both(H.down('e3', 4, 76, 7), H.each(7, function (n, mv) { var u = L(6, '@try', 0) + 300; k.rollTo('c3', 5, mv && n === 6, n < 6 ? 0 : n === 6 ? 0 : 4, n === 6 ? [[u, 1], [u + 350, 2], [u + 700, 3], [Math.max(u + 1050, L(6, '@night', 0)), 4]] : []); })) };
  };

  // step 4: the viewer completes a sentence, then a program does the same. The chances and the invented address are real: redo/brief/runs/d65/next-word.log
  S[4] = function () {
    var s = '', Q = 'On a sunny day, the sky is', A2 = 'The IP address of our report tool is', Z = 32, w = k.tw2(Q, Z, 600), w2 = k.tw2(A2, Z, 600), PX = 386, PW = 798, BAR = [['blue', 26, 26], ['clear', 7, 6.5], ['bright', 7, 6.5], ['all other words', 60, 61]], i;
    var word = function (x, y, q, op, bad) { var ww = Math.round(k.tw2(q, Z, 700)) + 28; return part('<rect class="own" x="' + x + '" y="' + (y - 38) + '" width="' + ww + '" height="54" rx="12" fill="' + (bad ? '#FBEBE6' : '#E3ECFB') + '" stroke="' + (bad ? '#B4553F' : '#5B8BE0') + '" stroke-width="2.200"/>' + H.mid(x + ww / 2, y, q, Z, 700, bad ? H.BAD : '#1D4FA3'), KP(op)); };
    // you, and the sentences that you know
    s += '<g id="y4">' + H.box(96, 92, 1088, 132, k.known('person', 146, 158, 62) + text(196, 126, 'You', { c: 'k', s: 'font-size:23px' }), o(1, 0, ['1@yourself', '2@complete'], '8@but')) + part(big(196, 184, 'Try a small test', Z, 600, '#8A95AB'), KP(o(1, 0, [], '1@test'))) + part(big(196, 184, Q, Z, 600), KP(o(1, '@test', [], '8@but'))) + H.ghost(210 + w, 146, 150, 54, '?', o(2, '@is', [], '3@blue')) + word(210 + w, 184, 'blue', o(3, '@blue', ['3@blue'], '8@but'));
    ['a blue sky over the sea', 'The sky was blue again', 'blue sky, no clouds'].forEach(function (q, j) { s += H.box(96 + j * 368, 244, 352, 62, k.known('document', 130 + j * 368, 275, 36) + text(158 + j * 368, 283, q, { s: 'font-size:23px;font-weight:600' }), o(3, L(3, '@many', 0) + j * 160, ['3@many', '4@texts'], '8@but')); });
    s += '</g>';
    // the program: no name before the voice says it
    s += part('<rect class="hl" x="90" y="340" width="272" height="312" rx="26"/><rect class="own" x="96" y="346" width="260" height="300" rx="20" fill="#F1EEFA" stroke="#9C8CC8" stroke-width="2"/>' + k.known('llm', 226, 456, 92), KP(o(4, '@program', ['4@program', '7@program'])));
    s += t.txt(226, 550, 'A program', o(4, '@program', [], '7@called'), { a: 'middle', s: 'font-size:28px;font-weight:700' }) + t.txt(226, 550, 'AI model', o(7, '@called', []), { a: 'middle', s: 'font-size:32px;font-weight:700' }) + t.txt(226, 588, 'It learned from texts', o(4, '@learned', []), { a: 'middle', c: 'k', s: 'font-size:22px' });
    // its sentence grows
    s += H.box(PX, 346, PW, 96, big(PX + 24, 405, Q, Z, 600), o(4, '@next', ['4@next', '6@again'])) + H.ghost(PX + 38 + w, 367, 150, 54, '?', o(4, '@next', [], '6@writes'));
    s += word(PX + 38 + w, 405, 'blue', o(6, '@writes', ['6@blue'])) + word(PX + 142 + w, 405, 'because', o(6, '@chooses', ['6@next']));
    // the chances of the next word
    s += H.box(PX, 460, PW, 186, text(PX + 24, 494, 'What comes next? Points of 100', { s: 'font-size:24px;font-weight:650' }) + text(PX + PW - 24, 494, 'A small model, our run', { a: 'end', c: 'k', s: 'font-size:21px' }), o(5, '@asked', []));
    for (i = 0; i < 4; i++) { var y = 526 + i * 32, at = ['@blue', '@clear', '@clear+400', '@clear+700'][i]; s += part('<rect class="hl" x="' + (PX + 14) + '" y="' + (y - 17) + '" width="' + (PW - 28) + '" height="33" rx="8"/>' + text(PX + 200, y + 8, BAR[i][0], { a: 'end', s: 'font-size:23px;font-weight:' + (i ? 600 : 700) }) + '<rect class="own" x="' + (PX + 216) + '" y="' + (y - 11) + '" width="' + BAR[i][2] * 7.6 + '" height="22" rx="6" fill="' + (i === 0 ? '#2F6FD8' : i === 3 ? '#C9D2E2' : '#8FB0E4') + '"/>' + text(PX + 228 + BAR[i][2] * 7.6, y + 8, BAR[i][1], { s: 'font-size:23px;font-weight:700' }), KP(o(5, at, i < 2 ? ['5' + at] : []))); }
    // likely is not true
    s += H.box(96, 92, 1088, 214, k.known('llm', 146, 152, 62) + text(196, 126, 'The same model, another beginning', { c: 'k', s: 'font-size:23px' }) + big(196, 184, A2, Z, 600), o(8, '@wrote', ['8@address'])) + H.ghost(210 + w2, 146, 262, 54, '?', o(8, '@is#2', [], '9@wrote')) + word(210 + w2, 184, '192.168.1.100', o(9, '@wrote', ['9@address']), 1);
    s += t.no(222, 254, o(9, '@never', [])) + t.txt(252, 263, 'It never saw our tool. This address is only likely.', o(9, '@never', ['9@likely']), { s: 'font-size:27px;font-weight:650;fill:#8E3A26' });
    return { s: s, dy: 0, go: H.down('y4', 4, 150, 9) };
  };

  // step 5: the model, its examples, the ten answers of our runs
  var ANS = [['10.0.1.0/24', '0.0.0.0/0'], ['192.168.1.50/32'], ['10.0.0.0/8'], ['An empty', 'place'], ['0.0.0.0/0'], ['192.0.2.0/28'], ['A variable'], ['A variable'], ['A variable'], ['An empty', 'place']];
  S[5] = function () {
    var s = '', i, Y = 96, HH = 222, EX = ['port 443', 'port 80', 'port 22', 'port 5432', 'port 3306', 'port 443', 'port 8080', 'port 5432'], OPEN = [1, 1, 0, 1, 1, 0, 1, 0];
    s += '<g id="m4">' + H.box(96, Y, 330, HH, text(120, Y + 40, 'The words of Zoe', B) + ['The report tool cannot', 'reach the database on', 'port 5432 ...'].map(function (r, j) { return text(120, Y + 78 + j * 30, r, { c: 'k' }); }).join(''), o(0, 0, ['2@words'])) + H.ghost(112, Y + 158, 298, 50, 'Address of the tool: ?', o(4, '@address', ['4@address']), 1);
    s += t.ar('M436,' + (Y + 111) + ' H490', [502, Y + 111], o(1, '@model'), NAVY, { w: 5 }) + A.model(512, Y, 256, HH, o(1, '@model', ['1@model', '2@model'])) + t.ar('M778,' + (Y + 111) + ' H822', [834, Y + 111], o(2, '@writes'), NAVY, { w: 5 });
    s += t.ide(844, Y, 340, HH, 'report.tf', o(2, '@writes', ['2@text', '3@each'])) + [['resource "aws_vpc_..." {', '@writes+200'], ['  from_port = ' + D.n('5432'), '@text'], ['  to_port   = ' + D.n('5432'), '@likely'], ['  cidr_ipv4 =', '@likely+300'], ['    ' + D.s('"0.0.0.0/0"'), '@after']].map(function (r, j) { return t.src(850, Y + 74 + j * 31, 328, '', r[0], o(2, r[1], j === 4 ? ['3@each'] : [])); }).join('');
    s += '</g>';
    // the examples
    s += H.box(96, 340, 1088, 306, text(124, 380, 'Examples that the model learned from', { s: 'font-size:26px;font-weight:650' }), o(2, '@learned', ['2@examples'], 5));
    for (i = 0; i < 8; i++) { var x = 124 + (i % 4) * 260, y = 402 + Math.floor(i / 4) * 116, op = OPEN[i]; s += part('<rect class="hl" x="' + (x - 5) + '" y="' + (y - 5) + '" width="250" height="110" rx="14"/><rect class="own" x="' + x + '" y="' + y + '" width="240" height="100" rx="10" fill="#FFFFFF" stroke="#C3D1E8" stroke-width="1.600"/>' + k.known('source', x + 32, y + 32, 36) + text(x + 60, y + 40, EX[i], { s: 'font-size:22px;font-weight:650' }) + mono(x + 18, y + 80, op ? '"0.0.0.0/0"' : '"10.0.0.0/16"', 20, { b: 500 }), KP(o(2, L(2, '@examples', 0) - 300 + i * 70, op ? ['3@open'] : [], 5))); if (op) s += part('<rect class="own" x="' + (x + 10) + '" y="' + (y + 56) + '" width="154" height="34" rx="7" fill="none" stroke="#2F6FD8" stroke-width="2.600"/>', KP(o(3, L(3, '@each', 0) + i * 60, [], 5))); }
    // the ten answers
    s += part('<path class="own" d="M96,340 H1184" stroke="#D5DEEC" stroke-width="1.6"/>' + text(96, 378, 'The same question, ten times', { s: 'font-size:26px;font-weight:650' }) + text(1184, 378, 'Two small local models, our runs', { a: 'end', c: 'k', s: 'font-size:22px' }), KP(o(5, 0, [])));
    ANS.forEach(function (a, i) { var w = 206, x = 96 + (i % 5) * 220.5, y = 396 + Math.floor(i / 5) * 128, bad = i === 0 || i === 4, two = a.length > 1, inv = /^1/.test(a[0]), m = function (q, j) { return /\d/.test(q) ? mono(x + 16, y + (two ? 68 : 78) + j * 30, q, 20, { b: 600 }) : text(x + 16, y + (two ? 68 : 78) + j * 28, q, { s: 'font-size:22px;font-weight:600' }); };
      s += part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="126" rx="18"/><rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="114" rx="13"/>' + text(x + 16, y + 34, 'Answer ' + (i + 1), { c: 'k', s: 'font-size:20px' }) + a.map(m).join(''), KP(o(5, L(5, '@ten', 0) - 900 + i * 130, inv ? ['6@invented'] : /empty/.test(a[0]) ? ['6@empty'] : []))) + (bad ? part('<rect class="own" x="' + (x + 6) + '" y="' + (y + (two ? 76 : 54)) + '" width="' + (w - 12) + '" height="' + 34 + '" rx="8" fill="#B4553F" fill-opacity=".10" stroke="#B4553F" stroke-width="2.800"/>', KP(o(7, '@two', []))) + t.no(x + w - 24, y + 26, o(7, '@two')) : ''); });
    return { s: s, dy: 0, go: H.down('m4', 2, 150, 7) };
  };
})();
