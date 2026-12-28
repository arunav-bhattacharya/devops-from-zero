/* Steps 4 to 6: the sewing room, one time, and its pairs. One paper pattern, two sizes. */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, text = k.text, L = k.when, KP = t.KP, B = t.B, NAVY = k.NAVY, H = k.h34, W = H.sew, o = H.o, each = H.each, mono = H.mono, E = 'cubic-bezier(.45,0,.2,1)', N0 = { on: 0, now: [] };
  var come = function (id, n, mv, b, at, from, ms) { if (n === b && mv) k.fly(id, mv, [[0, from, 0], [at, from, 0], [at + 120, from, 1, E], [at + (ms || 800), [0, 0], 1]]); else k.fly(id, false, [[0, [0, 0], n < b ? 0 : 1]]); };

  S[4] = function () {
    var s = '';
    s += W.tailor({ on: 0, now: ['1@person'] }) + t.tag('Tailor', 690, 118, { on: 0, now: ['1@person'] }) + W.table(N0) + W.rail({ on: 0, now: ['4@rail'] });
    s += W.cloth(o(2, '@cloth', ['2@cloth']), 'cl4') + W.paper(o(1, '@pattern', ['1@pattern', '1@paper'], '3@sews')) + ['L', 'S'].map(function (q) { return W.line(q, o(q === 'M' ? 1 : 2, '@lines', [], '3@sews')); }).join('') + W.line('M', o(1, '@shape', [], '2@chooses')) + W.line('M', o(2, '@chooses', ['2@chooses'], '3@sews'), 1) + W.names(o(2, '@size', [], '3@sews'));
    s += t.tag('Paper pattern', 236, 236, o(1, '@pattern', ['1@pattern'], '2@chooses')) + t.tag('Cloth', 200, 566, o(2, '@cloth', ['2@cloth'], 3)) + W.order(1, 'medium', o(2, '@chooses', ['2@chooses']));
    s += W.cut('M', o(3, '@sews', ['3@sews'], 4), 'ct4') + W.scissors('sc4', { on: 2 });
    s += part((function () { var p = W.at(6, -36); return '<g class="own"><path d="M' + (p[0] - 2) + ',' + (p[1] + 4) + ' L' + (p[0] + 36) + ',' + (p[1] - 40) + '" stroke="#5A6884" stroke-width="2"/></g>'; })(), KP(o(3, '@label', [], 4))) + t.tag('medium', W.at(6, -36)[0] + 44, W.at(6, -36)[1] - 58, o(3, '@label', ['3@label', '3@size'], 4));
    s += W.shirt(0, o(4, 0, ['4@shirt']), 'sh4') + W.tag(0, o(4, '@medium', ['4@medium']));
    return { s: s, dy: 0, go: each(4, function (n, mv) {
      come('cl4', n, mv, 2, L(2, '@cloth', 0) - 250, [-120, 60], 760); come('sh4', n, mv, 4, L(4, '@first', 0), [-420, 90], 1000);
      if (n === 2 && mv) k.fly('sc4', mv, W.way('M', L(2, '@cuts', 0) - 700, 1500)); else k.see('sc4', 0); k.see('ct4', n >= 3);
    }) };
  };

  S[5] = function () {
    var s = '';
    s += W.tailor({ on: 0, now: ['1@she'] }) + t.tag('Tailor', 690, 118, N0) + W.table(N0) + W.rail(N0) + W.shirt(0, { on: 0, now: ['4@shirts'] }, 'sh5a') + W.tag(0, N0);
    s += W.cloth(o(1, '@paper', []), 'cl5') + W.paper({ on: 0, now: ['1@paper', '4@pattern'] }) + W.line('L', { on: 0, now: [], off: '1@chooses' }) + W.line('L', o(1, '@chooses', ['1@line']), 1) + W.line('M', N0) + W.line('S', N0) + W.names(N0) + W.scissors('sc5', { on: 1 });
    s += W.order(2, 'large', o(1, '@large', ['1@large'], '3@draws')) + W.shirt(1, o(2, '@size', ['4@shirts']), 'sh5b') + W.tag(1, o(2, '@size+800', ['4@size']));
    // a second pattern by hand: one sleeve is too short
    s += H.box(96, 96, 262, 214, '<g class="own" transform="translate(227 218) scale(1.95)"><path d="M-10,-33 Q0,-24 10,-33 L20,-30 Q25,-28.4 27.4,-24 L30,-17 L23.6,-13 L20.4,-14 L21.2,30 Q21.2,33 18.2,33.4 Q0,35.6 -18.2,33.4 Q-21.2,33 -21.2,30 L-20.4,-7.6 L-23.8,-1.8 Q-24.8,-.2 -26.4,-1 L-35.6,-6.4 Q-37.4,-7.6 -36.4,-9.4 L-27.4,-24 Q-25,-28.4 -20,-30 Z" fill="#FBEEEA" stroke="#B4553F" stroke-width="1.8" stroke-linejoin="round"/></g>' + H.big(114, 130, 'Drawn again', 23, 700, H.BAD), o(3, '@draws', ['3@again'], 4)) + t.no(306, 196, o(3, '@wrong', [], 4)) + t.txt(376, 156, 'One sleeve', o(3, '@sleeve', ['3@sleeve'], 4), { s: 'font-size:24px;font-weight:650;fill:#8E3A26' }) + t.txt(376, 188, 'is too short', o(3, '@sleeve', ['3@sleeve'], 4), { s: 'font-size:24px;font-weight:650;fill:#8E3A26' });
    s += H.box(96, 100, 300, 108, H.big(118, 146, 'One shape', 30, 700, H.GOOD) + H.big(118, 186, 'Two sizes', 30, 700, H.GOOD), o(4, '@same', ['4@shape']));
    return { s: s, dy: 0, go: each(4, function (n, mv) { come('cl5', n, mv, 1, L(1, '@paper', 0), [-120, 60], 700); if (n === 2 && mv) k.fly('sc5', mv, W.way('L', 100, 1200)); else k.see('sc5', 0); come('sh5b', n, mv, 2, Math.max(1500, L(2, '@size', 0)), [-560, 0], 900); }) };
  };

  // step 6: the pairs, then the point where the picture stops
  S[6] = function () {
    var s = '', G = 4, ev = function (q) { return { on: +q[0], wait: q.slice(1), off: G }; }, tile = function (q) { return function (x, y) { return k.known(q, x, y, 62); }; };
    var tag = function (x, y) { return '<g class="own"><rect x="' + (x - 34) + '" y="' + (y - 21) + '" width="68" height="42" rx="6" fill="#fff" stroke="#5A6884" stroke-width="2.4"/><text x="' + x + '" y="' + (y + 9) + '" text-anchor="middle" style="font-size:26px;font-weight:700;fill:#1F2A44">M</text></g>'; };
    var R = [
      ['The paper pattern', '1@pattern', function (x, y) { return H.tee(x, y, .86, 'paper'); }, 'The module', 'modules/mailer', '1@module', tile('folder34')],
      ['The size', '1@size', function (x, y) { return ['S', 'M', 'L'].map(function (q, i) { return '<g class="own"><circle cx="' + (x - 26 + i * 26) + '" cy="' + y + '" r="15" fill="' + (i === 1 ? '#2F6FD8' : '#fff') + '" stroke="' + (i === 1 ? '#1D4FA3' : '#A9925C') + '" stroke-width="2"/><text x="' + (x - 26 + i * 26) + '" y="' + (y + 7) + '" text-anchor="middle" style="font-size:20px;font-weight:700;fill:' + (i === 1 ? '#fff' : '#5A4416') + '">' + q + '</text></g>'; }).join(''); }, 'Its inputs', 'env, port', '1@input', tile('settings')],
      ['One order for one size', '2@order', function (x, y) { return k.known('document', x, y, 62, { c: '#A9772A' }); }, 'A call of the module', 'module "mailer" { ... }', '2@call', tile('source')],
      ['The shirts', '2@shirts', function (x, y) { return H.tee(x - 14, y, .8, '#5B87CC') + H.tee(x + 16, y + 3, .8, '#5B87CC'); }, 'The real containers', 'mailer-test, mailer-prod', '2@containers', tile('container')],
      ['The label in the collar', '3@label', tag, 'Its outputs', 'address, container', '3@output', tile('log')]];
    R.forEach(function (q, i) { var y = 94 + i * 111, h = 98;
      s += part('<rect class="hl" x="90" y="' + (y - 6) + '" width="462" height="' + (h + 12) + '" rx="18"/><rect class="own" x="96" y="' + y + '" width="450" height="' + h + '" rx="14" fill="#FBF6EC" stroke="#CDB88E" stroke-width="1.6"/>' + q[2](156, y + h / 2) + H.big(220, y + h / 2 + 9, q[0], 27, 650), KP(Object.assign(ev(q[1]), { now: [q[1]] })));
      s += t.ar('M562,' + (y + h / 2) + ' H628', [642, y + h / 2], ev(q[5]), NAVY, { w: 4 }) + part('<rect class="hl" x="650" y="' + (y - 6) + '" width="540" height="' + (h + 12) + '" rx="18"/><rect class="sheet" x="656" y="' + y + '" width="528" height="' + h + '" rx="14"/>' + q[6](712, y + h / 2) + H.big(764, y + 42, q[3], 26, 650) + mono(764, y + 76, q[4].replace(/"/g, '&quot;'), 21, { b: 500 }), KP(Object.assign(ev(q[5]), { now: [q[5]] }))); });
    // a finished shirt stays as it is
    var Y = 96, Y2 = 378;
    s += H.box(96, Y, 1088, 262, text(124, Y + 46, 'In the sewing room', { s: 'font-size:26px;font-weight:650' }), o(4, 0)) + part(H.tee(300, Y + 160, 1.7, 'paper'), KP(o(4, 0, ['4@pattern']))) + part('<g class="own"><path d="M262,' + (Y + 196) + ' h76" stroke="#B07A1E" stroke-width="7" stroke-linecap="round"/></g>' + H.big(400, Y + 206, 'changed', 25, 700, '#8A5A10'), KP(o(4, '@changes', ['4@changes'])));
    s += part(H.tee(800, Y + 154, 2.1, '#5B87CC') + H.big(900, Y + 150, 'The finished shirt', 26, 650) + H.big(900, Y + 186, 'stays as it is', 26, 650), KP(o(4, '@finished', ['4@finished', '4@stays'])));
    // a change in the module reaches both
    s += H.box(96, Y2, 1088, 268, text(124, Y2 + 46, 'In Terraform', { s: 'font-size:26px;font-weight:650' }), o(5, 0)) + H.mod(124, Y2 + 72, 330, 166, o(5, 0, ['5@module'])) + H.val(152, Y2 + 142, 'one line changes', o(5, '@change', ['5@change']), '', { w: 274, h: 56, z: 23 });
    ['test', 'prod'].forEach(function (q, i) { var y = Y2 + 28 + i * 114; s += t.ar('M464,' + (Y2 + 150) + ' H600 V' + (y + 49) + ' H792', [806, y + 49], o(5, '@reaches'), '#3F8F5F', { w: 5 }) + H.mail(820, y, 340, 98, q, o(5, 0, ['5@place']), { z: 26 }); });
    s += part('<rect x="502" y="' + (Y2 + 128) + '" width="196" height="46" rx="12" fill="#fff" stroke="#3F8F5F" stroke-width="2"/>' + H.mid(600, Y2 + 159, 'at the next apply', 22, 650, H.GOOD), KP(o(5, '@next', ['5@next'])));
    return { s: s, dy: 0 };
  };
})();
