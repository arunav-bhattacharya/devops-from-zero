/* Steps 11 to 14: the plan, the apply, the state, the same command again. The three things stand at their places below the terminal (parts-terraform.js).
   All lines of the terminals are from redo/brief/runs/d31/film.log and ps.log. */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, text = k.text, L = k.when, KP = t.KP, B = t.B, NAVY = k.NAVY, C = k.COL, D = k.tokd, TF = k.TF, E = 'cubic-bezier(.45,0,.2,1)';
  var each = function (n, f) { var go = {}, i; for (i = 0; i <= n; i++) (function (j) { go[j] = function (mv) { f(j, mv); }; })(i); return go; };
  var ID = k.TFID = ['2b9a62a62049', '96df932c2aae', '4762960a3816'];
  var LN = k.TFLN = { head: D.k('resource') + ' ' + D.s('"docker_container"'), name: 'name = ' + D.s('"tea-shop"'), p90: 'external = ' + D.n('8090'), p91: 'external = ' + D.n('8091'), page: 'content = ' + D.s('"The Teashop..."'), re: 'restart = ' + D.s('"unless-stopped"') };
  // the file as it stands from step 11 on: the name, the port, the page
  k.tfThree = function (o, now) { now = now || {}; return k.tfFile(Object.assign({}, o, { now: now.file || [] })) + k.tfLine(0, LN.name, Object.assign({}, o, { now: now.name || [] })) + k.tfLine(1, LN.p90, Object.assign({}, o, { now: now.port || [] }, now.portOff ? { off: now.portOff } : {})) + k.tfLine(2, LN.page, Object.assign({}, o, { now: now.page || [] })); };

  // step 11: the plan is a list, and nothing is built
  S[11] = function () {
    k.dir = 'teashop'; var s = '', o = function (w, now, on) { return { on: on || 1, wait: w, now: now || [] }; }, ls = L(1, '@list', 0), P = k.tfPlan;
    s += k.tfTerm({ on: 0, now: [] }) + k.tfType('c11', 0, '$ terraform plan', { on: 1, wait: 0 }, L(1, '@types', 0), 46);
    s += k.tfOut(1, '# docker_container.shop will be created', o(ls, ['2@container']));
    [['+', ' name     = "tea-shop"', ['3@name']], ['+', ' external = 8090', ['3@name']], ['+', ' restart  = "no"', ['3@restart']], ['+', ' id       = (known after apply)', ['4@known']]].forEach(function (q, i) { s += k.tfOut(2 + i, '  ' + P(q[0], q[1]), o(ls + 180 * (i + 1), q[2].concat(['2@plus']))); });
    s += k.tfOut(6, '# docker_image.nginx will be created', o(ls + 900, ['2@image'])) + k.tfOut(7, 'Plan: <tspan font-weight="700">2 to add, 0 to change, 0 to destroy.</tspan>', o(ls + 1080, ['5@last']));
    s += k.tfSign(TF.CX + TF.CW / 2, 208, '+', { on: 2, off: 5, wait: '@plus', now: ['2@plus'] }, 104, 'New: it will come') + t.txt(TF.CX + TF.CW / 2, 352, 'Shorter than the real list', { on: 1, off: 5, wait: '@list' }, { a: 'middle', c: 'k', s: 'font-size:20px' });
    s += k.tfCount([2, 0, 0], { on: 5, wait: '@last' }, [['5@two'], ['5@zero'], ['5@zero#2']]);
    s += k.tfThree({ on: 0 }, { file: ['3@settings'], name: ['3@name'], port: ['3@name'] });
    s += k.tfState({ on: 0, now: [] }) + t.txt(TF.X[1] + TF.W / 2, TF.Y + 140, 'Nothing is written yet', { on: 0 }, { a: 'middle', c: 'k' });
    s += k.tfReal({ on: 0, now: ['2@container', '6@docker'] }) + k.tfGhost({ on: 0, now: [] }, 'Empty') + t.tag('Read, not built', TF.X[2] + TF.W / 2, TF.Y + 204, { on: 6, wait: '@reads', now: ['6@reads'] });
    return k.typed({ s: s, dy: 0 }, 6);
  };

  // step 12: yes, the image, the container, and curl
  S[12] = function () {
    k.dir = 'teashop'; var s = '', a = { off: 4 };
    var o = function (on, w, now, off) { return { on: on, wait: w, now: now || [], off: off }; };
    s += k.tfTerm({ on: 0, now: [] }) + k.tfType('c12', 0, '$ terraform apply', { on: 1, off: '4@she', wait: 0 }, L(1, '@types', 0), 46);
    s += k.tfOut(1, 'Plan: 2 to add, 0 to change, 0 to destroy.', o(1, '@shows', ['1@list'], '4@she')) + k.tfOut(3, '  Enter a value: ', o(2, '@stops', ['2@waits'], '3@types')) + k.tfOut(3, '  Enter a value: <tspan font-weight="700" fill="#6FD38F">yes</tspan>', o(3, '@types', ['3@yes'], '4@she'));
    s += k.tfOut(4, 'docker_image.nginx: Creation complete after 0s', o(3, '@image', ['3@image'], '4@she')) + k.tfOut(5, 'docker_container.shop: Creation complete after 1s', o(3, '@container', ['3@container'], '4@she')) + k.tfOut(6, 'Apply complete! Resources: 2 added, 0 changed, 0 destroyed.', o(3, '@second', ['4@two'], '4@she'));
    s += k.tfOut(0, '$ curl localhost:8090', o(4, '@asks', ['4@port'])) + k.tfOut(1, 'The Teashop is open', o(5, '@answer', ['5@open'])) + t.ok(TF.TX + 24 + 19 * 12 + 32, TF.TY(1), o(5, '@open'));
    // the question of Terraform, then the page of the shop
    s += k.tfCount([2, 0, 0], { on: 1, off: '4@but', wait: '@list' }, [['3@image', '3@container'], [], []]);
    s += t.win(TF.CX, 254, TF.CW, 134, 'localhost:8090', 'browser', { on: 5, wait: '@text', now: ['5@teashop'] }) + t.txt(TF.CX + 22, 332, 'The Teashop', { on: 5, wait: '@text' }, { s: 'font-size:26px;font-weight:700' }) + t.txt(TF.CX + 22, 366, 'is open', { on: 5, wait: '@text' }, { s: 'font-size:26px;font-weight:700' }) + t.ok(TF.CX + 238, 350, { on: 5, wait: '@open' });
    s += t.who('Rosa', TF.CX + 70, 180, 1.1, { on: 4, wait: '@but', now: ['4@she'] }, {}, 0) + t.txt(TF.CX + 134, 150, 'Is it really', { on: 4, wait: '@but' }, { s: 'font-weight:650' }) + t.txt(TF.CX + 134, 182, 'open?', { on: 4, wait: '@but' }, { s: 'font-weight:650' });
    s += k.tfThree({ on: 0 }, { page: ['5@text'], port: ['4@port'] }) + k.tfState({ on: 0, now: [] }) + t.txt(TF.X[1] + TF.W / 2, TF.Y + 140, 'Nothing is written yet', { on: 0, off: '3@image' }, { a: 'middle', c: 'k' }) + k.tfNote(1, 'docker_image.nginx', '9ccac550fb08', o(3, '@image')) + k.tfNote(0, 'docker_container.shop', ID[0], o(3, '@second'));
    s += k.tfReal({ on: 0, now: ['3@image'] }) + k.tfImage(o(3, '@image', ['3@image'])) + k.tfGhost({ on: 0, off: '3@container', now: [] }, 'Empty') + k.tfBox('tea-shop', ID[0], o(3, '@container', ['3@container', '4@shop'])) + k.tfTag(0, 'port 8090', o(3, '@container+300', ['4@port'])) + k.tfTag(1, 'restart: no', o(3, '@container+300'));
    return k.typed({ s: s, dy: 0 }, 5);
  };

  // step 13: the notebook
  S[13] = function () {
    k.dir = 'teashop'; var s = '', X = TF.X[1], o = function (on, w, now, off) { return { on: on, wait: w, now: now || [], off: off }; };
    // the folder, then the terminal
    s += k.folder(96, 100, 480, 280, 'teashop', { on: 0, off: 4, now: ['1@folder'] }) + k.file(120, 164, 'main.tf', { on: 0, off: 4, now: [] }).s + k.file(330, 164, '.terraform', { on: 0, off: 4, now: [] }, { icon: 'package' }).s + k.file(120, 230, '.terraform.lock.hcl', { on: 0, off: 4, now: [] }, { icon: 'key' }).s + k.file(120, 296, 'terraform.tfstate', o(1, '@file', ['1@file', '1@state'], 4), { icon: 'document' }).s;
    s += t.ar('M384,322 H640 V' + (TF.Y - 26), [640, TF.Y - 12], o(2, '@notebook', [], 4), NAVY, { a: 90 });
    s += k.duo(660, 124, 524, 'The state', 'The notebook of Terraform', o(1, '@state', ['1@state', '2@notebook'], 4), C.BLUE[1], {}, o(2, '@notebook', [], 4));
    s += k.duo(660, 246, 524, 'Two things together', 'The name in the file, and the real id', o(2, '@keeps', ['2@name', '2@real'], 4), C.BLUE[1], {}, o(2, '@name', [], 4));
    s += k.tfTerm({ on: 4, now: [], wait: 0 }, 150) + k.tfOut(0, '$ docker ps', o(4, '@looks', ['4@docker'])) + k.tfOut(1, 'CONTAINER ID   IMAGE          PORTS                  NAMES', o(4, '@ps')) + k.tfOut(2, ID[0] + '   9ccac550fb08   0.0.0.0:8090->80/tcp   tea-shop', o(4, '@finds', ['4@same']));
    s += k.duo(96, 272, 800, 'The same id', 'In the notebook, and in Docker', o(4, '@same', ['4@same'], 5), C.OK[1]) + k.duo(96, 272, 800, 'Without the state', 'Which container belongs to the file? Terraform does not know', o(5, '@without', ['5@without']), '#C07F6E', {}, o(5, '@know'));
    // the password
    s += part('<rect class="hl" x="' + (TF.CX - 6) + '" y="96" width="' + (TF.CW + 12) + '" height="290" rx="20"/><rect class="sheet" x="' + TF.CX + '" y="102" width="' + TF.CW + '" height="278" rx="14"/>' + k.known('key', TF.CX + 44, 146, 46) + text(TF.CX + 78, 154, 'A password', B) + text(TF.CX + 22, 206, 'It stands there', { c: 'k' }) + text(TF.CX + 22, 236, 'as normal text', { c: 'k' }), KP(o(6, '@password', ['6@password']))) + part('<g opacity=".55">' + k.known('git', TF.CX + 60, 312, 66) + '</g><g class="own"><path d="M' + (TF.CX + 26) + ',346 L' + (TF.CX + 94) + ',278" stroke="#B4553F" stroke-width="7" stroke-linecap="round"/></g>' + text(TF.CX + 110, 306, 'Not into', { s: 'font-weight:650;fill:#8E4636' }) + text(TF.CX + 110, 336, 'Git', { s: 'font-weight:650;fill:#8E4636' }), KP(o(6, '@not', ['6@git'])));
    s += k.tfThree({ on: 0 }, { file: ['3@file'], name: [] }) + k.tfLine(3, '<tspan fill="#C3C8D2"># docker_container.shop</tspan>', o(3, '@container', ['3@shop'])) + k.tfReal({ on: 0, now: ['3@docker#2'] }) + k.tfImage({ on: 0, now: [] }) + k.tfBox('tea-shop', ID[0], { on: 0, now: ['3@long', '4@same'] }) + k.tfTag(0, 'port 8090', { on: 0, now: [] }) + k.tfTag(1, 'restart: no', { on: 0, now: [] });
    s += k.tfState({ on: 0, now: ['1@state', '2@notebook', '5@state', '6@state'] }) + k.tfNote(0, 'docker_container.shop', ID[0], { on: 0, now: ['2@name', '3@container', '4@same'] }) + k.tfNote(1, 'docker_image.nginx', '9ccac550fb08', { on: 0, now: [] });
    s += k.tfSame(0, 'ok', o(3, '@shop', [])) + k.tfSame(1, 'ok', o(4, '@same', []));
    return { s: s, dy: 0 };
  };

  // step 14: the same command again
  S[14] = function () {
    k.dir = 'teashop'; var s = '', o = function (on, w, now, off) { return { on: on, wait: w, now: now || [], off: off }; }, CX = TF.CX, CW = TF.CW;
    s += k.tfTerm({ on: 0, now: [] }, 150) + k.tfOut(0, k.idle(), o(0, 0, [], '1@runs')) + k.tfOut(0, '$ terraform apply', o(1, '@runs', ['1@apply', '4@run'])) + k.tfOut(1, 'docker_container.shop: Refreshing state... [id=' + ID[0] + '...]', o(2, '@takes', ['2@id'])) + k.tfOut(2, '<tspan font-weight="700" fill="#6FD38F">No changes.</tspan> Your infrastructure matches the configuration.', o(3, '@answer', ['3@no'])) + t.ok(TF.TX + 24 + 59 * 12 + 32, TF.TY(2), o(3, '@no'));
    s += k.duo(96, 272, 390, 'First, the state', 'It gives the id', o(2, '@takes', ['2@id'], 3), C.BLUE[1]) + k.duo(506, 272, 390, 'Then, Docker', 'It gives the real settings', o(2, '@asks', ['2@docker'], 3), C.BLUE[1]) + k.duo(96, 272, 800, 'All three agree', 'So there is nothing to do', o(3, '@agree', ['3@agree'], 4), C.OK[1], {}, o(3, '@no', [], 4));
    s += k.duo(96, 272, 390, 'Run it again', 'The result is the same', o(4, '@frequently', ['4@result'], 5), C.OK[1], {}, o(4, '@result', [], 5)) + k.duoI('terraform', 96, 272, 390, 'Terraform', 'Never comes by itself', o(5, '@terraform', ['5@terraform']), {}, o(5, '@never'));
    s += k.duo(506, 272, 390, 'It looks only', 'when you call it', o(5, '@looks', ['5@call']), C.BLUE[1], {}, o(5, '@when'));
    // the script of step 3
    s += part('<rect class="hl hbad" x="' + (CX - 6) + '" y="96" width="' + (CW + 12) + '" height="290" rx="20"/><rect class="sheet" x="' + CX + '" y="102" width="' + CW + '" height="278" rx="14"/>' + k.known('bash', CX + 46, 150, 50) + text(CX + 82, 158, 'The script', B) + text(CX + 22, 222, 'The second run:', { c: 'k' }) + '<g class="own"><rect x="' + (CX + 16) + '" y="242" width="' + (CW - 32) + '" height="44" rx="9" fill="#15171A"/><text class="mono" x="' + (CX + 28) + '" y="271" style="font-size:20px;fill:#F4A79A">already in use</text></g>' + k.xmark(CX + 38, 332) + text(CX + 62, 340, 'It failed', { c: 'badt' }), KP(o(1, '@script', ['1@failed'], 5)));
    s += t.pic('Figure', CX + 134, 330, 2.1, o(6, '@somebody', ['6@somebody']), { who: 'cu5', nr: 1 }) + t.txt(CX + 134, 368, 'Changes it by hand', o(6, '@hand'), { a: 'middle', c: 'badt' });
    s += k.tfThree({ on: 0 }, { file: ['3@file'] }) + k.tfState({ on: 0, now: ['2@state', '3@state'] }) + k.tfNote(0, 'docker_container.shop', ID[0], { on: 0, now: ['2@id'] }) + k.tfNote(1, 'docker_image.nginx', '9ccac550fb08', { on: 0, now: [] });
    s += k.tfReal({ on: 0, now: ['2@docker'] }) + k.tfImage({ on: 0, now: [] }) + k.tfBox('tea-shop', ID[0], { on: 0, now: ['2@settings', '3@container', '6@container'] }) + k.tfTag(0, 'port 8090', { on: 0, now: ['2@settings'] }) + k.tfTag(1, 'restart: no', { on: 0, off: '6@changes', now: ['2@settings'] }) + k.tfTag(1, 'restart: always', o(6, '@changes', ['6@hand']), 'bad');
    s += k.tfSame(0, 'look', o(2, '@takes', [], '3@agree')) + k.tfSame(1, 'look', o(2, '@asks', [], '3@agree')) + k.tfSame(0, 'ok', o(3, '@agree')) + k.tfSame(1, 'ok', { on: 3, off: '6@plan', wait: '@agree+400', now: [] }) + k.tfSame(1, 'bad', o(6, '@plan'));
    return { s: s, dy: 0 };
  };
})();
