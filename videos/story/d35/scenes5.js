/* Steps 16 to 18: the scan stops Kate, the plan stands on the page, the second person says yes. The output comes from redo/brief/runs/d35/; the pages of GitHub from its documentation (texts in H.T). */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, text = k.text, L = k.when, KP = t.KP, B = t.B, NAVY = k.NAVY, D = k.tokd, H = k.h35, o = H.o, each = H.each, mono = H.mono, out = H.out, mid = H.mid, big = H.big, I = k.ident, T = H.T, E = H.E, R = k.pr;
  var N0 = function (off) { return { on: 0, now: [], off: off }; };

  S[16] = function () {
    var s = '', PW = 650, PH = 354, BY = 466, BH = 180, RX = 770, RW = 414;
    // the customer and Kate
    s += '<g id="t16">' + H.card(96, 92, 532, 150, 'person', 'Customer 5120', 'A download does not work', { on: 0, now: ['1@customer'], off: 2 }, { z: 31, bz: 25 }) + H.card(652, 92, 532, 150, '', 'Kate', 'A colleague of Peter', o(1, '@kate', ['1@kate'], 2), { face: 'Kate', t: 104, z: 34, bz: 25 }) + H.box(96, 266, 1088, 110, mid(640, 332, 'Kate wants to help', 32, 700), o(1, '@help', [], 2)) + '</g>';
    s += R.page(96, 92, PW, PH, o(2, 0, ['2@pull']), { title: 'Help customer 5120 with a download', no: 41, repo: 'teashop / invoices', by: 'kate', from: 'help-5120' }) + R.file(110, 240, PW - 28, 116, 'bucket/main.tf', o(2, '@code'), { plus: 1, minus: 1 }) + R.line(110, 300, PW - 28, 27, '', '  block_public_policy = true', 'del', o(2, '@turns')) + R.line(110, 334, PW - 28, '', 27, '  block_public_policy = false', 'add', o(2, '@off', ['2@switch', '5@line']));
    s += R.checks(110, 374, PW - 28, [['Security scan', 'busy', 'in progress', o(3, 0, ['3@scan'], '5@high')]], o(3, 0)) + part('<rect class="hl hbad" x="115" y="379" width="' + (PW - 38) + '" height="38" rx="7"/><g class="own">' + R.icon.bad(136, 398) + '</g>' + R.tx(158, 405.4, 'Security scan', 21, '#8E3A26', 650) + R.tx(110 + PW - 44, 405.4, 'failed', 20, '#8E3A26', 650, 'end'), KP(o(5, '@high', ['5@cross'])));
    // the bucket does not change
    s += H.store(RX, 92, RW, PH, T.bucket, o(2, 0, ['5@pull']), { c: 'ok' }) + H.shut(RX, 92, RW, PH, o(2, 0), {}) + part('<rect class="own" x="' + (RX + 40) + '" y="364" width="' + (RW - 80) + '" height="56" rx="12" fill="#fff"/>' + mid(RX + RW / 2, 401, 'Nothing changes here', 26, 700, H.GOOD), KP(o(5, '@cross')));
    // the program reads text
    s += H.box(96, BY, 1088, BH, H.face(172, BY + 146, 1.25, 'Kate') + big(256, BY + 80, 'Kate, a colleague', 30) + text(256, BY + 120, 'This time, the change stands in the code', { s: 'font-size:26px' }), o(2, 0, ['2@she'], 3));
    s += t.ide(96, BY, 760, BH, 'bucket/main.tf', o(3, 0, [], 5)) + [['  block_public_acls       = ' + D.k('true')], ['  ignore_public_acls      = ' + D.k('true')], ['  block_public_policy     = ' + D.k('false')]].map(function (q, i) { return t.src(104, BY + 68 + i * 38, 744, 25 + i, q[0], o(3, 0, [], 5)); }).join('') + k.scan('m16', 104, BY + 68, 744, 38, o(3, '@reads', [], 5));
    s += H.card(880, BY, 304, BH, 'guardrail', 'The scan', 'reads files', o(3, '@program', ['3@program'], 4), { z: 28, bz: 24, t: 80 }) + H.box(880, BY, 304, BH, '', o(4, 0, [], 5)) + [['cloud', 'No cloud', '@cloud'], ['key', 'No key', '@key']].map(function (q, i) { return part(k.known(q[0], 930, BY + 52 + i * 76, 54, { state: 'off' }) + big(972, BY + 61 + i * 76, q[1], 27), KP(o(4, q[2], ['4' + q[2]], 5))); }).join('');
    // what it says
    k.shell = 'bash'; s += H.term(96, BY, 1088, BH, o(5, 0, [], 6), 34, 'Security scan') + out(0, 'AWS-0087 (HIGH): Public access block does not block public policies', o(5, '@finds', ['5@high'], 6), 1) + out(1, ' main.tf:27', o(5, '@line', ['5@line'], 6)) + out(2, '  27 [   block_public_policy     = false', o(5, '@line', ['5@switch'], 6), 1); k.shell = 'zsh';
    s += H.box(96, BY, 660, BH, k.known('link35', 168, BY + 90, 88, { state: 'new' }) + big(236, BY + 80, 'A signed link', 34, 700, H.GOOD) + text(236, BY + 124, 'enough for one customer', { s: 'font-size:26px' }), o(6, '@signed', ['6@link']), 'ok') + t.ar('M770,' + (BY + 90) + ' H830', [844, BY + 90], o(6, '@opens'), '#3F8F5F', { w: 5 }) + H.inv(872, BY + 14, '2207', o(6, '@one#2'), { w: 116, h: 150, z: 31 }) + part(I.clock(1056, BY + 74, 34) + mid(1086, BY + 148, 'some minutes', 24, 700), KP(o(6, '@minutes')));
    return { s: s, dy: 0, go: each(6, function (n, mv) { k.fly('t16', false, [[0, [0, 130], 1]]); if (n === 3 && mv) { var u = L(3, '@reads', 0); k.fly('m16', mv, [[0, [0, 0], 1], [u, [0, 0], 1, 'linear'], [u + 1500, [0, 76], 1]]); } else if (n === 4 && mv) k.fly('m16', mv, [[0, [0, 0], 1, 'linear'], [2400, [0, 76], 1]]); else k.fly('m16', false, [[0, [0, n < 3 ? 0 : 76], 1]]); }) };
  };

  S[17] = function () {
    var s = '', F = '2@opens', PW = 600, RX = 720, RW = 464, BY = 414, BH = 232;
    // the old versions, and the rule
    s += H.store(96, 92, 1088, 250, T.bucket, { on: 0, now: ['1@bucket'], off: F }, { z: 22 }) + H.inv(150, 164, '2207', o(1, '@corrects', [], F), { w: 120, h: 146, z: 32 }) + H.inv(700, 164, '2207', o(1, '@old', [], '2@old'), { w: 120, h: 146, z: 32, c: 'old' }) + t.txt(290, 246, 'corrected today', o(1, '@corrects', [], F), { s: 'font-size:27px;font-weight:650' }) + t.txt(840, 246, 'the old version', o(1, '@version', [], '2@old'), { c: 'k', s: 'font-size:27px' });
    s += H.ghost(700, 164, 120, 146, '', o(2, '@old', [], F)) + t.txt(840, 246, 'goes after 90 days', o(2, '@old', [], F), { s: 'font-size:27px;font-weight:650' }) + H.ghost(96, 366, 1088, 270, 'No rule for old versions', o(1, 0, [], 2));
    s += t.ide(96, 366, 1088, 270, 'bucket/old-versions.tf', o(2, 0, ['2@rule'], F)) + H.code(96, 366, 1088, [[D.k('resource') + ' ' + D.s('"aws_s3_bucket_lifecycle_configuration"') + ' ' + D.s('"invoices"') + ' {', o(2, 0, [], F)], ['  # ...'.replace(/^(.*)$/, function (z) { return D.c(z); }), o(2, 0, [], F)], ['    noncurrent_days = ' + D.n('90'), o(2, '@ninety', ['2@ninety'], F)], ['}', o(2, 0, [], F)]], 1, 42);
    // the pull request with its checks
    s += R.page(96, 92, PW, 304, o(2, '@opens', ['2@pull']), { title: 'Delete old versions after 90 days', no: 42, repo: 'teashop / invoices', by: 'peter', from: 'old-versions' });
    [['terraform fmt -check', '@format'], ['security scan', '@scan'], ['terraform test', '@test']].forEach(function (q, i) { var y = 262 + i * 46; s += part('<rect class="hl" x="112" y="' + (y - 21) + '" width="' + (PW - 32) + '" height="42" rx="8"/><g class="own">' + R.icon.ok(136, y) + '</g>' + mono(160, y + 7, q[0], 21), KP(o(3, q[1], ['3' + q[1]]))) + t.txt(96 + PW - 28, y + 7, 'no cloud', o(3, q[1]), { a: 'end', c: 'k', s: 'font-size:21px' }); });
    s += H.ghost(RX, 92, RW, 304, 'The checks run', o(2, '@opens', [], '3@run')) + H.box(RX, 92, RW, 304, k.known('cloud', RX + RW / 2, 190, 110, { state: 'off' }) + mid(RX + RW / 2, 292, 'First: no cloud', 31, 700) + mid(RX + RW / 2, 336, 'They read only the files', 25, 500), o(3, '@run', ['3@cloud'], 4));
    // the job borrows the first role
    s += H.pass2(RX, 92, RW, 'The pass of the job', 'signed by GitHub', o(4, '@job', ['4@job']), { h: 96 }) + t.ar('M' + (RX + RW / 2) + ',196 V214', [RX + RW / 2, 228], o(4, '@borrows'), NAVY, { a: 90, w: 5 }) + H.role(RX, 238, RW, 'teashop-plan', 'It only reads', o(4, '@role', ['4@role']), { h: 96 }) + part('<rect class="own" x="' + RX + '" y="350" width="' + RW + '" height="46" rx="10" fill="#15171A"/><text class="mono" x="' + (RX + 20) + '" y="380" style="font-size:21px;fill:#E9EBEE">terraform plan</text>', KP(o(4, '@types')));
    // the page of the run
    s += H.ghost(96, BY, 1088, BH, 'Then: a plan on the real bucket', o(3, 0, [], 5)) + k.run(96, BY, 1088, BH, 'teashop / invoices', 'The plan', o(5, 0, ['5@page', '6@what#2'])) + k.runLog(110, BY + 56, 1060, 120, o(5, 0)) + k.runLine(116, BY + 80, 1048, '# aws_s3_bucket_lifecycle_configuration.invoices will be created', o(5, '@page')) + k.runLine(116, BY + 114, 1048, '        ' + k.tfPlan('+', ' noncurrent_days = 90'), o(5, '@page+200')) + k.runLine(116, BY + 150, 1048, 'Plan: ' + H.BO('1 to add') + ', 0 to change, 0 to destroy.', o(5, '@one', ['5@add', '5@change', '5@destroy']));
    s += part(H.face(1100, BY + 222, .52, 'Kate') + big(1050, BY + 210, 'Kate reads both', 26).replace('<text ', '<text text-anchor="end" '), KP(o(6, '@kate', ['6@both'])));
    s += k.ring(98, 94, PW - 4, 300, 10, o(6, '@code')) + k.ring(98, BY + 2, 1084, BH - 4, 10, o(6, '@real')) + part(k.known('source', 134, BY + 204, 34) + text(160, BY + 212, 'what the code says', { s: 'font-size:23px;font-weight:650' }), KP(o(6, '@code'))) + part(k.known('s3', 420, BY + 204, 34) + text(446, BY + 212, 'what it does to the bucket', { s: 'font-size:23px;font-weight:650' }), KP(o(6, '@real')));
    return { s: s, dy: 0 };
  };

  S[18] = function () {
    var s = '', RW = 660, RX = 780, CW = 404, Y = 92, LY = 402;
    s += k.run(96, Y, RW, 554, 'teashop / invoices', 'terraform', { on: 0, now: ['1@job'] });
    ['Format, scan, test', 'Plan'].forEach(function (q, i) { s += k.runStep(108, 168 + i * 46, RW - 24, q, 'ok', N0()); });
    s += k.runStep(108, 260, RW - 24, 'Apply', 'wait', o(1, '@job', ['1@waits'], '3@starts'), 'waits') + k.runStep(108, 260, RW - 24, 'Apply', 'busy', o(3, '@starts', ['3@job'], '4@added'), 'runs') + k.runStep(108, 260, RW - 24, 'Apply', 'ok', o(4, '@added'), 'done');
    s += part('<rect class="own" x="116" y="298" width="' + (RW - 40) + '" height="86" rx="12" fill="#FFF8E6" stroke="#D9B978" stroke-width="1.800"/>' + I.clock(150, 341, 17, '#A87B1E') + big(182, 350, T.wait, 25, 650), KP(o(2, '@production', ['2@production'], '3@starts')));
    s += R.btn(116, 400, T.approve, 'grey', o(2, '@yes', [], '3@yes')) + R.btn(116, 400, T.approve, 'green', o(3, '@yes', ['3@yes'], '3@starts'));
    s += part('<rect class="own" x="116" y="298" width="' + (RW - 40) + '" height="86" rx="12" fill="#E6F4EA" stroke="#7FB59B" stroke-width="1.800"/>' + k.tick(150, 341) + big(182, 350, 'Kate said yes: production', 25, 650, H.GOOD), KP(o(3, '@starts')));
    s += k.runLog(110, LY, RW - 28, 228, o(3, '@starts')) + k.runLine(118, LY + 36, RW - 44, D.c('The job starts ...').replace('#7A7E85', '#9AA3B2'), o(3, '@starts', [], '4@types')) + k.runLine(118, LY + 36, RW - 44, k.LINES['$ terraform apply -auto-approve'], o(4, '@types', ['4@terraform'])) + k.runLine(118, LY + 78, RW - 44, H.GR('Apply complete! Resources: 1 added,'), o(4, '@added', ['4@added'])) + k.runLine(118, LY + 108, RW - 44, H.GR('0 changed, 0 destroyed.'), o(4, '@added'));
    // at the right: who does it
    s += H.box(RX, Y, CW, 162, k.known('merge', RX + 66, 173, 80) + big(RX + 124, 164, 'Peter merges', 30) + text(RX + 124, 202, 'Kate accepted it', { s: 'font-size:24px' }), o(1, '@accepts', ['1@merges'], 2));
    s += H.box(RX, Y, CW, 162, H.face(RX + 76, 218, 1.15, 'Kate') + big(RX + 150, 164, 'Kate', 31) + text(RX + 150, 202, 'The second person', { s: 'font-size:24px' }), o(2, '@second', ['2@person', '3@kate'], 5));
    s += H.ghost(RX, 278, CW, 368, 'The apply waits', o(1, '@waits', [], '3@pass')) + H.pass2(RX, 278, CW, 'The pass says', 'environment:production', o(3, '@pass', ['3@production']), { h: 104, m: 1 }) + t.ar('M' + (RX + CW / 2) + ',392 V402', [RX + CW / 2, 418], o(4, '@borrows'), NAVY, { a: 90, w: 5 }) + H.role(RX, 430, CW, 'teashop-apply', 'It can change', o(4, '@role', ['4@role'], '5@hour'), { h: 98, hour: 1 }) + H.ghost(RX, 430, CW, 98, 'The keys open nothing', o(5, '@hour'));
    s += H.ghost(RX, 552, CW, 94, 'One hour', o(4, '@role', [], 5)) + H.box(RX, Y, CW, 162, I.clock(RX + 70, 173, 40) + big(RX + 134, 164, 'One hour later', 29) + text(RX + 134, 202, 'The keys have ended', { s: 'font-size:24px' }), o(5, 0, ['5@hour']));
    s += H.box(RX, 552, CW, 94, k.logo('github', RX + 46, 599, 46) + big(RX + 86, 591, T.secrets, 24) + text(RX + 86, 624, T.nosecret, { s: 'font-size:23px;font-weight:700;fill:#2B6B49' }), o(5, '@github', ['5@key']), 'ok') + t.ok(RX + CW - 36, 599, o(5, '@stored'));
    return { s: s, dy: 0 };
  };
})();
