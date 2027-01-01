// LIMIT 웹판 · 진엔딩 「찢겨 나간 한 장」의 놀이와 그림
//   400걸음: 누르고 있으면 걷고, 떼면 모든 것이 멈춘다(흩날리던 것까지). 틀리는 일도 지는 일도 없다.
//     되걷는 길에서는 카메라가 뒤에 있어 모두의 등만 보이고, 앞으로 걷는 길에서는 카메라가 앞에 있어 모두의 얼굴이 보인다.
//   옥상: 빈자리에 앉으면 라이벌의 피아노가 나오고, 별똥별 하나가 지나간다. 그 모습이 즉석사진으로 남는다.
// 글은 truth.js 에 있고, 이 파일은 그림과 손짓만 맡는다. 사람 그림은 옷장의 서 있는 그림(img/stand, img/wear)을 그대로 쓴다.
(function () {
  'use strict';
  var PI = Math.PI, DAY = .16;                                   // 하루 = 0.16 (사람 키가 1.7)
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function mix(a, b, k) { return a + (b - a) * k; }
  function ease(k) { k = clamp(k, 0, 1); return k * k * (3 - 2 * k); }
  function hex(c) { return [parseInt(c.slice(1, 3), 16), parseInt(c.slice(3, 5), 16), parseInt(c.slice(5, 7), 16)]; }
  function rgb(a, al) { return 'rgba(' + Math.round(a[0]) + ',' + Math.round(a[1]) + ',' + Math.round(a[2]) + ',' + (al === undefined ? 1 : al) + ')'; }
  function mixc(a, b, k) { return [mix(a[0], b[0], k), mix(a[1], b[1], k), mix(a[2], b[2], k)]; }
  function seed(s) { return function () { s = (s * 16807) % 2147483647; return s / 2147483647; }; }

  /* 하늘과 땅의 색: [며칠째, 위, 가운데, 지평선, 땅 먼 쪽, 땅 가까운 쪽]. 되걸을 때는 푸른 잿빛, 앞으로 걸을 때는 제 색. */
  var GREY = [[0, '#0b0e1c', '#171b30', '#2b3048', '#232840', '#0c0f1c'], [60, '#14182a', '#262b42', '#4a4f66', '#363b52', '#12162a'], [110, '#171c2c', '#2c3448', '#566072', '#3c4558', '#141a2a'],
    [180, '#1c2130', '#373d50', '#6a6f82', '#4a4f62', '#181c2c'], [250, '#20232f', '#454858', '#868798', '#5d5f70', '#1c1e2c'], [320, '#1a1e2c', '#363c50', '#74798c', '#5a6074', '#1a1e2e'], [400, '#14131f', '#2c2838', '#5a4e58', '#3d3644', '#15131f']];
  var COLR = [[0, '#f4a66a', '#f7c58c', '#fde6b8', '#c9a27c', '#7a5c58'], [50, '#86b4e6', '#b4d2f0', '#f3e6d6', '#c7b9a6', '#7c7a86'], [110, '#8fb7e0', '#c3dcf2', '#f5f3f2', '#e2e6ee', '#a5b2c8'],
    [150, '#7fb8ea', '#bfe0f4', '#ffdfe6', '#cfc6b4', '#8a8a78'], [215, '#4ea6e6', '#9cd6f4', '#e6f6e0', '#9fc58c', '#4f7c58'], [285, '#3f94dc', '#88cbee', '#e4f3e4', '#8dbb86', '#44705a'],
    [335, '#5b86cc', '#a7bfe6', '#fbdcae', '#c2a074', '#6d5a56'], [375, '#3b3f7e', '#8b6aa0', '#f2a87c', '#8a6470', '#3c3450'], [399, '#0a1030', '#1b2558', '#4b4a86', '#2c2f58', '#12142c']];
  function pal(T, d) {
    var i = 1; while (i < T.length - 1 && T[i][0] < d) i++;
    var a = T[i - 1], b = T[i], k = clamp((d - a[0]) / (b[0] - a[0]), 0, 1), o = []; for (var j = 1; j < 6; j++) o.push(mixc(hex(a[j]), hex(b[j]), k)); return o;
  }

  window.WALK400 = function (env) {
    var SND = env.SND, DPR = Math.min(2, window.devicePixelRatio || 1), IMG = {}, SP = {};

    /* ── 사람 그림 ── */
    function load(src) { return IMG[src] || (IMG[src] = new Promise(function (ok) { var im = new Image(); im.onload = function () { ok(im); }; im.onerror = function () { ok(null); }; im.src = src; })); }
    function off(w, h) { var c = document.createElement('canvas'); c.width = Math.max(1, Math.round(w)); c.height = Math.max(1, Math.round(h)); return c; }
    var SH = 660;                                                  // 미리 그려 두는 사람 그림의 높이(px)
    /* 앉은 뒷모습. 머리와 어깨는 서 있는 그림의 윤곽을 그대로 쓰고, 팔과 허리 아래는 앉은 꼴로 새로 그려 한 덩어리로 합친다(허리에서 잘린 것처럼 보이지 않게. 2026-12-28 민우 "상반신이 그냥 잘린 느낌").
       o.pose  x 양반다리 · k 무릎 안기 · b 뒤로 손 짚기 · s 옆으로 다리 모으기.  o.tilt 고개 · o.flip 반대쪽 · o.long 긴 머리 · o.ghost 처음의 나.  길이의 단위는 키(1), 가운데가 0, 정수리가 0 */
    var SEAT = .578;
    function girth(im) {   // 몸의 가운데와, 어깨 바로 아래에서 팔까지 잰 반폭
      var h = 330, w = Math.round(im.width * h / im.height), c = off(w, h), q = c.getContext('2d'), r, o = { c: w / 2 / h, w: w / h }; q.drawImage(im, 0, 0, w, h);
      function row(y, n) { var a = w, b = 0, i, j, d = q.getImageData(0, Math.round(h * y), w, n).data; for (j = 0; j < n; j++) for (i = 0; i < w; i++) if (d[(j * w + i) * 4 + 3] > 120) { if (i < a) a = i; if (i > b) b = i; } return [a / h, b / h]; }
      try { r = row(.44, 6); o.c = (r[0] + r[1]) / 2; r = row(.283, 2); o.l = o.c - r[0]; o.r = r[1] - o.c; } catch (e) { }
      return o;
    }
    function seated(im, col, o) {
      var B = girth(im), pose = o.pose, cw = Math.round(SH * .66), ch = Math.round(SH * .625), ox = cw / 2, oy = 6, m = off(cw, ch), q = m.getContext('2d'), sg = o.flip ? -1 : 1, i, S, sd, lines = [];
      function X(x) { return ox + x * SH; } function Y(y) { return oy + y * SH; } function same(L) { return L; }
      function P(L) { q.beginPath(); q.moveTo(X(L[0][0]), Y(L[0][1])); for (var i = 1; i < L.length; i++) { var p = L[i]; if (p.length === 2) q.lineTo(X(p[0]), Y(p[1])); else q.bezierCurveTo(X(p[0]), Y(p[1]), X(p[2]), Y(p[3]), X(p[4]), Y(p[5])); } }
      function mir(L) { return L.map(function (p) { return p.map(function (v, i) { return i % 2 ? v : -v; }); }); }
      function limb(L, w) { q.lineWidth = w * SH; q.lineCap = q.lineJoin = 'round'; P(L); q.stroke(); }
      function stand() { q.drawImage(im, 0, 0, im.width, im.height, X(-B.c), oy, B.w * SH, SH); }
      q.fillStyle = q.strokeStyle = '#000';
      /* 머리와 어깨는 그대로, 그 아래의 팔은 덜어 낸다(머리가 긴 사람은 머리카락이 팔을 가리므로 그대로 둔다) */
      q.save(); q.beginPath(); if (o.long) q.rect(0, 0, cw, Y(.445)); else { q.rect(0, 0, cw, Y(.285)); q.rect(X(-.086), Y(.28), .172 * SH, .2 * SH); } q.clip();
      if (o.tilt && !o.long) { q.save(); q.beginPath(); q.rect(0, 0, cw, Y(.196)); q.clip(); q.translate(X(0), Y(.2)); q.rotate(o.tilt); q.translate(-X(0), -Y(.2)); stand(); q.restore(); q.beginPath(); q.rect(0, Y(.19), cw, ch); q.clip(); }
      stand(); q.restore();
      P([[-.07, .25], [.07, .25], [.088, .3], [.09, .34, .084, .38, .084, .42], [-.084, .42], [-.084, .38, -.09, .34, -.088, .3]]); q.fill();
      P([[-.082, .4], [-.082, .44, -.114, .48, -.115, .53], [-.115, .566, -.09, SEAT, -.05, SEAT], [.05, SEAT], [.09, SEAT, .115, .566, .115, .53], [.114, .48, .082, .44, .082, .4]]); q.fill();
      for (i = -1; i < 2; i += 2) {
        S = i < 0 ? mir : same; sd = clamp((i < 0 ? B.l : B.r) || .112, .092, .118) - .0215;                    // 어깨에서 팔이 시작되는 자리: 원래 윤곽에 이어지게
        if (pose === 'x') {          // 두 무릎이 양옆으로 나오고 손은 무릎 위
          P(S([[.05, .478], [.11, .476, .165, .474, .196, .497], [.222, .518, .216, .553, .184, .561], [.13, .574, .08, .58, .03, .578], [.03, .5]])); q.fill();
          if (!o.long) limb(S([[sd, .283], [sd + .012, .33, .128, .36, .138, .402], [.146, .43, .156, .455, .166, .48]]), .043);
          lines.push(S([[.112, .497], [.1, .53, .075, .556, .03, .568]]), S([[.196, .52], [.16, .538, .13, .548, .104, .55]]));
        } else if (pose === 'b') {   // 뒤로 손을 짚는다
          limb(S([[sd, .283], [sd + .03, .34, .15, .4, .166, .44], [.178, .49, .184, .53, .186, .562]]), .042); P(S([[.17, .556], [.166, .57, .176, .58, .2, .578], [.22, .576, .222, .564, .204, .556]])); q.fill();
          lines.push(S([[.1, .5], [.094, .535, .07, .56, .03, .568]]));
        } else if (pose === 'k') {   // 팔이 옆구리를 타고 앞으로 돌아 나가고, 팔꿈치만 조금 나온다
          P(S([[.05, .27], [sd + .0215, .283], [sd + .03, .32, .123, .36, .13, .398], [.133, .416, .13, .43, .122, .438], [.113, .447, .111, .47, .114, .51], [.05, .51]])); q.fill();
          lines.push(S([[.088, .322], [.092, .355, .096, .385, .102, .408]]), S([[.102, .408], [.108, .42, .116, .424, .126, .422]]), S([[.104, .5], [.096, .535, .07, .56, .03, .568]]));
        } else {                     // 치맛자락
          P(S([[.03, .43], [.1, .44, .126, .475, .15, .53], [.162, .562, .15, SEAT, .12, SEAT], [.03, SEAT]])); q.fill();
          if (!o.long) { P(S([[.05, .27], [sd + .0215, .283], [sd + .028, .32, .122, .35, .127, .395], [.129, .43, .126, .45, .124, .478], [.06, .47]])); q.fill(); lines.push(S([[.09, .318], [.094, .36, .095, .4, .092, .44]])); }
        }
      }
      if (pose === 's') { S = sg < 0 ? mir : same; P(S([[.1, .535], [.16, .532, .2, .54, .232, .546], [.262, .552, .27, .566, .262, .576], [.25, .583, .2, .581, .1, .58]])); q.fill(); lines.push(S([[.205, .545], [.2, .556, .2, .568, .206, .578]]), S([[-.02, .47], [-.03, .51, -.05, .55, -.07, .574]]), S([[.045, .47], [.055, .51, .07, .545, .085, .572]])); }
      lines.push([[-.09, .47], [-.05, .484, .05, .484, .09, .47]]);    // 윗옷 자락
      var c = off(cw, ch), g = c.getContext('2d'), cl = hex(col || '#9fb0d8'), rim = rgb(mixc(cl, [255, 255, 255], o.ghost ? .55 : .2)), a, t0, t1;
      function tint(fill) { var t = off(cw, ch), k = t.getContext('2d'); k.drawImage(m, 0, 0); k.globalCompositeOperation = 'source-in'; k.fillStyle = fill(k); k.fillRect(0, 0, cw, ch); return t; }
      t0 = tint(function () { return rim; }); t1 = tint(function (k) { var l = k.createLinearGradient(0, 0, 0, ch), z = o.ghost ? [[132, 172, 214], [84, 122, 176], [58, 88, 146]] : [mixc([26, 32, 68], cl, .2), mixc([15, 18, 44], cl, .1), mixc([10, 12, 32], cl, .06)]; l.addColorStop(0, rgb(z[0])); l.addColorStop(.55, rgb(z[1])); l.addColorStop(1, rgb(z[2])); return l; });
      g.globalAlpha = .95; for (a = 0; a < 8; a++) g.drawImage(t0, Math.cos(a * PI / 4) * 2.9, Math.sin(a * PI / 4) * 2.9 - .6); g.globalAlpha = 1;
      q = t1.getContext('2d'); q.globalCompositeOperation = 'source-atop'; q.strokeStyle = rim; q.lineCap = 'round'; q.lineWidth = 2.6; q.globalAlpha = .42; lines.forEach(function (L) { P(L); q.stroke(); });
      g.drawImage(t1, 0, 0); c.ox = ox; c.by = oy + SEAT * SH; return c;
    }
    /* 한 사람의 판: n 제 색 · k 어두운 윤곽(테두리에 옅은 빛) · r 스탠드 빛을 받은 윤곽 · s 테두리에 제 색이 도는 뒷모습 · c 앉은 뒷모습 · w 흰 윤곽(백지) · h 반쯤 바랜 색 · b 하얗게 바랜 빛(처음의 나. 글에서 ‘하얀 애’) */
    function plate(im, kind, col, po) {
      if (kind === 'c') return seated(im, col, po || { pose: 'k' });
      var h = SH, w = Math.round(im.width * SH / im.height), c = off(w + 8, h + 4), g = c.getContext('2d');
      if (kind === 'n') { g.drawImage(im, 4, 4, w, h); return c; }
      if (kind === 'h') { g.drawImage(im, 4, 4, w, h); g.globalCompositeOperation = 'saturation'; g.globalAlpha = .62; g.fillStyle = '#808080'; g.fillRect(0, 0, c.width, c.height); g.globalAlpha = 1; g.globalCompositeOperation = 'destination-in'; g.drawImage(im, 4, 4, w, h); return c; }
      function tint(fill) { var t = off(w, h), q = t.getContext('2d'); q.drawImage(im, 0, 0, w, h); q.globalCompositeOperation = 'source-in'; q.fillStyle = fill(q); q.fillRect(0, 0, w, h); return t; }
      if (kind === 'k' || kind === 'r') {
        if (kind === 'r') { g.globalAlpha = .95; g.drawImage(tint(function () { return '#ffc77e'; }), 7.5, 1); g.globalAlpha = 1; }
        else { g.globalAlpha = .55; g.drawImage(tint(function () { return '#9fb0d8'; }), 1.5, 1); g.drawImage(tint(function () { return '#9fb0d8'; }), 6.5, 1.5); g.globalAlpha = 1; }
        g.drawImage(tint(function (q) { var l = q.createLinearGradient(0, 0, 0, h); l.addColorStop(0, '#0d1120'); l.addColorStop(.6, '#0a0d19'); l.addColorStop(1, '#161a2c'); return l; }), 4, 4);
      } else if (kind === 's') {
        var cl = hex(col || '#9fb0d8'), rim = rgb(mixc(cl, [255, 255, 255], .18)), t0 = tint(function () { return rim; }); g.globalAlpha = .9; g.drawImage(t0, 1.5, 1.5); g.drawImage(t0, 6.5, 1.5); g.globalAlpha = 1;
        g.drawImage(tint(function (q) { var l = q.createLinearGradient(0, 0, 0, h * .5); l.addColorStop(0, rgb(mixc([20, 25, 56], cl, .16))); l.addColorStop(1, rgb(mixc([9, 11, 30], cl, .06))); return l; }), 4, 4);
      }
      else if (kind === 'b') { g.drawImage(im, 4, 4, w, h); g.globalCompositeOperation = 'saturation'; g.globalAlpha = .86; g.fillStyle = '#808080'; g.fillRect(0, 0, c.width, c.height); g.globalCompositeOperation = 'screen'; g.globalAlpha = .66; g.fillStyle = '#eef3ff'; g.fillRect(0, 0, c.width, c.height); g.globalAlpha = 1; g.globalCompositeOperation = 'destination-in'; g.drawImage(im, 4, 4, w, h); }
      else if (kind === 'w') g.drawImage(tint(function (q) { var l = q.createLinearGradient(0, 0, 0, h); l.addColorStop(0, '#ffffff'); l.addColorStop(1, '#dfe4f2'); return l; }), 4, 4);
      return c;
    }
    function sprite(key, src, kinds, col, po) {                     // 옷이 바뀌면(src 가 달라지면) 새로 그린다
      return load(src).then(function (im) { if (!im || !im.width) return; if (!SP[key] || SP[key].src !== src) SP[key] = { src: src }; kinds.split('').forEach(function (k) { if (!SP[key][k]) SP[key][k] = plate(im, k, col, po); }); });
    }
    /* 발이 (x, y)에 놓이게 사람을 그린다. ph: 걸음의 위상(두 발을 번갈아 든다), am: 0 이면 서 있다 */
    var LEG = .665;
    function fig(g, pl, x, y, h, ph, am, al) {
      if (!pl) return; var w = pl.width * h / SH, H1 = h * (pl.height / SH), s = Math.sin(ph || 0) * (am || 0), bob = Math.abs(Math.cos(ph || 0)) * (am || 0) * h * .011;
      var cut = Math.round(pl.height * LEG), up = H1 * LEG, dn = H1 - up, x0 = x - w / 2, y0 = y - H1 - bob, half = pl.width / 2;
      if (al !== undefined) g.globalAlpha = al;
      var lk = dn + bob - Math.max(0, s) * h * .042, rk = dn + bob - Math.max(0, -s) * h * .042;       // 든 발 쪽은 다리를 조금 줄여 그린다
      g.drawImage(pl, 0, cut - 1, half, pl.height - cut + 1, x0, y0 + up - 1, w / 2, lk + 1);
      g.drawImage(pl, half, cut - 1, half, pl.height - cut + 1, x0 + w / 2, y0 + up - 1, w / 2, rk + 1);
      g.drawImage(pl, 0, 0, pl.width, cut, x0, y0, w, up);
      if (al !== undefined) g.globalAlpha = 1;
    }

    /* ── 그림판 ── */
    function Pane(box) {
      var cv = document.createElement('canvas'), g = cv.getContext('2d'), v = { cv: cv, g: g, W: 0, H: 0, t: 0, z: 0, mv: 0, ph: 0, parts: null };
      cv.className = 'wkc'; box.appendChild(cv);
      v.size = function () { var w = box.clientWidth || 384, h = box.clientHeight || 700; if (w === v.W && h === v.H) return; v.W = w; v.H = h; cv.width = Math.round(w * DPR); cv.height = Math.round(h * DPR); v.stat = {}; };
      v.size(); return v;
    }
    function rr(g, x, y, w, h, r) { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); }
    function glow(g, x, y, r, c, al) { var l = g.createRadialGradient(x, y, 0, x, y, r); l.addColorStop(0, rgb(c, al)); l.addColorStop(1, rgb(c, 0)); g.fillStyle = l; g.fillRect(x - r, y - r, r * 2, r * 2); }

    /* 원근: 카메라에서 d 만큼 떨어진 곳의 1 이 몇 px 인가. 땅의 점 (x, d) → 화면 */
    function view(v, yh, foc, hc) { return { yh: v.H * yh, F: v.W * foc, hc: hc, cx: v.W / 2, s: function (d) { return this.F / d; }, x: function (x, d) { return this.cx + x * this.F / d; }, y: function (d) { return this.yh + this.hc * this.F / d; } }; }

    /* 하늘과 땅 */
    function world(v, C, P) {
      var g = v.g, W = v.W, H = v.H, l = g.createLinearGradient(0, 0, 0, P.yh); l.addColorStop(0, rgb(C[0])); l.addColorStop(.55, rgb(C[1])); l.addColorStop(1, rgb(C[2])); g.fillStyle = l; g.fillRect(0, 0, W, P.yh + 1);
      l = g.createLinearGradient(0, P.yh, 0, H); l.addColorStop(0, rgb(C[3])); l.addColorStop(.75, rgb(C[4])); g.fillStyle = l; g.fillRect(0, P.yh, W, H - P.yh);
    }
    function stars(v, P, al) {
      if (al <= 0) return; var g = v.g, r = seed(77), i; g.fillStyle = '#fff';
      for (i = 0; i < 90; i++) { var x = r() * v.W, y = r() * r() * P.yh * 1.05, q = r(); g.globalAlpha = al * (q < .15 ? .95 : q < .5 ? .6 : .3); var z = q < .15 ? 1.7 : 1.1; g.fillRect(x, y, z, z); }
      g.globalAlpha = 1;
    }
    /* 지평선의 동네: 낮은 집과 학교의 윤곽 */
    function town(v, P, c, al) {
      var g = v.g, r = seed(41), x = -10, w, h; g.fillStyle = rgb(c, al); g.beginPath(); g.moveTo(-10, P.yh + 1);
      while (x < v.W + 20) { w = 14 + r() * 30; h = 4 + r() * 15; if (Math.abs(x + w / 2 - P.cx) < 40) h *= .35; g.lineTo(x, P.yh - h); g.lineTo(x + w, P.yh - h); x += w; }
      g.lineTo(v.W + 20, P.yh + 1); g.closePath(); g.fill();
    }
    /* 길과 날짜 줄: 일곱 걸음(일주일)마다 가로줄 하나. off: 줄이 밀린 정도(걸음) */
    function road(v, P, c, line, offz, near) {
      var g = v.g, W = v.W, H = v.H, db = P.hc * P.F / (H - P.yh), x1 = P.F / db, i, d, y; g.fillStyle = c; g.beginPath(); g.moveTo(P.cx - 1, P.yh); g.lineTo(P.cx + 1, P.yh); g.lineTo(P.cx + 1.5 * x1, H); g.lineTo(P.cx - 1.5 * x1, H); g.closePath(); g.fill();
      var wk = 7 * DAY, m = ((offz * DAY) % wk + wk) % wk;
      for (i = 0; i < 26; i++) { d = i * wk - m + (near || 0); if (d < db * .98) continue; y = P.y(d); g.strokeStyle = line; g.globalAlpha = clamp(2.4 / d, .04, .5); g.lineWidth = clamp(P.s(d) * .018, .5, 3); g.beginPath(); g.moveTo(P.cx - 1.5 * P.s(d), y); g.lineTo(P.cx + 1.5 * P.s(d), y); g.stroke(); }
      g.globalAlpha = 1;
    }

    /* 흩날리는 것: 0 잎 · 1 비 · 2 꽃잎 · 3 눈. 걷는 동안에만 움직인다. up: 되걸을 때는 땅에서 하늘로 돌아간다 */
    function season(z) { return z < 82 ? 0 : z < 172 ? 1 : z < 264 ? 2 : z < 362 ? 3 : 0; }                       // 2027-11-17 에서 거꾸로 센 걸음
    function drift(v, dt, up, kind, grey) {
      var g = v.g, W = v.W, H = v.H, i, p, r = Math.random; if (!v.parts) { v.parts = []; for (i = 0; i < 44; i++) v.parts.push({ x: r() * W, y: r() * H, z: .35 + r() * r() * 1.15, a: r() * 6.28, k: kind, s: r() }); }
      for (i = 0; i < v.parts.length; i++) {
        p = v.parts[i]; var sp = (p.k === 1 ? 560 : p.k === 3 ? 62 : 84) * p.z * dt * v.mv;
        p.y += up ? -sp : sp; p.x += (p.k === 1 ? 26 : Math.sin(p.a) * 34) * p.z * dt * v.mv * (up ? -1 : 1); p.a += dt * v.mv * (1.2 + p.s);
        if (p.y < -20 || p.y > H + 20 || p.x < -30 || p.x > W + 30) { p.x = r() * W; p.y = up ? H + 10 : -10; p.k = kind; p.z = .35 + r() * r() * 1.15; }
        var q = p.z * 3.6; g.globalAlpha = clamp(.18 + p.z * .42, 0, .8);
        if (p.k === 1) { g.strokeStyle = grey ? '#b9c4dc' : '#ffffff'; g.lineWidth = Math.max(.6, p.z); g.beginPath(); g.moveTo(p.x, p.y); g.lineTo(p.x - 1.2 * p.z, p.y - 17 * p.z); g.stroke(); }
        else if (p.k === 3) { g.fillStyle = '#fff'; g.beginPath(); g.arc(p.x, p.y, q * .62, 0, 6.29); g.fill(); }
        else { g.save(); g.translate(p.x, p.y); g.rotate(p.a); g.fillStyle = grey ? (p.k ? '#c9c2d2' : '#8d8fa2') : p.k ? '#ffc4d6' : ['#e8893a', '#d9562f', '#f0b541'][i % 3]; g.beginPath(); g.ellipse(0, 0, q * 1.15, q * (.35 + .3 * Math.abs(Math.sin(p.a * 1.7))), 0, 0, 6.29); g.fill(); g.restore(); }
      }
      g.globalAlpha = 1;
    }
    function shade(v, al) { var g = v.g, l = g.createLinearGradient(0, v.H * .52, 0, v.H); l.addColorStop(0, 'rgba(6,7,18,0)'); l.addColorStop(1, 'rgba(6,7,18,' + al + ')'); g.fillStyle = l; g.fillRect(0, v.H * .52, v.W, v.H * .48); }

    var TALL = { c02: .955, c04: 1, c06: .97, c08: .985, c10: .985, c12: .94, c14: .95, c16: .975 };           // 키가 조금씩 다르다
    function tall(id) { return 1.7 * (TALL[id] || 1); }

    /* ── 되걷는 길: 카메라가 뒤에 있다. 친구들은 그때 본 대로 등뿐이고, 라이벌만 이쪽을 보고 서 있다 ──
       ppl: [{id, n(며칠 전), side}], calls: 라이벌이 말을 건 날들, said: 그때 한 말들 */
    var NEAR = 2.7;
    function mans(v, P, S, z, al) {                                   // 처음의 나(푸른빛, 왼쪽)와 지금의 나(제 색, 오른쪽)가 나란히 걷는 뒷모습. 하얀 사람은 나오지 않는다
      var g = v.g, s = P.s(NEAR), y = P.y(NEAR), B = SP.bk || SP.me, a = al === undefined ? 1 : al; if (!B) return;
      glow(g, P.x(-.27, NEAR), y - .95 * s, 1.2 * s, [226, 238, 255], .2 * a); fig(g, B.b || B.k, P.x(-.27, NEAR), y, tall(S.av) * s, v.ph, v.mv, .8 * a);
      if (!S.nobj) { g.globalAlpha = .22 * a; g.fillStyle = '#05060e'; g.beginPath(); g.ellipse(P.x(.27, NEAR), y, .26 * s, .05 * s, 0, 0, 6.29); g.fill(); g.globalAlpha = 1; fig(g, B.n || B.k, P.x(.27, NEAR), y, tall(S.av) * s, v.ph + PI, v.mv, a); }
    }
    function sideOf(S, n, i) { if (!S.sd) S.sd = {}; if (S.sd[n]) return S.sd[n]; var b = 99, q = i % 2 ? 1 : -1; (S.ppl || []).forEach(function (p) { var e = p.n > n ? p.n - n : (n - p.n) + 14; if (e < b && Math.abs(p.n - n) < 14) { b = e; q = -p.side; } }); return S.sd[n] = q; }   // 바로 다음에 멈출 친구의 맞은편에 선다(지나온 라이벌은 크게 보이므로 같은 쪽이면 친구를 가린다)
    function drawBack(v, dt, S) {
      v.size(); var g = v.g, z = v.z, P = view(v, .335, .92, 1.62), C = pal(GREY, z), i, d, s, a, q; g.setTransform(DPR, 0, 0, DPR, 0, 0); g.imageSmoothingEnabled = true;
      world(v, C, P); stars(v, P, clamp(1 - z / 60, 0, 1) * .8); town(v, P, mixc(C[2], C[0], .55), .8);
      /* 길 끝의 불빛: 2026년 10월 14일 교실 뒷문의 작은 창 */
      d = (400 - z) * DAY + NEAR; s = P.s(d); glow(g, P.cx, P.y(d) - 1.45 * s, 26 + 2.6 * s, [255, 214, 140], .5);
      road(v, P, rgb(mixc(C[3], [10, 12, 24], .34)), rgb(mixc(C[2], [255, 255, 255], .25)), z, NEAR);
      if (s > 1) { var dw = 1.15 * s, dh = 2.15 * s, y0 = P.y(d); g.fillStyle = rgb(mixc(C[1], [20, 20, 34], .6)); g.fillRect(P.cx - dw / 2, y0 - dh, dw, dh); g.fillStyle = '#ffdf9e'; g.fillRect(P.cx - dw * .28, y0 - dh * .86, dw * .56, dh * .3); }
      var L = []; (S.ppl || []).forEach(function (p) { L.push([(p.n - z) * DAY + NEAR + .8, p, 0]); }); (S.calls || []).forEach(function (n, i) { L.push([(n - z) * DAY + NEAR + .3, { side: sideOf(S, n, i), i: i, n: n }, 1]); }); L.sort(function (a, b) { return b[0] - a[0]; });
      if (S.solo) L = [];
      for (i = 0; i < L.length; i++) {
        d = L[i][0]; q = L[i][1]; if (d < 1.2 || d > 17) continue; s = P.s(d);
        if (L[i][2]) {
          a = clamp((6.4 - d) / 1.6, 0, 1) * clamp((d - 1.5) / .8, 0, 1); if (a <= 0 || !SP.rv) continue; var old = clamp(q.n / 400, 0, 1), rx = P.x(q.side * .74, d), ry = P.y(d);
          fig(g, SP.rv.h, rx, ry, tall(S.rv) * s, 0, 0, a * (.5 + .4 * old)); fig(g, SP.rv.n, rx, ry, tall(S.rv) * s, 0, 0, a * .75 * old);
          continue;
        }
        a = clamp((17 - d) / 8, 0, 1) * clamp((d - 1.4) / .8, 0, 1);
        var m = S.mon && S.mon[q.id], x = P.x(q.side * 1.02, d);
        if (m) { var mh = 1.85 * P.s(d + .8), fw = m.width / 2; g.globalAlpha = a * .2; g.imageSmoothingEnabled = false; g.drawImage(m, 0, 0, fw, m.height, P.x(q.side * 1.3, d + .8) - mh / 2, P.y(d + .8) - mh * 1.02, mh, mh); g.imageSmoothingEnabled = true; g.globalAlpha = 1; }
        if (SP[q.id]) fig(g, SP[q.id].k, x, P.y(d), tall(q.id) * s, 0, 0, a);
      }
      mans(v, P, S, z); drift(v, dt, true, season(z), true); shade(v, .8);
    }

    /* ── 맨 끝: 나와 라이벌이 나란히 걸어가고(뒷모습), 저 앞에서 친구 14명이 이쪽을 보고 기다린다. z: 걸은 걸음 · S.meet: 다 왔을 때의 걸음 수 ── */
    var HOME = [[-1.25, 0], [1.25, 0], [-1.85, .15], [1.85, .15], [-2.45, .3], [2.45, .3], [-.42, 1.5], [.42, 1.5], [-1.2, 1.35], [1.2, 1.35], [-1.95, 1.5], [1.95, 1.5], [-2.7, 1.65], [2.7, 1.65]], HN = 3.8;
    function drawHome(v, dt, S) {
      v.size(); var g = v.g, P = view(v, .3, .92, 2.5), C = pal(COLR, 66), i, d, s, x, y, a, c, gap = Math.max(0, (S.meet || 27) - v.z) * .3; g.setTransform(DPR, 0, 0, DPR, 0, 0); g.imageSmoothingEnabled = true;
      world(v, C, P); town(v, P, mixc(C[2], C[3], .5), .9); glow(g, P.cx, P.yh - 6, v.W * .6, C[2], .6);
      road(v, P, rgb(mixc(C[3], [255, 255, 255], .16)), rgb(mixc(C[3], [255, 255, 255], .6)), v.z, HN);
      var L = (S.crew || []).map(function (q, j) { var h = HOME[j % HOME.length]; return [HN + 1.5 + gap + h[1], q, h[0]]; }); L.sort(function (p, q) { return q[0] - p[0]; });
      for (i = 0; i < L.length; i++) {
        c = L[i][1]; d = L[i][0]; s = P.s(d); x = P.x(L[i][2], d); y = P.y(d); a = clamp((17 - d) / 5, 0, 1); if (a <= 0 || !SP[c.key]) continue;
        var hp = c.hop > 0 ? Math.sin(clamp(c.hop, 0, 1) * PI) : 0; if (hp) glow(g, x, y - 1.2 * s, 1.1 * s, [255, 246, 214], .7 * hp);
        g.globalAlpha = a * .22; g.fillStyle = '#1a1830'; g.beginPath(); g.ellipse(x, y, .26 * s, .06 * s, 0, 0, 6.29); g.fill(); g.globalAlpha = 1;
        fig(g, SP[c.key].n, x, y - hp * Math.max(.13 * s, 9), tall(c.id) * s, 0, 0, a); if (c.hop > 0) c.hop -= dt * 1.9;
      }
      s = P.s(HN); y = P.y(HN); var two = [[SP.bkr, .31, S.rv, PI], [SP.bk, -.31, S.av, 0]];
      two.forEach(function (q) { if (!q[0] || !q[0].n) return; g.globalAlpha = .24; g.fillStyle = '#1a1830'; g.beginPath(); g.ellipse(P.x(q[1], HN), y, .27 * s, .06 * s, 0, 0, 6.29); g.fill(); g.globalAlpha = 1; fig(g, q[0].n, P.x(q[1], HN), y, tall(q[2]) * s, 0, 0); });      // 뒷모습은 걷게 하지 않는다(걷는 다리가 어색하다). 서 있는 모습만
      drift(v, dt, false, 0, false); shade(v, .8);
    }

    /* 뒤를 돌아본 모습: 친구들은 여전히 등이고, 라이벌만 31번 이쪽을 보고 서 있다. seen: 불이 들어온 수(먼 쪽부터) */
    function drawTurn(v, dt, S) {
      v.size(); var g = v.g, P = view(v, .335, .92, 1.62), C = pal(GREY, 330), i, d, s, L = [], N = S.calls.length; g.setTransform(DPR, 0, 0, DPR, 0, 0);
      world(v, C, P); town(v, P, mixc(C[2], C[0], .5), .7); glow(g, P.cx, P.yh, 130, [255, 236, 200], .3); road(v, P, rgb(mixc(C[3], [10, 12, 24], .3)), rgb(mixc(C[2], [255, 255, 255], .3)), 0, 0);
      function dist(k) { return 2.75 * Math.pow(1.066, k); }                                       // k: 가까운 쪽(가장 오래된 날)부터 0. 멀리 있는 날도 보이게 당겨 놓는다
      function near(n) { var c = 0; S.calls.forEach(function (q) { if (q > n) c++; }); return c; }
      S.ppl.forEach(function (p) { var k = near(p.n) + .5; L.push([dist(k) + .2, 0, p, k]); }); S.calls.forEach(function (n, i) { L.push([dist(N - 1 - i), 1, i, N - 1 - i]); }); L.sort(function (a, b) { return b[0] - a[0]; });
      for (i = 0; i < L.length; i++) {
        d = L[i][0]; s = P.s(d); var kk = L[i][3], fogk = clamp(1.15 - d / 30, .4, 1);
        if (!L[i][1]) { if (SP[L[i][2].id]) fig(g, SP[L[i][2].id].k, P.cx + L[i][2].side * v.W * (.475 - .004 * kk), P.y(d), tall(L[i][2].id) * s, 0, 0, fogk * .7); continue; }
        var on = clamp((S.seen || 0) - L[i][2], 0, 1), sx = P.cx + (((.23 + kk * .618) % 1) * 2 - 1) * v.W * (.36 - .002 * kk);
        if (SP.rv) { if (on < 1) fig(g, SP.rv.k, sx, P.y(d), tall(S.rv) * s, 0, 0, fogk * .8 * (1 - on)); if (on > 0) { glow(g, sx, P.y(d) - .9 * s, 1.1 * s, [255, 230, 180], .14 * on); fig(g, SP.rv.n, sx, P.y(d), tall(S.rv) * s, 0, 0, on * clamp(fogk + .15, 0, 1)); } }
      }
      drift(v, dt, true, 3, true); shade(v, .8);
    }

    /* ── 앞으로 걷는 길: 카메라가 앞에 있다. 이쪽을 보고 걷는다. 라이벌이 뒤에 두고 온 교실 문에서 나와, 걸음을 재촉해 옆에 붙는다(친구들은 같이 걷지 않는다) ──
       SLOT: [옆으로 얼마, 몇째 줄], ROW: 그 줄까지의 거리. 카메라를 조금 높여, 뒷줄의 얼굴이 앞사람 머리 위로 보인다 */
    var ROW = [2.9, 4, 5.45, 7.3], SLOT = [[0, 0], [.62, 0], [-.56, 1], [1.42, 1], [-1.42, 1], [.01, 1], [.58, 1], [-.35, 2], [1.3, 2], [-1.28, 2], [.36, 2], [.8, 3], [-.78, 3], [1.38, 3], [-1.36, 3], [.01, 3]];
    function exitAt(day) { return 4.9 + day * .36; }                 // 두고 온 문까지의 거리
    function drawExit(g, P, d, al, lit) {
      var s = P.s(d), w = 1.16 * s, h = 2.16 * s, x = P.cx - w / 2, y = P.y(d), t = y - h, f = .06 * s, q, e = d - .95, x2 = P.x(-.98, e), y2 = P.y(e), h2 = 2.16 * P.s(e), w1 = x - f - x2;
      glow(g, P.cx, y - h * .5, 1.8 * s, [255, 240, 200], al * (.3 + .4 * lit)); g.globalAlpha = al;
      g.fillStyle = '#5f7166'; g.fillRect(x - f, t - f, w + 2 * f, h + f); q = g.createLinearGradient(0, t, 0, y); q.addColorStop(0, '#fffbee'); q.addColorStop(1, '#ffe4a8'); g.fillStyle = q; g.fillRect(x, t, w, h);
      function pt(a, b) { g.lineTo(x - f - w1 * a, mix(mix(t - f, y2 - h2 - f, a), mix(y, y2, a), b)); }                                     // 이쪽으로 열린 문짝 위의 점(a: 경첩에서 얼마, b: 위에서 얼마)
      function quad(c, a0, a1, b0, b1) { g.fillStyle = c; g.beginPath(); pt(a0, b0); pt(a1, b0); pt(a1, b1); pt(a0, b1); g.closePath(); g.fill(); }
      quad('#7f9184', 0, 1, 0, 1); quad('#fff1c4', .22, .78, .12, .42); quad('#6d7f73', .16, .84, .56, .9); g.globalAlpha = 1;
    }
    function drawFront(v, dt, S) {
      v.size(); var g = v.g, day = v.z, P = view(v, .255, .92, 2.75), C = pal(COLR, day), i, a, d, s, x, y; g.setTransform(DPR, 0, 0, DPR, 0, 0);
      world(v, C, P); stars(v, P, clamp((day - 372) / 22, 0, 1)); town(v, P, mixc(C[2], C[3], .5), .9); glow(g, P.cx, P.yh - 6, v.W * .55, C[2], .55);
      road(v, P, rgb(mixc(C[3], [255, 255, 255], .16)), rgb(mixc(C[3], [255, 255, 255], .6)), -day, 0);
      drift(v, dt, false, season(399 - day), false); S.lit = Math.max(0, (S.lit || 0) - dt * v.mv * .8);
      var R0 = S.trio ? 3.4 : ROW[0], L = S.crew.filter(function (c) { return c.k > 0; }).map(function (c) { var q = SLOT[c.slot], k = ease(c.k); return [mix(c.d0 || (q[1] ? ROW[q[1]] : R0), q[1] ? ROW[q[1]] : R0, k), c, q[0] * k]; }); if (S.fu) L.push([R0 + .02, { fu: 1, p: 2.2 }, -.7]); if (day < 40) L.push([exitAt(day), null]); L.sort(function (a, b) { return b[0] - a[0]; });
      for (i = 0; i < L.length; i++) {
        var c = L[i][1]; d = L[i][0]; if (!c) { drawExit(g, P, d, clamp((40 - day) / 20, 0, 1), S.lit); continue; }
        s = P.s(d); x = P.x(L[i][2], d); y = P.y(d); if (c.fu) { glow(g, x, y - .95 * s, 1.15 * s, [226, 238, 255], .3 * S.fu); fig(g, SP.fu && SP.fu.b || SP.me && SP.me.b, x, y, tall(S.av) * s, v.ph + c.p, v.mv, (S.trio ? .8 : .62) * S.fu); continue; }
        a = clamp(c.k * 7, 0, 1); var hp = c.hop > 0 ? Math.sin(clamp(c.hop, 0, 1) * PI) : 0; if (hp) glow(g, x, y - 1.2 * s, 1.1 * s, [255, 246, 214], .7 * hp);
        g.globalAlpha = a * .22; g.fillStyle = '#1a1830'; g.beginPath(); g.ellipse(x, y, .26 * s, .06 * s, 0, 0, 6.29); g.fill(); g.globalAlpha = 1;
        fig(g, SP[c.key] && SP[c.key].n, x, y - hp * Math.max(.13 * s, 11), tall(c.id) * s, v.ph + c.p + (c.q || 0), v.mv, a); if (c.hop > 0) c.hop -= dt * 1.9 * v.mv;
      }
      shade(v, .8);
    }

    /* 옥상에서 찍은 사진. SHOT: 이번에 찍힌 그림 그대로(없으면 S.pic, 미리 그려 둔 사진) */
    var SHOT = null;
    function shotCard(g, S, x, y, w, a, l) {
      var m = w * .075, h = w * 1.15, im = SHOT || S.pic; g.save(); g.translate(x, y); g.rotate(a); g.fillStyle = 'rgba(0,0,0,.35)'; g.fillRect(-w / 2 - m + 3, -h / 2 - m + 4, w + 2 * m, h + m * 4.4); g.fillStyle = rgb(mixc([52, 52, 76], [251, 246, 234], l)); g.fillRect(-w / 2 - m, -h / 2 - m, w + 2 * m, h + m * 4.4); if (im) g.drawImage(im, -w / 2, -h / 2, w, h); g.fillStyle = 'rgba(255,190,120,.16)'; g.fillRect(-w / 2, -h / 2, w, h); g.fillStyle = '#d8323f'; g.beginPath(); g.arc(0, -h / 2 - m * .2, Math.max(2, w * .035), 0, 6.29); g.fill(); g.restore();
    }

    /* ── 방: 스탠드 앞에 앉은 뒷모습. l: 스탠드 밝기(0~1) ── */
    function drawRoom(v, dt, S) {
      v.size(); var g = v.g, W = v.W, H = v.H, l = S.l, i, q; g.setTransform(DPR, 0, 0, DPR, 0, 0);
      q = g.createLinearGradient(0, 0, 0, H * .66); q.addColorStop(0, rgb(mixc([9, 10, 22], [40, 35, 56], l))); q.addColorStop(1, rgb(mixc([13, 14, 28], [62, 49, 62], l))); g.fillStyle = q; g.fillRect(0, 0, W, H * .67);
      q = g.createLinearGradient(0, H * .66, 0, H); q.addColorStop(0, rgb(mixc([12, 11, 22], [48, 35, 44], l))); q.addColorStop(1, rgb([7, 7, 15])); g.fillStyle = q; g.fillRect(0, H * .66, W, H * .34);
      /* 창 */
      var wx = W * .07, wy = H * .15, ww = W * .37, wh = H * .24; q = g.createLinearGradient(0, wy, 0, wy + wh); q.addColorStop(0, '#0c1436'); q.addColorStop(1, '#27376c'); g.fillStyle = q; g.fillRect(wx, wy, ww, wh);
      g.save(); g.beginPath(); g.rect(wx, wy, ww, wh); g.clip(); var r = seed(19); g.fillStyle = '#dfe8ff'; for (i = 0; i < 24; i++) { g.globalAlpha = .25 + r() * .6; g.fillRect(wx + r() * ww, wy + r() * wh, 1.4, 1.4); } g.globalAlpha = 1; glow(g, wx + ww * .76, wy + wh * .24, 40, [214, 226, 255], .35); g.fillStyle = '#eef2ff'; g.beginPath(); g.arc(wx + ww * .76, wy + wh * .24, 8.5, 0, 6.29); g.fill(); g.restore();
      g.strokeStyle = rgb(mixc([38, 38, 60], [104, 84, 84], l)); g.lineWidth = 6; g.strokeRect(wx, wy, ww, wh); g.lineWidth = 4; g.beginPath(); g.moveTo(wx + ww / 2, wy); g.lineTo(wx + ww / 2, wy + wh); g.stroke();
      g.globalAlpha = .1 * (1 - l) + .02; g.fillStyle = '#b8c8ff'; g.beginPath(); g.moveTo(wx + 10, H * .7); g.lineTo(wx + ww, H * .7); g.lineTo(wx + ww * 1.5, H * .9); g.lineTo(wx + ww * .3, H * .9); g.closePath(); g.fill(); g.globalAlpha = 1;
      if (S.st) { g.save(); g.translate(W * .72, H * .315); g.rotate(-.05); g.fillStyle = 'rgba(0,0,0,.3)'; g.fillRect(-13, -11, 31, 30); g.fillStyle = rgb(mixc([46, 46, 60], [255, 232, 130], l)); g.fillRect(-16, -14, 31, 30); g.fillStyle = rgb(mixc([34, 34, 48], [96, 80, 96], l)); for (i = 0; i < 3; i++) g.fillRect(-11, -5 + i * 6, [21, 17, 12][i], 1.6); g.restore(); }      // st: 책상 앞 벽에 붙은 노란 쪽지. 여는 영상에서는 무엇인지 말하지 않는다
      if (S.ph) shotCard(g, S, W * .75, H * .262, Math.min(W * .2, H * .125), .05, l);
      /* 책상과 스탠드 */
      var dy = H * .56, lx = W * .84; if (l > .01) glow(g, lx - W * .1, dy - H * .06, W * .95, [255, 206, 128], .5 * l);
      g.fillStyle = rgb(mixc([22, 19, 32], [122, 84, 62], l)); g.fillRect(W * .3, dy, W * .8, 11); g.fillStyle = rgb(mixc([15, 13, 24], [74, 52, 48], l)); g.fillRect(W * .3, dy + 11, W * .8, 6); g.fillRect(W * .33, dy + 17, 9, H * .2); g.fillRect(W * .93, dy + 17, 9, H * .2);
      g.fillStyle = rgb(mixc([48, 48, 70], [250, 240, 214], l)); g.beginPath(); g.moveTo(W * .66, dy); g.lineTo(W * .82, dy); g.lineTo(W * .8, dy - 9); g.lineTo(W * .68, dy - 9); g.closePath(); g.fill();
      g.strokeStyle = rgb(mixc([40, 42, 60], [210, 206, 214], l)); g.lineWidth = 4; g.beginPath(); g.moveTo(lx + 22, dy); g.lineTo(lx + 22, dy - H * .1); g.lineTo(lx - 6, dy - H * .135); g.stroke();
      /* 갓: 팔 끝(bx0, by0)에서 축(ax, ay) 쪽으로 벌어진다. 빛은 갓의 입 두 끝에서 같은 축을 가운데에 두고 책상까지 퍼진다(그림과 빛의 각도가 어긋나지 않게) */
      var ku = clamp(H / 700, .8, 1.25), bx0 = lx - 6, by0 = dy - H * .135, ax = -.423, ay = .906, px = .906, py = .423, Ls = 31 * ku, n0 = 6.5 * ku, n1 = 15 * ku, ox = bx0 + ax * Ls, oy = by0 + ay * Ls;
      function ray(x, y, deg) { var r = deg * PI / 180, t = (dy - y) / Math.sin(r); return x + Math.cos(r) * t; }
      if (l > .01) { g.globalAlpha = l * .34; q = g.createLinearGradient(ox, oy, ox + ax * (dy - oy) / ay, dy); q.addColorStop(0, '#fff3cf'); q.addColorStop(1, 'rgba(255,226,150,.06)'); g.fillStyle = q; g.beginPath(); g.moveTo(ox - px * n1, oy - py * n1); g.lineTo(ox + px * n1, oy + py * n1); g.lineTo(ray(ox + px * n1, oy + py * n1, 95), dy); g.lineTo(ray(ox - px * n1, oy - py * n1, 135), dy); g.closePath(); g.fill(); g.globalAlpha = 1; }
      g.fillStyle = rgb(mixc([44, 46, 66], [226, 222, 230], l)); g.beginPath(); g.moveTo(bx0 - px * n0 - ax * 3, by0 - py * n0 - ay * 3); g.lineTo(bx0 + px * n0 - ax * 3, by0 + py * n0 - ay * 3); g.lineTo(ox + px * n1, oy + py * n1); g.lineTo(ox - px * n1, oy - py * n1); g.closePath(); g.fill(); g.fillRect(lx + 8, dy - 4, 30, 5);
      if (l > .01) { g.globalAlpha = l; g.fillStyle = '#fff6da'; g.beginPath(); g.ellipse(ox, oy, n1 * .96, 2.6 * ku, Math.atan2(py, px), 0, 6.29); g.fill(); g.globalAlpha = 1; }
      /* 의자에 앉은 뒷모습: 앉은 그림의 윤곽(img/end/s_*.webp. 서 있는 그림과 같은 축척이고 발이 바닥에 놓인다)을 통째로 쓴다. 윗몸과 다리의 비율이 앉은 사람 그대로다(2026-12-29 민우 "신체비율이나 모습이 좀 어색해보여": 예전에는 서 있는 윤곽의 위쪽에 다리를 그려 붙였다). 길이의 단위 u 는 서 있는 키의 1/1040 */
      var hh = Math.min(H * .5, W * 1.05), u = hh / 1040, cx = W * .56, fy = H * .792, ys = fy - 332 * u, sit = SP.sit && SP.sit[l > .5 ? 'r' : 'k'];
      if (sit && !S.empty) fig(g, sit, cx, fy, hh, 0, 0);
      if (!S.empty || S.chair) {   /* 걸상: 다리와 앉는 판, 등받이가 사람보다 앞(보는 쪽)에 온다 */
        var c0 = rgb(mixc([13, 12, 22], [52, 36, 40], l)), c1 = rgb(mixc([9, 9, 17], [34, 25, 32], l)), lg = fy + 8 * u - ys - 14 * u;
        g.fillStyle = c1; g.fillRect(cx - 160 * u, ys + 14 * u, 15 * u, lg); g.fillRect(cx + 145 * u, ys + 14 * u, 15 * u, lg); g.fillRect(cx - 150 * u, ys + 178 * u, 300 * u, 11 * u);
        g.fillRect(cx - 148 * u, ys - 250 * u, 13 * u, 260 * u); g.fillRect(cx + 135 * u, ys - 250 * u, 13 * u, 260 * u);
        g.fillStyle = c0; rr(g, cx - 174 * u, ys - 4 * u, 348 * u, 30 * u, 7 * u); g.fill(); rr(g, cx - 162 * u, ys - 262 * u, 324 * u, 150 * u, 12 * u); g.fill();
      }
      shade(v, .86);
    }

    /* ════ 여는 영상(프롤로그 첫머리) ════ */
    /* 별표: 한 붓에 그리는 별. k: 그려진 정도(0~1) */
    function starLine(g, x, y, r, k) {
      var i, a, p = []; for (i = 0; i < 6; i++) { a = -PI / 2 + .12 + i * PI * .8; p.push([x + Math.cos(a) * r, y + Math.sin(a) * r]); }
      g.beginPath(); g.moveTo(p[0][0], p[0][1]); for (i = 1; i < 6; i++) { a = clamp(k * 5 - i + 1, 0, 1); if (a <= 0) break; g.lineTo(mix(p[i - 1][0], p[i][0], a), mix(p[i - 1][1], p[i][1], a)); } g.stroke();
    }
    /* 문제집의 한 장(왼쪽 위가 원점): 문제 넷에 풀이 자리는 비어 있다. k: 붙은 별표의 수. ex: 시험지(흰 종이에, 그때 쳤던 별표가 옅게 비친다) */
    function leaf(g, w, h, n, k, ex) {
      var r = seed(31 + n * 17), i, j; g.fillStyle = ex ? '#f4f5f3' : '#f7f0de'; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(80,70,60,.25)'; g.lineWidth = 1; g.beginPath(); g.moveTo(w * .06, h * .07); g.lineTo(w * .94, h * .07); g.moveTo(w / 2, h * .1); g.lineTo(w / 2, h * .95); g.stroke();
      g.textAlign = 'left'; g.textBaseline = 'alphabetic';
      for (i = 0; i < 4; i++) {
        var x = w * (i % 2 ? .56 : .08), y = h * (i < 2 ? .15 : .58); g.fillStyle = '#37324c'; g.font = '700 ' + Math.round(w * .062) + 'px LimitText,sans-serif'; g.fillText(String(n * 4 + i + 17), x, y + w * .022);
        g.fillStyle = 'rgba(66,58,88,.42)'; for (j = 0; j < 4; j++) g.fillRect(x + (j ? 0 : w * .11), y - w * .012 + j * w * .05, w * (j === 3 ? .1 + r() * .1 : j ? .34 : .24), w * .016);
        if (k > i) { if (ex) g.globalAlpha = .42; g.strokeStyle = '#d8323f'; g.lineWidth = w * .013; g.lineJoin = g.lineCap = 'round'; starLine(g, x + w * .012, y - w * .035, w * .08, clamp((k - i) * 1.7, 0, 1)); g.globalAlpha = 1; }
      }
    }
    function cover(g, w, h, c) {
      g.fillStyle = c[0]; rr(g, 0, 0, w, h, 5); g.fill(); g.fillStyle = 'rgba(0,0,0,.22)'; g.fillRect(0, 0, w * .055, h); g.fillStyle = c[1]; g.fillRect(w * .17, h * .13, w * .66, h * .2);
      g.fillStyle = c[0]; g.font = '700 ' + Math.round(w * .125) + 'px LimitText,sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('수학', w * .5, h * .235); g.textBaseline = 'alphabetic'; g.strokeStyle = 'rgba(255,255,255,.12)'; g.lineWidth = 1; g.strokeRect(w * .1, h * .07, w * .83, h * .87);
    }
    /* 문제집: 빈 문제에 별표가 하나씩 붙고 장이 넘어간다. shut: 덮는다(0~1). 덮은 뒤에는 그 위로 다른 문제집이 쌓인다 */
    var BOOKC = [['#27406f', '#dfe6f4'], ['#5a2f45', '#f0dfe4'], ['#2f5a4b', '#e0efe6'], ['#6a4a26', '#f3e8d2']];
    function drawBook(v, dt, S) {
      v.size(); var g = v.g, W = v.W, H = v.H, w = Math.min(W * .74, H * .4, 330), h = w * 1.34, cx = W / 2, cy = H * .37, q, i, sh = ease(S.shut || 0); g.setTransform(DPR, 0, 0, DPR, 0, 0);
      g.fillStyle = '#1a1216'; g.fillRect(0, 0, W, H); for (i = 0; i < 9; i++) { g.fillStyle = i % 2 ? 'rgba(255,220,180,.022)' : 'rgba(0,0,0,.1)'; g.fillRect(0, H * i / 9, W, H / 9); } glow(g, W * .8, H * .1, H * .72, [255, 204, 126], .5);
      if (!S.shut) { var k0 = S.k || 0, k = S.k = Math.min(39, k0 + dt / (k0 < 4 ? .8 : Math.max(.16, .62 - k0 * .03))); if (Math.floor(k) !== Math.floor(k0)) { if (Math.floor(k) % 5 === 4) SND.sfx('card', 1.1, .3); else SND.sfx('tpen', .9 + (Math.floor(k) % 5) * .05, 1.1); } if (!k0) SND.sfx('tpen', .9, 1.1); }
      var n = Math.floor((S.k || 0) / 5), u = (S.k || 0) - n * 5, fl = clamp(u - 4, 0, 1);
      function put(fn, dx, dy, a, sx) { g.save(); g.translate(cx + dx, cy + dy); g.rotate(a); g.scale(sx === undefined ? 1 : sx, 1); g.translate(-w / 2, -h / 2); fn(); g.restore(); }
      put(function () { g.fillStyle = 'rgba(0,0,0,.45)'; g.fillRect(8, 11, w, h); for (var j = 3; j >= 0; j--) { g.fillStyle = j ? '#d9d0ba' : '#f7f0de'; g.fillRect(j * 1.6, j * 1.8, w, h); } }, 0, 0, -.045);
      if (fl > 0) put(function () { leaf(g, w, h, n + 1, 0); }, 0, 0, -.045);
      put(function () { leaf(g, w, h, n, Math.min(4, u)); if (fl > 0) { g.fillStyle = 'rgba(20,10,20,' + .3 * fl + ')'; g.fillRect(0, 0, w, h); } }, fl ? -fl * fl * W * .95 : 0, fl * -18, -.045 - fl * .32);
      if (sh > 0) {
        put(function () { g.fillStyle = 'rgba(0,0,0,' + .5 * sh + ')'; g.fillRect(0, 0, w, h); g.save(); g.scale(Math.max(.02, sh), 1); cover(g, w, h, BOOKC[0]); g.restore(); }, 0, 0, -.045);
        if (sh >= 1) { var p0 = S.pile || 0, p = S.pile = Math.min(3, p0 + dt * 1.5); if (Math.floor(p + .15) !== Math.floor(p0 + .15)) SND.sfx('card', .7, .4); for (i = 1; i < 4; i++) { q = clamp(p - i + 1, 0, 1); if (q <= 0) break; q = q * q; (function (i, q) { put(function () { g.fillStyle = 'rgba(0,0,0,.35)'; g.fillRect(7, 10, w, h); cover(g, w, h, BOOKC[i]); }, [0, 13, -11, 9][i], [0, 12, 20, 30][i] - (1 - q) * H * .75, [0, .07, -.12, .03][i]); })(i, q); } }
      }
      shade(v, .9);
    }

    /* 수능 날의 시험지: 여는 영상 첫 장면의 문제집과 같은 번호, 같은 문제다. 그때 치고 넘긴 별표가 하나씩 비쳐 보인다 */
    function drawExam(v, dt, S) {
      v.size(); var g = v.g, W = v.W, H = v.H, w = Math.min(W * .74, H * .39, 336), h = w * 1.28, hd = w * .2, t = S.u = (S.u || 0) + dt, k = clamp((t - 1.1) * 1.7, 0, 4), q; g.setTransform(DPR, 0, 0, DPR, 0, 0); if (Math.floor(k) !== Math.floor(S.ek || 0) || (k > 0 && !S.ek)) SND.sfx('tpen', .8 + .04 * k, .5); S.ek = k;
      q = g.createLinearGradient(0, 0, W, H); q.addColorStop(0, '#3a4256'); q.addColorStop(1, '#171a26'); g.fillStyle = q; g.fillRect(0, 0, W, H); g.fillStyle = 'rgba(255,255,255,.028)'; for (var i = 0; i < 8; i++) if (i % 2) g.fillRect(0, H * i / 8, W, H / 8); glow(g, W * .16, H * .06, H * .7, [206, 222, 255], .34);
      g.save(); g.translate(W / 2, Math.max(H * .405, (h + hd) / 2 + 82)); g.rotate(.022); g.translate(-w / 2, -(h + hd) / 2); g.fillStyle = 'rgba(0,0,0,.42)'; g.fillRect(8, 11, w, h + hd); g.fillStyle = '#e3e5e4'; g.fillRect(3, 3, w, h + hd); g.fillStyle = '#f4f5f3'; g.fillRect(0, 0, w, h + hd);
      g.fillStyle = '#22242e'; g.textBaseline = 'alphabetic'; g.textAlign = 'center'; g.font = '700 ' + Math.round(w * .083) + 'px LimitText,sans-serif'; g.fillText('수학 영역', w / 2, hd * .72); g.font = Math.round(w * .042) + 'px LimitText,sans-serif'; g.textAlign = 'left'; g.fillText('제2교시', w * .07, hd * .7); g.textAlign = 'right'; g.fillText('홀수형', w * .925, hd * .7); g.strokeStyle = '#22242e'; g.lineWidth = 1; g.strokeRect(w * .8, hd * .43, w * .14, hd * .38);
      g.translate(0, hd * .86); leaf(g, w, h, 0, k, true); g.restore(); shade(v, .9);
    }
    /* 불이 꺼진 뒤: 아무것도 없는 어둠에 둥근 빛 하나, 그 앞에 선 나. gv: 목소리가 울리는 동안 빛이 조금 밝아진다 */
    function drawDark(v, dt, S) {
      v.size(); var g = v.g, W = v.W, H = v.H, t = S.u = (S.u || 0) + dt, k = ease((t - .5) / 2.6), gv = S.gv || 0, x = W / 2, y = H * .27, R = Math.min(W * .27, H * .15), i, a = k * (.8 + .2 * gv); g.setTransform(DPR, 0, 0, DPR, 0, 0); if (!S.dg && t > .5) { S.dg = 1; SND.sfx('bell', .3, .6); }
      g.fillStyle = '#020308'; g.fillRect(0, 0, W, H); if (k <= 0) return; glow(g, x, y, R * 3.1, [255, 236, 204], (.2 + .16 * gv) * k); g.lineCap = 'butt';
      for (i = 0; i < 4; i++) { g.strokeStyle = 'rgba(255,240,214,' + [.95, .4, .2, .09][i] * a + ')'; g.lineWidth = [1.6, 4, 9, 19][i]; g.beginPath(); g.arc(x, y, R + [0, 1.6, 4, 9][i], 0, 6.29); g.stroke(); }
      g.fillStyle = '#020308'; g.beginPath(); g.arc(x, y, R - .6, 0, 6.29); g.fill(); i = -PI * .3 + t * .05; glow(g, x + Math.cos(i) * R, y + Math.sin(i) * R, 26 + 10 * gv, [255, 246, 226], .8 * a);
      g.save(); g.translate(x, H * .76); g.scale(1, .16); glow(g, 0, 0, W * .5, [255, 236, 204], .3 * k); g.restore(); if (SP.me && SP.me.k) fig(g, SP.me.k, x, H * .765, H * .115, 0, 0, k);
    }
    /* 단톡이 뜨기 전후의 바탕(단톡 화면은 글로 그린다) */
    function drawNight(v) { v.size(); var g = v.g; g.setTransform(DPR, 0, 0, DPR, 0, 0); g.fillStyle = '#1b2338'; g.fillRect(0, 0, v.W, v.H); }

    /* 편지: 1년 뒤의 나한테 쓴 한 장. wr: 적힌 정도, env: 봉투에 들어간 정도, nt: 1년이 지나 밤이 된 정도(모두 0~1) */
    var LTR = ['별표 친 문제는', '너한테 맡긴다.', '답장 줘.'];
    function drawLetter(v, dt, S) {
      v.size(); var g = v.g, W = v.W, H = v.H, w = Math.min(W * .74, H * .39, 330), h = w * 1.1, cx = W / 2, cy = H * .385, n = S.nt || 0, e = S.env || 0, i, q, f; g.setTransform(DPR, 0, 0, DPR, 0, 0);
      /* 책상: 낮의 교실에서 밤의 내 방으로 */
      g.fillStyle = rgb(mixc([214, 178, 134], [26, 18, 22], n)); g.fillRect(0, 0, W, H); for (i = 0; i < 9; i++) { g.fillStyle = i % 2 ? 'rgba(255,232,196,' + mix(.1, .022, n) + ')' : 'rgba(90,50,20,' + mix(.07, .1, n) + ')'; g.fillRect(0, H * i / 9, W, H / 9); }
      if (n < 1) { g.fillStyle = 'rgba(255,250,226,' + .3 * (1 - n) + ')'; for (i = 0; i < 2; i++) { f = W * (-.18 + i * .56 + n * .9); g.beginPath(); g.moveTo(f, 0); g.lineTo(f + W * .44, 0); g.lineTo(f + W * .44 - H * .34, H); g.lineTo(f - H * .34, H); g.closePath(); g.fill(); } }
      if (n > 0) glow(g, W * .8, H * .1, H * .72, [255, 204, 126], .5 * n);
      function put(fn, dx, dy, a, sx, sy) { g.save(); g.translate(cx + dx, cy + dy); g.rotate(a); g.scale(sx || 1, sy || 1); fn(); g.restore(); }
      var a = clamp(e / .3, 0, 1), b = clamp((e - .3) / .42, 0, 1), c = clamp((e - .74) / .26, 0, 1), ew = w * 1.02, eh = w * .64, ey = mix(H * .72, 0, ease(a)), tilt = mix(-.035, .02, ease(a));
      function sheet() {
        g.fillStyle = 'rgba(40,20,10,.26)'; g.fillRect(-w / 2 + 5, -h / 2 + 8, w, h); q = g.createLinearGradient(0, -h / 2, 0, h / 2); q.addColorStop(0, '#fffdf6'); q.addColorStop(1, '#f5eedd'); g.fillStyle = q; g.fillRect(-w / 2, -h / 2, w, h);
        g.textAlign = 'center'; g.textBaseline = 'alphabetic'; g.fillStyle = '#37324c'; g.font = '700 ' + Math.round(w * .075) + 'px LimitText,sans-serif'; g.fillText('1년 뒤의 나에게', 0, -h * .345);
        g.fillStyle = 'rgba(55,50,76,.55)'; g.fillRect(-w * .42, -h * .3, w * .84, 1.6); for (i = 0; i < 4; i++) { g.fillStyle = 'rgba(80,70,100,.2)'; g.fillRect(-w * .42, -h * (.125 - i * .152), w * .84, 1); }
        g.fillStyle = 'rgba(55,50,76,.72)'; g.font = Math.max(12, Math.round(w * .045)) + 'px LimitText,sans-serif'; g.fillText('수능 전날에 돌려줍니다', 0, h * .45);
        /* 손글씨: 앞머리 1/4 은 해설을 읽을 틈이다 */
        var k = clamp(((S.wr || 0) - .25) / .75, 0, 1), all = LTR.join('').length, m = Math.round(k * (all + 3)), left = m; if (m !== S.ln) { if (S.ln !== undefined && m > 0 && m <= all + 3) SND.sfx('tpen', .92 + (m % 4) * .05, .85); S.ln = m; }
        g.textAlign = 'left'; g.fillStyle = '#27356e'; g.font = Math.round(w * .128) + 'px LimitPen,LimitHand,cursive'; for (i = 0; i < 3; i++) { g.fillText(LTR[i].slice(0, clamp(left, 0, LTR[i].length)), -w * .37, -h * (.152 - i * .152)); left -= LTR[i].length; }
        if (m > all) { g.strokeStyle = '#d8323f'; g.lineWidth = w * .012; g.lineJoin = g.lineCap = 'round'; starLine(g, w * .32, -h * .19, w * .062, clamp((k * (all + 3) - all) / 3, 0, 1)); }
      }
      if (e <= 0) { put(sheet, 0, 0, -.035); shade(v, .9); return; }
      /* 봉투: 아래에서 올라오고, 반으로 접힌 종이가 들어가고, 뚜껑이 닫힌다 */
      put(function () { g.fillStyle = 'rgba(40,20,10,.3)'; g.fillRect(-ew / 2 + 5, -eh / 2 + 9, ew, eh); g.fillStyle = '#b98f55'; g.fillRect(-ew / 2, -eh / 2, ew, eh); if (c <= 0) { g.fillStyle = '#c99f64'; g.beginPath(); g.moveTo(-ew / 2, -eh / 2); g.lineTo(0, -eh * 1.02); g.lineTo(ew / 2, -eh / 2); g.closePath(); g.fill(); } }, 0, ey, .02);
      if (c <= 0) put(sheet, 0, mix(0, -eh * .52, ease(a)) + eh * .56 * ease(b), tilt, mix(1, .92, ease(a)), mix(1, .5, ease(a)));
      put(function () {
        g.fillStyle = '#e6c48d'; g.beginPath(); g.moveTo(-ew / 2, -eh / 2); g.lineTo(0, eh * .12); g.lineTo(ew / 2, -eh / 2); g.lineTo(ew / 2, eh / 2); g.lineTo(-ew / 2, eh / 2); g.closePath(); g.fill(); g.strokeStyle = 'rgba(120,80,30,.35)'; g.lineWidth = 1.4; g.beginPath(); g.moveTo(-ew / 2, eh / 2); g.lineTo(-ew * .1, eh * .04); g.moveTo(ew / 2, eh / 2); g.lineTo(ew * .1, eh * .04); g.stroke();
        if (c > 0) { f = mix(-.4, .66, ease(c)); g.fillStyle = '#dcb67b'; g.beginPath(); g.moveTo(-ew / 2, -eh / 2); g.lineTo(0, -eh / 2 + eh * f); g.lineTo(ew / 2, -eh / 2); g.closePath(); g.fill(); g.stroke(); }
        if (c >= 1) { g.fillStyle = '#d8323f'; g.beginPath(); g.arc(0, eh * .1, w * .066, 0, 6.29); g.fill(); g.strokeStyle = '#fff3e2'; g.lineWidth = w * .011; g.lineJoin = g.lineCap = 'round'; starLine(g, 0, eh * .1, w * .036, 1); g.fillStyle = '#4a3420'; g.textAlign = 'center'; g.textBaseline = 'alphabetic'; g.font = Math.round(w * .1) + 'px LimitPen,LimitHand,cursive'; g.fillText('1년 뒤의 나에게', 0, eh * .4); }
        if (n > 0) { g.fillStyle = 'rgba(20,10,24,' + .3 * n + ')'; g.fillRect(-ew / 2, -eh / 2, ew, eh); }
      }, 0, ey, .02);
      if (e > .3 && !S.s1) { S.s1 = 1; SND.sfx('card', 1, .5); } if (e > .74 && !S.s2) { S.s2 = 1; SND.sfx('card', .8, .6); } if (e >= 1 && !S.s3) { S.s3 = 1; SND.sfx('tap', .8, .7); }
      shade(v, .9);
    }

    /* 등 14개: 좋아하던 것이 머리 위에 떠 있고, 불이 하나씩 꺼지며 그 말에 줄이 그어진다. rush: 남은 불이 한꺼번에 꺼진다 */
    function drawGone(v, dt, S) {
      v.size(); var g = v.g, W = v.W, H = v.H, ids = S.ids || [], q = g.createLinearGradient(0, 0, 0, H), i, t = S.u = (S.u || 0) + dt * (S.rush ? 2.4 : 1), off0 = S.off || []; if (S.foot && (S.fW !== W || S.fH !== H)) { S.fW = W; S.fH = H; S.ft = S.foot(); }
      /* 짧은 화면에서는 손글씨 종이 위에 세 줄이 다 서도록 줄인다 */ var y3 = Math.min(H * .656, (S.ft || H) - 4), h = Math.min(H * .152, (y3 - 115) / 3), y1 = Math.max(Math.min(h + 71, H * .27), y3 - H * .386); g.setTransform(DPR, 0, 0, DPR, 0, 0);
      q.addColorStop(0, '#080a18'); q.addColorStop(.7, '#11132a'); q.addColorStop(1, '#070812'); g.fillStyle = q; g.fillRect(0, 0, W, H); var n0 = S.n === undefined ? off0.length : S.n, n = 0;
      var R = !!S.on; (R ? ids.concat(['rv']) : ids).forEach(function (id, i) {
        var row = i < 5 ? 0 : i < 10 ? 1 : 2, c = i - row * 5, m = row === 2 && !R ? 4 : 5, sp = Math.min(W * .192, 92), x = W / 2 + (c - (m - 1) / 2) * sp * (row === 2 && !R ? 1.06 : 1), y = [y1, (y1 + y3) / 2, y3][row], ord = (i * 5 + 2) % 14, at = R ? 1.2 + i * .46 : off0.indexOf(id) >= 0 ? -1 : 1.5 + (ord < 3 ? ord * .95 : 2.85 + (ord - 3) * .44), k = clamp((t - at) / .22, 0, 1), fk = k < 1 ? (Math.floor(k * 5) % 2 ? .75 : .2) : 0, on = R ? (k <= 0 ? 0 : fk || 1) : k <= 0 ? 1 : fk, pl = SP[id], cl = hex(S.cols[id] || '#9fb0d8');
        if (k > 0) n++;
        if (on > 0) { var l = g.createLinearGradient(0, y - h * 1.35, 0, y); l.addColorStop(0, 'rgba(255,232,186,0)'); l.addColorStop(1, 'rgba(255,232,186,' + .2 * on + ')'); g.fillStyle = l; g.beginPath(); g.moveTo(x - sp * .1, y - h * 1.35); g.lineTo(x + sp * .1, y - h * 1.35); g.lineTo(x + sp * .43, y); g.lineTo(x - sp * .43, y); g.closePath(); g.fill(); g.fillStyle = 'rgba(255,232,186,' + .3 * on + ')'; g.beginPath(); g.ellipse(x, y, sp * .43, sp * .1, 0, 0, 6.29); g.fill(); }
        if (pl) { if (pl.k) fig(g, pl.k, x, y, h, 0, 0, .42 + .2 * on); if (on > 0) fig(g, R ? pl.n : pl.s, x, y, h, 0, 0, on); }
        var tx = S.lost[id], fs = Math.min(14, sp * .19); g.font = '700 ' + fs + 'px LimitText,sans-serif'; g.textAlign = 'center'; g.fillStyle = rgb(mixc([255, 255, 255], cl, .4), on ? 1 : .42); g.fillText(tx, x, y - h - 9);
        if (R ? k < 1 || t - at < .6 : k > 0) { var tw = g.measureText(tx).width + 8, z = ease(clamp((t - at) / (R ? .6 : .35), 0, 1)); if (R) { g.strokeStyle = '#ff5f6d'; g.lineWidth = 2.2; g.lineCap = 'round'; g.beginPath(); g.moveTo(x - tw / 2 + tw * z, y - h - 9 - fs * mix(.3, .42, z)); g.lineTo(x + tw / 2, y - h - 9 - fs * .42); g.stroke(); return; } g.strokeStyle = '#ff5f6d'; g.lineWidth = 2.2; g.lineCap = 'round'; g.beginPath(); g.moveTo(x - tw / 2, y - h - 9 - fs * .3); g.lineTo(x - tw / 2 + tw * z, y - h - 9 - fs * .42); g.stroke(); }
      });
      S.n = n; if (n > n0) { SND.sfx('lamp', R ? .9 + n * .014 : 1 - n * .018, R ? .3 : .42); if (R) SND.sfx('bell', Math.pow(2, [-12, -10, -8, -5, -3, 0, 2, 4, 7, 9, 12, 14, 16, 19, 24][n - 1] / 12), .26); }
      shade(v, .88);
    }

    /* 휴대폰: 채팅 목록은 비어 있고, 받는 사람이 빈 채로 쓴 한마디를 도로 지운다 */
    function drawPhone(v, dt, S) {
      v.size(); var g = v.g, W = v.W, H = v.H, w = Math.min(W * .54, H * .27, 230), h = w * 1.86, x = W / 2 - w / 2, y = H * .36 - h / 2, t = S.u = (S.u || 0) + dt, T = '내일 시험 잘 봐', n, i, u = w / 200; g.setTransform(DPR, 0, 0, DPR, 0, 0);
      g.fillStyle = '#05060e'; g.fillRect(0, 0, W, H); glow(g, W / 2, H * .36, h * .95, [120, 160, 230], .3);
      g.fillStyle = '#0b0d16'; rr(g, x - 7 * u, y - 7 * u, w + 14 * u, h + 14 * u, 24 * u); g.fill(); g.strokeStyle = '#3a4160'; g.lineWidth = 1.5; g.stroke(); g.save(); rr(g, x, y, w, h, 18 * u); g.clip(); g.fillStyle = '#e9edf5'; g.fillRect(x, y, w, h);
      g.fillStyle = '#26304a'; g.textAlign = 'left'; g.font = '700 ' + 17 * u + 'px LimitText,sans-serif'; g.fillText('채팅', x + 15 * u, y + 40 * u); g.font = 11 * u + 'px LimitText,sans-serif'; g.fillStyle = '#7f89a3'; g.fillText('오후 11:40', x + 15 * u, y + 16 * u);
      g.fillStyle = '#d3d9e6'; g.fillRect(x, y + 54 * u, w, 1); g.textAlign = 'center'; g.font = 13 * u + 'px LimitText,sans-serif'; g.fillStyle = '#8a93ab'; g.fillText('대화 상대가 없습니다', x + w / 2, y + 158 * u);
      g.fillStyle = '#c3cbdb'; g.beginPath(); g.arc(x + w / 2, y + 108 * u, 11 * u, 0, 6.29); g.fill(); g.beginPath(); g.arc(x + w / 2, y + 139 * u, 19 * u, PI, 2 * PI); g.fill();
      g.fillStyle = '#fff'; g.fillRect(x, y + h - 92 * u, w, 92 * u); g.fillStyle = '#d3d9e6'; g.fillRect(x, y + h - 92 * u, w, 1); g.fillRect(x, y + h - 58 * u, w, 1);
      g.textAlign = 'left'; g.font = 13 * u + 'px LimitText,sans-serif'; g.fillStyle = '#7f89a3'; g.fillText('받는 사람', x + 14 * u, y + h - 70 * u);
      n = t < .7 ? 0 : t < 2.3 ? Math.floor((t - .7) / .17) : t < 3.4 ? T.length : T.length - Math.floor((t - 3.4) / .11); n = clamp(n, 0, T.length); if (n !== S.n) { if (S.n !== undefined && n > 0) SND.sfx('tick', n > S.n ? 1.15 : .8, .3); S.n = n; }
      g.fillStyle = '#26304a'; g.font = 15 * u + 'px LimitText,sans-serif'; var s = T.slice(0, n), tw = g.measureText(s).width; g.fillText(s, x + 14 * u, y + h - 23 * u); if (Math.floor(t * 2) % 2 === 0 || (t > .7 && t < 2.3)) g.fillRect(x + 15 * u + tw, y + h - 37 * u, 1.6 * u, 18 * u);
      g.fillStyle = n ? '#f6d64a' : '#e3e6ee'; rr(g, x + w - 42 * u, y + h - 45 * u, 32 * u, 32 * u, 8 * u); g.fill(); g.fillStyle = n ? '#3a3010' : '#fff'; g.beginPath(); g.moveTo(x + w - 32 * u, y + h - 37 * u); g.lineTo(x + w - 20 * u, y + h - 29 * u); g.lineTo(x + w - 32 * u, y + h - 21 * u); g.closePath(); g.fill();
      g.restore(); shade(v, .9);
    }

    /* ════ 맨 끝: 여는 영상을 되비춘다 ════ */
    /* 쌓인 책이 걷히고 덮개가 열리면, 별표만 있던 문제마다 풀이가 적히고 동그라미가 쳐진다 */
    function solved(g, w, h, n, a) {
      for (var i = 0; i < 4; i++) {
        var q = clamp(a - i, 0, 1), x = w * (i % 2 ? .56 : .08), y = h * (i < 2 ? .15 : .58), j, k, p, d; if (q <= 0) break; g.strokeStyle = '#2b449a'; g.lineWidth = w * .009; g.lineJoin = g.lineCap = 'round';
        for (j = 0; j < 3; j++) { p = clamp(q * 4.4 - j, 0, 1) * 12; d = w * [.33, .29, .17][j] / 12; if (p <= 0) break; g.beginPath(); g.moveTo(x, y + w * (.225 + j * .068)); for (k = 1; k <= p; k++) g.lineTo(x + d * k, y + w * (.225 + j * .068) + (k % 2 ? -1 : 1) * w * (.006 + .014 * Math.abs(Math.sin(k * 12.99 + j * 78.2 + i * 37.7 + n * 5.3)))); g.stroke(); }
        p = clamp(q * 3 - 2, 0, 1); if (p > 0) { g.strokeStyle = '#e0343f'; g.lineWidth = w * .016; g.beginPath(); g.ellipse(x + w * .035, y - w * .018, w * .118, w * .098, -.22, -1.3, -1.3 + 6.7 * p); g.stroke(); }
      }
    }
    function drawOpen(v, dt, S) {
      v.size(); var g = v.g, W = v.W, H = v.H, w = Math.min(W * .74, H * .4, 330), h = w * 1.34, cx = W / 2, cy = H * .37, u0 = S.u || 0, u = S.u = u0 + dt, i, q, sh = 1 - ease(clamp((u - 1.55) / .7, 0, 1)); g.setTransform(DPR, 0, 0, DPR, 0, 0);
      g.fillStyle = '#1a1216'; g.fillRect(0, 0, W, H); for (i = 0; i < 9; i++) { g.fillStyle = i % 2 ? 'rgba(255,220,180,.022)' : 'rgba(0,0,0,.1)'; g.fillRect(0, H * i / 9, W, H / 9); } glow(g, W * .8, H * .1, H * .72, [255, 204, 126], .62);
      if (u > 2.5) { var k0 = S.k || 0, k = S.k = Math.min(39, k0 + dt / (k0 < 4 ? .72 : Math.max(.17, .6 - k0 * .028))); if (Math.floor(k) !== Math.floor(k0) || !k0) { if (Math.floor(k) % 5 === 4) SND.sfx('card', 1.1, .3); else SND.sfx('tpen', .95 + (Math.floor(k) % 5) * .06, 1.1); } }
      var n = Math.floor((S.k || 0) / 5), a = (S.k || 0) - n * 5, fl = clamp(a - 4, 0, 1);
      function put(fn, dx, dy, r) { g.save(); g.translate(cx + dx, cy + dy); g.rotate(r); g.translate(-w / 2, -h / 2); fn(); g.restore(); }
      put(function () { g.fillStyle = 'rgba(0,0,0,.45)'; g.fillRect(8, 11, w, h); for (var j = 3; j >= 0; j--) { g.fillStyle = j ? '#d9d0ba' : '#f7f0de'; g.fillRect(j * 1.6, j * 1.8, w, h); } }, 0, 0, -.045);
      if (fl > 0) put(function () { leaf(g, w, h, n + 1, 99); }, 0, 0, -.045);
      put(function () { leaf(g, w, h, n, 99); solved(g, w, h, n, Math.min(4, a)); if (fl > 0) { g.fillStyle = 'rgba(20,10,20,' + .3 * fl + ')'; g.fillRect(0, 0, w, h); } }, fl ? -fl * fl * W * .95 : 0, fl * -18, -.045 - fl * .32);
      if (sh > 0) put(function () { g.fillStyle = 'rgba(0,0,0,' + .5 * sh + ')'; g.fillRect(0, 0, w, h); g.save(); g.scale(Math.max(.02, sh), 1); cover(g, w, h, BOOKC[0]); g.restore(); }, 0, 0, -.045);
      for (i = 1; i < 4; i++) { q = clamp((u - .5 - (3 - i) * .32) / .5, 0, 1); if (q >= 1) continue; q = q * q; (function (i, q) { put(function () { g.fillStyle = 'rgba(0,0,0,.35)'; g.fillRect(7, 10, w, h); cover(g, w, h, BOOKC[i]); }, [0, 13, -11, 9][i], [0, 12, 20, 30][i] - q * H * .95, [0, .07, -.12, .03][i]); })(i, q); }
      for (i = 0; i < 4; i++) { q = .5 + i * .32 + (i > 2 ? .09 : 0); if (u0 < q && u >= q) SND.sfx('card', i > 2 ? 1 : .8, .4); }
      shade(v, .9);
    }

    /* 단톡에 한마디를 보내면 답장이 차례로 온다. S.talk: [누구, 말] 의 줄. 첫 줄이 내 말 */
    function drawTalk(v, dt, S) {
      v.size(); if (S.foot && (S.fW !== v.W || S.fH !== v.H)) { S.fW = v.W; S.fH = v.H; S.ft = S.foot(); }
      var g = v.g, W = v.W, H = v.H, w = Math.min(W * .64, H * .3, 268), h = w * 1.86, x = W / 2 - w / 2, y = Math.max(40, Math.min(H * .37 - h / 2, (S.ft || H) - h - 20)), t = S.u = (S.u || 0) + dt, u = w / 200, M = S.talk || [], T = M[0] ? M[0][1] : '', n, i, z = Math.max(12, 12.5 * u), F = 'px LimitText,sans-serif', yy, tw, sent = t > 2.1; g.setTransform(DPR, 0, 0, DPR, 0, 0);
      g.fillStyle = '#05060e'; g.fillRect(0, 0, W, H); glow(g, W / 2, H * .36, h * .95, [255, 214, 150], .34);
      g.fillStyle = '#0b0d16'; rr(g, x - 7 * u, y - 7 * u, w + 14 * u, h + 14 * u, 24 * u); g.fill(); g.strokeStyle = '#3a4160'; g.lineWidth = 1.5; g.stroke(); g.save(); rr(g, x, y, w, h, 18 * u); g.clip(); g.fillStyle = '#c9d6ea'; g.fillRect(x, y, w, h);
      g.fillStyle = '#e9edf5'; g.fillRect(x, y, w, 40 * u); g.fillStyle = '#26304a'; g.textAlign = 'left'; g.textBaseline = 'alphabetic'; g.font = '700 ' + Math.max(12, 14 * u) + F; g.fillText('별똥별 1개 본 사람들', x + 13 * u, y + 26 * u);
      /* 적는 칸 */ g.fillStyle = '#fff'; g.fillRect(x, y + h - 42 * u, w, 42 * u); n = sent ? 0 : clamp(Math.floor((t - .6) / .16), 0, T.length); if (n !== S.n) { if (n > 0) SND.sfx('tick', 1.15, .3); S.n = n; } g.fillStyle = '#26304a'; g.font = z + F; tw = g.measureText(T.slice(0, n)).width; g.fillText(T.slice(0, n), x + 13 * u, y + h - 16 * u); if (!sent && Math.floor(t * 2) % 2 === 0) g.fillRect(x + 14 * u + tw, y + h - 28 * u, 1.6 * u, 15 * u);
      g.fillStyle = n ? '#f6d64a' : '#e3e6ee'; rr(g, x + w - 36 * u, y + h - 35 * u, 28 * u, 28 * u, 7 * u); g.fill(); g.fillStyle = n ? '#3a3010' : '#fff'; g.beginPath(); g.moveTo(x + w - 27 * u, y + h - 28 * u); g.lineTo(x + w - 16 * u, y + h - 21 * u); g.lineTo(x + w - 27 * u, y + h - 14 * u); g.closePath(); g.fill();
      /* 말풍선 */
      yy = y + 52 * u; var bh = z + 13 * u, c = 0; for (i = 0; i < M.length; i++) {
        var at = i ? 2.35 + i * .72 : 2.1, a = clamp((t - at) / .18, 0, 1); if (a <= 0) break; c++; var who = M[i][2], nm = i ? who[0] + '  ' : ''; g.font = '700 ' + z + F; var nw = i ? g.measureText(nm).width : 0; g.font = z + F; tw = g.measureText(M[i][1]).width + nw + 18 * u; var bx = i ? x + 9 * u : x + w - 9 * u - tw, by = yy + (1 - ease(a)) * 9; g.globalAlpha = a;
        g.fillStyle = i ? '#fff' : '#f6d64a'; rr(g, bx, by, tw, bh, 9 * u); g.fill(); if (i) { g.font = '700 ' + z + F; g.fillStyle = rgb(mixc(hex(who[1]), [24, 22, 48], .42)); g.fillText(nm, bx + 9 * u, by + bh / 2 + z * .36); g.font = z + F; } g.fillStyle = '#26304a'; g.fillText(M[i][1], bx + 9 * u + nw, by + bh / 2 + z * .36); g.globalAlpha = 1; yy += bh + (i ? 6 : 10) * u;
      }
      if (c !== (S.c || 0)) { S.c = c; SND.sfx('pop', .96 + c * .035, .5); }
      g.restore(); shade(v, .9);
    }

    /* 1년 뒤의 나에게 다시 쓰는 편지: 첫 편지와 같은 종이. S.mt: 내가 적은 한 줄(mon 일 때만 그린다), S.mc: 그 아래에 적히는 말, S.mk: 적힌 글자 수 */
    function drawMine(v, dt, S) {
      v.size(); var g = v.g, W = v.W, H = v.H, w = Math.min(W * .82, H * .42, 344), h = w * 1.34, cx = W / 2, cy = Math.max(h / 2 + 22, H * .39), x0 = cx - w * .42, y0 = cy - h * .345, lh = h * .108, fs = w * .1, i, q, L = [], left = S.mk || 0, r = 0; g.setTransform(DPR, 0, 0, DPR, 0, 0);
      g.fillStyle = '#1a1216'; g.fillRect(0, 0, W, H); for (i = 0; i < 9; i++) { g.fillStyle = i % 2 ? 'rgba(255,220,180,.022)' : 'rgba(0,0,0,.1)'; g.fillRect(0, H * i / 9, W, H / 9); } glow(g, W * .8, H * .1, H * .72, [255, 204, 126], .62);
      g.fillStyle = 'rgba(0,0,0,.4)'; g.fillRect(cx - w / 2 + 6, cy - h / 2 + 9, w, h); q = g.createLinearGradient(0, cy - h / 2, 0, cy + h / 2); q.addColorStop(0, '#fffdf6'); q.addColorStop(1, '#f5eedd'); g.fillStyle = q; g.fillRect(cx - w / 2, cy - h / 2, w, h);
      g.textAlign = 'center'; g.textBaseline = 'alphabetic'; g.fillStyle = '#37324c'; g.font = '700 ' + Math.round(w * .075) + 'px LimitText,sans-serif'; g.fillText('1년 뒤의 나에게', cx, cy - h * .395); g.fillStyle = 'rgba(55,50,76,.55)'; g.fillRect(x0, y0, w * .84, 1.6); g.fillStyle = 'rgba(80,70,100,.2)'; for (i = 1; i < 8; i++) g.fillRect(x0, y0 + lh * i, w * .84, 1);
      g.textAlign = 'left'; g.fillStyle = '#27356e'; function font(z) { g.font = z.toFixed(1) + 'px LimitPen,LimitHand,cursive'; }
      if (S.mon && S.mt) { do { font(fs); L = wrap(g, S.mt, w * .84); } while (L.length > 4 && (fs *= .94) > 12); for (i = 0; i < L.length; i++) g.fillText(L[i], x0, y0 + lh * (i + .8)); r = L.length + (L.length > 4 ? 0 : 1); fs = w * .1; }
      S.geo = { x: x0, y: y0, w: w * .84, lh: lh, fs: fs }; font(w * .1); (S.mc || []).forEach(function (t) { g.fillText(t.slice(0, clamp(Math.floor(left), 0, t.length)), x0, y0 + lh * (r + .8)); left -= t.length; r++; });
      shade(v, .9);
    }
    function wrap(g, t, w) {                                       // 낱말 단위로 줄을 바꾸고, 한 낱말이 줄보다 길면 글자에서 끊는다
      var L = [], c = ''; t.split(' ').forEach(function (q) { var n = c ? c + ' ' + q : q; if (g.measureText(n).width <= w) { c = n; return; } if (c) L.push(c); c = ''; q.split('').forEach(function (ch) { if (c && g.measureText(c + ch).width > w) { L.push(c); c = ''; } c += ch; }); }); if (c) L.push(c); return L;
    }

    /* 거꾸로 가는 날짜: 하늘이 1년을 되감는다. z: 되돌아간 날수(0~399) */
    function drawRew(v, dt, S) {
      v.size(); var g = v.g, W = v.W, z = S.z || 0, P = view(v, .56, .92, 1.62), C = pal(GREY, z), Q = pal(COLR, 399 - z), i; for (i = 0; i < 5; i++) C[i] = mixc(C[i], Q[i], .5 * (S.sp || 0)); g.setTransform(DPR, 0, 0, DPR, 0, 0); world(v, C, P); stars(v, P, clamp(1 - z / 60, 0, 1) * .8 + clamp((z - 372) / 27, 0, 1) * .5); town(v, P, mixc(C[2], C[0], .5), .85);
      var m = v.mv; v.mv = 1; drift(v, dt * (1 + 7 * (S.sp || 0)), true, season(z), z < 40); v.mv = m; shade(v, .7);
      /* 답장으로 보낸 노트가 1년 전 쪽으로 날아간다 */
      var f = ease(clamp(z / 399, 0, 1)), w = mix(Math.min(W * .3, 130), W * .055, f), y = mix(v.H * .67, P.yh - w * .3, f), u = S.fl = (S.fl || 0) + dt; glow(g, W / 2, y, w * 1.5, [255, 226, 160], .34); g.save(); g.translate(W / 2 + Math.sin(u * 2.1) * w * .16, y); g.rotate(Math.sin(u * 2.7) * .14); g.fillStyle = 'rgba(0,0,0,.3)'; rr(g, -w / 2 + 3, -w * .68 + 5, w, w * 1.36, w * .05); g.fill(); g.fillStyle = '#efe6cf'; g.fillRect(-w / 2 + w * .06, -w * .66, w * .96, w * 1.32); g.fillStyle = '#26305f'; rr(g, -w / 2, -w * .68, w, w * 1.36, w * .05); g.fill(); g.fillStyle = '#141a3c'; g.fillRect(-w / 2, -w * .68, w * .09, w * 1.36);
      g.fillStyle = '#f4eedb'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = Math.max(1, w * .3) + 'px LimitPen,LimitHand,cursive'; g.fillText('LIMIT', w * .04, 0); g.textBaseline = 'alphabetic'; g.restore();
    }

    /* ── 문. li: 문 밑의 불빛, feet: 불빛을 가린 두 발, near: 다가간 정도, op: 열린 정도. out: 바깥(복도)에서 본 문 ── */
    function drawDoor(v, dt, S) {
      v.size(); var g = v.g, W = v.W, H = v.H, k = mix(.8, 1.16, ease(S.near || 0)), cx = W / 2, by = H * mix(.6, .655, ease(S.near || 0)), w = W * .47 * k, h = w * 2.02, x = cx - w / 2, y = by - h, li = S.li === undefined ? 1 : S.li, op = ease(S.op || 0), q, i; g.setTransform(DPR, 0, 0, DPR, 0, 0);
      q = g.createLinearGradient(0, 0, 0, by); q.addColorStop(0, '#0a0b16'); q.addColorStop(1, S.out ? '#1b1b2c' : '#14152a'); g.fillStyle = q; g.fillRect(0, 0, W, by); g.fillStyle = '#0b0b15'; g.fillRect(0, by, W, H - by); g.fillStyle = 'rgba(255,255,255,.035)'; g.fillRect(0, by - 9 * k, W, 9 * k);
      var warm = S.out ? [255, 214, 138] : [255, 226, 176];
      if (li > 0) { q = g.createLinearGradient(0, by, 0, by + H * .2); q.addColorStop(0, rgb(warm, .5 * li)); q.addColorStop(1, rgb(warm, 0)); g.fillStyle = q; g.beginPath(); g.moveTo(x + 2, by); g.lineTo(x + w - 2, by); g.lineTo(x + w * (1.28 + op * .3), by + H * .2); g.lineTo(x - w * (.28 + op * .3), by + H * .2); g.closePath(); g.fill(); glow(g, cx, by, w * .75, warm, .2 * li); }
      g.fillStyle = '#23223a'; g.fillRect(x - 11 * k, y - 11 * k, w + 22 * k, h + 11 * k);
      if (op > 0) { q = g.createLinearGradient(0, y, 0, by); q.addColorStop(0, '#fff1cc'); q.addColorStop(1, '#f3d79c'); g.fillStyle = q; g.fillRect(x, y, w, h); g.fillStyle = 'rgba(160,120,80,.35)'; g.fillRect(x, by - h * .16, w, h * .16); } else { g.fillStyle = rgb(warm, li); g.fillRect(x, by - 4 * k, w, 4 * k); }
      /* 문짝: 왼쪽 경첩을 축으로 이쪽으로 열린다 */
      var pw = w * (1 - op * .82), sk = op * h * .07; g.fillStyle = S.out ? '#3b3450' : '#2c2944'; g.beginPath(); g.moveTo(x, y); g.lineTo(x + pw, y - sk); g.lineTo(x + pw, by - (op ? 0 : 4 * k) + sk); g.lineTo(x, by - (op ? 0 : 4 * k)); g.closePath(); g.fill();
      g.strokeStyle = 'rgba(0,0,0,.32)'; g.lineWidth = 2.5 * k; for (i = 0; i < 2; i++) { var ty = y + h * (i ? .54 : .08), th = h * (i ? .36 : .38); g.strokeRect(x + pw * .16, ty, pw * .68, th); }
      g.fillStyle = '#b9a67e'; g.beginPath(); g.arc(x + pw * .9, y + h * .52, 5 * k * (1 - op * .4), 0, 6.29); g.fill();
      if (S.feet > 0) { g.fillStyle = 'rgba(10,10,20,' + .96 * S.feet + ')'; for (i = -1; i < 2; i += 2) { var fx = cx + i * w * .13; g.fillRect(fx - w * .062, by - 4 * k, w * .124, 4 * k); g.globalAlpha = .55 * S.feet; g.beginPath(); g.moveTo(fx - w * .06, by); g.lineTo(fx + w * .06, by); g.lineTo(fx + i * w * .1 + w * .09, by + H * .17); g.lineTo(fx + i * w * .1 - w * .09, by + H * .17); g.closePath(); g.fill(); g.globalAlpha = 1; } }
      if (S.out && SP.me) { var Bd = SP.bk && SP.bk.b; if (Bd) glow(g, cx - w * .02, by + H * .075 - h * .5, h * .55, [226, 238, 255], .14); fig(g, Bd || SP.me.k, cx - w * .02, by + H * .075, h * .98, v.ph, v.mv, Bd ? .9 : 1); }
      shade(v, .86);
    }

    /* ── 뒤를 돌아본 방: 백지가 서 있다 ── */
    function drawBaek(v, dt, S) {
      v.size(); var g = v.g, W = v.W, H = v.H, q, y = H * .655, h = H * .47; g.setTransform(DPR, 0, 0, DPR, 0, 0); S.k = Math.min(1, (S.k || 0) + dt * .8);
      g.fillStyle = '#0b0c18'; g.fillRect(0, 0, W, H); q = g.createLinearGradient(0, H * .56, 0, H); q.addColorStop(0, '#12121f'); q.addColorStop(1, '#090912'); g.fillStyle = q; g.fillRect(0, H * .58, W, H * .42);
      q = g.createLinearGradient(0, H * .95, 0, H * .6); q.addColorStop(0, 'rgba(255,232,186,.34)'); q.addColorStop(1, 'rgba(255,232,186,.02)'); g.fillStyle = q; g.beginPath(); g.moveTo(W * .3, H * .6); g.lineTo(W * .7, H * .6); g.lineTo(W * .98, H); g.lineTo(W * .02, H); g.closePath(); g.fill();
      if (SP.me) { glow(g, W / 2, y - h * .55, h * .75, [226, 234, 255], .24 * S.k); fig(g, SP.me.w, W / 2, y, h, 0, 0, S.k); }
      shade(v, .8);
    }

    /* ── 2학년 3반 뒷문. q: 문까지 남은 거리(1, 1/2, 1/4, …), bj: 백지(0~1), go: 백지가 문 안으로 들어간 정도 ── */
    function pane(S) {                                             // 작은 창 안의 교실: 제 색이 그대로 살아 있다
      if (S.wc) return S.wc; var w = 300, h = 176, c = off(w, h), g = c.getContext('2d'); g.imageSmoothingEnabled = false; g.fillStyle = '#f1e2c0'; g.fillRect(0, 0, w, h); if (S.cls) g.drawImage(S.cls, 0, 6, 96, 56, 0, 0, w, h); g.imageSmoothingEnabled = true;
      q = g.createLinearGradient(0, 0, 0, h); var q; q.addColorStop(0, 'rgba(255,226,160,.25)'); q.addColorStop(1, 'rgba(255,190,110,.3)'); g.fillStyle = q; g.fillRect(0, 0, w, h);
      var p = SP.c08 && SP.c08.n; if (p) g.drawImage(p, 0, 0, p.width, p.height * .3, 158, 26, p.width * .92, p.height * .3 * .92);
      p = SP.bk && SP.bk.n || SP.me && SP.me.k; if (p) { g.globalAlpha = .96; g.drawImage(p, 0, 0, p.width, p.height * .3, 30, 46, p.width * 1.12, p.height * .3 * 1.12); g.globalAlpha = 1; }
      return S.wc = c;
    }
    function drawGate(v, dt, S) {
      v.size(); var g = v.g, W = v.W, H = v.H, q, i, u = S.zoom || 0, k = 1 + u * .5, dw = W * .6 * k, dh = H * .43 * k, x = W / 2 - dw / 2, yt = H * (.6 + u * .1), y = yt - dh, rem = S.q === undefined ? 1 : S.q; g.setTransform(DPR, 0, 0, DPR, 0, 0);
      q = g.createLinearGradient(0, 0, 0, yt); q.addColorStop(0, '#24222f'); q.addColorStop(1, '#3a3644'); g.fillStyle = q; g.fillRect(0, 0, W, yt); q = g.createLinearGradient(0, yt, 0, H); q.addColorStop(0, '#2b2833'); q.addColorStop(1, '#0e0d15'); g.fillStyle = q; g.fillRect(0, yt, W, H - yt); g.fillStyle = '#1c1a26'; g.fillRect(0, yt - 7, W, 7);
      g.fillStyle = '#1f1c29'; g.fillRect(x - 9, y - 9, dw + 18, dh + 9); g.fillStyle = '#4a4148'; g.fillRect(x, y, dw, dh); g.fillStyle = 'rgba(0,0,0,.22)'; g.fillRect(x + dw / 2 - 1.5, y, 3, dh); g.fillStyle = '#6a5c5a'; g.fillRect(x + dw * .55, y + dh * .62, 6, dh * .12);
      /* 문패(창에 바싹 다가서면 화면 위로 잘리므로 스러진다) */ g.globalAlpha = clamp(1 - u * 1.6, 0, 1); g.fillStyle = '#e9e3d2'; rr(g, W / 2 - 40, y - 42, 80, 24, 3); g.fill(); g.fillStyle = '#2b2540'; g.font = '14px Galmuri11,sans-serif'; g.textAlign = 'center'; g.fillText('2학년 3반', W / 2, y - 25); g.globalAlpha = 1;
      /* 창 */
      var ww = dw * .84, wh = ww * 176 / 300, wx = W / 2 - ww / 2, wy = y + dh * .1; glow(g, W / 2, wy + wh / 2, ww * .95, [255, 214, 140], .5 + .06 * Math.sin(v.t * 1.3)); g.drawImage(pane(S), wx, wy, ww, wh); g.strokeStyle = '#2a2530'; g.lineWidth = 6; g.strokeRect(wx, wy, ww, wh);
      q = g.createLinearGradient(0, yt, 0, yt + H * .24); q.addColorStop(0, 'rgba(255,214,140,.3)'); q.addColorStop(1, 'rgba(255,214,140,0)'); g.fillStyle = q; g.beginPath(); g.moveTo(wx, yt); g.lineTo(wx + ww, yt); g.lineTo(W * .98, yt + H * .24); g.lineTo(W * .02, yt + H * .24); g.closePath(); g.fill();
      /* 남은 거리: 반, 반의 반, … 문턱에 다가가지만 닿지 않는다 */
      var y0 = H * .765, fx = W * .4; function yy(r) { return yt + 3 + (y0 - yt - 3) * r; }
      if (SP.me && !S.none) {
        var hh = H * mix(.335, .4, rem) * k, go = S.go || 0, B = SP.bk || SP.me;
        if (go > 0 && go < 1) { /* 노트: 발치에서 문틈으로 밀려 들어간다 */ var e2 = ease(go), nw = hh * .2 * (1 - e2 * .35), nh2 = nw * .3, nx = mix(fx + hh * .1, W * .5, e2), ny = mix(yy(rem) + 4, yt + 1, e2), na = clamp(go * 8, 0, 1) * clamp((1 - go) * 4, 0, 1); glow(g, nx, ny - nh2 / 2, nw * 1.6, [150, 220, 255], .5 * na); g.globalAlpha = na; g.fillStyle = '#1b2042'; rr(g, nx - nw / 2, ny - nh2, nw, nh2, 2); g.fill(); g.strokeStyle = '#d9b54a'; g.lineWidth = 1.2; rr(g, nx - nw / 2 + 2, ny - nh2 + 2, nw - 4, Math.max(1, nh2 - 4), 1); g.stroke(); g.fillStyle = '#fbf3dc'; g.fillRect(nx - nw * .3, ny - nh2 - 2, nw * .6, 2.5); g.globalAlpha = 1; }
        glow(g, fx, yy(rem) - hh * .5, hh * .6, [226, 238, 255], .16); fig(g, B.b || B.k, fx, yy(rem) + 6, hh, S.zoom ? 0 : v.ph, S.zoom ? 0 : v.mv, .88);
      }
      shade(v, .84);
    }

    /* 뒷문의 작은 창에 바싹 붙어 들여다본 교실(2026-10-14 체육 시간). 사람은 없고, 글자가 적힌 것만 들어간다. wa: 0→1 찢은 장이 문 두드린 애의 책상에 내려앉는다 · 1→2 노트가 내 책상으로 건너가고 그 애가 들어온다 · 2→3 그 애가 읽다가 고개를 들고, 노트가 서랍으로 들어간다 */
    function drawWin(v, dt, S) {
      v.size(); var g = v.g, W = v.W, H = v.H, a = S.wa || 0, q, i, fw = Math.min(W * .92, H * .62), fy = Math.max(H * .185, 128), fh = Math.min(fw * .95, H * .75 - fy - 14), fx = W / 2 - fw / 2, ty = fy + fh * .7, x1 = fx + fw * .27, x2 = fx + fw * .72, h = fh * 1.08, dw = fw * .34, th = fh * .04, sh = fh * .125, foot = ty + h * .53;
      g.setTransform(DPR, 0, 0, DPR, 0, 0); q = g.createLinearGradient(0, 0, 0, H); q.addColorStop(0, '#332c36'); q.addColorStop(.55, '#4a4148'); q.addColorStop(1, '#1b1722'); g.fillStyle = q; g.fillRect(0, 0, W, H); g.fillStyle = 'rgba(0,0,0,.22)'; g.fillRect(W / 2 - 1.5, 0, 3, H);
      glow(g, W / 2, fy + fh / 2, fw * .82, [255, 214, 140], .34 + .04 * Math.sin(v.t * 1.3)); g.fillStyle = '#241f2b'; rr(g, fx - 9, fy - 9, fw + 18, fh + 18, 5); g.fill();
      g.fillStyle = '#e9e3d2'; rr(g, W / 2 - 40, fy - 42, 80, 24, 3); g.fill(); g.fillStyle = '#2b2540'; g.font = '14px Galmuri11,sans-serif'; g.textAlign = 'center'; g.fillText('2학년 3반', W / 2, fy - 25);
      g.save(); g.beginPath(); g.rect(fx, fy, fw, fh); g.clip(); g.fillStyle = '#e4d6b6'; g.fillRect(fx, fy, fw, fh); if (S.cls) { g.imageSmoothingEnabled = false; g.drawImage(S.cls, 0, 13, 96, 96 * fh / fw, fx, fy, fw, fh); g.imageSmoothingEnabled = true; } q = g.createLinearGradient(0, fy, 0, fy + fh); q.addColorStop(0, 'rgba(255,232,176,.12)'); q.addColorStop(1, 'rgba(120,76,40,.24)'); g.fillStyle = q; g.fillRect(fx, fy, fw, fh);
      var B = S.rv === 'c01', fall = B ? ease((a - 2.62) / .2) : 0, up = ease((a - 1.74) / .2), hop = a > 2.62 && a < 2.84 ? Math.sin((a - 2.62) / .22 * PI) : 0;
      function chair(x, r) { g.save(); g.translate(x, ty + fh * .3); g.rotate(r); g.fillStyle = '#6f7789'; g.fillRect(-fw * .05, -fh * .36, fw * .012, fh * .36); g.fillRect(fw * .038, -fh * .36, fw * .012, fh * .36); g.fillStyle = '#b98350'; rr(g, -fw * .058, -fh * .375, fw * .116, fh * .1, 3); g.fill(); g.fillRect(-fw * .058, -fh * .17, fw * .116, fh * .028); g.restore(); }
      chair(fx + fw * .5, -1.25 * fall); chair(fx + fw * .945, 1.2 * fall);
      /* 노트와 찢은 장이 푸른빛에 싸여 스스로 움직인다(글자만 닿는다) */ var gl = ease((a - 1) / .56), bx = mix(x2, x1, gl), al = ease(a / .3), bob = Math.sin(v.t * 2.3) * fh * .008;
      /* 문 두드린 애: 편지를 집어 들고 읽다가 고개를 든다 */ var ra = ease((a - 1.52) / .16); if (SP.rv && ra > 0) fig(g, SP.rv.n, x2 + fw * .16 * (1 - ra), foot - hop * fh * .05, h * tall(S.rv) / 1.7, a * 30, a < 1.68 ? 1 : 0, ra);
      function desk(x, nm) {
        g.fillStyle = '#4d5363'; g.fillRect(x - dw * .43, ty + th, 5, fh * .4); g.fillRect(x + dw * .43 - 5, ty + th, 5, fh * .4);
        g.fillStyle = '#8b93a6'; g.fillRect(x - dw * .46, ty + th, dw * .92, sh); g.fillStyle = '#1f2230'; g.fillRect(x - dw * .4, ty + th + sh * .22, dw * .8, sh * .56);
        g.fillStyle = 'rgba(0,0,0,.25)'; g.fillRect(x - dw * .46, ty + th, dw * .92, 2); g.fillStyle = '#c58d58'; rr(g, x - dw / 2, ty, dw, th, 2); g.fill(); g.fillStyle = '#e6b984'; g.fillRect(x - dw / 2 + 1, ty, dw - 2, 2);
        if (nm) { g.font = '700 12px LimitText,sans-serif'; var tw2 = g.measureText(nm).width + 12, ny = ty + th + sh + 4; g.fillStyle = '#fffdf4'; rr(g, x - tw2 / 2, ny, tw2, 18, 3); g.fill(); g.fillStyle = '#2b2540'; g.fillText(nm, x, ny + 13.5); }
      }
      desk(x1, S.nm && S.nm[0]); desk(x2, S.nm && S.nm[1]);
      /* 노트: 들고 있다가 서랍으로 들어간다 */ var k = ease((a - 2.06) / .46), nx = bx - fw * .075 * (1 - gl), nw = mix(fw * .125, dw * .5, k), nh = mix(fw * .165, sh * .34, k), ny2 = mix(ty - fh * .17 + bob, ty + th + sh * .5 - sh * .17, k); if (al > 0) { glow(g, nx, ny2 + nh / 2, fw * .16, [150, 220, 255], .6 * al * (1 - k)); g.globalAlpha = al; g.fillStyle = '#1b2042'; rr(g, nx - nw / 2, ny2, nw, nh, 2); g.fill(); g.strokeStyle = '#d9b54a'; g.lineWidth = 1.4; rr(g, nx - nw / 2 + 2.5, ny2 + 2.5, nw - 5, Math.max(1, nh - 5), 1); g.stroke(); if (k < .45) { g.globalAlpha = al * (1 - k / .45); g.fillStyle = '#f2d45c'; g.font = '12px Galmuri11,sans-serif'; g.fillText('LIMIT', nx, ny2 + nh * .5); } g.globalAlpha = 1; }
      /* 편지: 뜯긴 자국이 있는 종이 1장 */ var pa = al; if (pa > 0) { var lay = a < 1.74 ? ease((a - .45) / .34) : 1 - up, px = x2 + fw * .065 * (a < 1.74 ? 1 - lay : 0), pw = mix(fw * .12, dw * .42, lay), ph2 = mix(fw * .15, 5, lay), py = mix(ty - fh * .15 + bob, ty - 4, lay) - hop * fh * .05; if (lay < .6) glow(g, px, py + ph2 / 2, fw * .13, [150, 220, 255], .5 * pa * (1 - lay / .6)); if (lay > .6) glow(g, x2, ty - 3, fw * .14, [255, 236, 170], .55 * lay); g.globalAlpha = pa; g.fillStyle = '#fbf3dc'; g.beginPath(); g.moveTo(px - pw / 2, py); g.lineTo(px + pw / 2, py); g.lineTo(px + pw / 2, py + ph2); g.lineTo(px - pw / 2, py + ph2); for (i = 6; i > 0; i--) g.lineTo(px - pw / 2 + (i % 2 ? 2.4 : -.6), py + ph2 * i / 7); g.closePath(); g.fill(); if (lay < .5) { g.strokeStyle = 'rgba(60,52,80,.55)'; g.lineWidth = 1.2; for (i = 1; i < 5; i++) { g.beginPath(); g.moveTo(px - pw * .34, py + ph2 * i / 5.4); g.lineTo(px + pw * (i === 4 ? .08 : .36), py + ph2 * i / 5.4); g.stroke(); } } g.globalAlpha = 1; }
      if (a > 2.64) { var e = clamp((a - 2.64) / .06, 0, 1); g.globalAlpha = e; g.font = '700 ' + Math.round(fh * .12) + 'px LimitText,sans-serif'; g.lineWidth = 5; g.strokeStyle = '#2b2540'; g.lineJoin = 'round'; g.strokeText('!', x2 + fw * .13, ty - fh * .42 - hop * 6); g.fillStyle = '#f2d45c'; g.fillText('!', x2 + fw * .13, ty - fh * .42 - hop * 6); g.globalAlpha = 1; }
      /* 유리에 비친 빛 */ g.fillStyle = 'rgba(255,255,255,.07)'; g.beginPath(); g.moveTo(fx + fw * .1, fy); g.lineTo(fx + fw * .24, fy); g.lineTo(fx - fw * .04, fy + fh); g.lineTo(fx - fw * .18, fy + fh); g.closePath(); g.fill(); g.beginPath(); g.moveTo(fx + fw * .3, fy); g.lineTo(fx + fw * .34, fy); g.lineTo(fx + fw * .06, fy + fh); g.lineTo(fx + fw * .02, fy + fh); g.closePath(); g.fill(); g.restore();
      g.strokeStyle = '#14111b'; g.lineWidth = 3; g.strokeRect(fx, fy, fw, fh); shade(v, .84);
    }

    /* ── 방 안에서 마주 선 모습: 처음의 내가 반씩 다가온다. D: 남은 거리, me: 내가 내디딘 정도(0~1) ── */
    function drawMeet(v, dt, S) {
      v.size(); var g = v.g, W = v.W, H = v.H, q, i, D = S.D, my = ease(S.me || 0), yt = H * .47; g.setTransform(DPR, 0, 0, DPR, 0, 0);
      q = g.createLinearGradient(0, 0, 0, yt); q.addColorStop(0, '#2b2740'); q.addColorStop(1, '#4b3d4c'); g.fillStyle = q; g.fillRect(0, 0, W, yt); q = g.createLinearGradient(0, yt, 0, H); q.addColorStop(0, '#4a3840'); q.addColorStop(1, '#1a1420'); g.fillStyle = q; g.fillRect(0, yt, W, H - yt); g.fillStyle = 'rgba(0,0,0,.22)'; g.fillRect(0, yt - 6, W, 6);
      var dw = W * .4, dh = H * .385, dx = W / 2 - dw / 2; g.fillStyle = '#6a5a60'; g.fillRect(dx - 9, yt - dh - 9, dw + 18, dh + 9); g.fillStyle = '#0b0b16'; g.fillRect(dx, yt - dh, dw, dh); g.fillStyle = '#7b6568'; g.beginPath(); g.moveTo(dx, yt - dh); g.lineTo(dx - W * .1, yt - dh - 12); g.lineTo(dx - W * .1, yt + 16); g.lineTo(dx, yt); g.closePath(); g.fill();
      glow(g, W * .96, H * .42, W * .9, [255, 208, 130], .34 + .3 * my);
      var P = { hc: 1.55, F: W * .92, yh: H * .27 }, cam = 1.55 - my * .42, d = Math.max(.32, cam + D * (1 - my)); function gy(r) { return P.yh + P.hc * P.F / (cam + r); }
      /* 내가 선 자리에 고인 불빛. 한 걸음 내디디면 밝아진다 */ var oy = gy(0); if (oy < H + 60) { g.save(); g.translate(W / 2, oy); g.scale(1, .3); glow(g, 0, 0, W * (.2 + .3 * my), [255, 236, 196], .3 + .6 * my); g.restore(); }
      var s = P.F / d, y = P.yh + P.hc * s; if (SP.me && SP.me.h) { glow(g, W / 2, y - s, s * 1.1, mixc([214, 228, 255], [255, 232, 190], my), .12 + my * .34); fig(g, SP.me.h, W / 2, y, tall(S.av) * s, v.ph, S.mv || 0, .96); if (SP.me.n && my > 0) fig(g, SP.me.n, W / 2, y, tall(S.av) * s, v.ph, S.mv || 0, my * .75); }      // 다가설수록 제 색이 돌아온다
      shade(v, .7 - .25 * my);
    }

    /* ══ 진행: 짧은 대본(배열)을 한 칸씩 읽어 가며 그림과 글을 보여 준다 ══
       대본 한 칸: ['sc', 장면, {처음 값}] · ['t', 처음의 나의 말] · ['nar', 해설] · ['q', 문밖의 말] · ['say', 누구, 말] · ['pen', 노트의 글] · ['big', 큰 글자, 소리] · ['snd', 소리, 크기, 쉼]
                    ['set', {값}, 초, 기다림] · ['btn', 단추, 덧말] · ['near', 초] · ['go', 며칠 전, 인물, 초] · ['turn'] · ['half', {몇 번째: 글}] · ['cover'] · ['write', 줄들, 쪽지] · ['voice', 도움말, 글, 먼저 썼다가 지워지는 글]
                    ['chat', 몇째 토막] 고3 한 해의 단톡(D.chat) · ['god', 말] 어둠 속의 목소리
                    ['fw'] · ['come'] · ['step'] · ['pf', 초] · ['star'] · ['cam', 날짜, 머무는 초] · ['pic', 초] · ['ask'] · ['mine', 줄들] · ['mus', 곡] · ['wait', 초] · ['clr']
       o.auto: 저절로 흐른다(여는 이야기). 눌러도 빨라지지 않는다.
       o.next: 읽을 글은 「넘기기」를 눌러야 넘어간다(진엔딩). "그냥 맨마지막에도 넘기기 버튼을 만들자. 자동으로 넘어가는 것 보다."(2026-12-29) 글이 다 찍히면 바로 켜지고, 누르면 글이 스러진 다음에 다음 칸으로 간다.
               글이 없는 칸(걸음 · 문소리 · 사진으로 다가가기)과 연주에 맞물린 해설(pf)은 저절로 이어진다. 다시 볼 때(o.rep)는 「건너뛰기」도 보인다.
       o.calm: 글과 장면이 바뀌는 빠르기를 한 단계 늦춘다(진엔딩).
       누르고 있어야 하는 칸(near, go, half, write, voice, fw, step)에서는 손을 떼면 흩날리던 것까지 모두 멈춘다. */
    function El(box, c, h) { var d = document.createElement('div'); d.className = c; if (h) d.innerHTML = h; box.appendChild(d); return d; }
    function hide(e) { e.classList.remove('on'); }                  // 밝기만 사라지게 한다. 꼴(pen · lo · ltr …)까지 떼면 사라지는 0.3초 동안 다른 자리로 튀어 잔상이 남는다
    function drop(e) { e.style.transition = 'none'; hide(e); e.offsetWidth; e.style.transition = ''; }      // 장면이 바뀔 때는 남기지 않고 바로 없앤다
    var BARS = [[-3, 1.5, 0, .5, 4, 2], [2, 1, 0, 1, -5, 2], [-7, 1.5, -3, .5, 0, 2], [2, 1, 0, .5, -2, .5, -3, 2], [0, 1.5, 5, .5, 4, 1, 0, 1], [2, 1, -2, 1, -5, 2], [-7, 1, -5, 1, 0, 2], [4, 1, 2, 1, 0, 1, -5, 1],
      [-3, 1.5, 0, .5, 4, 1, 5, 1], [7, 1.5, 4, .5, 0, 2], [5, 1, 4, .5, 2, .5, -3, 2], [-2, 1, 2, 1, 5, 1.5, 4, .5], [2, 2, -2, 1, -5, 1], [0, 1.5, -2, .5, -5, 1, -8, 1], [-7, 2, -3, 1, 0, 1], [5, 2, 4, 2]];   // 제목 음악의 가락 16마디(도 = 0): [반음, 박, …]. 앞으로 걸을 때 한 사람에 한 마디씩 이어져 노래가 된다

    function play(o, done) {
      var box = o.box, T = o.T, D = o.D, V = Pane(box), i = -1, S = null, bt = null, ty = null, dead = false, fade = 0, idle = 0, last = 0, raf = 0, tw = [], Q = [], ptr = null, kd = false, stepAt = 0, call = null, hinted = 0, dayq = false, PK = o.pace || 1, spk = 0, SPD = 1;
      V.cv.setAttribute('aria-hidden', 'true');
      var topE = El(box, 'wkd'), strip = El(box, 'wkn'), ask = El(box, 'wkq'), txt = El(box, 'wkt'), hint = El(box, 'wkh'), btns = El(box, 'wkb'), lay = El(box, 'wkl'), sk = null;
      if (o.rep && !o.lock) { box.classList.add('hsk'); sk = El(box, 'wks'); sk.innerHTML = '<button>건너뛰기</button>'; sk.firstChild.onclick = function (e) { e.stopPropagation(); fin(); }; }
      /* 여는 이야기(o.auto)의 「2배속」: 누르면 그림·글·기다림이 모두 2배로 흐르고, 다시 누르면 돌아온다. 처음 볼 때도 쓸 수 있다(2026-12-30 민우: "1분으로 줄이지 말고 2배속 버튼을 넣어") */
      if (o.auto) { var x2 = document.createElement('button'); x2.className = 'wkx2'; x2.setAttribute('aria-pressed', 'false'); x2.textContent = '2배속'; box.classList.add('hx2'); x2.onclick = function (e) { e.stopPropagation(); SPD = SPD > 1 ? 1 : 2; x2.classList.toggle('on', SPD > 1); x2.setAttribute('aria-pressed', SPD > 1 ? 'true' : 'false'); SND.sfx('tap'); }; box.appendChild(x2); }
      /* 「넘기기」. bt.rd: 읽을 글이 있는 칸 · bt.lit: 켜도 되는지(정하지 않았으면 다 찍힌 때) · bt.go: 눌러서 글이 스러지는 동안 */
      var nx = null, nxc = 'off'; if (o.next) { nx = document.createElement('button'); nx.className = 'snx off'; nx.setAttribute('aria-label', '다음 말로 넘기기'); nx.innerHTML = '넘기기<i></i>'; nx.onclick = function (e) { e.stopPropagation(); press(); }; box.appendChild(nx); }
      function lit() { return !!(bt && bt.rd && !bt.go && (bt.lit === undefined ? !ty : bt.lit)); }
      function nxSet() { if (!nx) return; var c = lit() ? '' : bt && (bt.rd || bt.k === 'away' && nxc !== 'off') ? 'wait' : 'off'; if (c !== nxc) { nxc = c; nx.className = 'snx' + (c ? ' ' + c : ''); } }
      function nudge() { nx.classList.add('nud'); setTimeout(function () { nx.classList.remove('nud'); }, 460); }
      function press() { if (dead || env.paused() || !lit()) return; SND.unlock(); if (bt.fd) bt.go = .001; else bt.tap(); }
      function held() { return ptr !== null || kd; }
      function fin() { if (dead) return; stop(); done(); }
      function stop() { dead = true; cancelAnimationFrame(raf); window.removeEventListener('pointerup', up); window.removeEventListener('pointercancel', up); window.removeEventListener('blur', let0); document.removeEventListener('keydown', kdn); document.removeEventListener('keyup', kup); }
      function let0() { ptr = null; kd = false; }
      function down(e) { if (dead || env.paused() || (e.target.closest && e.target.closest('button,input,textarea,.rerd'))) return; e.preventDefault(); if (ptr !== null) return; ptr = e.pointerId; SND.unlock(); if (bt && bt.sky) { var q = box.getBoundingClientRect(); bt.sky(e.clientX - q.left, e.clientY - q.top); } tap(); }
      function up(e) { if (e.pointerId === ptr) ptr = null; }
      function kdn(e) { if (dead || env.paused() || e.isComposing || (e.target && /^(INPUT|TEXTAREA)$/.test(e.target.tagName))) return; if (e.key !== ' ' && e.key !== 'Enter' && e.key !== 'ArrowUp') return; e.preventDefault(); if (e.repeat || kd) return; kd = true; SND.unlock(); var b = btns.querySelector('button'); if (b) b.click(); else if (lit()) { kd = false; press(); } else tap(); }
      function kup(e) { if (e.key === ' ' || e.key === 'Enter' || e.key === 'ArrowUp') kd = false; }
      box.addEventListener('pointerdown', down); box.addEventListener('contextmenu', function (e) { e.preventDefault(); });
      window.addEventListener('pointerup', up); window.addEventListener('pointercancel', up); window.addEventListener('blur', let0); document.addEventListener('keydown', kdn); document.addEventListener('keyup', kup);

      /* 글 찍기 */
      function type(el, t, kind, cb, who) { el.textContent = ''; ty = { el: el, t: t, n: 0, acc: 0, rest: 0, tk: env.tick(kind, t, who), tn: -9, cb: cb }; }
      function typed() { var y = ty; ty = null; y.el.innerHTML = rows(y.t, y.t.length); if (y.cb) y.cb(); }
      function rows(t, n) {                                          // 아직 안 찍힌 글도 자리를 차지하게 해서, 찍히는 동안 줄이 옮겨 가지 않게 한다. 줄바꿈(\n)이 있으면 줄마다 따로 가지런히
        function one(r, c) { return env.html(r.slice(0, c)) + (c < r.length ? '<i class="wkz">' + env.html(r.slice(c)) + '</i>' : ''); }
        if (t.indexOf('\n') < 0) return one(t, n); var k = 0; return t.split('\n').map(function (r) { var c = clamp(n - k, 0, r.length); k += r.length + 1; return '<span class="wkln">' + one(r, c) + '</span>'; }).join('');
      }
      function typing(dt) {
        if (!ty) return; var ms = env.speed() * (o.calm ? 1.75 : PK > 1 ? 1.55 : 1.3); ty.acc += dt * 1000;
        while (ty && ty.acc >= ms) {
          ty.acc -= ms; if (ty.rest > 0) { ty.rest--; continue; } ty.n++; var c = ty.t.charAt(ty.n - 1); if (ty.n >= ty.t.length) return typed();
          if (/[…,.?!]/.test(c) && ty.t.charAt(ty.n) !== '”' && ms > 12) ty.rest = c === '…' ? 7 : c === ',' ? 3 : 6;
          if (ty.tk && ty.n - ty.tn >= Math.max(1, Math.round(ty.tk.gap / ms))) { ty.tn = ty.n; env.hit(ty.tk, ty.n - 1); }
        }
        if (ty) ty.el.innerHTML = rows(ty.t, ty.n);
      }
      function line(cls, t, kind, who) { bt.len = t.length; bt.rd = bt.fd = 1; txt.className = 'wkt on w-' + cls; txt.innerHTML = ''; var el = txt; if (who) { txt.innerHTML = '<b style="color:' + who[1] + '">' + env.esc(who[0]) + '</b>'; el = document.createElement('span'); txt.appendChild(el); } type(el, t, kind, null, who && who[2]); bt.tap = function () { if (ty) typed(); else nxt(); }; }
      /* 저절로 넘어가기(o.auto): 글이 나타난 때부터 1초에 10글자를 읽는 빠르기에 0.8초를 더하고, 여는 이야기에서는 그 1.3배(o.pace)를 기다린다. 글 속도를 느리게 해 둔 사람에게는 더 오래 */
      function autoGo(dt) {
        if (!o.auto || !bt || !bt.len || !bt.tap) return; bt.tt = (bt.tt || 0) + dt; if (ty) { bt.te = bt.tt; return; } var sp = env.speed(); if (bt.tt < Math.max((bt.te || 0) + 1.1 * PK, (.8 + bt.len / 10) * PK * (sp > 30 ? 1.25 : sp < 12 ? .85 : 1))) return;
        bt.len = 0; bt.tap();
      }
      /* 「넘기기」를 누른 뒤: 글이 먼저 스러지고 다음 칸으로 간다. 노트의 글이 이어지면 종이는 그대로 있고 글씨만 스러진다 */
      function leave(dt) {
        if (!bt || !bt.go) return; if (!bt.out) { bt.out = 1; if (bt.k !== 'pen') hide(txt); else if (T[i + 1] && T[i + 1][0] === 'pen') { var q = strip.querySelector('span'); q.style.transition = 'opacity .26s'; q.style.opacity = 0; } else hide(strip); }
        bt.go += dt; if (bt.go > .3) { bt.rd = 0; bt.go = 0; bt.tap(); }
      }
      function clr() { hide(txt); ty = null; }
      /* 편지 · 상태창 · 쪽지 · 사진을 걷는다: 다 사라진 다음에 다음 칸으로 간다(새 글과 겹쳐 보이지 않게) */
      function away() { if (!T[i + 1]) return nxt(); hide(lay); var m = bt = { k: 'away', t: 0, tick: function (dt) { m.t += dt; if (m.t > .32) nxt(); } }; }
      var OF4 = ' / 400걸음';      // 거꾸로 걷는 길의 걸음 수는 400걸음 가운데 몇 걸음인지로 보여 준다(399에서 400에 못 닿는 장면으로 이어진다)
      function setTop(a, b, c) { topE.innerHTML = (a ? '<b>' + env.html(a) + '</b>' : '') + (b ? '<i' + (c ? ' class="' + c + '"' : b.length > 9 ? ' class="lg"' : '') + '>' + b + '</i>' : ''); topE.className = 'wkd' + (a || b ? ' on' : ''); }
      function dayOf(n) { var d = new Date(2027, 10, 17 - n); return d.getFullYear() + '년 ' + (d.getMonth() + 1) + '월 ' + d.getDate() + '일'; }
      function monOf(n) { var d = new Date(2027, 10, 17 - n); return d.getFullYear() + '년 ' + (d.getMonth() + 1) + '월'; }
      function paper(a, b, cut) { strip.className = 'wkn on' + (cut ? ' cut' : ''); strip.innerHTML = '<p><span>' + env.html(a) + '</span></p>' + (b ? '<p class="af">' + env.html(b) + '</p>' : ''); }
      function bell(k, back) { var b = BARS[k], t = 0, j, L = []; for (j = 0; j < b.length; j += 2) { L.push([t, b[j]]); t += b[j + 1]; } if (back) { var R = [], e = 0; for (j = b.length - 2; j >= 0; j -= 2) { R.push([e * .46, b[j] - 12]); e += b[j + 1]; } R.slice(0, 3).forEach(function (n) { Q.push({ t: n[0], s: n[1], v: .34 }); }); } else L.forEach(function (n) { Q.push({ t: n[0] * .75, s: n[1], v: .62 }); }); }
      function tween(k, to, sec, cb) { tw = tw.filter(function (w) { return w.k !== k; }); tw.push({ k: k, a: S[k] || 0, b: to, t: 0, T: sec || .01, cb: cb }); }
      function nxt() { if (!dead) go(i + 1); }
      function go(k) { i = k; var b = T[k]; if (!b) return fin(); idle = 0; bt = { k: b[0] }; hint.className = 'wkh'; if (K[b[0]]) K[b[0]](b); else { if (env.DEV) console.error('대본에 모르는 칸: ' + b[0]); nxt(); } }
      function hold(tick, t, first) { bt.hold = true; bt.hint = t; bt.first = !!first; bt.tick = tick; }
      function scene(b, now) { S = {}; var k; for (k in D.base) S[k] = D.base[k]; for (k in b[2] || {}) S[k] = b[2][k]; S.fn = { room: drawRoom, door: drawDoor, baek: drawBaek, back: drawBack, turn: drawTurn, front: drawFront, gate: drawGate, win: drawWin, meet: drawMeet, roof: drawRoof, home: drawHome, exam: drawExam, dark: drawDark, talk: drawNight, book: S.open ? drawOpen : drawBook, gone: drawGone, phone: S.send ? drawTalk : drawPhone, rew: drawRew, letter: S.mine ? drawMine : drawLetter }[b[1]]; V.z = S.z || 0; V.ph = 0; V.mv = 0; tw = []; call = null; fade = now ? .4 : o.calm ? 1.35 : 1; box.classList.toggle('rf', b[1] === 'roof'); drop(strip); clr(); drop(txt); setTop(S.top, S.sub); if (b[1] === 'front') { S.crew = [{ id: D.base.av, key: 'me', slot: 0, k: 1, p: 0 }, { id: D.base.rv, key: 'rv', slot: 1, k: 0, p: 1 }].concat(D.ids.map(function (id, j) { return { id: id, key: id, slot: j + 2, k: 0, p: j * 1.3 }; })); S.crew.forEach(function (c) { if (S.all || (S.trio && c.key === 'rv')) c.k = 1; }); } if (b[1] === 'home') S.crew = D.ids.map(function (id, j) { return { id: id, key: id, p: j * 1.3, hop: 0 }; }); if (S.mus) { env.mus(S.mus); if (S.mus === 'hush') env.pre('pf'); }
        if (b[1] === 'gone' || S.send) S.foot = function () { var y = V.H, j = T.indexOf(b) + 1, e = El(box, 'wkn pen'); for (; j < T.length && T[j][0] !== 'sc'; j++) if (T[j][0] === 'pen') { e.innerHTML = '<p>' + rows(T[j][1], T[j][1].length) + '</p>'; y = Math.min(y, e.offsetTop); } box.removeChild(e); return y; }; }

      var K = {
        sc: function (b) { if (o.calm) o.cp(i); scene(b); bt.tick = function (dt) { bt.t = (bt.t || 0) + dt; if (bt.t > (b[3] || .8) * PK) nxt(); }; },
        /* 어둠 속의 목소리: 따옴표 없이, 한 번에 떠오른다. 넘기면 스러진다 */
        god: function (b) {
          clr(); hide(strip); ask.innerHTML = rows(b[1], b[1].length); ask.className = 'wkq god'; ask.offsetWidth; ask.className = 'wkq god on'; S.gv = 1; SND.sfx('bell', .34, .6); var me = bt, T0 = Math.max(1, b[1].length * .04); me.rd = 1; me.lit = false;
          me.tick = function (dt) { S.gv = Math.max(0, S.gv - dt * .45); me.t = (me.t || 0) + dt; if (me.dn) { me.w += dt; if (me.w > .9) { ask.innerHTML = ''; ask.className = 'wkq'; nxt(); } } else if (me.t > T0) me.lit = true; }; me.tap = function () { me.dn = 1; me.w = 0; me.lit = false; ask.className = 'wkq god'; };
        },
        /* 고3 한 해의 단톡: 날짜가 바뀔 때마다 1명씩 좋아하던 걸 그만두고, 다들 웃는 말만 한다. 나는 진짜 말을 썼다가 지우고 웃는 말을 보낸다.
           한 칸: ['d', 날짜] · [누구, 말, 먼저 쉬는 초] · [누구, 말, 0, 1] 다들 읽기만 하고 답이 없는 말(안 읽은 수가 줄어 없어진 뒤 한참 조용하다) · ['me', 보낸 말, 썼다가 지운 말] */
        chat: function (b) {
          clr(); drop(txt); drop(strip); var C = D.chat, k = b[1] || 0, L = C.say[k], n = 0, w = 1, ph = 0, c = 0, un = null, me0 = bt; lay.className = 'wkl on tkl'; lay.innerHTML = '<div class="tkh"><b>' + env.esc(C.name) + '</b><span>' + C.n + '</span></div><div class="tkb"></div><div class="tki"><p></p><i></i></div>'; var body = lay.querySelector('.tkb'), inp = lay.querySelector('.tki p');
          function low() { body.scrollTop = body.scrollHeight; }
          function day(t, now) { var d = document.createElement('div'); d.className = 'tky' + (now ? ' now' : ''); d.textContent = t; body.appendChild(d); low(); if (!now) SND.sfx('card', .8, .35); }
          function add(q, now) { var id = q[0], p = env.who(id), d = document.createElement('div'); d.className = 'tkm' + (id === 'me' ? ' mine' : '') + (now ? ' now' : ''); d.innerHTML = id === 'me' ? '<div><p>' + env.html(q[1]) + '</p></div>' : '<span class="fc av" style="--i:' + (+p.id.slice(1) - 1) + '"></span><div><i style="color:' + p.color + '">' + env.esc(p.name) + '</i><p>' + env.html(q[1]) + '</p></div>' + (q[3] ? '<em></em>' : ''); body.appendChild(d); low(); if (!now) SND.sfx('pop', id === 'me' ? .86 : 1 + (n % 3) * .04, .5); return d; }
          function put(t) { inp.textContent = t; lay.querySelector('.tki').classList.toggle('on', !!t); }
          /* 다음 말까지: 방금 온 말을 읽을 시간(0.55초 + 글자마다 0.06초). 날짜가 바뀌기 전에는 조금 더 쉰다 */
          function step() { var q = L[n], z = L[++n]; ph = 0; c = 0; if (!z) { ph = 9; w = 1.5; return; } w = q[0] === 'd' ? .95 : .55 + String(q[1]).length * .06 + (z[0] === 'd' ? .35 : z[0] !== 'me' && z[2] || 0); if (un) w += 1.5; }
          if (k) { body.style.scrollBehavior = 'auto'; C.say[k - 1].slice(-4).forEach(function (q) { if (q[0] === 'd') day(q[1], 1); else add(q, 1); }); body.style.scrollBehavior = ''; }      // 앞 토막의 끝이 위에 남아 있다
          bt.tick = function (dt) {
            if (bt !== me0) return; if (un) { un.t += dt; var u = [15, 13, 10, 7, 5, 3, 2, 1, 0][clamp(Math.floor(un.t / .13), 0, 8)]; un.e.textContent = u || ''; if (!u) un = null; }
            if ((w -= dt) > 0) return; if (ph === 9) return away(); var q = L[n]; if (q[0] === 'd') { day(q[1]); return step(); } if (q[0] !== 'me') { var d = add(q); if (q[3]) un = { e: d.querySelector('em'), t: -.35 }; if (un) un.e.textContent = 15; return step(); }
            if (!ph) { ph = q[2] ? 1 : 3; c = 0; }
            if (ph === 1) { c++; put(q[2].slice(0, c)); SND.sfx('tick', 1.15, .25); w = .12; if (c >= q[2].length) { ph = 2; w = 1.1; } }          // 쓰다가
            else if (ph === 2) { c--; put(q[2].slice(0, c)); SND.sfx('tick', .8, .2); w = .06; if (c <= 0) { if (!q[1]) { put(''); w = 1.5; ph = 9; } else { ph = 3; w = .55; } } }      // 지운다
            else if (ph === 3) { c++; put(q[1].slice(0, c)); SND.sfx('tick', 1.15, .25); w = .07; if (c >= q[1].length) { ph = 4; w = .25; } }
            else { put(''); add(q); step(); }
          };
        },
        t: function (b) { var w = spk || b[2] ? env.who('fu') : null; spk = 0; line('f', b[1], 'sys', w && [w.name, w.color]); }, nar: function (b) { line('n', b[1], 'nar'); }, q: function (b) { spk = 1; line('q', b[1], 'rv', null); },
        say: function (b) { var w = env.who(b[1]); spk = 1; line('s', b[2], b[1], [w.name, w.color, w.id]); },
        /* 맨 끝: 걸어오는 둘을 친구들이 한 명씩 맞는다(D.hi) */
        hi: function () { o.cp(i); clr(); var ids = D.ids, n = 0, w = 2.2; bt.tick = function (dt) { if ((w -= dt) > 0) return; if (n >= ids.length) { bt.tick = null; return nxt(); } var id = ids[n], c = S.crew && S.crew[n]; n++; chat(id, D.hi[id]); if (c) c.hop = 1; w = n >= ids.length ? 3 : 1.4 * (o.slow ? 1.15 : 1); }; },
        pen: function (b) { clr(); drop(txt); bt.len = b[1].length; bt.rd = bt.fd = 1; strip.className = 'wkn on pen'; strip.innerHTML = '<p><span></span></p>'; type(strip.querySelector('span'), b[1], 'note'); bt.tap = function () { if (ty) typed(); else { if (!T[i + 1] || T[i + 1][0] !== 'pen') drop(strip); nxt(); } }; },
        big: function (b) { clr(); ask.textContent = b[1]; ask.className = 'wkq on'; if (b[2]) SND.sfx(b[2]); bt.tick = function (dt) { bt.t = (bt.t || 0) + dt; if (bt.t > (b[3] || 1.5)) { ask.className = 'wkq'; nxt(); } }; },
        snd: function (b) { SND.sfx(b[1], 1, b[2] || 1); K.wait([0, b[3] || 0]); },
        wait: function (b) { bt.tick = function (dt) { bt.t = (bt.t || 0) + dt; if (bt.t >= b[1]) nxt(); }; },
        clr: function () { clr(); hide(strip); nxt(); },
        mus: function (b) { env.mus(b[1]); nxt(); },
        top: function (b) { setTop(b[1], b[2]); nxt(); },
        set: function (b) { var n = 0, k; for (k in b[1]) { n++; tween(k, b[1][k], b[2], b[3] ? function () { if (!--n) nxt(); } : null); } if (!b[3]) nxt(); },
        btn: function (b) {
          var mine = bt; btns.innerHTML = '<button>' + env.esc(b[1]) + '</button>'; btns.className = 'wkb on';
          btns.firstChild.onclick = function (e) { e.stopPropagation(); if (bt !== mine || dead) return; SND.sfx('select'); btns.className = 'wkb'; btns.innerHTML = ''; kd = false; ptr = null; nxt(); };
          bt.tick = function (dt) { bt.t = (bt.t || 0) + dt; if (b[2] && !bt.sub && bt.t > 2.2) { bt.sub = 1; txt.className = 'wkt on w-f'; type(txt, b[2], 'sys'); } }; bt.tap = function () { if (ty) typed(); };
        },
        near: function (b) { clr(); hold(function (dt) { S.near = Math.min(1, (S.near || 0) + dt * V.mv / (b[1] || 2)); if (S.near >= 1) nxt(); }, '누르고 있으면 걷는다', true); },
        go: function (b) {
          clr(); hide(strip); o.cp(i); var a = V.z, n = b[1], id = b[2], rate = (n - a) / (b[3] || Math.min(4.2, 2.1 + (n - a) * .045)), arrived = 0;
          setTop(dayOf(Math.round(a) - 1), Math.round(a) + OF4);      // 0걸음 = 수능 날 밤(11월 18일). 한 걸음에 하루씩, 400번째 걸음이 노트가 닿는 날이다
          hold(function (dt) {
            if (arrived) return; V.z = Math.min(n, V.z + rate * V.mv * dt * clamp((n - V.z) / Math.max(1.2, rate * .5) + .16, 0, 1)); if (n - V.z < .06) V.z = n;
            var z = Math.floor(V.z + .001); if (z !== bt.z) { bt.z = z; setTop(dayOf(z - 1), z + OF4); calls(z); }
            if (V.z >= n) { arrived = 1; bt.hold = false; if (id) { var q = D.notes[id]; paper(q.before); SND.sfx('tpen', 1, .9); bell(D.ids.indexOf(id), true); setTimeout(function () { if (!dead && bt && bt.z === z) nxt(); }, 700); } else nxt(); }
          }, '누르고 있으면 걷는다', !a);
        },
        turn: function () { var n = 0; S.seen = 0; clr(); bt.tick = function (dt) { S.seen = Math.min(31, S.seen + dt * (2.2 + S.seen * .42)); var k = Math.floor(S.seen); if (k > n) { n = k; SND.sfx('bell', Math.pow(2, (BARS[Math.floor(k / 4) % 8][0] - 12 + (k % 3) * 0) / 12), .3); setTop('', '<em>' + n + '번</em>'); } if (S.seen >= 31) { bt.t = (bt.t || 0) + dt; if (bt.t > 1) nxt(); } }; },
        half: function (b) {
          clr(); o.cp(i); S.q = 1; var k = 0, u = 0, sum = 399; setTop(dayOf(399), 399 + OF4, 'xl');
          hold(function (dt) {
            if (k >= 8) return; u += dt * V.mv / (k < 3 ? 1.15 : .8); S.q = Math.pow(.5, k) * (1 - .5 * ease(u));
            if (u >= 1) { u = 0; k++; sum = 400 - Math.pow(.5, k); setTop(dayOf(399), sum + OF4, 'xl'); SND.sfx('step', .92, Math.max(.12, .5 - k * .05)); if (b[1][k]) { txt.className = 'wkt on w-f'; type(txt, b[1][k], 'sys'); } if (k >= 8) { bt.hold = false; bt.rd = bt.fd = 1; bt.tap = function () { if (ty) typed(); else nxt(); }; } }
          }, '누르고 있으면 걷는다');
        },
        cover: function () { clr(); drop(txt); o.cp(i); lay.className = 'wkl on'; lay.innerHTML = '<div class="wkv"><b></b></div>'; var el = lay.querySelector('b'), w = 'LIMIT', n = 0; bt.tick = function (dt) { bt.t = (bt.t || 0) + dt; if (n < 5 && bt.t > .7 + n * .62) { n++; el.innerHTML = rows(w, n); SND.sfx('tpen', .8 + n * .03, 1.3); } if (n >= 5) { bt.w = (bt.w || 0) + dt; if (bt.w > 1.8) nxt(); } }; },
        uncover: function () { away(); },
        stick: function (b) { clr(); drop(txt); lay.className = 'wkl on st'; lay.innerHTML = ''; bt.rd = 1; bt.lit = false; var q = El(lay, 'wkpo', env.html(b[1])); SND.sfx('card', 1, .8); bt.tick = function (dt) { bt.t = (bt.t || 0) + dt; if (bt.t > .05) q.className = 'wkpo on'; if (bt.t > Math.max(1.1, b[1].length * .04)) bt.lit = true; }; bt.tap = away; },
        write: function (b) {
          clr(); drop(txt); setTop(); o.cp(i); lay.className = 'wkl on ltr'; lay.innerHTML = '<div class="wkp"><div class="wkpi"></div></div>'; var wr = lay.firstChild, pg = wr.firstChild, L = b[1], n = 0, c = 0, acc = 0, el = null, rest = .4, sy = 0, tk = env.tick('note', 'x'), me = bt, own = 0;
          ['pointerdown', 'wheel'].forEach(function (k) { wr.addEventListener(k, function () { own = 1; }, { passive: true }); }); wr.addEventListener('click', function () { if (bt === me && lit()) nudge(); });      // 다 적은 뒤에는 종이를 밀어 앞부터 다시 읽는다
          function para() { el = document.createElement('p'); el.innerHTML = rows(L[n], c = 0); pg.appendChild(el); } para();
          hold(function (dt) {
            /* 종이는 지금 적는 문단의 끝이 보이도록 천천히 밀려 올라간다 */ var top = Math.max(0, wr.scrollHeight - wr.clientHeight); if (!own) { sy += (top - sy) * Math.min(1, dt * 5); if (top - sy < .6) sy = top; wr.scrollTop = sy; }
            if (n >= L.length) return; if (rest > 0) { rest -= dt; return; } if (!held()) return; acc += dt * (env.speed() < 12 ? 40 : o.calm ? 14 : 17);
            while (acc >= 1 && n < L.length) { acc -= 1; c++; el.innerHTML = rows(L[n], c); if (tk && c % 3 === 1 && L[n].charAt(c - 1) !== ' ') env.hit(tk, 0); if (c >= L[n].length) { n++; if (n < L.length) para(); rest = .55; break; } }
            if (n >= L.length) { bt.hold = false; if (b[2]) setTimeout(function () { if (dead) return; var q = El(pg, 'wkpo', env.html(b[2])); SND.sfx('card', 1, .7); q.offsetWidth; q.className = 'wkpo on'; }, 500); setTimeout(function () { if (dead || bt !== me) return; me.tap = away; me.rd = 1; me.lit = true; wr.classList.add('rerd'); me.scr = wr.scrollHeight > wr.clientHeight + 12; }, 1100); }
          }, '누르고 있으면 적는다', true);
        },
        voice: function (b) {
          /* 김이 서린 유리창에 손가락으로 쓴다. 먼저 쓴 두 글자(b[3])는 저절로 지워지고, 다 쓰면 창이 뒤집혀 저쪽에서 보던 상태창이 된다 */
          clr(); drop(txt); o.cp(i); lay.className = 'wkl on lo'; lay.innerHTML = '<div class="wkg"><div class="g1"><p></p></div><div class="wkw"><span>상태창</span><p></p></div></div>'; var bx = lay.firstChild, el = bx.querySelector('.g1 p'), el2 = bx.querySelector('.wkw p'), t = b[2], x = b[3] || '', c = 0, w = 0, n = 0, acc = 0, tk = env.tick('note', 'x'), me = bt; el.innerHTML = rows(t, 0); el2.innerHTML = rows(t, t.length);
          hold(function (dt) {
            if (me.fl) { me.fl += dt; if (me.fl > 1.45 && !me.f2) { me.f2 = 1; bx.classList.add('flip'); SND.sfx('sys'); } if (me.fl > 2.3 && !me.tap) { me.hold = false; me.tap = away; me.rd = 1; me.lit = true; } return; }
            if (x && c >= x.length) { w += dt; if (w > .75) { el.classList.add('wipe'); if (!me.wp) { me.wp = 1; SND.sfx('card', .6, .35); } } if (w > 1.7) { x = ''; el.style.transition = 'none'; el.innerHTML = rows(t, 0); el.classList.remove('wipe'); el.offsetWidth; el.style.transition = ''; w = 0; } return; }
            if (!held()) return; acc += dt * (x ? 3.4 : 15);
            while (acc >= 1) { acc--; if (x) { c++; el.textContent = x.slice(0, c); if (tk) env.hit(tk, 0); if (c >= x.length) { acc = 0; return; } } else { n++; el.innerHTML = rows(t, n); if (tk && n % 2 && t.charAt(n - 1) !== ' ') env.hit(tk, 0); if (n >= t.length) { me.fl = .01; me.hint = ''; return; } } }
          }, b[1], true);
        },
        fw: forward,
        /* 제목 한 장. 잠깐 떠 있다가 스스로 넘어간다 */
        title: function (b) { clr(); drop(txt); setTop(); drop(strip); lay.className = 'wkl on ttl'; lay.innerHTML = '<div class="wktt"><b>LIMIT</b><span>' + env.html(b[1]) + '</span></div>'; SND.sfx('start', .8, .5); bt.tick = function (dt) { bt.t = (bt.t || 0) + dt; if (bt.t > (b[2] || 2.6) && !bt.dn) { bt.dn = 1; if (T[i + 1]) hide(lay); } if (bt.t > (b[2] || 2.6) + .4) nxt(); }; },
        /* 달력이 넘어간다: 2026년 10월에서 2027년 11월까지, 편지는 그대로 있고 밤이 된다 */
        yr: function (b) { clr(); var T = b[1] || 1.7, n = -1; bt.tick = function (dt) { bt.t = (bt.t || 0) + dt; var f = clamp(bt.t / T, 0, 1), m = Math.floor(f * 13 + .001), d; S.nt = ease(f); if (m !== n) { n = m; d = new Date(2026, 9 + m, 1); setTop('', d.getFullYear() + '년 ' + (d.getMonth() + 1) + '월'); if (m) SND.sfx('tick', .9 + .3 * f, .5); } if (bt.t > T + .3) nxt(); }; },
        /* 날짜를 되감는다: 2027년 11월에서 2026년 10월까지 */
        rew: function (b) {
          clr(); var T = b[1] || 4.6, mon = ''; S.z = 0; bt.tick = function (dt) {
            bt.t = Math.min(T + 1.1, (bt.t || 0) + dt); var f = clamp(bt.t / T, 0, 1); S.sp = Math.sin(f * PI); S.z = 399 * ease(f); var m = monOf(Math.floor(S.z)); if (m !== mon) { if (mon) SND.sfx('tick', .9 + .3 * f, .5); mon = m; setTop('', m); topE.classList.add('rw'); }
            if (f >= 1 && !bt.dn) { bt.dn = 1; setTop('1년 전', m); topE.classList.add('rw'); SND.sfx('bell', 1, .35); } if (bt.t >= T + 1.1) { nxt(); }
          };
        },
        come: function (b) {          // 처음의 내가 다가온다: 3, 2, 1, 1/2, 1/4, …
          var R = [3, 2, 1, .5, .25, .125, .0625, .03125, .015625], k = 0, u = 0; S.D = 3; S.from = 3; clr(); bt.tick = function (dt) { if (k >= R.length - 1) { S.mv = 0; bt.t = (bt.t || 0) + dt; if (bt.t > .7) nxt(); return; } u += dt / (k < 3 ? .95 : .7); S.mv = Math.min(1, u * 4) * (u > .8 ? (1 - u) * 5 : 1); V.ph += dt * PI * 1.1; S.D = mix(R[k], R[k + 1], ease(u)); if (u >= 1) { u = 0; k++; SND.sfx('step', .9, Math.max(.1, .6 - k * .07)); } };
        },
        step: function (b) { clr(); S.me = 0; hold(function (dt) { S.me = Math.min(1, S.me + dt * V.mv / 1.7); if (S.me >= 1 && !bt.dn) { bt.dn = 1; bt.hold = false; SND.sfx('yesbig', .8, .5); setTimeout(function () { nxt(); }, 900); } }, b[1], true); },
        pf: function (b) {
          clr(); var on = env.sound(), L = D.pf, n = 0, u = 0, mine = bt, off0 = 0, late = 0; if (on) env.mus('pf');      // 해설은 곡의 시계를 따른다. 6초가 지나도 곡이 안 나오면 글만 잇는다
          bt.tick = function (dt) {
            if (on) { var m = env.pos('pf'); if (m < 0) { late += dt; if (late > 6) { on = false; u = 0; } return; } u = m; } else u += dt;
            if (n < L.length && u >= (on ? L[n][0] : .6 + n * 4.2)) { while (on && n + 1 < L.length && u >= L[n + 1][0]) n++; line('n', L[n][1], 'nar'); bt.tap = null; bt.rd = 0; n++; off0 = u + 5.4; }
            if (off0 && u > off0 && (on || n >= L.length)) { off0 = 0; clr(); }
            if (u >= (on ? b[1] : L.length * 4.2 + 1.8)) { clr(); nxt(); }
          };
          bt.sky = function (x, y) { if (bt === mine && y < V.H * .46) { S.tw = (S.tw || []).slice(-24).concat([{ x: x, y: y, t: 0 }]); SND.sfx('bell', Math.pow(2, [0, 4, 7, 9, 12][S.tw.length % 5] / 12), .13); } };
        },
        star: function () { if (o.calm) o.cp(i); S.star = .001; SND.sfx('shoot', 1, .7); bt.tick = function (dt) { S.star = Math.min(1, S.star + dt / 1.15); if (S.star >= 1) { S.star = 0; nxt(); } }; },
        cam: function (b) {
          clr(); hide(strip); var n = 4; bt.tick = function (dt) {
            bt.t = (bt.t || 0) + dt; if (n > 0 && bt.t > (4 - n) * .8 + .3) { n--; if (n > 0) { ask.className = 'wkq on'; ask.textContent = n; SND.sfx('tick', 1.3, .6); } else { ask.className = 'wkq'; SND.sfx('shut', 1, .9); fade = 1.6; S.flash = 1; V.white = 1; photo(b[1]); } }
          };
        },
        /* 그 사진을 다시 들여다본다: 우리 셋이 앉은 자리로 천천히 다가간다 */
        pic: function (b) {
          clr(); lay.className = 'wkl on ph zm'; lay.innerHTML = '<div class="wkf"><div class="wkfi"></div><p>2027. 11. 18.</p></div>'; var f = lay.querySelector('.wkfi'), c = SHOT, t = b[1] || 4; if (!c && S.pic) { c = off(S.pic.width, S.pic.height); c.getContext('2d').drawImage(S.pic, 0, 0); } if (c) f.appendChild(c);
          bt.tick = function (dt) { bt.t = (bt.t || 0) + dt; if (bt.t > .8) f.classList.add('in'); if (bt.t > t && !bt.dn) { bt.dn = 1; away(); } };
        },
        /* 1년 뒤의 나에게 한 줄: 편지지에 바로 적는다. 비워 두어도 된다 */
        ask: function () {
          clr(); hide(strip); o.cp(i); var me = bt, f = El(box, 'wka'), a, r; f.innerHTML = '<textarea maxlength="40" rows="4" autocomplete="off" enterkeyhint="done" placeholder="여기를 눌러 직접 써 보세요" aria-label="1년 뒤의 나에게 적는 한 줄"></textarea><div><button>비워 둔다</button><button>적는다</button></div><p>키보드로 직접 쓸 수 있어요 · 40자까지</p>'; a = f.firstChild; r = f.children[1]; a.value = D.base.mt || '';
          function end(v) { if (dead || bt !== me) return; v = v.replace(/[\u0000-\u001f\u007f]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 40); a.blur(); box.removeChild(f); S.mt = v; S.mon = 1; if (v) o.save(v); SND.sfx(v ? 'tpen' : 'tap'); nxt(); }
          /* 바로 굳히지 않는다: 한 번 더 묻고(2027-01-02 민우 "이걸로 쓸거냐고 확인한번 하고 확정지어"). cf 1 이 글로 · 2 비워 둔다 */
          var cf = 0, b0 = r.firstChild, b1 = r.lastChild, tip = f.lastChild;
          function mode(m) { cf = m; a.readOnly = !!m; f.className = 'wka on' + (m ? ' cf' : '') + (m === 2 ? ' bl' : ''); b0.textContent = m ? '다시 쓴다' : '비워 둔다'; b1.textContent = m === 2 ? '비워 둔다' : m ? '이걸로 쓴다' : '적는다'; tip.textContent = m === 2 ? '비워 둘까요?' : m ? '이걸로 쓸까요?' : '키보드로 직접 쓸 수 있어요 · 40자까지'; if (m) a.blur(); else a.focus(); SND.sfx('tap'); }
          b0.onclick = function (e) { e.stopPropagation(); mode(cf ? 0 : 2); }; b1.onclick = function (e) { e.stopPropagation(); if (cf) end(cf === 2 ? '' : a.value); else if (a.value.trim()) mode(1); else a.focus(); };
          a.addEventListener('keydown', function (e) { e.stopPropagation(); if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); if (!cf && a.value.trim()) mode(1); } });
          me.end = end; me.tick = function () { var q = S.geo; if (!q || me.g === q.x + '|' + q.w + '|' + q.y) return; me.g = q.x + '|' + q.w + '|' + q.y; a.style.cssText = 'left:' + q.x + 'px;top:' + q.y + 'px;width:' + q.w + 'px;height:' + q.lh * 4 + 'px;line-height:' + q.lh + 'px;font-size:' + q.fs + 'px'; r.style.cssText = 'left:' + q.x + 'px;width:' + q.w + 'px;top:' + (q.y + q.lh * 4 + 12) + 'px'; f.lastChild.style.cssText = 'left:' + q.x + 'px;width:' + q.w + 'px;top:' + Math.round(q.y + q.lh * 4 + (q.lh * 2 - 56 >= 24 ? 56 + (q.lh * 2 - 74) / 2 : q.lh * 2 + 5)) + 'px'; f.className = 'wka on' + (cf ? ' cf' : '') + (cf === 2 ? ' bl' : ''); };
        },
        mine: function (b) {
          clr(); o.cp(i); S.mon = 1; S.mc = b[1]; S.mk = 0; var n = 0, c = 0, w = 1.1; bt.tick = function (dt) { if (n >= b[1].length) { if (!bt.rd && (w -= dt) <= 0) { bt.rd = 1; bt.lit = true; bt.tap = nxt; } return; } if (w > 0) { w -= dt; return; } c += dt * 6.2; if (c < 1) return; c -= 1; S.mk++; SND.sfx('tpen', .92 + (S.mk % 4) * .05, .85); var k = 0, j; for (j = 0; j <= n; j++) k += b[1][j].length; if (S.mk >= k) { n++; w = n < b[1].length ? 1 : .5; } };
        }
      };
      function photo(cap) {
        S.still = 1; S.fn(V, 0, S); S.still = 0; var c = document.createElement('canvas'), w = 600, h = 690; c.width = w; c.height = h; var W = V.cv.width, bot = V.cv.height * .815, sh = Math.min(W * h / w, bot), sw = sh * w / h; c.getContext('2d').drawImage(V.cv, (W - sw) / 2, bot - sh, sw, sh, 0, 0, w, h); SHOT = c;
        lay.className = 'wkl on ph'; lay.innerHTML = '<div class="wkf"><div class="wkfi"></div><p></p></div>'; lay.querySelector('.wkfi').appendChild(c); var m = bt; setTimeout(function () { if (dead) return; type(lay.querySelector('p'), cap, 'note', function () { m.tap = away; m.rd = 1; m.lit = true; }); }, 1700);
      }
      /* 라이벌이 말을 건 날들: 지나칠 때 그 말이 뜨고, 대답은 늘 같다 */
      function calls(z) { var k = D.base.calls.indexOf(z + 2); if (k < 0 || (call && call.k === k)) return; call = { k: k, t: 0, side: sideOf(S, z + 2, k) }; SND.sfx('vo3', 1, .28); }
      function drawCall(dt) {
        if (!call || S.fn !== drawBack) return; call.t += dt * Math.max(.25, V.mv); var t = call.t, g = V.g, a = clamp(t / .22, 0, 1) * clamp((2.3 - t) / .5, 0, 1), old = clamp(D.base.calls[call.k] / 400, 0, 1), x = V.W * (call.side > 0 ? .7 : .3), y = V.H * .245; if (t > 2.4) { call = null; return; }
        g.textAlign = 'center'; g.font = Math.round(15 + old * 4) + 'px Galmuri11,sans-serif'; g.shadowColor = 'rgba(0,0,0,.9)'; g.shadowBlur = 6; g.globalAlpha = a * (.62 + .38 * old); g.fillStyle = rgb(mixc([176, 186, 208], [255, 236, 196], old)); var w = g.measureText(D.said[call.k]).width / 2 + 8; g.fillText(D.said[call.k], clamp(x, w, V.W - w), y);
        var u = clamp((t - .75) / .2, 0, 1) * clamp((2.3 - t) / .5, 0, 1); if (u > 0) { g.globalAlpha = u * .85; g.font = '15px Galmuri11,sans-serif'; g.fillStyle = '#aeb7d0'; g.fillText('“나중에.”', V.W * .42, V.H * .29); }
        g.globalAlpha = 1; g.shadowBlur = 0;
      }

      /* 앞으로 걷는 길: 걸은 시간에 모든 일이 매달려 있다. 손을 떼면 그 시간도 멈춘다 */
      function forward(b) {
        o.cp(i); clr(); var F = D.fw, ids = D.ids, u = 0, key = [[0, 0]], ev = [], J = 1.35, t0 = .8, j, dn = 0, mon = ''; tween('fu', 0, .7); function come(n) { var c = S.crew[n]; c.k = .001; c.q = 0; c.d0 = exitAt(V.z) - .06; S.lit = 1; }      // 문 앞에 나타나 따라오기 시작한다
        ev.push([t0, function () { come(1); chat('rv', F.rv); }]);
        var t1 = t0 + J * 3.2; key.push([t1, 6]);                                                 // 친구들은 같이 걷지 않는다. 옆에서 걷는 건 라이벌뿐이고, 친구들은 맨 끝에서 모여 기다린다
        F.lines.forEach(function (q, n) { ev.push([t1 + .3 + n * 3.9, function () { txt.className = 'wkt on w-f'; type(txt, q, 'sys'); if (!n) tween('fu', 1, 1.6); }]); });
        var t2 = t1 + F.lines.length * 3.9 + .6; key.push([t2, 134]); ev.push([t2 - .2, function () { clr(); }]);
        var P = 3; ids.forEach(function (id, n) { var d = 399 - D.nn[id], at = t2 + .5 + P * n; key.push([at, d]); key.push([at + P * .6, d + 1.6]); ev.push([at, function () { var q = D.notes[id]; paper(q.before, q.after, true); setTop(dayOf(D.nn[id])); bt.lock = 1.9; bell(n); SND.sfx('strike', 1, .5); S.crew[n + 2].hop = 1; }]); });
        var t3 = t2 + .5 + P * 14; key.push([t3, 394.6]); key.push([t3 + 6, 399]); ev.push([t3, function () { hide(strip); bell(14); }]); ev.push([t3 + P, function () { bell(15); }]);
        ev.sort(function (x, y) { return x[0] - y[0]; });
        hold(function (dt) {
          if (bt.end) return; u += dt * V.mv; for (j = 1; j < key.length - 1 && key[j][0] < u; j++); V.z = mix(key[j - 1][1], key[j][1], clamp((u - key[j - 1][0]) / (key[j][0] - key[j - 1][0]), 0, 1));
          while (dn < ev.length && ev[dn][0] <= u) ev[dn++][1](); S.crew.forEach(function (c) { if (c.k > 0 && c.k < 1) { c.k = Math.min(1, c.k + dt * V.mv / 2.1); c.q += dt * V.mv * PI * 1.3; } });      // 따라붙는 동안에는 발이 더 빠르다
          bt.lock = (bt.lock || 0) - dt * V.mv; var m = monOf(399 - V.z); if (bt.lock <= 0 && (m !== mon || bt.zz !== Math.floor(V.z))) { mon = m; bt.zz = Math.floor(V.z); setTop(m); }
          if (u >= t3 + 6) { bt.end = 1; bt.hold = false; V.z = 399; setTop(dayOf(0)); setTimeout(nxt, 900); }
        }, '누르고 있으면 걷는다', true);
        bt.fw = function (x) { u = x; };
      }
      function chat(w, t) { var q = env.who(w); if (!/ on wkc2/.test(txt.className)) txt.innerHTML = ''; txt.className = 'wkt on wkc2'; ty = null; var p = document.createElement('p'); p.innerHTML = '<b style="color:' + q.color + '">' + env.esc(q.name) + '</b>' + env.html(t); txt.appendChild(p); while (txt.children.length > 3) txt.removeChild(txt.firstChild); SND.sfx('vo' + (q.vo === undefined ? 6 : q.vo), 1, .4); }

      function frame(now) {
        if (dead) return; if (!box.isConnected) return stop(); raf = requestAnimationFrame(frame); var dt = Math.min(.05, (now - last) / 1000 || 0) * (env.DEV && window.__wks || 1) * SPD; last = now; if (env.paused()) { let0(); return; }
        V.t += dt; var want = bt && bt.hold && held() ? 1 : 0; if (bt && bt.auto || S && S.walk && V.z < (S.wm || 365)) want = 1;      // wm: 저절로 걷는 장면에서 넘기지 않고 오래 두면 이만큼 걷고 선다
        V.mv += (want - V.mv) * Math.min(1, dt * (want ? 6 : 9)); if (V.mv < .012 && !want) V.mv = 0; if (V.mv > .995) V.mv = 1;
        if (V.mv > 0 && S && S.fn !== drawMeet) { var p0 = V.ph; V.ph += V.mv * dt * PI * 2; if (Math.floor(V.ph / PI) !== Math.floor(p0 / PI)) SND.sfx('step', (S.fn === drawFront ? 1.08 : .92) + .06 * Math.random(), (S.fn === drawFront ? .2 : .32) * V.mv); }
        if (S && S.fn === drawMeet && bt && bt.k === 'step') S.mv = 0;
        if (S && S.walk) { V.z += S.walk * dt * V.mv; if (S.day0) { var dn = S.day0 + Math.floor(V.ph / PI); if (dn !== S.dn) { S.dn = dn; setTop(dayOf(-1 - dn), dn + '걸음'); } } }      // 손을 대지 않아도 걷는다. day0: 한 걸음에 하루씩
        for (var j = 0; j < tw.length; j++) { var w = tw[j]; w.t += dt; var f = clamp(w.t / w.T, 0, 1); S[w.k] = mix(w.a, w.b, ease(f)); if (f >= 1) { tw.splice(j--, 1); if (w.cb) w.cb(); } }
        for (j = 0; j < Q.length; j++) { Q[j].t -= dt; if (Q[j].t <= 0) { SND.sfx('bell', Math.pow(2, Q[j].s / 12), Q[j].v); Q.splice(j--, 1); } }
        typing(dt); autoGo(dt); leave(dt); if (bt && bt.tick) bt.tick(dt); if (dead) return; var dy = !!(S && (S.fn === drawFront && V.z < 362 || S.fn === drawHome || S.fn === drawLetter && (S.nt || 0) < .5)); if (dy !== dayq) { dayq = dy; box.classList.toggle('day', dy); }
        if (S && S.fn) { S.fn(V, dt, S); drawCall(dt); if (fade > 0) { V.g.fillStyle = V.white ? 'rgba(255,255,255,' + clamp(fade, 0, 1) + ')' : 'rgba(5,6,14,' + clamp(fade, 0, 1) + ')'; V.g.fillRect(0, 0, V.W, V.H); fade -= dt * 1.5; if (fade <= 0) V.white = 0; } }
        /* 도움말: 처음 한 번은 글로, 그 뒤로는 오래 멈춰 있을 때만 */
        idle = held() ? 0 : idle + dt; var hs = ''; if (bt && bt.hold) { if (held()) { if (!bt.first) hinted = 1; } else if (bt.first ? idle > .35 : idle > (hinted ? 2.4 : .6)) hs = bt.hint; } else if (bt && bt.scr && bt.lit) hs = '밀어서 다시 읽는다';
        if (hs !== hint.dataset.t) { hint.dataset.t = hs; hint.textContent = hs; } hint.className = 'wkh' + (hs ? ' on' : '') + (bt && bt.scr ? ' lft' : ''); nxSet();
      }
      /* 단추가 아닌 곳을 눌렀을 때: 찍히던 말이 한꺼번에 다 뜬다(처음 보는 말도. 2026-12-29). 다 나온 뒤에는 단추가 튀어 누를 자리를 알려 준다. 여는 이야기에서는 아무 일도 없다. 대화창과 같은 규칙(game.js) */
      function tap() { idle = 0; if (!nx || !bt || !bt.rd) return; if (ty) typed(); else if (lit()) nudge(); }
      function ahead(q, k) { for (; q < k; q++) { var b = T[q], n; if (b[0] === 'go') V.z = b[1]; else if (b[0] === 'set') for (n in b[1]) S[n] = b[1][n]; else if (b[0] === 'near') S.near = 1; else if (b[0] === 'half') { S.q = Math.pow(.5, 8); setTop(dayOf(399), (400 - S.q) + OF4, 'xl'); } } }
      /* 이어 보기: 멈춘 칸 앞의 마지막 장면을 다시 차려 놓고 그 칸부터 */
      var from = Math.max(0, Math.min(T.length - 1, o.from || 0)), j; if (from > 0) { for (j = from; j >= 0 && T[j][0] !== 'sc'; j--); if (j >= 0) { bt = {}; scene(T[j], true); ahead(j, from); for (; j >= 0 && !S.mus; j--) if (T[j][0] === 'sc' && T[j][2] && T[j][2].mus) { env.mus(T[j][2].mus); break; } } else from = 0; }      // 음악도 그 장면에서 흐르던 것으로
      raf = requestAnimationFrame(function (n) { last = n; go(from); frame(n); });
      return { stop: stop, at: function () { return i; }, beat: function () { return bt; }, V: V, st: function () { return S; }, go: function (k) { var q; for (q = k; q >= 0 && T[q][0] !== 'sc'; q--); if (q >= 0 && q !== k) { bt = {}; scene(T[q], true); ahead(q, k); } hide(lay); btns.className = 'wkb'; btns.innerHTML = ''; ask.className = 'wkq'; clr(); go(k); }, press: function (x) { ptr = x ? -1 : null; if (x) { if (lit()) press(); else tap(); } }, lit: lit, end: function () { go(T.length); }, busy: function () { return !!ty; } };
    }

    /* ── 옥상: 모두 같은 쪽을 보고 앉은 뒷모습. sit: 내가 앉은 정도, fu: 처음의 내가 옆에 있는 정도, star: 별똥별, pf: 휴대폰 불빛, up: 하늘을 올려다본 정도 ── */
    function drawRoof(v, dt, S) {
      v.size(); var g = v.g, W = v.W, H = v.H, i, q, x, yr = H * .432, U = Math.min(H, W * 1.84), dn = ease(S.up || 0) * H * .56, r, t = v.t; g.setTransform(DPR, 0, 0, DPR, 0, 0); g.fillStyle = '#04071a'; g.fillRect(0, 0, W, H); g.save(); g.translate(0, dn);
      q = g.createLinearGradient(0, -H * .56, 0, yr); q.addColorStop(0, '#04071a'); q.addColorStop(.56, '#070d2a'); q.addColorStop(.82, '#151e4e'); q.addColorStop(1, '#3b3c78'); g.fillStyle = q; g.fillRect(0, -H * .56, W, yr + H * .56 + 2);
      g.save(); g.globalAlpha = .3; q = g.createLinearGradient(W * .1, 0, W * .9, yr); q.addColorStop(.3, 'rgba(150,160,230,0)'); q.addColorStop(.5, 'rgba(170,180,245,.4)'); q.addColorStop(.7, 'rgba(150,160,230,0)'); g.fillStyle = q; g.fillRect(0, -dn, W, yr + dn); g.restore();
      for (var u = 0; u < (dn > 0 ? 2 : 1); u++) { r = seed(u ? 9 : 5); for (i = 0; i < 170; i++) { x = r() * W; var y = r() * yr - (u ? yr : 0), z = r(), tw = r() * 6.28, sp = .5 + r(); if (y + dn < 0) continue; g.globalAlpha = (z < .1 ? .95 : z < .4 ? .6 : .32) * (.75 + .25 * Math.sin(t * sp + tw)); g.fillStyle = z < .04 ? '#ffd9b0' : z < .08 ? '#bcd4ff' : '#fff'; var zz = z < .1 ? 2 : 1.2; g.fillRect(x, y, zz, zz); } } g.globalAlpha = 1;
      (S.tw || []).forEach(function (q) { q.t += dt; var a = clamp(q.t / .25, 0, 1) * (.75 + .25 * Math.sin(q.t * 1.7)); glow(g, q.x, q.y, 13, [255, 244, 214], .55 * a); g.globalAlpha = a; g.fillStyle = '#fff'; g.beginPath(); g.arc(q.x, q.y, 1.7, 0, 6.29); g.fill(); g.globalAlpha = 1; });
      /* 달(보름에 가까움)은 등 뒤쪽 하늘이라 화면에는 달빛만 */
      if (S.star > 0) { u = S.star; var x0 = W * .86, y0 = H * .07, x1 = W * .2, y1 = H * .27, hx = mix(x0, x1, u), hy = mix(y0, y1, u), tl = .34 * Math.sin(u * PI), tx = mix(x0, x1, Math.max(0, u - tl)), tyy = mix(y0, y1, Math.max(0, u - tl)); q = g.createLinearGradient(tx, tyy, hx, hy); q.addColorStop(0, 'rgba(255,255,255,0)'); q.addColorStop(1, 'rgba(255,252,235,' + Math.sin(u * PI) + ')'); g.strokeStyle = q; g.lineWidth = 2.6; g.lineCap = 'round'; g.beginPath(); g.moveTo(tx, tyy); g.lineTo(hx, hy); g.stroke(); glow(g, hx, hy, 24, [255, 250, 230], .8 * Math.sin(u * PI)); }
      /* 건너편 동네와 난간 */
      r = seed(23); x = -8; g.fillStyle = '#0c1130'; while (x < W + 10) { var bw = 22 + r() * 34, bh = H * (.02 + r() * .075); g.fillStyle = '#0c1130'; g.fillRect(x, yr - bh, bw, bh + 4); g.fillStyle = '#e8c46a'; for (i = 0; i < 4; i++) if (r() < .42) g.fillRect(x + 4 + r() * (bw - 10), yr - bh + 5 + r() * Math.max(1, bh - 12), 2.4, 3); x += bw + r() * 6; }
      g.fillStyle = '#0a0d22'; g.fillRect(0, yr - 2, W, 4); for (x = 4; x < W; x += 13) g.fillRect(x, yr, 2, H * .05); g.fillRect(0, yr + H * .05, W, 4);
      q = g.createLinearGradient(0, yr + H * .05, 0, H); q.addColorStop(0, '#20264f'); q.addColorStop(.5, '#171a3c'); q.addColorStop(1, '#080a18'); g.fillStyle = q; g.fillRect(0, yr + H * .055, W, H);
      /* 교실 의자 16개가 3줄: 뒷줄(먼 쪽)부터. 방에서 책상 앞에 앉아 있던 그 뒷모습 그대로, 윗몸과 등받이가 보인다. 내 의자는 앉기 전까지 비어 있다 */
      (S.seats || []).forEach(function (c) {
        var pl = SP[c.key] && SP[c.key].s, al = c.key === 'me' ? ease(S.sit || 0) : 1, hs = U * c.h, k = hs / SH, x = W * c.x, Y = H * c.y, y0 = Y - hs * .75, bw = Math.max(hs * .17, pl ? pl.width * k * .62 : 0), by = y0 + hs * .3, bh = hs * .185, lw = Math.max(2, hs * .018), br = 1 + .004 * Math.sin(t * .9 + c.p), lg = SP[c.key + '_'] && SP[c.key + '_'].s, sy = by + bh + hs * .028;
        g.fillStyle = 'rgba(4,6,20,.55)'; g.beginPath(); g.ellipse(x, Y, bw * .66, hs * .022, 0, 0, 6.29); g.fill();
        /* 앉은 다리: 방에서 책상 앞에 앉아 있던 그 윤곽의 무릎 아래(2027-01-02 민우 "옥상에서 다들 다리가 없어"). 걸상 다리보다 먼저 그려서 걸상 뒤에 온다 */
        if (lg && al > 0) { g.globalAlpha = al; g.drawImage(lg, 0, 4 + SH * .715, lg.width, SH * .285, x - lg.width * k / 2, sy - 1, lg.width * k, Y - hs * .01 - sy + 1); g.globalAlpha = 1; }
        g.fillStyle = '#1b1f48'; g.fillRect(x - bw * .5, by + bh - 2, lw, Y - by - bh + 2); g.fillRect(x + bw * .5 - lw, by + bh - 2, lw, Y - by - bh + 2); g.fillStyle = '#262a58'; g.fillRect(x - bw * .56, by + bh - 1, bw * 1.12, hs * .03);
        if (pl && al > 0) {
          var w = pl.width * k, h = pl.height * k * .47, dy = c.key === 'me' ? (1 - al) * -10 : 0;
          if (c.key === 'rv' && S.pf > 0) glow(g, x, by + bh * .2, hs * .34, [190, 220, 255], .62 * S.pf * (.9 + .1 * Math.sin(t * 3)));      // 휴대폰은 몸 앞에 있다: 뒤에서 보면 몸 둘레로만 빛이 샌다
          g.save(); g.translate(x, by + bh); g.rotate(c.tl || 0); g.globalAlpha = al; g.drawImage(pl, 0, 0, pl.width, pl.height * .47, -w / 2, y0 + h - (by + bh) - h * br + dy, w, h * br); g.restore(); g.globalAlpha = 1;
        }
        g.fillStyle = '#3a3d6e'; rr(g, x - bw / 2, by, bw, bh, Math.max(2, hs * .028)); g.fill(); g.fillStyle = 'rgba(190,200,255,.4)'; g.fillRect(x - bw / 2 + 3, by + 1, bw - 6, 1.5); g.fillStyle = 'rgba(4,6,20,.28)'; g.fillRect(x - bw / 2 + 2, by + bh * .6, bw - 4, bh * .4 - 1);
      });
      g.restore(); if (S.still) return; shade(v, .6);
    }

    return { play: play, drawRoof: drawRoof, drawHome: drawHome, Pane: Pane, drawBack: drawBack, drawTurn: drawTurn, drawFront: drawFront, drawRoom: drawRoom, drawDoor: drawDoor, drawBaek: drawBaek, drawGate: drawGate, drawMeet: drawMeet, drawBook: drawBook, drawGone: drawGone, drawPhone: drawPhone, drawRew: drawRew, drawOpen: drawOpen, drawTalk: drawTalk, drawMine: drawMine, shot: function (c) { if (c !== undefined) SHOT = c; return SHOT; }, seated: seated, load: load, sprite: sprite, SP: SP, fig: fig, pal: pal, GREY: GREY, COLR: COLR, off: off, DPR: DPR, DAY: DAY, u: { clamp: clamp, mix: mix, ease: ease, rgb: rgb, mixc: mixc, hex: hex, seed: seed, PI: PI }, env: env, SND: SND };
  };
})();
