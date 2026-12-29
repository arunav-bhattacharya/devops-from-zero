/* Steps 7 to 13: the variable, its type, a rule, the console, a local value, an output, count. The file is labs/teashop/cities/main.tf; the output is from redo/brief/runs/d32/film.log. */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, text = k.text, L = k.when, KP = t.KP, B = t.B, NAVY = k.NAVY, C = k.COL, D = k.tokd, H = k.h32, o = H.o, each = H.each, mono = H.mono, V = function (s) { return D.s(s); };
  var RED = function (s) { return '<tspan fill="#F4A79A">' + s + '</tspan>'; }, IN = function (s) { return '<tspan fill="#CF8E6D">${</tspan>' + s + '<tspan fill="#CF8E6D">}</tspan>'; };
  // lines of an editor: [number, html, options, kind]
  var ed = function (x, y, w, gap, F) { return F.map(function (q, i) { return q ? t.src(x + 10, y + i * gap, w - 20, q[0], q[1], q[2], q[3]) : ''; }).join(''); };
  // the upper row of a step stands lower until sentence n, and goes up when the lower half comes
  var rise = H.rise = function (id, s, on, dy, max) { return { s: '<g id="' + id + '">' + s + '</g>', go: each(max, function (n, mv) { if (n === on && mv) k.fly(id, mv, [[0, [0, dy], 1, 'cubic-bezier(.45,0,.2,1)'], [480, [0, 0], 1]]); else k.fly(id, false, [[0, [0, n < on ? dy : 0], 1]]); }) }; };
  // three small containers in the file, one for each city
  var three = function (y, h, lines, op) { return [0, 1, 2].map(function (i) { return t.ide(H.X[i], y, 348, h, 'Container ' + (i + 1), op) + lines(i).map(function (q, j) { return t.src(H.X[i] + 10, y + 78 + j * 38, 328, 0, q[0], q[1] || Object.assign({}, op, { now: [] }), q[2]); }).join(''); }).join(''); };

  // step 7: the variable
  S[7] = function () {
    var s = '', c = H.KEY, w = 604, ON = { on: 1, off: 2, wait: '@many', now: [] };
    s += t.txt(640, 150, 'The city, written in each container', { on: 0, off: 2 }, { a: 'middle', s: 'font-size:28px;font-weight:650' });
    s += three(190, 250, function (i) { return ['name  = "shop-' + c[i] + '"', 'env   = ["CITY=' + c[i] + '"]', 'host  = "' + c[i] + '.shop"', 'label = "' + c[i] + '"'].map(function (q, j) { return [D.s(q).replace(/(name|env|host|label) *= /, function (m) { return '<tspan fill="#C8CBD0">' + m + '</tspan>'; }), i ? { on: 0, off: 2, now: ['1@lines'] } : { on: 0, off: 2, now: ['1@change'] }, i ? '' : 'bad']; }); }, { on: 0, off: 2, now: [] });
    s += t.tag('One name, four places to change', 300, 486, { on: 1, off: 2, wait: '@change', now: ['1@places'] });
    // the block
    s += t.ide(96, 104, w, 200, 'main.tf', o(2, 0, ['2@time'])) + ed(96, 178, w, 40, [[10, D.k('variable') + ' ' + V('"cities"') + ' {', o(2, '@variable', ['2@variable', '3@name'])], [12, '  default = [' + V('"berlin"') + ', ' + V('"oslo"') + ', ' + V('"rome"') + ']', o(2, '@setting', ['3@default'])], [13, '}', o(2, '@name')]]);
    s += k.duo(728, 104, 456, 'A variable', 'A setting with a name', o(2, '@variable#2', ['2@setting']), C.BLUE[1], {}, o(2, '@setting'));
    s += H.box(728, 214, 456, 90, k.known('source', 774, 259, 52) + text(814, 251, 'Each other line reads', { c: 'k' }) + mono(814, 285, 'var.cities', 26, { b: 700 }), o(4, '@each', ['4@list']), 10);
    // its value now
    s += H.box(96, 326, 1088, 142, text(124, 366, 'Its normal value', B) + mono(124, 406, 'default', 22), o(3, '@default', [])) + c.map(function (q, i) { return H.item(388 + i * 262, 366, '"' + q + '"', o(3, '@' + q, ['3@' + q]), { w: 240, h: 72, z: 30 }); }).join('');
    s += H.box(96, 490, 1088, 150, text(124, 530, 'From outside, for one run', B), o(5, '@option', [])) + part('<g class="own"><rect x="124" y="552" width="428" height="52" rx="10" fill="#15171A"/></g><text class="mono" x="144" y="585" style="font-size:21px;fill:#E9EBEE">-var=<tspan fill="#E9CF5E">\'cities=["oslo","rome"]\'</tspan></text>', KP(o(5, '@option')));
    s += t.ar('M562,578 H622', [636, 578], o(5, '@list'), NAVY, { w: 4 }) + ['oslo', 'rome'].map(function (q, i) { return H.item(650 + i * 262, 542, '"' + q + '"', o(5, L(5, '@list', 0) + 200 + i * 200, ['5@list']), { w: 240, h: 72, z: 30 }); }).join('');
    s += t.tag('The file does not change', 550, 280, o(5, '@file', ['5@file']));
    return { s: s, dy: 0 };
  };

  // step 8: the types
  var type2 = function (op) { return op; };
  S[8] = function () {
    k.dir = 'cities'; var s = '', W = 604, y = 172, now = function (a) { return { on: 0, now: a }; };
    s += t.ide(96, 104, W, 332, 'main.tf', { on: 0, now: [] }) + ed(96, y, W, 29, [[10, D.k('variable') + ' ' + V('"cities"') + ' {', now([])], [11, '  type    = ' + D.k('list') + '(' + D.k('string') + ')', o(1, '@type', ['1@type', '2@list'])], [12, '  default = [' + V('"berlin"') + ', ' + V('"oslo"') + ', ' + V('"rome"') + ']', now(['2@order'])], [13, '}', now([])], 0, [15, D.k('variable') + ' ' + V('"first_port"') + ' {', o(3, '@variable', ['3@first'])], [16, '  type    = ' + D.k('number'), o(3, L(3, '@variable', 0) + 200, ['3@number', '5@number'])], [17, '  default = ' + D.n('8101'), o(3, L(3, '@variable', 0) + 300, ['3@port#2'])], [18, '}', o(3, L(3, '@variable', 0) + 400)]]);
    s += k.duo(728, 104, 456, 'A type', 'The kind of value that it takes', o(1, '@type', ['1@kind']), C.BLUE[1], {}, o(1, '@kind'));
    s += H.box(728, 214, 456, 222, mono(752, 250, 'string', 24, { b: 700 }) + text(850, 250, 'a text', { c: 'k' }), o(2, '@string', [])) + H.item(980, 224, '"oslo"', o(2, '@text', ['2@text']), { w: 180, h: 42 });
    s += part('<path class="rule" d="M728,280 H1184"/>' + mono(752, 314, 'list', 24, { b: 700 }) + text(826, 314, 'texts in order', { c: 'k' }), KP(o(2, '@list#2', []))) + H.KEY.map(function (q, i) { return H.item(746 + i * 142, 334, '"' + q + '"', o(2, L(2, '@keeps', 0) + i * 160, ['2@texts']), { w: 134, h: 46, z: 21 }) + part(text(813 + i * 142, 418, String(i), { a: 'middle', s: 'font-size:28px;font-weight:700;fill:#1D4FA3' }), KP(o(2, L(2, '@order', 0) + i * 160))); }).join('');
    var R8 = rise('r8', s, 4, 96, 6); s = R8.s + t.term(96, 458, 760, 182, 'Terminal', o(4, 0)) + ["$ terraform plan -var='first_port=tea'", 'Error: Invalid value for input variable', 'Unsuitable value for var.first_port ...: ' + RED('a number'), RED('is required.')].map(function (q, i) { return t.cmd(108, 520 + i * 30, 736, q, o(i ? 5 : 4, i ? (i === 1 ? '@error' : '@number') : '@tests', [i ? i > 1 ? '5@number' : '5@error' : '4@tea']), i > 1); }).join('');
    s += H.box(880, 458, 304, 182, k.whale(914, 488, 40) + text(944, 497, 'Docker', B), o(6, 0)) + H.ghost(900, 522, 264, 60, 'Empty', o(6, 0)) + t.txt(1016, 620, 'Nothing changed', o(6, '@changes'), { a: 'middle', s: 'font-weight:650;fill:#2B6B49' }) + t.ok(1130, 612, o(6, '@nothing'));
    return { s: s, dy: 0, go: R8.go };
  };

  // step 9: the validation
  S[9] = function () {
    k.dir = 'cities'; var s = '', W = 660, now = function (a) { return { on: 0, now: a }; }, n2 = function (i, a) { return o(2, L(2, '@adds', 0) + i * 120, a); };
    s += t.ide(96, 104, W, 336, 'main.tf', now([])) + ed(96, 176, W, 30, [[15, D.k('variable') + ' ' + V('"first_port"') + ' {', now([])], [16, '  type    = ' + D.k('number'), now(['2@type'])], [17, '  default = ' + D.n('8101'), now([])], [19, '  ' + D.k('validation') + ' {', n2(0, ['2@validation'])], [20, '    condition     = var.first_port &gt; ' + D.n('1024'), n2(1, ['3@condition'])], [21, '    error_message = ' + V('"The port must be over 1024."'), n2(2, ['4@message', '5@message'])], [22, '  }', n2(3)], [23, '}', n2(4)]]) + t.src(106, 176 + 90, W - 20, 18, '}', { on: 0, off: '2@adds', now: [] });
    var X = 784, R = 400;
    s += H.box(X, 104, R, 160, text(X + 24, 144, 'A value from outside', B), o(1, 0, [], 2)) + H.item(X + 24, 170, '80', o(1, 0, ['1@eighty'], 2), { w: 100, h: 66, z: 34 }) + t.ar('M' + (X + 134) + ',203 H' + (X + 168), [X + 182, 203], o(1, '@number', [], 2), NAVY, { w: 4 }) + H.item(X + 194, 170, 'number', o(1, '@number', ['1@number'], 2), { w: 176, h: 66, z: 26, c: 'ok' }) + t.ok(X + 366, 170, o(1, '@number', [], 2));
    s += H.box(X, 284, R, 156, k.known('settings', X + 56, 362, 66) + text(X + 104, 354, 'The low ports', B) + text(X + 104, 390, 'are for the system', { c: 'badt' }), o(1, '@low', ['1@system'])) + t.no(X + 352, 382, o(1, '@system'));
    s += k.duo(X, 104, R, 'A validation', 'A rule of your own', o(2, 0, ['2@rule']), C.BLUE[1], {}, o(2, '@rule'));
    s += H.box(X, 214, R, 56, '', o(3, '@condition')).replace('class="sheet"', 'class="sheet"') + part(mono(X + 24, 250, '8101 > 1024'.replace('>', '&gt;'), 24, { b: 700 }) + text(X + 340, 250, 'good', { a: 'end', s: 'font-weight:650;fill:#2B6B49' }) + k.tick(X + 370, 242), KP(o(3, '@over')));
    // the terminal
    var R9 = rise('r9', s, 5, 92, 5); s = R9.s + t.term(96, 462, 1088, 178, 'Terminal', o(5, 0)) + ["$ terraform plan -var='first_port=80'", 'Error: Invalid value for variable', '    │ var.first_port is ' + RED('80'), RED('The port must be over 1024.')].map(function (q, i) { return t.cmd(108, 524 + i * 30, 1064, q, o(5, ['@tries', '@stops', '@stops', '@shows'][i], [['5@eighty'], [], [], ['5@message']][i]), i > 2); }).join('');
    s += t.tag('Her own message', 1040, 572, o(5, '@own', ['5@message']));
    return { s: s, dy: 0, go: R9.go };
  };

  // step 10: the console
  S[10] = function () {
    k.dir = 'cities'; var s = '', TX = 96, W = 640, y = function (i) { return 344 + i * 34; }, c = function (i, q, op) { return t.cmd(TX + 12, y(i), W - 24, q, op); }, R = 760, RW = 424;
    s += H.box(96, 104, 310, 150, text(120, 144, 'The first port', B) + mono(251, 218, '8101', 50, { a: 'middle', b: 700 }), { on: 0, now: ['1@values'] }) + t.txt(251, 244, '', { on: 0 });
    s += H.box(426, 104, 310, 150, text(450, 144, 'The next port', B), { on: 0, now: ['1@next', '2@value'] }) + part(mono(581, 218, '?', 50, { a: 'middle', b: 700, c: '#2F6FD8' }), KP({ on: 1, off: '5@eighty', wait: '@next', now: [] })) + part(mono(581, 218, '8102', 50, { a: 'middle', b: 700, c: '#2B6B49' }), KP(o(5, '@eighty', ['5@two'])));
    // the cell of a spreadsheet
    var cell = function (x, yy, w, q, f) { return '<rect class="own" x="' + x + '" y="' + yy + '" width="' + w + '" height="44" fill="' + (f || '#fff') + '" stroke="#B9C7E0" stroke-width="1.4"/>' + (q ? text(x + 14, yy + 30, q, { s: 'font-weight:600' }) : ''); };
    s += part('<rect class="hl" x="754" y="98" width="436" height="144" rx="10"/>' + cell(760, 104, 44, '', '#E9F0FB') + cell(804, 104, 190, 'A', '#E9F0FB') + cell(994, 104, 190, 'B', '#E9F0FB') + cell(760, 148, 44, '1', '#E9F0FB') + cell(804, 148, 190, '8101') + cell(994, 148, 190, '= A1 + 1', '#E6F4EA') + cell(760, 192, 44, '2', '#E9F0FB') + cell(804, 192, 190, '') + cell(994, 192, 190, '') + text(972, 256, '', {}), KP(o(2, '@formula', ['2@formula'])));
    var R10 = rise('r10', s, 3, 160, 6); s = R10.s + t.term(TX, 280, W, 360, 'Terminal', o(3, 0)) + t.typ('ty10', TX + 12, y(0), W - 24, '$ terraform console', o(3, 0, ['3@console']), L(3, '@with', 0) + 60, 46);
    s += c(1, '> length(var.cities)'.replace('>', '&gt;'), o(3, '@types', ['3@length'])) + c(2, '3', o(3, '@three', ['3@three'])) + c(3, '&gt; var.cities[0]', o(4, 0, ['4@zero'])) + c(4, '"berlin"', o(4, '@berlin', ['4@berlin'])) + c(5, '&gt; var.first_port + 1', o(5, 0, ['5@plus'])) + c(6, '8102', o(5, '@eighty', ['5@eighty']));
    s += H.box(R, 280, RW, 236, mono(R + 24, 320, 'var.cities', 24, { b: 700 }), o(3, '@length', ['3@length'])) + H.KEY.map(function (q, i) { return part(text(R + 60, 372 + i * 56, String(i), { a: 'middle', s: 'font-size:32px;font-weight:700;fill:#1D4FA3' }), KP(o(4, L(4, '@begins', 0) + i * 200))) + H.item(R + 106, 338 + i * 56, '"' + q + '"', o(3, '@length', i ? [] : ['4@berlin']), { w: 294, h: 48 }); }).join('');
    s += H.box(R, 536, RW, 104, k.whale(R + 48, 588, 54) + text(R + 92, 580, 'Docker is still empty', B) + text(R + 92, 614, 'The console builds nothing', { s: 'fill:#2B6B49;font-weight:600' }), o(6, '@builds', ['6@nothing'])) + t.ok(R + 390, 572, o(6, '@safe'));
    return k.typed({ s: s, dy: 0, go: R10.go }, 6);
  };

  // step 11: a local value
  S[11] = function () {
    k.dir = 'cities'; var s = '', field = function (x, v, op) { return part('<rect class="hl" x="' + (x - 5) + '" y="137" width="150" height="66" rx="15"/><rect class="own" x="' + x + '" y="142" width="140" height="56" rx="11" fill="#fff" stroke="#8DA3C4" stroke-width="2"/>' + (v ? mono(x + 70, 181, v, 30, { a: 'middle', b: 700 }) : ''), KP(op)); };
    s += H.box(96, 104, 1088, 120, k.known('firewall', 152, 164, 72) + text(206, 150, 'The firewall', { s: 'font-size:26px;font-weight:650' }) + text(206, 184, 'The guard of the network', { c: 'k' }) + text(560, 178, 'open from port', {}) + text(912, 178, 'to port', {}), { on: 0, now: ['1@firewall'] }) + field(744, '', { on: 0, off: '2@first', now: ['1@first'] }) + field(744, '8101', o(2, '@first')) + field(1012, '', { on: 0, off: '5@eighty', now: ['1@last', '2@last'] }) + field(1012, '8103', o(5, '@eighty', ['5@three']));
    var A = k.anatomy(250, 276, [['8101', 'The first port', o(2, '@first', ['2@first']), '#2F6FD8'], ['+ 3', 'Three cities', o(2, '@plus', ['2@plus']), '#46536C'], ['- 1', 'Minus one', o(2, '@minus', ['2@minus']), '#46536C'], ['= 8103', 'The last port', o(5, '@eighty', ['5@eighty']), '#3F8F5F']], { z: 36, gap: 76 }); s += A.s;
    var R11 = rise('r11', s, 3, 130, 5); s = R11.s + t.ide(96, 384, 736, 136, 'main.tf', o(3, 0)) + ed(96, 447, 736, 27, [[26, D.k('locals') + ' {', o(3, '@gives')], [27, '  last_port = var.first_port + length(var.cities) - ' + D.n('1'), o(3, '@result', ['3@last', '3@name#2'])], [28, '}', o(3, '@result')]]);
    k.shell = 'terraform'; s += t.term(96, 538, 736, 104, 'Terraform console', o(5, 0)); k.shell = 'zsh'; s += '' + t.cmd(108, 597, 712, '&gt; local.last_port', o(5, '@console', ['5@console'])) + t.cmd(108, 625, 712, '8103', o(5, '@eighty', ['5@three']));
    // outside and inside
    s += k.folder(932, 384, 252, 256, 'cities', o(4, 0)) + t.ar('M850,470 H920', [934, 470], o(4, '@outside'), '#2F6FD8', { w: 5, k: 1.4 }) + t.txt(884, 448, 'outside', o(4, '@outside'), { a: 'middle', s: 'font-size:20px;font-weight:600' });
    s += part('<rect class="hl" x="944" y="442" width="228" height="78" rx="13"/><rect class="sheet" x="950" y="448" width="216" height="66" rx="10"/>' + text(966, 476, 'A variable', B) + mono(966, 504, 'first_port', 20, { b: 500 }), KP(o(4, '@variable', ['4@variable']))) + part('<rect class="hl" x="944" y="546" width="228" height="78" rx="13"/><rect class="sheet" x="950" y="552" width="216" height="66" rx="10"/>' + text(966, 580, 'A local value', B) + mono(966, 608, 'last_port', 20, { b: 500 }), KP(o(4, '@local', ['4@local']))) + t.ar('M1058,518 V538', [1058, 549], o(4, '@calculates'), NAVY, { a: 90 });
    return { s: s, dy: 0, go: R11.go };
  };

  // step 12: an output
  S[12] = function () {
    k.dir = 'cities'; var s = '', W = 760, P = { top: '#6484B4', topD: '#4D6C9A', who: 'cu15' };
    s += t.who(P, 156, 252, 1.7, { on: 0, now: ['1@teammate'] }, {}, 0) + t.txt(156, 298, 'Teammate', { on: 0, now: [] }, { a: 'middle', s: 'font-weight:650' }) + t.ar('M240,204 H312', [326, 204], o(1, '@needs'), NAVY, { w: 4 });
    s += k.folder(340, 104, 440, 200, 'cities', { on: 0, now: ['1@folder'] }) + k.file(470, 196, 'main.tf', { on: 0, off: '2@output', now: ['1@file'] }).s;
    s += part('<rect class="hl" x="362" y="162" width="396" height="124" rx="16"/><rect class="sheet" x="368" y="168" width="384" height="112" rx="11"/>' + text(392, 204, 'Output', { c: 'k' }) + mono(484, 204, 'ports', 22, { b: 700 }), KP(o(2, '@output', ['2@answer', '3@ports']))) + mono32(o(2, '@answer', [], '4@value'), '?', '#2F6FD8') + mono32(o(4, '@value', ['4@value']), '8101 to 8103', '#2B6B49');
    s += k.duo(804, 104, 380, 'An output', 'An answer from the folder', o(2, '@output', ['2@value']), C.BLUE[1], {}, o(2, '@answer')) + H.box(804, 216, 380, 88, text(828, 252, 'Terraform shows it', B) + text(828, 286, 'at the end of its work', { c: 'k' }), o(2, '@shows', ['2@end']), 10);
    var R12 = rise('r12', s, 3, 150, 5); s = R12.s + t.ide(96, 326, W, 172, 'main.tf', o(3, 0)) + ed(96, 398, W, 34, [[45, D.k('output') + ' ' + V('"ports"') + ' {', o(3, '@writes', ['3@name'])], [46, '  value = ' + V('"') + IN('var.first_port') + V(' to ') + IN('local.last_port') + V('"'), o(3, '@puts', ['3@numbers', '4@place'])], [47, '}', o(3, '@puts')]]);
    s += H.box(880, 326, 304, 172, mono(1032, 396, '${ ... }', 44, { a: 'middle', b: 700, c: '#1D4FA3' }) + text(1032, 444, 'Put the value in', { a: 'middle', s: 'font-weight:650' }) + text(1032, 476, 'at this place', { a: 'middle', c: 'k' }), o(4, '@dollar', ['4@brackets']));
    s += t.term(96, 520, W, 120, 'Terminal', o(5, 0)) + t.cmd(108, 588, W - 24, '$ terraform output', o(5, '@terraform', ['5@output'])) + H.box(880, 520, 304, 120, k.known('restart', 926, 580, 56) + text(968, 572, 'Later, after', B) + mono(968, 606, 'terraform apply', 20, { b: 500 }), o(5, '@later', []));
    return { s: s, dy: 0, go: R12.go };
  };
  function mono32(op, s, c) { return part(mono(560, 260, s, 38, { a: 'middle', b: 700, c: c }), KP(op)); }

  // step 13: count
  S[13] = function () {
    var s = '', W = 700, RX = 820, RW = 364, y = function (i) { return 104 + i * 130; }, c = H.KEY, OUT = { on: 0, off: 2, now: [] };
    s += t.txt(640, 150, 'Three blocks, nearly the same', { on: 0, off: 2, now: [] }, { a: 'middle', s: 'font-size:28px;font-weight:650' }) + three(190, 262, function (i) { return [['name = ' + V('"tea-shop-810' + (i + 1) + '"')], ['image = ... nginx ...'], ['env  = [' + V('"CITY=' + c[i] + '"') + ']'], ['external = ' + (i === 2 ? RED('8102') : D.n('810' + (i + 1))), { on: 0, off: 2, now: i === 2 ? ['1@times'] : [] }, i === 2 ? 'bad' : '']]; }, { on: 0, off: 2, now: ['1@blocks'] });
    s += t.tag('A copy fault: the port of Oslo', 1010, 494, { on: 1, off: 2, wait: '@times', now: ['1@times'] });
    var n = function (i, w, a) { return o(2, L(2, w, 0), a); };
    s += t.ide(96, 104, W, 386, 'main.tf', o(2, 0, ['2@block'])) + ed(96, 174, W, 30, [[33, D.k('resource') + ' ' + V('"docker_container"') + ' ' + V('"shop"') + ' {', o(2, '@one')], [34, '  count = length(var.cities)', o(2, '@one+150', ['2@count', '2@length'])], [35, '  name  = ' + V('"tea-shop-') + IN('var.first_port + count.index') + V('"'), o(2, '@one+300', ['3@number'])], [36, '  image = docker_image.nginx.image_id', o(2, '@one+400')], [37, '  env   = [' + V('"CITY=') + IN('var.cities[count.index]') + V('"') + ']', o(2, '@one+500', ['3@number', '5@city', '6@environment'])], [39, '  ' + D.k('ports') + ' {', o(2, '@one+600')], [40, '    internal = ' + D.n('80'), o(2, '@one+650')], [41, '    external = var.first_port + count.index', o(2, '@one+700', ['3@number', '4@port'])], [42, '  }', o(2, '@one+750')], [43, '}', o(2, '@one+800')]]);
    [0, 1, 2].forEach(function (i) {
      s += H.ghost(RX, y(i), RW, 116, '', o(2, L(2, '@copies', 0) + i * 160)) + t.txt(RX + RW / 2, y(i) + 67, 'A copy', o(2, L(2, '@copies', 0) + i * 160, [], '3@' + ['zero', 'one', 'two'][i]), { a: 'middle', c: 'k' });
      s += part('<rect class="hl" x="' + (RX + 12) + '" y="' + (y(i) + 16) + '" width="84" height="84" rx="20"/><g class="own"><rect x="' + (RX + 18) + '" y="' + (y(i) + 22) + '" width="72" height="72" rx="17" fill="' + k.twoTone('#2F6FD8') + '"/></g><text x="' + (RX + 54) + '" y="' + (y(i) + 73) + '" text-anchor="middle" style="font-size:42px;font-weight:700;fill:#fff">' + i + '</text>', KP(o(3, L(3, ['@zero', '@one', '@two'][i], 0), ['3@number'])));
      s += part(text(RX + 112, y(i) + 45, 'Port', { c: 'k' }) + mono(RX + 180, y(i) + 46, String(H.PORT[i]), 28, { b: 700 }), KP(o(4, L(4, '@port', 0) + i * 220))) + part(text(RX + 112, y(i) + 91, 'City', { c: 'k' }) + text(RX + 180, y(i) + 92, H.CITY[i], { s: 'font-size:28px;font-weight:700' }), KP(o(5, L(5, '@city', 0) + i * 220)));
    });
    s += H.box(96, 512, W, 128, text(120, 550, 'The length of the list', B), o(2, '@length', [])) + c.map(function (q, i) { return H.item(120 + i * 164, 570, '"' + q + '"', o(2, L(2, '@list', 0) + i * 100, ['5@' + (i ? 'text' : 'text')]), { w: 152, h: 50, z: 22 }); }).join('') + part(mono(700, 610, '= 3', 44, { a: 'middle', b: 700, c: '#1D4FA3' }), KP(o(2, '@three')));
    s += H.box(RX, 512, RW, 128, k.known('settings', RX + 52, 576, 60) + text(RX + 96, 550, 'The environment', B) + mono(RX + 96, 584, 'CITY=berlin', 22, { b: 700 }) + text(RX + 96, 618, 'read at the start', { c: 'k' }), o(6, '@environment', ['6@settings', '6@starts']));
    return { s: s, dy: 0 };
  };
})();
