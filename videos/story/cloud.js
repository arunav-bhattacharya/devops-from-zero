/* The map of a small network in the cloud: region, two zones, the private network (VPC), four subnets, the internet gateway, the load balancer, the NAT gateways, two copies of the app, the database and its standby.
   Each thing has one place that never changes (k.CLOUD). Zone a is at the left, zone b is the same picture in a mirror. For the films d12, d13, d14, d35. It needs camera.js and known.js.

     s += k.cloudMap('v14', { region: 1, zones: 1, vpc: 1, igw: 1, lb: { on: 2, wait: '@load' } }, { cam: 1, more: '...' })
        a thing that is not in the list is not drawn. 1 = it is there from the start; an object = the options of part() (on, off, wait, now); a list of objects = the same thing two times, for a thing that goes and comes back.
        lb, nat, app, pub, priv: the thing in the two zones. A letter behind it is one zone only: lba, lbb, nata, natb, appa, appb, puba, pubb, priva, privb
        o.app: the name on the containers. o.net: the name of the region. o.bare: 1 = no names beside the NAT gateways. o.short: 1 = no blocks behind the names of the subnets.
        o.under, o.more: drawings below and above the things, in the picture (they move with the camera)
        ids for movements: id + 'cam' (k.cam), id + the name of the thing (k.fly, k.fade), for example v14app2
     Things: internet region zones vpc igw pub priv lb nat app app2 (a second copy in zone a) server (a server without a name) db (alone in zone a) sb (the standby, pale) sb1 (the standby in full colour) dbdead darka darkb
     k.cloudWay(name, o, colour)      an arrow of the map, for o.more: see WAYS. A name with ! at the end has no head
     k.CLOUD.way(name)                its path, for k.along
     id + 'all' is the full map (k.see, k.fade); id + 'cut' is the window of the picture: move it up with k.fly(id + 'cut', false, [[0, [0, -204], 1]]) when a terminal stands in the lower part
     k.cloudView                      the places of the camera: 'priv' (the private row at the top, the lower half is free), 'top' (the gateway and the public row at the top, the lower half is free) */
(function () {
  var k = KIT, t = k.work, part = k.part, text = k.text, KP = t.KP, T20 = 'font-size:20px;font-weight:600', NAVY = k.NAVY;
  k.known.add('power', 'Power', '#B0832A', '<path d="M1.600,-7.400 L-5.200,1.300 H-.6 L-1.600,7.400 L5.200,-1.700 H.6 Z" fill="#fff"/>');
  k.known.add('practice-desk', 'Practice Desk', '#2C7F92', '<rect x="-6" y="-7" width="12" height="14.500" rx="2.200" fill="#fff"/><rect x="-2.800" y="-8.400" width="5.600" height="3" rx="1.300" fill="#fff" stroke="@" stroke-width="1"/><path d="M0,-2.600 v6.400 M-3.200,.6 h6.400" stroke="@" stroke-width="2.100" stroke-linecap="round"/>');
  k.known.add('gateway', 'Internet gateway', '#5B55B0', '<path d="M-6.800,7 V-1 a6.800,6.800 0 0 1 13.600,0 V7" fill="none" stroke="#fff" stroke-width="1.900" stroke-linecap="round"/><path d="M0,7 V-2 M-3,1 L0,-2.200 L3,1" fill="none" stroke="#fff" stroke-width="1.900" stroke-linecap="round" stroke-linejoin="round"/>');
  k.known.add('nat', 'NAT gateway', '#6B7A35', '<path d="M-7,3.600 H3.500 M.8,.6 L4,3.600 L.8,6.600" fill="none" stroke="#fff" stroke-width="1.900" stroke-linecap="round" stroke-linejoin="round"/><path d="M7,-3.600 H-3 M-.4,-6.200 L-3.200,-3.600 L-.4,-1" fill="none" stroke="#fff" stroke-width="1.900" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="2.600 2.400"/>');
  var C = k.CLOUD = { region: [84, 156, 1112, 490], vpc: [96, 194, 1088, 442], za: [110, 246, 520, 380], zb: [650, 246, 520, 380], puba: [122, 276, 496, 128], pubb: [662, 276, 496, 128], priva: [122, 430, 496, 186], privb: [662, 430, 496, 186],
    internet: [640, 116], igw: [640, 194], lba: [178, 350], lbb: [1102, 350], nata: [578, 350], natb: [702, 350], appa: [136, 468, 176, 78], app2: [322, 468, 176, 78], appb: [968, 468, 176, 78], db: [560, 500], sb: [720, 500] };
  var nm = function (x, y, s, a, c) { return text(x, y, s, { a: a, s: T20 + (c ? ';fill:' + c : '') }); };
  // a frame: [x, y, w, h], its corner, fill ('none': the things behind it stay clear, also with the highlight), line, width of the line, dash
  var round = function (x, y, w, h, r) { return 'M' + (x + r) + ',' + y + ' h' + (w - 2 * r) + ' a' + r + ',' + r + ' 0 0 1 ' + r + ',' + r + ' v' + (h - 2 * r) + ' a' + r + ',' + r + ' 0 0 1 ' + -r + ',' + r + ' h' + (2 * r - w) + ' a' + r + ',' + r + ' 0 0 1 ' + -r + ',' + -r + ' v' + (2 * r - h) + ' a' + r + ',' + r + ' 0 0 1 ' + r + ',' + -r + ' Z'; };
  var frame = function (r, rx, fill, line, w, dash) { return '<path class="hl" fill-rule="evenodd" d="' + round(r[0] - 6, r[1] - 6, r[2] + 12, r[3] + 12, rx + 6) + ' ' + round(r[0], r[1], r[2], r[3], rx) + '"/><rect class="own" x="' + r[0] + '" y="' + r[1] + '" width="' + r[2] + '" height="' + r[3] + '" rx="' + rx + '" fill="' + fill + '" stroke="' + line + '" stroke-width="' + w + '"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>'; };
  // a tile with its blue place for the highlight; the name stands beside it (side 1 = right, -1 = left) or below it (0)
  var tile = function (n, p, z, name, side, o) { return '<rect class="hl" x="' + (p[0] - z / 2 - 6) + '" y="' + (p[1] - z / 2 - 6) + '" width="' + (z + 12) + '" height="' + (z + 12) + '" rx="' + (z * .24 + 6) + '"/>' + k.known(n, p[0], p[1], z, o) + (name ? side ? nm(p[0] + side * (z / 2 + 9), p[1] + 7, name, side > 0 ? 'start' : 'end') : nm(p[0], p[1] + z / 2 + 26, name, 'middle') : ''); };
  var BLOCK = { puba: '10.0.1.0/24', pubb: '10.0.2.0/24', priva: '10.0.11.0/24', privb: '10.0.12.0/24' }, NAME = { puba: 'public-a', pubb: 'public-b', priva: 'private-a', privb: 'private-b' };
  k.cloudTile = tile; k.cloudFrame = frame;
  var dark = function (r, s) { return '<g class="own"><rect x="' + r[0] + '" y="' + r[1] + '" width="' + r[2] + '" height="' + r[3] + '" rx="16" fill="#232C40" fill-opacity=".8"/><rect x="' + (r[0] + 12) + '" y="' + (r[1] + 2) + '" width="' + (r[2] - 24) + '" height="27" rx="9" fill="#232C40"/></g>' + k.known('power', r[0] + (r[0] > 600 ? 104 : 96), r[1] + 15, 22, { state: 'dead' }) + '<text class="onb" x="' + (r[0] + (r[0] > 600 ? 122 : 114)) + '" y="' + (r[1] + 22) + '" style="font-size:20px;font-weight:650;fill:#fff">' + s + '</text>'; };
  var ONE = {
    internet: function () { return tile('cloud', C.internet, 44, 'Internet', 1); },
    region: function (o) { return frame(C.region, 22, '#F7F9FD', '#A9B9D6', 1.8) + nm(108, 183, o.net || 'Region Frankfurt'); },
    zones: function () { return ['za', 'zb'].map(function (z, i) { var r = C[z], x = i ? 754 : 206; return frame(r, 16, '#EEF3FB', '#8DA3C4', 1.6, '8 7') + k.known('power', x, r[1] + 14, 21) + nm(x + 17, r[1] + 21, 'Zone ' + 'ab'[i]); }).join(''); },
    vpc: function () { return frame(C.vpc, 18, 'none', '#326CE5', 2.6) + k.known('network', 118, 212, 24) + nm(136, 219, 'VPC') + '<text class="mono" x="184" y="219" style="font-size:20px">10.0.0.0/16</text>'; },
    igw: function () { return tile('gateway', C.igw, 52) + nm(676, 183, 'Internet gateway'); },
    lba: function () { return tile('load-balancer', C.lba, 52, 'Load balancer', 1); }, lbb: function () { return tile('load-balancer', C.lbb, 52, 'Load balancer', -1); },
    nata: function (o) { return tile('nat', C.nata, 52, o.bare ? '' : 'NAT gateway', -1); }, natb: function (o) { return tile('nat', C.natb, 52, o.bare ? '' : 'NAT gateway', 1); },
    db: function () { return tile('database', C.db, 72, 'Database', 0); }, dbdead: function () { return tile('database', C.db, 72, 'Database', 0, { state: 'dead' }); },
    sb: function () { return tile('database', C.sb, 72, 'Standby', 0, { c: '#A9B4C8' }); }, sb1: function () { return tile('database', C.sb, 72, 'Database', 0); },
    darka: function () { return dark(C.za, 'Zone a: no power'); }, darkb: function () { return dark(C.zb, 'Zone b: no power'); }
  };
  ['puba', 'pubb', 'priva', 'privb'].forEach(function (n) { ONE[n] = function (o) { var r = C[n], b = /b$/.test(n), x = r[0] + (b ? 82 : 84), p = /^pub/.test(n), w = k.tw2(NAME[n], 20, 600); return frame(r, 12, p ? '#E2F2F6' : '#ECEAF8', p ? '#6FA9B8' : '#948EC6', 1.8) + nm(x, r[1] + 22, NAME[n]) + (o.short ? '' : '<text class="mono" x="' + (x + w + 12) + '" y="' + (r[1] + 22) + '" style="font-size:20px">' + BLOCK[n] + '</text>'); }; });
  ['appa', 'app2', 'appb'].forEach(function (n) { ONE[n] = function (o) { var r = C[n]; return '<rect class="hl" x="' + (r[0] - 6) + '" y="' + (r[1] - 6) + '" width="' + (r[2] + 12) + '" height="' + (r[3] + 12) + '" rx="14"/>' + k.crate(r[0], r[1], r[2], r[3], o.app || 'Practice Desk', { fs: 20 }); }; });
  ['servera', 'serverb'].forEach(function (n) { ONE[n] = function () { var r = C[n === 'servera' ? 'appa' : 'appb']; return '<rect class="hl" x="' + (r[0] - 6) + '" y="' + (r[1] - 6) + '" width="' + (r[2] + 12) + '" height="' + (r[3] + 12) + '" rx="20"/><g transform="translate(' + r[0] + ' ' + r[1] + ')">' + k.rack(r[2], r[3], '', 'Server').replace(/<circle[^>]*r="2\.500"[^>]*\/>/g, '') + '</g>'; }; });
  var ORDER = ['internet', 'region', 'zones', 'vpc', 'puba', 'pubb', 'priva', 'privb', '-', 'igw', 'lba', 'lbb', 'nata', 'natb', 'servera', 'serverb', 'appa', 'app2', 'appb', 'db', 'dbdead', 'sb', 'sb1', 'darka', 'darkb'], TWO = { pub: 1, priv: 1, lb: 1, nat: 1, app: 1, server: 1 };
  k.cloudMap = function (id, things, o) {
    o = o || {}; var T = {}, s = ''; Object.keys(things).forEach(function (n) { if (TWO[n]) { T[n + 'a'] = things[n]; T[n + 'b'] = things[n]; } }); Object.keys(things).forEach(function (n) { if (!TWO[n]) { if (!ONE[n]) throw new Error('no thing with this name on the map: ' + n); T[n] = things[n]; } });
    ORDER.forEach(function (n) { if (n === '-') { s += o.under || ''; return; } if (!T[n]) return; [].concat(T[n]).forEach(function (q, i) { s += part('<g id="' + id + n + (i || '') + '">' + ONE[n](o) + '</g>', KP(q === 1 ? { on: 0 } : q)); }); });
    return '<defs><clipPath id="' + id + 'top"><rect x="76" y="86" width="1128" height="568"/></clipPath><clipPath id="' + id + 'clip"><rect id="' + id + 'cut" x="76" y="86" width="1128" height="568"/></clipPath></defs><g id="' + id + 'all"><g clip-path="url(#' + id + 'top)"><g clip-path="url(#' + id + 'clip)"><g id="' + id + 'cam">' + s + (o.more || '') + '</g></g></g></g>';
  };
  // the arrows of the map: [path, tip, angle of the head]. The path ends 12 before the tip
  var WAYS = {
    in0: ['M640,141 V152', [640, 164], 90],                                       // the internet to the gateway
    out0: ['M640,166 V152', [640, 140], -90],
    ina: ['M626,224 V231 H178 V306', [178, 318], 90], inb: ['M654,224 V231 H1102 V306', [1102, 318], 90],          // the gateway to the load balancer
    appa: ['M178,380 V450', [178, 462], 90], appb: ['M1102,380 V450', [1102, 462], 90],                          // the load balancer to the app
    dba: ['M318,507 H504', [516, 507], 0], dbb: ['M1056,462 V417 H560 V446', [560, 458], 90],                      // the app to the database in zone a
    copy: ['M600,500 H668', [680, 500], 0],                                      // the database to its standby
    sba: ['M156,462 V417 H720 V446', [720, 458], 90], sbb: ['M962,507 H776', [764, 507], 180],                     // the app to the standby, after the loss
    nata: ['M156,462 V417 H578 V392', [578, 380], -90], natb: ['M1124,462 V417 H702 V392', [702, 380], -90],       // a private server to its NAT gateway
    natshare: ['M1124,462 V417 H578 V392', [578, 380], -90],                      // the server of zone b to the NAT gateway of zone a
    outa: ['M578,320 V241 H634 V236', [634, 224], -90], outb: ['M702,320 V241 H646 V236', [646, 224], -90]         // a NAT gateway to the internet gateway
  };
  C.ways = WAYS; C.way = function (n) { return WAYS[n][0]; };
  k.cloudWay = function (n, o, c, f) { var bare = /!$/.test(n), w = WAYS[n.replace('!', '')]; return bare ? part('<path class="own" d="' + w[0] + '" fill="none" stroke="' + (c || NAVY) + '" stroke-width="3" stroke-linejoin="round"/>', KP(o)) : t.ar(w[0], w[1], o, c || NAVY, Object.assign({ a: w[2], w: 3 }, f)); };
  k.cloudView = { priv: [[84, 417, 1112, 212], [84, 92, 1112, 212]], top: [[84, 156, 1112, 248], [84, 92, 1112, 248]] };
  // the free addresses of a subnet, on its lower edge, as long as nothing stands in it: k.cloudFree('puba', { on: 0, off: 3 })
  k.cloudFree = function (n, o) { var r = C[n]; return part(text(r[0] + (/b$/.test(n) ? 82 : 84), r[1] + r[3] - 9, '251 addresses free', { c: 'k', s: 'font-size:20px' }), KP(Object.assign({ now: [] }, o))); };
  // a ring with a lock around a thing, and its rule on a label: [x, y, w, h] the middle of the label; at: the corner of the lock, 'tr' = top right, 'bl' = bottom left
  k.cloudLock = function (r, s, cx, cy, o, o2, at) { at = at || 'tr'; var w = k.tw2(s, 20, 650) + 28; return part('<g class="own"><rect x="' + r[0] + '" y="' + r[1] + '" width="' + r[2] + '" height="' + r[3] + '" rx="20" fill="none" stroke="#3F8F5F" stroke-width="3.600"/></g>' + k.known('firewall', r[0] + (/r/.test(at) ? r[2] - 5 : 5), r[1] + (/b/.test(at) ? r[3] - 3 : 3), 30, { c: '#3F8F5F' }), KP(o)) + part('<g class="own"><rect x="' + (cx - w / 2) + '" y="' + (cy - 15) + '" width="' + w + '" height="30" rx="15" fill="#E0F0E5" stroke="#3F8F5F" stroke-width="1.600"/></g>' + text(cx, cy + 7, s, { a: 'middle', s: 'font-size:20px;font-weight:650' }), KP(o2 || o)); };
})();
