/* Steps 11 to 14: the two short folders, init, the validation, and the plan that wants to destroy both things. Output: redo/brief/runs/d34/film.log. */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, text = k.text, L = k.when, KP = t.KP, B = t.B, NAVY = k.NAVY, D = k.tokd, H = k.h34, o = H.o, each = H.each, mono = H.mono, out = H.out, ln = H.ln, Q = H.Q, N0 = { on: 0, now: [] };

  S[11] = function () {
    var s = '', X = [96, 652], W = 532;
    ['test', 'prod'].forEach(function (q, i) { var x = X[i], op = { on: 0, now: ['1@folder', '2@' + (i ? 'production' : 'test')] };
      s += H.ed(x, 92, W, 382, 'envs/' + q + '/main.tf', op) + t.txt(x + W - 22, 124, '41 lines', { on: 0, now: [], off: '5@two' }, { a: 'end', s: 'font-size:21px;font-weight:600;fill:#C9CDD6' }) + t.txt(x + W - 22, 124, '21 lines', o(5, '@two', []), { a: 'end', s: 'font-size:21px;font-weight:700;fill:#6FD38F' });
      // the old lines, as grey bars
      s += part('<g class="own">' + Array.from({ length: 15 }, function (_, j) { return '<rect x="' + (x + 26 + [0, 18, 36, 18][j % 4]) + '" y="' + (158 + j * 20) + '" width="' + [210, 300, 250, 340, 120][(j * 3) % 5] + '" height="8" rx="4" fill="#4A4F5A"/>'; }).join('') + '</g>', KP({ on: 0, off: '3@provider', now: [] }));
      [[10, D.k('provider') + ' ' + Q('docker') + ' {}', '3@provider'], [12, D.k('module') + ' ' + Q('mailer') + ' {', '3@module'], [13, '  source = ' + Q('../../modules/mailer'), '3@source'], [15, '  env  = ' + Q(q), i ? '4@prod' : '4@test#2', '5@two'], [16, '  port = ' + D.n(i ? '8202' : '8201'), i ? '4@production' : '4@test', '5@differ'], [17, '}', '3@module'], [19, D.k('output') + ' ' + Q('address') + ' {', '5@passes'], [20, '  value = module.mailer.address', '5@address'], [21, '}', '5@passes']].forEach(function (r, j) { s += ln(j, r[0], r[1], o(+r[2][0], r[2].slice(1), [r[2]].concat(r[3] ? [r[3]] : []))); });
      s += t.ok(x + W - 32, 262, o(5, '@differ', [])) + t.ok(x + W - 32, 294, o(5, '@differ', []));
      s += H.nb(x, 502, 330, 138, q === 'test' ? 'State of test' : 'State of production', o(6, '@state', [i ? '6@production' : '6@test'])) + H.row(x, 584, 330, 'docker_container.mail', o(6, '@state')) + H.row(x, 618, 330, 'id ' + H.ID[q], o(6, '@state'), { b: 500 });
      s += H.box(x, 498, W, 142, k.known('folder34', x + 70, 569, 76) + H.big(x + 128, 562, 'A root module', 32, 700) + text(x + 128, 602, 'Terraform runs here for ' + (i ? 'production' : 'test'), { s: 'font-size:23px' }), o(1, '@root', ['1@root'], '6@each'));
    });
    s += H.box(446, 502, 182, 138, k.known('terraform', 537, 552, 62) + H.mid(537, 620, 'plan for test', 24, 650), o(6, '@plan', ['6@plan'])) + part('<g class="own"><path d="M640,494 V646" stroke="#3F8F5F" stroke-width="6" stroke-linecap="round" stroke-dasharray="1 13"/></g>', KP(o(6, '@never'))) + H.box(1002, 502, 182, 138, k.known('lock34', 1093, 552, 62) + H.mid(1093, 620, 'not touched', 24, 650, H.GOOD), o(6, '@never', ['6@touches']));
    return { s: s, dy: 0 };
  };

  S[12] = function () {
    var s = '', Y = 420; k.dir = 'mailer';
    s += H.term(96, 92, 1088, 300, N0) + out(0, '$ cd envs/test', o(1, '@goes', ['1@goes'], '4@types')); k.dir = 'test';
    s += out(1, '$ terraform plan', o(1, '@terraform', ['1@plan'], '4@types')) + out(3, H.RED('Error: Module not installed'), o(2, '@error', ['2@module'], '4@types'), 1) + out(4, 'This module is not yet installed. Run "terraform init" to install all modules', o(2, '@error+300', ['3@init'], '4@types')) + out(5, 'required by this configuration.', o(2, '@error+300', [], '4@types'));
    s += H.type('ty12', 0, '$ terraform init', o(4, '@types', ['4@types']), L(4, '@terraform', 0) - 100, 46) + out(1, 'Initializing modules...', o(4, '@finds')) + out(2, '- mailer in ../../modules/mailer', o(4, '@folder', ['4@folder'])) + out(4, H.OK('Terraform has been successfully initialized!'), o(4, '@writes'));
    // the way from one folder to the other one
    s += k.folder(96, Y, 340, 220, 'envs/test', { on: 0, now: ['1@folder', '3@terraform'] }) + k.file(120, Y + 66, 'main.tf', N0, { w: 292 }).s + part('<rect class="own" x="120" y="' + (Y + 134) + '" width="292" height="60" rx="10" fill="#191A1C"/><text class="mono ide" x="136" y="' + (Y + 171) + '">module "mailer" {</text>', Object.assign({ cls: 'code dark' }, { on: 0, now: ['3@block'] }));
    s += k.folder(844, Y, 340, 220, 'modules/mailer', { on: 0, now: ['2@module', '4@folder'] }) + part('<rect class="sheet" x="868" y="' + (Y + 58) + '" width="292" height="148" rx="11"/>' + ['mailer.pl', 'main.tf', 'outputs.tf', 'variables.tf'].map(function (q, i) { return k.known('source', 892, Y + 78 + i * 36, 27) + mono(916, Y + 85 + i * 36, q, 20); }).join(''), KP(N0));
    s += part('<g class="own"><path d="M456,' + (Y + 130) + ' H824" stroke="#B4553F" stroke-width="5" stroke-linecap="round" stroke-dasharray="2 13"/></g>', KP(o(2, '@installed', [], '4@finds'))) + t.no(640, Y + 130, o(2, '@installed', [], '4@finds')) + t.txt(640, Y + 96, 'no way yet', o(2, '@installed', [], '4@finds'), { a: 'middle', s: 'font-size:25px;font-weight:650;fill:#8E3A26' });
    s += t.ar('M456,' + (Y + 130) + ' H812', [828, Y + 130], o(4, '@finds'), '#3F8F5F', { w: 6 }) + part('<rect class="hl" x="504" y="' + (Y + 48) + '" width="272" height="58" rx="17"/><rect class="own" x="510" y="' + (Y + 54) + '" width="260" height="46" rx="12" fill="#E6F4EA" stroke="#3F8F5F" stroke-width="2"/>' + mono(640, Y + 84, '../../modules/mailer', 20, { a: 'middle', c: '#1F5B3E' }), KP(o(4, '@writes', ['4@path'])));
    return k.typed({ s: s, dy: 0 }, 4);
  };

  S[13] = function () {
    k.dir = 'test'; var s = '', RX = 470, RW = 714, LW = 354, VY = 92, TY = 384;
    s += H.ed(96, 92, LW, 214, 'envs/test/main.tf', { on: 0, now: ['1@word'] }) + ln(0, 12, D.k('module') + ' ' + Q('mailer') + ' {', N0) + ln(2, 15, '  env  = ' + Q('test'), { on: 0, now: ['1@one'], off: '3@changes' }) + ln(2, 15, '  env  = ' + Q('tset'), o(3, '@changes', ['3@letters', '4@env'], '6@writes'), 'bad') + ln(2, 15, '  env  = ' + Q('test'), o(6, '@writes', ['6@right']), 'add') + ln(3, 16, '  port = ' + D.n('8201'), N0);
    // what this word makes
    s += H.box(96, 322, LW, 324, '', N0) + t.txt(120, 362, 'The module makes', N0, { s: 'font-size:23px;font-weight:600' });
    var made = function (q, c, op) { return H.val(120, 382, 'mailer-' + q, op, c, { w: 200, h: 48, z: 23 }) + H.val(120, 446, 'db-' + q, op, c, { w: 200, h: 48, z: 23 }); };
    s += made('test', '', { on: 0, now: ['1@names', '1@database'], off: '3@changes' }) + made('tset', 'bad', o(3, '@changes', ['3@letters'], '6@writes')) + made('test', 'ok', o(6, '@writes', ['6@word']));
    s += H.db(120, 520, 306, 100, 'test', { on: 0, now: ['1@database'], off: '3@changes' }, { z: 24 }) + H.ghost(120, 520, 306, 100, 'No database db-tset', o(3, '@changes', [], '6@writes'), 1) + H.db(120, 520, 306, 100, 'test', o(6, '@writes'), { z: 24 });
    // the rule
    s += H.ed(RX, VY, RW, 274, 'modules/mailer/variables.tf', { on: 0, now: ['5@module'] }, 0, 29) + ln(0, 0, D.k('variable') + ' ' + Q('env') + ' {', N0) + ln(1, 0, '  type        = ' + D.f('string'), N0) + ln(2, 0, '}', { on: 0, now: [], off: '2@validation' }) + ln(6, 0, '}', o(2, '@validation'));
    [[5, '  validation {', '2@validation'], [6, '    condition     = ' + D.f('contains') + '([' + Q('test') + ', ' + Q('prod') + '], var.env)', '2@only'], [7, '    error_message = ' + Q('The env must be test or prod.'), '2@only'], [8, '  }', '2@validation']].forEach(function (q, i) { s += ln(2 + i, 0, q[1], o(2, q[2].slice(1), [q[2]].concat(q[0] === 6 ? ['5@rule'] : []))); });
    s += H.box(RX, TY, RW, 262, k.known('settings', RX + 100, TY + 131, 110) + H.big(RX + 186, TY + 100, 'One word decides', 38, 700) + text(RX + 186, TY + 148, 'the names and the database', { s: 'font-size:28px' }), { on: 0, now: ['1@decides'], off: '2@validation' }) + t.txt(RX + 186, TY + 212, 'A wrong word makes wrong names', o(1, '@wrong', [], '2@validation'), { s: 'font-size:28px;font-weight:700;fill:#8E3A26' }) + H.box(RX, TY, RW, 262, k.known('guardrail', RX + 100, TY + 131, 110) + H.big(RX + 186, TY + 100, 'A validation', 38, 700) + text(RX + 186, TY + 148, 'A rule for an input: only test or prod', { s: 'font-size:27px' }), o(2, '@validation', ['2@rule'], 3));
    s += H.term(RX, TY, RW, 262, o(3, 0, [], 6)) + out(0, '$ terraform plan', o(3, '@terraform', ['3@plan'], 6)) ;
    H.narrow(RW - 262); s += out(1, H.RED('Error: Invalid value for variable'), o(4, 0, [], 6), 1) + out(2, '  15:   env  = "tset"', o(4, 200, [], 6)) + out(3, '    │ var.env is ' + H.RED('"tset"'), o(4, 200, [], 6)) + out(5, H.RED('The env must be test or prod.'), o(4, '@must', ['4@test', '5@rule'], 6), 1);
    s += H.box(RX + 464, TY + 58, 232, 186, k.known('container', RX + 580, TY + 116, 70, { c: '#9AA5B8' }) + H.mid(RX + 580, TY + 184, 'Nothing', 26, 700, H.GOOD) + H.mid(RX + 580, TY + 216, 'is built', 26, 700, H.GOOD), o(4, '@nothing', ['4@nothing'], '5@folder')) + H.box(RX + 464, TY + 58, 232, 186, k.known('folder34', RX + 530, TY + 118, 60, { c: '#9A86C4' }) + k.known('folder34', RX + 630, TY + 118, 60, { c: '#5B8BE0' }) + H.mid(RX + 530, TY + 176, 'test', 24, 650) + H.mid(RX + 630, TY + 176, 'prod', 24, 650) + H.mid(RX + 580, TY + 220, 'one rule for both', 22, 600, H.GOOD), o(5, '@folder', ['5@folder'], 6));
    s += H.box(RX, TY, RW, 262, k.known('test', RX + 100, TY + 131, 110, { state: 'new' }) + H.big(RX + 186, TY + 118, 'env = "test"', 38, 700, H.GOOD) + text(RX + 186, TY + 166, 'The right word again', { s: 'font-size:28px' }), o(6, 0, ['6@right']));
    return { s: s, dy: 0 };
  };

  S[14] = function () {
    k.dir = 'test'; var s = '', Y = 416, Z = 334, c = '5@moved';
    s += H.term(96, 92, 1088, 304, { on: 0, now: [], off: '5@moved' }) + H.type('ty14', 0, '$ terraform plan', o(1, 0, ['1@types'], c), L(1, '@types', 0) + 100, 46);
    [['  # docker_container.mail will be destroyed', '@destroy', '1@destroy'], ['  # (because docker_container.mail is not in configuration)', '@destroy'], ['  # docker_image.mail will be destroyed', '@destroy+150', '1@image'], ['  # module.mailer.docker_container.mail will be created', '@add', '1@add'], ['  # module.mailer.docker_image.mail will be created', '@add', '1@add'], ['Plan: 2 to add, 0 to change, ' + H.RED('2 to destroy') + '.', '@add', '2@go']].forEach(function (q, i) { s += out(1 + i, q[0], o(1, L(1, '@add', 0) + i * 70, q[2] ? [q[2]] : [], c)); });
    s += H.term(96, 92, 1088, 226, o(5, '@moved')) + out(0, '$ terraform plan', o(5, '@moved', [], '6@plans')) + out(1, 'Plan: 2 to add, 0 to change, ' + H.RED('2 to destroy') + '.', o(5, '@moved', [], '6@plans'));
    s += out(0, '$ terraform plan', o(6, '@plans', ['6@plans'])) + out(1, '  # docker_container.mail has moved to module.mailer.docker_container.mail', o(6, '@plans+500')) + out(2, '  # docker_image.mail has moved to module.mailer.docker_image.mail', o(6, '@plans+500')) + out(4, H.OK('Plan: 0 to add, 0 to change, 0 to destroy.'), o(6, '@three', ['6@zeros']));
    // the container runs, so why?
    s += H.mail(96, Y, 500, 230, 'test', { on: 0, now: ['1@container', '2@container'], off: 3 }, { idn: H.ID.test, z: 34 }) + H.three(640, Y + 6, 544, [2, 0, 2], o(1, '@two', [], 3), [['1@add'], [], ['1@destroy']]) + t.txt(912, Y + 176, 'It runs, with the same settings', o(2, '@runs', ['2@same'], 3), { a: 'middle', s: 'font-size:27px;font-weight:650' }) + t.txt(912, Y + 214, 'Why must it go?', o(2, '@why', ['2@why'], 3), { a: 'middle', s: 'font-size:27px;font-weight:700;fill:#1D4FA3' });
    // two addresses
    var ad = function (y, h, a, b, op, op2) { return H.box(96, y, 1088, h, text(276, y + 38, a, { c: 'k', s: 'font-size:23px' }), op) + op2; };
    s += H.box(96, Y, 1088, 104, H.note(156, Y + 50, 1.05) + text(216, Y + 36, 'In the state', { c: 'k', s: 'font-size:22px' }) + mono(480, Y + 82, 'docker_container.mail', 32, { b: 700 }), o(3, 0, ['3@state', '3@address'], '5@moved')) + H.box(96, Y + 126, 1088, 104, k.known('source', 156, Y + 178, 62) + text(216, Y + 162, 'In the file', { c: 'k', s: 'font-size:22px' }) + mono(480, Y + 208, 'docker_container.mail', 32, { b: 700 }), o(3, '@module', ['3@longer'], '5@moved')) + part('<rect class="hl" x="204" y="' + (Y + 174) + '" width="276" height="46" rx="9"/>' + mono(210, Y + 208, 'module.mailer.', 32, { b: 700, c: '#1D4FA3' }), KP(o(3, '@longer', ['4@words'], '5@moved')));
    s += part('<g class="own"><circle cx="1080" cy="' + (Y + 115) + '" r="38" fill="#fff"/><circle cx="1080" cy="' + (Y + 115) + '" r="33" fill="' + k.twoTone('#B4553F') + '"/><path d="M1064,' + (Y + 107) + ' h32 M1064,' + (Y + 123) + ' h32 M1090,' + (Y + 97) + ' l-20,36" stroke="#fff" stroke-width="5" stroke-linecap="round"/></g>', KP(o(4, '@another', [], '5@moved')));
    // the moved blocks
    s += H.ed(96, Z, 640, 312, 'envs/test/moved.tf', o(5, '@moved', ['5@moved']));
    var M = function (i, n, q, op) { return t.src(104, Z + 72 + i * 29, 624, n, q, op); };
    s += M(0, 1, D.k('moved') + ' {', o(6, '@image', ['6@image'])) + M(1, 2, '  from = docker_image.mail', o(6, '@image', ['6@image'])) + M(2, 3, '  to   = module.mailer.docker_image.mail', o(6, '@image', ['6@image'])) + M(3, 4, '}', o(6, '@image', ['6@image']));
    s += M(4.1, 6, D.k('moved') + ' {', o(5, '@block', [])) + M(5.1, 7, '  from = docker_container.mail', o(5, '@old', ['5@old', '6@container'])) + M(6.1, 8, '  to   = module.mailer.docker_container.mail', o(5, '@new', ['5@new', '6@container'])) + M(7.1, 9, '}', o(5, '@block', []));
    s += H.box(760, Z, 424, 312, H.mid(972, Z + 136, 'Old address = new address', 28, 700) + H.mid(972, Z + 188, 'It is the same thing', 26, 500), o(5, '@same', ['5@same'], '6@three')) + H.three(760, Z, 424, [0, 0, 0], o(6, '@three'), [['6@zeros'], ['6@zeros'], ['6@zeros']]) + H.box(760, Z + 132, 424, 180, H.mid(972, Z + 216, 'Only the address moves', 27, 700, H.GOOD) + H.mid(972, Z + 260, 'nothing is built, nothing goes', 22, 500), o(6, '@three'));
    return k.typed({ s: s, dy: 0 }, 6);
  };
})();
