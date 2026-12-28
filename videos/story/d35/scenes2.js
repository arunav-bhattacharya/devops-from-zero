/* Steps 6 to 9: the bucket and its block, the private bucket as code, who Peter is, and the closed door. The output comes from redo/brief/runs/d35/film.log. */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, text = k.text, L = k.when, KP = t.KP, B = t.B, NAVY = k.NAVY, D = k.tokd, H = k.h35, o = H.o, each = H.each, mono = H.mono, out = H.out, mid = H.mid, big = H.big, I = k.ident, T = H.T, E = H.E;
  var q3 = function (s) { return D.s('"' + s + '"'); };

  S[6] = function () {
    var s = '', X = 96, Y = 92, W = 600, HH = 322, q = H.in(X, Y, W, HH), IX = function (i) { return q[0] + 60 + i * 170; }, IY = q[1] + 56, RX = 756, RW = 428, Y2 = 436, i;
    s += '<g id="t6">'; s += H.store(X, Y, W, HH, T.old, { on: 0, now: ['1@bucket', '2@new'], off: '5@turned' }, { z: 22 }) + H.store(X, Y, W, HH, T.old, o(5, '@turned', ['6@open']), { z: 22, c: 'bad' });
    s += ['2205', '2206', '2207'].map(function (n, j) { return H.inv(IX(j), IY, n, { on: 0, off: '6@each', now: [] }, { id: 'i6' + j, w: 120, h: 150, z: 32 }) + H.inv(IX(j), IY, n, o(6, L(6, '@each', 0) + j * 160), { w: 120, h: 150, z: 32, c: 'bad' }); }).join('');
    s += H.shut(X, Y, W, HH, o(2, '@closed', ['2@block', '4@four']), { id: 'b6' });
    // what it is
    s += H.box(RX, Y, RW, HH, k.known('s3', RX + RW / 2, Y + 104, 120) + mid(RX + RW / 2, Y + 214, 'Amazon S3', 34, 700), o(1, '@amazon', [], 3)) + t.txt(RX + RW / 2, Y + 262, 'A bucket: a store for files', o(1, '@store', [], '2@new'), { a: 'middle', s: 'font-size:26px' }) + t.txt(RX + RW / 2, Y + 262, 'A new bucket is closed', o(2, '@new', [], 3), { a: 'middle', s: 'font-size:26px;font-weight:650;fill:#2B6B49' });
    s += '</g>';
    // the block with its four switches, two and two
    [0, 1].forEach(function (g) { var x = 96 + g * 556; s += H.box(x, Y2, 532, 210, '', o(2, '@four', [3 + (g ? '@full' : '@single')])); s += t.txt(x + 26, Y2 + 44, g ? 'The rule of the full bucket' : 'Rules on single files', o(3, g ? '@full' : '@single'), { s: 'font-size:27px;font-weight:700' }) + t.txt(x + 26, Y2 + 44, g ? 'The block: two more' : 'The block: two switches', o(2, '@four', [], g ? '3@full' : '3@single'), { c: 'k', s: 'font-size:27px;font-weight:650' });
      [0, 1].forEach(function (j) { var n = g * 2 + j; s += H.sw(x + 14, Y2 + 98 + j * 62, 504, n, o(2, L(2, '@four', 0) + n * 130), [[1, o(2, L(2, '@four', 0) + n * 130, [], L(5, '@turned', 0) ? '5@turned' : 5)], [0, o(5, L(5, '@turned', 0) + n * 140)]], { z: 24 }); }); });
    // the stranger with a rule
    s += H.box(RX, Y, RW, HH, '', o(4, '@rule', [])) + I.stranger(RX + 88, Y + 94, 1.2, o(4, '@rule', ['6@each'])).replace('A stranger', 'Everybody');
    s += part('<g class="own"><rect x="' + (RX + 176) + '" y="' + (Y + 34) + '" width="230" height="112" rx="9" fill="#FFFDF6" stroke="#B9A77C" stroke-width="2"/></g>' + big(RX + 194, Y + 72, 'The rule:', 24, 700) + text(RX + 194, Y + 104, 'Everybody', { s: 'font-size:25px' }) + text(RX + 194, Y + 133, 'may read', { s: 'font-size:25px' }), KP(o(4, '@everybody', ['4@rule', '5@rule'])));
    s += H.line('M' + (RX + 10) + ',' + (Y + 214) + ' H724', o(4, '@read', [], '5@turned'), '#B4553F', 1) + t.no(724, Y + 214, o(4, '@no', [], '5@turned'));
    s += part('<rect class="own" x="' + (RX + 24) + '" y="' + (Y + 196) + '" width="' + (RW - 48) + '" height="92" rx="14" fill="#E6F4EA" stroke="#3F8F5F" stroke-width="2"/>' + mid(RX + RW / 2, Y + 252, 'No effect', 34, 700, H.GOOD), KP(o(4, '@no', [], '5@turned')));
    s += part('<rect class="own" x="' + (RX + 24) + '" y="' + (Y + 196) + '" width="' + (RW - 48) + '" height="92" rx="14" fill="#FBEEEA" stroke="#B4553F" stroke-width="2"/>' + mid(RX + RW / 2, Y + 252, 'Now the rule works', 32, 700, H.BAD), KP(o(5, '@wrote', [], '6@each'))) + part('<rect class="own" x="' + (RX + 24) + '" y="' + (Y + 196) + '" width="' + (RW - 48) + '" height="92" rx="14" fill="#FBEEEA" stroke="#B4553F" stroke-width="2"/>' + mid(RX + RW / 2, Y + 252, 'Each invoice is open', 32, 700, H.BAD), KP(o(6, '@each')));
    s += t.ar('M' + (RX + 6) + ',' + (Y + 242) + ' H722', [706, Y + 242], o(6, '@each'), '#B4553F', { w: 5, a: 180 });
    return { s: s, dy: 0, go: each(6, function (n, mv) { H.down('t6', 2, 120, n, mv); H.blind('b6', n, mv, 1, [[2, '@closed', 0], [5, '@turned', 1]]); [0, 1, 2].forEach(function (j) { if (n === 1 && mv) { var u = L(1, '@files', 0) + j * 260; k.fly('i6' + j, mv, [[0, [0, -170], 0], [u, [0, -170], 0], [u + 100, [0, -150], 1, E], [u + 620, [0, 0], 1]]); } else k.fly('i6' + j, false, [[0, [0, 0], n < 1 ? 0 : 1]]); }); }) };
  };

  S[7] = function () {
    var s = '', W = 1088, X = 96, op = function (w, now) { return o(2, w, now || [], 4); }, a, NX = 128, EW = 746, res = function (a, b) { return D.k('resource') + ' ' + q3(a) + ' ' + q3(b) + ' {'; };
    // he does not repair the old one
    s += H.store(96, 130, 500, 300, T.old, { on: 0, now: ['1@old'], off: 2 }, { z: 22 }) + H.shut(96, 130, 500, 300, { on: 0, off: 2, now: [] }, {}) + mid(346, 482, 'Made by hand: no repair', 27, 650).replace(/^/, '').replace(/^(.*)$/, function (z) { return part(z, KP(o(1, '@repair', [], 2))); }) + t.ar('M612,280 H664', [678, 280], o(1, '@builds', [], 2), NAVY, { w: 5 });
    s += H.ghost(692, 130, 492, 300, 'A new bucket', o(1, '@builds', [], '1@code')) + H.box(692, 130, 492, 300, k.known('source', 938, 232, 110) + mid(938, 342, 'A new bucket', 34, 700) + mid(938, 388, 'All of it stands in the code', 26), o(1, '@code', [], 2), 'ok');
    // the first block: the bucket and its name
    s += t.ide(X, 92, W, 200, 'bucket/main.tf', o(2, 0, [], 4)) + H.code(X, 92, W, [[res('aws_s3_bucket', 'invoices'), op('@bucket', ['2@bucket'])], ['  bucket = ' + D.s('"teashop-invoices-') + '${data.aws_caller_identity.me.account_id}' + D.s('"'), op('@name', ['2@name'])], ['}', op('@bucket')]], 19, 38);
    s += H.box(X, 316, W, 116, text(NX, 356, 'Its name', { c: 'k', s: 'font-size:23px' }) + mono(NX, 402, 'teashop-invoices-', 36, { b: 700 }), op('@name')) + part('<rect class="own" x="' + (NX + 17 * 21.6 - 6) + '" y="368" width="272" height="48" rx="10" fill="#DCE8FC"/>' + mono(NX + 17 * 21.6, 402, T.account, 36, { b: 700, c: H.BLUE }), KP(op('@number', ['2@number', '3@number']))) + t.txt(804, 402, 'the number of the account', op('@account'), { s: 'font-size:25px' });
    s += part(k.known('person', 166, 536, 74) + mono(220, 526, 'teashop-invoices', 24, { b: 700 }) + text(220, 562, 'Two people want this name', { c: 'k', s: 'font-size:23px' }), KP(o(3, '@two', ['3@two'], 4))).replace(/^/, H.box(X, 460, 532, 160, '', o(3, 0, [], 4))) + t.no(592, 540, o(3, '@same', [], 4));
    s += H.box(652, 460, 532, 160, k.known('s3', 722, 540, 74) + big(776, 530, 'With the number', 27) + text(776, 566, 'only this account has the name', { s: 'font-size:23px' }), o(3, '@number', [], 4), 'ok') + t.ok(1150, 496, o(3, '@free', [], 4));
    // the second block, and the switches beside it
    s += t.ide(X, 92, EW, 312, 'bucket/main.tf', o(4, 0, ['4@block', '6@write'])) + H.code(X, 92, EW, [[res('aws_s3_bucket_public_access_block', 'invoices'), o(4, 0)]], 23, 38) + H.code(X, 130, EW, H.SW.map(function (n, i) { return ['  ' + (n + '                  ').slice(0, 23) + ' = ' + D.k('true'), o(4, L(4, '@four', 0) + i * 130, ['4@true', '7@check'])]; }).concat([['}', o(4, 0)]]), 25, 38);
    a = 92 + 72 + 38; s += part(H.SW.map(function (_, i) { return k.tick(X + EW - 40, a + i * 38); }).join(''), KP(o(4, '@true')));
    s += H.box(882, 92, 302, 312, big(906, 136, 'In a new bucket', 26), o(6, 0, ['6@new'])) + H.box(882, 92, 302, 312, k.known('lock35', 1033, 210, 110, { state: 'new' }) + mid(1033, 316, 'All four: true', 30, 700, H.GOOD), o(4, '@says', [], 6));
    s += H.SW.map(function (_, i) { return part(H.tog(1012, a + i * 38, 1, .92) + text(1056, a + 9 + i * 38, 'On', { s: 'font-size:25px;font-weight:700;fill:#2B6B49' }), KP(o(6, L(6, '@four', 0) + i * 110, ['6@already']))) + H.line('M' + (X + EW - 16) + ',' + (a + i * 38) + ' H972', o(7, L(7, '@check', 0) + i * 130), '#3F8F5F'); }).join('');
    [['schedule', 'aws_s3_bucket_versioning', 'Keeps old versions', '@keeps'], ['lock35', 'aws_s3_bucket_server_side_encryption_configuration', 'Encrypts the files', '@encrypts']].forEach(function (q, i) { s += H.box(X, 424 + i * 72, W, 62, k.known(i ? 'key' : 'backup', 132, 455 + i * 72, 42) + mono(166, 462 + i * 72, q[1], 21, { b: 700 }) + text(1160, 463 + i * 72, q[2], { a: 'end', s: 'font-size:24px;font-weight:650' }), o(5, q[3], ['5' + q[3]])); });
    s += H.box(X, 572, W, 70, big(124, 616, 'Why does Peter write them?', 27), o(6, '@why', ['6@write'], 7)) + H.box(X, 572, 532, 70, k.known('find', 134, 607, 44) + big(168, 616, 'A plan can check them', 26, 700, H.GOOD), o(7, '@plan', ['7@plan']), 'ok') + H.box(652, 572, 532, 70, k.known('person', 690, 607, 44, { c: '#3F8F5F' }) + big(724, 616, 'A colleague can see them', 26, 700, H.GOOD), o(7, '@colleague', ['7@colleague']), 'ok');
    return { s: s, dy: 0 };
  };

  S[8] = function () {
    k.dir = 'bucket'; var s = '', a = '', Y = 92, HH = 236, TY = 352, F = 5;
    a += H.box(96, Y, 330, HH, H.face(178, 256, 1.35, 'Peter') + k.known('terraform', 334, 172, 76) + mid(178, 294, 'Peter', 25, 700) + mid(334, 258, 'Terraform', 25, 700), { on: 0, now: ['1@terraform', '3@peter'] });
    a += I.gate(866, Y, 318, HH, { on: 0, now: ['1@cloud'] }) + t.txt(1025, Y + 150, 'Who are you?', o(1, '@who', ['1@who'], '6@account'), { a: 'middle', s: 'font-size:34px;font-weight:700' }) + t.ar('M440,' + (Y + 60) + ' H838', [852, Y + 60], o(1, '@change'), NAVY, { w: 5 }) + t.txt(646, Y + 44, 'Change something', o(1, '@change'), { a: 'middle', s: 'font-size:24px;font-weight:650' });
    a += H.box(466, Y + 88, 360, 148, I.keyArt(530, Y + 134, .85) + big(596, Y + 144, 'Credentials', 29) + text(496, Y + 206, 'The proof of who you are', { s: 'font-size:25px' }), o(2, '@credentials', ['2@credentials', '3@keys'], '3@short')) + H.box(466, Y + 88, 360, 148, I.keyArt(530, Y + 134, .85) + big(596, Y + 144, 'Short keys', 29) + I.clock(790, Y + 134, 17) + text(496, Y + 206, 'They end the same day', { s: 'font-size:25px' }), o(3, '@short', ['3@end', '4@keys']));
    a += I.lamp(1025, Y + 150, 1, o(6, '@account'), 'user/peter');
    s += '<g id="t8">' + a + '</g>';
    s += H.term(96, TY, 674, 294, o(3, '@signs')) + out(0, '$ aws login --profile teashop', o(3, '@aws', ['3@login'], F));
    s += H.type('ty8', 0, '$ aws sts get-caller-identity', o(5, 0, ['5@identity']), L(5, '@aws', 0) - 100, 46) + ['{', '    "UserId": "...",', '    "Account": "' + T.account + '",', '    "Arn": "' + T.arn + '"', '}'].map(function (q, i) { return out(1 + i, q, o(6, 0, i === 2 ? ['6@number', '6@account'] : i === 3 ? ['6@user', '6@peter'] : [])); }).join('');
    s += t.ide(794, TY, 390, 196, 'bucket/main.tf', o(4, 0, ['4@file'])) + H.code(794, TY, 390, [[D.k('provider') + ' ' + q3('aws') + ' {', o(4, 0)], ['  region = ' + q3('eu-central-1'), o(4, 0)], ['}', o(4, 0)]], 12);
    s += H.box(794, TY + 218, 390, 76, k.tick(828, TY + 256) + big(856, TY + 265, 'No key in the file', 27, 700, H.GOOD), o(4, '@no', ['4@no']), 'ok');
    return k.typed({ s: s, dy: 0, go: each(6, function (n, mv) { H.down('t8', 3, 150, n, mv); }) }, 6);
  };

  S[9] = function () {
    k.dir = 'bucket'; var s = '', n2 = '2@terraform', y = 372, R = ['aws_s3_bucket', 'aws_s3_bucket_public_access_block', 'aws_s3_bucket_server_side_encryption_configuration', 'aws_s3_bucket_versioning'], W = ['@bucket', '@block', '@encryption', '@versions'];
    s += H.term(96, 92, 1088, 256, { on: 0, now: [] }) + out(0, '$ terraform plan', { on: 0, now: ['1@terraform'], off: n2 }) + R.map(function (r, i) { return out(1 + i, '  # ' + r + '.invoices will be created', o(1, '@plan+300', ['1' + W[i]], n2)); }).join('') + out(5, 'Plan: ' + H.BO('4 to add') + ', 0 to change, 0 to destroy.', o(1, '@plan+500', ['1@four'], n2));
    s += out(0, '$ terraform apply', o(2, '@terraform', ['2@apply'])) + out(1, H.YES, o(2, '@yes', ['2@yes'])) + out(2, H.GR('Apply complete! Resources: 4 added, 0 changed, 0 destroyed.'), o(2, '@new')) + out(3, '$ aws s3 cp ../invoice-2207.txt \\', o(3, '@copies', ['3@copies'])) + out(4, '  s3://teashop-invoices-123456789012/2207.txt', o(3, '@copies')) + out(5, 'upload: ../invoice-2207.txt to s3://teashop-invoices-123456789012/...', o(3, '@into'));
    [['s3', 'The bucket'], ['lock35', 'The block'], ['backup', 'The versions'], ['key', 'Encryption']].forEach(function (q, i) { var w = ['@bucket', '@block', '@versions', '@encryption'][i], x = 96 + i * 276; s += H.ghost(x, y, 260, 274, '', o(1, '@four', [], '2@new')) + H.box(x, y, 260, 274, k.known(q[0], x + 130, y + 104, 104) + mid(x + 130, y + 212, q[1], 28, 700), o(1, w, ['1' + w], '2@new')) + k.tfSign(x + 222, y + 38, '+', o(1, w, [], '2@new'), 44); });
    s += H.store(96, y, 460, 274, T.bucket, o(2, '@new', ['2@bucket', '3@into']), { c: 'ok' }) + H.inv(286, y + 78, '2207', o(3, '@practice'), { id: 'i9', w: 90, h: 116, z: 26 }) + H.shut(96, y, 460, 274, o(2, '@new', ['2@block', '5@closed']), { id: 'b9' });
    s += H.box(590, y, 594, 274, k.known('lock35', 666, y + 137, 90, { state: 'new' }) + big(732, y + 128, 'Its block is on', 32) + text(732, y + 168, 'All four switches', { c: 'k', s: 'font-size:25px' }), o(2, '@block', [], '3@into')) + H.box(590, y, 594, 274, k.known('document', 666, y + 137, 90) + big(732, y + 128, '2207 is inside', 32) + text(732, y + 168, 'A practice invoice, behind the block', { c: 'k', s: 'font-size:25px' }), o(3, '@into', [], 4));
    s += t.win(590, y, 594, 274, 'A stranger, not signed in', 'browser', o(4, 0, ['4@address'])) + part('<rect class="own" x="606" y="' + (y + 58) + '" width="562" height="66" rx="10" fill="#EEF2F8"/>' + mono(622, y + 86, T.addr[0], 20, { b: 500 }) + mono(622, y + 112, T.addr[1], 20, { b: 500 }), KP(o(4, '@address')));
    s += part('<rect class="hl" x="640" y="' + (y + 140) + '" width="494" height="118" rx="16"/>' + mono(690, y + 220, T.forbidden[0], 62, { b: 700 }) + big(830, y + 217, T.forbidden[1], 40, 700), KP(o(5, '@forbidden', [])));
    return { s: s, dy: 0, go: each(5, function (n, mv) { H.blind('b9', n, mv, 0, []); if (n === 3 && mv) { var u = L(3, '@practice', 0); k.fly('i9', mv, [[0, [0, -190], 0], [u, [0, -190], 0], [u + 120, [0, -180], 1], [u + 420, [0, -180], 1, E], [u + 1100, [0, 0], 1]]); } else k.fly('i9', false, [[0, [0, 0], n < 3 ? 0 : 1]]); }) };
  };
})();
