// LIMIT 웹판 · 그림으로 배우는 개념 — 기초 다지기 (중학 수학 · 공통수학1 · 공통수학2)
// 2026-12-30 민우: "공통수학1,2와 중학수학 기본 개념도 모르는 애들도 꼼꼼하게 개념공부할 수 있게" · "수학에 별 [..] 관심도 없는 아이들이 읽어보고 이해가 될 정도로 쉽고 직관적으로 최대한 다양한 그림과 그래프를 쓰면서"
// 약속: 카드마다 그림이 하나 있다. 생활 장면에서 시작한다. 문장은 짧게. 공통수학1 · 2 는 교과 내용을 모두 다룬다(2026-12-30 민우 "공통수학1, 2는 모든 교과 내용이 들어가 있어야해.").
// 원본은 tools/basics/z_head.js · z1.js · z2.js · z3.js (bash tools/basics/build.sh 가 이 파일을 만든다). 이 파일을 직접 고치지 말 것.
(function () {
  'use strict';
  var L = window.LEARN; if (!L) return;
  var K = L.K, F = L.F, M = L.M, ln = K.ln, rc = K.rc, ci = K.ci, pa = K.pa, tx = K.tx, mt = K.mt, frs = K.fr, ar = K.ar, cv = K.cv, svg = K.svg, tw = K.tw, r1 = K.r1;
  var INK = K.INK, BLU = K.BLU, RED = K.RED, GRN = K.GRN, AMB = K.AMB, GRY = K.GRY, fBLU = K.fBLU, fRED = K.fRED, fGRN = K.fGRN, fAMB = K.fAMB, fGRY = K.fGRY, PAPER = '#f6efdc';
  var fr = M.fr, rt = M.rt, pw = M.pw, cn = M.cn;
  var NB = function (t) { return '<span class="nbu">' + t + '</span>'; };
  var COL = { k: INK, b: BLU, r: RED, g: GRN, a: AMB, y: GRY }, FIL = { b: fBLU, r: fRED, g: fGRN, a: fAMB, y: fGRY, n: 'none', p: PAPER };
  function col(c) { return COL[c] || c || INK; }
  function han(s) { return /[가-힣]/.test(String(s)); }
  /* 이름표: 한글이 있으면 우리말 글씨, 없으면 식 글씨. 'a/b' 는 세로 분수 */
  /* '3 − √5' 처럼 근호가 섞인 이름표: 조각마다 폭을 재서 이어 붙인다(근호에 가로줄이 붙는다) */
  function lbm(x, y, s, o) { var z = o.z || 14, c = col(o.c), ps = s.split(/(\d*√\d+)/).filter(function (t) { return t !== ''; }), ws = ps.map(function (t) { var m = /^(\d*)√(\d+)$/.exec(t); return m ? (m[1] ? tw(m[1], z) : 0) + K.radw('', m[2], z) : tw(t, z); }), W = ws.reduce(function (a, b) { return a + b; }, 0), x0 = o.a === 's' ? x : o.a === 'e' ? x - W : x - W / 2, out = ''; ps.forEach(function (t, i) { out += mt(x0, y, t, { z: z, c: c, b: o.b, a: 's' }); x0 += ws[i]; }); return out; }
  function lb(x, y, s, o) { o = o || {}; s = String(s); var c = col(o.c), rk = /^(−?)√([a-z])$/.exec(s); if (rk) return K.rad(x, y, '', rk[2], { z: o.z || 14, c: c, b: o.b, a: o.a, neg: !!rk[1] }); if (/√\d/.test(s) && !/^[−×]?\d*√\d+$/.test(s) && !han(s)) return lbm(x, y, s, o); if (han(s)) return tx(x, y, s, { z: o.z || 12.5, a: o.a, c: c, n: o.n }); var m = /^(−?)([^\/ ]+)\/([^\/ ]+)$/.exec(s); if (m) { var w = Math.max(tw(m[2], 13), tw(m[3], 13)) + 6, xc = o.a === 's' ? x + w / 2 + (m[1] ? 9 : 0) : o.a === 'e' ? x - w / 2 : x; return (m[1] ? mt(xc - w / 2 - 5, y, '−', { z: 14, c: c }) : '') + frs(xc, y - 5, m[2], m[3], { z: o.z || 13, c: c, b: o.b }); } return mt(x, y, s, { z: o.z || 14, a: o.a, c: c, b: o.b }); }
  function sgn(n) { return n < 0 ? '−' + Math.abs(n) : String(n); }

  /* 수직선: o = { min, max, st: 눈금 글자 간격, pts: [[x, 색, 위 이름표]], hops: [[from, to, 색, 글]], seg: [[a, b, 색, a 쪽이 빈 점인가, b 쪽이 빈 점인가, 글, 몇 층(0 · 1)]], on: [[a, b]] 축 위에 굵게 칠할 구간(겹치는 부분), dist: [[a, b, 색, 글]] 아래쪽 길이 표시 } */
  F.znum = function (o) {
    var W = 300, mg = 20, n = o.max - o.min, u = (W - 2 * mg) / n, hop = (o.hops || []).length, lvm = Math.max.apply(null, [0].concat((o.seg || []).map(function (g) { return g[6] || 0; }))), top = (hop ? 46 : (o.seg || []).length ? 34 : 24) + lvm * 26, yl = top, s = '', i, X = function (x) { return mg + (x - o.min) * u; }, st = o.st || (n > 14 ? 2 : 1);
    s += ar(W - 8, yl, W - 2, yl, INK, 1.3) + ar(8, yl, 2, yl, INK, 1.3) + ln(6, yl, W - 6, yl, INK, 1.3);
    for (i = o.min; i <= o.max; i++) { s += ln(X(i), yl - (i % st ? 2.5 : 4), X(i), yl + (i % st ? 2.5 : 4), INK, 1.1); if (i % st === 0) s += mt(X(i), yl + 18, sgn(i), { z: 12.5, c: i === 0 ? RED : INK, b: i === 0 }); }
    (o.seg || []).forEach(function (g) { var a = Math.max(g[0], o.min - .45), b = Math.min(g[1], o.max + .45), c = col(g[2]), y = yl - 12 - (g[6] || 0) * 26; s += ln(X(a), y, X(b), y, c, 3.4); if (g[0] < o.min) s += ar(X(a) + 4, y, X(a) - 3, y, c, 3); else s += ln(X(a), y, X(a), yl, c, 1, '2 2') + ci(X(a), y, 4, g[3] ? PAPER : c, c, 1.8); if (g[1] > o.max) s += ar(X(b) - 4, y, X(b) + 3, y, c, 3); else s += ln(X(b), y, X(b), yl, c, 1, '2 2') + ci(X(b), y, 4, g[4] ? PAPER : c, c, 1.8); if (g[5]) s += lb(lvm && g[0] < o.min ? X(a) + 34 : lvm && g[1] > o.max ? X(b) - 34 : (X(a) + X(b)) / 2, y - 8, g[5], { c: g[2], z: 12.5, b: 1 }); });
    (o.on || []).forEach(function (g) { s += ln(X(Math.max(g[0], o.min - .45)), yl, X(Math.min(g[1], o.max + .45)), yl, GRN, 5.5); });
    (o.hops || []).forEach(function (h) { var c = col(h[2]), d = Math.abs(h[1] - h[0]); s += cv(X(h[0]), yl - 6, X(h[1]), yl - 6, Math.min(34, 14 + d * 4), c, h[3], { w: 1.8, z: 12.5 }); });
    var low = hop && !o.up; (o.pts || []).forEach(function (p) { var c = col(p[1]); s += ci(X(p[0]), yl, 4.2, c) + (p[2] ? lb(X(p[0]), low ? yl + 35 : yl - 9, p[2], { c: p[1], z: 12.5, b: 1 }) : ''); });
    var yb = yl + 30 + (low ? 16 : 0); (o.dist || []).forEach(function (d) { var c = col(d[2]); s += ar(X(d[0]) + 3, yb, X(d[1]), yb, c, 1.4) + ar(X(d[1]) - 3, yb, X(d[0]), yb, c, 1.4) + lb((X(d[0]) + X(d[1])) / 2, yb + 15, d[3], { c: d[2], z: 12.5 }); });
    return svg(yl + ((o.dist || []).length ? 50 : 26) + (low ? 16 : 0), s);
  };

  /* 좌표평면: o = { x: [x0, x1], y: [y0, y1], h: 높이(px), eq: 1 이면 가로세로 눈금 길이를 같게, grid: 1, xt · yt: 눈금 글자를 쓸 수,
       fill: [{ f, g, a, b, c }] 두 곡선 사이를 칠함(g 가 없으면 x축), fs: [{ f, a, b, c, d: 점선, w }], circ: [[cx, cy, r, 색, 칠]],
       sg: [[x1, y1, x2, y2, 색, 점선, 굵기]], ps: [[x, y, 이름표, 자리(n s e w ne nw se sw), 색, 빈 점]], tx: [[x, y, 글, { c, a, z, dx, dy, b }]], ax: 0 이면 축을 안 그림, xl · yl: 축 이름 } */
  F.zplane = function (o) {
    var W = 300, mL = o.mL || 16, mR = han(o.xl) ? 38 : 20, mT = o.mT || (han(o.yl) ? 24 : 16), mB = o.mB || (o.y[0] >= 0 ? 24 : 14), x0 = o.x[0], x1 = o.x[1], y0 = o.y[0], y1 = o.y[1], sx = (W - mL - mR) / (x1 - x0), H = o.eq ? sx * (y1 - y0) + mT + mB : (o.h || 190), sy = (H - mT - mB) / (y1 - y0), s = '', i;
    var X = function (x) { return mL + (x - x0) * sx; }, Y = function (y) { return H - mB - (y - y0) * sy; };
    var path = function (f, a, b) { var d = '', pen = false, k, N = 140, pad = (y1 - y0) * .04; for (k = 0; k <= N; k++) { var x = a + (b - a) * k / N, y = f(x); if (isFinite(y) && y >= y0 - pad && y <= y1 + pad) { d += (pen ? 'L' : 'M') + r1(X(x)) + ' ' + r1(Y(y)); pen = true; } else pen = false; } return d; };
    if (o.grid) { for (i = Math.ceil(x0); i <= x1; i++) s += ln(X(i), Y(y0), X(i), Y(y1), 'rgba(34,29,61,.1)', 1); for (i = Math.ceil(y0); i <= y1; i++) s += ln(X(x0), Y(i), X(x1), Y(i), 'rgba(34,29,61,.1)', 1); }
    (o.fill || []).forEach(function (q) { var g = q.g || function () { return 0; }, d = '', k, N = 60, x; for (k = 0; k <= N; k++) { x = q.a + (q.b - q.a) * k / N; d += (k ? 'L' : 'M') + r1(X(x)) + ' ' + r1(Y(Math.max(y0, Math.min(y1, q.f(x))))); } for (k = N; k >= 0; k--) { x = q.a + (q.b - q.a) * k / N; d += 'L' + r1(X(x)) + ' ' + r1(Y(Math.max(y0, Math.min(y1, g(x))))); } s += pa(d + 'Z', FIL[q.c] || q.c || fAMB); });
    if (o.ax !== 0) {
      if (y0 <= 0 && y1 >= 0) s += ar(X(x0), Y(0), X(x1) + 10, Y(0), INK, 1.3) + lb(X(x1) + (han(o.xl) ? 13 : 14), Y(0) + 4, o.xl || 'x', { z: han(o.xl) ? 11.5 : 13, a: han(o.xl) ? 's' : 'm' });
      if (x0 <= 0 && x1 >= 0) s += ar(X(0), Y(y0), X(0), Y(y1) - 10, INK, 1.3) + lb(X(0) + (han(o.yl) ? 7 : 0), Y(y1) - 13, o.yl || 'y', { z: han(o.yl) ? 11.5 : 13, a: han(o.yl) ? 's' : 'm' });
      if (x0 < 0 && y0 < 0 && !o.noO) s += mt(X(0) + (o.oD ? o.oD[0] : o.oR ? 9 : -8), Y(0) + (o.oD ? o.oD[1] : 13), 'O', { z: 12, up: 1 });
    }
    (o.xt || []).forEach(function (t) { s += ln(X(t), Y(0) - 3, X(t), Y(0) + 3, INK, 1.1) + mt(X(t), Y(0) + 15, sgn(t), { z: 12 }); });
    (o.yt || []).forEach(function (t) { s += ln(X(0) - 3, Y(t), X(0) + 3, Y(t), INK, 1.1) + mt(X(0) - 6, Y(t) + 4, sgn(t), { z: 12, a: 'e' }); });
    (o.circ || []).forEach(function (c) { s += '<ellipse cx="' + r1(X(c[0])) + '" cy="' + r1(Y(c[1])) + '" rx="' + r1(c[2] * sx) + '" ry="' + r1(c[2] * sy) + '" fill="' + (FIL[c[4]] || 'none') + '" stroke="' + col(c[3]) + '" stroke-width="1.9"/>'; });
    (o.fs || []).forEach(function (q) { s += pa(path(q.f, q.a === undefined ? x0 : q.a, q.b === undefined ? x1 : q.b), 'none', col(q.c || 'b'), q.w || 2, q.d ? '5 4' : ''); });
    (o.sg || []).forEach(function (g) { s += g[7] ? ar(X(g[0]), Y(g[1]), X(g[2]), Y(g[3]), col(g[4]), g[6] || 1.6, g[5] ? '4 3' : '') : ln(X(g[0]), Y(g[1]), X(g[2]), Y(g[3]), col(g[4]), g[6] || 1.4, g[5] ? '4 3' : ''); });
    (o.ps || []).forEach(function (p) { var c = col(p[4]), q = p[3] || 'ne', dx = /e/.test(q) ? 7 : /w/.test(q) ? -7 : 0, dy = /n/.test(q) ? -7 : /s/.test(q) ? 16 : 4; s += ci(X(p[0]), Y(p[1]), 3.6, p[5] ? PAPER : c, c, 1.8) + (p[2] ? lb(X(p[0]) + dx, Y(p[1]) + dy, p[2], { c: p[4], z: 12.5, a: /e/.test(q) ? 's' : /w/.test(q) ? 'e' : 'm', b: 1 }) : ''); });
    (o.tx || []).forEach(function (t) { var q = t[3] || {}; s += lb(X(t[0]) + (q.dx || 0), Y(t[1]) + (q.dy || 0), t[2], { c: q.c, a: q.a, z: q.z || 12.5, b: q.b }); });
    return svg(H, s);
  };

  /* 넓이 그림(직사각형을 칸으로 나눈다): o = { cols: [[이름표, 너비]], rows: [[이름표, 높이]], cells: [[글…]…], fc: [[색…]…] 칸의 칠, tot: 아래에 쓰는 한 줄 } */
  F.zarea = function (o) {
    var tw0 = o.cols.reduce(function (a, c) { return a + c[1]; }, 0), th = o.rows.reduce(function (a, r) { return a + r[1]; }, 0), x0 = (300 - tw0) / 2 + 12, y0 = 30, s = '', x, y = y0;
    x = x0; o.cols.forEach(function (c) { s += ar(x + 3, y0 - 9, x + c[1] - 1, y0 - 9, GRY, 1) + ar(x + c[1] - 3, y0 - 9, x + 1, y0 - 9, GRY, 1) + rc(x + c[1] / 2 - Math.max(11, String(c[0]).replace(/\^/g, '').length * 4 + 5), y0 - 19, 2 * Math.max(11, String(c[0]).replace(/\^/g, '').length * 4 + 5), 14, PAPER) + lb(x + c[1] / 2, y0 - 6, c[0], { c: 'r', z: 14, b: 1 }); x += c[1]; });
    o.rows.forEach(function (r, i) { s += lb(x0 - 9, y + r[1] / 2 + 5, r[0], { c: 'b', z: 14, b: 1, a: 'e' }); x = x0; o.cols.forEach(function (c, j) { var f = o.fc && o.fc[i] ? o.fc[i][j] : 'y'; s += rc(x, y, c[1], r[1], FIL[f] || f, INK, 1.4) + (o.cells && o.cells[i][j] !== '' ? lb(x + c[1] / 2, y + r[1] / 2 + 5, o.cells[i][j], { z: 14.5, b: 1 }) : ''); x += c[1]; }); y += r[1]; });
    if (o.tot) s += lb(150, y + 22, o.tot, { z: 14.5 });
    return svg(y + (o.tot ? 32 : 10), s);
  };

  /* 직각삼각형(직각은 오른쪽 아래): o = { w, h: 크기(px), a: 밑변 글, b: 높이 글, c: 빗변 글, A: 왼쪽 각 글, B: 위쪽 각 글, nm: ['A', 'B', 'C'] 꼭짓점 이름, hl: 'a' | 'b' | 'c' 강조할 변, sq: [a², b², c²] 변 위에 그리는 정사각형 넓이 글 } */
  F.ztri = function (o) {
    var w = o.w || 150, h = o.h || 100, xA = (300 - w) / 2 - (o.sq ? 10 : 0), yA = h + 22 + (o.sq ? 10 : 0), xC = xA + w, yB = yA - h, s = '', hl = o.hl || '', nm = o.nm || [];
    if (o.sq) { s += rc(xA, yA, w, 26, fBLU, BLU, 1) + lb(xA + w / 2, yA + 18, o.sq[0], { c: 'b', z: 12.5 }) + rc(xC, yB, 34, h, fGRN, GRN, 1) + lb(xC + 17, yB + h / 2 + 4, o.sq[1], { c: 'g', z: 12.5 }); }
    s += pa('M' + xA + ' ' + yA + 'L' + xC + ' ' + yA + 'L' + xC + ' ' + yB + 'Z', fGRY, INK, 1.6) + pa('M' + (xC - 11) + ' ' + yA + 'L' + (xC - 11) + ' ' + (yA - 11) + 'L' + xC + ' ' + (yA - 11), 'none', INK, 1.1);
    if (hl.indexOf('a') >= 0) s += ln(xA, yA, xC, yA, BLU, 3.2); if (hl.indexOf('b') >= 0) s += ln(xC, yA, xC, yB, GRN, 3.2); if (hl.indexOf('c') >= 0) s += ln(xA, yA, xC, yB, RED, 3.2);
    if (o.a && !o.sq) s += lb(xA + w / 2, yA + 17, o.a, { c: 'b', z: 13.5, b: 1 }); if (o.b && !o.sq) s += lb(xC + 8, yB + h / 2 + 5, o.b, { c: 'g', z: 13.5, b: 1, a: 's' });
    if (o.c) { var mx = xA + w / 2, my = yA - h / 2, nx = -h / Math.hypot(w, h), ny = -w / Math.hypot(w, h); s += lb(mx + nx * 13 - (han(o.c) ? 14 : 0), my + ny * 13 + 4, o.c, { c: 'r', z: 13.5, b: 1 }); }
    if (o.A) { var th = Math.atan2(h, w), R = 26; s += pa('M' + (xA + R) + ' ' + yA + 'A' + R + ' ' + R + ' 0 0 0 ' + r1(xA + R * Math.cos(th)) + ' ' + r1(yA - R * Math.sin(th)), 'none', AMB, 1.6) + lb(xA + (R + 16) * Math.cos(th / 2), yA - (R + 16) * Math.sin(th / 2) + 5, o.A, { c: 'a', z: 12.5, b: 1 }); }
    if (o.B) s += lb(xC - 12, yB + 30, o.B, { c: 'a', z: 12.5, b: 1, a: 'e' });
    if (nm[0]) s += mt(xA - 9, yA + 5, nm[0], { z: 13, up: 1 }); if (nm[1]) s += mt(xC + 4, yB - 5, nm[1], { z: 13, up: 1 }); if (nm[2]) s += mt(xC + 9, yA + 13, nm[2], { z: 13, up: 1 });
    return svg(yA + (o.sq ? 34 : 24), s);
  };

  /* 낱말 줄: 줄마다 글 조각을 늘어놓고 아래에 묶음표를 건다. o = { rows: [{ it: [글…], gap: 조각 사이(px), grp: [[첫 조각, 끝 조각, 글, 색]], c: 조각 색 목록(글자 하나에 하나: 'b r …'), box: 1 이면 조각을 네모에 넣음 }], z } */
  F.zrow = function (o) {
    var s = '', y = 10;
    o.rows.forEach(function (R) {
      var z = R.z || o.z || 16, gap = R.gap || 30, n = R.it.length, x0 = 150 - gap * (n - 1) / 2, cs = (R.c || '').split(' '), bh = R.box ? 26 : 0;
      R.it.forEach(function (t, i) { var x = x0 + gap * i; if (R.box && !/^[×÷+−=→]$/.test(t)) s += rc(x - gap / 2 + 3, y, gap - 6, bh, FIL[cs[i]] || fGRY, col(cs[i] || 'y'), 1.2, 5); s += lb(x, y + (R.box ? 18 : 16), t, { z: han(t) ? 12.5 : z, c: R.box ? 'k' : cs[i], b: 1 }); });
      y += R.box ? 30 : 24;
      if (R.grp) { R.grp.forEach(function (g) { var xa = x0 + gap * g[0] - gap * .38, xb = x0 + gap * g[1] + gap * .38, c = col(g[3] || 'r'); s += pa('M' + r1(xa) + ' ' + y + 'L' + r1(xa) + ' ' + (y + 5) + 'L' + r1(xb) + ' ' + (y + 5) + 'L' + r1(xb) + ' ' + y, 'none', c, 1.5) + lb((xa + xb) / 2, y + 21, g[2], { c: g[3] || 'r', z: 13.5, b: 1 }); }); y += 30; }
      y += R.sp === undefined ? 6 : R.sp;
    });
    return svg(y, s);
  };

  /* 벤 다이어그램: o = { A, B: 집합 이름, a · ab · b · out: 영역에 쓰는 글(줄바꿈은 |), hl: 칠할 영역 목록 'a ab b out', U: 전체집합 이름(있으면 네모를 그림), h } */
  F.zvenn = function (o) {
    var H = o.h || 150, cy = H / 2 + 6, r = Math.min(58, H / 2 - 16), xa = 150 - r * .62, xb = 150 + r * .62, hl = ' ' + (o.hl || '') + ' ', s = '', on = function (k) { return hl.indexOf(' ' + k + ' ') >= 0; };
    var lens = 'M150 ' + r1(cy - Math.sqrt(r * r - Math.pow(r * .62, 2))) + 'A' + r + ' ' + r + ' 0 0 1 150 ' + r1(cy + Math.sqrt(r * r - Math.pow(r * .62, 2))) + 'A' + r + ' ' + r + ' 0 0 1 150 ' + r1(cy - Math.sqrt(r * r - Math.pow(r * .62, 2))) + 'Z';
    if (o.U) s += rc(24, 8, 252, H - 12, on('out') ? fAMB : 'none', INK, 1.3, 6) + mt(36, 24, o.U, { z: 13, up: 1 });
    s += ci(xa, cy, r, on('a') ? fAMB : PAPER, 'none') + ci(xb, cy, r, on('b') ? fAMB : PAPER, 'none');
    s += pa(lens, on('ab') ? 'rgba(224,160,30,.62)' : on('a') && on('b') ? fAMB : PAPER);
    if (on('a') && !on('b')) s += pa(lens, on('ab') ? 'rgba(224,160,30,.62)' : PAPER); if (on('b') && !on('a')) s += pa(lens, on('ab') ? 'rgba(224,160,30,.62)' : PAPER);
    s += ci(xa, cy, r, 'none', BLU, 1.8) + ci(xb, cy, r, 'none', RED, 1.8) + mt(xa - r * .78, cy - r * .82, o.A || 'A', { z: 14, c: BLU, up: 1, b: 1 }) + mt(xb + r * .78, cy - r * .82, o.B || 'B', { z: 14, c: RED, up: 1, b: 1 });
    var put = function (x, t) { if (t === undefined || t === '') return; String(t).split('|').forEach(function (l, i, a) { s += lb(x, cy + 5 + (i - (a.length - 1) / 2) * 17, l, { z: 14 }); }); };
    put(xa - r * .42, o.a); put(150, o.ab); put(xb + r * .42, o.b); if (o.out) s += lb(252, H - 14, o.out, { z: 13.5, a: 'e' });
    return svg(H, s);
  };

  /* 화살표 그림(대응): o = { cols: [{ n: 이름, it: [원소…] }], ar: [[몇째 칸 사이, 왼쪽 번호, 오른쪽 번호, 색, 점선]], fn: [칸 사이 위에 쓰는 함수 이름…] } */
  /* 도형 그림(300 × h 의 좌표로 직접 그린다): o = { h, P: { A: [x, y], … }, poly: [['ABC', 선색, 칠색, 점선]], sg: [['AB', 색, 점선, 굵기]], ci: [[중심, r, 색, 칠색, 점선]],
     arc: [[중심, r, 시작 점 이름, 끝 점 이름, 색, 굵기]](시작에서 끝으로 시계 반대 방향), sec: [[중심, r, 시작 점, 끝 점, 칠색, 선색]](부채꼴), ang: [['ABC', 글, 색, 반지름, 글까지 거리, 겹호 수]](꼭짓점은 가운데 글자), rt: ['ABC', …](직각 표시),
     tk: [['AB', 개수, 색]](길이가 같다는 표시), par: [['AB', 개수, 색]](평행 표시), len: [['AB', 글, 색, 쪽(1 | −1), 거리]], nm: { A: 'nw', … }(이름표 자리), dot: 'ABC', tx: [[x, y, 글, { c, a, z, b }]] } */
  F.zgeo = function (o) {
    var H = o.h || 160, P = o.P || {}, s = '', top = '';
    var pt = function (k) { return typeof k === 'string' ? P[k] : k; }, nms = function (t) { return typeof t === 'string' ? t.match(/[A-Z]'?/g).map(pt) : t.map(pt); };
    var un = function (a, b) { var d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [(b[0] - a[0]) / d, (b[1] - a[1]) / d]; };
    (o.poly || []).forEach(function (g) { var q = nms(g[0]); s += pa('M' + q.map(function (p) { return r1(p[0]) + ' ' + r1(p[1]); }).join('L') + 'Z', FIL[g[2]] || 'none', g[1] === 'n' ? null : col(g[1] || 'k'), 1.7, g[3] ? '4 3' : null); });
    (o.ci || []).forEach(function (c) { var q = pt(c[0]); s += '<circle cx="' + r1(q[0]) + '" cy="' + r1(q[1]) + '" r="' + c[1] + '" fill="' + (FIL[c[3]] || 'none') + '" stroke="' + col(c[2] || 'k') + '" stroke-width="1.7"' + (c[4] ? ' stroke-dasharray="4 3"' : '') + '/>'; });
    (o.sec || []).forEach(function (c) { var q = pt(c[0]), a = pt(c[2]), b = pt(c[3]), a1 = Math.atan2(a[1] - q[1], a[0] - q[0]), a2 = Math.atan2(b[1] - q[1], b[0] - q[0]), d = a1 - a2; while (d < 0) d += 2 * Math.PI;
      s += pa('M' + r1(q[0]) + ' ' + r1(q[1]) + 'L' + r1(q[0] + c[1] * Math.cos(a1)) + ' ' + r1(q[1] + c[1] * Math.sin(a1)) + 'A' + c[1] + ' ' + c[1] + ' 0 ' + (d > Math.PI ? 1 : 0) + ' 0 ' + r1(q[0] + c[1] * Math.cos(a2)) + ' ' + r1(q[1] + c[1] * Math.sin(a2)) + 'Z', FIL[c[4]] || 'none', col(c[5] || 'k'), 1.7); });
    (o.arc || []).forEach(function (c) { var q = pt(c[0]), a = pt(c[2]), b = pt(c[3]), a1 = Math.atan2(a[1] - q[1], a[0] - q[0]), a2 = Math.atan2(b[1] - q[1], b[0] - q[0]), d = a1 - a2; while (d < 0) d += 2 * Math.PI;
      s += pa('M' + r1(q[0] + c[1] * Math.cos(a1)) + ' ' + r1(q[1] + c[1] * Math.sin(a1)) + 'A' + c[1] + ' ' + c[1] + ' 0 ' + (d > Math.PI ? 1 : 0) + ' 0 ' + r1(q[0] + c[1] * Math.cos(a2)) + ' ' + r1(q[1] + c[1] * Math.sin(a2)), 'none', col(c[4] || 'r'), c[5] || 3); });
    (o.sg || []).forEach(function (g) { var q = nms(g[0]); s += ln(q[0][0], q[0][1], q[1][0], q[1][1], col(g[1] || 'k'), g[3] || 1.7, g[2] ? '4 3' : null); });
    (o.rt || []).forEach(function (t) { var q = nms(t), u = un(q[1], q[0]), v = un(q[1], q[2]), k = 9; s += pa('M' + r1(q[1][0] + u[0] * k) + ' ' + r1(q[1][1] + u[1] * k) + 'L' + r1(q[1][0] + (u[0] + v[0]) * k) + ' ' + r1(q[1][1] + (u[1] + v[1]) * k) + 'L' + r1(q[1][0] + v[0] * k) + ' ' + r1(q[1][1] + v[1] * k), 'none', INK, 1.1); });
    (o.ang || []).forEach(function (g) { var q = nms(g[0]), B = q[1], a1 = Math.atan2(q[0][1] - B[1], q[0][0] - B[0]), a2 = Math.atan2(q[2][1] - B[1], q[2][0] - B[0]), d = a2 - a1, R = g[3] || 17, c = col(g[2] || 'a'), k, n = g[5] || 1;
      while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI;
      for (k = 0; k < n; k++) { var Rk = R - k * 3.5; s += pa('M' + r1(B[0] + Rk * Math.cos(a1)) + ' ' + r1(B[1] + Rk * Math.sin(a1)) + 'A' + Rk + ' ' + Rk + ' 0 0 ' + (d > 0 ? 1 : 0) + ' ' + r1(B[0] + Rk * Math.cos(a2)) + ' ' + r1(B[1] + Rk * Math.sin(a2)), 'none', c, 1.6); }
      if (g[1]) { var m = a1 + d / 2, L2 = g[4] || R + 13; top += lb(B[0] + L2 * Math.cos(m), B[1] + L2 * Math.sin(m) + 4.5, g[1], { c: g[2] || 'a', z: 12.5, b: 1 }); } });
    (o.tk || []).forEach(function (g) { var q = nms(g[0]), u = un(q[0], q[1]), mx = (q[0][0] + q[1][0]) / 2, my = (q[0][1] + q[1][1]) / 2, n = g[1] || 1, k; for (k = 0; k < n; k++) { var t = (k - (n - 1) / 2) * 4.5, x = mx + u[0] * t, y = my + u[1] * t; s += ln(x - u[1] * 5, y + u[0] * 5, x + u[1] * 5, y - u[0] * 5, col(g[2] || 'r'), 1.5); } });
    (o.par || []).forEach(function (g) { var q = nms(g[0]), u = un(q[0], q[1]), mx = (q[0][0] + q[1][0]) / 2, my = (q[0][1] + q[1][1]) / 2, n = g[1] || 1, k; for (k = 0; k < n; k++) { var t = (k - (n - 1) / 2) * 6, x = mx + u[0] * t, y = my + u[1] * t; s += pa('M' + r1(x - u[0] * 5 - u[1] * 4.5) + ' ' + r1(y - u[1] * 5 + u[0] * 4.5) + 'L' + r1(x) + ' ' + r1(y) + 'L' + r1(x - u[0] * 5 + u[1] * 4.5) + ' ' + r1(y - u[1] * 5 - u[0] * 4.5), 'none', col(g[2] || 'g'), 1.5); } });
    (o.len || []).forEach(function (g) { var q = nms(g[0]), u = un(q[0], q[1]), sd = g[3] || 1, d = g[4] || 13; top += lb((q[0][0] + q[1][0]) / 2 - u[1] * d * sd, (q[0][1] + q[1][1]) / 2 + u[0] * d * sd + 4.5, g[1], { c: g[2] || 'b', z: 13, b: 1 }); });
    (o.dot || '').replace(/[A-Z]'?/g, function (k) { s += ci(P[k][0], P[k][1], 3.2, INK); return k; });
    var OFF = { n: [0, -8, 'm'], s: [0, 17, 'm'], e: [8, 5, 's'], w: [-8, 5, 'e'], ne: [6, -6, 's'], nw: [-6, -6, 'e'], se: [6, 15, 's'], sw: [-6, 15, 'e'] };
    Object.keys(o.nm || {}).forEach(function (k) { var f = OFF[o.nm[k]] || OFF.n; top += mt(P[k][0] + f[0], P[k][1] + f[1], k.replace("'", '′'), { z: 13.5, up: 1, b: 1, a: f[2] }); });
    (o.tx || []).forEach(function (t) { var q = t[3] || {}; top += lb(t[0], t[1], t[2], { c: q.c, a: q.a, z: q.z || 12.5, b: q.b }); });
    return svg(H, s + top);
  };

  /* 입체도형: o = { h, it: [{ k: 'cyl' | 'cone' | 'sph', x, r, h, rl: 반지름 글, hl: 높이 글, ll: 모선 글, c: 칠색 }] }. 밑면은 납작한 타원으로 그린다 */
  F.zsol = function (o) {
    var H = o.h || 160, y0 = H - 24, s = '';
    (o.it || []).forEach(function (t) {
      var x = t.x, r = t.r, ry = r * .27, f = FIL[t.c || 'b'], h = t.h || 0, el = function (cy, back) { return pa('M' + (x - r) + ' ' + cy + 'A' + r + ' ' + r1(ry) + ' 0 0 ' + (back ? 1 : 0) + ' ' + (x + r) + ' ' + cy, 'none', INK, 1.5, back ? '4 3' : null); };
      if (t.k === 'sph') { var cy = y0 - r; s += ci(x, cy, r, f, INK, 1.6) + el(cy, 1) + el(cy, 0) + ln(x, cy, x + r, cy, RED, 1.5, '4 3') + ci(x, cy, 2.6, INK); if (t.rl) s += lb(x + r + 6, cy + 4, t.rl, { c: 'r', z: 13, b: 1, a: 's' }); return; }
      if (t.k === 'cyl') s += pa('M' + (x - r) + ' ' + (y0 - h) + 'L' + (x - r) + ' ' + y0 + 'A' + r + ' ' + r1(ry) + ' 0 0 0 ' + (x + r) + ' ' + y0 + 'L' + (x + r) + ' ' + (y0 - h) + 'A' + r + ' ' + r1(ry) + ' 0 0 0 ' + (x - r) + ' ' + (y0 - h) + 'Z', f, INK, 1.6) + pa('M' + (x - r) + ' ' + (y0 - h) + 'A' + r + ' ' + r1(ry) + ' 0 0 0 ' + (x + r) + ' ' + (y0 - h), 'none', INK, 1.5);
      else s += pa('M' + x + ' ' + (y0 - h) + 'L' + (x - r) + ' ' + y0 + 'A' + r + ' ' + r1(ry) + ' 0 0 0 ' + (x + r) + ' ' + y0 + 'Z', f, INK, 1.6);
      s += el(y0, 1) + ln(x, y0, x + r, y0, RED, 1.5, '4 3') + ci(x, y0, 2.6, INK);
      if (t.k === 'cone') s += ln(x, y0, x, y0 - h, GRN, 1.5, '4 3');
      if (t.rl) s += lb(x + r + 6, y0 + 4, t.rl, { c: 'r', z: 13, b: 1, a: 's' });
      if (t.hl) s += t.k === 'cone' ? lb(x - 6, y0 - h * .42, t.hl, { c: 'g', z: 13, b: 1, a: 'e' }) : lb(x + r + 7, y0 - h / 2 + 4, t.hl, { c: 'g', z: 13, b: 1, a: 's' });
      if (t.ll) s += lb(x + r / 2 + 9, y0 - h / 2 - 2, t.ll, { c: 'b', z: 13, b: 1, a: 's' });
      if (t.nm) s += lb(x, 14, t.nm, { z: 12, c: 'y' });
    });
    return svg(H, s);
  };

  /* 큰 원 안에 작은 원: 진리집합의 포함 관계. { U, big, small, st: 작은 원 안의 글('|' 로 줄바꿈), bt: 큰 원에만 드는 글, out, hl: 'small'|'big' } */
  F.znest = function (o) {
    var H = o.h || 150, cy = H / 2 + 5, R = Math.min(60, H / 2 - 14), r = R * .5, cx = 150, sx = cx - R * .36, s = '';
    var nm = function (x, y, t, c) { return han(t) ? lb(x, y, t, { z: 12.5, c: c, b: 1 }) : mt(x, y, t, { z: 14, c: col(c), up: 1, b: 1 }); };
    var put = function (x, t) { if (t === undefined || t === '') return; String(t).split('|').forEach(function (l, i, a) { s += lb(x, cy + 5 + (i - (a.length - 1) / 2) * 17, l, { z: 14 }); }); };
    if (o.U) s += rc(24, 8, 252, H - 12, 'none', INK, 1.3, 6) + mt(36, 24, o.U, { z: 13, up: 1 });
    s += ci(cx, cy, R, o.hl === 'big' ? fAMB : PAPER, RED, 1.8) + ci(sx, cy, r, o.hl === 'small' ? fAMB : fBLU, BLU, 1.8);
    s += nm(cx + R * .9, cy - R * .76, o.big || 'Q', 'r') + nm(sx, cy - r - 6, o.small || 'P', 'b');
    put(sx, o.st); put(cx + R * .56, o.bt); if (o.out) s += lb(252, H - 14, o.out, { z: 13.5, a: 'e' });
    return svg(H, s);
  };
  F.zmap = function (o) {
    var nc = o.cols.length, cw = nc === 2 ? 62 : 54, gapx = nc === 2 ? 150 : 106, x0 = 150 - gapx * (nc - 1) / 2, rows = o.cols.reduce(function (m, c) { return Math.max(m, c.it.length); }, 0), rh = 27, top = 30, H = top + rows * rh + 16, s = '';
    var ypos = function (c, i) { var n = o.cols[c].it.length; return top + (rows - n) * rh / 2 + rh * i + rh / 2 + 4; };
    o.cols.forEach(function (c, k) { var x = x0 + gapx * k; s += '<ellipse cx="' + x + '" cy="' + r1(top + rows * rh / 2 + 4) + '" rx="' + cw / 2 + '" ry="' + r1(rows * rh / 2 + 8) + '" fill="' + (k % 2 ? fRED : fBLU) + '" stroke="' + (k % 2 ? RED : BLU) + '" stroke-width="1.4"/>' + lb(x, 17, c.n, { z: 14, c: k % 2 ? 'r' : 'b', b: 1 }); c.it.forEach(function (t, i) { s += lb(x, ypos(k, i) + 5, t, { z: 14.5, b: 1 }); }); });
    (o.ar || []).forEach(function (a) { var xa = x0 + gapx * a[0] + 15, xb = x0 + gapx * (a[0] + 1) - 15; s += ar(xa, ypos(a[0], a[1]), xb, ypos(a[0] + 1, a[2]), col(a[3] || 'k'), 1.5, a[4] ? '4 3' : ''); });
    (o.fn || []).forEach(function (t, k) { s += lb(x0 + gapx * k + gapx / 2, 17, t, { z: 14, c: 'g', b: 1 }); });
    return svg(H, s);
  };

  /* 막대 그림: o = { v: [값…], lab: [아래 글…], mean: 평균(점선), dev: 1 이면 평균에서 막대 끝까지 화살표, max, unit: 값 뒤에 붙이는 글, c: [색…] } */
  F.zbar = function (o) {
    var n = o.v.length, mx = o.max || Math.max.apply(null, o.v) + 1, H = 150, base = H - 26, top = 16, bw = Math.min(34, 200 / n), gap = Math.min(22, (250 - bw * n) / n), x0 = 150 - (bw * n + gap * (n - 1)) / 2 + 8, sy = (base - top) / mx, s = '', i;
    s += ln(x0 - 14, base, x0 + bw * n + gap * (n - 1) + 14, base, INK, 1.4);
    for (i = 0; i < n; i++) { var x = x0 + (bw + gap) * i, h = o.v[i] * sy, c = (o.c || [])[i] || 'b'; s += rc(x, base - h, bw, h, FIL[c], col(c), 1.4, 3) + mt(x + bw / 2, (function () { var ly = h >= 24 ? base - h + 16 : base - h - 5, my = base - (o.mean === undefined ? -99 : o.mean) * sy; return Math.abs(ly - 5 - my) < 11 ? (h >= o.mean * sy + 22 ? my + 19 : base - h - 5) : ly; })(), String(o.v[i]), { z: 13.5, b: 1 }) + (o.lab ? lb(x + bw / 2, base + 16, o.lab[i], { z: 12 }) : ''); if (o.dev && o.mean !== undefined && o.v[i] !== o.mean) s += ar(x + bw + 6, base - o.mean * sy, x + bw + 6, base - h, RED, 1.5) + mt(x + bw + 9, Math.abs(h - o.mean * sy) < 26 ? (o.v[i] > o.mean ? base - h + 3 : base - h + 9) : base - (o.mean * sy + h) / 2 + 4, (o.v[i] > o.mean ? '+' : '−') + Math.abs(o.v[i] - o.mean), { z: 12, c: RED, a: 's', b: 1 }); }
    if (o.mean !== undefined) s += ln(x0 - 14, base - o.mean * sy, x0 + bw * n + gap * (n - 1) + 14, base - o.mean * sy, RED, 1.5, '5 4') + tx(x0 - 16, base - o.mean * sy + 4, '평균', { z: 12, c: RED, a: 'e' });
    return svg(H, s);
  };

  /* 공 · 칸: o = { it: 'rrbbb'(색 글자) 또는 [[색, 글]…], per: 한 줄에 몇 개, hl: [강조할 번호…], cap: 아래 글 } */
  F.zballs = function (o) {
    var it = typeof o.it === 'string' ? o.it.split('').map(function (c) { return [c, '']; }) : o.it, per = o.per || Math.min(it.length, 8), R = o.r || 14, gap = R * 2 + 8, rows = Math.ceil(it.length / per), s = '', y0 = 8 + R;
    it.forEach(function (b, i) { var rw = Math.floor(i / per), k = i % per, cnt = Math.min(per, it.length - rw * per), x = 150 - gap * (cnt - 1) / 2 + gap * k, y = y0 + rw * gap, on = (o.hl || []).indexOf(i) >= 0; s += ci(x, y, R, FIL[b[0]] || fGRY, col(b[0]), on ? 3 : 1.5) + (b[1] !== '' ? lb(x, y + 5, b[1], { z: 13.5, b: 1 }) : ''); });
    if (o.cap) s += lb(150, y0 + rows * gap - R + 14, o.cap, { z: 13 });
    return svg(y0 + rows * gap - R + (o.cap ? 22 : 4), s);
  };

  /* 표(칸 격자): o = { top: [위 이름…], left: [왼쪽 이름…], cell: function (r, c) → 글, on: function (r, c) → 강조할지, cw, ch, tl: 왼쪽 위 글 } */
  F.zgrid = function (o) {
    var Z = o.z || 14, nc = o.top.length, nr = o.left.length, cw = o.cw || 34, ch = o.ch || 24, lw = o.lw || 34, x0 = 150 - (lw + cw * nc) / 2, y0 = 6, s = '', r, c;
    if (o.tl) s += lb(x0 + lw / 2, y0 + ch / 2 + 5, o.tl, { z: 12 });
    for (c = 0; c < nc; c++) s += rc(x0 + lw + cw * c + 1, y0 + 1, cw - 2, ch - 2, fRED, 'none', 0, 3) + lb(x0 + lw + cw * c + cw / 2, y0 + ch / 2 + 5, o.top[c], { z: Z, c: 'r', b: 1 });
    for (r = 0; r < nr; r++) { s += rc(x0 + 1, y0 + ch * (r + 1) + 1, lw - 2, ch - 2, fBLU, 'none', 0, 3) + lb(x0 + lw / 2, y0 + ch * (r + 1) + ch / 2 + 5, o.left[r], { z: Z, c: 'b', b: 1 }); for (c = 0; c < nc; c++) { var on = o.on && o.on(r, c); s += rc(x0 + lw + cw * c + 1, y0 + ch * (r + 1) + 1, cw - 2, ch - 2, on ? fAMB : fGRY, on ? AMB : 'none', 1.5, 3) + lb(x0 + lw + cw * c + cw / 2, y0 + ch * (r + 1) + ch / 2 + 5, o.cell(r, c), { z: Z, b: on }); } }
    return svg(y0 + ch * (nr + 1) + 6, s);
  };

  /* 가지 그림(수형도): o = { a: [첫 갈래…], b: [둘째 갈래…], an · bn: 갈래 이름, hl: [a 번호, b 번호] } */
  F.ztree = function (o) {
    var na = o.a.length, nb = o.b.length, rh = Math.max(15, Math.min(20, 150 / (na * nb))), H = na * nb * rh + 34, s = '', i, j, xr = 40, xa = 122, xb = 226;
    s += lb(xa, 14, o.an || '', { z: 12, c: 'b' }) + lb(xb, 14, o.bn || '', { z: 12, c: 'r' }) + ci(xr, 24 + na * nb * rh / 2, 4, INK);
    for (i = 0; i < na; i++) { var ya = 24 + (i * nb + nb / 2) * rh; s += ln(xr, 24 + na * nb * rh / 2, xa - 22, ya, GRY, 1.2) + lb(xa, ya + 5, o.a[i], { z: 13, c: 'b', b: 1 }); for (j = 0; j < nb; j++) { var yb = 24 + (i * nb + j + .5) * rh, on = o.hl && o.hl[0] === i && o.hl[1] === j; s += ln(xa + 22, ya, xb - 24, yb, on ? AMB : GRY, on ? 2.4 : 1.2) + lb(xb, yb + 5, o.b[j], { z: 13, c: 'r', b: 1 }); } }
    return svg(H, s);
  };

  /* 양팔저울: o = { l: [왼쪽 접시의 것…], r: [오른쪽…], note } 'x' 는 상자, 수는 추 */
  F.zbal = function (o) {
    var s = '', by = 30, cy = 92, pan = function (cx, it) { var n = it.length, g = Math.min(28, 118 / Math.max(n, 1)), x0 = cx - g * (n - 1) / 2, t = ''; it.forEach(function (v, i) { var x = x0 + g * i, r = Math.min(12, g / 2 - 1); t += v === 'x' ? rc(x - 12, cy - 27, 24, 24, fBLU, BLU, 1.6, 3) + mt(x, cy - 10, 'x', { z: 16, c: BLU, b: 1 }) : ci(x, cy - 3 - r, r, fAMB, AMB, 1.6) + mt(x, cy - r + 2, v, { z: r > 9 ? 13 : 11.5, b: 1 }); }); return t + ln(cx - 64, cy - 1, cx + 64, cy - 1, INK, 2.4) + ln(cx, by, cx - 64, cy - 1, GRY, 1) + ln(cx, by, cx + 64, cy - 1, GRY, 1); };
    s += ln(78, by, 222, by, INK, 2.6) + ln(150, by, 150, 122, INK, 2.6) + pa('M130 126L170 126L150 112Z', fGRY, INK, 1.4) + ci(150, by, 4, INK);
    s += pan(78, o.l) + pan(222, o.r) + mt(150, 20, '=', { z: 18, c: RED, b: 1 });
    if (o.note) s += lb(150, 148, o.note, { z: 15, b: 1 });
    return svg(o.note ? 158 : 132, s);
  };

  /* 분수 막대: o = { bars: [{ n, d, c, lab, cut: 더 잘게 나눈 조각 수 }] } */
  F.zfrac = function (o) {
    var s = '', y = 8, bw = 196, x0 = 76, bh = 24;
    o.bars.forEach(function (b) { var d = b.cut || b.d, n = b.cut ? b.n * b.cut / b.d : b.n, k, c = b.c || 'b'; s += rc(x0, y, bw * n / d, bh, FIL[c], 'none') + rc(x0, y, bw, bh, 'none', INK, 1.5); for (k = 1; k < d; k++) s += ln(x0 + bw * k / d, y, x0 + bw * k / d, y + bh, INK, b.cut && k % (b.cut / b.d) ? .8 : 1.4, b.cut && k % (b.cut / b.d) ? '3 2' : ''); if (b.lab) s += lb(x0 - 10, y + bh / 2 + 5, b.lab, { z: 13.5, c: c, a: 'e', b: 1 }); y += bh + 16; });
    return svg(y - 6, s);
  };

  /* ── 공통수학1 · 2 의 모든 내용을 넣으면서 더한 그림 도구(2026-12-30 민우 "공통수학1, 2는 모든 교과 내용이 들어가 있어야해.") ── */
  /* 글 속의 행렬: MT([[1, 2], [3, 4]]) → 괄호로 묶은 표(.mtx, index.html) */
  var MT = function (m) { return '<span class="mtx">' + m.map(function (r) { return '<span class="mr">' + r.map(function (e) { return '<span class="mc">' + e + '</span>'; }).join('') + '</span>'; }).join('') + '</span>'; };
  /* 행렬 그림: o = { it: [ '글'(+ = × 2 같은 사이 글) | { m: [[성분…]…], n: 위 이름, cw: 칸 너비, rl: [행 이름…], cl: [열 이름…], hr: [[행, 색]], hc: [[열, 색]], hl: [[행, 열, 색]], ec: { '행,열': 글자 색 } } ], rh: 줄 높이, cap } */
  F.zmat = function (o) {
    var RH = o.rh || 26, its = o.it, top = its.some(function (t) { return t.n || t.cl; }) ? 26 : 8, maxR = 1, s = '', x, ws, W;
    ws = its.map(function (t) { if (typeof t === 'string') return (han(t) ? t.length * 12.5 : tw(t, 15)) + 12; maxR = Math.max(maxR, t.m.length); return t.m[0].length * (t.cw || 30) + 16 + (t.rl ? 34 : 0); });
    W = ws.reduce(function (a, b) { return a + b; }, 0); x = (300 - W) / 2;
    var H = maxR * RH, yc = top + H / 2;
    its.forEach(function (t, k) {
      if (typeof t === 'string') { s += lb(x + ws[k] / 2, yc + 5, t, { z: 15, c: 'k', b: 1 }); x += ws[k]; return; }
      var R = t.m.length, C = t.m[0].length, cw = t.cw || 30, h = R * RH, y0 = yc - h / 2, xl = x + (t.rl ? 34 : 0), xi = xl + 8, xr = xi + C * cw;
      (t.hr || []).forEach(function (q) { s += rc(xi - 1, y0 + q[0] * RH + 2, C * cw + 2, RH - 4, FIL[q[1]] || fAMB, col(q[1]), 1.2, 4); });
      (t.hc || []).forEach(function (q) { s += rc(xi + q[0] * cw + 2, y0 + 1, cw - 4, h - 2, FIL[q[1]] || fAMB, col(q[1]), 1.2, 4); });
      (t.hl || []).forEach(function (q) { s += rc(xi + q[1] * cw + 2, y0 + q[0] * RH + 2, cw - 4, RH - 4, FIL[q[2]] || fAMB, col(q[2]), 1.4, 4); });
      s += pa('M' + r1(xl + 7) + ' ' + r1(y0 - 2) + 'Q' + r1(xl - 3) + ' ' + r1(yc) + ' ' + r1(xl + 7) + ' ' + r1(y0 + h + 2), 'none', INK, 1.6) + pa('M' + r1(xr + 1) + ' ' + r1(y0 - 2) + 'Q' + r1(xr + 11) + ' ' + r1(yc) + ' ' + r1(xr + 1) + ' ' + r1(y0 + h + 2), 'none', INK, 1.6);
      t.m.forEach(function (row, i) { row.forEach(function (e, j) { s += lb(xi + j * cw + cw / 2, y0 + i * RH + RH / 2 + 5, String(e), { z: t.z || 14.5, c: (t.ec && t.ec[i + ',' + j]) || t.c || 'k', b: 1 }); }); });
      if (t.n) s += lb((xi + xr) / 2, y0 - 9, t.n, { z: 13, c: 'k', b: 1 });
      if (t.rl) t.rl.forEach(function (n, i) { s += lb(xl - 2, y0 + i * RH + RH / 2 + 4, n, { z: 11.5, c: 'b', a: 'e' }); });
      if (t.cl) t.cl.forEach(function (n, j) { s += lb(xi + j * cw + cw / 2, y0 - 8, n, { z: 11.5, c: 'r' }); });
      x += ws[k];
    });
    if (o.cap) s += lb(150, top + H + 22, o.cap, { z: 12.5 });
    return svg(top + H + (o.cap ? 32 : 10), s);
  };
  /* 세로로 쓰는 다항식의 나눗셈: o = { d: 나누는 식, q: [몫을 칸마다], rows: [[칸마다 글…]…], rule: [밑줄을 긋는 줄 번호…], note: [[줄 번호, 글, 색]], cw } 칸은 차수가 높은 것부터 */
  F.zdiv = function (o) {
    var cw = o.cw || 50, n = o.rows[0].length, RH = 23, dw = tw(o.d, 14) + 14, nw = o.note ? 92 : 0, x0 = (300 - (dw + n * cw + nw)) / 2 + dw, y0 = 34, s = '', i;
    o.q.forEach(function (t, j) { if (t !== '') s += lb(x0 + j * cw + cw / 2, y0 - 12, t, { z: 14, c: 'r', b: 1 }); });
    s += ln(x0 - 4, y0 - 4, x0 + n * cw + 2, y0 - 4, INK, 1.5) + pa('M' + r1(x0 - 4) + ' ' + (y0 - 4) + 'Q' + r1(x0 + 3) + ' ' + (y0 + 9) + ' ' + r1(x0 - 5) + ' ' + (y0 + 21), 'none', INK, 1.5) + lb(x0 - 10, y0 + 14, o.d, { z: 14, a: 'e', c: 'b', b: 1 });
    o.rows.forEach(function (row, r) {
      var y = y0 + r * RH + 14;
      row.forEach(function (t, j) { if (t !== '') s += lb(x0 + j * cw + cw / 2, y, t, { z: 14 }); });
      if ((o.rule || []).indexOf(r) >= 0) s += ln(x0, y + 7, x0 + n * cw + 2, y + 7, GRY, 1.2);
    });
    (o.note || []).forEach(function (q) { s += lb(x0 + n * cw + 8, y0 + q[0] * RH + 14, q[1], { z: 11.5, c: q[2] || 'g', a: 's' }); });
    return svg(y0 + o.rows.length * RH + 6, s);
  };

  // ════════ Z1 중학 수학 다지기 ════════
  var X2 = pw('x', '2'), sq = function (a) { return pw(a, '2'); }, DEG = '°';
  /* 분수의 곱: 전체의 2/3(파란 세로 칸) 가운데 1/2(위 줄)만 진하게 */
  F.z1fmul = function () {
    var s = '', x0 = 96, y0 = 10, w = 132, h = 84, i;
    s += rc(x0, y0, w * 2 / 3, h, fBLU) + rc(x0, y0, w * 2 / 3, h / 2, 'rgba(224,160,30,.6)') + rc(x0, y0, w, h, 'none', INK, 1.5);
    for (i = 1; i < 3; i++) s += ln(x0 + w * i / 3, y0, x0 + w * i / 3, y0 + h, INK, 1.2);
    s += ln(x0, y0 + h / 2, x0 + w, y0 + h / 2, INK, 1.2);
    s += frs(x0 + w / 3, y0 + h + 16, '2', '3', { c: BLU, b: 1 }) + tx(x0 + w / 3 + 14, y0 + h + 22, '만큼 칠하고', { z: 12, c: BLU, a: 's' }) + frs(x0 - 16, y0 + h / 4 + 2, '1', '2', { c: AMB, b: 1 }) + tx(x0 - 28, y0 + h / 4 + 6, '그 절반', { z: 12, c: AMB, a: 'e' });
    return svg(y0 + h + 36, s, 300);
  };
  /* 넓이 9 와 넓이 2 인 정사각형 */
  F.z1sq = function () {
    var s = '', u = 26, a = 3 * u, b = Math.SQRT2 * u, y1 = 16 + a;
    s += rc(40, 16, a, a, fBLU, BLU, 1.6) + tx(40 + a / 2, 16 + a / 2 + 5, '넓이 9', { z: 13, c: BLU }) + mt(40 + a / 2, y1 + 17, '3', { z: 15, b: 1 }) + tx(40 + a / 2 + 10, y1 + 17, '한 변', { z: 11.5, a: 's', n: 1 });
    s += rc(190, y1 - b, b, b, fRED, RED, 1.6) + tx(190 + b / 2, y1 - b - 7, '넓이 2', { z: 13, c: RED }) + mt(190 + b / 2, y1 + 17, '?', { z: 15, b: 1, c: RED }) + tx(190 + b / 2 + 10, y1 + 17, '한 변', { z: 11.5, a: 's', n: 1 });
    return svg(y1 + 26, s);
  };
  /* 피타고라스: 세 변 위의 정사각형 (3, 4, 5) */
  F.z1pyth = function () {
    var u = 14, cx = 168, cy = 118, ax = cx - 4 * u, by = cy - 3 * u, s = '', P = function (a) { return a.map(function (p, i) { return (i ? 'L' : 'M') + r1(p[0]) + ' ' + r1(p[1]); }).join('') + 'Z'; };
    s += pa(P([[ax, cy], [cx, cy], [cx, cy + 4 * u], [ax, cy + 4 * u]]), fBLU, BLU, 1.3) + pa(P([[cx, cy], [cx, by], [cx + 3 * u, by], [cx + 3 * u, cy]]), fGRN, GRN, 1.3) + pa(P([[ax, cy], [cx, by], [cx - 3 * u, by - 4 * u], [ax - 3 * u, cy - 4 * u]]), fRED, RED, 1.3);
    s += pa(P([[ax, cy], [cx, cy], [cx, by]]), PAPER, INK, 1.8) + pa('M' + (cx - 8) + ' ' + cy + 'L' + (cx - 8) + ' ' + (cy - 8) + 'L' + cx + ' ' + (cy - 8), 'none', INK, 1);
    s += mt(ax + 2 * u, cy + 2 * u + 5, '16', { z: 16, c: BLU, b: 1 }) + mt(cx + 1.5 * u, cy - 1.5 * u + 5, '9', { z: 16, c: GRN, b: 1 }) + mt(ax + 2 * u - 1.5 * u - 3, cy - 1.5 * u - 2 * u + 5, '25', { z: 16, c: RED, b: 1 });
    s += mt(ax + 2 * u, cy - 4, '4', { z: 12.5 }) + mt(cx - 7, cy - 1.5 * u + 4, '3', { z: 12.5, a: 'e' }) + mt(ax + 2 * u - 4, cy - 1.5 * u - 5, '5', { z: 12.5, a: 'e' });
    s += tx(250, 60, '9 + 16 = 25', { z: 13.5 });
    return svg(cy + 4 * u + 8, s);
  };
  /* a^5 ÷ a^2: 위아래에서 a 를 2개씩 지운다 */
  F.z1cancel = function () {
    var s = '', i, x0 = 70, g = 30;
    for (i = 0; i < 5; i++) s += mt(x0 + g * i, 28, 'a', { z: 18, b: 1, c: i < 2 ? GRY : BLU }) + (i < 4 ? mt(x0 + g * i + g / 2, 27, '×', { z: 11, c: GRY }) : '') + (i < 2 ? ln(x0 + g * i - 8, 34, x0 + g * i + 8, 14, RED, 1.8) : '');
    s += ln(x0 - 16, 40, x0 + g * 4 + 16, 40, INK, 1.4);
    for (i = 0; i < 2; i++) s += mt(x0 + g * i, 62, 'a', { z: 18, b: 1, c: GRY }) + (i < 1 ? mt(x0 + g * i + g / 2, 61, '×', { z: 11, c: GRY }) : '') + ln(x0 + g * i - 8, 68, x0 + g * i + 8, 48, RED, 1.8);
    s += mt(x0 + g * 4 + 34, 46, '=', { z: 16 }) + mt(x0 + g * 4 + 62, 47, 'a^3', { z: 19, b: 1, c: BLU }) + tx(x0 + g * 3, 84, '5개 가운데 2개가 지워져 3개가 남는다', { z: 12, n: 1 });
    return svg(94, s);
  };
  var Z1HOP = function (v) { return ['znum', [{ min: -4, max: 5, pts: [[3, 'b', '출발'], [-2, 'r', '−2']], hops: [[3, -2, 'r', '왼쪽으로 5칸']] }, { min: -4, max: 5, pts: [[-2, 'b', '출발'], [4, 'r', '4']], hops: [[-2, 4, 'g', '오른쪽으로 6칸']] }, { min: -7, max: 2, pts: [[-1, 'b', '출발'], [-5, 'r', '−5']], hops: [[-1, -5, 'r', '왼쪽으로 4칸']] }][v]]; };
  var Z1BAL = function (v) { return ['zbal', [{ l: ['x', 'x', '1', '1', '1'], r: ['1', '1', '1', '1', '1', '1', '1'], note: '2x + 3 = 7' }, { l: ['x', 'x'], r: ['1', '1', '1', '1'], note: '2x = 4' }, { l: ['x'], r: ['1', '1'], note: 'x = 2' }][v]]; };
  var Z1MUL = function (v) { return ['zarea', [{ cols: [['a', 84], ['b', 46]], rows: [['a', 84], ['b', 46]], cells: [['a^2', 'ab'], ['ab', 'b^2']], fc: [['b', 'a'], ['a', 'r']], tot: 'a^2 + 2ab + b^2' }, { cols: [['a', 84], ['−b', 46]], rows: [['a', 84], ['−b', 46]], cells: [['a^2', '−ab'], ['−ab', 'b^2']], fc: [['b', 'a'], ['a', 'r']], tot: 'a^2 − 2ab + b^2' }, { cols: [['a', 84], ['−b', 46]], rows: [['a', 84], ['b', 46]], cells: [['a^2', '−ab'], ['ab', '−b^2']], fc: [['b', 'y'], ['y', 'r']], tot: 'a^2 − b^2' }][v]]; };
  var Z1SLOPE = function (v) { var a = [2, 1, .5, -1][v]; return ['zplane', { x: [-3, 3], y: [-3, 3], eq: 1, grid: 1, xt: [-2, -1, 1, 2], yt: [-2, -1, 1, 2], fs: [{ f: function (x) { return a * x; }, c: 'b', w: 2.2 }], sg: [[0, 0, 1, 0, 'r', 0, 2.4], [1, 0, 1, a, 'g', 0, 2.4]], ps: [[0, 0, '', 'ne', 'k'], [1, a, a === .5 ? '' : '(1, ' + sgn(a) + ')', a > 0 ? 'se' : 'ne', 'b']] }]; };
  var Z1YINT = function (v) { var b = v - 2; return ['zplane', { x: [-4, 4], y: [-4, 4], eq: 1, grid: 1, xt: [-2, 2], yt: [], fs: [{ f: function (x) { return x; }, c: 'y', d: 1, w: 1.4 }, { f: function (x) { return x + b; }, c: 'b', w: 2.2 }], ps: [[0, b, '(0, ' + sgn(b) + ')', 'nw', 'r'], [-b, 0, '', 'se', 'g']] }]; };
  var Z1PARA = function (v) { var a = [2, 1, .5, -1][v]; return ['zplane', { x: [-3, 3], y: [-4, 6], h: 210, grid: 1, xt: [-2, -1, 1, 2], yt: [-2, 2, 4], fs: [{ f: function (x) { return x * x; }, c: 'y', d: 1, w: 1.4 }, { f: function (x) { return a * x * x; }, c: 'b', w: 2.2 }], ps: [[1, a, a === .5 ? '' : '(1, ' + sgn(a) + ')', a > 0 ? 'se' : 'sw', 'r']] }]; };
  var Z1MOVE = function (v) { var p = v ? 2 : 0, q = v > 1 ? 1 : 0; return ['zplane', { x: [-3, 5], y: [-1, 6], h: 200, grid: 1, xt: [-2], yt: [2, 4], fs: [{ f: function (x) { return x * x; }, c: 'y', d: 1, w: 1.4 }, { f: function (x) { return (x - p) * (x - p) + q; }, c: 'b', w: 2.2 }], sg: v ? [[0, 0, 2, 0, 'r', 0, 2, 1]].concat(v > 1 ? [[2, 0, 2, 1, 'g', 0, 2, 1]] : []) : [], ps: [[p, q, '꼭짓점 (' + p + ', ' + q + ')', 'se', 'r']] }]; };
  var Z1TRI = function (v) { return ['ztri', [{ w: 136, h: 102, a: '4', b: '3', c: '5' }, { w: 156, h: 65, a: '12', b: '5', c: '13' }, { w: 100, h: 100, a: '1', b: '1', c: '√2', A: '45°' }, { w: 148, h: 85, a: '√3', b: '1', c: '2', A: '30°', B: '60°' }][v]]; };
  var Z1ANG = function (v) { return ['ztri', [{ w: 156, h: 90, a: '√3', b: '1', c: '2', A: '30°', nm: ['A', 'B', 'C'] }, { w: 104, h: 104, a: '1', b: '1', c: '√2', A: '45°', nm: ['A', 'B', 'C'] }, { w: 78, h: 135, a: '1', b: '√3', c: '2', A: '60°', nm: ['A', 'B', 'C'] }][v]]; };
  var Z1DICE = function (k) { return function () { return ['zgrid', { top: ['1', '2', '3', '4', '5', '6'], left: ['1', '2', '3', '4', '5', '6'], tl: '+', cw: 32, ch: 22, lw: 30, cell: function (r, c) { return String(r + c + 2); }, on: function (r, c) { return r + c + 2 === k; } }]; }; };

  var Z1OLD = [
    { id: 'int', n: '음수와 분수의 계산', s: '수직선 위를 걷는 셈', ty: ['sign', 'frac'], chk: ['Z1.sign', 'Z1.frac'],
      gist: { f: ['znum', { min: -4, max: 5, pts: [[3, 'b', '출발'], [-2, 'r', '−2']], hops: [[3, -2, 'r', '3 − 5']] }], box: ['더하기는 오른쪽으로, 빼기는 왼쪽으로 간다.', '음수를 빼는 것은 양수를 더하는 것과 같다.  3 − (−2) = 3 + 2', '곱셈과 나눗셈: 부호가 같으면 +, 다르면 −', '분수의 덧셈과 뺄셈은 통분해서, 나눗셈은 역수를 곱해서'], t: ['제곱은 괄호가 감싼 것에만 걸린다. ' + NB('(−3)' + '<sup>2</sup> = 9') + ', ' + NB('−3<sup>2</sup> = −9') + ' 이다.'] },
      cards: [
        { k: 'hook', h: '영하 3도에서 5도 더 내려가면',
          t0: ['지금 기온이 영하 3도다. 밤사이 5도가 더 내려간다고 한다. 내일 아침은 몇 도일까?'],
          f: ['znum', { min: -9, max: 3, pts: [[-3, 'b', '지금'], [-8, 'r', '내일 아침']], hops: [[-3, -8, 'r', '5 내려감']] }],
          t: ['0 보다 작은 수를 <b>음수</b>라 하고, 앞에 − 를 붙여 쓴다. 영하 3도는 −3 이다.', '온도계를 눕혀 놓은 위 그림을 <b>수직선</b>이라고 한다. −3 에서 왼쪽으로 5칸 가면 −8 이다. 식으로 쓰면 ' + NB('−3 − 5 = −8') + ' 이다.'] },
        { k: 'see', h: '더하기는 오른쪽, 빼기는 왼쪽',
          f: Z1HOP, ctl: { k: 'tabs', o: ['3 − 5', '−2 + 6', '−1 − 4'], v: 0 },
          cap: function (v) { return ['3 에서 출발해 왼쪽으로 5칸 간다. 0 을 지나 −2 에 닿는다. ' + NB('3 − 5 = −2'), '−2 에서 출발해 오른쪽으로 6칸 간다. ' + NB('−2 + 6 = 4'), '−1 에서 출발해 왼쪽으로 4칸 간다. ' + NB('−1 − 4 = −5')][v]; },
          t: ['앞의 수가 출발하는 자리다. 더하면 오른쪽으로, 빼면 왼쪽으로 그 칸 수만큼 걷는다. 음수가 나와도 걷는 방법은 같다.'] },
        { k: 'rule', h: '음수를 빼기, 음수를 곱하기',
          t0: ['친구에게 갚을 돈 2천 원이 있었는데 친구가 "안 갚아도 돼." 라고 했다. 빚이 없어졌으니 2천 원이 생긴 것과 같다. 그래서 <em>음수를 빼는 것은 양수를 더하는 것</em>과 같다.'],
          f: ['zgrid', { top: ['+', '−'], left: ['+', '−'], tl: '×', z: 19, cw: 62, ch: 32, lw: 50, cell: function (r, c) { return r === c ? '+' : '−'; }, on: function (r, c) { return r === c; } }],
          cap: '곱셈과 나눗셈의 부호. 부호가 같은 두 수는 +, 다른 두 수는 −',
          box: [NB('3 − (−2) = 3 + 2 = 5'), NB('(−2) × (−3) = 6') + ',  ' + NB('(−2) × 3 = −6'), NB('(−6) ÷ (−2) = 3') + ',  ' + NB('6 ÷ (−2) = −3')] },
        { k: 'see', h: '분수의 덧셈: 조각 크기부터 맞춘다',
          t0: ['피자 ' + fr('1', '2') + ' 판과 ' + fr('1', '3') + ' 판을 합치면 얼마일까? 조각 크기가 다르면 바로 셀 수 없다.'],
          f: ['zfrac', { bars: [{ n: 1, d: 2, cut: 6, c: 'b', lab: '1/2' }, { n: 1, d: 3, cut: 6, c: 'r', lab: '1/3' }, { n: 5, d: 6, c: 'a', lab: '5/6' }] }],
          cap: '둘 다 6조각짜리로 잘게 자르면 3조각과 2조각이다. 합쳐서 6조각 가운데 5조각.',
          box: [fr('1', '2') + ' + ' + fr('1', '3') + ' = ' + fr('3', '6') + ' + ' + fr('2', '6') + ' = ' + fr('5', '6')],
          t: ['분모를 같게 만드는 것을 <b>통분</b>이라고 한다. 분모가 같아지면 분자끼리만 더하거나 뺀다. 분모끼리 더하면 안 된다.'] },
        { k: 'rule', h: '분수의 곱셈과 나눗셈',
          f: ['z1fmul'], cap: fr('2', '3') + ' 의 ' + fr('1', '2') + ' 은 전체 6칸 가운데 2칸이다.',
          box: ['곱셈은 분자끼리, 분모끼리 곱한다.  ' + NB(fr('1', '2') + ' × ' + fr('2', '3') + ' = ' + fr('2', '6') + ' = ' + fr('1', '3')), '나눗셈은 나누는 수를 뒤집어서 곱한다.  ' + NB(fr('3', '4') + ' ÷ ' + fr('1', '2') + ' = ' + fr('3', '4') + ' × 2 = ' + fr('3', '2'))],
          t: ['분자와 분모를 뒤집은 수를 <b>역수</b>라고 한다. ' + fr('1', '2') + ' 의 역수는 2 이다. "반으로 나눈 조각이 몇 개 들어가나" 를 세는 것이 "2 를 곱하는 것" 과 같기 때문이다.', '분자와 분모를 같은 수로 나누어 간단히 하는 것을 <b>약분</b>이라고 한다. ' + NB(fr('2', '6') + ' = ' + fr('1', '3')) + ' 이다.'] },
        { k: 'trap', h: '(−3)² 과 −3² 은 다르다',
          f: ['zrow', { rows: [{ it: ['(−3)^2', '=', '(−3)', '×', '(−3)', '=', '9'], gap: 38, c: 'b k b k b k b', sp: 0 }, { it: ['−3^2', '=', '−', '(3 × 3)', '=', '−9'], gap: 42, c: 'r k r r k r' }] }],
          bad: '−3<sup>2</sup> 도 음수를 두 번 곱한 것이니까 9 다.', good: '제곱은 바로 앞의 수 3 에만 걸린다. −3<sup>2</sup> 은 3<sup>2</sup> = 9 에 − 를 붙인 −9 다. 음수 전체를 제곱하려면 (−3)<sup>2</sup> 처럼 괄호로 감싼다.' }
      ] },

    { id: 'expr', n: '문자와 식, 일차방정식', s: '모르는 수를 상자에 담기', ty: ['subst', 'lineq'], chk: ['Z1.subst', 'Z1.lineq'],
      gist: { f: ['zbal', { l: ['x', 'x', '1', '1', '1'], r: ['1', '1', '1', '1', '1', '1', '1'], note: '2x + 3 = 7' }], box: ['문자에 수를 넣는 것이 대입이다. 음수는 괄호로 감싸서 넣는다.', '등식의 양쪽에 같은 수를 더하거나 빼거나 곱하거나 나누어도 등식은 성립한다.', '항이 등호를 건너가면 부호가 바뀐다(이항).', 'x 가 있는 항은 왼쪽, 수는 오른쪽에 모은 다음 x 의 계수로 나눈다.'] },
      cards: [
        { k: 'hook', h: '떡볶이 x인분의 값',
          t0: ['떡볶이 1인분이 4천 원이고 배달비가 3천 원이다. 몇 인분을 시킬지는 아직 모른다.'],
          f: ['zgrid', { top: ['1', '2', '3', 'x'], left: ['값'], tl: '인분', z: 15, cw: 56, ch: 30, lw: 46, cell: function (r, c) { return ['7', '11', '15', '4x + 3'][c]; }, on: function (r, c) { return c === 3; } }],
          cap: '값의 단위는 천 원이다. 1인분이면 4 + 3 = 7, 2인분이면 8 + 3 = 11',
          t: ['아직 모르는 수를 글자 x 로 쓰면 한 줄로 적을 수 있다. 4 × x 는 곱셈 기호를 빼고 4x 로 쓴다. x인분의 값은 ' + NB('4x + 3') + ' (천 원) 이다.', '이렇게 수 대신 쓰는 글자를 <b>문자</b>라고 한다.'] },
        { k: 'word', h: '항, 계수, 대입',
          f: ['zrow', { rows: [{ it: ['4x', '+', '3'], gap: 54, z: 20, c: 'b k r', grp: [[0, 0, '항', 'b'], [2, 2, '항(상수항)', 'r']] }] }],
          rows: [['4x, 3 처럼 더해지는 한 덩어리', '항'], ['x 앞에 곱해진 수 4', 'x 의 계수'], ['문자 없이 수만 있는 항 3', '상수항'], ['x 자리에 수를 넣는 것', '대입']],
          ex: ['x = 2 를 대입하면 ' + NB('4 × 2 + 3 = 11'), 'x = −1 을 대입하면 ' + NB('4 × (−1) + 3 = −1') + '. 음수는 괄호로 감싸서 넣는다.'] },
        { k: 'see', h: '방정식은 수평을 이룬 저울',
          t0: ['무게를 모르는 상자 x 가 2개, 무게 1 인 추가 3개 있다. 반대쪽에는 추가 7개 있고 저울은 수평이다.'],
          f: Z1BAL, ctl: { k: 'step', min: 0, max: 2, v: 0, lab: function (v) { return ['처음', '양쪽에서 추 3개씩 빼기', '양쪽을 반으로 줄이기'][v]; } },
          cap: function (v) { return ['왼쪽은 2x + 3, 오른쪽은 7 이다. 등호 = 는 양쪽의 무게가 같다는 뜻이다.', '양쪽에서 추를 3개씩 덜어 내도 저울은 수평이다. 상자 2개가 추 4개와 같다.', '양쪽을 똑같이 반으로 줄인다. 상자 1개는 추 2개와 같다. x = 2'][v]; },
          t: ['x 의 값에 따라 참이 되기도 하고 거짓이 되기도 하는 등식을 <b>방정식</b>, 참이 되게 하는 x 의 값을 <b>해</b>라고 한다.'] },
        { k: 'rule', h: '이항: 건너가면 부호가 바뀐다',
          f: ['zrow', { rows: [{ it: ['2x', '+ 3', '=', '7'], gap: 46, z: 18, c: 'k r k k', sp: 2 }, { it: ['2x', '=', '7', '− 3'], gap: 46, z: 18, c: 'k k k r', sp: 2 }, { it: ['x', '=', '2'], gap: 46, z: 18, c: 'b k b' }] }],
          cap: '왼쪽의 + 3 이 등호를 건너 오른쪽으로 가면 − 3 이 된다.',
          box: ['양쪽에서 같은 수를 빼는 것을 줄여서, 항을 부호를 바꾸어 반대쪽으로 옮긴다. 이것을 <b>이항</b>이라고 한다.', '① 문자 x 가 있는 항은 왼쪽으로, 수는 오른쪽으로 이항한다.', '② 양쪽을 정리한다.', '③ 끝으로 x 의 계수로 양쪽을 나눈다.'] },
        { k: 'walk', h: '양쪽에 x 가 있는 방정식', q: '방정식 3x − 5 = x + 7 의 해는?',
          f: ['zrow', { rows: [{ it: ['3x', '− 5', '=', 'x', '+ 7'], gap: 44, z: 18, c: 'k r k b k', sp: 2 }, { it: ['3x', '− x', '=', '7', '+ 5'], gap: 44, z: 18, c: 'k b k k r' }] }],
          steps: [['3x − x = 7 + 5', '오른쪽의 x 는 왼쪽으로, 왼쪽의 −5 는 오른쪽으로 이항한다. 건너간 항은 부호가 바뀐다.'], ['2x = 12', '양쪽을 정리한다.'], ['x = 6', '양쪽을 x 의 계수 2 로 나눈다.']], a: 'x = 6',
          ask: ['x = 6 이 맞는지 처음 식에 넣어 확인해 보자.', '왼쪽은 3 × 6 − 5 = 13, 오른쪽은 6 + 7 = 13 으로 같다. 구한 해는 처음 식에 넣어 보면 언제든 확인할 수 있다.'] },
        { k: 'trap', h: '음수로 나눌 때의 부호',
          f: ['zrow', { rows: [{ it: ['−2x', '=', '6'], gap: 46, z: 18, c: 'k k k', sp: 2 }, { it: ['x', '=', '6 ÷ (−2)', '=', '−3'], gap: 50, z: 18, c: 'b k r k b' }] }],
          bad: '−2x = 6 이니까 6 을 2 로 나누어 x = 3 이다.', good: 'x 의 계수는 2 가 아니라 −2 다. 양쪽을 −2 로 나누면 ' + NB('x = 6 ÷ (−2) = −3') + ' 이다. 넣어 보면 ' + NB('−2 × (−3) = 6') + ' 으로 맞다.' }
      ] },

    { id: 'pow', n: '거듭제곱과 지수법칙', s: '같은 수를 여러 번 곱하기', ty: ['powlaw', 'powval'], chk: ['Z1.powlaw', 'Z1.powval'],
      gist: { f: ['zrow', { rows: [{ it: ['a', 'a', 'a', '×', 'a', 'a'], gap: 30, z: 19, c: 'b b b k r r', grp: [[0, 2, 'a^3', 'b'], [4, 5, 'a^2', 'r']] }] }], box: [NB(pw('a', 'm') + ' × ' + pw('a', 'n') + ' = ' + pw('a', 'm + n')) + '   곱하면 지수를 더한다.', NB('(' + pw('a', 'm') + ')' + '<sup>n</sup> = ' + pw('a', 'mn')) + '   거듭제곱의 거듭제곱은 지수를 곱한다.', NB(pw('a', 'm') + ' ÷ ' + pw('a', 'n') + ' = ' + pw('a', 'm − n')) + '   나누면 지수를 뺀다. (m &gt; n)', NB('(ab)' + '<sup>n</sup> = ' + pw('a', 'n') + pw('b', 'n'))], t: ['m, n 은 자연수이고, 나눗셈에서 a 는 0 이 아니다. 지수법칙은 밑이 같을 때만 쓴다.'] },
      cards: [
        { k: 'hook', h: '종이를 반으로 접을 때마다',
          t0: ['종이를 한 번 접으면 2겹, 또 접으면 4겹, 또 접으면 8겹이 된다. 접을 때마다 2 를 곱한다.'],
          f: ['zbar', { v: [2, 4, 8, 16, 32], lab: ['1번', '2번', '3번', '4번', '5번'], max: 36 }],
          t: ['5번 접은 겹 수는 2 를 5번 곱한 ' + NB('2 × 2 × 2 × 2 × 2 = 32') + ' 이다. 이것을 ' + pw('2', '5') + ' 으로 짧게 쓴다.', '같은 수를 여러 번 곱한 것을 <b>거듭제곱</b>이라고 한다. 곱해지는 수 2 가 <b>밑</b>, 곱한 횟수 5 가 <b>지수</b>다.'] },
        { k: 'see', h: '곱하면 지수는 더한다',
          f: ['zrow', { rows: [{ it: ['a', 'a', 'a', '×', 'a', 'a'], gap: 30, z: 19, c: 'b b b k r r', grp: [[0, 2, 'a^3', 'b'], [4, 5, 'a^2', 'r']] }] }],
          cap: 'a 를 3번 곱한 것에 a 를 2번 더 곱했다. a 는 모두 3 + 2 = 5번 곱해졌다.',
          box: [pw('a', '3') + ' × ' + pw('a', '2') + ' = ' + pw('a', '3 + 2') + ' = ' + pw('a', '5'), pw('a', 'm') + ' × ' + pw('a', 'n') + ' = ' + pw('a', 'm + n')],
          t: ['곱한 개수를 세는 것이므로 지수끼리는 곱하지 않고 <em>더한다</em>.'] },
        { k: 'see', h: '거듭제곱의 거듭제곱은 지수를 곱한다',
          f: ['zrow', { rows: [{ it: ['a', 'a', 'a', 'a', 'a', 'a'], gap: 36, z: 19, c: 'b b r r g g', grp: [[0, 1, 'a^2', 'b'], [2, 3, 'a^2', 'r'], [4, 5, 'a^2', 'g']] }] }],
          cap: pw('a', '2') + ' 을 3번 곱했다. a 가 2개씩 3묶음이니 모두 2 × 3 = 6개다.',
          box: ['(' + pw('a', '2') + ')' + '<sup>3</sup> = ' + pw('a', '2 × 3') + ' = ' + pw('a', '6'), '(' + pw('a', 'm') + ')' + '<sup>n</sup> = ' + pw('a', 'mn')] },
        { k: 'see', h: '나누면 지수는 뺀다',
          f: ['z1cancel'],
          box: [pw('a', '5') + ' ÷ ' + pw('a', '2') + ' = ' + pw('a', '5 − 2') + ' = ' + pw('a', '3'), pw('a', 'm') + ' ÷ ' + pw('a', 'n') + ' = ' + pw('a', 'm − n') + '  (a ≠ 0, m &gt; n)'],
          t: ['나눗셈을 분수로 쓰면 위와 아래에서 같은 a 가 하나씩 짝지어 지워진다(약분). 그래서 지수끼리 <em>뺀다</em>.', '밑이 다르고 지수가 같을 때는 밑끼리 묶을 수 있다. ' + NB(pw('2', '3') + ' × ' + pw('5', '3') + ' = (2 × 5)' + '<sup>3</sup> = 1000') + ' 이다.'] },
        { k: 'trap', h: '2³ 은 6 이 아니다',
          f: ['zrow', { rows: [{ it: ['2^3', '=', '2', '×', '2', '×', '2', '=', '8'], gap: 28, z: 18, c: 'b k b k b k b k b', sp: 2 }, { it: ['2 × 3', '=', '6'], gap: 46, z: 18, c: 'r k r' }] }],
          bad: pw('2', '3') + ' 은 2 와 3 을 곱한 6 이다. ' + pw('a', '2') + ' × ' + pw('a', '3') + ' 은 지수를 곱해서 ' + pw('a', '6') + ' 이다.', good: pw('2', '3') + ' 은 2 를 3번 곱한 8 이다. 지수는 곱하는 수가 아니라 <em>곱한 횟수</em>다. 그래서 ' + pw('a', '2') + ' × ' + pw('a', '3') + ' 은 a 를 2 + 3 = 5번 곱한 ' + pw('a', '5') + ' 이다.' }
      ] },

    { id: 'fact', n: '전개와 인수분해', s: '넓이로 보는 곱셈', ty: ['expand', 'factor'], chk: ['Z1.expand', 'Z1.factor'],
      gist: { f: ['zarea', { cols: [['x', 104], ['3', 52]], rows: [['x', 66], ['2', 34]], cells: [['x^2', '3x'], ['2x', '6']], fc: [['b', 'a'], ['a', 'r']], tot: '(x + 2)(x + 3) = x^2 + 5x + 6' }], box: [NB('(x + a)(x + b) = ' + X2 + ' + (a + b)x + ab'), NB('(a + b)' + '<sup>2</sup> = ' + sq('a') + ' + 2ab + ' + sq('b')), NB('(a − b)' + '<sup>2</sup> = ' + sq('a') + ' − 2ab + ' + sq('b')), NB('(a + b)(a − b) = ' + sq('a') + ' − ' + sq('b'))], t: ['왼쪽에서 오른쪽으로 가면 전개, 오른쪽에서 왼쪽으로 가면 인수분해다. ' + X2 + ' + 5x + 6 을 인수분해할 때는 곱해서 6, 더해서 5 가 되는 두 수를 찾는다.'] },
      cards: [
        { k: 'hook', h: '12 × 13 을 넓이로 계산하기',
          t0: ['가로 13, 세로 12 인 방의 넓이를 구한다. 10 과 나머지로 나누면 네 칸이 된다.'],
          f: ['zarea', { cols: [['10', 120], ['3', 46]], rows: [['10', 80], ['2', 30]], cells: [['100', '30'], ['20', '6']], fc: [['b', 'a'], ['a', 'r']], tot: '100 + 30 + 20 + 6 = 156' }],
          t: ['(10 + 2) × (10 + 3) 은 네 칸의 넓이를 모두 더한 것이다. 앞의 것 하나하나를 뒤의 것 하나하나와 빠짐없이 곱한다.', '수 대신 문자가 들어가도 방법은 똑같다.'] },
        { k: 'see', h: '(x + 2)(x + 3) 펼치기',
          f: ['zarea', { cols: [['x', 104], ['3', 52]], rows: [['x', 66], ['2', 34]], cells: [['x^2', '3x'], ['2x', '6']], fc: [['b', 'a'], ['a', 'r']], tot: 'x^2 + 3x + 2x + 6 = x^2 + 5x + 6' }],
          t: ['괄호를 풀어 하나의 식으로 펼치는 것을 <b>전개</b>라고 한다.', '3x 와 2x 처럼 문자 부분이 같은 항을 <b>동류항</b>이라고 한다. 동류항은 계수끼리 더해서 5x 로 합친다. ' + X2 + ' 과 5x 는 문자 부분이 달라서 합칠 수 없다.'],
          box: ['(x + a)(x + b) = ' + X2 + ' + (a + b)x + ab'] },
        { k: 'rule', h: '자주 쓰는 곱셈 공식',
          f: Z1MUL, ctl: { k: 'tabs', o: ['(a + b)<sup>2</sup>', '(a − b)<sup>2</sup>', '(a + b)(a − b)'], v: 0 },
          cap: function (v) { return ['한 변이 a + b 인 정사각형이다. 노란 칸 ab 가 2개다.', '곱셈 표로 본다. −b 와 −b 를 곱한 칸은 + ' + sq('b') + ' 이고, −ab 가 2개다.', '가운데 두 칸 −ab 와 ab 는 더하면 0 이다. 양 끝 두 칸만 남는다.'][v]; },
          box: ['(a + b)' + '<sup>2</sup> = ' + sq('a') + ' + 2ab + ' + sq('b'), '(a − b)' + '<sup>2</sup> = ' + sq('a') + ' − 2ab + ' + sq('b'), '(a + b)(a − b) = ' + sq('a') + ' − ' + sq('b')] },
        { k: 'see', h: '인수분해는 거꾸로 가는 길',
          t0: [X2 + ' + 5x + 6 이 어떤 두 식의 곱인지 찾는다. 넓이 그림의 빈칸을 채우는 것과 같다.'],
          f: ['zarea', { cols: [['x', 104], ['?', 52]], rows: [['x', 66], ['?', 34]], cells: [['x^2', ''], ['', '6']], fc: [['b', 'y'], ['y', 'r']], tot: '곱해서 6, 더해서 5 인 두 수는?' }],
          t: ['오른쪽 아래 칸이 6 이므로 두 수의 곱은 6 이다. 남은 두 칸을 더하면 5x 이므로 두 수의 합은 5 이다. 그런 두 수는 2 와 3 이다.', '하나의 식을 곱의 꼴로 바꾸는 것을 <b>인수분해</b>라고 한다. 곱해진 식 하나하나가 <b>인수</b>다.'],
          box: [X2 + ' + 5x + 6 = (x + 2)(x + 3)'] },
        { k: 'walk', h: '부호가 섞인 인수분해', q: X2 + ' − x − 12 를 인수분해하면?',
          f: ['zgrid', { top: ['곱', '합'], left: ['1, −12', '2, −6', '3, −4', '4, −3'], tl: '두 수', cw: 52, ch: 24, lw: 70, cell: function (r, c) { return c ? ['−11', '−4', '−1', '1'][r] : '−12'; }, on: function (r) { return r === 2; } }],
          steps: [['곱해서 −12, 더해서 −1 이 되는 두 수를 찾는다.', '상수항이 −12, x 의 계수가 −1 이다.'], ['곱이 −12 인 두 정수를 차례로 적고 합을 본다. 합이 −1 인 것은 3 과 −4 이다.', '곱이 음수이므로 두 수의 부호는 서로 다르다.'], [X2 + ' − x − 12 = (x + 3)(x − 4)', '찾은 두 수를 괄호에 넣는다.']], a: '(x + 3)(x − 4)',
          ask: ['다시 전개해서 확인해 보자.', '(x + 3)(x − 4) = ' + X2 + ' − 4x + 3x − 12 = ' + X2 + ' − x − 12. 처음 식과 같다.'] },
        { k: 'trap', h: '(a + b)² 은 a² + b² 이 아니다',
          f: ['zarea', { cols: [['a', 84], ['b', 46]], rows: [['a', 84], ['b', 46]], cells: [['a^2', 'ab'], ['ab', 'b^2']], fc: [['y', 'a'], ['a', 'y']] }],
          bad: '(a + b)<sup>2</sup> 은 각각 제곱해서 ' + sq('a') + ' + ' + sq('b') + ' 이다.', good: '노란 칸 ab 가 2개 빠졌다. (a + b)<sup>2</sup> = ' + sq('a') + ' + 2ab + ' + sq('b') + ' 이다. 수를 넣어 보면 (1 + 2)<sup>2</sup> = 9 이고 ' + pw('1', '2') + ' + ' + pw('2', '2') + ' = 5 로 서로 다르다.' }
      ] },

    { id: 'sqrt', n: '제곱근', s: '넓이에서 한 변의 길이로', ty: ['sqv', 'sqsim'], chk: ['Z1.sqv', 'Z1.sqsim'],
      gist: { f: ['zrow', { rows: [{ it: ['√12', '=', '√4', '×', '√3', '=', '2√3'], gap: 38, z: 18, c: 'k k r k b k b' }] }], box: ['제곱해서 a 가 되는 수가 a 의 제곱근이다. 양수 a 의 제곱근은 ' + rt('a') + ' 와 −' + rt('a') + ' 둘이다.', NB(rt('a') + ' × ' + rt('b') + ' = ' + rt('ab')) + '  (a &gt; 0, b &gt; 0)', NB(rt(sq('a') + 'b') + ' = a' + rt('b')) + '  (a &gt; 0, b &gt; 0)', '근호 안의 수가 같은 것끼리만 더하고 뺀다.  ' + NB('3' + rt('2') + ' + 2' + rt('2') + ' = 5' + rt('2'))] },
      cards: [
        { k: 'hook', h: '넓이가 2 인 정사각형의 한 변',
          t0: ['넓이가 9 인 정사각형은 한 변의 길이가 3 이다. 3 × 3 = 9 이기 때문이다. 그러면 넓이가 2 인 정사각형의 한 변의 길이는?'],
          f: ['z1sq'],
          t: ['두 번 곱해서 2 가 되는 양수가 필요하다. 1.4 × 1.4 = 1.96, 1.5 × 1.5 = 2.25 이므로 1.4 와 1.5 사이의 수다. 소수로 쓰면 1.41421… 로 끝없이 이어진다.', '이 수를 ' + rt('2') + ' 라 쓰고 "루트 2" 라고 읽는다. 기호 √ 를 <b>근호</b>라고 한다.'] },
        { k: 'word', h: '제곱근은 둘이다',
          f: ['znum', { min: -4, max: 4, pts: [[-3, 'r', '−3'], [3, 'b', '3']], dist: [[-3, 0, 'r', '(−3)^2 = 9'], [0, 3, 'b', '3^2 = 9']] }],
          rows: [['제곱해서 9 가 되는 수 3 과 −3', '9 의 제곱근'], ['그 가운데 양수인 3', rt('9')], ['그 가운데 음수인 −3', '−' + rt('9')]],
          t: ['음수도 제곱하면 양수가 되므로 양수의 제곱근은 양수 하나, 음수 하나로 2개다. 0 의 제곱근은 0 하나뿐이고, 제곱해서 음수가 되는 실수는 없다.', rt('9') + ' 는 3 과 −3 둘 다가 아니라 <em>양수 3 하나</em>만 가리킨다.'] },
        { k: 'see', h: '근호가 있는 수의 크기 어림하기',
          f: ['znum', { min: 0, max: 4, pts: [[1.414, 'r', '√2'], [2.236, 'b', '√5'], [3.162, 'g', '√10']] }],
          cap: rt('4') + ' = 2, ' + rt('9') + ' = 3 이므로 ' + rt('5') + ' 는 2 와 3 사이에 있다.',
          t: ['근호 안의 수가 클수록 값도 크다. 4 &lt; 5 &lt; 9 이므로 ' + NB('2 &lt; ' + rt('5') + ' &lt; 3') + ' 이다.', '1, 4, 9, 16, 25 처럼 자연수를 제곱한 수는 근호를 벗길 수 있다. ' + NB(rt('16') + ' = 4') + ', ' + NB(rt('25') + ' = 5') + ' 이다.'] },
        { k: 'rule', h: '근호끼리 곱하기, 밖으로 꺼내기',
          f: ['zrow', { rows: [{ it: ['√12', '=', '√4', '×', '√3', '=', '2√3'], gap: 38, z: 18, c: 'k k r k b k b' }] }],
          cap: '12 = 4 × 3 이고 ' + rt('4') + ' = 2 이므로 2 가 근호 밖으로 나온다.',
          box: [rt('a') + ' × ' + rt('b') + ' = ' + rt('ab') + '  (a &gt; 0, b &gt; 0)', rt(sq('a') + 'b') + ' = a' + rt('b') + '  (a &gt; 0, b &gt; 0)'],
          ex: [rt('2') + ' × ' + rt('8') + ' = ' + rt('16') + ' = 4', rt('20') + ' = ' + rt(pw('2', '2') + ' × 5') + ' = 2' + rt('5'), rt('18') + ' = ' + rt(pw('3', '2') + ' × 2') + ' = 3' + rt('2')],
          t: ['근호 안에서 제곱인 수(4, 9, 16, 25, …)를 찾아 밖으로 꺼낸다. 2' + rt('3') + ' 은 2 × ' + rt('3') + ' 에서 곱셈 기호를 뺀 것이다.'] },
        { k: 'walk', h: '근호가 있는 식의 덧셈', q: rt('18') + ' + ' + rt('8') + ' 을 간단히 하면?',
          f: ['zrow', { rows: [{ it: ['√2', '√2', '√2', '+', '√2', '√2'], gap: 40, z: 17, box: 1, c: 'b b b k r r', grp: [[0, 2, '3√2', 'b'], [4, 5, '2√2', 'r']] }] }],
          steps: [[rt('18') + ' = ' + rt(pw('3', '2') + ' × 2') + ' = 3' + rt('2'), '18 = 9 × 2 이다. 9 = ' + pw('3', '2') + ' 이므로 3 이 밖으로 나온다.'], [rt('8') + ' = ' + rt(pw('2', '2') + ' × 2') + ' = 2' + rt('2'), '8 = 4 × 2 이다.'], ['3' + rt('2') + ' + 2' + rt('2') + ' = 5' + rt('2'), rt('2') + ' 가 3개와 2개이므로 모두 5개다. 3x + 2x = 5x 와 같은 셈이다.']], a: '5' + rt('2') },
        { k: 'rule', h: '분모에 근호가 있을 때',
          t0: [NB(fr('6', rt('3'))) + ' 처럼 분모에 근호가 있으면 크기를 가늠하기 어렵다. 분모와 분자에 똑같이 ' + rt('3') + ' 을 곱하면 값은 그대로이고 분모의 근호가 사라진다.'],
          f: ['znum', { min: 0, max: 5, pts: [[1.732, 'b', '√3'], [3.464, 'r', '2√3']], hops: [[0, 1.732, 'b', '√3'], [1.732, 3.464, 'r', '√3 하나 더']] }],
          cap: '분모의 근호를 없앤 2' + rt('3') + ' 은 ' + rt('3') + ' 을 2번 이은 길이다. 3 과 4 사이에 있다는 것이 바로 보인다.',
          box: [NB(fr('6', rt('3')) + ' = ' + fr('6 × ' + rt('3'), rt('3') + ' × ' + rt('3')) + ' = ' + fr('6' + rt('3'), '3') + ' = 2' + rt('3'))],
          t: [NB(rt('3') + ' × ' + rt('3') + ' = 3') + ' 이라서 분모가 자연수가 된다. 이렇게 분모의 근호를 없애는 것을 <b>분모의 유리화</b>라고 한다.'],
          ex: [NB(fr('2', rt('2')) + ' = ' + fr('2' + rt('2'), '2') + ' = ' + rt('2')), NB(fr('30', rt('6')) + ' = ' + fr('30' + rt('6'), '6') + ' = 5' + rt('6'))] },
        { k: 'trap', h: '√2 + √3 은 √5 가 아니다',
          f: ['znum', { min: 0, max: 4, pts: [[1.414, 'b', '√2'], [2.236, 'r', '√5'], [3.146, 'g', '√2 + √3']], hops: [[1.414, 3.146, 'g', '√3']] }],
          bad: rt('2') + ' + ' + rt('3') + ' 은 근호 안끼리 더해서 ' + rt('5') + ' 다.', good: '소수점 아래 셋째 자리에서 반올림하면 ' + rt('2') + ' 는 1.41, ' + rt('3') + ' 은 1.73 이므로 합은 3.14 쯤이다. ' + rt('5') + ' 는 2.24 쯤이라 서로 다르다. 근호 안의 수가 다르면 더 간단히 할 수 없다. 곱셈만 ' + NB(rt('2') + ' × ' + rt('3') + ' = ' + rt('6')) + ' 처럼 안끼리 곱할 수 있다.' }
      ] },

    { id: 'line', n: '일차함수와 기울기', s: '직선이 기운 정도', ty: ['slope', 'yint'], chk: ['Z1.slope', 'Z1.yint'],
      gist: { f: ['zplane', { x: [-2, 4], y: [-1, 7], h: 190, grid: 1, xt: [1, 3], yt: [2, 6], fs: [{ f: function (x) { return 2 * x; }, c: 'b', w: 2.2 }], sg: [[1, 2, 3, 2, 'r', 0, 2.4], [3, 2, 3, 6, 'g', 0, 2.4]], ps: [[1, 2, '(1, 2)', 'nw', 'k'], [3, 6, '(3, 6)', 'nw', 'k']], tx: [[2, 2, '2', { c: 'r', dy: 15, b: 1 }], [3, 4, '4', { c: 'g', dx: 10, b: 1 }]] }], box: ['y = ax + b 의 그래프는 직선이다. a 는 기울기, b 는 y절편이다.', '기울기 = ' + fr('y 의 값의 증가량', 'x 의 값의 증가량'), 'y절편은 x = 0 일 때의 y 의 값, x절편은 y = 0 일 때의 x 의 값이다.'], t: ['기울기가 양수이면 오른쪽 위로, 음수이면 오른쪽 아래로 향한다.'] },
      cards: [
        { k: 'hook', h: '매주 1만 원씩 모으면',
          t0: ['저금통에 2만 원이 있다. 이제부터 매주 1만 원씩 넣는다. x주 뒤에 저금통에 든 돈을 y만 원이라 하자.'],
          f: ['zplane', { x: [0, 6], y: [0, 8], h: 180, grid: 1, mL: 26, xt: [1, 2, 3, 4, 5], yt: [2, 4, 6], xl: 'x', yl: 'y', fs: [{ f: function (x) { return x + 2; }, c: 'b', w: 2.2, a: 0, b: 5.6 }], ps: [[0, 2, '', 'ne', 'r'], [1, 3, '', 'ne', 'b'], [2, 4, '', 'ne', 'b'], [3, 5, '(3, 5)', 'se', 'b'], [4, 6, '', 'ne', 'b']] }],
          cap: 'x 가 1 늘 때마다 y 도 1 씩 는다. 점들이 한 직선 위에 놓인다.',
          t: ['x 의 값을 하나 정하면 y 의 값이 하나로 정해진다. 이럴 때 y 를 x 의 <b>함수</b>라고 한다. 여기서는 ' + NB('y = x + 2') + ' 이다.', NB('y = ax + b') + ' 꼴(a ≠ 0)의 함수를 <b>일차함수</b>라고 한다. 일차함수의 그래프는 직선이다.'] },
        { k: 'see', h: '기울기: 1칸 갈 때 오르는 칸 수',
          f: Z1SLOPE, ctl: { k: 'tabs', o: ['y = 2x', 'y = x', 'y = ' + fr('1', '2') + 'x', 'y = −x'], v: 0 },
          cap: function (v) { return ['오른쪽으로 1칸 갈 때 위로 2칸 올라간다. 기울기는 2 이다.', '오른쪽으로 1칸 갈 때 위로 1칸 올라간다. 기울기는 1 이다.', '오른쪽으로 1칸 갈 때 위로 반 칸 올라간다. 기울기는 ' + fr('1', '2') + ' 이다.', '오른쪽으로 1칸 갈 때 아래로 1칸 내려간다. 기울기는 −1 이다.'][v]; },
          t: ['x 의 값이 1 만큼 커질 때 y 의 값이 변하는 양이 <b>기울기</b>다. y = ax + b 에서 x 앞의 수 a 가 기울기다. 수가 클수록 가파르고, 음수이면 내려간다.'] },
        { k: 'rule', h: '두 점으로 기울기 구하기',
          f: ['zplane', { x: [-1, 5], y: [-1, 7], h: 200, grid: 1, xt: [1, 3], yt: [2, 6], fs: [{ f: function (x) { return 2 * x; }, c: 'b', w: 2.2 }], sg: [[1, 2, 3, 2, 'r', 0, 2.4], [3, 2, 3, 6, 'g', 0, 2.4]], ps: [[1, 2, '(1, 2)', 'nw', 'k'], [3, 6, '(3, 6)', 'nw', 'k']], tx: [[2, 2, '가로로 2', { c: 'r', dy: 16 }], [3, 4, '세로로 4', { c: 'g', dx: 8, a: 's' }]] }],
          box: ['기울기 = ' + fr('y 의 값의 증가량', 'x 의 값의 증가량') + ' = ' + fr('6 − 2', '3 − 1') + ' = ' + fr('4', '2') + ' = 2'],
          t: ['두 점 (1, 2), (3, 6) 을 지나는 직선이다. 가로로 2 가는 동안 세로로 4 올랐으니 1칸에 2칸씩 오른 셈이다.', '세로로 간 양을 위에, 가로로 간 양을 아래에 쓴다. 뺄 때는 두 좌표 모두 같은 점의 것을 앞에 쓴다.'] },
        { k: 'see', h: 'y절편: y축과 만나는 높이',
          f: Z1YINT, ctl: { k: 'step', min: 0, max: 4, v: 3, lab: function (v) { return ['y = x − 2', 'y = x − 1', 'y = x', 'y = x + 1', 'y = x + 2'][v]; } },
          cap: function (v) { var b = v - 2; return (b ? '점선 y = x 를 ' + (b > 0 ? '위로 ' : '아래로 ') + Math.abs(b) + '칸 옮긴 직선이다. ' : '') + 'y축과 만나는 점은 (0, ' + sgn(b) + ') 이다. y절편은 ' + sgn(b) + ' 이다.'; },
          t: ['그래프가 y축과 만나는 점의 y좌표를 <b>y절편</b>이라고 한다. x = 0 을 넣은 값이므로 y = ax + b 의 y절편은 b 이다.', '그래프가 x축과 만나는 점의 x좌표는 <b>x절편</b>이다. y = 0 을 넣어 구한다.'] },
        { k: 'walk', h: '기울기와 한 점으로 직선 찾기', q: '기울기가 2 이고 점 (1, 5) 를 지나는 직선의 y절편은?',
          f: ['zplane', { x: [-3, 4], y: [-1, 8], h: 200, grid: 1, xt: [1], yt: [5], fs: [{ f: function (x) { return 2 * x + 3; }, c: 'b', w: 2.2 }], sg: [[1, 0, 1, 5, 'y', 1], [0, 5, 1, 5, 'y', 1]], ps: [[1, 5, '(1, 5)', 'e', 'k'], [0, 3, '(0, ?)', 'nw', 'r']] }],
          steps: [['구하는 직선을 y = 2x + b 로 놓는다.', '기울기가 2 이므로 x 앞의 수가 2 이다. 모르는 y절편을 b 라 한다.'], ['5 = 2 × 1 + b', '점 (1, 5) 를 지나므로 x = 1, y = 5 를 대입하면 등식이 성립한다.'], ['b = 3', '5 = 2 + b 에서 2 를 이항한다.']], a: '3' },
        { k: 'trap', h: '가로와 세로를 거꾸로 나누는 실수',
          f: ['zplane', { x: [-1, 5], y: [-1, 7], h: 190, grid: 1, xt: [1, 3], yt: [2, 6], fs: [{ f: function (x) { return 2 * x; }, c: 'b', w: 2.2 }], sg: [[1, 2, 3, 2, 'r', 0, 2.4], [3, 2, 3, 6, 'g', 0, 2.4]], ps: [[1, 2, '', 'nw', 'k'], [3, 6, '', 'nw', 'k']], tx: [[2, 2, '2', { c: 'r', dy: 16, b: 1 }], [3, 4, '4', { c: 'g', dx: 10, b: 1 }]] }],
          bad: '두 점 (1, 2), (3, 6) 을 지나는 직선의 기울기는 ' + fr('3 − 1', '6 − 2') + ' = ' + fr('1', '2') + ' 이다.', good: '기울기는 "오른쪽으로 1칸 갈 때 오르는 칸 수" 이므로 세로로 간 양을 가로로 간 양으로 나눈다. ' + NB(fr('6 − 2', '3 − 1') + ' = 2') + ' 이다. 그림의 직선은 1칸에 2칸씩 오른다.' }
      ] },

    { id: 'quad', n: '이차방정식', s: '곱해서 0 이면 둘 중 하나는 0', ty: ['qroot', 'qform'], chk: ['Z1.qroot', 'Z1.qform'],
      gist: { f: ['zplane', { x: [-1, 6], y: [-2, 7], h: 170, grid: 1, xt: [2, 3], yt: [6], fs: [{ f: function (x) { return x * x - 5 * x + 6; }, c: 'b', w: 2.2 }], ps: [[2, 0, '', 'nw', 'r'], [3, 0, '', 'ne', 'r']], tx: [[2.5, 0, 'x = 2, x = 3', { c: 'r', dy: -12, b: 1 }]] }], box: ['A × B = 0 이면 A = 0 또는 B = 0', '① 한쪽을 0 으로 만든다. ② 인수분해한다. ③ 괄호마다 0 이 되는 x 를 구한다.', '근의 공식: a' + X2 + ' + bx + c = 0 의 근은  ' + NB('x = ' + fr('−b ± ' + rt(sq('b') + ' − 4ac'), '2a'))], t: ['이차방정식의 근은 이차함수의 그래프가 x축과 만나는 점의 x좌표다.'] },
      cards: [
        { k: 'hook', h: '곱해서 0 이 되려면',
          t0: ['두 수를 곱했더니 0 이 나왔다. 두 수가 모두 0 이 아닌데 곱이 0 이 될 수는 없다. 그러니 둘 가운데 적어도 하나는 0 이다.'],
          f: ['zrow', { rows: [{ it: ['(x − 2)', '×', '(x − 3)', '=', '0'], gap: 52, z: 18, c: 'b k r k k', grp: [[0, 0, 'x = 2 이면 0', 'b'], [2, 2, 'x = 3 이면 0', 'r']] }] }],
          t: ['(x − 2)(x − 3) = 0 이면 x − 2 = 0 이거나 x − 3 = 0 이다. 그래서 ' + NB('x = 2 또는 x = 3') + ' 이다.', 'x 를 두 번 곱한 ' + X2 + ' 이 들어 있는 방정식을 <b>이차방정식</b>, 방정식을 참이 되게 하는 x 의 값을 <b>근</b>(또는 해)이라고 한다. 이차방정식의 근은 보통 2개다.'] },
        { k: 'rule', h: '인수분해로 풀기',
          f: ['zgrid', { top: ['곱', '합'], left: ['1, 6', '2, 3', '−1, −6', '−2, −3'], tl: '두 수', cw: 52, ch: 24, lw: 70, cell: function (r, c) { return c ? ['7', '5', '−7', '−5'][r] : '6'; }, on: function (r) { return r === 3; } }],
          cap: X2 + ' − 5x + 6 = 0. 곱해서 6, 더해서 −5 인 두 수는 −2 와 −3 이다.',
          box: ['① 한쪽을 0 으로 만든다.   ' + NB(X2 + ' − 5x + 6 = 0'), '② 인수분해한다.   ' + NB('(x − 2)(x − 3) = 0'), '③ 괄호마다 0 이 되는 x 를 구한다.   ' + NB('x = 2 또는 x = 3')],
          t: ['괄호 안의 부호와 근의 부호는 반대다. (x − 2) 를 0 으로 만드는 수는 2, (x + 2) 를 0 으로 만드는 수는 −2 다.'] },
        { k: 'see', h: '그래프에서 근이 보이는 곳',
          f: ['zplane', { x: [-1, 6], y: [-2, 7], h: 200, grid: 1, xt: [1, 2, 3, 4], yt: [2, 6], fs: [{ f: function (x) { return x * x - 5 * x + 6; }, c: 'b', w: 2.2 }], ps: [[2, 0, '', 'nw', 'r'], [3, 0, '', 'ne', 'r']], tx: [[2.5, 0, '여기서 y = 0', { c: 'r', dy: 30 }]] }],
          t: ['함수 y = ' + X2 + ' − 5x + 6 의 그래프다. y 의 값이 0 이 되는 곳, 곧 그래프가 x축과 만나는 곳의 x좌표가 방정식 ' + X2 + ' − 5x + 6 = 0 의 근 2 와 3 이다.', '그래프가 x축에 한 점에서 닿기만 하면 근이 1개(<b>중근</b>)이고, x축과 만나지 않으면 실수인 근이 없다.'] },
        { k: 'see', h: '제곱근으로 풀기',
          f: ['znum', { min: 0, max: 6, pts: [[0.764, 'r', '3 − √5'], [3, 'k', '3'], [5.236, 'b', '3 + √5']], hops: [[3, 0.764, 'r', '√5'], [3, 5.236, 'b', '√5']] }],
          cap: '(x − 3)<sup>2</sup> = 5 의 두 근. 3 에서 양쪽으로 ' + rt('5') + ' 만큼 떨어져 있다.',
          t: [X2 + ' = 5 이면 x 는 5 의 제곱근이므로 ' + NB('x = ' + rt('5') + ' 또는 x = −' + rt('5')) + ' 이다. 둘을 묶어 ' + NB('x = ±' + rt('5')) + ' 로 쓴다. ± 는 "더하거나 빼거나" 라는 뜻이다.', '(x − 3)<sup>2</sup> = 5 이면 x − 3 = ±' + rt('5') + ' 이므로 ' + NB('x = 3 ± ' + rt('5')) + ' 이다.'] },
        { k: 'rule', h: '근의 공식',
          t0: ['인수분해가 되지 않을 때는 계수 a, b, c 를 공식에 넣어 근을 구한다. 위의 "제곱근으로 풀기" 를 문자로 한 번 해 둔 결과다.'],
          f: ['zplane', { x: [-1, 7], y: [-6, 5], h: 190, grid: 1, xt: [3], yt: [4], fs: [{ f: function (x) { return x * x - 6 * x + 4; }, c: 'b', w: 2.2 }], sg: [[3, -6, 3, 5, 'y', 1]], noO: 1, ps: [[0.764, 0, '3 − √5', 'sw', 'r'], [5.236, 0, '3 + √5', 'se', 'r']] }],
          cap: 'y = ' + X2 + ' − 6x + 4 의 그래프. x축과 만나는 두 점이 근이다.',
          box: ['a' + X2 + ' + bx + c = 0 (a ≠ 0) 의 근은   ' + NB('x = ' + fr('−b ± ' + rt(sq('b') + ' − 4ac'), '2a'))],
          ex: [X2 + ' − 6x + 4 = 0 에서 a = 1, b = −6, c = 4', 'x = ' + fr('6 ± ' + rt('36 − 16'), '2') + ' = ' + fr('6 ± ' + rt('20'), '2') + ' = ' + fr('6 ± 2' + rt('5'), '2') + ' = 3 ± ' + rt('5')] },
        { k: 'trap', h: '양쪽을 x 로 나누면 근 하나가 사라진다',
          f: ['zplane', { x: [-2, 6], y: [-3, 18], h: 190, xt: [4], yt: [16], fs: [{ f: function (x) { return x * x; }, c: 'b', w: 2.2 }, { f: function (x) { return 4 * x; }, c: 'r', w: 2 }], ps: [[0, 0, '', 'nw', 'g'], [4, 16, '(4, 16)', 'e', 'g']], tx: [[-1.5, 6, 'y = x^2', { c: 'b' }], [2.2, 4, 'y = 4x', { c: 'r', a: 's' }]] }],
          bad: X2 + ' = 4x 의 양쪽을 x 로 나누면 x = 4 다. 근은 4 하나다.', good: 'x 가 0 일 수도 있는데 0 으로는 나눌 수 없다. 모두 왼쪽으로 옮겨 ' + NB(X2 + ' − 4x = 0') + ', ' + NB('x(x − 4) = 0') + ' 으로 풀면 x = 0 또는 x = 4 이다. 그림에서도 두 그래프는 두 점에서 만난다.' }
      ] },

    { id: 'para', n: '이차함수의 그래프', s: '공이 그리는 곡선', ty: ['vertex'], chk: ['Z1.vertex'],
      gist: { f: ['zplane', { x: [-2, 6], y: [-1, 6], h: 180, grid: 1, xt: [], yt: [1], fs: [{ f: function (x) { return (x - 2) * (x - 2) + 1; }, c: 'b', w: 2.2 }], sg: [[2, -1, 2, 6, 'y', 1]], ps: [[2, 1, '꼭짓점 (2, 1)', 'se', 'r']] }], box: ['y = a(x − p)<sup>2</sup> + q 의 그래프: 꼭짓점 (p, q), 축은 직선 x = p', 'a &gt; 0 이면 아래로 볼록하고 최솟값이 q 이다.', 'a &lt; 0 이면 위로 볼록하고 최댓값이 q 이다.', 'y = a' + X2 + ' + bx + c 는 완전제곱식으로 고쳐서 꼭짓점을 읽는다.'] },
      cards: [
        { k: 'hook', h: '던진 공이 그리는 곡선',
          t0: ['공을 비스듬히 던지면 올라갔다가 가장 높은 곳을 지나 내려온다.'],
          f: ['zplane', { x: [0, 4.6], y: [0, 5], h: 170, mL: 22, xt: [2, 4], yt: [4], xl: '거리', yl: '높이', fs: [{ f: function (x) { return -(x - 2) * (x - 2) + 4; }, c: 'b', w: 2.4, a: 0, b: 4 }], sg: [[2, 0, 2, 4, 'y', 1]], ps: [[2, 4, '가장 높은 곳', 'n', 'r']] }],
          t: ['이런 곡선을 <b>포물선</b>이라고 한다. ' + NB('y = a' + X2 + ' + bx + c') + ' (a ≠ 0) 꼴의 함수가 <b>이차함수</b>이고, 이차함수의 그래프는 언제나 포물선이다.', '포물선이 방향을 바꾸는 점이 <b>꼭짓점</b>이다. 꼭짓점을 지나는 세로선을 따라 접으면 좌우가 포개진다. 이 선이 <b>축</b>이다.'] },
        { k: 'see', h: 'y = x² 의 그래프부터',
          f: ['zplane', { x: [-3, 3], y: [-1, 9], h: 210, grid: 1, xt: [-2, -1, 1, 2], yt: [1, 4], fs: [{ f: function (x) { return x * x; }, c: 'b', w: 2.2 }], ps: [[-2, 4, '(−2, 4)', 'w', 'k'], [-1, 1, '', 'w', 'k'], [0, 0, '', 'se', 'r'], [1, 1, '(1, 1)', 'e', 'k'], [2, 4, '(2, 4)', 'e', 'k']] }],
          cap: 'x 가 −2, −1, 0, 1, 2 일 때 y 는 4, 1, 0, 1, 4 이다.',
          t: ['x 와 −x 는 제곱하면 같아서 그래프가 y축을 기준으로 좌우가 똑같다. 꼭짓점은 원점 (0, 0), 축은 y축이다.', '아래쪽으로 불룩한 이 모양을 "<b>아래로 볼록</b>" 이라고 한다.'] },
        { k: 'see', h: 'x² 앞의 수 a 가 바뀌면',
          f: Z1PARA, ctl: { k: 'tabs', o: ['y = 2' + X2, 'y = ' + X2, 'y = ' + fr('1', '2') + X2, 'y = −' + X2], v: 0 },
          cap: function (v) { return ['같은 x 에서 높이가 2배다. 폭이 좁아진다. 점선은 y = ' + X2 + ' 이다.', '기준이 되는 그래프다.', '같은 x 에서 높이가 절반이다. 폭이 넓어진다.', 'y = ' + X2 + ' 을 x축을 기준으로 뒤집은 모양이다. 위로 볼록하다.'][v]; },
          t: ['a &gt; 0 이면 아래로 볼록, a &lt; 0 이면 위로 볼록하다. a 의 절댓값이 클수록 폭이 좁다.'] },
        { k: 'see', h: '그래프를 옮기면 식이 어떻게 바뀌나',
          f: Z1MOVE, ctl: { k: 'step', min: 0, max: 2, v: 0, lab: function (v) { return ['y = ' + X2, 'y = (x − 2)<sup>2</sup>', 'y = (x − 2)<sup>2</sup> + 1'][v]; } },
          cap: function (v) { return ['꼭짓점이 (0, 0) 이다.', '그래프를 오른쪽으로 2칸 옮겼다. 이것을 x축의 방향으로 2 만큼 평행이동했다고 한다. x 자리에 x − 2 가 들어간다. x = 2 일 때 괄호 안이 0 이 되어 가장 낮다.', '다시 위로 1칸 옮겼다. y축의 방향으로 1 만큼 평행이동한 것이다. 식 끝에 + 1 이 붙는다. 꼭짓점은 (2, 1) 이다.'][v]; },
          box: ['y = a(x − p)<sup>2</sup> + q 의 그래프는 꼭짓점이 (p, q), 축이 직선 x = p 인 포물선이다.'],
          t: ['한 도형을 일정한 방향으로 일정한 거리만큼 옮기는 것을 <b>평행이동</b>이라고 한다. 모양과 크기는 바뀌지 않는다.'] },
        { k: 'rule', h: '완전제곱식으로 고쳐 꼭짓점 읽기',
          f: ['zplane', { x: [-1, 5], y: [-1, 6], h: 190, grid: 1, xt: [4], yt: [1], fs: [{ f: function (x) { return x * x - 4 * x + 5; }, c: 'b', w: 2.2 }], sg: [[2, -1, 2, 6, 'y', 1]], ps: [[2, 1, '(2, 1)', 'se', 'r'], [0, 5, '(0, 5)', 'e', 'k']] }],
          cap: 'y = ' + X2 + ' − 4x + 5 의 그래프. 가장 낮은 점이 (2, 1) 이다.',
          box: ['① 먼저 x 의 계수 −4 의 절반 −2 를 제곱한 4 를 더하고 뺀다.   ' + NB('y = (' + X2 + ' − 4x + 4) − 4 + 5'), '② 괄호를 제곱 꼴로 묶는다.   ' + NB('y = (x − 2)' + '<sup>2</sup> + 1'), '③ 꼭짓점 (2, 1) 을 읽는다.'],
          t: ['(x − 2)<sup>2</sup> 처럼 어떤 식의 제곱으로 된 것을 <b>완전제곱식</b>이라고 한다. 제곱한 값은 0 보다 작아질 수 없으므로 이 함수는 x = 2 일 때 가장 작은 값 1 을 가진다. 이 값이 <b>최솟값</b>이다.'] },
        { k: 'walk', h: '위로 볼록한 포물선의 최댓값', q: '이차함수 y = −' + X2 + ' − 4x − 1 의 최댓값은?',
          f: ['zplane', { x: [-5, 1], y: [-3, 4], h: 190, grid: 1, noO: 1, xt: [], yt: [3], fs: [{ f: function (x) { return -x * x - 4 * x - 1; }, c: 'b', w: 2.2 }], sg: [[-2, -3, -2, 4, 'y', 1]], ps: [[-2, 3, '(−2, ?)', 'ne', 'r']] }],
          steps: [['y = −(' + X2 + ' + 4x) − 1', X2 + ' 의 계수 −1 로 앞의 두 항을 묶는다.'], ['y = −(' + X2 + ' + 4x + 4 − 4) − 1', '괄호 안에서 x 의 계수 4 의 절반 2 를 제곱한 4 를 더하고 뺀다.'], ['y = −(x + 2)<sup>2</sup> + 4 − 1 = −(x + 2)<sup>2</sup> + 3', '괄호 안의 −4 는 밖으로 나오면서 앞의 − 와 곱해져 + 4 가 된다.'], ['꼭짓점은 (−2, 3) 이고 위로 볼록하다. 최댓값은 3', X2 + ' 의 계수가 음수이므로 꼭짓점이 가장 높은 점이다.']], a: '3' },
        { k: 'trap', h: '(x + 2)² 은 어느 쪽으로 옮긴 것인가',
          f: ['zplane', { x: [-5, 3], y: [-1, 6], h: 180, grid: 1, xt: [2], yt: [4], fs: [{ f: function (x) { return x * x; }, c: 'y', d: 1, w: 1.4 }, { f: function (x) { return (x + 2) * (x + 2); }, c: 'b', w: 2.2 }], sg: [[0, 0, -2, 0, 'r', 0, 2, 1]], ps: [[-2, 0, '(−2, 0)', 'sw', 'r']] }],
          bad: 'y = (x + 2)<sup>2</sup> 은 + 2 이니까 y = ' + X2 + ' 을 x축의 방향으로 2 만큼 평행이동한 것이다.', good: '괄호 안이 0 이 되는 x = −2 에서 가장 낮다. 꼭짓점은 (−2, 0) 이고 x축의 방향으로 <em>−2</em> 만큼 평행이동한 것이다. (x + 2) = (x − (−2)) 로 읽으면 p = −2 다.' }
      ] },

    { id: 'trig', n: '피타고라스 정리와 삼각비', s: '직각삼각형의 세 변', ty: ['pyth', 'tratio'], chk: ['Z1.pyth', 'Z1.tratio'],
      gist: { f: ['ztri', { w: 148, h: 85, a: '√3', b: '1', c: '2', A: '30°', B: '60°' }], box: ['직각을 낀 두 변의 길이가 a, b, 빗변의 길이가 c 이면  ' + NB(sq('a') + ' + ' + sq('b') + ' = ' + sq('c')), NB('sin A = ' + fr('높이', '빗변의 길이')), NB('cos A = ' + fr('밑변의 길이', '빗변의 길이')), NB('tan A = ' + fr('높이', '밑변의 길이')), NB('sin 30° = ' + fr('1', '2')) + ',  ' + NB('cos 60° = ' + fr('1', '2')) + ',  ' + NB('tan 45° = 1')], t: ['세 변의 길이의 비 1 : 1 : ' + rt('2') + ' (45°) 와 1 : ' + rt('3') + ' : 2 (30°, 60°) 두 삼각형을 그릴 수 있으면 값은 외우지 않아도 읽을 수 있다.'] },
      cards: [
        { k: 'hook', h: '사다리는 얼마나 길어야 할까',
          t0: ['벽에서 3미터 떨어진 바닥에 사다리 발을 놓고, 벽의 4미터 높이에 걸치려고 한다.'],
          f: ['ztri', { w: 96, h: 128, a: '3미터', b: '4미터', c: '?', hl: 'c' }],
          t: ['바닥과 벽이 직각으로 만나므로 사다리, 바닥, 벽이 <b>직각삼각형</b>을 만든다. 직각의 맞은편에 있는 가장 긴 변을 <b>빗변</b>이라고 한다. 사다리가 빗변이다.', '직각삼각형은 두 변의 길이를 알면 나머지 한 변의 길이가 정해진다.'] },
        { k: 'rule', h: '피타고라스 정리',
          f: ['z1pyth'], cap: '세 변 위에 정사각형을 그렸다. 작은 두 정사각형의 넓이의 합이 큰 정사각형의 넓이와 같다.',
          box: ['직각삼각형에서 직각을 낀 두 변의 길이를 a, b, 빗변의 길이를 c 라 하면   ' + NB(sq('a') + ' + ' + sq('b') + ' = ' + sq('c'))],
          t: ['사다리 문제에서는 ' + NB(pw('3', '2') + ' + ' + pw('4', '2') + ' = 9 + 16 = 25') + ' 이고 25 = ' + pw('5', '2') + ' 이므로 사다리의 길이는 5미터다.'] },
        { k: 'see', h: '자주 만나는 직각삼각형',
          f: Z1TRI, ctl: { k: 'tabs', o: ['3 : 4 : 5', '5 : 12 : 13', '1 : 1 : ' + rt('2'), '1 : ' + rt('3') + ' : 2'], v: 0 },
          cap: function (v) { return [NB(pw('3', '2') + ' + ' + pw('4', '2') + ' = 25 = ' + pw('5', '2')) + '. 두 배 한 6, 8, 10 도 직각삼각형이다.', NB(pw('5', '2') + ' + ' + pw('12', '2') + ' = 25 + 144 = 169 = ' + pw('13', '2')), '직각을 낀 두 변이 같은 직각이등변삼각형이다. ' + NB(pw('1', '2') + ' + ' + pw('1', '2') + ' = 2') + ' 이므로 빗변은 ' + rt('2') + ' 이다. 두 각은 45° 씩이다.', '정삼각형을 반으로 자른 모양이다. ' + NB(pw('1', '2') + ' + (' + rt('3') + ')' + '<sup>2</sup> = 4 = ' + pw('2', '2')) + ' 이다. 각은 30°, 60° 이다.'][v]; },
          t: ['뒤의 두 삼각형은 각이 45°, 30°, 60° 일 때 변의 길이를 구하는 데 계속 쓰인다.'] },
        { k: 'word', h: 'sin, cos, tan',
          t0: ['각 A 의 크기가 같으면 직각삼각형이 크든 작든 모양이 같다. 그래서 변의 길이의 비도 같다. 이 비에 이름을 붙인다.'],
          f: ['ztri', { w: 156, h: 96, a: '밑변', b: '높이', c: '빗변', A: 'A', nm: ['A', 'B', 'C'], hl: 'abc' }],
          rows: [['높이 ÷ 빗변', 'sin A'], ['밑변 ÷ 빗변', 'cos A'], ['높이 ÷ 밑변', 'tan A']], rh: ['나누는 방법', '이름'],
          t: ['∠C = 90° 인 직각삼각형 ABC 에서 각 A 의 맞은편 변 BC 가 높이, 각 A 옆에 붙은 변 AC 가 밑변, 직각의 맞은편 변 AB 가 빗변이다. sin, cos, tan 은 "사인", "코사인", "탄젠트" 라고 읽고, 셋을 묶어 <b>삼각비</b>라고 한다.'] },
        { k: 'see', h: '30°, 45°, 60° 의 삼각비',
          f: Z1ANG, ctl: { k: 'tabs', o: ['A = 30°', 'A = 45°', 'A = 60°'], v: 0 },
          cap: function (v) { return [NB('sin 30° = ' + fr('1', '2')) + ',  ' + NB('cos 30° = ' + fr(rt('3'), '2')) + ',  ' + NB('tan 30° = ' + fr('1', rt('3')) + ' = ' + fr(rt('3'), '3')), NB('sin 45° = ' + fr('1', rt('2')) + ' = ' + fr(rt('2'), '2')) + ',  ' + NB('cos 45° = ' + fr(rt('2'), '2')) + ',  ' + NB('tan 45° = 1'), NB('sin 60° = ' + fr(rt('3'), '2')) + ',  ' + NB('cos 60° = ' + fr('1', '2')) + ',  ' + NB('tan 60° = ' + rt('3'))][v]; },
          t: ['그림의 변의 길이를 그대로 나누어 읽으면 된다. 30° 와 60° 는 같은 삼각형을 눕히고 세운 것이라 sin 과 cos 의 값이 서로 바뀐다.'] },
        { k: 'walk', h: '각과 한 변으로 다른 변 구하기', q: '∠C = 90° 인 직각삼각형 ABC 에서 빗변 AB 의 길이가 10 이고 ∠A = 30° 일 때, 변 BC 의 길이는?',
          f: ['ztri', { w: 166, h: 96, b: '?', c: '10', A: '30°', nm: ['A', 'B', 'C'], hl: 'bc' }],
          steps: [['변 BC 는 각 A 의 맞은편 변(높이)이고, 변 AB 는 빗변이다.', '아는 변과 구하는 변이 각 A 에서 볼 때 무엇인지부터 정한다.'], ['sin 30° = ' + fr('BC', '10'), '높이와 빗변이 나오는 비는 sin 이다.'], ['BC = 10 × sin 30° = 10 × ' + fr('1', '2') + ' = 5', 'sin 30° = ' + fr('1', '2') + ' 을 넣는다.']], a: '5' }
      ] },

    { id: 'prob', n: '경우의 수와 확률', s: '빠짐없이, 겹치지 않게 세기', ty: ['cases', 'prob1'], chk: ['Z1.cases', 'Z1.prob1'],
      gist: { f: Z1DICE(7), box: ['두 일을 이어서 모두 하면 경우의 수를 곱한다.', '둘 가운데 하나만 하면 경우의 수를 더한다.', '확률 = ' + fr('그 일이 일어나는 경우의 수', '일어날 수 있는 모든 경우의 수')], t: ['서로 다른 주사위 2개를 던지면 모든 경우는 6 × 6 = 36가지다. (1, 4) 와 (4, 1) 은 서로 다른 경우로 센다.'] },
      cards: [
        { k: 'hook', h: '윗옷 3벌과 바지 2벌',
          t0: ['윗옷이 3벌, 바지가 2벌 있다. 윗옷 하나와 바지 하나를 골라 입는 방법은 몇 가지일까?'],
          f: ['ztree', { a: ['티셔츠', '셔츠', '후드'], b: ['청바지', '반바지'], an: '윗옷', bn: '바지' }],
          t: ['윗옷 하나마다 바지를 2가지씩 고를 수 있다. 끝가지를 세면 6가지다. 곱셈으로는 ' + NB('3 × 2 = 6') + ' 이다.', '어떤 일이 일어날 수 있는 가짓수를 <b>경우의 수</b>라고 한다. 가지를 치는 그림으로 그리면 빠뜨리거나 두 번 세지 않는다.'] },
        { k: 'rule', h: '곱할 때와 더할 때',
          f: function (v) { return v ? ['zballs', { it: [['b', '김'], ['b', '김'], ['b', '김'], ['r', '라'], ['r', '라']], cap: '김밥 3종류, 라면 2종류 가운데 하나만' }] : ['ztree', { a: ['길 1', '길 2', '길 3'], b: ['길 가', '길 나'], an: '집 → 학교', bn: '학교 → 도서관' }]; },
          ctl: { k: 'tabs', o: ['이어서 둘 다', '둘 중 하나만'], v: 0 },
          cap: function (v) { return ['집에서 학교까지 3가지, 학교에서 도서관까지 2가지 길이 있다. 학교를 거쳐 도서관까지 가는 방법은 3 × 2 = 6가지', '김밥 또는 라면 가운데 하나만 고른다. 고를 수 있는 것은 3 + 2 = 5가지'][v]; },
          box: ['두 일을 이어서 모두 하면 <em>곱한다</em>.', '두 일 가운데 하나만 하면(동시에 일어나지 않으면) <em>더한다</em>.'] },
        { k: 'see', h: '주사위 2개는 36칸 표로 센다',
          f: Z1DICE(7),
          cap: '위 줄은 한 주사위의 눈, 왼쪽 줄은 다른 주사위의 눈, 칸의 수는 두 눈의 수의 합이다.',
          t: ['서로 다른 주사위 2개를 던지면 일어날 수 있는 경우는 모두 ' + NB('6 × 6 = 36') + '가지다.', '두 눈의 수의 합이 7 인 칸은 비스듬히 6칸이다. 합이 7 인 경우의 수는 6 이다.'] },
        { k: 'word', h: '확률: 전체 가운데 얼마만큼인가',
          t0: ['주머니에 빨간 공 3개, 파란 공 2개가 있다. 보지 않고 하나를 꺼낸다.'],
          f: ['zballs', { it: 'rrrbb', cap: '공 5개 가운데 빨간 공이 3개' }],
          box: ['확률 = ' + fr('그 일이 일어나는 경우의 수', '일어날 수 있는 모든 경우의 수')],
          t: ['어느 공이나 나올 가능성이 같으므로 빨간 공이 나올 확률은 ' + fr('3', '5') + ' 이다.', '어떤 일이 일어날 가능성을 수로 나타낸 것이 <b>확률</b>이다. 절대 일어나지 않으면 0, 반드시 일어나면 1 이고, 확률은 언제나 0 이상 1 이하다.'] },
        { k: 'walk', h: '주사위 2개의 확률', q: '서로 다른 주사위 2개를 동시에 던질 때, 나오는 두 눈의 수의 합이 5 일 확률은?',
          f: Z1DICE(5),
          steps: [['일어날 수 있는 모든 경우의 수는 6 × 6 = 36', '주사위 하나마다 6가지이고 두 개를 함께 던진다.'], ['합이 5 인 경우는 (1, 4), (2, 3), (3, 2), (4, 1) 의 4가지', '표에서 5 가 적힌 칸을 센다.'], ['확률은 ' + fr('4', '36') + ' = ' + fr('1', '9'), '그 일이 일어나는 경우의 수를 모든 경우의 수로 나눈다.']], a: fr('1', '9') },
        { k: 'trap', h: '(1, 4) 와 (4, 1) 은 다른 경우다',
          f: function () { return ['zgrid', { top: ['1', '2', '3', '4', '5', '6'], left: ['1', '2', '3', '4', '5', '6'], tl: '+', cw: 32, ch: 22, lw: 30, cell: function (r, c) { return String(r + c + 2); }, on: function (r, c) { return (r === 0 && c === 3) || (r === 3 && c === 0); } }]; },
          bad: '합이 5 가 되는 것은 1 과 4, 2 와 3 뿐이니까 2가지다.', good: '주사위가 서로 다르므로 "첫째 1, 둘째 4" 와 "첫째 4, 둘째 1" 은 표에서 다른 칸이다. (2, 3) 과 (3, 2) 도 마찬가지여서 모두 4가지다.' }
      ] },

    { id: 'stat', n: '평균과 분산', s: '가운데와 흩어진 정도', ty: ['mean', 'var'], chk: ['Z1.mean', 'Z1.var'],
      gist: { f: ['zbar', { v: [5, 3, 9, 7], mean: 6, dev: 1, max: 10 }], box: ['평균 = ' + fr('변량의 총합', '변량의 개수'), '편차 = (변량) − (평균).  편차의 합은 언제나 0 이다.', '분산은 편차를 제곱한 값의 평균이다.', '표준편차 = ' + rt('분산')], t: ['분산과 표준편차가 클수록 자료가 평균에서 멀리 흩어져 있다.'] },
      cards: [
        { k: 'hook', h: '평균은 같은데 느낌이 다르다',
          t0: ['두 사람이 게임을 4판씩 했다. 점수의 합은 둘 다 28점이다.'],
          f: function (v) { return ['zbar', { v: v ? [2, 7, 9, 10] : [6, 7, 7, 8], lab: ['1판', '2판', '3판', '4판'], mean: 7, max: 11, c: v ? ['r', 'r', 'r', 'r'] : ['b', 'b', 'b', 'b'] }]; },
          ctl: { k: 'tabs', o: ['가', '나'], v: 0 },
          cap: function (v) { return ['6, 7, 7, 8. 평균 7점. 매판 비슷하게 한다.', '2, 7, 9, 10. 평균 7점. 판마다 차이가 크다.'][v]; },
          t: ['자료를 모두 더해서 개수로 나눈 값이 <b>평균</b>이다. 둘 다 ' + NB('28 ÷ 4 = 7') + ' 이다.', '평균만 보면 두 사람이 같아 보인다. 얼마나 고른지, 들쭉날쭉한지를 나타내는 수가 따로 필요하다.'] },
        { k: 'see', h: '편차: 평균에서 얼마나 떨어져 있나',
          f: ['zbar', { v: [5, 3, 9, 7], lab: ['', '', '', ''], mean: 6, dev: 1, max: 10 }],
          cap: '자료 5, 3, 9, 7. 평균은 (5 + 3 + 9 + 7) ÷ 4 = 6 이다.',
          t: ['자료의 값 하나하나를 <b>변량</b>이라고 한다. 변량에서 평균을 뺀 값이 <b>편차</b>다. 평균보다 크면 양수, 작으면 음수다.', '높은 막대에서 덜어 낮은 막대에 채우면 모두 평균 높이가 된다. 그래서 편차를 모두 더하면 언제나 0 이다. ' + NB('−1 − 3 + 3 + 1 = 0')] },
        { k: 'rule', h: '분산과 표준편차',
          f: ['zgrid', { top: ['5', '3', '9', '7'], left: ['편차', '편차²'], tl: '변량', cw: 44, ch: 26, lw: 54, cell: function (r, c) { return r ? ['1', '9', '9', '1'][c] : ['−1', '−3', '3', '1'][c]; }, on: function (r) { return r === 1; } }],
          cap: '편차를 제곱하면 모두 0 이상이 되어 서로 지워지지 않는다.',
          box: ['분산은 편차를 제곱한 값의 평균이다.', NB('분산 = ' + fr('1 + 9 + 9 + 1', '4') + ' = 5'), NB('표준편차 = ' + rt('분산') + ' = ' + rt('5'))],
          t: ['편차를 그대로 평균 내면 0 이 되어 쓸모가 없다. 그래서 제곱한 다음 평균을 낸다. 이것이 <b>분산</b>이고, 분산의 양의 제곱근이 <b>표준편차</b>다.', '분산이 클수록 자료가 평균에서 멀리 흩어져 있다.'] },
        { k: 'walk', h: '분산 구하기', q: '자료 2, 4, 6, 8 의 분산은?',
          f: ['zbar', { v: [2, 4, 6, 8], mean: 5, dev: 1, max: 9 }],
          steps: [['평균은 ' + fr('2 + 4 + 6 + 8', '4') + ' = 5', '먼저 평균을 구한다.'], ['편차는 차례로 −3, −1, 1, 3', '변량에서 평균 5 를 뺀다. 더해서 0 인지 확인한다.'], ['편차의 제곱은 9, 1, 1, 9', '음수도 제곱하면 양수다.'], ['분산은 ' + fr('9 + 1 + 1 + 9', '4') + ' = 5', '편차의 제곱을 모두 더해 개수 4 로 나눈다.']], a: '5' }
      ] }
  ];
  /* ═══ 중학 수학: 도형 (2026-12-30 민우 "중학수학에 기하파트가 부실한 거 같아. 기하파트 내용을 더 채워." · "합동도 빼먹지 말고") ═══ */
  /* 점 이름은 교과서처럼 바로 선 글자로 쓴다. GU('△ABC 에서 [AB] = 5') 처럼 쓰면 대문자는 바로 세우고 [AB] 는 선분의 길이(위에 줄)로 바꾼다. */
  var GU = function (s) { return String(s).replace(/\[([A-Z]+)\]|([A-Z]+)/g, function (m, a, b) { return a ? '<span class="up">' + a + '</span>\u0304' : '<span class="up">' + b + '</span>'; }); };
  var CP = function (cx, cy, r, deg) { var t = deg * Math.PI / 180; return [Math.round((cx + r * Math.cos(t)) * 10) / 10, Math.round((cy - r * Math.sin(t)) * 10) / 10]; };
  var GX = function (base, more) { var o = {}, k; for (k in base) o[k] = base[k]; for (k in more) o[k] = more[k]; return ['zgeo', o]; };

  var Z1PARB = { h: 162, P: { A: [30, 50], B: [270, 50], C: [30, 115], D: [270, 115], E: [95, 20], F: [205, 145], P: [121.4, 50], Q: [178.6, 115] }, sg: [['AB', 'k'], ['CD', 'k'], ['EF', 'b']], par: [['AP', 1, 'g'], ['CQ', 1, 'g']], tx: [[282, 54, 'l'], [282, 119, 'm']] };
  var Z1PAR = function (v) { return GX(Z1PARB, { ang: v ? [['BPQ', 'a', 'r', 18], ['CQP', 'a', 'r', 18]] : [['BPQ', 'a', 'r', 18], ['DQF', 'a', 'r', 18]] }); };
  var Z1POLY = function (v) { var n = v + 4, nm = 'ABCDEF'.slice(0, n), P = {}, k, sg = []; for (k = 0; k < n; k++) P[nm.charAt(k)] = [Math.round(150 + 64 * Math.sin(2 * Math.PI * k / n)), Math.round(84 - 64 * Math.cos(2 * Math.PI * k / n))]; for (k = 2; k < n - 1; k++) sg.push(['A' + nm.charAt(k), 'b', 1]); return ['zgeo', { h: 164, P: P, poly: [[nm, 'k', 'y']], sg: sg, dot: 'A' }]; };
  var Z1CGB = { h: 146, P: { A: [65, 28], B: [30, 122], C: [125, 122], D: [215, 28], E: [180, 122], F: [275, 122] }, poly: [['ABC', 'k', 'y'], ['DEF', 'k', 'y']], nm: { A: 'n', B: 'sw', C: 'se', D: 'n', E: 'sw', F: 'se' } };
  var Z1CG = function (v) { return GX(Z1CGB, [{ tk: [['AB', 1], ['DE', 1], ['BC', 2], ['EF', 2], ['CA', 3], ['FD', 3]] }, { tk: [['AB', 1], ['DE', 1], ['BC', 2], ['EF', 2]], ang: [['ABC', '', 'b', 18], ['DEF', '', 'b', 18]] }, { tk: [['BC', 2], ['EF', 2]], ang: [['ABC', '', 'b', 18], ['DEF', '', 'b', 18], ['BCA', '', 'g', 18, 0, 2], ['EFD', '', 'g', 18, 0, 2]] }][v]); };
  var Z1RHB = { h: 142, P: { A: [45, 28], B: [45, 118], C: [125, 118], D: [180, 28], E: [180, 118], F: [260, 118] }, poly: [['ABC', 'k', 'y'], ['DEF', 'k', 'y']], rt: ['ABC', 'DEF'], nm: { A: 'n', B: 'sw', C: 'se', D: 'n', E: 'sw', F: 'se' } };
  var Z1RH = function (v) { return GX(Z1RHB, v ? { tk: [['CA', 1], ['FD', 1], ['BC', 2], ['EF', 2]] } : { tk: [['CA', 1], ['FD', 1]], ang: [['BCA', '', 'b', 18], ['EFD', '', 'b', 18]] }); };
  var Z1PGB = { h: 150, P: { A: [95, 35], B: [62, 125], C: [212, 125], D: [245, 35], O: [153.5, 80] }, poly: [['ABCD', 'k', 'y']], nm: { A: 'nw', B: 'sw', C: 'se', D: 'ne' } };
  var Z1PG = function (v) { return GX(Z1PGB, [{ tk: [['AB', 1], ['DC', 1], ['AD', 2], ['BC', 2]] }, { ang: [['DAB', '', 'r', 18], ['BCD', '', 'r', 18], ['ABC', '', 'b', 16, 0, 2], ['CDA', '', 'b', 16, 0, 2]] }, { sg: [['AC', 'b', 1], ['BD', 'r', 1]], tk: [['AO', 1, 'b'], ['OC', 1, 'b'], ['BO', 2, 'r'], ['OD', 2, 'r']], dot: 'O', nm: { A: 'nw', B: 'sw', C: 'se', D: 'ne', O: 'n' } }][v]); };
  var Z1QD = function (v) {
    return ['zgeo', [{ h: 150, P: { A: [80, 35], B: [80, 125], C: [220, 125], D: [220, 35], O: [150, 80] }, poly: [['ABCD', 'k', 'y']], rt: ['DAB', 'ABC', 'BCD', 'CDA'], sg: [['AC', 'b', 1], ['BD', 'b', 1]], tk: [['AO', 1, 'b'], ['OC', 1, 'b'], ['BO', 1, 'b'], ['OD', 1, 'b']], nm: { A: 'nw', B: 'sw', C: 'se', D: 'ne' } },
      { h: 160, P: { A: [150, 18], B: [78, 80], C: [150, 142], D: [222, 80], O: [150, 80] }, poly: [['ABCD', 'k', 'y']], sg: [['AC', 'b', 1], ['BD', 'b', 1]], rt: ['AOD'], tk: [['AB', 1], ['BC', 1], ['CD', 1], ['DA', 1]], nm: { A: 'n', B: 'w', C: 's', D: 'e' } },
      { h: 156, P: { A: [95, 22], B: [95, 132], C: [205, 132], D: [205, 22], O: [150, 77] }, poly: [['ABCD', 'k', 'y']], rt: ['DAB', 'ABC', 'BCD', 'CDA', 'AOD'], sg: [['AC', 'b', 1], ['BD', 'b', 1]], tk: [['AB', 1], ['BC', 1], ['CD', 1], ['DA', 1]], nm: { A: 'nw', B: 'sw', C: 'se', D: 'ne' } }][v]];
  };
  var Z1SCB = { h: 160, P: { A: [32, 79.4], B: [25, 135], C: [95, 135], D: [149, 23.8], E: [135, 135], F: [275, 135] }, poly: [['ABC', 'k', 'y'], ['DEF', 'k', 'y']], nm: { A: 'n', B: 'sw', C: 'se', D: 'n', E: 'sw', F: 'se' } };
  var Z1SC = function (v) { return GX(Z1SCB, [{ len: [['AB', '4', 'b'], ['BC', '5', 'b'], ['CA', '6', 'b'], ['DE', '8', 'r'], ['EF', '10', 'r'], ['FD', '12', 'r']] }, { len: [['AB', '4', 'b'], ['BC', '5', 'b'], ['DE', '8', 'r'], ['EF', '10', 'r']], ang: [['ABC', '', 'g', 16], ['DEF', '', 'g', 18]] }, { ang: [['ABC', '', 'g', 16], ['DEF', '', 'g', 18], ['BCA', '', 'a', 16, 0, 2], ['EFD', '', 'a', 18, 0, 2]] }][v]); };
  var Z1AR = function (v) {
    var n = v + 2, x0 = v ? 120 : 130, y1 = 125, c = 30, w = c * n, y0 = y1 - w, sg = [], k;
    for (k = 1; k < n; k++) { sg.push([[[x0 + c * k, y0], [x0 + c * k, y1]], 'k', 1]); sg.push([[[x0, y0 + c * k], [x0 + w, y0 + c * k]], 'k', 1]); }
    return ['zgeo', { h: 150, poly: [[[[40, 95], [70, 95], [70, 125], [40, 125]], 'k', 'a'], [[[x0, y0], [x0 + w, y0], [x0 + w, y1], [x0, y1]], 'k', 'y'], [[[x0, y1 - c], [x0 + c, y1 - c], [x0 + c, y1], [x0, y1]], 'k', 'a']], sg: sg, tx: [[55, 141, '1', { c: 'b', b: 1, z: 13 }], [x0 + w / 2, 141, String(n), { c: 'b', b: 1, z: 13 }]] }];
  };
  var Z1CH = function (v) {
    return ['zgeo', [{ h: 166, P: { O: [150, 82], A: [102.6, 122], B: [197.4, 122], M: [150, 122] }, ci: [['O', 62, 'k']], sg: [['AB', 'b', 0, 2.3], ['OM', 'r'], ['OA', 'y', 1], ['OB', 'y', 1]], rt: ['OMB'], tk: [['AM', 1], ['MB', 1]], dot: 'OM', nm: { A: 'sw', B: 'se', M: 's', O: 'n' } },
      { h: 166, P: { O: [100, 84], P: [250, 84], A: [116.7, 36.9], B: [116.7, 131.1] }, ci: [['O', 50, 'k']], sg: [['PA', 'b', 0, 2.3], ['PB', 'b', 0, 2.3], ['OA', 'r'], ['OB', 'r'], ['OP', 'y', 1]], rt: ['OAP', 'OBP'], tk: [['PA', 1], ['PB', 1]], dot: 'OP', nm: { A: 'n', B: 's', P: 'e', O: 'w' } }][v]];
  };
  var Z1INS = function (v) {
    var c = function (d) { return CP(150, 90, 68, d); };
    return ['zgeo', [{ h: 176, P: { O: [150, 90], A: c(220), B: c(320), P: c(100) }, ci: [['O', 68, 'k']], arc: [['O', 68, 'A', 'B', 'a', 4]], sg: [['PA', 'b'], ['PB', 'b'], ['OA', 'r'], ['OB', 'r']], ang: [['APB', '50°', 'b', 22, 40], ['AOB', '100°', 'r', 13, 30]], dot: 'O', nm: { A: 'sw', B: 'se', P: 'n' } },
      { h: 176, P: { O: [150, 90], A: c(220), B: c(320), P: c(110), Q: c(55) }, ci: [['O', 68, 'k']], arc: [['O', 68, 'A', 'B', 'a', 4]], sg: [['PA', 'b'], ['PB', 'b'], ['QA', 'g'], ['QB', 'g']], ang: [['APB', '50°', 'b', 22, 40], ['AQB', '50°', 'g', 22, 40]], nm: { A: 'sw', B: 'se', P: 'n', Q: 'ne' } },
      { h: 176, P: { O: [150, 90], A: c(180), B: c(0), P: c(115) }, ci: [['O', 68, 'k']], arc: [['O', 68, 'A', 'B', 'a', 4]], sg: [['AB', 'r'], ['PA', 'b'], ['PB', 'b']], rt: ['APB'], dot: 'O', nm: { A: 'w', B: 'e', P: 'n', O: 's' } }][v]];
  };
  var Z1NET = function (v) {
    return ['zgeo', [{ h: 172, poly: [[[[55, 58], [245, 58], [245, 118], [55, 118]], 'k', 'b']], ci: [[[150, 33], 22, 'k', 'y'], [[150, 143], 22, 'k', 'y']], sg: [[[[150, 33], [172, 33]], 'r', 1]], tx: [[150, 92, '2πr', { c: 'b', b: 1, z: 14 }], [252, 92, 'h', { c: 'g', b: 1, z: 14, a: 's' }], [162, 29, 'r', { c: 'r', b: 1, z: 12.5 }]] },
      { h: 190, P: { O: [130, 26], S: CP(130, 26, 90, 210), T: CP(130, 26, 90, 330) }, sec: [['O', 90, 'S', 'T', 'b', 'k']], ci: [[[130, 147], 30, 'k', 'y']], sg: [[[[130, 147], [160, 147]], 'r', 1]], tx: [[80, 46, 'l', { c: 'b', b: 1, z: 14 }], [130, 108, '2πr', { c: 'b', b: 1, z: 13 }], [146, 143, 'r', { c: 'r', b: 1, z: 12.5 }]] }][v]];
  };

  var Z1GEO = {};

  Z1GEO.ang = { id: 'ang', n: '각과 평행선', s: '같은 각을 찾는 눈', ty: ['angp', 'polya'], chk: ['Z1.angp', 'Z1.polya'],
    gist: { f: Z1PAR(1), box: ['맞꼭지각의 크기는 서로 같다.', '두 직선이 평행하면 동위각의 크기가 같고, 엇각의 크기도 같다.', '삼각형의 세 내각의 크기의 합: 180°', 'n각형의 내각의 크기의 합: ' + NB('180° × (n − 2)'), 'n각형의 외각의 크기의 합: 360°'], t: ['각을 구할 때는 평행선부터 찾아 크기가 같은 각을 표시한다.'] },
    cards: [
      { k: 'hook', h: '가위를 벌리면',
        t0: ['가위 손잡이를 벌리면 날도 똑같이 벌어진다. 두 직선이 한 점에서 만나면 마주 보는 각이 두 쌍 생긴다.'],
        f: ['zgeo', { h: 150, P: { A: [45, 28], B: [255, 122], C: [45, 122], D: [255, 28], O: [150, 75] }, sg: [['AB', 'k'], ['CD', 'k']], ang: [['AOC', 'a', 'r', 22], ['DOB', 'a', 'r', 22], ['AOD', 'b', 'b', 16], ['COB', 'b', 'b', 16]] }],
        t: ['이렇게 마주 보는 두 각을 <b>맞꼭지각</b>이라고 한다. 맞꼭지각의 크기는 서로 같다.', '∠a 와 ∠b 를 더하면 일직선이라 180° 다. 맞은편 각도 ∠b 와 더해서 180° 가 되어야 하므로 ∠a 와 크기가 같다.'] },
      { k: 'see', h: '평행선과 동위각, 엇각',
        f: Z1PAR, ctl: { k: 'tabs', o: ['동위각', '엇각'], v: 0 },
        cap: function (v) { return ['같은 쪽, 같은 자리에 있는 두 각이 <b>동위각</b>이다.', '서로 엇갈린 자리에 있는 두 각이 <b>엇각</b>이다.'][v]; },
        box: ['두 직선이 평행하면 동위각의 크기는 서로 같다.', '두 직선이 평행하면 엇각의 크기는 서로 같다.'],
        t: ['두 직선 l, m 이 평행하다는 것은 아무리 늘여도 만나지 않는다는 뜻이다. 그림에서는 같은 화살표로 표시한다.', '거꾸로 동위각이나 엇각의 크기가 같으면 두 직선은 평행하다.'] },
      { k: 'rule', h: '삼각형의 내각과 외각',
        f: ['zgeo', { h: 152, P: { A: [110, 28], B: [50, 128], C: [205, 128], D: [272, 128], E: [241, 68] }, poly: [['ABC', 'k', 'y']], sg: [['CD', 'k'], ['CE', 'g', 1]], ang: [['BAC', 'a', 'r', 16], ['ABC', 'b', 'b', 18], ['BCA', 'c', 'g', 16], ['ACE', 'a', 'r', 24], ['ECD', 'b', 'b', 24]], nm: { A: 'n', B: 'sw', C: 's', D: 'se', E: 'ne' } }],
        cap: GU('점 C 를 지나고 변 AB 에 평행한 직선 CE 를 그었다. 엇각 a 와 동위각 b 가 점 C 에 모인다.'),
        box: ['삼각형의 세 내각의 크기의 합은 180° 다.', '삼각형의 한 외각의 크기는 그와 이웃하지 않는 두 내각의 크기의 합과 같다.'],
        t: [GU('점 C 에 모인 세 각 a, b, c 가 일직선을 이루므로 a + b + c = 180° 다.'), GU('변 BC 를 늘인 선과 변 AC 가 이루는 ∠ACD 를 <b>외각</b>이라고 한다. ∠ACD = a + b 다.')] },
      { k: 'see', h: '다각형의 내각의 크기의 합',
        f: Z1POLY, ctl: { k: 'tabs', o: ['사각형', '오각형', '육각형'], v: 0 },
        cap: function (v) { return ['대각선 1개가 삼각형 2개로 나눈다. ' + NB('180° × 2 = 360°'), '대각선 2개가 삼각형 3개로 나눈다. ' + NB('180° × 3 = 540°'), '대각선 3개가 삼각형 4개로 나눈다. ' + NB('180° × 4 = 720°')][v]; },
        box: ['n각형의 내각의 크기의 합: ' + NB('180° × (n − 2)'), 'n각형의 외각의 크기의 합: 언제나 360°'],
        t: ['한 꼭짓점에서 대각선을 모두 그으면 n각형은 삼각형 (n − 2)개로 나뉜다.', '정n각형은 내각의 크기가 모두 같다. 정육각형의 한 내각의 크기는 ' + NB('720° ÷ 6 = 120°') + ' 다. 한 외각의 크기는 ' + NB('360° ÷ 6 = 60°') + ' 다.'] },
      { k: 'walk', h: '꺾인 선의 각 구하기', q: '두 직선 l, m 이 평행할 때, ∠x 의 크기는?',
        f: ['zgeo', { h: 166, P: { L: [30, 35], R: [270, 35], M: [30, 135], N: [270, 135], A: [95, 35], P: [154.6, 85], B: [68, 135], K: [40, 85] }, sg: [['LR', 'k'], ['MN', 'k'], ['AP', 'b', 0, 2.3], ['PB', 'b', 0, 2.3], ['KP', 'g', 1]], ang: [['RAP', '40°', 'r', 18, 36], ['NBP', '30°', 'r', 22, 42], ['APB', '', 'g', 15]], tx: [[282, 39, 'l'], [282, 139, 'm'], [124, 78, 'x', { c: 'g', b: 1, z: 14 }]] }],
        steps: [['꺾인 점을 지나고 l 에 평행한 직선을 긋는다.', '꺾인 곳에 평행선을 하나 그으면 엇각을 쓸 수 있다. 그림의 초록 점선이다.'], ['∠x 의 위쪽 부분은 40°', 'l 과 점선이 평행하므로 엇각의 크기가 같다.'], ['∠x 의 아래쪽 부분은 30°', '점선과 m 도 평행하다. 엇각의 크기가 같다.'], [NB('∠x = 40° + 30° = 70°'), '두 부분을 더한다.']], a: '70°',
        ask: ['평행선을 긋지 않고 푸는 방법은?', '꺾인 선 하나를 늘여 삼각형을 만든다. 삼각형의 외각은 이웃하지 않는 두 내각의 합이므로 마찬가지로 40° + 30° = 70° 가 나온다.'] },
      { k: 'trap', h: '엇각은 언제나 같다?',
        f: ['zgeo', { h: 164, P: { A: [30, 48], B: [270, 30], C: [30, 112], D: [270, 132], E: [100, 15], F: [200, 150], P: [119.5, 41.3], Q: [181.2, 124.6] }, sg: [['AB', 'k'], ['CD', 'k'], ['EF', 'b']], ang: [['BPQ', '58°', 'r', 18, 38], ['CQP', '49°', 'b', 18, 38]] }],
        cap: '두 직선이 평행하지 않다. 엇각의 크기가 서로 다르다.',
        bad: '엇각과 동위각은 언제나 크기가 같다.', good: '두 직선이 평행할 때만 같다. 평행하지 않아도 엇각, 동위각이라는 이름은 붙지만 크기는 다르다. 문제에 평행하다는 조건이 있는지부터 확인한다.' }
    ] };

  Z1GEO.cong = { id: 'cong', n: '삼각형의 합동', s: '포개면 꼭 맞는 두 삼각형', ty: ['congl', 'isos'], chk: ['Z1.congl', 'Z1.isos'],
    gist: { f: Z1CG(0), box: [GU('△ABC ≡ △DEF: 포개면 꼭 맞는다. 대응변의 길이와 대응각의 크기가 각각 같다.'), GU('합동 조건: 세 변 (SSS),<br>두 변과 그 끼인각 (SAS),<br>한 변과 그 양 끝 각 (ASA)'), '이등변삼각형의 두 밑각의 크기는 같다.'], t: [GU('직각삼각형은 빗변과 한 예각 (RHA), 빗변과 다른 한 변 (RHS)이 같아도 합동이다.')] },
    cards: [
      { k: 'hook', h: '포개면 꼭 맞는다',
        t0: ['색종이 두 장을 겹쳐 놓고 한 번에 오리면 똑같은 삼각형 두 개가 나온다. 돌리거나 뒤집어서 포개면 꼭 맞는다.'],
        f: Z1CG(0),
        t: [GU('모양과 크기가 같아서 포개면 완전히 겹치는 두 도형을 서로 <b>합동</b>이라고 한다. 기호로 △ABC ≡ △DEF 와 같이 쓴다.'), GU('포갰을 때 겹치는 꼭짓점, 변, 각을 서로 <b>대응</b>한다고 한다. 기호를 쓸 때는 대응하는 꼭짓점의 순서를 맞춘다. 여기서는 A 와 D, B 와 E, C 와 F 가 대응한다.')] },
      { k: 'rule', h: '합동인 도형의 성질',
        f: GX(Z1CGB, { len: [['AB', '5', 'b'], ['DE', '?', 'r']], ang: [['BCA', '40°', 'g', 18, 36], ['EFD', '?', 'r', 18, 34]] }),
        cap: GU('△ABC ≡ △DEF'),
        box: ['합동인 두 도형에서 대응변의 길이는 서로 같다.', '합동인 두 도형에서 대응각의 크기는 서로 같다.'],
        ex: [GU('△ABC ≡ △DEF 이고 [AB] = 5, ∠C = 40° 일 때'), GU('변 DE 는 변 AB 의 대응변이다. [DE] = 5'), GU('∠F 는 ∠C 의 대응각이다. ∠F = 40°')],
        t: [GU('[AB] 는 선분 AB 의 길이를 나타낸다. 글자 위에 줄을 그어 쓴다.')] },
      { k: 'see', h: '삼각형의 합동 조건',
        f: Z1CG, ctl: { k: 'tabs', o: ['세 변', '두 변과 끼인각', '한 변과 양 끝 각'], v: 0 },
        cap: function (v) { return [GU('대응하는 세 변의 길이가 각각 같다. <b>SSS 합동</b>'), GU('대응하는 두 변의 길이가 각각 같고, 그 끼인각의 크기가 같다. <b>SAS 합동</b>'), GU('대응하는 한 변의 길이가 같고, 그 양 끝 각의 크기가 각각 같다. <b>ASA 합동</b>')][v]; },
        rows: [[GU('SSS'), '세 변'], [GU('SAS'), '두 변과 그 끼인각'], [GU('ASA'), '한 변과 그 양 끝 각']], rh: ['이름', '같아야 하는 것'],
        t: [GU('S 는 변(<span class="tx">side</span>), A 는 각(<span class="tx">angle</span>)의 첫 글자다. 셋 가운데 하나만 맞으면 두 삼각형은 합동이다.'), '이 세 가지 가운데 하나가 정해지면 삼각형의 모양과 크기가 하나로 정해지기 때문이다. 같은 길이, 같은 각을 그림에 같은 표시로 적어 두면 조건이 눈에 보인다.'] },
      { k: 'walk', h: '합동을 찾아 길이 구하기', q: GU('두 선분 AD, BC 가 점 O 에서 만난다. [OA] = [OD], [OB] = [OC] 이고 [AB] = 7 일 때, [CD] 의 길이는?'),
        f: ['zgeo', { h: 160, P: { A: [60, 32], B: [60, 128], C: [240, 32], D: [240, 128], O: [150, 80] }, sg: [['AD', 'k'], ['BC', 'k'], ['AB', 'b', 0, 2.4], ['CD', 'r', 0, 2.4]], tk: [['OA', 1], ['OD', 1], ['OB', 2], ['OC', 2]], ang: [['AOB', '', 'a', 16], ['COD', '', 'a', 16]], len: [['AB', '7', 'b', 1], ['CD', '?', 'r', -1]], dot: 'O', nm: { A: 'nw', B: 'sw', C: 'ne', D: 'se', O: 'n' } }],
        steps: [[GU('△OAB 와 △ODC 를 견준다.'), GU('길이를 아는 변 AB 와 구하려는 변 CD 가 들어 있는 두 삼각형을 고른다.')], [GU('[OA] = [OD], [OB] = [OC]'), '문제에서 준 조건이다.'], [GU('∠AOB = ∠DOC'), '맞꼭지각이라 크기가 같다.'], [GU('△OAB ≡ △ODC (SAS 합동)'), '두 변의 길이가 각각 같고 그 끼인각의 크기가 같다.'], [GU('[CD] = [AB] = 7'), '합동인 두 삼각형의 대응변의 길이는 같다.']], a: '7',
        ask: [GU('∠A 와 크기가 같은 각은?'), GU('대응각인 ∠D 다. 엇각의 크기가 같으므로 두 선분 AB, CD 가 평행하다는 것도 알 수 있다.')] },
      { k: 'rule', h: '이등변삼각형',
        f: ['zgeo', { h: 156, P: { A: [150, 22], B: [92, 132], C: [208, 132], D: [150, 132] }, poly: [['ABC', 'k', 'y']], sg: [['AD', 'r', 1]], tk: [['AB', 1], ['AC', 1], ['BD', 2, 'b'], ['DC', 2, 'b']], ang: [['ABC', '', 'b', 18], ['BCA', '', 'b', 18]], rt: ['ADC'], nm: { A: 'n', B: 'sw', C: 'se', D: 's' } }],
        box: ['이등변삼각형의 두 밑각의 크기는 같다.', '이등변삼각형의 꼭지각의 이등분선은 밑변을 수직이등분한다.'],
        ex: ['꼭지각의 크기가 40° 인 이등변삼각형의 한 밑각의 크기', NB('(180° − 40°) ÷ 2 = 70°')],
        t: ['두 변의 길이가 같은 삼각형이 <b>이등변삼각형</b>이다. 길이가 같은 두 변이 만드는 각이 꼭지각, 나머지 두 각이 밑각이다.', GU('꼭지각의 이등분선 AD 를 그으면 △ABD ≡ △ACD (SAS 합동)이다. 그래서 ∠B = ∠C 이고, [BD] = [CD], AD ⊥ BC 다.')] },
      { k: 'see', h: '직각삼각형의 합동 조건',
        f: Z1RH, ctl: { k: 'tabs', o: ['빗변과 한 예각', '빗변과 다른 한 변'], v: 0 },
        cap: function (v) { return [GU('빗변의 길이와 한 예각의 크기가 각각 같다. <b>RHA 합동</b>'), GU('빗변의 길이와 다른 한 변의 길이가 각각 같다. <b>RHS 합동</b>')][v]; },
        t: [GU('R 는 직각(<span class="tx">right angle</span>), H 는 빗변(<span class="tx">hypotenuse</span>)의 첫 글자다. 두 삼각형이 모두 직각삼각형일 때만 쓴다.'), GU('각의 이등분선 위의 한 점에서 그 각의 두 변까지의 거리가 같다는 것도 RHA 합동으로 설명된다.')] },
      { k: 'trap', h: '세 각이 같으면 합동?',
        f: ['zgeo', { h: 146, P: { A: [60, 75], B: [35, 125], C: [105, 125], D: [190, 25], E: [140, 125], F: [280, 125] }, poly: [['ABC', 'k', 'y'], ['DEF', 'k', 'y']], ang: [['ABC', '', 'b', 14], ['DEF', '', 'b', 16], ['BCA', '', 'g', 14, 0, 2], ['EFD', '', 'g', 16, 0, 2], ['CAB', '', 'r', 12], ['FDE', '', 'r', 14]] }],
        bad: '세 각의 크기가 각각 같은 두 삼각형은 합동이다.', good: '세 각이 같아도 크기는 다를 수 있다. 모양만 같고 크기가 다르면 합동이 아니다. 이런 관계는 닮음이라고 하며 뒤의 「도형의 닮음」 주제에서 배운다. 합동이 되려면 변의 길이가 적어도 하나는 같아야 한다.' }
    ] };

  Z1GEO.tq = { id: 'tq', n: '삼각형과 사각형의 성질', s: '외심, 내심, 평행사변형', ty: ['pgram'], chk: ['Z1.pgram'],
    gist: { f: Z1PG(2), box: ['외심: 세 변의 수직이등분선의 교점. 세 꼭짓점까지의 거리가 같다.', '내심: 세 내각의 이등분선의 교점. 세 변까지의 거리가 같다.', '평행사변형: 대변의 길이가 같고, 대각의 크기가 같고, 두 대각선이 서로 다른 것을 이등분한다.'], t: ['직사각형은 두 대각선의 길이가 같고, 마름모는 두 대각선이 수직으로 만난다.'] },
    cards: [
      { k: 'see', h: '삼각형의 외심',
        t0: ['세 마을에서 똑같은 거리에 있는 곳에 우물을 파려고 한다. 그런 곳은 딱 한 군데다.'],
        f: ['zgeo', { h: 200, P: { A: [130, 25], B: [70, 135], C: [230, 135], O: [150, 107.3], M: [150, 135] }, ci: [['O', 84.7, 'y']], poly: [['ABC', 'k', 'n']], sg: [['OA', 'r', 1], ['OB', 'r', 1], ['OC', 'r', 1], ['OM', 'g']], rt: ['OMC'], tk: [['BM', 2, 'g'], ['MC', 2, 'g']], dot: 'O', nm: { A: 'n', B: 'sw', C: 'se', O: 'ne' } }],
        box: ['삼각형의 세 변의 수직이등분선은 한 점에서 만난다. 이 점이 <b>외심</b>이다.', '외심에서 세 꼭짓점에 이르는 거리는 같다.'],
        t: [GU('외심 O 를 중심으로 하고 세 꼭짓점을 모두 지나는 원을 그릴 수 있다. 이 원이 <b>외접원</b>이다. [OA] = [OB] = [OC] 가 외접원의 반지름의 길이다.'), '직각삼각형의 외심은 빗변의 중점이다.'] },
      { k: 'see', h: '삼각형의 내심',
        f: ['zgeo', { h: 156, P: { A: [120, 25], B: [50, 135], C: [250, 135], I: [130, 91.1], H: [130, 135] }, ci: [['I', 43.9, 'y']], poly: [['ABC', 'k', 'n']], sg: [['IA', 'g', 1], ['IB', 'g', 1], ['IC', 'g', 1], ['IH', 'r']], rt: ['IHC'], ang: [['ABI', '', 'b', 24], ['IBC', '', 'b', 28]], dot: 'I', nm: { A: 'n', B: 'sw', C: 'se', I: 'ne' } }],
        box: ['삼각형의 세 내각의 이등분선은 한 점에서 만난다. 이 점이 <b>내심</b>이다.', '내심에서 세 변에 이르는 거리는 같다.'],
        t: [GU('내심 I 를 중심으로 하고 세 변에 모두 접하는 원을 그릴 수 있다. 이 원이 <b>내접원</b>이다.'), '외심은 꼭짓점까지의 거리가 같고, 내심은 변까지의 거리가 같다. 정삼각형은 외심과 내심이 같은 점이다.'] },
      { k: 'see', h: '평행사변형의 성질',
        f: Z1PG, ctl: { k: 'tabs', o: ['대변', '대각', '대각선'], v: 0 },
        cap: function (v) { return [GU('마주 보는 변의 길이가 같다. [AB] = [DC], [AD] = [BC]'), GU('마주 보는 각의 크기가 같다. ∠A = ∠C, ∠B = ∠D'), GU('두 대각선이 서로 다른 것을 이등분한다. [OA] = [OC], [OB] = [OD]')][v]; },
        box: ['두 쌍의 대변의 길이가 각각 같다.', '두 쌍의 대각의 크기가 각각 같다.', '두 대각선이 서로 다른 것을 이등분한다.'],
        t: ['두 쌍의 대변이 각각 평행한 사각형이 <b>평행사변형</b>이다.', '이웃한 두 각의 크기의 합은 180° 다. 평행선에서 엇각과 동위각을 쓰면 알 수 있다.'] },
      { k: 'see', h: '여러 가지 사각형',
        f: Z1QD, ctl: { k: 'tabs', o: ['직사각형', '마름모', '정사각형'], v: 0 },
        cap: function (v) { return ['네 각이 모두 직각이다. 두 대각선의 길이가 같다.', '네 변의 길이가 모두 같다. 두 대각선이 수직으로 만난다.', '네 각이 모두 직각이고 네 변의 길이가 모두 같다.'][v]; },
        rows: [['직사각형', '길이가 같다'], ['마름모', '수직으로 만난다'], ['정사각형', '길이가 같고 수직으로 만난다']], rh: ['사각형', '두 대각선'],
        t: ['셋 다 평행사변형이다. 그래서 평행사변형의 성질을 모두 가진다. 두 대각선은 언제나 서로 다른 것을 이등분한다.', '정사각형은 직사각형이면서 마름모다.'] },
      { k: 'walk', h: '평행사변형에서 각과 길이', q: GU('평행사변형 ABCD 에서 ∠A = 110° 이고, 두 대각선의 교점 O 에 대하여 [AC] = 12 이다. ∠B 의 크기와 [OA] 의 길이는?'),
        f: GX(Z1PGB, { sg: [['AC', 'b', 1], ['BD', 'y', 1]], ang: [['DAB', '110°', 'r', 16, 46]], dot: 'O', nm: { A: 'nw', B: 'sw', C: 'se', D: 'ne', O: 'n' } }),
        steps: [[GU('∠A + ∠B = 180°'), GU('변 AD 와 변 BC 가 평행하므로 이웃한 두 각의 크기의 합은 180° 다.')], [GU('∠B = 180° − 110° = 70°'), '빼서 구한다.'], [GU('[OA] = [OC]'), '평행사변형의 두 대각선은 서로 다른 것을 이등분한다.'], [GU('[OA] = 12 ÷ 2 = 6'), GU('대각선 AC 의 절반이다.')]], a: GU('∠B = 70°, [OA] = 6'),
        ask: [GU('∠C 의 크기는?'), GU('∠A 의 대각이므로 110° 다.')] }
    ] };

  Z1GEO.simi = { id: 'simi', n: '도형의 닮음', s: '모양은 같고 크기만 다르다', ty: ['simr', 'midl', 'simar'], chk: ['Z1.simr', 'Z1.midl', 'Z1.simar'],
    gist: { f: Z1SC(0), box: [GU('△ABC ∽ △DEF: 대응변의 길이의 비가 모두 같고, 대응각의 크기가 각각 같다.'), GU('닮음 조건: 세 쌍의 변의 길이의 비 (SSS),<br>두 쌍의 변의 길이의 비와 그 끼인각 (SAS),<br>두 쌍의 각 (AA)'), '닮음비가 m : n 이면 넓이의 비는 ' + NB(sq('m') + ' : ' + sq('n')) + ', 부피의 비는 ' + NB(pw('m', '3') + ' : ' + pw('n', '3'))], t: ['대응변의 길이의 비가 닮음비다.'] },
    cards: [
      { k: 'hook', h: '사진을 키우면',
        t0: ['휴대폰 사진을 두 손가락으로 벌려 키우면 모양은 그대로이고 크기만 커진다.'],
        f: ['zgeo', { h: 150, P: { A: [35, 125], B: [95, 125], C: [95, 80], D: [135, 125], E: [255, 125], F: [255, 35] }, poly: [['ABC', 'k', 'y'], ['DEF', 'k', 'y']], rt: ['ABC', 'DEF'], len: [['AB', '4', 'b'], ['BC', '3', 'b'], ['CA', '5', 'b'], ['DE', '8', 'r'], ['EF', '6', 'r'], ['FD', '10', 'r']], nm: { A: 'sw', C: 'n', D: 'sw', F: 'n' } }],
        t: [GU('한 도형을 일정한 비율로 확대하거나 축소한 것이 다른 도형과 합동일 때, 두 도형은 서로 <b>닮음</b>인 관계에 있다고 한다. 기호로 △ABC ∽ △DEF 와 같이 쓴다.'), '대응변의 길이의 비는 모두 같다. ' + NB('4 : 8 = 3 : 6 = 5 : 10 = 1 : 2') + ' 다. 이 비가 <b>닮음비</b>다. 대응각의 크기는 각각 같다.'] },
      { k: 'see', h: '삼각형의 닮음 조건',
        f: Z1SC, ctl: { k: 'tabs', o: ['세 쌍의 변', '두 쌍의 변과 끼인각', '두 쌍의 각'], v: 0 },
        cap: function (v) { return [GU('세 쌍의 대응변의 길이의 비가 같다. 4 : 8 = 5 : 10 = 6 : 12. <b>SSS 닮음</b>'), GU('두 쌍의 대응변의 길이의 비가 같고, 그 끼인각의 크기가 같다. <b>SAS 닮음</b>'), GU('두 쌍의 대응각의 크기가 각각 같다. <b>AA 닮음</b>')][v]; },
        rows: [[GU('SSS 닮음'), '세 쌍의 변의 길이의 비'], [GU('SAS 닮음'), '두 쌍의 변의 길이의 비와 그 끼인각'], [GU('AA 닮음'), '두 쌍의 각']], rh: ['이름', '같아야 하는 것'],
        t: ['합동 조건에서 “길이가 같다” 를 “길이의 비가 같다” 로 바꾼 것이다.', GU('각은 두 쌍만 같으면 나머지 한 쌍도 저절로 같아진다. 그래서 AA 닮음이 가장 자주 쓰인다.')] },
      { k: 'walk', h: '그림자로 높이 재기', q: '길이가 1미터인 막대의 그림자가 2미터일 때, 같은 시각에 그림자가 12미터인 나무의 높이는?',
        f: ['zgeo', { h: 150, P: { A: [20, 130], B: [50, 130], C: [50, 115], D: [85, 130], E: [265, 130], F: [265, 40] }, poly: [['ABC', 'k', 'y'], ['DEF', 'k', 'y']], rt: ['ABC', 'DEF'], sg: [['BC', 'r', 0, 2.6], ['EF', 'r', 0, 2.6]], len: [['AB', '2', 'b'], ['BC', '1', 'r'], ['DE', '12', 'b'], ['EF', '?', 'r']], ang: [['BAC', '', 'a', 16], ['EDF', '', 'a', 20]], tx: [[50, 107, '막대', { z: 11.5 }], [258, 32, '나무', { z: 11.5 }]] }],
        steps: [[GU('두 직각삼각형은 닮음이다. (AA 닮음)'), '햇빛이 비스듬히 내리는 각이 같고, 막대와 나무가 모두 땅과 직각으로 서 있다.'], [NB('2 : 12 = 1 : x'), '대응변의 길이의 비가 같다. 그림자끼리, 높이끼리 견준다.'], [NB('x = 6'), '그림자가 6배이므로 높이도 6배다.']], a: '6미터',
        ask: ['두 삼각형의 닮음비는?', '그림자의 길이의 비 2 : 12, 곧 1 : 6 이다.'] },
      { k: 'rule', h: '평행선과 선분의 길이의 비',
        f: ['zgeo', { h: 160, P: { A: [150, 20], B: [70, 140], C: [250, 140], D: [102, 92], E: [198, 92] }, poly: [['ABC', 'k', 'y']], sg: [['DE', 'r', 0, 2.3]], par: [['DE', 1, 'g'], ['BC', 1, 'g']], ang: [['ADE', '', 'b', 14], ['ABC', '', 'b', 14]], nm: { A: 'n', B: 'sw', C: 'se', D: 'nw', E: 'ne' } }],
        box: [GU('△ABC 에서 변 BC 에 평행한 직선이 두 변 AB, AC 와 만나는 점을 각각 D, E 라 하면'), GU('[AD] : [AB] = [AE] : [AC] = [DE] : [BC]')],
        t: [GU('△ADE 와 △ABC 는 AA 닮음이다. ∠A 는 공통이고, 평행선의 동위각이라 ∠ADE = ∠ABC 이기 때문이다.'), GU('D, E 가 두 변의 중점이면 닮음비가 1 : 2 다. 그래서 삼각형의 두 변의 중점을 이은 선분은 나머지 변과 평행하고, 길이는 그 절반이다.')] },
      { k: 'see', h: '넓이의 비와 부피의 비',
        f: Z1AR, ctl: { k: 'tabs', o: ['1 : 2', '1 : 3'], v: 0 },
        cap: function (v) { return ['한 변의 길이가 2배가 되면 작은 정사각형이 4개 들어간다. 넓이는 4배다.', '한 변의 길이가 3배가 되면 작은 정사각형이 9개 들어간다. 넓이는 9배다.'][v]; },
        box: ['닮음비가 m : n 인 두 평면도형의 넓이의 비:  ' + NB(sq('m') + ' : ' + sq('n')), '닮음비가 m : n 인 두 입체도형의 부피의 비:  ' + NB(pw('m', '3') + ' : ' + pw('n', '3'))],
        t: ['넓이는 가로와 세로가 함께 늘어나므로 비를 두 번 곱한다. 부피는 높이까지 늘어나므로 세 번 곱한다.', '둘레의 길이의 비는 닮음비와 같은 m : n 이다.'] },
      { k: 'trap', h: '지름이 2배면 양도 2배?',
        f: ['zgeo', { h: 150, ci: [[[75, 92], 30, 'k', 'a'], [[205, 74], 60, 'k', 'a']], sg: [[[[45, 92], [105, 92]], 'r', 1], [[[145, 74], [265, 74]], 'r', 1]], tx: [[75, 86, '1', { c: 'r', b: 1, z: 13 }], [205, 68, '2', { c: 'r', b: 1, z: 13 }]] }],
        bad: '지름이 2배인 피자는 양도 2배다.', good: '닮음비가 1 : 2 이면 넓이의 비는 ' + NB(sq('1') + ' : ' + sq('2') + ' = 1 : 4') + ' 다. 지름이 2배인 피자는 4배 크다. 길이의 비와 넓이의 비를 섞지 않는다.' }
    ] };

  Z1GEO.circ = { id: 'circ', n: '원과 부채꼴, 원주각', s: '원에서 길이와 각', ty: ['sect', 'tang', 'circa'], chk: ['Z1.sect', 'Z1.tang', 'Z1.circa'],
    gist: { f: Z1INS(0), box: ['반지름의 길이가 r 인 원: 둘레의 길이 ' + NB('2πr') + ', 넓이 ' + NB('π' + sq('r')), '부채꼴의 호의 길이와 넓이는 중심각의 크기에 정비례한다.', '원의 접선은 접점을 지나는 반지름과 수직이다.', '한 호에 대한 원주각의 크기는 중심각의 크기의 ' + NB(fr('1', '2')) + ' 이다.'], t: ['원 문제에서는 반지름을 그어 이등변삼각형이나 직각삼각형을 찾는다.'] },
    cards: [
      { k: 'hook', h: '피자 한 조각',
        t0: ['피자를 가운데에서 똑같은 각으로 8조각 내면 한 조각의 가장자리 길이도, 넓이도 전체의 8분의 1 이다.'],
        f: ['zgeo', { h: 170, P: { O: [150, 86], S: CP(150, 86, 64, 45), T: CP(150, 86, 64, 90), A: CP(150, 86, 64, 0), B: CP(150, 86, 64, 180), C: CP(150, 86, 64, 135), D: CP(150, 86, 64, 315), E: CP(150, 86, 64, 225), G: CP(150, 86, 64, 270), U: CP(150, 86, 64, 200), V: CP(150, 86, 64, 250) }, sec: [['O', 64, 'S', 'T', 'a', 'k']], ci: [['O', 64, 'k']], sg: [['AB', 'y'], ['CD', 'y'], ['SE', 'y'], ['TG', 'y']], arc: [['O', 64, 'S', 'T', 'r', 3.4]], ang: [['SOT', '', 'b', 20]], tx: [[CP(150, 86, 80, 67)[0], CP(150, 86, 80, 67)[1] + 4, '호', { c: 'r' }], [222, 34, '부채꼴', { c: 'a', a: 's' }]], dot: 'O' }],
        cap: '색칠한 조각이 부채꼴, 빨간 가장자리가 호다. 파란 표시가 중심각 45° 다.',
        t: ['원 위의 두 점 사이의 부분이 <b>호</b>, 두 반지름과 호로 둘러싸인 도형이 <b>부채꼴</b>, 두 반지름이 이루는 각이 <b>중심각</b>이다. 원 위의 두 점을 이은 선분은 <b>현</b>이라고 한다.', '한 원에서 부채꼴의 호의 길이와 넓이는 중심각의 크기에 정비례한다. 중심각이 2배가 되면 호의 길이도, 넓이도 2배가 된다.'] },
      { k: 'rule', h: '부채꼴의 호의 길이와 넓이',
        f: ['zgeo', { h: 150, P: { O: [105, 130], A: [200, 130], B: CP(105, 130, 95, 60) }, sec: [['O', 95, 'A', 'B', 'a', 'k']], arc: [['O', 95, 'A', 'B', 'r', 3.4]], ang: [['AOB', 'x°', 'b', 22, 40]], len: [['OA', 'r', 'b']], tx: [[204, 82, '호', { c: 'r', a: 's' }]], dot: 'O' }],
        box: ['반지름의 길이가 r 인 원의 둘레의 길이: ' + NB('2πr') + ',  넓이: ' + NB('π' + sq('r')), '중심각의 크기가 x° 인 부채꼴의 호의 길이: ' + NB('2πr × ' + fr('x', '360')), '부채꼴의 넓이: ' + NB('π' + sq('r') + ' × ' + fr('x', '360'))],
        ex: ['반지름의 길이가 6, 중심각의 크기가 60° 인 부채꼴', '호의 길이: ' + NB('2π × 6 × ' + fr('60', '360') + ' = 2π'), '넓이: ' + NB('π × 36 × ' + fr('60', '360') + ' = 6π')],
        t: ['π 는 원의 지름에 대한 둘레의 비율(원주율)이다. 약 3.14 이고, 계산할 때는 π 를 문자처럼 그대로 둔다.', '부채꼴은 원을 중심각만큼만 잘라 낸 것이다. 그래서 원의 둘레와 넓이에 ' + NB(fr('x', '360')) + ' 를 곱한다.'] },
      { k: 'see', h: '현과 접선',
        f: Z1CH, ctl: { k: 'tabs', o: ['현', '접선'], v: 0 },
        cap: function (v) { return [GU('원의 중심 O 에서 현 AB 에 내린 수선은 그 현을 이등분한다. [AM] = [BM]'), GU('원 밖의 점 P 에서 그은 두 접선의 길이는 같다. [PA] = [PB]')][v]; },
        box: ['원의 중심에서 현에 내린 수선은 그 현을 이등분한다.', '원의 접선은 그 접점을 지나는 반지름과 수직이다.', '원 밖의 한 점에서 그 원에 그은 두 접선의 길이는 같다.'],
        t: ['원과 한 점에서만 만나는 직선이 <b>접선</b>, 만나는 점이 <b>접점</b>이다.', '두 그림 모두 반지름이 한 변인 직각삼각형이 생긴다. 그래서 피타고라스 정리와 함께 쓰인다.'] },
      { k: 'see', h: '원주각과 중심각',
        f: Z1INS, ctl: { k: 'tabs', o: ['중심각의 절반', '모두 같다', '반원'], v: 0 },
        cap: function (v) { return [GU('호 AB 에 대한 중심각 ∠AOB = 100°, 원주각 ∠APB = 50°'), GU('같은 호 AB 에 대한 원주각이다. ∠APB = ∠AQB = 50°'), GU('AB 가 지름이면 ∠APB = 90°')][v]; },
        box: ['한 호에 대한 원주각의 크기는 그 호에 대한 중심각의 크기의 ' + NB(fr('1', '2')) + ' 이다.', '한 호에 대한 원주각의 크기는 모두 같다.', '반원에 대한 원주각의 크기는 90° 다.'],
        t: [GU('원 위의 한 점 P 에서 호 AB 의 양 끝을 바라본 각 ∠APB 가 호 AB 에 대한 <b>원주각</b>이다.'), '반원에 대한 중심각은 180° 이므로 그 절반인 90° 가 원주각이다.'] },
      { k: 'walk', h: '원주각에서 다른 각으로', q: GU('원 O 에서 호 AB 에 대한 원주각 ∠APB = 35° 일 때, ∠OAB 의 크기는?'),
        f: ['zgeo', { h: 176, P: { O: [150, 90], A: CP(150, 90, 68, 215), B: CP(150, 90, 68, 285), P: CP(150, 90, 68, 60) }, ci: [['O', 68, 'k']], sg: [['PA', 'b'], ['PB', 'b'], ['OA', 'r'], ['OB', 'r'], ['AB', 'k']], ang: [['APB', '35°', 'b', 17, 31], ['OAB', '?', 'g', 16, 32]], dot: 'O', nm: { A: 'sw', B: 's', P: 'ne', O: 'n' } }],
        steps: [[GU('∠AOB = 2 × 35° = 70°'), '중심각의 크기는 원주각의 크기의 2배다.'], [GU('[OA] = [OB]'), GU('둘 다 반지름이다. △OAB 는 이등변삼각형이다.')], [GU('∠OAB = (180° − 70°) ÷ 2 = 55°'), '이등변삼각형의 두 밑각의 크기는 같다.']], a: '55°',
        ask: ['원 문제에서 반지름을 긋는 까닭은?', '반지름은 길이가 모두 같아서 이등변삼각형이 생긴다. 같은 각을 찾기 쉬워진다.'] },
      { k: 'trap', h: '중심각이 2배면 현도 2배?',
        f: ['zgeo', { h: 170, P: { O: [150, 86], A: CP(150, 86, 64, 60), B: CP(150, 86, 64, 120), C: CP(150, 86, 64, 210), D: CP(150, 86, 64, 330) }, ci: [['O', 64, 'k']], sg: [['OA', 'y'], ['OB', 'y'], ['OC', 'y'], ['OD', 'y'], ['AB', 'b', 0, 2.4], ['CD', 'r', 0, 2.4]], ang: [['AOB', '60°', 'b', 15, 32], ['COD', '120°', 'r', 10, 20]], dot: 'O' }],
        cap: '반지름의 길이가 1 일 때 파란 현의 길이는 1, 빨간 현의 길이는 ' + rt('3') + ' 이다.',
        bad: '중심각의 크기가 2배이면 현의 길이도 2배다.', good: '중심각에 정비례하는 것은 호의 길이와 부채꼴의 넓이뿐이다. 현의 길이는 정비례하지 않는다. 60° 일 때 1 이던 현이 120° 일 때 2 가 아니라 ' + rt('3') + ' 이다.' }
    ] };

  Z1GEO.solid = { id: 'solid', n: '입체도형의 겉넓이와 부피', s: '기둥, 뿔, 구', ty: ['solid'], chk: ['Z1.solid'],
    gist: { f: ['zsol', { h: 150, it: [{ k: 'cone', x: 60, r: 36, h: 92, c: 'a' }, { k: 'sph', x: 150, r: 40, c: 'g' }, { k: 'cyl', x: 240, r: 36, h: 80, c: 'b' }] }], box: ['기둥의 부피 = (밑넓이) × (높이)', '뿔의 부피 = ' + NB(fr('1', '3')) + ' × (밑넓이) × (높이)', '구의 겉넓이: ' + NB('4π' + sq('r')) + ',  구의 부피: ' + NB(fr('4', '3') + 'π' + pw('r', '3'))], t: ['겉넓이는 전개도를 그려서 각 면의 넓이를 더한다.'] },
    cards: [
      { k: 'hook', h: '고깔 컵으로 세 번',
        t0: ['밑면의 크기와 높이가 같은 원기둥 컵과 고깔 컵이 있다. 고깔 컵에 물을 가득 담아 세 번 부으면 원기둥 컵이 꼭 찬다.'],
        f: ['zsol', { h: 156, it: [{ k: 'cone', x: 85, r: 42, h: 98, c: 'a', rl: 'r', hl: 'h' }, { k: 'cyl', x: 210, r: 42, h: 98, c: 'b', rl: 'r', hl: 'h' }] }],
        t: ['기둥의 부피는 (밑넓이) × (높이) 다. 밑면을 높이만큼 쌓아 올린 것이기 때문이다.', '뿔의 부피는 밑면과 높이가 같은 기둥의 부피의 ' + NB(fr('1', '3')) + ' 이다.'] },
      { k: 'rule', h: '기둥과 뿔의 부피',
        f: ['zsol', { h: 150, it: [{ k: 'cyl', x: 85, r: 40, h: 78, c: 'b', rl: '3', hl: '5' }, { k: 'cone', x: 215, r: 40, h: 90, c: 'a', rl: '3', hl: '5' }] }],
        box: ['기둥의 부피 = (밑넓이) × (높이)', '뿔의 부피 = ' + NB(fr('1', '3')) + ' × (밑넓이) × (높이)'],
        ex: ['밑면의 반지름의 길이가 3, 높이가 5 인 원기둥과 원뿔', '원기둥의 부피: ' + NB('π × ' + sq('3') + ' × 5 = 45π'), '원뿔의 부피: ' + NB(fr('1', '3') + ' × 45π = 15π')],
        t: ['밑면이 원이면 밑넓이는 ' + NB('π' + sq('r')) + ' 이다. 밑면이 다각형인 각기둥과 각뿔도 식은 같다.'] },
      { k: 'see', h: '겉넓이는 펼쳐서 구한다',
        f: Z1NET, ctl: { k: 'tabs', o: ['원기둥', '원뿔'], v: 0 },
        cap: function (v) { return ['옆면을 펼치면 직사각형이다. 가로의 길이가 밑면의 둘레의 길이 2πr 와 같다.', '옆면을 펼치면 부채꼴이다. 호의 길이가 밑면의 둘레의 길이 2πr 와 같다. l 은 모선의 길이다.'][v]; },
        box: ['원기둥의 겉넓이 = ' + NB('2 × π' + sq('r') + ' + 2πr × h'), '원뿔의 겉넓이 = ' + NB('π' + sq('r') + ' + πrl')],
        t: ['입체도형을 펼친 그림이 <b>전개도</b>다. 겉넓이는 전개도의 넓이와 같다.', '밑면의 수를 빠뜨리지 않는다. 원기둥은 2개, 원뿔은 1개다. 원뿔의 옆넓이는 부채꼴의 넓이 ' + NB(fr('1', '2') + ' × l × 2πr = πrl') + ' 이다.'] },
      { k: 'rule', h: '구의 겉넓이와 부피',
        f: ['zsol', { h: 150, it: [{ k: 'sph', x: 150, r: 56, c: 'g', rl: 'r' }] }],
        box: ['반지름의 길이가 r 인 구의 겉넓이: ' + NB('4π' + sq('r')), '반지름의 길이가 r 인 구의 부피: ' + NB(fr('4', '3') + 'π' + pw('r', '3'))],
        ex: ['반지름의 길이가 3 인 구', '겉넓이: ' + NB('4π × ' + sq('3') + ' = 36π'), '부피: ' + NB(fr('4', '3') + 'π × ' + pw('3', '3') + ' = 36π')],
        t: ['구의 겉넓이는 반지름이 같은 원의 넓이의 4배다.', '구가 꼭 맞게 들어가는 원기둥이 있을 때 부피의 비는 원뿔 : 구 : 원기둥 = 1 : 2 : 3 이다.'] },
      { k: 'walk', h: '원뿔의 부피와 겉넓이', q: '밑면의 반지름의 길이가 3, 높이가 4, 모선의 길이가 5 인 원뿔의 부피와 겉넓이는?',
        f: ['zsol', { h: 160, it: [{ k: 'cone', x: 150, r: 60, h: 100, c: 'a', rl: '3', hl: '4', ll: '5' }] }],
        steps: [['밑넓이: ' + NB('π × ' + sq('3') + ' = 9π'), '밑면은 반지름의 길이가 3 인 원이다.'], ['부피: ' + NB(fr('1', '3') + ' × 9π × 4 = 12π'), '뿔이므로 ' + NB(fr('1', '3')) + ' 을 곱한다. 높이는 4 다. 모선의 길이 5 가 아니다.'], ['옆넓이: ' + NB('π × 3 × 5 = 15π'), '옆넓이는 πrl 이다. 여기에는 모선의 길이 5 를 쓴다.'], ['겉넓이: ' + NB('9π + 15π = 24π'), '밑넓이와 옆넓이를 더한다.']], a: '부피 12π, 겉넓이 24π',
        ask: ['반지름 3, 높이 4 이면 모선의 길이가 왜 5 일까?', '반지름, 높이, 모선이 직각삼각형을 만든다. ' + NB(sq('3') + ' + ' + sq('4') + ' = ' + sq('5')) + ' 이므로 피타고라스 정리에 따라 5 다.'] },
      { k: 'trap', h: '뿔인데 그냥 곱한다',
        f: ['zsol', { h: 150, it: [{ k: 'cone', x: 150, r: 46, h: 96, c: 'a', rl: '3', hl: '6' }] }],
        bad: '밑면의 반지름의 길이가 3, 높이가 6 인 원뿔의 부피는 ' + NB('9π × 6 = 54π') + ' 다.', good: '54π 는 원기둥의 부피다. 뿔은 그 ' + NB(fr('1', '3')) + ' 인 18π 다. 뿔과 구의 식에 붙는 분수 ' + NB(fr('1', '3')) + ', ' + NB(fr('4', '3')) + ' 를 빠뜨리지 않는다.' }
    ] };

  // ════════ Z1 중학 수학 보충 1: 수와 식의 빠진 소단원 (2026-12-30 민우 "교과서에 있는 모든 개념과 유형은 다뤄져야해.", 2027-01-02 "이후에 남은 작업들 이어서해. (과거 기출, 중학수학, 선생님 설명 등등등)") ════════
  /* Z1N: 새 주제, Z1ADD: 이미 있는 주제에 덧붙일 카드(마지막 카드가 trap 이면 그 앞에 끼운다), Z1TY: 덧붙일 유형. 등록은 z1z.js */
  var Z1N = {}, Z1ADD = {}, Z1TY = {};
  var T = function (s) { return s.replace(/ < /g, ' &lt; ').replace(/ > /g, ' &gt; ').replace(/\^\{([^}]+)\}|\^(\w)/g, function (m, a, b) { return '<sup>' + (a || b) + '</sup>'; }).replace(/_\{([^}]+)\}|_(\w)/g, function (m, a, b) { return '<sub>' + (a || b) + '</sub>'; }); };
  var TN = function (s) { return NB(T(s)); };
  var SY1 = function (a, b) { return '<span class="sysq"><span class="sb">{</span><span class="sr"><span>' + T(a) + '</span><span>' + T(b) + '</span></span></span>'; };
  var KM = '<span class="up">km</span>';

  /* 나눗셈 사다리: o = { ns: [수…] } 수가 하나면 소인수분해(몫이 소수가 될 때까지), 둘 이상이면 공통인 소인수로만 나눈다. note: 아래 글 */
  F.zlad = function (o) {
    var ns = o.ns.slice(), rows = [], s = '', RH = 27, cw = 40, k = ns.length, W = k * cw, x0 = 150 - W / 2 + 14, y = 24, p;
    function sp(v) { for (var q = 2; q <= v; q++) if (v % q === 0) return q; return v; }
    function cp() { for (var q = 2; q <= Math.min.apply(null, ns); q++) if (ns.every(function (v) { return v % q === 0; })) return q; return 0; }
    for (;;) { p = k === 1 ? (sp(ns[0]) === ns[0] ? 0 : sp(ns[0])) : cp(); if (!p) break; rows.push([p, ns.slice()]); ns = ns.map(function (v) { return v / p; }); }
    rows.forEach(function (r, j) { var yy = y + j * RH;
      s += lb(x0 - 22, yy, String(r[0]), { z: 15, c: 'r', b: 1 }) + pa('M' + (x0 - 10) + ' ' + (yy - 16) + 'L' + (x0 - 10) + ' ' + (yy + 7) + 'L' + (x0 + W - 6) + ' ' + (yy + 7), 'none', INK, 1.4);
      r[1].forEach(function (v, i) { s += lb(x0 + 12 + i * cw, yy, String(v), { z: 15 }); }); });
    ns.forEach(function (v, i) { s += lb(x0 + 12 + i * cw, y + rows.length * RH, String(v), { z: 15, c: k === 1 ? 'r' : 'b', b: 1 }); });
    return svg(y + rows.length * RH + 12, s);
  };
  /* 블록으로 만든 직사각형: o = { u: 한 칸의 크기, it: [[줄 수, 칸 수, 아래 글, 색]…] } */
  F.zblk = function (o) {
    var u = o.u || 11, gap = 22, W = o.it.reduce(function (a, b) { return a + b[1] * u; }, 0) + gap * (o.it.length - 1), x = 150 - W / 2, H = Math.max.apply(null, o.it.map(function (b) { return b[0]; })) * u, s = '';
    o.it.forEach(function (b) { var r, c, y0 = 8 + (H - b[0] * u); for (r = 0; r < b[0]; r++) for (c = 0; c < b[1]; c++) s += rc(x + c * u + 1, y0 + r * u + 1, u - 2, u - 2, FIL[b[3] || 'b'], col(b[3] || 'b'), 1.1, 2); s += lb(x + b[1] * u / 2, 8 + H + 19, b[2], { z: 13, b: 1 }); x += b[1] * u + gap; });
    return svg(8 + H + 28, s);
  };
  /* 순환소수의 점 표기: o = { rows: [[늘여 쓴 꼴, 줄여 쓴 꼴, [점을 찍을 글자의 번호…]]…] } */
  F.zdot = function (o) {
    var s = '', RH = 36, pitch = 11.5;
    o.rows.forEach(function (r, j) { var y = 30 + j * RH, i, ch, xx;
      s += lb(132, y, r[0], { z: 15, a: 'e' }) + lb(150, y, '=', { z: 15 });
      for (i = 0; i < r[1].length; i++) { ch = r[1].charAt(i); xx = 176 + i * pitch; s += lb(xx, y, ch, { z: 16, c: 'b', b: 1 }); if (r[2].indexOf(i) >= 0) s += ci(xx, y - 16, 2, BLU); } });
    return svg(30 + (o.rows.length - 1) * RH + 14, s);
  };
  /* 두 지점 A, B 를 오가는 그림: o = { go: 갈 때의 글, back: 올 때의 글 } */
  F.zway = function (o) {
    var xa = 52, xb = 248, y = 52, s = ln(xa, y, xb, y, INK, 1.6) + ci(xa, y, 3.5, INK) + ci(xb, y, 3.5, INK) + tx(xa - 15, y + 5, 'A', { z: 14 }) + tx(xb + 15, y + 5, 'B', { z: 14 });
    s += ar(xa + 14, y - 12, xb - 14, y - 12, BLU, 1.8) + lb(150, y - 22, o.go, { c: 'b', z: 12.5 }) + ar(xb - 14, y + 12, xa + 14, y + 12, RED, 1.8) + lb(150, y + 33, o.back, { c: 'r', z: 12.5 });
    return svg(96, s);
  };
  var Z1BLK = function (v) { return ['zblk', [{ it: [[1, 12, '1 × 12'], [2, 6, '2 × 6'], [3, 4, '3 × 4']] }, { it: [[1, 7, '1 × 7', 'r']] }][v]]; };
  var Z1FLIP = function (v) { return ['znum', [{ min: -5, max: 5, pts: [[2, 'b', '2'], [4, 'r', '4']] }, { min: -5, max: 5, pts: [[-2, 'b', '−2'], [-4, 'r', '−4']] }][v]]; };
  var Z1INQ = function (v) { return ['znum', { min: -1, max: 7, seg: [[[3, 99, 'b', 1, 0, 'x > 3']], [[-99, 3, 'r', 0, 1, 'x < 3']], [[3, 99, 'b', 0, 0, 'x ≥ 3']], [[-99, 3, 'r', 0, 0, 'x ≤ 3']]][v] }]; };

  // ── 소인수분해 (중1) ──
  Z1N.pf = { id: 'pf', n: '소인수분해', s: '수를 소수의 곱으로 쪼갠다', ty: ['pfac', 'divn', 'gcdl'], chk: ['Z1.pfac', 'Z1.divn', 'Z1.gcdl'],
    gist: { f: ['zlad', { ns: [60] }], box: ['약수가 1 과 자기 자신뿐인 1 보다 큰 자연수가 소수다.', '자연수를 소수만의 곱으로 나타내는 것이 소인수분해다. ' + TN('60 = 2^2 × 3 × 5'), TN('a^m × b^n') + ' 의 약수의 개수는 ' + NB('(m + 1) × (n + 1)'), '최대공약수는 공통인 소인수를 지수가 작은 쪽으로, 최소공배수는 모든 소인수를 지수가 큰 쪽으로 곱한다.'] },
    cards: [
      { k: 'hook', h: '블록으로 만드는 직사각형',
        t0: ['똑같은 블록을 빈틈없이 늘어놓아 직사각형을 만든다. 블록이 12개일 때와 7개일 때를 견주어 보자.'],
        f: Z1BLK, ctl: { k: 'tabs', o: ['블록 12개', '블록 7개'], v: 0 },
        cap: function (v) { return ['12개로는 모양이 다른 직사각형을 3가지 만들 수 있다. 12 = 1 × 12 = 2 × 6 = 3 × 4', '7개로는 한 줄로 늘어놓는 것밖에 할 수 없다. 7 = 1 × 7'][v]; },
        t: ['7 은 1 과 7 로만 나누어떨어진다. 이렇게 약수가 1 과 자기 자신뿐인 1 보다 큰 자연수를 <b>소수</b>라고 한다.', '12 는 2, 3, 4, 6 으로도 나누어떨어진다. 1 보다 큰 자연수 가운데 소수가 아닌 수를 <b>합성수</b>라고 한다.'] },
      { k: 'word', h: '소수, 소인수, 거듭제곱',
        rows: [['약수가 1 과 자기 자신뿐인 1 보다 큰 자연수', '소수'], ['1 보다 큰 자연수 가운데 소수가 아닌 수', '합성수'], ['어떤 수의 약수 가운데 소수인 것', '소인수'], ['같은 수를 여러 번 곱한 것을 줄여 쓴 것', '거듭제곱']],
        ex: ['20 이하의 소수는 2, 3, 5, 7, 11, 13, 17, 19 의 8개다.', '12 의 약수 1, 2, 3, 4, 6, 12 가운데 소인수는 2 와 3 이다.', TN('2 × 2 × 2 = 2^3') + ' 으로 쓴다. 곱하는 수 2 를 밑, 곱한 횟수 3 을 지수라고 한다.'],
        t: ['1 은 소수도 아니고 합성수도 아니다. 짝수인 소수는 2 하나뿐이다.'] },
      { k: 'rule', h: '소인수분해하는 방법', f: ['zlad', { ns: [60] }], cap: '60 을 2, 2, 3 으로 차례로 나누면 몫이 소수 5 가 된다.',
        box: ['가장 작은 소수부터 차례로 나눈다.', '몫이 소수가 되면 멈춘다.', '나눈 소수들과 마지막 몫을 모두 곱한다. 같은 소수는 거듭제곱으로 쓴다.'],
        ex: [TN('60 = 2 × 2 × 3 × 5 = 2^2 × 3 × 5')],
        t: ['자연수를 소수만의 곱으로 나타내는 것을 <b>소인수분해</b>라고 한다.', '60 = 6 × 10 에서 시작해도 6 = 2 × 3, 10 = 2 × 5 이므로 끝에는 같은 결과가 나온다. 어떤 차례로 나누어도 소인수분해한 결과는 하나다.'] },
      { k: 'walk', h: '소인수분해하기', q: '72 를 소인수분해하면 ' + TN('2^a × 3^b') + ' 이다. 자연수 a, b 에 대하여 a + b 의 값은?', f: ['zlad', { ns: [72] }],
        steps: [['72 = 2 × 2 × 2 × 9', '2 로 나누어떨어지는 동안 계속 2 로 나눈다. 72, 36, 18 을 차례로 2 로 나누면 9 가 남는다.'], ['9 = 3 × 3', '9 는 2 로 나누어떨어지지 않으므로 다음 소수 3 으로 나눈다. 몫 3 이 소수이므로 멈춘다.'], [T('72 = 2^3 × 3^2'), '2 가 3번, 3 이 2번 곱해졌다.'], ['a + b = 3 + 2 = 5', '']], a: '5' },
      { k: 'rule', h: '약수의 개수',
        f: ['zgrid', { top: ['1', '2', '2^2'], left: ['1', '3'], tl: '×', z: 15, cw: 52, ch: 28, lw: 40, cell: function (r, c) { return [['1', '2', '4'], ['3', '6', '12']][r][c]; } }],
        cap: T('2^2 의 약수 하나와 3 의 약수 하나를 곱하면 12 = 2^2 × 3 의 약수가 하나 나온다.'),
        box: ['a, b 가 서로 다른 소수일 때', TN('a^m × b^n') + ' 의 약수의 개수는', NB('(m + 1) × (n + 1)')],
        ex: [TN('12 = 2^2 × 3') + ' 의 약수의 개수는 ' + NB('(2 + 1) × (1 + 1) = 6')],
        t: [T('2^2 의 약수는 1, 2, 2^2 의 3개다. 지수 2 보다 하나 많은 까닭은 2 를 한 번도 곱하지 않은 1 이 있기 때문이다.'), '표의 칸이 3 × 2 = 6개이므로 12 의 약수도 6개다.'] },
      { k: 'walk', h: '약수의 개수 구하기', q: '108 의 약수의 개수는?', f: ['zlad', { ns: [108] }],
        steps: [[T('108 = 2^2 × 3^3'), '먼저 소인수분해한다. 108 을 2 로 두 번 나누면 27 이고 27 = 3 × 3 × 3 이다.'], ['(2 + 1) × (3 + 1)', '소인수마다 지수에 1 을 더해 곱한다. 지수가 3 이면 그 소인수를 0번, 1번, 2번, 3번 곱하는 4가지가 있다.'], ['3 × 4 = 12', '']], a: '12' },
      { k: 'rule', h: '최대공약수와 최소공배수', f: ['zlad', { ns: [12, 18] }],
        cap: '12 와 18 을 공통인 소인수 2, 3 으로 차례로 나눈다. 왼쪽의 수를 곱한 2 × 3 = 6 이 최대공약수이고, 아래에 남은 2, 3 까지 곱한 36 이 최소공배수다.',
        box: ['<b>최대공약수</b>: 공통인 소인수를 지수가 작은 쪽으로 골라 곱한다.', '<b>최소공배수</b>: 모든 소인수를 지수가 큰 쪽으로 골라 곱한다.'],
        ex: [TN('12 = 2^2 × 3') + ', ' + TN('18 = 2 × 3^2'), '최대공약수는 ' + TN('2 × 3 = 6') + ', 최소공배수는 ' + TN('2^2 × 3^2 = 36')],
        t: ['공약수는 두 수에 함께 들어 있는 만큼만 가질 수 있어서 지수가 작은 쪽을 고른다. 공배수는 두 수를 모두 담아야 해서 지수가 큰 쪽을 고른다.', '최대공약수가 1 인 두 자연수를 <b>서로소</b>라고 한다. 8 과 9 는 서로소다.'] },
      { k: 'walk', h: '생활 속의 최대공약수', q: '가로의 길이가 24, 세로의 길이가 36 인 직사각형 모양의 종이를 남는 부분 없이 크기가 같은 정사각형 모양으로 자르려고 한다. 가장 큰 정사각형의 한 변의 길이는?', f: ['zlad', { ns: [24, 36] }],
        steps: [['한 변의 길이는 24 와 36 의 공약수', '남는 부분이 없으려면 정사각형의 한 변의 길이로 가로와 세로가 모두 나누어떨어져야 한다.'], [T('24 = 2^3 × 3') + ', ' + T('36 = 2^2 × 3^2'), '두 수를 소인수분해한다.'], [T('2^2 × 3 = 12'), '가장 큰 정사각형이므로 최대공약수를 구한다. 공통인 소인수 2, 3 을 지수가 작은 쪽으로 곱한다.']], a: '12',
        ask: ['두 버스가 12분, 18분마다 출발한다. 함께 출발한 뒤 처음으로 다시 함께 출발하는 것은 몇 분 뒤일까?', '함께 출발하는 때는 12 와 18 의 공배수만큼 지난 때다. 처음은 최소공배수인 36분 뒤다. 「가장 큰」, 「똑같이 나누어」 는 최대공약수를, 「처음으로 다시」, 「동시에」 는 최소공배수를 떠올린다.'] },
      { k: 'trap', h: '1 을 소수로 세는 실수',
        bad: '1 의 약수는 1 하나뿐이니까 1 도 소수다. 그래서 6 = 1 × 2 × 3 으로 소인수분해한다.',
        good: '소수는 1 보다 큰 자연수 가운데에서 정한다. 1 은 소수가 아니다. 1 을 소수로 치면 6 = 2 × 3 = 1 × 2 × 3 = 1 × 1 × 2 × 3 처럼 소인수분해한 결과가 여러 가지가 되어 버린다. 6 을 소인수분해한 결과는 2 × 3 하나다.' }
    ] };

  // ── 일차방정식의 활용 (중1) ──
  Z1N.luse = { id: 'luse', n: '일차방정식의 활용', s: '글을 식으로 옮긴다', ty: ['lfrac', 'lword', 'ldist'], chk: ['Z1.lfrac', 'Z1.lword', 'Z1.ldist'],
    gist: { box: ['구하려는 것을 x 로 놓는다.', '문제의 뜻에 맞게 방정식을 세운다.', '방정식을 풀고, 구한 값이 문제의 뜻에 맞는지 확인한다.', '계수가 분수이면 양쪽에 분모의 최소공배수를 곱한다.', '(거리) = (속력) × (시간)'] },
    cards: [
      { k: 'hook', h: '말을 식으로 바꾸면 풀린다',
        t0: ['형은 동생보다 3살 많고, 두 사람의 나이의 합은 27살이다. 동생은 몇 살일까?'],
        f: ['zrow', { rows: [{ it: ['동생', '+', '형', '=', '27'], gap: 52, z: 16, box: 1, c: 'b k r k y', sp: 6 }, { it: ['x', '+', '(x + 3)', '=', '27'], gap: 52, z: 17, c: 'b k r k k' }] }],
        t: ['아직 모르는 동생의 나이를 x 로 놓으면 형의 나이는 x + 3 이다. 말로 된 조건이 방정식 ' + NB('x + (x + 3) = 27') + ' 이 된다.', '2x = 24 이므로 x = 12 다. 동생은 12살, 형은 15살이고 합은 27 이 맞다.'] },
      { k: 'rule', h: '활용 문제를 푸는 차례',
        box: ['구하려는 것을 x 로 놓는다.', '문제의 뜻에 맞게 방정식을 세운다.', '방정식을 푼다.', '구한 값이 문제의 뜻에 맞는지 확인한다.'],
        t: ['x 로 놓은 것이 무엇인지 적어 둔다. 방정식을 풀어 나온 x 가 문제가 묻는 답이 아닐 때가 있기 때문이다.', '사람 수와 물건의 개수는 자연수여야 하고 길이와 시간은 양수여야 한다. 그렇지 않은 값이 나오면 식을 잘못 세운 것이다.'] },
      { k: 'walk', h: '계수가 분수인 방정식', q: '일차방정식 ' + NB(fr('x', '2') + ' − ' + fr('x − 1', '3') + ' = 1') + ' 의 해는?',
        steps: [['3x − 2(x − 1) = 6', '양쪽에 분모 2, 3 의 최소공배수 6 을 곱한다. 분자 x − 1 은 괄호로 묶어 둔다.'], ['3x − 2x + 2 = 6', '괄호를 푼다. 괄호 앞이 −2 이므로 −2 × (−1) = 2 가 된다.'], ['x = 4', '']], a: 'x = 4',
        ask: ['x = 4 를 처음 식에 넣어 확인해 보자.', fr('4', '2') + ' − ' + fr('4 − 1', '3') + ' = 2 − 1 = 1 로 오른쪽과 같다. 분수에 수를 곱할 때는 오른쪽의 1 에도 6 을 곱하는 것을 잊지 않는다.'] },
      { k: 'walk', h: '연속하는 세 수', q: '연속하는 세 자연수의 합이 48 일 때, 세 수 중 가장 큰 수는?',
        steps: [['x − 1, x, x + 1', '가운데 수를 x 로 놓는다. 가운데를 잡으면 더할 때 −1 과 +1 이 지워져 식이 간단해진다.'], ['3x = 48', '세 수를 더한다.'], ['x = 16', ''], ['16 + 1 = 17', '문제가 묻는 것은 가장 큰 수다. x 는 가운데 수이므로 1 을 더한다.']], a: '17' },
      { k: 'walk', h: '남거나 모자라는 문제', q: '학생들에게 공책을 나누어 주는데, 한 명에게 3권씩 주면 5권이 남고, 4권씩 주면 2권이 모자란다. 학생은 모두 몇 명인가?',
        steps: [['3x + 5, 4x − 2', '학생 수를 x 로 놓고 공책의 수를 두 가지로 나타낸다. 남으면 더하고 모자라면 뺀다.'], ['3x + 5 = 4x − 2', '어떻게 나누어 주든 공책의 수는 같다.'], ['x = 7', '']], a: '7',
        ask: ['공책은 모두 몇 권일까?', '3 × 7 + 5 = 26 이다. 4 × 7 − 2 = 26 으로도 같다. 두 식의 값이 같으면 바르게 푼 것이다.'] },
      { k: 'rule', h: '거리, 속력, 시간',
        box: ['(거리) = (속력) × (시간)', '(시간) = ' + fr('(거리)', '(속력)'), '(속력) = ' + fr('(거리)', '(시간)')],
        ex: ['시속 4' + KM + ' 로 2시간 걸으면 4 × 2 = 8 (' + KM + ')', '12' + KM + ' 를 시속 4' + KM + ' 로 걸으면 ' + fr('12', '4') + ' = 3 (시간)'],
        t: ['시속 4' + KM + ' 는 1시간에 4' + KM + ' 를 가는 빠르기다. 식을 세우기 전에 단위를 맞춘다. 30분은 ' + fr('1', '2') + '시간으로 고쳐서 쓴다.'] },
      { k: 'walk', h: '같은 길을 갔다가 돌아올 때', q: '두 지점 A, B 사이를 왕복하는데, 갈 때는 시속 3' + KM + ', 올 때는 같은 길을 시속 6' + KM + ' 의 속력으로 걸어서 모두 3시간이 걸렸다. 두 지점 A, B 사이의 거리는 몇 ' + KM + ' 인가?',
        f: ['zway', { go: '갈 때 시속 3km', back: '올 때 시속 6km' }],
        steps: [[fr('x', '3') + ' + ' + fr('x', '6') + ' = 3', '구하는 거리를 x 로 놓는다. 갈 때 걸린 시간과 올 때 걸린 시간을 더하면 3시간이다.'], ['2x + x = 18', '양쪽에 6 을 곱한다.'], ['x = 6', '']], a: '6',
        ask: ['갈 때와 올 때 걸린 시간은 각각 얼마일까?', '갈 때는 ' + fr('6', '3') + ' = 2 (시간), 올 때는 ' + fr('6', '6') + ' = 1 (시간)이다. 더하면 3시간이 맞다.'] },
      { k: 'trap', h: '단위를 맞추지 않는 실수',
        bad: '시속 4' + KM + ' 로 30분 동안 걸은 거리는 4 × 30 = 120 (' + KM + ') 다.',
        good: '시속은 1시간에 가는 거리다. 시간의 단위를 「시간」으로 맞추어야 한다. 30분은 ' + fr('1', '2') + '시간이므로 걸은 거리는 ' + NB('4 × ' + fr('1', '2') + ' = 2') + ' (' + KM + ') 다.' }
    ] };

  // ── 유리수와 순환소수 (중2) ──
  Z1N.rat = { id: 'rat', n: '유리수와 순환소수', s: '끝나는 소수와 되풀이되는 소수', ty: ['fin', 'rec2f'], chk: ['Z1.fin', 'Z1.rec2f'],
    gist: { f: ['zdot', { rows: [['0.333…', '0.3', [2]], ['0.2727…', '0.27', [2, 3]]] }], box: ['기약분수의 분모의 소인수가 2 나 5 뿐이면 유한소수가 된다.', '그 밖의 소인수가 있으면 순환소수가 된다.', '순환소수는 x 로 놓고 10, 100 같은 수를 곱한 식과의 차로 분수로 고친다.'] },
    cards: [
      { k: 'hook', h: '끝나는 나눗셈과 끝나지 않는 나눗셈',
        t0: ['분수를 소수로 고치려고 분자를 분모로 나눈다. 어떤 나눗셈은 끝나고 어떤 나눗셈은 끝나지 않는다.'],
        f: ['zgrid', { top: ['1/2', '1/3', '1/4', '1/6'], left: ['소수'], z: 13, cw: 60, ch: 40, lw: 40, cell: function (r, c) { return ['0.5', '0.333…', '0.25', '0.1666…'][c]; }, on: function (r, c) { return c === 1 || c === 3; } }],
        t: ['0.5 와 0.25 처럼 소수점 아래에 0 이 아닌 숫자가 유한 번 나타나는 소수를 <b>유한소수</b>라고 한다.', '0.333… 과 0.1666… 처럼 소수점 아래에 0 이 아닌 숫자가 끝없이 나타나는 소수를 <b>무한소수</b>라고 한다.'] },
      { k: 'word', h: '순환소수와 순환마디', f: ['zdot', { rows: [['0.333…', '0.3', [2]], ['0.2727…', '0.27', [2, 3]], ['0.1666…', '0.16', [3]], ['0.123123…', '0.123', [2, 4]]] }],
        cap: '순환마디의 양 끝 숫자 위에 점을 찍어 나타낸다. 순환마디가 숫자 하나이면 그 위에만 찍는다.',
        rows: [['소수점 아래의 어떤 자리에서부터 같은 숫자의 배열이 끝없이 되풀이되는 무한소수', '순환소수'], ['되풀이되는 가장 짧은 한 부분', '순환마디']],
        ex: ['0.333… 의 순환마디는 3', '0.2727… 의 순환마디는 27', '0.1666… 의 순환마디는 6'] },
      { k: 'rule', h: '유한소수가 되는 분수',
        box: ['먼저 기약분수로 고친다.', '분모를 소인수분해한다.', '분모의 소인수가 2 나 5 뿐이면 <b>유한소수</b>가 된다.', '2 나 5 가 아닌 소인수가 있으면 <b>순환소수</b>가 된다.'],
        ex: [NB(fr('3', '20') + ' = ' + fr('3', T('2^2 × 5'))) + ' 은 유한소수', NB(fr('1', '6') + ' = ' + fr('1', '2 × 3')) + ' 은 순환소수'],
        t: ['분모의 소인수가 2 와 5 뿐이면 분모를 10, 100, 1000 같은 수로 만들 수 있기 때문이다.', [fr('3', '20') + ' = ' + fr('3 × 5', T('2^2 × 5 × 5')) + ' = ' + fr('15', '100') + ' = 0.15']] },
      { k: 'walk', h: '유한소수가 되게 하는 수', q: '분수 ' + fr('x', '60') + ' 를 소수로 나타내면 유한소수가 된다. x 의 값이 될 수 있는 가장 작은 자연수는?',
        steps: [[T('60 = 2^2 × 3 × 5'), '분모를 소인수분해한다.'], ['x 는 3 의 배수', '분모의 소인수 3 이 약분되어 없어져야 2 와 5 만 남는다.'], ['x = 3', '3 의 배수 가운데 가장 작은 자연수다.']], a: '3',
        ask: ['x = 3 일 때 정말 유한소수일까?', fr('3', '60') + ' = ' + fr('1', '20') + ' = 0.05 로 유한소수다. x = 1 이면 ' + fr('1', '60') + ' = 0.01666… 으로 순환소수가 된다.'] },
      { k: 'rule', h: '순환소수를 분수로 고치는 방법',
        f: ['zrow', { rows: [{ it: ['100x', '=', '27.2727…'], gap: 62, z: 16, c: 'k k b', sp: 0 }, { it: ['x', '=', '0.2727…'], gap: 62, z: 16, c: 'k k b', sp: 4 }, { it: ['99x', '=', '27'], gap: 62, z: 17, c: 'r k r' }] }],
        cap: '위의 식에서 아래의 식을 빼면 소수점 아래가 모두 지워진다.',
        box: ['순환소수를 x 로 놓는다.', '10, 100 같은 수를 곱해 소수점 아래가 같은 두 식을 만든다.', '두 식을 변끼리 빼서 x 의 값을 구한다.'],
        t: ['순환마디가 1자리이면 10 을, 2자리이면 100 을 곱한다. 순환마디만큼 소수점을 옮기면 소수점 아래가 처음과 똑같아지기 때문이다.'] },
      { k: 'walk', h: '순환마디가 2자리일 때', q: '순환소수 0.2727… 을 기약분수로 나타내면?',
        steps: [['x = 0.2727…', '순환소수를 x 로 놓는다.'], ['100x = 27.2727…', '순환마디가 27 로 2자리이므로 양쪽에 100 을 곱한다.'], ['99x = 27', '두 식을 변끼리 뺀다. 소수점 아래가 같아서 모두 지워진다.'], ['x = ' + fr('27', '99') + ' = ' + fr('3', '11'), '분모와 분자를 9 로 나눈다.']], a: fr('3', '11') },
      { k: 'walk', h: '소수점 바로 뒤에서 되풀이되지 않을 때', q: '순환소수 0.1666… 을 기약분수로 나타내면?',
        steps: [['10x = 1.666…, 100x = 16.666…', '순환소수를 x 로 놓고 소수점 아래가 같은 두 식을 만든다. 10 을 곱한 식과 100 을 곱한 식은 소수점 아래가 모두 666… 이다.'], ['90x = 15', '100x 에서 10x 를 뺀다. 16 − 1 = 15 다.'], ['x = ' + fr('15', '90') + ' = ' + fr('1', '6'), '분모와 분자를 15 로 나눈다.']], a: fr('1', '6') },
      { k: 'rule', h: '유리수와 소수의 관계',
        box: ['분자와 분모가 정수인 분수로 나타낼 수 있는 수가 <b>유리수</b>다. 분모는 0 이 아니다.', '유한소수와 순환소수는 모두 분수로 나타낼 수 있으므로 유리수다.', '정수가 아닌 유리수는 유한소수나 순환소수로 나타난다.'],
        t: ['순환소수가 아닌 무한소수도 있다. 이런 수는 분수로 나타낼 수 없다. 「제곱근」 주제에서 만난다.'] },
      { k: 'trap', h: '약분하지 않고 분모를 보는 실수',
        bad: fr('6', '30') + ' 의 분모 30 = 2 × 3 × 5 에 소인수 3 이 있으니까 순환소수다.',
        good: '분모의 소인수는 약분한 다음에 본다. ' + NB(fr('6', '30') + ' = ' + fr('1', '5')) + ' 이고 분모의 소인수가 5 뿐이므로 유한소수 0.2 다.' }
    ] };

  // ── 일차부등식 (중2) ──
  Z1N.ineq = { id: 'ineq', n: '일차부등식', s: '음수를 곱하면 방향이 뒤집힌다', ty: ['ineq1', 'ineqn', 'ineqw'], chk: ['Z1.ineq1', 'Z1.ineqn', 'Z1.ineqw'],
    gist: { f: ['znum', { min: -5, max: 3, seg: [[-99, -3, 'r', 0, 1, 'x < −3']] }], box: ['양쪽에 같은 수를 더하거나 빼도 부등호의 방향은 그대로다.', '양쪽에 같은 양수를 곱하거나 양수로 나누어도 방향은 그대로다.', '양쪽에 같은 음수를 곱하거나 음수로 나누면 방향이 바뀐다. ' + TN('−2x > 6') + ' 이면 ' + TN('x < −3')] },
    cards: [
      { k: 'hook', h: '정원 8명',
        t0: ['엘리베이터에 「정원 8명」 이라고 적혀 있다. 8명까지는 탈 수 있고 9명부터는 탈 수 없다.'],
        f: ['znum', { min: 0, max: 11, seg: [[-99, 8, 'b', 0, 0, 'x ≤ 8']] }],
        t: ['타는 사람 수를 x 라 하면 이 조건은 ' + NB('x ≤ 8') + ' 로 쓴다. 이렇게 부등호를 써서 두 수나 두 식의 크기를 비교한 식을 <b>부등식</b>이라고 한다.', '방정식 x = 8 은 값을 하나로 정하지만 부등식 x ≤ 8 은 값의 범위를 정한다.'] },
      { k: 'word', h: '부등호 네 가지', f: Z1INQ, ctl: { k: 'tabs', o: ['초과', '미만', '이상', '이하'], v: 0 },
        cap: function (v) { return ['x 는 3 보다 크다. 3 은 들어가지 않으므로 속이 빈 점으로 나타낸다.', 'x 는 3 보다 작다. 3 은 들어가지 않으므로 속이 빈 점으로 나타낸다.', 'x 는 3 보다 크거나 같다. 3 이 들어가므로 속이 찬 점으로 나타낸다.', 'x 는 3 보다 작거나 같다. 3 이 들어가므로 속이 찬 점으로 나타낸다.'][v]; },
        rows: [[T('x > 3'), '3 보다 크다, 3 초과'], [T('x < 3'), '3 보다 작다, 3 미만'], ['x ≥ 3', '3 보다 크거나 같다, 3 이상'], ['x ≤ 3', '3 보다 작거나 같다, 3 이하']],
        t: ['부등식을 참이 되게 하는 x 의 값을 그 부등식의 <b>해</b>라고 한다. 부등식의 해는 보통 수 하나가 아니라 범위다.'] },
      { k: 'see', h: '음수를 곱하면 순서가 뒤집힌다', f: Z1FLIP, ctl: { k: 'tabs', o: ['2 와 4', '−1 을 곱한 뒤'], v: 0 },
        t0: ['2 는 4 보다 작다. 두 수에 똑같이 −1 을 곱하면 어떻게 될까?'],
        cap: function (v) { return [T('2 는 4 의 왼쪽에 있다. 2 < 4'), T('−2 는 −4 의 오른쪽에 있다. −2 > −4 로 순서가 뒤집혔다.')][v]; },
        t: ['음수를 곱하면 수직선에서 0 을 가운데에 두고 좌우가 뒤집힌다. 그래서 크기의 순서가 바뀐다.', '양수를 곱하면 0 에서 같은 쪽으로 늘어나거나 줄어들 뿐이어서 순서가 그대로다.'] },
      { k: 'rule', h: '부등식의 성질',
        box: ['양쪽에 같은 수를 더하거나 빼도 부등호의 방향은 그대로다.', '양쪽에 같은 양수를 곱하거나 양수로 나누어도 방향은 그대로다.', '양쪽에 같은 <b>음수</b>를 곱하거나 음수로 나누면 방향이 <b>바뀐다</b>.'],
        ex: [TN('−2x > 6') + ' 의 양쪽을 −2 로 나누면 ' + TN('x < −3')],
        t: ['푸는 차례는 일차방정식과 같다. x 가 있는 항은 왼쪽으로, 수는 오른쪽으로 이항한 다음 x 의 계수로 나눈다. 계수가 음수일 때만 방향을 바꾼다.'] },
      { k: 'walk', h: '일차부등식 풀기', q: '일차부등식 ' + NB('5 − 2x ≤ 11') + ' 을 만족시키는 가장 작은 정수 x 의 값은?', f: ['znum', { min: -5, max: 3, seg: [[-3, 99, 'b', 0, 0, 'x ≥ −3']] }],
        steps: [['−2x ≤ 6', '5 를 오른쪽으로 이항한다. 11 − 5 = 6 이다.'], ['x ≥ −3', '양쪽을 −2 로 나눈다. 음수로 나누므로 부등호의 방향이 바뀐다.'], ['−3', '−3 보다 크거나 같은 정수 가운데 가장 작은 수다. 등호가 있으므로 −3 도 들어간다.']], a: '−3' },
      { k: 'walk', h: '자연수인 해의 개수', q: '일차부등식 ' + TN('3x − 2 < 13') + ' 을 만족시키는 자연수 x 의 개수는?', f: ['znum', { min: 0, max: 7, seg: [[-99, 5, 'r', 0, 1, 'x < 5']] }],
        steps: [[T('3x < 15'), '−2 를 오른쪽으로 이항한다.'], [T('x < 5'), '양쪽을 3 으로 나눈다. 양수로 나누므로 방향은 그대로다.'], ['1, 2, 3, 4', '등호가 없으므로 5 는 들어가지 않는다. 자연수는 1 부터 센다.']], a: '4' },
      { k: 'walk', h: '부등식의 활용', q: '한 개에 800원인 빵 여러 개와 1500원짜리 우유 1개를 사려고 한다. 전체 금액이 6000원 이하가 되게 하려면 빵은 최대 몇 개까지 살 수 있는가?',
        steps: [['800x + 1500 ≤ 6000', '빵을 x개 산다고 놓는다. 「이하」 는 작거나 같다는 뜻이다.'], ['800x ≤ 4500', '1500 을 이항한다.'], ['800 × 5 = 4000, 800 × 6 = 4800', '4500 을 넘지 않는 가장 큰 곱을 찾는다. x 는 5 까지 된다.'], ['5', '빵의 개수는 자연수다.']], a: '5',
        ask: ['빵을 6개 사면 모두 얼마일까?', '800 × 6 + 1500 = 6300(원)으로 6000원을 넘는다. 5개이면 5500원이다.'] },
      { k: 'trap', h: '음수로 나누고 방향을 그대로 두는 실수',
        f: ['zrow', { rows: [{ it: ['−3x', '>', '12'], gap: 48, z: 18, c: 'k k k', sp: 2 }, { it: ['x', '<', '−4'], gap: 48, z: 18, c: 'b r b' }] }],
        bad: T('−3x > 12 의 양쪽을 −3 으로 나누면 x > −4 다.'),
        good: T('음수로 나누면 부등호의 방향이 바뀐다. x < −4 다. 수 하나를 넣어 보면 확인할 수 있다. x = −5 를 넣으면 −3 × (−5) = 15 > 12 로 참이고, x = 0 을 넣으면 0 > 12 로 거짓이다.') }
    ] };

  // ── 연립방정식 (중2) ──
  Z1N.sys = { id: 'sys', n: '연립방정식', s: '문자 하나를 없애면 아는 방정식이 된다', ty: ['sys1', 'sys2', 'sysw'], chk: ['Z1.sys1', 'Z1.sys2', 'Z1.sysw'],
    gist: { box: ['미지수가 2개이면 식도 2개 있어야 값이 정해진다.', '<b>가감법</b>: 한 문자의 계수의 절댓값을 맞춘 다음 두 식을 더하거나 뺀다.', '<b>대입법</b>: 한 식을 y = (x 의 식) 꼴로 고쳐 다른 식에 넣는다.'] },
    cards: [
      { k: 'hook', h: '닭과 토끼',
        t0: ['마당에 닭과 토끼가 모두 5마리 있고 다리는 모두 14개다. 토끼의 수를 0 부터 하나씩 늘려 가며 표를 채워 보자.'],
        f: ['zgrid', { top: ['0', '1', '2', '3', '4', '5'], left: ['닭', '다리'], tl: '토끼', z: 14, cw: 36, ch: 28, lw: 46, cell: function (r, c) { return r ? String(10 + 2 * c) : String(5 - c); }, on: function (r, c) { return c === 2; } }],
        cap: '토끼가 2마리, 닭이 3마리일 때만 다리가 14개다.',
        t: ['닭을 x마리, 토끼를 y마리라 하면 조건 두 가지가 식 두 개가 된다.', ['x + y = 5'], ['2x + 4y = 14'], '두 식을 모두 참이 되게 하는 것은 x = 3, y = 2 뿐이다. 표를 만들지 않고 이 값을 구하는 방법을 배운다.'] },
      { k: 'word', h: '미지수가 2개인 일차방정식과 연립방정식',
        rows: [['x + y = 5 처럼 미지수가 x, y 의 2개인 일차방정식', '미지수가 2개인 일차방정식'], ['방정식 두 개를 한 쌍으로 묶어 놓은 것', '연립방정식'], ['두 방정식을 모두 참이 되게 하는 x, y 의 값', '연립방정식의 해']],
        ex: [SY1('x + y = 5', '2x + 4y = 14') + ' 의 해는 x = 3, y = 2'],
        t: ['방정식 x + y = 5 하나만으로는 x = 1, y = 4 도 되고 x = 2, y = 3 도 되어 값이 정해지지 않는다. 식이 하나 더 있어야 하나로 정해진다.'] },
      { k: 'rule', h: '가감법',
        f: ['zrow', { rows: [{ it: ['x', '+ y', '=', '5'], gap: 44, z: 17, c: 'k r k k', sp: 0 }, { it: ['x', '− y', '=', '1'], gap: 44, z: 17, c: 'k r k k', sp: 4 }, { it: ['2x', '', '=', '6'], gap: 44, z: 17, c: 'b k k b' }] }],
        cap: '두 식을 변끼리 더하면 +y 와 −y 가 지워져 x 만 남는다.',
        box: ['없애려는 문자의 계수의 절댓값을 같게 맞춘다.', '그 문자의 계수의 부호가 다르면 두 식을 더하고, 같으면 뺀다.', '구한 값을 한 식에 넣어 나머지 문자의 값을 구한다.'],
        t: ['두 식을 더하거나 빼서 한 문자를 없애는 방법을 <b>가감법</b>이라고 한다. 문자가 하나만 남으면 이미 풀 줄 아는 일차방정식이다.'] },
      { k: 'walk', h: '계수를 맞추어 없애기', q: '연립방정식 ' + SY1('2x + 3y = 7', '3x − 2y = 4') + ' 의 해는?',
        steps: [['4x + 6y = 14, 9x − 6y = 12', 'y 를 없앤다. 첫째 식에 2 를, 둘째 식에 3 을 곱해 y 의 계수의 절댓값을 6 으로 맞춘다.'], ['13x = 26', 'y 의 계수의 부호가 다르므로 두 식을 변끼리 더한다.'], ['x = 2', ''], ['4 + 3y = 7, y = 1', 'x = 2 를 첫째 식에 넣는다.']], a: 'x = 2, y = 1',
        ask: ['구한 해를 둘째 식에 넣어 확인해 보자.', '3 × 2 − 2 × 1 = 4 로 오른쪽과 같다. 해는 두 식을 모두 참이 되게 해야 하므로, 값을 구할 때 쓰지 않은 식에 넣어 본다.'] },
      { k: 'rule', h: '대입법',
        box: ['한 식을 y = (x 의 식) 꼴로 고친다.', '이 식을 다른 식의 y 자리에 괄호로 묶어 넣는다.'],
        t: ['한 식을 다른 식에 넣어 문자를 없애는 방법을 <b>대입법</b>이라고 한다.', '한 식이 이미 y = 2x − 1 같은 꼴이거나 계수가 1 인 문자가 있으면 대입법이 빠르다. 그렇지 않으면 가감법이 편하다. 어느 방법으로 풀어도 해는 같다.'] },
      { k: 'walk', h: '대입법으로 풀기', q: '연립방정식 ' + SY1('y = 2x − 1', '3x + 2y = 12') + ' 의 해는?',
        steps: [['3x + 2(2x − 1) = 12', '첫째 식을 둘째 식의 y 자리에 넣는다. 괄호로 묶어서 넣는다.'], ['7x − 2 = 12', '괄호를 풀고 정리한다.'], ['x = 2', ''], ['y = 2 × 2 − 1 = 3', 'x = 2 를 첫째 식에 넣는다.']], a: 'x = 2, y = 3' },
      { k: 'walk', h: '개수와 금액', q: '100원짜리 동전과 500원짜리 동전이 모두 10개 있고, 금액의 합은 2600원이다. 500원짜리 동전은 몇 개인가?',
        steps: [['x + y = 10, 100x + 500y = 2600', '100원짜리를 x개, 500원짜리를 y개로 놓는다. 개수의 식과 금액의 식을 하나씩 세운다.'], ['x + 5y = 26', '둘째 식의 양쪽을 100 으로 나눈다.'], ['4y = 16', '이 식에서 첫째 식을 뺀다. x 가 지워진다.'], ['y = 4', '']], a: '4',
        ask: ['100원짜리 동전은 몇 개일까?', '10 − 4 = 6(개)다. 금액은 100 × 6 + 500 × 4 = 2600(원)으로 맞다.'] },
      { k: 'trap', h: '한쪽에만 곱하는 실수',
        f: ['zrow', { rows: [{ it: ['x', '+ 2y', '=', '5'], gap: 48, z: 17, c: 'k k k k', sp: 2 }, { it: ['2x', '+ 4y', '=', '10'], gap: 48, z: 17, c: 'b b k r' }] }],
        bad: 'x + 2y = 5 에 2 를 곱하면 2x + 4y = 5 다.',
        good: '등식은 양쪽에 같은 수를 곱해야 성립한다. 오른쪽의 5 에도 2 를 곱해 2x + 4y = 10 이다. 계수를 맞출 때 오른쪽의 수를 빠뜨리기 쉽다.' }
    ] };

  // ════════ Z1 중학 수학 보충 2 (2027-01-02): 좌표평면과 정비례 · 반비례, 일차함수의 그래프와 일차방정식, 대푯값과 자료의 정리 ════════
  /* 히스토그램: o = { cls: [계급의 경계…], v: [도수…], xl: 가로축 끝의 글, yl: 세로축 위의 글, max, hl: 강조할 계급 번호 } */
  F.zhist = function (o) {
    var n = o.v.length, mx = o.max || Math.max.apply(null, o.v) + 1, H = 172, base = H - 30, top = 22, x0 = 56, bw = Math.min(40, 190 / n), sy = (base - top) / mx, s = '', i, c, h;
    for (i = 2; i <= mx; i += 2) s += ln(x0 - 10, base - i * sy, x0 + bw * n + 10, base - i * sy, 'rgba(34,29,61,.12)', 1) + mt(x0 - 15, base - i * sy + 4, String(i), { z: 11.5, a: 'e' });
    for (i = 0; i < n; i++) { c = o.hl === i ? 'r' : 'b'; h = o.v[i] * sy; s += rc(x0 + bw * i, base - h, bw, h, FIL[c], col(c), 1.4); }
    s += ln(x0 - 10, base, x0 + bw * n + 14, base, INK, 1.4) + ln(x0 - 10, base, x0 - 10, top - 4, INK, 1.4);
    for (i = 0; i <= n; i++) s += mt(x0 + bw * i, base + 15, String(o.cls[i]), { z: 11.5 });
    if (o.xl) s += lb(x0 + bw * n + 18, base + 15, o.xl, { z: 11, a: 's' });
    if (o.yl) s += lb(x0 - 10, top - 9, o.yl, { z: 11 });
    return svg(H, s);
  };
  var Z1DQD = { x: [-4, 4], y: [-4, 4], h: 236, grid: 1, xt: [3], yt: [2], sg: [[3, 0, 3, 2, 'b', 1], [0, 2, 3, 2, 'b', 1]], ps: [[3, 2, '(3, 2)', 'ne', 'b']],
    tx: [[2, 3.3, '제1사분면', { z: 11.5 }], [-2, 3.3, '제2사분면', { z: 11.5 }], [-2, -2.5, '제3사분면', { z: 11.5 }], [2, -2.5, '제4사분면', { z: 11.5 }], [2, -3.4, '(+, −)', { c: 'r', z: 12 }], [-2, -3.4, '(−, −)', { c: 'r', z: 12 }], [-2, 2.4, '(−, +)', { c: 'r', z: 12 }], [2.1, 0.9, '(+, +)', { c: 'r', z: 12 }]] };
  var Z1DSYM = function (v) { var Q = [[3, -2, '(3, −2)', 'se'], [-3, 2, '(−3, 2)', 'nw'], [-3, -2, '(−3, −2)', 'sw']][v]; return ['zplane', { x: [-4.5, 4.5], y: [-3.5, 3.5], h: 214, grid: 1, sg: [[3, 2, Q[0], Q[1], 'y', 1, 1.6]], ps: [[3, 2, '(3, 2)', 'ne', 'b'], [Q[0], Q[1], Q[2], Q[3], 'r']] }]; };
  var Z1DPAR = function (v) { return ['zplane', { x: [-3, 4], y: [-3, 6], h: 226, grid: 1, fs: [{ f: function (x) { return 2 * x + 1; }, c: 'b', w: 2.2 }, { f: function (x) { return 2 * x + (v ? 1 : -2); }, c: 'r', w: v ? 1.6 : 2.2, d: v }], yt: v ? [1] : [1, -2], tx: v ? [[1.7, 5.2, 'y = 2x + 1', { c: 'b', a: 'e', dx: -8 }]] : [[1.7, 5.2, 'y = 2x + 1', { c: 'b', a: 'e', dx: -8 }], [1.6, 0.5, 'y = 2x − 2', { c: 'r', a: 's', dx: 10 }]] }]; };
  var Z1DSC = function (v) { var P = [[1, 2], [2, 2.5], [2, 3.5], [3, 3], [3, 4], [4, 4], [4, 5], [5, 4.5], [5, 5.5], [6, 6], [6, 5], [7, 6.5]], N = [[1, 5], [2, 2], [2, 6], [3, 4], [3, 1.5], [4, 6.5], [4, 3], [5, 1], [5, 5], [6, 3.5], [6, 6], [7, 2]];
    return ['zplane', { x: [0, 8], y: [0, 8], h: 200, grid: 1, mL: 22, ps: (v === 2 ? N : P).map(function (p) { return [p[0], v === 1 ? 8 - p[1] : p[1], '', 'ne', v === 1 ? 'r' : v === 2 ? 'k' : 'b']; }) }]; };

  Z1N.coord = { id: 'coord', n: '좌표평면과 정비례, 반비례', s: '자리를 수 두 개로 말하기', ty: ['quadr', 'psym', 'dprop', 'iprop'], chk: ['Z1.quadr', 'Z1.psym', 'Z1.dprop', 'Z1.iprop'],
    gist: { f: ['zplane', { x: [-4, 4], y: [-4, 4], h: 200, grid: 1, oR: 1, fs: [{ f: function (x) { return 2 * x; }, c: 'b', w: 2.2 }, { f: function (x) { return 3 / x; }, a: 0.5, b: 4, c: 'r', w: 2.2 }, { f: function (x) { return 3 / x; }, a: -4, b: -0.5, c: 'r', w: 2.2 }], tx: [[-1.9, -3.4, '정비례', { c: 'b', a: 'e', dx: -6 }], [3, 1.6, '반비례', { c: 'r' }]] }],
      box: ['점의 자리는 순서쌍 ' + NB('(x좌표, y좌표)') + ' 로 나타낸다.', '정비례 y = ax 의 그래프는 원점을 지나는 직선이다.', '반비례 y = ' + fr('a', 'x') + ' 의 그래프는 좌표축에 한없이 가까워지는 한 쌍의 곡선이다. xy = a 로 일정하다.'] },
    cards: [
      { k: 'hook', h: '영화관 자리 찾기',
        t0: ['영화표에 「3열 4번」 이라고 적혀 있다. 앞에서 3번째 줄, 왼쪽에서 4번째 자리다. 열과 번호, 두 가지를 알아야 자리 하나가 정해진다.'],
        f: ['zplane', { x: [0, 6], y: [0, 6], h: 200, grid: 1, mL: 24, xt: [1, 2, 3, 4, 5], yt: [1, 2, 3, 4, 5], sg: [[4, 0, 4, 3, 'b', 1], [0, 3, 4, 3, 'b', 1]], ps: [[4, 3, '(4, 3)', 'ne', 'b'], [3, 4, '(3, 4)', 'nw', 'r']] }],
        t: ['평면 위의 점의 자리도 수 두 개로 나타낸다. 가로로 4, 세로로 3 인 자리를 (4, 3) 으로 쓴다. 이렇게 순서를 정해 두 수를 짝 지은 것을 <b>순서쌍</b>이라고 한다.', '(4, 3) 과 (3, 4) 는 다른 점이다. 앞의 수가 가로, 뒤의 수가 세로다.'] },
      { k: 'word', h: '좌표평면과 사분면', f: ['zplane', Z1DQD],
        cap: '점 (3, 2) 는 x좌표가 3, y좌표가 2 인 점이다. 빨간 글자는 그 사분면 위의 점의 x좌표와 y좌표의 부호다.',
        rows: [['가로로 놓은 수직선', 'x축'], ['세로로 놓은 수직선', 'y축'], ['두 축이 만나는 점', GU('원점 O')], ['두 축을 그린 평면', '좌표평면'], ['좌표축으로 나뉜 네 부분', '사분면']],
        t: ['사분면은 오른쪽 위부터 시계 반대 방향으로 제1사분면, 제2사분면, 제3사분면, 제4사분면이다.', '좌표축 위의 점은 어느 사분면에도 속하지 않는다. 점 (3, 0) 은 x축 위의 점이다.'] },
      { k: 'see', h: '대칭인 점', f: Z1DSYM, ctl: { k: 'tabs', o: ['x축에 대하여', 'y축에 대하여', '원점에 대하여'], v: 0 },
        cap: function (v) { return ['x축을 접는 선으로 접으면 겹치는 점은 (3, −2) 다. y좌표의 부호만 바뀐다.', 'y축을 접는 선으로 접으면 겹치는 점은 (−3, 2) 다. x좌표의 부호만 바뀐다.', '원점을 사이에 두고 정반대 쪽에 있는 점은 (−3, −2) 다. 두 좌표의 부호가 모두 바뀐다.'][v]; },
        t: ['x축으로 접으면 위아래가 바뀌므로 y좌표의 부호가 바뀐다. y축으로 접으면 좌우가 바뀌므로 x좌표의 부호가 바뀐다.', '원점에 대하여 대칭인 점은 x축으로 한 번, y축으로 한 번 접은 자리와 같다.'] },
      { k: 'rule', h: '정비례 관계 y = ax',
        f: ['zplane', { x: [-4, 4], y: [-5, 5], h: 214, grid: 1, oD: [10, 21], fs: [{ f: function (x) { return 2 * x; }, c: 'b', w: 2.2 }, { f: function (x) { return -x; }, c: 'r', w: 2.2 }], ps: [[1, 2, '(1, 2)', 'e', 'b'], [2, 4, '(2, 4)', 'e', 'b']], tx: [[-2.2, -4.4, 'y = 2x', { c: 'b', a: 'e', dx: -6 }], [-3.6, 3.6, 'y = −x', { c: 'r', a: 's', dx: 8, dy: -8 }]] }],
        box: ['x 의 값이 2배, 3배, … 가 될 때 y 의 값도 2배, 3배, … 가 되면 y 는 x 에 <b>정비례</b>한다고 한다.', '식은 y = ax (a ≠ 0) 꼴이다. ' + fr('y', 'x') + ' 의 값이 a 로 일정하다.', '그래프는 원점을 지나는 직선이다. ' + T('a > 0') + ' 이면 오른쪽 위로, ' + T('a < 0') + ' 이면 오른쪽 아래로 향한다.'],
        t: ['한 문제에 2점인 시험에서 x문제를 맞히면 y점을 얻는다. 맞힌 문제 수가 2배가 되면 점수도 2배가 된다. 이 관계가 y = 2x 다.'] },
      { k: 'rule', h: '반비례 관계 y = a/x',
        f: ['zplane', { x: [-7, 7], y: [-7, 7], h: 236, grid: 1, fs: [{ f: function (x) { return 6 / x; }, a: 0.7, b: 7, c: 'b', w: 2.2 }, { f: function (x) { return 6 / x; }, a: -7, b: -0.7, c: 'b', w: 2.2 }], ps: [[1, 6, '(1, 6)', 'e', 'b'], [2, 3, '(2, 3)', 'ne', 'b'], [3, 2, '(3, 2)', 'ne', 'b'], [6, 1, '(6, 1)', 'n', 'b'], [-2, -3, '(−2, −3)', 'sw', 'r']] }],
        box: ['x 의 값이 2배, 3배, … 가 될 때 y 의 값이 ' + fr('1', '2') + '배, ' + fr('1', '3') + '배, … 가 되면 y 는 x 에 <b>반비례</b>한다고 한다.', '식은 y = ' + fr('a', 'x') + ' (a ≠ 0) 꼴이다. xy 의 값이 a 로 일정하다.', '그래프는 좌표축에 한없이 가까워지는 한 쌍의 매끄러운 곡선이다. ' + T('a > 0') + ' 이면 제1사분면과 제3사분면을, ' + T('a < 0') + ' 이면 제2사분면과 제4사분면을 지난다.'],
        t: ['넓이가 6 인 직사각형의 가로의 길이 x 와 세로의 길이 y 가 이런 관계다. 가로를 2배로 늘이면 세로는 절반이 된다. 그림은 y = ' + fr('6', 'x') + ' 의 그래프다.', 'x 는 0 이 될 수 없으므로 그래프는 y축과 만나지 않는다.'] },
      { k: 'walk', h: '정비례 관계의 식 구하기', q: 'y 가 x 에 정비례하고, x = 3 일 때 y = −6 이다. x = −2 일 때 y 의 값은?',
        f: ['zplane', { x: [-4, 4], y: [-7, 6], h: 226, grid: 1, xt: [3, -2], yt: [-6], fs: [{ f: function (x) { return -2 * x; }, c: 'b', w: 2.2 }], ps: [[3, -6, '(3, −6)', 'w', 'k'], [-2, 4, '(−2, ?)', 'e', 'r']] }],
        steps: [['y = ax', '정비례하므로 이 꼴로 놓는다.'], ['−6 = a × 3, a = −2', 'x = 3, y = −6 을 넣는다.'], ['y = −2x', '구한 a 의 값을 넣은 식이다.'], ['y = −2 × (−2) = 4', 'x = −2 를 넣는다.']], a: '4' },
      { k: 'walk', h: '반비례 관계의 그래프 위의 점', q: '반비례 관계 y = ' + fr('a', 'x') + ' 의 그래프가 두 점 (2, 6), (−3, k) 를 지날 때, k 의 값은?',
        f: ['zplane', { x: [-7, 7], y: [-8, 8], h: 236, grid: 1, fs: [{ f: function (x) { return 12 / x; }, a: 1.4, b: 7, c: 'b', w: 2.2 }, { f: function (x) { return 12 / x; }, a: -7, b: -1.4, c: 'b', w: 2.2 }], ps: [[2, 6, '(2, 6)', 'e', 'k'], [-3, -4, '(−3, k)', 'w', 'r']] }],
        steps: [['a = 2 × 6 = 12', '반비례 관계에서는 xy 의 값이 a 로 일정하다. 점 (2, 6) 의 두 좌표를 곱한다.'], ['−3 × k = 12', '점 (−3, k) 도 그래프 위에 있으므로 두 좌표의 곱이 12 다.'], ['k = −4', '양쪽을 −3 으로 나눈다.']], a: '−4',
        ask: ['이 그래프가 지나는 사분면은?', T('a = 12 > 0') + ' 이므로 제1사분면과 제3사분면을 지난다. 점 (−3, −4) 도 제3사분면 위에 있다.'] },
      { k: 'trap', h: '함께 커지면 정비례라고 보는 실수',
        f: ['zplane', { x: [-3, 4], y: [-3, 6], h: 214, grid: 1, oR: 1, fs: [{ f: function (x) { return 2 * x; }, c: 'b', w: 2.2 }, { f: function (x) { return x + 2; }, c: 'r', w: 2.2 }], ps: [[0, 2, '', 'ne', 'r']], yt: [2], tx: [[-1.1, -2.3, 'y = 2x', { c: 'b', a: 'e', dx: -10 }], [-2.6, 0.6, 'y = x + 2', { c: 'r', a: 's', dy: -12 }]] }],
        bad: 'y = x + 2 는 x 의 값이 커질 때 y 의 값도 커지니까 y 는 x 에 정비례한다.', good: '정비례는 x 의 값이 2배가 될 때 y 의 값도 2배가 되는 관계다. y = x + 2 에서 x = 1 이면 y = 3, x = 2 이면 y = 4 로 2배가 되지 않는다. 그래프도 원점을 지나지 않는다.' }
    ] };

  Z1N.lfun = { id: 'lfun', n: '일차함수의 그래프와 일차방정식', s: '두 직선이 만나는 점', ty: ['xint', 'lpar', 'l2pt', 'lsec', 'larea'], chk: ['Z1.xint', 'Z1.lpar', 'Z1.l2pt', 'Z1.lsec', 'Z1.larea'],
    gist: { f: ['zplane', { x: [-1, 6], y: [-1, 6], h: 200, grid: 1, fs: [{ f: function (x) { return 5 - x; }, c: 'b', w: 2.2 }, { f: function (x) { return x - 1; }, c: 'r', w: 2.2 }], ps: [[3, 2, '', 'n', 'k']], tx: [[3, 2, '(3, 2)', { dy: -16, b: 1 }]], xt: [3], yt: [2] }],
      box: ['x절편은 y = 0 을, y절편은 x = 0 을 넣어 구한다.', '기울기가 같고 y절편이 다른 두 직선은 평행하다.', '연립방정식의 해는 두 일차방정식의 그래프의 교점의 좌표와 같다.'] },
    cards: [
      { k: 'hook', h: '어느 대여점이 쌀까',
        t0: ['자전거를 빌리려고 한다. 바람 대여점은 기본요금 2천 원에 1시간마다 1천 원을 받는다. 구름 대여점은 기본요금 없이 1시간마다 2천 원을 받는다.'],
        f: ['zplane', { x: [0, 5], y: [0, 9], h: 214, grid: 1, mL: 24, xt: [1, 2, 3, 4], yt: [2, 4, 6, 8], fs: [{ f: function (x) { return x + 2; }, c: 'b', w: 2.2 }, { f: function (x) { return 2 * x; }, c: 'r', w: 2.2 }], ps: [[2, 4, '(2, 4)', 'se', 'k']], tx: [[4.4, 5.6, '바람', { c: 'b', b: 1, z: 12.5 }], [3.4, 8.3, '구름', { c: 'r', b: 1, z: 12.5, dx: -16 }]] }],
        cap: 'x시간 빌릴 때의 요금을 y천 원이라 하면 바람 대여점은 y = x + 2, 구름 대여점은 y = 2x 다.',
        t: ['2시간 빌리면 두 곳의 요금이 4천 원으로 같다. 그보다 짧게 빌리면 구름 대여점이, 길게 빌리면 바람 대여점이 싸다.', '두 그래프가 만나는 점이 두 요금이 같아지는 때다. 이 주제에서는 직선을 그리고 두 직선이 만나는 점을 구한다.'] },
      { k: 'rule', h: 'x절편과 y절편으로 그래프 그리기',
        f: ['zplane', { x: [-2, 4], y: [-2, 6], h: 214, grid: 1, xt: [2], yt: [4], fs: [{ f: function (x) { return -2 * x + 4; }, c: 'b', w: 2.2 }], ps: [[2, 0, '(2, 0)', 'ne', 'r'], [0, 4, '(0, 4)', 'ne', 'r']] }],
        box: ['x절편: y = 0 을 넣어 구한 x 의 값', 'y절편: x = 0 을 넣어 구한 y 의 값', '두 절편을 좌표축 위에 점으로 찍고 직선으로 잇는다.'],
        ex: ['y = −2x + 4 에서 0 = −2x + 4, x = 2 이므로 x절편은 2, y절편은 4'],
        t: ['직선은 두 점이 정해지면 하나로 정해진다. 그래서 점 두 개만 찍으면 그릴 수 있다.'] },
      { k: 'see', h: '평행한 직선과 일치하는 직선', f: Z1DPAR, ctl: { k: 'tabs', o: ['y절편이 다를 때', 'y절편도 같을 때'], v: 0 },
        cap: function (v) { return ['두 직선의 기울기가 2 로 같고 y절편이 다르다. 두 직선은 평행해서 만나지 않는다.', '기울기와 y절편이 모두 같다. 두 직선은 완전히 겹친다. 이것을 일치한다고 한다.'][v]; },
        t: ['기울기가 같으면 오른쪽으로 1칸 갈 때 오르는 칸 수가 같다. 그래서 두 직선 사이의 세로 간격이 변하지 않고, 두 직선은 만나지 않는다.', '기울기가 다른 두 직선은 반드시 한 점에서 만난다.'] },
      { k: 'walk', h: '두 점을 지나는 직선의 식', q: '두 점 (1, 1), (3, 5) 를 지나는 직선을 그래프로 하는 일차함수의 식은?',
        f: ['zplane', { x: [-2, 5], y: [-2, 6], h: 214, grid: 1, xt: [1, 3], yt: [1, 5], fs: [{ f: function (x) { return 2 * x - 1; }, c: 'b', w: 2.2 }], sg: [[1, 1, 3, 1, 'r', 0, 2.2], [3, 1, 3, 5, 'g', 0, 2.2]], ps: [[1, 1, '(1, 1)', 'nw', 'k'], [3, 5, '(3, 5)', 'nw', 'k']], tx: [[2, 1, '2', { c: 'r', dy: 15, b: 1 }], [3, 3, '4', { c: 'g', dx: 10, b: 1 }]] }],
        steps: [[fr('5 − 1', '3 − 1') + ' = ' + fr('4', '2') + ' = 2', '기울기부터 구한다. y 의 값의 증가량을 x 의 값의 증가량으로 나눈다.'], ['y = 2x + b', '기울기가 2 이므로 이 꼴로 놓는다.'], ['1 = 2 × 1 + b, b = −1', '점 (1, 1) 을 지나므로 x = 1, y = 1 을 넣는다.'], ['y = 2x − 1', '구한 b 의 값을 넣는다.']], a: 'y = 2x − 1',
        ask: ['다른 점 (3, 5) 를 넣어 확인해 보자.', '2 × 3 − 1 = 5 로 맞다. 두 점 가운데 어느 것을 넣어도 b 의 값은 같다.'] },
      { k: 'rule', h: '일차방정식의 그래프',
        f: ['zplane', { x: [-2, 5], y: [-3, 6], h: 226, grid: 1, xt: [2], yt: [4], fs: [{ f: function (x) { return -2 * x + 4; }, c: 'b', w: 2.2 }], sg: [[3, -3, 3, 6, 'r', 0, 2.2], [-2, -1, 5, -1, 'g', 0, 2.2]], tx: [[0, 5.3, '2x + y − 4 = 0', { c: 'b', a: 's', dx: 7 }], [3, 5.2, 'x = 3', { c: 'r', a: 's', dx: 6 }], [4.2, -1, 'y = −1', { c: 'g', dy: 15 }]] }],
        box: ['미지수가 2개인 일차방정식 ax + by + c = 0 의 해를 모두 좌표평면 위에 나타내면 직선이 된다.', 'y 에 대하여 풀면 일차함수의 식이 된다. 2x + y − 4 = 0 은 y = −2x + 4 와 같은 직선이다.', 'x = p 의 그래프는 y축에 평행한 직선, y = q 의 그래프는 x축에 평행한 직선이다.'],
        t: ['x = 3 은 y 의 값이 무엇이든 x 의 값이 3 인 점을 모두 모은 것이다. 세 점 (3, −1), (3, 0), (3, 2) 가 모두 이 직선 위에 있다. 그래서 세로로 선 직선이 된다.'] },
      { k: 'rule', h: '연립방정식의 해와 교점',
        f: ['zplane', { x: [-1, 6], y: [-2, 6], h: 214, grid: 1, xt: [3], yt: [2], fs: [{ f: function (x) { return 5 - x; }, c: 'b', w: 2.2 }, { f: function (x) { return x - 1; }, c: 'r', w: 2.2 }], sg: [[3, 0, 3, 2, 'y', 1], [0, 2, 3, 2, 'y', 1]], ps: [[3, 2, '', 'n', 'k']], tx: [[3, 2, '(3, 2)', { dy: -16, b: 1 }], [0.6, 5.2, 'x + y = 5', { c: 'b', a: 's', dx: 6 }], [4.6, 4.6, 'x − y = 1', { c: 'r', a: 'e', dx: -16 }]] }],
        box: ['연립방정식의 해는 두 일차방정식의 그래프의 교점의 좌표와 같다.', '두 직선이 평행하면 연립방정식의 해가 없다.', '두 직선이 일치하면 연립방정식의 해가 무수히 많다.'],
        ex: [SY1('x + y = 5', 'x − y = 1') + ' 의 해는 x = 3, y = 2'],
        t: ['교점은 두 직선 위에 모두 있는 점이다. 그래서 교점의 좌표는 두 방정식을 모두 참이 되게 한다.'] },
      { k: 'walk', h: '두 직선의 교점 구하기', q: '두 일차함수 y = x + 1, y = −2x + 7 의 그래프의 교점의 좌표는?',
        f: ['zplane', { x: [-2, 5], y: [-1, 8], h: 226, grid: 1, xt: [2], yt: [3], fs: [{ f: function (x) { return x + 1; }, c: 'b', w: 2.2 }, { f: function (x) { return -2 * x + 7; }, c: 'r', w: 2.2 }], sg: [[2, 0, 2, 3, 'y', 1], [0, 3, 2, 3, 'y', 1]], ps: [[2, 3, '', 'e', 'k']], tx: [[4.2, 5.2, 'y = x + 1', { c: 'b', a: 'e', dx: -10 }], [0.3, 6.4, 'y = −2x + 7', { c: 'r', a: 's', dx: 10 }]] }],
        steps: [['x + 1 = −2x + 7', '교점에서는 두 함수의 y 의 값이 같다.'], ['3x = 6, x = 2', '−2x 를 왼쪽으로, 1 을 오른쪽으로 이항한다.'], ['y = 2 + 1 = 3', 'x = 2 를 첫째 식에 넣는다.']], a: '(2, 3)',
        ask: ['둘째 식에 넣어도 같은 값이 나올까?', '−2 × 2 + 7 = 3 으로 같다. 교점은 두 직선 위에 모두 있기 때문이다.'] },
      { k: 'walk', h: '좌표축과 둘러싸인 도형의 넓이', q: '일차함수 y = −2x + 6 의 그래프와 x축, y축으로 둘러싸인 도형의 넓이는?',
        f: ['zplane', { x: [-2, 5], y: [-2, 8], h: 226, grid: 1, xt: [3], yt: [6], fill: [{ f: function (x) { return -2 * x + 6; }, a: 0, b: 3, c: 'b' }], fs: [{ f: function (x) { return -2 * x + 6; }, c: 'b', w: 2.2 }], ps: [[3, 0, '', 'ne', 'r'], [0, 6, '', 'ne', 'r']] }],
        steps: [['0 = −2x + 6, x = 3', 'x절편을 구한다. y = 0 을 넣는다.'], ['6', 'y절편이다. x = 0 을 넣는다.'], [fr('1', '2') + ' × 3 × 6 = 9', '밑변의 길이가 3, 높이가 6 인 직각삼각형이다.']], a: '9',
        ask: ['x절편이 음수일 때는 밑변의 길이를 어떻게 정할까?', '길이는 양수이므로 절편의 절댓값을 쓴다. x절편이 −3 이면 밑변의 길이는 3 이다.'] },
      { k: 'trap', h: 'x = 2 를 가로로 그리는 실수',
        f: ['zplane', { x: [-2, 5], y: [-2, 5], h: 214, grid: 1, sg: [[2, -2, 2, 5, 'b', 0, 2.4], [-2, 2, 5, 2, 'r', 1, 1.8]], ps: [[2, 0, '(2, 0)', 'se', 'b'], [2, 1, '(2, 1)', 'e', 'b'], [2, 3, '(2, 3)', 'e', 'b']], tx: [[2, 4.4, 'x = 2', { c: 'b', a: 's', dx: 6 }], [4, 2, 'y = 2', { c: 'r', dy: -7 }]] }],
        bad: 'x = 2 의 그래프는 x축처럼 가로로 누운 직선이다.', good: 'x = 2 는 x좌표가 2 인 점을 모두 모은 것이다. 세 점 (2, 0), (2, 1), (2, 3) 을 찍어 보면 세로로 선 직선이다. x축에 평행한 직선은 y = 2 다.' }
    ] };

  Z1N.rep = { id: 'rep', n: '대푯값과 자료의 정리', s: '한 수로 말하기, 표와 그림으로 보기', ty: ['medn', 'modem', 'mfind', 'relf'], chk: ['Z1.medn', 'Z1.modem', 'Z1.mfind', 'Z1.relf'],
    gist: { f: ['zrow', { rows: [{ it: ['3', '3', '4', '5', '35'], gap: 44, z: 17, box: 1, c: 'k k r k k', grp: [[2, 2, '중앙값', 'r']] }] }],
      box: ['중앙값: 크기순으로 늘어놓았을 때 한가운데에 있는 값', '최빈값: 가장 많이 나타나는 값', '(상대도수) = ' + fr('그 계급의 도수', '도수의 총합')] },
    cards: [
      { k: 'hook', h: '평균이 속일 때',
        t0: ['다섯 사람의 한 달 용돈이 3만 원, 3만 원, 4만 원, 5만 원, 35만 원이다.'],
        f: ['zbar', { v: [3, 3, 4, 5, 35], mean: 10, max: 38 }],
        t: ['평균은 ' + NB(fr('3 + 3 + 4 + 5 + 35', '5') + ' = 10') + '(만 원)이다. 그런데 네 사람은 5만 원 이하를 받는다. 평균 10만 원은 이 자료를 잘 나타내지 못한다.', '매우 크거나 매우 작은 값이 있으면 평균은 그쪽으로 끌려간다. 이럴 때는 한가운데에 있는 값 4만 원이 자료를 더 잘 나타낸다.', '자료 전체의 특징을 하나의 수로 나타낸 값을 <b>대푯값</b>이라고 한다. 평균, 중앙값, 최빈값이 있다.'] },
      { k: 'rule', h: '중앙값',
        f: ['zrow', { rows: [{ it: ['3', '3', '4', '5', '35'], gap: 40, z: 16, box: 1, c: 'k k r k k', sp: 18, grp: [[2, 2, '중앙값 4', 'r']] }, { it: ['2', '4', '6', '8'], gap: 40, z: 16, box: 1, c: 'k b b k', grp: [[1, 2, '중앙값 5', 'b']] }] }],
        box: ['자료를 작은 값부터 크기순으로 늘어놓는다.', '자료의 개수가 홀수이면 한가운데에 있는 값이 <b>중앙값</b>이다.', '자료의 개수가 짝수이면 한가운데에 있는 두 값의 평균이 중앙값이다.'],
        ex: ['2, 4, 6, 8 의 중앙값은 ' + fr('4 + 6', '2') + ' = 5'],
        t: ['자료가 n개일 때 n 이 홀수이면 ' + fr('n + 1', '2') + '번째 값이, n 이 짝수이면 ' + fr('n', '2') + '번째와 그다음 값의 평균이 중앙값이다.'] },
      { k: 'rule', h: '최빈값',
        f: ['zbar', { v: [2, 5, 9, 6, 3], lab: ['240', '245', '250', '255', '260'], c: ['b', 'b', 'r', 'b', 'b'], max: 10 }],
        cap: '어느 가게에서 하루 동안 팔린 신발의 크기별 켤레 수다. 가장 많이 팔린 크기는 250 이다.',
        box: ['자료에서 가장 많이 나타나는 값이 <b>최빈값</b>이다.', '최빈값은 둘 이상일 수도 있다.', '좋아하는 색처럼 수가 아닌 자료에도 쓸 수 있다.'],
        ex: ['2, 3, 3, 5, 5, 5, 7 의 최빈값은 5', '1, 1, 2, 4, 4 의 최빈값은 1 과 4'],
        t: ['가게 주인이 어느 크기의 신발을 많이 들여놓을지 정할 때는 평균이 아니라 최빈값을 본다.'] },
      { k: 'walk', h: '중앙값과 최빈값 구하기', q: '자료 7, 3, 9, 3, 5, 8, 3, 7 의 중앙값을 a, 최빈값을 b 라 할 때, a + b 의 값은?',
        f: ['zrow', { rows: [{ it: ['3', '3', '3', '5', '7', '7', '8', '9'], gap: 30, z: 15, box: 1, c: 'r r r b b k k k', grp: [[0, 2, '3번', 'r'], [3, 4, '한가운데', 'b']] }] }],
        steps: [['3, 3, 3, 5, 7, 7, 8, 9', '작은 값부터 크기순으로 늘어놓는다.'], ['a = ' + fr('5 + 7', '2') + ' = 6', '자료가 8개이므로 4번째와 5번째 값의 평균이 중앙값이다.'], ['b = 3', '3 이 3번으로 가장 많이 나타난다.'], ['a + b = 6 + 3 = 9', '두 값을 더한다.']], a: '9' },
      { k: 'walk', h: '평균이 주어졌을 때', q: '자료 4, 7, x, 9, 10 의 평균이 8 일 때, x 의 값은?',
        steps: [['8 × 5 = 40', '자료의 값의 합을 구한다. 평균은 합을 개수로 나눈 값이므로, 평균에 개수를 곱하면 합이 된다.'], ['4 + 7 + x + 9 + 10 = 40', '자료의 값을 모두 더한 것이 40 이다.'], ['x + 30 = 40, x = 10', 'x 가 아닌 값의 합은 30 이다.']], a: '10',
        ask: ['이 자료의 중앙값은?', '크기순으로 4, 7, 9, 10, 10 이므로 중앙값은 9 다.'] },
      { k: 'word', h: '도수분포표와 히스토그램',
        f: ['zhist', { cls: [50, 60, 70, 80, 90, 100], v: [2, 5, 8, 4, 1], xl: '(점)', yl: '(명)', max: 9, hl: 1 }],
        cap: '학생 20명의 수학 점수다. 빨간 직사각형은 60점 이상 70점 미만인 학생이 5명이라는 뜻이다.',
        rows: [['자료를 나눈 구간', '계급'], ['구간의 너비', '계급의 크기'], ['각 계급에 속하는 자료의 수', '도수'], ['계급과 도수를 정리한 표', '도수분포표'], ['도수분포표를 직사각형으로 나타낸 그림', '히스토그램']],
        t: ['그림에서 계급의 크기는 10점이다. 「60점 이상 70점 미만」 이 계급 하나다. 70점은 이 계급이 아니라 다음 계급에 속한다.', '히스토그램에서 직사각형의 가로의 길이는 계급의 크기, 세로의 길이는 도수다. 가로의 길이가 모두 같으므로 직사각형의 넓이는 도수에 정비례한다.'] },
      { k: 'rule', h: '상대도수',
        f: ['zgrid', { top: ['도수', '상대도수'], left: ['50 ~ 60', '60 ~ 70', '70 ~ 80', '80 ~ 90', '90 ~ 100', '합계'], tl: '점수', z: 13, cw: 76, ch: 24, lw: 74, cell: function (r, c) { return [['2', '0.1'], ['5', '0.25'], ['8', '0.4'], ['4', '0.2'], ['1', '0.05'], ['20', '1']][r][c]; }, on: function (r, c) { return r === 5; } }],
        box: ['(상대도수) = ' + fr('그 계급의 도수', '도수의 총합'), '상대도수의 합은 언제나 1 이다.', '(도수) = (도수의 총합) × (상대도수)'],
        ex: ['20명 가운데 8명이 속한 계급의 상대도수는 ' + fr('8', '20') + ' = 0.4'],
        t: ['전체 수가 다른 두 집단을 비교할 때 쓴다. 20명 가운데 8명과 50명 가운데 15명은 도수만으로는 비교할 수 없다. 상대도수로 바꾸면 0.4 와 0.3 이므로 앞의 집단에서 차지하는 비율이 더 높다.'] },
      { k: 'walk', h: '상대도수로 도수 구하기', q: '도수의 총합이 40 인 도수분포표에서 어떤 계급의 상대도수가 0.15 일 때, 이 계급의 도수는?',
        steps: [['(도수) = (도수의 총합) × (상대도수)', '상대도수는 도수를 도수의 총합으로 나눈 값이다. 거꾸로 도수의 총합을 곱하면 도수가 된다.'], ['40 × 0.15 = 6', '40 의 0.1 은 4, 0.05 는 2 이므로 더하면 6 이다.']], a: '6',
        ask: ['이 계급의 도수가 10 이라면 상대도수는?', fr('10', '40') + ' = 0.25 다.'] },
      { k: 'see', h: '산점도와 상관관계', f: Z1DSC, ctl: { k: 'tabs', o: ['양의 상관관계', '음의 상관관계', '상관관계가 없다'], v: 0 },
        cap: function (v) { return ['x 의 값이 커질수록 y 의 값도 대체로 커진다. 점들이 오른쪽 위로 향하는 띠 모양이다.', 'x 의 값이 커질수록 y 의 값은 대체로 작아진다. 점들이 오른쪽 아래로 향하는 띠 모양이다.', 'x 의 값이 커질 때 y 의 값이 커지는지 작아지는지 분명하지 않다. 점들이 흩어져 있다.'][v]; },
        t: ['한 사람의 키와 몸무게처럼 짝을 이루는 두 값을 순서쌍으로 보고 좌표평면 위에 점으로 찍은 그림을 <b>산점도</b>라고 한다.', '한쪽 값이 커질 때 다른 쪽 값이 대체로 커지거나 작아지는 관계가 있으면 두 값 사이에 <b>상관관계</b>가 있다고 한다.'] },
      { k: 'trap', h: '늘어놓지 않고 가운데를 고르는 실수',
        f: ['zrow', { rows: [{ it: ['7', '2', '9', '4', '5'], gap: 40, z: 16, box: 1, c: 'k k r k k', sp: 10 }, { it: ['2', '4', '5', '7', '9'], gap: 40, z: 16, box: 1, c: 'k k b k k', grp: [[2, 2, '중앙값', 'b']] }] }],
        bad: '자료 7, 2, 9, 4, 5 의 중앙값은 한가운데에 적힌 9 이다.', good: '중앙값은 크기순으로 늘어놓았을 때 한가운데에 있는 값이다. 2, 4, 5, 7, 9 로 늘어놓으면 중앙값은 5 다.' }
    ] };

  // ════════ Z1 중학 수학 보충 3: 이미 있는 주제에 덧붙이는 카드 (수와 식 · 함수) ════════
  var Z1CM = '<span class="up">cm</span>';
  var Z1ABS = ['znum', { min: -5, max: 5, pts: [[-3, 'r', '−3'], [3, 'b', '3']], dist: [[-3, 0, 'r', '3'], [0, 3, 'b', '3']] }];

  // ── 음수와 분수의 계산: 절댓값, 섞여 있는 계산 (중1) ──
  Z1ADD.int = [
    { k: 'word', h: '절댓값: 0 에서 떨어진 거리', f: Z1ABS,
      cap: '−3 과 3 은 0 에서 똑같이 3 만큼 떨어져 있다.',
      rows: [['0 에서 떨어진 거리', '절댓값'], ['3 의 절댓값', '|3| = 3'], ['−3 의 절댓값', '|−3| = 3']],
      t: ['수직선에서 0 을 나타내는 점과 어떤 수를 나타내는 점 사이의 거리를 그 수의 <b>절댓값</b>이라고 한다. 거리이므로 절댓값은 음수가 될 수 없다.', '절댓값이 3 인 수는 3 과 −3 으로 둘이다. 절댓값이 0 인 수는 0 하나뿐이다.', '음수끼리는 절댓값이 큰 수가 더 작다. −5 는 −2 보다 0 에서 더 멀리 왼쪽에 있으므로 ' + TN('−5 < −2') + ' 이다.'] },
    { k: 'rule', h: '섞여 있는 계산의 차례',
      f: ['zrow', { rows: [{ it: ['(−2)^3', '×', '3', '−', '12', '÷', '(−4)'], gap: 36, z: 17, c: 'r k k k k k k', grp: [[0, 0, '맨 먼저', 'r']], sp: 2 }, { it: ['(−8)', '×', '3', '−', '12', '÷', '(−4)'], gap: 36, z: 17, c: 'b b b k b b b', grp: [[0, 2, '−24', 'b'], [4, 6, '−3', 'b']] }] }],
      cap: '거듭제곱을 먼저 계산하고, 그다음 곱셈과 나눗셈을 계산한다. 뺄셈은 맨 마지막이다.',
      box: ['거듭제곱이 있으면 거듭제곱을 가장 먼저 계산한다.', '괄호가 있으면 괄호 안을 먼저 계산한다.', '곱셈과 나눗셈을 덧셈과 뺄셈보다 먼저 계산한다.'],
      ex: [TN('(−2)^3 × 3 − 12 ÷ (−4)'), TN('= (−8) × 3 − 12 ÷ (−4)'), TN('= −24 − (−3) = −24 + 3 = −21')],
      t: ['차례를 바꾸면 값이 달라진다. ' + TN('2 + 3 × 4') + ' 는 곱셈을 먼저 해서 14 이다. 앞에서부터 차례로 계산한 20 은 틀린 값이다.'] }
  ];
  Z1TY.int = ['absv', 'mixc'];

  // ── 거듭제곱과 지수법칙: 단항식의 곱셈과 나눗셈, 다항식의 덧셈과 뺄셈 (중2) ──
  Z1ADD.pow = [
    { k: 'rule', h: '단항식의 곱셈과 나눗셈',
      t0: [TN('3x^2y') + ' 처럼 수와 문자의 곱으로만 된 식을 <b>단항식</b>이라고 한다.'],
      f: ['zrow', { rows: [{ it: ['6x^2y', '×', '2xy^2'], gap: 62, z: 18, c: 'k k k', sp: 2 }, { it: ['6 × 2', 'x^2 × x', 'y × y^2'], gap: 88, z: 16, c: 'r b g', grp: [[0, 0, '12', 'r'], [1, 1, 'x^3', 'b'], [2, 2, 'y^3', 'g']] }] }],
      cap: '수는 수끼리, x 는 x 끼리, y 는 y 끼리 모아서 곱한다.',
      box: ['수는 수끼리, 같은 문자는 같은 문자끼리 계산한다.', '곱하면 지수를 더하고, 나누면 지수를 뺀다.', '나눗셈은 분수 꼴로 고쳐서 약분해도 된다.'],
      ex: [TN('6x^2y × 2xy^2 = 12x^3y^3'), TN('12x^3y^3 ÷ 4xy = 3x^2y^2')],
      t: ['부호는 맨 먼저 정한다. 곱하거나 나누는 음수가 홀수 개이면 −, 짝수 개이면 + 이다.', '단항식 하나, 또는 여러 단항식의 합으로 된 식을 <b>다항식</b>이라고 한다. ' + TN('3x − y') + ' 는 항이 2개인 다항식이다.'] },
    { k: 'walk', h: '다항식의 덧셈과 뺄셈', q: TN('2(3x − y) − 3(x − 2y)') + ' 를 간단히 하면?',
      f: ['zrow', { rows: [{ it: ['2(3x − y)', '−', '3(x − 2y)'], gap: 84, z: 17, c: 'k k k', grp: [[0, 0, '6x − 2y', 'b'], [2, 2, '3x − 6y', 'r']] }] }],
      steps: [['6x − 2y − 3x + 6y', '괄호 앞의 수를 괄호 안의 모든 항에 곱한다(분배법칙). 뒤의 괄호에는 −3 을 곱하므로 −3 × (−2y) = +6y 이다.'], ['(6 − 3)x + (−2 + 6)y', '6x 와 −3x 처럼 문자 부분이 같은 항을 <b>동류항</b>이라고 한다. 동류항끼리 모은다.'], ['3x + 4y', '계수끼리 계산한다.']], a: '3x + 4y',
      ask: ['괄호 앞이 − 일 때 가장 많이 하는 실수는?', '괄호 안의 첫 항에만 − 를 곱하는 것이다. −3(x − 2y) 는 −3x − 2y 가 아니라 −3x + 6y 이다.'] }
  ];
  Z1TY.pow = ['mono', 'polyadd'];

  // ── 제곱근: 무리수와 실수, 제곱하고 근호를 씌운 수 (중3) ──
  Z1ADD.sqrt = [
    { k: 'word', h: '무리수와 실수',
      f: ['znum', { min: 0, max: 3, pts: [[1, 'k', '√1'], [1.414, 'r', '√2'], [1.732, 'r', '√3'], [2, 'k', '√4']] }],
      cap: '√1 = 1, √4 = 2 는 유리수다. 그 사이의 √2, √3 은 분수로 나타낼 수 없다.',
      rows: [['분수로 쓸 수 있다', '유리수'], ['분수로 쓸 수 없다', '무리수'], ['위의 둘을 통틀어', '실수']],
      t: [NB(rt('2') + ' = 1.41421356…') + ' 처럼 무리수를 소수로 나타내면 되풀이되는 마디 없이 끝없이 이어진다. 곧 순환소수가 아닌 무한소수다.', '근호가 있다고 모두 무리수는 아니다. ' + NB(rt('9') + ' = 3') + ' 처럼 근호를 쓰지 않고 나타낼 수 있으면 유리수다.', '수직선은 유리수와 무리수, 곧 실수를 나타내는 점으로 빈틈없이 채워진다.'] },
    { k: 'rule', h: '제곱하고 근호를 씌운 수', f: Z1ABS,
      cap: '−3 을 제곱해도, 3 을 제곱해도 9 다. √9 는 그 가운데 양수인 3 이다.',
      box: [T('a ≥ 0 이면 ') + NB(rt(sq('a')) + ' = a'), T('a < 0 이면 ') + NB(rt(sq('a')) + ' = −a'), '어느 쪽이든 ' + rt(sq('a')) + ' 은 a 의 절댓값이다.'],
      ex: [NB(rt('(−3)<sup>2</sup>') + ' = ' + rt('9') + ' = 3'), NB('(' + rt('3') + ')<sup>2</sup> = 3') + ', ' + NB('(−' + rt('3') + ')<sup>2</sup> = 3')],
      t: ['근호가 붙은 수는 음수가 될 수 없다. 그래서 ' + rt('(−3)<sup>2</sup>') + ' 은 −3 이 아니라 3 이다.', T('a 가 음수일 때 −a 는 양수다. a = −3 이면 −a = 3 이다.')] }
  ];
  Z1TY.sqrt = ['irrc', 'sqabs'];

  // ── 이차방정식: 완전제곱식으로 풀기, 중근, 활용 (중3) ──
  Z1ADD.quad = [
    { k: 'walk', h: '완전제곱식으로 고쳐서 풀기', q: '이차방정식 ' + NB(X2 + ' + 6x + 2 = 0') + ' 의 근은?',
      f: ['zarea', { cols: [['x', 84], ['3', 46]], rows: [['x', 84], ['3', 46]], cells: [['x^2', '3x'], ['3x', '9']], fc: [['b', 'a'], ['a', 'r']], tot: 'x^2 + 6x + 9 = (x + 3)^2' }],
      steps: [[X2 + ' + 6x = −2', '상수항 2 를 오른쪽으로 이항한다.'], [X2 + ' + 6x + 9 = −2 + 9', 'x 의 계수 6 의 절반은 3 이고, 3 의 제곱은 9 다. 그림의 빈 귀퉁이를 채우는 9 를 양쪽에 더한다.'], ['(x + 3)<sup>2</sup> = 7', '왼쪽이 어떤 식의 제곱이 되었다. 이런 식을 <b>완전제곱식</b>이라고 한다.'], ['x + 3 = ±' + rt('7'), '제곱해서 7 이 되는 수는 ' + rt('7') + ' 과 −' + rt('7') + ' 이다.'], ['x = −3 ± ' + rt('7'), '3 을 오른쪽으로 이항한다.']], a: 'x = −3 ± ' + rt('7'),
      ask: ['왜 하필 9 를 더할까?', '(x + 3)<sup>2</sup> = ' + X2 + ' + 6x + 9 이기 때문이다. x 의 계수의 절반을 제곱한 수를 더하면 언제나 완전제곱식이 된다.'] },
    { k: 'rule', h: '중근: 두 근이 겹칠 때',
      f: ['zplane', { x: [-1, 7], y: [-2, 7], h: 200, grid: 1, xt: [3], yt: [], fs: [{ f: function (x) { return (x - 3) * (x - 3); }, c: 'b', w: 2.2 }], ps: [[3, 0, '', 'n', 'r']], tx: [[3, 4.6, 'y = (x − 3)^2', { c: 'b' }]] }],
      cap: '함수 y = (x − 3)<sup>2</sup> 의 그래프는 x축에 한 점에서 닿는다.',
      box: ['(x − 3)<sup>2</sup> = 0 의 근은 x = 3 하나뿐이다. 이런 근을 <b>중근</b>이라고 한다.', '(완전제곱식) = 0 꼴로 고쳐지면 중근을 가진다.', X2 + ' + ax + b = 0 이 중근을 가지면 ' + NB('b = (' + fr('a', '2') + ')<sup>2</sup>')],
      ex: [NB(X2 + ' − 6x + 9 = 0') + ' 은 ' + NB('(x − 3)<sup>2</sup> = 0') + ' 이므로 x = 3', NB(X2 + ' + 8x + k = 0') + ' 이 중근을 가지면 ' + NB('k = 4<sup>2</sup> = 16')],
      t: ['(x − 3)(x − 3) = 0 에서는 두 괄호가 같은 수 3 에서 0 이 된다. 두 근이 겹쳤다고 보아 중근이라고 부른다.'] },
    { k: 'walk', h: '이차방정식의 활용', q: '가로의 길이가 세로의 길이보다 3' + Z1CM + ' 더 긴 직사각형의 넓이가 40' + Z1CM + '<sup>2</sup> 일 때, 세로의 길이는 몇 ' + Z1CM + ' 인가?',
      f: ['zarea', { cols: [['x + 3', 150]], rows: [['x', 76]], cells: [['40']], fc: [['b']] }],
      steps: [['x(x + 3) = 40', '세로의 길이를 x 로 놓는다. 가로의 길이는 x + 3 이다. (가로) × (세로) 가 넓이다.'], [X2 + ' + 3x − 40 = 0', '괄호를 풀고 40 을 왼쪽으로 이항한다.'], ['(x − 5)(x + 8) = 0', '곱해서 −40, 더해서 3 인 두 수는 −5 와 8 이다.'], ['x = 5 또는 x = −8', '괄호마다 0 이 되는 값이다.'], ['x = 5', '길이는 양수이므로 −8 은 답이 될 수 없다.']], a: '5',
      ask: ['구한 값이 맞는지 어떻게 확인할까?', '세로의 길이가 5, 가로의 길이가 8 이면 넓이는 5 × 8 = 40 이다. 문제의 조건에 맞는다.'] }
  ];
  Z1TY.quad = ['qcs', 'qdbl', 'qword'];

  // ── 이차함수의 그래프: 축과 만나는 점, 식 구하기 (중3) ──
  Z1ADD.para = [
    { k: 'see', h: '그래프가 x축, y축과 만나는 점',
      f: ['zplane', { x: [-1.5, 5.5], y: [-2, 5], h: 214, grid: 1, xt: [1, 3], yt: [3], fs: [{ f: function (x) { return x * x - 4 * x + 3; }, c: 'b', w: 2.2 }], ps: [[1, 0, '', 'nw', 'r'], [3, 0, '', 'ne', 'r'], [0, 3, '', 'e', 'g'], [2, -1, '(2, −1)', 's', 'k']] }],
      cap: '이차함수 y = ' + X2 + ' − 4x + 3 의 그래프. x축과 두 점 (1, 0), (3, 0) 에서, y축과 점 (0, 3) 에서 만난다.',
      box: ['x축과 만나는 점: y = 0 을 넣어 이차방정식을 푼다.', 'y축과 만나는 점: x = 0 을 넣는다. 상수항이 y절편이다.'],
      t: [NB(X2 + ' − 4x + 3 = 0') + ' 을 풀면 ' + NB('(x − 1)(x − 3) = 0') + ' 에서 x = 1 또는 x = 3 이다.', '포물선은 축에 대하여 대칭이다. 그래서 꼭짓점의 x좌표는 x축과 만나는 두 점의 한가운데인 2 이다.'] },
    { k: 'walk', h: '꼭짓점과 한 점으로 식 구하기', q: '꼭짓점의 좌표가 (1, −2) 이고 점 (3, 6) 을 지나는 포물선을 그래프로 하는 이차함수의 식은?',
      f: ['zplane', { x: [-3, 5], y: [-3, 8], h: 226, grid: 1, xt: [1, 3], yt: [6], fs: [{ f: function (x) { return 2 * (x - 1) * (x - 1) - 2; }, c: 'b', w: 2.2 }], ps: [[1, -2, '(1, −2)', 's', 'r'], [3, 6, '(3, 6)', 'e', 'b']] }],
      steps: [['y = a(x − 1)<sup>2</sup> − 2', '꼭짓점의 좌표 (1, −2) 를 넣는다. 아직 모르는 것은 a 뿐이다.'], ['6 = a × 2<sup>2</sup> − 2', '점 (3, 6) 을 지나므로 x = 3, y = 6 을 넣는다. 3 − 1 = 2 이다.'], ['4a = 8, a = 2', '−2 를 이항하고 양쪽을 4 로 나눈다.'], ['y = 2(x − 1)<sup>2</sup> − 2', '구한 a 의 값을 넣는다.']], a: 'y = 2(x − 1)<sup>2</sup> − 2',
      ask: ['a 가 양수인 것을 그림에서 미리 알 수 있을까?', T('지나는 점 (3, 6) 이 꼭짓점 (1, −2) 보다 위에 있다. 꼭짓점이 가장 낮은 점이므로 그래프는 아래로 볼록하고 a > 0 이다.')] }
  ];
  Z1TY.para = ['pfind', 'pxint'];

  // ════════ Z1 중학 수학 보충 3: 이미 있는 주제에 덧붙이는 카드 (도형 · 확률) ════════
  var Z1FDG = function (v) {
    var n = v + 4, nm = 'ABCDEF'.slice(0, n), P = {}, N = {}, k, j, sg = [];
    for (k = 0; k < n; k++) { var t = 2 * Math.PI * k / n, sx = Math.sin(t), cy = -Math.cos(t); P[nm.charAt(k)] = [Math.round(150 + 64 * sx), Math.round(88 + 64 * cy)]; N[nm.charAt(k)] = (cy < -0.5 ? 'n' : cy > 0.5 ? 's' : '') + (sx > 0.3 ? 'e' : sx < -0.3 ? 'w' : '') || 'n'; }
    for (k = 1; k < n; k++) for (j = k + 2; j < n; j++) sg.push([nm.charAt(k) + nm.charAt(j), 'b', 1]);
    for (k = 2; k < n - 1; k++) sg.push(['A' + nm.charAt(k), 'r', 0, 2.3]);
    return ['zgeo', { h: 176, P: P, poly: [[nm, 'k', 'y']], sg: sg, dot: 'A', nm: N }];
  };
  var Z1FBX = function (v) {
    var hid = { AE: 1, EF: 1, EH: 1 }, on = [{ AB: 1, CD: 1, BF: 1, CG: 1 }, { AD: 1, FG: 1, EH: 1 }, { AE: 1, DH: 1, EF: 1, GH: 1 }][v];
    var sg = ['AB', 'CD', 'AD', 'BF', 'CG', 'DH', 'FG', 'GH', 'AE', 'EF', 'EH'].map(function (e) { return [e, on[e] ? 'b' : 'k', hid[e] ? 1 : 0, on[e] ? 2.8 : 1.4]; });
    sg.push(['BC', 'r', 0, 2.8]);
    return ['zgeo', { h: 170, P: { A: [112, 30], B: [70, 66], C: [200, 66], D: [242, 30], E: [112, 112], F: [70, 148], G: [200, 148], H: [242, 112] }, sg: sg, nm: { A: 'nw', B: 'w', C: 'se', D: 'ne', E: 'ne', F: 'sw', G: 'se', H: 'e' } }];
  };
  var Z1FTC = function (v) {
    return ['zgeo', [{ h: 160, poly: [[[[130.8, 50.7], [70, 140], [232, 140]], 'k', 'y']], len: [[[[130.8, 50.7], [70, 140]], '4', 'b'], [[[232, 140], [130.8, 50.7]], '5', 'b'], [[[70, 140], [232, 140]], '6', 'r']] },
      { h: 160, sg: [[[[70, 140], [232, 140]], 'k', 0, 2.2], [[[70, 140], [111.4, 105.3]], 'b', 0, 2.2], [[[232, 140], [170, 87.9]], 'b', 0, 2.2], [[[111.4, 105.3], [170, 87.9]], 'r', 1]], len: [[[[70, 140], [111.4, 105.3]], '2', 'b', -1], [[[232, 140], [170, 87.9]], '3', 'b'], [[[70, 140], [232, 140]], '6', 'r']], tx: [[138, 82, '닿지 않는다', { c: 'r', z: 12 }]] }][v]];
  };
  var Z1FPH = function (v) {
    var b = [[85, 140], [195, 140], [225, 112], [115, 112]], ap = [155, 28], t, sg = [], k;
    var E = function (p, q, h) { sg.push([[p, q], 'k', h ? 1 : 0, h ? 1.3 : 1.7]); };
    if (v === 0) t = b.map(function (p) { return [p[0], p[1] - 80]; });
    if (v === 2) t = b.map(function (p) { return [(p[0] + ap[0]) / 2, (p[1] + ap[1]) / 2]; });
    for (k = 0; k < 4; k++) { E(b[k], b[(k + 1) % 4], k >= 2); if (t) { E(t[k], t[(k + 1) % 4], 0); E(b[k], t[k], k === 3); } else E(b[k], ap, k === 3); }
    return ['zgeo', { h: 158, poly: [[t ? [b[0], b[1], t[1], t[0]] : [b[0], b[1], ap], 'n', 'y']], sg: sg }];
  };
  var Z1FBAG = function () {
    var ci = [], k, x;
    for (k = 0; k < 5; k++) ci.push([[42 + k * 24, 78], 9.5, k < 3 ? 'r' : 'b', k < 3 ? 'r' : 'b']);
    for (k = 0; k < 4; k++) ci.push([[182 + k * 24, 78], 9.5, k < 2 ? 'r' : 'b', k < 2 ? 'r' : 'b']);
    ci.push([[218, 26], 9.5, 'r', 'r', 1]);
    return ['zgeo', { h: 128, poly: [[[[24, 56], [156, 56], [156, 100], [24, 100]], 'k', 'n'], [[[164, 56], [272, 56], [272, 100], [164, 100]], 'k', 'n']], ci: ci, tx: [[90, 120, '처음: 공 5개', { z: 12 }], [218, 120, '두 번째: 공 4개', { z: 12 }], [236, 30, '꺼낸 공', { c: 'r', z: 11.5, a: 's' }]] }];
  };

  // ── 각과 평행선: 대각선의 개수, 공간에서의 위치 관계 (중1) ──
  Z1ADD.ang = [
    { k: 'rule', h: '다각형의 대각선의 개수',
      t0: ['다각형에서 이웃하지 않는 두 꼭짓점을 이은 선분이 <b>대각선</b>이다.'],
      f: Z1FDG, ctl: { k: 'tabs', o: ['사각형', '오각형', '육각형'], v: 2 },
      cap: function (v) { return GU(['꼭짓점 A 에서 그을 수 있는 대각선은 1개, 사각형의 대각선은 모두 2개다.', '꼭짓점 A 에서 그을 수 있는 대각선은 2개, 오각형의 대각선은 모두 5개다.', '꼭짓점 A 에서 그을 수 있는 대각선은 3개, 육각형의 대각선은 모두 9개다.'][v]); },
      box: ['n각형의 한 꼭짓점에서 그을 수 있는 대각선의 개수: ' + NB('n − 3'), 'n각형의 대각선의 개수: ' + NB(fr('n(n − 3)', '2'))],
      ex: ['육각형의 한 꼭짓점에서 그을 수 있는 대각선: ' + NB('6 − 3 = 3') + ' (개)', '육각형의 대각선: ' + NB(fr('6 × 3', '2') + ' = 9') + ' (개)'],
      t: ['한 꼭짓점에서는 자기 자신과 이웃한 두 꼭짓점으로 대각선을 그을 수 없다. 이 3개를 뺀 나머지 ' + NB('n − 3') + ' 개의 꼭짓점으로만 그을 수 있다.', GU('꼭짓점 n개에서 ' + NB('n − 3') + ' 개씩 그으면 ' + NB('n(n − 3)') + ' 개다. 그런데 대각선 AC 는 점 A 에서 한 번, 점 C 에서 한 번, 모두 두 번 세었다. 그래서 2 로 나눈다.')] },
    { k: 'see', h: '공간에서 두 직선의 위치 관계',
      t0: ['직육면체의 모서리 가운데 빨간 모서리와 만나지도 않고 평행하지도 않은 것이 있다.'],
      f: Z1FBX, ctl: { k: 'tabs', o: ['만난다', '평행하다', '꼬인 위치'], v: 2 },
      cap: function (v) { return GU(['모서리 BC 와 한 점에서 만나는 모서리: AB, CD, BF, CG', '모서리 BC 와 평행한 모서리: AD, FG, EH', '모서리 BC 와 꼬인 위치에 있는 모서리: AE, DH, EF, GH'][v]); },
      box: ['공간에서 두 직선은 셋 가운데 하나다.', '한 점에서 만난다.', '평행하다.', '<b>꼬인 위치</b>에 있다: 만나지도 않고 평행하지도 않다.'],
      t: ['한 평면 위의 두 직선은 만나거나 평행하다. 공간에서는 만나지도 않고 평행하지도 않은 경우가 하나 더 있다. 이때 두 직선이 <b>꼬인 위치</b>에 있다고 한다.', '꼬인 위치에 있는 두 직선은 한 평면 위에 있지 않다. 육교와 그 아래의 도로처럼 서로 엇갈려 지나간다.', GU('직육면체의 모서리는 12개다. 모서리 BC 를 빼면 11개이고, ') + NB('4 + 3 + 4 = 11') + ' 로 빠짐없이 나뉜다.'] }
  ];
  Z1TY.ang = ['diag'];

  // ── 삼각형의 합동: 삼각형이 될 조건 (중1) ──
  Z1ADD.cong = [
    { k: 'rule', h: '삼각형이 될 조건',
      t0: ['길이가 2, 3, 6 인 막대 3개로는 삼각형을 만들 수 없다. 짧은 두 막대를 다 펴도 서로 닿지 않기 때문이다.'],
      f: Z1FTC, ctl: { k: 'tabs', o: ['삼각형이 된다', '되지 않는다'], v: 0 },
      cap: function (v) { return ['가장 긴 변의 길이 6 이 ' + NB('4 + 5 = 9') + ' 보다 작다. 두 변이 만나 삼각형이 된다.', '가장 긴 변의 길이 6 이 ' + NB('2 + 3 = 5') + ' 보다 크다. 두 변이 서로 닿지 않는다.'][v]; },
      box: ['(가장 긴 변의 길이) &lt; (나머지 두 변의 길이의 합)'],
      ex: ['4, 5, 6: ' + TN('6 < 4 + 5') + ' 이므로 삼각형이 된다.', '2, 3, 6: ' + TN('6 > 2 + 3') + ' 이므로 삼각형이 될 수 없다.', '2, 4, 6: ' + TN('6 = 2 + 4') + ' 이므로 삼각형이 될 수 없다.'],
      t: ['두 변의 길이의 합이 가장 긴 변의 길이와 같으면 두 변이 긴 변 위에 납작하게 포개진다. 이때도 삼각형이 아니다.', '가장 긴 변 하나만 확인하면 된다. 나머지 두 변은 가장 긴 변보다 짧아서, 다른 변에 무엇을 더해도 그 합보다 작다.'] }
  ];
  Z1TY.cong = ['tricond'];

  // ── 삼각형과 사각형의 성질: 외심과 내심의 활용 (중2) ──
  Z1ADD.tq = [
    { k: 'walk', h: '외심에서 각 구하기', q: GU('점 O 가 △ABC 의 외심이고 ∠OBC = 25° 일 때, ∠A 의 크기는?'),
      f: ['zgeo', { h: 212, P: { A: [127.2, 24.4], B: [70, 147], C: [230, 147], O: [150, 109.7] }, ci: [['O', 88.3, 'y']], poly: [['ABC', 'k', 'n']], sg: [['OB', 'r'], ['OC', 'r'], ['OA', 'r', 1]], ang: [['OBC', '25°', 'b', 26, 43]], tk: [['OA', 1, 'r'], ['OB', 1, 'r'], ['OC', 1, 'r']], dot: 'O', nm: { A: 'n', B: 'sw', C: 'se', O: 'ne' } }],
      steps: [[GU('[OA] = [OB] = [OC]'), '외심에서 세 꼭짓점에 이르는 거리는 같다.'], [GU('∠OCB = ∠OBC = 25°'), GU('△OBC 는 이등변삼각형이다. 이등변삼각형의 두 밑각의 크기는 같다.')], [GU('∠OAB = ∠OBA, ∠OAC = ∠OCA'), GU('△OAB, △OCA 도 이등변삼각형이다.')], [GU('2 × ∠A + 2 × 25° = 180°'), GU('△ABC 의 세 내각의 크기의 합은 180° 이다. ∠OAB 와 ∠OAC 의 크기의 합이 ∠A 의 크기이고, 크기가 같은 각이 둘씩 있다.')], [GU('∠A = 65°'), GU('2 × ∠A = 130° 이다.')]], a: '65°',
      ask: [GU('∠BOC 의 크기는 얼마일까?'), GU('△OBC 에서 180° − 2 × 25° = 130° 이다. ∠A 의 크기 65° 의 2배다.')] },
    { k: 'walk', h: '내접원의 반지름의 길이', q: '세 변의 길이가 6, 8, 10 인 직각삼각형의 내접원의 반지름의 길이는?',
      f: ['zgeo', { h: 172, P: { A: [80, 32], B: [80, 140], C: [224, 140], I: [116, 104] }, ci: [['I', 36, 'y']], poly: [['ABC', 'k', 'n']], sg: [['IA', 'g', 1], ['IB', 'g', 1], ['IC', 'g', 1], [[[116, 104], [116, 140]], 'r'], [[[116, 104], [80, 104]], 'r'], [[[116, 104], [137.6, 75.2]], 'r']], rt: ['ABC'], len: [['AB', '6'], ['BC', '8'], ['CA', '10']], tx: [[123, 127, 'r', { c: 'r', b: 1, z: 12.5 }], [98, 99, 'r', { c: 'r', b: 1, z: 12.5 }], [134, 94, 'r', { c: 'r', b: 1, z: 12.5 }]], dot: 'I', nm: { A: 'n', B: 'sw', C: 'se', I: 'n' } }],
      steps: [[NB(fr('1', '2') + ' × 6 × 8 = 24'), '삼각형의 넓이부터 구한다. 직각을 낀 두 변의 길이가 6, 8 이다.'], ['세 삼각형의 높이는 모두 r', GU('내심 I 와 세 꼭짓점을 이으면 삼각형 3개로 나뉜다. 내심에서 세 변에 이르는 거리는 모두 내접원의 반지름의 길이 r 이다.')], [NB(fr('1', '2') + ' × r × (6 + 8 + 10) = 12r'), '세 삼각형의 넓이의 합이다. 밑변의 길이가 6, 8, 10 이고 높이가 모두 r 이다.'], ['12r = 24, r = 2', '두 가지 방법으로 구한 넓이는 같다.']], a: '2',
      ask: ['직각삼각형이 아니어도 이 방법을 쓸 수 있을까?', '쓸 수 있다. 어떤 삼각형이든 내심과 세 꼭짓점을 이으면 높이가 r 인 삼각형 3개로 나뉜다. 넓이와 세 변의 길이를 알면 r 을 구할 수 있다.'] }
  ];
  Z1TY.tq = ['ocen', 'icen'];

  // ── 도형의 닮음: 삼각형의 무게중심 (중2) ──
  Z1ADD.simi = [
    { k: 'see', h: '삼각형의 무게중심',
      t0: ['삼각형 모양의 판을 손가락 하나로 받쳐서 수평을 잡을 수 있는 점이 있다.'],
      f: ['zgeo', { h: 168, P: { A: [150, 22], B: [60, 140], C: [250, 140], D: [155, 140], E: [200, 81], F: [105, 81], G: [153.3, 100.7] }, poly: [['ABC', 'k', 'n']], sg: [['AD', 'r', 0, 2.2], ['BE', 'b'], ['CF', 'b'], ['FE', 'g', 1]], tk: [['BD', 1], ['DC', 1], ['AF', 2], ['FB', 2], ['AE', 3], ['EC', 3]], tx: [[161, 72, '2', { c: 'r', b: 1, z: 13 }], [164, 128, '1', { c: 'r', b: 1, z: 13 }]], dot: 'GD', nm: { A: 'n', B: 'sw', C: 'se', D: 's', E: 'ne', F: 'nw', G: 'ne' } }],
      cap: GU('세 중선 AD, BE, CF 가 한 점 G 에서 만난다.'),
      box: ['삼각형의 세 중선은 한 점에서 만난다. 이 점이 <b>무게중심</b>이다.', '무게중심은 세 중선의 길이를 각 꼭짓점으로부터 ' + NB('2 : 1') + ' 로 나눈다.'],
      t: [GU('꼭짓점과 그 대변의 중점을 이은 선분이 <b>중선</b>이다. 점 D 가 변 BC 의 중점이므로 선분 AD 가 중선이다.'), GU('[AG] : [GD] = 2 : 1 이다. [AD] = 6 이면 [AG] = 4, [GD] = 2 이다.'), GU('까닭은 닮음이다. 두 변의 중점 F, E 를 이은 선분 FE 는 변 BC 와 평행하고 길이는 그 절반이다. 그래서 △GBC 와 △GEF 는 닮음비가 2 : 1 인 닮은 삼각형이고, [BG] : [GE] = 2 : 1 이다. 다른 중선도 마찬가지다.'), '중선은 삼각형의 넓이를 반으로 나눈다. 밑변의 길이가 같고 높이가 같은 두 삼각형이 되기 때문이다.'] }
  ];
  Z1TY.simi = ['gcen'];

  // ── 피타고라스 정리와 삼각비: 삼각형의 넓이 (중3) ──
  Z1ADD.trig = [
    { k: 'rule', h: '삼각비로 삼각형의 넓이 구하기',
      f: ['zgeo', { h: 170, P: { A: [60, 140], B: [159.6, 56.4], C: [240, 140], H: [159.6, 140] }, poly: [['ABC', 'k', 'y']], sg: [['BH', 'r', 1]], rt: ['BHC'], ang: [['CAB', '', 'b', 24]], len: [['AB', 'c', 'b', -1], ['BH', 'h', 'r', -1]], tx: [[108, 157, 'b', { c: 'b', b: 1, z: 13 }]], nm: { A: 'sw', B: 'n', C: 'se', H: 's' } }],
      cap: GU('꼭짓점 B 에서 변 AC 에 내린 수선의 길이 h 가 높이다.'),
      box: ['두 변의 길이가 b, c 이고 그 끼인각 A 가 예각인 삼각형의 넓이', NB(fr('1', '2') + 'bc sin A')],
      ex: [GU('[AB] = 4, [AC] = 6, ∠A = 30° 인 △ABC 의 넓이'), NB(fr('1', '2') + ' × 6 × 4 × sin 30°'), NB('= ' + fr('1', '2') + ' × 6 × 4 × ' + fr('1', '2') + ' = 6')],
      t: [GU('높이를 모르면 삼각비로 만든다. 직각삼각형 ABH 에서 ') + NB('sin A = ' + fr('h', 'c')) + ' 이므로 ' + NB('h = c sin A') + ' 이다.', '밑변의 길이가 b, 높이가 ' + NB('c sin A') + ' 이므로 넓이는 ' + NB(fr('1', '2') + ' × b × c sin A') + ' 이다.', '두 변의 길이와 그 끼인각을 알 때 쓴다. 30°, 45°, 60° 의 sin 값을 바로 넣을 수 있어야 한다.'] }
  ];
  Z1TY.trig = ['triar'];

  // ── 입체도형: 다면체와 회전체 (중1) ──
  Z1ADD.solid = [
    { k: 'word', h: '다면체와 회전체',
      f: Z1FPH, ctl: { k: 'tabs', o: ['사각기둥', '사각뿔', '사각뿔대'], v: 0 },
      cap: function (v) { return ['사각기둥: 면 6개, 꼭짓점 8개, 모서리 12개', '사각뿔: 면 5개, 꼭짓점 5개, 모서리 8개', '사각뿔대: 면 6개, 꼭짓점 8개, 모서리 12개'][v]; },
      rows: [['면이 모두 다각형', '다면체'], ['돌려서 만든다', '회전체']],
      box: ['n각기둥과 n각뿔대<br>면 ' + NB('n + 2') + ', 꼭짓점 2n, 모서리 3n', 'n각뿔<br>면 ' + NB('n + 1') + ', 꼭짓점 ' + NB('n + 1') + ', 모서리 2n'],
      t: ['각기둥, 각뿔, 각뿔대처럼 다각형인 면으로만 둘러싸인 입체도형이 <b>다면체</b>다. 각뿔대는 각뿔을 밑면에 평행한 평면으로 잘랐을 때 아래쪽에 남는 입체도형이다.', '원기둥, 원뿔, 구처럼 평면도형을 한 직선을 축으로 하여 1회전 시킬 때 생기는 입체도형이 <b>회전체</b>다. 직사각형을 돌리면 원기둥, 직각삼각형을 돌리면 원뿔, 반원을 돌리면 구가 된다.', '개수는 밑면과 옆면을 따로 세면 된다. 오각기둥은 두 밑면에 꼭짓점이 5개씩 있어 꼭짓점이 10개, 모서리는 두 밑면에 5개씩과 옆면 사이에 5개가 있어 15개다.'] }
  ];
  Z1TY.solid = ['polyh'];

  // ── 경우의 수와 확률: 일어나지 않을 확률, 잇달아 꺼내기 (중2) ──
  Z1ADD.prob = [
    { k: 'rule', h: '일어나지 않을 확률',
      f: ['zgrid', { top: ['1', '2', '3', '4', '5', '6'], left: ['1', '2', '3', '4', '5', '6'], tl: '', cw: 32, ch: 22, lw: 30, cell: function () { return ''; }, on: function (r, c) { return r === c; } }],
      cap: '색칠한 6칸이 두 눈의 수가 같은 경우다. 나머지 30칸이 두 눈의 수가 서로 다른 경우다.',
      box: ['어떤 일이 일어날 확률이 p 이면', '그 일이 일어나지 않을 확률은 ' + NB('1 − p')],
      ex: ['서로 다른 주사위 2개를 던질 때, 두 눈의 수가 서로 다를 확률', '두 눈의 수가 같을 확률: ' + NB(fr('6', '36') + ' = ' + fr('1', '6')), '두 눈의 수가 서로 다를 확률: ' + NB('1 − ' + fr('1', '6') + ' = ' + fr('5', '6'))],
      t: ['일어나는 경우와 일어나지 않는 경우를 합치면 전체다. 그래서 두 확률의 합은 1 이다.', '「적어도 하나」를 물으면 이 방법이 빠르다. 동전 3개를 던지면 경우는 모두 ' + NB('2 × 2 × 2 = 8') + '가지이고, 모두 뒷면인 경우는 1가지다. 적어도 하나가 앞면일 확률은 ' + NB('1 − ' + fr('1', '8') + ' = ' + fr('7', '8')) + ' 이다.'] },
    { k: 'walk', h: '꺼낸 것을 다시 넣지 않을 때', q: '주머니에 빨간 공 3개와 파란 공 2개가 들어 있다. 이 주머니에서 공을 1개씩 2번 꺼낼 때, 2개 모두 빨간 공일 확률은? (단, 꺼낸 공은 다시 넣지 않는다.)',
      f: Z1FBAG(),
      steps: [[fr('3', '5'), '처음에 빨간 공이 나올 확률이다. 공 5개 가운데 빨간 공이 3개다.'], [fr('2', '4'), '두 번째에 빨간 공이 나올 확률이다. 꺼낸 공을 다시 넣지 않으므로 공은 4개, 빨간 공은 2개 남는다.'], [NB(fr('3', '5') + ' × ' + fr('2', '4') + ' = ' + fr('6', '20') + ' = ' + fr('3', '10')), '두 일이 잇달아 일어나므로 곱한다. 경우의 수로 세어도 같다. 꺼내는 경우는 모두 ' + NB('5 × 4 = 20') + '가지, 둘 다 빨간 공인 경우는 ' + NB('3 × 2 = 6') + '가지다.']], a: fr('3', '10'),
      ask: ['꺼낸 공을 다시 넣는다면 확률은 얼마일까?', '두 번째에도 공 5개 가운데 빨간 공이 3개다. ' + NB(fr('3', '5') + ' × ' + fr('3', '5') + ' = ' + fr('9', '25')) + ' 이다.'] }
  ];
  Z1TY.prob = ['pcomp', 'pseq'];

  /* 중학 수학의 차례: 수와 식 → 함수 → 도형 → 확률과 통계. 보충(z1c.js ~)의 새 주제는 교과서에서 배우는 자리에 끼운다 */
  (function () { var by = {}; Z1OLD.forEach(function (t) { by[t.id] = t; }); Object.keys(Z1GEO).forEach(function (k) { by[k] = Z1GEO[k]; }); Object.keys(Z1N).forEach(function (k) { by[Z1N[k].id] = Z1N[k]; });
    /* 덧붙일 카드는 마지막 카드가 trap 이면 그 앞에 끼운다 */
    Object.keys(Z1ADD).forEach(function (k) { var t = by[k], n = t.cards.length, at = t.cards[n - 1].k === 'trap' ? n - 1 : n; Array.prototype.splice.apply(t.cards, [at, 0].concat(Z1ADD[k])); });
    Object.keys(Z1TY).forEach(function (k) { Z1TY[k].forEach(function (g) { by[k].ty.push(g); by[k].chk.push('Z1.' + g); }); });
    L.add('Z1', ['pf', 'int', 'expr', 'luse', 'rat', 'pow', 'ineq', 'sys', 'fact', 'sqrt', 'coord', 'line', 'lfun', 'quad', 'para', 'ang', 'cong', 'tq', 'simi', 'trig', 'circ', 'solid', 'prob', 'rep', 'stat'].map(function (k) { if (!by[k]) throw new Error('Z1 ' + k); return by[k]; })); })();

  // ════════ Z2 공통수학1 다지기 ════════
  var X3 = pw('x', '3'), ALP = 'α', BET = 'β';
  var Z2F = function (x) { return x * x - 4 * x + 5; };
  var Z2REM = function (v) { var a = [1, 2, 4][v], y = Z2F(a); return ['zplane', { x: [-1, 5], y: [-1, 7], h: 196, grid: 1, xt: [1, 2, 3, 4], yt: [1, 2, 5], fs: [{ f: Z2F, c: 'b', w: 2.2 }], sg: [[a, 0, a, y, 'r', 1, 1.8], [0, y, a, y, 'r', 1, 1.2]], ps: [[a, y, '', 'n', 'r']], tx: [[2, 6.1, 'f(' + a + ') = ' + y, { c: 'r', b: 1, z: 14 }]] }]; };
  var Z2DISC = function (v) { var k = [3, 4, 5][v]; return ['zplane', { x: [-1, 5], y: [-2, 6], h: 186, grid: 1, xt: v === 1 ? [1, 3] : [1, 2, 3], yt: [2, 4], fs: [{ f: function (x) { return x * x - 4 * x + k; }, c: 'b', w: 2.2 }], ps: [[[1, 0, '', 'n', 'r'], [3, 0, '', 'n', 'r']], [[2, 0, '', 'n', 'r']], []][v], tx: [[2, 5.1, ['x축과 두 점에서 만난다', 'x축에 한 점에서 닿는다', 'x축과 만나지 않는다'][v], { c: 'r' }]] }]; };
  var Z2Q = function (x) { return (x - 1) * (x - 3); };
  var Z2QIN = function (v) { return ['zplane', { x: [-1, 5], y: [-2, 6], h: 190, grid: 1, xt: [1, 3], yt: [3], fill: v ? [{ f: Z2Q, a: -1, b: 1, c: 'r' }, { f: Z2Q, a: 3, b: 5, c: 'r' }] : [{ f: Z2Q, a: 1, b: 3, c: 'r' }], fs: [{ f: Z2Q, c: 'b', w: 2.2 }], sg: v ? [[-1, 0, 1, 0, 'r', 0, 4.2], [3, 0, 5, 0, 'r', 0, 4.2]] : [[1, 0, 3, 0, 'r', 0, 4.2]], ps: [[1, 0, '', 'n', 'r', 1], [3, 0, '', 'n', 'r', 1]], tx: [v ? [2, 4.7, 'x < 1 또는 x > 3', { c: 'r' }] : [2, 1.2, '1 < x < 3', { c: 'r', b: 1 }]] }]; };
  var Z2SEG = function (v) { return ['znum', { min: -1, max: 5, seg: [[[1, 3, 'r', 1, 1, '1 < x < 3']], [[1, 3, 'r', 0, 0, '1 ≤ x ≤ 3']], [[-9, 1, 'r', 0, 1, 'x < 1'], [3, 9, 'r', 1, 0, 'x > 3']], [[-9, 1, 'r', 0, 0, 'x ≤ 1'], [3, 9, 'r', 0, 0, 'x ≥ 3']]][v] }]; };
  var Z2ALL = function (v) { var k = v + 3; return ['zplane', { x: [-1, 5], y: [-2, 7], h: 196, grid: 1, xt: k === 4 ? [1, 3] : [1, 2, 3], yt: [2, 4], fs: [{ f: function (x) { return x * x - 4 * x + k; }, c: 'b', w: 2.2 }], sg: k === 3 ? [[1, 0, 3, 0, 'r', 0, 4.2]] : [], ps: [[2, k - 4, '', 'n', k > 4 ? 'g' : 'r']], tx: [[2, 6.1, '가장 낮은 곳의 높이 ' + sgn(k - 4), { c: k > 4 ? 'g' : 'r' }]] }]; };
  var Z2LIN = function (v) { return ['znum', { min: -1, max: 6, seg: [[[2, 9, 'b', 1, 0, 'x > 2']], [[2, 9, 'b', 0, 0, 'x ≥ 2']], [[-9, 2, 'r', 0, 1, 'x < 2']]][v] }]; };
  var Z2DST = function (v) { var c = [2, -5][v]; return ['znum', { min: c - 5, max: c + 5, pts: [[c - 3, 'r', ''], [c, 'k', '기준'], [c + 3, 'b', '']], dist: [[c - 3, c, 'r', '거리 3'], [c, c + 3, 'b', '거리 3']] }]; };
  var Z2ABI = function (v) { return ['znum', { min: -5, max: 5, seg: [[[-3, 3, 'r', 1, 1, '−3 < x < 3']], [[-3, 3, 'r', 0, 0, '−3 ≤ x ≤ 3']], [[-9, -3, 'r', 0, 1, 'x < −3'], [3, 9, 'r', 1, 0, 'x > 3']]][v] }]; };
  var Z2V = function (x) { return Math.abs(x - 2); };
  var Z2ABG = function (v) { return ['zplane', { x: [-3, 7], y: [-1, 6], h: 190, grid: 1, noO: 1, xt: [-1, 2, 5], yt: [], fs: [{ f: Z2V, c: 'b', w: 2.2 }, { f: function () { return 3; }, c: 'g', d: 1, w: 1.6 }].concat(v === 1 ? [{ f: Z2V, a: -1, b: 5, c: 'r', w: 3.4 }] : v === 2 ? [{ f: Z2V, a: -3, b: -1, c: 'r', w: 3.4 }, { f: Z2V, a: 5, b: 7, c: 'r', w: 3.4 }] : []), sg: v === 1 ? [[-1, 0, 5, 0, 'r', 0, 4.2]] : v === 2 ? [[-3, 0, -1, 0, 'r', 0, 4.2], [5, 0, 7, 0, 'r', 0, 4.2]] : [[-1, 0, -1, 3, 'r', 1, 1.3], [5, 0, 5, 3, 'r', 1, 1.3]], ps: [[-1, 3, '', 'n', 'r', v ? 1 : 0], [5, 3, '', 'n', 'r', v ? 1 : 0]], tx: [[6.9, 3, 'y = 3', { c: 'g', a: 'e', dy: 15 }], [2, 5.2, 'y = |x − 2|', { c: 'b' }]] }]; };
  var Z2SUM = function (v) { return v ? ['ztree', { a: ['버스 1', '버스 2'], b: ['1호선', '2호선', '3호선', '4호선'], an: '먼저 버스', bn: '이어서 지하철' }] : ['zballs', { it: 'bbrrrr', cap: '버스 2가지 또는 지하철 4가지' }]; };
  var Z2NM = ['가', '나', '다', '라', '마'];
  var Z2PAIR = function (v) { return ['zgrid', { top: Z2NM, left: Z2NM, cw: 40, ch: 22, lw: 30, z: 13, cell: function (r, c) { return r === c ? '' : Z2NM[r] + Z2NM[c]; }, on: function (r, c) { return v ? r < c : (r === 0 && c === 1) || (r === 1 && c === 0); } }]; };

  var Z2OLD = [
    { id: 'rem', n: '나머지정리와 인수정리', s: '나누지 않고 나머지를 안다', ty: ['remv', 'fthm'], chk: ['Z2.remv', 'Z2.fthm'],
      gist: { f: ['zrow', { rows: [{ it: ['f(x)', '=', '(x − a)', '×', 'Q(x)', '+', 'R'], gap: 40, z: 16, c: 'k k r k r k b', grp: [[2, 4, 'x = a 를 넣으면 0', 'r'], [6, 6, '나머지', 'b']] }] }], box: ['<b>나머지정리</b>: 다항식 f(x) 를 x − a 로 나누었을 때의 나머지는 ' + NB('f(a)') + ' 이다.', '<b>인수정리</b>: ' + NB('f(a) = 0') + ' 이면 f(x) 는 x − a 로 나누어떨어진다.'], t: ['x + 1 로 나눌 때는 x + 1 = 0 이 되는 x = −1 을 넣는다.'] },
      cards: [
        { k: 'hook', h: '나눗셈을 곱셈으로 다시 쓰기',
          t0: ['사탕 17개를 5개씩 묶으면 3묶음이 되고 2개가 남는다.', '이것을 곱셈으로 쓰면 ' + NB('17 = 5 × 3 + 2') + ' 이다. 5 가 <b>나누는 수</b>, 3 이 <b>몫</b>, 2 가 <b>나머지</b>다.'],
          f: ['zballs', { it: 'bbbbbbbbbbbbbbbrr', per: 5, r: 11, cap: '5개씩 3줄, 남은 것 2개' }],
          box: ['(나누어지는 수)<br>= (나누는 수) × (몫) + (나머지)'],
          t: ['나눗셈은 언제나 이렇게 곱셈으로 다시 쓸 수 있다. 식을 식으로 나눌 때도 똑같다.'] },
        { k: 'see', h: '식을 식으로 나눈다는 것',
          t0: [X2 + ' + 3x + 5 를 x + 1 로 나누어 보자. 아래 그림처럼 ' + NB('(x + 1)(x + 2) = ' + X2 + ' + 3x + 2') + ' 이므로, 여기에 3 을 더하면 처음 식이 된다.'],
          f: ['zarea', { cols: [['x', 84], ['2', 46]], rows: [['x', 84], ['1', 36]], cells: [['x^2', '2x'], ['x', '2']], fc: [['b', 'a'], ['a', 'r']], tot: '(x + 1)(x + 2) = x^2 + 3x + 2' }],
          cap: X2 + ' + 3x + 5 = (x + 1)(x + 2) + 3',
          rows: [['곱해진 식 가운데 나누는 식이 아닌 쪽 x + 2', '몫'], ['곱으로 채우고 남은 수 3', '나머지'], ['나머지가 0 일 때', '나누어떨어진다']] },
        { k: 'rule', h: '나머지정리',
          t0: ['다항식 f(x) 를 x − 1 로 나눈 몫을 Q(x), 나머지를 R 라 하자. 일차식으로 나누면 나머지는 수 하나다.'],
          f: ['zrow', { rows: [{ it: ['f(x)', '=', '(x − 1)', '×', 'Q(x)', '+', 'R'], gap: 40, z: 16, c: 'k k r k r k b', grp: [[2, 4, 'x = 1 을 넣으면 0', 'r'], [6, 6, '남는 것', 'b']] }] }],
          t: ['x 에 1 을 넣으면 (x − 1) 이 0 이 되어 곱한 부분이 통째로 사라진다. 남는 것은 R 뿐이다. 그래서 ' + NB('f(1) = R') + ' 이다.'],
          box: ['다항식 f(x) 를 x − a 로 나누었을 때의 나머지는 ' + NB('f(a)') + ' 이다.'],
          ex: ['f(x) = ' + X3 + ' + 3x + 2 를 x − 1 로 나누었을 때의 나머지', 'f(1) = 1 + 3 + 2 = 6'] },
        { k: 'see', h: '나머지는 그래프의 높이',
          f: Z2REM, ctl: { k: 'tabs', o: ['x − 1', 'x − 2', 'x − 4'], v: 0 },
          cap: 'f(x) = ' + X2 + ' − 4x + 5 의 그래프. 아래에서 나누는 식을 고른다.',
          t: ['x − a 로 나눈 나머지는 f(a), 곧 x = a 인 곳에서 그래프의 높이다. 직접 나누지 않고 수 하나만 넣으면 된다.', 'x − 1 로 나누면 나머지가 2, x − 2 로 나누면 1, x − 4 로 나누면 5 다.'] },
        { k: 'rule', h: '인수정리',
          f: ['zplane', { x: [-1, 6], y: [-2, 7], h: 186, grid: 1, xt: [1, 2, 3, 4], yt: [2, 6], fs: [{ f: function (x) { return x * x - 5 * x + 6; }, c: 'b', w: 2.2 }], ps: [[2, 0, '', 'nw', 'r'], [3, 0, '', 'ne', 'r']], tx: [[2.5, 3.4, 'f(2) = 0,  f(3) = 0', { c: 'r' }]] }],
          cap: 'f(x) = ' + X2 + ' − 5x + 6 의 그래프. 높이가 0 인 곳이 두 군데다.',
          t: ['나머지가 0 이면 남는 것 없이 나누어떨어진다. f(2) = 0 이므로 f(x) 는 x − 2 로 나누어떨어진다. 실제로 ' + NB(X2 + ' − 5x + 6 = (x − 2)(x − 3)') + ' 이다.', '곱해서 식을 이루는 하나하나를 <b>인수</b>라고 한다. x − 2 와 x − 3 은 f(x) 의 인수다.'],
          box: [NB('f(a) = 0') + ' 이면 f(x) 는 x − a 로 나누어떨어진다. 거꾸로 x − a 로 나누어떨어지면 ' + NB('f(a) = 0') + ' 이다.'] },
        { k: 'walk', h: '나누어떨어지게 하는 수 찾기', q: '다항식 ' + X3 + ' + kx + 14 가 x + 2 로 나누어떨어질 때, 상수 k 의 값은?',
          f: ['zrow', { rows: [{ it: ['f(−2)', '=', '−8', '− 2k', '+ 14', '=', '0'], gap: 40, z: 16, c: 'k k b b b k r', grp: [[2, 4, '−2 를 넣은 값', 'b'], [6, 6, '나머지 0', 'r']] }] }],
          steps: [['f(−2) = 0', 'x + 2 = 0 이 되는 x 는 −2 다. 나누어떨어지면 나머지가 0 이므로 f(−2) = 0 이다.'], ['(−2)<sup>3</sup> + k × (−2) + 14 = 0', 'x 자리에 −2 를 넣는다. (−2)<sup>3</sup> = −8 이다.'], ['6 − 2k = 0', '−8 + 14 = 6 으로 정리한다.'], ['k = 3', '2k = 6 이므로 k = 3 이다.']], a: 'k = 3',
          ask: ['k = 3 일 때 정말 나머지가 0 인지 확인해 보자.', 'f(x) = ' + X3 + ' + 3x + 14 에서 f(−2) = −8 − 6 + 14 = 0 이다. 맞다.'] },
        { k: 'trap', h: 'x + 1 로 나눌 때 넣는 수',
          f: ['zgrid', { top: ['0 이 되는 x', '나머지'], left: ['x − 1', 'x + 1', 'x − 3', 'x + 2'], tl: '나누는 식', cw: 84, ch: 24, lw: 76, cell: function (r, c) { return c ? ['f(1)', 'f(−1)', 'f(3)', 'f(−2)'][r] : ['1', '−1', '3', '−2'][r]; }, on: function (r) { return r === 1; } }],
          bad: 'f(x) = ' + X2 + ' + 3x + 1 을 x + 1 로 나눈 나머지는 f(1) = 5 다.', good: '넣는 수는 나누는 식을 0 으로 만드는 수다. x + 1 = 0 이 되는 x 는 −1 이므로 나머지는 ' + NB('f(−1) = 1 − 3 + 1 = −1') + ' 이다. 나누는 식의 부호와 넣는 수의 부호는 반대다.' }
      ] },
    { id: 'disc', n: '판별식, 근과 계수의 관계', s: '근을 구하지 않고 근을 안다', ty: ['disc', 'vieta'], chk: ['Z2.disc', 'Z2.vieta'],
      gist: { f: Z2DISC(1), box: ['<b>판별식</b> ' + NB('D = ' + sq('b') + ' − 4ac'), 'D &gt; 0 이면 서로 다른 두 실근,  D = 0 이면 중근,  D &lt; 0 이면 실근이 없다.', '<b>근과 계수의 관계</b>: a' + X2 + ' + bx + c = 0 의 두 근을 ' + ALP + ', ' + BET + ' 라 하면  ' + NB(ALP + ' + ' + BET + ' = −' + fr('b', 'a')) + ',  ' + NB(ALP + BET + ' = ' + fr('c', 'a'))], t: ['중근일 때 이차함수의 그래프는 x축에 한 점에서 닿는다(접한다).'] },
      cards: [
        { k: 'hook', h: '근이 몇 개인지만 알고 싶을 때',
          f: Z2DISC, ctl: { k: 'tabs', o: [X2 + ' − 4x + 3', X2 + ' − 4x + 4', X2 + ' − 4x + 5'], v: 0 },
          t: ['이차방정식의 근은 그래프가 x축과 만나는 곳이다. 상수항을 3, 4, 5 로 1씩 키우면 그래프가 1칸씩 위로 올라간다.', '그러면 x축과 만나는 점이 2개에서 1개로, 다시 0개로 줄어든다. 근을 직접 구하지 않고 이 개수만 알아내는 방법이 있다.'] },
        { k: 'rule', h: '판별식 D',
          t0: ['근의 공식 ' + NB('x = ' + fr('−b ± ' + rt(sq('b') + ' − 4ac'), '2a')) + ' 에서 근호 안의 식 ' + NB(sq('b') + ' − 4ac') + ' 를 <b>판별식</b>이라 하고 D 로 쓴다.'],
          f: ['zgrid', { top: ['D 의 값', '실근의 개수'], left: ['x^2 − 4x + 3 = 0', 'x^2 − 4x + 4 = 0', 'x^2 − 4x + 5 = 0'], tl: '', cw: 76, ch: 26, lw: 118, z: 13, cell: function (r, c) { return c ? ['2', '1', '0'][r] : ['4', '0', '−4'][r]; }, on: function (r, c) { return c === 0; } }],
          cap: 'D = (−4)<sup>2</sup> − 4 × 1 × (상수항)',
          t: ['근호 안이 양수이면 ± 때문에 근이 2개, 0 이면 ±0 이라 근이 1개다. 근호 안이 음수이면 그런 실수는 없다.'],
          box: ['D &gt; 0 :  서로 다른 두 실근', 'D = 0 :  중근 (서로 같은 두 실근)', 'D &lt; 0 :  실근이 없다 (서로 다른 두 허근)'] },
        { k: 'walk', h: '중근을 가질 조건', q: '이차방정식 ' + X2 + ' − 10x + k = 0 이 중근을 가질 때, 상수 k 의 값은?',
          f: ['zplane', { x: [0, 10], y: [-3, 10], h: 176, grid: 1, xt: [], yt: [], fs: [{ f: function (x) { return (x - 5) * (x - 5); }, c: 'b', w: 2.2 }], ps: [[5, 0, 'x = 5', 's', 'r']], tx: [[5, 8.6, 'x축에 한 점에서 닿는다', { c: 'r' }]] }],
          steps: [['D = 0', '중근을 가지면 판별식이 0 이다.'], ['(−10)<sup>2</sup> − 4 × 1 × k = 0', 'a = 1, b = −10, c = k 를 ' + sq('b') + ' − 4ac 에 넣는다.'], ['100 − 4k = 0', '(−10)<sup>2</sup> = 100 이다.'], ['k = 25', '4k = 100 이므로 k = 25 이다.']], a: 'k = 25',
          ask: ['이때 중근은 얼마일까?', X2 + ' − 10x + 25 = (x − 5)<sup>2</sup> = 0 이므로 x = 5 다. 그림처럼 그래프가 x = 5 에서 x축에 닿는다.'] },
        { k: 'see', h: '두 근이 계수에 남긴 흔적',
          t0: ['두 근이 2 와 3 인 이차방정식을 거꾸로 만들어 보자. (x − 2)(x − 3) = 0 을 전개한다.'],
          f: ['zrow', { rows: [{ it: ['(x − 2)(x − 3)'], z: 17, sp: 2 }, { it: ['=', 'x^2', '− 5x', '+ 6'], gap: 68, z: 17, c: 'k k g r', grp: [[2, 2, '2 + 3 = 5', 'g'], [3, 3, '2 × 3 = 6', 'r']] }] }],
          t: ['x 의 계수 −5 에는 두 근의 <b>합</b> 5 가 부호만 바뀌어 들어 있고, 상수항 6 은 두 근의 <b>곱</b>이다.', '그러니 계수만 보고도 두 근의 합과 곱을 알 수 있다. 근을 구할 필요가 없다.'] },
        { k: 'rule', h: '근과 계수의 관계',
          f: ['zgrid', { top: ['두 근의 합', '두 근의 곱'], left: ['x^2 − 5x + 6 = 0', 'x^2 + 3x − 4 = 0', '2x^2 − 6x + 1 = 0'], tl: '', cw: 76, ch: 32, lw: 120, z: 13, cell: function (r, c) { return c ? ['6', '−4', '1/2'][r] : ['5', '−3', '3'][r]; } }],
          box: ['이차방정식 a' + X2 + ' + bx + c = 0 의 두 근을 ' + ALP + ', ' + BET + ' 라 하면', NB(ALP + ' + ' + BET + ' = −' + fr('b', 'a')) + ',   ' + NB(ALP + BET + ' = ' + fr('c', 'a'))],
          t: ['합은 x 의 계수 b 의 부호를 바꾸어 a 로 나눈 값, 곱은 상수항 c 를 a 로 나눈 값이다.'],
          ex: [X2 + ' − 6x − 3 = 0 의 두 근을 ' + ALP + ', ' + BET + ' 라 하면', ALP + ' + ' + BET + ' = 6,   ' + ALP + BET + ' = −3', '이 방정식의 근은 3 ± 2' + rt('3') + ' 이지만, 합과 곱을 구하는 데는 쓸 일이 없다.'] },
        { k: 'walk', h: '합과 곱으로 제곱의 합 구하기', q: '이차방정식 ' + X2 + ' − 4x + 1 = 0 의 두 근을 ' + ALP + ', ' + BET + ' 라 할 때, ' + sq(ALP) + ' + ' + sq(BET) + ' 의 값은?',
          f: ['zarea', { cols: [['α', 78], ['β', 52]], rows: [['α', 78], ['β', 52]], cells: [['α^2', 'αβ'], ['αβ', 'β^2']], fc: [['b', 'a'], ['a', 'r']], tot: '(α + β)^2 = α^2 + 2αβ + β^2' }],
          steps: [[ALP + ' + ' + BET + ' = 4,  ' + ALP + BET + ' = 1', '근과 계수의 관계로 합과 곱을 먼저 구한다.'], [sq(ALP) + ' + ' + sq(BET) + ' = (' + ALP + ' + ' + BET + ')<sup>2</sup> − 2' + ALP + BET, '그림의 큰 정사각형 넓이가 (' + ALP + ' + ' + BET + ')<sup>2</sup> 이다. 여기서 ' + ALP + BET + ' 두 칸을 빼면 ' + sq(ALP) + ' 과 ' + sq(BET) + ' 두 칸이 남는다.'], ['= 4<sup>2</sup> − 2 × 1 = 14', '합 4 와 곱 1 을 넣는다.']], a: '14',
          ask: ['두 근을 직접 구해서 풀면 어떨까?', '두 근은 2 ± ' + rt('3') + ' 이다. 제곱해서 더해도 14 가 나오지만 계산이 훨씬 길다. 합과 곱만 쓰는 쪽이 빠르고 덜 틀린다.'] },
        { k: 'trap', h: '두 근의 합의 부호',
          f: ['znum', { min: 0, max: 6, pts: [[2, 'b', '2'], [3, 'b', '3'], [5, 'r', '2 + 3']] }],
          bad: X2 + ' − 5x + 6 = 0 에서 x 의 계수가 −5 이니까 두 근의 합은 −5 다.', good: '두 근의 합은 x 의 계수의 <b>부호를 바꾼</b> 값이다. ' + NB(ALP + ' + ' + BET + ' = −' + fr('b', 'a') + ' = 5') + '. 실제로 두 근은 2 와 3 이고 합은 5 다. 곱은 부호를 바꾸지 않는다.' }
      ] },
    { id: 'qineq', n: '이차부등식', s: '그래프가 x축보다 위인가 아래인가', ty: ['qin', 'qall'], chk: ['Z2.qin', 'Z2.qall'],
      gist: { f: Z2QIN(0), box: ['① 한쪽을 0 으로 만들고 인수분해한다. ② 그래프가 x축과 만나는 두 점을 찾는다. ③ 그래프가 x축보다 위인지 아래인지 읽는다.', NB('(x − 1)(x − 3) &lt; 0') + ' 의 해는 ' + NB('1 &lt; x &lt; 3') + ' (사이)', NB('(x − 1)(x − 3) &gt; 0') + ' 의 해는 ' + NB('x &lt; 1 또는 x &gt; 3') + ' (바깥)'], t: ['모든 실수 x 에서 a' + X2 + ' + bx + c &gt; 0 이려면 a &gt; 0 이고 D &lt; 0 이어야 한다.'] },
      cards: [
        { k: 'hook', h: '부등식의 답은 범위다',
          t0: ['"키가 130 이상이어야 탈 수 있다" 처럼, 부등식을 만족하는 수는 하나가 아니라 범위로 나온다. 부등식 2x − 4 &gt; 0 을 풀면 x &gt; 2 다.'],
          f: Z2LIN, ctl: { k: 'tabs', o: ['x &gt; 2', 'x ≥ 2', 'x &lt; 2'], v: 0 },
          t: ['범위는 수직선에 굵은 선으로 그린다. 끝의 수가 들어가면 <b>찬 점</b>(≥, ≤), 들어가지 않으면 <b>빈 점</b>(&gt;, &lt;)으로 표시한다.', '부등식은 방정식처럼 이항해서 푼다. 다만 양쪽에 음수를 곱하거나 음수로 나누면 부등호의 방향이 바뀐다. −2x &gt; 6 이면 x &lt; −3 이다.'] },
        { k: 'see', h: '이차부등식은 그래프의 높이를 묻는다',
          f: Z2QIN, ctl: { k: 'tabs', o: [X2 + ' − 4x + 3 &lt; 0', X2 + ' − 4x + 3 &gt; 0'], v: 0 },
          cap: 'y = ' + X2 + ' − 4x + 3 = (x − 1)(x − 3) 의 그래프',
          t: [X2 + ' − 4x + 3 &lt; 0 은 "y 의 값이 0 보다 작은 x 는 어디인가" 를 묻는다. 그래프가 x축보다 <b>아래</b>에 있는 곳이므로 ' + NB('1 &lt; x &lt; 3') + ' 이다.', '&gt; 0 이면 그래프가 x축보다 <b>위</b>에 있는 곳이다. 양쪽으로 갈라져 ' + NB('x &lt; 1 또는 x &gt; 3') + ' 이 된다.'] },
        { k: 'rule', h: '사이인가 바깥인가',
          f: Z2SEG, ctl: { k: 'tabs', o: ['&lt; 0', '≤ 0', '&gt; 0', '≥ 0'], v: 0 },
          cap: '(x − 1)(x − 3) 과 0 의 크기를 견준 부등식의 해. 아래에서 부등호를 고른다.',
          box: ['① 한쪽을 0 으로 만들고 인수분해한다.', '② 그래프가 x축과 만나는 두 점 ' + ALP + ', ' + BET + ' (' + ALP + ' &lt; ' + BET + ') 를 찾는다.', '③ ' + NB('(x − ' + ALP + ')(x − ' + BET + ') &lt; 0') + ' 이면 사이:  ' + NB(ALP + ' &lt; x &lt; ' + BET), NB('(x − ' + ALP + ')(x − ' + BET + ') &gt; 0') + ' 이면 바깥:  ' + NB('x &lt; ' + ALP + ' 또는 x &gt; ' + BET)],
          t: [X2 + ' 의 계수가 양수라 그래프가 아래로 볼록할 때의 이야기다. 등호가 붙은 ≤, ≥ 이면 끝의 두 수도 해에 들어간다.', '외우기보다 그래프를 한 번 그려 보는 쪽이 안전하다.'] },
        { k: 'walk', h: '해가 되는 정수 세기', q: '이차부등식 ' + X2 + ' + 6x + 8 ≤ 0 을 만족시키는 정수 x 의 개수는?',
          f: ['znum', { min: -6, max: 0, seg: [[-4, -2, 'r', 0, 0, '−4 ≤ x ≤ −2']] }],
          steps: [['(x + 4)(x + 2) ≤ 0', '곱해서 8, 더해서 6 인 두 수는 4 와 2 다.'], ['x = −4, x = −2', '그래프가 x축과 만나는 곳이다. 괄호를 0 으로 만드는 수를 찾는다.'], ['−4 ≤ x ≤ −2', '0 보다 작거나 같은 곳은 두 점 사이다. 등호가 있으므로 끝도 들어간다.'], ['−4, −3, −2', '이 범위의 정수를 센다.']], a: '3',
          ask: ['부등호가 ≤ 가 아니라 &lt; 였다면 답은?', '끝의 −4 와 −2 가 빠져 정수는 −3 하나뿐이다. 답은 1 이다. 찬 점인지 빈 점인지에 따라 개수가 달라진다.'] },
        { k: 'see', h: '언제나 성립하는 이차부등식',
          t0: ['"모든 실수 x 에서 ' + X2 + ' − 4x + k &gt; 0" 이라는 말은 그래프가 통째로 x축보다 위에 떠 있다는 뜻이다. x축과 만나지 않아야 하므로 판별식이 음수다.'],
          f: Z2ALL, ctl: { k: 'step', min: 0, max: 3, v: 0, lab: function (v) { return 'k = ' + (v + 3); } },
          cap: 'y = ' + X2 + ' − 4x + k 의 그래프. k 를 키우면 위로 올라간다.',
          box: ['모든 실수 x 에서 a' + X2 + ' + bx + c &gt; 0  ⇔  a &gt; 0 이고 D &lt; 0'],
          ex: [X2 + ' − 4x + k &gt; 0 이 모든 실수 x 에서 성립하도록 하는 정수 k 의 최솟값', 'D = (−4)<sup>2</sup> − 4k = 16 − 4k &lt; 0 이므로 k &gt; 4', '정수 k 의 최솟값은 5'] },
        { k: 'trap', h: X2 + ' &gt; 4 의 해',
          f: ['zplane', { x: [-4, 4], y: [-1, 7], h: 186, grid: 1, xt: [-2, 2], yt: [], fs: [{ f: function (x) { return x * x; }, c: 'b', w: 2.2 }, { f: function () { return 4; }, c: 'g', d: 1, w: 1.6 }, { f: function (x) { return x * x; }, a: -4, b: -2, c: 'r', w: 3.4 }, { f: function (x) { return x * x; }, a: 2, b: 4, c: 'r', w: 3.4 }], sg: [[-4, 0, -2, 0, 'r', 0, 4.2], [2, 0, 4, 0, 'r', 0, 4.2]], ps: [[-2, 4, '', 'n', 'r', 1], [2, 4, '', 'n', 'r', 1]], tx: [[.2, 4, 'y = 4', { c: 'g', a: 's', dy: -6 }]] }],
          bad: X2 + ' &gt; 4 이니까 x &gt; 2 다.', good: '−3 도 제곱하면 9 로 4 보다 크다. 음수 쪽을 빠뜨렸다. ' + NB(X2 + ' − 4 &gt; 0') + ', ' + NB('(x + 2)(x − 2) &gt; 0') + ' 으로 풀면 바깥이므로 ' + NB('x &lt; −2 또는 x &gt; 2') + ' 이다.' }
      ] },
    { id: 'abs', n: '절댓값이 있는 방정식과 부등식', s: '절댓값은 거리다', ty: ['absv', 'absin'], chk: ['Z2.absv', 'Z2.absin'],
      gist: { f: Z2DST(0), box: ['|x| 는 수직선에서 0 과 x 사이의 거리,  |x − a| 는 a 와 x 사이의 거리다.', NB('|x| = k') + ' 이면 ' + NB('x = k 또는 x = −k') + '   (k &gt; 0)', NB('|x| &lt; k') + ' 이면 ' + NB('−k &lt; x &lt; k') + ',   ' + NB('|x| &gt; k') + ' 이면 ' + NB('x &lt; −k 또는 x &gt; k')], t: ['절댓값은 거리라서 음수가 될 수 없다.'] },
      cards: [
        { k: 'hook', h: '방향은 달라도 거리는 같다',
          t0: ['집에서 왼쪽으로 3칸 가면 편의점, 오른쪽으로 3칸 가면 학교다. 방향은 반대지만 집에서 떨어진 거리는 둘 다 3 이다.'],
          f: ['znum', { min: -5, max: 5, pts: [[-3, 'r', '편의점'], [0, 'k', '집'], [3, 'b', '학교']], dist: [[-3, 0, 'r', '거리 3'], [0, 3, 'b', '거리 3']] }],
          t: ['수직선에서 0 과 어떤 수 사이의 거리를 그 수의 <b>절댓값</b>이라 하고 | | 로 쓴다. ' + NB('|3| = 3') + ', ' + NB('|−3| = 3') + ' 이다.', '절댓값은 부호를 떼어 낸 크기다. 거리이므로 음수가 될 수 없다.'] },
        { k: 'see', h: '|x − 2| 는 2 에서 떨어진 거리',
          f: Z2DST, ctl: { k: 'tabs', o: ['|x − 2| = 3', '|x + 5| = 3'], v: 0 },
          t: ['|x − 2| 는 x 와 2 사이의 거리다. ' + NB('|x − 2| = 3') + ' 은 "2 에서 거리가 3 인 수" 를 찾으라는 말이고, 그런 수는 오른쪽의 5 와 왼쪽의 −1, 두 개다.', '|x + 5| 는 ' + NB('|x − (−5)|') + ' 이므로 −5 에서 떨어진 거리다. ' + NB('|x + 5| = 3') + ' 의 해는 −2 와 −8 이다.'] },
        { k: 'rule', h: '절댓값이 있는 방정식',
          f: ['zrow', { rows: [{ it: ['|x + 5|', '=', '3'], gap: 46, z: 18, c: 'b k r', sp: 4 }, { it: ['x + 5 = 3', '또는', 'x + 5 = −3'], gap: 98, z: 16, c: 'b k r' }] }],
          box: ['k &gt; 0 일 때  ' + NB('|A| = k') + ' 이면  ' + NB('A = k') + ' 또는 ' + NB('A = −k')],
          t: ['절댓값이 3 인 수는 3 과 −3, 두 개다. 그래서 절댓값 기호 안의 식이 3 인 경우와 −3 인 경우로 나누어 푼다.'],
          ex: ['|x + 5| = 3', 'x + 5 = 3 에서 x = −2', 'x + 5 = −3 에서 x = −8'] },
        { k: 'see', h: '절댓값이 있는 부등식',
          f: Z2ABI, ctl: { k: 'tabs', o: ['|x| &lt; 3', '|x| ≤ 3', '|x| &gt; 3'], v: 0 },
          t: [NB('|x| &lt; 3') + ' 은 0 에서 거리가 3 보다 가까운 수다. −3 과 3 <b>사이</b>이므로 ' + NB('−3 &lt; x &lt; 3') + ' 이다.', NB('|x| &gt; 3') + ' 은 0 에서 거리가 3 보다 먼 수다. <b>바깥</b>으로 갈라져 ' + NB('x &lt; −3 또는 x &gt; 3') + ' 이다.'],
          box: ['k &gt; 0 일 때', NB('|A| &lt; k') + ' 이면 ' + NB('−k &lt; A &lt; k'), NB('|A| &gt; k') + ' 이면 ' + NB('A &lt; −k 또는 A &gt; k')] },
        { k: 'walk', h: '해가 되는 정수 세기', q: '부등식 |x + 2| &lt; 4 를 만족시키는 정수 x 의 개수는?',
          f: ['znum', { min: -8, max: 4, st: 2, seg: [[-6, 2, 'r', 1, 1, '−6 < x < 2']], pts: [[-2, 'k', '']] }],
          steps: [['−4 &lt; x + 2 &lt; 4', '절댓값이 4 보다 작으면 안의 식은 −4 와 4 사이다.'], ['−6 &lt; x &lt; 2', '세 군데에서 모두 2 를 뺀다.'], ['−5, −4, −3, −2, −1, 0, 1', '끝의 −6 과 2 는 들어가지 않는다. 사이의 정수를 센다.']], a: '7',
          ask: ['거리로 생각하면 어떻게 읽을까?', '|x + 2| 는 −2 에서 떨어진 거리다. −2 에서 거리가 4 보다 가까운 수이므로 −6 과 2 사이다. 같은 답이 나온다.'] },
        { k: 'see', h: '그래프로 보기',
          f: Z2ABG, ctl: { k: 'tabs', o: ['|x − 2| = 3', '|x − 2| &lt; 3', '|x − 2| &gt; 3'], v: 0 },
          t: ['y = |x − 2| 의 그래프는 x = 2 에서 뾰족하게 꺾인다. 높이가 3 인 곳은 x = −1 과 x = 5 다.', '그래프가 초록 점선보다 아래에 있는 곳이 ' + NB('|x − 2| &lt; 3') + ' 의 해, 위에 있는 곳이 ' + NB('|x − 2| &gt; 3') + ' 의 해다.'] },
        { k: 'trap', h: '절댓값과 음수',
          f: ['zplane', { x: [-4, 4], y: [-3, 5], h: 180, grid: 1, xt: [-2, 2], yt: [2], fs: [{ f: function (x) { return Math.abs(x); }, c: 'b', w: 2.2 }, { f: function () { return -1; }, c: 'r', d: 1, w: 1.6 }], tx: [[2.2, 4.3, 'y = |x|', { c: 'b' }], [3.9, -1, 'y = −1', { c: 'r', a: 'e', dy: 15 }]] }],
          bad: '|x| &lt; −1 을 풀면 1 &lt; x &lt; −1 이다.', good: '절댓값은 거리라서 0 이상이다. −1 보다 작아지는 일은 없으므로 ' + NB('|x| &lt; −1') + ' 의 <b>해는 없다</b>. 그림에서도 y = |x| 의 그래프는 빨간 점선 아래로 내려가지 않는다. 반대로 ' + NB('|x| &gt; −1') + ' 은 모든 실수에서 성립한다.' }
      ] },
    { id: 'count', n: '경우의 수', s: '또는 이면 더하고, 이어서 이면 곱한다', ty: ['rule', 'perm', 'comb'], chk: ['Z2.rule', 'Z2.perm', 'Z2.comb'],
      gist: { f: ['ztree', { a: ['티셔츠', '셔츠', '후드'], b: ['청바지', '반바지'], an: '상의 3벌', bn: '하의 2벌' }], box: ['<b>합의 법칙</b>: 동시에 일어나지 않는 두 일 가운데 하나 → 더한다.   <b>곱의 법칙</b>: 두 일이 이어서 일어난다 → 곱한다.', '<b>순열</b>(뽑아서 줄 세우기)  ' + NB(cn('n', 'r', 'P') + ' = n(n − 1) × … ') + ' (r개를 곱함)', '<b>조합</b>(뽑기만 하기)  ' + NB(cn('n', 'r') + ' = ' + fr(cn('n', 'r', 'P'), 'r!'))], t: ['순서가 다르면 다른 경우로 치는가? 그렇다면 순열, 아니면 조합이다.'] },
      cards: [
        { k: 'hook', h: '옷을 입는 방법은 몇 가지일까',
          t0: ['상의가 3벌, 하의가 2벌 있다. 상의 하나와 하의 하나를 골라 입는 방법을 빠짐없이 그려 본다.'],
          f: ['ztree', { a: ['티셔츠', '셔츠', '후드'], b: ['청바지', '반바지'], an: '상의 3벌', bn: '하의 2벌' }],
          t: ['상의 하나마다 하의가 2가지씩 달린다. 가지 끝을 세면 ' + NB('3 × 2 = 6') + ' 가지다.', '어떤 일이 일어날 수 있는 가짓수를 <b>경우의 수</b>라고 한다. 이렇게 가지를 뻗어 가며 그린 그림을 수형도라고 한다.'] },
        { k: 'rule', h: '더할 때와 곱할 때',
          f: Z2SUM, ctl: { k: 'tabs', o: ['버스 또는 지하철', '버스를 탄 뒤 지하철'], v: 0 },
          box: ['<b>합의 법칙</b>: 두 일이 동시에 일어나지 않을 때, 둘 가운데 하나가 일어나는 경우의 수는 <b>더한다</b>.', '<b>곱의 법칙</b>: 한 일에 이어서 다른 일이 일어나는 경우의 수는 <b>곱한다</b>.'],
          t: ['버스 노선이 2가지, 지하철 노선이 4가지다. 둘 가운데 하나만 타고 가는 방법은 ' + NB('2 + 4 = 6') + ' 가지다.', '버스를 타고 가다가 지하철로 갈아타는 방법은 버스 하나마다 지하철이 4가지씩 달리므로 ' + NB('2 × 4 = 8') + ' 가지다.'] },
        { k: 'see', h: '줄 세우기',
          t0: ['가, 나, 다 세 사람을 한 줄로 세운다.'],
          f: ['zrow', { rows: [{ it: ['3', '×', '2', '×', '1'], box: 1, gap: 46, z: 17, c: 'b k r k g', grp: [[0, 0, '첫째 자리', 'b'], [2, 2, '둘째 자리', 'r'], [4, 4, '셋째 자리', 'g']], sp: 10 }, { it: ['가나다', '가다나', '나가다', '나다가', '다가나', '다나가'], gap: 46 }] }],
          t: ['첫째 자리에는 3명 가운데 누구든 설 수 있다. 둘째 자리에는 남은 2명, 셋째 자리에는 마지막 1명이 선다. 이어서 일어나는 일이므로 곱한다. ' + NB('3 × 2 × 1 = 6') + ' 가지다.', '1 부터 n 까지 차례로 곱한 것을 <b>n 의 계승</b>이라 하고 ' + NB('n!') + ' 로 쓴다. ' + NB('3! = 6') + ', ' + NB('4! = 24') + ', ' + NB('5! = 120') + ' 이다.'] },
        { k: 'rule', h: '순열: 뽑아서 줄 세우기',
          t0: ['5명 가운데 2명을 뽑아 한 줄로 세운다. 왼쪽 이름이 첫째 자리, 위쪽 이름이 둘째 자리다.'],
          f: Z2PAIR(0),
          cap: '첫째 자리 5가지 × 둘째 자리 4가지. 가나 와 나가 는 다른 줄이다.',
          box: ['서로 다른 n개에서 r개를 뽑아 한 줄로 세우는 경우의 수를 <b>순열</b>이라 하고 ' + NB(cn('n', 'r', 'P')) + ' 로 쓴다.', NB(cn('n', 'r', 'P') + ' = n(n − 1)(n − 2) × …'), 'n 부터 1씩 줄여 가며 r개를 곱한다.'],
          ex: [cn(5, 2, 'P') + ' = 5 × 4 = 20', cn(5, 3, 'P') + ' = 5 × 4 × 3 = 60', cn(3, 3, 'P') + ' = 3 × 2 × 1 = 3! = 6'] },
        { k: 'see', h: '조합: 뽑기만 하기',
          f: Z2PAIR, ctl: { k: 'tabs', o: ['줄 세우면 20가지', '뽑기만 하면 10가지'], v: 0 },
          t: ['이번에는 5명 가운데 청소 당번 2명을 뽑기만 한다. 가나 와 나가 는 같은 두 사람이므로 한 가지로 친다.', '표의 20칸이 2칸씩 짝을 이루므로 ' + NB('20 ÷ 2 = 10') + ' 가지다. 순서를 따지지 않고 뽑는 경우의 수를 <b>조합</b>이라고 한다.'] },
        { k: 'rule', h: '조합의 계산',
          t0: ['3명을 뽑는다면, 같은 세 사람을 줄 세우는 방법 3! = 6 가지가 한 묶음이 된다.'],
          f: ['zrow', { rows: [{ it: ['가나다', '가다나', '나가다', '나다가', '다가나', '다나가'], gap: 46, grp: [[0, 5, '줄은 6가지, 뽑힌 사람은 한 묶음', 'r']] }] }],
          box: ['서로 다른 n개에서 순서를 따지지 않고 r개를 뽑는 경우의 수를 ' + NB(cn('n', 'r')) + ' 로 쓴다.', NB(cn('n', 'r') + ' = ' + fr(cn('n', 'r', 'P'), 'r!')), '줄 세운 수를, 한 묶음으로 치는 r! 로 나눈다.'],
          ex: [cn(6, 3) + ' = ' + fr('6 × 5 × 4', '3 × 2 × 1') + ' = ' + fr('120', '6') + ' = 20', cn(5, 2) + ' = ' + fr('5 × 4', '2 × 1') + ' = 10'],
          t: ['6명에서 3명을 뽑는 것은 남을 3명을 정하는 것과 같다. 그래서 ' + NB(cn('n', 'r') + ' = ' + cn('n', 'n − r')) + ' 이다. ' + NB(cn(6, 4) + ' = ' + cn(6, 2) + ' = 15') + ' 처럼 작은 쪽으로 바꾸어 계산하면 편하다.'] },
        { k: 'walk', h: '뽑는 경우의 수', q: '6명 가운데 대표 2명을 뽑는 경우의 수는?',
          f: ['zballs', { it: [['b', '1'], ['y', '2'], ['y', '3'], ['b', '4'], ['y', '5'], ['y', '6']], hl: [0, 3], cap: '1번과 4번을 뽑든, 4번과 1번을 뽑든 같다' }],
          steps: [['순서를 따지지 않는다', '대표 2명은 누가 먼저 뽑혔는지 구별하지 않는다. 조합이다.'], [cn(6, 2) + ' = ' + fr('6 × 5', '2 × 1'), '6 부터 2개를 곱하고, 2! 로 나눈다.'], ['= 15', '30 ÷ 2 = 15']], a: '15',
          ask: ['대표 1명과 부대표 1명을 뽑는다면?', '이번에는 누가 대표이고 누가 부대표인지에 따라 다른 경우다. 순서가 있으므로 순열 ' + NB(cn(6, 2, 'P') + ' = 6 × 5 = 30') + ' 이다.'] },
        { k: 'trap', h: '순서가 있는가 없는가',
          f: ['zgrid', { top: ['순서', '경우의 수'], left: ['반장과 부반장', '대표 2명'], tl: '5명 가운데', cw: 74, ch: 26, lw: 104, z: 13, cell: function (r, c) { return c ? ['20', '10'][r] : ['있다', '없다'][r]; }, on: function (r, c) { return c === 0; } }],
          bad: '5명 가운데 반장 1명과 부반장 1명을 뽑는 경우의 수는 ' + cn(5, 2) + ' = 10 이다.', good: '두 사람이 뽑혀도 누가 반장이고 누가 부반장인지에 따라 다른 경우다. 자리가 구별되면 순서가 있는 것이므로 순열 ' + NB(cn(5, 2, 'P') + ' = 20') + ' 이다. 문제를 읽을 때 "자리를 바꾸면 다른 경우인가" 를 먼저 묻는다.' }
      ] }
  ];

  // ════════ Z2 공통수학1: 교과 내용 전부 (2026-12-30 민우 "공통수학1, 2는 모든 교과 내용이 들어가 있어야해.") ════════
  /* 글을 쉽게 쓰는 도우미: 'x^2', 'x^{10}', 'a_1', ' < ', ' > ' 를 화면 표기로 바꾼다 */
  /* 대문자 두 개가 붙은 곱(AB, BQ)을 기울인 글씨로: 조판기는 붙은 대문자를 선분 이름처럼 세워 쓴다 */
  var IT = function (s) { return s.replace(/[A-Z]{2,}/g, function (m) { return m.split('').map(function (ch) { return '<i>' + ch + '</i>'; }).join(''); }); };
  var TM = function (s) { return IT(T(s)); };
  /* 연립방정식 · 연립부등식: 중괄호 하나에 식 두 줄(.sysq, index.html) */
  var SYS = function (a, b) { return '<span class="sysq"><span class="sb">{</span><span class="sr"><span>' + T(a) + '</span><span>' + T(b) + '</span></span></span>'; };
  var Z2SYN = function (tp, lf, rows, hot, o) { o = o || {}; return ['zgrid', { top: tp, left: lf, tl: o.tl, cw: o.cw || 44, ch: o.ch || 24, lw: o.lw || 56, z: o.z || 14, cell: function (r, c) { return String(rows[r][c]); }, on: function (r, c) { return hot ? hot(r, c) : false; } }]; };
  var Z2CO = ['x^2', 'x', '상수항'];
  var Z2OPS = function (v) { return [Z2SYN(['실수부분', '허수부분'], ['2 + 3i', '1 − i', '더하면'], [[2, 3], [1, '−1'], [3, 2]], function (r) { return r === 2; }, { cw: 78, lw: 64 }), Z2SYN(['실수부분', '허수부분'], ['2 + 3i', '1 − i', '빼면'], [[2, 3], [1, '−1'], [1, 4]], function (r) { return r === 2; }, { cw: 78, lw: 64 }), Z2SYN(['1', '−i'], ['2', '3i'], [['2', '−2i'], ['3i', '−3i^2 = 3']], function (r, c) { return r === 1 && c === 1; }, { cw: 96, lw: 40 }), Z2SYN(['분자', '분모'], ['처음', '× (1 + i)'], [['2 + 3i', '1 − i'], ['−1 + 5i', '2']], function (r) { return r === 1; }, { cw: 84, lw: 74 })][v]; };
  var Z2N = {};

  Z2N.poly = { id: 'poly', n: '다항식의 연산', s: '같은 것끼리 모으고, 하나씩 모두 곱한다', ty: ['padd', 'pmul', 'pdiv'], chk: ['Z2.padd', 'Z2.pmul', 'Z2.pdiv'],
    gist: { f: Z2SYN(Z2CO, ['A', 'B', 'A + B', 'A − B'], [[3, 2, '−1'], [1, '−4', 5], [4, '−2', 4], [2, 6, '−6']], function (r) { return r > 1; }, { cw: 56, lw: 62 }),
      box: ['<b>덧셈 · 뺄셈</b>: 동류항끼리 계수를 더하거나 뺀다.', '<b>곱셈</b>: 분배법칙으로 하나씩 모두 곱한 뒤 동류항끼리 모은다.', '<b>나눗셈</b>: ' + NB(IT('A = BQ + R')) + '<br>(R 의 차수는 B 의 차수보다 낮다)'], t: ['일차식 x − a 로 나눌 때는 계수만 적는 조립제법이 빠르다.'] },
    cards: [
      { k: 'hook', h: '같은 것끼리 모은다',
        t0: ['사과 3개와 귤 2개에 사과 1개와 귤 4개를 더하면 사과 4개와 귤 6개다. 사과는 사과끼리, 귤은 귤끼리 센다.', T('다항식도 똑같다. 3x^2 과 x^2 처럼 문자와 차수가 같은 항을 <b>동류항</b>이라 하고, 동류항끼리 계수를 더하거나 뺀다.')],
        f: Z2SYN(Z2CO, ['A', 'B', 'A + B', 'A − B'], [[3, 2, '−1'], [1, '−4', 5], [4, '−2', 4], [2, 6, '−6']], function (r) { return r > 1; }, { cw: 56, lw: 62 }),
        cap: T('A = 3x^2 + 2x − 1,  B = x^2 − 4x + 5 의 계수를 차수별로 적은 표'),
        t: [TN('A + B = 4x^2 − 2x + 4') + ', ' + TN('A − B = 2x^2 + 6x − 6') + ' 이다.', '이렇게 차수가 높은 항부터 차례로 쓰는 것을 <b>내림차순</b>으로 정리한다고 한다.'] },
      { k: 'see', h: '곱할 때는 하나씩 모두 곱한다',
        t0: [T('(x + 2)(x^2 + 3x + 1) 을 계산해 보자. 가로가 x^2 + 3x + 1, 세로가 x + 2 인 직사각형의 넓이를 칸마다 구해서 더하는 것과 같다.')],
        f: ['zarea', { cols: [['x^2', 96], ['3x', 80], ['1', 56]], rows: [['x', 44], ['2', 40]], cells: [['x^3', '3x^2', 'x'], ['2x^2', '6x', '2']], fc: [['b', 'a', 'g'], ['a', 'g', 'r']], tot: 'x^3 + 5x^2 + 7x + 2' }],
        rh: ['그림에서', '식에서'], rows: [['색이 같은 칸', '동류항. 더해서 한 항으로 만든다'], [T('3x^2 + 2x^2'), T('5x^2')], ['x + 6x', '7x']],
        t: ['곱을 풀어서 하나의 다항식으로 쓰는 것을 <b>전개</b>라고 한다. 앞 식의 항 하나하나를 뒤 식의 모든 항에 곱한다(분배법칙).'] },
      { k: 'rule', h: '곱셈 공식',
        t0: [T('중학교에서 배운 (a + b)^2 = a^2 + 2ab + b^2 처럼, 자주 나오는 곱은 결과를 외워 두고 쓴다. 한 변이 a + b + c 인 정사각형을 9칸으로 나누면 첫 번째 공식이 보인다.')],
        f: ['zarea', { cols: [['a', 84], ['b', 64], ['c', 48]], rows: [['a', 44], ['b', 36], ['c', 30]], cells: [['a^2', 'ab', 'ca'], ['ab', 'b^2', 'bc'], ['ca', 'bc', 'c^2']], fc: [['b', 'a', 'r'], ['a', 'b', 'g'], ['r', 'g', 'b']] }],
        box: [TN('(a + b + c)^2') + ' = ' + TN('a^2 + b^2 + c^2 + 2ab + 2bc + 2ca'), TN('(a + b)^3 = a^3 + 3a^2b + 3ab^2 + b^3') + '<br>' + TN('(a − b)^3 = a^3 − 3a^2b + 3ab^2 − b^3'), TN('(a + b)(a^2 − ab + b^2) = a^3 + b^3') + '<br>' + TN('(a − b)(a^2 + ab + b^2) = a^3 − b^3')],
        ex: [T('(x + 2)^3 을 전개하기'), T('x^3 + 3 × x^2 × 2 + 3 × x × 2^2 + 2^3'), T('= x^3 + 6x^2 + 12x + 8')] },
      { k: 'see', h: '다항식의 나눗셈',
        t0: ['수의 나눗셈을 세로로 하듯이, 다항식도 차수가 높은 항부터 차례로 지워 나간다.', T('2x^2 + 5x + 4 를 x + 1 로 나누어 보자.')],
        f: ['zdiv', { d: 'x + 1', q: ['', '2x', '+ 3'], rows: [['2x^2', '+ 5x', '+ 4'], ['2x^2', '+ 2x', ''], ['', '3x', '+ 4'], ['', '3x', '+ 3'], ['', '', '1']], rule: [1, 3], note: [[1, '(x + 1) × 2x', 'g'], [3, '(x + 1) × 3', 'g'], [4, '나머지', 'r']] }],
        rh: ['차례', '하는 일'], rows: [[T('2x^2 을 지우려면'), 'x + 1 에 2x 를 곱해서 뺀다. 3x + 4 가 남는다'], ['3x 를 지우려면', 'x + 1 에 3 을 곱해서 뺀다. 1 이 남는다'], ['남은 식의 차수가 나누는 식보다 낮으면', '끝. 몫은 2x + 3, 나머지는 1']],
        box: ['다항식 A 를 다항식 B 로 나눈 몫을 Q, 나머지를 R 라 하면<br>' + NB(IT('A = BQ + R')) + '<br>(R 의 차수는 B 의 차수보다 낮다)'],
        t: ['검산: ' + TN('(x + 1)(2x + 3) + 1 = 2x^2 + 5x + 4') + '. 처음 식과 같다.'] },
      { k: 'rule', h: '조립제법',
        t0: ['일차식 x − a 로 나눌 때는 계수만 적어서 빠르게 나눌 수 있다. 이 방법을 <b>조립제법</b>이라고 한다.', T('x^3 − 2x^2 − x + 5 를 x − 2 로 나눈다. 곱하는 수는 x − 2 = 0 이 되는 2 다.')],
        f: Z2SYN(['x^3', 'x^2', 'x', '상수항'], ['계수', '2 를 곱함', '더한 값'], [[1, '−2', '−1', 5], ['', 2, 0, '−2'], [1, 0, '−1', 3]], function (r, c) { return r === 2 && c === 3; }, { cw: 50, lw: 76 }),
        rh: ['차례', '하는 일'], rows: [['맨 앞의 계수 1', '그대로 내려 쓴다'], ['내려 쓴 수에 2 를 곱해', '다음 칸에 적고 위의 계수와 더한다'], ['끝까지 되풀이하면', '마지막 수 3 이 나머지, 그 앞의 1, 0, −1 이 몫의 계수']],
        box: ['x − a 로 나눌 때: 계수를 차례로 적고, a 를 곱해서 더하기를 되풀이한다.<br>마지막 수가 나머지, 그 앞의 수들이 몫의 계수다.'],
        t: [T('몫은 x^2 + 0x − 1, 곧 x^2 − 1 이고 나머지는 3 이다.'), '빠진 차수가 있으면 그 자리에 0 을 적는다.'] },
      { k: 'trap', h: '빼는 식의 부호',
        f: Z2SYN(Z2CO, ['A', '−B', 'A − B'], [[2, 3, 1], ['−1', '+2', '−4'], [1, 5, '−3']], function (r) { return r === 1; }, { cw: 56, lw: 62 }),
        bad: T('(2x^2 + 3x + 1) − (x^2 − 2x + 4) = x^2 + x + 5 다.'), good: T('괄호 앞의 − 는 괄호 안의 모든 항에 걸린다. −(x^2 − 2x + 4) = −x^2 + 2x − 4 이므로 답은 ') + TN('x^2 + 5x − 3') + ' 이다.' }
    ] };

  Z2N.iden = { id: 'iden', n: '항등식', s: '어떤 수를 넣어도 성립하는 등식', ty: ['iden'], chk: ['Z2.iden'],
    gist: { f: Z2SYN(Z2CO, ['좌변', '우변'], [['a', 'b', 'c'], [2, '−3', 5]], null, { cw: 60, lw: 50 }),
      box: ['<b>항등식</b>: 문자에 어떤 값을 넣어도 언제나 성립하는 등식', TN('ax^2 + bx + c = px^2 + qx + r') + ' 가 x 에 대한 항등식이면 ' + NB('a = p, b = q, c = r')], t: ['모르는 계수는 양변의 계수를 견주거나(계수비교법) 수를 넣어서(수치대입법) 구한다.'] },
    cards: [
      { k: 'hook', h: '가끔 맞는 식, 언제나 맞는 식',
        t0: ['등식 ' + NB('2x + 1 = 7') + ' 은 x = 3 일 때만 참이다. 이런 등식이 <b>방정식</b>이다.', '등식 ' + NB('2(x + 1) = 2x + 2') + ' 는 x 에 어떤 수를 넣어도 참이다. 이런 등식을 x 에 대한 <b>항등식</b>이라고 한다.'],
        f: Z2SYN(['x = 0', 'x = 1', 'x = 2', 'x = 3'], ['방정식', '항등식'], [['거짓', '거짓', '거짓', '참'], ['참', '참', '참', '참']], function (r, c) { return r === 1 || c === 3; }, { cw: 54, lw: 60, z: 13 }),
        t: ['항등식은 좌변을 정리하면 우변과 똑같은 식이 된다.', '문제에서는 "모든 실수 x 에 대하여 성립한다", "x 의 값에 관계없이 성립한다" 라고 쓴다.'] },
      { k: 'rule', h: '항등식의 성질',
        t0: [T('ax^2 + bx + c = 2x^2 − 3x + 5 가 x 에 대한 항등식이라고 하자. 양변이 똑같은 식이어야 하므로 차수가 같은 항의 계수가 서로 같다.')],
        f: Z2SYN(Z2CO, ['좌변', '우변'], [['a', 'b', 'c'], [2, '−3', 5]], null, { cw: 60, lw: 50 }),
        cap: 'a = 2,  b = −3,  c = 5',
        box: [TN('ax^2 + bx + c = 0') + ' 이 x 에 대한 항등식이면 ' + NB('a = 0, b = 0, c = 0'), TN('ax^2 + bx + c = px^2 + qx + r') + ' 가 x 에 대한 항등식이면 ' + NB('a = p, b = q, c = r')],
        ex: ['(a − 1)x + (b + 2) = 0 이 x 에 대한 항등식일 때', 'a − 1 = 0,  b + 2 = 0', 'a = 1,  b = −2'],
        t: ['모르는 계수를 구하는 방법은 두 가지다. 양변의 계수를 견주는 <b>계수비교법</b>과 x 에 알맞은 수를 넣는 <b>수치대입법</b>이다.'] },
      { k: 'walk', h: '수를 넣어서 계수 구하기', q: T('등식 x^2 + 3x + 4 = (x − 1)^2 + a(x − 1) + b 가 x 에 대한 항등식일 때, 상수 a, b 의 값은?'),
        f: Z2SYN(['좌변', '우변'], ['x = 1', 'x = 0'], [['8', 'b'], ['4', '1 − a + b']], null, { cw: 96, lw: 60 }),
        steps: [['1 + 3 + 4 = b', 'x = 1 을 넣는다. (x − 1) 이 0 이 되어 a 가 붙은 항이 사라진다. b = 8 이다.'], ['4 = 1 − a + b', T('계산하기 쉬운 x = 0 을 하나 더 넣는다. (0 − 1)^2 = 1 이다.')], ['4 = 9 − a', 'b = 8 을 넣어 정리한다.'], ['a = 5', '9 − a = 4 이므로 a = 5 다.']], a: 'a = 5,  b = 8',
        ask: ['계수비교법으로도 같은 답이 나올까?', T('우변을 전개하면 x^2 + (a − 2)x + (1 − a + b) 다. a − 2 = 3 에서 a = 5, 1 − a + b = 4 에서 b = 8. 같다.')] },
      { k: 'trap', h: '항등식은 푸는 식이 아니다',
        f: ['zrow', { rows: [{ it: ['(a − 2)', 'x', '+', '(3 − b)', '=', '0'], gap: 50, z: 16, c: 'r k k r k k', grp: [[0, 0, '0', 'r'], [3, 3, '0', 'r']] }] }],
        bad: '(a − 2)x + (3 − b) = 0 이 x 에 대한 항등식일 때, 이 식을 x 에 대하여 풀어서 x 의 값을 구한다.', good: 'x 를 구하는 문제가 아니다. 모든 x 에서 성립해야 하므로 x 의 계수와 상수항이 둘 다 0 이다. ' + NB('a − 2 = 0, 3 − b = 0') + ' 에서 ' + NB('a = 2, b = 3') + ' 이다.' }
    ] };

  Z2N.fac = { id: 'fac', n: '인수분해', s: '전개를 거꾸로 해서 곱으로 되돌린다', ty: ['fcub', 'fthr'], chk: ['Z2.fcub', 'Z2.fthr'],
    gist: { f: Z2SYN(['a^3 + b^3', 'a^3 − b^3'], ['일차식', '이차식'], [['a + b', 'a − b'], ['a^2 − ab + b^2', 'a^2 + ab + b^2']], null, { cw: 114, lw: 50 }),
      box: [TN('a^3 + b^3 = (a + b)(a^2 − ab + b^2)') + '<br>' + TN('a^3 − b^3 = (a − b)(a^2 + ab + b^2)'), '삼차 이상의 식: f(a) = 0 이 되는 a 를 찾아 x − a 로 나눈다(인수정리와 조립제법).'], t: ['같은 덩어리가 되풀이되면 한 문자로 바꾸어 놓고 인수분해한다.'] },
    cards: [
      { k: 'hook', h: '전개를 거꾸로',
        t0: [T('넓이가 x^2 + 5x + 6 인 직사각형이 있다. 가로와 세로의 길이를 찾는 일이 <b>인수분해</b>다. 전개를 거꾸로 하는 것이다.')],
        f: ['zarea', { cols: [['x', 84], ['3', 54]], rows: [['x', 60], ['2', 34]], cells: [['x^2', '3x'], ['2x', '6']], fc: [['b', 'a'], ['a', 'r']], tot: 'x^2 + 5x + 6 = (x + 2)(x + 3)' }],
        t: ['곱셈 공식을 오른쪽에서 왼쪽으로 읽으면 인수분해 공식이 된다. 여기서는 세제곱이 들어간 공식과, 공식이 바로 보이지 않을 때 쓰는 방법 두 가지를 더 배운다.'] },
      { k: 'rule', h: '세제곱이 들어간 공식',
        f: Z2SYN(['a^3 + b^3', 'a^3 − b^3'], ['일차식', '이차식'], [['a + b', 'a − b'], ['a^2 − ab + b^2', 'a^2 + ab + b^2']], null, { cw: 114, lw: 50 }),
        t: ['일차식의 부호는 처음 식의 가운데 부호와 같고, 이차식의 가운데 항 ab 의 부호는 그 반대다.'],
        box: [TN('a^3 + b^3 = (a + b)(a^2 − ab + b^2)') + '<br>' + TN('a^3 − b^3 = (a − b)(a^2 + ab + b^2)'), TN('a^3 + 3a^2b + 3ab^2 + b^3 = (a + b)^3') + '<br>' + TN('a^3 − 3a^2b + 3ab^2 − b^3 = (a − b)^3'), TN('a^2 + b^2 + c^2 + 2ab + 2bc + 2ca') + ' = ' + TN('(a + b + c)^2')],
        ex: [T('x^3 + 8 을 인수분해하기'), T('x^3 + 2^3 = (x + 2)(x^2 − 2x + 4)')] },
      { k: 'see', h: '같은 덩어리는 한 문자로',
        t0: [T('(x^2 + x)^2 − 8(x^2 + x) + 12 를 전개하면 사차식이 되어 복잡하다. 그런데 x^2 + x 가 두 번 나온다. 이 덩어리를 t 라는 한 문자로 바꾸면 이차식이 된다.')],
        f: Z2SYN(['식'], ['처음 식', 't 로 바꾸기', '인수분해', '되돌리기'], [['(x^2 + x)^2 − 8(x^2 + x) + 12'], ['t^2 − 8t + 12'], ['(t − 2)(t − 6)'], ['(x^2 + x − 2)(x^2 + x − 6)']], function (r) { return r === 3; }, { cw: 206, lw: 78, z: 13 }),
        t: [T('아직 끝이 아니다. x^2 + x − 2 = (x + 2)(x − 1), x^2 + x − 6 = (x + 3)(x − 2) 로 더 나누어진다. 답은 ') + NB('(x + 2)(x − 1)(x + 3)(x − 2)') + ' 다.', T('x^4 − 5x^2 + 4 처럼 x^2 만 나오는 식은 x^2 을 t 로 바꾼다. t^2 − 5t + 4 = (t − 1)(t − 4) 이므로 (x^2 − 1)(x^2 − 4) 가 된다.')] },
      { k: 'walk', h: '삼차식의 인수분해', q: T('x^3 − 4x^2 + x + 6 을 인수분해하면?'),
        f: Z2SYN(['x^3', 'x^2', 'x', '상수항'], ['계수', '−1 을 곱함', '더한 값'], [[1, '−4', 1, 6], ['', '−1', 5, '−6'], [1, '−5', 6, 0]], function (r, c) { return r === 2 && c === 3; }, { cw: 50, lw: 82 }),
        steps: [['f(−1) = −1 − 4 − 1 + 6 = 0', T('f(x) = x^3 − 4x^2 + x + 6 이라 하고 f(a) = 0 이 되는 a 를 찾는다. 상수항 6 의 약수 ±1, ±2, ±3, ±6 을 차례로 넣어 본다. f(1) = 4 는 아니고 f(−1) = 0 이다.')], ['f(x) = (x + 1)Q(x)', '인수정리에 따라 f(−1) = 0 이면 x + 1 이 인수다.'], [T('Q(x) = x^2 − 5x + 6'), '조립제법으로 x + 1 로 나눈 몫을 구한다(위 표). 마지막 수가 0 이므로 나누어떨어진다.'], ['f(x) = (x + 1)(x − 2)(x − 3)', '몫을 한 번 더 인수분해한다.']], a: '(x + 1)(x − 2)(x − 3)',
        ask: ['f(2) 와 f(3) 의 값은?', '둘 다 0 이다. x − 2 와 x − 3 이 인수이기 때문이다.'] },
      { k: 'trap', h: '더 나눌 수 있는데 멈추기',
        f: ['zrow', { rows: [{ it: ['x^4 − 1'], z: 16, c: 'k', sp: 2 }, { it: ['x^2 + 1', 'x^2 − 1'], gap: 110, z: 16, c: 'g r', sp: 2 }, { it: ['x^2 + 1', 'x + 1', 'x − 1'], gap: 84, z: 16, c: 'g b b' }] }],
        bad: T('x^4 − 1 을 인수분해하면 (x^2 + 1)(x^2 − 1) 이다.'), good: T('x^2 − 1 은 (x + 1)(x − 1) 로 더 나누어진다. 답은 ') + TN('(x^2 + 1)(x + 1)(x − 1)') + T(' 이다. 계수가 실수인 범위에서 x^2 + 1 은 더 나눌 수 없다.') }
    ] };

  Z2N.cx = { id: 'cx', n: '복소수', s: '제곱해서 −1 이 되는 수 i', ty: ['cxop', 'cxeq', 'cxpow'], chk: ['Z2.cxop', 'Z2.cxeq', 'Z2.cxpow'],
    gist: { f: ['zrow', { rows: [{ it: ['3', '+', '2', 'i'], gap: 34, z: 18, c: 'b k r k', grp: [[0, 0, '실수부분', 'b'], [2, 2, '허수부분', 'r']] }] }],
      box: [TN('i^2 = −1'), '<b>복소수</b> a + bi (a, b 는 실수): a 는 실수부분, b 는 허수부분', '<b>켤레복소수</b>: a + bi 와 a − bi. 곱하면 ' + TN('a^2 + b^2')], t: [T('계산할 때는 i 를 문자처럼 다루고, i^2 이 나오면 −1 로 바꾼다.')] },
    cards: [
      { k: 'hook', h: '제곱해서 −1 이 되는 수',
        t0: [T('실수는 제곱하면 언제나 0 이상이다. 그래서 방정식 x^2 = −1 은 실수 안에서는 풀 수 없다.')],
        f: Z2SYN(['−2', '−1', '0', '1', '2'], ['x^2'], [[4, 1, 0, 1, 4]], null, { cw: 44, lw: 44, tl: 'x' }),
        t: ['그래서 제곱하면 −1 이 되는 새로운 수를 하나 만들고 <b>i</b> 라고 쓴다. 이 수를 <b>허수단위</b>라고 한다.'],
        box: [TN('i^2 = −1') + ',  ' + NB('i = ' + rt('−1'))] },
      { k: 'rule', h: '복소수',
        t0: ['실수 a, b 에 대하여 ' + NB('a + bi') + ' 꼴로 나타내는 수를 <b>복소수</b>라고 한다. a 를 <b>실수부분</b>, b 를 <b>허수부분</b>이라고 한다.'],
        f: ['zrow', { rows: [{ it: ['3', '+', '2', 'i'], gap: 34, z: 18, c: 'b k r k', grp: [[0, 0, '실수부분', 'b'], [2, 2, '허수부분', 'r']] }] }],
        rh: ['허수부분 b', '어떤 수인가'], rows: [['b = 0 일 때', 'a + 0i = a. 실수다'], ['b ≠ 0 일 때', '실수가 아닌 복소수. <b>허수</b>라고 한다 (3 + 2i, −i 등)']],
        box: ['<b>서로 같을 조건</b> (a, b, c, d 는 실수)<br>' + NB('a + bi = c + di') + ' 이면 ' + NB('a = c, b = d') + '<br>' + NB('a + bi = 0') + ' 이면 ' + NB('a = 0, b = 0')],
        t: ['실수부분은 실수부분끼리, 허수부분은 허수부분끼리 같아야 두 복소수가 같다.'] },
      { k: 'see', h: '복소수의 사칙연산',
        f: Z2OPS, ctl: { k: 'tabs', o: ['덧셈', '뺄셈', '곱셈', '나눗셈'], v: 0 },
        cap: '2 + 3i 와 1 − i 의 계산. 아래에서 연산을 고른다.',
        rh: ['연산', '계산하는 방법'], rows: [['덧셈 · 뺄셈', '실수부분끼리, 허수부분끼리 계산한다'], ['곱셈', T('i 를 문자처럼 보고 전개한 뒤 i^2 을 −1 로 바꾼다')], ['나눗셈', '분모의 켤레복소수를 분모와 분자에 똑같이 곱한다']],
        t: function (v) { return [['(2 + 3i) + (1 − i) = 3 + 2i'], ['(2 + 3i) − (1 − i) = 1 + 4i'], [T('(2 + 3i)(1 − i) = 2 − 2i + 3i − 3i^2'), T('i^2 = −1 이므로 −3i^2 = 3 이다. 답은 5 + i 다.')], [fr('2 + 3i', '1 − i') + ' = ' + fr('(2 + 3i)(1 + i)', '(1 − i)(1 + i)') + ' = ' + fr('−1 + 5i', '2'), T('분모는 (1 − i)(1 + i) = 1 − i^2 = 2, 분자는 2 + 2i + 3i + 3i^2 = −1 + 5i 다.')]][v]; } },
      { k: 'rule', h: '켤레복소수',
        t0: ['복소수 a + bi 에서 허수부분의 부호만 바꾼 a − bi 를 a + bi 의 <b>켤레복소수</b>라고 한다.'],
        f: Z2SYN(['복소수', '켤레복소수', '합', '곱'], ['예'], [['3 + 2i', '3 − 2i', '6', '13']], function (r, c) { return c > 1; }, { cw: 66, lw: 30, z: 13 }),
        box: [NB('(a + bi) + (a − bi) = 2a'), TN('(a + bi)(a − bi) = a^2 + b^2')],
        t: ['켤레복소수끼리 더하거나 곱하면 언제나 실수가 된다. 나눗셈에서 분모를 실수로 만들 때 이 성질을 쓴다.'],
        ex: [fr('1', '1 + i') + ' 을 a + bi 꼴로 나타내기', fr('1 − i', '(1 + i)(1 − i)') + ' = ' + fr('1 − i', '2') + ' = ' + fr('1', '2') + ' − ' + fr('1', '2') + 'i'] },
      { k: 'see', h: 'i 의 거듭제곱은 4개가 되풀이된다',
        f: Z2SYN(['i', 'i^2', 'i^3', 'i^4', 'i^5', 'i^6'], ['값'], [['i', '−1', '−i', '1', 'i', '−1']], function (r, c) { return c === 3; }, { cw: 42, lw: 34 }),
        t: [T('i^3 = i^2 × i = −i, i^4 = (i^2)^2 = 1 이다. i^4 = 1 이므로 그 뒤로는 i, −1, −i, 1 이 차례로 되풀이된다.'), T('지수를 4 로 나눈 나머지만 보면 된다. i^{10} 은 10 = 4 × 2 + 2 이므로 i^2 = −1 이다.')],
        box: [T('i^4 = 1.  i 의 거듭제곱은 i, −1, −i, 1 이 되풀이된다.')] },
      { k: 'rule', h: '음수의 제곱근',
        t0: [T('(2i)^2 = 4i^2 = −4 이고 (−2i)^2 = −4 다. 그래서 −4 의 제곱근은 2i 와 −2i 다.')],
        f: Z2SYN(['x^2 = −1', 'x^2 = −4', 'x^2 = −9'], ['x'], [['±i', '±2i', '±3i']], null, { cw: 80, lw: 30 }),
        box: ['a &gt; 0 일 때<br>' + NB(rt('−a') + ' = ' + rt('a') + ' i') + '<br>−a 의 제곱근은 ' + NB('±' + rt('a') + ' i')],
        t: [NB(rt('−4') + ' = 2i') + ', ' + NB(rt('−3') + ' = ' + rt('3') + ' i') + ' 다.', '근호 안이 음수인 수끼리 계산할 때는 먼저 i 를 써서 고친다. ' + NB(rt('−2') + ' × ' + rt('−8') + ' = ' + rt('2') + ' i × ' + rt('8') + ' i') + T(' = 4i^2 = −4 다.')] },
      { k: 'walk', h: '근호 안이 음수가 되는 이차방정식', q: T('이차방정식 x^2 − 4x + 5 = 0 의 근은?'),
        f: Z2DISC(2),
        steps: [['x = ' + fr('4 ± ' + rt('16 − 20'), '2'), '근의 공식에 a = 1, b = −4, c = 5 를 넣는다.'], ['x = ' + fr('4 ± ' + rt('−4'), '2'), '근호 안이 음수다. 그래프가 x축과 만나지 않으므로 실근은 없다. 그러나 복소수 범위에서는 근이 있다.'], ['x = ' + fr('4 ± 2i', '2'), rt('−4') + ' = 2i 로 고친다.'], ['x = 2 ± i', '2 로 약분한다.']], a: 'x = 2 + i 또는 x = 2 − i',
        ask: ['두 근은 서로 어떤 사이일까?', '켤레복소수다. 허수인 근을 <b>허근</b>이라고 한다. 계수가 실수인 이차방정식이 허근을 가지면 두 허근은 언제나 켤레복소수다.'] }
    ] };

  // ──────── Z2 (이어서): 이차방정식과 이차함수, 여러 가지 방정식, 연립일차부등식, 행렬 ────────
  var Z2SQ = function (x) { return x * x; };
  var Z2MEET = ['zplane', { x: [-3, 4], y: [-1, 6], h: 204, grid: 1, xt: [-1, 2], yt: [1, 4], fs: [{ f: Z2SQ, c: 'b', w: 2.2 }, { f: function (x) { return x + 2; }, c: 'g', w: 1.8 }], sg: [[-1, 0, -1, 1, 'r', 1, 1.2], [2, 0, 2, 4, 'r', 1, 1.2]], ps: [[-1, 1, '', 'n', 'r'], [2, 4, '', 'n', 'r']], tx: [[-1.1, 5.3, 'y = x^2', { c: 'b' }], [3.9, 3.3, 'y = x + 2', { c: 'g', a: 'e' }]] }];
  var Z2LK = function (v) { var k = [3, -1, -3][v]; return ['zplane', { x: [-3, 4], y: [-4, 10], h: 220, grid: 1, xt: v === 0 ? [-1, 3] : v === 1 ? [1] : [], yt: [], fs: [{ f: Z2SQ, c: 'b', w: 2.2 }, { f: function (x) { return 2 * x + k; }, c: 'g', w: 1.8 }], ps: [[[-1, 1, '', 'n', 'r'], [3, 9, '', 'n', 'r']], [[1, 1, '', 'n', 'r']], []][v], tx: [[3.9, -3.1, ['두 점에서 만난다', '한 점에서 만난다 (접한다)', '만나지 않는다'][v], { c: 'r', a: 'e', b: 1 }]] }]; };
  var Z2RNG = function (v) { var a = [0, 3, 0][v], b = [3, 4, 1][v], hi = [[0, 5], [4, 5], [0, 5]][v], lo = [[2, 1], [3, 2], [1, 2]][v]; return ['zplane', { x: [-1, 5], y: [-1, 7], h: 204, grid: 1, xt: [a, b].filter(function (t) { return t; }), yt: [hi[1], lo[1]], fs: [{ f: Z2F, c: 'y', d: 1, w: 1.4 }, { f: Z2F, a: a, b: b, c: 'b', w: 3.2 }], sg: [[a, 0, b, 0, 'r', 0, 4.2], [0, hi[1], hi[0], hi[1], 'r', 1, 1.1], [0, lo[1], lo[0], lo[1], 'g', 1, 1.1]], ps: [[hi[0], hi[1], '최대', hi[0] ? 'e' : 'ne', 'r'], [lo[0], lo[1], '최소', 's', 'g']] }]; };
  var Z2CUB = function (x) { return (x + 1) * (x - 2) * (x - 3); };
  var Z2QUA = function (x) { return x * x * x * x - 5 * x * x + 4; };
  var Z2R5 = Math.sqrt(5), Z2R10 = Math.sqrt(10);
  var Z2OVL = function (v) { return ['znum', { min: -1, max: 6, seg: [[[1, 99, 'b', 1, 0, 'x > 1', 1], [-99, 4, 'r', 0, 0, 'x ≤ 4', 0]], [[3, 99, 'b', 0, 0, 'x ≥ 3', 1], [-99, 3, 'r', 0, 0, 'x ≤ 3', 0]], [[4, 99, 'b', 1, 0, 'x > 4', 1], [-99, 1, 'r', 0, 1, 'x < 1', 0]], [[1, 99, 'b', 1, 0, 'x > 1', 1], [4, 99, 'r', 1, 0, 'x > 4', 0]]][v], on: [[[1, 4]], [], [], [[4, 99]]][v], pts: v === 1 ? [[3, 'g', '']] : [] }]; };
  var Z2MA = [[3, 2], [1, 4]], Z2MB = [[1, 0], [2, 5]], Z2MP = [[1, 2], [3, 4]], Z2MQ = [[2, 0], [1, 3]];
  var Z2MOP = function (v) { return ['zmat', { it: [{ m: Z2MA, n: v === 2 ? '' : 'A' }, ['+', '−', ''][v], { m: Z2MB, n: 'B' }, '=', { m: [[[4, 2], [3, 9]], [[2, 2], ['−1', '−1']]][v] || Z2MA, c: 'r' }] }]; };
  var Z2MOP2 = function (v) { return v < 2 ? Z2MOP(v) : ['zmat', { it: ['2', { m: Z2MA, n: 'A' }, '=', { m: [[6, 4], [2, 8]], c: 'r', n: '2A' }] }]; };
  var Z2MUL = function (v) { var i = v >> 1, j = v & 1; return ['zmat', { it: [{ m: Z2MP, n: 'A', hr: [[i, 'b']] }, { m: Z2MQ, n: 'B', hc: [[j, 'r']] }, '=', { m: [[4, 6], [10, 12]], n: 'AB', cw: 34, hl: [[i, j, 'a']] }], cap: ['1 × 2 + 2 × 1 = 4', '1 × 0 + 2 × 3 = 6', '3 × 2 + 4 × 1 = 10', '3 × 0 + 4 × 3 = 12'][v] }]; };

  Z2N.qfun = { id: 'qfun', n: '이차방정식과 이차함수', s: '만나는 점은 방정식의 근, 범위가 있으면 끝 값도 본다', ty: ['qline', 'qmax'], chk: ['Z2.qline', 'Z2.qmax'],
    gist: { f: Z2LK(1), box: [T('이차함수 y = ax^2 + bx + c 의 그래프와 직선 y = mx + n 의 위치 관계는 ') + TN('ax^2 + bx + c = mx + n') + ' 을 정리한 이차방정식의 판별식 D 로 안다.', 'D &gt; 0 :  서로 다른 두 점에서 만난다<br>D = 0 :  한 점에서 만난다 (접한다)<br>D &lt; 0 :  만나지 않는다', 'x 의 범위가 정해진 이차함수의 최댓값과 최솟값: 꼭짓점(범위 안에 있을 때)과 양 끝 값을 견준다.'] },
    cards: [
      { k: 'hook', h: '만나는 점에서는 y 가 같다',
        t0: [T('이차함수 y = x^2 의 그래프와 직선 y = x + 2 가 만나는 점을 찾아보자. 만나는 점에서는 두 식의 y 값이 같다. 그래서 ') + TN('x^2 = x + 2') + ' 를 풀면 된다.'],
        f: Z2MEET,
        t: [TN('x^2 − x − 2 = 0') + ', ' + NB('(x + 1)(x − 2) = 0') + ' 이므로 x = −1 또는 x = 2 다. 그림에서 두 그래프가 만나는 점의 x 좌표와 같다.', '두 그래프가 만나는 점의 x 좌표는 두 식을 같다고 놓은 방정식의 실근이다.'] },
      { k: 'see', h: '직선을 위아래로 움직이면',
        f: Z2LK, ctl: { k: 'tabs', o: ['y = 2x + 3', 'y = 2x − 1', 'y = 2x − 3'], v: 0 },
        cap: T('y = x^2 의 그래프와 기울기가 2 인 직선. 아래에서 직선을 고른다.'),
        t: [T('x^2 = 2x + k, 곧 x^2 − 2x − k = 0 의 판별식은 D = 4 + 4k 다. k = 3 이면 D = 16, k = −1 이면 D = 0, k = −3 이면 D = −8 이다.')],
        rh: ['판별식 D', '그래프와 직선'], rows: [['D &gt; 0', '서로 다른 두 점에서 만난다'], ['D = 0', '한 점에서 만난다 (접한다)'], ['D &lt; 0', '만나지 않는다']],
        box: [T('이차함수 y = ax^2 + bx + c 의 그래프와 직선 y = mx + n 의 위치 관계는 이차방정식 ') + TN('ax^2 + bx + c = mx + n') + ' 의 판별식 D 의 부호로 정해진다.'] },
      { k: 'walk', h: '접할 때의 k', q: T('이차함수 y = x^2 − 2x + 3 의 그래프와 직선 y = 2x + k 가 접할 때, 상수 k 의 값은?'),
        f: ['zplane', { x: [-2, 5], y: [-2, 8], h: 204, grid: 1, xt: [2], yt: [3], fs: [{ f: function (x) { return x * x - 2 * x + 3; }, c: 'b', w: 2.2 }, { f: function (x) { return 2 * x - 1; }, c: 'g', w: 1.8 }], sg: [[2, 0, 2, 3, 'r', 1, 1.1], [0, 3, 2, 3, 'r', 1, 1.1]], ps: [[2, 3, '', 'n', 'r']], tx: [[4.9, 1.2, '접하는 점 (2, 3)', { c: 'r', a: 'e' }]] }],
        steps: [[T('x^2 − 2x + 3 = 2x + k'), '만나는 점에서는 y 가 같다. 두 식을 같다고 놓는다.'], [T('x^2 − 4x + 3 − k = 0'), '한쪽으로 모아 정리한다.'], ['D = 16 − 4(3 − k) = 0', '접하면 만나는 점이 하나뿐이다. 이 이차방정식이 중근을 가져야 하므로 판별식이 0 이다.'], ['k = −1', '16 − 12 + 4k = 0 에서 4k = −4 다.']], a: 'k = −1',
        ask: ['접하는 점의 좌표는?', T('k = −1 을 넣으면 x^2 − 4x + 4 = 0, 곧 (x − 2)^2 = 0 이므로 x = 2 다. y = 2 × 2 − 1 = 3. 접하는 점은 (2, 3) 이다.')] },
      { k: 'see', h: 'x 의 범위가 정해지면',
        t0: [T('이차함수 y = x^2 − 4x + 5 의 그래프에서 굵게 그린 부분만 본다. 가장 높은 점의 높이가 최댓값, 가장 낮은 점의 높이가 최솟값이다.')],
        f: Z2RNG, ctl: { k: 'tabs', o: ['0 ≤ x ≤ 3', '3 ≤ x ≤ 4', '0 ≤ x ≤ 1'], v: 0 },
        t: function (v) { return [['0 ≤ x ≤ 3: 꼭짓점 (2, 1) 이 범위 안에 있다. 최솟값은 1, 최댓값은 f(0) = 5 다.', '3 ≤ x ≤ 4: 꼭짓점이 범위 밖이다. 최솟값은 f(3) = 2, 최댓값은 f(4) = 5 다.', '0 ≤ x ≤ 1: 꼭짓점이 범위 밖이다. 최댓값은 f(0) = 5, 최솟값은 f(1) = 2 다.'][v]]; },
        rh: ['경우', '최댓값과 최솟값'], rows: [['꼭짓점 (2, 1) 이 범위 안에 있을 때', '꼭짓점에서 최소. 최대는 양 끝 가운데 높은 쪽'], ['꼭짓점이 범위 밖에 있을 때', '양 끝 값이 최댓값과 최솟값이다']],
        box: ['x 의 범위가 α ≤ x ≤ β 일 때: f(α), f(β) 와 꼭짓점의 y 좌표(꼭짓점이 범위 안에 있을 때만)를 견준다. 가장 큰 값이 최댓값, 가장 작은 값이 최솟값이다.'] },
      { k: 'walk', h: '범위가 있을 때의 최댓값과 최솟값', q: T('0 ≤ x ≤ 3 에서 이차함수 y = −x^2 + 2x + 4 의 최댓값과 최솟값은?'),
        f: ['zplane', { x: [-2, 4], y: [-1, 6], h: 204, grid: 1, xt: [1, 3], yt: [1, 4, 5], fs: [{ f: function (x) { return -x * x + 2 * x + 4; }, c: 'y', d: 1, w: 1.4 }, { f: function (x) { return -x * x + 2 * x + 4; }, a: 0, b: 3, c: 'b', w: 3.2 }], sg: [[0, 0, 3, 0, 'r', 0, 4.2], [0, 5, 1, 5, 'r', 1, 1.1], [0, 1, 3, 1, 'g', 1, 1.1]], ps: [[1, 5, '최대', 'n', 'r'], [3, 1, '최소', 'e', 'g'], [0, 4, '', 'n', 'b']] }],
        steps: [[T('y = −(x − 1)^2 + 5'), T('완전제곱 꼴로 고친다. −(x^2 − 2x) + 4 = −(x − 1)^2 + 1 + 4 다. 꼭짓점은 (1, 5) 이고 위로 볼록하다.')], ['x = 1 에서 y = 5', '꼭짓점의 x 좌표 1 이 범위 0 ≤ x ≤ 3 안에 있다. 위로 볼록하므로 여기가 가장 높다.'], ['f(0) = 4,  f(3) = 1', '양 끝 값을 구한다. f(3) = −9 + 6 + 4 = 1 이다.'], ['최댓값 5, 최솟값 1', '5, 4, 1 가운데 가장 큰 값과 가장 작은 값이다.']], a: '최댓값 5, 최솟값 1',
        ask: ['범위가 2 ≤ x ≤ 3 으로 바뀌면?', '꼭짓점이 범위 밖이다. 양 끝 값 f(2) = 4, f(3) = 1 이 최댓값과 최솟값이다.'] },
      { k: 'trap', h: '양 끝 값만 넣어 보기',
        f: Z2RNG(0),
        bad: T('0 ≤ x ≤ 3 에서 y = x^2 − 4x + 5 의 최솟값은 f(0) = 5 와 f(3) = 2 가운데 작은 값인 2 다.'), good: '꼭짓점 (2, 1) 이 범위 안에 있다. 최솟값은 1 이다. 양 끝 값을 넣기 전에 꼭짓점의 x 좌표가 범위 안에 있는지부터 본다.' }
    ] };

  Z2N.hieq = { id: 'hieq', n: '여러 가지 방정식', s: '차수가 높아도, 식이 둘이어도 인수분해와 대입으로', ty: ['cubic', 'sysq'], chk: ['Z2.cubic', 'Z2.sysq'],
    gist: { f: ['zplane', { x: [-2, 4], y: [-4, 8], h: 196, grid: 1, xt: [], yt: [], fs: [{ f: Z2CUB, c: 'b', w: 2.2 }], ps: [[0, 6, '6', 'nw', 'b'], [-1, 0, '−1', 'se', 'r'], [2, 0, '2', 'sw', 'r'], [3, 0, '3', 'se', 'r']] }],
      box: ['<b>삼차방정식 · 사차방정식</b>: f(x) = 0 꼴로 정리 → 인수분해 → 인수마다 0 으로 놓고 푼다.', '<b>연립이차방정식</b>: 일차식이 있으면 한 문자에 대해 정리해서 대입한다. 둘 다 이차식이면 한 식을 인수분해해서 일차식 두 개로 나눈다.'] },
    cards: [
      { k: 'hook', h: '삼차방정식도 곱이 0 이면',
        t0: [T('삼차방정식 x^3 − 4x^2 + x + 6 = 0 을 풀어 보자. 좌변을 인수분해하면 ') + NB('(x + 1)(x − 2)(x − 3) = 0') + ' 이다.'],
        f: ['zplane', { x: [-2, 4], y: [-4, 8], h: 204, grid: 1, xt: [], yt: [], fs: [{ f: Z2CUB, c: 'b', w: 2.2 }], ps: [[0, 6, '6', 'nw', 'b'], [-1, 0, '−1', 'se', 'r'], [2, 0, '2', 'sw', 'r'], [3, 0, '3', 'se', 'r']] }],
        cap: T('y = x^3 − 4x^2 + x + 6 의 그래프'),
        t: ['세 식을 곱해서 0 이면 셋 중 적어도 하나가 0 이다. 그래서 x = −1 또는 x = 2 또는 x = 3 이다. 그래프가 x축과 만나는 세 곳이다.'],
        box: ['삼차방정식 · 사차방정식을 푸는 순서<br>① 모든 항을 좌변으로 옮긴다<br>② 좌변을 인수분해한다 (인수정리, 조립제법)<br>③ 인수마다 0 으로 놓고 푼다'] },
      { k: 'walk', h: '허근이 나오는 삼차방정식', q: T('삼차방정식 x^3 − 1 = 0 의 근은?'),
        f: ['zplane', { x: [-2, 3], y: [-4, 6], h: 196, grid: 1, xt: [1], yt: [], fs: [{ f: function (x) { return x * x * x - 1; }, c: 'b', w: 2.2 }], ps: [[1, 0, '', 'n', 'r']], tx: [[-1.9, 5.2, 'y = x^3 − 1', { c: 'b', a: 's' }]] }],
        steps: [[T('(x − 1)(x^2 + x + 1) = 0'), T('a^3 − b^3 = (a − b)(a^2 + ab + b^2) 을 쓴다.')], [T('x − 1 = 0 또는 x^2 + x + 1 = 0'), '곱이 0 이면 둘 중 하나가 0 이다.'], ['x = ' + fr('−1 ± ' + rt('1 − 4'), '2'), T('x^2 + x + 1 = 0 에 근의 공식을 쓴다. 근호 안이 −3 이다.')], ['x = 1 또는 x = ' + fr('−1 ± ' + rt('3') + 'i', '2'), rt('−3') + ' = ' + rt('3') + 'i 로 고친다.']], a: 'x = 1 또는 x = ' + fr('−1 ± ' + rt('3') + 'i', '2'),
        ask: ['실근은 몇 개일까?', '1개다. 그래프가 x축과 한 번만 만난다. 나머지 두 근은 허근이라서 그래프에는 나타나지 않는다.'] },
      { k: 'see', h: T('사차방정식: x^2 을 한 문자로'),
        t0: [T('x^4 − 5x^2 + 4 = 0 에는 x^2 만 나온다. x^2 = t 로 놓으면 ') + TN('t^2 − 5t + 4 = 0') + ', ' + NB('(t − 1)(t − 4) = 0') + ' 이다.'],
        f: ['zplane', { x: [-3, 3], y: [-3, 6], h: 200, grid: 1, xt: [], yt: [], fs: [{ f: Z2QUA, c: 'b', w: 2.2 }], ps: [[-2, 0, '−2', 'sw', 'r'], [-1, 0, '−1', 'se', 'r'], [1, 0, '1', 'sw', 'r'], [2, 0, '2', 'se', 'r']] }],
        cap: T('y = x^4 − 5x^2 + 4 의 그래프. x축과 네 곳에서 만난다.'),
        t: [T('t = 1 또는 t = 4 이므로 x^2 = 1 또는 x^2 = 4 다. 따라서 x = ±1 또는 x = ±2 다.'), 't 의 값을 구한 데서 멈추지 말고 x 로 되돌려야 한다.'] },
      { k: 'rule', h: '연립이차방정식: 일차식을 대입한다',
        t0: ['미지수가 2개인 연립방정식에서 차수가 가장 높은 식이 이차식이면 <b>연립이차방정식</b>이라고 한다.', SYS('y = x + 1', 'x^2 + y^2 = 5') + ' 를 풀어 보자. 일차식을 이차식에 대입하면 미지수가 하나로 줄어든다.'],
        f: ['zplane', { x: [-4, 4], y: [-3.4, 3.4], eq: 1, xt: [], yt: [], circ: [[0, 0, Z2R5, 'b']], fs: [{ f: function (x) { return x + 1; }, c: 'g', w: 1.8 }], ps: [[1, 2, '(1, 2)', 'e', 'r'], [-2, -1, '(−2, −1)', 'w', 'r']] }],
        t: [TN('x^2 + (x + 1)^2 = 5') + T(' 를 정리하면 x^2 + x − 2 = 0, ') + NB('(x − 1)(x + 2) = 0') + ' 이다.', 'x = 1 이면 y = 2, x = −2 이면 y = −1 이다. 원과 직선이 만나는 두 점이다.'],
        box: ['일차방정식을 한 문자에 대하여 정리한 다음 이차방정식에 대입한다.'],
        ex: [SYS('x + y = 5', 'xy = 6'), 'y = 5 − x 를 대입하면 x(5 − x) = 6', T('x^2 − 5x + 6 = 0 에서 x = 2 또는 x = 3. 해는 x = 2, y = 3 또는 x = 3, y = 2')] },
      { k: 'walk', h: '두 식이 모두 이차식일 때', q: '연립방정식 ' + SYS('x^2 − xy − 2y^2 = 0', 'x^2 + y^2 = 20') + ' 의 해 가운데 x, y 가 모두 정수인 것은?',
        f: ['zplane', { x: [-6, 6], y: [-5, 5], eq: 1, xt: [], yt: [], circ: [[0, 0, Math.sqrt(20), 'b']], fs: [{ f: function (x) { return x / 2; }, c: 'g', w: 1.8 }, { f: function (x) { return -x; }, c: 'a', w: 1.8 }], ps: [[4, 2, '(4, 2)', 'se', 'r'], [-4, -2, '(−4, −2)', 'nw', 'r'], [Z2R10, -Z2R10, '', 'n', 'a'], [-Z2R10, Z2R10, '', 'n', 'a']], tx: [[5.9, 4.3, 'x = 2y', { c: 'g', a: 'e' }], [-5.9, 2.4, 'x = −y', { c: 'a', a: 's' }]] }],
        steps: [['(x − 2y)(x + y) = 0', '상수항이 0 인 첫째 식을 인수분해한다.'], ['x = 2y 또는 x = −y', '일차식 두 개로 나뉘었다. 하나씩 둘째 식에 대입한다.'], [T('x = 2y 일 때: 5y^2 = 20'), T('(2y)^2 + y^2 = 20 이다. y = ±2 이므로 x = 4, y = 2 또는 x = −4, y = −2 다.')], [T('x = −y 일 때: 2y^2 = 20'), 'y = ±' + rt('10') + ' 이다. 정수가 아니다.']], a: 'x = 4, y = 2 또는 x = −4, y = −2',
        ask: ['이 연립방정식의 해는 모두 몇 쌍일까?', '4쌍이다. 그림에서 원과 두 직선이 만나는 점이 4개다.'] },
      { k: 'trap', h: 'x 와 y 를 아무렇게나 짝짓기',
        f: Z2SYN(['x', 'y = x + 1'], ['첫째 해', '둘째 해'], [[1, 2], ['−2', '−1']], null, { cw: 80, lw: 70 }),
        bad: 'x = 1 또는 x = −2 이고 y = 2 또는 y = −1 이므로 해는 (1, 2), (1, −1), (−2, 2), (−2, −1) 네 쌍이다.', good: 'x 의 값마다 일차식에 넣어서 짝이 되는 y 를 구한다. x = 1 이면 y = 2, x = −2 이면 y = −1 이다. 해는 두 쌍뿐이다.' }
    ] };

  Z2N.lsys = { id: 'lsys', n: '연립일차부등식', s: '두 범위가 겹치는 부분', ty: ['lsys', 'lsysn'], chk: ['Z2.lsys', 'Z2.lsysn'],
    gist: { f: Z2OVL(0), box: ['<b>연립부등식의 해</b>: 각 부등식의 해를 수직선에 그렸을 때 겹치는 부분', 'A &lt; B &lt; C 꼴은 A &lt; B 와 B &lt; C 로 나누어 푼다.'], t: ['겹치는 부분이 없으면 해가 없다.'] },
    cards: [
      { k: 'hook', h: '두 조건을 모두 만족해야 할 때',
        t0: ['어린이 요금은 8살 이상 13살 미만일 때만 낸다고 하자. 나이를 x 라 하면 ' + NB('x ≥ 8') + ' 과 ' + NB('x &lt; 13') + ' 을 <b>둘 다</b> 만족해야 한다.'],
        f: ['znum', { min: 5, max: 16, seg: [[8, 99, 'b', 0, 0, 'x ≥ 8', 1], [-99, 13, 'r', 0, 1, 'x < 13', 0]], on: [[8, 13]] }],
        t: ['부등식 두 개를 한 쌍으로 묶은 것을 <b>연립부등식</b>이라고 한다. 일차부등식끼리 묶으면 연립일차부등식이다.', '해는 수직선에서 두 범위가 겹치는 부분이다. 여기서는 ' + NB('8 ≤ x &lt; 13') + ' 이다.'] },
      { k: 'see', h: '겹치는 모양 네 가지',
        f: Z2OVL, ctl: { k: 'tabs', o: ['사이', '한 점', '없음', '한쪽'], v: 0 },
        cap: '초록색으로 칠한 곳이 두 범위가 겹치는 부분이다.',
        rh: ['두 부등식', '해'], rows: [['x &gt; 1,  x ≤ 4', '1 &lt; x ≤ 4'], ['x ≥ 3,  x ≤ 3', 'x = 3'], ['x &gt; 4,  x &lt; 1', '해가 없다'], ['x &gt; 1,  x &gt; 4', 'x &gt; 4']],
        t: ['경계의 점이 색칠된 점(포함)인지 빈 점(포함하지 않음)인지까지 본다.'] },
      { k: 'walk', h: '연립일차부등식 풀기', q: '연립부등식 ' + SYS('3x − 1 > 5', '2x + 1 ≤ x + 6') + ' 의 해는?',
        f: ['znum', { min: -1, max: 8, seg: [[2, 99, 'b', 1, 0, 'x > 2', 1], [-99, 5, 'r', 0, 0, 'x ≤ 5', 0]], on: [[2, 5]] }],
        steps: [['x &gt; 2', '첫째 부등식을 푼다. 3x &gt; 6 이다.'], ['x ≤ 5', '둘째 부등식을 푼다. x 를 왼쪽으로, 수를 오른쪽으로 옮기면 2x − x ≤ 6 − 1 이다.'], ['2 &lt; x ≤ 5', '수직선에 두 범위를 그리고 겹치는 부분을 읽는다.']], a: '2 &lt; x ≤ 5',
        ask: ['이 해에 들어 있는 정수는 몇 개일까?', '3, 4, 5 의 3개다. 2 는 들어가지 않고 5 는 들어간다.'] },
      { k: 'rule', h: 'A &lt; B &lt; C 꼴',
        t0: [NB('−1 &lt; 2x + 1 ≤ 7') + ' 은 ' + NB('−1 &lt; 2x + 1') + ' 과 ' + NB('2x + 1 ≤ 7') + ' 을 한 줄로 이어 쓴 것이다.'],
        f: ['znum', { min: -3, max: 5, seg: [[-1, 99, 'b', 1, 0, 'x > −1', 1], [-99, 3, 'r', 0, 0, 'x ≤ 3', 0]], on: [[-1, 3]] }],
        box: ['A &lt; B &lt; C 꼴의 부등식은 연립부등식 ' + SYS('A < B', 'B < C') + ' 로 고쳐서 푼다.'],
        t: ['x 가 가운데에만 있으면 세 변에 같은 계산을 한꺼번에 해도 된다. 세 변에서 1 을 빼면 −2 &lt; 2x ≤ 6, 2 로 나누면 ' + NB('−1 &lt; x ≤ 3') + ' 이다.', '음수를 곱하거나 음수로 나눌 때는 부등호의 방향이 모두 바뀐다.'] },
      { k: 'trap', h: '이웃하지 않은 것끼리 묶기',
        f: ['znum', { min: -1, max: 8, seg: [[1, 99, 'b', 1, 0, 'x > 1', 1], [-99, 6, 'r', 0, 1, 'x < 6', 0]], on: [[1, 6]] }],
        bad: 'x &lt; 2x − 1 &lt; x + 5 를 x &lt; 2x − 1 과 x &lt; x + 5 로 나누어 푼다.', good: '이웃한 것끼리 묶어야 한다. ' + NB('x &lt; 2x − 1') + ' 과 ' + NB('2x − 1 &lt; x + 5') + ' 다. 풀면 x &gt; 1, x &lt; 6 이므로 해는 ' + NB('1 &lt; x &lt; 6') + ' 이다.' }
    ] };

  Z2N.qsysCard = { k: 'see', h: '연립이차부등식',
    t0: ['이차부등식이 들어 있는 연립부등식도 푸는 방법은 같다. 하나씩 풀어서 수직선에 그리고 겹치는 부분을 찾는다.', SYS('x^2 − 4x + 3 ≤ 0', 'x^2 − x − 2 > 0') + ' 을 풀어 보자.'],
    f: ['znum', { min: -3, max: 5, seg: [[1, 3, 'b', 0, 0, '1 ≤ x ≤ 3', 1], [-99, -1, 'r', 0, 1, 'x < −1', 0], [2, 99, 'r', 1, 0, 'x > 2', 0]], on: [[2, 3]] }],
    rh: ['부등식', '해'], rows: [['(x − 1)(x − 3) ≤ 0', '1 ≤ x ≤ 3'], ['(x + 1)(x − 2) &gt; 0', 'x &lt; −1 또는 x &gt; 2'], ['겹치는 부분', '2 &lt; x ≤ 3']],
    t: ['2 는 둘째 부등식의 해가 아니므로 들어가지 않는다. 3 은 두 부등식의 해에 모두 들어 있다.'] };

  Z2N.mat = { id: 'mat', n: '행렬', s: '수를 표처럼 묶어서 한꺼번에 계산한다', ty: ['mel', 'madd', 'mmul'], chk: ['Z2.mel', 'Z2.madd', 'Z2.mmul'],
    gist: { f: Z2MUL(0), box: ['<b>m × n 행렬</b>: 행(가로줄)이 m 개, 열(세로줄)이 n 개인 행렬', '<b>덧셈 · 뺄셈 · 실수배</b>: 같은 자리의 성분끼리 계산한다.', IT('<b>곱셈 AB</b>: A 의 행과 B 의 열에서 차례대로 곱해서 더한다. AB 와 BA 는 다를 수 있다.')] },
    cards: [
      { k: 'hook', h: '표에서 수만 뽑아 묶는다',
        t0: ['매점에서 1반은 빵 3개와 우유 2개를, 2반은 빵 1개와 우유 4개를 샀다. 표로 정리한 다음 수만 뽑아서 괄호로 묶어 보자.'],
        f: ['zmat', { it: [{ m: Z2MA, rl: ['1반', '2반'], cl: ['빵', '우유'], cw: 38 }] }],
        t: ['이렇게 수나 문자를 직사각형 모양으로 늘어놓고 괄호로 묶은 것을 <b>행렬</b>이라고 한다. 늘어놓은 수 하나하나를 그 행렬의 <b>성분</b>이라고 한다.'] },
      { k: 'rule', h: '행, 열, 성분',
        t0: ['성분을 가로로 늘어놓은 줄을 <b>행</b>, 세로로 늘어놓은 줄을 <b>열</b>이라고 한다. 행은 위에서부터, 열은 왼쪽에서부터 센다.'],
        f: ['zmat', { it: [{ m: [[1, 2, 3], [4, 5, 6]], rl: ['제1행', '제2행'], cl: ['제1열', '제2열', '제3열'], cw: 44, hr: [[1, 'b']], hc: [[2, 'r']], hl: [[1, 2, 'a']] }] }],
        cap: '2 × 3 행렬. 제2행과 제3열이 만나는 자리의 성분은 6 이다.',
        box: ['행이 m 개, 열이 n 개인 행렬: <b>m × n 행렬</b>', '제 i 행과 제 j 열이 만나는 자리의 성분: <b>(i, j) 성분</b>. ' + T('a_{ij}') + ' 로 나타낸다.', '행의 개수와 열의 개수가 같은 행렬: <b>정사각행렬</b>', '2 × 2 행렬은 <b>이차정사각행렬</b>이라고 한다.'],
        t: ['두 행렬의 행의 개수와 열의 개수가 각각 같고, 같은 자리의 성분이 모두 같을 때 두 행렬은 <b>서로 같다</b>고 한다.'] },
      { k: 'walk', h: '성분이 식으로 주어질 때', q: T('이차정사각행렬 A 의 (i, j) 성분 a_{ij} 가 a_{ij} = i + 2j 일 때, 행렬 A 의 모든 성분의 합은?'),
        f: ['zmat', { it: [{ m: [[3, 5], [4, 6]], rl: ['i = 1', 'i = 2'], cl: ['j = 1', 'j = 2'], cw: 44 }] }],
        steps: [[T('a_{11} = 1 + 2 × 1 = 3'), '제1행 제1열의 성분이다. i = 1, j = 1 을 넣는다.'], [T('a_{12} = 1 + 2 × 2 = 5'), '제1행 제2열. i = 1, j = 2 다. 앞의 수가 행, 뒤의 수가 열이다.'], [T('a_{21} = 4,  a_{22} = 6'), 'i = 2 일 때 j = 1, 2 를 차례로 넣는다.'], ['3 + 5 + 4 + 6 = 18', '네 성분을 모두 더한다.']], a: '18',
        ask: [T('a_{12} 와 a_{21} 은 같을까?'), '다르다. 5 와 4 다. 행과 열의 순서를 바꾸면 다른 자리가 된다.'] },
      { k: 'see', h: '덧셈, 뺄셈, 실수배',
        t0: ['어제 산 것을 행렬 A 로, 오늘 산 것을 행렬 B 로 나타냈다고 하자. 이틀 동안 산 것은 같은 자리의 수끼리 더하면 된다.'],
        f: Z2MOP2, ctl: { k: 'tabs', o: ['A + B', 'A − B', '2A'], v: 0 },
        box: ['<b>덧셈 · 뺄셈</b>: 같은 자리의 성분끼리 더하거나 뺀다. 행의 개수와 열의 개수가 각각 같은 행렬끼리만 할 수 있다.', '<b>실수배 kA</b>: 모든 성분에 실수 k 를 곱한다.'],
        t: ['성분이 모두 0 인 행렬을 <b>영행렬</b>이라 하고 O 로 나타낸다. A + O = A 다.', '덧셈은 수의 덧셈처럼 순서를 바꾸어도 된다. A + B = B + A,  (A + B) + C = A + (B + C).'] },
      { k: 'see', h: '곱셈은 행과 열을 곱해서 더한다',
        t0: ['빵이 1천 원, 우유가 2천 원이라고 하자. 1반이 낸 돈은 3 × 1 + 2 × 2 = 7(천 원), 2반이 낸 돈은 1 × 1 + 4 × 2 = 9(천 원)이다.'],
        f: ['zmat', { it: [{ m: Z2MA, rl: ['1반', '2반'], cl: ['빵', '우유'], cw: 38, hr: [[0, 'b']] }, { m: [[1], [2]], cl: ['값'], hc: [[0, 'r']] }, '=', { m: [[7], [9]], cl: ['낸 돈'], hl: [[0, 0, 'a']], cw: 38 }] }],
        t: ['앞 행렬의 <b>행</b>과 뒤 행렬의 <b>열</b>에서 같은 순서에 있는 성분끼리 곱한 다음 모두 더한다. 이것이 행렬의 곱셈이다.', '그래서 앞 행렬의 열의 개수와 뒤 행렬의 행의 개수가 같아야 곱할 수 있다. m × k 행렬과 k × n 행렬을 곱하면 m × n 행렬이 된다.'] },
      { k: 'rule', h: '2 × 2 행렬의 곱',
        f: Z2MUL, ctl: { k: 'tabs', o: ['(1, 1)', '(1, 2)', '(2, 1)', '(2, 2)'], v: 0 },
        cap: IT('아래에서 AB 의 성분을 하나씩 고른다.') + ' (i, j) 성분은 A 의 제 i 행과 B 의 제 j 열로 만든다.',
        box: [MT([['a', 'b'], ['c', 'd']]) + MT([['p', 'q'], ['r', 's']]) + ' = ' + MT([['ap + br', 'aq + bs'], ['cp + dr', 'cq + ds']])],
        t: [TM('같은 정사각행렬을 거듭 곱한 것은 수처럼 A^2 = AA, A^3 = A^2A 로 나타낸다.')] },
      { k: 'trap', h: IT('AB 와 BA'),
        f: ['zmat', { it: [{ m: [[4, 6], [10, 12]], n: 'AB', cw: 34, ec: { '0,0': 'r', '0,1': 'r', '1,1': 'r' } }, '와', { m: [[2, 4], [10, 14]], n: 'BA', cw: 34, ec: { '0,0': 'b', '0,1': 'b', '1,1': 'b' } }] }],
        bad: TM('수의 곱셈처럼 AB = BA 다. 그래서 (A + B)^2 = A^2 + 2AB + B^2 이다.'), good: TM('행렬의 곱셈은 순서를 바꾸면 결과가 달라질 수 있다. 앞 카드의 A, B 로 BA 를 계산하면 AB 와 다르다. (A + B)^2 = A^2 + AB + BA + B^2 까지만 쓸 수 있다.') },
      { k: 'rule', h: '단위행렬과 곱셈의 성질',
        t0: ['수 1 은 어떤 수에 곱해도 그 수를 바꾸지 않는다. 행렬에서 이런 일을 하는 것이 <b>단위행렬</b> E 다.'],
        f: ['zmat', { it: [{ m: Z2MP, n: 'A' }, { m: [[1, 0], [0, 1]], n: 'E', ec: { '0,0': 'r', '1,1': 'r' } }, '=', { m: Z2MP, n: 'A' }] }],
        box: ['<b>단위행렬 E</b>: 왼쪽 위에서 오른쪽 아래로 가는 대각선 위의 성분이 모두 1 이고 나머지 성분이 모두 0 인 정사각행렬.<br>' + NB(IT('AE = EA = A')), NB(IT('(AB)C = A(BC)')) + '<br>' + NB(IT('A(B + C) = AB + AC')) + '<br>' + NB(IT('(A + B)C = AC + BC'))],
        t: ['묶는 순서는 바꾸어도 되고 분배법칙도 성립한다. 성립하지 않는 것은 곱하는 순서를 바꾸는 것(' + IT('AB = BA') + ') 하나다.'],
        ex: ['A = ' + MT([[1, 1], [0, 1]]) + T(' 일 때 A^2, A^3'), T('A^2 = ') + MT([[1, 1], [0, 1]]) + MT([[1, 1], [0, 1]]) + ' = ' + MT([[1, 2], [0, 1]]), T('A^3 = A^2A = ') + MT([[1, 3], [0, 1]])] }
    ] };

  // ════════ Z2 공통수학1 보충 1: 다항식 ~ 이차방정식과 이차함수 (2026-12-30 민우 "세제곱 또다른 식도 넣어 … 교과서에 있는 모든 개념과 유형은 다뤄져야해.") ════════
  /* Z2ADD: 이미 있는 주제에 덧붙일 카드(마지막 카드가 trap 이면 그 앞에 끼운다), Z2TY: 덧붙일 유형 */
  var Z2ADD = {}, Z2TY = {};
  var FX = function (a) { return fr('1', a); };
  var Z2XAX = function (v) { var k = [0, 1, 2][v], f = function (x) { return x * x - 2 * x + k; }; return ['zplane', { x: [-2, 4], y: [-2, 5], h: 186, grid: 1, xt: v ? (v === 1 ? [1] : []) : [2], yt: [], fs: [{ f: f, c: 'b', w: 2.3 }], ps: v === 0 ? [[0, 0, '', 'n', 'r'], [2, 0, '', 'n', 'r']] : v === 1 ? [[1, 0, '', 'n', 'r']] : [], tx: [[1.1, -1.75, ['y = x^2 − 2x', 'y = x^2 − 2x + 1', 'y = x^2 − 2x + 2'][v], { c: 'b', z: 12 }]] }]; };

  Z2N.pval = { id: 'pval', n: '곱셈 공식의 변형', s: '합과 곱만 알면 제곱의 합, 세제곱의 합이 나온다', ty: ['pvar', 'prec', 'psq3'], chk: ['Z2.pvar', 'Z2.prec', 'Z2.psq3'],
    gist: { box: [TN('a^2 + b^2 = (a + b)^2 − 2ab'), TN('a^3 + b^3 = (a + b)^3 − 3ab(a + b)') + '<br>' + TN('a^3 − b^3 = (a − b)^3 + 3ab(a − b)'), TN('a^2 + b^2 + c^2') + ' = ' + TN('(a + b + c)^2 − 2(ab + bc + ca)')], t: ['두 수를 따로 구하지 않고, 합과 곱(또는 차와 곱)으로 식의 값을 구한다.'] },
    cards: [
      { k: 'hook', h: '두 수를 몰라도 구할 수 있다',
        t0: ['더해서 4, 곱해서 2 가 되는 두 수가 있다. 직접 구하면 ' + NB('2 + ' + rt('2')) + ' 와 ' + NB('2 − ' + rt('2')) + ' 라서 제곱해서 더하기가 번거롭다.', '그런데 두 수를 구하지 않고도 제곱의 합을 알 수 있다.'],
        f: ['zarea', { cols: [['a', 110], ['b', 64]], rows: [['a', 62], ['b', 40]], cells: [['a^2', 'ab'], ['ab', 'b^2']], fc: [['b', 'a'], ['a', 'r']] }],
        cap: T('한 변의 길이가 a + b 인 정사각형. 넓이는 (a + b)^2'),
        t: [T('큰 정사각형의 넓이 (a + b)^2 에서 ab 칸 2개를 빼면 a^2 + b^2 이 남는다.'), TN('a^2 + b^2 = 4^2 − 2 × 2 = 12') + ' 다.', '곱셈 공식의 항을 옮겨 적은 이런 식을 <b>곱셈 공식의 변형</b>이라고 한다.'] },
      { k: 'rule', h: '제곱의 합',
        f: Z2SYN(['a + b', 'ab', 'a^2 + b^2'], ['예 1', '예 2'], [[5, 6, '25 − 12 = 13'], [3, '−4', '9 + 8 = 17']], function (r, c) { return c === 2; }, { cw: 84, lw: 44, z: 13 }),
        box: [TN('a^2 + b^2 = (a + b)^2 − 2ab'), TN('a^2 + b^2 = (a − b)^2 + 2ab'), TN('(a + b)^2 = (a − b)^2 + 4ab')],
        t: [T('(a + b)^2 = a^2 + 2ab + b^2 에서 2ab 를 옮기면 첫째 식이고, (a − b)^2 = a^2 − 2ab + b^2 에서 옮기면 둘째 식이다.'), T('셋째 식은 합과 차를 잇는다. a − b = 2, ab = 3 이면 (a + b)^2 = 4 + 12 = 16 이다.')] },
      { k: 'rule', h: '세제곱의 합과 차',
        t0: [T('(a + b)^3 = a^3 + 3a^2b + 3ab^2 + b^3 에서 가운데 두 항을 묶으면 3ab(a + b) 다. 이것을 옮기면 세제곱의 합을 구하는 또 다른 식이 된다.')],
        f: ['zrow', { rows: [{ it: ['(a + b)^3', '=', 'a^3', '+ 3a^2b', '+ 3ab^2', '+ b^3'], gap: 50, z: 15, c: 'k k b r r b', grp: [[3, 4, '3ab(a + b)', 'r']] }] }],
        box: [TN('a^3 + b^3 = (a + b)^3 − 3ab(a + b)'), TN('a^3 − b^3 = (a − b)^3 + 3ab(a − b)')],
        t: [T('둘째 식은 (a − b)^3 = a^3 − 3a^2b + 3ab^2 − b^3 에서 가운데 두 항 −3ab(a − b) 를 옮긴 것이다.'), '곱셈 공식 ' + TN('(a + b)(a^2 − ab + b^2) = a^3 + b^3') + ' 과 같은 값을 준다. 합과 곱이 주어졌을 때는 이 식이 더 빠르다.'],
        ex: [T('a + b = 2, ab = −3 일 때 a^3 + b^3 의 값'), T('2^3 − 3 × (−3) × 2 = 8 + 18 = 26')] },
      { k: 'walk', h: '합과 곱이 주어질 때', q: T('x + y = 3, xy = 1 일 때, x^3 + y^3 의 값은?'),
        steps: [[TN('x^3 + y^3 = (x + y)^3 − 3xy(x + y)'), '주어진 것이 합과 곱이다. x 와 y 를 따로 구하지 않고, 합과 곱으로 된 식으로 바꾼다.'], [T('= 3^3 − 3 × 1 × 3'), '합 3 과 곱 1 을 넣는다.'], ['= 27 − 9 = 18', '']], a: '18',
        ask: [T('같은 조건에서 x^2 + y^2 의 값은?'), T('(x + y)^2 − 2xy = 9 − 2 = 7 이다.')] },
      { k: 'walk', h: '차와 곱이 주어질 때', q: T('x − y = 2, xy = 3 일 때, x^3 − y^3 의 값은?'),
        steps: [[TN('x^3 − y^3 = (x − y)^3 + 3xy(x − y)'), '주어진 것이 차와 곱이다. 차의 세제곱이 들어간 식을 쓴다. 가운데 부호가 + 다.'], [T('= 2^3 + 3 × 3 × 2'), '차 2 와 곱 3 을 넣는다.'], ['= 8 + 18 = 26', '']], a: '26',
        ask: ['수를 넣어 확인하면?', 'x = 3, y = 1 이면 x − y = 2, xy = 3 이다. 27 − 1 = 26 으로 맞다.'] },
      { k: 'walk', h: '역수와의 합이 주어질 때', q: NB('x + ' + FX('x') + ' = 3') + ' 일 때, ' + NB(T('x^3 + ') + FX(T('x^3'))) + ' 의 값은?',
        steps: [['x 와 ' + FX('x') + ' 의 곱은 1', '합이 3 이고 곱이 1 인 두 수로 본다. 곱이 언제나 1 이라는 것이 이 꼴의 열쇠다.'], [NB(T('x^3 + ') + FX(T('x^3')) + T(' = 3^3 − 3 × 1 × 3')), T('a^3 + b^3 = (a + b)^3 − 3ab(a + b) 에서 a 가 x, b 가 ') + FX('x') + ' 이다.'], ['= 18', '']], a: '18',
        ask: [T('조건이 x^2 − 3x + 1 = 0 으로 주어지면?'), 'x = 0 은 근이 아니므로 양변을 x 로 나눈다. ' + NB('x − 3 + ' + FX('x') + ' = 0') + ' 에서 ' + NB('x + ' + FX('x') + ' = 3') + ' 이다. 같은 문제다.'] },
      { k: 'rule', h: '문자가 3개일 때',
        rh: ['식', 'a = 1, b = 1, c = 2 일 때'], rows: [['a + b + c', '4'], ['ab + bc + ca', '5'], ['abc', '2'], [T('a^2 + b^2 + c^2'), T('4^2 − 2 × 5 = 6')], [T('a^3 + b^3 + c^3'), '3 × 2 + 4 × (6 − 5) = 10']],
        box: [TN('a^2 + b^2 + c^2') + ' = ' + TN('(a + b + c)^2 − 2(ab + bc + ca)'), TN('(a + b + c)(a^2 + b^2 + c^2 − ab − bc − ca)') + ' = ' + TN('a^3 + b^3 + c^3 − 3abc')],
        t: ['첫째 식은 ' + TN('(a + b + c)^2') + ' 의 전개식에서 2ab + 2bc + 2ca 를 옮긴 것이다.', '둘째 식은 왼쪽을 전개해서 확인한다. 세제곱의 합이 필요하면 3abc 를 오른쪽으로 옮긴다. 표의 마지막 줄은 1 + 1 + 8 = 10 으로 맞다.'] },
      { k: 'walk', h: '같은 부분이 있는 식의 전개', q: T('(x^2 + x + 1)(x^2 + x − 3) 을 전개하면?'),
        steps: [[T('x^2 + x = t 로 놓으면 (t + 1)(t − 3)'), T('두 괄호에 x^2 + x 가 똑같이 들어 있다. 곱 9개를 다 하지 않고 한 문자로 바꾼다.')], [T('= t^2 − 2t − 3'), ''], [T('= (x^2 + x)^2 − 2(x^2 + x) − 3'), 't 를 되돌린다.'], [T('= x^4 + 2x^3 − x^2 − 2x − 3'), T('(x^2 + x)^2 = x^4 + 2x^3 + x^2 이다. 동류항끼리 모은다.')]], a: T('x^4 + 2x^3 − x^2 − 2x − 3'),
        ask: ['(x + 1)(x + 2)(x + 3)(x + 4) 는 어떻게 묶을까?', T('상수항의 합이 같아지게 둘씩 짝을 짓는다. (x + 1)(x + 4) = x^2 + 5x + 4, (x + 2)(x + 3) = x^2 + 5x + 6 이므로 x^2 + 5x 가 같은 부분이 된다.')] },
      { k: 'trap', h: '세제곱을 따로따로 하기',
        bad: T('(x + 2)^3 = x^3 + 8'), good: T('(a + b)^3 에는 a^3 과 b^3 사이에 3a^2b + 3ab^2 이 있다. x = 1 을 넣으면 왼쪽은 27, 오른쪽은 9 로 다르다. 옳은 전개는 x^3 + 6x^2 + 12x + 8 이다.') }
    ] };

  Z2ADD.poly = [
    { k: 'rule', h: '덧셈과 곱셈에 대한 성질',
      rh: ['법칙', '식'], rows: [['교환법칙', IT('A + B = B + A') + '<br>' + IT('AB = BA')], ['결합법칙', IT('(A + B) + C = A + (B + C)') + '<br>' + IT('(AB)C = A(BC)')], ['분배법칙', IT('A(B + C) = AB + AC') + '<br>' + IT('(A + B)C = AC + BC')]],
      t: ['다항식의 덧셈과 곱셈에서도 수에서와 같은 법칙이 성립한다. 그래서 순서를 바꾸거나 묶는 차례를 바꾸어 계산해도 된다.', '곱셈 공식은 모두 분배법칙으로 전개한 결과를 적어 둔 것이다.'] },
    { k: 'walk', h: '식을 구하는 문제', q: T('두 다항식 A = x^2 + 2x − 1, B = 3x^2 − 4x + 5 에 대하여 A − 2X = B 를 만족시키는 다항식 X 는?'),
      steps: [[IT('2X = A − B'), 'X 를 문자처럼 다룬다. 식을 넣기 전에 X 에 대하여 먼저 푼다.'], [T('A − B = −2x^2 + 6x − 6'), 'B 의 모든 항의 부호를 바꾸어 더한다.'], [T('X = −x^2 + 3x − 3'), '모든 항을 2 로 나눈다.']], a: T('−x^2 + 3x − 3') },
    { k: 'see', h: '2x − 1 로 나눌 때의 조립제법',
      t0: [T('조립제법은 x − a 꼴로 나눌 때 쓴다. 2x − 1 로 나눌 때는 2x − 1 = 2(x − ') + fr('1', '2') + ') 이므로 먼저 ' + NB('x − ' + fr('1', '2')) + ' 로 나눈다.', T('2x^3 + x^2 − 5x + 4 를 나누어 보자.')],
      f: Z2SYN(['x^3', 'x^2', 'x', '상수항'], ['계수', '0.5 를 곱함', '더한 값'], [[2, 1, '−5', 4], ['', 1, 1, '−2'], [2, 2, '−4', 2]], function (r, c) { return r === 2 && c === 3; }, { cw: 50, lw: 84 }),
      rows: [[NB('x − ' + fr('1', '2')) + ' 로 나눈 몫', T('2x^2 + 2x − 4')], ['2x − 1 로 나눈 몫', T('x^2 + x − 2') + ' (앞의 몫을 2 로 나눈다)'], ['나머지', '2 (그대로)']], rh: ['구하는 것', '결과'],
      t: [NB(T('(x − ') + fr('1', '2') + T(')(2x^2 + 2x − 4) + 2')) + ' 에서 2 를 앞 괄호로 옮기면 ' + TN('(2x − 1)(x^2 + x − 2) + 2') + ' 다.', '몫만 2 로 나누고 나머지는 바꾸지 않는다.'] },
    { k: 'walk', h: '나눗셈의 식에서 거꾸로', q: T('다항식 A 를 x^2 + 1 로 나누었을 때의 몫이 x − 2, 나머지가 3x + 1 이다. 다항식 A 는?'),
      steps: [[T('A = (x^2 + 1)(x − 2) + 3x + 1'), IT('나눗셈은 A = BQ + R 로 쓴다. 나누는 식, 몫, 나머지를 자리에 넣는다.')], [T('= x^3 − 2x^2 + x − 2 + 3x + 1'), '곱을 전개한다.'], [T('= x^3 − 2x^2 + 4x − 1'), '동류항끼리 모은다.']], a: T('x^3 − 2x^2 + 4x − 1') }
  ];

  Z2ADD.iden = [
    { k: 'rule', h: '계수를 정하는 두 가지 방법',
      rh: ['방법', '하는 일'], rows: [['계수비교법', '양변을 정리해서 같은 차수의 항의 계수를 비교한다. 전개가 쉬울 때 쓴다'], ['수치대입법', '계산이 쉬워지는 수를 x 에 넣는다. 괄호가 0 이 되는 수가 보일 때 쓴다']],
      t: ['항등식의 뜻과 성질을 써서 모르는 계수를 정하는 방법을 <b>미정계수법</b>이라고 한다.', T('x^2 + 3x + 4 = (x − 1)^2 + a(x − 1) + b 를 계수비교법으로 풀면, 오른쪽이 x^2 + (a − 2)x + (1 − a + b) 이므로 a − 2 = 3, 1 − a + b = 4 에서 a = 5, b = 8 이다. 수를 넣어 푼 결과와 같다.')] },
    { k: 'walk', h: 'k 의 값에 관계없이 성립할 때', q: '등식 (k + 2)x + (k − 1)y − 3k − 3 = 0 이 k 의 값에 관계없이 항상 성립할 때, 상수 x, y 의 값은?',
      steps: [['(x + y − 3)k + (2x − y − 3) = 0', '“k 의 값에 관계없이” 는 k 에 대한 항등식이라는 뜻이다. k 에 대하여 정리한다.'], ['x + y − 3 = 0,  2x − y − 3 = 0', 'k 에 대한 항등식이면 k 의 계수와 상수항이 모두 0 이다.'], ['x = 2, y = 1', '두 식을 더하면 3x = 6 이다.']], a: 'x = 2, y = 1',
      ask: ['항등식을 뜻하는 다른 표현은?', '“모든 실수 x 에 대하여”, “x 의 값에 관계없이”, “어떤 x 의 값에 대하여도” 는 모두 x 에 대한 항등식이라는 말이다.'] }
  ];
  Z2TY.iden = ['idenk'];

  Z2ADD.rem = [
    { k: 'rule', h: 'ax + b 로 나눌 때',
      f: ['zrow', { rows: [{ it: ['f(x)', '=', '(2x − 1)', '×', 'Q(x)', '+', 'R'], gap: 40, z: 16, c: 'k k r k r k b', grp: [[2, 4, '2x − 1 = 0 인 x 를 넣으면 0', 'r'], [6, 6, '나머지', 'b']] }] }],
      box: ['다항식 f(x) 를 일차식 ax + b 로 나누었을 때의 나머지는 ' + NB('f(−' + fr('b', 'a') + ')')],
      t: ['넣는 수는 나누는 식을 0 으로 만드는 x 의 값이다. ax + b = 0 에서 ' + NB('x = −' + fr('b', 'a')) + ' 다.'],
      ex: [T('f(x) = 4x^2 + 3 을 2x − 1 로 나누었을 때의 나머지'), NB('f(' + fr('1', '2') + ') = 4 × ' + fr('1', '4') + ' + 3 = 4')] },
    { k: 'walk', h: '이차식으로 나누었을 때의 나머지', q: '다항식 f(x) 를 x − 1 로 나누었을 때의 나머지가 3 이고, x + 2 로 나누었을 때의 나머지가 −3 이다. f(x) 를 (x − 1)(x + 2) 로 나누었을 때의 나머지는?',
      steps: [['f(1) = 3, f(−2) = −3', '나머지정리로 두 조건을 함숫값으로 바꾼다.'], ['f(x) = (x − 1)(x + 2)Q(x) + ax + b', '이차식으로 나눈 나머지는 일차 이하의 식이다. ax + b 로 놓는다. 몫은 몰라도 된다.'], ['a + b = 3,  −2a + b = −3', 'x = 1 과 x = −2 를 넣으면 앞의 곱이 0 이 되어 나머지만 남는다.'], ['a = 2, b = 1', '두 식을 빼면 3a = 6 이다.']], a: '2x + 1',
      ask: ['삼차식으로 나눈 나머지는 어떻게 놓을까?', T('이차 이하의 식이므로 ax^2 + bx + c 로 놓는다. 나머지의 차수는 언제나 나누는 식의 차수보다 낮다.')] },
    { k: 'walk', h: '인수가 2개일 때', q: T('다항식 x^3 + ax^2 + bx − 6 이 (x − 1)(x + 2) 로 나누어떨어질 때, 상수 a, b 의 값은?'),
      steps: [['f(1) = 0, f(−2) = 0', '(x − 1)(x + 2) 로 나누어떨어지면 x − 1 로도, x + 2 로도 나누어떨어진다. 인수정리를 두 번 쓴다.'], ['1 + a + b − 6 = 0', 'f(1) = 0 에서 a + b = 5 다.'], ['−8 + 4a − 2b − 6 = 0', 'f(−2) = 0 에서 2a − b = 7 이다.'], ['a = 4, b = 1', '두 식을 더하면 3a = 12 다.']], a: 'a = 4, b = 1',
      ask: ['남은 인수는?', T('x^3 + 4x^2 + x − 6 = (x − 1)(x + 2)(x + 3) 이다. 상수항 −6 을 (−1) × 2 로 나누면 3 이 나온다.')] }
  ];
  Z2TY.rem = ['rem2', 'remab'];

  Z2N.fac2 = { id: 'fac2', n: '여러 가지 인수분해', s: '공식이 안 보이면 바꾸어 놓거나, 한 문자로 정리한다', ty: ['fbiq', 'fnum'], chk: ['Z2.fbiq', 'Z2.fnum'],
    gist: { box: [TN('a^3 + b^3 + c^3 − 3abc') + ' = ' + TN('(a + b + c)(a^2 + b^2 + c^2 − ab − bc − ca)'), TN('a^4 + a^2b^2 + b^4') + ' = ' + TN('(a^2 + ab + b^2)(a^2 − ab + b^2)')], t: ['같은 부분은 한 문자로 바꾼다. 문자가 여러 개면 차수가 가장 낮은 문자에 대하여 정리한다. 삼차 이상의 식은 인수정리를 쓴다.'] },
    cards: [
      { k: 'rule', h: '인수분해 공식 모음',
        rh: ['전개한 꼴', '인수분해한 꼴'], rows: [[T('a^2 + b^2 + c^2 + 2ab + 2bc + 2ca'), T('(a + b + c)^2')], [T('a^3 + 3a^2b + 3ab^2 + b^3'), T('(a + b)^3')], [T('a^3 − 3a^2b + 3ab^2 − b^3'), T('(a − b)^3')], [T('a^3 + b^3'), T('(a + b)(a^2 − ab + b^2)')], [T('a^3 − b^3'), T('(a − b)(a^2 + ab + b^2)')]],
        box: [TN('a^3 + b^3 + c^3 − 3abc') + ' = ' + TN('(a + b + c)(a^2 + b^2 + c^2 − ab − bc − ca)'), TN('a^4 + a^2b^2 + b^4') + ' = ' + TN('(a^2 + ab + b^2)(a^2 − ab + b^2)')],
        t: ['표는 곱셈 공식을 거꾸로 읽은 것이다. 항이 4개이고 세제곱이 2개 보이면 둘째, 셋째 줄을, 항이 6개이고 제곱이 3개 보이면 첫째 줄을 떠올린다.'],
        ex: [T('8x^3 + 12x^2 + 6x + 1 을 인수분해하기'), T('(2x)^3 + 3 × (2x)^2 × 1 + 3 × 2x × 1^2 + 1^3'), T('= (2x + 1)^3')] },
      { k: 'walk', h: T('x^4 + ax^2 + b 꼴: x^2 을 한 문자로'), q: T('x^4 − 5x^2 + 4 를 인수분해하면?'),
        steps: [[T('x^2 = t 로 놓으면 t^2 − 5t + 4'), T('x 의 차수가 4, 2, 0 으로 짝수뿐이다. x^2 을 한 문자로 보면 이차식이다.')], ['= (t − 1)(t − 4)', '곱이 4, 합이 −5 인 두 수는 −1 과 −4 다.'], [T('= (x^2 − 1)(x^2 − 4)'), 't 를 되돌린다.'], ['= (x − 1)(x + 1)(x − 2)(x + 2)', '두 괄호가 모두 제곱의 차다. 끝까지 나눈다.']], a: '(x − 1)(x + 1)(x − 2)(x + 2)' },
      { k: 'walk', h: T('x^4 + ax^2 + b 꼴: 제곱의 차로'), q: T('x^4 + x^2 + 1 을 인수분해하면?'),
        steps: [[T('t^2 + t + 1 은 인수분해되지 않는다'), T('x^2 = t 로 놓아 본다. 곱이 1, 합이 1 인 두 정수는 없다. 다른 길을 찾는다.')], [T('(x^4 + 2x^2 + 1) − x^2'), T('x^2 을 더하고 빼서 앞부분을 완전제곱식으로 만든다. 그러면 A^2 − B^2 꼴이 된다.')], [T('= (x^2 + 1)^2 − x^2'), ''], [T('= (x^2 + x + 1)(x^2 − x + 1)'), T('A^2 − B^2 = (A + B)(A − B) 에서 A 가 x^2 + 1, B 가 x 다.')]], a: T('(x^2 + x + 1)(x^2 − x + 1)'),
        ask: ['두 길 가운데 어느 것을 쓸지 어떻게 정할까?', T('먼저 x^2 = t 로 놓고 인수분해해 본다. 되지 않으면 x^2 의 항을 더하고 빼서 제곱의 차를 만든다.')] },
      { k: 'walk', h: '문자가 2개일 때', q: T('x^2 + xy + x − y − 2 를 인수분해하면?'),
        steps: [[T('(x − 1)y + (x^2 + x − 2)'), 'x 에 대하여는 이차식, y 에 대하여는 일차식이다. <b>차수가 낮은 문자</b> y 에 대하여 정리한다.'], ['= (x − 1)y + (x − 1)(x + 2)', T('y 가 없는 부분 x^2 + x − 2 를 인수분해한다.')], ['= (x − 1)(x + y + 2)', '공통인 인수 x − 1 로 묶는다.']], a: '(x − 1)(x + y + 2)',
        ask: ['두 문자의 차수가 같으면?', '어느 한 문자에 대하여 내림차순으로 정리한 다음, 그 문자의 이차식으로 보고 인수분해한다.'] },
      { k: 'walk', h: '일차식 4개의 곱이 있을 때', q: '(x + 1)(x + 2)(x + 3)(x + 4) − 24 를 인수분해하면?',
        steps: [[T('(x^2 + 5x + 4)(x^2 + 5x + 6) − 24'), '상수항의 합이 같은 것끼리 짝을 짓는다. 1 + 4 = 2 + 3 이므로 (x + 1)(x + 4) 와 (x + 2)(x + 3) 이다.'], [T('x^2 + 5x = t 로 놓으면 (t + 4)(t + 6) − 24'), '같은 부분을 한 문자로 바꾼다.'], [T('= t^2 + 10t = t(t + 10)'), '24 가 지워진다.'], [T('= x(x + 5)(x^2 + 5x + 10)'), T('t 를 되돌린다. x^2 + 5x = x(x + 5) 다.')]], a: T('x(x + 5)(x^2 + 5x + 10)') },
      { k: 'see', h: '수의 계산에 쓰기',
        f: Z2SYN(['공식에 맞추면', '값'], ['103^2 − 97^2', '99^3 + 3 × 99^2 + 3 × 99 + 1'], [['6 × 200', '1200'], ['(99 + 1)^3', '1000000']], function (r, c) { return c === 1; }, { cw: 66, lw: 156, z: 11.5 }),
        t: [T('첫째 줄은 a^2 − b^2 = (a − b)(a + b) 에 a = 103, b = 97 을 넣은 것이다.'), T('둘째 줄은 a^3 + 3a^2b + 3ab^2 + b^3 = (a + b)^3 에 a = 99, b = 1 을 넣은 것이다. 큰 수를 직접 곱하지 않아도 된다.')] },
      { k: 'trap', h: '한 가지 길만 해 보고 멈추기',
        bad: T('x^4 + x^2 + 1 에서 x^2 = t 로 놓으니 t^2 + t + 1 이 인수분해되지 않는다. 그러므로 더 인수분해할 수 없다.'), good: T('t 로 바꾸어 안 되면 x^2 의 항을 더하고 빼 본다. x^4 + x^2 + 1 = (x^2 + 1)^2 − x^2 = (x^2 + x + 1)(x^2 − x + 1) 이다.') }
    ] };

  Z2ADD.cx = [
    { k: 'walk', h: '분모에 i 가 있을 때', q: NB(fr('1 + 2i', '3 − i')) + ' 를 a + bi (a, b 는 실수) 꼴로 나타내면?',
      steps: [[NB(fr('(1 + 2i)(3 + i)', '(3 − i)(3 + i)')), '분모의 켤레복소수 3 + i 를 분모와 분자에 곱한다. 켤레복소수끼리 곱하면 실수가 된다.'], [NB('= ' + fr(T('3 + i + 6i + 2i^2'), '9 + 1')), T('분모는 3^2 + 1^2 = 10 이다.')], [NB('= ' + fr('1 + 7i', '10')), T('i^2 = −1 이므로 3 − 2 = 1 이다.')], [NB('= ' + fr('1', '10') + ' + ' + fr('7', '10') + 'i'), '실수부분과 허수부분으로 나누어 쓴다.']], a: NB(fr('1', '10') + ' + ' + fr('7', '10') + 'i') },
    { k: 'walk', h: '복소수가 실수가 될 때', q: '복소수 z = (1 + i)x − 2 + 3i 가 실수가 되도록 하는 실수 x 의 값과 그때의 z 의 값은?',
      steps: [['z = (x − 2) + (x + 3)i', 'i 가 없는 것끼리, i 가 있는 것끼리 모아 a + bi 꼴로 정리한다. 이 정리가 먼저다.'], ['x + 3 = 0', '복소수 a + bi 가 실수이면 허수부분 b 가 0 이다.'], ['x = −3, z = −5', '실수부분은 −3 − 2 = −5 다.']], a: 'x = −3, z = −5' },
    { k: 'walk', h: '음수의 제곱근의 계산', q: NB(rt('−2') + ' × ' + rt('−8') + ' + ' + fr(rt('12'), rt('−3'))) + ' 의 값은?',
      steps: [[NB(rt('2') + ' i × 2' + rt('2') + ' i'), '근호 안이 음수이면 계산하기 전에 i 를 써서 고친다. ' + NB(rt('−8') + ' = 2' + rt('2') + ' i') + ' 다.'], [T('= 4i^2 = −4'), NB(rt('2') + ' × 2' + rt('2') + ' = 4') + ' 이고 ' + T('i^2 = −1 이다.')], [NB(fr('2' + rt('3'), rt('3') + ' i') + ' = ' + fr('2', 'i') + ' = −2i'), NB(fr('2', 'i')) + ' 의 분모와 분자에 i 를 곱하면 ' + NB(fr('2i', T('i^2')) + ' = −2i') + ' 다.'], ['−4 − 2i', '']], a: '−4 − 2i',
      ask: [NB(rt('−2') + ' × ' + rt('−8') + ' = ' + rt('16') + ' = 4') + ' 로 계산하면 왜 틀릴까?', NB(rt('a') + ' × ' + rt('b') + ' = ' + rt('ab')) + ' 는 a, b 가 모두 음수일 때는 성립하지 않는다. 두 수가 모두 음수이면 ' + NB(rt('a') + ' × ' + rt('b') + ' = −' + rt('ab')) + ' 다.'] }
  ];
  Z2TY.cx = ['cxdiv', 'cxneg'];

  Z2N.qroot = { id: 'qroot', n: '이차방정식의 근의 활용', s: '근을 구하지 않고 근으로 식을 만든다', ty: ['dreal', 'qmake', 'conj'], chk: ['Z2.dreal', 'Z2.qmake', 'Z2.conj'],
    gist: { box: ['두 수 α, β 를 근으로 하고 ' + T('x^2') + ' 의 계수가 1 인 이차방정식: ' + TN('x^2 − (α + β)x + αβ = 0'), '계수가 실수일 때 p + qi 가 근이면 p − qi 도 근이다.', '실근을 가진다: D ≥ 0'], t: ['q 는 0 이 아닌 실수다. 근을 알면 이차식을 ' + NB('a(x − α)(x − β)') + ' 로 인수분해할 수 있다.'] },
    cards: [
      { k: 'walk', h: '실근을 가질 조건', q: T('이차방정식 x^2 + 4x + k − 1 = 0 이 실근을 갖도록 하는 자연수 k 의 개수는?'),
        f: ['znum', { min: -1, max: 8, st: 1, seg: [[-3, 5, 'r', 0, 0, 'k ≤ 5']], pts: [[5, 'r', '']] }],
        steps: [['D ≥ 0', '“실근을 가진다” 는 서로 다른 두 실근이거나 중근이라는 뜻이다. 두 경우를 합치면 D ≥ 0 이다.'], [T('4^2 − 4(k − 1) ≥ 0'), T('D = b^2 − 4ac 에 a = 1, b = 4, c = k − 1 을 넣는다.')], ['k ≤ 5', '16 − 4k + 4 ≥ 0 에서 4k ≤ 20 이다.'], ['1, 2, 3, 4, 5', '자연수 k 를 센다.']], a: '5',
        ask: ['x 의 계수가 짝수일 때 계산을 줄이는 방법은?', NB(T('ax^2 + 2b′x + c = 0') ) + ' 이면 ' + NB(fr('D', '4') + T(' = b′^2 − ac')) + ' 를 쓴다. 여기서는 ' + T('2^2 − (k − 1) ≥ 0') + ' 으로 바로 k ≤ 5 가 나온다.'] },
      { k: 'rule', h: '두 수를 근으로 하는 이차방정식',
        f: ['zrow', { rows: [{ it: ['(x − α)(x − β)'], z: 17, sp: 2 }, { it: ['=', 'x^2', '− (α + β)x', '+ αβ'], gap: 70, z: 16, c: 'k k g r', grp: [[2, 2, '두 근의 합', 'g'], [3, 3, '두 근의 곱', 'r']] }] }],
        box: ['두 수 α, β 를 근으로 하고 ' + T('x^2') + ' 의 계수가 1 인 이차방정식은', TN('x^2 − (α + β)x + αβ = 0')],
        t: ['근이 α, β 이면 (x − α)(x − β) = 0 이다. 이것을 전개한 것이다. 합의 부호만 바꾸어 적는다.'],
        ex: ['2 와 −5 를 근으로 하는 이차방정식', '합은 −3, 곱은 −10', T('x^2 + 3x − 10 = 0')] },
      { k: 'walk', h: '근을 바꾼 이차방정식', q: T('이차방정식 x^2 − 3x + 1 = 0 의 두 근을 α, β 라 할 때, α + 1, β + 1 을 두 근으로 하고 x^2 의 계수가 1 인 이차방정식은?'),
        steps: [['α + β = 3, αβ = 1', '근을 구하지 않는다. 근과 계수의 관계로 합과 곱만 읽는다.'], ['새 두 근의 합: (α + 1) + (β + 1) = 5', 'α + β + 2 다.'], ['새 두 근의 곱: (α + 1)(β + 1) = 5', 'αβ + α + β + 1 = 1 + 3 + 1 이다.'], [T('x^2 − 5x + 5 = 0'), T('x^2 − (합)x + (곱) = 0 에 넣는다.')]], a: T('x^2 − 5x + 5 = 0') },
      { k: 'rule', h: '한 근을 알면 다른 한 근도 안다',
        rh: ['조건', '다른 한 근'], rows: [['계수가 모두 실수이고 한 근이 p + qi', 'p − qi'], ['계수가 모두 유리수이고 한 근이 ' + NB('p + q' + rt('m')), NB('p − q' + rt('m'))]],
        t0: ['근의 공식 ' + NB('x = ' + fr('−b ± ' + rt('D'), '2a')) + ' 에서 두 근은 ± 의 부호만 다르다.'],
        t: ['그래서 계수가 모두 실수인 이차방정식의 한 근이 허수 p + qi 이면 다른 한 근은 그 켤레복소수 p − qi 다.', '계수가 모두 유리수이고 한 근이 ' + NB('p + q' + rt('m')) + ' 이면 다른 한 근은 ' + NB('p − q' + rt('m')) + ' 다. p, q 는 유리수, ' + rt('m') + ' 은 무리수다.', '“계수가 실수” 또는 “계수가 유리수” 라는 조건이 있을 때만 쓴다.'] },
      { k: 'walk', h: '한 근이 허수일 때', q: T('이차방정식 x^2 + ax + b = 0 의 한 근이 1 + 2i 일 때, 실수 a, b 의 값은?'),
        steps: [['다른 한 근은 1 − 2i', 'a, b 가 실수라고 했다. 계수가 실수이면 켤레복소수도 근이다.'], ['두 근의 합: 2 = −a', '(1 + 2i) + (1 − 2i) = 2 다. 근과 계수의 관계에서 합은 −a 다.'], ['두 근의 곱: 5 = b', T('(1 + 2i)(1 − 2i) = 1^2 + 2^2 = 5 다.')], ['a = −2, b = 5', '']], a: 'a = −2, b = 5',
        ask: ['1 + 2i 를 식에 직접 넣어도 될까?', T('된다. (1 + 2i)^2 + a(1 + 2i) + b = 0 을 정리하면 (a + b − 3) + (2a + 4)i = 0 이므로 a = −2, b = 5 로 같다. 켤레복소수가 근이라는 것을 쓰면 더 짧다.')] },
      { k: 'see', h: '이차식의 인수분해',
        f: Z2SYN(['x^2 − 2', 'x^2 + 4'], ['유리수 범위', '실수 범위', '복소수 범위'], [['안 됨', '안 됨'], ['(x − √2)(x + √2)', '안 됨'], ['(x − √2)(x + √2)', '(x − 2i)(x + 2i)']], function (r, c) { return (r === 1 && c === 0) || (r === 2 && c === 1); }, { cw: 112, lw: 68, z: 11.5 }),
        cap: '색칠한 칸: 그 범위에서 처음으로 인수분해되는 곳',
        box: [T('이차방정식 ax^2 + bx + c = 0 의 두 근을 α, β 라 하면'), TN('ax^2 + bx + c = a(x − α)(x − β)')],
        t: ['이차방정식은 복소수 범위에서 언제나 근을 가지므로, 이차식은 복소수 범위에서 언제나 두 일차식의 곱으로 인수분해된다.', '어느 범위까지 인수분해하라는 말이 없으면 계수가 유리수인 범위에서 한다.'] },
      { k: 'walk', h: '완전제곱식이 될 조건', q: T('이차식 x^2 + (k + 1)x + 4 가 완전제곱식이 되도록 하는 상수 k 의 값은?'),
        steps: [['D = 0', T('완전제곱식 (x − α)^2 이 된다는 것은 이차방정식 x^2 + (k + 1)x + 4 = 0 이 중근을 가진다는 것이다.')], [T('(k + 1)^2 − 16 = 0'), ''], ['k + 1 = 4 또는 k + 1 = −4', '제곱해서 16 이 되는 수는 4 와 −4 다.'], ['k = 3 또는 k = −5', '']], a: 'k = 3 또는 k = −5' },
      { k: 'trap', h: '실근을 가진다 = D > 0 ?',
        f: (function () { var c = [function (u) { return u * u - 1; }, function (u) { return u * u; }, function (u) { return u * u + .8; }], o = [1.5, 4.5, 7.5]; return ['zplane', { x: [0, 9], y: [-2.9, 2.4], h: 160, ax: 0, fs: c.map(function (f, i) { return { f: function (x) { return f(x - o[i]); }, a: o[i] - 1.25, b: o[i] + 1.25, c: i === 1 ? 'r' : 'b', w: 2.3 }; }), sg: o.map(function (m) { return [m - 1.4, 0, m + 1.4, 0, 'k', 0, 1.1]; }), ps: [[.5, 0, '', 'n', 'b'], [2.5, 0, '', 'n', 'b'], [4.5, 0, '', 'n', 'r']], tx: [[1.5, -1.75, 'D > 0', { z: 12.5 }], [4.5, -1.75, 'D = 0', { c: 'r', z: 12.5 }], [7.5, -1.75, 'D < 0', { z: 12.5 }], [1.5, -2.7, '실근 2개', { z: 11.5 }], [4.5, -2.7, '실근 1개(중근)', { c: 'r', z: 11.5 }], [7.5, -2.7, '실근 없음', { z: 11.5 }]] }]; })(),
        bad: '“실근을 가진다” 를 D &gt; 0 으로만 쓴다.', good: '중근도 실근이다. “실근을 가진다” 는 D ≥ 0, “서로 다른 두 실근을 가진다” 는 D &gt; 0 이다. 등호가 붙는지에 따라 답의 개수가 1개 달라진다.' }
    ] };

  Z2ADD.qfun = [
    { k: 'rule', h: '이차함수의 그래프와 x축',
      f: Z2XAX, ctl: { k: 'tabs', o: ['D &gt; 0', 'D = 0', 'D &lt; 0'], v: 0 },
      cap: function (v) { return ['서로 다른 두 점에서 만난다.', '한 점에서 만난다. 접한다.', '만나지 않는다.'][v]; },
      rh: ['판별식', '그래프와 x축'], rows: [['D &gt; 0', '서로 다른 두 점에서 만난다 (서로 다른 두 실근)'], ['D = 0', '한 점에서 만난다, 곧 접한다 (중근)'], ['D &lt; 0', '만나지 않는다 (서로 다른 두 허근)']],
      t: [T('이차함수 y = ax^2 + bx + c 의 그래프가 x축과 만나는 점의 x좌표는 이차방정식 ax^2 + bx + c = 0 의 실근이다.'), 'x축은 직선 y = 0 이다. 직선과의 위치 관계에서 직선이 x축인 경우다.'],
      ex: [T('y = x^2 − 4x + k 의 그래프가 x축과 서로 다른 두 점에서 만날 조건'), 'D = 16 − 4k &gt; 0', 'k &lt; 4'] },
    { k: 'walk', h: '실생활에서의 최대', q: '길이가 20 <span class="up">m</span> 인 줄을 모두 써서 직사각형 모양의 꽃밭을 만든다. 꽃밭의 넓이의 최댓값은?',
      f: ['zplane', { x: [-1, 11], y: [-3, 29], h: 190, xt: [5, 10], yt: [25], xl: 'x', yl: 'y', fs: [{ f: function (x) { return -x * x + 10 * x; }, a: 0, b: 10, c: 'b', w: 2.3 }], sg: [[5, 0, 5, 25, 'r', 1, 1.2], [0, 25, 5, 25, 'r', 1, 1.2]], ps: [[5, 25, '', 'n', 'r'], [0, 0, '', 'n', 'b', 1], [10, 0, '', 'n', 'b', 1]] }],
      steps: [['가로를 x <span class="up">m</span> 라 하면 세로는 (10 − x) <span class="up">m</span>', '모르는 길이 하나를 x 로 놓는다. 둘레가 20 이므로 가로와 세로의 합은 10 이다.'], ['0 &lt; x &lt; 10', '길이는 양수다. x &gt; 0 이고 10 − x &gt; 0 이다. 실생활 문제에서는 범위를 꼭 적는다.'], [T('넓이 y = x(10 − x) = −x^2 + 10x'), ''], [T('y = −(x − 5)^2 + 25'), '완전제곱식으로 고친다. 꼭짓점의 x좌표 5 는 범위 안에 있다.'], ['x = 5 일 때 최댓값 25', '']], a: T('25 <span class="up">m</span><sup>2</sup>'),
      ask: ['이때 꽃밭은 어떤 모양일까?', '가로와 세로가 모두 5 <span class="up">m</span> 인 정사각형이다.'] }
  ];
  Z2TY.qfun = ['qxax', 'qreal'];

  // ════════ Z2 공통수학1 보충 2: 여러 가지 방정식과 부등식 ~ 행렬 (2026-12-30 민우 "절댓값 포함 부등식에서 절댓값 2개 있는 경우도 다뤄.") ════════
  var Z2AB2 = function (x) { return Math.abs(x + 1) + Math.abs(x - 2); };
  var Z2ABD = function (v) { var d1 = Math.abs(v + 1), d2 = Math.abs(v - 2), nm = function (d) { return String(d); }; return ['znum', { min: -4, max: 5, pts: [[-1, 'b', '집'], [2, 'g', '학교'], [v, 'r', d1 && d2 ? 'x' : '']], hops: (d1 ? [[v, -1, 'b', nm(d1)]] : []).concat(d2 ? [[v, 2, 'g', nm(d2)]] : []) }]; };
  var Z2D0 = function (v) { var k = v ? 2 : 1, f = function (x) { return x * x - 2 * x + k; }; return ['zplane', { x: [-2, 4], y: [-1.6, 5], h: 176, grid: 1, xt: v ? [] : [1], yt: [], fs: [{ f: f, c: 'b', w: 2.3 }], ps: v ? [] : [[1, 0, '', 'n', 'r']], tx: [[2.75, -1.0, v ? 'y = x^2 − 2x + 2' : 'y = x^2 − 2x + 1', { c: 'b', z: 12 }]] }]; };

  Z2N.hieq2 = { id: 'hieq2', n: '방정식의 활용', s: '인수정리로 쪼개고, 합과 곱으로 묶는다', ty: ['omega', 'sysym'], chk: ['Z2.omega', 'Z2.sysym'],
    gist: { box: ['삼차방정식, 사차방정식: 인수정리와 조립제법으로 차수를 낮춘다. 같은 부분은 한 문자로 바꾼다.', T('x^3 = 1 의 한 허근을 ω 라 하면 ω^3 = 1, ω^2 + ω + 1 = 0'), 'x + y 와 xy 를 알면 x, y 는 ' + TN('t^2 − (x + y)t + xy = 0') + ' 의 두 근이다.'], t: ['방정식은 특별한 말이 없으면 복소수의 범위에서 푼다.'] },
    cards: [
      { k: 'walk', h: '사차방정식: 인수정리를 두 번', q: T('사차방정식 x^4 + x^3 − 7x^2 − x + 6 = 0 의 근은?'),
        f: Z2SYN(['x^4', 'x^3', 'x^2', 'x', '상수항'], ['계수', '1 을 곱함', '더한 값'], [[1, 1, '−7', '−1', 6], ['', 1, 2, '−5', '−6'], [1, 2, '−5', '−6', 0]], function (r, c) { return r === 2 && c === 4; }, { cw: 44, lw: 76 }),
        steps: [['f(1) = 1 + 1 − 7 − 1 + 6 = 0', '상수항 6 의 약수 ±1, ±2, ±3, ±6 을 차례로 넣어 0 이 되는 수를 찾는다. x − 1 이 인수다.'], [T('(x − 1)(x^3 + 2x^2 − 5x − 6) = 0'), '조립제법으로 x − 1 로 나눈다.'], [T('(x − 1)(x + 1)(x^2 + x − 6) = 0'), T('g(x) = x^3 + 2x^2 − 5x − 6 에서 g(−1) = −1 + 2 + 5 − 6 = 0 이다. 한 번 더 나눈다.')], ['(x − 1)(x + 1)(x − 2)(x + 3) = 0', '남은 이차식을 인수분해한다.']], a: 'x = 1, −1, 2, −3' },
      { k: 'walk', h: '같은 부분이 있는 사차방정식', q: T('방정식 (x^2 + 2x)^2 − 2(x^2 + 2x) − 3 = 0 의 근은?'),
        steps: [[T('x^2 + 2x = t 로 놓으면 t^2 − 2t − 3 = 0'), T('x^2 + 2x 가 두 번 나온다. 전개하지 않고 한 문자로 바꾼다.')], ['t = 3 또는 t = −1', '(t − 3)(t + 1) = 0 이다.'], [T('x^2 + 2x − 3 = 0 에서 x = 1 또는 x = −3'), 't = 3 일 때다. (x − 1)(x + 3) = 0 이다.'], [T('x^2 + 2x + 1 = 0 에서 x = −1'), T('t = −1 일 때다. (x + 1)^2 = 0 이므로 중근이다.')]], a: 'x = 1, −3, −1' },
      { k: 'walk', h: '한 근이 주어진 삼차방정식', q: T('삼차방정식 x^3 + ax^2 − 5x + 6 = 0 의 한 근이 1 일 때, 상수 a 의 값과 나머지 두 근은?'),
        steps: [['1 + a − 5 + 6 = 0 에서 a = −2', '근이라는 것은 넣으면 식이 성립한다는 뜻이다. x = 1 을 넣는다.'], [T('(x − 1)(x^2 − x − 6) = 0'), T('1 이 근이므로 x^3 − 2x^2 − 5x + 6 은 x − 1 로 나누어떨어진다. 조립제법으로 나눈다.')], ['(x − 1)(x − 3)(x + 2) = 0', '']], a: 'a = −2, 나머지 두 근은 3, −2' },
      { k: 'rule', h: T('x^3 = 1 의 허근 ω'),
        t0: [T('방정식 x^3 = 1 은 x^3 − 1 = (x − 1)(x^2 + x + 1) = 0 이므로, 실근 1 과 x^2 + x + 1 = 0 의 두 허근을 가진다. 이 허근 가운데 하나를 ω 라고 쓴다.')],
        f: Z2SYN(['ω', 'ω^2', 'ω^3', 'ω^4', 'ω^5', 'ω^6'], ['값'], [['ω', 'ω^2', '1', 'ω', 'ω^2', '1']], function (r, c) { return c % 3 === 2; }, { cw: 42, lw: 30 }),
        box: [T('ω^3 = 1'), T('ω^2 + ω + 1 = 0')],
        t: [T('ω 는 x^3 = 1 의 근이므로 ω^3 = 1 이고, x^2 + x + 1 = 0 의 근이므로 ω^2 + ω + 1 = 0 이다.'), T('ω 의 거듭제곱은 ω, ω^2, 1 의 3개가 되풀이된다. 지수를 3 으로 나눈 나머지만 보면 된다.')] },
      { k: 'walk', h: 'ω 가 있는 식의 값', q: T('방정식 x^3 = 1 의 한 허근을 ω 라 할 때, ω^{10} + ω^5 + 1 의 값은?'),
        steps: [[T('ω^{10} = (ω^3)^3 × ω = ω'), T('ω^3 = 1 로 지수를 낮춘다. 10 을 3 으로 나눈 나머지는 1 이다.')], [T('ω^5 = ω^3 × ω^2 = ω^2'), '5 를 3 으로 나눈 나머지는 2 다.'], [T('ω + ω^2 + 1 = 0'), T('ω^2 + ω + 1 = 0 을 쓴다.')]], a: '0',
        ask: [T('ω + ') + FX('ω') + ' 의 값은?', T('ω^2 + ω + 1 = 0 의 양변을 ω 로 나누면 ω + 1 + ') + FX('ω') + ' = 0 이므로 −1 이다.'] },
      { k: 'walk', h: '합과 곱이 보이는 연립방정식', q: '연립방정식 ' + SYS('x + y = 5', 'x^2 + y^2 = 13') + ' 의 해는?',
        steps: [[T('(x + y)^2 − 2xy = 13'), T('두 식이 모두 x 와 y 를 바꾸어도 그대로다. 이럴 때는 x + y 와 xy 로 나타낸다. x^2 + y^2 을 곱셈 공식의 변형으로 바꾼다.')], ['25 − 2xy = 13 에서 xy = 6', 'x + y = 5 를 넣는다.'], [T('t^2 − 5t + 6 = 0'), '합이 5, 곱이 6 인 두 수는 이 이차방정식의 두 근이다.'], ['t = 2 또는 t = 3', '(t − 2)(t − 3) = 0 이다.']], a: 'x = 2, y = 3 또는 x = 3, y = 2',
        ask: ['y = 5 − x 를 대입해서 풀어도 될까?', T('된다. x^2 + (5 − x)^2 = 13 을 정리하면 x^2 − 5x + 6 = 0 으로 같은 식이 나온다.')] },
      { k: 'walk', h: '실생활 문제', q: '대각선의 길이가 10 <span class="up">cm</span>, 둘레의 길이가 28 <span class="up">cm</span> 인 직사각형의 가로와 세로의 길이는? (가로가 세로보다 길다.)',
        steps: [['' + NB('가로를 x <span class="up">cm</span>,') + ' ' + NB('세로를 y <span class="up">cm</span> 라 하면') + ' x + y = 14', '모르는 것 2개를 문자로 놓는다. 둘레가 28 이므로 가로와 세로의 합은 14 다.', ['zgeo', { h: 150, P: { A: [70, 116], B: [230, 116], C: [230, 34], D: [70, 34] }, poly: [['ABCD', 'k', 'b']], sg: [['AC', 'r', 1, 1.6]], len: [['AB', 'x', 'b', 1, 15], ['BC', 'y', 'b', 1, 15], ['AC', '10', 'r', 1, 12]] }]], [T('x^2 + y^2 = 100'), '대각선은 직각삼각형의 빗변이다. 피타고라스 정리를 쓴다.'], [T('x^2 + (14 − x)^2 = 100'), 'y = 14 − x 를 대입한다.'], [T('x^2 − 14x + 48 = 0'), T('2x^2 − 28x + 96 = 0 의 양변을 2 로 나눈다.')], ['x = 6 또는 x = 8', '(x − 6)(x − 8) = 0 이다. 가로가 더 길므로 x = 8 이다.']], a: '가로 8 <span class="up">cm</span>, 세로 6 <span class="up">cm</span>' },
      { k: 'trap', h: '허근을 버리기',
        bad: T('x^4 − 16 = 0 을 풀면 (x^2 − 4)(x^2 + 4) = 0 이고, x^2 = −4 인 수는 없으므로 근은 x = 2, −2 뿐이다.'), good: T('방정식은 특별한 말이 없으면 복소수의 범위에서 푼다. x^2 = −4 에서 x = 2i, −2i 다. 근은 2, −2, 2i, −2i 의 4개다. “실근” 을 물을 때만 2, −2 로 답한다.') }
    ] };

  Z2ADD.lsys = [
    { k: 'walk', h: '해가 주어졌을 때', q: '연립부등식 ' + SYS('2x − a > 1', 'x + 3 ≤ b') + ' 의 해가 2 &lt; x ≤ 5 일 때, 상수 a, b 의 값은?',
      steps: [['x &gt; ' + fr('a + 1', '2') + ',  x ≤ b − 3', 'a, b 를 수처럼 다루어 두 부등식을 먼저 푼다.'], [fr('a + 1', '2') + ' = 2', '주어진 해 2 &lt; x ≤ 5 와 끝을 맞춘다. 왼쪽 끝이 2 다.'], ['b − 3 = 5', '오른쪽 끝이 5 다.'], ['a = 3, b = 8', '']], a: 'a = 3, b = 8' },
    { k: 'walk', h: '정수인 해의 개수가 주어졌을 때', q: '연립부등식 ' + SYS('x > 2', 'x ≤ a') + ' 를 만족시키는 정수 x 가 3개일 때, 실수 a 의 값의 범위는?',
      f: ['znum', { min: 0, max: 8, seg: [[2, 5.5, 'r', 1, 0, '2 < x ≤ a']], pts: [[3, 'k', ''], [4, 'k', ''], [5, 'k', '']] }],
      steps: [['정수 x 는 3, 4, 5', '2 보다 큰 정수를 작은 것부터 3개 센다.'], ['5 ≤ a &lt; 6', 'a 는 5 를 넣고 6 을 넣지 않는 자리에 있어야 한다.'], ['a = 5 이면 x ≤ 5 이므로 5 가 들어간다', '끝의 등호는 직접 넣어 확인한다. a = 5 는 된다.'], ['a = 6 이면 x ≤ 6 이므로 6 까지 들어가 4개가 된다', 'a = 6 은 안 된다.']], a: '5 ≤ a &lt; 6' },
    { k: 'walk', h: '실생활 문제', q: '한 개에 800원인 빵과 한 개에 500원인 우유를 합하여 10개 사려고 한다. 빵을 3개 이상 사고 전체 금액이 6500원 이하가 되게 할 때, 빵은 최대 몇 개 살 수 있는가?',
      steps: [['빵을 x개 사면 우유는 (10 − x)개', '구하는 것을 x 로 놓는다.'], ['x ≥ 3', '빵을 3개 이상 산다.'], ['800x + 500(10 − x) ≤ 6500', '전체 금액이 6500원 이하다.'], ['x ≤ 5', '300x + 5000 ≤ 6500 에서 300x ≤ 1500 이다.'], ['3 ≤ x ≤ 5', '두 조건을 함께 만족시키는 범위다.']], a: '5개' }
  ];
  Z2TY.lsys = ['lsysa', 'lsysk'];

  Z2ADD.abs = [
    { k: 'walk', h: '바깥으로 갈라질 때', q: '부등식 |2x − 1| ≥ 5 의 해는?',
      f: ['znum', { min: -5, max: 6, seg: [[-9, -2, 'r', 0, 0, 'x ≤ −2'], [3, 9, 'r', 0, 0, 'x ≥ 3']] }],
      steps: [['2x − 1 ≤ −5 또는 2x − 1 ≥ 5', '절댓값이 5 이상이면 안의 식은 −5 이하이거나 5 이상이다. 바깥쪽 두 군데로 갈라진다.'], ['2x ≤ −4 또는 2x ≥ 6', '각 부등식의 양변에 1 을 더한다.'], ['x ≤ −2 또는 x ≥ 3', '']], a: 'x ≤ −2 또는 x ≥ 3',
      ask: ['“또는” 을 “그리고” 로 쓰면 안 될까?', '안 된다. −2 이하이면서 동시에 3 이상인 수는 없다. 두 범위 가운데 어느 한쪽에만 들어도 해다.'] }
  ];
  Z2TY.abs = ['absout'];

  Z2N.abs2 = { id: 'abs2', n: '절댓값이 2개인 방정식과 부등식', s: '절댓값 기호 안이 0 이 되는 곳에서 수직선을 나눈다', ty: ['abs2n', 'absx'], chk: ['Z2.abs2n', 'Z2.absx'],
    gist: { f: ['znum', { min: -4, max: 5, seg: [[-9, -1, 'b', 0, 1, 'x < −1'], [-1, 2, 'g', 0, 1, '−1 ≤ x < 2'], [2, 9, 'r', 0, 0, 'x ≥ 2']], pts: [[-1, 'k', ''], [2, 'k', '']] }], box: ['① 절댓값 기호 안이 0 이 되는 x 의 값을 찾는다.', '② 그 값을 경계로 수직선을 나눈다.', '③ 구간마다 절댓값 기호를 없애고 푼다.', '④ 구간의 조건과 겹치는 부분만 남겨서 합친다.'], t: ['|A| 는 A ≥ 0 이면 A, A &lt; 0 이면 −A 다.'] },
    cards: [
      { k: 'hook', h: '두 곳까지의 거리의 합',
        t0: ['수직선 위의 −1 에 집이, 2 에 학교가 있다. x 에 서 있는 사람에게 |x + 1| 은 집까지의 거리, |x − 2| 는 학교까지의 거리다.'],
        f: Z2ABD, ctl: { k: 'slide', min: -3, max: 4, v: 0, step: .5, name: 'x', lab: 'x 의 자리' },
        cap: function (v) { var d = Math.abs(v + 1) + Math.abs(v - 2); return '|x + 1| + |x − 2| = ' + String(d).replace('-', '−'); },
        t: ['집과 학교 사이에 있으면 거리의 합은 언제나 3 이다. 사이를 벗어나면 벗어난 만큼의 2배가 더해진다.', '이렇게 x 가 어디에 있는가에 따라 식의 모양이 달라진다. 그래서 절댓값이 2개이면 <b>자리를 나누어</b> 푼다.'] },
      { k: 'rule', h: '구간을 나누는 법',
        f: ['znum', { min: -4, max: 5, seg: [[-9, -1, 'b', 0, 1, 'x < −1'], [-1, 2, 'g', 0, 1, '−1 ≤ x < 2'], [2, 9, 'r', 0, 0, 'x ≥ 2']], pts: [[-1, 'k', ''], [2, 'k', '']] }],
        rh: ['구간', '|x + 1| + |x − 2|'], rows: [['x &lt; −1', '−(x + 1) − (x − 2) = −2x + 1'], ['−1 ≤ x &lt; 2', '(x + 1) − (x − 2) = 3'], ['x ≥ 2', '(x + 1) + (x − 2) = 2x − 1']],
        box: ['① 절댓값 기호 안이 0 이 되는 x 의 값을 찾는다.', '② 그 값을 경계로 수직선을 나눈다.', '③ 구간마다 절댓값 기호를 없애고 푼다.', '④ 구간의 조건과 겹치는 부분만 남겨서 합친다.'],
        t: ['x + 1 은 x = −1 에서, x − 2 는 x = 2 에서 부호가 바뀐다. 경계가 2개이므로 구간은 3개다.', '안의 식이 음수인 구간에서는 앞에 − 를 붙여서 절댓값 기호를 없앤다.'] },
      { k: 'walk', h: '절댓값이 2개인 부등식', q: '부등식 |x + 1| + |x − 2| &lt; 5 의 해는?',
        f: ['znum', { min: -4, max: 5, seg: [[-2, 3, 'r', 1, 1, '−2 < x < 3']], pts: [[-1, 'k', ''], [2, 'k', '']] }],
        steps: [['x &lt; −1 일 때: −2x + 1 &lt; 5 에서 x &gt; −2', '경계 −1, 2 로 세 구간을 나눈다. 첫 구간에서는 두 식이 모두 음수다.'], ['구간과 겹치는 부분: −2 &lt; x &lt; −1', 'x &lt; −1 인 구간에서 풀었으므로 그 안에서만 해다.'], ['−1 ≤ x &lt; 2 일 때: 3 &lt; 5', '식이 3 이 되어 언제나 성립한다. 이 구간 전체가 해다.'], ['x ≥ 2 일 때: 2x − 1 &lt; 5 에서 x &lt; 3', '겹치는 부분은 2 ≤ x &lt; 3 이다.'], ['−2 &lt; x &lt; 3', '세 구간의 해 −2 &lt; x &lt; −1, −1 ≤ x &lt; 2, 2 ≤ x &lt; 3 을 합친다. 끊긴 곳 없이 이어진다.']], a: '−2 &lt; x &lt; 3',
        ask: ['거리로 확인하면?', '사이에 있을 때 합이 3 이다. 5 가 되려면 2 가 더 필요하고, 벗어난 만큼의 2배가 더해지므로 양쪽으로 1 씩 벗어난 −2 와 3 이 경계다.'] },
      { k: 'see', h: '그래프로 확인하기',
        f: ['zplane', { x: [-4.4, 5.4], y: [-1, 8], h: 204, grid: 1, xt: [-2, -1, 2, 3], yt: [3, 5], fs: [{ f: Z2AB2, c: 'b', w: 2.3 }, { f: function () { return 5; }, c: 'g', d: 1, w: 1.6 }, { f: Z2AB2, a: -2, b: 3, c: 'r', w: 3.4 }], sg: [[-2, 0, 3, 0, 'r', 0, 4.2], [-2, 0, -2, 5, 'r', 1, 1.2], [3, 0, 3, 5, 'r', 1, 1.2]], ps: [[-2, 5, '', 'n', 'r', 1], [3, 5, '', 'n', 'r', 1]], tx: [[5.3, 5, 'y = 5', { c: 'g', a: 'e', dy: 15 }]] }],
        cap: 'y = |x + 1| + |x − 2| 의 그래프와 직선 y = 5',
        t: ['그래프는 x = −1 과 x = 2 에서 꺾인다. 그 사이에서는 높이가 3 으로 평평하다.', '그래프가 직선 y = 5 보다 아래에 있는 범위가 부등식의 해다. −2 와 3 사이다.'] },
      { k: 'walk', h: '절댓값이 2개인 방정식', q: '방정식 |x − 1| + |x − 3| = 6 의 해는?',
        steps: [['x &lt; 1 일 때: −(x − 1) − (x − 3) = 6', '경계는 1 과 3 이다. 첫 구간에서는 두 식이 모두 음수다.'], ['−2x + 4 = 6 에서 x = −1', 'x &lt; 1 에 들어가므로 해다.'], ['1 ≤ x &lt; 3 일 때: (x − 1) − (x − 3) = 6', '2 = 6 이 되어 성립하지 않는다. 이 구간에는 해가 없다.'], ['x ≥ 3 일 때: 2x − 4 = 6 에서 x = 5', 'x ≥ 3 에 들어가므로 해다.']], a: 'x = −1 또는 x = 5' },
      { k: 'walk', h: '절댓값 밖에도 x 가 있을 때', q: '부등식 |x − 2| &lt; 2x − 1 의 해는?',
        steps: [['x ≥ 2 일 때: x − 2 &lt; 2x − 1 에서 x &gt; −1', '절댓값이 1개여도 오른쪽에 x 가 있으면 −k &lt; A &lt; k 꼴을 바로 쓰기 어렵다. 경계 2 로 구간을 나눈다.'], ['겹치는 부분: x ≥ 2', 'x ≥ 2 인 수는 모두 −1 보다 크다.'], ['x &lt; 2 일 때: −(x − 2) &lt; 2x − 1 에서 x &gt; 1', '3 &lt; 3x 다.'], ['겹치는 부분: 1 &lt; x &lt; 2', ''], ['x &gt; 1', '두 구간의 해를 합친다.']], a: 'x &gt; 1' },
      { k: 'trap', h: '구간의 조건을 잊기',
        f: ['znum', { min: -5, max: 3, seg: [[-9, -1, 'b', 0, 1, 'x < −1', 1], [-2, 9, 'r', 1, 0, 'x > −2', 0]], on: [[-2, -1]] }],
        bad: 'x &lt; −1 일 때 −2x + 1 &lt; 5 를 풀어 x &gt; −2 를 얻었다. 그래서 x &gt; −2 가 해다.', good: 'x &gt; −2 는 <b>x &lt; −1 인 구간에서만</b> 얻은 결과다. 구간의 조건과 겹치는 −2 &lt; x &lt; −1 만 해다. 구간마다 겹치는 부분을 구한 다음에 합친다.' }
    ] };

  Z2ADD.qineq = [
    { k: 'rule', h: '그래프가 x축에 접하거나 만나지 않을 때',
      f: Z2D0, ctl: { k: 'tabs', o: ['D = 0', 'D &lt; 0'], v: 0 },
      cap: function (v) { return v ? '그래프가 언제나 x축보다 위쪽에 있다.' : '그래프가 x = 1 에서만 x축에 닿고, 나머지는 위쪽에 있다.'; },
      rh: ['이차부등식', '해'], rows: [[T('x^2 − 2x + 1 &gt; 0'), 'x ≠ 1 인 모든 실수'], [T('x^2 − 2x + 1 ≥ 0'), '모든 실수'], [T('x^2 − 2x + 1 &lt; 0'), '없다'], [T('x^2 − 2x + 1 ≤ 0'), 'x = 1'], [T('x^2 − 2x + 2 &gt; 0'), '모든 실수'], [T('x^2 − 2x + 2 &lt; 0'), '없다']],
      t: [T('인수분해가 (x − 1)^2 꼴이 되거나 실근이 없을 때는 “사이” 와 “바깥” 으로 답할 수 없다. 그래프를 그려 높이를 읽는다.'), T('(x − 1)^2 은 0 이상이고, x^2 − 2x + 2 = (x − 1)^2 + 1 은 언제나 1 이상이다.')] },
    { k: 'walk', h: '해가 주어진 이차부등식', q: T('이차부등식 x^2 + ax + b &lt; 0 의 해가 −1 &lt; x &lt; 3 일 때, 상수 a, b 의 값은?'),
      steps: [['(x + 1)(x − 3) &lt; 0', '해가 −1 과 3 사이인 이차부등식을 거꾸로 만든다. “사이” 는 (x − α)(x − β) &lt; 0 꼴이다.'], [T('x^2 − 2x − 3 &lt; 0'), T('전개한다. x^2 의 계수가 1 로 같으므로 그대로 비교한다.')], ['a = −2, b = −3', '']], a: 'a = −2, b = −3',
      ask: [T('ax^2 + bx + c &gt; 0 의 해가 −1 &lt; x &lt; 3 이면 a 의 부호는?'), T('음수다. (x + 1)(x − 3) &lt; 0 의 양변에 음수 a 를 곱해야 부등호의 방향이 &gt; 로 바뀐다. 그래프가 위로 볼록해야 가운데가 x축보다 위에 있다.')] },
    { k: 'walk', h: '그래프가 직선보다 위쪽에 있는 범위', q: T('이차함수 y = x^2 − 2x 의 그래프가 직선 y = x + 4 보다 위쪽에 있는 x 의 값의 범위는?'),
      f: ['zplane', { x: [-3, 6], y: [-2, 11], h: 196, xt: [-1, 4], yt: [], fs: [{ f: function (x) { return x + 4; }, c: 'g', w: 1.8 }, { f: function (x) { return x * x - 2 * x; }, c: 'b', w: 2.2 }, { f: function (x) { return x * x - 2 * x; }, a: -3, b: -1, c: 'r', w: 3.4 }, { f: function (x) { return x * x - 2 * x; }, a: 4, b: 6, c: 'r', w: 3.4 }], sg: [[-1, 0, -1, 3, 'y', 1, 1.1], [4, 0, 4, 8, 'y', 1, 1.1]], ps: [[-1, 3, '', 'n', 'k'], [4, 8, '', 'n', 'k']] }],
      steps: [[T('x^2 − 2x &gt; x + 4'), '“위쪽에 있다” 는 같은 x 에서 y 의 값이 더 크다는 뜻이다. 부등식으로 옮긴다.'], [T('x^2 − 3x − 4 &gt; 0'), '한쪽으로 모은다.'], ['(x + 1)(x − 4) &gt; 0', ''], ['x &lt; −1 또는 x &gt; 4', '“바깥” 이다.']], a: 'x &lt; −1 또는 x &gt; 4' },
    { k: 'walk', h: '실생활 문제', q: T('둘레의 길이가 20 <span class="up">m</span> 인 직사각형 모양의 밭을 만든다. 넓이가 24 <span class="up">m</span><sup>2</sup> 이상이 되도록 하는 가로의 길이의 범위는?'),
      steps: [['가로를 x <span class="up">m</span> 라 하면 세로는 (10 − x) <span class="up">m</span>', '0 &lt; x &lt; 10 이다.', ['zgeo', { h: 150, P: { A: [70, 116], B: [230, 116], C: [230, 34], D: [70, 34] }, poly: [['ABCD', 'k', 'b']], len: [['AB', 'x', 'b', 1, 15], ['BC', '10 − x', 'b', 1, 34]], tx: [[150, 80, '넓이 24 이상', { z: 12 }]] }]], ['x(10 − x) ≥ 24', '넓이의 조건을 부등식으로 쓴다.'], [T('x^2 − 10x + 24 ≤ 0'), T('전개해서 모으면 −x^2 + 10x − 24 ≥ 0 이다. 양변에 −1 을 곱하면 부등호의 방향이 바뀐다.')], ['(x − 4)(x − 6) ≤ 0', ''], ['4 ≤ x ≤ 6', '0 &lt; x &lt; 10 안에 있다.']], a: '4 <span class="up">m</span> 이상 6 <span class="up">m</span> 이하' }
  ];
  Z2TY.qineq = ['qgiven', 'qd0'];

  Z2ADD.count = [
    { k: 'walk', h: '약수의 개수', q: '72 의 양의 약수의 개수는?',
      f: Z2SYN(['1', '3', '3^2'], ['1', '2', '2^2', '2^3'], [[1, 3, 9], [2, 6, 18], [4, 12, 36], [8, 24, 72]], null, { cw: 50, lw: 40, tl: '×' }),
      steps: [[T('72 = 2^3 × 3^2'), '소인수분해한다.'], [T('2^3 의 약수는 1, 2, 2^2, 2^3 의 4개'), '지수가 3 이면 0번부터 3번까지 곱할 수 있으므로 3 + 1 개다.'], [T('3^2 의 약수는 1, 3, 3^2 의 3개'), ''], ['4 × 3 = 12', '한쪽에서 하나, 다른 쪽에서 하나를 골라 곱하면 약수 하나가 된다. 곱의 법칙이다.']], a: '12' },
    { k: 'walk', h: '경우를 나누어 더하기', q: '자연수 x, y 에 대하여 x + y ≤ 4 를 만족시키는 순서쌍 (x, y) 의 개수는?',
      f: ['zplane', { x: [-.6, 5], y: [-.6, 5], h: 180, eq: 1, grid: 1, xt: [1, 2, 3, 4], yt: [1, 2, 3, 4], fs: [{ f: function (x) { return 4 - x; }, a: -.4, b: 4.4, c: 'g', d: 1, w: 1.5 }], ps: [[1, 1, '', 'n', 'r'], [2, 1, '', 'n', 'r'], [3, 1, '', 'n', 'r'], [1, 2, '', 'n', 'b'], [2, 2, '', 'n', 'b'], [1, 3, '', 'n', 'a']] }],
      steps: [['y = 1 일 때 x = 1, 2, 3 의 3개', '한 문자의 값을 정해 놓고 다른 문자를 센다.'], ['y = 2 일 때 x = 1, 2 의 2개', ''], ['y = 3 일 때 x = 1 의 1개', 'y = 4 이면 x 가 자연수일 수 없다.'], ['3 + 2 + 1 = 6', '세 경우는 동시에 일어나지 않는다. 합의 법칙이다.']], a: '6' },
    { k: 'walk', h: '이웃한 칸을 다른 색으로', q: '가로로 이어진 네 칸을 빨강, 파랑, 노랑의 3가지 색으로 칠한다. 이웃한 칸은 서로 다른 색으로 칠하는 경우의 수는? (같은 색을 여러 번 써도 된다.)',
      f: ['zrow', { rows: [{ it: ['3', '×', '2', '×', '2', '×', '2'], box: 1, gap: 40, z: 17, c: 'r k b k b k b', grp: [[0, 0, '첫 칸', 'r'], [2, 6, '바로 앞 칸의 색만 빼고', 'b']] }] }],
      steps: [['첫 칸: 3가지', '왼쪽 칸부터 차례로 칠한다.'], ['둘째 칸: 2가지', '첫 칸에 칠한 색만 못 쓴다.'], ['셋째 칸, 넷째 칸: 2가지씩', '바로 앞 칸의 색만 못 쓴다.'], ['3 × 2 × 2 × 2 = 24', '잇달아 정하므로 곱의 법칙이다.']], a: '24' }
  ];
  Z2TY.count = ['divn', 'color'];

  Z2N.puse = { id: 'puse', n: '순열의 활용', s: '조건이 붙은 자리부터 채운다', ty: ['pnb', 'pdig', 'pend'], chk: ['Z2.pnb', 'Z2.pdig', 'Z2.pend'],
    gist: { box: [NB('<sub>n</sub>P<sub>r</sub> = ' + fr('n!', '(n − r)!')) + ',  0! = 1,  ' + NB('<sub>n</sub>P<sub>0</sub> = 1'), '<b>이웃한다</b>: 한 묶음으로 보고 줄을 세운 뒤, 묶음 안에서 자리를 바꾼다.', '<b>이웃하지 않는다</b>: 나머지를 먼저 세우고, 그 사이사이와 양 끝에 넣는다.'], t: ['조건이 붙은 사람이나 자리를 먼저 정하고, 남은 것을 나중에 세운다.'] },
    cards: [
      { k: 'rule', h: '순열의 수를 계승으로',
        f: ['zrow', { rows: [{ it: ['5', '×', '4', '×', '3', '×', '2', '×', '1'], gap: 30, z: 16, c: 'r k r k b k b k b', grp: [[0, 2, '남는 것', 'r'], [4, 8, '3! 로 나누면 지워진다', 'b']] }] }],
        box: [NB('<sub>n</sub>P<sub>r</sub> = ' + fr('n!', '(n − r)!')) + '   (0 ≤ r ≤ n)', '0! = 1,   ' + NB('<sub>n</sub>P<sub>0</sub> = 1') + ',   ' + NB('<sub>n</sub>P<sub>n</sub> = n!')],
        t: ['5! 을 3! 으로 나누면 뒤의 3 × 2 × 1 이 지워지고 5 × 4 만 남는다. 이것이 ' + NB('<sub>5</sub>P<sub>2</sub>') + ' 다.', 'r = n 일 때도 이 식이 맞으려면 분모 0! 이 1 이어야 한다. 그래서 0! = 1 로 정한다. 아무것도 뽑지 않고 세우는 방법은 1가지로 본다.'] },
      { k: 'walk', h: '이웃하게 세우기', q: '남학생 3명과 여학생 2명을 한 줄로 세울 때, 여학생 2명이 서로 이웃하는 경우의 수는?',
        f: ['zballs', { it: [['b', '남'], ['r', '여'], ['r', '여'], ['b', '남'], ['b', '남']], hl: [1, 2], cap: '여학생 2명을 한 묶음으로 본다' }],
        steps: [['묶음 1개와 남학생 3명을 세운다: 4! = 24', '이웃해야 하는 사람들을 한 사람처럼 묶는다. 세울 것이 4개가 된다.'], ['묶음 안에서 자리를 바꾼다: 2! = 2', '여학생 2명이 서로 자리를 바꾸는 것도 다른 경우다.'], ['24 × 2 = 48', '두 일이 잇달아 일어나므로 곱한다.']], a: '48' },
      { k: 'walk', h: '이웃하지 않게 세우기', q: '남학생 3명과 여학생 2명을 한 줄로 세울 때, 여학생끼리 이웃하지 않는 경우의 수는?',
        f: ['zballs', { it: [['y', '①'], ['b', '남'], ['y', '②'], ['b', '남'], ['y', '③'], ['b', '남'], ['y', '④']], per: 7, r: 13, cap: '남학생 사이사이와 양 끝의 4자리' }],
        steps: [['남학생 3명을 먼저 세운다: 3! = 6', '이웃하면 안 되는 사람은 나중에 넣는다. 조건이 없는 사람부터 세운다.'], ['남학생 사이사이와 양 끝의 자리는 4개', '이 자리에 한 명씩 넣으면 여학생끼리 이웃할 수 없다.'], ['4자리 가운데 2자리에 여학생을 세운다: ' + NB('<sub>4</sub>P<sub>2</sub> = 12'), '여학생은 서로 다른 사람이므로 순열이다.'], ['6 × 12 = 72', '']], a: '72',
        ask: ['전체에서 빼는 방법으로 확인하면?', '5명을 세우는 경우 5! = 120 에서 이웃하는 경우 48 을 빼면 72 다. 2명일 때는 이 방법도 쓸 수 있다.'] },
      { k: 'walk', h: '자리가 정해진 사람', q: 'A, B, C, D, E 의 5명을 한 줄로 세울 때, A 와 B 가 양 끝에 서는 경우의 수는?',
        f: ['zballs', { it: [['r', 'A'], ['y', ''], ['y', ''], ['y', ''], ['r', 'B']], hl: [0, 4], cap: '양 끝을 먼저 정한다' }],
        steps: [['양 끝에 A, B 를 세운다: 2! = 2', '조건이 붙은 자리부터 채운다. A 가 왼쪽이거나 B 가 왼쪽이다.'], ['가운데 3자리에 C, D, E 를 세운다: 3! = 6', ''], ['2 × 6 = 12', '']], a: '12' },
      { k: 'walk', h: '0 이 있는 숫자 카드', q: '0, 1, 2, 3, 4 의 숫자가 하나씩 적힌 5장의 카드에서 서로 다른 3장을 뽑아 만들 수 있는 세 자리 자연수의 개수는?',
        f: ['zrow', { rows: [{ it: ['4', '×', '4', '×', '3'], box: 1, gap: 46, z: 17, c: 'r k b k g', grp: [[0, 0, '백의 자리', 'r'], [2, 2, '십의 자리', 'b'], [4, 4, '일의 자리', 'g']] }] }],
        steps: [['백의 자리: 4가지', '백의 자리에 0 이 오면 세 자리 수가 아니다. 조건이 붙은 백의 자리부터 정한다. 1, 2, 3, 4 가운데 하나다.'], ['십의 자리: 4가지', '백의 자리에 쓴 숫자만 빼면 된다. 0 은 쓸 수 있다.'], ['일의 자리: 3가지', '앞에서 쓴 2장을 뺀 나머지다.'], ['4 × 4 × 3 = 48', '']], a: '48',
        ask: ['그 가운데 5 의 배수는 몇 개일까?', '일의 자리가 0 이어야 한다. 일의 자리를 0 으로 정하면 백의 자리 4가지, 십의 자리 3가지로 12개다.'] },
      { k: 'walk', h: '사전식으로 늘어놓기', q: '네 문자 a, b, c, d 를 모두 한 번씩 써서 만든 문자열을 사전식으로 늘어놓을 때, cabd 는 몇 번째인가?',
        steps: [['a 로 시작하는 것: 3! = 6개', '찾는 문자열보다 앞에 오는 것을 덩어리로 센다. 첫 문자를 정하면 나머지 3개를 세우는 방법은 3! 가지다.'], ['b 로 시작하는 것: 3! = 6개', ''], ['c 로 시작하는 것 가운데 첫째가 cabd', 'c 다음에 남은 a, b, d 를 사전식으로 쓰면 abd 가 맨 앞이다.'], ['6 + 6 + 1 = 13', '']], a: '13번째' },
      { k: 'trap', h: '묶음 안의 순서를 잊기',
        bad: '여학생 2명이 이웃하게 세우는 경우의 수는 묶음과 남학생 3명을 세우는 4! = 24 다.', good: '묶음 안에서 두 사람이 자리를 바꾸면 다른 줄이 된다. 2! 을 곱해서 48 이다. 묶은 사람이 3명이면 3! 을 곱한다.' }
    ] };

  Z2N.cuse = { id: 'cuse', n: '조합의 활용', s: '정해진 것은 빼고, 남은 것에서 뽑는다', ty: ['cinc', 'catl', 'cgeo', 'cmix'], chk: ['Z2.cinc', 'Z2.catl', 'Z2.cgeo', 'Z2.cmix'],
    gist: { box: [NB('<sub>n</sub>C<sub>r</sub> = ' + fr('n!', 'r!(n − r)!')) + ',  ' + NB('<sub>n</sub>C<sub>0</sub> = 1'), NB('<sub>n</sub>C<sub>r</sub> = <sub>n</sub>C<sub>n − r</sub>'), NB('<sub>n</sub>C<sub>r</sub> = <sub>n − 1</sub>C<sub>r − 1</sub> + <sub>n − 1</sub>C<sub>r</sub>')], t: ['“적어도” 는 전체에서 반대의 경우를 뺀다.'] },
    cards: [
      { k: 'rule', h: '조합의 수의 성질',
        f: ['zballs', { it: [['r', '1'], ['r', '2'], ['y', '3'], ['y', '4'], ['y', '5']], hl: [0, 1], cap: '2개를 뽑는 것은 남길 3개를 고르는 것과 같다' }],
        box: [NB('<sub>n</sub>C<sub>r</sub> = ' + fr('n!', 'r!(n − r)!')) + ',   ' + NB('<sub>n</sub>C<sub>0</sub> = <sub>n</sub>C<sub>n</sub> = 1'), NB('<sub>n</sub>C<sub>r</sub> = <sub>n</sub>C<sub>n − r</sub>'), NB('<sub>n</sub>C<sub>r</sub> = <sub>n − 1</sub>C<sub>r − 1</sub> + <sub>n − 1</sub>C<sub>r</sub>')],
        t: ['둘째 식: 뽑을 것을 고르는 일과 남길 것을 고르는 일은 같다. ' + NB('<sub>8</sub>C<sub>6</sub> = <sub>8</sub>C<sub>2</sub> = 28') + ' 처럼 작은 쪽으로 바꾸어 계산한다.', '셋째 식: n개 가운데 특정한 하나를 정해 놓는다. 그것을 <b>뽑는</b> 경우는 나머지 n − 1 개에서 r − 1 개를, <b>뽑지 않는</b> 경우는 나머지에서 r개를 뽑는다. ' + NB('<sub>6</sub>C<sub>2</sub> + <sub>6</sub>C<sub>3</sub> = <sub>7</sub>C<sub>3</sub>') + ' 이다.'] },
      { k: 'walk', h: '꼭 뽑는 사람, 뽑지 않는 사람', q: '8명 가운데 4명을 뽑을 때, A 는 뽑고 B 는 뽑지 않는 경우의 수는?',
        f: ['zballs', { it: [['r', 'A'], ['k', 'B'], ['y', ''], ['y', ''], ['y', ''], ['y', ''], ['y', ''], ['y', '']], hl: [0], cap: 'A 는 이미 뽑았고, B 는 뺀다. 남은 6명에서 3명' }],
        steps: [['A 를 먼저 뽑아 놓는다', '정해진 것은 따로 떼어 놓는다. 뽑을 사람은 3명이 남는다.'], ['B 를 빼면 고를 수 있는 사람은 6명', '8명에서 A 와 B 를 뺀다.'], [NB('<sub>6</sub>C<sub>3</sub> = ' + fr('6 × 5 × 4', '3 × 2 × 1') + ' = 20'), '6명에서 3명을 뽑는다.']], a: '20' },
      { k: 'walk', h: '적어도 한 명', q: '남학생 4명과 여학생 3명 가운데 3명을 뽑을 때, 여학생이 적어도 한 명 뽑히는 경우의 수는?',
        steps: [['전체: ' + NB('<sub>7</sub>C<sub>3</sub> = 35'), '“적어도 한 명” 을 직접 세려면 1명, 2명, 3명인 경우를 모두 세어야 한다. 반대의 경우는 “여학생이 한 명도 없다” 하나뿐이다.'], ['여학생이 한 명도 없는 경우: ' + NB('<sub>4</sub>C<sub>3</sub> = 4'), '남학생 4명에서만 3명을 뽑는다.'], ['35 − 4 = 31', '전체에서 뺀다.']], a: '31',
        ask: ['직접 세어 확인하면?', '여학생 1명: 3 × 6 = 18, 2명: 3 × 4 = 12, 3명: 1. 모두 더하면 31 이다.'] },
      { k: 'walk', h: '뽑은 다음 줄 세우기', q: '남학생 4명과 여학생 3명 가운데 남학생 2명과 여학생 1명을 뽑아 한 줄로 세우는 경우의 수는?',
        steps: [['남학생 2명을 뽑는다: ' + NB('<sub>4</sub>C<sub>2</sub> = 6'), '뽑는 일과 세우는 일을 나눈다. 먼저 뽑기만 한다.'], ['여학생 1명을 뽑는다: ' + NB('<sub>3</sub>C<sub>1</sub> = 3'), ''], ['뽑은 3명을 한 줄로 세운다: 3! = 6', ''], ['6 × 3 × 6 = 108', '세 일이 잇달아 일어나므로 곱한다.']], a: '108' },
      { k: 'walk', h: '점으로 만드는 도형', q: '반원의 지름 위에 4개의 점이, 호 위에 3개의 점이 있다. 이 7개의 점 가운데 3개를 꼭짓점으로 하는 삼각형의 개수는?',
        f: ['zplane', { x: [-3.4, 3.4], y: [-.7, 3.5], h: 170, eq: 1, ax: 0, fs: [{ f: function (x) { return Math.sqrt(Math.max(0, 9 - x * x)); }, a: -3, b: 3, c: 'k', w: 1.6 }], sg: [[-3, 0, 3, 0, 'k', 0, 1.6]], ps: [[-2, 0, '', 'n', 'r'], [-.7, 0, '', 'n', 'r'], [.7, 0, '', 'n', 'r'], [2, 0, '', 'n', 'r'], [-1.8, 2.4, '', 'n', 'b'], [0, 3, '', 'n', 'b'], [1.8, 2.4, '', 'n', 'b']] }],
        steps: [['7개에서 3개를 뽑는다: ' + NB('<sub>7</sub>C<sub>3</sub> = 35'), '삼각형은 꼭짓점 3개로 정해진다. 순서는 상관없으므로 조합이다.'], ['지름 위의 4개에서 3개를 뽑는 경우: ' + NB('<sub>4</sub>C<sub>3</sub> = 4'), '한 직선 위에 있는 세 점으로는 삼각형을 만들 수 없다. 이 경우를 뺀다.'], ['35 − 4 = 31', '']], a: '31',
        ask: ['팔각형의 대각선의 개수는?', '꼭짓점 8개에서 2개를 뽑아 이으면 ' + NB('<sub>8</sub>C<sub>2</sub> = 28') + ' 개의 선분이 생긴다. 그 가운데 변 8개를 빼면 20개다.'] },
      { k: 'trap', h: '한 명을 먼저 뽑아 놓고 세기',
        bad: '여학생이 적어도 한 명 뽑히려면, 여학생 1명을 먼저 뽑는 3가지에, 남은 6명에서 2명을 뽑는 15가지를 곱해서 45 다.', good: '같은 경우를 여러 번 센다. 여학생 가, 나와 남학생 1명을 뽑는 경우가 “가를 먼저” 와 “나를 먼저” 로 두 번 들어간다. 전체 35 에서 여학생이 없는 4 를 빼서 31 이 맞다.' }
    ] };

  Z2N.mat2 = { id: 'mat2', n: '행렬의 연산의 활용', s: '같은 자리끼리 비교하고, 곱은 순서를 지킨다', ty: ['meq', 'mpow', 'mreal'], chk: ['Z2.meq', 'Z2.mpow', 'Z2.mreal'],
    gist: { box: ['두 행렬이 서로 같다: 꼴이 같고, 같은 자리의 성분이 모두 같다.', TM('A^2 = AA,  A^3 = A^2A'), TM('(A + B)^2 = A^2 + AB + BA + B^2')], t: [IT('AB 와 BA 가 같지 않을 수 있으므로, 곱의 순서를 바꾸어 쓰지 않는다.')] },
    cards: [
      { k: 'walk', h: '두 행렬이 서로 같을 조건', q: '등식 ' + MT([['x + y', '3'], ['1', 'x − y']]) + ' = ' + MT([['5', '3'], ['1', '1']]) + ' 을 만족시키는 실수 x, y 의 값은?',
        steps: [['x + y = 5', '두 행렬이 서로 같으면 같은 자리의 성분이 모두 같다. (1, 1) 성분끼리 비교한다.'], ['x − y = 1', '(2, 2) 성분끼리 비교한다. 나머지 두 자리는 이미 같다.'], ['x = 3, y = 2', '두 식을 더하면 2x = 6 이다.']], a: 'x = 3, y = 2' },
      { k: 'rule', h: '영행렬과 덧셈의 성질',
        f: ['zmat', { it: [{ m: [[3, 2], [1, 4]], n: 'A' }, '+', { m: [[0, 0], [0, 0]], n: 'O' }, '=', { m: [[3, 2], [1, 4]], n: 'A', c: 'r' }] }],
        rh: ['성질', '식'], rows: [['교환법칙', IT('A + B = B + A')], ['결합법칙', IT('(A + B) + C = A + (B + C)')], ['영행렬', IT('A + O = A,  A + (−A) = O')], ['실수배', IT('k(A + B) = kA + kB')]],
        t: ['모든 성분이 0 인 행렬을 <b>영행렬</b>이라 하고 O 로 쓴다. 수의 덧셈에서 0 이 하는 일을 한다.', '행렬의 덧셈, 뺄셈, 실수배는 수와 문자의 계산처럼 해도 된다. 그래서 X 가 들어간 등식을 X 에 대하여 풀 수 있다.'] },
      { k: 'walk', h: '행렬을 구하는 문제', q: '두 행렬 ' + NB('A = ' + MT([['1', '2'], ['0', '−1']]) + ',') + ' ' + NB('B = ' + MT([['3', '1'], ['2', '4']]) + '에 대하여') + ' 2A + X = B 를 만족시키는 행렬 X 는?',
        steps: [[IT('X = B − 2A'), '성분을 넣기 전에 X 에 대하여 먼저 푼다.'], ['2A = ' + MT([['2', '4'], ['0', '−2']]), '모든 성분에 2 를 곱한다.'], ['X = ' + MT([['1', '−3'], ['2', '6']]), '같은 자리끼리 뺀다. 3 − 2, 1 − 4, 2 − 0, 4 − (−2) 다.']], a: MT([['1', '−3'], ['2', '6']]) },
      { k: 'walk', h: '행렬의 거듭제곱', q: '행렬 A = ' + MT([['1', '1'], ['0', '1']]) + T(' 에 대하여 A^{10} 의 (1, 2) 성분은?'),
        f: ['zmat', { it: [{ m: [[1, 1], [0, 1]], n: 'A', cw: 24, hl: [[0, 1, 'a']] }, { m: [[1, 2], [0, 1]], n: 'A^2', cw: 24, hl: [[0, 1, 'a']] }, { m: [[1, 3], [0, 1]], n: 'A^3', cw: 24, hl: [[0, 1, 'a']] }, { m: [[1, 4], [0, 1]], n: 'A^4', cw: 24, hl: [[0, 1, 'a']] }] }],
        steps: [[TM('A^2 = AA = ') + MT([['1', '2'], ['0', '1']]), T('A^2 은 A 를 두 번 곱한 것이다. 성분을 제곱하는 것이 아니다. (1, 2) 성분은 1 × 1 + 1 × 1 = 2 다.')], [TM('A^3 = A^2A = ') + MT([['1', '3'], ['0', '1']]), '한 번 더 곱한다. (1, 2) 성분은 1 × 1 + 2 × 1 = 3 이다.'], ['(1, 2) 성분이 1 씩 커진다', '10번을 다 곱하지 않는다. 두세 번 곱해 보고 규칙을 찾는다.'], [T('A^{10} = ') + MT([['1', '10'], ['0', '1']]), '']], a: '10' },
      { k: 'see', h: '표를 행렬의 곱으로',
        t0: ['빵은 한 개에 1500원, 우유는 한 개에 1000원이다. 민수는 빵 2개와 우유 1개를, 지아는 빵 3개와 우유 2개를 샀다.'],
        f: ['zmat', { it: [{ m: [[2, 1], [3, 2]], rl: ['민수', '지아'], cl: ['빵', '우유'] }, { m: [[1500], [1000]], cw: 50, cl: ['값'] }, '=', { m: [[4000], [6500]], cw: 50, c: 'r', cl: ['낸 돈'] }] }],
        t: ['민수가 낸 돈은 2 × 1500 + 1 × 1000 = 4000 (원), 지아가 낸 돈은 3 × 1500 + 2 × 1000 = 6500 (원) 이다.', '산 개수의 표와 값의 표를 행렬로 쓰고 곱하면 두 사람이 낸 돈이 한 번에 나온다. 행렬의 곱셈을 “행과 열을 곱해서 더한다” 로 정한 까닭이 여기에 있다.'] },
      { k: 'see', h: '곱이 영행렬이어도',
        f: ['zmat', { it: [{ m: [[1, 0], [0, 0]], n: 'A' }, { m: [[0, 0], [0, 1]], n: 'B' }, '=', { m: [[0, 0], [0, 0]], n: 'AB', c: 'r' }] }],
        t: ['수에서는 ab = 0 이면 a = 0 또는 b = 0 이다. 행렬에서는 그렇지 않다.', IT('그림의 A 와 B 는 둘 다 영행렬이 아닌데 AB 는 영행렬이다. 그래서 AB = O 에서 “A = O 또는 B = O” 라고 결론지을 수 없다.')] },
      { k: 'trap', h: '수의 곱셈 공식을 그대로 쓰기',
        bad: TM('(A + B)^2 = A^2 + 2AB + B^2'), good: TM('(A + B)^2 = (A + B)(A + B) = A^2 + AB + BA + B^2 이다. AB 와 BA 가 같을 때만 2AB 로 묶을 수 있다. 같은 까닭으로 (A + B)(A − B) = A^2 − B^2 도 AB = BA 일 때만 성립한다.') }
    ] };

  /* 공통수학1: 교과서 차례대로 늘어놓는다 */
  (function () { var by = {}; Z2OLD.forEach(function (t) { by[t.id] = t; }); Object.keys(Z2N).forEach(function (k) { if (Z2N[k].id) by[Z2N[k].id] = Z2N[k]; });
    by.qineq.cards.splice(by.qineq.cards.length - 1, 0, Z2N.qsysCard); by.qineq.ty.push('qsys'); by.qineq.chk.push('Z2.qsys');
    /* 보충(z2c.js · z2d.js): 덧붙일 카드는 마지막 카드가 trap 이면 그 앞에 끼운다 */
    Object.keys(Z2ADD).forEach(function (k) { var t = by[k], n = t.cards.length, at = t.cards[n - 1].k === 'trap' ? n - 1 : n; Array.prototype.splice.apply(t.cards, [at, 0].concat(Z2ADD[k])); });
    Object.keys(Z2TY).forEach(function (k) { Z2TY[k].forEach(function (g) { by[k].ty.push(g); by[k].chk.push('Z2.' + g); }); });
    L.add('Z2', ['poly', 'pval', 'iden', 'rem', 'fac', 'fac2', 'cx', 'disc', 'qroot', 'qfun', 'hieq', 'hieq2', 'lsys', 'abs', 'abs2', 'qineq', 'count', 'puse', 'cuse', 'mat', 'mat2'].map(function (k) { if (!by[k]) throw new Error('Z2 ' + k); return by[k]; })); })();

  // ════════ Z3 공통수학2 다지기 ════════
  var FI = pw('f', '−1'), Y2 = pw('y', '2');
  var Z3DIST = function (han2) { return ['zplane', { x: [-1, 7.2], y: [-1, 5], eq: 1, grid: 1, xt: [1, 5], yt: [1, 4], sg: [[1, 1, 5, 1, 'r', 0, 2.4], [5, 1, 5, 4, 'g', 0, 2.4], [1, 1, 5, 4, 'b', 0, 2.8]], ps: [[1, 1, 'A', 'n', 'k'], [5, 4, 'B', 'n', 'k']], tx: han2 ? [[3, 1, 'x좌표의 차', { c: 'r', dy: 16 }], [5, 2.5, 'y좌표의 차', { c: 'g', dx: 6, dy: 4, a: 's', z: 11.5 }], [3, 2.5, '거리', { c: 'b', dx: -16, dy: -8 }]] : [[3, 1, '4', { c: 'r', dy: 16, b: 1 }], [5, 2.5, '3', { c: 'g', dx: 11, dy: 4, b: 1 }], [3, 2.5, '5', { c: 'b', dx: -10, dy: -8, b: 1 }]] }]; };
  var Z3PAR = function (v) { return v ? ['zplane', { x: [-4, 4], y: [-3, 3], eq: 1, grid: 1, xt: [], yt: [], fs: [{ f: function (x) { return 2 * x; }, c: 'b', w: 2.2 }, { f: function (x) { return -x / 2; }, c: 'r', w: 2.2 }], sg: [[0, 0, 1, 0, 'b', 0, 2.6], [1, 0, 1, 2, 'b', 0, 2.6], [0, 0, -2, 0, 'r', 0, 2.6], [-2, 0, -2, 1, 'r', 0, 2.6], [.157, .313, -.157, .47, 'k', 0, 1.2], [-.313, .157, -.157, .47, 'k', 0, 1.2]], tx: [[.5, 0, '1', { c: 'b', dy: 15, b: 1 }], [1, 1, '2', { c: 'b', dx: 10, dy: 4, b: 1 }], [-1, 0, '2', { c: 'r', dy: 15, b: 1 }], [-2, .5, '1', { c: 'r', dx: -10, dy: 4, b: 1 }]] }] : ['zplane', { x: [-4, 4], y: [-3, 3], eq: 1, grid: 1, xt: [], yt: [], fs: [{ f: function (x) { return 2 * x + 2; }, c: 'b', w: 2.2 }, { f: function (x) { return 2 * x - 2; }, c: 'r', w: 2.2 }], sg: [[-2, -2, -1, -2, 'b', 0, 2.2], [-1, -2, -1, 0, 'b', 0, 2.2], [1, 0, 2, 0, 'r', 0, 2.6], [2, 0, 2, 2, 'r', 0, 2.2]], tx: [[-1.5, -2, '1', { c: 'b', dy: 15, b: 1 }], [-1, -1, '2', { c: 'b', dx: 10, dy: 4, b: 1 }], [1.5, 0, '1', { c: 'r', dy: 15, b: 1 }], [2, 1, '2', { c: 'r', dx: 10, dy: 4, b: 1 }]] }]; };
  var Z3CIRC = function (v) { var a = v ? 2 : 0, b = v > 1 ? 1 : 0; return ['zplane', { x: [-3, 5], y: [-3.4, 3.6], eq: 1, grid: 1, xt: [], yt: [], tx: [[2.7, -3.05, ['x^2 + y^2 = 4', '(x − 2)^2 + y^2 = 4', '(x − 2)^2 + (y − 1)^2 = 4'][v], { c: 'b', b: 1, z: 13.5 }]], circ: (v ? [[0, 0, 2, 'y']] : []).concat([[a, b, 2, 'b', 'b']]), sg: v ? [[0, 0, a, b, 'r', 0, 2.2, 1]] : [], ps: [[a, b, '(' + a + ', ' + b + ')', v ? 'ne' : 'se', 'r']] }]; };
  var Z3IN = function (v) { var p = [[3, 4], [2, 2], [5, 3]][v]; return ['zplane', { x: [-7, 7], y: [-6, 6], eq: 1, xt: [], yt: [], circ: [[0, 0, 5, 'b']], sg: [[0, 0, p[0], p[1], 'r', 1, 1.5]], ps: [[p[0], p[1], '(' + p[0] + ', ' + p[1] + ')', v === 1 ? 'se' : 'ne', 'r']], tx: [[-6.8, 5.2, ['3^2 + 4^2 = 25', '2^2 + 2^2 = 8', '5^2 + 3^2 = 34'][v], { a: 's', c: 'r', b: 1 }]] }]; };
  var Z3SH = function (v) { var p = v ? -3 : 0, q = v > 1 ? -1 : 0; return ['zplane', { x: [-6, 3], y: [-2, 6], h: 200, grid: 1, xt: [], yt: [2, 4], fs: [{ f: function (x) { return x * x; }, c: 'y', d: 1, w: 1.4 }, { f: function (x) { return (x - p) * (x - p) + q; }, c: 'b', w: 2.2 }], sg: v ? [[0, 0, -3, 0, 'r', 0, 2.2, 1]].concat(v > 1 ? [[-3, 0, -3, -1, 'g', 0, 2.2, 1]] : []) : [], ps: [[p, q, '(' + sgn(p) + ', ' + sgn(q) + ')', v ? 'sw' : 'se', 'r']] }]; };
  var Z3SYM = function (v) { var q = [[2, -1], [-2, 1], [-2, -1], [1, 2]][v]; return ['zplane', { x: [-3.5, 3.5], y: [-3, 3], eq: 1, grid: 1, xt: [], yt: [], fs: v === 3 ? [{ f: function (x) { return x; }, c: 'g', d: 1, w: 1.6 }] : [], sg: [[2, 1, q[0], q[1], 'y', 1, 1.4]], ps: [[2, 1, '(2, 1)', 'ne', 'b'], [q[0], q[1], '(' + sgn(q[0]) + ', ' + sgn(q[1]) + ')', ['se', 'nw', 'sw', 'n'][v], 'r']], tx: v === 3 ? [[-2.2, -2.2, 'y = x', { c: 'g', a: 's', dx: 8, dy: 6 }]] : [] }]; };
  var Z3REF = function (v) { var f = function (x) { return x * x - 2 * x; }, g = [function (x) { return -f(x); }, function (x) { return f(-x); }, function (x) { return -f(-x); }][v]; return ['zplane', { x: [-4, 4], y: [-4, 4], h: 214, grid: 1, xt: [-2, 2], yt: [-2, 2], fs: [{ f: f, c: 'b', w: 2 }, { f: g, c: 'r', w: 2.4 }], ps: [[1, -1, '', 'n', 'b'], [[1, 1], [-1, -1], [-1, 1]][v].concat(['', 'n', 'r'])] }]; };
  var Z3VENN = function (v) { return ['zvenn', { U: 'U', a: '1|2', ab: '3|4', b: '5', out: '6, 7', hl: ['ab', 'a ab b', 'a', 'b out'][v] }]; };
  var Z3SUB = [[], [0], [1], [2], [0, 1], [0, 2], [1, 2], [0, 1, 2]];
  var Z3FN = function (v) { return ['zmap', { cols: [{ n: 'X', it: ['1', '2', '3'] }, { n: 'Y', it: ['3', '5', '7'] }], ar: [[[0, 0, 0], [0, 1, 1], [0, 2, 2]], [[0, 0, 0], [0, 1, 1]], [[0, 0, 0, 'r'], [0, 0, 1, 'r'], [0, 1, 1], [0, 2, 2]]][v], fn: v ? [] : ['f'] }]; };
  var Z3INV = function (v) { return v ? ['zmap', { cols: [{ n: 'Y', it: ['3', '5', '7'] }, { n: 'X', it: ['1', '2', '3'] }], ar: [[0, 0, 0, 'r'], [0, 1, 1, 'r'], [0, 2, 2, 'r']], fn: ['거꾸로'] }] : ['zmap', { cols: [{ n: 'X', it: ['1', '2', '3'] }, { n: 'Y', it: ['3', '5', '7'] }], ar: [[0, 0, 0], [0, 1, 1], [0, 2, 2]], fn: ['f'] }]; };
  var Z3RAT = function (v) { var k = [1, 2, -1][v]; return ['zplane', { x: [-4, 4], y: [-4, 4], h: 214, grid: 1, xt: [], yt: [], fs: [{ f: function (x) { return Math.abs(x) < .04 ? NaN : k / x; }, c: 'b', w: 2.2 }], ps: [[1, k, '(1, ' + sgn(k) + ')', k > 0 ? 'ne' : 'se', 'r']] }]; };
  var Z3ASY = function (v) { var p = v ? 3 : 0, q = v > 1 ? -2 : 0; return ['zplane', { x: [-3, 7], y: [-6, 4], h: 224, grid: 1, xt: [], yt: [], fs: (v ? [{ f: function (x) { return Math.abs(x) < .04 ? NaN : 2 / x; }, c: 'y', d: 1, w: 1.4 }] : []).concat([{ f: function (x) { return Math.abs(x - p) < .04 ? NaN : 2 / (x - p) + q; }, c: 'b', w: 2.2 }]), sg: (v ? [[p, -6, p, 4, 'r', 1, 1.6]] : []).concat(v > 1 ? [[-3, q, 7, q, 'r', 1, 1.6]] : []), tx: (v ? [[p, 3.3, 'x = 3', { c: 'r', a: 'e', dx: -6 }]] : []).concat(v > 1 ? [[6.9, q, 'y = −2', { c: 'r', a: 'e', dy: 15 }]] : []) }]; };
  var Z3IRR = function (v) { var p = v ? 1 : 0, q = v > 1 ? -2 : 0; return ['zplane', { x: [-1, 8], y: [-3, 3], h: 196, grid: 1, xt: [], yt: [], fs: (v ? [{ f: function (x) { return x < 0 ? NaN : Math.sqrt(x); }, c: 'y', d: 1, w: 1.4 }] : []).concat([{ f: function (x) { return x < p ? NaN : Math.sqrt(x - p) + q; }, c: 'b', w: 2.2 }]), ps: [[p, q, v ? '(' + p + ', ' + sgn(q) + ')' : '', 'se', 'r']] }]; };
  var Z3DIR = function (v) { var f = [function (x) { return x < 0 ? NaN : Math.sqrt(x); }, function (x) { return x < 0 ? NaN : -Math.sqrt(x); }, function (x) { return x > 0 ? NaN : Math.sqrt(-x); }, function (x) { return x > 0 ? NaN : -Math.sqrt(-x); }][v]; return ['zplane', { x: [-5, 5], y: [-3, 3], h: 180, grid: 1, xt: [-4, 4], yt: [-2, 2], fs: [{ f: f, c: 'b', w: 2.4 }], ps: [[0, 0, '', 'n', 'r'], [[4, 2], [4, -2], [-4, 2], [-4, -2]][v].concat(['', 'n', 'b'])] }]; };

  var Z3OLD = [
    { id: 'coord', n: '두 점 사이의 거리와 직선', s: '좌표로 길이와 기울기를 잰다', ty: ['dist', 'lperp', 'leq'], chk: ['Z3.dist', 'Z3.lperp', 'Z3.leq'],
      gist: { f: Z3DIST(1), box: ['두 점 ' + NB('A(x<sub>1</sub>, y<sub>1</sub>)') + ', ' + NB('<i>B</i>(x<sub>2</sub>, y<sub>2</sub>)') + ' 사이의 거리  ' + NB(rt('(x<sub>2</sub> − x<sub>1</sub>)<sup>2</sup> + (y<sub>2</sub> − y<sub>1</sub>)<sup>2</sup>')), '기울기가 m 이고 점 ' + NB('(x<sub>1</sub>, y<sub>1</sub>)') + ' 을 지나는 직선  ' + NB('y − y<sub>1</sub> = m(x − x<sub>1</sub>)'), '평행한 두 직선은 기울기가 같다.  수직인 두 직선은 기울기의 곱이 −1 이다.'], t: ['거리는 직각삼각형의 빗변이다. 피타고라스 정리로 구한다.'] },
      cards: [
        { k: 'hook', h: '지도 위의 직선거리',
          t0: ['A 에서 B 까지 길을 따라가면 오른쪽으로 4칸, 위로 3칸이다. 가로질러 곧장 가면 얼마나 될까?'],
          f: Z3DIST(0),
          t: ['가로 4, 세로 3 인 직각삼각형의 빗변이다. 피타고라스 정리로 ' + NB(rt('4<sup>2</sup> + 3<sup>2</sup>') + ' = ' + rt('25') + ' = 5') + ' 이다.', '가로 4 는 두 점의 x좌표의 차 5 − 1 이고, 세로 3 은 y좌표의 차 4 − 1 이다. 좌표만 알면 거리를 구할 수 있다.'] },
        { k: 'rule', h: '두 점 사이의 거리',
          f: Z3DIST(1),
          box: ['두 점 ' + NB('A(x<sub>1</sub>, y<sub>1</sub>)') + ', ' + NB('<i>B</i>(x<sub>2</sub>, y<sub>2</sub>)') + ' 사이의 거리는', NB(rt('(x<sub>2</sub> − x<sub>1</sub>)<sup>2</sup> + (y<sub>2</sub> − y<sub>1</sub>)<sup>2</sup>'))],
          t: ['x좌표끼리 빼서 제곱하고, y좌표끼리 빼서 제곱한 다음, 더해서 근호를 씌운다. 제곱하므로 어느 쪽에서 빼도 결과가 같다.'],
          ex: ['두 점 (0, −3), (−8, 3) 사이의 거리', rt('(−8 − 0)<sup>2</sup> + (3 − (−3))<sup>2</sup>') + ' = ' + rt('64 + 36') + ' = ' + rt('100') + ' = 10'] },
        { k: 'see', h: '평행과 수직',
          f: Z3PAR, ctl: { k: 'tabs', o: ['평행', '수직'], v: 0 },
          t: ['기울기는 오른쪽으로 1칸 갈 때 위로 올라가는 칸 수다. 두 직선 ' + NB('y = 2x + 2') + ' 와 ' + NB('y = 2x − 2') + ' 는 기울기가 2 로 같아서 기울어진 정도가 똑같다. 만나지 않는다. <b>평행</b>하다.', NB('y = 2x') + ' 와 ' + NB('y = −' + fr('1', '2') + 'x') + ' 는 직각으로 만난다. <b>수직</b>이다. 한쪽이 "오른쪽 1, 위로 2" 일 때 다른 쪽은 "왼쪽 2, 위로 1" 이다. 두 기울기를 곱하면 ' + NB('2 × (−' + fr('1', '2') + ') = −1') + ' 이다.'],
          box: ['평행:  기울기가 같다.', '수직:  기울기의 곱이 −1 이다.'] },
        { k: 'rule', h: '직선의 방정식',
          t0: ['기울기와 지나는 점 하나를 알면 직선이 하나로 정해진다.'],
          f: ['zplane', { x: [-3, 3], y: [-2, 6], h: 204, grid: 1, xt: [1], yt: [1, 3], fs: [{ f: function (x) { return 2 * x + 1; }, c: 'b', w: 2.2 }], sg: [[0, 1, 1, 1, 'r', 0, 2.2], [1, 1, 1, 3, 'g', 0, 2.2]], ps: [[1, 3, '(1, 3)', 'e', 'r'], [0, 1, '', 'n', 'k']], tx: [[.5, 1, '1', { c: 'r', dy: 15, b: 1 }], [1, 2, '2', { c: 'g', dx: 10, dy: 4, b: 1 }]] }],
          cap: '기울기가 2 이고 점 (1, 3) 을 지나는 직선',
          box: ['기울기가 m 이고 점 ' + NB('(x<sub>1</sub>, y<sub>1</sub>)') + ' 을 지나는 직선의 방정식은', NB('y − y<sub>1</sub> = m(x − x<sub>1</sub>)')],
          ex: ['기울기가 2 이고 점 (1, 3) 을 지나는 직선', 'y − 3 = 2(x − 1)', 'y = 2x + 1'],
          t: ['정리한 식 y = 2x + 1 에서 x 의 계수 2 가 기울기, 끝의 1 이 y절편(y축과 만나는 높이)이다.'] },
        { k: 'walk', h: '평행한 직선의 방정식', q: '점 (1, 2) 를 지나고 직선 y = −x + 5 에 평행한 직선의 y절편은?',
          f: ['zplane', { x: [-2, 6], y: [-1, 6], eq: 1, grid: 1, xt: [], yt: [5], fs: [{ f: function (x) { return -x + 5; }, c: 'y', d: 1, w: 1.6 }, { f: function (x) { return -x + 3; }, c: 'b', w: 2.2 }], ps: [[1, 2, '(1, 2)', 'sw', 'b'], [0, 3, '(0, 3)', 'w', 'r']], tx: [[3.2, 2.3, 'y = −x + 5', { a: 's', c: 'y' }]] }],
          steps: [['기울기는 −1', '평행한 직선은 기울기가 같다. y = −x + 5 의 기울기는 −1 이다.'], ['y − 2 = −(x − 1)', '기울기 −1, 지나는 점 (1, 2) 를 식에 넣는다.'], ['y = −x + 3', '괄호를 풀고 2 를 오른쪽으로 옮긴다. −x + 1 + 2 = −x + 3'], ['y절편은 3', 'x = 0 일 때의 y 의 값이다.']], a: '3',
          ask: ['구한 직선이 정말 점 (1, 2) 를 지나는지 확인해 보자.', 'y = −x + 3 에 x = 1 을 넣으면 y = −1 + 3 = 2 다. 지난다.'] },
        { k: 'trap', h: '수직인 직선의 기울기',
          f: Z3PAR(1),
          bad: '직선 y = 2x 에 수직인 직선의 기울기는 부호만 바꾼 −2 다.', good: '부호를 바꾸고 <b>뒤집어야</b> 한다. 곱해서 −1 이 되는 수이므로 ' + NB('−' + fr('1', '2')) + ' 이다. 기울기가 −2 인 직선은 y = 2x 와 좌우로 뒤집힌 모양일 뿐 직각으로 만나지 않는다.' }
      ] },
    { id: 'circ', n: '원의 방정식', s: '중심에서 같은 거리에 있는 점들', ty: ['ccen', 'crad'], chk: ['Z3.ccen', 'Z3.crad'],
      gist: { f: Z3CIRC(2), box: ['중심이 (a, b) 이고 반지름의 길이가 r 인 원  ' + NB('(x − a)<sup>2</sup> + (y − b)<sup>2</sup> = r<sup>2</sup>'), '괄호 안의 부호를 바꾼 수가 중심의 좌표다. 오른쪽 수는 반지름의 제곱이다.'], t: [X2 + ' + ' + Y2 + ' + Ax + By + C = 0 꼴은 완전제곱식으로 고쳐서 읽는다.'] },
      cards: [
        { k: 'hook', h: '컴퍼스가 그리는 것',
          t0: ['컴퍼스의 바늘을 원점에 꽂고 연필까지의 간격을 3 으로 벌려 한 바퀴 돌린다.'],
          f: ['zplane', { x: [-4.5, 4.5], y: [-3.6, 3.6], eq: 1, xt: [], yt: [], circ: [[0, 0, 3, 'b']], sg: [[0, 0, 1.8, 2.4, 'r', 0, 2]], ps: [[1.8, 2.4, '(x, y)', 'ne', 'r']], tx: [[.9, 1.2, '3', { c: 'r', dx: -10, dy: -2, b: 1 }]] }],
          t: ['원은 한 점(중심)에서 같은 거리(반지름)에 있는 점을 모두 모은 것이다.', '원 위의 점 (x, y) 에서 원점까지의 거리가 3 이므로 ' + NB(rt(X2 + ' + ' + Y2) + ' = 3') + ' 이다. 양쪽을 제곱한 ' + NB(X2 + ' + ' + Y2 + ' = 9') + ' 가 이 원의 방정식이다.'] },
        { k: 'rule', h: '원의 방정식',
          f: Z3CIRC, ctl: { k: 'tabs', o: ['중심 (0, 0)', '중심 (2, 0)', '중심 (2, 1)'], v: 0 },
          box: ['중심이 (a, b) 이고 반지름의 길이가 r 인 원의 방정식은', NB('(x − a)<sup>2</sup> + (y − b)<sup>2</sup> = r<sup>2</sup>')],
          t: ['원을 x축의 방향으로 2 만큼 평행이동하면 x 자리가 x − 2 로 바뀌고, 다시 y축의 방향으로 1 만큼 평행이동하면 y 자리가 y − 1 로 바뀐다. 크기는 그대로이므로 오른쪽의 4 는 변하지 않는다.'] },
        { k: 'see', h: '식에서 중심과 반지름 읽기',
          f: ['zgrid', { top: ['중심', '반지름'], left: ['x^2 + y^2 = 9', '(x − 4)^2 + (y + 1)^2 = 9', '(x + 2)^2 + y^2 = 5'], tl: '', cw: 62, ch: 26, lw: 152, z: 12.5, cell: function (r, c) { return c ? ['3', '3', '√5'][r] : ['(0, 0)', '(4, −1)', '(−2, 0)'][r]; }, on: function (r) { return r === 1; } }],
          t: ['괄호를 0 으로 만드는 수가 중심의 좌표다. x − 4 = 0 에서 4, y + 1 = 0 에서 −1 이므로 중심은 (4, −1) 이다.', '오른쪽의 수는 반지름의 <b>제곱</b>이다. 9 = 3<sup>2</sup> 이므로 반지름의 길이는 3 이다. 오른쪽이 5 이면 반지름의 길이는 ' + rt('5') + ' 다.'] },
        { k: 'walk', h: '풀어 쓴 식에서 반지름 찾기', q: '원 ' + X2 + ' + ' + Y2 + ' − 4x + 6y − 3 = 0 의 반지름의 길이는?',
          f: ['zrow', { rows: [{ it: ['x^2 − 4x', '+', 'y^2 + 6y', '=', '3'], gap: 56, z: 14, c: 'b k r k k', sp: 6 }, { it: ['(x − 2)^2', '+', '(y + 3)^2', '=', '3 + 4 + 9'], gap: 56, z: 14, c: 'b k r k g', grp: [[3, 4, '양쪽에 4 와 9 를 더함', 'g']] }] }],
          steps: [[X2 + ' − 4x + ' + Y2 + ' + 6y = 3', 'x 끼리, y 끼리 모으고 −3 은 오른쪽으로 옮긴다.'], ['(' + X2 + ' − 4x + 4) + (' + Y2 + ' + 6y + 9) = 3 + 4 + 9', 'x 의 계수 −4 의 절반 −2 를 제곱한 4, y 의 계수 6 의 절반 3 을 제곱한 9 를 양쪽에 더한다.'], ['(x − 2)<sup>2</sup> + (y + 3)<sup>2</sup> = 16', '완전제곱식으로 묶는다.'], ['반지름의 길이는 4', '16 = 4<sup>2</sup> 이다.']], a: '4',
          ask: ['이 원의 중심은 어디일까?', '괄호를 0 으로 만드는 수를 읽으면 (2, −3) 이다.'] },
        { k: 'see', h: '원의 안, 위, 밖',
          f: Z3IN, ctl: { k: 'tabs', o: ['점 (3, 4)', '점 (2, 2)', '점 (5, 3)'], v: 0 },
          cap: '원 ' + X2 + ' + ' + Y2 + ' = 25. 중심은 원점, 반지름의 길이는 5 다.',
          t: ['점의 좌표를 ' + X2 + ' + ' + Y2 + ' 에 넣은 값은 원점에서 그 점까지 거리의 제곱이다.', '25 가 나오면 원 <b>위</b>의 점, 25 보다 작으면 원의 <b>안</b>, 25 보다 크면 원의 <b>밖</b>에 있다. 점이 도형 위에 있는지는 식에 넣어 보면 안다.'] },
        { k: 'trap', h: '부호와 제곱',
          f: ['zgrid', { top: ['틀린 답', '바른 답'], left: ['중심', '반지름'], tl: '', cw: 78, ch: 26, lw: 64, z: 13, cell: function (r, c) { return [['(2, −3)', '(−2, 3)'], ['16', '4']][r][c]; }, on: function (r, c) { return c === 1; } }],
          cap: '원 (x + 2)<sup>2</sup> + (y − 3)<sup>2</sup> = 16',
          bad: '식에 보이는 대로 중심은 (2, −3), 반지름의 길이는 16 이다.', good: '중심은 괄호를 0 으로 만드는 수라서 부호가 반대다. x + 2 = 0 에서 −2, y − 3 = 0 에서 3 이므로 (−2, 3) 이다. 오른쪽의 16 은 반지름의 제곱이므로 반지름의 길이는 4 다.' }
      ] },
    { id: 'move', n: '평행이동과 대칭이동', s: '모양은 그대로, 자리만 바뀐다', ty: ['shift', 'sym'], chk: ['Z3.shift', 'Z3.sym'],
      gist: { f: Z3SH(2), box: ['x축의 방향으로 p, y축의 방향으로 q 만큼 평행이동:  점은 ' + NB('(x + p, y + q)') + ',  식은 x 대신 x − p, y 대신 y − q', 'x축 대칭:  y 대신 −y', 'y축 대칭:  x 대신 −x', '원점 대칭:  x 대신 −x, y 대신 −y', '직선 y = x 대칭:  x 와 y 를 서로 바꾼다'], t: ['점은 더하고 식은 뺀다. 식에서는 부호가 반대로 보인다.'] },
      cards: [
        { k: 'hook', h: '점을 옮기기',
          t0: ['게임 캐릭터가 (1, 2) 에 서 있다. 오른쪽으로 3칸, 아래로 1칸 움직인다.'],
          f: ['zplane', { x: [-1, 6], y: [-1, 4], eq: 1, grid: 1, xt: [1, 4], yt: [1, 2], sg: [[1, 2, 4, 2, 'g', 0, 2.2, 1], [4, 2, 4, 1, 'g', 0, 2.2, 1]], ps: [[1, 2, '(1, 2)', 'n', 'b'], [4, 1, '(4, 1)', 'se', 'r']], tx: [[2.7, 2, '오른쪽으로 3', { c: 'g', dy: 16 }], [4, 1.5, '아래로 1', { c: 'g', dx: 8, dy: 4, a: 's' }]] }],
          t: ['x좌표에 3 을 더하고 y좌표에 −1 을 더하면 된다. ' + NB('(1 + 3, 2 − 1) = (4, 1)') + ' 이다.', '모양을 바꾸지 않고 일정한 방향으로 일정한 거리만큼 옮기는 것을 <b>평행이동</b>이라고 한다. 이것을 "x축의 방향으로 3 만큼, y축의 방향으로 −1 만큼 평행이동" 이라고 말한다.'] },
        { k: 'see', h: '그래프를 옮기기',
          f: Z3SH, ctl: { k: 'step', min: 0, max: 2, v: 0, lab: function (v) { return ['처음', '왼쪽으로 3', '아래로 1 더'][v]; } },
          t: ['y = ' + X2 + ' 의 그래프를 x축의 방향으로 −3 만큼 평행이동하면 꼭짓점이 (−3, 0) 으로 간다. 이 그래프의 식은 ' + NB('y = (x + 3)<sup>2</sup>') + ' 이다. x 대신 x − (−3), 곧 x + 3 을 넣었다.', '다시 y축의 방향으로 −1 만큼 평행이동하면 ' + NB('y = (x + 3)<sup>2</sup> − 1') + ' 이다. y 대신 y − (−1), 곧 y + 1 을 넣고 정리한 것이다.'] },
        { k: 'rule', h: '식에서는 부호가 반대',
          f: Z3CIRC(2),
          cap: '원 ' + X2 + ' + ' + Y2 + ' = 4 를 x축의 방향으로 2, y축의 방향으로 1 만큼 평행이동',
          box: ['도형을 x축의 방향으로 p 만큼, y축의 방향으로 q 만큼 평행이동하면', '식에서 x 대신 ' + NB('x − p') + ', y 대신 ' + NB('y − q') + ' 를 넣는다.'],
          t: ['점은 ' + NB('(x + p, y + q)') + ' 로 더하는데 식에서는 뺀다. 옮긴 뒤의 점 (x, y) 가 옮기기 전에는 (x − p, y − q) 에 있었고, 그 점이 원래 식을 만족하기 때문이다.'],
          ex: ['원 ' + X2 + ' + ' + Y2 + ' = 4 를 옮기면  (x − 2)<sup>2</sup> + (y − 1)<sup>2</sup> = 4', '직선 y = 2x 를 x축의 방향으로 1 만큼 옮기면  y = 2(x − 1)'] },
        { k: 'see', h: '점을 뒤집기',
          f: Z3SYM, ctl: { k: 'tabs', o: ['x축', 'y축', '원점', '직선 y = x'], v: 0 },
          t: ['거울에 비춘 것처럼 뒤집는 것을 <b>대칭이동</b>이라고 한다. 점 (2, 1) 을 x축에 대하여 대칭이동하면 위아래가 뒤집혀 y좌표의 부호만 바뀐다.', 'y축에 대하여 대칭이동하면 좌우가 뒤집혀 x좌표의 부호가 바뀐다. 원점에 대하여 대칭이동하면 둘 다 바뀐다. 직선 y = x 에 대하여 대칭이동하면 x좌표와 y좌표가 서로 자리를 바꾼다.'] },
        { k: 'rule', h: '그래프를 뒤집기',
          f: Z3REF, ctl: { k: 'tabs', o: ['x축 대칭', 'y축 대칭', '원점 대칭'], v: 0 },
          cap: '파란 선이 y = ' + X2 + ' − 2x, 빨간 선이 대칭이동한 그래프',
          rows: [['x축 대칭: 위아래를 뒤집는다', 'y 대신 −y'], ['y축 대칭: 좌우를 뒤집는다', 'x 대신 −x'], ['원점 대칭: 반 바퀴 돌린다', 'x 대신 −x, y 대신 −y'], ['직선 y = x 대칭', 'x 와 y 를 서로 바꾼다']],
          ex: ['y = ' + X2 + ' − 2x 를 x축에 대하여 대칭이동', '−y = ' + X2 + ' − 2x', 'y = −' + X2 + ' + 2x'] },
        { k: 'walk', h: '옮긴 그래프가 지나는 점', q: '함수 y = ' + X2 + ' 의 그래프를 x축의 방향으로 −3 만큼, y축의 방향으로 −1 만큼 평행이동한 그래프가 점 (0, k) 를 지날 때, k 의 값은?',
          f: ['zplane', { x: [-6, 2], y: [-3, 9], h: 220, grid: 1, xt: [], yt: [4], fs: [{ f: function (x) { return x * x; }, c: 'y', d: 1, w: 1.4 }, { f: function (x) { return (x + 3) * (x + 3) - 1; }, c: 'b', w: 2.2 }], ps: [[-3, -1, '(−3, −1)', 's', 'b'], [0, 8, '(0, 8)', 'w', 'r']] }],
          steps: [['y = (x + 3)<sup>2</sup> − 1', 'x 대신 x − (−3) = x + 3 을 넣고, y축의 방향으로 −1 만큼 옮기므로 끝에 −1 을 붙인다.'], ['k = (0 + 3)<sup>2</sup> − 1', '점 (0, k) 를 지나므로 x = 0, y = k 를 넣는다.'], ['k = 8', '9 − 1 = 8']], a: '8',
          ask: ['꼭짓점은 어디로 갔을까?', '원래 꼭짓점 (0, 0) 에 −3 과 −1 을 더한 (−3, −1) 이다. 점은 그대로 더하면 된다.'] },
        { k: 'trap', h: 'x축의 방향으로 3 만큼 평행이동한 식',
          f: ['zplane', { x: [-6, 6], y: [-1, 6], h: 186, grid: 1, xt: [], yt: [], fs: [{ f: function (x) { return x * x; }, c: 'y', d: 1, w: 1.4 }, { f: function (x) { return (x - 3) * (x - 3); }, c: 'b', w: 2.2 }, { f: function (x) { return (x + 3) * (x + 3); }, c: 'r', d: 1, w: 1.6 }], sg: [[0, 0, 3, 0, 'g', 0, 2.2, 1]], ps: [[3, 0, '(3, 0)', 's', 'b'], [-3, 0, '(−3, 0)', 's', 'r']] }],
          bad: 'y = ' + X2 + ' 의 그래프를 x축의 방향으로 3 만큼 평행이동하면 y = (x + 3)<sup>2</sup> 이다.', good: 'y = (x + 3)<sup>2</sup> 의 꼭짓점은 x + 3 = 0 인 (−3, 0) 이다. x축의 방향으로 −3 만큼 평행이동한 그래프다(빨간 점선). x축의 방향으로 3 만큼 평행이동하려면 x 대신 x − 3 을 넣어 ' + NB('y = (x − 3)<sup>2</sup>') + ' 으로 쓴다.' }
      ] },
    { id: 'set', n: '집합', s: '기준이 분명한 모임', ty: ['nset', 'subs'], chk: ['Z3.nset', 'Z3.subs'],
      gist: { f: Z3VENN(1), box: ['A ∩ B:  둘 다에 속하는 원소 (교집합)', 'A ∪ B:  적어도 한쪽에 속하는 원소 (합집합)', NB('n(A ∪ B) = n(A) + n(B) − n(A ∩ B)'), '원소가 n개인 집합의 부분집합은 ' + NB('2<sup>n</sup>') + ' 개다.'], t: ['n(A) 는 집합 A 의 원소의 개수다.'] },
      cards: [
        { k: 'hook', h: '집합과 원소',
          t0: ['1 부터 8 까지의 수 가운데 짝수만 모은다. 어떤 수가 들어가는지 누구에게 물어도 답이 같다.'],
          f: ['zballs', { it: [['y', '1'], ['b', '2'], ['y', '3'], ['b', '4'], ['y', '5'], ['b', '6'], ['y', '7'], ['b', '8']], cap: 'A = {2, 4, 6, 8}' }],
          t: ['이렇게 기준이 분명한 모임을 <b>집합</b>, 집합에 들어 있는 하나하나를 <b>원소</b>라고 한다. 집합은 원소를 { } 안에 늘어놓아 나타낸다.', '집합 A 의 원소의 개수를 ' + NB('n(A)') + ' 로 쓴다. 여기서는 ' + NB('n(A) = 4') + ' 이다. "큰 수의 모임" 은 기준이 사람마다 달라서 집합이 아니다.'] },
        { k: 'see', h: '겹치는 부분과 합친 부분',
          f: Z3VENN, ctl: { k: 'tabs', o: ['A ∩ B', 'A ∪ B', 'A − B', 'A<sup>C</sup>'], v: 0 },
          cap: 'U = {1, 2, 3, 4, 5, 6, 7},  A = {1, 2, 3, 4},  B = {3, 4, 5}',
          rows: [['A 에도 B 에도 속하는 원소 {3, 4}', '교집합 A ∩ B'], ['A 또는 B 에 속하는 원소 {1, 2, 3, 4, 5}', '합집합 A ∪ B'], ['A 에서 B 의 원소를 뺀 것 {1, 2}', '차집합 A − B'], ['전체집합 U 에서 A 가 아닌 것 {5, 6, 7}', 'A 의 여집합']],
          t: ['이런 그림을 벤 다이어그램이라고 한다. 원 안에 원소를 적어 두면 어느 부분이 무엇인지 한눈에 보인다.'] },
        { k: 'rule', h: '합집합의 원소의 개수',
          f: ['zvenn', { a: '1', ab: '4', b: '5', hl: 'ab' }],
          cap: '칸에 적은 수는 원소의 개수다. n(A) = 5, n(B) = 9',
          t: ['n(A) 와 n(B) 를 그냥 더하면 겹친 부분의 4개를 두 번 세게 된다. 그래서 한 번을 뺀다. 그림에서 세 칸을 더한 1 + 4 + 5 = 10 과 5 + 9 − 4 = 10 이 같다.'],
          box: [NB('n(A ∪ B) = n(A) + n(B) − n(A ∩ B)')],
          ex: ['n(A) = 5, n(B) = 9, n(A ∪ B) = 10 일 때 n(A ∩ B) 의 값', '10 = 5 + 9 − n(A ∩ B)', 'n(A ∩ B) = 14 − 10 = 4'] },
        { k: 'see', h: '부분집합',
          t0: ['집합 {1, 2, 3} 의 원소 가운데 일부만 골라 만든 집합을 <b>부분집합</b>이라고 한다. 하나도 고르지 않은 것(공집합 ∅)과 전부 고른 것도 부분집합이다.'],
          f: ['zgrid', { top: ['1', '2', '3'], left: ['∅', '{1}', '{2}', '{3}', '{1, 2}', '{1, 3}', '{2, 3}', '{1, 2, 3}'], tl: '', cw: 36, ch: 20, lw: 78, z: 12.5, cell: function (r, c) { return Z3SUB[r].indexOf(c) >= 0 ? String(c + 1) : ''; }, on: function (r, c) { return Z3SUB[r].indexOf(c) >= 0; } }],
          t: ['집합 A 의 모든 원소가 집합 B 에 속할 때 A 를 B 의 부분집합이라 하고 ' + NB('A \u2282 B') + ' 로 쓴다. {1, 2} \u2282 {1, 2, 3} 이다.', '원소마다 “넣는다, 뺀다” 의 2가지가 있다. 원소가 3개이므로 ' + NB('2 × 2 × 2 = 2<sup>3</sup> = 8') + ' 개다.'],
          box: ['원소가 n개인 집합의 부분집합의 개수는 ' + NB('2<sup>n</sup>')] },
        { k: 'walk', h: '조건이 붙은 부분집합', q: '집합 A = {1, 2, 3, 4} 의 부분집합 중에서 원소 1 을 반드시 포함하는 것의 개수는?',
          f: ['zrow', { rows: [{ it: ['1', '2', '3', '4'], box: 1, gap: 60, z: 17, c: 'r b b b', grp: [[0, 0, '꼭 넣는다', 'r'], [1, 3, '넣거나 빼거나 2가지씩', 'b']] }] }],
          steps: [['1 은 넣는 1가지', '1 은 반드시 포함하므로 고를 것이 없다.'], ['2, 3, 4 는 2가지씩', '남은 원소 3개는 저마다 넣을 수도 뺄 수도 있다.'], ['2<sup>3</sup> = 8', '2 × 2 × 2 = 8']], a: '8',
          ask: ['원소 1 을 포함하지 않는 부분집합은 몇 개일까?', '1 은 빼는 1가지, 나머지 3개는 2가지씩이므로 마찬가지로 8개다. 둘을 더하면 전체 부분집합의 개수 2<sup>4</sup> = 16 이 된다.'] },
        { k: 'trap', h: '겹친 부분을 두 번 세기',
          f: ['zvenn', { a: '3', ab: '2', b: '4', hl: 'ab' }],
          cap: 'n(A) = 5, n(B) = 6, n(A ∩ B) = 2',
          bad: 'n(A) = 5, n(B) = 6 이니까 n(A ∪ B) = 5 + 6 = 11 이다.', good: '겹친 부분의 2개가 A 에서도 B 에서도 세어졌다. 한 번을 빼서 ' + NB('n(A ∪ B) = 5 + 6 − 2 = 9') + ' 이다. 그림의 세 칸을 더해도 3 + 2 + 4 = 9 다. 그냥 더해도 되는 것은 겹친 부분이 없을 때뿐이다.' }
      ] },
    { id: 'func', n: '함수, 합성함수, 역함수', s: '넣으면 하나가 나오는 기계', ty: ['comp', 'inv'], chk: ['Z3.comp', 'Z3.inv'],
      gist: { f: ['zmap', { cols: [{ n: 'X', it: ['1', '2', '3'] }, { n: 'Y', it: ['2', '3', '4'] }, { n: 'Z', it: ['4', '9', '16'] }], ar: [[0, 0, 0], [0, 1, 1, 'r'], [0, 2, 2], [1, 0, 0], [1, 1, 1, 'r'], [1, 2, 2]], fn: ['f', 'g'] }], box: ['<b>함수</b>: X 의 원소 하나에 Y 의 원소가 꼭 하나씩 짝지어진다.', '<b>합성함수</b> ' + NB('g(f(x))') + ':  f 에 먼저 넣고, 나온 값을 g 에 넣는다.', '<b>역함수</b>:  ' + NB(FI + '(k) = a') + '  ⇔  ' + NB('f(a) = k')], t: ['y = f(x) 의 그래프와 y = ' + FI + '(x) 의 그래프는 직선 y = x 에 대하여 대칭이다.'] },
      cards: [
        { k: 'hook', h: '함수는 자판기다',
          t0: ['자판기에서 단추 하나를 누르면 음료가 꼭 하나 나온다. 수를 넣으면 2배 하고 1 을 더해 내보내는 기계 f 를 생각하자.'],
          f: Z3FN(0),
          t: ['1 을 넣으면 3, 2 를 넣으면 5, 3 을 넣으면 7 이 나온다. 이것을 ' + NB('f(1) = 3') + ', ' + NB('f(2) = 5') + ', ' + NB('f(3) = 7') + ' 로 쓰고, 식으로는 ' + NB('f(x) = 2x + 1') + ' 이라 한다.', '넣는 쪽 집합 X 를 <b>정의역</b>, 나오는 값을 <b>함숫값</b>, 함숫값을 모두 모은 집합을 <b>치역</b>이라고 한다.'] },
        { k: 'see', h: '함수인 것과 아닌 것',
          f: Z3FN, ctl: { k: 'tabs', o: ['함수다', '짝이 없는 원소', '짝이 둘인 원소'], v: 0 },
          t: ['X 의 원소 <b>하나하나</b>에 Y 의 원소가 <b>꼭 하나씩</b> 짝지어질 때만 함수다.', '단추를 눌렀는데 아무것도 안 나오거나(짝이 없다), 한 번 눌렀는데 두 개가 나오면(짝이 둘) 함수가 아니다. 서로 다른 단추에서 같은 음료가 나오는 것은 괜찮다.'] },
        { k: 'see', h: '기계 두 대를 잇기',
          f: ['zmap', { cols: [{ n: 'X', it: ['1', '2', '3'] }, { n: 'Y', it: ['2', '3', '4'] }, { n: 'Z', it: ['4', '9', '16'] }], ar: [[0, 0, 0], [0, 1, 1, 'r'], [0, 2, 2], [1, 0, 0], [1, 1, 1, 'r'], [1, 2, 2]], fn: ['f', 'g'] }],
          cap: 'f(x) = x + 1,  g(x) = ' + X2,
          t: ['f 에서 나온 값을 곧바로 g 에 넣는다. 2 를 f 에 넣으면 3, 그 3 을 g 에 넣으면 9 다. 이것을 ' + NB('g(f(2)) = g(3) = 9') + ' 로 쓴다.', '두 함수를 이어 붙여 만든 새 함수를 <b>합성함수</b>라고 한다. ' + NB('g(f(x))') + ' 는 <b>안쪽의 f 를 먼저</b> 계산한다.'] },
        { k: 'walk', h: '합성함수의 값', q: '두 함수 f(x) = 2x + 4, g(x) = ' + X2 + ' + 3 에 대하여 f(g(−2)) 의 값은?',
          f: ['zrow', { rows: [{ it: ['−2', '→', '7', '→', '18'], box: 1, gap: 54, z: 17, c: 'y k b k r', grp: [[1, 1, 'g 에 넣기', 'b'], [3, 3, 'f 에 넣기', 'r']] }] }],
          steps: [['g(−2) = (−2)<sup>2</sup> + 3 = 7', '안쪽부터 계산한다. −2 를 g 에 넣는다.'], ['f(7) = 2 × 7 + 4', '나온 값 7 을 f 에 넣는다.'], ['= 18', '14 + 4 = 18']], a: '18',
          ask: ['순서를 바꾼 g(f(−2)) 의 값은?', 'f(−2) = 0 이고 g(0) = 3 이다. 18 과 다르다. 합성함수는 순서를 바꾸면 값이 달라진다.'] },
        { k: 'see', h: '화살표를 거꾸로',
          f: Z3INV, ctl: { k: 'tabs', o: ['f', 'f 의 역함수'], v: 0 },
          t: ['f 가 1 을 3 으로, 2 를 5 로 보낸다면, 거꾸로 3 을 1 로, 5 를 2 로 돌려보내는 함수를 f 의 <b>역함수</b>라 하고 ' + NB(FI) + ' 로 쓴다. ' + NB(FI + '(5) = 2') + ' 이다.', '거꾸로 갈 수 있으려면 서로 다른 원소가 같은 값으로 가지 않아야 하고, Y 에 남는 원소도 없어야 한다. 이런 함수를 일대일대응이라고 한다.'],
          box: [NB(FI + '(k) = a') + '  ⇔  ' + NB('f(a) = k')] },
        { k: 'see', h: '역함수의 그래프',
          f: ['zplane', { x: [-3, 6], y: [-3, 5], eq: 1, grid: 1, xt: [], yt: [], fs: [{ f: function (x) { return x; }, c: 'g', d: 1, w: 1.4 }, { f: function (x) { return 2 * x - 2; }, c: 'b', w: 2.2 }, { f: function (x) { return (x + 2) / 2; }, c: 'r', w: 2.2 }], sg: [[3, 4, 4, 3, 'y', 1, 1.4]], ps: [[3, 4, '(3, 4)', 'w', 'b'], [4, 3, '(4, 3)', 's', 'r']], tx: [[-2.9, -1.6, 'y = x', { c: 'g', a: 's' }]] }],
          cap: '파란 선 y = f(x) = 2x − 2, 빨간 선 y = ' + FI + '(x)',
          t: ['f 가 3 을 4 로 보내므로 f 의 그래프는 점 (3, 4) 를 지난다. 역함수는 4 를 3 으로 돌려보내므로 점 (4, 3) 을 지난다. x좌표와 y좌표가 서로 바뀐다.', '그래서 두 그래프는 직선 y = x 에 대하여 대칭이다.'] },
        { k: 'walk', h: '역함수의 값', q: '함수 f(x) = −3x − 4 에 대하여 ' + FI + '(−13) 의 값은?',
          f: ['zmap', { cols: [{ n: 'X', it: ['k'] }, { n: 'Y', it: ['−13'] }], ar: [[0, 0, 0, 'b']], fn: ['f'] }],
          steps: [['f(k) = −13', FI + '(−13) = k 라 하면, f 가 k 를 −13 으로 보낸다는 뜻이다.'], ['−3k − 4 = −13', 'f(k) 를 식으로 쓴다.'], ['k = 3', '−3k = −9 이므로 k = 3 이다.']], a: '3',
          ask: ['역함수의 식을 구하지 않아도 되는 까닭은?', '값 하나만 필요할 때는 "f 에 무엇을 넣어야 −13 이 나오는가" 만 풀면 된다. 식 전체를 뒤집는 것보다 빠르다.'] },
        { k: 'trap', h: '합성의 순서',
          f: ['zgrid', { top: ['먼저', '나중', '값'], left: ['g(f(2))', 'f(g(2))'], tl: '', cw: 62, ch: 26, lw: 70, z: 13, cell: function (r, c) { return [['2 → 3', '3 → 9', '9'], ['2 → 4', '4 → 5', '5']][r][c]; }, on: function (r, c) { return c === 2; } }],
          cap: 'f(x) = x + 1,  g(x) = ' + X2,
          bad: 'g(f(2)) 는 앞에 적힌 g 부터 계산한다. g(2) = 4, f(4) = 5 이므로 5 다.', good: '괄호의 <b>안쪽</b>이 먼저다. g(f(2)) 는 f(2) = 3 을 구한 다음 g(3) = 9 다. 앞에 적힌 함수가 나중에 일한다.' }
      ] },
    { id: 'rat', n: '유리함수와 무리함수', s: '닿지 않는 선, 한쪽으로만 뻗는 곡선', ty: ['asym', 'irr'], chk: ['Z3.asym', 'Z3.irr'],
      gist: { f: Z3ASY(2), box: [NB('y = ' + fr('k', 'x − p') + ' + q') + ' 의 그래프의 점근선은 두 직선 ' + NB('x = p') + ', ' + NB('y = q'), NB('y = ' + rt('x − p') + ' + q') + ' 의 그래프는 점 (p, q) 에서 시작한다. 정의역은 ' + NB('x ≥ p') + ', 치역은 ' + NB('y ≥ q')], t: ['분모는 0 이 될 수 없고, 근호 안은 음수가 될 수 없다.'] },
      cards: [
        { k: 'hook', h: '나누는 사람이 늘어나면',
          t0: ['피자 1판을 x명이 똑같이 나누면 한 사람 몫은 ' + fr('1', 'x') + ' 판이다. 사람이 늘수록 몫은 줄어들지만, 아무리 늘어도 0 이 되지는 않는다.'],
          f: Z3RAT(0),
          cap: 'y = ' + fr('1', 'x') + ' 의 그래프',
          t: ['x 가 커질수록 그래프는 x축에 한없이 가까워지지만 닿지 않는다. x 가 0 에 가까워지면 y 가 한없이 커져 y축에 가까워진다. 0 으로는 나눌 수 없으므로 x = 0 인 점은 없다.', '이렇게 그래프가 한없이 가까워지는 직선을 <b>점근선</b>이라고 한다. ' + NB('y = ' + fr('1', 'x')) + ' 의 점근선은 x축과 y축이다. 분모에 x 가 있는 이런 함수를 <b>유리함수</b>라고 한다.'] },
        { k: 'see', h: '분자의 수가 하는 일',
          f: Z3RAT, ctl: { k: 'tabs', o: ['y = ' + fr('1', 'x'), 'y = ' + fr('2', 'x'), 'y = −' + fr('1', 'x')], v: 0 },
          t: [NB('y = ' + fr('k', 'x')) + ' 에서 k 가 커지면 그래프가 원점에서 멀어진다. x = 1 일 때의 높이가 바로 k 다.', 'k 가 음수이면 그래프가 왼쪽 위와 오른쪽 아래로 옮겨 간다. 어느 경우든 점근선은 x축과 y축이다.'] },
        { k: 'rule', h: '점근선이 옮겨 간다',
          f: Z3ASY, ctl: { k: 'step', min: 0, max: 2, v: 0, lab: function (v) { return ['처음', '오른쪽으로 3', '아래로 2 더'][v]; } },
          cap: 'y = ' + fr('2', 'x') + '  →  y = ' + fr('2', 'x − 3') + '  →  y = ' + fr('2', 'x − 3') + ' − 2',
          t: ['그래프를 평행이동하면 점근선도 함께 평행이동된다. x축의 방향으로 3 만큼 평행이동하면 세로 점근선이 y축에서 직선 x = 3 으로, y축의 방향으로 −2 만큼 평행이동하면 가로 점근선이 x축에서 직선 y = −2 로 간다.'],
          box: [NB('y = ' + fr('k', 'x − p') + ' + q') + ' 의 그래프의 점근선은', '두 직선 ' + NB('x = p') + ' 와 ' + NB('y = q')] },
        { k: 'walk', h: '점근선 찾기', q: '함수 y = ' + fr('4', 'x − 3') + ' + 3 의 그래프의 두 점근선의 방정식은?',
          f: ['zplane', { x: [-3, 9], y: [-3, 9], h: 224, grid: 1, xt: [], yt: [], fs: [{ f: function (x) { return Math.abs(x - 3) < .04 ? NaN : 4 / (x - 3) + 3; }, c: 'b', w: 2.2 }], sg: [[3, -3, 3, 9, 'r', 1, 1.6], [-3, 3, 9, 3, 'r', 1, 1.6]], tx: [[3, 8.3, 'x = 3', { c: 'r', a: 'e', dx: -6 }], [8.9, 3, 'y = 3', { c: 'r', a: 'e', dy: 15 }]] }],
          steps: [['x = 3', '분모 x − 3 이 0 이 되는 x 의 값이다. 이 값은 넣을 수 없으므로 그래프가 이 직선에 닿지 못한다.'], ['y = 3', '분수에 더한 수다. 분수 부분은 0 이 될 수 없으므로 y 는 3 이 될 수 없다.']], a: 'x = 3, y = 3',
          ask: ['y = ' + fr('4', 'x + 1') + ' + 3 이라면 세로 점근선은?', '분모 x + 1 이 0 이 되는 값은 −1 이므로 직선 x = −1 이다. 식에 보이는 부호와 반대다.'] },
        { k: 'hook', h: '넓이에서 한 변으로',
          t0: ['넓이가 x 인 정사각형의 한 변의 길이는 ' + rt('x') + ' 다. 넓이가 1, 4, 9 로 커질 때 한 변은 1, 2, 3 으로 천천히 커진다.'],
          f: ['zplane', { x: [-1, 10], y: [-1, 4], h: 184, grid: 1, xt: [1, 4, 9], yt: [1, 2, 3], fs: [{ f: function (x) { return x < 0 ? NaN : Math.sqrt(x); }, c: 'b', w: 2.2 }], ps: [[1, 1, '', 'n', 'r'], [4, 2, '(4, 2)', 'se', 'r'], [9, 3, '(9, 3)', 'nw', 'r']] }],
          cap: 'y = ' + rt('x') + ' 의 그래프',
          t: ['근호 안에 x 가 있는 이런 함수를 <b>무리함수</b>라고 한다. 그래프는 원점에서 시작해 오른쪽 위로 뻗고, 갈수록 완만해진다.', '근호 안은 음수가 될 수 없으므로 x 는 0 이상이어야 한다. 그래서 그래프가 y축의 왼쪽에는 없다. 정의역은 ' + NB('x ≥ 0') + ' 이다.'] },
        { k: 'rule', h: '시작하는 점',
          f: Z3IRR, ctl: { k: 'tabs', o: ['y = ' + rt('x'), 'y = ' + rt('x − 1'), 'y = ' + rt('x − 1') + ' − 2'], v: 0 },
          box: [NB('y = ' + rt('x − p') + ' + q') + ' 의 그래프는 점 (p, q) 에서 시작한다.', '정의역  ' + NB('x ≥ p') + ',   치역  ' + NB('y ≥ q')],
          t: ['y = ' + rt('x') + ' 의 그래프를 x축의 방향으로 1 만큼, y축의 방향으로 −2 만큼 평행이동한 것이다. 시작하는 점이 (0, 0) 에서 (1, −2) 로 옮겨 간다.', '정의역은 근호 안이 0 이상인 범위다. x − 1 ≥ 0 에서 x ≥ 1 이다.'] },
        { k: 'see', h: '뻗는 방향',
          f: Z3DIR, ctl: { k: 'tabs', o: ['y = ' + rt('x'), 'y = −' + rt('x'), 'y = ' + rt('−x'), 'y = −' + rt('−x')], v: 0 },
          t: ['근호 앞에 − 가 붙으면 y 의 부호가 바뀌어 그래프가 <b>아래</b>로 뻗는다(x축 대칭).', '근호 안의 x 앞에 − 가 붙으면 x 가 0 이하일 때만 값이 있어 그래프가 <b>왼쪽</b>으로 뻗는다(y축 대칭).'] },
        { k: 'trap', h: '무리함수의 정의역',
          f: ['znum', { min: -2, max: 6, seg: [[1, 9, 'b', 0, 0, 'x ≥ 1']] }],
          bad: 'y = ' + rt('x − 1') + ' − 2 는 근호가 있으니까 정의역이 x ≥ 0 이다.', good: '0 이상이어야 하는 것은 x 가 아니라 <b>근호 안의 식 전체</b>다. ' + NB('x − 1 ≥ 0') + ' 이므로 정의역은 ' + NB('x ≥ 1') + ' 이다. x = 0 을 넣으면 근호 안이 −1 이 되어 값이 없다.' }
      ] }
  ];
  // ════════ Z3 공통수학2: 교과 내용 전부(2026-12-30 민우 “공통수학1, 2는 모든 교과 내용이 들어가 있어야해.”) ════════
  var Z3N = {};
  var NOT = '~';
  var Z3DV = function (v) { return ['znum', { min: 0, max: 8, pts: [[1, 'b', 'A'], [7, 'r', 'B']].concat(v === 2 ? [[3, 'y', '']] : []).concat([[5, 'g', 'P']]), dist: v === 1 ? [] : [[1, 5, 'b', '2칸'], [5, 7, 'r', '1칸']] }]; };
  var Z3PD = function (v) { return ['zplane', { x: [-1, 9], y: [-1, 8], eq: 1, grid: 1, xt: [1, 4], yt: [3, 7], fs: [{ f: function (x) { return .75 * x; }, c: 'b', w: 2.2 }], sg: (v ? [] : [[1, 7, 0, 0, 'y', 1, 1.3], [1, 7, 8, 6, 'y', 1, 1.3]]).concat([[1, 7, 4, 3, 'r', 0, 2.6], [4.32, 3.24, 4.08, 3.56, 'k', 0, 1.1], [3.76, 3.32, 4.08, 3.56, 'k', 0, 1.1]]), ps: [[1, 7, 'P', 'ne', 'r'], [4, 3, 'H', 'se', 'b']], tx: [[2.5, 5, '5', { c: 'r', dx: 12, dy: 2, b: 1 }]] }]; };
  var Z3CT = function (v) { var k = v + 1, h = Math.sqrt(3); return ['zplane', { x: [-4, 4], y: [-3, 4], eq: 1, grid: 1, xt: [], yt: [], circ: [[0, 0, 2, 'b']], fs: [{ f: function () { return k; }, c: 'r', w: 2.2 }], sg: [[0, 0, 0, k, 'g', 0, 2.6], [0, 0, 1.414, -1.414, 'b', 1, 1.4]], ps: v === 0 ? [[-h, 1, '', 'n', 'r'], [h, 1, '', 'n', 'r']] : v === 1 ? [[0, 2, '', 'n', 'r']] : [], tx: [[0, k / 2, 'd = ' + k, { c: 'g', dx: -24, dy: 4, b: 1 }], [.7, -.7, 'r = 2', { c: 'b', dx: 22, dy: 2, b: 1 }], [3.9, k, 'y = ' + k, { c: 'r', a: 'e', dy: -7 }]] }]; };
  var Z3TQ = function (v) { return ['zballs', v ? { it: [['y', '1'], ['y', '2'], ['y', '3'], ['y', '4'], ['b', '5']], hl: [4], cap: 'x = 5 가 x ≥ 5 를 만족시킨다' } : { it: [['r', '1'], ['b', '2'], ['b', '3'], ['b', '4'], ['b', '5']], hl: [0], cap: 'x = 1 은 x ≥ 2 를 만족시키지 않는다' }]; };
  var Z3AM = function (v) { var a = [7, 6, 4][v], b = [1, 2, 4][v]; return ['zarea', { cols: [[String(a), a * 22]], rows: [[String(b), b * 22]], cells: [[String(a * b)]], fc: [['a']], tot: '가로 + 세로 = 8,  넓이 ' + a * b }]; };
  var Z3DM = function (v) { return ['zvenn', { U: 'U', a: '1|2', ab: '3|4', b: '5', out: '6, 7', hl: v ? 'a b out' : 'out' }]; };
  var Z3FT = function (v) { return ['zmap', [{ cols: [{ n: 'X', it: ['1', '2', '3'] }, { n: 'Y', it: ['4', '5', '6', '7'] }], ar: [[0, 0, 0], [0, 1, 1], [0, 2, 2]], fn: ['f'] }, { cols: [{ n: 'X', it: ['1', '2', '3'] }, { n: 'Y', it: ['4', '5', '6'] }], ar: [[0, 0, 0], [0, 1, 1], [0, 2, 2]], fn: ['f'] }, { cols: [{ n: 'X', it: ['1', '2', '3'] }, { n: 'X', it: ['1', '2', '3'] }], ar: [[0, 0, 0], [0, 1, 1], [0, 2, 2]], fn: ['f'] }, { cols: [{ n: 'X', it: ['1', '2', '3'] }, { n: 'Y', it: ['4', '5', '6'] }], ar: [[0, 0, 1, 'r'], [0, 1, 1, 'r'], [0, 2, 1, 'r']], fn: ['f'] }][v]]; };

  Z3N.divp = { id: 'divp', n: '선분의 내분', s: '선분을 정해진 비로 나누는 점', ty: ['divp', 'cent'], chk: ['Z3.divp', 'Z3.cent'],
    gist: { f: Z3DV(0), box: ['두 점 ' + TN('A(x_1), <i>B</i>(x_2)') + ' 를 이은 선분 ' + IT('AB') + ' 를 m : n 으로 내분하는 점: ' + NB(fr(T('mx_2 + nx_1'), 'm + n')), '좌표평면에서는 x좌표, y좌표에 같은 식을 따로 쓴다.', '중점: ' + NB(fr(T('x_1 + x_2'), '2')), '무게중심: 세 꼭짓점의 좌표의 평균'], t: ['m 은 B 의 좌표에, n 은 A 의 좌표에 곱한다.'] },
    cards: [
      { k: 'hook', h: '2 : 1 로 나누는 곳',
        t0: ['집 A 에서 학교 B 까지 곧은 길이 있다. 이 길을 집 쪽에서부터 2 : 1 로 나누는 곳에 편의점 P 가 있다. 수직선에서 집이 1, 학교가 7 이라면 편의점은 어디일까?'],
        f: Z3DV(0),
        t: ['전체 길이 6 을 3칸으로 똑같이 나누면 한 칸이 2 다. 집에서 2칸을 가면 ' + NB('1 + 2 × 2 = 5') + ' 다.', '선분 ' + IT('AB') + ' 위의 점 P 에 대하여 ' + NB(IT('AP') + ' : ' + IT('PB') + ' = m : n') + ' 일 때, 점 P 는 선분 ' + IT('AB') + ' 를 m : n 으로 <b>내분</b>한다고 하고 P 를 <b>내분점</b>이라고 한다.'] },
      { k: 'rule', h: '수직선 위의 내분점',
        f: Z3DV(1),
        cap: 'A(1), <i>B</i>(7) 을 2 : 1 로 내분하는 점 <i>P</i>(5)',
        box: ['두 점 ' + TN('A(x_1), <i>B</i>(x_2)') + ' 를 이은 선분 ' + IT('AB') + ' 를 ' + NB('m : n') + ' (m &gt; 0, n &gt; 0) 으로 내분하는 점 P 의 좌표', NB(fr(T('mx_2 + nx_1'), 'm + n')), '중점(1 : 1 로 내분하는 점)의 좌표: ' + NB(fr(T('x_1 + x_2'), '2'))],
        ex: ['A(1), <i>B</i>(7) 을 2 : 1 로 내분하는 점', NB(fr('2 × 7 + 1 × 1', '2 + 1') + ' = ' + fr('15', '3') + ' = 5')],
        t: ['비의 앞의 수 m 은 <b>뒤의 점 B</b> 의 좌표에, 뒤의 수 n 은 <b>앞의 점 A</b> 의 좌표에 곱한다. 엇갈려 곱한다고 기억한다.'] },
      { k: 'see', h: '좌표평면에서도 똑같이',
        f: ['zplane', { x: [-1, 8.5], y: [-1, 5.5], eq: 1, grid: 1, xt: [1, 5, 7], yt: [1, 3, 4], sg: [[1, 1, 7, 4, 'b', 0, 2.4], [5, 0, 5, 3, 'y', 1, 1.3], [0, 3, 5, 3, 'y', 1, 1.3]], ps: [[1, 1, 'A', 'nw', 'b'], [7, 4, 'B', 'n', 'r'], [5, 3, 'P', 'nw', 'g']] }],
        cap: 'A(1, 1), <i>B</i>(7, 4) 를 2 : 1 로 내분하는 점 <i>P</i>(5, 3)',
        t: ['x좌표는 x좌표끼리, y좌표는 y좌표끼리 수직선에서 하던 계산을 따로 한다.', 'x좌표: ' + NB(fr('2 × 7 + 1 × 1', '2 + 1') + ' = 5'), 'y좌표: ' + NB(fr('2 × 4 + 1 × 1', '2 + 1') + ' = 3')],
        box: ['두 점 ' + TN('A(x_1, y_1), <i>B</i>(x_2, y_2)') + ' 를 이은 선분 ' + IT('AB') + ' 를 m : n 으로 내분하는 점', NB('(' + fr(T('mx_2 + nx_1'), 'm + n') + ', ' + fr(T('my_2 + ny_1'), 'm + n') + ')')] },
      { k: 'walk', h: '내분점 구하기', q: '두 점 A(−2, 5), <i>B</i>(4, −1) 에 대하여 선분 ' + IT('AB') + ' 를 1 : 2 로 내분하는 점 P 의 좌표는?',
        f: ['zplane', { x: [-4, 6], y: [-2.5, 6.5], eq: 1, grid: 1, xt: [-2, 4], yt: [3, 5], sg: [[-2, 5, 4, -1, 'b', 0, 2.4]], ps: [[-2, 5, 'A', 'ne', 'b'], [4, -1, 'B', 'ne', 'r'], [0, 3, 'P', 'ne', 'g']] }],
        steps: [[NB('x = ' + fr('1 × 4 + 2 × (−2)', '1 + 2')), '1 은 B 의 x좌표 4 에, 2 는 A 의 x좌표 −2 에 곱한다.'], [NB('x = ' + fr('0', '3') + ' = 0'), '4 − 4 = 0 이다.'], [NB('y = ' + fr('1 × (−1) + 2 × 5', '1 + 2') + ' = 3'), 'y좌표도 같은 방법으로 구한다. −1 + 10 = 9, 9 ÷ 3 = 3 이다.']], a: '<i>P</i>(0, 3)',
        ask: ['선분 ' + IT('AB') + ' 의 중점의 좌표는?', '두 좌표의 평균이다. x좌표는 ' + NB(fr('−2 + 4', '2') + ' = 1') + ', y좌표는 ' + NB(fr('5 + (−1)', '2') + ' = 2') + ' 이므로 (1, 2) 다.'] },
      { k: 'rule', h: '삼각형의 무게중심',
        f: ['zplane', { x: [-1.5, 9.5], y: [-.8, 8], eq: 1, grid: 1, xt: [], yt: [], sg: [[1, 7, 0, 1, 'b', 0, 2.2], [0, 1, 8, 1, 'b', 0, 2.2], [8, 1, 1, 7, 'b', 0, 2.2], [1, 7, 4, 1, 'r', 1, 1.6]], ps: [[1, 7, 'A', 'ne', 'b'], [0, 1, 'B', 'sw', 'b'], [8, 1, 'C', 'se', 'b'], [4, 1, 'M', 's', 'k'], [3, 3, 'G', 'e', 'r']] }],
        cap: 'A(1, 7), <i>B</i>(0, 1), C(8, 1), 변 ' + IT('BC') + ' 의 중점 M(4, 1), 무게중심 G(3, 3)',
        t: ['삼각형의 꼭짓점과 마주 보는 변의 중점을 이은 선분이 중선이다. <b>무게중심</b> G 는 중선을 꼭짓점 쪽에서부터 2 : 1 로 내분하는 점이다.', '선분 ' + IT('AM') + ' 을 2 : 1 로 내분하면 ' + NB('(' + fr('2 × 4 + 1 × 1', '3') + ', ' + fr('2 × 1 + 1 × 7', '3') + ') = (3, 3)') + ' 이다. 세 꼭짓점의 좌표를 더해 3 으로 나눈 것과 같다.'],
        box: ['세 점 ' + TN('A(x_1, y_1), <i>B</i>(x_2, y_2), C(x_3, y_3)') + ' 을 꼭짓점으로 하는 삼각형의 무게중심', NB('(' + fr(T('x_1 + x_2 + x_3'), '3') + ', ' + fr(T('y_1 + y_2 + y_3'), '3') + ')')] },
      { k: 'trap', h: '어느 쪽 좌표에 곱할까',
        f: Z3DV(2),
        cap: '노란 점이 3, 초록 점 P 가 5',
        bad: 'A(1), <i>B</i>(7) 을 2 : 1 로 내분하는 점은 ' + NB(fr('2 × 1 + 1 × 7', '2 + 1') + ' = 3') + ' 이다.', good: '2 : 1 로 내분하면 A 에서 더 멀고 B 에 더 가까운 점이어야 한다. 3 은 A 쪽에 가깝다. 비의 앞의 수 2 는 B 의 좌표 7 에 곱한다. ' + NB(fr('2 × 7 + 1 × 1', '2 + 1') + ' = 5') + ' 가 맞다.' }
    ] };

  Z3N.pdist = { id: 'pdist', n: '점과 직선 사이의 거리', s: '직선까지 가는 가장 짧은 길', ty: ['pld'], chk: ['Z3.pld'],
    gist: { f: Z3PD(1), box: ['점 ' + TN('(x_1, y_1)') + ' 과 직선 ' + NB('ax + by + c = 0') + ' 사이의 거리', NB(fr(T('|ax_1 + by_1 + c|'), rt(T('a^2 + b^2'))))], t: ['직선의 식은 반드시 ' + NB('ax + by + c = 0') + ' 꼴로 고친 다음에 쓴다.'] },
    cards: [
      { k: 'hook', h: '가장 가까운 길',
        t0: ['점 P 에서 곧은 강가(직선)까지 가장 빨리 가려면 어느 쪽으로 걸어야 할까? 비스듬히 가는 길(노란 점선)은 모두 더 길다.'],
        f: Z3PD(0),
        cap: '<i>P</i>(1, 7), 직선 3x − 4y = 0, 수선의 발 H(4, 3)',
        t: ['직선에 <b>수직</b>으로 가는 길이 가장 짧다. 점 P 에서 직선에 내린 수선의 발을 H 라 할 때, 선분 ' + IT('PH') + ' 의 길이를 <b>점과 직선 사이의 거리</b>라고 한다.', '여기서는 <i>P</i>(1, 7), H(4, 3) 이므로 ' + NB(IT('PH') + ' = ' + rt(T('3^2 + 4^2')) + ' = 5') + ' 다.'] },
      { k: 'rule', h: '점과 직선 사이의 거리',
        f: Z3PD(1),
        cap: '<i>P</i>(1, 7) 과 직선 3x − 4y = 0 사이의 거리는 5',
        t: ['수선의 발을 구하지 않아도 식 하나로 거리가 나온다.'],
        box: ['점 ' + TN('(x_1, y_1)') + ' 과 직선 ' + NB('ax + by + c = 0') + ' 사이의 거리', NB(fr(T('|ax_1 + by_1 + c|'), rt(T('a^2 + b^2')))), '원점과 직선 사이의 거리: ' + NB(fr('|c|', rt(T('a^2 + b^2'))))],
        ex: ['점 (1, 7) 과 직선 3x − 4y = 0 사이의 거리', NB(fr('|3 × 1 − 4 × 7|', rt(T('3^2 + (−4)^2'))) + ' = ' + fr('|−25|', rt('25')) + ' = ' + fr('25', '5') + ' = 5')],
        rows: [['분자', '직선의 식의 좌변에 점의 좌표를 넣은 값의 절댓값'], ['분모', 'x 의 계수와 y 의 계수를 각각 제곱해서 더한 수의 양의 제곱근']], rh: ['자리', '넣는 것'] },
      { k: 'walk', h: '평행한 두 직선 사이의 거리', q: '평행한 두 직선 3x + 4y − 2 = 0, 3x + 4y + 8 = 0 사이의 거리는?',
        f: ['zplane', { x: [-5, 5], y: [-5, 4], eq: 1, grid: 1, xt: [], yt: [], fs: [{ f: function (x) { return (2 - 3 * x) / 4; }, c: 'b', w: 2.2 }, { f: function (x) { return (-8 - 3 * x) / 4; }, c: 'g', w: 2.2 }], sg: [[2, -1, .8, -2.6, 'r', 0, 2.6]], ps: [[2, -1, '(2, −1)', 'ne', 'r'], [.8, -2.6, '', 'n', 'r']], tx: [[-3.3, 3.55, '3x + 4y − 2 = 0', { c: 'b', a: 's' }], [-4.8, -2.3, '3x + 4y + 8 = 0', { c: 'g', a: 's' }]] }],
        steps: [['점 (2, −1)', '한 직선 위의 점을 아무거나 하나 잡는다. ' + NB('3x + 4y − 2 = 0') + ' 에 x = 2 를 넣으면 y = −1 이다.'], [NB(fr('|3 × 2 + 4 × (−1) + 8|', rt(T('3^2 + 4^2')))), '이 점과 다른 직선 ' + NB('3x + 4y + 8 = 0') + ' 사이의 거리를 구한다.'], [NB('= ' + fr('10', '5') + ' = 2'), '분자는 6 − 4 + 8 = 10, 분모는 ' + rt('25') + ' = 5 다.']], a: '2',
        ask: ['다른 점 (−2, 2) 를 잡아도 같은 답이 나올까?', '(−2, 2) 도 첫째 직선 위의 점이다. ' + NB(fr('|−6 + 8 + 8|', '5') + ' = 2') + ' 로 같다. 평행한 두 직선은 어디에서 재도 사이의 거리가 같다.'] },
      { k: 'trap', h: '식의 꼴부터 고친다',
        f: ['zgrid', { top: ['a', 'b', 'c'], left: ['y = 2x + 5', '2x − y + 5 = 0'], tl: '', cw: 44, ch: 26, lw: 118, z: 13, cell: function (r, c) { return [['?', '?', '?'], ['2', '−1', '5']][r][c]; }, on: function (r) { return r === 1; } }],
        bad: '원점과 직선 y = 2x + 5 사이의 거리는 a = 2, b = 5 를 넣어 구한다.', good: '공식은 ' + NB('ax + by + c = 0') + ' 꼴일 때만 쓴다. ' + NB('y = 2x + 5') + ' 를 ' + NB('2x − y + 5 = 0') + ' 으로 고치면 a = 2, b = −1, c = 5 다. 거리는 ' + NB(fr('|5|', rt(T('2^2 + (−1)^2'))) + ' = ' + fr('5', rt('5')) + ' = ' + rt('5')) + ' 다.' }
    ] };

  Z3N.ctan = { id: 'ctan', n: '원과 직선', s: '만나거나, 스치거나, 떨어져 있거나', ty: ['ctl', 'tanl', 'chord'], chk: ['Z3.ctl', 'Z3.tanl', 'Z3.chord'],
    gist: { f: Z3CT(1), box: ['원의 중심과 직선 사이의 거리 d, 반지름의 길이 r', 'd &lt; r : 서로 다른 두 점에서 만난다<br>d = r : 한 점에서 만난다 (접한다)<br>d &gt; r : 만나지 않는다', '원 ' + TN('x^2 + y^2 = r^2') + ' 위의 점 ' + TN('(x_1, y_1)') + ' 에서의 접선: ' + TN('x_1x + y_1y = r^2')], t: ['원과 직선의 식을 연립한 이차방정식의 판별식으로도 알 수 있다.'] },
    cards: [
      { k: 'see', h: '원과 직선의 위치 관계',
        f: Z3CT, ctl: { k: 'tabs', o: ['y = 1', 'y = 2', 'y = 3'], v: 0 },
        cap: '원 ' + T('x^2 + y^2 = 4') + ' 와 직선. 아래에서 직선을 고른다.',
        rows: [['d &lt; r', '서로 다른 두 점에서 만난다'], ['d = r', '한 점에서 만난다 (접한다)'], ['d &gt; r', '만나지 않는다']], rh: ['d 와 r', '원과 직선'],
        t: function (v) { return ['원의 중심과 직선 사이의 거리를 d, 반지름의 길이를 r 라 하자. 이 원은 r = 2 다.', ['직선 y = 1 은 d = 1 이다. d &lt; r 이므로 서로 다른 두 점에서 만난다.', '직선 y = 2 는 d = 2 다. d = r 이므로 한 점에서 만난다. 이때 직선이 원에 <b>접한다</b>고 하고, 이 직선을 <b>접선</b>, 만나는 점을 <b>접점</b>이라고 한다.', '직선 y = 3 은 d = 3 이다. d &gt; r 이므로 만나지 않는다.'][v]]; } },
      { k: 'rule', h: '판별식으로도 알 수 있다',
        t0: ['원 ' + TN('x^2 + y^2 = 2') + ' 와 직선 ' + NB('y = x + k') + ' 가 만나는 점은 두 식을 연립해서 구한다. y 자리에 x + k 를 넣는다.'],
        f: ['zplane', { x: [-4, 4], y: [-3.5, 3.5], eq: 1, grid: 1, xt: [], yt: [], circ: [[0, 0, 1.4142, 'b']], fs: [{ f: function (x) { return x; }, c: 'y', d: 1, w: 1.5 }, { f: function (x) { return x + 2; }, c: 'r', w: 2.2 }, { f: function (x) { return x - 2; }, c: 'r', w: 2.2 }], ps: [[-1, 1, '', 'n', 'r'], [1, -1, '', 'n', 'r']], tx: [[-3.9, -1.2, 'k = 2', { c: 'r', a: 's', dy: -12 }], [1.2, -2.9, 'k = −2', { c: 'r', a: 's', dx: 22 }]] }],
        t: [TN('x^2 + (x + k)^2 = 2') + ' 를 정리하면 ' + TN('2x^2 + 2kx + k^2 − 2 = 0') + ' 이다. 판별식은 ' + TN('D = (2k)^2 − 8(k^2 − 2) = 16 − 4k^2') + ' 이다.', '접하려면 D = 0 이므로 ' + NB(T('k^2') + ' = 4') + ', 곧 ' + NB('k = 2') + ' 또는 ' + NB('k = −2') + ' 다. 그림의 빨간 두 직선이다.'],
        box: ['원과 직선의 식에서 한 문자를 없앤 이차방정식의 판별식을 D 라 하면', 'D &gt; 0 : 서로 다른 두 점에서 만난다<br>D = 0 : 접한다<br>D &lt; 0 : 만나지 않는다'] },
      { k: 'rule', h: '원 위의 점에서의 접선',
        f: ['zplane', { x: [-7, 9], y: [-6.5, 8], eq: 1, grid: 1, xt: [], yt: [], circ: [[0, 0, 5, 'b']], fs: [{ f: function (x) { return (25 - 3 * x) / 4; }, c: 'r', w: 2.2 }], sg: [[0, 0, 3, 4, 'g', 0, 2.4], [2.58, 3.44, 3.14, 3.02, 'k', 0, 1.1], [3.56, 3.58, 3.14, 3.02, 'k', 0, 1.1]], ps: [[3, 4, '(3, 4)', 'ne', 'r']] }],
        cap: '원 ' + T('x^2 + y^2 = 25') + ' 위의 점 (3, 4) 에서의 접선(빨간 직선)',
        t: ['접선은 접점을 지나는 반지름과 <b>수직</b>이다. 원점과 (3, 4) 를 이은 반지름의 기울기가 ' + NB(fr('4', '3')) + ' 이므로 접선의 기울기는 ' + NB('−' + fr('3', '4')) + ' 이다.', NB('y − 4 = −' + fr('3', '4') + '(x − 3)') + ' 을 정리하면 ' + NB('3x + 4y = 25') + ' 다. 접점의 좌표 3, 4 가 x, y 의 계수가 되었다.'],
        box: ['원 ' + TN('x^2 + y^2 = r^2') + ' 위의 점 ' + TN('(x_1, y_1)') + ' 에서의 접선의 방정식', TN('x_1x + y_1y = r^2')] },
      { k: 'rule', h: '기울기가 주어진 접선',
        f: ['zplane', { x: [-6, 6], y: [-5.5, 5.5], eq: 1, grid: 1, xt: [], yt: [-5, 5], circ: [[0, 0, 2.236, 'b']], fs: [{ f: function (x) { return 2 * x + 5; }, c: 'r', w: 2.2 }, { f: function (x) { return 2 * x - 5; }, c: 'r', w: 2.2 }], ps: [[-2, 1, '', 'n', 'r'], [2, -1, '', 'n', 'r']] }],
        cap: '원 ' + T('x^2 + y^2 = 5') + ' 에 접하고 기울기가 2 인 두 직선 y = 2x + 5, y = 2x − 5',
        t: ['기울기가 같은 접선은 원의 양쪽에 하나씩, 모두 2개다.'],
        box: ['원 ' + TN('x^2 + y^2 = r^2') + ' 에 접하고 기울기가 m 인 직선의 방정식', NB('y = mx ± r' + rt(T('m^2 + 1')))],
        ex: ['원 ' + T('x^2 + y^2 = 5') + ' 에 접하고 기울기가 2 인 직선', NB('y = 2x ± ' + rt('5') + ' × ' + rt(T('2^2 + 1'))), NB('y = 2x ± 5')] },
      { k: 'walk', h: '원 밖의 점에서 그은 접선', q: '점 (0, 5) 에서 원 ' + T('x^2 + y^2 = 5') + ' 에 그은 접선의 기울기는?',
        f: ['zplane', { x: [-6, 6], y: [-3.5, 6.5], eq: 1, grid: 1, xt: [], yt: [], circ: [[0, 0, 2.236, 'b']], fs: [{ f: function (x) { return 2 * x + 5; }, c: 'r', w: 2.2 }, { f: function (x) { return -2 * x + 5; }, c: 'r', w: 2.2 }], ps: [[0, 5, '(0, 5)', 'e', 'k'], [-2, 1, '', 'n', 'g'], [2, 1, '', 'n', 'g']] }],
        steps: [[NB('y = mx + 5'), '접선의 기울기를 m 이라 한다. 점 (0, 5) 를 지나므로 y절편이 5 다.'], [NB('mx − y + 5 = 0'), '거리 공식을 쓰려고 꼴을 고친다.'], [NB(fr('|5|', rt(T('m^2 + 1'))) + ' = ' + rt('5')), '접하면 원의 중심 (0, 0) 과 직선 사이의 거리가 반지름의 길이 ' + rt('5') + ' 와 같다.'], [NB(T('m^2 + 1') + ' = 5'), rt(T('m^2 + 1')) + ' = ' + fr('5', rt('5')) + ' = ' + rt('5') + ' 이므로 양변을 제곱한다.']], a: 'm = 2 또는 m = −2',
        ask: ['두 접점의 좌표는?', '(−2, 1) 과 (2, 1) 이다. 원 밖의 한 점에서 원에 그을 수 있는 접선은 2개다.'] },
      { k: 'see', h: '현의 길이',
        f: ['zplane', { x: [-7, 7], y: [-6.2, 6.2], eq: 1, grid: 1, xt: [], yt: [], circ: [[0, 0, 5, 'b']], fs: [{ f: function () { return 3; }, c: 'y', w: 1.4 }], sg: [[-4, 3, 4, 3, 'r', 0, 3.2], [0, 0, 0, 3, 'g', 0, 2.4], [0, 0, 4, 3, 'b', 1, 1.6], [0, 2.6, .4, 2.6, 'k', 0, 1.1], [.4, 2.6, .4, 3, 'k', 0, 1.1]], ps: [[-4, 3, '', 'n', 'r'], [4, 3, '', 'n', 'r']], tx: [[0, 1.5, '3', { c: 'g', dx: -11, dy: 4, b: 1 }], [2, 1.5, '5', { c: 'b', dx: 12, dy: 10, b: 1 }], [2, 3, '4', { c: 'r', dy: -8, b: 1 }]] }],
        cap: '반지름의 길이가 5 인 원, 중심에서 직선까지의 거리가 3',
        t: ['원과 직선이 두 점에서 만날 때, 그 두 점을 이은 선분이 <b>현</b>이다. 원의 중심에서 현에 내린 수선은 현을 이등분한다.', '직각삼각형에서 현의 절반은 ' + NB(rt(T('5^2 − 3^2')) + ' = 4') + ' 이므로 현의 길이는 8 이다.'],
        box: ['반지름의 길이가 r, 원의 중심과 직선 사이의 거리가 d 일 때', '현의 길이: ' + NB('2' + rt(T('r^2 − d^2')))] },
      { k: 'trap', h: '식에 적힌 수는 반지름의 제곱',
        f: ['zplane', { x: [-7, 7], y: [-4, 6.5], eq: 1, grid: 1, xt: [], yt: [], circ: [[0, 0, 3, 'b']], fs: [{ f: function () { return 5; }, c: 'r', w: 2.2 }], sg: [[0, 0, 0, 5, 'g', 0, 2.4], [0, 0, 2.12, -2.12, 'b', 1, 1.4]], tx: [[0, 3.6, 'd = 5', { c: 'g', dx: -26, b: 1 }], [2.6, -2.95, 'r = 3', { c: 'b', a: 's', b: 1 }]] }],
        bad: '원 ' + T('x^2 + y^2 = 9') + ' 의 중심과 직선 사이의 거리가 5 이면, 9 &gt; 5 이므로 원과 직선은 두 점에서 만난다.', good: '식의 9 는 ' + T('r^2') + ' 이다. 반지름의 길이는 r = 3 이다. d = 5 가 r = 3 보다 크므로 원과 직선은 만나지 않는다. 견줄 때는 d 와 r 를 견준다.' }
    ] };

  Z3N.prop = { id: 'prop', n: '명제와 조건', s: '참과 거짓을 분명하게 가린다', ty: ['truth', 'incl', 'quant'], chk: ['Z3.truth', 'Z3.incl', 'Z3.quant'],
    gist: { f: ['znest', { U: 'U', small: 'P', big: 'Q', st: '4|8', bt: '2|6', out: '1, 3, 5, 7' }], box: ['<b>명제</b>: 참, 거짓을 분명하게 가릴 수 있는 문장이나 식', '명제 p → q 가 참  ⇔  진리집합에서 ' + NB('P \u2282 Q') + '', '명제 p → q 와 그 <b>대우</b> ' + NOT + 'q → ' + NOT + 'p 는 참, 거짓이 같다.'], t: ['거짓임을 보일 때는 반례를 하나만 들면 된다.'] },
    cards: [
      { k: 'hook', h: '참인지 거짓인지 가릴 수 있는 말',
        t0: ['“3 은 홀수다.” 는 누가 봐도 참이고, “6 은 홀수다.” 는 누가 봐도 거짓이다. 그런데 “x 는 홀수다.” 는 x 가 정해지기 전에는 가릴 수 없다.'],
        f: ['zrow', { rows: [{ it: ['참', '거짓', '?'], box: 1, gap: 96, z: 15, c: 'b r y', grp: [[0, 0, '3 은 홀수다', 'b'], [1, 1, '6 은 홀수다', 'r'], [2, 2, 'x 는 홀수다', 'y']] }] }],
        t: ['참인지 거짓인지를 분명하게 가릴 수 있는 문장이나 식을 <b>명제</b>라고 한다. 거짓인 문장도 명제다.', '문자의 값에 따라 참, 거짓이 정해지는 문장이나 식은 <b>조건</b>이라고 한다. “수학은 재미있다.” 처럼 사람마다 답이 다른 말은 명제가 아니다.'] },
      { k: 'rule', h: '진리집합과 부정',
        t0: ['전체집합 U = {1, 2, 3, 4, 5, 6, 7, 8} 에서 조건 p 가 “x 는 8 의 약수이다.” 라고 하자.'],
        f: ['zballs', { it: [['b', '1'], ['b', '2'], ['y', '3'], ['b', '4'], ['y', '5'], ['y', '6'], ['y', '7'], ['b', '8']], cap: 'P = {1, 2, 4, 8}' }],
        t: ['전체집합의 원소 가운데 조건 p 를 참이 되게 하는 것을 모은 집합이 p 의 <b>진리집합</b>이다. 조건은 p, q 로, 진리집합은 P, Q 로 쓴다.', '“p 가 아니다.” 를 p 의 <b>부정</b>이라 하고 ' + NOT + 'p 로 쓴다. ' + NOT + 'p 의 진리집합은 P 의 여집합 {3, 5, 6, 7} 이다.'],
        rows: [['x = 1', 'x ≠ 1'], ['x &gt; 3', 'x ≤ 3'], ['p 그리고 q', '' + NOT + 'p 또는 ' + NOT + 'q'], ['p 또는 q', '' + NOT + 'p 그리고 ' + NOT + 'q']], rh: ['조건', '부정'] },
      { k: 'rule', h: 'p 이면 q 이다',
        t0: ['전체집합 U = {1, 2, 3, 4, 5, 6, 7, 8} 에서 명제 “x 가 4 의 배수이면 x 는 2 의 배수이다.” 를 보자. 앞의 조건을 p, 뒤의 조건을 q 라 하면 이 명제는 ' + NB('p → q') + ' 로 쓴다. p 를 <b>가정</b>, q 를 <b>결론</b>이라고 한다.'],
        f: ['znest', { U: 'U', small: 'P', big: 'Q', st: '4|8', bt: '2|6', out: '1, 3, 5, 7' }],
        cap: 'P = {4, 8},  Q = {2, 4, 6, 8}',
        t: ['P 의 원소가 모두 Q 에 들어 있다. p 를 만족시키면 반드시 q 도 만족시키므로 이 명제는 참이다. 참인 명제는 ' + NB('p ⇒ q') + ' 로 쓴다.', '거꾸로 “x 가 2 의 배수이면 x 는 4 의 배수이다.” 는 거짓이다. x = 2 는 가정은 만족시키지만 결론은 만족시키지 않는다. 이런 예를 <b>반례</b>라고 한다.'],
        box: ['명제 p → q 가 참  ⇔  ' + NB('P \u2282 Q') + '<br>(P 가 Q 의 부분집합)', '거짓임을 보이려면 P 에는 속하고 Q 에는 속하지 않는 원소(반례)를 하나 찾는다.'] },
      { k: 'see', h: '모든, 어떤',
        f: Z3TQ, ctl: { k: 'tabs', o: ['모든 x 에 대하여', '어떤 x 에 대하여'], v: 0 },
        t: function (v) { return ['전체집합은 U = {1, 2, 3, 4, 5} 다.', v ? '“어떤 x 에 대하여 x ≥ 5 이다.” 는 참이다. 만족시키는 원소가 <b>하나라도 있으면</b> 참이다. 하나도 없을 때만 거짓이다.' : '“모든 x 에 대하여 x ≥ 2 이다.” 는 거짓이다. 만족시키지 않는 원소가 <b>하나라도 있으면</b> 거짓이다. 빠짐없이 만족시킬 때만 참이다.']; },
        rows: [['모든 x 에 대하여 p 이다', '어떤 x 에 대하여 ' + NOT + 'p 이다'], ['어떤 x 에 대하여 p 이다', '모든 x 에 대하여 ' + NOT + 'p 이다']], rh: ['명제', '부정'] },
      { k: 'rule', h: '역과 대우',
        f: ['zrow', { rows: [{ it: ['p → q', 'q → p', '~q → ~p'], box: 1, gap: 92, z: 15, c: 'b r g', grp: [[0, 0, '명제', 'b'], [1, 1, '역', 'r'], [2, 2, '대우', 'g']] }] }],
        t: ['가정과 결론의 자리를 바꾼 것이 <b>역</b>, 자리를 바꾸고 둘 다 부정한 것이 <b>대우</b>다.'],
        rows: [['x = 2 이면 ' + T('x^2') + ' = 4 이다 (명제)', '참'], [T('x^2') + ' = 4 이면 x = 2 이다 (역)', '거짓. 반례 x = −2'], [T('x^2') + ' ≠ 4 이면 x ≠ 2 이다 (대우)', '참']], rh: ['문장', '참, 거짓'],
        box: ['명제가 참이면 그 대우도 참이고, 명제가 거짓이면 그 대우도 거짓이다.', '명제가 참이어도 그 역은 참이 아닐 수 있다.'] },
      { k: 'walk', h: '대우로 판단하기', q: '실수 x, y 에 대하여 명제 “x + y &gt; 4 이면 x &gt; 2 또는 y &gt; 2 이다.” 의 참, 거짓은?',
        f: ['zplane', { x: [-1.5, 5.5], y: [-1.5, 5.5], eq: 1, grid: 1, xt: [2, 4], yt: [2, 4], fill: [{ f: function () { return 2; }, g: function () { return -1.5; }, a: -1.5, b: 2, c: 'b' }], fs: [{ f: function (x) { return 4 - x; }, c: 'r', w: 2.2 }], sg: [[2, -1.5, 2, 2, 'b', 0, 1.6], [-1.5, 2, 2, 2, 'b', 0, 1.6]], ps: [[2, 2, '(2, 2)', 'ne', 'k']] }],
        steps: [['“x ≤ 2 그리고 y ≤ 2 이면 x + y ≤ 4 이다.”', '바로 판단하기 어려우면 대우를 만든다. 자리를 바꾸고 둘 다 부정한다. “또는” 의 부정은 “그리고” 다.'], ['x + y ≤ 2 + 2 = 4', 'x ≤ 2, y ≤ 2 를 변끼리 더한다. 대우는 참이다.'], ['명제도 참', '명제와 그 대우는 참, 거짓이 같다.']], a: '참',
        ask: ['그림에서는 어떻게 보일까?', '색칠한 부분이 x ≤ 2 그리고 y ≤ 2 인 점들이다. 모두 빨간 직선 x + y = 4 의 아래쪽이나 직선 위에 있다. x + y 가 4 를 넘는 점은 색칠한 부분에 없다.'] },
      { k: 'trap', h: '역도 참이라고 믿기',
        f: ['znest', { small: 'P', big: 'Q', st: '', bt: '' }],
        cap: 'P: 정사각형의 집합,  Q: 직사각형의 집합',
        bad: '“정사각형이면 직사각형이다.” 가 참이니까 “직사각형이면 정사각형이다.” 도 참이다.', good: '뒤의 문장은 앞 문장의 역이다. 역은 따로 확인해야 한다. 가로와 세로의 길이가 다른 직사각형은 정사각형이 아니므로 거짓이다. 참, 거짓이 늘 같은 것은 역이 아니라 대우다.' }
    ] };

  Z3N.cond = { id: 'cond', n: '충분조건과 필요조건, 증명', s: '무엇이면 충분하고 무엇이 꼭 필요한가', ty: ['suff', 'amgm'], chk: ['Z3.suff', 'Z3.amgm'],
    gist: { f: ['znest', { small: 'P', big: 'Q', st: '', bt: '' }], box: ['p ⇒ q 일 때  p 는 q 이기 위한 <b>충분조건</b>, q 는 p 이기 위한 <b>필요조건</b>', 'p ⇔ q 일 때  p 는 q 이기 위한 <b>필요충분조건</b>', 'a &gt; 0, b &gt; 0 일 때 ' + NB(fr('a + b', '2') + ' ≥ ' + rt('ab')) + ' (등호는 a = b 일 때)'], t: ['진리집합이 작은 쪽이 충분조건, 큰 쪽이 필요조건이다.'] },
    cards: [
      { k: 'hook', h: '충분하다, 필요하다',
        t0: ['“서울에 살면 한국에 산다.” 는 참이다. 한국에 산다는 것을 보이는 데는 서울에 산다는 사실 하나면 <b>충분</b>하다. 거꾸로 서울에 살려면 한국에 사는 것이 꼭 <b>필요</b>하다.'],
        f: ['znest', { small: '서울', big: '한국', st: '', bt: '' }],
        t: ['명제 p → q 가 참일 때, 곧 ' + NB('p ⇒ q') + ' 일 때 p 는 q 이기 위한 <b>충분조건</b>, q 는 p 이기 위한 <b>필요조건</b>이라고 한다.', '화살표가 나가는 쪽이 충분조건, 화살표를 받는 쪽이 필요조건이다.'] },
      { k: 'rule', h: '진리집합으로 가려내기',
        f: ['znest', { small: 'P', big: 'Q', st: '2', bt: '−2' }],
        cap: 'p: x = 2,   q: ' + T('x^2') + ' = 4.   P = {2},  Q = {−2, 2}',
        t: ['P 가 Q 의 부분집합이므로 ' + NB('p ⇒ q') + ' 다. p 는 q 이기 위한 충분조건이다. 거꾸로 q → p 는 x = −2 가 반례여서 거짓이므로 p 는 q 이기 위한 필요조건은 아니다.'],
        rows: [['P \u2282 Q', 'p 는 q 이기 위한 충분조건<br>q 는 p 이기 위한 필요조건'], ['P = Q', 'p 는 q 이기 위한 필요충분조건 (p ⇔ q)']], rh: ['진리집합', '조건'],
        ex: ['p: x &gt; 3,  q: x &gt; 1 일 때', 'x &gt; 3 이면 반드시 x &gt; 1 이다. P 가 Q 의 부분집합이다.', 'p 는 q 이기 위한 충분조건이다.'] },
      { k: 'walk', h: '대우를 이용한 증명', q: '자연수 n 에 대하여 “' + T('n^2') + ' 이 짝수이면 n 도 짝수이다.” 를 증명하면?',
        f: ['zgrid', { top: ['1', '3', '5', '7'], left: ['홀수 n', 'n^2'], tl: '', cw: 44, ch: 26, lw: 64, z: 13.5, cell: function (r, c) { return [['1', '3', '5', '7'], ['1', '9', '25', '49']][r][c]; }, on: function (r) { return r === 1; } }],
        steps: [['“n 이 홀수이면 ' + T('n^2') + ' 도 홀수이다.”', T('n^2') + ' 이 짝수라는 데서 시작하기는 어렵다. 대우를 만들어 그것이 참임을 보인다.'], ['n = 2k − 1', 'n 이 홀수이면 자연수 k 를 써서 이렇게 나타낼 수 있다.'], [TN('n^2 = 4k^2 − 4k + 1'), '제곱해서 전개한다.'], [TN('n^2 = 2(2k^2 − 2k) + 1'), '짝수에 1 을 더한 수이므로 홀수다. 대우가 참이다.']], a: '대우가 참이므로 주어진 명제도 참이다.',
        ask: ['왜 대우를 증명하면 되는 걸까?', '명제와 그 대우는 참, 거짓이 언제나 같기 때문이다. 직접 보이기 어려운 명제는 대우가 더 쉬운지부터 본다.'] },
      { k: 'rule', h: '귀류법',
        f: ['zrow', { rows: [{ it: ['부정', '→', '모순', '→', '참'], box: 1, gap: 58, z: 14, c: 'y k r k b' }] }],
        cap: '결론을 부정한다 → 모순이 생긴다 → 결론은 참이다',
        t: ['결론이 거짓이라고 가정했을 때 앞뒤가 맞지 않는 일(모순)이 생기면, 결론은 참일 수밖에 없다. 이렇게 증명하는 방법이 <b>귀류법</b>이다.', '<b>' + rt('2') + ' 는 유리수가 아니다.</b> ' + rt('2') + ' 가 유리수라고 가정하면 서로소인 두 자연수 m, n 으로 ' + NB(rt('2') + ' = ' + fr('n', 'm')) + ' 이라 쓸 수 있다.', '제곱하면 ' + TN('n^2 = 2m^2') + ' 이므로 ' + T('n^2') + ' 이 짝수이고 n 도 짝수다. n = 2k 라 하면 ' + TN('4k^2 = 2m^2') + ', 곧 ' + TN('m^2 = 2k^2') + ' 이므로 m 도 짝수다.', 'm, n 이 모두 짝수이면 서로소라는 가정에 어긋난다. 따라서 ' + rt('2') + ' 는 유리수가 아니다.'] },
      { k: 'rule', h: '절대부등식',
        f: ['zplane', { x: [-2, 4], y: [-1, 5], h: 180, grid: 1, xt: [1], yt: [1], fs: [{ f: function (x) { return (x - 1) * (x - 1); }, c: 'b', w: 2.2 }], ps: [[1, 0, '', 'n', 'r']] }],
        cap: T('y = x^2 − 2x + 1') + ' 의 그래프. x축 아래로 내려가지 않는다.',
        t: [TN('x^2 − 2x + 1 ≥ 0') + ' 은 ' + TN('(x − 1)^2 ≥ 0') + ' 이므로 x 에 어떤 실수를 넣어도 성립한다. 이렇게 문자에 어떤 실수를 넣어도 항상 성립하는 부등식을 <b>절대부등식</b>이라고 한다.'],
        box: ['A ≥ B 를 증명할 때는 A − B ≥ 0 임을 보인다.', '실수 a 에 대하여 ' + T('a^2') + ' ≥ 0 이다.'],
        ex: ['실수 a, b 에 대하여 ' + T('a^2 + b^2') + ' ≥ 2ab 의 증명', TN('a^2 + b^2 − 2ab = (a − b)^2 ≥ 0'), '등호는 a = b 일 때 성립한다.'] },
      { k: 'see', h: '산술평균과 기하평균',
        f: Z3AM, ctl: { k: 'tabs', o: ['7 과 1', '6 과 2', '4 와 4'], v: 0 },
        t: function (v) { return ['가로와 세로의 길이의 합이 8 인 직사각형이다. 합은 그대로 두고 두 길이를 바꾸어 본다.', ['가로 7, 세로 1 이면 넓이는 7 이다.', '가로 6, 세로 2 이면 넓이는 12 다. 두 길이가 가까워지자 넓이가 커졌다.', '가로 4, 세로 4 이면 넓이는 16 이다. 두 길이가 같을 때 넓이가 가장 크다.'][v]]; },
        box: ['a &gt; 0, b &gt; 0 일 때 ' + NB(fr('a + b', '2') + ' ≥ ' + rt('ab')), '등호는 a = b 일 때 성립한다.'],
        ex: ['x &gt; 0 일 때 ' + NB('x + ' + fr('4', 'x')) + ' 의 최솟값', NB('x + ' + fr('4', 'x') + ' ≥ 2' + rt('x × ' + fr('4', 'x')) + ' = 2' + rt('4') + ' = 4'), '등호는 ' + NB('x = ' + fr('4', 'x')) + ', 곧 x = 2 일 때 성립한다. 최솟값은 4 다.'] },
      { k: 'trap', h: '양수일 때만 쓴다',
        f: ['zplane', { x: [-4, 4], y: [-5, 5], h: 214, grid: 1, xt: [-1, 1], yt: [-2, 2], fs: [{ f: function (x) { return Math.abs(x) < .12 ? NaN : x + 1 / x; }, c: 'b', w: 2.2 }], ps: [[1, 2, '(1, 2)', 'se', 'r'], [-1, -2, '(−1, −2)', 'nw', 'r']] }],
        cap: NB('y = x + ' + fr('1', 'x')) + ' 의 그래프',
        bad: NB('x + ' + fr('1', 'x') + ' ≥ 2') + ' 이므로 x 가 0 이 아닌 어떤 실수여도 ' + NB('x + ' + fr('1', 'x')) + ' 은 2 이상이다.', good: 'x = −1 을 넣으면 −2 다. 산술평균과 기하평균의 관계는 두 수가 <b>모두 양수</b>일 때만 쓸 수 있다. 문제에 x &gt; 0 이라는 조건이 있는지부터 확인한다.' }
    ] };

  /* 집합 · 함수 주제에 끼워 넣는 카드 */
  Z3N.setCards = [
    { k: 'rule', h: '집합을 나타내는 방법',
      f: ['zvenn', { a: '1|3', ab: '2', b: '4|6' }],
      cap: 'A = {1, 2, 3},  B = {2, 4, 6}',
      rows: [['원소를 { } 안에 늘어놓는다', '원소나열법<br>B = {2, 4, 6}'], ['원소가 될 조건을 적는다', '조건제시법<br>B = {x | x 는 6 이하의 짝수인 자연수}'], ['그림으로 나타낸다', '벤 다이어그램']], rh: ['방법', '이름과 예'],
      box: ['2 는 집합 B 의 원소다: ' + NB('2 \u2208 B'), '3 은 집합 B 의 원소가 아니다: ' + NB('3 \u2209 B')],
      t: ['원소가 똑같은 두 집합은 <b>서로 같다</b>고 하고 A = B 로 쓴다. 원소를 적는 순서는 상관없다.', '공통인 원소가 하나도 없는 두 집합, 곧 ' + NB('A ∩ B = ∅') + ' 인 두 집합은 <b>서로소</b>라고 한다.'] },
    { k: 'see', h: '드모르간의 법칙',
      f: Z3DM, ctl: { k: 'tabs', o: ['(A ∪ B)<sup>C</sup>', '(A ∩ B)<sup>C</sup>'], v: 0 },
      cap: 'U = {1, 2, 3, 4, 5, 6, 7},  A = {1, 2, 3, 4},  B = {3, 4, 5}',
      t: function (v) { return [v ? '둘 다에 속하는 것 {3, 4} 를 뺀 나머지 {1, 2, 5, 6, 7} 이다. A 에 속하지 않거나 B 에 속하지 않는 원소를 모은 것과 같다.' : 'A 또는 B 에 속하는 것을 뺀 나머지 {6, 7} 이다. A 에도 속하지 않고 B 에도 속하지 않는 원소를 모은 것과 같다.', '여집합 기호가 괄호 안으로 들어가면 ∪ 는 ∩ 로, ∩ 는 ∪ 로 바뀐다.']; },
      box: [NB('(A ∪ B)<sup>C</sup> = A<sup>C</sup> ∩ B<sup>C</sup>'), NB('(A ∩ B)<sup>C</sup> = A<sup>C</sup> ∪ B<sup>C</sup>'), NB('A − B = A ∩ B<sup>C</sup>')] }
  ];
  Z3N.funcCard = { k: 'see', h: '여러 가지 함수',
    f: Z3FT, ctl: { k: 'tabs', o: ['일대일함수', '일대일대응', '항등함수', '상수함수'], v: 0 },
    t: function (v) { return [['서로 다른 원소는 서로 다른 값으로 간다. 화살표 두 개가 한 원소에 모이지 않는다. 이런 함수가 <b>일대일함수</b>다. Y 에 남는 원소(7)가 있어도 된다.', '일대일함수이면서 Y 에 남는 원소가 없다. 치역과 공역이 같다. 이런 함수가 <b>일대일대응</b>이다. 역함수는 일대일대응일 때만 있다.', '모든 원소가 자기 자신으로 간다. f(x) = x 다. 이런 함수가 <b>항등함수</b>다.', '모든 원소가 한 값으로 간다. f(x) = 5 다. 이런 함수가 <b>상수함수</b>다.'][v], '함숫값이 들어갈 수 있는 집합 Y 를 <b>공역</b>이라고 한다. 치역은 공역의 부분집합이다.']; },
    rows: [['일대일함수', '서로 다른 x 에 서로 다른 f(x)'], ['일대일대응', '일대일함수이고 치역 = 공역'], ['항등함수', 'f(x) = x'], ['상수함수', 'f(x) = c (c 는 상수)']], rh: ['이름', '뜻'] };

  // ════════ Z3 공통수학2 보충 1: 도형의 방정식 · 집합 (2026-12-30 민우 "파일 참고해서 교과서에 있는 모든 개념과 유형은 다뤄져야해.", "이 게임만으로도 충분히 깊은 공부가 될 수 있어야해.") ════════
  /* Z3ADD: 이미 있는 주제에 덧붙일 카드(마지막 카드가 trap 이면 그 앞에 끼운다), Z3TY: 덧붙일 유형 */
  var Z3ADD = {}, Z3TY = {};
  var UPS = function (s) { return '<span class="up">' + s + '</span>'; };
  var Z3POS = function (v) { var g = [function (x) { return -x + 3; }, function (x) { return x - 1; }, function (x) { return x + 1; }][v];
    return ['zplane', { x: [-3, 4], y: [-2, 4.5], h: 190, grid: 1, xt: [], yt: [], fs: [{ f: function (x) { return x + 1; }, c: 'b', w: v === 2 ? 4.2 : 2.2 }, { f: g, c: 'r', w: 2.2, d: v === 2 ? 1 : 0 }], ps: v ? [] : [[1, 2, '(1, 2)', 'e', 'g']] }]; };
  var Z3TAX = function (v) { var c = [[3, 2, 2], [3, 2, 3], [2, 2, 2]][v], a = c[0], b = c[1], r = c[2];
    return ['zplane', { x: [-1.5, 7.5], y: [-1.5, 5.5], eq: 1, grid: 1, xt: [], yt: [], circ: [[a, b, r, 'b', 'b']], sg: (v !== 1 ? [[a, b, a, 0, 'r', 1, 1.8]] : []).concat(v !== 0 ? [[a, b, 0, b, 'r', 1, 1.8]] : []), ps: [[a, b, '(' + a + ', ' + b + ')', 'ne', 'r']] }]; };
  var Z3NMM = function (v) { return v ? ['zvenn', { U: 'U', a: '9', ab: '3', b: '8', hl: 'ab' }] : ['znest', { U: 'U', big: 'A', small: 'B', st: '11', bt: '1', out: '8', hl: 'small' }]; };
  var Z3DJ = function (v) { return ['zvenn', { a: '1|2', ab: v ? '3' : '', b: '4|5', hl: v ? 'ab' : '' }]; };

  Z3N.line2 = { id: 'line2', n: '직선의 방정식의 활용', s: '조건을 기울기와 한 점으로 바꾼다', ty: ['ltwo', 'lcoef', 'perpb', 'triar', 'lfix'], chk: ['Z3.ltwo', 'Z3.lcoef', 'Z3.perpb', 'Z3.triar', 'Z3.lfix'],
    gist: { box: ['두 점 ' + TN('(x_1, y_1)') + ', ' + TN('(x_2, y_2)') + ' 를 지나는 직선: ' + NB(T('y − y_1 = ') + fr(T('y_2 − y_1'), T('x_2 − x_1')) + T('(x − x_1)')), '두 직선 ax + by + c = 0, a′x + b′y + c′ = 0 이 수직: ' + NB('aa′ + bb′ = 0'), '삼각형의 넓이: 한 변을 밑변으로, 나머지 꼭짓점과 그 변 사이의 거리를 높이로'], t: ['직선은 기울기와 지나는 점 하나로 정해진다. 어떤 조건이 주어져도 이 둘을 먼저 찾는다.'] },
    cards: [
      { k: 'rule', h: '직선의 방정식을 구하는 네 가지 경우',
        rh: ['주어진 것', '직선의 방정식'], rows: [['한 점 ' + TN('(x_1, y_1)') + ' 과 기울기 m', TN('y − y_1 = m(x − x_1)')], ['두 점 ' + TN('(x_1, y_1)') + ', ' + TN('(x_2, y_2)') + '<br>(단, ' + TN('x_1 ≠ x_2') + ')', NB(T('y − y_1 = ') + fr(T('y_2 − y_1'), T('x_2 − x_1')) + T('(x − x_1)'))], ['x절편 a, y절편 b<br>(단, a ≠ 0, b ≠ 0)', NB(fr('x', 'a') + ' + ' + fr('y', 'b') + ' = 1')], ['한 점 ' + TN('(x_1, y_1)') + ' 을 지나고 y축에 평행', TN('x = x_1')]],
        ex: ['두 점 (1, 2), (3, 8) 을 지나는 직선', NB('기울기: ' + fr('8 − 2', '3 − 1') + ' = 3'), 'y − 2 = 3(x − 1), 곧 y = 3x − 1'],
        t: ['두 점이 주어지면 먼저 기울기를 구한다. 그다음은 한 점과 기울기가 주어진 경우와 같다.', 'x좌표가 같은 두 점을 지나는 직선은 y축에 평행하다. 기울기를 말할 수 없으므로 x = (수) 로 쓴다.'] },
      { k: 'walk', h: '두 점을 지나는 직선', q: '두 점 (−1, 4), (2, −2) 를 지나는 직선의 y절편은?',
        f: ['zplane', { x: [-3, 4], y: [-3.4, 5.4], h: 204, grid: 1, xt: [-1, 2], yt: [4, -2], fs: [{ f: function (x) { return -2 * x + 2; }, c: 'b', w: 2.2 }], ps: [[-1, 4, '', 'n', 'r'], [2, -2, '', 'n', 'r'], [0, 2, '', 'n', 'g']] }],
        steps: [[NB('기울기: ' + fr('−2 − 4', '2 − (−1)') + ' = −2'), 'y 의 값의 차를 x 의 값의 차로 나눈다. 빼는 순서를 위아래 똑같이 맞춘다.'], ['y − 4 = −2(x + 1)', '점 (−1, 4) 를 지나고 기울기가 −2 인 직선이다. x − (−1) = x + 1 이다.'], ['y = −2x + 2', '전개해서 정리한다.'], ['y절편은 2', 'x = 0 을 넣는다.']], a: '2',
        ask: ['이 직선의 x절편은?', 'y = 0 을 넣으면 0 = −2x + 2 에서 x = 1 이다.'] },
      { k: 'rule', h: 'ax + by + c = 0 꼴에서 평행과 수직',
        t0: ['직선의 방정식은 모두 ' + NB('ax + by + c = 0') + ' 꼴로 쓸 수 있다. 이 꼴에서는 계수만 보고 두 직선의 위치 관계를 안다.'],
        rh: ['두 직선', '계수의 조건'], rows: [['평행하다', NB(fr('a', 'a′') + ' = ' + fr('b', 'b′') + ' ≠ ' + fr('c', 'c′'))], ['일치한다', NB(fr('a', 'a′') + ' = ' + fr('b', 'b′') + ' = ' + fr('c', 'c′'))], ['한 점에서 만난다', NB(fr('a', 'a′') + ' ≠ ' + fr('b', 'b′'))], ['수직이다', NB('aa′ + bb′ = 0')]],
        ex: ['2x + y − 1 = 0 과 x − 2y + 3 = 0', '2 × 1 + 1 × (−2) = 0', '두 직선은 수직이다.'],
        t: ['두 직선 ' + NB('ax + by + c = 0') + ', ' + NB('a′x + b′y + c′ = 0') + ' 에 대한 표다. 분수로 쓴 조건은 a′, b′, c′ 이 0 이 아닐 때 쓴다.', '기울기는 ' + NB('−' + fr('a', 'b')) + ', ' + NB('−' + fr('a′', 'b′')) + ' 이다. 두 기울기의 곱이 −1 이라는 식의 분모를 없애면 ' + NB('aa′ + bb′ = 0') + ' 이 된다.'] },
      { k: 'see', h: '두 직선의 위치 관계와 연립방정식의 해',
        f: Z3POS, ctl: { k: 'tabs', o: ['한 점에서 만난다', '평행하다', '일치한다'], v: 0 },
        cap: function (v) { return ['y = x + 1 과 y = −x + 3', 'y = x + 1 과 y = x − 1', 'y = x + 1 과 2y = 2x + 2'][v]; },
        rh: ['두 직선', '연립방정식의 해'], rows: [['한 점에서 만난다<br>(기울기가 다르다)', '한 쌍이다. 교점의 좌표가 해다'], ['평행하다<br>(기울기가 같고 y절편이 다르다)', '해가 없다'], ['일치한다<br>(기울기도 y절편도 같다)', '해가 무수히 많다']],
        t: ['두 직선의 교점의 좌표는 두 직선의 방정식을 연립해서 푼 해다. 그래서 만나는 점의 개수가 해의 개수다.'] },
      { k: 'walk', h: '수직이 되는 상수', q: '두 직선 2x + ay + 1 = 0, (a − 3)x + 4y − 5 = 0 이 서로 수직일 때, 상수 a 의 값은?',
        steps: [['2 × (a − 3) + a × 4 = 0', 'x 의 계수끼리 곱하고 y 의 계수끼리 곱해서 더하면 0 이다.'], ['6a − 6 = 0', '2a − 6 + 4a 를 정리한다.'], ['a = 1', '']], a: '1',
        ask: ['a = 1 일 때 두 직선의 기울기의 곱은?', '2x + y + 1 = 0 의 기울기는 −2, ' + NB('−2x + 4y − 5 = 0') + ' 의 기울기는 ' + NB(fr('1', '2')) + ' 이다. 곱하면 −1 이다.'] },
      { k: 'walk', h: '선분의 수직이등분선', q: '두 점 A(1, 2), <i>B</i>(5, 4) 에 대하여 선분 ' + IT('AB') + ' 의 수직이등분선의 방정식은?',
        f: ['zplane', { x: [-1, 7], y: [-0.6, 6.2], eq: 1, grid: 1, xt: [1, 3, 5], yt: [2, 3, 4], sg: [[1, 2, 5, 4, 'b', 0, 2.4]], fs: [{ f: function (x) { return -2 * x + 9; }, a: 1.55, b: 4.6, c: 'r', w: 2.2 }], ps: [[1, 2, 'A', 'nw', 'b'], [5, 4, 'B', 'ne', 'b'], [3, 3, 'M', 'ne', 'g']] }],
        steps: [['중점 <i>M</i>(3, 3)', '수직이등분선은 선분의 중점을 지난다. ' + NB(fr('1 + 5', '2') + ' = 3') + ', ' + NB(fr('2 + 4', '2') + ' = 3') + ' 이다.'], [NB('직선 ' + IT('AB') + ' 의 기울기: ' + fr('4 − 2', '5 − 1') + ' = ' + fr('1', '2')), ''], ['수직이등분선의 기울기: −2', '수직인 두 직선의 기울기의 곱은 −1 이다.'], ['y − 3 = −2(x − 3)', '점 (3, 3) 을 지나고 기울기가 −2 인 직선이다.'], ['y = −2x + 9', '']], a: 'y = −2x + 9',
        ask: ['이 직선 위의 점 (2, 5) 에서 A, B 까지의 거리는?', NB(rt(T('1^2 + 3^2')) + ' = ' + rt('10')) + ', ' + NB(rt(T('3^2 + 1^2')) + ' = ' + rt('10')) + ' 으로 같다. 수직이등분선 위의 점은 선분의 양 끝에서 같은 거리에 있다.'] },
      { k: 'walk', h: '세 꼭짓점이 주어진 삼각형의 넓이', q: '세 점 A(0, 1), <i>B</i>(4, 4), <i>C</i>(2, 5) 를 꼭짓점으로 하는 삼각형 ' + IT('ABC') + ' 의 넓이는?',
        f: ['zplane', { x: [-1, 6], y: [-0.6, 6], eq: 1, grid: 1, xt: [2, 4], yt: [1, 4, 5], sg: [[0, 1, 4, 4, 'b', 0, 2.6], [4, 4, 2, 5, 'g', 0, 1.8], [2, 5, 0, 1, 'g', 0, 1.8], [2, 5, 3.2, 3.4, 'r', 1, 1.8]], ps: [[0, 1, 'A', 'nw', 'b'], [4, 4, 'B', 'e', 'b'], [2, 5, 'C', 'n', 'r']] }],
        steps: [[NB('밑변 ' + IT('AB') + ' 의 길이: ' + rt(T('4^2 + 3^2')) + ' = 5'), '한 변을 밑변으로 정한다. 길이가 간단한 변을 고른다.'], [NB('직선 ' + IT('AB') + ': 3x − 4y + 4 = 0'), NB('기울기가 ' + fr('3', '4')) + ' 이고 y절편이 1 이므로 ' + NB('y = ' + fr('3', '4') + 'x + 1') + ' 이다. 양변에 4 를 곱해 옮긴다.'], ['높이: ' + NB(fr('|3 × 2 − 4 × 5 + 4|', rt(T('3^2 + (−4)^2')))) + ' ' + NB('= ' + fr('10', '5') + ' = 2'), '높이는 점 C 와 직선 ' + IT('AB') + ' 사이의 거리다. 그림의 빨간 점선이다.'], [NB('넓이: ' + fr('1', '2') + ' × 5 × 2 = 5'), '']], a: '5' },
      { k: 'walk', h: 'k 의 값에 관계없이 지나는 점', q: '직선 (k + 1)x + (k − 1)y − 3k − 1 = 0 이 실수 k 의 값에 관계없이 항상 지나는 점의 좌표는?',
        steps: [['(x + y − 3)k + (x − y − 1) = 0', 'k 가 있는 항과 없는 항으로 나누어 k 에 대하여 정리한다.'], ['x + y − 3 = 0, x − y − 1 = 0', 'k 의 값에 관계없이 성립하므로 k 에 대한 항등식이다. k 의 계수와 상수항이 모두 0 이다.'], ['x = 2, y = 1', '두 식을 더하면 2x = 4 다. 그림은 k = −1, 0, 1, 3 일 때의 직선이다. 모두 이 점을 지난다.', ['zplane', { x: [-1.5, 5.5], y: [-2, 4.6], eq: 1, grid: 1, xt: [], yt: [], fs: [{ f: function (x) { return x - 1; }, c: 'b', w: 2 }, { f: function () { return 1; }, c: 'g', w: 2 }, { f: function (x) { return -2 * x + 5; }, c: 'y', w: 2 }], sg: [[2, -2, 2, 4.6, 'r', 0, 2]], ps: [[2, 1, '', 'n', 'k']], tx: [[4.4, 3.4, 'k = 0', { c: 'b', a: 'e', dx: -7, dy: -2, z: 12 }], [5.4, 1, 'k = −1', { c: 'g', a: 'e', dy: -6, z: 12 }], [2, 4.2, 'k = 1', { c: 'r', a: 's', dx: 6, z: 12 }], [.3, 4.3, 'k = 3', { a: 's', dx: 8, z: 12 }], [2, 1, '(2, 1)', { a: 's', dx: 22, dy: 19, z: 12 }]] }]]], a: '(2, 1)',
        ask: ['이 점은 어떤 두 직선의 교점일까?', '두 직선 x + y − 3 = 0, x − y − 1 = 0 의 교점이다. 주어진 직선은 k 의 값이 바뀌어도 언제나 이 교점을 지난다.'] },
      { k: 'trap', h: '기울기를 말할 수 없는 직선',
        f: ['zplane', { x: [-1.5, 5], y: [-1.2, 4.8], eq: 1, grid: 1, xt: [], yt: [], sg: [[2, -1.2, 2, 4.8, 'b', 0, 2.2], [-1.5, 3, 5, 3, 'r', 0, 2.2], [2, 3.4, 2.4, 3.4, 'k', 0, 1.1], [2.4, 3, 2.4, 3.4, 'k', 0, 1.1]], ps: [[2, 3, '', 'n', 'k']], tx: [[2, 4.3, 'x = 2', { c: 'b', a: 's', dx: 7, z: 12.5 }], [4.9, 3, 'y = 3', { c: 'r', a: 'e', dy: -7, z: 12.5 }], [2, 0, '2', { dx: 9, dy: 15, z: 12 }], [0, 3, '3', { dx: -9, dy: -6, z: 12 }]] }],
        bad: '직선 x = 2 와 직선 y = 3 은 기울기의 곱이 −1 이 아니므로 수직이 아니다.',
        good: '직선 x = 2 는 y축에 평행해서 기울기를 말할 수 없다. 이런 직선은 기울기의 곱으로 따질 수 없다. ' + NB('x − 2 = 0') + ', ' + NB('y − 3 = 0') + ' 에서 ' + NB('1 × 0 + 0 × 1 = 0') + ' 이므로 두 직선은 수직이다. ' + NB('aa′ + bb′ = 0') + ' 은 이런 경우에도 쓸 수 있다.' }
    ] };

  Z3N.circ2 = { id: 'circ2', n: '원의 방정식의 활용', s: '조건에서 중심과 반지름을 찾는다', ty: ['cdia', 'ctax', 'ccond', 'cmaxd', 'ctlen'], chk: ['Z3.cdia', 'Z3.ctax', 'Z3.ccond', 'Z3.cmaxd', 'Z3.ctlen'],
    gist: { box: ['지름의 양 끝 점이 주어지면: 중심은 중점, 반지름은 지름의 절반', 'x축에 접하면 반지름의 길이 = |중심의 y좌표|, y축에 접하면 반지름의 길이 = |중심의 x좌표|', '원 위의 점과 직선 사이의 거리: 최댓값 d + r, 최솟값 d − r', NB('접선의 길이 = ' + rt(T('d^2 − r^2')))], t: ['d 는 원의 중심에서 직선(또는 점)까지의 거리, r 는 반지름의 길이다.'] },
    cards: [
      { k: 'walk', h: '지름의 양 끝 점이 주어진 원', q: '두 점 A(0, 1), <i>B</i>(4, 3) 을 지름의 양 끝 점으로 하는 원의 방정식은?',
        f: ['zplane', { x: [-2, 6], y: [-1, 5], eq: 1, grid: 1, xt: [2, 4], yt: [3], circ: [[2, 2, Math.sqrt(5), 'b', 'b']], sg: [[0, 1, 4, 3, 'r', 0, 2]], ps: [[0, 1, 'A', 'w', 'r'], [4, 3, 'B', 'e', 'r'], [2, 2, '(2, 2)', 'se', 'g']] }],
        steps: [['중심 (2, 2)', '원의 중심은 지름의 중점이다. ' + NB(fr('0 + 4', '2') + ' = 2') + ', ' + NB(fr('1 + 3', '2') + ' = 2') + ' 이다.'], [NB('반지름의 길이: ' + rt(T('2^2 + 1^2')) + ' = ' + rt('5')), '중심 (2, 2) 와 점 A(0, 1) 사이의 거리다.'], [T('(x − 2)^2 + (y − 2)^2 = 5'), '오른쪽에는 반지름의 길이의 제곱을 쓴다.']], a: T('(x − 2)^2 + (y − 2)^2 = 5'),
        ask: ['점 B 를 넣어 확인하면?', T('(4 − 2)^2 + (3 − 2)^2 = 4 + 1 = 5 로 맞다.')] },
      { k: 'rule', h: '좌표축에 접하는 원',
        f: Z3TAX, ctl: { k: 'tabs', o: ['x축에 접한다', 'y축에 접한다', '두 축에 접한다'], v: 0 },
        cap: function (v) { return [T('(x − 3)^2 + (y − 2)^2 = 4'), T('(x − 3)^2 + (y − 2)^2 = 9'), T('(x − 2)^2 + (y − 2)^2 = 4')][v]; },
        rh: ['접하는 축', '반지름의 길이'], rows: [['x축', '|중심의 y좌표|'], ['y축', '|중심의 x좌표|'], ['x축과 y축', NB('|중심의 x좌표|') + ' = ' + NB('|중심의 y좌표|')]],
        t: ['원이 직선에 접하면 중심에서 그 직선까지의 거리가 반지름의 길이와 같다. 중심 (a, b) 에서 x축까지의 거리는 |b|, y축까지의 거리는 |a| 다.', '제1사분면에서 두 축에 모두 접하는 원은 반지름의 길이를 r 라 할 때 중심이 (r, r) 다.'] },
      { k: 'walk', h: '세 점을 지나는 원', q: '세 점 (0, 0), (4, 0), (0, 2) 를 지나는 원의 방정식은?',
        steps: [[T('x^2 + y^2 + Ax + By + C = 0'), '중심과 반지름을 모를 때는 풀어 쓴 꼴로 놓는다. 모르는 수가 A, B, C 의 3개이고 지나는 점도 3개다.', ['zplane', { x: [-1.6, 5.6], y: [-1.8, 3.8], eq: 1, grid: 1, xt: [], yt: [], circ: [[2, 1, Math.sqrt(5), 'b']], ps: [[0, 0, '', 'n', 'r'], [4, 0, '(4, 0)', 'se', 'r'], [0, 2, '(0, 2)', 'nw', 'r']] }]], ['C = 0', '(0, 0) 을 넣는다.'], ['16 + 4A = 0 에서 A = −4', '(4, 0) 을 넣는다. C = 0 을 썼다.'], ['4 + 2B = 0 에서 B = −2', '(0, 2) 를 넣는다.'], [T('x^2 + y^2 − 4x − 2y = 0'), '']], a: T('x^2 + y^2 − 4x − 2y = 0'),
        ask: ['이 원의 중심과 반지름의 길이는?', T('(x − 2)^2 + (y − 1)^2 = 5') + ' 이므로 중심은 (2, 1), 반지름의 길이는 ' + rt('5') + ' 다.'] },
      { k: 'rule', h: '원이 되려면',
        box: [T('x^2 + y^2 + Ax + By + C = 0') + ' 이 원을 나타낸다', NB(T('A^2 + B^2 − 4C > 0'))],
        ex: [T('x^2 + y^2 − 2x + 4y + k = 0 이 원이 될 조건'), T('(x − 1)^2 + (y + 2)^2 = 5 − k'), '5 − k &gt; 0 에서 k &lt; 5'],
        t: ['x 끼리, y 끼리 완전제곱식으로 고쳤을 때 오른쪽의 수가 반지름의 길이의 제곱이다. 이 수가 양수여야 원이다.', '공식을 외우기보다 예처럼 완전제곱식으로 직접 고쳐서 오른쪽의 수가 양수인지 본다.'] },
      { k: 'walk', h: '원 위의 점과 직선 사이의 거리', q: T('원 x^2 + y^2 = 4 위의 점 P 와 직선 3x + 4y − 20 = 0 사이의 거리의 최댓값과 최솟값은?'),
        f: ['zplane', { x: [-3.5, 8], y: [-3, 6.4], eq: 1, grid: 1, xt: [], yt: [], circ: [[0, 0, 2, 'b', 'b']], fs: [{ f: function (x) { return (20 - 3 * x) / 4; }, c: 'g', w: 2.2 }], sg: [[-1.2, -1.6, 2.4, 3.2, 'r', 1, 1.8]], ps: [[1.2, 1.6, '최소', 'se', 'r'], [-1.2, -1.6, '최대', 'sw', 'r'], [2.4, 3.2, '', 'n', 'g']] }],
        steps: [[NB('d = ' + fr('|−20|', rt(T('3^2 + 4^2'))) + ' = 4'), '원의 중심 (0, 0) 과 직선 사이의 거리다.'], ['반지름의 길이 r = 2', 'd &gt; r 이므로 원과 직선은 만나지 않는다.'], ['최솟값: d − r = 2', '중심에서 직선에 내린 수선이 원과 만나는 점 가운데 직선에 가까운 쪽이다.'], ['최댓값: d + r = 6', '반대쪽 점이다. 중심을 지나 반지름만큼 더 간다.']], a: '최댓값 6, 최솟값 2' },
      { k: 'walk', h: '접선의 길이', q: T('점 <i>P</i>(4, 3) 에서 원 x^2 + y^2 = 9 에 그은 접선의 접점을 T 라 할 때, 선분 ') + IT('PT') + ' 의 길이는?',
        f: ['zplane', { x: [-4, 6], y: [-3.6, 4.6], eq: 1, grid: 1, xt: [], yt: [], circ: [[0, 0, 3, 'b', 'b']], sg: [[0, 0, 4, 3, 'g', 1, 1.8], [0, 0, 0, 3, 'b', 0, 2.2], [0, 3, 4, 3, 'r', 0, 2.6]], ps: [[4, 3, 'P', 'ne', 'r'], [0, 3, 'T', 'nw', 'r']], tx: [[1.8, 0.7, '5', { c: 'g', b: 1 }], [-0.35, 1.5, '3', { c: 'b', b: 1 }], [2, 3.45, '4', { c: 'r', b: 1 }]] }],
        steps: [[NB(IT('OP') + ' = ' + rt(T('4^2 + 3^2')) + ' = 5'), '원의 중심 O 와 점 P 사이의 거리다.'], [NB(IT('OT') + ' = 3'), '반지름이다. 접점을 지나는 반지름은 접선과 수직이다.'], [NB(IT('PT') + ' = ' + rt(T('5^2 − 3^2')) + ' = 4'), '삼각형 ' + IT('OTP') + ' 는 각 T 가 직각인 직각삼각형이다. 피타고라스 정리를 쓴다.']], a: '4',
        ask: ['접선은 몇 개 그을 수 있을까?', '원 밖의 한 점에서는 접선을 2개 그을 수 있다. 두 접선의 길이는 서로 같다.'] },
      { k: 'trap', h: '원이 아닌 식',
        rows: [[T('(x − 1)^2 + y^2 = 1'), '중심 (1, 0), 반지름 1 인 원'], [T('(x − 1)^2 + y^2 = 0'), '점 (1, 0) 하나'], [T('(x − 1)^2 + y^2 = −1'), '만족시키는 점이 없음']], rh: ['고친 식', '나타내는 도형'],
        bad: T('x^2 + y^2 − 2x + 2 = 0 은 중심이 (1, 0) 인 원의 방정식이다.'),
        good: T('완전제곱식으로 고치면 (x − 1)^2 + y^2 = −1 이다. 제곱한 수의 합은 음수가 될 수 없으므로 이 식을 만족시키는 점은 없다. 오른쪽의 수가 양수일 때만 원이다.') }
    ] };

  Z3N.move2 = { id: 'move2', n: '도형의 이동의 활용', s: '원은 중심만, 직선은 식에 넣어서 옮긴다', ty: ['mcirc', 'mline', 'msym2', 'mshort'], chk: ['Z3.mcirc', 'Z3.mline', 'Z3.msym2', 'Z3.mshort'],
    gist: { box: ['도형 f(x, y) = 0 을 x축의 방향으로 a 만큼, y축의 방향으로 b 만큼 평행이동: ' + NB('f(x − a, y − b) = 0'), '원을 옮기면 중심만 옮겨지고 반지름의 길이는 그대로다.', '꺾인 길의 최솟값: 한 점을 대칭이동해서 곧은 선분으로 편다.'], t: ['점의 좌표에는 옮긴 만큼을 더하고, 도형의 방정식에는 x 대신 x − a 를 넣는다.'] },
    cards: [
      { k: 'rule', h: '도형의 방정식을 옮기는 법',
        rh: ['이동', '식에서 바꾸는 것'], rows: [['x축의 방향으로 a 만큼,<br>y축의 방향으로 b 만큼 평행이동', 'x 대신 x − a,<br>y 대신 y − b'], ['x축에 대하여 대칭이동', 'y 대신 −y'], ['y축에 대하여 대칭이동', 'x 대신 −x'], ['원점에 대하여 대칭이동', 'x 대신 −x,<br>y 대신 −y'], ['직선 y = x 에 대하여 대칭이동', 'x 와 y 를 서로 바꾼다']],
        ex: ['직선 y = 2x + 1 을 직선 y = x 에 대하여 대칭이동', 'x 와 y 를 바꾸면 x = 2y + 1', NB('y = ' + fr('1', '2') + 'x − ' + fr('1', '2'))],
        t: ['방정식 f(x, y) = 0 이 나타내는 도형이면 직선이든 원이든 포물선이든 같은 방법으로 옮긴다.'] },
      { k: 'walk', h: '원의 평행이동', q: T('원 (x − 1)^2 + (y + 2)^2 = 9 를 x축의 방향으로 3 만큼, y축의 방향으로 −1 만큼 평행이동한 원의 방정식은?'),
        f: ['zplane', { x: [-3, 8], y: [-6.6, 2], eq: 1, grid: 1, xt: [], yt: [], circ: [[1, -2, 3, 'y'], [4, -3, 3, 'b', 'b']], sg: [[1, -2, 4, -3, 'r', 0, 2, 1]], ps: [[1, -2, '(1, −2)', 'nw', 'y'], [4, -3, '(4, −3)', 'se', 'r']] }],
        steps: [['중심 (1, −2), 반지름의 길이 3', '옮기기 전의 원에서 읽는다. y + 2 = y − (−2) 다.'], ['옮긴 중심: (1 + 3, −2 − 1) = (4, −3)', '원은 평행이동해도 크기가 그대로다. 중심만 점의 평행이동으로 옮긴다.'], [T('(x − 4)^2 + (y + 3)^2 = 9'), '반지름의 길이는 3 그대로다.']], a: T('(x − 4)^2 + (y + 3)^2 = 9'),
        ask: ['식에 직접 넣어도 같을까?', T('x 대신 x − 3, y 대신 y + 1 을 넣으면 (x − 3 − 1)^2 + (y + 1 + 2)^2 = 9 로 같은 식이 나온다.')] },
      { k: 'walk', h: '직선의 평행이동', q: '직선 y = 2x + 1 을 x축의 방향으로 m 만큼, y축의 방향으로 3 만큼 평행이동한 직선이 원점을 지날 때, 상수 m 의 값은?',
        steps: [['y − 3 = 2(x − m) + 1', 'x 대신 x − m, y 대신 y − 3 을 넣는다.'], ['y = 2x − 2m + 4', '정리한다.'], ['0 = −2m + 4', '원점을 지나므로 x = 0, y = 0 을 넣는다.'], ['m = 2', '', ['zplane', { x: [-2.5, 4.5], y: [-1.5, 5.2], eq: 1, grid: 1, oR: 1, xt: [], yt: [], fs: [{ f: function (x) { return 2 * x + 1; }, c: 'y', d: 1, w: 1.8 }, { f: function (x) { return 2 * x; }, c: 'b', w: 2.3 }], sg: [[0, 1, 2, 1, 'r', 0, 1.8, 1], [2, 1, 2, 4, 'r', 0, 1.8, 1]], ps: [[0, 1, '', 'n', 'y'], [2, 4, '', 'n', 'b']], tx: [[1.2, 1, '2', { c: 'r', dy: 15, z: 13, b: 1 }], [2, 2.5, '3', { c: 'r', dx: 10, dy: 4, z: 13, b: 1 }], [-1.1, -1.2, 'y = 2x + 1', { a: 'e', dx: -4, dy: -18, z: 12 }], [2.45, 4.9, 'y = 2x', { c: 'b', a: 's', dx: 7, z: 12 }]] }]]], a: '2',
        ask: ['직선을 평행이동하면 바뀌지 않는 것은?', '기울기다. 옮기기 전에도 뒤에도 2 다. 평행이동한 직선은 처음 직선과 평행하거나 일치한다.'] },
      { k: 'walk', h: '원의 대칭이동', q: T('원 (x − 3)^2 + (y − 1)^2 = 4 를 직선 y = x 에 대하여 대칭이동한 다음 x축에 대하여 대칭이동한 원의 중심의 좌표는?'),
        steps: [['처음 중심: (3, 1)', '원은 대칭이동해도 크기가 그대로다. 중심만 옮긴다.'], ['직선 y = x 에 대하여 대칭이동: (1, 3)', 'x좌표와 y좌표를 서로 바꾼다.'], ['x축에 대하여 대칭이동: (1, −3)', 'y좌표의 부호를 바꾼다.', ['zplane', { x: [-3.6, 7.6], y: [-5.4, 5.4], eq: 1, grid: 1, oR: 1, xt: [], yt: [], circ: [[3, 1, 2, 'y'], [1, 3, 2, 'g'], [1, -3, 2, 'b', 'b']], fs: [{ f: function (x) { return x; }, c: 'y', d: 1, w: 1.2 }], sg: [[3, 1, 1.12, 2.88, 'r', 0, 1.8, 1], [1, 3, 1, -2.8, 'r', 0, 1.8, 1]], ps: [[3, 1, '(3, 1)', 'se', 'y'], [1, 3, '(1, 3)', 'nw', 'g'], [1, -3, '(1, −3)', 'se', 'b']], tx: [[5.2, 5.0, 'y = x', { a: 's', dx: 6, dy: 14, z: 12 }]] }]]], a: '(1, −3)',
        ask: ['옮긴 원의 방정식은?', T('(x − 1)^2 + (y + 3)^2 = 4 다. 반지름의 길이는 2 그대로다.')] },
      { k: 'walk', h: '가장 짧은 길', q: '두 점 A(0, 1), <i>B</i>(4, 2) 와 x축 위의 점 P 에 대하여 ' + NB(IT('AP') + ' + ' + IT('PB')) + ' 의 최솟값은?',
        f: ['zplane', { x: [-1.5, 5.5], y: [-2, 3.2], eq: 1, grid: 1, xt: [4], yt: [1, 2, -1], sg: [[0, 1, 1.333, 0, 'b', 0, 2.4], [1.333, 0, 4, 2, 'b', 0, 2.4], [0, -1, 1.333, 0, 'r', 1, 2], [0, 1, 0, -1, 'g', 1, 1.4]], ps: [[0, 1, 'A', 'nw', 'b'], [4, 2, 'B', 'ne', 'b'], [0, -1, 'A′', 'sw', 'r'], [1.333, 0, 'P', 'se', 'g']] }],
        steps: [['A′(0, −1)', '점 A 를 x축에 대하여 대칭이동한 점이다.'], [NB(IT('AP') + ' = ' + IT('A′P')), 'x축 위의 어떤 점 P 에서도 A 까지와 A′ 까지의 거리가 같다. 대칭이기 때문이다.'], [NB(IT('AP') + ' + ' + IT('PB') + ' = ' + IT('A′P') + ' + ' + IT('PB') + ' ≥ ' + IT('A′B')), '꺾인 길 A′, P, B 는 곧은 선분 ' + IT('A′B') + ' 보다 짧을 수 없다.'], [NB(IT('A′B') + ' = ' + rt(T('4^2 + 3^2')) + ' = 5'), '세 점 A′, P, B 가 한 직선 위에 있을 때 가장 짧다.']], a: '5',
        ask: ['이때 점 P 의 x좌표는?', '직선 ' + IT('A′B') + ' 는 ' + NB('y = ' + fr('3', '4') + 'x − 1') + ' 이다. y = 0 을 넣으면 ' + NB('x = ' + fr('4', '3')) + ' 이다.'] },
      { k: 'walk', h: '평행이동과 대칭이동을 잇달아', q: '점 (2, −1) 을 x축의 방향으로 −3 만큼, y축의 방향으로 2 만큼 평행이동한 다음 원점에 대하여 대칭이동한 점의 좌표는?',
        steps: [['평행이동: (2 − 3, −1 + 2) = (−1, 1)', '점의 좌표에는 옮긴 만큼을 그대로 더한다.'], ['원점에 대하여 대칭이동: (1, −1)', '두 좌표의 부호를 모두 바꾼다.', ['zplane', { x: [-3, 4], y: [-2.3, 2.3], eq: 1, grid: 1, xt: [], yt: [], sg: [[2, -1, -.9, .93, 'r', 0, 1.8, 1], [-1, 1, .9, -.9, 'b', 1, 1.8, 1]], ps: [[2, -1, '(2, −1)', 'se', 'k'], [-1, 1, '(−1, 1)', 'nw', 'r'], [1, -1, '(1, −1)', 's', 'b']] }]]], a: '(1, −1)',
        ask: ['순서를 바꾸면 같은 점이 될까?', '아니다. 먼저 원점에 대하여 대칭이동하면 (−2, 1), 그다음 평행이동하면 (−5, 3) 이다. 이동은 순서대로 한다.'] },
      { k: 'trap', h: '두 점을 모두 뒤집기',
        t0: ['두 점 A(0, 1), <i>B</i>(4, 2) 와 x축 위의 점 P 에 대하여 ' + NB(IT('AP') + ' + ' + IT('PB')) + ' 의 최솟값을 구하는 문제다. 그림에서 붉은 점선은 두 점을 모두 뒤집은 것이고, 초록색 선분은 A 만 뒤집은 것이다.'],
        f: ['zplane', { x: [-1.5, 5.5], y: [-2.9, 3.2], eq: 1, grid: 1, xt: [], yt: [], sg: [[0, 1, 4, 2, 'b', 0, 2.2], [0, -1, 4, -2, 'r', 1, 2.2], [0, -1, 4, 2, 'g', 0, 2.2]], ps: [[0, 1, 'A', 'nw', 'b'], [4, 2, 'B', 'ne', 'b'], [0, -1, 'A′', 'sw', 'r'], [4, -2, 'B′', 'se', 'r']] }],
        bad: '최솟값을 구하려고 A, B 를 둘 다 x축에 대하여 대칭이동한 다음 두 점 사이의 거리를 구한다.',
        good: '둘 다 뒤집으면 처음 두 점 사이의 거리와 같은 값이 나온다. 그것은 x축을 들르지 않는 길이다. 한 점만 뒤집어야 x축을 건너는 곧은 선분이 생긴다.' }
    ] };

  Z3N.set2 = { id: 'set2', n: '집합의 포함 관계와 연산', s: '벤 다이어그램에 수를 적어 넣는다', ty: ['seq', 'sbtw', 'sany', 'sdiff', 'smax', 'sreal'], chk: ['Z3.seq', 'Z3.sbtw', 'Z3.sany', 'Z3.sdiff', 'Z3.smax', 'Z3.sreal'],
    gist: { f: ['znest', { big: 'B', small: 'A', st: '', bt: '' }], box: ['A \u2282 B 이고 B \u2282 A 이면 A = B', 'A \u2282 B 와 같은 말: A ∩ B = A,  A ∪ B = B,  A − B = ∅', 'A − B = A ∩ B<sup>C</sup>', 'A \u2282 X \u2282 B 인 집합 X 의 개수: ' + NB('2<sup>n(B) − n(A)</sup>')], t: ['집합의 문제는 벤 다이어그램을 그리고 칸마다 원소나 원소의 개수를 적으면 풀린다.'] },
    cards: [
      { k: 'rule', h: '부분집합과 서로 같은 집합',
        f: ['znest', { big: 'B', small: 'A', st: '1|2', bt: '3' }],
        cap: 'A = {1, 2},  B = {1, 2, 3}',
        rh: ['말', '뜻'], rows: [['A \u2282 B<br>(A 는 B 의 부분집합)', 'A 의 모든 원소가 B 에 속한다'], ['A = B<br>(서로 같다)', 'A \u2282 B 이고 B \u2282 A 다'], ['A 는 B 의 진부분집합', 'A \u2282 B 이고 A ≠ B 다']],
        t: ['그림에서 A 는 B 의 부분집합이고, 3 이 B 에만 있으므로 진부분집합이다.', '공집합 ∅ 은 모든 집합의 부분집합이고, 모든 집합은 자기 자신의 부분집합이다. 곧 ∅ \u2282 A, A \u2282 A 다.'] },
      { k: 'walk', h: '두 집합이 서로 같을 때', q: '두 집합 A = {1, 3, a + 2}, B = {1, b, 5} 에 대하여 A = B 일 때, 상수 a, b 의 값은?',
        steps: [['두 집합의 원소가 모두 같다', 'A = B 이면 A 의 원소는 모두 B 에, B 의 원소는 모두 A 에 있다.'], ['b = 3', 'A 의 원소 3 이 B 에 있어야 한다. B 에서 1, 5 가 아닌 자리는 b 뿐이다.'], ['a + 2 = 5 에서 a = 3', 'B 의 원소 5 가 A 에 있어야 한다. A 에서 남은 자리는 a + 2 다.']], a: 'a = 3, b = 3' },
      { k: 'rule', h: '집합의 연산 법칙',
        rh: ['법칙', '식'], rows: [['교환법칙', 'A ∪ B = B ∪ A<br>A ∩ B = B ∩ A'], ['결합법칙', NB('(A ∪ B) ∪ C') + ' ' + NB('= A ∪ (B ∪ C)') + '<br>' + NB('(A ∩ B) ∩ C') + ' ' + NB('= A ∩ (B ∩ C)')], ['분배법칙', NB('A ∩ (B ∪ C)') + ' ' + NB('= (A ∩ B) ∪ (A ∩ C)') + '<br>' + NB('A ∪ (B ∩ C)') + ' ' + NB('= (A ∪ B) ∩ (A ∪ C)')], ['여집합, 차집합', '(A<sup>C</sup>)<sup>C</sup> = A<br>A − B = A ∩ B<sup>C</sup>']],
        ex: ['(A − B) ∪ (A ∩ B) 를 간단히 하기', '(A ∩ B<sup>C</sup>) ∪ (A ∩ B)', '= A ∩ (B<sup>C</sup> ∪ B) = A ∩ U = A'],
        t: ['차집합은 A − B = A ∩ B<sup>C</sup> 로 고쳐 쓴 다음 법칙을 쓴다. 예에서는 분배법칙을 거꾸로 써서 A 로 묶었다.', 'U 는 전체집합이다. A ∪ A<sup>C</sup> = U, A ∩ A<sup>C</sup> = ∅ 이다.'] },
      { k: 'see', h: '서로소',
        f: Z3DJ, ctl: { k: 'tabs', o: ['서로소다', '서로소가 아니다'], v: 0 },
        cap: function (v) { return v ? 'A = {1, 2, 3},  B = {3, 4, 5}' : 'A = {1, 2},  B = {4, 5}'; },
        t: ['두 집합에 함께 속하는 원소가 하나도 없을 때, 곧 A ∩ B = ∅ 일 때 A 와 B 는 <b>서로소</b>라고 한다.', '서로소이면 겹치는 부분이 비어 있으므로 ' + NB('n(A ∪ B) = n(A) + n(B)') + ' 다. A 와 A<sup>C</sup>, A − B 와 B 는 언제나 서로소다.'] },
      { k: 'rule', h: 'A \u2282 B 를 연산으로 쓰면',
        f: ['znest', { U: 'U', big: 'B', small: 'A', st: '', bt: '', hl: 'small' }],
        rh: ['식', '까닭'], rows: [['A ∩ B = A', '겹치는 부분이 A 전체다'], ['A ∪ B = B', '합쳐도 B 그대로다'], ['A − B = ∅', 'A 에서 B 의 원소를 빼면 남는 것이 없다'], ['B<sup>C</sup> \u2282 A<sup>C</sup>', 'B 의 밖에 있으면 A 의 밖에도 있다']],
        t: ['네 식은 모두 A \u2282 B 와 같은 말이다. 문제에 A ∪ B = B 가 주어지면 A \u2282 B 로 바꾸어 읽는다.'] },
      { k: 'walk', h: '두 집합 사이에 끼인 집합의 개수', q: '두 집합 A = {1, 2}, B = {1, 2, 3, 4, 5} 에 대하여 A \u2282 X \u2282 B 를 만족시키는 집합 X 의 개수는?',
        f: ['zballs', { it: [['b', '1'], ['b', '2'], ['y', '3'], ['y', '4'], ['y', '5']], cap: '1, 2 는 반드시 넣는다. 3, 4, 5 는 넣거나 뺀다' }],
        steps: [['X 는 1, 2 를 반드시 원소로 가진다', 'A \u2282 X 이기 때문이다.'], ['X 의 원소는 1, 2, 3, 4, 5 가운데에서만 고른다', 'X \u2282 B 이기 때문이다.'], ['3, 4, 5 를 각각 넣거나 빼거나: 2 × 2 × 2 = 8', '고를 것이 남은 원소는 3개다. 원소마다 2가지다.']], a: '8',
        ask: ['X 가운데 원소가 가장 적은 것과 가장 많은 것은?', '{1, 2} 와 {1, 2, 3, 4, 5} 다. A 와 B 자신도 X 가 될 수 있다.'] },
      { k: 'walk', h: '적어도 하나를 원소로 갖는 부분집합', q: '집합 A = {1, 2, 3, 4, 5} 의 부분집합 가운데 1 또는 2 를 원소로 갖는 것의 개수는?',
        steps: [['전체 부분집합: 2<sup>5</sup> = 32', '원소 5개를 각각 넣거나 뺀다.'], ['1 도 2 도 없는 부분집합: 2<sup>3</sup> = 8', '“1 또는 2 를 갖는다” 의 반대는 “둘 다 없다” 이다. {3, 4, 5} 의 부분집합의 개수와 같다.'], ['32 − 8 = 24', '전체에서 뺀다.']], a: '24' },
      { k: 'walk', h: '원소의 개수의 최댓값과 최솟값', q: '전체집합 U 의 두 부분집합 A, B 에 대하여 n(U) = 20, n(A) = 12, n(B) = 11 일 때, n(A ∩ B) 의 최댓값과 최솟값은?',
        f: Z3NMM, ctl: { k: 'tabs', o: ['가장 많이 겹칠 때', '가장 적게 겹칠 때'], v: 0 },
        steps: [['최댓값: 11', 'B 가 A 안에 통째로 들어갈 때 가장 많이 겹친다. 겹치는 부분은 작은 쪽인 B 전체다.'], ['n(A ∪ B) = 12 + 11 − n(A ∩ B) ≤ 20', '합집합은 전체집합을 넘을 수 없다.'], ['n(A ∩ B) ≥ 3', '23 − n(A ∩ B) ≤ 20 을 푼다.'], ['최솟값: 3', 'A ∪ B = U 일 때다.']], a: '최댓값 11, 최솟값 3' },
      { k: 'walk', h: '조사한 결과에서 사람 수 찾기', q: '학생 30명 가운데 축구를 좋아하는 학생이 18명, 농구를 좋아하는 학생이 15명, 둘 다 좋아하지 않는 학생이 4명이다. 둘 다 좋아하는 학생은 몇 명인가?',
        f: ['zvenn', { U: 'U', A: 'A', B: 'B', a: '11', ab: '7', b: '8', out: '4', hl: 'ab' }],
        steps: [['n(A ∪ B) = 30 − 4 = 26', '축구를 좋아하는 학생의 집합을 A, 농구를 좋아하는 학생의 집합을 B 라 한다. 둘 다 좋아하지 않는 4명은 A ∪ B 의 밖에 있다.'], ['26 = 18 + 15 − n(A ∩ B)', 'n(A ∪ B) = n(A) + n(B) − n(A ∩ B) 에 넣는다.'], ['n(A ∩ B) = 7', '']], a: '7명',
        ask: ['축구만 좋아하는 학생은?', '18 − 7 = 11명이다. n(A − B) = n(A) − n(A ∩ B) 다.'] },
      { k: 'trap', h: '원소와 부분집합의 기호',
        bad: '집합 A = {1, 2} 에 대하여 {1} ∈ A 이고 1 \u2282 A 다.',
        good: '∈ 는 원소와 집합 사이에, \u2282 는 집합과 집합 사이에 쓴다. 1 은 A 의 원소이므로 1 ∈ A, {1} 은 A 의 부분집합이므로 {1} \u2282 A 다.' }
    ] };

  // ════════ Z3 공통수학2 보충 2: 명제 · 절대부등식 · 함수 · 유리함수 · 무리함수 ════════
  var S2 = '<sup>2</sup>';
  var Z3NEG = function (v) { return ['znum', v ? { min: -1, max: 6, seg: [[-4, 1, 'r', 0, 0, 'x ≤ 1'], [4, 9, 'r', 0, 0, 'x ≥ 4']] } : { min: -1, max: 6, seg: [[1, 4, 'b', 1, 1, '1 < x < 4']] }]; };
  var Z3R2 = function (x) { return Math.abs(x - 2) < .03 ? NaN : 2 / (x - 2) + 2; };
  var Z3R3 = function (x) { return Math.abs(x - 1) < .03 ? NaN : 2 / (x - 1) + 3; };
  var Z3RG = function (sym) { return ['zplane', { x: [-2, 6], y: [-2, 6], h: 240, grid: 1, xt: [2], yt: [2], fs: (sym ? [{ f: function (x) { return x; }, c: 'g', d: 1, w: 1.5 }, { f: function (x) { return -x + 4; }, c: 'g', d: 1, w: 1.5 }] : []).concat([{ f: Z3R2, c: 'b', w: 2.4 }]), sg: [[2, -2, 2, 6, 'r', 1, 1.4], [-2, 2, 6, 2, 'r', 1, 1.4]], ps: sym ? [[2, 2, '', 'n', 'r']] : [], tx: sym ? [[3.6, 2.5, '(2, 2)', { c: 'r', z: 12 }]] : [] }]; };
  var Z3IL = function (v) { var k = [1, 0, -1][v]; return ['zplane', { x: [-1.5, 6], y: [-1.6, 6], h: 226, grid: 1, xt: [1], yt: [2], fs: [{ f: function (x) { return x < 0 ? NaN : 2 * Math.sqrt(x); }, a: 0, b: 6, c: 'b', w: 2.5 }, { f: function (x) { return x + k; }, c: 'r', w: 2 }], ps: v === 0 ? [[1, 2, '', 'n', 'r']] : v === 1 ? [[0, 0, '', 'n', 'r'], [4, 4, '', 'n', 'r']] : [[5.83, 4.83, '', 'n', 'r']] }]; };

  Z3N.prop2 = { id: 'prop2', n: '명제의 활용', s: '진리집합을 수직선에 그려 놓고 견준다', ty: ['pneg', 'pcex', 'psuf2'], chk: ['Z3.pneg', 'Z3.pcex', 'Z3.psuf2'],
    gist: { box: ['“p 그리고 q” 의 부정: “~p 또는 ~q”', '“모든 x 에 대하여 p” 의 부정: “어떤 x 에 대하여 ~p”', '반례: 가정은 만족시키지만 결론은 만족시키지 않는 예', 'p 가 q 이기 위한 충분조건: P \u2282 Q'], t: ['P, Q 는 두 조건 p, q 의 진리집합이다. 범위로 주어진 조건은 수직선 위에 그려서 포함 관계를 본다.'] },
    cards: [
      { k: 'rule', h: '조건의 부정',
        f: Z3NEG, ctl: { k: 'tabs', o: ['p: 1 < x < 4', '~p'], v: 0 },
        rh: ['조건', '부정'], rows: [['x = a', 'x ≠ a'], ['x &gt; a', 'x ≤ a'], ['p 그리고 q', '~p 또는 ~q'], ['p 또는 q', '~p 그리고 ~q'], ['a &lt; x &lt; b', 'x ≤ a 또는 x ≥ b']],
        t: ['부정은 진리집합의 여집합이다. “크다” 의 부정은 “작다” 가 아니라 “작거나 같다” 이다. 경계의 수가 어느 쪽에 들어가는지 본다.', '“1 &lt; x &lt; 4” 는 “x &gt; 1 그리고 x &lt; 4” 다. 부정하면 “그리고” 가 “또는” 으로 바뀐다. 집합의 드모르간의 법칙과 같다.'] },
      { k: 'walk', h: '“모든” 이 붙은 명제의 부정', q: '명제 “모든 실수 x 에 대하여 ' + T('x^2 > 0') + ' 이다.” 의 부정을 말하고, 부정의 참, 거짓을 판별하면?',
        steps: [['“모든” 을 “어떤” 으로 바꾼다', '모든 x 가 그렇다는 말의 부정은, 그렇지 않은 x 가 있다는 말이다.'], [T('x^2 > 0') + ' 을 ' + T('x^2 ≤ 0') + ' 으로 바꾼다', '조건도 부정한다.'], ['부정: “어떤 실수 x 에 대하여 ' + T('x^2 ≤ 0') + ' 이다.”', ''], ['참이다', 'x = 0 이면 ' + T('0^2 ≤ 0') + ' 이다. “어떤” 이 붙은 명제는 맞는 예가 하나만 있으면 참이다.']], a: '부정: “어떤 실수 x 에 대하여 ' + T('x^2 ≤ 0') + ' 이다.” 참',
        ask: ['처음 명제는 참일까?', '거짓이다. x = 0 이 반례다. 명제와 그 부정은 참, 거짓이 반대다.'] },
      { k: 'walk', h: '역과 대우의 참, 거짓', q: '명제 “x = 2 이면 ' + T('x^2 = 4') + ' 이다.” 의 역과 대우의 참, 거짓을 각각 판별하면?',
        steps: [['명제: 참', T('2^2 = 4') + ' 이다.'], ['역: “' + T('x^2 = 4') + ' 이면 x = 2 이다.”', '가정과 결론의 자리를 바꾼다.'], ['역은 거짓', 'x = −2 가 반례다. ' + T('(−2)^2 = 4') + ' 이지만 x = 2 가 아니다.'], ['대우: “' + T('x^2 ≠ 4') + ' 이면 x ≠ 2 이다.”', '자리를 바꾸고 둘 다 부정한다.'], ['대우는 참', '명제와 그 대우는 참, 거짓이 같다. 명제가 참이므로 대우도 참이다.']], a: '역은 거짓, 대우는 참' },
      { k: 'walk', h: '명제가 참이 되도록 하는 상수', q: '두 조건 p: |x − 1| ≤ 2, q: x ≤ a 에 대하여 명제 p → q 가 참이 되도록 하는 실수 a 의 최솟값은?',
        f: ['znum', { min: -3, max: 6, seg: [[-1, 3, 'b', 0, 0, 'p', 0], [-6, 3, 'r', 0, 0, 'q (a = 3 일 때)', 1]] }],
        steps: [['p: −1 ≤ x ≤ 3', '|x − 1| ≤ 2 를 푼다. −2 ≤ x − 1 ≤ 2 다.'], ['P \u2282 Q', '명제 p → q 가 참이면 p 의 진리집합 P 가 q 의 진리집합 Q 에 포함된다.'], ['a ≥ 3', 'P 의 오른쪽 끝 3 이 Q 안에 들어가야 한다. a = 3 이어도 3 ≤ 3 이므로 들어간다.'], ['최솟값은 3', '']], a: '3' },
      { k: 'walk', h: '충분조건이 되도록 하는 정수의 개수', q: '두 조건 p: 1 &lt; x &lt; 4, q: a &lt; x &lt; a + 5 에 대하여 p 가 q 이기 위한 충분조건이 되도록 하는 정수 a 의 개수는?',
        f: ['znum', { min: -2, max: 7, seg: [[1, 4, 'b', 1, 1, 'p', 0], [0, 5, 'r', 1, 1, 'q (a = 0 일 때)', 1]] }],
        steps: [['P \u2282 Q', 'p 가 q 이기 위한 충분조건이면 p ⇒ q 다. p 의 범위가 q 의 범위 안에 들어간다.'], ['a ≤ 1', '왼쪽 끝을 견준다. a = 1 이면 두 범위의 왼쪽 끝이 같고, 둘 다 1 을 포함하지 않으므로 된다.'], ['a + 5 ≥ 4 에서 a ≥ −1', '오른쪽 끝을 견준다.'], ['−1 ≤ a ≤ 1', ''], ['정수 a 는 −1, 0, 1 의 3개', '']], a: '3' },
      { k: 'walk', h: '귀류법으로 증명하기', q: rt('2') + ' 가 유리수가 아님을 이용하여 ' + NB(rt('2') + ' + 1') + ' 이 유리수가 아님을 증명하면?',
        steps: [[NB(rt('2') + ' + 1') + ' 이 유리수라고 가정한다', '귀류법은 결론을 부정하는 데에서 시작한다.'], [NB(rt('2') + ' + 1 = r') + ' (r 는 유리수)', '가정을 식으로 쓴다.'], [NB(rt('2') + ' = r − 1'), '1 을 옮긴다.'], ['r − 1 은 유리수다', '유리수에서 유리수를 빼면 유리수다. 그러면 ' + rt('2') + ' 가 유리수가 된다.'], ['모순이다', rt('2') + ' 는 유리수가 아니다. 가정이 틀렸으므로 ' + NB(rt('2') + ' + 1') + ' 은 유리수가 아니다.']], a: '증명 끝' },
      { k: 'trap', h: '반례가 아닌 것',
        bad: '명제 “x &gt; 1 이면 x &gt; 3 이다.” 가 거짓임을 보이는 반례로 x = 0 을 든다.',
        good: 'x = 0 은 가정 x &gt; 1 부터 만족시키지 않는다. 반례는 가정은 만족시키고 결론은 만족시키지 않는 예다. x = 2 는 2 &gt; 1 이지만 2 &gt; 3 이 아니므로 반례다. 진리집합으로는 P 에 속하고 Q 에 속하지 않는 원소다.' }
    ] };

  Z3N.ineq2 = { id: 'ineq2', n: '절대부등식의 활용', s: '빼서 0 이상임을 보이고, 곱이 일정한 짝을 찾는다', ty: ['amx', 'amprod', 'amfence'], chk: ['Z3.amx', 'Z3.amprod', 'Z3.amfence'],
    gist: { box: ['A ≥ B 의 증명: A − B ≥ 0 을 보인다', '실수 a 에 대하여 ' + NB('a' + S2 + ' ≥ 0') + ', ' + NB('|a|' + S2 + ' = a' + S2), 'a &gt; 0, b &gt; 0 일 때 ' + NB('a + b ≥ 2' + rt('ab')) + ' (등호는 a = b 일 때)'], t: ['합의 최솟값을 구할 때는 곱했을 때 문자가 사라지는 두 양수를 찾는다.'] },
    cards: [
      { k: 'rule', h: '부등식을 증명하는 방법',
        rh: ['보일 것', '방법'], rows: [['A ≥ B', 'A − B ≥ 0 을 보인다'], ['A ≥ 0, B ≥ 0 일 때 A ≥ B', NB('A' + S2 + ' − B' + S2 + ' ≥ 0') + ' 을 보인다'], ['(실수)' + S2 + ' ≥ 0', '완전제곱식으로 고친다']],
        ex: [T('a^2 + b^2 ≥ 2ab 의 증명'), T('a^2 + b^2 − 2ab = (a − b)^2 ≥ 0'), '등호는 a = b 일 때 성립한다.'],
        t: ['모든 실수에 대하여 성립하는 부등식을 <b>절대부등식</b>이라고 한다. 증명할 때는 등호가 언제 성립하는지도 함께 적는다.', '근호나 절댓값 기호가 있으면 두 번째 방법을 쓴다. 양변이 모두 0 이상일 때는 제곱해서 견주어도 크기의 순서가 바뀌지 않는다.'] },
      { k: 'walk', h: '완전제곱식으로 고쳐 증명하기', q: '실수 a, b 에 대하여 ' + T('a^2 − ab + b^2 ≥ 0') + ' 임을 증명하면?',
        steps: [[NB(T('a^2 − ab + b^2 = ') + '(a − ' + fr('b', '2') + ')' + S2 + ' + ' + fr('3', '4') + 'b' + S2), 'a 에 대한 이차식으로 보고 완전제곱식으로 고친다. ' + NB('(a − ' + fr('b', '2') + ')' + S2 + T(' = a^2 − ab + ') + fr('1', '4') + 'b' + S2) + ' 이므로 ' + NB(fr('3', '4') + 'b' + S2) + ' 이 남는다.'], [NB('(a − ' + fr('b', '2') + ')' + S2 + ' ≥ 0') + ', ' + NB(fr('3', '4') + 'b' + S2 + ' ≥ 0'), '실수를 제곱한 수는 0 이상이다.'], [T('a^2 − ab + b^2 ≥ 0'), '0 이상인 두 수의 합은 0 이상이다.']], a: '증명 끝',
        ask: ['등호는 언제 성립할까?', '두 제곱이 모두 0 일 때다. ' + NB('a − ' + fr('b', '2') + ' = 0') + ' 이고 b = 0 이므로 a = b = 0 일 때다.'] },
      { k: 'walk', h: '절댓값이 있는 부등식의 증명', q: '실수 a, b 에 대하여 |a| + |b| ≥ |a + b| 임을 증명하면?',
        steps: [['양변이 모두 0 이상이다', '절댓값은 0 이상이다. 그래서 양변을 제곱한 것끼리 견주면 된다.'], [NB('(|a| + |b|)' + S2 + ' − |a + b|' + S2), '제곱의 차를 계산한다.'], [NB(T('= a^2 + 2|a||b| + b^2 − (a^2 + 2ab + b^2)')), NB('|a|' + S2 + ' = a' + S2) + ', ' + NB('|a + b|' + S2 + ' = (a + b)' + S2) + ' 을 쓴다.'], ['= 2(|ab| − ab) ≥ 0', '|a||b| = |ab| 다. 어떤 실수도 자기 절댓값보다 크지 않으므로 |ab| ≥ ab 다.'], ['|a| + |b| ≥ |a + b|', '']], a: '증명 끝',
        ask: ['등호는 언제 성립할까?', '|ab| = ab 일 때, 곧 ab ≥ 0 일 때다. a 와 b 의 부호가 같거나 둘 중 하나가 0 이면 된다.'] },
      { k: 'walk', h: '합의 최솟값', q: 'x &gt; 0 일 때, ' + NB('x + ' + fr('9', 'x')) + ' 의 최솟값은?',
        f: ['zplane', { x: [-1, 10], y: [-1.2, 13], h: 214, xt: [3], yt: [6], fs: [{ f: function (x) { return x + 9 / x; }, a: .76, b: 9.8, c: 'b', w: 2.4 }], sg: [[3, 0, 3, 6, 'r', 1, 1.4], [0, 6, 3, 6, 'r', 1, 1.4]], ps: [[3, 6, '', 'n', 'r']] }],
        steps: [['x &gt; 0, ' + NB(fr('9', 'x') + ' &gt; 0'), '두 수가 모두 양수인지 먼저 확인한다.'], [NB('x + ' + fr('9', 'x') + ' ≥ 2' + rt('x × ' + fr('9', 'x'))), '산술평균과 기하평균의 관계다. 두 수를 곱하면 x 가 약분되어 9 만 남는다.'], [NB('= 2' + rt('9') + ' = 6'), ''], ['최솟값은 6', '등호는 ' + NB('x = ' + fr('9', 'x')) + ', 곧 x = 3 일 때 성립한다. x = 3 은 x &gt; 0 을 만족시킨다.']], a: '6',
        ask: ['그래프에서는 어떻게 보일까?', NB('y = x + ' + fr('9', 'x')) + ' 의 그래프는 x &gt; 0 에서 x = 3 일 때 가장 낮고, 그때의 높이가 6 이다.'] },
      { k: 'walk', h: '곱을 전개한 다음 쓰기', q: 'a &gt; 0, b &gt; 0 일 때, ' + NB('(a + ' + fr('1', 'b') + ')(b + ' + fr('4', 'a') + ')') + ' 의 최솟값은?',
        steps: [[NB('= ab + 4 + 1 + ' + fr('4', 'ab')), '먼저 전개한다. ' + NB('a × ' + fr('4', 'a') + ' = 4') + ', ' + NB(fr('1', 'b') + ' × b = 1') + ' 이다.'], [NB('= ab + ' + fr('4', 'ab') + ' + 5'), '수끼리 모은다.'], [NB('≥ 2' + rt('ab × ' + fr('4', 'ab')) + ' + 5'), NB('ab') + ' 와 ' + NB(fr('4', 'ab')) + ' 는 모두 양수이고 곱이 4 로 일정하다.'], ['= 4 + 5 = 9', '']], a: '9',
        ask: ['등호는 언제 성립할까?', NB('ab = ' + fr('4', 'ab')) + ', 곧 ab = 2 일 때다.'] },
      { k: 'walk', h: '넓이가 정해진 직사각형', q: '넓이가 16 ' + UPS('m') + S2 + ' 인 직사각형 모양의 꽃밭의 둘레의 길이의 최솟값은?',
        steps: [['가로를 x ' + UPS('m') + ', 세로를 y ' + UPS('m') + ' 라 하면 xy = 16', 'x &gt; 0, y &gt; 0 이다.', ['zgeo', { h: 150, P: { A: [70, 116], B: [230, 116], C: [230, 34], D: [70, 34] }, poly: [['ABCD', 'k', 'b']], len: [['AB', 'x', 'b', 1, 15], ['BC', 'y', 'b', 1, 15]], tx: [[150, 80, '넓이 16', { z: 12 }]] }]], [NB('x + y ≥ 2' + rt('xy') + ' = 8'), '곱이 16 으로 일정하므로 합의 최솟값을 구할 수 있다.'], ['둘레의 길이: 2(x + y) ≥ 16', ''], ['최솟값은 16 ' + UPS('m'), '등호는 x = y = 4 일 때 성립한다.']], a: '16 ' + UPS('m'),
        ask: ['이때 꽃밭은 어떤 모양일까?', '한 변의 길이가 4 ' + UPS('m') + ' 인 정사각형이다. 넓이가 같은 직사각형 가운데 정사각형의 둘레가 가장 짧다.'] },
      { k: 'trap', h: '따로따로 쓰고 곱하기',
        bad: 'x &gt; 0 일 때 ' + NB('x + ' + fr('1', 'x') + ' ≥ 2') + ', ' + NB('x + ' + fr('4', 'x') + ' ≥ 4') + ' 이므로 ' + NB('(x + ' + fr('1', 'x') + ')(x + ' + fr('4', 'x') + ')') + ' 의 최솟값은 8 이다.',
        good: '첫째 식의 등호는 x = 1 일 때, 둘째 식의 등호는 x = 2 일 때 성립한다. 두 등호가 동시에 성립하지 않으므로 8 이 되는 x 는 없다. 전개하면 ' + NB(T('x^2 + ') + fr('4', T('x^2')) + ' + 5 ≥ 4 + 5 = 9') + ' 이고, 등호는 ' + NB(T('x^2 = 2')) + ' 일 때 성립한다. 최솟값은 9 다.' }
    ] };

  Z3N.func2 = { id: 'func2', n: '함수의 활용', s: '개수를 세고, 합성하고, 거꾸로 돌린다', ty: ['fcnt', 'fbij', 'fsub', 'finv2', 'finvc', 'fxsec'], chk: ['Z3.fcnt', 'Z3.fbij', 'Z3.fsub', 'Z3.finv2', 'Z3.finvc', 'Z3.fxsec'],
    gist: { box: ['(g ∘ f)(x) = g(f(x)).  g ∘ f 와 f ∘ g 는 다를 수 있다.', '역함수 구하기: y = f(x) 를 x 에 대하여 푼 다음 x 와 y 를 바꾼다.', NB('(g ∘ f)' + pw('', '−1') + ' = ' + FI + ' ∘ g' + pw('', '−1')), 'y = f(x) 와 ' + NB('y = ' + FI + '(x)') + ' 의 그래프는 직선 y = x 에 대하여 대칭'], t: ['역함수는 일대일대응일 때만 있다.'] },
    cards: [
      { k: 'rule', h: '서로 같은 함수',
        f: Z2SYN(['−1', '0', '1'], ['f(x) = x', 'g(x) = x^3'], [['−1', '0', '1'], ['−1', '0', '1']], function () { return false; }, { cw: 52, lw: 92, tl: 'x' }),
        cap: '정의역이 {−1, 0, 1} 인 두 함수',
        t: ['두 함수 f, g 의 정의역과 공역이 각각 같고, 정의역의 모든 원소 x 에 대하여 f(x) = g(x) 일 때 두 함수는 <b>서로 같다</b>고 하고 f = g 로 쓴다.', '식의 모양이 달라도 함숫값이 모두 같으면 같은 함수다. 표의 두 함수는 식은 다르지만 정의역 {−1, 0, 1} 에서 서로 같다. 정의역이 실수 전체이면 f(2) = 2, g(2) = 8 이므로 서로 다르다.'] },
      { k: 'walk', h: '함수의 개수', q: '두 집합 X = {1, 2, 3}, Y = {4, 5, 6, 7} 에 대하여 X 에서 Y 로의 함수의 개수와 일대일함수의 개수는?',
        f: ['zrow', { rows: [{ it: ['4', '×', '4', '×', '4', '=', '64'], gap: 30, box: 0, grp: [[0, 0, 'f(1)', 'b'], [2, 2, 'f(2)', 'b'], [4, 4, 'f(3)', 'b']] }, { it: ['4', '×', '3', '×', '2', '=', '24'], gap: 30, grp: [[0, 0, 'f(1)', 'r'], [2, 2, 'f(2)', 'r'], [4, 4, 'f(3)', 'r']] }] }],
        steps: [['함수: 4 × 4 × 4 = 64', 'f(1), f(2), f(3) 을 각각 Y 의 원소 4개 가운데에서 고른다. 같은 값을 여러 번 골라도 된다.'], ['일대일함수: 4 × 3 × 2 = 24', '함숫값이 서로 달라야 한다. f(1) 은 4가지, f(2) 는 남은 3가지, f(3) 은 남은 2가지다.']], a: '함수 64, 일대일함수 24',
        ask: ['상수함수의 개수는?', '모든 x 에 같은 값 하나를 대응시킨다. 그 값을 Y 에서 고르는 4가지다.'] },
      { k: 'walk', h: '일대일대응이 되게 하는 상수', q: '정의역이 {x | 1 ≤ x ≤ 3}, 공역이 {y | 2 ≤ y ≤ 8} 인 함수 f(x) = ax + b 가 일대일대응일 때, 상수 a, b 의 값은? (단, a &gt; 0)',
        f: ['zplane', { x: [-1, 5], y: [-1, 9.6], h: 220, grid: 1, xt: [1, 3], yt: [2, 8], fs: [{ f: function (x) { return 3 * x - 1; }, a: 1, b: 3, c: 'b', w: 2.8 }], sg: [[1, 0, 1, 2, 'r', 1, 1.3], [0, 2, 1, 2, 'r', 1, 1.3], [3, 0, 3, 8, 'r', 1, 1.3], [0, 8, 3, 8, 'r', 1, 1.3]], ps: [[1, 2, '', 'n', 'b'], [3, 8, '', 'n', 'b']] }],
        steps: [['치역이 공역과 같아야 한다', '일대일대응은 일대일함수이면서 치역과 공역이 같은 함수다. 직선은 기울기가 0 이 아니면 일대일함수다.'], ['f(1) = 2, f(3) = 8', 'a &gt; 0 이면 x 가 커질 때 함숫값도 커진다. 정의역의 양 끝이 공역의 양 끝에 대응한다.'], ['a + b = 2, 3a + b = 8', ''], ['a = 3, b = −1', '두 식을 빼면 2a = 6 이다.']], a: 'a = 3, b = −1',
        ask: ['a &lt; 0 이라면?', 'x 가 커질 때 함숫값이 작아지므로 f(1) = 8, f(3) = 2 다. a = −3, b = 11 이다.'] },
      { k: 'rule', h: '합성함수의 성질',
        rh: ['성질', '식'], rows: [['교환법칙은 성립하지 않는다', 'g ∘ f 와 f ∘ g 는 다를 수 있다'], ['결합법칙은 성립한다', NB('(h ∘ g) ∘ f = h ∘(g ∘ f)')], ['항등함수 I 와 합성하면 그대로다', 'f ∘ I = I ∘ f = f']],
        ex: ['f(x) = x + 1, g(x) = 2x', '(g ∘ f)(x) = g(x + 1) = 2x + 2', '(f ∘ g)(x) = f(2x) = 2x + 1'],
        t: ['(g ∘ f)(x) 는 x 를 f 에 먼저 넣고, 나온 값을 g 에 넣는다. 오른쪽에 적힌 함수부터 계산한다.', '예에서 1 을 더하고 2배 한 것과 2배 하고 1 을 더한 것은 다르다. 그래서 합성하는 순서를 바꾸면 안 된다.'] },
      { k: 'walk', h: '합성함수에서 한 함수 찾기', q: '함수 f(x) = 2x − 1 에 대하여 (f ∘ g)(x) = 4x + 3 을 만족시키는 함수 g(x) 는?',
        steps: [['f(g(x)) = 2g(x) − 1', 'f 의 x 자리에 g(x) 를 통째로 넣는다.'], ['2g(x) − 1 = 4x + 3', '주어진 식과 같다고 놓는다.'], ['g(x) = 2x + 2', '2g(x) = 4x + 4 다.']], a: 'g(x) = 2x + 2',
        ask: ['(h ∘ f)(x) = 4x + 3 을 만족시키는 함수 h(x) 는?', '2x − 1 = t 로 놓으면 ' + NB('x = ' + fr('t + 1', '2')) + ' 이다. h(t) = 2(t + 1) + 3 = 2t + 5 이므로 h(x) = 2x + 5 다.'] },
      { k: 'walk', h: '역함수 구하기', q: '함수 y = 2x − 2 의 역함수는?',
        f: ['zplane', { x: [-3, 5], y: [-3, 5], eq: 1, grid: 1, xt: [1, 2], yt: [1, 2], fs: [{ f: function (x) { return x; }, c: 'g', d: 1, w: 1.3 }, { f: function (x) { return 2 * x - 2; }, c: 'b', w: 2.3 }, { f: function (x) { return x / 2 + 1; }, c: 'r', w: 2.3 }], ps: [[2, 2, '', 'n', 'g']], tx: [[3.1, 4.6, 'y = 2x − 2', { c: 'b', a: 'e', z: 12 }], [4.9, 2.35, '역함수', { c: 'r', a: 'e', z: 12 }]] }],
        steps: [['일대일대응이다', '기울기가 0 이 아닌 일차함수는 실수 전체에서 일대일대응이다. 역함수가 있다.'], [NB('x = ' + fr('y + 2', '2')), 'y = 2x − 2 를 x 에 대하여 푼다. 2x = y + 2 다.'], [NB('y = ' + fr('1', '2') + 'x + 1'), 'x 와 y 를 서로 바꾼다. 함수는 x 를 넣는 문자로 쓰기 때문이다.']], a: NB('y = ' + fr('1', '2') + 'x + 1'),
        ask: ['두 그래프는 어떤 사이일까?', '직선 y = x 에 대하여 대칭이다. x 와 y 를 바꾸는 것은 점 (a, b) 를 점 (b, a) 로 옮기는 것이다.'] },
      { k: 'rule', h: '역함수의 성질',
        rh: ['성질', '뜻'], rows: [[NB('(' + FI + ' ∘ f)(x) = x'), '넣었다가 거꾸로 돌리면 처음 수가 나온다'], [NB('(' + FI + ')' + pw('', '−1') + ' = f'), '역함수의 역함수는 처음 함수다'], [NB('(g ∘ f)' + pw('', '−1') + ' = ' + FI + ' ∘ g' + pw('', '−1')), '거꾸로 돌릴 때는 나중에 한 것부터 푼다']],
        t: ['양말을 신고 신발을 신었다면, 벗을 때는 신발부터 벗는다. f 를 하고 g 를 한 것을 되돌리려면 g 를 먼저 되돌리고 f 를 되돌린다. 그래서 순서가 뒤집힌다.', 'f(a) = b 이면 ' + NB(FI + '(b) = a') + ' 다. 역함수의 값을 구할 때는 역함수의 식을 구하지 않고 이것을 쓴다.'] },
      { k: 'walk', h: '합성함수의 역함수의 값', q: '두 함수 f(x) = x + 2, g(x) = 3x − 1 에 대하여 ' + NB('(g ∘ f)' + pw('', '−1') + '(8)') + ' 의 값은?',
        steps: [[NB('(g ∘ f)' + pw('', '−1') + '(8) = ' + FI + '(g' + pw('', '−1') + '(8))'), '순서를 뒤집는다. g 를 먼저 되돌린다.'], [NB('g' + pw('', '−1') + '(8) = 3'), '3x − 1 = 8 에서 x = 3 이다.'], [NB(FI + '(3) = 1'), 'x + 2 = 3 에서 x = 1 이다.']], a: '1',
        ask: ['거꾸로 넣어 확인하면?', 'f(1) = 3, g(3) = 8 이다. 1 을 넣어 8 이 나왔으므로 맞다.'] },
      { k: 'walk', h: '함수와 그 역함수의 그래프의 교점', q: '함수 f(x) = 2x − 3 의 그래프와 그 역함수의 그래프의 교점의 좌표는?',
        steps: [['교점은 직선 y = x 위에 있다', '두 그래프는 직선 y = x 에 대하여 대칭이다. x 가 커질 때 함숫값도 커지는 함수에서는 두 그래프가 만나는 점이 y = x 위에 있다.', ['zplane', { x: [-2.6, 6], y: [-3.4, 6], eq: 1, grid: 1, oR: 1, xt: [], yt: [], fs: [{ f: function (x) { return x; }, c: 'y', d: 1, w: 1.3 }, { f: function (x) { return 2 * x - 3; }, c: 'b', w: 2.3 }, { f: function (x) { return (x + 3) / 2; }, c: 'g', w: 2.3 }], ps: [[3, 3, '', 'n', 'r']], tx: [[4.3, 5.6, 'y = f(x)', { c: 'b', a: 'e', dx: -8, z: 12 }], [4.7, 3.0, '역함수', { c: 'g', a: 's', z: 12 }], [-2.3, -2.3, 'y = x', { a: 's', dx: 9, dy: 5, z: 11.5 }]] }]], ['2x − 3 = x', 'y = f(x) 와 y = x 의 교점을 구한다. 역함수의 식을 구하지 않아도 된다.'], ['x = 3', ''], ['교점 (3, 3)', 'y = x 이므로 y좌표도 3 이다.']], a: '(3, 3)' },
      { k: 'trap', h: '역함수가 없는 함수',
        f: ['zplane', { x: [-3.2, 3.2], y: [-.8, 5.6], h: 184, grid: 1, xt: [-2, 2], yt: [], fs: [{ f: function (x) { return x * x; }, c: 'b', w: 2.3 }], sg: [[-3.2, 4, 3.2, 4, 'r', 1, 1.5], [-2, 0, -2, 4, 'y', 1, 1.1], [2, 0, 2, 4, 'y', 1, 1.1]], ps: [[-2, 4, '', 'n', 'r'], [2, 4, '', 'n', 'r']], tx: [[0, 4, '4', { dx: -9, dy: -6, z: 12 }]] }],
        bad: '실수 전체에서 정의된 함수 ' + T('f(x) = x^2') + ' 의 역함수는 ' + NB('y = ' + rt('x')) + ' 다.',
        good: 'f(2) = 4, f(−2) = 4 다. 거꾸로 돌리면 4 의 짝이 2 와 −2 두 개가 되어 함수가 아니다. 일대일대응이 아니면 역함수가 없다. 정의역을 {x | x ≥ 0}, 공역을 {y | y ≥ 0} 으로 줄이면 일대일대응이 되고, 그때의 역함수가 ' + NB('y = ' + rt('x')) + ' 다.' }
    ] };

  Z3N.rat2 = { id: 'rat2', n: '유리식과 유리함수의 활용', s: '통분하고, 나눠서 꼴을 고친다', ty: ['rsum', 'rform', 'rmaxmin', 'rinv', 'rpass'], chk: ['Z3.rsum', 'Z3.rform', 'Z3.rmaxmin', 'Z3.rinv', 'Z3.rpass'],
    gist: { box: ['유리식의 덧셈과 뺄셈: 분모를 인수분해해서 통분한다', NB('y = ' + fr('ax + b', 'cx + d')) + ' 는 ' + NB('y = ' + fr('k', 'x − p') + ' + q') + ' 꼴로 고친다', '그래프는 점 (p, q) 에 대하여 대칭이다'], t: ['꼴을 고치면 점근선 x = p, y = q 가 보인다. 정의역은 {x | x ≠ p}, 치역은 {y | y ≠ q} 다.'] },
    cards: [
      { k: 'rule', h: '유리식의 계산',
        rh: ['계산', '방법'], rows: [['덧셈, 뺄셈', '분모를 같게 만든다(통분)'], ['곱셈', '분자는 분자끼리, 분모는 분모끼리 곱한다'], ['나눗셈', '나누는 식의 분자와 분모를 바꾸어 곱한다'], ['마지막', '분자와 분모의 공통인 인수로 약분한다']],
        ex: [NB(fr('1', 'x − 1') + ' − ' + fr('1', 'x + 1')), NB('= ' + fr('(x + 1) − (x − 1)', '(x − 1)(x + 1)')), NB('= ' + fr('2', T('x^2 − 1')))],
        t: ['두 다항식 A, <i>B</i> (<i>B</i> ≠ 0) 에 대하여 ' + NB(fr('A', 'B')) + ' 꼴로 나타낸 식을 <b>유리식</b>이라고 한다. 수의 분수와 똑같이 계산한다.', '분모가 0 이 되는 x 의 값은 생각하지 않는다. 예에서는 x ≠ 1, x ≠ −1 이다.'] },
      { k: 'walk', h: '유리식의 덧셈', q: NB(fr('1', 'x + 1') + ' + ' + fr('2', T('x^2 − 1'))) + ' 을 간단히 하면?',
        steps: [[NB(T('x^2 − 1 = (x + 1)(x − 1)')), '분모를 인수분해한다. 통분할 분모가 보인다.'], [NB('= ' + fr('x − 1', '(x + 1)(x − 1)') + ' + ' + fr('2', '(x + 1)(x − 1)')), '앞의 식의 분모와 분자에 x − 1 을 곱한다.'], [NB('= ' + fr('x + 1', '(x + 1)(x − 1)')), '분자끼리 더한다. x − 1 + 2 = x + 1 이다.'], [NB('= ' + fr('1', 'x − 1')), '공통인 인수 x + 1 로 약분한다.']], a: NB(fr('1', 'x − 1')) },
      { k: 'walk', h: '유리식의 곱셈과 나눗셈', q: NB(fr(T('x^2 − 1'), T('x^2 + 2x')) + ' ÷ ' + fr('x − 1', 'x')) + ' 을 간단히 하면?',
        steps: [[NB('= ' + fr(T('x^2 − 1'), T('x^2 + 2x')) + ' × ' + fr('x', 'x − 1')), '나눗셈은 분자와 분모를 바꾸어 곱한다.'], [NB('= ' + fr('(x + 1)(x − 1)', 'x(x + 2)') + ' × ' + fr('x', 'x − 1')), '곱하기 전에 인수분해한다. 약분할 것이 보인다.'], [NB('= ' + fr('x + 1', 'x + 2')), 'x − 1 과 x 를 약분한다.']], a: NB(fr('x + 1', 'x + 2')) },
      { k: 'walk', h: '분수 하나를 둘로 쪼개기', q: NB(fr('1', 'x(x + 1)') + ' + ' + fr('1', '(x + 1)(x + 2)')) + ' 을 간단히 하면?',
        steps: [[NB(fr('1', 'x(x + 1)') + ' = ' + fr('1', 'x') + ' − ' + fr('1', 'x + 1')), '오른쪽을 통분하면 분자가 (x + 1) − x = 1 이 된다. 분모의 두 인수의 차가 1 일 때 이렇게 쪼갤 수 있다.'], [NB(fr('1', '(x + 1)(x + 2)') + ' = ' + fr('1', 'x + 1') + ' − ' + fr('1', 'x + 2')), '같은 방법이다.'], [NB('= ' + fr('1', 'x') + ' − ' + fr('1', 'x + 2')), '더하면 가운데 ' + NB(fr('1', 'x + 1')) + ' 이 지워진다.'], [NB('= ' + fr('2', 'x(x + 2)')), '통분한다. (x + 2) − x = 2 다.']], a: NB(fr('2', 'x(x + 2)')) },
      { k: 'walk', h: '분자에도 x 가 있는 유리함수', q: '함수 ' + NB('y = ' + fr('2x − 2', 'x − 2')) + ' 의 그래프의 점근선의 방정식은?',
        f: Z3RG(0),
        steps: [[NB('2x − 2 = 2(x − 2) + 2'), '분자를 분모 x − 2 로 나눈다. 몫이 2, 나머지가 2 다.'], [NB('y = ' + fr('2(x − 2) + 2', 'x − 2') + ' = ' + fr('2', 'x − 2') + ' + 2'), '분자를 둘로 나누어 쓴다.'], ['점근선: x = 2, y = 2', NB('y = ' + fr('2', 'x')) + ' 의 그래프를 x축의 방향으로 2 만큼, y축의 방향으로 2 만큼 평행이동한 것이다.']], a: 'x = 2, y = 2',
        ask: ['정의역과 치역은?', '정의역은 ' + NB('{x | x ≠ 2 인 실수}') + ', 치역은 ' + NB('{y | y ≠ 2 인 실수}') + ' 다. 그래프는 점근선에 닿지 않는다.'] },
      { k: 'see', h: '그래프의 대칭',
        f: Z3RG(1),
        cap: NB('y = ' + fr('2', 'x − 2') + ' + 2') + ' 의 그래프와 두 직선 y = x, y = −x + 4',
        t: ['유리함수 ' + NB('y = ' + fr('k', 'x − p') + ' + q') + ' 의 그래프는 두 점근선의 교점 (p, q) 에 대하여 대칭이다.', '또 점 (p, q) 를 지나고 기울기가 1, −1 인 두 직선에 대하여 각각 대칭이다. 그림에서는 점 (2, 2) 와 두 직선 y = x, y = −x + 4 다.'] },
      { k: 'walk', h: '정해진 범위에서 최댓값과 최솟값', q: '2 ≤ x ≤ 3 에서 함수 ' + NB('y = ' + fr('2', 'x − 1') + ' + 3') + ' 의 최댓값과 최솟값은?',
        f: ['zplane', { x: [-1, 5], y: [-1, 8], h: 240, grid: 1, xt: [1, 2, 3], yt: [3, 4, 5], fs: [{ f: Z3R3, c: 'y', w: 1.6 }, { f: Z3R3, a: 2, b: 3, c: 'b', w: 3.2 }], sg: [[1, -1, 1, 8, 'r', 1, 1.4], [-1, 3, 5, 3, 'r', 1, 1.4]], ps: [[2, 5, '', 'n', 'b'], [3, 4, '', 'n', 'b']] }],
        steps: [['점근선: x = 1, y = 3', '범위 2 ≤ x ≤ 3 은 점근선 x = 1 의 오른쪽에 있다.'], ['이 범위에서 x 가 커지면 y 는 작아진다', '분자 2 가 양수이므로 오른쪽 그래프는 오른쪽 아래로 내려간다.'], ['최댓값: x = 2 일 때 2 + 3 = 5', '범위의 왼쪽 끝에서 가장 높다.'], ['최솟값: x = 3 일 때 1 + 3 = 4', '범위의 오른쪽 끝에서 가장 낮다.']], a: '최댓값 5, 최솟값 4' },
      { k: 'walk', h: '유리함수의 역함수', q: '함수 ' + NB('y = ' + fr('2x + 1', 'x − 1')) + ' 의 역함수는?',
        steps: [['y(x − 1) = 2x + 1', '양변에 x − 1 을 곱한다.'], ['xy − 2x = y + 1', 'x 가 있는 항을 왼쪽으로 모은다.'], [NB('x = ' + fr('y + 1', 'y − 2')), 'x(y − 2) = y + 1 에서 x 에 대하여 푼다.'], [NB('y = ' + fr('x + 1', 'x − 2')), 'x 와 y 를 서로 바꾼다.']], a: NB('y = ' + fr('x + 1', 'x − 2')),
        ask: ['점근선은 어떻게 바뀌었을까?', '처음 함수의 점근선은 x = 1, y = 2 이고 역함수의 점근선은 x = 2, y = 1 이다. x 와 y 가 서로 바뀌었다.'] },
      { k: 'trap', h: '분모의 부호를 그대로 읽기',
        f: ['zplane', { x: [-7.5, 1.6], y: [-1.6, 5.6], h: 200, grid: 1, xt: [], yt: [], fs: [{ f: function (x) { return 1 / (x + 3) + 2; }, a: -7.5, b: -3.28, c: 'b', w: 2.3 }, { f: function (x) { return 1 / (x + 3) + 2; }, a: -2.72, b: 1.6, c: 'b', w: 2.3 }], sg: [[-3, -1.6, -3, 5.6, 'r', 1, 1.5], [-7.5, 2, 1.6, 2, 'r', 1, 1.5]], tx: [[-3, 5.0, 'x = −3', { c: 'r', a: 'e', dx: -7, z: 12.5 }], [-7.4, 2, 'y = 2', { c: 'r', a: 's', dy: -7, z: 12.5 }], [-3, 0, '−3', { dx: 13, dy: 15, z: 12 }], [0, 2, '2', { dx: 9, dy: 15, z: 12 }]] }],
        bad: '함수 ' + NB('y = ' + fr('1', 'x + 3') + ' + 2') + ' 의 그래프의 점근선은 x = 3, y = 2 다.',
        good: '세로 점근선은 분모를 0 으로 만드는 x 의 값이다. x + 3 = 0 에서 x = −3 이다. 점근선은 x = −3, y = 2 다. x + 3 = x − (−3) 으로 읽는다.' }
    ] };

  Z3N.irr2 = { id: 'irr2', n: '무리식과 무리함수의 활용', s: '근호 안이 0 이상인 곳에서만 생각한다', ty: ['irat', 'idom', 'imax', 'iline', 'iinv'], chk: ['Z3.irat', 'Z3.idom', 'Z3.imax', 'Z3.iline', 'Z3.iinv'],
    gist: { box: ['무리식의 값이 실수: (근호 안의 식의 값) ≥ 0', NB('y = ' + rt('a(x − p)') + ' + q') + ' 의 그래프는 점 (p, q) 에서 시작한다', '무리함수의 역함수는 이차함수의 그래프의 한쪽 절반이다'], t: ['양변을 제곱해서 푼 다음에는 구한 값을 처음 식에 넣어 확인한다.'] },
    cards: [
      { k: 'rule', h: '무리식의 값이 실수가 될 조건',
        f: ['znum', { min: -4, max: 5, seg: [[-2, 3, 'b', 0, 1, '−2 ≤ x < 3']] }],
        cap: NB(rt('x + 2') + ' + ' + fr('1', rt('3 − x'))) + ' 의 값이 실수가 되는 범위',
        box: ['(근호 안의 식의 값) ≥ 0', '(분모) ≠ 0'],
        t: ['근호 안에 문자가 있는 식 가운데 유리식으로 나타낼 수 없는 식을 <b>무리식</b>이라고 한다.', '그림의 식에서는 x + 2 ≥ 0 이고 3 − x ≥ 0 이어야 한다. 또 분모 ' + rt('3 − x') + ' 가 0 이 아니어야 하므로 3 − x &gt; 0 이다. 그래서 −2 ≤ x &lt; 3 이다.'] },
      { k: 'walk', h: '분모의 유리화', q: NB(fr('1', rt('x + 1') + ' + ' + rt('x'))) + ' 의 분모를 유리화하면?',
        steps: [[NB('= ' + fr(rt('x + 1') + ' − ' + rt('x'), '(' + rt('x + 1') + ' + ' + rt('x') + ')(' + rt('x + 1') + ' − ' + rt('x') + ')')), '분모와 분자에 ' + NB(rt('x + 1') + ' − ' + rt('x')) + ' 를 곱한다. 가운데 부호만 바꾼 식이다.'], [NB('= ' + fr(rt('x + 1') + ' − ' + rt('x'), '(x + 1) − x')), T('(a + b)(a − b) = a^2 − b^2') + ' 이다. 근호가 없어진다.'], [NB('= ' + rt('x + 1') + ' − ' + rt('x')), '분모가 1 이다.']], a: NB(rt('x + 1') + ' − ' + rt('x')),
        ask: ['x = 3 일 때의 값은?', NB(rt('4') + ' − ' + rt('3') + ' = 2 − ' + rt('3')) + ' 이다.'] },
      { k: 'walk', h: '근호 안이 일차식인 무리함수', q: '함수 ' + NB('y = ' + rt('2x + 4') + ' − 1') + ' 의 정의역과 치역은?',
        f: ['zplane', { x: [-4, 7], y: [-2.6, 4], h: 200, grid: 1, xt: [-2], yt: [-1], fs: [{ f: function (x) { return x < -2 ? NaN : Math.sqrt(2 * x + 4) - 1; }, a: -2, b: 7, c: 'b', w: 2.5 }], ps: [[-2, -1, '(−2, −1)', 'sw', 'r']] }],
        steps: [[NB('y = ' + rt('2(x + 2)') + ' − 1'), '근호 안을 x 의 계수 2 로 묶는다. 시작하는 점이 보인다.'], ['시작하는 점: (−2, −1)', NB('y = ' + rt('2x')) + ' 의 그래프를 x축의 방향으로 −2 만큼, y축의 방향으로 −1 만큼 평행이동한 것이다.'], ['정의역: {x | x ≥ −2}', '2x + 4 ≥ 0 이다.'], ['치역: {y | y ≥ −1}', '근호의 값은 0 이상이다. 거기에서 1 을 뺀다.']], a: '정의역 {x | x ≥ −2}, 치역 {y | y ≥ −1}' },
      { k: 'walk', h: '정해진 범위에서 최댓값과 최솟값', q: '3 ≤ x ≤ 8 에서 함수 ' + NB('y = ' + rt('x + 1') + ' + 2') + ' 의 최댓값과 최솟값은?',
        steps: [['x 가 커지면 y 도 커진다', '근호 안의 x 의 계수가 양수이고 근호 앞의 부호가 + 다. 그래프가 오른쪽 위로 올라간다.'], [NB('최솟값: x = 3 일 때 ' + rt('4') + ' + 2 = 4'), '범위의 왼쪽 끝이다.'], [NB('최댓값: x = 8 일 때 ' + rt('9') + ' + 2 = 5'), '범위의 오른쪽 끝이다.']], a: '최댓값 5, 최솟값 4',
        ask: [NB('y = −' + rt('x + 1') + ' + 2') + ' 라면?', '근호 앞이 − 이면 x 가 커질 때 y 가 작아진다. x = 3 일 때 최댓값 0, x = 8 일 때 최솟값 −1 이다.'] },
      { k: 'walk', h: '무리함수의 그래프와 직선', q: '함수 ' + NB('y = 2' + rt('x')) + ' 의 그래프와 직선 y = x + k 가 서로 다른 두 점에서 만나도록 하는 실수 k 의 값의 범위는?',
        f: Z3IL, ctl: { k: 'tabs', o: ['k = 1', 'k = 0', 'k = −1'], v: 0 },
        cap: function (v) { return ['접한다. 만나는 점 1개', '시작하는 점 (0, 0) 을 지난다. 만나는 점 2개', '만나는 점 1개'][v]; },
        steps: [['접할 때: k = 1', NB('2' + rt('x') + ' = x + k') + ' 의 양변을 제곱하면 ' + NB(T('x^2 + (2k − 4)x + k^2 = 0')) + ' 이다. 판별식 ' + NB(fr('D', '4') + T(' = (k − 2)^2 − k^2 = 4 − 4k')) + ' 가 0 이 되는 k 다.'], ['직선이 시작하는 점 (0, 0) 을 지날 때: k = 0', '0 = 0 + k 다.'], ['0 ≤ k &lt; 1', '직선이 두 경우 사이에 있을 때 두 점에서 만난다. k = 0 이면 시작하는 점까지 2개이므로 들어가고, k = 1 이면 접해서 1개이므로 빠진다.']], a: '0 ≤ k &lt; 1',
        ask: ['만나지 않을 때는?', 'k &gt; 1 일 때다. 직선이 접선보다 위에 있다.'] },
      { k: 'walk', h: '무리함수의 역함수', q: '함수 ' + NB('y = ' + rt('x − 1') + ' + 2') + ' 의 역함수는?',
        f: ['zplane', { x: [-1, 7], y: [-1, 7], eq: 1, grid: 1, xt: [1, 2], yt: [1, 2], fs: [{ f: function (x) { return x; }, c: 'g', d: 1, w: 1.3 }, { f: function (x) { return x < 1 ? NaN : Math.sqrt(x - 1) + 2; }, a: 1, b: 7, c: 'b', w: 2.4 }, { f: function (x) { return (x - 2) * (x - 2) + 1; }, a: 2, b: 4.45, c: 'r', w: 2.4 }], ps: [[1, 2, '(1, 2)', 'nw', 'b'], [2, 1, '(2, 1)', 'se', 'r']] }],
        steps: [['정의역 {x | x ≥ 1}, 치역 {y | y ≥ 2}', '역함수에서는 이 둘이 서로 바뀐다. 먼저 적어 둔다.'], [NB('y − 2 = ' + rt('x − 1')), '근호만 남긴다.'], [NB(T('x = (y − 2)^2 + 1')), '양변을 제곱해서 x 에 대하여 푼다.'], [NB(T('y = (x − 2)^2 + 1')) + ' (x ≥ 2)', 'x 와 y 를 바꾼다. 처음 함수의 치역 y ≥ 2 가 역함수의 정의역 x ≥ 2 가 된다.']], a: NB(T('y = (x − 2)^2 + 1')) + ' (x ≥ 2)',
        ask: ['x ≥ 2 를 빼면 왜 안 될까?', '빼면 포물선 전체가 된다. 그것은 일대일대응이 아니어서 처음 함수와 짝이 맞지 않는다. 역함수는 꼭짓점 (2, 1) 에서 시작하는 오른쪽 절반뿐이다.'] },
      { k: 'walk', h: '함수와 그 역함수의 그래프의 교점', q: '함수 ' + NB('f(x) = ' + rt('x + 2')) + ' 의 그래프와 그 역함수의 그래프의 교점의 좌표는?',
        steps: [['교점은 직선 y = x 위에 있다', 'x 가 커질 때 함숫값도 커지는 함수다. 역함수의 식을 구하지 않고 y = x 와 만나는 점을 찾는다.', ['zplane', { x: [-2.8, 4.6], y: [-2.8, 4.6], eq: 1, grid: 1, oR: 1, xt: [], yt: [], fs: [{ f: function (x) { return x; }, c: 'y', d: 1, w: 1.3 }, { f: function (x) { return Math.sqrt(x + 2); }, a: -2, b: 4.6, c: 'b', w: 2.3 }, { f: function (x) { return x * x - 2; }, a: 0, b: 2.6, c: 'g', w: 2.3 }], ps: [[2, 2, '', 'n', 'r']], tx: [[4.5, 2.55, 'y = f(x)', { c: 'b', a: 'e', dy: 18, z: 12 }], [2.45, 4.2, '역함수', { c: 'g', a: 'e', dx: -8, z: 12 }], [-2.5, -2.5, 'y = x', { a: 's', dx: 9, dy: 5, z: 11.5 }]] }]], [NB(rt('x + 2') + ' = x'), ''], [NB(T('x^2 − x − 2 = 0')), '양변을 제곱한다. x + 2 = x' + S2 + ' 이다.'], ['x = 2 또는 x = −1', '(x − 2)(x + 1) = 0 이다.'], ['x = 2', NB(rt('x + 2')) + ' 는 0 이상이므로 x ≥ 0 이어야 한다. x = −1 은 버린다.'], ['교점 (2, 2)', '']], a: '(2, 2)' },
      { k: 'trap', h: '제곱해서 생긴 가짜 근',
        f: ['zplane', { x: [-3, 4.2], y: [-2.2, 3.4], eq: 1, grid: 1, oR: 1, xt: [], yt: [], fs: [{ f: function (x) { return x; }, c: 'r', w: 2 }, { f: function (x) { return Math.sqrt(x + 2); }, a: -2, b: 4.2, c: 'b', w: 2.3 }], sg: [[-1, -1, -1, 1, 'y', 1, 1.3]], ps: [[2, 2, '', 'n', 'g'], [-1, 1, '', 'n', 'b'], [-1, -1, '', 'n', 'r']], tx: [[2, 2, '만난다', { c: 'g', a: 's', dx: 9, dy: 15 }], [-1, 1, 'x = −1', { dy: -11, z: 11.5 }], [-1, -1, '만나지 않는다', { c: 'r', a: 's', dx: 10, dy: 13, z: 11.5 }]] }],
        bad: NB(rt('x + 2') + ' = x') + ' 의 양변을 제곱해서 x = 2, x = −1 을 얻었다. 둘 다 답이다.',
        good: 'x = −1 을 처음 식에 넣으면 왼쪽은 ' + NB(rt('1') + ' = 1') + ', 오른쪽은 −1 로 다르다. 제곱하면 부호가 다른 경우까지 같아져서 가짜 근이 섞인다. 구한 값을 처음 식에 넣어 확인하고, 맞는 x = 2 만 답한다.' }
    ] };

  /* 공통수학2: 교과서 차례대로 늘어놓는다 */
  (function () { var by = {}; Z3OLD.forEach(function (t) { by[t.id] = t; }); if (typeof Z3N !== 'undefined') Object.keys(Z3N).forEach(function (k) { if (Z3N[k].id) by[Z3N[k].id] = Z3N[k]; });
    by.set.cards.splice(by.set.cards.length - 1, 0, Z3N.setCards[0], Z3N.setCards[1]); by.set.ty.push('dmg'); by.set.chk.push('Z3.dmg');
    by.func.cards.splice(2, 0, Z3N.funcCard); by.func.ty.push('ftype'); by.func.chk.push('Z3.ftype');
    if (typeof Z3ADD !== 'undefined') Object.keys(Z3ADD).forEach(function (k) { by[k].cards = by[k].cards.concat(Z3ADD[k]); });
    if (typeof Z3TY !== 'undefined') Object.keys(Z3TY).forEach(function (k) { Z3TY[k].forEach(function (g) { by[k].ty.push(g); by[k].chk.push('Z3.' + g); }); });
    L.add('Z3', ['coord', 'divp', 'line2', 'pdist', 'circ', 'circ2', 'ctan', 'move', 'move2', 'set', 'set2', 'prop', 'cond', 'prop2', 'ineq2', 'func', 'func2', 'rat', 'rat2', 'irr2'].filter(function (k) { return by[k]; }).map(function (k) { return by[k]; })); })();

  /* ═══ 심화 · 실전 (X0 문제를 푸는 생각의 흐름 · X1 대수 · X2 미적분Ⅰ · X3 확률과 통계) ═══ */
  /* 2026-12-30 민우: "심화 공부를 하고 싶은 애들한테는 그에 맞는 심화수준의 스킬이나 개념을 알려주도록 해. 실제 모의고사나 수능현장 등에서 유용하게 쓸 수 있어야해.
     그리고 수능 문제 해결을 위해서 어떤식으로 사고해야하는지, 어떤 아이디어를 떠올려야는지 등등 수능 수학 문제 해결을 위한 사고의 흐름을 알 수 있도록 해."
     약속: 여느 단원의 카드에 이미 있는 내용은 되풀이하지 않는다. 공식은 교과 내용으로 까닭을 한 줄 붙인다. 따라 풀기의 "까닭" 칸에는 왜 그 생각을 떠올리는지를 쓴다. */
  var XLM = function (a, b) { return M.lim('x→' + a, b); }, XINT = function (a, b, body, dv) { return M.intg(a, b, body, dv); }, XSG = M.sig, XCS = M.cases, XLG = M.lg;
  var PR = '′', GAM = 'γ', XSB = function (a, n) { return a + '<sub>' + n + '</sub>'; }, XAN = XSB('a', 'n');
  var XPL = function (o) { return ['zplane', o]; };
  /* 삼차방정식 f(x) = k 의 실근(그림에 찍을 점): 구간을 잘게 나누어 부호가 바뀌는 곳과 닿는 곳을 찾는다 */
  var XROOT = function (f, a, b) { var out = [], N = 2400, i, x0, x1, y0, y1, lo, hi, m, k; for (i = 0; i < N; i++) { x0 = a + (b - a) * i / N; x1 = a + (b - a) * (i + 1) / N; y0 = f(x0); y1 = f(x1); if (Math.abs(y0) < 1e-9) { out.push(x0); continue; } if (y0 * y1 < 0) { lo = x0; hi = x1; for (k = 0; k < 40; k++) { m = (lo + hi) / 2; if (f(lo) * f(m) <= 0) hi = m; else lo = m; } out.push((lo + hi) / 2); } } return out.filter(function (x, j) { return !j || Math.abs(x - out[j - 1]) > 1e-6; }); };

  /* 생각의 차례: o = { it: [[제목, 아랫줄, 색]] } 상자를 왼쪽에서 오른쪽으로 화살표로 잇는다 */
  F.xflow = function (o) {
    var n = o.it.length, gap = 20, bw = (292 - gap * (n - 1)) / n, bh = o.h || 50, y = 8, s = '', i, x, c;
    for (i = 0; i < n; i++) {
      x = 4 + i * (bw + gap); c = o.it[i][2] || 'k';
      s += rc(x, y, bw, bh, FIL[c === 'k' ? 'y' : c], col(c), 1.5, 7);
      s += lb(x + bw / 2, y + (o.it[i][1] ? 21 : bh / 2 + 5), o.it[i][0], { z: 13, c: c });
      if (o.it[i][1]) s += lb(x + bw / 2, y + 39, o.it[i][1], { z: 11, n: 1 });
      if (i < n - 1) s += ar(x + bw + 3, y + bh / 2, x + bw + gap - 3, y + bh / 2, INK, 1.6);
    }
    return svg(bh + 16, s);
  };

  // ════════ X0 문제를 푸는 생각의 흐름 ════════
  var X0F1 = function (x) { return x * x * x - 3 * x; }, X0F2 = function (x) { return x * x * x - 3 * x * x + 4; };
  var X0CUT = function (v) {
    var k = v, rs = XROOT(function (x) { return X0F1(x) - k; }, -2.8, 2.8), tk = Math.abs(k) === 2 ? [[0, k, sgn(k), { a: 's', dx: 5, dy: -5, z: 12 }]] : [];
    if (k === 2) rs.push(-1); if (k === -2) rs.push(1);
    rs = rs.filter(function (x, i) { return !rs.some(function (y, j) { return j < i && Math.abs(x - y) < .05; }); });
    return XPL({ x: [-2.8, 2.8], y: [-3.6, 4.3], h: 214, xt: [], yt: [-2, 2].filter(function (t) { return t !== k; }), fs: [{ f: X0F1, c: 'b', w: 2.2 }], sg: [[-2.8, k, 2.8, k, 'r', 0, 1.8]], ps: rs.map(function (x) { return [x, k, '', 'n', 'r']; }), tx: [[2.75, k, 'y = k', { c: 'r', a: 'e', dy: -6 }], [-2.7, 3.8, 'y = x^3 − 3x', { c: 'b', a: 's', z: 12 }]].concat(tk) });
  };
  /* 2027-01-01 13:42 민우: "문제를 푸는 생각의 흐름도 더 풍부해졌으면 좋겠어. … 수학을 잘하는 학생들도 있겠지만 수학을 잘모르는 학생들도 있다는 거야. 둘을 모두다 충분히 만족시켜줄 수 있어야해."
     → 주제마다 따라 풀기를 「기본」(처음 보는 학생)과 「고난도」(4점 뒤쪽) 둘로 둔다. */
  var X0TW = function (v) {   // 같은 넓이를 두 가지로. 0: 수선, 1: 내접원
    var A, B, C, H, I, r, O;
    if (v === 1) { B = [0, 0]; C = [8, 0]; A = [2.5, 4.33]; r = 1.732; I = [3, r];
      return XPL({ x: [-.9, 8.9], y: [-1.1, 5.2], eq: 1, ax: 0, circ: [[I[0], I[1], r, 'r', 'n']], sg: [[A[0], A[1], B[0], B[1], 'k', 0, 2], [B[0], B[1], C[0], C[1], 'k', 0, 2], [C[0], C[1], A[0], A[1], 'k', 0, 2], [I[0], I[1], I[0], 0, 'r', 1, 1.5]], ps: [[I[0], I[1], '', 'n', 'r']],
        tx: [[A[0], A[1], 'A', { dy: -7, z: 13 }], [B[0], B[1], 'B', { dx: -10, dy: 6, z: 13 }], [C[0], C[1], 'C', { dx: 10, dy: 6, z: 13 }], [1.25, 2.17, '5', { dx: -10, dy: 0, z: 13 }], [4, 0, '8', { dy: 17, z: 13 }], [5.25, 2.17, '7', { dx: 10, dy: -2, z: 13 }], [I[0], r / 2, 'r', { c: 'r', dx: 8, dy: 4, z: 13 }]] }); }
    A = [0, 0]; B = [4, 0]; C = [3, 5.196]; H = [27 / 7, 5.196 / 7];
    return XPL({ x: [-.9, 5.2], y: [-.9, 5.9], eq: 1, ax: 0, sg: [[A[0], A[1], B[0], B[1], 'k', 0, 2], [B[0], B[1], C[0], C[1], 'k', 0, 2], [C[0], C[1], A[0], A[1], 'k', 0, 2], [A[0], A[1], H[0], H[1], 'r', 1, 1.8]], ps: [[H[0], H[1], '', 'n', 'r']],
      tx: [[A[0], A[1], 'A', { dx: -10, dy: 6, z: 13 }], [B[0], B[1], 'B', { dx: 10, dy: 6, z: 13 }], [C[0], C[1], 'C', { dy: -7, z: 13 }], [H[0], H[1], 'H', { c: 'r', dx: 11, dy: 2, z: 13 }], [2, 0, '4', { dy: 17, z: 13 }], [1.5, 2.6, '6', { dx: -10, dy: -2, z: 13 }], [.62, .2, '60°', { dx: 9, dy: -3, z: 10.5 }], [1.9, .37, 'h', { c: 'r', dy: -6, z: 13 }]] });
  };
  var X0VT = function () {   // v(t) = 3t² − 12t + 9 의 그래프와 넓이 둘
    var v = function (t) { return 3 * t * t - 12 * t + 9; };
    return XPL({ x: [-.5, 3.9], y: [-4.2, 10.4], h: 200, xl: 't', yl: 'v', xt: [1, 3], yt: [9], fill: [{ f: v, a: 0, b: 1, c: 'b' }, { f: v, a: 1, b: 3, c: 'r' }], fs: [{ f: v, a: 0, b: 3.35, c: 'k', w: 2.2 }], tx: [[.38, 2.2, '4', { c: 'b', z: 13, b: 1 }], [2, -1.6, '4', { c: 'r', z: 13, b: 1 }]] });
  };
  var X0FQ = function () {   // f(x) = 3x² − 3x 의 그래프와 넓이 둘
    var f = function (x) { return 3 * x * x - 3 * x; };
    return XPL({ x: [-.6, 2.5], y: [-1.5, 6.9], h: 200, xt: [1, 2], yt: [6], fill: [{ f: f, a: 0, b: 1, c: 'r' }, { f: f, a: 1, b: 2, c: 'b' }], fs: [{ f: f, a: -.28, b: 2.1, c: 'k', w: 2.2 }], sg: [[2, 0, 2, 6, 'y', 1, 1.1]], tx: [[.5, -.75, '1/2', { c: 'r', dy: 17, z: 12, b: 1 }], [1.68, 1.1, '5/2', { c: 'b', z: 12, b: 1 }]] });
  };
    var X0CN = function () {   // x = 1 에서 극댓값 2 인 삼차함수 x³ − 4x² + 5x
    var f = function (x) { return x * x * x - 4 * x * x + 5 * x; };
    return XPL({ x: [-.7, 2.95], y: [-1.3, 4.5], h: 190, xt: [1, 2], yt: [2], fs: [{ f: f, a: -.22, b: 2.75, c: 'b', w: 2.2 }], sg: [[0, 2, 2.5, 2, 'r', 1, 1.2], [1, 0, 1, 2, 'y', 1, 1.1]], ps: [[1, 2, '', 'n', 'r'], [0, 0, '', 'n', 'b']], tx: [[1, 2, '극대', { c: 'r', dy: -9, z: 12 }]] });
  };
  var X0AL = function (v) {   // 0: (x² − 4)² 의 그래프, 1: x = 1 에서는 0 이상이지만 꼭짓점이 x축 아래인 포물선(a = 9/4)
    if (v === 1) { var a = 2.25, g = function (x) { return x * x - 2 * a * x + 4; };
      return XPL({ x: [-.9, 5.4], y: [-2.2, 5.2], h: 190, xt: [1], yt: [], fs: [{ f: g, a: -.2, b: 4.7, c: 'b', w: 2.2 }], sg: [[1, 0, 1, .5, 'y', 1, 1.1]], ps: [[1, .5, '', 'n', 'g'], [a, g(a), '', 'n', 'r']], tx: [[1, .5, '0 이상', { c: 'g', a: 's', dx: 9, dy: -7, z: 12 }], [a, g(a), '음수', { c: 'r', dy: 16, z: 12 }]] }); }
    var f = function (x) { return (x * x - 4) * (x * x - 4); };
    return XPL({ x: [-3.3, 3.3], y: [-3, 21], h: 200, xt: [-2, 2], yt: [], fs: [{ f: f, a: -2.92, b: 2.92, c: 'b', w: 2.2 }], ps: [[-2, 0, '', 'n', 'r'], [2, 0, '', 'n', 'r']], tx: [[0, 16, '16', { a: 's', dx: 7, dy: -7, z: 12 }]] });
  };
  var X0CD = function (v) {   // 근이 0, 3 뿐인 삼차식의 두 후보. 0: 그대로, 1: x = 1 에서의 값(−2, 4)
    var f1 = function (x) { return x * x * (x - 3); }, f2 = function (x) { return x * (x - 3) * (x - 3); };
    return XPL({ x: [-1.3, 4.5], y: [-6.4, 6.2], h: 204, xt: [3], yt: v === 1 ? [4] : [], fs: [{ f: f1, a: -1.05, b: 3.45, c: 'b', w: 2.2 }, { f: f2, a: -.45, b: 4.15, c: 'r', w: 2.2 }], sg: v === 1 ? [[1, -2, 1, 4, 'y', 1, 1.1], [0, 4, 1, 4, 'y', 1, 1.1]] : [], ps: v === 1 ? [[1, -2, '', 'n', 'b'], [1, 4, '', 'n', 'r']] : [],
      tx: [[2, -4, '0 에서 접함', { c: 'b', dy: 17, z: 12 }], [1, 4, '3 에서 접함', { c: 'r', dy: -10, z: 12 }]].concat(v === 1 ? [[1, -2, '−2', { c: 'b', a: 'e', dx: -9, dy: 5, z: 12 }]] : []) });
  };
  var X0ED = function (v) {   // 0: y = x² (0 ≤ x ≤ 3) 과 직선 y = 2x + k (k = −1, 0, 3), 2: k = −1, 0 만, 1: [t, t + 2] 에서 x² − 4x
    if (v === 1) { var f = function (x) { return x * x - 4 * x; };
      return XPL({ x: [-1.6, 5.6], y: [-5.4, 4.6], h: 200, xt: [2, 4], yt: [-4], fs: [{ f: f, a: -.9, b: 4.9, c: 'k', w: 2 }], sg: [[0, 0, 2, 0, 'b', 0, 4], [2, 0, 4, 0, 'g', 0, 4], [2, 0, 2, -4, 'y', 1, 1.1]], ps: [[2, -4, '', 'n', 'r']], tx: [[1, 0, 't = 0', { c: 'b', dy: -9, z: 12 }], [3, 0, 't = 2', { c: 'g', dy: -9, z: 12 }]] }); }
    var g = function (x) { return x * x; };
    return XPL({ x: [-1.5, 4], y: [-3.2, 10.6], h: 216, xt: [3], yt: [9], fs: [{ f: g, a: 0, b: 3, c: 'b', w: 2.6 }],
      sg: [[-1, -3, 3.8, 6.6, 'r', 0, 1.6], [-1.3, -2.6, 3.8, 7.6, 'g', 0, 1.6]].concat(v === 0 ? [[-1.3, .4, 3.7, 10.4, 'y', 1, 1.4]] : []),
      ps: [[0, 0, '', 'n', 'b'], [3, 9, '', 'n', 'b'], [1, 1, '', 'n', 'r'], [2, 4, '', 'n', 'g']],
      tx: [[.16, -2.8, 'k = −1', { c: 'r', a: 's', z: 12 }], [-.12, .35, 'k = 0', { c: 'g', a: 'e', z: 12 }]].concat(v === 0 ? [[-.12, 3.7, 'k = 3', { a: 'e', z: 12 }]] : []) });
  };
  // 2027-01-02 생각의 흐름 카드에 값을 바꿔 보는 그림과 예시 그림 (x0.js 에 한 번 붙인 조각)
  var X0U = (function () {
    var U = {}, HF = function (v) { return sgn(v / 2); };
    // trans:0 — 점 P(a, 0) 에서 x축에 접하는 곡선 y = (x − a)²(x − a + 3)
    var TA = [-1, 1, 2];
    U.tr = function (v) {
      var a = TA[v], f = function (x) { var t = x - a; return t * t * (t + 3); };
      return XPL({ x: [-4.7, 3.5], y: [-1.8, 5.6], h: 184, xt: [], yt: [], fs: [{ f: f, a: a - 3.12, b: a + 1.12, c: 'b', w: 2.2 }], ps: [[a, 0, '', 'n', 'r']], tx: [[a, 0, 'P', { c: 'r', dy: -9, z: 12.5 }], [a, 0, sgn(a), { dy: 15, z: 12 }]] });
    };
    U.trc = function (v) {
      var a = TA[v], fx = [pw('(x + 1)', '2') + '(x + 4)', pw('(x − 1)', '2') + '(x + 2)', pw('(x − 2)', '2') + '(x + 1)'][v], fp = ['3(x + 1)(x + 3)', '3(x − 1)(x + 1)', '3x(x − 2)'][v];
      return NB('f(x) = ' + fx) + ' 의 그래프는 점 P(' + sgn(a) + ', 0) 에서 x축에 접한다. ' + NB('f(' + sgn(a) + ') = 0') + ' 이고, ' + NB('f' + PR + '(x) = ' + fp) + ' 에서 ' + NB('f' + PR + '(' + sgn(a) + ') = 0') + ' 이다.';
    };
    // trans:3 — 곡선 y = x³ − 3x² + k 의 극대인 점 A(0, k), 극소인 점 B(2, k − 4)
    U.tk = function (k) {
      var f = function (x) { return x * x * x - 3 * x * x + k; }, m = k - 4;
      return XPL({ x: [-1.7, 3.7], y: [-3.6, 9.7], h: 204, xt: [], yt: [], fs: [{ f: f, a: -1, b: 3.3, c: 'b', w: 2.2 }], sg: m ? [[2, 0, 2, m, 'y', 1, 1.1]] : [], ps: [[0, k, '', 'n', 'b'], [2, m, '', 'n', 'r']],
        tx: [[0, k, 'A', { c: 'b', a: 'e', dx: -8, dy: -4, z: 12.5 }], [2, m, 'B', { c: 'r', dy: m < 0 ? 16 : -9, z: 12.5 }], [2, 0, '2', { dy: m < 0 ? -7 : 15, z: 12 }]] });
    };
    U.tkc = function (k) {
      return NB('k = ' + k) + ' 일 때의 곡선이다. 점 A 는 극대인 점, 점 B 는 극소인 점이다. 막대로 k 를 바꾸면 곡선이 y축의 방향으로 평행이동한다. 곡선이 x축에 접하는 k 를 찾는다.';
    };
    // graph:1 — 곡선 y = x³ − 3x 와 직선 y = k 가 만나는 점의 개수
    U.gc = function (v) {
      var n = Math.abs(v) < 2 ? 3 : Math.abs(v) === 2 ? 2 : 1;
      return NB('k = ' + sgn(v)) + ' 일 때 곡선 ' + NB('y = ' + X3 + ' − 3x') + ' 와 직선 ' + NB('y = ' + sgn(v)) + ' ' + X1JP(Math.abs(v), '은', '는') + ' ' + (n === 1 ? '한 점에서만 만난다.' : '서로 다른 ' + n + '개의 점에서 만난다.') + (n === 2 ? ' 이 가운데 한 점에서는 접한다.' : '');
    };
    // graph:3 — 곡선 y = x³ − 3x² + 4 와 직선 y = k
    U.gk = function (k) {
      var rs = XROOT(function (x) { return X0F2(x) - k; }, -1.7, 3.7);
      if (k === 4) rs.push(0); if (k === 0) rs.push(2);
      rs = rs.filter(function (x, i) { return !rs.some(function (y, j) { return j < i && Math.abs(x - y) < .05; }); });
      return XPL({ x: [-1.7, 3.7], y: [-1.9, 5.9], h: 190, xt: [], yt: [], fs: [{ f: X0F2, a: -1.16, b: 3.18, c: 'b', w: 2.2 }], sg: [[-1.7, k, 3.7, k, 'r', 0, 1.8]], ps: rs.map(function (x) { return [x, k, '', 'n', 'r']; }), tx: [k >= 3 ? [-1.65, k, 'y = ' + sgn(k), { c: 'r', a: 's', dy: -6, z: 12 }] : [3.65, k, 'y = ' + sgn(k), { c: 'r', a: 'e', dy: 14, z: 12 }]] });
    };
    U.gkc = function (k) {
      return NB('k = ' + sgn(k)) + ' 일 때 붉은 선은 직선 ' + NB('y = ' + sgn(k)) + ' ' + X1JP(Math.abs(k), '이다.', '다.') + ' 곡선 ' + NB('y = ' + X3 + ' − 3' + X2 + ' + 4') + ' 와 이 직선이 만나는 점을 그림에서 세고, 막대를 움직여 만나는 점이 2개가 되는 k 를 찾는다.';
    };
    // case:0 — 앞의 항이 7 보다 작으면 2배, 7 이상이면 5 를 빼는 수열
    var SQ = function (a) {
      var s = [a], i = -1, j = -1, n, k;
      while (j < 0) { n = s[s.length - 1]; n = n < 7 ? 2 * n : n - 5; k = s.indexOf(n); s.push(n); if (k >= 0) { i = k; j = s.length - 1; } }
      while (s.length < Math.max(j + 3, 7)) { n = s[s.length - 1]; s.push(n < 7 ? 2 * n : n - 5); }
      return { s: s, i: i, j: j };
    };
    U.sq = function (a) {
      var q = SQ(a), xt = [1, q.i + 1, q.j + 1].filter(function (x, k, A) { return A.indexOf(x) === k; });
      return XPL({ x: [0, 11.6], y: [0, 13.5], h: 200, mT: 28, xl: 'n', yl: 'a_n', noO: 1, xt: xt, yt: [], sg: [[q.i + 1, 0, q.i + 1, q.s[q.i], 'r', 1, 1.2], [q.j + 1, 0, q.j + 1, q.s[q.j], 'r', 1, 1.2]],
        ps: q.s.map(function (v, k) { return [k + 1, v, String(v), 'n', k === q.i || k === q.j ? 'r' : k > q.j ? 'y' : 'b']; }) });
    };
    U.sqc = function (a) {
      var q = SQ(a), v = q.s[q.j];
      return '첫째항이 ' + a + ' 이면 ' + q.s.slice(0, q.j + 1).join(', ') + ', … 이다. 제' + (q.j + 1) + '항에서 ' + v + ' ' + X1JP(v, '이', '가') + ' 다시 나온다. 그 뒤는 ' + (q.i ? '제' + (q.i + 1) + '항' : '첫째항') + '부터와 똑같이 되풀이된다.';
    };
    // case:4 — y = |x − 1| 과 y = 2x − 5 의 그래프
    U.ab = function () {
      return XPL({ x: [-1.4, 5.7], y: [-2.6, 5.3], h: 196, xt: [1, 4], yt: [], sg: [[-1.4, 2.4, 1, 0, 'b', 0, 2.2], [1, 0, 5.3, 4.3, 'b', 0, 2.2], [1.2, -2.6, 5.1, 5.2, 'r', 0, 1.8], [2, -1, 2, 1, 'y', 1, 1.1]],
        ps: [[4, 3, '', 'n', 'k'], [2, 1, '', 'n', 'b', 1], [2, -1, '', 'n', 'r', 1]],
        tx: [[4, 3, 'P', { a: 'e', dx: -8, dy: -4, z: 12.5 }], [3, 2, 'y = |x − 1|', { c: 'b', a: 'e', dx: -8, dy: -12, z: 11.5 }], [2, 0, '2', { a: 'e', dx: -4, dy: 14, z: 12 }], [1.5, -2, 'y = 2x − 5', { c: 'r', a: 's', dx: 9, dy: 3, z: 11.5 }]] });
    };
    // all:4 — y = x² − 2ax + 4 에서 x = 1 인 점 A 와 꼭짓점 B
    var AL = [1.5, 1.75, 2, 2.25, 2.5], ALH = [fr('3', '2'), fr('7', '4'), '2', fr('9', '4'), fr('5', '2')], ALA = ['2', fr('3', '2'), '1', fr('1', '2'), '0'], ALB = [fr('7', '4'), fr('15', '16'), '0', '−' + fr('17', '16'), '−' + fr('9', '4')];
    U.alh = function (v) { return 'a = ' + ALH[v]; };
    U.al = function (v) {
      var a = AL[v], g = function (x) { return x * x - 2 * a * x + 4; }, w = Math.sqrt(a * a + 1.1);
      return XPL({ x: [-.9, 5.6], y: [-2.9, 5.5], h: 198, xt: [1], yt: [], fs: [{ f: g, a: a - w, b: a + w, c: 'b', w: 2.2 }], sg: g(1) ? [[1, 0, 1, g(1), 'y', 1, 1.1]] : [], ps: [[1, g(1), '', 'n', 'g'], [a, g(a), '', 'n', 'r']],
        tx: [[1, g(1), 'A', { c: 'g', a: 's', dx: 7, dy: -5, z: 12.5 }], [a, g(a), 'B', { c: 'r', dy: 16, z: 12.5 }]] });
    };
    U.alt = function (v) {
      var ok = v <= 2;
      return [NB('a = ' + ALH[v]) + ' 이면 x = 1 인 점 A 의 y좌표는 ' + NB('5 − 2a = ' + ALA[v]) + ' 이고, 꼭짓점 B 의 y좌표는 ' + NB('4 − ' + pw('a', '2') + ' = ' + ALB[v]) + ' 이다. ' + (ok ? '꼭짓점이 x축보다 아래에 있지 않으므로 모든 실수 x 에 대하여 부등식이 성립한다.' : '점 A 는 x축보다 아래에 있지 않지만 꼭짓점 B 는 x축보다 아래에 있다. 부등식이 성립하지 않는 x 가 있다.')];
    };
    // cand:1 — f(x) = x(x − 3)(x − c) 의 그래프
    U.cd = function (c) {
      var f = function (x) { return x * (x - 3) * (x - c); }, lo = -1.6, hi = 4.7, rs = [0, 3, c].filter(function (x, k, A) { return A.indexOf(x) === k; }), tx = [];
      while (f(lo) < -6.4) lo += .01; while (f(hi) > 6.4) hi -= .01;
      rs.forEach(function (r) {
        var d = (f(r + 1e-4) - f(r - 1e-4)) / 2e-4, o = Math.abs(d) < 1e-3 ? (f(r + .1) > 0 ? { dy: 15 } : { a: 's', dx: 6, dy: -7 }) : d > 0 ? { a: 's', dx: 5, dy: 14 } : { a: 'e', dx: -5, dy: 14 };
        o.z = 12; tx.push([r, 0, sgn(r), o]);
      });
      return XPL({ x: [-1.6, 4.7], y: [-6.8, 6.8], h: 204, noO: 1, xt: [], yt: [], fs: [{ f: f, a: lo, b: hi, c: 'b', w: 2.2 }], ps: rs.map(function (r) { return [r, 0, '', 'n', 'r']; }), tx: tx });
    };
    U.cdc = function (c) {
      if (c === 0) return NB('c = 0') + ' 이면 ' + NB('f(x) = ' + X2 + '(x − 3)') + ' 이다. 서로 다른 실근은 0, 3 뿐이고, 곡선은 x = 0 인 점에서 x축에 접한다.';
      if (c === 3) return NB('c = 3') + ' 이면 ' + NB('f(x) = x' + pw('(x − 3)', '2')) + ' 이다. 서로 다른 실근은 0, 3 뿐이고, 곡선은 x = 3 인 점에서 x축에 접한다.';
      return NB('c = ' + sgn(c)) + ' 이면 ' + NB('f(x) = x(x − 3)(x ' + (c < 0 ? '+ ' : '− ') + Math.abs(c) + ')') + ' 이다. 서로 다른 실근이 ' + [0, 3, c].sort(function (p, q) { return p - q; }).map(sgn).join(', ') + ' 의 3개여서 조건에 맞지 않는다.';
    };
    // edge:2 — 곡선 y = x² (0 ≤ x ≤ 3) 과 직선 y = 2x + k. 막대 값 v 는 2k
    U.ekh = function (v) { return 'k = ' + HF(v); };
    U.ek = function (v) {
      var k = v / 2, g = function (x) { return x * x; }, xa = Math.max(-1.6, (-3.4 - k) / 2), xb = Math.min(4.1, (10.8 - k) / 2), px = Math.max(-1.6, (-2.2 - k) / 2), d = 1 + k, rs = [], ps, tx;
      if (d >= 0) rs = [1 - Math.sqrt(d), 1 + Math.sqrt(d)].filter(function (x, i, A) { return x > -1e-9 && x < 3 + 1e-9 && (!i || Math.abs(x - A[0]) > 1e-6); });
      ps = [[0, 0, '', 'n', 'b'], [3, 9, '', 'n', 'b']].concat(rs.map(function (x) { return [x, x * x, '', 'n', 'r']; }));
      tx = [[0, 0, 'A', k >= 0 ? { a: 's', dx: 8, dy: 14, z: 12.5 } : { a: 'e', dx: -7, dy: -5, z: 12.5 }], [3, 9, 'B', k <= 3 ? { a: 'e', dx: -8, dy: -3, z: 12.5 } : { a: 's', dx: 8, dy: 6, z: 12.5 }], [4, -1.6, 'y = x^2', { c: 'b', a: 'e', z: 11.5 }], [4, -2.7, 'y = 2x + k', { c: 'r', a: 'e', z: 11.5 }]];
      return XPL({ x: [-1.6, 4.1], y: [-3.4, 10.8], h: 216, noO: 1, xt: [3], yt: [9], fs: [{ f: g, a: 0, b: 3, c: 'b', w: 2.6 }], sg: [[xa, 2 * xa + k, xb, 2 * xb + k, 'r', 0, 1.6]], ps: ps, tx: tx });
    };
    U.ekc = function (v) {
      var k = v / 2;
      return NB('k = ' + HF(v)) + ' 일 때의 직선 ' + NB('y = 2x' + (k ? (k < 0 ? ' − ' : ' + ') + HF(Math.abs(v)) : '')) + ' 이다. 곡선 ' + NB('y = ' + X2) + ' 의 ' + NB('0 ≤ x ≤ 3') + ' 인 부분은 점 ' + M.up('A') + '(0, 0) 에서 점 ' + M.up('B') + '(3, 9) 까지다. 이 부분과 직선이 만나는 점을 그림에서 센다.';
    };
    // edge:3 — 닫힌구간 [t, t + 2] 에서 f(x) = x² − 4x 의 최솟값
    U.et = function (t) {
      var f = function (x) { return x * x - 4 * x; }, b = t + 2, xm = t > 2 ? t : b < 2 ? b : 2, lab = function (x, s) { var o = { dy: f(x) <= 0 ? -7 : 15, z: 12.5, c: 'g' }; if (x === 0) { o.a = 's'; o.dx = 5; } if (x === 4) { o.a = 'e'; o.dx = -5; } return [x, 0, s, o]; };
      return XPL({ x: [-1.8, 5.8], y: [-5.6, 6.2], h: 204, xt: [], yt: [], fs: [{ f: f, a: -1.17, b: 5.17, c: 'k', w: 1.5 }, { f: f, a: t, b: b, c: 'b', w: 3.2 }], sg: [[t, 0, b, 0, 'g', 0, 4], [t, 0, t, f(t), 'y', 1, 1.1], [b, 0, b, f(b), 'y', 1, 1.1]], ps: [[xm, f(xm), '', 'n', 'r']],
        tx: [lab(t, 't'), lab(b, 't + 2'), [xm, f(xm), 'P', xm === 2 ? { c: 'r', dy: 16, z: 12.5 } : xm < 2 ? { c: 'r', a: 'e', dx: -7, dy: 12, z: 12.5 } : { c: 'r', a: 's', dx: 7, dy: 12, z: 12.5 }]] });
    };
    U.etc = function (t) {
      return NB('t = ' + sgn(t)) + ' 이면 닫힌구간은 [' + sgn(t) + ', ' + sgn(t + 2) + '] 이다. 꼭짓점의 x좌표 2 가 이 구간에 들어 있' + (t >= 0 && t <= 2 ? '다.' : '지 않다.') + ' 이 구간에서 함숫값이 가장 작은 점 P 를 그림에서 확인한다.';
    };
    // two:4 — 두 삼각형 ABD, BCD 가 같이 쓰는 변 BD
    U.tw = function () {
      var A = [1.2, 2.6], B = [0, 0], C = [2.9, -2.1], D = [4, 0], L = function (p, q, c, w) { return [p[0], p[1], q[0], q[1], c || 'k', 0, w || 2]; };
      return XPL({ x: [-1.8, 5.8], y: [-2.7, 3.2], eq: 1, ax: 0, sg: [L(A, B), L(A, D), L(C, B), L(C, D), L(B, D, 'r', 2.8)],
        tx: [[A[0], A[1], 'A', { dy: -7, z: 13 }], [B[0], B[1], 'B', { dx: -10, dy: 4, z: 13 }], [C[0], C[1], 'C', { dy: 17, z: 13 }], [D[0], D[1], 'D', { dx: 10, dy: 4, z: 13 }], [2, 0, '같이 쓰는 변', { c: 'r', dy: -9, z: 12 }]] });
    };
    return U;
  })();
  var X0SEQ = [1, 2, 4, 8, 3, 6, 12, 7, 2, 4, 8];
  L.add('X0', [
    { id: 'read', n: '구하는 것부터 읽는다', s: '끝에서 거꾸로 올라간다', ty: [], chk: [],
      gist: { f: ['xflow', { it: [['구하는 것', '맨 끝 문장', 'r'], ['필요한 것', '정하는 식', 'a'], ['조건', '식으로 옮긴다', 'b']] }], box: ['구하는 것 → 필요한 것 → 조건'], t: ['조건은 구하는 것에 닿을 만큼만 쓴다.'] },
      cards: [
        { k: 'hook', h: '조건이 많을수록 손이 멈춘다',
          t0: ['4점 문제 앞에서 가장 흔한 모습은 이것이다. 첫 줄부터 읽으며 눈에 띄는 계산을 시작하고, 중간에 무엇을 구하던 것인지 잊는다.'],
          f: ['xflow', { it: [['구하는 것', '맨 끝 문장', 'r'], ['필요한 것', '정하는 식', 'a'], ['조건', '식으로 옮긴다', 'b']] }],
          t: ['차례를 바꾼다. <b>구하는 것</b>을 먼저 읽고, 그 값을 알려면 무엇이 있어야 하는지 적은 다음, 조건에서 그것을 찾는다.', '조건은 구하는 것에 닿을 만큼만 쓰면 된다. 구할 수 없는 것까지 구하려다 시간을 잃는다.'] },
        { k: 'rule', h: '세 줄 메모',
          rows: [['구하는 것', '맨 끝 문장에 밑줄을 긋는다. 값인가, 개수인가, 합인가'], ['필요한 것', '그 값을 식으로 쓰면 무엇이 있어야 하나'], ['조건', '조건 하나를 식 한 줄로 옮긴다']], rh: ['적을 것', '확인할 것'],
          box: ['구하는 것 → 필요한 것 → 조건'],
          t: ['풀다가 손이 멈추면 풀이를 처음부터 다시 읽지 말고 이 세 줄을 본다. 아직 쓰지 않은 조건이 남아 있으면 그것이 다음 걸음이다.'] },
        { k: 'walk', h: '모르는 것은 2개, 조건은 1개', q: '등차수열 {' + XAN + '} 에서 ' + NB(XSB('a', '2') + ' + ' + XSB('a', '8') + ' = 14') + ' 일 때, 첫째항부터 제9항까지의 합은?',
          steps: [[NB(XSB('S', '9') + ' = ' + fr('9(' + XSB('a', '1') + ' + ' + XSB('a', '9') + ')', '2')), '구하는 것부터 식으로 쓴다. 첫째항과 공차를 따로 알 필요가 없다. ' + NB(XSB('a', '1') + ' + ' + XSB('a', '9')) + ' 하나만 있으면 된다.'],
            [NB(XSB('a', '1') + ' + ' + XSB('a', '9') + ' = ' + XSB('a', '2') + ' + ' + XSB('a', '8')), '필요한 것을 조건에서 찾는다. 등차수열에서는 번호의 합이 같으면 두 항의 합도 같다. 1 + 9 = 2 + 8 이다.'],
            [NB(XSB('S', '9') + ' = ' + fr('9 × 14', '2') + ' = 63'), '조건 하나로 끝난다.']], a: '63',
          ask: ['첫째항과 공차를 각각 구할 수 있을까?', '구할 수 없다. 조건은 식 하나뿐인데 모르는 것이 둘이다. 구하는 것부터 보았기 때문에 구할 필요가 없다는 것을 알 수 있었다.'] },
        { k: 'trap', h: '구하는 것을 바꿔 읽는 실수',
          bad: 'a + b 의 값을 구하라는 문제에서 a 의 값을 구하고 답으로 적는다. 또는 f' + PR + '(2) 를 묻는데 f(2) 를 적는다.',
          good: '답을 적기 전에 맨 끝 문장을 한 번 더 읽는다. 5초면 된다. 계산이 다 맞았는데 틀리는 문제는 대부분 여기서 나온다.' }
      ] },
    { id: 'trans', n: '조건을 식으로 옮긴다', s: '말 한 줄이 식 한 줄이다', ty: [], chk: [],
      gist: { box: ['x축에 접한다: f(a) = 0, f' + PR + '(a) = 0', '극값을 갖는다: f' + PR + '(a) = 0 이고 f' + PR + '(x) 의 부호가 바뀐다', '모든 실수에서 f(x) ≥ 0: (최솟값) ≥ 0'], t: ['조건 하나를 식 한 줄로 옮겨 적는다.'] },
      cards: [
        { k: 'hook', h: '문제는 우리말로 쓴 식이다',
          t0: ['“곡선이 x축에 접한다.” 이 문장을 읽고 고개만 끄덕이면 아무 일도 일어나지 않는다. 식으로 바꿔 적어야 다음 줄이 나온다.'],
          f: X0U.tr, ctl: { k: 'tabs', o: ['a = −1', 'a = 1', 'a = 2'], v: 1 }, cap: X0U.trc,
          t: ['곡선 y = f(x) 가 점 P(a, 0) 에서 x축에 접하면 <b>f(a) = 0</b> 이고 <b>f' + PR + '(a) = 0</b> 이다. 문장 하나가 식 2개가 되었다. 단추를 눌러 a 를 바꿔도 두 식은 그대로다.', '문제의 조건은 거의 모두 이렇게 정해진 식으로 옮겨진다. 여러 번 본 것은 보자마자 쓸 수 있게 익혀 둔다.'] },
        { k: 'see', h: '미적분에서 자주 옮기는 말',
          rows: [['x = a 에서 연속이다', NB(XLM('a', 'f(x)') + ' = f(a)')], ['x = a 에서 미분가능하다', '연속이고, 왼쪽과 오른쪽에서 구한 미분계수가 같다'], ['x = a 에서 극값을 갖는다', 'f' + PR + '(a) = 0 이고 f' + PR + '(x) 의 부호가 바뀐다'], ['곡선이 x축에 접한다', 'f(a) = 0, f' + PR + '(a) = 0'], ['두 곡선이 x = a 에서 접한다', 'f(a) = g(a), f' + PR + '(a) = g' + PR + '(a)'], ['모든 실수 x 에서 f(x) ≥ 0', '(f(x) 의 최솟값) ≥ 0'], ['실수 전체에서 증가한다', '모든 x 에서 f' + PR + '(x) ≥ 0'], ['서로 다른 세 실근을 갖는다', '그래프가 x축과 세 점에서 만난다']], rh: ['문제의 말', '옮긴 식'],
          t: ['f(x) 와 g(x) 가 다항함수일 때다.'] },
        { k: 'see', h: '대수, 확률과 통계에서 자주 옮기는 말',
          rows: [['a, b, c 가 이 순서대로 등차수열', '2b = a + c'], ['a, b, c 가 이 순서대로 등비수열', sq('b') + ' = ac'], [XLG('a', 'b') + ' 가 정의된다', 'a > 0, a ≠ 1, b > 0'], [XSB('S', 'n') + ' 이 주어졌다', NB(XAN + ' = ' + XSB('S', 'n') + ' − ' + XSB('S', 'n−1')) + ' (n ≥ 2), ' + NB(XSB('a', '1') + ' = ' + XSB('S', '1'))], ['“적어도 하나는 …이다”', '1 − (하나도 그렇지 않을 확률)'], ['두 사건 A, B 가 서로 독립이다', 'P(A∩B) = P(A)P(B)'], ['이웃하지 않게 세운다', '나머지를 먼저 세우고 그 사이사이와 양 끝에 넣는다']], rh: ['문제의 말', '옮긴 식'] },
        { k: 'walk', h: '“접한다” 를 옮기면', q: '곡선 ' + NB('y = ' + X3 + ' − 3' + X2 + ' + k') + ' 가 x축에 접하도록 하는 양수 k 의 값은?',
          f: X0U.tk, ctl: { k: 'slide', min: 1, max: 6, step: 1, v: 2, name: 'k', lab: function (v) { return 'k = ' + v; } }, cap: X0U.tkc,
          steps: [['f(a) = 0, f' + PR + '(a) = 0', '“x축에 접한다” 를 식으로 옮긴다. 접하는 점의 x좌표를 a 라 한다.'],
            [NB('f' + PR + '(x) = 3' + X2 + ' − 6x = 3x(x − 2)'), '두 식 가운데 k 가 없는 쪽부터 푼다. a = 0 또는 a = 2 다.'],
            ['f(0) = k = 0 또는 f(2) = k − 4 = 0', '남은 식 f(a) = 0 에 넣는다.'],
            ['k = 4', 'k 는 양수이므로 k = 0 은 버린다.']], a: '4',
          ask: ['이 조건을 그래프의 말로 바꾸면?', '극값이 0 이라는 뜻이다. 극댓값 k 가 0 이거나 극솟값 k − 4 가 0 이다.'] },
        { k: 'trap', h: 'f' + PR + '(a) = 0 만 쓰고 끝내는 실수',
          f: XPL({ x: [-1.7, 1.7], y: [-2.6, 2.6], h: 160, xt: [], yt: [], fs: [{ f: function (x) { return x * x * x; }, c: 'b', w: 2.2 }], sg: [[-0.9, 0, 0.9, 0, 'r', 0, 2.4]], ps: [[0, 0, '', 'n', 'r']], tx: [[0.25, -0.8, '접선의 기울기는 0', { c: 'r', a: 's', z: 12 }], [0.25, -1.45, '극값은 아니다', { c: 'r', a: 's', z: 12 }]] }),
          bad: '“x = a 에서 극값을 갖는다” 를 f' + PR + '(a) = 0 으로만 옮긴다.',
          good: NB('f(x) = ' + X3) + ' 은 f' + PR + '(0) = 0 이지만 x = 0 에서 극값을 갖지 않는다. f' + PR + '(x) 의 부호가 바뀌지 않기 때문이다. 상수를 구한 뒤에는 그 값에서 부호가 실제로 바뀌는지 확인한다.' }
      ] },
    { id: 'graph', n: '식이 막히면 그래프로 옮긴다', s: '방정식은 두 그래프가 만나는 점이다', ty: [], chk: [],
      gist: { f: X0CUT(1), box: ['f(x) = k 의 서로 다른 실근의 개수<br>= 곡선 y = f(x) 와 직선 y = k 가 만나는 점의 개수'], t: ['k 가 극값과 같아질 때를 경계로 개수가 바뀐다.'] },
      cards: [
        { k: 'hook', h: '풀 수 없는 방정식',
          t0: ['방정식 ' + NB(X3 + ' − 3x − k = 0') + ' 이 서로 다른 세 실근을 갖도록 하는 k 의 값의 범위를 구하려 한다. 그런데 이 방정식은 k 가 있어서 인수분해할 수 없다.'],
          f: X0CUT(1),
          t: ['근을 구하지 않아도 된다. 묻는 것은 근의 <b>개수</b>다.', 'k 를 우변으로 넘겨 ' + NB(X3 + ' − 3x = k') + ' 로 쓰면, 곡선 ' + NB('y = ' + X3 + ' − 3x') + ' 와 직선 y = k 가 만나는 점의 개수를 세는 문제가 된다.'] },
        { k: 'see', h: '직선 y = k 를 움직인다',
          f: X0CUT, ctl: { k: 'slide', min: -3, max: 3, v: 0, step: 1, name: 'k', lab: function (v) { return 'k = ' + sgn(v); } },
          cap: X0U.gc,
          t: ['k 가 극솟값 −2 보다 크고 극댓값 2 보다 작을 때만 곡선과 직선 y = k 가 서로 다른 세 점에서 만난다. 답은 ' + NB('−2 &lt; k &lt; 2') + ' 다.', 'k 가 극댓값 2 나 극솟값 −2 와 같아지는 순간 만나는 점의 개수가 바뀐다. 그래서 이런 문제에서 먼저 구할 것은 언제나 <b>극값</b>이다.'] },
        { k: 'rule', h: '문자를 한쪽으로 몬다',
          f: ['xflow', { it: [['넘긴다', 'f(x) = k', 'b'], ['그린다', '극값을 구한다', 'a'], ['센다', '만나는 점', 'r']] }],
          box: ['f(x) = k 의 서로 다른 실근의 개수<br>= 곡선 y = f(x) 와 직선 y = k 가 만나는 점의 개수'],
          t: ['움직이는 것은 단순할수록 좋다. k 가 섞인 곡선을 움직이지 말고, k 를 우변에 혼자 남겨 직선 y = k 를 움직인다.', 'k 가 x 에 곱해져 있으면 ' + NB('f(x) = k(x − a)') + ' 꼴로 만든다. 직선 ' + NB('y = k(x − a)') + ' 는 k 의 값에 관계없이 점 (a, 0) 을 지나고, k 는 이 직선의 기울기다. k 를 바꾸면 직선이 점 (a, 0) 을 중심으로 돈다.'] },
        { k: 'walk', h: '개수가 주어진 문제', q: 'x 에 대한 방정식 ' + NB(X3 + ' − 3' + X2 + ' + 4 − k = 0') + ' 의 서로 다른 실근의 개수가 2 가 되도록 하는 모든 실수 k 의 값의 합은?',
          f: X0U.gk, ctl: { k: 'slide', min: -1, max: 5, step: 1, v: 2, name: 'k', lab: function (v) { return 'k = ' + sgn(v); } }, cap: X0U.gkc,
          steps: [[NB(X3 + ' − 3' + X2 + ' + 4 = k'), 'k 를 넘긴다. 곡선 y = f(x) 와 직선 y = k 가 만나는 점의 개수를 센다.'],
            [NB('f' + PR + '(x) = 3x(x − 2)'), 'k 가 극값과 같아질 때를 경계로 개수가 바뀐다. f(x) 는 x = 0 에서 극대, x = 2 에서 극소다.'],
            ['f(0) = 4, f(2) = 0', '극댓값과 극솟값을 구한다.'],
            ['k = 4 또는 k = 0', '곡선과 직선 y = k 가 두 점에서 만나는 것은 k 가 극댓값 4 이거나 극솟값 0 일 때다. k = 4 이면 점 (0, 4) 에서 접하고 점 (3, 4) 에서 만난다. k = 0 이면 점 (2, 0) 에서 접하고 점 (−1, 0) 에서 만난다.']], a: '4' },
        { k: 'trap', h: '접하는 점을 2개로 세는 실수',
          f: XPL({ x: [-1.7, 3.7], y: [-1.6, 5.8], h: 190, xt: [3], yt: [], fs: [{ f: X0F2, c: 'b', w: 2.2 }], sg: [[-1.7, 4, 3.7, 4, 'r', 1, 1.6], [3, 0, 3, 4, 'y', 1, 1.1]], ps: [[0, 4, '', 'n', 'r'], [3, 4, '', 'n', 'r']], tx: [[-1.65, 4, 'y = 4', { c: 'r', a: 's', dy: -6 }], [0, 4, '접하는 점 1개', { c: 'r', a: 's', dx: 8, dy: -9 }], [3, 4, '지나가는 점 1개', { c: 'r', a: 'e', dx: -8, dy: 17 }]] }),
          bad: 'k = 4 일 때 접하는 점은 중근이니 2개로 세어, 실근이 모두 3개라고 답한다.',
          good: '“서로 다른 실근의 개수” 는 만나는 <b>점</b>의 개수다. 접하는 점도 점 하나다. k = 4 일 때 서로 다른 실근은 2개다.' }
      ] },
    { id: 'case', n: '작은 경우부터 써 본다', s: '늘어놓으면 규칙이 보인다', ty: [], chk: [],
      gist: { box: ['일반항이 보이지 않는 수열은 같은 수가 다시 나올 때까지 쓴다.', '경우는 빠짐없이, 겹치지 않게 나눈다.'], t: ['나눈 갈래마다 끝까지 가고, 구한 값이 그 갈래의 조건에 맞는지 확인한다.'] },
      cards: [
        { k: 'hook', h: '식으로 풀리지 않는 수열',
          t0: ['앞의 항이 7 보다 작으면 2배 하고, 7 이상이면 5 를 빼는 수열이 있다. 일반항을 구하려 하면 막힌다. 막대로 첫째항을 바꿔 본다.'],
          f: X0U.sq, ctl: { k: 'slide', min: 1, max: 5, step: 1, v: 1, name: '첫째항', lab: function (v) { return '첫째항 ' + v; } }, cap: X0U.sqc,
          t: ['이런 수열은 <b>직접 써 본다</b>. 첫째항이 1 이면 1, 2, 4, 8, 3, 6, 12, 7, 2, 4, 8, … 로 제9항에서 2 가 다시 나온다.', '같은 수가 다시 나오면 그 뒤는 앞에서 쓴 것과 똑같이 되풀이된다. 다음 항은 바로 앞의 항 하나로 정해지기 때문이다.'] },
        { k: 'walk', h: '되풀이되는 부분 찾기', q: '수열 {' + XAN + '} 이 ' + NB(XSB('a', '1') + ' = 1') + ' 이고, 모든 자연수 n 에 대하여<br>' + XSB('a', 'n+1') + ' = ' + XCS([['2' + XAN, '(' + XAN + ' &lt; 7)'], [XAN + ' − 5', '(' + XAN + ' ≥ 7)']]) + '<br>를 만족시킬 때, ' + XSB('a', '50') + ' 의 값은?',
          steps: [['1, 2, 4, 8, 3, 6, 12, 7, 2, …', '같은 수가 다시 나올 때까지 쓴다. 다시 나오면 그 뒤는 똑같이 되풀이된다.'],
            ['제2항부터 2, 4, 8, 3, 6, 12, 7 이 되풀이된다', '되풀이가 시작하는 항의 번호 2 와, 되풀이되는 수의 개수 7 을 적는다. 첫째항 1 은 되풀이되는 부분에 들어가지 않는다.', X0U.sq(1)],
            ['50 − 1 = 49 = 7 × 7', '제2항을 첫 번째로 세면 제50항은 49번째다. 49 는 7 로 나누어떨어지므로, 되풀이되는 7개의 수 가운데 마지막 수 7 이다.'],
            [NB(XSB('a', '50') + ' = 7'), '']], a: '7',
          ask: ['제50항까지 다 써야 할까?', '아니다. 2 가 두 번째로 나온 제9항에서 멈추면 된다.'] },
        { k: 'rule', h: '경우를 나누는 기준',
          rows: [['절댓값 기호', '안의 식이 0 이상일 때와 음수일 때'], ['자연수 n 에 대한 조건', 'n = 1, 2, 3 을 차례로 넣어 본다'], ['0 이 들어갈 수 있는 자리', '0 이 들어갈 때와 아닐 때'], ['문자가 든 구간에서의 최댓값', '극값을 갖는 점이 구간 안에 있을 때와 밖에 있을 때']], rh: ['이런 것이 보이면', '이렇게 나눈다'],
          box: ['빠짐없이, 겹치지 않게'],
          t: ['나눈 경우를 모두 합하면 전체가 되는지, 두 경우에 함께 들어가는 것이 없는지 확인한다.'] },
        { k: 'walk', h: '0 이 걸리는 경우의 수', q: '5개의 숫자 0, 1, 2, 3, 4 에서 서로 다른 3개를 골라 만들 수 있는 세 자리 짝수의 개수는?',
          steps: [['일의 자리: 0, 2, 4', '조건이 걸린 자리부터 정한다. 짝수인지는 일의 자리가 정한다.'],
            ['일의 자리가 0 일 때: 4 × 3 = 12', '백의 자리에 0 이 올 수 없다는 조건이 이 경우에는 저절로 지켜진다. 그래서 0 인 경우를 따로 뗀다. 백의 자리는 남은 4개, 십의 자리는 남은 3개다.', ['p1slots', { n: [4, 3, 1], lab: ['백의 자리', '십의 자리', '일의 자리'], note: '일의 자리가 0', res: '4 × 3 × 1 = 12' }]],
            ['일의 자리가 2 또는 4 일 때: 3 × 3 × 2 = 18', '일의 자리는 2, 4 의 2개다. 백의 자리는 0 과 일의 자리 숫자를 뺀 3개, 십의 자리는 남은 3개다.', ['p1slots', { n: [3, 3, 2], lab: ['백의 자리', '십의 자리', '일의 자리'], note: '일의 자리가 2 또는 4', res: '3 × 3 × 2 = 18' }]],
            ['12 + 18 = 30', '두 경우는 겹치지 않으므로 더한다.']], a: '30' },
        { k: 'trap', h: '경우를 나눈 뒤에 빠뜨리는 실수',
          t0: ['방정식 ' + NB('|x − 1| = 2x − 5') + ' 를 푼다. 절댓값 기호 안의 식 x − 1 이 0 이상일 때와 음수일 때로 경우를 나눈다.'],
          f: X0U.ab(),
          rows: [['x ≥ 1 일 때', NB('x − 1 = 2x − 5') + ' 에서<br>x = 4<br>x ≥ 1 에 맞음'], ['x &lt; 1 일 때', NB('−(x − 1) = 2x − 5') + ' 에서<br>x = 2<br>x &lt; 1 에 맞지 않음']], rh: ['나눈 경우', '풀어서 나온 값'],
          bad: 'x &lt; 1 일 때 나온 x = 2 를 확인하지 않고 답에 넣어 “x = 2 또는 x = 4”라고 쓴다. 또는 x ≥ 1 일 때만 풀고 나머지 경우는 보지 않는다.',
          good: 'x = 2 는 x &lt; 1 이라는 조건에 맞지 않으므로 버린다. 실제로 x = 2 를 넣으면 좌변은 1, 우변은 −1 이다. 답은 x = 4 하나다.',
          t: ['그림에서도 두 그래프 ' + NB('y = |x − 1|') + ' 과 ' + NB('y = 2x − 5') + ' 는 점 P(4, 3) 한 곳에서만 만난다. x = 2 일 때 두 그래프 위의 점의 y좌표는 1 과 −1 로 서로 다르다.', '경우를 나누면 풀이가 여러 갈래가 된다. 갈래마다 끝까지 풀고, 구한 값이 그 갈래의 조건에 맞는지 확인한 다음 모은다.'] }
      ] },
    { id: 'count', n: '문자의 개수와 식의 개수를 센다', s: '모자라는 식 하나가 어디에 숨었는지 찾는다', ty: [], chk: [],
      gist: { f: ['xflow', { it: [['문자', '몇 개인가', 'b'], ['식', '몇 개인가', 'a'], ['모자라면', '숨은 조건', 'r']] }], box: ['문자 n개를 정하려면 식 n개가 있어야 한다'], t: ['식이 모자라면 자연수 조건, 범위, 그래프의 모양에서 찾는다.'] },
      cards: [
        { k: 'hook', h: '풀 수 있는지 먼저 아는 방법',
          t0: ['등차수열 {' + XAN + '} 에서 ' + NB(XSB('a', '3') + ' = 7,') + ' ' + NB(XSB('a', '7') + ' = 19') + ' 라고 하자. 모르는 것은 첫째항과 공차, 문자 2개다. 조건도 식 2개다. 그래서 풀린다.'],
          f: ['xflow', { it: [['문자', '몇 개인가', 'b'], ['식', '몇 개인가', 'a'], ['모자라면', '숨은 조건', 'r']] }],
          t: ['어려운 문제는 식을 하나 모자라게 준다. 조건을 다 쓴 것 같은데 답이 나오지 않는 까닭이다.', '문자와 식의 개수를 세면 두 가지가 보인다. 지금 바로 풀 수 있는가, 아니면 <b>식 하나를 더 찾아야</b> 하는가.'] },
        { k: 'rule', h: '문자와 식을 세는 표',
          rows: [['등차수열, 등비수열', '문자 2개<br>첫째항과 공차(공비)'], ['최고차항의 계수가 1 인 삼차함수', '문자 3개<br>' + NB(X3 + ' + a' + X2 + ' + bx + c')], ['x = a 에서 극값 b', '식 2개<br>' + NB('f' + PR + '(a) = 0,') + ' ' + NB('f(a) = b')], ['x = a 에서 x축에 접한다', '식 2개<br>' + NB('f(a) = 0,') + ' ' + NB('f' + PR + '(a) = 0')], ['모든 실수 x 에 대하여', '식 여러 개<br>계수마다 하나씩']], rh: ['문제에 나온 말', '세는 법'],
          box: ['문자의 개수 = 식의 개수이면 값이 정해진다'],
          t: ['식이 모자랄 때 찾아볼 곳은 셋이다. 「자연수」 「정수」 라는 말, 범위를 주는 부등식, 그리고 그래프의 모양이다.', '식이 모자라도 풀리는 경우가 하나 더 있다. 구하는 것이 문자 하나가 아니라 a + b 같은 묶음일 때다. 이것은 「구하는 것부터 읽는다」 에서 다루었다.'] },
        { k: 'walk', h: '기본 · 세면 풀리는 문제', q: '최고차항의 계수가 1 인 삼차함수 f(x) 가 x = 1 에서 극댓값 2 를 갖고 f(0) = 0 일 때, f(2) 의 값은?',
          f: X0CN(),
          steps: [[NB('f(x) = ' + X3 + ' + a' + X2 + ' + bx + c'), '문자부터 센다. 최고차항의 계수가 정해져 있으므로 모르는 문자는 a, b, c 로 3개다.'],
            [NB('f(0) = 0,') + ' ' + NB('f' + PR + '(1) = 0,') + ' ' + NB('f(1) = 2'), '식을 센다. 「x = 1 에서 극댓값 2」 는 식 2개다. 문자 3개에 식 3개이므로 더 찾을 것이 없다.'],
            [NB('c = 0,') + ' ' + NB('3 + 2a + b = 0,') + ' ' + NB('1 + a + b = 2'), '세 식을 그대로 옮긴다.'],
            [NB('a = −4,') + ' ' + NB('b = 5'), '둘째 식에서 셋째 식을 빼면 ' + NB('2 + a = −2') + ' 다.'],
            [NB('f(2) = 8 − 16 + 10 = 2'), NB('f(x) = ' + X3 + ' − 4' + X2 + ' + 5x') + ' 에 넣는다.']], a: '2',
          ask: ['x = 1 에서 정말 극대일까?', '극대가 맞다. ' + NB('f' + PR + '(x) = (3x − 5)(x − 1)') + ' 이고, x = 1 의 앞뒤에서 부호가 양에서 음으로 바뀐다.'] },
        { k: 'walk', h: '고난도 · 식이 하나 모자란 문제', q: '모든 항이 자연수인 등차수열 {' + XAN + '} 이 ' + NB(XSB('a', '3') + ' × ' + XSB('a', '5') + ' = 45') + ' 를 만족시킬 때, ' + XSB('a', '10') + ' 의 값은?',
          steps: [['문자 2개, 식 1개', '첫째항 a 와 공차 d 를 정해야 하는데 식은 ' + NB('(a + 2d)(a + 4d) = 45') + ' 하나다. 식 하나가 모자란다.'],
            ['d 는 0 이상의 정수', '숨은 조건을 찾는다. 「모든 항이 자연수」 다. 이웃한 두 항의 차는 정수이고, 공차가 음수이면 언젠가 항이 음수가 된다.'],
            [NB('45 = 1 × 45 = 3 × 15 = 5 × 9'), '자연수 조건이 모자란 식 하나를 대신한다. 두 자연수의 곱이 45 인 경우는 셋뿐이다. 작은 쪽이 ' + XSB('a', '3') + ' 이다.'],
            [NB(XSB('a', '5') + ' − ' + XSB('a', '3') + ' = 2d'), '두 수의 차가 2d 다. 차는 44, 12, 4 이므로 d 는 22, 6, 2 다.'],
            [NB('d = 2,') + ' ' + NB('a = 1'), NB('a = ' + XSB('a', '3') + ' − 2d') + ' 가 자연수인지 본다. 1 − 44 와 3 − 12 는 음수다. 5 − 4 = 1 만 된다.', ['tbl', { cols: ['1, 45', '3, 15', '5, 9'], cn: '두 항', lw: 92, cw: 60, ch: 30, z: 13, rows: [{ n: '두 항의 차 2d', v: ['44', '12', '4'] }, { n: '공차 d', v: ['22', '6', '2'] }, { n: '첫째항 a', v: ['−43', '−9', '1'], hc: 2 }] }]],
            [NB(XSB('a', '10') + ' = 1 + 9 × 2 = 19'), '첫째항과 공차가 정해졌다.']], a: '19',
          ask: ['공차가 0 인 경우는 왜 없을까?', '공차가 0 이면 모든 항이 같아서 한 항의 제곱이 45 여야 한다. 제곱해서 45 가 되는 자연수는 없다.'] },
        { k: 'trap', h: '한 줄을 식 하나로만 세는 실수',
          f: X0CN(),
          bad: '「x = 1 에서 극댓값 2 를 갖는다」 를 ' + NB('f' + PR + '(1) = 0') + ' 하나로만 옮긴다. 식이 모자라서 더 나아가지 못한다.',
          good: '이 한 줄에는 식이 2개 들어 있다. ' + NB('f' + PR + '(1) = 0') + ' 과 ' + NB('f(1) = 2') + ' 다. 「점 (1, 2) 에서 접한다」, 「x축에 접한다」 도 식 2개다. 접선의 기울기에 대한 식과 함숫값에 대한 식을 따로 센다.' }
      ] },
    { id: 'all', n: '「모든」 이 붙은 조건을 읽는다', s: '등식이면 값을 넣고, 부등식이면 최솟값을 본다', ty: [], chk: [],
      gist: { f: ['xflow', { it: [['「모든」', '이 보이면', 'b'], ['등식', '값을 넣는다', 'a'], ['부등식', '최솟값', 'r']] }], box: ['등식에는 값을 넣고,<br>부등식은 최댓값·최솟값으로 옮긴다'], t: ['등식은 넣은 값마다 식이 하나씩 생긴다. 부등식은 값을 넣어서는 풀리지 않는다.'] },
      cards: [
        { k: 'hook', h: '식 하나에 든 수많은 조건',
          t0: ['「모든 실수 x 에 대하여」 로 시작하는 조건은 식 하나처럼 보인다. 하지만 x 에 어떤 수를 넣어도 성립한다는 뜻이다. 넣는 수마다 식이 하나씩 생긴다.'],
          f: ['xflow', { it: [['「모든」', '이 보이면', 'b'], ['등식', '값을 넣는다', 'a'], ['부등식', '최솟값', 'r']] }],
          t: ['그래서 <b>내가 고른 수</b>를 넣어도 된다. 한 변이 0 이 되는 수, 구하는 값이 바로 나오는 수를 고른다.', '다만 이것은 등식일 때의 이야기다. 부등식에 「모든」 이 붙으면 읽는 법이 달라진다.'] },
        { k: 'rule', h: '「모든」 을 읽는 표',
          rows: [['A = B 꼴', '값을 넣는다<br>계수를 견준다'], [NB('f(−x) = f(x)'), '홀수 차수의 항이 없다'], [NB('f(x) ≥ k'), '최솟값이 k 이상'], [NB('f(x) ≥ f(a)'), 'f(a) 가 최솟값<br>' + NB('f' + PR + '(a) = 0')], [NB('f' + PR + '(x) ≥ 0'), '감소하는 구간이 없다']], rh: ['모든 x 에 대하여', '읽는 법'],
          box: ['등식에는 값을 넣고,<br>부등식은 최댓값·최솟값으로 옮긴다'],
          t: ['넣을 값을 고르는 기준은 셋이다. 인수가 0 이 되는 값, 0 과 1, 그리고 구하는 것에 들어 있는 값이다.', '표의 둘째 줄부터는 f(x) 가 다항함수일 때다. 넷째 줄의 까닭: 모든 x 에서 f(x) 가 f(a) 이상이면 f(a) 는 최솟값이고, 다항함수는 최솟값을 갖는 곳에서 극소다.'] },
        { k: 'walk', h: '기본 · 값을 골라 넣는 문제', q: '다항식 f(x) 가 모든 실수 x 에 대하여 ' + NB('(x − 1)f(x) = ' + X3 + ' + a' + X2 + ' − 4') + ' 를 만족시킬 때, f(2) 의 값은? (단, a 는 상수이다.)',
          steps: [['x = 1 을 넣는다', '좌변이 0 이 되는 값을 고른다. f(1) 을 몰라도 식이 하나 생긴다.'],
            [NB('0 = 1 + a − 4,') + ' ' + NB('a = 3'), '문자 a 가 정해진다.'],
            ['x = 2 를 넣는다', '구하는 것이 f(2) 다. f(x) 의 식을 구하지 않고 2 를 바로 넣는다.'],
            [NB('1 × f(2) = 8 + 12 − 4'), 'x = 2 이면 x − 1 = 1 이다.']], a: '16',
          ask: ['f(0) 의 값은?', '4. x = 0 을 넣으면 ' + NB('−f(0) = −4') + ' 다.'] },
        { k: 'walk', h: '고난도 · 「모든」 이 둘인 문제', q: '최고차항의 계수가 1 인 사차함수 f(x) 가 다음 조건을 만족시킬 때, f(1) 의 값은?<br>(가) 모든 실수 x 에 대하여 ' + NB('f(−x) = f(x)') + ' 이다.<br>(나) 모든 실수 x 에 대하여 ' + NB('f(x) ≥ f(2)') + ' 이고 f(2) = 0 이다.',
          f: X0AL(0),
          steps: [[NB('f(x) = ' + pw('x', '4') + ' + a' + X2 + ' + b'), '(가) 는 등식이다. x 대신 −x 를 넣어도 식이 같으려면 ' + X3 + ' 의 항과 x 의 항이 없어야 한다. 문자가 4개에서 2개로 줄어든다.'],
            [NB('f' + PR + '(2) = 0'), '(나) 는 부등식이다. 값을 넣지 않는다. f(2) 가 최솟값이라는 뜻이므로 x = 2 에서 극소다.'],
            [NB('32 + 4a = 0,') + ' ' + NB('a = −8'), NB('f' + PR + '(x) = 4' + X3 + ' + 2ax') + ' 에 2 를 넣는다.'],
            [NB('16 − 32 + b = 0,') + ' ' + NB('b = 16'), 'f(2) = 0 을 쓴다. 문자 2개에 식 2개다.'],
            [NB('f(1) = 1 − 8 + 16 = 9'), NB('f(x) = ' + pw('x', '4') + ' − 8' + X2 + ' + 16') + ' 에 넣는다.']], a: '9',
          ask: ['f(x) 를 인수분해하면?', NB(pw('(x − 2)', '2') + pw('(x + 2)', '2')) + '. 그래프가 x = 2 와 x = −2 에서 x축에 접한다. 최솟값이 0 이라는 조건과 맞는다.'] },
        { k: 'trap', h: '부등식에 값을 넣는 실수',
          f: X0U.al, ctl: { k: 'slide', min: 0, max: 4, step: 1, v: 3, name: 'a', lab: X0U.alh },
          bad: '「모든 실수 x 에 대하여 ' + NB(X2 + ' − 2ax + 4 ≥ 0') + '」 에 x = 1 을 넣어 ' + NB('5 − 2a ≥ 0') + ' 을 얻고, ' + NB('a ≤ ' + fr('5', '2')) + ' 라고 답한다.',
          good: '값 하나를 넣어 얻은 것은 그 값에서만 맞는 조건이다. 막대로 a 를 2 보다 크게 하면, x = 1 인 점 A 는 x축보다 아래에 있지 않은데 꼭짓점 B 는 x축보다 아래로 내려간다. 최솟값으로 옮기면 ' + NB('4 − ' + pw('a', '2') + ' ≥ 0') + ' 에서 ' + NB('−2 ≤ a ≤ 2') + ' 다.',
          t: X0U.alt }
      ] },
    { id: 'cand', n: '후보를 세우고 조건으로 지운다', s: '한 번에 정해지지 않는 모양은 모두 그려 놓고 고른다', ty: [], chk: [],
      gist: { f: ['xflow', { it: [['후보', '모두 그린다', 'b'], ['지운다', '남은 조건', 'a'], ['정한다', '남은 하나', 'r']] }], box: ['조건 하나로 후보를 세우고,<br>다음 조건으로 지운다'], t: ['후보를 빠짐없이 세우는 것이 절반이다.'] },
      cards: [
        { k: 'hook', h: '식으로 옮겨지지 않는 조건',
          t0: ['가장 어려운 문제의 조건은 식 한 줄로 옮겨지지 않는다. 「서로 다른 실근이 2개」, 「극값을 하나만 갖는다」 같은 말은 그래프의 <b>모양</b>을 말한다.'],
          f: ['xflow', { it: [['후보', '모두 그린다', 'b'], ['지운다', '남은 조건', 'a'], ['정한다', '남은 하나', 'r']] }],
          t: ['이럴 때는 식부터 세우려 애쓰지 않는다. 그 조건에 맞는 모양을 <b>모두</b> 그려 놓는다. 보통 둘에서 넷이다.', '그다음 남은 조건을 후보마다 넣어 본다. 맞지 않는 후보를 지우면 하나가 남는다.'] },
        { k: 'see', h: '실근이 2개인 삼차함수의 두 후보',
          t0: ['최고차항의 계수가 1 인 삼차함수 f(x) 에서 방정식 f(x) = 0 의 서로 다른 실근이 0 과 3 뿐이라고 하자. ' + NB('f(x) = x(x − 3)(x − c)') + ' 로 놓고 막대로 c 를 바꿔 본다.'],
          f: X0U.cd, ctl: { k: 'slide', min: -1, max: 4, step: 1, v: 1, name: 'c', lab: function (v) { return 'c = ' + sgn(v); } }, cap: X0U.cdc,
          t: ['f(x) 는 x 와 x − 3 을 인수로 갖는 삼차식이다. 남은 일차식 인수가 x 도 x − 3 도 아니면 근이 하나 더 생긴다. 그래서 후보는 ' + NB('f(x) = ' + X2 + '(x − 3)') + ' 과 ' + NB('f(x) = x' + pw('(x − 3)', '2')) + ' 둘이다.', 'c = 0 이면 곡선이 x = 0 인 점에서, c = 3 이면 x = 3 인 점에서 x축에 접한다. 둘 가운데 어느 쪽인지는 이 조건만으로 알 수 없다. 다른 조건이 정해 준다.'] },
        { k: 'walk', h: '기본 · 후보가 둘인 문제', q: '최고차항의 계수가 1 인 삼차함수 f(x) 에 대하여 방정식 f(x) = 0 의 서로 다른 실근은 0 과 3 뿐이다. f(1) &gt; 0 일 때, f(4) 의 값은?',
          f: X0CD(1),
          steps: [[NB('f(x) = x(x − 3)(x − c)'), '근이 0 과 3 이므로 x 와 x − 3 을 인수로 갖는다. 남은 인수를 x − c 로 둔다.'],
            ['c = 0 또는 c = 3', '후보를 세운다. c 가 다른 수이면 근이 하나 더 생긴다.'],
            ['c = 0 이면 f(1) = −2', '남은 조건 f(1) &gt; 0 을 넣어 본다. 맞지 않으므로 지운다.'],
            ['c = 3 이면 f(1) = 4', '조건에 맞는다. ' + NB('f(x) = x' + pw('(x − 3)', '2')) + ' 으로 정해진다.'],
            [NB('f(4) = 4 × 1 = 4'), '정해진 식에 넣는다.']], a: '4',
          ask: ['조건이 f(1) &lt; 0 이었다면 f(4) 의 값은?', '16. ' + NB('f(x) = ' + X2 + '(x − 3)') + ' 이 남는다.'] },
        { k: 'walk', h: '고난도 · 도함수의 후보', q: '최고차항의 계수가 1 인 사차함수 f(x) 가 다음 조건을 만족시킬 때, f(1) 의 값은?<br>(가) 방정식 ' + NB('f' + PR + '(x) = 0') + ' 의 서로 다른 실근은 0 과 3 뿐이다.<br>(나) 함수 f(x) 는 x = 3 에서 극솟값 0 을 갖는다.',
          f: X0CD(0),
          steps: [[NB('f' + PR + '(x) = 4x(x − 3)(x − c)'), 'f' + PR + '(x) 는 최고차항의 계수가 4 인 삼차식이고 근이 0 과 3 이다. 남은 인수를 x − c 로 둔다.'],
            ['c = 0 또는 c = 3', '(가) 에서 다른 근이 없으므로 후보는 둘이다. 그림의 두 곡선이 ' + NB('y = f' + PR + '(x)') + ' 의 두 후보다.'],
            ['c = 3 을 지운다', '(나) 에서 x = 3 에서 극소이므로 f' + PR + '(x) 의 부호가 x = 3 에서 음에서 양으로 바뀌어야 한다. 빨간 곡선은 x = 3 에서 x축에 접할 뿐 부호가 바뀌지 않는다.'],
            [NB('f' + PR + '(x) = 4' + X3 + ' − 12' + X2), 'c = 0 이 남는다. 파란 곡선은 x = 3 에서 x축을 아래에서 위로 지난다.'],
            [NB('f(x) = ' + pw('x', '4') + ' − 4' + X3 + ' + 27'), '적분한다. 적분상수 C 는 f(3) = 0 에서 ' + NB('81 − 108 + C = 0') + ' 으로 정한다.'],
            [NB('f(1) = 1 − 4 + 27 = 24'), '정해진 식에 넣는다.']], a: '24',
          ask: ['함수 f(x) 는 x = 0 에서 극값을 가질까?', '갖지 않는다. f' + PR + '(0) = 0 이지만 x = 0 의 앞뒤에서 f' + PR + '(x) 가 모두 음수다.'] },
        { k: 'trap', h: '후보를 하나만 그리는 실수',
          f: X0CD(0),
          bad: '「서로 다른 실근은 0 과 3 뿐」 이라는 말에 x = 0 인 점에서 x축에 접하는 그림 하나만 그리고, 그 그림으로 끝까지 푼다.',
          good: 'x = 3 인 점에서 x축에 접하는 그림도 있다. 둘 다 그린 다음 남은 조건으로 지운다. 지워지지 않으면 두 경우의 답을 모두 구한다. 「모든 값의 합」 을 묻는 문제가 그렇다.' }
      ] },
    { id: 'edge', n: '바뀌는 순간을 먼저 찾는다', s: '범위의 끝은 접할 때와 끝 점을 지날 때다', ty: [], chk: [],
      gist: { f: ['xflow', { it: [['경계', '바뀌는 순간', 'r'], ['사이', '그림에서', 'a'], ['등호', '직접 넣는다', 'b']] }], box: ['경계의 값을 먼저 구하고,<br>등호는 그 값을 직접 넣어 정한다'], t: ['경계가 되는 순간: 접할 때, 끝 점을 지날 때, 극값을 지날 때.'] },
      cards: [
        { k: 'hook', h: '범위를 묻는 문제의 공통점',
          t0: ['「k 의 값의 범위」, 「정수 k 의 개수」 를 묻는 문제의 답은 ' + NB('p &lt; k ≤ q') + ' 꼴이다. 정해야 하는 것은 양 끝의 값 p, q 와 등호뿐이다.'],
          f: ['xflow', { it: [['경계', '바뀌는 순간', 'r'], ['사이', '그림에서', 'a'], ['등호', '직접 넣는다', 'b']] }],
          t: ['끝의 값은 상황이 <b>바뀌는 순간</b>에 나온다. 직선이 곡선에 접하는 순간, 곡선의 끝 점을 지나는 순간이다.', '그래서 k 를 조금씩 움직여 보지 않는다. 바뀌는 순간만 먼저 구하고, 그 사이에서 어떻게 되는지는 그림에서 읽는다.'] },
        { k: 'rule', h: '경계가 되는 네 순간',
          rows: [['직선이 곡선에 접할 때', '판별식 = 0<br>또는 접선의 기울기 = 직선의 기울기'], ['직선이 곡선의 끝 점을 지날 때', '끝 점의 좌표를 넣는다'], ['직선 y = k 의 k 가 극값과 같을 때', '극값을 구한다'], ['꼭짓점의 x좌표가 구간의 끝과 같을 때', '꼭짓점의 x좌표 = 구간의 끝']], rh: ['바뀌는 순간', '구하는 법'],
          box: ['경계의 값을 먼저 구하고,<br>등호는 그 값을 직접 넣어 정한다'],
          t: ['등호가 붙는지는 경계마다 다르다. 직선이 곡선에 접하는 순간에는 만나는 두 점이 하나로 합쳐져 개수가 줄어든다. 끝 점이 곡선에 들어 있으면 직선이 그 끝 점을 지나는 순간에도 만난다.', '외우지 않는다. 경계의 값을 넣었을 때의 그림에서 센다.'] },
        { k: 'walk', h: '기본 · 포물선의 일부와 직선', q: NB('0 ≤ x ≤ 3') + ' 에서 곡선 ' + NB('y = ' + X2) + ' 과 직선 ' + NB('y = 2x + k') + ' 가 서로 다른 두 점에서 만나도록 하는 실수 k 의 값의 범위는?',
          f: X0U.ek, ctl: { k: 'slide', min: -4, max: 8, step: 1, v: 2, name: 'k', lab: X0U.ekh }, cap: X0U.ekc,
          steps: [['바뀌는 순간 셋', '직선이 곡선에 접할 때, 끝 점 ' + M.up('A') + '(0, 0) 을 지날 때, 끝 점 ' + M.up('B') + '(3, 9) 를 지날 때다. 이 세 값부터 구한다.'],
            ['접할 때 k = −1', NB(X2 + ' − 2x − k = 0') + ' 의 판별식이 0 이다. 접점의 x좌표는 1 이고, 1 은 ' + NB('0 ≤ x ≤ 3') + ' 에 들어 있다.'],
            ['끝 점을 지날 때 k = 0, k = 3', '두 점 ' + M.up('A') + '(0, 0), ' + M.up('B') + '(3, 9) 의 좌표를 직선의 식에 넣는다.'],
            [NB('−1 &lt; k &lt; 0') + ' 이면 두 점', '사이는 그림에서 읽는다. k 가 −1 보다 조금 크면 두 점에서 만나고, k 가 0 보다 커지면 직선이 점 ' + M.up('A') + ' 의 위쪽을 지나 한 점만 남는다.', X0ED(0)],
            ['k = −1 은 한 점, k = 0 은 두 점', '등호는 직접 넣어 센다. k = 0 이면 점 ' + M.up('A') + '(0, 0) 과 점 (2, 4) 에서 만난다.']], a: NB('−1 &lt; k ≤ 0'),
          ask: ['한 점에서만 만나도록 하는 k 의 값의 범위는?', NB('k = −1') + ' 또는 ' + NB('0 &lt; k ≤ 3') + '. k = 3 이면 끝 점 ' + M.up('B') + '(3, 9) 에서만 만난다.'] },
        { k: 'walk', h: '고난도 · 움직이는 구간에서의 최솟값', q: '실수 t 에 대하여 닫힌구간 [t, t + 2] 에서 함수 ' + NB('f(x) = ' + X2 + ' − 4x') + ' 의 최솟값을 g(t) 라 하자. g(t) = −3 을 만족시키는 모든 t 의 값의 합은?',
          f: X0U.et, ctl: { k: 'slide', min: -1, max: 3, step: 1, v: 1, name: 't', lab: function (v) { return 't = ' + sgn(v); } }, cap: X0U.etc,
          steps: [['바뀌는 순간: t = 0, t = 2', '최솟값은 꼭짓점의 x좌표 2 가 구간 [t, t + 2] 에 들어 있는지에 따라 정해진다. ' + NB('t + 2 = 2') + ' 인 t = 0 과, t = 2 에서 바뀐다.', X0ED(1)],
            [NB('0 ≤ t ≤ 2') + ' 일 때 ' + NB('g(t) = −4'), '꼭짓점의 x좌표 2 가 구간에 들어 있다. 최솟값은 꼭짓점의 y좌표 −4 다.'],
            [NB('t &lt; 0') + ' 일 때 ' + NB('g(t) = ' + pw('t', '2') + ' − 4'), 't + 2 &lt; 2 이므로 구간 전체가 x &lt; 2 인 부분에 있고, 여기서 f(x) 는 감소한다. x = t + 2 에서 최소이므로 g(t) = f(t + 2) 다.'],
            [NB('t &gt; 2') + ' 일 때 ' + NB('g(t) = ' + pw('t', '2') + ' − 4t'), '구간 전체가 x &gt; 2 인 부분에 있고, 여기서 f(x) 는 증가한다. x = t 에서 최소이므로 g(t) = f(t) 다.'],
            [NB('t = −1,') + ' ' + NB('t = 3'), NB(pw('t', '2') + ' − 4 = −3') + ' 에서 t &lt; 0 인 것은 −1 이고, ' + NB(pw('t', '2') + ' − 4t = −3') + ' 에서 t &gt; 2 인 것은 3 이다. 갈래의 범위에 맞는 값만 남긴다.']], a: '2',
          ask: ['g(t) = −4 를 만족시키는 t 는 몇 개일까?', '셀 수 없이 많다. ' + NB('0 ≤ t ≤ 2') + ' 인 모든 t 가 된다.'] },
        { k: 'trap', h: '등호를 어림으로 붙이는 실수',
          f: X0ED(2),
          bad: '경계의 값 −1 과 0 을 구한 뒤 등호를 양쪽에 다 붙이거나 다 뺀다. ' + NB('−1 ≤ k ≤ 0') + ' 또는 ' + NB('−1 &lt; k &lt; 0') + ' 이라고 답한다.',
          good: 'k = −1 이면 접하는 점 하나뿐이다. k = 0 이면 끝 점 (0, 0) 과 점 (2, 4) 두 곳에서 만난다. 답은 ' + NB('−1 &lt; k ≤ 0') + ' 이다. 「정수 k 의 개수」 를 묻는 문제는 이 등호 하나로 답이 달라진다.' }
      ] },
    { id: 'two', n: '같은 것을 두 가지로 쓴다', s: '식이 모자랄 때 등식을 만드는 법', ty: [], chk: [],
      gist: { f: ['xflow', { it: [['한 가지', '넓이, 길이, 각', 'b'], ['다른 방법', '같은 것을 다시', 'a'], ['등호', '식이 생긴다', 'r']] }], box: ['넓이 하나, 길이 하나, 각 하나를 서로 다른 두 방법으로 쓰면 식이 하나 생긴다'], t: ['두 삼각형이 한 변이나 한 각을 같이 쓰는 그림에서 특히 잘 쓰인다.'] },
      cards: [
        { k: 'hook', h: '공식을 만들 때 이미 쓴 생각',
          t0: ['등차수열의 합의 공식을 만들 때 같은 합을 앞에서부터 한 번, 뒤에서부터 한 번 썼다. 같은 것을 두 가지로 쓰고 등호로 이은 것이다.'],
          f: ['xflow', { it: [['한 가지', '넓이, 길이, 각', 'b'], ['다른 방법', '같은 것을 다시', 'a'], ['등호', '식이 생긴다', 'r']] }],
          t: ['문자는 많은데 식이 모자라는 문제에서 같은 방법을 쓴다. 그림 안의 <b>넓이 하나, 길이 하나, 각 하나</b>를 골라 서로 다른 두 방법으로 쓰면 그 둘을 잇는 등식이 생긴다.', '삼각형이 둘 이상 겹쳐 있으면 두 삼각형이 같이 쓰는 변이나 각을 두 번 쓴다.'] },
        { k: 'rule', h: '두 가지로 쓸 수 있는 것',
          rows: [['삼각형의 넓이', NB(fr('1', '2') + ' ab sin C') + '<br>' + NB(fr('1', '2') + ' × 밑변 × 높이') + '<br>' + NB(fr('1', '2') + ' r(a + b + c)')], ['두 삼각형이 같이 쓰는 변', '삼각형마다 코사인법칙'], ['두 삼각형이 같이 쓰는 각', '한 삼각형에서 cos 의 값을 구해<br>다른 삼각형에 쓴다'], ['정적분의 값', '계산한 값 = 넓이로 읽은 값'], ['경우의 수', '직접 센 수 = 전체 − 나머지']], rh: ['같은 것', '쓰는 방법'],
          t: ['r 는 내접원의 반지름의 길이다. 내접원의 중심과 세 꼭짓점을 이으면 높이가 r 인 삼각형 셋으로 나뉜다. 그 넓이를 더한 것이 ' + NB(fr('1', '2') + ' r(a + b + c)') + ' 다.', '같이 쓰는 변을 두 번 구하는 방법은 「대수 실전」 의 「사인법칙과 코사인법칙 고르기」 에서 따라 풀었다.'] },
        { k: 'walk', h: '기본 · 넓이에서 꺼내는 수선', q: '삼각형 ' + M.up('ABC') + ' 에서 ' + NB(M.up('AB') + ' = 4,') + ' ' + NB(M.up('AC') + ' = 6,') + ' ' + NB('∠' + M.up('A') + ' = ' + fr('π', '3')) + ' 이다. 점 ' + M.up('A') + ' 에서 변 ' + M.up('BC') + ' 에 내린 수선의 발을 ' + M.up('H') + ' 라 할 때, 선분 ' + M.up('AH') + ' 의 길이는?',
          f: X0TW(0),
          steps: [[NB('넓이 = ' + fr('1', '2') + ' × 4 × 6 × ' + fr(rt('3'), '2') + ' = 6' + rt('3')), '넓이를 한 가지로 쓴다. 두 변과 그 끼인각을 알고 있다.'],
            [NB(sq(M.up('BC')) + ' = 16 + 36 − 2 × 4 × 6 × ' + fr('1', '2') + ' = 28'), '다른 한 가지에는 밑변 ' + M.up('BC') + ' 가 필요하다. 코사인법칙으로 구한다.'],
            [NB(M.up('BC') + ' = 2' + rt('7')), ''],
            [NB(fr('1', '2') + ' × 2' + rt('7') + ' × ' + M.up('AH') + ' = 6' + rt('3')), '같은 넓이를 밑변 ' + M.up('BC') + ' 와 높이 ' + M.up('AH') + ' 로 다시 쓰고 등호로 잇는다.'],
            [NB(M.up('AH') + ' = ' + fr('6' + rt('3'), rt('7')) + ' = ' + fr('6' + rt('21'), '7')), '분모와 분자에 ' + rt('7') + ' 을 곱한다.']], a: fr('6' + rt('21'), '7'),
          ask: ['수선의 발 H 의 위치를 먼저 구하려 했다면?', NB(M.up('BH') + ' = x') + ' 로 놓고 직각삼각형 둘에서 피타고라스 정리를 두 번 써야 한다. 넓이를 두 가지로 쓰면 H 의 위치를 몰라도 높이가 나온다.'] },
        { k: 'walk', h: '고난도 · 넓이에서 꺼내는 내접원', q: '삼각형 ' + M.up('ABC') + ' 에서 ' + NB(M.up('AB') + ' = 5,') + ' ' + NB(M.up('BC') + ' = 8,') + ' ' + NB(M.up('CA') + ' = 7') + ' 일 때, 이 삼각형의 내접원의 반지름의 길이는?',
          f: X0TW(1),
          steps: [['넓이를 두 가지로 쓴다', '구하는 r 는 ' + NB('넓이 = ' + fr('1', '2') + ' r(a + b + c)') + ' 에 들어 있다. 넓이를 다른 방법으로 한 번 더 구하면 r 가 정해진다.'],
            [NB('cos ' + M.up('B') + ' = ' + fr('25 + 64 − 49', '2 × 5 × 8') + ' = ' + fr('1', '2')), '세 변만 알고 있으므로 코사인법칙으로 각 하나를 구한다. 계산이 쉬운 각을 고른다.'],
            [NB('sin ' + M.up('B') + ' = ' + fr(rt('3'), '2')), NB(M.up('B') + ' = ' + fr('π', '3')) + ' 이다.'],
            [NB('넓이 = ' + fr('1', '2') + ' × 5 × 8 × ' + fr(rt('3'), '2') + ' = 10' + rt('3')), '두 변 5, 8 과 그 끼인각 B 로 넓이를 쓴다.'],
            [NB(fr('1', '2') + ' × r × (5 + 8 + 7) = 10' + rt('3')), '같은 넓이를 내접원의 반지름으로 다시 쓴다.'],
            [NB('r = ' + rt('3')), NB('10r = 10' + rt('3')) + ' 이다.']], a: rt('3'),
          ask: ['외접원의 반지름의 길이도 구할 수 있을까?', '구할 수 있다. 각 B 를 마주 보는 변이 7 이므로 사인법칙에서 ' + NB('2R = ' + fr('7', 'sin ' + M.up('B')) + ' = ' + fr('14', rt('3'))) + ' 이다. ' + NB('R = ' + fr('7' + rt('3'), '3')) + ' 이다.'] },
        { k: 'trap', h: '문자만 늘리는 실수',
          f: X0U.tw(),
          bad: '길이를 모르는 선분마다 x, y, z 를 붙이고, 각마다 α, β 를 붙인다. 식을 세울수록 문자가 늘어나 끝이 나지 않는다.',
          good: '문자를 놓기 전에 <b>두 삼각형이 같이 쓰는 변이나 각</b>을 먼저 찾는다. 그림에서는 두 삼각형 ABD, BCD 가 변 BD 를 같이 쓴다. 변 BD 의 길이를 삼각형 ABD 에서 한 번, 삼각형 BCD 에서 한 번 쓰면 새 문자 없이 식이 하나 생긴다. 문자는 그 식에 꼭 필요한 것만 놓는다.' }
      ] },
    { id: 'form', n: '〈보기〉 문항과 빈칸 문항', s: '앞에서 얻은 것을 뒤에서 쓴다', ty: [], chk: [],
      gist: { box: ['〈보기〉 의 ㄱ 은 ㄴ 의 재료, ㄴ 은 ㄷ 의 재료다', '옳지 않음은 반례 하나로, 옳음은 모든 경우로 보인다', '빈칸은 앞줄에서 뒷줄로 가는 한 걸음이다'], t: ['두 꼴 모두 처음부터 혼자 풀지 않고 문제가 깔아 둔 길을 따라간다.'] },
      cards: [
        { k: 'hook', h: '이어서 푸는 〈보기〉',
          t0: ['ㄱ, ㄴ, ㄷ 가운데 옳은 것을 고르는 〈보기〉 문항은 세 문제를 한꺼번에 푸는 것처럼 보여 부담스럽다.'],
          f: ['xflow', { it: [['ㄱ', '값을 넣어 확인', 'b'], ['ㄴ', 'ㄱ 을 쓴다', 'a'], ['ㄷ', 'ㄱ, ㄴ 을 쓴다', 'r']] }],
          t: ['이 꼴이 어려운 까닭은 ㄷ 을 따로 떨어진 문제로 보고 처음부터 풀기 때문이다. 출제자는 ㄱ 에서 얻은 것을 ㄴ 에, ㄴ 에서 얻은 것을 ㄷ 에 쓰도록 차례를 짜 둔다.', '과정의 빈칸을 채우는 문항도 같다. 앞줄에서 얻은 것을 다음 줄에 쓰도록 짜여 있다.'] },
        { k: 'rule', h: '〈보기〉 를 읽는 차례',
          rows: [['ㄱ', '조건에 값을 넣거나 식을 한 번 옮기면 확인된다<br>여기서 얻은 값을 적어 둔다'], ['ㄴ', 'ㄱ 에서 적어 둔 것으로 시작한다'], ['ㄷ', 'ㄱ, ㄴ 의 결과를 모아 쓴다<br>새로 계산할 것은 한 가지다']], rh: ['보기', '하는 일'],
          box: ['옳지 않음: 맞지 않는 경우 하나를 찾는다', '옳음: 모든 경우에 맞는지 보인다'],
          t: ['「~ 이면 ~ 이다」 꼴의 보기는 앞의 「~ 이면」 이 성립하는 경우만 본다.', 'ㄱ 에서 얻은 것은 ㄴ, ㄷ 의 재료가 된다. ㄱ 에서 틀리면 뒤가 모두 어긋나므로, ㄱ 의 계산은 한 번 더 확인하고 넘어간다.'] },
        { k: 'walk', h: '기본 · 속도의 그래프와 〈보기〉', q: '수직선 위를 움직이는 점 ' + M.up('P') + ' 의 시각 t (t ≥ 0) 에서의 속도 v(t) 가 ' + NB('v(t) = 3' + sq('t') + ' − 12t + 9') + ' 이다. 〈보기〉 에서 옳은 것만을 있는 대로 고른 것은?<br>ㄱ. 점 ' + M.up('P') + ' 는 시각 t = 1 에서 운동 방향을 바꾼다.<br>ㄴ. 시각 t = 0 에서 t = 1 까지 점 ' + M.up('P') + ' 의 위치의 변화량은 4 이다.<br>ㄷ. 시각 t = 0 에서 t = 3 까지 점 ' + M.up('P') + ' 가 움직인 거리는 4 이다.',
          f: X0VT(),
          steps: [[NB('v(t) = 3(t − 1)(t − 3)'), 'ㄱ 부터 본다. 운동 방향은 속도의 부호가 바뀔 때 바뀐다. 인수분해하면 부호가 보인다.'],
            ['ㄱ 은 옳다', 't = 1 의 앞뒤에서 v(t) 의 부호가 양에서 음으로 바뀐다. 부호가 바뀌는 시각 1 과 3 을 적어 둔다.'],
            [NB(XINT('0', '1', 'v(t)', 'dt') + ' = 1 − 6 + 9 = 4'), 'ㄴ 을 본다. 위치의 변화량은 속도의 정적분이다. ' + NB(pw('t', '3') + ' − 6' + sq('t') + ' + 9t') + ' 에 1 을 넣는다.'],
            ['ㄴ 은 옳다', '0 부터 1 까지는 속도가 양수이므로 이 4 는 움직인 거리이기도 하다. 적어 둔다.'],
            [NB(XINT('1', '3', 'v(t)', 'dt') + ' = 0 − 4 = −4'), 'ㄷ 을 본다. ㄱ 에서 t = 1 에 방향이 바뀌는 것을 알았으므로 구간을 나눈다. 0 부터 3 까지의 정적분은 ' + NB('27 − 54 + 27 = 0') + ' 이고, 거기서 ㄴ 의 4 를 뺀다.'],
            ['움직인 거리 = 4 + 4 = 8', '1 부터 3 까지는 되돌아온 거리가 4 다. 거리는 더한다. ㄷ 은 옳지 않다.']], a: 'ㄱ, ㄴ',
          ask: ['ㄷ 의 4 는 어디에서 나온 수일까?', 'ㄴ 에서 구한 4 를 그대로 적은 것이다. 방향이 바뀐 뒤의 거리를 더하지 않으면 이 수가 나온다. 옳지 않은 보기는 흔히 이렇게 만든다.'] },
        { k: 'walk', h: '고난도 · 넓이를 견주는 〈보기〉', q: '최고차항의 계수가 3 인 이차함수 f(x) 가 f(0) = 0, ' + NB(XINT('0', '2', 'f(x)', 'dx') + ' = 2') + ' 를 만족시킨다. 〈보기〉 에서 옳은 것만을 있는 대로 고른 것은?<br>ㄱ. f(1) = 0<br>ㄴ. ' + NB(XINT('0', '2', '|f(x)|', 'dx') + ' = 3') + '<br>ㄷ. ' + NB(XINT('0', 'a', 'f(x)', 'dx') + ' = 0') + ' 인 양수 a 는 2 보다 크다.',
          f: X0FQ(),
          steps: [[NB('f(x) = 3' + X2 + ' + bx'), 'f(0) = 0 이므로 상수항이 없다. 문자는 b 하나다.'],
            [NB('8 + 2b = 2') + ', ' + NB('b = −3'), NB(XINT('0', '2', '(3' + X2 + ' + bx)', 'dx') + ' = 8 + 2b') + ' 다.'],
            ['ㄱ 은 옳다', NB('f(x) = 3x(x − 1)') + ' 이므로 f(1) = 0 이다. 0 과 1 사이에서 곡선이 x축 아래에 있다는 것을 적어 둔다.'],
            [NB(XINT('0', '1', 'f(x)', 'dx') + ' = 1 − ' + fr('3', '2') + ' = −' + fr('1', '2')), 'ㄴ 을 본다. ㄱ 에서 찾은 x = 1 에서 구간을 나눈다.'],
            [NB(XINT('1', '2', 'f(x)', 'dx') + ' = 2 − (−' + fr('1', '2') + ') = ' + fr('5', '2')), '0 부터 2 까지가 2 이므로 뺀다. 새로 적분하지 않는다.'],
            ['ㄴ 은 옳다', '축 아래의 넓이 ' + fr('1', '2') + ' 과 축 위의 넓이 ' + fr('5', '2') + ' 를 더하면 3 이다. 두 넓이를 적어 둔다.'],
            ['ㄷ 은 옳지 않다', '0 부터 a 까지의 정적분이 0 이 되려면 축 위에 쌓인 넓이가 ' + fr('1', '2') + ' 이 되는 곳에서 멈춰야 한다. x = 2 까지 가면 이미 ' + fr('5', '2') + ' 가 쌓인다. 그래서 a 는 2 보다 작다.']], a: 'ㄱ, ㄴ',
          ask: ['ㄷ 의 a 를 직접 구하면?', NB(pw('a', '3') + ' − ' + fr('3', '2') + sq('a') + ' = 0') + ' 에서 ' + NB('a = ' + fr('3', '2')) + ' 이다. 2 보다 작다. 하지만 ㄴ 의 두 넓이를 견주면 계산하지 않아도 알 수 있다.'] },
        { k: 'rule', h: '빈칸을 채우는 차례',
          rows: [['빈칸의 앞줄과 뒷줄', '무엇이 무엇으로 바뀌었는지 본다'], ['빈칸이 수인지 식인지', '식이면 어떤 문자의 식인지 본다'], ['채운 뒤', '뒷줄에 넣어 이어지는지 확인한다'], ['맨 끝 줄', '구하는 것이 f(3) 인지 p + q 인지 다시 읽는다']], rh: ['볼 곳', '하는 일'],
          t: ['빈칸 문항은 풀이의 길이 이미 정해져 있다. 내 방법으로 처음부터 풀면 빈칸의 식과 모양이 달라져 맞추기 어렵다. 쓰인 풀이를 따라간다.', '뒷줄이 주어져 있으면 거꾸로 맞추어 빈칸을 찾을 수도 있다.'] },
        { k: 'walk', h: '빈칸이 둘인 과정', q: '첫째항이 2 이고 공차가 3 인 등차수열 {' + XAN + '} 에 대하여 다음은 ' + NB(XSG('k=1', 'n', fr('1', XSB('a', 'k') + XSB('a', 'k+1')))) + ' 을 구하는 과정이다.<br>' + NB(fr('1', XSB('a', 'k') + XSB('a', 'k+1')) + ' = (가) × (' + fr('1', XSB('a', 'k')) + ' − ' + fr('1', XSB('a', 'k+1')) + ')') + '<br>이므로<br>' + NB(XSG('k=1', 'n', fr('1', XSB('a', 'k') + XSB('a', 'k+1')))) + '<br>' + NB('= (가) × (' + fr('1', XSB('a', '1')) + ' − ' + fr('1', XSB('a', 'n+1')) + ')') + '<br>' + NB('= ' + fr('n', '(나)')) + ' 이다.<br>(가) 에 알맞은 수를 p, (나) 에 알맞은 식을 f(n) 이라 할 때, ' + NB(fr('f(1)', 'p')) + ' 의 값은?',
          steps: [[NB(fr('1', XSB('a', 'k')) + ' − ' + fr('1', XSB('a', 'k+1')) + ' = ' + fr(XSB('a', 'k+1') + ' − ' + XSB('a', 'k'), XSB('a', 'k') + XSB('a', 'k+1')) + ' = ' + fr('3', XSB('a', 'k') + XSB('a', 'k+1'))), '(가) 의 앞뒤를 본다. 우변의 괄호 안을 통분하면 분자에 공차 3 이 나온다.'],
            ['(가) 는 ' + fr('1', '3'), '좌변의 분자는 1 이다. 3 을 없애려면 ' + fr('1', '3') + ' 을 곱한다.'],
            [NB(XSB('a', '1') + ' = 2,') + ' ' + NB(XSB('a', 'n+1') + ' = 3n + 2'), '(나) 의 앞줄에 넣을 것을 구한다.'],
            [NB(fr('1', '3') + ' × (' + fr('1', '2') + ' − ' + fr('1', '3n + 2') + ') = ' + fr('1', '3') + ' × ' + fr('3n', '2(3n + 2)') + ' = ' + fr('n', '6n + 4')), '앞줄을 계산하여 뒷줄의 꼴 ' + fr('n', '(나)') + ' 에 맞춘다. 분자가 n 이 되도록 약분한다.'],
            ['(나) 는 6n + 4', '분자가 n 일 때의 분모다.'],
            [NB(fr('f(1)', 'p') + ' = 10 ÷ ' + fr('1', '3') + ' = 30'), '구하는 것을 다시 읽는다. f(1) = 10 이다.']], a: '30',
          ask: ['(나) 를 ' + NB('2(3n + 2)') + ' 로 적어도 될까?', '된다. 전개하면 같은 식이다. 다만 분자를 n 으로 맞추지 않고 ' + fr('3n', '6(3n + 2)') + ' 에서 멈추면 (나) 가 달라진다. 뒷줄의 분자가 무엇인지 보고 맞춘다.'] },
        { k: 'trap', h: 'ㄷ 을 따로 떨어진 문제로 푸는 실수',
          bad: 'ㄱ, ㄴ 을 확인한 뒤 ㄷ 에서 문제의 조건으로 돌아가 처음부터 다시 식을 세운다. 시간이 모자라 ㄷ 을 찍는다.',
          good: 'ㄷ 을 읽기 전에 ㄱ, ㄴ 에서 얻은 값과 식을 한 줄로 적어 둔다. ㄷ 은 그 줄에서 시작한다. 새로 계산할 것이 두 가지를 넘으면 앞에서 얻은 것을 놓친 것이다.' }
      ] },
    { id: 'map', n: '기출 4점이 묻는 것', s: '단원을 알아보고 첫 생각을 꺼낸다', ty: [], chk: [],
      gist: { box: ['조건의 모양을 보고 단원을 알아본다', '단원마다 가장 먼저 해 볼 일이 있다'], t: ['번호가 아니라 조건의 모양이 단원을 알려 준다. 단원을 알아보면 그 단원에서 가장 먼저 해 볼 일을 꺼낸다.'] },
      cards: [
        { k: 'hook', h: '단원을 알아보면 시작이 빨라진다',
          t0: ['어려운 문제 앞에서는 무엇부터 떠올려야 할지 막막하다. 그런데 단원마다 자주 묻는 것은 정해져 있다.'],
          f: ['xflow', { it: [['조건', '모양을 본다', 'b'], ['단원', '알아본다', 'a'], ['첫 생각', '꺼낸다', 'r']] }],
          t: ['단원을 알아보고 첫 생각을 꺼낼 수 있으면 시작이 빨라진다.', '아래 표 셋의 오른쪽 칸은 그 단원의 4점 문항에서 가장 먼저 해 볼 일이다. 방법은 과목별 실전 주제에서 다룬다.'] },
        { k: 'rule', h: '대수',
          rows: [['지수함수와 로그함수', '곡선 위의 점을 한 문자로 놓는다<br>평행이동과 대칭으로 겹친다'], ['사인법칙과 코사인법칙', '원이 보이면 2R<br>두 삼각형이 같이 쓰는 변과 각'], ['수학적 귀납법', '작은 번호부터 써 본다<br>끝 항이 주어지면 거꾸로 간다'], ['삼각함수', '그래프의 대칭과 주기<br>한 문자로 바꾸어 실근의 개수'], ['등차수열과 등비수열<br>수열의 합', '가운데 항으로 본다<br>합의 식에서 항을 꺼낸다'], ['지수와 로그', '값이 자연수가 되는 조건']], rh: ['단원', '가장 먼저 해 볼 일'],
          t: ['수학적 귀납법 단원에서는 귀납적으로 정의된 수열을 먼저 떠올린다.', '지수함수와 로그함수에서는 식을 푸는 것보다 그래프 위의 점의 좌표와 선분의 길이를 먼저 떠올린다.'] },
        { k: 'rule', h: '미적분Ⅰ',
          rows: [['도함수의 활용', '그래프의 개형을 먼저 그린다<br>실근의 개수는 극값과 견준다'], ['부정적분과 정적분', '정적분으로 정의된 함수는 미분한다<br>위끝과 아래끝이 같아지는 값을 넣는다'], ['정적분의 활용', '넓이는 두 그래프의 위아래가 바뀌는 점에서 나눈다<br>속도의 부호가 바뀌는 시각을 찾는다'], ['함수의 극한<br>함수의 연속<br>미분계수와 도함수', '식이 바뀌는 x 의 값에서 좌극한, 우극한, 함숫값을 맞춘다<br>조건을 인수로 옮긴다']], rh: ['단원', '가장 먼저 해 볼 일'],
          t: ['함수의 극한, 함수의 연속, 미분계수와 도함수는 구간별로 정의된 함수를 다루는 문항에서 다시 쓰인다.'] },
        { k: 'rule', h: '확률과 통계',
          rows: [['순열과 조합', '조건이 가장 센 것부터 정한다<br>겹치지 않게 경우를 나눈다'], ['조건부확률', '조건이 된 사건을 전체로 삼는다<br>표로 센다'], ['확률분포', '정규분포곡선의 대칭<br>확률의 합은 1'], ['확률의 뜻과 활용<br>통계적 추정', '여사건<br>표본평균의 분포']], rh: ['단원', '가장 먼저 해 볼 일'],
          t: ['순열과 조합에서는 세는 차례를, 조건부확률에서는 전체로 삼을 사건을 먼저 정한다.'] },
        { k: 'trap', h: '번호를 보고 풀이를 정하는 실수',
          bad: '끝 쪽 번호이니까 삼차함수의 그래프 문제일 것이라 여기고, 조건을 읽기 전에 그래프부터 그린다.',
          good: '같은 번호에 늘 같은 단원이 오지는 않는다. 도함수의 활용일 수도, 귀납적으로 정의된 수열일 수도, 지수함수와 로그함수일 수도 있다. 번호가 아니라 <b>조건의 모양</b>을 보고 단원을 알아본다. 그다음에 그 단원의 첫 생각을 꺼낸다.' }
      ] },
    { id: 'check', n: '답을 적기 전 30초', s: '다시 풀지 않고 확인한다', ty: [], chk: [],
      gist: { box: ['조건에 넣어 본다', '크기를 어림한다', '구하는 것을 다시 읽는다'], t: ['처음부터 다시 풀지 않고 다른 길로 확인한다.'] },
      cards: [
        { k: 'rule', h: '확인하는 4가지',
          rows: [['조건에 넣어 본다', '구한 값을 문제의 조건에 넣어 성립하는지 본다'], ['크기를 어림한다', '확률은 0 과 1 사이, 넓이와 거리는 양수, 개수는 자연수'], ['그림과 견준다', '구한 값이 그래프의 모양과 맞는지 본다'], ['구하는 것을 다시 읽는다', '값인지 합인지, p + q 인지 확인한다']], rh: ['확인', '방법'],
          t: ['처음부터 다시 푸는 검산은 같은 실수를 되풀이하기 쉽고 시간도 많이 든다. 다른 길로 확인한다.'] },
        { k: 'walk', h: '다른 길로 확인하기', q: '곡선 ' + NB('y = ' + X2 + ' − 4x + 3') + ' 과 x축으로 둘러싸인 부분의 넓이를 ' + fr('4', '3') + ' 로 구했다. 맞는지 확인하여라.',
          f: XPL({ x: [-0.6, 4.6], y: [-1.6, 3.4], h: 170, xt: [], yt: [], fill: [{ f: function (x) { return x * x - 4 * x + 3; }, a: 1, b: 3, c: 'a' }], fs: [{ f: function (x) { return x * x - 4 * x + 3; }, c: 'b', w: 2.2 }], sg: [[1, 0, 1, -1, 'r', 1, 1.3], [1, -1, 3, -1, 'r', 1, 1.3], [3, -1, 3, 0, 'r', 1, 1.3]], ps: [[2, -1, '', 's', 'r']], tx: [[2, -1, '(2, −1)', { c: 'r', dy: 16, z: 12 }], [1, 0, '1', { dx: -9, dy: 15, z: 12 }], [3, 0, '3', { dx: 9, dy: 15, z: 12 }]] }),
          steps: [['넓이는 양수다', '정적분의 값 −' + fr('4', '3') + ' 를 그대로 적지 않았는지 본다. 곡선이 x축 아래에 있으므로 부호를 바꾼 것이 맞다.'],
            ['가로 2, 세로 1 인 직사각형의 넓이는 2', '둘러싼 직사각형과 견준다. 꼭짓점이 (2, −1) 이므로 구하는 부분은 이 직사각형 안에 들어간다. 넓이는 2 보다 작아야 한다.'],
            [NB(fr('1', '6') + ' × ' + pw('(3 − 1)', '3') + ' = ' + fr('4', '3')), '공식으로 한 번 더 구한다. 이 공식은 「미적분Ⅰ 실전」에서 다룬다.']], a: '맞다' },
        { k: 'trap', h: '맞게 풀고 틀리게 적는 실수',
          bad: '“p + q 의 값을 구하시오” 에서 ' + fr('q', 'p') + ' 의 p 와 q 를 바꿔 읽거나, 약분이 끝났는지 확인하지 않고 더한다.',
          good: fr('q', 'p') + ' 꼴의 답은 어느 것이 분모인지, 서로소인지 확인하고 더한다. 오지선다형이면 구한 값이 선택지에 있는지도 본다. 없으면 계산보다 <b>구하는 것</b>을 잘못 읽었을 가능성이 크다.' }
      ] }
  ]);

  // ════════ X1 대수 실전 ════════
  var XUP = M.up, X1PI = Math.PI, X1P2 = function (x) { return Math.pow(2, x); }, X1L2 = function (x) { return x > 0.02 ? Math.log(x) / Math.LN2 : NaN; }, X1P2S = function (x) { return Math.pow(2, x - 2); };
  var X1ARC = function (r) { return function (x) { return Math.sqrt(Math.max(0, r * r - x * x)); }; };
  var X1FG = {
    inv: (function () { var a = XROOT(function (x) { return X1P2(x) + x - 5; }, 0, 3)[0], b = 5 - a; return XPL({ x: [-1.2, 6.2], y: [-1.2, 6.2], eq: 1, xt: [], yt: [], fs: [{ f: function (x) { return x; }, c: 'y', d: 1, w: 1.3 }, { f: X1P2, c: 'b', w: 2.3 }, { f: X1L2, a: .03, b: 6.2, c: 'g', w: 2.3 }, { f: function (x) { return 5 - x; }, c: 'r', w: 1.8 }], sg: [[a, 0, a, b, 'y', 1, 1.1], [b, 0, b, a, 'y', 1, 1.1]], ps: [[a, b, '', 'n', 'r'], [b, a, '', 'n', 'r']], tx: [[a, b, 'A', { c: 'r', a: 'e', dx: -8, dy: 4, z: 12.5 }], [b, a, 'B', { c: 'r', a: 's', dx: 10, dy: -11, z: 12.5 }], [a, 0, 'α', { dy: 15, z: 13 }], [b, 0, 'β', { dy: 16, z: 13 }], [.12, 5.25, 'y = −x + 5', { c: 'r', a: 's', z: 12 }], [2.85, 5.6, 'y = 2^x', { c: 'b', a: 's', z: 12 }], [6.15, 2.95, 'y = log_2 x', { c: 'g', a: 'e', z: 12 }]] }); })(),
    sym: XPL({ x: [-.5, 6.9], y: [-1.8, 1.7], h: 172, xt: [], yt: [], fs: [{ f: function (x) { return Math.sin(2 * x); }, a: 0, b: 2 * X1PI, c: 'b', w: 2.2 }], sg: [[0, .5, 2 * X1PI, .5, 'r', 0, 1.4], [X1PI / 4, -1.3, X1PI / 4, 1.25, 'g', 1, 1.2], [5 * X1PI / 4, -1.3, 5 * X1PI / 4, 1.25, 'g', 1, 1.2]], ps: [1, 5, 13, 17].map(function (k) { return [k * X1PI / 12, .5, '', 'n', 'r']; }), tx: [[X1PI / 4, -1.3, 'π/4', { c: 'g', dx: 14, dy: 10, z: 12 }], [5 * X1PI / 4, -1.3, '5π/4', { c: 'g', dx: 17, dy: 10, z: 12 }], [2 * X1PI, 0, '2π', { dy: -7, dx: 4, z: 11 }]] }),
    tri: XPL({ x: [-9, 6], y: [-13.9, 2.7], h: 214, xt: [], yt: [], noO: 1, sg: [[0, 0, -5, -12, 'b', 0, 2.4], [-5, -12, -5, 0, 'r', 1, 1.5], [-5, 0, 0, 0, 'r', 0, 2.2]], ps: [[-5, -12, '', 'n', 'b']], tx: [[-5, -12, 'P(−5, −12)', { c: 'b', a: 's', dx: 9, dy: 5, z: 12 }], [-2.5, -6, '13', { dx: 13, dy: 5, z: 13 }], [-5, -6, '12', { c: 'r', dx: -13, dy: 4, z: 13 }], [-2.5, 0, '5', { c: 'r', dy: -7, z: 13 }], [0, 0, 'O', { dx: 9, dy: -6, z: 12 }]] }),
    invbad: XPL({ x: [-1.5, 7.5], y: [-1.5, 7.5], eq: 1, xt: [], yt: [], fs: [{ f: function (x) { return x; }, c: 'y', d: 1, w: 1.3 }, { f: function (x) { return X1P2(x) + 1; }, c: 'b', w: 2.3 }, { f: function (x) { return X1L2(x) + 1; }, a: .03, b: 7.5, c: 'r', w: 2.3 }, { f: function (x) { return X1L2(x - 1); }, a: 1.03, b: 7.5, c: 'g', d: 1, w: 2 }], tx: [[2.9, 6.9, 'y = 2^x + 1', { c: 'b', a: 's', z: 12 }], [7.45, 4.1, 'y = log_2 x + 1', { c: 'r', a: 'e', z: 11 }], [7.45, .55, 'y = log_2 (x − 1)', { c: 'g', a: 'e', z: 11 }], [7.45, 6.0, 'y = x', { a: 'e', z: 12 }]] }),
    shbad: XPL({ x: [-1.8, 3.4], y: [-.6, 5.4], h: 204, xt: [], yt: [], fs: [{ f: X1P2, c: 'b', w: 2.3 }, { f: function (x) { return Math.pow(4, x); }, c: 'r', w: 2.3 }], sg: [[.5, 2, 1, 2, 'g', 0, 2.2], [1, 4, 2, 4, 'g', 0, 2.2]], ps: [[.5, 2, '', 'n', 'g'], [1, 2, '', 'n', 'g'], [1, 4, '', 'n', 'g'], [2, 4, '', 'n', 'g']], tx: [[1, 2, '길이 0.5', { c: 'g', a: 's', dx: 9, dy: 5 }], [2, 4, '길이 1', { c: 'g', a: 's', dx: 9, dy: 5 }], [3.35, 2.9, 'y = 2^x', { c: 'b', a: 'e', z: 12 }], [1.3, 5.0, 'y = 2^{2x}', { c: 'r', a: 's', z: 12 }]] }),
    sinneg: XPL({ x: [-1, 6.9], y: [-1.75, 1.7], h: 176, xt: [], yt: [], fs: [{ f: Math.sin, a: 0, b: 2 * X1PI, c: 'b', w: 2.2 }], sg: [[0, -.5, 2 * X1PI, -.5, 'r', 0, 1.4], [1.5 * X1PI, -1.45, 1.5 * X1PI, 1.2, 'g', 1, 1.2]], ps: [[7 * X1PI / 6, -.5, '', 'n', 'r'], [11 * X1PI / 6, -.5, '', 'n', 'r']], tx: [[1.5 * X1PI, 1.2, '3π/2', { c: 'g', dx: 17, dy: 6, z: 12 }], [7 * X1PI / 6, -.5, '7π/6', { c: 'r', dx: -17, dy: 22, z: 11 }], [11 * X1PI / 6, -.5, '11π/6', { c: 'r', dx: 20, dy: 22, z: 11 }], [0, -.5, '−1/2', { a: 'e', dx: -16, dy: 4, z: 11 }], [X1PI, 0, 'π', { dx: 9, dy: -7, z: 11 }], [2 * X1PI, 0, '2π', { dx: 6, dy: -7, z: 11 }]] }),
    sinA: (function () { var c = Math.sqrt(3) / 2; return XPL({ x: [-1.5, 1.5], y: [-.28, 1.3], eq: 1, xt: [], yt: [], fs: [{ f: X1ARC(1), a: -1, b: 1, c: 'k', w: 1.6 }, { f: X1ARC(.3), a: .3 * c, b: .3, c: 'b', w: 1.6 }, { f: X1ARC(.46), a: -.46 * c, b: .46, c: 'r', w: 1.6 }], sg: [[-1.4, .5, 1.4, .5, 'g', 1, 1.4], [0, 0, c, .5, 'b', 0, 2.2], [0, 0, -c, .5, 'r', 0, 2.2]], ps: [[c, .5, '', 'n', 'b'], [-c, .5, '', 'n', 'r']], tx: [[.52, .09, '30°', { c: 'b', a: 's', z: 12 }], [-.12, .6, '150°', { c: 'r', a: 'e', z: 12 }], [1.3, .5, '1/2', { c: 'g', dy: -13, z: 11 }]] }); })(),
    cosq: (function () { var t = 35 * Math.PI / 180, s = Math.sin(t), c = Math.cos(t); return XPL({ x: [-1.5, 1.5], y: [-.34, 1.32], eq: 1, xt: [], yt: [], noO: 1, fs: [{ f: X1ARC(1), a: -1, b: 1, c: 'k', w: 1.5 }, { f: X1ARC(.26), a: .26 * c, b: .26, c: 'b', w: 1.5 }], sg: [[0, 0, c, s, 'b', 0, 2.2], [c, 0, c, s, 'g', 0, 2.8], [0, 0, -s, c, 'r', 0, 2.2], [-s, 0, -s, c, 'y', 1, 1.2], [-s, 0, 0, 0, 'g', 0, 3.2]], ps: [[c, s, '', 'n', 'b'], [-s, c, '', 'n', 'r']], tx: [[.34, .06, 'θ', { c: 'b', a: 's', z: 13 }], [1.0, s / 2, 'sin θ', { c: 'g', a: 's', dy: 4, z: 12 }], [-s / 2, 0, '−sin θ', { c: 'g', dy: 16, z: 12 }], [c, s, 'P', { c: 'b', dx: 9, dy: -5, z: 12.5 }], [-s, c, 'Q', { c: 'r', dx: -9, dy: -5, z: 12.5 }], [0, 0, 'O', { dx: 9, dy: 14, z: 12 }]] }); })()
  };
  /* ── 2027-01-01 17:03 민우: "지수함수 로그함수 어려운 모의고사 문제 푸는데 크게 도움이 언돼. 가령 평행이동했을 때 대칭축이 어떻게 바뀌고 직선 기울기와의 관계라던가" → 주제 axis · slide · gap 의 그림 ── */
  var X1E = function (a, m, n) { return function (x) { return Math.pow(a, x - m) + n; }; }, X1LO = function (a, p, q) { return function (x) { return x - p > .004 ? Math.log(x - p) / Math.log(a) + q : NaN; }; }, X1LN = function (m, k) { return function (x) { return m * x + k; }; };
  var X1AXP = function (v) {   // y = 2^(x−1), y = log_2 (x−1) 과 대칭축 y = x − 1. v = 0: 짝인 점, v = 1: 점근선이 만나는 점
    var o = { x: [-1, 6.7], y: [-1.7, 6], eq: 1, xt: [], yt: [], fs: [{ f: X1LN(1, -1), c: 'r', d: 1, w: 1.5 }, { f: X1E(2, 1, 0), c: 'b', w: 2.3 }, { f: X1LO(2, 1, 0), a: 1.03, b: 6.7, c: 'g', w: 2.3 }],
      tx: [[3.3, 5.5, 'y = 2^{x−1}', { c: 'b', a: 'e', z: 12 }], [6.65, .8, 'y = log_2 (x − 1)', { c: 'g', a: 'e', z: 11.5 }], [6.65, 3.85, 'y = x − 1', { c: 'r', a: 'e', z: 12 }]] };
    if (v) { o.sg = [[1, -1.7, 1, 6, 'y', 1, 1.2]]; o.ps = [[1, 0, '', 'n', 'r'], [1, 1, '', 'n', 'b'], [2, 0, '', 'n', 'g']]; o.tx.push([1, 0, '(1, 0)', { c: 'r', a: 'e', dx: -7, dy: -5, z: 11.5 }], [1, 3.4, 'x = 1', { a: 'e', dx: -6, z: 11.5 }], [1, 1, '(1, 1)', { c: 'b', a: 'e', dx: -7, dy: -3, z: 11.5 }], [2, 0, '(2, 0)', { c: 'g', a: 's', dx: 2, dy: 16, z: 11.5 }]); }
    else { o.sg = [[2, 2, 3, 1, 'y', 1, 1.2], [3, 4, 5, 2, 'y', 1, 1.2]]; o.ps = [[2, 2, '', 'n', 'b'], [3, 1, '', 'n', 'g'], [3, 4, '', 'n', 'b'], [5, 2, '', 'n', 'g']]; o.tx.push([2, 2, '(2, 2)', { c: 'b', a: 'e', dx: -7, dy: -3, z: 12 }], [3, 1, '(3, 1)', { c: 'g', a: 's', dx: 8, dy: 12, z: 12 }], [3, 4, '(3, 4)', { c: 'b', a: 'e', dx: -8, dy: 2, z: 12 }], [5, 2, '(5, 2)', { c: 'g', dy: 17, z: 12 }]); }
    return XPL(o);
  };
  var X1AXL = function (a, k, xa, R, le, ll, ab) {   // 직선 y = −x + k 가 y = a^(x−1), y = log_a (x−1) 과 만나는 점 A, B 와 중점 M
    var ya = k - xa, xb = ya + 1, yb = xa - 1, mx = (k + 1) / 2, my = (k - 1) / 2, T = R - .7;
    var o = { x: [-1, R], y: [-1.7, T], eq: 1, xt: [], yt: [], fs: [{ f: X1LN(1, -1), c: 'r', d: 1, w: 1.5 }, { f: X1E(a, 1, 0), c: 'b', w: 2.3 }, { f: X1LO(a, 1, 0), a: 1.02, b: R, c: 'g', w: 2.3 }, { f: X1LN(-1, k), c: 'k', w: 1.7 }],
      ps: [[xa, ya, '', 'n', 'b'], [xb, yb, '', 'n', 'g'], [mx, my, '', 'n', 'r']],
      tx: [[xa, ya, 'A', { c: 'b', a: 's', dx: 9, dy: 1, z: 12.5 }], [xb, yb, 'B', { c: 'g', a: 's', dx: 5, dy: -9, z: 12.5 }], [mx, my, 'M', { c: 'r', dy: 19, z: 12.5 }],
        [k - T + .75, T - .45, 'y = −x + ' + k, { a: 's', z: 12 }], [1 + Math.log(T) / Math.log(a) + .3, T - .45, le, { c: 'b', a: 's', z: 12 }], [R - .05, Math.log(R - 1) / Math.log(a) + .45, ll, { c: 'g', a: 'e', z: 11.5 }]] };
    if (ab) { o.sg = [[xa, 0, xa, ya, 'y', 1, 1.1], [xb, 0, xb, yb, 'y', 1, 1.1]]; o.tx.push([xa, 0, 'α', { dy: 15, z: 13 }], [xb, 0, 'β', { dy: 16, z: 13 }]); }
    return XPL(o);
  };
  var X1GPV = function (v) {   // y = log_2 x 와 y = log_4 x: 수직선 위에서 높이의 비가 2 : 1
    var L4 = X1LO(4, 0, 0), o = { x: [-.8, v ? 9.7 : 6], y: [-1.2, v ? 3.8 : 3.1], h: 200, xt: [], yt: [], fs: [{ f: X1L2, a: .03, b: 9.7, c: 'b', w: 2.3 }, { f: L4, a: .03, b: 9.7, c: 'g', w: 2.3 }] };
    if (v) { o.sg = [[8, 0, 8, 3, 'r', 0, 2]]; o.ps = [[8, 3, '', 'n', 'b'], [8, 1.5, '', 'n', 'g'], [8, 0, '', 'n', 'k']]; o.tx = [[8, 3, 'A', { c: 'b', a: 'e', dx: -8, dy: -4, z: 12.5 }], [8, 1.5, 'B', { c: 'g', a: 'e', dx: -8, dy: -4, z: 12.5 }], [8, 0, 't', { dy: 16, z: 13 }], [8, 2.25, '3/2', { c: 'r', a: 's', dx: 9, z: 12 }], [5.6, 3.2, 'y = log_2 x', { c: 'b', a: 'e', z: 12 }], [5.9, .55, 'y = log_4 x', { c: 'g', a: 'e', z: 12 }]]; }
    else { o.sg = [[2, 0, 2, 1, 'y', 1, 1.1], [4, 0, 4, 2, 'y', 1, 1.1]]; o.ps = [[2, 1, '', 'n', 'b'], [2, .5, '', 'n', 'g'], [4, 2, '', 'n', 'b'], [4, 1, '', 'n', 'g'], [1, 0, '', 'n', 'k']]; o.tx = [[2, 1, '1', { c: 'b', a: 'e', dx: -8, dy: -3, z: 13 }], [2, .5, '1/2', { c: 'g', a: 's', dx: 8, dy: 9, z: 12 }], [4, 2, '2', { c: 'b', a: 'e', dx: -8, dy: -3, z: 13 }], [4, 1, '1', { c: 'g', a: 's', dx: 8, dy: 12, z: 13 }], [2, 0, '2', { dy: 15, z: 12 }], [4, 0, '4', { dy: 15, z: 12 }], [1, 0, '1', { dy: 15, dx: 8, z: 12 }], [5.95, 2.95, 'y = log_2 x', { c: 'b', a: 'e', z: 12 }], [5.95, .75, 'y = log_4 x', { c: 'g', a: 'e', z: 12 }]]; }
    return XPL(o);
  };
  var X1G = {
    axm: X1AXL(2, 7, 3, 7.4, 'y = 2^{x−1}', 'y = log_2 (x − 1)', 0),
    axsum: (function () { var a = XROOT(function (x) { return Math.pow(2, x - 1) + x - 6; }, 1, 4)[0]; return X1AXL(2, 6, a, 7, 'y = 2^{x−1}', 'y = log_2 (x − 1)', 1); })(),
    axa3: X1AXL(3, 5, 2, 6.2, 'y = a^{x−1}', 'y = log_a (x − 1)', 0),
    axbad: XPL({ x: [-1.6, 7], y: [-2.9, 5.7], eq: 1, xt: [], yt: [], fs: [{ f: X1LN(1, -2), c: 'y', d: 1, w: 1.4 }, { f: X1P2, c: 'b', w: 2.3 }, { f: X1LO(2, 2, 0), a: 2.03, b: 7, c: 'r', w: 2.3 }, { f: X1L2, a: .03, b: 7, c: 'g', d: 1, w: 1.8 }], sg: [[0, 1, 3, -2, 'y', 1, 1.1]], ps: [[0, 1, '', 'n', 'b'], [3, -2, '', 'n', 'r', 1]],
      tx: [[0, 1, '(0, 1)', { c: 'b', a: 'e', dx: -7, dy: -3, z: 11.5 }], [3, -2, '(3, −2)', { c: 'r', a: 's', dx: 9, dy: 5, z: 11.5 }], [2.15, 5.2, 'y = 2^x', { c: 'b', a: 'e', z: 12 }], [6.95, .5, 'y = log_2 (x − 2)', { c: 'r', a: 'e', z: 11.5 }], [1.65, 2.3, 'y = log_2 x', { c: 'g', a: 's', z: 11.5 }], [5.6, 4.6, 'y = x − 2', { a: 'e', z: 11.5 }]] }),
    sl: XPL({ x: [-1.9, 5.3], y: [-.9, 6.3], eq: 1, xt: [], yt: [], fs: [{ f: X1LN(1, 1), c: 'r', w: 1.7 }, { f: X1P2, c: 'b', w: 2.3 }, { f: X1E(2, 2, 2), c: 'g', w: 2.3 }], ps: [[0, 1, '', 'n', 'b'], [1, 2, '', 'n', 'b'], [2, 3, '', 'n', 'g'], [3, 4, '', 'n', 'g']],
      tx: [[0, 1, '(0, 1)', { c: 'b', a: 's', dx: 8, dy: 13, z: 11.5 }], [1, 2, '(1, 2)', { c: 'b', a: 's', dx: 8, dy: 13, z: 11.5 }], [2, 3, '(2, 3)', { c: 'g', a: 's', dx: 8, dy: 13, z: 11.5 }], [3, 4, '(3, 4)', { c: 'g', a: 's', dx: 8, dy: 13, z: 11.5 }], [5.25, 2.0, 'y = x + 1', { c: 'r', a: 'e', z: 11.5 }], [5.25, 1.25, 'y = 2^x', { c: 'b', a: 'e', z: 11.5 }], [5.25, .5, 'y = 2^{x−2} + 2', { c: 'g', a: 'e', z: 11.5 }]] }),
    slm: XPL({ x: [-.8, 6], y: [-2.6, 3.4], eq: 1, xt: [], yt: [], fs: [{ f: X1LN(-1, 3), c: 'r', w: 1.7 }, { f: X1L2, a: .03, b: 6, c: 'b', w: 2.3 }, { f: X1LO(2, 1, -1), a: 1.03, b: 6, c: 'g', w: 2.3 }], sg: [[2, 0, 2, 1, 'y', 1, 1.1], [0, 1, 2, 1, 'y', 1, 1.1]], ps: [[2, 1, '', 'n', 'b'], [3, 0, '', 'n', 'g']],
      tx: [[2, 0, '2', { dy: 15, z: 12 }], [0, 1, '1', { a: 'e', dx: -7, dy: 4, z: 12 }], [3, 0, '3', { dy: 15, dx: -6, z: 12 }], [5.95, 2.95, 'y = log_2 x', { c: 'b', a: 'e', z: 11.5 }], [1.9, -2.0, 'y = log_2 (x − 1) − 1', { c: 'g', a: 's', z: 11 }], [.3, 3.0, 'y = −x + 3', { c: 'r', a: 's', z: 11.5 }]] }),
    slg: XPL({ x: [-.8, 6.8], y: [-1.7, 5.9], eq: 1, xt: [], yt: [], fs: [{ f: X1LN(1, -1), c: 'r', w: 1.7 }, { f: X1L2, a: .03, b: 6.8, c: 'b', w: 2.3 }, { f: X1LO(2, 3, 3), a: 3.03, b: 6.8, c: 'g', w: 2.3 }], ps: [[1, 0, '', 'n', 'b'], [2, 1, '', 'n', 'b'], [4, 3, '', 'n', 'g'], [5, 4, '', 'n', 'g']],
      tx: [[1, 0, 'A', { c: 'b', a: 'e', dx: -8, dy: -6, z: 12.5 }], [2, 1, 'B', { c: 'b', a: 'e', dx: -8, dy: -6, z: 12.5 }], [4, 3, 'C', { c: 'g', a: 'e', dx: -8, dy: -6, z: 12.5 }], [5, 4, 'D', { c: 'g', a: 'e', dx: -8, dy: -6, z: 12.5 }], [6.75, 1.65, 'y = log_2 x', { c: 'b', a: 'e', z: 11.5 }], [6.75, 3.6, 'y = x − 1', { c: 'r', a: 'e', z: 11.5 }], [3.3, -1.1, 'y = g(x)', { c: 'g', a: 's', z: 11.5 }]] }),
    slh: XPL({ x: [-2.2, 5], y: [-.8, 5.2], eq: 1, xt: [], yt: [], fs: [{ f: X1LN(.5, 1.5), c: 'r', w: 1.7 }, { f: X1P2, c: 'b', w: 2.3 }, { f: X1E(2, 2, 1), c: 'g', w: 2.3 }], sg: [[0, 0, 1, 2, 'k', 0, 1.2], [0, 0, 3, 3, 'k', 0, 1.2]], ps: [[1, 2, '', 'n', 'b'], [3, 3, '', 'n', 'g'], [0, 1.5, '', 'n', 'r', 1]],
      tx: [[1, 2, 'A', { c: 'b', a: 'e', dx: -7, dy: -7, z: 12.5 }], [3, 3, 'B', { c: 'g', a: 'e', dx: -7, dy: -7, z: 12.5 }], [0, 1.5, '3/2', { c: 'r', a: 'e', dx: -9, dy: -13, z: 11.5 }], [2.0, 4.7, 'y = 2^x', { c: 'b', a: 'e', z: 11.5 }], [4.95, .5, 'y = 2^{x−2} + 1', { c: 'g', a: 'e', z: 11.5 }]] }),
    slbad: XPL({ x: [-1.6, 6.2], y: [-.9, 6.9], eq: 1, xt: [], yt: [], fs: [{ f: X1LN(-1, 3), c: 'r', w: 1.7 }, { f: X1LN(-1, 7), c: 'r', d: 1, w: 1.5 }, { f: X1P2, c: 'b', w: 2.3 }, { f: X1E(2, 2, 2), c: 'g', w: 2.3 }], ps: [[1, 2, '', 'n', 'r'], [3, 4, '', 'n', 'r', 1]],
      tx: [[1, 2, '(1, 2)', { c: 'r', a: 's', dx: 10, dy: 4, z: 11.5 }], [3, 4, '(3, 4)', { c: 'r', a: 's', dx: 10, dy: 4, z: 11.5 }], [4.05, -.55, 'y = −x + 3', { c: 'r', a: 's', z: 11.5 }], [6.15, 2.9, 'y = −x + 7', { c: 'r', a: 'e', z: 11.5 }], [2.4, 6.45, 'y = 2^x', { c: 'b', a: 'e', z: 11.5 }], [6.15, 4.75, 'y = 2^{x−2} + 2', { c: 'g', a: 'e', z: 11.5 }]] }),
    gp: XPL({ x: [-1.8, 4.2], y: [-.9, 9.3], h: 236, xt: [], yt: [], fs: [{ f: X1P2, c: 'b', w: 2.3 }], sg: [[1, 0, 1, 2, 'y', 1, 1.1], [2, 0, 2, 4, 'y', 1, 1.1], [3, 0, 3, 8, 'y', 1, 1.1]], ps: [[0, 1, '', 'n', 'r'], [1, 2, '', 'n', 'r'], [2, 4, '', 'n', 'r'], [3, 8, '', 'n', 'r']],
      tx: [[0, 1, '1', { c: 'r', a: 'e', dx: -8, dy: -4, z: 13 }], [1, 2, '2', { c: 'r', a: 'e', dx: -8, dy: -4, z: 13 }], [2, 4, '4', { c: 'r', a: 'e', dx: -8, dy: -4, z: 13 }], [3, 8, '8', { c: 'r', a: 'e', dx: -8, dy: -4, z: 13 }], [1, 0, '1', { dy: 15, z: 12 }], [2, 0, '2', { dy: 15, z: 12 }], [3, 0, '3', { dy: 15, z: 12 }], [4.15, 5.2, 'y = 2^x', { c: 'b', a: 'e', z: 12 }]] }),
    gpt: XPL({ x: [-2.2, 4.4], y: [-.7, 5.1], eq: 1, xt: [], yt: [], fs: [{ f: X1P2, c: 'b', w: 2.3 }], sg: [[1, 2, 2, 2, 'g', 0, 2], [2, 2, 2, 4, 'g', 0, 2], [1, 2, 2, 4, 'r', 0, 2]], ps: [[1, 2, '', 'n', 'r'], [2, 4, '', 'n', 'r']],
      tx: [[1.5, 2, '1', { c: 'g', dy: 15, z: 13 }], [2, 3, '2', { c: 'g', a: 's', dx: 8, dy: 4, z: 13 }], [1.5, 3, '√5', { c: 'r', a: 'e', dx: -9, dy: -2, z: 12.5 }], [4.35, 3.6, 'y = 2^x', { c: 'b', a: 'e', z: 12 }]] }),
    gpa: XPL({ x: [-1.5, 4.7], y: [-1.1, 9.2], h: 236, xt: [], yt: [], fs: [{ f: X1P2, c: 'b', w: 2.3 }], sg: [[1, 2, 3, 2, 'g', 0, 2], [3, 2, 3, 8, 'g', 0, 2], [1, 2, 3, 8, 'r', 0, 1.8], [1, 0, 1, 2, 'y', 1, 1.1], [3, 0, 3, 2, 'y', 1, 1.1]], ps: [[1, 2, '', 'n', 'r'], [3, 8, '', 'n', 'r']],
      tx: [[2, 2, '2', { c: 'g', dy: 15, z: 13 }], [3, 5, '6', { c: 'g', a: 's', dx: 8, dy: 4, z: 13 }], [1, 2, 'A', { c: 'r', a: 'e', dx: -8, dy: -4, z: 12.5 }], [3, 8, 'B', { c: 'r', a: 'e', dx: -8, dy: -2, z: 12.5 }], [1, 0, 't', { dy: 15, z: 13 }], [3, 0, 't + 2', { dy: 15, z: 12.5 }]] }),
    gpl: XPL({ x: [-.8, 9.6], y: [-1.5, 3.9], h: 196, xt: [], yt: [], fs: [{ f: X1L2, a: .03, b: 9.6, c: 'b', w: 2.3 }], sg: [[2, 1, 8, 1, 'g', 0, 2], [8, 1, 8, 3, 'g', 0, 2], [2, 1, 8, 3, 'r', 0, 1.8], [2, 0, 2, 1, 'y', 1, 1.1], [8, 0, 8, 1, 'y', 1, 1.1]], ps: [[2, 1, '', 'n', 'r'], [8, 3, '', 'n', 'r']],
      tx: [[5, 1, '6', { c: 'g', dy: 15, z: 13 }], [8, 2, '2', { c: 'g', a: 's', dx: 8, dy: 4, z: 13 }], [2, 1, 'A', { c: 'r', a: 'e', dx: -8, dy: -5, z: 12.5 }], [8, 3, 'B', { c: 'r', dy: -9, z: 12.5 }], [2, 0, 't', { dy: 15, z: 13 }], [8, 0, '4t', { dy: 15, z: 13 }]] }),
    gpbad: XPL({ x: [-.7, 5.1], y: [-1, 2.9], h: 196, xt: [], yt: [], fs: [{ f: X1L2, a: .03, b: 5.1, c: 'b', w: 2.3 }], sg: [[2, 0, 2, 1, 'y', 1, 1.1], [3, 0, 3, Math.log(3) / Math.LN2, 'y', 1, 1.1], [4, 0, 4, 2, 'y', 1, 1.1]], ps: [[1, 0, '', 'n', 'r'], [2, 1, '', 'n', 'r'], [3, Math.log(3) / Math.LN2, '', 'n', 'r'], [4, 2, '', 'n', 'r']],
      tx: [[2, 1, '1', { c: 'r', a: 'e', dx: -7, dy: -5, z: 13 }], [3, Math.log(3) / Math.LN2, '약 1.58', { c: 'r', a: 'e', dx: -6, dy: -7, z: 11.5 }], [4, 2, '2', { c: 'r', a: 'e', dx: -7, dy: -5, z: 13 }], [1, 0, '1', { dy: 15, dx: 8, z: 12 }], [2, 0, '2', { dy: 15, z: 12 }], [3, 0, '3', { dy: 15, z: 12 }], [4, 0, '4', { dy: 15, z: 12 }], [5.05, 2.58, 'y = log_2 x', { c: 'b', a: 'e', z: 12 }]] })
  };
  /* ── 2027-01-02 17:22 민우: "변수를 자유롭게 바꿔보며 변화에 대한 걸 확실하게 이해할 수 있도록" → 지수·로그함수 그래프 주제(inv · shift · axis · slide · gap)의 값을 바꿔 보는 그림.
        그림에는 점의 이름만 적고 좌표는 아랫줄에 적는다(좌표 글이 y축을 걸치지 않게). ── */
  var X1N = function (n) { return sgn(Math.round(n * 100) / 100); };
  var X1NA = function (n) { return (Math.abs(n * 100 - Math.round(n * 100)) < 1e-7 ? '' : '약 ') + X1N(n); };   // 반올림한 수 앞에 「약」
  var X1JP = function (n, a, b) { var d = String(Math.abs(Math.round(n * 100) / 100)); d = +d.charAt(d.length - 1); return [0, 1, 3, 6, 7, 8].indexOf(d) >= 0 ? a : b; };   // 수 뒤의 조사를 읽는 소리에 맞춘다
  var X1PT = function (n, p) { return NB(XUP(n) + '(' + X1N(p[0]) + ', ' + X1N(p[1]) + ')'); };
  var X1XM = function (m) { return m > 0 ? 'x − ' + X1N(m) : m < 0 ? 'x + ' + X1N(-m) : 'x'; };
  var X1XE = function (m) { return m > 0 ? '2^{x−' + X1N(m) + '}' : m < 0 ? '2^{x+' + X1N(-m) + '}' : '2^x'; };
  var X1RND = ' 소수는 반올림한 값이다.';
  var X1U = {
    inv0: function (p) {   // y = 2^x 위의 점 P(p, 2^p) 와 y = log_2 x 위의 점 Q(2^p, p)
      var q = Math.pow(2, p), m = (p + q) / 2;
      return XPL({ x: [-1.7, 7], y: [-1.4, 7], eq: 1, xt: [], yt: [], fs: [{ f: function (x) { return x; }, c: 'y', d: 1, w: 1.3 }, { f: X1P2, c: 'b', w: 2.3 }, { f: X1L2, a: .03, b: 7, c: 'g', w: 2.3 }],
        sg: [[p, q, q, p, 'r', 1, 1.4]], ps: [[p, q, '', 'n', 'b'], [q, p, '', 'n', 'g'], [m, m, '', 'n', 'r']],
        tx: [[p, q, 'P', p === 0 ? { c: 'b', a: 'e', dx: -8, dy: 4, z: 12.5 } : p < 1 ? { c: 'b', dx: -2, dy: -10, z: 12.5 } : { c: 'b', a: 'e', dx: -6, dy: -7, z: 12.5 }],
          [q, p, 'Q', p === .5 ? { c: 'g', a: 's', dx: 9, dy: 4, z: 12.5 } : { c: 'g', a: 's', dx: 6, dy: 15, z: 12.5 }], [m, m, 'M', { c: 'r', a: 's', dx: 11, dy: 4, z: 12.5 }],
          [3.0, 6.25, 'y = 2^x', { c: 'b', a: 's', z: 12 }], [6.9, 3.25, 'y = log_2 x', { c: 'g', a: 'e', z: 12 }], [6.9, 5.55, 'y = x', { a: 'e', z: 12 }]] });
    },
    inv0c: function (p) {
      var q = Math.pow(2, p), m = (p + q) / 2;
      return '곡선 ' + NB('y = ' + pw('2', 'x')) + ' 위의 점 ' + X1PT('P', [p, q]) + ' 의 x좌표와 y좌표를 바꾼 점 ' + X1PT('Q', [q, p]) + ' ' + X1JP(p, '은', '는') + ' 곡선 ' + NB('y = ' + XLG('2', 'x')) + ' 위에 있다. 선분 ' + XUP('PQ') + ' 의 중점 ' + X1PT('M', [m, m]) + ' ' + X1JP(m, '은', '는') + ' 직선 y = x 위에 있고, 직선 ' + XUP('PQ') + ' 의 기울기는 −1 이다.' + (p === Math.round(p) ? '' : X1RND);
    },
    inv1: function (k) {   // 직선 y = −x + k 가 y = 2^x, y = log_2 x 와 만나는 점 A, B
      var p = XROOT(function (x) { return X1P2(x) + x - k; }, -2, 4)[0], q = k - p;
      return XPL({ x: [-1.7, 7], y: [-1.7, 7], eq: 1, xt: [], yt: [], fs: [{ f: function (x) { return x; }, c: 'y', d: 1, w: 1.3 }, { f: X1P2, c: 'b', w: 2.3 }, { f: X1L2, a: .03, b: 7, c: 'g', w: 2.3 }, { f: function (x) { return k - x; }, c: 'r', w: 1.8 }],
        ps: [[p, q, '', 'n', 'b'], [q, p, '', 'n', 'g']],
        tx: [[p, q, 'A', { c: 'b', a: 's', dx: 10, dy: 4, z: 12.5 }], [q, p, 'B', k <= 3 ? { c: 'g', a: 's', dx: 10, dy: 4, z: 12.5 } : { c: 'g', a: 's', dx: 4, dy: -11, z: 12.5 }],
          k <= 2 ? [k + 1.15, -.9, 'y = −x + ' + k, { c: 'r', a: 's', z: 12 }] : k <= 4 ? [k + .2, -.95, 'y = −x + ' + k, { c: 'r', a: 'e', z: 12 }] : [.25, k + .35, 'y = −x + ' + k, { c: 'r', a: 's', z: 12 }],
          [3.0, 6.25, 'y = 2^x', { c: 'b', a: 's', z: 12 }], [6.9, 3.25, 'y = log_2 x', { c: 'g', a: 'e', z: 12 }], [6.9, 5.55, 'y = x', { a: 'e', z: 12 }]] });
    },
    inv1c: function (k) {
      var p = Math.round(XROOT(function (x) { return X1P2(x) + x - k; }, -2, 4)[0] * 100) / 100, q = k - p;
      return '직선 ' + NB('y = −x + ' + k) + ' ' + X1JP(k, '은', '는') + ' 곡선 ' + NB('y = ' + pw('2', 'x')) + ' 과 점 ' + X1PT('A', [p, q]) + ' 에서, 곡선 ' + NB('y = ' + XLG('2', 'x')) + ' 와 점 ' + X1PT('B', [q, p]) + ' 에서 만난다. ' + XUP('A') + ' 의 x좌표와 ' + XUP('B') + ' 의 x좌표의 합은 ' + NB(X1N(p) + ' + ' + X1N(q) + ' = ' + k) + ' ' + X1JP(k, '이다', '다') + '.' + (p === Math.round(p) ? '' : X1RND);
    },
    sh: function (t) {   // 직선 y = t 가 y = 2^x, y = 2^(x−2) 와 만나는 점 P, Q
      var a = Math.log(t) / Math.LN2;
      return XPL({ x: [-1.6, 5.2], y: [-.7, 6.4], h: 214, xt: [], yt: [], fs: [{ f: X1P2, c: 'b', w: 2.3 }, { f: X1P2S, c: 'g', w: 2.3 }],
        sg: [[-1.6, t, 5.2, t, 'y', 1, 1.1], [a, t, a + 2, t, 'r', 0, 2]], ps: [[a, t, '', 'n', 'r'], [a + 2, t, '', 'n', 'r']],
        tx: [[a + 1, t, '2', { c: 'r', dy: -6, z: 13, b: 1 }], [a, t, 'P', { c: 'r', a: 'e', dx: -7, dy: -5, z: 12.5 }], [a + 2, t, 'Q', { c: 'r', a: 's', dx: 7, dy: 14, z: 12.5 }], [-1.5, t, 'y = ' + t, { a: 's', dy: -5, z: 11.5 }],
          [2.4, 5.95, 'y = 2^x', { c: 'b', a: 'e', z: 12 }], [5.15, .3, 'y = 2^{x−2}', { c: 'g', a: 'e', z: 12 }]] });
    },
    shc: function (t) {
      var a = Math.log(t) / Math.LN2;
      return '직선 ' + NB('y = ' + t) + ' ' + X1JP(t, '은', '는') + ' 곡선 ' + NB('y = ' + pw('2', 'x')) + ' 과 점 ' + XUP('P') + ' 에서, 곡선 ' + NB('y = ' + pw('2', 'x − 2')) + ' 과 점 ' + XUP('Q') + ' 에서 만난다. ' + XUP('P') + ' 의 x좌표는 ' + X1NA(a) + ', ' + XUP('Q') + ' 의 x좌표는 ' + X1NA(a + 2) + ' 이므로 선분 ' + XUP('PQ') + ' 의 길이는 2 다.';
    },
    ax0: function (m) {   // y = 2^(x−m), y = log_2 (x−m) 과 대칭축 y = x − m, 짝인 점 A 와 A′, B 와 B′
      var xl = Math.min(5.4 + m, 5);
      return XPL({ x: [-2.4, 7.4], y: [-2.2, 6.4], eq: 1, xt: [], yt: [], fs: [{ f: X1LN(1, -m), c: 'r', d: 1, w: 1.5 }, { f: X1E(2, m, 0), c: 'b', w: 2.3 }, { f: X1LO(2, m, 0), a: m + .03, b: 7.4, c: 'g', w: 2.3 }],
        sg: [[m + 1, 2, m + 2, 1, 'y', 1, 1.2], [m + 2, 4, m + 4, 2, 'y', 1, 1.2]], ps: [[m + 1, 2, '', 'n', 'b'], [m + 2, 1, '', 'n', 'g'], [m + 2, 4, '', 'n', 'b'], [m + 4, 2, '', 'n', 'g']],
        tx: [[m + 1, 2, 'A', { c: 'b', a: 'e', dx: -7, dy: -3, z: 12.5 }], [m + 2, 1, 'A' + PR, { c: 'g', a: 's', dx: 8, dy: 12, z: 12.5 }], [m + 2, 4, 'B', { c: 'b', a: 'e', dx: -8, dy: 2, z: 12.5 }], [m + 4, 2, 'B' + PR, { c: 'g', dy: 17, z: 12.5 }],
          [m + 2.75, 5.9, 'y = ' + X1XE(m), { c: 'b', a: 's', z: 12 }], [7.35, -1.2, 'y = log_2 ' + (m ? '(' + X1XM(m) + ')' : 'x'), { c: 'g', a: 'e', z: 11.5 }], m >= 2 ? [m - 2.1, -1.2, 'y = ' + X1XM(m), { c: 'r', a: 'e', z: 12 }] : [xl + .3, xl - m - .4, 'y = ' + X1XM(m), { c: 'r', a: 's', z: 12 }]] });
    },
    ax0c: function (m) {
      return '두 곡선 ' + NB('y = ' + pw('2', X1XM(m)) + ',') + ' ' + NB('y = ' + XLG('2', m ? '(' + X1XM(m) + ')' : 'x')) + ' ' + (m ? X1JP(Math.abs(m), '은', '는') : '는') + ' 직선 ' + NB('y = ' + X1XM(m)) + ' 에 대하여 대칭이다. 점 ' + X1PT('A', [m + 1, 2]) + ' 와 ' + X1PT('A' + PR, [m + 2, 1]) + ', 점 ' + X1PT('B', [m + 2, 4]) + ' 와 ' + X1PT('B' + PR, [m + 4, 2]) + ' 가 짝이다.';
    },
    ax1: function (i) {   // 표의 세 줄: 두 점근선이 만나는 점 C, 대칭축, 확인하는 점 P → Q
      var c = X1AX1[i], o = { x: [-3.2, 7], y: [-2.1, 6.4], eq: 1, xt: [], yt: [], fs: [{ f: X1LN(1, c.n - c.p), c: 'r', d: 1, w: 1.5 }, { f: X1E(2, c.m, c.n), c: 'b', w: 2.3 }, { f: X1LO(2, c.p, 0), a: c.p + .03, b: 7, c: 'g', w: 2.3 }],
        sg: [[c.p, -2.1, c.p, 6.4, 'y', 1, 1.2], [c.P[0], c.P[1], c.Q[0], c.Q[1], 'y', 1, 1.2]], ps: [[c.p, c.n, '', 'n', 'r'], [c.P[0], c.P[1], '', 'n', 'b'], [c.Q[0], c.Q[1], '', 'n', 'g']],
        tx: [[c.p, c.n, 'C', { c: 'r', a: 'e', dx: -6, dy: -6, z: 12.5 }], [c.P[0], c.P[1], 'P', c.Pl], [c.Q[0], c.Q[1], 'Q', c.Ql], [c.xa[0], c.xa[1], 'x = ' + sgn(c.p), { a: c.xa[2], dx: c.xa[2] === 's' ? 6 : -6, z: 11.5 }],
          [c.el[0], c.el[1], c.et, { c: 'b', a: 's', z: 12 }], [6.95, -1.5, c.lt, { c: 'g', a: 'e', z: 11.5 }], [c.al[0], c.al[1], c.at, { c: 'r', a: 's', z: 12 }]] };
      if (c.n) { o.sg.push([-3.2, c.n, 7, c.n, 'y', 1, 1.2]); o.tx.push([-3.1, c.n, 'y = ' + c.n, { a: 's', dy: 14, z: 11.5 }]); }
      return XPL(o);
    },
    ax1c: function (i) {
      var c = X1AX1[i];
      return '점근선은 직선 ' + NB('y = ' + c.n) + (c.n ? ' 와' : ', 곧 x축과') + ' 직선 ' + NB('x = ' + sgn(c.p)) + ' 이고, 두 직선은 점 ' + X1PT('C', [c.p, c.n]) + ' 에서 만난다. ' + XUP('C') + ' 를 지나고 기울기가 1 인 직선은 ' + NB(c.ah) + ' 이다. 곡선 ' + NB(c.eh) + ' 위의 점 ' + X1PT('P', c.P) + ' ' + X1JP(c.P[1], '을', '를') + ' 이 직선에 대하여 대칭이동한 점 ' + X1PT('Q', c.Q) + ' ' + X1JP(c.Q[1], '이', '가') + ' 곡선 ' + NB(c.lh) + ' 위에 있으므로 이 직선이 대칭축이다.';
    },
    ax2: function (k) {   // 직선 y = −x + k 가 y = 2^(x−1), y = log_2 (x−1) 과 만나는 점 A, B 와 중점 M
      var p = XROOT(function (x) { return Math.pow(2, x - 1) + x - k; }, 0, 5)[0], A = [p, k - p], B = [k - p + 1, p - 1], M = [(k + 1) / 2, (k - 1) / 2];
      return XPL({ x: [-1.5, 8], y: [-2, 7.5], eq: 1, xt: [], yt: [], fs: [{ f: X1LN(1, -1), c: 'r', d: 1, w: 1.5 }, { f: X1E(2, 1, 0), c: 'b', w: 2.3 }, { f: X1LO(2, 1, 0), a: 1.02, b: 8, c: 'g', w: 2.3 }, { f: X1LN(-1, k), c: 'k', w: 1.7 }],
        ps: [[A[0], A[1], '', 'n', 'b'], [B[0], B[1], '', 'n', 'g'], [M[0], M[1], '', 'n', 'r']],
        tx: [[A[0], A[1], 'A', { c: 'b', a: 's', dx: 9, dy: 1, z: 12.5 }], [B[0], B[1], 'B', k <= 4 ? { c: 'g', a: 's', dx: 10, dy: 4, z: 12.5 } : { c: 'g', a: 's', dx: 4, dy: -11, z: 12.5 }], [M[0], M[1], 'M', { c: 'r', dy: 19, z: 12.5 }],
          k >= 7 ? [k - 6.65, 7.0, 'y = −x + ' + k, { a: 's', z: 12 }] : [k + .9, -1.7, 'y = −x + ' + k, { a: 'e', z: 12 }],
          [4.2, 7.0, 'y = 2^{x−1}', { c: 'b', a: 's', z: 12 }], [7.95, 3.25, 'y = log_2 (x − 1)', { c: 'g', a: 'e', z: 11.5 }], [5.85, 4.4, 'y = x − 1', { c: 'r', a: 's', z: 11.5 }]] });
    },
    ax2c: function (k) {
      var p = Math.round(XROOT(function (x) { return Math.pow(2, x - 1) + x - k; }, 0, 5)[0] * 100) / 100, A = [p, k - p], B = [k - p + 1, p - 1], M = [(k + 1) / 2, (k - 1) / 2];
      return '직선 ' + NB('y = −x + ' + k) + ' ' + X1JP(k, '은', '는') + ' 곡선 ' + NB('y = ' + pw('2', 'x − 1')) + ' 과 점 ' + X1PT('A', A) + ' 에서, 곡선 ' + NB('y = ' + XLG('2', '(x − 1)')) + ' 과 점 ' + X1PT('B', B) + ' 에서 만난다. 이 직선과 대칭축 ' + NB('y = x − 1') + ' 이 만나는 점 ' + X1PT('M', M) + ' ' + X1JP(M[1], '이', '가') + ' 선분 ' + XUP('AB') + ' 의 중점이다. ' + XUP('A') + ', ' + XUP('B') + ' 의 x좌표의 합은 ' + XUP('M') + ' 의 x좌표의 2배인 ' + (k + 1) + ' ' + X1JP(k + 1, '이다', '다') + '.' + (p === Math.round(p) ? '' : X1RND);
    },
    sl0: function (d) {   // y = 2^x 를 x축, y축의 방향으로 d 만큼씩 평행이동. 직선 y = x + 1 위의 교점 P, Q → P′, Q′
      var L = function (c) { return { c: c, a: 's', dx: 8, dy: 13, z: 12.5 }; }, one = d === 1;
      return XPL({ x: [-1.9, 5.3], y: [-.9, 6.3], eq: 1, xt: [], yt: [], fs: [{ f: X1LN(1, 1), c: 'r', w: 1.7 }, { f: X1P2, c: 'b', w: 2.3 }, { f: X1E(2, d, d), c: 'g', w: 2.3 }],
        ps: [[0, 1, '', 'n', 'b'], [1, 2, '', 'n', 'b'], [d, d + 1, '', 'n', 'g'], [d + 1, d + 2, '', 'n', 'g']],
        tx: [[0, 1, 'P', L('b')], [1, 2, one ? 'Q, P' + PR : 'Q', L('b')], [d + 1, d + 2, 'Q' + PR, L('g')]].concat(one ? [] : [[d, d + 1, 'P' + PR, L('g')]]).concat([[5.25, 2.0, 'y = x + 1', { c: 'r', a: 'e', z: 11.5 }], [5.25, 1.25, 'y = 2^x', { c: 'b', a: 'e', z: 11.5 }], [5.25, .5, 'y = 2^{x−' + X1N(d) + '} + ' + X1N(d), { c: 'g', a: 'e', z: 11.5 }]]) });
    },
    sl0c: function (d) {
      var s = X1N(d);
      return '곡선 ' + NB('y = ' + pw('2', 'x − ' + s) + ' + ' + s) + ' ' + X1JP(d, '은', '는') + ' 곡선 ' + NB('y = ' + pw('2', 'x')) + ' 을 x축의 방향으로 ' + s + ' 만큼, y축의 방향으로 ' + s + ' 만큼 평행이동한 것이다. 직선 ' + NB('y = x + 1') + ' 위의 두 교점 ' + X1PT('P', [0, 1]) + ', ' + X1PT('Q', [1, 2]) + ' 도 똑같이 옮겨져 ' + X1PT('P' + PR, [d, d + 1]) + ', ' + X1PT('Q' + PR, [d + 1, d + 2]) + ' ' + X1JP(d + 2, '이', '가') + ' 된다. 두 점 모두 직선 ' + NB('y = x + 1') + ' 위에 있다.';
    },
    sl1: function (i) {   // 표의 네 줄: 처음 곡선 위의 점 P 를 옮긴 점 Q
      var V = { x: [-1.9, 5.3], y: [-.9, 6.3], eq: 1, xt: [], yt: [] }, z = 12.5, o;
      if (i === 0) { V.fs = [{ f: X1LN(1, 1), c: 'r', w: 1.7 }, { f: X1P2, c: 'b', w: 2.3 }, { f: X1E(2, 2, 2), c: 'g', w: 2.3 }]; V.sg = [[0, 1, 2, 1, 'y', 1, 1.2], [2, 1, 2, 3, 'y', 1, 1.2]]; V.ps = [[0, 1, '', 'n', 'b'], [2, 3, '', 'n', 'g']];
        V.tx = [[0, 1, 'P', { c: 'b', a: 'e', dx: -8, dy: -4, z: z }], [2, 3, 'Q', { c: 'g', a: 's', dx: 9, dy: 10, z: z }], [1, 1, '2', { dy: 14, z: 12 }], [2, 2, '2', { a: 's', dx: 8, dy: 4, z: 12 }], [5.25, 2.0, 'y = x + 1', { c: 'r', a: 'e', z: 11.5 }], [5.25, 1.25, 'y = 2^x', { c: 'b', a: 'e', z: 11.5 }], [5.25, .5, 'y = 2^{x−2} + 2', { c: 'g', a: 'e', z: 11.5 }]]; }
      else if (i === 1) { V.fs = [{ f: X1LN(.5, 1), c: 'r', w: 1.7 }, { f: X1P2, c: 'b', w: 2.3 }, { f: X1E(2, 2, 1), c: 'g', w: 2.3 }]; V.sg = [[0, 1, 2, 1, 'y', 1, 1.2], [2, 1, 2, 2, 'y', 1, 1.2]]; V.ps = [[0, 1, '', 'n', 'b'], [2, 2, '', 'n', 'g']];
        V.tx = [[0, 1, 'P', { c: 'b', a: 's', dx: 6, dy: 15, z: z }], [2, 2, 'Q', { c: 'g', a: 'e', dx: -6, dy: -8, z: z }], [1, 1, '2', { dy: 14, z: 12 }], [2, 1.5, '1', { a: 's', dx: 8, dy: 4, z: 12 }], [5.25, 2.0, 'y = 0.5x + 1', { c: 'r', a: 'e', z: 11.5 }], [5.25, 1.25, 'y = 2^x', { c: 'b', a: 'e', z: 11.5 }], [5.25, .5, 'y = 2^{x−2} + 1', { c: 'g', a: 'e', z: 11.5 }]]; }
      else if (i === 2) { V.x = [-.8, 6]; V.y = [-2.6, 3.4]; V.fs = [{ f: X1LN(-1, 3), c: 'r', w: 1.7 }, { f: X1L2, a: .03, b: 6, c: 'b', w: 2.3 }, { f: X1LO(2, 1, -1), a: 1.03, b: 6, c: 'g', w: 2.3 }]; V.sg = [[2, 1, 3, 1, 'y', 1, 1.2], [3, 1, 3, 0, 'y', 1, 1.2]]; V.ps = [[2, 1, '', 'n', 'b'], [3, 0, '', 'n', 'g']];
        V.tx = [[2, 1, 'P', { c: 'b', a: 's', dx: 2, dy: -10, z: z }], [3, 0, 'Q', { c: 'g', dx: 2, dy: 22, z: z }], [2.5, 1, '1', { dy: 13, z: 12 }], [3, .55, '−1', { a: 's', dx: 7, dy: 4, z: 12 }], [5.95, 2.95, 'y = log_2 x', { c: 'b', a: 'e', z: 11.5 }], [1.9, -2.0, 'y = log_2 (x − 1) − 1', { c: 'g', a: 's', z: 11 }], [.3, 3.0, 'y = −x + 3', { c: 'r', a: 's', z: 11.5 }]]; }
      else { V.fs = [{ f: X1P2, c: 'b', w: 2.3 }, { f: X1P2S, c: 'g', w: 2.3 }]; V.sg = [[-1.9, 2, 5.3, 2, 'r', 0, 1.7]]; V.ps = [[1, 2, '', 'n', 'b'], [3, 2, '', 'n', 'g']];
        V.tx = [[1, 2, 'P', { c: 'b', a: 'e', dx: -7, dy: -5, z: z }], [3, 2, 'Q', { c: 'g', a: 's', dx: 7, dy: 14, z: z }], [2, 2, '2', { dy: -6, z: 12 }], [-1.8, 2, 'y = 2', { c: 'r', a: 's', dy: -5, z: 11.5 }], [2.35, 5.9, 'y = 2^x', { c: 'b', a: 'e', z: 11.5 }], [5.25, 1.25, 'y = 2^{x−2}', { c: 'g', a: 'e', z: 11.5 }]]; }
      return XPL(V);
    },
    sl1c: function (i) {
      var c = [[NB('y = ' + pw('2', 'x − 2') + ' + 2') + ' 는', NB('y = ' + pw('2', 'x')), '을', '과', 'x축의 방향으로 2 만큼, y축의 방향으로 2 만큼', '1', NB('y = x + 1') + ' 이', [0, 1], [2, 3]],
        [NB('y = ' + pw('2', 'x − 2') + ' + 1') + ' 은', NB('y = ' + pw('2', 'x')), '을', '과', 'x축의 방향으로 2 만큼, y축의 방향으로 1 만큼', NB(fr('1', '2')), NB('y = ' + fr('1', '2') + 'x + 1') + ' 이', [0, 1], [2, 2]],
        [NB('y = ' + XLG('2', '(x − 1)') + ' − 1') + ' 은', NB('y = ' + XLG('2', 'x')), '를', '와', 'x축의 방향으로 1 만큼, y축의 방향으로 −1 만큼', '−1', NB('y = −x + 3') + ' 이', [2, 1], [3, 0]],
        [NB('y = ' + pw('2', 'x − 2')) + ' 은', NB('y = ' + pw('2', 'x')), '을', '과', 'x축의 방향으로 2 만큼', '0', 'y = 2 가', [1, 2], [3, 2]]][i];
      return '곡선 ' + c[0] + ' 곡선 ' + c[1] + ' ' + c[2] + ' ' + c[4] + ' 평행이동한 것이다. 기울기가 ' + c[5] + ' 인 직선 ' + c[6] + ' 곡선 ' + c[1] + ' ' + c[3] + ' 만나는 점 ' + X1PT('P', c[7]) + ' ' + X1JP(c[7][1], '을', '를') + ' 똑같이 평행이동한 점 ' + X1PT('Q', c[8]) + ' ' + X1JP(c[8][1], '이', '가') + ' 이 직선과 옮긴 곡선이 만나는 점이다.';
    },
    gp0: function (t) {   // y = 2^x 위에서 x좌표가 t, t + 1 인 점 A, B
      var a = Math.pow(2, t), b = 2 * a;
      return XPL({ x: [-1.8, 4.2], y: [-.9, 9.3], h: 236, xt: [], yt: [], fs: [{ f: X1P2, c: 'b', w: 2.3 }], sg: [[t, 0, t, a, 'y', 1, 1.1], [t + 1, 0, t + 1, b, 'y', 1, 1.1]], ps: [[t, a, '', 'n', 'r'], [t + 1, b, '', 'n', 'r']],
        tx: [[t, a, 'A', { c: 'r', a: 'e', dx: -8, dy: -4, z: 12.5 }], [t + 1, b, 'B', { c: 'r', a: 'e', dx: -8, dy: -4, z: 12.5 }], [t + 1, 0, X1N(t + 1), { dy: 15, z: 12 }]].concat(t ? [[t, 0, X1N(t), { dy: 15, z: 12 }]] : []).concat([[4.15, 5.2, 'y = 2^x', { c: 'b', a: 'e', z: 12 }]]) });
    },
    gp0c: function (t) {
      var a = Math.pow(2, t), b = 2 * a;
      return 'x좌표가 ' + X1N(t) + ' 인 점 ' + XUP('A') + ' 의 y좌표는 ' + X1NA(a) + ', x좌표가 ' + X1N(t + 1) + ' 인 점 ' + XUP('B') + ' 의 y좌표는 ' + X1NA(b) + ' ' + X1JP(b, '이다', '다') + '. x좌표가 1 커지면 y좌표는 2배가 된다.';
    },
    gv: function (t) {   // 직선 x = t 가 y = log_2 x, y = log_4 x 와 만나는 점 A, B
      var a = Math.log(t) / Math.LN2;
      return XPL({ x: [-.8, 9.7], y: [-1.2, 3.8], h: 200, xt: [], yt: [], fs: [{ f: X1L2, a: .03, b: 9.7, c: 'b', w: 2.3 }, { f: X1LO(4, 0, 0), a: .03, b: 9.7, c: 'g', w: 2.3 }], sg: [[t, 0, t, a, 'r', 0, 1.6]], ps: [[t, a, '', 'n', 'b'], [t, a / 2, '', 'n', 'g'], [t, 0, '', 'n', 'k']],
        tx: [[t, a, 'A', { c: 'b', a: 'e', dx: -8, dy: -4, z: 12.5 }], [t, a / 2, 'B', { c: 'g', a: 's', dx: 8, dy: 12, z: 12.5 }], [t, 0, String(t), { dy: 16, z: 12.5 }], [4.2, 3.2, 'y = log_2 x', { c: 'b', a: 'e', z: 12 }], [9.65, .9, 'y = log_4 x', { c: 'g', a: 'e', z: 12 }]] });
    },
    gvc: function (t) {
      var a = Math.log(t) / Math.LN2;
      return '직선 ' + NB('x = ' + t) + ' ' + X1JP(t, '은', '는') + ' 곡선 ' + NB('y = ' + XLG('2', 'x')) + ' 와 y좌표가 ' + X1NA(a) + ' 인 점 ' + XUP('A') + ' 에서, 곡선 ' + NB('y = ' + XLG('4', 'x')) + ' 와 y좌표가 ' + X1NA(a / 2) + ' 인 점 ' + XUP('B') + ' 에서 만난다. ' + XUP('A') + ' 의 y좌표는 ' + XUP('B') + ' 의 y좌표의 2배다.';
    }
  };
  /* ── 2027-01-02 17:22 민우: 「점근선으로 읽는 지수함수와 로그함수」의 값을 바꿔 보는 그림. 그림에는 점의 이름만, 좌표와 길이는 아랫줄에. ── */
  var X1ABF = function (o) {   // 곡선 y = |a^(x−h) − b| 와 직선 y = k. o.nm: 만나는 점에 이름 A, B
    var f = function (x) { return Math.abs(Math.pow(o.a, x - o.h) - o.b); }, lg = function (v) { return Math.log(v) / Math.log(o.a) + o.h; }, k = o.k, b = o.b, ps = [], pt = [],
      tx = [[o.x[0] + .1, b, (o.bp || '') + 'y = ' + X1N(b), { a: 's', dy: -4, z: 12 }], [o.x[1] - .05, k, 'y = ' + X1N(k), { c: 'r', a: 'e', dy: -6, z: 12 }], o.cl];
    if (k > 0 && k < b) pt.push(lg(b - k));
    if (k >= 0) pt.push(lg(b + k));
    pt.forEach(function (x, i) {
      ps.push([x, k, '', 'n', 'r']);
      if (o.nm) tx.push([x, k, 'AB'.charAt(i), pt.length === 2 && i === 0 ? { c: 'r', a: 'e', dx: -5, dy: 16, z: 12.5 } : k >= b ? { c: 'r', a: 'e', dx: -7, dy: -7, z: 12.5 } : { c: 'r', a: 's', dx: 7, dy: 16, z: 12.5 }]);
    });
    return XPL({ x: o.x, y: o.y, h: o.ht, xt: [], yt: [], fs: [{ f: f, a: o.x[0], b: Math.min(o.x[1], lg(b + o.y[1])), c: 'b', w: 2.3 }],
      sg: [[o.x[0], b, o.x[1], b, 'y', 1, 1.3], [o.x[0], k, o.x[1], k, 'r', 0, 1.4]], ps: ps, tx: tx });
  };
  var X1U2 = {
    as0: function (p) {   // 곡선 y = 2^(x−1) + 1 위의 점 P 와 점근선 y = 1 위의 수선의 발 H
      var d = Math.pow(2, p - 1);
      return XPL({ x: [-3.4, 4.3], y: [-.9, 6], h: 214, xt: [], yt: [], fs: [{ f: X1E(2, 1, 1), a: -3.4, b: 3.3, c: 'b', w: 2.3 }],
        sg: [[-3.4, 1, 4.3, 1, 'y', 1, 1.3], [p, 1, p, 1 + d, 'r', 0, 2.8]], ps: [[p, 1 + d, '', 'n', 'b'], [p, 1, '', 'n', 'r']],
        tx: [[-3.3, 1, 'y = 1', { a: 's', dy: -6, z: 12 }], [p, 1 + d, 'P', p === -2 ? { c: 'b', dx: 2, dy: -9, z: 12.5 } : { c: 'b', a: 'e', dx: -7, dy: -5, z: 12.5 }], [p, 1, 'H', { c: 'r', a: 's', dx: 6, dy: 16, z: 12.5 }], [4.2, -.55, 'y = 2^{x−1} + 1', { c: 'b', a: 'e', z: 12 }]] });
    },
    as0c: function (p) {
      var D = { '-2': fr('1', '8'), '-1': fr('1', '4'), '0': fr('1', '2'), '1': '1', '2': '2', '3': '4' }[p], Y = { '-2': fr('9', '8'), '-1': fr('5', '4'), '0': fr('3', '2'), '1': '2', '2': '3', '3': '5' }[p];
      return '점 ' + XUP('P') + ' 의 x좌표가 ' + X1N(p) + ' 일 때 y좌표는 ' + NB(Y) + ' 이다. 점 ' + XUP('P') + ' 에서 점근선 y = 1 까지의 거리인 선분 ' + XUP('PH') + ' 의 길이는 ' + NB(pw('2', X1N(p) + ' − 1') + ' = ' + D) + ' 이다.';
    },
    as1: function (k) {   // 직선 y = k 가 y = log_3 (x + 1), y = log_3 (9 − x) 와 만나는 점 A, B
      var d = Math.pow(3, k), ax = -1 + d, bx = 9 - d, e = .07;
      return XPL({ x: [-2.6, 10.6], y: [-2.3, 3.3], h: 196, xt: [], yt: [], oR: 1, noO: k === 0 ? 1 : 0,
        fs: [{ f: function (x) { return x > -.995 ? Math.log(x + 1) / Math.log(3) : NaN; }, a: -.93, b: 8.95, c: 'b', w: 2.2 }, { f: function (x) { return x < 8.995 ? Math.log(9 - x) / Math.log(3) : NaN; }, a: -.95, b: 8.93, c: 'g', w: 2.2 }],
        sg: [[-1, -2.3, -1, 3.3, 'y', 1, 1.2], [9, -2.3, 9, 3.3, 'y', 1, 1.2], [-2.6, k, 10.6, k, 'k', 0, 1.1], [-1, k + e, ax, k + e, 'b', 0, 3.2], [bx, k - e, 9, k - e, 'g', 0, 3.2]],
        ps: [[ax, k, '', 'n', 'b'], [bx, k, '', 'n', 'g']],
        tx: [[ax, k, 'A', k === 0 ? { c: 'b', a: 'e', dx: -5, dy: -7, z: 12.5 } : { c: 'b', a: 's', dx: k < 0 ? 9 : 4, dy: 17, z: 12.5 }], [bx, k, 'B', { c: 'g', a: 'e', dx: k < 0 ? -9 : -4, dy: 17, z: 12.5 }],
          [-1, -2.3, 'x = −1', { a: 'e', dx: -5, dy: -6, z: 11 }], [9, -2.3, 'x = 9', { a: 's', dx: 5, dy: -6, z: 11 }], [10.5, k, 'y = ' + X1N(k), { a: 'e', dy: -6, z: 11.5 }],
          [4, -1.5, 'y = log_3 (x + 1)', { c: 'b', z: 11 }], [4, -2.05, 'y = log_3 (9 − x)', { c: 'g', z: 11 }]] });
    },
    as1c: function (k) {
      var T = { '-1': [fr('1', '3'), '−' + fr('2', '3'), fr('26', '3')], '0': ['1', '0', '8'], '1': ['3', '2', '6'], '2': ['9', '8', '0'] }[k];
      return 'k = ' + X1N(k) + ' 일 때 ' + NB(pw('3', 'k') + ' = ' + T[0]) + ' 이다. 점 ' + XUP('A') + ' 는 점근선 x = −1 에서 오른쪽으로 ' + NB(T[0]) + ' 만큼 떨어져 있어 x좌표가 ' + NB(T[1]) + ' 이고, 점 ' + XUP('B') + ' 는 점근선 x = 9 에서 왼쪽으로 ' + NB(T[0]) + ' 만큼 떨어져 있어 x좌표가 ' + NB(T[2]) + ' 이다. 굵은 선분 두 개가 그 거리다.' + (k === 2 ? ' 이때는 점 ' + XUP('A') + ' 가 점 ' + XUP('B') + ' 보다 오른쪽에 있다.' : '');
    },
    as3: function (k) {   // 곡선 y = −2^(x+2) + k: 점근선 y = k, y축과 만나는 점 (0, k − 4)
      var f = function (x) { return k - Math.pow(2, x + 2); }, z = k > 0 ? Math.log(k) / Math.LN2 - 2 : null, fs = [{ f: f, a: -5.4, b: Math.min(2, Math.log(k + 5.5) / Math.LN2 - 2), c: 'b', w: 2.3 }], ps = [],
        tx = [[-5.3, k, 'y = ' + X1N(k), { a: 's', dy: -5, z: 12 }], [-2.7, 6.7, '제2사분면', { c: 'r', z: 11 }], [1, 6.7, '제1사분면', { c: 'a', z: 11 }]];
      if (k > 0) fs.push({ f: f, a: -5.4, b: Math.min(0, z), c: 'r', w: 3 });
      if (k > 4) fs.push({ f: f, a: 0, b: z, c: 'a', w: 3 });
      if (k === 4) ps.push([0, 0, '', 'n', 'b']);
      else { ps.push([0, k - 4, '', 'n', 'b']); tx.push([0, k - 4, X1N(k - 4), { a: 's', dx: 8, dy: 4, z: 12 }]); if (k > 0) ps.push([z, 0, '', 'n', 'k']); }
      return XPL({ x: [-5.4, 2], y: [-5.6, 7.3], h: 236, xt: [], yt: [], noO: k === 3 ? 1 : 0, fs: fs, sg: [[-5.4, k, 2, k, 'y', 1, 1.3]], ps: ps, tx: tx });
    },
    as3c: function (k) {
      return 'k = ' + X1N(k) + ' 일 때 점근선은 직선 ' + NB('y = ' + X1N(k)) + ' 이고, 곡선이 y축과 만나는 점의 y좌표는 ' + NB(X1N(k) + ' − 4 = ' + X1N(k - 4)) + ' 이다. 곡선에서 제2사분면, 제1사분면에 있는 부분은 사분면의 이름과 같은 색으로 굵게 그렸다.';
    },
    as5: function (k) { return X1ABF({ a: 2, h: 0, b: 2, k: k, x: [-4.2, 4.3], y: [-.8, 4.5], ht: 208, nm: 1, cl: [2.0, 4.2, 'y = |2^x − 2|', { c: 'b', a: 'e', z: 12 }] }); },
    as5c: function (k) {
      var K = X1N(k), L = '직선 ' + NB('y = ' + K), C = '곡선 ' + NB('y = |' + pw('2', 'x') + ' − 2|'), xa = Math.log(2 - k) / Math.LN2, xb = Math.log(2 + k) / Math.LN2, r = xb !== Math.round(xb) || (k > 0 && k < 2 && xa !== Math.round(xa)) ? X1RND : '';
      var pt = function (n, x) { return NB(XUP(n) + '(' + X1NA(x) + ', ' + K + ')'); };
      if (k < 0) return L + ' ' + X1JP(k, '은', '는') + ' ' + C + ' 와 만나지 않는다. 곡선 위의 점의 y좌표는 모두 0 이상이다.';
      if (k === 0) return L + ' ' + X1JP(k, '은', '는') + ' ' + C + ' 와 한 점 ' + NB(XUP('A') + '(1, 0)') + ' 에서만 만난다. x축에 대하여 대칭이동한 부분과 나머지 부분이 이어지는 점이다.';
      if (k < 2) return L + ' ' + X1JP(k, '은', '는') + ' ' + C + ' 와 두 점 ' + pt('A', xa) + ', ' + pt('B', xb) + ' 에서 만난다. 점 ' + XUP('A') + ' 는 x축에 대하여 대칭이동한 부분 위에, 점 ' + XUP('B') + ' 는 나머지 부분 위에 있다.' + r;
      return L + ' ' + X1JP(k, '은', '는') + ' ' + C + ' 와 한 점 ' + pt('A', xb) + ' 에서만 만난다. x축에 대하여 대칭이동한 부분 위의 점의 y좌표는 2 보다 작아서 이 직선에 닿지 못한다.' + r;
    },
    as6s: X1ABF({ a: 3, h: 1, b: 6, k: 3, x: [-3.6, 5.2], y: [-1, 10], ht: 214, nm: 0, cl: [2.6, 9.4, 'y = |3^{x−1} − 6|', { c: 'b', a: 'e', z: 12 }] }),
    as8: function (i) {   // 두 식을 이은 함수의 네 끝을 차례로 붉게
      var fl = function (x) { return Math.pow(2, x) + 1; }, fg = function (x) { return Math.pow(2, 5 - x); }, H = [[fl, -4.8, -2], [fl, 1.1, 2], [fg, 2, 2.75], [fg, 6, 8.6]][i];
      return XPL({ x: [-4.8, 8.6], y: [-1.1, 9.4], h: 226, xt: [2], yt: [1, 5, 8], fs: [{ f: fl, a: -4.8, b: 2, c: 'b', w: 2.3 }, { f: fg, a: 2, b: 8.6, c: 'g', w: 2.3 }, { f: H[0], a: H[1], b: H[2], c: 'r', w: 4.6 }],
        sg: [[-4.8, 1, 8.6, 1, 'y', 1, 1.2], [2, 0, 2, 8, 'y', 1, 1.1], [0, 5, 2, 5, 'y', 1, 1], [0, 8, 2, 8, 'y', 1, 1]], ps: [[2, 5, '', 'n', 'b'], [2, 8, '', 'n', 'g', 1]],
        tx: [[-4.7, 1, 'y = 1', { a: 's', dy: -6, z: 11.5 }], [-2.3, 2.7, 'x ≤ 2 인 부분', { c: 'b', z: 11.5 }], [5.6, 3.3, 'x > 2 인 부분', { c: 'g', z: 11.5 }]] });
    },
    as8c: function (i) {
      return ['x 의 값이 한없이 작아지면 곡선은 점근선 y = 1 에 한없이 가까워진다. f(x) = 1 인 x 는 없다.',
        'x = 2 는 x ≤ 2 에 들어간다. 점 (2, 5) 는 그래프 위의 점이고 f(2) = 5 다.',
        'x = 2 는 x &gt; 2 에 들어가지 않는다. 점 (2, 8) 은 그래프 위의 점이 아니다. x 의 값이 2 에 가까워지면 함숫값은 8 에 가까워지지만 8 이 되지는 않는다.',
        'x 의 값이 한없이 커지면 곡선은 점근선 y = 0 에 한없이 가까워진다. f(x) = 0 인 x 는 없다.'][i];
    },
    as12: function (n) { return X1ABF({ a: 2, h: 0, b: n, k: 5, x: [-3.6, 5.6], y: [-1.5, 11.8], ht: 262, nm: 0, bp: '점근선 ', cl: [5.5, -.95, 'y = |2^x − ' + n + '|', { c: 'b', a: 'e', z: 12 }] }); },
    as12c: function (n) {
      return 'n = ' + n + ' 일 때 곡선 ' + NB('y = |' + pw('2', 'x') + ' − ' + n + '|') + ' 에서 x축에 대하여 대칭이동한 부분의 점근선은 직선 ' + NB('y = ' + n) + ' 이다. 곡선이 직선 y = 5 와 만나는 점을 그림에서 센다.';
    },
    as13: function (t) {   // 가로축 x, 세로축 t 에 그린 곡선 t = 2^x 와 직선 t = (값)
      var x = t > 0 ? Math.log(t) / Math.LN2 : 0, ps = [], sg = [[-3.6, t, 3.4, t, 'r', 0, 1.4]], tx = [[-3.5, t, 't = ' + X1N(t), { c: 'r', a: 's', dy: t === 0 ? 16 : -6, z: 12 }], [3.3, -.6, 't = 2^x', { c: 'b', a: 'e', z: 12 }]];
      if (t > 0) { ps.push([x, t, '', 'n', 'r']); sg.push([x, 0, x, t, 'y', 1, 1.1]); tx.push([x, t, 'P', { c: 'r', a: 'e', dx: -6, dy: -6, z: 12.5 }]); }
      return XPL({ x: [-3.6, 3.4], y: [-1.7, 5.2], h: 210, yl: 't', xt: [], yt: [], fs: [{ f: X1P2, a: -3.6, b: 2.35, c: 'b', w: 2.3 }], sg: sg, ps: ps, tx: tx });
    },
    as13c: function (t) {
      var T = X1N(t), E = NB(pw('2', 'x') + ' = ' + T);
      if (t > 0) return 't = ' + T + ' 이면 ' + E + ' 인 x 는 ' + NB({ '1': '0', '2': '1', '3': XLG('2', '3'), '4': '2' }[t]) + ' 하나뿐이다. 직선 ' + NB('t = ' + T) + ' ' + X1JP(t, '이', '가') + ' 곡선 ' + NB('t = ' + pw('2', 'x')) + ' 와 한 점 ' + XUP('P') + ' 에서만 만난다.';
      if (t === 0) return 't = 0 이면 ' + E + ' 인 x 는 없다. 직선 t = 0 은 곡선 ' + NB('t = ' + pw('2', 'x')) + ' 의 점근선이어서 곡선과 만나지 않는다.';
      return 't = ' + T + ' 이면 ' + E + ' 인 x 는 없다. 곡선 ' + NB('t = ' + pw('2', 'x')) + ' 는 직선 t = 0 보다 위쪽에만 있다.';
    }
  };
  /* ── 2027-01-02 17:22 민우: 「정수인 점의 개수」「곡선 위의 점은 한 문자로」의 값을 바꿔 보는 그림 ── */
  var X1U3 = {
    lt0: function (n) {   // 곡선 y = 2^x, y축, 직선 y = n 으로 둘러싸인 영역의 정수인 점. 직선 y = n 위의 점은 붉게
      var ps = [], tx = [[4.35, n, 'y = ' + n, { a: 's', dy: 4, z: 11.5 }], [3.5, 10, 'y = 2^x', { a: 's', z: 11.5 }]], x, y;
      for (x = 0; Math.pow(2, x) <= n; x++) { for (y = Math.pow(2, x); y <= n; y++) ps.push([x, y, '', 'n', y === n ? 'r' : 'b']); tx.push([x, 0, (n - Math.pow(2, x) + 1) + '개', { c: 'b', dy: 30, z: 11 }]); }
      return XPL({ x: [-1.2, 5], y: [-1, 10.7], h: 250, xt: [1, 2, 3], yt: [], fs: [{ f: X1P2, a: -1.2, b: 3.4, c: 'k', w: 2 }], sg: [[0, n, 4.3, n, 'k', 0, 1.5]], ps: ps, tx: tx });
    },
    lt0c: function (n) {
      var xs = [], cs = [], s = 0, x;
      for (x = 0; Math.pow(2, x) <= n; x++) { xs.push(x); cs.push(n - Math.pow(2, x) + 1); s += n - Math.pow(2, x) + 1; }
      return 'n = ' + n + ' 일 때 직선 ' + NB('x = ' + xs.join(', ')) + ' 위에 차례로 ' + cs.join(', ') + '개가 있어 모두 ' + s + '개다. 이 가운데 맨 위의 직선 ' + NB('y = ' + n) + ' 위에 있는 붉은 점은 ' + xs.length + '개다.';
    },
    lt1p: function (k) { var a = 1, b = 4, m, i; for (i = 0; i < 60; i++) { m = (a + b) / 2; if (Math.pow(2, m) + m < k) a = m; else b = m; } return Math.abs(m - Math.round(m)) < 1e-7 ? Math.round(m) : m; },
    lt1: function (k) {   // 직선 y = −x + k 가 y = 2^x, y = log_2 x 와 만나는 점 A, B 와 선분 AB 위의 정수인 점
      var p = X1U3.lt1p(k), ip = p === Math.round(p), ps = [], x;
      for (x = Math.ceil(p); x <= k - p; x++) ps.push([x, k - x, '', 'n', 'b']);
      if (!ip) ps.push([p, k - p, '', 'n', 'k', 1], [k - p, p, '', 'n', 'k', 1]);
      return XPL({ x: [-1, 13.6], y: [-1.4, 13.2], eq: 1, xt: [], yt: [], fs: [{ f: X1LN(1, 0), c: 'y', d: 1, w: 1.2 }, { f: X1P2, a: -1, b: 3.72, c: 'k', w: 2 }, { f: X1L2, a: .4, b: 13.6, c: 'k', w: 2 }, { f: X1LN(-1, k), a: -.5, b: k + .3, c: 'k', w: 1.5 }], ps: ps,
        tx: [[p, k - p, 'A', { a: 'e', dx: -8, dy: 2, z: 12.5 }], [k - p, p, 'B', { dy: 18, z: 12.5 }], [3.85, 12.5, 'y = 2^x', { a: 's', z: 11.5 }], [13.5, 2.4, 'y = log_2 x', { a: 'e', z: 11.5 }], [13.5, 7.5, 'y = −x + ' + k, { a: 'e', z: 11.5 }]] });
    },
    lt1c: function (k) {
      var p = X1U3.lt1p(k), a = Math.floor(p), b = Math.floor(k - p), L = '직선 ' + NB('y = −x + ' + k);
      if (p === a) return L + ' 위의 두 점 ' + X1PT('A', [p, k - p]) + ', ' + X1PT('B', [k - p, p]) + ' 의 좌표가 모두 정수다. 선분 ' + XUP('AB') + ' 위의 점을 셀 때 두 끝 점도 센다.';
      return L + ' 위의 점 ' + XUP('A') + ' 의 x좌표는 ' + a + ' ' + X1JP(a, '과', '와') + ' ' + (a + 1) + ' 사이에, 점 ' + XUP('B') + ' 의 x좌표는 ' + b + ' ' + X1JP(b, '과', '와') + ' ' + (b + 1) + ' 사이에 있다. 두 끝 점의 좌표는 정수가 아니다. 선분 ' + XUP('AB') + ' 위에서 x좌표와 y좌표가 모두 정수인 점을 그림에서 센다.';
    },
    lt2: (function () {   // 곡선 y = log_2 x, x축, 직선 x = 8 로 둘러싸인 영역의 내부의 점(파랑)과 곡선 위의 점(빨강)
      var ps = [], x, y;
      for (x = 3; x <= 7; x++) for (y = 1; y < Math.log(x) / Math.LN2 - 1e-9; y++) ps.push([x, y, '', 'n', 'b']);
      ps.push([2, 1, '', 'n', 'r'], [4, 2, '', 'n', 'r'], [8, 3, '', 'n', 'r']);
      return XPL({ x: [-1, 11.2], y: [-1.2, 4.3], h: 200, xt: [2, 4, 8], yt: [1, 2, 3], fs: [{ f: X1L2, a: .45, b: 11.2, c: 'k', w: 2 }], sg: [[8, 0, 8, 3, 'k', 0, 1.5]], ps: ps,
        tx: [[2, 1, '(2, 1)', { c: 'r', a: 'e', dx: -5, dy: -8, z: 11.5 }], [4, 2, '(4, 2)', { c: 'r', a: 'e', dx: -5, dy: -8, z: 11.5 }], [8, 3, '(8, 3)', { c: 'r', a: 'e', dx: -5, dy: -8, z: 11.5 }], [8.4, 1.5, 'y = log_2 x', { a: 's', z: 11.5 }]] });
    })(),
    on0: function (t) {   // 직선 x = t 가 y = 2^x, y = 4^x 과 만나는 점 A, B 와 y좌표가 같은 점 C(2t, 4^t)
      var u = Math.pow(2, t), v = u * u;
      return XPL({ x: [-1.6, 3.5], y: [-1.7, 8.9], h: 252, xt: [], yt: [], fs: [{ f: X1P2, a: -1.6, b: 3.15, c: 'b', w: 2.2 }, { f: function (x) { return Math.pow(4, x); }, a: -1.6, b: 1.575, c: 'g', w: 2.2 }],
        sg: [[t, 0, t, v, 'y', 1, 1.1], [t, v, 2 * t, v, 'k', 0, 1.5], [2 * t, 0, 2 * t, v, 'y', 1, 1.1]], ps: [[t, u, '', 'n', 'b'], [t, v, '', 'n', 'g'], [2 * t, v, '', 'n', 'b']],
        tx: [[t, u, 'A', { a: 's', dx: 9, dy: 9, z: 12.5 }], [t, v, 'B', { a: 'e', dx: -8, dy: 0, z: 12.5 }], [2 * t, v, 'C', { a: 's', dx: 8, dy: 9, z: 12.5 }], [t, 0, 't', { dy: 15, z: 12.5 }], [2 * t, 0, '2t', { dy: 15, z: 12.5 }],
          [-1.5, -.75, 'y = 2^x', { c: 'b', a: 's', z: 11.5 }], [-1.5, -1.45, 'y = 4^x', { c: 'g', a: 's', z: 11.5 }]] });
    },
    on0c: function (t) {
      var u = Math.pow(2, t), v = u * u, r = Math.abs(u * 100 - Math.round(u * 100)) > 1e-7 || Math.abs(v * 100 - Math.round(v * 100)) > 1e-7;
      return 't = ' + X1N(t) + ' 일 때 u 의 값은 ' + X1NA(u) + ' 이고, 세 점은 ' + X1PT('A', [t, u]) + ', ' + X1PT('B', [t, v]) + ', ' + X1PT('C', [2 * t, v]) + ' 이다. 점 ' + XUP('C') + ' 의 x좌표 ' + X1N(2 * t) + ' ' + X1JP(2 * t, '은', '는') + ' 점 ' + XUP('A') + ' 의 x좌표 ' + X1N(t) + ' 의 2배다.' + (r ? X1RND : '');
    },
    on4: function (a) {   // 곡선 y = log_2 x 위의 두 점 P(α, log_2 α), Q(1/α, −log_2 α) 와 중점 M
      var k = Math.log(a) / Math.LN2, m = (a + 1 / a) / 2;
      return XPL({ x: [-.8, 5.3], y: [-2.9, 3.1], h: 214, xt: [], yt: [], fs: [{ f: X1L2, a: .135, b: 5.3, c: 'b', w: 2.2 }],
        sg: [[a, k, 1 / a, -k, 'k', 0, 1.4], [a, 0, a, k, 'y', 1, 1.1]], ps: [[a, k, '', 'n', 'b'], [1 / a, -k, '', 'n', 'b'], [m, 0, '', 'n', 'r']],
        tx: [[a, k, 'P', { a: 'e', dx: -7, dy: -6, z: 12.5 }], [1 / a, -k, 'Q', { a: 's', dx: 9, dy: 6, z: 12.5 }], [m, 0, 'M', { c: 'r', a: 's', dx: 4, dy: 17, z: 12.5 }], [5.2, 1.75, 'y = log_2 x', { c: 'b', a: 'e', z: 11.5 }]] });
    },
    on4c: function (a) {
      var T = { '2': ['1', fr('1', '2'), fr('5', '4')], '3': [XLG('2', '3'), fr('1', '3'), fr('5', '3')], '4': ['2', fr('1', '4'), fr('17', '8')] }[a];
      return '점 ' + XUP('P') + ' 의 x좌표가 ' + a + ' 일 때 y좌표는 ' + NB(T[0]) + ' 이다. y좌표가 ' + NB('−' + T[0]) + ' 인 점 ' + XUP('Q') + ' 의 x좌표는 ' + NB(T[1]) + ' 이어서 두 점의 x좌표의 곱은 ' + NB(a + ' × ' + T[1] + ' = 1') + ' 이다. 선분 ' + XUP('PQ') + ' 의 중점 ' + NB(XUP('M') + '(' + T[2] + ', 0)') + ' 은 x축 위에 있다.';
    }
  };
  var X1U4 = (function () {   // 삼각함수 주제(sym · tcount · tgraph)의 값을 바꿔 보는 그림
    var P = X1PI, U = {}, SY = [-1.75, 1.7];
    var pin = function (x, y, c) { return [x, y, '', 'n', c || 'r']; };
    // sym:0 · sym:1 — 곡선 y = sin x 와 직선 y = k (k > 0). 두 점 A, B 와 대칭축 x = π/2
    U.sy0 = function (k) {
      var a = Math.asin(Math.min(k, 1)), one = k > .99, ps, sg, tx;
      sg = [[0, k, 2 * P, k, 'r', 0, 1.4], [P / 2, -1.25, P / 2, 1.3, 'g', 1, 1.2]];
      tx = [[P / 2, -1.25, 'π/2', { c: 'g', dx: 14, dy: 10, z: 12 }], [P, 0, 'π', { dy: 15, dx: -9, z: 11 }], [2 * P, 0, '2π', { dy: 15, dx: 8, z: 11 }], [2 * P, k, 'y = k', { c: 'r', a: 'e', dy: -6, z: 11.5 }]];
      if (one) { ps = [pin(P / 2, 1)]; tx.push([P / 2, 1, 'A', { c: 'r', dx: -10, dy: -5, z: 12.5 }]); }
      else {
        sg.push([a, k, P / 2, k, 'g', 0, 3], [P / 2, k, P - a, k, 'a', 0, 3]);
        ps = [pin(a, k), pin(P - a, k)];
        tx.push([a, k, 'A', { c: 'r', dx: -2, dy: -8, z: 12.5 }], [P - a, k, 'B', { c: 'r', dx: 2, dy: -8, z: 12.5 }]);
      }
      return XPL({ x: [-.5, 6.9], y: SY, h: 168, xt: [], yt: [], fs: [{ f: Math.sin, a: 0, b: 2 * P, c: 'b', w: 2.2 }], sg: sg, ps: ps, tx: tx });
    };
    U.sy0c = function (k) {
      var K = k === .5 ? fr('1', '2') : k === .25 ? fr('1', '4') : fr('3', '4');
      if (k > .99) return '직선 y = 1 은 곡선과 점 ' + NB(XUP('A') + '(' + fr('π', '2') + ', 1)') + ' 에서만 만난다. 두 점이 대칭축 위에서 하나로 합쳐졌다. 해는 ' + NB('x = ' + fr('π', '2')) + ' 하나뿐이다.';
      if (k === .5) return '직선 ' + NB('y = ' + K) + ' 과 만나는 두 점 ' + XUP('A') + ', ' + XUP('B') + ' 의 x좌표는 ' + fr('π', '6') + ', ' + fr('5π', '6') + ' 다. 직선 ' + NB('x = ' + fr('π', '2')) + ' 에서 두 점까지의 거리는 모두 ' + fr('π', '3') + ' 다. x좌표의 합은 π 다.';
      return '직선 ' + NB('y = ' + K) + ' 과 만나는 두 점 ' + XUP('A') + ', ' + XUP('B') + ' 의 x좌표는 간단한 수가 아니다. 그래도 직선 ' + NB('x = ' + fr('π', '2')) + ' 에서 두 점까지의 거리는 같다. x좌표의 합은 ' + NB('2 × ' + fr('π', '2') + ' = π') + ' 다.';
    };
    U.sy1 = function (v) {   // 단추: 0 = y = sin x 와 y = 1/2, 1 = y = cos x 와 y = −1/2
      if (!v) return U.sy0(.5);
      return XPL({ x: [-.5, 6.9], y: SY, h: 168, xt: [], yt: [], fs: [{ f: Math.cos, a: 0, b: 2 * P, c: 'b', w: 2.2 }],
        sg: [[0, -.5, 2 * P, -.5, 'r', 0, 1.4], [P, -1.3, P, 1.3, 'g', 1, 1.2], [2 * P / 3, -.5, P, -.5, 'g', 0, 3], [P, -.5, 4 * P / 3, -.5, 'a', 0, 3]],
        ps: [pin(2 * P / 3, -.5), pin(4 * P / 3, -.5)],
        tx: [[P, 1.3, 'x = π', { c: 'g', dy: -5, z: 12 }], [2 * P, 0, '2π', { dy: 15, z: 11 }], [2 * P / 3, -.5, 'A', { c: 'r', dx: -9, dy: 15, z: 12.5 }], [4 * P / 3, -.5, 'B', { c: 'r', dx: 9, dy: 15, z: 12.5 }]] });
    };
    U.sy1c = function (v) {
      return v ? '곡선 y = cos x 가 직선 ' + NB('y = −' + fr('1', '2')) + ' 과 만나는 두 점 ' + XUP('A') + ', ' + XUP('B') + ' 는 직선 x = π 에서 같은 거리에 있다. x좌표의 합은 2π 다.'
        : '곡선 y = sin x 가 직선 ' + NB('y = ' + fr('1', '2')) + ' 과 만나는 두 점 ' + XUP('A') + ', ' + XUP('B') + ' 는 직선 ' + NB('x = ' + fr('π', '2')) + ' 에서 같은 거리에 있다. x좌표의 합은 π 다.';
    };
    // sym:2 — 0 ≤ x ≤ 4π 에서 sin x = 1/3 (v = 0), sin x = −1/3 (v = 1). 네 점 A, B, C, D
    U.sy2 = function (v) {
      var k = v ? -1 / 3 : 1 / 3, a = Math.asin(1 / 3), xs = v ? [P + a, 2 * P - a, 3 * P + a, 4 * P - a] : [a, P - a, 2 * P + a, 3 * P - a], ax = v ? [3 * P / 2, 7 * P / 2] : [P / 2, 5 * P / 2], al = v ? ['3π/2', '7π/2'] : ['π/2', '5π/2'], N = ['A', 'B', 'C', 'D'], tx = [], sg = [[0, k, 4 * P, k, 'r', 0, 1.4]];
      ax.forEach(function (x, i) { sg.push([x, -1.25, x, 1.3, 'g', 1, 1.2]); tx.push(v ? [x, 1.3, al[i], { c: 'g', dx: 17, dy: 4, z: 12 }] : [x, -1.25, al[i], { c: 'g', dx: i ? 17 : 14, dy: 10, z: 12 }]); });
      xs.forEach(function (x, i) { tx.push(!v && !i ? [-.12, k, 'A', { c: 'r', a: 'e', dy: 4, z: 12.5 }] : [x, k, N[i], { c: 'r', dx: i % 2 ? 4 : -4, dy: v ? 16 : -8, z: 12.5 }]); });
      tx.push(v ? [2 * P, 0, '2π', { dy: -7, dx: -10, z: 11 }] : [2 * P, 0, '2π', { dy: 15, dx: 10, z: 11 }], v ? [4 * P, 0, '4π', { dy: -7, dx: 2, z: 11 }] : [4 * P, 0, '4π', { dy: 15, dx: 10, z: 11 }]);
      return XPL({ x: [-.7, 13.5], y: SY, h: 168, xt: [], yt: [], fs: [{ f: Math.sin, a: 0, b: 4 * P, c: 'b', w: 2.2 }], sg: sg, ps: xs.map(function (x) { return pin(x, k); }), tx: tx });
    };
    U.sy2c = function (v) {
      return v ? '부호를 바꾼 방정식 ' + NB('sin x = −' + fr('1', '3')) + ' 의 그림이다. 네 점이 x축 아래로 옮겨 갔다. ' + XUP('A') + ' 와 ' + XUP('B') + ' 는 직선 ' + NB('x = ' + fr('3π', '2')) + ' 에 대하여, ' + XUP('C') + ' 와 ' + XUP('D') + ' 는 직선 ' + NB('x = ' + fr('7π', '2')) + ' 에 대하여 대칭이다.'
        : '곡선 y = sin x 가 직선 ' + NB('y = ' + fr('1', '3')) + ' 과 만나는 점은 ' + XUP('A') + ', ' + XUP('B') + ', ' + XUP('C') + ', ' + XUP('D') + ' 의 4개다. ' + XUP('A') + ' 와 ' + XUP('B') + ' 는 직선 ' + NB('x = ' + fr('π', '2')) + ' 에 대하여, ' + XUP('C') + ' 와 ' + XUP('D') + ' 는 직선 ' + NB('x = ' + fr('5π', '2')) + ' 에 대하여 대칭이다.';
    };
    // sym:3 — 0 ≤ x ≤ 2π 에서 sin nx = 1/2. 대칭축 n개와 해 2n개
    U.sy3 = function (n) {
      var f = function (x) { return Math.sin(n * x); }, sg = [[0, .5, 2 * P, .5, 'r', 0, 1.4]], ps = [], tx = [[2 * P, 0, '2π', { dy: -7, dx: 6, z: 11 }]], j, m, L = { 1: ['π/2'], 2: ['π/4', '5π/4'], 3: ['π/6', '5π/6', '3π/2'] }[n];
      for (j = 0; j < n; j++) {
        m = (P / 2 + 2 * P * j) / n;
        sg.push([m, -1.25, m, 1.3, 'g', 1, 1.2]);
        tx.push([m, -1.25, L[j], { c: 'g', dx: 0, dy: 12, z: 11.5 }]);
        ps.push(pin((P / 6 + 2 * P * j) / n, .5), pin((5 * P / 6 + 2 * P * j) / n, .5));
      }
      return XPL({ x: [-.5, 6.9], y: [-2.15, 1.7], h: 182, xt: [], yt: [], fs: [{ f: f, a: 0, b: 2 * P, c: 'b', w: 2.2 }], sg: sg, ps: ps, tx: tx });
    };
    U.sy3c = function (n) {
      var e = n === 1 ? 'sin x' : 'sin ' + n + 'x';
      return '곡선 ' + NB('y = ' + e) + ' 는 ' + NB('0 ≤ x ≤ 2π') + ' 에서 같은 모양을 ' + n + '번 되풀이한다. 초록 점선이 대칭축이고, 붉은 점이 방정식 ' + NB(e + ' = ' + fr('1', '2')) + ' 의 해다. 대칭축 하나마다 해가 2개씩 있다.';
    };
    // tcount 의 공통 틀: 0 ≤ x < 2π 에서 곡선 y = sin nx, 끝 (2π, 0) 은 빈 점
    var TC = function (n, sg, ps, tx, up, xr) {
      return XPL({ x: xr || [-.5, 8.1], y: SY, h: 168, oR: xr ? 1 : 0, xt: [], yt: [], fs: [{ f: n === 1 ? Math.sin : function (x) { return Math.sin(n * x); }, a: 0, b: 2 * P, c: 'b', w: 2.2 }], sg: sg,
        ps: ps.concat([[2 * P, 0, '', 'n', 'b', 1]]), tx: tx.concat([up ? [2 * P, 0, '2π', { dy: -8, dx: 9, z: 11 }] : [2 * P, 0, '2π', { dy: 15, dx: 9, z: 11 }]]) });
    };
    var roots = function (t) {   // 0 ≤ x < 2π 에서 sin x = t 의 해
      var a;
      if (t > 1.001 || t < -1.001) return [];
      if (t > .999) return [P / 2];
      if (t < -.999) return [3 * P / 2];
      a = Math.asin(t);
      return t >= 0 ? [a, P - a] : [P - a, 2 * P + a];
    };
    U.tc0 = function (t) {
      var tx = [[6.55, t, 'y = t', { c: 'r', a: 's', dy: t === 0 ? -6 : 4, z: 11.5 }], t > 0 ? [P, 0, 'π', { dy: 15, dx: -9, z: 11 }] : [P, 0, 'π', { dy: -7, dx: 9, z: 11 }]];
      return TC(1, [[0, t, 2 * P, t, 'r', 0, 1.4]], roots(t).map(function (x) { return pin(x, t); }), tx, t < 0);
    };
    U.tc0c = function (t) {
      if (t > 1 || t < -1) return '직선 ' + NB('y = ' + X1N(t)) + ' ' + X1JP(t, '은', '는') + ' 곡선과 만나지 않는다. 실근은 0개다.';
      if (t === 1) return '직선 y = 1 은 곡선 위의 점 가운데 y좌표가 가장 큰 점 ' + NB('(' + fr('π', '2') + ', 1)') + ' 만 지난다. 실근은 ' + NB('x = ' + fr('π', '2')) + ' 의 1개다.';
      if (t === -1) return '직선 y = −1 은 곡선 위의 점 가운데 y좌표가 가장 작은 점 ' + NB('(' + fr('3π', '2') + ', −1)') + ' 만 지난다. 실근은 ' + NB('x = ' + fr('3π', '2')) + ' 의 1개다.';
      if (t === 0) return '직선 y = 0 은 x축이다. 실근은 x = 0, x = π 의 2개다. x = 2π 는 범위 ' + NB('0 ≤ x &lt; 2π') + ' 에 들지 않는다. 그림의 빈 점이다.';
      return '직선 ' + NB('y = ' + X1N(t)) + ' ' + X1JP(t, '은', '는') + ' 곡선과 두 점에서 만난다. 실근은 2개다.';
    };
    // tcount:1 — 단추 4개: t 의 해에 따라 x 의 개수 4, 3, 2, 1
    U.tc1 = function (v) {
      var T = [[.5, -.5], [.5, 1], [.5], [1]][v], sg = [], ps = [], tx = [[P, 0, 'π', { dy: 15, dx: -9, z: 11 }]];
      T.forEach(function (t, i) {
        var c = i ? 'g' : 'r';
        sg.push([0, t, 2 * P, t, c, 0, 1.4]);
        roots(t).forEach(function (x) { ps.push(pin(x, t, c)); });
        tx.push([0, t, t === 1 ? '1' : t > 0 ? '1/2' : '−1/2', { c: c, a: 'e', dx: -6, dy: 4, z: 11 }]);
      });
      return TC(1, sg, ps, tx, 0, [-1.1, 6.9]);
    };
    U.tc1c = function (v) {
      var h = fr('1', '2');
      return ['t 의 해가 ' + h + ' 과 −' + h + ' 일 때다. 직선 ' + NB('y = ' + h) + ' 에서 2개, 직선 ' + NB('y = −' + h) + ' 에서 2개로 모두 4개다.',
        't 의 해가 ' + h + ' 과 1 일 때다. 직선 ' + NB('y = ' + h) + ' 에서 2개, 직선 y = 1 에서 1개로 모두 3개다.',
        't 의 해가 ' + h + ' 과 2 일 때다. sin x = 2 인 x 는 없으므로 직선 ' + NB('y = ' + h) + ' 에서 만나는 2개뿐이다.',
        't 의 해가 1 과 2 일 때다. sin x = 2 인 x 는 없으므로 직선 y = 1 에서 만나는 1개뿐이다.'][v];
    };
    // tcount:2 — 직선 y = 1/2 (초록, 그대로) 과 직선 y = k (붉은색, 움직인다)
    U.tc2 = function (k) {
      var ps = roots(.5).map(function (x) { return pin(x, .5, 'g'); }).concat(roots(k).map(function (x) { return pin(x, k); }));
      return TC(1, [[0, .5, 2 * P, .5, 'g', 0, 1.4], [0, k, 2 * P, k, 'r', 0, 1.4]], ps, [[6.55, k, 'y = k', { c: 'r', a: 's', dy: 4, z: 11.5 }], [P, 0, 'π', { dy: 15, dx: -9, z: 11 }]], 0);
    };
    U.tc2c = function (k) {
      var h = fr('1', '2');
      if (k === .5) return 'k = 0.5 이면 붉은 직선 y = k 가 초록 직선 ' + NB('y = ' + h) + ' 과 겹친다. t 의 두 해가 같아진 때다.';
      return 'k = ' + X1N(k) + ' 일 때의 그림이다. 초록 직선 ' + NB('y = ' + h) + ' 은 그대로이고 붉은 직선 y = k 만 움직인다. 두 직선이 곡선과 만나는 점을 그림에서 센다.';
    };
    // tcount:3 — 곡선 y = sin nx 와 직선 y = −1/2 (붉은 점), y = 1 (초록 점)
    U.tc3 = function (n) {
      var ps = [], j;
      for (j = 0; j < n; j++) ps.push(pin((7 * P / 6 + 2 * P * j) / n, -.5), pin((11 * P / 6 + 2 * P * j) / n, -.5), pin((P / 2 + 2 * P * j) / n, 1, 'g'));
      return TC(n, [[0, -.5, 2 * P, -.5, 'r', 0, 1.4], [0, 1, 2 * P, 1, 'g', 0, 1.4]], ps, [[0, -.5, '−1/2', { c: 'r', a: 'e', dx: -6, dy: 4, z: 11 }], [0, 1, '1', { c: 'g', a: 'e', dx: -6, dy: 4, z: 11 }]], 1, [-1.1, 6.9]);
    };
    U.tc3c = function (n) {
      var e = n === 1 ? 'sin x' : 'sin ' + n + 'x';
      return '곡선 ' + NB('y = ' + e) + ' 는 ' + NB('0 ≤ x &lt; 2π') + ' 에서 같은 모양을 ' + n + '번 되풀이한다. 붉은 점은 직선 ' + NB('y = −' + fr('1', '2')) + ' 과, 초록 점은 직선 y = 1 과 만나는 점이다. 점의 개수를 그림에서 센다.';
    };
    // tcount:4 — 구간의 오른쪽 끝을 뺄 때(v = 0)와 넣을 때(v = 1)의 sin x = 0
    U.tc4 = function (v) {
      return XPL({ x: [-.6, 6.9], y: SY, h: 168, xt: [], yt: [], fs: [{ f: Math.sin, a: 0, b: 2 * P, c: 'b', w: 2.2 }], ps: [pin(0, 0), pin(P, 0), v ? pin(2 * P, 0) : [2 * P, 0, '', 'n', 'r', 1]], tx: [[P, 0, 'π', { c: 'r', dy: -7, dx: 9, z: 12 }], [2 * P, 0, '2π', { c: 'r', dy: -8, dx: 3, z: 12 }]] });
    };
    U.tc4c = function (v) {
      return v ? NB('0 ≤ x ≤ 2π') + ' 에서 방정식 sin x = 0 의 실근은 x = 0, x = π, x = 2π 의 3개다.' : NB('0 ≤ x &lt; 2π') + ' 에서는 x = 2π 가 빠진다. 그림의 빈 점이다. 실근은 x = 0, x = π 의 2개다.';
    };
    // tgraph — 곡선 y = amp sin (π/6)x 의 0 ≤ x ≤ 6 인 부분과 직선 y = k. 선분 AB 의 길이 d
    var TGS = function (amp, d, full) {
      var f = function (x) { return amp * Math.sin(P * x / 6); }, xa = 3 - d / 2, xb = 3 + d / 2, k = f(xa), X = full ? 12 : 6, tx;
      tx = [[xa, k, 'A', { c: 'r', a: 'e', dx: -6, dy: -4, z: 12.5 }], [xb, k, 'B', { c: 'r', a: 's', dx: 6, dy: -4, z: 12.5 }], [X + .6, k, 'y = k', full ? { c: 'r', a: 'e', dy: -6, z: 11 } : { c: 'r', a: 's', dx: 4, dy: 4, z: 11 }],
        [xa, 0, X1N(xa), d === 5 ? { a: 's', dx: -2, dy: 15, z: 11 } : { a: 'e', dx: 3, dy: 15, z: 11 }], [3, 0, '3', { dy: 15, z: 11 }], [xb, 0, X1N(xb), { a: 's', dx: -3, dy: 15, z: 11 }], [3, k, String(d), { c: 'g', dx: d === 1 ? 17 : 9, dy: 14, z: 12.5, b: 1 }]];
      if (full) tx.push([12, 0, '12', { a: 'e', dx: -5, dy: -6, z: 11 }], [6, 0, '6', { a: 's', dx: 5, dy: -6, z: 11 }]);
      else tx.push([6, 0, '6', { dx: 6, dy: 15, z: 11 }]);
      return XPL({ x: full ? [-1, 13.4] : [-.8, 7.6], y: full ? [-2.7, 2.9] : [-.9, 5.2], h: full ? 178 : 196, xt: [], yt: [], fs: [{ f: f, a: 0, b: X, c: 'b', w: 2.2 }],
        sg: [[0, k, X + .6, k, 'r', 0, 1.4], [3, 0, 3, amp, 'y', 1, 1.2], [xa, 0, xa, k, 'g', 1, 1], [xb, 0, xb, k, 'g', 1, 1], [xa, k, xb, k, 'g', 0, 3]], ps: [pin(xa, k), pin(xb, k)], tx: tx });
    };
    var TGA = { 1: [fr('1', '12'), fr('5π', '12')], 2: [fr('1', '6'), fr('π', '3')], 3: [fr('1', '4'), fr('π', '4')], 4: [fr('1', '3'), fr('π', '6')], 5: [fr('5', '12'), fr('π', '12')] };
    U.tg0 = function (d) { return TGS(2, d, 1); };
    U.tg0c = function (d) {
      var xa = 3 - d / 2, K = { 2: rt('3'), 3: rt('2'), 4: '1' }[d], s = '선분 ' + XUP('AB') + ' 의 길이 ' + d + ' ' + X1JP(d, '은', '는') + ' 주기 12 의 ' + TGA[d][0] + (d === 5 ? ' 다.' : ' 이다.') + ' 점 ' + XUP('A') + ' 의 x좌표는 ' + NB('3 − ' + X1N(d / 2) + ' = ' + X1N(xa)) + ' 이고 ';
      return s + (K ? NB('k = 2 sin ' + TGA[d][1] + ' = ' + K) + (d === 3 ? ' 다.' : ' 이다.') : NB('k = 2 sin ' + TGA[d][1]) + ' 의 값은 약 ' + X1N(2 * Math.sin(P * xa / 6)) + (d === 1 ? ' 이다.' : ' 다.'));
    };
    U.tg2 = function (d) { return TGS(4, d, 0); };
    U.tg2c = function (d) {
      var xa = 3 - d / 2;
      return '선분 ' + XUP('AB') + ' 의 길이가 ' + d + ' 일 때의 그림이다. 두 점 ' + XUP('A') + ', ' + XUP('B') + ' 는 직선 x = 3 에 대하여 대칭이므로 점 ' + XUP('A') + ' 의 x좌표는 ' + NB('3 − ' + X1N(d / 2) + ' = ' + X1N(xa)) + ' 이다. k 의 값은 아래 풀이처럼 x = ' + X1N(xa) + ' ' + X1JP(xa, '을', '를') + ' 식에 넣어 구한다.';
    };
    // tgraph:1 — 표의 네 줄을 곡선 y = sin x (주기 2π) 로 본다
    U.tg1 = function (v) {
      var d = [P, 2 * P / 3, P / 2, P / 3][v], xa = P / 2 - d / 2, xb = P / 2 + d / 2, k = Math.sin(xa), LA = ['', 'π/6', 'π/4', 'π/3'][v], LB = ['π', '5π/6', '3π/4', '2π/3'][v], sg, tx;
      sg = [[P / 2, 0, P / 2, 1, 'y', 1, 1.2], [xa, k, xb, k, 'g', 0, 3]];
      tx = [[xb, 0, LB, v ? { dy: 12, z: 11 } : { dx: -9, dy: 15, z: 11 }], [2 * P, 0, '2π', { dy: -7, dx: 4, z: 11 }]];
      if (v) {
        sg.unshift([0, k, 2 * P, k, 'r', 0, 1.4]);
        sg.push([xa, 0, xa, k, 'g', 1, 1], [xb, 0, xb, k, 'g', 1, 1]);
        tx.push([xa, 0, LA, { dy: 12, z: 11 }], [xa, k, 'A', { c: 'r', a: 'e', dx: -6, dy: -4, z: 12.5 }], [xb, k, 'B', { c: 'r', a: 's', dx: 6, dy: -4, z: 12.5 }], [2 * P, k, 'y = k', { c: 'r', a: 'e', dy: -6, z: 11 }]);
      } else tx.push([0, 0, 'A', { c: 'r', a: 'e', dx: -5, dy: -6, z: 12.5 }], [P, 0, 'B', { c: 'r', a: 's', dx: 6, dy: -7, z: 12.5 }]);
      return XPL({ x: [-.5, 6.9], y: [-2.1, 1.7], h: 182, xt: [], yt: [], fs: [{ f: Math.sin, a: 0, b: 2 * P, c: 'b', w: 2.2 }], sg: sg, ps: [pin(xa, k), pin(xb, k)], tx: tx });
    };
    U.tg1c = function (v) {
      var D = [0, fr('2π', '3'), fr('π', '2'), fr('π', '3')][v], F = [0, fr('1', '3'), fr('1', '4'), fr('1', '6')][v], H = [0, fr('π', '3'), fr('π', '4'), fr('π', '6')][v], A = [0, fr('π', '6'), fr('π', '4'), fr('π', '3')][v], K = [0, fr('1', '2'), fr(rt('2'), '2'), fr(rt('3'), '2')][v];
      if (!v) return '곡선 y = sin x 의 주기는 2π 다. x축, 곧 직선 y = 0 과 만나는 두 점 ' + NB(XUP('A') + '(0, 0),') + ' ' + NB(XUP('B') + '(π, 0)') + ' 사이의 거리는 π 로 주기의 ' + fr('1', '2') + ' 이다.';
      return '곡선 y = sin x 의 주기는 2π 다. ' + NB(XUP('AB') + ' = ' + D) + ' 는 주기의 ' + F + ' 이다. 점 ' + XUP('A') + ' 의 x좌표는 ' + NB(fr('π', '2') + ' − ' + H + ' = ' + A) + ' 이고 ' + NB('k = sin ' + A + ' = ' + K) + (v === 2 ? ' 다.' : ' 이다.');
    };
    // tgraph:3 — 곡선 y = 3 sin bx (0 ≤ x ≤ π/b) 와 직선 y = 3/2, 삼각형 OAB
    U.tg3 = function (b) {
      var xa = P / (6 * b), xb = 5 * P / (6 * b), xm = P / (2 * b);
      return XPL({ x: [-.8, 7.4], y: [-.8, 3.9], h: 186, xt: [], yt: [], fs: [{ f: function (x) { return 3 * Math.sin(b * x); }, a: 0, b: P / b, c: 'b', w: 2.2 }],
        sg: [[0, 1.5, 6.9, 1.5, 'r', 1, 1.2], [0, 0, xa, 1.5, 'g', 0, 1.6], [0, 0, xb, 1.5, 'g', 0, 1.6], [xa, 1.5, xb, 1.5, 'g', 0, 2.4]], ps: [pin(xa, 1.5), pin(xb, 1.5)],
        tx: [[xa, 1.5, 'A', { c: 'r', dx: 8, dy: 14, z: 12.5 }], [xb, 1.5, 'B', { c: 'r', a: 's', dx: 6, dy: -5, z: 12.5 }], [xm, 3, 'y = 3 sin bx', { c: 'b', a: 's', dx: -6, dy: -8, z: 11 }], [0, 1.5, '3/2', { a: 'e', dx: -6, dy: 4, z: 11 }]] });
    };
    U.tg3c = function (b) {
      var T = { .5: '4π', 1: '2π', 1.5: fr('4π', '3'), 2: 'π' }[b];
      return NB('b = ' + (b === .5 ? fr('1', '2') : b === 1.5 ? fr('3', '2') : b)) + ' 일 때 주기는 ' + T + ' 이고, 선분 ' + XUP('AB') + ' 의 길이는 주기의 ' + fr('1', '3') + ' 이다. b 가 커지면 선분 ' + XUP('AB') + ' 가 짧아진다. 원점 ' + XUP('O') + ' 에서 직선 ' + NB('y = ' + fr('3', '2')) + ' 까지의 거리 ' + fr('3', '2') + ' 은 그대로다.';
    };
    // tgraph:5 — 곡선 y = tan (π/4)x 와 직선 y = k (k = −1, 0, 1). 선분 AB 의 길이는 언제나 주기 4
    U.tg5 = function (k) {
      var tn = function (x) { return Math.tan(P * x / 4); }, up = k < 0, sg, tx;
      sg = [[-2.3, k, 6.4, k, 'r', 0, 1.4], [2, -3.2, 2, 3.4, 'y', 1, 1.2], [6, -3.2, 6, 3.4, 'y', 1, 1.2], [-2, -3.2, -2, 3.4, 'y', 1, 1.2], [k, k, k + 4, k, 'g', 0, 3]];
      tx = [[k, k, 'A', { c: 'r', a: 'e', dx: -5, dy: -6, z: 12.5 }], [k + 4, k, 'B', { c: 'r', a: 'e', dx: -5, dy: -6, z: 12.5 }], [k + 2, k, '4', { c: 'g', dx: 12, dy: -7, z: 13, b: 1 }]];
      if (k) {
        sg.push([k, 0, k, k, 'g', 1, 1], [k + 4, 0, k + 4, k, 'g', 1, 1]);
        tx.push([k, 0, sgn(k), { dx: up ? -7 : 7, dy: up ? -7 : 15, z: 11 }], [k + 4, 0, String(k + 4), { dx: up ? -7 : 7, dy: up ? -7 : 15, z: 11 }], k > 0 ? [-1.9, k, 'y = 1', { c: 'r', a: 's', dy: 15, z: 11 }] : [4.4, k, 'y = −1', { c: 'r', a: 's', dy: -6, z: 11 }]);
      } else tx.push([4, 0, '4', { dx: 8, dy: 15, z: 11 }]);
      return XPL({ x: [-2.5, 6.6], y: [-3.3, 3.5], h: 190, oR: 1, xt: [], yt: [], fs: [{ f: tn, a: -1.56, b: 1.56, c: 'b', w: 2.2 }, { f: tn, a: 2.44, b: 5.56, c: 'b', w: 2.2 }], sg: sg, ps: [pin(k, k), pin(k + 4, k)], tx: tx });
    };
    U.tg5c = function (k) {
      var L = k ? '직선 ' + NB('y = ' + sgn(k)) + ' 과' : 'x축과';
      return L + ' 만나는 두 점 ' + XUP('A') + ', ' + XUP('B') + ' 의 x좌표는 ' + sgn(k) + ' 과 ' + (k + 4) + (k === -1 ? ' 이다.' : ' 다.') + ' 선분 ' + XUP('AB') + ' 의 길이는 4 이고, x좌표의 합은 ' + (2 * k + 4) + (k === 1 ? ' 이다.' : ' 다.');
    };
    return U;
  })();
  var X1U5 = (function () {   // 수열 주제의 값을 바꿔 보는 그림과 아랫줄
    var U = {};
    // mid:0 — 등차수열 1, 2, …, n 을 양 끝에서 짝짓는다
    U.ap = function (n) {
      var m = (n + 1) / 2, ps = [], sg = [[0, m, n + .6, m, 'r', 1, 1.2]], i;
      for (i = 1; i <= n; i++) { ps.push([i, i, '', 'n', i === m ? 'r' : 'b']); if (i !== m) sg.push([i, i, i, m, 'y', 1, 1]); }
      return XPL({ x: [-.9, 10.8], y: [-.8, 11], h: 196, xl: 'n', xt: n % 2 ? [1, m, n] : [1, n], yt: [m], sg: sg, ps: ps, tx: [[1, 1, '1', { c: 'b', dx: 11, dy: 5, z: 12 }], [n, n, String(n), { c: 'b', dx: -12, dy: 0, z: 12 }]] });
    };
    U.apc = function (n) {
      var m = (n + 1) / 2, S = n * m, q = [], i;
      for (i = 1; i <= Math.floor(n / 2); i++) q.push(NB(i + ' + ' + (n + 1 - i)));
      if (n % 2) return q.join(', ') + ' 의 ' + q.length + '쌍이 모두 ' + (n + 1) + ' 이고 가운데 항 ' + m + ' ' + X1JP(m, '이', '가') + ' 혼자 남는다. 합은 ' + NB(n + ' × ' + m + ' = ' + S) + ' ' + X1JP(S, '이다.', '다.');
      return q.join(', ') + ' 의 ' + q.length + '쌍이 모두 ' + (n + 1) + ' ' + X1JP(n + 1, '이다.', '다.') + ' 가운데 항은 없고, 짝의 합의 절반 ' + m + ' 가 한가운데 값이다. 합은 ' + NB(n + ' × ' + m + ' = ' + S) + ' ' + X1JP(S, '이다.', '다.');
    };
    // mid:3 — a_n = 20 − 3n 을 제n항까지 더한다
    U.mx = function (n) {
      var ps = [], i, a;
      for (i = 1; i <= 9; i++) { a = 20 - 3 * i; ps.push(i <= n ? [i, a, '', 'n', a > 0 ? 'b' : 'r'] : [i, a, '', 'n', 'y', 1]); }
      return XPL({ x: [-.5, 9.8], y: [-9, 19.5], h: 196, xl: 'n', xt: [1, 6, 9], yt: [], sg: [[6.5, -8, 6.5, 18, 'g', 1, 1.2]], ps: ps, tx: [[1, 17, '17', { dx: 13, dy: 4, z: 12, c: 'b' }], [6, 2, '2', { dx: -10, dy: -5, z: 12, c: 'b' }], [7, -1, '−1', { dx: 3, dy: 17, z: 12, c: 'r' }]] });
    };
    U.mxc = function (n) {
      var a = 20 - 3 * n, S = n * (37 - 3 * n) / 2, S0 = S - a;
      if (n === 1) return NB(XSB('S', '1') + ' = ' + XSB('a', '1') + ' = 17') + ' 이다. 색이 칠해진 점이 더한 항이다.';
      return NB(XSB('S', String(n - 1)) + ' = ' + S0) + ' 에 ' + NB(XSB('a', String(n)) + ' = ' + sgn(a)) + ' ' + X1JP(a, '을', '를') + ' 더해 ' + NB(XSB('S', String(n)) + ' = ' + S) + ' ' + X1JP(S, '이', '가') + ' 된다. ' + (a > 0 ? '양수를 더해 합이 커졌다.' : '음수를 더해 합이 작아졌다.');
    };
    // sign:0 — |a_4| = |a_k| 인 등차수열(공차 2). 두 번호의 평균에서 0
    U.sg = function (k) {
      var z = (4 + k) / 2, f = function (i) { return 2 * (i - z); }, ps = [], i, a, tx, sg;
      for (i = 1; i <= 11; i++) { a = f(i); ps.push([i, a, '', 'n', a > 0 ? 'b' : a < 0 ? 'r' : 'k']); }
      sg = [[4, 0, 4, f(4), 'y', 1, 1.4], [k, 0, k, f(k), 'y', 1, 1.4]];
      tx = [[4, f(4), 'a_4', { c: 'r', dx: -14, dy: 0, z: 12 }], [k, 0, 'a_{' + k + '}', { c: 'b', dy: 15, z: 12 }]];
      if (z % 1 === 0) tx.push([z, 0, 'a_{' + z + '} = 0', { a: 'e', dx: -7, dy: -9, z: 12 }]);
      else sg.push([z, -12, z, 12, 'g', 1, 1.2]);
      return XPL({ x: [-.6, 12.2], y: [-13.5, 14.5], h: 200, xl: 'n', xt: [1], yt: [], sg: sg, ps: ps, tx: tx });
    };
    U.sgc = function (k) {
      var z = (4 + k) / 2, h = NB('|' + XSB('a', '4') + '| = |' + XSB('a', String(k)) + '|') + ' 이면 ' + NB(XSB('a', '4') + ' + ' + XSB('a', String(k)) + ' = 0') + ' 이다. ';
      if (z % 1 === 0) return h + '두 번호 4 와 ' + k + ' 의 평균은 ' + z + ' 이고 ' + NB(XSB('a', String(z)) + ' = 0') + ' 이다.';
      return h + '두 번호 4 와 ' + k + ' 의 평균 ' + z + ' 는 자연수가 아니다. 0 인 항은 없고 ' + XSB('a', String(z - .5)) + ' 와 ' + XSB('a', String(z + .5)) + ' 사이에서 부호가 바뀐다. 그림의 초록 점선이다.';
    };
    // rec:1 — 짝수이면 절반, 홀수이면 3 을 더하는 수열을 첫째항부터 써 본다
    var rseq = function (a, n) { var r = [a], i; for (i = 1; i < n; i++) { a = a % 2 ? a + 3 : a / 2; r.push(a); } return r; };
    U.rc = function (a1) {
      var r = rseq(a1, 10);
      return XPL({ x: [-.5, 10.9], y: [-1, 9.8], h: 190, xl: 'n', xt: [1, 5, 10], yt: [], sg: r.slice(1).map(function (a, i) { return [i + 1, r[i], i + 2, a, 'y', 0, 1]; }), ps: r.map(function (a, i) { return [i + 1, a, '', 'n', 'b']; }), tx: r.map(function (a, i) { return [i + 1, a, String(a), { c: 'b', dy: -8, z: 12 }]; }) });
    };
    U.rcc = function (a1) {
      var r = rseq(a1, 12), i, j, mu = -1, c;
      for (i = 0; i < r.length && mu < 0; i++) for (j = i + 1; j < r.length; j++) if (r[j] === r[i]) { mu = i; c = r.slice(i, j); break; }
      return '첫째항이 ' + a1 + ' 이면 수열은 ' + r.slice(0, 8).join(', ') + ', … 이다. ' + (mu ? '제' + (mu + 1) + '항부터 ' : '첫째항부터 ') + c.join(', ') + ' ' + X1JP(c[c.length - 1], '이', '가') + ' 되풀이된다.';
    };
    // branch:1 — a_1 에서 항마다 「3 을 더한다」(초록, 위) 와 「2배 한다」(파랑, 아래) 로 갈리는 가지
    U.br = function (a1) {
      var X = [1, 2.6, 4.2, 5.8], lv = [[a1]], sg = [], tx = [], d, i, y = function (d, i) { var n = Math.pow(2, d), s = 8 / n; return 8.5 - s * (i + .5); };
      for (d = 1; d < 4; d++) { lv.push([]); lv[d - 1].forEach(function (a) { lv[d].push(a + 3, 2 * a); }); }
      for (d = 0; d < 4; d++) lv[d].forEach(function (a, i) {
        tx.push([X[d], y(d, i), String(a), { z: d === 3 ? 13 : 14, b: 1, dy: 5 }]);
        if (d < 3) { sg.push([X[d] + .3, y(d, i), X[d + 1] - .33, y(d + 1, 2 * i), 'g', 0, 1.4], [X[d] + .3, y(d, i), X[d + 1] - .33, y(d + 1, 2 * i + 1), 'b', 0, 1.4]); }
      });
      ['a_1', 'a_2', 'a_3', 'a_4'].forEach(function (h, i) { tx.push([X[i], 9.15, h, { z: 14 }]); });
      return XPL({ x: [.3, 6.5], y: [.1, 9.7], h: 250, ax: 0, sg: sg, tx: tx });
    };
    U.brc = function (a1) {
      var v = [a1], d, n;
      for (d = 0; d < 3; d++) { n = []; v.forEach(function (a) { n.push(a + 3, 2 * a); }); v = n; }
      return '초록 선은 3 을 더한 것, 파란 선은 2배 한 것이다. ' + NB(XSB('a', '1') + ' = ' + a1) + ' 일 때 ' + XSB('a', '4') + ' 가 될 수 있는 값은 위에서부터 ' + v.join(', ') + ' ' + X1JP(v[7], '이다.', '다.');
    };
    // fast:4 — 점을 ㄱ자 모양으로 둘러 가며 홀수를 더한다
    U.sqr = function (n) {
      var ps = [], tx = [], sg = [], i, j, m, c = ['k', 'b', 'g', 'r', 'a', 'b'];
      for (i = 1; i <= n; i++) for (j = 1; j <= n; j++) { m = Math.max(i, j); ps.push([i, j, '', 'n', c[m - 1]]); }
      for (m = 1; m <= n; m++) { tx.push([.3, m, String(2 * m - 1) + '개', { c: c[m - 1], dy: 5, z: 13 }]); if (m > 1) sg.push([1, m, m, m, c[m - 1], 0, 1.5], [m, m, m, 1, c[m - 1], 0, 1.5]); }
      return XPL({ x: [-.3, 6.7], y: [.4, 6.6], eq: 1, ax: 0, noO: 1, h: 250, xt: [], yt: [], sg: sg, ps: ps, tx: tx });
    };
    U.sqrc = function (n) {
      var o = [], m;
      for (m = 1; m <= n; m++) o.push(2 * m - 1);
      if (n === 1) return '점 1개에서 시작한다. ' + NB('1 = ' + sq('1')) + ' 이다.';
      return NB(o.join(' + ') + ' = ' + sq(String(n)) + ' = ' + n * n) + ' ' + X1JP(n * n, '이다.', '다.') + ' 한 변에 점이 ' + n + '개씩 놓인 정사각형이다.';
    };
    // fast:0 — 첫째항 1, 공비 r 인 등비수열의 앞의 두 항과 뒤의 두 항
    U.fsc = function (v) {
      var r = [2, 3, -2][v], F = 1 + r, R = r * r, B = R * F, S = F + B;
      return '첫째항이 1, 공비가 ' + sgn(r) + ' 인 등비수열 ' + [1, r, R, R * r].map(sgn).join(', ') + ' 에서 앞의 두 항의 합은 ' + sgn(F) + ' 이고 뒤의 두 항의 합은 ' + sgn(B) + ' ' + X1JP(B, '이다.', '다.') + ' 뒤의 합은 앞의 합의 ' + NB(pw('r', '2') + ' = ' + R) + ' 배다. 그래서 ' + NB(XSB('S', '4') + ' = ' + (F < 0 ? '(' + sgn(F) + ')' : F) + ' × (1 + ' + R + ') = ' + sgn(S)) + ' ' + X1JP(S, '이다.', '다.');
    };
    // tel:0 — k = 1 부터 n 까지 더하면
    U.tlc = function (n) {
      return '표에서 k = 1 부터 k = ' + n + ' 까지의 줄만 더하면 맨 앞의 1 과 k = ' + n + ' 인 줄의 뒤 조각 ' + NB('−' + fr('1', String(n + 1))) + ' 만 남는다. 합은 ' + NB('1 − ' + fr('1', String(n + 1)) + ' = ' + fr(String(n), String(n + 1))) + ' ' + X1JP(n, '이다.', '다.');
    };
    // pair:0 — a_{n+1} + a_n = 2n 을 첫째항을 바꿔 가며 써 본다
    U.pr = function (c) {
      var r = [c], k, ps = [], tx = [], sg = [];
      for (k = 1; k < 8; k++) r.push(2 * k - r[k - 1]);
      r.forEach(function (a, i) {
        var col = i % 2 ? 'g' : 'b', low = (i % 2 === 1) === (c >= 1);
        ps.push([i + 1, a, '', 'n', col]); tx.push([i + 1, a, sgn(a), !low && a >= 0 ? { c: col, dy: -8, z: 12 } : a === 1 ? { c: col, dx: 10, dy: 4, z: 12 } : { c: col, dy: 17, z: 12 }]);
        if (i > 1) sg.push([i - 1, r[i - 2], i + 1, a, col, 1, 1]);
      });
      return XPL({ x: [-.6, 9.3], y: [-3, 11], h: 200, xl: 'n', xt: [4, 8], yt: [], sg: sg, ps: ps, tx: tx });
    };
    U.prc = function (c) {
      var r = [c], k, o = [], e = [];
      for (k = 1; k < 8; k++) r.push(2 * k - r[k - 1]);
      r.forEach(function (a, i) { (i % 2 ? e : o).push(a); });
      return '첫째항이 ' + sgn(c) + ' 인 수열을 제8항까지 쓰면 ' + r.map(sgn).join(', ') + ' ' + X1JP(r[7], '이다.', '다.') + ' 홀수째 항 ' + o.map(sgn).join(', ') + ' ' + X1JP(o[3], '과', '와') + ' 짝수째 항 ' + e.map(sgn).join(', ') + ' ' + X1JP(e[3], '이', '가') + ' 저마다 2 씩 커진다. 그림의 파란 점이 홀수째 항, 초록 점이 짝수째 항이다.';
    };
    // sn:0 — n 일 때의 식에서 n − 1 일 때의 식을 뺀다
    U.snc = function (n) {
      var f = function (m) { return m * (m + 1) * (m + 2); }, L = function (m) { var p = [], k; for (k = 1; k <= m; k++) p.push((k > 1 ? k : '') + XSB('a', String(k))); return p.join(' + '); }, an = 3 * (n + 1);
      return 'n = ' + n + ' 일 때 좌변은 ' + NB('(' + L(n) + ') − ' + (n > 2 ? '(' + L(n - 1) + ')' : L(1)) + ' = ' + n + XSB('a', String(n))) + ' ' + X1JP(n, '이다.', '다.') + ' 우변은 ' + NB(f(n) + ' − ' + f(n - 1) + ' = ' + (f(n) - f(n - 1))) + ' 이므로 ' + NB(XSB('a', String(n)) + ' = ' + an) + ' 다.';
    };
    // dbl:0 — 번호를 절반씩 줄여 1 까지 간다
    U.db = function (N) {
      var ch = [N], m = N, sg = [], tx = [], x0, i, ev;
      while (m > 1) { m = Math.floor(m / 2); ch.push(m); }
      x0 = (5 - ch.length) / 2;
      for (i = 0; i < ch.length; i++) {
        tx.push([x0 + i, 1.15, 'a_{' + ch[i] + '}', { z: 16, b: 1, dy: 5 }]);
        if (i < ch.length - 1) { ev = ch[i] % 2 === 0; sg.push([x0 + i + .27, 1.15, x0 + i + .73, 1.15, ev ? 'g' : 'b', 0, 1.5, 1]); tx.push([x0 + i + .5, .45, ev ? '첫째 식' : '둘째 식', { z: 11, c: ev ? 'g' : 'b' }]); }
      }
      return XPL({ x: [-.45, 4.45], y: [0, 1.9], h: 86, ax: 0, sg: sg, tx: tx });
    };
    U.dbc = function (N) {
      var ch = [N], ev = [], od = [], m = N, s;
      while (m > 1) { (m % 2 ? od : ev).push(m); m = Math.floor(m / 2); ch.push(m); }
      s = '번호를 ' + ch.join(', ') + ' 로 줄여 간다. ';
      if (ev.length && od.length) return s + '짝수인 번호 ' + ev.join(', ') + ' 에서는 첫째 식을, 홀수인 번호 ' + od.join(', ') + ' 에서는 둘째 식을 쓴다.';
      return s + (ev.length ? '짝수인 번호 ' + ev.join(', ') + ' 에서는 첫째 식을 쓴다.' : '홀수인 번호 ' + od.join(', ') + ' 에서는 둘째 식을 쓴다.');
    };
    return U;
  })();
  var X1U6 = (function () {   // 요령 카드(로그·거듭제곱근·삼각함수)의 값을 바꿔 보는 그림과 아랫줄
    var U = {}, L2 = function (x) { return Math.log(x) / Math.LN2; };
    // lg:0 — 곡선 y = 2^x 과 직선 y = b 가 만나는 점 P 의 x좌표가 log_2 b
    U.lg = function (b) {
      var a = L2(b);
      return XPL({ x: [-2.3, 4.2], y: [-1, 9.5], h: 214, xt: [1, 2, 3], yt: [], fs: [{ f: function (x) { return Math.pow(2, x); }, a: -2.3, b: 3.22, c: 'b', w: 2.2 }], sg: [[-2.3, b, 4.1, b, 'r', 0, 1.4], [a, 0, a, b, 'g', 1, 1.3]], ps: [[a, b, '', 'n', 'r']],
        tx: [[a, b, 'P', { c: 'r', a: 'e', dx: -7, dy: -6, z: 12.5 }], [a, 0, 'a', { c: 'g', a: 's', dx: 5, dy: -6, z: 13 }], [0, b, String(b), { a: 'e', dx: -6, dy: -5, z: 11.5 }], [-2.2, .22, 'y = 2^x', { c: 'b', a: 's', dy: -9, z: 11 }], [4.1, b, 'y = ' + b, { c: 'r', a: 'e', dy: -6, z: 11 }]] });
    };
    U.lgc = function (b) {
      var a = L2(b), lo = Math.floor(a + 1e-9), h = '곡선 ' + NB('y = ' + pw('2', 'x')) + ' 과 직선 ' + NB('y = ' + b) + ' ' + X1JP(b, '이', '가') + ' 만나는 점 P 의 x좌표 a 가 ' + NB(pw('2', 'a') + ' = ' + b) + ' ' + X1JP(b, '을', '를') + ' 만족시킨다. ';
      if (Math.abs(a - lo) < 1e-9) return h + NB('a = ' + XLG('2', String(b)) + ' = ' + lo) + ' ' + X1JP(lo, '이다.', '다.');
      return h + NB('a = ' + XLG('2', String(b))) + ' 이고, ' + NB(pw('2', String(lo)) + ' &lt; ' + b + ' &lt; ' + pw('2', String(lo + 1))) + ' 이므로 ' + NB(lo + ' &lt; a &lt; ' + (lo + 1)) + ' ' + X1JP(lo + 1, '이다.', '다.');
    };
    // nroot:0 — n 을 2 부터 12 까지 바꿔 가며 2^(12/n) 을 본다. 파란 점이 12 의 약수
    U.nr = function (n) {
      var ps = [], tx = [], i, d;
      for (i = 2; i <= 12; i++) { d = 12 % i === 0; ps.push([i, 0, '', 'n', d ? 'b' : 'y', d ? 0 : 1]); tx.push([i, 0, String(i), { dy: 19, z: i === n ? 14 : 12, b: i === n ? 1 : 0, c: i === n ? 'r' : d ? 'b' : 'y' }]); }
      return XPL({ x: [1, 13], y: [-1.2, 1.7], h: 86, ax: 0, sg: [[1.5, 0, 12.5, 0, 'y', 0, 1], [n, 1.45, n, .42, 'r', 0, 1.7, 1]], ps: ps, tx: tx });
    };
    U.nrc = function (n) {
      var q = 12 / n, e = M.nrt(String(n), pw('2', '12')) + ' = ' + pw('2', fr('12', String(n))), h = NB('n = ' + n) + ' 이면 ' + NB(e);
      if (12 % n === 0) return NB('n = ' + n) + ' 이면 ' + NB(e + ' = ' + pw('2', String(q)) + ' = ' + Math.pow(2, q)) + ' ' + X1JP(Math.pow(2, q), '이다.', '다.') + ' ' + n + ' ' + X1JP(n, '은', '는') + ' 12 의 약수이고, 이 수는 자연수다. 그림의 파란 점이 12 의 약수다.';
      return h + ' 이다. ' + n + ' ' + X1JP(n, '은', '는') + ' 12 의 약수가 아니다. 지수 ' + fr('12', String(n)) + ' 가 자연수가 아니므로 이 수는 자연수가 아니다.';
    };
    // logint:0 — 곡선 y = log_2 x 가 직선 y = k 와 만나는 점의 x좌표가 2^k
    U.li = function (k) {
      var n = Math.pow(2, k), ps = [], sg = [], j;
      for (j = 1; j <= 5; j++) { if (j !== k) { sg.push([0, j, 35, j, 'y', 1, .9]); ps.push([Math.pow(2, j), j, '', 'n', 'b']); } }
      sg.push([0, k, 35, k, 'r', 0, 1.4], [n, 0, n, k, 'g', 1, 1.3]); ps.push([n, k, '', 'n', 'r']);
      return XPL({ x: [-3.2, 36.5], y: [-1.5, 6.3], h: 212, xt: [], yt: [1, 2, 3, 4, 5], fs: [{ f: L2, a: .4, b: 35, c: 'b', w: 2.2 }], sg: sg, ps: ps,
        tx: [[n, k, 'P', { c: 'r', a: 's', dx: 6, dy: 14, z: 12.5 }], [n, 0, String(n), { c: 'g', dy: 15, z: 12.5, b: 1 }], [35, L2(35), 'y = log_2 x', { c: 'b', a: 'e', dy: -9, z: 11 }]] });
    };
    U.lic = function (k) {
      var n = Math.pow(2, k);
      return '곡선 ' + NB('y = ' + XLG('2', 'x')) + ' 가 직선 ' + NB('y = ' + k) + ' ' + X1JP(k, '과', '와') + ' 만나는 점 P 의 x좌표는 ' + NB(pw('2', String(k)) + ' = ' + n) + ' ' + X1JP(n, '이다.', '다.') + ' k 에 ' + k + ' ' + X1JP(k, '을', '를') + ' 넣어 ' + NB('n = ' + n) + ' ' + X1JP(n, '을', '를') + ' 얻는다. 파란 점은 k 에 다른 자연수를 넣어 얻는 점이다.';
    };
    // logtip:0 — 4^(log_2 c) 의 밑과 진수를 서로 바꾼다
    U.swc = function (c) {
      var s = String(c);
      return NB('c = ' + c) + ' 이면 ' + NB(pw('4', XLG('2', s))) + ' 에서 밑 4 와 진수 ' + c + ' ' + X1JP(c, '을', '를') + ' 서로 바꿔 ' + NB(pw(s, XLG('2', '4')) + ' = ' + sq(s) + ' = ' + c * c) + ' ' + X1JP(c * c, '을', '를') + ' 얻는다. ' + NB(XLG('2', '4') + ' = 2') + ' 이기 때문이다.';
    };
    // logtip:4 — 2^x + 2^(−x) = t 일 때
    U.rcc = function (t) {
      var s = String(t), a = t * t - 2, b = t * t * t - 3 * t;
      return NB(pw('2', 'x') + ' + ' + pw('2', '−x') + ' = ' + t) + ' 이면 ' + NB(pw('4', 'x') + ' + ' + pw('4', '−x') + ' = ' + sq(s) + ' − 2 = ' + a) + ' 이고 ' + NB(pw('8', 'x') + ' + ' + pw('8', '−x') + ' = ' + pw(s, '3') + ' − 3 × ' + t + ' = ' + b) + ' ' + X1JP(b, '이다.', '다.');
    };
    // trigtip:0 — tan θ = −3/4 인 각 θ 가 제2사분면(v = 0) 또는 제4사분면(v = 1) 의 각일 때
    U.tq = function (v) {
      var sx = v ? 1 : -1, sy = v ? -1 : 1, X = 4 * sx, Y = 3 * sy;
      return XPL({ x: v ? [-2.4, 5.4] : [-5.4, 2.4], y: v ? [-4.3, 1.1] : [-1.1, 4.3], eq: 1, h: 200, xt: [], yt: [], sg: [[0, 0, X, Y, 'b', 0, 2.4], [X, Y, X, 0, 'r', 1, 1.5], [X, 0, 0, 0, 'r', 0, 2.2]], ps: [[X, Y, '', 'n', 'b']],
        tx: [[X, Y, 'P', { c: 'b', dy: v ? 17 : -9, z: 12.5 }], [X / 2, Y / 2, '5', { dx: v ? -9 : 9, dy: v ? 13 : -7, z: 13 }], [X, Y / 2, '3', { c: 'r', dx: v ? 10 : -10, dy: 4, z: 13 }], [X / 2, 0, '4', { c: 'r', dy: v ? -7 : 16, z: 13 }]] });
    };
    U.tqc = function (v) {
      return v ? 'θ 가 제4사분면의 각이면 점 P(4, −3) 을 잡는다. 선분 OP 의 길이가 5 이므로 ' + NB('sin θ = −' + fr('3', '5')) + ', ' + NB('cos θ = ' + fr('4', '5')) + ' 다.'
        : 'θ 가 제2사분면의 각이면 점 P(−4, 3) 을 잡는다. 선분 OP 의 길이가 5 이므로 ' + NB('sin θ = ' + fr('3', '5')) + ', ' + NB('cos θ = −' + fr('4', '5')) + ' 다.';
    };
    // trigtip:2 — 각 θ 를 나타내는 점 P 와 바꾸기 전의 각을 나타내는 점 Q
    var AC = (function () {
      var t = 35 * Math.PI / 180, s = Math.sin(t), c = Math.cos(t), H = fr('π', '2');
      return { s: s, c: c, R: [
        { fn: 'sin', ang: H + ' + θ', q: [-s, c], pu: 'cos', res: 'cos θ' },
        { fn: 'cos', ang: H + ' + θ', q: [-s, c], pu: 'sin', res: '−sin θ' },
        { fn: 'sin', ang: 'π − θ', q: [-c, s], pu: 'sin', res: 'sin θ' },
        { fn: 'cos', ang: 'π + θ', q: [-c, -s], pu: 'cos', res: '−cos θ' },
        { fn: 'sin', ang: fr('3', '2') + 'π − θ', q: [-s, -c], pu: 'cos', res: '−cos θ' }] };
    })();
    U.ac = function (v) {
      var r = AC.R[v - 1], c = AC.c, s = AC.s, q = r.q, sg = [[0, 0, c, s, 'b', 0, 2], [0, 0, q[0], q[1], 'r', 0, 2]];
      if (r.pu === 'sin') sg.push([c, 0, c, s, 'g', 0, 3]); else sg.push([c, 0, c, s, 'y', 1, 1.1], [0, 0, c, 0, 'g', 0, 3.2]);
      if (r.fn === 'sin') sg.push([q[0], 0, q[0], q[1], 'g', 0, 3]); else sg.push([q[0], 0, q[0], q[1], 'y', 1, 1.1], [0, 0, q[0], 0, 'g', 0, 3.2]);
      return XPL({ x: [-1.62, 1.62], y: [-1.28, 1.28], eq: 1, h: 236, xt: [], yt: [], noO: 1, circ: [[0, 0, 1, 'k']], fs: [{ f: X1ARC(.26), a: .26 * c, b: .26, c: 'b', w: 1.5 }], sg: sg, ps: [[c, s, '', 'n', 'b'], [q[0], q[1], '', 'n', 'r']],
        tx: [[.34, .06, 'θ', { c: 'b', a: 's', z: 13 }], [c, s, 'P', { c: 'b', dx: 9, dy: -5, z: 12.5 }], [q[0], q[1], 'Q', { c: 'r', dx: -9, dy: q[1] > 0 ? -5 : 14, z: 12.5 }], [0, 0, 'O', { dx: q[1] > 0 ? 8 : 9, dy: q[1] > 0 ? 14 : (r.pu === 'cos' ? 14 : -6), z: 12 }]] });
    };
    U.acc = function (v) {
      var r = AC.R[v - 1], ax = r.fn === 'sin' ? 'y좌표' : 'x좌표', pax = r.pu === 'sin' ? 'y좌표' : 'x좌표', pos = (r.fn === 'sin' ? r.q[1] : r.q[0]) > 0, e = r.fn + ' (' + r.ang + ')';
      return '점 P 는 각 θ 를, 점 Q 는 각 ' + NB(r.ang) + ' 를 나타낸다. Q 의 ' + ax + '가 ' + NB(e) + ' 다. 초록색 두 선분은 길이가 같으므로 Q 의 ' + ax + '의 절댓값은 P 의 ' + pax + ' ' + r.pu + ' θ 와 같다. Q 의 ' + ax + '는 ' + (pos ? '양수' : '음수') + '다. 그래서 ' + NB(e + ' = ' + r.res) + ' 다.';
    };
    // trigtip:4 — 끼인각이 60° 또는 120° 인 삼각형 네 개
    var TR = [[5, 3, 120, 7], [8, 5, 60, 7], [8, 3, 60, 7], [8, 7, 120, 13]];
    U.tr = function (v) {
      var T = TR[v], a = T[0], b = T[1], C = T[2] * Math.PI / 180, ax = b * Math.cos(C), ay = b * Math.sin(C), pad = a * .17, r = a * .13, big = T[2] > 90;
      return XPL({ x: [Math.min(0, ax) - pad, a + pad], y: [-pad, ay + pad], eq: 1, ax: 0, h: 190, fs: [{ f: X1ARC(r), a: r * Math.cos(C), b: r, c: 'r', w: 1.4 }], sg: [[0, 0, a, 0, 'k', 0, 2], [0, 0, ax, ay, 'k', 0, 2], [ax, ay, a, 0, 'b', 0, 2.4]],
        tx: [[0, 0, 'C', { dx: -4, dy: 15, z: 12.5 }], [a, 0, 'B', { a: 's', dx: 6, dy: 6, z: 12.5 }], [ax, ay, 'A', { dy: -8, z: 12.5 }], [a / 2, 0, String(a), { dy: 16, z: 13 }], [ax / 2, ay / 2, String(b), { dx: -10, dy: big ? 11 : -1, z: 13 }], [(ax + a) / 2, ay / 2, String(T[3]), { c: 'b', dx: 10, dy: -5, z: 13, b: 1 }],
          [r * 1.9 * Math.cos(C / 2), r * 1.9 * Math.sin(C / 2), T[2] + '°', { c: 'r', dy: 4, z: 11 }]] });
    };
    U.trc = function (v) {
      var T = TR[v], a = T[0], b = T[1], big = T[2] > 90;
      return '두 변 BC, CA 의 길이가 ' + a + ', ' + b + ' 이고 그 끼인각 C 의 크기가 ' + T[2] + '° 인 삼각형이다. 변 AB 의 길이를 c 라 하면 ' + NB(sq('c') + ' = ' + a * a + ' + ' + b * b + (big ? ' + ' : ' − ') + a * b + ' = ' + T[3] * T[3]) + ' 이므로 ' + NB('c = ' + T[3]) + ' 이다.';
    };
    return U;
  })();
  var X1AX1 = [
    { m: 1, n: 0, p: 1, P: [2, 2], Q: [3, 1], Pl: { c: 'b', a: 'e', dx: -7, dy: -3, z: 12.5 }, Ql: { c: 'g', a: 's', dx: 8, dy: 12, z: 12.5 }, xa: [1, 6.0, 's'], et: 'y = 2^{x−1}', lt: 'y = log_2 (x − 1)', at: 'y = x − 1', el: [3.75, 5.9], al: [4.9, 3.3],
      eh: 'y = ' + pw('2', 'x − 1'), lh: 'y = ' + XLG('2', '(x − 1)'), ah: 'y = x − 1' },
    { m: -1, n: 0, p: -1, P: [1, 4], Q: [3, 2], Pl: { c: 'b', a: 'e', dx: -8, dy: 2, z: 12.5 }, Ql: { c: 'g', dy: 17, z: 12.5 }, xa: [-1, 3.4, 'e'], et: 'y = 2^{x+1}', lt: 'y = log_2 (x + 1)', at: 'y = x + 1', el: [1.75, 5.9], al: [4.6, 5.0],
      eh: 'y = ' + pw('2', 'x + 1'), lh: 'y = ' + XLG('2', '(x + 1)'), ah: 'y = x + 1' },
    { m: 0, n: 2, p: 2, P: [0, 3], Q: [3, 0], Pl: { c: 'b', a: 'e', dx: -8, dy: -3, z: 12.5 }, Ql: { c: 'g', a: 's', dx: 6, dy: 16, z: 12.5 }, xa: [2, -1.4, 'e'], et: 'y = 2^x + 2', lt: 'y = log_2 (x − 2)', at: 'y = x', el: [2.2, 5.9], al: [4.9, 4.3],
      eh: 'y = ' + pw('2', 'x') + ' + 2', lh: 'y = ' + XLG('2', '(x − 2)'), ah: 'y = x' }
  ];
  var X1H = function (a) { return fr('1', a); }, X1AK = XSB('a', 'k'), X1SN = XSB('S', 'n');
  var X1INV = function (v) {
    var o = { x: [-1.2, 7], y: [-1.2, 7], eq: 1, xt: [], yt: [], fs: [{ f: function (x) { return x; }, c: 'y', d: 1, w: 1.3 }, { f: X1P2, c: 'b', w: 2.3 }, { f: X1L2, a: .03, b: 7, c: 'g', w: 2.3 }], tx: [[3.0, 6.25, 'y = 2^x', { c: 'b', a: 's', z: 12 }], [6.9, 3.25, 'y = log_2 x', { c: 'g', a: 'e', z: 12 }], [6.9, 5.55, 'y = x', { a: 'e', z: 12 }]] };
    if (v) { o.fs.push({ f: function (x) { return 6 - x; }, c: 'r', w: 1.8 }); o.ps = [[2, 4, '', 'n', 'r'], [4, 2, '', 'n', 'r'], [3, 3, '', 'n', 'y']]; o.tx.push([2, 4, 'A(2, 4)', { c: 'r', a: 'e', dx: -8, dy: 4, z: 12 }], [4, 2, 'B(4, 2)', { c: 'r', a: 's', dx: -2, dy: -18, z: 12 }], [.25, 6.4, 'y = −x + 6', { c: 'r', a: 's', z: 12 }]); }
    else { o.ps = [[2, 4, '', 'n', 'b'], [4, 2, '', 'n', 'g']]; o.sg = [[2, 4, 4, 2, 'r', 1, 1.4]]; o.tx.push([2, 4, '(2, 4)', { c: 'b', a: 'e', dx: -8, dy: 3, z: 12 }], [4, 2, '(4, 2)', { c: 'g', a: 's', dx: 6, dy: 15, z: 12 }]); }
    return XPL(o);
  };
  var X1SH = function (v) { return XPL({ x: [-1.6, 5.2], y: [-.7, 5.4], h: 204, xt: [2, 4], yt: [], fill: v ? [{ f: X1P2, g: function () { return 1; }, a: 0, b: 2, c: 'b' }, { f: function () { return 4; }, g: X1P2S, a: 2, b: 4, c: 'b' }] : [], fs: [{ f: X1P2, c: 'b', w: 2.3 }, { f: X1P2S, c: 'g', w: 2.3 }], sg: [[-1.6, 1, 5.2, 1, 'y', 1, 1.1], [-1.6, 4, 5.2, 4, 'y', 1, 1.1], [1, 2, 3, 2, 'r', 0, 1.8]].concat(v ? [[2, 1, 2, 4, 'r', 1, 1.3]] : [[Math.log(3) / Math.LN2, 3, Math.log(3) / Math.LN2 + 2, 3, 'r', 0, 1.8]]), ps: [[1, 2, '', 'n', 'r'], [3, 2, '', 'n', 'r']].concat(v ? [] : [[Math.log(3) / Math.LN2, 3, '', 'n', 'r'], [Math.log(3) / Math.LN2 + 2, 3, '', 'n', 'r']]), tx: [[1.5, 2, '2', { c: 'r', dy: -6, z: 13, b: 1 }], [1.55, 5.0, 'y = 2^x', { c: 'b', a: 'e', z: 12 }], [5.15, 1.6, 'y = 2^{x−2}', { c: 'g', a: 'e', z: 12 }], [-1.45, 1, '1', { dy: -5, z: 11 }], [-1.45, 4, '4', { dy: -5, z: 11 }]].concat(v ? [] : [[2.58, 3, '2', { c: 'r', dy: -6, z: 13, b: 1 }]]) }); };
  var X1SIN = function (v) {
    var P = X1PI, a;
    if (v === 2) { a = Math.asin(1 / 3); return XPL({ x: [-.7, 13.5], y: [-1.75, 1.7], h: 168, xt: [], yt: [], fs: [{ f: Math.sin, a: 0, b: 4 * P, c: 'b', w: 2.2 }], sg: [[0, 1 / 3, 4 * P, 1 / 3, 'r', 0, 1.4], [P / 2, -1.25, P / 2, 1.3, 'g', 1, 1.2], [5 * P / 2, -1.25, 5 * P / 2, 1.3, 'g', 1, 1.2]], ps: [a, P - a, 2 * P + a, 3 * P - a].map(function (x) { return [x, 1 / 3, '', 'n', 'r']; }), tx: [[P / 2, -1.25, 'π/2', { c: 'g', dx: 14, dy: 10, z: 12 }], [5 * P / 2, -1.25, '5π/2', { c: 'g', dx: 17, dy: 10, z: 12 }], [2 * P, 0, '2π', { dy: 15, dx: 10, z: 11 }], [4 * P, 0, '4π', { dy: 15, dx: 10, z: 11 }]] }); }
    if (v === 1) return XPL({ x: [-.5, 6.9], y: [-1.75, 1.7], h: 168, xt: [], yt: [], fs: [{ f: Math.cos, a: 0, b: 2 * P, c: 'b', w: 2.2 }], sg: [[0, -.5, 2 * P, -.5, 'r', 0, 1.4], [P, -1.3, P, 1.3, 'g', 1, 1.2]], ps: [[2 * P / 3, -.5, '', 'n', 'r'], [4 * P / 3, -.5, '', 'n', 'r']], tx: [[P, 1.3, 'x = π', { c: 'g', dy: -5, z: 12 }], [2 * P, 0, '2π', { dy: 15, z: 11 }]] });
    return XPL({ x: [-.5, 6.9], y: [-1.75, 1.7], h: 168, xt: [], yt: [], fs: [{ f: Math.sin, a: 0, b: 2 * P, c: 'b', w: 2.2 }], sg: [[0, .5, 2 * P, .5, 'r', 0, 1.4], [P / 2, -1.25, P / 2, 1.3, 'g', 1, 1.2], [3 * P / 2, -1.3, 3 * P / 2, 1.25, 'g', 1, 1.2]], ps: [[P / 6, .5, '', 'n', 'r'], [5 * P / 6, .5, '', 'n', 'r']], tx: [[P / 2, -1.25, 'π/2', { c: 'g', dx: 14, dy: 10, z: 12 }], [3 * P / 2, 1.25, '3π/2', { c: 'g', dx: 17, dy: 6, z: 12 }], [P, 0, 'π', { dy: -7, dx: 9, z: 11 }], [2 * P, 0, '2π', { dy: -7, dx: 4, z: 11 }]] });
  };
  var X1TRI = function () { var cx = -2.5, cy = 5 * Math.sin(2 * X1PI / 3); return XPL({ x: [-3.6, 4.2], y: [-.9, 5.1], eq: 1, ax: 0, sg: [[0, 0, 3, 0, 'k', 0, 2], [0, 0, cx, cy, 'k', 0, 2], [3, 0, cx, cy, 'r', 0, 2.2]], tx: [[0, 0, 'A', { dy: 17, dx: -2, z: 13 }], [3, 0, 'B', { dy: 17, dx: 4, z: 13 }], [cx, cy, 'C', { dy: -7, dx: -5, z: 13 }], [1.5, 0, '3', { dy: 17, z: 13 }], [-1.25, 2.17, '5', { dx: -13, dy: 2, z: 13 }], [.55, 2.4, '?', { c: 'r', dx: 12, z: 14, b: 1 }], [.1, .42, '120°', { a: 's', dx: 6, z: 11 }]] }); };
  var X1QUAD = function () { var h = Math.sqrt(6.75), A = [4, 0], B = [2.5, h], C = [-2.5, h], D = [-4, 0]; return XPL({ x: [-4.9, 4.9], y: [-5.1, 4.2], eq: 1, ax: 0, circ: [[0, -1.5 / h, Math.sqrt(16 + 2.25 / 6.75), 'y', 'n']], sg: [[A[0], A[1], B[0], B[1], 'k', 0, 2], [B[0], B[1], C[0], C[1], 'k', 0, 2], [C[0], C[1], D[0], D[1], 'k', 0, 2], [D[0], D[1], A[0], A[1], 'k', 0, 2], [A[0], A[1], C[0], C[1], 'r', 1, 1.8]], tx: [[A[0], A[1], 'A', { dx: 11, dy: 5, z: 13 }], [B[0], B[1], 'B', { dx: 7, dy: -7, z: 13 }], [C[0], C[1], 'C', { dx: -7, dy: -7, z: 13 }], [D[0], D[1], 'D', { dx: -11, dy: 5, z: 13 }], [3.25, h / 2, '3', { dx: -12, dy: 5, z: 13 }], [0, h, '5', { dy: -7, z: 13 }], [-3.25, h / 2, '3', { dx: 12, dy: 5, z: 13 }], [0, 0, '8', { dy: 17, z: 13 }], [2.05, h - .42, 'θ', { c: 'r', z: 12 }]] }); };
  var X1AP = function () { var ps = [], sg = [[0, 5, 9.6, 5, 'r', 1, 1.2]], i; for (i = 1; i <= 9; i++) { ps.push([i, i, '', 'n', i === 5 ? 'r' : 'b']); } [[1, 9], [2, 8], [3, 7], [4, 6]].forEach(function (p) { sg.push([p[0], p[0], p[0], 5, 'y', 1, 1], [p[1], p[1], p[1], 5, 'y', 1, 1]); }); return XPL({ x: [-.5, 9.8], y: [-.6, 10], h: 190, xl: 'n', xt: [1, 3, 5, 7, 9], yt: [5], sg: sg, ps: ps, tx: [[3, 3, 'a_3', { c: 'b', dx: 13, dy: 12, z: 12 }], [7, 7, 'a_7', { c: 'b', dx: -14, dy: -4, z: 12 }], [5, 5, 'a_5', { c: 'r', dx: 12, dy: 16, z: 12 }]] }); };
  var X1SMAX = function () { var ps = [], i, a; for (i = 1; i <= 9; i++) { a = 20 - 3 * i; ps.push([i, a, '', 'n', a > 0 ? 'b' : 'r']); } return XPL({ x: [-.5, 9.8], y: [-9, 19.5], h: 196, xl: 'n', xt: [1, 6], yt: [], sg: [[6.5, -8, 6.5, 18, 'g', 1, 1.2]], ps: ps, tx: [[1, 17, '17', { dx: 13, dy: 4, z: 12, c: 'b' }], [6, 2, '2', { dx: -10, dy: -5, z: 12, c: 'b' }], [7, -1, '−1', { dx: 3, dy: 17, z: 12, c: 'r' }], [3.2, 2.2, '더하면 커진다', { c: 'b', a: 'e', dx: 0, dy: 0, z: 11 }], [8.1, 9, '더하면', { c: 'r', z: 11 }], [8.1, 6.2, '작아진다', { c: 'r', z: 11 }]] }); };
  var X1R02 = NB('0 ≤ x &lt; 2π');
  var X1TC = function (v) {   // 실근의 개수. v = 0: t 마다 x 의 개수, 1: 끝에 등호가 있을 때 sin x = 0, 2: y = sin 2x 와 y = −1/2
    var P = X1PI, s2 = function (x) { return Math.sin(2 * x); };
    if (v === 2) return XPL({ x: [-.5, 9.2], y: [-1.75, 1.7], h: 168, xt: [], yt: [], fs: [{ f: s2, a: 0, b: 2 * P, c: 'b', w: 2.2 }], sg: [[0, -.5, 2 * P, -.5, 'r', 0, 1.4]], ps: [7, 11, 19, 23].map(function (k) { return [k * P / 12, -.5, '', 'n', 'r']; }), tx: [[6.6, -.5, '4개', { c: 'r', a: 's', dy: 4, z: 12 }], [6.6, 1.15, 'y = sin 2x', { c: 'b', a: 's', z: 11.5 }], [P, 0, 'π', { dy: -6, dx: -9, z: 11 }], [2 * P, 0, '2π', { dy: -7, dx: 5, z: 11 }]] });
    if (v === 1) return XPL({ x: [-.6, 6.9], y: [-1.75, 1.7], h: 168, xt: [], yt: [], fs: [{ f: Math.sin, a: 0, b: 2 * P, c: 'b', w: 2.2 }], ps: [[0, 0, '', 'n', 'r'], [P, 0, '', 'n', 'r'], [2 * P, 0, '', 'n', 'r']], tx: [[P, 0, 'π', { c: 'r', dy: -7, dx: 9, z: 12 }], [2 * P, 0, '2π', { c: 'r', dy: -8, dx: 3, z: 12 }]] });
    return XPL({ x: [-.5, 9.6], y: [-1.75, 1.7], h: 168, xt: [], yt: [], fs: [{ f: Math.sin, a: 0, b: 2 * P, c: 'b', w: 2.2 }], sg: [[0, 1, 2 * P, 1, 'r', 1, 1.3], [0, .45, 2 * P, .45, 'g', 0, 1.4], [0, -1, 2 * P, -1, 'r', 1, 1.3]], ps: [[P / 2, 1, '', 'n', 'r'], [Math.asin(.45), .45, '', 'n', 'g'], [P - Math.asin(.45), .45, '', 'n', 'g'], [3 * P / 2, -1, '', 'n', 'r']], tx: [[6.55, 1, 'y = 1 : 1개', { c: 'r', a: 's', dy: 4, z: 11.5 }], [6.55, .45, 'y = t : 2개', { c: 'g', a: 's', dy: 4, z: 11.5 }], [6.55, -1, 'y = −1 : 1개', { c: 'r', a: 's', dy: 4, z: 11.5 }], [2 * P, 0, '2π', { dy: 15, dx: 11, z: 11 }]] });
  };
  var X1SM = function (v) {   // 원이 만드는 닮은 삼각형. 0: 두 현이 원 안에서 만난다, 1: 두 현의 연장선이 원 밖에서 만난다
    if (v === 1) return XPL({ x: [-1, 11.3], y: [-2.6, 5.8], eq: 1, ax: 0, circ: [[7, 1.5, 3.354, 'y', 'n']],
      sg: [[0, 0, 10, 0, 'k', 0, 2], [0, 0, 6.4, 4.8, 'k', 0, 2], [4, 0, 4, 3, 'r', 0, 2.4], [10, 0, 6.4, 4.8, 'b', 0, 2.4]],
      tx: [[0, 0, 'P', { dx: -10, dy: 5, z: 13 }], [4, 0, 'B', { dy: 17, z: 13 }], [10, 0, 'A', { dx: 8, dy: 15, z: 13 }], [4, 3, 'C', { dx: -7, dy: -7, z: 13 }], [6.4, 4.8, 'D', { dx: 2, dy: -8, z: 13 }], [2, 0, '4', { dy: 16, z: 12.5 }], [7, 0, '6', { dy: 16, z: 12.5 }], [2, 1.5, '5', { dx: -8, dy: -5, z: 12.5 }], [4, 1.5, '3', { c: 'r', dx: 9, dy: 4, z: 12.5 }], [8.2, 2.4, '?', { c: 'b', dx: 10, dy: 0, z: 14, b: 1 }]] });
    return XPL({ x: [-3.1, 7.1], y: [-5.7, 3.7], eq: 1, ax: 0, circ: [[2, -1.0328, 4.131, 'y', 'n']],
      sg: [[-2, 0, 6, 0, 'k', 0, 2], [.75, 2.9047, -1, -3.873, 'k', 0, 2], [-2, 0, .75, 2.9047, 'r', 0, 2.4], [-1, -3.873, 6, 0, 'b', 0, 2.4]], ps: [[0, 0, '', 'n', 'k']],
      tx: [[-2, 0, 'A', { dx: -10, dy: 4, z: 13 }], [6, 0, 'B', { dx: 10, dy: 4, z: 13 }], [.75, 2.9047, 'C', { dx: 4, dy: -8, z: 13 }], [-1, -3.873, 'D', { dx: -6, dy: 16, z: 13 }], [0, 0, 'P', { dx: 10, dy: 15, z: 13 }], [-1, 0, '2', { dy: -6, z: 12.5 }], [3, 0, '6', { dy: -6, z: 12.5 }], [.38, 1.45, '3', { dx: 9, dy: 2, z: 12.5 }], [-.8, 1.55, '4', { c: 'r', dx: -9, dy: -3, z: 12.5 }], [2.7, -2.1, '?', { c: 'b', dx: 8, dy: 12, z: 14, b: 1 }]] });
  };
  var X1TP = function () {   // y = tan (πx/4) 와 직선 y = √3, 삼각형 OAB
    var f = function (x) { return Math.tan(X1PI * x / 4); }, q = Math.sqrt(3);
    return XPL({ x: [-1.3, 7.5], y: [-2.7, 3.5], h: 204, oR: 1, xt: [], yt: [], fill: [{ f: function (x) { return x <= 4 / 3 ? q * x / (4 / 3) : q; }, g: function (x) { return q * x / (16 / 3); }, a: 0, b: 16 / 3, c: 'a' }], fs: [{ f: f, a: -1.3, b: 1.9, c: 'b', w: 2.2 }, { f: f, a: 2.1, b: 5.9, c: 'b', w: 2.2 }, { f: f, a: 6.1, b: 7.5, c: 'b', w: 2.2 }],
      sg: [[-1.3, q, 7.5, q, 'g', 0, 1.7], [2, -2.7, 2, 3.5, 'y', 1, 1.1], [6, -2.7, 6, 3.5, 'y', 1, 1.1], [0, 0, 4 / 3, q, 'r', 0, 1.8], [0, 0, 16 / 3, q, 'r', 0, 1.8]], ps: [[4 / 3, q, '', 'n', 'r'], [16 / 3, q, '', 'n', 'r']],
      tx: [[4 / 3, q, 'A', { c: 'r', dx: -4, dy: -8, z: 13 }], [16 / 3, q, 'B', { c: 'r', dx: -6, dy: -8, z: 13 }], [7.4, q, 'y = √3', { c: 'g', a: 'e', dy: -7, z: 12 }], [3.33, q, 'a', { c: 'r', dy: 15, z: 13 }]] });
  };
  var X1PS = function () {   // 원점에 대하여 대칭인 두 곡선 y = 2^x, y = −2^{−x} 와 직선 y = 2x
    return XPL({ x: [-3.3, 3.3], y: [-5.6, 5.6], h: 236, xt: [], yt: [], fs: [{ f: X1P2, a: -3.3, b: 2.46, c: 'b', w: 2.2 }, { f: function (x) { return -Math.pow(2, -x); }, a: -2.46, b: 3.3, c: 'r', w: 2.2 }, { f: function (x) { return 2 * x; }, a: -2.75, b: 2.75, c: 'g', w: 1.7 }],
      ps: [[1, 2, '', 'n', 'b'], [2, 4, '', 'n', 'b'], [-1, -2, '', 'n', 'r'], [-2, -4, '', 'n', 'r']],
      tx: [[1, 2, 'A', { c: 'b', dx: 11, dy: 6, z: 13 }], [2, 4, 'B', { c: 'b', dx: 11, dy: 6, z: 13 }], [-1, -2, 'C', { c: 'r', dx: -11, dy: 2, z: 13 }], [-3.2, 1.1, 'y = 2^x', { c: 'b', a: 's', z: 12 }], [3.2, -1.05, 'y = −2^{−x}', { c: 'r', a: 'e', z: 12 }], [2.7, 5.1, 'y = 2x', { c: 'g', a: 'e', dx: -8, z: 12 }]] });
  };
    var X1CH = function (v) {   // 원 안의 삼각형. v = 0: 현과 원주각, 1: 네 점과 두 삼각형, 2: 원에 내접하는 사각형과 넓이의 비, 3: 원 밖의 점
    var R = 3, pt = function (d) { var t = d * X1PI / 180; return [R * Math.cos(t), R * Math.sin(t)]; };
    var seg = function (p, q, c, d, w) { return [p[0], p[1], q[0], q[1], c || 'k', d || 0, w || 2]; };
    var inb = function (V, p, q, t) { var a = Math.sqrt((p[0] - V[0]) * (p[0] - V[0]) + (p[1] - V[1]) * (p[1] - V[1])), b = Math.sqrt((q[0] - V[0]) * (q[0] - V[0]) + (q[1] - V[1]) * (q[1] - V[1])), x = (p[0] - V[0]) / a + (q[0] - V[0]) / b, y = (p[1] - V[1]) / a + (q[1] - V[1]) / b, n = Math.sqrt(x * x + y * y); return [V[0] + t * x / n, V[1] + t * y / n]; };
    var mid = function (p, q) { return [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]; };
    var A, B, C, D, A2, R0, tb, td, m, g, O = { x: [-4.6, 4.6], y: [-3.75, 3.85], eq: 1, ax: 0, circ: [[0, 0, R, 'y', 'n']] };
    if (v === 1) {
      A = pt(100); D = pt(10); B = pt(210); C = pt(270); m = inb(A, B, C, 1.95); g = inb(B, A, D, 1.3);
      O.sg = [seg(A, B), seg(A, C), seg(B, D), seg(B, C, 'r', 0, 2.4), seg(A, D, 'r', 0, 2.4)];
      O.tx = [[A[0], A[1], 'A', { dx: -4, dy: -7, z: 13 }], [B[0], B[1], 'B', { dx: -11, dy: 6, z: 13 }], [C[0], C[1], 'C', { dy: 17, z: 13 }], [D[0], D[1], 'D', { dx: 11, dy: 3, z: 13 }], [-1.3, -2.25, '3', { c: 'r', dx: 9, dy: -4, z: 13 }], [1.22, 1.74, '?', { c: 'r', dx: 9, dy: -5, z: 14, b: 1 }], [m[0], m[1], '30°', { dy: 4, z: 10.5 }], [g[0], g[1], '45°', { dy: 4, z: 10.5 }]];
      return XPL(O);
    }
    if (v === 2) {
      R0 = 3 * Math.sqrt(3 / 7); tb = 2 * Math.asin(1 / R0) * 180 / X1PI; td = 2 * Math.asin(1.5 / R0) * 180 / X1PI;
      A = pt(140); B = pt(140 + tb); C = pt(140 + tb + td); D = pt(140 + tb + 2 * td);
      O.sg = [seg(A, B), seg(B, C), seg(C, D), seg(D, A), seg(B, D, 'r', 1, 1.8)];
      m = mid(A, B); g = mid(A, D);
      O.tx = [[A[0], A[1], 'A', { dx: -9, dy: -5, z: 13 }], [B[0], B[1], 'B', { dx: -11, dy: 7, z: 13 }], [C[0], C[1], 'C', { dx: 5, dy: 17, z: 13 }], [D[0], D[1], 'D', { dx: 11, dy: -3, z: 13 }], [m[0], m[1], '2', { dx: 11, dy: 3, z: 13 }], [g[0], g[1], '3', { dy: 17, z: 13 }]];
      return XPL(O);
    }
    if (v === 3) {
      A = [-.57, 2.46]; B = [-3.35, -.86]; C = [.92, -1.61]; D = [3.7, .9];
      O.circ = [[-1, 0, 2.5, 'y', 'n']];
      O.sg = [seg(A, B), seg(B, C), seg(A, D, 'b'), seg(C, D, 'b'), seg(A, C, 'r', 0, 2.4)];
      O.tx = [[A[0], A[1], 'A', { dx: 2, dy: -8, z: 13 }], [B[0], B[1], 'B', { dx: -11, dy: 6, z: 13 }], [C[0], C[1], 'C', { dx: 2, dy: 18, z: 13 }], [D[0], D[1], 'D', { dx: 11, dy: 3, z: 13, c: 'b' }]];
      return XPL(O);
    }
    if (v > 40) {   // 막대: 점 A 를 호 위에서 옮긴다. 현 BC 를 보는 원주각은 그대로다
      A = pt(v); B = pt(210); C = pt(330); m = inb(A, B, C, 1.15);
      O.sg = [seg(A, B), seg(A, C), seg(B, C, 'r', 0, 2.4)];
      O.ps = [[A[0], A[1], '', 'n', 'k']];
      O.tx = [[A[0], A[1], 'A', { dx: Math.round(11 * Math.cos(v * X1PI / 180)), dy: Math.round(4 - 11 * Math.sin(v * X1PI / 180)), z: 13 }], [B[0], B[1], 'B', { dx: -11, dy: 6, z: 13 }], [C[0], C[1], 'C', { dx: 11, dy: 6, z: 13 }], [m[0], m[1], 'θ', { dy: 4, z: 11.5 }], [0, -1.5, '2R sin θ', { c: 'r', dy: 17, z: 12 }]];
      return XPL(O);
    }
    A = pt(105); A2 = pt(60); B = pt(210); C = pt(330); m = inb(A, B, C, 1.15); g = inb(A2, B, C, 1.15);
    O.sg = [seg(A, B), seg(A, C), seg(A2, B, 'g', 1, 1.6), seg(A2, C, 'g', 1, 1.6), seg(B, C, 'r', 0, 2.4)];
    O.tx = [[A[0], A[1], 'A', { dx: -4, dy: -7, z: 13 }], [A2[0], A2[1], 'A′', { dx: 9, dy: -5, z: 13, c: 'g' }], [B[0], B[1], 'B', { dx: -11, dy: 6, z: 13 }], [C[0], C[1], 'C', { dx: 11, dy: 6, z: 13 }], [m[0], m[1], 'θ', { dy: 4, z: 11.5 }], [g[0], g[1], 'θ', { dy: 4, z: 11.5, c: 'g' }], [0, -1.5, '2R sin θ', { c: 'r', dy: 17, z: 12 }]];
    return XPL(O);
  };
  var X1SG = function (v) {   // 부호가 바뀌는 등차수열. v = 0: a_n = 2(n − 6), 1: 접어 올린 점, 2: a_n = 13 − 2n
    var ps = [], sg = [], i, a;
    if (v === 2) {
      for (i = 1; i <= 12; i++) { a = 13 - 2 * i; ps.push([i, a, '', 'n', a > 0 ? 'b' : 'r']); }
      return XPL({ x: [-.6, 13.2], y: [-13.5, 13.5], h: 196, xl: 'n', xt: [1, 12], yt: [], sg: [[6.5, -12, 6.5, 12, 'g', 1, 1.2]], ps: ps, tx: [[1, 11, '11', { c: 'b', dx: 13, dy: 4, z: 12 }], [6, 1, '1', { c: 'b', dx: -9, dy: -6, z: 12 }], [7, -1, '−1', { c: 'r', dx: 15, dy: -13, z: 12 }], [5.3, 9, '합 36', { c: 'b', z: 11.5 }], [8.3, -9, '합 −36', { c: 'r', z: 11.5 }]] });
    }
    for (i = 1; i <= 11; i++) { a = 2 * (i - 6); ps.push([i, a, '', 'n', a > 0 ? 'b' : a < 0 ? 'r' : 'k']); }
    if (v === 1) {
      for (i = 1; i <= 5; i++) { a = 2 * (6 - i); ps.push([i, a, '', 'n', 'g']); sg.push([i, -a, i, a, 'g', 1, 1]); }
      return XPL({ x: [-.6, 12.2], y: [-12.5, 13.5], h: 196, xl: 'n', xt: [1, 11], yt: [], sg: sg, ps: ps, tx: [[3.6, 11.3, '부호를 바꾼 점', { c: 'g', a: 's', z: 11.5 }], [11, 10, '10', { c: 'b', dx: -13, dy: 4, z: 12 }], [1, -10, '−10', { c: 'r', dx: 17, dy: 12, z: 12 }]] });
    }
    return XPL({ x: [-.6, 12.2], y: [-12.5, 12.5], h: 196, xl: 'n', xt: [1, 11], yt: [], sg: [[4, 0, 4, -4, 'y', 1, 1.4], [8, 0, 8, 4, 'y', 1, 1.4]], ps: ps, tx: [[4, -4, 'a_4', { c: 'r', dx: -14, dy: 0, z: 12 }], [8, 4, 'a_8', { c: 'b', dx: 14, dy: 11, z: 12 }], [6, 0, 'a_6 = 0', { a: 'e', dx: -7, dy: -9, z: 12 }]] });
  };
  var X1LT = function (v) {   // 좌표가 모두 정수인 점. 0: y = 2^x, y축, y = 8 로 둘러싸인 영역의 점 21개, 1: 직선 y = −x + 10 위의 점(선분 AB)
    var E2 = function (x) { return Math.pow(2, x); }, ps = [], x, y;
    if (v === 1) {
      var p = XROOT(function (t) { return Math.pow(2, t) + t - 10; }, 2, 3)[0];
      for (x = 3; x <= 7; x++) ps.push([x, 10 - x, '', 'n', 'b']);
      ps.push([p, 10 - p, '', 'n', 'k', 1], [10 - p, p, '', 'n', 'k', 1]);
      return XPL({ x: [-1, 11.4], y: [-1.4, 11], eq: 1, xt: [], yt: [], fs: [{ f: X1LN(1, 0), c: 'y', d: 1, w: 1.2 }, { f: E2, a: -1, b: 3.44, c: 'k', w: 2 }, { f: X1L2, a: .4, b: 11.4, c: 'k', w: 2 }, { f: X1LN(-1, 10), a: -.6, b: 10.6, c: 'k', w: 1.5 }], ps: ps,
        tx: [[p, 10 - p, 'A', { a: 'e', dx: -8, dy: 2, z: 12.5 }], [10 - p, p, 'B', { dy: 18, z: 12.5 }], [3.5, 10.4, 'y = 2^x', { a: 's', z: 11.5 }], [11.3, 2.7, 'y = log_2 x', { a: 'e', z: 11.5 }], [5, 5, '정수인 점 5개', { c: 'b', a: 's', dx: 12, dy: -6, z: 11.5 }]] });
    }
    for (x = 0; x <= 3; x++) for (y = E2(x); y <= 8; y++) ps.push([x, y, '', 'n', 'b']);
    return XPL({ x: [-1.2, 5], y: [-1, 9.8], h: 236, xt: [1, 2, 3], yt: [], fs: [{ f: E2, a: -1.2, b: 3.22, c: 'k', w: 2 }], sg: [[0, 8, 4.3, 8, 'k', 0, 1.5]], ps: ps,
      tx: [[4.35, 8, 'y = 8', { a: 's', dy: 4, z: 11.5 }], [3.3, 9.4, 'y = 2^x', { a: 's', z: 11.5 }], [0, 0, '8개', { c: 'b', dx: 0, dy: 30, z: 11 }], [1, 0, '7개', { c: 'b', dy: 30, z: 11 }], [2, 0, '5개', { c: 'b', dy: 30, z: 11 }], [3, 0, '1개', { c: 'b', dy: 30, z: 11 }]] });
  };
  var X1ON = function (v) {   // 곡선 위의 점을 한 문자로. 0: y = 2^x, y = 4^x 과 x = t(점 A, B, C), 1: y = a^x, y = a^{−x}(점 A, B, C 와 선분 BC 의 중점), 2: 원점을 지나는 직선과 로그 곡선(A 가 OB 의 중점), 3: y = 2^x 을 원점에서 2배로 늘인 곡선
    var E = function (a, m) { return function (x) { return Math.pow(a, m * x); }; };
    if (v === 1) return XPL({ x: [-2.3, 2.5], y: [-.7, 4.7], h: 214, xt: [], yt: [], fs: [{ f: E(3, 1), a: -2.3, b: 1.39, c: 'b', w: 2.2 }, { f: E(3, -1), a: -1.39, b: 2.5, c: 'g', w: 2.2 }],
      sg: [[-1, 3, 1, 3, 'k', 0, 1.5], [-1, 3, 1, 1 / 3, 'k', 0, 1.5], [1, 0, 1, 3, 'y', 1, 1.1], [-1, 0, -1, 3, 'y', 1, 1.1]], ps: [[1, 3, '', 'n', 'b'], [-1, 3, '', 'n', 'g'], [1, 1 / 3, '', 'n', 'g'], [0, 5 / 3, '', 'n', 'r']],
      tx: [[1, 3, 'A', { a: 's', dx: 8, dy: 4, z: 12.5 }], [-1, 3, 'B', { a: 'e', dx: -8, dy: 4, z: 12.5 }], [1, 1 / 3, 'C', { a: 's', dx: 7, dy: -5, z: 12.5 }], [0, 5 / 3, '중점', { c: 'r', a: 's', dx: 8, dy: -4, z: 11.5 }], [1, 0, 't', { dy: 15, z: 12 }], [-1, 0, '−t', { dy: 15, z: 12 }], [1.45, 4.5, 'y = a^x', { c: 'b', a: 's', z: 11.5 }], [-1.45, 4.5, 'y = a^{−x}', { c: 'g', a: 'e', z: 11.5 }]] });
    if (v === 2) return XPL({ x: [-.8, 6.2], y: [-2.6, 5.6], h: 214, xt: [], yt: [], fs: [{ f: function (x) { return 2 * Math.log(x) / Math.LN2; }, a: .42, b: 6.2, c: 'b', w: 2.2 }, { f: X1LN(1, 0), a: -.6, b: 5.3, c: 'k', w: 1.5 }],
      sg: [[2, 0, 2, 2, 'y', 1, 1.1], [4, 0, 4, 4, 'y', 1, 1.1]], ps: [[2, 2, '', 'n', 'b'], [4, 4, '', 'n', 'b']],
      tx: [[2, 2, 'A', { a: 'e', dx: -8, dy: -2, z: 12.5 }], [4, 4, 'B', { a: 'e', dx: -8, dy: -2, z: 12.5 }], [2, 0, 'α', { dy: 15, z: 12.5 }], [4, 0, '2α', { dy: 15, z: 12.5 }], [6.1, 3.5, 'y = log_a x', { c: 'b', a: 'e', z: 11.5 }]] });
    if (v === 3) return XPL({ x: [-1.2, 5.6], y: [-1, 10.4], h: 236, xt: [1, 2, 4], yt: [], fs: [{ f: E(2, 1), a: -1.2, b: 3.36, c: 'b', w: 2.2 }, { f: function (x) { return Math.pow(2, x / 2 + 1); }, a: -1.2, b: 4.74, c: 'g', w: 2.2 }, { f: X1LN(2, 0), a: -.4, b: 5.1, c: 'k', w: 1.5 }],
      ps: [[1, 2, '', 'n', 'b'], [2, 4, '', 'n', 'k'], [4, 8, '', 'n', 'g']],
      tx: [[1, 2, '(1, 2)', { a: 's', dx: 8, dy: 6, z: 11.5 }], [2, 4, '(2, 4)', { a: 's', dx: 9, dy: 7, z: 11.5 }], [4, 8, '(4, 8)', { a: 's', dx: 9, dy: 8, z: 11.5 }], [3.2, 10, 'y = 2^x', { c: 'b', a: 'e', dx: -4, z: 11.5 }], [5.5, 9.2, 'y = 2x', { a: 'e', dy: -16, z: 11.5 }], [5.55, 6.2, '늘인 곡선', { c: 'g', a: 'e', z: 11.5 }]] });
    return XPL({ x: [-1.6, 3.4], y: [-1.5, 6.2], h: 226, xt: [], yt: [], fs: [{ f: E(2, 1), a: -1.6, b: 2.62, c: 'b', w: 2.2 }, { f: E(4, 1), a: -1.6, b: 1.31, c: 'g', w: 2.2 }, { f: X1LN(2, 0), a: -.55, b: 2.9, c: 'k', w: 1.4 }],
      sg: [[1, 0, 1, 4, 'y', 1, 1.1], [1, 4, 2, 4, 'k', 0, 1.5], [2, 0, 2, 4, 'y', 1, 1.1]], ps: [[1, 2, '', 'n', 'b'], [1, 4, '', 'n', 'g'], [2, 4, '', 'n', 'b']],
      tx: [[1, 2, 'A', { a: 's', dx: 9, dy: 8, z: 12.5 }], [1, 4, 'B', { a: 'e', dx: -8, dy: 0, z: 12.5 }], [2, 4, 'C', { a: 's', dx: 8, dy: 8, z: 12.5 }], [1, 0, 't', { dy: 15, z: 12.5 }], [2, 0, '2t', { dy: 15, z: 12.5 }], [2.7, 5.9, 'y = 2^x', { c: 'b', a: 's', dx: 2, z: 11.5 }], [1.25, 5.9, 'y = 4^x', { c: 'g', a: 'e', dx: -8, z: 11.5 }]] });
  };
  /* ── 2027-01-01 21:30 민우: "심화파트에 지수함수와 로그함수를 점근선으로 해석하고 활용하는 것에 대한 내용도 추가해." → 주제 asym 의 그림 ── */
  var X1AS = function (v) {   // 0: y = 2^(x−1) + 1 을 점근선 y = 1 에서 잰 높이, 1: y = |a^x − b| 와 가로선, 2: 두 점근선 x = −1, x = 9 사이의 로그 곡선, 3: x ≤ k 에서 y = 2^(x−1) + 3 의 값
    if (v === 5) return XPL({ x: [-4.6, 4.3], y: [-3.2, 5.5], h: 214, xt: [1, 3], yt: [], fs: [{ f: function (x) { return 4 - Math.pow(2, x - 1); }, a: -4.6, b: 3.78, c: 'b', w: 2.3 }],
      sg: [[-4.6, 4, 4.3, 4, 'y', 1, 1.3], [1, 4, 1, 3, 'r', 0, 2.6], [1, 0, 1, 3, 'y', 1, 1]], ps: [[1, 3, '', 'n', 'r'], [3, 0, '', 'n', 'b']],
      tx: [[-4.5, 4, 'y = 4', { a: 's', dy: -6, z: 12 }], [1, 3.5, '1', { c: 'r', a: 's', dx: 7, dy: 4, z: 12 }], [1, 3, '(1, 3)', { c: 'r', a: 'e', dx: -8, dy: 15, z: 11.5 }], [-1.6, -2.2, 'y = −2^{x−1} + 4', { c: 'b', z: 12 }]] });
    if (v === 6) return XPL({ x: [-5.4, 2], y: [-5.3, 3.5], h: 220, xt: [], yt: [], fs: [{ f: function (x) { return 2 - Math.pow(2, x + 2); }, a: -5.4, b: -1, c: 'r', w: 2.6 }, { f: function (x) { return 2 - Math.pow(2, x + 2); }, a: -1, b: .85, c: 'b', w: 2.3 }],
      sg: [[-5.4, 2, 2, 2, 'y', 1, 1.3]], ps: [[0, -2, '', 'n', 'b'], [-1, 0, '', 'n', 'k']],
      tx: [[-5.3, 2, 'y = k', { a: 's', dy: -6, z: 12 }], [0, -2, 'k − 4', { a: 's', dx: 8, dy: 4, z: 12 }], [-3.9, .75, '제2사분면', { c: 'r', z: 11.5 }], [1.1, 2.7, 'k = 2 일 때', { z: 11 }]] });
    if (v === 7) return XPL({ x: [-1.6, 8.6], y: [-1.6, 8.6], h: 262, xt: [], yt: [5], fs: [{ f: function (x) { return x; }, c: 'y', d: 1, w: 1.1 }, { f: function (x) { return Math.pow(2, x - 2) + 3; }, a: -1.6, b: 4.45, c: 'b', w: 2.3 }, { f: function (x) { return x > 3.001 ? Math.log(x - 3) / Math.LN2 + 2 : NaN; }, a: 3.085, b: 8.6, c: 'g', w: 2.3 }],
      sg: [[-1.6, 3, 8.6, 3, 'b', 1, 1.2], [3, -1.6, 3, 8.6, 'g', 1, 1.2], [0, 5, 3, 5, 'y', 1, 1]], ps: [[3, 5, '', 'n', 'r']],
      tx: [[-1.5, 3, 'y = 3', { c: 'b', a: 's', dy: 15, z: 11.5 }], [3, 8.2, 'x = 3', { c: 'g', a: 'e', dx: -6, z: 11.5 }], [4.5, 8.1, 'y = f(x)', { c: 'b', a: 's', dx: 5, z: 12 }], [8.5, 4.5, 'y = g(x)', { c: 'g', a: 'e', dy: 27, z: 12 }], [7.5, 7.5, 'y = x', { a: 's', dx: 7, dy: 12, z: 11 }]] });
    if (v === 8) return XPL({ x: [-4.8, 8.6], y: [-1.1, 9.4], h: 226, xt: [2], yt: [1, 5, 8], fs: [{ f: function (x) { return Math.pow(2, x) + 1; }, a: -4.8, b: 2, c: 'b', w: 2.3 }, { f: function (x) { return Math.pow(2, 5 - x); }, a: 2, b: 8.6, c: 'g', w: 2.3 }],
      sg: [[-4.8, 1, 8.6, 1, 'y', 1, 1.2], [2, 0, 2, 8, 'y', 1, 1.1], [0, 5, 2, 5, 'y', 1, 1], [0, 8, 2, 8, 'y', 1, 1]], ps: [[2, 5, '', 'n', 'b'], [2, 8, '', 'n', 'g', 1]],
      tx: [[-4.7, 1, 'y = 1', { a: 's', dy: -6, z: 11.5 }], [-2.3, 2.7, 'x ≤ 2 인 부분', { c: 'b', z: 11.5 }], [5.6, 3.3, 'x > 2 인 부분', { c: 'g', z: 11.5 }]] });
    if (v === 9) { var x9 = 2 + Math.log(3) / Math.LN2; return XPL({ x: [-9.2, 5.3], y: [6.5, 12.9], h: 236, ax: 0, noO: 1, fs: [{ f: function (x) { return Math.pow(2, x + 4) + 8; }, a: -9.2, b: -4, c: 'b', w: 2.3 }, { f: function (x) { return 12 - Math.pow(2, x - 2); }, a: -4, b: 4.32, c: 'g', w: 2.3 }],
      sg: [[-9.2, 8, 5.3, 8, 'y', 1, 1.2], [-9.2, 12, 5.3, 12, 'y', 1, 1.2], [-9.2, 9, x9, 9, 'r', 1, 1.1], [-9.2, 10, 3, 10, 'r', 1, 1.1], [-9.2, 11, 2, 11, 'r', 1, 1.1], [2, 6.9, 2, 11, 'y', 1, 1], [3, 6.9, 3, 10, 'y', 1, 1], [4, 6.9, 4, 8, 'y', 1, 1], [-4, 6.9, -4, 12, 'y', 1, 1]],
      ps: [[-4, 9, '', 'n', 'b'], [-4, 12 - 1 / 64, '', 'n', 'g', 1], [2, 11, '', 'n', 'r'], [3, 10, '', 'n', 'r'], [x9, 9, '', 'n', 'r'], [4, 8, '', 'n', 'r']],
      tx: [[-9.1, 8, '8', { a: 's', dy: 14, z: 12 }], [-9.1, 9, '9', { a: 's', dy: -5, z: 12 }], [-9.1, 10, '10', { a: 's', dy: -5, z: 12 }], [-9.1, 11, '11', { a: 's', dy: -5, z: 12 }], [-9.1, 12, '12', { a: 's', dy: -5, z: 12 }], [-4, 6.9, '−4', { dy: 13, z: 12 }], [2, 6.9, '2', { dy: 13, z: 12 }], [3, 6.9, '3', { dy: 13, z: 12 }], [4, 6.9, '4', { dy: 13, z: 12 }]] }); }
    if (v === 10) { var f10 = function (x) { return Math.pow(.5, x) + 3; }; return XPL({ x: [-3.3, 5.2], y: [-.9, 9.6], h: 220, xt: [1], yt: [], fs: [{ f: f10, a: -2.66, b: 1, c: 'b', w: 2.4 }, { f: f10, a: 1, b: 5.2, c: 'b', d: 1, w: 1.3 }],
      sg: [[-3.3, 3, 5.2, 3, 'y', 1, 1.3], [1, 0, 1, 3.5, 'y', 1, 1.1]], ps: [[1, 3.5, '', 'n', 'r']],
      tx: [[5.1, 3, 'y = 3', { a: 'e', dy: 15, z: 12 }], [1, 3.5, '7/2', { c: 'r', a: 's', dx: 8, dy: -9, z: 12 }], [.35, 7.6, 'x ≤ 1 인 부분', { c: 'b', a: 's', z: 11.5 }]] }); }
    if (v === 11) { var f11 = function (t) { return 4 * t - t * t; }; return XPL({ x: [-1.3, 5.3], y: [-2.8, 5.3], h: 210, xl: 't', xt: [2, 4], yt: [4], noO: 1, fs: [{ f: f11, a: 0, b: 4.55, c: 'b', w: 2.3 }],
      sg: [[-1.3, 3, 5.3, 3, 'r', 0, 1.4], [0, 4, 2, 4, 'y', 1, 1.1], [2, 0, 2, 4, 'y', 1, 1.1]], ps: [[0, 0, '', 'n', 'b', 1], [2, 4, '', 'n', 'b'], [1, 3, '', 'n', 'r'], [3, 3, '', 'n', 'r']],
      tx: [[5.2, 3, 'y = k', { c: 'r', a: 'e', dy: -6, z: 12 }], [3.2, -1.9, 'y = −t^2 + 4t', { c: 'b', a: 'e', dx: -8, z: 12 }]] }); }
    if (v === 1) return XPL({ x: [-4.2, 3.6], y: [-.8, 4.5], h: 208, xt: [], yt: [], fs: [{ f: function (x) { return Math.abs(Math.pow(2, x) - 2); }, a: -4.2, b: 2.68, c: 'b', w: 2.3 }],
      sg: [[-4.2, 2, 3.6, 2, 'y', 1, 1.3], [-4.2, 3, 3.6, 3, 'r', 0, 1.3], [-4.2, 1, 3.6, 1, 'g', 0, 1.3]], ps: [[0, 1, '', 'n', 'g'], [Math.log(3) / Math.LN2, 1, '', 'n', 'g'], [Math.log(5) / Math.LN2, 3, '', 'n', 'r'], [2, 2, '', 'n', 'k']],
      tx: [[-4.1, 2, 'y = b', { a: 's', dy: -6, z: 12 }], [-4.1, 3, '한 점', { c: 'r', a: 's', dy: -6, z: 11.5 }], [-4.1, 1, '두 점', { c: 'g', a: 's', dy: -6, z: 11.5 }], [3.55, 2, '한 점', { a: 'e', dy: 15, z: 11.5 }], [2.0, 4.25, 'y = |a^x − b|', { c: 'b', a: 'e', z: 12 }]] });
    if (v === 2) return XPL({ x: [-2.6, 10.6], y: [-2.3, 3.3], h: 196, xt: [], yt: [], oR: 1, fs: [{ f: function (x) { return x > -.995 ? Math.log(x + 1) / Math.log(3) : NaN; }, a: -.93, b: 8.95, c: 'b', w: 2.2 }, { f: function (x) { return x < 8.995 ? Math.log(9 - x) / Math.log(3) : NaN; }, a: -.95, b: 8.93, c: 'g', w: 2.2 }],
      sg: [[-1, -2.3, -1, 3.3, 'y', 1, 1.2], [9, -2.3, 9, 3.3, 'y', 1, 1.2], [-2.6, 1, 10.6, 1, 'k', 0, 1.2], [-1, 1, 2, 1, 'r', 0, 3], [6, 1, 9, 1, 'r', 0, 3]], ps: [[2, 1, '', 'n', 'b'], [6, 1, '', 'n', 'g']],
      tx: [[2, 1, 'A', { c: 'b', a: 's', dx: 4, dy: 17, z: 12.5 }], [6, 1, 'B', { c: 'g', a: 'e', dx: -4, dy: 17, z: 12.5 }], [.5, 1, '3^k', { c: 'r', dy: -7, z: 12 }], [7.5, 1, '3^k', { c: 'r', dy: -7, z: 12 }], [-1, -2.3, 'x = −1', { a: 'e', dx: -5, dy: -6, z: 11 }], [9, -2.3, 'x = 9', { a: 's', dx: 5, dy: -6, z: 11 }], [10.5, 1, 'y = k', { a: 'e', dy: -6, z: 11.5 }], [4, -1.5, 'y = log_3 (x + 1)', { c: 'b', z: 11 }], [4, -2.05, 'y = log_3 (9 − x)', { c: 'g', z: 11 }]] });
    if (v === 3 || v === 4) { var xb = 1 + Math.log(5) / Math.LN2, o3 = XPL({ x: [-3.6, 4.6], y: [-1, 9.2], h: 236, xt: [], yt: [], fs: [{ f: X1E(2, 1, 3), a: -3.6, b: 3.6, c: 'b', w: 2.3 }],
      sg: [[-3.6, 3, 4.6, 3, 'y', 1, 1.3], [0, 7, 3, 7, 'g', 1, 1.1], [0, 8, xb, 8, 'g', 1, 1.1], [3, 0, 3, 7, 'g', 1, 1.1], [xb, 0, xb, 8, 'g', 1, 1.1]], ps: [[1, 4, '', 'n', 'r'], [2, 5, '', 'n', 'r'], [1 + Math.log(3) / Math.LN2, 6, '', 'n', 'r'], [3, 7, '', 'n', 'r']],
      tx: [[-3.5, 3, 'y = 3', { a: 's', dy: -6, z: 12 }], [0, 7, '7', { a: 'e', dx: -6, dy: 4, z: 12 }], [0, 8, '8', { a: 'e', dx: -6, dy: 4, z: 12 }], [3, 0, 'α', { dy: 15, dx: -3, z: 12.5 }], [xb, 0, 'β', { dy: 15, dx: 5, z: 12.5 }], [1, 4, '4', { c: 'r', a: 'e', dx: -7, dy: -2, z: 12 }], [2, 5, '5', { c: 'r', a: 'e', dx: -7, dy: -2, z: 12 }], [1 + Math.log(3) / Math.LN2, 6, '6', { c: 'r', a: 'e', dx: -7, dy: -2, z: 12 }], [2.7, 8.6, 'y = f(x)', { c: 'b', a: 'e', z: 12 }]] }); if (v === 3) return o3;
      return XPL({ x: [-3.6, 4.6], y: [-1, 9.2], h: 236, xt: [], yt: [], fs: [{ f: X1E(2, 1, 3), a: -3.6, b: 3, c: 'b', w: 2.3 }, { f: X1E(2, 1, 3), a: 3, b: 3.6, c: 'b', d: 1, w: 1.3 }],
        sg: [[-3.6, 3, 4.6, 3, 'y', 1, 1.3], [0, 7, 3, 7, 'g', 1, 1.1], [3, 0, 3, 7, 'g', 1, 1.1]], ps: [[1, 4, '', 'n', 'r'], [2, 5, '', 'n', 'r'], [1 + Math.log(3) / Math.LN2, 6, '', 'n', 'r'], [3, 7, '', 'n', 'r']],
        tx: [[-3.5, 3, 'y = 3', { a: 's', dy: -6, z: 12 }], [0, 7, '7', { a: 'e', dx: -6, dy: 4, z: 12 }], [3, 0, '3', { dy: 15, z: 12.5 }], [1, 4, '4', { c: 'r', a: 'e', dx: -7, dy: -2, z: 12 }], [2, 5, '5', { c: 'r', a: 'e', dx: -7, dy: -2, z: 12 }], [1 + Math.log(3) / Math.LN2, 6, '6', { c: 'r', a: 'e', dx: -7, dy: -2, z: 12 }], [2.7, 8.6, 'y = f(x)', { c: 'b', a: 'e', z: 12 }]] }); }
    return XPL({ x: [-3.4, 4.3], y: [-.9, 6], h: 214, xt: [], yt: [], fs: [{ f: X1E(2, 1, 1), a: -3.4, b: 3.3, c: 'b', w: 2.3 }],
      sg: [[-3.4, 1, 4.3, 1, 'y', 1, 1.3], [0, 1, 0, 1.5, 'r', 0, 2.6], [1, 1, 1, 2, 'r', 0, 2.6], [2, 1, 2, 3, 'r', 0, 2.6], [3, 1, 3, 5, 'r', 0, 2.6]], ps: [[0, 1.5, '', 'n', 'b'], [1, 2, '', 'n', 'b'], [2, 3, '', 'n', 'b'], [3, 5, '', 'n', 'b']],
      tx: [[-3.3, 1, 'y = 1', { a: 's', dy: -6, z: 12 }], [0, 1.25, '1/2', { c: 'r', a: 's', dx: 6, dy: 4, z: 11.5 }], [1, 1.5, '1', { c: 'r', a: 's', dx: 7, dy: 4, z: 12 }], [2, 2, '2', { c: 'r', a: 's', dx: 7, dy: 4, z: 12 }], [3, 3, '4', { c: 'r', a: 's', dx: 7, dy: 4, z: 12 }], [2.9, 5.6, 'y = 2^{x−1} + 1', { c: 'b', a: 'e', z: 12 }]] });
  };
  var X1TG = function (v) {   // 삼각함수의 그래프의 길이. v = 0: y = 2 sin (π/6)x 와 y = 1, 1: y = 4 sin (π/6)x 와 y = k, 2: 삼각형 OAB, 3: y = tan (π/4)x 와 y = 1
    var P = X1PI, k3 = 2 * Math.sqrt(3), tn = function (x) { return Math.tan(P * x / 4); };
    if (v === 3) return XPL({ x: [-2.5, 7.9], y: [-3.3, 3.5], h: 190, xt: [1, 5], yt: [], fs: [{ f: tn, a: -1.56, b: 1.56, c: 'b', w: 2.2 }, { f: tn, a: 2.44, b: 5.56, c: 'b', w: 2.2 }, { f: tn, a: 6.44, b: 7.6, c: 'b', w: 2.2 }], sg: [[-2.3, 1, 7.6, 1, 'r', 0, 1.4], [2, -3.2, 2, 3.4, 'y', 1, 1.2], [6, -3.2, 6, 3.4, 'y', 1, 1.2], [-2, -3.2, -2, 3.4, 'y', 1, 1.2]], ps: [[1, 1, '', 'n', 'r'], [5, 1, '', 'n', 'r']], tx: [[3, 1, '4', { c: 'r', dy: -7, z: 13, b: 1 }], [7.6, 1, 'y = 1', { c: 'r', a: 'e', dy: 15, z: 11 }]] });
    if (v === 2) return XPL({ x: [-.8, 7.4], y: [-.8, 3.9], h: 186, xt: [], yt: [], fs: [{ f: function (x) { return 3 * Math.sin(x / 2); }, a: 0, b: 2 * P, c: 'b', w: 2.2 }], sg: [[0, 1.5, 6.9, 1.5, 'r', 1, 1.2], [0, 0, P / 3, 1.5, 'g', 0, 1.6], [0, 0, 5 * P / 3, 1.5, 'g', 0, 1.6], [P / 3, 1.5, 5 * P / 3, 1.5, 'g', 0, 2]], ps: [[P / 3, 1.5, '', 'n', 'r'], [5 * P / 3, 1.5, '', 'n', 'r']], tx: [[P / 3, 1.5, 'A', { c: 'r', a: 'e', dx: -6, dy: -5, z: 12.5 }], [5 * P / 3, 1.5, 'B', { c: 'r', a: 's', dx: 6, dy: -5, z: 12.5 }], [P, 3, 'y = 3 sin bx', { c: 'b', dy: -8, z: 11 }]] });
    if (v === 1) return XPL({ x: [-.8, 7.6], y: [-.9, 5.2], h: 196, xt: [2, 3, 4, 6], yt: [], fs: [{ f: function (x) { return 4 * Math.sin(P * x / 6); }, a: 0, b: 6, c: 'b', w: 2.2 }], sg: [[0, k3, 6.6, k3, 'r', 0, 1.4], [3, 0, 3, 4, 'y', 1, 1.2], [2, 0, 2, k3, 'g', 1, 1], [4, 0, 4, k3, 'g', 1, 1]], ps: [[2, k3, '', 'n', 'r'], [4, k3, '', 'n', 'r']], tx: [[2, k3, 'A', { c: 'r', a: 'e', dx: -6, dy: -4, z: 12.5 }], [4, k3, 'B', { c: 'r', a: 's', dx: 6, dy: -4, z: 12.5 }], [6.6, k3, 'y = k', { c: 'r', a: 's', dx: 4, dy: 4, z: 11 }], [3, k3, '2', { c: 'r', dx: 9, dy: 14, z: 12.5, b: 1 }]] });
    return XPL({ x: [-1, 13.4], y: [-2.7, 2.9], h: 178, xt: [1, 3, 5], yt: [], fs: [{ f: function (x) { return 2 * Math.sin(P * x / 6); }, a: 0, b: 12, c: 'b', w: 2.2 }], sg: [[0, 1, 12.6, 1, 'r', 0, 1.4], [3, 0, 3, 2, 'y', 1, 1.2], [1, 0, 1, 1, 'g', 1, 1], [5, 0, 5, 1, 'g', 1, 1]], ps: [[1, 1, '', 'n', 'r'], [5, 1, '', 'n', 'r']], tx: [[1, 1, 'A', { c: 'r', a: 'e', dx: -6, dy: -4, z: 12.5 }], [5, 1, 'B', { c: 'r', a: 's', dx: 6, dy: -4, z: 12.5 }], [12.6, 1, 'y = 1', { c: 'r', a: 'e', dy: -6, z: 11 }], [12, 0, '12', { a: 'e', dx: -5, dy: -6, z: 11 }], [6, 0, '6', { a: 's', dx: 5, dy: -6, z: 11 }]] });
  };
  var X1NR = function () {   // (n − 2)(n − 7) 의 부호와 n 의 홀짝. 빨간 점이 음의 실수인 n제곱근이 있는 n
    var g = function (n) { return (n - 2) * (n - 7); };
    return XPL({ x: [.2, 11.4], y: [-15, 27], h: 204, xl: 'n', yl: ' ', xt: [2, 7], yt: [], fs: [{ f: g, a: 1.5, b: 10.2, c: 'k', d: 1, w: 1.2 }], ps: [[3, -4, '', 'n', 'r'], [5, -6, '', 'n', 'r'], [4, -6, '', 'n', 'k', 1], [6, -4, '', 'n', 'k', 1], [8, 6, '', 'n', 'r'], [10, 24, '', 'n', 'r'], [9, 14, '', 'n', 'k', 1]], tx: [[3, -4, '3', { c: 'r', dy: 16, z: 12.5 }], [5, -6, '5', { c: 'r', dy: 16, z: 12.5 }], [8, 6, '8', { c: 'r', a: 'e', dx: -8, dy: 2, z: 12.5 }], [10, 24, '10', { c: 'r', a: 'e', dx: -8, dy: 2, z: 12.5 }], [4.5, -12, '음수', { z: 11.5 }], [7.6, 17, '양수', { a: 'e', z: 11.5 }]] });
  };
  var X1TREE = function () {
    var N = { a: [5.4, 2, '2'], b: [3.9, 2, '4'], c: [2.4, 3.1, '8'], d: [2.4, .9, '1'], e: [.9, 3.8, '16'], f: [.9, 2.5, '5'], g: [.9, .9, '2'] }, E = [['b', 'a', '÷2'], ['c', 'b', '÷2'], ['d', 'b', '+3'], ['e', 'c', '÷2'], ['f', 'c', '+3'], ['g', 'd', '÷2']], sg = [], tx = [], k;
    E.forEach(function (e) { var p = N[e[0]], q = N[e[1]]; sg.push([p[0] + .3, p[1] + (q[1] - p[1]) * .2, q[0] - .3, q[1] - (q[1] - p[1]) * .2, e[2] === '+3' ? 'g' : 'b', 0, 1.5]); tx.push([(p[0] + q[0]) / 2, (p[1] + q[1]) / 2, e[2], { c: e[2] === '+3' ? 'g' : 'b', dy: e[0] === 'd' || e[0] === 'f' ? 15 : -6, z: 11 }]); });
    for (k in N) tx.push([N[k][0], N[k][1], N[k][2], { z: 15, b: 1, dy: 5, c: k === 'a' ? 'r' : 'k' }]);
    [['a_1', .9], ['a_2', 2.4], ['a_3', 3.9], ['a_4', 5.4]].forEach(function (h) { tx.push([h[1], 4.75, h[0], { z: 12, c: 'y' }]); });
    return XPL({ x: [0, 6.2], y: [.2, 5.2], h: 186, ax: 0, sg: sg, tx: tx });
  };
  var X1REC = XCS([[fr(XAN, '2'), '(' + XAN + ' 이 짝수)'], [XAN + ' + 3', '(' + XAN + ' 이 홀수)']]);
  /* 2027-01-01 저녁: 실전 고난도(2022~2027학년도 최고난도 기출 분석) — 둘 중 하나를 고르는 수열 */
  var X1N1 = XSB('a', 'n+1'), X1BR = '(' + X1N1 + ' − ' + XAN + ' − 3)(' + X1N1 + ' − 2' + XAN + ') = 0', X1AB = '|' + X1N1 + '| = 2|' + XAN + '|';
  L.add('X1', [
    { id: 'lg', n: '지수에 있는 문자는 로그로 꺼낸다', s: '밑이 이어지면 곱이 줄어든다', ty: [], chk: [],
      gist: { box: [NB(pw('a', 'x') + ' = b') + ' 이면 ' + NB('x = ' + XLG('a', 'b')), NB(XLG('a', 'b') + ' × ' + XLG('b', 'c') + ' = ' + XLG('a', 'c')), NB(XLG('a', 'b') + ' = ' + fr('1', XLG('b', 'a')))], t: ['지수로 쓰인 조건은 로그로 읽고, 로그의 밑을 맞추어 줄인다.'] },
      cards: [
        { k: 'hook', h: '조건이 지수로 주어지면',
          t0: ['조건 ' + NB(pw('2', 'a') + ' = 3') + ' 은 a 의 값을 말해 준다. ' + NB('a = ' + XLG('2', '3')) + ' 이다. 지수에 있는 문자는 로그로 꺼낼 수 있다. 그림에서 a 는 곡선 ' + NB('y = ' + pw('2', 'x')) + ' 과 직선 y = 3 이 만나는 점 P 의 x좌표다. 막대로 3 을 다른 수로 바꿔 본다.'],
          f: X1U6.lg, ctl: { k: 'slide', min: 2, max: 8, step: 1, v: 3, name: '직선 y = b 의 b', lab: function (v) { return 'b = ' + v; } }, cap: X1U6.lgc,
          t: ['꺼낸 뒤에는 로그끼리 곱하거나 더한다. 그때 쓰는 것이 밑의 변환이다.', '지수법칙으로 바로 갈 수 있는 문제도 있다. 두 길을 모두 알아 둔다.'] },
        { k: 'rule', h: '밑이 이어지면 곱이 줄어든다',
          box: [NB(XLG('a', 'b') + ' × ' + XLG('b', 'c') + ' = ' + XLG('a', 'c')), NB(XLG('a', 'b') + ' = ' + fr('1', XLG('b', 'a')))],
          rows: [[XLG('2', '3') + ' × ' + XLG('3', '8'), XLG('2', '8') + ' = 3'], [XLG('3', '5') + ' × ' + XLG('5', '9'), XLG('3', '9') + ' = 2'], [fr('1', XLG('3', '15')), XLG('15', '3')]], rh: ['식', '줄인 결과'],
          t: ['까닭은 밑의 변환이다. 두 로그를 같은 밑 2 의 로그로 고치면 ' + NB(XLG('2', '3') + ' × ' + fr(XLG('2', '8'), XLG('2', '3'))) + ' 에서 ' + XLG('2', '3') + ' 이 지워진다.', '앞 로그의 진수와 뒤 로그의 밑이 같을 때 이어 붙일 수 있다. 역수를 취하면 밑과 진수가 자리를 바꾼다.'] },
        { k: 'walk', h: '꺼내서 곱한다', q: '두 실수 a, b 가 ' + NB(pw('2', 'a') + ' = 3,') + ' ' + NB(pw('3', 'b') + ' = 8') + ' 을 만족시킬 때, ab 의 값은?',
          steps: [[NB('a = ' + XLG('2', '3') + ',') + ' ' + NB('b = ' + XLG('3', '8')), '지수에 있는 문자를 로그로 꺼낸다.'],
            [NB('ab = ' + XLG('2', '3') + ' × ' + XLG('3', '8') + ' = ' + XLG('2', '8')), '앞 로그의 진수 3 과 뒤 로그의 밑 3 이 같다. 이어 붙인다.'],
            ['ab = 3', NB('8 = ' + pw('2', '3')) + ' 이다.']], a: '3',
          ask: ['로그를 쓰지 않고 풀 수 있을까?', NB(pw('2', 'ab') + ' = ' + pw('(' + pw('2', 'a') + ')', 'b') + ' = ' + pw('3', 'b') + ' = 8') + ' 이므로 ab = 3 이다. 지수법칙으로 한 번에 간다.'] },
        { k: 'walk', h: '같다고 놓인 값을 밑으로 보낸다', q: '두 실수 x, y 가 ' + NB(pw('3', 'x') + ' = ' + pw('5', 'y') + ' = 15') + ' 를 만족시킬 때, ' + NB(fr('1', 'x') + ' + ' + fr('1', 'y')) + ' 의 값은?',
          steps: [[NB('x = ' + XLG('3', '15') + ',') + ' ' + NB('y = ' + XLG('5', '15')), '지수에 있는 문자를 로그로 꺼낸다. 진수가 둘 다 15 다.'],
            [NB(fr('1', 'x') + ' = ' + XLG('15', '3') + ',') + ' ' + NB(fr('1', 'y') + ' = ' + XLG('15', '5')), '구하는 것이 역수의 합이다. 역수를 취하면 밑과 진수가 바뀌어 밑이 15 로 같아진다.'],
            [NB(fr('1', 'x') + ' + ' + fr('1', 'y') + ' = ' + XLG('15', '(3 × 5)') + ' = 1'), '밑이 같으니 더한다. 진수끼리 곱한다.']], a: '1',
          ask: ['15 가 아니라 다른 수이면?', NB(pw('3', 'x') + ' = ' + pw('5', 'y') + ' = k') + ' 이면 ' + NB(fr('1', 'x') + ' + ' + fr('1', 'y') + ' = ' + XLG('k', '15')) + ' 다. 같다고 놓인 값이 밑으로 간다.'] },
        { k: 'trap', h: '로그의 곱을 진수의 곱으로 바꾸는 실수',
          bad: NB(XLG('2', '3') + ' × ' + XLG('2', '5')) + ' 를 ' + XLG('2', '15') + ' 로 계산한다.',
          good: '진수를 곱할 수 있는 것은 밑이 같은 로그의 <b>합</b>이다. ' + NB(XLG('2', '3') + ' + ' + XLG('2', '5') + ' = ' + XLG('2', '15')) + ' 다. 로그의 곱은 밑이 이어질 때만 줄어든다.' }
      ] },
    { id: 'nroot', n: '거듭제곱근이 자연수가 되는 조건', s: '지수로 고치면 약수를 세는 문제가 된다', ty: [], chk: [],
      gist: { box: [NB(M.nrt('n', pw('2', 'm')) + ' = ' + pw('2', fr('m', 'n'))) + ' 이 자연수', 'n 이 m 의 약수'], t: ['밑을 소수로 고치고 거듭제곱근을 지수로 쓴다. 곱해진 소수가 둘이면 n 은 두 지수의 공약수다.'] },
      cards: [
        { k: 'hook', h: '지수로 고쳐 쓰면 보이는 것',
          t0: [M.nrt('n', pw('2', '12')) + ' 을 지수로 고치면 ' + pw('2', fr('12', 'n')) + ' 이다. 이 수가 자연수가 되려면 지수 ' + fr('12', 'n') + ' 가 자연수이어야 한다. 곧 <b>n 이 12 의 약수</b>이어야 한다. 막대로 n 을 2 부터 12 까지 바꿔 본다.'],
          f: X1U6.nr, ctl: { k: 'slide', min: 2, max: 12, step: 1, v: 4, name: 'n', lab: function (v) { return 'n = ' + v; } }, cap: X1U6.nrc,
          t: ['2 이상인 자연수 n 가운데 12 의 약수는 2, 3, 4, 6, 12 로 5개다. n = 5 이면 ' + pw('2', fr('12', '5')) + ' 은 자연수가 아니다.', '까닭: 지수가 정수가 아닌 유리수이면 2 의 거듭제곱은 유리수조차 되지 않는다. ' + NB(pw('2', fr('1', '2')) + ' = ' + rt('2')) + ' 가 그런 수다.'] },
        { k: 'rule', h: '자연수가 되는 조건',
          rows: [[pw('2', fr('m', 'n')), 'n 이 m 의 약수'], [NB(pw('2', fr('a', 'n')) + ' × ' + pw('3', fr('b', 'n'))), 'n 이 a, b 의 공약수'], ['밑이 4, 8, 9, 27', '소수의 거듭제곱으로 고친다'], ['유리수가 되는 조건', '자연수가 되는 조건과 같다']], rh: ['수', '조건'],
          box: ['거듭제곱근은 지수로: ' + NB(M.nrt('n', pw('a', 'm')) + ' = ' + pw('a', fr('m', 'n'))), '밑을 소수로 맞춘 뒤 지수가 자연수인지 본다'],
          t: ['표에서 m, a, b 는 자연수, n 은 2 이상인 자연수다.', '밑이 소수가 아니면 조건이 달라진다. ' + M.nrt('n', pw('4', '3')) + ' 은 ' + pw('2', fr('6', 'n')) + ' 이므로 n 은 3 의 약수가 아니라 6 의 약수다.', '곱해진 소수가 둘이면 지수 두 개가 모두 자연수이어야 한다. 그래서 공약수다.', '넷째 줄의 까닭: 지수가 자연수가 아니면 ' + NB(pw('2', fr('1', '2')) + ' = √2') + ' 처럼 무리수가 된다. 그래서 유리수가 되는 것은 자연수가 될 때뿐이다.'] },
        { k: 'walk', h: '공약수로 세는 n', q: '2 이상의 자연수 n 에 대하여 ' + NB(M.nrt('n', pw('4', '6')) + ' × ' + M.nrt('n', pw('27', '6'))) + ' 이 자연수가 되도록 하는 모든 n 의 값의 합은?',
          steps: [[NB(pw('4', '6') + ' = ' + pw('2', '12') + ', ' + pw('27', '6') + ' = ' + pw('3', '18')), '밑이 소수가 아니다. 소수의 거듭제곱으로 먼저 고친다.'],
            [NB(pw('2', fr('12', 'n')) + ' × ' + pw('3', fr('18', 'n'))), '거듭제곱근을 지수로 고친다.'],
            ['n 은 12 와 18 의 공약수', '두 지수가 모두 자연수이어야 한다.'],
            ['n = 2, 3, 6', '12 와 18 의 최대공약수는 6 이다. 6 의 약수 가운데 2 이상인 것을 쓴다.']],
          a: '11', ask: ['n = 4 이면 이 수는 자연수인가?', '아니다. ' + NB(pw('2', '3') + ' × ' + pw('3', fr('9', '2'))) + ' 이고 ' + pw('3', fr('9', '2')) + ' 은 자연수가 아니다.'] },
        { k: 'walk', h: '음의 실수인 n제곱근이 있을 조건', q: '2 ≤ n ≤ 10 인 자연수 n 에 대하여 ' + NB(sq('n') + ' − 9n + 14') + ' 의 n제곱근 가운데 음의 실수가 존재하도록 하는 모든 n 의 값의 합은?',
          f: X1NR(),
          steps: [['n 이 홀수이면 수가 음수일 때', '홀수 제곱근 가운데 실수는 하나이고 부호가 원래 수와 같다. 음의 실수가 있으려면 원래 수가 음수이어야 한다.'],
            ['n 이 짝수이면 수가 양수일 때', '짝수 제곱근 가운데 실수는 수가 양수일 때 양수 하나와 음수 하나다. 수가 0 이면 0 하나뿐이고, 음수이면 없다.'],
            [NB(sq('n') + ' − 9n + 14 = (n − 2)(n − 7)'), '부호를 알아야 하므로 인수분해한다. n 이 2 와 7 사이이면 음수, 7 보다 크면 양수다.'],
            ['홀수: n = 3, 5', '3 ≤ n ≤ 6 에서 음수다. 그 가운데 홀수를 고른다.'],
            ['짝수: n = 8, 10', '8 ≤ n ≤ 10 에서 양수다. 그 가운데 짝수를 고른다.']],
          a: '26', ask: ['n = 7 일 때 실수인 n제곱근은 몇 개인가?', '1개. 수가 0 이므로 0 하나뿐이다. 음의 실수는 없다.'] },
        { k: 'trap', h: '밑을 소수로 고치지 않는 실수',
          bad: M.nrt('n', pw('4', '3')) + ' 이 자연수가 되는 2 이상의 자연수 n 을 3 의 약수에서만 찾아 n = 3 하나라고 답한다.',
          good: NB(pw('4', '3') + ' = ' + pw('2', '6')) + ' 이므로 n 은 6 의 약수다. n = 2, 3, 6 으로 셋이다. n = 2 이면 ' + NB(rt('64') + ' = 8') + ', n = 6 이면 2 다.' }
      ] },
    { id: 'logint', n: '로그의 값이 자연수가 되는 조건', s: 'n 을 넣지 않고 k 를 넣는다', ty: [], chk: [],
      gist: { box: [NB(XLG('a', 'n') + ' = k') + ' (k 는 자연수)', NB('n = ' + pw('a', 'k'))], t: ['로그를 하나로 모으고 값을 k 로 놓는다. n 을 넣어 보지 않고 k 를 넣어 n 을 만든다.'] },
      cards: [
        { k: 'hook', h: '자연수가 되는 로그의 값',
          t0: [XLG('2', 'n') + ' 의 값이 자연수가 되는 자연수 n 은 2, 4, 8, 16, 32, 64 처럼 <b>2 의 거듭제곱</b>뿐이다. ' + NB(XLG('2', 'n') + ' = k') + ' 이면 ' + NB('n = ' + pw('2', 'k')) + ' 이기 때문이다. 막대로 k 를 바꿔 본다.'],
          f: X1U6.li, ctl: { k: 'slide', min: 1, max: 5, step: 1, v: 3, name: 'k', lab: function (v) { return 'k = ' + v; } }, cap: X1U6.lic,
          t: ['100 이하에서는 6개다. n 에 1 부터 100 까지 넣어 보지 않고 k 에 1, 2, 3 을 차례로 넣어 n 을 만든다. <b>n 을 넣는 문제가 아니라 k 를 넣는 문제</b>다.', '수능에서는 이 꼴이 로그의 차, 밑이 4 나 8 인 로그, 밑에 문자가 있는 로그로 바뀌어 나온다. 어느 것이든 로그를 하나로 모으고 값을 k 로 놓는 것이 첫 줄이다.'] },
        { k: 'rule', h: '자연수 k 로 놓고 푸는 꼴',
          rows: [[NB(XLG('a', 'n') + ' = k'), NB('n = ' + pw('a', 'k'))], [NB(XLG('a', 'n') + ' − ' + XLG('a', 'm') + ' = k'), NB('n = m × ' + pw('a', 'k'))], ['밑이 4, 8 인 로그', '밑을 2 로 바꾸고 n 의 지수를 분수로 쓴다'], ['밑에 문자가 있는 로그', NB(XLG('n', 'a') + ' = ' + fr('k', 'c')) + ' 이면 ' + NB('n = ' + pw('a', fr('c', 'k')))]], rh: ['조건', 'n 의 꼴'],
          box: ['로그를 하나로 모은 뒤 자연수 k 로 놓는다', '지수가 분수이면 그 분수가 자연수이어야 한다'],
          t: ['표에서 a 는 2 이상의 자연수, m, c, k 는 자연수다.', '셋째 줄과 넷째 줄에서는 n 의 지수가 분수가 된다. n 이 자연수가 되려면 그 분수가 자연수이어야 하므로 k 가 될 수 있는 값이 몇 개로 줄어든다.', '「자연수」 와 「정수」 를 가려 읽는다. 자연수이면 값이 0 인 경우는 세지 않는다.'] },
        { k: 'walk', h: '기본 · 로그의 차가 자연수', q: NB(XLG('2', '(n + 4)') + ' − ' + XLG('2', '3')) + ' 의 값이 자연수가 되도록 하는 100 이하의 자연수 n 의 값의 합은?',
          steps: [[NB('n + 4 = 3 × ' + pw('2', 'k')), '두 로그의 차가 k 이면 진수의 비가 ' + pw('2', 'k') + ' 다. k 는 자연수다.'],
            ['n + 4 = 6, 12, 24, 48, 96', 'k = 1, 2, 3, 4, 5 를 넣는다. k = 6 이면 192 로 104 를 넘는다.'],
            ['n = 2, 8, 20, 44, 92', '4 를 뺀다. 모두 100 이하의 자연수다.'],
            ['2 + 8 + 20 + 44 + 92 = 166', '']], a: '166',
          ask: ['k = 0 은 왜 넣지 않을까?', '값이 0 이면 자연수가 아니다. 이때 n + 4 = 3 이라 n 도 자연수가 아니다.'] },
        { k: 'walk', h: '기본 · 밑이 8 인 로그', q: NB('2' + XLG('8', 'n')) + ' 의 값이 자연수가 되도록 하는 200 이하의 자연수 n 의 값의 합은?',
          steps: [[NB('2' + XLG('8', 'n') + ' = ' + fr('2', '3') + XLG('2', 'n')), '밑 8 을 ' + pw('2', '3') + ' 으로 보고 밑을 2 로 바꾼다.'],
            [NB('n = ' + pw('2', fr('3k', '2'))), NB(fr('2', '3') + XLG('2', 'n') + ' = k') + ' 에서 ' + NB(XLG('2', 'n') + ' = ' + fr('3k', '2')) + ' 다.'],
            ['k 는 짝수', '지수 ' + fr('3k', '2') + ' 가 자연수이어야 n 이 자연수다. k 가 홀수이면 √2 가 곱해진 수가 된다.'],
            ['n = 8, 64', 'k = 2, 4 일 때다. k = 6 이면 n = 512 로 200 을 넘는다.'],
            ['8 + 64 = 72', '']], a: '72',
          ask: ['k = 1 일 때 n 의 값은?', NB(pw('2', fr('3', '2')) + ' = 2√2') + ' 로 자연수가 아니다.'] },
        { k: 'walk', h: '고난도 · 밑에 문자가 있는 로그', q: '2 이상의 자연수 n 에 대하여 ' + NB(XLG('n', '9') + ' × ' + XLG('3', '4')) + ' 의 값이 자연수가 되도록 하는 모든 n 의 값의 합은?',
          steps: [[NB(XLG('n', '9') + ' × ' + XLG('3', '4') + ' = 4' + XLG('n', '2')), NB(XLG('n', '9') + ' = 2' + XLG('n', '3')) + ', ' + NB(XLG('3', '4') + ' = 2' + XLG('3', '2')) + ' 이고 ' + NB(XLG('n', '3') + ' × ' + XLG('3', '2') + ' = ' + XLG('n', '2')) + ' 다. 밑과 진수가 이어지는 두 로그의 곱이다.'],
            [NB(XLG('n', '2') + ' = ' + fr('k', '4')), '4' + XLG('n', '2') + ' 의 값을 자연수 k 로 놓는다.'],
            [NB('n = ' + pw('2', fr('4', 'k'))), NB(pw('n', fr('k', '4')) + ' = 2') + ' 의 양변을 ' + fr('4', 'k') + ' 제곱한다.'],
            ['k = 1, 2, 4', '지수 ' + fr('4', 'k') + ' 가 자연수이어야 한다. k 는 4 의 약수다.'],
            ['n = 16, 4, 2', '차례로 ' + pw('2', '4') + ', ' + pw('2', '2') + ', ' + pw('2', '1') + ' 이다.'],
            ['16 + 4 + 2 = 22', '']], a: '22',
          ask: ['k = 3 이면 왜 안 될까?', NB('n = ' + pw('2', fr('4', '3'))) + ' 은 2 와 3 사이의 수라 자연수가 아니다.'] },
        { k: 'trap', h: '값이 0 인 경우까지 세는 실수',
          bad: XLG('2', '(20 − n)') + ' 의 값이 자연수가 되도록 하는 자연수 n 을 셀 때 20 − n = 1, 2, 4, 8, 16 으로 5개라고 본다.',
          good: '20 − n = 1 이면 값이 0 이다. 0 은 자연수가 아니다. 20 − n = 2, 4, 8, 16 에서 n = 18, 16, 12, 4 로 4개다. 문제가 「정수」 라고 했다면 값이 0 인 n = 19 도 세어 5개가 된다. 이때 진수 20 − n 이 자연수이므로 값이 음수인 경우는 없다.' }
      ] },
    { id: 'inv', n: '지수함수와 로그함수는 직선 y = x 로 잇는다', s: '한 곡선 위의 점 (p, q) 는 다른 곡선 위의 점 (q, p)', ty: [], chk: [],
      gist: { f: X1INV(0), box: ['곡선 ' + NB('y = ' + pw('a', 'x')) + ' 위에 점 (p, q) 가 있으면 곡선 ' + NB('y = ' + XLG('a', 'x')) + ' 위에 점 (q, p) 가 있다.', '기울기가 −1 인 직선 ' + NB('y = −x + k') + ' 가 두 곡선과 만나는 점의 x좌표의 합은 k'], t: ['두 함수는 서로 역함수다. 그래프는 직선 y = x 에 대하여 대칭이다.'] },
      cards: [
        { k: 'see', h: '점 하나를 알면 점 하나가 더 나온다',
          t0: ['함수 ' + NB('y = ' + pw('2', 'x')) + ' 와 ' + NB('y = ' + XLG('2', 'x')) + ' 는 서로 역함수다. ' + NB(pw('2', '2') + ' = 4') + ' 이므로 ' + NB(XLG('2', '4') + ' = 2') + ' 이다.'],
          f: X1U.inv0, ctl: { k: 'slide', min: 0, max: 2, step: 0.5, v: 2, name: '점 P 의 x좌표 p', lab: function (v) { return 'p = ' + X1N(v); } }, cap: X1U.inv0c,
          t: ['곡선 ' + NB('y = ' + pw('2', 'x')) + ' 위의 점 ' + XUP('P') + ' 의 x좌표와 y좌표를 바꾼 점 ' + XUP('Q') + ' 는 언제나 곡선 ' + NB('y = ' + XLG('2', 'x')) + ' 위에 있다. 막대로 ' + XUP('P') + ' 를 옮겨 확인한다. 선분 ' + XUP('PQ') + ' 는 직선 y = x 와 수직이고, 직선 ' + XUP('PQ') + ' 의 기울기는 −1 이다.', '그래서 두 곡선이 함께 나오는 문제에서는 직선 y = x 와 기울기가 −1 인 직선을 먼저 찾는다.'] },
        { k: 'rule', h: '기울기가 −1 인 직선이 나오면',
          f: X1U.inv1, ctl: { k: 'slide', min: 1, max: 6, step: 1, v: 6, name: '직선 y = −x + k 의 k', lab: function (v) { return 'k = ' + v; } }, cap: X1U.inv1c,
          box: ['직선 ' + NB('y = −x + k') + ' 가 곡선 ' + NB('y = ' + pw('a', 'x')) + ' 와 만나는 점이 ' + XUP('A') + '(p, q) 이면, 곡선 ' + NB('y = ' + XLG('a', 'x')) + ' 와 만나는 점은 ' + XUP('B') + '(q, p)', NB('p + q = k')],
          t: ['직선 ' + NB('y = −x + k') + ' 는 x 와 y 를 바꾸어도 같은 직선이다. 그래서 대칭으로 옮긴 점도 이 직선 위에 있다.', 'k = 6 이면 ' + NB(pw('2', '2') + ' = 4 = −2 + 6') + ' 이므로 ' + XUP('A') + '(2, 4), 좌표를 바꾸면 ' + XUP('B') + '(4, 2) 다. 막대로 k 를 바꾸어 본다. 두 점의 좌표가 간단한 수가 아닐 때도 x좌표의 합은 언제나 k 다.'] },
        { k: 'walk', h: '구할 수 없는 근의 합', q: '방정식 ' + NB(pw('2', 'x') + ' + x = 5') + ' 의 실근을 α, 방정식 ' + NB(XLG('2', 'x') + ' + x = 5') + ' 의 실근을 β 라 할 때, α + β 의 값은?',
          steps: [[NB(pw('2', 'x') + ' = −x + 5,') + ' ' + NB(XLG('2', 'x') + ' = −x + 5'), '두 방정식을 곡선과 직선이 만나는 꼴로 고친다. 직선이 같고, 기울기가 −1 이다.'],
            [XUP('A') + '(α, 5 − α), ' + XUP('B') + '(β, 5 − β)', '곡선 ' + NB('y = ' + pw('2', 'x')) + ' 와 직선이 만나는 점이 ' + XUP('A') + ', 곡선 ' + NB('y = ' + XLG('2', 'x')) + ' 와 직선이 만나는 점이 ' + XUP('B') + ' 다.', X1FG.inv],
            ['β = 5 − α', '두 곡선은 직선 y = x 에 대하여 서로 대칭이고, 기울기가 −1 인 직선은 직선 y = x 에 대하여 대칭이동해도 그대로다. 그래서 ' + XUP('A') + ' 의 x좌표와 y좌표를 바꾼 점은 곡선 ' + NB('y = ' + XLG('2', 'x')) + ' 와 이 직선 위에 모두 있는 점, 곧 ' + XUP('B') + ' 다. ' + XUP('B') + ' 의 x좌표는 ' + XUP('A') + ' 의 y좌표다.'],
            ['α + β = 5', '']], a: '5',
          ask: ['α 의 값은 구할 수 있을까?', '구할 수 없다. ' + NB(pw('2', 'x') + ' + x = 5') + ' 의 근은 1 과 2 사이에 있는 수이고 간단한 꼴로 쓰이지 않는다. 그래도 합은 정확히 5 다.'] },
        { k: 'walk', h: '두 점 사이의 거리', q: '직선 ' + NB('y = −x + 6') + ' 이 두 곡선 ' + NB('y = ' + pw('2', 'x') + ',') + ' ' + NB('y = ' + XLG('2', 'x')) + ' 와 만나는 점을 각각 ' + XUP('A') + ', ' + XUP('B') + ' 라 할 때, 선분 ' + XUP('AB') + ' 의 길이는?',
          f: X1INV(1),
          steps: [[XUP('A') + '(2, 4)', NB(pw('2', 'x') + ' = −x + 6') + ' 에 x = 2 를 넣으면 양쪽이 4 다. 작은 자연수부터 넣어 본다.'],
            [XUP('B') + '(4, 2)', '두 곡선은 직선 y = x 에 대하여 서로 대칭이고, 직선 ' + NB('y = −x + 6') + ' 은 직선 y = x 에 대하여 대칭이동해도 그대로다. 그래서 ' + XUP('A') + ' 의 x좌표와 y좌표를 바꾼 점이 ' + XUP('B') + ' 다. 방정식을 하나 더 풀지 않는다.'],
            [NB(XUP('AB') + ' = ' + rt(sq('2') + ' + ' + sq('2')) + ' = 2' + rt('2')), '두 점 ' + XUP('A') + '(2, 4), ' + XUP('B') + '(4, 2) 사이의 거리다.']], a: '2' + rt('2'),
          ask: ['길이를 더 빨리 구하는 방법은?', '기울기가 −1 인 직선 위에서 x좌표의 차가 2 이면 길이는 2' + rt('2') + ' 다. 직각이등변삼각형의 빗변이다.'] },
        { k: 'trap', h: '모양이 비슷하다고 대칭은 아니다',
          f: X1FG.invbad,
          bad: '두 곡선 ' + NB('y = ' + pw('2', 'x') + ' + 1') + ' 과 ' + NB('y = ' + XLG('2', 'x') + ' + 1') + ' 이 직선 y = x 에 대하여 대칭이라고 본다.',
          good: NB('y = ' + pw('2', 'x') + ' + 1') + ' 에서 x 와 y 를 바꾸면 ' + NB('x = ' + pw('2', 'y') + ' + 1') + ', 곧 ' + NB('y = ' + XLG('2', '(x − 1)')) + ' 이다. 그림에서 점선으로 그린 곡선이다. 대칭인 짝은 x 와 y 를 바꾸어 확인한다.' }
      ] },
    { id: 'shift', n: '같은 밑의 곡선은 평행이동으로 겹친다', s: 'x축에 평행한 직선이 잘리는 길이는 어디서나 같다', ty: [], chk: [],
      gist: { f: X1SH(0), box: ['곡선 ' + NB('y = ' + pw('a', 'x − m')) + ' 은 곡선 ' + NB('y = ' + pw('a', 'x')) + ' 을 x축의 방향으로 m 만큼 평행이동한 것', NB('k × ' + pw('a', 'x') + ' = ' + pw('a', 'x + ' + XLG('a', 'k'))) + ' : 상수를 곱한 것도 평행이동'], t: ['m &gt; 0 일 때, 직선 y = t 가 두 곡선과 만나는 두 점 사이의 거리는 t 의 값과 관계없이 m 이다.'] },
      cards: [
        { k: 'see', h: '직선 y = t 를 어디에 그어도 길이는 2',
          t0: ['곡선 ' + NB('y = ' + pw('2', 'x − 2')) + ' 는 곡선 ' + NB('y = ' + pw('2', 'x')) + ' 을 x축의 방향으로 2 만큼 평행이동한 것이다.'],
          f: X1U.sh, ctl: { k: 'slide', min: 1, max: 5, step: 1, v: 2, name: '직선 y = t 의 t', lab: function (v) { return 't = ' + v; } }, cap: X1U.shc,
          t: ['직선 y = 2 는 곡선 ' + NB('y = ' + pw('2', 'x')) + ' 과 점 (1, 2) 에서, 곡선 ' + NB('y = ' + pw('2', 'x − 2')) + ' 과 점 (3, 2) 에서 만난다. 두 점 사이의 거리는 3 − 1 = 2 다. 막대로 t 를 바꾸어 다른 직선 y = t 에서도 확인한다.', '곡선 전체를 x축의 방향으로 2 만큼 평행이동한 것이므로, x축에 평행한 직선 y = t (t &gt; 0) 가 두 곡선과 만나는 두 점 ' + XUP('P') + ', ' + XUP('Q') + ' 사이의 거리는 t 의 값과 관계없이 2 다.'] },
        { k: 'rule', h: '상수를 곱해도 평행이동이다',
          rows: [[NB('y = 4 × ' + pw('2', 'x')), NB('y = ' + pw('2', 'x + 2')) + ' : x축의 방향으로 −2'], [NB('y = ' + fr('1', '2') + ' × ' + pw('2', 'x')), NB('y = ' + pw('2', 'x − 1')) + ' : x축의 방향으로 1'], [NB('y = ' + XLG('2', '4x')), NB('y = ' + XLG('2', 'x') + ' + 2') + ' : y축의 방향으로 2']], rh: ['식', '고친 식과 평행이동'],
          box: [NB('k × ' + pw('a', 'x') + ' = ' + pw('a', 'x + ' + XLG('a', 'k'))), NB(XLG('a', 'kx') + ' = ' + XLG('a', 'x') + ' + ' + XLG('a', 'k'))],
          t: ['지수함수에 곱한 상수는 지수로 올라가고, 로그함수의 진수에 곱한 상수는 로그 밖으로 나온다.', '밑이 같은 두 지수함수의 그래프는 언제나 평행이동으로 겹친다. 문제의 두 식이 다르게 보여도 먼저 밑을 맞추어 본다.'] },
        { k: 'walk', h: '잘라서 붙인다', q: '두 곡선 ' + NB('y = ' + pw('2', 'x') + ',') + ' ' + NB('y = ' + pw('2', 'x − 2')) + ' 와 두 직선 y = 1, y = 4 로 둘러싸인 부분의 넓이는?',
          f: X1SH(1),
          steps: [['직선 y = t 가 잘리는 길이는 언제나 2', '오른쪽 곡선은 왼쪽 곡선을 x축의 방향으로 2 만큼 평행이동한 것이다.'],
            ['직선 x = 2 로 자른다', '왼쪽 곡선은 (0, 1) 에서 (2, 4) 까지, 오른쪽 곡선은 (2, 1) 에서 (4, 4) 까지 간다. 직선 x = 2 의 오른쪽 조각을 x축의 방향으로 −2 만큼 평행이동하면 왼쪽 곡선 옆의 빈 곳에 꼭 맞는다.'],
            ['가로 2, 세로 3 인 직사각형', '옮긴 뒤의 모양은 네 직선 x = 0, x = 2, y = 1, y = 4 로 둘러싸인 직사각형이다.'],
            ['2 × 3 = 6', '']], a: '6',
          ask: ['왜 꼭 맞을까?', '오른쪽 조각의 경계인 오른쪽 곡선을 x축의 방향으로 −2 만큼 평행이동하면 왼쪽 곡선과 겹치기 때문이다.'] },
        { k: 'trap', h: '지수에 곱한 수는 평행이동이 아니다',
          f: X1FG.shbad,
          bad: '곡선 ' + NB('y = ' + pw('2', '2x')) + ' 도 곡선 ' + NB('y = ' + pw('2', 'x')) + ' 을 평행이동한 것이라고 본다.',
          good: NB(pw('2', '2x') + ' = ' + pw('4', 'x')) + ' 이다. 밑이 달라져서 평행이동으로 겹치지 않는다. 그림에서 직선 y = 2 가 두 곡선 사이에서 잘리는 길이는 0.5, 직선 y = 4 가 잘리는 길이는 1 이다. 직선마다 길이가 다르다. 평행이동이 되는 것은 지수에 <b>더한</b> 수와 함수에 <b>곱한</b> 수다.' }
      ] },
    { id: 'axis', n: '평행이동한 지수·로그함수의 대칭축', s: '두 점근선이 만나는 점을 지나고 기울기가 1 인 직선', ty: [], chk: [],
      gist: { f: X1AXP(1), box: ['두 곡선 ' + NB('y = ' + pw('a', 'x − m') + ' + n,') + ' ' + NB('y = ' + XLG('a', '(x − p)') + ' + q') + ' 가 대칭이면 대칭축은 점 (p, n) 을 지나고 기울기가 1 인 직선', '점 (s, t) 를 직선 ' + NB('y = x + c') + ' 에 대하여 대칭이동한 점은 ' + NB('(t − c, s + c)')], t: ['기울기가 −1 인 직선이 두 곡선과 만나는 두 점의 중점은 그 직선과 대칭축이 만나는 점이다.'] },
      cards: [
        { k: 'see', h: '같이 옮겨지는 대칭축',
          t0: ['두 곡선 ' + NB('y = ' + pw('2', 'x − 1') + ',') + ' ' + NB('y = ' + XLG('2', '(x − 1)')) + ' 은 서로 역함수가 아니다. 그런데 둘 다 ' + NB('y = ' + pw('2', 'x') + ',') + ' ' + NB('y = ' + XLG('2', 'x')) + ' 를 x축의 방향으로 1 만큼 평행이동한 것이다.'],
          f: X1U.ax0, ctl: { k: 'slide', min: -1, max: 2, step: 1, v: 1, name: 'x축의 방향으로 옮긴 양 m', lab: function (v) { return 'm = ' + sgn(v); } }, cap: X1U.ax0c,
          t: ['짝을 이루는 두 곡선을 같이 옮겼으므로 대칭축 y = x 도 x축의 방향으로 1 만큼 옮겨진다. 두 곡선은 직선 <b>y = x − 1</b> 에 대하여 대칭이다.', '막대로 옮긴 양 m 을 바꾸어 본다. 두 곡선을 x축의 방향으로 m 만큼 같이 옮기면 대칭축도 ' + NB('y = x − m') + ' 으로 옮겨진다. 짝인 두 점을 이은 선분은 기울기가 −1 이고, 그 중점은 대칭축 위에 있다.'] },
        { k: 'rule', h: '두 점근선이 만나는 점을 지나는 직선',
          f: X1U.ax1, ctl: { k: 'tabs', o: ['첫째 줄', '둘째 줄', '셋째 줄'], v: 0 }, cap: X1U.ax1c,
          box: ['곡선 ' + NB('y = ' + pw('a', 'x − m') + ' + n') + ' 의 점근선은 y = n, 곡선 ' + NB('y = ' + XLG('a', '(x − p)') + ' + q') + ' 의 점근선은 x = p', '두 곡선이 대칭이면 대칭축은 <b>점 (p, n) 을 지나고 기울기가 1 인 직선</b>'],
          rows: [[NB('y = ' + pw('2', 'x − 1') + ',') + ' ' + NB('y = ' + XLG('2', '(x − 1)')), '(1, 0), y = x − 1'], [NB('y = ' + pw('2', 'x + 1') + ',') + ' ' + NB('y = ' + XLG('2', '(x + 1)')), '(−1, 0), y = x + 1'], [NB('y = ' + pw('2', 'x') + ' + 2,') + ' ' + NB('y = ' + XLG('2', '(x − 2)')), '(2, 2), y = x']], rh: ['두 곡선', '점근선이 만나는 점, 대칭축'],
          t: ['대칭이동하면 점근선은 점근선으로 옮겨진다. 그래서 두 점근선이 만나는 점은 제자리에 있다. 곧 대칭축 위의 점이다. 그림의 점 ' + XUP('C') + ' 다. 단추를 눌러 표의 세 줄을 차례로 본다.', '이 직선은 후보일 뿐이다. 지수함수의 그래프 위의 점 ' + XUP('P') + ' 하나를 대칭이동한 점 ' + XUP('Q') + ' 가 로그함수의 그래프 위에 있는지 확인한다.'] },
        { k: 'rule', h: '중점은 두 직선이 만나는 점',
          f: X1U.ax2, ctl: { k: 'slide', min: 3, max: 7, step: 1, v: 7, name: '직선 y = −x + k 의 k', lab: function (v) { return 'k = ' + v; } }, cap: X1U.ax2c,
          box: ['점 (s, t) 를 직선 ' + NB('y = x + c') + ' 에 대하여 대칭이동한 점은 <b>' + NB('(t − c, s + c)') + '</b>', '기울기가 −1 인 직선이 두 곡선과 만나는 점 ' + XUP('A') + ', ' + XUP('B') + ' 의 중점은 그 직선과 대칭축이 만나는 점 ' + XUP('M')],
          t: ['직선 ' + NB('y = x + c') + ' 를 y축의 방향으로 −c 만큼 옮기면 y = x 다. 점도 같이 옮겨 (s, t − c), 좌표를 바꾸어 (t − c, s), 되돌려 (t − c, s + c) 다.', '그림의 대칭축은 ' + NB('y = x − 1') + ' 이므로 c = −1 이다. k = 7 일 때 ' + XUP('A') + '(3, 4) 를 대칭이동하면 (4 + 1, 3 − 1), 곧 ' + XUP('B') + '(5, 2) 다.', 'k = 7 일 때 ' + XUP('M') + ' 은 두 직선 ' + NB('y = x − 1,') + ' ' + NB('y = −x + 7') + ' 이 만나는 점 (4, 3) 이다. ' + XUP('A') + ', ' + XUP('B') + ' 의 x좌표의 합은 ' + XUP('M') + ' 의 x좌표의 2배인 8 이다. 두 점을 구하지 않아도 합이 나온다. 막대로 k 를 바꾸어도 ' + XUP('M') + ' 은 언제나 선분 ' + XUP('AB') + ' 의 중점이다.'] },
        { k: 'walk', h: '구할 수 없는 근의 합, 옮겨진 곡선', q: '방정식 ' + NB(pw('2', 'x − 1') + ' + x = 6') + ' 의 실근을 α, 방정식 ' + NB(XLG('2', '(x − 1)') + ' + x = 6') + ' 의 실근을 β 라 할 때, α + β 의 값은?',
          steps: [[NB(pw('2', 'x − 1') + ' = −x + 6,') + ' ' + NB(XLG('2', '(x − 1)') + ' = −x + 6'), '두 방정식을 곡선과 직선이 만나는 꼴로 고친다. 직선이 같고 기울기가 −1 이다.'],
            ['대칭축은 y = x − 1', '두 곡선은 ' + NB('y = ' + pw('2', 'x') + ',') + ' ' + NB('y = ' + XLG('2', 'x')) + ' 를 x축의 방향으로 1 만큼 같이 옮긴 것이다. 두 점근선이 만나는 점 (1, 0) 을 지난다.', X1G.axsum],
            [NB(XUP('M') + '(' + fr('7', '2') + ', ' + fr('5', '2') + ')'), NB('x − 1 = −x + 6') + ' 에서 ' + NB('x = ' + fr('7', '2')) + ' 이다. 대칭축과 직선이 만나는 점이다. 직선 ' + NB('y = −x + 6') + ' 은 대칭축에 수직이므로 두 교점 ' + XUP('A') + ', ' + XUP('B') + ' 는 대칭축에 대하여 서로 대칭이다. 그래서 이 점이 선분 ' + XUP('AB') + ' 의 중점이다.'],
            ['α + β = 7', '중점의 x좌표의 2배다.']], a: '7',
          ask: ['대칭축이 y = x 일 때와 무엇이 달라졌을까?', '대칭축이 y = x 이면 직선 ' + NB('y = −x + k') + ' 에서 합은 k 다. 대칭축이 y = x − 1 로 옮겨지자 합이 k + 1 이 되었다. 외우지 않고 중점을 구해서 읽는다.'] },
        { k: 'walk', h: '길이에서 밑을 찾기', q: 'a &gt; 1 인 실수 a 에 대하여 직선 ' + NB('y = −x + 5') + ' 가 두 곡선 ' + NB('y = ' + pw('a', 'x − 1') + ',') + ' ' + NB('y = ' + XLG('a', '(x − 1)')) + ' 과 만나는 점을 각각 ' + XUP('A') + ', ' + XUP('B') + ' 라 하자. ' + NB(XUP('AB') + ' = 2' + rt('2')) + ' 일 때, a 의 값은?',
          steps: [['대칭축은 y = x − 1', '두 곡선은 ' + NB('y = ' + pw('a', 'x') + ',') + ' ' + NB('y = ' + XLG('a', 'x')) + ' 를 x축의 방향으로 1 만큼 같이 옮긴 것이다. a 를 몰라도 대칭축은 정해진다.'],
            [XUP('M') + '(3, 2)', NB('x − 1 = −x + 5') + ' 에서 x = 3 이다. 대칭축과 직선이 만나는 점이다. 직선 ' + NB('y = −x + 5') + ' 는 대칭축에 수직이므로 ' + XUP('A') + ', ' + XUP('B') + ' 는 대칭축에 대하여 서로 대칭이다. 그래서 이 점이 선분 ' + XUP('AB') + ' 의 중점이다.'],
            ['두 점은 (2, 3), (4, 1)', '기울기가 −1 인 직선 위에서 길이가 2' + rt('2') + ' 이면 x좌표의 차가 2 다. ' + XUP('M') + ' 에서 양쪽으로 1 씩 간다.', X1G.axa3],
            [XUP('A') + '(2, 3)', XUP('A') + ' 가 (4, 1) 이면 ' + NB(pw('a', '4 − 1') + ' = 1') + ' 에서 a = 1 이 되어 조건에 맞지 않는다.'],
            ['a = 3', NB(pw('a', '2 − 1') + ' = 3') + ' 이다.']], a: '3',
          ask: ['점 ' + XUP('B') + ' 로 확인하면?', NB(XLG('3', '(4 − 1)') + ' = 1') + ' 이다. ' + XUP('B') + '(4, 1) 이 곡선 ' + NB('y = ' + XLG('3', '(x − 1)')) + ' 위에 있다.'] },
        { k: 'walk', h: '고난도 · 한 점에 대하여 대칭인 두 곡선', q: '직선 y = 2x 가 곡선 ' + NB('y = ' + pw('2', 'x')) + ' 과 만나는 두 점을 x좌표가 작은 것부터 차례로 ' + XUP('A') + ', ' + XUP('B') + ' 라 하고, 곡선 ' + NB('y = −' + pw('2', '−x')) + ' 과 만나는 두 점 가운데 x좌표가 큰 것을 ' + XUP('C') + ' 라 하자. 선분 ' + XUP('BC') + ' 의 길이는?',
          f: X1PS(),
          steps: [[XUP('A') + '(1, 2), ' + XUP('B') + '(2, 4)', NB(pw('2', 'x') + ' = 2x') + ' 에 x = 1, x = 2 를 넣으면 성립한다. 그래프를 그리면 두 점에서만 만난다.'],
            ['두 곡선은 원점에 대하여 대칭', '곡선 ' + NB('y = ' + pw('2', 'x')) + ' 위의 점 (p, q) 를 원점에 대하여 대칭이동하면 (−p, −q) 다. ' + NB('q = ' + pw('2', 'p')) + ' 이므로 ' + NB('−q = −' + pw('2', '−(−p)')) + ' 이고, 이 점은 곡선 ' + NB('y = −' + pw('2', '−x')) + ' 위에 있다.'],
            [XUP('C') + '(−1, −2)', '직선 y = 2x 도 원점에 대하여 대칭이다. 그래서 교점도 대칭으로 옮겨진다. ' + XUP('A') + ' 를 옮긴 (−1, −2) 와 ' + XUP('B') + ' 를 옮긴 (−2, −4) 가운데 x좌표가 큰 것이다.'],
            [NB(XUP('BC') + ' = ' + rt('9 + 36') + ' = 3' + rt('5')), XUP('B') + '(2, 4) 와 ' + XUP('C') + '(−1, −2) 사이의 거리다. x좌표의 차가 3, y좌표의 차가 6 이다.']], a: '3' + rt('5'),
          ask: ['곡선 ' + NB('y = 1 − ' + pw('2', '−x')) + ' 은 곡선 ' + NB('y = ' + pw('2', 'x')) + ' 과 어느 점에 대하여 대칭일까?', '점 (0, ' + fr('1', '2') + ') 이다. 곡선 ' + NB('y = −' + pw('2', '−x')) + ' 을 y축의 방향으로 1 만큼 평행이동한 것이어서, 대칭의 중심은 그 절반인 ' + fr('1', '2') + ' 만큼 올라간다.'] },
        { k: 'trap', h: '같이 옮겨지지 않은 짝',
          f: X1G.axbad,
          bad: '두 곡선 ' + NB('y = ' + pw('2', 'x')) + ' 과 ' + NB('y = ' + XLG('2', '(x − 2)')) + ' 가 직선 y = x − 2 에 대하여 대칭이라고 본다.',
          good: '두 점근선 y = 0, x = 2 가 만나는 점 (2, 0) 을 지나는 y = x − 2 는 후보일 뿐이다. 점 (0, 1) 을 이 직선에 대하여 대칭이동하면 (3, −2) 인데, ' + NB(XLG('2', '(3 − 2)') + ' = 0') + ' 이므로 곡선 위에 없다. 지수함수는 그대로 두고 로그함수만 옮겼기 때문이다. 이때는 ' + NB('y = ' + XLG('2', '(x − 2)')) + ' 를, ' + NB('y = ' + pw('2', 'x')) + ' 의 짝인 ' + NB('y = ' + XLG('2', 'x')) + ' 를 x축의 방향으로 2 만큼 옮긴 곡선으로 다룬다.' }
      ] },
    { id: 'slide', n: '옮긴 방향과 기울기가 같은 직선', s: '교점도 곡선과 함께 옮겨진다', ty: [], chk: [],
      gist: { f: X1G.sl, box: ['곡선을 x축의 방향으로 m 만큼, y축의 방향으로 n 만큼 평행이동하면, 기울기가 ' + NB(fr('n', 'm')) + ' 인 직선 위의 교점도 똑같이 평행이동된다', '옮겨진 거리는 ' + NB(rt(sq('m') + ' + ' + sq('n')))], t: ['식에서 평행이동을 읽고 직선의 기울기와 견준다. 같으면 옮긴 곡선의 방정식은 풀지 않는다.'] },
      cards: [
        { k: 'see', h: '직선을 따라 옮겨지는 교점',
          t0: ['곡선 ' + NB('y = ' + pw('2', 'x − 2') + ' + 2') + ' 는 곡선 ' + NB('y = ' + pw('2', 'x')) + ' 을 x축의 방향으로 2 만큼, y축의 방향으로 2 만큼 평행이동한 것이다. 옮긴 방향의 기울기가 1 이다.'],
          f: X1U.sl0, ctl: { k: 'slide', min: 0.5, max: 3, step: 0.5, v: 2, name: '옮긴 양', lab: function (v) { return 'x축, y축의 방향으로 ' + X1N(v) + ' 만큼씩'; } }, cap: X1U.sl0c,
          t: ['직선 y = x + 1 은 곡선 ' + NB('y = ' + pw('2', 'x')) + ' 과 두 점 ' + XUP('P') + '(0, 1), ' + XUP('Q') + '(1, 2) 에서 만난다.', '이 직선은 기울기가 1 이라서 같은 평행이동을 해도 제자리다. 그래서 두 교점을 x축의 방향으로 2 만큼, y축의 방향으로 2 만큼 평행이동한 <b>' + XUP('P' + PR) + '(2, 3), ' + XUP('Q' + PR) + '(3, 4)</b> 가 옮긴 곡선과 이 직선이 만나는 점이다. 옮긴 곡선의 방정식은 풀지 않았다.', '막대로 옮긴 양을 바꾸어 본다. x축의 방향과 y축의 방향으로 같은 양만큼 옮기면 옮긴 방향의 기울기가 1 이므로, 교점은 언제나 이 직선을 따라 옮겨진다.'] },
        { k: 'rule', h: '식에서 읽은 평행이동과 직선의 기울기',
          f: X1U.sl1, ctl: { k: 'tabs', o: ['첫째 줄', '둘째 줄', '셋째 줄', '넷째 줄'], v: 0 }, cap: X1U.sl1c,
          box: ['곡선 y = f(x) 를 x축의 방향으로 m 만큼, y축의 방향으로 n 만큼 평행이동한 곡선은 ' + NB('y = f(x − m) + n'), '기울기가 ' + NB(fr('n', 'm')) + ' 인 직선과 처음 곡선이 만나는 점 ' + XUP('P') + ' 를 똑같이 평행이동한 점 ' + XUP('Q') + ' 는 같은 직선과 옮긴 곡선이 만나는 점', NB(XUP('PQ') + ' = ' + rt(sq('m') + ' + ' + sq('n')))],
          rows: [[NB('y = ' + pw('2', 'x − 2') + ' + 2'), 'x축의 방향으로 2 만큼,<br>y축의 방향으로 2 만큼<br>기울기 1'], [NB('y = ' + pw('2', 'x − 2') + ' + 1'), 'x축의 방향으로 2 만큼,<br>y축의 방향으로 1 만큼<br>기울기 ' + NB(fr('1', '2'))], [NB('y = ' + XLG('2', '(x − 1)') + ' − 1'), 'x축의 방향으로 1 만큼,<br>y축의 방향으로 −1 만큼<br>기울기 −1'], [NB('y = ' + pw('2', 'x − 2')), 'x축의 방향으로 2 만큼<br>기울기 0']], rh: ['평행이동한 곡선', '평행이동, 제자리인 직선의 기울기'],
          t: ['직선 위의 점을 그 직선의 방향으로 옮기면 다시 그 직선 위에 있다. 단추를 눌러 표의 네 줄을 차례로 본다. 줄마다 처음 곡선 위의 점 ' + XUP('P') + ' 를 옮긴 점 ' + XUP('Q') + ' 가 같은 직선과 옮긴 곡선이 만나는 점이다. 점선은 옮긴 양이다.', '넷째 줄은 n = 0 인 경우다. x축에 평행한 직선이 밑이 같은 두 지수함수의 그래프와 만나는 두 점 사이의 거리가 늘 같은 까닭이 이것이다.'] },
        { k: 'walk', h: '세우지 않는 옮긴 곡선의 식', q: '곡선 ' + NB('y = ' + XLG('2', 'x')) + ' 를 x축의 방향으로 3 만큼, y축의 방향으로 3 만큼 평행이동한 곡선을 y = g(x) 라 하자. 직선 y = x − 1 이 곡선 ' + NB('y = ' + XLG('2', 'x')) + ' 와 만나는 두 점을 ' + XUP('A') + ', ' + XUP('B') + ', 곡선 y = g(x) 와 만나는 두 점을 ' + XUP('C') + ', ' + XUP('D') + ' 라 할 때, 선분 ' + XUP('BC') + ' 의 길이는? (단, 네 점의 x좌표는 ' + XUP('A') + ', ' + XUP('B') + ', ' + XUP('C') + ', ' + XUP('D') + ' 의 순서로 커진다.)',
          steps: [[XUP('A') + '(1, 0), ' + XUP('B') + '(2, 1)', NB(XLG('2', 'x') + ' = x − 1') + ' 에 작은 자연수를 넣는다. x = 1 이면 양쪽이 0, x = 2 이면 양쪽이 1 이다.'],
            ['옮긴 방향의 기울기는 1', 'x축의 방향으로 3 만큼, y축의 방향으로 3 만큼 평행이동했다. 직선 y = x − 1 의 기울기와 같다. 그래서 이 직선은 같은 평행이동으로 옮겨도 그대로이고, 곡선과 직선이 만나는 점은 옮긴 곡선과 직선이 만나는 점으로 간다.'],
            [XUP('C') + '(4, 3), ' + XUP('D') + '(5, 4)', XUP('A') + ', ' + XUP('B') + ' 를 x축의 방향으로 3 만큼, y축의 방향으로 3 만큼 평행이동한다. g(x) 의 식은 쓰지 않는다.', X1G.slg],
            [NB(XUP('BC') + ' = 2' + rt('2')), XUP('B') + '(2, 1) 에서 ' + XUP('C') + '(4, 3) 까지 x좌표의 차가 2 다. 기울기가 1 인 직선 위의 길이는 x좌표의 차의 ' + rt('2') + ' 배다.']], a: '2' + rt('2'),
          ask: ['선분 ' + XUP('AD') + ' 의 길이는?', 'x좌표의 차가 4 이므로 4' + rt('2') + ' 다.'] },
        { k: 'walk', h: '기울기가 1 이 아닌 직선', q: '곡선 ' + NB('y = ' + pw('2', 'x')) + ' 위의 점 ' + XUP('A') + '(1, 2) 를 지나고 기울기가 ' + NB(fr('1', '2')) + ' 인 직선이 곡선 ' + NB('y = ' + pw('2', 'x − 2') + ' + 1') + ' 과 제1사분면에서 만나는 점을 ' + XUP('B') + ' 라 할 때, 삼각형 ' + XUP('OAB') + ' 의 넓이는? (단, ' + XUP('O') + ' 는 원점이다.)',
          steps: [['옮긴 방향의 기울기는 ' + NB(fr('1', '2')), NB('y = ' + pw('2', 'x − 2') + ' + 1') + ' 은 ' + NB('y = ' + pw('2', 'x')) + ' 을 x축의 방향으로 2 만큼, y축의 방향으로 1 만큼 평행이동한 것이다. 직선의 기울기와 같다. 그래서 이 직선은 같은 평행이동으로 옮겨도 그대로이고, 곡선과 직선이 만나는 점은 옮긴 곡선과 직선이 만나는 점으로 간다.'],
            [XUP('B') + '(3, 3)', XUP('A') + '(1, 2) 를 x축의 방향으로 2 만큼, y축의 방향으로 1 만큼 평행이동한다. 직선의 방정식과 곡선의 식을 같다고 놓고 풀지 않는다.'],
            ['직선 ' + XUP('AB') + ' 의 y절편은 ' + NB(fr('3', '2')), XUP('A') + '(1, 2) 에서 왼쪽으로 1 가면 ' + NB(fr('1', '2')) + ' 내려간다.', X1G.slh],
            [NB(fr('1', '2') + ' × ' + fr('3', '2') + ' × (3 − 1) = ' + fr('3', '2')), 'y절편인 점과 ' + XUP('O') + ' 를 이은 선분을 밑변으로 본다. 밑변이 같고 높이가 3, 1 인 두 삼각형의 넓이의 차다.']], a: fr('3', '2'),
          ask: ['선분 ' + XUP('AB') + ' 의 길이는?', NB(rt(sq('2') + ' + ' + sq('1')) + ' = ' + rt('5')) + ' 다. 옮긴 거리와 같다.'] },
        { k: 'trap', h: '기울기가 다른 직선에 쓰는 실수',
          f: X1G.slbad,
          bad: '직선 ' + NB('y = −x + 3') + ' 이 곡선 ' + NB('y = ' + pw('2', 'x')) + ' 과 점 (1, 2) 에서 만나므로, 곡선 ' + NB('y = ' + pw('2', 'x − 2') + ' + 2') + ' 와는 점 (3, 4) 에서 만난다고 본다.',
          good: '(3, 4) 는 옮긴 곡선 위에 있지만 직선 ' + NB('y = −x + 3') + ' 위에는 없다. 직선도 같이 옮겨져 점선으로 그린 ' + NB('y = −x + 7') + ' 이 되기 때문이다. 교점을 그대로 옮길 수 있는 것은 직선의 기울기가 옮긴 방향과 같을 때뿐이다. 여기서는 옮긴 방향의 기울기가 1, 직선의 기울기가 −1 이다.' }
      ] },
    { id: 'gap', n: '지수함수는 비, 로그함수는 차', s: '기울기와 길이를 x좌표의 차와 y좌표의 차로 나눈다', ty: [], chk: [],
      gist: { f: X1G.gp, box: [NB('y = ' + pw('a', 'x')) + ' : x좌표의 차가 d 인 두 점의 y좌표의 비는 ' + NB(pw('a', 'd')), NB('y = ' + XLG('a', 'x')) + ' : x좌표의 비가 r 인 두 점의 y좌표의 차는 ' + NB(XLG('a', 'r'))], t: ['기울기와 길이가 주어지면 x좌표의 차와 y좌표의 차로 나누어 이 성질에 넣는다.'] },
      cards: [
        { k: 'see', h: 'x좌표가 1 커질 때마다 y좌표는 2배',
          t0: ['곡선 ' + NB('y = ' + pw('2', 'x')) + ' 위에서 x좌표가 0, 1, 2, 3 인 점의 y좌표는 1, 2, 4, 8 이다.'],
          f: X1U.gp0, ctl: { k: 'slide', min: 0, max: 2, step: 0.5, v: 1, name: '점 A 의 x좌표 t', lab: function (v) { return 't = ' + X1N(v); } }, cap: X1U.gp0c,
          t: ['어디서 시작하든 x좌표가 1 커지면 y좌표는 2배, x좌표가 2 커지면 y좌표는 4배가 된다. 막대로 점 ' + XUP('A') + ' 를 옮겨 확인한다. ' + NB(pw('2', 't + d') + ' = ' + pw('2', 't') + ' × ' + pw('2', 'd')) + ' 이기 때문이다.', '그래서 지수함수의 그래프 위의 두 점은 <b>x좌표의 차</b>만 알면 <b>y좌표의 비</b>가 정해진다. 로그함수는 거꾸로다. x좌표의 비만 알면 y좌표의 차가 정해진다.'] },
        { k: 'rule', h: '차와 비를 바꿔 읽기',
          f: X1G.gpt,
          rows: [[NB('y = ' + pw('a', 'x')), 'x좌표의 차가 d 이면 y좌표의 비는 ' + NB(pw('a', 'd'))], [NB('y = ' + XLG('a', 'x')), 'x좌표의 비가 r 이면 y좌표의 차는 ' + NB(XLG('a', 'r'))]], rh: ['곡선', '곡선 위의 두 점'],
          box: ['두 점을 지나는 직선의 기울기가 m, 두 점 사이의 거리가 L 이면', 'x좌표의 차 ' + NB('d = ' + fr('L', rt('1 + ' + sq('m')))) + ', y좌표의 차 md'],
          t: ['기울기와 길이는 직각삼각형의 두 변으로 바꾼다. 그림처럼 기울기가 2 이고 길이가 ' + rt('5') + ' 이면 x좌표의 차가 1, y좌표의 차가 2 다.', '지수함수에서는 y좌표의 차를 ' + NB(pw('a', 't + d') + ' − ' + pw('a', 't') + ' = ' + pw('a', 't') + '(' + pw('a', 'd') + ' − 1)') + ' 로 묶는다. x좌표의 차 d 를 알면 괄호 안이 수가 된다.'] },
        { k: 'walk', h: '기울기와 길이에서 찾는 점', q: '곡선 ' + NB('y = ' + pw('2', 'x')) + ' 위의 두 점 ' + XUP('A') + ', ' + XUP('B') + ' 를 지나는 직선의 기울기가 3 이고 ' + NB(XUP('AB') + ' = 2' + rt('10')) + ' 일 때, 점 ' + XUP('A') + ' 의 y좌표는? (단, ' + XUP('A') + ' 의 x좌표가 ' + XUP('B') + ' 의 x좌표보다 작다.)',
          steps: [['x좌표의 차 2, y좌표의 차 6', '기울기가 3 이면 x좌표의 차가 1 일 때 y좌표의 차가 3 이고, 그때 두 점 사이의 거리가 ' + rt('10') + ' 이다. 거리가 2' + rt('10') + ' 이므로 모두 2배다.'],
            [NB(pw('2', 't + 2') + ' − ' + pw('2', 't') + ' = 6'), XUP('A') + ' 의 x좌표를 t 라 하면 ' + XUP('B') + ' 의 x좌표는 t + 2 다. y좌표의 차가 6 이다.', X1G.gpa],
            [NB('3 × ' + pw('2', 't') + ' = 6'), 'x좌표가 2 커지면 y좌표는 4배가 된다. 4배에서 1배를 빼면 3배다.'],
            [NB(pw('2', 't') + ' = 2'), XUP('A') + ' 의 y좌표가 바로 ' + NB(pw('2', 't')) + ' 다. t 를 구하지 않아도 된다.']], a: '2',
          ask: ['점 ' + XUP('B') + ' 의 좌표는?', 't = 1 이므로 ' + XUP('B') + '(3, 8) 이다. 기울기는 ' + NB(fr('8 − 2', '3 − 1') + ' = 3') + ' 이다.'] },
        { k: 'walk', h: '로그함수에서 놓는 비', q: '곡선 ' + NB('y = ' + XLG('2', 'x')) + ' 위의 두 점 ' + XUP('A') + ', ' + XUP('B') + ' 를 지나는 직선의 기울기가 ' + NB(fr('1', '3')) + ' 이고 ' + NB(XUP('AB') + ' = 2' + rt('10')) + ' 일 때, 점 ' + XUP('B') + ' 의 x좌표는? (단, ' + XUP('A') + ' 의 x좌표가 ' + XUP('B') + ' 의 x좌표보다 작다.)',
          steps: [['x좌표의 차 6, y좌표의 차 2', '기울기가 ' + NB(fr('1', '3')) + ' 이면 x좌표의 차가 3 일 때 y좌표의 차가 1 이고, 그때 두 점 사이의 거리가 ' + rt('10') + ' 이다. 거리가 2' + rt('10') + ' 이므로 모두 2배다.'],
            [XUP('B') + ' 의 x좌표는 ' + XUP('A') + ' 의 x좌표의 4배', 'y좌표의 차가 2 다. 로그함수에서 y좌표의 차가 2 이면 x좌표의 비는 ' + NB(pw('2', '2') + ' = 4') + ' 다.', X1G.gpl],
            ['4t − t = 6', XUP('A') + ' 의 x좌표를 t 라 하면 ' + XUP('B') + ' 의 x좌표는 4t 이고, 두 값의 차가 6 이다.'],
            ['t = 2, 4t = 8', '']], a: '8',
          ask: ['두 점의 좌표는?', XUP('A') + '(2, 1), ' + XUP('B') + '(8, 3) 이다.'] },
        { k: 'rule', h: '직선 x = t, 직선 y = t 위에서 재는 비',
          f: X1U.gv, ctl: { k: 'slide', min: 2, max: 7, step: 1, v: 4, name: '직선 x = t 의 t', lab: function (v) { return 't = ' + v; } }, cap: X1U.gvc,
          rows: [[NB('y = ' + pw('a', 'x') + ',') + ' ' + NB('y = k × ' + pw('a', 'x')), '직선 x = t 위에서 y좌표의 비가 1 : k'], [NB('y = ' + XLG('a', 'x') + ',') + ' ' + NB('y = ' + XLG('a', 'kx')), '직선 x = t 위에서 y좌표의 차가 ' + NB(XLG('a', 'k'))], [NB('y = ' + XLG('2', 'x') + ',') + ' ' + NB('y = ' + XLG('4', 'x')), '직선 x = t 위에서 y좌표의 비가 2 : 1'], [NB('y = ' + pw('2', 'x') + ',') + ' ' + NB('y = ' + pw('4', 'x')), '직선 y = t 위에서 x좌표의 비가 2 : 1']], rh: ['두 곡선', '어디서 재어도 같은 것'],
          t: [NB(XLG('4', 'x') + ' = ' + fr('1', '2') + XLG('2', 'x')) + ' 이므로 x 의 값이 같을 때 ' + NB(XLG('4', 'x')) + ' 의 값은 늘 ' + NB(XLG('2', 'x')) + ' 의 값의 절반이다. x = 2 일 때 1 과 ' + NB(fr('1', '2')) + ', x = 4 일 때 2 와 1 이다. 막대로 t 를 바꾸어 확인한다.', '넷째 줄의 까닭: ' + NB(pw('4', 'x') + ' = ' + pw('2', '2x')) + ' 이다. y좌표가 같으려면 ' + NB('y = ' + pw('2', 'x')) + ' 쪽의 x좌표가 2배이어야 한다.', '밑이 서로 거듭제곱인 두 곡선이 나오면 밑을 하나로 맞추고 이 비부터 적는다. 두 로그함수의 그래프는 점 (1, 0) 에서, 두 지수함수의 그래프는 점 (0, 1) 에서 만난다.'] },
        { k: 'walk', h: '직선 x = t 가 잘리는 길이', q: '직선 x = t (t &gt; 1) 가 두 곡선 ' + NB('y = ' + XLG('2', 'x') + ',') + ' ' + NB('y = ' + XLG('4', 'x')) + ' 와 만나는 점을 각각 ' + XUP('A') + ', ' + XUP('B') + ' 라 하자. ' + NB(XUP('AB') + ' = ' + fr('3', '2')) + ' 일 때, t 의 값은?',
          steps: [[XUP('B') + ' 의 y좌표는 ' + XUP('A') + ' 의 y좌표의 절반', NB(XLG('4', 't') + ' = ' + fr('1', '2') + XLG('2', 't')) + ' 다.'],
            [NB(XUP('AB') + ' = ' + fr('1', '2') + XLG('2', 't')), 't &gt; 1 이면 두 값이 모두 양수이고 ' + XUP('A') + ' 가 위에 있다. 전체에서 절반을 빼면 절반이 남는다.', X1GPV(1)],
            [NB(XLG('2', 't') + ' = 3'), '절반이 ' + NB(fr('3', '2')) + ' 다.'],
            ['t = 8', '']], a: '8',
          ask: ['직선 x = t 가 x축과 만나는 점을 ' + XUP('C') + ' 라 하면 ' + XUP('AB') + ' : ' + XUP('BC') + ' 는?', '1 : 1 이다. ' + XUP('B') + ' 가 선분 ' + XUP('AC') + ' 의 중점이다. t 의 값과 관계없다.'] },
        { k: 'trap', h: '로그함수에서 차를 쓰는 실수',
          f: X1G.gpbad,
          bad: '곡선 ' + NB('y = ' + XLG('2', 'x')) + ' 위에서 x좌표가 1 씩 커지면 y좌표도 같은 양만큼씩 커진다고 본다.',
          good: 'x좌표가 1, 2, 3, 4 일 때 y좌표는 0, 1, ' + NB(XLG('2', '3')) + ', 2 다. 1 에서 2 로 갈 때는 1 이 커지지만 2 에서 3 으로 갈 때는 약 0.58 만 커진다. 같은 양만큼 커지는 것은 x좌표가 <b>같은 배</b>가 될 때다. x좌표가 1, 2, 4, 8 로 2배씩 커지면 y좌표는 0, 1, 2, 3 으로 1 씩 커진다.' }
      ] },
    { id: 'asym', n: '점근선으로 읽는 지수함수와 로그함수', s: '곡선이 닿지 못하는 직선에서 개수와 범위가 갈린다', ty: [], chk: [],
      gist: { f: X1AS(1), box: ['곡선 ' + NB('y = ' + pw('a', 'x − m') + ' + n') + ' 위의 점에서 점근선 y = n 까지의 거리는 ' + pw('a', 'x − m') + ' 이다', '곡선은 점근선에 닿지 않는다: 값의 범위에서 점근선 쪽 끝에는 등호가 없다'], t: ['직선 y = k 와 만나는 점의 개수, 함숫값 가운데 정수의 개수, 두 곡선 위의 점 사이의 거리가 모두 점근선의 위치에서 정해진다.'] },
      cards: [
        { k: 'hook', h: '곡선 위의 점에서 점근선까지의 거리',
          t0: ['곡선 ' + NB('y = ' + pw('2', 'x − 1') + ' + 1') + ' 의 점근선은 직선 y = 1 이다. 곡선 위의 점 ' + XUP('P') + ' 에서 점근선에 내린 수선의 발을 ' + XUP('H') + ' 라 하면, 선분 ' + XUP('PH') + ' 의 길이는 점 ' + XUP('P') + ' 의 y좌표에서 1 을 뺀 값 ' + pw('2', 'x − 1') + ' 이다.'],
          f: X1U2.as0, ctl: { k: 'slide', min: -2, max: 3, step: 1, v: 1, name: '점 P 의 x좌표', lab: function (v) { return 'x = ' + X1N(v); } }, cap: X1U2.as0c,
          t: ['막대로 점 ' + XUP('P') + ' 를 옮겨 본다. x좌표가 1, 0, −1, −2 일 때 선분 ' + XUP('PH') + ' 의 길이는 1, ' + NB(fr('1', '2')) + ', ' + NB(fr('1', '4')) + ', ' + NB(fr('1', '8')) + ' 이다. x좌표가 1 작아질 때마다 절반이 된다.', 'x = −9 이면 이 길이는 ' + NB(fr('1', '1024')) + ' 이다. 점 ' + XUP('P') + ' 가 아무리 왼쪽으로 가도 길이는 양수로 남는다. 한없이 작아지지만 0 이 되지는 않는다. 이렇게 곡선이 한없이 가까워지는 직선이 점근선이다.', '그래서 곡선은 점근선보다 위쪽에만 있고, 치역은 {y | y &gt; 1} 이다. 1 은 들어가지 않는다.'] },
        { k: 'rule', h: '점근선에서 떨어진 거리로 쓰기',
          f: X1U2.as1, ctl: { k: 'slide', min: -1, max: 2, step: 1, v: 1, name: '직선 y = k 의 k', lab: function (v) { return 'k = ' + X1N(v); } }, cap: X1U2.as1c,
          rows: [[NB('y = ' + pw('a', 'x − m') + ' + n'), '점근선 y = n 에서 위쪽으로 ' + pw('a', 'x − m')], [NB('y = −' + pw('a', 'x − m') + ' + n'), '점근선 y = n 에서 아래쪽으로 ' + pw('a', 'x − m')], [NB('y = ' + XLG('a', '(x − p)')), 'y좌표가 k 인 점은 점근선 x = p 에서 오른쪽으로 ' + pw('a', 'k')], [NB('y = ' + XLG('a', '(p − x)')), 'y좌표가 k 인 점은 점근선 x = p 에서 왼쪽으로 ' + pw('a', 'k')]], rh: ['곡선', '곡선 위의 점이 점근선에서 떨어진 거리'],
          box: ['지수함수의 그래프는 점근선의 위아래 가운데 한쪽에만, 로그함수의 그래프는 점근선의 좌우 가운데 한쪽에만 있다', '이 거리는 언제나 양수다. 0 이 되는 점은 없다'],
          t: ['그림은 두 곡선 ' + NB('y = ' + XLG('3', '(x + 1)') + ',') + ' ' + NB('y = ' + XLG('3', '(9 − x)')) + ' 와 직선 y = k 다. 직선 y = k 가 곡선 ' + NB('y = ' + XLG('3', '(x + 1)')) + ' 과 만나는 점 ' + XUP('A') + ' 는 점근선 x = −1 에서 오른쪽으로 ' + pw('3', 'k') + ' 만큼, 곡선 ' + NB('y = ' + XLG('3', '(9 − x)')) + ' 와 만나는 점 ' + XUP('B') + ' 는 점근선 x = 9 에서 왼쪽으로 ' + pw('3', 'k') + ' 만큼 떨어져 있다. 막대로 k 를 바꾸어 확인한다.',
            '로그함수의 두 줄은 로그의 정의를 그대로 옮긴 것이다. ' + NB(XLG('a', '(x − p)') + ' = k') + ' 이면 ' + NB('x − p = ' + pw('a', 'k')) + ' 이고, x − p 는 점근선 x = p 에서 그 점까지의 거리다. 진수가 p − x 이면 점은 점근선의 왼쪽에 있고, 거리는 p − x 다.',
            '평행이동한 곡선 위의 점의 좌표를 그대로 쓰면 m, n, p 가 식에 남는다. 점근선에서 떨어진 거리로 쓰면 거듭제곱 하나로 줄어든다.',
            '로그함수의 그래프에는 k 가 어떤 실수이든 y좌표가 k 인 점이 꼭 하나 있다. 그래서 x축에 평행한 직선과 언제나 한 점에서 만난다. 지수함수의 그래프는 직선 y = k 가 점근선과 겹치거나 점근선을 사이에 두고 곡선의 반대쪽에 있으면 그 직선과 만나지 않는다.'] },
        { k: 'rule', h: '곡선을 옮기면 점근선도 옮겨진다',
          t0: ['점근선은 직선이다. 곡선을 평행이동하거나 대칭이동하면 점근선도 똑같이 옮겨진다. 곡선의 식을 다시 구하기 전에 직선 하나를 먼저 옮긴다.'],
          rows: [['x축의 방향으로 m 만큼 평행이동', 'y = q 는 그대로<br>x = p 는 x = p + m'], ['y축의 방향으로 n 만큼 평행이동', 'y = q 는 y = q + n<br>x = p 는 그대로'], ['x축에 대하여 대칭이동', 'y = q 는 y = −q<br>x = p 는 그대로'], ['y축에 대하여 대칭이동', 'y = q 는 그대로<br>x = p 는 x = −p'], ['직선 y = x 에 대하여 대칭이동', 'y = q 는 x = q<br>x = p 는 y = p']], rh: ['옮기는 방법', '점근선 y = q, x = p'],
          f: X1AS(5),
          box: ['그래프는 세 가지로 그린다', '점근선, 지나는 점 하나, 증가 또는 감소'],
          t: ['지나는 점은 지수가 0 이 되는 x 에서 잡는다. 그림의 곡선 ' + NB('y = −' + pw('2', 'x − 1') + ' + 4') + ' 는 x = 1 에서 점근선 y = 4 보다 1 만큼 아래인 점 (1, 3) 을 지난다. 로그함수의 그래프는 진수가 1 이 되는 x 에서 잡는다.',
            '증가와 감소는 밑과 부호로 정한다. ' + pw('2', 'x − 1') + ' 은 증가하고, 앞에 − 가 붙었으므로 이 곡선은 감소한다. 왼쪽으로 갈수록 점근선에 가까워진다.',
            '이 세 가지가 있으면 좌표축과 만나는 점이 어디쯤인지, 어느 사분면을 지나는지가 보인다. 그림의 곡선은 x축과 점 (3, 0) 에서 만난다. ' + NB(pw('2', 'x − 1') + ' = 4') + ' 인 x 가 3 이기 때문이다.'] },
        { k: 'walk', h: '기본 · 지나는 사분면과 지나지 않는 사분면', q: '함수 ' + NB('y = −' + pw('2', 'x + 2') + ' + k') + ' 의 그래프가 제2사분면은 지나고 제1사분면은 지나지 않도록 하는 정수 k 의 개수는?',
          f: X1U2.as3, ctl: { k: 'slide', min: -1, max: 6, step: 1, v: 2, name: 'k 의 값', lab: function (v) { return 'k = ' + X1N(v); } }, cap: X1U2.as3c,
          steps: [['점근선 y = k, y절편 k − 4, 감소', '그래프를 그리는 세 가지다. x = 0 을 넣으면 ' + NB('−' + pw('2', '2') + ' + k = k − 4') + ' 다. 곡선은 점근선보다 아래에 있고, 왼쪽으로 갈수록 점근선에 가까워진다.'],
            ['제2사분면을 지난다: k &gt; 0', 'x &lt; 0 에서 함숫값은 k − 4 보다 크고 k 보다 작은 모든 실수다. 이 가운데 양수가 있어야 한다. k = 0 이면 곡선 전체가 x축보다 아래에 있다. 점근선이 x축이어도 곡선은 거기에 닿지 않는다.'],
            ['제1사분면을 지나지 않는다: k − 4 ≤ 0', 'x &gt; 0 에서 함숫값은 k − 4 보다 작다. 모두 0 이하이면 된다. k = 4 이면 곡선이 원점을 지나는데, 좌표축 위의 점은 어느 사분면에도 속하지 않는다.'],
            ['0 &lt; k ≤ 4', '정수 k 는 1, 2, 3, 4 다.']], a: '4',
          ask: ['두 끝의 등호가 다른 까닭은?', 'k = 0 은 점근선이 x축과 겹치는 때다. 곡선은 점근선에 닿지 못하므로 제2사분면에 들어가지 못한다. k = 4 는 곡선이 원점을 지나는 때다. 원점은 곡선이 실제로 지나는 점이지만 어느 사분면에도 속하지 않는다. 끝마다 그 값을 식에 넣어 확인한다. 막대를 k = 0, k = 4 에 놓고 그림으로도 본다.'] },
        { k: 'walk', h: '기본 · 역함수의 점근선', q: '함수 ' + NB('f(x) = ' + pw('2', 'x − 2') + ' + 3') + ' 의 역함수를 g(x) 라 하자. 곡선 y = g(x) 의 점근선이 곡선 y = f(x) 와 만나는 점의 y좌표는?',
          f: X1AS(7),
          steps: [['곡선 y = f(x) 의 점근선은 y = 3', 'x 의 값이 한없이 작아지면 ' + pw('2', 'x − 2') + ' 의 값이 0 에 한없이 가까워지므로, 곡선은 직선 y = 3 에 한없이 가까워진다.'],
            ['곡선 y = g(x) 의 점근선은 x = 3', '역함수의 그래프는 직선 y = x 에 대하여 대칭이동한 것이다. 점근선도 함께 옮겨져 x 와 y 가 바뀐다. g(x) 의 식은 구하지 않는다.'],
            [NB('f(3) = ' + pw('2', '1') + ' + 3 = 5'), '직선 x = 3 과 곡선 y = f(x) 가 만나는 점은 x = 3 을 넣으면 나온다.']], a: '5',
          ask: ['곡선 y = g(x) 가 x축과 만나는 점의 x좌표는?', 'g(x) = 0 이면 x = f(0) 이다. ' + NB('f(0) = ' + pw('2', '−2') + ' + 3 = ' + fr('13', '4')) + ' 이다. 점근선 x = 3 의 바로 오른쪽이다.'] },
        { k: 'rule', h: '절댓값을 씌운 곡선과 직선 y = k',
          t0: ['b &gt; 0 일 때 곡선 ' + NB('y = |' + pw('a', 'x') + ' − b|') + ' 는 곡선 ' + NB('y = ' + pw('a', 'x') + ' − b') + ' 에서 x축보다 아래에 있는 부분을 x축에 대하여 대칭이동한 것이다. 이때 점근선 y = −b 도 y = b 로 옮겨진다.'],
          f: X1U2.as5, ctl: { k: 'slide', min: -0.5, max: 3, step: 0.5, v: 1, name: '직선 y = k 의 k', lab: function (v) { return 'k = ' + X1N(v); } }, cap: X1U2.as5c,
          box: ['곡선 ' + NB('y = |' + pw('a', 'x') + ' − b|') + ' 에서 x축에 대하여 대칭이동한 부분은 직선 y = b 에 닿지 못한다', '직선 y = b 와는 <b>한 점</b>에서만 만난다'],
          rows: [['k &lt; 0', '0'], ['k = 0', '1'], ['0 &lt; k &lt; b', '2'], ['k ≥ b', '1']], rh: ['k 의 값', '직선 y = k 와 만나는 점의 개수'],
          t: ['그림은 a = 2, b = 2 일 때의 곡선 ' + NB('y = |' + pw('2', 'x') + ' − 2|') + ' 다. 막대로 k 를 바꾸어 직선 y = k 와 만나는 점의 개수를 센다.', '대칭이동한 부분 위의 점의 y좌표는 0 보다 크고 b 보다 작다. 나머지 부분 위의 점의 y좌표는 0 이상인 모든 실수다. 그래서 직선 y = k 가 두 부분과 모두 만나는 것은 0 &lt; k &lt; b 일 때뿐이다.'] },
        { k: 'walk', h: '기본 · 두 점에서 만나는 직선 y = k', q: '곡선 ' + NB('y = |' + pw('3', 'x − 1') + ' − 6|') + ' 과 직선 y = k 가 서로 다른 두 점에서 만나도록 하는 자연수 k 의 개수는?',
          steps: [['대칭이동한 부분의 점근선은 y = 6', '곡선 ' + NB('y = ' + pw('3', 'x − 1') + ' − 6') + ' 에서 x축보다 아래에 있는 부분을 x축에 대하여 대칭이동하면 점근선 y = −6 도 y = 6 으로 옮겨진다. 지수의 x − 1 은 x축의 방향으로 평행이동한 것이어서 점근선을 바꾸지 않는다.', X1U2.as6s],
            ['0 &lt; k &lt; 6', '직선 y = k 가 대칭이동한 부분과도, 나머지 부분과도 만나는 k 의 값의 범위다. 그림은 k = 3 일 때다.'],
            ['k = 6 이면 한 점', NB(pw('3', 'x − 1') + ' − 6 = −6') + ' 이면 ' + NB(pw('3', 'x − 1') + ' = 0') + ' 인데, 이런 x 는 없다. ' + NB(pw('3', 'x − 1') + ' − 6 = 6') + ' 에서만 점이 하나 나온다.'],
            ['k = 1, 2, 3, 4, 5', '자연수는 5개다.']], a: '5',
          ask: ['한 점에서만 만나도록 하는 10 이하의 자연수 k 의 개수는?', 'k ≥ 6 일 때다. 6, 7, 8, 9, 10 의 5개다. 6 은 이쪽에 들어간다.'] },
        { k: 'walk', h: '기본 · 두 점근선 사이의 거리', q: '직선 y = k 가 두 곡선 ' + NB('y = ' + XLG('3', '(x + 1)') + ',') + ' ' + NB('y = ' + XLG('3', '(9 − x)')) + ' 와 만나는 점을 각각 ' + XUP('A') + ', ' + XUP('B') + ' 라 하자. 선분 ' + XUP('AB') + ' 의 길이가 8 이 되도록 하는 모든 실수 k 의 값의 합은?',
          steps: [['점근선은 x = −1, x = 9', '진수가 0 이 되는 x 의 값에서 정한다. 두 곡선은 두 직선 x = −1, x = 9 사이에만 있고, 두 직선 사이의 거리는 10 이다.', X1AS(2)],
            ['두 점 모두 점근선에서 ' + pw('3', 'k') + ' 만큼 떨어져 있다', NB(XLG('3', '(x + 1)') + ' = k') + ' 에서 ' + NB('x + 1 = ' + pw('3', 'k')) + ' 이다. 점 ' + XUP('A') + ' 는 직선 x = −1 에서 오른쪽으로 ' + pw('3', 'k') + ' 만큼 떨어져 있다. ' + NB(XLG('3', '(9 − x)') + ' = k') + ' 에서 ' + NB('9 − x = ' + pw('3', 'k')) + ' 이다. 점 ' + XUP('B') + ' 는 직선 x = 9 에서 왼쪽으로 ' + pw('3', 'k') + ' 만큼 떨어져 있다.'],
            [NB('|10 − 2 × ' + pw('3', 'k') + '| = 8'), '점 ' + XUP('A') + ' 의 x좌표는 ' + NB('−1 + ' + pw('3', 'k')) + ', 점 ' + XUP('B') + ' 의 x좌표는 ' + NB('9 − ' + pw('3', 'k')) + ' 다. 두 x좌표의 차 ' + NB('10 − 2 × ' + pw('3', 'k')) + ' 에 절댓값을 씌운 것이 선분 ' + XUP('AB') + ' 의 길이다. k 가 커지면 점 ' + XUP('A') + ' 가 점 ' + XUP('B') + ' 보다 오른쪽에 오므로 절댓값이 필요하다.'],
            [NB(pw('3', 'k') + ' = 1') + ' 또는 ' + NB(pw('3', 'k') + ' = 9'), NB('10 − 2 × ' + pw('3', 'k')) + ' 의 값이 8 또는 −8 이다.'],
            ['k = 0 또는 k = 2', '합은 2 다.']], a: '2',
          ask: ['두 곡선이 만나는 점의 x좌표는?', '두 점이 겹치는 때이므로 ' + NB('2 × ' + pw('3', 'k') + ' = 10') + ' 이다. x좌표는 −1 + 5 = 4 로, 두 점근선의 한가운데다. 두 곡선은 직선 x = 4 에 대하여 대칭이다.'] },
        { k: 'see', h: '이어 붙인 그래프의 끝은 세 가지',
          t0: ['함수 f(x) 가 x ≤ 2 에서는 ' + NB(pw('2', 'x') + ' + 1') + ', x &gt; 2 에서는 ' + pw('2', '5 − x') + ' 이라 하자. 그래프는 x ≤ 2 인 부분과 x &gt; 2 인 부분으로 나뉜다. 두 부분의 끝은 모두 네 곳이고, 끝의 종류는 세 가지다.'],
          f: X1U2.as8, ctl: { k: 'tabs', o: ['첫째 끝', '둘째 끝', '셋째 끝', '넷째 끝'], v: 0 }, cap: X1U2.as8c,
          rows: [['첫째: 점근선 y = 1 쪽 끝', '1 은 함숫값이 아니다'], ['둘째: x = 2 가 들어가는 끝', 'f(2) = 5 는 함숫값이다'], ['셋째: x = 2 가 빠지는 끝', '8 은 함숫값이 아니다'], ['넷째: 점근선 y = 0 쪽 끝', '0 은 함숫값이 아니다']], rh: ['끝', '끝의 y좌표'],
          t: ['단추를 누르면 네 끝이 차례로 붉게 나타난다. x ≤ 2 인 부분에서 함숫값은 1 보다 크고 5 이하인 모든 실수다. x &gt; 2 인 부분에서 함숫값은 0 보다 크고 8 보다 작은 모든 실수다.', '끝이 열려 있는지 닫혀 있는지는 그 끝의 y좌표가 <b>실제로 함숫값인지</b>로 정한다. 점근선 쪽은 언제나 열려 있다. 구간의 끝은 부등호에 등호가 있는 쪽만 닫혀 있다.', '그림에서 속이 찬 점 (2, 5) 는 함숫값인 끝, 속이 빈 점 (2, 8) 은 함숫값이 아닌 끝이다. x &gt; 2 일 때의 식 ' + pw('2', '5 − x') + ' 에 2 를 넣은 값이 8 이지만, f(2) 는 x ≤ 2 일 때의 식으로 정한다.'] },
        { k: 'walk', h: '고난도 · 두 식을 이은 함수와 직선 y = t', q: '함수 ' + NB('f(x) = ' + XCS([[pw('2', 'x') + ' + 1', '(x ≤ 2)'], [pw('2', '5 − x'), '(x &gt; 2)']])) + ' 에 대하여 방정식 f(x) = t 의 서로 다른 실근의 개수가 2 가 되도록 하는 정수 t 의 개수는?',
          f: X1AS(8),
          steps: [['x ≤ 2 인 부분: 1 &lt; f(x) ≤ 5', 'x ≤ 2 에서 증가한다. 점근선 y = 1 쪽은 열려 있고 f(2) = 5 쪽은 닫혀 있다.'],
            ['x &gt; 2 인 부분: 0 &lt; f(x) &lt; 8', 'x &gt; 2 에서 감소한다. x = 2 는 빠져 있으므로 8 쪽이 열려 있고, 점근선 y = 0 쪽도 열려 있다.'],
            ['부분마다 직선 y = t 와 많아야 한 점에서 만난다', 'x ≤ 2 인 부분에서는 증가만 하고, x &gt; 2 인 부분에서는 감소만 한다. 한 부분 안에서 같은 함숫값이 두 번 나오지 않는다.'],
            ['1 &lt; t ≤ 5', '실근이 2개이려면 직선 y = t 가 두 부분과 모두 만나야 한다. t 가 두 범위에 함께 들어가야 한다.'],
            ['t = 2, 3, 4, 5', 't = 1 이면 직선 y = t 가 점근선 y = 1 과 겹쳐 x ≤ 2 인 부분과 만나지 않으므로 빠지고, t = 5 는 f(2) 라서 들어간다.']], a: '4',
          ask: ['실근이 1개가 되도록 하는 정수 t 의 개수는?', '직선 y = t 가 한 부분과만 만나는 때다. 0 &lt; t ≤ 1 이거나 5 &lt; t &lt; 8 일 때이므로 t = 1, 6, 7 의 3개다. 8 은 함숫값이 아니므로 t = 8 이면 실근이 없다.'] },
        { k: 'walk', h: '고난도 · 함숫값 가운데 정수의 개수', q: '실수 k 에 대하여 x ≤ k 에서 함수 ' + NB('f(x) = ' + pw('2', 'x − 1') + ' + 3') + ' 의 함숫값 가운데 정수인 것의 개수가 4 가 되도록 하는 k 의 값의 범위는 α ≤ k &lt; β 이다. ' + NB(pw('2', 'α') + ' + ' + pw('2', 'β')) + ' 의 값은?',
          steps: [['3 &lt; f(x) ≤ f(k)', '점근선이 y = 3 이고 함수가 증가한다. x ≤ k 에서 함숫값은 3 보다 크고 f(k) 이하인 모든 실수다. 3 은 들어가지 않는다.', X1AS(3)],
            ['정수는 4, 5, 6, 7', '3 보다 큰 정수부터 차례로 4개다.'],
            ['7 ≤ f(k) &lt; 8', 'f(k) 가 7 이상이어야 7 이 들어가고, 8 보다 작아야 8 이 들어가지 않는다.'],
            [NB('4 ≤ ' + pw('2', 'k − 1') + ' &lt; 5'), '각 변에서 3 을 뺀다. ' + pw('2', 'k − 1') + ' 은 점 (k, f(k)) 에서 점근선 y = 3 까지의 거리다.'],
            [NB('8 ≤ ' + pw('2', 'k') + ' &lt; 10'), NB(pw('2', 'k − 1') + ' = ' + fr(pw('2', 'k'), '2')) + ' 이므로 각 변에 2 를 곱한다. ' + NB(pw('2', 'α') + ' = 8,') + ' ' + NB(pw('2', 'β') + ' = 10') + ' 이다.'],
            ['8 + 10 = 18', '']], a: '18',
          ask: ['함수가 ' + NB('g(x) = −' + pw('2', 'x − 1') + ' + 8') + ' 이면 x ≤ 3 에서 함숫값 가운데 정수는 몇 개일까?', '곡선은 점근선 y = 8 의 아래쪽에 있고 함수는 감소한다. 함숫값은 g(3) = 4 이상이고 8 보다 작다. 정수는 4, 5, 6, 7 의 4개다. 8 은 들어가지 않는다.'] },
        { k: 'walk', h: '고난도 · 두 식을 이은 함수의 함숫값 가운데 정수', q: '두 자연수 a, b 에 대하여 함수 ' + NB('f(x) = ' + XCS([[pw('2', 'x + a') + ' + b', '(x ≤ −4)'], ['−' + pw('2', 'x − 2') + ' + 12', '(x &gt; −4)']])) + ' 가 있다. 실수 k 에 대하여 x ≤ k 에서 f(x) 의 함숫값 가운데 정수인 것의 개수가 3 이 되도록 하는 k 의 값의 범위가 3 ≤ k &lt; 4 일 때, a + b 의 값은?',
          f: X1AS(9),
          steps: [['x &gt; −4 일 때: f(2) = 11, f(3) = 10, f(4) = 8', 'x &gt; −4 인 부분은 점근선 y = 12 의 아래에서 감소한다. 12 는 함숫값이 아니다. 함숫값이 9 인 x 는 3 과 4 사이에 있다.'],
            ['k 가 커질 때 새로 들어오는 정수는 차례로 11, 10, 9, 8', 'k = 2 에서 11, k = 3 에서 10, 3 과 4 사이에서 9, k = 4 에서 8 이 들어온다.'],
            ['9 는 x ≤ −4 에서의 함숫값이다', '3 ≤ k &lt; 4 에서 개수가 내내 3 이다. 그 사이에 9 가 새로 들어와 개수가 늘면 안 된다. 9 는 이미 세어져 있어야 한다.'],
            ['x ≤ −4 에서의 함숫값 가운데 정수는 9 하나뿐이다', 'k = 3 일 때 정수인 함숫값은 10, 11 과 x ≤ −4 에서의 함숫값 가운데 정수인 것들이다. 모두 3개이므로 10, 11 이 아닌 것은 9 하나다. 10 도 x ≤ −4 에서의 함숫값이면 2 ≤ k &lt; 3 에서도 9, 10, 11 의 3개가 되어 범위가 달라진다.'],
            [NB('b &lt; 9,') + ' ' + NB('9 ≤ ' + pw('2', 'a − 4') + ' + b &lt; 10'), 'x ≤ −4 인 부분의 점근선은 y = b 다. x ≤ −4 에서 함숫값은 b 보다 크고 ' + NB('f(−4) = ' + pw('2', 'a − 4') + ' + b') + ' 이하인 모든 실수다. 이 안의 정수가 9 뿐이어야 한다.'],
            ['b = 8, a = 4', 'b 가 7 이하이면 8 도 함숫값이 된다. b = 8 이면 ' + NB('1 ≤ ' + pw('2', 'a − 4') + ' &lt; 2') + ' 에서 a = 4 다.'],
            ['a + b = 12', '그림은 a = 4, b = 8 일 때다.']], a: '12',
          ask: ['이때 k = 1 이면 정수인 함숫값은 몇 개일까?', '1개다. x ≤ −4 에서의 함숫값 9 뿐이다. −4 &lt; x ≤ 1 에서 함숫값은 ' + NB('f(1) = ' + fr('23', '2')) + ' 이상이고 12 보다 작아 정수인 값이 없다.'] },
        { k: 'walk', h: '고난도 · 점근선이 움직일 때의 개수', q: '자연수 n 에 대하여 곡선 ' + NB('y = |' + pw('2', 'x') + ' − n|') + ' 과 직선 y = 5 가 만나는 점의 개수를 ' + XAN + ' 이라 할 때, ' + NB(XSG('n=1', '10', XAN)) + ' 의 값은?',
          f: X1U2.as12, ctl: { k: 'slide', min: 1, max: 10, step: 1, v: 3, name: '자연수 n', lab: function (v) { return 'n = ' + X1N(v); } }, cap: X1U2.as12c,
          steps: [['대칭이동한 부분의 점근선은 y = n', '곡선 ' + NB('y = ' + pw('2', 'x') + ' − n') + ' 에서 x축보다 아래에 있는 부분을 x축에 대하여 대칭이동하면 점근선 y = −n 이 y = n 으로 옮겨진다. n 이 커지면 이 점근선이 위로 올라간다. 직선 y = 5 는 그대로 있다.'],
            ['n ≤ 5 이면 한 점', '직선 y = 5 가 점근선 y = n 과 겹치거나 그보다 위에 있다. 대칭이동한 부분과는 만나지 않고, 나머지 부분과 한 점에서 만난다.'],
            ['n ≥ 6 이면 두 점', '직선 y = 5 가 x축과 점근선 y = n 사이에 있다. 두 부분과 한 점씩 만난다.'],
            ['1 × 5 + 2 × 5 = 15', 'n = 1, 2, 3, 4, 5 에서 1 씩, n = 6, 7, 8, 9, 10 에서 2 씩이다.']], a: '15',
          ask: ['n = 5 를 두 점으로 세면 답은 어떻게 달라질까?', '16 이 된다. 직선이 점근선과 겹치는 n 하나가 답을 바꾼다. 개수가 바뀌는 경계의 n 은 식에 넣어서 확인한다. ' + NB(pw('2', 'x') + ' − 5 = −5') + ' 인 x 는 없다.'] },
        { k: 'rule', h: '치환하면 점근선은 범위가 된다',
          t0: [NB(pw('2', 'x') + ' = t') + ' 로 놓으면 t 는 양수다. x 의 값을 가로축에, t 의 값을 세로축에 놓고 그린 곡선 ' + NB('t = ' + pw('2', 'x')) + ' 가 점근선 t = 0 의 위쪽에만 있기 때문이다. 양수 t 하나에는 x 가 꼭 하나씩 있다.'],
          f: X1U2.as13, ctl: { k: 'slide', min: -1, max: 4, step: 1, v: 2, name: 't 의 값', lab: function (v) { return 't = ' + X1N(v); } }, cap: X1U2.as13c,
          box: ['x 에 대한 방정식의 서로 다른 실근의 개수', '= t 에 대한 방정식의 서로 다른 <b>양수인 근</b>의 개수'],
          rows: [['서로 다른 두 양수', '2'], ['양수 하나, 0 또는 음수 하나', '1'], ['양수인 중근', '1'], ['양수인 근이 없다', '0']], rh: ['t 에 대한 이차방정식의 근', 'x 의 개수'],
          t: ['t = 0 은 버린다. ' + NB(pw('2', 'x') + ' = 0') + ' 인 x 는 없다. 막대를 t = 0 에 놓으면 직선이 점근선과 겹쳐 곡선과 만나지 않는다.', '평행이동한 꼴도 같다. ' + NB(pw('2', 'x') + ' + 3 = t') + ' 로 놓으면 t &gt; 3 이다. 곡선 ' + NB('y = ' + pw('2', 'x') + ' + 3') + ' 의 점근선 y = 3 이 t 의 값의 범위의 끝을 정한다.', '상수 k 가 있으면 k 를 한쪽으로 옮기고, t 의 값의 범위 안에서 그래프와 직선 y = k 가 만나는 점의 개수를 센다.'] },
        { k: 'walk', h: '고난도 · 실근의 개수를 t 의 범위에서 세기', q: 'x 에 대한 방정식 ' + NB(pw('4', 'x') + ' − ' + pw('2', 'x + 2') + ' + k = 0') + ' 이 서로 다른 두 실근을 갖도록 하는 정수 k 의 개수는?',
          f: X1AS(11),
          steps: [[NB(sq('t') + ' − 4t + k = 0') + ' (t &gt; 0)', NB(pw('2', 'x') + ' = t') + ' 로 놓는다. ' + NB(pw('4', 'x') + ' = ' + sq('t')) + ', ' + NB(pw('2', 'x + 2') + ' = 4t') + ' 다.'],
            [NB('k = −' + sq('t') + ' + 4t'), 'k 를 한쪽으로 옮긴다. t &gt; 0 에서 곡선 ' + NB('y = −' + sq('t') + ' + 4t') + ' 와 직선 y = k 가 두 점에서 만나면 된다.'],
            ['꼭짓점은 (2, 4), 빠지는 점은 (0, 0)', NB('−' + sq('t') + ' + 4t = −' + sq('(t − 2)') + ' + 4') + ' 다. t = 0 은 범위에 없으므로 점 (0, 0) 은 그래프에서 빠진다. 그림의 속이 빈 점이다.'],
            ['0 &lt; k &lt; 4', 'k = 4 이면 꼭짓점 한 곳에서만 만난다. k = 0 이면 t = 4 에서만 만난다. t = 0 은 버린다.'],
            ['k = 1, 2, 3', '정수는 3개다.']], a: '3',
          ask: ['실근이 1개가 되도록 하는 k 의 값의 범위는?', 'k ≤ 0 또는 k = 4 다. k ≤ 0 이면 t &gt; 0 에서 곡선과 한 점에서만 만난다.'] },
        { k: 'trap', h: '밑이 1 보다 작을 때 방향을 거꾸로 잡는 실수',
          f: X1AS(10),
          bad: 'x ≤ 1 에서 함수 ' + NB('f(x) = ' + pw('(' + fr('1', '2') + ')', 'x') + ' + 3') + ' 의 함숫값의 범위를 ' + NB('3 &lt; f(x) ≤ ' + fr('7', '2')) + ' 로 쓴다.',
          good: '밑이 1 보다 작으면 함수가 감소한다. 곡선은 <b>오른쪽</b>으로 갈수록 점근선 y = 3 에 가까워진다. x ≤ 1 은 점근선에서 멀어지는 쪽이므로 함숫값의 범위는 ' + NB('f(x) ≥ ' + fr('7', '2')) + ' 이다. 점근선 y = 3 의 3 이 함숫값의 범위의 끝이 되는 것은 x 의 값의 범위가 곡선이 점근선에 가까워지는 쪽으로 끝없이 이어질 때뿐이다.' },
        { k: 'trap', h: '점근선 y = 3 의 3 을 함숫값으로 세는 실수',
          f: X1AS(4),
          bad: 'x ≤ 3 에서 함수 ' + NB('f(x) = ' + pw('2', 'x − 1') + ' + 3') + ' 의 함숫값 가운데 정수를 3, 4, 5, 6, 7 의 5개로 센다.',
          good: '곡선은 점근선 y = 3 에 한없이 가까워지지만 닿지 않는다. f(x) = 3 인 x 는 없으므로 정수는 4, 5, 6, 7 의 4개다. 값의 범위를 쓸 때 점근선 쪽 끝에는 등호를 붙이지 않는다. 구간의 끝 x = 3 쪽은 f(3) = 7 이 함숫값이므로 등호가 붙는다.' }
      ] },
    { id: 'lat', n: '좌표가 모두 정수인 점의 개수', s: '점을 찍지 않고 직선 x = k 마다 센다', ty: [], chk: [],
      gist: { f: X1LT(0), box: ['정수 k 마다 직선 x = k 위에서 y좌표가 정수인 점의 개수를 센다', '늘어난 개수 = 새로 들어온 직선 위의 점의 개수'], t: ['x좌표와 y좌표가 모두 정수인 점은 하나씩 찍지 않는다. 직선 x = k 하나 위에 몇 개인지 식으로 쓰고 더한다.'] },
      cards: [
        { k: 'hook', h: '직선 x = k 마다 세는 점',
          t0: ['곡선 ' + NB('y = ' + pw('2', 'x')) + ', y축, 직선 ' + NB('y = 8') + ' 로 둘러싸인 영역의 내부 또는 경계에 있는 점 가운데 x좌표와 y좌표가 모두 정수인 점은 몇 개일까. 그림에 점을 하나씩 찍으면 꼭 한두 개를 놓친다.'],
          f: X1U3.lt0, ctl: { k: 'slide', min: 3, max: 9, step: 1, v: 8, name: '직선 y = n 의 n', lab: function (v) { return 'n = ' + X1N(v); } }, cap: X1U3.lt0c,
          t: ['x좌표가 같은 점끼리 묶어서 센다. 직선 ' + NB('x = k') + ' 위에서는 ' + NB(pw('2', 'k') + ' ≤ y ≤ 8') + ' 인 정수 y 만 세면 된다. ' + NB('k = 0, 1, 2, 3') + ' 일 때 차례로 8, 7, 5, 1개이고 모두 21개다.', '막대로 직선 ' + NB('y = n') + ' 을 위아래로 옮겨 본다. n 이 1 커지면 맨 위의 직선 위에 있는 붉은 점만 새로 들어온다.', '수능의 고난도 문항은 여기에 문자 n 을 넣어 「개수가 얼마가 되는 n」 을 묻는다. 그때도 하는 일은 같다. <b>직선 하나 위에 몇 개인지를 n 의 식으로 쓴다.</b>'] },
        { k: 'rule', h: '직선 위의 점을 세는 방법',
          rows: [['a ≤ y ≤ b 인 정수 y (a, b 는 정수)', NB('b − a + 1') + ' 개'], ['직선 ' + NB('x = k') + ' 위의 점', '아래 경계 위의 점의 y좌표부터 위 경계 위의 점의 y좌표까지의 정수 y'], ['경계를 빼는 영역', '등호가 없는 쪽의 끝 점을 하나씩 뺀다'], ['n 이 1 커질 때 늘어난 개수', '새로 들어온 직선 위의 점의 개수'], ['선분 위의 점', '두 끝 점의 x좌표 사이의 정수 x 마다 하나']], rh: ['세는 것', '방법'],
          box: ['직선 하나 위의 개수를 식으로 쓴다', '끝 점이 경계 위에 있는지 먼저 본다'],
          t: ['곡선이 ' + NB('y = ' + pw('2', 'x')) + ' 꼴이면 직선 ' + NB('x = k') + ' 마다, ' + NB('y = ' + XLG('2', 'x')) + ' 꼴이면 직선 ' + NB('y = k') + ' 마다 센다. 그러면 곡선 위의 점 ' + NB('(k, ' + pw('2', 'k') + '),') + ' ' + NB('(' + pw('2', 'k') + ', k)') + ' 의 좌표가 정수가 되어 세기 쉽다.', '넷째 줄이 고난도 문항의 열쇠다. ' + NB('f(n + 1) − f(n)') + ' 은 전체를 두 번 세어 빼는 값이 아니라, 새로 들어온 직선 하나 위의 점을 세는 값이다.', '다섯째 줄에서 끝 점의 x좌표가 정수이면 끝 점도 센다. 정수가 아니면 그 안쪽의 정수부터 센다.'] },
        { k: 'walk', h: '기본 · 늘어난 개수로 찾는 n', q: '2 이상의 자연수 n 에 대하여 곡선 ' + NB('y = ' + pw('2', 'x')) + ', y축 및 직선 ' + NB('y = n') + ' 으로 둘러싸인 영역의 내부 또는 그 경계에 포함되고 x좌표와 y좌표가 모두 정수인 점의 개수를 f(n) 이라 하자. ' + NB('f(n + 1) − f(n) = 4') + ' 를 만족시키는 n 의 개수는?',
          f: X1U3.lt0, ctl: { k: 'slide', min: 3, max: 9, step: 1, v: 5, name: '직선 y = n 의 n', lab: function (v) { return 'n = ' + X1N(v); } }, cap: X1U3.lt0c,
          steps: [['새로 들어온 점: 직선 ' + NB('y = n + 1') + ' 위의 점', 'n 이 1 커지면 영역의 위쪽 경계가 직선 ' + NB('y = n') + ' 에서 직선 ' + NB('y = n + 1') + ' 로 올라간다. 그 아래의 점은 그대로이므로 늘어난 개수는 직선 ' + NB('y = n + 1') + ' 위의 점의 개수다. 그림에서는 맨 위의 붉은 점이다.'],
            [NB(pw('2', 'x') + ' ≤ n + 1') + ' 인 정수 x 의 개수 (x ≥ 0)', '직선 ' + NB('y = n + 1') + ' 위의 점 ' + NB('(x, n + 1)') + ' 이 영역에 들어갈 조건이다. x 는 0 이상이고, 곡선 위의 점 ' + NB('(x, ' + pw('2', 'x') + ')') + ' 보다 아래에 있지 않아야 한다.'],
            [NB(pw('2', '3') + ' ≤ n + 1 &lt; ' + pw('2', '4')), '4개이려면 x = 0, 1, 2, 3 은 되고 x = 4 는 안 되어야 한다.'],
            ['7 ≤ n ≤ 14', '8 ≤ n + 1 &lt; 16 에서 1 을 뺀다.'],
            ['8개', '14 − 7 + 1 = 8 이다.']], a: '8',
          ask: ['f(7) 과 f(8) 을 직접 세어 확인하면?', 'f(7) = 7 + 6 + 4 = 17, f(8) = 8 + 7 + 5 + 1 = 21 로 차가 4 다. 직선 x = 3 위의 점 (3, 8) 이 n = 8 에서 처음 들어온다.'] },
        { k: 'walk', h: '고난도 · 선분 위의 점', q: '직선 ' + NB('y = −x + 10') + ' 이 두 곡선 ' + NB('y = ' + pw('2', 'x') + ',') + ' ' + NB('y = ' + XLG('2', 'x')) + ' 와 만나는 점을 각각 ' + XUP('A') + ', ' + XUP('B') + ' 라 할 때, 선분 ' + XUP('AB') + ' 위의 점 중 x좌표와 y좌표가 모두 정수인 점의 개수는?',
          f: X1U3.lt1, ctl: { k: 'slide', min: 9, max: 12, step: 1, v: 10, name: '직선 y = −x + k 의 k', lab: function (v) { return 'k = ' + X1N(v); } }, cap: X1U3.lt1c,
          steps: [[XUP('A') + '(p, 10 − p), ' + XUP('B') + '(10 − p, p)', '두 곡선은 직선 ' + NB('y = x') + ' 에 대하여 대칭이고, 직선 ' + NB('y = −x + 10') + ' 은 ' + NB('y = x') + ' 에 수직이다. 두 교점도 직선 y = x 에 대하여 서로 대칭이다.'],
            [NB('p + ' + pw('2', 'p') + ' = 10'), '점 ' + XUP('A') + ' 가 곡선 ' + NB('y = ' + pw('2', 'x')) + ' 위에 있다. 이 식은 풀리지 않는다. p 의 값이 아니라 p 가 어느 두 정수 사이에 있는지만 알면 된다.'],
            ['2 &lt; p &lt; 3', 'p = 2 이면 2 + 4 = 6, p = 3 이면 3 + 8 = 11 이다. 10 은 그 사이에 있다.'],
            ['x = 3, 4, 5, 6, 7', '선분 위의 점은 ' + NB('p ≤ x ≤ 10 − p') + ' 인 점이다. ' + NB('7 &lt; 10 − p &lt; 8') + ' 이므로 정수 x 는 3 부터 7 까지다.'],
            ['5개', 'x 가 정수이면 ' + NB('y = 10 − x') + ' 도 정수다.']], a: '5',
          ask: ['직선이 ' + NB('y = −x + 11') + ' 이면 몇 개일까?', NB('3 + ' + pw('2', '3') + ' = 11') + ' 이므로 p = 3 으로 정수다. 끝 점도 세어 x = 3, 4, 5, 6, 7, 8 의 6개다. 끝 점의 좌표가 정수인 경우와 아닌 경우를 나누어야 하는 까닭이다. 막대를 k = 11 에 놓고 확인한다.'] },
        { k: 'trap', h: '경계 위의 점을 넣는 실수',
          f: X1U3.lt2,
          bad: '곡선 ' + NB('y = ' + XLG('2', 'x')) + ', x축, 직선 ' + NB('x = 8') + ' 로 둘러싸인 영역의 <b>내부</b>에 있는 점을 셀 때, 직선 x = 4 위에서 y = 1, 2 의 2개를 센다.',
          good: NB(XLG('2', '4') + ' = 2') + ' 이므로 점 (4, 2) 는 곡선 위, 곧 경계의 점이다. 내부만 세면 직선 x = 3, 4, 5, 6, 7 위에 차례로 1, 1, 2, 2, 2개이고 모두 8개다. 직선 x = 2 위에는 내부의 점이 없다. 그림에서 파란 점 8개가 내부의 점이고, 붉은 점 (2, 1), (4, 2), (8, 3) 은 곡선 위의 점이다. 「내부」 인지 「내부 또는 경계」 인지를 먼저 읽고, 곡선이 좌표가 정수인 점을 지나는 x 의 값을 따로 본다.' }
      ] },
    { id: 'onept', n: '곡선 위의 점은 한 문자로 놓는다', s: '거듭제곱을 u 로, 로그의 합을 곱으로', ty: [], chk: [],
      gist: { f: X1ON(0), box: [NB(pw('a', 't') + ' = u') + ' 로 놓고 모든 점의 좌표를 t 와 u 로 쓴다', '중점·내분점의 y좌표: 로그의 합은 진수의 곱'], t: ['직선 ' + NB('x = t') + ' 와 x축에 평행한 직선이 곡선과 만나 생기는 점들은 좌표가 서로 얽혀 있다. 한 문자로 놓으면 얽힌 관계가 식 하나로 보인다.'] },
      cards: [
        { k: 'hook', h: '한 문자로 적는 세 점의 좌표',
          t: ['직선 ' + NB('x = t') + ' 가 두 곡선 ' + NB('y = ' + pw('2', 'x') + ',') + ' ' + NB('y = ' + pw('4', 'x')) + ' 과 만나는 점을 ' + XUP('A') + ', ' + XUP('B') + ' 라 하자. 좌표에 ' + pw('2', 't') + ' 과 ' + pw('4', 't') + ' 을 그대로 두면 식이 금방 복잡해진다.', NB(pw('2', 't') + ' = u') + ' 로 놓는다. ' + NB(pw('4', 't') + ' = ' + pw('u', '2')) + ' 이므로 ' + XUP('A') + '(t, u), ' + XUP('B') + '(t, ' + pw('u', '2') + ') 이다. 점 ' + XUP('B') + ' 를 지나고 x축에 평행한 직선이 곡선 ' + NB('y = ' + pw('2', 'x')) + ' 과 만나는 점 ' + XUP('C') + ' 는 ' + NB(pw('2', 'x') + ' = ' + pw('u', '2')) + ' 에서 ' + NB('x = 2t') + ' 다.', '막대로 t 를 바꾸어도 점 ' + XUP('C') + ' 의 x좌표는 언제나 2t 다. 세 점이 t 와 u 두 문자로 적혔다. 기울기, y절편, 넓이가 모두 u 의 식이 되고, 조건 하나가 u 의 이차방정식 하나가 된다.'],
          f: X1U3.on0, ctl: { k: 'slide', min: 0.5, max: 1.5, step: 0.25, v: 1, name: '직선 x = t 의 t', lab: function (v) { return 't = ' + X1N(v); } }, cap: X1U3.on0c },
        { k: 'rule', h: '좌표를 줄이는 관계',
          rows: [[NB('x = t') + ' 와 ' + NB('y = ' + pw('a', 'x') + ',') + ' ' + NB('y = ' + pw('a', '2x')), '만나는 점의 y좌표가 u, ' + pw('u', '2')], ['직선 ' + NB('y = ' + pw('u', '2')) + ' 과 ' + NB('y = ' + pw('a', 'x')), '만나는 점의 x좌표가 2t'], [NB('y = ' + pw('a', 'x')) + ' 와 ' + NB('y = ' + pw('a', '−x')), 'y축에 대하여 대칭. ' + NB('x = t') + ' 에서 y좌표가 u, ' + fr('1', 'u')], ['로그 곡선 위의 두 점의 중점의 y좌표가 0', '두 점의 x좌표의 곱이 1'], ['로그 곡선 위에서 x좌표가 α, 2α 인 두 점의 y좌표의 비가 1 : 2', NB('2α = ' + pw('α', '2'))]], rh: ['상황', '나오는 관계'],
          box: [NB(pw('a', 't') + ' = u') + ' 로 놓으면 u 의 범위도 함께 적는다', '로그의 합 = 0 은 진수의 곱 = 1'],
          t: ['표에서 ' + NB('u = ' + pw('a', 't')) + ' 다. a &gt; 1, t &gt; 0 이면 u &gt; 1 이다. 이 범위가 이차방정식의 두 근 가운데 하나를 지운다.', '넷째 줄은 ' + NB(XLG('a', 'α') + ' + ' + XLG('a', 'β') + ' = 0') + ' 에서 ' + NB('αβ = 1') + ' 이 되는 것이다. 내분점이면 ' + NB('2' + XLG('a', 'α') + ' + ' + XLG('a', 'β') + ' = 0') + ' 에서 ' + NB(pw('α', '2') + 'β = 1') + ' 처럼 거듭제곱이 붙는다.', '다섯째 줄은 y좌표가 2배라는 식 ' + NB(XLG('a', '2α') + ' = 2' + XLG('a', 'α')) + ' 에서 나온다. 오른쪽이 ' + NB(XLG('a', pw('α', '2'))) + ' 이므로 진수끼리 같다.', '이 관계들은 밑 a 의 값과 관계없이 성립한다. 그래서 밑을 모르는 채로 점의 x좌표부터 구할 수 있다.'] },
        { k: 'see', h: '중점이 x축 위에 있으면 x좌표의 곱은 1',
          t0: ['앞의 표에서 넷째 줄을 그림으로 본다. 곡선 ' + NB('y = ' + XLG('2', 'x')) + ' 위의 두 점 ' + XUP('P') + ', ' + XUP('Q') + ' 를 이은 선분의 중점 ' + XUP('M') + ' 이 x축 위에 있으려면 두 점의 y좌표의 합이 0 이어야 한다.'],
          f: X1U3.on4, ctl: { k: 'slide', min: 2, max: 4, step: 1, v: 2, name: '점 P 의 x좌표', lab: function (v) { return 'x = ' + X1N(v); } }, cap: X1U3.on4c,
          t: ['두 점의 x좌표를 α, β 라 하면 ' + NB(XLG('2', 'α') + ' + ' + XLG('2', 'β') + ' = 0') + ' 이고, 로그의 합은 진수의 곱의 로그이므로 ' + NB(XLG('2', 'αβ') + ' = 0') + ' 에서 ' + NB('αβ = 1') + ' 이다.', '막대로 점 ' + XUP('P') + ' 를 옮겨도 점 ' + XUP('Q') + ' 의 x좌표는 언제나 점 ' + XUP('P') + ' 의 x좌표의 역수다. 밑이 2 가 아니어도 같다.'] },
        { k: 'walk', h: '기본 · u 의 식으로 쓰는 y절편', q: '양수 t 에 대하여 직선 ' + NB('x = t') + ' 가 두 곡선 ' + NB('y = ' + pw('2', 'x') + ',') + ' ' + NB('y = ' + pw('4', 'x')) + ' 과 만나는 점을 각각 ' + XUP('A') + ', ' + XUP('B') + ' 라 하고, 점 ' + XUP('B') + ' 를 지나고 x축에 평행한 직선이 곡선 ' + NB('y = ' + pw('2', 'x')) + ' 과 만나는 점을 ' + XUP('C') + ' 라 하자. 직선 ' + XUP('AC') + ' 의 y절편이 −3 일 때, 선분 ' + XUP('AB') + ' 의 길이는?',
          steps: [[XUP('A') + '(t, u), ' + XUP('B') + '(t, ' + pw('u', '2') + '), ' + XUP('C') + '(2t, ' + pw('u', '2') + ')', NB(pw('2', 't') + ' = u') + ' 로 놓는다. t &gt; 0 이므로 u &gt; 1 이다. ' + NB(pw('2', 'x') + ' = ' + pw('u', '2')) + ' 에서 ' + NB('x = 2t') + ' 다.', X1ON(0)],
            ['기울기 ' + fr(pw('u', '2') + ' − u', 't'), 'x 가 t 만큼 늘 때 y 가 ' + NB(pw('u', '2') + ' − u') + ' 만큼 는다.'],
            ['y절편 ' + NB('u − (' + pw('u', '2') + ' − u) = 2u − ' + pw('u', '2')), '점 ' + XUP('A') + ' 에서 x 를 t 만큼 줄이면 y 는 ' + NB(pw('u', '2') + ' − u') + ' 만큼 준다. t 가 사라진다.'],
            [NB('u = 3'), NB('2u − ' + pw('u', '2') + ' = −3') + ' 에서 ' + NB('(u − 3)(u + 1) = 0') + ' 이고 u &gt; 1 이다.'],
            [NB(pw('u', '2') + ' − u = 6'), '선분 ' + XUP('AB') + ' 는 y축에 평행하므로 길이는 두 점의 y좌표의 차다.']], a: '6',
          ask: ['y절편에서 t 가 사라진 까닭은?', '점 ' + XUP('C') + ' 의 x좌표가 점 ' + XUP('A') + ' 의 꼭 2배라서다. 직선 ' + XUP('AC') + ' 가 y축과 만나는 점, 점 ' + XUP('A') + ', 점 ' + XUP('C') + ' 의 x좌표가 0, t, 2t 로 같은 간격이다. 세 점이 한 직선 위에 있으므로 y좌표도 같은 간격으로 달라진다.'] },
        { k: 'walk', h: '기본 · y축에 대하여 대칭인 두 곡선', q: '1 보다 큰 실수 a 와 양수 t 에 대하여 직선 ' + NB('x = t') + ' 가 두 곡선 ' + NB('y = ' + pw('a', 'x') + ',') + ' ' + NB('y = ' + pw('a', '−x')) + ' 과 만나는 점을 각각 ' + XUP('A') + ', ' + XUP('C') + ' 라 하고, 점 ' + XUP('A') + ' 를 지나고 x축에 평행한 직선이 곡선 ' + NB('y = ' + pw('a', '−x')) + ' 과 만나는 점을 ' + XUP('B') + ' 라 하자. 직선 ' + XUP('BC') + ' 의 y절편이 ' + fr('5', '3') + ' 일 때, ' + pw('a', 't') + ' 의 값은?',
          steps: [[XUP('A') + '(t, u), ' + XUP('B') + '(−t, u), ' + XUP('C') + '(t, ' + fr('1', 'u') + ')', NB(pw('a', 't') + ' = u') + ' 로 놓는다. 두 곡선은 y축에 대하여 대칭이므로 y좌표가 같은 점 ' + XUP('B') + ' 의 x좌표는 −t 다.', X1ON(1)],
            ['선분 ' + XUP('BC') + ' 의 중점이 y축 위에 있다', '두 점 ' + XUP('B') + ', ' + XUP('C') + ' 의 x좌표가 −t, t 로 합이 0 이다.'],
            ['y절편 ' + NB(fr('1', '2') + '(u + ' + fr('1', 'u') + ')'), '중점의 y좌표는 두 점의 y좌표의 평균이다. 직선의 식을 세우지 않는다.'],
            [NB('3' + pw('u', '2') + ' − 10u + 3 = 0'), NB('u + ' + fr('1', 'u') + ' = ' + fr('10', '3')) + ' 의 양변에 3u 를 곱한다.'],
            [NB('u = 3'), NB('(3u − 1)(u − 3) = 0') + ' 이고 u &gt; 1 이다.']], a: '3',
          ask: ['삼각형 ' + XUP('ABC') + ' 의 넓이가 8 이면 t 의 값은?', '밑변 ' + XUP('AB') + ' 의 길이는 2t, 높이는 ' + NB('u − ' + fr('1', 'u') + ' = ' + fr('8', '3')) + ' 이다. ' + NB(fr('1', '2') + ' × 2t × ' + fr('8', '3') + ' = 8') + ' 에서 t = 3 이다.'] },
        { k: 'walk', h: '고난도 · 원점과 잇는 선분의 중점', q: '1 보다 큰 실수 a 에 대하여 원점 ' + XUP('O') + ' 를 지나는 직선이 곡선 ' + NB('y = ' + XLG('a', 'x')) + ' 와 서로 다른 두 점 ' + XUP('A') + ', ' + XUP('B') + ' 에서 만나고, 점 ' + XUP('A') + ' 는 선분 ' + XUP('OB') + ' 의 중점이다. 점 ' + XUP('B') + ' 의 y좌표가 4 일 때, a 의 값은?',
          steps: [[XUP('A') + '(α, ' + XLG('a', 'α') + '), ' + XUP('B') + '(2α, 2' + XLG('a', 'α') + ')', '점 ' + XUP('A') + ' 의 x좌표를 α 로 놓는다. 중점이므로 점 ' + XUP('B') + ' 의 좌표는 점 ' + XUP('A') + ' 의 좌표의 2배다.', X1ON(2)],
            [NB(XLG('a', '2α') + ' = 2' + XLG('a', 'α')), '점 ' + XUP('B') + ' 도 곡선 위에 있다.'],
            [NB('α = 2'), NB('2α = ' + pw('α', '2')) + ' 이고 α 는 0 이 아니다. 밑 a 가 무엇이든 두 점의 x좌표는 2, 4 다.'],
            [NB(XLG('a', '4') + ' = 4'), '점 ' + XUP('B') + ' 의 y좌표다.'],
            [NB('a = √2'), NB(pw('a', '4') + ' = 4') + ' 에서 ' + NB(pw('a', '2') + ' = 2') + ' 이고 a &gt; 1 이다.']], a: '√2',
          ask: ['점 ' + XUP('A') + ' 가 선분 ' + XUP('OB') + ' 를 1 : 2 로 내분하면 α 의 값은?', '점 ' + XUP('B') + ' 의 좌표가 점 ' + XUP('A') + ' 의 3배다. ' + NB('3α = ' + pw('α', '3')) + ' 에서 ' + NB('α = √3') + ' 이다.'] },
        { k: 'walk', h: '고난도 · 원점에서 2배로 늘인 곡선', q: '직선 ' + NB('y = 2x') + ' 가 곡선 ' + NB('y = ' + pw('2', fr('x', '2') + ' + 1')) + ' 과 만나는 두 점의 x좌표의 합은?',
          steps: [['점 (p, q) 가 ' + NB('y = ' + pw('2', 'x')) + ' 위의 점이면 점 (2p, 2q) 는 주어진 곡선 위의 점', NB(pw('2', fr('2p', '2') + ' + 1') + ' = 2 × ' + pw('2', 'p') + ' = 2q') + ' 이기 때문이다. 주어진 곡선은 ' + NB('y = ' + pw('2', 'x')) + ' 을 원점에서 2배로 늘인 것이다.', X1ON(3)],
            ['원점을 지나는 직선은 2배로 늘여도 그대로', '점 (p, 2p) 를 2배 하면 (2p, 4p) 로 다시 ' + NB('y = 2x') + ' 위에 있다.'],
            [NB('y = 2x') + ' 와 ' + NB('y = ' + pw('2', 'x')) + ' 의 교점: (1, 2), (2, 4)', NB(pw('2', 'x') + ' = 2x') + ' 는 x = 1, 2 에서 성립한다. 풀기 쉬운 곡선에서 먼저 교점을 찾는다.'],
            ['주어진 곡선과의 교점: (2, 4), (4, 8)', '위의 두 교점을 2배 한다.'],
            ['2 + 4 = 6', '']], a: '6',
          ask: ['이 관계는 어떤 문제에서 쓰일까?', '한 곡선 위의 점과 원점을 이은 직선이 다른 곡선과 만나는 점을 물을 때다. 두 곡선이 2배 관계이면 만나는 점은 처음 점의 좌표를 2배 한 점이고, 선분의 길이는 2배, 넓이는 4배가 된다.'] },
        { k: 'trap', h: '놓은 문자의 범위를 잊는 실수',
          bad: NB(pw('2', 't') + ' = u') + ' 로 놓고 ' + NB('2u − ' + pw('u', '2') + ' = −3') + ' 을 풀어 u = −1, 3 을 모두 답의 후보로 둔다.',
          good: 'u 는 2 를 거듭제곱한 값이므로 양수이고, t &gt; 0 이면 u &gt; 1 이다. u = 3 만 남는다. 문자로 놓는 줄에 그 문자의 범위를 함께 적는다. 로그 곡선 위의 점이면 x좌표가 양수라는 것, 「x좌표가 1 보다 작다」 같은 조건이 있으면 그 범위까지 적는다.' }
      ] },
    { id: 'sym', n: '삼각함수의 방정식은 대칭으로 푼다', s: 'y좌표가 같은 두 점은 대칭축에서 같은 거리에 있다', ty: [], chk: [],
      gist: { f: X1U4.sy0(.5), box: ['곡선이 직선 y = k 와 만나는 이웃한 두 점의 x좌표가 α, β 이고 두 점 사이의 대칭축이 직선 x = m 이면 ' + NB('α + β = 2m'), '대칭축은 함수가 최댓값이나 최솟값을 갖는 점을 지나고 y축에 평행한 직선이다.'], t: ['해를 하나하나 구하지 못해도 해의 합은 구할 수 있다.'] },
      cards: [
        { k: 'see', h: '두 해를 더하면 π',
          t0: [NB('0 ≤ x ≤ 2π') + ' 에서 방정식 ' + NB('sin x = ' + fr('1', '2')) + ' 의 해는 ' + NB('x = ' + fr('π', '6') + ',') + ' ' + NB('x = ' + fr('5π', '6')) + ' 다. 더하면 π 다. 두 해는 곡선 y = sin x 와 직선 ' + NB('y = ' + fr('1', '2')) + ' 이 만나는 두 점 ' + XUP('A') + ', ' + XUP('B') + ' 의 x좌표다.'],
          f: X1U4.sy0, ctl: { k: 'slide', min: .25, max: 1, step: .25, v: .5, name: '직선 y = k 의 k', lab: function (v) { return 'k = ' + { .25: fr('1', '4'), .5: fr('1', '2'), .75: fr('3', '4'), 1: '1' }[v]; } }, cap: X1U4.sy0c,
          t: ['곡선 y = sin x 는 직선 ' + NB('x = ' + fr('π', '2')) + ' 에 대하여 대칭이다. y좌표가 같은 두 점 ' + XUP('A') + ', ' + XUP('B') + ' 는 이 직선에서 같은 거리만큼 떨어져 있다. 그림의 초록 선분과 노란 선분의 길이가 같다. 그래서 두 점의 x좌표의 합은 ' + NB('2 × ' + fr('π', '2') + ' = π') + ' 다.', '막대로 k 를 바꿔 본다. 방정식 ' + NB('sin x = ' + fr('1', '4')) + ' 의 해는 값을 구할 수 없지만, 두 해의 합은 똑같이 π 다.'] },
        { k: 'rule', h: '대칭축은 최댓값·최솟값을 갖는 점을 지난다',
          f: X1U4.sy1, ctl: { k: 'tabs', o: ['y = sin x', 'y = cos x'], v: 0 }, cap: X1U4.sy1c,
          rows: [['y = sin x', NB('x = ' + fr('π', '2') + ',') + ' ' + NB('x = ' + fr('3π', '2'))], ['y = cos x', NB('x = 0,') + ' ' + NB('x = π,') + ' ' + NB('x = 2π')]], rh: ['곡선', '대칭축'],
          box: ['곡선이 직선 y = k 와 만나는 이웃한 두 점의 x좌표가 α, β 이고 두 점 사이의 대칭축이 직선 x = m 이면 ' + NB('α + β = 2m')],
          t: ['표는 ' + NB('0 ≤ x ≤ 2π') + ' 에 있는 대칭축이다. 함수 y = sin x 는 ' + NB('x = ' + fr('π', '2')) + ' 에서 최댓값, ' + NB('x = ' + fr('3π', '2')) + ' 에서 최솟값을 갖는다.', '주기가 바뀌어도 방법은 같다. 함수 y = sin 2x 는 주기가 π 이고, ' + NB('x = ' + fr('π', '4')) + ' 에서 최댓값, ' + NB('x = ' + fr('3π', '4')) + ' 에서 최솟값을 갖는다. 두 직선 ' + NB('x = ' + fr('π', '4') + ',') + ' ' + NB('x = ' + fr('3π', '4')) + ' 가 대칭축이다.'] },
        { k: 'walk', h: '해가 4개일 때', q: NB('0 ≤ x ≤ 4π') + ' 일 때, 방정식 ' + NB('sin x = ' + fr('1', '3')) + ' 의 모든 해의 합은?',
          f: X1U4.sy2, ctl: { k: 'tabs', o: ['물음의 식', '부호를 바꾼 식'], v: 0 }, cap: X1U4.sy2c,
          steps: [['해는 4개', '주기가 2π 다. ' + NB('0 ≤ x ≤ 4π') + ' 에는 같은 모양이 두 번 나오고, 직선 ' + NB('y = ' + fr('1', '3')) + ' 과 한 번에 2개씩 만난다. 그림의 네 점 ' + XUP('A') + ', ' + XUP('B') + ', ' + XUP('C') + ', ' + XUP('D') + ' 다.'],
            [XUP('A') + ', ' + XUP('B') + ' 의 x좌표의 합: ' + NB('2 × ' + fr('π', '2') + ' = π'), '두 점은 직선 ' + NB('x = ' + fr('π', '2')) + ' 에 대하여 대칭이다. 해의 값은 구하지 않는다.'],
            [XUP('C') + ', ' + XUP('D') + ' 의 x좌표의 합: ' + NB('2 × ' + fr('5π', '2') + ' = 5π'), '대칭축도 2π 만큼 옮겨져 직선 ' + NB('x = ' + fr('5π', '2')) + ' 다.'],
            ['π + 5π = 6π', '']], a: '6π',
          ask: [NB('sin x = −' + fr('1', '3')) + ' 이면?', '단추 「부호를 바꾼 식」의 그림이다. 네 점이 x축 아래로 옮겨 가고 대칭축이 ' + NB('x = ' + fr('3π', '2') + ',') + ' ' + NB('x = ' + fr('7π', '2')) + ' 로 바뀌어 합은 3π + 7π = 10π 다.'] },
        { k: 'walk', h: '주기가 바뀌었을 때', q: NB('0 ≤ x ≤ 2π') + ' 일 때, 방정식 ' + NB('sin 2x = ' + fr('1', '2')) + ' 의 모든 해의 합은?',
          f: X1U4.sy3, ctl: { k: 'slide', min: 1, max: 3, step: 1, v: 2, name: '곡선 y = sin nx 의 n', lab: function (v) { return 'n = ' + v; } }, cap: X1U4.sy3c,
          steps: [['주기는 π, 해는 4개', NB('0 ≤ x ≤ 2π') + ' 에 같은 모양이 두 번 나온다. 막대를 n = 2 에 놓은 그림이다.'],
            ['대칭축은 ' + NB('x = ' + fr('π', '4') + ',') + ' ' + NB('x = ' + fr('5π', '4')), 'sin 2x = 1 이 되는 x 의 값이다. ' + NB('2x = ' + fr('π', '2') + ',') + ' ' + NB('2x = ' + fr('5π', '2')) + ' 에서 얻는다.'],
            [NB('2 × ' + fr('π', '4') + ' + 2 × ' + fr('5π', '4') + ' = 3π'), '대칭축마다 두 해의 합은 대칭축의 식 x = m 의 m 의 2배다.']], a: '3π',
          ask: ['해를 모두 구해 확인하면?', NB('x = ' + fr('π', '12') + ',') + ' ' + NB(fr('5π', '12') + ',') + ' ' + NB(fr('13π', '12') + ',') + ' ' + NB(fr('17π', '12')) + ' 다. 더하면 ' + NB(fr('36π', '12') + ' = 3π') + ' 다.'] },
        { k: 'trap', h: '합이 늘 π 인 것은 아니다',
          f: X1FG.sinneg,
          bad: '“sin x = k 의 두 해의 합은 π” 로 외워서, ' + NB('0 ≤ x ≤ 2π') + ' 에서 ' + NB('sin x = −' + fr('1', '2')) + ' 의 두 해의 합도 π 라고 답한다.',
          good: 'k 가 음수이면 곡선과 직선 y = k 가 만나는 두 점은 x축 아래, 곧 ' + NB('π &lt; x &lt; 2π') + ' 인 부분에 있다. 두 점 사이의 대칭축은 직선 ' + NB('x = ' + fr('3π', '2')) + ' 다. 합은 3π 다. 실제로 ' + NB(fr('7π', '6') + ' + ' + fr('11π', '6') + ' = 3π') + ' 다. 외우지 말고 대칭축을 그래프에서 읽는다.' }
      ] },
    { id: 'tcount', n: '삼각함수가 있는 방정식의 실근의 개수', s: 't 하나에 x 가 몇 개인지 센다', ty: [], chk: [],
      gist: { f: X1U4.tc1(1), box: ['t = sin x 로 놓으면 −1 ≤ t ≤ 1', 't = 1, t = −1 이면 x 는 1개, 그 사이면 2개'], t: ['t 의 방정식을 먼저 풀고, t 마다 x 의 개수를 센다. 개수는 ' + X1R02 + ' 에서 센 것이다.'] },
      cards: [
        { k: 'see', h: 't 하나에 x 가 몇 개',
          t0: [X1R02 + ' 에서 방정식 sin x = t 의 서로 다른 실근의 개수는 t 의 값에 따라 0, 1, 2 가운데 하나다. 곡선 y = sin x 와 직선 y = t 가 만나는 점의 개수다.'],
          f: X1U4.tc0, ctl: { k: 'slide', min: -1.25, max: 1.25, step: .25, v: .5, name: '직선 y = t 의 t', lab: function (v) { return 't = ' + X1N(v); } }, cap: X1U4.tc0c,
          t: ['막대로 직선 y = t 를 위아래로 옮겨 본다. 직선이 점 ' + NB('(' + fr('π', '2') + ', 1)') + ' 이나 점 ' + NB('(' + fr('3π', '2') + ', −1)') + ' 을 지나면 1개다. ' + NB('−1 &lt; t &lt; 1') + ' 이면 2개, ' + NB('t &gt; 1') + ' 이거나 ' + NB('t &lt; −1') + ' 이면 0개다.', '방정식 cos x = t 도 같다. t = 1 이면 x = 0 하나, t = −1 이면 x = π 하나다.', '그래서 <b>실근의 개수가 홀수</b>라는 조건은 t = 1 과 t = −1 가운데 하나만 쓰였다는 뜻이다.'] },
        { k: 'rule', h: '개수로 읽는 t 의 값',
          f: X1U4.tc1, ctl: { k: 'tabs', o: ['4개', '3개', '2개', '1개'], v: 0 }, cap: X1U4.tc1c,
          rows: [['4', '−1 과 1 사이에 2개'], ['3', '사이에 1개, 1 또는 −1'], ['2', '사이에 1개뿐, 또는 1 과 −1'], ['1', '1 또는 −1 하나뿐']], rh: ['x 의 개수', 't 의 해'],
          box: ['t = sin x 또는 t = cos x 로 놓고 t 의 방정식부터 푼다', 't 의 해 가운데 −1 ≤ t ≤ 1 인 것만 남긴다'],
          t: ['표는 ' + X1R02 + ' 에서 t 의 방정식이 이차방정식일 때다. t 의 두 해가 같으면 한 번만 센다. 단추를 누르면 줄마다 보기 하나가 그림으로 나온다.', 't 의 이차방정식은 미지수 k 가 있어도 인수분해가 되게 나오는 일이 많다. 판별식보다 인수분해를 먼저 해 본다.'] },
        { k: 'walk', h: '실근의 개수가 3 일 때', q: X1R02 + ' 일 때, x 에 대한 방정식 ' + NB('2 ' + sq('sin') + ' x − (2k + 1) sin x + k = 0') + ' 의 서로 다른 실근의 개수가 3 이 되도록 하는 양수 k 에 대하여, 이 방정식의 모든 실근의 합은?',
          f: X1U4.tc2, ctl: { k: 'slide', min: .25, max: 1.25, step: .25, v: .75, name: '직선 y = k 의 k', lab: function (v) { return 'k = ' + X1N(v); } }, cap: X1U4.tc2c,
          steps: [[NB('(2t − 1)(t − k) = 0'), 'sin x 한 가지만 있고 제곱이 있다. t = sin x 로 놓고 t 의 이차방정식으로 본다. k 가 있어도 인수분해가 된다.'],
            [NB('t = ' + fr('1', '2')) + ' 에서 x 는 2개', fr('1', '2') + ' 은 −1 과 1 사이에 있다. 그림의 초록 점 2개다.'],
            ['t = k 에서 x 는 1개', '모두 3개이므로 1개가 더 있어야 한다. x 가 1개뿐인 t 는 1 과 −1 이다.'],
            ['k = 1', 'k 는 양수다. 이때 ' + NB('x = ' + fr('π', '2')) + ' 다.'],
            [NB(fr('π', '6') + ' + ' + fr('5π', '6') + ' + ' + fr('π', '2') + ' = ' + fr('3π', '2')), NB('sin x = ' + fr('1', '2')) + ' 의 두 실근은 직선 ' + NB('x = ' + fr('π', '2')) + ' 에 대하여 대칭이라 합이 π 다.']], a: fr('3π', '2'),
          ask: [NB('k = ' + fr('1', '2')) + ' 이면 실근은 몇 개일까?', '2개다. t 의 두 해가 같아져 ' + NB('sin x = ' + fr('1', '2')) + ' 하나만 남는다. 막대를 k = 0.5 에 놓으면 두 직선이 겹친다.'] },
        { k: 'walk', h: '되풀이하는 횟수와 실근의 개수', q: '자연수 n 에 대하여 ' + X1R02 + ' 일 때, 방정식 ' + NB('2 ' + sq('sin') + ' nx − sin nx − 1 = 0') + ' 의 서로 다른 실근의 개수가 12 다. n 의 값은?',
          f: X1U4.tc3, ctl: { k: 'slide', min: 1, max: 4, step: 1, v: 1, name: '곡선 y = sin nx 의 n', lab: function (v) { return 'n = ' + v; } }, cap: X1U4.tc3c,
          steps: [[NB('(2t + 1)(t − 1) = 0'), 't = sin nx 로 놓는다.'],
            [NB('t = −' + fr('1', '2')) + ' 에서 x 는 2n개', '곡선 y = sin nx 는 ' + X1R02 + ' 에서 같은 모양을 n번 되풀이한다. 한 번에 2개씩이다. 막대를 n = 2 에 놓으면 붉은 점이 4개다.'],
            ['t = 1 에서 x 는 n개', '최댓값 1 을 갖는 점은 한 번 되풀이할 때마다 하나다. 그림의 초록 점이다.'],
            ['2n + n = 12, n = 4', '']], a: '4',
          ask: ['n = 4 일 때 가장 작은 실근은?', NB('sin 4x = 1') + ' 에서 ' + NB('4x = ' + fr('π', '2') + ',') + ' ' + NB('x = ' + fr('π', '8')) + ' 이다. ' + NB('sin 4x = −' + fr('1', '2')) + ' 의 실근은 4x 가 π 보다 커야 하므로 이보다 크다.'] },
        { k: 'trap', h: '구간의 끝을 빠뜨리는 실수',
          f: X1U4.tc4, ctl: { k: 'tabs', o: ['끝을 뺄 때', '끝을 넣을 때'], v: 1 }, cap: X1U4.tc4c,
          bad: NB('0 ≤ x ≤ 2π') + ' 에서 방정식 sin x = 0 의 실근을 x = 0, x = π 의 2개라고 센다.',
          good: 'x = 2π 도 실근이다. 3개다. 오른쪽 끝에 등호가 있으면 곡선이 한 번 되풀이하고 돌아온 점 (2π, 0) 이 하나 더 들어온다. sin x = 0, cos x = 1 처럼 <b>구간의 끝에서 성립하는 방정식</b>은 등호를 보고 센다.' }
      ] },
    { id: 'tgraph', n: '삼각함수의 그래프에서 읽는 길이', s: '두 교점 사이의 거리와 직선 y = k 의 k 를 바꿔 읽는다', ty: [], chk: [],
      gist: { f: X1U4.tg0(4), box: ['곡선 y = a sin bx 의 ' + NB('0 ≤ x ≤ ' + fr('π', 'b')) + ' 인 부분이 직선 y = k 와 만나는 두 점은 직선 ' + NB('x = ' + fr('π', '2b')) + ' 에 대하여 대칭', '두 점 사이의 거리가 주기의 ' + fr('1', '3') + ' 이면 k 는 최댓값의 ' + fr('1', '2')], t: ['두 교점 사이의 거리를 주기로 나누면 각이 나오고, 각에서 k 의 값이 나온다. 거꾸로도 읽는다.'] },
      cards: [
        { k: 'see', h: '곡선과 직선 y = k 가 만나는 두 점',
          t0: ['함수 ' + NB('y = 2 sin ' + fr('π', '6') + 'x') + ' 의 주기는 12 다. ' + NB('0 ≤ x ≤ 6') + ' 에서 곡선은 x축 위쪽에 있고, x = 3 에서 최댓값 2 를 갖는다. 곡선의 이 부분이 직선 y = 1 과 만나는 두 점 ' + XUP('A') + ', ' + XUP('B') + ' 의 x좌표는 1 과 5 다.'],
          f: X1U4.tg0, ctl: { k: 'slide', min: 1, max: 4, step: 1, v: 4, name: '선분 AB 의 길이', lab: function (v) { return XUP('AB') + ' = ' + v; } }, cap: X1U4.tg0c,
          t: ['두 점 ' + XUP('A') + ', ' + XUP('B') + ' 는 <b>직선 x = 3 에 대하여 대칭</b>이다. x좌표의 합은 언제나 6, 곧 주기의 절반이다.', '막대로 선분 ' + XUP('AB') + ' 의 길이를 바꿔 본다. 길이가 4, 곧 주기의 ' + fr('1', '3') + ' 일 때 k = 1 은 최댓값 2 의 절반이다.', '까닭: 점 ' + XUP('A') + ' 는 직선 x = 3 에서 선분 ' + XUP('AB') + ' 의 길이의 절반 2 만큼 왼쪽, x = 1 에 있다. 주기 12 가 각 2π 에 해당하므로 x = 1 은 각 ' + fr('π', '6') + ' 이고 ' + NB('sin ' + fr('π', '6') + ' = ' + fr('1', '2')) + ' 이다.'] },
        { k: 'rule', h: '거리와 k 의 값을 바꿔 읽는 표',
          f: X1U4.tg1, ctl: { k: 'tabs', o: ['첫째 줄', '둘째 줄', '셋째 줄', '넷째 줄'], v: 1 }, cap: X1U4.tg1c,
          rows: [['주기의 ' + fr('1', '2'), '0'], ['주기의 ' + fr('1', '3'), '최댓값의 ' + fr('1', '2')], ['주기의 ' + fr('1', '4'), '최댓값의 ' + fr(rt('2'), '2')], ['주기의 ' + fr('1', '6'), '최댓값의 ' + fr(rt('3'), '2')]], rh: ['선분 AB 의 길이', 'k 의 값'],
          box: ['주기가 T, 선분 AB 의 길이가 d 일 때', NB('점 A 에서 bx 의 값 = ' + fr('π', '2') + ' − ' + fr('d', 'T') + ' × π')],
          t: ['곡선 ' + NB('y = a sin bx') + ' (a, b 는 양수) 의 ' + NB('0 ≤ x ≤ ' + fr('π', 'b')) + ' 인 부분이 직선 y = k 와 만나는 두 점을 x좌표가 작은 것부터 ' + XUP('A') + ', ' + XUP('B') + ' 라 할 때의 표다. 여기서 ' + NB('0 ≤ k &lt; a') + ' 다. k 는 a × sin (점 ' + XUP('A') + ' 에서 bx 의 값) 이다.', '상자의 까닭: 함수가 최댓값을 갖는 점에서 ' + NB('bx = ' + fr('π', '2')) + ' 다. 점 ' + XUP('A') + ' 는 거기에서 선분 ' + XUP('AB') + ' 의 길이의 절반만큼 왼쪽에 있고, 길이 T 가 각 2π 이므로 길이 ' + fr('d', '2') + ' 는 각 ' + NB(fr('d', 'T') + ' × π') + ' 다.', '곡선 ' + NB('y = a cos bx') + ' 는 같은 곡선을 x축의 방향으로 평행이동한 것이다. 직선 y = k 와 만나는 이웃한 두 점 사이의 거리는 같은 표로 읽는다.'] },
        { k: 'walk', h: '거리에서 찾는 k 의 값', q: '함수 ' + NB('y = 4 sin ' + fr('π', '6') + 'x') + ' (0 ≤ x ≤ 6) 의 그래프가 직선 y = k 와 서로 다른 두 점 ' + XUP('A') + ', ' + XUP('B') + ' 에서 만난다. 선분 ' + XUP('AB') + ' 의 길이가 2 일 때, 상수 k 의 값은?',
          f: X1U4.tg2, ctl: { k: 'slide', min: 1, max: 4, step: 1, v: 2, name: '선분 AB 의 길이', lab: function (v) { return XUP('AB') + ' = ' + v; } }, cap: X1U4.tg2c,
          steps: [['주기는 12', '길이를 각으로 바꾸려면 주기부터 구한다. ' + NB('2π ÷ ' + fr('π', '6') + ' = 12') + ' 다.'],
            ['x = 3 에서 최댓값 4', NB('0 ≤ x ≤ 6') + ' 에서 곡선은 x축 위쪽에 있고 x = 3 에서 최댓값을 갖는다. 두 점 ' + XUP('A') + ', ' + XUP('B') + ' 는 직선 x = 3 에 대하여 대칭이다.'],
            [XUP('A') + ' 의 x좌표는 2', '3 에서 선분 ' + XUP('AB') + ' 의 길이의 절반 1 만큼 왼쪽이다.'],
            [NB('k = 4 sin ' + fr('π', '3') + ' = 2' + rt('3')), 'x = 2 를 식에 넣는다. ' + NB(fr('π', '6') + ' × 2 = ' + fr('π', '3')) + ' 이다.']],
          a: NB('2' + rt('3')), ask: ['선분 ' + XUP('AB') + ' 의 길이가 4 이면 k 의 값은?', '2. 막대를 ' + XUP('AB') + ' = 4 에 놓으면 ' + XUP('A') + ' 의 x좌표는 1 이고 ' + NB('4 sin ' + fr('π', '6') + ' = 2') + ' 다.'] },
        { k: 'walk', h: '넓이에서 찾는 주기', q: '양수 b 에 대하여 함수 ' + NB('y = 3 sin bx') + ' (' + NB('0 ≤ x ≤ ' + fr('π', 'b')) + ') 의 그래프가 직선 ' + NB('y = ' + fr('3', '2')) + ' 과 만나는 두 점을 ' + XUP('A') + ', ' + XUP('B') + ' 라 하자. 삼각형 ' + XUP('OAB') + ' 의 넓이가 π 일 때, b 의 값은? (단, ' + XUP('O') + ' 는 원점이다.)',
          f: X1U4.tg3, ctl: { k: 'slide', min: .5, max: 2, step: .5, v: 1, name: '식 y = 3 sin bx 의 b', lab: function (v) { return 'b = ' + (v === .5 ? fr('1', '2') : v === 1.5 ? fr('3', '2') : v); } }, cap: X1U4.tg3c,
          steps: [[fr('3', '2') + ' 은 최댓값 3 의 절반', '직선 ' + NB('y = ' + fr('3', '2')) + ' 의 ' + fr('3', '2') + ' 이 최댓값 3 의 몇 배인지부터 본다. 절반이면 표의 둘째 줄이다.'],
            [NB(XUP('AB') + ' = ' + fr('1', '3') + ' × ' + fr('2π', 'b') + ' = ' + fr('2π', '3b')), 'sin 의 값이 ' + fr('1', '2') + ' 인 각은 ' + fr('π', '6') + ', ' + fr('5π', '6') + ' 이고 두 각의 차는 ' + fr('2π', '3') + ' 다. 한 바퀴 2π 의 ' + fr('1', '3') + ' 이므로 두 점 ' + XUP('A') + ', ' + XUP('B') + ' 사이의 거리도 주기 ' + fr('2π', 'b') + ' 의 ' + fr('1', '3') + ' 이다. 두 점의 좌표를 하나씩 구하지 않는다.'],
            [NB('넓이 = ' + fr('1', '2') + ' × ' + fr('2π', '3b') + ' × ' + fr('3', '2') + ' = ' + fr('π', '2b')), '밑변을 ' + XUP('AB') + ' 로 보면 높이는 원점 ' + XUP('O') + ' 에서 직선 ' + NB('y = ' + fr('3', '2')) + ' 까지의 거리 ' + fr('3', '2') + ' 이다.'],
            [NB('b = ' + fr('1', '2')), NB(fr('π', '2b') + ' = π') + ' 를 푼다.']],
          a: fr('1', '2'), ask: ['이때 점 ' + XUP('A') + ' 의 x좌표는?', fr('π', '3') + '. ' + NB('3 sin ' + fr('x', '2') + ' = ' + fr('3', '2')) + ' 에서 ' + NB(fr('x', '2') + ' = ' + fr('π', '6')) + ' 이다.'] },
        { k: 'walk', h: 'tan 의 그래프에서 찾는 주기', q: '양수 a 에 대하여 함수 ' + NB('y = tan ' + fr('πx', 'a')) + ' 의 그래프가 직선 ' + NB('y = ' + rt('3')) + ' 과 만나는 점 가운데 x좌표가 양수인 것을 x좌표가 작은 것부터 차례로 ' + XUP('A') + ', ' + XUP('B') + ' 라 하자. 삼각형 ' + XUP('OAB') + ' 의 넓이가 2' + rt('3') + ' 일 때, a 의 값은? (단, ' + XUP('O') + ' 는 원점이다.)',
          f: X1TP(),
          steps: [['주기는 a', 'tan 의 주기는 π 를 x 의 계수로 나눈 것이다. ' + NB('π ÷ ' + fr('π', 'a') + ' = a') + ' 다.'],
            [NB(XUP('AB') + ' = a'), '곡선에서 이웃한 두 점근선 사이에 있는 부분은 직선 ' + NB('y = ' + rt('3')) + ' 과 한 번만 만난다. 그래서 이웃한 두 점 ' + XUP('A') + ', ' + XUP('B') + ' 사이의 거리는 주기와 같다. 두 점의 좌표는 구하지 않는다.'],
            [NB('넓이 = ' + fr('1', '2') + ' × a × ' + rt('3') + ' = 2' + rt('3')), '밑변을 ' + XUP('AB') + ' 로 보면 높이는 원점 ' + XUP('O') + ' 에서 직선 ' + NB('y = ' + rt('3')) + ' 까지의 거리 ' + rt('3') + ' 이다.'],
            ['a = 4', '']], a: '4',
          ask: ['이때 점 ' + XUP('A') + ' 의 x좌표는?', fr('4', '3') + '. ' + NB('tan ' + fr('πx', '4') + ' = ' + rt('3')) + ' 에서 ' + NB(fr('πx', '4') + ' = ' + fr('π', '3')) + ' 이다.'] },
        { k: 'trap', h: 'tan 의 그래프에 대칭을 쓰는 실수',
          f: X1U4.tg5, ctl: { k: 'slide', min: -1, max: 1, step: 1, v: 1, name: '직선 y = k 의 k', lab: function (v) { return 'k = ' + sgn(v); } }, cap: X1U4.tg5c,
          bad: '함수 ' + NB('y = tan ' + fr('π', '4') + 'x') + ' 의 그래프와 직선 y = 1 이 만나는 이웃한 두 점의 x좌표를 더하면 주기의 절반이라고 놓는다.',
          good: 'tan 의 그래프는 이웃한 두 점근선 사이에서 계속 증가하므로 그런 대칭축이 없다. 이웃한 두 점근선 사이에 있는 부분은 직선 y = k 와 한 번만 만난다. 막대로 k 를 바꾸면 두 점 ' + XUP('A') + ', ' + XUP('B') + ' 의 x좌표의 합은 달라지지만, 선분 ' + XUP('AB') + ' 의 길이는 k 가 얼마이든 주기 4 와 같다.' }
      ] },
    { id: 'law', n: '사인법칙과 코사인법칙 고르기', s: '주어진 것을 보고 고른다', ty: [], chk: [],
      gist: { box: ['두 변과 끼인각, 또는 세 변: 코사인법칙', '마주 보는 변과 각, 또는 외접원의 반지름: 사인법칙', '원에 내접하는 사각형: 마주 보는 두 각의 cos 값은 부호만 다르다'], t: ['무엇이 주어졌는지 먼저 본다. 법칙은 주어진 것이 정한다.'] },
      cards: [
        { k: 'rule', h: '주어진 것이 법칙을 정한다',
          rows: [['두 변과 그 끼인각', '코사인법칙으로 나머지 변'], ['세 변', '코사인법칙으로 각'], ['한 변과 두 각', '사인법칙으로 다른 변'], ['외접원의 반지름', '사인법칙']], rh: ['주어진 것', '쓰는 것'],
          box: [NB(fr('a', 'sin A') + ' = ' + fr('b', 'sin B') + ' = ' + fr('c', 'sin C') + ' = 2R'), NB(sq('a') + ' = ' + sq('b') + ' + ' + sq('c') + ' − 2bc cos A')],
          t: ['사인법칙은 변과 그 변이 마주 보는 각을 짝짓는다. 짝이 한 쌍 주어지면 외접원의 반지름이 정해진다.', '코사인법칙은 세 변과 각 하나를 잇는다. 넷 가운데 셋을 알면 나머지 하나가 나온다.'] },
        { k: 'walk', h: '두 법칙을 차례로', q: '삼각형 ' + XUP('ABC') + ' 에서 ' + NB(XUP('AB') + ' = 3,') + ' ' + NB(XUP('AC') + ' = 5,') + ' ' + NB('∠' + XUP('A') + ' = 120°') + ' 일 때, 삼각형 ' + XUP('ABC') + ' 의 외접원의 반지름의 길이는?',
          f: X1TRI(),
          steps: [[NB(sq(XUP('BC')) + ' = ' + sq('3') + ' + ' + sq('5') + ' − 2 × 3 × 5 × cos 120°') + ' ' + NB('= 49'), '두 변과 끼인각이 주어졌다. 코사인법칙이다. ' + NB('cos 120° = −' + fr('1', '2')) + ' 이라 15 를 더하게 된다.'],
            [NB(XUP('BC') + ' = 7'), ''],
            [NB(fr('7', 'sin 120°') + ' = 2R'), '외접원의 반지름을 묻는다. 사인법칙이다. 각 ' + XUP('A') + ' 와 마주 보는 변 ' + XUP('BC') + ' 를 짝짓는다.'],
            [NB('R = ' + fr('7', rt('3')) + ' = ' + fr('7' + rt('3'), '3')), NB('sin 120° = ' + fr(rt('3'), '2')) + ' 이다.']], a: fr('7' + rt('3'), '3'),
          ask: ['순서를 바꿀 수 있을까?', '없다. 사인법칙을 쓰려면 마주 보는 변과 각이 한 쌍 있어야 하는데, 처음에는 각 ' + XUP('A') + ' 와 마주 보는 변 ' + XUP('BC') + ' 를 모른다.'] },
        { k: 'see', h: '원에 내접하는 사각형',
          t0: ['원에 내접하는 사각형에서 마주 보는 두 각의 크기의 합은 180° 다.'],
          f: X1QUAD(),
          t: ['까닭: 각 ' + XUP('B') + ' 와 각 ' + XUP('D') + ' 는 현 ' + XUP('AC') + ' 의 양쪽에 있는 원주각이다. 원주각의 크기는 중심각의 크기의 절반이고, 두 호의 중심각의 크기를 더하면 360° 다.', NB('∠' + XUP('B') + ' = θ') + ' 라 하면 ' + NB('cos ' + XUP('D') + ' = cos (180° − θ) = −cos θ') + ' 다. 대각선 ' + XUP('AC') + ' 는 두 삼각형이 함께 쓰는 변이므로, 코사인법칙을 두 번 써서 같다고 놓는다.'] },
        { k: 'walk', h: '같은 변을 두 번 구한다', q: '원에 내접하는 사각형 ' + XUP('ABCD') + ' 에서 ' + NB(XUP('AB') + ' = 3,') + ' ' + NB(XUP('BC') + ' = 5,') + ' ' + NB(XUP('CD') + ' = 3,') + ' ' + NB(XUP('DA') + ' = 8') + ' 일 때, 선분 ' + XUP('AC') + ' 의 길이는?',
          f: X1QUAD(),
          steps: [[NB('∠' + XUP('B') + ' = θ') + ' 라 하면 ' + NB('cos ' + XUP('D') + ' = −cos θ'), '마주 보는 두 각의 크기의 합이 180° 다. 모르는 각을 하나로 줄인다.'],
            ['삼각형 ' + XUP('ABC') + ': ' + NB(sq(XUP('AC')) + ' = 34 − 30 cos θ'), '두 변 3, 5 와 끼인각 θ 에 코사인법칙을 쓴다.'],
            ['삼각형 ' + XUP('ACD') + ': ' + NB(sq(XUP('AC')) + ' = 73 + 48 cos θ'), '두 변 3, 8 과 끼인각 180° − θ 다. cos 의 부호가 바뀌어 더하게 된다.'],
            [NB('cos θ = −' + fr('1', '2') + ',') + ' ' + NB(sq(XUP('AC')) + ' = 49'), '두 식을 같다고 놓으면 78 cos θ = −39 다.'],
            [NB(XUP('AC') + ' = 7'), '']], a: '7',
          ask: ['θ 는 몇 도일까?', NB('cos θ = −' + fr('1', '2')) + ' 이므로 θ = 120° 다. 마주 보는 각 ' + XUP('D') + ' 는 60° 다.'] },
        { k: 'trap', h: 'sin 의 값으로 각을 정하는 실수',
          f: X1FG.sinA,
          bad: '사인법칙으로 ' + NB('sin A = ' + fr('1', '2')) + ' 을 얻고 바로 A = 30° 라고 쓴다.',
          good: '삼각형의 각 가운데 ' + NB('sin A = ' + fr('1', '2')) + ' 인 것은 30° 와 150° 두 개다. 그림의 반원 위에 y좌표가 ' + fr('1', '2') + ' 인 점이 2개 있다. 다른 조건으로 하나를 가려야 한다. 각의 크기를 하나로 정하고 싶으면 코사인법칙을 쓴다. cos 의 값은 예각이면 양수, 둔각이면 음수다.' }
      ] },
    { id: 'chord', n: '원 안의 삼각형: 현과 각', s: '같은 원이면 2R 이 같다', ty: [], chk: [],
      gist: { f: X1CH(0), box: ['현의 길이 = 2R × sin (그 현을 보는 원주각)', '한 각을 같이 쓰는 두 삼각형의 넓이의 비 = 그 각을 낀 두 변의 곱의 비'], t: ['한 원 위의 점들로 만든 삼각형은 외접원이 모두 같다. 2R 을 한 번 구하면 다른 삼각형에 그대로 쓴다.'] },
      cards: [
        { k: 'see', h: '현 하나와 원주각 하나',
          t0: ['반지름의 길이가 R 인 원에서 현 ' + XUP('BC') + ' 를 보는 원주각의 크기가 θ 이면 ' + NB(XUP('BC') + ' = 2R sin θ') + ' 다. 삼각형 ' + XUP('ABC') + ' 에 쓴 사인법칙이다.'],
          f: X1CH, ctl: { k: 'slide', min: 45, max: 135, step: 15, v: 105, name: '점 A 의 위치', lab: function () { return '점 ' + XUP('A') + ' 를 호 위에서 옮긴다'; } },
          cap: function () { return '점 ' + XUP('A') + ' 가 호 위의 어디에 있어도 현 ' + XUP('BC') + ' 를 보는 원주각 θ 의 크기는 같다. 이 그림에서는 θ = 60° 다.'; },
          t: ['막대로 점 ' + XUP('A') + ' 를 호 위에서 옮겨 본다. 현 ' + XUP('BC') + ' 를 보는 원주각의 크기는 그대로다. 그래서 현의 길이는 <b>원의 크기와 원주각의 크기</b>만으로 정해진다.', '문제에 원이 있으면 현마다 그 현을 보는 각을 찾는다. 현과 각이 한 쌍 주어진 곳에서 2R 을 구하고, 구하려는 현에서는 각만 찾으면 된다.'] },
        { k: 'rule', h: '원이 보이면 꺼내는 것',
          rows: [['같은 호를 보는 두 원주각', '크기가 같음'], ['지름을 보는 원주각', '90°'], ['내접하는 사각형의 마주 보는 두 각', 'sin 은 같고 cos 은 부호만 반대'], ['한 각을 같이 쓰는 두 삼각형', '넓이의 비 = 낀 두 변의 곱의 비']], rh: ['보이는 것', '쓰는 것'],
          box: [NB('현의 길이 = 2R × sin (원주각)'), NB('넓이 = ' + fr('1', '2') + ' ab sin C')],
          t: ['넓이의 식에서 a, b 는 두 변의 길이, C 는 그 끼인각이다.', '넓이의 비의 까닭: 끼인각이 같거나 더해서 180° 이면 sin 의 값이 같다. 넓이의 식에서 두 변의 곱만 남는다.', '원에 내접하는 사각형을 대각선으로 자른 두 삼각형이 바로 이 경우다.'] },
        { k: 'walk', h: '다른 삼각형으로 옮기는 2R', q: '한 원 위에 네 점 ' + XUP('A') + ', ' + XUP('B') + ', ' + XUP('C') + ', ' + XUP('D') + ' 가 그림과 같이 있다. ' + NB(XUP('BC') + ' = 3,') + ' ' + NB('∠' + XUP('BAC') + ' = 30°,') + ' ' + NB('∠' + XUP('ABD') + ' = 45°') + ' 일 때, 선분 ' + XUP('AD') + ' 의 길이는?',
          f: X1CH(1),
          steps: [[NB(fr('3', 'sin 30°') + ' = 2R,') + ' ' + NB('2R = 6'), '삼각형 ' + XUP('ABC') + ' 에서 변 ' + XUP('BC') + ' 와 마주 보는 각이 한 쌍으로 주어졌다. 사인법칙으로 2R 부터 구한다.'],
            [NB(fr(XUP('AD'), 'sin 45°') + ' = 2R'), '삼각형 ' + XUP('ABD') + ' 도 같은 원에 내접한다. 현 ' + XUP('AD') + ' 를 보는 각이 ∠' + XUP('ABD') + ' 다.'],
            [NB(XUP('AD') + ' = 6 × ' + fr(rt('2'), '2') + ' = 3' + rt('2')), '']], a: '3' + rt('2'),
          ask: ['선분 ' + XUP('AB') + ' 의 길이를 구하려면 무엇을 더 알아야 할까?', '현 ' + XUP('AB') + ' 를 보는 원주각의 크기다. ∠' + XUP('ACB') + ' 나 ∠' + XUP('ADB') + ' 다.'] },
        { k: 'walk', h: '넓이의 비에서 꺼내는 변', q: '원에 내접하는 사각형 ' + XUP('ABCD') + ' 에서 ' + NB(XUP('AB') + ' = 2,') + ' ' + NB(XUP('AD') + ' = 3,') + ' ' + NB(XUP('CB') + ' = ' + XUP('CD')) + ' 이다. 삼각형 ' + XUP('ABD') + ' 와 삼각형 ' + XUP('BCD') + ' 의 넓이의 비가 2 : 3 일 때, 선분 ' + XUP('BD') + ' 의 길이는?',
          f: X1CH(2),
          steps: [[NB('sin ' + XUP('A') + ' = sin ' + XUP('C')), '마주 보는 두 각 ' + XUP('A') + ', ' + XUP('C') + ' 의 크기의 합이 180° 다.'],
            [NB('2 × 3 : ' + sq(XUP('CB')) + ' = 2 : 3'), '두 삼각형의 넓이는 ' + NB(fr('1', '2') + ' × 2 × 3 × sin ' + XUP('A')) + ' 와 ' + NB(fr('1', '2') + ' × ' + sq(XUP('CB')) + ' × sin ' + XUP('C')) + ' 다. sin 의 값이 같아 변의 곱의 비만 남는다.'],
            [NB(XUP('CB') + ' = ' + XUP('CD') + ' = 3'), NB(sq(XUP('CB')) + ' = 9') + ' 다.'],
            [NB(sq(XUP('BD')) + ' = 13 − 12 cos ' + XUP('A') + ',') + ' ' + NB(sq(XUP('BD')) + ' = 18 + 18 cos ' + XUP('A')), '선분 ' + XUP('BD') + ' 를 두 삼각형에서 한 번씩 구한다. ' + NB('cos ' + XUP('C') + ' = −cos ' + XUP('A')) + ' 다.'],
            [NB('cos ' + XUP('A') + ' = −' + fr('1', '6') + ',') + ' ' + NB(sq(XUP('BD')) + ' = 15'), '두 식을 같다고 놓으면 ' + NB('30 cos ' + XUP('A') + ' = −5') + ' 다.']], a: rt('15'),
          ask: ['사각형 ' + XUP('ABCD') + ' 의 넓이는?', NB('sin ' + XUP('A') + ' = ' + fr(rt('35'), '6')) + ' 이다. ' + NB(fr('1', '2') + ' × (6 + 9) × ' + fr(rt('35'), '6') + ' = ' + fr('5' + rt('35'), '4')) + ' 다.'] },
        { k: 'trap', h: '다른 원의 2R 을 옮기는 실수',
          f: X1CH(3),
          bad: '삼각형 ' + XUP('ABC') + ' 에서 구한 2R 을, 변 ' + XUP('AC') + ' 를 같이 쓴다는 이유로 삼각형 ' + XUP('ACD') + ' 에 그대로 쓴다.',
          good: '2R 은 외접원의 지름이다. 점 ' + XUP('D') + ' 가 삼각형 ' + XUP('ABC') + ' 의 외접원 위에 있지 않으면 삼각형 ' + XUP('ACD') + ' 의 외접원은 다른 원이다. ‘네 점이 한 원 위에 있다’, ‘원에 내접하는 사각형’ 이라는 말이 있을 때만 옮긴다. 없으면 같이 쓰는 변 ' + XUP('AC') + ' 의 길이로 두 삼각형을 잇는다.' }
      ] },
    { id: 'simc', n: '원이 만드는 닮은 삼각형', s: '두 직선이 만나는 점에서 찾는다', ty: [], chk: [],
      gist: { f: X1SM(0), box: ['원 위의 네 점을 이은 두 직선이 만나면 닮은 삼각형 한 쌍이 생긴다', '닮음비는 크기가 같은 각끼리 짝지어 쓴다', '크기가 같은 원주각을 마주 보는 현은 길이가 같다'], t: ['길이의 비가 주어진 원 문제에서 먼저 찾는다.'] },
      cards: [
        { k: 'see', h: '두 현이 만나는 점',
          t0: ['원 위의 네 점 ' + XUP('A') + ', ' + XUP('B') + ', ' + XUP('C') + ', ' + XUP('D') + ' 에 대하여 두 현 ' + XUP('AB') + ' 와 ' + XUP('CD') + ' 가 점 ' + XUP('P') + ' 에서 만난다.'],
          f: X1SM(0),
          t: ['삼각형 ' + XUP('PAC') + ' 와 삼각형 ' + XUP('PDB') + ' 를 본다. 각 ' + XUP('PAC') + ' 와 각 ' + XUP('PDB') + ' 는 같은 호 ' + XUP('BC') + ' 를 보는 원주각이므로 크기가 같다. 점 ' + XUP('P') + ' 에서 마주 보는 두 각도 크기가 같다.', '두 각의 크기가 각각 같으므로 <b>두 삼각형은 닮았다.</b> 그래서 ' + NB(XUP('PA') + ' : ' + XUP('PD') + ' = ' + XUP('PC') + ' : ' + XUP('PB')) + ' 이다.'] },
        { k: 'rule', h: '닮은 삼각형을 찾는 곳',
          rows: [['두 현이 원 안에서 만난다', '만나는 점과 현의 끝 점으로 만든 두 삼각형'], ['두 현의 연장선이 원 밖에서 만난다', '원 밖의 점을 같이 쓰는 두 삼각형'], ['크기가 같은 두 원주각', '마주 보는 두 현의 길이가 같다']], rh: ['보이는 것', '꺼내는 것'],
          box: ['두 현 AB, CD 또는 그 연장선이 점 P 에서 만나면', NB(XUP('PA') + ' × ' + XUP('PB') + ' = ' + XUP('PC') + ' × ' + XUP('PD'))],
          t: ['닮음비의 식 ' + NB(XUP('PA') + ' : ' + XUP('PD') + ' = ' + XUP('PC') + ' : ' + XUP('PB')) + ' 를 곱으로 쓴 것이 상자의 식이다.', '원 밖에서 만날 때는 원에 내접하는 사각형의 성질을 쓴다. 마주 보는 두 각의 크기의 합이 180° 이므로, 한 외각의 크기는 그와 마주 보는 내각의 크기와 같다.', '각 ' + XUP('BAC') + ' 와 각 ' + XUP('CAD') + ' 의 크기가 같으면 현 ' + XUP('BC') + ' 와 현 ' + XUP('CD') + ' 의 길이가 같다. 현의 길이가 2R × sin (원주각) 이기 때문이다.'] },
        { k: 'walk', h: '기본 · 두 현이 원 안에서 만날 때', q: '원 위의 네 점 ' + XUP('A') + ', ' + XUP('B') + ', ' + XUP('C') + ', ' + XUP('D') + ' 에 대하여 두 현 ' + XUP('AB') + ', ' + XUP('CD') + ' 가 점 ' + XUP('P') + ' 에서 만난다. ' + NB(XUP('PA') + ' = 2,') + ' ' + NB(XUP('PB') + ' = 6,') + ' ' + NB(XUP('PC') + ' = 3,') + ' ' + NB(XUP('AC') + ' = 4') + ' 일 때, 선분 ' + XUP('BD') + ' 의 길이는?',
          f: X1SM(0),
          steps: [['삼각형 ' + XUP('PAC') + ' 와 삼각형 ' + XUP('PDB') + ' 는 닮음', '같은 호 ' + XUP('BC') + ' 를 보는 두 원주각 ' + XUP('PAC') + ', ' + XUP('PDB') + ' 의 크기가 같고, 점 ' + XUP('P') + ' 에서 마주 보는 두 각의 크기가 같다.'],
            [NB(XUP('PA') + ' : ' + XUP('PD') + ' = ' + XUP('PC') + ' : ' + XUP('PB')), '크기가 같은 각끼리 짝짓는다. 꼭짓점 ' + XUP('A') + ' 의 짝은 ' + XUP('D') + ', ' + XUP('C') + ' 의 짝은 ' + XUP('B') + ' 다.'],
            [NB('2 : ' + XUP('PD') + ' = 3 : 6,') + ' ' + NB(XUP('PD') + ' = 4'), ''],
            [NB(XUP('AC') + ' : ' + XUP('DB') + ' = 2 : 4'), '닮음비는 ' + NB(XUP('PA') + ' : ' + XUP('PD')) + ' 다.'],
            [NB(XUP('BD') + ' = 8'), XUP('AC') + ' = 4 의 2배다.']], a: '8',
          ask: [XUP('PD') + ' 만 구하는 문제였다면?', NB(XUP('PA') + ' × ' + XUP('PB') + ' = ' + XUP('PC') + ' × ' + XUP('PD')) + ' 에 바로 넣는다. ' + NB('2 × 6 = 3 × ' + XUP('PD')) + ' 에서 ' + XUP('PD') + ' = 4 다.'] },
        { k: 'walk', h: '고난도 · 원 밖에서 만날 때', q: '사각형 ' + XUP('ABCD') + ' 가 한 원에 내접하고, 직선 ' + XUP('AB') + ' 와 직선 ' + XUP('DC') + ' 가 점 ' + XUP('P') + ' 에서 만난다. ' + NB(XUP('PB') + ' = 4,') + ' ' + NB(XUP('PC') + ' = 5,') + ' ' + NB(XUP('BC') + ' = 3,') + ' ' + NB(XUP('AB') + ' = 6') + ' 일 때, 선분 ' + XUP('AD') + ' 의 길이는?',
          f: X1SM(1),
          steps: [['삼각형 ' + XUP('PBC') + ' 와 삼각형 ' + XUP('PDA') + ' 는 닮음', '각 ' + XUP('P') + ' 를 같이 쓴다. 사각형이 원에 내접하므로 외각 ' + XUP('PBC') + ' 의 크기는 마주 보는 내각 ' + XUP('ADC') + ' 의 크기와 같다.'],
            [NB(XUP('PB') + ' : ' + XUP('PD') + ' = ' + XUP('PC') + ' : ' + XUP('PA')), '꼭짓점 ' + XUP('B') + ' 의 짝은 ' + XUP('D') + ', ' + XUP('C') + ' 의 짝은 ' + XUP('A') + ' 다.'],
            [NB(XUP('PA') + ' = 4 + 6 = 10'), '점 ' + XUP('B') + ' 는 선분 ' + XUP('PA') + ' 위에 있다.'],
            [NB('4 : ' + XUP('PD') + ' = 5 : 10,') + ' ' + NB(XUP('PD') + ' = 8'), ''],
            [NB(XUP('BC') + ' : ' + XUP('DA') + ' = 4 : 8'), '닮음비는 ' + NB(XUP('PB') + ' : ' + XUP('PD')) + ' 다.'],
            [NB(XUP('AD') + ' = 6'), XUP('BC') + ' = 3 의 2배다.']], a: '6',
          ask: ['이 원의 반지름의 길이는?', '삼각형 ' + XUP('PBC') + ' 의 세 변이 4, 5, 3 이므로 각 ' + XUP('PBC') + ' 는 직각이다. 그러면 각 ' + XUP('ABC') + ' 도 직각이어서 선분 ' + XUP('AC') + ' 가 지름이다. ' + NB(sq(XUP('AC')) + ' = 36 + 9 = 45') + ' 에서 반지름의 길이는 ' + fr('3' + rt('5'), '2') + ' 다.'] },
        { k: 'trap', h: '같은 직선 위의 변끼리 짝짓는 실수',
          f: X1SM(1),
          bad: NB(XUP('PB') + ' : ' + XUP('PA') + ' = ' + XUP('PC') + ' : ' + XUP('PD')) + ' 로 놓는다. 한 직선 위에 있는 ' + XUP('PB') + ' 와 ' + XUP('PA') + ' 를 짝지었다.',
          good: '크기가 같은 각을 먼저 짝짓는다. 각 ' + XUP('PBC') + ' 와 각 ' + XUP('PDA') + ' 의 크기가 같으므로 ' + XUP('B') + ' 의 짝은 ' + XUP('D') + ' 다. 그래서 ' + NB(XUP('PB') + ' : ' + XUP('PD') + ' = ' + XUP('PC') + ' : ' + XUP('PA')) + ' 이다. 곱으로 쓰면 ' + NB(XUP('PB') + ' × ' + XUP('PA') + ' = ' + XUP('PC') + ' × ' + XUP('PD')) + ' 여서, 한 직선 위의 두 길이끼리 곱한 것이 같다.' }
      ] },
    { id: 'mid', n: '등차수열은 가운데 항으로 본다', s: '합은 (항의 개수) × (가운데 항)', ty: [], chk: [],
      gist: { f: X1AP(), box: ['m + n = p + q 이면 ' + NB(XSB('a', 'm') + ' + ' + XSB('a', 'n') + ' = ' + XSB('a', 'p') + ' + ' + XSB('a', 'q')), NB(XSB('S', '2n−1') + ' = (2n − 1) × ' + XAN), NB(XAN + ' = ' + X1SN + ' − ' + XSB('S', 'n−1')) + ' (n ≥ 2), ' + NB(XSB('a', '1') + ' = ' + XSB('S', '1'))], t: ['첫째항과 공차를 문자로 놓기 전에 가운데 항이 보이는지 살핀다.'] },
      cards: [
        { k: 'see', h: '양 끝에서 하나씩 짝지으면',
          t0: ['등차수열 1, 2, 3, …, 9 를 모두 더한다. 1 + 9, 2 + 8, 3 + 7, 4 + 6 이 모두 10 이고 가운데 항 5 가 혼자 남는다.'],
          f: X1U5.ap, ctl: { k: 'slide', min: 5, max: 10, step: 1, v: 9, name: '항의 개수', lab: function (v) { return '항의 개수 ' + v; } }, cap: X1U5.apc,
          t: ['짝의 합은 모두 가운데 항의 2배다. 그래서 합은 (항의 개수) × (가운데 항) = 9 × 5 = 45 다. 막대로 항의 개수를 바꿔 본다. 항의 개수가 짝수이면 가운데 항은 없지만 (항의 개수) × (한가운데 값) 은 그대로 성립한다.', '등차수열에서는 번호의 합이 같으면 항의 합도 같다. ' + NB(XSB('a', '3') + ' + ' + XSB('a', '7') + ' = ' + XSB('a', '4') + ' + ' + XSB('a', '6') + ' = 2' + XSB('a', '5')) + ' 다.'] },
        { k: 'rule', h: '가운데 항 하나로 합을 쓴다',
          box: ['m + n = p + q 이면 ' + NB(XSB('a', 'm') + ' + ' + XSB('a', 'n') + ' = ' + XSB('a', 'p') + ' + ' + XSB('a', 'q')), NB(XSB('S', '2n−1') + ' = (2n − 1) × ' + XAN)],
          rows: [[XSB('S', '5'), '5 × ' + XSB('a', '3')], [XSB('S', '7'), '7 × ' + XSB('a', '4')], [XSB('S', '9'), '9 × ' + XSB('a', '5')], [XSB('S', '11'), '11 × ' + XSB('a', '6')]], rh: ['합', '가운데 항으로'],
          t: ['등차수열의 합의 공식 ' + NB(X1SN + ' = ' + fr('n(' + XSB('a', '1') + ' + ' + XAN + ')', '2')) + ' 에서 ' + NB(XSB('a', '1') + ' + ' + XAN) + ' 을 가운데 항의 2배로 바꾼 것이다.', '조건에 ' + XSB('a', '5') + ' 하나만 있어도 ' + XSB('S', '9') + ' 가 나온다. 거꾸로 ' + XSB('S', '9') + ' 가 주어지면 ' + XSB('a', '5') + ' 를 바로 안다.'] },
        { k: 'walk', h: '첫째항과 공차를 놓지 않는다', q: '등차수열 {' + XAN + '} 에 대하여 ' + NB(XSB('a', '3') + ' + ' + XSB('a', '7') + ' = 10') + ' 일 때, 첫째항부터 제9항까지의 합은?',
          steps: [[NB('2' + XSB('a', '5') + ' = 10,') + ' ' + NB(XSB('a', '5') + ' = 5'), '3 + 7 = 5 + 5 다. 두 항의 합을 가운데 항으로 바꾼다.'],
            [NB(XSB('S', '9') + ' = 9 × ' + XSB('a', '5') + ' = 45'), '9개의 항 가운데에 ' + XSB('a', '5') + ' 가 있다.']], a: '45',
          ask: ['첫째항 a, 공차 d 로 풀면?', NB('2a + 8d = 10') + ' 이고 ' + NB(XSB('S', '9') + ' = ' + fr('9(2a + 8d)', '2') + ' = 45') + ' 다. 같은 식을 돌아서 간다. a 와 d 는 끝까지 정해지지 않는다.'] },
        { k: 'rule', h: '합이 가장 클 때',
          t0: ['첫째항이 17, 공차가 −3 인 등차수열은 17, 14, 11, 8, 5, 2, −1, −4, … 다.'],
          f: X1U5.mx, ctl: { k: 'slide', min: 1, max: 9, step: 1, v: 6, name: '더한 항의 개수 n', lab: function (v) { return 'n = ' + v; } }, cap: X1U5.mxc,
          box: ['첫째항이 양수, 공차가 음수인 등차수열의 합 ' + X1SN + ' 은 양수인 항까지만 더했을 때 최대'],
          t: ['양수인 항을 더하는 동안 합은 커지고, 음수인 항을 더하기 시작하면 작아진다. 막대로 n 을 하나씩 늘려 본다. 그림의 초록 점선 왼쪽에 있는 점은 양수인 항, 오른쪽에 있는 점은 음수인 항이다.', NB(XAN + ' = 20 − 3n &gt; 0') + ' 에서 n ≤ 6 이다. 최댓값은 ' + NB(XSB('S', '6') + ' = ' + fr('6 × (17 + 2)', '2') + ' = 57') + ' 이다. ' + X1SN + ' 을 n 에 대한 이차식으로 고치지 않아도 된다.'] },
        { k: 'walk', h: '합에서 항을 꺼낸다', q: '수열 {' + XAN + '} 의 첫째항부터 제n항까지의 합 ' + X1SN + ' 이 ' + NB(X1SN + ' = ' + sq('n') + ' + 3n + 1') + ' 일 때, ' + NB(XSB('a', '1') + ' + ' + XSB('a', '5')) + ' 의 값은?',
          steps: [[NB(XSB('a', '1') + ' = ' + XSB('S', '1') + ' = 5'), '첫째항은 합의 식에 n = 1 을 넣어 읽는다.'],
            [NB(XSB('a', '5') + ' = ' + XSB('S', '5') + ' − ' + XSB('S', '4') + ' = 41 − 29 = 12'), '제5항은 다섯 항의 합에서 네 항의 합을 뺀 것이다. 일반항을 구하지 않는다.'],
            ['5 + 12 = 17', '']], a: '17',
          ask: ['이 수열은 등차수열일까?', '아니다. ' + NB(XSB('a', '1') + ' = 5,') + ' ' + NB(XSB('a', '2') + ' = 6,') + ' ' + NB(XSB('a', '3') + ' = 8') + ' 이다. 제2항부터는 공차가 2 인 등차수열이다. 합의 식에 상수항 1 이 있어서 첫째항만 어긋난다.'] },
        { k: 'walk', h: '고난도 · 합을 다시 더한 합이 가장 클 때', q: '첫째항이 30, 공차가 −4 인 등차수열의 첫째항부터 제n항까지의 합을 ' + X1SN + ' 이라 할 때, ' + NB(XSB('S', 'm') + ' + ' + XSB('S', 'm+1') + ' + ' + XSB('S', 'm+2')) + ' 의 값이 최대가 되도록 하는 자연수 m 의 값은?',
          steps: [[NB(XSB('T', 'm+1') + ' − ' + XSB('T', 'm') + ' = ' + XSB('S', 'm+3') + ' − ' + XSB('S', 'm')), '구하는 합을 ' + XSB('T', 'm') + ' 이라 한다. m 이 1 커지면 ' + XSB('S', 'm') + ' 이 빠지고 ' + XSB('S', 'm+3') + ' 이 들어온다. 합을 구하지 않고 늘어난 양의 부호만 본다.'],
            [NB(XSB('a', 'm+1') + ' + ' + XSB('a', 'm+2') + ' + ' + XSB('a', 'm+3') + ' = 3' + XSB('a', 'm+2')), '합의 차는 그 사이의 항들이다. 이웃한 세 항의 합은 가운데 항의 3배다.'],
            [NB(XAN + ' = 34 − 4n'), 'n ≤ 8 이면 양수, n ≥ 9 이면 음수다.'],
            ['m ≤ 6 이면 증가, m ≥ 7 이면 감소', XSB('a', 'm+2') + ' 의 부호다. ' + NB(XSB('T', '7') + ' &gt; ' + XSB('T', '6')) + ' 이고 ' + NB(XSB('T', '8') + ' &lt; ' + XSB('T', '7')) + ' 이다.'],
            ['m = 7', '']], a: '7',
          ask: [X1SN + ' 하나가 가장 클 때의 n 은?', NB(X1SN + ' − ' + XSB('S', 'n−1') + ' = ' + XAN) + ' 의 부호를 본다. ' + NB(XSB('a', '8') + ' = 2,') + ' ' + NB(XSB('a', '9') + ' = −2') + ' 이므로 n = 8 이다. 합을 다시 더한 합도 같은 방법으로, 늘어난 양의 부호가 바뀌는 m 의 값을 찾는다.'] },
        { k: 'trap', h: '첫째항을 일반항에 넣는 실수',
          bad: NB(XAN + ' = ' + X1SN + ' − ' + XSB('S', 'n−1') + ' = 2n + 2') + ' 를 구한 뒤 ' + NB(XSB('a', '1') + ' = 4') + ' 라고 쓴다.',
          good: NB(XAN + ' = ' + X1SN + ' − ' + XSB('S', 'n−1')) + ' 은 n ≥ 2 일 때만 쓸 수 있다. ' + XSB('S', '0') + ' 은 정해지지 않았기 때문이다. 첫째항은 ' + NB(XSB('a', '1') + ' = ' + XSB('S', '1') + ' = 5') + ' 로 따로 구한다.' }
      ] },
    { id: 'sign', n: '부호가 바뀌는 등차수열', s: '부호가 바뀌는 번호를 먼저 찾는다', ty: [], chk: [],
      gist: { f: X1SG(0), box: ['절댓값이 같은 서로 다른 두 항은 더하면 0', '항이 0 이 되는 번호는 두 번호의 평균'], t: ['공차가 0 이 아닌 등차수열은 부호가 한 번만 바뀐다. 부호가 바뀌는 번호를 찾으면 절댓값의 합은 양수인 항들의 합과 음수인 항들의 합으로 나뉜다.'] },
      cards: [
        { k: 'see', h: '절댓값이 같은 두 항',
          t0: ['공차가 0 이 아닌 등차수열 {' + XAN + '} 에서 ' + NB('|' + XSB('a', '4') + '| = |' + XSB('a', '8') + '|') + ' 이라 하자. 두 항은 서로 다른 수이므로 부호만 반대다. ' + NB(XSB('a', '4') + ' + ' + XSB('a', '8') + ' = 0') + ' 이다.'],
          f: X1U5.sg, ctl: { k: 'slide', min: 5, max: 10, step: 1, v: 8, name: '둘째 항의 번호 k', lab: function (v) { return 'k = ' + v; } }, cap: X1U5.sgc,
          t: ['등차수열의 항은 한 직선 위에 같은 간격으로 놓인다. 부호가 반대이고 크기가 같은 두 항의 <b>한가운데에서 0</b> 이 된다. 여기서는 ' + NB(XSB('a', '6') + ' = 0') + ' 이다.', '막대로 둘째 항의 번호 k 를 바꿔 본다. 두 번호의 합이 홀수이면 0 인 항은 없고, 가운데 두 항 사이에서 부호가 바뀐다. ' + NB('|' + XSB('a', '4') + '| = |' + XSB('a', '7') + '|') + ' 이면 ' + XSB('a', '5') + ' 와 ' + XSB('a', '6') + ' 의 부호가 다르다.'] },
        { k: 'rule', h: '조건에서 읽는 부호가 바뀌는 번호',
          rows: [[NB('|' + XSB('a', 'm') + '| = |' + XSB('a', 'k') + '|'), NB(XSB('a', 'm') + ' + ' + XSB('a', 'k') + ' = 0')], [NB(XSB('a', 'm') + ' + ' + XSB('a', 'k') + ' = 0'), NB(XSB('S', 'm+k−1') + ' = 0')], [NB(XSB('S', 'm') + ' = ' + XSB('S', 'k')), '그 사이의 항의 합이 0'], ['절댓값의 합', '부호가 바뀌는 번호에서 나누어 더함']], rh: ['조건', '읽는 법'],
          box: ['항이 0 이 되는 번호 = 두 번호의 평균', '절댓값의 합 = (양수인 항의 합) − (음수인 항의 합)'],
          t: ['표에서 m 과 k 는 서로 다른 번호이고, 공차는 0 이 아니다.', '둘째 줄의 까닭: 첫째항부터 제(m + k − 1)항까지를 양 끝에서 하나씩 짝지으면 번호의 합이 모두 m + k 다. 짝마다 합이 0 이다.', '셋째 줄은 ' + NB(XSB('S', 'k') + ' − ' + XSB('S', 'm') + ' = 0') + ' 을 풀어 쓴 것이다. 이어진 항들의 합이 0 이면 그 한가운데에서 부호가 바뀐다.'] },
        { k: 'walk', h: '절댓값의 합', q: '공차가 0 이 아닌 등차수열 {' + XAN + '} 이 ' + NB('|' + XSB('a', '4') + '| = ' + XSB('a', '8') + ',') + ' ' + NB(XSB('a', '9') + ' = 6') + ' 을 만족시킬 때, ' + NB(XSG('k=1', '11', '|' + X1AK + '|')) + ' 의 값은?',
          f: X1SG(0),
          steps: [[NB(XSB('a', '4') + ' = −' + XSB('a', '8')), '공차가 0 이 아니라 두 항은 다른 수다. 절댓값이 같은 다른 두 수는 부호만 반대다.'],
            [NB(XSB('a', '6') + ' = 0'), '번호 4 와 8 의 한가운데가 6 이다.'],
            [NB('3d = 6, d = 2'), XSB('a', '9') + ' 는 ' + XSB('a', '6') + ' 에 공차를 3번 더한 수다. 첫째항을 구하지 않고 0 인 항에서 센다.'],
            ['2 + 4 + 6 + 8 + 10 = 30', XSB('a', '7') + ' 부터 ' + XSB('a', '11') + ' 까지의 합이다. 0 인 항에서 공차만큼씩 커진다.'],
            ['30 × 2 = 60', XSB('a', '1') + ' 부터 ' + XSB('a', '5') + ' 까지는 부호만 반대인 같은 수들이다. 절댓값을 붙이면 합이 같다.']], a: '60',
          ask: [NB(XSG('k=1', '11', X1AK)) + ' 의 값은?', '0 이다. 0 인 항의 양쪽이 서로 지운다. 절댓값이 있고 없고에 따라 60 과 0 으로 갈린다.'] },
        { k: 'walk', h: '합이 같은 두 번호', q: '첫째항이 11 인 등차수열 {' + XAN + '} 의 첫째항부터 제n항까지의 합을 ' + X1SN + ' 이라 하자. ' + NB(XSB('S', '3') + ' = ' + XSB('S', '9')) + ' 일 때, ' + NB(XSG('k=1', '12', '|' + X1AK + '|')) + ' 의 값은?',
          f: X1SG(2),
          steps: [[NB(XSB('a', '4') + ' + ' + XSB('a', '5') + ' + … + ' + XSB('a', '9') + ' = 0'), XSB('S', '9') + ' 에서 ' + XSB('S', '3') + ' 을 뺀 것이다. 합이 같다는 조건은 그 사이의 항들의 합이 0 이라는 뜻이다.'],
            [NB(XSB('a', '6') + ' + ' + XSB('a', '7') + ' = 0'), '여섯 항을 양 끝에서 하나씩 짝지으면 세 쌍의 합이 모두 같다. 그래서 쌍마다 합이 0 이다.'],
            [NB('22 + 11d = 0, d = −2'), NB(XSB('a', '6') + ' + ' + XSB('a', '7') + ' = 2' + XSB('a', '1') + ' + 11d') + ' 다.'],
            [NB(XSB('a', '6') + ' = 1,') + ' ' + NB(XSB('a', '7') + ' = −1'), '부호는 6번째 항과 7번째 항 사이에서 바뀐다.'],
            ['11 + 9 + 7 + 5 + 3 + 1 = 36', '양수인 여섯 항의 합이다.'],
            ['36 × 2 = 72', XSB('a', '7') + ' 부터 ' + XSB('a', '12') + ' 까지는 앞의 여섯 항과 부호만 반대다.']], a: '72',
          ask: [XSB('S', '12') + ' 의 값은?', '0 이다. ' + NB(XSB('S', '3') + ' = ' + XSB('S', '9')) + ' 이면 두 번호를 더한 12 에서 합이 0 이 된다.'] },
        { k: 'walk', h: '고난도 · 절댓값을 씌운 합과 그냥 합의 차', q: '첫째항이 자연수이고 공차가 음의 정수인 등차수열 {' + XAN + '} 이 ' + NB(XSG('n=1', '5', XAN) + ' = 15,') + ' ' + NB(XSG('n=1', '5', '|' + XAN + '|') + ' = 27') + ' 을 만족시킬 때, ' + XSB('a', '1') + ' 의 값은?',
          steps: [[NB(XSB('a', '3') + ' = 3'), '다섯 항의 합은 가운데 항의 5배다. 15 ÷ 5 = 3 이다.'],
            ['음수인 항의 합은 −6', '절댓값을 씌우면 음수인 항만 부호가 바뀐다. 두 합의 차 27 − 15 = 12 는 음수인 항들의 절댓값의 합의 2배다.'],
            [NB('(3 + d) + (3 + 2d) = −6'), '공차 d 가 음수이므로 음수가 될 수 있는 항은 ' + XSB('a', '4') + ', ' + XSB('a', '5') + ' 다. ' + XSB('a', '5') + ' 하나만 음수라고 하면 ' + NB('3 + 2d = −6') + ' 에서 d 가 정수가 아니다.'],
            [NB('d = −4'), NB(XSB('a', '4') + ' = −1,') + ' ' + NB(XSB('a', '5') + ' = −5') + ' 로 둘 다 음수이므로 맞다.'],
            [NB(XSB('a', '1') + ' = 3 + 8 = 11'), NB(XSB('a', '1') + ' = ' + XSB('a', '3') + ' − 2d') + ' 다.']], a: '11',
          ask: ['두 합의 차가 0 이면 무엇을 알 수 있는가?', '음수인 항이 없다는 뜻이다. 절댓값이 붙은 합과 붙지 않은 합이 함께 주어지면 <b>빼서 음수인 항만 남긴다.</b> 등비수열에서도 똑같이 쓴다.'] },
        { k: 'trap', h: '절댓값의 합을 합의 절댓값으로 바꾸는 실수',
          f: X1SG(1),
          bad: NB(XSG('k=1', '11', '|' + X1AK + '|')) + ' 를 ' + NB('|' + XSG('k=1', '11', X1AK) + '|') + ' 로 바꿔 계산한다. 위의 수열이면 0 이 나온다.',
          good: '절댓값은 항마다 따로 붙는다. 음수인 항은 하나씩 부호를 바꾼 뒤에 더해야 한다. 그림의 초록 점이 부호를 바꾼 항이다. 부호가 바뀌는 번호에서 합을 둘로 나누고, 음수인 항들의 합은 부호를 바꿔 더한다. 위의 수열에서는 30 + 30 = 60 이다.' }
      ] },
    { id: 'rec', n: '귀납적으로 정의된 수열', s: '써 보고, 거꾸로 가고, 가지를 지운다', ty: [], chk: [],
      gist: { f: ['xflow', { it: [['써 본다', '되풀이 찾기', 'b'], ['거꾸로 간다', '뒤에서 앞으로', 'r'], ['지운다', '안 맞는 가지', 'g']] }], box: ['같은 수가 다시 나오면 그 뒤는 똑같이 되풀이된다.', '거꾸로 얻은 수는 규칙에 다시 넣어 확인한다.'], t: ['일반항을 구하려 하지 않는다.'] },
      cards: [
        { k: 'hook', h: '일반항을 찾지 않는다',
          t0: ['이웃한 항 사이의 규칙으로 정의된 수열의 문제는 대부분 일반항을 구하라는 것이 아니다. 규칙대로 항을 써 보라는 것이다.'],
          f: ['xflow', { it: [['써 본다', '되풀이 찾기', 'b'], ['거꾸로 간다', '뒤에서 앞으로', 'r'], ['지운다', '안 맞는 가지', 'g']] }],
          t: ['앞의 항이 주어지면 차례로 써 보며 같은 수가 다시 나오는 곳을 찾는다.', '뒤의 항이 주어지면 거꾸로 간다. 이때 가지가 갈라지고, 규칙에 맞지 않는 가지를 지운다.'] },
        { k: 'walk', h: '써 보면 되풀이된다', q: '수열 {' + XAN + '} 은 ' + NB(XSB('a', '1') + ' = 2') + ' 이고, 모든 자연수 n 에 대하여 ' + NB(XSB('a', 'n+1') + ' = ' + X1REC) + ' 를 만족시킨다. ' + NB(XSG('k=1', '20', X1AK)) + ' 의 값은?',
          f: X1U5.rc, ctl: { k: 'slide', min: 1, max: 6, step: 1, v: 2, name: '첫째항', lab: function (v) { return XSB('a', '1') + ' = ' + v; } }, cap: X1U5.rcc,
          steps: [['2, 1, 4, 2, 1, 4, …', '써 본다. 넷째 항에서 처음의 수 2 가 다시 나온다. 다음 항은 바로 앞의 항 하나로 정해지므로 그 뒤는 똑같이 되풀이된다.'],
            ['되풀이되는 세 항 2, 1, 4 의 합은 7', ''],
            ['20 = 3 × 6 + 2', '20개의 항은 세 항의 묶음 6개와 남는 두 항 2, 1 이다.'],
            ['7 × 6 + 2 + 1 = 45', '']], a: '45',
          ask: [XSB('a', '20') + ' 의 값은?', '20 을 3 으로 나눈 나머지가 2 이므로 묶음의 둘째 수인 1 이다.'] },
        { k: 'walk', h: '뒤의 항이 주어지면 거꾸로', q: '모든 항이 자연수인 수열 {' + XAN + '} 이 모든 자연수 n 에 대하여 ' + NB(XSB('a', 'n+1') + ' = ' + X1REC) + ' 를 만족시킨다. ' + NB(XSB('a', '4') + ' = 2') + ' 일 때, ' + XSB('a', '1') + ' 이 될 수 있는 모든 값의 합은?',
          f: X1TREE(),
          steps: [[NB(XSB('a', '3') + ' = 4'), '거꾸로 간다. 절반이 2 인 수는 4 다. 3 을 더해 2 가 되는 수는 −1 인데 자연수가 아니다.'],
            [NB(XSB('a', '2') + ' = 8') + ' 또는 ' + NB(XSB('a', '2') + ' = 1'), '절반이 4 인 수는 8 이다. 3 을 더해 4 가 되는 수는 1 이고, 1 은 홀수라 규칙에 맞는다.'],
            [NB(XSB('a', '1') + ' = 16, 5, 2'), '8 에서는 16 과 5 가 나온다. 5 는 홀수라 맞는다. 1 에서는 2 가 나오고, 1 − 3 = −2 는 지운다.'],
            ['16 + 5 + 2 = 23', '']], a: '23',
          ask: ['가지마다 무엇을 확인할까?', '“3 을 더한” 가지에서는 앞의 항이 홀수인 자연수여야 한다. “절반” 가지의 앞의 항은 2배한 수라 언제나 짝수다.'] },
        { k: 'trap', h: '거꾸로 간 수를 확인하지 않는 실수',
          bad: '위의 규칙에서 ' + NB(XSB('a', 'n+1') + ' = 5') + ' 일 때 3 을 빼서 ' + NB(XAN + ' = 2') + ' 도 된다고 쓴다.',
          good: '2 는 짝수라 다음 항이 1 이다. 5 가 되지 않는다. ' + NB(XSB('a', 'n+1') + ' = 5') + ' 이면 ' + NB(XAN + ' = 10') + ' 뿐이다. 거꾸로 얻은 수는 규칙에 다시 넣어 본다.' }
      ] },
    /* ── 2027-01-01 21:33 민우: "다른 교과 및 단원에 대해서도 기출문제들을 싹 확인했을 때 빠진 심화 내용이나 개념에 추가할 내용이 있으면 찾아서 빼먹지말고 넣어." → 2020학년도 수능 나형 21번 유형 ── */
    { id: 'dbl', n: '번호가 2배로 뛰는 수열', s: '값은 번호를 절반씩 줄여서, 합은 묶음으로', ty: [], chk: [],
      gist: { box: [NB(XSB('a', '2n')) + ' 과 ' + NB(XSB('a', '2n+1')) + ' 을 ' + XAN + ' 으로 정한 수열: 번호를 절반씩 줄여 ' + XSB('a', '1') + ' 까지 간다', '합은 1개, 2개, 4개, 8개, … 씩 묶는다: ' + NB(XSB('a', '2n') + ' + ' + XSB('a', '2n+1')) + ' 을 ' + XAN + ' 으로 쓴다'], t: ['합을 묻는 끝 번호가 15, 31, 63 처럼 2 의 거듭제곱보다 1 작은 수이면 묶음으로 세라는 뜻이다.'] },
      cards: [
        { k: 'hook', h: '이웃한 항이 아니라 번호가 절반인 항',
          t0: [NB(XSB('a', '2n') + ' = ' + XAN + ' − 1,') + ' ' + NB(XSB('a', '2n+1') + ' = 2' + XAN + ' + 1') + ' 처럼 정한 수열이 있다. 이웃한 항끼리 이어진 것이 아니라, 번호가 절반인 항과 이어져 있다. 막대로 구하려는 항의 번호를 바꿔 본다.'],
          f: X1U5.db, ctl: { k: 'slide', min: 2, max: 31, step: 1, v: 20, name: '구하려는 항의 번호', lab: function (v) { return XSB('a', String(v)); } }, cap: X1U5.dbc,
          t: [XSB('a', '20') + ' 을 알려면 ' + XSB('a', '10') + ', ' + XSB('a', '5') + ', ' + XSB('a', '2') + ', ' + XSB('a', '1') + ' 만 있으면 된다. 번호를 20, 10, 5, 2, 1 로 절반씩 줄여 간다. 번호가 짝수이면 첫째 식을, 홀수이면 둘째 식을 쓴다.', '거꾸로도 간다. ' + NB(XSB('a', '20') + ' = 1') + ' 이 주어지면 ' + NB(XSB('a', '10') + ' = 2,') + ' ' + NB(XSB('a', '5') + ' = 3,') + ' ' + NB(XSB('a', '2') + ' = 1,') + ' ' + NB(XSB('a', '1') + ' = 2') + ' 를 차례로 얻는다.'] },
        { k: 'rule', h: '묶음으로 더하는 합',
          rows: [[XSB('a', '1'), '1'], [XSB('a', '2') + ', ' + XSB('a', '3'), '2'], [XSB('a', '4') + ', ' + XSB('a', '5') + ', ' + XSB('a', '6') + ', ' + XSB('a', '7'), '4'], [XSB('a', '8') + ' 부터 ' + XSB('a', '15') + ' 까지', '8']], rh: ['묶음', '항의 개수'],
          box: ['한 묶음의 항 ' + XAN + ' 마다 다음 묶음에 ' + XSB('a', '2n') + ', ' + XSB('a', '2n+1') + ' 이 하나씩 있다', NB(XSB('a', '2n') + ' + ' + XSB('a', '2n+1') + ' = p' + XAN + ' + q') + ' 이면', '(다음 묶음의 합) = p × (지금 묶음의 합)', '+ q × (지금 묶음의 항의 개수)'],
          t: ['까닭은 이렇다. 지금 묶음의 항 ' + XAN + ' 하나마다 식 ' + NB(XSB('a', '2n') + ' + ' + XSB('a', '2n+1') + ' = p' + XAN + ' + q') + ' 가 하나씩 생긴다. 이 식들을 모두 더하면 좌변은 다음 묶음의 합이다. 우변에서 ' + NB('p' + XAN) + ' 끼리 더하면 p × (지금 묶음의 합) 이고, q 는 식의 개수만큼, 곧 지금 묶음의 항의 개수만큼 더해진다.', '묶음을 m개 더하면 항의 개수는 ' + NB('1 + 2 + 4 + … + ' + pw('2', 'm − 1') + ' = ' + pw('2', 'm') + ' − 1') + ' 이다.', 'q = 0 이면 묶음의 합은 공비가 p 인 등비수열이 된다.'] },
        { k: 'walk', h: '기본 · 번호를 절반씩 줄여 거꾸로', q: '수열 {' + XAN + '} 이 모든 자연수 n 에 대하여 ' + NB(XSB('a', '2n') + ' = ' + XAN + ' + 1,') + ' ' + NB(XSB('a', '2n+1') + ' = 2' + XAN) + ' 을 만족시킨다. ' + NB(XSB('a', '13') + ' = 6') + ' 일 때, ' + XSB('a', '1') + ' 의 값은?',
          steps: [['13, 6, 3, 1', '번호를 절반씩 줄인다. 13 = 2 × 6 + 1, 6 = 2 × 3, 3 = 2 × 1 + 1 이다.'],
            [NB(XSB('a', '6') + ' = 3'), '13 은 홀수이므로 ' + NB(XSB('a', '13') + ' = 2' + XSB('a', '6')) + ' 이다.'],
            [NB(XSB('a', '3') + ' = 2'), '6 은 짝수이므로 ' + NB(XSB('a', '6') + ' = ' + XSB('a', '3') + ' + 1') + ' 이다.'],
            [NB(XSB('a', '1') + ' = 1'), '3 은 홀수이므로 ' + NB(XSB('a', '3') + ' = 2' + XSB('a', '1')) + ' 이다.']], a: '1',
          ask: [XSB('a', '27') + ' 의 값은?', '27 = 2 × 13 + 1 이므로 ' + NB(XSB('a', '27') + ' = 2' + XSB('a', '13') + ' = 12') + ' 다.'] },
        { k: 'walk', h: '고난도 · 상수가 남는 묶음의 합', q: '수열 {' + XAN + '} 이 ' + NB(XSB('a', '1') + ' = 1') + ' 이고 모든 자연수 n 에 대하여 ' + NB(XSB('a', '2n') + ' = 2' + XAN + ',') + ' ' + NB(XSB('a', '2n+1') + ' = ' + XAN + ' + 3') + ' 을 만족시킬 때, ' + NB(XSG('n=1', '31', XAN)) + ' 의 값은?',
          steps: [[NB(XSB('a', '2n') + ' + ' + XSB('a', '2n+1') + ' = 3' + XAN + ' + 3'), NB(XSB('a', '2n') + ' = 2' + XAN) + ' 과 ' + NB(XSB('a', '2n+1') + ' = ' + XAN + ' + 3') + ' 을 변끼리 더한다. 번호가 n 인 항 하나에서 번호가 2n, 2n + 1 인 두 항이 나오고, 그 두 항의 합이 ' + NB('3' + XAN + ' + 3') + ' 이라는 뜻이다.'],
            [NB(XSB('a', '2') + ' + ' + XSB('a', '3') + ' = 3' + XSB('a', '1') + ' + 3 = 6'), '위의 식에 n = 1 을 넣는다. ' + NB(XSB('a', '1') + ' = 1') + ' 이므로 ' + NB('3 × 1 + 3 = 6') + ' 이다.'],
            [NB(XSB('a', '4') + ' + ' + XSB('a', '5') + ' + ' + XSB('a', '6') + ' + ' + XSB('a', '7') + ' = 24'), 'n = 2 와 n = 3 을 넣으면 ' + NB(XSB('a', '4') + ' + ' + XSB('a', '5') + ' = 3' + XSB('a', '2') + ' + 3,') + ' ' + NB(XSB('a', '6') + ' + ' + XSB('a', '7') + ' = 3' + XSB('a', '3') + ' + 3') + ' 이다. 두 식을 더하면 ' + NB('3(' + XSB('a', '2') + ' + ' + XSB('a', '3') + ') + 3 × 2') + ' 이다. 앞에서 구한 합 6 에 3 을 곱하고, 상수 3 은 식이 2개이므로 2번 더한다. ' + NB('3 × 6 + 3 × 2 = 24') + ' 이다.'],
            [XSB('a', '8') + ' 부터 ' + XSB('a', '15') + ' 까지의 합은 84', 'n = 4, 5, 6, 7 을 넣은 네 식을 더한다. 앞에서 구한 합 24 에 3 을 곱하고, 상수 3 은 식이 4개이므로 4번 더한다. ' + NB('3 × 24 + 3 × 4 = 84') + ' 이다.'],
            [XSB('a', '16') + ' 부터 ' + XSB('a', '31') + ' 까지의 합은 276', 'n = 8 부터 15 까지 넣은 여덟 식을 더한다. 앞에서 구한 합 84 에 3 을 곱하고, 상수 3 을 8번 더한다. ' + NB('3 × 84 + 3 × 8 = 276') + ' 이다.'],
            ['1 + 6 + 24 + 84 + 276 = 391', '항을 1개, 2개, 4개, 8개, 16개씩 묶어 구한 다섯 합을 더한다. 항의 개수는 ' + NB('1 + 2 + 4 + 8 + 16 = 31') + ' 이므로 ' + XSB('a', '1') + ' 부터 ' + XSB('a', '31') + ' 까지 빠진 항이 없다.']], a: '391',
          ask: ['묶음의 합이 맞는지 어떻게 확인할까?', '작은 묶음을 직접 써 본다. ' + NB(XSB('a', '2') + ' = 2,') + ' ' + NB(XSB('a', '3') + ' = 4') + ' 로 합이 6 이고, ' + XSB('a', '4') + ' 부터 ' + XSB('a', '7') + ' 까지는 4, 5, 8, 7 로 합이 24 다.'] },
        { k: 'trap', h: '이웃한 항의 관계로 읽는 실수',
          bad: NB(XSB('a', '2n+1') + ' = 2' + XAN + ' + 1') + ' 을 「앞의 항을 2배 하고 1 을 더한다」로 읽어 ' + NB(XSB('a', '3') + ' = 2' + XSB('a', '2') + ' + 1') + ' 로 쓴다.',
          good: XSB('a', '2n+1') + ' 의 짝은 ' + XSB('a', '2n') + ' 이 아니라 ' + XAN + ' 이다. n = 1 을 넣으면 ' + NB(XSB('a', '3') + ' = 2' + XSB('a', '1') + ' + 1') + ' 이다. 구하려는 항의 번호를 먼저 2n 이나 2n + 1 꼴로 쓰고, n 이 얼마인지 적은 뒤에 식을 쓴다.' }
      ] },
    { id: 'branch', n: '둘 중 하나를 고르는 수열', s: '가지를 그리고 조건으로 지운다', ty: [], chk: [],
      gist: { box: ['곱이 0 인 관계식 → 항마다 둘 중 하나', '합이 주어지면 가장 큰 항의 부호부터'], t: ['가지는 항을 하나 지날 때마다 2배로 늘어난다. 다 그리지 않고 조건으로 일찍 지운다.'] },
      cards: [
        { k: 'hook', h: '곱이 0 이라는 관계식',
          t0: ['수열 {' + XAN + '} 이 모든 자연수 n 에 대하여 ' + NB(X1BR) + ' 을 만족시킨다고 하자. 곱이 0 이면 둘 가운데 하나가 0 이다.'],
          rows: [['앞의 괄호가 0', NB(X1N1 + ' = ' + XAN + ' + 3')], ['뒤의 괄호가 0', NB(X1N1 + ' = 2' + XAN)]], rh: ['고른 쪽', '다음 항'],
          t: ['어느 쪽이 0 인지는 <b>n 마다 달라도 된다.</b> 한 번은 3 을 더하고 다음에는 2배를 해도 관계식은 성립한다.', '그래서 이 식은 수열 하나를 정하지 않는다. 항을 하나 지날 때마다 길이 둘로 갈린다.'] },
        { k: 'see', h: '가지로 늘어나는 값',
          t0: ['위의 관계식에서 ' + NB(XSB('a', '1') + ' = 1') + ' 이라 하자. 항마다 될 수 있는 값을 가지로 그리면 다음과 같다. 막대로 첫째항을 바꿀 수 있다.'],
          f: X1U5.br, ctl: { k: 'slide', min: 1, max: 4, step: 1, v: 1, name: '첫째항', lab: function (v) { return XSB('a', '1') + ' = ' + v; } }, cap: X1U5.brc,
          t: ['가지는 항마다 2배로 늘어난다. ' + XSB('a', '6') + ' 까지 가면 32갈래다. 그러니 다 적지 않고 <b>조건으로 가지를 일찍 지운다.</b>', '뒤의 항이 주어졌으면 그 항에서 거꾸로 간다. 거꾸로 갈 때의 규칙은 「3 을 뺀다」 와 「2 로 나눈다」 다.'] },
        { k: 'rule', h: '고르는 수열의 세 가지 꼴',
          rows: [[NB('(' + X1N1 + ' − ' + XAN + ' − d)') + '<br>' + NB('× (' + X1N1 + ' − r' + XAN + ') = 0'), 'd 를 더하거나 r배'], [NB('|' + X1N1 + ' − ' + XAN + '| = d'), 'd 를 더하거나 뺌'], [NB('|' + X1N1 + '| = r|' + XAN + '|'), 'r배 하고 부호를 고름']], rh: ['관계식', '항마다 고르는 것'],
          box: ['가지를 지우는 조건: 부호, 자연수, 크기', '합이 주어지면 가장 큰 항부터 정한다'],
          t: [NB(X1AB) + ' 이면 항의 크기는 1, 2, 4, 8, 16 처럼 정해지고 부호만 남는다. 이때 가장 큰 항 하나가 나머지 항의 크기를 모두 더한 것보다 크다. ' + NB('1 + 2 + 4 + 8 = 15') + ' 는 16 보다 작다.', '그래서 합은 가장 큰 항의 부호에 따라 크게 갈린다. 큰 항부터 부호를 정해 내려오면 가지를 그릴 필요가 없다.'] },
        { k: 'walk', h: '기본 · 가지를 조건으로 지우기', q: '수열 {' + XAN + '} 이 ' + NB(XSB('a', '1') + ' = 1') + ' 이고 모든 자연수 n 에 대하여 ' + NB(X1BR) + ' 을 만족시킨다. ' + NB(XSB('a', '3') + ' = 8') + ' 일 때, ' + XSB('a', '4') + ' 의 값으로 가능한 모든 수의 합은?',
          steps: [[NB(X1N1 + ' = ' + XAN + ' + 3') + ' 또는 ' + NB(X1N1 + ' = 2' + XAN), '곱이 0 이므로 항마다 둘 가운데 하나다.'],
            [NB(XSB('a', '2') + ' = 4') + ' 또는 ' + NB(XSB('a', '2') + ' = 2'), XSB('a', '1') + ' = 1 에 3 을 더하거나 2배 한다.'],
            [NB(XSB('a', '2') + ' = 4'), XSB('a', '2') + ' = 4 이면 ' + XSB('a', '3') + ' 은 7 또는 8 이고, ' + XSB('a', '2') + ' = 2 이면 5 또는 4 다. 8 이 되는 길은 하나뿐이다.'],
            [NB(XSB('a', '4') + ' = 11') + ' 또는 ' + NB(XSB('a', '4') + ' = 16'), XSB('a', '3') + ' = 8 에서 다시 둘로 갈린다. 조건이 더 없으므로 둘 다 된다.'],
            ['11 + 16 = 27', '가능한 값을 모두 더한다.']], a: '27',
          ask: [NB(XSB('a', '3') + ' = 4') + ' 였다면 ' + XSB('a', '2') + ' 의 값은?', '2 다. 4 에서 거꾸로 가면 4 − 3 = 1 또는 4 ÷ 2 = 2 인데, ' + XSB('a', '2') + ' 가 될 수 있는 수는 4 와 2 뿐이다.'] },
        { k: 'walk', h: '고난도 · 합이 주어진 부호 고르기', q: '수열 {' + XAN + '} 이 ' + NB(XSB('a', '1') + ' = 1') + ' 이고 모든 자연수 n 에 대하여 ' + NB(X1AB) + ' 을 만족시킨다. ' + NB(XSG('n=1', '6', XAN) + ' = −9') + ' 일 때, ' + NB(XSB('a', '3') + ' + ' + XSB('a', '5')) + ' 의 값은?',
          steps: [['크기는 1, 2, 4, 8, 16, 32', '항의 크기는 2배씩 커진다. 남은 것은 ' + XSB('a', '2') + ' 부터 ' + XSB('a', '6') + ' 까지의 부호다.'],
            [NB(XSB('a', '6') + ' = −32'), XSB('a', '6') + ' = 32 라면 나머지를 모두 음수로 골라도 합이 ' + NB('1 − 2 − 4 − 8 − 16 + 32 = 3') + ' 이다. −9 가 될 수 없다.'],
            [NB('1 + ' + XSB('a', '2') + ' + ' + XSB('a', '3') + ' + ' + XSB('a', '4') + ' + ' + XSB('a', '5') + ' = 23'), '−9 에서 ' + XSB('a', '6') + ' = −32 를 뺀 값이다.'],
            [NB(XSB('a', '5') + ' = 16'), XSB('a', '5') + ' = −16 이면 가장 커도 ' + NB('1 + 2 + 4 + 8 − 16 = −1') + ' 이다.'],
            [NB(XSB('a', '4') + ' = 8,') + ' ' + NB(XSB('a', '3') + ' = −4,') + ' ' + NB(XSB('a', '2') + ' = 2'), '남은 합은 차례로 7, −1, 3 이다. 같은 방법으로 큰 항부터 정한다.'],
            [NB('−4 + 16 = 12'), '부호가 모두 정해졌다. 수열은 1, 2, −4, 8, 16, −32 다.']], a: '12',
          ask: ['부호를 고르는 방법은 처음에 몇 가지였나?', '32가지다. 다섯 항의 부호를 둘 중에서 고른다. 가지를 다 그리지 않고 큰 항부터 다섯 번 만에 정했다.'] },
        { k: 'trap', h: '한 규칙으로 끝까지 가는 실수',
          bad: NB(X1BR) + ' 을 보고 「등차수열이거나 등비수열」 이라고 읽는다. ' + NB(XSB('a', '1') + ' = 1') + ' 이면 1, 4, 7, 10 과 1, 2, 4, 8 두 수열만 생각한다.',
          good: '관계식은 n 마다 따로 성립한다. 1, 4, 8, 11 처럼 더하기와 2배가 섞인 수열도 관계식을 만족시킨다. 「모든 자연수 n 에 대하여」 는 규칙이 하나라는 뜻이 아니다. 항을 하나 지날 때마다 식이 성립한다는 뜻이다.' }
      ] },
    { id: 'pair', n: '이웃한 두 항의 합이 주어진 수열', s: '번호가 2 차이 나는 두 항의 차를 본다', ty: [], chk: [],
      gist: { f: ['xflow', { it: [['올린다', 'n + 1 넣기', 'b'], ['뺀다', '가운데 지우기', 'r'], ['건너 본다', '홀짝 따로', 'g']] }], box: [NB(XSB('a', 'n+1') + ' + ' + XAN + ' = f(n)') + ' 이면', NB(XSB('a', 'n+2') + ' − ' + XAN + ' = f(n + 1) − f(n)'), '합은 두 항씩 묶어 f(1) + f(3) + f(5) 처럼 더한다'], t: ['홀수째 항끼리, 짝수째 항끼리 따로 규칙을 이룬다.'] },
      cards: [
        { k: 'see', h: '두 식을 나란히 놓으면',
          t0: ['수열 {' + XAN + '} 이 모든 자연수 n 에 대하여 ' + NB(XSB('a', 'n+1') + ' + ' + XAN + ' = 2n') + ' 을 만족시킨다고 하자. 이웃한 두 항의 합만 알려 주므로 항 하나하나는 바로 보이지 않는다.'],
          f: X1U5.pr,
          ctl: { k: 'slide', min: -1, max: 3, step: 1, v: 1, name: '첫째항', lab: function (v) { return XSB('a', '1') + ' = ' + sgn(v); } }, cap: X1U5.prc,
          t: ['n 대신 n + 1 을 넣으면 ' + NB(XSB('a', 'n+2') + ' + ' + XSB('a', 'n+1') + ' = 2(n + 1)') + ' 이다. 이 식에서 처음 식을 빼면 가운데 항 ' + XSB('a', 'n+1') + ' 이 사라지고 ' + NB(XSB('a', 'n+2') + ' − ' + XAN + ' = 2') + ' 가 남는다.', XSB('a', '1') + ', ' + XSB('a', '3') + ', ' + XSB('a', '5') + ' 로 이어지는 홀수째 항은 공차가 2 인 등차수열이다. ' + XSB('a', '2') + ', ' + XSB('a', '4') + ', ' + XSB('a', '6') + ' 으로 이어지는 짝수째 항도 공차가 2 인 등차수열이다. <b>홀수째 항과 짝수째 항이 따로 간다.</b> 막대로 첫째항을 바꿔도 마찬가지다.'] },
        { k: 'rule', h: '이웃한 항의 합과 곱',
          rows: [[NB(XSB('a', 'n+1') + ' + ' + XAN + ' = f(n)'), NB(XSB('a', 'n+2') + ' − ' + XAN) + '<br>' + NB('= f(n + 1) − f(n)')], [NB(XSB('a', 'n+1') + XAN + ' = f(n)'), NB(fr(XSB('a', 'n+2'), XAN) + ' = ' + fr('f(n + 1)', 'f(n)'))], ['첫째항부터의 합', '두 항씩 묶어 더한다<br>' + NB('f(1) + f(3) + f(5)')]], rh: ['주어진 식', '얻는 것'],
          t: ['첫째항을 몰라도 두 항씩 묶은 합은 구할 수 있다. ' + NB(XSB('a', '1') + ' + ' + XSB('a', '2') + ' = f(1),') + ' ' + NB(XSB('a', '3') + ' + ' + XSB('a', '4') + ' = f(3)') + ' 이기 때문이다.', '항 하나의 값을 물으면 번호가 2 씩 커지는 규칙으로 홀수째 항과 짝수째 항을 따로 따라간다.', NB(XSB('b', 'n+1') + ' = ' + XAN + ' − ' + XSB('b', 'n') + ' + n') + ' 처럼 다른 수열이 섞여 있어도 ' + XSB('b', 'n') + ' 을 왼쪽으로 옮기면 ' + NB(XSB('b', 'n+1') + ' + ' + XSB('b', 'n') + ' = ' + XAN + ' + n') + ' 으로 같은 꼴이다.'] },
        { k: 'walk', h: '기본 · 두 항씩 묶는 합', q: '수열 {' + XAN + '} 이 모든 자연수 n 에 대하여 ' + NB(XAN + ' + ' + XSB('a', 'n+1') + ' = 2n + 1') + ' 을 만족시킬 때, ' + NB(XSG('k=1', '10', X1AK)) + ' 의 값은?',
          steps: [[NB(XSB('a', '1') + ' + ' + XSB('a', '2') + ' = 3'), 'n = 1 을 넣는다.'],
            [NB(XSB('a', '3') + ' + ' + XSB('a', '4') + ' = 7'), 'n = 3 을 넣는다. n = 2 는 쓰지 않는다. 쓰면 ' + XSB('a', '2') + ' 를 두 번 더하게 된다.'],
            ['3 + 7 + 11 + 15 + 19', 'n = 1, 3, 5, 7, 9 를 넣은 다섯 묶음이다.'],
            ['55', '공차가 4 인 등차수열의 합이다. 가운데 수 11 의 5배다.']], a: '55',
          ask: [NB(XSB('a', '1') + ' = 1') + ' 이면 ' + XSB('a', '10') + ' 의 값은?', NB(XSB('a', 'n+2') + ' − ' + XAN + ' = 2') + ' 이고 ' + NB(XSB('a', '2') + ' = 3 − 1 = 2') + ' 이므로 ' + NB(XSB('a', '10') + ' = 2 + 2 × 4 = 10') + ' 이다.'] },
        { k: 'walk', h: '고난도 · 홀수 개의 합과 아는 항 하나', q: '수열 {' + XAN + '} 이 모든 자연수 n 에 대하여 ' + NB(XSB('a', 'n+1') + ' + ' + XAN + ' = 3n − 1') + ' 을 만족시키고 ' + NB(XSB('a', '12') + ' = 20') + ' 이다. ' + NB(XSG('k=1', '11', X1AK)) + ' 의 값은?',
          steps: [['열한 항은 두 항씩 묶으면 하나가 남음', '남는 항을 따로 구하는 대신, 값을 아는 ' + XSB('a', '12') + ' 를 끼워 열두 항으로 만든다.'],
            [NB(XSG('k=1', '12', X1AK) + ' = 2 + 8 + 14 + 20 + 26 + 32'), 'n = 1, 3, 5, 7, 9, 11 을 넣은 여섯 묶음이다.'],
            ['102', '(2 + 32) × 6 ÷ 2 다.'],
            [NB(XSG('k=1', '11', X1AK) + ' = 102 − ' + XSB('a', '12')), '열두 항의 합에서 마지막 항을 뺀다.'],
            ['102 − 20 = 82', '']], a: '82',
          ask: [XSB('a', '1') + ' 의 값은?', NB(XSB('a', 'n+2') + ' − ' + XAN + ' = 3') + ' 이므로 ' + NB(XSB('a', '12') + ' = ' + XSB('a', '2') + ' + 3 × 5') + ' 에서 ' + NB(XSB('a', '2') + ' = 5') + ' 다. ' + NB(XSB('a', '1') + ' + ' + XSB('a', '2') + ' = 2') + ' 이므로 ' + NB(XSB('a', '1') + ' = −3') + ' 이다.'] },
        { k: 'trap', h: '묶음을 겹쳐 더하는 실수',
          bad: NB(XSB('a', 'n+1') + ' + ' + XAN + ' = f(n)') + ' 에서 첫째항부터 제10항까지의 합을 구한다며 n = 1 부터 n = 9 까지 넣은 식을 모두 더한다.',
          good: '그렇게 더하면 ' + XSB('a', '2') + ' 부터 ' + XSB('a', '9') + ' 까지가 두 번씩 들어간다. 묶음이 겹치지 않도록 <b>n = 1, 3, 5, 7, 9 만</b> 넣는다.' }
      ] },
    { id: 'tel', n: '합의 기호는 지워서 줄인다', s: '분모가 곱이면 차로 쪼갠다', ty: [], chk: [],
      gist: { box: [NB(fr('1', 'A × B') + ' = ' + fr('1', 'B − A') + ' × (' + fr('1', 'A') + ' − ' + fr('1', 'B') + ')'), NB(XSG('k=1', 'n', '(' + XSB('a', 'k+1') + ' − ' + X1AK + ')') + ' = ' + XSB('a', 'n+1') + ' − ' + XSB('a', '1'))], t: ['이웃한 것의 차로 쓰면 가운데가 모두 지워지고 양 끝만 남는다.'] },
      cards: [
        { k: 'rule', h: '이웃한 항이 서로 지운다',
          t0: [NB(fr('1', 'k(k + 1)') + ' = ' + fr('1', 'k') + ' − ' + fr('1', 'k + 1')) + ' 이다. k = 1 부터 10 까지 넣어 세로로 늘어놓는다.'],
          ctl: { k: 'slide', min: 2, max: 10, step: 1, v: 10, name: '더하는 항의 개수 n', lab: function (v) { return 'n = ' + v; } }, cap: X1U5.tlc,
          rows: [['k = 1', NB('1 − ' + X1H('2'))], ['k = 2', NB(X1H('2') + ' − ' + X1H('3'))], ['k = 3', NB(X1H('3') + ' − ' + X1H('4'))], ['⋮', '⋮'], ['k = 10', NB(X1H('10') + ' − ' + X1H('11'))]], rh: ['k', '쪼갠 꼴'],
          box: [NB(fr('1', 'A × B') + ' = ' + fr('1', 'B − A') + ' × (' + fr('1', 'A') + ' − ' + fr('1', 'B') + ')')],
          t: ['윗줄의 뒤 조각과 아랫줄의 앞 조각이 지워진다. 맨 앞의 1 과 맨 뒤의 ' + NB('−' + X1H('11')) + ' 만 남아 합은 ' + NB(fr('10', '11')) + ' 이다.', '상자의 식은 오른쪽을 통분하면 확인된다. 두 인수의 차 B − A 로 나누는 것을 잊지 않는다.'] },
        { k: 'walk', h: '차가 2 인 두 인수', q: NB(XSG('k=1', '10', fr('1', '(2k − 1)(2k + 1)'))) + ' 의 값은?',
          steps: [[NB(fr('1', '(2k − 1)(2k + 1)') + ' = ' + fr('1', '2') + ' × (' + fr('1', '2k − 1') + ' − ' + fr('1', '2k + 1') + ')'), '두 인수의 차가 2 다. 차로 쪼갠 뒤 2 로 나눈다.'],
            [NB(fr('1', '2') + ' × (1 − ' + fr('1', '21') + ')'), 'k = 1 의 앞 조각 1 과 k = 10 의 뒤 조각 ' + fr('1', '21') + ' 만 남는다.'],
            [NB(fr('1', '2') + ' × ' + fr('20', '21') + ' = ' + fr('10', '21')), '']], a: fr('10', '21'),
          ask: ['남는 조각을 틀리지 않으려면?', 'k = 1, 2 와 k = 9, 10 을 직접 써 본다. 앞에서 남는 개수와 뒤에서 남는 개수는 같다.'] },
        { k: 'walk', h: '합에서 항을 꺼낸 뒤 쪼갠다', q: '수열 {' + XAN + '} 의 첫째항부터 제n항까지의 합이 ' + NB(sq('n') + ' + n') + ' 일 때, ' + NB(XSG('k=1', '10', fr('1', X1AK + XSB('a', 'k+1')))) + ' 의 값은?',
          steps: [[NB(XAN + ' = 2n'), NB(XAN + ' = ' + X1SN + ' − ' + XSB('S', 'n−1') + ' = 2n') + ' (n ≥ 2) 이고 ' + NB(XSB('a', '1') + ' = ' + XSB('S', '1') + ' = 2') + ' 다. 첫째항도 같은 식에 맞는다.'],
            [NB(fr('1', X1AK + XSB('a', 'k+1')) + ' = ' + fr('1', '4k(k + 1)') + ' = ' + fr('1', '4') + ' × (' + fr('1', 'k') + ' − ' + fr('1', 'k + 1') + ')'), '분모가 이웃한 두 항의 곱이다. 차로 쪼갠다.'],
            [NB(fr('1', '4') + ' × (1 − ' + fr('1', '11') + ') = ' + fr('5', '22')), '맨 앞과 맨 뒤만 남는다.']], a: fr('5', '22'),
          ask: ['첫째항을 따로 확인한 까닭은?', '합의 식에 상수항이 있으면 첫째항이 일반항과 어긋난다. 여기서는 상수항이 없어 어긋나지 않는다.'] },
        { k: 'trap', h: '두 줄 아래와 지워질 때',
          bad: NB(XSG('k=1', '8', fr('1', 'k(k + 2)'))) + ' 에서도 맨 앞 조각 하나와 맨 뒤 조각 하나만 남긴다.',
          good: NB(fr('1', 'k(k + 2)') + ' = ' + fr('1', '2') + ' × (' + fr('1', 'k') + ' − ' + fr('1', 'k + 2') + ')') + ' 를 k = 1 부터 세로로 늘어놓으면, 뒤 조각이 바로 아랫줄이 아니라 두 줄 아래의 앞 조각과 지워진다. 앞에서 2개, 뒤에서 2개가 남는다. ' + NB(fr('1', '2') + ' × (1 + ' + X1H('2') + ' − ' + X1H('9') + ' − ' + X1H('10') + ') = ' + fr('29', '45')) + ' 이다.' }
      ] },
    { id: 'fast', n: '합의 식이 수열을 말해 준다', s: 'n개씩 묶은 합의 비, 이차식의 계수', ty: [], chk: [],
      gist: { box: ['등비수열: ' + NB(XSB('S', '2n') + ' = ' + X1SN + '(1 + ' + pw('r', 'n') + ')'), NB(X1SN + ' = A' + sq('n') + ' + Bn') + ' 이면 공차가 2A 인 등차수열', NB('1 + 3 + 5 + … + (2n − 1) = ' + sq('n'))], t: ['첫째항과 공비, 공차를 문자로 놓기 전에 합의 식의 모양을 먼저 본다.'] },
      cards: [
        { k: 'rule', h: '등비수열의 합은 n개씩 묶어 비를 본다',
          t0: ['첫째항이 1 인 등비수열을 넷째 항까지 쓰고, 앞의 두 항의 합과 뒤의 두 항의 합을 견준다. 단추로 공비를 바꿔 본다.'],
          ctl: { k: 'tabs', o: ['공비 2', '공비 3', '공비 −2'], v: 0 }, cap: X1U5.fsc,
          box: [NB(XSB('S', '2n') + ' = ' + X1SN + '(1 + ' + pw('r', 'n') + ')'), NB(XSB('S', '3n') + ' = ' + X1SN + '(1 + ' + pw('r', 'n') + ' + ' + pw('r', '2n') + ')')],
          t: ['뒤의 n개 항의 합 ' + NB(XSB('a', 'n+1') + ' + … + ' + XSB('a', '2n')) + ' 은 앞의 n개 항의 합 ' + NB(XSB('a', '1') + ' + … + ' + XAN) + ' 의 항마다 ' + pw('r', 'n') + ' 을 곱한 것이다. 그래서 뒤의 n개 항의 합은 ' + NB(pw('r', 'n') + X1SN) + ' 이다.', '합 두 개의 비 ' + NB(fr(XSB('S', '2n'), X1SN) + ' = 1 + ' + pw('r', 'n')) + ' 만으로 ' + pw('r', 'n') + ' 을 안다. 첫째항을 구하지 않아도 되고, 합의 공식을 쓰지 않아도 된다.'] },
        { k: 'walk', h: '합 두 개로 공비 찾기', q: '모든 항이 실수인 등비수열 {' + XAN + '} 의 첫째항부터 제n항까지의 합을 ' + X1SN + ' 이라 하자. ' + XSB('S', '3') + ' = 7, ' + XSB('S', '6') + ' = 63 일 때, ' + XSB('a', '7') + ' 의 값은?',
          steps: [[NB(fr(XSB('S', '6'), XSB('S', '3')) + ' = 1 + ' + pw('r', '3') + ' = 9'), '뒤의 세 항의 합 ' + NB(XSB('a', '4') + ' + ' + XSB('a', '5') + ' + ' + XSB('a', '6')) + ' 은 앞의 세 항의 합 ' + XSB('S', '3') + ' 의 ' + pw('r', '3') + ' 배다.'],
            [pw('r', '3') + ' = 8, r = 2', '모든 항이 실수이므로 공비도 실수다.'],
            [NB(XSB('a', '1') + '(1 + 2 + 4) = 7') + ', ' + NB(XSB('a', '1') + ' = 1'), XSB('S', '3') + ' = 7 에 넣는다.'],
            [NB(XSB('a', '7') + ' = ' + pw('2', '6') + ' = 64'), '']], a: '64',
          ask: ['합의 공식에 넣고 연립했다면?', NB(fr(XSB('a', '1') + '(' + pw('r', '3') + ' − 1)', 'r − 1') + ' = 7') + ' 과 ' + NB(fr(XSB('a', '1') + '(' + pw('r', '6') + ' − 1)', 'r − 1') + ' = 63') + ' 을 나누어야 한다. 결국 같은 식 1 + ' + pw('r', '3') + ' = 9 에 닿지만 돌아서 간다.'] },
        { k: 'rule', h: '합이 n 의 이차식이면',
          box: [NB(X1SN + ' = A' + sq('n') + ' + Bn') + ' 이면', NB(XAN + ' = 2An − A + B')],
          t: [NB(XAN + ' = ' + X1SN + ' − ' + XSB('S', 'n−1')) + ' 을 계산하면 나온다. n 의 계수 2A 가 공차다. 첫째항은 ' + XSB('S', '1') + ' = A + B 다.', NB(X1SN + ' = 2' + sq('n') + ' − 3n') + ' 이면 공차는 4, 첫째항은 −1 이다. 그래서 ' + NB(XAN + ' = 4n − 5') + ' 다.', '<b>상수항이 있으면 다르다.</b> ' + NB(X1SN + ' = ' + sq('n') + ' + 1') + ' 이면 ' + XSB('a', '1') + ' = ' + XSB('S', '1') + ' = 2 이고, 둘째항부터만 ' + NB(XAN + ' = 2n − 1') + ' 이다. 첫째항이 규칙에서 벗어난다.'] },
        { k: 'walk', h: '계수에서 공차를 읽는다', q: '수열 {' + XAN + '} 의 첫째항부터 제n항까지의 합 ' + X1SN + ' 이 ' + NB(X1SN + ' = 3' + sq('n') + ' + kn') + ' 이다. ' + XSB('a', '5') + ' = 30 일 때, 상수 k 의 값은?',
          steps: [['공차는 6', X1SN + ' 이 상수항이 없는 이차식이므로 {' + XAN + '} 은 등차수열이고, 공차는 이차항의 계수의 2배다.'],
            [NB(XSB('a', '1') + ' = ' + XSB('S', '1') + ' = 3 + k'), '첫째항은 n = 1 을 넣어 읽는다.'],
            [NB(XSB('a', '5') + ' = (3 + k) + 4 × 6 = 30'), '첫째항에 공차를 4번 더한다.'],
            ['k = 3', '']], a: '3' },
        { k: 'see', h: '홀수를 차례로 더하면 제곱수',
          f: X1U5.sqr, ctl: { k: 'slide', min: 1, max: 6, step: 1, v: 4, name: '한 변에 놓인 점의 개수 n', lab: function (v) { return 'n = ' + v; } }, cap: X1U5.sqrc,
          t0: ['1 + 3 + 5 + 7 = 16 이다. 한 겹을 두를 때마다 한 변이 1 씩 는다.'],
          t: ['점 1개에 ㄱ자 모양으로 3개를 두르면 한 변이 2 인 정사각형, 다시 5개를 두르면 한 변이 3 인 정사각형이 된다.', '그래서 ' + NB('1 + 3 + 5 + … + (2n − 1) = ' + sq('n')) + ' 이다. ' + NB(XSG('k=1', '10', '(2k − 1)') + ' = 100') + ' 을 바로 쓴다.', '짝수의 합은 항마다 1 씩 더 크므로 ' + NB('2 + 4 + … + 2n = ' + sq('n') + ' + n') + ' 이다.'] },
        { k: 'trap', h: '상수항을 못 보고 지나치는 실수',
          bad: NB(X1SN + ' = ' + sq('n') + ' + 2n + 1') + ' 에서 ' + NB(XAN + ' = 2n + 1') + ' 이라 하고 ' + XSB('a', '1') + ' = 3 이라 한다.',
          good: XSB('a', '1') + ' = ' + XSB('S', '1') + ' = 4 다. ' + X1SN + ' 에 상수항이 있으면 첫째항은 따로 구한다. ' + NB(XAN + ' = 2n + 1') + ' 은 n ≥ 2 일 때만 맞는다.' }
      ] },
    { id: 'sn', n: '합으로 준 조건에서 항을 꺼낸다', s: 'n 일 때와 n − 1 일 때를 뺀다', ty: [], chk: [],
      gist: { f: ['xflow', { it: [['n 일 때', '합 전체', 'b'], ['n − 1 일 때', '하나 적은 합', 'a'], ['뺀다', '끝 항만 남음', 'r']] }], box: ['합으로 준 식은 n 일 때와 n − 1 일 때를 빼면 맨 끝의 항 하나만 남는다', 'S 끼리의 관계식도 빼서 a 끼리의 관계식으로 바꾼다', '뺀 식은 n ≥ 2 에서만 맞다'], t: ['부호가 번갈아 붙은 합은 이웃한 둘씩 묶어 항 하나로 줄인다.'] },
      cards: [
        { k: 'see', h: '빼면 끝 항만 남는다',
          t0: ['수열 {' + XAN + '} 이 모든 자연수 n 에 대하여 ' + NB(XSG('k=1', 'n', 'k' + XSB('a', 'k')) + ' = n(n + 1)(n + 2)') + ' 를 만족시킨다고 하자.'],
          f: ['xflow', { it: [['n 일 때', '합 전체', 'b'], ['n − 1 일 때', '하나 적은 합', 'a'], ['뺀다', '끝 항만 남음', 'r']] }],
          ctl: { k: 'slide', min: 2, max: 4, step: 1, v: 3, name: 'n', lab: function (v) { return 'n = ' + v; } }, cap: X1U5.snc,
          t: ['주어진 식의 좌변은 ' + NB(XSB('a', '1') + ' + 2' + XSB('a', '2') + ' + … + n' + XAN) + ' 이다. n 대신 n − 1 을 넣으면 ' + NB('(n − 1)' + XSB('a', 'n−1')) + ' 까지만 더한 식이 된다.', '두 식을 빼면 좌변에는 <b>n' + XAN + ' 하나만</b> 남는다. 합의 기호 안에 무엇이 곱해져 있든, 무엇으로 나누어져 있든 같다.'] },
        { k: 'rule', h: '주어진 식과 빼서 얻는 식',
          rows: [[NB(XSG('k=1', 'n', XSB('a', 'k')) + ' = f(n)'), NB(XAN + ' = f(n) − f(n − 1)')], [NB(XSG('k=1', 'n', 'k' + XSB('a', 'k')) + ' = f(n)'), NB('n' + XAN + ' = f(n) − f(n − 1)')], [NB(XSB('S', 'n+1') + ' = p' + X1SN + ' + q'), NB(XSB('a', 'n+1') + ' = p' + XAN)]], rh: ['주어진 식', '빼서 얻는 식 (n ≥ 2)'],
          box: ['뺀 식은 n ≥ 2 에서 성립한다', '첫째항과 둘째항은 처음 식에 n = 1 을 넣어 따로 구한다'],
          t: ['n − 1 을 넣은 식은 n − 1 이 자연수일 때, 곧 n ≥ 2 일 때만 쓸 수 있다.', NB(XSB('S', 'n+1') + ' = p' + X1SN + ' + q') + ' 에서 ' + NB(X1SN + ' = p' + XSB('S', 'n−1') + ' + q') + ' 를 빼면 상수 q 가 지워진다. 왼쪽의 ' + NB(XSB('S', 'n+1') + ' − ' + X1SN) + ' 은 ' + XSB('a', 'n+1') + ' 이고, 오른쪽의 ' + NB(X1SN + ' − ' + XSB('S', 'n−1')) + ' 은 ' + XAN + ' 이다.'] },
        { k: 'walk', h: '기본 · 번호가 곱해진 합', q: '수열 {' + XAN + '} 이 모든 자연수 n 에 대하여 ' + NB(XSG('k=1', 'n', 'k' + XSB('a', 'k')) + ' = n(n + 1)(n + 2)') + ' 를 만족시킬 때, ' + XSB('a', '5') + ' 의 값은?',
          steps: [[NB('n' + XAN + ' = n(n + 1)(n + 2) − (n − 1)n(n + 1)'), 'n 일 때의 식에서 n − 1 일 때의 식을 뺀다. n ≥ 2 일 때다.'],
            [NB('n' + XAN + ' = n(n + 1) × 3'), '전개하지 않는다. 두 항에 공통인 n(n + 1) 로 묶으면 남는 것은 ' + NB('(n + 2) − (n − 1) = 3') + ' 이다.'],
            [NB(XAN + ' = 3(n + 1)'), '양변을 n 으로 나눈다.'],
            [NB(XSB('a', '5') + ' = 3 × 6 = 18'), '5 는 2 이상이므로 그대로 넣는다.']], a: '18',
          ask: [XSB('a', '1') + ' 도 이 식에 맞을까?', '처음 식에 n = 1 을 넣으면 ' + NB(XSB('a', '1') + ' = 1 × 2 × 3 = 6') + ' 이다. ' + NB('3 × (1 + 1) = 6') + ' 과 같다. 이 수열은 첫째항도 식에 맞지만 늘 그렇지는 않으므로 따로 확인한다.'] },
        { k: 'walk', h: '고난도 · S 끼리의 관계식', q: '수열 {' + XAN + '} 의 첫째항부터 제n항까지의 합을 ' + X1SN + ' 이라 하자. ' + NB(XSB('a', '1') + ' = 1') + ' 이고 모든 자연수 n 에 대하여 ' + NB(XSB('S', 'n+1') + ' = 3' + X1SN + ' + 2') + ' 일 때, ' + XSB('a', '4') + ' 의 값은?',
          steps: [[NB(XSB('a', 'n+1') + ' = 3' + XAN) + ' (n ≥ 2)', NB(XSB('S', 'n+1') + ' = 3' + X1SN + ' + 2') + ' 에서 ' + NB(X1SN + ' = 3' + XSB('S', 'n−1') + ' + 2') + ' 를 뺀다. 상수 2 가 지워지고 항끼리의 식이 남는다.'],
            [NB(XSB('S', '2') + ' = 3 × 1 + 2 = 5'), '뺀 식은 n ≥ 2 에서만 맞다. ' + XSB('a', '2') + ' 는 처음 식에 n = 1 을 넣어 구한다. ' + NB(XSB('S', '1') + ' = ' + XSB('a', '1') + ' = 1') + ' 이다.'],
            [NB(XSB('a', '2') + ' = 5 − 1 = 4'), NB(XSB('a', '2') + ' = ' + XSB('S', '2') + ' − ' + XSB('S', '1')) + ' 이다.'],
            [NB(XSB('a', '3') + ' = 12,') + ' ' + NB(XSB('a', '4') + ' = 36'), XSB('a', '2') + ' 부터 3 을 곱해 간다.']], a: '36',
          ask: ['{' + XAN + '} 은 등비수열일까?', '아니다. ' + NB(XSB('a', '2') + ' ÷ ' + XSB('a', '1') + ' = 4') + ' 이고 ' + NB(XSB('a', '3') + ' ÷ ' + XSB('a', '2') + ' = 3') + ' 이다. 둘째항부터만 공비가 3 인 등비수열이다.'] },
        { k: 'walk', h: '고난도 · 부호가 번갈아 붙은 합', q: '모든 항이 양수인 등비수열 {' + XAN + '} 의 첫째항부터 제n항까지의 합을 ' + X1SN + ' 이라 하자. ' + NB(XSB('a', '2') + ' = 3,') + ' ' + NB(XSG('k=1', '6', pw('(−1)', 'k') + XSB('S', 'k')) + ' = 39') + ' 일 때, ' + XSB('a', '8') + ' 의 값은?',
          steps: [[NB('(' + XSB('S', '2') + ' − ' + XSB('S', '1') + ') + (' + XSB('S', '4') + ' − ' + XSB('S', '3') + ') + (' + XSB('S', '6') + ' − ' + XSB('S', '5') + ') = 39'), '합을 풀어 쓰면 ' + NB('−' + XSB('S', '1') + ' + ' + XSB('S', '2') + ' − ' + XSB('S', '3') + ' + ' + XSB('S', '4') + ' − ' + XSB('S', '5') + ' + ' + XSB('S', '6')) + ' 이다. 이웃한 둘씩 묶는다.'],
            [NB(XSB('a', '2') + ' + ' + XSB('a', '4') + ' + ' + XSB('a', '6') + ' = 39'), '묶음마다 항 하나가 남는다. ' + NB(XSB('S', '2') + ' − ' + XSB('S', '1') + ' = ' + XSB('a', '2')) + ' 이다.'],
            [NB('3(1 + ' + sq('r') + ' + ' + pw('r', '4') + ') = 39'), '공비를 r 라 하면 ' + NB(XSB('a', '4') + ' = 3' + sq('r') + ',') + ' ' + NB(XSB('a', '6') + ' = 3' + pw('r', '4')) + ' 이다.'],
            [NB(sq('r') + ' = 3'), NB(pw('r', '4') + ' + ' + sq('r') + ' − 12 = 0') + ' 에서 ' + NB('(' + sq('r') + ' + 4)(' + sq('r') + ' − 3) = 0') + ' 이다. ' + sq('r') + ' 은 양수다.'],
            [NB(XSB('a', '8') + ' = 3 × ' + pw('3', '3') + ' = 81'), NB(XSB('a', '8') + ' = ' + XSB('a', '2') + pw('r', '6')) + ' 이다. r 의 값은 구하지 않는다.']], a: '81',
          ask: ['등차수열의 항에 부호가 번갈아 붙으면?', '이웃한 두 항을 묶으면 묶음마다 공차 d 가 남는다. ' + NB('−' + XSB('a', '1') + ' + ' + XSB('a', '2') + ' − ' + XSB('a', '3') + ' + ' + XSB('a', '4') + ' = 2d') + ' 다.'] },
        { k: 'trap', h: '뺀 식을 첫째항부터 쓰는 실수',
          bad: NB(XSB('a', '1') + ' = 1,') + ' ' + NB(XSB('S', 'n+1') + ' = 3' + X1SN + ' + 2') + ' 에서 ' + NB(XSB('a', 'n+1') + ' = 3' + XAN) + ' 을 얻고, ' + NB(XSB('a', '4') + ' = 1 × ' + pw('3', '3') + ' = 27') + ' 이라 한다.',
          good: '뺀 식은 n ≥ 2 에서만 맞다. ' + XSB('a', '2') + ' 를 처음 식에서 따로 구하면 4 다. 그래서 ' + NB(XSB('a', '4') + ' = 4 × ' + pw('3', '2') + ' = 36') + ' 이다. 빼서 얻은 식 옆에는 n 의 범위를 함께 적는다.' }
      ] },
    { id: 'logtip', n: '로그는 모양을 바꿔서 줄인다', s: '자리를 바꾼다, 밑과 진수를 같이 줄인다', ty: [], chk: [],
      gist: { box: [NB(pw('a', XLG('b', 'c')) + ' = ' + pw('c', XLG('b', 'a'))), NB(XLG(pw('a', 'm'), pw('b', 'm')) + ' = ' + XLG('a', 'b')), NB(pw('a', 'x') + ' + ' + pw('a', '−x') + ' = t') + ' 이면 ' + NB(pw('a', '2x') + ' + ' + pw('a', '−2x') + ' = ' + sq('t') + ' − 2')], t: ['계산하기 전에 밑을 하나로 맞출 수 있는지부터 본다.'] },
      cards: [
        { k: 'rule', h: '지수에 로그가 있으면 자리를 바꾼다',
          t0: ['지수에 로그가 있는 수는 밑과 그 로그의 진수를 서로 바꿔 쓸 수 있다. 막대로 진수 c 를 바꿔 가며 ' + pw('4', XLG('2', 'c')) + ' 의 값을 본다.'],
          ctl: { k: 'slide', min: 6, max: 9, step: 1, v: 6, name: '로그의 진수 c', lab: function (v) { return 'c = ' + v; } }, cap: X1U6.swc,
          box: [NB(pw('a', XLG('b', 'c')) + ' = ' + pw('c', XLG('b', 'a')))],
          t: ['양쪽에 밑이 b 인 로그를 취하면 둘 다 ' + NB(XLG('b', 'a') + ' × ' + XLG('b', 'c')) + ' 다. 로그의 값이 같으므로 두 수가 같다.', NB(pw('4', XLG('2', '3')) + ' = ' + pw('3', XLG('2', '4')) + ' = ' + sq('3') + ' = 9') + ' 다. 밑 4 를 지수 쪽으로 보내면 ' + XLG('2', '4') + ' = 2 로 값이 나온다.', '<b>밑과 잘 맞는 수를 지수의 진수 자리로 보낸다</b>고 기억한다.'] },
        { k: 'walk', h: '자리를 바꿔 값을 꺼낸다', q: NB(pw('4', XLG('2', '5')) + ' + ' + pw('5', XLG('25', '9'))) + ' 의 값은?',
          steps: [[NB(pw('4', XLG('2', '5')) + ' = ' + pw('5', XLG('2', '4')) + ' = ' + sq('5') + ' = 25'), '로그의 밑 2 와 맞는 수는 4 다. 4 를 진수 자리로 보낸다.'],
            [NB(pw('5', XLG('25', '9')) + ' = ' + pw('9', XLG('25', '5')) + ' = ' + pw('9', fr('1', '2')) + ' = 3'), '로그의 밑 25 와 맞는 수는 5 다. ' + XLG('25', '5') + ' = ' + fr('1', '2') + ' 이다.'],
            ['25 + 3 = 28', '']], a: '28' },
        { k: 'rule', h: '밑과 진수를 같이 줄인다',
          box: [NB(XLG(pw('a', 'm'), pw('b', 'm')) + ' = ' + XLG('a', 'b')), NB(XLG(pw('a', 'm'), pw('b', 'n')) + ' = ' + fr('n', 'm') + XLG('a', 'b'))],
          rows: [[XLG('4', '9'), XLG('2', '3')], [XLG('8', '27'), XLG('2', '3')], [XLG('9', '2'), fr('1', '2') + XLG('3', '2')], [XLG(rt('2'), '3'), '2' + XLG('2', '3')]], rh: ['주어진 로그', '줄인 모양'],
          t: ['밑의 변환으로 확인한다. ' + NB(XLG('4', '9') + ' = ' + fr(XLG('2', '9'), XLG('2', '4')) + ' = ' + fr('2' + XLG('2', '3'), '2') + ' = ' + XLG('2', '3')) + ' 이다.', '밑이 거듭제곱이면 바로 줄여서 <b>밑을 가장 작은 수 하나로</b> 맞춘다. 그러면 로그끼리 곱하고 더하는 길이 보인다.'] },
        { k: 'walk', h: '밑을 맞추면 지워진다', q: NB(XLG('4', '9') + ' × ' + XLG('27', '8')) + ' 의 값은?',
          steps: [[NB(XLG('4', '9') + ' = ' + XLG('2', '3')), '밑과 진수가 모두 제곱수다. 같이 줄인다.'],
            [NB(XLG('27', '8') + ' = ' + XLG('3', '2')), '밑과 진수가 모두 세제곱수다.'],
            [NB(XLG('2', '3') + ' × ' + XLG('3', '2') + ' = 1'), '밑과 진수가 서로 바뀐 두 로그의 곱은 1 이다.']], a: '1',
          ask: ['밑의 변환 공식으로 모두 바꿔 썼다면?', '분수 네 개를 쓰고 약분해야 한다. 줄일 수 있는 로그는 먼저 줄이고, 그래도 밑이 다르면 그때 밑의 변환을 쓴다.'] },
        { k: 'rule', h: '곱이 1 인 두 수는 합만 알면 된다',
          t0: [NB(pw('2', 'x') + ' + ' + pw('2', '−x')) + ' 의 값 t 만 알면 ' + NB(pw('4', 'x') + ' + ' + pw('4', '−x')) + ' 과 ' + NB(pw('8', 'x') + ' + ' + pw('8', '−x')) + ' 의 값이 정해진다. 막대로 t 를 바꿔 본다.'],
          ctl: { k: 'slide', min: 3, max: 6, step: 1, v: 4, name: 't', lab: function (v) { return 't = ' + v; } }, cap: X1U6.rcc,
          box: [NB(pw('a', 'x') + ' + ' + pw('a', '−x') + ' = t') + ' 이면', NB(pw('a', '2x') + ' + ' + pw('a', '−2x') + ' = ' + sq('t') + ' − 2'), NB(pw('a', '3x') + ' + ' + pw('a', '−3x') + ' = ' + pw('t', '3') + ' − 3t')],
          t: [pw('a', 'x') + ' 과 ' + pw('a', '−x') + ' 은 곱이 1 이다. 합을 제곱하면 가운데 항이 2 로 정해지므로 ' + NB(sq('t') + ' = ' + pw('a', '2x') + ' + 2 + ' + pw('a', '−2x')) + ' 다.', NB(pw('2', 'x') + ' + ' + pw('2', '−x') + ' = 3') + ' 이면 ' + NB(pw('4', 'x') + ' + ' + pw('4', '−x') + ' = 9 − 2 = 7') + ', ' + NB(pw('8', 'x') + ' + ' + pw('8', '−x') + ' = 27 − 9 = 18') + ' 이다. x 의 값을 구하지 않는다.', '차도 같은 방법으로 안다. ' + NB(sq('(' + pw('a', 'x') + ' − ' + pw('a', '−x') + ')') + ' = ' + sq('t') + ' − 4') + ' 다.'] },
        { k: 'walk', h: '글로 준 관계식', q: '어떤 기계의 회전 속도가 v, 기계까지의 거리가 d 인 곳에서 잰 소리의 크기 L 은 ' + NB('L = 80 + 20 log ' + fr('v', '100') + ' − 10 log ' + fr('d', '20')) + ' 이라 한다. v = 200, d = 40 일 때의 소리의 크기를 ' + XSB('L', '1') + ', v = 100, d = 80 일 때의 소리의 크기를 ' + XSB('L', '2') + ' 라 할 때, ' + NB(XSB('L', '1') + ' − ' + XSB('L', '2')) + ' 의 값은?',
          steps: [['두 식을 뺀다', '구하는 것이 차이다. 두 식에 똑같이 들어 있는 80 은 빼면 지워지므로 ' + XSB('L', '1') + ', ' + XSB('L', '2') + ' 를 따로 계산하지 않는다.'],
            ['v 가 든 항의 차는 20 log 2', NB('20 log ' + fr('200', '100') + ' − 20 log ' + fr('100', '100')) + ' 에서 ' + NB('log 1 = 0') + ' 이다.'],
            ['d 가 든 항의 차는 10 log 2', NB('−10 log ' + fr('40', '20') + ' + 10 log ' + fr('80', '20')) + ' 은 ' + NB('−10 log 2 + 10 log 4') + ' 이고 ' + NB('log 4 = 2 log 2') + ' 이다.'],
            [NB(XSB('L', '1') + ' − ' + XSB('L', '2') + ' = 30 log 2'), NB('20 log 2 + 10 log 2') + ' 를 계산한다.']], a: '30 log 2',
          ask: ['수가 아니라 비로 주어지면?', '「속도는 2배, 거리는 절반」처럼 비만 주어져도 풀린다. 로그의 차는 몫의 로그여서 ' + NB('log ' + fr(XSB('v', '1'), '100') + ' − log ' + fr(XSB('v', '2'), '100') + ' = log ' + fr(XSB('v', '1'), XSB('v', '2'))) + ' 이다. 100 이나 20 같은 수는 지워지고 비만 남는다. 글이 긴 문제일수록 같은 것과 다른 것을 먼저 가려 적는다.'] },
        { k: 'trap', h: '로그를 나누어 쓰는 실수',
          bad: NB(XLG('2', '(4 + 4)')) + ' 를 ' + NB(XLG('2', '4') + ' + ' + XLG('2', '4') + ' = 4') + ' 라 한다.',
          good: '로그가 덧셈으로 나뉘는 것은 진수가 <b>곱</b>일 때다. ' + NB(XLG('2', '(4 + 4)') + ' = ' + XLG('2', '8') + ' = 3') + ' 이고, ' + NB(XLG('2', '(4 × 4)') + ' = ' + XLG('2', '4') + ' + ' + XLG('2', '4') + ' = 4') + ' 다.' }
      ] },
    { id: 'trigtip', n: '삼각함수의 값은 그림과 규칙으로 옮긴다', s: '크기는 삼각형, 부호는 사분면', ty: [], chk: [],
      gist: { box: ['크기는 직각삼각형으로, 부호는 사분면으로 정한다', fr('π', '2') + ' 가 홀수 번이면 sin 과 cos 이 바뀐다', 'C = 60° 이면 ' + NB(sq('c') + ' = ' + sq('a') + ' + ' + sq('b') + ' − ab') + ', C = 120° 이면 ' + NB(sq('c') + ' = ' + sq('a') + ' + ' + sq('b') + ' + ab')], t: ['공식을 쓰기 전에 그림 한 장을 먼저 그린다.'] },
      cards: [
        { k: 'rule', h: '크기는 삼각형으로, 부호는 사분면으로',
          t0: [NB('tan θ = −' + fr('3', '4')) + ' 일 때, sin θ 와 cos θ 의 값을 구한다. tan θ 의 값이 음수이므로 θ 는 제2사분면의 각이거나 제4사분면의 각이다. 단추로 사분면을 바꿔 본다.'],
          f: X1U6.tq, ctl: { k: 'tabs', o: ['제2사분면', '제4사분면'], v: 0 }, cap: X1U6.tqc,
          t: ['부호를 떼고 ' + NB('tan θ = ' + fr('3', '4')) + ' 인 직각삼각형을 그린다. 높이 3, 밑변 4 이므로 빗변은 5 다.', '이 삼각형을 θ 가 있는 사분면에 놓는다. 제2사분면이면 빗변의 끝이 점 P(−4, 3), 제4사분면이면 점 P(4, −3) 이다. sin θ 와 cos θ 의 절댓값은 어느 쪽이든 ' + fr('3', '5') + ', ' + fr('4', '5') + ' 이고 부호만 다르다.', '<b>크기는 삼각형이, 부호는 사분면이</b> 정한다. ' + NB(sq('sin') + ' θ + ' + sq('cos') + ' θ = 1') + ' 에 넣어 푸는 것보다 빠르고, 부호를 틀리지 않는다.'] },
        { k: 'walk', h: '삼각형을 그려서 옮긴다', q: 'θ 가 제3사분면의 각이고 ' + NB('cos θ = −' + fr('5', '13')) + ' 일 때, ' + NB('13 sin θ + 5 tan θ') + ' 의 값은?',
          steps: [['빗변 13, 밑변 5 인 직각삼각형의 높이는 12', '부호를 떼고 삼각형을 그린다. ' + NB(sq('13') + ' − ' + sq('5') + ' = 144') + ' 다. 제3사분면이므로 x좌표가 −5, y좌표가 −12 인 점 P 를 잡는다.', X1FG.tri],
            [NB('sin θ = −' + fr('12', '13')) + ', ' + NB('tan θ = ' + fr('12', '5')), '제3사분면에서는 sin 과 cos 이 음수이고 tan 만 양수다.'],
            ['−12 + 12 = 0', '']], a: '0' },
        { k: 'rule', h: '각을 바꿀 때는 두 가지만 본다',
          t0: ['중심이 원점이고 반지름의 길이가 1 인 원 위에 각 θ 를 나타내는 점 P 와 바꾸기 전의 각을 나타내는 점 Q 를 잡는다. 아래 표의 다섯 줄을 막대로 하나씩 그림에서 확인한다.'],
          f: X1U6.ac, ctl: { k: 'slide', min: 1, max: 5, step: 1, v: 1, name: '표의 줄', lab: function (v) { return ['첫째', '둘째', '셋째', '넷째', '다섯째'][v - 1] + ' 줄'; } }, cap: X1U6.acc,
          rows: [['sin (' + fr('π', '2') + ' + θ)', 'cos θ'], ['cos (' + fr('π', '2') + ' + θ)', '−sin θ'], ['sin (π − θ)', 'sin θ'], ['cos (π + θ)', '−cos θ'], ['sin (' + fr('3', '2') + 'π − θ)', '−cos θ']], rh: ['바꾸기 전', '바꾼 뒤'],
          t: ['<b>하나, 이름.</b> 각에 ' + fr('π', '2') + ' 가 홀수 번 들어 있으면 sin 과 cos 이 서로 바뀐다. 짝수 번이면 그대로다.', '<b>둘, 부호.</b> θ 를 예각으로 보고, 바꾸기 전의 각이 놓이는 사분면에서 <em>바꾸기 전의 함수</em>가 갖는 부호를 붙인다.', NB('cos (' + fr('π', '2') + ' + θ)') + ' 는 ' + fr('π', '2') + ' 가 1번이므로 sin 으로 바뀌고, ' + fr('π', '2') + ' + θ 는 제2사분면의 각이라 cos 이 음수다. 그래서 −sin θ 다.'] },
        { k: 'walk', h: '세 개를 한꺼번에 바꾼다', q: NB('cos θ = ' + fr('1', '3')) + ' 일 때, ' + NB('sin (' + fr('π', '2') + ' + θ) + cos (π − θ) + sin (' + fr('3', '2') + 'π − θ)') + ' 의 값은?',
          steps: [[NB('sin (' + fr('π', '2') + ' + θ) = cos θ'), fr('π', '2') + ' 가 1번이라 cos 으로 바뀐다. 제2사분면에서 sin 은 양수다.'],
            [NB('cos (π − θ) = −cos θ'), fr('π', '2') + ' 가 2번이라 그대로 cos 이다. 제2사분면에서 cos 은 음수다.'],
            [NB('sin (' + fr('3', '2') + 'π − θ) = −cos θ'), fr('π', '2') + ' 가 3번이라 cos 으로 바뀐다. 제3사분면에서 sin 은 음수다.'],
            [NB('cos θ − cos θ − cos θ = −cos θ = −' + fr('1', '3')), '']], a: '−' + fr('1', '3') },
        { k: 'rule', h: '60° 와 120° 는 코사인법칙이 짧아진다',
          t0: ['한 각의 크기가 60° 또는 120° 인 삼각형 네 개다. 아래 표의 네 줄을 단추로 하나씩 그려 본다.'],
          f: X1U6.tr, ctl: { k: 'tabs', o: ['첫째 줄', '둘째 줄', '셋째 줄', '넷째 줄'], v: 0 }, cap: X1U6.trc,
          box: ['C = 60° 이면 ' + NB(sq('c') + ' = ' + sq('a') + ' + ' + sq('b') + ' − ab'), 'C = 120° 이면 ' + NB(sq('c') + ' = ' + sq('a') + ' + ' + sq('b') + ' + ab')],
          rows: [['3, 5, 7', '7 의 대각이 120°'], ['5, 8, 7', '7 의 대각이 60°'], ['3, 8, 7', '7 의 대각이 60°'], ['7, 8, 13', '13 의 대각이 120°']], rh: ['세 변의 길이', '각'],
          t: [NB('cos 60° = ' + fr('1', '2')) + ', ' + NB('cos 120° = −' + fr('1', '2')) + ' 이라 ' + NB('2ab cos C') + ' 가 ab 또는 −ab 가 된다.', '두 변이 3, 5 이고 끼인각이 120° 이면 ' + NB(sq('c') + ' = 9 + 25 + 15 = 49') + ' 에서 c = 7 이다.', '표의 세 변은 시험에 자주 나온다. 세 변이 보이면 각을, 두 변과 각이 보이면 나머지 변을 바로 떠올린다.'] },
        { k: 'trap', h: '부호를 바꾼 뒤의 함수로 정하는 실수',
          t0: ['원 위의 점 P 는 각 θ 를, 점 Q 는 각 ' + NB(fr('π', '2') + ' + θ') + ' 를 나타낸다. Q 의 x좌표가 ' + NB('cos (' + fr('π', '2') + ' + θ)') + ' 다. 초록색 두 선분의 길이는 같다.'],
          f: X1FG.cosq,
          bad: NB('cos (' + fr('π', '2') + ' + θ)') + ' 를 sin θ 로 바꾼 다음, “제2사분면에서 sin 은 양수” 라며 sin θ 라 한다.',
          good: '부호는 <b>바꾸기 전의 함수</b> cos 으로 정한다. 제2사분면에서 cos 은 음수이므로 −sin θ 다.' }
      ] }
  ]);

  // ════════ X2 미적분Ⅰ 실전 ════════
  var X2A = function (x) { return .5 * (x - 1) * (x - 1) * (x - 4) + .5 * x + 1; }, X2B = function (x) { return x * x * x - 3 * x * x; }, X2C = function (x) { return x * x * x - 3 * x; };
  var X2D = function (x) { return .5 * x * x * (x - 3) + 3; }, X2E = function (x) { return x * x * x - 6 * x * x + 9 * x + 1; }, X2G = function (x) { return .5 * x * x * (x - 3); }, X2H = function (t) { return 1.5 * t * (t - 2); };
  var X2TOUCH = function (v) { var r = v === 2 ? .9 : .7, f = [function (x) { return x - r; }, function (x) { return (x - r) * (x - r); }, function (x) { return .8 * Math.pow(x - r, 3); }][v]; return XPL({ x: [-2, 2], y: [-2.6, 2.6], h: 160, xt: [], yt: [], fs: [{ f: f, c: 'b', w: 2.4 }], ps: [[r, 0, '', 'n', 'r']], tx: [[r, 0, 'α', { c: 'r', dy: 17, dx: v === 1 ? 0 : 9, z: 13 }]] }); };   // 근이 원점에 오면 α = 0 으로 읽히므로 원점을 피한다
  var X2ABS = function (v) { return XPL({ x: [-1.6, 4.1], y: [-2.7, 3.5], h: 186, xt: [3], yt: [], fs: v ? [{ f: X2G, c: 'y', d: 1, w: 1.5 }, { f: function (x) { return Math.abs(X2G(x)); }, c: 'b', w: 2.4 }] : [{ f: X2G, c: 'b', w: 2.4 }], ps: [[0, 0, '', 'n', 'g'], [3, 0, '', 'n', 'r']], tx: v ? [[0, 1.5, '매끄럽다', { c: 'g', a: 's', dx: 7 }], [3, 0, '꺾인다', { c: 'r', a: 's', dy: 17, dx: 12 }]] : [[0, 0, '접한다', { c: 'g', a: 's', dy: -9, dx: 7 }], [3, 0, '지나간다', { c: 'r', dy: -11, dx: -30 }]] }); };
  var X2CNT = function (v) {
    if (!v) return XPL({ x: [-2.8, 2.8], y: [-3.6, 3.9], h: 196, xt: [], yt: [-2], fs: [{ f: X2C, c: 'b', w: 2.2 }], sg: [[-2.8, 3, 2.8, 3, 'r', 1, 1.5], [-2.8, 2, 2.8, 2, 'r', 1, 1.5], [-2.8, 0.8, 2.8, 0.8, 'r', 1, 1.5]], ps: XROOT(function (x) { return X2C(x) - 3; }, -2.8, 2.8).map(function (x) { return [x, 3, '', 'n', 'r']; }).concat([[-1, 2, '', 'n', 'r'], [2, 2, '', 'n', 'r']], XROOT(function (x) { return X2C(x) - .8; }, -2.8, 2.8).map(function (x) { return [x, .8, '', 'n', 'r']; })), tx: [[-2.75, 3, '1개', { c: 'r', a: 's', dy: -5 }], [-2.75, 2, '2개', { c: 'r', a: 's', dy: -5 }], [-2.75, .8, '3개', { c: 'r', a: 's', dy: -5 }], [0, 2, '2', { dx: 9, dy: -5, z: 11 }]] });
    return XPL({ x: [-4.2, 4.2], y: [-.5, 4.2], h: 170, xl: 't', yl: 'y', xt: [-2, 2], yt: [1, 2], sg: [[-4.2, 1, -2, 1, 'b', 0, 2.6], [-2, 3, 2, 3, 'b', 0, 2.6], [2, 1, 4.2, 1, 'b', 0, 2.6]], ps: [[-2, 1, '', 'n', 'b', 1], [-2, 3, '', 'n', 'b', 1], [2, 3, '', 'n', 'b', 1], [2, 1, '', 'n', 'b', 1], [-2, 2, '', 'n', 'b'], [2, 2, '', 'n', 'b']], tx: [[3.2, 3.5, 'y = g(t)', { c: 'b', z: 12 }], [0, 3, '3', { dx: -9, dy: -6, z: 11 }]] });
  };
  var X2INT = function (v) {
    if (!v) return XPL({ x: [-1.3, 3.7], y: [-2.3, 4.6], h: 180, xl: 't', xt: [2, 3], yt: [], fill: [{ f: X2H, a: 0, b: 2, c: 'r' }, { f: X2H, a: 2, b: 3, c: 'b' }], fs: [{ f: X2H, c: 'k', w: 2.2 }], tx: [[1, -0.75, '−2', { c: 'r', z: 13, b: 1 }], [2.72, .9, '+2', { c: 'b', z: 13, b: 1 }], [1, 3.5, 'y = f(t)', { z: 12 }]] });
    return XPL({ x: [-1.3, 3.7], y: [-2.9, 2.6], h: 180, xt: [3], yt: [-2], fs: [{ f: X2G, c: 'b', w: 2.4 }], sg: [[2, 0, 2, -2, 'r', 1, 1.2], [0, -2, 2, -2, 'r', 1, 1.2]], ps: [[0, 0, '', 'n', 'r'], [2, -2, '', 's', 'r'], [3, 0, '', 'n', 'b']], tx: [[1.3, 1.6, 'y = g(x)', { c: 'b', z: 12 }], [2, 0, '2', { dy: -7, z: 11 }]] });
  };
  var X2K = function (x) { return x * x * (x - 3) + 5; };
  var X2QA = function (x) { return (x * x - 1) * (x * x - 1); }, X2QB = function (x) { return x * x * x * (x - 4); }, X2QC = function (x) { return x * x * x - 3 * x * x + 4 * x - 1; }, X2QD = function (x) { return (x - 1) * (x - 1) * (x - 5) * (x - 5); }, X2QE = function (u) { return X2QA(u) + .9 * u + .9; };
  var X2Q = {
    infl: XPL({ x: [-.6, 4.6], y: [-4.4, 6.8], h: 236, noO: 1, xt: [], yt: [], fs: [{ f: X2E, c: 'b', w: 2.3, a: -.28, b: 4.16 }, { f: function (x) { return 3 * (x - 2) * (x - 2) - 3; }, c: 'r', w: 2, a: .2, b: 3.8 }], sg: [[2, -3, 2, 3, 'y', 1, 1.2], [0, 3, 2, 3, 'y', 1, 1]], ps: [[2, 3, '', 'n', 'b'], [2, -3, '', 's', 'r']], tx: [[2, 3, '변곡점', { c: 'b', a: 's', dx: 9, dy: -5, z: 12 }], [2, -3, '꼭짓점', { c: 'r', dy: 17, z: 12 }], [2, 0, '2', { dx: 9, dy: -6, z: 12 }], [0, 3, '3', { dx: -9, dy: 4, z: 12 }], [0, 0, 'O', { dx: 9, dy: 14, z: 12 }], [1, 5, 'y = f(x)', { c: 'b', dy: -10, z: 12 }], [3.42, 4.7, 'y = f′(x)', { c: 'r', a: 'e', z: 12 }]] }),
    tan: XPL({ x: [-1.2, 3.2], y: [-2.8, 5], h: 204, noO: 1, xt: [], yt: [], fs: [{ f: X2QC, c: 'b', w: 2.3, a: -.34, b: 2.37 }, { f: function (x) { return x; }, c: 'g', w: 1.8 }], ps: [[1, 1, '', 'n', 'r']], tx: [[0, 0, 'O', { dx: -9, dy: -7, z: 12 }], [1, 1, '변곡점', { c: 'r', a: 's', dx: 9, dy: 13, z: 12 }], [2.25, 4.2, 'y = f(x)', { c: 'b', a: 'e', dx: -9, z: 12 }], [2.95, 2.95, 'y = x', { c: 'g', a: 'e', dy: 21, z: 12 }]] }),
    w: XPL({ x: [-2.2, 2.2], y: [-.75, 2.7], h: 200, noO: 1, xt: [], yt: [], fs: [{ f: X2QA, c: 'b', w: 2.3, a: -1.61, b: 1.61 }], sg: [[-1.414, 1, 1.414, 1, 'r', 1, 1.6], [-1.414, 0, -1.414, 1, 'y', 1, 1], [1.414, 0, 1.414, 1, 'y', 1, 1]], ps: [[-1, 0, '', 'n', 'b'], [1, 0, '', 'n', 'b'], [0, 1, '', 'n', 'r'], [-1.414, 1, '', 'n', 'r'], [1.414, 1, '', 'n', 'r']], tx: [[-1.414, 0, '−√2', { dx: -7, dy: 16, z: 12 }], [-1, 0, '−1', { dx: 5, dy: 16, z: 12 }], [0, 0, 'O', { dx: -8, dy: 14, z: 12 }], [1, 0, '1', { dx: -3, dy: 16, z: 12 }], [1.414, 0, '√2', { dx: 7, dy: 16, z: 12 }], [0, 1, '1', { dx: -9, dy: -7, z: 12 }]] }),
    wr: XPL({ x: [-2.2, 2.2], y: [-1.1, 2.9], h: 204, ax: 0, noO: 1, fs: [{ f: X2QA, c: 'b', w: 2.3, a: -1.61, b: 1.61 }], sg: [[-2.1, 0, 2.1, 0, 'k', 0, 1.1], [-1.5, 1, 1.5, 1, 'r', 1, 1.5], [0, -.5, 0, 1.75, 'y', 1, 1.1], [1, -.5, 1, 0, 'y', 1, 1.1], [1.414, 1, 1.414, 1.75, 'y', 1, 1.1], [0, 1.75, 1.414, 1.75, 'r', 0, 1.8], [0, -.5, 1, -.5, 'g', 0, 1.8]], ps: [[-1, 0, '', 'n', 'b'], [1, 0, '', 'n', 'b'], [0, 1, '', 'n', 'r'], [1.414, 1, '', 'n', 'r'], [-1.414, 1, '', 'n', 'r']], tx: [[-1, 0, 'α', { dy: 16, z: 13 }], [1, 0, 'β', { dx: 11, dy: 15, z: 13 }], [.5, -.5, '1', { c: 'g', dy: 15, z: 13, b: 1 }], [.707, 1.75, '√2', { c: 'r', dy: -8, z: 13, b: 1 }], [-2.05, 0, 'y = k', { a: 's', dy: -7, z: 11.5 }]] }),
    t31: XPL({ x: [-1.4, 5], y: [-33, 15], h: 214, xt: [], yt: [], fs: [{ f: X2QB, c: 'b', w: 2.3, a: -1.27, b: 4.19 }], sg: [[3, 0, 3, -27, 'y', 1, 1.1], [2, 0, 2, -16, 'y', 1, 1.1]], ps: [[0, 0, '', 'n', 'r'], [4, 0, '', 'n', 'r'], [3, -27, '', 's', 'r'], [2, -16, '', 'n', 'g']], tx: [[1.5, 0, '3', { c: 'r', dy: -8, z: 13, b: 1 }], [3.5, 0, '1', { c: 'r', dy: -8, z: 13, b: 1 }], [2, 0, '2', { dx: 8, dy: 15, z: 11.5 }], [3, 0, '3', { dx: 8, dy: 15, z: 11.5 }], [4, 0, '4', { dx: 10, dy: 15, z: 11.5 }], [2, -16, '변곡점', { c: 'g', a: 'e', dx: -9, dy: 4, z: 12 }], [3, -27, '극소', { c: 'r', a: 's', dx: 10, dy: 5, z: 12 }]] }),
    w16: XPL({ x: [-.7, 6.7], y: [-4.5, 23], h: 214, xt: [], yt: [], fs: [{ f: X2QD, c: 'b', w: 2.3, a: .05, b: 5.95 }], sg: [[-.5, 16, 6.5, 16, 'r', 1, 1.6], [3, 0, 3, 16, 'y', 1, 1.1], [5.828, 0, 5.828, 16, 'y', 1, 1.1]], ps: [[1, 0, '', 'n', 'b'], [5, 0, '', 'n', 'b'], [3, 16, '', 'n', 'r'], [.172, 16, '', 'n', 'r'], [5.828, 16, '', 'n', 'r']], tx: [[1, 0, '1', { dy: 16, z: 12 }], [3, 0, '3', { dx: 8, dy: 16, z: 12 }], [5, 0, '5', { dy: 16, z: 12 }], [5.828, 16, '3 + 2√2', { a: 'e', dx: -8, dy: -9, z: 12 }], [4.2, 16, 'y = k', { c: 'r', dy: 15, z: 12 }]] }),
    tilt: XPL({ x: [-2, 2], y: [-1.5, 3.2], h: 200, ax: 0, noO: 1, fs: [{ f: function (x) { return X2QA(x) + .5 * x; }, c: 'b', w: 2.3, a: -1.62, b: 1.52 }, { f: function (x) { return .5 * x; }, c: 'g', w: 1.8 }], sg: [[-.5, .75, .5, 1.25, 'r', 0, 2]], ps: [[-1, -.5, '', 'n', 'g'], [1, .5, '', 'n', 'g'], [0, 1, '', 'n', 'r']], tx: [[-1, -.5, 'α', { dy: 17, z: 13 }], [1, .5, 'β', { dx: 4, dy: 17, z: 13 }], [0, 1, '기울기가 같다', { c: 'r', dy: -12, z: 12 }], [1.9, .95, 'y = g(x)', { c: 'g', a: 'e', dy: 23, z: 11.5 }]] }),
    asym: XPL({ x: [0, 9], y: [-1.5, 3], h: 176, ax: 0, noO: 1, fs: [{ f: function (x) { return X2QA(x - 2.2); }, a: .62, b: 3.78, c: 'b', w: 2.3 }, { f: function (x) { return X2QE(x - 6.8); }, a: 5.2, b: 8.1, c: 'b', w: 2.3 }], sg: [[.8, 0, 3.6, 0, 'g', 1, 1.5], [2.2, 0, 2.2, 1, 'y', 1, 1.1], [5.3, -.046, 6.2, -.046, 'r', 1, 1.5], [7.2, 1.742, 8.1, 1.742, 'r', 1, 1.5], [6.68, -.046, 6.68, 2.5, 'y', 1, 1.1]], ps: [[1.2, 0, '', 'n', 'g'], [3.2, 0, '', 'n', 'g'], [2.2, 1, '', 'n', 'g'], [5.702, -.046, '', 'n', 'r'], [7.66, 1.742, '', 'n', 'r'], [7.037, 2.004, '', 'n', 'r']], tx: [[2.2, -.55, '두 극솟값이 같다', { c: 'g', z: 11.5 }], [2.2, -1.15, '가운데에서 극대', { c: 'g', z: 11.5 }], [6.8, -.75, '두 극솟값이 다르다', { c: 'r', z: 11.5 }], [6.8, -1.32, '가운데가 아니다', { c: 'r', z: 11.5 }]] })
  };
  var X2WF = function (x) { return .5 * (x + 2) * (x - 3) + .4 * x + 1; }, X2WL = function (x) { return .4 * x + 1; };
  var X2WPQ = function (x0, lp, lq, lh) { return XPL({ x: [-3.2, 4.2], y: [-4.4, 4.3], h: 230, ax: 0, noO: 1, fs: [{ f: X2WF, c: 'b', w: 2.3, a: -2.85, b: 3.6 }, { f: X2WL, c: 'g', w: 1.8 }], sg: [[x0, X2WL(x0), x0, X2WF(x0), 'r', 0, 2.6], [-2, -3.1, x0, -3.1, 'k', 0, 1.6], [x0, -3.1, 3, -3.1, 'k', 0, 1.6], [-2, X2WL(-2), -2, -3.25, 'y', 1, 1], [3, X2WL(3), 3, -3.25, 'y', 1, 1], [x0, X2WF(x0), x0, -3.25, 'y', 1, 1]], ps: [[-2, X2WL(-2), '', 'n', 'g'], [3, X2WL(3), '', 'n', 'g'], [x0, X2WL(x0), '', 'n', 'r'], [x0, X2WF(x0), '', 'n', 'r']], tx: [[(x0 - 2) / 2, -3.1, lp, { dy: -7, z: 13 }], [(x0 + 3) / 2, -3.1, lq, { dy: -7, z: 13 }], [x0, (X2WL(x0) + X2WF(x0)) / 2, lh, { c: 'r', a: 's', dx: 11, z: 13, b: 1 }], [-2, -3.1, 'α', { dy: 16, z: 13 }], [3, -3.1, 'β', { dy: 16, z: 13 }]] }); };
  var X2W = {
    pq18: X2WPQ(.5, '3', '3', '18'),
    d51: XPL({ x: [-.6, 5.2], y: [-.6, 6.8], h: 196, ax: 0, noO: 1, fs: [{ f: X2E, c: 'b', w: 2.3, a: -.12, b: 4.12 }], sg: [[1, 5, 4.6, 5, 'y', 1, 1.1], [3, 1, 4.6, 1, 'y', 1, 1.1], [1, .45, 1, 5, 'y', 1, 1.1], [1, .45, 3, .45, 'r', 0, 2], [4.6, 1, 4.6, 5, 'g', 0, 2.2]], ps: [[1, 5, '', 'n', 'r'], [3, 1, '', 'n', 'r']], tx: [[2, .45, 'd', { c: 'r', dy: 15, z: 13, b: 1 }], [4.6, 3, '4', { c: 'g', a: 's', dx: 7, z: 13, b: 1 }], [1, 5, '극댓값 5', { c: 'r', dy: -10, z: 12 }], [3, 1, '극솟값 1', { c: 'r', a: 's', dx: 5, dy: 15, z: 12 }]] }),
    a12: XPL({ x: [-2.4, 3.6], y: [-5.3, 5.2], h: 226, ax: 0, noO: 1, fs: [{ f: X2C, c: 'b', w: 2.3, a: -2.05, b: 2.05 }, { f: function (x) { return 2 * X2C(x); }, c: 'r', w: 2.3, a: -1.9, b: 1.9 }], sg: [[-1, -2.4, -1, 4, 'y', 1, 1.1], [1, -4, 1, 4, 'y', 1, 1.1], [2.5, -2, 2.5, 2, 'b', 0, 2.2], [3.05, -4, 3.05, 4, 'r', 0, 2.2], [1, -2, 2.5, -2, 'y', 1, 1], [-1, 2, 2.5, 2, 'y', 1, 1], [1, -4, 3.05, -4, 'y', 1, 1], [-1, 4, 3.05, 4, 'y', 1, 1]], ps: [[-1, 2, '', 'n', 'b'], [1, -2, '', 'n', 'b'], [-1, 4, '', 'n', 'r'], [1, -4, '', 'n', 'r']], tx: [[2.5, 0, '4', { c: 'b', a: 'e', dx: -5, z: 13, b: 1 }], [3.05, 0, '8', { c: 'r', a: 's', dx: 5, z: 13, b: 1 }], [-2.3, -3.7, 'a = 1 일 때 극값의 차 4', { c: 'b', a: 's', z: 11.5 }], [-2.3, -4.6, 'a = 2 일 때 극값의 차 8', { c: 'r', a: 's', z: 11.5 }]] }),
    v7: (function () { var f = function (x) { return (x - 1) * (x - 1) * (x - 4) + 7; }; return XPL({ x: [-.9, 5.1], y: [-.8, 10.6], h: 214, xt: [1, 3, 4], yt: [3, 7], fs: [{ f: f, c: 'b', w: 2.3, a: -.28, b: 4.3 }], sg: [[0, 7, 5.1, 7, 'r', 1, 1.4], [0, 3, 5.1, 3, 'r', 1, 1.4], [1, 0, 1, 7, 'y', 1, 1.1], [3, 0, 3, 3, 'y', 1, 1.1], [4, 0, 4, 7, 'y', 1, 1.1]], ps: [[1, 7, '', 'n', 'r'], [3, 3, '', 'n', 'r'], [4, 7, '', 'n', 'g'], [0, 3, '', 'n', 'g']], tx: [[1, 7, '극대', { c: 'r', dy: -9, z: 12 }], [3, 3, '극소', { c: 'r', dy: 16, z: 12 }], [4, 7, '다시 만난다', { c: 'g', a: 'e', dx: -3, dy: -9, z: 11.5 }]] }); })(),
    dp12: XPL({ x: [-3.4, 3.6], y: [-14.8, 13.4], h: 204, xt: [], yt: [], noO: 1, fill: [{ f: function () { return 0; }, g: function (x) { return 3 * x * x - 12; }, a: -2, b: 2, c: 'a' }], fs: [{ f: function (x) { return 3 * x * x - 12; }, c: 'b', w: 2.3, a: -2.85, b: 2.85 }], sg: [[-2, 2, 2, 2, 'g', 0, 2]], ps: [[-2, 0, '', 'n', 'b'], [2, 0, '', 'n', 'b'], [0, -12, '', 'n', 'r']], tx: [[1, 2, 'd', { c: 'g', dy: -6, z: 13, b: 1 }], [0, -12, '−12', { c: 'r', a: 's', dx: 13, dy: 9, z: 12.5 }], [-2, 0, 'α', { a: 'e', dx: -7, dy: 15, z: 13 }], [2, 0, 'β', { a: 's', dx: 7, dy: 15, z: 13 }], [1, -5.2, '넓이', { z: 11.5 }], [2.45, 11.4, 'y = f′(x)', { c: 'b', a: 'e', z: 12 }]] }),
    tri8: (function () { var L = function (x) { return 2 * x + 3; }, Q = function (x) { return x * x; }, lo = function (x) { return x < 1 ? 1 : 1 + 4 * (x - 1); }; return XPL({ x: [-2.3, 4.3], y: [-1.3, 10.8], h: 226, xt: [-1, 1, 3], yt: [], fill: [{ f: L, g: lo, a: -1, b: 3, c: 'a' }], fs: [{ f: Q, c: 'b', w: 2.3, a: -2.3, b: 3.25 }, { f: L, c: 'g', w: 1.8, a: -2.1, b: 3.85 }],
      sg: [[-1, 1, 1, 1, 'k', 0, 1.5], [1, 1, 3, 9, 'k', 0, 1.5], [1, 1, 1, 5, 'r', 0, 2.6], [-1, 0, -1, 1, 'y', 1, 1], [3, 0, 3, 9, 'y', 1, 1], [1, 0, 1, 1, 'y', 1, 1]],
      ps: [[-1, 1, '', 'n', 'g'], [3, 9, '', 'n', 'g'], [1, 1, '', 'n', 'r'], [1, 5, '', 'n', 'r']],
      tx: [[-1, 1, 'A', { a: 'e', dx: -9, dy: 5, z: 12.5 }], [3, 9, 'B', { a: 's', dx: 8, dy: 10, z: 12.5 }], [1, 1, 'P', { a: 's', dx: 8, dy: 14, z: 12.5 }], [1, 5, 'H', { a: 'e', dx: -6, dy: -6, z: 12.5 }]] }); })(),
    ch: (function () { var L = function (x) { return .5 * x + 3; }, C = function (x) { return L(x) + x * x * (x - 3); }; return XPL({ x: [-1.4, 4.4], y: [-1.9, 8.8], h: 214, ax: 0, noO: 1, fs: [{ f: C, c: 'b', w: 2.3, a: -.75, b: 3.32 }, { f: L, c: 'g', w: 1.8 }],
      sg: [[2, 4, 2, 0, 'r', 0, 2.6], [0, -1.2, 3, -1.2, 'k', 0, 1.6], [0, 3, 0, -1.35, 'y', 1, 1], [3, 4.5, 3, -1.35, 'y', 1, 1]],
      ps: [[0, 3, '', 'n', 'g'], [3, 4.5, '', 'n', 'g'], [2, 4, '', 'n', 'r'], [2, 0, '', 'n', 'r']],
      tx: [[0, 3, 'x = α', { a: 'e', dx: -6, dy: -8, z: 12 }], [3, 4.5, 'x = β', { a: 'e', dx: -7, dy: -9, z: 12 }], [2, 2, '4', { c: 'r', a: 's', dx: 8, dy: 4, z: 13, b: 1 }], [1.5, -1.2, 'w', { dy: -7, z: 13 }]] }); })()
  };
  /* 값을 바꿔 보는 그림(다항함수의 높이와 폭). 2027-01-02 민우: "거리가 어디에서 어디까지 거리인지, 그래프가 어디에서 무엇과 만나는지 등 구체적으로 써야지. 그리고 예시에 맞는 그림도 넣어주고."
     "변수를 자유롭게 바꿔보며 변화에 대한 걸 확실하게 이해할 수 있도록" → 그림의 수는 모두 그 자리에서 계산한다. u 는 1px 이 세로로 몇 단위인지다. */
  var X2N = function (n) { return sgn(Math.round(n * 1000) / 1000); };
  var X2ROW = function (o, a, b, y, c, lab, u, up, an) {   // x = a 에서 x = b 까지의 거리를 가로 선분으로 긋고 글을 단다(up 이면 글을 위에, an 이면 글을 왼쪽 끝에 맞춤)
    if (Math.abs(a - b) > 1e-9) o.sg.push([a, y, b, y, c, 0, 2.2], [a, y - 3 * u, a, y + 3 * u, c, 0, 1.4], [b, y - 3 * u, b, y + 3 * u, c, 0, 1.4]);
    o.tx.push([an ? Math.min(a, b) : (a + b) / 2, y, lab, { c: c, a: an ? 's' : 'm', dy: up ? -6 : 14, z: 11.5 }]);
  };
  var X2VF = function (x) { return 2 * x * x - 8 * x + 12; }, X2VG = function (x) { return 2 * x + 4; };
  var X2V = {
    par: function (v) {
      var a = v + 1, m = Math.min(4.05, Math.sqrt(29.5 / a)), o = { x: [-3.7, 4.3], y: [-3.6, 31], h: 250, ax: 0, noO: 1,
        fs: [{ f: function (x) { return a * x * x; }, c: 'b', w: 2.3, a: -Math.min(3.6, m), b: m }],
        sg: [[-3.6, 0, 4.2, 0, 'k', 1, 1.1]], ps: [[0, 0, '', 'n', 'b']], tx: [[0, 0, '꼭짓점', { a: 'e', dx: -7, dy: 15, z: 11.5 }]] };
      [1, 2, 3].forEach(function (d) { o.sg.push([d, 0, d, a * d * d, 'r', 0, 2.4]); o.ps.push([d, a * d * d, '', 'n', 'r']); o.tx.push([d, 0, String(d), { dy: 15, z: 12 }], [d, a * d * d, String(a * d * d), { c: 'r', a: 'e', dx: -6, dy: -4, z: 13, b: 1 }]); });
      return XPL(o);
    },
    cut: function (w) {
      var h = w / 2, k = 2 * h * h;
      return XPL({ x: [-3.9, 3.9], y: [-3.4, 22], h: 244, ax: 0, noO: 1,
        fs: [{ f: function (x) { return 2 * x * x; }, c: 'b', w: 2.3, a: -3.28, b: 3.28 }],
        sg: [[-3.8, k, 3.8, k, 'k', 1, 1.1], [-h, k, h, k, 'r', 0, 2.6], [0, 0, 0, k, 'g', 0, 2.4]],
        ps: [[0, 0, '', 'n', 'b'], [-h, k, '', 'n', 'r'], [h, k, '', 'n', 'r'], [0, k, '', 'n', 'g']],
        tx: [[0, 0, '꼭짓점', { dy: 16, z: 11.5 }], [-h, k, 'A', { a: 'e', dx: -7, dy: 15 }], [h, k, 'B', { a: 's', dx: 7, dy: 15 }], [0, k, 'H', { dy: -9 }],
          [-h / 2, k, String(w), { c: 'r', dy: -7, z: 13, b: 1 }], [0, k / 2, X2N(k), { c: 'g', a: 's', dx: 7, dy: 4, z: 13, b: 1 }]] });
    },
    pq: function (t) {
      var H = 286, y0 = -8.4, y1 = 24, u = (y1 - y0) / (H - 30), p = X2VF(t), q = X2VG(t), d = Math.abs(p - q), pa = Math.abs(t - 1), pb = Math.abs(t - 4);
      var o = { x: [-.8, 6.7], y: [y0, y1], h: H, xt: [1, 4], yt: [],
        fs: [{ f: X2VF, c: 'b', w: 2.3, a: -.8, b: 5.22 }, { f: X2VG, c: 'g', w: 1.8 }],
        sg: [[1, 0, 1, 6, 'y', 1, 1], [4, 0, 4, 12, 'y', 1, 1]],
        ps: [[1, 6, '', 'n', 'k'], [4, 12, '', 'n', 'k']],
        tx: [[1, 6, 'A', { a: 's', dx: 3, dy: -9 }], [4, 12, 'B', { a: 'e', dx: -7, dy: -6 }], [4.9, 22.6, 'y = f(x)', { c: 'b', a: 'e', z: 12 }], [6.6, 16.9, 'y = g(x)', { c: 'g', a: 'e', dy: -9, z: 12 }],
          [2.05, 21.6, '선분 PQ 의 길이', { z: 11.5 }], [2.05, 21.6, '2 × ' + X2N(pa) + ' × ' + X2N(pb) + ' = ' + X2N(d), { c: 'r', dy: 17, z: 13, b: 1 }]] };
      if (d > 1e-9) {
        o.sg.push([t, p, t, q, 'r', 0, 2.8], [t, 0, t, Math.min(p, q), 'y', 1, 1]);
        o.ps.push([t, p, '', 'n', 'r'], [t, q, '', 'n', 'r']);
        o.tx.push([t, p, 'P', t < 1 ? { a: 's', dx: 7, dy: -6 } : t < 2 ? { a: 'e', dx: -6, dy: 15 } : { a: 's', dx: 6, dy: 15 }], [t, q, 'Q', t >= 2 && t < 4 ? { a: 'e', dx: -7, dy: -6 } : { a: 's', dx: 6, dy: 15 }], [t, 0, X2N(t), { c: 'r', dy: 15, z: 12 }]);
      }
      X2ROW(o, 1, t, -3.3, 'g', '점 A 까지 ' + X2N(pa), u, 0, t < 1); X2ROW(o, 4, t, -6.2, 'a', '점 B 까지 ' + X2N(pb), u);
      return XPL(o);
    },
    mk: function (v) {
      var c = [{ f: function (x) { return (x - 1) * (x - 5); }, x: [-.4, 6.5], y: [-6.2, 4.6], a: .1, b: 5.9, r: [1, 5], m: 3, la: '2', lb: '2', nm: [-.3, -5.6, 's'] },
        { f: function (x) { return x * x * (x - 3); }, x: [-1.3, 4], y: [-6.2, 4.6], a: -1.12, b: 3.36, r: [0, 3], m: 2, la: '2 (두 번)', lb: '1', nm: [-1.2, 3.6, 's'] },
        { f: function (x) { return x * x * (x - 4) * (x - 4); }, x: [-1.1, 5.3], y: [-7.6, 21.5], a: -.9, b: 4.9, r: [0, 4], m: 2, la: '2 (두 번)', lb: '2 (두 번)', nm: [2, 19.3, 'm'], dn: 1 },
        { f: function (x) { return x * x * x * (x - 4); }, x: [-1.5, 5], y: [-31, 12], a: -1.28, b: 4.15, r: [0, 4], m: 3, la: '3 (세 번)', lb: '1', nm: [-1.4, -27, 's'] }][v];
      var H = 214, u = (c.y[1] - c.y[0]) / (H - 30), y = c.f(c.m), s = c.dn ? -1 : 1;
      var o = { x: c.x, y: c.y, h: H, ax: 0, noO: 1, fs: [{ f: c.f, c: 'b', w: 2.3, a: c.a, b: c.b }],
        sg: [[c.x[0], 0, c.x[1], 0, 'k', 0, 1.3, 1], [c.m, 0, c.m, y, 'r', 0, 2.8]],
        ps: [[c.r[0], 0, '', 'n', 'k'], [c.r[1], 0, '', 'n', 'k'], [c.m, y, '', 'n', 'r']],
        tx: [[c.x[1], 0, 'x', { dx: 9, dy: 4, z: 13 }], [c.r[0], 0, String(c.r[0]), { a: 's', dx: 4, dy: c.dn ? 15 : -7, z: 12 }], [c.r[1], 0, String(c.r[1]), { a: 'e', dx: -4, dy: c.dn ? 15 : -7, z: 12 }],
          [c.m, 0, String(c.m), { c: 'r', dy: c.dn ? 15 : -7, z: 12 }], [c.m, y / 2, X2N(Math.abs(y)), { c: 'r', a: 's', dx: 7, dy: 4, z: 13, b: 1 }], [c.nm[0], c.nm[1], 'y = f(x) − g(x)', { c: 'b', a: c.nm[2], z: 12 }]] };
      X2ROW(o, c.r[0], c.m, s * 25 * u, 'g', c.la, u, !c.dn); X2ROW(o, c.m, c.r[1], s * 25 * u, 'a', c.lb, u, !c.dn);
      return XPL(o);
    },
    sc: function (v) {
      var d = v + 1, e = d * d * d / 2, f = function (x) { return 2 * x * x * x - 1.5 * d * d * x; }, m = 3.3, k, H = 250, u = 37 / (H - 30);
      for (k = 0; k < 90 && f(m) > 17.4; k++) m -= .02;
      var o = { x: [-3.5, 4.4], y: [-18.5, 18.5], h: H, ax: 0, noO: 1, fs: [{ f: f, c: 'b', w: 2.3, a: -m, b: m }],
        sg: [[-d / 2, e, 3.6, e, 'y', 1, 1], [d / 2, -e, 3.6, -e, 'y', 1, 1], [3.6, -e, 3.6, e, 'g', 0, 2.6], [-d / 2, e, -d / 2, -16.8, 'y', 1, 1], [d / 2, -e, d / 2, -16.8, 'y', 1, 1]],
        ps: [[-d / 2, e, '', 'n', 'r'], [d / 2, -e, '', 'n', 'r']],
        tx: [[3.6, 0, String(d * d * d), { c: 'g', a: 's', dx: 7, dy: 4, z: 13, b: 1 }], [-d / 2, e, '극대', { c: 'r', dy: -9, z: 11.5 }], [d / 2, -e, '극소', { c: 'r', a: 's', dx: 7, dy: 13, z: 11.5 }]] };
      X2ROW(o, -d / 2, d / 2, -16.8, 'r', 'd = ' + d, u, 1);
      return XPL(o);
    },
    box: function (v) {
      var a = [1, 1, 2][v], d = [2, 4, 2][v], h = d / 2, E = a * d * d * d / 4, f = function (x) { return a * (x * x * x - 3 * h * h * x); };
      var o = { x: [-1.45 * d, 1.75 * d], y: [-1.75 * E, 1.75 * E], h: 240, xt: [], yt: [], fs: [{ f: f, c: 'b', w: 2.3, a: -1.085 * d, b: 1.085 * d }],
        sg: [[-d, E, d, E, 'r', 1, 1.5], [-d, -E, d, -E, 'r', 1, 1.5], [-d, -E, -d, E, 'y', 1, 1.1], [-h, -E, -h, E, 'y', 1, 1.1], [h, -E, h, E, 'y', 1, 1.1], [d, -E, d, E, 'y', 1, 1.1], [1.3 * d, -E, 1.3 * d, E, 'g', 0, 2.4]],
        ps: [[-h, E, '', 'n', 'r'], [h, -E, '', 'n', 'r'], [d, E, '', 'n', 'r'], [-d, -E, '', 'n', 'r'], [0, 0, '', 'n', 'g']],
        tx: [[-h, E, '극대', { c: 'r', dy: -9, z: 11.5 }], [h, -E, '극소', { c: 'r', dy: -9, z: 11.5 }], [h, E, '가로 ' + 2 * d, { c: 'r', dy: -8, z: 12 }], [1.3 * d, 0, '세로', { c: 'g', a: 's', dx: 6, dy: -3, z: 11.5 }], [1.3 * d, 0, String(2 * E), { c: 'g', a: 's', dx: 6, dy: 13, z: 13, b: 1 }]] };
      [-d, -h, h, d].forEach(function (x) { o.tx.push([x, 0, sgn(x), x === -d ? { a: 'e', dx: -4, dy: 14, z: 11.5 } : { a: 's', dx: 4, dy: 14, z: 11.5 }]); });
      [-1.5, -.5, .5, 1.5].forEach(function (k) { o.tx.push([k * h, -E, String(h), { dy: 15, z: 12 }]); });
      return XPL(o);
    },
    dp: function (v) {
      var d = [2, 4][v], h = d / 2, q = function (x) { return 3 * (x * x - h * h); }, k = 3 * h * h, H = 236, u = 28 / (H - 30), b = Math.sqrt(h * h + 10.2 / 3);
      var o = { x: [-3.4, 3.6], y: [-17, 11], h: H, ax: 0, noO: 1, fill: [{ f: function () { return 0; }, g: q, a: -h, b: h, c: 'a' }], fs: [{ f: q, c: 'b', w: 2.3, a: -b, b: b }],
        sg: [[-3.4, 0, 3.6, 0, 'k', 0, 1.3, 1], [0, 0, 0, -k, 'r', 0, 2.6]], ps: [[-h, 0, '', 'n', 'b'], [h, 0, '', 'n', 'b'], [0, -k, '', 'n', 'r']],
        tx: [[3.6, 0, 'x', { dx: 9, dy: 4, z: 13 }], [-h, 0, 'α', { a: 'e', dx: -7, dy: 15, z: 13 }], [h, 0, 'β', { a: 's', dx: 7, dy: 15, z: 13 }], [0, -k / 2, String(k), { c: 'r', a: 's', dx: 7, dy: 4, z: 13, b: 1 }],
          [0, -k, '색칠한 부분의 넓이 ' + d * d * d / 2, { dy: 17, z: 11.5 }], [0, 8.6, 'y = f′(x)', { c: 'b', z: 12 }]] };
      X2ROW(o, -h, h, 24 * u, 'g', 'd = ' + d, u, 1);
      return XPL(o);
    },
    tg: function (t) {
      var H = 282, y0 = -21, y1 = 58.5, u = (y1 - y0) / (H - 30), g = function (x) { return 2 * x + 34; }, f = function (x) { return x * x * (x - 6) + g(x); }, d = t * t * (6 - t);
      var o = { x: [-1.3, 7.5], y: [y0, y1], h: H, ax: 0, noO: 1, xt: [0, 6], yt: [], fs: [{ f: f, c: 'b', w: 2.3, a: -.95, b: 6.27 }, { f: g, c: 'g', w: 1.8 }],
        sg: [[-1.3, 0, 7.5, 0, 'k', 0, 1.3, 1], [0, 0, 0, 34, 'y', 1, 1], [6, 0, 6, 46, 'y', 1, 1]], ps: [[0, 34, '', 'n', 'k'], [6, 46, '', 'n', 'k']],
        tx: [[7.5, 0, 'x', { dx: 9, dy: 4, z: 13 }], [0, 34, '접점', { a: 'e', dx: -6, dy: -7, z: 11.5 }], [6, 46, '교점', { a: 's', dx: 7, dy: 14, z: 11.5 }], [-1.25, 19, 'y = f(x)', { c: 'b', a: 's', z: 12 }], [5.75, 49, 'y = g(x)', { c: 'g', a: 'e', z: 12 }],
          [1.95, 54, 'x = ' + t + ' 에서 세로 거리', { z: 11.5 }], [1.95, 54, t + ' × ' + t + ' × ' + (6 - t) + ' = ' + d, { c: 'r', dy: 17, z: 13, b: 1 }]] };
      if (d > 0) {
        o.sg.push([t, f(t), t, g(t), 'r', 0, 2.8], [t, 0, t, f(t), 'y', 1, 1]);
        o.ps.push([t, f(t), '', 'n', 'r'], [t, g(t), '', 'n', 'r']);
        o.tx.push([t, 0, String(t), { c: 'r', dy: 15, z: 12 }]);
      }
      X2ROW(o, 0, t, -8.4, 'g', '접점까지 ' + t + ' (두 번)', u); X2ROW(o, t, 6, -15.4, 'a', '교점까지 ' + (6 - t), u);
      return XPL(o);
    },
    tri: function (t) {
      var H = 262, y0 = -8, y1 = 24.5, u = (y1 - y0) / (H - 30), Q = function (x) { return x * x + 4; }, L = function (x) { return 2 * x + 12; }, p = Q(t), hh = L(t);
      var lo = function (x) { return x < t ? 8 + (p - 8) * (x + 2) / (t + 2) : p + (20 - p) * (x - t) / (4 - t); };
      var o = { x: [-3.6, 5.6], y: [y0, y1], h: H, ax: 0, noO: 1, xt: [-2, 4], yt: [], fill: [{ f: L, g: lo, a: -2, b: 4, c: 'a' }],
        fs: [{ f: Q, c: 'b', w: 2.3, a: -3.6, b: 4.5 }, { f: L, c: 'g', w: 1.8, a: -3.4, b: 5.6 }],
        sg: [[-3.6, 0, 5.6, 0, 'k', 0, 1.3, 1], [-2, 8, t, p, 'k', 0, 1.5], [t, p, 4, 20, 'k', 0, 1.5], [t, p, t, hh, 'r', 0, 2.8], [-2, 0, -2, 8, 'y', 1, 1], [4, 0, 4, 20, 'y', 1, 1], [t, 0, t, p, 'y', 1, 1]],
        ps: [[-2, 8, '', 'n', 'g'], [4, 20, '', 'n', 'g'], [t, p, '', 'n', 'r'], [t, hh, '', 'n', 'r']],
        tx: [[5.6, 0, 'x', { dx: 9, dy: 4, z: 13 }], [-2, 8, 'A', { a: 'e', dx: -6, dy: 17 }], [4, 20, 'B', { a: 's', dx: 8, dy: 13 }], [t, p, 'P', t < 1 ? { a: 'e', dx: -7, dy: 14 } : { a: 's', dx: 7, dy: 14 }], [t, hh, 'H', { a: 'e', dx: -6, dy: -6 }],
          [t, 0, X2N(t), { c: 'r', dy: 15, z: 12 }], [-1.5, 22, '선분 PH 의 길이', { z: 11.5 }], [-1.5, 22, '1 × ' + X2N(t + 2) + ' × ' + X2N(4 - t) + ' = ' + X2N(hh - p), { c: 'r', dy: 17, z: 13, b: 1 }]] };
      X2ROW(o, -2, t, -3.6, 'k', 'p = ' + X2N(t + 2), u); X2ROW(o, t, 4, -3.6, 'k', 'q = ' + X2N(4 - t), u);
      return XPL(o);
    }
  };
  // ── 값을 바꿔 보는 그림 둘째 묶음(2027-01-02): fac·split·ratio·quart·absd ──
  var X2RNG = function (f, c, lo, hi, y0, y1) {   // c 에서 양쪽으로 넓혀 가며 y0 ≤ f ≤ y1 인 구간을 찾는다
    var a = c, b = c, s = (hi - lo) / 800, ok = function (x) { var y = f(x); return y >= y0 && y <= y1; };
    while (a - s >= lo && ok(a - s)) a -= s;
    while (b + s <= hi && ok(b + s)) b += s;
    return [a, b];
  };
  var X2J = function (n, a, b) { var d = String(Math.abs(Math.round(n * 1000) / 1000)); d = +d.charAt(d.length - 1); return X2N(n) + ' ' + ([0, 1, 3, 6, 7, 8].indexOf(d) >= 0 ? a : b); };   // 수 뒤의 조사를 읽는 소리에 맞춘다
  var X2U = {
    again: function (t) {   // y = x³ − 3x² 위의 x = t 인 점에서 그은 접선이 다시 만나는 점 s = 3 − 2t
      var s = 3 - 2 * t, ft = X2B(t), fs = X2B(s), m = 3 * t * t - 6 * t, L = function (x) { return ft + m * (x - t); }, lo = Math.min(s, t), hi = Math.max(s, t);
      var la = t === 1 ? .2 : t === 1.5 ? -.15 : lo - .4, lb = t === 1 ? 1.8 : hi + .4;
      var o = { x: [-2.2, 3.8], y: [-7.4, 3.4], h: 236,
        fs: [{ f: X2B, c: 'b', w: 2.3, a: -1.25, b: 3.32 }, { f: L, c: 'g', w: 2, a: la, b: lb }],
        sg: [], ps: [[t, ft, '', 'n', 'r']],
        tx: [[.25, -6, 't = ' + X2N(t) + ' (접점)', { c: 'r', a: 's', z: 11.5 }], [.25, -6, 's = ' + X2N(s) + (s === t ? ' (접점과 겹친다)' : ' (다시 만나는 점)'), { c: 'g', a: 's', dy: 16, z: 11.5 }],
          [3.3, 2.6, 'y = x^3 − 3x^2', { c: 'b', a: 'e', dx: -8, z: 11.5 }]] };
      if (ft < -1e-9) { o.sg.push([t, 0, t, ft, 'y', 1, 1]); o.tx.push([t, 0, X2N(t), { c: 'r', dy: -7, z: 12 }]); }
      o.tx.push([t, ft, '접점', t === 2 ? { c: 'r', dy: 17 } : { c: 'r', a: 's', dx: 9, dy: -3 }]);
      if (s !== t) {
        o.ps.push([s, fs, '', 'n', 'g']);
        if (fs < -1e-9) { o.sg.push([s, 0, s, fs, 'y', 1, 1]); o.tx.push([s, 0, X2N(s), { c: 'g', dy: -7, z: 12 }]); }
        else if (s === 3) o.tx.push([3, 0, '3', { c: 'g', dx: 9, dy: 15, z: 12 }]);
        o.tx.push([s, fs, '다시 만나는 점', t === 0 ? { c: 'g', a: 'e', dx: -8, dy: -8 } : t === .5 ? { c: 'g', a: 'e', dx: -9, dy: 14, z: 10.5 } : t === 1.5 ? { c: 'g', a: 'e', dx: -6, dy: -8 } : { c: 'g', a: 's', dx: 6, dy: 16 }]);
      }
      return XPL(o);
    },
    fct: function (v) {   // (x − 1) 을 갖지 않는다 / 1개 / 2개(극대) / 2개(극소)
      var g = [function (x) { return x * (x - 3); }, function (x) { return (x - 1) * (x - 3); }, function (x) { return (x - 1) * (x - 1) * (x - 3); }, function (x) { return x * (x - 1) * (x - 1); }][v];
      var ab = [[-.9, 4.05], [-.3, 4.1], [-.17, 3.62], [-.9, 2.36]][v];
      var nm = ['g(x) = x(x − 3)', 'g(x) = (x − 1)(x − 3)', 'g(x) = (x − 1)^2(x − 3)', 'g(x) = x(x − 1)^2'][v];
      var nt = ['g(1) = −2', 'x = 1 에서 x축을 지나간다', 'x = 1 에서 극댓값 0', 'x = 1 에서 극솟값 0'][v];
      var o = { x: [-.9, 4.1], y: [-4.6, 4.6], h: 196, xt: [], yt: [], fs: [{ f: g, c: 'b', w: 2.3, a: ab[0], b: ab[1] }],
        sg: [], ps: [[1, g(1), '', 'n', 'r']],
        tx: [[[1.6, 1.6, 1.6, 1.05][v], 3.9, nm, { c: 'b', z: 12 }], [1.9, -4.1, nt, { c: 'r', z: 12 }],
          [1, 0, '1', [{ dy: -7, z: 12 }, { dx: 9, dy: -7, z: 12 }, { dy: -8, z: 12 }, { dy: 16, z: 12 }][v]]] };
      if (!v) o.sg.push([1, 0, 1, -2, 'y', 1, 1]);
      return XPL(o);
    },
    r21: function (v) {   // f(x) − f(0) = a·x²(x − γ): γ = 3, 6, −3 → β = 2, 4, −2
      var G = [3, 6, -3][v], sx = G > 0 ? 1 : -1, w = Math.abs(G), A = 13.5 / (w * w * w), B = 2 * G / 3, f = function (x) { return A * x * x * (x - G); };
      var x0 = sx > 0 ? -.53 * w : -1.53 * w, x1 = sx > 0 ? 1.53 * w : .53 * w, y0 = sx > 0 ? -3.9 : -2.6, y1 = sx > 0 ? 2.6 : 3.9, H = 200, u = (y1 - y0) / (H - 30);
      var r = X2RNG(f, G / 2, x0, x1, sx > 0 ? y0 + 1.2 : y0 + .5, sx > 0 ? y1 - .3 : y1 - 1.2), ry = -3 * sx, fl = function (a) { return sx > 0 ? a : a === 's' ? 'e' : a === 'e' ? 's' : a; };
      var o = { x: [x0, x1], y: [y0, y1], h: H, ax: 0, noO: 1, fs: [{ f: f, c: 'b', w: 2.3, a: r[0], b: r[1] }],
        sg: [[x0, 0, x1, 0, 'r', 1, 1.4], [0, 0, 0, ry, 'y', 1, 1], [B, 0, B, ry, 'y', 1, 1], [G, 0, G, ry, 'y', 1, 1]],
        ps: [[0, 0, '', 'n', 'r'], [G, 0, '', 'n', 'r'], [B, f(B), '', 'n', 'b']],
        tx: [[0, 0, 'α = 0', { dy: sx > 0 ? -9 : 16, z: 12.5 }], [G, 0, 'γ = ' + X2N(G), { a: fl('e'), dx: -3 * sx, dy: sx > 0 ? -8 : 16, z: 12.5 }],
          [B, f(B), 'β = ' + X2N(B), { c: 'b', a: fl('e'), dx: -6 * sx, dy: sx > 0 ? 14 : -6, z: 12.5 }],
          [sx > 0 ? x1 : x0, 0, 'y = f(α)', { c: 'r', a: sx > 0 ? 'e' : 's', dy: sx > 0 ? 15 : -7, z: 11.5 }]] };
      X2ROW(o, 0, B, ry, 'g', X2N(Math.abs(B)), u, sx < 0);
      X2ROW(o, B, G, ry, 'a', X2N(Math.abs(G - B)), u, sx < 0);
      return XPL(o);
    },
    sym: function (h) {   // f(x) = x³ − 6x² + 9x + 1 : f(2 − h) + f(2 + h) = 6
      var a = 2 - h, b = 2 + h, fa = X2E(a), fb = X2E(b), xt = [a, 2, b].filter(function (x) { return Math.abs(x) > 1e-9; });
      var o = { x: [-.5, 4.5], y: [-.6, 6.8], h: 200, noO: 1, xt: xt, yt: [3], fill: [{ f: X2E, a: 0, b: 4, c: 'a' }], fs: [{ f: X2E, c: 'b', w: 2.3, a: -.12, b: 4.16 }],
        sg: [[0, 3, 4, 3, 'r', 1, 1.4], [a, 0, a, Math.min(3, fa), 'y', 1, 1], [b, 0, b, Math.min(3, fb), 'y', 1, 1], [a, 3, a, fa, 'r', 0, 2.6], [b, 3, b, fb, 'r', 0, 2.6]],
        ps: [[2, 3, '', 'n', 'k'], [a, fa, '', 'n', 'r'], [b, fb, '', 'n', 'r']],
        tx: [[0, 0, 'O', { dx: 9, dy: 14, z: 12 }], [2, 6.15, 'f(' + X2N(a) + ') + f(' + X2N(b) + ') = ' + X2N(fa) + ' + ' + X2N(fb) + ' = 6', { c: 'r', z: 11.5, b: 1 }],
          [a, (3 + fa) / 2, (fa > 3 ? '+' : '−') + X2N(Math.abs(fa - 3)), h === .5 || h === 2 ? { c: 'r', a: 'e', dx: -6, dy: 4, z: 12, b: 1 } : { c: 'r', a: 's', dx: 6, dy: 4, z: 12, b: 1 }],
          [b, (3 + fb) / 2, (fb > 3 ? '+' : '−') + X2N(Math.abs(fb - 3)), h === 1.5 ? { c: 'r', a: 'e', dx: -6, dy: 4, z: 12, b: 1 } : { c: 'r', a: 's', dx: 6, dy: 4, z: 12, b: 1 }]] };
      return XPL(o);
    },
    w2: function (v) {   // 두 점에서 접하는 사차함수: α = 3 − d, β = 3 + d, 다시 만나는 점 3 ± √2 d
      var d = v + 1, A = 1.6 / Math.pow(d, 4), al = 3 - d, be = 3 + d, q = Math.SQRT2 * d, f = function (x) { return A * (x - al) * (x - al) * (x - be) * (x - be); };
      var x0 = 3 - 2.2 * d, x1 = 3 + 2.2 * d, y0 = -2.25, y1 = 2.9, H = 204, u = (y1 - y0) / (H - 30), r = X2RNG(f, 3, x0, x1, -1, 2.75), rs = ['√2', '2√2', '3√2'][v];
      var o = { x: [x0, x1], y: [y0, y1], h: H, ax: 0, noO: 1, fs: [{ f: f, c: 'b', w: 2.3, a: r[0], b: r[1] }],
        sg: [[x0, 0, x1, 0, 'k', 0, 1.1], [3 - 1.55 * d, 1.6, 3 + 1.55 * d, 1.6, 'r', 1, 1.5], [3, -1.75, 3, 1.6, 'y', 1, 1], [be, -.95, be, 0, 'y', 1, 1], [3 + q, -1.75, 3 + q, 1.6, 'y', 1, 1]],
        ps: [[al, 0, '', 'n', 'b'], [be, 0, '', 'n', 'b'], [3, 1.6, '', 'n', 'r'], [3 - q, 1.6, '', 'n', 'r'], [3 + q, 1.6, '', 'n', 'r']],
        tx: [[al, 0, 'α = ' + al, { dy: 16, z: 12.5 }], [be, 0, 'β = ' + be, { a: 'e', dx: -4, dy: 16, z: 12.5 }], [3, 1.6, 'm = 3', { dy: -8, z: 12.5 }],
          [3 + q, 1.6, '3 + ' + rs, { c: 'r', a: 'e', dx: -6, dy: -8, z: 12 }], [3 - q, 1.6, '3 − ' + rs, { c: 'r', a: 's', dx: 6, dy: -8, z: 12 }], [x0 + .04 * d, 0, 'y = k', { a: 's', dy: -7, z: 11.5 }]] };
      X2ROW(o, 3, be, -.95, 'g', 'd = ' + d, u);
      X2ROW(o, 3, 3 + q, -1.75, 'r', rs, u);
      return XPL(o);
    },
    t31: function (v) {   // f(x) = x³(x − β): β = 4, 8, −4 → 극소 3β/4, 변곡점 0 과 β/2
      var B = [4, 8, -4][v], sx = B > 0 ? 1 : -1, w = Math.abs(B), A = 512 / (27 * Math.pow(w, 4)), f = function (x) { return A * x * x * x * (x - B); };
      var x0 = sx > 0 ? -.42 * w : -1.3 * w, x1 = sx > 0 ? 1.3 * w : .42 * w, y0 = -3.9, y1 = 2.6, H = 204, u = (y1 - y0) / (H - 30), r = X2RNG(f, B / 2, x0, x1, -3, y1 - .3);
      var fl = function (a) { return sx > 0 ? a : a === 's' ? 'e' : 's'; }, I = B / 2, E = 3 * B / 4;
      var o = { x: [x0, x1], y: [y0, y1], h: H, ax: 0, noO: 1, fs: [{ f: f, c: 'b', w: 2.3, a: r[0], b: r[1] }],
        sg: [[x0, 0, x1, 0, 'k', 0, 1.1], [0, 0, 0, -3, 'y', 1, 1], [I, 0, I, -3, 'y', 1, 1], [E, 0, E, -3, 'y', 1, 1], [B, 0, B, -3, 'y', 1, 1]],
        ps: [[0, 0, '', 'n', 'g'], [B, 0, '', 'n', 'k'], [I, f(I), '', 'n', 'g'], [E, f(E), '', 'n', 'r']],
        tx: [[0, 0, '0', { a: fl('s'), dx: 5 * sx, dy: -8, z: 12.5 }], [B, 0, X2N(B), { a: fl('e'), dx: -5 * sx, dy: -8, z: 12.5 }],
          [I, 0, X2N(I), { c: 'g', dy: -8, z: 12.5 }], [E, 0, X2N(E), { c: 'r', dy: -8, z: 12.5 }],
          [I, f(I), '변곡점', { c: 'g', a: fl('e'), dx: -6 * sx, dy: 15, z: 11.5 }], [E, f(E), '극소', { c: 'r', a: fl('s'), dx: 6 * sx, dy: 14, z: 11.5 }],
          [sx > 0 ? x1 : x0, 0, 'x축', { a: sx > 0 ? 'e' : 's', dy: 15, z: 11.5 }]] };
      X2ROW(o, 0, I, -3, 'g', X2N(w / 2), u);
      X2ROW(o, I, E, -3, 'a', X2N(w / 4), u);
      X2ROW(o, E, B, -3, 'r', X2N(w / 4), u);
      return XPL(o);
    },
    kabs: function (k) {   // y = |x³ − 3x² + k| 가 꺾이는 곳
      var f = function (x) { return X2B(x) + k; }, g = function (x) { return Math.abs(f(x)); }, r = X2RNG(g, 1, -1.5, 3.7, -1, 5.6), rt = XROOT(f, -1.5, 3.7), n = rt.length;
      var o = { x: [-1.5, 3.7], y: [-2.2, 7], h: 230, xt: [], yt: [], fs: [{ f: f, c: 'y', d: 1, w: 1.4, a: r[0], b: r[1] }, { f: g, c: 'b', w: 2.3, a: r[0], b: r[1] }],
        ps: rt.map(function (x) { return [x, 0, '', 'n', 'r']; }),
        tx: [[1, 6.35, 'k = ' + X2N(k), { z: 12.5 }], [1, 6.35, '꺾이는 곳 ' + n + '개', { c: 'r', dy: 17, z: 12.5, b: 1 }]] };
      if (k === 0) { o.ps.push([0, 0, '', 'n', 'g', 1]); o.tx.push([-.62, .45, '접한다', { c: 'g', a: 'e', z: 11.5 }]); }
      if (k === 4) { o.ps.push([2, 0, '', 'n', 'g', 1]); o.tx.push([2, 0, '접한다', { c: 'g', dy: 16, z: 11.5 }]); }
      return XPL(o);
    },
    tcnt: function (t) {   // f(x) = 2x³ − 3x² 과 직선 y = t : 지나가는 점의 개수 g(t)
      var f = function (x) { return 2 * x * x * x - 3 * x * x; }, rt = XROOT(function (x) { return f(x) - t; }, -1.1, 2.1).filter(function (x) { return !(t === 0 && Math.abs(x) < 1e-3) && !(t === -1 && Math.abs(x - 1) < 1e-3); });
      var o = { x: [-1.1, 2.1], y: [-2.2, 1.75], h: 200, xt: [], yt: [], fs: [{ f: f, c: 'b', w: 2.3, a: -.68, b: 1.79 }],
        sg: [[-1.1, t, 2.1, t, 'r', 0, 1.6]], ps: rt.map(function (x) { return [x, t, '', 'n', 'r']; }),
        tx: [[-1.05, 1.3, 'g(' + X2N(t) + ') = ' + rt.length, { c: 'r', a: 's', z: 13, b: 1 }], t === -1.5 ? [2.05, t, 'y = −1.5', { c: 'r', a: 'e', dy: 15, z: 11.5 }] : [-1.05, t, 'y = ' + X2N(t), { c: 'r', a: 's', dy: t === 0 ? 15 : -6, z: 11.5 }]] };
      if (t === 0) { o.ps.push([0, 0, '', 'n', 'g', 1]); o.tx.push([0, 0, '접한다', { c: 'g', a: 'e', dx: -8, dy: -8, z: 11.5 }]); }
      if (t === -1) { o.ps.push([1, -1, '', 'n', 'g', 1]); o.tx.push([1, -1, '접한다', { c: 'g', dy: 16, z: 11.5 }]); }
      return XPL(o);
    },
    ext5: function (k) {   // f(x) = x³ − 3x + k : |f(x)| 가 극값을 갖는 곳
      var f = function (x) { return x * x * x - 3 * x + k; }, g = function (x) { return Math.abs(f(x)); }, r = X2RNG(g, 0, -2.7, 2.7, -1, 5.7), rt = XROOT(f, -2.7, 2.7).filter(function (x) { return Math.abs(Math.abs(x) - 1) > 1e-3; });
      var ps = rt.map(function (x) { return [x, 0, '', 'n', 'r']; }).concat([[-1, g(-1), '', 'n', 'r'], [1, g(1), '', 'n', 'r']]);
      return XPL({ x: [-2.7, 2.7], y: [-2.9, 7.3], h: 236, xt: [-1, 1], yt: [], fs: [{ f: f, c: 'y', d: 1, w: 1.3, a: r[0], b: r[1] }, { f: g, c: 'b', w: 2.3, a: r[0], b: r[1] }], ps: ps,
        tx: [[-.15, 6.6, 'k = ' + X2N(k), { a: 'e', z: 12.5 }], [.15, 6.6, '극값을 갖는 곳 ' + ps.length + '개', { c: 'r', a: 's', z: 11.5, b: 1 }]] });
    }
  };
  var X2U2 = {
    glue: function (v) {   // x < 1: x², x ≥ 1: 0 매끄럽게 −x² + 4x − 2, 1 꺾임 −x² + 2x, 2 끊김 −x² + 2x + 1
      var R = [X2GB, X2GC, function (x) { return -x * x + 2 * x + 1; }][v];
      var o = { x: [-1.4, 3.9], y: [-1.9, 3.5], h: 196, xt: [1], yt: v === 2 ? [1, 2] : [1], fs: [{ f: X2GA, a: -.95, b: 1, c: 'b', w: 2.3 }, { f: R, a: 1, b: 3.6, c: 'g', w: 2.3 }],
        sg: [], ps: [], tx: [[-.82, 1.5, '왼쪽 식', { c: 'b', z: 11.5 }], [2.95, 2.75, '오른쪽 식', { c: 'g', z: 11.5 }]] };
      if (v === 0) { o.sg.push([.6, .2, 1.6, 2.2, 'r', 1, 1.3]); o.ps.push([1, 1, '', 'n', 'r']); o.tx.push([1.6, 2.2, '기울기 2', { c: 'r', a: 'e', dx: -11, dy: 2, z: 11 }]); }
      if (v === 1) { o.sg.push([.55, .1, 1.5, 2, 'b', 1, 1.3], [.45, 1, 2.1, 1, 'g', 1, 1.3]); o.ps.push([1, 1, '', 'n', 'r']); o.tx.push([1.5, 2, '기울기 2', { c: 'b', a: 'e', dx: -11, dy: 2, z: 11 }], [2.1, 1, '기울기 0', { c: 'g', a: 's', dx: 5, dy: 4, z: 11 }]); }
      if (v === 2) { o.sg.push([1, 0, 1, 2, 'y', 1, 1.1], [0, 1, 1, 1, 'y', 1, 1.1], [0, 2, 1, 2, 'y', 1, 1.1]); o.ps.push([1, 1, '', 'n', 'b', 1], [1, 2, '', 'n', 'g']); }
      return XPL(o);
    },
    ext: function (x) {   // f(x) = x²/2 (0 ≤ x ≤ 2), f(x + 2) = f(x) + 2. x 에서 첫 토막까지 2 씩 되돌아간다
      var h0 = function (t) { var k = Math.min(2, Math.floor(t / 2)), u = t - 2 * k; return u * u / 2 + 2 * k; }, F = function (t) { var n = 0; while (t > 2) { t -= 2; n++; } return t * t / 2 + 2 * n; };
      var sg = [], ps = [], tx = [], t = x, y;
      while (t > 2) { y = F(t); sg.push([t, y, t - 2, y, 'r', 1, 1.2], [t - 2, y, t - 2, y - 2, 'r', 1, 1.2, 1]); tx.push([t - 1, y, '2', { c: 'r', dy: -5, z: 12 }], [t - 2, y - 1, '2', { c: 'r', a: 'e', dx: -6, dy: 4, z: 12 }]); ps.push([t, y, '', 'n', 'r']); tx.push([t, y, 'f(' + t + ')', { c: 'r', a: 's', dx: 7, dy: 13, z: 12 }]); t -= 2; }
      ps.push([t, F(t), '', 'n', 'r']); tx.push([t, F(t), 'f(' + t + ')', { c: 'r', a: 'e', dx: -6, dy: -6, z: 12 }]);
      return XPL({ x: [-.8, 7.2], y: [-.8, 7.2], h: 214, eq: 1, xt: [1, 2, 3, 4, 5, 6], yt: [2, 4, 6], fs: [{ f: h0, a: 0, b: 5.999, c: 'b', w: 2.3 }], sg: sg, ps: ps, tx: tx });
    },
    incr: function (a) {   // y = f′(x) = 3x² − 6x + a 와 구간 2 ≤ x ≤ 4
      var p = function (x) { return 3 * x * x - 6 * x + a; }, ok = a >= 0, r = 1 + Math.sqrt(1 - a / 3), c = ok ? 'b' : 'r';
      var sg = [[2, 0, 4, 0, 'b', 0, 4]];
      if (!ok) sg.push([2, 0, r, 0, 'r', 0, 4], [2, 0, 2, a, 'r', 1, 1.1]);
      if (a > 0) sg.push([2, 0, 2, a, 'b', 1, 1.1]);
      if (a < 3) sg.push([1, a - 3, 1, 0, 'y', 1, 1.1]);
      return XPL({ x: [-.9, 4.8], y: [-7.6, 15.2], h: 220, noO: ok ? 0 : 1, xt: a === 3 ? [1, 2, 4] : ok ? [2, 4] : [4], yt: [], fs: [{ f: p, c: 'k', w: 2.2 }], sg: sg, ps: [[2, a, '', 'n', c]],
        tx: (a === 3 ? [] : [[1, 0, '1', { dy: -7, z: 11 }]]).concat(ok ? [] : [[2, 0, '2', { a: 'e', dx: -5, dy: -7, z: 11 }]], [[.28, 13, 'a = ' + X2N(a), { a: 's', z: 12, b: 1 }], [.28, 10.7, 'f' + PR + '(2) = ' + X2N(a), { c: c, a: 's', z: 12 }], [.28, 8.4, ok ? '구간에서 증가한다' : '증가하지 않는다', { c: c, a: 's', z: 11.5 }]]) });
    },
    push: function (i) {   // y = x³ (x ≥ 0) 과 직선 y = 3(x − k), k = i/3. 직선의 y절편은 −i
      var c = -i, L = function (x) { return 3 * x + c; }, d = function (x) { return x * x * x - 3 * x - c; }, ok = i >= 2, col = ok ? 'g' : 'r';
      var bis = function (lo, hi) { var n, m; for (n = 0; n < 40; n++) { m = (lo + hi) / 2; if ((d(lo) > 0) === (d(m) > 0)) lo = m; else hi = m; } return (lo + hi) / 2; };
      var fs = [{ f: X2UC, a: 0, b: 2.1, c: 'b', w: 2.3 }, { f: L, c: col, w: 1.8 }], ps = [[i / 3, 0, '', 'n', col]], x1, x2;
      var tx = [[2.55, -2.3, 'y = 3(x − k)', { c: col, a: 'e', z: 12 }], [2.55, -3.7, i === 2 ? '곡선에 접한다' : ok ? '곡선 아래에 있다' : '곡선 위로 올라온다', { c: col, a: 'e', z: 11.5 }], [i / 3, 0, '(k, 0)', { c: col, a: 's', dx: 7, dy: 14, z: 11.5 }], [1.75, 6.6, 'y = f(x)', { c: 'b', a: 'e', dx: -9, z: 12 }]];
      if (!ok) { x1 = i === 0 ? 0 : bis(0, 1); x2 = bis(1, 2.5); fs.push({ f: L, a: x1, b: x2, c: 'r', w: 3.6 }); ps.push([x1, L(x1), '', 'n', 'r'], [x2, L(x2), '', 'n', 'r']); }
      if (i === 2) { ps.push([1, 1, '', 'n', 'g']); tx.push([1, 1, '접점 (1, 1)', { c: 'g', a: 'e', dx: -9, dy: -8, z: 11.5 }]); }
      return XPL({ x: [-.7, 2.6], y: [-4.7, 7.6], h: 226, xt: [], yt: [], fs: fs, ps: ps, tx: tx });
    },
    comp: function (v) {   // f(x) = x² − c, 직선 y = √c, y = −√c. c = 0.25, 1, 4
      var c = [.25, 1, 4][v], r = Math.sqrt(c), p = function (x) { return x * x - c; }, x1 = Math.sqrt(c + r), n2 = [0, 1, 2][v];
      var ps = [[-x1, r, '', 'n', 'r'], [x1, r, '', 'n', 'r']];
      if (v === 1) ps.push([0, -1, '', 'n', 'g']);
      if (v === 2) ps.push([-Math.SQRT2, -2, '', 'n', 'g'], [Math.SQRT2, -2, '', 'n', 'g']);
      return XPL({ x: [-3.2, 4.8], y: [-4.7, 3.6], h: 226, noO: v === 0 ? 1 : 0, xt: [], yt: [], fs: [{ f: p, a: -2.62, b: 2.62, c: 'k', w: 2.2 }], sg: [[-3, r, 4.7, r, 'r', 0, 1.5], [-3, -r, 4.7, -r, 'g', 0, 1.5]], ps: ps,
        tx: [[2.85, r, 'y = ' + X2N(r) + ' · 2개', { c: 'r', a: 's', dy: -6, z: 11 }], [2.85, -r, 'y = ' + X2N(-r) + ' · ' + n2 + '개', { c: 'g', a: 's', dy: 15, z: 11 }], [-3.1, -4.15, '꼭짓점 (0, ' + X2N(-c) + ')', { a: 's', z: 11 }]] });
    }
  };
  var X2U3 = {
    a6: function (b) {   // 포물선 y = x² 과 두 점 A(−1, 1), B(b, b²) 를 지나는 직선. 넓이 (b + 1)³/6
      var H = 226, y0 = -2.7, y1 = 9.8, u = (y1 - y0) / (H - 30), P = function (x) { return x * x; }, L = function (x) { return (b - 1) * x + b; };
      var o = { x: [-3.5, 3.7], y: [y0, y1], h: H, xt: b ? [-1, b] : [-1], yt: [], fill: [{ f: L, g: P, a: -1, b: b, c: 'a' }], fs: [{ f: P, c: 'b', w: 2.2 }, { f: L, c: 'r', w: 1.8 }], sg: [], ps: [[-1, 1, '', 'n', 'r'], [b, b * b, '', 'n', 'r']],
        tx: [b < 2 ? [-1, 1, 'A', { c: 'r', a: 'e', dx: -14, dy: 13, z: 12.5 }] : [-1, 1, 'A', { c: 'r', a: 'e', dx: -19, dy: 4, z: 12.5 }], [b, b * b, 'B', { c: 'r', a: 's', dx: 8, dy: b ? 13 : -6, z: 12.5 }], [-1, -1.55, 'x좌표의 차 ' + (b + 1), { c: 'g', a: 'e', dx: -9, dy: 4, z: 11.5 }]] };
      o.sg.push([-1, -1.55, b, -1.55, 'g', 0, 2.2], [-1, -1.55 - 3 * u, -1, -1.55 + 3 * u, 'g', 0, 1.4], [b, -1.55 - 3 * u, b, -1.55 + 3 * u, 'g', 0, 1.4]);
      return XPL(o);
    },
    ab: function (i) {   // g(t) = ∫₀² |x² − t| dx. t = (i/2)². 붉은 부분: 직선이 위, 파란 부분: 곡선이 위
      var s = i / 2, t = s * s, q = function (x) { return x * x; }, L = function () { return t; };
      var o = { x: [-.5, 2.9], y: [-.7, 4.8], h: 214, xt: s > 0 && s < 2 ? [s, 2] : [2], yt: t > 0 ? [t] : [], fill: [], fs: [{ f: q, a: 0, b: 2.12, c: 'k', w: 2.3 }], sg: [[2, 0, 2, 4, 'y', 1, 1.2]], ps: [], tx: [] };
      if (t > 0) { o.sg.push([0, t, 2.5, t, 'g', 0, 1.6]); o.tx.push([2.55, t, 'y = t', { c: 'g', a: 's', dy: 4, z: 12 }]); }
      if (s > 0) o.fill.push({ f: L, g: q, a: 0, b: s, c: 'r' });
      if (s < 2) o.fill.push({ f: q, g: L, a: s, b: 2, c: 'b' });
      if (s > 0 && s < 2) { o.sg.push([s, 0, s, t, 'y', 1, 1.2]); o.ps.push([s, t, '', 'n', 'k']); }
      return XPL(o);
    }
  };
  var X2U4 = {
    vd: function (t) {   // 두 점 P(속도 4), Q(속도 2t). 시각 t 까지 벌어진 넓이(붉은 부분)와 좁혀진 넓이(파란 부분)
      var c4 = function () { return 4; }, l2 = function (x) { return 2 * x; }, m = Math.min(t, 2), A = 4 * m - m * m, B = t > 2 ? (t - 2) * (t - 2) : 0;
      var o = { x: [-.5, 5.9], y: [-1.3, 11.2], h: 214, xl: 't', yl: 'v', xt: t === 2 ? [2] : [2, t], yt: [4], fill: [{ f: c4, g: l2, a: 0, b: m, c: 'r' }], fs: [{ f: c4, a: 0, b: 5.3, c: 'b', w: 2.1 }, { f: l2, a: 0, b: 5.2, c: 'g', w: 2.1 }],
        sg: [[t, 0, t, Math.max(4, 2 * t), 'k', 1, 1.2]], ps: [], tx: [[5.3, 4, 'P', { c: 'b', a: 's', dx: 6, dy: 4, z: 13 }], [5.2, 10.4, 'Q', { c: 'g', a: 's', dx: 6, dy: 4, z: 13 }], [t === 1 ? .42 : .62, t === 1 ? 2.5 : 2.67, String(A), { c: 'r', dy: 4, z: 13, b: 1 }]] };
      if (t > 2) { o.fill.push({ f: l2, g: c4, a: 2, b: t, c: 'b' }); o.tx.push([2 + (t - 2) * .68, 4 + (t - 2) * .62, String(B), { c: 'b', dy: 4, z: 13, b: 1 }]); }
      return XPL(o);
    },
    qm: function (b) {   // y = x² 위의 두 점 A(−1, 1), B(b, b²) 를 이은 선분과 가운데 x = m 인 점 M 에서의 접선
      var m = (b - 1) / 2, k = b - 1, P = function (x) { return x * x; }, T = function (x) { return m * m + k * (x - m); };
      return XPL({ x: [-3.4, 3.8], y: [-2.3, 9.8], h: 226, xt: [-1, m, b].filter(function (x, i, a) { return x !== 0 && a.indexOf(x) === i; }), yt: [], fs: [{ f: P, c: 'b', w: 2.2 }, { f: T, a: m - 1.8, b: m + 1.8, c: 'g', w: 1.8 }], sg: [[-1, 1, b, b * b, 'r', 0, 2]],
        ps: [[-1, 1, '', 'n', 'r'], [b, b * b, '', 'n', 'r'], [m, m * m, '', 'n', 'g']],
        tx: [k > 0 ? [-1, 1, 'A', { c: 'r', a: 'e', dx: -19, dy: 4, z: 12.5 }] : [-1, 1, 'A', { c: 'r', a: 'e', dx: -14, dy: 13, z: 12.5 }], [b, b * b, 'B', { c: 'r', a: 's', dx: 8, dy: b ? 13 : -6, z: 12.5 }],
          k > 0 ? [m, m * m, 'M', { c: 'g', a: 'e', dx: -7, dy: -6, z: 12.5 }] : k < 0 ? [m, m * m, 'M', { c: 'g', a: 'e', dx: -7, dy: 14, z: 12.5 }] : [m, m * m, 'M', { c: 'g', a: 's', dx: 8, dy: -7, z: 12.5 }]] });
    }
  };
  var X2FG = {
    fac: (function () { var f = function (x) { return (x - 1) * (x - 1) * (x - 4) + 2 * x + 1; }; return XPL({ x: [-.7, 5.1], y: [-4.5, 12.5], h: 200, xt: [1, 4], yt: [], fs: [{ f: function (x) { return 2 * x + 1; }, c: 'r', w: 1.8 }, { f: f, c: 'b', w: 2.3 }], sg: [[1, 0, 1, 3, 'y', 1, 1.1], [4, 0, 4, 9, 'y', 1, 1.1]], ps: [[1, 3, '', 'n', 'r'], [4, 9, '', 'n', 'r']], tx: [[1, 3, '접한다', { c: 'r', a: 's', dx: 7, dy: 21 }], [4, 9, '만난다', { c: 'r', a: 'e', dx: -8, dy: -5 }], [2.9, .5, 'y = f(x)', { c: 'b', z: 12 }], [2.2, 7.4, 'y = 2x + 1', { c: 'r', a: 'e', z: 12 }]] }); })(),
    ratio: XPL({ x: [-1.1, 3.9], y: [-.9, 7.4], h: 196, xt: [2, 3], yt: [], fs: [{ f: X2K, c: 'b', w: 2.3 }], sg: [[-1.1, 5, 3.9, 5, 'r', 1, 1.5], [2, 0, 2, 1, 'y', 1, 1.1], [3, 0, 3, 5, 'y', 1, 1.1]], ps: [[0, 5, '', 'n', 'r'], [3, 5, '', 'n', 'r'], [2, 1, '', 's', 'g'], [2, 5, '', 'n', 'y']], tx: [[1, 5, '2', { c: 'r', dy: -7, z: 13, b: 1 }], [2.5, 5, '1', { c: 'r', dy: -7, z: 13, b: 1 }], [3.85, 5, 'y = 5', { c: 'r', a: 'e', dy: 15 }], [2, 1, '극소', { c: 'g', a: 's', dx: 8, dy: 14 }]] }),
    gam: XPL({ x: [-1.1, 3.9], y: [-1.6, 7.4], h: 206, xt: [], yt: [], fs: [{ f: X2K, c: 'b', w: 2.3 }], sg: [[-1.1, 5, 3.9, 5, 'r', 1, 1.5], [-1.1, 1, 3.9, 1, 'r', 1, 1.5], [2, 0, 2, 1, 'y', 1, 1.1], [3, 0, 3, 5, 'y', 1, 1.1]], ps: [[0, 5, '', 'n', 'r'], [3, 5, '', 'n', 'r'], [2, 1, '', 's', 'r']], tx: [[0, 5, '5', { dx: -10, dy: -6, z: 12 }], [0, 1, '1', { dx: -10, dy: -6, z: 12 }], [3, 0, 'γ', { dy: 16, z: 13 }], [2, 0, '2γ/3', { dy: 21, z: 12 }], [1, 5, '2', { c: 'r', dy: -7, z: 13, b: 1 }], [2.5, 5, '1', { c: 'r', dy: -7, z: 13, b: 1 }]] }),
    sq: XPL({ x: [-4.2, 4.2], y: [-1.7, 11.5], h: 190, xt: [], yt: [], fill: [{ f: function () { return 9; }, g: function (x) { return x * x; }, a: -3, b: 3, c: 'a' }], fs: [{ f: function (x) { return x * x; }, c: 'b', w: 2.2 }], sg: [[-4.2, 9, 4.2, 9, 'r', 0, 1.8], [-3, 0, -3, 9, 'y', 1, 1.1], [3, 0, 3, 9, 'y', 1, 1.1]], ps: [[-3, 9, '', 'n', 'r'], [3, 9, '', 'n', 'r']], tx: [[-3, 0, '−√k', { dy: 16, z: 12.5 }], [3, 0, '√k', { dy: 16, z: 12.5 }], [4.15, 9, 'y = k', { c: 'r', a: 'e', dy: -6 }], [1.3, 5.6, '넓이 36', { z: 12 }]] }),
    gk: XPL({ x: [-1.5, 3.7], y: [-5.8, 2.4], h: 186, xt: [], yt: [-4], fs: [{ f: X2B, c: 'b', w: 2.3 }], sg: [[-1.5, -2.2, 3.7, -2.2, 'r', 1, 1.6], [2, 0, 2, -4, 'y', 1, 1.1], [0, -4, 2, -4, 'y', 1, 1.1]], ps: XROOT(function (x) { return X2B(x) + 2.2; }, -1.5, 3.7).map(function (x) { return [x, -2.2, '', 'n', 'r']; }).concat([[2, -4, '', 's', 'b']]), tx: [[3.65, -2.2, 'y = k', { c: 'r', a: 'e', dy: 15 }], [-1.4, 1.6, 'y = g(x)', { c: 'b', a: 's', z: 12 }], [2, 0, '2', { dy: -7, z: 11 }]] }),
    abad: (function () { var g = function (a) { return function (x) { return a * (x - 1) * (x - 1) * (x - 4); }; }; return XPL({ x: [-.5, 4.9], y: [-9.6, 4.4], h: 200, xt: [], yt: [], fs: [{ f: g(.5), c: 'g', w: 2 }, { f: g(1), c: 'b', w: 2.3 }, { f: g(2), c: 'r', w: 2 }], ps: [[1, 0, '', 'n', 'k'], [4, 0, '', 'n', 'k']], tx: [[3, -2, 'a = 0.5', { c: 'g', dy: -7, z: 11.5 }], [3, -4, 'a = 1', { c: 'b', dy: -7, z: 11.5 }], [3, -8, 'a = 2', { c: 'r', dy: 15, z: 11.5 }], [1, 0, '1', { dy: -8, z: 12 }], [1, 0, '접한다', { a: 'e', dx: -9, dy: -8 }], [4, 0, '4', { dx: 10, dy: 15, z: 12 }], [4, 0, '지나간다', { a: 'e', dx: -6, dy: -9 }], [.15, 3.5, 'y = f(x) − g(x)', { a: 's', z: 12 }]] }); })(),
    rbad: XPL({ x: [-1.2, 3.9], y: [-.7, 4.5], h: 190, xt: [1, 2, 3], yt: [], fs: [{ f: X2D, c: 'b', w: 2.3 }], sg: [[0, 3, 3, 3, 'r', 1, 1.6], [2, 0, 2, 1, 'y', 1, 1.1], [3, 0, 3, 3, 'y', 1, 1.1], [1, 0, 1, 2, 'y', 1, 1.1]], ps: [[0, 3, '', 'n', 'r'], [3, 3, '', 'n', 'r'], [2, 1, '', 's', 'g'], [2, 3, '', 'n', 'y'], [1, 2, '', 'n', 'r', 1]], tx: [[1, 3, '2', { c: 'r', dy: -7, z: 13, b: 1 }], [2.5, 3, '1', { c: 'r', dy: -7, z: 13, b: 1 }], [2, 1, '극소', { c: 'g', a: 's', dx: 8, dy: 14 }], [1, 2, '극소가 아니다', { c: 'r', a: 's', dx: 9, dy: -4, z: 11.5 }]] }),
    tbad: XPL({ x: [-2.8, 2.8], y: [-3.6, 3.9], h: 190, xt: [], yt: [], fs: [{ f: X2C, c: 'b', w: 2.2 }], sg: [[-2.8, 2, 2.8, 2, 'r', 1, 1.6]], ps: [[-1, 2, '', 'n', 'r'], [2, 2, '', 'n', 'r']], tx: [[-2.75, 2, 'y = t', { c: 'r', a: 's', dy: -6 }], [-1, 2, '접하는 점 1개', { c: 'r', dy: -9 }], [2, 2, '만나는 점 1개', { c: 'r', a: 'e', dx: -7, dy: -9 }]] }),
    cut: XPL({ x: [-2.5, 3.3], y: [-.7, 5.7], h: 190, xt: [-1, 1, 2], yt: [], fill: [{ f: function (x) { return x + 2; }, g: function (x) { return x * x; }, a: -1, b: 1, c: 'r' }], fs: [{ f: function (x) { return x * x; }, c: 'b', w: 2.2 }, { f: function (x) { return x + 2; }, c: 'r', w: 1.8 }], sg: [[1, 0, 1, 5.3, 'k', 0, 1.6], [-1, 0, -1, 1, 'y', 1, 1], [2, 0, 2, 4, 'y', 1, 1]], ps: [[-1, 1, '', 'n', 'r'], [2, 4, '', 'n', 'r'], [1, 3, '', 'n', 'k'], [1, 1, '', 'n', 'k']], tx: [[1, 5.3, 'x = 1', { a: 's', dx: 6, dy: 9, z: 12 }]] }),
    three: (function () { var c = [function (u) { return 1.6 * (u * u * u - u); }, function (u) { return .5 * (u * u * u + .8 * u); }, function (u) { return (u + .5) * (u + .5) * (u - .9); }], o = [1.5, 4.5, 7.5]; return XPL({ x: [0, 9], y: [-2.6, 1.9], h: 150, ax: 0, fs: c.map(function (f, i) { return { f: function (x) { return f(x - o[i]); }, a: o[i] - 1.3, b: o[i] + 1.3, c: 'b', w: 2.3 }; }), sg: o.map(function (m) { return [m - 1.4, 0, m + 1.4, 0, 'k', 0, 1.1]; }), tx: [[1.5, -2.5, '극값 2개', { z: 11.5 }], [4.5, -2.5, '극값 없음', { z: 11.5 }], [7.5, -2.5, 'x축에 접함', { z: 11.5 }]] }); })(),
    mv: XPL({ x: [-.7, 4.75], y: [-.6, 4.9], h: 200, xt: [1, 2, 3], yt: [], fill: [{ f: function (x) { return x * x; }, a: 0, b: 2, c: 'g' }, { f: function (x) { return (x - 1) * (x - 1); }, a: 1, b: 3, c: 'b' }], fs: [{ f: function (x) { return x * x; }, c: 'g', w: 2.2, a: -.7, b: 2.15 }, { f: function (x) { return (x - 1) * (x - 1); }, c: 'b', w: 2.3, a: -.7, b: 3.15 }], sg: [[2.93, 4, 2.12, 4, 'r', 0, 1.6, 1]], ps: [[2, 4, '', 'n', 'g'], [3, 4, '', 'n', 'b']], tx: [[2.5, 4, '1 만큼', { c: 'r', dy: -8, z: 11 }], [.55, 4.2, 'y = x^2', { c: 'g', z: 12 }], [3.25, 2.6, 'y = (x − 1)^2', { c: 'b', a: 's', z: 12 }]] })
  };
  var X2TF = function (x) { return x * x * x - 3 * x; }, X2TG = function (t) { return -2 * t * t * t + 6 * t * t - 6; }, X2TH = function (x) { return x * x * x - 3 * x * x + 4; };
  var X2TN = function (v) {   // 접선의 개수. v = 0: 직선 x = 2 위의 자리, 1: 점 (2, 2) 를 지나는 두 접선, 2: y = g(t), 3: y = x^3 − 3x^2 + 4 와 y축
    if (v >= 4) { var q3 = Math.sqrt(3), W = { x: [-2.8, 3.7], y: [-7.6, 14.6], h: 236, xt: [2], yt: [], fs: [{ f: X2TF, a: -2.27, b: 2.845, c: 'b', w: 2.2 }] }, t1 = -1.1038, m1 = 3 * t1 * t1 - 3;
      if (v === 4) { W.xt = []; W.sg = [[-.6, -2, 3.5, -2, 'g', 0, 1.7], [-2.5, -2 + (9 - 6 * q3) * -4.5, 3.4, -2 + (9 - 6 * q3) * 1.4, 'g', 0, 1.7], [2 - 5 / (9 + 6 * q3), -7, 2 + 16 / (9 + 6 * q3), 14, 'g', 0, 1.7]]; W.ps = [[1 - q3, X2TF(1 - q3), '', 'n', 'g'], [1, -2, '', 'n', 'g'], [1 + q3, X2TF(1 + q3), '', 'n', 'g'], [2, -2, '', 'n', 'r']]; W.tx = [[2, -2, '(2, −2)', { c: 'r', a: 's', dx: 14, dy: -7, z: 12 }]]; }
      else if (v === 5) { W.sg = [[-2.6, 2, 3.5, 2, 'g', 0, 1.7], [1, -7, 2 + 12 / 9, 14, 'g', 0, 1.7]]; W.ps = [[-1, 2, '', 'n', 'g'], [2, 2, '', 'n', 'r']]; W.tx = [[2, 2, '(2, 2)', { c: 'r', a: 's', dx: 9, dy: 16, z: 12 }]]; }
      else { W.sg = [[-2.6, 4 + m1 * -4.6, 3.5, 4 + m1 * 1.5, 'g', 0, 1.7]]; W.ps = [[t1, X2TF(t1), '', 'n', 'g'], [2, 4, '', 'n', 'r']]; W.tx = [[2, 4, '(2, 4)', { c: 'r', a: 'e', dx: -6, dy: -9, z: 12 }]]; }
      return XPL(W); }
    if (v === 3) return XPL({ x: [-1.7, 3.8], y: [-1.6, 7.6], h: 210, xt: [], yt: [], fs: [{ f: X2TH, a: -1.15, b: 3.28, c: 'b', w: 2.2 }, { f: function (x) { return -3 * x + 5; }, a: -.8, b: 2.1, c: 'g', w: 1.8 }], ps: [[0, 4, '', 'n', 'r'], [0, 5, '', 'n', 'r'], [1, 2, '', 'n', 'g']], tx: [[0, 4, '4', { c: 'r', dx: -11, dy: 9, z: 12 }], [0, 5, '5', { c: 'r', dx: 11, dy: -4, z: 12 }], [1, 2, '변곡점', { c: 'g', a: 's', dx: 9, dy: 4, z: 11 }], [-.55, 6.65, '접선', { c: 'g', a: 'e', dx: -8, dy: 4, z: 11.5 }]] });
    if (v === 2) return XPL({ x: [-1.8, 4.4], y: [-9.2, 4.6], h: 200, xl: 't', xt: [2], yt: [], fs: [{ f: X2TG, a: -1.07, b: 3.12, c: 'b', w: 2.2 }], sg: [[-1.8, 2, 4.2, 2, 'r', 1, 1.2], [-1.8, -6, 4.2, -6, 'r', 1, 1.2]], ps: [[0, -6, '', 'n', 'r'], [2, 2, '', 'n', 'r']], tx: [[-1.8, 2, '2', { c: 'r', a: 's', dx: 3, dy: -5, z: 12 }], [-1.8, -6, '−6', { c: 'r', a: 's', dx: 3, dy: 15, z: 12 }], [3.45, -2, '3개', { c: 'r', z: 12.5, b: 1 }], [3.45, 3.4, '1개', { z: 12 }], [3.45, -7.8, '1개', { z: 12 }], [1.7, -4.5, 'y = g(t)', { c: 'b', z: 11.5 }]] });
    if (v === 1) return XPL({ x: [-2.8, 3.6], y: [-9.5, 6.5], h: 214, xt: [], yt: [], fs: [{ f: X2TF, a: -2.32, b: 2.38, c: 'b', w: 2.2 }], sg: [[-2.6, 2, 3.3, 2, 'g', 0, 1.7], [2 - 11.3 / 9, -9.3, 2 + 4.3 / 9, 6.3, 'g', 0, 1.7]], ps: [[2, 2, '', 'n', 'r'], [-1, 2, '', 'n', 'g']], tx: [[2, 2, '(2, 2)', { c: 'r', a: 's', dx: 9, dy: 15, z: 12 }], [-1, 2, '접점', { c: 'g', dy: -8, z: 11 }], [2, 2, '접점', { c: 'g', a: 'e', dx: -7, dy: -7, z: 11 }]] });
    return XPL({ x: [-2.8, 3.8], y: [-9.5, 6.5], h: 214, xt: [2], yt: [], fs: [{ f: X2TF, a: -2.32, b: 2.38, c: 'b', w: 2.2 }, { f: function (x) { return -3 * x; }, a: -2, b: 3, c: 'g', w: 1.8 }], sg: [[2, -9.3, 2, 6.3, 'y', 1, 1.3]], ps: [[2, 2, '', 'n', 'r'], [2, -6, '', 'n', 'r']], tx: [[2, 4.6, '1개', { a: 's', dx: 9, z: 12 }], [2, -2, '3개', { c: 'r', a: 's', dx: 9, z: 12.5, b: 1 }], [2, -8.3, '1개', { a: 's', dx: 9, z: 12 }], [2, 2, '2', { c: 'r', a: 'e', dx: -8, dy: -3, z: 12 }], [2, -6, '−6', { c: 'r', a: 'e', dx: -8, dy: 13, z: 12 }], [-1.5, 4.5, '접선', { c: 'g', a: 'e', dx: -8, dy: 4, z: 11.5 }]] });
  };
  var X2GA = function (x) { return x * x; }, X2GB = function (x) { return -x * x + 4 * x - 2; }, X2GC = function (x) { return -x * x + 2 * x; }, X2GD = function (x) { return (x - 1) * (x - 1) * (x - 2) + 3 * x - 1; }, X2GE = function (x) { return 3 * x - 1; };
  var X2AX = function () {   // |x³ − 3x| : 극값을 갖는 곳 5개
    var f = function (x) { return x * x * x - 3 * x; }, g = function (x) { return Math.abs(f(x)); }, q = Math.sqrt(3);
    return XPL({ x: [-2.6, 2.6], y: [-2.7, 3.7], h: 200, xt: [-1, 1], yt: [2], fs: [{ f: f, a: -2.08, b: 2.08, c: 'y', d: 1, w: 1.3 }, { f: g, a: -2.12, b: 2.12, c: 'b', w: 2.3 }], ps: [[-q, 0, '', 'n', 'r'], [-1, 2, '', 'n', 'r'], [0, 0, '', 'n', 'r'], [1, 2, '', 'n', 'r'], [q, 0, '', 'n', 'r']], tx: [[2.5, 3.2, 'y = |f(x)|', { c: 'b', a: 'e', z: 12 }], [2.5, -2.2, 'y = f(x)', { c: 'y', a: 'e', z: 12 }]] });
  };
  var X2SM = function (v) {   // 움직이는 경계. 0: 두 곡선 사이의 넓이 S(t), 1: 곡선 아래와 기울기 −1 인 직선 아래
    if (v === 1) { var f = function (x) { return 2 * x - x * x; }, t = 1.5, h = f(t);
      return XPL({ x: [-.35, 2.75], y: [-.28, 1.28], h: 176, xt: [], yt: [], fill: [{ f: f, a: 0, b: t, c: 'b' }, { f: function (x) { return h - (x - t); }, a: t, b: t + h, c: 'r' }], fs: [{ f: f, a: 0, b: 2, c: 'k', d: 1, w: 1.2 }, { f: f, a: 0, b: t, c: 'b', w: 2.3 }], sg: [[t, h, t + h, 0, 'r', 0, 2.3], [t, 0, t, h, 'y', 1, 1.1]], ps: [[t, h, '', 'n', 'k']], tx: [[t, 0, 't', { dy: 15, z: 13 }], [t + h, 0, 't + f(t)', { dy: 15, z: 12 }], [t, h, 'f(t)', { dx: 16, dy: -7, z: 12 }]] }); }
    var F = function (x) { return x * x * x + 3 * x * x; }, G = function (x) { return x * x * x - 2; };
    return XPL({ x: [-.5, 1.75], y: [-3.4, 11.5], h: 204, xt: [], yt: [], fill: [{ f: F, g: G, a: 0, b: 1.2, c: 'b' }], fs: [{ f: F, a: -.45, b: 1.52, c: 'b', w: 2.2 }, { f: G, a: -.45, b: 1.7, c: 'r', w: 2.2 }], sg: [[1.2, G(1.2), 1.2, F(1.2), 'k', 0, 2]], tx: [[1.2, 0, 't', { dy: 15, dx: 8, z: 13 }], [1.5, F(1.5), 'y = f(x)', { c: 'b', a: 'e', dx: -8, z: 12 }], [1.72, G(1.7), 'y = g(x)', { c: 'r', a: 'e', dy: 16, z: 12 }], [.55, 1.1, 'S(t)', { c: 'b', z: 13, b: 1 }]] });
  };
    var X2UC = function (x) { return x * x * x; };
  var X2UN = function (v) {   // 곡선 아래의 직선. 0: 평행하게 미는 직선, 1: 원점을 지나며 도는 직선, 2: 접점이 범위 밖
    if (v === 3) return XPL({ x: [-.7, 2.75], y: [-4.1, 9], h: 218, xt: [1], yt: [], fs: [{ f: function (x) { return x * x * x - 1; }, a: 0, b: 2.13, c: 'b', w: 1.8 }, { f: function (x) { return 3 * x - 3; }, a: 0, b: 2.7, c: 'g', w: 1.8 }, { f: function (x) { return x * x * x - x * x + 2 * x - 2; }, a: 0, b: 2.24, c: 'r', w: 2.5 }], ps: [[1, 0, '', 'n', 'k']], tx: [[2.24, 8.1, 'y = f(x)', { c: 'r', a: 's', dx: 6, dy: 4, z: 12 }]] });
    if (v === 1) return XPL({ x: [-1, 2.5], y: [-1.2, 7.9], h: 214, xt: [1], yt: [3], fs: [{ f: function (x) { return x * x * x + 2; }, a: 0, b: 1.78, c: 'b', w: 2.3 }, { f: function (x) { return 3 * x; }, a: 0, b: 2.5, c: 'g', w: 2 }, { f: function (x) { return 4.4 * x; }, a: 0, b: 1.72, c: 'r', d: 1, w: 1.4 }, { f: function (x) { return 1.4 * x; }, a: 0, b: 2.5, c: 'k', d: 1, w: 1.2 }], sg: [[1, 0, 1, 3, 'y', 1, 1], [0, 3, 1, 3, 'y', 1, 1]], ps: [[1, 3, '', 'n', 'g']], tx: [[0, 2, 'y = f(x)', { c: 'b', a: 'e', dx: -7, dy: 5, z: 12 }], [2.46, 6.1, '기울기 3', { c: 'g', a: 'e', z: 12 }]] });
    if (v === 2) return XPL({ x: [-.7, 3.1], y: [-3.2, 14.6], h: 214, xt: [1, 2], yt: [8], fs: [{ f: X2UC, a: 0, b: 2, c: 'b', d: 1, w: 1.3 }, { f: X2UC, a: 2, b: 2.42, c: 'b', w: 2.7 }, { f: function (x) { return 3 * x + 2; }, a: -.7, b: 3.1, c: 'g', w: 2 }, { f: function (x) { return 3 * x - 2; }, a: -.3, b: 3.1, c: 'r', d: 1, w: 1.4 }], sg: [[2, 0, 2, 8, 'y', 1, 1], [0, 8, 2, 8, 'y', 1, 1]], ps: [[2, 8, '', 'n', 'g'], [1, 1, '', 'n', 'r']], tx: [[2.42, 13.4, 'y = f(x)', { c: 'b', a: 's', dx: 8, z: 12 }], [1, 1, '접점', { c: 'r', a: 'e', dx: -9, dy: -6, z: 12 }]] });
    return XPL({ x: [-.6, 2.6], y: [-2.9, 5.7], h: 210, xt: [1], yt: [1], fs: [{ f: X2UC, a: 0, b: 1.77, c: 'b', w: 2.3 }, { f: function (x) { return 3 * x - 2; }, a: -.28, b: 2.55, c: 'g', w: 2 }, { f: function (x) { return 3 * x - .6; }, a: -.6, b: 2.08, c: 'r', d: 1, w: 1.4 }, { f: function (x) { return 3 * x - 4.2; }, a: .45, b: 2.6, c: 'k', d: 1, w: 1.2 }], ps: [[1, 1, '', 'n', 'g']], tx: [[1.62, 4.6, 'y = f(x)', { c: 'b', a: 'e', dx: -8, z: 12 }], [1, 1, '접점', { c: 'g', a: 's', dx: 13, dy: 15, z: 12 }]] });
  };
  var X2SP = XPL({ x: [-.6, 3.6], y: [-6.7, 6.5], h: 214, xt: [1, 3], yt: [], fs: [{ f: function (x) { return 2 * x * (x - 1) * (x - 1); }, a: -.3, b: 2.16, c: 'b', w: 2.3 }, { f: function (x) { return 2 * (x - 1) * (x - 1) * (x - 3); }, a: 0, b: 3.46, c: 'r', d: 1, w: 1.6 }], ps: [[1, 0, '', 'n', 'k']], tx: [[2, 4, 'c = 0', { c: 'b', a: 's', dx: 9, z: 12 }], [2.33, -2.4, 'c = 3', { c: 'r', dy: 17, z: 12 }]] });
  var X2GL = function (v) {   // 잇기. v = 0: 매끄럽게 이어진 두 이차식, 1: 꺾인 곳, 2: 삼차함수에 이은 직선
    if (v === 2) return XPL({ x: [-1.1, 4.1], y: [-6.6, 9.2], h: 214, xt: [1], yt: [], fs: [{ f: X2GD, a: -.32, b: 1, c: 'b', w: 2.3 }, { f: X2GD, a: 1, b: 2.62, c: 'b', d: 1, w: 1.3 }, { f: X2GE, a: 1, b: 3.1, c: 'g', w: 2.3 }, { f: X2GE, a: -.6, b: 1, c: 'g', d: 1, w: 1.3 }], ps: [[1, 2, '', 'n', 'r'], [2, 5, '', 'n', 'k', 1]], tx: [[.2, -4.2, 'y = f(x)', { c: 'b', a: 's', dx: 8, z: 11.5 }], [2.4, 6.2, 'y = 3x − 1', { c: 'g', a: 's', dx: 10, dy: 13, z: 11.5 }]] });
    if (v === 1) return XPL({ x: [-1.4, 3.6], y: [-3.1, 2.6], h: 190, xt: [1], yt: [], fs: [{ f: X2GA, a: -.95, b: 1, c: 'b', w: 2.3 }, { f: X2GC, a: 1, b: 2.95, c: 'g', w: 2.3 }], sg: [[.55, .1, 1.5, 2, 'r', 1, 1.3], [.45, 1, 2.1, 1, 'r', 1, 1.3]], ps: [[1, 1, '', 'n', 'r']], tx: [[1.5, 2, '기울기 2', { c: 'r', a: 's', dx: 5, dy: 3, z: 11 }], [2.1, 1, '기울기 0', { c: 'r', a: 's', dx: 5, dy: 4, z: 11 }]] });
    return XPL({ x: [-1.4, 3.9], y: [-1.7, 3.5], h: 190, xt: [1], yt: [], fs: [{ f: X2GA, a: -.95, b: 1, c: 'b', w: 2.3 }, { f: X2GA, a: 1, b: 1.8, c: 'b', d: 1, w: 1.3 }, { f: X2GB, a: 1, b: 3.45, c: 'g', w: 2.3 }, { f: X2GB, a: .12, b: 1, c: 'g', d: 1, w: 1.3 }], ps: [[1, 1, '', 'n', 'r']], tx: [[-.45, 1.55, '왼쪽 식', { c: 'b', z: 11.5 }], [2.95, 2.55, '오른쪽 식', { c: 'g', z: 11.5 }]] });
  };
  var X2VD = function (v) {   // 두 점. v = 0: 속도 4 와 2t 사이의 넓이, 1: 속도의 차 3(t − 1)(t − 3)
    var d = function (t) { return 3 * (t - 1) * (t - 3); }, c4 = function () { return 4; }, l2 = function (t) { return 2 * t; };
    if (v === 1) return XPL({ x: [-.5, 4.3], y: [-4.6, 10.2], h: 200, xl: 't', yl: ' ', xt: [1, 3], yt: [], fill: [{ f: d, a: 0, b: 1, c: 'r' }, { f: d, a: 1, b: 3, c: 'b' }], fs: [{ f: d, a: 0, b: 3.62, c: 'k', w: 2.1 }], tx: [[.3, 2.2, '4', { c: 'r', z: 13, b: 1 }], [2, -1.5, '4', { c: 'b', z: 13, b: 1 }], [3.62, 4.9, '속도의 차', { a: 'e', dx: -8, dy: 0, z: 11 }]] });
    return XPL({ x: [-.5, 5.4], y: [-1.2, 10.2], h: 204, xl: 't', yl: 'v', xt: [2, 4], yt: [4], fill: [{ f: c4, g: l2, a: 0, b: 2, c: 'r' }, { f: l2, g: c4, a: 2, b: 4, c: 'b' }], fs: [{ f: c4, a: 0, b: 4.8, c: 'b', w: 2.1 }, { f: l2, a: 0, b: 4.65, c: 'g', w: 2.1 }], sg: [[2, 0, 2, 4, 'y', 1, 1.2], [4, 0, 4, 8, 'y', 1, 1.2]], tx: [[4.8, 4, 'P', { c: 'b', a: 's', dx: 6, dy: 4, z: 13 }], [4.65, 9.3, 'Q', { c: 'g', a: 's', dx: 6, dy: 4, z: 13 }], [.67, 2.67, '4', { c: 'r', dy: 4, z: 13, b: 1 }], [3.33, 5.33, '4', { c: 'b', dy: 4, z: 13, b: 1 }]] });
  };
  /* 2027-01-01 저녁: 실전 고난도 — 절댓값이 든 정적분, f(f(x)) 꼴의 방정식 */
  var X2AB = function (v) {   // 0: 3x² − 3x 의 아래 넓이 A 와 위 넓이 B, 1: 접어 올린 그래프, 2: 3x² − 6x (0~2 는 지워지고 2~3 은 2배), 3: y = x² 과 가로선 y = 1
    var f = function (x) { return 3 * x * x - 3 * x; }, af = function (x) { return Math.abs(f(x)); }, p = function (x) { return 3 * x * x - 6 * x; }, q = function (x) { return x * x; }, one = function () { return 1; };
    if (v === 2) return XPL({ x: [-.7, 3.8], y: [-4.4, 10.4], h: 204, xt: [2, 3], yt: [9], fill: [{ f: p, a: 0, b: 2, c: 'r' }, { f: p, a: 2, b: 3, c: 'b' }], fs: [{ f: p, a: -.45, b: 3.08, c: 'k', w: 2.1 }], sg: [[3, 0, 3, 9, 'y', 1, 1.2]], tx: [[1, -1.5, '지워짐', { c: 'r', z: 12 }], [3.1, 3.4, '2배', { c: 'b', a: 's', z: 12 }]] });
    if (v === 3) return XPL({ x: [-.6, 2.9], y: [-.8, 4.7], h: 204, xt: [1, 2], yt: [1, 4], fill: [{ f: one, g: q, a: 0, b: 1, c: 'r' }, { f: q, g: one, a: 1, b: 2, c: 'b' }], fs: [{ f: q, a: 0, b: 2, c: 'k', w: 2.3 }], sg: [[0, 1, 2.5, 1, 'g', 0, 1.6], [2, 0, 2, 4, 'y', 1, 1.2], [1, 0, 1, 1, 'y', 1, 1.2]], tx: [[2.55, 1, 'y = t', { c: 'g', a: 's', dy: 4, z: 12 }]] });
    return XPL({ x: [-.6, 2.7], y: [-2.1, 6.9], h: 204, xt: [1, 2], yt: [6], fill: [{ f: v ? af : f, a: 0, b: 1, c: 'r' }, { f: f, a: 1, b: 2, c: 'b' }], fs: [{ f: v ? af : f, a: v ? 0 : -.28, b: 2.08, c: 'k', w: 2.2 }], sg: [[2, 0, 2, 6, 'y', 1, 1.2]], tx: [[.5, v ? 1.3 : -1.45, 'A', { c: 'r', z: 13, b: 1 }], [1.72, 1.1, 'B', { c: 'b', z: 13, b: 1 }]] });
  };
  var X2CP = function (v) {   // 0: x² − 2 와 y = x, 가로선 2, −1 / 1: x³ − 3x 와 가로선 √3, 0, −√3 / 2: x² − 1 과 가로선 1, −1
    var r3 = Math.sqrt(3), r2 = Math.SQRT2, c = function (x) { return x * x * x - 3 * x; }, p = function (x) { return x * x - (v === 2 ? 1 : 2); };
    if (v === 1) return XPL({ x: [-2.9, 2.9], y: [-3.1, 3.1], h: 210, xt: [-1], yt: [2, -2], tx: [[1, 0, '1', { dy: -7, z: 11 }]], fs: [{ f: c, a: -2.12, b: 2.12, c: 'k', w: 2.2 }], sg: [[-2.6, r3, 2.6, r3, 'r', 0, 1.5], [-2.6, -r3, 2.6, -r3, 'g', 0, 1.5], [-1, 0, -1, 2, 'y', 1, 1.1], [1, 0, 1, -2, 'y', 1, 1.1], [-1, 2, 0, 2, 'y', 1, 1.1], [1, -2, 0, -2, 'y', 1, 1.1]], ps: [[-1, 2, '', 'n', 'k'], [1, -2, '', 'n', 'k']] });
    if (v === 2) return XPL({ x: [-3.2, 3.2], y: [-1.9, 3.1], h: 200, xt: [], yt: [], tx: [[2.9, 1, 'y = √c', { c: 'r', a: 'e', dy: -7, z: 12 }], [2.9, -1, 'y = −√c', { c: 'g', a: 'e', dy: 16, z: 12 }]], fs: [{ f: p, a: -1.95, b: 1.95, c: 'k', w: 2.2 }], sg: [[-2.9, 1, 2.9, 1, 'r', 0, 1.5], [-2.9, -1, 2.9, -1, 'g', 0, 1.5]], ps: [[-r2, 1, '', 'n', 'r'], [r2, 1, '', 'n', 'r'], [0, -1, '', 'n', 'g']] });
    return XPL({ x: [-3.1, 3.1], y: [-2.9, 3.5], h: 210, xt: [-2, -1, 1, 2], yt: [], fs: [{ f: p, a: -2.3, b: 2.3, c: 'k', w: 2.2 }], sg: [[-2.5, -2.5, 3, 3, 'y', 1, 1.3], [-2.8, 2, 2.8, 2, 'r', 0, 1.5], [-2.8, -1, 2.8, -1, 'g', 0, 1.5]], ps: [[-2, 2, '', 'n', 'r'], [2, 2, '', 'n', 'r'], [-1, -1, '', 'n', 'g'], [1, -1, '', 'n', 'g']], tx: [[-2.15, -2.62, 'y = x', { a: 's', z: 12 }], [.14, 2, '2', { a: 's', dy: -6, z: 11 }], [-.14, -1, '−1', { a: 'e', dy: 15, z: 11 }]] });
  };
  var X2I2 = function (body) { return XINT('0', '2', body); };
  var X2IN = function (v) {   // 구간에서 증가·감소. 모두 y = f′(x) 의 그래프. 0: 3x² − 6x 와 구간 [2, 4], 1: 3x² − 6x − 9 와 구간 [−1, 2], 2: 근이 a − 1, a + 1 인 포물선과 구간 [1, 2], 3: 3x² − 6x + 1 과 구간 [2, 4]
    var p0 = function (x) { return 3 * x * x - 6 * x; }, p1 = function (x) { return 3 * x * x - 6 * x - 9; }, p2 = function (x) { return 3 * (x - .7) * (x - 2.7); }, p3 = function (x) { return 3 * x * x - 6 * x + 1; };
    if (v === 1) return XPL({ x: [-2.3, 4.3], y: [-14, 8], h: 204, xt: [], yt: [], fs: [{ f: p1, a: -1.55, b: 3.55, c: 'k', w: 2.2 }], sg: [[-1, 0, 2, 0, 'b', 0, 4], [2, 0, 2, -9, 'y', 1, 1.1]], ps: [[-1, 0, '', 'n', 'b'], [2, -9, '', 'n', 'b']], tx: [[2, -9, '−9', { a: 's', dx: 7, dy: 4, z: 12 }], [2, 0, '2', { dy: -7, z: 11 }], [-1, 0, '−1', { a: 'e', dx: -6, dy: -7, z: 11 }], [3, 0, '3', { a: 's', dx: 6, dy: 16, z: 11 }]] });
    if (v === 2) return XPL({ x: [-.9, 3.9], y: [-4.4, 5.6], h: 190, xt: [], yt: [], fs: [{ f: p2, a: .06, b: 3.34, c: 'k', w: 2.2 }], sg: [[1, 0, 2, 0, 'b', 0, 4]], ps: [[.7, 0, '', 'n', 'k'], [2.7, 0, '', 'n', 'k']], tx: [[.7, 0, 'a − 1', { a: 'e', dx: -4, dy: 16, z: 12 }], [2.7, 0, 'a + 1', { a: 's', dx: 4, dy: 16, z: 12 }], [1, 0, '1', { dy: -7, z: 11 }], [2, 0, '2', { dy: -7, z: 11 }]] });
    if (v === 3) return XPL({ x: [-.9, 4.8], y: [-4.2, 13.5], h: 204, xt: [2, 4], yt: [], fs: [{ f: p3, a: -.7, b: 3.26, c: 'k', w: 2.2 }], sg: [[2, 0, 4, 0, 'b', 0, 4]], ps: [[2, 1, '', 'n', 'b']], tx: [[1, -2, '음수', { c: 'r', dy: 15, z: 12 }]] });
    return XPL({ x: [-.9, 4.8], y: [-4.6, 13.5], h: 204, xt: [1, 2, 4], yt: [], fs: [{ f: p0, a: -.75, b: 3.3, c: 'k', w: 2.2 }], sg: [[2, 0, 4, 0, 'b', 0, 4], [1, -3, 1, 0, 'y', 1, 1.1]], ps: [[2, 0, '', 'n', 'b']] });
  };
  var X2V1 = XSB('v', '1') + '(t)', X2V2 = XSB('v', '2') + '(t)';
  var X2EX = function (v) {   // 이어 가는 함수. v = 0: (1/2)x² 을 (2, 2) 씩 옮겨 붙임, 1: x³ − 3x² + 4x 를 (2, 4) 씩(넓이 4, 12, 20), 3: 같은 그래프(넓이 없음), 2: 끊긴 이음매
    var h0 = function (x) { var k = Math.min(2, Math.floor(x / 2)), u = x - 2 * k; return u * u / 2 + 2 * k; }, c0 = function (x) { var k = Math.min(2, Math.floor(x / 2)), u = x - 2 * k; return u * u * u - 3 * u * u + 4 * u + 4 * k; };
    if (v === 2) return XPL({ x: [-.8, 5.2], y: [-.8, 7.2], h: 200, xt: [2, 4], yt: [], fs: [{ f: function (x) { return x * x + 1; }, a: 0, b: 2, c: 'b', w: 2.2 }, { f: function (x) { return (x - 2) * (x - 2) + 2; }, a: 2, b: 4, c: 'b', w: 2.2 }], sg: [[2, 0, 2, 5, 'y', 1, 1.1]], ps: [[0, 1, '', 'n', 'b'], [2, 5, '', 'n', 'b', 1], [2, 2, '', 'n', 'r'], [4, 6, '', 'n', 'b', 1]], tx: [[2, 5, '5', { a: 'e', dx: -8, dy: 0, z: 12.5 }], [2, 2, '2', { c: 'r', a: 's', dx: 8, dy: 12, z: 12.5, b: 1 }]] });
    if (v === 1 || v === 3) return XPL({ x: [-.8, 7.1], y: [-1.3, 13.6], h: 222, xt: [2, 4, 6], yt: [4, 8, 12], fill: v === 1 ? [{ f: c0, a: 0, b: 2, c: 'b' }, { f: c0, a: 2, b: 4, c: 'g' }, { f: c0, a: 4, b: 5.999, c: 'r' }] : [], fs: [{ f: c0, a: 0, b: 5.999, c: 'k', w: 2.2 }], sg: [[2, 0, 2, 4, 'y', 1, 1.1], [4, 0, 4, 8, 'y', 1, 1.1], [6, 0, 6, 12, 'y', 1, 1.1]], ps: v === 1 ? [] : [[0, 0, '', 'n', 'r'], [2, 4, '', 'n', 'r'], [4, 8, '', 'n', 'r'], [6, 12, '', 'n', 'r']], tx: v === 1 ? [[1.25, 1, '4', { z: 13.5, b: 1 }], [3.1, 2.6, '12', { z: 13.5, b: 1 }], [5.1, 4.2, '20', { z: 13.5, b: 1 }]] : [] });
    return XPL({ x: [-.8, 7.2], y: [-.8, 7.2], h: 214, eq: 1, xt: [2, 4, 6], yt: [2, 4, 6], fs: [{ f: h0, a: 0, b: 5.999, c: 'b', w: 2.3 }], ps: [[0, 0, '', 'n', 'r'], [2, 2, '', 'n', 'r'], [4, 4, '', 'n', 'r'], [6, 6, '', 'n', 'r']], sg: [[2, 2, 4, 2, 'r', 1, 1.2], [4, 2, 4, 4, 'r', 1, 1.2]], tx: [[3, 2, '2', { c: 'r', dy: 15, z: 12.5 }], [4, 3, '2', { c: 'r', a: 's', dx: 7, dy: 4, z: 12.5 }]] });
  };
  var X2SHP = function (v) {   // 근마다 이름(α, β, γ)을 쓴다. 근이 원점에 오면 α = 0 으로 읽히므로 원점을 피한다
    var f = [function (x) { return 1.1 * (x + 1.5) * (x + .5) * (x - 1.3); }, function (x) { return (x + .9) * (x + .9) * (x - 1.2); }, function (x) { return .55 * (Math.pow(x - .7, 3) + 1.4 * (x - .7)); }, function (x) { return .8 * Math.pow(x - .9, 3); }][v];
    var rs = [[[-1.5, 'α', 9, 17], [-.5, 'β', -9, 17], [1.3, 'γ', 9, 17]], [[-.9, 'α', 0, -10], [1.2, 'β', 9, 17]], [[.7, 'α', 9, 17]], [[.9, 'α', 9, 17]]][v], cl = function (i) { return v === 1 && !i ? 'g' : 'r'; };
    return XPL({ x: [-2.2, 2.2], y: [-2.6, 2.6], h: 160, xt: [], yt: [], fs: [{ f: f, c: 'b', w: 2.4 }], ps: rs.map(function (p, i) { return [p[0], 0, '', 'n', cl(i)]; }), tx: rs.map(function (p, i) { return [p[0], 0, p[1], { c: cl(i), dx: p[2], dy: p[3], z: 13 }]; }) });
  };
  L.add('X2', [
    { id: 'fac', n: '조건을 인수로 옮긴다', s: '접하면 제곱, 지나가면 일차', ty: [], chk: [],
      gist: { box: ['x = α 에서 접한다: ' + sq('(x − α)') + ' 을 인수로 갖는다', 'x = α 에서 만나고 지나간다: (x − α) 를 인수로 갖는다', '삼차함수의 접선이 다시 만나는 점: ' + NB('2t + s = −' + fr('b', 'a'))], t: ['두 그래프가 만나는 모습은 뺀 식 f(x) − g(x) 의 인수로 쓴다.'] },
      cards: [
        { k: 'hook', h: '계수 4개를 놓고 시작하면',
          t0: ['삼차함수의 조건이 여러 개 주어지면 ' + NB('f(x) = a' + X3 + ' + b' + X2 + ' + cx + d') + ' 로 놓고 연립방정식을 풀고 싶어진다. 풀리기는 하지만 길다.'],
          f: XPL({ x: [-.6, 5], y: [-1.5, 7.5], h: 190, xt: [1, 4], yt: [], fs: [{ f: function (x) { return .5 * x + 1; }, c: 'r', w: 1.8 }, { f: X2A, c: 'b', w: 2.3 }], ps: [[1, 1.5, '', 'n', 'r'], [4, 3, '', 'n', 'r']], sg: [[1, 0, 1, 1.5, 'y', 1, 1.1], [4, 0, 4, 3, 'y', 1, 1.1]], tx: [[1, 1.5, '접한다', { c: 'r', dy: -11 }], [4, 3, '만난다', { c: 'r', dy: -11, dx: -22 }], [4.3, 6.8, 'y = f(x)', { c: 'b', a: 'e', z: 12 }], [4.95, 2.1, 'y = g(x)', { c: 'r', a: 'e', z: 12 }]] }),
          t: ['곡선 y = f(x) 와 직선 y = g(x) 가 x = 1 에서 접하고 x = 4 에서 만난다면, 뺀 식 ' + NB('f(x) − g(x)') + ' 는 1 을 중근으로, 4 를 근으로 갖는다.', '곧바로 ' + NB('f(x) − g(x) = a' + sq('(x − 1)') + '(x − 4)') + ' 로 쓸 수 있다. 모르는 것은 a 하나뿐이다.'] },
        { k: 'rule', h: '만나는 모습과 인수',
          f: X2TOUCH, ctl: { k: 'tabs', o: ['지나간다', '접한다', '접하면서 지나간다'], v: 0 },
          cap: function (v) { return ['뺀 식은 (x − α) 를 인수로 1개 갖는다.', '뺀 식은 ' + sq('(x − α)') + ' 을 인수로 갖는다. 중근이다.', '뺀 식은 ' + pw('(x − α)', '3') + ' 을 인수로 갖는다.'][v]; },
          rows: [['x = α 에서 만나고 지나간다', '(x − α)'], ['x = α 에서 접한다', sq('(x − α)')], ['x = α 에서 접하면서 지나간다', pw('(x − α)', '3')]], rh: ['두 그래프의 모습', 'f(x) − g(x) 의 인수'],
          t: ['그림은 뺀 식 y = f(x) − g(x) 의 그래프가 x축과 만나는 모습이다.', 'g(x) 가 0 이면 곡선이 x축과 만나는 모습이고, g(x) 가 일차식이면 곡선이 직선과 만나는 모습이다. 어느 경우든 <b>뺀 식</b>을 인수로 쓴다.', '접하면 제곱이 되는 까닭: 접하는 점에서는 두 그래프의 y좌표도 접선의 기울기도 같다. 뺀 식의 값도, 뺀 식을 미분한 식의 값도 0 이 되어 ' + sq('(x − α)') + ' 이 인수로 들어간다.', '접하면서 지나가면 그곳의 양쪽에서 뺀 식의 부호가 다르다. 제곱이면 양쪽의 부호가 같으므로 세제곱이다.'] },
        { k: 'walk', h: '접하고, 다시 만난다', q: '최고차항의 계수가 1 인 삼차함수 f(x) 의 그래프가 직선 y = 2x + 1 과 x = 1 인 점에서 접하고 x = 4 인 점에서 만난다. f(2) 의 값은?',
          steps: [[NB('f(x) − (2x + 1) = ' + sq('(x − 1)') + '(x − 4)'), '“접한다” 와 “만난다” 를 인수로 옮긴다. 삼차함수에서 일차식을 빼도 최고차항의 계수는 1 이다. 중근 1 과 근 4 로 삼차식이 모두 정해졌다.', X2FG.fac],
            [NB('f(x) = ' + sq('(x − 1)') + '(x − 4) + 2x + 1'), '직선의 식을 넘긴다. 전개하지 않는다.'],
            ['f(2) = 1 × (−2) + 5 = 3', '구하는 것은 함숫값 하나다. 그대로 넣는다.']], a: '3',
          ask: ['f(x) 를 전개해야 할 때는 언제일까?', '미분하거나 적분할 때다. 함숫값만 구할 때는 인수 꼴이 더 빠르다.'] },
        { k: 'walk', h: '고난도 · 등차수열을 이루는 함숫값', q: '최고차항의 계수가 1 인 삼차함수 f(x) 에 대하여 세 수 f(0), f(1), f(2) 가 이 순서대로 등차수열을 이룬다. ' + NB('f' + PR + '(1) = 3,') + ' ' + NB('f(3) = 20') + ' 일 때, f(−1) 의 값은?',
          steps: [['세 점 (0, f(0)), (1, f(1)), (2, f(2)) 는 한 직선 위의 점', 'x 가 1 씩 늘 때 함숫값이 같은 만큼씩 늘기 때문이다. 이 직선을 ' + NB('y = mx + n') + ' 이라 한다.', XPL({ x: [-1.1, 3.1], y: [-2, 14], h: 216, xt: [1, 2], yt: [], fs: [{ f: function (x) { return x * (x - 1) * (x - 2) + 4 * x + 2; }, a: -.75, b: 2.75, c: 'b', w: 2.3 }, { f: function (x) { return 4 * x + 2; }, a: -.75, b: 2.9, c: 'r', w: 1.6 }], ps: [[0, 2, '', 'n', 'r'], [1, 6, '', 'n', 'r'], [2, 10, '', 'n', 'r']], tx: [[0, 2, 'f(0)', { a: 'e', dx: -8, dy: -3, z: 12 }], [1, 6, 'f(1)', { a: 'e', dx: -8, dy: -4, z: 12 }], [2, 10, 'f(2)', { a: 'e', dx: -8, dy: -4, z: 12 }], [3.05, 12.1, 'y = mx + n', { c: 'r', a: 'e', dy: 22, z: 11.5 }], [2.25, 13.1, 'y = f(x)', { c: 'b', a: 'e', z: 11.5 }]] })],
            [NB('f(x) − (mx + n) = x(x − 1)(x − 2)'), '좌변은 최고차항의 계수가 1 인 삼차식이고, x = 0, 1, 2 에서 값이 0 이다.'],
            [NB('f' + PR + '(1) = m − 1'), NB('x(x − 1)(x − 2)') + ' 의 x = 1 에서의 미분계수는 나머지 두 인수에 1 을 넣어 곱한 ' + NB('1 × (−1)') + ' 이다.'],
            ['m = 4, n = 2', NB('m − 1 = 3') + ' 이고, ' + NB('f(3) = 6 + 3m + n = 20') + ' 이다.'],
            [NB('f(−1) = −6 − 4 + 2 = −8'), NB('(−1) × (−2) × (−3) = −6') + ' 에 ' + NB('−m + n') + ' 을 더한다.']], a: '−8',
          ask: ['네 수 f(−1), f(0), f(1), f(2) 가 등차수열을 이루는 사차함수라면?', '네 점이 한 직선 위에 있으므로 ' + NB('f(x) − (mx + n) = (x + 1)x(x − 1)(x − 2)') + ' 로 놓는다. 인수가 하나 늘 뿐 방법은 같다.'] },
        { k: 'walk', h: '고난도 · 극한값이 0 인 곳과 0 이 아닌 곳', q: '삼차함수 f(x) 가 ' + NB(XLM('1', fr('f(x)', 'x − 1')) + ' = 0,') + ' ' + NB(XLM('2', fr('f(x)', 'x − 2')) + ' = 3') + ' 을 만족시킬 때, f(3) 의 값은?',
          steps: [['f(1) = 0, f(2) = 0', '두 극한 모두 분모가 0 에 가까워지는데 극한값이 있다. 그래서 분자도 0 에 가까워진다. f(x) 는 ' + NB('x − 1') + ' 과 ' + NB('x − 2') + ' 를 인수로 갖는다.'],
            [NB(pw('(x − 1)', '2')) + ' 이 인수', NB('f(x) = (x − 1)h(x)') + ' 로 놓으면 첫째 극한값은 ' + NB('h(1)') + ' 이다. 이 값이 0 이므로 h(x) 도 ' + NB('x − 1') + ' 을 인수로 갖는다.'],
            [NB('f(x) = a' + pw('(x − 1)', '2') + '(x − 2)'), '삼차식이므로 인수는 이 셋이 전부이고, 최고차항의 계수 a 만 남는다.'],
            ['a = 3', '둘째 극한값은 ' + NB('x − 2') + ' 를 약분한 ' + NB('a' + pw('(x − 1)', '2')) + ' 에 x = 2 를 넣은 값 a 이다.'],
            ['f(3) = 12', NB('3 × ' + pw('2', '2') + ' × 1') + ' 을 계산한다.']], a: '12',
          ask: ['분모도 다항함수 g(x) 라면?', 'x = n 에서 분자와 분모가 인수 ' + NB('x − n') + ' 을 몇 개씩 갖는지 견준다. 극한값이 0 이면 분자 쪽이 더 많고, 0 이 아닌 수이면 개수가 같다. 분모 쪽이 더 많으면 극한값이 없다. n 을 바꿔 가며 극한값을 여러 개 준 문제는 이 개수부터 적는다.'] },
        { k: 'rule', h: '다시 만나는 점은 계수로 찾는다',
          t0: ['삼차함수 ' + NB('f(x) = a' + X3 + ' + b' + X2 + ' + cx + d') + ' 의 그래프 위의 x = t 인 점에서 그은 접선이 곡선과 다시 만나는 점의 x좌표를 s 라 하자.', '곡선 ' + NB('y = ' + X3 + ' − 3' + X2) + ' 에서 접점을 옮기며 s 를 본다.'],
          f: X2U.again, ctl: { k: 'slide', min: 0, max: 2, step: .5, v: 2, name: '접점의 x좌표 t', lab: function (t) { return '접점의 x좌표 t = ' + X2N(t); } },
          cap: function (t) { var s = 3 - 2 * t; return t === 1 ? 't = 1 이면 s = 1 이다. 다시 만나는 점이 접점과 겹친다. 이때 접선은 접점에서 곡선을 지나가고, 뺀 식은 ' + NB(pw('(x − 1)', '3')) + ' 이다.' : (t === 0 ? 't = 0 이면 접선은 x축이다. ' : 't = ' + X2N(t) + ' 이면 ') + NB('2 × ' + X2N(t) + ' + s = 3') + ' 에서 s = ' + X2N(s) + ' 이다. 접선은 x = ' + X2N(s) + ' 인 점에서 곡선과 다시 만난다.'; },
          box: [NB('f(x) − (접선의 식)') + ' ' + NB('= a' + sq('(x − t)') + '(x − s)'), NB('2t + s = −' + fr('b', 'a'))],
          t: ['오른쪽을 전개하면 ' + X2 + ' 의 계수가 ' + NB('−a(2t + s)') + ' 다. 왼쪽의 ' + X2 + ' 의 계수는 b 다. 접선의 식은 일차식이라 ' + X2 + ' 의 계수를 바꾸지 못한다.', '곡선 ' + NB('y = ' + X3 + ' − 3' + X2) + ' 에서는 a = 1, b = −3 이므로 ' + NB('2t + s = 3') + ' 이다. x = 2 인 점에서 그은 접선은 ' + NB('2 × 2 + s = 3') + ' 에서 s = −1, 곧 x = −1 인 점에서 곡선과 다시 만난다. 접선의 식을 구하지 않아도 된다.'] },
        { k: 'trap', h: '최고차항의 계수를 빠뜨리는 실수',
          f: X2FG.abad,
          bad: '“x = 1 에서 접하고 x = 4 에서 만난다” 를 ' + NB('f(x) − g(x) = ' + sq('(x − 1)') + '(x − 4)') + ' 로 쓴다.',
          good: '최고차항의 계수가 주어지지 않았으면 ' + NB('a' + sq('(x − 1)') + '(x − 4)') + ' 로 써야 한다. 그림의 세 곡선은 모두 x = 1 에서 접하고 x = 4 에서 지나간다. a 는 남은 조건 하나로 정한다.' }
      ] },
    { id: 'split', n: '곱이 주어진 두 다항함수', s: '인수를 나누어 갖는다', ty: [], chk: [],
      gist: { box: ['f(x)g(x) 의 식이 주어지면 두 함수가 그 인수를 나누어 갖는다', '차수의 합과 최고차항의 계수의 곱이 맞아야 한다', NB(sq('(x − α)')) + ' 을 가진 함수는 x = α 에서 x축에 접한다'], t: ['(x − α) 를 한 개만 가지면 x = α 에서 부호가 바뀌므로 극값이 될 수 없다.'] },
      cards: [
        { k: 'hook', h: '식을 놓지 않고 인수를 나눈다',
          t0: ['두 다항함수 f(x), g(x) 가 모든 실수 x 에 대하여 ' + NB('f(x)g(x) = ' + X2 + sq('(x − 1)') + sq('(x − 3)')) + ' 을 만족시킨다고 하자.'],
          f: ['xflow', { it: [['늘어놓는다', '곱의 인수', 'b'], ['나눈다', '차수, 계수', 'r'], ['지운다', '극값, 부호', 'g']] }],
          t: ['두 함수를 ' + NB('a' + X3 + ' + b' + X2 + ' + cx + d') + ' 로 놓고 곱하면 끝이 없다. 오른쪽이 이미 인수분해되어 있으므로 <b>x, x, (x − 1), (x − 1), (x − 3), (x − 3) 여섯 개를 두 함수가 나누어 갖는다</b>고 본다.', '두 함수가 모두 삼차이면 세 개씩 갖는다. 나누는 방법이 여러 가지이므로 극값이나 부호에 대한 조건으로 하나씩 지워 나간다.'] },
        { k: 'rule', h: '가진 인수와 그래프',
          t0: ['α = 1 일 때를 그림으로 본다. g(x) 가 (x − 1) 을 몇 개 갖느냐에 따라 x = 1 에서의 모습이 달라진다.'],
          f: X2U.fct, ctl: { k: 'tabs', o: ['없음', '1개', '2개 극대', '2개 극소'], v: 0 },
          cap: function (v) { return ['g(x) = x(x − 3) 은 (x − 1) 을 갖지 않는다. g(1) = −2 로 0 이 아니다.', 'g(x) = (x − 1)(x − 3) 은 (x − 1) 을 한 개 갖는다. 그래프가 x = 1 에서 x축을 지나가므로 x = 1 에서 극값을 갖지 않는다.', NB('g(x) = ' + sq('(x − 1)') + '(x − 3)') + ' 에서 q(x) = x − 3 이고 q(1) = −2 &lt; 0 이다. 그래프가 x = 1 에서 x축에 아래쪽에서 접하므로 극댓값 0 을 갖는다.', NB('g(x) = x' + sq('(x − 1)')) + ' 에서 q(x) = x 이고 q(1) = 1 &gt; 0 이다. 그래프가 x = 1 에서 x축에 위쪽에서 접하므로 극솟값 0 을 갖는다.'][v]; },
          rows: [['(x − α) 를 갖지 않는다', '함숫값이 0 이 아니다'], ['(x − α) 를 한 개 갖는다', 'x축을 지나간다<br>극값이 아니다'], [NB(sq('(x − α)')) + ' 을 갖는다', 'x축에 접한다<br>극값 0']], rh: ['가진 인수', 'x = α 에서'],
          box: [NB('g(x) = ' + sq('(x − α)') + 'q(x)') + ' 일 때', 'q(α) &gt; 0 이면 극소, q(α) &lt; 0 이면 극대'],
          t: ['x = α 가까이에서 ' + NB(sq('(x − α)')) + ' 은 0 이상이다. 그래서 g(x) 의 부호는 q(x) 의 부호를 따라간다. q(α) 가 음수이면 g(x) 는 0 이하이고 x = α 에서만 0 이 되므로 극대다.', '인수를 갖지 않는 함수도 x = α 에서 극값을 가질 수 있다. 그때는 도함수에 α 를 넣어 직접 확인한다.', '최고차항의 계수도 나누어 갖는다. 곱의 최고차항의 계수가 1 이고 g(x) 의 것이 2 이면 f(x) 의 것은 ' + fr('1', '2') + ' 이다.'] },
        { k: 'walk', h: '기본 · 극솟값 0 이 정해 주는 인수', q: '최고차항의 계수가 1 인 두 이차함수 f(x), g(x) 가 모든 실수 x 에 대하여 ' + NB('f(x)g(x) = x' + sq('(x − 2)') + '(x − 4)') + ' 를 만족시킨다. f(x) 가 x = 2 에서 극솟값 0 을 가질 때, g(1) 의 값은?',
          steps: [['인수 x, (x − 2), (x − 2), (x − 4) 를 2개씩', '두 함수가 모두 이차이고 최고차항의 계수가 1 이다.'],
            [NB('f(x) = ' + sq('(x − 2)')), 'f(2) = 0 이면서 x = 2 에서 극값을 가지므로 x축에 접한다. (x − 2) 를 두 개 다 가져야 한다.'],
            [NB('g(x) = x(x − 4)'), '남은 인수다.'],
            [NB('g(1) = −3'), '']], a: '−3',
          ask: ['「극솟값 0」 에서 0 이 빠지면?', NB('f(x) = x(x − 4)') + ' 도 x = 2 에서 극솟값을 가진다. 그러면 ' + NB('g(x) = ' + sq('(x − 2)')) + ' 이 되어 답이 둘이 된다. 극값이 0 이라는 말이 인수를 정해 준다.'] },
        { k: 'walk', h: '고난도 · 극소 조건으로 경우 지우기', q: '두 삼차함수 f(x), g(x) 가 모든 실수 x 에 대하여 ' + NB('f(x)g(x) = ' + X2 + sq('(x − 1)') + sq('(x − 3)')) + ' 을 만족시킨다. g(x) 의 최고차항의 계수가 2 이고 g(x) 가 x = 1 에서 극솟값을 가질 때, f(2) 의 값은?',
          steps: [['f(x) 의 최고차항의 계수 ' + fr('1', '2'), '곱의 최고차항의 계수가 1 이다.'],
            ['(x − 1) 을 1개 가진 경우: 극값 아님', 'x = 1 의 양쪽에서 g(x) 의 부호가 바뀐다.'],
            ['(x − 1) 을 갖지 않는 경우: 극소 아님', NB('g(x) = 2' + X2 + '(x − 3)') + ' 이면 ' + NB('g' + PR + '(1) = −6') + ' 이다. ' + NB('g(x) = 2x' + sq('(x − 3)')) + ' 이면 ' + NB('g' + PR + '(x) = 6(x − 1)(x − 3)') + ' 이라 x = 1 에서 극대다.'],
            [NB('g(x) = 2' + sq('(x − 1)') + '(x − c)'), '(x − 1) 을 2개 가진다. c 는 0 또는 3 이다.'],
            ['c = 0', 'x = 1 가까이에서 g(x) 의 부호는 ' + NB('1 − c') + ' 의 부호와 같다. 극소이려면 양수여야 한다. 그림에서 파란 곡선이 c = 0, 빨간 점선이 c = 3 일 때다.', X2SP],
            [NB('f(x) = ' + fr('1', '2') + 'x' + sq('(x − 3)')), '남은 인수 x, (x − 3), (x − 3) 을 f(x) 가 갖는다.'],
            [NB('f(2) = ' + fr('1', '2') + ' × 2 × 1 = 1'), '']], a: '1',
          ask: ['「극솟값」 을 「극댓값」 으로 바꾸면?', NB('g(x) = 2' + sq('(x − 1)') + '(x − 3)') + ' 과 ' + NB('g(x) = 2x' + sq('(x − 3)')) + ' 의 두 가지가 모두 맞는다. 조건이 하나 더 있어야 f(x) 가 정해진다.'] },
        { k: 'trap', h: '똑같이 나눈다고 단정하는 실수',
          bad: NB('f(x)g(x) = ' + X2 + sq('(x − 1)') + sq('(x − 3)')) + ' 에서 두 삼차함수가 x, (x − 1), (x − 3) 을 하나씩 똑같이 가진다고 놓고 시작한다.',
          good: '똑같이 나누는 것은 여러 방법 가운데 하나일 뿐이다. ' + NB(sq('(x − 1)')) + ' 을 한 함수가 모두 가질 수도 있다. 극값, 부호, 함숫값 조건으로 경우를 지워야 한다. 최고차항의 계수도 같다고 단정하지 않는다. 곱만 맞으면 2 와 ' + fr('1', '2') + ' 처럼 나뉠 수 있다.' }
      ] },
    { id: 'ratio', n: '삼차함수의 그래프의 비율', s: '극값을 갖는 두 점 사이가 2, 그 바깥이 1', ty: [], chk: [],
      gist: { f: XPL({ x: [-2.7, 2.7], y: [-3.5, 3.5], h: 190, xt: [], yt: [], fs: [{ f: X2C, c: 'b', w: 2.3 }], sg: [[-1, 2, 2, 2, 'r', 1, 1.6], [-2, -2, 1, -2, 'r', 1, 1.6], [2, 0, 2, 2, 'y', 1, 1], [-2, 0, -2, -2, 'y', 1, 1], [-1, 0, -1, 2, 'y', 1, 1], [1, 0, 1, -2, 'y', 1, 1]], ps: [[-1, 2, '', 'n', 'r'], [2, 2, '', 'n', 'r'], [1, -2, '', 's', 'r'], [-2, -2, '', 's', 'r']], tx: [[-2, 0, '−2', { dy: -7, dx: -10, z: 11 }], [-1, 0, '−1', { dy: 15, dx: -4, z: 11 }], [1, 0, '1', { dy: -7, dx: 7, z: 11 }], [2, 0, '2', { dy: 15, dx: 5, z: 11 }]] }), box: ['극대인 점에서 그은 수평선이 곡선과 다시 만나는 점까지를 2 : 1 로 나누는 곳에 극소인 점이 있다.', '대칭의 중심(변곡점)의 x좌표는 −' + fr('b', '3a')], t: ['(극댓값) + (극솟값) = 2 × (대칭의 중심의 y좌표)'] },
      cards: [
        { k: 'see', h: 'x = −2, −1, 1, 2',
          t0: ['함수 ' + NB('f(x) = ' + X3 + ' − 3x') + ' 는 x = −1 에서 극댓값 2, x = 1 에서 극솟값 −2 를 갖는다. 극대인 점을 지나는 직선 y = 2 는 곡선과 x = 2 에서 다시 만난다.'],
          f: XPL({ x: [-2.7, 2.7], y: [-3.5, 3.5], h: 200, xt: [], yt: [], fs: [{ f: X2C, c: 'b', w: 2.3 }], sg: [[-1, 2, 2, 2, 'r', 1, 1.6], [-2, -2, 1, -2, 'r', 1, 1.6], [2, 0, 2, 2, 'y', 1, 1], [-2, 0, -2, -2, 'y', 1, 1], [-1, 0, -1, 2, 'y', 1, 1], [1, 0, 1, -2, 'y', 1, 1]], ps: [[-1, 2, '', 'n', 'r'], [2, 2, '', 'n', 'r'], [1, -2, '', 's', 'r'], [-2, -2, '', 's', 'r']], tx: [[-2, 0, '−2', { dy: -7, dx: -10, z: 11 }], [-1, 0, '−1', { dy: 15, dx: -4, z: 11 }], [1, 0, '1', { dy: -7, dx: 7, z: 11 }], [2, 0, '2', { dy: 15, dx: 5, z: 11 }], [0.5, 2, '2', { c: 'r', dy: -7, z: 13, b: 1 }], [1.5, 2, '1', { c: 'r', dy: -7, z: 13, b: 1 }]] }),
          t: ['네 점의 x좌표 −2, −1, 1, 2 사이의 간격은 차례로 1, 2, 1 이다.', '극대인 점의 x좌표 −1 에서 다시 만나는 점의 x좌표 2 까지를 3 으로 보면, 극소인 점의 x좌표 1 은 이 사이를 2 : 1 로 나눈다. 이 비율은 극값을 갖는 모든 삼차함수에서 같다.'] },
        { k: 'rule', h: '2 : 1',
          f: X2U.r21, ctl: { k: 'tabs', o: [GAM + ' = 3', GAM + ' = 6', GAM + ' = −3'], v: 0 },
          cap: function (v) { var G = [3, 6, -3][v], B = 2 * G / 3; return 'α = 0, ' + GAM + ' = ' + X2N(G) + ' 이면 ' + NB('β = ' + fr('0 + 2 × ' + (G < 0 ? '(−3)' : G), '3') + ' = ' + X2N(B)) + ' 이다. x좌표 0 에서 ' + X2N(B) + ' 까지의 거리가 ' + Math.abs(B) + ', ' + X2N(B) + ' 에서 ' + X2N(G) + ' 까지의 거리가 ' + Math.abs(G - B) + ' 이므로 2 : 1 이다.'; },
          box: ['삼차함수 f(x) 가 x = α 에서 극값을 갖고, 직선 y = f(α) 가 곡선과 x = ' + GAM + ' 인 점에서 다시 만날 때, 다른 극값을 갖는 x 의 값 β 는', NB('β = ' + fr('α + 2' + GAM, '3'))],
          t: ['까닭은 한 줄이다. ' + NB('f(x) − f(α) = a' + sq('(x − α)') + '(x − ' + GAM + ')') + ' 를 미분하면 ' + NB('f' + PR + '(x) = a(x − α)(3x − α − 2' + GAM + ')') + ' 다.', 'α 에서 ' + GAM + ' 까지를 3 이라 하면 α 에서 β 까지가 2, β 에서 ' + GAM + ' 까지가 1 이다.'] },
        { k: 'walk', h: '같은 수가 두 번 보이면', q: '최고차항의 계수가 1 인 삼차함수 f(x) 가 x = 0 에서 극댓값 5 를 갖고 f(3) = 5 일 때, f(x) 의 극솟값은?',
          steps: [[NB('f(x) − 5 = ' + X2 + '(x − 3)'), '극댓값이 5 이고 f(3) = 5 다. 두 조건에 같은 수 5 가 있다. 직선 y = 5 가 x = 0 에서 곡선에 접하고 x = 3 에서 다시 만난다는 뜻이다.'],
            ['극소인 점의 x좌표는 2', '0 에서 3 까지를 2 : 1 로 나눈다. 미분하지 않는다.', X2FG.ratio],
            ['f(2) = 5 + 4 × (−1) = 1', '인수 꼴에 그대로 넣는다.']], a: '1',
          ask: ['미분해서 확인하면?', NB('f' + PR + '(x) = 3' + X2 + ' − 6x = 3x(x − 2)') + ' 이므로 x = 2 에서 극소다. 같은 결과다.'] },
        { k: 'see', h: '대칭의 중심',
          t0: ['삼차함수의 그래프는 한 점에 대하여 대칭이다. 그 점은 극대인 점과 극소인 점의 한가운데에 있다. 이 점의 이름이 <b>변곡점</b>이다.'],
          f: XPL({ x: [-.5, 4.5], y: [-.6, 6.6], h: 196, noO: 1, xt: [1, 2, 3], yt: [1, 3, 5], fs: [{ f: X2E, c: 'b', w: 2.3 }], sg: [[1, 5, 3, 1, 'r', 1, 1.5], [0, 5, 1, 5, 'y', 1, 1], [0, 3, 2, 3, 'y', 1, 1], [0, 1, 3, 1, 'y', 1, 1]], ps: [[1, 5, '', 'n', 'b'], [3, 1, '', 's', 'b'], [2, 3, '', 'ne', 'r']], tx: [[2, 3, '변곡점 (2, 3)', { c: 'r', a: 's', dx: 8, dy: -4, z: 12 }], [0, 0, 'O', { dx: 9, dy: 14, z: 12 }]] }),
          box: [NB('f(x) = a' + X3 + ' + b' + X2 + ' + cx + d') + ' 의 그래프의 대칭의 중심의 x좌표는 ' + NB('−' + fr('b', '3a'))],
          t: ['f' + PR + '(x) 는 이차함수이고 그 그래프의 축이 ' + NB('x = −' + fr('b', '3a')) + ' 다. 극값을 갖는 두 x 의 값은 이 축에 대하여 대칭이다.', '그래서 <b>(극댓값) + (극솟값) = 2 × (대칭의 중심의 y좌표)</b> 다. 그림의 ' + NB('f(x) = ' + X3 + ' − 6' + X2 + ' + 9x + 1') + ' 에서 5 + 1 = 2 × 3 이다.'] },
        { k: 'rule', h: '변곡점을 구하는 방법',
          t0: ['<b>변곡점</b>은 곡선이 휘는 방향이 바뀌는 점이다. 그림의 파란 곡선 ' + NB('f(x) = ' + X3 + ' − 6' + X2 + ' + 9x + 1') + ' 의 그래프는 변곡점의 왼쪽에서 위로 볼록하고 오른쪽에서 아래로 볼록하다. 붉은 곡선은 ' + NB('y = f' + PR + '(x)') + ' 의 그래프다.'],
          f: X2Q.infl,
          rows: [['f' + PR + '(x) 를 한 번 더 미분한 식이 0', NB('6x − 12 = 0')], [NB('y = f' + PR + '(x)') + ' 의 그래프의 꼭짓점', NB('3' + sq('(x − 2)') + ' − 3')], ['극대인 점과 극소인 점의 한가운데', NB(fr('1 + 3', '2'))], ['공식 ' + NB('−' + fr('b', '3a')), NB('−' + fr('−6', '3'))]], rh: ['구하는 방법', 'x = 2 가 나오는 식'],
          t: ['네 방법은 같은 말이다. 접선의 기울기 f' + PR + '(x) 는 변곡점까지 줄어들다가 그 뒤로 커진다. 곧 변곡점은 <b>접선의 기울기가 가장 작은 점</b>이다. 최고차항의 계수가 음수이면 가장 큰 점이다.', 'x좌표를 구한 다음 f(x) 에 넣는다. f(2) = 3 이므로 변곡점은 (2, 3) 이다. 극값이 없는 삼차함수에도 변곡점은 있고, 같은 방법으로 구한다.', '변곡점이라는 이름은 미적분Ⅰ 교과서에는 없다. 구하는 데에는 미적분Ⅰ 의 미분이면 된다.'] },
        { k: 'walk', h: '접선의 기울기가 가장 작은 점', q: '곡선 ' + NB('y = ' + X3 + ' − 3' + X2 + ' + 4x − 1') + ' 에 접하는 직선 중에서 기울기가 최소인 직선의 방정식은?',
          steps: [[NB('f' + PR + '(x) = 3' + X2 + ' − 6x + 4'), '접선의 기울기는 f' + PR + '(x) 다. 기울기가 최소인 곳을 묻고 있으므로 변곡점을 찾는 문제다.'],
            ['x = 1 일 때 기울기의 최솟값은 1', NB('f' + PR + '(x) = 3' + sq('(x − 1)') + ' + 1') + ' 이다. 공식으로는 ' + NB('−' + fr('−3', '3') + ' = 1') + ' 이다.', X2Q.tan],
            ['접점은 (1, 1)', 'f(1) = 1 − 3 + 4 − 1 = 1 이다.'],
            ['y = x', NB('y − 1 = 1 × (x − 1)') + ' 이다.']], a: 'y = x',
          ask: ['이 함수에 극값이 있을까?', 'f' + PR + '(x) ≥ 1 이므로 없다. 극값이 없어도 변곡점은 있고, 곡선은 이 점 (1, 1) 에 대하여 대칭이다. 변곡점에서 그은 접선은 곡선을 가로질러 지나간다.'] },
        { k: 'walk', h: '높은 쪽이 낮은 쪽을 메운다', q: '함수 ' + NB('f(x) = ' + X3 + ' − 6' + X2 + ' + 9x + 1') + ' 에 대하여 ' + XINT('0', '4', 'f(x)') + ' 의 값은?',
          f: X2U.sym, ctl: { k: 'slide', min: .5, max: 2, step: .5, v: 1, name: '직선 x = 2 에서 떨어진 거리 h', lab: function (h) { return 'h = ' + X2N(h); } },
          cap: function (h) { return 'h = ' + X2N(h) + ' 이면 ' + NB('f(' + X2N(2 - h) + ') = ' + X2N(X2E(2 - h))) + ', ' + NB('f(' + X2N(2 + h) + ') = ' + X2N(X2E(2 + h))) + ' 이다. 하나가 3 보다 큰 만큼 다른 하나는 3 보다 작다.'; },
          steps: [['대칭의 중심은 (2, 3)', NB('−' + fr('−6', '3') + ' = 2') + ' 이고 f(2) = 3 이다. 적분 구간 [0, 4] 의 한가운데가 바로 이 2 다. 이것을 알아보는 것이 시작이다.'],
            ['f(2 − h) + f(2 + h) = 6', '그래프가 점 (2, 3) 에 대하여 대칭이다. 그래서 직선 x = 2 에서 양쪽으로 같은 거리 h 만큼 떨어진 두 점의 y좌표는 평균이 3 이다.'],
            [NB(XINT('0', '4', 'f(x)') + ' = 4 × 3 = 12'), '곡선이 직선 y = 3 보다 위에 있는 부분이 아래에 있는 부분을 꼭 맞게 메운다. 가로 4, 세로 3 인 직사각형의 넓이와 같다.']], a: '12',
          ask: ['직접 계산하면?', '부정적분 ' + NB(fr(pw('x', '4'), '4') + ' − 2' + X3 + ' + ' + fr('9' + X2, '2') + ' + x') + ' 에 4 를 넣어 ' + NB('64 − 128 + 72 + 4 = 12') + ' 다.'] },
        { k: 'trap', h: '2 : 1 을 거꾸로 쓰는 실수',
          f: X2FG.rbad,
          bad: 'x = 0 에서 극대이고 x = 3 에서 다시 만날 때, 극소인 점의 x좌표를 1 로 잡는다.',
          good: '다시 만나는 점 쪽이 1 이다. 극값을 갖는 두 점 사이가 더 멀다. 헷갈리면 ' + NB('y = ' + X3 + ' − 3x') + ' 의 −1, 1, 2 를 떠올린다.' }
      ] },
    { id: 'quart', n: '사차함수의 그래프의 비율', s: '두 점에서 접하면 가운데와 √2, 세제곱 인수면 3 : 1', ty: [], chk: [],
      gist: { box: ['뺀 식이 ' + NB('a' + sq('(x − α)') + sq('(x − β)')) + ' 꼴: 가운데에서 극값을 갖고, 그 높이를 가운데에서 ' + rt('2') + ' 배 먼 곳에서 다시 지난다', '뺀 식이 ' + NB('a' + pw('(x − α)', '3') + '(x − β)') + ' 꼴: α 에서 β 까지를 3 : 1 로 나누는 곳에서 극값을 갖는다'], t: ['비율을 쓰기 전에 뺀 식이 어느 꼴인지 먼저 확인한다.'] },
      cards: [
        { k: 'see', h: 'x = −√2, −1, 0, 1, √2',
          t0: ['함수 ' + NB('f(x) = ' + sq('(x + 1)') + sq('(x − 1)')) + ' 의 그래프는 x = −1, x = 1 인 두 점에서 x축에 접한다. 두 점의 한가운데인 x = 0 에서 극댓값 1 을 갖고, 직선 y = 1 은 곡선과 ' + NB('x = −' + rt('2')) + ', ' + NB('x = ' + rt('2')) + ' 인 점에서 다시 만난다.'],
          f: X2Q.w,
          t: ['극대인 점의 x좌표 0 에서 접하는 점의 x좌표 1 까지의 거리는 1 이다. 직선 y = 1 이 곡선과 다시 만나는 점의 x좌표 ' + rt('2') + ' 까지의 거리는 ' + rt('2') + ' 다.', '이 비율 ' + NB('1 : ' + rt('2')) + ' 는 한 직선에 두 점에서 접하는 모든 사차함수의 그래프에서 같다.'] },
        { k: 'rule', h: '가운데와 √2',
          f: X2U.w2, ctl: { k: 'tabs', o: ['2 와 4', '1 과 5', '0 과 6'], v: 1 },
          cap: function (v) { var d = v + 1, r = d === 1 ? rt('2') : d + rt('2'); return 'α = ' + (3 - d) + ', β = ' + (3 + d) + ' 이면 m = 3, d = ' + d + ' 이다. 붉은 점선은 직선 y = f(3) 이다. 이 직선이 곡선과 다시 만나는 점의 x좌표는 ' + NB('3 − ' + r) + ', ' + NB('3 + ' + r) + ' 이다.'; },
          box: ['사차함수 f(x) 의 그래프가 직선 y = k 에 x = α, x = β 인 두 점에서 접하면, f(x) 는 가운데 ' + NB('m = ' + fr('α + β', '2')) + ' 에서 극값을 갖는다.', NB('d = ' + fr('β − α', '2')) + ' 라 하면, 직선 y = f(m) 이 곡선과 다시 만나는 점의 x좌표는 ' + NB('m ± ' + rt('2') + 'd')],
          t: ['까닭은 한 줄이다. ' + NB('f(x) − k = ' + 'a' + sq('(x − α)') + sq('(x − β)')) + ' 를 가운데 m 으로 쓰면 ' + NB('a' + sq('{' + sq('(x − m)') + ' − ' + sq('d') + '}')) + ' 이므로 그래프는 직선 x = m 에 대하여 대칭이다.', '이 식에서 f(m) − k 를 빼면 ' + NB('f(x) − f(m) = a' + sq('(x − m)') + '{' + sq('(x − m)') + ' − 2' + sq('d') + '}') + ' 다. 극값은 ' + NB('f(m) = k + a' + pw('d', '4')) + ' 로 바로 쓴다.'] },
        { k: 'walk', h: '세 점에서 만나는 직선 y = k', q: '최고차항의 계수가 1 인 사차함수 f(x) 가 x = 1 과 x = 5 에서 극솟값 0 을 갖는다. 곡선 y = f(x) 와 직선 y = k 가 서로 다른 세 점에서 만날 때, 세 점의 x좌표 중 가장 큰 값은? (단, k 는 상수이다.)',
          steps: [[NB('f(x) = ' + sq('(x − 1)') + sq('(x − 5)')), '극솟값 0 을 갖는 곳에서 곡선은 x축에 접한다. 접하는 곳마다 제곱 인수가 하나씩 생긴다.'],
            ['k = f(3) = 16', '직선 y = k 가 곡선과 꼭 세 점에서 만나는 것은 k 가 극댓값일 때뿐이다. 극대인 곳은 1 과 5 의 한가운데인 3 이고 ' + NB('f(3) = ' + sq('2') + ' × ' + sq('2') + ' = 16') + ' 이다.', X2Q.w16],
            [NB('x = 3 + 2' + rt('2')), '극대인 점의 x좌표 3 에서 접하는 점의 x좌표 5 까지의 거리가 2 다. 직선 y = 16 이 곡선과 다시 만나는 점은 x = 3 에서 그 ' + rt('2') + ' 배인 ' + NB('2' + rt('2')) + ' 만큼 떨어져 있다.']], a: NB('3 + 2' + rt('2')),
          ask: ['방정식으로 확인하면?', NB(sq('(x − 1)') + sq('(x − 5)') + ' = 16') + ' 에서 ' + NB('(x − 1)(x − 5) = −4') + ' 또는 ' + NB('(x − 1)(x − 5) = 4') + ' 이다. 앞의 식에서 x = 3, 뒤의 식 ' + NB(X2 + ' − 6x + 1 = 0') + ' 에서 ' + NB('x = 3 ± 2' + rt('2')) + ' 다. 같은 결과다.'] },
        { k: 'see', h: '세제곱 인수: 3 : 1',
          t0: ['함수 ' + NB('f(x) = ' + X3 + '(x − 4)') + ' 의 그래프는 x = 0 에서 x축에 접하면서 지나가고, x = 4 에서 x축과 다시 만난다. 극소인 점의 x좌표 3 은 0 에서 4 까지를 3 : 1 로 나눈다.'],
          f: X2U.t31, ctl: { k: 'tabs', o: ['β = 4', 'β = 8', 'β = −4'], v: 0 },
          cap: function (v) { var B = [4, 8, -4][v]; return NB('f(x) = ' + X3 + (B > 0 ? '(x − ' + B + ')' : '(x + 4)')) + ' 이면 α = 0, β = ' + X2N(B) + ' 이다. 극소인 점의 x좌표는 ' + NB(fr('0 + 3 × ' + (B < 0 ? '(−4)' : B), '4') + ' = ' + X2N(3 * B / 4)) + ' 이고, 변곡점의 x좌표는 0 과 ' + X2N(B / 2) + ' 이다.'; },
          box: [NB('f(x) − k = ' + 'a' + pw('(x − α)', '3') + '(x − β)') + ' 이면 f(x) 가 극값을 갖는 x 의 값은', NB(fr('α + 3β', '4'))],
          t: ['까닭은 한 줄이다. 미분하면 ' + NB('f' + PR + '(x) = a' + sq('(x − α)') + '(4x − α − 3β)') + ' 다. x = α 의 양쪽에서는 f' + PR + '(x) 의 부호가 같으므로 극값이 없다.', '변곡점은 x = α 인 점과, α 와 β 의 한가운데인 점이다. α 에서 β 까지의 거리를 4 로 보면 α 에서 2 만큼 간 점이 변곡점, 3 만큼 간 점이 극값을 갖는 점이다.'] },
        { k: 'walk', h: '접하지만 극값이 없는 곳', q: '최고차항의 계수가 1 인 사차함수 f(x) 가 f(0) = f(4) = 0, f' + PR + '(0) = 0 을 만족시키고 x = 0 에서 극값을 갖지 않을 때, f(x) 의 극솟값은?',
          steps: [[NB('f(x) = ' + X2 + '(x − 4)(x − k)'), 'f(0) = 0, f' + PR + '(0) = 0 이므로 f(x) 는 ' + X2 + ' 을 인수로 갖는다. f(4) = 0 에서 (x − 4) 도 인수다. 남은 일차식을 (x − k) 로 놓는다.'],
            ['k = 0', 'k 가 0 이 아니면 x = 0 의 가까이에서 (x − 4)(x − k) 의 부호가 바뀌지 않는다. ' + X2 + ' 도 부호가 바뀌지 않으므로 f(x) 는 x = 0 에서 극값을 갖는다. 극값이 없으려면 k = 0 이어야 한다.'],
            [NB('f(x) = ' + X3 + '(x − 4)'), '접하면서 지나가는 곳은 세제곱 인수다.'],
            ['극소인 점의 x좌표는 3', '0 에서 4 까지를 3 : 1 로 나눈다. 미분하지 않는다.', X2Q.t31],
            ['f(3) = 27 × (−1) = −27', '인수 꼴에 그대로 넣는다.']], a: '−27',
          ask: ['미분해서 확인하면?', NB('f' + PR + '(x) = 4' + X3 + ' − 12' + X2 + ' = 4' + X2 + '(x − 3)') + ' 이므로 x = 3 에서만 극소다. 같은 결과다.'] },
        { k: 'rule', h: '기울어진 직선에도 그대로',
          t0: ['지금까지의 비율은 수평선이 아닌 직선 ' + NB('y = g(x)') + ' 에도 쓴다. 비율은 곡선과 직선의 <b>뺀 식</b>에서 나오기 때문이다. 그림의 직선은 곡선에 x = α, x = β 인 두 점에서 접한다.'],
          f: X2Q.tilt,
          rows: [[NB('a' + sq('(x − α)') + '(x − ' + GAM + ')'), NB(fr('α + 2' + GAM, '3'))], [NB('a' + sq('(x − α)') + sq('(x − β)')), NB(fr('α + β', '2'))], [NB('a' + pw('(x − α)', '3') + '(x − β)'), NB(fr('α + 3β', '4'))]], rh: ['뺀 식 f(x) − g(x)', '접선이 직선과 평행한 곳'],
          t: ['뺀 식 ' + NB('h(x) = f(x) − g(x)') + ' 에서 ' + NB('h' + PR + '(x) = 0') + ' 인 곳은 ' + NB('f' + PR + '(x) = g' + PR + '(x)') + ', 곧 곡선의 접선이 직선과 평행한 곳이다. 직선이 수평선이면 그곳이 극값을 갖는 곳이다.', '넓이도 뺀 식으로 구한다. 사차함수의 그래프와 두 점에서 접하는 직선 사이의 넓이는 ' + NB(fr('|a|', '30') + pw('(β − α)', '5')) + ' 이다.', '까닭: 뺀 식이 ' + NB('a' + sq('(x − α)') + sq('(x − β)')) + ' 이다. 접하는 점 하나를 원점으로 옮기고 h = β − α 라 하면 ' + NB(XINT('0', 'h', 'a' + X2 + sq('(x − h)')) + ' = ' + fr('a' + pw('h', '5'), '30')) + ' 이다.'] },
        { k: 'trap', h: '극값이 3개면 대칭이라고 보는 실수',
          f: X2Q.asym,
          bad: '극값을 3개 갖는 사차함수의 그래프는 언제나 좌우 대칭이라 보고, 극대인 곳을 극소인 두 곳의 한가운데로 잡는다.',
          good: '두 극솟값이 <b>같을 때만</b> 대칭이다. 그때만 한 직선이 두 점에서 접해서 뺀 식이 ' + NB('a' + sq('(x − α)') + sq('(x − β)')) + ' 꼴이 된다. 두 극솟값이 다르면 극대인 곳은 ' + NB('f' + PR + '(x) = 0') + ' 을 풀어서 구한다.' }
      ] },
    { id: 'dim', n: '다항함수의 높이와 폭', s: '세로 거리는 최고차항의 계수와 가로 거리의 곱', ty: [], chk: [],
      gist: { box: ['직선 x = t 가 두 그래프 y = f(x), y = g(x) 와 만나는 두 점 사이의 거리는, f(x) − g(x) 의 최고차항의 계수의 절댓값에 직선 x = t 에서 두 그래프가 만나는 점들까지의 거리를 모두 곱한 값이다', '삼차함수의 극댓값과 극솟값의 차는 ' + NB(fr('|a|', '2') + pw('d', '3')) + ' 이다. d 는 극값을 갖는 두 x 의 값의 차다'], t: ['함수의 식을 몰라도 최고차항의 계수와 만나는 점의 x좌표의 차를 알면 세로 거리가 나온다. 거꾸로 세로 거리에서 x좌표의 차가 나온다.'] },
      cards: [
        { k: 'see', h: '꼭짓점에서 x축의 방향으로 1, 2, 3 만큼 가면',
          t0: ['최고차항의 계수가 a 인 이차함수의 그래프 위의 점을 꼭짓점과 견준다. a 가 양수일 때, 꼭짓점과 x좌표의 차가 1, 2, 3 인 점은 꼭짓점보다 y좌표가 a, 4a, 9a 만큼 크다. 꼭짓점이 어디에 있어도 같다.', '그림의 점선은 꼭짓점을 지나고 x축에 평행한 직선이다. 빨간 선분의 길이가 꼭짓점과의 y좌표의 차다. a 의 값을 바꿔 보자.'],
          f: X2V.par, ctl: { k: 'tabs', o: ['a = 1', 'a = 2', 'a = 3'], v: 0 },
          cap: function (v) { var a = v + 1; return 'a = ' + a + ' 일 때, 꼭짓점과 x좌표의 차가 1, 2, 3 인 점은 꼭짓점보다 y좌표가 ' + a + ', ' + 4 * a + ', ' + 9 * a + ' 만큼 크다.'; },
          box: ['최고차항의 계수가 a 인 이차함수의 그래프에서, 꼭짓점과 x좌표의 차가 d 인 점과 꼭짓점의 y좌표의 차는', NB('|a|' + sq('d'))],
          t: ['까닭: 꼭짓점의 좌표가 (p, q) 이면 ' + NB('y = a' + sq('(x − p)') + ' + q') + ' 이다. ' + NB('x = p + d') + ' 를 넣으면 ' + NB('y = a' + sq('d') + ' + q') + ' 이고, q 가 꼭짓점의 y좌표다.', 'a 가 음수이면 꼭짓점이 가장 높은 점이다. 이때는 꼭짓점보다 y좌표가 ' + NB('|a|' + sq('d')) + ' 만큼 작다.'] },
        { k: 'see', h: 'x축에 평행한 직선이 잘라 내는 선분',
          t0: ['최고차항의 계수가 2 인 이차함수의 그래프가 x축에 평행한 직선과 두 점 ' + XUP('A') + ', ' + XUP('B') + ' 에서 만난다. 꼭짓점에서 이 직선에 내린 수선의 발을 ' + XUP('H') + ' 라 하자.', '막대를 밀어 선분 ' + XUP('AB') + ' 의 길이를 바꾸면서, 꼭짓점과 점 ' + XUP('H') + ' 사이의 거리(초록 선분의 길이)를 본다.'],
          f: X2V.cut, ctl: { k: 'slide', min: 2, max: 6, step: 1, v: 4, name: '선분 AB 의 길이', lab: function (w) { return '선분 ' + XUP('AB') + ' 의 길이 ' + w; } },
          cap: function (w) { return '선분 ' + XUP('AB') + ' 의 길이가 ' + w + ' 이면 두 점 ' + XUP('A') + ', ' + XUP('B') + ' 는 꼭짓점과 x좌표의 차가 ' + X2N(w / 2) + ' 이다. 꼭짓점과 점 ' + XUP('H') + ' 사이의 거리는 ' + NB('2 × ' + sq(X2N(w / 2)) + ' = ' + X2N(w * w / 2)) + ' 이다.'; },
          box: ['최고차항의 계수가 a 인 이차함수의 그래프가 x축에 평행한 직선과 두 점 ' + XUP('A') + ', ' + XUP('B') + ' 에서 만나고 선분 ' + XUP('AB') + ' 의 길이가 w 이면, 꼭짓점과 직선 ' + XUP('AB') + ' 사이의 거리는', NB('|a|' + sq('(' + fr('w', '2') + ')') + ' = ' + fr('|a|' + sq('w'), '4'))],
          t: ['까닭: 이차함수의 그래프는 꼭짓점을 지나고 y축에 평행한 직선에 대하여 대칭이다. 그래서 점 ' + XUP('H') + ' 는 선분 ' + XUP('AB') + ' 의 중점이고, 두 점 ' + XUP('A') + ', ' + XUP('B') + ' 는 꼭짓점과 x좌표의 차가 ' + NB(fr('w', '2')) + ' 다. 앞 장의 d 에 ' + NB(fr('w', '2')) + ' 를 넣는다.',
            '<b>a 와 선분 ' + XUP('AB') + ' 의 길이를 알면 꼭짓점과 직선 ' + XUP('AB') + ' 사이의 거리를, a 와 그 거리를 알면 선분 ' + XUP('AB') + ' 의 길이를</b> 안다.',
            '직선이 x축일 때도 같다. 최고차항의 계수가 양수 a 인 이차함수의 그래프가 x축과 만나는 두 점 사이의 거리가 w 이면, 꼭짓점의 y좌표는 ' + NB('−' + fr('a' + sq('w'), '4')) + ' 다.'] },
        { k: 'rule', h: '두 그래프 사이의 세로 거리',
          t0: ['이차함수 ' + NB('f(x) = 2' + X2 + ' − 8x + 12') + ' 의 그래프와 직선 ' + NB('g(x) = 2x + 4') + ' 는 x좌표가 1 인 점 ' + XUP('A') + ' 와 x좌표가 4 인 점 ' + XUP('B') + ' 에서 만난다. ' + NB('f(x) − g(x) = 2(x − 1)(x − 4)') + ' 이기 때문이다.',
            '직선 x = 3 이 곡선 y = f(x) 와 만나는 점을 ' + XUP('P') + ', 직선 y = g(x) 와 만나는 점을 ' + XUP('Q') + ' 라 하자. 선분 ' + XUP('PQ') + ' 의 길이는 두 점의 y좌표의 차 ' + NB('|f(3) − g(3)| = 2 × 2 × 1 = 4') + ' 다. 맨 앞의 2 는 f(x) 의 최고차항의 계수, 가운데 2 는 직선 x = 3 과 점 ' + XUP('A') + ' 사이의 거리, 끝의 1 은 직선 x = 3 과 점 ' + XUP('B') + ' 사이의 거리다. 막대를 밀어 직선 x = 3 을 옮겨 보자.'],
          f: X2V.pq, ctl: { k: 'slide', min: .5, max: 5, step: .5, v: 3, name: '직선 x = t 의 자리', lab: function (t) { return '직선 x = ' + X2N(t); } },
          cap: function (t) {
            var d = Math.abs(X2VF(t) - X2VG(t));
            if (d < 1e-9) return '직선 x = ' + t + ' 은 두 그래프가 만나는 점 ' + XUP(t === 1 ? 'A' : 'B') + ' 를 지난다. 두 점 ' + XUP('P') + ', ' + XUP('Q') + ' 가 이 점에서 겹치므로 선분 ' + XUP('PQ') + ' 의 길이는 0 이다.';
            return (t > 1 && t < 4 ? '두 점 ' + XUP('A') + ', ' + XUP('B') + ' 사이에서는 곡선이 직선보다 아래에 있다. ' + NB('f(' + X2N(t) + ') = g(' + X2N(t) + ') − ' + X2N(d) + ' = ' + X2N(X2VG(t)) + ' − ' + X2N(d) + ' = ' + X2N(X2VF(t))) : '두 점 ' + XUP('A') + ', ' + XUP('B') + ' 의 바깥에서는 곡선이 직선보다 위에 있다. ' + NB('f(' + X2N(t) + ') = g(' + X2N(t) + ') + ' + X2N(d) + ' = ' + X2N(X2VG(t)) + ' + ' + X2N(d) + ' = ' + X2N(X2VF(t)))) + ' 이다.';
          },
          box: ['이차함수 y = f(x) 의 그래프와 직선 y = g(x) 가 x좌표가 α, β 인 두 점 ' + XUP('A') + ', ' + XUP('B') + ' 에서 만나고, f(x) 의 최고차항의 계수가 a 이면', NB('f(x) − g(x) = a(x − α)(x − β)'), '직선 x = t 가 두 그래프와 만나는 두 점 ' + XUP('P') + ', ' + XUP('Q') + ' 사이의 거리는', NB('|a| × |t − α| × |t − β|'), NB('|t − α|') + ' 는 직선 x = t 와 점 ' + XUP('A') + ' 사이의 거리, ' + NB('|t − β|') + ' 는 직선 x = t 와 점 ' + XUP('B') + ' 사이의 거리다.'],
          t: ['이 주제에서는 선분 ' + XUP('PQ') + ' 의 길이를 <b>x = t 에서 두 그래프 사이의 세로 거리</b>, ' + NB('|t − α|') + ' 를 <b>x = t 에서 점 ' + XUP('A') + ' 까지의 가로 거리</b>라 부르기로 한다.',
            '이 곱에는 두 함수의 식이 들어 있지 않다. f(x) 의 최고차항의 계수와 두 그래프가 만나는 점의 x좌표만 알면 세로 거리가 나온다. 두 그래프를 함께 평행이동해도, 직선의 기울기가 달라져도 같다.',
            '함숫값을 구할 때도 쓴다. f(t) 는 g(t) 에 세로 거리를 더하거나 뺀 값이다. a 가 양수이면 두 점 ' + XUP('A') + ', ' + XUP('B') + ' 사이에서는 ' + NB('(t − α)(t − β) &lt; 0') + ' 이어서 곡선이 직선보다 아래에 있으므로 빼고, 두 점의 바깥에서는 더한다.',
            '만나는 점이 늘어나도 같다. 삼차함수의 그래프와 직선이 세 점에서 만나면 세 점까지의 가로 거리를 모두 곱한다. 곡선과 직선이 접하는 점은 뺀 식에 ' + NB(sq('(x − α)')) + ' 으로 들어 있으므로, 그 점까지의 가로 거리를 두 번 곱한다.'] },
        { k: 'rule', h: '세로 거리가 가장 큰 곳과 그 값',
          t0: ['α &lt; β 이고, 두 그래프 y = f(x), y = g(x) 가 x좌표가 α, β 인 두 점에서 만나거나 접한다. 그 두 점 사이에서 세로 거리가 가장 큰 곳의 x좌표와, 그곳에서의 세로 거리를 모았다. 왼쪽 칸의 식은 뺀 식 f(x) − g(x) 이고, w = β − α 다.'],
          rows: [[NB('a(x − α)(x − β)') + '<br>' + NB('x = ' + fr('α + β', '2')), NB(fr('|a|', '4') + sq('w'))],
            [NB('a' + sq('(x − α)') + '(x − β)') + '<br>' + NB('x = ' + fr('α + 2β', '3')), NB(fr('4|a|', '27') + pw('w', '3'))],
            [NB('a' + sq('(x − α)') + sq('(x − β)')) + '<br>' + NB('x = ' + fr('α + β', '2')), NB(fr('|a|', '16') + pw('w', '4'))],
            [NB('a' + pw('(x − α)', '3') + '(x − β)') + '<br>' + NB('x = ' + fr('α + 3β', '4')), NB(fr('27|a|', '256') + pw('w', '4'))]], rh: ['뺀 식과 가장 큰 곳', '가장 큰 세로 거리'],
          box: ['삼차함수의 극댓값과 극솟값의 차', NB(fr('|a|', '2') + pw('d', '3')), 'a 는 최고차항의 계수, d 는 극값을 갖는 두 x 의 값의 차다.'],
          t: [NB('x = ' + fr('α + 2β', '3')) + ' 는 α 에서 β 까지를 2 : 1 로 나누는 곳이고, ' + NB('x = ' + fr('α + 3β', '4')) + ' 는 3 : 1 로 나누는 곳이다. 두 그래프가 접하는 x = α 에서 더 멀다.', '표의 값은 모두 가로 거리의 곱에서 나온다. 만드는 법은 다음 장에 있고, 극댓값과 극솟값의 차는 그 뒤의 장에서 다룬다.', '외우기보다 만드는 법을 익힌다. 시험장에서는 곱 몇 개를 쓰는 것이 공식을 떠올리는 것보다 빠르다.'] },
        { k: 'rule', h: '표의 값을 만드는 법',
          t0: ['뺀 식 f(x) − g(x) 의 그래프를 그렸다. 이 그래프가 x축과 만나는 점의 x좌표가 두 그래프 y = f(x), y = g(x) 가 만나는 점의 x좌표이고, x축에서 곡선까지의 거리(빨간 선분의 길이)가 두 그래프 사이의 세로 거리다. 최고차항의 계수는 모두 1 이다. 뺀 식의 꼴을 바꿔 보자.'],
          f: X2V.mk, ctl: { k: 'tabs', o: ['이차식', '삼차식', '사차식 (대칭)', '사차식 (비대칭)'], v: 0 },
          cap: function (v) {
            return [NB('f(x) − g(x) = (x − 1)(x − 5)') + ' 일 때다. 한가운데인 x = 3 에서 x = 1 까지, x = 5 까지의 가로 거리가 모두 2 이므로 세로 거리는 ' + NB('2 × 2 = 4') + ' 다.',
              NB('f(x) − g(x) = ' + X2 + '(x − 3)') + ' 일 때다. 두 그래프는 x = 0 에서 접하고 x = 3 에서 만난다. x = 2 에서 x = 0 까지의 가로 거리 2 를 두 번, x = 3 까지의 가로 거리 1 을 한 번 곱하면 세로 거리는 ' + NB('2 × 2 × 1 = 4') + ' 다.',
              NB('f(x) − g(x) = ' + X2 + sq('(x − 4)')) + ' 일 때다. 두 그래프는 x = 0 과 x = 4 에서 접한다. 한가운데인 x = 2 에서 두 접점까지의 가로 거리 2 를 두 번씩 곱하면 세로 거리는 ' + NB('2 × 2 × 2 × 2 = 16') + ' 이다.',
              NB('f(x) − g(x) = ' + X3 + '(x − 4)') + ' 일 때다. 두 그래프는 x = 0 에서 접하면서 지나가고 x = 4 에서 만난다. x = 3 에서 x = 0 까지의 가로 거리 3 을 세 번, x = 4 까지의 가로 거리 1 을 한 번 곱하면 세로 거리는 ' + NB('3 × 3 × 3 × 1 = 27') + ' 이다.'][v];
          },
          box: ['세로 거리가 가장 큰 곳에서, 두 그래프가 만나는 점들까지의 가로 거리를 모두 곱하고 |a| 를 곱한다. 접하는 점까지의 가로 거리는 그 인수의 개수만큼 거듭 곱한다.'],
          rows: [[NB('a(x − α)(x − β)'), NB('|a| × ' + fr('w', '2') + ' × ' + fr('w', '2'))],
            [NB('a' + sq('(x − α)') + '(x − β)'), NB('|a| × ' + sq('(' + fr('2w', '3') + ')') + ' × ' + fr('w', '3'))],
            [NB('a' + sq('(x − α)') + sq('(x − β)')), NB('|a| × ' + sq('(' + fr('w', '2') + ')') + ' × ' + sq('(' + fr('w', '2') + ')'))],
            [NB('a' + pw('(x − α)', '3') + '(x − β)'), NB('|a| × ' + pw('(' + fr('3w', '4') + ')', '3') + ' × ' + fr('w', '4'))]], rh: ['뺀 식 (w = β − α)', '가로 거리의 곱'],
          t: function (v) {
            return [['이차식의 그래프는 α 와 β 의 한가운데를 지나고 y축에 평행한 직선에 대하여 대칭이다. 그래서 한가운데에서 x축과 가장 멀다. 그곳에서 x = α 까지, x = β 까지의 가로 거리가 모두 ' + NB(fr('w', '2')) + ' 다.'],
              [NB('a' + sq('(x − α)') + '(x − β)') + ' 를 미분하면 ' + NB('a(x − α)(3x − α − 2β)') + ' 다. 이 값이 0 인 곳은 ' + NB('x = ' + fr('α + 2β', '3')) + ' 로, α 에서 β 까지를 2 : 1 로 나누는 곳이다. 이곳은 x = α 에서 ' + NB(fr('2w', '3')) + ', x = β 에서 ' + NB(fr('w', '3')) + ' 만큼 떨어져 있다. 접하는 x = α 까지의 가로 거리를 두 번 곱한다.'],
              ['두 곳에서 접하는 사차식 ' + NB('a' + sq('(x − α)') + sq('(x − β)')) + ' 의 그래프도 α 와 β 의 한가운데를 지나고 y축에 평행한 직선에 대하여 대칭이다. 한가운데에서 x축과 가장 멀고, 가로 거리 ' + NB(fr('w', '2')) + ' 를 네 번 곱한다.'],
              [NB('a' + pw('(x − α)', '3') + '(x − β)') + ' 를 미분하면 ' + NB('a' + sq('(x − α)') + '(4x − α − 3β)') + ' 다. 이 값의 부호가 바뀌는 곳은 ' + NB('x = ' + fr('α + 3β', '4')) + ' 로, α 에서 β 까지를 3 : 1 로 나누는 곳이다. x = α 까지의 가로 거리 ' + NB(fr('3w', '4')) + ' 를 세 번, x = β 까지의 가로 거리 ' + NB(fr('w', '4')) + ' 를 한 번 곱한다.']][v];
          } },
        { k: 'rule', h: '가로 거리가 2배, 3배가 되면',
          t0: ['최고차항의 계수가 2 인 삼차함수 f(x) 가 x = α 에서 극댓값, x = β 에서 극솟값을 갖는다. 극값을 갖는 두 x 의 값의 차 d = β − α 를 1, 2, 3 으로 바꿔 보자. 초록 선분의 길이가 극댓값과 극솟값의 차 f(α) − f(β) 다.'],
          f: X2V.sc, ctl: { k: 'tabs', o: ['d = 1', 'd = 2', 'd = 3'], v: 0 },
          cap: function (v) { var d = v + 1; return 'd = ' + d + ' 일 때 극댓값과 극솟값의 차는 ' + NB(fr('2', '2') + ' × ' + pw(String(d), '3') + ' = ' + d * d * d) + ' 이다.' + (v ? ' d = 1 일 때의 ' + d * d * d + '배다.' : ''); },
          rows: [['이차함수의 그래프와 직선이 만나는 두 점', '가장 큰 세로 거리 4배, 둘러싸인 부분의 넓이 8배'], ['삼차함수의 그래프와 접선의 접점과 교점', '가장 큰 세로 거리 8배, 둘러싸인 부분의 넓이 16배'], ['삼차함수가 극값을 갖는 두 점', '극댓값과 극솟값의 차 8배'], ['사차함수의 그래프와 직선이 접하는 두 점', '가장 큰 세로 거리 16배, 둘러싸인 부분의 넓이 32배']], rh: ['x좌표의 차가 2배가 되는 두 점', '달라지는 양'],
          box: ['최고차항의 계수가 같은 n차함수의 그래프에서, 두 그래프가 만나는 점들의 x좌표의 차가 모두 k배가 되면', '세로 거리는 ' + pw('k', 'n') + '배, 둘러싸인 부분의 넓이는 ' + pw('k', 'n + 1') + '배'],
          t: ['까닭: 세로 거리는 가로 거리 n개의 곱이다. 가로 거리마다 k 가 곱해지므로 ' + pw('k', 'n') + '배가 된다. 둘러싸인 부분의 넓이는 ' + NB(fr('|a|', '6') + pw('w', '3')) + ', ' + NB(fr('|a|', '12') + pw('w', '4')) + ' 처럼 x좌표의 차 w 를 한 번 더 곱한 꼴이어서 ' + pw('k', 'n + 1') + '배가 된다.', '거꾸로도 쓴다. 최고차항의 계수가 같은 두 삼차함수에서 극댓값과 극솟값의 차가 8배이면, 극값을 갖는 두 x 의 값의 차는 2배다. 27배이면 3배다.', '최고차항의 계수가 다르면 그 비도 함께 곱한다. x좌표의 차가 같고 최고차항의 계수가 2배이면 세로 거리도 넓이도 2배다.'] },
        { k: 'see', h: '극대인 점과 극소인 점으로 그리는 직사각형',
          t0: ['삼차함수 f(x) 가 x = α 에서 극댓값, x = β 에서 극솟값을 갖는다. 극대인 점 (α, f(α)) 를 지나고 x축에 평행한 직선은 곡선과 한 점에서 더 만난다. 극소인 점 (β, f(β)) 를 지나고 x축에 평행한 직선도 그렇다.', '이 네 점을 지나고 변이 좌표축에 평행한 직사각형을 그린다. 곡선이 지나는 다섯 점(직사각형의 두 꼭짓점, 극대인 점, 극소인 점, 그 한가운데의 변곡점)의 x좌표는 간격이 모두 같아서 직사각형의 가로를 <b>4등분</b>한다. 함수를 바꿔 보자.'],
          f: X2V.box, ctl: { k: 'tabs', o: ['a = 1<br>d = 2', 'a = 1<br>d = 4', 'a = 2<br>d = 2'], v: 0 },
          cap: function (v) {
            return [NB('f(x) = ' + X3 + ' − 3x') + ' 는 x = −1 에서 극댓값 2, x = 1 에서 극솟값 −2 를 갖는다. 직사각형의 가로의 길이는 4, 4등분한 한 칸의 가로의 길이는 1, 세로의 길이는 ' + NB(fr('1', '2') + ' × ' + pw('2', '3') + ' = 4') + ' 다.',
              NB('f(x) = ' + X3 + ' − 12x') + ' 는 x = −2 에서 극댓값 16, x = 2 에서 극솟값 −16 을 갖는다. 직사각형의 가로의 길이는 8, 4등분한 한 칸의 가로의 길이는 2, 세로의 길이는 ' + NB(fr('1', '2') + ' × ' + pw('4', '3') + ' = 32') + ' 다.',
              NB('f(x) = 2' + X3 + ' − 6x') + ' 는 x = −1 에서 극댓값 4, x = 1 에서 극솟값 −4 를 갖는다. 직사각형의 가로의 길이는 4, 4등분한 한 칸의 가로의 길이는 1, 세로의 길이는 ' + NB(fr('2', '2') + ' × ' + pw('2', '3') + ' = 8') + ' 이다.'][v];
          },
          box: ['최고차항의 계수가 a 이고 극값을 갖는 두 x 의 값의 차가 d 이면', '직사각형의 가로의 길이는 2d, 4등분한 한 칸의 가로의 길이는 ' + NB(fr('d', '2')), '세로의 길이(극댓값과 극솟값의 차)는 ' + NB(fr('|a|', '2') + pw('d', '3'))],
          t: ['가로의 까닭: 극대인 점을 지나고 x축에 평행한 직선 y = f(α) 가 곡선과 다시 만나는 점의 x좌표를 ' + GAM + ' 라 하면 ' + NB('f(x) − f(α) = a' + sq('(x − α)') + '(x − ' + GAM + ')') + ' 이다. 극소인 x = β 는 이 식을 미분한 값이 0 인 곳이므로 α 에서 ' + GAM + ' 까지를 2 : 1 로 나누는 곳이다. 그래서 ' + NB(GAM + ' − β = ' + fr('d', '2')) + ' 이다. 극소인 점을 지나는 직선도 같은 방법으로 ' + NB('x = α − ' + fr('d', '2')) + ' 인 점에서 곡선과 다시 만난다.',
            '세로의 까닭: x = β 에서 곡선과 직선 y = f(α) 사이의 세로 거리가 극댓값과 극솟값의 차다. x = β 에서 x = α 까지의 가로 거리 d 를 두 번, x = ' + GAM + ' 까지의 가로 거리 ' + NB(fr('d', '2')) + ' 를 한 번 곱하면 ' + NB('|a| × d × d × ' + fr('d', '2') + ' = ' + fr('|a|', '2') + pw('d', '3')) + ' 이다.',
            '넓이로도 읽는다. ' + NB('f' + PR + '(x) = 3a(x − α)(x − β)') + ' 이고 ' + NB('f(β) − f(α) = ' + XINT('α', 'β', 'f' + PR + '(x)')) + ' 이다. 극댓값과 극솟값의 차는 포물선 ' + NB('y = f' + PR + '(x)') + ' 와 x축으로 둘러싸인 부분의 넓이이므로, 넓이 공식에서 ' + NB(fr('|3a|', '6') + pw('d', '3') + ' = ' + fr('|a|', '2') + pw('d', '3')) + ' 이다.'] },
        { k: 'walk', h: '극값의 차에서 x좌표의 차를', q: '최고차항의 계수가 1 인 삼차함수 f(x) 가 x = α 에서 극댓값 5, x = β 에서 극솟값 1 을 가질 때, β − α 의 값은?',
          steps: [['극댓값과 극솟값의 차는 5 − 1 = 4', '극값 두 개가 주어졌다. 극댓값과 극솟값의 차를 알면 극값을 갖는 두 x 의 값의 차가 나온다.'],
            [NB(fr('1', '2') + pw('(β − α)', '3') + ' = 4'), '삼차함수의 극댓값과 극솟값의 차는 ' + NB(fr('|a|', '2') + pw('d', '3')) + ' 이다. a = 1 이고 d = β − α 다.', X2W.d51],
            ['β − α = 2', NB(pw('(β − α)', '3') + ' = 8') + ' 이다. 최고차항의 계수가 양수이므로 극대인 점이 극소인 점보다 왼쪽에 있어 β − α 는 양수다.']], a: '2',
          ask: ['직선 y = 5 가 곡선 y = f(x) 와 다시 만나는 점의 x좌표를 β 로 나타내면?', 'β + 1 이다. 극대인 점을 지나는 직선 y = 5 는 극소인 x = β 에서 오른쪽으로 ' + NB(fr('d', '2') + ' = 1') + ' 만큼 간 곳에서 곡선과 다시 만난다. 앞 장의 직사각형에서 4등분한 한 칸의 가로의 길이다.'] },
        { k: 'walk', h: '극값 하나로 구하는 함숫값', q: '최고차항의 계수가 1 인 삼차함수 f(x) 가 x = 1 에서 극댓값 7 을 갖고 x = 3 에서 극솟값을 가질 때, f(5) 의 값은?',
          f: X2W.v7,
          steps: [['극솟값은 7 − 4 = 3', '극값을 갖는 두 x 의 값의 차가 d = 3 − 1 = 2 다. 극댓값과 극솟값의 차는 ' + NB(fr('1', '2') + ' × ' + pw('2', '3') + ' = 4') + ' 다.'],
            ['직선 y = 7 은 x = 4 인 점에서 곡선과 다시 만난다', '극대인 점 (1, 7) 을 지나고 x축에 평행한 직선 y = 7 은, 극소인 x = 3 에서 오른쪽으로 ' + NB(fr('d', '2') + ' = 1') + ' 만큼 간 곳에서 곡선과 다시 만난다.'],
            [NB('f(x) − 7 = ' + sq('(x − 1)') + '(x − 4)'), '직선 y = 7 은 x = 1 인 점에서 곡선에 접하고 x = 4 인 점에서 곡선을 지나간다. 접하는 곳은 제곱 인수, 지나가는 곳은 일차 인수다.'],
            [NB('f(5) = 7 + 4 × 4 × 1 = 23'), 'x = 5 에서 x = 1 까지의 가로 거리 4 를 두 번, x = 4 까지의 가로 거리 1 을 한 번 곱한 16 이 x = 5 에서 곡선과 직선 y = 7 사이의 세로 거리다. x = 5 는 x = 4 보다 오른쪽이므로 곡선이 직선 y = 7 보다 위에 있다.']], a: '23',
          ask: ['f(0) 의 값은?', NB('7 − 1 × 1 × 4 = 3') + ' 이다. x = 0 에서 x = 1 까지의 가로 거리 1 을 두 번, x = 4 까지의 가로 거리 4 를 한 번 곱한다. x = 0 은 x = 4 보다 왼쪽이므로 곡선이 직선 y = 7 보다 아래에 있다. 극솟값과 같은 값이다. 극소인 점을 지나는 직선 y = 3 이 곡선과 다시 만나는 점이 바로 x = 0 인 점이기 때문이다.'] },
        { k: 'rule', h: '도함수의 그래프에서 읽는 세 가지',
          t0: ['최고차항의 계수가 1 인 삼차함수 f(x) 가 x = α 에서 극댓값, x = β 에서 극솟값을 가지면 ' + NB('f' + PR + '(x) = 3(x − α)(x − β)') + ' 이다. 포물선 y = f' + PR + '(x) 는 x축과 두 점 (α, 0), (β, 0) 에서 만난다. 두 점 사이의 거리 d = β − α 를 2 와 4 로 바꿔 보자.'],
          f: X2V.dp, ctl: { k: 'tabs', o: ['d = 2', 'd = 4'], v: 0 },
          cap: function (v) { var d = [2, 4][v]; return 'd = ' + d + ' 일 때 꼭짓점과 x축 사이의 거리는 ' + NB(fr('3', '4') + ' × ' + sq(String(d)) + ' = ' + 3 * d * d / 4) + ', 포물선과 x축으로 둘러싸인 부분의 넓이는 ' + NB(fr('1', '2') + ' × ' + pw(String(d), '3') + ' = ' + d * d * d / 2) + ' 이다.'; },
          rows: [['x축과 만나는 두 점 (α, 0), (β, 0) 사이의 거리', 'd'], ['꼭짓점과 x축 사이의 거리', NB(fr('3|a|', '4') + sq('d'))], ['포물선과 x축으로 둘러싸인 부분의 넓이', NB(fr('|a|', '2') + pw('d', '3'))]], rh: ['포물선 y = f' + PR + '(x) 에서', '값'],
          box: ['꼭짓점과 x축 사이의 거리 = 접선의 기울기의 최솟값의 크기 (a &gt; 0 일 때)', '둘러싸인 부분의 넓이 = 극댓값과 극솟값의 차'],
          t: ['표는 f(x) 의 최고차항의 계수가 a 일 때다. 이때 ' + NB('f' + PR + '(x) = 3a(x − α)(x − β)') + ' 이다.',
            '꼭짓점의 까닭: 꼭짓점은 α 와 β 의 한가운데에 있고, 그곳에서 x = α 까지, x = β 까지의 가로 거리가 모두 ' + NB(fr('d', '2')) + ' 다. 가로 거리의 곱은 ' + NB('3|a| × ' + fr('d', '2') + ' × ' + fr('d', '2')) + ' 이다. 꼭짓점의 x좌표가 곡선 y = f(x) 의 변곡점의 x좌표다.',
            '넓이의 까닭: ' + NB('f(β) − f(α) = ' + XINT('α', 'β', 'f' + PR + '(x)')) + ' 이다. 이 정적분의 값의 크기가 포물선과 x축으로 둘러싸인 부분의 넓이이고, 넓이 공식에서 ' + NB(fr('|3a|', '6') + pw('d', '3')) + ' 이다.',
            '그래서 최고차항의 계수를 알면, 도함수의 최솟값, 극값을 갖는 두 x 의 값의 차, 극댓값과 극솟값의 차 가운데 하나에서 나머지 둘이 나온다.',
            '극대인 점과 극소인 점을 지나는 직선의 기울기는 극값의 차를 x좌표의 차로 나눈 값이다. a 가 양수이면 ' + NB('−' + fr('a', '2') + sq('d')) + ' 이다. 도함수의 최솟값 ' + NB('−' + fr('3a', '4') + sq('d')) + ' 의 ' + NB(fr('2', '3')) + ' 배다.'] },
        { k: 'walk', h: '도함수의 최솟값에서 극값까지', q: '최고차항의 계수가 1 인 삼차함수 f(x) 의 도함수 f' + PR + '(x) 의 최솟값이 −12 이고 함수 f(x) 의 극댓값이 20 일 때, f(x) 의 극솟값은?',
          f: X2W.dp12,
          steps: [[NB('f' + PR + '(x) = 3(x − α)(x − β)'), '도함수는 이차항의 계수가 3 인 이차함수다. 최솟값이 음수이므로 그래프가 x축과 두 점에서 만난다. 그 두 점의 x좌표를 α, β 라 하고 d = β − α 라 한다.'],
            [NB(fr('3', '4') + sq('d') + ' = 12,') + ' ' + NB('d = 4'), '포물선 y = f' + PR + '(x) 의 꼭짓점과 x축 사이의 거리는 ' + NB('3 × ' + fr('d', '2') + ' × ' + fr('d', '2')) + ' 다. 이 값이 12 이므로 ' + NB(sq('d') + ' = 16') + ' 이다.'],
            ['극댓값과 극솟값의 차는 ' + NB(fr('1', '2') + ' × ' + pw('4', '3') + ' = 32'), '포물선 y = f' + PR + '(x) 와 x축으로 둘러싸인 부분의 넓이다.'],
            ['극솟값은 20 − 32 = −12', '극솟값은 극댓값보다 그 차만큼 작다.']], a: '−12',
          ask: ['극대인 점과 극소인 점을 지나는 직선의 기울기는?', NB('−' + fr('32', '4') + ' = −8') + ' 이다. 도함수의 최솟값 −12 의 ' + NB(fr('2', '3')) + ' 배다.'] },
        { k: 'walk', h: '접선과 가장 멀어지는 곳', q: '최고차항의 계수가 1 인 삼차함수 f(x) 의 그래프가 직선 y = g(x) 와 x = 0 인 점에서 접하고 x = 6 인 점에서 만난다. 0 &lt; x &lt; 6 에서 g(x) − f(x) 의 최댓값은?',
          t0: ['조건에 맞는 한 가지 경우로 ' + NB('g(x) = 2x + 34') + ' 일 때를 그렸다. 막대를 밀어 직선 x = t 를 옮기면서, 곡선과 직선 사이의 세로 거리(빨간 선분의 길이)가 어디에서 가장 큰지 먼저 찾아보자.'],
          f: X2V.tg, ctl: { k: 'slide', min: 0, max: 6, step: 1, v: 2, name: '직선 x = t 의 자리', lab: function (t) { return '직선 x = ' + t; } },
          steps: [[NB('f(x) − g(x) = ' + X2 + '(x − 6)'), '접하는 x = 0 은 제곱 인수, 만나고 지나가는 x = 6 은 일차 인수다. 두 함수의 식은 몰라도 된다.'],
            ['x = 4 에서 최대', NB(X2 + '(x − 6)') + ' 을 미분하면 ' + NB('3x(x − 4)') + ' 이다. 0 에서 6 까지를 2 : 1 로 나누는 x = 4 에서 세로 거리가 가장 크다. 이곳에서 곡선의 접선은 직선 y = g(x) 와 평행하다.'],
            ['4 × 4 × 2 = 32', '가로 거리의 곱이다. x = 4 에서 접점의 x좌표 0 까지의 가로 거리 4 를 두 번, 교점의 x좌표 6 까지의 가로 거리 2 를 한 번 곱한다.']], a: '32',
          ask: ['공식으로 확인하면?', NB(fr('4|a|', '27') + pw('w', '3') + ' = ' + fr('4', '27') + ' × ' + pw('6', '3') + ' = 32') + ' 다. w 는 접점과 교점의 x좌표의 차 6 이다.'] },
        { k: 'walk', h: 'x좌표의 차 하나로 세로 거리와 넓이를', q: '최고차항의 계수가 2 인 이차함수 y = f(x) 의 그래프와 직선 y = g(x) 가 만나는 두 점의 x좌표의 차가 6 일 때, 두 점 사이에서 g(x) − f(x) 의 최댓값은?',
          steps: [[NB('f(x) − g(x) = 2(x − α)(x − β)'), '두 그래프가 만나는 두 점의 x좌표를 α, β 라 하면 뺀 식이 정해진다. β − α = 6 이다.'],
            ['x = ' + NB(fr('α + β', '2')) + ' 에서 최대', '뺀 식은 이차식이고 그 그래프는 α 와 β 의 한가운데를 지나고 y축에 평행한 직선에 대하여 대칭이다.'],
            ['2 × 3 × 3 = 18', '한가운데에서 x = α 까지, x = β 까지의 가로 거리는 모두 3 이다. 최고차항의 계수 2 를 곱한다.', X2W.pq18]], a: '18',
          ask: ['두 그래프로 둘러싸인 부분의 넓이는?', NB(fr('|a|', '6') + pw('(β − α)', '3') + ' = ' + fr('2', '6') + ' × ' + pw('6', '3') + ' = 72') + ' 다. 만나는 두 점의 x좌표의 차 하나로 가장 큰 세로 거리와 넓이가 모두 정해진다.'] },
        { k: 'rule', h: '세로 거리로 구하는 삼각형의 넓이',
          t0: ['곡선 ' + NB('y = ' + X2 + ' + 4') + ' (파란색)와 직선 ' + NB('y = 2x + 12') + ' (초록색)는 두 점 ' + XUP('A') + '(−2, 8), ' + XUP('B') + '(4, 20) 에서 만난다. 곡선 위의 점 ' + XUP('P') + ' 가 두 점 ' + XUP('A') + ', ' + XUP('B') + ' 사이에 있다.', '점 ' + XUP('P') + ' 를 지나고 y축에 평행한 직선이 선분 ' + XUP('AB') + ' 와 만나는 점을 ' + XUP('H') + ' 라 하자. 선분 ' + XUP('PH') + ' 의 길이가 점 ' + XUP('P') + ' 의 x좌표에서 잰 두 그래프 사이의 세로 거리다. 막대를 밀어 점 ' + XUP('P') + ' 를 옮겨 보자.'],
          f: X2V.tri, ctl: { k: 'slide', min: -1, max: 3, step: .5, v: 1, name: '점 P 의 x좌표', lab: function (t) { return '점 ' + XUP('P') + ' 의 x좌표 ' + X2N(t); } },
          cap: function (t) { var d = (t + 2) * (4 - t); return '선분 ' + XUP('PH') + ' 의 길이가 ' + X2N(d) + ' 이므로 삼각형 ' + XUP('ABP') + ' 의 넓이는 ' + NB(fr('1', '2') + ' × 6 × ' + X2N(d) + ' = ' + X2N(3 * d)) + ' 이다.' + (t === 1 ? ' 점 ' + XUP('P') + ' 의 x좌표가 두 점 ' + XUP('A') + ', ' + XUP('B') + ' 의 x좌표의 한가운데일 때 가장 넓다.' : ''); },
          box: ['삼각형 ' + XUP('ABP') + ' 의 넓이', fr('1', '2') + ' × (두 점 ' + XUP('A') + ', ' + XUP('B') + ' 의 x좌표의 차) × (선분 ' + XUP('PH') + ' 의 길이)'],
          t: ['까닭: 선분 ' + XUP('PH') + ' 가 삼각형 ' + XUP('ABP') + ' 를 두 삼각형 ' + XUP('APH') + ', ' + XUP('BPH') + ' 로 나눈다. 선분 ' + XUP('PH') + ' 를 밑변으로 보면 삼각형 ' + XUP('APH') + ' 의 높이는 점 ' + XUP('A') + ' 와 직선 ' + XUP('PH') + ' 사이의 거리 p 이고, 삼각형 ' + XUP('BPH') + ' 의 높이는 점 ' + XUP('B') + ' 와 직선 ' + XUP('PH') + ' 사이의 거리 q 다. 넓이의 합은 ' + NB(fr('1', '2') + ' × ' + XUP('PH') + ' × (p + q)') + ' 이고, p + q 는 두 점 ' + XUP('A') + ', ' + XUP('B') + ' 의 x좌표의 차다.',
            '점 ' + XUP('P') + ' 와 직선 ' + XUP('AB') + ' 사이의 거리를 구하지 않아도 된다. 선분 ' + XUP('PH') + ' 의 길이는 가로 거리의 곱 p × q 에 최고차항의 계수를 곱해 바로 나온다.',
            '두 점 ' + XUP('A') + ', ' + XUP('B') + ' 가 정해져 있으면 넓이는 선분 ' + XUP('PH') + ' 의 길이에만 달려 있다. 넓이가 가장 클 때는 선분 ' + XUP('PH') + ' 가 가장 길 때다. 그때 점 ' + XUP('P') + ' 에서의 접선은 직선 ' + XUP('AB') + ' 와 평행하고, 점 ' + XUP('P') + ' 와 직선 ' + XUP('AB') + ' 사이의 거리도 가장 크다.',
            '이차함수의 그래프에서는 그때의 점 ' + XUP('P') + ' 의 x좌표가 두 점 ' + XUP('A') + ', ' + XUP('B') + ' 의 x좌표의 한가운데다. 삼차함수의 그래프와 접선에서는 접점의 x좌표에서 교점의 x좌표까지를 2 : 1 로 나누는 곳이다.'] },
        { k: 'walk', h: '포물선 위의 점으로 만든 삼각형', q: '곡선 ' + NB('y = ' + X2) + ' 과 직선 ' + NB('y = 2x + 3') + ' 이 만나는 두 점을 ' + XUP('A') + ', ' + XUP('B') + ' 라 하자. 점 ' + XUP('P') + ' 가 곡선 ' + NB('y = ' + X2) + ' 위에서 두 점 ' + XUP('A') + ', ' + XUP('B') + ' 사이를 움직일 때, 삼각형 ' + XUP('ABP') + ' 의 넓이의 최댓값은?',
          f: X2W.tri8,
          steps: [[NB(X2 + ' − (2x + 3) = (x + 1)(x − 3)'), '뺀 식을 인수분해한다. 두 점 ' + XUP('A') + ', ' + XUP('B') + ' 의 x좌표는 −1, 3 이고 그 차는 4 다.'],
            ['넓이는 ' + NB(fr('1', '2') + ' × 4 × ' + XUP('PH')), '점 ' + XUP('P') + ' 를 지나고 y축에 평행한 직선이 선분 ' + XUP('AB') + ' 와 만나는 점이 ' + XUP('H') + ' 다. 선분 ' + XUP('AB') + ' 의 길이를 구하지 않는다. 선분 ' + XUP('PH') + ' 가 가장 길 때 넓이도 가장 크다.'],
            ['x = 1 에서 ' + NB(XUP('PH') + ' = 1 × 2 × 2 = 4'), '선분 ' + XUP('PH') + ' 는 점 ' + XUP('P') + ' 의 x좌표가 −1 과 3 의 한가운데인 1 일 때 가장 길다. 뺀 식의 그래프가 직선 x = 1 에 대하여 대칭이기 때문이다. x = 1 에서 x = −1 까지, x = 3 까지의 가로 거리는 모두 2 다.'],
            [NB(fr('1', '2') + ' × 4 × 4 = 8'), '그림에서 점 ' + XUP('P') + ' 의 좌표는 (1, 1), 점 ' + XUP('H') + ' 의 좌표는 (1, 5) 다.']], a: '8',
          ask: ['곡선과 직선으로 둘러싸인 부분의 넓이와 견주면?', '둘러싸인 부분의 넓이는 ' + NB(fr('1', '6') + ' × ' + pw('4', '3') + ' = ' + fr('32', '3')) + ' 이다. 삼각형의 넓이 8 은 그 ' + NB(fr('3', '4')) + ' 이다. 포물선과 직선에서는 이 비가 언제나 같다. ' + NB(fr('1', '2') + ' × w × ' + fr('|a|', '4') + sq('w')) + ' 를 ' + NB(fr('|a|', '6') + pw('w', '3')) + ' 으로 나눈 값이기 때문이다.'] },
        { k: 'walk', h: '고난도 · 세로 거리에서 x좌표의 차로, 다시 넓이로', q: '최고차항의 계수가 1 인 삼차함수 y = f(x) 의 그래프와 직선 y = g(x) 가 x = α 인 점에서 접하고 x = β 인 점에서 만난다. α &lt; x &lt; β 에서 g(x) − f(x) 의 최댓값이 4 일 때, 곡선 y = f(x) 와 직선 y = g(x) 로 둘러싸인 부분의 넓이는? (단, α &lt; β)',
          f: X2W.ch,
          steps: [[NB('f(x) − g(x) = ' + sq('(x − α)') + '(x − β)'), '접하는 x = α 는 제곱 인수, 만나고 지나가는 x = β 는 일차 인수다. 접점과 교점의 x좌표의 차를 w = β − α 라 한다.'],
            [NB(fr('4', '27') + pw('w', '3') + ' = 4'), '세로 거리는 α 에서 β 까지를 2 : 1 로 나누는 ' + NB('x = ' + fr('α + 2β', '3')) + ' 에서 가장 크다. 그 값은 x = α 까지의 가로 거리 ' + NB(fr('2w', '3')) + ' 를 두 번, x = β 까지의 가로 거리 ' + NB(fr('w', '3')) + ' 를 한 번 곱한 ' + NB(sq('(' + fr('2w', '3') + ')') + ' × ' + fr('w', '3')) + ' 이다.'],
            ['w = 3', NB(pw('w', '3') + ' = 27') + ' 이다. 함수의 식도 α, β 의 값도 모르지만 접점과 교점의 x좌표의 차는 정해졌다.'],
            ['넓이는 ' + NB(fr('1', '12') + ' × ' + pw('3', '4') + ' = ' + fr('27', '4')), '삼차함수의 그래프와 접선으로 둘러싸인 부분의 넓이는 ' + NB(fr('|a|', '12') + pw('w', '4')) + ' 이다.']], a: fr('27', '4'),
          ask: ['최댓값이 4 가 아니라 32 이면 넓이는 몇 배가 될까?', '세로 거리가 8배이면 접점과 교점의 x좌표의 차는 2배다. 넓이는 ' + NB(pw('2', '4') + ' = 16') + ' 배가 되어 108 이다.'] },
        { k: 'trap', h: '최고차항의 계수를 빼먹는 실수',
          f: X2W.a12,
          bad: '최고차항의 계수가 2 인 삼차함수가 x = −1, x = 1 에서 극값을 가질 때, 극댓값과 극솟값의 차를 ' + NB(fr('1', '2') + ' × ' + pw('2', '3') + ' = 4') + ' 라 한다.',
          good: '극값을 갖는 두 x 의 값의 차가 같아도 극댓값과 극솟값의 차는 <b>a 배</b>가 된다. ' + NB(fr('2', '2') + ' × ' + pw('2', '3') + ' = 8') + ' 이다. 그림의 두 곡선은 모두 x = −1, x = 1 에서 극값을 갖지만 극댓값과 극솟값의 차가 4 와 8 로 다르다. 세로 거리에는 언제나 최고차항의 계수가 곱해진다.' }
      ] },
    { id: 'absd', n: '|f(x)| 가 꺾이는 곳', s: '지나가면 꺾이고, 접하면 매끄럽다', ty: [], chk: [],
      gist: { f: X2ABS(1), box: ['다항함수 f(x) 에 대하여 |f(x)| 가 x = a 에서 미분가능하지 않다는 것은 f(a) = 0 이고 f' + PR + '(a) ≠ 0 이라는 것과 같다.'], t: ['곡선이 x축을 지나가는 곳에서만 꺾인다. 접하는 곳은 매끄럽다.'] },
      cards: [
        { k: 'see', h: '접어 올리면',
          f: X2ABS, ctl: { k: 'tabs', o: ['y = f(x)', 'y = |f(x)|'], v: 0 },
          cap: function (v) { return v ? 'x축 아래쪽을 접어 올렸다. x = 3 에서만 뾰족하다.' : '곡선은 x = 0 에서 x축에 접하고, x = 3 에서 x축을 지나간다.'; },
          t: ['x축 아래쪽을 접어 올린 것이 y = |f(x)| 의 그래프다.', '곡선이 x축을 <b>지나가는</b> 곳에서는 접힌 자국이 남아 뾰족해진다. x축에 <b>접하는</b> 곳에서는 기울기가 0 이라 접어 올려도 매끄럽다.'] },
        { k: 'rule', h: '미분가능하지 않은 곳',
          rows: [['(x − a) 를 인수로 1개만 갖는다', '꺾임 · 미분가능하지 않음'], [sq('(x − a)') + ' 을 인수로 갖는다', '매끄러움 · 미분가능']], rh: ['f(x) 의 인수', 'x = a 에서 |f(x)|'],
          box: ['다항함수 f(x) 에 대하여 함수 |f(x)| 가 x = a 에서 미분가능하지 않다는 것은', 'f(a) = 0 이고 f' + PR + '(a) ≠ 0 이라는 것과 같다.'],
          t: ['“|f(x)| 가 실수 전체에서 미분가능하다” 는 “f(a) = 0 인 모든 a 에서 f' + PR + '(a) = 0 이다” 로 옮긴다. x축에 접하면서 지나가는 곳도 기울기가 0 이라 꺾이지 않는다.', '“|f(x)| 가 x = a 에서만 미분가능하지 않다” 는 “곡선이 x축을 지나가는 곳은 a 하나뿐이다” 로 옮긴다.'] },
        { k: 'walk', h: '꺾이는 곳이 하나뿐일 때', q: '최고차항의 계수가 1 인 삼차함수 f(x) 가 다음 조건을 만족시킬 때, f(4) 의 값은?<br>(가) f(0) = 0<br>(나) 함수 |f(x)| 는 x = 3 에서만 미분가능하지 않다.',
          steps: [['f(3) = 0 이고, 곡선은 x = 3 에서 x축을 지나간다', '(나) 를 옮긴다. 꺾이는 곳은 곡선이 x축을 지나가는 곳이다.'],
            ['곡선은 x = 0 에서 x축에 접한다', '(가) 에서 0 도 근이다. 그런데 x = 0 에서는 꺾이지 않는다. 그러면 지나가지 않고 접하는 것이다. 0 은 중근이다.', X2ABS(0)],
            [NB('f(x) = ' + X2 + '(x − 3)'), '중근 0 과 근 3 으로 삼차식이 다 찼다. 최고차항의 계수는 1 이다.'],
            ['f(4) = 16 × 1 = 16', '']], a: '16',
          ask: [NB('f(x) = x' + sq('(x − 3)')) + ' 은 왜 안 될까?', '이 함수의 그래프는 x = 0 에서 x축을 지나가고 x = 3 에서 접한다. |f(x)| 가 꺾이는 곳이 x = 0 이 되어 (나) 에 맞지 않는다.'] },
        { k: 'walk', h: '꺾이는 곳의 개수가 주어질 때', q: '함수 ' + NB('|' + X3 + ' − 3' + X2 + ' + k|') + ' 가 미분가능하지 않은 x 의 값이 3개가 되도록 하는 정수 k 의 개수는?',
          f: X2U.kabs, ctl: { k: 'slide', min: -1, max: 5, step: 1, v: 2, name: 'k 의 값', lab: function (k) { return 'k = ' + X2N(k); } },
          cap: function (k) { return k === 0 ? 'k = 0 이면 곡선 ' + NB('y = ' + X3 + ' − 3' + X2) + ' 이 x = 0 에서 x축에 접하고 x = 3 에서 지나간다. 접하는 곳에서는 꺾이지 않으므로 꺾이는 곳은 1개이다.' : k === 4 ? 'k = 4 이면 곡선 ' + NB('y = ' + X3 + ' − 3' + X2 + ' + 4') + ' 가 x = 2 에서 x축에 접하고 x = −1 에서 지나간다. 꺾이는 곳은 1개이다.' : k > 0 && k < 4 ? 'k = ' + k + ' 이면 극댓값 ' + X2J(k, '은', '는') + ' 양수, 극솟값 ' + X2J(k - 4, '은', '는') + ' 음수이다. 곡선이 x축을 세 번 지나가므로 꺾이는 곳은 3개이다.' : 'k = ' + X2N(k) + ' 이면 극댓값 ' + X2J(k, '과', '와') + ' 극솟값 ' + X2N(k - 4) + ' 의 부호가 같다. 곡선이 x축을 한 번만 지나가므로 꺾이는 곳은 1개이다.'; },
          steps: [['곡선 ' + NB('y = ' + X3 + ' − 3' + X2 + ' + k') + ' 가 x축을 세 번 지나간다', '“꺾이는 곳이 3개” 를 옮긴다.'],
            ['극댓값 k > 0, 극솟값 k − 4 &lt; 0', NB('f' + PR + '(x) = 3x(x − 2)') + ' 에서 극댓값은 f(0) = k, 극솟값은 f(2) = k − 4 다. x축이 두 극값 사이에 있어야 세 번 지나간다.'],
            ['0 &lt; k &lt; 4', '정수 k 는 1, 2, 3 이다.']], a: '3',
          ask: ['k = 0 이면 꺾이는 곳은 몇 개일까?', '1개다. ' + NB('f(x) = ' + X2 + '(x − 3)') + ' 이 되어 x = 0 에서는 접하고 x = 3 에서만 지나간다.'] },
        { k: 'walk', h: '꺾이는 곳의 개수를 함수로 볼 때', q: '함수 ' + NB('f(x) = 2' + X3 + ' − 3' + X2) + ' 과 실수 t 에 대하여 함수 |f(x) − t| 가 미분가능하지 않은 x 의 개수를 g(t) 라 하자. 함수 g(t) 가 불연속인 모든 t 의 값의 합은?',
          f: X2U.tcnt, ctl: { k: 'slide', min: -1.5, max: .5, step: .5, v: -.5, name: 't 의 값', lab: function (t) { return 't = ' + X2N(t); } },
          cap: function (t) { return t === 0 ? '직선 y = 0 은 극대인 점 (0, 0) 을 지난다. 곡선이 이 점에서는 접하기만 하고 x = 1.5 인 점에서만 지나가므로 g(0) = 1 이다.' : t === -1 ? '직선 y = −1 은 극소인 점 (1, −1) 을 지난다. 곡선이 이 점에서는 접하기만 하고 x = −0.5 인 점에서만 지나가므로 g(−1) = 1 이다.' : t === -.5 ? '직선 y = −0.5 는 극대인 점 (0, 0) 과 극소인 점 (1, −1) 사이를 지난다. 곡선이 이 직선을 세 번 지나가므로 g(−0.5) = 3 이다.' : '직선 y = ' + X2N(t) + ' 는 극대인 점 (0, 0) 과 극소인 점 (1, −1) 사이를 지나지 않는다. 곡선이 이 직선을 한 번만 지나가므로 g(' + X2N(t) + ') = 1 이다.'; },
          steps: [['g(t) 는 곡선 y = f(x) 가 직선 y = t 를 지나가는 점의 개수', '|f(x) − t| 의 그래프는 y = f(x) − t 의 그래프에서 x축 아래쪽을 접어 올린 것이다. 지나가는 곳에서는 꺾이고, 접하기만 하는 곳에서는 꺾이지 않는다.'],
            [NB('f' + PR + '(x) = 6x(x − 1) 에서') + ' ' + NB('극댓값 f(0) = 0,') + ' ' + NB('극솟값 f(1) = −1'), '직선 y = t 를 위아래로 움직이며 센다. 그림의 막대로 t 를 바꿔 본다.'],
            ['−1 &lt; t &lt; 0 이면 g(t) = 3', '직선 y = t 가 극대인 점 (0, 0) 과 극소인 점 (1, −1) 사이를 지나면 곡선이 이 직선을 세 번 지나간다.'],
            ['t = 0 또는 t = −1 이면 g(t) = 1', '직선 y = t 가 극대인 점이나 극소인 점을 지나면, 그 점에서는 접하고 다른 한 점에서만 지나간다. 접하는 점은 세지 않는다.'],
            ['t &gt; 0 또는 t &lt; −1 이면 g(t) = 1', '곡선이 한 번만 지나간다.'],
            ['불연속인 t 는 −1 과 0 이므로 합은 −1', 't = −1 과 t = 0 에서 g(t) 의 값은 1 이다. 그런데 t 가 두 수 사이에서 다가갈 때의 극한은 3 이다.']], a: '−1' },
        { k: 'rule', h: '|f(x)| 가 극값을 갖는 곳',
          rows: [['f(x) 의 그래프가 x축을 지나가는 곳', '극소, 값은 0'], ['f(x) 의 그래프가 x축에 접하는 곳', '극소, 값은 0'], ['f(x) 의 극값이 0 이 아닌 곳', '그대로 극값을 갖는다<br>극값이 음수였다면 극대와 극소가 바뀐다']], rh: ['x 의 값', '|f(x)| 에서'],
          box: ['극값을 갖는 삼차함수 f(x) 에서 (극댓값) × (극솟값) &lt; 0 이면', '|f(x)| 가 극값을 갖는 x 는 3 + 2 = 5개'],
          t: ['|f(x)| 의 값은 0 이상이므로 값이 0 인 곳은 언제나 극소다.', '극댓값과 극솟값의 부호가 다르면 곡선이 x축을 세 번 지나간다. 지나가는 곳 3개와 극값을 갖는 곳 2개를 더해 5개다. 부호가 같으면 x축을 한 번만 지나가므로 1 + 2 = 3개다.'] },
        { k: 'walk', h: '고난도 · 극값을 갖는 곳이 5개일 때', q: '함수 ' + NB('f(x) = ' + X3 + ' − 3x + k') + ' 에 대하여 함수 |f(x)| 가 x = a 에서 극대 또는 극소가 되도록 하는 모든 실수 a 의 개수가 5 일 때, 정수 k 의 개수는?',
          f: X2U.ext5, ctl: { k: 'slide', min: -3, max: 3, step: 1, v: 0, name: 'k 의 값', lab: function (k) { return 'k = ' + X2N(k); } },
          cap: function (k) { var M = k + 2, m = k - 2; return Math.abs(k) < 2 ? 'k = ' + X2N(k) + ' 이면 극댓값 ' + X2J(M, '은', '는') + ' 양수, 극솟값 ' + X2J(m, '은', '는') + ' 음수이다. 곡선이 x축을 세 번 지나가므로 |f(x)| 가 극값을 갖는 x 는 3 + 2 = 5개이다.' : Math.abs(k) === 2 ? 'k = ' + X2N(k) + ' 이면 ' + (k > 0 ? '극솟값' : '극댓값') + '이 0 이다. 곡선이 x = ' + (k > 0 ? '1' : '−1') + ' 에서 x축에 접하고 다른 한 점에서만 지나간다. 지나가는 곳 1개와 f(x) 가 극값을 갖는 곳 2개를 더해 3개이다.' : 'k = ' + X2N(k) + ' 이면 극댓값 ' + X2J(M, '과', '와') + ' 극솟값 ' + X2N(m) + ' 의 부호가 같다. 곡선이 x축을 한 번만 지나가므로 1 + 2 = 3개이다.'; },
          steps: [[NB('f' + PR + '(x) = 3(x + 1)(x − 1)'), '극값을 갖는 곳부터 찾는다. x = −1 에서 극대, x = 1 에서 극소다.'],
            ['극댓값 k + 2, 극솟값 k − 2', NB('f(−1) = −1 + 3 + k') + ', ' + NB('f(1) = 1 − 3 + k') + ' 다.'],
            [NB('k + 2 &gt; 0,') + ' ' + NB('k − 2 &lt; 0'), '|f(x)| 가 극값을 갖는 곳은 f(x) 가 극값을 갖는 2곳과, 곡선이 x축을 지나가며 꺾이는 곳이다. 5개가 되려면 곡선이 x축을 세 번 지나가야 한다. 그러려면 극댓값은 양수, 극솟값은 음수여야 한다.'],
            [NB('−2 &lt; k &lt; 2'), ''],
            ['정수 k 는 −1, 0, 1', '그림의 막대로 k 를 −1, 0, 1 에 두면 붉은 점이 5개다.']], a: '3',
          ask: ['k = 2 이면 몇 개일까?', '3개다. ' + NB('f(x) = ' + sq('(x − 1)') + '(x + 2)') + ' 이므로 x = 1 에서 x축에 접하고 x = −2 에서 지나간다. |f(x)| 가 극값을 갖는 곳은 x = −2, −1, 1 이다.'] },
        { k: 'trap', h: '접하는 곳까지 세는 실수',
          f: X2ABS(1),
          bad: '그림처럼 f(x) = 0 의 실근이 0(중근) 과 3 일 때, 근이 2개이므로 |f(x)| 는 두 곳에서 미분가능하지 않다고 답한다.',
          good: '근의 개수가 아니라 곡선이 <b>x축을 지나가는 곳</b>의 개수를 센다. 중근에서는 f' + PR + '(a) = 0 이라 |f(x)| 도 미분가능하다.' }
      ] },
    { id: 'glue', n: '두 식을 매끄럽게 잇는 조건', s: '뺀 식이 (x − a)² 을 인수로 가진다', ty: [], chk: [],
      gist: { f: X2GL(0), box: ['두 다항식을 x = a 에서 이어 미분가능하면', '뺀 식 = ' + sq('(x − a)') + ' × (다항식)'], t: ['값과 기울기를 따로 맞추지 않고 뺀 식을 한 번에 쓴다. 한쪽이 일차식이면 그 직선은 접선이다.'] },
      cards: [
        { k: 'see', h: '매끄럽게 이어진 두 식',
          t0: ['함수 g(x) 가 ' + NB('x &lt; 1') + ' 에서는 ' + X2 + ', ' + NB('x ≥ 1') + ' 에서는 ' + NB('−' + X2 + ' + 4x − 2') + ' 라 하자. x = 1 에서 두 식의 값이 1 로 같고, 접선의 기울기도 2 로 같다. 그래서 g(x) 는 x = 1 에서 미분가능하다. 단추를 눌러 오른쪽 식을 바꿔 보자.'],
          f: X2U2.glue, ctl: { k: 'tabs', o: ['매끄럽다', '꺾인다', '끊긴다'], v: 0 },
          cap: function (v) { return v === 2 ? '오른쪽 식이 ' + NB('−' + X2 + ' + 2x + 1') + ' 이면 x = 1 에서 왼쪽 식의 값은 1, 오른쪽 식의 값은 2 다. 뺀 식 ' + NB('−2' + X2 + ' + 2x + 1') + ' 은 x = 1 에서 0 이 아니어서 (x − 1) 을 인수로 갖지 않는다. 그래프가 끊긴다.' : v === 1 ? '오른쪽 식이 ' + NB('−' + X2 + ' + 2x') + ' 이면 x = 1 에서 두 식의 값은 모두 1 이지만, 접선의 기울기가 2 와 0 으로 다르다. 뺀 식은 ' + NB('−2x(x − 1)') + ' 이고 (x − 1) 이 한 번뿐이다. 그래프가 꺾인다.' : 'x = 1 에서 두 식의 값이 모두 1 이고 접선의 기울기도 모두 2 다. 붉은 점선이 두 곡선에 함께 접하는 직선이다.'; },
          t: ['처음의 두 식을 빼 보면 ' + NB('(−' + X2 + ' + 4x − 2) − ' + X2 + ' = −2' + sq('(x − 1)')) + ' 이다. <b>뺀 식이 ' + sq('(x − 1)') + ' 을 인수로 가진다.</b>', '까닭: x = 1 에서 두 식의 값이 같으면 뺀 식은 x = 1 에서 0 이다. 접선의 기울기도 같으면 뺀 식을 미분한 식도 x = 1 에서 0 이다. 다항식이 이 둘을 만족시키면 ' + sq('(x − 1)') + ' 으로 나누어떨어진다.'] },
        { k: 'rule', h: '잇는 조건과 인수',
          rows: [['x = a 에서 연속', '(x − a)'], ['x = a 에서 미분가능', sq('(x − a)')], ['x = a, x = b 에서 미분가능', sq('(x − a)') + sq('(x − b)')], ['한쪽이 일차식', '그 직선은 접선']], rh: ['조건', '뺀 식의 인수'],
          box: ['두 다항식 f(x), h(x) 를 x = a 에서 이어 미분가능하면', NB('h(x) − f(x) = ' + sq('(x − a)') + 'Q(x)') + ' (Q(x) 는 다항식)'],
          t: ['값과 기울기를 따로 맞추어 식 2개를 세우는 대신 뺀 식을 한 번에 쓴다. 차수와 최고차항의 계수를 알면 남은 다항식이 거의 정해진다.', '두 이차식을 이으면 뺀 식은 ' + NB('k' + sq('(x − a)')) + ' 꼴뿐이다. k 는 이차항의 계수의 차다.', '넷째 줄의 까닭: 한쪽이 일차식이면 그 직선은 x = a 인 점에서 곡선과 만나고, 기울기가 그 점에서 곡선에 그은 접선의 기울기와 같다. 곧 그 점에서 곡선에 그은 접선이다.'] },
        { k: 'walk', h: '이차식 두 개를 이을 때', q: '함수 ' + NB('g(x) = ' + XCS([[X2, '(x &lt; 1)'], ['−' + X2 + ' + ax + b', '(x ≥ 1)']])) + ' 가 실수 전체의 집합에서 미분가능할 때, g(3) 의 값은? (단, a, b 는 상수이다.)',
          steps: [[NB('(−' + X2 + ' + ax + b) − ' + X2 + ' = −2' + sq('(x − 1)')), '뺀 식은 이차항의 계수가 −2 이고 ' + sq('(x − 1)') + ' 을 인수로 가진다. 이런 식은 하나뿐이다.'],
            [NB('−' + X2 + ' + ax + b = ' + X2 + ' − 2' + sq('(x − 1)')), X2 + ' 을 옮긴다. a, b 를 구하지 않아도 오른쪽 식이 정해졌다.'],
            [NB('g(3) = 9 − 2 × 4 = 1'), 'x = 3 을 넣는다.']], a: '1',
          ask: ['a, b 의 값은?', NB(X2 + ' − 2' + sq('(x − 1)') + ' = −' + X2 + ' + 4x − 2') + ' 이므로 a = 4, b = −2 다.'] },
        { k: 'walk', h: '삼차함수에 직선을 이을 때', q: '최고차항의 계수가 1 인 삼차함수 f(x) 에 대하여 함수 ' + NB('g(x) = ' + XCS([['f(x)', '(x &lt; 1)'], ['3x − 1', '(x ≥ 1)']])) + ' 가 실수 전체의 집합에서 미분가능하다. ' + NB('f(0) = −3') + ' 일 때, f(3) 의 값은?',
          f: X2GL(2),
          steps: [[NB('f(x) − (3x − 1) = ' + sq('(x − 1)') + '(x − c)'), '뺀 식은 최고차항의 계수가 1 인 삼차식이고 ' + sq('(x − 1)') + ' 을 인수로 가진다. 남는 인수는 일차식 하나다.'],
            [NB('−3 + 1 = −c,') + ' ' + NB('c = 2'), 'x = 0 을 넣는다.'],
            [NB('f(3) = 4 × 1 + 8 = 12'), NB('f(x) = ' + sq('(x − 1)') + '(x − 2) + 3x − 1') + ' 에 x = 3 을 넣는다. 전개하지 않는다.']], a: '12',
          ask: ['직선 y = 3x − 1 과 곡선 y = f(x) 는 어떤 사이일까?', '직선은 x = 1 인 점에서의 접선이다. x = 2 인 점에서 곡선과 다시 만난다.'] },
        { k: 'trap', h: '값만 맞추고 잇는 실수',
          f: X2GL(1),
          bad: '함수 g(x) 가 ' + NB('x &lt; 1') + ' 에서 ' + X2 + ', ' + NB('x ≥ 1') + ' 에서 ' + NB('−' + X2 + ' + 2x') + ' 일 때, x = 1 에서 두 식의 값이 1 로 같으므로 미분가능하다고 본다.',
          good: '뺀 식은 ' + NB('(−' + X2 + ' + 2x) − ' + X2 + ' = −2x(x − 1)') + ' 이다. (x − 1) 이 한 번뿐이다. 연속이지만 x = 1 에서 꺾인다. 왼쪽 식의 기울기는 2, 오른쪽 식의 기울기는 0 이다. 미분가능하려면 ' + sq('(x − 1)') + ' 이 있어야 한다.' }
      ] },
    { id: 'ext', n: '한 구간의 식으로 이어 가는 함수', s: 'f(x + p) = f(x) + q 는 그래프를 옮겨 붙인다', ty: [], chk: [],
      gist: { f: X2EX(0), box: [NB('f(x + p) = f(x) + q'), 'x 의 값이 p 만큼 커질 때마다 함숫값이 q 만큼 커진다'], t: ['접선의 기울기는 옮겨도 그대로이고, 정적분은 구간을 p 만큼 옮길 때마다 q × (구간의 길이) 만큼 늘어난다.'] },
      cards: [
        { k: 'see', h: '옮겨 붙는 그래프',
          t0: ['함수 f(x) 가 0 ≤ x ≤ 2 에서 ' + NB('f(x) = ' + fr('1', '2') + X2) + ' 이고, 모든 실수 x 에 대하여 ' + NB('f(x + 2) = f(x) + 2') + ' 를 만족시킨다고 하자. 막대로 x 의 값을 골라 f(x) 를 구해 보자.'],
          f: X2U2.ext, ctl: { k: 'slide', min: 1, max: 6, step: 1, v: 5, name: 'x 의 값', lab: function (x) { return 'x = ' + x; } },
          cap: function (x) { var h = fr('1', '2'), e = ' 붉은 점선처럼 x 의 값이 2 줄 때마다 함숫값도 2 준다.'; return x === 1 ? 'x = 1 은 첫 구간 0 ≤ x ≤ 2 에 있다. 식에 바로 넣어 ' + NB('f(1) = ' + h) + ' 이다.' : x === 2 ? 'x = 2 는 첫 구간 0 ≤ x ≤ 2 에 있다. 식에 바로 넣어 ' + NB('f(2) = 2') + ' 다.' : x === 3 ? NB('f(3) = f(1) + 2') + ' 이고 ' + NB('f(1) = ' + h) + ' 이므로 ' + NB('f(3) = ' + fr('5', '2')) + ' 다.' + e : x === 4 ? NB('f(4) = f(2) + 2') + ' 이고 ' + NB('f(2) = 2') + ' 이므로 ' + NB('f(4) = 4') + ' 다.' + e : x === 5 ? NB('f(5) = f(3) + 2 = f(1) + 4') + ' 이고 ' + NB('f(1) = ' + h) + ' 이므로 ' + NB('f(5) = ' + fr('9', '2')) + ' 다.' + e : NB('f(6) = f(4) + 2 = f(2) + 4') + ' 이고 ' + NB('f(2) = 2') + ' 이므로 ' + NB('f(6) = 6') + ' 이다.' + e; },
          t: ['식 ' + NB('f(x + 2) = f(x) + 2') + ' 는 <b>x 의 값이 2 만큼 커지면 함숫값이 2 만큼 커진다</b>는 뜻이다. 0 ≤ x ≤ 2 에서의 그래프를 첫 토막이라 하면, 전체 그래프는 첫 토막을 x축의 방향으로 2 만큼, y축의 방향으로 2 만큼 평행이동하여 차례로 이어 붙인 것이다.', '그래서 함숫값은 첫 토막으로 데려와서 구한다. ' + NB('f(5) = f(3) + 2 = f(1) + 4 = ' + fr('9', '2')) + ' 이다.', '토막이 끊기지 않고 이어지는 것은 첫 토막의 두 끝이 ' + NB('f(2) = f(0) + 2') + ' 로 맞기 때문이다.'] },
        { k: 'rule', h: '옮길 때 달라지는 것과 그대로인 것',
          rows: [['함숫값', NB('f(x + np) = f(x) + nq')], ['기울기', NB('f' + PR + '(x + p) = f' + PR + '(x)')], ['정적분', '토막을 하나 옮길 때마다<br>q × (구간의 길이) 씩 늘어남'], ['연속일 조건', '첫 토막의 오른쪽 끝의 함숫값 = f(0) + q'], ['미분가능할 조건', '첫 토막의 양 끝의 기울기가 같음']], rh: [NB('f(x + p) = f(x) + q'), '쓰는 식'],
          box: [NB(XINT('a + p', 'b + p', 'f(x)') + ' = ' + XINT('a', 'b', 'f(x)') + ' + q(b − a)')],
          t: ['정적분의 까닭: 옮긴 토막은 y축의 방향으로 q 만큼 올라가 있다. 밑변의 길이가 b − a, 높이가 q 인 직사각형의 넓이만큼 더해진다.', '기울기의 까닭: 조건식의 양변을 미분하면 상수 q 가 사라진다.', '연속과 미분가능의 까닭: x = p 의 바로 오른쪽은 첫 토막의 왼쪽 끝을 옮겨 온 것이다. 함숫값은 f(0) + q 이고 접선의 기울기는 그대로다. 이것을 첫 토막의 오른쪽 끝과 맞춘다.', 'q = 0 이면 같은 토막이 되풀이된다. 정적분도 토막마다 같다.'] },
        { k: 'walk', h: '이음매에서 정하는 상수', q: '함수 f(x) 는 0 ≤ x &lt; 2 에서 ' + NB('f(x) = ' + X3 + ' + a' + X2 + ' + bx') + ' 이고, 모든 실수 x 에 대하여 ' + NB('f(x + 2) = f(x) + 4') + ' 를 만족시킨다. f(x) 가 실수 전체의 집합에서 미분가능할 때, f(1) 의 값은? (단, a, b 는 상수이다.)',
          f: X2EX(3),
          steps: [[NB('f(2) = f(0) + 4 = 4'), 'x = 2 는 첫 구간에 없다. 조건식에 x = 0 을 넣어 구한다.'],
            [NB('8 + 4a + 2b = 4'), 'x = 2 에서 연속이어야 한다. 첫 식에서 x 가 2 로 다가갈 때의 값이 f(2) 와 같다.'],
            [NB('12 + 4a + b = b'), 'x = 2 의 왼쪽 기울기는 첫 식의 도함수 ' + NB('3' + X2 + ' + 2ax + b') + ' 에 2 를 넣은 값이다. 오른쪽 기울기는 옮겨 온 토막의 시작, 곧 x = 0 에서의 기울기 b 다.'],
            ['a = −3, b = 4', '둘째 식에서 a 가 바로 나온다. 첫째 식에 넣어 b 를 구한다.'],
            [NB('f(1) = 1 − 3 + 4 = 2'), NB('f(x) = ' + X3 + ' − 3' + X2 + ' + 4x') + ' 에 1 을 넣는다.']],
          a: '2', ask: ['f(5) 의 값은?', '10. ' + NB('f(5) = f(1) + 4 × 2') + ' 다.'] },
        { k: 'walk', h: '한 토막씩 옮겨 더하는 정적분', q: '함수 f(x) 는 0 ≤ x ≤ 2 에서 ' + NB('f(x) = ' + X3 + ' − 3' + X2 + ' + 4x') + ' 이고, 모든 실수 x 에 대하여 ' + NB('f(x + 2) = f(x) + 4') + ' 를 만족시킨다. ' + XINT('0', '6', 'f(x)') + ' 의 값은?',
          f: X2EX(1),
          steps: [[XINT('0', '2', 'f(x)') + ' = 4', '첫 토막만 적분한다. ' + NB(fr('1', '4') + pw('x', '4') + ' − ' + X3 + ' + 2' + X2) + ' 에 2 를 넣으면 4 − 8 + 8 이다.'],
            [XINT('2', '4', 'f(x)') + ' = 4 + 4 × 2 = 12', '둘째 토막은 첫 토막을 y축의 방향으로 4 만큼 올린 것이다. 밑변의 길이가 2, 높이가 4 인 직사각형의 넓이 8 이 더해진다.'],
            [XINT('4', '6', 'f(x)') + ' = 12 + 8 = 20', '한 토막 더 옮기면 다시 8 이 더해진다.'],
            ['4 + 12 + 20 = 36', '세 토막의 값을 더한다. 구간마다 식을 새로 세우지 않는다.']],
          a: '36', ask: [XINT('0', '4', 'f(x)') + ' 의 값은?', '16. 4 + 12 다.'] },
        { k: 'trap', h: '끝 점의 값을 첫 식에 넣는 실수', f: X2EX(2),
          bad: '0 ≤ x &lt; 2 에서 ' + NB('f(x) = ' + X2 + ' + 1') + ' 이고 ' + NB('f(x + 2) = f(x) + 1') + ' 일 때, ' + NB('f(2) = ' + pw('2', '2') + ' + 1 = 5') + ' 로 구한다.',
          good: 'x = 2 는 첫 구간에 들어 있지 않다. ' + NB('f(2) = f(0) + 1 = 2') + ' 다. 이 함수는 x = 2 에서 끊겨 있다. 연속이라는 조건이 따로 있을 때에만 첫 식에 2 를 넣은 값과 f(2) 가 같아진다.' }
      ] },
    { id: 'cnt', n: '개수를 세는 함수', s: '불연속인 곳이 극값을 알려 준다', ty: [], chk: [],
      gist: { f: X2CNT(1), box: ['곡선 y = f(x) 와 직선 y = t 가 만나는 점의 개수 g(t) 가 불연속인 t 의 값은 f(x) 의 극값이다.'], t: ['삼차함수에서 g(t) 의 값은 차례로 1, 2, 3, 2, 1 이다.'] },
      cards: [
        { k: 'hook', h: 't 마다 개수를 적으면',
          t0: ['실수 t 에 대하여 곡선 ' + NB('y = ' + X3 + ' − 3x') + ' 와 직선 y = t 가 만나는 점의 개수를 g(t) 라 하자. 수능에서 자주 보는 꼴이다.'],
          f: X2CNT, ctl: { k: 'tabs', o: ['곡선과 직선', 'y = g(t) 의 그래프'], v: 0 },
          cap: function (v) { return v ? '가로축이 t 다. t = −2 와 t = 2 에서 값이 뛴다.' : '직선 y = t 를 위아래로 옮기면 곡선과 만나는 점의 개수가 달라진다. t = 3 이면 1개, t = 2 이면 2개, t = 0.8 이면 3개다.'; },
          t: ['g(t) 는 t &lt; −2 일 때 1, t = −2 일 때 2, −2 &lt; t &lt; 2 일 때 3, t = 2 일 때 2, t > 2 일 때 1 이다.', '함수 g(t) 는 <b>t = −2 와 t = 2 에서만 불연속</b>이다. 이 두 값은 f(x) 의 극솟값과 극댓값이다.'] },
        { k: 'rule', h: '거꾸로 읽는다',
          f: X2CNT(1),
          box: ['다항함수 f(x) 에 대하여 곡선 y = f(x) 와 직선 y = t 가 만나는 점의 개수를 g(t) 라 할 때,', 'g(t) 가 불연속인 t 의 값은 f(x) 의 극값이다.'],
          t: ['삼차함수의 문제가 “g(t) 는 t = 1 과 t = 5 에서만 불연속이다” 라고 말하면 “f(x) 의 극값은 1 과 5 다” 로 읽는다.', '삼차함수에서 극값 a 의 바로 아래와 바로 위에서 g(t) 의 값은 1 과 3 이고, g(a) = 2 다. 세 값이 모두 다르다.'] },
        { k: 'walk', h: '아는 것 3개를 잇는다', q: '최고차항의 계수가 1 인 삼차함수 f(x) 에 대하여 곡선 y = f(x) 와 직선 y = t 가 만나는 점의 개수를 g(t) 라 하자. 다음 조건을 만족시킬 때, f(1) 의 값은?<br>(가) 함수 f(x) 는 x = 0 에서 극댓값을 갖는다.<br>(나) 함수 g(t) 는 t = 1 과 t = 5 에서만 불연속이다.',
          steps: [['f(x) 의 극댓값은 5, 극솟값은 1', '(나) 를 옮긴다. g(t) 가 불연속인 t 의 값이 극값이다. 큰 쪽이 극댓값이다.'],
            [NB('f(x) − 5 = ' + X2 + '(x − ' + GAM + ')'), '(가) 에서 x = 0 일 때 극댓값 5 다. 직선 y = 5 가 x = 0 에서 접하고 x = ' + GAM + ' 에서 다시 만난다고 놓는다.'],
            ['극소인 점의 x좌표는 ' + fr('2' + GAM, '3'), '0 에서 ' + GAM + ' 까지를 2 : 1 로 나눈다.', X2FG.gam],
            [NB('5 − ' + fr('4' + pw(GAM, '3'), '27') + ' = 1'), '극솟값이 1 이다. ' + NB(X2 + '(x − ' + GAM + ')') + ' 에 ' + fr('2' + GAM, '3') + ' 를 넣으면 ' + NB('−' + fr('4' + pw(GAM, '3'), '27')) + ' 이다. ' + NB(pw(GAM, '3') + ' = 27') + ' 에서 ' + GAM + ' = 3 이다.'],
            ['f(1) = 5 + 1 × (−2) = 3', NB('f(x) = ' + X2 + '(x − 3) + 5') + ' 에 넣는다.']], a: '3',
          ask: ['앞에서 배운 것 가운데 무엇을 썼나?', '세 가지다. 불연속인 곳이 극값이라는 것, 조건을 인수로 옮기는 것, 2 : 1 비율이다. 어려운 문제는 새 내용이 아니라 아는 것 여러 개를 이은 것이다.'] },
        { k: 'trap', h: '접하는 순간의 개수를 잘못 세는 실수',
          f: X2FG.tbad,
          bad: '직선이 극대인 점을 지날 때 만나는 점이 3개라고 센다.',
          good: '극대인 점에서는 접한다. 접하는 점 1개와 다시 만나는 점 1개, 모두 2개다. g(t) 의 값은 t 가 커짐에 따라 1, 2, 3, 2, 1 로 바뀐다.' }
      ] },
    { id: 'comp', n: 'f(f(x)) 꼴의 방정식', s: '안쪽을 한 문자로 놓고 두 번 푼다', ty: [], chk: [],
      gist: { f: X2CP(0), box: ['바깥: X 의 값을 구한다', '안쪽: 직선 y = X 와 곡선이 만나는 점을 센다'], t: ['개수가 바뀌는 것은 X 의 값이 극값과 같을 때다.'] },
      cards: [
        { k: 'see', h: '안쪽을 한 문자로',
          t0: [NB('f(x) = ' + X2 + ' − 2') + ' 일 때 방정식 ' + NB('f(f(x)) = f(x)') + ' 를 풀어 보자. 안쪽의 f(x) 를 한 문자 X 로 놓으면 ' + NB('f(X) = X') + ' 다.'],
          f: X2CP(0),
          t: ['먼저 바깥을 푼다. ' + NB(sq('X') + ' − 2 = X') + ' 에서 ' + NB('X = 2') + ' 또는 ' + NB('X = −1') + ' 이다. 그림에서는 곡선과 직선 ' + NB('y = x') + ' 가 만나는 두 점의 y좌표다.', '다음에 안쪽을 푼다. ' + NB('f(x) = 2') + ' 에서 ' + NB('x = ±2,') + ' ' + NB('f(x) = −1') + ' 에서 ' + NB('x = ±1') + ' 이다. 그림에서는 직선 y = 2 와 직선 y = −1 이 곡선과 만나는 점이다.', '실근은 −2, −1, 1, 2 로 4개다.'] },
        { k: 'rule', h: '두 번에 나누어 푸는 차례',
          rows: [[NB('f(f(x)) = 0'), NB('f(X) = 0') + ' 의 실근'], [NB('f(f(x)) = f(x)'), NB('f(X) = X') + ' 의 실근'], [NB('f(f(x)) = k'), NB('f(X) = k') + ' 의 실근']], rh: ['방정식', 'X 의 값'],
          box: ['1. 바깥: X 의 값을 구한다', '2. 안쪽: 직선 y = X 와 곡선이 만나는 점을 센다'],
          t: ['실근의 개수는 직선 y = X 마다 센 개수를 더한 값이다. X 의 값이 다른 두 직선은 곡선 위의 같은 점을 지나지 않으므로 겹쳐 세는 일이 없다.', '개수는 X 의 값이 극값과 같아질 때 바뀐다. 그래서 X 의 값을 극댓값, 극솟값과 견주는 것이 전부다.'] },
        { k: 'walk', h: '기본 · 직선 세 개', q: '함수 ' + NB('f(x) = ' + X3 + ' − 3x') + ' 에 대하여 방정식 ' + NB('f(f(x)) = 0') + ' 의 서로 다른 실근의 개수는?',
          f: X2CP(1),
          steps: [[NB('f(X) = 0'), '안쪽의 f(x) 를 X 로 놓는다.'],
            [NB('X = 0,') + ' ' + NB('X = √3,') + ' ' + NB('X = −√3'), NB('X(' + sq('X') + ' − 3) = 0') + ' 이다. 직선 y = X 는 셋이다.'],
            ['극댓값 2, 극솟값 −2', NB('f' + PR + '(x) = 3(x + 1)(x − 1)') + ' 이다. ' + NB('f(−1) = 2,') + ' ' + NB('f(1) = −2') + ' 다.'],
            ['직선마다 3개', '0, √3, −√3 은 모두 −2 와 2 사이에 있다. t 가 극솟값과 극댓값 사이에 있으면 직선 y = t 는 곡선과 세 점에서 만난다.'],
            ['3 × 3 = 9', '세 직선은 X 의 값이 서로 달라 겹치는 실근이 없다.']], a: '9',
          ask: ['방정식 ' + NB('f(f(x)) = 2') + ' 의 서로 다른 실근의 개수는?', '5 다. ' + NB('f(X) = 2') + ' 의 실근은 ' + NB('X = −1') + ' 과 ' + NB('X = 2') + ' 다. 직선 ' + NB('y = −1') + ' 은 곡선과 세 점에서 만나고, ' + NB('y = 2') + ' 는 극대인 점에서 접해 두 점에서 만난다.'] },
        { k: 'walk', h: '고난도 · 개수에서 거꾸로', q: '양수 c 와 함수 ' + NB('f(x) = ' + X2 + ' − c') + ' 에 대하여 방정식 ' + NB('f(f(x)) = 0') + ' 의 서로 다른 실근의 개수가 3 일 때, c 의 값은?',
          f: X2U2.comp, ctl: { k: 'tabs', o: ['c = 0.25', 'c = 1', 'c = 4'], v: 2 },
          cap: function (v) { return v === 0 ? 'c = 0.25 이면 직선 y = 0.5 는 포물선과 두 점에서 만나고, 직선 y = −0.5 는 꼭짓점 (0, −0.25) 보다 아래에 있어 만나지 않는다. 실근은 2개다.' : v === 1 ? 'c = 1 이면 직선 y = 1 은 포물선과 두 점에서 만나고, 직선 y = −1 은 꼭짓점 (0, −1) 을 지나 한 점에서만 만난다. 실근은 3개다.' : 'c = 4 이면 직선 y = 2 도 직선 y = −2 도 포물선과 두 점에서 만난다. 꼭짓점 (0, −4) 가 직선 y = −2 보다 아래에 있기 때문이다. 실근은 4개다.'; },
          steps: [[NB('X = √c') + ' 또는 ' + NB('X = −√c'), NB('f(X) = 0') + ' 을 푼다. 직선 y = X 는 둘이다.'],
            ['직선 ' + NB('y = √c') + ': 2개', '포물선의 꼭짓점의 y좌표는 −c 로 음수다. √c 는 양수이므로 직선 ' + NB('y = √c') + ' 는 언제나 포물선과 두 점에서 만난다.'],
            ['직선 ' + NB('y = −√c') + ': 1개', '모두 3개가 되려면 나머지 직선이 포물선과 한 점에서만 만나야 한다. x축에 평행한 직선이 포물선과 한 점에서만 만나는 것은 꼭짓점을 지날 때뿐이다.'],
            [NB('−√c = −c'), '직선 ' + NB('y = −√c') + ' 가 꼭짓점 (0, −c) 를 지난다.'],
            [NB('c = 1'), '양변을 제곱하면 ' + NB('c = ' + sq('c')) + ' 이다. c 는 양수이므로 1 이다.']], a: '1',
          ask: ['이때 세 실근은?', '0, √2, −√2 다. ' + NB('f(x) = −1') + ' 에서 ' + NB('x = 0,') + ' ' + NB('f(x) = 1') + ' 에서 ' + NB('x = ±√2') + ' 다. 그림의 세 점이다.'] },
        { k: 'trap', h: '바깥만 풀고 멈추는 실수',
          f: X2CP(0),
          bad: NB('f(x) = ' + X2 + ' − 2') + ' 일 때 ' + NB('f(f(x)) = f(x)') + ' 를 ' + NB('f(X) = X') + ' 로 바꿔 ' + NB('X = 2, −1') + ' 을 구하고, 이것을 답으로 적는다. 실근이 2개라고 한다.',
          good: 'X 는 x 가 아니라 f(x) 의 값이다. 2 와 −1 은 f(x) 가 가져야 하는 값일 뿐이다. ' + NB('f(x) = 2') + ' 와 ' + NB('f(x) = −1') + ' 을 한 번 더 풀어야 x 가 나온다. 실근은 −2, −1, 1, 2 로 4개다.' }
      ] },
    { id: 'incr', n: '구간에서 증가하는 조건', s: '도함수의 그래프에서 구간 부분만 본다', ty: [], chk: [],
      gist: { f: X2IN(0), box: ['구간에서 증가: 그 구간에서 ' + NB('f' + PR + '(x) ≥ 0'), '구간에서 감소: 그 구간에서 ' + NB('f' + PR + '(x) ≤ 0')], t: ['판별식은 실수 전체에서 증가할 때만 쓴다. 구간이 주어지면 그 구간에서 도함수의 최솟값이나 최댓값을 본다.'] },
      cards: [
        { k: 'see', h: '구간에서만 보는 도함수',
          t0: ['함수 ' + NB('f(x) = ' + X3 + ' − 3' + X2 + ' + ax') + ' 가 구간 2 ≤ x ≤ 4 에서 증가하도록 하는 실수 a 의 값의 범위를 구해 보자. 그림은 ' + NB('y = f' + PR + '(x)') + ' 의 그래프이고, 굵은 선이 구간 2 ≤ x ≤ 4 다. 막대로 a 의 값을 바꿔 보자.'],
          f: X2U2.incr, ctl: { k: 'slide', min: -3, max: 3, step: 1, v: 0, name: 'a 의 값', lab: function (a) { return 'a = ' + X2N(a); } },
          cap: function (a) { var F = 'f' + PR; return a < 0 ? 'a = ' + X2N(a) + ' 이면 ' + NB(F + '(2) = ' + X2N(a) + ' &lt; 0') + ' 이다. 붉게 칠한 부분에서 ' + NB(F + '(x) &lt; 0') + ' 이라 f(x) 는 그곳에서 감소한다.' : a === 0 ? 'a = 0 이면 ' + NB(F + '(2) = 0') + ' 이고, 구간의 나머지에서는 ' + NB(F + '(x) &gt; 0') + ' 이다. f(x) 는 구간 2 ≤ x ≤ 4 에서 증가한다. 여기가 경계다.' : 'a = ' + a + ' 이면 구간에서 ' + F + '(x) 의 가장 작은 값이 ' + NB(F + '(2) = ' + a) + ' ' + (a === 2 ? '다' : '이다') + '. 구간에서 ' + NB(F + '(x) &gt; 0') + ' 이므로 f(x) 는 증가한다.'; },
          t: [NB('f' + PR + '(x) = 3' + X2 + ' − 6x + a = 3' + sq('(x − 1)') + ' + a − 3') + ' 이다. <b>구간 2 ≤ x ≤ 4 에서</b> ' + NB('f' + PR + '(x) ≥ 0') + ' 이면 된다. 구간 밖에서는 음수이어도 상관없다.', '포물선의 축 x = 1 이 구간의 왼쪽에 있다. 그래서 구간에서 f' + PR + '(x) 의 값은 계속 커지고, 가장 작은 값은 왼쪽 끝의 ' + NB('f' + PR + '(2) = a') + ' 다.', '답은 a ≥ 0 이다. 그림처럼 a = 0 이면 구간의 왼쪽 끝에서 도함수의 값이 꼭 0 이다.'] },
        { k: 'rule', h: '구간과 도함수의 부호',
          rows: [['실수 전체에서 증가', '모든 x 에서 f' + PR + '(x) ≥ 0<br>이차식이면 판별식 D ≤ 0'], ['구간에서 증가', '구간에서 f' + PR + '(x) 의 최솟값이 0 이상'], ['구간에서 감소', '구간에서 f' + PR + '(x) 의 최댓값이 0 이하'], ['감소하는 구간이 α ≤ x ≤ β', NB('f' + PR + '(α) = 0,') + ' ' + NB('f' + PR + '(β) = 0')]], rh: ['조건', '식'],
          box: ['f' + PR + '(x) 의 그래프가 아래로 볼록한 포물선일 때', 'a ≤ x ≤ b 에서 감소: ' + NB('f' + PR + '(a) ≤ 0,') + ' ' + NB('f' + PR + '(b) ≤ 0')],
          t: ['아래로 볼록한 포물선은 두 끝에서 0 이하이면 그 사이에서도 0 이하다. 그래서 감소 조건은 끝 값 두 개로 끝난다.', '증가 조건에서는 최솟값이 어디서 생기는지 본다. 축이 구간 안에 있으면 꼭짓점, 밖에 있으면 축에 가까운 끝이다.', '「구간 a ≤ x ≤ b 에서 감소한다」 와 「감소하는 구간이 a ≤ x ≤ b 다」 는 다른 말이다. 앞의 것은 부등식 두 개이고, 뒤의 것은 ' + NB('f' + PR + '(x) = 0') + ' 의 두 근이 a, b 라는 등식이다.'] },
        { k: 'walk', h: '기본 · 끝 값 두 개로 끝나는 감소 조건', q: '함수 ' + NB('f(x) = ' + X3 + ' − 3' + X2 + ' + ax + 1') + ' 이 닫힌구간 [−1, 2] 에서 감소하도록 하는 실수 a 의 최댓값은?',
          steps: [[NB('f' + PR + '(x) = 3' + X2 + ' − 6x + a'), '구간 −1 ≤ x ≤ 2 에서 ' + NB('f' + PR + '(x) ≤ 0') + ' 이면 된다.'],
            [NB('f' + PR + '(−1) ≤ 0,') + ' ' + NB('f' + PR + '(2) ≤ 0'), '아래로 볼록한 포물선이므로 두 끝만 본다.'],
            ['a ≤ −9, a ≤ 0', NB('f' + PR + '(−1) = 9 + a') + ', ' + NB('f' + PR + '(2) = a') + ' 다.'],
            ['a ≤ −9', '두 조건을 모두 만족시키는 범위다. 그림은 a = −9 일 때의 ' + NB('y = f' + PR + '(x)') + ' 의 그래프다.', X2IN(1)]], a: '−9',
          ask: ['a = −9 일 때 f(x) 가 감소하는 구간은?', NB('f' + PR + '(x) = 3(x + 1)(x − 3)') + ' 이므로 −1 ≤ x ≤ 3 이다. 주어진 구간 [−1, 2] 를 덮는다.'] },
        { k: 'walk', h: '고난도 · 감소하는 구간이 덮어야 하는 구간', q: '함수 ' + NB('f(x) = ' + X3 + ' − 3a' + X2 + ' + 3(' + sq('a') + ' − 1)x') + ' 가 닫힌구간 [1, 2] 에서 감소하도록 하는 실수 a 의 최댓값과 최솟값의 합은?',
          steps: [[NB('f' + PR + '(x) = 3(x − a + 1)(x − a − 1)'), NB('f' + PR + '(x) = 3' + X2 + ' − 6ax + 3(' + sq('a') + ' − 1)') + ' 을 인수분해한다. ' + NB('3{' + sq('(x − a)') + ' − 1}') + ' 로 보면 쉽다.'],
            ['감소하는 구간: a − 1 ≤ x ≤ a + 1', NB('f' + PR + '(x) ≤ 0') + ' 인 x 의 값의 범위다. 길이가 2 인 구간이 a 의 값에 따라 움직인다.', X2IN(2)],
            ['a − 1 ≤ 1, 2 ≤ a + 1', '이 구간이 굵은 선으로 그린 [1, 2] 를 덮어야 한다.'],
            ['1 ≤ a ≤ 2', '최솟값은 1, 최댓값은 2 다.'],
            ['1 + 2 = 3', '']], a: '3',
          ask: ['닫힌구간 [1, 3] 에서 감소하도록 하는 a 의 값은?', 'a − 1 ≤ 1, 3 ≤ a + 1 에서 a = 2 하나뿐이다. 두 구간의 길이가 2 로 같아 꼭 겹칠 때만 된다.'] },
        { k: 'trap', h: '구간이 있는데 판별식을 쓰는 실수',
          f: X2IN(3),
          bad: NB('f(x) = ' + X3 + ' − 3' + X2 + ' + ax') + ' 가 구간 2 ≤ x ≤ 4 에서 증가할 조건을 ' + NB('f' + PR + '(x) = 3' + X2 + ' − 6x + a') + ' 의 판별식으로 구한다. ' + NB('9 − 3a ≤ 0') + ' 에서 a ≥ 3 이라고 답한다.',
          good: '판별식은 <b>모든 실수 x</b> 에서 ' + NB('f' + PR + '(x) ≥ 0') + ' 일 조건이다. 여기서는 구간 2 ≤ x ≤ 4 에서만 0 이상이면 된다. 그림은 a = 1 일 때의 ' + NB('y = f' + PR + '(x)') + ' 의 그래프다. x = 1 가까이에서는 음수이지만 굵은 선으로 그린 구간에서는 양수라 f(x) 는 그 구간에서 증가한다. 옳은 조건은 ' + NB('f' + PR + '(2) = a ≥ 0') + ' 이다.' }
      ] },
    { id: 'under', n: '곡선 아래에 머무는 직선', s: '경계는 접할 때다', ty: [], chk: [],
      gist: { f: X2UN(0), box: ['모든 x 에서 f(x) ≥ (직선) 이면 직선이 곡선의 아래쪽에 머문다', '직선을 움직이면 곡선에 접하는 순간이 경계다', '평행하게 움직이면 기울기가 같은 접선, 한 점을 지나며 돌면 그 점에서 그은 접선'], t: ['접점이 주어진 범위 안에 있는지 꼭 확인한다. 밖에 있으면 범위의 끝에서 걸린다.'] },
      cards: [
        { k: 'see', h: '직선을 밀어 보면',
          t0: ['x ≥ 0 인 모든 실수 x 에 대하여 부등식 ' + NB(X3 + ' ≥ 3(x − k)') + ' 가 성립하도록 하는 실수 k 의 값의 범위를 구해 보자.'],
          f: X2U2.push, ctl: { k: 'slide', min: 0, max: 4, step: 1, v: 2, name: '직선이 x축과 만나는 점의 x좌표 k', lab: function (i) { return 'k = ' + [0, fr('1', '3'), fr('2', '3'), 1, fr('4', '3')][i]; } },
          cap: function (i) { var K = ['0', fr('1', '3'), fr('2', '3'), '1', fr('4', '3')][i], no = ' 부등식이 성립하지 않는다.'; return 'k = ' + K + ' 이면 ' + (i === 0 ? '직선은 ' + NB('y = 3x') + ' 다. ' + NB('0 &lt; x &lt; √3') + ' 에서 직선이 곡선 ' + NB('y = ' + X3) + ' 보다 위에 있다. 붉은 굵은 선이 그 부분이다.' + no : i === 1 ? '직선은 ' + NB('y = 3x − 1') + ' 이다. 곡선 ' + NB('y = ' + X3) + ' 과 두 점에서 만나고, 그 사이에서 곡선보다 위에 있다. 붉은 굵은 선이 그 부분이다.' + no : i === 2 ? '직선 ' + NB('y = 3x − 2') + ' 는 점 (1, 1) 에서 곡선 ' + NB('y = ' + X3) + ' 에 접한다. x ≥ 0 에서 곡선보다 위로 올라오지 않으므로 부등식이 성립한다. 여기가 경계다.' : '직선 ' + NB('y = 3x − ' + i) + (i === 3 ? ' 은' : ' 는') + ' x ≥ 0 에서 곡선 ' + NB('y = ' + X3) + ' 과 만나지 않고 곡선보다 아래에 있다. 부등식이 성립한다.'); },
          t: ['직선 ' + NB('y = 3(x − k)') + ' 는 기울기가 3 이고 x축과 점 (k, 0) 에서 만난다. k 가 커지면 오른쪽으로, 작아지면 왼쪽으로 평행하게 움직인다.', '부등식이 성립한다는 것은 x ≥ 0 에서 <b>직선이 곡선보다 위로 올라오지 않는다</b>는 뜻이다. 오른쪽 멀리 있는 직선은 곡선 아래에 있다. 왼쪽으로 밀면 어느 순간 곡선에 닿고, 더 밀면 곡선을 뚫고 올라온다. 막대로 k 의 값을 바꿔 직선을 밀어 보자.', '닿는 순간이 바로 접할 때다. 그래서 <b>기울기가 3 인 접선</b>만 구하면 k 의 경계가 나온다.'] },
        { k: 'rule', h: '직선이 움직이는 두 가지 방식',
          rows: [['평행하게 움직인다<br>' + NB('y = m(x − k)'), '기울기가 m 인 접선<br>' + NB('f' + PR + '(t) = m')], ['한 점 (p, q) 를 지나며 돈다<br>' + NB('y = m(x − p) + q'), '점 (p, q) 에서 그은 접선<br>' + NB('f(t) − q = f' + PR + '(t)(t − p)')], ['식으로만 풀 때', '두 식을 뺀 함수의<br>최솟값이 0 이상']], rh: ['직선', '경계를 찾는 법'],
          t: ['두 방법은 같은 것을 다르게 본 것이다. 뺀 함수의 최솟값이 꼭 0 이 되는 순간이 곡선과 직선이 접하는 순간이다.', 'x ≤ k 에서 0 이고 x &gt; k 에서 ' + NB('m(x − k)') + ' 인, x축에서 꺾여 올라가는 함수도 같다. 꺾이는 점 k 를 움직이면 평행하게 움직이는 직선이다.', '그림으로 경계를 찾은 다음에는 부등호의 방향을 정한다. 직선을 어느 쪽으로 밀어야 곡선에서 멀어지는지 보면 된다.'] },
        { k: 'walk', h: '기본 · 평행하게 움직이는 직선', q: 'x ≥ 0 인 모든 실수 x 에 대하여 부등식 ' + NB(X3 + ' ≥ 3(x − k)') + ' 가 성립하도록 하는 실수 k 의 최솟값은?',
          steps: [[NB('3' + sq('t') + ' = 3'), '기울기가 3 인 접선의 접점을 찾는다. ' + NB('f(x) = ' + X3) + ' 에서 ' + NB('f' + PR + '(t) = 3' + sq('t')) + ' 이다.'],
            ['t = 1, 접점 (1, 1)', 't ≥ 0 이다.'],
            [NB('y = 3(x − 1) + 1 = 3(x − ' + fr('2', '3') + ')'), '접선의 식을 ' + NB('y = 3(x − k)') + ' 꼴로 고친다.', X2UN(0)],
            [NB('k ≥ ' + fr('2', '3')), '직선을 오른쪽으로 밀수록 곡선에서 멀어진다. 그래서 k 는 경계보다 크거나 같다.']], a: fr('2', '3'),
          ask: ['식으로 확인하면?', NB('h(x) = ' + X3 + ' − 3x + 3k') + ' 는 x ≥ 0 에서 x = 1 일 때 가장 작고 그 값은 ' + NB('3k − 2') + ' 다. ' + NB('3k − 2 ≥ 0') + ' 에서 같은 답이 나온다.'] },
        { k: 'walk', h: '고난도 · 한 점을 지나며 도는 직선', q: 'x ≥ 0 인 모든 실수 x 에 대하여 부등식 ' + NB(X3 + ' + 2 ≥ mx') + ' 가 성립하도록 하는 실수 m 의 최댓값은?',
          steps: [['접점의 x좌표를 t 로 놓기', '직선 ' + NB('y = mx') + ' 는 원점을 지나며 돈다. 기울기 m 을 키우면 곡선 ' + NB('y = ' + X3 + ' + 2') + ' 에 접하는 순간이 온다.', X2UN(1)],
            [NB(pw('t', '3') + ' + 2 = 3' + sq('t') + ' × t'), '접선이 원점을 지난다. 그래서 접점의 y좌표 ' + NB(pw('t', '3') + ' + 2') + ' 가 (접선의 기울기) × t 와 같다.'],
            ['t = 1', NB('2' + pw('t', '3') + ' = 2') + ' 다.'],
            ['접선의 기울기 3', NB('3' + sq('t')) + ' 에 t = 1 을 넣는다.'],
            ['m ≤ 3', '기울기가 3 보다 크면 직선이 곡선을 뚫고 올라온다. 3 이하이면 곡선 아래에 머문다.']], a: '3',
          ask: ['x 의 범위가 실수 전체이면?', 'x 가 음수 쪽으로 멀리 가면 ' + X3 + ' 이 mx 보다 훨씬 빨리 작아진다. 어떤 m 에서도 부등식이 깨진다. 그래서 이런 문제에는 x 의 범위가 함께 주어진다.'] },
        { k: 'walk', h: '고난도 · 두 그래프 사이에 낀 함수', q: '최고차항의 계수가 1 인 삼차함수 f(x) 가 f(0) = −2 이고, 모든 양의 실수 x 에 대하여 ' + NB('3x − 3 ≤ f(x) ≤ ' + X3 + ' − 1') + ' 을 만족시킨다. f(2) 의 값은?',
          steps: [['f(1) = 0', '아래쪽 직선과 위쪽 곡선이 만나는 곳을 먼저 찾는다. x = 1 을 넣으면 ' + NB('0 ≤ f(1) ≤ 0') + ' 이다. 그림에서 초록 직선이 ' + NB('y = 3x − 3') + ', 파란 곡선이 ' + NB('y = ' + X3 + ' − 1') + ' 이고 둘은 점 (1, 0) 에서 만난다. 그 사이에 낀 붉은 곡선도 이 점을 지난다.', X2UN(3)],
            [NB('f' + PR + '(1) = 3'), NB('g(x) = f(x) − (3x − 3)') + ' 이라 하면 x &gt; 0 에서 ' + NB('g(x) ≥ 0') + ' 이고 ' + NB('g(1) = 0') + ' 이다. g(x) 는 x = 1 에서 가장 작은 값을 가지므로 그곳에서 극소이고 ' + NB('g' + PR + '(1) = 0') + ' 이다. ' + NB('g' + PR + '(x) = f' + PR + '(x) − 3') + ' 이다.'],
            [NB('f(x) = ' + X3 + ' + a' + X2 + ' + bx − 2'), 'f(0) = −2 이기 때문이다. ' + NB('f(1) = 0') + ' 에서 ' + NB('a + b = 1') + ', ' + NB('f' + PR + '(1) = 3') + ' 에서 ' + NB('3 + 2a + b = 3') + ' 이다.'],
            ['a = −1, b = 2', '두 식을 빼면 a = −1 이다.'],
            ['두 부등식 확인', NB('f(x) − (3x − 3) = ' + pw('(x − 1)', '2') + '(x + 1)') + ' 이고 ' + NB('(' + X3 + ' − 1) − f(x) = ' + pw('(x − 1)', '2')) + ' 이다. x &gt; 0 에서 둘 다 0 이상이다.'],
            ['f(2) = 6', NB('8 − 4 + 4 − 2') + ' 를 계산한다.']], a: '6',
          ask: ['위쪽 곡선이 없다면?', '아래쪽 직선만으로는 f(1) 이 0 보다 클 수도 있어서 값을 정할 수 없다. 위와 아래가 <b>한 점에서 만나야</b> 그 점에서 함숫값이 정해지고, 그 점에서의 미분계수도 정해진다. 그래서 두 그래프가 만나는 점부터 찾는다.'] },
        { k: 'trap', h: '접점이 범위 밖에 있을 때',
          f: X2UN(2),
          bad: 'x ≥ 2 인 모든 실수 x 에 대하여 ' + NB(X3 + ' ≥ 3(x − k)') + ' 가 성립할 조건을 구하면서, 기울기가 3 인 접선의 접점 x = 1 을 그대로 써서 ' + NB('k ≥ ' + fr('2', '3')) + ' 라고 답한다.',
          good: '접점 x = 1 은 범위 x ≥ 2 밖에 있다. 범위 안에서는 곡선이 직선보다 빨리 올라가므로 <b>범위의 끝 x = 2</b> 에서만 확인하면 된다. ' + NB('8 ≥ 3(2 − k)') + ' 에서 ' + NB('k ≥ −' + fr('2', '3')) + ' 다. 그림의 초록 직선이 점 (2, 8) 을 지나는 경계이고, 빨간 점선은 범위 밖에서 접하는 직선이다.' }
      ] },
    { id: 'tann', n: '삼차함수의 그래프에 그은 접선의 개수', s: '곡선과 변곡점에서의 접선 사이면 3개', ty: [], chk: [],
      gist: { f: X2TN(0), box: ['곡선과 변곡점에서의 접선 사이: 3개', '곡선 위 또는 변곡점에서의 접선 위: 2개', '그 밖: 1개'], t: ['점의 x좌표를 곡선의 식과 변곡점에서의 접선의 식에 넣은 두 값만 구하면 된다.'] },
      cards: [
        { k: 'see', h: '접선이 3개인 점의 위치',
          t0: ['직선 x = 2 위의 점 (2, k) 에서 곡선 ' + NB('y = ' + X3 + ' − 3x') + ' 에 접선을 긋는다. 그을 수 있는 접선의 개수는 k 의 값에 따라 1, 2, 3 으로 달라진다.'],
          f: X2TN(0),
          t: ['점이 <b>곡선과 변곡점에서의 접선 사이</b>에 있으면 3개다. 곡선 위나 그 접선 위에 있으면 2개, 그 밖이면 1개다.', '이 곡선의 변곡점은 (0, 0) 이고 변곡점에서의 접선은 y = −3x 다. x = 2 일 때 곡선 위의 점의 y좌표는 2, 이 접선 위의 점의 y좌표는 −6 이다. 그래서 ' + NB('−6 &lt; k &lt; 2') + ' 일 때 3개다.'] },
        { k: 'see', h: '실제로 그어 본 접선',
          t0: ['점 (2, k) 의 y좌표 k 를 바꾸어 가며 곡선 ' + NB('y = ' + X3 + ' − 3x') + ' 에 접선을 실제로 그어 본다. 빨간 점이 접선을 긋기 시작하는 점이고 초록 점이 접점이다.'],
          f: function (v) { return X2TN(4 + v); }, ctl: { k: 'tabs', o: ['k = −2', 'k = 2', 'k = 4'], v: 0 },
          t: function (v) { return v === 1 ? ['점 (2, 2) 는 곡선 위에 있다. 접선은 2개다. 하나는 이 점에서 곡선에 접한다. 다른 하나는 x좌표가 −1 인 점에서 접하고 나서 이 점을 지나간다.', '곡선 위의 점이어도 접선이 하나가 아니다.']
            : v === 2 ? ['점 (2, 4) 는 곡선보다 위에 있다. 곡선과 변곡점에서의 접선 사이를 벗어났으므로 접선은 1개뿐이다.', 'x &gt; 0 인 부분에서 이 곡선의 접선은 곡선보다 위로 올라가지 못한다. 점 (2, 4) 는 곡선보다 위에 있으므로 이 부분에 접하는 직선은 이 점을 지날 수 없다. x &lt; 0 인 부분에 접하는 직선 하나만 남는다.']
            : ['x = 2 일 때 곡선 위의 점은 (2, 2), 변곡점에서의 접선 위의 점은 (2, −6) 이다. 점 (2, −2) 는 이 두 점 사이에 있다. 접선은 3개다. 세 직선이 모두 빨간 점을 지나고, 저마다 다른 점에서 곡선에 접한다.', '접점의 x좌표는 ' + NB('1 − ' + rt('3')) + ', 1, ' + NB('1 + ' + rt('3')) + ' 이다. 가운데 접선은 극소인 점 (1, −2) 에서 접하는 직선 y = −2 다.']; } },
        { k: 'rule', h: '접점의 x좌표 t 의 방정식',
          rows: [['곡선과 변곡점에서의 접선 사이', '3'], ['곡선 위, 변곡점에서의 접선 위', '2'], ['그 밖', '1']], rh: ['점 (p, k) 의 자리', '접선의 개수'],
          box: ['접점을 (t, f(t)) 로 놓으면 ' + NB('k = f(t) + f' + PR + '(t)(p − t)'), '이 식의 우변을 g(t) 라 한다', NB('g(t) = f(t) + f' + PR + '(t)(p − t)'), 'g(t) 는 t = p 와 변곡점의 x좌표에서 극값을 가진다'],
          t: ['식이 나오는 까닭: 점 (p, k) 에서 곡선 y = f(x) 에 접선을 긋는다. 접점의 x좌표를 t 라 하면 접선은 ' + NB('y = f' + PR + '(t)(x − t) + f(t)') + ' 다. 이 직선이 점 (p, k) 를 지나므로 x = p, y = k 를 넣은 것이 상자의 첫 줄이다.', 'p 는 정해진 수이므로 우변은 t 만의 식이다. 이것이 g(t) 다. 방정식 g(t) = k 를 만족시키는 t 하나마다 접점이 하나, 접선이 하나다. 그래서 <b>접선의 개수는 y = g(t) 의 그래프와 직선 y = k 가 만나는 점의 개수</b>다.', 'g(t) 가 극값을 갖는 곳: g(t) 를 미분하면 ' + NB('f' + PR + '(t)') + ' 가 서로 지워지고 ' + NB('(p − t) × (f' + PR + '(t) 를 한 번 더 미분한 식)') + ' 이 남는다. 이 식이 0 이 되는 곳이 t = p 와 변곡점의 x좌표다.', '두 극값 가운데 g(p) 는 f(p), 곧 x = p 일 때 곡선 위의 점의 y좌표다. 다른 하나는 x = p 일 때 변곡점에서의 접선 위의 점의 y좌표다. k 가 두 극값 사이에 있으면 세 점에서 만나므로 접선이 3개이고, 이것이 표의 첫 줄이다.', '변곡점 자신에서는 1개다. p 가 변곡점의 x좌표와 같으면 g(t) 는 극값이 없어 k 의 값에 관계없이 1개다.'] },
        { k: 'walk', h: '접선이 3개가 되는 k', q: '점 (2, k) 에서 곡선 ' + NB('y = ' + X3 + ' − 3x') + ' 에 그을 수 있는 접선의 개수가 3 이 되도록 하는 정수 k 의 개수는?',
          f: X2TN(0),
          steps: [[NB('k = ' + pw('t', '3') + ' − 3t + (3' + sq('t') + ' − 3)(2 − t)'), '접점의 x좌표를 t 로 놓는다. 접선 ' + NB('y = (3' + sq('t') + ' − 3)(x − t) + ' + pw('t', '3') + ' − 3t') + ' 가 점 (2, k) 를 지난다.'],
            [NB('k = −2' + pw('t', '3') + ' + 6' + sq('t') + ' − 6'), '정리한다. 이 방정식의 서로 다른 실근 t 의 개수가 접선의 개수다.'],
            [NB('g' + PR + '(t) = −6t(t − 2)'), '우변을 g(t) 라 하고 그래프를 그린다. t = 0, t = 2 에서 극값을 가진다.', X2TN(2)],
            [NB('g(0) = −6,') + ' ' + NB('g(2) = 2'), '극솟값과 극댓값이다.'],
            [NB('−6 &lt; k &lt; 2'), '직선 y = k 가 그래프와 세 점에서 만나는 범위다. 정수 k 는 −5 부터 1 까지다.']], a: '7',
          ask: ['계산하지 않고 −6 과 2 를 얻으려면?', 'x = 2 를 곡선의 식에 넣으면 2 다. 변곡점 (0, 0) 에서의 접선 y = −3x 에 넣으면 −6 이다.'] },
        { k: 'walk', h: '접선이 2개가 되는 k', q: '점 (0, k) 에서 곡선 ' + NB('y = ' + X3 + ' − 3' + X2 + ' + 4') + ' 에 그을 수 있는 접선의 개수가 2 가 되도록 하는 모든 실수 k 의 값의 합은?',
          steps: [['변곡점은 (1, 2)', NB('3' + X2 + ' − 6x') + ' 를 한 번 더 미분하면 6x − 6 이다. 0 이 되는 x = 1 이 변곡점의 x좌표다.'],
            ['변곡점에서의 접선: ' + NB('y = −3x + 5'), 'x = 1 에서 기울기가 3 − 6 = −3 이고 점 (1, 2) 를 지난다.'],
            ['x = 0 일 때 곡선 위의 점 (0, 4), 접선 위의 점 (0, 5)', '점 (0, k) 는 y축 위에 있다. 곡선의 식과 변곡점에서의 접선의 식에 x = 0 을 넣는다.', X2TN(3)],
            ['k = 4 또는 k = 5', '접선이 2개인 것은 점이 곡선 위에 있을 때와 변곡점에서의 접선 위에 있을 때다.']], a: '9',
          ask: ['접선이 3개가 되는 k 의 범위는?', NB('4 &lt; k &lt; 5') + ' 다. 이 범위에 정수는 없다.'] },
        { k: 'trap', h: '곡선 위의 점이면 접선이 하나라고 보는 실수',
          f: X2TN(1),
          bad: '점 (2, 2) 는 곡선 ' + NB('y = ' + X3 + ' − 3x') + ' 위에 있으므로, 이 점에서 그을 수 있는 접선은 그 점에서의 접선 하나뿐이라고 본다.',
          good: '2개다. 다른 점에서 접하면서 (2, 2) 를 지나는 직선이 하나 더 있다. ' + NB('−2' + pw('t', '3') + ' + 6' + sq('t') + ' − 6 = 2') + ' 를 풀면 ' + NB(sq('(t − 2)') + '(t + 1) = 0') + ' 이라 t = 2, t = −1 이다. ‘곡선 위의 점에서의 접선’ 과 ‘점에서 곡선에 그은 접선’ 은 다르다.' }
      ] },
    { id: 'area', n: '넓이 공식', s: '6분의 1, 12분의 1', ty: [], chk: [],
      gist: { box: ['포물선과 직선, 또는 포물선과 포물선: ' + NB('S = ' + fr('|a|', '6') + pw('(β − α)', '3')), '삼차함수의 그래프와 접선: ' + NB('S = ' + fr('|a|', '12') + pw('(β − α)', '4'))], t: ['a 는 뺀 식의 최고차항의 계수, α 와 β 는 만나는 점의 x좌표다.'] },
      cards: [
        { k: 'see', h: '포물선과 직선',
          t0: ['포물선 ' + NB('y = ' + X2) + ' 과 직선이 두 점 ' + XUP('A') + ', ' + XUP('B') + ' 에서 만날 때, 둘러싸인 부분의 넓이를 보자. 점 ' + XUP('A') + ' 는 (−1, 1) 에 두고, 막대로 점 ' + XUP('B') + ' 의 x좌표를 바꾼다.'],
          f: X2U3.a6, ctl: { k: 'slide', min: 0, max: 3, step: 1, v: 2, name: '점 B 의 x좌표', lab: function (b) { return '점 ' + XUP('B') + ' 의 x좌표 ' + b; } },
          cap: function (b) { var n = b + 1, E = ['y = −x', 'y = 1', 'y = x + 2', 'y = 2x + 3'][b], S = [fr('1', '6'), fr('4', '3'), fr('9', '2'), fr('32', '3')][b]; return '직선 ' + NB(E) + (b === 1 ? ' 은' : ' 는') + ' 포물선과 점 ' + XUP('A') + '(−1, 1), 점 ' + XUP('B') + '(' + b + ', ' + b * b + ') 에서 만난다. 두 점의 x좌표의 차는 ' + n + ' 이고, 넓이를 정적분으로 구하면 ' + S + ' 이다. 이 값은 ' + NB(fr('1', '6') + ' × ' + pw(n, '3') + ' = ' + (b ? fr(n * n * n, '6') : fr('1', '6'))) + ' 과 같다.'; },
          t: ['어느 경우에나 넓이는 ' + NB(fr('1', '6') + ' × ' + pw('(두 점의 x좌표의 차)', '3')) + ' 이다. 우연이 아니다.'] },
        { k: 'rule', h: '6분의 1 공식',
          f: XPL({ x: [-2.5, 4.5], y: [-.9, 6.3], h: 180, xt: [], yt: [], noO: 1, fill: [{ f: function (x) { return x + 1.5; }, g: function (x) { return .5 * x * x; }, a: -1, b: 3, c: 'a' }], fs: [{ f: function (x) { return .5 * x * x; }, c: 'b', w: 2.2 }, { f: function (x) { return x + 1.5; }, c: 'r', w: 1.8 }], sg: [[-1, 0, -1, .5, 'y', 1, 1], [3, 0, 3, 4.5, 'y', 1, 1]], ps: [[-1, .5, '', 'n', 'r'], [3, 4.5, '', 'n', 'r']], tx: [[-1, 0, 'α', { dy: 16, z: 13 }], [3, 0, 'β', { dy: 16, z: 13 }], [1, 1.7, 'S', { z: 14 }]] }),
          box: ['이차항의 계수가 a 인 포물선과 직선이 x = α, x = β 인 점에서 만날 때 (α &lt; β), 둘러싸인 부분의 넓이는', NB('S = ' + fr('|a|', '6') + pw('(β − α)', '3'))],
          t: ['두 식을 뺀 것이 ' + NB('a(x − α)(x − β)') + ' 이기 때문이다. 그래프를 x축의 방향으로 −α 만큼 평행이동해도 넓이는 같으므로, h = β − α 라 하면 ' + NB(XINT('0', 'h', 'ax(x − h)') + ' = −' + fr('a' + pw('h', '3'), '6')) + ' 에서 나온다.', '포물선 2개가 만날 때도 쓴다. 이때 a 는 <b>두 이차항의 계수의 차</b>다.'] },
        { k: 'rule', h: '12분의 1 공식',
          f: XPL({ x: [-2.7, 2.1], y: [-9.6, 4.6], h: 190, xt: [-2, 1], yt: [], fill: [{ f: function (x) { return x * x * x; }, g: function (x) { return 3 * x - 2; }, a: -2, b: 1, c: 'a' }], fs: [{ f: function (x) { return x * x * x; }, c: 'b', w: 2.2 }, { f: function (x) { return 3 * x - 2; }, c: 'r', w: 1.8 }], ps: [[-2, -8, '', 'n', 'r'], [1, 1, '', 'n', 'r']], tx: [[1, 1, '접한다', { c: 'r', a: 's', dx: 8, dy: 5 }], [-2, -8, '만난다', { c: 'r', a: 's', dx: 9, dy: 5 }]] }),
          box: ['최고차항의 계수가 a 인 삼차함수의 그래프와 그 접선이 x = α 인 점에서 접하고 x = β 인 점에서 만날 때, 둘러싸인 부분의 넓이는', NB('S = ' + fr('|a|', '12') + pw('(β − α)', '4'))],
          t: ['뺀 식이 ' + NB('a' + sq('(x − α)') + '(x − β)') + ' 다. 접하는 점을 원점으로 옮기면 ' + NB(XINT('0', 'h', 'a' + X2 + '(x − h)') + ' = −' + fr('a' + pw('h', '4'), '12')) + ' 이다.', '그림은 곡선 ' + NB('y = ' + X3) + ' 과 x = 1 인 점에서의 접선 y = 3x − 2 다. x = −2 인 점에서 다시 만나므로 넓이는 ' + NB(fr('1', '12') + ' × ' + pw('3', '4') + ' = ' + fr('27', '4')) + ' 이다.'] },
        { k: 'walk', h: '만나는 점만 구하면 끝난다', q: '두 곡선 ' + NB('y = ' + X2 + ' − 2x') + ', ' + NB('y = −' + X2 + ' + 4x') + ' 로 둘러싸인 부분의 넓이는?',
          f: XPL({ x: [-1, 4], y: [-1.7, 4.7], h: 176, noO: 1, xt: [3], yt: [], fill: [{ f: function (x) { return -x * x + 4 * x; }, g: function (x) { return x * x - 2 * x; }, a: 0, b: 3, c: 'a' }], fs: [{ f: function (x) { return x * x - 2 * x; }, c: 'b', w: 2.2 }, { f: function (x) { return -x * x + 4 * x; }, c: 'r', w: 2.2 }], ps: [[0, 0, '', 'n', 'k'], [3, 3, '', 'n', 'k']], tx: [[0, 0, 'O', { dx: -15, dy: 13, z: 12 }]] }),
          steps: [[NB('2' + X2 + ' − 6x = 0'), '두 식을 뺀다. 넓이에 필요한 것은 만나는 점의 x좌표와 이차항의 계수뿐이다.'],
            ['x = 0, x = 3', '2x(x − 3) = 0 이다.'],
            [NB('S = ' + fr('2', '6') + ' × ' + pw('3', '3') + ' = 9'), '이차항의 계수의 차는 1 − (−1) = 2 다.']], a: '9',
          ask: ['정적분으로 확인하면?', NB(XINT('0', '3', '(−2' + X2 + ' + 6x)') + ' = −18 + 27 = 9') + ' 다.'] },
        { k: 'walk', h: '넓이에서 거꾸로', q: '곡선 ' + NB('y = ' + X2) + ' 과 직선 y = k 로 둘러싸인 부분의 넓이가 36 일 때, 양수 k 의 값은?',
          steps: [['만나는 점의 x좌표는 −' + rt('k') + ', ' + rt('k'), '넓이가 주어지고 식의 상수를 묻는다. 정적분을 세우면 계산이 길다. 공식에 넣을 두 가지, 곧 이차항의 계수와 만나는 두 점의 x좌표의 차만 구한다.', X2FG.sq],
            [NB(fr('1', '6') + ' × ' + pw('(2' + rt('k') + ')', '3') + ' = 36'), '만나는 두 점의 x좌표의 차가 ' + NB(rt('k') + ' − (−' + rt('k') + ') = 2' + rt('k')) + ' 다.'],
            [NB(pw('(' + rt('k') + ')', '3') + ' = 27'), '양변에 6 을 곱하고 8 로 나눈다.'],
            ['k = 9', rt('k') + ' = 3 이다.']], a: '9' },
        { k: 'trap', h: '공식을 쓸 수 없는 곳',
          t0: ['곡선 ' + NB('y = ' + X2) + ' 과 직선 ' + NB('y = x + 2') + ' 사이에서 직선 x = 1 의 왼쪽에 있는 부분(색칠한 부분)의 넓이를 구한다고 하자.'],
          f: X2FG.cut,
          bad: '곡선과 직선이 만나는 두 점의 x좌표 −1 과 2 만 보고 공식에 넣어 ' + NB(fr('1', '6') + ' × ' + pw('3', '3') + ' = ' + fr('9', '2')) + ' 라고 답한다. 또는 풀이 과정을 적어야 하는 시험에서 공식만 적는다.',
          good: '공식은 <b>두 그래프가 만나는 두 점 사이가 통째로 둘러싸인 부분</b>일 때만 쓴다. 색칠한 부분은 x = 1 에서 끊겼으므로 정적분으로 구한다. ' + NB(XINT('−1', '1', '(x + 2 − ' + X2 + ')') + ' = ' + fr('10', '3')) + ' 이다. 풀이 과정을 적어야 하는 시험에서는 정적분으로 쓰고, 공식은 검산에 쓴다.' }
      ] },
    { id: 'intg', n: '정적분으로 정의된 함수의 그래프', s: 'f 의 부호가 g 의 오르내림이다', ty: [], chk: [],
      gist: { f: X2INT(0), box: [NB('g(x) = ' + XINT('a', 'x', 'f(t)', 'dt')) + ' 이면 g(a) = 0, g' + PR + '(x) = f(x)'], t: ['f 의 부호가 바뀌는 곳에서 g 가 극값을 갖는다. 극값의 크기는 넓이로 읽는다.'] },
      cards: [
        { k: 'see', h: '쌓이는 넓이',
          t0: [NB('g(x) = ' + XINT('0', 'x', 'f(t)', 'dt')) + ' 이면 g' + PR + '(x) = f(x) 다. f 의 그래프를 g 의 도함수의 그래프로 읽으면 g 의 모양이 나온다.'],
          f: X2INT, ctl: { k: 'tabs', o: ['y = f(t)', 'y = g(x)'], v: 0 },
          cap: function (v) { return v ? 'x = 0 에서 극대, x = 2 에서 극소다. 극솟값은 −2 다.' : '0 에서 2 까지는 x축 아래쪽, 2 부터는 위쪽이다.'; },
          t: ['f(t) &lt; 0 인 구간에서는 넓이만큼 빠져서 g 가 감소하고, f(t) > 0 인 구간에서는 g 가 증가한다. f 의 부호가 바뀌는 곳이 g 가 극값을 갖는 곳이다.', '아래끝을 넣으면 g(0) = 0 이다. 0 에서 2 까지 넓이 2 만큼 내려가 g(2) = −2, 다시 넓이 2 만큼 올라가 g(3) = 0 이다.'] },
        { k: 'rule', h: '세 가지를 먼저 적는다',
          rows: [['아래끝을 넣는다: g(a) = 0', '그래프가 지나는 한 점'], ['미분한다: g' + PR + '(x) = f(x)', '증가와 감소, 극값을 갖는 x 의 값'], ['f 의 그래프와 x축 사이의 넓이', '극값의 크기']], rh: ['적을 것', '얻는 것'],
          t: ['g(x) 의 식을 바로 구할 수 있으면 구한다. f 가 그래프로만 주어졌거나 식이 복잡하면 이 세 가지로 g 의 그래프를 그린다.'] },
        { k: 'walk', h: '극댓값은 계산하지 않는다', q: '함수 ' + NB('f(t) = 3' + pw('t', '2') + ' − 6t') + ' 에 대하여 ' + NB('g(x) = ' + XINT('0', 'x', 'f(t)', 'dt')) + ' 라 하자. 방정식 g(x) = k 가 서로 다른 세 실근을 갖도록 하는 정수 k 의 개수는?',
          steps: [['g(0) = 0, g' + PR + '(x) = 3x(x − 2)', '아래끝을 넣고, 미분한다. 세 실근을 묻고 있으므로 필요한 것은 g 의 극값이다.'],
            ['x = 0 에서 극대, x = 2 에서 극소', 'g' + PR + '(x) 의 부호는 x &lt; 0 에서 양, 0 &lt; x &lt; 2 에서 음, x > 2 에서 양이다.'],
            ['극댓값 g(0) = 0', '극대인 곳이 아래끝과 같다. 계산할 것이 없다.'],
            ['극솟값 ' + NB('g(2) = ' + XINT('0', '2', '(3' + pw('t', '2') + ' − 6t)', 'dt')) + ' ' + NB('= −4'), '극솟값만 계산한다.'],
            ['−4 &lt; k &lt; 0', '직선 y = k 가 두 극값 사이에 있어야 한다. 정수 k 는 −3, −2, −1 이다.', X2FG.gk]], a: '3' },
        { k: 'walk', h: '고난도 · 넓이 S(t) 를 미분하면', q: '두 다항함수 f(x), g(x) 가 모든 실수 x 에 대하여 f(x) &gt; g(x) 를 만족시킨다. 양수 t 에 대하여 두 곡선 y = f(x), y = g(x) 와 두 직선 x = 0, x = t 로 둘러싸인 도형의 넓이 S(t) 가 ' + NB('S(t) = ' + pw('t', '3') + ' + 2t') + ' 이다. ' + NB('f(x) = ' + X3 + ' + 3' + X2) + ' 일 때, g(1) 의 값은?',
          f: X2SM(0),
          steps: [[NB('S(t) = ' + XINT('0', 't', '{f(x) − g(x)}', 'dx')), 'f(x) 가 언제나 위에 있으므로 넓이는 위의 함수에서 아래의 함수를 뺀 것의 정적분이다.'],
            [NB('S' + PR + '(t) = f(t) − g(t)'), '위끝이 t 인 정적분을 t 에 대하여 미분하면 안의 함수에 t 를 넣은 것이 된다. 넓이가 늘어나는 빠르기는 x = t 에서 두 곡선 사이의 세로 거리 f(t) − g(t) 다.'],
            [NB('f(t) − g(t) = 3' + sq('t') + ' + 2'), NB('S(t) = ' + pw('t', '3') + ' + 2t') + ' 를 미분한다.'],
            [NB('g(1) = f(1) − 5 = −1'), 't = 1 을 넣는다. ' + NB('f(1) = 1 + 3 = 4') + ' 다.']], a: '−1',
          ask: ['S(t) 의 식에 상수항이 있을 수 있을까?', '없다. t 가 0 에 가까워지면 도형의 폭이 0 에 가까워지므로 넓이도 0 에 가까워진다.'] },
        { k: 'walk', h: '고난도 · 경계가 움직이는 넓이의 최댓값', q: '함수 ' + NB('f(x) = 2x − ' + X2) + ' 과 실수 t (0 &lt; t &lt; 2) 에 대하여 함수 g(x) 는 x &lt; t 일 때 f(x) 이고, x ≥ t 일 때 ' + NB('−(x − t) + f(t)') + ' 이다. 함수 y = g(x) 의 그래프와 x축으로 둘러싸인 부분의 넓이의 최댓값은?',
          f: X2SM(1),
          steps: [[NB('S(t) = ' + XINT('0', 't', 'f(x)', 'dx') + ' + ' + fr('1', '2') + sq('{f(t)}')), '넓이를 t 의 식으로 쓴다. x = t 의 왼쪽은 곡선 아래의 넓이다. 오른쪽은 기울기가 −1 인 직선 아래의 직각삼각형이고, 밑변과 높이가 모두 f(t) 다.'],
            [NB('S' + PR + '(t) = f(t) + f(t)f' + PR + '(t) = f(t){1 + f' + PR + '(t)}'), '적분을 계산하기 전에 미분한다. 앞의 항은 f(t) 가 되고, 뒤의 항은 곱의 미분법으로 미분한다.'],
            [NB('f' + PR + '(t) = −1,') + ' ' + NB('t = ' + fr('3', '2')), '0 &lt; t &lt; 2 에서 f(t) 는 양수다. 그래서 S' + PR + '(t) 의 부호는 ' + NB('1 + f' + PR + '(t) = 3 − 2t') + ' 가 정한다. 양에서 음으로 바뀌는 곳에서 가장 크다.'],
            [NB(XINT('0', fr('3', '2'), '(2x − ' + X2 + ')', 'dx') + ' = ' + fr('9', '4') + ' − ' + fr('9', '8') + ' = ' + fr('9', '8')), NB(X2 + ' − ' + fr('1', '3') + X3) + ' 에 ' + fr('3', '2') + ' 을 넣는다.'],
            [NB(fr('9', '8') + ' + ' + fr('1', '2') + ' × ' + sq('(' + fr('3', '4') + ')') + ' = ' + fr('45', '32')), NB('f(' + fr('3', '2') + ') = ' + fr('3', '4')) + ' 이다.']], a: fr('45', '32'),
          ask: ['최대가 되는 곳에서 곡선의 접선의 기울기는?', '−1 이다. 꺾이는 점에서 곡선의 접선이 오른쪽 직선과 겹칠 때 넓이가 가장 크다.'] },
        { k: 'trap', h: 'f 가 올라가면 g 도 올라간다?',
          f: X2INT(0),
          bad: 'f(t) 의 그래프가 올라가는 구간에서 g(x) 도 증가한다고 읽는다.',
          good: 'g 의 증가와 감소를 정하는 것은 f 의 <b>부호</b>다. 1 &lt; t &lt; 2 에서 f 는 올라가고 있지만 x축 아래에 있으므로 g 는 감소한다. f 의 그래프는 g 의 도함수의 그래프다.' }
      ] },
    { id: 'absint', n: '절댓값이 든 정적분', s: '축 아래의 넓이를 따로 센다', ty: [], chk: [],
      gist: { f: X2AB(0), box: ['절댓값의 정적분 = 정적분 + 2 × (x축 아래쪽 넓이)', '|A| + A 는 A 가 음수인 구간을 지운다'], t: ['부호가 바뀌는 x 의 값을 먼저 찾는다. 그 값에 문자가 들어 있으면 문자 하나로 놓는다.'] },
      cards: [
        { k: 'see', h: '두 정적분이 말하는 넓이',
          t0: ['함수 ' + NB('f(x) = 3' + X2 + ' − 3x') + ' 의 그래프는 0 과 1 사이에서 x축 아래에 있고, 1 과 2 사이에서 위에 있다. 아래쪽 넓이를 A, 위쪽 넓이를 B 라 하자.'],
          f: X2AB(0),
          rows: [[NB(X2I2('f(x)')), 'B − A'], [NB(X2I2('|f(x)|')), 'B + A']], rh: ['정적분', '넓이로 읽기'],
          t: ['정적분은 x축 아래의 넓이를 빼고, 절댓값을 붙인 정적분은 그 넓이도 더한다. 두 값의 차는 2A 다.', '여기서는 ' + NB('A = ' + fr('1', '2') + ',') + ' ' + NB('B = ' + fr('5', '2')) + ' 이다. 두 정적분의 값은 2 와 3 이다.'] },
        { k: 'rule', h: '절댓값을 푸는 네 가지 읽기',
          rows: [['절댓값의 정적분', '부호가 바뀌는 곳에서 나눠 더함'], ['절댓값의 정적분 − 정적분', 'x축 아래쪽 넓이의 2배'], ['|A| + A', 'A ≥ 0 이면 2A<br>A &lt; 0 이면 0'], ['|A| − A', 'A ≥ 0 이면 0<br>A &lt; 0 이면 −2A']], rh: ['식', '읽는 법'],
          box: ['절댓값의 정적분 = 정적분 + 2 × (x축 아래쪽 넓이)', '두 값이 같으면 x축 아래쪽 넓이가 0'],
          t: ['|A| + A 꼴은 A 가 음수인 구간을 통째로 지운다. 적분 구간이 길어 보여도 A ≥ 0 인 구간만 계산하면 된다.', '둘째 상자는 첫째 상자에서 바로 나온다. 절댓값을 붙여도 정적분의 값이 그대로이면, 그 구간에서 그래프가 x축 아래로 내려가지 않는다.'] },
        { k: 'walk', h: '기본 · 정적분에서 꺼내는 아래쪽 넓이', q: '최고차항의 계수가 3 인 이차함수 f(x) 가 ' + NB('f(0) = 0,') + ' ' + NB(X2I2('f(x)') + ' = 2') + ' 를 만족시킬 때, ' + NB(X2I2('|f(x)|')) + ' 의 값은?',
          f: X2AB(0),
          steps: [[NB('f(x) = 3' + X2 + ' + ax'), NB('f(0) = 0') + ' 이므로 상수항이 없다.'],
            [NB('8 + 2a = 2, a = −3'), NB(X2I2('(3' + X2 + ' + ax)') + ' = 8 + 2a') + ' 다.'],
            [NB('f(x) = 3x(x − 1)'), '0 과 1 사이에서 음수, 1 과 2 사이에서 양수다. 부호는 ' + NB('x = 1') + ' 에서 바뀐다.'],
            [NB(XINT('0', '1', 'f(x)') + ' = −' + fr('1', '2')), NB(X3 + ' − ' + fr('3', '2') + X2) + ' 에 1 을 넣는다. 아래쪽 넓이가 ' + NB(fr('1', '2')) + ' 이다.'],
            [NB('2 + 2 × ' + fr('1', '2') + ' = 3'), '절댓값을 붙이면 아래쪽 넓이를 빼는 대신 더한다. 정적분의 값에 그 넓이의 2배를 더한다.']], a: '3',
          ask: [NB(XINT('1', '2', 'f(x)')) + ' 의 값은?', NB(fr('5', '2')) + ' 다. 전체 2 에서 ' + NB('−' + fr('1', '2')) + ' 을 뺀 값이다. 위쪽 넓이 ' + NB(fr('5', '2')) + ' 에 아래쪽 넓이 ' + NB(fr('1', '2')) + ' 을 더해도 3 이 된다.'] },
        { k: 'walk', h: '기본 · 더해서 지워지는 구간', q: '함수 ' + NB('h(x) = |3' + X2 + ' − 6x| + 3' + X2 + ' − 6x') + ' 에 대하여 ' + NB(XINT('0', '3', 'h(x)')) + ' 의 값은?',
          f: X2AB(2), cap: '곡선은 y = 3x² − 6x 다. 빨간 부분은 절댓값과 더해져 0 이 되고, 파란 부분은 2배가 된다.',
          steps: [['0 ≤ x ≤ 2 에서 ' + NB('h(x) = 0'), '이 구간에서 ' + NB('3' + X2 + ' − 6x ≤ 0') + ' 이다. 절댓값이 부호를 바꾸어 두 항이 서로 지운다.'],
            ['2 ≤ x ≤ 3 에서 ' + NB('h(x) = 2(3' + X2 + ' − 6x)'), NB('3' + X2 + ' − 6x ≥ 0') + ' 이면 절댓값이 그대로라 2배가 된다.'],
            [NB(XINT('0', '3', 'h(x)') + ' = 2' + XINT('2', '3', '(3' + X2 + ' − 6x)')), '앞 구간의 정적분은 0 이다.'],
            ['2 × 4 = 8', NB(X3 + ' − 3' + X2) + ' 에 3 과 2 를 넣으면 ' + NB('0 − (−4) = 4') + ' 다.']], a: '8',
          ask: [NB('|3' + X2 + ' − 6x| − (3' + X2 + ' − 6x)') + ' 를 0 부터 3 까지 적분하면?', '8 이다. 이번에는 2 와 3 사이가 지워지고 0 과 2 사이가 2배가 된다. 0 과 2 사이의 아래쪽 넓이가 4 이므로 2 × 4 = 8 이다.'] },
        { k: 'walk', h: '고난도 · 직선 y = t 를 움직이는 정적분', q: '0 ≤ t ≤ 4 인 실수 t 에 대하여 ' + NB('g(t) = ' + X2I2('|' + X2 + ' − t|')) + ' 라 할 때, g(t) 의 최솟값은?',
          f: X2U3.ab, ctl: { k: 'slide', min: 0, max: 4, step: 1, v: 3, name: 't 의 값', lab: function (i) { return 't = ' + ['0', '0.25', '1', '2.25', '4'][i]; } },
          cap: function (i) { var T = ['0', '0.25', '1', '2.25', '4'][i], C = NB('y = ' + X2), G = NB('g(' + T + ') = ' + [fr('8', '3'), fr('7', '3'), '2', fr('8', '3'), fr('16', '3')][i]) + (i === 2 ? ' 다.' : ' 이다.'); return i === 0 ? 't = 0 이면 직선 y = t 는 x축이다. 곡선 ' + C + ' 은 구간 0 ≤ x ≤ 2 에서 x축보다 아래로 내려가지 않는다. 파란 부분의 넓이가 그대로 ' + G : i === 4 ? 't = 4 이면 곡선 ' + C + ' 은 구간 0 ≤ x ≤ 2 에서 직선 y = 4 보다 위로 올라가지 않는다. 붉은 부분의 넓이가 그대로 ' + G : 't = ' + T + ' 이면 곡선 ' + C + ' 과 직선 y = ' + T + (i === 2 ? ' 은' : ' 는') + ' x = ' + ['', '0.5', '1', '1.5'][i] + ' 인 점에서 만난다. 붉은 부분의 넓이는 ' + ['', fr('1', '12'), fr('2', '3'), fr('9', '4')][i] + ', 파란 부분의 넓이는 ' + ['', fr('9', '4'), fr('4', '3'), fr('5', '12')][i] + ' 이고, 더하면 ' + G; },
          steps: [[NB('√t = s') + ' (0 ≤ s ≤ 2)', NB(X2 + ' − t') + ' 의 부호는 ' + NB('x = √t') + ' 에서 바뀐다. 이 x 의 값을 문자 하나로 놓으면 근호가 사라진다.'],
            [NB(XINT('0', 's', '(' + sq('s') + ' − ' + X2 + ')') + ' = ' + fr('2', '3') + pw('s', '3')), '0 과 s 사이에서는 곡선 ' + NB('y = ' + X2) + ' 이 직선 ' + NB('y = t') + ' 아래에 있다.'],
            [NB(XINT('s', '2', '(' + X2 + ' − ' + sq('s') + ')') + ' = ' + fr('8', '3') + ' − 2' + sq('s') + ' + ' + fr('2', '3') + pw('s', '3')), 's 와 2 사이에서는 곡선이 직선 ' + NB('y = t') + ' 위에 있다.'],
            [NB(fr('4', '3') + pw('s', '3') + ' − 2' + sq('s') + ' + ' + fr('8', '3')), '두 정적분을 더한 값이다. s 에 대한 삼차함수가 되었다.'],
            [NB('4' + sq('s') + ' − 4s = 4s(s − 1)'), 's 로 미분한다. 0 과 1 사이에서 줄고 1 과 2 사이에서 늘어나므로 ' + NB('s = 1') + ' 에서 최소다.'],
            [NB(fr('4', '3') + ' − 2 + ' + fr('8', '3') + ' = 2'), NB('s = 1,') + ' 곧 ' + NB('t = 1') + ' 일 때의 값이다.']], a: '2',
          ask: ['최소일 때 직선 ' + NB('y = 1') + ' 과 곡선이 만나는 점은 구간 0 ≤ x ≤ 2 를 어떻게 나누나?', '길이가 같은 두 구간으로 나눈다. 곡선이 직선 아래에 있는 구간과 위에 있는 구간의 길이가 모두 1 이다. 직선을 조금 올리면 붉은 부분의 넓이는 늘고 파란 부분의 넓이는 주는데, 늘고 주는 양이 구간의 길이에 비례한다. 두 길이가 같을 때 균형이 맞는다.'] },
        { k: 'trap', h: '절댓값을 정적분 밖으로 꺼내는 실수',
          f: X2AB(1),
          bad: NB(X2I2('|f(x)|')) + ' 를 ' + NB('|' + X2I2('f(x)') + '|') + ' 로 계산한다. ' + NB('f(x) = 3' + X2 + ' − 3x') + ' 이면 2 가 나온다.',
          good: '절댓값은 함숫값마다 붙는다. x축 아래로 내려간 부분을 접어 올린 그래프의 넓이를 구해야 한다. 부호가 바뀌는 ' + NB('x = 1') + ' 에서 나누면 ' + NB(fr('1', '2') + ' + ' + fr('5', '2') + ' = 3') + ' 이다. 두 값이 같은 것은 구간에서 부호가 바뀌지 않을 때뿐이다.' }
      ] },
    { id: 'vdiff', n: '두 점 사이의 거리와 속도의 차', s: '속도의 그래프 사이의 넓이를 읽는다', ty: [], chk: [],
      gist: { f: X2VD(0), box: ['속도가 같은 시각: 두 점 사이의 거리가 가장 멀거나 가장 가깝다', '속도의 차의 정적분이 0: 다시 만난다'], t: ['위치의 차를 t 의 함수로 보면 그 도함수가 속도의 차다.'] },
      cards: [
        { k: 'see', h: '속도의 그래프 사이의 넓이',
          t0: ['같은 곳에서 동시에 출발하여 수직선 위를 움직이는 두 점 ' + XUP('P') + ', ' + XUP('Q') + ' 의 시각 t 에서의 속도가 각각 4, 2t 라 하자. 두 속도의 그래프 사이의 넓이가 두 점 사이의 거리다. 막대로 시각 t 를 바꿔 보자.'],
          f: X2U4.vd, ctl: { k: 'slide', min: 1, max: 5, step: 1, v: 2, name: '시각 t', lab: function (t) { return 't = ' + t; } },
          cap: function (t) { var P = XUP('P'), Q = XUP('Q'); return t === 1 ? 't = 1 까지 점 ' + P + ' 는 4, 점 ' + Q + ' 는 1 만큼 움직였다. 두 점 사이의 거리는 3 이고, 붉은 부분의 넓이와 같다.' : t === 2 ? 't = 2 에서 두 점의 속도가 4 로 같아진다. 점 ' + P + ' 의 위치는 8, 점 ' + Q + ' 의 위치는 4 이고, 두 점 사이의 거리는 붉은 부분의 넓이 4 다. 이때가 가장 멀다.' : t === 3 ? 't = 3 이면 점 ' + P + ' 의 위치는 12, 점 ' + Q + ' 의 위치는 9 다. 두 점 사이의 거리는 3 이고, 붉은 부분의 넓이 4 에서 파란 부분의 넓이 1 을 뺀 값이다.' : t === 4 ? 't = 4 이면 두 점의 위치가 모두 16 이다. 붉은 부분의 넓이와 파란 부분의 넓이가 4 로 같아져 두 점이 만난다.' : 't = 5 이면 점 ' + P + ' 의 위치는 20, 점 ' + Q + ' 의 위치는 25 다. 파란 부분의 넓이 9 가 붉은 부분의 넓이 4 보다 5 만큼 커서, 점 ' + Q + ' 가 5 만큼 앞선다.'; },
          t: ['t = 2 까지는 ' + XUP('P') + ' 가 더 빠르다. 거리가 벌어져 ' + XUP('P') + ' 가 넓이 4 만큼 앞선다.', 't = 2 부터는 ' + XUP('Q') + ' 가 더 빠르다. 거리가 좁혀진다. 좁혀진 넓이가 4 가 되는 t = 4 에서 ' + XUP('Q') + ' 가 ' + XUP('P') + ' 를 따라잡는다.', '<b>속도가 같아지는 순간에 가장 멀고, 두 넓이가 같아지는 순간에 만난다.</b>'] },
        { k: 'rule', h: '두 점의 조건과 속도의 차',
          rows: [['두 점 사이의 거리', '위치의 차의 절댓값'], ['거리가 가장 멀 때', '속도가 같은 시각'], ['다시 만날 때', '속도의 차의 정적분이 0'], ['출발한 곳이 다를 때', '처음의 위치의 차를 더함']], rh: ['묻는 것', '쓰는 것'],
          box: ['같은 곳에서 출발한 두 점의 시각 t = a 에서의 위치의 차', NB(XINT('0', 'a', '{' + X2V1 + ' − ' + X2V2 + '}', 'dt'))],
          t: ['위치의 차를 t 의 함수로 보면 그 도함수가 속도의 차다. 거리가 늘고 주는 것은 속도의 차의 부호로 읽는다.', '두 점을 따로 적분해 위치를 2개 구하지 않는다. 속도를 먼저 빼고 한 번만 적분한다.'] },
        { k: 'walk', h: '두 점 사이의 거리의 최댓값', q: '시각 t = 0 일 때 동시에 원점을 출발하여 수직선 위를 움직이는 두 점 ' + XUP('P') + ', ' + XUP('Q') + ' 의 시각 t (t ≥ 0) 에서의 속도가 각각 ' + NB(X2V1 + ' = 3' + sq('t') + ' − 6t,') + ' ' + NB(X2V2 + ' = 6t − 9') + ' 이다. ' + NB('0 &lt; t ≤ 3') + ' 에서 두 점 ' + XUP('P') + ', ' + XUP('Q') + ' 사이의 거리의 최댓값은?',
          steps: [[NB(X2V1 + ' − ' + X2V2 + ' = 3(t − 1)(t − 3)'), '두 점 사이의 거리는 위치의 차다. 위치의 차의 도함수인 속도의 차부터 본다.'],
            ['t = 1 에서 가장 멀다', NB('0 &lt; t &lt; 1') + ' 에서 속도의 차가 양수라 벌어지고, ' + NB('1 &lt; t &lt; 3') + ' 에서 음수라 좁혀진다.', X2VD(1)],
            [NB(XINT('0', '1', '(3' + sq('t') + ' − 12t + 9)', 'dt') + ' = 1 − 6 + 9 = 4'), 't = 1 까지 벌어진 거리다.']], a: '4',
          ask: ['두 점이 다시 만나는 시각은?', 't = 3 이다. 위치의 차가 ' + NB(pw('t', '3') + ' − 6' + sq('t') + ' + 9t = t' + sq('(t − 3)')) + ' 이다. 그림에서 두 넓이가 4 로 같다.'] },
        { k: 'walk', h: '출발한 곳이 다를 때', q: '수직선 위를 움직이는 두 점 ' + XUP('P') + ', ' + XUP('Q') + ' 가 있다. 시각 t = 0 일 때 점 ' + XUP('P') + ' 는 원점에, 점 ' + XUP('Q') + ' 는 좌표가 4 인 점에 있고, 시각 t (t ≥ 0) 에서의 두 점 ' + XUP('P') + ', ' + XUP('Q') + ' 의 속도는 각각 ' + NB('3' + sq('t') + ',') + ' 2t 이다. 두 점 ' + XUP('P') + ', ' + XUP('Q') + ' 가 만나는 점의 좌표는?',
          steps: [[NB('4 + ' + XINT('0', 't', '(2s − 3' + sq('s') + ')', 'ds')), '점 ' + XUP('Q') + ' 의 위치에서 점 ' + XUP('P') + ' 의 위치를 뺀 것이다. 처음에 ' + XUP('Q') + ' 가 4 만큼 앞에 있고, 여기에 속도의 차가 쌓인다.'],
            [NB('= 4 + ' + sq('t') + ' − ' + pw('t', '3')), ''],
            ['t = 2', NB('4 + ' + sq('t') + ' − ' + pw('t', '3') + ' = 0') + ' 을 푼다. ' + NB(pw('t', '3') + ' − ' + sq('t') + ' − 4 = (t − 2)(' + sq('t') + ' + t + 2)') + ' 다.'],
            [NB(pw('2', '3') + ' = 8'), '점 ' + XUP('P') + ' 의 위치는 ' + pw('t', '3') + ' 이다. t = 2 를 넣는다.']], a: '8',
          ask: ['만나기 전에 두 점 사이의 거리가 가장 먼 때는?', '속도가 같은 때다. ' + NB('3' + sq('t') + ' = 2t') + ' 에서 ' + NB('t = ' + fr('2', '3')) + ' 다.'] },
        { k: 'trap', h: '속도가 같을 때 만난다고 보는 실수',
          f: X2VD(0),
          bad: '두 점 ' + XUP('P') + ', ' + XUP('Q') + ' 의 속도가 같아지는 시각 t = 2 에 두 점이 만난다고 답한다.',
          good: '속도가 같은 것과 위치가 같은 것은 다르다. t = 2 는 앞선 점이 더는 달아나지 못하는 순간이라 두 점 사이의 거리가 가장 먼 때다. 만나는 때는 벌어진 넓이와 좁혀진 넓이가 같아지는 t = 4 다.' }
      ] },
    { id: 'shape', n: '가능한 모양을 늘어놓고 지운다', s: '조건 하나에 그림 하나씩 지운다', ty: [], chk: [],
      gist: { f: X2SHP(1), box: ['실근의 개수: x축과 만나는 모습', '부등식: 부호가 바뀌는 곳', '미분가능성: 꺾이는 곳'], t: ['모양을 가장 많이 지우는 조건부터 쓴다. 모양이 하나 남으면 인수로 식을 쓴다.'] },
      cards: [
        { k: 'hook', h: '식으로 바로 옮겨지지 않을 때',
          t0: ['조건이 “모든 실수 x 에 대하여 …” 나 “… 의 개수는 2 이다” 처럼 주어지면 식 한 줄로 옮겨지지 않는다. 이럴 때는 가능한 그래프의 모양을 먼저 늘어놓는다.'],
          f: X2SHP, ctl: { k: 'tabs', o: ['모양 1', '모양 2', '모양 3', '모양 4'], v: 0 },
          cap: function (v) { return ['세 번 지나간다: (x − α)(x − β)(x − ' + GAM + ')', '한 번 접하고 한 번 지나간다: ' + sq('(x − α)') + '(x − β)', '한 번 지나간다: (x − α)(이차식), 이차식은 실근이 없다', '접하면서 지나간다: ' + pw('(x − α)', '3')][v]; },
          t: ['최고차항의 계수가 1 인 삼차함수의 그래프가 x축과 만나는 모습은 이 4가지뿐이다.', '조건을 하나 읽을 때마다 맞지 않는 모양을 지운다. 모양이 하나 남으면 인수로 식을 쓴다.'] },
        { k: 'walk', h: '부등식은 부호의 조건이다', q: '최고차항의 계수가 1 인 삼차함수 f(x) 가 다음 조건을 만족시킬 때, f(3) 의 값은?<br>(가) f(2) = 0 이고, 방정식 f(x) = 0 의 서로 다른 실근의 개수는 2 이다.<br>(나) 모든 실수 x 에 대하여 x f(x) ≥ 0 이다.',
          f: XPL({ x: [-1.1, 3.5], y: [-2.6, 4.2], h: 176, noO: 1, xt: [2], yt: [], fs: [{ f: function (x) { return x * (x - 2) * (x - 2); }, c: 'b', w: 2.3 }], ps: [[0, 0, '', 'n', 'r'], [2, 0, '', 'n', 'g']], tx: [[0, 0, '지나간다', { c: 'r', dy: -11, dx: -28 }], [2, 0, '접한다', { c: 'g', dy: -11 }], [0, 0, 'O', { dx: 9, dy: 15, z: 12, up: 1 }]] }),
          steps: [['모양은 “한 번 접하고 한 번 지나간다” 하나', '(가) 에서 서로 다른 실근이 2개다. 4가지 모양 가운데 실근이 2개인 것은 하나뿐이다.'],
            ['x > 0 이면 f(x) ≥ 0, x &lt; 0 이면 f(x) ≤ 0', '(나) 를 x 의 부호에 따라 나누어 읽는다. 곱이 0 이상이려면 두 수의 부호가 같아야 한다.'],
            ['곡선이 x축을 지나가는 곳은 x = 0', 'f(x) 의 부호가 x = 0 을 지나며 음에서 양으로 바뀐다. 부호가 바뀌는 곳은 지나가는 근이다. 접하는 근에서는 부호가 바뀌지 않는다.'],
            [NB('f(x) = x' + sq('(x − 2)')), '(가) 의 f(2) = 0 에서 남은 근 2 가 접하는 근이다.'],
            ['f(3) = 3 × 1 = 3', '']], a: '3',
          ask: ['(나) 에서 무엇을 떠올려야 했나?', '부등식 조건은 <b>부호</b>의 조건이다. “어디에서 부호가 바뀌어야 하는가” 를 묻고, 그곳에 지나가는 근을 놓는다.'] },
        { k: 'rule', h: '조건마다 먼저 볼 것',
          rows: [['실근의 개수', 'x축과 만나는 모습'], ['모든 x 에 대하여 ≥ 0, ≤ 0', '부호가 바뀌는 곳'], ['미분가능한지 아닌지', '꺾이는 곳, 곧 x축을 지나가는 곳'], ['극값, 최댓값, 최솟값', '극값을 갖는 점과 다시 만나는 점의<br>x좌표의 2 : 1 비율']], rh: ['조건의 꼴', '먼저 볼 것'],
          t: ['조건을 쓰는 차례는 정해져 있지 않다. <b>모양을 가장 많이 지우는 조건</b>부터 쓴다. 대개 개수나 부호를 말하는 조건이다.'] },
        { k: 'trap', h: '그림 하나만 그리고 시작하는 실수',
          f: X2FG.three,
          bad: '삼차함수라는 말을 보자마자 극대와 극소가 있는 그래프 하나를 그리고, 그 그림에 조건을 맞춘다.',
          good: '극값이 없는 삼차함수도 있고, x축에 접하는 삼차함수도 있다. 가능한 모양을 모두 그린 다음 조건으로 지운다. 처음 그린 그림 하나에 맞추면 답이 되는 경우를 놓친다.' }
      ] },
    { id: 'est', n: '극한을 어림으로 먼저 본다', s: '지워지고 남는 다음 항이 답이다', ty: [], chk: [],
      gist: { box: ['x → ∞ 일 때 ' + rt(X2 + ' + ax') + ' 는 ' + NB('x + ' + fr('a', '2')) + ' 와 비슷하다', 'x → ∞ 이면 차수가 가장 높은 항, x → 0 이면 차수가 가장 낮은 항이 남는다'], t: ['어림으로 답을 먼저 짐작하고, 식으로 확인한다.'] },
      cards: [
        { k: 'hook', h: '센 항끼리 지워지면 무엇이 남나',
          t0: [XLM('∞', '(' + rt(X2 + ' + x') + ' − x)') + ' 를 구할 때, x 가 크면 ' + rt(X2 + ' + x') + ' 를 x 로 보고 답을 0 이라 하기 쉽다. ' + NB('f(x) = ' + rt(X2 + ' + x')) + ' 의 그래프로 확인한다. 막대로 x 의 값을 키우며 수로도 확인한다.'],
          f: XPL({ x: [-.35, 2.95], y: [-.35, 3.5], h: 240, xt: [], yt: [], fs: [{ f: function (x) { return x; }, c: 'k', d: 1, w: 1.2, a: 0, b: 2.95 }, { f: function (x) { return x + .5; }, c: 'r', d: 1, w: 1.5, a: 0, b: 2.95 }, { f: function (x) { return Math.sqrt(x * x + x); }, c: 'b', w: 2.4, a: 0, b: 2.95 }], sg: [[2.2, 2.2, 2.2, 2.653, 'g', 0, 2.8]], tx: [[1.45, .95, 'y = x', { z: 12 }], [.7, 2.0, 'y = x + 0.5', { c: 'r', z: 12 }], [1.95, 3.25, 'y = f(x)', { c: 'b', z: 12 }], [2.55, 1.9, '차이 약 0.5', { c: 'g', z: 12 }]] }),
          ctl: { k: 'slide', min: 0, max: 5, step: 1, v: 3, name: 'x 의 값', lab: function (i) { return 'x = ' + [1, 2, 5, 10, 100, 1000][i]; } },
          cap: function (i) { var x = [1, 2, 5, 10, 100, 1000][i], r = Math.sqrt(x * x + x); return 'x = ' + x + ' 이면 ' + NB(rt(X2 + ' + x') + ' = ' + rt(String(x * x + x)) + ' = ' + r.toFixed(4)) + ' 이고, x 를 빼면 ' + (r - x).toFixed(4) + ' 이다. x 가 커질수록 0 이 아니라 0.5 에 가까워진다.'; },
          t: ['곡선 y = f(x) 는 x 가 커질수록 직선 y = x 가 아니라 <b>직선 ' + NB('y = x + ' + fr('1', '2')) + '</b> 에 붙는다. 그래서 f(x) − x 는 0 이 아니라 ' + fr('1', '2') + ' 로 다가간다.', '센 항 ' + X2 + ' 끼리 지워지고 나면, <em>그다음 항 x 가 남긴 ' + fr('1', '2') + ' 이 답이 된다.</em>'] },
        { k: 'rule', h: '근호 안을 완전제곱식으로 읽는다',
          box: [NB(X2 + ' + ax = ' + sq('(x + ' + fr('a', '2') + ')') + ' − ' + fr(sq('a'), '4')), 'x → ∞ 일 때 ' + rt(X2 + ' + ax') + ' 는 ' + NB('x + ' + fr('a', '2')) + ' 와 비슷하다'],
          rows: [[rt(X2 + ' + 4x'), 'x + 2'], [rt(X2 + ' − 6x + 1'), 'x − 3'], [rt('4' + X2 + ' + 4x'), '2x + 1'], [rt('9' + X2 + ' − 6x'), '3x − 1']], rh: ['x → ∞ 일 때', '비슷한 일차식'],
          t: ['완전제곱식 뒤에 남는 상수는 x 가 커질수록 티가 나지 않는다. 그래서 괄호 안의 일차식만 읽는다. 상수항이 더 있어도 비슷한 일차식은 그대로다.', NB('4' + X2 + ' + 4x = ' + sq('(2x + 1)') + ' − 1') + ' 이므로 ' + rt('4' + X2 + ' + 4x') + ' 는 2x + 1 과 비슷하다.', 'x → −∞ 일 때는 괄호 안이 음수이므로 부호를 바꿔 읽는다. ' + rt(X2 + ' + 4x') + ' 는 −(x + 2) 와 비슷하다.'] },
        { k: 'walk', h: '두 근호의 차', q: XLM('∞', '(' + rt(X2 + ' + 6x') + ' − ' + rt(X2 + ' − 2x') + ')') + ' 의 값은?',
          steps: [[rt(X2 + ' + 6x') + ' 는 x + 3 과, ' + rt(X2 + ' − 2x') + ' 는 x − 1 과 비슷하다', '근호 안을 완전제곱식으로 본다. ' + NB(X2 + ' + 6x = ' + sq('(x + 3)') + ' − 9') + ', ' + NB(X2 + ' − 2x = ' + sq('(x − 1)') + ' − 1') + ' 이다.'],
            ['(x + 3) − (x − 1) = 4', '어림한 답은 4 다. 이제 식으로 확인한다.'],
            [NB(fr('8x', rt(X2 + ' + 6x') + ' + ' + rt(X2 + ' − 2x'))), '분모를 1 로 보고 유리화한다. 분자는 (' + X2 + ' + 6x) − (' + X2 + ' − 2x) = 8x 다.'],
            [fr('8', '1 + 1') + ' = 4', '분모와 분자를 x 로 나눈다. 어림한 값과 같다.']], a: '4',
          ask: ['어림만으로 답을 써도 될까?', '답만 쓰는 문제에서 답을 짐작하거나 검산할 때는 충분하다. 풀이를 써야 할 때는 유리화한 식을 쓴다. 어림은 <b>계산 실수를 잡는 도구</b>다.'] },
        { k: 'walk', h: 'x 가 음의 방향으로 갈 때', q: XLM('−∞', '(' + rt(X2 + ' + 4x') + ' + x)') + ' 의 값은?',
          steps: [[NB(X2 + ' + 4x = ' + sq('(x + 2)') + ' − 4'), '근호 안을 완전제곱식으로 본다.'],
            [rt(X2 + ' + 4x') + ' 는 −(x + 2) 와 비슷하다', 'x 가 음수이고 절댓값이 크면 x + 2 는 음수다. 근호의 값은 양수이므로 부호를 바꾼다.'],
            ['−(x + 2) + x = −2', '어림한 답은 −2 다. 0 도 아니고 2 도 아니다.'],
            [M.lim('t→∞', '(' + rt(sq('t') + ' − 4t') + ' − t)') + ' = ' + fr('−4', '1 + 1') + ' = −2', '확인한다. x = −t 로 놓으면 t → ∞ 인 익숙한 꼴이 된다. 유리화하면 분자가 −4t 다.']], a: '−2' },
        { k: 'rule', h: '분수 꼴은 어디로 가느냐에 따라 보는 항이 다르다',
          rows: [['x → ∞, x → −∞', '차수가 가장 높은 항'], ['x → 0', '차수가 가장 낮은 항']], rh: ['x 가 가는 곳', '남는 항'],
          t: ['x 가 크면 ' + X3 + ' 이 x 를 누르고, x 가 0 에 가까우면 거꾸로 x 가 ' + X3 + ' 을 누른다. 0.01 을 세제곱하면 0.000001 이다.', XLM('0', fr(X3 + ' + 2x', X2 + ' − 4x')) + ' 는 가장 낮은 항끼리의 비 ' + fr('2x', '−4x') + ' = −' + fr('1', '2') + ' 이다. 인수분해해서 약분한 값과 같다.', '이 눈으로 조건을 읽는다. ' + XLM('0', fr('f(x)', 'x')) + ' = 3 이면 다항함수 f(x) 는 상수항이 0 이고 일차항의 계수가 3 이다. ' + XLM('∞', fr('f(x)', X2)) + ' = 2 이면 f(x) 는 이차함수이고 최고차항의 계수가 2 다.'] },
        { k: 'walk', h: '두 극한으로 식을 정한다', q: '다항함수 f(x) 가 ' + XLM('∞', fr('f(x) − ' + X3, X2)) + ' = 2, ' + XLM('0', fr('f(x)', 'x')) + ' = −3 을 만족시킬 때, f(2) 의 값은?',
          steps: [['f(x) − ' + X3 + ' 은 최고차항이 2' + X2 + ' 인 이차식', 'x → ∞ 에서 ' + X2 + ' 으로 나눈 값이 2 로 수렴한다. 차수가 가장 높은 항끼리의 비가 2 다.'],
            [NB('f(x) = ' + X3 + ' + 2' + X2 + ' + ax + b'), '높은 항 둘이 정해졌다. 남은 것은 낮은 항 둘이다.'],
            ['b = 0, a = −3', 'x → 0 에서 x 로 나눈 값이 수렴하려면 상수항이 0 이어야 한다. 이때 극한값은 일차항의 계수다.'],
            ['f(2) = 8 + 8 − 6 = 10', NB('f(x) = ' + X3 + ' + 2' + X2 + ' − 3x') + ' 에 그대로 넣는다.']], a: '10',
          ask: ['두 조건은 각각 f(x) 의 어느 쪽을 정했나?', 'x → ∞ 인 조건은 <b>높은 항</b>을, x → 0 인 조건은 <b>낮은 항</b>을 정했다. 극한 조건 두 개가 나오면 위와 아래에서 식을 조여 온다.'] },
        { k: 'trap', h: '뺄셈에서 센 항만 보는 실수',
          t0: ['그림에서 파란 곡선은 ' + NB('y = ' + rt(X2 + ' + 4x')) + ' 의 그래프다. 검은 점선 ' + NB('y = x') + ' 보다 붉은 점선 ' + NB('y = x + 2') + ' 에 붙는다.'],
          f: XPL({ x: [-.6, 6.2], y: [-.6, 8.6], h: 230, xt: [], yt: [], fs: [{ f: function (x) { return x; }, c: 'k', d: 1, w: 1.2, a: 0, b: 6.2 }, { f: function (x) { return x + 2; }, c: 'r', d: 1, w: 1.5, a: 0, b: 6.2 }, { f: function (x) { return Math.sqrt(x * x + 4 * x); }, c: 'b', w: 2.4, a: 0, b: 6.2 }], sg: [[5, 5, 5, Math.sqrt(45), 'g', 0, 2.8]], tx: [[3.6, 2.6, 'y = x', { z: 12 }], [1.5, 4.9, 'y = x + 2', { c: 'r', z: 12 }], [5.15, 6.25, '약 2', { c: 'g', a: 's', z: 12.5, b: 1 }]] }),
          bad: XLM('∞', '(' + rt(X2 + ' + 4x') + ' − x)') + ' 에서 ' + rt(X2 + ' + 4x') + ' 를 x 로 보고 답을 0 이라 한다.',
          good: '센 항만 남기는 것은 <b>나눗셈</b>에서 쓰는 방법이다. 뺄셈에서는 센 항끼리 지워지므로 그다음 항까지 본다. ' + rt(X2 + ' + 4x') + ' 는 x + 2 와 비슷하므로 답은 2 다.' }
      ] },
    { id: 'quick', n: '전개하지 않고 읽는 미분계수', s: '가린 나머지에 넣는다, 가운데에서 읽는다', ty: [], chk: [],
      gist: { box: [NB('f(x) = (x − α)g(x)') + ' 이면 ' + NB('f' + PR + '(α) = g(α)'), '이차함수의 평균변화율은 <b>구간의 한가운데</b>에서의 미분계수와 같다'], t: ['전개하기 전에, 구하는 값이 무엇인지 먼저 본다.'] },
      cards: [
        { k: 'rule', h: '인수 꼴 그대로 미분계수를 읽는다',
          box: [NB('f(x) = (x − α)g(x)') + ' 이면', NB('f' + PR + '(α) = g(α)')],
          t: ['곱의 미분법으로 ' + NB('f' + PR + '(x) = g(x) + (x − α)g' + PR + '(x)') + ' 다. x = α 를 넣으면 뒤의 항이 0 이 된다.', NB('f(x) = (x − 1)(x − 2)(x − 3)') + ' 이면 f' + PR + '(2) 는 <em>(x − 2) 를 가린 나머지에 2 를 넣은 값</em>이다. ' + NB('(2 − 1)(2 − 3) = −1') + ' 이다. 전개하지 않는다.', NB('f(x) = ' + sq('(x − α)') + 'g(x)') + ' 이면 f(α) = 0, f' + PR + '(α) = 0 이다. x = α 에서 x축에 접한다는 말이 이 모양이다.'] },
        { k: 'walk', h: '가리고 넣는다', q: '함수 f(x) = (x − 1)(x − 3)(x − a) 에 대하여 f' + PR + '(1) = 8 일 때, f' + PR + '(3) 의 값은? (단, a 는 상수이다.)',
          steps: [['f' + PR + '(1) = (1 − 3)(1 − a)', '(x − 1) 을 가린 나머지 (x − 3)(x − a) 에 1 을 넣는다.'],
            ['−2(1 − a) = 8, a = 5', '조건 f' + PR + '(1) = 8 을 쓴다.'],
            ['f' + PR + '(3) = (3 − 1)(3 − 5) = −4', '(x − 3) 을 가린 나머지 (x − 1)(x − 5) 에 3 을 넣는다.']], a: '−4',
          ask: ['전개해서 미분했다면 무엇이 달라졌을까?', '문자 a 가 든 삼차식을 전개하고, 미분하고, 다시 두 번 대입해야 한다. 답은 같지만 계산 실수가 끼어들 자리가 세 배로 는다.'] },
        { k: 'rule', h: '이차함수는 가운데에서 읽는다',
          t0: ['그림은 ' + NB('f(x) = ' + X2) + ' 의 그래프다. 점 ' + XUP('A') + '(−1, 1) 은 그대로 두고, 막대로 점 ' + XUP('B') + ' 의 x좌표 b 를 바꿔 보자. 점 ' + XUP('M') + ' 은 x좌표가 −1 과 b 의 한가운데인 곡선 위의 점이다.'],
          f: X2U4.qm, ctl: { k: 'slide', min: 1, max: 3, step: 1, v: 3, name: '점 B 의 x좌표 b', lab: function (b) { return 'b = ' + b; } },
          cap: function (b) { var m = (b - 1) / 2, k = b - 1, F = 'f' + PR; return '두 점 ' + XUP('A') + '(−1, 1), ' + XUP('B') + '(' + b + ', ' + b * b + ') 를 이은 선분의 기울기는 ' + NB(fr(b * b + ' − 1', b + ' − (−1)') + ' = ' + X2N(k)) + ' ' + (k === 2 ? '다' : '이다') + '. 한가운데는 ' + NB('m = ' + X2N(m)) + ' 이고 ' + NB(F + '(x) = 2x') + ' 이므로 ' + NB(F + '(' + X2N(m) + ') = ' + X2N(k)) + ' ' + (k === 2 ? '다' : '이다') + '. 초록 직선은 점 ' + XUP('M') + ' 에서 그은 접선이고, 선분 ' + XUP('AB') + ' 와 평행하다.'; },
          box: ['이차함수 f(x) 에 대하여', NB(fr('f(b) − f(a)', 'b − a') + ' = f' + PR + '(m)') + ', ' + NB('m = ' + fr('a + b', '2'))],
          t: ['어느 경우에나 두 점을 이은 선분과, 한가운데 x = m 인 점에서 그은 접선이 평행하다.', NB('f(x) = p' + X2 + ' + qx + r') + ' 로 놓으면 평균변화율은 ' + NB('p(a + b) + q') + ' 이고, ' + NB('f' + PR + '(x) = 2px + q') + ' 에 ' + fr('a + b', '2') + ' 를 넣은 값과 같다.', '이차함수의 함숫값 두 개가 주어지면 <b>가운데에서의 미분계수</b>를 바로 안다. 식을 구하지 않아도 된다.'] },
        { k: 'walk', h: '함숫값 두 개로 미분계수 하나', q: '이차함수 f(x) 에 대하여 f(1) = 2, f(5) = 14 일 때, f' + PR + '(3) 의 값은?',
          steps: [['1 과 5 의 한가운데가 3', '미분계수를 구하는 x = 3 이, 함숫값이 주어진 x = 1 과 x = 5 의 한가운데인지 먼저 본다.'],
            ['f' + PR + '(3) = ' + fr('14 − 2', '5 − 1') + ' = 3', '이차함수의 평균변화율은 가운데에서의 미분계수와 같다.']], a: '3',
          ask: ['f(x) 의 식은 정해지는가?', '정해지지 않는다. 조건이 둘뿐이라 이차함수는 여러 개다. 그래도 f' + PR + '(3) 은 모두 3 으로 같다. 식을 구하려 들면 풀리지 않는 문제다.'] },
        { k: 'trap', h: '삼차함수에도 쓰는 실수',
          f: XPL({ x: [-.6, 3.5], y: [-1.5, 9.6], h: 214, xt: [1, 2], yt: [], fs: [{ f: function (x) { return x * x * x; }, c: 'b', w: 2.3, a: -.6, b: 2.12 }, { f: function (x) { return 3 * x - 2; }, c: 'g', w: 1.8, a: .35, b: 1.95 }], sg: [[0, 0, 2, 8, 'r', 0, 1.8], [2, 0, 2, 8, 'y', 1, 1.1]], ps: [[0, 0, '', 'n', 'r'], [2, 8, '', 'n', 'r'], [1, 1, '', 'n', 'g']], tx: [[.12, 6.3, '평균변화율 4', { c: 'r', a: 's' }], [2.12, 3.3, '접선의 기울기 3', { c: 'g', a: 's' }]] }),
          bad: '삼차함수 ' + NB('f(x) = ' + X3) + ' 에서 x 의 값이 0 에서 2 까지 변할 때의 평균변화율을 f' + PR + '(1) = 3 이라 한다.',
          good: '평균변화율은 ' + fr('8 − 0', '2 − 0') + ' = 4 다. 가운데에서 읽는 것은 <b>이차함수</b>에서만 된다. 도함수가 일차함수라서 가운데의 값이 평균이 되기 때문이다.' }
      ] },
    { id: 'back', n: '곱을 미분한 꼴은 곱으로 되돌린다', s: '더해진 두 항이 한 함수의 도함수일 때', ty: [], chk: [],
      gist: { box: [NB('f(x) + xf' + PR + '(x) = {xf(x)}' + PR), NB('f' + PR + '(x)g(x) + f(x)g' + PR + '(x) = {f(x)g(x)}' + PR)], t: ['두 항의 합이 한 함수의 도함수이면, 정적분은 양 끝의 값을 넣는 것으로 끝난다.'] },
      cards: [
        { k: 'rule', h: '곱을 미분한 꼴',
          box: [NB('f(x) + xf' + PR + '(x)') + ' 는 ' + NB('xf(x)') + ' 를 미분한 것', NB(XINT('a', 'b', '{f(x) + xf' + PR + '(x)}') + ' = bf(b) − af(a)')],
          rows: [[NB('f(x) + xf' + PR + '(x)'), NB('{xf(x)}' + PR)], [NB('2xf(x) + ' + X2 + 'f' + PR + '(x)'), NB('{' + X2 + 'f(x)}' + PR)], [NB('f' + PR + '(x)g(x) + f(x)g' + PR + '(x)'), NB('{f(x)g(x)}' + PR)], [NB('2f(x)f' + PR + '(x)'), NB('[' + sq('{f(x)}') + ']' + PR)]], rh: ['보이는 꼴', '무엇을 미분한 것인가'],
          t: ['곱의 미분법을 거꾸로 읽는 것이다. f(x) 의 식을 몰라도 <b>양 끝의 함숫값</b>만 있으면 정적분의 값이 나온다.', '한쪽 항만 보이면 다른 쪽을 더하고 뺀다. ' + NB('xf' + PR + '(x) = {xf(x)}' + PR + ' − f(x)') + ' 이므로, ' + NB('xf' + PR + '(x)') + ' 의 정적분은 양 끝의 값에서 f(x) 의 정적분을 뺀 것이다.'] },
        { k: 'walk', h: '기본 · 양 끝의 함숫값으로 구하는 정적분', q: '다항함수 f(x) 가 f(1) = 2, f(3) = 4 를 만족시킬 때, ' + XINT('1', '3', '{f(x) + xf' + PR + '(x)}') + ' 의 값은?',
          steps: [[NB('f(x) + xf' + PR + '(x) = {xf(x)}' + PR), 'x 를 미분한 1 에 f(x) 를 곱한 것과, x 에 f' + PR + '(x) 를 곱한 것의 합이다. 곱 xf(x) 를 미분한 꼴이다.'],
            [NB('3f(3) − 1 × f(1)'), '도함수를 적분하면 원래 함수의 양 끝 값의 차다.'],
            [NB('12 − 2 = 10'), 'f(x) 의 식은 구하지 않았다.']], a: '10',
          ask: ['같은 조건에서 ' + XINT('1', '3', 'xf' + PR + '(x)') + ' 의 값을 구하려면 무엇이 더 필요한가?', XINT('1', '3', 'f(x)') + ' 의 값이다. ' + NB('xf' + PR + '(x) = {xf(x)}' + PR + ' − f(x)') + ' 이므로 10 에서 그 값을 뺀다.'] },
        { k: 'walk', h: '고난도 · 곱이 주어진 두 함수', q: '두 다항함수 f(x), g(x) 가 모든 실수 x 에 대하여 ' + NB('f(x)g(x) = ' + X2 + ' − 4') + ' 를 만족시킨다. ' + NB(XINT('−2', '2', sq('{f(x)}') + 'g' + PR + '(x)') + ' = 24') + ' 일 때, ' + XINT('−2', '2', 'xf(x)') + ' 의 값은?',
          steps: [[NB('f' + PR + '(x)g(x) + f(x)g' + PR + '(x) = 2x'), '주어진 등식의 양변을 미분한다. 곱이 주어지면 곱의 미분법으로 두 도함수가 든 식을 얻는다.'],
            [NB(sq('{f(x)}') + 'g' + PR + '(x) = 2xf(x) − (' + X2 + ' − 4)f' + PR + '(x)'), '양변에 f(x) 를 곱하고 f(x)g(x) 의 자리에 ' + NB(X2 + ' − 4') + ' 를 넣는다. g(x) 가 사라진다.'],
            [NB('(' + X2 + ' − 4)f' + PR + '(x) = {(' + X2 + ' − 4)f(x)}' + PR + ' − 2xf(x)'), '남은 f' + PR + '(x) 를 없앤다. ' + NB('(' + X2 + ' − 4)f(x)') + ' 를 곱의 미분법으로 미분한 식에서 한 항을 옮긴 것이다.'],
            [NB(sq('{f(x)}') + 'g' + PR + '(x) = 4xf(x) − {(' + X2 + ' − 4)f(x)}' + PR), '둘째 줄에 셋째 줄을 넣는다.'],
            [NB('24 = 4 × ' + XINT('−2', '2', 'xf(x)')), '−2 에서 2 까지 적분한다. ' + NB('(' + X2 + ' − 4)f(x)') + ' 는 x = −2, x = 2 에서 0 이므로 그 도함수의 정적분은 0 이다.']], a: '6',
          ask: ['적분하는 구간이 −2 에서 2 까지인 까닭은?', NB(X2 + ' − 4') + ' 가 0 이 되는 두 값이다. 곱을 미분한 항을 적분하면 양 끝의 값만 남는데, 그 값이 0 이 되도록 구간을 잡은 것이다. 구간의 끝에서 0 이 되는 식이 보이면 곱으로 묶는 것부터 생각한다.'] },
        { k: 'trap', h: '식부터 정하려는 실수',
          bad: 'f(1) = 2, f(3) = 4 만 보고 f(x) = x + 1 이라 정한 뒤 ' + XINT('1', '3', '{f(x) + xf' + PR + '(x)}') + ' 를 계산한다.',
          good: '두 점을 지나는 다항함수는 하나가 아니다. 어떤 f(x) 를 잡아도 답이 10 으로 같은 것은 적분하는 식이 ' + NB('{xf(x)}' + PR) + ' 이기 때문이다. 식을 정할 수 없을 때는 <b>적분하는 식이 무엇을 미분한 것인지</b>부터 본다.' }
      ] },
    { id: 'itip', n: '전개하지 않고 하는 정적분', s: '옮겨서 적분한다, 가운데 함숫값으로 읽는다', ty: [], chk: [],
      gist: { box: [NB(XINT('α', 'β', pw('(x − α)', 'n')) + ' = ' + XINT('0', 'β − α', pw('x', 'n'))), '일차함수의 정적분은 <b>(구간의 길이) × (가운데 함숫값)</b>'], t: ['식이 (x − α) 로 묶여 있으면 풀어 쓰지 않는다.'] },
      cards: [
        { k: 'rule', h: '괄호째 옮겨서 적분한다',
          f: XPL({ x: [-.7, 4.75], y: [-.6, 4.7], h: 196, xt: [1, 2, 3], yt: [], fill: [{ f: function (x) { return (x - 1) * (x - 1); }, a: 1, b: 3, c: 'b' }], fs: [{ f: function (x) { return x * x; }, c: 'y', d: 1, w: 1.5, a: -.7, b: 2.15 }, { f: function (x) { return (x - 1) * (x - 1); }, c: 'b', w: 2.3, a: -.7, b: 3.15 }], sg: [[.55, 2.3, 1.45, 2.3, 'r', 0, 1.6, 1]], tx: [[1.05, 2.72, '1 만큼', { c: 'r', z: 11 }], [.62, 4.25, 'y = x^2', { z: 12 }], [3.25, 2.6, 'y = (x − 1)^2', { c: 'b', a: 's', z: 12 }]] }),
          box: [NB(XINT('α', 'β', pw('(x − α)', 'n')) + ' = ' + XINT('0', 'β − α', pw('x', 'n')))],
          t: ['곡선 ' + NB('y = ' + sq('(x − 1)')) + ' 은 곡선 ' + NB('y = ' + X2) + ' 을 x축의 방향으로 1 만큼 평행이동한 것이다. 옮겨도 넓이는 같다. <b>구간도 같이 옮긴다.</b>', NB(XINT('1', '3', sq('(x − 1)')) + ' = ' + XINT('0', '2', X2) + ' = ' + fr('8', '3')) + ' 이다. ' + NB(X2 + ' − 2x + 1') + ' 로 전개해서 적분하지 않는다.'] },
        { k: 'walk', h: '한 덩어리로 보고 옮긴다', q: XINT('1', '4', '{' + sq('(x − 1)') + ' + 2(x − 1)}') + ' 의 값은?',
          steps: [['x − 1 을 한 덩어리로 본다', '식이 모두 (x − 1) 로 쓰여 있고 아래끝이 1 이다. 옮기면 아래끝이 0 이 된다.'],
            [NB(XINT('0', '3', '(' + X2 + ' + 2x)')), '그래프를 x축의 방향으로 −1 만큼 옮긴다. 구간 1 에서 4 까지도 0 에서 3 까지로 옮긴다.'],
            ['9 + 9 = 18', NB(fr('1', '3') + X3 + ' + ' + X2) + ' 에 3 을 넣는다. 아래끝이 0 이라 뺄 것이 없다.']], a: '18',
          ask: ['옮기면 무엇이 편해졌나?', '전개가 사라졌고, 아래끝이 0 이 되어 대입을 한 번만 한다. 정적분 계산에서 실수는 대부분 아래끝을 넣고 뺄 때 나온다.'] },
        { k: 'rule', h: '일차함수의 정적분은 가운데 함숫값으로 읽는다',
          f: XPL({ x: [-.7, 6.1], y: [-.7, 4.5], h: 196, xt: [], yt: [], fill: [{ f: function (x) { return .5 * x + 1; }, a: 1, b: 5, c: 'b' }], fs: [{ f: function (x) { return .5 * x + 1; }, c: 'b', w: 2.3 }], sg: [[1, 2.5, 5, 2.5, 'r', 1, 1.6], [1, 1.5, 1, 2.5, 'r', 1, 1.6], [3, 0, 3, 2.5, 'y', 1, 1.1], [1, 0, 1, 1.5, 'k', 0, 1.1], [5, 0, 5, 3.5, 'k', 0, 1.1]], ps: [[3, 2.5, '', 'n', 'r']], tx: [[1, 0, 'a', { dy: 15, z: 13 }], [3, 0, 'm', { dy: 15, z: 13 }], [5, 0, 'b', { dy: 15, z: 13 }], [3, 2.5, 'f(m)', { c: 'r', dx: -20, dy: -8, z: 12 }], [5.55, 4.05, 'y = f(x)', { c: 'b', a: 'e', dx: 8, z: 12 }]] }),
          box: ['일차함수 f(x) 에 대하여', NB(XINT('a', 'b', 'f(x)') + ' = (b − a) × f(m)') + ', ' + NB('m = ' + fr('a + b', '2'))],
          t: ['구간의 한가운데 x = m 에서의 함숫값 f(m) 을 y좌표로 하는 직선 y = f(m) 을 그으면, 오른쪽에서 넘치는 삼각형과 왼쪽에서 모자라는 삼각형이 합동이다. 그래서 사다리꼴의 넓이가 직사각형의 넓이와 같다.', NB(XINT('1', '5', '(2x + 1)') + ' = 4 × 7 = 28') + ' 이다. 가운데 x = 3 에서의 함숫값이 7 이다.', '그래프가 x축 아래로 내려가도 그대로 쓴다. 가운데 함숫값이 음수이면 정적분도 음수다.'] },
        { k: 'walk', h: '함숫값 하나로 정적분을 안다', q: '일차함수 f(x) 에 대하여 f(3) = 4 일 때, ' + XINT('1', '5', 'f(x)') + ' 의 값은?',
          steps: [['1 과 5 의 한가운데가 3', '함숫값이 주어진 x = 3 이 구간 1 ≤ x ≤ 5 의 한가운데인지 먼저 본다.'],
            [NB(XINT('1', '5', 'f(x)') + ' = 4 × 4 = 16'), '(구간의 길이) × (가운데 함숫값) 이다.']], a: '16',
          ask: ['f(x) 의 식은 정해지는가?', '정해지지 않는다. 기울기가 달라도 가운데에서의 함숫값 f(3) 이 같으면 정적분은 같다. 식을 구하려 들면 풀리지 않는 문제다.'] },
        { k: 'trap', h: '구간을 같이 옮기지 않는 실수',
          f: X2FG.mv,
          bad: NB(XINT('1', '3', sq('(x − 1)'))) + ' 에서 식만 ' + X2 + ' 으로 바꾸고 ' + NB(XINT('1', '3', X2)) + ' 를 계산한다.',
          good: '그래프를 옮기면 <b>구간도 같이</b> 옮긴다. ' + NB(XINT('0', '2', X2) + ' = ' + fr('8', '3')) + ' 이다.' }
      ] }
  ]);

  // ════════ X3 확률과 통계 실전 ════════
  /* 2027-01-01 민우: "미적분1, 확통, 대수 다른 내용들도 마찬가지로 어려운 모의고사, 수능문제 푸는데 큰 도움이 되어야해."
     확률과 통계 단원(P1~P6)의 카드에 있는 내용은 되풀이하지 않는다. 28~30번에서 갈리는 지점만 다룬다. 수는 tools 밖 x3chk.js 로 모두 세어 확인했다. */
  var X3C = function (n, r) { return M.cn(n, r, 'C'); }, X3H = function (n, r) { return M.cn(n, r, 'H'); };
  var X3BOX = '빈 상자가 있다. 한 개의 동전을 던져 앞면이 나오면 상자에 공 1개를 넣고, 뒷면이 나오면 상자에 공이 있을 때만 공 1개를 꺼낸다. 이 시행을 4번 반복한다.';
  var X3HD = ['1번째', '2번째', '3번째', '4번째'];
  var X3TB = function (hot) {
    return ['tbl', { cols: ['0', '1', '2', '3', '4'], cn: '공의 개수', lw: 58, ch: 34, rows: [{ n: '1번 뒤', v: ['1/2', '1/2', '', '', ''] }, { n: '2번 뒤', v: ['1/2', '1/4', '1/4', '', ''] },
      { n: '3번 뒤', v: ['3/8', '3/8', '1/8', '1/8', ''] }, hot ? { n: '4번 뒤', v: ['3/8', '1/4', '1/4', '1/16', '1/16'], hc: 2 } : { n: '4번 뒤', v: ['3/8', '1/4', '1/4', '1/16', '1/16'], hl: 1 }] }];
  };
  var X3F5 = ['p1func', { yn: 'X', x: [1, 2, 3, 4, 5], y: [1, 2, 3, 4, 5], m: [[0, 1, 2], [0, 1, 2], 2, [2, 3, 4], [2, 3, 4]], fix: [2] }];

  var X3DN = function (v) {   // 확률밀도함수의 그래프(세 점 (0, 0), (1, 1/2), (4, 0)). 0: 높이 h, 1: 2 부터 4 까지, 2: 높이 k 인 직사각형에서 뺀 몫
    var R = function (x) { return (4 - x) / 6; }, L = function (x) { return x / 2; }, o = { x: [-.55, 4.75], y: [-.13, .72], h: 172, xt: [], yt: [], xl: 'x', sg: [[0, 0, 1, .5, 'b', 0, 2.3], [1, .5, 4, 0, 'b', 0, 2.3], [0, .5, 1, .5, 'y', 1, 1.1], [1, 0, 1, .5, 'y', 1, 1.1]], tx: [[1, 0, '1', { dy: 15, z: 12 }], [4, 0, '4', { dy: 15, z: 12 }]] };
    if (v === 1) { o.fill = [{ f: R, a: 2, b: 4, c: 'b' }]; o.sg.push([2, 0, 2, 1 / 3, 'r', 1, 1.4]); o.tx.push([2, 0, '2', { dy: 15, z: 12 }], [0, .5, '1/2', { a: 'e', dx: -7, dy: 4, z: 12 }], [2, 1 / 3, '1/3', { c: 'r', dx: 13, dy: -4, z: 12 }]); }
    else if (v === 2) { o.fill = [{ f: function () { return .5; }, g: L, a: 0, b: 1, c: 'r' }, { f: L, a: 0, b: 1, c: 'b' }]; o.sg.push([1, .5, 4, .5, 'r', 1, 1.3], [0, .5, 1, .5, 'r', 0, 1.6], [4, 0, 4, .5, 'y', 1, 1.1]); o.tx.push([0, .5, 'k', { a: 'e', dx: -7, dy: 4, z: 13 }], [3.1, .5, 'y = k', { c: 'r', dy: -7, z: 12 }], [2.6, .25, 'y = f(x)', { c: 'b', a: 's', dx: 6, dy: -4, z: 12 }]); }
    else o.tx.push([0, .5, 'h', { a: 'e', dx: -7, dy: 4, z: 13 }]);
    return XPL(o);
  };
  var X3CT = function (v) {   // 조건부확률의 표. 0: 갑의 합, 1: 짝수의 개수
    if (v === 1) return ['tbl', { cols: ['0장', '1장', '2장', '3장'], cn: '짝수', lw: 64, cw: 52, ch: 30, z: 13, rows: [{ n: '경우의 수', v: ['4', '18', '12', '1'] }, { n: '세 수의 곱', v: ['홀수', '짝수', '짝수', '짝수'] }, { n: '세 수의 합', v: ['홀수', '짝수', '홀수', '짝수'] }] }];
    return ['tbl', { cols: ['3', '4', '5', '6'], cn: '갑의 합', lw: 86, cw: 46, ch: 30, z: 13, rows: [{ n: '갑의 경우', v: ['2', '3', '2', '1'] }, { n: '을이 작은 경우', v: ['1', '3', '6', '8'] }, { n: '곱', v: ['2', '9', '12', '8'], hl: 1 }] }];
  };
    var X3B = 'X̄', X3E2 = 'E(' + pw('X', '2') + ')';
  var X3PT = function (v, hot) { var o = { x: ['1', '2', '3', '4', '5'], rows: [{ n: 'P(X = x)', v: v, s: '1' }] }; if (hot) o.hot = hot; return ['p5tab', o]; };
  var X3N1 = function (v) { var o = { c: [{ m: 11, s: 3 }], x: [2, 20], ax: [11], xt: [[8, '8'], [11, 'm'], [14, '14']] }; if (v) o.sh = [[2, 8, 'a'], [14, 20, 'a']]; else o.sd = [[8, 11, '3'], [11, 14, '3']]; return ['p5norm', o]; };
  var X3GAP = function (t) { return ['p1line', { w: 24, rows: [{ c: ['', t, '', t, '', t, '', t, ''], hot: [0, 2, 4, 6, 8] }] }]; };
  var X3N2 = ['p5norm', { c: [{ m: 10, s: 2, k: 'a', t: 'y = f(x)', at: [8.2, 10, 'e'] }, { m: 14, s: 2, k: 'b', t: 'y = g(x)', at: [15.8, 10, 's'] }], x: [4, 20], ax: [12], xt: [[10, '10'], [12, '12'], [14, 'm']] }];
  var X3U = (function () {   // 확률과 통계 실전(통계 쪽)의 값을 바꿔 보는 그림과 아랫줄
    var U = {}, G = function (m, s) { return function (x) { return Math.exp(-(x - m) * (x - m) / (2 * s * s)); }; },
      gcd = function (a, b) { return b ? gcd(b, a % b) : a; },
      FS = function (n, d) { var g = gcd(n, d); n /= g; d /= g; return d === 1 ? String(n) : n + '/' + d; },      // 그림 글
      FH = function (n, d) { var g = gcd(n, d); n /= g; d /= g; return d === 1 ? String(n) : fr(String(n), String(d)); },   // 카드 글
      FN = function (n, d) { return n / gcd(n, d); };   // 조사를 정하는 수(분자)
    // pmf:0 — P(X = 1) = P(X = 5) = a, P(X = 2) = P(X = 4) = b, P(X = 3) = 1/3 (a 는 12분의 몇)
    U.pm = function (a) {
      var b = 4 - a, p = [a, b, 4, b, a], col = ['b', 'g', 'a', 'g', 'b'];
      return XPL({ x: [-.3, 6.1], y: [-.05, .47], h: 184, xt: [1, 2, 3, 4, 5], yt: [], sg: p.map(function (q, i) { return [i + 1, 0, i + 1, q / 12, col[i], 0, 6]; }), tx: p.map(function (q, i) { return [i + 1, q / 12, FS(q, 12), { c: col[i], dy: -9, z: 12 }]; }) });
    };
    U.pmc = function (a) {
      var b = 4 - a, v = 6 * a + 8;
      return NB('a = ' + FH(a, 12)) + ' 이면 ' + NB('b = ' + FH(b, 12)) + ' ' + X1JP(FN(b, 12), '이다.', '다.') + ' 파란 막대 둘의 길이가 같고 초록 막대 둘의 길이도 같으므로 ' + NB('E(X) = 3') + ' 이다. ' + NB('V(X) = 4 × 2a + 1 × 2b = ' + FH(8 * a, 12) + ' + ' + FH(2 * b, 12) + ' = ' + FH(v, 12)) + ' ' + X1JP(FN(v, 12), '이다.', '다.');
    };
    // dens:0 — 세 점 (0, 0), A(1, h), (b, 0) 을 이은 그래프. 넓이가 1 이므로 h = 2/b
    U.dn0 = function (b) {
      var h = 2 / b, f = function (x) { return x <= 1 ? h * x : h * (b - x) / (b - 1); };
      return XPL({ x: [-.75, 5.7], y: [-.2, 1.28], h: 190, xt: [], yt: [], fill: [{ f: f, a: 0, b: b, c: 'b' }], sg: [[0, 0, 1, h, 'b', 0, 2.3], [1, h, b, 0, 'b', 0, 2.3], [0, h, 1, h, 'y', 1, 1.1], [1, 0, 1, h, 'y', 1, 1.1]], ps: [[1, h, '', 'n', 'b']],
        tx: [[1, h, 'A', { c: 'b', a: 's', dx: 6, dy: -6, z: 12.5 }], [1, 0, '1', { dy: 15, z: 12 }], [b, 0, String(b), { dy: 15, z: 12 }], [0, h, FS(2, b), { a: 'e', dx: -7, dy: 4, z: 12 }]] });
    };
    U.dn0c = function (b) {
      return NB('b = ' + b) + ' 이면 그래프와 x축으로 둘러싸인 부분은 밑변의 길이가 ' + b + ', 높이가 h 인 삼각형이다. 넓이가 1 이므로 ' + NB(fr('1', '2') + ' × ' + b + ' × h = 1') + ' 에서 ' + NB('h = ' + FH(2, b)) + ' ' + X1JP(FN(2, b), '이다.', '다.') + ' 점 A 의 y좌표가 h 다.';
    };
    // dens:2 — 세 점 (0, 0), (1, 1/2), (4, 0) 을 이은 그래프에서 c 부터 4 까지
    U.dn1 = function (c) {
      var R = function (x) { return (4 - x) / 6; }, tx = [[1, 0, '1', { dy: 15, z: 12 }], [4, 0, '4', { dy: 15, z: 12 }], [0, .5, '1/2', { a: 'e', dx: -7, dy: 4, z: 12 }]], sg = [[0, 0, 1, .5, 'b', 0, 2.3], [1, .5, 4, 0, 'b', 0, 2.3], [0, .5, 1, .5, 'y', 1, 1.1], [1, 0, 1, .5, c === 1 ? 'r' : 'y', 1, c === 1 ? 1.4 : 1.1]];
      if (c > 1) { sg.push([c, 0, c, R(c), 'r', 1, 1.4]); tx.push([c, 0, String(c), { dy: 15, z: 12 }], [c, R(c), 'f(' + c + ')', { c: 'r', a: 's', dx: 7, dy: -5, z: 12 }]); }
      return XPL({ x: [-.55, 4.75], y: [-.13, .72], h: 172, xt: [], yt: [], xl: 'x', fill: [{ f: R, a: c, b: 4, c: 'b' }], sg: sg, tx: tx });
    };
    U.dn1c = function (c) {
      return NB('c = ' + c) + ' 이면 ' + NB('P(' + c + ' ≤ X ≤ 4)') + ' 는 칠한 직각삼각형의 넓이다. 밑변의 길이는 ' + NB('4 − ' + c + ' = ' + (4 - c)) + ' 이고 높이는 f(' + c + ') 다.';
    };
    // 정규분포곡선 한 장: 곡선, x축, 아래 눈금 글
    var NP = function (o) {
      var sg = [[o.x[0], 0, o.x[1], 0, 'k', 0, 1.3, 1]].concat(o.sg || []);
      return XPL({ x: o.x, y: [-.27, 1.22], h: o.h || 186, ax: 0, fill: o.fill, fs: o.fs, sg: sg, ps: o.ps, tx: [[o.x[1], 0, 'x', { a: 's', dx: 5, dy: 4, z: 13 }]].concat(o.tx || []) });
    };
    // nsym:0 — f(8) = f(b) 인 곡선. 평균은 (8 + b)/2
    U.ns0 = function (b) {
      var m = (8 + b) / 2, d = (b - 8) / 2, g = G(m, 3), y = g(8);
      return NP({ x: [1, 24.5], fs: [{ f: g, a: 1, b: 24.5, c: 'b', w: 2.2 }], sg: [[m, 0, m, 1.14, 'y', 1, 1.2], [8, y, b, y, 'r', 1, 1.4], [8, 0, 8, y, 'y', 1, 1], [b, 0, b, y, 'y', 1, 1]], ps: [[8, y, '', 'n', 'r'], [b, y, '', 'n', 'r']],
        tx: [[8, y, 'A', { c: 'r', a: 'e', dx: -7, dy: -3, z: 12.5 }], [b, y, 'B', { c: 'r', a: 's', dx: 7, dy: -3, z: 12.5 }], [8, 0, '8', { dy: 15, z: 12 }], [b, 0, String(b), { dy: 15, z: 12 }], [m, 0, 'm', { dy: 15, z: 13 }], [(8 + m) / 2, y, String(d), { c: 'g', dy: y > .5 ? 14 : -6, z: 12.5, b: 1 }], [(b + m) / 2, y, String(d), { c: 'g', dy: y > .5 ? 14 : -6, z: 12.5, b: 1 }]] });
    };
    U.ns0c = function (b) {
      var m = (8 + b) / 2;
      return NB('f(8) = f(' + b + ')') + ' 이면 곡선 위의 두 점 A, B 의 y좌표가 같다. 곡선이 직선 x = m 에 대하여 대칭이므로 8 과 ' + b + ' ' + X1JP(b, '은', '는') + ' m 에서 같은 거리에 있다. ' + NB('m = ' + fr('8 + ' + b, '2') + ' = ' + m) + ' ' + X1JP(m, '이다.', '다.');
    };
    // nsym:1 — a = 8, b = 14, m = 11 일 때 세 조건
    U.ns1 = function (v) {
      var g = G(11, 3), y = g(8), base = { x: [1, 21.5], fs: [{ f: g, a: 1, b: 21.5, c: 'b', w: 2.2 }], sg: [[11, 0, 11, 1.14, 'y', 1, 1.2]], tx: [[8, 0, '8', { dy: 15, z: 12 }], [14, 0, '14', { dy: 15, z: 12 }], [11, 0, 'm', { dy: 15, z: 13 }]] };
      if (v === 0) { base.sg.push([8, y, 14, y, 'r', 1, 1.4], [8, 0, 8, y, 'y', 1, 1], [14, 0, 14, y, 'y', 1, 1]); base.ps = [[8, y, '', 'n', 'r'], [14, y, '', 'n', 'r']]; base.tx.push([8, y, 'A', { c: 'r', a: 'e', dx: -7, dy: -3, z: 12.5 }], [14, y, 'B', { c: 'r', a: 's', dx: 7, dy: -3, z: 12.5 }]); }
      else { base.fill = [{ f: g, a: 1, b: 8, c: 'b' }, { f: g, a: 14, b: 21.5, c: v === 1 ? 'b' : 'r' }]; if (v === 2) base.fill.push({ f: g, a: 8, b: 14, c: 'g' }); base.sg.push([8, 0, 8, y, 'k', 0, 1.1], [14, 0, 14, y, 'k', 0, 1.1]); }
      return NP(base);
    };
    U.ns1c = function (v) {
      if (v === 0) return NB('f(8) = f(14)') + ' 이면 곡선 위의 두 점 A, B 의 y좌표가 같다. 8 과 14 는 m 에서 같은 거리에 있으므로 ' + NB('8 + 14 = 2m') + ' 이다.';
      if (v === 1) return NB('P(X ≤ 8) = P(X ≥ 14)') + ' 이면 칠한 두 부분의 넓이가 같다. 곡선이 직선 x = m 에 대하여 대칭이므로 ' + NB('8 + 14 = 2m') + ' 이다.';
      return 'P(X ≤ 14) 는 파란 부분과 초록 부분의 넓이의 합이고, P(X ≥ 8) 은 초록 부분과 붉은 부분의 넓이의 합이다. ' + NB('P(X ≤ 8) + P(X ≤ 14) = 1') + ' 이면 이 둘이 같으므로 파란 부분과 붉은 부분의 넓이가 같다. 둘째 줄의 조건이 된다.';
    };
    // nsym:3 — N(10, 2^2) 과 N(m, 2^2) 의 곡선이 만나는 점
    U.ns3 = function (m) {
      var f = G(10, 2), g = G(m, 2), p = (10 + m) / 2, y = f(p);
      return NP({ x: [4, 28.5], fs: [{ f: f, a: 4, b: 28.5, c: 'b', w: 2.2 }, { f: g, a: 4, b: 28.5, c: 'r', w: 2.2 }], sg: [[p, 0, p, 1.14, 'y', 1, 1.2], [10, 0, 10, 1, 'b', 1, 1], [m, 0, m, 1, 'r', 1, 1]], ps: [[p, y, '', 'n', 'k']],
        tx: [m <= 18 ? [p, y, 'P', { a: 's', dx: 6, dy: 4, z: 12.5 }] : [p, y + .14, 'P', { a: 's', dx: 4, z: 12.5 }], [10, 0, '10', { dy: 15, z: 12, c: 'b' }], [m, 0, 'm', { dy: 15, z: 13, c: 'r' }], [p, 0, String(p), { dy: 15, z: 12 }], [10, 1.07, 'y = f(x)', { c: 'b', z: 11 }], [m, 1.07, 'y = g(x)', { c: 'r', z: 11 }]] });
    };
    U.ns3c = function (m) {
      var p = (10 + m) / 2;
      return NB('m = ' + m) + ' 이면 두 곡선은 x좌표가 ' + p + ' 인 점 P 에서 만난다. ' + p + ' ' + X1JP(p, '은', '는') + ' 두 평균 10 과 ' + m + ' 의 평균이다. 문제에서는 ' + NB('f(12) = g(12)') + ' 이므로 두 곡선이 x좌표가 12 인 점에서 만난다.';
    };
    // nsym:4 — 곡선 y = g(x) (평균 m, 표준편차 2) 위의 두 점 C(m − 3), D(m + 3) 과 점 Q(20, g(20))
    U.ns4 = function (m) {
      var g = G(m, 2), L = g(m + 3), q = g(20), ok = Math.abs(20 - m) <= 3, tx = [[m - 3, L, 'C', { a: 'e', dx: -5, dy: -7, z: 12.5 }], [m + 3, L, 'D', { a: 's', dx: 5, dy: -7, z: 12.5 }], [20, 0, '20', { dy: 15, z: 12.5, c: 'r', b: 1 }]];
      if (Math.abs(m - 20) >= 2) tx.push([m, 0, 'm', { dy: 15, z: 13 }]); else if (m !== 20) tx.push([m, 0, 'm', { a: m < 20 ? 'e' : 's', dx: m < 20 ? -2 : 2, dy: 15, z: 13 }]);
      if (Math.abs(20 - m) !== 3) tx.push([20, q, 'Q', { c: 'r', a: m >= 20 ? 'e' : 's', dx: m >= 20 ? -7 : 7, dy: -5, z: 12.5 }]);
      return NP({ x: [9, 31.5], fs: [{ f: g, a: 9, b: 31.5, c: 'b', w: 2.2 }], sg: [[m, 0, m, 1.14, 'y', 1, 1.2], [9, L, 31.5, L, 'g', 1, 1.2], [20, 0, 20, q, 'r', 1, 1.3]], ps: [[m - 3, L, '', 'n', 'b'], [m + 3, L, '', 'n', 'b'], [20, q, '', 'n', 'r']], tx: tx });
    };
    U.ns4c = function (m) {
      var a = m - 3, b = m + 3, h = NB('m = ' + m) + ' 이면 곡선 ' + NB('y = g(x)') + ' 위의 두 점 C, D 의 x좌표는 ' + a + ', ' + b + ' 이고 y좌표는 ' + NB('g(m + 3)') + ' 이다. 초록 점선이 직선 CD 다. ';
      if (a === 20 || b === 20) return h + '점 Q(20, g(20)) 은 점 ' + (a === 20 ? 'C' : 'D') + ' 와 같은 점이다. ' + NB('g(20) = g(m + 3)') + ' 이어서 ' + NB('f(13) ≤ g(20)') + ' 이 성립한다.';
      if (a < 20 && 20 < b) return h + '20 은 ' + a + ' ' + X1JP(a, '과', '와') + ' ' + b + ' 사이에 있으므로 점 Q(20, g(20)) 은 직선 CD 보다 위에 있다. ' + NB('f(13) ≤ g(20)') + ' 이 성립한다.';
      return h + '20 은 ' + a + ' ' + X1JP(a, '과', '와') + ' ' + b + ' 사이에 있지 않으므로 점 Q(20, g(20)) 은 직선 CD 보다 아래에 있다. ' + NB('f(13) ≤ g(20)') + ' 이 성립하지 않는다.';
    };
    // xsum:0 — 0, 1, 1, 2 가 적힌 카드를 4번 꺼낼 때 표본평균이 k/4
    U.xsc = function (k) {
      var L = [], c2, c1, c0, p;
      for (c2 = Math.floor(k / 2); c2 >= 0; c2--) { c1 = k - 2 * c2; c0 = 4 - c1 - c2; if (c0 < 0) continue; p = []; if (c2) p.push('2 가 ' + c2 + '번'); if (c1) p.push('1 이 ' + c1 + '번'); if (c0) p.push('0 이 ' + c0 + '번'); L.push('「' + p.join(', ') + '」'); }
      return NB(X3B + ' = ' + FH(k, 4)) + ' 이면 네 수의 합이 ' + NB('4 × ' + FH(k, 4) + ' = ' + k) + ' ' + X1JP(k, '이다.', '다.') + ' 네 수의 합이 ' + k + ' ' + X1JP(k, '이', '가') + ' 되는 것은 ' + L.join(', ') + ' 일 때다.';
    };
    // xsum:1 — 0, 2 가 적힌 카드를 n번 꺼낸 수의 합 S 와 한 번 꺼낸 수의 n배
    U.xvc = function (v) {
      var n = [4, 9, 16][v], r = [2, 3, 4][v];
      return 'n = ' + n + ' 이면 합 S 의 평균은 ' + NB(n + ' × 1 = ' + n) + ', 분산은 ' + NB(n + ' × 1 = ' + n) + ', 표준편차는 ' + r + ' ' + X1JP(r, '이다.', '다.') + ' 한 번 꺼낸 수를 ' + n + '배 한 ' + n + 'X 의 분산은 ' + NB(sq(String(n)) + ' × 1 = ' + n * n) + ', 표준편차는 ' + n + ' ' + X1JP(n, '이다.', '다.');
    };
    return U;
  })();
  // 2027-01-02 경우의 수·확률 여섯 주제에 값을 바꿔 보는 그림과 아랫줄 (x3.js 에 한 번 붙인 조각)
  var X3V = (function () {
    var V = {}, rng = function (a, b) { var r = [], i; for (i = a; i <= b; i++) r.push(i); return r; },
      cmb = function (n, r) { var c = 1, i; if (r < 0 || r > n) return 0; for (i = 1; i <= r; i++) c = c * (n - r + i) / i; return Math.round(c); };
    // fcnt:0 — f(3) = p 일 때 나머지 값이 갈 수 있는 곳
    V.fc = function (p) { var lo = rng(0, p - 1), hi = rng(p - 1, 4); return ['p1func', { yn: 'X', x: [1, 2, 3, 4, 5], y: [1, 2, 3, 4, 5], m: [lo, lo, p - 1, hi, hi], fix: [2] }]; };
    V.fcc = function (p) {
      var h1 = p * (p + 1) / 2, q = 6 - p, h2 = q * (q + 1) / 2;
      return NB('f(3) = ' + p) + ' 이면 f(1), f(2) 는 ' + p + ' 이하인 ' + rng(1, p).join(', ') + ' 에서 중복을 허락하여 2개 고른다. ' + NB(X3H(p, 2) + ' = ' + h1) + ' 가지다. f(4), f(5) 는 ' + p + ' 이상인 ' + rng(p, 5).join(', ') + ' 에서 중복을 허락하여 2개 고른다. ' + NB(X3H(q, 2) + ' = ' + h2) + ' 가지다.';
    };
    // tuple:0 — a + b + c = n 인 자연수의 순서쌍을 a < b, a = b, a > b 로 나누기
    V.tp = function (n) { var T = cmb(n - 1, 2), e = Math.floor((n - 1) / 2), h = (T - e) / 2; return ['p1part', { tot: '순서쌍 ' + T + '개', seg: [[h, String(h), 'a 가 작음', 'a'], [e, String(e), '같음', 'x'], [h, String(h), 'b 가 작음', 'b']] }]; };
    V.tpc = function (n) {
      var T = cmb(n - 1, 2), e = Math.floor((n - 1) / 2), h = (T - e) / 2;
      return NB('a + b + c = ' + n) + ' 을 만족시키는 자연수의 순서쌍은 모두 ' + NB(X3H(3, n - 3) + ' = ' + X3C(n - 1, 2) + ' = ' + T) + ' 개다. a = b 인 것은 ' + NB('2a + c = ' + n) + ' 에서 a = ' + rng(1, e).join(', ') + ' 의 ' + e + '개다. 남은 ' + (T - e) + '개의 절반인 ' + h + '개가 a &lt; b 다.';
    };
    // apart:0 — 동전을 7번 던져 앞면이 k번, 앞면이 연속하지 않는 경우
    V.gp = function (k) { var m = 7 - k, c = [''], hot = [0], i; for (i = 0; i < m; i++) { c.push('뒤', ''); hot.push(2 * i + 2); } return ['p1line', { w: m > 4 ? 22 : 24, rows: [{ c: c, hot: hot }] }]; };
    V.gpc = function (k) {
      var m = 7 - k, h = '앞면이 ' + k + '번이면 뒷면은 ' + m + '번이다. 뒷면 ' + m + '개를 먼저 놓으면 사이사이 ' + (m - 1) + '자리와 양 끝 2자리, 모두 ' + (m + 1) + '자리가 생긴다. ';
      if (m + 1 < k) return h + '앞면 ' + k + '개를 서로 다른 자리에 넣을 수 없으므로 0가지다.';
      return h + '이 가운데 ' + k + '자리를 골라 앞면을 넣으므로 ' + NB(X3C(m + 1, k) + ' = ' + cmb(m + 1, k)) + ' 가지다.';
    };
    // split:0 — 주사위를 n번 던져 나온 눈의 수의 곱이 짝수인 경우
    V.sp = function (n) { var a = [], l = [], i; for (i = 0; i < n; i++) { a.push(3); l.push((i + 1) + '번째'); } return ['p1slots', { n: a, lab: l, note: ['', '', '두', '세', '네'][n] + ' 눈이 모두 홀수', res: a.join(' × ') + ' = ' + Math.pow(3, n) }]; };
    V.spc = function (n) {
      var a = Math.pow(6, n), b = Math.pow(3, n);
      return '주사위를 ' + n + '번 던지면 전체는 ' + NB(pw('6', String(n)) + ' = ' + a) + ' 가지, 눈이 모두 홀수인 것은 ' + NB(pw('3', String(n)) + ' = ' + b) + ' 가지다. 곱이 짝수인 경우는 ' + NB(a + ' − ' + b + ' = ' + (a - b)) + ' 가지다.';
    };
    // state:0 — 시행을 한 번씩 늘려 가며 채우는 표
    V.st = function (v) {
      var D = [['1/2', '1/2', '', '', ''], ['1/2', '1/4', '1/4', '', ''], ['3/8', '3/8', '1/8', '1/8', ''], ['3/8', '1/4', '1/4', '1/16', '1/16']], R = [], i;
      for (i = 0; i < 4; i++) R.push({ n: (i + 1) + '번 뒤', v: i <= v ? D[i] : ['', '', '', '', ''] });
      R[v].hc = 0;
      return ['tbl', { cols: ['0', '1', '2', '3', '4'], cn: '공의 개수', lw: 58, ch: 34, rows: R }];
    };
    V.stc = function (v) {
      var H = fr('1', '2');
      if (v === 0) return '처음에 상자는 비어 있다. 앞면이 나오면 공이 1개가 되고, 뒷면이 나오면 꺼낼 공이 없어 그대로 0개다. 0개일 확률과 1개일 확률이 ' + H + ' 씩이다.';
      var Q = fr('1', '4'), E = fr('3', '8'), row = function (n, p0, p1, r) { return n + '번 뒤에 0개일 확률은 ' + p0 + ', 1개일 확률' + (p0 === p1 ? '도 ' : '은 ') + p1 + ' 이다. 두 경우 모두 뒷면이 나오면 ' + (n + 1) + '번 뒤에 0개가 된다. ' + NB(p0 + ' × ' + H + ' + ' + p1 + ' × ' + H + ' = ' + r) + ' 이다.'; };
      if (v === 1) return row(1, H, H, H);
      if (v === 2) return row(2, H, Q, E);
      return row(3, E, E, E) + ' 줄마다 확률의 합은 1 이다.';
    };
    // ctab:0 — 주사위를 한 번 던질 때, 조건에 맞는 눈만 남기기
    var CD = [[2, 4, 6], [1, 3, 5], [3, 4, 5, 6]];
    V.cd = function (v) { var A = CD[v]; return ['p3row', { n: 6, cols: 6, a: A.filter(function (x) { return x >= 4; }), b: A.filter(function (x) { return x < 4; }), leg: [[['a', '조건에 맞고 4 이상'], ['b', '조건에 맞고 3 이하']]] }]; };
    V.cdc = function (v) {
      var A = CD[v], a = A.filter(function (x) { return x >= 4; });
      return '눈의 수가 ' + ['짝수인', '홀수인', '3 이상인'][v] + ' 경우는 ' + A.join(', ') + ' 의 ' + A.length + '가지다. 이 ' + A.length + '가지만 전체로 본다. 그 가운데 4 이상인 것은 ' + a.join(', ') + ' 의 ' + a.length + '가지이므로 구하는 확률은 ' + fr(String(a.length), String(A.length)) + ' 이다. 조건이 없을 때의 확률 ' + NB(fr('3', '6') + ' = ' + H2) + ' 과 다르다.';
    };
    var H2 = fr('1', '2');
    return V;
  })();

  var X3P3 = ['p5tab', { x: ['0', '1', '2'], rows: [{ n: 'P(X = x)', v: ['1/4', '1/2', '1/4'], s: '1' }] }];

  L.add('X3', [
    { id: 'fcnt', n: '조건이 여럿인 함수의 개수', s: '조건이 가장 많이 걸린 값부터 정한다', ty: [], chk: [],
      gist: { f: X3F5, box: ['조건이 <b>가장 많이 걸린 값</b>을 먼저 정하고, 그 값마다 나머지를 센다', NB('f(f(a)) = b') + ' 는 ' + NB('f(a) = p') + ' 로 놓고 p 마다 따진다'], t: ['크기 조건이 붙은 값들은 고르기만 하면 어디로 갈지 정해진다. 등호가 있으면 중복조합, 없으면 조합이다.'] },
      cards: [
        { k: 'see', h: '조건이 몰린 값',
          t0: ['집합 ' + NB('X = {1, 2, 3, 4, 5}') + ' 에서 X 로의 함수 f 가 두 조건 f(1) ≤ f(2) ≤ f(3) ≤ f(4) ≤ f(5), ' + NB('f(f(3)) = 3') + ' 을 만족시킨다. 두 조건에 모두 나오는 값은 f(3) 하나다. 그림은 첫째 조건만 보고 나머지 값이 갈 수 있는 곳을 그린 것이다. 막대로 f(3) 의 값을 바꿔 본다.'],
          f: X3V.fc, ctl: { k: 'slide', min: 1, max: 5, step: 1, v: 3, name: 'f(3) 의 값', lab: function (v) { return 'f(3) = ' + v; } }, cap: X3V.fcc,
          t: ['f(3) 이 정해지면 나머지 값은 두 묶음으로 갈린다. f(1), f(2) 는 f(3) 이하에서, f(4), f(5) 는 f(3) 이상에서 고른다. 두 묶음은 서로 상관이 없으므로 곱한다.', '조건이 여럿인 함수의 개수는 이렇게 <b>조건이 가장 많이 걸린 값</b>부터 정한다. 그 값이 무엇인지에 따라 경우를 나눈다.'] },
        { k: 'rule', h: '조건의 꼴과 세는 법',
          box: ['조건이 가장 많이 걸린 값을 먼저 정한다', '그 값마다 나머지를 세어 더한다'],
          rows: [[NB('f(a) ≤ f(b) ≤ f(c)'), '중복을 허락하여 고른다'], [NB('f(a) &lt; f(b) &lt; f(c)'), '서로 다른 값을 고른다'], [NB('f(f(a)) = b'), NB('f(a) = p') + ' 로 놓으면 ' + NB('f(p) = b')], ['함숫값의 합이 정해짐', '양 끝의 값부터'], ['치역의 원소의 개수가 정해짐', '치역을 고르고, 빠진 값이 있는 함수를 뺀다']], rh: ['조건', '세는 법'],
          t: ['크기 조건이 붙은 값들은 고르기만 하면 어느 값이 어디로 갈지 정해진다. 그래서 나열하지 않고 고르는 방법의 수만 센다.', NB('f(f(a)) = b') + ' 는 화살표를 두 번 따라간다는 뜻이다. 가운데 값 f(a) 를 p 로 놓으면 조건이 ' + NB('f(a) = p,') + ' ' + NB('f(p) = b') + ' 두 개로 풀린다.'] },
        { k: 'walk', h: '두 번 따라가는 조건과 크기 조건', q: '집합 ' + NB('X = {1, 2, 3, 4, 5}') + ' 에 대하여 다음 조건을 만족시키는 함수 ' + NB('f : X → X') + ' 의 개수는?<br>(가) f(1) ≤ f(2) ≤ f(3) ≤ f(4) ≤ f(5)<br>(나) ' + NB('f(f(3)) = 3'),
          steps: [[NB('f(3) = p') + ' 로 놓는다', '두 조건에 모두 나오는 값이 f(3) 이다. (나) 는 ' + NB('f(p) = 3') + ' 이 된다.'],
            ['p &lt; 3 이면 맞지 않는다', '(가) 에서 f(p) ≤ f(3) 이므로 3 ≤ p 가 되어야 한다. p &lt; 3 과 어긋난다.'],
            ['p &gt; 3 이어도 맞지 않는다', '(가) 에서 f(p) ≥ f(3) 이므로 3 ≥ p 가 되어야 한다.'],
            [NB('f(3) = 3'), '남는 경우는 p = 3 뿐이다. 이때 ' + NB('f(f(3)) = f(3) = 3') + ' 이다.', X3F5],
            [NB(X3H(3, 2) + ' × ' + X3H(3, 2) + ' = 6 × 6'), 'f(1), f(2) 는 1, 2, 3 에서, f(4), f(5) 는 3, 4, 5 에서 중복을 허락하여 2개씩 고른다. ' + NB(X3H(3, 2) + ' = ' + X3C(4, 2) + ' = 6') + ' 이다.']], a: '36',
          ask: ['조건 (가) 가 없다면 ' + NB('f(3) = 3') + ' 이라고 할 수 있을까?', '없다. ' + NB('f(3) = 1,') + ' ' + NB('f(1) = 3') + ' 이어도 ' + NB('f(f(3)) = 3') + ' 이다. 크기 조건이 있어서 p 가 3 으로 정해진 것이다.'] },
        { k: 'walk', h: '양 끝부터 정하는 합 조건', q: '집합 ' + NB('X = {1, 2, 3, 4}') + ' 에 대하여 다음 조건을 만족시키는 함수 ' + NB('f : X → X') + ' 의 개수는?<br>(가) f(1) ≤ f(2) ≤ f(3) ≤ f(4)<br>(나) ' + NB('f(1) + f(4) = 5'),
          steps: [['f(1), f(4) 는 1, 4 또는 2, 3', '(나) 에 나오는 두 값이 (가) 의 양 끝이다. 합이 5 이고 f(1) ≤ f(4) 인 것은 둘뿐이다.'],
            ['1, 4 일 때 ' + NB(X3H(4, 2) + ' = 10'), 'f(2), f(3) 은 1 부터 4 까지에서 중복을 허락하여 2개 고른다. ' + NB(X3H(4, 2) + ' = ' + X3C(5, 2)) + ' 이다.', ['p1mono', { pk: ['1', '2', '2', '4'], op: ['≤', '≤', '≤'], nm: ['f(1)', 'f(2)', 'f(3)', 'f(4)'] }]],
            ['2, 3 일 때 ' + NB(X3H(2, 2) + ' = 3'), 'f(2), f(3) 은 2, 3 에서 고른다. 2 와 2, 2 와 3, 3 과 3 이다.'],
            [NB('10 + 3 = 13'), '두 경우는 동시에 일어나지 않으므로 더한다.']], a: '13',
          ask: ['조건 (나) 가 ' + NB('f(1) + f(4) = 4') + ' 라면?', 'f(1), f(4) 가 1, 3 일 때 ' + NB(X3H(3, 2) + ' = 6') + ', 2, 2 일 때 1 이므로 7 이다.'] },
        { k: 'walk', h: '치역의 원소가 3개일 때', q: '집합 ' + NB('X = {1, 2, 3, 4, 5}') + ' 에 대하여 다음 조건을 만족시키는 함수 ' + NB('f : X → X') + ' 의 개수는?<br>(가) ' + NB('f(1) = 1') + '<br>(나) 함수 f 의 치역의 원소의 개수는 3 이다.',
          steps: [['치역은 {1, a, b}', '(가) 에서 1 은 치역의 원소다. 나머지 두 원소 a, b 를 2, 3, 4, 5 에서 고른다. ' + NB(X3C(4, 2) + ' = 6') + ' 이다.'],
            [NB(pw('3', '4') + ' = 81'), 'f(2), f(3), f(4), f(5) 는 1, a, b 가운데 하나다. 이 가운데 a 나 b 가 한 번도 안 나오는 것을 빼야 한다.'],
            ['a 가 없는 것 16, b 가 없는 것 16', 'a 가 없으면 네 값은 1, b 가운데 하나이므로 ' + NB(pw('2', '4') + ' = 16') + ' 이다.'],
            ['둘 다 없는 것 1', '네 값이 모두 1 인 함수는 앞의 두 경우에 다 들어 있다. 한 번만 빼야 하므로 1 을 되돌린다.'],
            [NB('81 − (16 + 16 − 1) = 50'), 'a, b 가 모두 나오는 것의 수다.', ['p1part', { tot: '네 값을 정하는 방법 81개', seg: [[50, '50', 'a, b 가 모두 나옴', 'a'], [31, '31', '빠진 값이 있음', 'x']] }]],
            [NB('6 × 50 = 300'), '치역을 고르는 방법마다 50개씩 있다.']], a: '300',
          ask: ['1 이 빠지는 경우는 왜 따지지 않았을까?', NB('f(1) = 1') + ' 로 이미 정해져 있다. 1 은 빠질 수 없으므로 a 와 b 만 확인하면 된다.'] },
        { k: 'trap', h: '두 번 따라간 값을 곧바로 정하는 실수',
          f: ['p1func', { yn: 'X', x: [1, 2, 3], y: [1, 2, 3], m: [2, [0, 1, 2], 0], fix: [0, 2] }],
          bad: '집합 ' + NB('X = {1, 2, 3}') + ' 에서 X 로의 함수 f 가 ' + NB('f(f(3)) = 3') + ' 을 만족시키면 ' + NB('f(3) = 3') + ' 이라고 보고 ' + NB('3 × 3 = 9') + ' 개라고 답한다.',
          good: NB('f(3) = p') + ' 로 놓고 p 마다 센다. p = 3 이면 f(1), f(2) 가 자유로워 9개다. p = 1 이면 ' + NB('f(1) = 3') + ' 이어야 하고 f(2) 만 자유로워 3개다. p = 2 일 때도 3개다. 모두 <b>15</b>개다. 그림은 p = 1 일 때다.' }
      ] },
    { id: 'tuple', n: '순서쌍의 개수: 전체에서 덜어 내기', s: '바꿔도 같으면 절반, 겹치면 한 번만', ty: [], chk: [],
      gist: { f: ['p1part', { tot: '순서쌍 15개', seg: [[6, '6', 'a 가 작음', 'a'], [3, '3', '같음', 'x'], [6, '6', 'b 가 작음', 'b']] }], box: ['두 문자를 바꿔 써도 식이 같으면 ' + NB('a &lt; b') + ' 인 것과 ' + NB('a &gt; b') + ' 인 것의 개수가 같다', '(전체 − 같은 것) ÷ 2'], t: ['합이 어떤 수 이하라는 조건은 남는 양을 문자 하나로 놓아 등식으로 바꾼다. 곱이 정해지면 소인수마다 지수를 나누어 준다.'] },
      cards: [
        { k: 'see', h: '바꿔 써도 같은 두 문자',
          t0: [NB('a + b + c = 7') + ' 을 만족시키는 자연수 a, b, c 의 순서쌍 (a, b, c) 가운데 a &lt; b 인 것은 몇 개일까? 막대로 7 을 다른 수로 바꿔 본다.'],
          f: X3V.tp, ctl: { k: 'slide', min: 5, max: 9, step: 1, v: 7, name: 'a + b + c 의 값', lab: function (v) { return 'a + b + c = ' + v; } }, cap: X3V.tpc,
          t: ['식 ' + NB('a + b + c = 7') + ' 은 a 와 b 를 바꿔 써도 그대로다. 그래서 a &lt; b 인 순서쌍에서 a, b 를 바꾸면 a &gt; b 인 순서쌍이 하나씩 나온다. 그래서 a &lt; b 인 순서쌍과 a &gt; b 인 순서쌍은 <b>개수가 같다</b>.', 'a = b 인 순서쌍만 따로 세어 전체에서 빼고, 남은 것을 절반으로 나눈다.'] },
        { k: 'rule', h: '덜어 내는 네 가지',
          box: ['조건을 곧바로 세기 어려우면 <b>세기 쉬운 전체</b>에서 덜어 낸다'],
          rows: [['a &lt; b (바꿔도 같은 식)', '(전체 − 같은 것) ÷ 2'], ['합이 n 이하', '남는 양을 문자 하나로'], ['A 또는 B', '더하고, 겹친 것을 뺀다'], ['곱이 정해짐', '소인수마다 지수를 나눈다']], rh: ['조건', '세는 법'],
          t: ['네 가지 모두 중복조합으로 센 전체를 고쳐 쓰는 방법이다. 경우를 하나하나 나누기 전에, 조건이 이 넷 가운데 하나로 바뀌는지 먼저 본다.'] },
        { k: 'walk', h: '한 문자가 다른 문자보다 작을 때', q: '다음 조건을 만족시키는 자연수 a, b, c, d 의 모든 순서쌍 (a, b, c, d) 의 개수는?<br>(가) ' + NB('a + b + c + d = 10') + '<br>(나) a &lt; b',
          steps: [['전체는 ' + NB(X3H(4, 6) + ' = ' + X3C(9, 3) + ' = 84'), '(가) 만 만족시키는 순서쌍이다. 네 문자에 1 씩 먼저 주고 남은 6 을 나눈다.'],
            ['a = b 인 것은 ' + NB('7 + 5 + 3 + 1 = 16'), NB('2a + c + d = 10') + ' 이다. a = 1, 2, 3, 4 일 때 c + d 는 8, 6, 4, 2 이고, 자연수인 해는 차례로 7, 5, 3, 1 개다.'],
            [NB('(84 − 16) ÷ 2 = 34'), '(가) 는 a 와 b 를 바꿔 써도 같은 식이다. a ≠ b 인 68개의 절반이 a &lt; b 다.', ['p1part', { tot: '순서쌍 84개', seg: [[34, '34', 'a 가 작음', 'a'], [16, '16', '같음', 'x'], [34, '34', 'b 가 작음', 'b']] }]]], a: '34',
          ask: ['조건 (나) 가 a ≤ b 라면?', 'a = b 인 16개를 더해 50개다.'] },
        { k: 'walk', h: '합이 어떤 수 이하일 때', q: NB('a + b + c ≤ 5') + ' 를 만족시키는 자연수 a, b, c 의 모든 순서쌍 (a, b, c) 의 개수는?',
          steps: [[NB('a + b + c + d = 5'), '5 에서 모자라는 양을 음이 아닌 정수 d 로 놓는다. 부등식이 등식이 되고, 순서쌍 (a, b, c) 하나에 d 가 하나씩 정해진다.'],
            ['남은 2 를 네 문자에', 'a, b, c 는 자연수이므로 1 씩 먼저 준다. 남은 2 를 a, b, c, d 에 나누어 준다.', ['p1bars', { seq: 'o||o|', lab: ['1', '0', '1', '0'], nm: 'a, c 에 하나씩 더 준 경우: (2, 1, 2), d = 0' }]],
            [NB(X3H(4, 2) + ' = ' + X3C(5, 2) + ' = 10'), '4개의 문자에 2 를 나누어 주는 방법의 수다.']], a: '10',
          ask: ['합이 3, 4, 5 인 경우로 나누어 세면?', '합이 3 이면 1개, 4 이면 3개, 5 이면 6개로 모두 10개다. 수가 커지면 나누어 세기 힘들어지므로 문자 하나를 더 놓는다.'] },
        { k: 'walk', h: '곱이 정해진 순서쌍', q: NB('abc = 72') + ' 를 만족시키는 자연수 a, b, c 의 모든 순서쌍 (a, b, c) 의 개수는?',
          steps: [[NB('72 = ' + pw('2', '3') + ' × ' + pw('3', '2')), '곱이 정해지면 소인수분해부터 한다. a, b, c 는 2 와 3 만을 소인수로 가질 수 있다.'],
            ['2 를 나누는 방법 ' + NB(X3H(3, 3) + ' = 10'), 'a, b, c 에 들어 있는 2 의 개수를 x, y, z 라 하면 ' + NB('x + y + z = 3') + ' 이다. 음이 아닌 정수인 해의 개수다.', ['p1bars', { seq: 'oo||o', lab: ['2', '0', '1'], nm: '2 가 a 에 2개, c 에 1개 들어간 경우' }]],
            ['3 을 나누는 방법 ' + NB(X3H(3, 2) + ' = 6'), '같은 방법으로 3 의 개수 2 를 세 문자에 나눈다.'],
            [NB('10 × 6 = 60'), '2 를 나누는 일과 3 을 나누는 일은 서로 상관이 없으므로 곱한다.']], a: '60',
          ask: [NB('abc = 8') + ' 이면?', NB('8 = ' + pw('2', '3')) + ' 이므로 ' + NB(X3H(3, 3) + ' = 10') + ' 개다. 1, 1, 8 과 1, 2, 4 와 2, 2, 2 를 나열하는 방법의 수 ' + NB('3 + 6 + 1') + ' 과 같다.'] },
        { k: 'walk', h: '고난도 · 바꾸면 짝지어지는 두 사건', q: '1 부터 6 까지의 자연수가 하나씩 적힌 6개의 공이 들어 있는 주머니에서 임의로 3개의 공을 동시에 꺼낼 때, 꺼낸 공에 적힌 수의 합이 남은 공에 적힌 수의 합보다 클 확률은?',
          steps: [['꺼낸 쪽과 남은 쪽 바꾸기', '꺼낸 3개와 남은 3개를 서로 바꾸면 또 하나의 경우가 된다. 이때 합이 큰 쪽과 작은 쪽이 바뀌므로 「꺼낸 쪽이 크다」 와 「남은 쪽이 크다」 는 경우의 수가 같다.'],
            ['두 합이 같은 경우는 0가지', NB('1 + 2 + 3 + 4 + 5 + 6 = 21') + ' 이 홀수이므로 두 합은 같을 수 없다.'],
            [NB('20 ÷ 2 = 10'), '전체 ' + NB(X3C(6, 3) + ' = 20') + ' 가지가 두 사건으로 똑같이 나뉜다.', ['p1part', { tot: '꺼내는 경우 20가지', seg: [[10, '10', '꺼낸 쪽이 크다', 'a'], [10, '10', '남은 쪽이 크다', 'b']] }]]], a: fr('1', '2'),
          ask: ['1 부터 4 까지의 자연수가 적힌 4개의 공에서 2개를 꺼낼 때 같은 확률은?', '전체 6가지 가운데 두 합이 5 로 같은 것이 1, 4 를 꺼낼 때와 2, 3 을 꺼낼 때의 2가지다. 남은 4가지의 절반인 2가지이므로 ' + NB(fr('2', '6') + ' = ' + fr('1', '3')) + ' 이다. 같은 경우부터 덜어 내고 절반으로 나눈다.'] },
        { k: 'trap', h: '‘또는’을 그냥 더하는 실수',
          f: ['p1part', { tot: 'a = 1 또는 b = 1 인 순서쌍 7개', seg: [[3, '3', 'a 만 1', 'a'], [1, '1', '둘 다 1', 'x'], [3, '3', 'b 만 1', 'b']] }],
          bad: NB('a + b + c = 6') + ' 을 만족시키는 자연수의 순서쌍 가운데 a = 1 또는 b = 1 인 것을, a = 1 인 것 4개와 b = 1 인 것 4개를 더해 8개라고 답한다.',
          good: 'a = 1 이고 b = 1 인 (1, 1, 4) 가 두 번 세어졌다. 겹친 1개를 빼서 ' + NB('4 + 4 − 1 = 7') + ' 개다. ‘또는’ 이 보이면 겹치는 것이 있는지부터 확인한다.' }
      ] },
    { id: 'apart', n: '이웃하지 않게 놓기', s: '나머지를 먼저 놓고 사이사이와 양 끝에 넣는다', ty: [], chk: [],
      gist: { f: X3GAP('뒤'), box: ['이웃하면 안 되는 것은 <b>나머지를 먼저 놓고</b> 사이사이와 양 끝에 넣는다', '「이웃하는 것이 있다」 는 전체에서 「하나도 이웃하지 않는다」 를 뺀다'], t: ['같은 것을 넣을 때는 자리를 고르기만 한다. 서로 다른 것을 넣을 때는 고른 자리에 나열하는 방법의 수를 곱한다.'] },
      cards: [
        { k: 'see', h: '사이사이와 양 끝',
          t0: ['한 개의 동전을 7번 던질 때, 앞면이 3번 나오고 앞면이 연속해서 나오지 않는 경우의 수를 구해 보자. 앞면의 자리부터 정하면 이웃하는지를 하나하나 따져야 한다. 그림에서 색칠한 칸이 앞면이 들어갈 수 있는 자리다. 막대로 앞면이 나오는 횟수를 바꿔 본다.'],
          f: X3V.gp, ctl: { k: 'slide', min: 2, max: 5, step: 1, v: 3, name: '앞면이 나오는 횟수', lab: function (v) { return '앞면 ' + v + '번'; } }, cap: X3V.gpc,
          t: ['뒷면 4개를 먼저 한 줄로 놓는다. 앞면은 뒷면의 <b>사이사이 3자리와 양 끝 2자리</b>, 모두 5자리 가운데 서로 다른 자리에 하나씩 넣는다. 한 자리에 하나씩만 넣으므로 앞면끼리는 이웃할 수 없다.', '5자리에서 3자리를 고르면 되므로 ' + NB(X3C(5, 3) + ' = 10') + ' 가지다. 앞면이 이웃하지 않는 나열은 모두 이렇게 만들어지므로 빠진 것도 없다.'] },
        { k: 'rule', h: '묶는 것과 사이에 넣는 것',
          box: ['이웃해야 하는 것은 <b>한 묶음</b>으로 보고 나열한 뒤 묶음 안에서 자리를 바꾼다', '이웃하면 안 되는 것은 <b>나머지를 먼저</b> 나열하고 사이사이와 양 끝에 넣는다'],
          rows: [['나머지 m개를 놓았을 때 생기는 자리', 'm + 1 개'], ['같은 것 k개를 이웃하지 않게 넣기', '자리 k개를 고른다'], ['서로 다른 k개를 이웃하지 않게 넣기', '자리 k개를 골라 나열한다'], ['이웃하는 것이 있다', '전체 − 하나도 이웃하지 않는다']], rh: ['상황', '세는 법'],
          t: ['n번 가운데 k번이 서로 이웃하지 않는 경우는, 나머지 n − k 번을 먼저 놓으면 자리가 n − k + 1 개이므로 그 가운데 k개를 고르는 경우의 수와 같다. 자리가 k개보다 적으면 0가지다.', '「연속하는 경우가 있다」 처럼 이웃이 한 번이라도 있는 것을 물으면, 직접 세지 않고 전체에서 하나도 이웃하지 않는 경우를 뺀다.'] },
        { k: 'walk', h: '기본 · 서로 다른 것을 사이에 넣기', q: '남학생 4명과 여학생 3명을 일렬로 세울 때, 여학생끼리는 서로 이웃하지 않게 세우는 경우의 수는?',
          steps: [[NB('4! = 24'), '이웃해도 되는 남학생 4명을 먼저 세운다.'],
            ['자리 5개', '남학생의 사이사이 3자리와 양 끝 2자리다.', X3GAP('남')],
            [NB(M.cn(5, 3, 'P') + ' = 5 × 4 × 3 = 60'), '5자리에서 3자리를 골라 여학생 3명을 세운다. 여학생은 서로 다른 사람이므로 순서도 센다.'],
            [NB('24 × 60 = 1440'), '남학생을 세우는 방법마다 여학생을 넣는 방법이 60가지씩 있다.']], a: '1440',
          ask: ['여학생 3명이 모두 이웃하게 세우는 경우의 수는?', '여학생 3명을 한 묶음으로 보면 5개를 나열하는 5! = 120 가지이고, 묶음 안에서 자리를 바꾸는 방법이 3! = 6 가지다. ' + NB('120 × 6 = 720') + ' 가지다.'] },
        { k: 'walk', h: '고난도 · 연속하는 경우가 있을 확률', q: '한 개의 동전을 6번 던질 때, 앞면이 2번 이상 나오고 앞면이 연속해서 나오는 경우가 있을 확률은?',
          steps: [[NB('64 − (1 + 6) = 57'), '앞면이 2번 이상 나오는 경우의 수다. 전체 ' + NB(pw('2', '6') + ' = 64') + ' 가지에서 앞면이 0번, 1번인 경우를 뺀다.'],
            ['연속하지 않는 경우 빼기', '「연속해서 나오는 경우가 있다」 는 직접 세기 어렵다. 57가지 가운데 앞면이 한 번도 연속하지 않는 경우를 센다.'],
            ['앞면 2번: ' + NB(X3C(5, 2) + ' = 10'), '뒷면 4개의 사이사이와 양 끝 5자리에서 2자리를 고른다.', X3GAP('뒤')],
            ['앞면 3번: ' + NB(X3C(4, 3) + ' = 4'), '뒷면 3개가 만드는 4자리에서 3자리를 고른다. 앞면이 4번 이상이면 자리가 모자라서 반드시 연속한다.'],
            [NB('57 − 14 = 43'), '앞면이 2번 이상이면서 연속하는 경우가 있는 것은 43가지다.']], a: fr('43', '64'),
          ask: ['앞면이 연속해서 나오지 않을 확률은? (앞면이 나온 횟수는 묻지 않는다.)', '앞면이 0번, 1번인 7가지는 연속할 수 없다. ' + NB('7 + 14 = 21') + ' 가지이므로 ' + fr('21', '64') + ' 이다.'] },
        { k: 'trap', h: '양 끝 자리를 빼먹는 실수',
          f: ['p1line', { w: 24, rows: [{ c: ['여', '남', '', '남', '여', '남', '', '남', '여'], hot: [0, 4, 8] }] }],
          bad: '남학생 4명의 사이에 여학생 3명을 넣는다고 보고, 사이 3자리만 세어 ' + NB('4! × 3! = 144') + ' 가지라고 답한다.',
          good: '맨 앞과 맨 뒤에 서도 여학생끼리는 이웃하지 않는다. 자리는 사이 3개에 양 끝 2개를 더한 5개이고 ' + NB('24 × 60 = 1440') + ' 가지다. 나머지를 놓은 그림을 그려 <b>양 끝까지</b> 센다.' }
      ] },
    { id: 'split', n: '홀짝과 나머지로 나누기', s: '수 대신 종류를 센다', ty: [], chk: [],
      gist: { f: ['p3row', { n: 9, cols: 9, a: [3, 6, 9], b: [1, 4, 7], leg: [[['a', '나머지 0'], ['b', '나머지 1']]] }], box: ['곱이 홀수이면 <b>모두 홀수</b>다. 곱이 짝수인 것은 전체에서 뺀다', '합이 3 의 배수인지는 <b>나머지의 합</b>으로 본다'], t: ['수를 종류로 묶어 종류를 먼저 고르고, 종류 안에서 수를 고르는 방법의 수를 곱한다.'] },
      cards: [
        { k: 'see', h: '곱이 짝수인 경우',
          t0: ['한 개의 주사위를 3번 던질 때, 나온 세 눈의 수의 곱이 짝수인 경우의 수를 구해 보자. 짝수가 1개, 2개, 3개인 경우로 나누면 번거롭다. 막대로 던지는 횟수를 바꿔 본다.'],
          f: X3V.sp, ctl: { k: 'slide', min: 2, max: 4, step: 1, v: 3, name: '던지는 횟수', lab: function (v) { return v + '번'; } }, cap: X3V.spc,
          t: ['곱이 홀수인 것은 세 눈이 <b>모두 홀수</b>일 때뿐이다. 자리마다 1, 3, 5 의 3가지이므로 27가지다.', '전체 ' + NB(pw('6', '3') + ' = 216') + ' 가지에서 빼면 곱이 짝수인 경우는 ' + NB('216 − 27 = 189') + ' 가지다. 곱의 홀짝은 홀수 쪽이 언제나 세기 쉽다.'] },
        { k: 'rule', h: '홀짝과 나머지의 규칙',
          box: ['수를 하나하나 보지 않고 <b>홀수인지 짝수인지, 나머지가 얼마인지</b>만 본다'],
          rows: [['곱이 홀수', '모두 홀수'], ['곱이 짝수', '전체 − 모두 홀수'], ['합이 짝수', '홀수가 짝수 개'], ['합이 3 의 배수', '나머지의 합이 3 의 배수']], rh: ['조건', '바꿔 읽기'],
          t: ['합이나 곱의 홀짝, 배수 조건은 수의 크기와 상관이 없다. 수를 종류로 묶어 놓고 종류를 고른 다음, 종류 안에서 수를 고르는 방법의 수를 곱한다.', '세 수의 합이 3 의 배수인 것은 세 수를 3 으로 나눈 나머지가 모두 같거나 0, 1, 2 로 모두 다를 때다.'] },
        { k: 'walk', h: '나머지로 묶어 세기', q: '1 부터 9 까지의 자연수 중에서 서로 다른 세 수를 택할 때, 세 수의 합이 3 의 배수인 경우의 수는?',
          steps: [['3 으로 나눈 나머지로 세 묶음', '나머지가 0 인 수는 3, 6, 9, 나머지가 1 인 수는 1, 4, 7, 나머지가 2 인 수는 2, 5, 8 이다. 묶음마다 3개씩이다.', ['p3row', { n: 9, cols: 9, a: [3, 6, 9], b: [1, 4, 7], leg: [[['a', '나머지 0'], ['b', '나머지 1']]] }]],
            ['한 묶음에서 셋: ' + NB('1 + 1 + 1 = 3'), '나머지가 같은 세 수의 합은 3 의 배수다. 묶음마다 ' + NB(X3C(3, 3) + ' = 1') + ' 가지다.'],
            ['묶음마다 하나씩: ' + NB('3 × 3 × 3 = 27'), '나머지가 0, 1, 2 인 수를 하나씩 고르면 나머지의 합이 3 이다.'],
            [NB('3 + 27 = 30'), '다른 조합은 나머지의 합이 3 의 배수가 아니다.']], a: '30',
          ask: ['세 수를 택할 때 합이 3 의 배수일 확률은?', NB(fr('30', '84') + ' = ' + fr('5', '14')) + ' 이다. 전체는 ' + NB(X3C(9, 3) + ' = 84') + ' 가지다. 확률을 ' + fr('1', '3') + ' 이라고 어림하면 28가지가 되어 틀린다.'] },
        { k: 'walk', h: '종류별 개수를 문자로', q: '한 개의 주사위를 3번 던져 나온 세 눈의 수의 곱이 홀수일 때, 세 눈의 수의 합이 9 일 확률은?',
          steps: [['곱이 홀수인 경우는 ' + NB(pw('3', '3') + ' = 27'), '세 눈이 모두 1, 3, 5 가운데 하나다. 조건부확률의 분모다.'],
            [NB('a + b + c = 3,') + ' ' + NB('a + 3b + 5c = 9'), '1, 3, 5 가 나온 횟수를 a, b, c 로 놓는다. 눈의 수를 하나하나 정하지 않고 종류별 개수만 정한다.'],
            [NB('b + 2c = 3'), '둘째 식에서 첫째 식을 빼고 2 로 나눈다. b = 3, c = 0 이거나 b = 1, c = 1 이다.'],
            [NB('1 + 3! = 7'), '3 이 세 번이면 1가지, 1, 3, 5 가 한 번씩이면 나열하는 방법이 6가지다.', ['tbl', { cols: ['1', '3', '5'], cn: '눈', lw: 60, cw: 44, rows: [{ n: '횟수', v: ['0', '3', '0'], to: '1가지' }, { n: '횟수', v: ['1', '1', '1'], to: '6가지' }] }]],
            [fr('7', '27'), '분모는 곱이 홀수인 27가지다.']], a: '7/27',
          ask: ['합이 11 일 확률은?', NB('b + 2c = 4') + ' 에서 1, 5, 5 또는 3, 3, 5 다. 나열하는 방법이 3가지씩이므로 ' + NB(fr('6', '27') + ' = ' + fr('2', '9')) + ' 이다.'] },
        { k: 'trap', h: '합이 짝수일 확률을 절반으로 보는 실수',
          f: ['p3row', { n: 5, cols: 5, a: [1, 3, 5], leg: [[['a', '홀수 3장']]] }],
          bad: '1 부터 5 까지의 자연수가 하나씩 적힌 5장의 카드 중에서 2장을 동시에 꺼낼 때, 두 수의 합이 짝수일 확률을 ' + fr('1', '2') + ' 이라고 답한다.',
          good: '합이 짝수인 것은 둘 다 홀수이거나 둘 다 짝수일 때다. 홀수는 3장, 짝수는 2장이므로 ' + NB(X3C(3, 2) + ' + ' + X3C(2, 2) + ' = 4') + ' 가지이고, 확률은 ' + NB(fr('4', '10') + ' = ' + fr('2', '5')) + ' 이다. 홀수와 짝수의 개수가 다르면 절반이 되지 않는다.' }
      ] },
    { id: 'state', n: '규칙이 바뀌는 시행', s: '지금의 상태만 알면 다음 시행을 셀 수 있다', ty: [], chk: [],
      gist: { f: X3TB(0), box: ['다음 시행을 정하는 것은 <b>지금의 상태</b>뿐이다', '시행마다 상태별 확률을 한 줄씩 적는다'], t: ['그림은 앞면이면 공을 넣고, 뒷면이면 공이 있을 때만 꺼내는 시행이다. 결과마다 확률이 같으면 조건부확률은 경우의 수의 비다.'] },
      cards: [
        { k: 'see', h: '지금 공이 몇 개인지만 알면 된다',
          t0: [X3BOX + ' 표는 시행을 마칠 때마다 상자에 들어 있는 공의 개수별 확률을 적은 것이다. 단추로 시행을 한 번씩 늘려 본다.'],
          f: X3V.st, ctl: { k: 'tabs', o: ['1번 뒤', '2번 뒤', '3번 뒤', '4번 뒤'], v: 0 }, cap: X3V.stc,
          t: ['16가지 결과를 모두 늘어놓지 않아도 된다. 다음 시행에서 무슨 일이 일어날지는 <b>지금 공이 몇 개인가</b>에만 달려 있다.', '표의 한 줄에서 다음 줄로 갈 때, 칸마다 확률의 절반을 공이 1개 많은 칸(앞면)으로, 나머지 절반을 공이 1개 적은 칸(뒷면)으로 보낸다. 공이 0개인 칸에서 뒷면이 나오면 0개인 칸에 그대로 남는다.'] },
        { k: 'rule', h: '상태를 고르는 법',
          box: ['다음 시행의 규칙을 정하는 <b>가장 작은 정보</b>를 상태로 잡는다', '같은 상태에 모인 확률은 더해서 하나로 만든다'],
          rows: [['공을 넣고 꺼낸다', '공의 개수'], ['두 상자 사이에서 옮긴다', '한 상자의 개수'], ['점이 수직선 위를 움직인다', '점의 좌표'], ['카드의 자리를 바꾼다', '카드의 배열']], rh: ['시행', '상태로 잡을 것'],
          t: ['독립시행의 확률 공식은 매번 같은 규칙으로 시행할 때만 쓴다. 상태에 따라 규칙이 달라지면 상태별 확률을 한 줄씩 적어 내려간다.', '시행이 4번, 5번이어도 상태는 몇 개 안 된다. 그래서 표는 길어지지 않는다.'] },
        { k: 'walk', h: '4번 뒤의 확률', q: X3BOX + ' 4번째 시행을 마친 뒤 상자에 들어 있는 공이 2개일 확률은?',
          steps: [['1번 뒤: 0개 ' + fr('1', '2') + ', 1개 ' + fr('1', '2'), '처음에는 상자가 비어 있다. 앞면이 나오면 공을 넣어 1개가 되고, 뒷면이 나오면 꺼낼 공이 없어 그대로 0개다. 앞면과 뒷면이 나올 확률은 각각 ' + fr('1', '2') + ' 이다.'],
            ['2번 뒤 0개: ' + NB(fr('1', '2') + ' × ' + fr('1', '2') + ' + ' + fr('1', '2') + ' × ' + fr('1', '2') + ' = ' + fr('1', '2')), '0개가 되는 길은 둘이다. 0개에서 뒷면이 나와 그대로인 길과, 1개에서 뒷면이 나와 공을 꺼내는 길이다. 길 하나의 확률은 (그 개수일 확률) × (동전의 확률 ' + fr('1', '2') + ') 이다.'],
            ['2번 뒤 1개: ' + NB(fr('1', '2') + ' × ' + fr('1', '2') + ' = ' + fr('1', '4')) + ', 2개: ' + NB(fr('1', '2') + ' × ' + fr('1', '2') + ' = ' + fr('1', '4')), '1개가 되는 길은 0개에서 앞면, 2개가 되는 길은 1개에서 앞면으로 하나씩이다. ' + NB(fr('1', '2') + ' + ' + fr('1', '4') + ' + ' + fr('1', '4') + ' = 1') + ' 로 합이 1 인지 확인한다.'],
            ['3번 뒤 1개: ' + NB(fr('1', '2') + ' × ' + fr('1', '2') + ' + ' + fr('1', '4') + ' × ' + fr('1', '2') + ' = ' + fr('3', '8')), '4번 뒤에 2개가 되려면 3번 뒤에 1개이거나 3개여야 한다. 그래서 이 두 칸만 구한다. 1개가 되는 길은 0개(확률 ' + fr('1', '2') + ')에서 앞면, 2개(확률 ' + fr('1', '4') + ')에서 뒷면이다.'],
            ['3번 뒤 3개: ' + NB(fr('1', '4') + ' × ' + fr('1', '2') + ' = ' + fr('1', '8')), '3개가 되는 길은 2개(확률 ' + fr('1', '4') + ')에서 앞면이 나오는 것 하나뿐이다.'],
            [NB(fr('3', '8') + ' × ' + fr('1', '2') + ' + ' + fr('1', '8') + ' × ' + fr('1', '2') + ' = ' + fr('1', '4')), '4번 뒤에 2개가 되는 길은 1개(확률 ' + fr('3', '8') + ')에서 앞면, 3개(확률 ' + fr('1', '8') + ')에서 뒷면이다.', X3TB(1)]], a: '1/4',
          ask: ['4번 뒤 공의 개수별 확률을 모두 더하면?', NB(fr('3', '8') + ' + ' + fr('1', '4') + ' + ' + fr('1', '4') + ' + ' + fr('1', '16') + ' + ' + fr('1', '16') + ' = 1') + ' 이다. 상태별 확률의 합이 1 인지 보는 것이 가장 쉬운 검산이다.'] },
        { k: 'walk', h: '거꾸로 묻는 조건부확률', q: X3BOX + ' 4번째 시행을 마친 뒤 상자에 들어 있는 공이 2개일 때, 첫 번째 시행에서 뒷면이 나왔을 확률은?',
          steps: [['결과 하나의 확률은 모두 ' + fr('1', '16'), '동전을 4번 던진 결과 하나하나는 확률이 같다. 그러면 조건부확률은 <b>경우의 수의 비</b>다.'],
            ['공이 2개로 끝나는 결과는 4가지', '확률이 ' + fr('1', '4') + ' 이었으므로 ' + NB('16 × ' + fr('1', '4') + ' = 4') + ' 가지다. 직접 찾으면 그림과 같다.', ['p4seq', { hd: X3HD, rh: '공', w: 42, h: 28, rows: [{ c: ['앞', '앞', '앞', '뒤'], r: '2개' }, { c: ['앞', '앞', '뒤', '앞'], r: '2개' }, { c: ['앞', '뒤', '앞', '앞'], r: '2개' }, { c: ['뒤', '뒤', '앞', '앞'], r: '2개', k: 'a' }] }]],
            ['첫 번째가 뒷면인 것은 1가지', '뒤, 뒤, 앞, 앞 뿐이다. 첫 번째가 뒷면이면 빈 상자에서 다시 시작하는 셈이어서, 남은 3번으로 2개를 만들어야 한다.'],
            [fr('1', '4'), '4가지 가운데 1가지다.']], a: '1/4',
          ask: ['뒤, 앞, 앞, 앞 은 왜 빠질까?', '공이 0, 1, 2, 3 개로 늘어 3개로 끝난다.'] },
        { k: 'trap', h: '앞면과 뒷면의 횟수만 세는 실수',
          f: ['p4seq', { hd: X3HD, rh: '공', w: 42, h: 28, rows: [{ c: ['뒤', '앞', '앞', '앞'], r: '3개', k: 'b' }] }],
          bad: '앞면이 a번, 뒷면이 (4 − a)번 나오면 공은 ' + NB('a − (4 − a) = 2a − 4') + ' 개라고 보고, 4번 뒤에 공이 3개일 확률을 0 이라고 답한다.',
          good: '빈 상자에서 나온 뒷면은 공을 줄이지 않는다. 뒤, 앞, 앞, 앞 이면 공이 0, 1, 2, 3 개로 늘어 3개가 된다. 확률은 ' + fr('1', '16') + ' 이다. 횟수만 세는 독립시행의 확률 공식은 <b>규칙이 매번 같을 때만</b> 쓴다.' }
      ] },
    { id: 'ctab', n: '조건부확률은 표로 센다', s: '조건에 맞는 경우만 전체로 삼는다', ty: [], chk: [],
      gist: { f: ['xflow', { it: [['조건', '이 경우만 남김', 'b'], ['그 안에서', '구하는 경우', 'a'], ['나눈다', '분모가 바뀐다', 'r']] }], box: ['결과를 가르는 수 하나를 갈래로 삼아 표를 만든다', '조건에 맞는 칸을 더한 것이 분모다', '그 가운데 구하는 칸을 더한 것이 분자다'], t: ['분모를 전체 경우의 수로 두는 실수가 가장 많다.'] },
      cards: [
        { k: 'hook', h: '「~ 일 때」 가 붙으면 분모가 바뀐다',
          t0: ['한 개의 주사위를 한 번 던져 나온 눈의 수가 짝수일 때, 그 수가 4 이상일 확률을 구해 보자. 그림에서 색칠한 칸이 조건에 맞는 눈이다. 단추로 조건을 바꿔 본다.'],
          f: X3V.cd, ctl: { k: 'tabs', o: ['짝수일 때', '홀수일 때', '3 이상일 때'], v: 0 }, cap: X3V.cdc,
          t: ['4점 문항은 경우가 여러 갈래로 나뉜다. 식 ' + NB('P(B|A) = ' + fr('P(A∩B)', 'P(A)')) + ' 를 아는 것만으로는 갈래를 빠뜨리기 쉽다.', '갈래를 <b>표의 칸</b>으로 적으면 빠뜨리지 않는다. 칸마다 경우의 수를 적고, 조건에 맞는 칸만 더해 분모로 삼는다.'] },
        { k: 'rule', h: '표를 만드는 차례',
          rows: [['갈래를 정한다', '결과를 가르는 수 하나<br>합, 개수, 꺼낸 색'], ['칸마다 센다', '그 갈래가 되는 경우의 수'], ['조건에 맞는 칸', '더해서 분모'], ['그 가운데 구하는 칸', '더해서 분자']], rh: ['차례', '하는 일'],
          box: ['경우마다 일어날 가능성이 같으면 경우의 수를 적는다', '같지 않으면 칸에 확률을 적는다'],
          t: ['갈래는 조건과 구하는 것을 둘 다 가를 수 있는 것으로 정한다. 합의 크기를 견주는 문제는 합을, 홀짝을 묻는 문제는 짝수의 개수를 갈래로 삼는다.'] },
        { k: 'walk', h: '기본 · 합을 갈래로', q: '주머니에 1, 2, 3 이 하나씩 적힌 공 3개가 들어 있다. 갑이 이 주머니에서 공을 한 개 꺼내어 수를 확인하고 다시 넣는 시행을 2번 하고, 이어서 을도 같은 시행을 2번 한다. 갑이 확인한 두 수의 합이 을이 확인한 두 수의 합보다 클 때, 갑이 확인한 두 수의 합이 4 일 확률은?',
          steps: [['합이 2, 3, 4, 5, 6 인 경우는 1, 2, 3, 2, 1 가지', '한 사람이 공을 2번 꺼내는 경우는 3 × 3 = 9가지다. 합마다 몇 가지인지 먼저 센다.'],
            ['갑의 합을 갈래로 삼는다', '갑의 합이 정해지면 을의 합이 그보다 작은 경우를 셀 수 있다.'],
            ['갑 3 : 2 × 1, 갑 4 : 3 × 3, 갑 5 : 2 × 6, 갑 6 : 1 × 8', '을의 합이 더 작은 경우는 앞에서부터 더한 수다. 갑의 합이 4 이면 을의 합은 2 또는 3 이어서 1 + 2 = 3가지다.', X3CT(0)],
            ['분모는 2 + 9 + 12 + 8 = 31', '조건 「갑의 합이 더 크다」 에 맞는 경우를 모두 더한다.'],
            ['분자는 9', '그 가운데 갑의 합이 4 인 칸이다.']], a: fr('9', '31'),
          ask: ['분모를 81 로 두면 무엇을 구한 것일까?', '조건 없이 「갑의 합이 4 이고 을의 합보다 크다」 의 확률 ' + fr('9', '81') + ' 이다. 「~ 일 때」 가 붙으면 조건에 맞는 31가지만 전체로 본다.'] },
        { k: 'walk', h: '고난도 · 개수를 갈래로', q: '1 부터 7 까지의 자연수가 하나씩 적힌 카드 7장 가운데 서로 다른 3장을 동시에 뽑는다. 뽑은 카드에 적힌 세 수의 곱이 짝수일 때, 세 수의 합이 짝수일 확률은?',
          steps: [['뽑은 짝수의 개수를 갈래로 삼는다', '곱이 짝수인지, 합이 짝수인지는 짝수가 몇 장인지로 정해진다. 수를 하나하나 보지 않는다.'],
            ['0장 : 4, 1장 : 18, 2장 : 12, 3장 : 1', '짝수는 2, 4, 6 의 3장, 홀수는 4장이다. 짝수 1장이면 ' + NB('3 × ' + X3C('4', '2') + ' = 18') + ', 2장이면 ' + NB(X3C('3', '2') + ' × 4 = 12') + ' 다.', X3CT(1)],
            ['분모는 18 + 12 + 1 = 31', '곱이 짝수인 것은 짝수가 1장 이상일 때다. 전체 35 에서 4 를 빼도 된다.'],
            ['합이 짝수인 칸은 1장, 3장', '홀수가 0장이거나 2장이어야 합이 짝수다.'],
            ['분자는 18 + 1 = 19', '곱이 짝수인 31가지 가운데 합도 짝수인 것은 짝수가 1장인 18가지와 3장인 1가지다.']], a: fr('19', '31'),
          ask: ['조건이 「합이 짝수일 때」 이고 곱이 짝수일 확률을 묻는다면?', '합이 짝수인 칸은 1장, 3장이므로 분모는 19 다. 두 칸 모두 곱이 짝수이므로 분자도 19 이고 확률은 1 이다. 조건과 구하는 것을 바꾸면 분모가 바뀐다.'] },
        { k: 'trap', h: '분모를 전체로 두는 실수',
          f: X3CT(1),
          bad: '세 수의 곱이 짝수일 때 합이 짝수일 확률을 ' + fr('19', '35') + ' 라고 답한다. 분모에 전체 경우의 수 ' + NB(X3C('7', '3') + ' = 35') + ' 를 두었다.',
          good: '「곱이 짝수일 때」 가 조건이므로 곱이 홀수인 4가지는 처음부터 없는 것으로 본다. 분모는 31 이다. 답을 적기 전에 분모가 <b>조건에 맞는 경우만</b> 센 수인지 확인한다.' }
      ] },
    { id: 'pmf', n: '확률분포의 대칭과 제곱의 평균', s: '확률이 좌우로 같으면 평균은 가운데 값', ty: [], chk: [],
      gist: { f: X3PT(['a', 'b', 'c', 'b', 'a'], [2]), box: ['표의 확률이 가운데 값 m 에 대하여 좌우로 같으면 ' + NB('E(X) = m'), NB(X3E2 + ' = V(X) + ' + pw('{E(X)}', '2'))], t: ['미지수가 든 확률은 합이 1 이라는 식부터 쓴다. 같은 시행을 n번 반복해 성공한 횟수를 세면 이항분포다.'] },
      cards: [
        { k: 'see', h: '계산하지 않는 평균',
          t0: ['확률변수 X 가 1, 2, 3, 4, 5 의 값을 갖고 ' + NB('P(X = 1) = P(X = 5) = a,') + ' ' + NB('P(X = 2) = P(X = 4) = b,') + ' ' + NB('P(X = 3) = ' + fr('1', '3')) + ' 이라 하자. 그림은 확률을 막대의 길이로 나타낸 것이다. 막대로 a 의 값을 바꿔 본다.'],
          f: X3U.pm, ctl: { k: 'slide', min: 1, max: 3, step: 1, v: 1, name: 'a 의 값', lab: function (v) { return 'a = ' + ['', fr('1', '12'), fr('1', '6'), fr('1', '4')][v]; } }, cap: X3U.pmc,
          t: ['1 과 5 는 같은 확률로 나오므로 둘을 묶으면 평균이 3 이다. 2 와 4 도 그렇다. 그래서 a, b 의 값을 몰라도 <b>E(X) = 3</b> 이다.', '분산도 쉬워진다. 평균에서 떨어진 거리가 2 인 값의 확률이 2a, 거리가 1 인 값의 확률이 2b 이므로 ' + NB('V(X) = 4 × 2a + 1 × 2b') + ' 다.'] },
        { k: 'rule', h: '확률분포에서 쓰는 등식',
          box: ['확률의 합은 1', '확률이 가운데 값 m 에 대하여 좌우로 같으면 ' + NB('E(X) = m'), NB(X3E2 + ' = V(X) + ' + pw('{E(X)}', '2'))],
          rows: [['미지수가 든 확률', '합이 1'], ['좌우의 확률이 같음', '평균은 가운데 값'], [X3E2, '분산에 평균의 제곱을 더한다'], ['같은 시행을 n번, 성공한 횟수', '이항분포 B(n, p)']], rh: ['보이는 것', '쓰는 것'],
          t: [X3E2 + ' 을 표에서 곧바로 구하려면 값을 제곱해 확률을 곱하고 모두 더해야 한다. 평균과 분산을 아는 분포에서는 ' + NB('V(X) = ' + X3E2 + ' − ' + pw('{E(X)}', '2')) + ' 을 거꾸로 쓴다.', '이항분포 B(n, p) 에서는 ' + NB('E(X) = np,') + ' ' + NB('V(X) = np(1 − p)') + ' 이므로 ' + X3E2 + ' 이 바로 나온다.'] },
        { k: 'walk', h: '대칭인 표와 분산', q: '확률변수 X 의 확률분포를 표로 나타내면 다음과 같다. ' + NB('V(X) = 1') + ' 일 때, a 의 값은?',
          f: X3PT(['a', 'b', '1/2', 'b', 'a']),
          steps: [[NB('E(X) = 3'), '표의 확률이 3 에 대하여 좌우로 같다. 평균을 계산하지 않는다.'],
            [NB('2a + 2b = ' + fr('1', '2')), '확률의 합이 1 이다.'],
            [NB('V(X) = 8a + 2b'), '평균 3 에서 거리가 2 인 값 1, 5 의 확률이 2a, 거리가 1 인 값 2, 4 의 확률이 2b 다. 거리의 제곱에 확률을 곱해 더한다.'],
            [NB('a = ' + fr('1', '12')), NB('2b = ' + fr('1', '2') + ' − 2a') + ' 를 넣으면 ' + NB('6a + ' + fr('1', '2') + ' = 1') + ' 이다.']], a: '1/12',
          ask: ['이때 P(X ≤ 2) 는?', NB('a + b = ' + fr('1', '4')) + ' 이다. 2a + 2b 의 절반이다.'] },
        { k: 'walk', h: '시행 속의 시행', q: '서로 다른 두 개의 주사위를 동시에 던져 나온 두 눈의 수의 합이 4 이하이면 성공이라 하자. 이 시행을 36번 반복할 때 성공한 횟수를 확률변수 X 라 하면, ' + X3E2 + ' 의 값은?',
          steps: [['한 번에 성공할 확률 ' + fr('1', '6'), '두 눈의 수의 합이 2, 3, 4 인 경우는 차례로 1, 2, 3 가지다. ' + NB(fr('6', '36') + ' = ' + fr('1', '6')) + ' 이다.', ['tbl', { cols: ['2', '3', '4'], cn: '합', lw: 74, cw: 44, rows: [{ n: '경우의 수', v: ['1', '2', '3'], to: '6가지' }] }]],
            ['X 는 이항분포 ' + NB('B(36, ' + fr('1', '6') + ')') + ' 를 따른다', '같은 시행을 36번 반복하고 성공한 횟수를 센다. 한 번의 시행이 복잡해도 성공할 확률 하나만 구하면 된다.'],
            [NB('E(X) = 6,') + ' ' + NB('V(X) = 5'), NB('36 × ' + fr('1', '6') + ' = 6,') + ' ' + NB('36 × ' + fr('1', '6') + ' × ' + fr('5', '6') + ' = 5') + ' 다.'],
            [NB(X3E2 + ' = 5 + ' + pw('6', '2') + ' = 41'), '분산에 평균의 제곱을 더한다. 확률분포를 표로 만들지 않는다.']], a: '41',
          ask: ['E(3X + 1) 과 V(3X + 1) 은?', NB('3 × 6 + 1 = 19') + ' 와 ' + NB('9 × 5 = 45') + ' 다.'] },
        { k: 'trap', h: '확률이 다른데 가운데 값을 평균으로 보는 실수',
          f: ['p5tab', { x: ['1', '2', '3'], rows: [{ n: 'P(X = x)', v: ['1/2', '1/4', '1/4'], s: '1' }] }],
          bad: 'X 의 값이 1, 2, 3 이므로 평균이 가운데 값 2 라고 답한다.',
          good: '1 의 확률이 3 의 확률보다 크므로 좌우가 같지 않다. ' + NB('E(X) = 1 × ' + fr('1', '2') + ' + 2 × ' + fr('1', '4') + ' + 3 × ' + fr('1', '4') + ' = ' + fr('7', '4')) + ' 이다. 값이 아니라 <b>확률</b>이 좌우로 같은지 본다.' }
      ] },
    { id: 'dens', n: '확률밀도함수는 넓이로 읽는다', s: '함숫값이 아니라 넓이가 확률이다', ty: [], chk: [],
      gist: { f: X3DN(1), box: ['그래프와 x축 사이의 넓이는 1 이다', 'P(a ≤ X ≤ b) 는 a 부터 b 까지의 넓이다', '그래프가 선분이면 삼각형과 사다리꼴의 넓이로 구한다'], t: ['문자가 든 확률밀도함수는 「넓이 = 1」 이 첫 식이다.'] },
      cards: [
        { k: 'see', h: '넓이 1 이 h 의 값을 정한다',
          t0: ['연속확률변수 X 가 갖는 값의 범위가 0 ≤ X ≤ b 이고, X 의 확률밀도함수의 그래프가 세 점 (0, 0), A(1, h), (b, 0) 을 차례로 이은 두 선분이라 하자. 막대로 b 를 바꿔 본다.'],
          f: X3U.dn0, ctl: { k: 'slide', min: 2, max: 5, step: 1, v: 4, name: 'b', lab: function (v) { return 'b = ' + v; } }, cap: X3U.dn0c,
          t: ['그래프와 x축 사이의 넓이는 언제나 1 이어야 한다. 그래서 X 가 갖는 값의 범위가 넓어지면 h 의 값은 작아진다.', '문자가 든 확률밀도함수는 <b>넓이 = 1</b> 이 첫 식이다. 그래프가 선분으로 이루어져 있으면 삼각형이나 사다리꼴의 넓이로 구한다.'] },
        { k: 'rule', h: '그래프에서 읽는 것',
          rows: [['그래프와 x축 사이의 넓이', '1'], ['a 부터 b 까지의 넓이', NB('P(a ≤ X ≤ b)')], ['두 확률밀도함수의 합 f(x) + g(x)', '넓이는 2'], ['x = a 에서의 함숫값 f(a)', '확률이 아니다']], rh: ['그래프에서', '뜻'],
          t: ['X 가 한 값만 가질 확률은 폭이 0 인 넓이이므로 0 이다. 그래서 범위의 끝에 등호가 있든 없든 확률은 같다.', '두 확률밀도함수를 더한 함수의 그래프 아래의 넓이는 1 + 1 = 2 다. 합이 상수로 주어지면 직사각형의 넓이로 그 상수를 구한다.'] },
        { k: 'walk', h: '기본 · 삼각형의 넓이로', q: '연속확률변수 X 가 갖는 값의 범위는 0 ≤ X ≤ 4 이고, X 의 확률밀도함수의 그래프는 세 점 (0, 0), (1, h), (4, 0) 을 차례로 이은 두 선분이다. P(2 ≤ X ≤ 4) 의 값은?',
          f: X3U.dn1, ctl: { k: 'slide', min: 1, max: 3, step: 1, v: 2, name: '확률을 구하는 범위의 왼쪽 끝 c', lab: function (v) { return 'c = ' + v; } }, cap: X3U.dn1c,
          steps: [[NB('h = ' + fr('1', '2')), '넓이가 1 이다. ' + NB(fr('1', '2') + ' × 4 × h = 1') + ' 이다.'],
            [NB('f(2) = ' + fr('1', '3')), '두 점 (1, ' + fr('1', '2') + '), (4, 0) 을 이은 선분 위에서 x 의 값이 3 만큼 커지는 동안 함숫값은 ' + fr('1', '2') + ' 에서 0 으로 줄어든다. x = 2 에서 x = 4 까지는 2 만큼이므로 ' + NB('f(2) = ' + fr('1', '2') + ' × ' + fr('2', '3') + ' = ' + fr('1', '3')) + ' 이다.'],
            [NB('P(2 ≤ X ≤ 4) = ' + fr('1', '2') + ' × 2 × ' + fr('1', '3') + ' = ' + fr('1', '3')), 'x = 2 부터 x = 4 까지의 부분은 밑변의 길이가 2, 높이가 ' + fr('1', '3') + ' 인 직각삼각형이다.']], a: fr('1', '3'),
          ask: ['P(0 ≤ X ≤ 2) 는?', NB('1 − ' + fr('1', '3') + ' = ' + fr('2', '3')) + ' 이다. 전체 넓이가 1 이므로 구하기 쉬운 쪽을 구해 1 에서 뺀다.'] },
        { k: 'walk', h: '고난도 · 합이 상수인 두 확률밀도함수', q: '두 연속확률변수 X, Y 가 갖는 값의 범위는 모두 0 이상 4 이하이고, X, Y 의 확률밀도함수는 각각 f(x), g(x) 이다. y = f(x) 의 그래프는 세 점 (0, 0), (1, ' + fr('1', '2') + '), (4, 0) 을 차례로 이은 두 선분이고, 0 ≤ x ≤ 4 인 모든 실수 x 에 대하여 ' + NB('f(x) + g(x) = k') + ' (k 는 상수) 이다. P(0 ≤ Y ≤ 1) 의 값은?',
          f: X3DN(2),
          steps: [['두 넓이를 더하면 2', 'f(x), g(x) 모두 그래프와 x축 사이의 넓이가 1 이다.'],
            [NB('4k = 2,') + ' ' + NB('k = ' + fr('1', '2')), NB('f(x) + g(x) = k') + ' 의 양변을 x = 0 부터 x = 4 까지의 넓이로 읽는다. 우변은 가로의 길이가 4, 세로의 길이가 k 인 직사각형의 넓이다.'],
            [NB('P(0 ≤ X ≤ 1) = ' + fr('1', '2') + ' × 1 × ' + fr('1', '2') + ' = ' + fr('1', '4')), '0 부터 1 까지 y = f(x) 의 그래프 아래는 밑변 1, 높이 ' + fr('1', '2') + ' 인 삼각형이다.'],
            [NB('P(0 ≤ Y ≤ 1) = ' + fr('1', '2') + ' − ' + fr('1', '4') + ' = ' + fr('1', '4')), '0 부터 1 까지 직사각형의 넓이는 ' + NB('1 × ' + fr('1', '2')) + ' 이다. 여기서 y = f(x) 의 그래프 아래의 넓이를 빼면 y = g(x) 의 그래프 아래의 넓이가 남는다.']], a: fr('1', '4'),
          ask: ['g(x) 의 식을 구해야 할까?', '구하지 않는다. g(x) 의 그래프 아래의 넓이는 직사각형에서 f(x) 의 그래프 아래를 뺀 부분이다. 그림에서 붉게 칠한 부분이 P(0 ≤ Y ≤ 1) 이다.'] },
        { k: 'trap', h: '함숫값을 확률로 읽는 실수',
          f: X3U.dn0(4),
          bad: NB('f(1) = ' + fr('1', '2')) + ' 을 보고 ' + NB('P(X = 1) = ' + fr('1', '2')) + ' 이라 한다.',
          good: '확률은 넓이다. X 가 꼭 1 일 확률은 폭이 0 이므로 0 이다. 함숫값 f(1) 은 넓이를 구하는 데 쓰는 길이일 뿐이고, 1 보다 커도 된다. ' + NB('0 ≤ x ≤ ' + fr('1', '2')) + ' 에서 f(x) = 2 인 확률밀도함수가 그런 보기다.' }
      ] },
    { id: 'nsym', n: '정규분포곡선의 대칭으로 식 세우기', s: 'f(a) = f(b) 이면 a, b 는 평균에서 같은 거리', ty: [], chk: [],
      gist: { f: X3N1(0), box: ['정규분포를 따르는 X 의 확률밀도함수 f(x) 에서 a ≠ b 이고 ' + NB('f(a) = f(b)') + ' 이면 ' + NB('a + b = 2m'), NB('P(X ≤ a) + P(X ≤ b) = 1') + ' 이어도 ' + NB('a + b = 2m')], t: ['표준편차가 같은 두 정규분포곡선은 모양이 같다. 두 곡선은 두 평균의 한가운데에서 만난다.'] },
      cards: [
        { k: 'see', h: '함숫값이 같은 두 점',
          t0: ['정규분포를 따르는 확률변수 X 의 확률밀도함수 f(x) 가 ' + NB('f(8) = f(14)') + ' 를 만족시킨다. 이것만으로 평균 m 을 알 수 있다. 막대로 14 를 다른 수로 바꿔 본다.'],
          f: X3U.ns0, ctl: { k: 'slide', min: 12, max: 18, step: 2, v: 14, name: 'f(8) = f(b) 의 b', lab: function (v) { return 'b = ' + v; } }, cap: X3U.ns0c,
          t: ['정규분포곡선은 직선 x = m 에 대하여 대칭이고, x 의 값이 평균에서 멀어질수록 함숫값이 작아진다. 그래서 함숫값이 같은 서로 다른 두 x 의 값은 <b>평균에서 같은 거리</b>에 있다.', NB('m = ' + fr('8 + 14', '2') + ' = 11') + ' 이다. 확률이 아니라 함숫값이 주어져도 대칭을 쓴다.'] },
        { k: 'rule', h: '대칭을 식으로',
          t0: ['a = 8, b = 14 인 경우를 그림으로 본다. 아래 표의 세 줄을 단추로 바꿔 본다.'],
          f: X3U.ns1, ctl: { k: 'tabs', o: ['첫째 줄', '둘째 줄', '셋째 줄'], v: 0 }, cap: X3U.ns1c,
          box: ['a ≠ b 일 때, 아래 세 조건은 모두 <b>a + b = 2m</b> 이라는 뜻이다'],
          rows: [[NB('f(a) = f(b)'), '두 점의 y좌표가 같음'], [NB('P(X ≤ a) = P(X ≥ b)'), '양 끝의 넓이가 같음'], ['P(X ≤ a) + P(X ≤ b) = 1', NB('P(X ≤ b) = P(X ≥ a)')]], rh: ['조건', '뜻'],
          t: ['셋째 조건은 ' + NB('P(X ≤ b) = 1 − P(X ≤ a)') + ' 로 고친다. 1 에서 뺀 것은 반대쪽의 확률 P(X ≥ a) 이므로 둘째 조건이 된다.', '표준편차가 같은 두 정규분포곡선은 모양이 같다. 한쪽을 평행이동하면 다른 쪽과 겹친다.'] },
        { k: 'walk', h: '더해서 1 이 되는 두 확률', q: '확률변수 X 가 정규분포 ' + NB('N(m, ' + pw('4', '2') + ')') + ' 을 따르고 P(X ≤ 5) + P(X ≤ 11) = 1 을 만족시킬 때, P(X ≥ 12) 의 값은? (단, Z 가 표준정규분포를 따르는 확률변수일 때, P(0 ≤ Z ≤ 1) = 0.3413 으로 계산한다.)',
          steps: [[NB('P(X ≤ 11) = P(X ≥ 5)'), NB('P(X ≤ 11) = 1 − P(X ≤ 5)') + ' 이고, 1 에서 뺀 것은 반대쪽의 확률이다.'],
            [NB('m = 8'), '11 이하일 확률과 5 이상일 확률이 같으므로 5 와 11 은 평균에서 같은 거리에 있다. ' + NB(fr('5 + 11', '2') + ' = 8') + ' 이다.', ['p5norm', { c: [{ m: 8, s: 4 }], x: [-4, 20], ax: [8], xt: [[5, '5'], [8, 'm'], [11, '11']], sh: [[-4, 5, 'a'], [11, 20, 'a']] }]],
            [NB('P(X ≥ 12) = P(Z ≥ 1)'), NB(fr('12 − 8', '4') + ' = 1') + ' 이다.'],
            [NB('0.5 − 0.3413 = 0.1587'), '평균보다 클 확률 0.5 에서 0 과 1 사이의 확률을 뺀다.']], a: '0.1587',
          ask: ['P(X ≤ 4) 는?', '4 와 12 는 평균 8 에서 같은 거리에 있으므로 P(X ≥ 12) 와 같은 0.1587 이다.'] },
        { k: 'walk', h: '모양이 같은 두 곡선이 만나는 점', q: '확률변수 X 는 정규분포 ' + NB('N(10, ' + pw('2', '2') + ')') + ' 을, 확률변수 Y 는 정규분포 ' + NB('N(m, ' + pw('2', '2') + ')') + ' 을 따르고, X, Y 의 확률밀도함수를 각각 f(x), g(x) 라 하자. m &gt; 10 이고 ' + NB('f(12) = g(12)') + ' 일 때, P(Y ≤ 16) 의 값은? (단, Z 가 표준정규분포를 따르는 확률변수일 때, P(0 ≤ Z ≤ 1) = 0.3413 으로 계산한다.)',
          f: X3U.ns3, ctl: { k: 'slide', min: 16, max: 22, step: 2, v: 16, name: 'Y 의 평균 m', lab: function (v) { return 'm = ' + v; } }, cap: X3U.ns3c,
          steps: [['두 곡선은 모양이 같다', '표준편차가 2 로 같다. 곡선 y = g(x) 는 곡선 y = f(x) 를 x축의 방향으로 m − 10 만큼 평행이동한 것이다.'],
            ['12 는 10 과 m 의 한가운데', '모양이 같은 두 곡선은 두 평균의 한가운데를 지나고 y축에 평행한 직선에 대하여 서로 대칭이다. m &gt; 10 이어서 두 곡선은 겹치지 않고, 두 곡선이 만나는 점은 그 직선 위의 한 점뿐이다. f(12) = g(12) 이므로 두 곡선은 x좌표가 12 인 점에서 만난다.', X3N2],
            [NB('m = 14'), NB(fr('10 + m', '2') + ' = 12') + ' 다.'],
            [NB('P(Y ≤ 16) = 0.5 + 0.3413'), NB(fr('16 − 14', '2') + ' = 1') + ' 이므로 P(Z ≤ 1) 이다.']], a: '0.8413',
          ask: ['P(X ≤ 12) 와 P(Y ≥ 12) 를 비교하면?', '같다. 12 는 X 의 평균보다 2 만큼 크고 Y 의 평균보다 2 만큼 작다. 둘 다 P(Z ≤ 1) 이다.'] },
        { k: 'walk', h: '고난도 · 함숫값을 비교하는 부등식', q: '확률변수 X 는 정규분포 ' + NB('N(10, ' + pw('2', '2') + ')') + ' 을, 확률변수 Y 는 정규분포 ' + NB('N(m, ' + pw('2', '2') + ')') + ' 을 따르고, X, Y 의 확률밀도함수를 각각 f(x), g(x) 라 하자. ' + NB('f(13) ≤ g(20)') + ' 을 만족시키는 m 에 대하여 P(Y ≤ 20) 의 최댓값은? (단, Z 가 표준정규분포를 따르는 확률변수일 때, P(0 ≤ Z ≤ 1.5) = 0.4332 로 계산한다.)',
          f: X3U.ns4, ctl: { k: 'slide', min: 15, max: 25, step: 1, v: 19, name: 'Y 의 평균 m', lab: function (v) { return 'm = ' + v; } }, cap: X3U.ns4c,
          steps: [[NB('f(13) = g(m + 3)'), '표준편차가 같으므로 두 곡선은 모양이 같다. f(13) 은 X 의 평균보다 3 만큼 큰 x 에서의 함숫값이므로, Y 의 평균보다 3 만큼 큰 x 에서의 함숫값 g(m + 3) 과 같다.'],
            [NB('g(m + 3) ≤ g(20)'), '곡선 y = g(x) 위의 두 점의 y좌표를 비교하는 식이 되었다. 곡선은 직선 x = m 에 대하여 대칭이므로 ' + NB('g(m − 3) = g(m + 3)') + ' 이다. x 의 값이 평균에서 멀수록 g(x) 의 값이 작으므로, g(20) 이 g(m + 3) 이상이려면 20 이 m − 3 이상 m + 3 이하이어야 한다.', ['p5norm', { c: [{ m: 20, s: 2, k: 'b', t: 'y = g(x)', at: [22.6, 10, 's'] }], x: [12, 28], ax: [20], xt: [[17, 'm − 3'], [18.7, '20', 'a'], [20, 'm'], [23, 'm + 3']], sd: [[17, 20, '3'], [20, 23, '3']] }]],
            [NB('m − 3 ≤ 20 ≤ m + 3'), '평균 m 에서 20 까지의 거리가 3 이하라는 뜻이다. ' + NB('|20 − m| ≤ 3') + ' 으로 써도 같다. 각 변에서 정리하면 ' + NB('17 ≤ m ≤ 23') + ' 이다.'],
            [NB('P(Y ≤ 20) = P(Z ≤ ' + fr('20 − m', '2') + ')'), 'm 이 작을수록 값이 크다. m = 17 일 때 ' + NB('P(Z ≤ 1.5) = 0.5 + 0.4332') + ' 다.']], a: '0.9332',
          ask: [NB('f(13) ≥ g(20)') + ' 이면 m 의 범위는?', NB('|20 − m| ≥ 3') + ' 이므로 m ≤ 17 또는 m ≥ 23 이다. 함숫값이 더 작다는 것은 평균에서 더 멀다는 뜻이다.'] },
        { k: 'walk', h: '고난도 · 횟수를 정규분포로 옮긴다', q: '한 개의 동전을 100번 던져 앞면이 나오면 2점을 얻고, 뒷면이 나오면 1점을 잃는다. 얻은 점수의 합이 65점 이상일 확률을 구하여라. (단, Z 가 표준정규분포를 따르는 확률변수일 때, P(0 ≤ Z ≤ 1) = 0.3413 으로 계산한다.)',
          steps: [['앞면이 나온 횟수를 X 로 놓는다', '점수의 합이 따르는 분포는 바로 알 수 없다. 횟수 X 는 이항분포 ' + NB('B(100, ' + fr('1', '2') + ')') + ' 을 따른다.'],
            [NB('점수의 합 = 3X − 100'), '앞면으로 2X 점을 얻고, 뒷면이 100 − X 번 나와 100 − X 점을 잃는다. 2X − (100 − X) 를 정리한다.'],
            [NB('3X − 100 ≥ 65,') + ' ' + NB('X ≥ 55'), '조건을 X 의 범위로 옮긴다.'],
            ['X 는 근사적으로 ' + NB('N(50, ' + pw('5', '2') + ')') + ' 을 따른다', '평균은 ' + NB('100 × ' + fr('1', '2') + ' = 50') + ', 분산은 ' + NB('100 × ' + fr('1', '2') + ' × ' + fr('1', '2') + ' = 25') + ' 다. 시행 횟수 100 은 충분히 크다.', ['p5norm', { c: [{ m: 50, s: 5 }], x: [32, 68], ax: [50], xt: [[50, '50'], [55, '55']], sh: [[55, 68, 'a']] }]],
            [NB('P(X ≥ 55) = P(Z ≥ 1) = 0.5 − 0.3413 = 0.1587'), NB(fr('55 − 50', '5') + ' = 1') + ' 이다.']], a: '0.1587',
          ask: ['점수의 합을 바로 확률변수로 놓지 않는 까닭은?', '이항분포를 따르는 것은 횟수뿐이기 때문이다. 점수, 위치, 남은 개수처럼 횟수로 정해지는 양은 먼저 횟수의 식으로 쓴다.'] },
        { k: 'trap', h: '함숫값이 같으면 확률도 같다고 보는 실수',
          f: X3N1(1),
          bad: NB('f(8) = f(14)') + ' 이므로 ' + NB('P(X ≤ 8) = P(X ≤ 14)') + ' 라고 본다.',
          good: '같은 것은 양 끝의 넓이다. ' + NB('P(X ≤ 8) = P(X ≥ 14)') + ' 이다. P(X ≤ 14) 는 P(X ≤ 8) 에 8 과 14 사이의 넓이를 더한 것이어서 훨씬 크다. 부등호의 방향을 곡선 위에서 확인한다.' }
      ] },
    { id: 'xsum', n: '표본평균은 합으로 읽는다', s: '표본평균이 정해지면 표본의 합이 정해진다', ty: [], chk: [],
      gist: { f: X3P3, box: [NB(X3B + ' = ' + fr('k', 'n')) + ' 이면 표본의 합이 k', '표본의 합 S 에 대하여 ' + NB('E(S) = nm,') + ' ' + NB('V(S) = n' + pw('σ', '2'))], t: ['한 번 꺼낸 수를 n배 한 것과 n번 따로 꺼내 더한 것은 분산이 다르다.'] },
      cards: [
        { k: 'see', h: '표본평균과 합',
          t0: ['숫자 0, 1, 1, 2 가 하나씩 적힌 4장의 카드가 들어 있는 주머니에서 임의로 1장을 꺼내어 수를 확인하고 다시 넣는 시행을 4번 반복한다. 확인한 네 수의 평균을 ' + X3B + ' 라 하자. 표는 한 번 꺼낼 때 나오는 수 X 의 확률분포다. 막대로 ' + X3B + ' 의 값을 바꿔 본다.'],
          f: X3P3, ctl: { k: 'slide', min: 0, max: 8, step: 1, v: 2, name: '표본평균의 값', lab: function (v) { return X3B + ' = ' + ['0', fr('1', '4'), fr('1', '2'), fr('3', '4'), '1', fr('5', '4'), fr('3', '2'), fr('7', '4'), '2'][v]; } }, cap: X3U.xsc,
          t: [NB(X3B + ' = ' + fr('1', '2')) + ' 이라는 말은 네 수의 합이 2 라는 말과 같다. 표본평균의 값이 분수로 주어지면 <b>표본의 크기를 곱해 합으로</b> 바꾼다.', '합으로 바꾸면 경우의 수 문제가 된다. 네 수의 합이 2 인 것은 2 가 한 번이고 나머지가 0 이거나, 1 이 두 번이고 나머지가 0 일 때다.'] },
        { k: 'rule', h: '합의 평균과 분산',
          t0: ['숫자 0, 2 가 하나씩 적힌 2장의 카드에서 1장을 꺼내어 수를 확인하고 다시 넣는 시행을 n번 반복한다. 한 번 꺼낼 때의 평균은 1, 분산은 1 이다. 단추로 n 을 바꿔 본다.'],
          ctl: { k: 'tabs', o: ['4번', '9번', '16번'], v: 0 }, cap: X3U.xvc,
          box: ['크기가 n 인 표본의 합을 S 라 하면 ' + NB('S = n' + X3B), NB('E(S) = nm,') + ' ' + NB('V(S) = n' + pw('σ', '2'))],
          rows: [[NB('P(' + X3B + ' = ' + fr('k', 'n') + ')'), '합이 k 인 경우를 센다'], ['E(S)', 'nm'], ['V(S)', NB('n' + pw('σ', '2'))], [NB('E(' + pw('S', '2') + ')'), NB('V(S) + ' + pw('{E(S)}', '2'))]], rh: ['구하는 것', '쓰는 것'],
          t: [NB('V(S) = ' + pw('n', '2') + ' × V(' + X3B + ')') + ' 이고 ' + NB('V(' + X3B + ') = ' + fr(pw('σ', '2'), 'n')) + ' 이므로 ' + NB('V(S) = n' + pw('σ', '2')) + ' 이다.', '기출에서는 ‘확인한 수의 합’, ‘얻은 점수의 합’ 처럼 ' + X3B + ' 를 쓰지 않고 묻기도 한다. 그래도 한 번 꺼낼 때의 평균과 분산부터 구한다.'] },
        { k: 'walk', h: '표본평균이 한 값일 확률', q: '숫자 0, 1, 1, 2 가 하나씩 적힌 4장의 카드가 들어 있는 주머니에서 임의로 1장을 꺼내어 수를 확인하고 다시 넣는 시행을 4번 반복한다. 확인한 네 수의 평균을 ' + X3B + ' 라 할 때, ' + NB('P(' + X3B + ' = ' + fr('1', '2') + ')') + ' 의 값은?',
          steps: [['네 수의 합이 2', NB('4 × ' + fr('1', '2') + ' = 2') + ' 다. 평균을 합으로 바꾼다.'],
            ['0, 1, 2 가 나올 확률은 ' + fr('1', '4') + ', ' + fr('1', '2') + ', ' + fr('1', '4'), '1 이 적힌 카드가 2장이다.', ['tbl', { cols: ['0', '1', '2'], cn: '수', lw: 60, cw: 44, rows: [{ n: '횟수', v: ['3', '0', '1'], to: '4가지' }, { n: '횟수', v: ['2', '2', '0'], to: '6가지' }] }]],
            ['2 가 한 번, 0 이 세 번: ' + fr('4', '256'), '2 가 나오는 차례를 고르는 방법이 4가지다. ' + NB('4 × ' + pw('(' + fr('1', '4') + ')', '4')) + ' 이다.'],
            ['1 이 두 번, 0 이 두 번: ' + fr('24', '256'), '1 이 나오는 차례를 고르는 방법이 ' + NB(X3C(4, 2) + ' = 6') + ' 가지다. ' + NB('6 × ' + pw('(' + fr('1', '2') + ')', '2') + ' × ' + pw('(' + fr('1', '4') + ')', '2')) + ' 이다.'],
            [NB(fr('28', '256') + ' = ' + fr('7', '64')), '두 경우를 더한다.']], a: '7/64',
          ask: ['동전으로 검산하면?', '카드의 수는 동전 2개를 던져 나온 앞면의 개수와 분포가 같다. 네 수의 합은 동전 8개의 앞면의 개수와 같으므로 ' + NB(fr('28', '256')) + ' 이다. 동전 8개 가운데 앞면이 2개인 경우가 ' + NB(X3C(8, 2) + ' = 28') + ' 가지다.'] },
        { k: 'walk', h: '합의 제곱의 평균', q: '숫자 0, 2 가 하나씩 적힌 2장의 카드가 들어 있는 주머니에서 임의로 1장을 꺼내어 수를 확인하고 다시 넣는 시행을 4번 반복한다. 확인한 네 수의 합을 S 라 할 때, ' + NB('E(' + pw('S', '2') + ')') + ' 의 값은?',
          steps: [['한 번 꺼낼 때 평균 1, 분산 1', '0 과 2 가 같은 확률로 나온다. 평균은 가운데 값 1 이고, 두 값 모두 평균에서 1 만큼 떨어져 있으므로 분산은 1 이다.'],
            [NB('E(S) = 4 × 1 = 4'), '합의 평균은 한 번의 평균의 4배다.'],
            [NB('V(S) = 4 × 1 = 4'), NB('S = 4' + X3B) + ' 이므로 ' + NB('V(S) = 16 × V(' + X3B + ') = 16 × ' + fr('1', '4')) + ' 이다.'],
            [NB('E(' + pw('S', '2') + ') = 4 + ' + pw('4', '2') + ' = 20'), '분산에 평균의 제곱을 더한다.']], a: '20',
          ask: ['S 의 확률분포로 확인하면?', 'S 는 0, 2, 4, 6, 8 이고 확률은 차례로 ' + fr('1', '16') + ', ' + fr('4', '16') + ', ' + fr('6', '16') + ', ' + fr('4', '16') + ', ' + fr('1', '16') + ' 이다. ' + NB(fr('16 + 96 + 144 + 64', '16') + ' = 20') + ' 으로 같다.'] },
        { k: 'trap', h: '합의 분산을 16배로 보는 실수',
          f: ['p6sds', { rows: [{ n: '4X', s: 4, t: '4', k: 'x' }, { n: '합 S', s: 2, t: '2', k: 'a' }] }], cap: '화살표는 표준편차의 크기',
          bad: '0, 2 가 적힌 카드를 4번 꺼낸 수의 합 S 의 분산을 ' + NB(pw('4', '2') + ' × 1 = 16') + ' 이라고 본다.',
          good: '16배가 되는 것은 <b>한 번 꺼낸 수를 4배</b> 한 4X 의 분산이다. S 는 네 번 따로 꺼낸 수의 합이어서 큰 수와 작은 수가 섞여 덜 퍼진다. ' + NB('V(S) = 4 × 1 = 4') + ' 이다.' }
      ] }
  ]);
})();
