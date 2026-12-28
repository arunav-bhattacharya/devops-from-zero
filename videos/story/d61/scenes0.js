/* Step 1, the opening in three parts: Ingrid at home, on the phone; the call with five teams and the alarms of four tools; and behind the scene a spider web in a window. Each drop is an alarm. One knot low in the web is torn: the database.
   At the title it is the same web: blue threads lead from the drops to this knot, and the knot is green. */
(function () {
  var k = KIT, S = k.S, t = k.studio, sc, OK = '#2F7D55';
  var panel = function (B, T) {
    var d = T.d, V = k.web(d, B.x + (B.w - 400) / 2, B.y + 98), lx = V.K[0], ly = V.K[1] + 34, tag = function (id, s, w, fill, c) { return T.g(id, T.svg(d.box(lx - w / 2, ly, w, 38, 8, fill, 1.4) + d.shape('M' + (lx - 8) + ' ' + (ly + 1) + 'l8 -8 8 8', fill, 1.4)) + T.row(lx - w / 2, ly, 38, s, 24, { b: 2, c: c, w: w, al: 'center' }), lx, ly); };
    return T.top('h0', '', '34 alarms, one web') + T.top('h1', '', 'The database is full', T.CLAY) + T.top('h2', '', 'All threads, one knot', OK)
      + T.svg(V.base) + T.g('bl', T.svg(V.blue)) + T.g('d0', T.svg(V.drops)) + T.g('d1', T.svg(V.dropsB)) + T.g('k0', T.svg(V.calm)) + T.g('k1', T.svg(V.torn)) + T.g('k2', T.svg(V.fixed), V.K[0], V.K[1]) + tag('l1', 'line 19', 104, '#F6D5CB', T.CLAY) + tag('l2', 'one cause', 132, '#CFE8DF', '#1F5B3E');
  };
  var TEAM = ['Web', 'Checkout', 'Payments', 'Mail', 'Database'], AL = ['Page is slow', 'Failed payments high', 'No email sent'];
  var body = function (b, T) {
    var x = b.x, y = b.y - 6, w = b.w;
    return T.call(b, 'Shop call', '', { at: ['20:00', '22:00'] }) + TEAM.map(function (q, i) { return T.line('t' + i, x, y + i * 45, w, q, '“Not us”', { h: 39 }); }).join('') + T.line('t5', x, y + 180, w, 'Database', 'Full', { h: 39, bad: 1 })
      + T.g('ah', T.t(x + 2, y + 231, '34 alarms', 22, { b: 2, c: T.CLAY })) + AL.map(function (q, i) { return T.line('a' + i, x, y + 264 + i * 43, w, q, '', { h: 37 }); }).join('');
  };
  sc = k.scr({ id: 'o61', open: 1, pair: 'cu11-phone', clean: 1, field: false, tag: 'Ingrid, on call', body: body, sad: [2, '@failed'], ray: [1, '@call'], three: [4, '@database'], off: [6, '@dynatrace'],
    cue: { got: ['34 alarms', [2, '@thirty']], want: ['One cause', [5, '@one']] }, panel: panel });
  sc.play('ct0', {}, [[4, '@two', { o: 0 }, 160]]); sc.play('ct1', { o: 0 }, [[4, '@two', { o: 1 }, 240, -160]]); sc.play('ckx', { o: 0 }, []);
  TEAM.forEach(function (q, i) { sc.play('t' + i, { in: 1 }, [[1, '@five', {}, 280, -i * 150]].concat(i === 4 ? [[4, '@takes', { o: 0 }, 160]] : [])); sc.play('t' + i + 'v', { o: 0 }, [[3, '@my', { o: 1 }, 220, -i * 300]]); }); sc.play('t5', { o: 0 }, [[4, '@takes', { o: 1 }, 240]]); sc.play('t5v', {}, []);
  sc.play('ah', { o: 0 }, [[2, '@thirty', { o: 1 }, 240]]); ['@slow', '@failed', '@missing'].forEach(function (w, i) { sc.play('a' + i, { in: 1 }, [[2, w]]); });
  sc.play('h0', {}, [[4, '@takes', { o: 0 }, 180]]); sc.play('h1', { o: 0 }, [[4, '@takes', { o: 1 }, 260, -180], [6, '@dynatrace', { o: 0 }, 180]]); sc.play('h2', { o: 0 }, [[6, '@joins', { o: 1 }, 260]]);
  sc.play('k0', {}, [[4, '@takes', { o: 0 }, 160]]); sc.play('k1', { o: 0 }, [[4, '@takes', { o: 1 }, 300], [6, '@joins', { o: 0 }, 200]]); sc.play('l1', { o: 0, s: .7 }, [[5, '@nineteen', { o: 1, s: 1 }, 300], [6, '@dynatrace', { o: 0 }, 180]]);
  sc.play('bl', { o: 0 }, [[6, '@joins', { o: 1 }, 700]]); sc.play('d0', {}, []); sc.play('d1', { o: 0 }, [[6, '@joins', { o: 1 }, 500]]);
  sc.play('k2', { o: 0, s: .4 }, [[6, '@one', { o: 1, s: 1 }, 320]]); sc.play('l2', { o: 0, s: .7 }, [[6, '@one', { o: 1, s: 1 }, 320, -160]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html.replace('>9:41<', '>&nbsp;<') + t.name(84, 86, ['Dynatrace'], ['It follows a map from many', 'alarms to one probable cause'], { on: 6, wait: '@dynatrace+800' }, '@joins', 104) + t.promise(92, 400, [['How the signals come in', '@signals'], ['How the map grows', '@map'], ['How you find the cause', '@cause']], 7) };
  };
})();
