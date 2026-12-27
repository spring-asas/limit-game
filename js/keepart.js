/* 받은 물건 그림. 물건마다 설명에 적힌 모습 그대로 그린다 (그림 글자를 쓰지 않는다).
   KART.draw(id, k, ctx) → { a: 앞에 보이는 그림, b: 뒤집었을 때 그림(있을 때만) }
   ctx = { me, me1, who, who1, bust: {src, w, h}, stand: src }  (me = 주인공 이름, who = 준 사람) */
(function () {
  'use strict';
  var HA = "LimitPen,'Nanum Pen Script',LimitHand,cursive", HB = "LimitHand,'Gaegu',LimitPen,cursive", PR = "LimitSerif,'Noto Serif KR',serif", PX = 'Galmuri11,monospace';   // 따옴표 안의 이름은 예전 index.html 을 쥐고 있는 브라우저를 위한 것
  var INK = '#2c3052', PEN = '#2d4fa0', RED = '#c93a4c', PENCIL = '#6a6a78', PAPER = '#f4eedd', EDGE = '#cfc5a8', LINE = '#b8c6e0';
  var uid = 0;
  function e(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function at(o) { var s = ''; for (var k in o) if (o[k] !== undefined && o[k] !== null) s += ' ' + k + '="' + o[k] + '"'; return s; }
  function T(x, y, s, z, o) {
    o = o || {};
    return '<text' + at({ x: x, y: y, 'font-family': o.f || HA, 'font-size': z, fill: o.c || INK, 'text-anchor': o.a, 'font-weight': o.w, transform: o.r ? 'rotate(' + o.r + ' ' + x + ' ' + y + ')' : null, opacity: o.o, 'letter-spacing': o.ls }) + '>' + e(s) + '</text>';
  }
  /* 이름: 길면 칸에 맞게 글씨를 줄인다 */
  function N(x, y, s, z, maxw, o) { var w = 0, i; s = String(s); for (i = 0; i < s.length; i++) w += s.charCodeAt(i) > 0x2e7f ? .64 : .44; if (w * z > maxw) z = Math.max(6, Math.floor(maxw / w * 10) / 10); return T(x, y, s, z, o); }
  function R(x, y, w, h, f, o) { o = o || {}; o.x = x; o.y = y; o.width = w; o.height = h; o.fill = f; return '<rect' + at(o) + '/>'; }
  function C(cx, cy, r, f, o) { o = o || {}; o.cx = cx; o.cy = cy; o.r = r; o.fill = f; return '<circle' + at(o) + '/>'; }
  function E(cx, cy, rx, ry, f, o) { o = o || {}; o.cx = cx; o.cy = cy; o.rx = rx; o.ry = ry; o.fill = f; return '<ellipse' + at(o) + '/>'; }
  function P(pts, f, o) { o = o || {}; o.points = pts; o.fill = f; return '<polygon' + at(o) + '/>'; }
  function D(d, f, o) { o = o || {}; o.d = d; o.fill = f || 'none'; return '<path' + at(o) + '/>'; }
  function L(x1, y1, x2, y2, c, w, o) { o = o || {}; o.x1 = x1; o.y1 = y1; o.x2 = x2; o.y2 = y2; o.stroke = c; o['stroke-width'] = w || 1; o['stroke-linecap'] = o['stroke-linecap'] || 'round'; return '<line' + at(o) + '/>'; }
  function G(tr, s) { return '<g transform="' + tr + '">' + s + '</g>'; }
  function rot(a, s, cx, cy) { return G('rotate(' + a + ' ' + (cx === undefined ? 100 : cx) + ' ' + (cy === undefined ? 75 : cy) + ')', s); }
  function shadow(cx, cy, rx, ry) { return E(cx, cy, rx, ry || 5, '#000', { opacity: .3 }); }
  function rng(seed) { var r = seed || 7; return function () { r = (r * 9301 + 49297) % 233280; return r / 233280; }; }
  /* 종이 한 장 */
  function sheet(x, y, w, h, o) {
    o = o || {};
    var s = R(x + 2, y + 3, w, h, '#000', { opacity: .28, rx: o.rx || 2 }) + R(x, y, w, h, o.f || PAPER, { rx: o.rx || 2, stroke: o.s || EDGE, 'stroke-width': 1 });
    if (o.rule) for (var yy = y + (o.top || o.rule + 6); yy < y + h - 4; yy += o.rule) s += L(x + 4, yy, x + w - 4, yy, o.lc || LINE, .7);
    if (o.margin) s += L(x + o.margin, y + 2, x + o.margin, y + h - 2, '#e3a0a8', .8);
    if (o.holes) for (var i = 0; i < o.holes; i++) s += C(x + 7, y + 14 + i * ((h - 28) / (o.holes - 1)), 2.4, '#1e1b47');
    return s;
  }
  /* 손글씨처럼 보이는 흘림 줄 (읽을 필요가 없는 자리에) */
  function scrib(x, y, w, c, seed, sw) {
    var d = '', px = x, rnd = rng(seed || 3);
    while (px < x + w - 4) {
      var len = 6 + rnd() * 12; if (px + len > x + w) len = x + w - px;
      var n = Math.max(1, Math.round(len / 3)); d += 'M' + px.toFixed(1) + ',' + y;
      for (var i = 0; i < n; i++) d += 'q1.5,' + (i % 2 ? 2.4 : -2.4) + ' 3,0';
      px += n * 3 + 3 + rnd() * 3;
    }
    return D(d, 'none', { stroke: c || INK, 'stroke-width': sw || .9, 'stroke-linecap': 'round', opacity: .8 });
  }
  /* 인쇄된 글줄 (회색 막대) */
  function bars(x, y, w, n, gap, c, seed) { var s = '', rnd = rng(seed || 5); for (var i = 0; i < n; i++) s += R(x, y + i * gap, w * (i === n - 1 ? .45 + rnd() * .3 : .86 + rnd() * .14), 2.2, c || '#9a9aa8', { rx: 1 }); return s; }
  /* 찢긴 가장자리 */
  function torn(x, y, w, up, seed) { var rnd = rng(seed || 11), p = [], n = Math.round(w / 6); for (var i = 0; i <= n; i++) p.push((x + w * i / n).toFixed(1) + ',' + (y + (rnd() * 5 - 2.5) * (i % 2 ? 1 : -1)).toFixed(1)); return p; }
  function stamp(cx, cy, r, s, z) { return G('rotate(-12 ' + cx + ' ' + cy + ')', C(cx, cy, r, 'none', { stroke: RED, 'stroke-width': 1.6, opacity: .85 }) + C(cx, cy, r - 2.6, 'none', { stroke: RED, 'stroke-width': .6, opacity: .7 }) + T(cx, cy + z * .36, s, z, { f: PR, c: RED, a: 'middle', w: 700, o: .88 })); }
  /* 인물 얼굴(표정 묶음 그림의 첫 칸)을 잘라 넣기 */
  function face(c, x, y, w, extra) {
    var b = c.bust; if (!b || !b.src) return '';
    return '<svg' + at({ x: x, y: y, width: w, height: (w * b.h / b.w).toFixed(1), viewBox: '0 0 ' + b.w + ' ' + b.h, preserveAspectRatio: 'xMinYMin slice', overflow: 'hidden' }) + '><image' + at({ href: b.src, width: b.w * 7, height: b.h }) + (extra || '') + '/></svg>';
  }
  /* 즉석사진 틀 */
  function polaroid(inner, o) {
    o = o || {};
    return R(50, 11, 104, 130, '#000', { opacity: .3, rx: 3 }) + R(48, 8, 104, 130, o.f || '#f6f3ea', { rx: 3, stroke: '#d8d2c0' }) +
      (inner === null ? '' : '<svg x="56" y="16" width="88" height="90" viewBox="0 0 88 90" overflow="hidden">' + inner + '</svg>' + R(56, 16, 88, 90, 'none', { stroke: '#1b1930', 'stroke-width': .6, opacity: .5 }));
  }
  /* 셔틀콕 (코르크 아래, 깃 위). skip = 빠진 깃 번호 */
  function shuttle(skip, big) {
    var s = '', n = 8, cw = big ? 24 : 18;
    for (var i = 0; i < n; i++) {
      if (i === skip) continue;
      var bx = 100 - cw + 4 + i * ((2 * cw - 8) / (n - 1)), tx = 48 + i * (104 / (n - 1)), ty = 26 + Math.pow(i - 3.5, 2) * 1.1, by = 104;
      var mx = bx + (tx - bx) * .42, my = by + (ty - by) * .42, dx = tx - bx, dy = ty - by, len = Math.sqrt(dx * dx + dy * dy), nx = -dy / len * 7, ny = dx / len * 7;
      s += L(bx, by, tx, ty, '#d8d2c0', 1.2) + D('M' + mx.toFixed(1) + ',' + my.toFixed(1) + ' Q' + (mx + nx + dx * .25).toFixed(1) + ',' + (my + ny + dy * .25).toFixed(1) + ' ' + (tx + nx * .9).toFixed(1) + ',' + (ty + ny * .9).toFixed(1) + ' Q' + (tx + dx * .06).toFixed(1) + ',' + (ty + dy * .06 - 3).toFixed(1) + ' ' + (tx - nx * .9).toFixed(1) + ',' + (ty - ny * .9).toFixed(1) + ' Q' + (mx - nx + dx * .25).toFixed(1) + ',' + (my - ny + dy * .25).toFixed(1) + ' ' + mx.toFixed(1) + ',' + my.toFixed(1) + 'Z', i % 2 ? '#f7f5ee' : '#e9e6dc', { stroke: '#cfcabb', 'stroke-width': .5 });
    }
    s += D('M' + (100 - cw - 9) + ',76 Q100,86 ' + (100 + cw + 9) + ',76', 'none', { stroke: '#7fb0d8', 'stroke-width': 1.3 }) + D('M' + (100 - cw - 4) + ',88 Q100,96 ' + (100 + cw + 4) + ',88', 'none', { stroke: '#7fb0d8', 'stroke-width': 1.3 });
    s += D('M' + (100 - cw) + ',104 L' + (100 + cw) + ',104 L' + (100 + cw) + ',110 A' + cw + ',' + cw + ' 0 0 1 ' + (100 - cw) + ',110 Z', '#f4eede', { stroke: '#cfc5a8' }) + R(100 - cw, 104, cw * 2, 5, '#3f9b5e');
    return s;
  }
  /* 손으로 그린 지도: 복도와 방 */
  function mazeMap(x, y, w, h, blanks, seed, col) {
    var s = '', rnd = rng(seed), cw = w / 8, ch = h / 6, i, j;
    for (i = 0; i < 8; i++) for (j = 0; j < 6; j++) {
      if (blanks && blanks.indexOf(i + j * 8) >= 0) continue;
      var x0 = x + i * cw, y0 = y + j * ch;
      if (rnd() < .62) s += L(x0, y0, x0 + cw, y0, col, .9);
      if (rnd() < .55) s += L(x0, y0, x0, y0 + ch, col, .9);
      if (rnd() < .16) s += R(x0 + 3, y0 + 3, cw - 6, ch - 6, 'none', { stroke: col, 'stroke-width': .7 });
    }
    return s + R(x, y, w, h, 'none', { stroke: col, 'stroke-width': 1.1 });
  }
  /* 면을 3×3으로 나눠 칠하기 (큐브) */
  function grid3(p, col) {
    var s = P(p.map(function (q) { return q.join(','); }).join(' '), '#15141f');
    function at2(u, v) { var a = [p[0][0] + (p[1][0] - p[0][0]) * u, p[0][1] + (p[1][1] - p[0][1]) * u], b = [p[3][0] + (p[2][0] - p[3][0]) * u, p[3][1] + (p[2][1] - p[3][1]) * u]; return (a[0] + (b[0] - a[0]) * v).toFixed(1) + ',' + (a[1] + (b[1] - a[1]) * v).toFixed(1); }
    for (var i = 0; i < 3; i++) for (var j = 0; j < 3; j++) { var g = .035, u0 = i / 3 + g, u1 = (i + 1) / 3 - g, v0 = j / 3 + g, v1 = (j + 1) / 3 - g; s += P([at2(u0, v0), at2(u1, v0), at2(u1, v1), at2(u0, v1)].join(' '), col); }
    return s;
  }
  function key(col, dark) {   // 열쇠 (머리 왼쪽, 이 오른쪽)
    return C(58, 75, 17, 'none', { stroke: col, 'stroke-width': 7 }) + C(58, 75, 17, 'none', { stroke: dark, 'stroke-width': 1, opacity: .5 }) + R(74, 71, 70, 8, col, { rx: 2 }) + R(74, 76, 70, 3, dark, { opacity: .35 }) + R(118, 79, 7, 11, col) + R(130, 79, 7, 15, col) + R(140, 71, 4, 8, dark, { opacity: .3 });
  }

  var A = {};

  /* ── 차서윤 ── */
  A.c08 = [
    function (c) {   // 흔들린 즉석사진: 문을 열고 들어서는 내 얼굴, 반쯤 흔들림
      var f = 'kb' + (++uid), g = 'kg' + uid;
      var inner = '<defs><filter id="' + f + '" x="-40%" width="180%"><feGaussianBlur stdDeviation="1.1 0.2"/></filter><filter id="' + g + '" x="-60%" width="220%"><feGaussianBlur stdDeviation="4.5 0.4"/></filter></defs>' +
        R(0, 0, 88, 90, '#2b2752') + R(16, 4, 58, 90, '#f3e3ac') + R(16, 4, 58, 90, 'none', { stroke: '#191634', 'stroke-width': 3 }) + P('74,4 88,0 88,90 74,90', '#6a5238') + C(77, 50, 1.6, '#d9c27a') +
        '<g opacity=".5" filter="url(#' + g + ')">' + face(c, 30, 20, 56) + '</g><g opacity=".3" filter="url(#' + g + ')">' + face(c, 40, 20, 56) + '</g><g filter="url(#' + f + ')">' + face(c, 17, 20, 56) + '</g>' + R(0, 0, 88, 90, '#fff', { opacity: .07 });
      return shadow(100, 142, 56) + rot(-5, polaroid(inner));
    },
    function () {   // 방송실 여벌 열쇠와 꼬리표
      return shadow(100, 128, 62) + rot(-14, key('#c9ced8', '#6e7588')) + C(44, 66, 8, 'none', { stroke: '#aeb4c2', 'stroke-width': 2 }) +
        D('M40,73 C30,96 60,104 84,104', 'none', { stroke: '#d8cfae', 'stroke-width': 1.3 }) +
        rot(8, R(82, 92, 78, 30, '#000', { opacity: .28, rx: 4 }) + D('M92,90 L158,90 Q162,90 162,94 L162,116 Q162,120 158,120 L92,120 L80,105 Z', '#f1e6c4', { stroke: EDGE }) + C(90, 105, 2.6, '#1e1b47') + T(126, 111, '3번 자리', 17, { a: 'middle' }), 120, 105);
    },
    function () {   // 빈 테이프 케이스
      return shadow(100, 132, 70) + rot(-4, R(32, 28, 136, 96, '#b9cbe6', { opacity: .16, rx: 6, stroke: '#aebbd4', 'stroke-width': 1.6, 'stroke-opacity': 1 }) + R(32, 28, 136, 96, 'none', { rx: 6, stroke: '#c3d0e6', 'stroke-width': 1.6 }) + L(44, 30, 44, 122, '#aebbd4', 1) +
        R(50, 34, 112, 30, PAPER, { stroke: EDGE }) + L(54, 44, 158, 44, '#d9a0a8', .6) + T(56, 57, '끝인사는 다음 사람이.', 14.5) +
        C(84, 94, 9, 'none', { stroke: '#aebbd4', 'stroke-width': 1.4 }) + C(128, 94, 9, 'none', { stroke: '#aebbd4', 'stroke-width': 1.4 }) + C(84, 94, 3, '#aebbd4', { opacity: .5 }) + C(128, 94, 3, '#aebbd4', { opacity: .5 }) +
        P('120,28 140,28 96,124 76,124', '#fff', { opacity: .07 }) + P('146,28 152,28 108,124 102,124', '#fff', { opacity: .07 }));
    },
    function () {   // 오늘의 큐시트
      var s = sheet(40, 6, 120, 138) + T(48, 20, '오늘의 큐시트', 8.5, { f: PX }) + L(46, 25, 154, 25, INK, .9);
      [['12:40', '여는 말'], ['12:43', '신청곡'], ['12:51', '사연']].forEach(function (r, i) { var y = 25 + i * 20; s += L(46, y + 20, 154, y + 20, '#a9a9b8', .6) + T(48, y + 13, r[0], 6.5, { f: PX, c: '#55556a' }) + T(74, y + 13, r[1], 6.5, { f: PX, c: '#55556a' }) + scrib(104, y + 11, 46, PENCIL, 20 + i); });
      s += L(70, 25, 70, 136, '#a9a9b8', .6) + L(46, 136, 154, 136, INK, .9) + T(48, 100, '12:57', 6.5, { f: PX, c: '#55556a' }) + T(74, 100, '끝인사', 6.5, { f: PX, c: '#55556a' }) +
        T(74, 116, '오늘 방송은 여기까지.', 13, { c: PEN }) + T(74, 131, '내일 또.', 13, { c: PEN });
      return rot(3, s);
    },
    function (c) {   // 뒷면부터 보는 사진: 뒷면의 글씨 → 뒤집으면 불 꺼진 방송실에서 선을 감는 내 뒷모습 (감은 선은 손에 들려 있고 남은 선은 바닥을 지나 마이크대로 간다)
      var f = 'kd' + (++uid), CB = '#7d78c6', coil = '', i;
      var back = shadow(100, 142, 56) + rot(4, polaroid(null, { f: '#e7e2d4' }) + R(56, 16, 88, 90, '#ddd7c6', { opacity: .6 }) + T(62, 62, '방송 끝.', 17) + T(62, 86, '끝까지 남아', 16) + T(62, 104, '있던 사람.', 16));
      for (i = 0; i < 4; i++) coil += E(57.8, 78.6, 3.4 + (i % 2) * .5, 8, 'none', { stroke: CB, 'stroke-width': .8, transform: 'rotate(' + (-9 + i * 6) + ' 57.8 70.8)' });
      var room = '<defs><filter id="' + f + '"><feColorMatrix type="matrix" values="0 0 0 0 .035  0 0 0 0 .03  0 0 0 0 .08  0 0 0 1 0"/></filter><filter id="' + f + 'r"><feColorMatrix type="matrix" values="0 0 0 0 .22  0 0 0 0 .3  0 0 0 0 .62  0 0 0 1 0"/></filter></defs>' +
        R(0, 0, 88, 90, '#0e0d24') + R(52, 8, 30, 34, '#1b2450') + L(67, 8, 67, 42, '#0e0d24', 1.5) + L(52, 25, 82, 25, '#0e0d24', 1.5) + P('52,42 82,42 70,90 30,90', '#1b2450', { opacity: .25 }) +
        R(4, 10, 26, 11, '#191733', { stroke: '#2a2750', rx: 2 }) + T(17, 18, 'ON AIR', 5, { f: PX, c: '#3a3660', a: 'middle' }) +
        R(0, 62, 88, 28, '#14122c') + R(2, 56, 26, 8, '#1c1a3a') + C(7, 60, 1, '#c93a4c') + C(11.5, 60, 1, '#3f9b5e', { opacity: .7 }) + C(16, 60, 1, '#35325c') + R(19.5, 58.4, 6, 3, '#2a2750') +
        L(77, 30, 77, 84.4, '#070614', 1.2) + L(71.6, 85, 82.4, 85, '#070614', 1.8) + G('rotate(-30 77 30)', R(72.6, 28.2, 8.4, 3.6, '#070614', { rx: 1.8 })) +
        (c.stand ? '<g filter="url(#' + f + 'r)"><image' + at({ href: c.stand, x: 31.8, y: 12, width: 30, height: 102, preserveAspectRatio: 'xMidYMin meet' }) + '/></g><g filter="url(#' + f + ')"><image' + at({ href: c.stand, x: 31, y: 12, width: 30, height: 102, preserveAspectRatio: 'xMidYMin meet' }) + '/></g>' : E(46, 19, 5, 5.6, '#090818') + R(39.5, 25, 13, 70, '#090818', { rx: 5 })) +
        coil + D('M58.6,71 C63.6,73 63.4,83.4 68.4,85.6 C71.4,86.8 73.6,83.8 76.6,84.4', 'none', { stroke: CB, 'stroke-width': .8, 'stroke-linecap': 'round' });
      return { a: back, b: shadow(100, 142, 56) + rot(-3, polaroid(room)) };
    }
  ];

  /* ── 백지호 ── */
  A.c05 = [
    function () {   // 번호 없는 종이학
      var lt = '#f6efdb', md = '#e2d6b6', dk = '#c8b98f', dd = '#ac9d74';
      return shadow(100, 136, 50) +
        P('104,88 124,92 162,18', dk, { stroke: dd, 'stroke-width': .6 }) +                 // 뒤 날개
        P('114,96 184,58 126,108', md, { stroke: dd, 'stroke-width': .6 }) + P('114,96 184,58 120,101', lt) +   // 꼬리
        P('86,96 34,34 74,108', md, { stroke: dd, 'stroke-width': .6 }) + P('86,96 34,34 80,101', lt) +         // 목
        P('34,34 12,48 42,45', dk, { stroke: dd, 'stroke-width': .6 }) +                    // 부리
        P('74,108 126,108 100,132', dk, { stroke: dd, 'stroke-width': .6 }) + P('74,108 100,108 100,132', md) + // 배
        P('74,108 126,108 114,96 86,96', md, { stroke: dd, 'stroke-width': .6 }) +          // 등
        P('76,104 124,100 58,10', lt, { stroke: dd, 'stroke-width': .6 }) + P('100,102 124,100 58,10', md, { opacity: .75 }) + L(100, 102, 58, 10, dd, .6);   // 앞 날개
    },
    function () {   // 학생회실 티백 2개 (고무줄이 두 봉지를 감고 있고, 감긴 자리가 살짝 들어가 있다)
      var id = 'kc' + (++uid);
      var SH = 'M0,12 L10,0 L34,0 L44,12 L44,27 Q40.8,33 44,39 L44,60 L0,60 L0,39 Q3.2,33 0,27 Z';
      var TA = 'translate(-11 -3) rotate(-8 22 33)', TB = 'rotate(3 22 33)';
      function bag(tag) {
        return D(SH, '#f1e9d2', { stroke: '#cbbd98', 'stroke-width': 1, 'stroke-linejoin': 'round' }) + D('M5,24 Q22,17 39,24 L39,28 Q36.6,33 39,38 L39,55 L5,55 L5,38 Q7.4,33 5,28 Z', '#9b6a35', { opacity: .5 }) + [[10, 45], [15, 50], [21, 43.6], [27, 49.4], [33, 44.6], [36, 51], [12, 25.4], [24, 23], [31, 26.6], [18, 28.4]].map(function (q) { return C(q[0], q[1], .8, '#7a4f24', { opacity: .5 }); }).join('') +
          L(2, 12, 42, 12, '#cbbd98', .8, { 'stroke-dasharray': '2 1.5' }) + R(19, -2, 6, 4, '#b8bcc6') + tag;
      }
      function label(x, y, a) { return G('rotate(' + a + ' ' + (x + 12) + ' ' + (y + 10) + ')', R(x, y, 24, 20, '#fbf8ef', { stroke: '#cbbd98', rx: 1 }) + R(x, y, 24, 6, '#b5803c') + T(x + 12, y + 16, '보리차', 6.5, { f: PX, c: '#6b4a1e', a: 'middle' })); }
      var tag1 = D('M22,-1 C16,-20 30,-30 47,-25', 'none', { stroke: '#f1ead8', 'stroke-width': .9 }) + label(45, -36, 12);
      var tag2 = D('M22,-1 C30,-16 50,-12 55,2', 'none', { stroke: '#f1ead8', 'stroke-width': .9 }) + label(46, 0, 26);
      function strand(d) { return D(d, 'none', { stroke: '#3b2a10', 'stroke-width': 3.4, opacity: .22, transform: 'translate(0 1.3)' }) + D(d, 'none', { stroke: '#c98a2b', 'stroke-width': 2.6 }) + D(d, 'none', { stroke: '#f0c56a', 'stroke-width': .9, transform: 'translate(0 -.5)' }); }
      var band = '<defs><clipPath id="' + id + '"><path d="' + SH + '" transform="' + TA + '"/><path d="' + SH + '" transform="' + TB + '"/></clipPath></defs><g clip-path="url(#' + id + ')">' + strand('M-20,35.6 Q14,38.4 52,31.4') + strand('M-20,31.6 Q18,32.4 52,35.8') + '</g>';
      return shadow(96, 137, 50) + G('translate(70 58) scale(1.2) rotate(-5 22 33)', G(TA, bag(tag1)) + G(TB, bag(tag2)) + band);
    },
    function () {   // 거절 연습 24번 (수첩에서 뜯은 쪽)
      var top = torn(38, 16, 124, 1, 4);
      var s = P(top.concat(['164,138', '40,138']).join(' '), '#000', { opacity: .28 }) + P(top.concat(['162,135', '38,135']).join(' '), PAPER, { stroke: EDGE });
      for (var y = 44; y < 132; y += 18) s += L(42, y, 158, y, LINE, .7);
      for (var i = 0; i < 9; i++) s += C(48 + i * 13, 24, 1.8, '#1e1b47', { opacity: .8 });
      return rot(-3, s + T(46, 58, '24. 미안, 그날은', 17) + T(46, 76, '내가 쉬는 날이야.', 17) + D('M126,100 l7,9 l17,-24', 'none', { stroke: RED, 'stroke-width': 2.6, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }));
    },
    function () {   // 비워 두는 유리병
      return shadow(100, 134, 40) + R(80, 14, 40, 18, '#b98a56', { rx: 3, stroke: '#8f6739' }) + C(90, 21, 1, '#8f6739') + C(104, 26, 1, '#8f6739') + C(112, 19, 1, '#8f6739') +
        D('M76,30 L124,30 L124,40 Q138,46 138,60 L138,118 Q138,130 126,130 L74,130 Q62,130 62,118 L62,60 Q62,46 76,40 Z', '#a9cdee', { 'fill-opacity': .14, stroke: '#c2dcf2', 'stroke-width': 2 }) +
        L(76, 36, 124, 36, '#c2dcf2', 1.2) + D('M70,60 Q68,90 70,120', 'none', { stroke: '#fff', 'stroke-width': 3, 'stroke-linecap': 'round', opacity: .5 }) + D('M128,66 Q130,90 128,112', 'none', { stroke: '#fff', 'stroke-width': 1.4, 'stroke-linecap': 'round', opacity: .3 }) +
        E(100, 124, 32, 4, 'none', { stroke: '#c2dcf2', 'stroke-width': 1, opacity: .7 });
    },
    function () {   // 지호가 쓴 부탁 쪽지
      return rot(-3, sheet(26, 30, 148, 92, { f: '#f7f0d6' }) + L(26, 76, 174, 76, '#d9cfae', .8, { 'stroke-dasharray': '3 2' }) + T(36, 56, '금요일 정산하는 날', 16) + T(36, 72, '옆에 앉아 있어 줘.', 16) + T(36, 100, '아무것도 안 도와줘도 돼.', 15));
    }
  ];

  /* ── 임현우 ── */
  A.c07 = [
    function () {   // 기호가 붙은 풀이 (기보처럼)
      var s = sheet(40, 8, 120, 134, { rule: 22, top: 32 }), ln = ['f′(x) = 3x² − 12', '3x² − 12 = 0', 'x² = 4', 'x = ±2', 'f(−2) = 16'];
      ln.forEach(function (t, i) { s += T(46, 28 + i * 22, (i + 1) + '.', 12, { f: PX, c: '#55556a' }) + T(62, 28 + i * 22, t, 15); });
      return rot(2, s + T(144, 52, '?', 22, { c: RED, f: PR, w: 700 }) + T(146, 96, '!', 22, { c: RED, f: PR, w: 700 }));
    },
    function () {   // 안경닦이 천
      var p = [], n = 13, i;
      for (i = 0; i <= n; i++) p.push((44 + 112 * i / n) + ',' + (20 + (i % 2 ? 3 : 0)));
      for (i = 0; i <= n; i++) p.push((156 - (i % 2 ? 3 : 0)) + ',' + (20 + 112 * i / n * .96));
      for (i = 0; i <= n; i++) p.push((156 - 112 * i / n) + ',' + (127.5 - (i % 2 ? 3 : 0)));
      for (i = 0; i <= n; i++) p.push((44 + (i % 2 ? 3 : 0)) + ',' + (127.5 - 107.5 * i / n));
      return shadow(100, 138, 54) + rot(9, P(p.join(' '), '#8db3cf', { stroke: '#6b93b0', 'stroke-width': .8 }) + P('44,20 100,20 156,76 156,127 100,74', '#a8c8df', { opacity: .45 }) + P('156,127 120,127 156,92', '#6b93b0') + P('120,127 156,92 124,96', '#b9d5e8') +
        C(62, 108, 6, 'none', { stroke: '#f2f7fb', 'stroke-width': 1.3 }) + C(78, 108, 6, 'none', { stroke: '#f2f7fb', 'stroke-width': 1.3 }) + L(68, 108, 72, 108, '#f2f7fb', 1.3) +
        D('M60,40 l2,6 l6,2 l-6,2 l-2,6 l-2,-6 l-6,-2 l6,-2 Z', '#fff', { opacity: .7 }));
    },
    function () {   // 끝까지 적은 기보
      var s = sheet(38, 6, 124, 138, { f: '#efeee8' }) + T(46, 20, '기보 (사본)', 8, { f: PX, c: '#44445a' }) + L(44, 25, 156, 25, '#44445a', .8), mv = [['37', 'Re1', 'Kg7'], ['38', 'Kf2', 'Rd8'], ['39', 'Ke3', 'f5'], ['40', 'Rc1', 'Kf6'], ['41', 'Kd4', ''], ['42', '', '']];
      mv.forEach(function (m, i) { var y = 25 + (i + 1) * 17; s += L(44, y, 156, y, '#a9a9b8', .5) + T(47, y - 5, m[0], 7, { f: PX, c: '#55556a' }) + T(66, y - 4, m[1], 14, { c: '#3a3a4c' }) + T(100, y - 4, m[2], 14, { c: '#3a3a4c' }); });
      return rot(-2, s + L(62, 25, 62, 127, '#a9a9b8', .5) + L(96, 25, 96, 127, '#a9a9b8', .5) + R(44, 93.5, 112, 17, '#f2d86a', { opacity: .28 }) + T(101, 106, '1년 걸림.', 11.5, { c: PEN }));
    },
    function (c) {   // 좋았던 수 목록
      var s = sheet(42, 6, 116, 138, { rule: 15, top: 38 }) + N(52, 24, c.me, 18, 96) + L(50, 28, 112, 28, INK, 1), d = ['10. 6.', '10. 8.', '10. 13.', '10. 15.', '10. 19.', '10. 22.', '10. 26.'], n = [3, 5, 2, 7, 4, 4, 6];
      d.forEach(function (t, i) { s += T(52, 35.5 + (i + 1) * 15 - 15 + 12, t, 12.5) + T(98, 35.5 + i * 15 + 12, n[i] + '번째 줄', 12.5); });
      return rot(2, s);
    },
    function () {   // 흰 킹
      return shadow(100, 136, 40) + R(97, 10, 6, 24, '#f3eee0', { stroke: '#bdb49a', 'stroke-width': .8 }) + R(90, 16, 20, 6, '#f3eee0', { stroke: '#bdb49a', 'stroke-width': .8 }) +
        D('M88,56 C82,44 88,33 100,33 C112,33 118,44 112,56 Z', '#f3eee0', { stroke: '#bdb49a', 'stroke-width': .8 }) + R(82, 55, 36, 8, '#f3eee0', { rx: 3.5, stroke: '#bdb49a', 'stroke-width': .8 }) +
        D('M88,63 C88,86 82,102 74,120 L126,120 C118,102 112,86 112,63 Z', '#f3eee0', { stroke: '#bdb49a', 'stroke-width': .8 }) + D('M104,63 C105,86 111,104 119,120 L126,120 C118,102 112,86 112,63 Z', '#bdb49a', { opacity: .45 }) +
        R(68, 119, 64, 8, '#f3eee0', { rx: 4, stroke: '#bdb49a', 'stroke-width': .8 }) + R(64, 126, 72, 8, '#e6dfcb', { rx: 4, stroke: '#bdb49a', 'stroke-width': .8 }) + D('M92,40 C90,46 90,50 92,54', 'none', { stroke: '#fff', 'stroke-width': 2, 'stroke-linecap': 'round', opacity: .8 });
    }
  ];

  /* ── 오다인 ── */
  A.c12 = [
    function () {   // 네 번째 정사면체 (밑면에 4)
      return shadow(104, 134, 52) + P('92,16 40,104 118,128', '#f4eedd', { stroke: '#bfb596', 'stroke-width': .8 }) + P('92,16 118,128 164,92', '#d6cba9', { stroke: '#bfb596', 'stroke-width': .8 }) + L(92, 16, 118, 128, '#a99f80', 1) +
        T(80, 100, '4', 30, { c: PENCIL, r: -8 }) + D('M40,104 L118,128', 'none', { stroke: '#a99f80', 'stroke-width': .8 });
    },
    function () {   // 질문 쪽지 묶음
      return shadow(100, 136, 62) + rot(6, sheet(34, 36, 136, 84, { f: '#e9e2cc' })) + rot(2, sheet(32, 34, 136, 84, { f: '#efe8d4' })) +
        rot(-3, sheet(30, 32, 136, 84) + T(42, 70, '문제를 풀 때 왜', 17) + T(42, 92, '왼손으로 턱을 괴어?', 17)) +
        G('rotate(-8 52 30)', R(38, 20, 30, 20, '#23222e', { rx: 2 }) + D('M42,20 L46,6 L60,6 L64,20', 'none', { stroke: '#c9ced8', 'stroke-width': 2 }) + R(38, 34, 30, 4, '#3a3948'));
    },
    function () {   // 줄을 안 그은 질문
      var s = sheet(26, 16, 148, 118);
      s += scrib(36, 36, 104, PENCIL, 9, 1.1) + L(34, 36, 144, 35, PENCIL, 1) + scrib(36, 54, 84, PENCIL, 14, 1.1) + L(34, 54, 124, 55, PENCIL, 1);
      return rot(-2, s + T(36, 84, '남한테 맞추는 것도 나일까?', 16.5) + T(40, 112, '보류. 같이 생각할 사람 있음.', 11.5, { c: PEN, f: HB }));
    },
    function () {   // 스티커 붙은 자
      var s = R(18, 55, 164, 44, '#000', { opacity: .28, rx: 2 }) + R(16, 52, 164, 44, '#f0d488', { rx: 2, stroke: '#c7a955' });
      for (var i = 0; i <= 60; i++) s += L(23 + i * 2.5, 52, 23 + i * 2.5, 52 + (i % 10 === 0 ? 9 : i % 2 === 0 ? 6 : 3.5), '#5b4a1e', .5);   // 30cm 자: 한 눈금 0.5cm
      for (var j = 0; j <= 6; j++) s += T(23 + j * 25, 67, j * 5, 5, { f: PX, c: '#5b4a1e', a: 'middle' });
      s += R(50, 70, 112, 21, '#fbfaf5', { stroke: RED, 'stroke-width': 1, rx: 1.5 }) + T(106, 79.5, '의자 위에서 사용 금지 — 선도부', 5.8, { f: PX, c: '#a02a3a', a: 'middle' }) + T(106, 89, '바닥에서는 재도 됨', 10.5, { a: 'middle', c: PEN });
      return rot(-10, s);
    },
    function () {   // 스무 면짜리 종이 (한 면만 비어 있음)
      var p = [[100, 14], [153, 44], [153, 106], [100, 136], [47, 106], [47, 44]], a = [100, 42], b = [135, 100], cc = [65, 100];
      var f = [[a, b, cc, '#fbf7ea', 0], [a, p[5], p[0], '#e9e0c6', 1], [a, p[0], p[1], '#f1e9d2', 1], [a, p[1], b, '#ddd2b3', 1], [b, p[1], p[2], '#cfc3a1', 1], [b, p[2], p[3], '#d8cdac', 1], [b, p[3], cc, '#e4dabd', 1], [cc, p[3], p[4], '#d2c7a6', 1], [cc, p[4], p[5], '#dfd4b6', 1], [cc, p[5], a, '#ece3ca', 1]];
      var s = shadow(100, 142, 48, 4);
      f.forEach(function (t, i) {
        s += P(t.slice(0, 3).map(function (q) { return q.join(','); }).join(' '), t[3], { stroke: '#a99f80', 'stroke-width': .8, 'stroke-linejoin': 'round' });
        if (t[4]) { var gx = (t[0][0] + t[1][0] + t[2][0]) / 3, gy = (t[0][1] + t[1][1] + t[2][1]) / 3; s += scrib(gx - 9, gy - 3, 18, '#4a4a5c', 30 + i, .6) + scrib(gx - 7, gy + 2, 14, '#4a4a5c', 50 + i, .6) + scrib(gx - 5, gy + 7, 10, '#4a4a5c', 70 + i, .6); }
      });
      return s;
    }
  ];

  /* ── 권태오 ── */
  A.c13 = [
    function () {   // 우측통행 스티커
      return shadow(100, 126, 66) + rot(-5, R(26, 38, 148, 74, '#fff', { rx: 12 }) + R(30, 42, 140, 66, '#f2c230', { rx: 9 }) + P('46,62 112,62 112,50 152,70 112,90 112,78 46,78', '#23213f') + T(100, 103, '우측통행', 10, { f: PX, c: '#23213f', a: 'middle', ls: 3 }) + P('174,96 174,112 158,112', '#d8d4c4') + P('174,96 158,112 160,98', '#fff'));
    },
    function (c) {   // 수리 완료 통지서 사본
      var s = sheet(36, 6, 128, 138, { f: '#eeeee9' }) + T(100, 24, '수리 완료 통지서', 10.5, { f: PR, w: 700, a: 'middle', c: '#2a2a3a' }) + L(46, 30, 154, 30, '#2a2a3a', 1) + T(150, 40, '(사본)', 6, { f: PX, c: '#77778a', a: 'end' });
      [['장소', '계단 3번째 칸'], ['신청자', ''], ['처리', '']].forEach(function (r, i) { var y = 56 + i * 26; s += T(46, y, r[0], 7, { f: PX, c: '#55556a' }) + L(74, y + 4, 154, y + 4, '#a9a9b8', .6) + (r[1] ? T(78, y, r[1], 15) : ''); });
      s += T(78, 80, '권태오', 15) + N(78, 96, c.me, 15, 72, { f: HB, c: PEN }) + L(74, 100, 154, 100, '#a9a9b8', .6) + T(46, 118, '처리', 7, { f: PX, c: '#55556a' }) + R(40, 100, 30, 12, '#eeeee9') + T(46, 118, '처리', 7, { f: PX, c: '#55556a' }) + L(74, 122, 154, 122, '#a9a9b8', .6) + T(78, 118, '10. 15.', 14);
      return rot(-2, s.replace(T(46, 108, '처리', 7, { f: PX, c: '#55556a' }), '') + stamp(134, 112, 14, '완료', 9));
    },
    function () {   // 섞지 않은 큐브
      return shadow(100, 138, 48) + grid3([[100, 16], [152, 42], [100, 68], [48, 42]], '#f3f3f0') + grid3([[48, 42], [100, 68], [100, 130], [48, 104]], '#2fa866') + grid3([[100, 68], [152, 42], [152, 104], [100, 130]], '#d6423f');
    },
    function (c) {   // 기록부 뒷장 한 줄
      var s = sheet(12, 32, 176, 88, { f: '#f1ecd9' }) + T(20, 46, '이름', 7, { f: PX, c: '#55556a' }) + T(72, 46, '생일', 7, { f: PX, c: '#55556a' }) + T(112, 46, '비고', 7, { f: PX, c: '#55556a' });
      [50, 74, 98].forEach(function (y) { s += L(16, y, 184, y, '#9a9aac', .7); });
      s += L(66, 36, 66, 116, '#9a9aac', .7) + L(106, 36, 106, 116, '#9a9aac', .7) + N(20, 68, c.me, 15, 44) + T(70, 67, '○월 ○일', 10.5) + T(111, 68, '올해는 말로 할 것.', 13.5);
      return rot(-3, s);
    },
    function (c) {   // 협조자 지정서
      var s = sheet(34, 6, 132, 138, { f: '#f6f1df' }) + R(40, 12, 120, 126, 'none', { stroke: '#8a7a45', 'stroke-width': 1.2 }) + R(43, 15, 114, 120, 'none', { stroke: '#8a7a45', 'stroke-width': .5 }) + T(100, 34, '협조자 지정서', 12, { f: PR, w: 700, a: 'middle', c: '#2a2a3a' });
      s += T(50, 56, '성명', 7, { f: PX, c: '#55556a' }) + N(76, 57, c.me, 16, 76) + T(50, 76, '사유', 7, { f: PX, c: '#55556a' }) + T(76, 77, '규정이 못 보는', 14) + T(76, 92, '것을 본다.', 14) + T(50, 112, '유효 기간', 7, { f: PX, c: '#55556a' });
      s += D('M88,108 l5,3 l5,-4 l5,4 l5,-4 l5,4 l5,-4 l4,3 M88,112 l5,-3 l5,4 l5,-4 l5,4 l5,-4 l5,4 l4,-3', 'none', { stroke: INK, 'stroke-width': 1.6, 'stroke-linecap': 'round' }) + L(86, 110, 124, 110, INK, 2.2);
      return rot(2, s + G('rotate(-8 138 116)', R(126, 104, 24, 24, 'none', { stroke: RED, 'stroke-width': 1.5, opacity: .85 }) + T(138, 114, '선도', 8, { f: PR, c: RED, a: 'middle', w: 700 }) + T(138, 124, '부인', 8, { f: PR, c: RED, a: 'middle', w: 700 })));
    }
  ];

  /* ── 한도윤 ── */
  A.c03 = [
    function () {   // 교실에서 트랙까지
      var s = sheet(36, 18, 128, 114, { rule: 22, top: 40 }) + T(46, 36, '교실 → 트랙', 16);
      [['10. 5.', '3분 41초'], ['10. 8.', '3분 29초'], ['10. 13.', '3분 12초']].forEach(function (r, i) { s += T(46, 58 + i * 22, r[0], 14) + T(96, 58 + i * 22, r[1], 16, { c: i === 2 ? RED : INK }); });
      return rot(-3, s);
    },
    function () {   // 닳은 스파이크 핀 (나사 자루, 둥근 받침, 끝이 둥글게 닳은 짧은 핀. 눕혀 놓은 모습)
      var i, s = R(58, 65, 31, 20, '#aab2c2', { stroke: '#6e7588', 'stroke-width': .8, rx: 2 });
      for (i = 0; i < 6; i++) s += L(63 + i * 4.4, 65.4, 60.6 + i * 4.4, 84.6, '#6e7588', 1);
      s += R(58.6, 66.2, 30, 3.6, '#fff', { opacity: .4 }) + R(58.6, 80.6, 30, 3.6, '#4d5466', { opacity: .3 });
      s += E(88.4, 75, 5, 21, '#8e95a6', { stroke: '#6e7588', 'stroke-width': .8 }) + E(91.2, 75, 5, 21, '#cfd5e0', { stroke: '#6e7588', 'stroke-width': .8 }) + D('M89.4,58.6 A5,21 0 0 0 88.4,90', 'none', { stroke: '#fff', 'stroke-width': 1.1, 'stroke-linecap': 'round', opacity: .7 });
      s += D('M93,66.4 L118.6,70.2 Q127.6,75 118.6,79.8 L93,83.6 Q91.4,75 93,66.4 Z', '#dde2ea', { stroke: '#6e7588', 'stroke-width': .8, 'stroke-linejoin': 'round' }) + D('M92.2,77.4 L122,76.4 Q121.6,78.6 118.6,79.8 L93,83.6 Z', '#8e95a6', { opacity: .5 }) + L(96, 69.2, 114, 71.9, '#fff', 1.7, { opacity: .75 });
      s += L(116, 71, 117.6, 78.8, '#6e7588', .6, { opacity: .8 }) + L(119.4, 72, 120.6, 77.8, '#6e7588', .6) + L(112.6, 70.6, 114, 79.6, '#6e7588', .5, { opacity: .6 });
      return shadow(100, 124, 42) + G('translate(100 75) rotate(-24) scale(1.3) translate(-91 -75)', s);
    },
    function () {   // 줄을 줄인 스톱워치
      var s = shadow(100, 140, 40, 4) + D('M96,44 C74,22 60,4 84,4 C104,4 112,22 104,44', 'none', { stroke: '#d1494f', 'stroke-width': 3.5, 'stroke-linecap': 'round' }) + R(93, 24, 14, 8, '#23222e', { rx: 2 }) + R(94, 38, 12, 12, '#c9ced8', { rx: 2, stroke: '#6e7588' }) + G('rotate(40 100 92)', R(95, 44, 10, 8, '#c9ced8', { rx: 2, stroke: '#6e7588' })) +
        C(100, 92, 42, '#2b2f45', { stroke: '#c9ced8', 'stroke-width': 4 }) + C(100, 92, 33, '#f4f1e8');
      for (var i = 0; i < 12; i++) { var a = i * Math.PI / 6; s += L(100 + Math.sin(a) * 29, 92 - Math.cos(a) * 29, 100 + Math.sin(a) * (i % 3 ? 26 : 23), 92 - Math.cos(a) * (i % 3 ? 26 : 23), '#2b2f45', i % 3 ? .8 : 1.6); }
      return s + L(100, 92, 118, 72, RED, 1.6) + C(100, 92, 3, '#2b2f45') + T(100, 110, '3:12', 8, { f: PX, c: '#2b2f45', a: 'middle' });
    },
    function () {   // 훈련 일지 한 쪽
      var s = sheet(20, 26, 160, 98, { f: '#f3eedc' }) + L(100, 30, 100, 120, '#9a9aac', .8) + L(24, 48, 176, 48, '#9a9aac', .8) + T(28, 42, '훈련 일지', 7, { f: PX, c: '#55556a' }) + T(172, 42, '10. 13.', 12, { a: 'end' });
      return rot(2, s + T(30, 72, '기록이 안 변한 날', 14) + T(30, 98, '182일.', 22) + T(108, 72, '그래도 나온 날', 14, { c: PEN }) + T(108, 98, '182일.', 22, { c: PEN }));
    },
    function () {   // 등번호 (뒤집으면 볼펜으로 적은 숫자)
      var s = R(30, 31, 144, 96, '#000', { opacity: .28, rx: 4 }) + R(28, 28, 144, 96, '#fbfaf5', { rx: 4, stroke: '#cfcfcf' }) + R(28, 28, 144, 16, '#2f6fd6', { rx: 4 }) + R(28, 38, 144, 6, '#2f6fd6') + T(100, 106, '217', 58, { f: PX, c: '#1c1b2a', a: 'middle' });
      [[36, 36], [164, 36], [36, 116]].forEach(function (q) { s += C(q[0], q[1], 2, '#1e1b47') + D('M' + (q[0] - 5) + ',' + (q[1] - 2) + ' l10,4', 'none', { stroke: '#c9ced8', 'stroke-width': 1.4, 'stroke-linecap': 'round' }); });
      s += P('172,124 132,124 172,92', '#1e1b47') + P('132,124 172,92 136,96', '#ece9dd', { stroke: '#cfcfcf', 'stroke-width': .6 }) + scrib(140, 106, 22, PEN, 6, 1.3);
      return rot(-4, s);
    }
  ];

  /* ── 강나래 ── */
  A.c06 = [
    function () {   // 소시지빵 반쪽 교환권 (손으로 그린 쿠폰. 받는 반쪽만 칠하고 나머지 반쪽은 점선)
      var BR = '#8b5a22', DS = { stroke: BR, 'stroke-width': 1, 'stroke-dasharray': '2.4 2', 'stroke-linecap': 'round' };
      var s = sheet(20, 34, 160, 84, { f: '#fbf3d8' }) + R(25, 39, 150, 74, 'none', { stroke: '#d1494f', 'stroke-width': 1.4, 'stroke-dasharray': '5 3', rx: 3 });
      s += D('M53,63 L45,63 Q32,63 32,75 Q32,87 45,87 L53,87 Z', '#e8b565', { stroke: BR, 'stroke-width': 1.2, 'stroke-linejoin': 'round' }) + D('M37,67.4 q6,-2.2 12,-.4', 'none', { stroke: '#fff3d0', 'stroke-width': 1.2, 'stroke-linecap': 'round' }) +
        D('M53,70.4 L33.6,70.4 Q28.4,70.8 28.4,75 Q28.4,79.2 33.6,79.6 L53,79.6 Z', '#c9503f', { stroke: BR, 'stroke-width': 1, 'stroke-linejoin': 'round' }) +
        D('M33.4,76.4 l3,-3 l3,3.2 l3,-3.2 l3,3.2 l3,-3.2 l2.4,2.6', 'none', { stroke: '#f6dc6a', 'stroke-width': 1.2, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }) +
        D('M53,63 L61,63 Q74,63 74,75 Q74,87 61,87 L53,87', 'none', DS) + D('M53,70.4 L72.4,70.4 Q77.6,70.8 77.6,75 Q77.6,79.2 72.4,79.6 L53,79.6', 'none', DS) +
        L(53, 57.6, 53, 92.4, '#d1494f', 1.1, { 'stroke-dasharray': '2 2.2' });
      return rot(3, s + T(84, 66, '소시지빵 반쪽', 19, { c: '#b3302f' }) + T(84, 86, '교환권', 19, { c: '#b3302f' }) + T(34, 107, '유효 기간: 내가 배고프지 않을 때까지', 11));
    },
    function () {   // 응원 수건 (끝이 해짐)
      var s = R(26, 51, 142, 56, '#000', { opacity: .28 }) + R(24, 48, 142, 56, '#e4484a') + R(24, 54, 142, 4, '#fff') + R(24, 94, 142, 4, '#fff') + T(95, 84, '가자가자!', 20, { f: PX, c: '#fff', a: 'middle' });
      var rnd = rng(8), i;
      for (i = 0; i < 14; i++) s += L(24, 50 + i * 4, 16, 50 + i * 4, '#f3b0b0', 1.2);
      for (i = 0; i < 19; i++) { var y = 49 + i * 3; s += D('M166,' + y + ' q' + (4 + rnd() * 8).toFixed(1) + ',' + (rnd() * 6 - 3).toFixed(1) + ' ' + (8 + rnd() * 16).toFixed(1) + ',' + (rnd() * 10 - 5).toFixed(1), 'none', { stroke: i % 3 ? '#e4484a' : '#f3b0b0', 'stroke-width': 1, 'stroke-linecap': 'round' }); }
      s += P('166,48 160,48 163,58 158,66 164,74 159,86 165,94 160,104 166,104', '#1e1b47', { opacity: .001 });
      return rot(-5, s);
    },
    function () {   // 손자국 난 연습 바통 (분필 가루 묻은 손자국: 위에서 감싼 손가락 넷, 아래에서 올라온 엄지)
      var g = 'kg' + (++uid), cl = 'kh' + uid, m = '', gap = '';
      var s = '<defs><linearGradient id="' + g + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe27a"/><stop offset=".45" stop-color="#f0bd2e"/><stop offset="1" stop-color="#b98512"/></linearGradient><clipPath id="' + cl + '"><rect x="22" y="62" width="156" height="24"/></clipPath><filter id="' + cl + 'f" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation=".55"/></filter></defs>' +
        R(24, 67, 156, 24, '#000', { opacity: .28, rx: 12 }) + R(22, 62, 156, 24, 'url(#' + g + ')', { rx: 3 }) + E(22, 74, 5, 12, '#c9961c') + E(178, 74, 5, 12, '#7a5a10') + E(178, 74, 3, 9, '#3a2a08') + L(30, 66, 170, 66, '#fff', 1.5, { opacity: .5 });
      [[119, 79.6], [129, 82.6], [139, 81], [148.6, 76.4]].forEach(function (q) {
        var x = q[0], y = q[1], my = (56 + y) / 2;
        m += D('M' + (x + 6) + ',56 Q' + (x + 3.6) + ',' + my + ' ' + x + ',' + y, 'none', { stroke: '#fff', 'stroke-width': 6.6, 'stroke-linecap': 'round' });
        gap += L(x - .8, my + 1.6, x + 7.4, my + 3, '#eab830', 1);
      });
      m += D('M101,94 Q102.6,83 109.4,75', 'none', { stroke: '#fff', 'stroke-width': 7.6, 'stroke-linecap': 'round' });
      s += '<g clip-path="url(#' + cl + ')"><g opacity=".78" filter="url(#' + cl + 'f)">' + m + '</g>' + gap + L(100.6, 83.6, 108, 86, '#cf9b1c', 1) + '</g>';
      [[113, 84.6, .8], [124, 86.4, .6], [143, 85.4, .7], [154, 81, .8], [156, 70, .6], [97, 70, .7], [112.6, 64.6, .6], [134.6, 87.6, .5]].forEach(function (q) { s += C(q[0], q[1], q[2], '#fff', { opacity: .55 }); });
      return rot(-16, s);
    },
    function () {   // 작년 결승 기록지 (실격 줄에 나래 이름, 접힌 자국)
      var s = sheet(34, 6, 132, 138, { f: '#f1efe8' }) + T(100, 22, '여자 400m 계주 결승', 8, { f: PX, c: '#2a2a3a', a: 'middle' }) + L(42, 28, 158, 28, '#2a2a3a', 1);
      [['1', '3레인', '49.82'], ['2', '5레인', '50.11'], ['3', '2레인', '50.47'], ['4', '6레인', '51.03']].forEach(function (r, i) { var y = 44 + i * 16; s += T(46, y, r[0], 7.5, { f: PX, c: '#44445a' }) + T(64, y, r[1], 7.5, { f: PX, c: '#44445a' }) + T(154, y, r[2], 7.5, { f: PX, c: '#44445a', a: 'end' }) + L(42, y + 5, 158, y + 5, '#b5b5c2', .5); });
      s += R(42, 100, 116, 17, '#f3c9cf', { opacity: .7 }) + T(46, 112, '실격', 7.5, { f: PX, c: '#a02a3a' }) + T(70, 112, '4레인', 7.5, { f: PX, c: '#a02a3a' }) + T(154, 112, '강나래', 8, { f: PX, c: '#a02a3a', a: 'end' });
      s += L(34, 52, 166, 52, '#fff', 1.6, { opacity: .8 }) + L(34, 53, 166, 53, '#b5ad96', .6) + L(34, 98, 166, 98, '#fff', 1.6, { opacity: .8 }) + L(34, 99, 166, 99, '#b5ad96', .6) + L(100, 6, 100, 144, '#fff', 1.6, { opacity: .8 }) + L(101, 6, 101, 144, '#b5ad96', .6);
      return rot(3, s);
    },
    function () {   // 손으로 만든 자리표
      var s = sheet(18, 38, 164, 76, { f: '#f9e9b8' }) + L(58, 42, 58, 110, '#b39b55', 1, { 'stroke-dasharray': '3 3' }) + T(38, 74, '자리', 12, { a: 'middle' }) + T(38, 98, '1', 26, { a: 'middle', c: RED });
      return rot(-4, s + T(68, 66, '맨 앞줄, 바통 존 앞.', 16.5) + T(68, 92, '뒤를 안 봐도 보이는 자리.', 13.5, { c: PEN }));
    }
  ];

  /* ── 서준혁 ── */
  A.c09 = [
    function () {   // 3할짜리 손목 밴드 (짧고 두꺼운 고리. 위에서 안쪽이 들여다보인다)
      var i, x, dy, id = 'kw' + (++uid), BD = 'M54,58 Q51.4,75 54,92 A46,15 0 0 0 146,92 Q148.6,75 146,58 A46,15 0 0 1 54,58 Z', s = '<defs><clipPath id="' + id + '"><path d="' + BD + '"/></clipPath></defs>' + D(BD, '#e8553a', { stroke: '#a8341f', 'stroke-width': 1, 'stroke-linejoin': 'round' });
      for (i = 0; i < 23; i++) { x = 56 + i * 4; dy = Math.sqrt(Math.max(0, 1 - Math.pow((x - 100) / 46, 2))) * 15; s += L(x, 62 + dy, x, 88.4 + dy, '#c2412a', .7, { opacity: .7 }); }
      s += '<g clip-path="url(#' + id + ')">' + D('M54,67 A46,15 0 0 0 146,67', 'none', { stroke: '#fff', 'stroke-width': 3, 'stroke-linecap': 'square' }) + D('M54,85.4 A46,15 0 0 0 146,85.4', 'none', { stroke: '#fff', 'stroke-width': 3, 'stroke-linecap': 'square' }) + '</g>' + D(BD, 'none', { stroke: '#a8341f', 'stroke-width': 1, 'stroke-linejoin': 'round' }) + T(100, 96.4, '3할', 13, { f: PX, c: '#fff', a: 'middle' });
      s += E(100, 58, 46, 15, '#f2775e', { stroke: '#a8341f', 'stroke-width': 1 }) + E(100, 58.8, 39.6, 10.8, '#8a2617') + D('M63.6,61.6 A36.6,8 0 0 0 136.4,61.6 A39.6,10.8 0 0 1 63.6,61.6 Z', '#56140c') + D('M62,56 A39.6,10.8 0 0 1 138,56', 'none', { stroke: '#b23a26', 'stroke-width': 1, opacity: .7 });
      return shadow(100, 122, 50) + rot(-5, s);
    },
    function (c) {   // 수첩 한 쪽
      var s = sheet(44, 10, 112, 130, { rule: 18, top: 44 });
      for (var i = 0; i < 8; i++) s += C(54 + i * 13, 17, 2, '#1e1b47');
      return rot(-3, s + N(54, 40, c.me, 19, 92) + T(54, 60, '틀리면 지우지 않고', 14) + T(54, 78, '그 밑에 다시 푼다.', 14));
    },
    function () {   // 서준혁 줄 (수첩 맨 뒤 장의 사본)
      var s = sheet(40, 10, 120, 130, { f: '#eeeee9', rule: 18, top: 28, lc: '#c4c4cf' });
      for (var i = 0; i < 4; i++) s += scrib(50, 24 + i * 18, 26, '#77778a', 3 + i, 1) + scrib(84, 24 + i * 18, 60 - i * 6, '#8a8a9a', 13 + i, .9);
      return rot(2, s + T(50, 100, '서준혁:', 18) + T(50, 118, '마지막 공을 받았음.', 15));
    },
    function () {   // 하이라이트 목록 (맨 끝 줄만 글씨가 다름)
      var s = sheet(36, 8, 128, 134) + T(46, 24, '버저 비터 모음', 14.5) + L(44, 28, 156, 28, INK, .8);
      for (var i = 0; i < 4; i++) { var y = 44 + i * 17; s += P((48) + ',' + (y - 6) + ' ' + (48) + ',' + (y + 2) + ' ' + 55 + ',' + (y - 2), '#55556a') + scrib(62, y - 2, 60 - (i % 2) * 12, INK, 5 + i, 1) + T(154, y, ['0:02', '0:00', '0:01', '0:00'][i], 6.5, { f: PX, c: '#55556a', a: 'end' }); }
      return rot(-2, s + L(44, 104, 156, 104, '#b5b5c2', .6) + T(48, 126, '내 것: 촬영 예정.', 17, { f: HB, c: '#d1494f' }));
    },
    function () {   // 바닥에서 뗀 테이프 (X 표시)
      function strip(a, seed) { var t1 = torn(0, 0, 22, 1, seed), l = t1.map(function (q) { var v = q.split(','); return (+v[1] - 62) + ',' + (+v[0] - 11); }), r = torn(0, 0, 22, 1, seed + 5).map(function (q) { var v = q.split(','); return (62 + +v[1]) + ',' + (+v[0] - 11); }).reverse(); return G('translate(100 76) rotate(' + a + ')', P(l.concat(r).join(' '), '#000', { opacity: .28, transform: 'translate(2 3)' }) + P(l.concat(r).join(' '), '#ebe4cf', { stroke: '#c8bf9f', 'stroke-width': .6 }) + L(-56, -7, 56, -7, '#fff', 1, { opacity: .5 }) + L(-50, 5, -20, 6, '#b5ac8c', .6) + L(10, -2, 40, -1, '#b5ac8c', .6) + C(-30, -2, 1, '#9a9175') + C(24, 6, 1.2, '#9a9175')); }
      return strip(42, 3) + strip(-40, 17);
    }
  ];

  /* ── 고은채 ── */
  A.c14 = [
    function () { return shadow(100, 136, 36) + shuttle(5); },                // 깃이 하나 빠진 셔틀콕
    function () {   // 지는 날의 머리끈
      var s = shadow(100, 126, 56) + E(100, 76, 46, 30, 'none', { stroke: '#b8455f', 'stroke-width': 10 }) + E(100, 76, 46, 30, 'none', { stroke: '#8e2f45', 'stroke-width': 10, 'stroke-dasharray': '2 5', opacity: .55 }) + E(100, 73, 46, 30, 'none', { stroke: '#e58aa0', 'stroke-width': 2, 'stroke-dasharray': '30 60', opacity: .8 });
      return s + G('rotate(-12 100 106)', R(92, 100, 16, 12, '#c9ced8', { rx: 2, stroke: '#6e7588', 'stroke-width': .8 }) + L(96, 101, 96, 111, '#6e7588', .6) + L(104, 101, 104, 111, '#6e7588', .6));
    },
    function () {   // 1000이 적힌 셔틀콕 (코르크에 숫자와 날짜)
      return shadow(100, 140, 40, 4) + G('rotate(180 100 75) translate(0 -8)', shuttle(-1, true)) + T(100, 40, '1000', 14, { a: 'middle', c: '#1c1b2a', f: HB, w: 700 }) + T(100, 50, '10. 21.', 8, { a: 'middle', c: '#1c1b2a' });
    },
    function () {   // 거북이 열쇠고리
      var s = shadow(104, 138, 44, 4) + C(100, 20, 12, 'none', { stroke: '#c9ced8', 'stroke-width': 3 }) + E(100, 37, 3.5, 6, 'none', { stroke: '#aeb4c2', 'stroke-width': 1.8 }) + E(100, 47, 3.5, 6, 'none', { stroke: '#aeb4c2', 'stroke-width': 1.8 }) + E(100, 57, 3.5, 6, 'none', { stroke: '#aeb4c2', 'stroke-width': 1.8 });
      s += E(72, 80, 9, 6, '#9bd48f', { transform: 'rotate(-30 72 80)' }) + E(72, 112, 9, 6, '#9bd48f', { transform: 'rotate(30 72 112)' }) + E(126, 80, 9, 6, '#9bd48f', { transform: 'rotate(30 126 80)' }) + E(126, 112, 9, 6, '#9bd48f', { transform: 'rotate(-30 126 112)' }) + P('62,96 50,92 50,100', '#9bd48f');
      s += C(142, 96, 12, '#9bd48f', { stroke: '#4e9a55', 'stroke-width': 1 }) + C(146, 93, 1.8, '#1c1b2a') + D('M144,100 q4,3 7,-1', 'none', { stroke: '#1c1b2a', 'stroke-width': 1, 'stroke-linecap': 'round' });
      s += E(98, 96, 34, 27, '#4ca768', { stroke: '#2f7a48', 'stroke-width': 1.4 }) + P('98,82 111,89 111,103 98,110 85,103 85,89', '#6fc486', { stroke: '#2f7a48', 'stroke-width': 1 });
      [[98, 82, 98, 70], [111, 89, 126, 82], [111, 103, 126, 110], [98, 110, 98, 122], [85, 103, 70, 110], [85, 89, 70, 82]].forEach(function (q) { s += L(q[0], q[1], q[2], q[3], '#2f7a48', 1); });
      return s + D('M76,84 Q88,72 104,72', 'none', { stroke: '#fff', 'stroke-width': 2, 'stroke-linecap': 'round', opacity: .4 });
    },
    function () {   // 그립 테이프 한 토막
      var s = shadow(100, 122, 60) + D('M146,54 C176,46 182,92 154,92 C138,92 136,70 150,68', 'none', { stroke: '#2a9a95', 'stroke-width': 11, 'stroke-linecap': 'round' }) + D('M146,54 C176,46 182,92 154,92 C138,92 136,70 150,68', 'none', { stroke: '#5fd0ca', 'stroke-width': 2, 'stroke-linecap': 'round', opacity: .6 }) +
        P('30,74 44,60 150,50 152,74 46,88', '#3fb8b2', { stroke: '#2a9a95', 'stroke-width': .8 });
      for (var i = 0; i < 12; i++) for (var j = 0; j < 2; j++) s += C(50 + i * 8.2, 66 - i * .78 + j * 9, 1.3, '#23837f');
      return s + L(46, 62, 148, 53, '#8fe3de', 1.2, { opacity: .7 });
    }
  ];

  /* ── 윤이서 ── */
  A.c02 = [
    function () {   // 800번대 스티커 (청구기호)
      return shadow(100, 136, 44) + rot(-6, R(64, 21, 76, 102, '#000', { opacity: .28, rx: 4 }) + R(62, 18, 76, 102, '#fbfaf5', { rx: 4, stroke: '#c9c9c9' }) + R(62, 18, 76, 14, '#d1494f', { rx: 4 }) + R(62, 26, 76, 6, '#d1494f') + L(62, 66, 138, 66, '#9a9aac', .8) + L(62, 94, 138, 94, '#9a9aac', .8) +
        T(100, 58, '800', 22, { f: PX, a: 'middle', c: '#1c1b2a' }) + T(100, 86, '농담', 15, { f: PX, a: 'middle', c: '#1c1b2a' }) + T(100, 111, 'ㅇ 1', 9, { f: PX, a: 'middle', c: '#55556a' }) + P('138,104 138,120 122,120', '#d8d4c4') + P('138,104 122,120 124,106', '#fff'));
    },
    function (c) {   // 이름이 적힌 책갈피 (뒷면에 내 이름과 날짜)
      var s = D('M100,20 C96,8 108,2 112,10', 'none', { stroke: '#b8455f', 'stroke-width': 1.6 }) + D('M112,10 l-3,14 M112,10 l0,15 M112,10 l3,14', 'none', { stroke: '#b8455f', 'stroke-width': 1.4, 'stroke-linecap': 'round' });
      s += R(76, 21, 52, 118, '#000', { opacity: .28, rx: 3 }) + R(74, 18, 52, 118, '#e6d7b4', { rx: 3, stroke: '#bfae84' }) + C(100, 27, 3, '#1e1b47') + R(79, 36, 42, 95, 'none', { stroke: '#bfae84', 'stroke-width': .6 });
      return shadow(104, 142, 36, 4) + rot(7, s + N(100, 78, c.me, 16, 40, { a: 'middle' }) + T(100, 98, '10. 14.', 14, { a: 'middle' }));
    },
    function () {   // 공책의 작은 열쇠 (붉은 실이 고리 구멍을 지나 매듭으로 묶여 있다)
      var TH = { stroke: '#c93a4c', 'stroke-width': 1.6, 'stroke-linecap': 'round' }, GD = '#d9b45a';
      var s = D('M61,79 C54,84.6 50,100 38,104 C27,107.4 19,98 19,86', 'none', TH);   // 고리 밑으로 빠져나간 쪽
      s += C(70, 75, 12, 'none', { stroke: GD, 'stroke-width': 5.6 }) + C(70, 75, 14.8, 'none', { stroke: '#9c7a2c', 'stroke-width': .8, opacity: .6 }) + C(70, 75, 9.2, 'none', { stroke: '#9c7a2c', 'stroke-width': .7, opacity: .5 }) +
        R(84, 72.4, 50, 5.2, GD, { rx: 2 }) + R(84.6, 75.8, 49, 1.8, '#9c7a2c', { opacity: .5 }) + R(86, 70.4, 3.6, 9.2, '#c9a24a', { rx: 1, stroke: '#9c7a2c', 'stroke-width': .5 }) + R(119, 77, 5, 7, GD) + R(127.4, 77, 5, 10, GD) +
        D('M60.4,68.4 A12,12 0 0 1 73,63.4', 'none', { stroke: '#fff', 'stroke-width': 1.5, 'stroke-linecap': 'round', opacity: .7 });
      s += D('M65,74.4 C56,70 44,60 34,62 C24,64 17.4,74 19,86', 'none', TH);   // 고리 위를 넘어 구멍으로 들어간 쪽
      s += D('M19,86 q-6.4,2.6 -9,8.6 M19,86 q-1.4,7 1.6,12', 'none', TH) + E(19, 86, 2.7, 2.3, '#a82c3d');
      return shadow(104, 128, 54) + G('translate(22 8)', rot(18, s));
    },
    function (c) {   // 제목 없는 대출 카드
      var s = sheet(22, 22, 156, 106, { f: '#f3e9c9' }) + T(30, 40, '책 이름', 7, { f: PX, c: '#55556a' }) + L(64, 42, 170, 42, '#8a7a45', .8) + L(26, 52, 174, 52, '#8a7a45', 1);
      s += T(30, 64, '빌린 날', 7, { f: PX, c: '#55556a' }) + T(82, 64, '빌려 간 사람', 7, { f: PX, c: '#55556a' });
      [70, 90, 110].forEach(function (y) { s += L(26, y, 174, y, '#b5a877', .6); });
      s += L(76, 52, 76, 124, '#b5a877', .6) + T(32, 86, '10. 14.', 13.5) + T(84, 86, '윤이서', 15) + T(32, 106, '10. 21.', 13.5, { f: HB, c: PEN }) + N(84, 106, c.me, 14, 84, { f: HB, c: PEN });
      return rot(-3, s);
    },
    function () {   // 첫 쪽을 쓴 새 공책
      var s = R(16, 25, 172, 106, '#000', { opacity: .28, rx: 4 }) + R(14, 22, 172, 106, '#2f6b5e', { rx: 4 }) + R(18, 26, 80, 98, '#3b8474', { rx: 2 }) + R(102, 26, 80, 98, PAPER, { rx: 2 });
      for (var y = 42; y < 120; y += 13) s += L(106, y, 178, y, LINE, .7);
      s += R(98, 22, 4, 106, '#1e4a40') + T(108, 53, '다 쓰면', 13.5) + T(108, 66, '맨 아래 칸에.', 13.5) + T(108, 92, '다음 사람을 위해.', 12.5);
      return rot(2, s);
    }
  ];

  /* ── 민시우 ── */
  A.c10 = [
    function () {   // 대필 견본 세 줄
      var s = sheet(36, 8, 128, 134, { f: '#f6efdc', rule: 26, top: 50, lc: '#d9b0a0' }) + T(46, 26, '대필 견본', 7, { f: PX, c: '#8a6a5a' });
      return rot(-2, s + T(48, 46, '늦어서 미안.', 19) + T(48, 72, '풀다가 왔어.', 19) + T(48, 98, '한 문제만 더.', 19));
    },
    function () {   // 밀랍 토막 (한쪽은 반듯하게 잘린 면, 한쪽은 녹아서 둥글게 흘러내리다 굳은 끝)
      var BD = 'M56,62 L118,62 C126,61 132,64 135,69 C138,74 137,80 133,83 C131.4,84.6 129.4,85.4 127.6,85.4 C128,90.4 127,96 123.6,96.4 C120.4,96.8 119,91 119.6,86 L56,86 Z';
      var s = D(BD, '#000', { opacity: .28, transform: 'translate(2 4)' }) + D(BD, '#b3202c', { stroke: '#7d121c', 'stroke-width': 1, 'stroke-linejoin': 'round' }) +
        R(57, 78.4, 62, 7, '#8f1722', { opacity: .55 }) + R(60, 64.6, 56, 4.2, '#e2566a', { rx: 2.1, opacity: .75 }) + L(77, 62.6, 77, 85.4, '#7d121c', .8, { opacity: .45 }) + L(98, 62.6, 98, 85.4, '#7d121c', .8, { opacity: .45 }) +
        D('M121,65.4 C127,64.6 131.6,68 132.8,73', 'none', { stroke: '#f08a98', 'stroke-width': 1.6, 'stroke-linecap': 'round', opacity: .85 }) + C(122.6, 91.4, 1, '#f08a98', { opacity: .85 }) +
        E(56, 74, 3.8, 12, '#96212c', { stroke: '#7d121c', 'stroke-width': 1 }) + E(55.6, 74, 2, 9.2, '#c4505c', { opacity: .55 });
      return shadow(100, 128, 54) + G('translate(100 73) rotate(-16) scale(1.16) translate(-96 -76)', s) + E(138, 121.6, 6.2, 3.3, '#b3202c', { stroke: '#7d121c', 'stroke-width': .8 }) + E(136.4, 120.5, 2, .9, '#f08a98', { opacity: .85 });
    },
    function () {   // 닳은 봉투 (안은 비어 있음)
      var s = R(30, 47, 144, 86, '#000', { opacity: .28 }) + P('28,44 172,44 100,6', '#e2d6b6', { stroke: '#bfae84' }) + R(28, 44, 144, 86, '#efe5c9', { stroke: '#bfae84' }) + P('28,44 172,44 100,92', '#cdbf99') + P('28,130 84,84 100,92 116,84 172,130', '#f4ecd4', { stroke: '#bfae84', 'stroke-width': .8 });
      [[28, 44], [172, 44], [28, 130], [172, 130]].forEach(function (q, i) { var sx = i % 2 ? -1 : 1, sy = i < 2 ? 1 : -1; s += P(q[0] + ',' + q[1] + ' ' + (q[0] + sx * 12) + ',' + q[1] + ' ' + q[0] + ',' + (q[1] + sy * 12), '#fbf7ea') + L(q[0] + sx * 3, q[1] + sy * 9, q[0] + sx * 9, q[1] + sy * 3, '#bfae84', .6) + L(q[0] + sx * 2, q[1] + sy * 5, q[0] + sx * 5, q[1] + sy * 2, '#bfae84', .6); });
      return rot(3, s + L(40, 130, 90, 130, '#fbf7ea', 1.6) + L(120, 44, 160, 44, '#fbf7ea', 1.6));
    },
    function () {   // 문집 교정지 (빨간 펜 ‘재수록’)
      var s = sheet(34, 6, 132, 138, { f: '#f7f5ee' }) + T(42, 20, '문집 · 교정지', 7, { f: PX, c: '#55556a' }) + L(40, 25, 160, 25, '#55556a', .7) + bars(44, 36, 76, 4, 8, '#8a8a9a', 2) + bars(44, 76, 76, 3, 8, '#8a8a9a', 9) + bars(44, 108, 76, 3, 8, '#8a8a9a', 4);
      s += E(80, 85, 42, 7, 'none', { stroke: RED, 'stroke-width': 1.5, transform: 'rotate(-2 80 85)' }) + D('M122,84 C132,80 134,70 138,62', 'none', { stroke: RED, 'stroke-width': 1.3, 'stroke-linecap': 'round' }) + T(126, 56, '재수록', 15, { c: RED }) + D('M60,116 l3,-5 l3,5', 'none', { stroke: RED, 'stroke-width': 1.2 });
      return rot(2, s);
    },
    function (c) {   // 독자 카드 1번
      var s = sheet(18, 26, 164, 100, { f: '#f1e7c6' }) + R(23, 31, 154, 90, 'none', { stroke: '#8a7a45', 'stroke-width': .8 }) + T(30, 48, '독자 카드', 10, { f: PR, w: 700, c: '#2a2a3a' }) + T(170, 49, 'No. 1', 12, { f: PX, c: RED, a: 'end' }) + L(28, 54, 172, 54, '#8a7a45', .8);
      return rot(-3, s + N(30, 72, c.me, 17, 130) + T(30, 92, '혜택: 초고를 제일 먼저 읽음.', 13) + T(30, 110, '의무: 읽고 아무 말도 안 함.', 13));
    }
  ];

  /* ── 유건 ── */
  A.c15 = [
    function () {   // 걸음 수 쪽지
      var s = sheet(28, 18, 144, 114) + T(38, 40, '교실 → 구석 자리', 15) + T(38, 66, '나   32걸음', 17) + T(38, 90, '너   36걸음', 17, { c: PEN });
      for (var i = 0; i < 7; i++) s += E(44 + i * 18, 112 + (i % 2 ? 6 : 0), 4.5, 2.6, PENCIL, { opacity: .6, transform: 'rotate(-12 ' + (44 + i * 18) + ' ' + (112 + (i % 2 ? 6 : 0)) + ')' });
      return rot(-3, s);
    },
    function () {   // 비상구 스티커 (초록색 달리는 사람)
      var w = { stroke: '#fff', 'stroke-width': 8, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' };
      return shadow(100, 128, 62) + rot(4, R(30, 30, 140, 90, '#fff', { rx: 8 }) + R(34, 34, 132, 82, '#1fa35b', { rx: 5 }) + R(124, 44, 32, 62, '#fff', { rx: 1 }) + R(129, 49, 22, 57, '#1fa35b') +
        C(90, 52, 7.5, '#fff') + D('M88,64 L76,84 L94,92 L100,108', 'none', w) + D('M76,84 L62,96 L46,96', 'none', w) + D('M88,66 L70,66 L60,78', 'none', w) + D('M90,66 L104,76 L118,72', 'none', w));
    },
    function () {   // 지도 사본 (군데군데 비어 있음)
      var s = sheet(26, 12, 148, 126, { f: '#efefea' }) + mazeMap(36, 22, 128, 100, [10, 11, 18, 19, 29, 30, 37, 44], 21, '#4a4a5c');
      return rot(-2, s + T(84, 60, '?', 15, { c: PENCIL, a: 'middle' }) + T(138, 90, '?', 15, { c: PENCIL, a: 'middle' }));
    },
    function () {   // 쓰지 않는 지우개 (한쪽만 닳음)
      return shadow(100, 124, 56) + rot(-14, D('M48,84 Q46,60 70,56 L150,56 Q154,56 154,60 L154,92 Q154,96 150,96 L58,96 Q48,96 48,84 Z', '#000', { opacity: .28, transform: 'translate(2 3)' }) + D('M48,84 Q46,60 70,56 L150,56 Q154,56 154,60 L154,92 Q154,96 150,96 L58,96 Q48,96 48,84 Z', '#f6f3ec', { stroke: '#c9c5b8' }) +
        D('M50,82 Q50,64 68,60', 'none', { stroke: '#8a8a96', 'stroke-width': 3, 'stroke-linecap': 'round', opacity: .5 }) + D('M54,88 Q56,72 66,66', 'none', { stroke: '#8a8a96', 'stroke-width': 1.4, 'stroke-linecap': 'round', opacity: .4 }) +
        R(86, 54, 70, 44, '#3d6fb5', { rx: 2 }) + R(86, 62, 70, 5, '#fff', { opacity: .9 }) + R(86, 86, 70, 3, '#fff', { opacity: .9 }) + T(121, 81, 'ERASER', 9, { f: PX, c: '#fff', a: 'middle' }));
    },
    function () {   // 별표가 있는 지도 (별표 옆에 새로 그린 방. 의자 둘, 문은 없이 트여 있음)
      var s = sheet(26, 12, 148, 126, { f: '#f4eedd' }) + mazeMap(36, 22, 128, 100, [21, 22], 33, '#4a4a5c');
      s += R(118, 54, 34, 30, '#f4eedd') + D('M136,82 L150,82 L150,56 L120,56 L120,82 L128,82', 'none', { stroke: PEN, 'stroke-width': 1.6, 'stroke-linejoin': 'round' }) +
        R(125, 64, 7, 7, 'none', { stroke: PEN, 'stroke-width': 1.1 }) + L(125, 62, 132, 62, PEN, 1.3) + R(138, 64, 7, 7, 'none', { stroke: PEN, 'stroke-width': 1.1 }) + L(138, 62, 145, 62, PEN, 1.3) +
        D('M106,60 l3.2,6.6 7.2,1 -5.2,5 1.3,7.2 -6.5,-3.5 -6.5,3.5 1.3,-7.2 -5.2,-5 7.2,-1 Z', RED, { stroke: '#8f1722', 'stroke-width': .6 });
      return rot(2, s);
    }
  ];

  /* ── 주하린 ── */
  A.c04 = [
    function () {   // 다 쓴 물감 튜브 (납작해진 꼬리를 끝에서부터 어깨 가까이까지 돌돌 말아 올림. 옆에서 본 모습)
      var i, t, r, a, sp = '', cx = 114, cy = 76.4;
      for (i = 0; i <= 96; i++) { t = i / 96 * Math.PI * 6.4; r = 14.6 - t * .62; a = Math.PI / 2 - t; sp += (i ? 'L' : 'M') + (cx + r * Math.cos(a)).toFixed(1) + ',' + (cy + r * Math.sin(a)).toFixed(1); }
      var s = R(36, 63, 15, 22, '#23222e', { rx: 2 }) + L(40, 63.6, 40, 84.4, '#44435a', 1) + L(44, 63.6, 44, 84.4, '#44435a', 1) + L(48, 63.6, 48, 84.4, '#44435a', 1) + P('51,66 64,56 64,92 51,82', '#c9ced8', { stroke: '#8e95a6', 'stroke-width': .8, 'stroke-linejoin': 'round' }) +
        D('M64,56 C74,56.6 87,61 99.6,69.4 L114,92 L64,92 Z', '#2f6fd6', { stroke: '#1f4fa3', 'stroke-width': .8, 'stroke-linejoin': 'round' }) + D('M66,58.4 C75,59.2 86,63 96,69.4', 'none', { stroke: '#8fb6f2', 'stroke-width': 1.4, 'stroke-linecap': 'round' }) + R(64, 87.6, 44, 4, '#1f4fa3', { opacity: .35 }) +
        D('M92,69 l4,19 M86,72 l2.6,15', 'none', { stroke: '#1f4fa3', 'stroke-width': .8, 'stroke-linecap': 'round', opacity: .6 }) + D('M94.2,69.6 l3.6,17', 'none', { stroke: '#8fb6f2', 'stroke-width': .7, 'stroke-linecap': 'round', opacity: .6 }) +
        G('rotate(9 77 72)', R(66.4, 65, 20.6, 11.6, '#fff', { rx: 1 }) + T(76.7, 73, 'COBALT', 4.2, { f: PX, c: '#1f4fa3', a: 'middle' })) +
        C(cx, cy, 14.6, '#c3c9d4', { stroke: '#2f6fd6', 'stroke-width': 2.6 }) + C(cx, cy, 16, 'none', { stroke: '#1f4fa3', 'stroke-width': .8 }) + D(sp, 'none', { stroke: '#5d6578', 'stroke-width': 1, 'stroke-linecap': 'round' }) + C(cx, cy, 1.4, '#5d6578');
      return shadow(100, 124, 50) + G('translate(17 0)', rot(-10, s, 83, 75));
    },
    function () {   // 색 견본 카드 (뒷면에 색 이름)
      var g = 'kg' + (++uid);
      return '<defs><linearGradient id="' + g + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f7c873"/><stop offset=".6" stop-color="#f0a271"/><stop offset="1" stop-color="#d98a8f"/></linearGradient></defs>' + shadow(100, 138, 60) +
        rot(7, R(110, 21, 76, 112, '#000', { opacity: .28, rx: 3 }) + R(108, 18, 76, 112, '#fbfaf5', { rx: 3, stroke: '#cfcfcf' }) + T(116, 62, '4시 37분,', 16) + T(116, 82, '거의 다', 16) + T(116, 100, '푼 색', 16), 146, 75) +
        rot(-7, R(22, 21, 78, 112, '#000', { opacity: .28, rx: 3 }) + R(20, 18, 78, 112, '#fbfaf5', { rx: 3, stroke: '#cfcfcf' }) + R(26, 24, 66, 82, 'url(#' + g + ')') + bars(26, 114, 40, 2, 6, '#9a9aa8', 3), 59, 75);
    },
    function () {   // 오려 낸 한 칸 (칠하지 않은 칸)
      return shadow(100, 130, 46) + rot(7, P('54,31 148,27 152,123 58,127', '#000', { opacity: .28, transform: 'translate(2 3)' }) + P('54,31 148,27 152,123 58,127', '#fbfaf3', { stroke: '#d5d0c0', 'stroke-width': .8 }) +
        P('54,31 148,27 148,31 55,35', '#5f8fd9', { opacity: .75 }) + P('54,31 58,31 61,127 58,127', '#f0a271', { opacity: .75 }) + P('148,27 152,123 148,123 145,28', '#8fc49a', { opacity: .7 }) + P('58,127 152,123 152,120 58,123', '#d98a8f', { opacity: .7 }) +
        R(62, 38, 82, 82, 'none', { stroke: '#a9a9b0', 'stroke-width': .8, transform: 'rotate(-2 103 79)' }));
    },
    function () {   // 여벌 프리즘 (무지개)
      var cols = ['#e5484d', '#f08b3c', '#f2d04a', '#59b86a', '#4a8fe0', '#7b5fd0'], s = shadow(96, 130, 48) + L(8, 96, 78, 74, '#fff', 2.4, { opacity: .9 });
      cols.forEach(function (c, i) { s += P('112,70 196,' + (58 + i * 11) + ' 196,' + (69 + i * 11), c, { opacity: .85 }); });
      return s + P('92,22 44,118 140,118', '#bfe0ff', { 'fill-opacity': .22, stroke: '#d6ebff', 'stroke-width': 2, 'stroke-linejoin': 'round' }) + P('92,22 140,118 156,104 108,14', '#bfe0ff', { 'fill-opacity': .12, stroke: '#d6ebff', 'stroke-width': 1.4, 'stroke-linejoin': 'round' }) + L(92, 22, 108, 14, '#d6ebff', 1.4) + L(64, 96, 82, 60, '#fff', 2.4, { opacity: .55 });
    },
    function () {   // 서명한 엽서 그림 (빈 칸이 없는 수채화)
      var g = 'kg' + (++uid);
      var s = '<defs><linearGradient id="' + g + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5a6fc0"/><stop offset=".45" stop-color="#b98ac4"/><stop offset=".75" stop-color="#f2a77a"/><stop offset="1" stop-color="#f7d58a"/></linearGradient></defs>' +
        R(22, 29, 160, 100, '#000', { opacity: .28, rx: 2 }) + R(20, 26, 160, 100, '#fbfaf3', { rx: 2, stroke: '#d5d0c0' }) + '<svg x="26" y="32" width="148" height="88" viewBox="0 0 148 88" overflow="hidden">' + R(0, 0, 148, 88, 'url(#' + g + ')') +
        C(104, 62, 13, '#fff3c4', { opacity: .9 }) + C(104, 62, 22, '#fff3c4', { opacity: .25 }) + E(30, 18, 26, 8, '#fff', { opacity: .18 }) + E(90, 28, 34, 7, '#fff', { opacity: .14 }) + E(126, 12, 20, 6, '#fff', { opacity: .16 }) +
        P('0,70 16,70 16,58 34,58 34,66 52,66 52,52 70,52 70,68 96,68 96,60 118,60 118,70 148,70 148,88 0,88', '#3b3466', { opacity: .92 }) + R(22, 62, 4, 4, '#f7d58a') + R(58, 58, 4, 4, '#f7d58a') + R(102, 66, 4, 4, '#f7d58a') + R(60, 72, 4, 4, '#f7d58a') + '</svg>';
      return rot(-3, s + T(168, 114, '하린  10. 27.', 10, { a: 'end', c: '#fff' }));
    }
  ];

  /* ── 은하준 ── */
  A.c11 = [
    function () {   // 별 모양 귤껍질 (다섯 갈래, 말린 것)
      var s = shadow(100, 138, 50, 4), i, a;
      for (i = 0; i < 5; i++) { a = i * 72; s += G('rotate(' + a + ' 100 76)', D('M100,76 C82,62 84,30 100,12 C116,30 118,62 100,76 Z', '#f0962a', { stroke: '#c56f12', 'stroke-width': 1 }) + D('M100,70 C90,58 91,36 100,22 C109,36 110,58 100,70 Z', '#f7e3b4', { opacity: .92 }) + L(100, 66, 100, 28, '#e6c98a', .8)); }
      return s + C(100, 76, 7, '#f7e3b4', { stroke: '#e6c98a' }) + C(100, 76, 2.4, '#8a9a4a');
    },
    function () {   // 별자리판 (오늘 날짜에 맞춤)
      var s = shadow(100, 142, 50, 4) + C(100, 74, 62, '#e9dcc0', { stroke: '#bfae84' }) + C(100, 74, 52, '#1b2a5a'), i, a;
      for (i = 0; i < 48; i++) { a = i * Math.PI / 24; s += L(100 + Math.sin(a) * 53, 74 - Math.cos(a) * 53, 100 + Math.sin(a) * (i % 4 ? 57 : 60), 74 - Math.cos(a) * (i % 4 ? 57 : 60), '#6b5a2e', .6); }
      s += E(100, 82, 40, 30, '#24397a', { stroke: '#e9dcc0', 'stroke-width': 1.4 });
      var st = [[78, 74], [88, 66], [100, 72], [112, 64], [122, 74], [92, 92], [108, 96], [118, 88], [74, 90]];
      s += D('M78,74 L88,66 L100,72 L112,64 L122,74 M92,92 L108,96 L118,88', 'none', { stroke: '#8fb0ea', 'stroke-width': .6, opacity: .8 });
      st.forEach(function (q, k) { s += C(q[0], q[1], k % 3 ? 1.3 : 2, '#fff7c9'); });
      return s + C(100, 74, 2.6, '#c9ced8', { stroke: '#6e7588', 'stroke-width': .6 }) + P('100,14 96,6 104,6', RED) + T(100, 34, '10월 27일', 7, { f: PX, c: '#e9dcc0', a: 'middle' });
    },
    function () {   // 관측 일지 표지 사본 (‘관측자 2명’)
      var s = sheet(38, 6, 124, 138, { f: '#e9e9e4' }) + R(46, 14, 108, 122, 'none', { stroke: '#55556a', 'stroke-width': 1 }) + T(100, 42, '관측 일지', 15, { f: PR, w: 700, a: 'middle', c: '#2a2a3a' }) + T(100, 56, '천문부', 8, { f: PX, a: 'middle', c: '#55556a' }) + C(100, 84, 17, 'none', { stroke: '#55556a', 'stroke-width': .8 });
      [[92, 80], [100, 90], [108, 78], [104, 86], [96, 92]].forEach(function (q) { s += C(q[0], q[1], 1.2, '#2a2a3a'); });
      return rot(-2, s + L(60, 124, 140, 124, '#55556a', .7) + T(100, 121, '관측자 2명', 16, { a: 'middle' }));
    },
    function () {   // 이번 달 모집 공고 (맨 아래 작은 글씨)
      var s = sheet(34, 8, 132, 134, { f: '#f2eede' }) + R(52, 2, 22, 10, '#e9dcc0', { opacity: .85, transform: 'rotate(-6 63 7)' }) + R(126, 2, 22, 10, '#e9dcc0', { opacity: .85, transform: 'rotate(5 137 7)' }) + T(100, 34, '천문부 부원 모집', 11, { f: PX, a: 'middle', c: '#1b2a5a' });
      s += D('M100,44 l2.6,5.4 5.9,.8 -4.3,4.1 1,5.9 -5.2,-2.8 -5.2,2.8 1,-5.9 -4.3,-4.1 5.9,-.8 Z', '#f2c230', { stroke: '#b98512', 'stroke-width': .6 }) + bars(50, 72, 100, 3, 8, '#8a8a9a', 6) + L(44, 104, 156, 104, '#8a8a9a', .6, { 'stroke-dasharray': '2 2' });
      return rot(2, s + T(100, 122, '한 명 왔음. 자리 더 있음.', 14, { a: 'middle', c: PEN }));
    },
    function () {   // 좌표 쪽지
      var s = sheet(28, 20, 144, 110, { f: '#f7f0d6' }) + R(40, 32, 44, 56, 'none', { stroke: INK, 'stroke-width': 1.4 }) + L(62, 32, 62, 88, INK, 1.2) + L(40, 60, 84, 60, INK, 1.2) + C(48, 42, 1.8, INK) + C(48, 42, 6, 'none', { stroke: RED, 'stroke-width': 1.3 }) + C(72, 50, 1, INK) + C(54, 74, 1, INK) + C(76, 78, 1, INK);
      return rot(-3, s + T(94, 52, '밤 9시 12분', 17) + T(94, 74, '계단참 창문', 15) + T(94, 92, '왼쪽 위', 15) + scrib(40, 112, 118, PENCIL, 8, .9));
    }
  ];

  /* ── 라이벌에게 받는 것 (c01 = 이준이 준 것, c16 = 지안이 준 것) ── */
  function scoreTable(c) {   // 승부 기록표 (글씨가 둘)
    var s = sheet(34, 6, 132, 138) + T(100, 22, '승부 기록표', 14, { a: 'middle' }) + L(40, 27, 160, 27, INK, 1) + T(46, 40, '날짜', 7, { f: PX, c: '#55556a' }) + N(104, 41, c.who1, 13, 34, { a: 'middle' }) + N(140, 41, c.me1, 13, 34, { a: 'middle', f: HB, c: PEN });
    var rows = [['10. 2.', '승', '패', 0], ['10. 6.', '승', '패', 0], ['10. 9.', '패', '승', 0], ['10. 14.', '패', '승', 1], ['10. 19.', '승', '패', 1], ['10. 23.', '패', '승', 1]];
    rows.forEach(function (r, i) { var y = 58 + i * 14.5, o = r[3] ? { f: HB, c: PEN } : {}; s += L(40, y - 12, 160, y - 12, '#b5b5c2', .6) + T(46, y, r[0], 12.5, o) + T(104, y, r[1], 13.5, { a: 'middle', f: o.f, c: r[1] === '승' ? RED : (o.c || INK) }) + T(140, y, r[2], 13.5, { a: 'middle', f: o.f, c: r[2] === '승' ? RED : (o.c || INK) }); });
    return rot(-2, s + L(84, 30, 84, 136, '#b5b5c2', .6) + L(122, 30, 122, 136, '#b5b5c2', .6));
  }
  function folded() {   // 펴지 않은 종이 (접힌 채 그대로)
    return shadow(100, 128, 52) + rot(9, R(52, 44, 100, 70, '#000', { opacity: .28, transform: 'translate(2 3)' }) + P('52,48 152,44 152,112 52,116', '#e6dfc9', { stroke: EDGE }) + P('52,46 150,42 152,110 54,114', '#efe8d4', { stroke: EDGE }) + P('52,44 148,40 150,108 54,112', PAPER, { stroke: EDGE }) + L(52, 44, 54, 112, '#bfb596', 1.2) + L(100, 42, 102, 110, '#e3dbc3', 1) + P('148,40 150,108 138,108 136,41', '#e9e1cb', { opacity: .7 }));
  }
  A.c01 = [
    function () {   // 날아온 도전장 (종이비행기)
      var o = { stroke: '#a99f80', 'stroke-width': .8, 'stroke-linejoin': 'round' };
      return shadow(100, 138, 62) + P('188,28 84,100 122,134', '#d9d0b5', o) + P('188,28 84,100 96,124', '#bfb593', o) + P('188,28 14,82 84,100', '#f6f0df', o) +
        L(188, 28, 50, 91, '#d8cfb4', .7) + L(188, 28, 104, 117, '#b5ab8b', .7) + T(58, 88, '오늘 3문제.', 14, { r: -19 }) + T(110, 112, '도망 금지.', 11.5, { r: -40, c: RED });
    },
    function () {   // 포스트잇 한 뭉치
      return shadow(104, 134, 52) + rot(-6, P('56,116 146,116 154,126 64,126', '#c9ae2f') + P('146,30 154,40 154,126 146,116', '#b89c22') + L(60, 121, 150, 121, '#a88c1a', .6) + L(150, 36, 150, 121, '#a88c1a', .6) + R(56, 28, 90, 88, '#f7df5e') + R(56, 28, 90, 14, '#f2d444') + P('146,116 126,116 146,98', '#e3c63a') + P('126,116 146,98 130,102', '#fbeb8a'));
    },
    scoreTable, folded,
    function () {   // 마지막 줄 (두 칸에 같은 숫자, 그 밑에 ‘다음에도’)
      var top = torn(18, 44, 164, 1, 6);
      var s = P(top.concat(['184,115', '20,115']).join(' '), '#000', { opacity: .28 }) + P(top.concat(['182,112', '18,112']).join(' '), PAPER, { stroke: EDGE }) + L(22, 78, 178, 78, '#b5b5c2', .8) + L(84, 48, 84, 78, '#b5b5c2', .8) + L(132, 48, 132, 78, '#b5b5c2', .8);
      return rot(-3, s + T(30, 70, '11. 17.', 14) + T(108, 72, '3', 22, { a: 'middle' }) + T(156, 72, '3', 22, { a: 'middle', f: HB, c: PEN }) + T(100, 102, '다음에도', 18, { a: 'middle' }));
    }
  ];
  A.c16 = [
    function () {   // 교실 지도 (‘도전은 이쪽으로’)
      var s = sheet(28, 10, 144, 130) + R(76, 18, 48, 10, 'none', { stroke: PENCIL, 'stroke-width': 1 }) + T(100, 26, '칠판', 7, { a: 'middle', c: PENCIL }), i, j;
      for (i = 0; i < 5; i++) for (j = 0; j < 4; j++) s += R(40 + i * 25, 38 + j * 19, 18, 11, (i === 1 && j === 3) ? '#f2d86a' : (i === 3 && j === 1) ? '#f3c9cf' : 'none', { stroke: PENCIL, 'stroke-width': 1, rx: 1 });
      s += D('M74,96 C74,72 100,84 114,68', 'none', { stroke: RED, 'stroke-width': 1.8, 'stroke-linecap': 'round' }) + P('118,63 110,65 115,72', RED) + T(100, 128, '도전은 이쪽으로', 15, { a: 'middle', c: RED });
      return rot(-2, s);
    },
    function () {   // 초록 형광펜 (반쯤 닳음)
      return shadow(100, 126, 60) + P('26,104 150,104 154,116 30,116', '#7bea6a', { opacity: .5 }) + rot(-16, R(36, 65, 130, 26, '#000', { opacity: .28, rx: 6 }) + R(64, 62, 96, 26, '#49c95a', { rx: 5, stroke: '#2f9a40' }) + R(34, 60, 36, 30, '#2f9a40', { rx: 5 }) + R(40, 62, 3, 26, '#49c95a', { opacity: .6 }) + R(46, 62, 3, 26, '#49c95a', { opacity: .6 }) + P('160,66 172,70 172,82 160,84', '#23222e') + P('172,70 180,74 180,80 172,82', '#7bea6a') +
        R(84, 68, 56, 10, '#fff', { rx: 3, opacity: .9 }) + R(84, 68, 28, 10, '#7bea6a', { rx: 3 }) + L(70, 65, 156, 65, '#b6f2ae', 1.2, { opacity: .8 }));
    },
    scoreTable, folded,
    function () {   // 다 그린 학교 지도 (열네 군데 표시, ‘같이 걸은 길’)
      var s = sheet(20, 10, 160, 130) + R(30, 20, 64, 26, 'none', { stroke: PENCIL, 'stroke-width': 1 }) + R(104, 20, 36, 20, 'none', { stroke: PENCIL, 'stroke-width': 1 }) + R(30, 56, 30, 40, 'none', { stroke: PENCIL, 'stroke-width': 1 }) + R(70, 56, 34, 24, 'none', { stroke: PENCIL, 'stroke-width': 1 }) + E(140, 76, 28, 18, 'none', { stroke: PENCIL, 'stroke-width': 1 }) + E(140, 76, 20, 11, 'none', { stroke: PENCIL, 'stroke-width': .7 }) + R(70, 88, 34, 18, 'none', { stroke: PENCIL, 'stroke-width': 1 });
      var pt = [[40, 30], [58, 38], [80, 28], [112, 30], [130, 34], [150, 58], [160, 80], [134, 92], [96, 98], [84, 70], [64, 66], [44, 62], [38, 84], [54, 104]];
      s += D('M' + pt.map(function (q) { return q.join(','); }).join(' L'), 'none', { stroke: RED, 'stroke-width': 1.5, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' });
      pt.forEach(function (q) { s += C(q[0], q[1], 2.3, '#fff', { stroke: RED, 'stroke-width': 1.2 }); });
      return rot(2, s + L(32, 126, 52, 126, RED, 1.5) + T(58, 130, '같이 걸은 길', 14));
    }
  ];

  function svg(inner, cls) { return '<svg class="' + (cls || 'kart') + '" viewBox="0 0 200 150" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' + inner + '</svg>'; }
  window.KART = {
    has: function (id, k) { return !!(A[id] && A[id][k]); },
    draw: function (id, k, ctx, cls) {
      if (!A[id] || !A[id][k]) return null;
      var r = A[id][k](ctx || { me: '', me1: '', who: '', who1: '' });
      if (typeof r === 'string') return { a: svg(r, cls), b: null };
      return { a: svg(r.a, cls), b: svg(r.b, cls) };
    }
  };
})();
