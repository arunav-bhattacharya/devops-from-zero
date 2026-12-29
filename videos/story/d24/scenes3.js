/* Steps 6 to 8: GitHub Actions as one big picture (laptop, repository, machine), the workflow file, the event. */
(function () {
  var k = KIT, S = k.S, D = k.D, A = D.A, G = k.git, R = k.pr, t = k.work, part = k.part, text = k.text, KP = t.KP, B = t.B, NAVY = k.NAVY, L = k.when, Y = D.Y, T = k.tokd;
  // the big picture: three places, always here. D.wx = their left edges, D.wy(i) = the row of a file
  var WX = D.wx = [96, 460, 824], WW = D.ww = 318, MW = 360, WH = D.wh = 312; D.wy = function (i) { return 154 + i * 60; };
  D.dotAt = function (id, c) { return k.dot(id, c); };

  S[6] = function () {
    var s = '', y = D.wy, i;
    // the known sign, and machines that wait for work
    s += part('<rect class="hl" x="89" y="93" width="1102" height="164" rx="28"/><rect class="sheet" x="96" y="100" width="1088" height="150" rx="22"/>' + k.known('github-actions', 190, 175, 104) + text(270, 168, 'GitHub Actions', { s: 'font-size:46px;font-weight:700' }) + text(270, 214, 'Machines of GitHub that do your commands', { s: 'font-size:28px' }), KP(A(0, 0, ['1@github'], 2)));
    for (i = 0; i < 3; i++) s += D.rack(96 + i * 374, 290, 340, 330, 'Machine ' + (i + 1), A(1, '@machines+' + i * 180, ['1@machines'], 2)) + part(k.known('shell', 266 + i * 374, 480, 110), KP(A(1, '@machines+' + i * 180, [], 2)));
    // the three places
    s += D.place(WX[0], 92, WW, WH, '', 'Laptop of Victor', A(2, 0, []), 'Victor') + D.place(WX[1], 92, WW, WH, 'github', 'Repository', A(2, 0, ['2@repository', '3@box'])) + D.rack(WX[2], 92, MW, WH, 'A machine', A(2, 0, ['2@push', '3@machine']));
    s += D.svg('<rect x="' + (WX[2] - 1) + '" y="91" width="' + (MW + 2) + '" height="' + (WH + 2) + '" rx="17" fill="#FFFFFF" fill-opacity=".62"/>', A(2, 0, [], '2@push+1000'));
    s += t.ar('M419,250 H441', [454, 250], A(2, '@push'), NAVY, { w: 4, k: 1.3 }) + t.ar('M783,250 H805', [818, 250], A(2, '@push+800'), NAVY, { w: 4, k: 1.3 });
    D.FILES.forEach(function (n, j) { s += D.file(WX[0] + 14, y(j), n, A(2, 0), { w: 290 }) + D.file(WX[1] + 14, y(j), n, A(2, 0, ['3@in']), { w: 290 }) + D.file(0, 0, n, A(3, 0, []), { w: 290, id: 'f6' + j }); });
    s += D.file(WX[0] + 14, y(3), D.LOST, A(2, 0, ['3@nothing']), { w: 290 }) + D.cross(437, y(3) + 23, 15, A(3, '@nothing'));
    s += k.dot('p6a') + k.dot('p6b');
    // below: what each one is; the steps in a file; the sign beside a commit
    s += k.duoI('package', 460, 424, 318, 'The box', 'What you pushed', A(3, '@box', ['3@box'], 4), {}, A(3, '@what', [], 4)) + k.duoI('node', 824, 424, 360, 'It gets the box', 'And nothing else', A(3, '@gets', ['3@gets'], 4), {}, A(3, '@nothing', [], 4)) + k.duoI('laptop', 96, 424, 318, 'The laptop', 'Sends nothing', A(3, '@nothing', ['3@laptop'], 4), {}, A(3, '@laptop', [], 4)) + k.duoI('commit', 96, 424, 682, 'A push', 'Something happens in the repository', A(2, '@push', ['2@push'], 3)) + k.duoI('node', 824, 424, 360, 'A machine', 'Starts to work', A(2, '@push+1000', ['2@push'], 3));
    s += k.duoI('document', 96, 424, 318, 'The paper', 'Written one time', A(4, 0, ['4@paper'], 5), {}, A(4, '@write', [], 5)) + t.win(460, 424, 724, 222, 'A file in the repository', 'source', A(4, '@steps', ['4@file'], 5)) + k.GHT.steps.map(function (n, j) { var X = 484 + j % 2 * 340, yy = 506 + Math.floor(j / 2) * 68; return k.num(X + 18, yy + 16, j + 1, A(4, '@steps+' + (300 + j * 160), [], 5)) + t.txt(X + 48, yy + 24, n, A(4, '@steps+' + (300 + j * 160), [], 5), { s: 'font-size:26px;font-weight:600' }); }).join('');
    s += t.win(96, 424, 530, 222, 'Commits', 'github', A(5, 0, ['6@list'])) + [['A good change', 'ok', '@green', '5@tick'], ['A change with a fault', 'bad', '@red', '5@cross']].map(function (q, j) { var yy = 484 + j * 74; return part('<rect class="hl' + (j ? ' hbad' : '') + '" x="108" y="' + (yy - 4) + '" width="506" height="66" rx="13"/><rect class="sheet" x="114" y="' + yy + '" width="494" height="58" rx="10"/><g class="own">' + R.icon.commit(144, yy + 29) + '</g>' + text(174, yy + 38, q[0], { s: 'font-size:25px;font-weight:600' }), KP(A(5, 0, [q[3]]))) + part('<g class="own" transform="translate(574 ' + (yy + 29) + ') scale(1.6)">' + R.icon[q[1]](0, 0, '#3F8F5F').replace(R.C.red, '#B4553F') + '</g>', KP(A(5, q[2]))); }).join('');
    s += D.flag(660, 512, 'All steps worked', 'ok', A(5, '@green', ['5@tick'], 6), 30) + D.flag(660, 590, 'One step failed', 'bad', A(5, '@red', ['5@cross'], 6), 30);
    s += R.page(646, 424, 538, 222, A(6, '@pull', ['6@pull']), { title: 'A new page', no: 16, repo: k.GHT.repo, by: 'victor', from: 'new-page' }) + R.checks(662, 582, 506, [['test', 'ok', 'passed']], A(6, '@request', []));
    return { s: s, dy: 0, go: D.go(6, [0, 1, 2].map(function (j) { return G.track('f6' + j, [WX[1] + 14, y(j), 0], [[3, '@gets+' + j * 160, [WX[1] + 14, y(j), 1], 60], [3, '@gets+' + (60 + j * 160), [WX[2] + 35, y(j), 1], 800]]); }).concat([function (n, mv) { k.along('p6a', 'M390,250 H480', mv && n === 2, L(2, '@push', 0), 600); k.along('p6b', 'M756,250 H846', mv && n === 2, L(2, '@push', 0) + 750, 600); }])) };
  };

  S[7] = function () {
    k.dir = 'bookshop'; var s = '', EY = 324, CX = 982, RX = 780, RW = 404, ty = [138, 274, 410, 546];
    s += part('<rect class="hl" x="' + (Y.x - 7) + '" y="85" width="' + (Y.w + 14) + '" height="124" rx="22"/><rect class="sheet" x="' + Y.x + '" y="92" width="' + Y.w + '" height="110" rx="16"/>' + k.known('pipeline', Y.x + 60, 147, 72) + text(Y.x + 116, 140, 'A workflow', { s: 'font-size:34px;font-weight:700' }), KP(A(1, '@workflow', ['1@workflow']))) + t.txt(Y.x + 116, 180, 'A text file in your repository', A(1, '@text'), { s: 'font-size:26px' });
    // the way to the file
    s += part('<rect class="sheet" x="' + RX + '" y="92" width="' + RW + '" height="554" rx="18"/>', KP(A(1, '@repository', [])));
    var tr = k.tree([['/bookshop', CX, ty[0], A(1, '@repository', ['1@repository'])], ['/bookshop/.github', CX, ty[1], A(2, '@github#2', ['2@github#2'])], ['/bookshop/.github/workflows', CX, ty[2], A(2, '@workflows', ['2@workflows'])], ['/bookshop/.github/workflows/ci.yml', CX, ty[3], A(4, '@file', ['4@file']), { file: 1 }]], { z: 74, fs: 25 }); s += tr.s;
    // two folders with one command
    s += D.term(Y.x, 222, Y.w, 1, 'Victor', A(3, 0)) + D.idle(Y.x, 222, Y.w, A(3, 0, [], '3@command')) + D.c(Y.x, 222, Y.w, 0, '$ mkdir -p .github/workflows', A(3, '@command', ['3@mkdir'])) + D.cr(Y.x, 222, 0, 18, 2, A(3, '@p', [], 4), '#3CCFE0') + k.duo(Y.x, 342, Y.w, 'The option p', 'Makes both folders at one time', A(3, '@option', ['3@option'], 4), 0, {}, A(3, '@both', [], 4));
    s += k.duo(Y.x, 222, Y.w, 'Only one place', 'GitHub does not look in other folders', A(2, '@one', ['2@one'], 3), 0, {}, A(2, '@place', [], 3));
    // the new file
    s += D.yed(4, A(4, '@opens', ['4@file']), EY + 14) + D.yn(1, A(4, '@opens', [], '6@name'), EY + 14) + D.yl(1, A(6, '@name', ['6@first']), undefined, EY + 14);
    s += k.duo(Y.x, 534, Y.w, 'CI: continuous integration', 'A machine tests each change when it arrives', A(5, '@ci', ['5@ci'], 7), 0, {}, A(5, '@machine', [], 7));
    // the form of a line
    var an = k.anatomy(Y.x + 4, 552, [['name', 'A name', A(7, '@name', ['7@name']), '#A8623A'], [':', 'A colon', A(7, '@colon', ['7@colon']), '#5F6F8C'], ['ci', 'A value', A(7, '@value', ['7@value']), '#2F6FD8']], { z: 30, gap: 52 }); s += an.s;
    s += D.svg('<rect x="' + (Y.x + 72) + '" y="' + (D.yy(2, EY + 14) - 7) + '" width="150" height="14" rx="7" fill="#5B6270"/><rect x="' + (Y.x + 96) + '" y="' + (D.yy(3, EY + 14) - 7) + '" width="190" height="14" rx="7" fill="#5B6270"/><path d="M' + (Y.x + 72) + ',' + D.yy(3, EY + 14) + ' h18" stroke="#4F8AEA" stroke-width="4" stroke-linecap="round"/>', A(7, '@spaces'));
    s += part('<rect class="hl" x="' + (Y.x + 393) + '" y="529" width="274" height="116" rx="20"/><rect class="sheet" x="' + (Y.x + 400) + '" y="536" width="260" height="102" rx="14"/>' + text(Y.x + 424, 578, 'Two spaces more', { s: 'font-size:24px;font-weight:650' }) + text(Y.x + 424, 612, 'Part of the line above', { s: 'font-size:21px' }), KP(A(7, '@spaces', ['7@spaces'])));
    return { s: s, dy: 0, go: {} };
  };

  S[8] = function () {
    var s = '', RX = 780, RW = 404, FX = 430, FY = 440, Q = 'pull_request';
    s += D.yed(3, A(0, 0)) + D.yl(1, A(0, 0)) + D.yl(2, A(1, '@second', ['1@says', '2@push', '6@push'], '5@only')) + D.yn(3, A(0, 0)) + D.yl(2, A(5, '@only', ['5@pull'], '6@takes'), T.k('on') + ': ' + Q) + D.yl(2, A(6, '@takes', ['6@takes']));
    s += D.yr(2, 0, 2, A(1, '@on', [], 2)) + D.yr(2, 4, 4, A(2, '@push', [], 3));
    [['commit', 'A push', 'New commits arrive', A(2, '@push', ['2@event', '6@push']), A(2, '@push+300')], ['pull-request', 'A pull request', 'A question for main', A(3, '@pull', ['3@pull', '5@pull']), A(3, '@event')], ['browser', 'A button', 'Run workflow', A(3, '@button', ['3@button']), A(3, '@button+300')], ['schedule', 'A time', 'For example each night', A(3, '@time', ['3@time']), A(3, '@day')]].forEach(function (q, i) { s += k.duoI(q[0], RX, 92 + i * 112, RW, q[1], q[2], q[3], {}, q[4]); });
    s += t.txt(RX + RW / 2, 584, 'Each one is an event', A(3, '@day'), { a: 'middle', s: 'font-size:26px;font-weight:650;fill:#2F5FB0' });
    // the file in the middle: an event goes in, a run comes out
    s += part('<rect class="sheet" x="' + Y.x + '" y="262" width="' + Y.w + '" height="384" rx="18"/>', KP(A(1, 0, []))) + t.who('Victor', Y.x + 104, FY + 18, 1.25, A(1, 0, ['6@victor'])) + D.tile(FX, FY, 'pipeline', 'ci.yml', 110, A(1, 0, ['1@workflow', '4@workflow']), { fs: 24 });
    s += t.ar('M' + (Y.x + 176) + ',' + FY + ' H' + (FX - 84), [FX - 68, FY], A(2, '@push'), NAVY, { w: 4, k: 1.4 }) + t.txt((Y.x + 176 + FX - 68) / 2, FY - 22, 'push', A(2, '@push'), { a: 'middle', s: 'font-size:24px;font-weight:650' });
    s += t.ar('M' + (FX + 66) + ',' + FY + ' H' + (FX + 108), [FX + 124, FY], A(4, '@starts', [], '5@nothing'), NAVY, { w: 4, k: 1.4 });
    s += [1, 2].map(function (n) { var y = FY - 96 + (n - 1) * 104; return part('<rect class="hl" x="' + (FX + 132) + '" y="' + (y - 6) + '" width="182" height="100" rx="20"/><rect class="sheet" x="' + (FX + 138) + '" y="' + y + '" width="170" height="88" rx="14"/>' + k.known('github-actions', FX + 176, y + 44, 46) + text(FX + 210, y + 53, 'Run ' + n, { s: 'font-size:27px;font-weight:700' }), KP(A(4, n === 1 ? '@starts' : '@run', ['4@run'], '5@nothing'))); }).join('');
    s += D.gap(FX + 138, FY - 44, 170, A(5, '@nothing', [], '6@takes'), 0, 88) + part(text(FX + 223, FY + 9, 'No run', { a: 'middle', s: 'font-size:26px;font-weight:650;fill:#8E3A26' }), KP(A(5, '@nothing', ['5@nothing'], '6@takes'))) + t.txt(FX + 206, FY + 84, 'And no error', A(5, '@error', [], '6@takes'), { a: 'middle', s: 'font-size:24px;font-weight:600;fill:#8E3A26' }) + D.cross(FX + 90, FY, 17, A(5, '@starts', [], '6@takes')) + k.duo(RX, 92, RW, 'When does it start?', 'The line on says it', A(0, 0, ['1@start'], 2), 0, {}, A(1, '@says', [], 2));
    s += part('<rect class="hl" x="' + (FX + 132) + '" y="' + (FY - 50) + '" width="182" height="100" rx="20"/><rect class="sheet" x="' + (FX + 138) + '" y="' + (FY - 44) + '" width="170" height="88" rx="14"/>' + k.known('github-actions', FX + 176, FY, 46) + text(FX + 210, FY + 9, 'A run', { s: 'font-size:27px;font-weight:700' }), KP(A(6, '@takes', ['6@test']))) + t.ar('M' + (FX + 66) + ',' + FY + ' H' + (FX + 108), [FX + 124, FY], A(6, '@takes'), NAVY, { w: 4, k: 1.4 });
    s += D.flag(Y.x + 210, 604, 'One event, one run', 'ok', A(4, '@one', ['4@one'], 5), 24) + D.flag(Y.x + 190, 604, 'A test of each push', 'ok', A(6, '@takes', ['6@test']), 24) + k.dot('p8a') + k.dot('p8b');
    var a = 'M' + (Y.x + 170) + ',' + FY + ' H' + (FX - 60);
    return { s: s, dy: 0, go: D.go(6, function (n, mv) { if (n === 4) { k.along('p8a', a, mv, L(4, '@event', 0) - 200, 600); k.along('p8b', a, mv, L(4, '@one', 0), 600); } else if (n === 5) { k.along('p8a', 'M' + (Y.x + 170) + ',' + FY + ' H' + (FX - 100), mv, L(5, '@push', 0), 600); k.see('p8b', 0); } else { k.along('p8a', a, mv && n === 6, L(6, '@push', 0) - 200, 600); k.see('p8b', 0); } }) };
  };
})();
