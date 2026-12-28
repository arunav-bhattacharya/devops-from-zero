/* Steps 19 to 21: Peter opens the door on purpose, the round of each night, the costs and the end. Output: redo/brief/runs/d35/film.log. */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, text = k.text, L = k.when, KP = t.KP, B = t.B, NAVY = k.NAVY, D = k.tokd, H = k.h35, o = H.o, each = H.each, mono = H.mono, out = H.out, mid = H.mid, big = H.big, I = k.ident, T = H.T, E = H.E;
  var ABC = [0, 2, 1, 3];      // a plan prints the four switches in the order of the alphabet

  S[19] = function () {
    k.dir = 'bucket'; var s = '<g id="t19">', Y = 92, HH = 246, TY = 360, TW = 900, A = '6@terraform', CX = 1012, CW = 172;
    s += H.store(96, Y, 470, HH, T.bucket, { on: 0, now: ['4@bucket'], off: '2@turns' }, { c: 'ok' }) + H.store(96, Y, 470, HH, T.bucket, o(2, '@turns', ['4@bucket'], '6@switches'), { c: 'bad' }) + H.store(96, Y, 470, HH, T.bucket, o(6, '@switches'), { c: 'ok' }) + H.inv(280, Y + 66, '2207', { on: 0, now: [] }, { w: 102, h: 124, z: 28 }) + H.shut(96, Y, 470, HH, { on: 0, now: [] }, { id: 'b19' });
    s += H.card(590, Y, 594, HH, '', 'Peter tests it', 'Only a practice invoice is in the bucket', o(1, 0, ['1@peter'], 2), { face: 'Peter', t: 118, z: 33, bz: 24 });
    s += H.console(590, Y, 594, HH, T.bucket, o(2, 0, ['2@website']), [[1, o(2, 0, [], '2@turns')], [0, o(2, '@turns', [], '6@switches')], [1, o(6, '@switches')]]) + part(text(620, Y + 222, 'By hand, as with the old bucket', { s: 'font-size:23px;font-weight:650;fill:#8E3A26' }), KP(o(2, '@old', [], '3@works'))) + part(text(620, Y + 222, 'No error, and no email', { s: 'font-size:23px;font-weight:650;fill:#8E3A26' }), KP(o(3, '@no', ['3@error'], '6@switches')));
    s += '</g>';
    // nobody tells him
    s += '<g id="q19">' + H.card(96, TY + 40, 532, 180, 's3', 'It works as before', 'Each file is there', o(3, '@works', [], 4), { z: 31, bz: 25 }) + H.mail(652, TY + 40, 532, 180, 'Inbox of Peter', 'No new email', o(3, '@email', ['3@email'], 4)) + '</g>';
    s += H.term(96, TY, TW, 286, o(4, 0)) + H.type('ty19', 0, '$ terraform plan', o(4, 0, ['4@plan'], A), L(4, '@types', 0) - 60, 48) + out(1, '  # aws_s3_bucket_public_access_block.invoices will be updated in-place', o(4, '@compares', [], A)) + ABC.map(function (n, i) { return out(2 + i, '      ' + k.tfPlan('~', ' ' + (H.SW[n] + '         ').slice(0, 23) + ' = false -> true'), o(5, L(5, '@four', 0) + i * 120, ['5@false'], A)); }).join('') + out(6, 'Plan: 0 to add, ' + H.BO('1 to change') + ', 0 to destroy.', o(5, '@end', ['5@change'], A));
    s += out(0, '$ terraform apply', o(6, '@terraform', ['6@apply'])) + out(1, H.YES, o(6, '@yes', ['6@yes'])) + out(2, H.GR('Apply complete! Resources: 0 added, 1 changed, 0 destroyed.'), o(6, '@switches'));
    s += H.box(CX, TY, CW, 286, mid(CX + CW / 2, TY + 42, 'Switches', 24, 700), o(4, 0, ['6@switches'])) + [0, 1, 2, 3].map(function (i) { var y = TY + 88 + i * 52; return part(H.tog(CX + 50, y, 0) + text(CX + 94, y + 9, T.off, { s: 'font-size:25px;font-weight:700;fill:#8E3A26' }), KP(o(4, 0, [], L(6, '@switches', 0) ? '6@switches' : 6))) + part(H.tog(CX + 50, y, 1) + text(CX + 94, y + 9, T.on, { s: 'font-size:25px;font-weight:700;fill:#2B6B49' }), KP(o(6, L(6, '@switches', 0) + i * 90))); }).join('');
    return k.typed({ s: s, dy: 0, go: each(6, function (n, mv) { H.down('t19', 3, 140, n, mv); H.blind('b19', n, mv, 0, [[2, '@turns', 1], [6, '@switches', 0]]); }) }, 6);
  };

  S[20] = function () {
    var s = '', Y = 92, i, night = function (x, y, z, op, c) { return part('<rect class="own" x="' + x + '" y="' + y + '" width="' + z + '" height="' + z + '" rx="11" fill="' + (c || '#EEF3FB') + '" stroke="#A9B9D6" stroke-width="1.800"/>' + k.known('night', x + z / 2, y + z / 2, z * .62), KP(op)); };
    s += H.box(96, 190, 532, 300, H.face(206, 398, 1.75, 'Peter') + big(312, 330, 'Who starts one', 35) + big(312, 376, 'next month?', 35), { on: 0, now: ['1@who'], off: 2 }) + H.box(652, 190, 532, 300, k.known('find', 740, 340, 116) + big(816, 330, 'Peter started a plan', 32) + text(816, 372, 'so he found the open door', { s: 'font-size:26px' }), { on: 0, now: ['1@plan'], off: 2 });
    s += '<g id="t20">';
    // the schedule
    s += H.box(96, Y, 500, 190, text(122, 130, 'Each night, one round', { s: 'font-size:25px;font-weight:650' }), o(2, 0, ['2@schedule', '2@night'])); for (i = 0; i < 7; i++) s += night(120 + i * 65, 168, 58, o(2, L(2, '@each', 0) + i * 80));
    s += t.ide(620, Y, 564, 110, '.github/workflows/terraform.yml', o(2, '@schedule', ['2@schedule'])) + t.src(628, Y + 74, 548, 8, '- cron: ' + D.s('"17 2 * * *"'), o(2, '@schedule')) + H.role(620, Y + 122, 564, 'teashop-plan', '', o(2, '@role', ['2@role', '5@nothing']), { h: 68, hour: 1 });
    // one option, two results
    s += H.ghost(96, 304, 1088, 60, '', o(2, '@round', [], 3)) + part(mid(640, 343, 'terraform plan', 26, 700), KP(o(2, '@round', [], 3))) + '</g>' + t.chip(96, 334, 1088, '$ terraform plan -detailed-exitcode', o(3, 0, ['3@option', '3@detailed']));
    s += H.box(96, 384, 532, 110, big(222, 433, 'No changes', 31, 700, H.GOOD) + text(222, 470, 'Exit code 0', { c: 'k', s: 'font-size:24px' }), o(3, '@zero', ['3@zero'])) + k.exit(158, 439, 0, o(3, '@zero')) + H.box(652, 384, 532, 110, big(778, 433, 'Something is different', 31, 700, H.BAD) + text(778, 470, 'Exit code 2', { c: 'k', s: 'font-size:24px' }), o(4, '@two', ['4@two'])) + k.exit(714, 439, 2, o(4, '@two'));
    // the red job, the email; then he looks, and the pipeline closes it
    s += H.card(96, 516, 532, 130, 'pipeline', 'The night job is red', 'It does not change the bucket', o(4, '@red', ['4@job', '5@job'], '5@looks'), { st: 'dead', z: 28, t: 80 }) + H.mail(652, 516, 532, 130, 'To Peter', T.mail, o(4, '@email', ['4@email'], '5@pipeline'), 'bad');
    s += H.card(96, 516, 532, 130, '', 'Peter looks first', 'He reads the plan', o(5, '@looks', ['5@peter'], 6), { face: 'Peter', t: 92, z: 28 }) + H.card(652, 516, 532, 130, 'lock35', 'The pipeline closes the door', 'With terraform apply', o(5, '@pipeline', ['5@door'], 6), { st: 'new', z: 28, t: 80, box: 'ok' });
    s += H.card(96, 516, 532, 130, 's3', 'Made by hand', 'In no file: the plan does not see it', o(6, '@bucket', ['6@bucket'], 7), { st: 'off', z: 28, t: 80 }) + H.card(652, 516, 532, 130, 'source', 'Each bucket', 'into the code', o(6, '@write', ['6@code'], 7), { st: 'new', z: 28, t: 80, box: 'ok', bz: 25 });
    // one day and not three months
    s += H.box(96, 516, 1088, 130, text(122, 562, 'A door is open for', { s: 'font-size:24px;font-weight:650' }), o(7, 0)) + part('<g class="own"><rect x="350" y="592" width="600" height="34" rx="9" fill="#E9B3A4"/></g>' + big(968, 618, 'three months', 27, 700, H.BAD), KP(o(7, '@three'))) + part('<g class="own"><rect x="350" y="540" width="7" height="34" rx="3" fill="#3F8F5F"/></g>' + big(372, 567, 'about one day', 30, 700, H.GOOD), KP(o(7, '@one', ['7@day'])));
    return { s: s, dy: 0, go: each(7, function (n, mv) { H.down('t20', 3, 110, n, mv); }) };
  };

  S[21] = function () {
    k.dir = 'bucket'; var s = '', Y = 92, HH = 250, TY = 362, NX = 700, NW = 484, i, PX = function (j) { return NX + 62 + j * 126; };
    s += '<g id="o21">' + H.store(96, Y, 484, HH, T.old, { on: 0, now: ['1@old'], off: '1@goes' }) + '</g>' + H.ghost(96, Y, 484, HH, 'The old bucket is gone', o(1, '@goes+300', [], 2));
    s += H.store(NX, Y, NW, HH, T.bucket, { on: 0, now: ['1@new', '2@bucket'], off: 4 }, { c: 'ok' }) + ['2205', '2206', '2207'].map(function (n, j) { return H.inv(PX(j), Y + 74, n, { on: 0, now: [], off: 4 }, { id: 'v21' + j, w: 104, h: 124, z: 28 }); }).join('') + H.shut(NX, Y, NW, HH, { on: 0, now: [], off: 4 }, { id: 'b21' });
    s += H.box(96, TY, 1088, 284, k.known('test', 210, TY + 142, 110, { state: 'new' }) + big(300, TY + 134, 'The test is good', 36, 700, H.GOOD) + text(300, TY + 180, 'So the real invoices move', { s: 'font-size:27px' }), { on: 0, now: ['1@test'], off: 2 });
    // the costs
    s += H.card(96, Y, 484, HH, 'cost', 'The bill', 'Each month', o(2, 0, ['2@pay'], 4), { z: 34, t: 110, bz: 26 });
    s += H.card(96, TY, 532, 130, 's3', 'Each gigabyte', 'costs money, each month', o(2, '@gigabyte', ['2@gigabyte'], 4), { z: 29, bz: 24 }) + H.card(652, TY, 532, 130, 'role', 'The two roles', 'cost nothing', o(2, '@roles', ['2@roles'], 4), { z: 29, bz: 25, bc: H.GOOD });
    s += H.mail(96, TY + 152, 532, 132, 'A budget', 'The cost grows', o(3, '@budget', ['3@email'], 4)) + H.card(652, TY + 152, 532, 132, 'alarm', 'It only says it', 'It stops nothing', o(3, '@stops', ['3@nothing'], 4), { z: 29, bz: 25, bc: H.BAD });
    // the end of a test account
    s += H.term(96, Y, 1088, 176, o(4, 0, [], '6@write'), 0, 'Terminal of a test account') + out(0, '$ terraform destroy', o(4, '@terraform', ['4@destroy'], '6@write')) + out(1, T.destroy[0], o(4, '@destroy+500', ['5@block'], '6@write')) + out(2, T.destroy[1], o(4, '@cannot', ['4@delete'], '6@write'), 1) + out(3, T.destroy[2], o(4, '@files', ['4@files', '5@error'], '6@write'), 1);
    s += H.store(96, 290, 532, 356, 'A bucket in a test account', o(4, 0, ['4@bucket'], '5@block'), { sans: 1, z: 25 }) + H.store(96, 290, 532, 356, 'A bucket in a test account', o(5, '@block', [], '6@write'), { sans: 1, z: 25, c: 'bad' }) + [0, 1, 2].map(function (j) { return H.inv(144 + j * 152, 376, ['file 1', 'file 2', 'file 3'][j], o(4, 0, ['5@files'], '6@empty'), { w: 130, h: 170, z: 28 }); }).join('') + H.shut(96, 290, 532, 356, o(4, 0, [], '6@write'), { id: 'c21' });
    s += H.box(652, 290, 532, 356, k.known('cost', 740, 396, 100) + big(810, 388, 'Destroy', 33) + text(810, 428, 'ends the costs of a test', { s: 'font-size:25px' }), o(4, 0, ['4@costs'], 5)) + part(k.known('document', 740, 544, 100, { state: 'dead' }) + big(810, 536, 'But not with files in it', 30, 700, H.BAD), KP(o(4, '@files', [], 5)));
    s += H.box(652, 290, 532, 166, k.known('unlock35', 740, 373, 96, { state: 'dead' }) + big(810, 366, 'The block is gone', 32, 700, H.BAD), o(5, '@block', ['5@gone'], '6@write'), 'bad') + H.box(652, 480, 532, 166, k.known('document', 740, 563, 96, { state: 'dead' }) + big(810, 556, 'The files are still there', 32, 700, H.BAD), o(5, '@files', ['5@files'], '6@write'), 'bad') + t.txt(362, 600, 'empty it first', o(6, '@empty', [], '6@write'), { a: 'middle', s: 'font-size:30px;font-weight:700;fill:#2B6B49' });
    // the real one
    s += t.ide(96, Y, 532, 218, 'bucket/main.tf', o(6, '@write')) + H.code(96, Y, 532, [['  lifecycle {', o(6, '@write')], ['    prevent_destroy = ' + D.k('true'), o(6, '@prevent', ['6@prevent'])], ['  }', o(6, '@write')]], 22, 40) + H.term(652, Y, 532, 218, o(6, '@then')) + out(0, '$ terraform destroy', o(6, '@then')) + out(1, 'Error: Instance cannot be destroyed', o(6, '@refuses', ['6@refuses']), 1);
    s += H.store(96, 334, 1088, 312, T.bucket, o(6, '@write', ['6@refuses']), { z: 24, c: 'ok' }) + H.shut(96, 334, 1088, 312, o(6, '@write'), { word: 'still private' });
    return { s: s, dy: 0, go: each(6, function (n, mv) {
      H.blind('b21', n, mv, 1, [[2, '@pay', 0]]); H.blind('c21', n, mv, 0, [[5, '@block', 1]]);
      if (n === 1 && mv) { var u = L(1, '@goes', 0); k.fly('o21', mv, [[0, [0, 0], 1], [u, [0, 0], 1, E], [u + 600, [0, 40], 0]]); } else k.fly('o21', false, [[0, [0, 0], n > 0 ? 0 : 1]]);
      [0, 1, 2].forEach(function (j) { var a = [-604, 0]; if (n === 1 && mv) { var v = L(1, '@move', 0) + j * 170; k.fly('v21' + j, mv, [[0, a, 1], [v, a, 1, E], [v + 800, [0, 0], 1]]); } else k.fly('v21' + j, false, [[0, n < 1 ? a : [0, 0], 1]]); }); }) };
  };
})();
