/* Steps 8 to 10: the provider, the two resources in the file, and the two checks. The file is labs/teashop/main.tf; the output is from redo/brief/runs/d31/film.log. */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, label = k.label, text = k.text, L = k.when, KP = t.KP, B = t.B, NAVY = k.NAVY, C = k.COL, D = k.tokd, E = 'cubic-bezier(.45,0,.2,1)', T20 = 'font-size:20px;font-weight:600';
  var each = function (n, f) { var go = {}, i; for (i = 0; i <= n; i++) (function (j) { go[j] = function (mv) { f(j, mv); }; })(i); return go; };
  var o = function (on, w, now, off) { return { on: on, wait: w, now: now || [], off: off }; };
  var PLAIN = function (q) { return '<tspan style="font-feature-settings:\'calt\' 0,\'liga\' 0!important">' + q + '</tspan>'; };

  // step 8: three platforms, each with its provider; then the file and terraform init
  S[8] = function () {
    k.dir = 'teashop'; var s = '', d = '', X0 = 640, R = [['docker', 'Docker', '#1D63ED', '1@docker'], ['cloud', 'A cloud', 0, '1@cloud'], ['github', 'GitHub', 0, '1@platform']];
    // the picture is drawn at the right, 544 x 316; in sentences 1 and 2 it stands large in the middle
    d += part('<rect class="hl" x="' + (X0 - 4) + '" y="180" width="136" height="156" rx="20"/>' + k.known('terraform', X0 + 64, 242, 92) + text(X0 + 64, 320, 'Terraform', { a: 'middle', s: 'font-weight:650' }), KP({ on: 0, now: ['1@terraform', '2@terraform'] }));
    R.forEach(function (q, i) { var y = 152 + i * 106, first = i === 0;
      d += part('<path class="own" d="M' + (X0 + 128) + ',' + (y === 258 ? 258 : 258) + ' C' + (X0 + 168) + ',258 ' + (X0 + 150) + ',' + y + ' ' + (X0 + 196) + ',' + y + '" fill="none" stroke="' + (first ? '#2F6FD8' : '#A9B9D6') + '" stroke-width="3.4" stroke-linecap="round"' + (first ? '' : ' stroke-dasharray="7 8"') + '/>', KP(o(1, '@provider')));
      d += part('<rect class="hl" x="' + (X0 + 192) + '" y="' + (y - 40) + '" width="150" height="80" rx="18"/><g class="own"><rect x="' + (X0 + 200) + '" y="' + (y - 30) + '" width="122" height="60" rx="13" fill="' + (first ? '#DCE8FC' : '#F3F5F9') + '" stroke="' + (first ? '#3767B8' : '#A9B5CD') + '" stroke-width="2"/><path d="M' + (X0 + 322) + ',' + (y - 13) + ' h14 M' + (X0 + 322) + ',' + (y + 13) + ' h14" stroke="' + (first ? '#3767B8' : '#A9B5CD') + '" stroke-width="7" stroke-linecap="round"/></g>' + text(X0 + 261, y + 7.5, 'Provider', { a: 'middle', s: 'font-size:22px;font-weight:650' }), KP(o(1, '@provider', first ? ['1@provider', '2@provider', '3@docker'] : ['1@provider'])));
      d += part('<rect class="hl" x="' + (X0 + 348) + '" y="' + (y - 42) + '" width="196" height="84" rx="18"/>' + k.known(q[0], X0 + 392, y, 68) + text(X0 + 438, y + 9, q[1], { s: 'font-size:24px;font-weight:650' }), KP({ on: 0, now: i === 2 ? [] : [q[3]].concat(first ? ['2@platform'] : []) })); });
    s += '<g id="d8">' + d + '</g>' + t.tag('A small program that translates', 640, 624, o(2, '@small', ['2@translates'], 3));
    // the file
    var EX = 96, EW = 516, y = function (i) { return 166 + i * 31; }, F = ['terraform {', '  ' + D.k('required_providers') + ' {', '    docker = {', '      source  = ' + D.s('"kreuzwerker/docker"'), '      version = ' + D.s(PLAIN('"~&gt; 4.7"')), '    }', '  }', '}', '', D.k('provider') + ' ' + D.s('"docker"') + ' {}'];
    F[0] = D.k('terraform') + ' {';
    s += '<g id="f8">' + t.ide(EX, 92, EW, 366, 'main.tf', o(3, '@folder', ['3@file']), 'folder teashop') + F.map(function (q, i) { return t.src(EX + 10, y(i), EW - 20, i + 1, q, o(3, L(3, '@names', 0) - 500 + i * 60, i > 1 && i < 6 ? (i === 3 ? ['4@source'] : i === 4 ? ['4@version'] : []).concat(['3@provider']) : [])); }).join('') + '</g>';
    // the terminal
    s += t.term(96, 474, 780, 172, 'Terminal', o(5, 0));
    var ty = function (i) { return 534 + i * 28; }, c = function (i, q, op) { return t.cmd(108, ty(i), 756, q, op); };
    s += t.typ('c8', 108, ty(0), 756, '$ terraform init', o(5, 0), Math.max(600, L(5, '@types', 0)), 46) + c(1, 'Initializing provider plugins...', o(5, '@gets', [], '6@lock')) + c(2, '- Installing kreuzwerker/docker v4.7.0...', o(5, '@provider', ['5@provider'], '6@lock'));
    s += c(1, '- Installing kreuzwerker/docker v4.7.0...', o(6, '@lock')) + c(2, 'Terraform has created a lock file .terraform.lock.hcl', o(6, '@lock', ['6@lock'])) + c(3, '<tspan fill="#6FD38F">Terraform has been successfully initialized!</tspan>', o(6, '@version'));
    s += part('<rect class="hl" x="890" y="468" width="300" height="184" rx="20"/><rect class="sheet" x="896" y="474" width="288" height="172" rx="14"/>' + k.known('key', 938, 520, 52) + text(974, 529, 'The lock file', B) + '<text class="mono" x="1040" y="582" text-anchor="middle" style="font-size:36px;font-weight:700">4.7.0</text>' + text(1040, 632, 'The same for all', { a: 'middle', c: 'k' }), KP(o(6, '@lock', ['6@version', '6@same'])));
    s += part('<rect class="hl" x="890" y="468" width="300" height="184" rx="20"/><rect class="sheet" x="896" y="474" width="288" height="172" rx="14"/>' + k.known('cloud', 958, 546, 68) + k.known('laptop', 1122, 546, 68) + '<path class="own" d="M1004,546 H1066 m-12,-11 l13,11 l-13,11" fill="none" stroke="#2F6FD8" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>' + text(1040, 624, 'From the internet', { a: 'middle', c: 'k' }), KP(o(5, '@gets', ['5@internet'], '6@lock')));
    var A = [640 - 1.42 * (X0 + 272), 356 - 1.42 * 258], M = [0, 88]; return k.typed({ s: s, dy: 0, go: each(6, function (n, mv) {
      if (n === 5 && mv) k.fly('f8', mv, [[0, M, 1], [60, M, 1, E], [560, [0, 0], 1]]); else k.fly('f8', false, [[0, n < 5 ? M : [0, 0], 1]]);
      if (n === 3 && mv) { var u = Math.max(80, L(3, '@makes', 0) - 300); k.morph('d8', mv, [[0, A, 1.42, 1], [u, A, 1.42, 1, E], [u + 700, M, 1, 1]]); } else if (n === 5 && mv) k.morph('d8', mv, [[0, M, 1, 1], [60, M, 1, 1, E], [560, [0, 0], 1, 1]]); else k.morph('d8', false, [[0, n < 3 ? A : n < 5 ? M : [0, 0], n < 3 ? 1.42 : 1, 1]]); }) }, 6);
  };

  // step 9: the two blocks, and what they describe
  S[9] = function () {
    var s = '', X = 96, W = 660, y = function (i) { return 160 + i * 29; }, RX = 790, RW = 394;
    var F = [[12, D.k('resource') + ' ' + D.s('"docker_image"') + ' ' + D.s('"nginx"') + ' {', 0, ['3@block']], [13, '  name         = ' + D.s('"nginx:1.28"'), 0, ['3@image']], [14, '  keep_locally = ' + D.k('true'), 0], [15, '}', 0], [17, D.k('resource') + ' ' + D.s('"docker_container"') + ' ' + D.s('"shop"') + ' {', 1, ['4@block']], [18, '  name  = ' + D.s('"tea-shop"'), 1, ['4@name']], [19, '  image = docker_image.nginx.image_id', 1, ['5@image', '5@block']], [21, '  ' + D.k('ports') + ' {', 1], [22, '    internal = ' + D.n('80'), 1], [23, '    external = ' + D.n('8090'), 1, ['6@port']], [24, '  }', 1], [26, '  ' + D.k('upload') + ' {', 1], [27, '    file    = ' + D.s('"/usr/share/nginx/html/index.html"'), 1], [28, '    content = ' + D.s('"The Teashop is open\\n"'), 1, ['6@text']], [29, '  }', 1], [30, '}', 1]];
    s += t.ide(X, 92, W, 200, 'main.tf', { on: 3, off: 4, wait: 0, now: [] }, 'lines 12 to 15') + t.ide(X, 92, W, 550, 'main.tf', { on: 4, wait: 0, now: ['7@setup'] }, 'lines 12 to 30');
    F.forEach(function (q, i) { s += t.src(X + 10, y(i), W - 20, q[0], q[1], q[2] ? { on: 4, wait: L(4, '@second', 0) + (i - 4) * 50, now: q[3] || [] } : { on: 3, wait: i * 60, now: q[3] || [] }); });
    // the two names
    var A = k.anatomy(204, 250, [['resource', 'A block', o(1, '@block', ['1@block'], 3), '#46536C', o(1, '@block', [], 3)], ['"docker_image"', 'The kind', o(1, '@names', ['1@names', '2@first', '2@kind'], 3), '#2F6FD8', o(2, '@kind', [], 3)], ['"nginx"', 'The name from Rosa', o(1, '@names', ['1@names', '2@second'], 3), '#3F8F5F', o(2, '@name#2', [], 3)]], { z: 42 });
    s += A.s + k.duo(330, 450, 620, 'A resource', 'One thing that must exist', o(1, '@resource', ['1@thing'], 3), C.BLUE[1], {}, o(1, '@thing', [], 3));
    // the image, the container as a plan
    s += part('<rect class="hl" x="' + (RX - 6) + '" y="96" width="' + (RW + 12) + '" height="122" rx="20"/><rect class="sheet" x="' + RX + '" y="102" width="' + RW + '" height="110" rx="14"/>' + k.known('image', RX + 62, 157, 72) + text(RX + 114, 149, 'nginx:1.28', { s: 'font-size:28px;font-weight:650' }) + text(RX + 114, 185, 'The packed web server', { c: 'k' }), KP(o(3, '@image', ['3@image', '5@image'])));
    s += t.ar('M' + (RX + RW / 2) + ',222 V268', [RX + RW / 2, 280], o(3, '@starts', ['5@first']), NAVY, { a: 90, w: 4 }) + t.txt(RX + RW / 2 + 22, 258, 'first', o(5, '@first'), { s: 'font-weight:650' });
    s += part('<rect class="hl" x="' + (RX - 6) + '" y="284" width="' + (RW + 12) + '" height="362" rx="22"/><rect class="own" x="' + RX + '" y="290" width="' + RW + '" height="350" rx="16" fill="#F8FAFE" stroke="#6E86AB" stroke-width="2.6" stroke-dasharray="11 9"/>' + k.known('container', RX + 44, 332, 48) + text(RX + 80, 341, 'A container, not built yet', { c: 'k' }), KP(o(3, '@container', ['3@container', '4@container'])));
    [['Name', 'tea-shop', '4@name', '4@shop', 0], ['Image', 'nginx:1.28', '5@its', '5@image', 1], ['Port', '8090', '6@port', '6@door', 2]].forEach(function (q, i) { var yy = 372 + i * 58; s += part('<rect class="hl" x="' + (RX + 12) + '" y="' + yy + '" width="' + (RW - 24) + '" height="52" rx="11"/>' + text(RX + 28, yy + 35, q[0], { c: 'k' }) + text(RX + RW - 28, yy + 36, q[1], { a: 'end', s: 'font-size:28px;font-weight:650' }), KP(o(+q[2][0], q[2].slice(1), [q[3]]))); });
    s += part('<rect class="hl" x="' + (RX + 12) + '" y="546" width="' + (RW - 24) + '" height="86" rx="14"/><rect class="own" x="' + (RX + 24) + '" y="556" width="' + (RW - 48) + '" height="66" rx="10" fill="#fff" stroke="#8DA3C4" stroke-width="1.6"/>' + k.known('browser', RX + 58, 589, 40) + text(RX + 90, 598, 'The Teashop is open', { s: 'font-size:25px;font-weight:650' }), KP(o(6, '@text', ['6@page'])));
    s += t.tag('30 lines: the full setup', X + W / 2, 618, o(7, '@thirty', ['7@thirty']));
    return { s: s, dy: 0 };
  };

  // step 10: fmt and validate
  S[10] = function () {
    k.dir = 'teashop'; var s = '', X = 96, W = 640, y = function (i) { return 158 + i * 34; }, c = function (i, q, op, bad) { return t.cmd(X + 12, y(i), W - 24, q, op, bad); }, EY = 344, ey = function (i) { return EY + 80 + i * 38; }, RX = 770, RW = 414;
    s += t.term(X, 92, W, 226, 'Terminal', { on: 0, now: [] }) + c(0, '$ terraform init', { on: 0, off: '2@terraform', now: [] }) + c(1, '<tspan fill="#6FD38F">Terraform has been successfully initialized!</tspan>', { on: 0, off: '2@terraform', now: [] }) + c(0, '$ terraform fmt', o(2, '@terraform', ['2@terraform'])) + c(1, 'main.tf', o(2, '@lines')) + c(3, '$ terraform validate', o(3, '@terraform', ['3@terraform'])) + c(4, '<tspan fill="#6FD38F" font-weight="700">Success!</tspan> The configuration is valid.', o(4, '@configuration', ['4@valid']));
    s += t.ide(X, EY, W, 296, 'main.tf', { on: 0, now: ['1@file', '2@lines', '3@file'] });
    var P = function (i, n, q, op, bad) { return t.src(X + 10, ey(i), W - 20, n, q, op, bad); };
    s += P(0, 21, '  ' + D.k('ports') + ' {', { on: 0 }) + P(1, 22, '    internal = ' + D.n('80'), { on: 0, off: '2@spaces' , now: [] }) + P(1, 22, '    internal = ' + D.n('80'), o(2, '@spaces', ['2@spaces'])) + P(2, 23, '    external= ' + D.n('8090'), { on: 0, off: '2@spaces', now: [] }) + P(2, 23, '    external = ' + D.n('8090'), o(2, '@spaces', ['2@spaces'], '3@wrong')) + P(2, 23, '    <tspan fill="#F4A79A">extern</tspan>   = ' + D.n('8090'), o(3, '@wrong', ['3@extern'], 4), 'bad') + P(2, 23, '    external = ' + D.n('8090'), o(4, 0, ['4@answer'])) + P(3, 24, '  }', { on: 0 });
    s += t.txt(X + 340, ey(4) + 14, 'Did you mean "external"?', o(3, '@external', [], 4), { a: 'middle', s: 'font-size:24px;font-weight:650;fill:#F4A79A' });
    // what each check does
    s += k.num(RX + 24, 116, 1, o(1, '@two')) + part('<text class="mono" x="' + (RX + 54) + '" y="124" style="font-size:26px;font-weight:700">fmt</text>', KP(o(1, '@two'))) + k.duo(RX, 146, RW, 'The lines in order', 'The same spaces for each person', o(2, '@puts', ['2@same']), C.BLUE[1], {}, o(2, '@same'));
    s += k.num(RX + 24, 284, 2, o(1, '@two+300')) + part('<text class="mono" x="' + (RX + 54) + '" y="292" style="font-size:26px;font-weight:700">validate</text>', KP(o(1, '@two+300'))) + k.duo(RX, 314, RW, 'Finds a wrong word', 'extern in place of external', o(3, '@finds', ['3@finds']), C.BLUE[1], {}, o(3, '@extern'));
    s += part('<rect class="hl" x="' + (RX - 6) + '" y="426" width="' + (RW + 12) + '" height="220" rx="20"/><rect class="sheet" x="' + RX + '" y="432" width="' + RW + '" height="208" rx="14"/>' + k.known('image', RX + 62, 490, 72) + '<text class="mono" x="' + (RX + 114) + '" y="500" style="font-size:28px;font-weight:700">nginx:1.28</text><text x="' + (RX + RW - 44) + '" y="512" text-anchor="middle" style="font-size:56px;font-weight:700;fill:#A03E28">?</text><path class="rule" d="M' + RX + ',546 H' + (RX + RW) + '"/>', KP(o(5, '@works', ['5@works']))) + part('<g opacity=".9">' + k.whale(RX + 54, 592, 60) + '</g>' + text(RX + 100, 586, 'validate does not', { s: 'font-weight:650;fill:#8E4636' }) + text(RX + 100, 618, 'ask Docker', { s: 'font-weight:650;fill:#8E4636' }), KP(o(5, '@check', ['5@docker'])));
    return { s: s, dy: 0 };
  };
})();
