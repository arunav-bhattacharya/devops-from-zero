/* Step 1, the opening in three parts: Ingrid at the counter of the post office with her inbox, and behind the scene a door with the name mail_host.
   Grace sticks the note mail-new on the door, but it slides under the old note, and everybody reads the old one. At the title only the new note hangs there, in green. */
(function () {
  var k = KIT, S = k.S, t = k.studio, sc, OK = '#2F7D55';
  var panel = function (B, T) {
    var d = T.d, x = B.x + 34, w = B.w - 68, y = B.y + 122, h = 474, nw = w - 92, nx = x + 46, ny = y + 122, nh = 128;
    var note = function (id, yy, s, fill, c, st) { return T.g(id, T.svg(T.box(nx, yy, nw, nh, 5, fill, 2, st) + d.disc(nx + nw / 2, yy + 17, 7, c, 0)) + T.row(nx, yy + 14, nh - 14, s, 42, { b: 2, c: c, w: nw, al: 'center' }), nx + nw / 2, yy + nh / 2); };
    return T.top('h0', '', 'The mail server address') + T.top('h1', '', 'The new note is below', T.CLAY) + T.top('h2', '', 'One name, one note', OK)
      + T.svg(d.shape('M' + (x - 18) + ' ' + (y + h) + 'V' + (y - 16) + 'H' + (x + w + 18) + 'V' + (y + h) + 'Z', d.c.blue, 1.6) + d.shape('M' + x + ' ' + (y + h) + 'V' + y + 'H' + (x + w) + 'V' + (y + h) + 'Z', d.c.mid, 1.6)
        + T.box(x + 26, y + 90, w - 52, 230, 4, '#CCDAF2', 1.1) + T.box(x + 26, y + 342, w - 52, 108, 4, '#CCDAF2', 1.1) + d.disc(x + w - 13, y + 331, 9, '#fff', 1.5) + d.line('M' + (x - 40) + ' ' + (y + h) + 'H' + (x + w + 40), 0, 2.6) + T.box(x + w / 2 - 92, y + 22, 184, 46, 6, d.c.deep, 0))
      + T.row(x + w / 2 - 92, y + 22, 46, 'mail_host', 26, { b: 2, c: '#fff', w: 184, al: 'center' })
      + T.g('ds', T.svg(T.dash(nx, ny, nw, nh, 5))) + note('nb', ny + 34, 'mail-new', '#D9E6FB', T.BLUE) + note('ng', ny + 34, 'mail-new', d.c.green, '#1F5B3E', d.c.ok)
      + note('oa', ny, 'mail-old', '#fff', T.INK) + note('ob', ny, 'mail-old', d.c.clay, T.CLAY, d.c.red) + T.g('cx', T.svg(T.cross(nx + nw, ny, 20)), nx + nw, ny)
      + T.g('ev', T.t(x + 26, y + 362, 'Everybody reads<br>the top note', 25, { b: 2, c: T.CLAY, w: w - 52, al: 'center' })) + T.g('gv', T.t(x + 26, y + 378, 'Everybody reads it', 25, { b: 2, c: OK, w: w - 52, al: 'center' }));
  };
  var body = function (b, T) {
    var x = b.x, y = b.y + 4, w = b.w;
    return T.t(x, y, 'Inbox', 30, { b: 2 }) + T.sum('bs', x, y + 48, w, 'Coat returned', '80 euros', {}) + T.line('b1', x, y + 158, w, 'Refund', 'waiting')
      + T.t(x, y + 228, 'New emails', 21, { b: 1 }) + T.g('nw', T.svg(T.dash(x, y + 260, w, 96, 12)) + T.row(x, y + 260, 96, 'Nothing new', 21, { c: T.MUT, w: w, al: 'center' })) + T.note('nt', x, y + 260, w, ['Missing:', 'the tracking number'], '') + T.note('nm', x, y + 260, w, ['No email with', 'the number'], 'bad');
  };
  sc = k.scr({ id: 'o1', open: 1, pair: 'cu11-post', clean: 1, tag: 'Ingrid, customer', app: 'Mail', field: false, sad: [3, '@no'], three: [4, '@grace'], off: [6, '@ansible'], ray: [1, '@setup'],
    cue: { want: ['Email with number', [2, '@tracking']], got: ['No email', [3, '@no']] }, panel: panel, body: body });
  sc.play('nw', {}, [[2, '@tracking', { o: 0 }, 160, 160]]); sc.play('nt', { in: 1 }, [[2, '@tracking'], [3, '@no', { o: 0 }, 160]]); sc.play('nm', { o: 0 }, [[3, '@no', { o: 1 }, 220, -160]]);
  sc.play('h0', {}, [[5, '@second', { o: 0 }, 180]]); sc.play('h1', { o: 0 }, [[5, '@second', { o: 1 }, 260, -180], [6, '@ansible', { o: 0 }, 180]]); sc.play('h2', { o: 0 }, [[6, '@ansible', { o: 1 }, 260, -200]]);
  // the new note comes from the right and slides under the old one
  sc.play('ds', { o: 0 }, [[6, '@ansible', { o: 1 }, 260, -160]]); sc.play('nb', { y: 160, o: 0 }, [[4, '@new', { o: 1 }, 200], [4, '@settings', { y: 0 }, 700], [6, '@strongest', { o: 0 }, 200]]); sc.play('ng', { o: 0 }, [[6, '@strongest', { o: 1 }, 240]]);
  sc.play('oa', {}, [[5, '@second', { o: 0 }, 220]]); sc.play('ob', { o: 0 }, [[5, '@second', { o: 1 }, 220], [6, '@ansible', { y: -60, o: 0 }, 320]]); sc.play('cx', { s: .4, o: 0 }, [[5, '@wins', { s: 1, o: 1 }, 280], [6, '@ansible', { o: 0 }, 160]]);
  sc.play('ev', { o: 0 }, [[5, '@wins', { o: 1 }, 240], [6, '@ansible', { o: 0 }, 160]]); sc.play('gv', { o: 0 }, [[6, '@strongest', { o: 1 }, 240, -200]]);
  // sentence 1: the setup tool says that all is well, and the number of emails
  var card = function () { var x = 440, y = 510, w = 404; return t.part(k.ink.svg('<rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="60" rx="13"/>' + k.tick(x + 32, y + 30) + k.text(x + 58, y + 38, 'The setup tool: all is well', { s: 'font-size:23px;font-weight:600' })), { on: 1, off: '4@grace', wait: '@all' }) + t.part(k.ink.svg('<rect class="sheet" x="' + x + '" y="' + (y + 70) + '" width="' + w + '" height="60" rx="13"/>' + k.xmark(x + 32, y + 100) + k.text(x + 58, y + 108, 'Emails since Tuesday: 0', { s: 'font-size:23px;font-weight:600;fill:#8E3A26' })), { on: 1, off: '4@grace', wait: '@no' }); };
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html + card() + t.name(84, 86, ['Ansible roles'], ['Two values for one name:', 'the strongest one wins'], { on: 6, wait: '@ansible+800' }, '@strongest', 84) + t.promise(92, 400, [['Which value wins', '@wins'], ['What a role is', '@role'], ['A secret password in Git', '@password']], 7) };
  };
})();
