// LIMIT 웹판 · 그림으로 배우는 개념 — 단원의 글과 그림 (미적분Ⅰ)
// 틀과 그림 도구는 learn.js. 여기에는 단원마다의 주제·카드와, 그 단원에서만 쓰는 그림이 있다.
// 글 쓰는 약속: 한 장에 생각 하나. 쉬운 말로 먼저 말하고 교과서의 말을 붙인다. 분수는 빗금으로 쓰면 조판이 세로 분수로 바꾼다.
//   <b>교과서의 말</b>, <em>쉬운 말·비유의 말</em>. 식 뒤의 조사는 읽는 소리에 맞춘다(2 를, 3 을, x 는, x² 을).
(function () {
  'use strict';
  var L = window.LEARN; if (!L) return;
  var K = L.K, F = L.F, ln = K.ln, rc = K.rc, ci = K.ci, pa = K.pa, tx = K.tx, mt = K.mt, frs = K.fr, val = K.val, ar = K.ar, cv = K.cv, svg = K.svg, man = K.man;
  var INK = K.INK, BLU = K.BLU, RED = K.RED, GRN = K.GRN, AMB = K.AMB, GRY = K.GRY, PAPER = '#f6efdc';
  var M = L.M, fr = M.fr, lim = M.lim, rt = M.rt, cases = M.cases;

  // ══════════ 미적분Ⅰ · 함수의 극한 ══════════
  /* 비탈길 한 점이 비어 있다: 양쪽에서 다가가는 두 사람과 길이 향하는 높이 */
  F.c1gap = function () {
    var P = function (t) { return [30 + 246 * t, 134 - 84 * t]; }, a = P(.47), b = P(.53), g = P(.5), m1 = P(.2), m2 = P(.82), s = '';
    s += ln(24, 150, 280, 150, GRY, 1);
    s += ln(P(0)[0], P(0)[1], a[0], a[1], BLU, 4) + ln(b[0], b[1], P(1)[0], P(1)[1], BLU, 4) + ci(g[0], g[1], 5, PAPER, BLU, 2);
    s += ln(g[0], g[1] + 8, g[0], 150, RED, 1.2, '4 4') + ar(g[0] + 12, 124, g[0] + 12, g[1] + 8, RED, 1.4) + ar(g[0] + 12, 124, g[0] + 12, 149, RED, 1.4) + tx(g[0] + 20, 128, '길이 향하는 높이', { a: 's', c: RED });
    s += man(m1[0], m1[1] - 2, INK, 1) + man(m2[0], m2[1] - 2, INK, -1);
    s += ar(m1[0] + 12, m1[1] - 30, m1[0] + 42, m1[1] - 40, RED, 1.8) + ar(m2[0] - 12, m2[1] - 30, m2[0] - 42, m2[1] - 20, RED, 1.8);
    s += tx(g[0], g[1] - 14, '빈 자리', { c: BLU });
    return svg(160, s);
  };
  /* x = 1 에서의 사정이 다른 세 그래프와, 그 아래에 함숫값 f(1) 과 극한값을 견주는 두 줄 */
  F.c1three = function () {
    var s = '', fv = ['없음', '3', '2'], k, L0 = 66, pw = 84;
    for (k = 0; k < 3; k++) {
      var ox = L0 + pw * k, X = function (x) { return ox + 14 + x * 26; }, Y = function (y) { return 112 - y * 27; };
      s += ln(ox + 5, Y(0), ox + 80, Y(0), INK, 1) + ln(X(0), 118, X(0), 12, INK, 1);
      s += ln(X(0), Y(2), X(1) - 5, Y(2), RED, 1, '3 3') + ln(X(1), Y(0), X(1), Y(2) + 5, GRY, 1, '3 3');
      s += ln(X(-.3), Y(.7), X(2.3), Y(3.3), BLU, 2);
      if (k < 2) s += ci(X(1), Y(2), 3.6, PAPER, BLU, 1.6); else s += ci(X(1), Y(2), 3.6, BLU);
      if (k === 1) s += ci(X(1), Y(3), 3.6, BLU) + ln(X(0), Y(3), X(1) - 5, Y(3), GRY, 1, '3 3') + mt(X(0) - 6, Y(3) + 4, '3', { z: 12 });
      s += mt(X(0) - 6, Y(2) + 4, '2', { z: 13, c: RED }) + mt(X(1), Y(0) + 14, '1', { z: 13 });
      s += rc(ox + 3, 138, pw - 6, 22, K.fBLU, 'none', 0, 4) + (k ? mt(ox + 42, 154, fv[k], { z: 14 }) : tx(ox + 42, 153.5, fv[k], { z: 12, n: 1 }));
      s += rc(ox + 3, 163, pw - 6, 22, K.fAMB, AMB, 1.4, 4) + mt(ox + 42, 179.5, '2', { z: 15, c: RED, b: 1 });
    }
    s += tx(L0 - 33, 153.5, '함숫값', { z: 12, a: 'e', c: BLU }) + mt(L0 - 4, 154, 'f(1)', { z: 14, a: 'e', c: BLU }) + tx(L0 - 4, 178.5, '극한값', { z: 12, a: 'e', c: RED });
    return svg(190, s, 320);
  };
  /* 높이가 다른 두 길: 왼쪽에서 온 사람과 오른쪽에서 온 사람이 향하는 높이가 다르다 */
  F.c1jump = function () {
    var s = '';
    s += ln(26, 150, 276, 150, GRY, 1);
    s += ln(26, 116, 143, 116, BLU, 4) + ln(157, 58, 276, 58, BLU, 4) + ci(150, 116, 5, PAPER, BLU, 2) + ci(150, 58, 5, PAPER, BLU, 2) + ln(150, 150, 150, 122, GRY, 1, '3 3') + ln(150, 110, 150, 64, GRY, 1, '3 3');
    s += man(78, 114, INK, 1) + man(224, 56, INK, -1);
    s += ar(92, 94, 132, 94, RED, 1.8) + ar(210, 36, 170, 36, RED, 1.8);
    s += tx(84, 138, '낮은 높이로', { c: RED }) + tx(218, 80, '높은 높이로', { c: RED });
    return svg(160, s);
  };
  /* 수직선 위에서 a 로 다가가는 두 방향 */
  F.c1dir = function () {
    var s = '', y = 50;
    s += ar(16, y, 288, y, INK, 1.2) + ln(150, y - 6, 150, y + 6, INK, 1.6) + mt(150, y + 24, 'a', { z: 17 });
    s += ar(34, y - 15, 140, y - 15, BLU, 2.4) + ar(266, y - 15, 160, y - 15, RED, 2.4);
    s += mt(86, y - 24, 'x → a−', { z: 16, c: BLU, b: 1 }) + mt(214, y - 24, 'x → a+', { z: 16, c: RED, b: 1 });
    s += mt(30, y + 23.5, 'a', { z: 14, c: BLU, a: 's', b: 1 }) + tx(41, y + 23, '보다 작은 쪽에서', { z: 12, c: BLU, a: 's' }) + mt(178, y + 23.5, 'a', { z: 14, c: RED, a: 's', b: 1 }) + tx(189, y + 23, '보다 큰 쪽에서', { z: 12, c: RED, a: 's' });
    return svg(84, s);
  };
  /* 약분: 분자와 분모가 함께 가진 (x − 1) 을 지운다 */
  F.c1cancel = function () {
    var s = '', z = 19;
    s += frs(50, 42, 'x^2 − 1', 'x − 1', { z: z }) + mt(104, 48, '=', { z: z });
    s += mt(160, 36, '(x − 1)', { z: z }) + mt(226, 36, '(x + 1)', { z: z }) + ln(126, 42, 262, 42, INK, 1.2) + mt(194, 62, '(x − 1)', { z: z });
    s += ln(134, 44, 186, 20, RED, 2.2) + ln(168, 70, 220, 46, RED, 2.2);
    s += tx(150, 98, 'x 는 1 이 아니라서 지워도 된다', { c: RED });
    s += mt(104, 136, '=', { z: z }) + mt(146, 136, 'x + 1', { z: z }) + ar(184, 130, 240, 130, BLU, 1.6) + mt(211, 122, 'x → 1', { z: 13, c: BLU }) + mt(260, 138, '2', { z: 23, c: RED, b: 1 });
    return svg(150, s);
  };
  /* 켤레를 곱하면 근호가 사라진다: o = { a: 근호 속, b: 뒤의 항, mid: 곱한 결과, res: 정리한 것 } */
  F.c1conj = function (o) {   // 식뿐이라 그림(SVG)이 아니라 조판한 글로 쓴다. a·b·mid·res 는 글과 같은 표기
    return '<div class="lfx"><div>' + K.hx('(' + rt(o.a) + ' − ' + o.b + ')(' + rt(o.a) + ' + ' + o.b + ')') + '</div><div>' + K.hx('= ' + o.mid + ' =') + '<span class="lfx-r">' + K.hx(o.res) + '</span></div><p>부호만 바꾼 식을 곱하면 근호가 사라진다</p></div>';
  };
  /* 따로 구해서 계산해도 된다: f(x) → 2, g(x) → 3 이면 합은 5, 곱은 6 을 향한다 */
  F.c1prop = function () {
    var s = '', rows = [['f(x)', '2', 42], ['g(x)', '3', 68], ['f(x) + g(x)', '2 + 3 = 5', 106], ['f(x)g(x)', '2 × 3 = 6', 132]], i;
    s += tx(150, 16, 'x 가 a 로 다가갈 때 향하는 값', { z: 12, c: BLU });
    for (i = 0; i < 4; i++) s += mt(138, rows[i][2], rows[i][0], { z: 16, a: 'e' }) + ar(148, rows[i][2] - 5, 184, rows[i][2] - 5, BLU, 1.6) + mt(196, rows[i][2], rows[i][1], { z: 16, a: 's', c: i > 1 ? RED : INK, b: i > 1 });
    s += ln(40, 82, 260, 82, GRY, 1, '3 3');
    return svg(144, s);
  };
  /* 직선 y = x + 1 에서 점 (1, 2) 가 빠진 그래프. o.dot: x = 1 에 따로 찍힌 점의 높이, o.arr: 양쪽에서 다가가는 화살표, o.ef: 곡선 이름을 분수 식으로, o.name: 곡선 이름, o.to: 빈 점 옆에 쓰는 말 */
  var C1HOLE = function (o) {
    o = o || {};
    var p = [[1, 2, 0, '']], d = [[1, 0, 1, o.dot > 2 ? o.dot : 2], [0, 2, 1, 2]], yt = [[2, '2']];
    if (o.dot) { p.push([1, o.dot, 1, '']); d.push([0, o.dot, 1, o.dot]); yt.push([o.dot, String(o.dot)]); }
    return ['graph', { g: { x: [-1, 3], y: [-1, 4], nt: 1, grid: 0, xt: [[1, '1']], yt: yt, c: [{ k: 'poly', c: [1, 1] }], d: d, p: p },
      ov: function (PX, PY) {
        return (o.arr ? ar(PX(.15) - 7, PY(1.15) - 8, PX(.78) - 7, PY(1.78) - 8, RED, 2.2) + ar(PX(1.85) + 7, PY(2.85) + 8, PX(1.22) + 7, PY(2.22) + 8, RED, 2.2) : '') +
          (o.ef ? K.ef(PX(1.95), PY(.85), 'y =', 'x^2 − 1', 'x − 1', { z: 14 }) : '') + (o.name ? mt(PX(2.05), PY(2.2), o.name, { z: 14, a: 's' }) : '') +
          (o.to ? tx(PX(1) + 9, PY(2) + 16, o.to, { z: 12, c: RED, a: 's' }) : '');
      } }];
  };
  /* 끊긴 그래프에서 읽기: v 0 좌극한 · 1 우극한 · 2 함숫값 · 3 둘 다(요약 그림) */
  var C1SIDE = function (v) {
    return ['graph', { g: { x: [-1, 3.5], y: [-1, 4], c: [{ k: 'seg', p: [-1, -1, 1, 1] }, { k: 'seg', p: [1, 3, 3.5, .5] }], d: [[1, 0, 1, 3]], p: [[1, 1, 0, ''], [1, 3, 0, ''], [1, 2, 1, '']] },
      ov: function (PX, PY) {
        var l = ar(PX(.1) - 5, PY(.1) - 9, PX(.8) - 5, PY(.8) - 9, RED, 2.2), r = ar(PX(2) + 6, PY(2) - 8, PX(1.25) + 6, PY(2.75) - 8, RED, 2.2);
        return v === 0 ? l : v === 1 ? r : v === 2 ? ci(PX(1), PY(2), 8, 'none', RED, 2) : l + r + tx(PX(-.16), PY(1.56), '좌극한 1', { z: 12.5, c: RED, a: 'e' }) + tx(PX(2.05), PY(2.75), '우극한 3', { z: 12.5, c: RED, a: 's' });
      } }];
  };
  /* 양쪽에서 같은 높이를 향하는 그래프: 좌극한도 우극한도 2 */
  var C1SAME = ['graph', { g: { x: [-1, 3.5], y: [-1, 4], c: [{ k: 'seg', p: [-1, 0, 1, 2] }, { k: 'seg', p: [1, 2, 3.5, .75] }], d: [[1, 0, 1, 2]], p: [[1, 2, 0, '']] },
    ov: function (PX, PY) {
      return ar(PX(.1) - 6, PY(1.1) - 9, PX(.8) - 6, PY(1.8) - 9, RED, 2.2) + ar(PX(2.1) + 5, PY(1.45) - 10, PX(1.3) + 5, PY(1.85) - 10, RED, 2.2) +
        tx(PX(-.16), PY(2.44), '좌극한 2', { z: 12.5, c: RED, a: 'e' }) + tx(PX(2.3), PY(2.75), '우극한 2', { z: 12.5, c: RED });
    } }];
  /* 구간마다 식이 다른 함수: x < 2 에서 y = x + 1, x ≥ 2 에서 y = x² */
  var C1PIECE = ['graph', { g: { x: [-1.4, 3], y: [0, 7], uy: 24, nt: 1, grid: 0, xt: [[2, '2']], yt: [[3, '3'], [4, '4']], c: [{ k: 'poly', c: [1, 1], d: [-1, 2] }, { k: 'poly', c: [0, 0, 1], d: [2, 2.6] }], d: [[2, 0, 2, 4], [0, 3, 2, 3], [0, 4, 2, 4]], p: [[2, 3, 0, ''], [2, 4, 1, '']] },
    ov: function (PX, PY) {
      return mt(PX(-.12), PY(1.9), 'y = x + 1', { z: 14, a: 'e' }) + mt(PX(2.34), PY(6.05), 'y = x^2', { z: 14, a: 'e' }) +
        ar(PX(1.1) + 4, PY(2.1) + 12, PX(1.75) + 4, PY(2.75) + 12, RED, 2) + ar(PX(2.5) + 10, PY(6.25) + 6, PX(2.2) + 10, PY(4.84) + 6, RED, 2) +
        tx(PX(1.45), PY(.75), '좌극한 3', { z: 12.5, c: RED }) + tx(PX(2.56), PY(3.25), '우극한 4', { z: 12.5, c: RED });
    } }];
  var C1DIV = { top: ['0.1', '0.01', '0.001'], bot: ['20', '200', '2000'], tl: '분모', bl: '2 ÷ 분모', lw: 78, cw: 66, hl: -1, arc2: '×10' };
  /* x 가 커질 때 x, x², x³ 의 크기 */
  var C1POW = ['tbl', { cn: 'x', cols: ['10', '100', '1000'], lw: 36, cw: 84, rows: [{ n: 'x^2', v: ['100', '10000', '1000000'] }, { n: 'x^3', v: ['1000', '1000000', '1000000000'] }] }];
  /* (2x² + 3x)/(x² + 1) 의 항마다 큰 수를 넣은 표. 값은 소수점 아래 넷째 자리에서 반올림 */
  var C1BIG = ['tbl', { cn: 'x', cols: ['10', '100', '1000'], lw: 42, gw: 36, cw: 64,
    rows: [{ n: '2x^2', v: ['200', '20000', '2000000'] }, { n: '3x', v: ['30', '300', '3000'] }, { n: 'x^2', v: ['100', '10000', '1000000'], sep: 1 }, { n: '1', v: ['1', '1', '1'] }, { n: '값', v: ['2.277', '2.030', '2.003'], hl: 1, sep: 1 }],
    grp: [{ n: '분자', a: 0, b: 1 }, { n: '분모', a: 2, b: 3 }] }];
  /* 분모의 최고차항으로 나눈 뒤 남는 작은 항 */
  var C1SMALL = ['tbl', { cn: 'x', cols: ['10', '100', '1000'], to: '∞', lw: 40, cw: 66, ch: 34, rows: [{ n: '3/x', v: ['0.3', '0.03', '0.003'], to: '0' }, { n: '1/x^2', v: ['0.01', '0.0001', '0.000001'], to: '0' }] }];
  /* 차수를 견주는 세 경우: 식과, 큰 수를 넣은 값(소수점 아래 넷째 자리에서 반올림) */
  var C1DEG = function (v) {
    var e = [['2x^2 + 3x', 'x^2 + 1'], ['3x + 1', 'x^2 + 1'], ['x^2 + 1', '3x + 1']][v], val = [['2.277', '2.030', '2.003'], ['0.307', '0.030', '0.003'], ['3.258', '33.226', '333.223']][v];
    return ['tbl', { eq: ['', e[0], e[1]], cn: 'x', cols: ['10', '100', '1000'], to: '∞', lw: 40, cw: 68, rows: [{ n: '값', v: val, to: ['2', '0', '∞'][v], hl: 1 }] }];
  };
  /* 사이에 낀 함수: x = a 에서 위아래 두 곡선이 같은 높이 α 로 모인다 */
  var C1SQZ = ['graph', { g: { x: [-.4, 2.8], y: [0, 4.5], uy: 38, nt: 1, grid: 0, c: [{ k: 'poly', c: [3.44, -2.4, 1] }, { k: 'poly', c: [.56, 2.4, -1] }, { k: 'f', col: 1, f: function (x) { return 2 + .8 * (x - 1.2) * (x - 1.2) * Math.cos(4 * (x - 1.2)); } }], d: [[1.2, 0, 1.2, 2], [0, 2, 1.2, 2]], p: [[1.2, 2, 1, '']] },
    ov: function (PX, PY) { return mt(PX(1.92), PY(4.05), 'y = g(x)', { z: 14 }) + mt(PX(1.92), PY(.3), 'y = f(x)', { z: 14 }) + mt(PX(.52), PY(4.05), 'y = h(x)', { z: 14, c: RED }) + mt(PX(1.2), PY(0) + 16, 'a', { z: 15 }) + mt(PX(0) - 7, PY(2) + 5, 'α', { z: 15, a: 'e' }); } }];
  /* 둘째 식과 「이면」은 한 줄에 둔다. 좁은 칸(문제를 풀다 여는 창)에서 칸보다 넓어지면 조판(MX.fit)이 묶음을 푼다. 줄을 못 바꾸는 빈칸으로 묶으면 풀리지 않아 칸 밖으로 나간다. */
  var C1SQBOX = 'f(x) ≤ h(x) ≤ g(x) 이고 <span class="nbu mxg">' + lim('x→a', 'f(x)') + ' = ' + lim('x→a', 'g(x)') + ' = α 이면</span> ' + lim('x→a', 'h(x)') + ' = α';
  var C1ZERO = lim('x→a', fr('f(x)', 'g(x)')) + ' 의 값이 있고 ' + lim('x→a', 'g(x)') + ' = 0 이면 ' + lim('x→a', 'f(x)') + ' = 0';
  var C1Q = fr('x<sup>2</sup> − 1', 'x − 1'), C1R = fr('2x<sup>2</sup> + 3x', 'x<sup>2</sup> + 1');

  // ══════════ 미적분Ⅰ · 다시 쓴 단원들 ══════════
  // 아래 묶음의 짧은 이름들은 이 묶음 안에서만 쓴다. 그래프는 모두 문제 카드와 같은 그림 엔진(learn.js 의 F.graph)으로 그린다.
  (function () {
  var NB = function (t) { return '<span class="nbu">' + t + '</span>'; }, GL = function (t) { return '<span class="nbu mxg">' + t + '</span>'; }, NO = function (t) { return '<span class="tx">' + t + '</span> '; }, UP = M.up, r1 = K.r1;
  var cp = function (a, b) { var r = {}, k; for (k in a) r[k] = a[k]; for (k in b) r[k] = b[k]; return r; };
  /* G(자료, 덧그림) · PL([c0, c1, …]) 다항함수 · FN(함수) 그 밖의 곡선 · SG([x1, y1, x2, y2, …]) 꺾은 선 */
  var G = function (g, ov) { return ['graph', { g: cp({ grid: 0 }, g), ov: ov }]; };
  var PL = function (c, o) { return cp({ k: 'poly', c: c }, o || {}); }, FN = function (f, o) { return cp({ k: 'f', f: f }, o || {}); }, SG = function (p, o) { return cp({ k: 'seg', p: p }, o || {}); };
  var tk = function () { return Array.prototype.map.call(arguments, function (n) { return Array.isArray(n) ? n : [n, n < 0 ? '−' + (-n) : String(n)]; }); };   // 눈금: tk(1, −2, [0.5, '1/2'])
  var X2 = 'x<sup>2</sup>', X3 = 'x<sup>3</sup>', LM = function (a, b) { return lim('x→' + a, b); };
  /* 그림 속 식 글자의 너비: LimitMath 굵은 글자를 화면에서 잰 값 */
  var MWD = { '=': .57, '+': .57, '−': .57, '×': .57, '≤': .55, '≥': .55, '<': .57, '>': .57, '→': 1, '∞': .713, '(': .333, ')': .333, '{': .394, '}': .394, '|': .22, ',': .25, '.': .25, ' ': .25, x: .5, y: .444, f: .333, g: .5, h: .556, t: .278, a: .5, b: .5, n: .556, k: .5, p: .5, q: .5, c: .444, 'α': .558, 'β': .527, '′': .281 };
  function mw(s, z) { var w = 0, one = function (c) { return MWD[c] || (/[A-Z]/.test(c) ? .7 : .5); }; String(s).replace(/([\^_])(\{[^}]*\}|.)|([^\^_])/g, function (m, k, sub, c) { if (k) sub.replace(/[{}]/g, '').split('').forEach(function (d) { w += one(d) * .68; }); else w += one(c); return ''; }); return w * z; }
  /* 식 이름표: 조각을 왼쪽부터 잇는다. 조각은 글(식) · ['k', 우리말] · ['r', 근호 속] · ['f', 위, 아래](위와 아래는 글이거나 조각들). o = { z, c, a: 's' · 'm' · 'e', b } */
  function EXP(p, z) {
    var A, B, w, q = z - 1;
    if (typeof p === 'string') return { w: mw(p, z), d: function (x, y, o) { return mt(x + z * .25 * /^ */.exec(p)[0].length, y, p.trim(), { z: z, c: o.c, b: o.b, a: 's' }); } };   // 앞뒤 빈칸은 SVG 가 지우므로 자리로 옮긴다
    if (p[0] === 'k') return { w: K.tw(p[1], z - 1) + 2, d: function (x, y, o) { return tx(x + 1, y - .5, p[1], { z: z - 1, c: o.c, a: 's' }); } };
    if (p[0] === 'r') { w = mw(p[1], z); return { w: z * .5 + 5 + w, d: function (x, y, o) { return pa('M' + r1(x) + ' ' + r1(y - z * .34) + 'l' + r1(z * .1) + ' ' + r1(-z * .06) + 'L' + r1(x + z * .27) + ' ' + r1(y + z * .1) + 'L' + r1(x + z * .5) + ' ' + r1(y - z * (/\^/.test(p[1]) ? 1.12 : .9)) + 'H' + r1(x + z * .5 + 4 + w), 'none', o.c || INK, 1.2) + mt(x + z * .5 + 2.5, y, p[1], { z: z, c: o.c, b: o.b, a: 's' }); } }; }
    A = EXS(p[1], q); B = EXS(p[2], q); w = Math.max(A.w, B.w) + 6;
    return { w: w + 3, d: function (x, y, o) { var yl = y - z * .33; return A.d(x + 1.5 + (w - A.w) / 2, yl - 4, o) + ln(x + 1.5, yl, x + 1.5 + w, yl, o.c || INK, 1.1) + B.d(x + 1.5 + (w - B.w) / 2, yl + q + (/√|r/.test(JSON.stringify(p[2])) ? 2 : 0), o); } };
  }
  function EXS(ps, z) { var L1 = (Array.isArray(ps) && !(typeof ps[0] === 'string' && /^[krf]$/.test(ps[0])) ? ps : [ps]).map(function (p) { return EXP(p, z); }), w = L1.reduce(function (a, e) { return a + e.w; }, 0); return { w: w, d: function (x, y, o) { return L1.map(function (e) { var s = e.d(x, y, o); x += e.w; return s; }).join(''); } }; }
  function EX(x, y, ps, o) { o = o || {}; var e = EXS(ps, o.z || 13.5), x0 = o.a === 'e' ? x - e.w : o.a === 'm' ? x - e.w / 2 : x; return e.d(x0, y, { c: o.c || BLU, b: o.b === undefined ? 1 : o.b }); }
  /* 그래프 옆에 쓰는 식: (x, y) 는 눈금 좌표, dx · dy 는 화면에서 더 옮길 양 */
  function Lb(PX, PY, x, y, s, c, a, dx, dy) { return EX(PX(x) + (dx || 0), PY(y) + (dy || 0), s, { c: c || BLU, a: a || 's' }); }
  /* 우리말 이름표 */
  function Tb(PX, PY, x, y, s, c, a, dx, dy) { return tx(PX(x) + (dx || 0), PY(y) + (dy || 0), s, { z: 12.5, c: c || RED, a: a || 's' }); }
  /* 곡선을 따라가는 화살표: 함수 f 위의 x = p 에서 x = q 로, 곡선에서 (dx, dy) 만큼 떨어뜨려 */
  function Ago(PX, PY, f, p, q, dx, dy, c) { return ar(PX(p) + dx, PY(f(p)) + dy, PX(q) + dx, PY(f(q)) + dy, c || RED, 2.2); }
  /* x축 위의 범위를 굵게(A2 단원의 것과 같다). a·b 가 null 이면 그쪽으로 끝이 없다. ca·cb 가 1 이면 끝을 포함 */
  function RX(PX, PY, a, b, ca, cb, lo, hi, c) {
    var y = PY(0), xa = a === null ? PX(lo) : PX(a), xb = b === null ? PX(hi) : PX(b), s = ln(xa, y, xb, y, c || AMB, 3.6);
    s += a === null ? K.head(xa - 5, y, Math.PI, c || AMB, 9) : ci(xa, y, 3.7, ca ? (c || AMB) : PAPER, c || AMB, 1.8);
    return s + (b === null ? K.head(xb + 5, y, 0, c || AMB, 9) : ci(xb, y, 3.7, cb ? (c || AMB) : PAPER, c || AMB, 1.8));
  }
  /* 점선: 점근선 */
  function HL(PX, PY, x0, x1, y, c) { return ln(PX(x0), PY(y), PX(x1), PY(y), c || AMB, 1.6, '6 4'); }
  function VL(PX, PY, x, y0, y1, c) { return ln(PX(x), PY(y0), PX(x), PY(y1), c || AMB, 1.6, '6 4'); }

  // ══════════ 미적분Ⅰ · 함수의 극한 ══════════
  (function () {
  // ════════ 함수의 극한 (C1) · 그림 ════════
  // ── 극한의 뜻 ──
  /* 직선 y = x + 1(점 (1, 2) 가 빠짐) 위의 두 점이 1 로 다가가는 모습과, 그때의 값 */
  var C1GO = function (v) {
    var xl = [.5, .9, .99, .999][Math.min(v, 3)], xr = 2 - xl;
    return ['stack', [G({ x: [-1.2, 3], y: [-.5, 3.7], uy: 30, xt: tk(1), yt: tk(2), c: [PL([1, 1])], d: [[1, 0, 1, 2], [0, 2, 1, 2]], p: [[xl, xl + 1, 1, ''], [xr, xr + 1, 1, ''], [1, 2, 0, '']] },
      function (PX, PY) { return ar(PX(xl) - 18, PY(xl + 1), PX(xl) - 7, PY(xl + 1) - 8, RED, 1.8) + ar(PX(xr) + 18, PY(xr + 1), PX(xr) + 7, PY(xr + 1) + 8, RED, 1.8) + Lb(PX, PY, 1.65, .7, ['y = ', ['f', 'x^2 − 1', 'x − 1']]); }),
      ['near', { L: { t: '1 보다 작은 쪽에서', x: ['0.5', '0.9', '0.99', '0.999'], y: ['1.5', '1.9', '1.99', '1.999'] }, R: { t: '1 보다 큰 쪽에서', x: ['1.5', '1.1', '1.01', '1.001'], y: ['2.5', '2.1', '2.01', '2.001'] }, to: ['1', '2'] }]]];
  };
  /* 일반의 곡선: x → a 일 때 f(x) → L */
  var C1LIM = function () {
    var f = function (x) { return .22 * x * x + .9; }, a = 2, L = f(2);
    return G({ x: [-.7, 4.3], y: [-.6, 3.7], uy: 38, xt: [], yt: [], c: [FN(f, { d: [-.3, 3.4] })], d: [[a, 0, a, L], [0, L, a, L]], p: [[a, L, 0, '']] },
      function (PX, PY) {
        return mt(PX(a), PY(0) + 17, 'a', { z: 15 }) + mt(PX(0) - 7, PY(L) + 5, 'L', { z: 15, a: 'e' }) + Lb(PX, PY, 3.12, 2.5, 'y = f(x)', BLU, 's', 0, 4) +
          ar(PX(.9), PY(0) - 8, PX(a) - 5, PY(0) - 8, RED, 2) + ar(PX(3.1), PY(0) - 8, PX(a) + 5, PY(0) - 8, RED, 2) + ar(PX(0) + 9, PY(.9), PX(0) + 9, PY(L) + 4, GRN, 2) + ar(PX(0) + 9, PY(2.75), PX(0) + 9, PY(L) - 4, GRN, 2);
      });
  };
  /* 극한값과 함숫값을 함께 읽기. m = 1 → (1, 3) 으로 다가가기, 2 → 점 (1, 1), 3 → (3, 1) 을 지나기 */
  var C1READ = function (m) {
    return G({ x: [-1.5, 4.5], y: [-.5, 3.7], uy: 34, xt: tk(1, 3), yt: tk(1, 3), c: [SG([-1, 1, 1, 3]), SG([1, 3, 4, 0])], d: [[1, 0, 1, 3], [0, 3, 1, 3], [0, 1, 3, 1], [3, 0, 3, 1]], p: [[1, 3, 0, ''], [1, 1, 1, '']] },
      function (PX, PY) {
        return Lb(PX, PY, 2.3, 2.6, 'y = f(x)') + (m === 1 ? ar(PX(-.1) - 7, PY(1.9) - 6, PX(.75) - 7, PY(2.75) - 6, RED, 2.2) + ar(PX(2) + 7, PY(2) - 5, PX(1.25) + 7, PY(2.75) - 5, RED, 2.2) : m === 2 ? ci(PX(1), PY(1), 8, 'none', RED, 2) : m === 3 ? ar(PX(2.1) + 6, PY(1.9) - 6, PX(2.8) + 6, PY(1.2) - 6, RED, 2.2) + ar(PX(3.85) + 5, PY(.15) - 7, PX(3.2) + 5, PY(.8) - 7, RED, 2.2) + ci(PX(3), PY(1), 4, RED) : '');
      });
  };
  /* 상수함수와 y = x */
  var C1CON = function (v) {
    return G({ x: [-1.3, 4.3], y: [-.6, 3.7], uy: 36, xt: [], yt: [], c: [PL(v ? [0, 1] : [2])], d: [[2.2, 0, 2.2, v ? 2.2 : 2]].concat(v ? [[0, 2.2, 2.2, 2.2]] : []), p: [[2.2, v ? 2.2 : 2, 1, '']] },
      function (PX, PY) {
        return mt(PX(2.2), PY(0) + 17, 'a', { z: 15 }) + (v ? mt(PX(0) - 7, PY(2.2) + 5, 'a', { z: 15, a: 'e' }) + Lb(PX, PY, 3.1, 2.75, 'y = x') + Ago(PX, PY, function (x) { return x; }, 1.1, 1.95, -7, -5) + Ago(PX, PY, function (x) { return x; }, 3.25, 2.45, -7, -5) : mt(PX(0) - 7, PY(2) - 7, 'c', { z: 15, a: 'e' }) + Lb(PX, PY, 3.3, 2, 'y = c', BLU, 's', 0, -8) + ar(PX(.9), PY(2) - 9, PX(1.95), PY(2) - 9, RED, 2.2) + ar(PX(3.2), PY(2) + 11, PX(2.45), PY(2) + 11, RED, 2.2));
      });
  };
  var C1POLY = G({ x: [-1.6, 3], y: [0, 6.5], uy: 22, xt: tk(2), yt: tk(1, 5), c: [PL([1, 0, 1])], d: [[2, 0, 2, 5], [0, 5, 2, 5]], p: [[2, 5, 1, '']] },
    function (PX, PY) { return Lb(PX, PY, -1.25, 3.5, 'y = x^2 + 1', BLU, 's') + ar(PX(1.2) - 9, PY(2.44) - 5, PX(1.75) - 9, PY(4.06) - 5, RED, 2) + ar(PX(2.42) + 9, PY(6.2), PX(2.14) + 9, PY(5.4), RED, 2); });

  // ── 발산과 x → ∞ ──
  var C1INV2 = function (s) { return function (x) { return Math.abs(x) < .02 ? NaN : s / (x * x); }; };
  var C1DV = function (v) {
    return ['stack', [G({ x: [-2.4, 2.4], y: v ? [-5, .6] : [-.6, 5], uy: 25, xt: tk(-2, -1, 1, 2), yt: v ? tk(-1) : tk(1), c: [FN(C1INV2(v ? -1 : 1))] }, function (PX, PY) { return Lb(PX, PY, v ? 1.05 : .95, v ? -3 : 3, v ? ['y = −', ['f', '1', 'x^2']] : ['y = ', ['f', '1', 'x^2']]); }),
      ['tbl', { cn: 'x', cols: ['±0.1', '±0.01', '±0.001'], to: '0', lw: 40, cw: 70, tw: 44, rows: [{ n: 'f(x)', v: v ? ['−100', '−10000', '−1000000'] : ['100', '10000', '1000000'], to: v ? '−∞' : '∞' }] }]]];
  };
  /* x = a 에서 위로 · 아래로 끝없이 가는 두 곡선 */
  var C1DVG = G({ x: [-1.4, 4.6], y: [-3.6, 3.6], uy: 20, xt: [], yt: [], c: [FN(function (x) { return Math.abs(x - 1.8) < .02 ? NaN : .5 / Math.pow(x - 1.8, 2); }), FN(function (x) { return Math.abs(x - 1.8) < .02 ? NaN : -.5 / Math.pow(x - 1.8, 2); }, { col: 1 })] },
    function (PX, PY) { return VL(PX, PY, 1.8, -3.6, 3.6, GRY) + mt(PX(1.8) + 6, PY(0) + 16, 'a', { z: 15, a: 's' }) + Lb(PX, PY, 2.55, 2.2, 'y = f(x)', BLU, 's') + Lb(PX, PY, 2.55, -2.6, 'y = g(x)', RED, 's'); });
  /* 1/x 의 양 끝 */
  var C1FAR = function (v) {
    var f = function (x) { return Math.abs(x) < .05 ? NaN : 1 / x; };
    return ['stack', [G({ x: [-5.6, 5.6], y: [-2.6, 2.6], uy: 25, xt: tk(-1, 1), yt: tk(-1, 1), c: [FN(f)] },
      function (PX, PY) { return Lb(PX, PY, 1.05, 1.75, ['y = ', ['f', '1', 'x']]) + (v ? Ago(PX, PY, f, -2.2, -4.9, 0, 12) : Ago(PX, PY, f, 2.2, 4.9, 0, -12)); }),
      ['tbl', { cn: 'x', cols: v ? ['−10', '−100', '−1000'] : ['10', '100', '1000'], to: v ? '−∞' : '∞', lw: 40, cw: 70, tw: 44, rows: [{ n: 'f(x)', v: v ? ['−0.1', '−0.01', '−0.001'] : ['0.1', '0.01', '0.001'], to: '0' }] }]]];
  };
  /* y = 1/x + 2: 양 끝에서 직선 y = 2 로 */
  var C1FARL = function (v) {
    var f = function (x) { return Math.abs(x) < .05 ? NaN : 1 / x + 2; };
    return G({ x: [-6, 6], y: [-.6, 4.7], uy: 26, xt: [], yt: [], c: [FN(f)] },
      function (PX, PY) { return HL(PX, PY, -6, 6, 2) + Lb(PX, PY, 1.05, 3.9, ['y = ', ['f', '1', 'x'], ' + 2']) + (v ? Ago(PX, PY, f, -2.4, -5.3, 0, 12) : Ago(PX, PY, f, 2.4, 5.3, 0, -12)) + Lb(PX, PY, v ? 3 : -5.6, 2, 'y = 2', AMB, 's', 0, v ? 16 : -7); });
  };
  /* 점근선 둘: v 0 가로 · 1 세로 · 2 둘 다(요약) */
  var C1ASY = function (v) {
    var f = function (x) { return Math.abs(x - 1) < .02 ? NaN : 1 / Math.pow(x - 1, 2) + 2; };
    return G({ x: [-1.9, 4.1], y: [-.55, 5.3], uy: 42, xt: [], yt: [], c: [FN(f)] },
      function (PX, PY) {
        return Lb(PX, PY, -1.85, 2, 'y = 2', v === 1 ? GRY : AMB, 's', 0, 17) + Lb(PX, PY, 1, 0, 'x = 1', v === 0 ? GRY : AMB, 'm', 4, 16) + HL(PX, PY, -1.9, 4.1, 2, v === 1 ? GRY : AMB) + VL(PX, PY, 1, 0, 5.3, v === 0 ? GRY : AMB) + Lb(PX, PY, 1.95, 4.5, ['y = ', ['f', '1', '(x − 1)^2'], ' + 2']) +
          (v !== 1 ? Ago(PX, PY, f, 2.4, 3.9, 0, -12) + Ago(PX, PY, f, -.4, -1.75, 0, -12) : '') + (v !== 0 ? ar(PX(.2) - 5, PY(3.4), PX(.42) - 7, PY(5.1), RED, 2.2) + ar(PX(1.8) + 5, PY(3.4), PX(1.58) + 7, PY(5.1), RED, 2.2) : '');
      });
  };
  /* 다항함수의 양 끝 */
  var C1END = function (v) {
    var sg = v > 1 ? -1 : 1, n = v % 2 ? 3 : 2, f = function (x) { return sg * Math.pow(x, n); }, e = n === 2 ? 2.05 : 1.6;
    return G({ x: [-2.6, 2.6], y: [-4.4, 4.4], uy: 17, xt: [], yt: [], c: [FN(f)] },
      function (PX, PY) {
        var up = sg > 0, one = function (s1) { var h = f(s1 * e) > 0 ? -1 : 1; return ar(PX(s1 * e * .74) - 9 * s1, PY(f(s1 * e * .74)) + 5 * h, PX(s1 * e * 1.0) - 9 * s1, PY(f(s1 * e)) + 5 * h, RED, 2.2); };
        return Lb(PX, PY, v === 2 || v === 3 ? .4 : .35, v === 2 ? 1.6 : v === 3 ? 3.2 : -2.6, 'y = ' + (up ? '' : '−') + 'x^' + n) + one(1) + one(-1);
      });
  };
  var C1EX1 = (function () { var f = function (x) { return Math.abs(x) < .05 ? NaN : 3 - 2 / (x * x); }; return G({ tall: 1, x: [-3.4, 3.4], y: [-1.4, 3.9], uy: 40, xt: [], yt: [], c: [FN(f)] }, function (PX, PY) { return Lb(PX, PY, -3.35, 3, 'y = 3', AMB, 's', 0, -7) + HL(PX, PY, -3.4, 3.4, 3) + Lb(PX, PY, 1.5, .8, ['y = 3 − ', ['f', '2', 'x^2']]) + Ago(PX, PY, f, 1.5, 3.1, 0, 14); }); })();
  var C1EX2 = (function () { var f = function (x) { return Math.abs(x - 2) < .02 ? NaN : -1 / Math.pow(x - 2, 2); }; return G({ x: [-1.4, 5.4], y: [-5, .9], uy: 24, xt: [], yt: [], c: [FN(f)] }, function (PX, PY) { return Lb(PX, PY, 2, 0, 'x = 2', AMB, 'm', 0, -7) + VL(PX, PY, 2, -5, 0) + Lb(PX, PY, 2.95, -2.8, ['y = −', ['f', '1', '(x − 2)^2']]) + ar(PX(1.35) - 6, PY(-2), PX(1.52) - 5, PY(-4.6), RED, 2.2) + ar(PX(2.65) + 6, PY(-2), PX(2.48) + 5, PY(-4.6), RED, 2.2); }); })();

  // ── 좌극한과 우극한 ──
  /* |x|/x */
  var C1ABS = function (v) {
    return G({ x: [-3.2, 3.2], y: [-1.9, 1.9], uy: 34, xt: [], yt: tk(-1, 1), c: [SG([-3.2, -1, 0, -1]), SG([0, 1, 3.2, 1])], p: [[0, 1, 0, ''], [0, -1, 0, '']] },
      function (PX, PY) { return Lb(PX, PY, -2.8, 1.25, ['y = ', ['f', '|x|', 'x']]) + (v ? ar(PX(-2.1), PY(-1) - 9, PX(-.3), PY(-1) - 9, RED, 2.2) : ar(PX(2.1), PY(1) - 9, PX(.3), PY(1) - 9, RED, 2.2)); });
  };
  /* 1/x 와 1/x² 의 0 근처 */
  var C1RCP = function (v) {
    var f = function (x) { return Math.abs(x) < .02 ? NaN : v ? 1 / (x * x) : 1 / x; };
    return G({ x: [-2.8, 2.8], y: v ? [-.6, 5.2] : [-4, 4], uy: v ? 24 : 18, xt: [], yt: [], c: [FN(f)] },
      function (PX, PY) { return Lb(PX, PY, 1.15, v ? 3 : 2, ['y = ', ['f', '1', v ? 'x^2' : 'x']]) + (v ? ar(PX(-.62) - 8, PY(2.4), PX(-.45) - 7, PY(4.8), RED, 2.2) + ar(PX(.62) + 8, PY(2.4), PX(.45) + 7, PY(4.8), RED, 2.2) : ar(PX(-.55) - 8, PY(-1.8), PX(-.27) - 8, PY(-3.8), RED, 2.2) + ar(PX(.55) + 8, PY(1.8), PX(.27) + 8, PY(3.8), RED, 2.2)); });
  };
  /* 닫힌구간 [−2, 4] 의 그래프에서 읽기. m 1 → x = 0 의 왼쪽, 2 → f(2), 3 → x = 2 의 오른쪽 */
  var C1TRI = function (m) {
    return G({ x: [-2.6, 4.6], y: [-1.5, 3.7], uy: 32, xt: tk(-2, 2, 4), yt: tk(-1, 1, 2, 3), c: [SG([-2, 1, 0, 3]), SG([0, 1, 2, -1]), SG([2, 1, 4, 3])], d: [[2, -1, 2, 2], [0, 2, 2, 2], [0, 1, 2, 1], [0, 3, 4, 3], [4, 0, 4, 3], [-2, 0, -2, 1]], p: [[-2, 1, 1, ''], [0, 3, 0, ''], [0, 1, 1, ''], [2, -1, 0, ''], [2, 2, 1, ''], [2, 1, 0, ''], [4, 3, 1, '']] },
      function (PX, PY) { return m === 1 ? ar(PX(-1.3) - 6, PY(1.7) - 7, PX(-.3) - 6, PY(2.7) - 7, RED, 2.2) : m === 2 ? ci(PX(2), PY(2), 8, 'none', RED, 2) : m === 3 ? ar(PX(3.2) + 6, PY(2.2) + 7, PX(2.3) + 6, PY(1.3) + 7, RED, 2.2) : ''; });
  };

  // ── 구간마다 식이 다른 함수 ──
  /* x < 1 에서 y = x + 1, x ≥ 1 에서 y = x² − 2 */
  var C1PC = function (v) {
    return G({ x: [-2.4, 3], y: [-1.7, 4], uy: 29, xt: tk(1), yt: tk(-1, 2), c: [PL([1, 1], { d: [-2.4, 1] }), PL([-2, 0, 1], { d: [1, 2.4] })], d: [[1, -1, 1, 2], [0, 2, 1, 2], [0, -1, 1, -1]], p: [[1, 2, 0, ''], [1, -1, 1, '']] },
      function (PX, PY) {
        return Lb(PX, PY, -.75, .75, 'y = x + 1', BLU, 'e') + Lb(PX, PY, 2.2, 2, 'y = x^2 − 2', BLU, 's', 2) +
          (v === 0 ? Ago(PX, PY, function (x) { return x + 1; }, -.1, .75, -7, -6) : v === 1 ? ar(PX(1.8) + 8, PY(1.24) + 4, PX(1.2) + 8, PY(-.56) + 3, RED, 2.2) : v === 2 ? ci(PX(1), PY(-1), 8, 'none', RED, 2) : '');
      });
  };
  /* 일반의 꼴: x < a 에서 y = g(x), x ≥ a 에서 y = h(x) */
  var C1GH = function () {
    var g = function (x) { return .5 * x + 2; }, h = function (x) { return .4 * (x - 1.8) * (x - 1.8) + .8; }, a = 1.8;
    return G({ x: [-1.8, 4.4], y: [-.6, 3.7], uy: 36, xt: [], yt: [], c: [FN(g, { d: [-1.8, a] }), FN(h, { d: [a, 4.3] })], d: [[a, 0, a, g(a)], [0, g(a), a, g(a)], [0, h(a), a, h(a)]], p: [[a, g(a), 0, ''], [a, h(a), 1, '']] },
      function (PX, PY) { return mt(PX(a), PY(0) + 17, 'a', { z: 15 }) + mt(PX(0) + 6, PY(g(a)) - 6, 'g(a)', { z: 13.5, a: 's' }) + mt(PX(0) - 6, PY(h(a)) + 5, 'h(a)', { z: 13.5, a: 'e' }) + Lb(PX, PY, -1.75, 2.4, 'y = g(x)', BLU, 's') + Lb(PX, PY, 3.15, 2, 'y = h(x)', BLU, 'e', 0, 0); });
  };
  /* x < 2 에서 y = x + a, x ≥ 2 에서 y = x² − 1. a 를 바꾸면 왼쪽 조각이 움직인다 */
  var C1MOVE = function (a) {
    var on = a === 1;
    return G({ x: [-1.6, 3.1], y: [-2.6, 7], uy: 17, xt: tk(2), yt: tk(3), c: [PL([a, 1], { d: [Math.max(-1.6, -2.6 - a), 2], col: 1 }), PL([-1, 0, 1], { d: [2, 2.8] })], d: [[2, 0, 2, Math.max(3, 2 + a)], [0, 3, 2, 3]], p: [[2, 3, 1, '']].concat(on ? [] : [[2, 2 + a, 0, '']]) },
      function (PX, PY) { return Lb(PX, PY, -.62, a - (a ? .25 : -.25), a ? 'y = x ' + (a < 0 ? '− ' + (-a) : '+ ' + a) : 'y = x', RED, 'e') + Lb(PX, PY, 2.3, 3.3, 'y = x^2 − 1', BLU, 's'); });
  };
  /* 이어 붙인 뒤: x < 2 에서 y = x² + 1, x ≥ 2 에서 y = 3x − 1 */
  var C1AEQ = G({ x: [-2, 3.6], y: [-.7, 9], uy: 16, xt: tk(2), yt: tk(5), c: [PL([1, 0, 1], { d: [-2, 2] }), PL([-1, 3], { d: [2, 3.3], col: 1 })], d: [[2, 0, 2, 5], [0, 5, 2, 5]], p: [[2, 5, 1, '']] },
    function (PX, PY) { return Lb(PX, PY, -1.45, 3.6, 'y = x^2 + 1', BLU, 's') + Lb(PX, PY, 2.55, 7.7, 'y = 3x − 1', RED, 'e', -4); });
  /* (x² − 1)/|x − 1| */
  var C1ABQ = function (v) {
    return G({ x: [-2.6, 3.4], y: [-3, 4.2], uy: 22, xt: tk(1), yt: tk(-2, 2), c: [PL([-1, -1], { d: [-2.6, 1] }), PL([1, 1], { d: [1, 3.2] })], d: [[1, -2, 1, 2], [0, 2, 1, 2], [0, -2, 1, -2]], p: [[1, 2, 0, ''], [1, -2, 0, '']] },
      function (PX, PY) { return Lb(PX, PY, -2.4, 2.9, ['y = ', ['f', 'x^2 − 1', '|x − 1|']]) + (v !== 2 ? Ago(PX, PY, function (x) { return -x - 1; }, -.2, .75, 8, -5) : '') + (v !== 1 ? Ago(PX, PY, function (x) { return x + 1; }, 2.2, 1.25, -7, -5) : ''); });
  };
  /* 합성함수: 안쪽 t = 2 − x 가 1 의 어느 쪽에서 오는지, 바깥 y = f(t) 를 어느 쪽에서 읽는지. v 0: x → 1+ (t → 1−), 1: x → 1− (t → 1+) */
  var C1COMP = function (v) {
    var gx = function (x) { return 2 - x; };
    return ['stack', [G({ x: [-1.4, 3.8], y: [-.5, 2.7], uy: 34, xn: 'x', yn: 't', xt: tk(1), yt: tk(1), c: [PL([2, -1], { d: [-.6, 2.4] })], d: [[1, 0, 1, 1], [0, 1, 1, 1]], p: [[1, 1, 1, '']] },
      function (PX, PY) { return Lb(PX, PY, -1.35, 1.6, 't = g(x)', BLU, 's') + (v ? Ago(PX, PY, gx, .1, .75, 7, -5) + ar(PX(0) - 9, PY(1.8), PX(0) - 9, PY(1.12), RED, 2) : Ago(PX, PY, gx, 1.95, 1.25, 7, -5) + ar(PX(0) - 9, PY(.12), PX(0) - 9, PY(.88), RED, 2)) + Lb(PX, PY, 1.7, 1.7, v ? ['x < 1', ['k', ' 이면 '], 't > 1'] : ['x > 1', ['k', ' 이면 '], 't < 1'], RED); }),
      G({ x: [-1.4, 3.8], y: [-.8, 3.6], uy: 30, xn: 't', yn: 'y', xt: tk(1), yt: tk(1, 3), c: [SG([-.8, -.8, 1, 1]), SG([1, 3, 3.5, .5])], d: [[1, 0, 1, 3], [0, 1, 1, 1], [0, 3, 1, 3]], p: [[1, 1, 0, ''], [1, 3, 0, ''], [1, 2, 1, '']] },
        function (PX, PY) { return Lb(PX, PY, 2.5, 1.9, 'y = f(t)', BLU, 's') + (v ? Ago(PX, PY, function (t) { return 4 - t; }, 2.1, 1.25, 6, -7) : Ago(PX, PY, function (t) { return t; }, .1, .8, -6, -7)); })]];
  };

  // ── 극한의 성질 ──
  /* f(x) = x + 1, g(x) = x² + 2 와 그 합 · 곱 */
  var C1SUM = function (v) {
    var h = v ? function (x) { return (x + 1) * (x * x + 2); } : function (x) { return x + 1 + x * x + 2; }, top = v ? 6 : 5;
    return G({ x: [-1.7, 2.5], y: [-.6, 7.2], uy: 21, xt: tk(1), yt: tk(2, 3, top), c: [PL([1, 1]), PL([2, 0, 1]), FN(h, { col: 1 })], d: [[1, 0, 1, top], [0, 2, 1, 2], [0, 3, 1, 3], [0, top, 1, top]], p: [[1, 2, 1, ''], [1, 3, 1, ''], [1, top, 1, '']] },
      function (PX, PY) { return Lb(PX, PY, 1.62, 2.35, 'y = f(x)', BLU, 's', 4, 8) + Lb(PX, PY, 1.62, 4.35, 'y = g(x)', BLU, 's', 4, 0) + Lb(PX, PY, -1.68, 6.1, v ? 'y = f(x)g(x)' : 'y = f(x) + g(x)', RED, 's'); });
  };
  /* 일반의 두 함수: x → a 일 때 f(x) → α, g(x) → β */
  var C1AB = function () {
    var f = function (x) { return .5 * x + .5; }, g = function (x) { return .25 * x * x + 1.9; }, a = 1.8;
    return G({ x: [-1.1, 4.1], y: [-.6, 4.2], uy: 34, xt: [], yt: [], c: [FN(f), FN(g, { d: [-1.1, 3] })], d: [[a, 0, a, g(a)], [0, f(a), a, f(a)], [0, g(a), a, g(a)]], p: [[a, f(a), 1, ''], [a, g(a), 1, '']] },
      function (PX, PY) { return mt(PX(a), PY(0) + 17, 'a', { z: 15 }) + mt(PX(0) - 7, PY(f(a)) + 5, 'α', { z: 15, a: 'e' }) + mt(PX(0) - 7, PY(g(a)) + 1, 'β', { z: 15, a: 'e' }) + Lb(PX, PY, 2.9, 1.95, 'y = f(x)', BLU, 's', 4, 12) + Lb(PX, PY, 2.95, 3.6, 'y = g(x)', BLU, 's', 6, 0); });
  };
  /* y = 2x² − 5x + 1 과 x → 3, y = 2x² + 3x − 1 과 x → −2 */
  var C1P3 = G({ x: [-.9, 3.9], y: [-2.6, 5.2], uy: 21, xt: tk(3), yt: tk(4), c: [PL([1, -5, 2])], d: [[3, 0, 3, 4], [0, 4, 3, 4]], p: [[3, 4, 1, '']] }, function (PX, PY) { var f = function (x) { return 2 * x * x - 5 * x + 1; }; return Lb(PX, PY, 2.05, 2.6, 'y = 2x^2 − 5x + 1', BLU, 'e') + Ago(PX, PY, f, 2.45, 2.85, -8, -2) + ar(PX(3.15) + 10, PY(5.1), PX(3.02) + 9, PY(4.25), RED, 2); });
  var C1P4 = G({ x: [-3.2, 1.6], y: [-2.8, 4.4], uy: 22, xt: tk(-2), yt: tk(1), c: [PL([-1, 3, 2])], d: [[-2, 0, -2, 1], [-2, 1, 0, 1]], p: [[-2, 1, 1, '']] }, function (PX, PY) { var f = function (x) { return 2 * x * x + 3 * x - 1; }; return Lb(PX, PY, 0, 3.3, 'y = 2x^2 + 3x − 1', BLU, 'e', -7) + ar(PX(-2.42) - 8, PY(3.6), PX(-2.1) - 8, PY(1.5), RED, 2) + Ago(PX, PY, f, -1.55, -1.88, 9, -2); });
  /* 조건에 맞는 함수의 보기: f(x) → 2, 2f(x) − g(x) → 1, g(x) → 3 */
  var C1PR = function (m) {
    return G({ x: [-1.4, 3], y: [-.8, 4.4], uy: 32, xt: tk(1), yt: tk(1, 2).concat(m ? tk(3) : []), c: [PL([1, 1]), PL([-2, 3])].concat(m ? [PL([4, -1], { col: 1 })] : []), d: [[1, 0, 1, m ? 3 : 2], [0, 2, 1, 2], [0, 1, 1, 1]].concat(m ? [[0, 3, 1, 3]] : []), p: [[1, 2, 1, ''], [1, 1, 1, '']].concat(m ? [[1, 3, 1, '']] : []) },
      function (PX, PY) { return Lb(PX, PY, -1.36, 1.05, 'y = f(x)', BLU, 's') + Lb(PX, PY, 1.42, .75, 'y = 2f(x) − g(x)', BLU, 's', -4, 4) + (m ? Lb(PX, PY, 2.22, 2.05, 'y = g(x)', RED, 's', 2, 0) : ''); });
  };
  /* (x + 3)/(x² + 1) */
  var C1QU = (function () { var f = function (x) { return (x + 3) / (x * x + 1); }; return G({ x: [-4.4, 4.4], y: [-.6, 3.9], uy: 32, xt: tk(1), yt: tk(2), c: [FN(f)], d: [[1, 0, 1, 2], [0, 2, 1, 2]], p: [[1, 2, 1, '']] }, function (PX, PY) { return Lb(PX, PY, 1.7, 2.9, ['y = ', ['f', 'x + 3', 'x^2 + 1']]) + Ago(PX, PY, f, 2.2, 1.25, 8, -6) + Ago(PX, PY, f, .42, .85, 8, -8); }); })();
  /* f(x) = 1/x + x, g(x) = 1/x 와 그 차 */
  var C1BADP = function (v) {
    var g = function (x) { return Math.abs(x) < .04 ? NaN : 1 / x; }, f = function (x) { return Math.abs(x) < .04 ? NaN : 1 / x + x; };
    return G({ x: [-3.2, 3.2], y: [-4, 4], uy: 18, xt: [], yt: [], c: v ? [PL([0, 1], { col: 1 })] : [FN(f), FN(g, { thin: 1 })], p: v ? [[0, 0, 0, '']] : [] },
      function (PX, PY) { return v ? Lb(PX, PY, -.25, 2.4, 'y = f(x) − g(x)', RED, 'e') : Lb(PX, PY, 1.05, 3, 'y = f(x)', BLU, 's') + Lb(PX, PY, 1.6, -.95, 'y = g(x)', BLU, 's'); });
  };

  // ── 0/0 꼴 ──
  /* 같은 0/0 인데 결과가 다른 셋: x/x · x²/x · x/x² */
  var C1ZR = function (v) {
    return G({ x: [-3.2, 3.2], y: [-2.7, 2.7], uy: 26, xt: [], yt: v ? [] : tk(1), c: [v === 0 ? PL([1]) : v === 1 ? PL([0, 1]) : FN(function (x) { return Math.abs(x) < .03 ? NaN : 1 / x; })], p: v === 2 ? [] : [[0, v ? 0 : 1, 0, '']] },
      function (PX, PY) { return Lb(PX, PY, 1.35, v === 0 ? 1.75 : v === 1 ? .55 : 1.7, ['y = ', ['f', v === 1 ? 'x^2' : 'x', v === 2 ? 'x^2' : 'x']]); });
  };
  /* (x² + x − 6)/(x − 2) */
  var C1Z1 = G({ x: [-2.6, 4.6], y: [-.7, 7.3], uy: 21, xt: tk(2), yt: tk(3, 5), c: [PL([3, 1])], d: [[2, 0, 2, 5], [0, 5, 2, 5]], p: [[2, 5, 0, '']] }, function (PX, PY) { var f = function (x) { return x + 3; }; return Lb(PX, PY, 2.25, 2.4, ['y = ', ['f', 'x^2 + x − 6', 'x − 2']]) + Ago(PX, PY, f, .55, 1.65, -7, -6) + Ago(PX, PY, f, 3.6, 2.35, 7, 6); });
  /* (x³ − 1)/(x² − 1) */
  var C1Z2 = (function () { var f = function (x) { return (x * x + x + 1) / (x + 1); }; return G({ x: [-.78, 3.9], y: [-.6, 4.2], uy: 34, xt: tk(1), yt: tk([1.5, '3/2']), c: [FN(f)], d: [[1, 0, 1, 1.5], [0, 1.5, 1, 1.5]], p: [[1, 1.5, 0, '']] }, function (PX, PY) { return Lb(PX, PY, 1.95, 1.05, ['y = ', ['f', 'x^3 − 1', 'x^2 − 1']]) + Ago(PX, PY, f, 2.05, 1.25, -5, -9) + Ago(PX, PY, f, .32, .85, 2, -9); }); })();
  /* (√(x + 2) − 2)/(x − 2) */
  var C1Z3 = (function () { var f = function (x) { return x < -2 ? NaN : 1 / (Math.sqrt(x + 2) + 2); }; return G({ x: [-2.7, 7.3], y: [-.16, .76], uy: 90, xt: tk(-2, 2), yt: [], c: [FN(f, { d: [-2, 7.3] })], d: [[2, 0, 2, .25], [-2, 0, -2, .5]], p: [[2, .25, 0, ''], [-2, .5, 1, '']] }, function (PX, PY) { return frs(PX(2) + 10, PY(.125) - 1, '1', '4', { z: 9.5 }) + frs(PX(-2) - 11, PY(.25), '1', '2', { z: 12 }) + Lb(PX, PY, 2.6, .58, ['y = ', ['f', [['r', 'x + 2'], ' − 2'], 'x − 2']]) + Ago(PX, PY, f, .6, 1.7, 0, -8) + Ago(PX, PY, f, 3.6, 2.35, 0, -8); }); })();
  /* (x − 3)/(√(x + 1) − 2) */
  var C1Z4 = (function () { var f = function (x) { return x < -1 ? NaN : Math.sqrt(x + 1) + 2; }; return G({ x: [-1.7, 7.8], y: [-.6, 5.4], uy: 28, xt: tk(-1, 3), yt: tk(4), c: [FN(f, { d: [-1, 7.8] })], d: [[3, 0, 3, 4], [0, 4, 3, 4], [-1, 0, -1, 2]], p: [[3, 4, 0, ''], [-1, 2, 1, '']] }, function (PX, PY) { return Lb(PX, PY, 3.5, 2, ['y = ', ['f', 'x − 3', [['r', 'x + 1'], ' − 2']]]) + Ago(PX, PY, f, 1.3, 2.6, -4, -8) + Ago(PX, PY, f, 5, 3.4, 2, -8); }); })();
  /* (√(x + 1) − 1)/x */
  var C1Z5 = (function () { var f = function (x) { return x < -1 ? NaN : 1 / (Math.sqrt(x + 1) + 1); }; return G({ x: [-1.7, 6], y: [-.2, 1.3], uy: 90, xt: tk(-1), yt: [], c: [FN(f, { d: [-1, 6] })], d: [[-1, 0, -1, 1]], p: [[0, .5, 0, ''], [-1, 1, 1, '']] }, function (PX, PY) { return Lb(PX, PY, 1.6, .85, ['y = ', ['f', [['r', 'x + 1'], ' − 1'], 'x']]) + frs(PX(0) - 11, PY(.25), '1', '2', { z: 12 }) + Ago(PX, PY, f, 1.7, .4, 2, -8) + ar(PX(-.72) + 8, PY(f(-.72)) - 6, PX(-.2) + 5, PY(f(-.2)) - 7, RED, 2.2); }); })();

  // ── ∞/∞ 꼴 ──
  var C1PWG = G({ x: [-.35, 3.35], y: [-.8, 8.6], uy: 18, xt: tk(1, 2), yt: tk(1, 2, 4, 8), c: [PL([0, 1], { d: [0, 3.35] }), PL([0, 0, 1], { d: [0, 3.35] }), PL([0, 0, 0, 1], { d: [0, 3.35], col: 1 })], d: [[2, 0, 2, 8], [0, 8, 2, 8], [0, 4, 2, 4], [0, 2, 2, 2]], p: [[2, 2, 1, ''], [2, 4, 1, ''], [2, 8, 1, '']] },
    function (PX, PY) { return Lb(PX, PY, 1.9, 6.6, 'y = x^3', RED, 'e', -3) + Lb(PX, PY, 2.42, 4.5, 'y = x^2') + Lb(PX, PY, 2.62, 1.5, 'y = x'); });
  /* 큰 x 에서의 모습: v 0 → (2x² + 3x)/(x² + 1), 1 → (3x + 1)/(x² + 1), 2 → (x² + 1)/(3x + 1) */
  var C1DGF = [function (x) { return (2 * x * x + 3 * x) / (x * x + 1); }, function (x) { return (3 * x + 1) / (x * x + 1); }, function (x) { return (x * x + 1) / (3 * x + 1); }];
  var C1DG = function (v) {
    var f = C1DGF[v];
    return G({ x: [-.3, 15], y: v === 2 ? [-.7, 5.2] : [-.6, 3.4], uy: v === 2 ? 25 : 34, xt: tk(5, 10), yt: v ? [] : tk(2), c: [FN(f, v === 2 ? { d: [0, 15] } : null)] },
      function (PX, PY) { return (v === 0 ? HL(PX, PY, 0, 15, 2) : '') + Lb(PX, PY, v === 2 ? 1.2 : v ? 3 : 4.6, v === 0 ? .85 : v === 1 ? 2.2 : 3.6, ['y = ', ['f', ['2x^2 + 3x', '3x + 1', 'x^2 + 1'][v], v === 2 ? '3x + 1' : 'x^2 + 1']]) + Ago(PX, PY, f, v === 2 ? 9.5 : 8, 13.8, v === 2 ? -4 : 0, v === 2 ? -10 : -10); });
  };
  /* 0 으로 가는 두 항 */
  var C1SMG = G({ x: [-.5, 8.4], y: [-.5, 4.6], uy: 32, xt: tk(1), yt: tk(1, 3), c: [FN(function (x) { return x < .3 ? NaN : 3 / x; }, { d: [.3, 8.4] }), FN(function (x) { return x < .2 ? NaN : 1 / (x * x); }, { d: [.2, 8.4], col: 1 })], d: [[1, 0, 1, 3], [0, 3, 1, 3], [0, 1, 1, 1]], p: [[1, 3, 1, ''], [1, 1, 1, '']] },
    function (PX, PY) { return Lb(PX, PY, 1.3, 3.5, ['y = ', ['f', '3', 'x']]) + ln(PX(3.55), PY(1.85), PX(1.42), PY(.62), RED, 1) + Lb(PX, PY, 3.6, 2, ['y = ', ['f', '1', 'x^2']], RED) + ar(PX(5), PY(.6) - 12, PX(8), PY(.375) - 12, RED, 2.2); });
  /* (−x² + 2x + 5)/(4x² − 2x + 2) */
  var C1W1 = (function () { var f = function (x) { return (-x * x + 2 * x + 5) / (4 * x * x - 2 * x + 2); }; return G({ tall: 1, x: [-.6, 13], y: [-.5, .62], uy: 190, xt: tk(5, 10), yt: [], c: [FN(f, { d: [1.62, 13] })] }, function (PX, PY) { return HL(PX, PY, 0, 13, -.25) + Lb(PX, PY, 5, .4, ['y = ', ['f', '−x^2 + 2x + 5', '4x^2 − 2x + 2']]) + Lb(PX, PY, 1.2, -.25, ['y = −', ['f', '1', '4']], AMB, 's', 0, 26) + Ago(PX, PY, f, 6.4, 11.6, 0, -13); }); })();
  /* √(4x² + 1)/(x + 1) */
  var C1W2 = (function () { var f = function (x) { return x < -.9 ? NaN : Math.sqrt(4 * x * x + 1) / (x + 1); }; return G({ x: [-.7, 15], y: [-.5, 2.9], uy: 46, xt: tk(5, 10), yt: tk(2), c: [FN(f, { d: [0, 15] })] }, function (PX, PY) { return HL(PX, PY, 0, 15, 2) + Lb(PX, PY, 4.2, .72, ['y = ', ['f', [['r', '4x^2 + 1']], 'x + 1']]) + Ago(PX, PY, f, 7.5, 13.6, 0, 11); }); })();
  /* √(x² + 1)/x: 양 끝에서 1 과 −1 */
  var C1W3 = function (v) { var f = function (x) { return Math.abs(x) < .1 ? NaN : Math.sqrt(x * x + 1) / x; }; return G({ x: [-6, 6], y: [-3.2, 3.2], uy: 25, xt: [], yt: [], c: [FN(f)] }, function (PX, PY) { return HL(PX, PY, 0, 6, 1) + HL(PX, PY, -6, 0, -1) + Lb(PX, PY, 6, 1, 'y = 1', AMB, 'e', 0, -8) + Lb(PX, PY, -6, -1, 'y = −1', AMB, 's', 0, -8) + Lb(PX, PY, 1.1, 2.35, ['y = ', ['f', [['r', 'x^2 + 1']], 'x']]) + (v ? Ago(PX, PY, f, -1.8, -5.2, 0, 14) : Ago(PX, PY, f, 1.8, 5.2, 0, 21)); }); };
  /* y = √(x²) 은 y = |x| */
  var C1W4 = G({ x: [-3.5, 3.5], y: [-2.6, 3.4], uy: 27, xt: tk(-2, 2), yt: tk(-2, 2), c: [SG([-3.4, 3.4, 0, 0, 3.4, 3.4]), PL([0, 1], { d: [-2.6, 0], col: 1, dash: 1 })], d: [[-2, 2, -2, -2], [-2, 2, 0, 2], [-2, -2, 0, -2]], p: [[-2, 2, 1, ''], [-2, -2, 0, '']] },
    function (PX, PY) { return Lb(PX, PY, 1.15, .55, ['y = ', ['r', 'x^2']]) + Lb(PX, PY, -1.5, -2.48, 'y = x', RED, 's'); });

  // ── ∞ − ∞, ∞ × 0 꼴 ──
  var C1DF = [function (x) { return x < 0 ? NaN : Math.sqrt(x * x + 2 * x) - x; }, function () { return 3; }, function (x) { return x * x - x; }];
  var C1D = function (v) {
    var f = C1DF[v];
    return G(v === 0 ? { tall: 1, x: [-.5, 8.6], y: [-.2, 1.26], uy: 140, xt: tk(5), yt: tk(1), c: [FN(f, { d: [0, 8.6] })] } : v === 1 ? { x: [-.7, 13], y: [-.6, 4.4], uy: 30, xt: tk(5, 10), yt: tk(3), c: [PL([3])] } : { x: [-1.4, 4.4], y: [-1, 9.4], uy: 15, xt: tk(1), yt: [], c: [FN(f)] },
      function (PX, PY) { return (v === 0 ? HL(PX, PY, 0, 8.6, 1) : '') + (v === 0 ? Lb(PX, PY, 3.2, .45, ['y = ', ['r', 'x^2 + 2x'], ' − x']) : v === 1 ? Lb(PX, PY, 4.2, 1.9, 'y = (x + 3) − x') : Lb(PX, PY, .2, 5.6, 'y = x^2 − x', BLU, 's')) + (v === 2 ? Ago(PX, PY, f, 2.3, 3.4, 10, 0) : v === 0 ? Ago(PX, PY, f, 4.4, 7.9, 0, 13) : Ago(PX, PY, f, 7, 12, 0, -11)); });
  };
  var C1D3 = G({ x: [-1.6, 6.2], y: [-3.4, 12], uy: 11, xt: tk(3), yt: [], c: [PL([0, -3, 1]), PL([0, 0, 1], { col: 1, thin: 1 })] }, function (PX, PY) { var f = function (x) { return x * x - 3 * x; }; return Lb(PX, PY, 4.05, 1.4, 'y = x^2 − 3x', BLU, 's', 6) + Lb(PX, PY, 2.75, 9.6, 'y = x^2', RED, 'e') + Ago(PX, PY, f, 3.7, 4.75, 9, 2); });
  /* (1/x){1/(x + 1) − 1} */
  var C1D4 = (function () { var f = function (x) { return x < -.9 ? NaN : -1 / (x + 1); }; return G({ x: [-.92, 4.6], y: [-4.4, .8], uy: 32, xt: [], yt: [], c: [FN(f)], p: [[0, -1, 0, '']] }, function (PX, PY) { return mt(PX(0) - 8, PY(-1) + 1, '−1', { z: 14, a: 'e' }) + Lb(PX, PY, 1.1, -2.2, ['y = ', ['f', '1', 'x'], '(', ['f', '1', 'x + 1'], ' − 1)']) + Ago(PX, PY, f, 1.6, .3, 3, 11) + ar(PX(-.52) + 9, PY(f(-.52)) + 8, PX(-.17) + 8, PY(f(-.17)) + 10, RED, 2.2); }); })();
  /* 네 가지 꼴을 한 장에: 0/0 · ∞/∞ · ∞ − ∞ · ∞ × 0 */
  var C1F4 = function (v) { return [C1HOLE({ arr: 1, ef: 1 }), C1DG(0), C1D(0), C1D4][v]; };

  // ── 극한값과 미정계수 ──
  /* 분자만 다른 두 함수. v 0: (x² + x)/(x − 1), 1: (x² + x − 2)/(x − 1) */
  var C1AB1 = function (v) {
    var f = function (x) { return Math.abs(x - 1) < .02 ? NaN : (x * x + x) / (x - 1); };
    return G({ x: [-3, 5], y: [-5, 10.4], uy: 11, xt: tk(1), yt: v ? tk(3) : [], c: [v ? PL([2, 1]) : FN(f)], d: v ? [[1, 0, 1, 3], [0, 3, 1, 3]] : [], p: v ? [[1, 3, 0, '']] : [] },
      function (PX, PY) { return (v ? Ago(PX, PY, function (x) { return x + 2; }, -2, -.55, -3, -9) + Ago(PX, PY, function (x) { return x + 2; }, 2.6, 1.4, 5, 8) : VL(PX, PY, 1, -5, 10.4) + ar(PX(1.5) + 7, PY(8.3), PX(1.28) + 6, PY(10.2), RED, 2.2) + ar(PX(.45) - 6, PY(-1.8), PX(.7) - 6, PY(-4.6), RED, 2.2)) + (v ? Lb(PX, PY, 1.9, 1.1, ['y = ', ['f', 'x^2 + x − 2', 'x − 1']]) : Lb(PX, PY, 2.3, 2.6, ['y = ', ['f', 'x^2 + x', 'x − 1']])); });
  };
  /* 분자와 분모의 그래프가 x = a 에서 함께 x축을 지난다 */
  var C1FG = G({ x: [-1.3, 4.3], y: [-2, 3.4], uy: 30, xt: [], yt: [], c: [FN(function (x) { return .42 * (x - 1.9) * (x + 1.2); }), FN(function (x) { return -.75 * (x - 1.9); }, { col: 1 })], p: [[1.9, 0, 1, '']] },
    function (PX, PY) { return mt(PX(1.9), PY(0) + 19, 'a', { z: 15 }) + Lb(PX, PY, 3.05, 2.05, 'y = f(x)', BLU, 'e', -15) + Lb(PX, PY, .75, 1.35, 'y = g(x)', RED, 's'); });
  /* (x − 1)/(x² + x − 2) */
  var C1C3 = (function () { var f = function (x) { return x < -1.9 ? NaN : 1 / (x + 2); }; return G({ x: [-1.75, 5], y: [-.45, 3.3], uy: 42, xt: tk(1), yt: tk([1 / 3, '1/3']), c: [FN(f)], d: [[1, 0, 1, 1 / 3], [0, 1 / 3, 1, 1 / 3]], p: [[1, 1 / 3, 0, '']] }, function (PX, PY) { return Lb(PX, PY, .9, 1.7, ['y = ', ['f', 'x − 1', 'x^2 + x − 2']]) + Ago(PX, PY, f, 2.9, 1.3, 0, -9); }); })();
  /* (x − 1)/(x + 1): 극한값이 0 인 경우 */
  var C1AL = (function () { var f = function (x) { return x < -.95 ? NaN : (x - 1) / (x + 1); }; return G({ x: [-.9, 5.4], y: [-3.6, 1.5], uy: 33, xt: [], yt: [], c: [FN(f)], p: [[1, 0, 1, '']] }, function (PX, PY) { return mt(PX(1) + 7, PY(0) + 17, '1', { z: 14 }) + Lb(PX, PY, 1.5, -1.7, ['y = ', ['f', 'x − 1', 'x + 1']]) + Ago(PX, PY, f, 2.5, 1.35, -3, -9) + ar(PX(.34) + 10, PY(f(.34)) + 6, PX(.8) + 8, PY(f(.8)) + 6, RED, 2.2); }); })();

  // ── 다항함수의 결정 ──
  /* f(x)/x²: f 가 일차식 · 이차식 · 삼차식 */
  var C1PDF = [function (x) { return (3 * x + 1) / (x * x); }, function (x) { return 2 + 3 / x; }, function (x) { return x; }];
  var C1PD = function (v) {
    var f = C1PDF[v];
    return G({ x: [-.5, 12], y: [-.6, 5.6], uy: 25, xt: tk(5, 10), yt: v === 1 ? tk(2) : [], c: [v === 2 ? PL([0, 1], { d: [0, 5.6] }) : FN(function (x) { return x < .3 ? NaN : f(x); }, { d: [.3, 12] })], p: v === 2 ? [[0, 0, 0, '']] : [] },
      function (PX, PY) { return (v === 1 ? HL(PX, PY, 0, 12, 2) : '') + Lb(PX, PY, v === 2 ? 5.6 : 3.2, v === 2 ? 2.6 : 4.4, ['y = ', ['f', ['3x + 1', '2x^2 + 3x', 'x^3'][v], 'x^2']]) + (v === 2 ? Ago(PX, PY, f, 2.2, 4.6, -8, -5) : Ago(PX, PY, f, 6, 11, 0, -11)); });
  };
  /* f(x) = 2(x − 1)(x + 2) 와 f(x)/(x − 1) */
  var C1PN = function (v) {
    return G({ x: [-3.4, 3], y: [-5.4, 9.4], uy: 11.5, xt: v ? tk(1) : tk(-2, 1), yt: v ? tk(6) : [], c: [v ? PL([4, 2]) : PL([-4, 2, 2])], d: v ? [[1, 0, 1, 6], [0, 6, 1, 6]] : [], p: v ? [[1, 6, 0, '']] : [[1, 0, 1, ''], [-2, 0, 1, '']] },
      function (PX, PY) { return v ? Lb(PX, PY, -3.35, 7.5, ['y = ', ['f', '2(x − 1)(x + 2)', 'x − 1']]) + Ago(PX, PY, function (x) { return 2 * x + 4; }, -.1, .75, -8, -5) + Ago(PX, PY, function (x) { return 2 * x + 4; }, 2.1, 1.25, 8, 5) : Lb(PX, PY, .45, -4.6, 'y = 2(x − 1)(x + 2)', BLU, 's', 0, 4) + ci(PX(1), PY(0), 6.8, 'none', RED, 1.8); });
  };
  var C1PQ = G({ x: [-3.4, 3], y: [-5.4, 9.4], uy: 11.5, xt: tk(-2, 1, 2), yt: tk(8), c: [PL([-4, 2, 2])], d: [[2, 0, 2, 8], [0, 8, 2, 8]], p: [[1, 0, 1, ''], [-2, 0, 1, ''], [2, 8, 1, '']] }, function (PX, PY) { return Lb(PX, PY, .45, -4.6, 'y = 2(x − 1)(x + 2)', BLU, 's', 0, 4); });
  var C1P5 = G({ x: [-1.7, 2.3], y: [-4.4, 7.4], uy: 14, xt: tk(1), yt: tk(4), c: [PL([0, 2, 1, 1])], d: [[1, 0, 1, 4], [0, 4, 1, 4]], p: [[1, 4, 1, ''], [0, 0, 1, '']] }, function (PX, PY) { return Lb(PX, PY, .35, -2.4, 'y = x^3 + x^2 + 2x', BLU, 's'); });
  var C1PT = G({ x: [-6.2, 3.2], y: [-9.8, 12.6], uy: 7.6, xt: tk(-5, -2, 1), yt: [], c: [PL([-4, 2, 2], { d: [-3.08, 2.08] }), PL([-5, 4, 1], { col: 1, d: [-6.2, 2.2] })], p: [[1, 0, 1, ''], [-2, 0, 1, ''], [-5, 0, 1, '']] }, function (PX, PY) { return Lb(PX, PY, -3.08, 8.8, 'y = 2(x − 1)(x + 2)', BLU, 'm', 0, -7) + Lb(PX, PY, .24, -7.6, 'y = (x − 1)(x + 5)', RED); });

  // ── 대소 관계 ──
  var C1BND = function (PX, PY, lo, hi, a, b, c) { var s = '', i, n = 48, x; for (i = 0; i <= n; i++) { x = a + (b - a) * i / n; s += (i ? 'L' : 'M') + r1(PX(x)) + ' ' + r1(PY(hi(x))); } for (i = n; i >= 0; i--) { x = a + (b - a) * i / n; s += 'L' + r1(PX(x)) + ' ' + r1(PY(lo(x))); } return pa(s + 'Z', c || K.fAMB, 'none', 0); };
  /* 2x − 1 ≤ h(x) ≤ x² */
  var C1S1 = (function () { var lo = function (x) { return 2 * x - 1; }, hi = function (x) { return x * x; }, h = function (x) { return lo(x) + (x - 1) * (x - 1) * (.5 + .36 * Math.cos(6 * (x - 1))); }; return G({ x: [-.95, 2.6], y: [-1.5, 4.3], uy: 30, xt: tk(1), yt: tk(1), c: [PL([-1, 2]), PL([0, 0, 1]), FN(h, { col: 1, d: [-.3, 2.05] })], d: [[1, 0, 1, 1], [0, 1, 1, 1]], p: [[1, 1, 1, '']] }, function (PX, PY) { return C1BND(PX, PY, lo, hi, -.25, 2.07) + Lb(PX, PY, 1.72, 3.55, 'y = x^2', BLU, 'e') + Lb(PX, PY, 1.95, 2.1, 'y = 2x − 1', BLU, 's', 0, 2) + Lb(PX, PY, -.34, -1, 'y = h(x)', RED, 'e'); }); })();
  /* (2x² − 1)/(x² + 1) ≤ f(x)/(x² + 1) ≤ (2x² + 3)/(x² + 1) */
  var C1S2 = (function () { var lo = function (x) { return (2 * x * x - 1) / (x * x + 1); }, hi = function (x) { return (2 * x * x + 3) / (x * x + 1); }, h = function (x) { return 2 + (-1 + 1.7 * Math.cos(2.2 * x)) / (x * x + 1); }; return G({ x: [-.5, 7.6], y: [-1.3, 3.5], uy: 36, xt: [], yt: tk(2), c: [FN(lo, { d: [0, 7.6] }), FN(hi, { d: [0, 7.6] }), FN(h, { col: 1, d: [0, 7.6] })] }, function (PX, PY) { return C1BND(PX, PY, lo, hi, 0, 7.6) + HL(PX, PY, 0, 7.6, 2, GRY) + Lb(PX, PY, 1.35, 3, ['y = ', ['f', '2x^2 + 3', 'x^2 + 1']]) + Lb(PX, PY, 1.7, .72, ['y = ', ['f', '2x^2 − 1', 'x^2 + 1']]) + ln(PX(4.9), PY(.62), PX(2.95), PY(h(2.95)) + 3, RED, 1) + Lb(PX, PY, 5, .3, ['y = ', ['f', 'f(x)', 'x^2 + 1']], RED); }); })();
  /* −x² 과 x²: 부등호가 있어도 극한값은 같다 */
  var C1S3 = G({ x: [-2.3, 2.3], y: [-3.4, 3.4], uy: 24, xt: [], yt: [], c: [PL([0, 0, 1]), PL([0, 0, -1], { col: 1 })], p: [[0, 0, 1, '']] }, function (PX, PY) { return Lb(PX, PY, 1.72, 2.1, 'y = g(x)', BLU, 's', 0, 0) + Lb(PX, PY, 1.72, -2.1, 'y = f(x)', RED, 's', 0, 8); });
  /* f(x) ≤ g(x) 이면 α ≤ β */
  var C1S4 = G({ x: [-1.1, 4.3], y: [-.6, 4], uy: 36, xt: [], yt: [], c: [FN(function (x) { return .35 * (x - 1.9) + 1.2; }), FN(function (x) { return .22 * (x - 1.9) * (x - 1.9) + .3 * (x - 1.9) + 2.6; })], d: [[1.9, 0, 1.9, 2.6], [0, 1.2, 1.9, 1.2], [0, 2.6, 1.9, 2.6]], p: [[1.9, 1.2, 0, ''], [1.9, 2.6, 0, '']] },
    function (PX, PY) { return mt(PX(1.9), PY(0) + 17, 'a', { z: 15 }) + mt(PX(0) - 7, PY(1.2) + 5, 'α', { z: 15, a: 'e' }) + mt(PX(0) - 7, PY(2.6) + 5, 'β', { z: 15, a: 'e' }) + Lb(PX, PY, 2.75, 1.05, 'y = f(x)', BLU, 's', 0, 0) + Lb(PX, PY, 2.45, 3.62, 'y = g(x)', BLU, 'e', 0, 0); });
  /* 곡선 y = x² 위의 점 P(t, t²) 와 수선의 발 H */
  var C1OP = function (t, o) {
    o = o || {};
    return G({ x: [-.5, 2.2], y: [-.34, 2.7], uy: 56, xt: [], yt: [], c: [PL([0, 0, 1])], p: [[t, t * t, 1, '']] },
      function (PX, PY) { return pa('M' + r1(PX(0)) + ' ' + r1(PY(0)) + 'L' + r1(PX(t)) + ' ' + r1(PY(0)) + 'L' + r1(PX(t)) + ' ' + r1(PY(t * t)) + 'Z', K.fAMB, 'none', 0) + ln(PX(0), PY(0), PX(t), PY(t * t), RED, 2.4) + ln(PX(0), PY(0), PX(t), PY(0), GRN, 2.8) + ln(PX(t), PY(0), PX(t), PY(t * t), GRY, 1.4) + ci(PX(t), PY(t * t), 3.6, BLU) + (o.s ? mt(PX(t) - 10, PY(t * t) - 6, 'P', { z: 14, up: 1 }) : mt(PX(t) + 9, PY(t * t) + 8, 'P(t, t^2)', { z: 14, a: 's', up: 1 })) + mt(PX(t), PY(0) + 16, 'H', { z: 14, up: 1 }) + Lb(PX, PY, 1.72, 2.62, 'y = x^2', BLU, 's', -2, 2); });
  };

  // ════════ 함수의 극한 (C1) · 글 ════════
  /* 좌극한과 우극한의 일반의 그림 */
  var C1LRG = function () {
    var f = function (x) { return .5 * x + .7; }, g = function (x) { return -.35 * (x - 1.9) + 2.8; }, a = 1.9;
    return G({ x: [-1, 4.4], y: [-.6, 3.8], uy: 32, xt: [], yt: [], c: [FN(f, { d: [-1, a] }), FN(g, { d: [a, 4.4] })], d: [[a, 0, a, 2.8], [0, f(a), a, f(a)], [0, 2.8, a, 2.8]], p: [[a, f(a), 0, ''], [a, 2.8, 0, '']] },
      function (PX, PY) { return mt(PX(a), PY(0) + 17, 'a', { z: 15 }) + tx(PX(0) - 6, PY(f(a)) + 4, '좌극한', { z: 12.5, c: BLU, a: 'e' }) + tx(PX(0) - 6, PY(2.8) + 4, '우극한', { z: 12.5, c: RED, a: 'e' }) + ar(PX(.55), PY(f(.55)) + 13, PX(1.65), PY(f(1.65)) + 13, BLU, 2.2) + ar(PX(3.5), PY(g(3.5)) - 11, PX(2.15), PY(g(2.15)) - 11, RED, 2.2) + Lb(PX, PY, 2.9, 1.75, 'y = f(x)', BLU, 's'); });
  };
  /* 1 + a + b = 0 만 맞는 식은 여럿이다: y = x + a + 1 (x ≠ 1) 의 a = −1, 1, 3 */
  var C1FAM = G({ x: [-2, 4.2], y: [-.8, 7.4], uy: 20, xt: tk(1), yt: tk(1, 3, 5), c: [PL([0, 1], { thin: 1 }), PL([2, 1], { col: 1 }), PL([4, 1], { thin: 1 })], d: [[1, 0, 1, 5], [0, 1, 1, 1], [0, 3, 1, 3], [0, 5, 1, 5]], p: [[1, 1, 0, ''], [1, 3, 0, ''], [1, 5, 0, '']] },
    function (PX, PY) { return Lb(PX, PY, 2.35, 2.05, 'a = −1', BLU, 's', 4, 6) + Lb(PX, PY, 2.35, 4.05, 'a = 1', RED, 's', 4, 6) + Lb(PX, PY, 2.35, 6.05, 'a = 3', BLU, 's', 4, 6); });
  var C1TB = function (name, vals, to, lw) { return ['tbl', { cn: 'x', cols: ['10', '100', '1000'], to: '∞', lw: lw || 40, cw: 68, tw: 42, rows: [{ n: name, v: vals, to: to, hl: 1 }] }]; };
  var C1F1 = cases([['x + 1', '(x &lt; 1)'], [X2 + ' − 2', '(x ≥ 1)']]);

  /* 선분의 길이: 두 글자 위에 줄을 긋는다 */
  var OV = function (s) { return UP(s) + '\u0304'; };
  L.add('C1', [
    // ── 1. 극한의 뜻 ──
    { id: 'mean', n: '극한의 뜻', s: '다가갈 때 향하는 값', ty: [], chk: ['C1.sub'],
      gist: { f: ['c1three'], box: ['x 가 a 가 아니면서 a 에 한없이 가까워질 때', LM('a', 'f(x)') + ' = L', '또는  x → a 일 때 f(x) → L'],
        t: ['세 그래프는 x = 1 에서의 함숫값 f(1) 이 없기도 하고, 3 이기도 하고, 2 이기도 하다. 그래도 x 가 1 로 다가갈 때 향하는 값은 셋 다 2 다.', '극한값은 x 가 a 로 다가갈 때 f(x) 가 <em>향하는 값</em>이다. x = a 에서의 함숫값 f(a) 와는 따로 정해진다. 다항함수에서는 둘이 같아서 x = a 를 그대로 넣으면 된다.'] },
      cards: [
        { k: 'hook', h: '설 수 없는 자리, 그래도 보이는 높이', f: ['c1gap'],
          t: ['비탈길 한가운데 한 점이 비어 있다. 그 점 위에 설 수는 없다.', '그래도 길을 따라 그 점으로 다가가 보면, 길이 어느 높이를 <em>향하는지</em>는 분명하게 보인다.', '도착해서 잰 높이가 아니라 다가가며 향하는 높이. 이것을 다루는 것이 <b>극한</b>이다.'] },
        { k: 'see', h: '1 로 다가가 보기',
          t0: ['함수 f(x) = ' + C1Q + ' 에는 x = 1 을 넣을 수 없다. 분모가 0 이 되기 때문이다. 하지만 x ≠ 1 이면 약분할 수 있다.', [C1Q + ' = ' + fr('(x − 1)(x + 1)', 'x − 1') + ' = x + 1'], '그래서 y = f(x) 의 그래프는 직선 y = x + 1 에서 점 (1, 2) 하나만 빠진 모양이다. 이제 1 에 가까운 수를 양쪽에서 차례로 넣어 본다.'],
          f: C1GO, ctl: { k: 'step', min: 0, max: 4, v: 0, dn: '◀ 멀리', up: '더 가까이 ▶' },
          cap: function (v) { return ['x = 0.5 이면 f(x) = 1.5, x = 1.5 이면 f(x) = 2.5', 'x = 0.9 이면 f(x) = 1.9, x = 1.1 이면 f(x) = 2.1', 'x = 0.99 이면 f(x) = 1.99, x = 1.01 이면 f(x) = 2.01', 'x = 0.999 이면 f(x) = 1.999, x = 1.001 이면 f(x) = 2.001', '어느 쪽에서 다가가도 f(x) 의 값은 2 에 한없이 가까워진다.'][v]; },
          t: ['두 점은 빈 점 (1, 2) 로 다가간다. 닿는 일은 끝내 없어도, 두 점이 <em>향하는 높이</em>는 2 로 정해져 있다.'] },
        { k: 'word', h: '이 일을 가리키는 말', f: C1LIM(), cap: 'x축 위에서 x 가 a 로 다가가면(붉은 화살표) y축 위에서 f(x) 는 L 로 다가간다(초록 화살표).',
          rows: [['x 가 a 로 다가간다. x 는 a 가 아니다.', 'x → a'], ['f(x) 가 일정한 값 L 에 한없이 가까워진다', 'L 에 <b>수렴</b>한다'], ['그때의 L', '<b>극한값</b> 또는 <b>극한</b>']],
          box: ['x 가 a 가 아니면서 a 에 한없이 가까워질 때', LM('a', 'f(x)') + ' = L', '또는  x → a 일 때 f(x) → L'],
          ex: [LM('1', C1Q) + ' = 2'],
          t: ['함수 f(x) 에서 x 의 값이 a 가 아니면서 a 에 한없이 가까워질 때 f(x) 의 값이 일정한 값 L 에 한없이 가까워지면, 함수 f(x) 는 L 에 <b>수렴</b>한다고 한다. 이때 L 을 함수 f(x) 의 x = a 에서의 <b>극한값</b> 또는 <b>극한</b>이라 하고 위와 같이 쓴다.'] },
        { k: 'rule', h: '극한값과 함숫값은 서로 다른 물음이다', f: ['c1three'],
          rh: ['함숫값 f(1)', '식 f(x)'], rows: [['없음', C1Q], ['3', cases([[C1Q, '(x ≠ 1)'], ['3', '(x = 1)']])], ['2', 'x + 1']],
          t: ['세 함수는 x = 1 에서의 사정이 모두 다르다. 함숫값 f(1) 이 없기도 하고, 극한값과 다른 3 이기도 하고, 극한값과 같은 2 이기도 하다. 그래도 x 가 1 로 다가갈 때 향하는 값, 곧 극한값은 셋 다 2 다.', '극한값을 구할 때는 x = 1 에서의 함숫값을 보지 않는다. <em>다가가는 길</em>만 본다.'] },
        { k: 'walk', h: '그래프에서 읽기', q: '함수 y = f(x) 의 그래프가 아래와 같을 때, <span class="nbu">' + LM('1', 'f(x)') + ' + f(1) + ' + LM('3', 'f(x)') + '</span> 의 값은?', f: C1READ(0),
          steps: [[LM('1', 'f(x)') + ' = 3', 'x 가 1 로 다가갈 때 그래프는 왼쪽에서도 오른쪽에서도 빈 점 (1, 3) 을 향한다.', C1READ(1)], ['f(1) = 1', '함숫값은 속이 찬 점의 y좌표다. x = 1 에서 속이 찬 점은 (1, 1) 이다.', C1READ(2)], [LM('3', 'f(x)') + ' = 1', '그래프는 점 (3, 1) 을 끊긴 데 없이 지난다. 이때는 극한값과 함숫값 f(3) 이 같다.', C1READ(3)], ['3 + 1 + 1 = 5', '']], a: '5' },
        { k: 'see', h: '상수함수와 y = x', f: C1CON, ctl: { k: 'tabs', o: ['y = c', 'y = x'], v: 0 },
          cap: function (v) { return v ? 'x 가 a 로 다가가면 함숫값인 x 도 a 로 다가간다.' : 'x 가 a 로 다가가는 동안 함숫값은 늘 c 다. 향하는 값도 c 다.'; },
          box: [LM('a', 'c') + ' = c  (c 는 상수)', LM('a', 'x') + ' = a'], ex: [LM('3', '5') + ' = 5', LM('3', 'x') + ' = 3'],
          t: ['가장 단순한 두 함수의 극한이다. 다항함수는 상수와 x 를 곱하고 더해서 만들어지므로, 다항함수의 극한은 모두 이 둘에서 나온다.'] },
        { k: 'walk', h: '다항함수에는 그대로 넣는다', q: LM('2', '(' + X2 + ' + 1)') + ' 의 값은?',
          steps: [[X2 + ' + 1 은 다항함수다.', '다항함수의 그래프는 구멍도 끊긴 데도 없이 이어진다. 그래서 x 가 2 로 다가갈 때 향하는 값은 x = 2 에서의 함숫값과 같다.'], ['x 에 2 를 넣으면 2<sup>2</sup> + 1 = 5', '그래프 위의 점은 왼쪽에서도 오른쪽에서도 (2, 5) 로 다가간다.', C1POLY]], a: '5' },
        { k: 'trap', h: '넣을 수 없으면 극한도 없다?', q: LM('1', C1Q) + ' 의 값은?', f: C1HOLE({ arr: 1, ef: 1 }),
          bad: 'x = 1 을 넣으면 분자는 1 − 1 = 0, 분모도 1 − 1 = 0 이다. 0/0 이 되어 계산이 안 되니 극한값은 없다.',
          good: 'x → 1 은 x 가 1 이 된다는 뜻이 아니다. 그래프에서 x 가 1 로 다가갈 때 선은 양쪽 모두 빈 점 (1, 2) 를 향한다. 극한값은 2 다.',
          t: ['x ≠ 1 일 때 ' + C1Q + ' = x + 1 이라서, 그래프는 직선 y = x + 1 에서 점 (1, 2) 만 빠진 모양이다. 넣을 수 없는 자리에서도 향하는 값은 있다.', '0/0 은 “극한값이 없다”가 아니라 “이대로는 알 수 없다”는 신호다. 식의 모양을 바꾸면 향하는 값이 드러난다.'] }
      ] },
    // ── 2. 발산과 x → ∞ ──
    { id: 'inf', n: '발산, 그리고 x → ∞', s: '한없이 커지는 쪽', ty: [], chk: [],
      gist: { f: C1ASY(2), box: [LM('1', '{' + fr('1', '(x − 1)<sup>2</sup>') + ' + 2}') + ' = ∞', LM('∞', '{' + fr('1', '(x − 1)<sup>2</sup>') + ' + 2}') + ' = 2'],
        t: ['x 가 1 로 다가가면 함숫값이 한없이 커진다. 한 값으로 모이지 않으므로 <b>발산</b>이다. ∞ 는 수가 아니라 한없이 커지는 상태를 나타내는 기호다.', 'x 를 한없이 크게 보내면 그래프는 직선 y = 2 에 한없이 가까워진다. 이때는 2 에 <b>수렴</b>한다. 그래프가 한없이 가까워지는 두 직선 x = 1, y = 2 가 점근선이다.'] },
      cards: [
        { k: 'see', h: '한 값으로 모이지 않고 한없이 커진다',
          t0: ['x 가 0 에 가까워질 때 함숫값이 한 값으로 모이지 않는 함수가 있다. 0 에 가까운 수를 넣어 본다.'],
          f: C1DV, ctl: { k: 'tabs', o: ['위로 끝없이', '아래로 끝없이'], v: 0 },
          cap: function (v) { return v === 0 ? 'x 가 0 에 가까워질수록 ' + fr('1', X2) + ' 의 값은 100, 10000, 1000000 처럼 한없이 커진다.' : 'x 가 0 에 가까워질수록 −' + fr('1', X2) + ' 의 값은 음수이면서 그 절댓값이 한없이 커진다.'; },
          t: ['두 함수 모두 x = 0 에서의 극한값이 없다. 그래프는 y축에 한없이 가까워지면서 위나 아래로 끝없이 뻗는다.'] },
        { k: 'word', h: '발산을 가리키는 말', f: C1DVG, cap: 'x 가 a 로 다가갈 때 위로 끝없이 가는 곡선과 아래로 끝없이 가는 곡선. 점선 x = a 가 두 곡선의 점근선이다.',
          rows: [['f(x) 의 값이 한없이 커진다', '<b>양의 무한대로 발산</b><br>' + LM('a', 'f(x)') + ' = ∞'], ['g(x) 의 값이 음수이면서 그 절댓값이 한없이 커진다', '<b>음의 무한대로 발산</b><br>' + LM('a', 'g(x)') + ' = −∞']],
          ex: [LM('0', fr('1', X2)) + ' = ∞', LM('0', '(−' + fr('1', X2) + ')') + ' = −∞'],
          t: ['함수가 어떤 값에도 수렴하지 않으면 그 함수는 <b>발산</b>한다고 한다.', '기호 ∞ 는 <b>무한대</b>라고 읽는다. 수가 아니라 한없이 커지는 상태를 나타내는 기호다.'] },
        { k: 'see', h: 'x 를 양 끝으로 한없이 보내기',
          t0: ['이번에는 x 를 어떤 수에 가까이 보내지 않고 한없이 크게 해 본다. 음수이면서 절댓값이 한없이 커지게도 해 본다.'],
          f: C1FAR, ctl: { k: 'tabs', o: ['x → ∞', 'x → −∞'], v: 0 },
          cap: function (v) { return v === 0 ? 'x 의 값이 한없이 커질 때 ' + fr('1', 'x') + ' 의 값은 양수이면서 0 에 한없이 가까워진다.' : 'x 의 값이 음수이면서 그 절댓값이 한없이 커질 때 ' + fr('1', 'x') + ' 의 값은 음수이면서 0 에 한없이 가까워진다.'; },
          box: [LM('∞', fr('1', 'x')) + ' = 0', LM('−∞', fr('1', 'x')) + ' = 0'],
          t: ['x → ∞ 는 x 의 값이 한없이 커진다는 뜻이고, x → −∞ 는 x 의 값이 음수이면서 그 절댓값이 한없이 커진다는 뜻이다.'] },
        { k: 'rule', h: 'x → ∞ 일 때의 극한값', f: C1FARL, ctl: { k: 'tabs', o: ['x → ∞', 'x → −∞'], v: 0 },
          cap: function (v) { return 'x 가 ' + (v ? '음수이면서 그 절댓값이 한없이 커질' : '한없이 커질') + ' 때 곡선 y = ' + fr('1', 'x') + ' + 2 는 직선 y = 2 에 한없이 가까워진다. ' + LM(v ? '−∞' : '∞', '(' + fr('1', 'x') + ' + 2)') + ' = 2'; },
          box: ['x 가 한없이 커질 때 f(x) 의 값이 일정한 값 L 에 한없이 가까워지면', LM('∞', 'f(x)') + ' = L'],
          ex: [LM('∞', '5') + ' = 5', LM('∞', fr('3', X2)) + ' = 0', LM('∞', '(' + fr('1', 'x') + ' + 2)') + ' = 0 + 2 = 2'],
          t: ['x → −∞ 일 때도 똑같이 ' + LM('−∞', 'f(x)') + ' = L 로 쓴다.', '분모만 한없이 커지는 분수는 0 에 한없이 가까워진다. c 가 상수이고 n 이 자연수일 때 ' + fr('c', 'x<sup>n</sup>') + ' 는 x → ∞ 에서도 x → −∞ 에서도 0 에 수렴한다.'] },
        { k: 'see', h: '점근선은 극한으로 읽는다', f: C1ASY, ctl: { k: 'tabs', o: ['x → ±∞', 'x → 1'], v: 0 },
          t0: ['함수 f(x) = ' + fr('1', '(x − 1)<sup>2</sup>') + ' + 2 의 그래프에는 점근선이 둘 있다. 하나는 양 끝에서, 하나는 x = 1 근처에서 드러난다.'],
          cap: function (v) { return v ? 'x 가 1 로 다가갈 때 (x − 1)<sup>2</sup> 이 0 에 가까워져 함숫값이 한없이 커진다. 그래프는 직선 x = 1 에 한없이 가까워진다.' : 'x 가 양 끝으로 갈 때 ' + fr('1', '(x − 1)<sup>2</sup>') + ' 은 0 에 가까워진다. 그래프는 직선 y = 2 에 한없이 가까워진다.'; },
          rh: ['극한', '그래프의 점근선'], rows: [[LM('∞', 'f(x)') + ' = 2, <br>' + LM('−∞', 'f(x)') + ' = 2', 'y = 2'], [LM('1', 'f(x)') + ' = ∞', 'x = 1']],
          t: ['x 가 한없이 커지거나 작아질 때 수렴하는 값이 k 이면 직선 y = k 가 점근선이다. x 가 a 에 가까워질 때 함숫값이 한없이 커지면 직선 x = a 가 점근선이다.'] },
        { k: 'see', h: '다항함수의 양 끝', f: C1END, ctl: { k: 'tabs', o: [X2, X3, '−' + X2, '−' + X3], v: 0 },
          cap: function (v) { var a = [['∞', '∞'], ['∞', '−∞'], ['−∞', '−∞'], ['−∞', '∞']][v], e = [X2, X3, '(−' + X2 + ')', '(−' + X3 + ')'][v]; return LM('∞', e) + ' = ' + a[0] + ',   ' + LM('−∞', e) + ' = ' + a[1]; },
          t: ['상수함수가 아닌 다항함수는 x 를 양 끝으로 보내면 언제나 발산한다. 위로 가는지 아래로 가는지는 최고차항의 차수와 계수의 부호가 정한다.', '차수가 짝수이면 양 끝이 같은 쪽으로 가고, 홀수이면 서로 반대쪽으로 간다. 계수가 음수이면 위아래가 뒤집힌다.'] },
        { k: 'walk', h: '수렴과 발산 조사하기', q: '다음 극한을 조사하시오.<br>' + NO('(1)') + LM('∞', '(3 − ' + fr('2', X2) + ')') + '<br>' + NO('(2)') + LM('2', '{−' + fr('1', '(x − 2)<sup>2</sup>') + '}'),
          steps: [[NO('(1)') + NB('x 가 한없이') + ' 커지면 ' + fr('2', X2) + ' 는 0 에 한없이 가까워진다.', '분자는 2 그대로인데 분모만 한없이 커지기 때문이다.'], [LM('∞', '(3 − ' + fr('2', X2) + ')') + ' = 3 − 0 = 3', '3 에 수렴한다. 그래프는 직선 y = 3 에 한없이 가까워진다.', C1EX1], [NO('(2)') + NB('x 가 2 에') + ' 한없이 가까워지면 ' + NB('(x − 2)<sup>2</sup> 은') + ' 양수이면서 ' + NB('0 에') + ' 한없이 가까워진다.', ''], [LM('2', '{−' + fr('1', '(x − 2)<sup>2</sup>') + '}') + ' = −∞', fr('1', '(x − 2)<sup>2</sup>') + ' 은 한없이 커지는데 앞에 − 가 붙어 있다. 음의 무한대로 발산한다.', C1EX2]], a: NO('(1)') + NB('3 에 수렴') + ' &nbsp; ' + NO('(2)') + NB('음의 무한대로 발산') },
        { k: 'trap', h: '“극한값이 ∞ 이다”라는 말', q: 'x → 0 일 때 함수 ' + fr('1', X2) + ' 의 극한을 말로 쓰시오.', f: C1RCP(1),
          bad: LM('0', fr('1', X2)) + ' = ∞ 이므로 극한값은 ∞ 이다.', good: '극한값은 <em>없다</em>. x → 0 일 때 함수 ' + fr('1', X2) + ' 은 양의 무한대로 발산한다.',
          t: ['등호가 있어서 값처럼 보이지만, 식 ' + LM('0', fr('1', X2)) + ' = ∞ 는 “한없이 커진다”를 줄여 쓴 것이다. ∞ 는 수가 아니므로 극한값이 될 수 없다.', '문제에서 “극한값이 존재한다”는 말은 언제나 어떤 <em>실수</em>에 수렴한다는 뜻이다.'] }
      ] },
    // ── 3. 좌극한과 우극한 ──
    { id: 'side', n: '좌극한과 우극한', s: '왼쪽 길과 오른쪽 길', ty: ['glim', 'glim2'], chk: ['C1.glim'],
      gist: { f: C1SIDE(3), box: ['좌극한과 우극한이 모두 있고 그 값이 같을 때만', '극한값이 있다'], t: ['왼쪽에서 다가갈 때 향하는 값이 <b>좌극한</b>, 오른쪽에서 다가갈 때 향하는 값이 <b>우극한</b>이다.', '그림은 x = 1 에서 좌극한이 1, 우극한이 3 이라 극한값이 없다. 속이 찬 점\u00A0●\u00A0은 함숫값 f(1) = 2 다. 극한은 점이 아니라 <em>선이 향하는 곳</em>으로 읽는다.'] },
      cards: [
        { k: 'hook', h: '양쪽에서 걸어온 두 사람', f: ['c1jump'],
          t: ['길이 한 점에서 뚝 끊겨 높이가 달라져 있다.', '왼쪽에서 걸어온 사람은 낮은 높이를 향하고, 오른쪽에서 걸어온 사람은 높은 높이를 향한다.', '두 사람이 향하는 곳이 다르면 “이 길이 향하는 높이”를 하나로 말할 수 없다.'] },
        { k: 'word', h: '왼쪽에서, 오른쪽에서', f: ['stack', [['c1dir'], C1LRG()]],
          rows: [['a 보다 작은 쪽에서 다가간다', 'x → a−'], ['a 보다 큰 쪽에서 다가간다', 'x → a+'], ['왼쪽에서 다가갈 때 f(x) 가 수렴하는 값', '<b>좌극한</b> ' + LM('a−', 'f(x)')], ['오른쪽에서 다가갈 때 f(x) 가 수렴하는 값', '<b>우극한</b> ' + LM('a+', 'f(x)')]],
          t: ['a 뒤에 붙은 − 와 + 는 음수, 양수라는 뜻이 아니다. 어느 쪽에서 오는지 알려 주는 방향 표시다. 예를 들어 x → −2+ 는 −2 보다 큰 쪽에서 −2 로 다가간다는 뜻이다.'] },
        { k: 'see', h: '부호가 바뀌는 자리', f: C1ABS, ctl: { k: 'tabs', o: ['x → 0+', 'x → 0−'], v: 0 },
          t0: ['함수 f(x) = ' + fr('|x|', 'x') + ' 는 x = 0 에서 정의되지 않는다. x &gt; 0 이면 |x| = x, x &lt; 0 이면 |x| = −x 이므로 두 쪽의 식이 다르다.', ['x &gt; 0 일 때 ' + fr('|x|', 'x') + ' = ' + fr('x', 'x') + ' = 1', 'x &lt; 0 일 때 ' + fr('|x|', 'x') + ' = ' + fr('−x', 'x') + ' = −1']],
          cap: function (v) { return v ? '왼쪽에서 다가가면 함숫값은 늘 −1 이다. ' + LM('0−', fr('|x|', 'x')) + ' = −1' : '오른쪽에서 다가가면 함숫값은 늘 1 이다. ' + LM('0+', fr('|x|', 'x')) + ' = 1'; },
          t: ['같은 x = 0 인데 우극한은 1, 좌극한은 −1 이다. 절댓값 기호가 있으면 안이 0 이 되는 자리의 양쪽을 따로 살핀다.'] },
        { k: 'see', h: '끊긴 그래프에서 읽기', f: C1SIDE, ctl: { k: 'tabs', o: ['x → 1−', 'x → 1+', 'f(1)'], v: 0 },
          cap: function (v) { return ['왼쪽 선을 따라가면 y좌표가 1 인 점을 향한다. ' + LM('1−', 'f(x)') + ' = 1', '오른쪽 선을 따라가면 y좌표가 3 인 점을 향한다. ' + LM('1+', 'f(x)') + ' = 3', '속이 찬 점의 y좌표가 함숫값이다. f(1) = 2 이고, 극한과는 따로 읽는다.'][v]; },
          t: ['속이 빈 점\u00A0○\u00A0은 “여기는 함숫값이 아니다”, 속이 찬 점\u00A0●\u00A0은 “여기가 함숫값이다”라는 표시다. 극한을 읽을 때는 점이 아니라 <em>선이 향하는 곳</em>을 본다.'] },
        { k: 'rule', h: '둘이 같아야 극한값이 있다', f: function (v) { return v ? C1SIDE(3) : C1SAME; }, ctl: { k: 'tabs', o: ['둘이 같을 때', '둘이 다를 때'], v: 0 },
          cap: function (v) { return v ? 'x = 1 에서 좌극한은 1, 우극한은 3 이다. 둘이 다르므로 x = 1 에서의 극한값은 없다.' : 'x = 1 에서 좌극한도 2, 우극한도 2 다. 둘이 같으므로 x = 1 에서의 극한값은 2 다.'; },
          box: ['L 이 실수일 때', '<span class="nbu mxg">' + LM('a−', 'f(x)') + ' = ' + LM('a+', 'f(x)') + ' = L</span> 이면 ' + LM('a', 'f(x)') + ' = L', '거꾸로 ' + LM('a', 'f(x)') + ' = L 이면 <span class="nbu mxg">' + LM('a−', 'f(x)') + ' = ' + LM('a+', 'f(x)') + ' = L</span>'],
          t: ['극한값이 있으려면 2가지가 다 맞아야 한다. 좌극한과 우극한이 <em>모두 있어야</em> 하고, 그 값이 <em>서로 같아야</em> 한다. 하나라도 어긋나면 극한값은 없다.'] },
        { k: 'see', h: '양쪽이 서로 다른 끝으로 갈 때', f: C1RCP, ctl: { k: 'tabs', o: ['반대쪽으로', '같은 쪽으로'], v: 0 },
          cap: function (v) { return v ? 'x → 0− 에서도 x → 0+ 에서도 ' + fr('1', X2) + ' 은 한없이 커진다. 양쪽이 같으므로 ' + LM('0', fr('1', X2)) + ' = ∞ 로 쓴다.' : LM('0−', fr('1', 'x')) + ' = −∞ 이고 ' + LM('0+', fr('1', 'x')) + ' = ∞ 이다. 양쪽이 달라서 x → 0 일 때의 극한을 하나로 쓸 수 없다.'; },
          t: ['두 함수 모두 x = 0 에서 극한값이 없다. 다만 ' + fr('1', X2) + ' 은 “양의 무한대로 발산한다”고 말할 수 있고, ' + fr('1', 'x') + ' 은 양쪽을 나누어 말해야 한다.'] },
        { k: 'walk', h: '그래프 문제 풀기', q: '−2 ≤ x ≤ 4 에서 정의된 함수 y = f(x) 의 그래프가 아래와 같다. <span class="nbu">' + LM('0−', 'f(x)') + ' + f(2) + ' + LM('2+', 'f(x)') + '</span> 의 값은?', f: C1TRI(0),
          steps: [[LM('0−', 'f(x)') + ' = 3', 'x = 0 의 왼쪽 선을 따라 오른쪽으로 가면 높이 3 을 향한다. 끝의 점이 비어 있어도 향하는 높이는 3 이다.', C1TRI(1)], ['f(2) = 2', 'x = 2 에서 속이 찬 점의 높이를 읽는다.', C1TRI(2)], [LM('2+', 'f(x)') + ' = 1', 'x = 2 의 오른쪽 선을 따라 왼쪽으로 가면 높이 1 을 향한다.', C1TRI(3)], ['3 + 2 + 1 = 6', '']], a: '6' },
        { k: 'trap', h: '찍힌 점을 극한으로 읽는 실수', q: '함수 y = f(x) 의 그래프가 아래와 같을 때, ' + LM('1', 'f(x)') + ' 의 값은?', f: C1HOLE({ dot: 3, name: 'y = f(x)' }),
          bad: 'x = 1 위에 ●\u00A0이 높이 3 에 찍혀 있다. 그러니 극한값은 3 이다.', good: '●\u00A0은 함숫값 f(1) = 3 이다. 극한은 선을 따라 다가갈 때 향하는 높이로 읽는다. 왼쪽에서도 오른쪽에서도 선은 높이 2 를 향하므로 극한값은 2 다.',
          t: ['그래프 문제에서 자주 나오는 실수다. 먼저 손가락으로 선을 따라가 보고, 점은 그다음에 본다.'] }
      ] },
    // ── 4. 구간마다 식이 다른 함수 ──
    { id: 'piece', n: '식이 바뀌는 자리의 극한', s: '왼쪽 식과 오른쪽 식', ty: ['lr', 'pwa', 'absjump'], chk: ['C1.lr'],
      gist: { f: C1GH(), box: ['f(x) = ' + cases([['g(x)', '(x &lt; a)'], ['h(x)', '(x ≥ a)']]) + ' 이고 g(x), h(x) 가 다항함수일 때', LM('a−', 'f(x)') + ' = g(a), ' + LM('a+', 'f(x)') + ' = h(a)'],
        t: ['x 가 a 보다 작은 쪽에서 올 때는 x &lt; a 일 때의 식을, 큰 쪽에서 올 때는 x &gt; a 일 때의 식을 쓴다.', '두 값이 같으면 그 값이 극한값이고, 다르면 극한값은 없다.'] },
      cards: [
        { k: 'see', h: 'x = 1 에서 식이 바뀐다', f: C1PC, ctl: { k: 'tabs', o: ['x → 1−', 'x → 1+', 'f(1)'], v: 0 },
          t0: ['함수 f(x) = ' + C1F1 + ' 는 x = 1 을 경계로 식이 바뀐다. 어느 쪽에서 오는지에 따라 쓰는 식이 다르다.'],
          cap: function (v) { return ['x &lt; 1 일 때의 식 x + 1 을 쓴다. ' + LM('1−', 'f(x)') + ' = 1 + 1 = 2', 'x &gt; 1 일 때의 식 ' + X2 + ' − 2 를 쓴다. ' + LM('1+', 'f(x)') + ' = 1<sup>2</sup> − 2 = −1', 'x = 1 은 x ≥ 1 에 들어간다. f(1) = 1<sup>2</sup> − 2 = −1'][v]; },
          t: ['좌극한 2 와 우극한 −1 이 다르므로 x = 1 에서의 극한값은 없다.'] },
        { k: 'rule', h: '경계에서는 양쪽 식에 넣는다', f: C1GH(), cap: '두 조각이 x = a 에서 향하는 높이는 각각 g(a) 와 h(a) 다.',
          box: ['f(x) = ' + cases([['g(x)', '(x &lt; a)'], ['h(x)', '(x ≥ a)']]) + ' 이고 g(x), h(x) 가 다항함수일 때', LM('a−', 'f(x)') + ' = g(a)', LM('a+', 'f(x)') + ' = h(a) = f(a)', '극한값이 있을 조건은 g(a) = h(a)'],
          ex: ['f(x) = ' + C1F1 + ' 에서 ' + LM('1−', 'f(x)') + ' = 2, ' + LM('1+', 'f(x)') + ' = −1'],
          t: ['다항함수의 극한은 그대로 넣은 값이므로, 경계 x = a 에서도 양쪽 식에 a 를 넣으면 좌극한과 우극한이 나온다.', '등호가 어느 쪽에 붙었는지는 함숫값 f(a) 를 정할 뿐이다. 좌극한과 우극한에는 영향이 없다.'] },
        { k: 'walk', h: '좌극한과 우극한 구하기', q: '함수 f(x) = ' + cases([['x + 1', '(x &lt; 2)'], [X2, '(x ≥ 2)']]) + ' 에 대하여 <span class="nbu">' + LM('2−', 'f(x)') + ' + ' + LM('2+', 'f(x)') + '</span> 의 값은?',
          steps: [['x → 2− 이면 x &lt; 2 이므로 식 x + 1 을 쓴다. <span class="nbu">' + LM('2−', '(x + 1)') + ' = 2 + 1 = 3</span>', 'x + 1 은 다항식이라 2 를 그대로 넣는다.'], ['x → 2+ 이면 x &gt; 2 이므로 식 ' + X2 + ' 을 쓴다. <span class="nbu">' + LM('2+', X2) + ' = 2<sup>2</sup> = 4</span>', ''], ['3 + 4 = 7', '그래프로 보면 x = 2 에서 선이 끊겨 y좌표가 3 에서 4 로 뛴다. 좌극한과 우극한이 다르므로 x = 2 에서의 극한값은 없다.', C1PIECE]], a: '7' },
        { k: 'see', h: '왼쪽 조각을 움직여 높이를 맞춘다', t0: ['f(x) = ' + cases([['x + a', '(x &lt; 2)'], [X2 + ' − 1', '(x ≥ 2)']]) + ' 에서 상수 a 를 바꾸면 붉은 조각이 위아래로 움직인다. x = 2 에서 극한값이 있으려면 두 조각이 같은 높이에서 만나야 한다.'],
          f: C1MOVE, ctl: { k: 'slide', min: -2, max: 4, v: -1, step: 1, name: 'a' },
          cap: function (v) { return '좌극한은 2 + a = ' + (v < 0 ? '2 − ' + (-v) : '2 + ' + v) + ' = ' + (2 + v) + ', 우극한은 2<sup>2</sup> − 1 = 3 이다. ' + (v === 1 ? '둘이 같아 극한값 3 이 있다.' : '둘이 달라 극한값이 없다.'); },
          t: ['좌극한 2 + a 와 우극한 3 이 같아야 하므로 2 + a = 3, 곧 a = 1 이다.'] },
        { k: 'walk', h: '극한값이 있도록 상수 정하기', q: '함수 f(x) = ' + cases([[X2 + ' + a', '(x &lt; 2)'], ['3x − 1', '(x ≥ 2)']]) + ' 에 대하여 ' + LM('2', 'f(x)') + ' 의 값이 존재할 때, 상수 a 의 값은?',
          steps: [['극한값이 존재하므로 좌극한과 우극한이 같다.', ''], [LM('2−', 'f(x)') + ' = ' + LM('2−', '(' + X2 + ' + a)') + ' = 4 + a', 'x &lt; 2 일 때의 식에 2 를 넣는다.'], [LM('2+', 'f(x)') + ' = ' + LM('2+', '(3x − 1)') + ' = 5', 'x ≥ 2 일 때의 식에 2 를 넣는다.'], ['4 + a = 5 이므로 a = 1', 'a = 1 이면 두 조각이 점 (2, 5) 에서 만난다.', C1AEQ]], a: '1' },
        { k: 'walk', h: '절댓값 기호가 있는 식', q: '함수 f(x) = ' + fr(X2 + ' − 1', '|x − 1|') + ' 에 대하여 ' + LM('1−', 'f(x)') + ' 와 ' + LM('1+', 'f(x)') + ' 의 값을 구하시오.',
          steps: [['x &lt; 1 이면 |x − 1| = −(x − 1), x &gt; 1 이면 |x − 1| = x − 1', '절댓값 안의 x − 1 이 음수이면 부호를 바꾸어 푼다.'], ['x &lt; 1 일 때 ' + fr('(x − 1)(x + 1)', '−(x − 1)') + ' = −x − 1 이므로 <span class="nbu">' + LM('1−', 'f(x)') + ' = −1 − 1 = −2</span>', 'x ≠ 1 이므로 x − 1 을 약분할 수 있다.', C1ABQ(1)], ['x &gt; 1 일 때 ' + fr('(x − 1)(x + 1)', 'x − 1') + ' = x + 1 이므로 <span class="nbu">' + LM('1+', 'f(x)') + ' = 1 + 1 = 2</span>', '좌극한과 우극한이 다르므로 x = 1 에서의 극한값은 없다.', C1ABQ(2)]], a: '좌극한 −2, 우극한 2' },
        { k: 'see', h: '합성함수의 극한은 안쪽부터', f: C1COMP, ctl: { k: 'tabs', o: ['x → 1+', 'x → 1−'], v: 0 },
          t0: ['g(x) = 2 − x 이고 y = f(x) 의 그래프가 아래의 둘째 그림과 같을 때 x → 1 에서 f(g(x)) 의 극한을 살핀다. g(x) = t 로 놓고, <em>t 가 1 의 어느 쪽에서 다가가는지</em>를 먼저 본다.'],
          cap: function (v) { return v ? 'x 가 1 보다 작은 쪽에서 오면 t 는 1 보다 큰 쪽에서 온다. ' + LM('1−', 'f(g(x))') + ' = ' + lim('t→1+', 'f(t)') + ' = 3' : 'x 가 1 보다 큰 쪽에서 오면 t 는 1 보다 작은 쪽에서 온다. ' + LM('1+', 'f(g(x))') + ' = ' + lim('t→1−', 'f(t)') + ' = 1'; },
          t: ['안쪽 함수 g(x) 가 줄어드는 함수라서 방향이 뒤집혔다. 바깥 그래프는 t 가 다가가는 쪽에서 읽는다.', '두 값 1 과 3 이 다르므로 x → 1 일 때 f(g(x)) 의 극한값은 없다.'] },
        { k: 'trap', h: '안쪽의 극한값을 바깥에 그냥 넣는 실수', q: '함수 y = f(x) 의 그래프가 아래와 같을 때, ' + LM('1+', 'f(2 − x)') + ' 의 값은?', f: C1SIDE(9),
          bad: 'x → 1+ 이면 2 − x 는 2 − 1 = 1 로 간다. f(1) = 2 이므로 극한값은 2 다.', good: '2 − x = t 로 놓으면 x &gt; 1 이므로 t = 2 − x &lt; 1 이다. x → 1+ 일 때 t → 1− 이고, ' + lim('t→1−', 'f(t)') + ' = 1 이므로 극한값은 1 이다.',
          t: ['t 는 1 에 가까워질 뿐 1 이 아니다. 그래서 함숫값 f(1) 이 아니라 t 가 다가가는 쪽의 극한을 읽는다.'] }
      ] },
    // ── 5. 함수의 극한에 대한 성질 ──
    { id: 'prop', n: '함수의 극한에 대한 성질', s: '따로 구해서 더하고 곱한다', ty: ['sub', 'prop', 'pmul', 'propk', 'sumprod'], chk: ['C1.prop'],
      gist: { f: C1AB(), box: ['<span class="nbu">' + LM('a', 'f(x)') + ' = α, ' + LM('a', 'g(x)') + ' = β</span> <span class="nbu">(α, β 는 실수)일 때</span>', LM('a', '{f(x) ± g(x)}') + ' = α ± β', LM('a', 'f(x)g(x)') + ' = αβ', LM('a', fr('f(x)', 'g(x)')) + ' = ' + fr('α', 'β') + '  (β ≠ 0)'],
        t: ['두 극한값이 각각 있으면 더하고 빼고 곱하고 나눈 것의 극한값은 따로 구한 값으로 계산한 것과 같다.', '다항함수에 x = a 를 그대로 넣어도 되는 것이 이 성질 덕분이다.'] },
      gk: {
        sub: { f: C1P3, box: ['f(x) 가 다항함수일 때 ' + LM('a', 'f(x)') + ' = f(a)'], t: ['다항함수의 극한값은 그 자리의 함숫값과 같다. x 에 a 를 그대로 넣는다.', '그림은 ' + LM('3', '(2' + X2 + ' − 5x + 1)') + ' = <span class="nbu">2 × 3<sup>2</sup> − 5 × 3 + 1 = 4 이다.</span>'] },
        prop: { f: C1PR(1), box: ['g(x) = 2f(x) − {2f(x) − g(x)}'], t: ['구하려는 함수를 극한값을 아는 식들로 나타낸다. 위의 식은 f(x) 와 2f(x) − g(x) 의 극한값을 알 때 g(x) 를 그 둘로 나타낸 것이다.', '극한값이 각각 있으므로 따로 구해서 뺀다. 그림에서는 2 × 2 − 1 = 3 이다.'] }
      },
      cards: [
        { k: 'see', h: '따로 구해서 더해도 된다', f: C1SUM, ctl: { k: 'tabs', o: ['더하기', '곱하기'], v: 0 },
          t0: ['f(x) = x + 1, g(x) = ' + X2 + ' + 2 라 하자. x 가 1 로 다가갈 때 f(x) 는 2 를, g(x) 는 3 을 향한다.'],
          cap: function (v) { return v ? '곱한 함수 f(x)g(x) 는 2 × 3 = 6 을 향한다.' : '더한 함수 f(x) + g(x) 는 2 + 3 = 5 를 향한다.'; },
          t: ['두 함수가 각각 한 값으로 다가가면, 더하거나 곱한 함수도 그 값들을 더하거나 곱한 값으로 다가간다.'] },
        { k: 'rule', h: '함수의 극한에 대한 성질', f: C1AB(), cap: 'x 가 a 로 다가갈 때 f(x) 는 α 를, g(x) 는 β 를 향한다.',
          box: ['<span class="nbu">' + LM('a', 'f(x)') + ' = α, ' + LM('a', 'g(x)') + ' = β</span> <span class="nbu">(α, β 는 실수)일 때</span>', LM('a', 'cf(x)') + ' = cα  (c 는 상수)', LM('a', '{f(x) + g(x)}') + ' = α + β', LM('a', '{f(x) − g(x)}') + ' = α − β', LM('a', 'f(x)g(x)') + ' = αβ', LM('a', fr('f(x)', 'g(x)')) + ' = ' + fr('α', 'β') + '  (β ≠ 0)'],
          ex: ['α = 2, β = 3 이면 ' + LM('a', '{4f(x) − g(x)}') + ' = 4 × 2 − 3 = 5'],
          t: ['두 함수의 극한값이 <em>각각 있을 때만</em> 쓸 수 있다. x → a+, x → a−, x → ∞, x → −∞ 일 때도 똑같이 성립한다.'] },
        { k: 'see', h: '다항함수에 그대로 넣어도 되는 까닭', f: C1P3, t0: ['x → 3 일 때 다항함수 2' + X2 + ' − 5x + 1 의 극한을 조각내어 구해 본다. 쓰는 것은 ' + LM('3', 'x') + ' = 3 과 함수의 극한에 대한 성질뿐이다.'],
          t: [[LM('3', '(2' + X2 + ' − 5x + 1)') + ' =', '2' + LM('3', X2) + ' − 5' + LM('3', 'x') + ' + ' + LM('3', '1') + ' =', '2 × 3<sup>2</sup> − 5 × 3 + 1 = 4'], '끝의 식은 x 에 3 을 그대로 넣은 것과 같다. 다항함수 f(x) 는 언제나 이렇게 나누어 구할 수 있으므로', [LM('a', 'f(x)') + ' = f(a)'], '가 성립한다. 그래프로는 곡선이 끊기지 않고 점 (3, 4) 를 지난다는 뜻이다.'] },
        { k: 'walk', h: '음수를 넣을 때', q: LM('−2', '(2' + X2 + ' + 3x − 1)') + ' 의 값은?',
          steps: [['다항함수이므로 x 에 −2 를 그대로 넣는다. <span class="nbu">2 × (−2)<sup>2</sup> + 3 × (−2) − 1</span>', '음수를 넣을 때는 괄호로 묶는다.'], ['8 − 6 − 1 = 1', '(−2)<sup>2</sup> 은 4 다. −4 로 쓰지 않도록 한다.', C1P4]], a: '1' },
        { k: 'walk', h: '모르는 함수를 아는 식으로 나타내기', q: '두 함수 f(x), g(x) 에 대하여 ' + LM('1', 'f(x)') + ' = 2, ' + LM('1', '{2f(x) − g(x)}') + ' = 1 일 때, ' + LM('1', 'g(x)') + ' 의 값은?', f: C1PR(0), cap: '조건에 맞는 두 함수를 하나 골라 그린 것이다. 조건만 맞으면 어떤 함수라도 답은 같다.',
          steps: [['2f(x) − g(x) = h(x) 라 하면 g(x) = 2f(x) − h(x)', 'g(x) 의 극한값이 있는지는 아직 모른다. 그래서 극한값을 아는 f(x) 와 h(x) 로 g(x) 를 나타낸다.'], ['f(x) 와 h(x) 의 극한값이 각각 있으므로 함수의 극한에 대한 성질을 쓸 수 있다. <span class="nbu">' + LM('1', 'g(x)') + ' = 2' + LM('1', 'f(x)') + ' − ' + LM('1', 'h(x)') + '</span>', ''], ['2 × 2 − 1 = 3', '그림의 보기에서도 y = g(x) 의 그래프는 점 (1, 3) 을 지난다.', C1PR(1)]], a: '3' },
        { k: 'see', h: '나눗셈에는 조건이 하나 더 있다', f: C1QU, t0: [LM('1', fr('x + 3', X2 + ' + 1')) + ' 의 값을 구해 본다. 먼저 분모의 극한값이 0 인지 살핀다.'],
          t: ['x → 1 일 때 분모는 1<sup>2</sup> + 1 = 2 로 간다. 0 이 아니므로 분자와 분모의 극한값을 따로 구해 나누면 된다.', [LM('1', fr('x + 3', X2 + ' + 1')) + ' = ' + fr('1 + 3', '1 + 1') + ' = 2'], '분모의 극한값이 0 이면 이 성질을 쓸 수 없다. 0 으로 나눌 수 없기 때문이다. 그때는 식의 모양을 먼저 바꾼다.'] },
        { k: 'trap', h: '극한값이 없는데 나누어 구하는 실수', q: 'f(x) = ' + fr('1', 'x') + ' + x, g(x) = ' + fr('1', 'x') + ' 일 때, ' + LM('0', '{f(x) − g(x)}') + ' 의 값은?', f: C1BADP, ctl: { k: 'tabs', o: ['두 함수', '두 함수의 차'], v: 0 },
          cap: function (v) { return v ? 'x ≠ 0 에서 f(x) − g(x) = x 이다. 그래프는 직선 y = x 에서 원점만 빠진 모양이다.' : 'x 가 0 으로 다가갈 때 두 함수는 모두 발산한다.'; },
          bad: 'f(x) 도 g(x) 도 x = 0 에서 극한값이 없다. 없는 것끼리 뺀 것이니 f(x) − g(x) 의 극한값도 없다.', good: 'x ≠ 0 일 때 f(x) − g(x) = (' + fr('1', 'x') + ' + x) − ' + fr('1', 'x') + ' = x 이다. 따라서 ' + LM('0', '{f(x) − g(x)}') + ' = ' + LM('0', 'x') + ' = 0',
          t: ['함수의 극한에 대한 성질은 두 극한값이 <em>각각 있을 때</em> 쓰는 것이다. 없으면 나누어 구할 수 없을 뿐, 합이나 차의 극한값까지 없다는 뜻은 아니다. 식을 먼저 계산한 다음 극한을 살핀다.'] }
      ] },
    // ── 6. 0/0 꼴 ──
    { id: 'zero', n: '분자도 분모도 0 으로 갈 때', s: '0 을 만든 인수를 지운다', ty: ['zz', 'rat0', 'cubic0', 'rprod', 'infx'], chk: ['C1.zz', 'C1.rat0'],
      gist: { f: C1HOLE({ arr: 1, ef: 1 }), box: ['x → 1 일 때 ' + C1Q + ' = ' + fr('(x − 1)(x + 1)', 'x − 1') + ' = x + 1 → 2'], t: ['분자와 분모가 함께 0 으로 가는 <b>0/0 꼴</b>은 0 을 만드는 인수를 찾아 약분한 다음 수를 넣는다. x → 1 에서 x 는 1 이 아니므로 x − 1 로 약분해도 된다.', '근호가 있으면 가운데 부호만 바꾼 식을 분자와 분모에 함께 곱해 근호를 없앤다. 이것이 <b>유리화</b>다.'] },
      gk: {
        rat0: { f: C1Z3, box: ['(' + rt('x + 2') + ' − 2)(' + rt('x + 2') + ' + 2) = (x + 2) − 4 = x − 2'], t: ['0/0 꼴인데 근호가 있으면 <b>유리화</b>한다. 근호가 있는 쪽에서 가운데 부호만 바꾼 식을 분자와 분모에 함께 곱한다.', '근호가 사라지면 0 을 만들던 인수가 드러나 약분된다. 수는 그다음에 넣는다. 그림은 ' + LM('2', fr(rt('x + 2') + ' − 2', 'x − 2')) + ' = ' + fr('1', '4') + ' 이다.'] }
      },
      cards: [
        { k: 'see', h: '같은 0/0 인데 결과가 다르다', f: C1ZR, ctl: { k: 'tabs', o: ['1 에 수렴', '0 에 수렴', '발산'], v: 0 },
          t0: ['분자와 분모가 모두 0 에 한없이 가까워지는 극한을 <b>0/0 꼴</b>이라고 한다. 아래의 세 식은 모두 x → 0 일 때 0/0 꼴이다.'],
          cap: function (v) { return ['x ≠ 0 일 때 ' + fr('x', 'x') + ' = 1 이므로 ' + LM('0', fr('x', 'x')) + ' = 1', 'x ≠ 0 일 때 ' + fr(X2, 'x') + ' = x 이므로 ' + LM('0', fr(X2, 'x')) + ' = 0', 'x ≠ 0 일 때 ' + fr('x', X2) + ' = ' + fr('1', 'x') + ' 이므로 x → 0 일 때 발산한다.'][v]; },
          t: ['0/0 이라는 모양만 보고는 답을 알 수 없다. 값이 0 이라는 뜻도, 없다는 뜻도 아니다. <em>약분한 다음의 식</em>이 답을 정한다.'] },
        { k: 'see', h: '구멍을 만든 인수를 지운다', f: ['stack', [['c1cancel'], C1HOLE({ arr: 1, ef: 1 })]],
          t0: [LM('1', C1Q) + ' 에서 x = 1 을 넣으면 분자는 1 − 1 = 0, 분모도 1 − 1 = 0 이다.'],
          t: ['분자와 분모가 함께 0 이 되는 것은 둘 다 (x − 1) 을 인수로 갖기 때문이다. 그래프에 구멍을 만든 것도 이 인수다.', 'x → 1 에서 x 는 1 이 아니므로 x − 1 은 0 이 아니다. 그래서 약분해도 된다. 약분하고 남은 x + 1 에는 1 을 넣을 수 있다.'] },
        { k: 'rule', h: '약분할 인수는 정해져 있다', f: C1FG, cap: '두 다항함수의 그래프가 x = a 에서 함께 x축과 만난다. 이때 두 식은 모두 (x − a) 를 인수로 갖는다.',
          box: ['다항식 f(x), g(x) 에서 f(a) = 0, g(a) = 0 이면', 'f(x) = (x − a)<i>P</i>(x), g(x) = (x − a)Q(x)', LM('a', fr('f(x)', 'g(x)')) + ' = ' + LM('a', fr('<i>P</i>(x)', 'Q(x)')) + ' = ' + fr('<i>P</i>(a)', 'Q(a)') + '  (Q(a) ≠ 0)'],
          ex: [LM('3', fr(X2 + ' − 9', X2 + ' − 3x')) + ' = ' + LM('3', fr('(x − 3)(x + 3)', 'x(x − 3)')) + ' = ' + LM('3', fr('x + 3', 'x')) + ' = 2'],
          t: ['다항식에 a 를 넣어 0 이 되면 그 다항식은 (x − a) 로 나누어떨어진다. 이것이 <b>인수정리</b>다.', '그래서 분자와 분모가 다항식인 0/0 꼴은 x → a 일 때 늘 (x − a) 로 약분할 수 있다. 인수분해가 바로 보이지 않으면 (x − a) 로 나누는 조립제법을 쓴다.'] },
        { k: 'walk', h: '인수분해해서 약분하기', q: LM('2', fr(X2 + ' + x − 6', 'x − 2')) + ' 의 값은?',
          steps: [['x = 2 를 넣으면 분자는 4 + 2 − 6 = 0, 분모는 2 − 2 = 0', '0/0 꼴이다. 분자도 (x − 2) 를 인수로 갖는다는 신호다.'], [X2 + ' + x − 6 = (x − 2)(x + 3)', '곱해서 −6, 더해서 1 이 되는 두 수는 −2 와 3 이다.'], [fr('(x − 2)(x + 3)', 'x − 2') + ' = x + 3', 'x → 2 에서 x ≠ 2 이므로 (x − 2) 로 약분할 수 있다.'], [LM('2', '(x + 3)') + ' = 2 + 3 = 5', '그래프는 직선 y = x + 3 에서 점 (2, 5) 가 빠진 모양이다.', C1Z1]], a: '5' },
        { k: 'walk', h: '분자도 분모도 인수분해하기', q: LM('1', fr(X3 + ' − 1', X2 + ' − 1')) + ' 의 값은?',
          steps: [['x = 1 을 넣으면 분자도 0, 분모도 0 이다.', '0/0 꼴이므로 둘 다 (x − 1) 을 인수로 갖는다.'], [X3 + ' − 1 = (x − 1)(' + X2 + ' + x + 1), <span class="nbu">' + X2 + ' − 1 = (x − 1)(x + 1)</span>', '인수분해 공식 a<sup>3</sup> − b<sup>3</sup> = (a − b)(a<sup>2</sup> + ab + b<sup>2</sup>) 을 쓴다.'], [fr('(x − 1)(' + X2 + ' + x + 1)', '(x − 1)(x + 1)') + ' = ' + fr(X2 + ' + x + 1', 'x + 1'), 'x → 1 에서 x ≠ 1 이므로 약분할 수 있다.'], [LM('1', fr(X2 + ' + x + 1', 'x + 1')) + ' = ' + fr('1 + 1 + 1', '1 + 1') + ' = ' + fr('3', '2'), '분모의 극한값 2 가 0 이 아니므로 1 을 넣어 나눈다.', C1Z2]], a: fr('3', '2') },
        { k: 'walk', h: '분자에 근호가 있을 때', q: LM('2', fr(rt('x + 2') + ' − 2', 'x − 2')) + ' 의 값은?',
          steps: [['x = 2 를 넣으면 분자는 ' + rt('4') + ' − 2 = 0, 분모도 0 이다.', '0/0 꼴인데 인수분해할 것이 보이지 않는다. 근호가 있을 때는 <b>유리화</b>한다.'], ['분자와 분모에 ' + rt('x + 2') + ' + 2 를 곱한다. 분자는 <span class="nbu">(' + rt('x + 2') + ' − 2)(' + rt('x + 2') + ' + 2) =</span> <span class="nbu">(x + 2) − 4 = x − 2</span>', '가운데 부호만 바꾼 식을 곱하면 (A − B)(A + B) = A<sup>2</sup> − B<sup>2</sup> 이 되어 근호가 사라진다.'], [fr('x − 2', '(x − 2)(' + rt('x + 2') + ' + 2)') + ' = ' + fr('1', rt('x + 2') + ' + 2'), '분모는 곱을 풀지 않고 그대로 둔다. x ≠ 2 이므로 (x − 2) 로 약분할 수 있다.'], [LM('2', fr('1', rt('x + 2') + ' + 2')) + ' = ' + fr('1', '2 + 2') + ' = ' + fr('1', '4'), 'x 가 2 로 다가가면 ' + rt('x + 2') + ' 는 ' + rt('4') + ' = 2 로 간다.', C1Z3]], a: fr('1', '4') },
        { k: 'walk', h: '분모에 근호가 있을 때', q: LM('3', fr('x − 3', rt('x + 1') + ' − 2')) + ' 의 값은?',
          steps: [['x = 3 을 넣으면 분자는 0, 분모는 ' + rt('4') + ' − 2 = 0 이다.', '0/0 꼴이다. 이번에는 근호가 분모에 있다.'], ['분자와 분모에 ' + rt('x + 1') + ' + 2 를 곱한다. 분모는 <span class="nbu">(' + rt('x + 1') + ' − 2)(' + rt('x + 1') + ' + 2) =</span> <span class="nbu">(x + 1) − 4 = x − 3</span>', '근호가 있는 쪽을 유리화한다.'], [fr('(x − 3)(' + rt('x + 1') + ' + 2)', 'x − 3') + ' = ' + rt('x + 1') + ' + 2', 'x ≠ 3 이므로 (x − 3) 으로 약분할 수 있다.'], [LM('3', '(' + rt('x + 1') + ' + 2)') + ' = 2 + 2 = 4', '', C1Z4]], a: '4' },
        { k: 'trap', h: '한쪽에만 곱하는 실수', q: LM('0', fr(rt('x + 1') + ' − 1', 'x')) + ' 의 값은?', f: C1Z5,
          bad: '분자에 ' + rt('x + 1') + ' + 1 을 곱하면 (x + 1) − 1 = x 이다. 따라서 ' + fr('x', 'x') + ' = 1 이고 극한값은 1 이다.', good: '분자에 곱한 식은 분모에도 곱해야 분수의 값이 그대로다. ' + fr('x', 'x(' + rt('x + 1') + ' + 1)') + ' = ' + fr('1', rt('x + 1') + ' + 1') + ' 이므로 극한값은 ' + fr('1', '1 + 1') + ' = ' + fr('1', '2') + ' 이다.',
          t: ['그래프에서 빈 점의 y좌표를 보면 1 이 아니라 ' + fr('1', '2') + ' 이다. 유리화는 식의 <em>모양만</em> 바꾸는 일이다. 값이 달라졌다면 어딘가에서 한쪽만 곱한 것이다.'] }
      ] },
    // ── 7. ∞/∞ 꼴 ──
    { id: 'infr', n: '분자도 분모도 ∞ 로 갈 때', s: '가장 센 항만 남는다', ty: ['inf', 'fg'], chk: ['C1.inf'],
      gist: { f: C1DG(0), box: ['분자, 분모가 다항식이고 x → ∞ 일 때', '차수가 같으면 최고차항의 계수의 비', '분모의 차수가 더 크면 0', '분자의 차수가 더 크면 발산'],
        t: ['x 가 커질수록 차수가 낮은 항은 최고차항에 견주어 아주 작아진다. 그래서 가장 센 항끼리의 비만 남는다. 식으로는 분자와 분모를 <em>분모의 최고차항</em>으로 나눈다.', '그림은 ' + LM('∞', C1R) + ' = ' + fr('2', '1') + ' = 2 이다.'] },
      cards: [
        { k: 'see', h: '차수가 높을수록 훨씬 빨리 커진다', f: ['stack', [C1PWG, C1POW]],
          t0: ['x 가 커질 때 x, ' + X2 + ', ' + X3 + ' 이 얼마나 커지는지 그래프와 표로 견주어 본다.'],
          cap: 'x = 1000 일 때 ' + X2 + ' 은 x 의 1000배, ' + X3 + ' 은 ' + X2 + ' 의 1000배다.',
          t: ['x &gt; 1 에서 x 가 커질수록 차수가 높은 쪽이 훨씬 빨리 커지고, 그 차이는 한없이 벌어진다.', '그래서 x 가 아주 클 때 2' + X2 + ' + 3x 같은 식의 크기는 차수가 가장 높은 항 2' + X2 + ' 이 정한다. x = 1000 이면 2' + X2 + ' 은 2000000 인데 3x 는 3000 뿐이다.'] },
        { k: 'see', h: '가장 센 항만 남는다', f: ['stack', [C1DG(0), C1BIG]],
          t0: ['분자와 분모가 모두 한없이 커지는 극한을 <b>∞/∞ 꼴</b>이라고 한다. ' + LM('∞', C1R) + ' 도 그렇다. 항마다 큰 수를 넣어 본다.'],
          cap: '맨 아래 줄은 ' + C1R + ' 의 값을 소수점 아래 넷째 자리에서 반올림한 값이다.',
          t: ['x 가 커질수록 3x 는 2' + X2 + ' 에 견주어, 1 은 ' + X2 + ' 에 견주어 아주 작아진다. 그래서 값은 가장 센 항끼리의 비에 한없이 가까워진다.', [fr('2' + X2, X2) + ' = 2'], '표의 값 2.277, 2.030, 2.003 이 그렇게 2 로 다가가고, 그래프는 직선 y = 2 에 한없이 가까워진다.'] },
        { k: 'see', h: '식으로는 분모의 최고차항으로 나눈다', f: ['stack', [C1SMG, C1SMALL]],
          t0: [C1R + ' 의 분자와 분모를 분모의 최고차항 ' + X2 + ' 으로 각각 나눈다. x → ∞ 이므로 x ≠ 0 이고, 나누어도 된다.', [C1R + ' = ' + fr('2 + ' + fr('3', 'x'), '1 + ' + fr('1', X2))], '나누고 나니 x 가 작은 분수의 분모에만 남았다. 그 두 항에 큰 수를 넣어 본다.'],
          t: ['x 가 한없이 커지면 ' + fr('3', 'x') + ' 과 ' + fr('1', X2) + ' 은 0 에 한없이 가까워진다. 따라서', [LM('∞', C1R) + ' = ' + fr('2 + 0', '1 + 0') + ' = 2']] },
        { k: 'rule', h: '차수를 견주면 답이 보인다', f: function (v) { return ['stack', [C1DG(v), C1DEG(v)]]; }, ctl: { k: 'tabs', o: ['차수가 같다', '분모가 높다', '분자가 높다'], v: 0 },
          cap: function (v) { return ['분자와 분모가 모두 이차식이다. 최고차항의 계수의 비 ' + fr('2', '1') + ' = 2 에 수렴한다.', '분모의 차수가 더 크다. 분모가 훨씬 빨리 커져서 0 에 수렴한다.', '분자의 차수가 더 크다. 분자가 훨씬 빨리 커져서 한없이 커진다. 발산한다.'][v] + ' 표의 값은 소수점 아래 넷째 자리에서 반올림한 값이다.'; },
          box: ['분자, 분모가 다항식이고 x → ∞ 또는 x → −∞ 일 때', '차수가 같으면 최고차항의 계수의 비', '분모의 차수가 더 크면 0', '분자의 차수가 더 크면 발산'],
          t: ['위와 아래 가운데 어느 쪽이 더 빨리 커지는지를 보는 것이다. 빠르기가 같으면 비가 남고, 아래가 빠르면 0 으로 눌리고, 위가 빠르면 한없이 커진다.'] },
        { k: 'walk', h: '분모의 최고차항으로 나누기', q: LM('∞', fr('−' + X2 + ' + 2x + 5', '4' + X2 + ' − 2x + 2')) + ' 의 값은?',
          steps: [['분자와 분모를 분모의 최고차항 ' + X2 + ' 으로 각각 나눈다. ' + fr('−1 + ' + fr('2', 'x') + ' + ' + fr('5', X2), '4 − ' + fr('2', 'x') + ' + ' + fr('2', X2)), '∞/∞ 꼴이다. 차수가 낮은 항들이 0 으로 가도록 모양을 바꾼다.'], ['x → ∞ 일 때 ' + fr('2', 'x') + ', ' + fr('5', X2) + ', ' + fr('2', X2) + ' 는 모두 0 에 한없이 가까워진다.', ''], [fr('−1 + 0 + 0', '4 − 0 + 0') + ' = −' + fr('1', '4'), '최고차항의 계수의 비 ' + fr('−1', '4') + ' 과 같다. 그래프는 직선 y = −' + fr('1', '4') + ' 에 한없이 가까워진다.', C1W1]], a: '−' + fr('1', '4') },
        { k: 'walk', h: '근호 속의 ' + X2, q: LM('∞', fr(rt('4' + X2 + ' + 1'), 'x + 1')) + ' 의 값은?',
          steps: [['분자와 분모를 x 로 각각 나눈다. 분모는 1 + ' + fr('1', 'x'), '근호 속이 이차식이면 근호 전체는 x 의 일차식처럼 커진다. 그래서 분모의 최고차항 x 로 나눈다.'], ['x &gt; 0 이면 x = ' + rt(X2) + ' 이므로 <span class="nbu">' + fr(rt('4' + X2 + ' + 1'), 'x') + ' = ' + rt(fr('4' + X2 + ' + 1', X2)) + ' = ' + rt('4 + ' + fr('1', X2)) + '</span>', 'x → ∞ 이므로 x 를 양수로 보아도 된다. x 가 근호 안으로 들어가면 ' + X2 + ' 이 된다.'], [fr(rt('4 + 0'), '1 + 0') + ' = 2', 'x → ∞ 일 때 ' + fr('1', X2) + ' 도 ' + fr('1', 'x') + ' 도 0 에 한없이 가까워진다.', C1W2]], a: '2' },
        { k: 'see', h: 'x → −∞ 이면 부호가 달라진다', f: C1W3, ctl: { k: 'tabs', o: ['x → ∞', 'x → −∞'], v: 0 },
          t0: ['함수 ' + fr(rt(X2 + ' + 1'), 'x') + ' 은 양 끝에서 서로 다른 값에 수렴한다. 근호는 언제나 0 이상인데 분모 x 의 부호가 바뀌기 때문이다.'],
          cap: function (v) { return v ? 'x &lt; 0 이면 x = −' + rt(X2) + ' 이므로 ' + fr(rt(X2 + ' + 1'), 'x') + ' = −' + rt('1 + ' + fr('1', X2)) + ' 이고, 극한값은 −1 이다.' : 'x &gt; 0 이면 x = ' + rt(X2) + ' 이므로 ' + fr(rt(X2 + ' + 1'), 'x') + ' = ' + rt('1 + ' + fr('1', X2)) + ' 이고, 극한값은 1 이다.'; },
          t: ['x → −∞ 인 극한이 어려우면 x = −t 로 바꾼다. x → −∞ 이면 t → ∞ 이므로 양수 t 의 식으로 계산할 수 있다.', ['x = −t 일 때 ' + fr(rt(X2 + ' + 1'), 'x') + ' = ' + fr(rt('t<sup>2</sup> + 1'), '−t') + ' = −' + rt('1 + ' + fr('1', 't<sup>2</sup>'))]] },
        { k: 'trap', h: rt(X2) + ' 을 늘 x 로 쓰는 실수', q: LM('−∞', fr(rt('4' + X2 + ' + 1'), 'x + 1')) + ' 의 값은?', f: C1W4, cap: '푸른 선 y = ' + rt(X2) + ' 은 x &lt; 0 에서 붉은 점선 y = x 와 다르다. x &lt; 0 이면 ' + rt(X2) + ' = −x 이다.',
          bad: 'x = ' + rt(X2) + ' 을 써서 분자와 분모를 x 로 나누면 ' + fr(rt('4 + ' + fr('1', X2)), '1 + ' + fr('1', 'x')) + ' 이므로 극한값은 2 다.', good: 'x = −t 로 놓으면 x → −∞ 일 때 t → ∞ 이다. <span class="nbu">' + fr(rt('4t<sup>2</sup> + 1'), '−t + 1') + ' = ' + fr(rt('4 + ' + fr('1', 't<sup>2</sup>')), '−1 + ' + fr('1', 't')) + '</span> 이므로 극한값은 ' + fr('2', '−1') + ' = −2 이다.',
          t: ['x 가 음수이면 분모 x + 1 은 x &lt; −1 에서 음수이고 분자는 양수다. 값이 양수 2 로 갈 수 없다는 것만 살펴도 실수를 찾을 수 있다.'] }
      ] },
    // ── 8. ∞ − ∞ 꼴, ∞ × 0 꼴 ──
    { id: 'diff', n: '∞ − ∞ 꼴, ∞ × 0 꼴', s: '빼거나 곱하기 전에 모양부터', ty: ['rt', 'rtab'], chk: ['C1.rt'],
      gist: { f: C1D(0), box: ['(' + rt(X2 + ' + 2x') + ' − x)(' + rt(X2 + ' + 2x') + ' + x) = 2x', '<span class="nbu">x → ∞ 일 때</span> <span class="nbu">' + rt(X2 + ' + 2x') + ' − x =</span> <span class="nbu">' + fr('2x', rt(X2 + ' + 2x') + ' + x') + ' → 1</span>'],
        t: ['∞ − ∞ 꼴은 이대로는 값을 알 수 없다. 근호가 있으면 분모가 1 인 분수로 보고 <b>유리화</b>해서 ∞/∞ 꼴로 바꾼다. 다항식이면 최고차항으로 묶는다.', '∞ × 0 꼴은 통분하거나 유리화해서 0/0 꼴이나 ∞/∞ 꼴로 바꾼다.'] },
      cards: [
        { k: 'see', h: '같은 ∞ − ∞ 인데 결과가 다르다', f: function (v) { return ['stack', [C1D(v), C1TB('차', [['0.95445', '0.99505', '0.99950'], ['3', '3', '3'], ['90', '9900', '999000']][v], ['1', '3', '∞'][v], 34)]]; }, ctl: { k: 'tabs', o: ['1 에 수렴', '3 에 수렴', '발산'], v: 0 },
          t0: ['한없이 커지는 두 식의 차를 살피는 극한을 <b>∞ − ∞ 꼴</b>이라고 한다. 두 식이 얼마나 비슷한 빠르기로 커지는지에 따라 결과가 달라진다.'],
          cap: function (v) { return [LM('∞', '(' + rt(X2 + ' + 2x') + ' − x)') + ' = 1. 표의 값은 소수점 아래 여섯째 자리에서 반올림한 값이다.', LM('∞', '{(x + 3) − x}') + ' = 3. 두 식의 차는 늘 3 이다.', LM('∞', '(' + X2 + ' − x)') + ' = ∞. ' + X2 + ' 이 x 보다 훨씬 빨리 커진다.'][v]; },
          t: ['∞ 는 수가 아니므로 ∞ − ∞ = 0 처럼 계산할 수 없다. 식의 모양을 바꾼 다음에 판단한다.'] },
        { k: 'see', h: '다항식은 최고차항으로 묶는다', f: ['stack', [C1D3, C1TB(X2.replace(/<sup>2<\/sup>/, '^2') + ' − 3x', ['70', '9700', '997000'], '∞', 58)]],
          t0: [LM('∞', '(' + X2 + ' − 3x)') + ' 를 살핀다. ' + X2 + ' 도 3x 도 한없이 커진다. 최고차항 ' + X2 + ' 으로 묶으면 곱의 모양이 된다.', [X2 + ' − 3x = ' + X2 + '(1 − ' + fr('3', 'x') + ')']],
          t: ['x → ∞ 일 때 괄호 안은 1 에 한없이 가까워지고 ' + X2 + ' 은 한없이 커진다. 그래서 곱도 한없이 커진다.', [LM('∞', '(' + X2 + ' − 3x)') + ' = ∞'], '차수가 다른 항의 차에서는 차수가 가장 높은 항이 이긴다.'] },
        { k: 'walk', h: '근호가 있으면 유리화', q: LM('∞', '(' + rt(X2 + ' + 2x') + ' − x)') + ' 의 값은?',
          steps: [['분모가 1 인 분수로 보고, 분자와 분모에 ' + rt(X2 + ' + 2x') + ' + x 를 곱한다.', '∞ − ∞ 꼴에 근호가 있으면 유리화한다.'], ['분자는 <span class="nbu">(' + rt(X2 + ' + 2x') + ' − x)(' + rt(X2 + ' + 2x') + ' + x) =</span> <span class="nbu">(' + X2 + ' + 2x) − ' + X2 + ' = 2x</span>', '(A − B)(A + B) = A<sup>2</sup> − B<sup>2</sup> 이다.'], [rt(X2 + ' + 2x') + ' − x = ' + fr('2x', rt(X2 + ' + 2x') + ' + x') + ' = ' + fr('2', rt('1 + ' + fr('2', 'x')) + ' + 1'), '∞/∞ 꼴이 되었으므로 분자와 분모를 x 로 나눈다. x &gt; 0 일 때 x = ' + rt(X2) + ' 이다.'], [fr('2', rt('1 + 0') + ' + 1') + ' = ' + fr('2', '2') + ' = 1', 'x → ∞ 일 때 ' + fr('2', 'x') + ' 는 0 에 한없이 가까워진다. 그래프는 직선 y = 1 에 한없이 가까워진다.', C1D(0)]], a: '1' },
        { k: 'walk', h: '∞ × 0 꼴은 통분한다', q: LM('0', fr('1', 'x') + '(' + fr('1', 'x + 1') + ' − 1)') + ' 의 값은?',
          steps: [['x → 0 일 때 ' + fr('1', 'x') + ' 의 절댓값은 한없이 커지고, 괄호 안은 ' + fr('1', '1') + ' − 1 = 0 으로 간다.', '이런 모양을 <b>∞ × 0 꼴</b>이라고 한다. 이대로는 값을 알 수 없다.'], ['괄호 안을 통분한다. ' + fr('1', 'x + 1') + ' − 1 = ' + fr('1 − (x + 1)', 'x + 1') + ' = ' + fr('−x', 'x + 1'), ''], [fr('1', 'x') + ' × ' + fr('−x', 'x + 1') + ' = −' + fr('1', 'x + 1'), 'x → 0 에서 x ≠ 0 이므로 x 로 약분할 수 있다.'], [LM('0', '(−' + fr('1', 'x + 1') + ')') + ' = −' + fr('1', '0 + 1') + ' = −1', '그래프에서 빈 점은 (0, −1) 이다.', C1D4]], a: '−1' },
        { k: 'rule', h: '바로 알 수 없는 4가지 꼴', f: C1F4, ctl: { k: 'tabs', o: ['0/0', '∞/∞', '∞ − ∞', '∞ × 0'], v: 0 },
          cap: function (v) { return [LM('1', C1Q) + ' = 2. 약분해서 구했다.', LM('∞', C1R) + ' = 2. 분모의 최고차항으로 나누어 구했다.', LM('∞', '(' + rt(X2 + ' + 2x') + ' − x)') + ' = 1. 유리화해서 구했다.', LM('0', fr('1', 'x') + '(' + fr('1', 'x + 1') + ' − 1)') + ' = −1. 통분해서 구했다.'][v]; },
          rh: ['꼴', '모양을 바꾸는 방법'], rows: [['0/0', '인수분해해서 약분한다.<br>근호가 있으면 유리화한다.'], ['∞/∞', '분모의 최고차항으로 나눈다.'], ['∞ − ∞', '최고차항으로 묶는다.<br>근호가 있으면 유리화한다.'], ['∞ × 0', '통분하거나 유리화해서<br>다른 꼴로 바꾼다.']],
          t: ['4가지 꼴은 “답이 없다”는 뜻이 아니라 “아직 모른다”는 뜻이다. 모양을 바꾸면 수렴하는지 발산하는지 드러난다.'] },
        { k: 'trap', h: '∞ 를 수처럼 계산하는 실수', q: LM('∞', fr('3x + 1', X2 + ' + 1')) + ' 의 값은?', f: C1DG(1),
          bad: '분자도 ∞ 로 가고 분모도 ∞ 로 간다. 같은 것끼리 나누었으니 ∞/∞ = 1 이다.', good: '분자와 분모를 ' + X2 + ' 으로 나누면 ' + fr(fr('3', 'x') + ' + ' + fr('1', X2), '1 + ' + fr('1', X2)) + ' 이므로 극한값은 ' + fr('0 + 0', '1 + 0') + ' = 0 이다.',
          t: ['둘 다 한없이 커져도 커지는 빠르기가 다르다. ' + X2 + ' + 1 이 3x + 1 보다 훨씬 빨리 커지므로 분수는 0 으로 눌린다.', '∞ − ∞ = 0, ∞ × 0 = 0 도 모두 틀린 계산이다. ∞ 는 수가 아니다.'] }
      ] },
    // ── 9. 미정계수의 결정 ──
    { id: 'coef', n: '극한값으로 상수 정하기', s: '값이 남으려면 0 끼리 만나야 한다', ty: ['ab', 'rtb'], chk: ['C1.ab'],
      gist: { f: C1AB1(1), box: [LM('a', fr('f(x)', 'g(x)')) + ' = α (α 는 실수)이고 ' + LM('a', 'g(x)') + ' = 0 이면', LM('a', 'f(x)') + ' = 0'],
        t: ['분모가 0 으로 가는데 극한값이 있으면 분자도 0 으로 간다. 이 사실로 식 하나를 얻는다.', '그 식으로 문자를 하나 줄이고, 약분하고 남은 식의 극한값으로 식을 하나 더 얻는다. 그림은 ' + LM('1', fr(X2 + ' + ax + b', 'x − 1')) + ' = 3 에서 a = 1, b = −2 인 경우다.'] },
      cards: [
        { k: 'hook', h: '분자의 끝에 붙은 −2 하나', f: function (v) { return ['stack', [C1AB1(v), ['tbl', { cn: 'x', cols: ['1.1', '1.01', '1.001'], to: '1', lw: 40, cw: 68, tw: 32, rows: v ? [{ n: '분모', v: ['0.1', '0.01', '0.001'], to: '0' }, { n: '분자', v: ['0.31', '0.0301', '0.003001'], to: '0' }, { n: '값', v: ['3.1', '3.01', '3.001'], to: '3', hl: 1, sep: 1 }] : [{ n: '분모', v: ['0.1', '0.01', '0.001'], to: '0' }, { n: '분자', v: ['2.31', '2.0301', '2.003001'], to: '2' }, { n: '값', v: ['23.1', '203.01', '2003.001'], to: '∞', hl: 1, sep: 1 }] }]]]; }, ctl: { k: 'tabs', o: ['분자 → 2', '분자 → 0'], v: 0 },
          t0: ['분모가 x − 1 로 같고 분자만 조금 다른 두 함수가 있다. x → 1 일 때 분모는 둘 다 0 으로 간다.'],
          cap: function (v) { return v ? '분자도 0 으로 가면 값이 남을 수 있다. 여기서는 3 에 수렴한다.' : '분자가 0 이 아닌 2 로 가면 2 를 0 에 가까운 수로 나누는 셈이다. 함숫값의 절댓값이 한없이 커져서 발산한다.'; },
          t: ['극한값이 남아 있다면 분자도 0 으로 간 것이다. <em><span class="nbu">0 끼리</span> 만나야 값이 남는다.</em>'] },
        { k: 'rule', h: '0 으로 가는 분모, 살아남은 극한값', f: C1FG, cap: '분모 g(x) 가 x = a 에서 0 이면, 극한값이 있기 위해서는 분자 f(x) 도 x = a 에서 0 이어야 한다.',
          box: [LM('a', fr('f(x)', 'g(x)')) + ' = α (α 는 실수)일 때', NO('①') + '<span class="nbu">' + LM('a', 'g(x)') + ' = 0 이면</span> <span class="nbu">' + LM('a', 'f(x)') + ' = 0</span>', NO('②') + '<span class="nbu">α ≠ 0 이고 ' + LM('a', 'f(x)') + ' = 0 이면</span> <span class="nbu">' + LM('a', 'g(x)') + ' = 0</span>'],
          ex: [LM('1', fr(X2 + ' + ax + b', 'x − 1')) + ' = 3 이면 ' + LM('1', '(' + X2 + ' + ax + b)') + ' = 0, 곧 1 + a + b = 0'],
          t: ['①의 까닭은 함수의 극한에 대한 성질에 있다. f(x) 는 ' + fr('f(x)', 'g(x)') + ' 와 g(x) 의 곱이고 두 식의 극한값이 각각 있으므로', [LM('a', 'f(x)') + ' = ' + LM('a', '{' + fr('f(x)', 'g(x)') + ' × g(x)}') + ' = α × 0 = 0'], '②는 g(x) = f(x) ÷ ' + fr('f(x)', 'g(x)') + ' 로 보면 된다. 나누는 식의 극한값 α 가 0 이 아니어야 하므로 α ≠ 0 이라는 조건이 붙는다.'] },
        { k: 'walk', h: '조건을 2번 써서 상수 2개를 정한다', q: LM('1', fr(X2 + ' + ax + b', 'x − 1')) + ' = 3 일 때, <span class="nbu">상수 a, b 의</span> 값은?',
          steps: [['x → 1 일 때 <span class="nbu">(분모) → 0 이고</span> 극한값이 있으므로 <span class="nbu">(분자) → 0 이다.</span> <span class="nbu">1 + a + b = 0</span>', '분자는 다항식이라 x = 1 을 그대로 넣는다.'], ['b = −a − 1 을 분자에 넣고 인수분해한다. <span class="nbu">' + X2 + ' + ax − a − 1 =</span> <span class="nbu">(x − 1)(x + a + 1)</span>', '분자는 x = 1 에서 0 이므로 반드시 (x − 1) 을 인수로 갖는다. 곱해서 상수항 −a − 1 이 되도록 남은 인수를 정한다.'], [LM('1', fr('(x − 1)(x + a + 1)', 'x − 1')) + ' = ' + LM('1', '(x + a + 1)') + ' = a + 2', 'x ≠ 1 이므로 약분할 수 있다.'], ['a + 2 = 3 이므로 a = 1, b = −a − 1 = −2', '그래프는 직선 y = x + 2 에서 점 (1, 3) 이 빠진 모양이다.', C1AB1(1)]], a: 'a = 1, b = −2' },
        { k: 'walk', h: '근호 속의 상수 정하기', q: LM('2', fr(rt('x + a') + ' − 2', 'x − 2')) + ' = b 일 때, 상수 a, b 의 값은?',
          steps: [['x → 2 일 때 <span class="nbu">(분모) → 0 이고</span> 극한값이 있으므로 <span class="nbu">(분자) → 0 이다.</span> <span class="nbu">' + rt('2 + a') + ' − 2 = 0</span>', '극한값이 실수 b 라고 했으므로 이 조건을 쓸 수 있다.'], [rt('2 + a') + ' = 2 에서 2 + a = 4 이므로 a = 2', ''], ['분자와 분모에 ' + rt('x + 2') + ' + 2 를 곱하면 ' + fr('(x + 2) − 4', '(x − 2)(' + rt('x + 2') + ' + 2)') + ' = ' + fr('1', rt('x + 2') + ' + 2'), 'a = 2 를 넣은 식은 0/0 꼴이고 근호가 있으므로 유리화한다.'], ['b = ' + fr('1', '2 + 2') + ' = ' + fr('1', '4'), '', C1Z3]], a: 'a = 2, b = ' + fr('1', '4') },
        { k: 'walk', h: '분자가 0 으로 갈 때', q: LM('1', fr('x − 1', X2 + ' + ax + b')) + ' = ' + fr('1', '3') + ' 일 때, <span class="nbu">상수 a, b 의</span> 값은?',
          steps: [['x → 1 일 때 <span class="nbu">(분자) → 0 이고</span> 극한값 ' + fr('1', '3') + ' 이 0 이 아니므로 <span class="nbu">(분모) → 0 이다.</span> <span class="nbu">1 + a + b = 0</span>', '분모가 0 이 아닌 수로 간다면 극한값은 0 이 되어야 한다.'], ['b = −a − 1 을 분모에 넣고 인수분해한다. <span class="nbu">' + X2 + ' + ax − a − 1 =</span> <span class="nbu">(x − 1)(x + a + 1)</span>', ''], [LM('1', fr('x − 1', '(x − 1)(x + a + 1)')) + ' = ' + LM('1', fr('1', 'x + a + 1')) + ' = ' + fr('1', 'a + 2'), 'x ≠ 1 이므로 약분할 수 있다.'], [fr('1', 'a + 2') + ' = ' + fr('1', '3') + ' 에서 a = 1, b = −2', '', C1C3]], a: 'a = 1, b = −2' },
        { k: 'see', h: '극한값이 0 이면 말할 수 없다', f: C1AL,
          t0: ['<span class="nbu">(분자) → 0 이면</span> <span class="nbu">(분모) → 0 이라고</span> 하려면 극한값이 0 이 아니어야 한다. 이 조건을 빼면 어떻게 되는지 보자.'],
          cap: 'x → 1 일 때 분자 x − 1 은 0 으로 가지만 분모 x + 1 은 2 로 간다. 극한값은 ' + fr('0', '2') + ' = 0 이다.',
          t: [LM('1', fr('x − 1', 'x + 1')) + ' = 0 처럼 극한값이 0 이면 분자만 0 으로 가도 된다. 그래서 분자가 0 으로 가는 문제에서는 극한값이 0 이 아닌지 먼저 확인한다.', '반대로 분모가 0 으로 가는 경우에는 이런 조건이 필요 없다. 극한값이 있기만 하면 분자도 0 으로 간다.'] },
        { k: 'trap', h: '분자가 0 으로 간다고만 쓰고 멈추는 실수', q: LM('1', fr(X2 + ' + ax + b', 'x − 1')) + ' = 3 일 때, <span class="nbu">상수 a, b 의</span> 값은?', f: C1FAM, cap: '1 + a + b = 0 을 만족시키는 식은 여럿이다. a 의 값에 따라 빈 점의 y좌표 a + 2 가 달라진다. 빈 점의 y좌표가 3 인 것은 a = 1 일 때뿐이다.',
          bad: '분자가 0 으로 가므로 1 + a + b = 0 이다. 문자가 둘인데 식이 하나라 더 풀 수 없다.', good: '조건은 하나 더 있다. b = −a − 1 을 넣고 약분하면 x + a + 1 이 남고, 그 극한값 a + 2 가 3 과 같다. 따라서 a = 1, b = −2 이다.',
          t: ['“분자도 0 으로 간다”는 극한값이 <em>있다</em>는 사실만 쓴 것이다. 극한값이 <em>얼마인지</em>는 아직 쓰지 않았다. 둘을 다 써야 문자 둘이 정해진다.'] }
      ] },
    // ── 10. 다항함수의 결정 ──
    { id: 'poly', n: '극한으로 다항함수 정하기', s: '차수, 계수, 인수를 차례로', ty: ['fpoly'], chk: ['C1.fpoly'],
      gist: { f: C1PQ, box: ['f(x) 가 다항함수일 때', LM('∞', fr('f(x)', X2)) + ' = 2 이면 f(x) 는 이차함수이고 ' + X2 + ' 의 계수는 2', LM('1', fr('f(x)', 'x − 1')) + ' = 6 이면 f(1) = 0'],
        t: ['x → ∞ 의 조건은 차수와 최고차항의 계수를, 분모가 0 으로 가는 조건은 인수를 알려 준다.', '위의 두 조건이면 f(x) = 2(x − 1)(x + c) 로 놓을 수 있다. 약분하고 남은 식의 극한값 6 으로 상수 c 를 정하면 f(x) = 2(x − 1)(x + 2) 이다.'] },
      cards: [
        { k: 'see', h: 'x → ∞ 의 조건은 차수를 알려 준다', f: C1PD, ctl: { k: 'tabs', o: ['일차식', '이차식', '삼차식'], v: 0 },
          t0: ['다항식 f(x) 를 ' + X2 + ' 으로 나누고 x 를 한없이 크게 해 본다. f(x) 의 차수에 따라 결과가 갈린다.'],
          cap: function (v) { return ['f(x) = 3x + 1 이면 ' + LM('∞', fr('f(x)', X2)) + ' = 0', 'f(x) = 2' + X2 + ' + 3x 이면 ' + LM('∞', fr('f(x)', X2)) + ' = 2', 'f(x) = ' + X3 + ' 이면 ' + LM('∞', fr('f(x)', X2)) + ' = ∞'][v]; },
          t: ['0 이 아닌 값에 수렴하는 것은 차수가 같을 때뿐이고, 그 값은 ' + X2 + ' 의 계수다. 그래서 ' + LM('∞', fr('f(x)', X2)) + ' = 2 라는 조건 하나로 f(x) 가 이차함수이고 ' + X2 + ' 의 계수가 2 임을 알 수 있다.'] },
        { k: 'see', h: 'x → a 의 조건은 인수를 알려 준다', f: C1PN, ctl: { k: 'tabs', o: ['y = f(x)', '나눈 함수'], v: 0 },
          t0: ['다항함수 f(x) 가 ' + LM('1', fr('f(x)', 'x − 1')) + ' = 6 을 만족시킨다고 하자. <span class="nbu">(분모) → 0 이고</span> 극한값이 있으므로 <span class="nbu">(분자) → 0,</span> 곧 f(1) = 0 이다.'],
          cap: function (v) { return v ? 'f(x) 를 x − 1 로 나눈 함수는 직선 y = 2x + 4 에서 점 (1, 6) 이 빠진 모양이다. 빈 점의 y좌표가 극한값 6 이다.' : 'f(1) = 0 이므로 그래프는 점 (1, 0) 을 지난다. 그림은 f(x) = 2(x − 1)(x + 2) 이다.'; },
          t: ['f(1) = 0 이면 f(x) 는 (x − 1) 을 인수로 갖는다. f(x) = (x − 1)Q(x) 로 놓으면 극한값은 약분하고 남은 Q(1) 이다. 그림에서 Q(x) = 2(x + 2) 이고 Q(1) = 6 이다.'] },
        { k: 'rule', h: '조건 하나가 식 하나를 준다', f: function (v) { return v ? C1PN(1) : C1PD(1); }, ctl: { k: 'tabs', o: ['x → ∞ 의 조건', 'x → a 의 조건'], v: 0 },
          cap: function (v) { return v ? 'f(x) = 2(x − 1)(x + 2) 를 x − 1 로 나눈 함수. x → 1 일 때 6 에 수렴한다.' : 'f(x) = 2' + X2 + ' + 3x 를 ' + X2 + ' 으로 나눈 함수. x → ∞ 일 때 2 에 수렴한다.'; },
          box: ['f(x) 가 다항함수, n 이 자연수, p, q 가 실수일 때', NO('①') + '<span class="nbu">' + LM('∞', fr('f(x)', 'x<sup>n</sup>')) + ' = p (p ≠ 0)이면</span> <span class="nbu">f(x) 는 n차함수,</span> <span class="nbu">최고차항의 계수는 p</span>', NO('②') + '<span class="nbu">' + LM('a', fr('f(x)', 'x − a')) + ' = q 이면</span> <span class="nbu">f(a) = 0 이고</span> <span class="nbu">f(x) = (x − a)Q(x), Q(a) = q</span>'],
          ex: [LM('∞', fr('f(x)', X3)) + ' = 4 이면 f(x) 는 최고차항의 계수가 4 인 삼차함수'],
          t: ['①로 차수와 최고차항의 계수를, ②로 인수를 정하고, 남은 상수는 ②의 극한값으로 구한다.'] },
        { k: 'walk', h: '두 조건으로 이차함수 정하기', q: '다항함수 f(x) 가 ' + LM('∞', fr('f(x)', X2)) + ' = 2, ' + LM('1', fr('f(x)', 'x − 1')) + ' = 6 을 만족시킬 때, f(2) 의 값은?',
          steps: [['첫째 조건에서 f(x) 는 최고차항의 계수가 2 인 이차함수이다.', '0 이 아닌 값 2 에 수렴하므로 분자와 분모의 차수가 같다.'], ['둘째 조건에서 <span class="nbu">(분모) → 0 이므로</span> f(1) = 0', '그래서 f(x) 는 (x − 1) 을 인수로 갖는다.'], ['f(x) = 2(x − 1)(x + c) 로 놓으면 <span class="nbu">' + LM('1', fr('2(x − 1)(x + c)', 'x − 1')) + ' = 2(1 + c) = 6</span> 에서 c = 2', 'c 는 상수다. (x − 1) 을 약분하고 1 을 넣는다.'], ['f(x) = 2(x − 1)(x + 2) 이므로 f(2) = 2 × 1 × 4 = 8', '', C1PQ]], a: '8' },
        { k: 'walk', h: X3 + ' 을 뺀 식이 나올 때', q: '다항함수 f(x) 가 ' + LM('∞', fr('f(x) − ' + X3, X2)) + ' = 1, ' + LM('0', fr('f(x)', 'x')) + ' = 2 를 만족시킬 때, f(1) 의 값은?',
          steps: [['첫째 조건에서 f(x) − ' + X3 + ' 은 최고차항이 ' + X2 + ' 인 이차식이다. <span class="nbu">f(x) = ' + X3 + ' + ' + X2 + ' + px + q</span>', '0 이 아닌 1 에 수렴하므로 분자는 이차식이고 ' + X2 + ' 의 계수가 1 이다. p, q 는 상수다.'], ['둘째 조건에서 <span class="nbu">(분모) → 0 이므로</span> f(0) = 0 이고 q = 0', ''], [LM('0', fr(X3 + ' + ' + X2 + ' + px', 'x')) + ' = ' + LM('0', '(' + X2 + ' + x + p)') + ' = p 이므로 p = 2', 'x ≠ 0 이므로 x 로 약분할 수 있다.'], ['f(x) = ' + X3 + ' + ' + X2 + ' + 2x 이므로 f(1) = 1 + 1 + 2 = 4', '', C1P5]], a: '4' },
        { k: 'trap', h: '최고차항의 계수를 빠뜨리는 실수', q: '다항함수 f(x) 가 ' + LM('∞', fr('f(x)', X2)) + ' = 2, ' + LM('1', fr('f(x)', 'x − 1')) + ' = 6 을 만족시킬 때, f(x) 를 구하시오.', f: C1PT, cap: '두 그래프 모두 점 (1, 0) 을 지난다. 그러나 ' + X2 + ' 의 계수가 2 인 것은 푸른 곡선뿐이다.',
          bad: 'f(1) = 0 이므로 f(x) = (x − 1)(x + c) 로 놓는다. 1 + c = 6 에서 c = 5 이므로 f(x) = (x − 1)(x + 5) 이다.', good: X2 + ' 의 계수가 2 이므로 f(x) = 2(x − 1)(x + c) 로 놓는다. 2(1 + c) = 6 에서 c = 2 이므로 f(x) = 2(x − 1)(x + 2) 이다.',
          t: ['(x − 1)(x + 5) 는 둘째 조건에는 맞지만 ' + X2 + ' 으로 나눈 극한값이 1 이라 첫째 조건에 어긋난다. 구한 식을 두 조건에 다시 넣어 확인하면 바로 찾을 수 있다.'] }
      ] },
    // ── 11. 대소 관계와 활용 ──
    { id: 'sand', n: '극한의 대소 관계와 활용', s: '사이에 끼면 따라간다', ty: ['squeeze', 'squeeze2'], chk: ['C1.squeeze'],
      gist: { f: C1SQZ, box: ['<span class="nbu">a 에 가까운 모든 x 에서</span> <span class="nbu">f(x) ≤ h(x) ≤ g(x) 이고</span>', LM('a', 'f(x)') + ' = ' + LM('a', 'g(x)') + ' = α <span class="nbu">(α 는 실수)이면</span>', LM('a', 'h(x)') + ' = α'],
        t: ['가운데 낀 함수 h(x) 의 식은 몰라도 된다. 위아래의 두 함수가 같은 값 α 를 향하면 그 사이의 함수도 α 를 향한다. x → ∞ 나 x → −∞ 일 때도 똑같다.', '부등식의 각 변을 같은 양수로 나누어 구하려는 식을 가운데에 만든 다음, 양 끝의 극한값을 구한다.'] },
      cards: [
        { k: 'see', h: '위아래 벽 사이에 낀 함수', f: C1SQZ,
          t0: ['붉은 곡선 y = h(x) 의 식은 모른다. 다만 늘 y = f(x) 와 y = g(x) 사이에 끼어 있다는 것만 안다.'],
          cap: 'x 가 a 로 다가갈 때 위아래 벽 f(x) 와 g(x) 가 모두 α 를 향하니, 사이에 낀 h(x) 도 α 를 향할 수밖에 없다.',
          t: ['h(x) 가 심하게 출렁여도 상관없다. 벽 사이의 틈이 0 으로 줄어들기 때문이다.'] },
        { k: 'rule', h: '함수의 극한의 대소 관계', f: function (v) { return v ? C1SQZ : C1S4; }, ctl: { k: 'tabs', o: ['두 함수', '사이에 낀 함수'], v: 0 },
          cap: function (v) { return v ? '위아래의 두 함수가 같은 값 α 로 모이면 사이의 함수도 α 로 모인다.' : 'y = f(x) 의 그래프가 y = g(x) 의 그래프보다 위로 올라가지 않으면, 향하는 높이 α 도 β 보다 높을 수 없다.'; },
          box: ['<span class="nbu">' + LM('a', 'f(x)') + ' = α, ' + LM('a', 'g(x)') + ' = β</span> <span class="nbu">(α, β 는 실수)일 때</span>, a 에 가까운 모든 x 에서', NO('①') + '<span class="nbu">f(x) ≤ g(x) 이면</span> α ≤ β', NO('②') + '<span class="nbu">f(x) ≤ h(x) ≤ g(x) 이고</span> <span class="nbu">α = β 이면</span> ' + LM('a', 'h(x)') + ' = α'],
          ex: ['모든 실수 x 에서 −' + X2 + ' ≤ h(x) ≤ ' + X2 + ' 이면 ' + LM('0', '(−' + X2 + ')') + ' = ' + LM('0', X2) + ' = 0 이므로 ' + LM('0', 'h(x)') + ' = 0'],
          t: ['x → a+, x → a−, x → ∞, x → −∞ 일 때도 똑같이 성립한다. x = a 에서 부등식이 맞는지는 상관없다. 극한은 a 의 <em>근처</em>만 보기 때문이다.'] },
        { k: 'walk', h: '사이에 낀 함수의 극한값', q: '모든 실수 x 에서 2x − 1 ≤ h(x) ≤ ' + X2 + ' 일 때, ' + LM('1', 'h(x)') + ' 의 값은?',
          steps: [['왼쪽 끝: ' + LM('1', '(2x − 1)') + ' = 1', 'h(x) 의 식은 모르지만 양 끝의 식은 안다.'], ['오른쪽 끝: ' + LM('1', X2) + ' = 1', ''], ['양 끝이 모두 1 로 가므로 ' + LM('1', 'h(x)') + ' = 1', '직선과 포물선이 점 (1, 1) 에서 만나고, 그 사이의 곡선도 그 점으로 모인다.', C1S1]], a: '1' },
        { k: 'walk', h: '세 변을 같은 식으로 나눈다', q: '함수 f(x) 가 모든 양의 실수 x 에 대하여 2' + X2 + ' − 1 ≤ f(x) ≤ 2' + X2 + ' + 3 을 만족시킬 때, ' + LM('∞', fr('f(x)', X2 + ' + 1')) + ' 의 값은?',
          steps: [['부등식의 각 변을 ' + X2 + ' + 1 로 나눈다. ' + fr('2' + X2 + ' − 1', X2 + ' + 1') + ' ≤ ' + fr('f(x)', X2 + ' + 1') + ' ≤ ' + fr('2' + X2 + ' + 3', X2 + ' + 1'), X2 + ' + 1 은 양수라서 부등호의 방향이 바뀌지 않는다.'], ['왼쪽 끝: ' + LM('∞', fr('2' + X2 + ' − 1', X2 + ' + 1')) + ' = 2', '∞/∞ 꼴이고 분자와 분모의 차수가 같으므로 최고차항의 계수의 비 2 가 극한값이다.'], ['오른쪽 끝: ' + LM('∞', fr('2' + X2 + ' + 3', X2 + ' + 1')) + ' = 2', '같은 까닭으로 2 다.'], ['양 끝이 모두 2 로 가므로 ' + LM('∞', fr('f(x)', X2 + ' + 1')) + ' = 2', '', C1S2]], a: '2' },
        { k: 'see', h: '도형의 길이도 극한으로 다룬다', f: function (v) { return ['stack', [C1OP([1.5, 1, .5, .2][v], { s: 1 }), ['tbl', { cn: 't', cols: ['1.5', '1', '0.5', '0.2'].slice(0, v + 1).concat(['', '', ''].slice(0, 3 - v)), to: v === 3 ? '0' : ' ', lw: 40, cw: 52, tw: 32, ch: 34, rows: [{ n: 'OP/OH', v: ['1.803', '1.414', '1.118', '1.020'].slice(0, v + 1).concat(['', '', ''].slice(0, 3 - v)), to: v === 3 ? '1' : ' ', hl: 1 }] }]]]; }, ctl: { k: 'step', min: 0, max: 3, v: 0, dn: '◀ 멀리', up: 'O 에 가까이 ▶' },
          t0: ['곡선 y = ' + X2 + ' 위의 점 ' + UP('P') + '(t, t<sup>2</sup>) (t &gt; 0)에서 x축에 내린 수선의 발을 ' + UP('H') + ' 라 하자. ' + UP('P') + ' 가 원점 ' + UP('O') + ' 로 다가갈 때 붉은 선분과 초록 선분의 길이의 비를 살핀다.'],
          cap: function (v) { return v === 3 ? 't = 0.2 이면 두 길이가 거의 같다. 비는 1 에 한없이 가까워진다.' : '표의 아래 줄은 붉은 선분의 길이를 초록 선분의 길이로 나눈 값이다. 소수점 아래 넷째 자리에서 반올림했다.'; },
          t: ['길이를 t 의 식으로 나타내면 극한으로 계산할 수 있다. 선분 ' + UP('OH') + ' 의 길이는 t, 선분 ' + UP('OP') + ' 의 길이는 ' + rt('t<sup>2</sup> + t<sup>4</sup>') + ' = t' + rt('1 + t<sup>2</sup>') + ' (t &gt; 0)이므로', [lim('t→0+', fr('t' + rt('1 + t<sup>2</sup>'), 't')) + ' = ' + lim('t→0+', rt('1 + t<sup>2</sup>')) + ' = 1']] },
        { k: 'walk', h: '길이의 차의 극한', q: '곡선 y = ' + X2 + ' 위의 점 ' + UP('P') + '(t, t<sup>2</sup>) (t &gt; 0)에서 x축에 내린 수선의 발을 ' + UP('H') + ' 라 할 때, ' + lim('t→0+', fr(OV('OP') + ' − ' + OV('OH') + '', 't<sup>3</sup>')) + ' 의 값은? <span class="nbu">(단, ' + UP('O') + ' 는 원점이다.)</span>', f: C1OP(1.3),
          steps: [[OV('OH') + ' = t, ' + OV('OP') + ' = ' + rt('t<sup>2</sup> + t<sup>4</sup>') + ' = t' + rt('1 + t<sup>2</sup>'), '직각삼각형 ' + UP('OHP') + ' 에서 ' + OV('PH') + ' = t<sup>2</sup> 이다. t &gt; 0 이므로 ' + rt('t<sup>2</sup>') + ' = t 로 꺼낼 수 있다.'], [fr('t(' + rt('1 + t<sup>2</sup>') + ' − 1)', 't<sup>3</sup>') + ' = ' + fr(rt('1 + t<sup>2</sup>') + ' − 1', 't<sup>2</sup>'), 't ≠ 0 이므로 t 로 약분한다. t → 0+ 일 때 0/0 꼴이다.'], ['분자와 분모에 ' + rt('1 + t<sup>2</sup>') + ' + 1 을 곱하면 ' + fr('t<sup>2</sup>', 't<sup>2</sup>(' + rt('1 + t<sup>2</sup>') + ' + 1)') + ' = ' + fr('1', rt('1 + t<sup>2</sup>') + ' + 1'), '유리화하면 분자는 (1 + t<sup>2</sup>) − 1 = t<sup>2</sup> 이다.'], [lim('t→0+', fr('1', rt('1 + t<sup>2</sup>') + ' + 1')) + ' = ' + fr('1', '1 + 1') + ' = ' + fr('1', '2'), '']], a: fr('1', '2') },
        { k: 'trap', h: '등호가 없으면 극한값도 다르다?', q: 'x ≠ 0 인 모든 실수 x 에서 f(x) &lt; g(x) 이고 x → 0 일 때 두 함수의 극한값이 각각 존재한다. ' + LM('0', 'f(x)') + ' &lt; ' + LM('0', 'g(x)') + ' 라고 할 수 있는가?', f: C1S3, cap: 'f(x) = −' + X2 + ', g(x) = ' + X2 + ' 이다. x ≠ 0 이면 언제나 f(x) &lt; g(x) 이다.',
          bad: '늘 f(x) 가 g(x) 보다 작으니 향하는 값도 f(x) 쪽이 더 작다.', good: '그림의 두 함수는 x ≠ 0 에서 f(x) &lt; g(x) 이지만 극한값은 둘 다 0 이다. 말할 수 있는 것은 ' + LM('0', 'f(x)') + ' ≤ ' + LM('0', 'g(x)') + ' 까지다.',
          t: ['함숫값끼리는 끝까지 달라도 향하는 값은 같을 수 있다. 부등호 &lt; 는 극한을 지나면 <span class="nbu">≤ 로</span> 바뀐다.'] }
      ] }
  ]);
  })();

  // ══════════ 미적분Ⅰ · 함수의 연속 ══════════
  (function () {
  // ════════ 함수의 연속 (C2) · 그림 ════════
  /* 구간 [p, q] 에서 f(x) = 0 의 근을 반씩 좁혀 찾는다(그림의 점을 찍는 자리) */
  var RT0 = function (f, p, q) { var i, m, s = f(p) < 0; for (i = 0; i < 50; i++) { m = (p + q) / 2; if ((f(m) < 0) === s) p = m; else q = m; } return (p + q) / 2; };
  // ── 연속의 뜻 ──
  /* 개울의 디딤돌: v 0 제자리에 · 1 돌이 없다 · 2 양쪽 높이가 다르다 · 3 돌이 딴 높이에 */
  F.c2stone = function (o, v) {
    v = v || 0;
    var s = '', P = function (t) { return [28 + 244 * t, 128 - 50 * t]; }, a = P(.43), b = P(.57), g = P(.5), up = v === 2 ? 32 : 0, sy = v === 3 ? g[1] - 34 : g[1] - up;
    s += ln(22, 150, 280, 150, GRY, 1);
    s += ln(P(0)[0], P(0)[1], a[0], a[1], BLU, 4) + ln(b[0], b[1] - up, P(1)[0], P(1)[1] - up, BLU, 4);
    if (v === 2) s += ln(a[0] + 3, g[1], b[0] + 26, g[1], RED, 1.1, '4 4') + ln(a[0] - 26, g[1] - up, b[0] - 3, g[1] - up, RED, 1.1, '4 4');
    else s += ln(g[0] - 46, g[1], g[0] + 46, g[1], RED, 1.1, '4 4') + tx(284, g[1] + 19, '길이 향하는 높이', { a: 'e', c: RED, z: 12 });
    if (v === 1) s += pa('M' + (g[0] - 13) + ' ' + (g[1] - 4) + 'h26v9h-26z', 'none', INK, 1.2, '3 3') + tx(g[0], g[1] - 13, '빈 자리', { z: 12.5 });
    else s += rc(g[0] - 13, sy - 4, 26, 9, '#e3b65c', AMB, 1.6, 4) + tx(g[0], sy - 12, '디딤돌', { z: 12.5, c: AMB });
    if (v === 3) s += ln(g[0], sy + 7, g[0], g[1] - 2, GRY, 1, '2 3');
    s += man(P(.16)[0], P(.16)[1] - 2, INK, 1);
    s += ar(P(.24)[0], P(.24)[1] - 18, P(.37)[0], P(.37)[1] - 18, RED, 1.8) + ar(P(.9)[0], P(.9)[1] - up - 14, P(.74)[0], P(.74)[1] - up - 14, RED, 1.8);
    return svg(160, s);
  };
  /* 연속이 깨지는 세 가지: (i) 함숫값이 없다 · (ii) 극한값이 없다 · (iii) 둘이 다르다 */
  F.c2three = function () {
    var s = '', names = ['함숫값이 없다', '극한값이 없다', '둘이 다르다'], k;
    for (k = 0; k < 3; k++) {
      var ox = 10 + 96 * k, X = function (x) { return ox + 12 + x * 30; }, Y = function (y) { return 112 - y * 27; };
      s += ln(ox + 6, Y(0), ox + 88, Y(0), INK, 1) + ln(X(0), 118, X(0), 14, INK, 1);
      if (k === 1) s += ln(X(1), Y(0), X(1), Y(2.7) + 5, GRY, 1, '3 3') + ln(X(-.2), Y(.5), X(1), Y(1.1), BLU, 2) + ln(X(1), Y(2.7), X(2.3), Y(3.35), BLU, 2) + ci(X(1), Y(1.1), 3.6, PAPER, BLU, 1.6) + ci(X(1), Y(2.7), 3.6, BLU);
      else s += ln(X(1), Y(0), X(1), Y(2) + 5, GRY, 1, '3 3') + ln(X(-.2), Y(.8), X(2.3), Y(3.3), BLU, 2) + ci(X(1), Y(2), 3.6, PAPER, BLU, 1.6) + (k === 2 ? ci(X(1), Y(3.2), 3.6, BLU) : '');
      s += mt(X(1), Y(0) + 14, 'a', { z: 13 }) + tx(ox + 48, 146, names[k], { z: 12 });
    }
    return svg(154, s);
  };
  /* 디딤돌을 그래프로: x = 1 에서의 네 가지 모습 */
  var C2ST = function (v) {
    var up = function (x) { return x + 1; }, jl = function (x) { return .5 * x + .5; }, jr = function (x) { return .5 * x + 2.5; };
    return G({ x: [-1.4, 3.6], y: [-.7, 4.6], uy: 30, xt: tk(1), yt: v === 2 ? tk(1, 3) : v === 3 ? tk(2, 3) : tk(2), c: v === 2 ? [FN(jl, { d: [-1.4, 1] }), FN(jr, { d: [1, 3.6] })] : [FN(up, { d: [-1.4, 3.5] })], d: v === 2 ? [[1, 0, 1, 3], [0, 1, 1, 1], [0, 3, 1, 3]] : [[1, 0, 1, v === 3 ? 3 : 2], [0, 2, 1, 2]].concat(v === 3 ? [[0, 3, 1, 3]] : []), p: v === 0 ? [[1, 2, 1, '']] : v === 1 ? [[1, 2, 0, '']] : v === 2 ? [[1, 1, 0, ''], [1, 3, 1, '']] : [[1, 2, 0, ''], [1, 3, 1, '']] },
      function (PX, PY) { var l = v === 2 ? jl : up, r = v === 2 ? jr : up; return Ago(PX, PY, l, -.15, .72, 6, 9) + Ago(PX, PY, r, 2.15, 1.3, 6, 9) + Lb(PX, PY, 2.35, v === 2 ? 2.75 : 2.6, 'y = f(x)', BLU, 's', 6); });
  };
  /* 일반의 연속인 그래프: x → a 일 때 f(x) → f(a) */
  var C2DEF = (function () {
    var f = function (x) { return .22 * x * x + .9; }, a = 2, L = f(2);
    return G({ x: [-.9, 4.3], y: [-.6, 3.7], uy: 36, xt: [], yt: [], c: [FN(f, { d: [-.5, 3.4] })], d: [[a, 0, a, L], [0, L, a, L]], p: [[a, L, 1, '']] },
      function (PX, PY) { return mt(PX(a), PY(0) + 17, 'a', { z: 15 }) + mt(PX(0) - 6, PY(L) + 5, 'f(a)', { z: 14, a: 'e' }) + Lb(PX, PY, 3.12, 2.5, 'y = f(x)', BLU, 's', 0, 4) + Ago(PX, PY, f, .75, 1.7, -3, -10) + Ago(PX, PY, f, 2.95, 2.25, -8, -6); });
  })();
  /* 조건 하나씩 깨진 모습 */
  var C2BRK = function (v) {
    var f = function (x) { return .45 * x + 1; }, g = function (x) { return .3 * x + 2.1; }, a = 2, L = f(a), h = 3.1;
    return G({ x: [-1.3, 4.6], y: [-.6, 3.9], uy: 33, xt: [], yt: [], c: v === 1 ? [FN(f, { d: [-1.3, a] }), FN(g, { d: [a, 4.4] })] : [FN(f, { d: [-1.3, 4.4] })], d: [[a, 0, a, v === 0 ? L : v === 1 ? g(a) : h], [0, L, a, L]].concat(v === 1 ? [[0, g(a), a, g(a)]] : v === 2 ? [[0, h, a, h]] : []), p: v === 0 ? [[a, L, 0, '']] : v === 1 ? [[a, L, 0, ''], [a, g(a), 1, '']] : [[a, L, 0, ''], [a, h, 1, '']] },
      function (PX, PY) {
        return mt(PX(a), PY(0) + 17, 'a', { z: 15 }) + Lb(PX, PY, 3, 1.45, 'y = f(x)', BLU, 's', 4) + (v === 1 ? tx(PX(0) - 6, PY(L) + 4, '좌극한', { z: 12, c: RED, a: 'e' }) + tx(PX(0) - 6, PY(g(a)) + 4, '우극한', { z: 12, c: RED, a: 'e' }) : tx(PX(0) - 6, PY(L) + 4, '극한값', { z: 12, c: RED, a: 'e' })) +
          (v === 2 ? mt(PX(0) - 6, PY(h) + 5, 'f(a)', { z: 14, a: 'e' }) : '') + (v === 0 ? tx(PX(a) - 6, PY(L) - 20, '함숫값이 없다', { z: 12, a: 'm' }) : '');
      });
  };
  /* 이음매 x = a 에서 견주는 셋 */
  var C2SM = (function () {
    var l = function (x) { return .7 * x + .9; }, r = function (x) { return 3.02 - .45 * x; }, a = 1.844, h = l(a);
    return G({ x: [-1.2, 4.6], y: [-.6, 3.4], uy: 36, xt: [], yt: [], c: [FN(l, { d: [-1.2, a] }), FN(r, { d: [a, 4.5] })], d: [[a, 0, a, h], [0, h, a, h]], p: [[a, h, 1, '']] },
      function (PX, PY) { return mt(PX(a), PY(0) + 17, 'a', { z: 15 }) + mt(PX(0) - 6, PY(h) + 5, 'f(a)', { z: 14, a: 'e' }) + Ago(PX, PY, l, .75, 1.55, 6, 10) + Ago(PX, PY, r, 3, 2.15, -4, 11) + tx(PX(1.25), PY(.52), '좌극한', { z: 12.5, c: RED, a: 'm' }) + tx(PX(2.75), PY(.95), '우극한', { z: 12.5, c: RED, a: 'm' }) + tx(PX(a), PY(h) - 11, '함숫값', { z: 12.5 }) + Lb(PX, PY, 3.25, 1.9, 'y = f(x)', BLU, 's'); });
  })();
  var C2E1 = G({ x: [-2.6, 3.2], y: [-3.5, 3.4], uy: 22, xt: tk(2), yt: tk(1), c: [PL([-3, 0, 1])], d: [[2, 0, 2, 1], [0, 1, 2, 1]], p: [[2, 1, 1, '']] },
    function (PX, PY) { return Lb(PX, PY, 1.5, -1.9, 'y = x^2 − 3', BLU, 's') + ar(PX(1.35) - 7, PY(-1.18), PX(1.8) - 7, PY(.24), RED, 2) + ar(PX(2.45) + 8, PY(3.0), PX(2.14) + 8, PY(1.58), RED, 2); });
  var C2E2 = function (dot) {
    return G({ x: [-2.8, 4], y: [-1, 5.7], uy: 24, xt: tk(2), yt: tk(4), c: [PL([2, 1])], d: [[2, 0, 2, 4], [0, 4, 2, 4]], p: [[2, 4, dot ? 1 : 0, '']] },
      function (PX, PY) { return Lb(PX, PY, 2.45, 1.4, dot ? 'y = f(x)' : ['y = ', ['f', 'x^2 − 4', 'x − 2']], BLU, 's') + Ago(PX, PY, function (x) { return x + 2; }, .85, 1.72, -7, -6) + Ago(PX, PY, function (x) { return x + 2; }, 3.15, 2.28, 7, 7); });
  };
  /* |x − 1|/(x − 1), f(1) = 0 */
  var C2AB = G({ x: [-2.4, 4.2], y: [-1.8, 1.9], uy: 34, xt: tk(1), yt: tk(-1, 1), c: [SG([-2.4, -1, 1, -1]), SG([1, 1, 4.2, 1])], d: [[1, -1, 1, 1], [0, 1, 1, 1]], p: [[1, -1, 0, ''], [1, 1, 0, ''], [1, 0, 1, '']] },
    function (PX, PY) { return Lb(PX, PY, 2.1, 1, 'y = f(x)', BLU, 's', 0, 19) + ar(PX(-1.7), PY(-1) - 9, PX(-.55), PY(-1) - 9, RED, 2.2) + ar(PX(2.9), PY(1) - 9, PX(1.35), PY(1) - 9, RED, 2.2); });

  // ── 그래프에서 읽기 ──
  var C2BREAK = { x: [-3.4, 3.4], y: [-.6, 4.6], uy: 28, grid: 1, c: [SG([-3, 2, -1, 3]), SG([-1, 1, 1, 2]), SG([1, 2, 2, 3]), SG([2, 3, 3, 1])], p: [[-3, 2, 1, ''], [3, 1, 1, ''], [-1, 3, 1, ''], [-1, 1, 0, ''], [1, 2, 0, ''], [1, 4, 1, '']] };
  var C2RD = function (v) { var a = [-1, 1, 2][v]; return G(C2BREAK, function (PX, PY) { return v > 2 ? '' : rc(PX(a) - 11, PY(4.35), 22, PY(.6) - PY(4.35), K.fAMB, AMB, 1.2, 6); }); };
  var C2RT = ['stack', [C2RD(9), ['tbl', { cn: 'x', cols: ['−1', '1', '2'], lw: 62, cw: 74, rows: [{ n: '좌극한', v: ['3', '2', '3'] }, { n: '우극한', v: ['1', '2', '3'] }, { n: '함숫값', v: ['3', '4', '3'] }, { n: '판정', v: ['불연속', '불연속', '연속'], sep: 1, c: RED }] }]]];
  /* 따라 풀기의 그래프 둘. m = 보고 있는 자리 */
  var C2BAND = function (PX, PY, a, y0, y1) { return a === undefined ? '' : rc(PX(a) - 10, PY(y1), 20, PY(y0) - PY(y1), K.fAMB, AMB, 1.2, 6); };
  var C2G2 = function (a) { return G({ x: [-3.4, 3.4], y: [-.7, 3.7], uy: 32, grid: 1, c: [SG([-3, 1, -2, 2]), SG([-2, 2, 0, 1]), SG([0, 1, 1, 2]), SG([1, 3, 3, 1])], p: [[-3, 1, 1, ''], [-2, 2, 0, ''], [-2, 3, 1, ''], [1, 2, 1, ''], [1, 3, 0, ''], [3, 1, 1, '']] }, function (PX, PY) { return C2BAND(PX, PY, a, .5, 3.4); }); };
  var C2G3 = function (a) { return G({ x: [-3.4, 4.4], y: [-.7, 3.7], uy: 32, grid: 1, c: [SG([-3, 2, -1, 1]), SG([-1, 2, 1, 1]), SG([1, 1, 2, 3]), SG([2, 1, 3, 2]), SG([3, 2, 4, 1])], p: [[-3, 2, 1, ''], [-1, 1, 1, ''], [-1, 2, 0, ''], [1, 1, 0, ''], [1, 3, 1, ''], [2, 3, 0, ''], [2, 1, 1, ''], [4, 1, 1, '']] }, function (PX, PY) { return C2BAND(PX, PY, a, .5, 3.4); }); };
  var C2CN = function (v) { var f = function (x) { return Math.abs(x - 1) + 1; }; return G({ x: [-2, 4], y: [-.6, 3.9], uy: 32, xt: tk(1), yt: tk(1), c: [SG([-1.8, 3.8, 1, 1, 3.8, 3.8])], d: [[1, 0, 1, 1], [0, 1, 1, 1]], p: [[1, 1, 1, '']] }, function (PX, PY) { return Lb(PX, PY, 2.35, 2.05, 'y = |x − 1| + 1', BLU, 's', 6, 4) + (v ? Ago(PX, PY, f, -.35, .7, 7, -6) + Ago(PX, PY, f, 2.35, 1.3, -7, -6) : ''); }); };

  // ── 구간 ──
  /* 구간 그리기: rows = [[이름, 왼쪽 끝(1 넣음 · 0 안 넣음 · null 끝없이), 오른쪽 끝]] */
  F.c2lines = function (o) {
    var s = '', k, H = 44;
    o.rows.forEach(function (R, i) {
      var y = 26 + H * i, A = 128, B = 226, xa = R[1] === null ? 96 : A, xb = R[2] === null ? 262 : B;
      s += ln(88, y, 270, y, GRY, 1.2) + K.head(276, y, 0, GRY, 8) + ln(xa, y, xb, y, BLU, 4);
      s += R[1] === null ? K.head(xa - 6, y, Math.PI, BLU, 10) : ci(A, y, 5, R[1] ? BLU : PAPER, BLU, 2) + mt(A, y + 19, 'a', { z: 14 });
      s += R[2] === null ? K.head(xb + 6, y, 0, BLU, 10) : ci(B, y, 5, R[2] ? BLU : PAPER, BLU, 2) + mt(B, y + 19, 'b', { z: 14 });
      s += mt(76, y + 5, R[0], { z: 15, a: 'e' });
    });
    return svg(26 + H * (o.rows.length - 1) + 30, s);
  };
  var C2IV4 = ['c2lines', { rows: [['[a, b]', 1, 1], ['(a, b)', 0, 0], ['[a, b)', 1, 0], ['(a, b]', 0, 1]] }];
  var C2RAY = ['c2lines', { rows: [['[a, ∞)', 1, null], ['(a, ∞)', 0, null], ['(−∞, b]', null, 1], ['(−∞, b)', null, 0]] }];
  var C2RC = function (x) { return x <= .15 ? NaN : 1 / x; };
  var C2OP = G({ x: [-.6, 3], y: [-.5, 4.3], uy: 33, xt: tk([.5, '1/2'], 2), yt: tk(2, [.5, '1/2']), c: [FN(C2RC, { d: [.5, 2] })], d: [[.5, 0, .5, 2], [2, 0, 2, .5], [0, 2, .5, 2], [0, .5, 2, .5]], p: [[.5, 2, 0, ''], [2, .5, 0, '']] },
    function (PX, PY) { return Lb(PX, PY, 1.05, 1.35, ['y = ', ['f', '1', 'x']], BLU, 's'); });
  /* √x, 닫힌구간 [0, 4] */
  var C2RX = function (m) {
    var f = function (x) { return x < 0 ? NaN : Math.sqrt(x); };
    return G({ x: [-.7, 5.4], y: [-.6, 2.7], uy: 46, xt: tk(4), yt: tk(2), c: [FN(f, { d: [0, 4] })], d: [[4, 0, 4, 2], [0, 2, 4, 2]], p: [[0, 0, 1, ''], [4, 2, 1, '']] },
      function (PX, PY) { return Lb(PX, PY, 1.75, .75, ['y = ', ['r', 'x']], BLU, 's') + ar(PX(.75), PY(.45), PX(.13), PY(.12) - 1, RED, 2.2) + ar(PX(2.75) - 3, PY(1.66) - 12, PX(3.68) - 3, PY(1.92) - 12, RED, 2.2); });
  };
  var C2RT2 = (function () { var f = function (x) { return x < 2 ? NaN : Math.sqrt(x - 2); }; return G({ x: [-.8, 7], y: [-.7, 2.7], uy: 40, xt: tk(2), yt: [], c: [FN(f, { d: [2, 7] })], p: [[2, 0, 1, '']] }, function (PX, PY) { return RX(PX, PY, 2, null, 1, 0, 0, 6.6) + Lb(PX, PY, 3.9, .8, ['y = ', ['r', 'x − 2']], BLU, 's') + ar(PX(2.85) - 6, PY(.92) - 9, PX(2.14) - 4, PY(.37) - 7, RED, 2.2); }); })();
  /* 여러 함수가 연속인 구간 */
  var C2FAM = function (v) {
    var f = [function (x) { return x * x * x - 3 * x; }, function (x) { return Math.abs(x - 1) < .04 ? NaN : 1 / (x - 1); }, function (x) { return x < 1 ? NaN : Math.sqrt(x - 1); }, function (x) { return x <= .02 ? NaN : Math.log(x) / Math.LN2; }][v];
    var g = [{ x: [-2.8, 2.8], y: [-3.4, 3.4], uy: 22, xt: [], yt: [] }, { x: [-2.6, 4.6], y: [-3.4, 3.4], uy: 22, xt: [], yt: [] }, { x: [-1.2, 6], y: [-1, 2.9], uy: 36, xt: tk(1), yt: [] }, { x: [-1.2, 6], y: [-3, 3.2], uy: 24, xt: tk(1), yt: [] }][v];
    return G(cp(g, { c: [FN(f)], p: v === 2 ? [[1, 0, 1, '']] : [] }), function (PX, PY) {
      return v === 0 ? Lb(PX, PY, .12, 2.4, 'y = x^3 − 3x', BLU, 's', 2) : v === 1 ? VL(PX, PY, 1, -3.4, 3.4) + Lb(PX, PY, 1, 0, 'x = 1', AMB, 's', 5, 16) + Lb(PX, PY, 2.1, 1.9, ['y = ', ['f', '1', 'x − 1']], BLU, 's') : v === 2 ? Lb(PX, PY, 3.4, .85, ['y = ', ['r', 'x − 1']], BLU, 's') : mt(PX(2.75), PY(.75), 'y = log_2 x', { z: 14, a: 's', c: BLU, b: 1 });
    });
  };
  /* 반원 y = √(4 − x²) */
  var C2HC = function (m) { var f = function (x) { return Math.abs(x) > 2 ? NaN : Math.sqrt(4 - x * x); }; return G({ x: [-3.2, 3.2], y: [-.7, 2.8], uy: 38, xt: tk(-2, 2), yt: tk(2), c: [FN(f, { d: [-2, 2] })], p: [[-2, 0, 1, ''], [2, 0, 1, '']] }, function (PX, PY) { return Lb(PX, PY, 1.42, 1.72, ['y = ', ['r', '4 − x^2']], BLU, 's') + (m ? ar(PX(-1.72) + 9, PY(1.02) + 4, PX(-1.96) + 9, PY(.24), RED, 2.2) + ar(PX(1.72) - 9, PY(1.02) + 4, PX(1.96) - 9, PY(.24), RED, 2.2) : ''); }); };

  // ── 연속함수의 성질 ──
  /* f(x) = x², g(x) = x + 1 의 합 · 차 · 곱 · 몫 */
  var C2OPS = function (v) {
    var f = function (x) { return x * x; }, g = function (x) { return x + 1; }, h = [function (x) { return f(x) + g(x); }, function (x) { return f(x) - g(x); }, function (x) { return f(x) * g(x); }, function (x) { return Math.abs(x + 1) < .03 ? NaN : f(x) / g(x); }][v];
    return G({ x: [-3, 2.8], y: [-5.4, 5.4], uy: 15, xt: v === 3 ? tk(-1) : [], yt: [], c: [FN(f, { thin: 1 }), FN(g, { thin: 1 }), FN(h, { col: 1 })] },
      function (PX, PY) { return (v === 3 ? VL(PX, PY, -1, -5.4, 0) + VL(PX, PY, -1, 0, 5.4) : '') + Lb(PX, PY, v === 0 ? 2.45 : -2.95, v === 0 ? 4.4 : 4.6, 'f(x)', BLU, 's', 0, 0) + Lb(PX, PY, -2.95, -2.9, 'g(x)', BLU, 's', 0, 0) + ln(PX(.22), PY(-3.7) - 4.5, PX(.22) + 20, PY(-3.7) - 4.5, RED, 2.6) + EX(PX(.22) + 27, PY(-3.7), ['f(x) + g(x)', 'f(x) − g(x)', 'f(x)g(x)', [['f', 'f(x)', 'g(x)']]][v], { c: RED, a: 's' }); });
  };
  /* 높이로 보기: f(a), g(a), f(a) + g(a) */
  var C2HT = (function () {
    var f = function (x) { return .3 * x + .5; }, g = function (x) { return .16 * x * x + 1.3; }, h = function (x) { return f(x) + g(x); }, a = 1.9;
    return G({ x: [-1.6, 4], y: [-.5, 4.3], uy: 34, xt: [], yt: [], c: [FN(f, { d: [0, 3.4] }), FN(g, { d: [0, 3.4] }), FN(h, { d: [0, 3], col: 1 })], d: [[a, 0, a, h(a)], [0, f(a), a, f(a)], [0, g(a), a, g(a)], [0, h(a), a, h(a)]], p: [[a, f(a), 1, ''], [a, g(a), 1, ''], [a, h(a), 1, '']] },
      function (PX, PY) { return mt(PX(a), PY(0) + 17, 'a', { z: 15 }) + mt(PX(0) - 6, PY(f(a)) + 6, 'f(a)', { z: 13.5, a: 'e' }) + mt(PX(0) - 6, PY(g(a)) + 5, 'g(a)', { z: 13.5, a: 'e' }) + mt(PX(0) - 6, PY(h(a)) + 5, 'f(a) + g(a)', { z: 13.5, a: 'e', c: RED }) + Lb(PX, PY, 2.75, .75, 'y = f(x)', BLU, 's', 0, 4) + Lb(PX, PY, 2.75, 1.95, 'y = g(x)', BLU, 's', 2, 2) + Lb(PX, PY, 2.75, 3.95, 'y = f(x) + g(x)', RED, 'e', -14, 4); });
  })();
  var C2PLY = G({ x: [-2.7, 2.7], y: [-2.6, 4], uy: 24, xt: [], yt: tk(1), c: [PL([1, -3, 0, 1])], p: [[0, 1, 1, '']] }, function (PX, PY) { return EX(PX(.1) + 2, PY(3.55), 'y = x^3 − 3x + 1', { z: 12.5 }); });
  /* x = p 에서 값이 u, w 인 연속인 두 함수 */
  var C2TWO = function (p, u, w, o) {
    var f = function (x) { return u + .55 * (x - p) + .1 * (x - p) * (x - p); }, g = function (x) { return w - .35 * (x - p) + .12 * (x - p) * (x - p); }, lo = Math.min(0, u, w) - 1.3, hi = Math.max(0, u, w) + 1.5;
    return G({ x: [p - 3.2, p + 3], y: [lo, hi], uy: o.uy, xt: tk(p), yt: o.q ? tk(u) : tk(u, w), c: [FN(f), FN(g, { col: 1 })], d: [[p, Math.min(0, w), p, Math.max(u, w)], [0, u, p, u]].concat(o.q ? [] : [[0, w, p, w]]), p: [[p, u, 1, ''], [p, w, 1, '']] },
      function (PX, PY) { return Lb(PX, PY, p + 1.25, f(p + 1.25), 'y = f(x)', BLU, 's', 4, 15) + Lb(PX, PY, p + 1.35, g(p + 1.35), 'y = g(x)', RED, 's', 0, -9); });
  };
  /* 끊긴 두 함수의 합이 연속 */
  var C2PM = function (v) {
    var L = [-1, 1, 0][v];
    return G({ x: [-3, 3], y: [-1.7, 1.8], uy: 36, xt: [], yt: tk(-1, 1), c: v === 2 ? [SG([-3, 0, 3, 0], { col: 1 })] : [SG([-3, L, 0, L]), SG([0, -L, 3, -L])], p: v === 2 ? [[0, 0, 1, '']] : [[0, L, 0, ''], [0, -L, 1, '']] },
      function (PX, PY) { return v === 2 ? Lb(PX, PY, .5, .35, 'y = f(x) + g(x)', RED, 's') : Lb(PX, PY, v ? .55 : -2.7, .45, v ? 'y = g(x)' : 'y = f(x)', BLU, 's'); });
  };

  // ── 분모가 0 이 되는 곳 ──
  var C2NO = function (v) {
    var f = function (x) { return Math.abs(x - 1) < .04 ? NaN : 1 / (x - 1); };
    return v ? G({ x: [-2, 3.6], y: [-1, 4], uy: 30, xt: tk(1), yt: tk(2), c: [PL([1, 1])], d: [[1, 0, 1, 2], [0, 2, 1, 2]], p: [[1, 2, 0, '']] }, function (PX, PY) { return Lb(PX, PY, 1.6, .85, ['y = ', ['f', 'x^2 − 1', 'x − 1']], BLU, 's'); }) :
      G({ x: [-2, 4], y: [-3.2, 3.2], uy: 24, xt: [], yt: [], c: [FN(f)] }, function (PX, PY) { return VL(PX, PY, 1, -3.2, 3.2) + Lb(PX, PY, 1, 0, 'x = 1', AMB, 's', 5, 16) + Lb(PX, PY, 2, 1.7, ['y = ', ['f', '1', 'x − 1']], BLU, 's'); });
  };
  /* (x + 2)/((x + 1)(x − 3)) */
  var C2D2 = (function () { var f = function (x) { var d = (x + 1) * (x - 3); return Math.abs(d) < .06 ? NaN : (x + 2) / d; }; return G({ x: [-4.6, 6.4], y: [-4, 4], uy: 20, xt: [], yt: [], c: [FN(f)] }, function (PX, PY) { return VL(PX, PY, -1, -4, 4) + VL(PX, PY, 3, -4, 4) + Lb(PX, PY, -1, 0, 'x = −1', AMB, 'e', -4, 16) + Lb(PX, PY, 3, 0, 'x = 3', AMB, 's', 5, 16) + Lb(PX, PY, 3.9, 2.3, 'y = f(x)', BLU, 's'); }); })();
  /* (x + 4)/(x(x − 3)): 연속인 구간 셋 */
  var C2D3 = (function () { var f = function (x) { var d = x * (x - 3); return Math.abs(d) < .06 ? NaN : (x + 4) / d; }; return G({ x: [-5, 7], y: [-6, 5], uy: 15, xt: [], yt: [], c: [FN(f, { d: [-5, -.36] }), FN(f, { d: [.28, 2.62] }), FN(f, { d: [3.25, 7] })] }, function (PX, PY) { return VL(PX, PY, 3, -6, 5) + VL(PX, PY, 0, -6, 5) + Lb(PX, PY, 3, 0, 'x = 3', AMB, 's', 5, 16) + Lb(PX, PY, 0, -5.3, 'x = 0', AMB, 'e', -5, 0) + Lb(PX, PY, 4.2, 3, 'y = f(x)', BLU, 's'); }); })();
  /* 분모 y = x² + ax + 4 가 x축과 만나는지 */
  var C2DEN = G({ x: [-6, 5.4], y: [-3, 8.4], uy: 15, xt: tk(-4, -1), yt: tk(4), c: [PL([4, 2, 1]), PL([4, 5, 1], { col: 1 })], p: [[-4, 0, 1, ''], [-1, 0, 1, '']] }, function (PX, PY) { return Lb(PX, PY, 1.5, 6.6, 'y = x^2 + 2x + 4', BLU, 's') + Lb(PX, PY, .4, 1.5, 'y = x^2 + 5x + 4', RED, 's'); });
  var C2POS = (function () { var f = function (x) { return 6 / (x * x + 2 * x + 4); }; return G({ x: [-5.4, 3.6], y: [-.6, 2.8], uy: 40, xt: tk(-1), yt: tk(2), c: [FN(f)], d: [[-1, 0, -1, 2], [0, 2, -1, 2]] }, function (PX, PY) { return Lb(PX, PY, .7, 1.65, ['y = ', ['f', '6', 'x^2 + 2x + 4']], BLU, 's'); }); })();

  // ── 이음매 맞추기 ──
  /* x < 1 에서 y = x + a, x ≥ 1 에서 y = −x + 2 */
  var C2JN = function (a) {
    var on = a === 0;
    return G({ x: [-1.9, 3.6], y: [-1.9, 3.7], uy: 29, xt: tk(1), yt: tk(1), c: [FN(function (x) { return x + a; }, { d: [Math.max(-1.9, -1.8 - a), 1], col: 1 }), PL([2, -1], { d: [1, 3.6] })], d: [[1, 0, 1, Math.max(1, 1 + a)], [0, 1, 1, 1]], p: [[1, 1, 1, '']].concat(on ? [] : [[1, 1 + a, 0, '']]) },
      function (PX, PY) { return Lb(PX, PY, 2.05, .75, 'y = −x + 2', BLU, 's') + Lb(PX, PY, a > 0 ? 1.15 : 0, a > 0 ? 1 + a : -1.1 + (a < 0 ? -.4 : 0), a ? 'y = x ' + (a < 0 ? '− ' + (-a) : '+ ' + a) : 'y = x', RED, a > 0 ? 's' : 's', a > 0 ? 3 : 8, a > 0 ? 5 : 0); });
  };
  /* 일반: x < a 에서 y = g(x), x ≥ a 에서 y = h(x), g(a) = h(a) */
  var C2GHS = function (v) {
    var a = 1.8, g = function (x) { return .5 * x + 1 + (v ? 0 : 0); }, h = function (x) { return .4 * (x - a) * (x - a) + g(a); };
    return G({ x: [-1.8, 4.4], y: [-.6, 3.7], uy: 36, xt: [], yt: [], c: [FN(g, { d: [-1.8, a] }), FN(h, { d: [a, 4.1], col: 1 })], d: [[a, 0, a, g(a)], [0, g(a), a, g(a)]], p: [[a, g(a), 1, '']] },
      function (PX, PY) { return mt(PX(a), PY(0) + 17, 'a', { z: 15 }) + mt(PX(0) + 5, PY(g(a)) - 7, 'g(a) = h(a)', { z: 13.5, a: 's' }) + Lb(PX, PY, .55, .75, 'y = g(x)', BLU, 's') + Lb(PX, PY, 3.4, 2, 'y = h(x)', RED, 's', -2, 6); });
  };
  var C2P1 = G({ x: [-1.6, 2.6], y: [-.7, 7.6], uy: 19, xt: tk(1), yt: tk(4), c: [PL([2, 2], { d: [-1.3, 1] }), PL([3, 0, 1], { d: [1, 2.1], col: 1 })], d: [[1, 0, 1, 4], [0, 4, 1, 4]], p: [[1, 4, 1, '']] }, function (PX, PY) { return Lb(PX, PY, -.12, 2.6, 'y = 2x + 2', BLU, 'e') + Lb(PX, PY, 1.6, 4.5, 'y = x^2 + 3', RED, 's', 4); });
  var C2P2 = G({ x: [-1.9, 3.8], y: [-.7, 8.6], uy: 17, xt: tk(2), yt: tk(5), c: [PL([3, -1, 1], { d: [-1.9, 2] }), PL([1, 2], { d: [2, 3.7], col: 1 })], d: [[2, 0, 2, 5], [0, 5, 2, 5]], p: [[2, 5, 1, '']] }, function (PX, PY) { return Lb(PX, PY, -.15, 1.8, 'y = x^2 − x + 3', BLU, 'e') + Lb(PX, PY, 2.7, 5.1, 'y = 2x + 1', RED, 's', 4); });
  /* 세 조각: 2x − 1 · x² − 4x + 4 · 2x − 5 */
  var C2P3 = function (v) {
    return G({ x: [-.9, 4.9], y: [-2.5, 4.4], uy: 24, xt: tk(1, 3), yt: tk(1), c: [PL([-1, 2], { d: [-.7, 1], col: 1 }), PL([4, -4, 1], { d: [1, 3] }), PL([-5, 2], { d: [3, 4.6], col: 1 })], d: [[1, 0, 1, 1], [3, 0, 3, 1], [0, 1, 3, 1]], p: [[1, 1, 1, ''], [3, 1, 1, '']] },
      function (PX, PY) { return Lb(PX, PY, .5, -1.4, 'y = 2x − 1', RED, 's', 0, 0) + Lb(PX, PY, 2, 1.6, 'y = x^2 − 4x + 4', BLU, 'm', 0, 0) + Lb(PX, PY, 3.95, 3.3, 'y = 2x − 5', RED, 'e', -2, 0); });
  };
  /* 두 곡선이 만나는 곳에서만 갈아탈 수 있다: y = x² − 2 와 y = x + 4 */
  var C2P4 = function (v) {
    var L = v === 1 ? 3 : v === 2 ? -2 : null, q = function (x) { return x * x - 2; }, l = function (x) { return x + 4; };
    return G({ x: [-3.8, 4.4], y: [-2.6, 9], uy: 14, xt: v === 1 ? tk(3) : tk(-2, 3), yt: v === 1 ? tk(7) : tk(2, 7), c: L === null ? [PL([-2, 0, 1]), PL([4, 1], { col: 1 })] : [PL([-2, 0, 1], { d: [-3.8, L] }), PL([4, 1], { d: [L, 4.4], col: 1 })], d: (v === 1 ? [] : [[-2, 0, -2, 2], [0, 2, -2, 2]]).concat([[3, 0, 3, 7], [0, 7, 3, 7]]), p: (v === 1 ? [] : [[-2, 2, 1, '']]).concat([[3, 7, 1, '']]) },
      function (PX, PY) { return (v === 1 ? Lb(PX, PY, -2.05, .75, 'y = x^2 − 2', BLU, 'e') : Lb(PX, PY, 3.2, 3.1, 'y = x^2 − 2', BLU, 's')) + (v === 1 ? Lb(PX, PY, 3.35, 5.6, 'y = x + 4', RED, 's') : Lb(PX, PY, .65, 5, 'y = x + 4', RED, 'e', -26, -10)); });
  };
  /* 양쪽 극한은 같은데 값이 딴 곳에: x + 1 · 1 · 3 − x */
  var C2NV = G({ x: [-1.6, 3.8], y: [-.7, 3.3], uy: 36, xt: tk(1), yt: tk(1, 2), c: [SG([-1.6, -.6, 1, 2, 3.6, -.6])], d: [[1, 0, 1, 2], [0, 2, 1, 2], [0, 1, 1, 1]], p: [[1, 2, 0, ''], [1, 1, 1, '']] }, function (PX, PY) { return Lb(PX, PY, 2.45, 1.3, 'y = f(x)', BLU, 's') + Ago(PX, PY, function (x) { return x + 1; }, .28, .8, -6, -8) + Ago(PX, PY, function (x) { return 3 - x; }, 2.05, 1.28, 6, -8); });

  // ── 빈 자리 메우기 ──
  /* y = x + 1 의 빈 점 (1, 2) 와 값 k */
  var C2HK = function (k) { return G({ x: [-1.7, 3.6], y: [-.8, 4.3], uy: 30, xt: tk(1), yt: tk(2), c: [PL([1, 1])], d: [[1, 0, 1, Math.max(2, k)], [0, 2, 1, 2]], p: k === 2 ? [[1, 2, 1, '']] : [[1, 2, 0, ''], [1, k, 1, '']] }, function (PX, PY) { return Lb(PX, PY, 1, k, '(1, ' + k + ')', RED, k === 3 ? 'm' : 's', k === 3 ? 0 : k === 0 ? 8 : 9, k === 2 ? 14 : k === 0 ? -8 : k === 3 ? -9 : 5) + Lb(PX, PY, -1.65, 3.2, ['y = ', ['f', 'x^2 − 1', 'x − 1']], BLU, 's'); }); };
  /* 일반: x ≠ a 에서 y = g(x), x = a 에서 k */
  var C2HG = (function () { var f = function (x) { return .16 * x * x + .5 * x + .7; }, a = 1.8, L = f(a); return G({ x: [-1.6, 4], y: [-.6, 3.6], uy: 36, xt: [], yt: [], c: [FN(f, { d: [-1.6, 3.2] })], d: [[a, 0, a, L], [0, L, a, L]], p: [[a, L, 0, '']] }, function (PX, PY) { return mt(PX(a), PY(0) + 17, 'a', { z: 15 }) + mt(PX(0) - 7, PY(L) + 5, 'k', { z: 15, a: 'e', c: RED, b: 1 }) + Lb(PX, PY, 2.75, 2.35, 'y = g(x)', BLU, 's', 6, 6) + Ago(PX, PY, f, .6, 1.5, -6, -8) + Ago(PX, PY, f, 2.65, 2.08, -9, -4); }); })();
  /* 직선 y = x + c 에서 점 (p, p + c) 를 메운 그림. dot 0 빈 점 */
  var C2LN = function (c, p, dot, lab, o) {
    o = o || {}; var h = p + c, f = function (x) { return x + c; }, lo = o.lo === undefined ? -.9 : o.lo, hi = h + 1.7;
    return G({ x: o.x || [-1.4, p + 1.8], y: [lo, hi], uy: o.uy || Math.min(32, 165 / (hi - lo)), xt: tk(p), yt: tk(h), c: [FN(f)], d: [[p, 0, p, h], [0, h, p, h]], p: [[p, h, dot, '']] },
      function (PX, PY) { return Lb(PX, PY, p + (o.dx === undefined ? .35 : o.dx), o.ly === undefined ? h - 1.4 : o.ly, lab, BLU, 's') + (o.lab2 ? Lb(PX, PY, p + (o.dx === undefined ? .35 : o.dx), o.ly === undefined ? h - 1.4 : o.ly, o.lab2, BLU, 's', 0, 17) : '') + Ago(PX, PY, f, p - 1.15, p - .28, -7, -6) + Ago(PX, PY, f, p + 1.15, p + .28, -7, -6); });
  };
  /* (x − 1)/(√(x + 3) − 2) = √(x + 3) + 2, x ≥ −3 */
  var C2HR = function (dot) { var f = function (x) { return x < -3 ? NaN : Math.sqrt(x + 3) + 2; }; return G({ x: [-4, 6], y: [-.7, 5.6], uy: 26, xt: tk(-3, 1), yt: tk(2, 4), c: [FN(f, { d: [-3, 6] })], d: [[1, 0, 1, 4], [0, 4, 1, 4], [-3, 0, -3, 2], [0, 2, -3, 2]], p: [[-3, 2, 1, ''], [1, 4, dot, '']] }, function (PX, PY) { return Lb(PX, PY, 1.7, 2.6, dot ? 'y = f(x)' : ['y = ', ['f', 'x − 1', [['r', 'x + 3'], ' − 2']]], BLU, 's') + Ago(PX, PY, f, -.35, .62, 0, -18) + Ago(PX, PY, f, 2.8, 1.5, 0, -10); }); };

  // ── 곱한 함수 ──
  var C2Z = function (v) {
    return v ? G({ x: [-1.6, 3.4], y: [-2.6, 4.2], uy: 25, xt: tk(1), yt: [], c: [SG([-1.6, -2.6, 1, 0]), SG([1, 0, 3.1, 4.2])], p: [[1, 0, 1, '']] }, function (PX, PY) { return Lb(PX, PY, 1.9, .5, 'y = (x − 1)f(x)', BLU, 's') + Ago(PX, PY, function (x) { return x - 1; }, -.3, .7, -7, -6) + ar(PX(1.8) - 9, PY(1.6) - 3, PX(1.2) - 9, PY(.4) - 3, RED, 2.2); }) :
      G({ x: [-1.6, 3.4], y: [-2.6, 4.2], uy: 25, xt: tk(1), yt: tk(1, 2), c: [SG([-1.6, 1, 1, 1]), SG([1, 2, 3.4, 2])], p: [[1, 1, 0, ''], [1, 2, 1, '']], d: [[1, 0, 1, 2], [0, 2, 1, 2]] }, function (PX, PY) { return Lb(PX, PY, 1.7, 2.6, 'y = f(x)', BLU, 's') + ar(PX(-1.05), PY(1) + 11, PX(.6), PY(1) + 11, RED, 2.2) + ar(PX(2.6), PY(2) + 10, PX(1.3), PY(2) + 10, RED, 2.2); });
  };
  /* 일반: f 는 x = a 에서 끊기고 g(a) = 0 */
  var C2ZG = (function () {
    var a = 1.7, l = function (x) { return .35 * x + .5; }, r = function (x) { return -.3 * x + 3.1; }, g = function (x) { return .8 * (x - a); };
    return G({ x: [-1.7, 4.3], y: [-1.7, 3.5], uy: 32, xt: [], yt: [], c: [FN(l, { d: [-1.7, a] }), FN(r, { d: [a, 4.3] }), FN(g, { d: [-.4, 4.3], col: 1 })], d: [[a, 0, a, r(a)], [0, l(a), a, l(a)], [0, r(a), a, r(a)]], p: [[a, l(a), 0, ''], [a, r(a), 1, ''], [a, 0, 1, '']] },
      function (PX, PY) { return mt(PX(a) + 4, PY(0) + 17, 'a', { z: 15, a: 's' }) + mt(PX(0) - 7, PY(l(a)) + 5, 'α', { z: 15, a: 'e' }) + mt(PX(0) - 7, PY(r(a)) + 5, 'β', { z: 15, a: 'e' }) + Lb(PX, PY, 2.6, 2.75, 'y = f(x)', BLU, 's', 4, 2) + Lb(PX, PY, 3, .55, 'y = g(x)', RED, 's', 4, 4); });
  })();
  /* 닫힌구간 [−3, 4] 의 그래프와, (x + 1)(x − 2) 를 곱한 그래프 */
  var C2MG = function (m) {
    var a = m === 1 ? -1 : m === 2 ? 2 : undefined;
    if (m === 3) { var q = function (x) { return (x + 1) * (x - 2) * (x < -1 ? .5 * x + 2.5 : x < 2 ? x + 1 : .5 * x); }; return G({ x: [-3.6, 4.6], y: [-5.5, 20.5], uy: 6.4, xt: tk(-1, 2), yt: [], c: [FN(q, { d: [-3, 4], col: 1 })], p: [[-3, 10, 1, ''], [4, 20, 1, ''], [-1, 0, 1, ''], [2, 0, 1, '']] }, function (PX, PY) { return EX(PX(3.72), PY(18.3), 'y = (x + 1)(x − 2)f(x)', { c: RED, a: 'e', z: 12 }); }); }
    return G({ x: [-3.4, 4.4], y: [-.7, 3.7], uy: 32, grid: 1, c: [SG([-3, 1, -1, 2]), SG([-1, 0, 2, 3]), SG([2, 1, 4, 2])], p: [[-3, 1, 1, ''], [4, 2, 1, ''], [-1, 2, 1, ''], [-1, 0, 0, ''], [2, 3, 0, ''], [2, 1, 1, '']] }, function (PX, PY) { return C2BAND(PX, PY, a, -.4, 3.4); });
  };
  /* f(x) = x + 1 (x < 2), −x + 1 (x ≥ 2) 와 g(x) = 2x − 4 */
  var C2M4 = function (v) {
    return v ? G({ x: [-1.8, 3.9], y: [-6, 2.6], uy: 19, xt: tk(2), yt: [], c: [PL([-4, -2, 2], { d: [-1.8, 2] }), PL([-4, 6, -2], { d: [2, 3.6] })], p: [[2, 0, 1, '']] }, function (PX, PY) { return Lb(PX, PY, 1.3, 1.5, 'y = f(x)g(x)', BLU, 's', 0); }) :
      G({ x: [-1.8, 4.4], y: [-3.6, 3.7], uy: 22, xt: tk(2), yt: tk(-1, 3), c: [PL([1, 1], { d: [-1.8, 2] }), PL([1, -1], { d: [2, 4.4] })], d: [[2, -1, 2, 3], [0, 3, 2, 3], [0, -1, 2, -1]], p: [[2, 3, 0, ''], [2, -1, 1, '']] }, function (PX, PY) { return Lb(PX, PY, 2.35, 1.6, 'y = f(x)', BLU, 's'); });
  };
  /* f(x) = x (x < 1), x + 2 (x ≥ 1) 와 f(x){f(x) − 4} */
  var C2CMP = G({ x: [-.7, 5.7], y: [-.7, 3.7], uy: 38, xt: tk(2, 4, 5), yt: tk(2, 3), c: [SG([0, 0, 2, 2]), SG([2, 0, 5, 3])], d: [[2, 0, 2, 2], [0, 2, 4, 2], [4, 0, 4, 2], [5, 0, 5, 3], [0, 3, 5, 3]], p: [[2, 2, 0, ''], [2, 0, 1, ''], [5, 3, 1, '']] }, function (PX, PY) { return Lb(PX, PY, 3.3, 2.75, 'y = f(x)', BLU, 'e'); });   /* f(x) = x (x < 2), x − 2 (x ≥ 2) */
  var C2GF = G({ x: [-3.3, 3.7], y: [-2.3, 3.7], uy: 30, xt: tk(-2, 1), yt: tk(2, -1), c: [PL([2, 1], { d: [-3.1, 0] }), PL([-1, 1], { d: [0, 3.5] })], p: [[0, 2, 0, ''], [0, -1, 1, '']] }, function (PX, PY) { return Lb(PX, PY, 2.2, 2.1, 'y = f(x)', BLU, 'e'); });   /* f(x) = x + 2 (x < 0), x − 1 (x ≥ 0) */
  var C2SH = G({ x: [-3.9, 7.7], y: [-1.8, 7.1], uy: 19, xt: tk(-2, 6), yt: tk(2, 6), c: [PL([2, 1], { d: [-3.7, 0] }), PL([6, -1], { d: [0, 7.5] })], p: [[0, 2, 1, ''], [0, 6, 0, ''], [-2, 0, 1, ''], [6, 0, 1, '']] }, function (PX, PY) { return Lb(PX, PY, 3.1, 3.5, 'y = f(x)', BLU, 's'); });   /* f(x) = x + 2 (x ≤ 0), −x + 6 (x > 0) */
  var C2AV = G({ x: [-1.9, 5.9], y: [-6.8, 7.2], uy: 14, xt: tk(2, 5), yt: tk(3, -3), c: [PL([-5, 1], { d: [-1.5, 2], thin: 1, dash: 1 }), PL([5, -1], { d: [-1.5, 2] }), PL([1, 1], { d: [2, 5.6] })], p: [[2, 3, 1, ''], [2, -3, 0, '']] }, function (PX, PY) { return Lb(PX, PY, 2.9, 2.1, 'y = |f(x)|', BLU, 's'); });   /* a = 2 일 때 |f(x)|: |x − 5| (x < 2), |x + 1| (x ≥ 2). 점선은 y = x − 5 */
  var C2KK = function (v) {
    return v ? G({ x: [-1.2, 3.2], y: [-4.8, 4.6], uy: 17, xt: tk(1), yt: tk(-3), c: [PL([0, -4, 1], { d: [-.95, 1] }), PL([-4, 0, 1], { d: [1, 2.9] })], d: [[1, -3, 1, 0], [0, -3, 1, -3]], p: [[1, -3, 1, '']] }, function (PX, PY) { return Lb(PX, PY, 1.95, -2.2, 'y = f(x){f(x) − 4}', BLU, 'm', 26); }) :
      G({ x: [-1.8, 3.2], y: [-1.7, 5.2], uy: 24, xt: tk(1), yt: tk(1, 3), c: [PL([0, 1], { d: [-1.6, 1] }), PL([2, 1], { d: [1, 3.1] })], d: [[1, 0, 1, 3], [0, 1, 1, 1], [0, 3, 1, 3]], p: [[1, 1, 0, ''], [1, 3, 1, '']] }, function (PX, PY) { return Lb(PX, PY, 1.75, 2.8, 'y = f(x)', BLU, 's'); });
  };
  /* f(x) = −1 (x < 0), 1 (x ≥ 0) 와 f(x)², |f(x)| */
  var C2SQF = function (v) { return G({ x: [-3, 3], y: [-1.7, 1.9], uy: 36, xt: [], yt: tk(-1, 1), c: v ? [SG([-3, 1, 3, 1], { col: 1 })] : [SG([-3, -1, 0, -1]), SG([0, 1, 3, 1])], p: v ? [[0, 1, 1, '']] : [[0, -1, 0, ''], [0, 1, 1, '']] }, function (PX, PY) { return v ? Lb(PX, PY, .5, .4, v === 1 ? 'y = f(x)f(x)' : 'y = |f(x)|', RED, 's') : Lb(PX, PY, .5, .4, 'y = f(x)', BLU, 's'); }); };

  // ── (x − a)f(x) = g(x) ──
  /* (x − 1)f(x) = x² − 1 을 만족시키는 그래프: f(1) = v */
  var C2EQ = function (v) { return G({ x: [-1.7, 3.6], y: [-.8, 4.3], uy: 30, xt: tk(1), yt: tk(2), c: [PL([1, 1])], d: [[1, 0, 1, Math.max(2, v)], [0, 2, 1, 2]], p: v === 2 ? [[1, 2, 1, '']] : [[1, 2, 0, ''], [1, v, 1, '']] }, function (PX, PY) { return Lb(PX, PY, 1, v, 'f(1) = ' + v, RED, v === 3 ? 'm' : 's', v === 3 ? 0 : 10, v === 2 ? 15 : v === 0 ? -8 : v === 3 ? -9 : 5) + Lb(PX, PY, -.35, 1.4, 'y = f(x)', BLU, 'e', -2); }); };
  var C2EG = (function () { var f = function (x) { return .16 * x * x + .5 * x + .7; }, a = 1.8, L = f(a); return G({ x: [-1.6, 4], y: [-.6, 3.6], uy: 36, xt: [], yt: [], c: [FN(f, { d: [-1.6, 3.2] })], d: [[a, 0, a, L], [0, L, a, L]], p: [[a, L, 1, '']] }, function (PX, PY) { return mt(PX(a), PY(0) + 17, 'a', { z: 15 }) + mt(PX(0) - 6, PY(L) + 5, 'f(a)', { z: 14, a: 'e', c: RED, b: 1 }) + Lb(PX, PY, 2.75, 2.35, 'y = f(x)', BLU, 's', 6, 6) + Ago(PX, PY, f, .6, 1.5, -6, -8) + Ago(PX, PY, f, 2.65, 2.08, -9, -4); }); })();
  var C2TWOP = G({ x: [-2.8, 3], y: [-.8, 5.6], uy: 25, xt: tk(-1, 1), yt: tk(2, 4), c: [PL([3, 1])], d: [[1, 0, 1, 4], [0, 4, 1, 4], [-1, 0, -1, 2], [0, 2, -1, 2]], p: [[1, 4, 1, ''], [-1, 2, 1, '']] }, function (PX, PY) { return Lb(PX, PY, 1.3, 2.9, 'y = f(x)', BLU, 's'); });
  /* 4/(√x + 2), x ≥ 0 */
  var C2Q3 = (function () { var f = function (x) { return x < 0 ? NaN : 4 / (Math.sqrt(x) + 2); }; return G({ x: [-1, 9.4], y: [-.4, 2.6], uy: 46, xt: tk(4), yt: tk(1, 2), c: [FN(f, { d: [0, 9.4] })], d: [[4, 0, 4, 1], [0, 1, 4, 1]], p: [[0, 2, 1, ''], [4, 1, 1, '']] }, function (PX, PY) { return Lb(PX, PY, 4.9, 1.45, 'y = f(x)', BLU, 's') + Ago(PX, PY, f, 1.9, 3.4, 2, -11) + Ago(PX, PY, f, 6.8, 4.7, 0, 12); }); })();

  // ── 최대·최소 정리 ──
  /* 닫힌구간과 열린구간에서의 x² − 2x + 2 */
  var C2MX = function (v) {
    return G({ x: [-2.4, 3.4], y: [-.7, 5.9], uy: 25, xt: tk(-1, 1, 2), yt: tk(1, 5), c: [PL([2, -2, 1], { d: [-1, 2] })], p: [[-1, 5, v ? 0 : 1, ''], [2, 2, v ? 0 : 1, ''], [1, 1, 1, '']], d: [[-1, 0, -1, 5], [2, 0, 2, 2], [0, 5, -1, 5], [0, 1, 1, 1], [1, 0, 1, 1]] },
      function (PX, PY) { return Lb(PX, PY, .35, 3.1, 'y = x^2 − 2x + 2', BLU, 's', 2) + (v ? '' : tx(PX(-1) - 9, PY(5) + 4, '최대', { a: 'e', c: RED, z: 12.5 }) + ci(PX(-1), PY(5), 4, RED)) + tx(PX(1) + 6, PY(1) + 16, '최소', { a: 's', c: RED, z: 12.5 }) + ci(PX(1), PY(1), 4, RED); });
  };
  /* 일반: 닫힌구간 [a, b] 에서 연속 */
  var C2MM = (function () {
    var f = function (x) { return .35 * (x - 1) * (x - 2.4) * (x - 4.4) + 1.75; }, a = .75, b = 4.5, xM = 1.6135, xm = 3.5865;
    return G({ x: [-.8, 5.4], y: [-.6, 3], uy: 44, xt: [], yt: [], c: [FN(f, { d: [a, b] })], d: [[a, 0, a, f(a)], [b, 0, b, f(b)], [0, f(xM), xM, f(xM)], [0, f(xm), xm, f(xm)]], p: [[a, f(a), 1, ''], [b, f(b), 1, '']] },
      function (PX, PY) { return mt(PX(a), PY(0) + 17, 'a', { z: 15 }) + mt(PX(b), PY(0) + 17, 'b', { z: 15 }) + ci(PX(xM), PY(f(xM)), 4, RED) + ci(PX(xm), PY(f(xm)), 4, RED) + tx(PX(xM), PY(f(xM)) - 10, '최대', { z: 12.5, c: RED }) + tx(PX(xm), PY(f(xm)) + 17, '최소', { z: 12.5, c: RED }) + Lb(PX, PY, 3, 2.1, 'y = f(x)', BLU, 's'); });
  })();
  /* 조건이 빠지면: v 0 닫힌구간 [0, 2] 의 y = x · 1 열린구간 (0, 2) · 2 가운데가 끊김 */
  var C2MB = function (v) {
    return v === 2 ? G({ x: [-1, 3.2], y: [-.6, 2.9], uy: 44, xt: tk(1, 2), yt: tk(1, 2), c: [SG([0, 1, 1, 2]), SG([1, 1, 2, 0])], d: [[1, 0, 1, 2], [0, 2, 1, 2], [0, 1, 1, 1]], p: [[0, 1, 1, ''], [1, 2, 0, ''], [1, 1, 1, ''], [2, 0, 1, '']] }, function (PX, PY) { return Lb(PX, PY, 1.65, 1.1, 'y = f(x)', BLU, 's') + ci(PX(2), PY(0), 4, RED) + tx(PX(2) + 8, PY(0) - 9, '최소', { z: 12.5, c: RED, a: 's' }); }) :
      G({ x: [-1, 3.2], y: [-.6, 2.9], uy: 44, xt: tk(2), yt: tk(2), c: [SG([0, 0, 2, 2])], d: [[2, 0, 2, 2], [0, 2, 2, 2]], p: [[0, 0, v ? 0 : 1, ''], [2, 2, v ? 0 : 1, '']] }, function (PX, PY) { return Lb(PX, PY, 1.15, .85, 'y = x', BLU, 's', 4) + (v ? '' : ci(PX(0), PY(0), 4, RED) + ci(PX(2), PY(2), 4, RED) + tx(PX(2) + 9, PY(2) + 4, '최대', { z: 12.5, c: RED, a: 's' }) + tx(PX(0) - 7, PY(0) - 8, '최소', { z: 12.5, c: RED, a: 'e' })); });
  };
  /* 이차함수: 구간 [p, q] 안을 굵게. L = [[x, y, '최대', dx, dy, 맞춤], …] */
  var C2QF = function (c, p, q, o) {
    var f = function (x) { return c[0] + c[1] * x + c[2] * x * x; };
    return G({ x: o.x, y: o.y, uy: o.uy, xt: o.xt, yt: o.yt, c: [PL(c, { thin: 1, dash: 1 }), PL(c, { d: [p, q] })], d: o.d || [[p, 0, p, f(p)], [q, 0, q, f(q)]], p: [[p, f(p), 1, ''], [q, f(q), 1, '']] },
      function (PX, PY) { return o.L.map(function (l) { return ci(PX(l[0]), PY(l[1]), 4, RED) + tx(PX(l[0]) + l[3], PY(l[1]) + l[4], l[2], { z: 12.5, c: RED, a: l[5] || 's' }); }).join('') + (o.lab ? Lb(PX, PY, o.lab[1], o.lab[2], o.lab[0], BLU, o.lab[3] || 's') : ''); });
  };
  var C2MV1 = C2QF([4, -2, 1], -1, 4, { x: [-2.6, 5.4], y: [-1.2, 13.6], uy: 11.5, xt: tk(-1, 1, 4), yt: tk(3, 7, 12), d: [[-1, 0, -1, 7], [4, 0, 4, 12], [1, 0, 1, 3], [0, 7, -1, 7], [0, 12, 4, 12], [0, 3, 1, 3]], L: [[4, 12, '최대', -8, 14, 'e'], [1, 3, '최소', 6, 17, 's']], lab: ['y = x^2 − 2x + 4', .18, 8.6] });
  var C2MV2 = C2QF([1, 4, -1], 0, 3, { x: [-1.4, 6.6], y: [-1.2, 6.2], uy: 22, xt: tk(2, 3), yt: tk(1, 4, 5), d: [[2, 0, 2, 5], [3, 0, 3, 4], [0, 5, 2, 5], [0, 4, 3, 4]], L: [[2, 5, '최대', 2, -9, 'm'], [0, 1, '최소', 9, 5, 's']], lab: ['y = −x^2 + 4x + 1', 3.7, 3.6] });
  var C2MT = C2QF([2, -2, 1], 2, 3, { x: [-1.4, 4.2], y: [-.8, 6.2], uy: 23, xt: tk(1, 2, 3), yt: tk(1, 2, 5), d: [[2, 0, 2, 2], [3, 0, 3, 5], [1, 0, 1, 1], [0, 2, 2, 2], [0, 5, 3, 5], [0, 1, 1, 1]], L: [[2, 2, '최소', 9, 5, 's'], [3, 5, '최대', 9, 5, 's']] });
  var C2MQ = C2QF([2, -2, 1], 2, 3, { x: [-1.4, 4.2], y: [-.8, 6.2], uy: 23, xt: tk(1, 2, 3), yt: [], d: [[2, 0, 2, 2], [3, 0, 3, 5], [1, 0, 1, 1]], L: [], lab: ['y = x^2 − 2x + 2', -.95, 5.2] });
  var C2MK = C2QF([4, -2, 1], -1, 2, { x: [-2.4, 3.6], y: [-1, 8.2], uy: 18, xt: tk(-1, 1, 2), yt: tk(3, 7), d: [[-1, 0, -1, 7], [2, 0, 2, 4], [1, 0, 1, 3], [0, 7, -1, 7], [0, 3, 1, 3]], L: [[-1, 7, '최대', -8, 5, 'e'], [1, 3, '최소', 6, 17, 's']], lab: ['y = x^2 − 2x + 4', .3, 5.9] });
  /* 6/(x + 2) 와 √(2x + 1) */
  var C2MR = function (v) {
    var f = v ? function (x) { return x < -.5 ? NaN : Math.sqrt(2 * x + 1); } : function (x) { return x <= -1.5 ? NaN : 6 / (x + 2); }, p = v ? 0 : 1, q = 4;
    return G({ x: [-1.4, 5.8], y: [-.6, v ? 3.8 : 3.4], uy: v ? 36 : 40, xt: v ? tk(4) : tk(1, 4), yt: v ? tk(1, 3) : tk(1, 2), c: [FN(f, { thin: 1, dash: 1, d: [v ? -.5 : -.12, 5.8] }), FN(f, { d: [p, q] })], d: [[p, 0, p, f(p)], [q, 0, q, f(q)], [0, f(p), p, f(p)], [0, f(q), q, f(q)]], p: [[p, f(p), 1, ''], [q, f(q), 1, '']] },
      function (PX, PY) { return ci(PX(p), PY(f(p)), 4, RED) + ci(PX(q), PY(f(q)), 4, RED) + (v ? tx(PX(0) + 15, PY(1) + 17, '최소', { z: 12.5, c: RED, a: 's' }) + tx(PX(4), PY(3) - 9, '최대', { z: 12.5, c: RED }) + Lb(PX, PY, 1.7, 1.4, ['y = ', ['r', '2x + 1']], BLU, 's') : tx(PX(1) + 8, PY(2) - 5, '최대', { z: 12.5, c: RED, a: 's' }) + tx(PX(4), PY(1) - 9, '최소', { z: 12.5, c: RED }) + Lb(PX, PY, 2.4, 1.95, ['y = ', ['f', '6', 'x + 2']], BLU, 's')); });
  };

  // ── 사잇값 정리 ──
  var C2GR = function (x) { var t = (x - 1) / 3.5; return 1 + 2 * t * t * (3 - 2 * t); };
  var C2KEY = G({ x: [-1.1, 5.2], y: [-.6, 3.7], uy: 36, xt: [], yt: [], c: [FN(C2GR, { d: [1, 4.5] })], d: [[1, 0, 1, 1], [4.5, 0, 4.5, 3], [0, 1, 1, 1], [0, 3, 4.5, 3], [0, 2, 2.75, 2], [2.75, 0, 2.75, 2]], p: [[1, 1, 1, ''], [4.5, 3, 1, ''], [2.75, 2, 1, '']] },
    function (PX, PY) { return mt(PX(0) - 6, PY(1) + 4, '150', { z: 13, a: 'e' }) + mt(PX(0) - 6, PY(2) + 4, '160', { z: 13, a: 'e', c: RED, b: 1 }) + mt(PX(0) - 6, PY(3) + 4, '170', { z: 13, a: 'e' }) + tx(PX(1), PY(0) + 16, '입학한 날', { z: 12 }) + tx(PX(4.5), PY(0) + 16, '오늘', { z: 12 }) + tx(PX(2.75), PY(0) + 16, '이날', { z: 12, c: RED }) + ci(PX(2.75), PY(2), 4, RED); });
  var C2LVL = function (v) {
    var k = 1.5 + .5 * v, c = Math.sqrt(k), ks = ['1.5', '2', '2.5', '3'][v];
    return G({ x: [-.6, 3], y: [-.6, 4.7], uy: 31, xt: tk(1, 2), yt: tk(1, 4), c: [PL([0, 0, 1], { d: [1, 2] }), SG([0, k, 3, k], { col: 1, thin: 1 })], d: [[1, 0, 1, 1], [2, 0, 2, 4], [0, 1, 1, 1], [0, 4, 2, 4], [c, 0, c, k]], p: [[1, 1, 1, ''], [2, 4, 1, ''], [c, k, 1, '']] },
      function (PX, PY) { return Lb(PX, PY, 2.25, k, 'y = ' + ks, RED, 's', 0, -6) + mt(PX(c), PY(0) + 16, 'c', { z: 14, c: RED, b: 1 }) + Lb(PX, PY, 1.05, 3.95, 'y = x^2', BLU, 'm', 8, -8) + ci(PX(c), PY(k), 4, RED); });
  };
  /* 일반: f(a) 와 f(b) 사이의 높이 k */
  var C2IV = G({ x: [-1.1, 5.2], y: [-.6, 3.7], uy: 36, xt: [], yt: [], c: [FN(C2GR, { d: [1, 4.5] }), SG([0, 2, 5.1, 2], { col: 1, thin: 1 })], d: [[1, 0, 1, 1], [4.5, 0, 4.5, 3], [0, 1, 1, 1], [0, 3, 4.5, 3], [2.75, 0, 2.75, 2]], p: [[1, 1, 1, ''], [4.5, 3, 1, ''], [2.75, 2, 1, '']] },
    function (PX, PY) { return mt(PX(0) - 6, PY(1) + 5, 'f(a)', { z: 14, a: 'e' }) + mt(PX(0) - 6, PY(2) + 5, 'k', { z: 15, a: 'e', c: RED, b: 1 }) + mt(PX(0) - 6, PY(3) + 5, 'f(b)', { z: 14, a: 'e' }) + mt(PX(1), PY(0) + 17, 'a', { z: 15 }) + mt(PX(4.5), PY(0) + 17, 'b', { z: 15 }) + mt(PX(2.75), PY(0) + 17, 'c', { z: 15, c: RED, b: 1 }) + Lb(PX, PY, 4.5, 2, 'y = k', RED, 's', 6, -6) + ci(PX(2.75), PY(2), 4, RED) + Lb(PX, PY, 2.05, 2.42, 'y = f(x)', BLU, 'm', 8, 0); });
  /* 같은 높이를 1번 · 3번 지난다 */
  var C2MANY = function (v) {
    var f = v ? function (x) { return .42 * (x - 1.4) * (x - 2.7) * (x - 4) + 1.9; } : function (x) { return .5 + .75 * (x - .8); }, a = v ? .95 : .8, b = v ? 4.45 : 4.4, cs = v ? [1.4, 2.7, 4] : [2.667], k = 1.9;
    return G({ x: [-1.1, 5.3], y: [-.6, 3.6], uy: 36, xt: [], yt: [], c: [FN(f, { d: [a, b] }), SG([0, k, 5.2, k], { col: 1, thin: 1 })], d: [[a, 0, a, f(a)], [b, 0, b, f(b)]].concat(cs.map(function (c) { return [c, 0, c, k]; })), p: [[a, f(a), 1, ''], [b, f(b), 1, '']] },
      function (PX, PY) { return mt(PX(a), PY(0) + 17, 'a', { z: 15 }) + mt(PX(b) + (v ? 2 : 0), PY(0) + 17, 'b', { z: 15 }) + mt(PX(0) - 7, PY(k) + 5, 'k', { z: 15, a: 'e', c: RED, b: 1 }) + cs.map(function (c) { return ci(PX(c), PY(k), 4, RED) + mt(PX(c), PY(0) + 17, 'c', { z: 15, c: RED, b: 1 }); }).join('') + Lb(PX, PY, v ? 2.6 : 3.1, v ? 2.75 : 3.0, 'y = f(x)', BLU, v ? 's' : 'e'); });
  };
  var C2IV5 = (function () { var c = 1 + Math.sqrt(6); return G({ x: [-1.2, 5], y: [-1.6, 9], uy: 15, xt: tk(2, 4), yt: tk(5, 8), c: [PL([0, -2, 1], { d: [2, 4] }), SG([0, 5, 5, 5], { col: 1, thin: 1 })], d: [[4, 0, 4, 8], [0, 8, 4, 8], [c, 0, c, 5]], p: [[2, 0, 1, ''], [4, 8, 1, '']] }, function (PX, PY) { return ci(PX(c), PY(5), 4, RED) + mt(PX(c), PY(0) + 16, 'c', { z: 14, c: RED, b: 1 }) + Lb(PX, PY, 4, 5, 'y = 5', RED, 's', 7, 15) + Lb(PX, PY, 2.85, 3, 'y = x^2 − 2x', BLU, 'e', -8, 0); }); })();
  /* 1 에서 끊겨 높이 2 를 건너뛴다: x (0 ≤ x < 1), x + 2 (1 ≤ x ≤ 2) */
  var C2SKP = G({ x: [-1, 3.2], y: [-.7, 4.6], uy: 30, xt: tk(1, 2), yt: tk(1, 2, 3, 4), c: [SG([0, 0, 1, 1]), SG([1, 3, 2, 4]), SG([0, 2, 3.1, 2], { col: 1, thin: 1 })], d: [[1, 0, 1, 3], [0, 1, 1, 1], [0, 3, 1, 3], [2, 0, 2, 4], [0, 4, 2, 4]], p: [[0, 0, 1, ''], [1, 1, 0, ''], [1, 3, 1, ''], [2, 4, 1, '']] }, function (PX, PY) { return Lb(PX, PY, 2.35, 2, 'y = 2', RED, 's', 0, -6) + Lb(PX, PY, 1.14, 2.42, 'y = f(x)', BLU, 's', 0, 0); });

  // ── 방정식의 실근 ──
  var C2UP = function (x) { var t = (x - 1) / 2; return -1.5 + 3.5 * t * t * (3 - 2 * t); };
  var C2ZC = G({ x: [-.5, 4], y: [-2.1, 2.7], uy: 32, xt: [], yt: [], c: [FN(C2UP, { d: [1, 3] })], d: [[1, 0, 1, -1.5], [3, 0, 3, 2]], p: [[1, -1.5, 1, ''], [3, 2, 1, '']] },
    function (PX, PY) { return mt(PX(1) + 9, PY(-1.5) + 14, 'f(a) < 0', { z: 14, a: 's', c: BLU, b: 1 }) + mt(PX(3) + 2, PY(2) - 9, 'f(b) > 0', { z: 14, a: 'm', c: BLU, b: 1 }) + ci(PX(1.905), PY(0), 4, RED) + mt(PX(1.905) + 5, PY(0) + 17, 'c', { z: 15, c: RED, a: 's', b: 1 }) + mt(PX(1), PY(0) - 7, 'a', { z: 15 }) + mt(PX(3), PY(0) + 17, 'b', { z: 15 }); });
  var C2R1 = G({ x: [-.7, 3], y: [-2.2, 8], uy: 16, xt: tk(1, 2), yt: tk(-1, 7), c: [PL([-3, 1, 0, 1], { d: [1, 2] })], d: [[1, -1, 1, 0], [2, 0, 2, 7], [0, 7, 2, 7], [0, -1, 1, -1]], p: [[1, -1, 1, ''], [2, 7, 1, '']] }, function (PX, PY) { var c = RT0(function (x) { return x * x * x + x - 3; }, 1, 2); return ci(PX(c), PY(0), 4, RED) + tx(PX(c) + 9, PY(0) + 15, '실근', { z: 12.5, c: RED, a: 's' }) + Lb(PX, PY, 1.62, 4.2, 'y = x^3 + x − 3', BLU, 'e', -6, -8); });
  /* x³ − 3x + 1 과 함숫값의 부호 */
  var C2R3 = function (m) {
    return ['stack', [G({ x: [-2.7, 2.7], y: [-2.4, 4], uy: 23, xt: tk(-2, -1, 1, 2), yt: [], c: [PL([1, -3, 0, 1])], p: [[-2, -1, 1, ''], [-1, 3, 1, ''], [0, 1, 1, ''], [1, -1, 1, ''], [2, 3, 1, '']] }, function (PX, PY) { var q = function (x) { return x * x * x - 3 * x + 1; }; return [RT0(q, -2, -1), RT0(q, 0, 1), RT0(q, 1, 2)].map(function (r) { return ci(PX(r), PY(0), 4, RED); }).join('') + Lb(PX, PY, .45, 2.6, 'y = f(x)', BLU, 's'); }),
      ['tbl', { cn: 'x', cols: ['−2', '−1', '0', '1', '2'], lw: 46, cw: 48, rows: [{ n: 'f(x)', v: ['−1', '3', '1', '−1', '3'] }, { n: '부호', v: ['−', '+', '+', '−', '+'], c: RED }] }]]];
  };
  /* y = x³ + 3x 와 직선 y = k, 열린구간 (1, 2) */
  var C2RK = (function () { var k = 9, c = RT0(function (x) { return x * x * x + 3 * x - 9; }, 1, 2); return G({ x: [-.8, 3], y: [-1.4, 15.4], uy: 10, xt: tk(1, 2), yt: tk(4, 14), c: [PL([0, 3, 0, 1], { d: [1, 2] }), SG([0, k, 2.9, k], { col: 1, thin: 1 })], d: [[1, 0, 1, 4], [0, 4, 1, 4], [2, 0, 2, 14], [0, 14, 2, 14], [c, 0, c, k]], p: [[1, 4, 0, ''], [2, 14, 0, '']] }, function (PX, PY) { return ci(PX(c), PY(k), 4, RED) + mt(PX(0) - 6, PY(k) + 5, 'k', { z: 15, a: 'e', c: RED, b: 1 }) + Lb(PX, PY, 2.35, k, 'y = k', RED, 's', 0, -6) + Lb(PX, PY, .25, 11, 'y = x^3 + 3x', BLU, 's', 0, 0); }); })();
  /* 함숫값 네 개: f(0) = 1, f(1) = −2, f(2) = 3, f(3) = −1 */
  var C2PT = function (m) {
    var f = function (x) { return 1 - 38 * x / 3 + 12.5 * x * x - 17 * x * x * x / 6; };
    return G({ x: [-.9, 4], y: [-3.3, 4.3], uy: 22, xt: tk(1, 2, 3), yt: tk(-2, -1, 1, 3), c: m ? [FN(f, { d: [0, 3] })] : [], d: [[1, -2, 1, 0], [0, -2, 1, -2], [2, 0, 2, 3], [0, 3, 2, 3], [3, -1, 3, 0], [0, -1, 3, -1]], p: [[0, 1, 1, ''], [1, -2, 1, ''], [2, 3, 1, ''], [3, -1, 1, '']] }, function (PX, PY) { return m ? [RT0(f, 0, 1), RT0(f, 1, 2), RT0(f, 2, 3)].map(function (r) { return ci(PX(r), PY(0), 4, RED); }).join('') + Lb(PX, PY, 2.75, 3.1, 'y = f(x)', BLU, 's') : ''; });
  };
  /* f(1) = 3, f(4) = 2 인 연속함수와 직선 y = x */
  var C2FX = (function () { var f = function (x) { return 3 - (x - 1) / 3 + .28 * (x - 1) * (4 - x); }, c = RT0(function (x) { return f(x) - x; }, 1, 4); return G({ x: [-.9, 5.6], y: [-.7, 4.7], uy: 31, xt: tk(1, 4), yt: tk(1, 2, 3, 4), c: [FN(f, { d: [1, 4] }), PL([0, 1], { d: [-.6, 4.6], col: 1, thin: 1 })], d: [[1, 0, 1, 3], [0, 3, 1, 3], [0, 1, 1, 1], [4, 0, 4, 4], [0, 2, 4, 2], [0, 4, 4, 4]], p: [[1, 3, 1, ''], [4, 2, 1, '']] }, function (PX, PY) { return ci(PX(c), PY(c), 4, RED) + Lb(PX, PY, 2.0, 3.42, 'y = f(x)', BLU, 'm', 0, 0) + Lb(PX, PY, 2, 1.45, 'y = x', RED, 's', 4, 4); }); })();
  var C2SGN = G({ x: [-.6, 4.4], y: [-1.1, 2.4], uy: 38, xt: tk(1, 3), yt: [], c: [FN(function (x) { return 2 * (x - 1.5) * (x - 2.5); }, { d: [1, 3] })], d: [[1, 0, 1, 1.5], [3, 0, 3, 1.5]], p: [[1, 1.5, 1, ''], [3, 1.5, 1, '']] }, function (PX, PY) { return ci(PX(1.5), PY(0), 4, RED) + ci(PX(2.5), PY(0), 4, RED) + mt(PX(1), PY(1.5) - 9, 'f(1) > 0', { z: 14, c: BLU, b: 1 }) + mt(PX(3) + 4, PY(1.5) - 9, 'f(3) > 0', { z: 14, c: BLU, b: 1 }); });
  /* 1/x 는 부호가 바뀌어도 x축을 지나지 않는다 */
  var C2RV = G({ x: [-2.4, 2.4], y: [-3, 3], uy: 27, xt: tk(-1, 1), yt: tk(-1, 1), c: [FN(function (x) { return Math.abs(x) < .05 ? NaN : 1 / x; })], d: [[1, 0, 1, 1], [0, 1, 1, 1], [-1, 0, -1, -1], [0, -1, -1, -1]], p: [[1, 1, 1, ''], [-1, -1, 1, '']] }, function (PX, PY) { return Lb(PX, PY, .75, 2.1, ['y = ', ['f', '1', 'x']], BLU, 's'); });
  /* 반씩 나누어 좁히기: x³ + x − 1 = 0 */
  var C2BI = function (v) {
    var A = [[0, 1], [.5, 1], [.5, .75], [.625, .75]][v], nm = [['0', '1'], ['0.5', '1'], ['0.5', '0.75'], ['0.625', '0.75']][v], f = function (x) { return x * x * x + x - 1; };
    return G({ x: [-.18, 1.2], y: [-1.15, 1.15], uy: 70, xt: [], yt: tk(-1, 1), c: [FN(f, { d: [0, 1] })], p: [[0, -1, 1, ''], [1, 1, 1, '']] }, function (PX, PY) { return rc(PX(A[0]), PY(1.1), PX(A[1]) - PX(A[0]), PY(-1.1) - PY(1.1), K.fAMB, AMB, 1.2, 2) + ci(PX(A[0]), PY(f(A[0])), 4.2, BLU) + ci(PX(A[1]), PY(f(A[1])), 4.2, BLU) + ci(PX(RT0(f, 0, 1)), PY(0), 4, RED) + Lb(PX, PY, .035, .5, 'y = x^3 + x − 1', BLU, 's') + mt(PX(1) + 6, PY(0) + 13, '1', { z: 10.5, a: 's' }); });
  };

  // ════════ 함수의 연속 (C2) · 글 ════════
  var C2Q12 = fr(X2 + ' − 1', 'x − 1'), LL = function (a, b) { return lim('x→' + a + '−', b); }, LR = function (a, b) { return lim('x→' + a + '+', b); };
  L.add('C2', [
    // ── 0. 연속의 뜻 ──
    { id: 'mean', n: '연속의 뜻', s: '극한값이 함숫값과 같다', ty: [], chk: [],
      gist: { f: ['c2three'], box: [NB('함수 f(x) 가') + ' ' + NB('x = a 에서') + ' 연속일 조건', LL('a', 'f(x)') + ' = ' + LR('a', 'f(x)') + ' = f(a)'],
        t: ['x = a 에서 <b>연속</b>이라는 것은 함숫값 f(a) 가 있고, 극한값도 있고, 그 둘이 같다는 뜻이다. 그림처럼 셋 가운데 하나라도 깨지면 불연속이다.', '꺾이기만 한 곳은 연속이다. 좌극한, 우극한, 함숫값이 모두 같기 때문이다.'] },
      cards: [
        { k: 'hook', h: '디딤돌이 놓인 자리',
          t0: ['개울을 건너는 길 한가운데에 디딤돌이 놓일 자리가 하나 있다. 4가지 경우를 눌러 본다.'],
          f: ['c2stone'], ctl: { k: 'tabs', o: ['제자리', '없음', '어긋남', '딴 높이'], v: 0 },
          cap: function (v) { return ['길이 향하는 높이에 돌이 놓여 있다. 걸음이 끊기지 않는다.', '돌이 없다. 향하는 높이는 보여도 디딜 곳이 없다.', '왼쪽 길과 오른쪽 길이 향하는 높이가 서로 다르다. 돌을 어디에 놓아도 한쪽과는 어긋난다.', '돌은 있는데 길이 향하는 높이에 있지 않다. 발이 닿지 않는다.'][v]; },
          t: ['걸음이 끊기지 않는 것은 「제자리」뿐이다. 양쪽 길이 <em>향하는 높이</em>가 같고, 바로 <em>그 높이에 돌이 있을 때</em>다. 이것이 <b>연속</b>이다.'] },
        { k: 'see', h: '그래프로 옮기면',
          t0: ['길은 그래프의 선이고, 디딤돌은 속이 찬 점\u00A0●\u00A0이다. 함수 y = f(x) 의 그래프로 x = 1 에서의 4가지 모습을 다시 본다.'],
          f: C2ST, ctl: { k: 'tabs', o: ['제자리', '없음', '어긋남', '딴 높이'], v: 0 },
          cap: function (v) { return ['x 가 1 로 다가갈 때의 극한값이 2 이고 함숫값 f(1) 도 2 다. 이어져 있다.', '극한값 2 는 있지만 함숫값 f(1) 이 없다.', '왼쪽에서는 1 을, 오른쪽에서는 3 을 향한다. 향하는 값이 하나로 정해지지 않는다.', '극한값은 2 인데 함숫값 f(1) 은 3 이다. 둘이 다르다.'][v]; },
          t: ['그래프가 이어져 있다는 말은 “선이 향하는 높이에 그 자리의 점이 찍혀 있다”는 말이다.'] },
        { k: 'word', h: '연속을 가리키는 말', f: C2DEF, cap: 'x 가 a 로 다가갈 때 그래프는 양쪽에서 속이 찬 점 (a, f(a)) 를 향한다.',
          box: ['함수 f(x) 가 실수 a 에 대하여 다음을 모두 만족시킬 때,', NO('(i)') + NB('x = a 에서') + ' ' + NB('함숫값 f(a) 가') + ' 정의되어 있다.', NO('(ii)') + NB('극한값 ' + LM('a', 'f(x)') + ' 가') + ' 존재한다.', NO('(iii)') + GL(LM('a', 'f(x)') + ' = f(a)'), 'f(x) 는 x = a 에서 <b>연속</b>이라고 한다.'],
          ex: ['f(x) = x + 1 은 f(1) = 2 이고 ' + NB(LM('1', '(x + 1)') + ' = 2 이므로') + ' x = 1 에서 연속이다.'],
          t: ['함수 f(x) 가 x = a 에서 연속이 아닐 때, f(x) 는 x = a 에서 <b>불연속</b>이라고 한다.'] },
        { k: 'see', h: '하나라도 깨지면 불연속', f: C2BRK, ctl: { k: 'tabs', o: ['함숫값 없음', '극한값 없음', '둘이 다름'], v: 0 },
          cap: function (v) { return ['x = a 에 속이 빈 점만 있다. f(a) 가 정의되지 않았다. ' + NO('(i)') + '조건이 깨졌다.', '좌극한과 우극한이 서로 다르다. 극한값 ' + LM('a', 'f(x)') + ' 가 존재하지 않는다. ' + NO('(ii)') + '조건이 깨졌다.', 'f(a) 도 있고 극한값도 있는데 두 값이 다르다. ' + NO('(iii)') + '조건이 깨졌다.'][v]; },
          rh: ['까닭', '깨진 조건'], rows: [['함숫값 f(a) 가 없다', NO('(i)')], ['극한값이 없다', NO('(ii)')], ['극한값과 함숫값이 다르다', NO('(iii)')]],
          t: ['극한값이 없는 것은 좌극한과 우극한이 다를 때만이 아니다. x 가 a 로 다가갈 때 함숫값이 발산하는 경우에도 극한값이 없으므로 불연속이다.'] },
        { k: 'rule', h: '한 줄로 줄이면', f: C2SM,
          box: ['함수 f(x) 가', NB('x = a 에서 연속일 조건은'), GL(LL('a', 'f(x)') + ' = ' + LR('a', 'f(x)') + ' = f(a)')],
          ex: ['f(x) = ' + NB(cases([['x + 1', '(x &lt; 1)'], ['3 − x', '(x ≥ 1)']]) + ' 에서'), LL('1', 'f(x)') + ' = 2, ' + LR('1', 'f(x)') + ' = 2, ' + NB('f(1) = 2') + ' 이므로 ' + NB('x = 1 에서') + ' 연속이다.'],
          t: ['세 조건을 한꺼번에 확인하는 줄이다. <em>좌극한, 우극한, 함숫값</em>을 따로 구해서 셋이 같은지 본다. 셋 가운데 하나라도 없거나 다르면 불연속이다.'] },
        { k: 'walk', h: '연속인지 조사하기', q: '다음 함수가 x = 2 에서 연속인지 불연속인지 조사하시오.<br>' + NO('(1)') + NB('f(x) = ' + X2 + ' − 3') + '<br>' + NO('(2)') + NB('f(x) = ' + fr(X2 + ' − 4', 'x − 2')) + '<br>' + NO('(3)') + NB('f(x) = ' + cases([[fr(X2 + ' − 4', 'x − 2'), '(x ≠ 2)'], ['4', '(x = 2)']])),
          steps: [[NO('(1)') + NB('f(2) = 4 − 3 = 1') + ' 이고 ' + NB(LM('2', '(' + X2 + ' − 3)') + ' = 1') + ' 이다. 연속이다.', '함숫값과 극한값이 1 로 같다.', C2E1], [NO('(2)') + NB('x = 2 를') + ' 넣으면 분모가 0 이 된다. 함숫값 f(2) 가 정의되지 않으므로 불연속이다.', '극한값은 4 로 있지만 그 자리에 점이 없다.', C2E2(0)], [NO('(3)') + NB('x ≠ 2 일 때') + ' ' + GL(fr('(x − 2)(x + 2)', 'x − 2') + ' = x + 2') + ' 이므로 ' + GL(LM('2', 'f(x)') + ' = 4'), 'x → 2 는 x 가 2 가 아니면서 2 에 가까워지는 것이므로 x ≠ 2 일 때의 식을 쓴다.'], ['f(2) = 4 로 주어졌으므로 ' + NB(LM('2', 'f(x)') + ' = f(2) 이다.') + ' 연속이다.', '빈 점이 있던 바로 그 높이에 점이 찍혔다.', C2E2(1)]], a: NO('(1)') + '연속 &nbsp;' + NO('(2)') + '불연속 &nbsp;' + NO('(3)') + '연속' },
        { k: 'walk', h: '절댓값이 있는 함수', q: '함수 f(x) = ' + NB(cases([[fr('|x − 1|', 'x − 1'), '(x ≠ 1)'], ['0', '(x = 1)']]) + ' 이') + ' x = 1 에서 연속인지 불연속인지 조사하시오.',
          steps: [['x &lt; 1 이면 |x − 1| = −(x − 1) 이므로 ' + NB(LL('1', 'f(x)') + ' = −1'), 'x − 1 이 음수이므로 절댓값을 풀 때 − 를 붙인다. 그래서 f(x) = −1 이다.'], ['x &gt; 1 이면 |x − 1| = x − 1 이므로 ' + NB(LR('1', 'f(x)') + ' = 1'), 'x − 1 이 양수이므로 그대로 나온다. 그래서 f(x) = 1 이다.', C2AB], ['좌극한과 우극한이 다르므로 극한값 ' + LM('1', 'f(x)') + ' 가 존재하지 않는다. 불연속이다.', 'f(1) = 0 이 있어도, 왼쪽은 −1 을 향하고 오른쪽은 1 을 향하므로 이어질 수 없다.']], a: '불연속' },
        { k: 'trap', h: '극한값이 있으면 연속?', q: '함수 y = f(x) 의 그래프가 아래와 같을 때, f(x) 는 x = 1 에서 연속인가?',
          f: C1HOLE({ dot: 3, name: 'y = f(x)' }),
          bad: 'x = 1 에서 좌극한과 우극한이 2 로 같다. 극한값이 있으니 x = 1 에서 연속이다.', good: '극한값이 있다는 것만으로는 모자란다. 함숫값 f(1) 이 극한값과 같은지까지 보아야 한다. 그림에서 극한값은 2 인데 f(1) = 3 이다. 불연속이다.',
          t: ['함숫값이 없는 자리와 함숫값이 극한값과 다른 자리는 극한값이 있어도 불연속이다.', '극한값과 함숫값은 서로 다른 물음이다. 연속은 그 두 물음의 답이 같다는 뜻이다.'] }
      ] },
    // ── 1. 그래프에서 읽기 ──
    { id: 'read', n: '그래프에서 불연속인 곳 찾기', s: '좌극한, 우극한, 함숫값을 차례로 읽는다', ty: ['gdisc'], chk: ['C2.gdisc'],
      gist: { f: C2RT, t: ['그래프에서 의심할 곳은 속이 빈 점\u00A0○\u00A0이 있는 자리다. 그 자리마다 <em>좌극한, 우극한, 함숫값</em>을 읽어 셋이 같으면 연속, 하나라도 다르면 불연속이다.', 'x = 2 처럼 꺾이기만 한 곳은 셋이 같으므로 연속이다.'] },
      cards: [
        { k: 'see', h: '의심할 자리부터 고른다',
          t0: ['−3 ≤ x ≤ 3 에서 정의된 함수 y = f(x) 의 그래프다. x = −1, x = 1, x = 2 인 세 자리를 차례로 살핀다.'],
          f: C2RD, ctl: { k: 'tabs', o: ['x = −1', 'x = 1', 'x = 2'], v: 0 },
          cap: function (v) { return ['선이 어긋났다. 왼쪽에서는 3 을, 오른쪽에서는 1 을 향한다. 불연속이다.', '선은 이어지는데 점이 딴 높이에 찍혔다. 극한값은 2, 함숫값은 4 다. 불연속이다.', '꺾였을 뿐 끊기지 않았다. 극한값도 함숫값도 3 이다. 연속이다.'][v]; },
          t: ['속이 빈 점\u00A0○\u00A0은 “선은 여기를 향하지만 함숫값은 여기가 아니다”라는 표시다. 불연속인 곳을 찾을 때는 빈 점이 있는 자리부터 본다.'] },
        { k: 'rule', h: '세 값을 표로 적는다', f: C2RT,
          t: ['좌극한은 왼쪽 선이 향하는 높이, 우극한은 오른쪽 선이 향하는 높이, 함숫값은 속이 찬 점의 높이다.', 'x = −1 에서는 좌극한과 우극한이 달라 극한값이 없다. x = 1 에서는 극한값 2 가 있지만 함숫값 4 와 다르다. 2곳 모두 불연속이지만 까닭이 다르다.'] },
        { k: 'walk', h: '불연속인 x 의 값의 합', q: '−3 ≤ x ≤ 3 에서 정의된 함수 y = f(x) 의 그래프가 그림과 같다. −3 &lt; x &lt; 3 에서 함수 f(x) 가 불연속이 되는 모든 x 의 값의 합은?', f: C2G2(),
          steps: [['x = −2 에서 극한값은 2, 함숫값은 3 이다. 불연속이다.', '선은 양쪽에서 빈 점 (−2, 2) 를 향하는데 속이 찬 점은 (−2, 3) 에 있다.', C2G2(-2)], ['x = 1 에서 좌극한은 2, 우극한은 3 이다. 불연속이다.', '극한값이 존재하지 않는다. f(1) = 2 가 좌극한과 같아도 우극한과 다르다.', C2G2(1)], ['x = 0 에서는 좌극한, 우극한, 함숫값이 모두 1 이다. 연속이다.', '그래프가 꺾이는 곳일 뿐이다.', C2G2(0)], ['불연속이 되는 x 는 −2 와 1 이다. 합은 −2 + 1 = −1', '']], a: '−1' },
        { k: 'walk', h: '극한값이 없는 곳과 불연속인 곳', q: '−3 ≤ x ≤ 4 에서 정의된 함수 y = f(x) 의 그래프가 그림과 같다. −3 &lt; x &lt; 4 에서 극한값이 존재하지 않는 x 의 개수를 m, 불연속인 x 의 개수를 n 이라 할 때, m + n 의 값은?', f: C2G3(),
          steps: [['x = −1 에서 좌극한은 1, 우극한은 2 다. 극한값이 없고, 불연속이다.', '', C2G3(-1)], ['x = 1 에서 극한값은 1 로 존재하지만 f(1) = 3 이다. 극한값은 있고, 불연속이다.', '여기는 n 에만 들어간다.', C2G3(1)], ['x = 2 에서 좌극한은 3, 우극한은 1 이다. 극한값이 없고, 불연속이다.', 'x = 3 은 꺾이기만 한 곳이라 연속이다.', C2G3(2)], ['m = 2, n = 3 이므로 m + n = 5', '극한값이 없으면 반드시 불연속이다. 그러나 불연속이라고 극한값이 없는 것은 아니다. 그래서 n 이 m 보다 작을 수 없다.']], a: '5' },
        { k: 'walk', h: '합성함수가 불연속인 곳', q: '0 ≤ x ≤ 5 에서 정의된 함수 y = f(x) 의 그래프가 그림과 같다. 0 &lt; a &lt; 5 일 때, 함수 f(f(x)) 가 x = a 에서 불연속이 되는 모든 a 의 값의 합은?', f: C2CMP,
          steps: [['의심할 자리는 두 가지다.<br>f(x) 가 끊기는 x = 2<br>f(x) = 2 가 되는 x', 'f(f(x)) 는 안쪽 f(x) 의 값을 바깥 f 에 넣은 것이다. 안쪽이 끊기는 곳, 그리고 안쪽의 값이 바깥 f 가 끊기는 자리인 2 가 되는 곳에서만 끊길 수 있다.'],
            ['f(x) = 2 인 x 는 x = 4', 'x ≥ 2 에서 그래프는 직선 y = x − 2 이므로 x − 2 = 2 다. x &lt; 2 에서는 f(x) &lt; 2 이므로 2 가 되지 않는다.'],
            [NB(LL('2', 'f(f(x))') + ' = 2,') + ' ' + NB(LR('2', 'f(f(x))') + ' = 0'), 'x 가 2 의 왼쪽에서 다가가면 f(x) 는 2 보다 작은 값으로 2 에 다가간다. 이때 바깥 f 는 x = 2 에서의 좌극한 2 로 다가간다. 오른쪽에서 다가가면 f(x) 는 0 보다 큰 값으로 0 에 다가가고 바깥 f 는 0 으로 다가간다. 두 값이 다르므로 x = 2 에서 불연속이다.'],
            [NB(LL('4', 'f(f(x))') + ' = 2,') + ' ' + NB(LR('4', 'f(f(x))') + ' = 0'), 'x 가 4 의 왼쪽에서 다가가면 f(x) 는 2 보다 작은 값으로, 오른쪽에서 다가가면 2 보다 큰 값으로 2 에 다가간다. 바깥 f 의 x = 2 에서의 좌극한 2 와 우극한 0 을 차례로 읽는다. x = 4 에서도 불연속이다.'],
            ['2 + 4 = 6', '안쪽이 끊겨도 바깥 함수의 값이 같으면 이어질 수 있다. 그래서 의심할 자리마다 좌극한과 우극한을 직접 구해 견준다.']], a: '6' },
        { k: 'trap', h: '뾰족한 곳은 끊긴 곳?', q: '함수 f(x) = |x − 1| + 1 은 x = 1 에서 연속인가?', f: C2CN(1),
          bad: '그래프가 x = 1 에서 뾰족하게 꺾인다. 매끄럽게 이어지지 않으니 x = 1 에서 불연속이다.', good: 'x 가 1 로 다가갈 때 왼쪽에서도 오른쪽에서도 1 을 향하고, f(1) = 0 + 1 = 1 이다. 세 값이 같으므로 연속이다.',
          t: ['연속은 <em>끊기지 않았는지</em>만 묻는다. 꺾였는지는 묻지 않는다.'] }
      ] },
    // ── 2. 구간에서 연속 ──
    { id: 'intv', n: '구간과 연속함수', s: '어디에서 연속인지 구간으로 말한다', ty: [], chk: [],
      gist: { f: C2RX(), box: ['함수 f(x) 가 열린구간 (a, b) 에서 연속이고', GL(LR('a', 'f(x)') + ' = f(a),') + ' ' + GL(LL('b', 'f(x)') + ' = f(b) 이면'), 'f(x) 는 닫힌구간 [a, b] 에서 연속이다.'],
        t: ['구간의 양 끝에서는 구간 안쪽에서 다가가는 극한만 본다. 그림은 닫힌구간 [0, 4] 에서 연속인 함수 y = ' + rt('x') + ' 다.'] },
      cards: [
        { k: 'word', h: '구간을 나타내는 말', f: C2IV4, cap: '속이 찬 점은 그 수를 넣고, 속이 빈 점은 뺀다.',
          rh: ['실수 x 의 범위 (a &lt; b)', '이름과 기호'], rows: [['a ≤ x ≤ b', '<b>닫힌구간</b> [a, b]'], ['a &lt; x &lt; b', '<b>열린구간</b> (a, b)'], ['a ≤ x &lt; b', '<b>반닫힌구간</b> 또는 <b>반열린구간</b> [a, b)'], ['a &lt; x ≤ b', '<b>반닫힌구간</b> 또는 <b>반열린구간</b> (a, b]']],
          ex: ['1 ≤ x ≤ 3 인 실수 전체의 집합은 [1, 3], 1 &lt; x &lt; 3 인 실수 전체의 집합은 (1, 3)'],
          t: [NB('대괄호 [ ] 는') + ' 끝의 수를 넣는다는 표시, ' + NB('소괄호 ( ) 는') + ' 끝의 수를 뺀다는 표시다.', '(1, 3) 은 점의 좌표와 모양이 같다. 앞에 “열린구간”이라는 말이 붙었는지 보고 구별한다.'] },
        { k: 'word', h: '한쪽으로 끝없이 뻗는 구간', f: C2RAY,
          rh: ['실수 x 의 범위', '기호'], rows: [['x ≥ a', '[a, ∞)'], ['x &gt; a', '(a, ∞)'], ['x ≤ b', '(−∞, b]'], ['x &lt; b', '(−∞, b)'], ['실수 전체의 집합', '(−∞, ∞)']],
          ex: ['x ≥ 1 인 실수 전체의 집합은 [1, ∞), x &lt; 1 인 실수 전체의 집합은 (−∞, 1)'],
          t: ['∞ 는 수가 아니라 한없이 커지는 상태를 나타내는 기호다. 끝의 수로 넣을 수 없으므로 ∞ 쪽은 언제나 소괄호를 쓴다.'] },
        { k: 'rule', h: '열린구간에서 연속', f: C2OP, cap: '열린구간 (' + fr('1', '2') + ', 2) 에서 연속인 함수 y = ' + fr('1', 'x'),
          box: ['함수 f(x) 가 열린구간에 속하는 <em>모든 실수</em>에서 연속일 때', 'f(x) 는 그 열린구간에서 연속이라고 한다.'],
          t: ['어떤 구간에서 연속인 함수를 그 구간에서 <b>연속함수</b>라고 한다.', '함수 y = ' + fr('1', 'x') + ' 은 x = 0 에서 정의되지 않지만, 위의 열린구간에는 0 이 들어 있지 않다. 연속인지는 <em>어느 구간에서</em> 묻는지에 따라 달라진다.'] },
        { k: 'rule', h: '닫힌구간에서 연속', f: C2RX(), cap: '닫힌구간 [0, 4] 에서 연속인 함수 y = ' + rt('x') + ' 와 끝점에서 보는 방향',
          box: [NO('①') + NB('f(x) 가') + ' 열린구간 (a, b) 에서 연속이고', NO('②') + GL(LR('a', 'f(x)') + ' = f(a),') + ' ' + GL(LL('b', 'f(x)') + ' = f(b)') + ' 일 때', 'f(x) 는 닫힌구간 [a, b] 에서 연속이라고 한다.'],
          ex: ['f(x) = ' + rt('x') + ' 는 열린구간 (0, 4) 에서 연속이고', GL(LR('0', rt('x')) + ' = 0 = f(0),') + ' ' + GL(LL('4', rt('x')) + ' = 2 = f(4)') + ' 이므로', '닫힌구간 [0, 4] 에서 연속이다.'],
          t: ['왼쪽 끝 a 에서는 오른쪽에서만, 오른쪽 끝 b 에서는 왼쪽에서만 다가갈 수 있다. 그래서 끝점에서는 <em>구간 안쪽의 극한</em>만 본다.', '[a, ∞) 이면 왼쪽 끝 a 에서만, (−∞, b] 이면 오른쪽 끝 b 에서만 이렇게 본다.'] },
        { k: 'walk', h: '연속인 구간 구하기', q: '함수 f(x) = ' + rt('x − 2') + ' 가 연속인 구간을 구하시오.',
          steps: [['근호 안이 0 이상이어야 하므로 x − 2 ≥ 0, 곧 x ≥ 2 일 때만 정의된다.', '함숫값이 없는 곳에서는 연속일 수 없으므로 정의되는 범위부터 구한다.'], ['a &gt; 2 인 모든 실수 a 에 대하여 ' + NB(LM('a', rt('x − 2')) + ' = ' + rt('a − 2') + ' = f(a)'), '열린구간 (2, ∞) 에서 연속이다.'], ['끝점 x = 2 에서는 ' + NB(LR('2', rt('x − 2')) + ' = 0 = f(2)'), '왼쪽에는 그래프가 없으므로 우극한만 본다.', C2RT2], ['따라서 f(x) 는 구간 [2, ∞) 에서 연속이다.', '']], a: '[2, ∞)' },
        { k: 'see', h: '여러 함수가 연속인 구간', f: C2FAM, ctl: { k: 'tabs', o: ['다항함수', '유리함수', '무리함수', '로그함수'], v: 0 },
          cap: function (v) { return ['다항함수 y = ' + X3 + ' − 3x 는 실수 전체의 집합 (−∞, ∞) 에서 연속이다.', '유리함수 y = ' + fr('1', 'x − 1') + ' 은 분모가 0 이 되는 x = 1 을 뺀 구간 (−∞, 1), (1, ∞) 에서 연속이다.', '무리함수 y = ' + rt('x − 1') + ' 은 근호 안이 0 이상인 구간 [1, ∞) 에서 연속이다.', '로그함수 y = ' + M.lg('2', 'x') + ' 는 진수가 양수인 구간 (0, ∞) 에서 연속이다.'][v]; },
          t: ['지금까지 배운 함수는 정의되는 구간에서는 끊기지 않는다. 그러니 먼저 <em>함숫값이 없는 곳</em>을 찾으면 된다. 분모가 0 이 되는 곳, 근호 안이 음수인 곳, 진수가 0 이하인 곳이다.', '구간마다 식이 다르게 주어진 함수는 예외다. 식이 바뀌는 자리에서 끊길 수 있으므로 따로 확인한다.'] },
        { k: 'trap', h: '끝점에서는 한쪽 극한이 없다?', q: '함수 f(x) = ' + rt('4 − ' + X2) + ' 은 닫힌구간 [−2, 2] 에서 연속인가?', f: C2HC(1),
          bad: 'x = 2 의 오른쪽에는 그래프가 없다. 우극한이 없으니 극한값도 없고, x = 2 에서 끊겨 있다. 닫힌구간 [−2, 2] 에서 연속이 아니다.', good: '닫힌구간의 끝점에서는 구간 안쪽에서 다가가는 극한만 본다. ' + NB(LR('−2', 'f(x)') + ' = 0 = f(−2),') + ' ' + NB(LL('2', 'f(x)') + ' = 0 = f(2)') + ' 이고 열린구간 (−2, 2) 에서도 연속이므로, 닫힌구간 [−2, 2] 에서 연속이다.',
          t: ['x = −2 에서는 우극한을, x = 2 에서는 좌극한을 함숫값과 견준다.'] }
      ] },
    // ── 3. 연속함수의 성질 ──
    { id: 'prop', n: '연속함수의 성질', s: '더하고 빼고 곱해도 이어진다', ty: ['clim', 'lim3'], chk: ['C2.clim'],
      gist: { f: C2HT, box: ['두 함수 f(x), g(x) 가 x = a 에서 연속이면', GL('kf(x),') + ' ' + GL('f(x) ± g(x),') + ' ' + GL('f(x)g(x)') + ' 도', NB('x = a 에서') + ' 연속이다. (k 는 상수)'],
        t: ['연속이면 극한값이 함숫값과 같다. 그래서 x → a 일 때의 극한값은 x = a 에서의 함숫값을 그대로 넣어 구한다.', '나눈 함수 ' + fr('f(x)', 'g(x)') + ' 는 g(a) ≠ 0 일 때만 x = a 에서 연속이다.'] },
      cards: [
        { k: 'see', h: '이어진 두 그래프를 계산하면',
          t0: ['f(x) = ' + X2 + ', g(x) = x + 1 은 모든 실수에서 연속이다. 두 함수를 더하고 빼고 곱하고 나눈 함수를 붉은 선으로 그려 본다.'],
          f: C2OPS, ctl: { k: 'tabs', o: ['합', '차', '곱', '몫'], v: 0 },
          cap: function (v) { return ['y = ' + X2 + ' + x + 1 의 그래프다. 끊긴 데가 없다.', 'y = ' + X2 + ' − x − 1 의 그래프다. 끊긴 데가 없다.', 'y = ' + X2 + '(x + 1) 의 그래프다. 끊긴 데가 없다.', 'y = ' + fr(X2, 'x + 1') + ' 의 그래프다. g(x) = 0 이 되는 x = −1 에서만 끊긴다.'][v]; },
          t: ['끊긴 데 없는 두 그래프를 더하고 빼고 곱하면 끊긴 데가 새로 생기지 않는다. 나눌 때만 분모가 0 이 되는 자리가 문제다.'] },
        { k: 'rule', h: '연속함수의 성질', f: C2HT,
          box: ['두 함수 f(x), g(x) 가 x = a 에서 연속이면 다음 함수도 x = a 에서 연속이다.', NO('①') + GL('kf(x)') + ' (단, k 는 상수)', NO('②') + GL('f(x) + g(x),') + ' ' + GL('f(x) − g(x)'), NO('③') + GL('f(x)g(x)'), NO('④') + GL(fr('f(x)', 'g(x)')) + ' (단, g(a) ≠ 0)'],
          ex: ['f(x) = ' + X2 + ' 과 g(x) = x + 1 은 x = 2 에서 연속이고 g(2) = 3 ≠ 0 이다.', '그래서 ' + GL(X2 + ' + x + 1,') + ' ' + GL(X2 + '(x + 1),') + ' ' + GL(fr(X2, 'x + 1')) + ' 도 모두 x = 2 에서 연속이다.'],
          t: ['①~③\u00A0에는 덧붙는 조건이 없고, 몫\u00A0④\u00A0에만 g(a) ≠ 0 이 붙는다. g(a) = 0 이면 그 자리에 값이 없기 때문이다.', '이 성질은 x = a 에서뿐 아니라 구간에서도 성립한다.'] },
        { k: 'word', h: '왜 이어지는가', f: C2HT, cap: '두 점의 y좌표 f(a), g(a) 를 더하면 붉은 점의 y좌표 f(a) + g(a) 다.',
          t: ['두 함수가 x = a 에서 연속이면 극한값이 저마다 있고, 그 값이 함숫값과 같다.', [LM('a', 'f(x)') + ' = f(a), &nbsp;' + LM('a', 'g(x)') + ' = g(a)'], '극한값이 각각 있으므로 함수의 극한에 대한 성질을 쓸 수 있다.', ['<span class="nbu">' + LM('a', '{f(x) + g(x)}') + ' =</span> <span class="nbu">' + LM('a', 'f(x)') + ' + ' + LM('a', 'g(x)') + ' =</span> <span class="nbu">f(a) + g(a)</span>'], '오른쪽의 f(a) + g(a) 는 함수 f(x) + g(x) 의 x = a 에서의 함숫값이다. 극한값과 함숫값이 같으니 합도 연속이다. 차, 곱, 몫도 같은 방법으로 확인한다.'] },
        { k: 'rule', h: '다항함수는 어디에서나 연속이다', f: C2PLY,
          rh: ['만드는 차례', '연속인 까닭'], rows: [['상수함수, y = x', '그래프가 끊긴 데 없는 직선이다'], [X2 + ', ' + X3 + ', …', 'x 를 거듭 곱한 것이다 (성질 ③)'], ['−3x', 'x 에 상수 −3 을 곱한 것이다 (성질 ①)'], [X3 + ' − 3x + 1', '모두 더한 것이다 (성질 ②)']],
          box: ['다항함수는 모든 실수에서 연속이다. f(x) 가 다항함수이면', LM('a', 'f(x)') + ' = f(a)'],
          ex: [GL(LM('2', '(' + X3 + ' − 3x + 1)') + ' =') + ' ' + GL('8 − 6 + 1 = 3')],
          t: ['다항함수의 극한값을 구할 때 x = a 를 그대로 넣어도 되는 까닭이 바로 이것이다.'] },
        { k: 'walk', h: '연속이면 넣으면 된다', q: '두 함수 f(x), g(x) 가 x = 1 에서 연속이고 f(1) = 2, g(1) = −1 일 때, ' + NB(LM('1', '{f(x) + 3g(x)}') + ' 의') + ' 값은?', f: C2TWO(1, 2, -1, { uy: 27 }),
          steps: [['f(x) 가 x = 1 에서 연속이므로 ' + NB(LM('1', 'f(x)') + ' = f(1) = 2'), '연속이라는 말이 곧 “극한값이 함숫값과 같다”는 뜻이다.'], ['g(x) 가 x = 1 에서 연속이므로 ' + NB(LM('1', 'g(x)') + ' = g(1) = −1'), '그래프에서 x 가 1 로 다가갈 때 점은 (1, −1) 을 향한다.'], [GL(LM('1', '{f(x) + 3g(x)}') + ' =') + ' ' + GL('2 + 3 × (−1) = −1'), '두 극한값이 모두 있으므로 따로 구해서 계산한다.']], a: '−1' },
        { k: 'walk', h: '극한값에서 함숫값으로', q: '두 함수 f(x), g(x) 가 x = 2 에서 연속이다. f(2) = 3 이고 ' + NB(LM('2', '{f(x)g(x) + g(x)}') + ' =') + ' ' + NB('8 일 때,') + ' g(2) 의 값은?', f: C2TWO(2, 3, 2, { uy: 27, q: 1 }),
          steps: [['두 함수가 x = 2 에서 연속이므로 f(x)g(x) + g(x) 도 x = 2 에서 연속이다.', '연속인 함수끼리 곱하고 더한 함수다.'], ['연속이므로 극한값은 함숫값과 같다. f(2)g(2) + g(2) = 8', 'x = 2 를 그대로 넣은 식이다.'], ['f(2) = 3 을 넣으면 3g(2) + g(2) = 4g(2) = 8', ''], ['g(2) = 2', '']], a: '2' },
        { k: 'trap', h: '합이 연속이면 각각도 연속?', q: '함수 f(x) + g(x) 가 x = 0 에서 연속이면 f(x) 와 g(x) 도 각각 x = 0 에서 연속인가?', f: C2PM, ctl: { k: 'tabs', o: ['f(x)', 'g(x)', 'f(x) + g(x)'], v: 0 },
          bad: '연속인 함수끼리 더한 함수는 연속이다. 그러니 합이 연속이면 더하기 전의 두 함수도 연속이다.', good: '거꾸로는 성립하지 않는다. f(x) = ' + cases([['−1', '(x &lt; 0)'], ['1', '(x ≥ 0)']]) + ', g(x) = ' + NB(cases([['1', '(x &lt; 0)'], ['−1', '(x ≥ 0)']]) + ' 은') + ' 둘 다 x = 0 에서 불연속인데, 합은 늘 0 이라 연속이다.',
          t: ['성질은 <em>두 함수가 모두 연속일 때</em>에만 쓴다. 끊긴 두 함수가 어긋난 만큼 서로 메워 주면 합이 이어질 수 있다.'] }
      ] },
    // ── 4. 분모가 0 이 되는 곳 ──
    { id: 'frac', n: '분모가 0 이 되는 곳', s: '유리함수는 거기에서만 끊긴다', ty: ['disc', 'denall'], chk: ['C2.disc'],
      gist: { f: C2D2, box: ['f(x), g(x) 가 다항함수일 때', '유리함수 ' + fr('f(x)', 'g(x)') + ' 는 g(x) ≠ 0 인 모든 실수에서 연속이고,', NB('g(x) = 0 이') + ' 되는 x 에서 불연속이다.'],
        t: ['그림은 y = ' + fr('x + 2', X2 + ' − 2x − 3') + ' 의 그래프다. 분모 (x + 1)(x − 3) 이 0 이 되는 x = −1, x = 3 에서 함숫값이 없어 끊긴다.', '분자와 약분되더라도 분모가 0 이 되는 자리에는 함숫값이 없으므로 불연속이다.'] },
      cards: [
        { k: 'rule', h: '유리함수는 어디에서 연속인가', f: C2NO(0),
          box: ['f(x), g(x) 가 다항함수일 때', '유리함수 ' + fr('f(x)', 'g(x)') + ' 는 g(x) ≠ 0 인 모든 실수에서 연속이다.'],
          ex: ['y = ' + fr('1', 'x − 1') + ' 은 x ≠ 1 인 모든 실수에서 연속이고, x = 1 에서 불연속이다.'],
          t: ['다항함수는 모든 실수에서 연속이고, 연속인 함수끼리 나눈 함수는 분모가 0 이 아닌 곳에서 연속이다. 분모가 0 이 되는 x 에서는 함숫값이 없으므로 불연속이다.'] },
        { k: 'see', h: '분모가 0 이 되는 자리의 두 모습', f: C2NO, ctl: { k: 'tabs', o: ['끝없이 뻗는다', '점 하나가 빈다'], v: 0 },
          cap: function (v) { return v ? 'y = ' + C2Q12 + ' 은 x ≠ 1 일 때 x + 1 과 같다. 극한값 2 는 있지만 f(1) 이 없다.' : 'y = ' + fr('1', 'x − 1') + ' 은 x 가 1 에 가까워질 때 함숫값의 절댓값이 한없이 커진다. 극한값도 f(1) 도 없다.'; },
          t: ['분모만 0 이 되면 그래프가 위나 아래로 끝없이 뻗고, 분자와 분모가 함께 0 이 되면 점 하나만 빠지기도 한다. 어느 쪽이든 그 자리에 <em>함숫값이 없으므로</em> 불연속이다.'] },
        { k: 'walk', h: '불연속이 되는 x 의 값의 합', q: '함수 f(x) = ' + fr('x + 2', X2 + ' − 2x − 3') + ' 가 불연속이 되는 모든 x 의 값의 합은?',
          steps: [['유리함수는 분모가 0 이 되는 x 에서만 불연속이다.', '그 자리에는 함숫값이 없다. 분모가 0 이 아닌 곳에서는 연속이다.'], ['분모를 인수분해하면 ' + X2 + ' − 2x − 3 = (x + 1)(x − 3)', '더해서 −2, 곱해서 −3 이 되는 두 수는 1 과 −3 이다.'], ['(x + 1)(x − 3) = 0 에서 x = −1 또는 x = 3', '그래프는 두 직선 x = −1, x = 3 에서 끊긴다.', C2D2], ['합은 −1 + 3 = 2', '']], a: '2' },
        { k: 'walk', h: '연속인 구간 구하기', q: '함수 f(x) = ' + fr('x + 4', X2 + ' − 3x') + ' 가 연속인 구간을 모두 구하시오.',
          steps: [['분모가 0 이 되는 x 를 구한다. ' + X2 + ' − 3x = x(x − 3) = 0 에서 x = 0 또는 x = 3', ''], ['x = 0, x = 3 에서는 불연속이고, 그 밖의 모든 실수에서는 연속이다.', '그래프는 두 직선 x = 0, x = 3 을 사이에 두고 세 부분이 된다.', C2D3], ['연속인 구간은 (−∞, 0), (0, 3), (3, ∞)', '0 과 3 을 빼야 하므로 모두 소괄호를 쓴다.']], a: '(−∞, 0), (0, 3), (3, ∞)' },
        { k: 'walk', h: '실수 전체에서 연속이 되려면', q: '함수 f(x) = ' + fr('6', X2 + ' + ax + 4') + ' 이 실수 전체의 집합에서 연속이 되도록 하는 정수 a 의 개수는?',
          steps: [['분모가 0 이 되는 실수 x 가 하나도 없어야 한다.', '분모가 0 이 되는 실수가 있으면 그곳에서 불연속이다.'], ['이차함수 y = ' + X2 + ' + ax + 4 의 그래프가 x축과 만나지 않아야 한다.', '그림에서 a = 2 이면 만나지 않고, a = 5 이면 x = −4, x = −1 에서 만난다.', C2DEN], ['이차방정식 ' + X2 + ' + ax + 4 = 0 의 판별식을 D 라 하면 D = a<sup>2</sup> − 16 &lt; 0', '실근이 없을 조건이다.'], ['−4 &lt; a &lt; 4 이므로 정수 a 는 −3 부터 3 까지 7개다.', 'a = 2 일 때의 y = f(x) 는 끊긴 데가 없다.', C2POS]], a: '7' },
        { k: 'trap', h: '약분하면 연속이 된다?', q: '함수 f(x) = ' + C2Q12 + ' 은 x = 1 에서 연속인가?', f: C1HOLE({ ef: 1 }),
          bad: '분자는 (x − 1)(x + 1) 이다. 약분하면 f(x) = x + 1 이고, 이것은 다항함수이므로 x = 1 에서 연속이다.', good: '약분한 식은 x ≠ 1 일 때만 처음 식과 같다. x = 1 에서는 처음 식의 분모가 0 이라 f(1) 이 정의되지 않는다. 불연속이다.',
          t: ['약분은 극한값을 구할 때 쓰는 방법이지, 없던 함숫값을 만들어 주지 않는다. 불연속인 곳을 찾을 때는 <em>약분하기 전의 분모</em>를 본다.'] }
      ] },
    // ── 5. 이음매 맞추기 ──
    { id: 'piece', n: '이음매 맞추기', s: '식이 바뀌는 자리에서 값이 같아야 한다', ty: ['pw', 'pwq', 'kpos'], chk: ['C2.pw', 'C2.pwq'],
      gist: { f: C2GHS(1), box: ['g(x), h(x) 가 다항함수일 때, 함수 f(x) = ' + NB(cases([['g(x)', '(x &lt; a)'], ['h(x)', '(x ≥ a)']]) + ' 가'), '실수 전체의 집합에서 연속이면 g(a) = h(a)'],
        t: ['다항식 조각은 저마다 끊긴 데가 없으므로 끊길 수 있는 곳은 식이 바뀌는 이음매뿐이다. 이음매의 x 값을 두 식에 넣어 같다고 놓는다.', '등호가 어느 쪽에 붙어 있어도 조건은 같다.'] },
      cards: [
        { k: 'hook', h: '어긋난 두 선을 맞추기',
          t0: ['f(x) = ' + NB(cases([['x + a', '(x &lt; 1)'], ['−x + 2', '(x ≥ 1)']]) + ' 의') + ' 그래프다. 오른쪽 선은 그대로 있고, 왼쪽 붉은 선은 a 의 값에 따라 위아래로 움직인다.'],
          f: function (v) { return C2JN([2, 1, 0, -1][v]); },
          ctl: { k: 'step', min: 0, max: 3, v: 0, dn: '◀ a 를 1 크게', up: 'a 를 1 작게 ▶' },
          cap: function (v) { return ['a = 2 이면 왼쪽 선은 3 을 향하고 오른쪽 선은 1 에서 시작한다. 어긋났다.', 'a = 1 이면 왼쪽 선은 2 를 향한다. 아직 어긋났다.', 'a = 0 이면 왼쪽 선이 향하는 높이와 오른쪽 선이 시작하는 높이가 1 로 같다. 이어졌다.', 'a = −1 이면 왼쪽 선은 0 을 향한다. 지나쳤다.'][v]; },
          t: ['두 선이 이어지는 a 는 하나뿐이다. 이음매 x = 1 에서 <em>왼쪽이 향하는 값</em>과 <em>오른쪽의 값</em>이 같아지는 때다.'] },
        { k: 'rule', h: '이음매에서 확인할 것', f: C2GHS(0),
          box: ['g(x), h(x) 가 다항함수일 때, 함수 f(x) = ' + NB(cases([['g(x)', '(x &lt; a)'], ['h(x)', '(x ≥ a)']]) + ' 가'), NB('x = a 에서') + ' 연속일 조건은 ' + NB('g(a) = h(a)')],
          rh: ['구할 값', '쓰는 식'], rows: [['좌극한 ' + LL('a', 'f(x)'), 'x &lt; a 의 식: g(a)'], ['우극한 ' + LR('a', 'f(x)'), 'x ≥ a 의 식: h(a)'], ['함숫값 f(a)', '등호가 붙은 식: h(a)']],
          ex: ['f(x) = ' + NB(cases([['x + 3', '(x &lt; 1)'], [X2 + ' + a', '(x ≥ 1)']]) + ' 이') + ' x = 1 에서 연속이면', '1 + 3 = 1 + a 이므로 a = 3'],
          t: ['다항함수는 연속이므로 극한값을 구할 때 x = a 를 그대로 넣는다. 그래서 세 값이 g(a), h(a), h(a) 가 되고, 조건은 g(a) = h(a) 하나로 줄어든다.', 'x ≠ a 인 곳은 다항함수라서 저절로 연속이다. 이음매만 맞으면 <em>실수 전체의 집합에서</em> 연속이다.'] },
        { k: 'walk', h: '한쪽에만 문자가 있을 때', q: '함수 f(x) = ' + NB(cases([['2x + a', '(x &lt; 1)'], [X2 + ' + 3', '(x ≥ 1)']]) + ' 이') + ' 실수 전체의 집합에서 연속일 때, 상수 a 의 값은?',
          steps: [['끊길 수 있는 곳은 x = 1 뿐이다.', '2x + a 와 ' + X2 + ' + 3 은 다항식이라 저마다 연속이다.'], ['좌극한은 ' + NB(LL('1', '(2x + a)') + ' = 2 + a'), 'x &lt; 1 의 식에 1 을 넣는다.'], ['우극한은 ' + NB(LR('1', '(' + X2 + ' + 3)') + ' = 1 + 3 = 4'), 'x ≥ 1 의 식에 1 을 넣는다. 등호가 이 식에 있으므로 함숫값 f(1) 도 4 다.'], ['2 + a = 4 이므로 a = 2', 'a = 2 이면 두 조각이 점 (1, 4) 에서 만난다.', C2P1]], a: '2' },
        { k: 'walk', h: '양쪽에 문자가 있을 때', q: '함수 f(x) = ' + NB(cases([[X2 + ' − ax + 3', '(x ≤ 2)'], ['2x + a', '(x &gt; 2)']]) + ' 가') + ' 실수 전체의 집합에서 연속일 때, 상수 a 의 값은?',
          steps: [['끊길 수 있는 곳은 식이 바뀌는 x = 2 뿐이다.', '두 조각은 다항함수라 저마다 연속이다.'], ['위 식에 2 를 넣으면 4 − 2a + 3 = 7 − 2a', '등호가 위 식에 있으므로 이것이 함숫값이자 좌극한이다.'], ['아래 식에 2 를 넣으면 ' + NB(LR('2', '(2x + a)') + ' = 4 + a'), '우극한이다.'], ['7 − 2a = 4 + a 에서 3a = 3 이므로 a = 1', 'a = 1 이면 두 조각이 점 (2, 5) 에서 만난다.', C2P2]], a: '1' },
        { k: 'walk', h: '이음매가 2곳일 때', q: '다음 함수 f(x) 가 실수 전체의 집합에서 연속일 때, ' + NB('상수 a, b 의') + ' 값은?<br>f(x) = ' + cases([['2x + a', '(x &lt; 1)'], [X2 + ' − 4x + b', '(1 ≤ x &lt; 3)'], ['2x − 5', '(x ≥ 3)']]),
          steps: [['이음매는 x = 1 과 x = 3 이다. 2곳에서 모두 이어져야 한다.', '문자가 하나만 남는 이음매부터 푼다. x = 3 에는 b 만 있다.'], ['x = 3 에서 9 − 12 + b = 6 − 5 이므로 b = 4', '가운데 식과 아래 식에 3 을 넣어 같다고 놓는다.'], ['x = 1 에서 2 + a = 1 − 4 + b = 1 이므로 a = −1', '위 식과 가운데 식에 1 을 넣고 b = 4 를 쓴다.', C2P3()]], a: 'a = −1, b = 4' },
        { k: 'walk', h: '이음매의 자리를 정하기', q: '함수 f(x) = ' + NB(cases([[X2 + ' − 2', '(x &lt; a)'], ['x + 4', '(x ≥ a)']]) + ' 가') + ' 실수 전체의 집합에서 연속이 되도록 하는 모든 실수 a 의 값의 곱은?',
          steps: [['이음매 x = a 에서 두 식의 값이 같아야 한다. a<sup>2</sup> − 2 = a + 4', '두 그래프 y = ' + X2 + ' − 2 와 y = x + 4 가 만나는 곳에서만 갈아탈 수 있다.', C2P4(0)], ['a<sup>2</sup> − a − 6 = 0, 곧 (a + 2)(a − 3) = 0 에서 a = −2 또는 a = 3', ''], ['a 의 값의 곱은 −2 × 3 = −6', 'a = 3 일 때의 그래프다. 점 (3, 7) 에서 포물선이 직선으로 이어진다.', C2P4(1)]], a: '−6' },
        { k: 'walk', h: '절댓값을 씌우면 이어지는 함수', q: '함수 f(x) = ' + NB(cases([['x − 5', '(x &lt; a)'], ['x + 1', '(x ≥ a)']]) + ' 에') + ' 대하여 함수 |f(x)| 가 실수 전체의 집합에서 연속이 되도록 하는 상수 a 의 값은?',
          steps: [['이음매 x = a 에서만 확인한다', '|x − 5| 와 |x + 1| 은 각각 어디에서나 이어져 있다. 끊길 수 있는 자리는 식이 바뀌는 x = a 뿐이다.'],
            ['x = a 에서 |f(x)| 의 좌극한은 |a − 5|, 함숫값은 |a + 1|', '왼쪽 식과 오른쪽 식에 a 를 넣고 절댓값을 씌운다. 우극한은 함숫값과 같다.'],
            ['|a − 5| = |a + 1| 에서 a − 5 = a + 1 또는 a − 5 = −(a + 1)', '절댓값이 같은 두 수는 서로 같거나 부호만 다르다.'],
            ['a − 5 = a + 1 은 될 수 없으므로 a − 5 = −a − 1 에서 a = 2', 'f(x) 의 두 식의 값이 같아지는 곳은 없다. f(x) 자신은 a 가 어떤 값이어도 x = a 에서 끊긴다.'],
            ['a = 2 일 때 좌극한은 |−3| = 3, 함숫값은 |3| = 3', '그림에서 점선은 y = x − 5 의 왼쪽 조각이다. 이 조각의 끝 점의 y좌표는 −3 이지만, x축에 대하여 대칭이동하면 y좌표가 3 인 점에서 오른쪽 조각과 만난다. ' + NB('{f(x)}<sup>2</sup>') + ' 이 연속이 될 조건도 ' + NB('(a − 5)<sup>2</sup> = (a + 1)<sup>2</sup>') + ' 이어서 같은 값이 나온다.', C2AV]], a: '2' },
        { k: 'walk', h: '다른 함수에 넣으면 이어지는 함수', q: '두 함수 f(x) = ' + NB(cases([['x + 2', '(x &lt; 0)'], ['x − 1', '(x ≥ 0)']]) + ',') + ' ' + NB('g(x) = ' + X2 + ' + ax') + ' 에 대하여 함수 g(f(x)) 가 실수 전체의 집합에서 연속이 되도록 하는 상수 a 의 값은?',
          steps: [['x = 0 에서만 확인한다', 'f(x) 는 x = 0 에서만 끊기고, 다항함수 g(x) 는 어디에서나 연속이다. x ≠ 0 인 곳에서는 g(f(x)) 가 이어져 있다.', C2GF],
            [NB(LL('0', 'g(f(x))') + ' = g(2),') + ' ' + NB(LR('0', 'g(f(x))') + ' = g(−1),') + ' ' + NB('g(f(0)) = g(−1)'), 'x 가 0 의 왼쪽에서 다가가면 f(x) 는 2 로, 오른쪽에서 다가가면 −1 로 다가간다. g(x) 는 연속이므로 f(x) 가 다가가는 값을 그대로 넣는다.'],
            ['g(2) = g(−1)', '좌극한, 우극한, 함숫값이 모두 같아야 한다. f(x) 의 좌극한과 우극한인 두 값 2 와 −1 에서 g 의 함숫값이 같으면 된다.'],
            ['4 + 2a = 1 − a 에서 a = −1', 'g(x) = ' + X2 + ' − x 이고 g(2) = g(−1) = 2 다. 이 포물선의 축 x = ' + fr('1', '2') + ' 은 2 와 −1 의 한가운데다.']], a: '−1' },
        { k: 'trap', h: '양쪽 극한만 맞추면 끝?', q: '함수 f(x) = ' + NB(cases([['x + 1', '(x &lt; 1)'], ['1', '(x = 1)'], ['3 − x', '(x &gt; 1)']]) + ' 는') + ' x = 1 에서 연속인가?', f: C2NV,
          bad: '왼쪽 식에 1 을 넣으면 2, 오른쪽 식에 1 을 넣어도 2 다. 두 값이 같으니 이어졌다. 연속이다.', good: '좌극한과 우극한은 2 로 같지만 f(1) = 1 이다. 함숫값이 극한값과 다르므로 불연속이다.',
          t: ['x = 1 의 값이 따로 주어졌으면 그 값까지 맞아야 한다. 이 함수가 x = 1 에서 연속이 되려면 f(1) = 2 여야 한다.'] }
      ] },
    // ── 6. 빈 자리 메우기 ──
    { id: 'hole', n: '빈 자리 메우기', s: '메우는 값은 극한값 하나뿐이다', ty: ['hole', 'holeab'], chk: ['C2.hole', 'C2.holeab'],
      gist: { f: C2HG, box: ['함수 f(x) = ' + NB(cases([['g(x)', '(x ≠ a)'], ['k', '(x = a)']]) + ' 가') + ' x = a 에서 연속이면', LM('a', 'g(x)') + ' = k'],
        t: ['x ≠ a 일 때의 식에 x = a 를 넣는 것이 아니라, x 가 a 로 다가갈 때의 <em>극한값</em>을 구해 k 와 같다고 놓는다.'] },
      gk: { holeab: { f: C2LN(4, 1, 1, 'y = x + 4', { lo: -.8 }), t0: ['f(x) = ' + NB(cases([[fr(X2 + ' + ax + b', 'x − 1'), '(x ≠ 1)'], ['5', '(x = 1)']]) + ' 이') + ' x = 1 에서 연속인 경우의 그래프다.'],
        t: ['연속이면 극한값이 함숫값 5 와 같다. 극한값이 존재하고 ' + NB('(분모) → 0 이므로') + ' ' + NB('(분자) → 0 이어야') + ' 한다. 여기서 1 + a + b = 0', '분자를 (x − 1)(x + a + 1) 로 인수분해해 약분하면 극한값은 a + 2 = 5 다. 그래서 a = 3, b = −4'] } },
      cards: [
        { k: 'see', h: '빈 자리에 놓을 값',
          t0: ['f(x) = ' + NB(cases([[C2Q12, '(x ≠ 1)'], ['k', '(x = 1)']]) + ' 에서') + ' k 의 값을 바꿔 본다. x ≠ 1 일 때 ' + NB(C2Q12 + ' = x + 1') + ' 이므로, 그래프는 구멍이 하나 뚫린 직선 y = x + 1 이다.'],
          f: C2HK, ctl: { k: 'step', min: 0, max: 3, v: 0, dn: '◀ k 를 1 작게', up: 'k 를 1 크게 ▶' },
          cap: function (v) { return ['k = 0 이면 점은 높이 0 에 있고 선은 2 를 향한다. 불연속이다.', 'k = 1 이면 점이 아직 선에서 떨어져 있다. 불연속이다.', 'k = 2 이면 선이 향하는 높이에 점이 놓였다. 연속이다.', 'k = 3 이면 지나쳤다. 불연속이다.'][v]; },
          t: ['빈 자리를 메우는 값은 하나뿐이다. 선이 <em>향하는 값</em>, 곧 극한값이다.'] },
        { k: 'rule', h: '메우는 값은 극한값', f: C2HG, cap: '빈 점의 y좌표가 x = a 에서의 극한값이다. k 를 그 값으로 정하면 메워진다.',
          box: ['함수 f(x) = ' + NB(cases([['g(x)', '(x ≠ a)'], ['k', '(x = a)']]) + ' 가') + ' x = a 에서 연속일 조건은', '극한값 ' + LM('a', 'g(x)') + ' 가 존재하고 그 값이 k 와 같은 것이다.'],
          ex: ['f(x) = ' + NB(cases([[C2Q12, '(x ≠ 1)'], ['k', '(x = 1)']]) + ' 이') + ' x = 1 에서 연속이면', GL('k = ' + LM('1', C2Q12) + ' =') + ' ' + GL(LM('1', '(x + 1)') + ' = 2')],
          t: ['함숫값 f(a) = k 는 식으로 주어져 있다. 남은 일은 극한값을 구해 k 와 같다고 놓는 것뿐이다.'] },
        { k: 'walk', h: '빈 자리 메우기', q: '함수 f(x) = ' + NB(cases([[fr(X2 + ' − 2x − 3', 'x − 3'), '(x ≠ 3)'], ['k', '(x = 3)']]) + ' 가') + ' x = 3 에서 연속일 때, k 의 값은?',
          steps: [['연속이면 ' + LM('3', 'f(x)') + ' = f(3) = k 이다.', 'k 는 x 가 3 으로 다가갈 때의 극한값이다.'], ['분자를 인수분해하면 ' + X2 + ' − 2x − 3 = (x − 3)(x + 1)', '3 을 넣으면 분자도 분모도 0 이 된다. 분자에 (x − 3) 이 숨어 있다.'], [GL(LM('3', fr('(x − 3)(x + 1)', 'x − 3')) + ' =') + ' ' + GL(LM('3', '(x + 1)') + ' = 4'), 'x → 3 일 때 x ≠ 3 이므로 약분할 수 있다.'], ['k = 4', 'k = 4 이면 직선 y = x + 1 의 빈 점 (3, 4) 가 메워진다.', C2LN(1, 3, 1, 'y = x + 1', { x: [-1.4, 4.9], lo: -.8 })]], a: '4' },
        { k: 'walk', h: '분자에 문자가 둘일 때', q: '함수 f(x) = ' + NB(cases([[fr(X2 + ' + ax + b', 'x − 1'), '(x ≠ 1)'], ['5', '(x = 1)']]) + ' 가') + ' x = 1 에서 연속일 때, <span class="nbu">상수 a, b 의</span> 값은?',
          steps: [['연속이므로 ' + NB(LM('1', fr(X2 + ' + ax + b', 'x − 1')) + ' = 5'), '극한값이 함숫값 5 와 같아야 한다.'], ['극한값이 존재하고 ' + NB('(분모) → 0 이므로') + ' ' + NB('(분자) → 0 이어야') + ' 한다. 1 + a + b = 0', '분자가 0 이 아닌 수로 간다면 함숫값의 절댓값이 한없이 커져서 극한값이 있을 수 없다.'], ['b = −a − 1 이므로 분자는 ' + NB(X2 + ' + ax − a − 1 =') + ' (x − 1)(x + a + 1)', X2 + ' − 1 = (x − 1)(x + 1) 과 ax − a = a(x − 1) 로 나누어 (x − 1) 로 묶는다.'], [NB(LM('1', '(x + a + 1)') + ' =') + ' ' + NB('a + 2 = 5 이므로') + ' a = 3, b = −4', '(x − 1) 을 약분하고 1 을 넣는다. x ≠ 1 일 때 f(x) = x + 4 다.', C2LN(4, 1, 1, 'y = x + 4', { lo: -.8 })]], a: 'a = 3, b = −4' },
        { k: 'walk', h: '메우는 값도 모를 때', q: '함수 f(x) = ' + NB(cases([[fr(X2 + ' − x + a', 'x − 3'), '(x ≠ 3)'], ['b', '(x = 3)']]) + ' 가') + ' x = 3 에서 연속일 때, <span class="nbu">상수 a, b 의</span> 값은?',
          steps: [['연속이므로 극한값 ' + NB(LM('3', fr(X2 + ' − x + a', 'x − 3')) + ' 가') + ' 존재하고, 그 값이 b 다.', ''], [NB('(분모) → 0 이므로') + ' ' + NB('(분자) → 0 이어야') + ' 한다. 9 − 3 + a = 0 에서 a = −6', '분자에 3 을 넣은 값이 0 이어야 한다.'], [GL(LM('3', fr(X2 + ' − x − 6', 'x − 3')) + ' =') + ' ' + GL(LM('3', fr('(x − 3)(x + 2)', 'x − 3')) + ' =') + ' ' + GL(LM('3', '(x + 2)') + ' = 5'), ''], ['b = 5', '직선 y = x + 2 의 빈 점 (3, 5) 를 메우는 값이다.', C2LN(2, 3, 1, 'y = x + 2', { x: [-1.8, 4.9], lo: -.8, uy: 22 })]], a: 'a = −6, b = 5' },
        { k: 'walk', h: '근호가 있을 때', q: 'x ≥ −3 에서 정의된 함수 f(x) = ' + NB(cases([[fr('x − 1', rt('x + 3') + ' − 2'), '(x ≠ 1)'], ['k', '(x = 1)']]) + ' 가') + ' x = 1 에서 연속일 때, k 의 값은?',
          steps: [['연속이면 k = ' + LM('1', fr('x − 1', rt('x + 3') + ' − 2')) + ' 이다.', '1 을 넣으면 분자도 분모도 0 이 되는 꼴이다.'], ['분자와 분모에 ' + rt('x + 3') + ' + 2 를 곱한다. (분모) = (x + 3) − 4 = x − 1', '근호가 있는 쪽을 유리화한다.'], ['x ≠ 1 일 때 f(x) = ' + NB(fr('(x − 1)(' + rt('x + 3') + ' + 2)', 'x − 1') + ' = ' + rt('x + 3') + ' + 2'), ''], ['k = ' + NB(LM('1', '(' + rt('x + 3') + ' + 2)') + ' = 2 + 2 = 4'), '곡선 y = ' + rt('x + 3') + ' + 2 의 빈 점 (1, 4) 가 메워진다.', C2HR(1)]], a: '4' },
        { k: 'trap', h: '없는 자리에 넣어 보는 실수', q: '함수 f(x) = ' + NB(cases([[C2Q12, '(x ≠ 1)'], ['k', '(x = 1)']]) + ' 가') + ' x = 1 에서 연속일 때, k 의 값은?', f: C2HK(2),
          bad: C2Q12 + ' 에 x = 1 을 넣으면 0/0 이 되어 계산할 수 없다. 그러니 k 를 정할 수 없다.', good: 'x ≠ 1 일 때의 식은 x = 1 에서 쓰는 식이 아니다. 넣는 것이 아니라 극한값을 구한다. ' + GL(LM('1', C2Q12) + ' =') + ' ' + GL(LM('1', '(x + 1)') + ' = 2') + ' 이므로 k = 2 다.',
          t: ['조건이 (x ≠ 1) 인 식은 그 자리로 다가가는 길을 알려 주고, 조건이 (x = 1) 인 줄은 함숫값 f(1) 을 알려 준다. 둘을 따로 읽는다.'] }
      ] },
    // ── 7. 곱한 함수의 연속 ──
    { id: 'mult', n: '곱한 함수의 연속', s: '끊긴 자리에 0 을 곱하면 이어진다', ty: ['gcont', 'fgk', 'gprod'], chk: ['C2.gcont'],
      gist: { f: C2ZG, box: [NB('x = a 에서') + ' f(x) 의 좌극한과 우극한이 서로 다르고', 'g(x) 가 x = a 에서 연속일 때', 'f(x)g(x) 가 x = a 에서 연속이면 g(a) = 0'],
        t: ['곱한 함수의 좌극한은 αg(a), 우극한은 βg(a) 다. α ≠ β 이므로 두 값이 같으려면 g(a) = 0 이어야 한다.', '그래프에서 끊긴 곳을 모두 찾고, 그 x 마다 곱하는 식의 값이 0 이라고 놓는다.'] },
      cards: [
        { k: 'see', h: '끊긴 자리에 0 을 곱하면',
          t0: ['f(x) = ' + NB(cases([['1', '(x &lt; 1)'], ['2', '(x ≥ 1)']]) + ' 는') + ' x = 1 에서 끊겨 있다. 여기에 x − 1 을 곱해 본다.'],
          f: C2Z, ctl: { k: 'tabs', o: ['y = f(x)', 'y = (x − 1)f(x)'], v: 0 },
          cap: function (v) { return ['x = 1 에서 왼쪽은 1 을, 오른쪽은 2 를 향한다. 끊겨 있다.', 'x − 1 은 x = 1 에서 0 이 된다. 왼쪽은 0 × 1, 오른쪽은 0 × 2 를 향해 둘 다 0 이다. 이어졌다.'][v]; },
          t: ['서로 다른 좌극한과 우극한에 0 을 곱하면 둘 다 0 이 된다. 끊긴 자리에서 0 이 되는 연속함수를 곱하면 그 자리가 이어진다.'] },
        { k: 'rule', h: '곱이 연속일 조건', f: C2ZG, cap: 'x = a 에서 f(x) 의 좌극한 α 와 우극한 β 가 다르다. 붉은 선 g(x) 는 그 자리에서 x축을 지난다.',
          box: ['x = a 에서 f(x) 의 좌극한 α 와 우극한 β 가 존재하고 α ≠ β 이다.', '연속인 함수 g(x) 에 대하여 f(x)g(x) 가 x = a 에서 연속일 조건은', 'g(a) = 0'],
          rh: ['x = a 에서', 'f(x)g(x) 의 값'], rows: [['좌극한', 'αg(a)'], ['우극한', 'βg(a)'], ['함숫값', 'f(a)g(a)']],
          ex: ['위의 표에서 α = 1, β = 2, f(a) = 2 이면 g(a), 2g(a), 2g(a) 가 모두 같아야 하므로 g(a) = 0'],
          t: ['αg(a) = βg(a) 에서 (α − β)g(a) = 0 이고 α ≠ β 이므로 g(a) = 0 이다. 거꾸로 g(a) = 0 이면 세 값이 모두 0 이 되어 연속이다.', 'α = β 이지만 f(a) 만 다를 때도 같다. αg(a) = f(a)g(a) 에서 g(a) = 0 이다. f(x) 가 연속인 자리에서는 아무 조건도 필요 없다.'] },
        { k: 'walk', h: '그래프의 끊긴 곳을 잇기', q: '닫힌구간 [−3, 4] 에서 정의된 함수 y = f(x) 의 그래프가 그림과 같다. 함수 (' + X2 + ' + ax + b)f(x) 가 이 구간에서 연속이 되도록 하는 두 상수 a, b 에 대하여 a + b 의 값은?', f: C2MG(),
          steps: [['x = −1 에서 좌극한은 2, 우극한은 0 이다. f(x) 는 불연속이다.', '그래프가 끊긴 첫째 자리다.', C2MG(1)], ['x = 2 에서 좌극한은 3, 우극한은 1 이다. f(x) 는 불연속이다.', '끊긴 자리는 이 2곳뿐이다.', C2MG(2)], ['곱이 연속이려면 x = −1 과 x = 2 에서 이차식의 값이 0 이어야 한다. ' + NB(X2 + ' + ax + b =') + ' ' + NB('(x + 1)(x − 2)'), 'x = −1 에서 곱의 좌극한은 2 × (이차식의 값), 우극한은 0 × (이차식의 값) 이다. 두 값이 같으려면 이차식의 값이 0 이어야 한다. x = 2 에서도 좌극한 3 과 우극한 1 이 달라서 마찬가지다. 이차항의 계수가 1 이고 두 근이 −1, 2 인 이차식이다.', C2MG(3)], ['전개하면 ' + X2 + ' − x − 2 이므로 a = −1, b = −2, a + b = −3', '그 밖의 자리에서는 연속인 함수끼리의 곱이라 저절로 연속이다.']], a: '−3' },
        { k: 'walk', h: '식으로 주어진 함수', q: '두 함수 f(x) = ' + cases([['x + 1', '(x &lt; 2)'], ['−x + 1', '(x ≥ 2)']]) + ', g(x) = 2x + k 에 대하여 함수 f(x)g(x) 가 실수 전체의 집합에서 연속일 때, 상수 k 의 값은?', f: C2M4(0),
          steps: [['f(x) 는 x = 2 에서만 끊긴다. 좌극한은 3, 우극한은 −1, 함숫값은 −1 이다.', '위 식에 2 를 넣으면 3, 아래 식에 2 를 넣으면 −1 이다.'], ['g(x) 는 다항함수라 연속이므로, f(x)g(x) 의 좌극한은 3g(2), 우극한과 함숫값은 −g(2) 다.', ''], ['3g(2) = −g(2) 에서 g(2) = 0, 곧 4 + k = 0 이므로 k = −4', 'k = −4 이면 y = f(x)g(x) 는 점 (2, 0) 에서 이어진다.', C2M4(1)]], a: '−4' },
        { k: 'walk', h: '자기 자신이 들어 있는 곱', q: '함수 f(x) = ' + NB(cases([['x', '(x &lt; 1)'], ['x + 2', '(x ≥ 1)']]) + ' 에') + ' 대하여 함수 f(x){f(x) + k} 가 x = 1 에서 연속일 때, 상수 k 의 값은?', f: C2KK(0),
          steps: [['f(x) 의 좌극한은 1, 우극한과 함숫값은 3 이다.', '곱하는 식 f(x) + k 도 x = 1 에서 끊겨 있으므로, 0 이라고 놓지 말고 세 값을 직접 견준다.'], ['f(x){f(x) + k} 의 좌극한은 1 × (1 + k) = 1 + k', '왼쪽에서 다가가면 f(x) 자리마다 1 이 들어간다.'], ['우극한과 함숫값은 3 × (3 + k) = 9 + 3k', '오른쪽에서 다가가면 f(x) 자리마다 3 이 들어간다.'], ['1 + k = 9 + 3k 에서 2k = −8 이므로 k = −4', '양쪽이 모두 −3 이 되어 이어진다.', C2KK(1)]], a: '−4' },
        { k: 'walk', h: '평행이동한 함수와의 곱', q: '함수 f(x) = ' + NB(cases([['x + 2', '(x ≤ 0)'], ['−x + 6', '(x &gt; 0)']]) + ' 에') + ' 대하여 함수 f(x)f(x − a) 가 x = a 에서 연속이 되도록 하는 모든 실수 a 의 값의 합은?', f: C2SH,
          steps: [['f(x − a) 는 x = a 에서만 끊긴다. 좌극한은 2, 우극한은 6, 함숫값은 2 이다.', 'y = f(x − a) 의 그래프는 y = f(x) 의 그래프를 x축의 방향으로 a 만큼 평행이동한 것이다. 끊긴 자리 x = 0 이 x = a 로 옮겨 간다.'], ['a ≠ 0 이면 f(x)f(x − a) 의 좌극한은 2f(a), 우극한은 6f(a), 함숫값은 2f(a) 다.', 'f(x) 가 끊긴 자리는 x = 0 뿐이므로 f(x) 는 x = a 에서 연속이다.'], ['2f(a) = 6f(a) 에서 f(a) = 0', '끊긴 자리에 0 을 곱해야 이어진다.'], ['a &lt; 0 이면 a + 2 = 0 에서 a = −2, a &gt; 0 이면 −a + 6 = 0 에서 a = 6', '그래프가 x축과 만나는 두 점이다.'], ['a = 0 이면 f(x)f(x) 의 좌극한은 2 × 2 = 4, 우극한은 6 × 6 = 36 이라 연속이 아니다.', '이때는 두 함수가 같은 자리에서 끊기므로 따로 확인한다.'], ['모든 a 의 값의 합은 −2 + 6 = 4', '']], a: '4' },
        { k: 'trap', h: '끊긴 함수끼리 곱하면 언제나 끊긴다?', q: '함수 f(x) = ' + NB(cases([['−1', '(x &lt; 0)'], ['1', '(x ≥ 0)']]) + ' 에') + ' 대하여 함수 f(x)f(x) 는 x = 0 에서 연속인가?', f: C2SQF, ctl: { k: 'tabs', o: ['y = f(x)', 'y = f(x)f(x)'], v: 0 },
          bad: 'f(x) 는 x = 0 에서 끊겨 있고 0 이 되지도 않는다. 끊긴 것끼리 곱했으니 f(x)f(x) 도 x = 0 에서 불연속이다.', good: '좌극한은 (−1) × (−1) = 1, 우극한은 1 × 1 = 1, 함숫값도 1 이다. 세 값이 같으므로 x = 0 에서 연속이다.',
          t: ['g(a) = 0 이라는 조건은 <em>곱하는 함수 g(x) 가 연속일 때</em> 나온 것이다. 두 함수가 모두 끊겨 있으면 좌극한, 우극한, 함숫값을 직접 곱해서 견준다.', '|f(x)| 도 마찬가지로 늘 1 이라 연속이다. 절댓값이나 제곱을 하면 서로 다른 좌극한과 우극한이 같아질 수 있다.'] }
      ] },
    // ── 8. (x − a)f(x) = g(x) ──
    { id: 'eq', n: '나눌 수 없는 한 자리', s: '연속이라는 말이 마지막 값을 정해 준다', ty: ['prod', 'xf', 'sq1'], chk: ['C2.prod'],
      gist: { f: C2EG, box: [NB('함수 f(x) 가') + ' ' + NB('x = a 에서') + ' 연속이고 ' + NB('(x − a)f(x) = g(x) 이면'), 'f(a) = ' + LM('a', fr('g(x)', 'x − a'))],
        t: ['x ≠ a 일 때는 양변을 x − a 로 나누어 f(x) = ' + fr('g(x)', 'x − a') + ' 를 얻는다. 나눌 수 없는 x = a 에서의 값은 f(x) 가 연속이라는 조건으로 정한다.', '다항함수는 모든 실수에서 연속이므로, “다항함수 f(x)”라는 말도 같은 조건이다.'] },
      cards: [
        { k: 'see', h: '등식만으로는 정해지지 않는 값',
          t0: ['함수 f(x) 가 모든 실수 x 에 대하여 (x − 1)f(x) = ' + X2 + ' − 1 을 만족시킨다. x ≠ 1 이면 양변을 x − 1 로 나누어 f(x) = x + 1 이다. x = 1 에서는 f(1) 의 값을 바꿔 가며 본다.'],
          f: C2EQ, ctl: { k: 'step', min: 0, max: 3, v: 0, dn: '◀ f(1) 을 1 작게', up: 'f(1) 을 1 크게 ▶' },
          cap: function (v) { return ['x = 1 에서 등식은 0 × 0 = 0 으로 맞다. 그래도 그래프는 끊겨 있다.', 'x = 1 에서 등식은 0 × 1 = 0 으로 맞다. 그래도 그래프는 끊겨 있다.', 'x = 1 에서 등식은 0 × 2 = 0 으로 맞다. 그래프도 이어졌다.', 'x = 1 에서 등식은 0 × 3 = 0 으로 맞다. 그래도 그래프는 끊겨 있다.'][v]; },
          t: ['x = 1 이면 좌변에 0 이 곱해져서 f(1) 이 무엇이든 등식이 맞는다. 등식은 f(1) 을 알려 주지 못한다.', 'f(x) 가 <em>연속</em>이라는 조건이 있어야 f(1) 이 극한값 2 로 정해진다.'] },
        { k: 'rule', h: '연속이 정해 주는 값', f: C2EG,
          box: [NB('함수 f(x) 가') + ' ' + NB('x = a 에서') + ' 연속이고 ' + NB('(x − a)f(x) = g(x) 이면'), 'f(a) = ' + GL(LM('a', 'f(x)') + ' = ' + LM('a', fr('g(x)', 'x − a')))],
          ex: ['연속함수 f(x) 가 (x − 1)f(x) = ' + X2 + ' − 1 을 만족시키면', GL('f(1) = ' + LM('1', C2Q12) + ' =') + ' ' + GL(LM('1', '(x + 1)') + ' = 2')],
          t: ['x → a 는 x 가 a 가 아니면서 a 에 가까워지는 것이므로 x − a 로 나눌 수 있다.', '(x − a)f(x) = g(x) 의 양변에 x = a 를 넣으면 g(a) = 0 이다. 식에 모르는 상수가 있으면 이것으로 먼저 구한다.'] },
        { k: 'walk', h: '다항함수일 때', q: '다항함수 f(x) 가 모든 실수 x 에 대하여 (x − 2)f(x) = ' + X2 + ' + ax − 6 을 만족시킬 때, f(2) 의 값은? <span class="nbu">(단, a 는 상수이다.)</span>',
          steps: [['x = 2 를 넣으면 좌변이 0 이므로 4 + 2a − 6 = 0, a = 1', '모든 실수에서 성립하는 식이라 x = 2 를 넣어도 된다.'], ['우변을 인수분해하면 ' + X2 + ' + x − 6 = (x − 2)(x + 3)', ''], ['x ≠ 2 일 때 f(x) = ' + NB(fr('(x − 2)(x + 3)', 'x − 2') + ' = x + 3'), 'x − 2 가 0 이 아닐 때만 양변을 나눌 수 있다.'], ['f(x) 는 다항함수라 x = 2 에서 연속이다. ' + NB('f(2) = ' + LM('2', '(x + 3)') + ' = 5'), '나눌 수 없던 x = 2 에서의 함숫값을 연속이라는 조건이 알려 준다.', C2LN(3, 2, 1, 'y = f(x)', { x: [-1.8, 3.9], lo: -.8 })]], a: '5' },
        { k: 'walk', h: '나눌 수 없는 자리가 2곳일 때', q: '실수 전체의 집합에서 연속인 함수 f(x) 가 모든 실수 x 에 대하여 (' + X2 + ' − 1)f(x) = ' + NB(X3 + ' + 3' + X2 + ' + ax + b 를') + ' 만족시킬 때, f(1) + f(−1) 의 값은? <span class="nbu">(단, a, b 는 상수이다.)</span>',
          steps: [['x = 1 과 x = −1 을 넣으면 좌변이 0 이다. 1 + 3 + a + b = 0, −1 + 3 − a + b = 0', X2 + ' − 1 = 0 이 되는 자리가 나눌 수 없는 자리다.'], ['두 식을 연립하여 풀면 a = −1, b = −3', '두 식을 변끼리 더하면 6 + 2b = 0 이다.'], ['우변은 ' + NB(X3 + ' + 3' + X2 + ' − x − 3 =') + ' ' + NB('(' + X2 + ' − 1)(x + 3)') + ' 이므로 ' + NB('x ≠ ±1 일 때') + ' f(x) = x + 3', X2 + '(x + 3) − (x + 3) 으로 묶는다.'], ['f(x) 가 연속이므로 ' + NB('f(1) = ' + LM('1', '(x + 3)') + ' = 4,') + ' ' + NB('f(−1) = ' + LM('−1', '(x + 3)') + ' = 2'), '', C2TWOP], ['f(1) + f(−1) = 4 + 2 = 6', '']], a: '6' },
        { k: 'walk', h: '근호가 있을 때', q: 'x ≥ 0 에서 정의된 연속함수 f(x) 가 (x − 4)f(x) = 4' + rt('x') + ' − 8 을 만족시킬 때, f(4) 의 값은?',
          steps: [['x ≠ 4 일 때 f(x) = ' + fr('4(' + rt('x') + ' − 2)', 'x − 4'), '양변을 x − 4 로 나눈다.'], ['f(x) 가 x = 4 에서 연속이므로 f(4) = ' + LM('4', fr('4(' + rt('x') + ' − 2)', 'x − 4')), '4 를 넣으면 분자도 분모도 0 이 되는 꼴이다.'], ['분자와 분모에 ' + rt('x') + ' + 2 를 곱하면 ' + NB(fr('4(x − 4)', '(x − 4)(' + rt('x') + ' + 2)') + ' = ' + fr('4', rt('x') + ' + 2')), '(' + rt('x') + ' − 2)(' + rt('x') + ' + 2) = x − 4'], ['f(4) = ' + NB(LM('4', fr('4', rt('x') + ' + 2')) + ' = ' + fr('4', '2 + 2') + ' = 1'), '', C2Q3]], a: '1' },
        { k: 'trap', h: '0 으로 나누어 버리는 실수', q: '다항함수 f(x) 가 모든 실수 x 에 대하여 (x − 2)f(x) = ' + X2 + ' + x − 6 을 만족시킬 때, f(2) 의 값은?', f: C2LN(3, 2, 0, 'y = x + 3', { x: [-1.8, 3.9], lo: -.8, dx: .45, ly: 3.9, lab2: '(x ≠ 2)' }),
          bad: '우변은 (x − 2)(x + 3) 이다. 양변을 x − 2 로 나누면 f(x) = x + 3 이다. 그러니 f(2) = 5 다.', good: 'x = 2 에서는 0 으로 나누는 셈이라 이 식을 쓸 수 없다. f(x) = x + 3 은 x ≠ 2 일 때만 얻은 식이다. f(2) 를 정해 주는 것은 f(x) 가 연속이라는 조건이다. ' + NB('f(2) = ' + LM('2', '(x + 3)') + ' = 5'),
          t: ['답은 같아도 까닭이 다르다. 문제에 “다항함수”나 “연속함수”라는 말이 있는지 먼저 본다. 그 말이 없으면 f(2) 는 어떤 값이든 될 수 있다.'] }
      ] },
    // ── 9. 최대·최소 정리 ──
    { id: 'max', n: '최대·최소 정리', s: '닫힌구간에서 연속이면 꼭대기와 바닥이 있다', ty: ['maxmin', 'mmv', 'mm2'], chk: ['C2.maxmin', 'C2.mmv'],
      gist: { f: C2MX(0), box: ['함수 f(x) 가 닫힌구간 [a, b] 에서 연속이면', 'f(x) 는 이 구간에서 반드시 최댓값과 최솟값을 갖는다.'],
        t: ['이차함수의 최댓값과 최솟값의 후보는 <em>꼭짓점과 양 끝점</em>이다. 꼭짓점의 x좌표가 구간 안에 있으면 세 점의 함숫값을, 밖에 있으면 양 끝의 함숫값만 견준다.', '그림은 닫힌구간 [−1, 2] 에서 최댓값이 5, 최솟값이 1 인 경우다.'] },
      cards: [
        { k: 'hook', h: '끝에서 끝까지 걸으면',
          t0: ['끊긴 데 없는 길을 한쪽 끝에서 다른 쪽 끝까지 걷는다. 가장 높은 곳과 가장 낮은 곳을 반드시 한 번은 밟는다.', 'f(x) = ' + X2 + ' − 2x + 2 로 확인해 본다. 끝점을 넣을 때와 뺄 때를 견준다.'],
          f: C2MX, ctl: { k: 'tabs', o: ['닫힌구간 [−1, 2]', '열린구간 (−1, 2)'], v: 0 },
          cap: function (v) { return ['가장 높은 곳은 왼쪽 끝이다. 최댓값은 f(−1) = 5, 최솟값은 f(1) = 1 이다.', '양 끝이 빠졌다. 함숫값은 5 에 한없이 가까워지지만 5 가 되는 x 가 없다. 최댓값이 없다. 최솟값은 그대로 1 이다.'][v]; },
          t: ['끝점이 빠진 길에서는 “가장 높은 곳”이 정해지지 않을 수 있다. 끝점까지 들어 있어야 꼭대기와 바닥이 반드시 생긴다.'] },
        { k: 'rule', h: '최대·최소 정리', f: C2MM,
          box: ['함수 f(x) 가 <span class="nbu">닫힌구간 [a, b] 에서</span> 연속이면', 'f(x) 는 이 구간에서 반드시 최댓값과 최솟값을 갖는다.'],
          ex: ['f(x) = ' + X2 + ' − 2x + 2 는 닫힌구간 [−1, 2] 에서 연속이다.', '최댓값 f(−1) = 5, 최솟값 f(1) = 1 을 갖는다.'],
          t: ['조건은 둘이다. 구간이 <em>닫힌구간</em>일 것, 그 구간에서 <em>연속</em>일 것.', '정리는 있다는 것만 알려 준다. 어디에서 생기는지는 직접 찾는다. 구간의 끝점에서 생길 수도 있고, 그래프가 오르내림을 바꾸는 곳에서 생길 수도 있다.'] },
        { k: 'see', h: '조건이 하나라도 빠지면', f: C2MB, ctl: { k: 'tabs', o: ['둘 다 갖춤', '열린구간', '끊긴 함수'], v: 0 },
          cap: function (v) { return ['닫힌구간 [0, 2] 에서 연속인 y = x. 최댓값 2, 최솟값 0 이 있다.', '열린구간 (0, 2) 에서 y = x. 2 와 0 에 한없이 가까워지지만 닿지 않는다. 최댓값도 최솟값도 없다.', '닫힌구간 [0, 2] 에서 정의되었지만 x = 1 에서 끊겼다. 2 에 한없이 가까워지지만 닿지 않아 최댓값이 없다. 최솟값은 0 이다.'][v]; },
          t: ['조건이 빠지면 최댓값이나 최솟값이 <em>없을 수도 있다</em>. 반드시 없다는 뜻은 아니다. 셋째 그래프에는 최솟값이 있다.'] },
        { k: 'walk', h: '꼭짓점과 양 끝을 견준다', q: '닫힌구간 [−1, 4] 에서 함수 f(x) = ' + X2 + ' − 2x + 4 의 최댓값과 최솟값의 합은?',
          steps: [['f(x) = (x − 1)<sup>2</sup> + 3 이다. 꼭짓점의 x좌표 1 은 구간 안에 있다.', '완전제곱식으로 고쳐 꼭짓점을 찾는다.'], ['꼭짓점과 양 끝의 함숫값은 f(1) = 3, f(−1) = 7, f(4) = 12', 'f(−1) = 1 + 2 + 4 = 7, f(4) = 16 − 8 + 4 = 12'], ['최댓값은 12, 최솟값은 3 이다. 합은 15', '아래로 볼록하므로 꼭짓점에서 최소이고, 꼭짓점에서 더 먼 끝에서 최대다.', C2MV1]], a: '15' },
        { k: 'walk', h: '위로 볼록할 때', q: '닫힌구간 [0, 3] 에서 함수 f(x) = −' + X2 + ' + 4x + 1 의 최댓값과 최솟값의 합은?',
          steps: [['f(x) = −(x − 2)<sup>2</sup> + 5 이다. 꼭짓점의 x좌표 2 는 구간 안에 있다.', '−(' + X2 + ' − 4x + 4) + 4 + 1 로 묶는다.'], ['꼭짓점과 양 끝의 함숫값은 f(2) = 5, f(0) = 1, f(3) = 4', 'f(3) = −9 + 12 + 1 = 4'], ['최댓값은 5, 최솟값은 1 이다. 합은 6', '위로 볼록하므로 꼭짓점에서 최대이고, 꼭짓점에서 더 먼 끝에서 최소다.', C2MV2]], a: '6' },
        { k: 'walk', h: '한쪽으로만 가는 함수', q: '주어진 닫힌구간에서 다음 함수의 최댓값과 최솟값을 구하시오.<br>' + NO('(1)') + NB('f(x) = ' + fr('6', 'x + 2')) + ' &nbsp;' + NB('[1, 4]') + '<br>' + NO('(2)') + NB('f(x) = ' + rt('2x + 1')) + ' &nbsp;' + NB('[0, 4]'),
          steps: [[NO('(1)') + NB('닫힌구간 [1, 4] 에서') + ' 분모가 0 이 되지 않으므로 연속이다.', '분모가 0 이 되는 x = −2 는 구간 밖에 있다.'], ['x 가 커질수록 분모가 커져 함숫값은 작아진다. 최댓값은 f(1) = 2, 최솟값은 f(4) = 1', '그래프가 내려가기만 하므로 왼쪽 끝에서 최대, 오른쪽 끝에서 최소다.', C2MR(0)], [NO('(2)') + NB('닫힌구간 [0, 4] 에서') + ' 근호 안 2x + 1 이 양수이므로 연속이다.', ''], ['x 가 커질수록 함숫값도 커진다. 최댓값은 f(4) = 3, 최솟값은 f(0) = 1', '그래프가 올라가기만 하므로 오른쪽 끝에서 최대다.', C2MR(1)]], a: NO('(1)') + '최댓값 2, 최솟값 1<br>' + NO('(2)') + '최댓값 3, 최솟값 1' },
        { k: 'walk', h: '최댓값이 주어졌을 때', q: '닫힌구간 [−1, 2] 에서 함수 f(x) = ' + X2 + ' − 2x + k 의 최댓값이 7 일 때, 이 구간에서 f(x) 의 최솟값은? <span class="nbu">(단, k 는 상수이다.)</span>',
          steps: [['f(x) = (x − 1)<sup>2</sup> + k − 1 이다. 꼭짓점의 x좌표 1 은 구간 안에 있다.', '아래로 볼록하므로 x = 1 에서 최솟값을 갖는다.'], ['양 끝 가운데 꼭짓점에서 더 먼 x = −1 에서 최대다. f(−1) = 1 + 2 + k = 3 + k', '−1 은 1 에서 2 만큼, 2 는 1 만큼 떨어져 있다.'], ['3 + k = 7 이므로 k = 4', ''], ['최솟값은 f(1) = 1 − 2 + 4 = 3', '', C2MK]], a: '3' },
        { k: 'trap', h: '꼭짓점이 구간 밖에 있을 때', q: '닫힌구간 [2, 3] 에서 함수 f(x) = ' + X2 + ' − 2x + 2 의 최솟값은?', f: C2MT,
          bad: '아래로 볼록한 이차함수의 최솟값은 꼭짓점에서 생긴다. f(x) = (x − 1)<sup>2</sup> + 1 이므로 최솟값은 f(1) = 1 이다.', good: 'x = 1 은 닫힌구간 [2, 3] 밖에 있다. 구간 안에서 그래프는 올라가기만 하므로 최솟값은 f(2) = 2, 최댓값은 f(3) = 5 다.',
          t: ['꼭짓점의 x좌표가 구간 안에 있는지부터 본다. 밖에 있으면 양 끝의 함숫값만 견준다.'] }
      ] },
    // ── 10. 사잇값 정리 ──
    { id: 'ivt', n: '사잇값 정리', s: '건너뛰지 않으면 사이의 값을 모두 지난다', ty: [], chk: [],
      gist: { f: C2IV, box: ['함수 f(x) 가 닫힌구간 [a, b] 에서 연속이고 f(a) ≠ f(b) 이면', 'f(a) 와 f(b) 사이의 임의의 값 k 에 대하여', 'f(c) = k 인 c 가 열린구간 (a, b) 에 적어도 하나 존재한다.'],
        t: ['끊긴 데가 없으면 함숫값이 f(a) 에서 f(b) 로 바뀌는 동안 그 사이의 값을 빠짐없이 지난다.'] },
      cards: [
        { k: 'hook', h: '건너뛰며 자라지 않는다', f: C2KEY,
          t: ['입학한 날 키가 150 <span class="up">cm</span> 였고 오늘은 170 <span class="up">cm</span> 다. 그렇다면 그 사이 어느 날엔가 키가 정확히 160 <span class="up">cm</span> 였던 순간이 있다.', '키는 건너뛰며 자라지 않기 때문이다. 150 에서 170 으로 가려면 그 사이의 모든 값을 한 번은 지나야 한다.', '끊기지 않는 함수는 두 값 사이의 값을 빠짐없이 지난다. 이것이 <b>사잇값 정리</b>다.'] },
        { k: 'see', h: '어디에 그어도 만난다',
          t0: ['f(x) = ' + X2 + ' 은 닫힌구간 [1, 2] 에서 연속이고 f(1) = 1, f(2) = 4 다. 1 과 4 사이의 수 k 를 골라 직선 y = k 를 그어 본다.'],
          f: C2LVL, ctl: { k: 'step', min: 0, max: 3, v: 1, dn: '◀ k 를 작게', up: 'k 를 크게 ▶' },
          cap: function (v) { var k = ['1.5', '2', '2.5', '3'][v]; return '직선 y = ' + k + (v === 3 ? ' 은' : ' ' + ['는', '는', '는'][v]) + ' 그래프와 만난다. f(c) = ' + k + ' 인 c 가 1 과 2 사이에 있다.'; },
          t: ['1 과 4 사이의 어떤 k 에 대해서도 직선 y = k 는 그래프와 만난다. 그래프가 끊기지 않고 점 (1, 1) 에서 점 (2, 4) 까지 이어지기 때문이다.'] },
        { k: 'rule', h: '사잇값 정리', f: C2IV,
          box: ['함수 f(x) 가 <span class="nbu">닫힌구간 [a, b] 에서</span> 연속이고 f(a) ≠ f(b) 이면', 'f(a) 와 f(b) 사이의 임의의 값 k 에 대하여', 'f(c) = k 인 c 가 <span class="nbu">열린구간 (a, b) 에</span> 적어도 하나 존재한다.'],
          ex: ['f(x) = ' + X2 + ' 은 닫힌구간 [1, 2] 에서 연속이고 f(1) = 1, f(2) = 4 다.', '1 과 4 사이의 값 2 에 대하여 f(c) = 2 인 c 가 열린구간 (1, 2) 에 있다. c = ' + rt('2') + ' 다.'],
          t: ['조건은 <em>닫힌구간에서 연속</em>이고, 결론의 c 는 <em>열린구간</em>에 있다. k 가 f(a) 도 f(b) 도 아니므로 c 는 끝점이 아니다.'] },
        { k: 'see', h: '적어도 하나', f: C2MANY, ctl: { k: 'tabs', o: ['1번 지난다', '3번 지난다'], v: 0 },
          cap: function (v) { return v ? '그래프가 오르내리면 직선 y = k 와 여러 번 만날 수 있다. f(c) = k 인 c 가 3개다.' : '그래프가 올라가기만 하면 직선 y = k 와 한 번만 만난다. f(c) = k 인 c 가 1개다.'; },
          t: ['사잇값 정리는 c 가 <em>있다</em>는 것만 알려 준다. 몇 개인지, 어디에 있는지는 알려 주지 않는다.'] },
        { k: 'walk', h: 'c 가 있음을 보이기', q: '함수 f(x) = ' + X2 + ' − 2x 에 대하여 f(c) = 5 인 c 가 열린구간 (2, 4) 에 적어도 하나 존재함을 보이시오.',
          steps: [['f(x) 는 다항함수이므로 닫힌구간 [2, 4] 에서 연속이다.', '정리를 쓰려면 조건부터 확인한다.'], ['f(2) = 4 − 4 = 0, f(4) = 16 − 8 = 8 이므로 f(2) ≠ f(4)', '5 는 0 과 8 사이에 있다.'], ['사잇값 정리에 의하여 f(c) = 5 인 c 가 열린구간 (2, 4) 에 적어도 하나 존재한다.', '직선 y = 5 가 그래프와 만난다.', C2IV5]], a: '연속이고 f(2) &lt; 5 &lt; f(4) 이므로 존재한다.' },
        { k: 'trap', h: '끊겨 있으면 건너뛴다', q: '함수 f(x) = ' + NB(cases([['x', '(0 ≤ x &lt; 1)'], ['x + 2', '(1 ≤ x ≤ 2)']]) + ' 에서') + ' f(0) = 0, f(2) = 4 이다. f(c) = 2 인 c 가 열린구간 (0, 2) 에 존재하는가?', f: C2SKP,
          bad: '2 는 f(0) = 0 과 f(2) = 4 사이의 값이다. 사잇값 정리에 의하여 f(c) = 2 인 c 가 존재한다.', good: 'f(x) 는 x = 1 에서 끊겨 있어 사잇값 정리를 쓸 수 없다. 함숫값이 1 보다 작은 곳에서 3 이상으로 건너뛰므로 f(c) = 2 인 c 는 없다.',
          t: ['정리를 쓰기 전에 <em>닫힌구간에서 연속인지</em>를 먼저 확인한다.'] }
      ] },
    // ── 11. 방정식의 실근 ──
    { id: 'root', n: '사잇값 정리와 실근', s: '부호가 바뀌면 그 사이에 0 이 있다', ty: ['ivt', 'ivn', 'ivtk', 'ivcount'], chk: ['C2.ivt', 'C2.ivn'],
      gist: { f: C2ZC, box: ['함수 f(x) 가 닫힌구간 [a, b] 에서 연속이고 f(a)f(b) &lt; 0 이면', '방정식 f(x) = 0 은 열린구간 (a, b) 에서 적어도 하나의 실근을 갖는다.'],
        t: ['양 끝의 부호가 다르면 0 이 두 함숫값 사이에 있다. 사잇값 정리에서 k = 0 인 경우다.', '부호가 다르고, x 의 값이 커질 때 f(x) 의 값도 늘 커지면 그래프가 x축을 한 번만 지나므로 실근은 오직 하나다.'] },
      cards: [
        { k: 'see', h: '0 을 건너는 그래프', f: C2ZC, cap: 'f(a) 는 음수, f(b) 는 양수다. 끊긴 데가 없으니 그 사이에서 x축을 지난다.',
          t: ['물 아래에서 출발해 물 위에 도착했다면 수면을 한 번은 지났다. x축이 그 수면이다.', 'f(a) 와 f(b) 의 부호가 다르면 0 은 두 값 사이에 있다. 사잇값 정리에서 k 를 0 으로 놓으면 f(c) = 0 인 c, 곧 방정식 f(x) = 0 의 실근이 있다.'] },
        { k: 'rule', h: '실근이 있을 조건', f: C2ZC,
          box: ['함수 f(x) 가 <span class="nbu">닫힌구간 [a, b] 에서</span> 연속이고 f(a)f(b) &lt; 0 이면', '방정식 f(x) = 0 은 <span class="nbu">열린구간 (a, b) 에서</span> 적어도 하나의 실근을 갖는다.'],
          ex: ['f(x) = ' + X2 + ' − 2 는 닫힌구간 [1, 2] 에서 연속이고 f(1) = −1, f(2) = 2 다.', 'f(1)f(2) &lt; 0 이므로 ' + X2 + ' − 2 = 0 은 열린구간 (1, 2) 에서 실근을 갖는다. 그 실근은 ' + rt('2') + ' 다.'],
          t: ['f(a)f(b) &lt; 0 은 두 값의 <em>부호가 서로 다르다</em>는 말이다. 하나는 양수, 하나는 음수라야 곱이 음수가 된다.'] },
        { k: 'walk', h: '실근이 있음을 보이기', q: '방정식 ' + X3 + ' + x − 3 = 0 이 열린구간 (1, 2) 에서 적어도 하나의 실근을 가짐을 보이시오.',
          steps: [['f(x) = ' + X3 + ' + x − 3 이라 하면 f(x) 는 닫힌구간 [1, 2] 에서 연속이다.', '다항함수는 모든 실수에서 연속이다. 사잇값 정리를 쓰려면 이 말을 먼저 적는다.'], ['f(1) = 1 + 1 − 3 = −1 &lt; 0, f(2) = 8 + 2 − 3 = 7 &gt; 0', '양 끝의 함숫값의 부호가 다르다.'], ['사잇값 정리에 의하여 f(c) = 0 인 c 가 열린구간 (1, 2) 에 적어도 하나 존재한다. 따라서 주어진 방정식은 실근을 갖는다.', '음수에서 양수로 가려면 0 을 건너야 한다.', C2R1]], a: 'f(1) = −1, f(2) = 7 로 부호가 다르므로 실근이 있다.' },
        { k: 'see', h: '부호를 표로 적어 실근 찾기', f: C2R3(), cap: 'f(x) = ' + X3 + ' − 3x + 1 의 함숫값과 부호',
          t: ['f(x) = ' + X3 + ' − 3x + 1 은 다항함수라 모든 실수에서 연속이다. 부호가 바뀌는 곳은 −2 와 −1 사이, 0 과 1 사이, 1 과 2 사이다.', '이 세 구간에 실근이 적어도 하나씩 있고, 삼차방정식의 서로 다른 실근은 많아야 3개다. 그래서 실근은 모두 3개이고 각 구간에 하나씩 있다.'] },
        { k: 'walk', h: '함숫값만 주어졌을 때', q: '실수 전체의 집합에서 연속인 함수 f(x) 가 f(0) = 1, f(1) = −2, f(2) = 3, f(3) = −1 일 때, 방정식 f(x) = 0 은 닫힌구간 [0, 3] 에서 적어도 몇 개의 실근을 갖는가?', f: C2PT(0),
          steps: [['f(0)f(1) &lt; 0 이므로 열린구간 (0, 1) 에 실근이 적어도 하나 있다.', '양수 1 에서 음수 −2 로 간다.'], ['f(1)f(2) &lt; 0, f(2)f(3) &lt; 0 이므로 열린구간 (1, 2) 와 (2, 3) 에도 적어도 하나씩 있다.', '부호가 음, 양, 음으로 바뀐다.'], ['세 구간은 겹치지 않으므로 실근은 적어도 3개다.', '네 점을 잇는 연속인 그래프의 한 예다. 어떻게 이어도 x축을 적어도 3번 지난다.', C2PT(1)]], a: '3개' },
        { k: 'walk', h: '실근이 오직 하나일 조건', q: '방정식 ' + X3 + ' + 3x − k = 0 이 열린구간 (1, 2) 에서 오직 하나의 실근을 갖도록 하는 정수 k 의 개수는?',
          steps: [['f(x) = ' + X3 + ' + 3x − k 라 하면 f(x) 는 연속함수이고, x 의 값이 커지면 f(x) 의 값도 커진다.', X3 + ' 과 3x 가 모두 커지기 때문이다. 올라가기만 하는 그래프는 x축을 많아야 한 번 지난다.'], ['열린구간 (1, 2) 에서 x축을 지나려면 f(1) &lt; 0 &lt; f(2) 이어야 한다.', '왼쪽 끝에서는 x축 아래, 오른쪽 끝에서는 x축 위에 있어야 한다.'], [NB('f(1) = 1 + 3 − k =') + ' ' + NB('4 − k &lt; 0 에서') + ' ' + NB('k &gt; 4'), ''], [NB('f(2) = 8 + 6 − k =') + ' ' + NB('14 − k &gt; 0 에서') + ' ' + NB('k &lt; 14'), '곡선 y = ' + X3 + ' + 3x 와 직선 y = k 가 1 &lt; x &lt; 2 에서 만날 조건과 같다. 양 끝의 빈 점은 1 과 2 를 뺀다는 표시다.', C2RK], ['4 &lt; k &lt; 14 인 정수는 5 부터 13 까지 9개', '13 − 5 + 1 = 9']], a: '9' },
        { k: 'walk', h: '방정식 f(x) = x', q: '실수 전체의 집합에서 연속인 함수 f(x) 가 f(1) = 3, f(4) = 2 일 때, 방정식 f(x) = x 가 열린구간 (1, 4) 에서 적어도 하나의 실근을 가짐을 보이시오.',
          steps: [['g(x) = f(x) − x 라 하면 f(x) = x 는 g(x) = 0 과 같은 방정식이다.', '한쪽으로 모아 0 과 견주는 꼴로 바꾼다.'], ['f(x) 와 x 가 모두 연속이므로 g(x) 도 닫힌구간 [1, 4] 에서 연속이다.', '연속인 함수끼리 뺀 함수다.'], ['g(1) = 3 − 1 = 2 &gt; 0, g(4) = 2 − 4 = −2 &lt; 0', '부호가 서로 다르다.'], ['사잇값 정리에 의하여 g(c) = 0, 곧 f(c) = c 인 c 가 열린구간 (1, 4) 에 적어도 하나 존재한다.', 'y = f(x) 의 그래프는 x = 1 에서 직선 y = x 의 위, x = 4 에서 아래에 있다. 그 사이에서 만난다.', C2FX]], a: 'g(1) = 2, g(4) = −2 로 부호가 다르므로 실근이 있다.' },
        { k: 'see', h: '반씩 나누어 좁히기',
          t0: ['f(x) = ' + X3 + ' + x − 1 은 f(0) = −1, f(1) = 1 이므로 0 과 1 사이에 실근이 있다. 가운데 값의 부호를 보며 구간을 반씩 줄여 본다.'],
          f: C2BI, ctl: { k: 'step', min: 0, max: 3, v: 0, dn: '◀ 앞으로', up: '반으로 나누기 ▶' },
          cap: function (v) { return ['f(0) = −1, f(1) = 1. 실근은 0 과 1 사이에 있다.', '가운데 값 f(0.5) = −0.375 는 음수다. 실근은 0.5 와 1 사이에 있다.', '가운데 값 f(0.75) = 0.171875 는 양수다. 실근은 0.5 와 0.75 사이에 있다.', '가운데 값 f(0.625) = −0.130859375 는 음수다. 실근은 0.625 와 0.75 사이에 있다.'][v]; },
          t: ['부호가 다른 두 끝을 남기면 실근은 언제나 그 안에 있다. 되풀이할수록 실근이 있는 구간이 반씩 좁아진다. 정확한 값을 몰라도 어디쯤인지 원하는 만큼 자세히 알 수 있다.'] },
        { k: 'trap', h: '부호가 같으면 실근이 없다?', f: C2SGN,
          t0: ['닫힌구간 [1, 3] 에서 연속인 함수 y = f(x) 의 그래프가 아래와 같다. f(1) 과 f(3) 은 모두 양수다.'],
          bad: 'f(1) 과 f(3) 이 모두 양수다. 그러니 1 과 3 사이에 방정식 f(x) = 0 의 실근은 없다.', good: '부호가 같을 때 사잇값 정리는 아무것도 알려 주지 않는다. 그림처럼 내려갔다 올라오며 x축을 2번 지날 수도 있다.',
          t: ['정리가 말해 주는 것은 “부호가 다르면 있다” 하나뿐이다. “부호가 같으면 없다”는 말은 정리에 없다.'] },
        { k: 'trap', h: '부호가 다르면 언제나 있다?', q: '함수 f(x) = ' + fr('1', 'x') + ' 에서 f(−1) = −1, f(1) = 1 이다. 방정식 ' + NB(fr('1', 'x') + ' = 0 은') + ' −1 과 1 사이에서 실근을 갖는가?', f: C2RV,
          bad: 'f(−1) 은 음수, f(1) 은 양수로 부호가 다르다. 사잇값 정리에 의하여 −1 과 1 사이에 실근이 있다.', good: 'f(x) 는 x = 0 에서 정의되지 않아 닫힌구간 [−1, 1] 에서 연속이 아니다. 사잇값 정리를 쓸 수 없다. ' + fr('1', 'x') + ' 의 값은 0 이 되지 않으므로 실근은 없다.',
          t: ['부호를 보기 전에 <em>그 닫힌구간에서 연속인지</em>부터 확인한다.'] }
      ] }
  ]);
  })();

  // ══════════ 미적분Ⅰ · 미분계수와 도함수 ══════════
  (function () {
  var NB = function (t) { return '<span class="nbu">' + t + '</span>'; }, UP = M.up;
  /* 식과 뒤 조사를 한 줄에 묶는다. 칸보다 넓으면 MX.fit 이 푼다 */
  var GL = function (t) { return '<span class="nbu mxg">' + t + '</span>'; };
  /* 비탈을 굴러 내려가는 공: 0초 · 1초 · 2초 · 3초의 자리(굴러간 거리 0, 1, 4, 9 m)와 1초마다 간 거리. o.at 이 있으면 그 시각의 공만 붉게 칠하고 물음을 붙인다 */
  F.c3roll = function (o) {
    o = o || {};
    var s = '', x0 = 14, y0 = 46, dx = 270, dy = 78, len = Math.sqrt(dx * dx + dy * dy), ux = dx / len, uy = dy / len, d = [0, 1, 4, 9], gap = ['1 m', '3 m', '5 m'], k, p, q, cx, cy, on,
      P = function (m) { var t = 8 + m * 30; return [x0 + ux * t, y0 + uy * t]; };
    s += pa('M' + x0 + ' ' + y0 + 'L' + (x0 + dx) + ' ' + (y0 + dy) + 'L' + x0 + ' ' + (y0 + dy) + 'z', K.fGRY) + ln(x0, y0, x0 + dx, y0 + dy, INK, 2);
    for (k = 0; k < 4; k++) {
      p = P(d[k]); on = o.at === k; cx = p[0] + uy * 7.5; cy = p[1] - ux * 7.5;
      s += ln(p[0], p[1], p[0] - uy * 7, p[1] + ux * 7, INK, 1.2) + ci(cx, cy, 7, on ? RED : o.at === undefined ? BLU : GRY) + tx(cx, cy - 12, k + '초', { z: 12.5, c: on ? RED : INK });
      if (k < 3) { q = P(d[k + 1]); s += tx((p[0] + q[0]) / 2 - uy * 14, (p[1] + q[1]) / 2 + ux * 14 + 4, gap[k], { z: 12.5, c: BLU }); }
    }
    if (o.at !== undefined) { p = P(d[o.at]); s += tx(180, 30, '이 순간의 빠르기는?', { z: 12.5, c: RED }) + ar(121, 29, p[0] + uy * 7.5 + 11, p[1] - ux * 7.5 - 3, RED, 1.4); }
    return svg(132, s);
  };
  /* 수로 든 예의 그림: 곡선 y = x² 위의 두 점 A, B 를 잇는 직선과 가로 · 세로로 변한 양. v 0: 0 에서 2 까지, 1: 0 에서 1 까지, 2: 1 에서 2 까지 */
  var C3SG = function (n) { return (n > 0 ? '+' : '−') + Math.abs(n); };
  var C3SEC = function (v) {
    var iv = [[0, 2], [0, 1], [1, 2]][v], a = iv[0], b = iv[1], fa = a * a, fb = b * b, m = (fb - fa) / (b - a), xt = [[b, String(b)]], yt = [[fb, String(fb)]], d = [[0, fb, b, fb]];
    if (a) { xt.push([a, String(a)]); yt.push([fa, String(fa)]); d.push([a, 0, a, fa], [b, 0, b, fa], [0, fa, a, fa]); }
    return ['graph', { g: { x: [-2, 4], y: [-.4, 4], nt: 1, xt: xt, yt: yt, c: [{ k: 'poly', c: [0, 0, 1] }, { k: 'poly', c: [fa - m * a, m], col: 1, thin: 1 }], d: d, p: [[a, fa, 1, 'A', -10, -7], [b, fb, 1, 'B', -11, -5]] },
      ov: function (PX, PY) {
        return ln(PX(a), PY(fa), PX(b), PY(fa), BLU, 2) + ln(PX(b), PY(fa), PX(b), PY(fb), RED, 2) +
          mt((PX(a) + PX(b)) / 2, PY(fa) + (a || b > 1 ? 16 : 31), C3SG(b - a), { z: 14, c: BLU, b: 1 }) + mt(PX(b) + 8, (PY(fa) + PY(fb)) / 2 + 5, C3SG(fb - fa), { z: 14, c: RED, b: 1, a: 's' }) +
          mt(PX(-1.42), PY(2.6), 'y = x^2', { z: 14, a: 's' });
      } }];
  };
  /* 문자로 쓴 그림: 곡선 위에서 x좌표가 p, q 인 두 점. o = { p, q, pl · ql: x축 이름표, fpl · fql: y축 이름표, dxl · dyl: 가로 · 세로로 변한 양의 이름표, dz: 그 글자 크기, names: 두 점의 이름, line: 1 이면 두 점을 지나는 직선,
     F: 함수(없으면 이름 없는 곡선 y = f(x)), X · Y · uy: 그림의 범위와 세로 눈금 크기, dom: 곡선을 그릴 범위, cn: 곡선 이름 [x, y, 글, 맞춤] } */
  var C3F = function (x) { return .3 * x * x + .5; }, C3SQ = function (x) { return x * x; };
  var C3LET = function (o) {
    var F0 = o.F || C3F, p = o.p, q = o.q, fp = F0(p), fq = F0(q), m = (fq - fp) / (q - p), c = [{ k: 'f', f: F0, d: o.dom || [p < 1 ? -.1 : -.4, 3.25] }], nm = o.names || ['', ''], cn = o.cn || (o.line ? (o.names ? [3.55, 3, 'y = f(x)', 's'] : [2.8, 3.3, 'y = f(x)', 'e']) : [3.3, 3.55, 'y = f(x)', 's']);
    if (o.line) c.push({ k: 'poly', c: [fp - m * p, m], col: 1, thin: 1 });
    return ['graph', { g: { x: o.X || [-1.3, 4.6], y: o.Y || [-.5, 3.6], uy: o.uy || 38, nt: 1, grid: 0, c: c, d: [[p, 0, p, fp], [q, 0, q, fp], [0, fp, p, fp], [0, fq, q, fq]], p: [[p, fp, 1, nm[0], -9, -7], [q, fq, 1, nm[1], -10, -6]] },
      ov: function (PX, PY) {
        return ln(PX(p), PY(fp), PX(q), PY(fp), BLU, 2) + ln(PX(q), PY(fp), PX(q), PY(fq), RED, 2) +
          mt(PX(p), PY(0) + 16, o.pl, { z: 14 }) + mt(PX(q), PY(0) + 16, o.ql, { z: 14 }) + mt(PX(0) - 6, PY(fp) + 5, o.fpl, { z: 13, a: 'e' }) + mt(PX(0) - 6, PY(fq) + 5, o.fql, { z: 13, a: 'e' }) +
          mt((PX(p) + PX(q)) / 2, PY(fp) + 16, o.dxl, { z: o.dz || 14, c: BLU, b: 1 }) + mt(PX(q) + 7, (PY(fp) + PY(fq)) / 2 + 5, o.dyl, { z: o.dz || 14, c: RED, b: 1, a: 's' }) +
          mt(PX(cn[0]), PY(cn[1]), cn[2], { z: 14, a: cn[3] });
      } }];
  };
  /* 곡선 y = x² 위에서 x좌표가 2 와 2 + h 인 두 점 · 1 과 1 + h 인 두 점 */
  var C3H2 = C3LET({ F: C3SQ, X: [-1.5, 3.5], Y: [0, 8.2], uy: 20, dom: [-1.2, 2.86], p: 2, q: 2.7, pl: '2', ql: '2 + h', fpl: '4', fql: '(2 + h)^2', dxl: 'h', dyl: '4h + h^2', dz: 13, line: 1, cn: [-1.45, 2.3, 'y = x^2', 's'] });
  var C3H1 = C3LET({ F: C3SQ, X: [-1.6, 3.2], Y: [-.3, 3.9], uy: 40, dom: [-1.5, 1.97], p: 1, q: 1.8, pl: '1', ql: '1 + h', fpl: '1', fql: '(1 + h)^2', dxl: 'h', dyl: '2h + h^2', dz: 13, line: 1, cn: [2.15, .45, 'y = x^2', 's'] });
  /* 분자에서 x 의 값이 변한 양이 2h 인 그림 */
  var C3H9 = C3LET({ p: .8, q: 2.5, pl: '1', ql: '1 + 2h', fpl: 'f(1)', fql: 'f(1 + 2h)', dxl: '2h', dyl: 'f(1 + 2h) − f(1)', dz: 13, line: 1 });
  var C3AVG = function (line) { return C3LET({ p: 1, q: 3, pl: 'a', ql: 'b', fpl: 'f(a)', fql: 'f(b)', dxl: 'Δx', dyl: 'Δy', names: ['A', 'B'], line: line }); };
  /* 같은 두 점을 a + h 로도, x 로도 부른다 */
  var C3TWO = function (v) {
    return C3LET(v ? { p: .8, q: 2.5, pl: 'a', ql: 'x', fpl: 'f(a)', fql: 'f(x)', dxl: 'x − a', dyl: 'f(x) − f(a)', dz: 13, line: 1 } : { p: .8, q: 2.5, pl: 'a', ql: 'a + h', fpl: 'f(a)', fql: 'f(a + h)', dxl: 'h', dyl: 'f(a + h) − f(a)', dz: 13, line: 1 });
  };
  /* y = x² − 2x 에서 x 의 값이 −1 에서 2 까지 변할 때: 두 점을 지나는 직선은 내려간다. par: 1 이면 그 직선과 평행한 접선(접점의 x 좌표 1/2)도 그린다 */
  var C3DOWN = function (par) {
    var c = [{ k: 'poly', c: [0, -2, 1] }, { k: 'poly', c: [2, -1], col: 1, thin: 1 }], p = [[-1, 3, 1, 'A', 10, -5], [2, 0, 1, 'B', 15, -3]], d = [[-1, 0, -1, 3], [0, 3, -1, 3]], xt = [[-1, '−1'], [2, '2']];
    if (par) { c.push({ k: 'poly', c: [-.25, -1], col: 1 }); p.push([.5, -.75, 1, '']); d.push([.5, 0, .5, -.75]); xt.push([.5, '1/2']); }
    return ['graph', { g: { x: [-2, 4], y: [-1.2, 3.2], nt: 1, xt: xt, yt: par ? [[3, '3']] : [], c: c, d: d, p: p },
      ov: function (PX, PY) {
        return (par ? tx(PX(3.45), PY(1.05), '두 직선은', { z: 12.5, c: RED }) + tx(PX(3.45), PY(1.05) + 16, '평행하다', { z: 12.5, c: RED }) :
          ln(PX(-1), PY(3), PX(2), PY(3), BLU, 2) + ln(PX(2), PY(3), PX(2), PY(0), RED, 2) + mt(PX(1), PY(3) - 6, '+3', { z: 14, c: BLU, b: 1 }) + mt(PX(2) - 6, PY(1.5) + 5, '−3', { z: 14, c: RED, b: 1, a: 'e' }) + mt(PX(0) + 5, PY(3) + 14, '3', { z: 11, a: 's' })) +
          mt(PX(-1.92), PY(-.85), 'y = x^2 − 2x', { z: 14, a: 's' });
      } }];
  };
  /* y = x² 위의 두 점 (−1, 1), (2, 4) 를 지나는 직선은 올라간다 */
  var C3UP = ['graph', { g: { x: [-2, 4], y: [-.4, 4], nt: 1, xt: [[-1, '−1'], [2, '2']], yt: [[1, '1'], [4, '4']], c: [{ k: 'poly', c: [0, 0, 1] }, { k: 'poly', c: [2, 1], col: 1, thin: 1 }], d: [[-1, 0, -1, 1], [2, 0, 2, 4], [0, 1, -1, 1], [0, 4, 2, 4]], p: [[-1, 1, 1, ''], [2, 4, 1, '']] },
    ov: function (PX, PY) { return mt(PX(2.3), PY(1.2), 'y = x^2', { z: 14, a: 's' }); } }];
  var C3HTAB = ['ptab', { top: ['0.1', '0.01', '0.001'], bot: ['2.1', '2.01', '2.001'], tl: 'h', bl: '2 + h', lw: 64, cw: 70, hl: -1 }];
  /* 곡선 y = x² 위의 점 P(1, 1) 과 Q 를 잇는 직선: Q 를 P 로 보내면 접선이 된다. v 0 ~ 2: Q 의 x 좌표 2, 1.5, 1.1, v 3: 접선 */
  var C3PQ = function (v) {
    var qx = [2, 1.5, 1.1][v], c = [{ k: 'poly', c: [0, 0, 1] }], p = [[1, 1, 1, 'P', -10, -6]], m = v < 3 ? qx + 1 : 2;
    c.push({ k: 'poly', c: [1 - m, m], col: 1, thin: v < 3 });
    if (v < 3) p.push([qx, qx * qx, 1, 'Q', 11, 5]);
    return ['graph', { g: { x: [-2, 4], y: [-.4, 4], nt: 1, xt: [[1, '1']], yt: [[1, '1']], c: c, d: [[1, 0, 1, 1], [0, 1, 1, 1]], p: p },
      ov: function (PX, PY) { return tx(PX(3.15), PY(2.2), v < 3 ? '직선 PQ 의' : '접선의', { z: 12.5, c: RED }) + tx(PX(3.15), PY(2.2) + 17, '기울기 ' + m, { z: 13, c: RED }) + mt(PX(-1.42), PY(2.6), 'y = x^2', { z: 14, a: 's' }); } }];
  };
  /* 문자로 쓴 그림: 곡선 위의 점 P(a, f(a)) 에서의 접선 l. o.q: 직선 PQ 를 그릴 Q 의 x 좌표들, o.slope: 1 이면 접선의 기울기 이름표 */
  var C3TANL = function (o) {
    o = o || {};
    var a = 1.6, fa = C3F(a), m = .6 * a, c = [{ k: 'f', f: C3F, d: [-.4, 3.25] }], p = [[a, fa, 1, 'P', -9, -8]], qs = o.q || [];
    qs.forEach(function (q, i) { var fq = C3F(q), mq = (fq - fa) / (q - a); c.push({ k: 'poly', c: [fa - mq * a, mq], col: 1, thin: 1, dash: 1 }); p.push([q, fq, 1, i ? '' : 'Q', -10, -6]); });
    c.push({ k: 'poly', c: [fa - m * a, m], col: 1 });
    return ['graph', { g: { x: [-1.3, 4.6], y: [-.5, 3.6], uy: 38, nt: 1, grid: 0, c: c, d: [[a, 0, a, fa], [0, fa, a, fa]], p: p },
      ov: function (PX, PY) {
        return mt(PX(a), PY(0) + 16, 'a', { z: 14 }) + mt(PX(0) - 6, PY(fa) + 5, 'f(a)', { z: 13, a: 'e' }) + mt(PX(4.2), PY(3.25), 'l', { z: 15, c: RED, b: 1 }) +
          (qs.length ? ar(PX(2.95) + 12, PY(C3F(2.95)) + 12, PX(2.15) + 12, PY(C3F(2.15)) + 12, GRY, 1.6) : '') +
          (o.slope ? tx(PX(3.4), PY(1.55), '접선의 기울기', { z: 12.5, c: RED }) + mt(PX(3.4), PY(1.55) + 19, 'f′(a)', { z: 15, c: RED, b: 1 }) : '') +
          mt(PX(2.2), PY(3.6) + 2, 'y = f(x)', { z: 14, a: 'e' });
      } }];
  };
  /* 곡선 y = x² − 3 위의 점 (1, −2) 에서의 접선 */
  var C3TAN1 = ['graph', { g: { x: [-3, 3], y: [-3.4, 1], nt: 1, xt: [[1, '1']], yt: [[-2, '−2']], c: [{ k: 'poly', c: [-3, 0, 1] }, { k: 'poly', c: [-4, 2], col: 1 }], d: [[1, 0, 1, -2], [0, -2, 1, -2]], p: [[1, -2, 1, '']] },
    ov: function (PX, PY) { return mt(PX(-2.9), PY(-1.2), 'y = x^2 − 3', { z: 14, a: 's' }) + tx(PX(2.35), PY(-1.9), '접선의', { z: 12.5, c: RED }) + tx(PX(2.35), PY(-1.9) + 16, '기울기 2', { z: 12.5, c: RED }); } }];
  /* 접선이 지나는 두 점으로 미분계수 읽기 · 곱의 미분법에 쓸 값 읽기(문제 카드와 같은 그림) */
  var C3GT = ['graph', { g: { x: [-2, 4], y: [-1, 6], c: [{ k: 'poly', c: [2.75, .5, -.25] }, { k: 'poly', c: [3, 1], col: 1, thin: 1 }], p: [[-1, 2, 1, 'A', 9, 12], [1, 4, 1, 'B', 9, 12]], t: [[1.7, 4.95, 'l', 's']] } }];
  var C3GP = ['graph', { g: { x: [-3, 5], y: [-1, 5], c: [{ k: 'poly', c: [3, 0, -.25] }, { k: 'poly', c: [4, -1], col: 1, thin: 1 }], p: [[2, 2, 1, 'A', -9, 12], [4, 0, 1, 'B', -9, 12]], t: [[1.05, 3.3, 'l', 's']] } }];
  /* 위로 볼록하게 올라가는 곡선에서 세 기울기 견주기. v 0: A 에서의 접선, 1: 직선 AB, 2: B 에서의 접선, 3: 셋 다 */
  var C3G = function (x) { return 3.6 - .4 * (x - 3.4) * (x - 3.4); };
  var C3CMP = function (v) {
    var a = .8, b = 3, fa = C3G(a), fb = C3G(b), L3 = [[fa - 2.08 * a, 2.08], [fa - 1.2 * a, 1.2], [fb - .32 * b, .32]], c = [{ k: 'f', f: C3G, d: [.1, 4.5] }], k;
    for (k = 0; k < 3; k++) if (v === 3 || v === k) c.push({ k: 'poly', c: L3[k], col: 1, thin: v === 3 });
    return ['graph', { g: { x: [-1.3, 4.6], y: [-.5, 4.2], uy: 36, nt: 1, grid: 0, c: c, d: [[a, 0, a, fa], [b, 0, b, fb]], p: [[a, fa, 1, 'A', -10, -4], [b, fb, 1, 'B', -3, -11]] },
      ov: function (PX, PY) { return mt(PX(a), PY(0) + 16, 'a', { z: 14 }) + mt(PX(b), PY(0) + 16, 'b', { z: 14 }) + mt(PX(4.5), PY(C3G(4.5)) + 17, 'y = f(x)', { z: 14, a: 'e' }); } }];
  };
  /* 곡선 y = x³ − 3x 와 직선 y = 2: 점 (−1, 2) 에서 접하고 점 (2, 2) 에서 또 만난다 */
  var C3CUB = ['graph', { g: { x: [-2.4, 2.4], y: [-2.7, 2.9], nt: 1, grid: 0, xt: [[-1, '−1'], [2, '2']], yt: [[2, '2']], c: [{ k: 'poly', c: [0, -3, 0, 1] }, { k: 'poly', c: [2], col: 1 }], d: [[-1, 0, -1, 2], [2, 0, 2, 2]], p: [[-1, 2, 1, ''], [2, 2, 1, '']] },
    ov: function (PX, PY) { return mt(PX(-1.78), PY(-1.6), 'y = x^3 − 3x', { z: 13.5, a: 's' }) + mt(PX(.6), PY(2) - 7, 'y = 2', { z: 14, c: RED }); } }];
  /* y = |x| : x = 0 에서 꺾인다 */
  var C3ABS = ['graph', { g: { x: [-3, 3], y: [-.4, 3.2], nt: 1, grid: 0, c: [{ k: 'seg', p: [-3, 3, 0, 0, 3, 3] }], p: [[0, 0, 1, '']] },
    ov: function (PX, PY) { return tx(PX(-1.7), PY(2.05), '기울기 −1', { z: 12.5, c: RED, a: 's' }) + tx(PX(1.7), PY(2.05), '기울기 1', { z: 12.5, c: RED, a: 'e' }) + mt(PX(1.75), PY(.95), 'y = |x|', { z: 14, a: 's' }) + tx(PX(0) + 12, PY(0) + 20, '?', { z: 16, c: RED }); } }];
  /* y = |x| 위의 두 점 (−h, f(−h)), (h, f(h)): 높이가 같아 f(h) − f(−h) = 0. x = 0 에서는 꺾인다 */
  var C3SYM = ['graph', { g: { x: [-3, 3], y: [-.4, 3.2], nt: 1, grid: 0, xt: [[-1.2, '−h'], [1.2, 'h']], c: [{ k: 'seg', p: [-3, 3, 0, 0, 3, 3] }], d: [[-1.2, 0, -1.2, 1.2], [1.2, 0, 1.2, 1.2]], p: [[-1.2, 1.2, 1, ''], [1.2, 1.2, 1, ''], [0, 0, 1, '']] },
    ov: function (PX, PY) { return ln(PX(-1.2), PY(1.2), PX(1.2), PY(1.2), RED, 1.6, '5 3') + tx(PX(-1.7), PY(2.05), '기울기 −1', { z: 12.5, c: RED, a: 's' }) + tx(PX(1.7), PY(2.05), '기울기 1', { z: 12.5, c: RED, a: 'e' }) + tx(PX(1.5), PY(.98), 'y좌표가 같다', { z: 12.5, c: RED, a: 's' }) + mt(PX(-1.75), PY(.95), 'y = |x|', { z: 14, a: 'e' }); } }];
  /* 끊긴 곳 · 꺾인 곳 · 매끄러운 곳: x = a 에서 연속인가, 미분가능한가 */
  F.c3three = function () {
    var s = '', names = ['끊긴 곳', '꺾인 곳', '매끄러운 곳'], rows = [['아니다', '이다', '이다'], ['아니다', '아니다', '이다']], L0 = 60, pw = 78, k, r, ox, xa, yes;
    for (k = 0; k < 3; k++) {
      ox = L0 + pw * k; xa = ox + 39;
      s += ln(ox + 6, 98, ox + 72, 98, INK, 1) + mt(xa, 112, 'a', { z: 13 });
      if (k === 0) s += ln(xa, 98, xa, 60, GRY, 1, '3 3') + ln(xa, 52, xa, 34, GRY, 1, '3 3') + ln(ox + 10, 74, xa - 4, 58, BLU, 2.2) + ci(xa, 56, 3.6, PAPER, BLU, 1.6) + ln(xa, 30, ox + 68, 16, BLU, 2.2) + ci(xa, 30, 3.6, BLU);
      if (k === 1) s += ln(xa, 98, xa, 66, GRY, 1, '3 3') + pa('M' + (ox + 10) + ' 24L' + xa + ' 62L' + (ox + 68) + ' 24', 'none', BLU, 2.2) + ci(xa, 62, 3.6, BLU);
      if (k === 2) s += ln(xa, 98, xa, 37, GRY, 1, '3 3') + pa('M' + (ox + 10) + ' 70Q' + xa + ' 2 ' + (ox + 68) + ' 58', 'none', BLU, 2.2) + ci(xa, 33, 3.6, BLU);
      s += tx(xa, 130, names[k], { z: 12 });
      for (r = 0; r < 2; r++) { yes = rows[r][k] === '이다'; s += rc(ox + 3, 138 + 25 * r, pw - 6, 22, yes ? K.fGRN : K.fRED, 'none', 0, 4) + tx(xa, 153.5 + 25 * r, rows[r][k], { z: 12, c: yes ? GRN : RED }); }
    }
    s += tx(L0 - 5, 153.5, '연속', { z: 12, a: 'e' }) + tx(L0 - 5, 178.5, '미분가능', { z: 12, a: 'e' });
    return svg(190, s);
  };
  /* y = |x² − 1| : x = 1 에서 꺾인다 */
  var C3ABS2 = ['graph', { g: { x: [-2.3, 3.3], y: [-.4, 3.4], nt: 1, grid: 0, xt: [[-1, '−1'], [1, '1']], yt: [[1, '1']], c: [{ k: 'f', f: function (x) { return Math.abs(x * x - 1); } }], p: [[1, 0, 1, '']] },
    ov: function (PX, PY) { return mt(PX(1.8), PY(1.15), 'y = |x^2 − 1|', { z: 14, a: 's' }) + ar(PX(1.75), PY(.5), PX(1.14), PY(.1), RED, 1.6) + tx(PX(1.8), PY(.5) + 4, '꺾인 곳', { z: 12.5, c: RED, a: 's' }); } }];
  /* x < 1 에서 y = x², x ≥ 1 에서 y = 2x − 1 : 점 (1, 1) 에서 매끄럽게 이어진다 */
  var C3JOIN = ['graph', { g: { x: [-2, 4], y: [-.4, 4], nt: 1, xt: [[1, '1']], yt: [[1, '1']], c: [{ k: 'poly', c: [0, 0, 1], d: [-2.2, 1] }, { k: 'poly', c: [-1, 2], d: [1, 2.6] }], d: [[1, 0, 1, 1], [0, 1, 1, 1]], p: [[1, 1, 1, '']] },
    ov: function (PX, PY) { return mt(PX(-1.3), PY(2.55), 'y = x^2', { z: 14, a: 's' }) + mt(PX(2.3), PY(2.6), 'y = 2x − 1', { z: 14, a: 's' }); } }];
  /* y = |x − 2| : x = 2 에서 꺾인다 */
  var C3ABS3 = ['graph', { g: { x: [-1, 5], y: [-.4, 3.2], nt: 1, grid: 0, xt: [[2, '2']], c: [{ k: 'seg', p: [-1, 3, 2, 0, 5, 3] }], p: [[2, 0, 1, '']] },
    ov: function (PX, PY) { return tx(PX(.3), PY(2.1), '기울기 −1', { z: 12.5, c: RED, a: 's' }) + tx(PX(3.7), PY(2.1), '기울기 1', { z: 12.5, c: RED, a: 'e' }) + mt(PX(2), PY(2.85), 'y = |x − 2|', { z: 14 }); } }];
  /* 곡선 y = x² 의 점마다의 접선과, 그 기울기를 모은 표. v: x = −1, 0, 1, 2. fix 이면 조작 값과 상관없이 그 칸을 강조한다 */
  var C3DER = function (v, fix) {
    var a = [-1, 0, 1, 2][v], m = 2 * a;
    return ['stack', [['graph', { g: { x: [-3, 3], y: [-.4, 4], nt: 1, xt: a ? [[a, a < 0 ? '−1' : String(a)]] : [], c: [{ k: 'poly', c: [0, 0, 1] }, { k: 'poly', c: [-a * a, m], col: 1 }], d: a ? [[a, 0, a, a * a]] : [], p: [[a, a * a, 1, '']] },
      ov: function (PX, PY) { return tx(PX(-2.92), PY(.5), '기울기 ' + (m < 0 ? '−' + (-m) : m), { z: 13, c: RED, a: 's' }) + mt(PX(2.25), PY(.5), 'y = x^2', { z: 14, a: 's' }); } }],
      ['ptab', { top: ['−1', '0', '1', '2'], bot: ['−2', '0', '2', '4'], tl: 'x', bl: '기울기', cw: 50, lw: 62, hl: fix ? v : undefined }]]];
  };
  var C3POW = function (v) { return ['tbl', { cn: '함수', cols: ['x', 'x^2', 'x^3', 'x^4'], hc: v, lw: 58, cw: 56, rows: [{ n: '도함수', v: ['1', '2x', '3x^2', '4x^3'], hc: v }] }]; };
  /* 문자로 쓴 그림: 직선 y = x 는 어디서나 기울기 1, 직선 y = c 는 어디서나 기울기 0 */
  var C3FLAT = ['graph', { g: { x: [-1.3, 4.6], y: [-.5, 3.6], uy: 34, nt: 1, grid: 0, c: [{ k: 'poly', c: [2.4] }, { k: 'poly', c: [0, 1] }] },
    ov: function (PX, PY) {
      return mt(PX(4.5), PY(2.4) - 7, 'y = c', { z: 14, a: 'e' }) + tx(PX(4.5), PY(2.4) + 16, '기울기 0', { z: 12.5, c: RED, a: 'e' }) + mt(PX(3.72), PY(3.2), 'y = x', { z: 14, a: 's' }) + tx(PX(1.05), PY(.5), '기울기 1', { z: 12.5, c: RED, a: 's' }) + mt(PX(0) - 6, PY(2.4) - 5, 'c', { z: 14, a: 'e' });
    } }];
  /* x², 3x, x² + 3x 각각에서 x 의 값이 1 에서 1 + h 까지 변할 때의 평균변화율 */
  var C3SUM = ['tbl', { cn: 'h', cols: ['0.1', '0.01', '0.001'], to: '0', lw: 70, cw: 58, rows: [{ n: 'x^2', v: ['2.1', '2.01', '2.001'], to: '2' }, { n: '3x', v: ['3', '3', '3'], to: '3' }, { n: 'x^2 + 3x', v: ['5.1', '5.01', '5.001'], to: '5', hl: 1, sep: 1 }] }];
  /* 위로 2 만큼 옮겨도 기울기는 그대로: y = x² 과 y = x² + 2 의 x = 1 인 점에서의 접선 */
  var C3SHIFT = ['graph', { g: { x: [-3, 3], y: [-.4, 4], nt: 1, grid: 0, xt: [[1, '1']], c: [{ k: 'poly', c: [0, 0, 1], d: [-1.2, 1.7] }, { k: 'poly', c: [2, 0, 1], d: [-1.2, 1.42] }, { k: 'poly', c: [-1, 2], col: 1, thin: 1, d: [.25, 1.8] }, { k: 'poly', c: [1, 2], col: 1, thin: 1, d: [.2, 1.5] }], d: [[1, 0, 1, 3]], p: [[1, 1, 1, ''], [1, 3, 1, '']] },
    ov: function (PX, PY) {
      return mt(PX(-1.32), PY(1.44) + 4, 'y = x^2', { z: 14, a: 'e' }) + mt(PX(-1.32), PY(3.44) + 4, 'y = x^2 + 2', { z: 14, a: 'e' }) + tx(PX(1.95), PY(2.45), '기울기 2', { z: 12.5, c: RED, a: 's' }) + tx(PX(1.62), PY(3.8), '기울기 2', { z: 12.5, c: RED, a: 's' });
    } }];
  var C3MIS = ['tbl', { cn: 'x', cols: ['1', '2', '3'], lw: 46, cw: 70, rows: [{ n: '5x^4', v: ['5', '80', '405'] }, { n: '6x^3', v: ['6', '48', '162'] }] }];
  /* 곱의 미분법: 가로 f(x), 세로 g(x) 인 직사각형이 가로 f(x + h), 세로 g(x + h) 로 늘 때, 늘어난 넓이는 오른쪽 띠 ① 과 위쪽 띠 ② 의 합 */
  F.c3rect = function () {
    var s = '', X0 = 58, Y0 = 148, w = 118, h = 78, dw = 44, dh = 34,
      tag = function (x, y, n) { return ci(x, y, 9, PAPER, INK, 1.2) + mt(x, y + 4.5, n, { z: 13, b: 1 }); },
      dim = function (x1, y1, x2, y2) { return ln(x1, y1, x2, y2, INK, 1) + (x1 === x2 ? ln(x1 - 3, y1, x1 + 3, y1, INK, 1) + ln(x2 - 3, y2, x2 + 3, y2, INK, 1) : ln(x1, y1 - 3, x1, y1 + 3, INK, 1) + ln(x2, y2 - 3, x2, y2 + 3, INK, 1)); };
    s += rc(X0, Y0 - h, w, h, K.fBLU, BLU, 1.6) + rc(X0 + w, Y0 - h - dh, dw, h + dh, K.fAMB, AMB, 1.6) + rc(X0, Y0 - h - dh, w, dh, K.fGRN, GRN, 1.6);
    s += tx(X0 + w / 2, Y0 - h / 2 - 4, '처음 넓이', { z: 12 }) + mt(X0 + w / 2, Y0 - h / 2 + 15, 'f(x)g(x)', { z: 14 });
    s += tag(X0 + w + dw / 2, Y0 - (h + dh) / 2, '1') + tag(X0 + w / 2, Y0 - h - dh / 2, '2');
    s += dim(X0, Y0 + 10, X0 + w, Y0 + 10) + mt(X0 + w / 2, Y0 + 26, 'f(x)', { z: 14 }) + dim(X0, Y0 + 34, X0 + w + dw, Y0 + 34) + mt(X0 + (w + dw) / 2, Y0 + 50, 'f(x + h)', { z: 14 });
    s += dim(X0 - 10, Y0, X0 - 10, Y0 - h) + mt(X0 - 16, Y0 - h / 2 + 5, 'g(x)', { z: 14, a: 'e' }) + dim(X0 + w + dw + 10, Y0, X0 + w + dw + 10, Y0 - h - dh) + mt(X0 + w + dw + 16, Y0 - (h + dh) / 2 + 5, 'g(x + h)', { z: 14, a: 's' });
    return svg(204, s);
  };
  /* f(x) = x² 에서 f(1 + 2h) − f(1) 을 2h 로 나눈 값과 h 로 나눈 값 */
  var C3TWOH = ['tbl', { cn: 'h', cols: ['0.1', '0.01', '0.001'], to: '0', lw: 68, cw: 64, tw: 34, z: 13, rows: [{ n: '분자', v: ['0.44', '0.0404', '0.004004'] }, { n: ['분자 ÷', '2h'], v: ['2.2', '2.02', '2.002'], to: '2', sep: 1 }, { n: ['분자 ÷', 'h'], v: ['4.4', '4.04', '4.004'], to: '4', hl: 1 }] }];
  /* x < 1 에서 y = x² + 2x, x ≥ 1 에서 y = 4x − 1 : 점 (1, 3) 에서 매끄럽게 이어진다 */
  var C3JOIN2 = ['graph', { g: { x: [-3, 3], y: [-1.5, 6.5], uy: 22, nt: 1, xt: [[1, '1']], yt: [[3, '3']], c: [{ k: 'poly', c: [0, 2, 1], d: [-3.1, 1] }, { k: 'poly', c: [-1, 4], d: [1, 1.86] }], d: [[1, 0, 1, 3], [0, 3, 1, 3]], p: [[1, 3, 1, '']] },
    ov: function (PX, PY) { return mt(PX(-2.9), PY(4.2), 'y = x^2 + 2x', { z: 14, a: 's' }) + mt(PX(1.78), PY(4.6), 'y = 4x − 1', { z: 14, a: 's' }); } }];
  /* x < 1 에서 y = x², x ≥ 1 에서 y = 2x + 1 : 양쪽의 기울기는 2 로 같지만 x = 1 에서 끊겨 있다 */
  var C3JUMP = ['graph', { g: { x: [-2, 3], y: [-.4, 5.5], uy: 29, nt: 1, xt: [[1, '1']], yt: [[1, '1'], [3, '3']], c: [{ k: 'poly', c: [0, 0, 1], d: [-2.2, 1] }, { k: 'poly', c: [1, 2], d: [1, 2.2] }], d: [[1, 0, 1, 3], [0, 1, 1, 1], [0, 3, 1, 3]], p: [[1, 1, 0, ''], [1, 3, 1, '']] },
    ov: function (PX, PY) { return mt(PX(-1.9), PY(4.3), 'y = x^2', { z: 14, a: 's' }) + mt(PX(1.95), PY(4.3), 'y = 2x + 1', { z: 14, a: 's' }); } }];
  var C3D4 = ['ptab', { top: ['0.1', '0.01', '0.001'], bot: ['4.1', '4.01', '4.001'], tl: 'h', bl: 'h + 4', lw: 64, cw: 70, hl: -1 }];
  var C3FA = ['ptab', { top: ['0', '1', '2', '3'], bot: ['0', '2', '4', '6'], tl: 'a', bl: 'f′(a)', lw: 60, cw: 54, hl: -1 }];
  /* (x² + 1)² 의 바른 도함수와 잘못 구한 식의 값 */
  var C3BAD2 = ['tbl', { cn: 'x', cols: ['0', '1', '2'], lw: 92, cw: 60, rows: [{ n: '4x^3 + 4x', v: ['0', '8', '40'] }, { n: '2(x^2 + 1)', v: ['2', '4', '10'] }] }];
  /* f(x) = x² 에서 {f(2 − h) − f(2)}/h 의 값 */
  var C3NEG = ['ptab', { top: ['0.1', '0.01', '0.001'], bot: ['−3.9', '−3.99', '−3.999'], tl: 'h', bl: '값', lw: 56, cw: 72, hl: -1 }];

  // ════════ 미분계수와 도함수 (C3) · 더한 그림 ════════
  var D3U = function (x) { return x * x + 2 * x; }, D3C = function (x) { return x * x * x; };
  /* y = x² 위의 두 점 A(a, a²), B(a + 2, (a + 2)²) */
  var D3AVR = C3LET({ F: C3SQ, X: [-3, 6], Y: [-1.6, 17.5], uy: 9, dom: [-3, 4.2], p: 2, q: 4, pl: 'a', ql: 'a + 2', fpl: 'a^2', fql: '(a + 2)^2', dxl: '2', dyl: '4a + 4', names: ['A', 'B'], line: 1, cn: [-2.9, 10.6, 'y = x^2', 's'] });
  /* 미분계수의 뜻: a + Δx 를 a 로 보내면 두 점을 지나는 직선은 초록 직선으로 간다 */
  var D3DEF = (function () {
    var a = 1, b = 2.9, fa = C3F(a), fb = C3F(b), m = (fb - fa) / (b - a), t = .6 * a;
    return G({ x: [-1.3, 4.6], y: [-.5, 3.6], uy: 38, xt: [], yt: [], c: [FN(C3F, { d: [-.4, 3.25] }), PL([fa - m * a, m], { col: 1, thin: 1, d: [.2, 3.35] })], d: [[a, 0, a, fa], [b, 0, b, fb]], p: [] },
      function (PX, PY) {
        return ln(PX(-.7), PY(fa - 1.7 * t), PX(4.5), PY(fa + 3.5 * t), GRN, 2) + ci(PX(a), PY(fa), 4, BLU) + ci(PX(b), PY(fb), 4, BLU) + mt(PX(a), PY(0) + 16, 'a', { z: 14 }) + mt(PX(b), PY(0) + 16, 'a + Δx', { z: 14 }) +
          Ago(PX, PY, C3F, 2.72, 1.75, -13, -11) + Lb(PX, PY, 4.65, 1.6, [['k', '기울기'], ' f′(a)'], GRN, 'e') + Lb(PX, PY, 2.25, 3.3, 'y = f(x)', BLU, 'e');
      });
  })();
  var D3W1 = C3LET({ F: D3U, X: [-2.7, 3.1], Y: [-1.5, 7], uy: 20, dom: [-2.7, 1.85], p: 1, q: 1.62, pl: '1', ql: '1 + h', fpl: '3', fql: 'f(1 + h)', dxl: 'h', dyl: 'h^2 + 4h', dz: 13, line: 1, cn: [-2.65, 2.5, 'y = x^2 + 2x', 's'] });
  /* y = x³ 과 점 (1, 1) 을 지나는 기울기 3 의 직선 */
  var D3CU1 = G({ x: [-2, 2.6], y: [-2.2, 3.6], uy: 30, xt: tk(1), yt: tk(1), c: [PL([0, 0, 0, 1]), PL([-2, 3], { col: 1 })], d: [[1, 0, 1, 1], [0, 1, 1, 1]], p: [[1, 1, 1, '']] },
    function (PX, PY) { return Lb(PX, PY, -1.95, -1.05, 'y = x^3', BLU, 's', -4) + Tb(PX, PY, 1.42, 1.75, '기울기 3'); });
  /* 접선의 방향과 f′(a) 의 부호. v 0: 올라간다, 1: 수평, 2: 내려간다 */
  var D3SGN = function (v) {
    var f = function (x) { return 3.1 - .42 * (x - 2.1) * (x - 2.1); }, a = [.8, 2.1, 3.4][v], m = [1.092, 0, -1.092][v], fa = f(a);
    return G({ x: [-.8, 5.2], y: [-.6, 3.9], uy: 38, xt: [], yt: [], c: [FN(f, { d: [-.3, 4.5] }), PL([fa - m * a, m], { col: 1 })], d: [[a, 0, a, fa]], p: [[a, fa, 1, '']] },
      function (PX, PY) { return mt(PX(a), PY(0) + 16, 'a', { z: 14 }) + Lb(PX, PY, [1.2, 2.35, 1.2][v], 1.25, 'y = f(x)', BLU, 's') + (v === 0 ? Lb(PX, PY, 2.45, 3.55, 'f′(a) > 0', RED, 's') : v === 1 ? Lb(PX, PY, 3.4, 3.1, 'f′(a) = 0', RED, 's', 0, -8) : Lb(PX, PY, 5.35, 2.55, 'f′(a) < 0', RED, 'e')); });
  };
  /* 높이와 기울기: 점 A(2, 1) 에서의 접선이 점 B(3, 3) 을 지난다 */
  var D3HS = ['graph', { g: { x: [-3, 4], y: [-2.5, 4.4], c: [{ k: 'poly', c: [-1, 0, .5] }, { k: 'poly', c: [-3, 2], col: 1, thin: 1 }], p: [[2, 1, 1, 'A', 9, 12], [3, 3, 1, 'B', 9, 12]], t: [[1.05, -1.75, 'l', 's']] } }];
  /* 왼쪽에서 잰 기울기(초록)와 오른쪽에서 잰 기울기(빨강) */
  var D3LRS = (function () {
    var a = 1.9, l = .6, r = 3.1, fa = C3F(a), ml = (fa - C3F(l)) / (a - l), mr = (C3F(r) - fa) / (r - a);
    return G({ x: [-1.3, 4.6], y: [-.5, 3.7], uy: 38, xt: [], yt: [], c: [FN(C3F, { d: [-.5, 3.25] })], d: [[a, 0, a, fa]], p: [] },
      function (PX, PY) {
        var sg = function (m, x0, x1, c) { return ln(PX(x0), PY(fa + m * (x0 - a)), PX(x1), PY(fa + m * (x1 - a)), c, 1.8); };
        return sg(ml, -.1, 2.9, GRN) + sg(mr, 1.25, 3.3, RED) + ci(PX(a), PY(fa), 4, BLU) + ci(PX(l), PY(C3F(l)), 4, GRN) + ci(PX(r), PY(C3F(r)), 4, RED) + mt(PX(a), PY(0) + 16, 'a', { z: 14 }) +
          Tb(PX, PY, .15, 3.3, '오른쪽에서', RED) + Tb(PX, PY, .15, 2.85, '잰 기울기', RED) + Tb(PX, PY, 3.05, 2.2, '왼쪽에서', GRN) + Tb(PX, PY, 3.05, 1.75, '잰 기울기', GRN) + Lb(PX, PY, 2.35, .75, 'y = f(x)', BLU, 's');
      });
  })();
  /* 함수 · 연속인 함수 · 미분가능한 함수의 포함 관계. v 0: 미분가능, 1: 연속만, 2: 불연속 자리를 칠한다 */
  F.c3venn = function (o) {
    var v = o.v || 0, s = rc(8, 6, 284, 118, v === 2 ? K.fRED : 'none', INK, 1.4, 8) + rc(98, 16, 186, 100, v === 1 ? K.fAMB : PAPER, INK, 1.4, 8) + rc(178, 42, 98, 66, v === 0 ? K.fGRN : PAPER, INK, 1.4, 8);
    s += tx(18, 25, '함수', { z: 12.5, a: 's' }) + tx(53, 72, '끊긴 곳이', { z: 12, c: v === 2 ? RED : INK }) + tx(53, 88, '있는 함수', { z: 12, c: v === 2 ? RED : INK }) + tx(108, 34, '연속인 함수', { z: 12.5, a: 's' }) + mt(138, 80, 'y = |x|', { z: 14, c: v === 1 ? RED : INK }) +
      tx(227, 60, '미분가능한 함수', { z: 12 }) + mt(227, 80, 'y = x^2', { z: 14, c: v === 0 ? RED : INK }) + mt(227, 99, 'y = x^3', { z: 14 });
    return svg(130, s);
  };
  var D3VN = function (v) {
    var c = [[PL([0, 0, 1])], [SG([-3, 3, 0, 0, 3, 3])], [SG([-3, .8, 1, .8]), SG([1, 2, 3, 2])]][v];
    return G({ x: [-3, 3], y: [-.5, 2.8], uy: 30, xt: v === 2 ? tk(1) : [], yt: [], c: c, d: v === 2 ? [[1, 0, 1, 2]] : [], p: v === 2 ? [[1, .8, 0, ''], [1, 2, 1, '']] : [[0, 0, 1, '']] },
      function (PX, PY) { return v === 2 ? Tb(PX, PY, -2.6, 1.6, '끊긴 곳이 있다') : Lb(PX, PY, v ? 1.1 : 1.35, v ? .5 : 1.1, v ? 'y = |x|' : 'y = x^2', BLU, 's', v ? 6 : 4); });
  };
  /* 확대해 보기: 왼쪽 y = |x| 의 x = 0, 오른쪽 y = x² 의 x = 1/2. v 0: 1배, 1: 4배, 2: 16배 */
  F.c3zoom = function (o) {
    var k = [1, 4, 16][o.v || 0], s = '', S = 118, Y0 = 26, box = function (X0, name, fun, cx, cy, tan) {
      var pt = '', i, u, w, px, py, r = rc(X0, Y0, S, S, PAPER, GRY, 1.2, 4);
      if (tan) r += ln(X0, Y0 + S, X0 + S, Y0, RED, 1.4, '5 3');
      for (i = 0; i <= 60; i++) { u = cx + (i / 30 - 1) / k; w = (fun(u) - cy) * k; if (w > 1 || w < -1) continue; px = X0 + S / 2 + (u - cx) * k * S / 2; py = Y0 + S / 2 - w * S / 2; pt += (pt ? 'L' : 'M') + r1(px) + ' ' + r1(py); }
      return r + pa(pt, 'none', BLU, 2.4) + ci(X0 + S / 2, Y0 + S / 2, 3.8, INK) + mt(X0 + S / 2, 17, name, { z: 14, c: BLU, b: 1 });
    };
    s += box(16, 'y = |x|', Math.abs, 0, 0, 0) + box(166, 'y = x^2', function (x) { return x * x; }, .5, .25, 1);
    s += mt(75, Y0 + S + 25, 'x = 0', { z: 14, a: 'e' }) + tx(81, Y0 + S + 25, '인 점', { z: 12.5, a: 's' }) + mt(212, Y0 + S + 25, 'x =', { z: 14, a: 'e' }) + K.fr(222, Y0 + S + 21, '1', '2', { z: 13.5 }) + tx(231, Y0 + S + 25, '인 점', { z: 12.5, a: 's' });
    return svg(Y0 + S + 40, s);
  };
  /* −1 < x < 4 에서 정의된 함수: x = 1, 3 에서 끊기고 x = 2 에서 꺾인다 */
  var D3DST = G({ x: [-.5, 4.1], y: [-.5, 4.2], uy: 38, xt: [[1, '1'], [2.6, 't']], yt: [], c: [PL([0, .5, .3], { d: [0, 2.95] }), SG([1, .8, 2.6, 3.328], { thin: 1, col: 1 })], d: [[1, 0, 1, .8], [2.6, 0, 2.6, .8], [1, .8, 2.6, .8], [2.6, .8, 2.6, 3.328]], p: [[1, .8, 1, 'A'], [2.6, 3.328, 1, 'P']] }, function (PX, PY) { return Lb(PX, PY, 1.8, .8, 't − 1', AMB, 'm', 0, 15) + Lb(PX, PY, 2.6, 2.1, 'f(t) − f(1)', AMB, 's', 5, 0); });   /* 곡선은 y = 0.3x² + 0.5x 로 그렸다 */
  var D3MXG = G({ x: [-1, 4.9], y: [-13.5, 2], uy: 11, xt: tk(2), yt: tk(-6), c: [PL([-8, 9, -6, 1], { thin: 1, dash: 1, d: [-.1, 4.42] }), PL([0, -3], { thin: 1, dash: 1, d: [-.5, 4.4] }), PL([0, -3], { d: [-.5, 2] }), PL([-8, 9, -6, 1], { d: [2, 4.42] })], d: [[2, 0, 2, -6], [0, -6, 2, -6]], p: [[2, -6, 1, '']] }, function (PX, PY) { return Lb(PX, PY, 3.75, -2.5, 'y = f(x)', BLU, 'e') + Lb(PX, PY, 3.2, -11.5, 'y = −3x', BLU, 'e'); });   /* f(x) − (−3x) = (x − 2)³ */
  var D3CNT = G({ x: [-1.6, 4.8], y: [-.6, 3.6], uy: 38, xt: tk(-1, 1, 2, 3, 4), yt: tk(1, 2, 3), c: [PL([2, 0, -1], { d: [-1, 1] }), SG([1, 2, 2, 3, 3, 1]), SG([3, 1, 4, 0])], d: [[1, 0, 1, 2], [2, 0, 2, 3], [3, 0, 3, 2], [0, 3, 2, 3], [0, 1, 1, 1]], p: [[-1, 1, 0, ''], [1, 1, 0, ''], [1, 2, 1, ''], [3, 1, 0, ''], [3, 2, 1, ''], [4, 0, 0, '']] },
    function (PX, PY) { return Lb(PX, PY, 2.75, 2.95, 'y = f(x)', BLU, 's'); });
  /* y = |x − 1|(x − 1): x = 1 에서 매끄럽게 이어진다 */
  var D3AG = G({ x: [-1.2, 3.4], y: [-3, 3], uy: 28, xt: tk(1), yt: [], c: [FN(function (x) { return Math.abs(x - 1) * (x - 1); })], p: [[1, 0, 1, '']] },
    function (PX, PY) { return Lb(PX, PY, 1.35, -.95, 'y = |x − 1|(x − 1)', BLU, 's') + Tb(PX, PY, 1, .55, '기울기 0', RED, 'm', -4, 0); });
  var D3XAX = G({ x: [-2.4, 2.4], y: [-3, 3], uy: 28, xt: [], yt: [], c: [FN(function (x) { return x * Math.abs(x); })], p: [[0, 0, 1, '']] },
    function (PX, PY) { return Lb(PX, PY, 1.45, 1.25, 'y = x^2', BLU, 's') + Lb(PX, PY, 1.45, .5, '(x ≥ 0)', BLU, 's') + Lb(PX, PY, -1.5, -.85, 'y = −x^2', BLU, 'e') + Lb(PX, PY, -1.5, -1.6, '(x < 0)', BLU, 'e'); });
  /* 도함수의 첫 카드: x = 1, 2, 3 에서의 접선 */
  var D3HK = ['stack', [G({ x: [-1.4, 4.6], y: [-.8, 10.2], uy: 14, xt: tk(1, 2, 3), yt: [], c: [PL([0, 0, 1], { d: [-1.4, 3.18] }), SG([.5, 0, 1.75, 2.5], { col: 1 }), SG([1.45, 1.8, 2.6, 6.4], { col: 1 }), SG([2.45, 5.7, 3.2, 10.2], { col: 1 })], d: [[1, 0, 1, 1], [2, 0, 2, 4], [3, 0, 3, 9]], p: [[1, 1, 1, ''], [2, 4, 1, ''], [3, 9, 1, '']] },
    function (PX, PY) { return Tb(PX, PY, .12, 2.9, '기울기 2') + Tb(PX, PY, 1.72, 5.1, '기울기 4', RED, 'e') + Tb(PX, PY, 2.75, 9.2, '기울기 6', RED, 'e') + Lb(PX, PY, -1.3, 3.4, 'y = x^2', BLU, 's'); }), C3FA]];
  /* 위: 곡선 y = x² 과 접선, 아래: 같은 x좌표에 접선의 기울기를 높이로 찍은 점. v: x = −1, 0, 1, 2 */
  var D3TW = function (v) {
    var a = [-1, 0, 1, 2][v], m = 2 * a, X = [-2.6, 3.4], al = a < 0 ? '−1' : String(a);
    return ['stack', [G({ x: X, y: [-.7, 4.6], uy: 23, xt: a ? [[a, al]] : [], yt: [], c: [PL([0, 0, 1]), PL([-a * a, m], { col: 1 })], d: a ? [[a, 0, a, a * a]] : [], p: [[a, a * a, 1, '']] },
        function (PX, PY) { return Lb(PX, PY, -2.55, .75, 'y = x^2', BLU, 's') + Tb(PX, PY, 3.4, 1.5, '기울기 ' + (m < 0 ? '−' + (-m) : m), RED, 'e'); }),
      G({ x: X, y: [-2.9, 4.9], uy: 16, xt: a ? [[a, al]] : [], yt: a ? [[m, m < 0 ? '−2' : String(m)]] : [], c: [PL([0, 2], { thin: 1 })], d: a ? [[a, 0, a, m], [0, m, a, m]] : [], p: [[-1, -2, 1, ''], [0, 0, 1, ''], [1, 2, 1, ''], [2, 4, 1, '']] },
        function (PX, PY) { return ci(PX(a), PY(m), 5, RED) + Lb(PX, PY, .95, -2.2, 'y = f′(x)', BLU, 's'); })]];
  };
  var D3DFX = C3LET({ p: .8, q: 2.5, pl: 'x', ql: 'x + h', fpl: 'f(x)', fql: 'f(x + h)', dxl: 'h', dyl: 'f(x + h) − f(x)', dz: 13, line: 1 });
  /* 접선 하나를 그린 곡선: 다항식 c, 접점의 x좌표 a, 접선의 기울기 m */
  var D3T = function (X, Y, uy, c, a, m, xt, yt, ov, cd) {
    var fa = c.reduce(function (s, k, i) { return s + k * Math.pow(a, i); }, 0);
    return G({ x: X, y: Y, uy: uy, xt: xt, yt: yt, c: [PL(c, cd ? { d: cd } : {}), PL([fa - m * a, m], { col: 1 })], d: [[a, 0, a, fa], [0, fa, a, fa]], p: [[a, fa, 1, '']] }, ov);
  };
  var D3W3 = D3T([-1.2, 5], [-2.8, 4.4], 24, [0, -3, 1], 3, 3, tk(3), [], function (PX, PY) { return Lb(PX, PY, .35, 3.1, 'y = x^2 − 3x', BLU, 's') + Tb(PX, PY, 3.95, 1.9, '기울기 3'); });
  /* y = xⁿ 의 x = 1 인 점에서의 접선의 기울기는 n */
  var D3PO = function (v) {
    var n = v + 1, c = [0, 0, 0, 0, 0]; c[n] = 1; c = c.slice(0, n + 1);
    return G({ x: [-1.9, 2.7], y: [-1.5, 3.6], uy: 28, xt: tk(1), yt: tk(1), c: [PL(c)].concat(v ? [PL([1 - n, n], { col: 1 })] : []), d: [[1, 0, 1, 1], [0, 1, 1, 1]], p: [[1, 1, 1, '']] },
      function (PX, PY) { return Tb(PX, PY, v ? 1.55 : 1.7, v ? 1.35 : 1.05, '기울기 ' + n) + Lb(PX, PY, -1.85, v === 1 ? 1.1 : v === 3 ? 1.1 : -.55, 'y = x' + (n > 1 ? '^' + n : ''), BLU, 's', v === 2 ? -2 : v === 0 ? -2 : -4, v === 1 ? 22 : v === 3 ? 22 : 0); });
  };
  var D3POW = function (v) { return ['stack', [D3PO(v), C3POW(v)]]; };
  var D3PN = C3LET({ F: D3C, X: [-.95, 2.55], Y: [-.5, 3.3], uy: 44, dom: [-.75, 1.47], p: .9, q: 1.36, pl: 'x', ql: 'x + h', fpl: 'x^3', fql: '(x + h)^3', dxl: 'h', dyl: '(x + h)^3 − x^3', dz: 13, line: 1, cn: [1.62, 3, 'y = x^3', 's'] });
  /* 더한 함수의 기울기: x², 3x, x² + 3x 의 x = 1 인 점에서의 접선 */
  var D3SU = function (v) {
    var c = [[0, 0, 1], [0, 3], [0, 3, 1]][v], m = [2, 3, 5][v], fa = [1, 3, 4][v];
    return ['stack', [G({ x: [-3.4, 3], y: [-2.6, 7.2], uy: 15, xt: tk(1), yt: [[fa, String(fa)]], c: [PL(c)].concat(v === 1 ? [] : [PL([fa - m, m], { col: 1 })]), d: [[1, 0, 1, fa], [0, fa, 1, fa]], p: [[1, fa, 1, '']] },
      function (PX, PY) { return Tb(PX, PY, 1.45, [1, 2.9, 4.1][v], '기울기 ' + m, RED, 's', [4, 0, 0][v]) + Lb(PX, PY, -3.35, [1.6, 1.2, 3.4][v], ['y = x^2', 'y = 3x', 'y = x^2 + 3x'][v], BLU, 's'); }), C3SUM]];
  };
  /* 실수배 · 합 · 차의 미분법: x = 1 에서의 기울기 */
  var D3LIN = function (v) {
    var T = { thin: 1 }, R = { col: 1 };
    if (v === 0) return G({ x: [-2.6, 3.2], y: [-1, 5.4], uy: 28, xt: tk(1), yt: [], c: [PL([0, 0, 1], { thin: 1, d: [-2.1, 2.1] }), PL([0, 0, 3], { d: [-1.22, 1.22] }), PL([-3, 6], R)], d: [[1, 0, 1, 3]], p: [[1, 3, 1, '']] },
      function (PX, PY) { return Lb(PX, PY, -1.72, 4.75, 'y = x^2', INK, 'e') + Lb(PX, PY, -1.55, 4.75, 'y = 3x^2', BLU, 's') + Tb(PX, PY, 1.5, 4.95, '기울기 6'); });
    if (v === 1) return G({ x: [-2.7, 3.2], y: [-1.2, 5], uy: 28, xt: tk(1), yt: [], c: [PL([0, 0, 1], { thin: 1, d: [-2.14, 2.14] }), PL([0, 1], { thin: 1, d: [-.9, 3.1] }), PL([0, 1, 1], { d: [-2.68, 1.7] }), PL([-1, 3], R)], d: [[1, 0, 1, 2]], p: [[1, 2, 1, '']] },
      function (PX, PY) { return Lb(PX, PY, -1.72, 3.6, 'y = x^2', INK, 's') + Lb(PX, PY, -2.65, -.9, 'y = x^2 + x', BLU, 's') + Tb(PX, PY, 2.3, 4.3, '기울기 3') + Lb(PX, PY, 2.45, 1.45, 'y = x', INK, 's'); });
    return G({ x: [-2.2, 4.3], y: [-1.4, 5], uy: 28, xt: tk(1), yt: [], c: [PL([0, 0, 1], { thin: 1, d: [-2.14, 2.14] }), PL([0, 1], { thin: 1, d: [-1.1, 3.6] }), PL([0, -1, 1], { d: [-1.7, 2.7] }), SG([-.3, -1.3, 2.3, 1.3], R)], d: [], p: [[1, 0, 1, '']] },
      function (PX, PY) { return Lb(PX, PY, 1.85, 4.2, 'y = x^2', INK, 'e') + Lb(PX, PY, 2.88, 4.4, 'y = x^2 − x', BLU, 's') + Lb(PX, PY, 3.3, 2.45, 'y = x', INK, 's') + Tb(PX, PY, 2.45, 1, '기울기 1'); });
  };
  var D3R3 = D3T([-2.4, 3.2], [-2.3, 4.6], 25, [1, -3, 0, 1], 2, 9, tk(2), tk(3), function (PX, PY) { return Lb(PX, PY, -.05, 3.6, 'y = x^3 − 3x + 1', BLU, 'e', -8) + Tb(PX, PY, 2.05, 1.6, '기울기 9', RED, 's', 6); });
  var D3R4 = D3T([-2, 4.2], [-.8, 5], 30, [1, -1, 1], 2, 3, tk(2), tk(3), function (PX, PY) { return Lb(PX, PY, -1.95, 1.9, 'y = x^2 − x + 1', BLU, 's', -14, 32) + Tb(PX, PY, 2.25, 1.9, '기울기 3', RED, 's', 8); });
  /* y = x³ + 2x²: x = 1, −1 인 점에서의 접선 */
  var D3U1 = G({ x: [-2.7, 2.3], y: [-1.2, 4.6], uy: 30, xt: tk(-1, 1), yt: tk(3), c: [PL([0, 0, 2, 1]), PL([-4, 7], { col: 1 }), PL([0, -1], { col: 1, d: [-2.4, .9] })], d: [[-1, 0, -1, 1], [1, 0, 1, 3], [0, 3, 1, 3]], p: [[1, 3, 1, ''], [-1, 1, 1, '']] },
    function (PX, PY) { return Tb(PX, PY, 1.2, 2.2, '기울기 7') + Tb(PX, PY, -1.55, 2.05, '기울기 −1', RED, 'm', 8, -6) + Lb(PX, PY, 0, 3.95, 'y = x^3 + 2x^2', BLU, 'e', -9, 0); });
  /* 이차함수의 평균변화율과 같은 기울기의 접선은 구간의 한가운데. v: [−1, 2], [0, 2], [−2, 0] */
  var D3MID = function (v) {
    var i = [[-1, 2], [0, 2], [-2, 0]][v], a = i[0], b = i[1], m = a + b, c = m / 2, lb = function (n) { return n < 0 ? '−' + (-n) : String(n); };
    return G({ x: [-3, 3.2], y: [-1.3, 4.5], uy: 30, xt: [[a, lb(a)], [b, lb(b)], [c, v ? lb(c) : '1/2']].filter(function (t) { return t[0]; }), yt: [], c: [PL([0, 0, 1]), PL([a * a - m * a, m], { col: 1, thin: 1 }), PL([-c * c, m], { col: 1 })], d: [[a, 0, a, a * a], [b, 0, b, b * b], [c, 0, c, c * c]], p: [[a, a * a, 1, 'A', v === 0 ? -9 : v === 1 ? -10 : -11, v === 1 ? -6 : 2], [b, b * b, 1, 'B', v === 2 ? 10 : 11, v === 2 ? -6 : 3], [c, c * c, 1, '']] },
      function (PX, PY) { return Lb(PX, PY, v === 2 ? 1.5 : -2.95, v === 2 ? 1.6 : 2.6, 'y = x^2', BLU, 's', v === 2 ? 4 : 2); });
  };
  /* x < 1 에서 y = x³ + 3x, x ≥ 1 에서 y = 3x² + 1: 점 (1, 4) 에서 매끄럽게 이어진다 */
  var D3J3 = G({ x: [-1.8, 2.8], y: [-3.1, 8], uy: 15, xt: tk(1), yt: tk(4), c: [PL([0, 3, 0, 1], { d: [-.82, 1] }), PL([1, 0, 3], { d: [1, 1.52], col: 1 })], d: [[1, 0, 1, 4], [0, 4, 1, 4]], p: [[1, 4, 1, '']] },
    function (PX, PY) { return Lb(PX, PY, -1.75, 1.6, 'y = x^3 + 3x', BLU, 's') + Lb(PX, PY, 1.42, 6, 'y = 3x^2 + 1', RED, 's', 4); });
  var D3ID = G({ x: [-2, 4.8], y: [-.7, 5], uy: 30, xt: tk(1), yt: tk(1), c: [PL([2, -2, 1])], d: [[1, 0, 1, 1], [0, 1, 1, 1]], p: [[1, 1, 1, '']] }, function (PX, PY) { return Lb(PX, PY, 2.25, 1.45, 'y = x^2 − 2x + 2', BLU, 's'); });
  /* y = x⁵ 의 x = 1 인 점에서의 접선은 기울기 5 (빨강). 기울기 6 인 직선(회색 점선)은 접선이 아니다 */
  var D3X5 = ['stack', [G({ x: [-1.6, 2.3], y: [-1.7, 3.3], uy: 30, xt: tk(1), yt: tk(1), c: [PL([0, 0, 0, 0, 0, 1]), PL([-4, 5], { col: 1 })], d: [[1, 0, 1, 1], [0, 1, 1, 1]], p: [[1, 1, 1, '']] },
    function (PX, PY) { return Lb(PX, PY, -1.5, -.85, 'y = x^5', BLU, 's', -4) + Tb(PX, PY, 1.3, 1.75, '기울기 5'); }), C3MIS]];
  /* 곱의 미분법의 모양: 가로만 변한 만큼 + 세로만 변한 만큼 */
  F.c3rule = function () {
    var s = '', one = function (X0, k) {
      var w = 74, h = 54, Y0 = 92, r = rc(X0, Y0 - h, w, h, K.fBLU, BLU, 1.5);
      r += k ? rc(X0, Y0 - h - 18, w, 18, K.fGRN, GRN, 1.5) : rc(X0 + w, Y0 - h, 18, h, K.fAMB, AMB, 1.5);
      r += mt(X0 + w / 2, Y0 + 16, 'f(x)', { z: 13.5 }) + mt(X0 - 5, Y0 - h / 2 + 5, 'g(x)', { z: 13.5, a: 'e' });
      return r + tx(X0 + w / 2, 14, k ? '세로만 변할 때' : '가로만 변할 때', { z: 12.5, c: k ? GRN : AMB }) + mt(X0 + w / 2, Y0 + 40, k ? 'f(x)g′(x)' : 'f′(x)g(x)', { z: 15, b: 1, c: k ? GRN : AMB });
    };
    s += one(42, 0) + one(196, 1) + mt(150, 132, '+', { z: 17, b: 1 });
    return svg(142, s);
  };
  /* y = x³ − 3x − 2: x = −1, 1 인 점에서의 접선은 x축에 평행하다 */
  var D3P1 = G({ x: [-2.7, 3], y: [-4.7, 2.5], uy: 24, xt: [[-1, '−1'], [1, '1', 1]], yt: [[-4, '−4']], c: [PL([-2, -3, 0, 1]), SG([-1.9, 0, -.1, 0], { col: 1 }), SG([.1, -4, 1.9, -4], { col: 1 })], d: [[1, 0, 1, -4], [0, -4, 1, -4]], p: [[-1, 0, 1, ''], [1, -4, 1, '']] },
    function (PX, PY) { return Lb(PX, PY, -2.65, 1.35, ['y = x^3 − 3x − 2'], BLU, 's', 4) + Tb(PX, PY, -1, .4, '기울기 0', RED, 'm', 4, -2) + Tb(PX, PY, 1.95, -3.95, '기울기 0', RED, 's', 14, 4); });
  /* y = (x² + 1)(2x − 3): x = 1 인 점에서의 접선 */
  var D3P2 = D3T([-1.6, 3], [-5.4, 4.6], 17, [-3, 2, -3, 2], 1, 2, tk(1), [[-2, '−2']], function (PX, PY) { return Lb(PX, PY, .3, -4.5, 'y = (x^2 + 1)(2x − 3)', BLU, 's') + Tb(PX, PY, 2.1, -.95, '기울기 2', RED, 's', 4, 0); }, [-.55, 1.98]);
  /* y = x³ 과 y = (2x − 1)³: 둘 다 점 (1, 1) 을 지난다. 접선의 기울기는 3 과 6 */
  var D3PW = G({ x: [-.9, 2.7], y: [-1.5, 3.7], uy: 32, xt: tk(1), yt: tk(1), c: [PL([0, 0, 0, 1], { d: [-.9, 1.53] }), FN(function (x) { return Math.pow(2 * x - 1, 3); }, { d: [-.07, 1.27], col: 1 })], d: [[1, 0, 1, 1], [0, 1, 1, 1]], p: [[1, 1, 1, '']] },
    function (PX, PY) { return Lb(PX, PY, 1.42, 2.3, 'y = x^3', BLU, 's', 4) + Tb(PX, PY, 1.42, 1.75, '기울기 3', BLU, 's', 4) + Lb(PX, PY, 1.18, 3.35, 'y = (2x − 1)^3', RED, 'e', -4) + Tb(PX, PY, 1.18, 2.8, '기울기 6', RED, 'e', -12); });
  /* y = (x − 2)(x + 1)(x − 1): x = 2 인 점에서의 접선 */
  var D3P3 = G({ x: [-1.9, 3.5], y: [-2.6, 3.4], uy: 28, xt: tk(-1, 1, 2), yt: [], c: [PL([2, -1, -2, 1]), PL([-6, 3], { col: 1 })], p: [[-1, 0, 1, ''], [1, 0, 1, ''], [2, 0, 1, '']] },
    function (PX, PY) { return Lb(PX, PY, .35, 2.75, 'y = f(x)', BLU, 's', 6) + Tb(PX, PY, 2.5, 1, '기울기 3', RED, 's', 4); });
  /* y = (x² + 1)²: x = 1 인 점에서의 접선은 기울기 8. 기울기 4 인 직선(점선)은 접선이 아니다 */
  var D3BAD = ['stack', [G({ x: [-2, 2.8], y: [-.9, 7.3], uy: 19, xt: tk(1), yt: tk(4), c: [PL([1, 0, 2, 0, 1]), PL([-4, 8], { col: 1 })], d: [[1, 0, 1, 4], [0, 4, 1, 4]], p: [[1, 4, 1, '']] },
    function (PX, PY) { return Lb(PX, PY, -1.95, 2.1, 'y = (x^2 + 1)^2', BLU, 's', -4, 20) + Tb(PX, PY, 1.2, 4.2, '접선의 기울기 8', RED, 's', 4); }), C3BAD2]];
  /* f(x) = x² 에서 x 의 값이 1 에서 1 + 2h 까지 변할 때 */
  var D3TH = ['stack', [C3LET({ F: C3SQ, X: [-1.6, 3.4], Y: [-.5, 3.9], uy: 34, dom: [-1.5, 1.97], p: 1, q: 1.8, pl: '1', ql: '1 + 2h', fpl: '1', fql: '(1 + 2h)^2', dxl: '2h', dyl: '4h + 4h^2', dz: 13, line: 1, cn: [2.15, .45, 'y = x^2', 's'] }), C3TWOH]];
  var D3PH = C3LET({ p: .8, q: 2.5, pl: 'a', ql: 'a + ph', fpl: 'f(a)', fql: 'f(a + ph)', dxl: 'ph', dyl: 'f(a + ph) − f(a)', dz: 13, line: 1 });
  /* y = x² + x 위의 세 점: x좌표 1 − h, 1, 1 + 3h */
  var D3WD = (function () {
    var f = function (x) { return x * x + x; }, h = .4, P = [1 - h, 1, 1 + 3 * h];
    return G({ x: [-1.6, 2.8], y: [-1, 7.7], uy: 19, xt: [], yt: tk(2), c: [FN(f, { d: [-1.6, 2.28] })], d: P.map(function (p) { return [p, 0, p, f(p)]; }).concat([[0, 2, 1, 2]]), p: P.map(function (p) { return [p, f(p), 1, '']; }) },
      function (PX, PY) {
        return ln(PX(1), PY(2), PX(2.2), PY(2), RED, 1.8) + ln(PX(2.2), PY(2), PX(2.2), PY(7.04), RED, 1.8) + mt(PX(.6), PY(0) + 16, '1 − h', { z: 13 }) + mt(PX(1) + 3, PY(0) + 16, '1', { z: 13 }) + mt(PX(2.2), PY(0) + 16, '1 + 3h', { z: 13 }) +
          Lb(PX, PY, 1.6, 2, '3h', RED, 'm', 0, 15) + Lb(PX, PY, -1.55, 3.4, 'y = x^2 + x', BLU, 's');
      });
  })();
  /* x좌표가 a − h, a + h 인 두 점을 지나는 직선과 x = a 인 점에서의 접선 */
  var D3SH = (function () {
    var a = 1.8, h = 1.15, m = .6 * a, fa = C3F(a), f1 = C3F(a - h), f2 = C3F(a + h);
    return G({ x: [-1, 4.7], y: [-.5, 3.7], uy: 38, xt: [], yt: [], c: [FN(C3F, { d: [-.5, 3.2] }), PL([f1 - m * (a - h), m], { col: 1, thin: 1, d: [.1, 3.3] })], d: [[a - h, 0, a - h, f1], [a, 0, a, fa], [a + h, 0, a + h, f2]], p: [[a - h, f1, 1, ''], [a + h, f2, 1, '']] },
      function (PX, PY) { return ln(PX(.75), PY(fa + m * (.75 - a)), PX(3.7), PY(fa + m * (3.7 - a)), GRN, 2) + ci(PX(a), PY(fa), 4, GRN) + mt(PX(a - h), PY(0) + 16, 'a − h', { z: 13.5 }) + mt(PX(a), PY(0) + 16, 'a', { z: 13.5 }) + mt(PX(a + h), PY(0) + 16, 'a + h', { z: 13.5 }) + Lb(PX, PY, 4.75, 2.35, [['k', '기울기'], ' f′(a)'], GRN, 'e') + Lb(PX, PY, 1.95, 3.05, 'y = f(x)', BLU, 'e'); });
  })();
  var D3X4 = D3T([-4.2, 4.2], [-3, 12.4], 11, [0, 3, 1], 2, 7, tk(2), tk(10), function (PX, PY) { return Lb(PX, PY, -4.15, 7.2, 'y = x^2 + 3x', BLU, 's') + Tb(PX, PY, 2.15, 7, '기울기 7', RED, 's', 4); });
  /* 점 (2, 3) 을 지나고 그 점에서의 접선의 기울기가 4 인 곡선 */
  var D3LP = G({ x: [-1.2, 4.4], y: [-1.4, 5.8], uy: 24, xt: tk(2), yt: tk(3), c: [FN(function (x) { return 3 + 4 * (x - 2) + .9 * (x - 2) * (x - 2); }), PL([-5, 4], { col: 1 })], d: [[2, 0, 2, 3], [0, 3, 2, 3]], p: [[2, 3, 1, '']] },
    function (PX, PY) { return Lb(PX, PY, 2.45, 5.35, 'y = f(x)', BLU, 'e', -12) + Tb(PX, PY, 2.35, 3.3, '기울기 4', RED, 's', 4); });
  var D3FN = D3T([-2.2, 2.8], [-2.8, 4.2], 25, [0, 1, 0, 1], 1, 4, tk(1), tk(2), function (PX, PY) { return Lb(PX, PY, -2.1, -1.5, 'y = x^3 + x', BLU, 's', -4) + Tb(PX, PY, 1.25, 1.9, '기울기 4', RED, 's', 4); });
  /* f(x) = x² 에서 x 의 값이 2 에서 2 − h 로 변할 때: 왼쪽으로 h 만큼 */
  var D3NG = ['stack', [G({ x: [-1.8, 3.8], y: [-.8, 5.1], uy: 24, xt: tk(2), yt: tk(4), c: [PL([0, 0, 1], { d: [-1.8, 2.22] })], d: [[2, 0, 2, 4], [1.2, 0, 1.2, 1.44], [0, 4, 2, 4]], p: [[2, 4, 1, ''], [1.2, 1.44, 1, '']] },
    function (PX, PY) { return mt(PX(1.2) - 3, PY(0) + 16, '2 − h', { z: 13 }) + ar(PX(2), PY(4) - 11, PX(1.2), PY(4) - 11, RED, 2.2) + Lb(PX, PY, 1.6, 4, '−h', RED, 'm', 0, -17) + Lb(PX, PY, 2.2, 1.5, 'y = x^2', BLU, 's', 4); }), C3NEG]];
  /* y = (x − 1)²(x + 2): x = 1 에서는 x축에 접하고 x = −2 에서는 지나간다. v 0: x = 1, 1: x = −2 */
  var D3TC = function (v) {
    return G({ x: [-2.8, 2.6], y: [-1.4, 4.7], uy: 28, xt: tk(-2, 1), yt: [], c: [PL([2, -3, 0, 1]), v ? PL([18, 9], { col: 1 }) : SG([-.1, 0, 2.1, 0], { col: 1 })], p: [[1, 0, 1, ''], [-2, 0, 1, '']] },
      function (PX, PY) { return (v ? Tb(PX, PY, -1.75, .85, '기울기 9', RED, 's', 12) : Tb(PX, PY, 1.55, .35, '기울기 0')) + Lb(PX, PY, .15, -1.1, 'y = (x − 1)^2(x + 2)', BLU, 's'); });
  };
  /* x축에 접하는 곡선의 일반의 그림 */
  var D3TA = G({ x: [-1, 4.6], y: [-1, 3.3], uy: 36, xt: [], yt: [], c: [FN(function (x) { return .55 * (x - 2.2) * (x - 2.2) * (1 + .12 * (x - 2.2)); }, { d: [-.3, 4.4] }), SG([1.1, 0, 3.3, 0], { col: 1 })], p: [[2.2, 0, 1, '']] },
    function (PX, PY) { return mt(PX(2.2), PY(0) + 18, 'a', { z: 15 }) + Lb(PX, PY, 3.4, 2.9, 'y = f(x)', BLU, 'e', 4) + Lb(PX, PY, 4.65, -.75, 'f(a) = 0, f′(a) = 0', RED, 'e', 0, 4); });
  var D3TQ = G({ x: [-1.9, 3.7], y: [-1.5, 4.7], uy: 28, xt: tk(-1, 2), yt: tk(4), c: [PL([4, 0, -3, 1]), SG([1.1, 0, 2.9, 0], { col: 1 })], p: [[2, 0, 1, ''], [-1, 0, 1, '']] },
    function (PX, PY) { return Lb(PX, PY, .35, -1.2, 'y = x^3 − 3x^2 + 4', BLU, 's') + Tb(PX, PY, 2.55, .35, '기울기 0'); });
  /* y = x¹⁰ − 4x + 5 와 x = 1 인 점에서의 접선 y = 6x − 4 */
  var D3RM = G({ x: [-1.6, 2.4], y: [-1.6, 8.4], uy: 17, xt: tk(1), yt: tk(2), c: [FN(function (x) { return Math.pow(x, 10) - 4 * x + 5; }, { d: [-.8, 1.25] }), PL([-4, 6], { col: 1 })], d: [[1, 0, 1, 2], [0, 2, 1, 2]], p: [[1, 2, 1, '']] },
    function (PX, PY) { return Lb(PX, PY, .12, 6.1, 'y = f(x)', BLU, 's') + Lb(PX, PY, 1.42, 3.7, 'y = 6x − 4', RED, 's', 4); });
  var D3TN = G({ x: [-1.4, 5], y: [-.8, 5], uy: 29, xt: tk(1), yt: tk(2), c: [PL([3, -2, 1]), SG([-.4, 2, 2.4, 2], { col: 1 })], d: [[1, 0, 1, 2]], p: [[1, 2, 1, '']] },
    function (PX, PY) { return Lb(PX, PY, 2.7, 3.2, 'y = x^2 − 2x + 3', BLU, 's') + Tb(PX, PY, 1.6, 1.45, '기울기 0', RED, 's'); });
  /* 두 조각이 이어지는 자리의 일반의 그림: 값도 같고 기울기도 같다 */
  var D3GL = G({ x: [-1, 4.6], y: [-.6, 3.6], uy: 38, xt: [], yt: [], c: [FN(function (x) { return .35 * x * x + .5; }, { d: [-.6, 2] }), PL([-.9, 1.4], { d: [2, 3.15], col: 1 })], d: [[2, 0, 2, 1.9]], p: [[2, 1.9, 1, '']] },
    function (PX, PY) { return mt(PX(2), PY(0) + 16, 'a', { z: 14 }) + Tb(PX, PY, 2.3, 1.2, '값도 같고') + Tb(PX, PY, 2.3, .75, '기울기도 같다'); });

  // ════════ 미분계수와 도함수 (C3) · 글 ════════
  var X4 = 'x<sup>4</sup>', H2 = 'h<sup>2</sup>', H3 = 'h<sup>3</sup>', MT = '<span class="tx"> m</span>';
  var ZW = '\u200b';   // 너비 없는 틈: 긴 단추 이름이 좁은 화면에서 갈라질 자리
  var sq = function (s) { return s + '<sup>2</sup>'; };
  var DY = fr('Δy', 'Δx'), AVGAB = fr('f(b) − f(a)', 'b − a');
  /* {f(a + h) − f(a)} / h 와 {f(x) − f(a)} / (x − a) */
  var DQ = function (a, h) { h = h || 'h'; return fr('f(' + a + ' + ' + h + ') − f(' + a + ')', h); };
  var DX = function (a) { return fr('f(x) − f(' + a + ')', 'x − ' + a); };
  var C3T = [
    // ───────── 1. 평균변화율 ─────────
    { id: 'avg', n: '평균변화율', s: '구간에서 평균으로 변한 빠르기', ty: ['avg'], chk: ['C3.avg', 'C3.avg'],
      gist: { f: C3AVG(1), box: [DY + ' = ' + AVGAB],
        t: [UP('x 의 값이 a 에서 b 까지 변할 때 y 의 값이 변한 양을 x 의 값이 변한 양으로 나눈 값이 <b>평균변화율</b>이다. 곡선 위의 두 점 A(a, f(a)), B(b, f(b)) 를 지나는 직선의 <em>기울기</em>와 같다.'),
          '분자와 분모는 둘 다 “나중 값 − 처음 값”으로 맞춘다. 예를 들어 f(x) = ' + X2 + ' 에서 x 의 값이 1 에서 3 까지 변할 때의 평균변화율은', [fr('f(3) − f(1)', '3 − 1') + ' = ' + fr('9 − 1', '2') + ' = 4']] },
      cards: [
        { k: 'hook', h: '같은 1초, 다른 거리', f: ['c3roll'],
          t: ['비탈에 공을 가만히 놓으면 굴러 내려가면서 점점 빨라진다. 이 공이 x초 동안 굴러간 거리를 ' + X2 + MT + ' 라고 하자.',
            '처음 1초 동안은 1' + MT + ', 그다음 1초 동안은 3' + MT + ', 또 그다음 1초 동안은 5' + MT + ' 를 간다. 같은 1초인데 간 거리가 다르다.',
            '빠르기가 계속 바뀌니 “이 공의 빠르기”를 한 수로 말할 수 없다. 그래서 먼저 <em>구간을 정하고</em>, 그 구간에서 평균으로 얼마나 빨랐는지를 잰다. 0초에서 2초까지는 4' + MT + ' 를 2초에 갔으니 평균 빠르기는 1초에 2' + MT + ' 꼴이다.'] },
        { k: 'see', h: '그래프에서는 두 점을 잇는 직선의 기울기',
          t0: ['공이 x초 동안 굴러간 거리를 y' + MT + ' 라 하면 y = ' + X2 + ' 이다. 구간을 바꿔 가며 평균 빠르기를 그래프에서 찾아본다.'],
          f: C3SEC, ctl: { k: 'tabs', o: ['0초에서 2초', '0초에서 1초', '1초에서 2초'], v: 0 },
          cap: function (v) {
            return UP(['0초에서 2초까지 시간은 2초, 거리는 4' + MT + ' 늘었다. 평균 빠르기는 ' + fr('4', '2') + ' = 2 다. 두 점 A(0, 0), B(2, 4) 를 잇는 직선의 기울기와 같다.',
              '0초에서 1초까지 시간은 1초, 거리는 1' + MT + ' 늘었다. 평균 빠르기는 ' + fr('1', '1') + ' = 1 이다. 두 점 A(0, 0), B(1, 1) 을 잇는 직선의 기울기와 같다.',
              '1초에서 2초까지 시간은 1초, 거리는 4 − 1 = 3' + MT + ' 늘었다. 평균 빠르기는 ' + fr('3', '1') + ' = 3 이다. 두 점 A(1, 1), B(2, 4) 를 잇는 직선의 기울기와 같다.'][v]);
          },
          t: ['평균 빠르기는 “거리가 변한 양 ÷ 시간이 변한 양”이다. 그래프에서는 세로로 오른 ' + NB('만큼(빨강)을') + ' 가로로 간 ' + NB('만큼(파랑)으로') + ' 나눈 값, 곧 두 점을 잇는 직선의 <em>기울기</em>다.',
            '같은 공인데도 구간을 어디로 잡느냐에 따라 평균 빠르기가 2, 1, 3 으로 달라진다.'] },
        { k: 'word', h: '변한 양을 가리키는 말', f: C3AVG(0),
          rows: [['x 의 값이 변한 양 b − a', '<b>x 의 증분</b> Δx'], ['y 의 값이 변한 양 f(b) − f(a)', '<b>y 의 증분</b> Δy'], ['y 의 값이 변한 양을 x 의 값이 변한 양으로 나눈 값', '<b>평균변화율</b> ' + DY]],
          t: ['Δ 는 차이를 뜻하는 영어 낱말 <span class="tx">Difference</span> 의 첫 글자에 해당하는 그리스 문자이고 <b>델타</b>라고 읽는다. Δx 는 Δ 와 x 를 곱한 것이 아니라 “x 의 값이 변한 양”을 나타내는 한 덩어리의 기호다.',
            '공이 x초 동안 굴러간 거리 y = ' + X2 + ' 에서 x 의 값이 0 에서 2 까지 변하면 Δx = 2 − 0 = 2, Δy = 4 − 0 = 4 이므로 평균변화율은 ' + fr('4', '2') + ' = 2 다. 구간의 평균 빠르기가 곧 거리의 평균변화율이다.'] },
        { k: 'rule', h: '평균변화율은 두 점을 지나는 직선의 기울기', f: C3AVG(1),
          box: [DY + ' = ' + AVGAB, 'b = a + Δx 이므로  ' + DY + ' = ' + fr('f(a + Δx) − f(a)', 'Δx')],
          ex: ['f(x) = ' + X2 + ' 에서 x 의 값이 1 에서 3 까지 변할 때의 평균변화율은', fr('f(3) − f(1)', '3 − 1') + ' = ' + fr('9 − 1', '2') + ' = 4'],
          t: [UP('함수 y = f(x) 에서 x 의 값이 a 에서 b 까지 변할 때의 <b>평균변화율</b>은 곡선 y = f(x) 위의 두 점 A(a, f(a)), B(b, f(b)) 를 지나는 직선 AB 의 기울기와 같다.'),
            'Δx 대신 h 를 쓰기도 한다. 그러면 x 의 값이 a 에서 a + h 까지 변할 때의 평균변화율은 ' + DQ('a') + ' 이다.'] },
        { k: 'walk', h: '평균변화율 구하기', q: '함수 f(x) = ' + X2 + ' − 2x 에서 x 의 값이 −1 에서 2 까지 변할 때의 평균변화율을 구하시오.',
          steps: [[NB('f(−1) = ' + sq('(−1)') + ' − 2 × (−1) =') + ' ' + NB('1 + 2 = 3'), '구간의 양 끝에서 함숫값을 구한다.'],
            ['f(2) = ' + sq('2') + ' − 2 × 2 = 4 − 4 = 0', ''],
            ['Δx = 2 − (−1) = 3', 'x 의 값이 변한 양이다. 나중 값에서 처음 값을 뺀다.'],
            ['Δy = f(2) − f(−1) = 0 − 3 = −3', 'y 의 값이 변한 양도 같은 순서로 뺀다.'],
            [DY + ' = ' + fr('−3', '3') + ' = −1', UP('평균변화율이 음수다. x 의 값이 3 만큼 늘 때 y 의 값은 3 만큼 줄었다는 뜻이다. 두 점 A(−1, 3), B(2, 0) 을 지나는 직선은 오른쪽 아래로 내려간다.'), C3DOWN(0)]], a: '−1' },
        { k: 'walk', h: '구간의 끝이 문자일 때', q: '함수 f(x) = ' + X2 + ' 에서 x 의 값이 2 에서 2 + h 까지 변할 때의 평균변화율을 구하시오. ' + NB('(단, h ≠ 0)'),
          steps: [['Δx = (2 + h) − 2 = h', 'x 의 값이 변한 양이다.'],
            [NB('Δy = f(2 + h) − f(2) =') + ' ' + NB(sq('(2 + h)') + ' − ' + sq('2')), 'y 의 값이 변한 양이다.'],
            [NB(sq('(2 + h)') + ' − 4 =') + ' ' + NB('4 + 4h + ' + H2 + ' − 4 =') + ' ' + NB('4h + ' + H2), sq('(2 + h)') + ' 을 전개하면 4 + 4h + ' + H2 + ' 이다.'],
            [DY + ' = ' + fr('4h + ' + H2, 'h') + ' = 4 + h', 'h ≠ 0 이므로 분자와 분모를 h 로 나눈다. 그림에서 가로로 h, 세로로 4h + ' + H2 + ' 만큼 변했다.', C3H2]], a: '4 + h',
          ask: ['이 결과를 써서, x 의 값이 2 에서 3 까지 변할 때의 평균변화율을 구하면?', 'h = 1 일 때이므로 4 + 1 = 5 다. 직접 구해도 ' + fr('9 − 4', '3 − 2') + ' = 5 로 같다.'] },
        { k: 'walk', h: '평균변화율로 구간 찾기', q: '함수 f(x) = ' + X2 + ' 에서 x 의 값이 a 에서 a + 2 까지 변할 때의 평균변화율이 6 일 때, 상수 a 의 값을 구하시오.',
          steps: [['Δx = (a + 2) − a = 2', 'x 의 값이 변한 양이다.'],
            [NB('Δy = f(a + 2) − f(a) =') + ' ' + NB(sq('(a + 2)') + ' − ' + sq('a') + ' =') + ' ' + NB('4a + 4'), sq('(a + 2)') + ' = ' + sq('a') + ' + 4a + 4 이다.'],
            [DY + ' = ' + fr('4a + 4', '2') + ' = 2a + 2', UP('평균변화율을 a 로 나타냈다. 그림에서 두 점 A, B 를 지나는 직선의 기울기다.'), D3AVR],
            ['2a + 2 = 6 이므로 a = 2', '확인해 보면 x 의 값이 2 에서 4 까지 변할 때 ' + NB(fr('16 − 4', '4 − 2') + ' = 6 이다.')]], a: '2' },
        { k: 'trap', h: '빼는 순서가 뒤섞이는 실수', q: '함수 f(x) = ' + X2 + ' 에서 x 의 값이 −1 에서 2 까지 변할 때의 평균변화율은?', f: C3UP,
          bad: 'f(2) = 4, f(−1) = 1 이다. 분자는 4 − 1 = 3, 분모는 −1 − 2 = −3 이니 평균변화율은 ' + fr('3', '−3') + ' = −1 이다.',
          good: '분모도 분자와 같은 순서로 뺀다. 분자가 f(2) − f(−1) 이면 분모는 2 − (−1) 이다. 평균변화율은 ' + fr('4 − 1', '2 − (−1)') + ' = ' + fr('3', '3') + ' = 1 이다.',
          t: ['그래프에서 두 점 (−1, 1), (2, 4) 를 지나는 직선은 오른쪽 위로 올라간다. 기울기가 음수일 수 없다.',
            '분자와 분모를 둘 다 “나중 값 − 처음 값”으로 맞추면 틀리지 않는다. 둘 다 거꾸로 빼도 값은 같다.', [fr('f(−1) − f(2)', '−1 − 2') + ' = ' + fr('1 − 4', '−3') + ' = ' + fr('−3', '−3') + ' = 1'], '한쪽만 거꾸로 뺄 때 부호가 틀린다.'] }
      ] },
    // ───────── 2. 미분계수 ─────────
    { id: 'dc', n: '미분계수', s: '구간을 한없이 줄인 그 순간의 변화율', ty: ['dfn'], chk: ['C3.dfn', 'C3.dfn'],
      gist: { f: D3DEF, box: ['극한값이 존재할 때', 'f′(a) = ' + lim('h→0', DQ('a'))],
        t: ['x 의 값이 a 에서 a + h 까지 변할 때의 평균변화율이 h → 0 일 때 <em>향하는 값</em>이 x = a 에서의 <b>미분계수</b> f′(a) 다. 구간을 한없이 줄인 그 순간의 변화율이다.',
          '예를 들어 f(x) = ' + X2 + ' + 2x 의 x = 1 에서의 미분계수는', [NB('f(1 + h) − f(1) =') + ' ' + NB('{' + sq('(1 + h)') + ' + 2(1 + h)} − 3 =') + ' ' + NB(H2 + ' + 4h'), 'f′(1) = ' + lim('h→0', fr(H2 + ' + 4h', 'h')) + ' = ' + NB(lim('h→0', '(h + 4)') + ' = 4')],
          '미분법을 배웠다면 f′(x) = 2x + 2 에 x = 1 을 넣어도 같은 값 4 가 나온다.'] },
      cards: [
        { k: 'hook', h: '딱 그 순간의 빠르기', f: ['c3roll', { at: 1 }],
          t: ['비탈을 굴러 내려가는 공이 x초 동안 ' + X2 + MT + ' 를 간다. 0초에서 2초까지는 4' + MT + ' 를 2초에 갔으니 평균 빠르기가 1초에 2' + MT + ' 꼴이다.',
            '그런데 공은 계속 빨라지고 있다. 그러면 <em>딱 1초가 되는 순간</em>의 빠르기는 얼마일까?',
            '한 순간에는 흐른 시간도 0, 간 거리도 0 이라서 “거리 ÷ 시간”을 바로 계산할 수 없다. 그래서 1초를 한쪽 끝으로 하는 구간을 잡아 평균 빠르기를 구하고, 그 구간을 <em>점점 짧게</em> 줄여 본다.'] },
        { k: 'see', h: '구간을 줄여 본다',
          t0: ['공이 x초 동안 굴러간 거리는 f(x) = ' + X2 + ' 이다. x 의 값이 1 에서 1 + h 까지 변할 때의 평균변화율을, h 를 0 에 가까이 보내며 구한다. h 가 음수이면 1초보다 앞쪽 구간이다.'],
          f: ['near', { hx: 'h', hy: '평균변화율', L: { t: '0 보다 작은 쪽에서', x: ['−0.1', '−0.01', '−0.001'], y: ['1.9', '1.99', '1.999'] }, R: { t: '0 보다 큰 쪽에서', x: ['0.1', '0.01', '0.001'], y: ['2.1', '2.01', '2.001'] }, to: ['0', '2'] }],
          ctl: { k: 'step', min: 0, max: 3, v: 0, dn: '◀ 길게', up: '더 짧게 ▶' },
          cap: function (v) { return [NB('h = −0.1 이면 1.9,') + ' ' + NB('h = 0.1 이면 2.1'), NB('h = −0.01 이면 1.99,') + ' ' + NB('h = 0.01 이면 2.01'), NB('h = −0.001 이면 1.999,') + ' ' + NB('h = 0.001 이면 2.001'), 'h 가 0 에 한없이 가까워지면 평균변화율은 2 에 한없이 가까워진다.'][v]; },
          t: ['표의 값은 식에 넣어 계산한 것이다. 예를 들어 h = 0.1 이면', [fr('f(1.1) − f(1)', '1.1 − 1') + ' = ' + fr('1.21 − 1', '0.1') + ' = ' + NB(fr('0.21', '0.1') + ' = 2.1')],
            '구간을 줄일수록 평균 빠르기는 1초에 2' + MT + ' 꼴에 한없이 가까워진다. 이 값 2 를 <em>1초인 순간의 빠르기</em>로 삼는다.'] },
        { k: 'see', h: '식으로 정리하면',
          t0: ['수를 하나하나 넣어 보지 않아도, 식을 정리하면 평균변화율이 향하는 값이 보인다. f(x) = ' + X2 + ' 에서 x 의 값이 1 에서 1 + h 까지 변할 때를 그림으로 본다.'],
          f: C3H1, cap: '가로로 h, 세로로 ' + sq('(1 + h)') + ' − 1 = 2h + ' + H2 + ' 만큼 변했다.',
          t: [[NB('f(1 + h) − f(1) =') + ' ' + NB('(1 + 2h + ' + H2 + ') − 1 =') + ' ' + NB('2h + ' + H2), DQ('1') + ' = ' + fr('2h + ' + H2, 'h') + ' = 2 + h'],
            'h 가 0 에 한없이 가까워지면 2 + h 는 2 에 한없이 가까워진다. 극한 기호로 쓰면', [lim('h→0', DQ('1')) + ' = ' + NB(lim('h→0', '(2 + h)') + ' = 2')],
            'h → 0 은 h 가 0 이 아니면서 0 에 한없이 가까워진다는 뜻이다. h ≠ 0 이므로 분자와 분모를 h 로 나눌 수 있다.'] },
        { k: 'word', h: '순간변화율 · 미분계수', f: D3DEF, cap: 'x좌표가 a + Δx 인 점을 x좌표가 a 인 점으로 보내면, 두 점을 지나는 붉은 직선이 초록 직선에 한없이 가까워진다.',
          rows: [['구간을 한없이 줄일 때 평균변화율이 향하는 값', '<b>순간변화율</b> 또는 <b>미분계수</b>'], ['x = a 에서의 미분계수를 나타내는 기호', 'f′(a)'], ['그 극한값이 존재한다', 'x = a 에서 <b>미분가능</b>하다']],
          box: ['극한값이 존재할 때', 'f′(a) = ' + lim('Δx→0', fr('f(a + Δx) − f(a)', 'Δx')), 'Δx 대신 h 로 쓰면  f′(a) = ' + lim('h→0', DQ('a'))],
          ex: ['f(x) = ' + X2 + ' 이면', 'f′(1) = ' + lim('h→0', DQ('1')) + ' = ' + NB(lim('h→0', '(2 + h)') + ' = 2')],
          t: ['f′(a) 는 “f 프라임 a”라고 읽는다.',
            '함수 y = f(x) 에서 x 의 값이 a 에서 a + Δx 까지 변할 때의 평균변화율의 극한값이 존재하면, 함수 f(x) 는 x = a 에서 <b>미분가능</b>하다고 한다. 이 극한값을 함수 f(x) 의 x = a 에서의 <b>순간변화율</b> 또는 <b>미분계수</b>라고 한다.',
            '공이 x초 동안 ' + X2 + MT + ' 를 굴러갈 때 f′(1) = 2 는 1초인 순간의 빠르기가 1초에 2' + MT + ' 꼴이라는 뜻이다.'] },
        { k: 'walk', h: '정의로 미분계수 구하기', q: '함수 f(x) = ' + X2 + ' + 2x 의 x = 1 에서의 미분계수를 구하시오.',
          steps: [['f(1) = ' + sq('1') + ' + 2 × 1 = 3', 'x = 1 에서의 함숫값을 구해 둔다.'],
            ['f(1 + h) = ' + sq('(1 + h)') + ' + 2(1 + h)', 'x 자리에 1 + h 를 넣는다.'],
            [NB(sq('(1 + h)') + ' + 2(1 + h) =') + ' ' + NB('1 + 2h + ' + H2 + ' + 2 + 2h =') + ' ' + NB(H2 + ' + 4h + 3'), '전개해서 정리한다.'],
            [NB('f(1 + h) − f(1) =') + ' ' + NB('(' + H2 + ' + 4h + 3) − 3 =') + ' ' + NB(H2 + ' + 4h'), 'y 의 값이 변한 양이다.'],
            [DQ('1') + ' = ' + fr(H2 + ' + 4h', 'h') + ' = h + 4', '평균변화율이다. h ≠ 0 이므로 분자와 분모를 h 로 나눈다. 그림에서 붉은 직선의 기울기다.', D3W1],
            ['f′(1) = ' + lim('h→0', '(h + 4)') + ' = 4', 'h 가 0 에 한없이 가까워질 때 h + 4 가 향하는 값이다. 표처럼 h 가 0.1, 0.01, 0.001 로 작아지면 h + 4 는 4 에 한없이 가까워진다.', C3D4]], a: '4' },
        { k: 'rule', h: '미분계수를 구하는 식의 2가지 꼴', f: C3TWO, ctl: { k: 'tabs', o: ['a + h 라고 부를 때', 'x 라고 부를 때'], v: 0 },
          cap: function (v) { return v ? '같은 점의 x좌표를 x 라고 부르면 h = x − a 이고, h → 0 일 때 x → a 다. x좌표가 변한 양은 x − a, y좌표가 변한 양은 f(x) − f(a) 다.' : '가까이 있는 점의 x좌표를 a + h 라고 부르면 x좌표가 변한 양은 h, y좌표가 변한 양은 f(a + h) − f(a) 다.'; },
          box: ['함수 f(x) 가 x = a 에서 미분가능할 때', 'f′(a) = ' + lim('h→0', DQ('a')), 'f′(a) = ' + lim('x→a', DX('a'))],
          t: function (v) {
            return (v ? ['예를 들어 f(x) = ' + X2 + ' + 2x 일 때 f′(1) 을 둘째 꼴로 구하면',
                [NB('f(x) − f(1) =') + ' ' + NB(X2 + ' + 2x − 3 =') + ' ' + NB('(x − 1)(x + 3)'), 'f′(1) = ' + lim('x→1', fr('(x − 1)(x + 3)', 'x − 1')) + ' = ' + NB(lim('x→1', '(x + 3)') + ' = 4')]]
              : ['예를 들어 f(x) = ' + X2 + ' + 2x 일 때 f′(1) 을 첫째 꼴로 구하면',
                [NB('f(1 + h) − f(1) =') + ' ' + NB('{' + sq('(1 + h)') + ' + 2(1 + h)} − 3 =') + ' ' + NB(H2 + ' + 4h'), 'f′(1) = ' + lim('h→0', fr(H2 + ' + 4h', 'h')) + ' = ' + NB(lim('h→0', '(h + 4)') + ' = 4')]])
              .concat(['같은 점을 a + h 라고 부르느냐 x 라고 부르느냐의 차이일 뿐이라, 어느 꼴로 구해도 값은 4 로 같다. 분자가 인수분해되면 둘째 꼴이, 전개가 쉬우면 첫째 꼴이 편하다.']);
          } },
        { k: 'walk', h: '인수분해로 미분계수 구하기', q: '함수 f(x) = ' + X3 + ' 에 대하여 f′(1) 의 값을 구하시오.',
          steps: [['f′(1) = ' + lim('x→1', DX('1')) + ' = ' + lim('x→1', fr(X3 + ' − 1', 'x − 1')), 'x 를 1 로 보내는 꼴의 정의를 쓴다. f(1) = 1 이다.'],
            [X3 + ' − 1 = (x − 1)(' + X2 + ' + x + 1)', NB('a<sup>3</sup> − b<sup>3</sup> =') + ' ' + NB('(a − b)(a<sup>2</sup> + ab + b<sup>2</sup>) 에') + ' a = x, b = 1 을 넣었다.'],
            ['f′(1) = ' + NB(lim('x→1', '(' + X2 + ' + x + 1)') + ' =') + ' ' + NB('1 + 1 + 1 = 3'), 'x → 1 은 x ≠ 1 이라는 뜻이므로 x − 1 로 약분할 수 있다. 그림의 붉은 직선은 점 (1, 1) 을 지나고 기울기가 3 인 직선이다. 점 (1, 1) 가까이에서는 곡선과 거의 겹친다.', D3CU1]], a: '3',
          ask: ['같은 방법으로 함수 f(x) = ' + X3 + ' 의 x = 2 에서의 미분계수를 구하면?', NB(X3 + ' − 8 =') + ' ' + NB('(x − 2)(' + X2 + ' + 2x + 4) 이므로') + ' f′(2) = ' + NB(lim('x→2', '(' + X2 + ' + 2x + 4)') + ' =') + ' ' + NB('4 + 4 + 4 = 12 다.')] },
        { k: 'trap', h: '아주 짧은 구간의 평균변화율이 곧 미분계수다?', q: '함수 f(x) = ' + X2 + ' 의 x = 1 에서의 미분계수는?', f: C3HTAB,
          cap: 'x 의 값이 1 에서 1 + h 까지 변할 때의 평균변화율은 ' + fr(sq('(1 + h)') + ' − 1', 'h') + ' = 2 + h 다.',
          bad: 'h 에 0.001 처럼 아주 작은 수를 넣으면 평균변화율이 2.001 이다. 그러니 미분계수는 2.001 쯤 되는 수다.',
          good: '미분계수는 작은 h 를 하나 골라 넣은 값이 아니다. h 가 0 에 한없이 가까워질 때 평균변화율 2 + h 가 <em>향하는 값</em>이다. 그 값은 정확히 2 다.',
          t: ['h 에 아무리 작은 수를 넣어도 2 + h 는 2 가 되지 않는다. 그래도 향하는 값은 2 하나로 정해진다. 미분계수는 어림한 값이 아니라 극한값이다.',
            '그렇다고 h = 0 을 바로 넣을 수도 없다. ' + fr(sq('(1 + h)') + ' − 1', 'h') + ' 에 h = 0 을 넣으면 분모가 0 이 된다. 그래서 먼저 식을 정리해 h 를 약분하고, 그다음에 극한을 구한다.'] }
      ] },
    // ───────── 3. 접선의 기울기 ─────────
    { id: 'tan', n: '접선의 기울기', s: '미분계수를 그림으로 보면', ty: ['gtan'], chk: ['C3.gtan', 'C3.gtan'],
      gist: { f: C3TANL({ slope: 1 }), box: ['함수 f(x) 가 x = a 에서 미분가능할 때', UP('곡선 y = f(x) 위의 점 P(a, f(a)) 에서의 접선의 기울기는 f′(a)')],
        t: ['미분계수 f′(a) 는 곡선 y = f(x) 위의 점 (a, f(a)) 에서의 <b>접선</b>의 기울기다.',
          '그래서 그래프에 접선이 그려져 있으면 곡선의 식을 몰라도 된다. 접선이 지나는 두 점의 좌표를 읽어 기울기를 구하면 그것이 미분계수다. 예를 들어 x좌표가 −1 인 점에서의 접선이 두 점 (−1, 2), (1, 4) 를 지나면', ['f′(−1) = ' + fr('4 − 2', '1 − (−1)') + ' = 1']] },
      cards: [
        { k: 'see', h: UP('점 Q 를 점 P 로 보내면'),
          t0: [UP('곡선 y = ' + X2 + ' 위에 점 P(1, 1) 을 잡고, 곡선 위의 다른 점 Q 를 점 P 쪽으로 옮겨 본다. 직선 PQ 의 기울기는 x 의 값이 1 에서 점 Q 의 x좌표까지 변할 때의 평균변화율이다.')],
          f: C3PQ, ctl: { k: 'step', min: 0, max: 3, v: 0, dn: '◀ 멀리', up: '더 가까이 ▶' },
          cap: function (v) {
            return UP(['Q(2, 4) 일 때 직선 PQ 의 기울기는 ' + fr('4 − 1', '2 − 1') + ' = 3', 'Q(1.5, 2.25) 일 때 직선 PQ 의 기울기는 ' + fr('2.25 − 1', '1.5 − 1') + ' = 2.5', 'Q(1.1, 1.21) 일 때 직선 PQ 의 기울기는 ' + fr('1.21 − 1', '1.1 − 1') + ' = 2.1',
              '점 Q 가 점 P 에 한없이 가까워지면 직선 PQ 는 기울기가 2 인 직선에 한없이 가까워진다.'][v]);
          },
          t: [UP('점 Q 의 x좌표를 1 + h 라 하면 직선 PQ 의 기울기는 ' + fr(sq('(1 + h)') + ' − 1', 'h') + ' = 2 + h 다. 그림의 3, 2.5, 2.1 은 h 가 1, 0.5, 0.1 일 때의 값이다.'),
            UP('h → 0 일 때 2 + h 가 향하는 값 2 는 f(x) = ' + X2 + ' 의 x = 1 에서의 미분계수 f′(1) 이다. 직선 PQ 가 가까워지는 그 직선은 점 P 에서 곡선에 <em>닿아 스치는</em> 직선이다.')] },
        { k: 'word', h: '접선과 접점', f: C3TANL({ q: [3.1, 2.4] }),
          rows: [[UP('점 Q 가 점 P 에 한없이 가까워질 때 직선 PQ 가 가까워지는 직선 l'), UP('점 P 에서의 <b>접선</b>')], [UP('접선이 곡선에 닿는 점 P'), '<b>접점</b>']],
          t: [UP('곡선 y = f(x) 위의 점 P 는 그대로 두고 점 Q 가 곡선을 따라 점 P 에 한없이 가까워질 때, 직선 PQ 가 일정한 직선 l 에 한없이 가까워지면 이 직선 l 을 곡선 y = f(x) 위의 점 P 에서의 <b>접선</b>이라 하고, 점 P 를 <b>접점</b>이라고 한다.'),
            UP('그림에서 점선은 점 Q 가 움직일 때의 직선 PQ 이고, 굵은 선이 접선 l 이다.')] },
        { k: 'rule', h: '미분계수는 접선의 기울기다', f: C3TANL({ slope: 1 }),
          rows: [['곡선 위의 두 점을 지나는 직선의 기울기', '<b>평균변화율</b>'], ['곡선 위의 한 점에서의 접선의 기울기', '<b>미분계수</b>']],
          box: ['함수 f(x) 가 x = a 에서 미분가능할 때', UP('곡선 y = f(x) 위의 점 P(a, f(a)) 에서의 접선의 기울기는 f′(a)')],
          ex: ['f(x) = ' + X2 + ' 이면 f′(1) = ' + NB(lim('h→0', '(2 + h)') + ' = 2') + ' 이다.', '그러므로 곡선 y = ' + X2 + ' 위의 점 (1, 1) 에서의 접선의 기울기는 2 다.'],
          t: ['두 점을 지나는 직선의 기울기가 평균변화율이고, 한 점을 다른 점으로 한없이 가까이 보내면 그 직선은 접선에 가까워진다. 그래서 평균변화율의 극한값인 미분계수는 <em>접선의 기울기</em>다.',
            '평균변화율은 점 2개로 정해지고, 미분계수는 점 1개로 정해진다.'] },
        { k: 'see', h: 'f′(a) 의 부호는 접선의 방향',
          t0: ['f′(a) 는 곡선 y = f(x) 위의 점 (a, f(a)) 에서의 접선의 기울기다. 점을 옮겨 가며 접선이 어느 쪽으로 기우는지 본다.'],
          f: D3SGN, ctl: { k: 'tabs', o: ['왼쪽 점', '꼭대기', '오른쪽 점'], v: 0 },
          cap: function (v) { return ['접선이 오른쪽 위로 올라간다. 기울기가 양수이므로 f′(a) &gt; 0 이다.', '접선이 x축에 평행하다. 기울기가 0 이므로 f′(a) = 0 이다.', '접선이 오른쪽 아래로 내려간다. 기울기가 음수이므로 f′(a) &lt; 0 이다.'][v]; },
          t: ['곡선의 식을 몰라도 그래프에서 접선의 방향만 보면 f′(a) 의 부호를 알 수 있다.'],
          ask: ['함수 f(x) = ' + X2 + ' 에서 f′(−1) 의 부호는?', '곡선 y = ' + X2 + ' 위의 점 (−1, 1) 에서의 접선은 오른쪽 아래로 내려간다. 그래서 f′(−1) &lt; 0 이다.'] },
        { k: 'walk', h: '접선의 기울기 구하기', q: '곡선 y = ' + X2 + ' − 3 위의 점 (1, −2) 에서의 접선의 기울기를 구하시오.',
          steps: [['f(x) = ' + X2 + ' − 3 이라 하면 구하는 기울기는 f′(1) 이다.', '접선의 기울기는 접점의 x좌표에서의 미분계수다.'],
            [NB('f(1 + h) = ' + sq('(1 + h)') + ' − 3 =') + ' ' + NB(H2 + ' + 2h − 2'), sq('(1 + h)') + ' = 1 + 2h + ' + H2 + ' 이다.'],
            [NB('f(1 + h) − f(1) =') + ' ' + NB('(' + H2 + ' + 2h − 2) − (−2) =') + ' ' + NB(H2 + ' + 2h'), '점 (1, −2) 가 곡선 위의 점이므로 f(1) = −2 다.'],
            ['f′(1) = ' + lim('h→0', fr(H2 + ' + 2h', 'h')) + ' = ' + NB(lim('h→0', '(h + 2)') + ' = 2'), '분자와 분모를 h 로 나눈 뒤 극한을 구한다.', C3TAN1]], a: '2' },
        { k: 'walk', h: '그래프에서 미분계수 읽기', q: UP('미분가능한 함수 f(x) 에 대하여 그림과 같이 곡선 y = f(x) 위의 점 A 에서의 접선 l 이 점 B 를 지난다. f′(−1) 의 값은?'), f: C3GT,
          steps: [[UP('f′(−1) 은 x좌표가 −1 인 점 A 에서의 접선 l 의 기울기다.'), '미분계수는 접선의 기울기다. 곡선의 식을 몰라도 접선만 읽으면 된다.'],
            [UP('직선 l 은 두 점 A(−1, 2), B(1, 4) 를 지난다.'), '모눈에서 두 점의 좌표를 읽는다.'],
            ['f′(−1) = ' + fr('4 − 2', '1 − (−1)') + ' = ' + fr('2', '2') + ' = 1', '기울기는 y 의 값이 변한 양을 x 의 값이 변한 양으로 나눈 값이다.']], a: '1' },
        { k: 'see', h: '기울기로 크기 견주기',
          t0: [UP('미분가능한 함수 f(x) 의 그래프가 그림과 같이 위로 볼록하게 올라간다. 그래프 위에 두 점 A(a, f(a)), B(b, f(b)) 가 있고 a &lt; b 다. 세 값 f′(a), ') + AVGAB + ', f′(b) 의 크기를 그림에서 견준다.'],
          f: C3CMP, ctl: { k: 'tabs', o: ['f′(a)', '평균' + ZW + '변화율', 'f′(b)', '모두'], v: 0 },
          cap: function (v) {
            return [UP('f′(a) 는 점 A 에서의 접선의 기울기다. 가파르게 올라간다.'), AVGAB + UP(' 는 두 점 A, B 를 지나는 직선의 기울기다.'), UP('f′(b) 는 점 B 에서의 접선의 기울기다. 완만하게 올라간다.'),
              UP('점 A 에서의 접선이 가장 가파르고 점 B 에서의 접선이 가장 완만하다. 그래서 ') + NB('f′(b) &lt; ' + AVGAB + ' &lt; f′(a)') + ' 이다.'][v];
          },
          t: ['식을 몰라도 그림에서 세 직선의 기울기를 견주면 크기를 알 수 있다. 순서를 외우지 말고, 접선과 두 점을 지나는 직선을 그려서 견준다.'] },
        { k: 'trap', h: 'y좌표를 접선의 기울기로 읽는 실수', q: UP('미분가능한 함수 f(x) 에 대하여 그림과 같이 곡선 y = f(x) 위의 점 A 에서의 접선 l 이 점 B 를 지난다. f′(2) 의 값은?'), f: D3HS,
          bad: UP('x = 2 일 때 곡선 위의 점은 A(2, 1) 이다. 그 y좌표가 1 이니 f′(2) = 1 이다.'),
          good: UP('점 A 의 y좌표 1 은 함숫값 f(2) 다. f′(2) 는 점 A 에서의 접선 l 의 기울기다. 직선 l 은 두 점 A(2, 1), B(3, 3) 을 지나므로 ') + NB('f′(2) = ' + fr('3 − 1', '3 − 2') + ' = 2 다.'),
          t: ['f(a) 는 점의 <em>y좌표</em>, f′(a) 는 그 점에서의 접선의 <em>기울기</em>다. 그래프에서 읽을 때 보는 곳이 다르다. f(a) 는 점의 y좌표를 읽고, f′(a) 는 접선이 지나는 두 점을 읽는다.'] },
        { k: 'trap', h: '접선은 곡선과 한 점에서만 만난다?', q: '곡선 y = ' + X3 + ' − 3x 위의 점 (−1, 2) 에서의 접선은 이 곡선과 몇 개의 점에서 만나는가?', f: C3CUB,
          bad: '접선은 곡선에 한 점에서 닿는 직선이다. 그러니 만나는 점은 접점 1개뿐이다.',
          good: '이 접선은 직선 y = 2 다. 그림처럼 접점 (−1, 2) 말고도 점 (2, 2) 에서 곡선과 또 만난다. 만나는 점은 2개다.',
          t: ['접선이 직선 y = 2 인 까닭은 x = −1 에서의 미분계수가 0 이기 때문이다. f(x) = ' + X3 + ' − 3x 라 하면 f(−1) = 2 이고, (−1 + h)<sup>3</sup> = −1 + 3h − 3' + H2 + ' + ' + H3 + ', −3(−1 + h) = 3 − 3h 이므로',
            [NB('f(−1 + h) =') + ' ' + NB('−1 + 3h − 3' + H2 + ' + ' + H3 + ' + 3 − 3h =') + ' ' + NB(H3 + ' − 3' + H2 + ' + 2'), NB('f(−1 + h) − f(−1) =') + ' ' + NB('(' + H3 + ' − 3' + H2 + ' + 2) − 2 =') + ' ' + NB(H3 + ' − 3' + H2), 'f′(−1) = ' + lim('h→0', fr(H3 + ' − 3' + H2, 'h')) + ' = ' + NB(lim('h→0', '(' + H2 + ' − 3h)') + ' = 0')],
            '직선 y = 2 와 곡선이 만나는 점은 ' + X3 + ' − 3x = 2 를 풀어 찾는다. ' + sq('(x + 1)') + '(x − 2) = 0 이므로 x = −1 또는 x = 2 다.',
            '접선은 “곡선과 한 점에서만 만나는 직선”이 아니다. 접점에서 곡선에 닿아 스치는 직선이고, 접점에서 떨어진 곳에서는 곡선과 또 만나도 된다. 원의 접선이 원과 한 점에서만 만나는 것은 원의 모양 때문이다.'] }
      ] },
    // ───────── 4. 미분가능성과 연속성 ─────────
    { id: 'cont', n: '미분가능성과 연속성', s: '미분가능하면 연속, 거꾸로는 아니다', ty: [], chk: [],
      gist: { f: ['c3three'], box: ['함수 f(x) 가 x = a 에서 미분가능하면 f(x) 는 x = a 에서 연속이다.'],
        t: ['미분가능한 자리는 모두 연속이다. 거꾸로는 성립하지 않는다. 그래프가 이어져 있어도 <em>꺾인 곳</em>에서는 왼쪽에서 잰 기울기와 오른쪽에서 잰 기울기가 달라 미분계수가 없다.',
          '예를 들어 f(x) = |x| 는 x = 0 에서 연속이지만 ' + lim('h→0−', fr('|h|', 'h')) + ' = −1, ' + lim('h→0+', fr('|h|', 'h')) + ' = 1 로 서로 달라 x = 0 에서 미분가능하지 않다.'] },
      cards: [
        { k: 'hook', h: '꺾인 자리에서는 접선을 어떻게 긋나', f: C3ABS,
          t: ['함수 y = |x| 의 그래프는 끊긴 데 없이 이어져 있다. 다만 x = 0 인 점에서 뾰족하게 꺾인다.',
            '이 점에서 접선을 그으려 하면 곤란해진다. 왼쪽 선을 따라오면 기울기가 −1 인 직선이, 오른쪽 선을 따라오면 기울기가 1 인 직선이 접선처럼 보인다.',
            '접선을 하나로 정할 수 없으면 미분계수는 어떻게 될까? 정의대로 평균변화율의 극한을 구해 본다.'] },
        { k: 'see', h: '양쪽에서 재 본다',
          t0: ['f(x) = |x| 에서 x 의 값이 0 에서 h 까지 변할 때의 평균변화율은 ' + fr('f(h) − f(0)', 'h') + ' = ' + fr('|h|', 'h') + ' 이다. h 가 음수일 때와 양수일 때로 나누어 값을 구한다.'],
          f: ['near', { hx: 'h', hy: '평균변화율', L: { t: '0 보다 작은 쪽에서', x: ['−0.1', '−0.01', '−0.001'], y: ['−1', '−1', '−1'], to: ['0', '−1'] }, R: { t: '0 보다 큰 쪽에서', x: ['0.1', '0.01', '0.001'], y: ['1', '1', '1'], to: ['0', '1'] } }],
          ctl: { k: 'step', min: 0, max: 3, v: 0, dn: '◀ 멀리', up: '더 가까이 ▶' },
          cap: function (v) {
            return [NB('h = −0.1 이면 |h| = 0.1 이므로') + ' ' + NB(fr('0.1', '−0.1') + ' = −1,') + ' ' + NB('h = 0.1 이면 ' + fr('0.1', '0.1') + ' = 1'), NB('h = −0.01 이면 −1,') + ' ' + NB('h = 0.01 이면 1'), NB('h = −0.001 이면 −1,') + ' ' + NB('h = 0.001 이면 1'),
              'h 가 음수이면 언제나 −1, 양수이면 언제나 1 이다. 양쪽에서 향하는 값이 서로 다르다.'][v];
          },
          t: ['h &lt; 0 이면 |h| = −h 이므로 ' + fr('|h|', 'h') + ' = ' + fr('−h', 'h') + ' = −1 이고, h &gt; 0 이면 |h| = h 이므로 ' + fr('|h|', 'h') + ' = ' + fr('h', 'h') + ' = 1 이다.',
            [lim('h→0−', fr('|h|', 'h')) + ' = −1,  ' + lim('h→0+', fr('|h|', 'h')) + ' = 1'],
            '좌극한과 우극한이 다르므로 극한값 ' + lim('h→0', fr('f(h) − f(0)', 'h')) + ' 은 존재하지 않는다. 함수 f(x) = |x| 는 x = 0 에서 <b>미분가능하지 않다</b>.'] },
        { k: 'word', h: '미분가능하다는 말', f: D3LRS, cap: '왼쪽 점과 오른쪽 점을 a 로 보내며 기울기를 잰다. 두 값이 같은 수로 모여야 f′(a) 가 정해진다.',
          rows: [['x = a 에서 미분계수 f′(a) 가 존재한다', 'x = a 에서 <b>미분가능</b>하다'], ['어떤 열린구간에 속하는 모든 x 에서 미분가능하다', '그 <b>구간에서 미분가능</b>하다'], ['정의역에 속하는 모든 x 에서 미분가능하다', '<b>미분가능한 함수</b>']],
          box: ['두 극한값', lim('x→a−', DX('a')) + ',  ' + lim('x→a+', DX('a')), '이 모두 존재하고 서로 같을 때, 함수 f(x) 는 x = a 에서 미분가능하다.'],
          ex: ['f(x) = ' + X2 + ' 에서 a = 1 이면', NB(fr(X2 + ' − 1', 'x − 1') + ' = x + 1') + ' 이므로 두 극한값이 모두 2 다. x = 1 에서 미분가능하고 f′(1) = 2 다.'],
          t: ['극한값은 좌극한과 우극한이 모두 존재하고 같을 때만 존재한다. 미분계수도 극한값이므로 <em>왼쪽에서 잰 기울기</em>와 <em>오른쪽에서 잰 기울기</em>가 같은 수로 모여야 한다.'] },
        { k: 'rule', h: '미분가능하면 연속이다', f: ['c3three'],
          box: ['함수 f(x) 가 x = a 에서 미분가능하면 f(x) 는 x = a 에서 연속이다.'],
          ex: ['f(x) = ' + X2 + ' 은 x = 1 에서 미분가능하다. 그러므로 x = 1 에서 연속이다.', 'f(x) = |x| 는 x = 0 에서 연속이지만 미분가능하지 않다.'],
          t: ['그림의 세 자리를 견주어 보자. 끊긴 곳에서는 연속도 아니고 미분가능하지도 않다. 꺾인 곳에서는 연속이지만 미분가능하지 않다. 매끄럽게 이어진 곳에서는 연속이고 미분가능하다.',
            '미분가능한 자리는 모두 연속이다. 그러나 그 역은 성립하지 않는다. 연속이어도 꺾인 곳에서는 미분가능하지 않다.'],
          ask: ['함수 f(x) = |x − 3| 이 미분가능하지 않은 x 의 값은?', 'x = 3 이다. 그래프가 x = 3 에서 꺾인다. 그 점에서 연속이기는 하다.'] },
        { k: 'see', h: '연속인 함수와 미분가능한 함수',
          f: function (v) { return ['stack', [['c3venn', { v: v }], D3VN(v)]]; }, ctl: { k: 'tabs', o: ['미분가능', '연속만', '불연속'], v: 0 },
          cap: function (v) { return ['함수 y = ' + X2 + ' 의 그래프는 끊긴 곳도 꺾인 곳도 없다. 모든 실수 x 에서 미분가능하고, 그래서 연속이다.', '함수 y = |x| 의 그래프는 이어져 있지만 x = 0 에서 꺾인다. 연속인 함수이지만 x = 0 에서 미분가능하지 않다.', '이 함수의 그래프는 x = 1 에서 끊겨 있다. x = 1 에서 연속이 아니므로 미분가능하지도 않다.'][v]; },
          t: ['미분가능한 함수는 모두 연속인 함수 안에 들어 있다. 그러나 연속인 함수가 모두 미분가능한 것은 아니다.',
            '“미분가능하면 연속이다”가 참이므로 그 대우인 “연속이 아니면 미분가능하지 않다”도 참이다. 그래서 끊긴 곳에서는 기울기를 재 볼 것도 없이 미분가능하지 않다.'] },
        { k: 'walk', h: '왜 미분가능하면 연속인가', q: '함수 f(x) 가 x = a 에서 미분가능하면 x = a 에서 연속임을 보이시오.',
          steps: [['보일 것은 ' + lim('x→a', 'f(x)') + ' = f(a) 이다.', 'x = a 에서 연속이라는 것은 x = a 에서의 극한값과 함숫값이 같다는 뜻이다.'],
            ['x ≠ a 일 때  f(x) − f(a) = ' + DX('a') + ' × (x − a)', 'x − a 로 나누고 다시 x − a 를 곱했다. 미분계수의 꼴을 만들기 위해서다. 그림에서 세로로 변한 양은 기울기에 가로로 변한 양을 곱한 것과 같다.', C3TWO(1)],
            [NB(lim('x→a', '{f(x) − f(a)}') + ' =') + ' ' + NB('f′(a) × 0 = 0'), 'x → a 일 때 ' + DX('a') + ' 는 f′(a) 에, x − a 는 0 에 가까워진다. 미분가능하므로 f′(a) 는 정해진 수다.'],
            [lim('x→a', 'f(x)') + ' = f(a)', 'f(x) − f(a) 가 0 에 가까워지므로 f(x) 는 f(a) 에 가까워진다. 쉽게 말해 기울기가 정해진 수이면, 가로로 아주 조금 갈 때 세로로도 아주 조금만 변한다. 그래서 그래프가 그 자리에서 끊길 수 없다.']], a: '함수 f(x) 는 x = a 에서 연속이다.' },
        { k: 'walk', h: '연속이지만 미분가능하지 않음을 보이기', q: '함수 f(x) = |' + X2 + ' − 1| 은 x = 1 에서 연속이지만 미분가능하지 않음을 보이시오.', f: C3ABS2,
          steps: [['f(1) = |1 − 1| = 0 이고 ' + lim('x→1', '|' + X2 + ' − 1|') + ' = 0', 'x 가 1 에 가까워지면 ' + X2 + ' − 1 은 0 에 가까워진다.'],
            ['극한값과 함숫값이 같으므로 f(x) 는 x = 1 에서 연속이다.', ''],
            ['x &gt; 1 이면 ' + X2 + ' − 1 &gt; 0 이므로 f(x) = ' + X2 + ' − 1', '절댓값 기호 안의 값이 양수이면 그대로 나온다.'],
            [lim('x→1+', DX('1')) + ' = ' + lim('x→1+', fr(X2 + ' − 1', 'x − 1')) + ' = ' + NB(lim('x→1+', '(x + 1)') + ' = 2'), X2 + ' − 1 = (x − 1)(x + 1) 로 인수분해해서 약분한다.'],
            ['−1 &lt; x &lt; 1 이면 ' + X2 + ' − 1 &lt; 0 이므로 f(x) = −(' + X2 + ' − 1)', '절댓값 기호 안의 값이 음수이면 부호를 바꿔서 나온다.'],
            [lim('x→1−', DX('1')) + ' = ' + lim('x→1−', fr('−(' + X2 + ' − 1)', 'x − 1')) + ' = ' + NB(lim('x→1−', '{−(x + 1)}') + ' = −2'), '같은 인수분해로 약분하면 −(x + 1) 이 남는다.'],
            ['우극한 2 와 좌극한 −2 가 다르므로 f′(1) 은 존재하지 않는다.', '그래프에서 x = 1 인 점이 꺾여 있다. 오른쪽 선의 기울기는 2 를, 왼쪽 선의 기울기는 −2 를 향한다.']], a: 'x = 1 에서 연속이지만 미분가능하지 않다.' },
        { k: 'trap', h: '연속이면 미분가능하다?', q: '함수 f(x) = |x − 2| 는 x = 2 에서 미분가능한가?', f: C3ABS3,
          bad: '그래프가 x = 2 에서 끊기지 않고 이어져 있다. 연속이니까 미분가능하다.',
          good: '연속이라고 해서 미분가능한 것은 아니다. 그래프가 x = 2 에서 꺾여 있다. 왼쪽에서 잰 기울기는 −1, 오른쪽에서 잰 기울기는 1 로 서로 달라서 f′(2) 는 존재하지 않는다. 미분가능하지 않다.',
          t: ['“미분가능하면 연속이다”는 참이지만, 그 역인 “연속이면 미분가능하다”는 참이 아니다.',
            '실제로 구해 보면 x &gt; 2 일 때 |x − 2| = x − 2, x &lt; 2 일 때 |x − 2| = −(x − 2) 이므로', [lim('x→2+', fr('|x − 2|', 'x − 2')) + ' = 1,  ' + lim('x→2−', fr('|x − 2|', 'x − 2')) + ' = −1'],
            '두 값이 다르므로 f′(2) 는 존재하지 않는다. 미분가능한지 물으면 그래프가 이어져 있는지만 보지 말고, 그 점에서 꺾이지 않는지도 확인한다.'] }
      ] },
    // ───────── 5. 미분가능한지 판단하기 ─────────
    { id: 'dif', n: '미분가능한지 판단하기', s: '끊겼는지 보고, 꺾였는지 본다', ty: [], chk: ['C3.diffab'],
      gist: { f: D3GL, box: ['x = a 에서 연속이고', '왼쪽에서 잰 기울기와 오른쪽에서 잰 기울기가 같을 때', '함수 f(x) 는 x = a 에서 미분가능하다.'],
        t: ['그래프에서는 <em>끊긴 곳</em>과 <em>꺾인 곳</em>을 찾으면 된다. 그 두 곳에서 미분가능하지 않다.',
          '예를 들어 f(x) = |x − 2| 는 x = 2 에서 이어져 있지만 왼쪽에서 잰 기울기는 −1, 오른쪽에서 잰 기울기는 1 이다. 그래서 x = 2 에서 미분가능하지 않다.'] },
      cards: [
        { k: 'see', h: '확대해 보면 보인다',
          t0: ['꺾인 점과 매끄러운 점을 나란히 놓고 점점 크게 확대해 본다. 왼쪽은 y = |x| 위의 원점, 오른쪽은 y = ' + X2 + ' 위의 x좌표가 ' + NB(fr('1', '2') + ' 인') + ' 점이다.'],
          f: function (v) { return ['c3zoom', { v: v }]; }, ctl: { k: 'step', min: 0, max: 2, v: 0, dn: '◀ 작게', up: '더 크게 ▶' },
          cap: function (v) { return ['확대하지 않은 모습이다. 오른쪽 곡선은 붉은 직선에서 금방 벌어진다.', '4배로 확대했다. 오른쪽 곡선이 붉은 직선에 가까워졌다. 왼쪽은 그대로 꺾여 있다.', '16배로 확대했다. 오른쪽 곡선은 붉은 직선과 거의 겹친다. 왼쪽은 여전히 꺾여 있다.'][v]; },
          t: ['미분가능한 점은 확대할수록 곧은 직선처럼 보인다. 그 직선이 접선이다. 오른쪽 그림의 붉은 직선은 기울기가 1 이고, 이것이 y = ' + X2 + ' 의 x = ' + fr('1', '2') + ' 에서의 미분계수다.',
            '꺾인 점은 아무리 확대해도 꺾인 모양 그대로다. 직선 하나로 모이지 않으므로 기울기를 하나로 정할 수 없다.'] },
        { k: 'walk', h: '그래프를 보고 세기', q: '−1 &lt; x &lt; 4 에서 정의된 함수 y = f(x) 의 그래프가 그림과 같다. f(x) 가 불연속인 x 의 값의 개수를 m, 미분가능하지 않은 x 의 값의 개수를 n 이라 할 때, m + n 의 값은?', f: D3CNT,
          steps: [['x = 1 과 x = 3 에서 그래프가 끊겨 있으므로 m = 2', 'x = 1 에서는 좌극한 1 과 우극한 2 가 다르다. x = 3 에서는 극한값 1 과 함숫값 2 가 다르다.'],
            ['x = 1, x = 3 에서는 미분가능하지 않다.', '연속이 아니면 미분가능하지 않다. 끊긴 곳은 기울기를 재지 않아도 함께 센다.'],
            ['x = 2 에서도 미분가능하지 않다.', '이어져 있지만 꺾여 있다. 왼쪽에서 잰 기울기는 1, 오른쪽에서 잰 기울기는 −2 다.'],
            ['x = 0 에서는 미분가능하다.', '꼭대기라도 매끄럽게 넘어가면 접선이 하나로 정해진다. 이 점에서의 접선은 x축에 평행하다.'],
            ['n = 3 이므로 m + n = 2 + 3 = 5', '']], a: '5' },
        { k: 'walk', h: '매끄럽게 이어 붙이기', q: '함수 f(x) = ' + NB(cases([[X2, '(x &lt; 1)'], ['ax + b', '(x ≥ 1)']]) + ' 가') + ' x = 1 에서 미분가능할 때, 상수 a, b 의 값을 구하시오.',
          steps: [['x = 1 에서 미분가능하면 x = 1 에서 연속이다.', '먼저 그래프가 이어져 있어야 한다.'],
            [lim('x→1−', X2) + ' = 1,  ' + lim('x→1+', '(ax + b)') + ' = a + b,  f(1) = a + b', 'x = 1 에서의 좌극한, 우극한, 함숫값이다.'],
            ['셋이 같아야 하므로 a + b = 1', ''],
            [lim('x→1+', DX('1')) + ' = ' + lim('x→1+', fr('(ax + b) − (a + b)', 'x − 1')) + ' = ' + NB(lim('x→1+', fr('a(x − 1)', 'x − 1')) + ' = a'), 'x &gt; 1 에서는 f(x) = ax + b 다. 직선이라 기울기가 a 다.'],
            [lim('x→1−', DX('1')) + ' = ' + lim('x→1−', fr(X2 + ' − 1', 'x − 1')) + ' = ' + NB(lim('x→1−', '(x + 1)') + ' = 2'), 'x &lt; 1 에서는 f(x) = ' + X2 + ' 이고, f(1) = a + b = 1 이다.'],
            ['미분계수 f′(1) 이 존재하려면 두 값이 같아야 하므로 a = 2', ''],
            ['a + b = 1 에 a = 2 를 넣으면 b = −1', '직선 y = 2x − 1 은 곡선 y = ' + X2 + ' 위의 점 (1, 1) 에서의 접선이다. 그래서 꺾이지 않고 매끄럽게 이어진다.', C3JOIN]], a: 'a = 2, b = −1' },
        { k: 'walk', h: '절댓값을 곱한 함수', q: '함수 f(x) = |x − 1|(x + a) 가 x = 1 에서 미분가능할 때, 상수 a 의 값을 구하시오.',
          steps: [['f(1) = 0', '|1 − 1| = 0 이므로 a 의 값에 상관없이 0 이다.'],
            [NB(lim('x→1+', DX('1')) + ' =') + ' ' + NB(lim('x→1+', fr('(x − 1)(x + a)', 'x − 1')) + ' =') + ' ' + NB('1 + a'), 'x &gt; 1 이면 |x − 1| = x − 1 이다. 약분하면 x + a 가 남는다.'],
            [NB(lim('x→1−', DX('1')) + ' =') + ' ' + NB(lim('x→1−', fr('−(x − 1)(x + a)', 'x − 1')) + ' =') + ' ' + NB('−(1 + a)'), 'x &lt; 1 이면 |x − 1| = −(x − 1) 이다. 약분하면 −(x + a) 가 남는다.'],
            ['1 + a = −(1 + a) 이므로 a = −1', '두 값이 같아야 f′(1) 이 존재한다. 이때 f(x) = |x − 1|(x − 1) 이고, x = 1 에서 기울기 0 으로 매끄럽게 이어진다.', D3AG]], a: '−1',
          ask: ['다항함수 g(x) 에 대하여 함수 |x − a|g(x) 가 x = a 에서 미분가능할 조건은?', '같은 방법으로 우극한은 g(a), 좌극한은 −g(a) 다. 둘이 같아야 하므로 g(a) = 0 이다.'] },
        { k: 'trap', h: '절댓값 기호가 있으면 꺾인다?', q: '함수 f(x) = x|x| 는 x = 0 에서 미분가능한가?',
          bad: 'y = |x| 의 그래프가 x = 0 에서 꺾여 있다. 여기에 x 를 곱해도 절댓값 기호는 그대로 있으니 x = 0 에서 미분가능하지 않다.',
          good: '절댓값 기호만 보고 정하지 말고 직접 재 본다. f(0) = 0 이고 ' + NB('f(h) = h|h| 이므로') + ' ' + NB(fr('f(h) − f(0)', 'h') + ' = ' + fr('h|h|', 'h') + ' = |h| 다.') + ' h → 0 일 때 |h| → 0 이므로 f′(0) = 0 이다. x = 0 에서 <em>미분가능하다</em>.',
          f: D3XAX,
          t: ['x ≥ 0 이면 f(x) = ' + X2 + ', x &lt; 0 이면 f(x) = −' + X2 + ' 이다. 두 곡선이 모두 원점에서 x축에 닿아 있어서 꺾이지 않고 이어진다.'] }
      ] },
    // ───────── 5. 도함수 ─────────
    { id: 'der', n: '도함수', s: '미분계수를 알려 주는 함수', ty: ['fxy'], chk: ['C3.dfn'],
      gist: { f: D3DFX, box: ['미분가능한 함수 f(x) 에 대하여', 'f′(x) = ' + lim('h→0', fr('f(x + h) − f(x)', 'h'))],
        t: ['x 의 값마다 그 자리의 미분계수 f′(x) 를 대응시킨 함수가 <b>도함수</b>다. 도함수를 구하는 것을 “미분한다”고 한다.',
          '도함수를 한 번 구해 두면 미분계수는 x 의 값을 넣기만 하면 된다. 예를 들어 f(x) = ' + X2 + ' 이면 f′(x) = 2x 이므로 f′(1) = 2, f′(3) = 6 이다.'] },
      cards: [
        { k: 'hook', h: '자리마다 따로 구하기는 번거롭다',
          t0: ['비탈을 굴러 내려가는 공이 x초 동안 ' + X2 + MT + ' 를 간다. f(x) = ' + X2 + ' 이고, 1초인 순간의 빠르기는 x = 1 에서의 미분계수 f′(1) 이다.',
            '2초인 순간, 3초인 순간의 빠르기도 알고 싶다. 그때마다 극한을 새로 계산해야 할까? 수 대신 문자 a 를 넣어 한 번만 계산해 본다.',
            ['f(a + h) − f(a) = ' + sq('(a + h)') + ' − ' + sq('a') + ' = 2ah + ' + H2, 'f′(a) = ' + lim('h→0', fr('2ah + ' + H2, 'h')) + ' = ' + NB(lim('h→0', '(2a + h)') + ' = 2a')]],
          f: D3HK,
          t: ['a 에 어떤 수를 넣든 f′(a) = 2a 다. 그림과 표처럼 1초인 순간의 빠르기는 2, 2초인 순간은 4, 3초인 순간은 6 이다.',
            '시각을 넣으면 그 순간의 빠르기가 나오는 <em>속도계</em>가 하나 생긴 셈이다.'] },
        { k: 'see', h: '미분계수를 모으면 함수가 된다',
          t0: ['곡선 y = ' + X2 + ' 위의 점마다 접선을 긋고, 그 기울기를 표에 모은다. 접선의 기울기는 그 점에서의 미분계수다.'],
          f: C3DER, ctl: { k: 'tabs', o: ['x = −1', 'x = 0', 'x = 1', 'x = 2'], v: 2 },
          cap: function (v) { return ['x = −1 인 점에서의 접선의 기울기는 −2 다.', 'x = 0 인 점에서의 접선의 기울기는 0 이다.', 'x = 1 인 점에서의 접선의 기울기는 2 다.', 'x = 2 인 점에서의 접선의 기울기는 4 다.'][v]; },
          t: ['x 의 값 하나에 기울기가 하나씩 정해진다. 이렇게 x 의 값에 그 자리의 미분계수를 대응시키면 새로운 함수가 된다.',
            '표에서 기울기는 언제나 x 의 값의 2배다. x = a 에서의 미분계수가 f′(a) = ' + NB(lim('h→0', '(2a + h)') + ' = 2a') + ' 이기 때문이다. 그래서 이 새 함수는 f′(x) = 2x 다.'] },
        { k: 'see', h: '접선의 기울기를 y좌표로 옮겨 찍으면',
          t0: ['위 그림은 곡선 y = ' + X2 + ' 과 그 접선이다. 아래 그림에는 x좌표가 같은 곳에 <em>접선의 기울기를 y좌표로</em> 하는 점을 찍는다.'],
          f: D3TW, ctl: { k: 'tabs', o: ['x = −1', 'x = 0', 'x = 1', 'x = 2'], v: 0 },
          cap: function (v) { return ['x = −1 인 점에서의 접선의 기울기가 −2 이므로 아래 그림에 점 (−1, −2) 를 찍는다.', 'x = 0 인 점에서의 접선의 기울기가 0 이므로 아래 그림에 점 (0, 0) 을 찍는다.', 'x = 1 인 점에서의 접선의 기울기가 2 이므로 아래 그림에 점 (1, 2) 를 찍는다.', 'x = 2 인 점에서의 접선의 기울기가 4 이므로 아래 그림에 점 (2, 4) 를 찍는다.'][v]; },
          t: ['이렇게 찍은 점을 모두 이으면 직선 y = 2x 가 된다. 이것이 함수 y = f′(x) 의 그래프다.',
            '위 곡선의 접선이 내려가는 곳에서는 아래 그래프가 x축보다 아래에 있고, 올라가는 곳에서는 x축보다 위에 있다.'] },
        { k: 'word', h: '도함수 · 미분한다', f: D3DFX, cap: 'x좌표가 x, x + h 인 두 점을 지나는 직선의 기울기가 h → 0 일 때 향하는 값이 f′(x) 다.',
          rows: [['x 의 값을 넣으면 그 자리의 미분계수가 나오는 함수', '<b>도함수</b> f′(x)'], ['도함수를 구하는 것', 'x 에 대하여 <b>미분한다</b>'], ['도함수를 구하는 계산법', '<b>미분법</b>']],
          box: ['미분가능한 함수 f(x) 의 도함수는', 'f′(x) = ' + lim('h→0', fr('f(x + h) − f(x)', 'h'))],
          ex: ['f(x) = ' + X2 + ' 의 도함수는 f′(x) = 2x', 'x = 3 에서의 미분계수는 f′(3) = 2 × 3 = 6'],
          t: ['미분계수 f′(a) 를 구하는 식에서 수 a 자리에 문자 x 를 쓴 것이 도함수의 정의다. h 대신 Δx 를 써도 같다.',
            '함수 y = f(x) 의 도함수를 나타내는 기호는 여러 가지다.', ['f′(x),   y′,   ' + fr('dy', 'dx') + ',   ' + fr('d', 'dx') + ' f(x)'],
            fr('dy', 'dx') + ' 는 “디와이 디엑스”라고 읽는다. y 를 x 에 대하여 미분한다는 뜻의 기호이고, dy 를 dx 로 나눈다는 뜻이 아니다.',
            'x = a 에서의 미분계수 f′(a) 는 도함수 f′(x) 의 식에 x = a 를 넣은 값이다.'] },
        { k: 'walk', h: '정의로 도함수 구하기', q: '함수 f(x) = ' + X2 + ' − 3x 의 도함수를 구하고, x = 3 에서의 미분계수를 구하시오.',
          steps: [[NB('f(x + h) =') + ' ' + NB(sq('(x + h)') + ' − 3(x + h) =') + ' ' + NB(X2 + ' + 2xh + ' + H2 + ' − 3x − 3h'), 'x 자리에 x + h 를 넣고 전개한다.'],
            [NB('f(x + h) − f(x) =') + ' ' + NB('2xh + ' + H2 + ' − 3h'), 'f(x) = ' + X2 + ' − 3x 를 빼면 ' + X2 + ' 과 −3x 가 없어진다.'],
            [fr('f(x + h) − f(x)', 'h') + ' = ' + fr('2xh + ' + H2 + ' − 3h', 'h') + ' = 2x + h − 3', 'h ≠ 0 이므로 분자와 분모를 h 로 나눈다.'],
            ['f′(x) = ' + lim('h→0', '(2x + h − 3)') + ' = 2x − 3', 'h 가 0 에 한없이 가까워지면 h 만 사라진다. x 는 그대로 둔다.'],
            ['f′(3) = 2 × 3 − 3 = 3', '도함수의 식에 x = 3 을 넣는다. 곡선 y = ' + X2 + ' − 3x 위의 점 (3, 0) 에서의 접선의 기울기다.', D3W3]], a: 'f′(x) = 2x − 3,  f′(3) = 3' },
        { k: 'trap', h: '먼저 넣고 미분하는 실수', q: '함수 f(x) = ' + X2 + ' 에 대하여 f′(2) 의 값은?', f: C3DER(3, 1),
          bad: 'f(2) = 4 다. 4 는 변하지 않는 수이니 변화율이 0 이다. 그래서 f′(2) = 0 이다.',
          good: 'f′(2) 는 “f(2) 를 미분한 것”이 아니라 “도함수 f′(x) 에 x = 2 를 넣은 값”이다. f′(x) = 2x 이므로 f′(2) = 2 × 2 = 4 다.',
          t: ['그림에서 x = 2 인 점에서의 접선은 기울기가 4 인 직선이다. 기울기가 0 인 수평한 직선이 아니다.',
            '차례는 언제나 <em>먼저 미분하고, 그다음에 넣는다</em>. 먼저 넣으면 함수가 수 하나로 바뀌어 버려서 변하는 모습이 사라진다.'] }
      ] },
    // ───────── 6. 미분법 ─────────
    { id: 'rule', n: '미분법', s: '극한 없이 도함수를 구하는 규칙', ty: ['dv', 'dcoef', 'lin'], chk: ['C3.dv', 'C3.dcoef'],
      gist: { f: D3PO(2), box: [NB('n 은 2 이상의 정수,') + ' ' + NB('c, k 는 상수이고') + ' ' + NB('f(x), g(x) 가 미분가능할 때'), '(x<sup>n</sup>)′ = nx<sup>n−1</sup>,   (x)′ = 1,   (c)′ = 0', '{kf(x)}′ = kf′(x)', '{f(x) ± g(x)}′ = f′(x) ± g′(x)'],
        t: ['다항함수는 항마다 따로 미분한다. 지수를 앞으로 내려 곱하고 지수를 1 줄인다. 상수항은 0 이 된다.',
          '예를 들어 f(x) = ' + X3 + ' − 3x + 1 이면 f′(x) = 3' + X2 + ' − 3 이고, f′(2) = 3 × ' + sq('2') + ' − 3 = 9 다.'] },
      gk: {
        dcoef: { f: D3R4, box: [NB('n 은 2 이상의 정수,') + ' ' + NB('c 는 상수일 때'), '(x<sup>n</sup>)′ = nx<sup>n−1</sup>,   (x)′ = 1,   (c)′ = 0'],
          t: ['먼저 도함수를 구하고, 주어진 x 의 값을 넣어 식을 세운다. 문자 a 는 수처럼 다룬다. (ax)′ = a 다.',
            '예를 들어 f(x) = ' + X2 + ' + ax + 1 이고 f′(2) = 3 이면 f′(x) = 2x + a 이므로', ['f′(2) = 4 + a = 3,   a = −1'], '그림은 a = −1 일 때의 그래프다. x = 2 인 점에서의 접선의 기울기가 3 이다.'] },
        lin: { f: D3LIN(1), box: ['두 함수 f(x), g(x) 가 미분가능하고 k 가 상수일 때', '{kf(x)}′ = kf′(x)', '{f(x) ± g(x)}′ = f′(x) ± g′(x)'],
          t: ['실수배는 수를 그대로 두고 미분하고, 합과 차는 따로따로 미분한다. 미분계수도 같은 꼴로 계산한다. 그림에서 x = 1 일 때 ' + X2 + ' 의 기울기 2 와 x 의 기울기 1 을 더한 3 이 ' + X2 + ' + x 의 기울기다.',
            '예를 들어 f′(2) = 4, g′(2) = −2 이고 h(x) = 3f(x) + g(x) 이면 h′(x) = 3f′(x) + g′(x) 이므로', [NB('h′(2) =') + ' ' + NB('3 × 4 + (−2) = 10')]] }
      },
      cards: [
        { k: 'see', h: '거듭제곱을 미분하면',
          t0: ['네 함수 x, ' + X2 + ', ' + X3 + ', ' + X4 + ' 을 도함수의 정의 f′(x) = ' + lim('h→0', fr('f(x + h) − f(x)', 'h')) + ' 로 하나씩 미분해서 표에 모은다.'],
          f: D3POW, ctl: { k: 'tabs', o: ['x', X2, X3, X4], v: 1 },
          cap: function (v) {
            return ['y = x 이면 ' + fr('(x + h) − x', 'h') + ' = ' + fr('h', 'h') + ' = 1 이므로 y′ = 1 이다.',
              'y = ' + X2 + ' 이면 ' + fr(sq('(x + h)') + ' − ' + X2, 'h') + ' = ' + fr('2xh + ' + H2, 'h') + ' = ' + NB('2x + h 이고,') + ' h → 0 일 때 2x 에 가까워진다. y′ = 2x 다.',
              'y = ' + X3 + ' 이면 ' + NB('(x + h)<sup>3</sup> =') + ' ' + NB(X3 + ' + 3' + X2 + 'h + 3x' + H2 + ' + ' + H3) + ' 이므로 ' + NB(fr('(x + h)<sup>3</sup> − ' + X3, 'h') + ' =') + ' ' + NB('3' + X2 + ' + 3xh + ' + H2) + ' 이고, h → 0 일 때 3' + X2 + ' 에 가까워진다. y′ = 3' + X2 + ' 이다.',
              'y = ' + X4 + ' 이면 ' + NB('(x + h)<sup>4</sup> =') + ' ' + NB(X4 + ' + 4' + X3 + 'h + 6' + X2 + H2 + ' + 4x' + H3 + ' + h<sup>4</sup>') + ' 이므로 ' + NB(fr('(x + h)<sup>4</sup> − ' + X4, 'h') + ' =') + ' ' + NB('4' + X3 + ' + 6' + X2 + 'h + 4x' + H2 + ' + ' + H3) + ' 이고, h → 0 일 때 4' + X3 + ' 에 가까워진다. y′ = 4' + X3 + ' 이다.'][v];
          },
          t: ['표에서 규칙이 보인다. 지수가 앞으로 내려와 곱해지고, 지수는 1 작아진다.', '그래프는 모두 점 (1, 1) 을 지난다. 그 점에서의 접선의 기울기는 차례로 1, 2, 3, 4 로 지수와 같다.'] },
        { k: 'rule', h: 'x 의 거듭제곱과 상수의 미분', f: C3FLAT,
          box: ['y = x<sup>n</sup> 이면  y′ = nx<sup>n−1</sup>  ' + NB('(n 은 2 이상의 정수)'), 'y = x 이면  y′ = 1', 'y = c 이면  y′ = 0  ' + NB('(c 는 상수)')],
          ex: ['(x<sup>5</sup>)′ = 5' + X4, '(x<sup>10</sup>)′ = 10x<sup>9</sup>', '(16)′ = 0'],
          t: ['상수함수 y = c 의 그래프는 x축에 평행한 직선이다. 어디서나 기울기가 0 이므로 y′ = 0 이다.', '직선 y = x 는 어디서나 기울기가 1 이므로 y′ = 1 이다.'] },
        { k: 'walk', h: '왜 지수가 앞으로 내려오나', q: '함수 f(x) = ' + X3 + ' 에 대하여 f′(x) = 3' + X2 + ' 임을 도함수의 정의로 보이시오.',
          steps: [['f′(x) = ' + lim('h→0', fr('(x + h)<sup>3</sup> − ' + X3, 'h')), '도함수의 정의에 넣는다. 그림에서 두 점을 지나는 직선의 기울기가 h → 0 일 때 향하는 값이다.', D3PN],
            [NB('(x + h)<sup>3</sup> − ' + X3 + ' =') + ' ' + NB('h{' + sq('(x + h)') + ' + (x + h)x + ' + X2 + '}'), NB('a<sup>3</sup> − b<sup>3</sup> =') + ' ' + NB('(a − b)(a<sup>2</sup> + ab + b<sup>2</sup>) 에') + ' a = x + h, b = x 를 넣었다. a − b = h 다.'],
            ['f′(x) = ' + lim('h→0', '{' + sq('(x + h)') + ' + (x + h)x + ' + X2 + '}'), 'h ≠ 0 이므로 h 로 약분한다. 중괄호 안에는 항이 3개 있다.'],
            ['f′(x) = ' + NB(X2 + ' + ' + X2 + ' + ' + X2 + ' = 3' + X2), 'h → 0 이면 세 항이 모두 ' + X2 + ' 에 가까워진다. ' + X2 + ' 이 3개라서 3' + X2 + ' 이다.']], a: 'f′(x) = 3' + X2,
          ask: ['n 이 2 이상의 정수일 때 (x<sup>n</sup>)′ = nx<sup>n−1</sup> 인 까닭은?', '같은 방법으로 인수분해하면 (x + h)<sup>n</sup> − x<sup>n</sup> 은 h 와 항 n개의 합의 곱이 된다. h 로 약분하고 h → 0 으로 보내면 n개의 항이 모두 x<sup>n−1</sup> 에 가까워지므로 합은 nx<sup>n−1</sup> 이다.'] },
        { k: 'see', h: '더한 함수를 미분하면',
          t0: ['세 함수 ' + X2 + ', 3x, ' + X2 + ' + 3x 에서 x 의 값이 1 에서 1 + h 까지 변할 때의 평균변화율을 구해 나란히 놓는다.',
            [fr(sq('(1 + h)') + ' − 1', 'h') + ' = 2 + h,   ' + fr('3(1 + h) − 3', 'h') + ' = 3', fr('{' + sq('(1 + h)') + ' + 3(1 + h)} − 4', 'h') + ' = ' + fr('5h + ' + H2, 'h') + ' = 5 + h']],
          f: D3SU, ctl: { k: 'tabs', o: [X2, '3x', X2 + ' + 3x'], v: 0 },
          cap: function (v) { return ['곡선 y = ' + X2 + ' 위의 점 (1, 1) 에서의 접선의 기울기는 2 다.', '직선 y = 3x 의 기울기는 어디서나 3 이다.', '곡선 y = ' + X2 + ' + 3x 위의 점 (1, 4) 에서의 접선의 기울기는 2 + 3 = 5 다.'][v]; },
          t: ['표의 어느 h 에서나 셋째 줄은 첫째 줄과 둘째 줄의 합이다. h = 0.1 이면 2.1 + 3 = 5.1 이다. 그래서 향하는 값도 2 + 3 = 5 다.',
            '더한 함수의 변화율은 각각의 변화율을 더한 것과 같다. 그리고 3x 의 변화율 3 은 x 의 변화율 1 의 3배다.'] },
        { k: 'rule', h: '실수배 · 합 · 차의 미분법', f: D3LIN, ctl: { k: 'tabs', o: ['실수배', '합', '차'], v: 0 },
          cap: function (v) { return ['x = 1 인 점에서의 접선의 기울기가 y = ' + X2 + ' 은 2, y = 3' + X2 + ' 은 그 3배인 6 이다.', 'x = 1 인 점에서의 접선의 기울기가 y = ' + X2 + ' 은 2, y = x 는 1, y = ' + X2 + ' + x 는 그 합인 3 이다.', 'x = 1 인 점에서의 접선의 기울기가 y = ' + X2 + ' 은 2, y = x 는 1, y = ' + X2 + ' − x 는 그 차인 1 이다.'][v]; },
          box: ['두 함수 f(x), g(x) 가 미분가능할 때', '{kf(x)}′ = kf′(x)  ' + NB('(k 는 상수)'), '{f(x) + g(x)}′ = f′(x) + g′(x)', '{f(x) − g(x)}′ = f′(x) − g′(x)'],
          ex: ['(3' + X2 + ')′ = 3 × 2x = 6x', '(' + X3 + ' + ' + X2 + ')′ = 3' + X2 + ' + 2x', '(' + X3 + ' − 5x)′ = 3' + X2 + ' − 5'],
          t: ['실수배는 수를 그대로 두고 미분하고, 합과 차는 항마다 따로 미분한다. 도함수도 극한값이므로 극한의 실수배, 합, 차의 성질이 그대로 옮겨 온 것이다.', '셋 이상의 함수를 더하거나 뺀 경우에도 같은 방법으로 항마다 미분한다. 다항함수는 모든 실수 x 에서 미분가능하므로 언제나 이렇게 미분할 수 있다.'],
          ask: ['미분가능한 두 함수 f(x), g(x) 에 대하여 f′(2) = 4, g′(2) = −2 일 때, 함수 h(x) = 3f(x) + g(x) 의 x = 2 에서의 미분계수는?', 'h′(x) = 3f′(x) + g′(x) 이므로 h′(2) = 3 × 4 + (−2) = 10 이다.'] },
        { k: 'walk', h: '다항함수 미분하기', q: '함수 f(x) = ' + X3 + ' − 3x + 1 에 대하여 f′(2) 의 값을 구하시오.',
          steps: [['f′(x) = (' + X3 + ')′ − (3x)′ + (1)′', '합과 차는 항마다 따로 미분한다.'],
            ['(' + X3 + ')′ = 3' + X2, '지수 3 을 앞으로 내려 곱하고 지수를 1 줄인다.'],
            ['(3x)′ = 3 × (x)′ = 3 × 1 = 3', '실수배는 수 3 을 그대로 두고 x 만 미분한다.'],
            ['(1)′ = 0', '상수는 미분하면 0 이다.'],
            ['f′(x) = 3' + X2 + ' − 3', ''],
            ['f′(2) = 3 × ' + sq('2') + ' − 3 = 12 − 3 = 9', '도함수의 식에 x = 2 를 넣는다. 곡선 위의 점 (2, 3) 에서의 접선의 기울기다.', D3R3]], a: '9' },
        { k: 'walk', h: '미분계수로 계수 정하기', q: '함수 f(x) = ' + X2 + ' + ax + 1 에 대하여 f′(2) = 3 일 때, 상수 a 의 값을 구하시오.',
          steps: [['f′(x) = 2x + a', '(' + X2 + ')′ = 2x, (ax)′ = a × 1 = a, (1)′ = 0 이다. 문자 a 는 수처럼 다룬다.'],
            ['f′(2) = 2 × 2 + a = 4 + a', '도함수의 식에 x = 2 를 넣는다.'],
            ['4 + a = 3 이므로 a = −1', 'f′(2) = 3 이라는 조건을 쓴다. 곡선 y = ' + X2 + ' − x + 1 위의 점 (2, 3) 에서의 접선의 기울기가 3 이다.', D3R4]], a: '−1' },
        { k: 'trap', h: '상수항을 그대로 남기는 실수', q: '함수 y = ' + X2 + ' + 2 를 미분하면?', f: C3SHIFT,
          bad: X2 + ' 을 미분하면 2x 이고, 뒤의 2 는 그대로 둔다. y′ = 2x + 2 다.',
          good: '상수 2 도 미분해야 한다. (2)′ = 0 이므로 y′ = 2x + 0 = 2x 다.',
          t: ['곡선 y = ' + X2 + ' + 2 는 곡선 y = ' + X2 + ' 을 위로 2 만큼 옮긴 것이다. 위로 옮겨도 가파른 정도는 그대로다. 그림에서 x = 1 인 점에서의 접선의 기울기는 두 곡선 모두 2 다.',
            '더해진 상수는 그래프를 y축의 방향으로 평행이동할 뿐, 접선의 기울기는 바꾸지 않는다. 그래서 미분하면 사라진다.'] }
      ] },
    // ───────── 7. 도함수로 조건 풀기 ─────────
    { id: 'use', n: '도함수로 조건 풀기', s: '미분계수 조건을 식으로 옮긴다', ty: ['coef', 'avgeq', 'diffab', 'par2', 'sum10'], chk: ['C3.coef', 'C3.avgeq'],
      gist: { f: D3U1, t: ['미분계수가 조건으로 주어지면 먼저 도함수를 구하고, 조건의 x 의 값을 넣어 식을 세운다. 식이 2개이면 연립해서 푼다.',
        '예를 들어 f(x) = ' + X3 + ' + a' + X2 + ' + bx 이면 f′(x) = 3' + X2 + ' + 2ax + b 다. f′(1) = 7, f′(−1) = −1 이면', ['3 + 2a + b = 7', '3 − 2a + b = −1'],
        '두 식을 더하면 6 + 2b = 6 이므로 b = 0 이고, 이때 a = 2 다. 그러면 f(1) = 1 + a + b = 3 이다. 그림은 이 함수 y = ' + X3 + ' + 2' + X2 + ' 의 그래프다.'] },
      gk: {
        avgeq: { f: C3DOWN(1),
          t: ['평균변화율은 두 점을 지나는 직선의 기울기, 미분계수는 접선의 기울기다. 둘이 같다는 것은 접선이 그 직선과 <em>평행하다</em>는 뜻이다.',
            '예를 들어 f(x) = ' + X2 + ' − 2x 에서 x 의 값이 −1 에서 2 까지 변할 때의 평균변화율은 ' + fr('0 − 3', '2 − (−1)') + ' = −1 이다. f′(x) = 2x − 2 이므로 2c − 2 = −1 에서 c = ' + fr('1', '2') + ' 이다.'] },
        diffab: { f: C3JOIN2,
          t: ['x = 1 에서 미분가능하려면 2가지가 모두 맞아야 한다.', ['<span style="margin-right:.4em">①</span>x = 1 에서 연속이다', '<span style="margin-right:.4em">②</span>x = 1 에서 양쪽의 기울기가 같다'],
            '예를 들어 f(x) 가 x &lt; 1 에서 ' + X2 + ' + 2x, x ≥ 1 에서 ax + b 이면 ①에서 1 + 2 = a + b 다.',
            '②에서 (' + X2 + ' + 2x)′ = 2x + 2 에 x = 1 을 넣은 값 4 와 (ax + b)′ = a 가 같아야 하므로 a = 4 이고, 이때 b = −1 이다.'] }
      },
      cards: [
        { k: 'walk', h: '조건 2개로 계수 2개 정하기', q: '두 상수 a, b 에 대하여 함수 f(x) = ' + X3 + ' + a' + X2 + ' + bx 가 f′(1) = 7, f′(−1) = −1 을 만족시킬 때, f(1) 의 값을 구하시오.',
          steps: [['f′(x) = 3' + X2 + ' + 2ax + b', '항마다 미분한다. (a' + X2 + ')′ = a × 2x = 2ax, (bx)′ = b 다.'],
            ['f′(1) = 3 + 2a + b = 7 이므로 2a + b = 4', '도함수의 식에 x = 1 을 넣는다.'],
            [NB('f′(−1) =') + ' ' + NB('3 − 2a + b = −1 이므로') + ' ' + NB('−2a + b = −4'), 'x = −1 을 넣는다. 3 × ' + sq('(−1)') + ' = 3, 2a × (−1) = −2a 다.'],
            ['두 식을 더하면 2b = 0 이므로 b = 0', '2a 와 −2a 가 없어진다.'],
            ['2a + b = 4 에 b = 0 을 넣으면 a = 2', ''],
            ['f(x) = ' + X3 + ' + 2' + X2 + ' 이므로 f(1) = 1 + 2 = 3', '구한 a, b 를 f(x) 에 넣고 x = 1 을 넣는다. 그래프에서 x좌표가 1, −1 인 점에서의 접선의 기울기가 7, −1 이다.', D3U1]], a: '3' },
        { k: 'walk', h: '평균변화율과 미분계수가 같아지는 곳', q: '함수 f(x) = ' + X2 + ' − 2x 에서 x 의 값이 −1 에서 2 까지 변할 때의 평균변화율과 x = c 에서의 미분계수가 같을 때, 상수 c 의 값을 구하시오.',
          steps: [['f(−1) = 1 + 2 = 3,  f(2) = 4 − 4 = 0', '구간의 양 끝에서 함숫값을 구한다.'],
            ['평균변화율은 ' + fr('f(2) − f(−1)', '2 − (−1)') + ' = ' + fr('0 − 3', '3') + ' = −1', ''],
            ['f′(x) = 2x − 2 이므로 f′(c) = 2c − 2', '미분법으로 도함수를 구하고 x = c 를 넣는다.'],
            ['2c − 2 = −1 이므로 c = ' + fr('1', '2'), UP('그림에서 x좌표가 ') + fr('1', '2') + UP(' 인 점에서의 접선은 두 점 A, B 를 지나는 직선과 평행하다. 기울기가 −1 로 같기 때문이다.'), C3DOWN(1)]], a: fr('1', '2') },
        { k: 'see', h: '이차함수에서는 구간의 한가운데',
          t0: ['함수 f(x) = ' + X2 + UP(' 에서 구간의 양 끝을 나타내는 두 점 A, B 를 지나는 직선과, 그 직선에 평행한 접선을 그린다. 접점의 x좌표가 어디인지 본다.')],
          f: D3MID, ctl: { k: 'tabs', o: ['−1 에서 2', '0 에서 2', '−2 에서 0'], v: 0 },
          cap: function (v) {
            return ['평균변화율은 ' + NB(fr('4 − 1', '2 − (−1)') + ' = 1 이고,') + ' f′(c) = 2c = 1 에서 ' + NB('c = ' + fr('1', '2') + ' 이다.') + ' −1 과 2 의 한가운데다.',
              '평균변화율은 ' + NB(fr('4 − 0', '2 − 0') + ' = 2 이고,') + ' f′(c) = 2c = 2 에서 c = 1 이다. 0 과 2 의 한가운데다.',
              '평균변화율은 ' + NB(fr('0 − 4', '0 − (−2)') + ' = −2 이고,') + ' f′(c) = 2c = −2 에서 c = −1 이다. −2 와 0 의 한가운데다.'][v];
          },
          t: ['이차함수 f(x) = p' + X2 + ' + qx + r ' + NB('(p ≠ 0)') + ' 에서 x 의 값이 a 에서 b 까지 변할 때의 평균변화율은 p(a + b) + q 이고, f′(c) = 2pc + q 다. 둘이 같으면', ['c = ' + fr('a + b', '2')],
            '이차함수일 때만 쓸 수 있다. 삼차함수에서는 한가운데가 아닐 수 있으므로 두 값을 각각 구해 식을 세운다.'] },
        { k: 'walk', h: '미분가능하도록 상수 정하기', q: '함수 f(x) = ' + NB(cases([[X2 + ' + 2x', '(x &lt; 1)'], ['ax + b', '(x ≥ 1)']]) + ' 가') + ' x = 1 에서 미분가능할 때, ab 의 값을 구하시오.',
          steps: [['x = 1 에서 연속이어야 하므로 1 + 2 = a + b', '미분가능하면 연속이다. x = 1 을 두 식에 넣은 값이 같아야 한다.'],
            [lim('x→1−', DX('1')) + ' = ' + lim('x→1−', fr(X2 + ' + 2x − 3', 'x − 1')) + ' = ' + NB(lim('x→1−', '(x + 3)') + ' = 4'), 'x &lt; 1 에서 f(x) = ' + X2 + ' + 2x 이고 f(1) = a + b = 3 이다. ' + X2 + ' + 2x − 3 = (x − 1)(x + 3) 으로 인수분해한다.'],
            [lim('x→1+', DX('1')) + ' = ' + lim('x→1+', fr('(ax + b) − (a + b)', 'x − 1')) + ' = a', 'x &gt; 1 에서 f(x) = ax + b 다. 분자는 a(x − 1) 이다.'],
            ['f′(1) 이 존재하려면 두 값이 같아야 하므로 a = 4', '왼쪽 식을 미분한 2x + 2 에 x = 1 을 넣어도 4 가 나온다. 양쪽 식을 각각 미분해 x = 1 을 넣은 값을 맞추면 빠르다.'],
            ['a + b = 3 에 a = 4 를 넣으면 b = −1', ''],
            ['ab = 4 × (−1) = −4', '직선 y = 4x − 1 이 곡선 y = ' + X2 + ' + 2x 에 점 (1, 3) 에서 매끄럽게 이어진다.', C3JOIN2]], a: '−4' },
        { k: 'walk', h: '양쪽이 모두 곡선일 때', q: '함수 f(x) = ' + NB(cases([[X3 + ' + ax', '(x &lt; 1)'], ['b' + X2 + ' + 1', '(x ≥ 1)']]) + ' 이') + ' 실수 전체의 집합에서 미분가능할 때, 상수 a, b 의 값을 구하시오.',
          steps: [['x = 1 에서 연속이어야 하므로 1 + a = b + 1', 'x &lt; 1, x &gt; 1 에서는 다항함수라 미분가능하다. x = 1 에서만 따지면 된다. 미분가능하면 연속이므로 연속부터 맞춘다.'],
            [NB('x &lt; 1 에서 f′(x) = 3' + X2 + ' + a,') + ' ' + NB('x &gt; 1 에서 f′(x) = 2bx'), '두 식을 각각 미분한다. x = 1 에서 이어져 있으면 여기에 x = 1 을 넣은 값이 양쪽에서 잰 기울기다.'],
            ['x = 1 에서 두 값이 같아야 하므로 3 + a = 2b', ''],
            ['a = b 이므로 3 + b = 2b, b = 3, a = 3', '1 + a = b + 1 을 정리하면 a = b 다.'],
            ['x = 1 에서 양쪽의 값은 4, 양쪽의 기울기는 6 이다.', '1 + 3 = 3 + 1 = 4 이고 3 + 3 = 2 × 3 = 6 이다. 두 곡선이 점 (1, 4) 에서 매끄럽게 이어진다.', D3J3]], a: 'a = 3, b = 3' },
        { k: 'walk', h: 'f(x) 와 f′(x) 가 함께 있는 식', q: '다항함수 f(x) 가 모든 실수 x 에 대하여 ' + NB('f(x) + xf′(x) =') + ' ' + NB('3' + X2 + ' − 4x + 2 를') + ' 만족시킬 때, f(x) 를 구하시오.',
          steps: [['f(x) 의 최고차항을 cx<sup>n</sup> 이라 하자. ' + NB('(c ≠ 0, n 은 자연수)'), 'f(x) 가 상수함수이면 좌변도 상수가 되어 우변과 같을 수 없다. 그래서 차수는 1 이상이다.'],
            ['f(x) + xf′(x) 의 최고차항은 c(n + 1)x<sup>n</sup>', 'xf′(x) 의 최고차항은 x × cnx<sup>n−1</sup> = cnx<sup>n</sup> 이다. cx<sup>n</sup> 과 더하면 c(n + 1)x<sup>n</sup> 이다.'],
            ['우변의 최고차항 3' + X2 + ' 과 같으므로 n = 2, c = 1', 'n = 2 이면 c × 3 = 3 이다. 차수부터 정하고 계수를 견준다.'],
            [NB('f(x) = ' + X2 + ' + px + q 라 하면') + ' ' + NB('f(x) + xf′(x) =') + ' ' + NB('3' + X2 + ' + 2px + q'), 'f′(x) = 2x + p 이므로 xf′(x) = 2' + X2 + ' + px 다.'],
            ['2p = −4, q = 2 이므로 p = −2, q = 2', '모든 실수 x 에 대하여 성립하므로 양변의 계수가 서로 같다. 구한 함수의 그래프는 그림과 같다.', D3ID]], a: 'f(x) = ' + X2 + ' − 2x + 2' },
        { k: 'trap', h: '기울기만 맞으면 미분가능하다?', q: '함수 f(x) = ' + NB(cases([[X2, '(x &lt; 1)'], ['2x + 1', '(x ≥ 1)']]) + ' 은') + ' x = 1 에서 미분가능한가?', f: C3JUMP,
          bad: 'x &lt; 1 에서 (' + X2 + ')′ = 2x 이고 x = 1 을 넣으면 2 다. x &gt; 1 에서 (2x + 1)′ = 2 다. 양쪽의 기울기가 2 로 같으니 미분가능하다.',
          good: '먼저 연속인지 본다. x → 1− 일 때 f(x) → 1 인데 f(1) = 3 이다. x = 1 에서 그래프가 끊겨 있으므로 연속이 아니다. 연속이 아니면 미분가능하지 않다.',
          t: ['양쪽 식을 각각 미분해 기울기를 맞추는 방법은 그래프가 이어져 있을 때만 쓸 수 있다. 미분가능한지 확인하는 차례는 언제나 <em>먼저 연속, 그다음 기울기</em>다.',
            '정의로 확인해도 같다. x → 1− 일 때 ' + DX('1') + ' = ' + fr(X2 + ' − 3', 'x − 1') + ' 의 분자는 −2 에, 분모는 0 에 가까워진다. 그래서 이 극한값은 존재하지 않는다.'] }
      ] },
    // ───────── 8. 곱의 미분법 ─────────
    { id: 'prod', n: '곱의 미분법', s: '한쪽씩 번갈아 미분해서 더한다', ty: ['prod', 'gprod', 'prod3'], chk: ['C3.prod', 'C3.gprod'],
      gist: { f: ['c3rule'], box: ['두 함수 f(x), g(x) 가 미분가능할 때', '{f(x)g(x)}′ = f′(x)g(x) + f(x)g′(x)'],
        t: ['곱은 따로 미분해서 곱하면 안 된다. <em>앞의 것만 미분한 것</em>과 <em>뒤의 것만 미분한 것</em>을 더한다.',
          '예를 들어 f(x) = (' + X2 + ' + 1)(2x − 3) 이면', [NB('f′(x) =') + ' ' + NB('2x(2x − 3) + (' + X2 + ' + 1) × 2')], '전개하지 않고 x = 1 을 바로 넣으면', [NB('f′(1) =') + ' ' + NB('2 × (−1) + 2 × 2 = 2')]] },
      gk: {
        gprod: { f: C3GP,
          t: ['g(x) = xf(x) 는 x 와 f(x) 의 곱이다. (x)′ = 1 이므로 곱의 미분법으로 미분하면', ['g′(x) = f(x) + xf′(x)'],
            UP('그림에서 f(2) 는 점 A 의 y좌표로, f′(2) 는 접선 l 의 기울기로 읽는다. A(2, 2), B(4, 0) 이면 f(2) = 2, f′(2) = ') + fr('0 − 2', '4 − 2') + ' = −1 이므로', ['g′(2) = 2 + 2 × (−1) = 0']] }
      },
      cards: [
        { k: 'hook', h: '곱은 따로 미분해서 곱하면 안 된다',
          t0: ['합 f(x) + g(x) 는 따로 미분해서 더하면 된다. 그러면 곱 f(x)g(x) 도 따로 미분해서 곱하면 될까? ' + X2 + ' × ' + X3 + ' 으로 확인해 본다.',
            X2 + ' × ' + X3 + ' 은 보통 x<sup>5</sup> 으로 정리해서 쓴다. 여기서는 답을 미리 알 수 있는 곱으로 확인하려고 일부러 곱의 꼴로 두었다.',
            [X2 + ' × ' + X3 + ' = x<sup>5</sup> 이므로  (' + X2 + ' × ' + X3 + ')′ = (x<sup>5</sup>)′ = 5' + X4, '따로 미분해서 곱하면  (' + X2 + ')′ × (' + X3 + ')′ = 2x × 3' + X2 + ' = 6' + X3]],
          f: D3X5,
          t: ['5' + X4 + ' 과 6' + X3 + ' 은 서로 다른 함수다. 표처럼 x = 1 만 넣어 봐도 5 와 6 으로 다르다. 그래프에서 점 (1, 1) 에서의 접선의 기울기는 5 다.', '곱에는 다른 규칙이 필요하다.'] },
        { k: 'see', h: '직사각형의 넓이로 보면', f: ['c3rect'],
          t0: ['가로가 f(x), 세로가 g(x) 인 직사각형의 넓이는 f(x)g(x) 다. x 의 값이 h 만큼 변해 가로가 f(x + h), 세로가 g(x + h) 가 되면, 넓이는 그림의 두 띠만큼 변한다. 그림은 두 변이 모두 길어지는 경우다.'],
          t: [['<span style="margin-right:.4em">①</span>오른쪽 띠  {f(x + h) − f(x)} × g(x + h)', '<span style="margin-right:.4em">②</span>위쪽 띠  f(x) × {g(x + h) − g(x)}'],
            '전개해 보면 f(x + h)g(x + h) − f(x)g(x) 는 ①과 ②의 합과 같다. 그래서 길이가 아니라 함숫값으로 보면 값이 줄어들거나 음수일 때에도 성립한다. 이 합을 h 로 나누고 h → 0 으로 보낸다.',
            [NB(fr('f(x + h) − f(x)', 'h') + ' × g(x + h) →') + ' ' + NB('f′(x)g(x)'), NB('f(x) × ' + fr('g(x + h) − g(x)', 'h') + ' →') + ' ' + NB('f(x)g′(x)')],
            '미분가능한 함수는 연속이므로 h → 0 일 때 g(x + h) → g(x) 다. 그래서 넓이 f(x)g(x) 의 변화율은 f′(x)g(x) + f(x)g′(x) 다. 한쪽이 변하는 동안 다른 쪽은 그대로 곱해져 있다.'] },
        { k: 'rule', h: '곱의 미분법', f: ['c3rule'], cap: '직사각형의 넓이 f(x)g(x) 가 변하는 빠르기는 가로만 변할 때와 세로만 변할 때의 합이다.',
          box: ['두 함수 f(x), g(x) 가 미분가능할 때', '{f(x)g(x)}′ = f′(x)g(x) + f(x)g′(x)'],
          ex: [NB('(' + X2 + ' × ' + X3 + ')′ =') + ' ' + NB('2x × ' + X3 + ' + ' + X2 + ' × 3' + X2 + ' =') + ' ' + NB('2' + X4 + ' + 3' + X4 + ' = 5' + X4), NB('{(x + 1)(' + X2 + ' + 2)}′ =') + ' ' + NB('1 × (' + X2 + ' + 2) + (x + 1) × 2x =') + ' ' + NB('3' + X2 + ' + 2x + 2')],
          t: ['쉽게 말하면 이렇다.', ['(앞 × 뒤)′ = (앞)′ × 뒤 + 앞 × (뒤)′'],
            '첫째 예는 규칙이 맞는지 확인하려고 일부러 곱의 꼴로 둔 것이다. ' + X2 + ' × ' + X3 + ' = x<sup>5</sup> 을 바로 미분한 5' + X4 + ' 과 같은 결과가 나왔다.'] },
        { k: 'walk', h: '곱의 꼴 미분하기', q: '함수 y = (x + 1)(' + X2 + ' − x − 2) 를 미분하시오.',
          steps: [[NB('y′ = (x + 1)′(' + X2 + ' − x − 2) +') + ' ' + NB('(x + 1)(' + X2 + ' − x − 2)′'), '앞의 것만 미분한 것과 뒤의 것만 미분한 것을 더한다.'],
            ['(x + 1)′ = 1,  (' + X2 + ' − x − 2)′ = 2x − 1', '각각을 항마다 미분한다.'],
            [NB('y′ = (' + X2 + ' − x − 2) +') + ' ' + NB('(x + 1)(2x − 1)'), ''],
            [NB('y′ = ' + X2 + ' − x − 2 + 2' + X2 + ' + x − 1 =') + ' ' + NB('3' + X2 + ' − 3'), '먼저 전개한 뒤 미분해도 같다. y = ' + X3 + ' − 3x − 2 이므로 y′ = 3' + X2 + ' − 3 이다.'],
            ['y′ = 3(x + 1)(x − 1)', '인수분해해 두면 y′ = 0 이 되는 x 의 값 −1 과 1 이 바로 보인다. 그래프에서 그 두 점에서의 접선은 x축에 평행하다.', D3P1]], a: 'y′ = 3' + X2 + ' − 3' },
        { k: 'walk', h: '곱의 꼴에서 미분계수 구하기', q: '함수 f(x) = (' + X2 + ' + 1)(2x − 3) 에 대하여 f′(1) 의 값을 구하시오.',
          steps: [['(' + X2 + ' + 1)′ = 2x,  (2x − 3)′ = 2', '앞의 것과 뒤의 것을 각각 미분해 둔다.'],
            [NB('f′(x) = 2x(2x − 3) +') + ' ' + NB('(' + X2 + ' + 1) × 2'), '곱의 미분법에 넣는다.'],
            [NB('f′(1) =') + ' ' + NB('2 × 1 × (2 − 3) + (1 + 1) × 2'), '전개하지 않고 x = 1 을 바로 넣는다.'],
            ['f′(1) = −2 + 4 = 2', '곡선 y = f(x) 위의 점 (1, −2) 에서의 접선의 기울기다.', D3P2]], a: '2' },
        { k: 'walk', h: '그래프에서 읽은 값으로 곱의 미분', q: UP('미분가능한 함수 f(x) 에 대하여 그림과 같이 곡선 y = f(x) 위의 점 A 에서의 접선 l 이 점 B 를 지난다. 함수 g(x) = xf(x) 에 대하여 g′(2) 의 값은?'), f: C3GP,
          steps: [[NB('g′(x) = (x)′f(x) + xf′(x) =') + ' ' + NB('f(x) + xf′(x)'), '곱의 미분법이다. (x)′ = 1 이다.'],
            ['g′(2) = f(2) + 2f′(2)', 'x = 2 를 넣는다. f(2) 와 f′(2) 를 그림에서 읽으면 된다.'],
            ['f(2) = 2', UP('점 A(2, 2) 가 곡선 y = f(x) 위에 있다.')],
            ['f′(2) = ' + fr('0 − 2', '4 − 2') + ' = −1', UP('f′(2) 는 점 A 에서의 접선 l 의 기울기다. 직선 l 은 두 점 A(2, 2), B(4, 0) 을 지난다.')],
            ['g′(2) = 2 + 2 × (−1) = 0', '']], a: '0' },
        { k: 'rule', h: '식의 거듭제곱 미분하기', f: D3PW, cap: '두 곡선은 모두 점 (1, 1) 을 지난다. 그 점에서의 접선의 기울기는 3 과 6 이다.',
          box: ['함수 f(x) 가 미분가능하고 n 이 2 이상의 정수일 때', NB('[{f(x)}<sup>n</sup>]′ =') + ' ' + NB('n{f(x)}<sup>n−1</sup>f′(x)')],
          ex: [NB('{(2x − 1)<sup>3</sup>}′ =') + ' ' + NB('3' + sq('(2x − 1)') + ' × 2 =') + ' ' + NB('6' + sq('(2x − 1)'))],
          t: ['{f(x)}<sup>2</sup> 은 f(x) × f(x) 다. 곱의 미분법으로 미분하면', [NB('f′(x)f(x) + f(x)f′(x) =') + ' ' + NB('2f(x)f′(x)')], '{f(x)}<sup>3</sup> 은 {f(x)}<sup>2</sup> × f(x) 이므로 한 번 더 쓰면', [NB('2f(x)f′(x) × f(x) + {f(x)}<sup>2</sup> × f′(x) =') + ' ' + NB('3{f(x)}<sup>2</sup>f′(x)')],
            '그림에서 y = (2x − 1)<sup>3</sup> 은 괄호 안의 값이 x 보다 2배 빠르게 변한다. 그래서 y = ' + X3 + ' 의 기울기 3 에 (2x − 1)′ = 2 를 한 번 더 곱한 6 이 된다.'],
          ask: ['함수 y = ' + sq('(3x + 1)') + ' 을 미분하면?', NB('y′ = 2(3x + 1) × 3 =') + ' ' + NB('6(3x + 1) 이다.')] },
        { k: 'walk', h: '세 함수의 곱', q: '함수 ' + NB('f(x) =') + ' ' + NB('(x − 2)(x + 1)(x − 1) 에') + ' 대하여 f′(2) 의 값을 구하시오.',
          steps: [[NB('f′(x) = (x + 1)(x − 1) +') + ' ' + NB('(x − 2)(x − 1) +') + ' ' + NB('(x − 2)(x + 1)'), '셋 중 하나씩만 미분하고 나머지는 그대로 곱해서 더한다. x − 2, x + 1, x − 1 을 미분하면 모두 1 이다.'],
            ['f′(2) = 3 × 1 + 0 + 0 = 3', 'x = 2 를 넣으면 x − 2 가 남아 있는 항은 0 이 된다. 한 항만 계산하면 된다.', D3P3]], a: '3',
          ask: ['왜 하나씩만 미분해서 더할까?', '세 함수 f(x), g(x), h(x) 가 미분가능할 때 곱의 미분법을 2번 쓰면 ' + NB('{f(x)g(x)h(x)}′ =') + ' ' + NB('f′(x)g(x)h(x) +') + ' ' + NB('f(x)g′(x)h(x) +') + ' ' + NB('f(x)g(x)h′(x) 다.')] },
        { k: 'trap', h: '제곱을 미분하는 실수', q: '함수 y = ' + sq('(' + X2 + ' + 1)') + ' 을 미분하면?', f: D3BAD,
          cap: '바른 도함수 4' + X3 + ' + 4x 와 잘못 구한 식 2(' + X2 + ' + 1) 의 값은 다르다. x = 1 인 점에서의 접선의 기울기는 8 이다.',
          bad: '(' + X2 + ')′ = 2x 처럼 지수 2 를 앞으로 내리면 된다. y′ = 2(' + X2 + ' + 1) 이다.',
          good: '(x<sup>n</sup>)′ = nx<sup>n−1</sup> 은 x 의 거듭제곱일 때만 ' + NB('쓸 수 있다.') + ' ' + GL(sq('(' + X2 + ' + 1)') + ' 은') + ' ' + GL('(' + X2 + ' + 1)(' + X2 + ' + 1) 이므로') + ' 곱의 미분법을 쓴다. ' + NB('y′ =') + ' ' + GL('2x(' + X2 + ' + 1) + (' + X2 + ' + 1) × 2x =') + ' ' + NB('4x(' + X2 + ' + 1) 이다.'),
          t: ['전개해서 확인해 보자. y = ' + X4 + ' + 2' + X2 + ' + 1 이므로 y′ = 4' + X3 + ' + 4x 다. 4x(' + X2 + ' + 1) 을 ' + NB('전개한 것과 같다.'),
            '괄호 안이 x 하나가 아닐 때는 지수만 내리면 ' + NB('안 된다.') + ' 전개하거나 곱의 미분법을 쓰고, 지수를 내릴 때는 괄호 안을 미분한 2x 를 한 번 더 곱한다.'] }
      ] },
    // ───────── 10. 나누어떨어짐과 미분 ─────────
    { id: 'div', n: '나누어떨어짐과 미분', s: 'x축에 닿는 곳에서는 기울기도 0', ty: [], chk: [],
      gist: { f: D3TA, box: ['다항식 f(x) 가 ' + sq('(x − a)') + ' 으로 나누어떨어질 때', 'f(a) = 0,   f′(a) = 0', '거꾸로 f(a) = 0, f′(a) = 0 이면 나누어떨어진다.'],
        t: ['그래프로 보면 y = f(x) 의 그래프가 x = a 인 점에서 x축에 <em>접한다</em>는 뜻이다.',
          '예를 들어 f(x) = ' + X3 + ' − 3x + 2 는 f(1) = 0 이고, f′(x) = 3' + X2 + ' − 3 에서 f′(1) = 0 이다. 그래서 ' + sq('(x − 1)') + ' 으로 나누어떨어진다. 실제로 f(x) = ' + sq('(x − 1)') + '(x + 2) 다.'] },
      cards: [
        { k: 'see', h: '닿는 곳과 지나가는 곳',
          t0: ['함수 f(x) = ' + sq('(x − 1)') + '(x + 2) 의 그래프는 x축과 두 점에서 만난다. 두 점에서의 접선을 견준다.'],
          f: D3TC, ctl: { k: 'tabs', o: ['x = 1', 'x = −2'], v: 0 },
          cap: function (v) { return v ? 'x = −2 에서는 그래프가 x축을 지나간다. f(−2) = 0 이지만 접선의 기울기는 9 다.' : 'x = 1 에서는 그래프가 x축에 닿았다가 되돌아간다. f(1) = 0 이고 접선이 x축이므로 f′(1) = 0 이다.'; },
          t: ['f(x) = ' + X3 + ' − 3x + 2 이므로 f′(x) = 3' + X2 + ' − 3 이다. f′(1) = 0, f′(−2) = 12 − 3 = 9 로 그림과 맞다.',
            '식에서는 x − 1 이 2번, x + 2 가 1번 곱해져 있다. <em>2번 곱해진 인수</em>가 있는 곳에서 그래프가 x축에 접한다.'] },
        { k: 'rule', h: sq('(x − a)') + ' 으로 나누어떨어질 조건', f: D3TA,
          box: ['다항식 f(x) 가 ' + sq('(x − a)') + ' 으로 나누어떨어지면', 'f(a) = 0,   f′(a) = 0', '거꾸로 f(a) = 0, f′(a) = 0 이면 다항식 f(x) 는 ' + sq('(x − a)') + ' 으로 나누어떨어진다.'],
          ex: ['f(x) = ' + X3 + ' − 3x + 2 는 f(1) = 0, f′(1) = 0 이다.', '그래서 ' + sq('(x − 1)') + ' 으로 나누어떨어진다.'],
          t: ['x − a 로 나누어떨어질 조건은 f(a) = 0 하나다. ' + sq('(x − a)') + ' 으로 나누어떨어지려면 f′(a) = 0 이라는 조건이 하나 더 붙는다.'] },
        { k: 'walk', h: '왜 두 조건이 필요한가', q: '다항식 f(x) 가 ' + sq('(x − a)') + ' 으로 나누어떨어질 조건이 f(a) = 0, f′(a) = 0 임을 보이시오.',
          steps: [[NB('f(x) = ' + sq('(x − a)') + '<i>Q</i>(x) + px + q'), '이차식으로 나누었으므로 나머지는 일차 이하의 식이다. 몫을 <i>Q</i>(x), 나머지를 px + q 라 했다.'],
            [NB('f′(x) = 2(x − a)<i>Q</i>(x) +') + ' ' + NB(sq('(x − a)') + '<i>Q</i>′(x) + p'), '양변을 미분한다. ' + sq('(x − a)') + '<i>Q</i>(x) 에는 곱의 미분법을 쓴다. ' + sq('(x − a)') + ' 을 미분하면 2(x − a) 다.'],
            ['f(a) = pa + q,  f′(a) = p', 'x = a 를 넣으면 x − a 가 있는 항은 모두 0 이 된다.'],
            [NB('나누어떨어진다는 것은') + ' ' + NB('p = 0, q = 0 이라는 뜻이다.'), 'p = 0, q = 0 이면 f(a) = 0, f′(a) = 0 이다. 거꾸로 f(a) = 0, f′(a) = 0 이면 p = 0 이고 q = −pa = 0 이다.', D3TA]], a: 'f(a) = 0, f′(a) = 0' },
        { k: 'walk', h: '나누어떨어지도록 상수 정하기', q: '다항식 ' + X3 + ' + a' + X2 + ' + b 가 ' + sq('(x − 2)') + ' 으로 나누어떨어질 때, 상수 a, b 의 값을 구하시오.',
          steps: [['f(x) = ' + X3 + ' + a' + X2 + ' + b 라 하면 f′(x) = 3' + X2 + ' + 2ax', ''],
            ['f′(2) = 12 + 4a = 0 이므로 a = −3', '문자가 하나만 남는 식부터 푼다.'],
            ['f(2) = 8 + 4a + b = 0 에 a = −3 을 넣으면 b = 4', '8 − 12 + b = 0 이다.'],
            [NB('f(x) = ' + X3 + ' − 3' + X2 + ' + 4 =') + ' ' + NB(sq('(x − 2)') + '(x + 1)'), '전개해 보면 맞다. 그래프는 x = 2 인 점에서 x축에 접한다.', D3TQ]], a: 'a = −3, b = 4' },
        { k: 'walk', h: '나머지 구하기', q: '다항식 x<sup>10</sup> − 4x + 5 를 ' + sq('(x − 1)') + ' 으로 나누었을 때의 나머지를 구하시오.',
          steps: [[NB('f(x) = x<sup>10</sup> − 4x + 5 =') + ' ' + NB(sq('(x − 1)') + '<i>Q</i>(x) + px + q'), '이차식으로 나누었으므로 나머지를 px + q 로 놓는다. <i>Q</i>(x) 는 몫이다.'],
            ['f′(x) = 10x<sup>9</sup> − 4 이고 f′(1) = p 이므로 p = 6', '오른쪽 식을 미분하고 x = 1 을 넣으면 x − 1 이 있는 항은 0 이 되고 p 만 남는다. f′(1) = 10 − 4 = 6 이다.'],
            ['f(1) = p + q = 2 이므로 q = −4', 'f(1) = 1 − 4 + 5 = 2 다.'],
            ['나머지는 6x − 4', '직선 y = 6x − 4 는 곡선 y = f(x) 위의 점 (1, 2) 에서의 접선이기도 하다. 점 (1, 2) 를 지나고 기울기가 f′(1) = 6 이기 때문이다.', D3RM]], a: '6x − 4' },
        { k: 'walk', h: '두 그래프 가운데 위쪽을 따라가는 함수', q: '함수 ' + NB('f(x) = ' + X3 + ' − 6' + X2 + ' + 9x − 8') + ' 과 실수 m 에 대하여 함수 g(x) = ' + NB(cases([['f(x)', '(f(x) ≥ mx)'], ['mx', '(f(x) &lt; mx)']]) + ' 가') + ' 실수 전체의 집합에서 미분가능할 때, m 의 값은?',
          steps: [['g(x) 는 곡선 y = f(x) 와 직선 y = mx 가운데 위쪽에 있는 것을 따라간다', '두 그래프가 서로 지나가며 만나는 점에서 g(x) 는 한쪽에서 다른 쪽으로 옮겨 탄다. 옮겨 타는 점에서 두 그래프의 기울기가 다르면 y = g(x) 의 그래프가 꺾인다.'],
            ['h(x) = f(x) − mx 의 부호가 바뀌는 x = c 에서 ' + NB('h(c) = 0, h′(c) = 0'), '삼차함수 h(x) 는 x 가 아주 작을 때 음수, 아주 클 때 양수이므로 부호가 바뀌는 곳이 적어도 하나 있다. 그곳에서 두 그래프가 만나므로 h(c) = 0 이다. 기울기도 같아야 하므로 f′(c) = m, 곧 h′(c) = 0 이다.'],
            ['h(x) = (x − c)<sup>3</sup>', 'h(c) = 0, h′(c) = 0 이면 h(x) 는 (x − c)<sup>2</sup> 으로 나누어떨어진다. h(x) = (x − c)<sup>2</sup>(x − d) 에서 d ≠ c 이면 부호는 x = c 가 아니라 x = d 에서 바뀐다. 그런데 h′(d) = (d − c)<sup>2</sup> 은 0 이 아니어서 그곳에서 꺾인다. 그래서 d = c 다.'],
            [NB(X3 + ' − 6' + X2 + ' + (9 − m)x − 8') + ' ' + NB('= ' + X3 + ' − 3c' + X2 + ' + 3c<sup>2</sup>x − c<sup>3</sup>'), '양변의 계수를 견준다. ' + X2 + ' 의 계수에서 −6 = −3c, c = 2 다. 상수항 −8 = −c<sup>3</sup> 도 맞는다.'],
            ['9 − m = 3c<sup>2</sup> = 12 에서 m = −3', '직선 y = −3x 는 점 (2, −6) 에서 곡선에 접하면서 곡선을 지나간다. 그림의 굵은 선이 y = g(x) 다. x ≤ 2 에서는 직선을, x ≥ 2 에서는 곡선을 따라간다.', D3MXG]], a: '−3' },
        { k: 'trap', h: 'f′(a) = 0 이면 나누어떨어진다?', q: '다항식 f(x) = ' + X2 + ' − 2x + 3 은 ' + sq('(x − 1)') + ' 으로 나누어떨어지는가?', f: D3TN,
          bad: 'f′(x) = 2x − 2 에서 f′(1) = 0 이다. 그러니 ' + sq('(x − 1)') + ' 으로 나누어떨어진다.',
          good: 'f(1) = 1 − 2 + 3 = 2 로 0 이 아니다. 두 조건 f(1) = 0, f′(1) = 0 이 모두 맞아야 하므로 나누어떨어지지 않는다. 실제로 f(x) = ' + sq('(x − 1)') + ' + 2 라서 나머지가 2 다.',
          t: ['그림에서 x = 1 인 점에서의 접선은 x축에 평행하지만 x축보다 2 만큼 위에 있다. 접선의 기울기가 0 이어도 함숫값이 0 이 아니면 x축에 접하지 않는다.'] }
      ] },
    // ───────── 9. 미분계수로 구하는 극한 ─────────
    { id: 'lim', n: '미분계수로 구하는 극한', s: '식을 정의의 모양으로 맞춘다', ty: ['hlim', 'xlim', 'limprod', 'hlimk', 'x2lim', 'sqlim', 'lim26', 'f1f1'], chk: ['C3.hlim', 'C3.xlim'],
      gist: { f: D3PH, box: ['p ≠ 0 이고 함수 f(x) 가 x = a 에서 미분가능할 때', lim('h→0', fr('f(a + ph) − f(a)', 'h')) + ' = pf′(a)'],
        t: ['분모가 x 의 값이 변한 양과 똑같을 때만 미분계수의 정의 그대로다. 다르면 분모를 변한 양에 맞추고, 맞추느라 나눈 수를 다시 곱해 준다.',
          '분자가 f(1 + 3h) − f(1 − h) 처럼 양쪽으로 벌어져 있으면 f(1) 을 빼고 더해 둘로 나눈다.', [NB('{f(1 + 3h) − f(1)} −') + ' ' + NB('{f(1 − h) − f(1)}')],
          '각각을 h 로 나누어 극한을 구하면 앞의 것은 3f′(1), 뒤의 것은 −f′(1) 이다. 그래서 극한값은 ' + GL('3f′(1) − {−f′(1)} = 4f′(1) 이다.') + ' 예를 들어 f(x) = ' + X2 + ' + x 이면 f′(x) = 2x + 1 에서 f′(1) = 3 이므로 값은 4 × 3 = 12 다.',
          '이 방법은 f′(a) 가 존재할 때만, 곧 ' + NB('함수 f(x) 가') + ' x = a 에서 미분가능할 때만 ' + NB('쓸 수 있다.') + ' 다항함수는 ' + NB('모든 실수 x 에서') + ' 미분가능하다. f(x) = |x| 는 x = 0 에서 미분가능하지 않으므로 ' + NB('그 점에서는') + ' ' + NB('이 방법을 쓸 수 없다.')] },
      gk: {
        xlim: { f: D3X4, box: ['함수 f(x) 가 x = a 에서 미분가능할 때', lim('x→a', DX('a')) + ' = f′(a)'],
          t: ['분모를 인수분해해서 정의의 꼴 ' + GL(DX('a') + ' 를') + ' 떼어 내고, 남은 식에는 x = a 를 넣는다.',
            '예를 들어 f(x) = ' + X2 + ' + 3x 일 때 ' + X2 + ' − 4 = (x − 2)(x + 2) 이므로', [lim('x→2', fr('f(x) − f(2)', X2 + ' − 4')) + ' = ' + NB('f′(2) × ' + fr('1', '2 + 2'))],
            'f′(x) = 2x + 3 에서 f′(2) = 7 이므로 값은 7 × ' + fr('1', '4') + ' = ' + fr('7', '4') + ' 이다. 그림의 접선의 기울기 7 이 f′(2) 다.'] },
        limprod: { f: D3LP, box: ['다항함수 f(x) 에 대하여', lim('x→a', fr('f(x) − k', 'x − a')) + ' = m 이면  f(a) = k,  f′(a) = m'],
          t: ['x → a 일 때 분모가 0 에 가까워지는데 극한값이 있으면 분자도 0 에 가까워진다. 다항함수는 연속이므로 f(a) = k 이고, 그러면 주어진 식은 f′(a) 의 정의 그대로다.',
            '예를 들어 ' + lim('x→2', fr('f(x) − 3', 'x − 2')) + ' = 4 이면 f(2) = 3, f′(2) = 4 다. g(x) = (' + X2 + ' + 1)f(x) 이면 g′(x) = 2xf(x) + (' + X2 + ' + 1)f′(x) 이므로', [NB('g′(2) =') + ' ' + NB('4 × 3 + 5 × 4 = 32')]] }
      },
      cards: [
        { k: 'hook', h: '모양이 조금 다른 극한', f: C3H9,
          t: ['x = 1 에서 미분가능한 함수 f(x) 에 대하여 f′(1) = 3 이라고 하자. 그러면 ' + lim('h→0', DQ('1')) + ' = 3 이다. 미분계수의 정의 그대로이기 때문이다.',
            '그런데 ' + lim('h→0', fr('f(1 + 2h) − f(1)', 'h')) + ' 의 값은 얼마일까? 그림처럼 분자에서 x 의 값이 변한 양은 2h 인데 분모는 h 다. 정의와 모양이 다르다.',
            '이런 극한도 식의 모양을 정의에 맞추면 f′(1) 로 나타낼 수 있다.'] },
        { k: 'see', h: '2h 로 나눌 때와 h 로 나눌 때',
          t0: ['f(x) = ' + X2 + ' 으로 직접 확인한다. 이 함수는 f′(1) = 2 다. 분자 f(1 + 2h) − f(1) = ' + sq('(1 + 2h)') + ' − 1 = 4h + 4' + H2 + ' 을 2h 로 나눈 값과 h 로 나눈 값을 견준다.'],
          f: D3TH,
          t: ['x 의 값이 변한 양 2h 로 나누면 정의 그대로라서 f′(1) = 2 에 가까워진다. h 로 나누면 그 2배인 4 에 가까워진다.',
            [fr('f(1 + 2h) − f(1)', 'h') + ' = ' + fr('f(1 + 2h) − f(1)', '2h') + ' × 2'], '분모를 2h 로 맞추고, 그 대신 2 를 곱해 준 것이다. 그래서 극한값은 f′(1) × 2 = 4 다.'] },
        { k: 'rule', h: '분모를 x 의 값이 변한 양에 맞춘다', f: D3PH,
          t0: ['분자가 f(a + ph) − f(a) 이면 x 의 값이 변한 양은 ph 다. 분모를 ph 로 맞추고 그 대신 p 를 곱한다. h → 0 이면 ph → 0 이다.'],
          box: ['p ≠ 0 이고 함수 f(x) 가 x = a 에서 미분가능할 때', NB(lim('h→0', fr('f(a + ph) − f(a)', 'h')) + ' =') + ' ' + NB(lim('h→0', fr('f(a + ph) − f(a)', 'ph')) + ' × p =') + ' ' + NB('pf′(a)')],
          ex: ['미분가능한 함수 f(x) 에 대하여 f′(1) = 3 일 때', lim('h→0', fr('f(1 + 2h) − f(1)', 'h')) + ' = 2f′(1) = 6', NB(lim('h→0', fr('f(1 − h) − f(1)', 'h')) + ' =') + ' ' + NB('(−1) × f′(1) = −3')],
          t: ['p 는 0 이 아닌 실수이고 음수여도 된다. 분자가 f(1 − h) − f(1) 이면 x 의 값이 변한 양은 −h 이므로 p = −1 이다.',
            '둘째 꼴도 마찬가지다. ' + GL(lim('x→a', DX('a')) + ' 처럼') + ' 분모가 x − a 그대로일 때만 f′(a) 다. 분모가 다르면 x − a 를 떼어 내고 남은 식을 ' + NB('따로 계산한다.'),
            '이 식은 f′(a) 가 존재해야 쓸 수 있다. 그래서 “x = a 에서 미분가능할 때”라는 조건이 붙는다. 다항함수는 ' + NB('모든 실수 x 에서') + ' 미분가능하므로 ' + NB('언제나 쓸 수 있다.')] },
        { k: 'walk', h: '분자가 양쪽으로 벌어져 있을 때', q: '함수 f(x) = ' + X2 + ' + x 에 대하여 ' + lim('h→0', fr('f(1 + 3h) − f(1 − h)', 'h')) + ' 의 ' + NB('값을 구하시오.'),
          steps: [[NB('f(1 + 3h) − f(1 − h) =') + ' ' + NB('{f(1 + 3h) − f(1)} −') + ' ' + NB('{f(1 − h) − f(1)}'), '분자에 f(1) 을 빼고 더했다. 정의의 모양 2개로 나누기 위해서다. f(x) 는 다항함수이므로 x = 1 에서 미분가능하고, 그래서 나눈 두 극한값이 모두 존재한다.'],
            [NB(lim('h→0', fr('f(1 + 3h) − f(1)', 'h')) + ' =') + ' ' + NB(lim('h→0', fr('f(1 + 3h) − f(1)', '3h')) + ' × 3 =') + ' ' + NB('3f′(1)'), 'x 의 값이 변한 양은 3h 다. 분모를 3h 로 맞추고 3 을 곱한다.'],
            [NB(lim('h→0', fr('f(1 − h) − f(1)', 'h')) + ' =') + ' ' + NB(lim('h→0', fr('f(1 − h) − f(1)', '−h')) + ' × (−1) =') + ' ' + NB('−f′(1)'), 'x 의 값이 변한 양은 −h 다. 분모를 −h 로 맞추고 −1 을 곱한다.'],
            [NB('(주어진 식) = 3f′(1) + f′(1) =') + ' ' + NB('4f′(1)'), '앞의 것 3f′(1) 에서 뒤의 것 −f′(1) 을 뺀다. −f′(1) 을 빼는 것은 f′(1) 을 더하는 것과 같다.'],
            ['f′(x) = 2x + 1 이므로 f′(1) = 3', '미분법으로 도함수를 구한다.'],
            ['4f′(1) = 4 × 3 = 12', '그림에서 x좌표가 1 − h, 1 + 3h 인 두 점 사이의 가로 거리는 4h 인데 h 로 나누었다. 그래서 기울기의 4배가 나온다.', D3WD]], a: '12',
          ask: ['함수 f(x) 가 x = a 에서 미분가능하고 p, q 가 상수일 때 ' + lim('h→0', fr('f(a + ph) − f(a + qh)', 'h')) + ' 의 값은?', '분자에 f(a) 를 빼고 더해 둘로 나누면 pf′(a) − qf′(a) = (p − q)f′(a) 다. p = 3, q = −1 이면 4f′(a) 다.'] },
        { k: 'see', h: '양쪽으로 h 씩 벌어진 두 점', f: D3SH,
          t0: ['함수 f(x) 가 x = a 에서 미분가능할 때, 곡선 y = f(x) 위에서 x좌표가 a − h, a + h 인 두 점을 이은 직선을 본다. ' + NB('(h ≠ 0)')],
          box: ['함수 f(x) 가 x = a 에서 미분가능할 때', lim('h→0', fr('f(a + h) − f(a − h)', '2h')) + ' = f′(a)', lim('h→0', fr('f(a + h) − f(a − h)', 'h')) + ' = 2f′(a)'],
          t: ['두 점의 x좌표의 차는 2h 다. 2h 로 나누면 붉은 직선의 기울기이고, h → 0 일 때 접선의 기울기 f′(a) 에 가까워진다. h 로 나누면 그 2배다.',
            '그림의 곡선은 이차함수의 그래프라서 붉은 직선과 접선이 정확히 평행하다. 다른 곡선에서는 h 가 0 에 가까워질수록 평행에 가까워진다.'] },
        { k: 'walk', h: '분모가 x − a 가 아닐 때', q: '함수 f(x) = ' + X2 + ' + 3x 에 대하여 ' + lim('x→2', fr('f(x) − f(2)', X2 + ' − 4')) + ' 의 값을 구하시오.',
          steps: [[X2 + ' − 4 = (x − 2)(x + 2)', '분모를 인수분해한다. 정의의 꼴 ' + GL(DX('2') + ' 를') + ' 만들기 위해서다.'],
            [NB(fr('f(x) − f(2)', X2 + ' − 4') + ' =') + ' ' + NB(DX('2') + ' × ' + fr('1', 'x + 2')), '분모의 x − 2 는 정의의 꼴에 주고, x + 2 는 따로 떼어 낸다.'],
            ['x → 2 일 때  ' + DX('2') + ' → f′(2),  ' + fr('1', 'x + 2') + ' → ' + fr('1', '4'), 'f(x) 는 다항함수이므로 x = 2 에서 미분가능하다. 앞의 것은 미분계수의 정의 그대로이고, 뒤의 것은 x = 2 를 넣으면 된다.'],
            ['f′(x) = 2x + 3 이므로 f′(2) = 7', '미분법으로 도함수를 구한다.'],
            ['(주어진 식) = 7 × ' + fr('1', '4') + ' = ' + fr('7', '4'), '그림에서 점 (2, 10) 에서의 접선의 기울기가 f′(2) = 7 이다.', D3X4]], a: fr('7', '4'),
          ask: ['a ≠ 0 이고 함수 f(x) 가 x = a 에서 미분가능할 때 ' + lim('x→a', fr('f(x) − f(a)', X2 + ' − ' + sq('a'))) + ' 의 값은?', X2 + ' − ' + sq('a') + ' = (x − a)(x + a) 이므로 f′(a) × ' + fr('1', '2a') + ' 이다.'] },
        { k: 'walk', h: '극한에서 f(a) 와 f′(a) 읽기', q: '다항함수 f(x) 가 ' + GL(lim('x→2', fr('f(x) − 3', 'x − 2')) + ' = 4 를') + ' 만족시킨다. 함수 ' + GL('g(x) = (' + X2 + ' + 1)f(x) 에') + ' 대하여 g′(2) 의 값을 구하시오.',
          steps: [['x → 2 일 때 (분모) → 0 이고 극한값이 존재하므로 (분자) → 0', '분모가 0 에 가까워지는데 분자가 0 에 가까워지지 않으면 극한값이 있을 수 없다.'],
            [NB(lim('x→2', '{f(x) − 3}') + ' =') + ' ' + NB('f(2) − 3 = 0 이므로') + ' ' + NB('f(2) = 3'), '다항함수는 연속이므로 x → 2 일 때 f(x) → f(2) 다.'],
            [lim('x→2', DX('2')) + ' = 4 이므로 f′(2) = 4', '3 자리에 f(2) 를 쓰면 주어진 식이 미분계수의 정의 그대로다. 곡선 y = f(x) 는 점 (2, 3) 을 지나고, 그 점에서의 접선의 기울기가 4 다.', D3LP],
            ['g′(x) = 2xf(x) + (' + X2 + ' + 1)f′(x)', '곱의 미분법이다. (' + X2 + ' + 1)′ = 2x 다.'],
            [NB('g′(2) = 2 × 2 × 3 + (4 + 1) × 4 =') + ' ' + NB('12 + 20 = 32'), 'x = 2, f(2) = 3, f′(2) = 4 를 넣는다.']], a: '32' },
        { k: 'walk', h: '극한 하나로 상수 2개 정하기', q: '함수 f(x) = ' + X3 + ' + ax + b 에 대하여 ' + GL(lim('x→1', fr('f(x) − 2', 'x − 1')) + ' = 4 일') + ' 때, 상수 a, b 의 값을 구하시오.',
          steps: [['x → 1 일 때 (분모) → 0 이고 극한값이 존재하므로 (분자) → 0', '분모가 0 에 가까워지는데 분자가 0 에 가까워지지 않으면 극한값이 있을 수 없다.'],
            ['f(1) = 2', '다항함수 f(x) 는 x = 1 에서 연속이므로 x → 1 일 때 f(x) → f(1) 이다. 그래서 f(1) − 2 = 0 이다.'],
            [lim('x→1', DX('1')) + ' = 4 이므로 f′(1) = 4', '2 자리에 f(1) 을 쓰면 미분계수의 정의 그대로다. 극한 하나에서 f(1) 과 f′(1) 을 모두 얻었다.'],
            ['f′(x) = 3' + X2 + ' + a 이므로 3 + a = 4, a = 1', ''],
            ['f(1) = 1 + a + b = 2 이므로 b = 0', '1 + 1 + b = 2 다. 곡선 y = ' + X3 + ' + x 위의 점 (1, 2) 에서의 접선의 기울기가 4 다.', D3FN]], a: 'a = 1, b = 0' },
        { k: 'walk', h: '두 점 사이의 거리로 준 조건', q: '실수 전체의 집합에서 증가하고 미분가능한 함수 f(x) 가 있다. 1 보다 큰 모든 실수 t 에 대하여 곡선 y = f(x) 위의 두 점 ' + NB(UP('A') + '(1, f(1)),') + ' ' + NB(UP('P') + '(t, f(t))') + ' 사이의 거리가 ' + fr('t<sup>2</sup> + 3t − 4', '3') + ' 일 때, f′(1) 의 값은?', f: D3DST,
          steps: [[NB('(t − 1)<sup>2</sup> + {f(t) − f(1)}<sup>2</sup>') + ' ' + NB('= ' + fr('(t − 1)<sup>2</sup>(t + 4)<sup>2</sup>', '9')), '두 점 사이의 거리의 제곱을 좌표로 쓴다. 오른쪽은 ' + NB('t<sup>2</sup> + 3t − 4 = (t − 1)(t + 4)') + ' 로 인수분해한 뒤 제곱했다.'],
            [NB('1 + (' + fr('f(t) − f(1)', 't − 1') + ')<sup>2</sup>') + ' ' + NB('= ' + fr('(t + 4)<sup>2</sup>', '9')), 't &gt; 1 이므로 양변을 (t − 1)<sup>2</sup> 으로 나눌 수 있다. 괄호 안은 x 의 값이 1 에서 t 까지 변할 때의 평균변화율이다.'],
            [NB('1 + {f′(1)}<sup>2</sup> = ' + fr('25', '9')), 't 가 1 로 다가갈 때의 극한을 본다. f(x) 가 x = 1 에서 미분가능하므로 평균변화율은 f′(1) 로 다가간다. 오른쪽은 t = 1 을 넣은 값 ' + fr('25', '9') + ' 로 다가간다.'],
            [NB('{f′(1)}<sup>2</sup> = ' + fr('16', '9') + ' 에서') + ' ' + NB('f′(1) = ' + fr('4', '3')), 'f(x) 가 증가한다는 것은 x 의 값이 커지면 함숫값도 커진다는 뜻이다. 그래서 t &gt; 1 이면 f(t) &gt; f(1) 이고 평균변화율은 양수다. 그 극한인 f′(1) 은 음수가 될 수 없다.']], a: fr('4', '3') },
        { k: 'trap', h: '부호를 빠뜨리는 실수', q: '함수 f(x) = ' + X2 + ' 에 대하여 ' + lim('h→0', fr('f(2 − h) − f(2)', 'h')) + ' 의 값은?', f: D3NG,
          cap: '표는 h 에 수를 넣어 ' + fr('f(2 − h) − f(2)', 'h') + ' 의 값을 구한 것이다. 예를 들어 h = 0.1 이면 ' + fr(sq('1.9') + ' − 4', '0.1') + ' = ' + GL(fr('−0.39', '0.1') + ' = −3.9 다.'),
          bad: '미분계수의 정의와 같은 모양이다. f′(x) = 2x 에서 f′(2) = 4 이므로 ' + NB('답은 4 다.'),
          good: '그림처럼 x 의 값은 2 에서 왼쪽으로 움직인다. 분자에서 x 의 값이 변한 양은 ' + GL('(2 − h) − 2 = −h 인데') + ' 분모는 h 다. 분모를 −h 로 맞추고 −1 을 곱하면 ' + lim('h→0', fr('f(2 − h) − f(2)', '−h')) + ' × (−1) = ' + GL('−f′(2) = −4 다.'),
          t: ['표의 값 −3.9, −3.99, −3.999 는 −4 에 한없이 가까워진다. 4 가 아니다.', '정의의 모양인지 볼 때는 분자에서 x 의 값이 변한 양을 먼저 구하고, 분모가 그것과 부호까지 똑같은지 확인한다.'] },
        { k: 'trap', h: '미분가능하지 않아도 쓸 수 있다?', q: '함수 f(x) = |x| 에 대하여 ' + GL(lim('h→0', fr('f(h) − f(−h)', 'h')) + ' 의 값은?'), f: C3SYM,
          cap: '두 점 (−h, f(−h)), (h, f(h)) 는 y좌표가 같다. 예를 들어 h = 0.5 이면 ' + NB('f(0.5) − f(−0.5) =') + ' ' + NB('0.5 − 0.5 = 0 이다.'),
          bad: '분자에 f(0) 을 빼고 더해 둘로 나누면 극한값은 2f′(0) 이다. 그런데 f(x) = |x| 는 x = 0 에서 미분가능하지 않아 f′(0) 이 없다. 그러므로 이 극한값도 ' + NB('존재하지 않는다.'),
          good: '2f′(0) 이라고 쓴 데서 이미 틀렸다. 둘로 나누어 구하는 방법은 f′(0) 이 존재할 때만 ' + NB('쓸 수 있다.') + ' f′(0) 이 없으면 f(x) = |x| 를 식에 직접 넣는다. |−h| = |h| 이므로 ' + NB('f(h) − f(−h) =') + ' ' + NB('|h| − |h| = 0 이고,') + ' 극한값은 0 이다.',
          t: ['f(x) = |x| 가 x = 0 에서 미분가능하지 않은 것은 평균변화율 ' + GL(fr('f(h) − f(0)', 'h') + ' = ' + fr('|h|', 'h') + ' 의') + ' 좌극한과 우극한이 다르기 때문이다. 그림에서 왼쪽 선의 기울기는 −1, 오른쪽 선의 ' + NB('기울기는 1 이다.'),
            [lim('h→0−', fr('|h|', 'h')) + ' = −1,  ' + lim('h→0+', fr('|h|', 'h')) + ' = 1'],
            '분자를 둘로 나누어 f′(a) 로 나타내는 방법은 <em>' + NB('함수 f(x) 가') + ' x = a 에서 미분가능할 때만</em> ' + NB('쓸 수 있다.') + ' 나눈 두 극한값이 각각 존재해야 따로 구해서 더하거나 뺄 수 있기 때문이다.',
            '다항함수는 ' + NB('모든 실수 x 에서') + ' 미분가능하므로 그대로 쓰면 된다. 절댓값 기호가 있는 함수나 구간에 따라 식이 다른 함수는 x = a 에서 미분가능한지부터 확인한다.',
            '거꾸로, 이 극한값이 0 으로 존재한다고 해서 f(x) 가 x = 0 에서 미분가능한 ' + NB('것도 아니다.')] }
      ] }
  ];
  L.add('C3', C3T);
  })();

  // ══════════ 미적분Ⅰ · 도함수의 활용 ══════════
  (function () {
  // ════════ 도함수의 활용 (C4) · 그림 ════════
  var P0 = function (x, y) { return [x, y, 1, '']; }, O0 = function (x, y) { return [x, y, 0, '']; };
  var sgn = function (n) { return n < 0 ? '−' + (-n) : String(n); };
  /* 증감표. o.c 는 왼쪽부터 칸: '+' · '−' 는 사이 구간, ['x 값', '도함수의 값', '함숫값', 꼬리말] 은 점. o.nm: 함수 이름, o.xn: 변수 이름, o.hl: 칠할 칸의 번호들 */
  F.c4sg = function (o) {
    var nm = o.nm || 'f', xn = o.xn || 'x', L = 54, W = 300 - L - 5, ch = 27, Y = 6, C = o.c, tag = C.some(function (c) { return Array.isArray(c) && c[3]; }), H = ch * 3 + (tag ? 15 : 0), s = '', x = L;
    var wt = C.map(function (c) { return Array.isArray(c) ? (c[3] || String(c[0]).length > 3 || String(c[2] || '').length > 4 ? 1.55 : 1.2) : 1; }), k = Math.min(W / wt.reduce(function (a, b) { return a + b; }, 0), 46), X0 = L + (W - k * wt.reduce(function (a, b) { return a + b; }, 0)) / 2, XE;
    x = X0;
    C.forEach(function (c, i) {
      var w = k * wt[i], cx = x + w / 2, j, up;
      if ((o.hl || []).indexOf(i) >= 0) s += rc(x + 1, Y + 1, w - 2, H - 2, K.fAMB, 'none', 0, 3);
      if (Array.isArray(c)) {
        if (c[0] !== '') s += val(cx, Y + 18.5, c[0], { z: 14.5 });
        if (c[1] !== '') s += val(cx, Y + ch + 18.5, c[1], { z: 14.5 });
        if (c[2]) s += val(cx, Y + ch * 2 + 18.5, c[2], { z: 14.5, c: BLU, b: 1 });
        if (c[3]) s += tx(cx, Y + ch * 2 + 34, c[3], { z: 12, c: RED });
      } else {
        up = c === '+'; for (j = -1; j < 2; j++) s += ci(cx + j * 6, Y + 14, 1.3, INK, INK, .5);
        s += mt(cx, Y + ch + 19, up ? '+' : '−', { z: 17, c: up ? RED : GRN, b: 1 }) + ar(cx - 9, Y + ch * 2 + (up ? 20 : 8), cx + 9, Y + ch * 2 + (up ? 8 : 20), up ? RED : GRN, 2);
      }
      x += w; if (i < C.length - 1) s += ln(x, Y + 3, x, Y + H - 3, GRY, .7);
    });
    XE = x; L = X0 - 4;
    s = rc(L - 48, Y, XE - L + 50, H, 'none', INK, 1.3, 4) + s + ln(L - 48, Y + ch, XE + 2, Y + ch, INK, .9) + ln(L - 48, Y + ch * 2, XE + 2, Y + ch * 2, INK, .9) + ln(L + 1, Y, L + 1, Y + H, INK, 1.1);
    s += mt(L - 24, Y + 18.5, xn, { z: 15 }) + mt(L - 24, Y + ch + 18.5, nm + '′(' + xn + ')', { z: 15, it: 1 }) + mt(L - 24, Y + ch * 2 + 18.5, nm + '(' + xn + ')', { z: 15, it: 1 });
    return svg(H + 12, s);
  };
  var TB = function (c, o) { return ['c4sg', cp({ c: c }, o || {})]; };
  var ST = function () { return ['stack', Array.prototype.slice.call(arguments)]; };
  /* 짧은 접선 조각: 점 (a, b) 를 지나고 기울기가 m, 화면에서 반길이 r */
  var TS = function (PX, PY, a, b, m, r, c, w) { var ux = PX(1) - PX(0), uy = PY(0) - PY(1), dx = ux, dy = -m * uy, d = Math.sqrt(dx * dx + dy * dy); return ln(PX(a) - dx / d * r, PY(b) - dy / d * r, PX(a) + dx / d * r, PY(b) + dy / d * r, c || RED, w || 2.2); };
  /* 축 아래 눈금 글자(기울임) */
  var Ax = function (PX, PY, x, s, c) { return mt(PX(x), PY(0) + 16, s, { z: 14, c: c || INK }); };
  /* 축 왼쪽 눈금 글자 */
  var Ay = function (PX, PY, y, s, c) { return mt(PX(0) - 5, PY(y) + 4.5, s, { z: 14, a: 'e', c: c || INK }); };

  // ───── 0. 접선의 방정식 ─────
  /* 위에서 내려다본 굽은 길과 자동차의 전조등. v: 자리 */
  F.c4lamp = function (o) {
    var v = o.v || 0, R = function (x) { return 84 - 40 * Math.sin((x - 10) / 280 * Math.PI * 2) * .9; }, i, p = '', x = [48, 118, 196][v], m = (R(x + .1) - R(x - .1)) / .2, t = Math.atan(m), c = Math.cos(t), s = Math.sin(t), bx = x + 13 * c, by = R(x) + 13 * s, L = 88, q = .16;
    for (i = 0; i <= 60; i++) p += (i ? 'L' : 'M') + r1(6 + i * 4.8) + ' ' + r1(R(6 + i * 4.8));
    return svg(166, pa(p, 'none', '#8d88a5', 30) + pa(p, 'none', '#ffffff', 1.6).replace('/>', ' stroke-dasharray="7 6"/>') +
      '<path d="M' + r1(bx) + ' ' + r1(by) + 'L' + r1(bx + L * Math.cos(t - q)) + ' ' + r1(by + L * Math.sin(t - q)) + 'L' + r1(bx + L * Math.cos(t + q)) + ' ' + r1(by + L * Math.sin(t + q)) + 'Z" fill="#f7cf4d" fill-opacity=".6"/>' +
      ln(x - 46 * c, R(x) - 46 * s, x + 112 * c, R(x) + 112 * s, RED, 1.8, '6 4') +
      '<g transform="translate(' + r1(x) + ' ' + r1(R(x)) + ') rotate(' + r1(t * 180 / Math.PI) + ')">' + rc(-14, -8, 28, 16, BLU, INK, 1.2, 4) + rc(1, -6, 6, 12, '#dfe6ff', 'none', 0, 1.5) + '</g>');
  };
  var D4LAMP = function (v) { return ['c4lamp', { v: v }]; };
  /* y = x² 위의 점 (a, a²) 에서의 접선. v: a = −1, 0, 1, 2 */
  var D4T1 = function (v) {
    var a = [-1, 0, 1, 2][v], q = [[.55, -1.15], [2.35, .45], [2.1, 2.1], [2.3, 2.75]][v];
    return G({ x: [-2.8, 3.8], y: [-1.6, 5], uy: 25, xt: a ? [[a, sgn(a)]] : [], yt: [], c: [PL([0, 0, 1]), PL([-a * a, 2 * a], { col: 1 })], d: a ? [[a, 0, a, a * a]] : [], p: [P0(a, a * a)] },
      function (PX, PY) { return Lb(PX, PY, -2.75, 1.5, 'y = x^2', BLU, 's') + Lb(PX, PY, q[0], q[1], ['y = −2x − 1', 'y = 0', 'y = 2x − 1', 'y = 4x − 4'][v], RED, 's'); });
  };
  var D4F = function (x) { return .3 * x * x + .5; };
  /* 점 (a, f(a)) 에서의 접선. s: 기울기 이름표, a·fa: 눈금 이름 */
  var D4TGO = function (s, an, fan) {
    var a = 1.7, b = D4F(a), m = .6 * a;
    return G({ x: [-1.1, 4.4], y: [-.6, 3.6], uy: 38, xt: [], yt: [], c: [FN(D4F, { d: [-.9, 3.3] }), PL([b - m * a, m], { col: 1, d: [.35, 3.9] })], d: [[a, 0, a, b], [0, b, a, b]], p: [P0(a, b)] },
      function (PX, PY) { return Ax(PX, PY, a, an) + Ay(PX, PY, b, fan) + Lb(PX, PY, 2.85, 1.65, s, RED, 's') + Lb(PX, PY, 2.75, 3.25, 'y = f(x)', BLU, 'e'); });
  };
  var D4TG = D4TGO([['k', '기울기'], ' f′(a)'], 'a', 'f(a)');
  /* y = x³ − 2x + 1 과 점 (1, 0) 에서의 접선. o.again: 다시 만나는 점 */
  var D4W0 = function (again) {
    return G({ x: [-2.6, 2.6], y: [-3.6, 3.2], uy: 24, xt: again ? tk(-2, 1) : tk(1), yt: [], c: [PL([1, -2, 0, 1]), PL([-1, 1], { col: 1 })], d: again ? [[-2, 0, -2, -3]] : [], p: again ? [P0(1, 0), P0(-2, -3)] : [P0(1, 0)] },
      function (PX, PY) { return Lb(PX, PY, -2.95, 2.75, 'y = x^3 − 2x + 1', BLU, 's') + Lb(PX, PY, 1.15, -1.05, 'y = x − 1', RED, 's') + (again ? Lb(PX, PY, -1.75, -3.45, '(−2, −3)', INK, 's', 4, 4) : ''); });
  };
  var D4W1 = G({ x: [-3.6, 2.6], y: [-2.9, 3.6], uy: 26, xt: tk(1), yt: tk(2), c: [PL([-1, 2, 1]), PL([-2, 4], { col: 1 })], d: [[1, 0, 1, 2], [0, 2, 1, 2]], p: [P0(1, 2), P0(0, -2)] },
    function (PX, PY) { return Lb(PX, PY, -3.95, -2.75, 'y = x^2 + 2x − 1', BLU, 's') + Lb(PX, PY, 1.15, 1, 'y = 4x − 2', RED, 's') + Lb(PX, PY, .25, -2.15, '(0, −2)', RED, 's', 2, 4); });
  var D4W2 = G({ x: [-3, 3], y: [-.8, 3.4], uy: 40, xt: tk(1), yt: tk(1), c: [PL([0, 0, 1]), PL([-1, 2], { col: 1, thin: 1 })], d: [[1, 0, 1, 1], [0, 1, 1, 1]], p: [] },
    function (PX, PY) {
      var u = 11, c1 = 1 / Math.sqrt(5), s1 = 2 / Math.sqrt(5), X = PX(1), Y = PY(1), q = 'M' + r1(X + u * c1) + ' ' + r1(Y - u * s1) + 'L' + r1(X + u * c1 + u * s1) + ' ' + r1(Y - u * s1 + u * c1) + 'L' + r1(X + u * s1) + ' ' + r1(Y + u * c1);
      return ln(PX(-3), PY(3), PX(3.2), PY(-.1), GRN, 2.4) + pa(q, 'none', INK, 1.2) + ci(X, Y, 4, BLU) + Lb(PX, PY, 1.5, 1.03, 'P(1, 1)', INK, 's') + Lb(PX, PY, -1.95, 3.15, 'y = x^2', BLU, 'e') + tx(PX(2.2), PY(2.75), '접선', { z: 12.5, c: RED, a: 's' }) + EX(PX(-3) - 12, PY(.72), ['y = −', ['f', '1', '2'], 'x + ', ['f', '3', '2']], { c: GRN });
    });
  var D4T7 = G({ x: [-2.2, 5.2], y: [-1.6, 13], uy: 11.5, xt: tk(3), yt: tk(9), c: [PL([0, 0, 1]), PL([-9, 6]), PL([9, -6, 2], { col: 1, dash: 1 })], d: [[3, 0, 3, 9], [0, 9, 3, 9]], p: [P0(3, 9)] },
    function (PX, PY) { return Lb(PX, PY, -2.6, 6.4, 'y = x^2', BLU, 's') + Tb(PX, PY, -2.45, 11, '잘못 쓴 식', RED, 's') + Lb(PX, PY, 3.2, 4.2, 'y = 6x − 9', BLU, 's'); });

  // ───── 1. 기울기가 주어진 접선 ─────
  /* y = x² − 3x + 2 와 직선 y = x + k. v: k = −4, −2, 1 */
  var D4SH = function (v) {
    var k = [-4, -2, 1][v], p = v === 0 ? [] : v === 1 ? [P0(2, 0)] : [P0(2 - Math.sqrt(3), 3 - Math.sqrt(3)), P0(2 + Math.sqrt(3), 3 + Math.sqrt(3))];
    return G({ x: [-1.6, 5.2], y: [-2.8, 5], uy: 22, xt: v === 1 ? tk(2) : [], yt: [], c: [PL([2, -3, 1]), PL([k, 1], { col: 1 })], p: p },
      function (PX, PY) { return Lb(PX, PY, .15, 4.45, 'y = x^2 − 3x + 2', BLU, 's') + Lb(PX, PY, [3, 3.6, 4][v], [-2.1, .65, 3.2][v], ['y = x − 4', 'y = x − 2', 'y = x + 1'][v], RED, 's'); });
  };
  var D4TF = D4TGO([['k', '기울기'], ' m'], 't', 'f(t)');
  var D4SH1 = D4SH(1);
  var D4TM2 = G({ x: [-2.6, 2.6], y: [-3.6, 3.6], uy: 23, xt: tk(-1, 1), yt: [], c: [PL([0, 0, 0, 1]), PL([2, 3], { col: 1 }), PL([-2, 3], { col: 1 })], d: [[1, 0, 1, 1], [-1, 0, -1, -1]], p: [P0(1, 1), P0(-1, -1)] },
    function (PX, PY) { return Lb(PX, PY, -.3, 3, 'y = 3x + 2', RED, 'e') + Lb(PX, PY, .25, -3.2, 'y = 3x − 2', RED, 's') + Lb(PX, PY, 1.72, 1.9, 'y = x^3', BLU, 's'); });
  /* 접선의 기울기를 정하는 조건. v 0: 평행, 1: 수직, 2: x축과 이루는 각 45° */
  var D4PP = function (v) {
    var t = [1, -.5, .5][v], m = 2 * t, c = [PL([0, 0, 1]), PL([-t * t, m], { col: 1 })];
    if (v < 2) c.push(v ? PL([0, 1], { thin: 1, dash: 1 }) : PL([3, 2], { thin: 1, dash: 1 }));
    return G({ x: [-3, 3], y: [-.9, 3.4], uy: 40, xt: [], yt: [], c: c, p: [P0(t, t * t)] },
      function (PX, PY) {
        if (v === 0) return Lb(PX, PY, -1.5, .85, 'y = 2x + 3', BLU, 'e') + Lb(PX, PY, 1.45, .75, 'y = 2x − 1', RED, 's');
        if (v === 1) return Lb(PX, PY, 2.2, 1.55, 'y = x', BLU, 's') + EX(PX(-1.35), PY(.5), ['y = −x − ', ['f', '1', '4']], { c: RED, a: 'e' });
        return EX(PX(1.6), PY(.65), ['y = x − ', ['f', '1', '4']], { c: RED }) + pa('M' + r1(PX(.25) + 16) + ' ' + r1(PY(0)) + 'A16 16 0 0 0 ' + r1(PX(.25) + 11.3) + ' ' + r1(PY(0) - 11.3), 'none', INK, 1.2) + mt(PX(.25) + 20, PY(0) + 15, '45°', { z: 13, a: 's' });
      });
  };
  /* 두 곡선이 x = t 인 점에서 접한다 */
  var D4TWO = (function () {
    var t = 1.9, f = function (x) { return .35 * (x - t) * (x - t) + .5 * (x - t) + 1.5; }, g = function (x) { return -.3 * (x - t) * (x - t) + .5 * (x - t) + 1.5; };
    return G({ x: [-1, 4.6], y: [-.6, 3.6], uy: 38, xt: [], yt: [], c: [FN(f, { d: [-.2, 3.65] }), FN(g, { d: [.3, 4.4] }), PL([1.5 - .5 * t, .5], { col: 1, thin: 1, d: [-.3, 4.5] })], d: [[t, 0, t, 1.5]], p: [P0(t, 1.5)] },
      function (PX, PY) { return Ax(PX, PY, t, 't') + Lb(PX, PY, 3.15, 3.2, 'y = f(x)', BLU, 'e') + Lb(PX, PY, 2.75, .72, 'y = g(x)', BLU, 's') + tx(PX(3.45), PY(1.9), '공통인 접선', { z: 12, c: RED, a: 's' }); });
  })();
  var D4TC = G({ x: [-2.2, 2.6], y: [-2.5, 3.6], uy: 27, xt: tk(1), yt: [], c: [PL([0, -1, 0, 1]), PL([-1, 0, 1]), PL([-2, 2], { col: 1, thin: 1 })], p: [P0(1, 0)] },
    function (PX, PY) { return Lb(PX, PY, 1.4, 3.1, 'y = x^3 − x', BLU, 'e') + Lb(PX, PY, -1.55, 2.2, 'y = x^2 − 1', BLU, 's', -6, -8) + Lb(PX, PY, .55, -1.9, 'y = 2x − 2', RED, 's') + mt(PX(-1), PY(0) + 24, '−1', { z: 12 }); });

  // ───── 2. 곡선 밖의 점에서 그은 접선 ─────
  /* 점 (0, −1) 을 지나는 직선 돌리기. v: 기울기 1, 2, 3 */
  var D4O1 = function (v) {
    var m = v + 1, r = Math.sqrt(5), p = [P0(0, -1)];
    if (v === 1) p.push(P0(1, 1)); if (v === 2) p.push(P0((3 - r) / 2, (7 - 3 * r) / 2), P0((3 + r) / 2, (7 + 3 * r) / 2));
    return G({ x: [-2.8, 3.4], y: [-1.9, 7.4], uy: 18, xt: [], yt: [], c: [PL([0, 0, 1]), PL([-1, m], { col: 1 })], p: p },
      function (PX, PY) { return Lb(PX, PY, .2, -1, '(0, −1)', INK, 's', 0, 15) + Lb(PX, PY, .3, 6.4, 'y = x^2', BLU, 's') + Lb(PX, PY, [1.7, 1.9, 2.05][v], [-1.2, 1.2, 2.6][v], ['y = x − 1', 'y = 2x − 1', 'y = 3x − 1'][v], RED, 's'); });
  };
  var D4OG = (function () {
    var f = function (x) { return .3 * x * x + 1.1; }, t = 2.1, b = f(t), m = .6 * t, p = .75, q = b + m * (p - t);
    return G({ x: [-1.2, 4.4], y: [-.6, 3.7], uy: 38, xt: [], yt: [], c: [FN(f, { d: [-1, 2.9] }), PL([b - m * t, m], { col: 1, d: [.35, 3.05] })], d: [[t, 0, t, b]], p: [P0(t, b), P0(p, q)] },
      function (PX, PY) { return Ax(PX, PY, t, 't') + Lb(PX, PY, 2.35, 2.2, '(t, f(t))', BLU, 's') + Lb(PX, PY, 1.05, .45, '(p, q)', INK, 's') + Lb(PX, PY, 1.9, 3.3, 'y = f(x)', BLU, 'e'); });
  })();
  var D4O2 = G({ x: [-2.6, 2.6], y: [-1.9, 4], uy: 27, xt: tk(-1, 1), yt: [], c: [PL([0, 0, 1]), PL([-1, 2], { col: 1 }), PL([-1, -2], { col: 1 })], d: [[1, 0, 1, 1], [-1, 0, -1, 1]], p: [P0(0, -1), P0(1, 1), P0(-1, 1)] },
    function (PX, PY) { return Lb(PX, PY, 1.45, 1.2, 'y = 2x − 1', RED, 's') + Lb(PX, PY, -1.45, 1.2, 'y = −2x − 1', RED, 'e') + Lb(PX, PY, .2, 3.3, 'y = x^2', BLU, 's') + Lb(PX, PY, .25, -1.35, '(0, −1)', INK, 's', 2, 2); });
  var D4O3 = G({ x: [-2.8, 5.3], y: [-4.2, 10.6], uy: 11.5, xt: tk(-1, 3), yt: [], c: [PL([0, 0, 1]), PL([-9, 6], { col: 1 }), PL([-1, -2], { col: 1 })], d: [[3, 0, 3, 9], [-1, 0, -1, 1]], p: [P0(1, -3), P0(3, 9), P0(-1, 1)] },
    function (PX, PY) { return Lb(PX, PY, 3.2, 4.2, 'y = 6x − 9', RED, 's') + Lb(PX, PY, -3.1, -2.4, 'y = −2x − 1', RED, 's') + Lb(PX, PY, .2, 8, 'y = x^2', BLU, 's') + Lb(PX, PY, 1.3, -3.5, '(1, −3)', INK, 's'); });
  var D4O4 = G({ x: [-2.6, 2.6], y: [-3.6, 3.6], uy: 23, xt: tk(-1), yt: [], c: [PL([0, 0, 0, 1]), PL([2, 3], { col: 1 })], d: [[-1, 0, -1, -1]], p: [P0(0, 2), P0(-1, -1)] },
    function (PX, PY) { return Lb(PX, PY, -.3, 3, 'y = 3x + 2', RED, 'e') + Lb(PX, PY, .15, 1.7, '(0, 2)', INK, 's') + Lb(PX, PY, 1.65, 2.6, 'y = x^3', BLU, 's') + Lb(PX, PY, -1.2, -1.15, '(−1, −1)', BLU, 'e'); });
  /* 점의 자리에 따른 접선의 개수. v 0: (0, −1), 1: (1, 1), 2: (0, 1) */
  var D4O5 = function (v) {
    var c = [PL([0, 0, 1])], p = [];
    if (v === 0) { c.push(PL([-1, 2], { col: 1 }), PL([-1, -2], { col: 1 })); p = [P0(1, 1), P0(-1, 1), P0(0, -1)]; }
    if (v === 1) { c.push(PL([-1, 2], { col: 1 })); p = [P0(1, 1)]; }
    if (v === 2) { [-.5, 0, .5].forEach(function (m) { c.push(PL([1, m], { thin: 1, dash: 1 })); }); p = [P0(0, 1)]; }
    return G({ x: [-2.6, 2.6], y: [-1.9, 4], uy: 27, xt: [], yt: [], c: c, p: p },
      function (PX, PY) { return Lb(PX, PY, v === 2 ? -.2 : .2, 3.3, 'y = x^2', BLU, v === 2 ? 'e' : 's') + Lb(PX, PY, [.25, 1.3, .25][v], [-1.35, .75, 1.6][v], ['(0, −1)', '(1, 1)', '(0, 1)'][v], INK, 's', v === 2 ? -4 : 2, v === 2 ? 0 : 2); });
  };
  var D4O6 = G({ x: [-2.8, 4.4], y: [-5.2, 9.6], uy: 11.5, xt: tk(1), yt: [], c: [PL([0, 0, 1]), PL([-9, 6], { thin: 1 }), PL([-1, -2], { thin: 1 }), PL([-5, 2], { col: 1, dash: 1 })], p: [P0(1, -3), P0(3, 9), P0(-1, 1)] },
    function (PX, PY) { return Lb(PX, PY, .15, 7.6, 'y = x^2', BLU, 's') + Lb(PX, PY, 1, -3, '(1, −3)', INK, 's', 13, 5) + Lb(PX, PY, 2.5, 4.3, 'y = 2x − 5', RED, 's') + Tb(PX, PY, 4.6, -1.95, '잘못 구한 직선', RED, 'e'); });

  // ───── 3. 롤의 정리와 평균값 정리 ─────
  /* 구간 단속: 10분 동안 20 km. 가로는 시각(분), 세로는 달린 거리(km) */
  var D4SPD = (function () {
    var s = function (t) { var u = t / 10; return 20 * (3 * u * u - 2 * u * u * u); }, a = 10 * (3 - Math.sqrt(3)) / 6, b = 10 - a;
    return G({ x: [-1.4, 11.4], y: [-3, 23], uy: 6.4, xn: 't', xt: tk(10), yt: tk(20), c: [FN(s, { d: [0, 10] }), PL([0, 2], { thin: 1, dash: 1, d: [0, 10] })], d: [[10, 0, 10, 20], [0, 20, 10, 20]], p: [P0(0, 0), P0(10, 20)] },
      function (PX, PY) { return TS(PX, PY, a, s(a), 2, 34) + TS(PX, PY, b, s(b), 2, 34) + ci(PX(a), PY(s(a)), 4, RED) + ci(PX(b), PY(s(b)), 4, RED) + tx(PX(10) - 2, PY(-3) + 6, '(분)', { z: 11.5, a: 'e' }) + tx(PX(0) + 6, PY(23) - 4, '(km)', { z: 11.5, a: 's' }) + tx(PX(4.6), PY(4.6), '기울기 2', { z: 12.5, c: RED, a: 's' }) + tx(PX(5.4), PY(17.4), '기울기 2', { z: 12.5, c: RED, a: 'e' }); });
  })();
  /* 롤의 정리: 두 끝의 높이가 같다. v 0: 한 곳, 1: 세 곳, 2: 상수함수 */
  var D4RL = function (v) {
    var a = .9, b = 4.3, mid = 2.6, f = [function (x) { return 2.95 - .55 * (x - mid) * (x - mid); }, function (x) { return 1.75 + .85 * Math.sin(3 * Math.PI * (x - a) / 3.4); }, function () { return 1.9; }][v], cs = [[mid], [a + 3.4 / 6, mid, a + 3.4 * 5 / 6], []][v], h = f(a);
    return G({ x: [-.9, 5.2], y: [-.6, 3.6], uy: 38, xt: [], yt: [], c: [FN(f, { d: [a, b] })], d: [[a, 0, a, h], [b, 0, b, h], [0, h, a, h]].concat(cs.map(function (c) { return [c, 0, c, f(c)]; })), p: [P0(a, h), P0(b, h)] },
      function (PX, PY) { return cs.map(function (c) { return TS(PX, PY, c, f(c), 0, 24) + ci(PX(c), PY(f(c)), 3.8, RED); }).join('') + Ax(PX, PY, a, 'a') + Ax(PX, PY, b, 'b') + (cs.length === 1 ? Ax(PX, PY, mid, 'c', RED) : '') + (v === 2 ? Tb(PX, PY, mid, 2.25, '모든 점에서 기울기 0', RED, 'm') : '') + Lb(PX, PY, v === 0 ? 3.55 : 4.45, v === 0 ? 2.85 : v === 1 ? 2.2 : 1.8, 'y = f(x)', BLU, 's', v === 1 ? -6 : 0, 0); });
  };
  var D4R1 = G({ x: [-2.6, 2.6], y: [-2.9, 2.9], uy: 27, xt: tk(-1, 1), yt: [], c: [PL([0, -3, 0, 1], { d: [-Math.sqrt(3), Math.sqrt(3)] })], d: [[-1, 0, -1, 2], [1, 0, 1, -2]], p: [P0(-Math.sqrt(3), 0), P0(Math.sqrt(3), 0)] },
    function (PX, PY) { var r = Math.sqrt(3); return TS(PX, PY, -1, 2, 0, 28) + TS(PX, PY, 1, -2, 0, 28) + ci(PX(-1), PY(2), 3.8, RED) + ci(PX(1), PY(-2), 3.8, RED) + mt(PX(-r), PY(0) + 17, '−√3', { z: 13, a: 'e' }) + mt(PX(r), PY(0) + 17, '√3', { z: 13, a: 's' }) + Lb(PX, PY, .2, 1.7, 'y = x^3 − 3x', BLU, 's'); });
  /* 평균값 정리. v 0: 두 끝을 잇는 직선, 1: 평행하게 밀기, 2: 닿는 순간 */
  var D4MF = function (x) { return 3.4 - .28 * (x - 3.6) * (x - 3.6); };
  var D4MV = function (v) {
    var a = .7, b = 4.1, c = 2.4, A = D4MF(a), B = D4MF(b), m = (B - A) / (b - a), gap = D4MF(c) - (A + m * (c - a)), sh = [0, .5, 1][v] * gap, L = function (x) { return A + m * (x - a) + sh; };
    return G({ x: [-1, 5.2], y: [-.6, 4.1], uy: 35, xt: [], yt: [], c: [FN(D4MF, { d: [a, b] }), PL([A - m * a, m], { thin: 1, d: [a, b] })].concat(v ? [PL([A - m * a + sh, m], { col: 1, d: [.2, 4.5] })] : []), d: [[a, 0, a, A], [b, 0, b, B]].concat(v === 2 ? [[c, 0, c, D4MF(c)]] : []), p: [P0(a, A), P0(b, B)] },
      function (PX, PY) { return Ax(PX, PY, a, 'a') + Ax(PX, PY, b, 'b') + (v === 2 ? Ax(PX, PY, c, 'c', RED) + ci(PX(c), PY(D4MF(c)), 3.8, RED) : '') + mt(PX(a) - 7, PY(A) + 14, 'A', { z: 13.5, a: 'e', b: 1 }) + mt(PX(b) + 7, PY(B) + 5, 'B', { z: 13.5, a: 's', b: 1 }) + (v === 1 ? ar(PX(3), PY(A + m * (3 - a)) - 3, PX(3), PY(L(3)) + 2, RED, 1.6) : '') + Lb(PX, PY, 4.35, 2.55, 'y = f(x)', BLU, 's', -6, 0); });
  };
  var D4M1 = G({ x: [-.9, 3.9], y: [-1.6, 27.4], uy: 6, xt: tk(3), yt: tk(27), c: [PL([0, 0, 0, 1], { d: [0, 3] }), PL([0, 9], { thin: 1, d: [0, 3] }), PL([-6 * Math.sqrt(3), 9], { col: 1, d: [1, 3.7] })], d: [[3, 0, 3, 27], [0, 27, 3, 27], [Math.sqrt(3), 0, Math.sqrt(3), 3 * Math.sqrt(3)]], p: [P0(0, 0), P0(3, 27), P0(Math.sqrt(3), 3 * Math.sqrt(3))] },
    function (PX, PY) { return mt(PX(Math.sqrt(3)), PY(0) + 17, '√3', { z: 13.5, c: RED }) + Tb(PX, PY, 1.3, 16.5, '기울기 9', BLU, 'e') + Tb(PX, PY, 2.95, 12.4, '기울기 9', RED, 's', 8, 0) + Lb(PX, PY, 3.12, 25, 'y = x^3', BLU, 's'); });
  /* 조건이 빠지면. v 0: 꺾인 점이 있다, 1: 끝에서 끊긴다 */
  var D4MX = function (v) {
    return v === 0 ? G({ x: [-1.9, 1.9], y: [-.5, 1.9], uy: 62, xt: tk(-1, 1), yt: tk(1), c: [SG([-1, 1, 0, 0, 1, 1])], d: [[-1, 0, -1, 1], [1, 0, 1, 1], [-1, 1, 1, 1]], p: [P0(-1, 1), P0(1, 1)] },
      function (PX, PY) { return Lb(PX, PY, 1.15, 1, 'y = |x|', BLU, 's', 2, 2) + Tb(PX, PY, -1.06, .42, '기울기 −1', RED, 'e') + Tb(PX, PY, 1.06, .42, '기울기 1', RED, 's'); })
      : G({ x: [-1.2, 2.2], y: [-.5, 1.9], uy: 62, xt: tk(1), yt: tk(1), c: [SG([0, 0, 1, 1])], d: [[1, 0, 1, 1], [0, 1, 1, 1]], p: [P0(0, 0), O0(1, 1), P0(1, 0)] },
      function (PX, PY) { return Lb(PX, PY, 1.15, .95, 'y = f(x)', BLU, 's') + Tb(PX, PY, 1.08, .42, '기울기 1', RED, 's'); });
  };
  /* 도함수가 같은 두 함수: 위아래로 C 만큼 떨어져 있다 */
  var D4CST = (function () {
    var g = function (x) { return .3 * (x - .6) * (x - .6) + .4; }, f = function (x) { return g(x) + 1.3; };
    return G({ x: [-1.8, 4.2], y: [-.6, 3.7], uy: 38, xt: [], yt: [], c: [FN(g, { d: [-1.5, 3.7] }), FN(f, { d: [-1.3, 3.05] })], p: [] },
      function (PX, PY) { return [1.4, 2.5].map(function (x) { return ar(PX(x), PY(g(x)) - 1, PX(x), PY(f(x)) + 3, AMB, 1.8) + TS(PX, PY, x, g(x), .6 * (x - .6), 17) + TS(PX, PY, x, f(x), .6 * (x - .6), 17) + mt(PX(x) - 6, PY(g(x) + .55) + 5, 'C', { z: 13.5, a: 'e', c: AMB, b: 1, it: 1 }); }).join('') + Lb(PX, PY, 3.15, 1.25, 'y = g(x)', BLU, 's') + Lb(PX, PY, 1.75, 3.3, 'y = f(x)', BLU, 'e'); });
  })();
  var D4BND = G({ x: [-.8, 5.4], y: [-1.6, 12.6], uy: 12, xt: tk(1, 4), yt: tk(2, 11), c: [FN(function (x) { return 2 + 3 * (x - 1) - .28 * (x - 1) * (x - 1); }, { d: [1, 4] }), PL([-1, 3], { col: 1, dash: 1, d: [1, 4.4] })], d: [[1, 0, 1, 2], [0, 2, 1, 2], [4, 0, 4, 11], [0, 11, 4, 11]], p: [P0(1, 2), [4, 11, 1, '']] },
    function (PX, PY) { return Tb(PX, PY, 2.5, 8.6, '기울기 3', RED, 'e') + Lb(PX, PY, 2.65, 4.2, 'y = f(x)', BLU, 's') + ci(PX(4), PY(8.48), 4, BLU); });
  var D4TRP = G({ x: [-1.4, 4], y: [-4.8, 1.8], uy: 26, xt: tk(2, 3), yt: [], c: [PL([0, 0, -3, 1], { d: [0, 3] })], d: [[2, 0, 2, -4]], p: [P0(3, 0)] },
    function (PX, PY) { return TS(PX, PY, 0, 0, 0, 26, GRY) + ci(PX(0), PY(0), 4, GRY) + TS(PX, PY, 2, -4, 0, 28) + ci(PX(2), PY(-4), 4, RED) + Tb(PX, PY, .2, .85, '구간의 끝', INK, 's') + Tb(PX, PY, 2.72, -4.15, '열린구간 안', RED, 's', 0, 4) + Lb(PX, PY, 3.1, -1.3, 'y = f(x)', BLU, 's'); });

  // ───── 4. 증가와 감소 ─────
  var D4C3 = function (x) { return x * x * x - 3 * x; };
  /* y = x³ − 3x 위의 점을 오른쪽으로 옮긴다. v: x = −1.6, −1, 0, 1, 1.6 */
  var D4IS = function (v) {
    var a = [-1.6, -1, 0, 1, 1.6][v], m = 3 * a * a - 3, c = m > .01 ? RED : m < -.01 ? GRN : AMB;
    return G({ x: [-2.6, 2.6], y: [-3, 3], uy: 27, xt: tk(-1, 1), yt: [], c: [PL([0, -3, 0, 1])], p: [] },
      function (PX, PY) { return TS(PX, PY, a, D4C3(a), m, 40, c, 2.6) + ci(PX(a), PY(D4C3(a)), 4.2, BLU) + Lb(PX, PY, 2.05, 1.5, 'y = f(x)', BLU, 's', 2, 0) + Lb(PX, PY, .5, 2.55, ['f′(x) > 0', 'f′(x) = 0', 'f′(x) < 0', 'f′(x) = 0', 'f′(x) > 0'][v], c, 's'); });
  };
  /* 증가와 감소의 뜻. v 0: 증가, 1: 감소 */
  var D4DEF = function (v) {
    var f = v ? function (x) { return 3.2 - .2 * x * x; } : function (x) { return .2 * x * x + .4; }, a = 1.2, b = 3, A = f(a), B = f(b);
    return G({ x: [-1, 4.6], y: [-.6, 3.7], uy: 37, xt: [], yt: [], c: [FN(f, { d: [.35, 3.85] })], d: [[a, 0, a, A], [b, 0, b, B], [0, A, a, A], [0, B, b, B]], p: [P0(a, A), P0(b, B)] },
      function (PX, PY) { return mt(PX(a), PY(0) + 16, 'x_1', { z: 14 }) + mt(PX(b), PY(0) + 16, 'x_2', { z: 14 }) + mt(PX(0) - 5, PY(A) + 4.5, 'f(x_1)', { z: 13.5, a: 'e' }) + mt(PX(0) - 5, PY(B) + 4.5, 'f(x_2)', { z: 13.5, a: 'e' }) + (v ? Lb(PX, PY, 2.05, 2.85, 'y = f(x)', BLU, 's') : Lb(PX, PY, 3.45, 2.2, 'y = f(x)', BLU, 's')); });
  };
  /* 도함수의 부호로 판정. v 0: 증가, 1: 감소 */
  var D4JG = function (v) {
    var f = v ? function (x) { return 3.1 - .18 * x * x; } : function (x) { return .18 * x * x + .5; }, k = v ? -.36 : .36, a = .5, b = 3.6;
    return G({ x: [-.9, 4.7], y: [-.6, 3.6], uy: 37, xt: [], yt: [], c: [FN(f, { d: [a, b] })], d: [[a, 0, a, f(a)], [b, 0, b, f(b)]], p: [P0(a, f(a)), P0(b, f(b))] },
      function (PX, PY) { return [1.25, 2.1, 2.95].map(function (x) { return TS(PX, PY, x, f(x), k * x, 21, v ? GRN : RED) + ci(PX(x), PY(f(x)), 3.4, v ? GRN : RED); }).join('') + Ax(PX, PY, a, 'a') + Ax(PX, PY, b, 'b') + EX(PX(v ? 2.3 : .75), PY(v ? 3.05 : 2.45), ['f′(x) ', v ? '< 0' : '> 0'], { c: v ? GRN : RED }); });
  };
  var D4I1T = TB(['+', ['0', '0', '2'], '-', ['2', '0', '−2'], '+']);
  var D4I1 = G({ x: [-1.7, 3.7], y: [-3, 3], uy: 27, xt: tk(2), yt: tk(-2, 2), c: [PL([2, 0, -3, 1])], d: [[2, 0, 2, -2], [0, -2, 2, -2]], p: [P0(0, 2), P0(2, -2)] },
    function (PX, PY) { return Lb(PX, PY, 3.05, 1.4, 'y = f(x)', BLU, 's', 2, 0) + tx(PX(-1.1), PY(-1.3), '증가', { z: 12.5, c: RED, a: 'e' }) + tx(PX(1.15), PY(.75), '감소', { z: 12.5, c: GRN, a: 's' }) + tx(PX(2.95), PY(-1.3), '증가', { z: 12.5, c: RED, a: 's' }); });
  var D4I1B = G({ x: [-2.6, 2.6], y: [-2, 4], uy: 27, xt: tk(-1, 1), yt: [], c: [PL([1, 3, 0, -1])], d: [[-1, 0, -1, -1], [1, 0, 1, 3]], p: [P0(-1, -1), P0(1, 3)] },
    function (PX, PY) { return Lb(PX, PY, 1.75, 2, 'y = f(x)', BLU, 's', 2, 0); });
  var D4I2 = G({ x: [-1.6, 5.6], y: [-3.4, 4.6], uy: 21, xt: tk(2), yt: tk(4), c: [PL([0, 4, -1])], d: [[2, 0, 2, 4], [0, 4, 2, 4]], p: [P0(2, 4)] },
    function (PX, PY) { return RX(PX, PY, null, 2, 0, 1, -1.6, 5.6) + Lb(PX, PY, 4.05, 2.4, 'y = f(x)', BLU, 's') + tx(PX(1), PY(1.4), '증가', { z: 12.5, c: RED, a: 's' }) + tx(PX(3.5), PY(-1.5), '감소', { z: 12.5, c: GRN, a: 'e' }); });
  var D4I3T = TB(['+', ['0', '0', '0'], '+']);
  var D4I3 = G({ x: [-2.2, 2.2], y: [-3, 3], uy: 27, xt: [], yt: [], c: [PL([0, 0, 0, 1])], p: [P0(0, 0)] },
    function (PX, PY) { return TS(PX, PY, 0, 0, 0, 30) + Lb(PX, PY, 1.5, 2.5, 'y = x^3', BLU, 's', 2, 0) + Tb(PX, PY, .25, -.75, '기울기 0', RED, 's'); });
  /* 삼차함수와 그 도함수. v 0: D < 0, 1: D = 0, 2: D > 0 */
  var D4I4 = function (v) {
    var p = [1, 0, -3][v], X = [-2.4, 2.4];
    return ST(G({ x: X, y: [-2.7, 2.7], uy: 17, xt: v === 2 ? tk(-1, 1) : [], yt: [], c: [PL([0, p, 0, 1])], p: v === 1 ? [P0(0, 0)] : v === 2 ? [P0(-1, 2), P0(1, -2)] : [] }, function (PX, PY) { return Lb(PX, PY, 2.75, [1.15, .85, -1.5][v], 'y = f(x)', BLU, 'e'); }),
      G({ x: X, y: [-3.6, 5.2], uy: 10, xt: v === 2 ? tk(-1, 1) : [], yt: [], c: [PL([p, 0, 3], { col: 1 })], p: v === 1 ? [P0(0, 0)] : v === 2 ? [P0(-1, 0), P0(1, 0)] : [] }, function (PX, PY) { return Lb(PX, PY, 2.75, [1.8, .8, 1.2][v], 'y = f′(x)', RED, 'e'); }));
  };
  /* y = 3x² + 2ax + 3 을 a = 0, 3, 4 로 */
  var D4I5 = G({ x: [-4.2, 2.4], y: [-3.2, 5.2], uy: 20, xt: tk(-1), yt: tk(3), c: [PL([3, 0, 3], { thin: 1 }), PL([3, 6, 3]), PL([3, 8, 3], { col: 1 })], p: [P0(-1, 0)] },
    function (PX, PY) { return Lb(PX, PY, .85, 4, 'a = 0', INK, 's', 4, 0) + Lb(PX, PY, .28, .55, 'a = 3', BLU, 's') + Lb(PX, PY, -1.95, -2.5, 'a = 4', RED, 'e') + Lb(PX, PY, -4.55, 1.2, 'y = f′(x)', INK, 's'); });
  /* y = −(x − 2)³ − 3 : a = 6 일 때 */
  var D4I6 = G({ x: [-.9, 4.6], y: [-8, 7.4], uy: 11.4, xt: tk(2), yt: tk(5), c: [PL([5, -12, 6, -1], { d: [-.1, 4.6] })], d: [[2, 0, 2, -3]], p: [P0(2, -3)] },
    function (PX, PY) { return TS(PX, PY, 2, -3, 0, 28) + Lb(PX, PY, .75, 2.7, 'y = f(x)', BLU, 's') + Tb(PX, PY, 2.3, -1.9, '기울기 0', RED, 's'); });
  var D4I7 = G({ x: [-3.2, 1.6], y: [-3.2, 3.2], uy: 25, xt: tk(-1), yt: tk(1), c: [PL([1, 3, 3, 1])], p: [P0(-1, 0)] },
    function (PX, PY) { return TS(PX, PY, -1, 0, 0, 30) + Lb(PX, PY, -.15, 2.6, 'y = (x + 1)^3', BLU, 'e', -8, 0) + Tb(PX, PY, -1.2, .42, '기울기 0', RED, 'e'); });

  // ───── 5. 극대와 극소 ─────
  /* 가까운 곳에서 가장 높은 점과 가장 낮은 점. v 0: 극대, 1: 극소 */
  var D4E1 = function (v) {
    var a = v ? 1 : -1, b = v ? -2 : 2;
    return G({ x: [-2.7, 2.7], y: [-3, 3], uy: 27, xt: tk(-1, 1), yt: tk(v ? -2 : 2), c: [PL([0, -3, 0, 1]), PL([0, -3, 0, 1], { col: 1, d: [a - .62, a + .62] })], d: [[a, 0, a, b], [0, b, a, b]], p: [] },
      function (PX, PY) { return rc(PX(a - .62), PY(3) - 2, PX(a + .62) - PX(a - .62), PY(-3) - PY(3) + 4, K.fAMB, 'none', 0, 4).replace('/>', ' fill-opacity=".45"/>') + ci(PX(a), PY(b), 4.4, RED) + tx(PX(a) + (v ? 4 : -4), PY(b) + (v ? 18 : -9), v ? '극소' : '극대', { z: 13, c: RED }) + Lb(PX, PY, 2.18, 1.7, 'y = f(x)', BLU, 's'); });
  };
  var D4EF = function (x) { return .3 * (x - 1.1) * (x - 1.1) * (x - 1.1) - 1.05 * (x - 1.1) + 1.9 + .1; };
  /* 극대·극소의 이름. o: 접선을 그린다 */
  var D4E2O = function (o) {
    var q = Math.sqrt(1.05 / .9), a = 1.1 - q + .5, F2 = function (x) { return D4EF(x - .5); }, b = 1.6 + q; a = 1.6 - q;
    return G({ x: [-.9, 4.6], y: [-.6, 3.8], uy: 36, xt: [], yt: [], c: [FN(F2, { d: [-.25, 3.95] })], d: [[a, 0, a, F2(a)], [b, 0, b, F2(b)], [0, F2(a), a, F2(a)], [0, F2(b), b, F2(b)]], p: [P0(a, F2(a)), P0(b, F2(b))] },
      function (PX, PY) { return (o ? TS(PX, PY, a, F2(a), 0, 19) + TS(PX, PY, b, F2(b), 0, 24) : '') + Ax(PX, PY, a, 'a') + Ax(PX, PY, b, 'b') + tx(PX(0) - 4, PY(F2(a)) + 4, '극댓값', { z: 11, a: 'e', c: RED }) + tx(PX(0) - 4, PY(F2(b)) + 4, '극솟값', { z: 11, a: 'e', c: RED }) + (o ? EX(PX(a) - 4, PY(F2(a)) - 9, 'f′(a) = 0', { c: RED }) + EX(PX(b) + 6, PY(F2(b)) + 18, 'f′(b) = 0', { c: RED }) : tx(PX(a) + 2, PY(F2(a)) - 9, '극대', { z: 12.5, c: RED }) + tx(PX(b) + 6, PY(F2(b)) + 17, '극소', { z: 12.5, c: RED, a: 's' })) + Lb(PX, PY, 3.75, 2.2, 'y = f(x)', BLU, 's', 4, 0); });
  };
  var D4E2 = D4E2O(0), D4E3 = D4E2O(1);
  /* v 0: f′(0) = 0 이지만 극값이 아니다(y = x³), 1: 극소이지만 f′(0) 이 없다(y = |x|) */
  var D4E4 = function (v) {
    return v ? G({ x: [-2.6, 2.6], y: [-.6, 2.8], uy: 45, xt: [], yt: [], c: [SG([-2.6, 2.6, 0, 0, 2.6, 2.6])], p: [] }, function (PX, PY) { return ci(PX(0), PY(0), 4.4, RED) + tx(PX(.25), PY(-.4), '극소', { z: 12.5, c: RED, a: 's' }) + Lb(PX, PY, 1.95, 1.5, 'y = |x|', BLU, 's'); })
      : G({ x: [-2.6, 2.6], y: [-3, 3], uy: 27, xt: [], yt: [], c: [PL([0, 0, 0, 1])], p: [P0(0, 0)] }, function (PX, PY) { return TS(PX, PY, 0, 0, 0, 32) + Lb(PX, PY, 1.55, 2.4, 'y = x^3', BLU, 's', 4, 0) + tx(PX(.3), PY(-.7), '극값이 아니다', { z: 12.5, c: RED, a: 's' }); });
  };
  /* 판정: 표와 그래프. v 0: 극대, 1: 극소 */
  var D4E5 = function (v) {
    var a = 1.9, f = v ? function (x) { return .9 * (x - a) * (x - a) + .7; } : function (x) { return 2.4 - .9 * (x - a) * (x - a); }, m = v ? 1.8 : -1.8;
    return ST(TB(v ? ['-', ['a', '0', 'f(a)', '극소'], '+'] : ['+', ['a', '0', 'f(a)', '극대'], '-']),
      G({ x: [-.9, 4.6], y: [-.6, 3.1], uy: 32, xt: [], yt: [], c: [FN(f, { d: [a - 1.45, a + 1.45] })], d: [[a, 0, a, f(a)]], p: [P0(a, f(a))] }, function (PX, PY) { return TS(PX, PY, a - .9, f(a - .9), -m * .9, 22, v ? GRN : RED) + TS(PX, PY, a + .9, f(a + .9), m * .9, 22, v ? RED : GRN) + TS(PX, PY, a, f(a), 0, 22, AMB) + Ax(PX, PY, a, 'a') + Lb(PX, PY, 3.55, v ? 1.6 : 1.7, 'y = f(x)', BLU, 's', 6, 0); }));
  };
  /* 도함수 y = (x + 1)(x − 3) */
  var D4E6 = G({ x: [-2.8, 4.8], y: [-4.8, 5], uy: 17, xt: tk(-1, 3), yt: [], c: [PL([-3, -2, 1], { col: 1 })], p: [P0(-1, 0), P0(3, 0)] },
    function (PX, PY) { return Lb(PX, PY, 1, 3.4, 'y = f′(x)', RED, 'm', 8, 0) + mt(PX(-2.05), PY(.7), '+', { z: 19, b: 1, c: RED }) + mt(PX(1), PY(-1.6), '−', { z: 19, b: 1, c: GRN }) + mt(PX(4.1), PY(.7), '+', { z: 19, b: 1, c: RED }); });
  var D4E6T = TB(['+', ['−1', '0', '', '극대'], '-', ['3', '0', '', '극소'], '+']);
  var D4E7T = TB(['+', ['1', '0', '5', '극대'], '-', ['3', '0', '1', '극소'], '+']);
  var D4E7 = G({ x: [-1, 5], y: [-1.6, 6.8], uy: 19.5, xt: tk(1, 3), yt: tk(1, 5), c: [PL([1, 9, -6, 1])], d: [[1, 0, 1, 5], [0, 5, 1, 5], [3, 0, 3, 1], [0, 1, 3, 1]], p: [P0(1, 5), P0(3, 1)] },
    function (PX, PY) { return Lb(PX, PY, 4.3, 2.9, 'y = f(x)', BLU, 's', 4, 0) + tx(PX(1), PY(5) - 8, '극대', { z: 12.5, c: RED, a: 's' }) + tx(PX(3) + 8, PY(1) + 15, '극소', { z: 12.5, c: RED, a: 's' }); });
  var D4E8T = TB(['-', ['−1', '0', '2', '극소'], '+', ['0', '0', '3', '극대'], '-', ['1', '0', '2', '극소'], '+']);
  var D4E8 = G({ x: [-2.4, 2.4], y: [-.8, 5.6], uy: 25, xt: tk(-1, 1), yt: tk(3), c: [PL([3, 0, -2, 0, 1])], d: [[-1, 0, -1, 2], [1, 0, 1, 2]], p: [P0(-1, 2), P0(0, 3), P0(1, 2)] },
    function (PX, PY) { return Lb(PX, PY, 1.8, 3.4, 'y = f(x)', BLU, 's', 4, 0) + tx(PX(0) + 7, PY(3) - 9, '극대', { z: 12.5, c: RED, a: 's' }) + tx(PX(-1) - 7, PY(2) + 18, '극소', { z: 12.5, c: RED, a: 'e' }) + tx(PX(1) + 7, PY(2) + 18, '극소', { z: 12.5, c: RED, a: 's' }); });
  /* 극값이 여러 개인 곡선: 왼쪽 극댓값이 오른쪽 극솟값보다 작다 */
  var D4E9 = (function () {
    var f = function (x) { return .5 * x + .85 + .8 * Math.sin(2.2 * x); }, X4s = [.845, 2.011, 3.701, 4.867];
    return G({ x: [-.6, 6.4], y: [-.5, 4.4], uy: 34, xt: [], yt: [], c: [FN(f, { d: [-.1, 5.9] })], d: X4s.map(function (x) { return [x, 0, x, f(x)]; }), p: X4s.map(function (x) { return P0(x, f(x)); }) },
      function (PX, PY) { return X4s.map(function (x, i) { return tx(PX(x) + (i % 2 ? 6 : 0), PY(f(x)) + (i % 2 ? 17 : -9), (i % 2 ? '극소' : '극대'), { z: 12.5, c: i === 0 || i === 3 ? RED : INK, a: i % 2 ? 's' : 'm' }) + mt(PX(x), PY(0) + 16, ['a', 'b', 'c', 'd'][i], { z: 14 }); }).join('') + Lb(PX, PY, 2.6, 3.4, 'y = f(x)', BLU, 'e'); });
  })();
  var D4E10T = TB(['-', ['0', '0', '0'], '-', ['1', '0', '−1', '극소'], '+']);
  var D4E10 = G({ x: [-1.3, 2], y: [-1.7, 2.6], uy: 38, xt: tk(1), yt: tk(-1), c: [PL([0, 0, 0, -4, 3])], d: [[1, 0, 1, -1], [0, -1, 1, -1]], p: [P0(1, -1), P0(0, 0)] },
    function (PX, PY) { return TS(PX, PY, 0, 0, 0, 24) + Lb(PX, PY, 1.5, 1.2, 'y = f(x)', BLU, 's', 4, 0) + tx(PX(1) + 8, PY(-1) + 15, '극소', { z: 12.5, c: RED, a: 's' }) + tx(PX(.1), PY(.35), '극값이 아니다', { z: 12.5, c: INK, a: 's' }); });

  // ───── 6. 극값의 조건으로 함수 구하기 ─────
  /* y = x³ + px. v: p = −3, 0, 3 */
  var D4X1 = function (v) {
    var p = [-3, 0, 3][v];
    return G({ x: [-2.6, 2.6], y: [-3.2, 3.2], uy: 25, xt: v ? [] : tk(-1, 1), yt: [], c: [PL([0, p, 0, 1])], p: v ? [P0(0, 0)] : [P0(-1, 2), P0(1, -2)] },
      function (PX, PY) { return (v === 1 ? TS(PX, PY, 0, 0, 0, 28) : v === 0 ? TS(PX, PY, -1, 2, 0, 26) + TS(PX, PY, 1, -2, 0, 26) : TS(PX, PY, 0, 0, 3, 28)) + Lb(PX, PY, [1.74, 1.6, 1.05][v], [-1, 2.4, 2.3][v], ['y = x^3 − 3x', 'y = x^3', 'y = x^3 + 3x'][v], BLU, 's', v ? 2 : 0, 0); });
  };
  /* y = a² − 3a 의 부호로 a 의 값의 범위 */
  var D4X3 = G({ x: [-2, 5], y: [-2.9, 4.2], uy: 23, xn: 'a', xt: tk(3), yt: [], c: [PL([0, -3, 1])], p: [] },
    function (PX, PY) { return RX(PX, PY, null, 0, 0, 0, -2, 5) + RX(PX, PY, 3, null, 0, 0, -2, 5) + Lb(PX, PY, 1.5, 2.6, 'y = a^2 − 3a', BLU, 'm') + EX(PX(1.5), PY(-1.25), 'D < 0', { c: INK, a: 'm' }); });
  /* 점 (α, β) 에서 극대인 곡선 */
  var D4X4 = (function () {
    var q = Math.sqrt(1.05 / .9), a = 1.6 - q, F2 = function (x) { return D4EF(x - .5); }, b = F2(a);
    return G({ x: [-1, 4.6], y: [-.6, 3.8], uy: 36, xt: [], yt: [], c: [FN(F2, { d: [.05, 3.95] })], d: [[a, 0, a, b], [0, b, a, b]], p: [P0(a, b)] },
      function (PX, PY) { return TS(PX, PY, a, b, 0, 19) + Ax(PX, PY, a, 'α') + Ay(PX, PY, b, 'β') + Lb(PX, PY, 1.05, 3.05, 'f′(α) = 0', RED, 's') + Lb(PX, PY, 1.05, 3.6, 'f(α) = β', INK, 's') + Lb(PX, PY, 3.75, 2.2, 'y = f(x)', BLU, 's', 4, 0); });
  })();
  var D4X5T = TB(['+', ['0', '0', '2', '극대'], '-', ['2', '0', '−2', '극소'], '+']);
  var D4X5 = G({ x: [-1.7, 3.7], y: [-3, 3], uy: 27, xt: tk(2), yt: tk(-2, 2), c: [PL([2, 0, -3, 1])], d: [[2, 0, 2, -2], [0, -2, 2, -2]], p: [P0(0, 2), P0(2, -2)] },
    function (PX, PY) { return Lb(PX, PY, 3.05, 1.4, 'y = f(x)', BLU, 's', 2, 0) + tx(PX(0) + 7, PY(2) - 8, '극대', { z: 12.5, c: RED, a: 's' }) + tx(PX(2) + 7, PY(-2) + 15, '극소', { z: 12.5, c: RED, a: 's' }); });
  var D4X6 = (function () {
    var r = Math.sqrt(3);
    return G({ x: [-2, 4], y: [-10, 5], uy: 11, xt: [], yt: [], c: [PL([-6, -6, 3], { col: 1 })], p: [P0(1 - r, 0), P0(1 + r, 0)] },
      function (PX, PY) { return mt(PX(1 - r) - 7, PY(0) + 16, 'α', { z: 15, a: 'e' }) + mt(PX(1 + r) + 7, PY(0) + 16, 'β', { z: 15, a: 's' }) + Lb(PX, PY, 1.3, 3, 'y = f′(x)', RED, 'm') + mt(PX(-1.45), PY(1.2), '+', { z: 19, b: 1, c: RED }) + mt(PX(1), PY(-4), '−', { z: 19, b: 1, c: GRN }) + mt(PX(3.5), PY(1.2), '+', { z: 19, b: 1, c: RED }); });
  })();
  /* 구한 두 쌍을 도함수의 그래프로 확인. v 0: a = 4, b = −11, 1: a = −3, b = 3 */
  var D4X7 = function (v) {
    return G({ x: [-4.8, 2.8], y: [-17, 9], uy: 6.6, xt: tk(1), yt: [], c: [PL(v ? [3, -6, 3] : [-11, 8, 3], { col: 1 })], p: [P0(1, 0)] },
      function (PX, PY) { return Lb(PX, PY, v ? -.9 : -1.35, v ? 5.6 : 4.4, 'y = f′(x)', RED, v ? 'e' : 'm') + (v ? mt(PX(.35), PY(3.4), '+', { z: 17, b: 1, c: RED }) + mt(PX(1.7), PY(3.4), '+', { z: 17, b: 1, c: RED }) : mt(PX(.35), PY(-4.6), '−', { z: 17, b: 1, c: GRN }) + mt(PX(1.62), PY(1.4), '+', { z: 17, b: 1, c: RED })); });
  };

  // ───── 7. 도함수의 그래프와 그래프의 개형 ─────
  /* 위: y = f(x), 아래: y = f′(x). v: x = −1.5, −1, 0, 1, 1.5 */
  var D4G1 = function (v) {
    var a = [-1.5, -1, 0, 1, 1.5][v], m = 3 * a * a - 3, c = m > .01 ? RED : m < -.01 ? GRN : AMB, X = [-2.4, 2.4];
    return ST(G({ x: X, y: [-2.6, 2.6], uy: 18, xt: [], yt: [], c: [PL([0, -3, 0, 1])], d: [[a, -2.6, a, D4C3(a)]], p: [] }, function (PX, PY) { return TS(PX, PY, a, D4C3(a), m, 30, c, 2.6) + ci(PX(a), PY(D4C3(a)), 4, BLU) + Lb(PX, PY, 2.75, -1.6, 'y = f(x)', BLU, 'e'); }),
      G({ x: X, y: [-3.8, 5.4], uy: 10.5, xt: tk(-1, 1), yt: [], c: [PL([-3, 0, 3], { col: 1 })], d: [[a, 5.4, a, m]], p: [] }, function (PX, PY) { return ln(PX(a), PY(0), PX(a), PY(m), c, 3) + ci(PX(a), PY(m), 4.2, c) + Lb(PX, PY, 2.75, -2.4, 'y = f′(x)', RED, 'e'); }));
  };
  /* 도함수의 그래프가 x축을 지나는 모양 셋. v 0: 양에서 음, 1: 음에서 양, 2: 닿기만 */
  var D4G2 = function (v) {
    var d = [function (x) { return 1.3 * (1.6 - x); }, function (x) { return 1.3 * (x - 1.6); }, function (x) { return .9 * (x - 1.6) * (x - 1.6); }][v], f = [function (x) { return 1.9 - .65 * (x - 1.6) * (x - 1.6); }, function (x) { return .95 + .65 * (x - 1.6) * (x - 1.6); }, function (x) { return 1.2 + .4 * Math.pow(x - 1.6, 3); }][v], X = [-.7, 4.2], S = [['+', '−'], ['−', '+'], ['+', '+']][v];
    return ST(G({ x: X, y: [-2, 2.2], uy: 21, xt: [], yt: [], c: [FN(d, { col: 1, d: [.1, 3.1] })], p: [P0(1.6, 0)] }, function (PX, PY) { return Lb(PX, PY, 3.2, [-1.2, 1.4, 1.3][v], 'y = f′(x)', RED, 's') + S.map(function (q, i) { return mt(PX(v === 2 ? (i ? 2.78 : .42) : i ? 2.35 : .85), PY(q === '+' ? .22 : -.75), q, { z: 18, b: 1, c: q === '+' ? RED : GRN }); }).join('') + mt(PX(1.6) + (v === 0 ? -5 : v === 1 ? 5 : 0), PY(0) + (v === 2 ? 18 : 16), 'a', { z: 14, a: v === 2 ? 'm' : v ? 's' : 'e' }); }),
      G({ x: X, y: [-.5, 2.7], uy: 27, xt: [], yt: [], c: [FN(f, { d: [.15, 3.05] })], d: [[1.6, 0, 1.6, f(1.6)]], p: [P0(1.6, f(1.6))] }, function (PX, PY) { return TS(PX, PY, 1.6, f(1.6), 0, 22, AMB) + Ax(PX, PY, 1.6, 'a') + tx(PX(1.6) + (v ? 8 : 0), PY(f(1.6)) + (v === 0 ? -9 : 17), ['극대', '극소', '극값이 아니다'][v], { z: 12.5, c: RED, a: v ? 's' : 'm' }) + Lb(PX, PY, 3.15, [.85, 1.9, 2.1][v], 'y = f(x)', BLU, 's'); }));
  };
  /* 도함수 y = (x + 2)(x − 1)(x − 3)² 꼴 */
  var D4G3F = function (x) { return .1 * (x + 2) * (x - 1) * (x - 3) * (x - 3); };
  var D4G3O = function (o) {
    return G({ x: [-3, 4.6], y: [-3.9, 3.3], uy: 23, xt: tk(-2, 1, 3), yt: [], c: [FN(D4G3F, { col: 1 })], p: [P0(-2, 0), P0(1, 0), P0(3, 0)] },
      function (PX, PY) { return Lb(PX, PY, 1.45, 2.2, 'y = f′(x)', RED, 's') + (o ? [[-2.55, .35, '+'], [-.75, -1.25, '−'], [1.95, .75, '+'], [4.25, .5, '+']].map(function (q) { return mt(PX(q[0]), PY(q[1]), q[2], { z: 18, b: 1, c: q[2] === '+' ? RED : GRN }); }).join('') : ''); });
  };
  var D4G3 = D4G3O(0), D4G3S = D4G3O(1);
  var D4G3T = TB(['+', ['−2', '0', '', '극대'], '-', ['1', '0', '', '극소'], '+', ['3', '0', ''], '+']);
  /* 개형 그리는 순서: y = −x³ + 3x² − 1. v 0: 표, 1: 점, 2: 곡선 */
  var D4G4T = TB(['-', ['0', '0', '−1', '극소'], '+', ['2', '0', '3', '극대'], '-']);
  var D4G4 = function (v) {
    if (v === 0) return D4G4T;
    return ST(D4G4T, G({ x: [-1.5, 3.7], y: [-1.9, 3.9], uy: 21, xt: tk(2), yt: tk(3), c: v === 2 ? [PL([-1, 0, 3, -1])] : [], d: [[2, 0, 2, 3], [0, 3, 2, 3]], p: [P0(0, -1), P0(2, 3)] }, function (PX, PY) { return mt(PX(0) + 7, PY(-1) + 15, '−1', { z: 11.5, a: 's' }) + (v === 2 ? Lb(PX, PY, 2.95, 1.6, 'y = f(x)', BLU, 's', 2, 0) : TS(PX, PY, 0, -1, 0, 20) + TS(PX, PY, 2, 3, 0, 20)); }));
  };
  var D4G5T = TB(['+', ['−1', '0', '4', '극대'], '-', ['1', '0', '0', '극소'], '+']);
  var D4G5 = G({ x: [-2.7, 2.7], y: [-1.4, 5.2], uy: 25, xt: tk(-2, -1, 1), yt: tk(2, 4), c: [PL([2, -3, 0, 1])], d: [[-1, 0, -1, 4], [-1, 4, 0, 4]], p: [P0(-1, 4), P0(1, 0), P0(0, 2), P0(-2, 0)] },
    function (PX, PY) { return Lb(PX, PY, .12, 4.75, 'y = x^3 − 3x + 2', BLU, 's'); });
  /* 사차함수의 모양. v 0: 골짜기 둘, 1: 한쪽이 평평, 2: 골짜기 하나 */
  var D4G6 = function (v) {
    var c = [[0, 0, -2, 0, 1], [0, 0, 0, -4, 3], [0, 0, 0, 0, 1]][v], q = [[-1, 0, 1], [0, 1], [0]][v], f = function (x) { return c.reduce(function (s, k, i) { return s + k * Math.pow(x, i); }, 0); };
    return G({ x: [-2, 2], y: [-1.7, 2.9], uy: 34, xt: v === 0 ? tk(-1, 1) : v === 1 ? tk(1) : [], yt: [], c: [PL(c)], p: q.map(function (x) { return P0(x, f(x)); }) },
      function (PX, PY) { return q.map(function (x) { return TS(PX, PY, x, f(x), 0, 20); }).join('') + Lb(PX, PY, .15, 2.3, ['y = x^4 − 2x^2', 'y = 3x^4 − 4x^3', 'y = x^4'][v], BLU, 's', 4, 0); });
  };
  var D4G7T = TB(['-', ['−1', '0', '0', '극소'], '+', ['0', '0', '1', '극대'], '-', ['1', '0', '0', '극소'], '+']);
  var D4G7 = G({ x: [-2, 2], y: [-.6, 3.5], uy: 38, xt: tk(-1, 1), yt: tk(1), c: [PL([1, 0, -2, 0, 1])], p: [P0(-1, 0), P0(0, 1), P0(1, 0)] },
    function (PX, PY) { return Lb(PX, PY, .12, 2.6, 'y = x^4 − 2x^2 + 1', BLU, 's', 2, 0); });
  /* 도함수 y = x² − 2x */
  var D4G8 = G({ x: [-1.6, 3.6], y: [-1.7, 2.7], uy: 38, xt: tk(1, 2), yt: tk(-1), c: [PL([0, -2, 1], { col: 1 })], d: [[1, 0, 1, -1], [0, -1, 1, -1]], p: [P0(0, 0), P0(2, 0), P0(1, -1)] },
    function (PX, PY) { return Lb(PX, PY, 1, 1.7, 'y = f′(x)', RED, 'm'); });
  var D4G8T = TB(['+', ['0', '0', '', '극대'], '-', ['2', '0', '', '극소'], '+']);

  // ───── 8. 최댓값과 최솟값 ─────
  var D4C0 = function (x) { return x * x * x - 3 * x * x; };
  /* y = x³ − 3x² 을 구간을 바꾸어 본다. v: [−1, 1], [1, 3], [−1, 3] */
  var D4C1 = function (v) {
    var I = [[-1, 1], [1, 3], [-1, 3]][v], hi = [[0], [3], [0, 3]][v], lo = [[-1], [2], [-1, 2]][v];
    return G({ x: [-1.9, 3.9], y: [-4.9, 1.6], uy: 26, xt: [], yt: [], c: [PL([0, 0, -3, 1], { thin: 1, dash: 1 }), PL([0, 0, -3, 1], { d: I })], d: [], p: [P0(I[0], D4C0(I[0])), P0(I[1], D4C0(I[1]))] },
      function (PX, PY) {
        return RX(PX, PY, I[0], I[1], 1, 1) + hi.map(function (x) { return ci(PX(x), PY(0), 4.6, RED); }).join('') + lo.map(function (x) { return ci(PX(x), PY(-4), 4.6, GRN); }).join('') +
          tx(PX(hi[0]) + (hi[0] ? -6 : 8), PY(0) - 11, '최대', { z: 12.5, c: RED, a: hi[0] ? 'e' : 's' }) + (hi[1] ? tx(PX(3) - 6, PY(0) - 11, '최대', { z: 12.5, c: RED, a: 'e' }) : '') + lo.map(function (x) { return tx(PX(x) + (x < 0 ? 9 : 0), PY(-4) + (x < 0 ? 5 : 18), '최소', { z: 12.5, c: GRN, a: x < 0 ? 's' : 'm' }); }).join('') +
          (v !== 1 ? mt(PX(-1), PY(0) - 9, '−1', { z: 13 }) : '') + (v !== 2 ? mt(PX(1) + (v ? -4 : 4), PY(0) + (v ? -9 : -9), '1', { z: 13 }) : '') + (v ? mt(PX(3) + 8, PY(0) + 17, '3', { z: 13 }) : '');
      });
  };
  /* 닫힌구간에서의 최대·최소: 극값과 양 끝의 값 */
  var D4C2 = (function () {
    var q = Math.sqrt(1.05 / .9), F2 = function (x) { return D4EF(x - .5); }, a = 1.6 - q, b = 1.6 + q, s = -.02, e = 3.95;
    s = .1; return G({ x: [-1, 4.7], y: [-.6, 4.2], uy: 34, xt: [], yt: [], c: [FN(F2, { d: [s, e] })], d: [[s, 0, s, F2(s)], [e, 0, e, F2(e)], [a, 0, a, F2(a)], [b, 0, b, F2(b)]], p: [P0(s, F2(s)), P0(e, F2(e)), P0(a, F2(a)), P0(b, F2(b))] },
      function (PX, PY) { return tx(PX(a), PY(F2(a)) - 9, '극댓값', { z: 12, c: INK }) + tx(PX(b) + 6, PY(F2(b)) + 17, '극솟값', { z: 12, c: GRN, a: 's' }) + mt(PX(e) + 6, PY(F2(e)) - 7, 'f(b)', { z: 14, a: 'e', c: RED, b: 1 }) + mt(PX(s) - 6, PY(F2(s)) + 3, 'f(a)', { z: 14, a: 'e', b: 1 }) + mt(PX(s) + 3, PY(0) + 16, 'a', { z: 14, a: 's' }) + Ax(PX, PY, e, 'b') + Lb(PX, PY, 2.2, 2.85, 'y = f(x)', BLU, 's', 4, 0); });
  })();
  var D4C3T = TB([['0', '', '1'], '-', ['1', '0', '−1', '극소'], '+', ['3', '', '19']]);
  var D4C3G = G({ x: [-1, 4], y: [-3, 21.5], uy: 7, xt: tk(1, 3), yt: tk(19), c: [PL([1, -3, 0, 1], { d: [0, 3] })], d: [[3, 0, 3, 19], [0, 19, 3, 19], [1, 0, 1, -1]], p: [P0(0, 1), P0(1, -1), P0(3, 19)] },
    function (PX, PY) { return tx(PX(3) + 7, PY(19) + 4, '최대', { z: 12.5, c: RED, a: 's' }) + tx(PX(1) + 8, PY(-1) + 11, '최소', { z: 12.5, c: GRN, a: 's' }) + Lb(PX, PY, 2.2, 10.5, 'y = f(x)', BLU, 'e'); });
  var D4C4T = TB([['−2', '', '8'], '-', ['−1', '0', '−1', '극소'], '+', ['0', '0', '0', '극대'], '-', ['1', '0', '−1']]);
  var D4C4 = G({ x: [-2.9, 2.1], y: [-2, 9], uy: 15.5, xt: tk(-2, -1, 1), yt: tk(8), c: [PL([0, 0, -2, 0, 1], { d: [-2, 1] })], d: [[-2, 0, -2, 8], [-2, 8, 0, 8], [-1, 0, -1, -1], [1, 0, 1, -1]], p: [P0(-2, 8), P0(-1, -1), P0(0, 0), P0(1, -1)] },
    function (PX, PY) { return tx(PX(-2) - 7, PY(8) + 4, '최대', { z: 12.5, c: RED, a: 'e' }) + tx(PX(-1), PY(-1) + 17, '최소', { z: 12.5, c: GRN }) + tx(PX(1), PY(-1) + 17, '최소', { z: 12.5, c: GRN }) + Lb(PX, PY, -1.72, 4.2, 'y = f(x)', BLU, 's', 2, 0); });
  var D4C5 = G({ x: [-1, 4], y: [-2.4, 22.6], uy: 7, xt: tk(1, 3), yt: tk(1, 21), c: [PL([3, -3, 0, 1], { d: [0, 3] })], d: [[3, 0, 3, 21], [0, 21, 3, 21], [1, 0, 1, 1], [0, 1, 1, 1]], p: [P0(0, 3), P0(1, 1), P0(3, 21)] },
    function (PX, PY) { return tx(PX(3) + 7, PY(21) + 4, '최대', { z: 12.5, c: RED, a: 's' }) + tx(PX(1), PY(1) - 11, '최소', { z: 12.5, c: GRN }) + Lb(PX, PY, 2.2, 12.5, 'y = f(x)', BLU, 'e'); });
  /* 정사각형 종이의 네 귀퉁이를 잘라 상자 접기 */
  F.c4box = function () {
    var s = '', S = 108, X = 8, Y = 26, q = 22, i;
    s += rc(X, Y, S, S, K.fBLU, INK, 1.4); [[0, 0], [1, 0], [0, 1], [1, 1]].forEach(function (c) { s += rc(X + c[0] * (S - q), Y + c[1] * (S - q), q, q, PAPER, GRY, 1.1).replace('/>', ' stroke-dasharray="3 3"/>'); });
    s += rc(X + q, Y + q, S - 2 * q, S - 2 * q, 'none', INK, 1).replace('/>', ' stroke-dasharray="4 3"/>');
    s += mt(X + q / 2, Y - 6, 'x', { z: 14, c: RED, b: 1 }) + mt(X + S / 2, Y - 6, '12 − 2x', { z: 13.5, c: BLU, b: 1 }) + mt(X + S - q / 2, Y - 6, 'x', { z: 14, c: RED, b: 1 }) + ln(X, Y + S + 9, X + S, Y + S + 9, GRY, 1) + mt(X + S / 2, Y + S + 23, '12', { z: 14 });
    s += ar(122, 80, 141, 80, RED, 2);
    var A = [160, 112], w = 64, h = 21, dx = 22, dy = -18;   // 접은 상자
    s += pa('M' + A[0] + ' ' + (A[1] - h) + 'l' + w + ' 0l' + dx + ' ' + dy + 'l' + -w + ' 0z', '#ffffff', INK, 1.3) + pa('M' + A[0] + ' ' + (A[1] - h) + 'v' + h + 'h' + w + 'v' + -h + 'z', K.fBLU, INK, 1.4) + pa('M' + (A[0] + w) + ' ' + A[1] + 'l' + dx + ' ' + dy + 'v' + -h + 'l' + -dx + ' ' + -dy + 'z', K.fBLU, INK, 1.4) + pa('M' + (A[0] + 7) + ' ' + (A[1] - h - 2) + 'l' + (dx - 6) + ' ' + (dy + 4) + 'h' + (w - 12), 'none', GRY, 1);
    s += mt(A[0] + w / 2, A[1] + 17, '12 − 2x', { z: 13.5, c: BLU, b: 1 }) + mt(A[0] - 7, A[1] - 6, 'x', { z: 14, c: RED, b: 1, a: 'e' }) + mt(A[0] + w + dx / 2 + 7, A[1] + 5, '12 − 2x', { z: 13, c: BLU, b: 1, a: 's' });
    return svg(166, s);
  };
  /* 상자의 부피: 세로 눈금은 실제 부피, 그림은 1/16 로 줄여 그린다 */
  var D4BXT = TB([['0', '', ''], '+', ['2', '0', '128', '극대'], '-', ['6', '', '']], { nm: 'V' });
  var D4BXG = G({ x: [-1, 7.4], y: [-1.2, 9.6], uy: 15, yn: 'V', xt: tk(2, 6), yt: [[8, '128']], c: [FN(function (x) { return x * (12 - 2 * x) * (12 - 2 * x) / 16; }, { d: [0, 6] })], d: [[2, 0, 2, 8], [0, 8, 2, 8]], p: [O0(0, 0), P0(2, 8), O0(6, 0)] },
    function (PX, PY) { return TS(PX, PY, 2, 8, 0, 24) + tx(PX(2) + 28, PY(8) - 5, '최대', { z: 12.5, c: RED, a: 's' }) + mt(PX(4.3), PY(4.1), 'V = x(12 − 2x)^2', { z: 13.5, c: BLU, b: 1, a: 's', it: 1 }); });
  /* 곡선 y = 3 − x² 과 x축 사이의 직사각형 */
  var D4RCO = function (t) {
    return G({ x: [-2.6, 2.6], y: [-.8, 3.6], uy: 38, xt: [], yt: tk(3), c: [PL([3, 0, -1])], d: [], p: [] },
      function (PX, PY) { var h = 3 - t * t; return rc(PX(-t), PY(h), PX(t) - PX(-t), PY(0) - PY(h), K.fAMB, AMB, 1.8).replace('/>', ' fill-opacity=".75"/>') + ci(PX(t), PY(h), 4, BLU) + mt(PX(t), PY(0) + 16, 'x', { z: 14, b: 1, c: RED }) + mt(PX(-t), PY(0) + 16, '−x', { z: 14 }) + EX(PX(t) + 8, PY(h) + 2, '(x, 3 − x^2)', { c: BLU }) + Lb(PX, PY, .75, 2.95, 'y = 3 − x^2', BLU, 's') + mt(PX(0) + 8, PY(h / 2), '3 − x^2', { z: 13, a: 's' }) + mt(PX(-t / 2) - 4, PY(0) - 6, '2x', { z: 13 }); });
  };
  var D4RC = D4RCO(1);
  var D4RCT = TB([['0', '', ''], '+', ['1', '0', '4', '극대'], '-', ['√3', '', '']], { nm: 'S' });
  var D4RCG = G({ x: [-.7, 2.5], y: [-.8, 5], uy: 27, yn: 'S', xt: tk(1), yt: tk(4), c: [PL([0, 6, 0, -2], { d: [0, Math.sqrt(3)] })], d: [[1, 0, 1, 4], [0, 4, 1, 4]], p: [O0(0, 0), P0(1, 4), O0(Math.sqrt(3), 0)] },
    function (PX, PY) { return TS(PX, PY, 1, 4, 0, 24) + mt(PX(Math.sqrt(3)), PY(0) + 17, '√3', { z: 13 }) + tx(PX(1) + 28, PY(4) - 5, '최대', { z: 12.5, c: RED, a: 's' }) + mt(PX(1.6) + 4, PY(2.2), 'S = 6x − 2x^3', { z: 13.5, c: BLU, b: 1, a: 's', it: 1 }); });
  var D4C8 = G({ x: [-1.9, 4.9], y: [-6, 18], uy: 7.3, xt: tk(-1, 2, 4), yt: tk(-4, 16), c: [PL([0, 0, -3, 1], { d: [-1, 4] })], d: [[-1, 0, -1, -4], [2, 0, 2, -4], [4, 0, 4, 16], [0, 16, 4, 16], [-1, -4, 2, -4]], p: [P0(-1, -4), P0(0, 0), P0(2, -4), P0(4, 16)] },
    function (PX, PY) { return tx(PX(0) + 7, PY(0) - 8, '극대', { z: 12.5, c: INK, a: 's' }) + tx(PX(4) + 6, PY(16) + 4, '최대', { z: 12.5, c: RED, a: 's' }) + Lb(PX, PY, 3.35, 7.5, 'y = f(x)', BLU, 'e', -4, 0); });

  // ───── 9. 방정식의 실근의 개수 ─────
  /* y = x³ − 3x + k. v: k = 1, 2, 3. o.lab 이면 극값의 부호를 적는다 */
  var D4RT = function (v, lab) {
    var k = v + 1, f = function (x) { return x * x * x - 3 * x + k; }, rs = [[-1.8794, .3473, 1.5321], [-2, 1], [-2.1038]][v];
    return G({ x: [-2.9, 3.9], y: [-2.2, 5.6], uy: 21.5, xt: [], yt: [], c: [PL([k, -3, 0, 1])], d: lab ? [[-1, 0, -1, k + 2], [1, 0, 1, k - 2]] : [], p: lab ? [P0(-1, k + 2), P0(1, k - 2)] : [] },
      function (PX, PY) { return rs.map(function (r) { return ci(PX(r), PY(0), 4.4, RED); }).join('') + Lb(PX, PY, 2.22, 2.5, ['y = x^3 − 3x + 1', 'y = x^3 − 3x + 2', 'y = x^3 − 3x + 3'][v], BLU, 's') + (lab ? tx(PX(-1), PY(k + 2) - 9, '극댓값 ' + (k + 2), { z: 12, a: 'e', c: RED }) + tx(PX(1) + (v === 2 ? 6 : 0), PY(k - 2) + (v === 2 ? 16 : 18), '극솟값 ' + sgn(k - 2), { z: 12, a: v === 2 ? 's' : 'm', c: GRN }) : ''); });
  };
  var D4R2 = function (v) { return D4RT(v, 0); }, D4R7 = function (v) { return D4RT(v, 1); };
  var D4R3T = TB(['+', ['−1', '0', '3', '극대'], '-', ['1', '0', '−1', '극소'], '+']);
  var D4R3 = D4RT(0, 1), D4R10 = D4RT(1, 0);
  /* y = x³ − 3x² 과 직선 y = k. v: k = 1, 0, −2, −4, −5 */
  var D4R4 = function (v) {
    var k = [1, 0, -2, -4, -5][v], r = Math.sqrt(3), rs = [[3.1038], [0, 3], [1 - r, 1, 1 + r], [-1, 2], [-1.1038]][v];
    return G({ x: [-2, 4.2], y: [-5.8, 1.9], uy: 22, xt: tk(2), yt: tk(-4), c: [PL([0, 0, -3, 1]), PL([k], { col: 1 })], d: k === -4 ? [] : [[2, 0, 2, -4], [0, -4, 2, -4]], p: rs.map(function (x) { return P0(x, k); }) },
      function (PX, PY) { return rs.map(function (x) { return ci(PX(x), PY(k), 4.2, RED); }).join('') + Lb(PX, PY, 4.6, k, 'y = ' + sgn(k), RED, 'e', 0, -6) + Lb(PX, PY, 3, -2.9, 'y = x^3 − 3x^2', BLU, 's'); });
  };
  /* 두 그래프의 교점 */
  var D4R5 = (function () {
    var f = function (x) { return .35 * (x - .4) * (x - 1.8) * (x - 3.2) + 1.9; }, g = function (x) { return .45 * x + 1.0; }, rs = [], x, a, b, i;
    for (x = -.6; x < 4.2; x += .01) { a = f(x) - g(x); b = f(x + .01) - g(x + .01); if (a * b < 0) rs.push(x + .01 * a / (a - b)); }
    return G({ x: [-1, 4.6], y: [-.6, 3.8], uy: 36, xt: [], yt: [], c: [FN(f, { d: [-.35, 3.95] }), FN(g, { col: 1, d: [-.8, 4.4] })], d: rs.map(function (r) { return [r, 0, r, g(r)]; }), p: rs.map(function (r) { return P0(r, g(r)); }) },
      function (PX, PY) { return rs.map(function (r) { return ci(PX(r), PY(0), 4, RED); }).join('') + Lb(PX, PY, .95, 3, 'y = f(x)', BLU, 's') + Lb(PX, PY, 4.55, 1.95, 'y = g(x)', RED, 'e', 8, 0) + tx(PX(2.2), PY(0) + 17, '실근', { z: 12.5, c: RED }); });
  })();
  var D4MXT = G({ x: [-2.7, 3], y: [-3, 5.6], uy: 20, xt: tk(-1, 2), yt: tk(2), c: [PL([0, -3, 0, 1], { thin: 1, dash: 1, d: [-2.1, 2.32] }), PL([0, -3, 0, 1], { d: [-2.1, -1] }), PL([2], { d: [-1, 2] }), PL([0, -3, 0, 1], { d: [2, 2.32] })], d: [[-1, 0, -1, 2], [2, 0, 2, 2]], p: [P0(-1, 2), P0(2, 2)] }, function (PX, PY) { return Lb(PX, PY, .3, .55, 'y = f(x)', BLU, 's') + Tb(PX, PY, .75, 2, '최댓값', RED, 'm', 0, -8); });
  var D4SPN = G({ tall: 1, x: [-3, 3.6], y: [-9.5, 17.5], uy: 9, xt: tk(-1, 2), yt: tk(3), c: [PL([1, 0, 0, 1], { d: [-2.18, 2.5] }), PL([3, 3], { thin: 1, d: [-2.9, 3.1] }), PL([3, 5], { col: 1, dash: 1, d: [-2.4, 2.75] })], p: [P0(0, 3), P0(-1, 0), P0(2, 9)] }, function (PX, PY) { return Lb(PX, PY, 2.6, 8.2, 'm = 3', BLU, 's') + Lb(PX, PY, 1.9, 12.5, 'm = 5', RED, 'e', -9, 0) + Lb(PX, PY, .35, -3.6, 'y = x^3 + 1', BLU, 's') + [[-2, -7], [1 - Math.SQRT2, 8 - 5 * Math.SQRT2], [1 + Math.SQRT2, 8 + 5 * Math.SQRT2]].map(function (q) { return ci(PX(q[0]), PY(q[1]), 3.2, RED, RED, 1); }).join(''); });   /* 접선 y = 3x + 3: 접점 (−1, 0), 다시 만나는 점 (2, 9) */
  var D4R6 = G({ x: [-2.8, 2.8], y: [-3, 3], uy: 27, xt: tk(-1, 1), yt: [], c: [PL([0, -3, 0, 1]), PL([1], { col: 1 })], d: [[-1, 0, -1, 2], [1, 0, 1, -2]], p: [P0(-1, 2), P0(1, -2)] },
    function (PX, PY) { return HL(PX, PY, -2.8, 2.8, 2) + HL(PX, PY, -2.8, 2.8, -2) + Lb(PX, PY, 3.1, 1, 'y = k', RED, 'e', 0, -6) + Lb(PX, PY, 3.1, 2, 'y = 2', AMB, 'e', 0, -6) + Lb(PX, PY, 3.1, -2, 'y = −2', AMB, 'e', 0, -6) + Lb(PX, PY, 1.84, -.72, 'y = x^3 − 3x', BLU, 's'); });
  /* 그래프 문제: 극대 A(0, 4), 극소 B(2, −2) */
  var D4R8 = ['graph', { g: { x: [-2, 4], y: [-3, 5], uy: 21, c: [{ k: 'poly', c: [4, 0, -4.5, 1.5] }], p: [[0, 4, 1, 'A', -11, -5], [2, -2, 1, 'B', 0, 17]], t: [[3.05, 3.2, 'y = f(x)', 'e']] } }];
  var D4R8S = G({ x: [-2, 4], y: [-3, 5], uy: 21, xt: tk(2), yt: [], c: [PL([4, 0, -4.5, 1.5]), PL([1], { col: 1 })], d: [], p: [P0(0, 4), P0(2, -2)] },
    function (PX, PY) { return HL(PX, PY, -2, 4, 4) + HL(PX, PY, -2, 4, -2) + Lb(PX, PY, 4.3, 1, 'y = k', RED, 'e', 0, -6) + Lb(PX, PY, 4.3, 4, 'y = 4', AMB, 'e', 0, -6) + Lb(PX, PY, 4.3, -2, 'y = −2', AMB, 'e', 0, -6); });
  var D4R9 = G({ x: [-2, 4.2], y: [-5.4, 1.9], uy: 23, xt: tk(2), yt: tk(-4), c: [PL([0, 0, -3, 1]), PL([-2], { col: 1 })], d: [[2, 0, 2, -4], [0, -4, 2, -4]], p: [] },
    function (PX, PY) { var r = Math.sqrt(3); return [1 - r, 1, 1 + r].map(function (x, i) { return ln(PX(x), PY(-2), PX(x), PY(0), GRY, 1, '3 3') + ci(PX(x), PY(-2), 4, RED) + ci(PX(x), PY(0), 3.6, i ? RED : GRN); }).join('') + Lb(PX, PY, 4.6, -2, 'y = −k', RED, 'e', 0, -6) + tx(PX(1 - r) - 4, PY(0) - 9, '음수', { z: 12, c: GRN }) + tx(PX(1.9), PY(0) - 9, '양수 2개', { z: 12, c: RED }); });

  // ───── 10. 부등식 ─────
  /* y = x⁴ − 4x + k. v: k = 2, 3, 4 */
  var D4Q1 = function (v) {
    var k = v + 2;
    return G({ x: [-1.6, 2.8], y: [-1.9, 5.2], uy: 23.5, xt: tk(1), yt: [], c: [PL([k, -4, 0, 0, 1])], d: v === 1 ? [] : [[1, 0, 1, k - 3]], p: [P0(1, k - 3)] },
      function (PX, PY) { return (v === 0 ? RX(PX, PY, .5404, 1.3961, 0, 0, 0, 0, RED) : '') + EX(PX(0) + 6, PY(4.4), ['y = x^4 − 4x + 2', 'y = x^4 − 4x + 3', 'y = x^4 − 4x + 4'][v], { c: BLU, z: 12.5 }) + tx(PX(1) + (v === 2 ? 10 : 0), PY(k - 3) + (v === 2 ? 4 : 18), v === 0 ? '최솟값 −1' : v === 1 ? '최솟값 0' : '최솟값 1', { z: 12.5, c: RED, a: v === 2 ? 's' : 'm' }).replace('y="' + r1(PY(0) + 18) + '"', 'y="' + r1(PY(0) + 32) + '"'); });
  };
  /* 두 그래프 사이의 세로 간격 h(x) = f(x) − g(x) */
  var D4Q2 = (function () {
    var f = function (x) { return .32 * (x - 1.8) * (x - 1.8) + 2.1; }, g = function (x) { return .28 * x + .75; };
    return G({ x: [-1, 4.8], y: [-.6, 3.8], uy: 36, xt: [], yt: [], c: [FN(f, { d: [-.35, 4.05] }), FN(g, { d: [-.7, 4.5] })], p: [] },
      function (PX, PY) { return [.3, 2.2375, 3.5].map(function (x, i) { return ar(PX(x), PY(g(x)) - 1, PX(x), PY(f(x)) + 3, i === 1 ? RED : AMB, i === 1 ? 2.6 : 1.6); }).join('') + tx(PX(2.2375) - 7, PY(1.68) + 4, '가장 짧은 곳', { z: 12, c: RED, a: 'e' }) + Lb(PX, PY, 1.05, 3.1, 'y = f(x)', BLU, 's') + Lb(PX, PY, 3.6, 1.25, 'y = g(x)', BLU, 's', 4, 4); });
  })();
  var D4Q3A = G({ x: [-.8, 2.6], y: [-.8, 6], uy: 25, xt: tk(1), yt: tk(2, 3), c: [PL([2, 0, 0, 1], { d: [0, 2.6] }), PL([0, 3], { col: 1, d: [0, 2.6] })], d: [[1, 0, 1, 3], [0, 3, 1, 3]], p: [P0(0, 2), P0(0, 0), P0(1, 3)] },
    function (PX, PY) { return Lb(PX, PY, 1.2, 5.2, 'y = x^3 + 2', BLU, 'e', 14, 0) + Lb(PX, PY, 1.35, 2.6, 'y = 3x', RED, 's', 4, 0); });
  var D4Q3T = TB([['0', '', '2'], '-', ['1', '0', '0', '극소'], '+'], { nm: 'h' });
  var D4Q3 = G({ x: [-.8, 2.6], y: [-.9, 4.6], uy: 29, xt: tk(1), yt: tk(2), c: [PL([2, -3, 0, 1], { d: [0, 2.6] })], p: [P0(0, 2), P0(1, 0)] },
    function (PX, PY) { return Lb(PX, PY, 1.45, 3, 'y = x^3 − 3x + 2', BLU, 'e', 0, 0) + tx(PX(1), PY(0) + 31, '최솟값 0', { z: 12.5, c: RED }); });
  var D4Q5T = TB([['0', '', 'k'], '-', ['2', '0', 'k − 4', '극소'], '+']);
  var D4Q5 = G({ x: [-.8, 3.8], y: [-.9, 5.2], uy: 27, xt: tk(2), yt: tk(4), c: [PL([4, 0, -3, 1], { d: [0, 3.8] })], p: [P0(0, 4), P0(2, 0)] },
    function (PX, PY) { return Lb(PX, PY, .95, 4.2, 'y = x^3 − 3x^2 + 4', BLU, 's', -8, 0) + tx(PX(2), PY(0) + 31, '최솟값 0', { z: 12.5, c: RED }); });
  var D4Q6T = TB([['0', '', 'k'], '+', ['1', '0', 'k + 4', '극대'], '-', ['3', '0', 'k']]);
  var D4Q6 = G({ x: [-.9, 4.3], y: [-1.6, 11.9], uy: 12.5, xt: tk(1, 3), yt: tk(6), c: [PL([6, 9, -6, 1], { d: [0, 3] }), PL([10], { col: 1 })], d: [[1, 0, 1, 10], [3, 0, 3, 6], [0, 6, 3, 6]], p: [P0(0, 6), P0(1, 10), P0(3, 6)] },
    function (PX, PY) { return Lb(PX, PY, 4.65, 10, 'y = 10', RED, 'e', 0, -6) + Lb(PX, PY, 2.35, 8.4, 'y = f(x)', BLU, 's', 6, 0); });
  /* 곡선 y = x³ + k 와 직선 y = 3x (x ≥ 0). v 0: k = 2, 1: k = 3 */
  var D4Q7 = function (v) {
    return G({ x: [-.8, 2.6], y: [-.8, 6], uy: 25, xt: tk(1), yt: v ? tk(3) : tk(2), c: [PL([v + 2, 0, 0, 1], { d: [0, 2.6] }), PL([0, 3], { col: 1, d: [0, 2.6] })], d: v ? [] : [[1, 0, 1, 3]], p: v ? [P0(0, 3), P0(0, 0)] : [P0(0, 2), P0(0, 0), P0(1, 3)] },
      function (PX, PY) { return Lb(PX, PY, 1.1, 5.4, v ? 'y = x^3 + 3' : 'y = x^3 + 2', BLU, 'e', 10, 0) + Lb(PX, PY, 1.35, 2.3, 'y = 3x', RED, 's', 4, 0) + (v ? '' : ci(PX(1), PY(3), 4.4, RED) + tx(PX(1) - 7, PY(3) - 9, '만난다', { z: 12.5, c: RED, a: 'e' })); });
  };

  // ───── 11. 속도와 가속도 ─────
  /* 비탈을 굴러 내려가는 공을 1초마다 찍는다: x = t². v: 몇 초까지 */
  F.c4ball = function (o) {
    var v = o.v || 0, X = function (x) { return 26 + x * 27; }, Y = 76, s = '', i, a, b;
    s += ln(12, Y, 288, Y, INK, 1.3) + K.head(293, Y, 0, INK, 7) + tx(289, Y + 18, '(m)', { z: 12 });
    for (i = 0; i <= 9; i++) s += ln(X(i), Y - 3.5, X(i), Y + 3.5, INK, 1) + mt(X(i), Y + 18, String(i), { z: 13 });
    for (i = 0; i <= v; i++) { s += ci(X(i * i), Y - 13, 9, i === v ? BLU : K.fBLU, BLU, 1.4) + mt(X(i * i), Y - 30, 't = ' + i, { z: 12.5, c: i === v ? BLU : INK, b: i === v ? 1 : 0 }); }
    for (i = 1; i <= v; i++) { a = X((i - 1) * (i - 1)); b = X(i * i); s += pa('M' + a + ' ' + (Y + 26) + 'Q' + (a + b) / 2 + ' ' + (Y + 52) + ' ' + b + ' ' + (Y + 26), 'none', RED, 1.6) + mt((a + b) / 2, Y + 56, '+' + (2 * i - 1), { z: 14, c: RED, b: 1 }); }
    return svg(142, s);
  };
  var D4BALL = function (v) { return ['c4ball', { v: v }]; };
  /* 수직선 위의 점 P: 위치 x, 속도의 방향 */
  F.c4line = function () {
    var Y = 58, X = function (x) { return 90 + x * 30; }, s = ln(14, Y, 284, Y, INK, 1.4) + K.head(290, Y, 0, INK, 7), i;
    for (i = -2; i <= 6; i++) if (i === 0) s += ln(X(0), Y - 5, X(0), Y + 5, INK, 1.2) + mt(X(0), Y + 20, 'O', { z: 14, up: 1 });
    s += ci(X(3.4), Y, 6, BLU) + mt(X(3.4), Y - 14, 'P', { z: 14, up: 1, b: 1, c: BLU }) + mt(X(3.4), Y + 20, 'x', { z: 15, b: 1, c: BLU }) + ar(X(3.4) + 10, Y - 9, X(3.4) + 56, Y - 9, RED, 2.4) + tx(X(3.4) + 34, Y - 19, '속도', { z: 12.5, c: RED });
    s += pa('M' + X(0) + ' ' + (Y + 30) + 'v8H' + r1(X(3.4)) + 'v-8', 'none', GRY, 1.2) + tx((X(0) + X(3.4)) / 2, Y + 54, '위치', { z: 12.5 });
    return svg(122, s);
  };
  /* x = t³ − 6t² + 9t. v 0: 위치, 1: 속도, 2: 가속도의 그래프 */
  var D4V2 = function (v) {
    return v === 0 ? G({ x: [-.7, 4.6], y: [-.9, 5], uy: 27, xn: 't', yn: 'x', xt: tk(1, 2, 3, 4), yt: tk(4), c: [PL([0, 9, -6, 1], { d: [0, 4.2] })], d: [[1, 0, 1, 4], [0, 4, 1, 4]], p: [P0(0, 0), P0(1, 4), P0(3, 0)] }, function (PX, PY) { return TS(PX, PY, 1, 4, 0, 22) + TS(PX, PY, 3, 0, 0, 22) + Lb(PX, PY, 1.9, 3.7, 'x = t^3 − 6t^2 + 9t', BLU, 's', -2, 0); })
      : v === 1 ? G({ x: [-.7, 4.6], y: [-4, 10], uy: 12, xn: 't', yn: 'v', xt: tk(1, 2, 3, 4), yt: tk(9), c: [PL([9, -12, 3], { col: 1, d: [0, 4.05] })], p: [P0(0, 9), P0(1, 0), P0(3, 0), P0(2, -3)] }, function (PX, PY) { return Lb(PX, PY, .75, 6.6, 'v = 3t^2 − 12t + 9', RED, 's'); })
      : G({ x: [-.7, 4.6], y: [-13, 13], uy: 6.4, xn: 't', yn: 'a', xt: tk(1, 2, 3, 4), yt: tk(-12), c: [PL([-12, 6], { d: [0, 4.05] })], p: [P0(0, -12), P0(2, 0)] }, function (PX, PY) { return Lb(PX, PY, .95, 8, 'a = 6t − 12', BLU, 's'); });
  };
  /* x = 4t − t² 의 접선. v: t = 1, 2, 3 */
  var D4V3 = function (v) {
    var t = v + 1, x = 4 * t - t * t, m = 4 - 2 * t, c = [RED, AMB, GRN][v];
    return G({ x: [-.7, 4.8], y: [-.8, 4.9], uy: 29, xn: 't', yn: 'x', xt: [[t, String(t)]], yt: [], c: [PL([0, 4, -1], { d: [0, 4] })], d: [[t, 0, t, x]], p: [P0(0, 0), P0(4, 0)] },
      function (PX, PY) { return TS(PX, PY, t, x, m, 44, c, 2.6) + ci(PX(t), PY(x), 4.2, BLU) + tx(PX([1.55, 2, 2.45][v]), PY([2.45, 4.38, 2.45][v]), ['기울기 2', '기울기 0', '기울기 −2'][v], { z: 12.5, c: c, a: ['s', 'm', 'e'][v] }) + Lb(PX, PY, 3.75, 1.75, 'x = 4t − t^2', BLU, 's', 2, 0); });
  };
  var D4V4 = G({ x: [-.7, 3.3], y: [-4.2, 6.8], uy: 15, xn: 't', yn: 'x', xt: tk(1, 2), yt: tk(-3), c: [PL([0, -4, 0, 1], { d: [0, 3] })], d: [[0, -3, 1, -3], [1, 0, 1, -3]], p: [P0(0, 0), P0(2, 0)] },
    function (PX, PY) { return TS(PX, PY, 2, 0, 8, 46) + ci(PX(2), PY(0), 4.2, BLU) + tx(PX(2.42), PY(2.2), '기울기 8', { z: 12.5, c: RED, a: 's' }) + Lb(PX, PY, 1.95, 4.6, 'x = t^3 − 4t', BLU, 'e', 14, 0); });
  var D4V5 = G({ x: [-.7, 4.6], y: [-11, 4.4], uy: 11, xn: 't', yn: 'v', xt: tk(2), yt: tk(2, -10), c: [PL([2, -12, 3], { d: [0, 4.15] })], d: [[2, 0, 2, -10], [0, -10, 2, -10]], p: [P0(0, 2)] },
    function (PX, PY) { return TS(PX, PY, 2, -10, 0, 30) + ci(PX(2), PY(-10), 4.2, BLU) + Lb(PX, PY, 1.05, 2.1, 'v = 3t^2 − 12t + 2', BLU, 's') + tx(PX(2.75), PY(-10) + 4, '기울기 0', { z: 12.5, c: RED, a: 's' }); });
  var D4V6 = G({ x: [-.6, 3], y: [-.8, 6.2], uy: 24, xn: 't', yn: 'v', xt: tk(1), yt: tk(2, 5), c: [PL([5, -6, 3], { d: [0, 2.2] })], d: [[1, 0, 1, 2], [0, 2, 1, 2]], p: [P0(0, 5)] },
    function (PX, PY) { return TS(PX, PY, 1, 2, 0, 30) + ci(PX(1), PY(2), 4.2, BLU) + Lb(PX, PY, .75, 5.2, 'v = 3t^2 − 6t + 5', BLU, 's', -8, 0) + tx(PX(1.5), PY(1.45), '기울기 0', { z: 12.5, c: RED, a: 's' }); });
  var D4V7 = G({ x: [-.7, 4.9], y: [-4, 23], uy: 6.4, xn: 't', yn: 'h', xt: tk(2), yt: tk(20), c: [PL([0, 20, -5], { d: [0, 4] })], d: [[2, 0, 2, 20], [0, 20, 2, 20]], p: [P0(0, 0)] },
    function (PX, PY) { return TS(PX, PY, 2, 20, 0, 26) + ci(PX(2), PY(20), 4.2, BLU) + TS(PX, PY, 4, 0, -20, 24, GRN) + ci(PX(4), PY(0), 4.2, BLU) + tx(PX(2.72), PY(20) + 1, '속도 0', { z: 12.5, c: RED, a: 's' }) + tx(PX(3.98), PY(8), '속도 −20', { z: 12.5, c: GRN, a: 's' }) + Lb(PX, PY, 3.28, 14, 'h = 20t − 5t^2', BLU, 's') + mt(PX(4) - 8, PY(0) + 16, '4', { z: 11.5 }); });
  /* 속도 −20 과 10 을 화살표로 */
  F.c4arr = function () {
    var X = function (v) { return 178 + v * 7.4; }, s = ln(14, 92, 284, 92, INK, 1.3) + K.head(290, 92, 0, INK, 7);
    [-20, -10, 0, 10].forEach(function (v) { s += ln(X(v), 87, X(v), 97, INK, 1.1) + mt(X(v), 112, sgn(v), { z: 14 }); });
    s += ln(X(0), 14, X(0), 87, GRY, 1, '3 3') + ar(X(0), 30, X(-20), 30, GRN, 3) + ar(X(0), 66, X(10), 66, RED, 3) + tx((X(0) + X(-20)) / 2, 20, '속도 −20, 속력 20', { z: 12.5, c: GRN }) + tx(X(0) - 8, 71, '속도 10, 속력 10', { z: 12.5, c: RED, a: 'e' });
    return svg(120, s);
  };

  // ───── 12. 운동 방향 ─────
  /* x = t³ − 6t² + 9t 의 움직임. v: 시각 0 ~ 4 */
  F.c4mv = function (o) {
    var v = o.v || 0, X = function (x) { return 42 + x * 54; }, ps = [0, 4, 2, 0, 4], s = ln(16, 104, 286, 104, INK, 1.4) + K.head(292, 104, 0, INK, 7), i, y;
    for (i = 0; i <= 4; i++) s += ln(X(i), 100, X(i), 108, INK, 1.1) + mt(X(i), 124, String(i), { z: 14 });
    var leg = function (a, b, yy, c, full) { return ar(X(a), yy, X(b), yy, c, full ? 2.8 : 2); };
    if (v >= 1) s += leg(0, 4, 26, RED, 1); if (v === 2) s += leg(4, 2, 50, GRN, 1); if (v >= 3) s += leg(4, 0, 50, GRN, 1); if (v >= 4) s += leg(0, 4, 74, RED, 1);
    if (v >= 1) s += tx(X(2), 18, '0초부터 1초까지', { z: 11.5, c: RED }); if (v >= 2) s += tx(X(v === 2 ? 3 : 2), 43, v === 2 ? '1초부터 2초까지' : '1초부터 3초까지', { z: 11.5, c: GRN }); if (v >= 4) s += tx(X(2), 67, '3초부터 4초까지', { z: 11.5, c: RED });
    s += ci(X(ps[v]), 104, 7, BLU) + mt(X(ps[v]), 93, 'P', { z: 13.5, up: 1, b: 1, c: BLU });
    return svg(134, s);
  };
  var D4MVE = function (v) { return ['c4mv', { v: v }]; };
  /* 속도의 그래프 v = 3(t − 1)(t − 3) 과 방향 */
  var D4U1 = G({ x: [-.7, 4.7], y: [-4.4, 10], uy: 11.8, xn: 't', yn: 'v', xt: tk(1, 3), yt: [], c: [PL([9, -12, 3], { col: 1, d: [0, 4.1] })], p: [P0(1, 0), P0(3, 0)] },
    function (PX, PY) { return tx(PX(.58), PY(6), '양의 방향', { z: 12.5, c: RED, a: 's' }) + tx(PX(2), PY(-3) + 17, '음의 방향', { z: 12.5, c: GRN }) + ar(PX(.1) + 6, PY(1.2), PX(.75), PY(1.2), RED, 2) + ar(PX(2.45), PY(-1.2), PX(1.55), PY(-1.2), GRN, 2) + ar(PX(3.62), PY(1.2), PX(4.25), PY(1.2), RED, 2) + tx(PX(3.55), PY(2.05), '양의 방향', { z: 12.5, c: RED, a: 's' }); });
  var D4U2 = G({ x: [-1, 9.4], y: [-11.4, 8.4], uy: 8.6, xn: 't', yn: 'v', xt: tk(5), yt: tk(-10), c: [PL([-10, 2], { col: 1, d: [0, 9] })], p: [P0(0, -10), P0(5, 0)] },
    function (PX, PY) { return Lb(PX, PY, 5.2, 5, 'v = 2t − 10', RED, 'e') + mt(PX(2.1), PY(-2.9), '−', { z: 19, b: 1, c: GRN }) + mt(PX(8.2), PY(2), '+', { z: 19, b: 1, c: RED }); });
  var D4U3 = G({ x: [-.6, 3.3], y: [-4.2, 8], uy: 13.5, xn: 't', yn: 'v', xt: tk(2), yt: [], c: [PL([0, -6, 3], { col: 1, d: [0, 2.9] })], p: [P0(0, 0), P0(2, 0)] },
    function (PX, PY) { return TS(PX, PY, 2, 0, 6, 30, AMB) + ci(PX(2), PY(0), 4.2, RED) + Lb(PX, PY, 2.35, 5.2, 'v = 3t^2 − 6t', RED, 'e') + mt(PX(1), PY(-1.6), '−', { z: 19, b: 1, c: GRN }) + mt(PX(2.85), PY(1.3), '+', { z: 19, b: 1, c: RED }) + tx(PX(2.15), PY(-2), '기울기 6', { z: 12.5, c: AMB, a: 's' }); });
  var D4U4 = G({ x: [-.7, 4.6], y: [-1.7, 5], uy: 25, xn: 't', yn: 'x', xt: tk(3), yt: tk(3), c: [PL([0, -2, 1], { d: [0, 3.45] }), PL([0, 4, -1], { col: 1, d: [0, 4.3] })], d: [[3, 0, 3, 3], [0, 3, 3, 3]], p: [P0(0, 0), P0(3, 3)] },
    function (PX, PY) { return EX(PX(3.5), PY(4.15), 'P', { c: BLU }) + EX(PX(4.2), PY(.7), ['Q'], { c: RED }) + Lb(PX, PY, 1.35, -1.35, 'x = t^2 − 2t', BLU, 's', 4, 0) + Lb(PX, PY, 1.95, 4.45, 'x = 4t − t^2', RED, 'm', 6, 0); });
  /* 속도의 그래프에서 빨라지는 때와 느려지는 때. v: 네 구간 */
  var D4U5 = function (v) {
    var I = [[0, 1], [1, 2], [2, 3], [3, 4.05]][v], f = function (t) { return 3 * (t - 1) * (t - 3); }, up = v % 2, a = v % 2 ? I[0] + .2 : I[0] + .15, b = v % 2 ? I[1] - .12 : I[1] - .2;
    return G({ x: [-.7, 4.7], y: [-4.6, 10], uy: 11.8, xn: 't', yn: 'v', xt: tk(1, 2, 3), yt: [], c: [PL([9, -12, 3], { thin: 1, d: [0, 4.05] }), PL([9, -12, 3], { col: 1, d: I })], p: [] },
      function (PX, PY) { return [a, b].map(function (t) { return ln(PX(t), PY(0), PX(t), PY(f(t)), up ? RED : GRN, 3.4); }).join('') + tx(PX(2), PY(6.6), up ? '점점 빨라진다' : '점점 느려진다', { z: 13, c: up ? RED : GRN }) + Lb(PX, PY, 2, 4.4, ['v > 0, a < 0', 'v < 0, a < 0', 'v < 0, a > 0', 'v > 0, a > 0'][v], INK, 'm'); });
  };
  var D4U6 = ['graph', { g: { x: [-.6, 4.7], y: [-.9, 5], uy: 27, xn: 't', yn: 'x', c: [{ k: 'poly', c: [0, 9, -6, 1], d: [0, 4.15] }], p: [[1, 4, 1, ''], [3, 0, 1, '']], t: [[2.6, 3.4, 'x = f(t)', 's']] } }];
  var D4U6S = G({ x: [-.6, 4.7], y: [-.9, 5], uy: 27, xn: 't', yn: 'x', xt: tk(1, 3), yt: [], c: [PL([0, 9, -6, 1], { d: [0, 4.15] })], p: [P0(1, 4), P0(3, 0)] },
    function (PX, PY) { var g = function (t) { return t * t * t - 6 * t * t + 9 * t; }; return TS(PX, PY, 1, 4, 0, 22, AMB) + TS(PX, PY, 3, 0, 0, 22, AMB) + Ago(PX, PY, g, .18, .5, 15, 0, RED) + Ago(PX, PY, g, 1.7, 2.3, 12, -4, GRN) + Ago(PX, PY, g, 3.55, 3.9, 13, 2, RED) + tx(PX(.95), PY(1.3), '증가', { z: 12.5, c: RED }) + tx(PX(2.35), PY(2.6), '감소', { z: 12.5, c: GRN, a: 's' }) + tx(PX(4.2), PY(1.1), '증가', { z: 12.5, c: RED, a: 's' }); });
  var D4U7 = G({ x: [-.7, 2.8], y: [-1, 5.4], uy: 26, xn: 't', yn: 'v', xt: tk(1), yt: tk(3), c: [PL([3, -6, 3], { col: 1, d: [0, 2.3] })], p: [P0(0, 3), P0(1, 0)] },
    function (PX, PY) { return Lb(PX, PY, .6, 3.6, 'v = 3(t − 1)^2', RED, 's') + mt(PX(.35), PY(.5), '+', { z: 18, b: 1, c: RED }) + mt(PX(1.65), PY(.45), '+', { z: 18, b: 1, c: RED }) + tx(PX(1.16), PY(-.62), '닿기만 한다', { z: 12.5, c: INK, a: 's' }); });

  // ════════ 도함수의 활용 (C4) · 글 ════════
  var X4 = 'x<sup>4</sup>', T2 = 't<sup>2</sup>', T3 = 't<sup>3</sup>', sq = function (s) { return s + '<sup>2</sup>'; }, cu = function (s) { return s + '<sup>3</sup>'; };
  var TX = function (t) { return '<span class="tx">' + t + '</span>'; }, un = function (n, u, j) { return NB(n + (u.indexOf('<') > 0 ? TX('&nbsp;') + '<span class="up">' + u.replace(/<.*/, '') + '</span>' + '<sup>3</sup>' : TX('&nbsp;' + u)) + (j || '')); };
  var x1 = 'x<sub>1</sub>', x2 = 'x<sub>2</sub>', SQ3 = rt('3'), DQ = fr('D', '4'), LT = ' &lt; ', GT = ' &gt; ';
  L.add('C4', [
    // ───────── 1. 접선의 방정식 ─────────
    { id: 'tan', n: '접선의 방정식', s: '접점과 기울기를 알면 직선이 정해진다', ty: ['tan', 'perp', 'tanmeet'], chk: ['C4.tan'],
      gist: { f: D4TG, box: ['함수 f(x) 가 x = a 에서 미분가능할 때', '곡선 y = f(x) 위의 점 (a, f(a)) 에서의 접선의 방정식은', 'y − f(a) = f′(a)(x − a)'],
        t: ['접선은 <em>접점 (a, f(a))</em> 를 지나고 <em>기울기가 f′(a)</em> 인 직선이다. 2가지만 구하면 된다.',
          '예를 들어 곡선 y = ' + X2 + ' 위의 점 (3, 9) 에서는 (' + X2 + ')′ = 2x 이므로 접선의 기울기가 2 × 3 = 6 이다.', ['y − 9 = 6(x − 3)', 'y = 6x − 9'], 'x = 0 을 넣으면 y = −9 이므로 이 접선의 y절편은 −9 다.'] },
      cards: [
        { k: 'hook', h: '굽은 길 위의 전조등', f: D4LAMP, ctl: { k: 'tabs', o: ['처음', '가운데', '나중'], v: 0 },
          t0: ['밤에 굽은 길을 달리는 자동차의 전조등 불빛은 길을 따라 휘지 않는다. 자동차가 있는 그 자리에서 <em>나아가는 방향으로 곧게</em> 뻗는다.'],
          cap: '위에서 내려다본 그림이다. 붉은 점선은 자동차가 나아가는 방향으로 그은 직선이다.',
          t: ['길을 곡선, 자동차를 곡선 위의 점으로 보면 이 직선이 그 점에서의 <em>접선</em>이다. 자동차가 움직이면 접선도 바뀐다.', '곡선 위의 점과 그 점에서의 기울기를 알면 접선을 식으로 쓸 수 있다.'] },
        { k: 'see', h: '점을 옮기면 접선도 바뀐다', f: D4T1, ctl: { k: 'tabs', o: ['a = −1', 'a = 0', 'a = 1', 'a = 2'], v: 0 },
          t0: ['곡선 y = ' + X2 + ' 위의 점 (a, ' + sq('a') + ') 에서의 접선을 본다. a 의 값을 바꾸어 보자.'],
          cap: function (v) { return ['접점은 (−1, 1), 접선의 기울기는 −2 다.', '접점은 (0, 0), 접선의 기울기는 0 이다. 접선이 x축이다.', '접점은 (1, 1), 접선의 기울기는 2 다.', '접점은 (2, 4), 접선의 기울기는 4 다.'][v]; },
          t: ['f(x) = ' + X2 + ' 이라 하면 f′(x) = 2x 이므로 점 (a, ' + sq('a') + ') 에서의 접선의 기울기는 2a 다. 이 점을 지나고 기울기가 2a 인 직선은', ['y − ' + sq('a') + ' = 2a(x − a)', 'y = 2ax − ' + sq('a')], '그림의 네 접선은 모두 이 식에 a 의 값을 넣은 것이다. a = 2 를 넣으면 y = 4x − 4 다.'] },
        { k: 'rule', h: '접선의 방정식', f: D4TG, cap: '접점 (a, f(a)) 를 지나고 기울기가 f′(a) 인 직선이다.',
          box: ['함수 f(x) 가 x = a 에서 미분가능할 때', '곡선 y = f(x) 위의 점 (a, f(a)) 에서의 접선의 방정식은', 'y − f(a) = f′(a)(x − a)'],
          ex: ['곡선 y = ' + X2 + ' 위의 점 (1, 1) 에서는 (' + X2 + ')′ = 2x 이므로 접선의 기울기가 2 다.', NB('y − 1 = 2(x − 1) 이므로') + ' ' + NB('y = 2x − 1')],
          t: ['점 (' + x1 + ', y<sub>1</sub>) 을 지나고 기울기가 m 인 직선의 방정식은 y − y<sub>1</sub> = m(x − ' + x1 + ') 이다. 여기에 접점 (a, f(a)) 와 접선의 기울기 f′(a) 를 넣은 것이다.', '구하는 차례는 언제나 같다.',
            [NO('①') + NB('f′(x) 를') + ' 구한다.', NO('②') + NB('f′(a) 로') + ' 접선의 기울기를 구한다.', NO('③') + '점 (a, f(a)) 를 지나고 기울기가 f′(a) 인 직선의 식을 쓴다.']] },
        { k: 'walk', h: '곡선 위의 점에서의 접선', q: '곡선 y = ' + X3 + ' − 2x + 1 위의 점 (1, 0) 에서의 접선의 방정식을 구하시오.',
          steps: [['f(x) = ' + X3 + ' − 2x + 1 이라 하면 ' + NB('f(1) = 1 − 2 + 1 = 0'), '점 (1, 0) 은 곡선 위의 점이 맞다.'],
            [NB('f′(x) = 3' + X2 + ' − 2 이므로') + ' ' + NB('f′(1) = 3 − 2 = 1'), '접점의 x좌표 1 을 넣으면 접선의 기울기다.'],
            ['y − 0 = 1 × (x − 1)', '점 (1, 0) 을 지나고 기울기가 1 인 직선이다.'],
            ['y = x − 1', '그림에서 직선이 점 (1, 0) 에서 곡선에 접한다.', D4W0(0)]], a: 'y = x − 1' },
        { k: 'walk', h: '접선의 y절편 구하기', q: '곡선 y = ' + X2 + ' + 2x − 1 위의 점 (1, 2) 에서의 접선의 y절편은?',
          steps: [['f(x) = ' + X2 + ' + 2x − 1 이라 하면 ' + NB('f′(x) = 2x + 2'), 'f(1) = 1 + 2 − 1 = 2 이므로 점 (1, 2) 는 곡선 위의 점이다.'],
            ['f′(1) = 2 + 2 = 4', '점 (1, 2) 에서의 접선의 기울기다.'],
            ['y − 2 = 4(x − 1)', '점 (1, 2) 를 지나고 기울기가 4 인 직선이다.'],
            ['y = 4x − 2', '괄호를 풀어 정리한다.'],
            ['x = 0 일 때 y = −2', '접선이 y축과 만나는 점의 y좌표가 y절편이다.', D4W1]], a: '−2' },
        { k: 'walk', h: '접선에 수직인 직선', q: UP('곡선 y = ' + X2 + ' 위의 점 P(1, 1) 을 지나고, 점 P 에서의 접선에 수직인 직선의 방정식을 구하시오.'),
          steps: [['f(x) = ' + X2 + ' 이라 하면 ' + NB('f′(x) = 2x 이므로') + ' ' + NB('f′(1) = 2'), UP('점 P 에서의 접선의 기울기는 2 다.')],
            [NB('2m = −1 에서') + ' ' + NB('m = −' + fr('1', '2')), '구하는 직선의 기울기를 m 이라 했다. 서로 수직인 두 직선의 기울기의 곱은 −1 이다.'],
            ['y − 1 = −' + fr('1', '2') + '(x − 1)', UP('점 P(1, 1) 을 지나는 직선이다.')],
            ['y = −' + fr('1', '2') + 'x + ' + fr('3', '2'), '그림의 초록색 직선이다. 접선과 직각으로 만난다.', D4W2]], a: 'y = −' + fr('1', '2') + 'x + ' + fr('3', '2'),
          ask: ['접선의 기울기가 0 이면 어떻게 될까?', '접선이 x축에 평행하므로 그 접선에 수직인 직선은 y축에 평행하다. 접점의 x좌표가 a 이면 직선 x = a 다. 기울기의 곱을 −1 로 두는 방법은 쓸 수 없다.'] },
        { k: 'walk', h: '접선이 곡선과 다시 만나는 점', q: '곡선 y = ' + X3 + ' − 2x + 1 위의 점 (1, 0) 에서의 접선이 이 곡선과 다시 만나는 점의 좌표를 구하시오.',
          steps: [['y = x − 1', '점 (1, 0) 에서의 접선이다. y′ = 3' + X2 + ' − 2 에 x = 1 을 넣으면 기울기가 1 이다.'],
            [NB(X3 + ' − 2x + 1 = x − 1 에서') + ' ' + NB(X3 + ' − 3x + 2 = 0'), '곡선과 접선이 만나는 점의 x좌표는 이 방정식의 근이다.'],
            [sq('(x − 1)') + '(x + 2) = 0', 'x = 1 인 점에서 접하므로 ' + sq('(x − 1)') + ' 이 인수다. 상수항이 2 이므로 나머지 인수는 x + 2 다.'],
            ['x = 1 또는 x = −2', 'x = 1 은 접점이다. 다시 만나는 점의 x좌표는 −2 다.'],
            ['y = −2 − 1 = −3', '접선의 식 y = x − 1 에 x = −2 를 넣는다.', D4W0(1)]], a: '(−2, −3)' },
        { k: 'trap', h: '기울기 자리에 도함수를 그대로 쓰는 실수', q: '곡선 y = ' + X2 + ' 위의 점 (3, 9) 에서의 접선의 방정식은?', f: D4T7, cap: '붉은 점선은 잘못 쓴 식의 그래프다. 점 (3, 9) 를 지나지만 직선이 아니다.',
          bad: 'f′(x) = 2x 이므로 ' + NB('y − 9 = 2x(x − 3) 이다.'), good: '접선의 기울기는 하나의 수다. f′(3) = 6 이므로 ' + NB('y − 9 = 6(x − 3),') + ' ' + NB('곧 y = 6x − 9 다.'),
          t: ['y − 9 = 2x(x − 3) 을 정리하면 y = 2' + X2 + ' − 6x + 9 다. ' + X2 + ' 이 들어 있으므로 직선의 방정식이 아니다.', 'f′(x) 는 x 의 값에 따라 달라지는 함수다. <em>접점의 x좌표를 넣은 f′(a)</em> 가 그 점에서의 접선의 기울기다.'] }
      ] },
    // ───────── 2. 기울기가 주어진 접선 ─────────
    { id: 'tanm', n: '기울기가 주어진 접선', s: '기울기에서 접점을 거꾸로 찾는다', ty: ['tanm', 'tanmin', 'noslope'], chk: ['C4.tanm'],
      gist: { f: D4TF, box: ['미분가능한 함수 f(x) 에 대하여 곡선 y = f(x) 에 접하고 기울기가 m 인 직선은', 'f′(t) = m 인 t 의 값을 구한 뒤', 'y − f(t) = m(x − t)'],
        t: ['접점을 모르므로 <em>접점의 x좌표를 t 로 놓는다</em>. 기울기가 m 이라는 조건이 t 의 값을 정한다.',
          '예를 들어 곡선 y = ' + X2 + ' − 3x + 2 에 접하고 기울기가 1 인 직선은 2t − 3 = 1 에서 t = 2 다. 접점이 (2, 0) 이므로', [NB('y − 0 = 1 × (x − 2)'), NB('y = x − 2')], '이 접선의 y절편은 −2 다.'] },
      cards: [
        { k: 'see', h: '직선을 위로 밀면', f: D4SH, ctl: { k: 'tabs', o: ['k = −4', 'k = −2', 'k = 1'], v: 0 },
          t0: ['곡선 y = ' + X2 + ' − 3x + 2 와 기울기가 1 인 직선 y = x + k 가 있다. k 의 값이 커지면 직선이 위로 평행하게 움직인다.'],
          cap: function (v) { return ['직선 y = x − 4 는 곡선과 만나지 않는다.', '직선 y = x − 2 는 점 (2, 0) 에서 곡선에 접한다.', '직선 y = x + 1 은 곡선과 두 점에서 만난다.'][v]; },
          t: ['직선이 곡선에 접하는 순간은 k = −2 일 때 한 번이다. 그때의 직선 y = x − 2 가 <em>기울기가 1 인 접선</em>이다.', '접하는 점에서는 접선의 기울기가 직선의 기울기 1 과 같다. 그래서 밀어 보지 않아도 y′ = 1 인 곳을 찾으면 접점이 나온다. ' + NB('y′ = 2x − 3 = 1 에서') + ' x = 2 다.'] },
        { k: 'rule', h: '기울기가 m 인 접선 구하기', f: D4TF, cap: '접점을 (t, f(t)) 로 놓으면 그 점에서의 접선의 기울기는 f′(t) 다. 이 값이 m 이다.',
          box: ['미분가능한 함수 f(x) 에 대하여 곡선 y = f(x) 에 접하고 기울기가 m 인 직선은', NO('①') + '접점을 (t, f(t)) 로 놓는다.', NO('②') + NB('f′(t) = m') + ' 을 풀어 t 의 값을 구한다.', NO('③') + NB('y − f(t) = m(x − t)') + ' 에 t 의 값을 넣는다.'],
          ex: ['곡선 y = ' + X2 + ' 에 접하고 기울기가 4 인 직선은 2t = 4 에서 t = 2, 접점은 (2, 4) 다.', NB('y − 4 = 4(x − 2) 이므로') + ' ' + NB('y = 4x − 4')],
          t: ['접점이 주어지면 접점에서 기울기를 구한다. 기울기가 주어지면 거꾸로 <em>기울기에서 접점을 찾는다</em>.', '② 에서 t 의 값이 여러 개 나오면 접점마다 접선을 구한다.'] },
        { k: 'walk', h: '기울기가 1 인 접선', q: '곡선 y = ' + X2 + ' − 3x + 2 에 접하고 기울기가 1 인 직선의 y절편은?',
          steps: [['f(x) = ' + X2 + ' − 3x + 2 라 하면 ' + NB('f′(x) = 2x − 3'), '접점을 (t, f(t)) 로 놓는다.'],
            [NB('2t − 3 = 1 에서') + ' ' + NB('t = 2'), '접선의 기울기가 1 이므로 f′(t) = 1 이다.'],
            ['f(2) = 4 − 6 + 2 = 0', '접점은 (2, 0) 이다.'],
            [NB('y − 0 = 1 × (x − 2) 이므로') + ' ' + NB('y = x − 2'), '점 (2, 0) 을 지나고 기울기가 1 인 직선이다. y절편은 −2 다.', D4SH1]], a: '−2' },
        { k: 'walk', h: '접점이 2개인 경우', q: '곡선 y = ' + X3 + ' 에 접하고 직선 y = 3x 에 평행한 직선의 방정식을 모두 구하시오.',
          steps: [['구하는 직선의 기울기는 3', '서로 평행한 두 직선은 기울기가 같다.'],
            ['f(x) = ' + X3 + ' 이라 하면 ' + NB('f′(x) = 3' + X2), '접점을 (t, ' + T3 + ') 으로 놓는다.'],
            [NB('3' + T2 + ' = 3 에서') + ' ' + NB('t = −1 또는 t = 1'), '접점이 2개다. 접점마다 접선을 구한다.'],
            [NB('t = 1 일 때') + ' ' + NB('y − 1 = 3(x − 1),') + ' ' + NB('y = 3x − 2'), '접점은 (1, 1) 이다.'],
            [NB('t = −1 일 때') + ' ' + NB('y + 1 = 3(x + 1),') + ' ' + NB('y = 3x + 2'), '접점은 (−1, −1) 이다. 두 접선은 서로 평행하다.', D4TM2]], a: 'y = 3x − 2, y = 3x + 2' },
        { k: 'see', h: '기울기를 알려 주는 여러 표현', f: D4PP, ctl: { k: 'tabs', o: ['평행', '수직', '45°'], v: 0 },
          t0: ['곡선 y = ' + X2 + ' 에 접하는 직선을 구한다. 조건마다 기울기가 어떻게 정해지는지 본다.'],
          cap: function (v) { return ['직선 y = 2x + 3 에 평행한 접선이다. 기울기는 2, 접점은 (1, 1) 이다.', '직선 y = x 에 수직인 접선이다. 기울기는 −1, 접점은 (−' + fr('1', '2') + ', ' + fr('1', '4') + ') 이다.', 'x축의 양의 방향과 이루는 각의 크기가 45° 인 접선이다. 기울기는 tan 45° = 1, 접점은 (' + fr('1', '2') + ', ' + fr('1', '4') + ') 이다.'][v]; },
          t: function (v) { return [['f(x) = ' + X2 + ' 이라 하면 f′(x) = 2x 다. 접점의 x좌표를 t 라 하면', ['2t = 2, t = 1', 'y − 1 = 2(x − 1), y = 2x − 1']], ['서로 수직인 두 직선의 기울기의 곱은 −1 이므로 접선의 기울기는 −1 이다. 접점의 x좌표를 t 라 하면', ['2t = −1, t = −' + fr('1', '2'), 'y − ' + fr('1', '4') + ' = −(x + ' + fr('1', '2') + '), y = −x − ' + fr('1', '4')]], ['직선이 x축의 양의 방향과 이루는 각의 크기를 θ 라 하면 직선의 기울기는 tan θ 다. (단, θ 는 90° 가 아니다.) 접점의 x좌표를 t 라 하면', ['2t = 1, t = ' + fr('1', '2'), 'y − ' + fr('1', '4') + ' = x − ' + fr('1', '2') + ', y = x − ' + fr('1', '4')]]][v].concat(['기울기를 바로 알려 주지 않고 다른 말로 알려 줄 때가 많다. 먼저 <em>기울기를 수로 바꾼다</em>.']); } },
        { k: 'rule', h: '두 곡선이 한 점에서 접할 조건', f: D4TWO, cap: 'x = t 인 점을 두 곡선이 함께 지나고, 그 점에서의 접선도 같다.',
          box: ['두 함수 f(x), g(x) 가 x = t 에서 미분가능할 때', '두 곡선 y = f(x), y = g(x) 가 x = t 인 점에서 공통인 접선을 가지면', 'f(t) = g(t),  f′(t) = g′(t)'],
          ex: ['f(x) = ' + X2 + ', g(x) = −' + X2 + ' + 4x − 2 는 x = 1 인 점에서 공통인 접선을 가진다.', NB('f(1) = 1, g(1) = −1 + 4 − 2 = 1'), NB('f′(1) = 2, g′(1) = −2 + 4 = 2')],
          t: ['f(t) = g(t) 는 <em>같은 점을 지난다</em>는 뜻이고, f′(t) = g′(t) 는 <em>그 점에서 접선의 기울기가 같다</em>는 뜻이다. 지나는 점과 기울기가 같으므로 접선이 같다.'] },
        { k: 'walk', h: '접하는 두 곡선의 상수 구하기', q: '두 곡선 ' + NB('y = ' + X3 + ' + ax,') + ' ' + NB('y = ' + X2 + ' + b 가') + ' x = 1 인 점에서 공통인 접선을 가질 때, 상수 a, b 의 값을 구하시오.',
          steps: [['f(x) = ' + X3 + ' + ax, g(x) = ' + X2 + ' + b 라 하면 ' + NB('f′(x) = 3' + X2 + ' + a,') + ' ' + NB('g′(x) = 2x'), ''],
            [NB('f′(1) = g′(1) 에서') + ' ' + NB('3 + a = 2, a = −1'), 'x = 1 인 점에서의 접선의 기울기가 같다.'],
            [NB('f(1) = g(1) 에서') + ' ' + NB('1 + a = 1 + b, b = −1'), 'x = 1 인 점을 두 곡선이 함께 지난다.'],
            ['공통인 접선은 y = 2x − 2', '접점은 (1, 0), 기울기는 g′(1) = 2 다. 그림에서 두 곡선이 점 (1, 0) 에서 같은 직선에 접한다.', D4TC]], a: 'a = −1, b = −1' },
        { k: 'trap', h: '삼차방정식에 판별식을 쓰는 실수', q: '직선 y = 3x + k 가 곡선 y = ' + X3 + ' 에 접할 때, 상수 k 의 값은?', f: D4TM2, cap: '접점의 x좌표가 −1 일 때 k = 2, 1 일 때 k = −2 다.',
          bad: '접하면 판별식이 0 이다. ' + NB(X3 + ' − 3x − k = 0 의') + ' 판별식을 0 으로 둔다.', good: NB(X3 + ' − 3x − k = 0 은') + ' 삼차방정식이므로 이차방정식의 판별식을 쓸 수 없다. 접점의 x좌표를 t 로 놓고 접선의 기울기가 3 이라는 조건을 쓴다.',
          t: ['(' + X3 + ')′ = 3' + X2 + ' 이므로 3' + T2 + ' = 3 에서 t = −1 또는 t = 1 이다. 접점 (t, ' + T3 + ') 이 직선 y = 3x + k 위에 있으므로', ['k = ' + T3 + ' − 3t', 't = −1 일 때 k = 2', 't = 1 일 때 k = −2'], '포물선과 직선이 접할 때는 두 식을 연립한 방정식이 이차방정식이므로 판별식을 써도 된다. 삼차 이상의 곡선에서는 <em>접선의 기울기</em>로 푼다.'] }
      ] },
    // ───────── 3. 곡선 밖의 점에서 그은 접선 ─────────
    { id: 'tanout', n: '곡선 밖의 점에서 그은 접선', s: '접점을 문자로 놓고 점을 지나게 한다', ty: ['tanout'], chk: ['C4.tanout'],
      gist: { f: D4OG, box: ['미분가능한 함수 f(x) 와 곡선 y = f(x) 위에 있지 않은 점 (p, q) 에 대하여', '접점을 (t, f(t)) 로 놓으면 접선이 점 (p, q) 를 지나므로', 'q − f(t) = f′(t)(p − t)'],
        t: ['주어진 점은 접점이 아니다. <em>접점을 (t, f(t)) 로 놓고</em> 접선의 식을 쓴 다음, 그 접선이 점 (p, q) 를 지난다는 조건으로 t 의 값을 구한다.',
          '예를 들어 곡선 y = ' + X2 + ' 의 접점을 (t, ' + T2 + ') 으로 놓으면 접선은 y = 2tx − ' + T2 + ' 이다. 이 접선이 점 (1, −3) 을 지나면', ['−3 = 2t − ' + T2, T2 + ' − 2t − 3 = 0', 't = −1 또는 t = 3'], '점 (1, −3) 에서 그은 두 접선의 기울기는 −2 와 6 이고, 그 곱은 −12 다.'] },
      cards: [
        { k: 'see', h: '점을 지나는 직선을 돌리면', f: D4O1, ctl: { k: 'tabs', o: ['기울기 1', '기울기 2', '기울기 3'], v: 0 },
          t0: ['점 (0, −1) 은 곡선 y = ' + X2 + ' 위에 있지 않다. 이 점을 지나는 직선을 돌리면서 곡선에 <em>접하는 순간</em>을 찾는다.'],
          cap: function (v) { return ['직선 y = x − 1 은 곡선과 만나지 않는다.', '직선 y = 2x − 1 은 점 (1, 1) 에서 곡선에 접한다.', '직선 y = 3x − 1 은 곡선과 두 점에서 만난다.'][v]; },
          t: ['기울기가 2 일 때 곡선에 접한다. 접점은 점 (0, −1) 이 아니라 점 (1, 1) 이다. 반대쪽으로 돌리면 기울기가 −2 일 때 점 (−1, 1) 에서 한 번 더 접한다.', '접점이 어디인지 미리 알 수 없으므로 <em>접점의 x좌표를 t 로 놓고</em> 식으로 찾는다.'] },
        { k: 'rule', h: '곡선 밖의 점에서 그은 접선', f: D4OG, cap: '접점 (t, f(t)) 에서의 접선이 점 (p, q) 를 지난다.',
          box: ['미분가능한 함수 f(x) 와 곡선 y = f(x) 위에 있지 않은 점 (p, q) 에 대하여', NO('①') + '접점을 (t, f(t)) 로 놓고 접선 ' + NB('y − f(t) = f′(t)(x − t)') + ' 를 쓴다.', NO('②') + NB('x = p, y = q') + ' 를 넣어 t 의 값을 구한다.', NO('③') + '구한 t 의 값을 접선의 식에 넣는다.'],
          ex: ['점 (0, −1) 에서 곡선 y = ' + X2 + ' 에 접선을 그을 때, 접점을 (t, ' + T2 + ') 으로 놓으면 접선은 ' + NB('y − ' + T2 + ' = 2t(x − t)') + ' 다.', NB('−1 − ' + T2 + ' = 2t(0 − t) 에서') + ' ' + NB(T2 + ' = 1,') + ' ' + NB('t = −1 또는 t = 1')],
          t: ['접선의 기울기는 <em>접점에서의</em> 미분계수 f′(t) 다. 점 (p, q) 는 접점이 아니므로 f′(p) 는 접선의 기울기가 아니다.'] },
        { k: 'walk', h: '접선의 방정식 구하기', q: '점 (0, −1) 에서 곡선 y = ' + X2 + ' 에 그은 접선의 방정식을 모두 구하시오.',
          steps: [['접점을 (t, ' + T2 + ') 으로 놓는다.', 'x = 0 을 y = ' + X2 + ' 에 넣으면 0 이므로 점 (0, −1) 은 곡선 위의 점이 아니다.'],
            [NB('y − ' + T2 + ' = 2t(x − t) 이므로') + ' ' + NB('y = 2tx − ' + T2), 'y′ = 2x 이므로 접선의 기울기는 2t 다.'],
            [NB('−1 = −' + T2 + ' 에서') + ' ' + NB('t = −1 또는 t = 1'), '접선이 점 (0, −1) 을 지나므로 x = 0, y = −1 을 넣는다. 접점이 2개다.'],
            [NB('t = 1 일 때 y = 2x − 1,') + ' ' + NB('t = −1 일 때 y = −2x − 1'), 'y = 2tx − ' + T2 + ' 에 t 의 값을 넣는다.', D4O2]], a: 'y = 2x − 1, y = −2x − 1' },
        { k: 'walk', h: '두 접선의 기울기의 곱', q: '점 (1, −3) 에서 곡선 y = ' + X2 + ' 에 그은 두 접선의 기울기의 곱은?',
          steps: [[NB('y − ' + T2 + ' = 2t(x − t) 이므로') + ' ' + NB('y = 2tx − ' + T2), '접점을 (t, ' + T2 + ') 으로 놓았다. y′ = 2x 이므로 기울기는 2t 다.'],
            ['−3 = 2t − ' + T2, '접선이 점 (1, −3) 을 지나므로 x = 1, y = −3 을 넣는다.'],
            [NB(T2 + ' − 2t − 3 = 0 에서') + ' ' + NB('(t + 1)(t − 3) = 0'), 't = −1 또는 t = 3 이다.'],
            ['기울기는 2 × (−1) = −2 와 2 × 3 = 6', '접점마다 기울기 2t 를 구한다.', D4O3],
            ['(−2) × 6 = −12', '']], a: '−12',
          ask: ['t 의 값을 하나하나 구하지 않고도 답을 낼 수 있을까?', '두 접점의 x좌표를 α, β 라 하면 α, β 는 이차방정식 ' + NB(T2 + ' − 2t − 3 = 0 의') + ' 두 근이다. 근과 계수의 관계에서 αβ = −3 이므로 두 기울기의 곱은 ' + NB('2α × 2β = 4αβ = −12 다.')] },
        { k: 'walk', h: '삼차함수의 그래프에 그은 접선', q: '점 (0, 2) 에서 곡선 y = ' + X3 + ' 에 그은 접선의 방정식을 구하시오.',
          steps: [['y − ' + T3 + ' = 3' + T2 + '(x − t)', '접점을 (t, ' + T3 + ') 으로 놓았다. y′ = 3' + X2 + ' 이므로 기울기는 3' + T2 + ' 이다.'],
            ['y = 3' + T2 + 'x − 2' + T3, '−3' + T2 + ' × t + ' + T3 + ' = −2' + T3 + ' 이다.'],
            [NB('2 = −2' + T3 + ' 에서') + ' ' + NB(T3 + ' = −1, t = −1'), '접선이 점 (0, 2) 를 지난다. t 는 실수이므로 −1 하나다.'],
            ['y = 3x + 2', '접점은 (−1, −1) 이고 기울기는 3 이다.', D4O4]], a: 'y = 3x + 2' },
        { k: 'see', h: '점의 자리와 접선의 개수', f: D4O5, ctl: { k: 'tabs', o: ['(0, −1)', '(1, 1)', '(0, 1)'], v: 0 },
          t0: ['곡선 y = ' + X2 + ' 에 그을 수 있는 접선의 개수는 점의 자리에 따라 다르다.'],
          cap: function (v) { return ['점 (0, −1) 은 곡선보다 아래쪽에 있다. 접선을 2개 그을 수 있다.', '점 (1, 1) 은 곡선 위의 점이다. 이 점을 지나는 접선은 1개다.', '점 (0, 1) 은 곡선보다 위쪽에 있다. 이 점을 지나는 접선은 없다.'][v]; },
          t: ['접점을 (t, ' + T2 + ') 으로 놓으면 접선은 y = 2tx − ' + T2 + ' 이다. 이 접선이 점 (p, q) 를 지나면 ' + NB('q = 2pt − ' + T2 + ',') + ' ' + NB('곧 ' + T2 + ' − 2pt + q = 0 이다.') + ' 이 이차방정식의 서로 다른 실근의 개수가 접선의 개수다.',
            [NB('(0, −1):') + ' ' + NB(T2 + ' − 1 = 0, 실근 2개'), NB('(1, 1):') + ' ' + NB(T2 + ' − 2t + 1 = 0, 실근 1개'), NB('(0, 1):') + ' ' + NB(T2 + ' + 1 = 0, 실근 없음')]] },
        { k: 'trap', h: '밖의 점의 x좌표를 도함수에 넣는 실수', q: '점 (1, −3) 에서 곡선 y = ' + X2 + ' 에 그은 접선의 기울기는?', f: D4O6, cap: '붉은 점선 y = 2x − 5 는 점 (1, −3) 을 지나지만 곡선과 만나지 않는다. 가는 두 직선이 접선이다.',
          bad: 'y′ = 2x 에 x = 1 을 넣으면 접선의 기울기는 2 다.', good: '점 (1, −3) 은 곡선 위의 점이 아니다. 접점을 (t, ' + T2 + ') 으로 놓고 구하면 t = −1 또는 t = 3 이므로 접선의 기울기는 −2 와 6 이다.',
          t: ['먼저 주어진 점이 <em>곡선 위의 점인지</em> 확인한다. y = ' + X2 + ' 에 x = 1 을 넣으면 1 이고, 주어진 점의 y좌표는 −3 이므로 곡선 위의 점이 아니다.', '접선은 y = 2tx − ' + T2 + ' 이고 점 (1, −3) 을 지나므로 ' + NB('−3 = 2t − ' + T2 + ',') + ' ' + NB('곧 (t + 1)(t − 3) = 0 이다.')] }
      ] },
    // ───────── 4. 롤의 정리와 평균값 정리 ─────────
    { id: 'mvt', n: '롤의 정리와 평균값 정리', s: '평균 기울기와 같은 순간이 반드시 있다', ty: ['mvt', 'mvtprod', 'rolle'], chk: ['C4.mvt'],
      gist: { f: D4MV(2), box: ['함수 f(x) 가 닫힌구간 [a, b] 에서 연속이고 열린구간 (a, b) 에서 미분가능할 때', fr('f(b) − f(a)', 'b − a') + ' = f′(c)', '인 c 가 열린구간 (a, b) 에 적어도 하나 존재한다. (평균값 정리)'],
        t: ['그림에서 두 끝 점을 이은 직선과 <em>평행한 접선</em>이 구간 안에 있다는 뜻이다.',
          '예를 들어 함수 f(x) = ' + X3 + ' 에 대하여 닫힌구간 [0, 3] 에서 평균값 정리를 만족시키는 c 는', [fr('f(3) − f(0)', '3 − 0') + ' = 9', NB('f′(c) = 3' + sq('c') + ' = 9,') + ' ' + NB('c = −' + SQ3 + ' 또는 c = ' + SQ3)], 'c 는 열린구간 (0, 3) 에 있어야 하므로 c = ' + SQ3 + ' 이다.'] },
      cards: [
        { k: 'hook', h: '구간 단속 카메라', f: D4SPD, cap: '가로는 시각(분), 세로는 달린 거리' + TX('(km)') + '다. 점선은 처음과 끝을 이은 직선이고, 붉은 선은 기울기가 2 인 접선이다.',
          t0: ['제한 속도가 시속 ' + un('100', 'km', ' 인') + ' 도로에 구간 단속 카메라가 있다. 시작 지점과 끝 지점은 ' + un('20', 'km') + ' 떨어져 있다. 어떤 차가 두 카메라 앞에서만 천천히 달리고 이 구간을 10분에 지났는데, 제한 속도를 넘긴 것으로 나왔다. 왜일까?'],
          t: [un('20', 'km', ' 를') + ' 10분에 갔으므로 평균 속력은 1분에 ' + un('2', 'km') + ', 곧 시속 ' + un('120', 'km', ' 다') + '.', '중간의 빠르기는 재지 않았지만, 평균 속력이 시속 ' + un('120', 'km', ' 이면') + ' <em>정확히 시속 ' + un('120', 'km', ' 로') + ' 달린 순간</em>이 적어도 한 번은 있다. 그림에서 접선의 기울기가 2 인 곳이 그런 순간이다.', '이 사실을 함수로 나타낸 것이 평균값 정리다.'] },
        { k: 'see', h: '두 끝 점의 y좌표가 같으면', f: D4RL, ctl: { k: 'tabs', o: ['1곳', '3곳', '상수함수'], v: 0 },
          t0: ['닫힌구간 [a, b] 에서 끊기거나 꺾이지 않고 이어진 곡선이 있다. 두 끝 점의 y좌표가 같으면, 곧 f(a) = f(b) 이면 그 사이에 접선이 x축에 평행한 곳이 있을까?'],
          cap: function (v) { return ['가장 높은 점에서 접선의 기울기가 0 이다.', '봉우리 2개와 골짜기 1개에서 접선의 기울기가 0 이다.', '모든 점에서 접선의 기울기가 0 이다.'][v]; },
          t: ['올라갔다면 처음과 같은 y좌표로 돌아오기 위해 내려와야 한다. 올라가다가 내려가는 곳에서 접선이 x축에 평행하다. 먼저 내려갔다면 내려가다가 올라가는 곳이 그렇다.', '몇 곳인지는 곡선마다 다르지만 <em>적어도 한 곳</em>은 있다.'] },
        { k: 'rule', h: '롤의 정리', f: D4RL(0), cap: 'f(a) = f(b) 이면 접선의 기울기가 0 인 곳이 a 와 b 사이에 있다.',
          box: ['함수 f(x) 가 닫힌구간 [a, b] 에서 연속이고 열린구간 (a, b) 에서 미분가능할 때', 'f(a) = f(b) 이면 f′(c) = 0', '인 c 가 열린구간 (a, b) 에 적어도 하나 존재한다.'],
          ex: ['f(x) = ' + X2 + ' − 2x 는 f(0) = f(2) = 0 이다.', 'f′(c) = 2c − 2 = 0 에서 c = 1 이고, 1 은 열린구간 (0, 2) 에 있다.'],
          t: ['까닭을 살펴보자. 닫힌구간에서 연속인 함수는 그 구간에서 최댓값과 최솟값을 가진다.', NO('①') + NB('f(x) 가') + ' 상수함수이면 (a, b) 의 모든 c 에서 f′(c) = 0 이다.', NO('②') + '상수함수가 아니면 f(a) = f(b) 이므로 최댓값과 최솟값 가운데 적어도 하나는 구간의 안쪽에서 나온다. x = c 에서 최댓값을 가진다고 하면 f(c + h) ≤ f(c) 이므로',
            [fr('f(c + h) − f(c)', 'h') + ' ≤ 0  (h' + GT + '0)', fr('f(c + h) − f(c)', 'h') + ' ≥ 0  (h' + LT + '0)'], 'f(x) 는 x = c 에서 미분가능하므로 h → 0 일 때 두 식의 극한이 모두 f′(c) 다. 0 이하이면서 0 이상이므로 f′(c) = 0 이다. 최솟값을 가질 때도 같은 방법으로 f′(c) = 0 이다.'] },
        { k: 'walk', h: '롤의 정리를 만족시키는 c', q: '함수 f(x) = ' + X3 + ' − 3x 에 대하여 닫힌구간 [−' + SQ3 + ', ' + SQ3 + '] 에서 롤의 정리를 만족시키는 상수 c 의 값을 모두 구하시오.',
          steps: [['f(x) 는 닫힌구간에서 연속이고 열린구간에서 미분가능하다.', '다항함수이므로 모든 실수에서 연속이고 미분가능하다.'],
            [NB('f(−' + SQ3 + ') = −3' + SQ3 + ' + 3' + SQ3 + ' = 0,') + ' ' + NB('f(' + SQ3 + ') = 3' + SQ3 + ' − 3' + SQ3 + ' = 0'), '두 끝의 함숫값이 같다. 롤의 정리를 쓸 수 있다.'],
            [NB('f′(c) = 3' + sq('c') + ' − 3 = 0 에서') + ' ' + NB('c = −1 또는 c = 1'), 'f′(x) = 3' + X2 + ' − 3 이다.'],
            ['c = −1, c = 1', SQ3 + ' 은 1 보다 크므로 −1 과 1 은 모두 열린구간 (−' + SQ3 + ', ' + SQ3 + ') 에 있다.', D4R1]], a: 'c = −1, c = 1' },
        { k: 'see', h: '두 끝 점의 y좌표가 다르면', f: D4MV, ctl: { k: 'tabs', o: ['처음', '밀기', '닿음'], v: 0 },
          t0: [UP('두 끝 점의 y좌표가 다르면 접선이 x축에 평행한 곳은 없을 수도 있다. 그 대신 두 끝 점 A, B 를 이은 직선과 <em>평행한 접선</em>을 찾는다.')],
          cap: function (v) { return UP(['두 끝 점 A, B 를 직선으로 이었다.', '이 직선을 기울기는 그대로 두고 위로 민다.', '곡선에 마지막으로 닿는 순간 접선이 된다. 그 접점의 x좌표가 c 다.'][v]); },
          t: ['직선 <i>AB</i> 의 기울기는 닫힌구간 [a, b] 에서의 <em>평균변화율</em>이고, 접선의 기울기는 x = c 에서의 <em>순간변화율</em>이다. 두 직선이 평행하므로', [fr('f(b) − f(a)', 'b − a') + ' = f′(c)'], '두 끝 점의 y좌표가 같으면 직선 <i>AB</i> 가 x축에 평행하다. 그때가 롤의 정리다.'] },
        { k: 'rule', h: '평균값 정리', f: D4MV(2), cap: '접점의 x좌표 c 에서 접선의 기울기가 직선 <i>AB</i> 의 기울기와 같다.',
          box: ['함수 f(x) 가 닫힌구간 [a, b] 에서 연속이고 열린구간 (a, b) 에서 미분가능할 때', fr('f(b) − f(a)', 'b − a') + ' = f′(c)', '인 c 가 열린구간 (a, b) 에 적어도 하나 존재한다.'],
          ex: ['f(x) = ' + X2 + ', 닫힌구간 [0, 2] 에서', NB(fr('f(2) − f(0)', '2 − 0') + ' = ' + fr('4 − 0', '2') + ' = 2 이고') + ' ' + NB('f′(c) = 2c 이므로') + ' ' + NB('c = 1')],
          t: ['까닭을 살펴보자. 직선 <i>AB</i> 의 방정식을 y = g(x) 라 하고 h(x) = f(x) − g(x) 라 하자. 두 끝에서 곡선과 직선이 만나므로 h(a) = h(b) = 0 이다.', 'h(x) 도 [a, b] 에서 연속이고 (a, b) 에서 미분가능하므로 롤의 정리에 의하여 h′(c) = 0 인 c 가 열린구간 (a, b) 에 있다.', ['h′(c) = f′(c) − g′(c) = 0', 'f′(c) = g′(c) = ' + fr('f(b) − f(a)', 'b − a')]] },
        { k: 'walk', h: '평균값 정리를 만족시키는 c', q: '함수 f(x) = ' + X3 + ' 에 대하여 닫힌구간 [0, 3] 에서 평균값 정리를 만족시키는 상수 c 의 값은?',
          steps: [['f(x) 는 닫힌구간 [0, 3] 에서 연속이고 열린구간 (0, 3) 에서 미분가능하다.', '다항함수이므로 평균값 정리를 쓸 수 있다.'],
            [fr('f(3) − f(0)', '3 − 0') + ' = ' + fr('27 − 0', '3') + ' = 9', '닫힌구간 [0, 3] 에서의 평균변화율이다.'],
            [NB('f′(c) = 3' + sq('c') + ' = 9 에서') + ' ' + NB(sq('c') + ' = 3'), 'f′(x) = 3' + X2 + ' 이다.'],
            ['c = −' + SQ3 + ' 또는 c = ' + SQ3, ''],
            [NB('0' + LT + 'c' + LT + '3 이므로') + ' ' + NB('c = ' + SQ3), 'c 는 열린구간 (0, 3) 에 있어야 한다. 그림에서 두 직선의 기울기가 모두 9 다.', D4M1]], a: SQ3 },
        { k: 'see', h: '조건이 빠지면', f: D4MX, ctl: { k: 'tabs', o: ['꺾인 점', '끊긴 끝'], v: 0 },
          t0: ['평균값 정리의 조건 가운데 하나라도 빠지면 그런 c 가 없을 수도 있다.'],
          cap: function (v) { return ['함수 y = |x| 는 닫힌구간 [−1, 1] 에서 연속이지만 x = 0 에서 미분가능하지 않다.', '0 ≤ x' + LT + '1 에서 f(x) = x 이고 f(1) = 0 이다. 열린구간 (0, 1) 에서 미분가능하지만 x = 1 에서 연속이 아니다.'][v]; },
          t: function (v) { return [['두 끝의 함숫값은 1 로 같다. 그러나 접선의 기울기는 −1 아니면 1 이고, x = 0 에서는 미분계수가 존재하지 않는다. 기울기가 0 인 곳이 없다.'], ['두 끝의 함숫값은 f(0) = f(1) = 0 으로 같다. 그러나 열린구간 (0, 1) 의 모든 점에서 기울기가 1 이다. 기울기가 0 인 곳이 없다.']][v].concat(['그래서 <em>닫힌구간에서 연속</em>인지, <em>열린구간에서 미분가능</em>한지를 먼저 확인하고 정리를 쓴다.']); } },
        { k: 'rule', h: '도함수가 같은 두 함수', f: D4CST, cap: '같은 x 에서 접선의 기울기가 같은 두 곡선은 어디에서나 <i>C</i> 만큼 떨어져 있다.',
          box: ['두 함수 f(x), g(x) 가 닫힌구간 [a, b] 에서 연속이고 열린구간 (a, b) 에서 미분가능할 때, 열린구간 (a, b) 에 속하는 모든 x 에 대하여', 'f′(x) = 0 이면 f(x) 는 닫힌구간 [a, b] 에서 상수함수이다.', 'f′(x) = g′(x) 이면 닫힌구간 [a, b] 에서 ' + NB('f(x) = g(x) + C') + ' (<i>C</i> 는 상수)'],
          ex: [NB('(' + X2 + ' + 5)′ = 2x,') + ' ' + NB('(' + X2 + ')′ = 2x') + ' 로 도함수가 같다. 두 함수는 상수 5 만큼 다르다.'],
          t: ['a' + LT + 'x ≤ b 인 x 를 하나 잡고 닫힌구간 [a, x] 에서 평균값 정리를 쓰면', [NB(fr('f(x) − f(a)', 'x − a') + ' = f′(c) = 0') + '  ' + NB('(a' + LT + 'c' + LT + 'x)')], '인 c 가 있으므로 f(x) = f(a) 다. 어느 x 를 잡아도 함숫값이 f(a) 이므로 상수함수다.', '둘째 줄은 f(x) − g(x) 의 도함수가 0 이므로 f(x) − g(x) 가 상수라는 뜻이다.'] },
        { k: 'walk', h: '함숫값의 최댓값 구하기', q: '실수 전체의 집합에서 미분가능한 함수 f(x) 가 다음 조건을 만족시킬 때, f(4) 의 최댓값은?<br>' + NO('(가)') + NB('f(1) = 2') + '<br>' + NO('(나)') + '모든 실수 x 에 대하여 f′(x) ≤ 3 이다.',
          steps: [['f(x) 는 닫힌구간 [1, 4] 에서 연속이고 열린구간 (1, 4) 에서 미분가능하다.', '실수 전체의 집합에서 미분가능하면 연속이다. 평균값 정리를 쓸 수 있다.'],
            [fr('f(4) − f(1)', '4 − 1') + ' = f′(c)', '이런 c 가 열린구간 (1, 4) 에 적어도 하나 존재한다.'],
            [NB(fr('f(4) − 2', '3') + ' ≤ 3 에서') + ' ' + NB('f(4) ≤ 11'), '조건 (나) 에서 f′(c) ≤ 3 이다.'],
            [NB('f(x) = 3x − 1 이면') + ' ' + NB('f(1) = 2, f′(x) = 3, f(4) = 11'), '두 조건을 만족시키면서 f(4) = 11 이 되는 함수가 있으므로 최댓값은 11 이다. 그림의 붉은 점선이 이 함수다.', D4BND]], a: '11' },
        { k: 'trap', h: '구간의 끝을 답에 넣는 실수', q: '함수 f(x) = ' + X3 + ' − 3' + X2 + ' 에 대하여 닫힌구간 [0, 3] 에서 롤의 정리를 만족시키는 상수 c 의 값은?', f: D4TRP, cap: 'x = 0 과 x = 2 에서 모두 접선의 기울기가 0 이다. 0 은 구간의 끝이다.',
          bad: 'f′(c) = 3' + sq('c') + ' − 6c = 0 에서 c = 0 또는 c = 2 이므로 답은 0 과 2 다.', good: 'c 는 <em>열린구간 (0, 3)</em> 에 있어야 한다. 0 은 이 구간에 속하지 않으므로 c = 2 다.',
          t: ['f(0) = 0, f(3) = 27 − 27 = 0 으로 두 끝의 함숫값이 같으므로 롤의 정리를 쓸 수 있다. 방정식을 푼 뒤에는 <em>열린구간에 속하는 값</em>만 고른다.'] }
      ] },
    // ───────── 5. 함수의 증가와 감소 ─────────
    { id: 'inc', n: '함수의 증가와 감소', s: '도함수의 부호가 오르막과 내리막을 알려 준다', ty: ['inc', 'incr'], chk: ['C4.incr', 'C4.inc'],
      gist: { f: D4JG, box: ['함수 f(x) 가 닫힌구간 [a, b] 에서 연속이고 열린구간 (a, b) 에서 미분가능할 때, 열린구간 (a, b) 에 속하는 모든 x 에 대하여', 'f′(x)' + GT + '0 이면 f(x) 는 닫힌구간 [a, b] 에서 증가한다.', 'f′(x)' + LT + '0 이면 f(x) 는 닫힌구간 [a, b] 에서 감소한다.'],
        t: ['f′(x) 의 부호만 조사하면 그래프를 그리지 않고도 <em>오르막과 내리막</em>을 알 수 있다.', '예를 들어 f(x) = ' + X3 + ' − 3' + X2 + ' + 2 이면 f′(x) = 3x(x − 2) 다. 0' + LT + 'x' + LT + '2 에서 f′(x)' + LT + '0 이므로 닫힌구간 [0, 2] 에서 감소한다.'] },
      gk: {
        inc: { f: D4I5, box: ['삼차함수 f(x) 의 ' + X3 + ' 의 계수가 양수일 때', 'f(x) 가 실수 전체의 집합에서 증가하려면', '모든 실수 x 에 대하여 f′(x) ≥ 0'],
          t: ['f′(x) 는 ' + X2 + ' 의 계수가 양수인 이차함수다. 이차방정식 f′(x) = 0 의 판별식을 D 라 할 때 <em>D ≤ 0</em> 이면 된다.', '예를 들어 f(x) = ' + X3 + ' + a' + X2 + ' + 3x + 1 이면 f′(x) = 3' + X2 + ' + 2ax + 3 이므로', [DQ + ' = ' + sq('a') + ' − 9 ≤ 0', '−3 ≤ a ≤ 3'], '정수 a 는 7개다. 그림처럼 a = 4 이면 y = f′(x) 의 그래프가 x축보다 아래로 내려가는 곳이 생긴다.'] },
        incr: { f: D4I2, box: ['함수 f(x) 가 실수 전체의 집합에서 미분가능할 때', 'f′(x)' + GT + '0 인 구간에서 증가하고', 'f′(x)' + LT + '0 인 구간에서 감소한다.'],
          t: ['f′(x) = 0 인 x 를 경계로 증가와 감소가 바뀌는지 본다. 예를 들어 f(x) = −' + X2 + ' + 4x 이면 f′(x) = −2(x − 2) 이므로 x ≤ 2 에서 증가하고 x ≥ 2 에서 감소한다.', 'f(x) 가 x ≤ a 에서 증가하도록 하는 a 의 최댓값은 2 다.'] }
      },
      cards: [
        { k: 'see', h: '오르막과 내리막', f: D4IS, ctl: { k: 'step', min: 0, max: 4, v: 0, dn: '◀ 왼쪽', up: '오른쪽 ▶', lab: function (v) { return 'x = ' + ['−1.6', '−1', '0', '1', '1.6'][v]; } },
          t0: ['함수 f(x) = ' + X3 + ' − 3x 의 그래프 위의 점을 왼쪽에서 오른쪽으로 옮긴다. 접선의 기울기와 곡선이 오르내리는 모습을 함께 본다.'],
          cap: function (v) { return ['접선이 오른쪽 위로 향한다. x 가 커지면 함숫값도 커진다.', '접선의 기울기가 0 이다. 오르막이 끝나는 곳이다.', '접선이 오른쪽 아래로 향한다. x 가 커지면 함숫값은 작아진다.', '접선의 기울기가 0 이다. 내리막이 끝나는 곳이다.', '접선이 다시 오른쪽 위로 향한다.'][v]; },
          t: ['곡선이 올라가는 곳에서는 접선의 기울기 f′(x) 가 양수이고, 내려가는 곳에서는 음수다. <em>도함수의 부호</em>를 알면 곡선이 오르는지 내리는지 알 수 있다.'] },
        { k: 'word', h: '함수의 증가와 감소', f: D4DEF, ctl: { k: 'tabs', o: ['증가', '감소'], v: 0 },
          cap: function (v) { return [x1 + LT + x2 + ' 일 때 f(' + x1 + ')' + LT + 'f(' + x2 + ') 다.', x1 + LT + x2 + ' 일 때 f(' + x1 + ')' + GT + 'f(' + x2 + ') 다.'][v]; },
          box: ['함수 f(x) 가 어떤 구간에 속하는 임의의 두 실수 ' + x1 + ', ' + x2 + ' 에 대하여', NB(x1 + LT + x2 + ' 일 때') + ' ' + NB('f(' + x1 + ')' + LT + 'f(' + x2 + ') 이면') + ' f(x) 는 이 구간에서 <em>증가</em>한다고 한다.', NB(x1 + LT + x2 + ' 일 때') + ' ' + NB('f(' + x1 + ')' + GT + 'f(' + x2 + ') 이면') + ' f(x) 는 이 구간에서 <em>감소</em>한다고 한다.'],
          ex: ['함수 f(x) = ' + X2 + ' 은 구간 [0, ∞) 에서 증가하고, 구간 (−∞, 0] 에서 감소한다.'],
          t: ['증가와 감소는 한 점이 아니라 <em>구간</em>에서 정한다. 그 구간에서 어떤 두 수를 잡아도 부등호의 방향이 같아야 한다.'] },
        { k: 'rule', h: '도함수의 부호와 증가·감소', f: D4JG, ctl: { k: 'tabs', o: ['f′(x) &gt; 0', 'f′(x) &lt; 0'], v: 0 },
          cap: function (v) { return ['접선이 모두 오른쪽 위로 향한다. 함수가 증가한다.', '접선이 모두 오른쪽 아래로 향한다. 함수가 감소한다.'][v]; },
          box: ['함수 f(x) 가 닫힌구간 [a, b] 에서 연속이고 열린구간 (a, b) 에서 미분가능할 때, 열린구간 (a, b) 에 속하는 모든 x 에 대하여', 'f′(x)' + GT + '0 이면 f(x) 는 닫힌구간 [a, b] 에서 증가한다.', 'f′(x)' + LT + '0 이면 f(x) 는 닫힌구간 [a, b] 에서 감소한다.'],
          ex: ['f(x) = ' + X2 + ' − 4x 는 열린구간 (2, 5) 에서 ' + NB('f′(x) = 2x − 4' + GT + '0 이므로') + ' 닫힌구간 [2, 5] 에서 증가한다.'],
          t: ['닫힌구간 [a, b] 에서 ' + x1 + LT + x2 + ' 인 두 수를 잡으면 평균값 정리에 의하여', [NB(fr('f(' + x2 + ') − f(' + x1 + ')', x2 + ' − ' + x1) + ' = f′(c)') + '  ' + NB('(' + x1 + LT + 'c' + LT + x2 + ')')], '인 c 가 존재한다. f′(c)' + GT + '0 이고 ' + x2 + ' − ' + x1 + GT + '0 이므로 ' + NB('f(' + x2 + ') − f(' + x1 + ')' + GT + '0,') + ' ' + NB('곧 f(' + x1 + ')' + LT + 'f(' + x2 + ') 다.')] },
        { k: 'walk', h: '증가와 감소 조사하기', q: '함수 f(x) = ' + X3 + ' − 3' + X2 + ' + 2 의 증가와 감소를 조사하시오.',
          steps: [[NB('f′(x) = 3' + X2 + ' − 6x =') + ' ' + NB('3x(x − 2)'), '도함수를 인수분해하면 부호를 알기 쉽다.'],
            [NB('f′(x) = 0 에서') + ' ' + NB('x = 0 또는 x = 2'), 'f′(x) 의 부호가 바뀔 수 있는 자리다.'],
            [NB('x' + LT + '0 이면 f′(x)' + GT + '0,') + ' ' + NB('0' + LT + 'x' + LT + '2 이면 f′(x)' + LT + '0,') + ' ' + NB('x' + GT + '2 이면 f′(x)' + GT + '0'), '표의 셋째 줄에서 화살표는 증가와 감소를 나타낸다.', D4I1T],
            ['구간 (−∞, 0], [2, ∞) 에서 증가하고, 구간 [0, 2] 에서 감소한다.', 'f(x) 는 모든 실수에서 연속이므로 경계인 0 과 2 를 구간에 넣을 수 있다.', D4I1]], a: '구간 (−∞, 0], [2, ∞) 에서 증가, 구간 [0, 2] 에서 감소' },
        { k: 'walk', h: X3 + ' 의 계수가 음수일 때', q: '함수 f(x) = −' + X3 + ' + 3x + 1 이 증가하는 구간을 구하시오.',
          steps: [[NB('f′(x) = −3' + X2 + ' + 3 =') + ' ' + NB('−3(x + 1)(x − 1)'), ''],
            [NB('f′(x) = 0 에서') + ' ' + NB('x = −1 또는 x = 1'), ''],
            [NB('−1' + LT + 'x' + LT + '1 이면') + ' ' + NB('x + 1' + GT + '0, x − 1' + LT + '0'), '−3 까지 곱하면 음수가 2개이므로 f′(x)' + GT + '0 이다. x' + LT + '−1 과 x' + GT + '1 에서는 f′(x)' + LT + '0 이다.'],
            ['구간 [−1, 1] 에서 증가한다.', '두 점 (−1, −1), (1, 3) 사이에서 그래프가 올라간다.', D4I1B]], a: '[−1, 1]' },
        { k: 'walk', h: '증가하는 구간의 끝', q: '함수 f(x) = −' + X2 + ' + 4x 에 대하여, f(x) 가 x ≤ a 에서 증가하도록 하는 실수 a 의 최댓값은?',
          steps: [[NB('f′(x) = −2x + 4 =') + ' ' + NB('−2(x − 2)'), ''],
            [NB('x' + LT + '2 이면 f′(x)' + GT + '0,') + ' ' + NB('x' + GT + '2 이면 f′(x)' + LT + '0'), ''],
            ['f(x) 는 x ≤ 2 에서 증가하고 x ≥ 2 에서 감소한다.', 'f(x) 는 연속이므로 x = 2 를 넣을 수 있다.', D4I2],
            ['a ≤ 2 이므로 a 의 최댓값은 2', 'a 가 2 보다 크면 2 와 a 사이에서 감소하는 곳이 생긴다.']], a: '2' },
        { k: 'see', h: '기울기가 0 인 점이 있어도 증가한다', f: ST(D4I3T, D4I3), cap: 'x = 0 에서만 f′(x) = 0 이고, 다른 모든 x 에서 f′(x)' + GT + '0 이다.',
          t0: ['함수 f(x) = ' + X3 + ' 의 증가와 감소를 조사한다. f′(x) = 3' + X2 + ' 이다.'],
          t: ['x = 0 인 점에서 접선이 x축이지만 그래프는 계속 올라간다. ' + NB(x1 + LT + x2 + ' 이면') + ' 언제나 ' + NB(cu(x1) + LT + cu(x2) + ' 이므로') + ' f(x) = ' + X3 + ' 은 실수 전체의 집합에서 증가한다.',
            '그래서 거꾸로 물을 때는 등호가 붙는다. 미분가능한 함수 f(x) 가 어떤 구간에서 증가하면 그 구간에서 <em>f′(x) ≥ 0</em> 이다.'] },
        { k: 'rule', h: '삼차함수가 실수 전체에서 증가할 조건', f: D4I4, ctl: { k: 'tabs', o: ['D &lt; 0', 'D = 0', 'D &gt; 0'], v: 0 },
          cap: function (v) { return ['모든 x 에서 f′(x)' + GT + '0 이다. 계속 증가한다.', 'f′(x) = 0 인 곳이 한 점뿐이고 다른 곳에서는 f′(x)' + GT + '0 이다. 계속 증가한다.', '두 점 사이에서 f′(x)' + LT + '0 이다. 그 구간에서 감소한다.'][v]; },
          box: ['삼차함수 f(x) 의 ' + X3 + ' 의 계수가 양수일 때', 'f(x) 가 실수 전체의 집합에서 증가하려면', '모든 실수 x 에 대하여 f′(x) ≥ 0', '이차방정식 f′(x) = 0 의 판별식 D ≤ 0'],
          ex: ['f(x) = ' + X3 + ' + x 는 f′(x) = 3' + X2 + ' + 1 이고, ' + NB('D = 0 − 4 × 3 × 1 = −12' + LT + '0 이므로') + ' 실수 전체의 집합에서 증가한다.'],
          t: ['위는 y = f(x), 아래는 y = f′(x) 의 그래프다. ' + X3 + ' 의 계수가 양수이면 y = f′(x) 의 그래프는 아래로 볼록한 포물선이다. 이 포물선이 x축보다 아래로 내려가지 않아야 한다.', X3 + ' 의 계수가 음수이면 실수 전체의 집합에서 감소할 조건을 생각한다. 모든 실수 x 에 대하여 f′(x) ≤ 0 이면 되고, 이때도 D ≤ 0 이다.'] },
        { k: 'walk', h: '증가하도록 하는 정수의 개수', q: '함수 f(x) = ' + X3 + ' + a' + X2 + ' + 3x + 1 이 실수 전체의 집합에서 증가하도록 하는 정수 a 의 개수는?',
          steps: [['f′(x) = 3' + X2 + ' + 2ax + 3', ''],
            ['모든 실수 x 에 대하여 ' + NB('3' + X2 + ' + 2ax + 3 ≥ 0'), X3 + ' 의 계수가 1 로 양수이므로 f′(x) ≥ 0 이어야 한다.'],
            [DQ + ' = ' + sq('a') + ' − 9 ≤ 0', '이차방정식 3' + X2 + ' + 2ax + 3 = 0 의 판별식을 D 라 했다.'],
            [NB('(a + 3)(a − 3) ≤ 0 에서') + ' ' + NB('−3 ≤ a ≤ 3'), 'a = 3 이면 y = f′(x) 의 그래프가 x축에 닿고, a = 4 이면 x축보다 아래로 내려가는 곳이 생긴다.', D4I5],
            ['정수 a 는 −3, −2, −1, 0, 1, 2, 3', '']], a: '7' },
        { k: 'walk', h: '역함수가 존재할 조건', q: '함수 ' + NB('f(x) =') + ' ' + NB('−' + X3 + ' + a' + X2 + ' − 12x + 5 의') + ' 역함수가 존재하도록 하는 정수 a 의 개수는?',
          steps: [['f(x) 가 일대일대응이어야 한다.', '삼차함수는 실수 전체의 집합에서 증가하거나 실수 전체의 집합에서 감소할 때 일대일대응이다.'],
            ['f(x) 는 실수 전체의 집합에서 감소해야 한다.', X3 + ' 의 계수가 −1 로 음수이므로 계속 증가할 수는 없다.'],
            ['모든 실수 x 에 대하여 ' + NB('f′(x) = −3' + X2 + ' + 2ax − 12 ≤ 0'), ''],
            [NB(DQ + ' = ' + sq('a') + ' − 36 ≤ 0 에서') + ' ' + NB('−6 ≤ a ≤ 6'), '이차방정식 −3' + X2 + ' + 2ax − 12 = 0 의 판별식을 D 라 했다.'],
            ['정수 a 는 −6 부터 6 까지 13개', '그림은 a = 6 일 때의 그래프다. x = 2 에서 기울기가 0 이지만 계속 감소한다.', D4I6]], a: '13' },
        { k: 'trap', h: '판별식이 0 일 때를 빠뜨리는 실수', q: '함수 f(x) = ' + X3 + ' + a' + X2 + ' + 3x + 1 이 실수 전체의 집합에서 증가하도록 하는 실수 a 의 값의 범위는?', f: D4I7, cap: 'a = 3 일 때 f(x) = ' + cu('(x + 1)') + ' 의 그래프다. x = −1 에서 기울기가 0 이지만 계속 올라간다.',
          bad: '증가하려면 f′(x)' + GT + '0 이어야 하므로 D' + LT + '0 이다. −3' + LT + 'a' + LT + '3 이다.', good: 'f′(x) = 0 인 점이 하나 있어도 계속 증가할 수 있으므로 <em>D ≤ 0</em> 이다. −3 ≤ a ≤ 3 이다.',
          t: ['f′(x) = 3' + X2 + ' + 2ax + 3 에서 ' + NB(DQ + ' = ' + sq('a') + ' − 9 다.') + ' a = 3 이면 f′(x) = 3' + sq('(x + 1)') + ' ≥ 0 이고, f′(x) = 0 인 곳은 x = −1 하나뿐이다. 그 왼쪽과 오른쪽에서 모두 증가하므로 전체에서 증가한다.'] }
      ] },
    // ───────── 6. 함수의 극대와 극소 ─────────
    { id: 'ext', n: '함수의 극대와 극소', s: '도함수의 부호가 바뀌는 곳', ty: ['ext', 'crit', 'extk'], chk: ['C4.crit', 'C4.ext'],
      gist: { f: D4E5, box: ['미분가능한 함수 f(x) 에 대하여 f′(a) = 0 이고, x = a 의 좌우에서 f′(x) 의 부호가', '양에서 음으로 바뀌면 f(x) 는 x = a 에서 극대', '음에서 양으로 바뀌면 f(x) 는 x = a 에서 극소'],
        t: ['오르막에서 내리막으로 바뀌는 곳이 극대, 내리막에서 오르막으로 바뀌는 곳이 극소다. f′(a) = 0 만으로는 부족하고 <em>좌우의 부호</em>를 확인해야 한다.'] },
      gk: {
        ext: { f: ST(D4E7T, D4E7), box: ['미분가능한 함수 f(x) 의 극값은', NO('①') + NB('f′(x) = 0 인') + ' x 의 값을 구하고', NO('②') + '그 좌우에서 f′(x) 의 부호를 표로 조사한 뒤', NO('③') + '극대·극소가 되는 x 의 값을 f(x) 에 넣어 구한다.'],
          t: ['표와 그림은 f(x) = ' + X3 + ' − 6' + X2 + ' + 9x + 1 이다. ' + NB('f′(x) = 3(x − 1)(x − 3) 이므로') + ' x = 1 에서 극댓값 5, x = 3 에서 극솟값 1 을 가진다. 두 값의 차는 4 다.'] },
        crit: { f: ST(D4E6, D4E6T), box: ['미분가능한 함수 f(x) 에 대하여 f′(a) = 0 이고, x = a 의 좌우에서 f′(x) 의 부호가', '양에서 음으로 바뀌면 극대, 음에서 양으로 바뀌면 극소'],
          t: ['그림은 f′(x) = (x + 1)(x − 3) 의 그래프다. x = −1 의 좌우에서 부호가 양에서 음으로 바뀌므로 극대, x = 3 의 좌우에서 음에서 양으로 바뀌므로 극소다.'] }
      },
      cards: [
        { k: 'see', h: '가까운 곳에서 가장 높은 점', f: D4E1, ctl: { k: 'tabs', o: ['x = −1', 'x = 1'], v: 0 },
          t0: ['함수 f(x) = ' + X3 + ' − 3x 의 그래프에서 색칠한 부분만 본다.'],
          cap: function (v) { return ['색칠한 부분에서는 x = −1 일 때의 함숫값 2 가 가장 크다. 오른쪽으로 멀리 가면 2 보다 큰 함숫값도 있다.', '색칠한 부분에서는 x = 1 일 때의 함숫값 −2 가 가장 작다. 왼쪽으로 멀리 가면 −2 보다 작은 함숫값도 있다.'][v]; },
          t: ['전체에서 가장 큰지가 아니라 <em>그 점과 가까운 곳에서</em> 가장 큰지를 본다. 동네에서 가장 높은 언덕이 나라에서 가장 높은 산은 아닌 것과 같다.'] },
        { k: 'word', h: '극대와 극소', f: D4E2, cap: 'x = a 에서 극대이고, x = b 에서 극소다.',
          box: ['x = a 를 포함하는 어떤 열린구간에 속하는 모든 x 에 대하여 f(x) ≤ f(a) 일 때', 'f(x) 는 x = a 에서 <em>극대</em>라 하고, f(a) 를 <em>극댓값</em>이라 한다.', 'x = b 를 포함하는 어떤 열린구간에 속하는 모든 x 에 대하여 f(x) ≥ f(b) 일 때', 'f(x) 는 x = b 에서 <em>극소</em>라 하고, f(b) 를 <em>극솟값</em>이라 한다.', '극댓값과 극솟값을 통틀어 <em>극값</em>이라 한다.'],
          ex: ['f(x) = ' + X2 + ' 은 x = 0 에서 극소이고 극솟값은 0 이다. 극댓값은 없다.'],
          t: ['극대와 극소는 <em>x 의 값</em>으로 말하고, 극댓값과 극솟값은 <em>함숫값</em>으로 말한다. 문제가 "극대가 되는 x 의 값"을 묻는지 "극댓값"을 묻는지 구별한다.'] },
        { k: 'rule', h: '극값을 가지는 점에서의 미분계수', f: D4E3, cap: '극대인 점과 극소인 점에서 접선이 x축에 평행하다.',
          box: ['함수 f(x) 가 x = a 에서 미분가능하고 x = a 에서 극값을 가지면', 'f′(a) = 0'],
          ex: ['f(x) = ' + X2 + ' − 4x + 5 = ' + sq('(x − 2)') + ' + 1 은 x = 2 에서 극소다.', NB('f′(x) = 2x − 4 이므로') + ' ' + NB('f′(2) = 0 이다.')],
          t: ['x = a 에서 극대이면 절댓값이 충분히 작은 h 에 대하여 f(a + h) ≤ f(a) 이므로', [fr('f(a + h) − f(a)', 'h') + ' ≤ 0  (h' + GT + '0)', fr('f(a + h) − f(a)', 'h') + ' ≥ 0  (h' + LT + '0)'], 'f(x) 가 x = a 에서 미분가능하므로 h → 0 일 때 두 식의 극한이 모두 f′(a) 다. 0 이하이면서 0 이상이므로 f′(a) = 0 이다. 극소일 때도 같은 방법으로 보일 수 있다.'] },
        { k: 'see', h: '거꾸로는 성립하지 않는다', f: D4E4, ctl: { k: 'tabs', o: ['y = ' + X3, 'y = |x|'], v: 0 },
          t0: ['x = a 에서 극값을 가지는 것과 f′(a) = 0 인 것은 같은 말이 아니다. 두 함수를 견준다.'],
          cap: function (v) { return ['y = ' + X3 + ' 은 x = 0 에서 미분계수가 0 이지만 극값을 가지지 않는다.', 'y = |x| 는 x = 0 에서 극소이지만 미분가능하지 않다.'][v]; },
          t: function (v) { return [['f(x) = ' + X3 + ' 이라 하면 f′(x) = 3' + X2 + ' 이므로 f′(0) = 0 이다. 그러나 x = 0 의 왼쪽에서도 오른쪽에서도 증가한다. f′(a) = 0 은 극값을 가질 <em>후보</em>를 알려 줄 뿐이다.'], ['x = 0 에서 그래프가 꺾인다. 접선의 기울기가 왼쪽에서는 −1, 오른쪽에서는 1 이므로 f′(0) 이 존재하지 않는다. 그래도 가까운 곳에서 함숫값 0 이 가장 작으므로 극소다.', '그래서 극값을 가지는 점에서 f′(a) = 0 임을 쓰려면 <em>x = a 에서 미분가능하다</em>는 조건이 있어야 한다.']][v]; } },
        { k: 'rule', h: '도함수의 부호로 극대와 극소 판정하기', f: D4E5, ctl: { k: 'tabs', o: ['극대', '극소'], v: 0 },
          cap: function (v) { return ['x = a 의 왼쪽에서 증가하고 오른쪽에서 감소한다.', 'x = a 의 왼쪽에서 감소하고 오른쪽에서 증가한다.'][v]; },
          box: ['미분가능한 함수 f(x) 에 대하여 f′(a) = 0 이고, x = a 의 좌우에서 f′(x) 의 부호가', '양에서 음으로 바뀌면 f(x) 는 x = a 에서 극대이다.', '음에서 양으로 바뀌면 f(x) 는 x = a 에서 극소이다.'],
          ex: ['f(x) = ' + X2 + ' − 4x 는 ' + NB('f′(x) = 2(x − 2) 이고') + ' x = 2 의 좌우에서 부호가 음에서 양으로 바뀐다. x = 2 에서 극소이고 극솟값은 f(2) = −4 다.'],
          t: ['표의 첫째 줄에는 f′(x) = 0 인 x 의 값과 그 사이를, 둘째 줄에는 f′(x) 의 부호를, 셋째 줄에는 증가와 감소를 화살표로 적는다. 화살표의 방향이 바뀌는 칸이 극대나 극소다.'] },
        { k: 'walk', h: '도함수의 식에서 극대 찾기', q: '함수 f(x) 의 도함수가 f′(x) = (x + 1)(x − 3) 일 때, 함수 f(x) 가 극대가 되는 x 의 값은?',
          steps: [[NB('f′(x) = 0 에서') + ' ' + NB('x = −1 또는 x = 3'), '극값을 가질 수 있는 x 의 값이다.'],
            [NB('x' + LT + '−1 이면 양,') + ' ' + NB('−1' + LT + 'x' + LT + '3 이면 음,') + ' ' + NB('x' + GT + '3 이면 양'), 'f′(x) 의 부호다. y = f′(x) 의 그래프가 x축보다 위에 있으면 양, 아래에 있으면 음이다.', D4E6],
            ['x = −1 의 좌우에서 부호가 양에서 음으로 바뀐다.', 'x = −1 에서 극대다. x = 3 에서는 음에서 양으로 바뀌므로 극소다.', D4E6T]], a: '−1' },
        { k: 'walk', h: '극댓값과 극솟값의 차', q: '함수 f(x) = ' + X3 + ' − 6' + X2 + ' + 9x + 1 의 극댓값과 극솟값의 차는?',
          steps: [[NB('f′(x) = 3' + X2 + ' − 12x + 9 =') + ' ' + NB('3(x − 1)(x − 3)'), ''],
            [NB('f′(x) = 0 에서') + ' ' + NB('x = 1 또는 x = 3'), '이 두 값을 경계로 f′(x) 의 부호를 조사한다.'],
            ['x = 1 에서 극대, x = 3 에서 극소', 'x = 1 의 좌우에서 양에서 음으로, x = 3 의 좌우에서 음에서 양으로 바뀐다.', D4E7T],
            [NB('f(1) = 1 − 6 + 9 + 1 = 5,') + ' ' + NB('f(3) = 27 − 54 + 27 + 1 = 1'), '극댓값은 5, 극솟값은 1 이다.', D4E7],
            ['5 − 1 = 4', '']], a: '4' },
        { k: 'walk', h: '사차함수의 극값', q: '함수 f(x) = ' + X4 + ' − 2' + X2 + ' + 3 의 극값을 구하시오.',
          steps: [[NB('f′(x) = 4' + X3 + ' − 4x =') + ' ' + NB('4x(x + 1)(x − 1)'), ''],
            [NB('f′(x) = 0 에서') + ' ' + NB('x = −1 또는 x = 0 또는 x = 1'), ''],
            ['f′(x) 의 부호는 왼쪽부터 음, 양, 음, 양', 'x' + GT + '1 이면 세 인수가 모두 양수이므로 f′(x)' + GT + '0 이다. 세 인수가 한 번씩 곱해져 있으므로 x = 1, 0, −1 을 지날 때마다 부호가 바뀐다.', D4E8T],
            [NB('f(0) = 3,') + ' ' + NB('f(−1) = f(1) = 1 − 2 + 3 = 2'), 'x = 0 에서 극대, x = −1 과 x = 1 에서 극소다.', D4E8]], a: '극댓값 3, 극솟값 2' },
        { k: 'see', h: '극댓값이 극솟값보다 작을 수도 있다', f: D4E9, cap: 'x = a 와 x = c 에서 극대, x = b 와 x = d 에서 극소다.',
          t: ['그림에서 x = a 에서의 극댓값 f(a) 는 x = d 에서의 극솟값 f(d) 보다 작다. 극대와 극소는 <em>가까운 곳에서만</em> 견준 것이기 때문이다.', '한 함수에 극댓값이나 극솟값이 여러 개 있을 수도 있고, 하나도 없을 수도 있다. 극댓값이라고 해서 그 함수의 가장 큰 값은 아니다.'] },
        { k: 'trap', h: '도함수가 0 인 곳을 모두 극값으로 보는 실수', q: '함수 f(x) = 3' + X4 + ' − 4' + X3 + ' 이 극값을 가지는 x 의 값은?', f: ST(D4E10T, D4E10), cap: 'x = 0 의 좌우에서 f′(x) 의 부호가 모두 음이다. x = 0 에서도 계속 내려간다.',
          bad: 'f′(x) = 12' + X2 + '(x − 1) = 0 에서 x = 0 또는 x = 1 이므로 2곳에서 극값을 가진다.', good: 'x = 0 의 좌우에서는 f′(x) 의 부호가 바뀌지 않는다. 부호가 음에서 양으로 바뀌는 x = 1 에서만 극소다.',
          t: [NB('f′(x) = 12' + X3 + ' − 12' + X2 + ' =') + ' ' + NB('12' + X2 + '(x − 1) 이다.') + ' ' + X2 + ' 은 x = 0 의 좌우에서 모두 양수이므로 x = 0 을 지나도 부호가 바뀌지 않는다. 같은 인수가 <em>짝수 번</em> 곱해져 있으면 그 자리에서는 부호가 그대로다.', '극솟값은 f(1) = 3 − 4 = −1 이다.'] }
      ] },
    // ───────── 7. 극값의 조건으로 함수 구하기 ─────────
    { id: 'exc', n: '극값의 조건으로 함수 구하기', s: '극값 하나에 조건이 2개', ty: ['extab'], chk: ['C4.extab'],
      gist: { f: D4X4, box: ['함수 f(x) 가 x = α 에서 미분가능하고 x = α 에서 극값 β 를 가지면', 'f′(α) = 0,  f(α) = β'],
        t: ['극값 하나에서 식이 2개 나온다. 구하려는 상수의 개수만큼 식을 모아 연립한다.', '예를 들어 ' + NB('f(x) = ' + X3 + ' + a' + X2 + ' + bx + c 가') + ' x = 0 에서 극대이고 x = 2 에서 극솟값 −2 를 가지면', ['f′(0) = b = 0', 'f′(2) = 12 + 4a + b = 0, a = −3', 'f(2) = 8 − 12 + c = −2, c = 2'], 'f(x) = ' + X3 + ' − 3' + X2 + ' + 2 이므로 극댓값은 f(0) = 2 다.'] },
      cards: [
        { k: 'see', h: '삼차함수가 극댓값과 극솟값을 가질 때', f: D4X1, ctl: { k: 'tabs', o: ['p = −3', 'p = 0', 'p = 3'], v: 0 },
          t0: ['함수 f(x) = ' + X3 + ' + px 의 그래프를 p 의 값을 바꾸어 본다. ' + NB('f′(x) = 3' + X2 + ' + p 다.')],
          cap: function (v) { return ['f′(x) = 3' + X2 + ' − 3 = 0 의 실근이 −1 과 1 로 2개다. 극댓값과 극솟값이 하나씩 있다.', 'f′(x) = 3' + X2 + ' = 0 의 실근이 0 하나다. 극값이 없다.', 'f′(x) = 3' + X2 + ' + 3 = 0 의 실근이 없다. 극값이 없다.'][v]; },
          t: ['삼차함수의 도함수는 이차함수다. 이차방정식 f′(x) = 0 이 <em>서로 다른 두 실근</em>을 가질 때만 f′(x) 의 부호가 2번 바뀌고, 극대인 점과 극소인 점이 생긴다.'] },
        { k: 'rule', h: '삼차함수가 극값을 가질 조건', f: D4I4(2), cap: '위는 y = f(x), 아래는 y = f′(x) 의 그래프다. 도함수의 그래프가 x축과 서로 다른 두 점에서 만난다.',
          box: ['삼차함수 f(x) 가 극값을 가지려면', '이차방정식 f′(x) = 0 이 서로 다른 두 실근을 가져야 한다.', '이차방정식 f′(x) = 0 의 판별식 D' + GT + '0'],
          ex: ['f(x) = ' + X3 + ' − 3x 는 f′(x) = 3' + X2 + ' − 3 이고, ' + NB('D = 0 − 4 × 3 × (−3) = 36' + GT + '0') + ' 이다.' + ' 극댓값 2 와 극솟값 −2 를 가진다.'],
          t: ['D ≤ 0 이면 f′(x) 의 부호가 바뀌지 않으므로 극값이 없다. 이때 f(x) 는 실수 전체의 집합에서 증가하거나 감소한다.', '그래서 삼차함수는 극댓값과 극솟값을 <em>모두 가지거나 하나도 가지지 않는다</em>.'] },
        { k: 'walk', h: '극값을 가지도록 하는 범위', q: '함수 f(x) = ' + X3 + ' + a' + X2 + ' + ax + 1 이 극값을 가지도록 하는 실수 a 의 값의 범위를 구하시오.',
          steps: [['f′(x) = 3' + X2 + ' + 2ax + a', ''],
            ['이차방정식 ' + NB('3' + X2 + ' + 2ax + a = 0 이') + ' 서로 다른 두 실근을 가진다.', '삼차함수가 극값을 가질 조건이다. 극값을 가지려면 f′(x) 의 부호가 바뀌는 곳이 있어야 한다. 중근을 갖거나 실근이 없으면 f′(x) ≥ 0 이어서 부호가 바뀌지 않는다.'],
            [DQ + ' = ' + sq('a') + ' − 3a' + GT + '0', '이 이차방정식의 판별식을 D 라 했다.'],
            [NB('a(a − 3)' + GT + '0 에서') + ' ' + NB('a' + LT + '0 또는 a' + GT + '3'), 'y = ' + sq('a') + ' − 3a 의 그래프가 가로축보다 위에 있는 범위다.', D4X3]], a: 'a' + LT + '0 또는 a' + GT + '3' },
        { k: 'rule', h: '극값이 알려 주는 2가지', f: D4X4, cap: '그래프가 점 (α, β) 를 지나고, 그 점에서 접선의 기울기가 0 이다.',
          box: ['함수 f(x) 가 x = α 에서 미분가능하고 x = α 에서 극값 β 를 가지면', 'f′(α) = 0,  f(α) = β'],
          ex: ['f(x) = ' + X2 + ' + ax + b 가 x = 1 에서 극솟값 3 을 가지면', NB('f′(1) = 2 + a = 0 에서') + ' ' + NB('a = −2,'), NB('f(1) = 1 − 2 + b = 3 에서') + ' ' + NB('b = 4')],
          t: ['x = α 에서 극값 β 를 가진다는 말에는 <em>기울기가 0</em> 이라는 조건과 <em>점 (α, β) 를 지난다</em>는 조건이 함께 들어 있다.', '거꾸로 두 식이 성립해도 극값이 아닐 수 있다. 구한 함수에서 x = α 의 좌우의 부호까지 확인해야 끝난다.'] },
        { k: 'walk', h: '상수 3개를 구하는 문제', q: '세 상수 a, b, c 에 대하여 함수 ' + NB('f(x) = ' + X3 + ' + a' + X2 + ' + bx + c 가') + ' x = 0 에서 극대이고, x = 2 에서 극솟값 −2 를 가질 때, f(x) 의 극댓값은?',
          steps: [['f′(x) = 3' + X2 + ' + 2ax + b', ''],
            [NB('f′(0) = b = 0,') + ' ' + NB('f′(2) = 12 + 4a + b = 0'), 'x = 0 과 x = 2 에서 극값을 가지므로 미분계수가 0 이다.'],
            ['b = 0, a = −3', '두 식을 연립한다.'],
            [NB('f(2) = 8 − 12 + c = −2 에서') + ' ' + NB('c = 2'), '극솟값이 −2 다.'],
            [NB('f(x) = ' + X3 + ' − 3' + X2 + ' + 2,') + ' ' + NB('f′(x) = 3x(x − 2)'), 'x = 0 에서 극대, x = 2 에서 극소가 맞는지 표로 확인한다.', D4X5T],
            ['극댓값은 f(0) = 2', '', D4X5]], a: '2' },
        { k: 'walk', h: '근과 계수의 관계를 쓰는 문제', q: '함수 f(x) = ' + X3 + ' − 3' + X2 + ' − 6x + 1 이 x = α 에서 극대이고 x = β 에서 극소일 때, ' + sq('α') + ' + ' + sq('β') + ' 의 값은?',
          steps: [[NB('f′(x) = 3' + X2 + ' − 6x − 6 =') + ' ' + NB('3(' + X2 + ' − 2x − 2)'), ''],
            ['α, β 는 이차방정식 ' + NB(X2 + ' − 2x − 2 = 0 의') + ' 두 근', '극대와 극소가 되는 x 의 값은 f′(x) = 0 의 두 실근이다.', D4X6],
            ['α + β = 2, αβ = −2', '이차방정식의 근과 계수의 관계다.'],
            [NB(sq('α') + ' + ' + sq('β') + ' = ' + sq('(α + β)') + ' − 2αβ =') + ' ' + NB('4 + 4 = 8'), 'α 와 β 의 값을 따로 구하지 않아도 된다.']], a: '8' },
        { k: 'trap', h: '구한 값을 확인하지 않는 실수', q: '함수 ' + NB('f(x) = ' + X3 + ' + a' + X2 + ' + bx + ' + sq('a') + ' 이') + ' x = 1 에서 극값 10 을 가질 때, 상수 a, b 의 값은?', f: D4X7, ctl: { k: 'tabs', o: ['a = 4', 'a = −3'], v: 0 },
          cap: function (v) { return ['a = 4, b = −11 이면 f′(x) = (3x + 11)(x − 1) 이다. x = 1 의 좌우에서 부호가 음에서 양으로 바뀐다.', 'a = −3, b = 3 이면 f′(x) = 3' + sq('(x − 1)') + ' 이다. x = 1 의 좌우에서 부호가 모두 양이므로 극값이 아니다.'][v]; },
          bad: 'f′(1) = 0 과 f(1) = 10 을 풀면 a = 4, b = −11 또는 a = −3, b = 3 이므로 답은 2쌍이다.', good: 'x = 1 의 좌우에서 f′(x) 의 부호가 바뀌는 a = 4, b = −11 만 답이다.',
          t: [NB('f′(1) = 3 + 2a + b = 0 에서') + ' ' + NB('b = −2a − 3') + ' 이고, 이것을 ' + NB('f(1) = 1 + a + b + ' + sq('a') + ' = 10 에') + ' 넣으면', [sq('a') + ' − a − 12 = 0', '(a − 4)(a + 3) = 0'], 'f′(α) = 0 은 극값을 가지기 위한 조건의 하나일 뿐이다. 마지막에 <em>부호가 바뀌는지</em> 확인한다.'] }
      ] },
    // ───────── 8. 도함수의 그래프와 그래프의 개형 ─────────
    { id: 'graph', n: '도함수의 그래프와 그래프의 개형', s: '부호를 표로 옮기면 그래프가 그려진다', ty: ['gder'], chk: ['C4.gder'],
      gist: { f: D4G2, box: ['미분가능한 함수 f(x) 에 대하여 y = f′(x) 의 그래프가 x = a 에서 x축과 만날 때', 'x축을 위에서 아래로 지나면 f(x) 는 x = a 에서 극대', 'x축을 아래에서 위로 지나면 f(x) 는 x = a 에서 극소'],
        t: ['도함수의 그래프에서는 함숫값의 크기가 아니라 <em>x축의 위쪽인지 아래쪽인지</em>, 곧 부호를 본다. x축에 닿기만 하고 지나지 않으면 부호가 바뀌지 않으므로 극값이 아니다.', '이 부호를 표로 정리하면 y = f(x) 의 그래프의 개형을 그릴 수 있다.'] },
      gk: {
        gder: { f: D4G3S, box: ['미분가능한 함수 f(x) 가 극값을 갖는 x 의 값은', 'y = f′(x) 의 그래프가 x축을 지나면서', 'f′(x) 의 부호가 바뀌는 곳이다.'],
          t: ['그림에서 도함수의 그래프는 x = −2, 1, 3 에서 x축과 만난다. x = −2 의 좌우에서 양에서 음으로, x = 1 의 좌우에서 음에서 양으로 바뀐다. x = 3 의 좌우에서는 모두 양이다.', '극값을 갖는 x 의 값은 −2 와 1 이고, 그 합은 −1 이다.'] }
      },
      cards: [
        { k: 'see', h: '도함수의 그래프는 기울기의 기록이다', f: D4G1, ctl: { k: 'step', min: 0, max: 4, v: 0, dn: '◀ 왼쪽', up: '오른쪽 ▶', lab: function (v) { return 'x = ' + ['−1.5', '−1', '0', '1', '1.5'][v]; } },
          t0: ['위는 함수 f(x) = ' + X3 + ' − 3x 의 그래프, 아래는 도함수 f′(x) = 3' + X2 + ' − 3 의 그래프다. 같은 x 의 값에서 두 그래프를 함께 본다.'],
          cap: function (v) { return ['위 그래프는 올라가고 있다. 접선의 기울기는 3.75 이고, 아래 그래프의 함숫값도 3.75 다.', '접선의 기울기가 0 이다. 아래 그래프가 x축과 만난다.', '위 그래프는 내려가고 있다. 접선의 기울기는 −3 이고, 아래 그래프는 x축의 아래쪽에 있다.', '접선의 기울기가 0 이다. 아래 그래프가 x축과 다시 만난다.', '위 그래프는 다시 올라간다. 접선의 기울기는 3.75 다.'][v]; },
          t: ['아래 그래프의 <em>함숫값</em>은 위 그래프의 <em>접선의 기울기</em>다. 아래 그래프가 x축보다 위에 있으면 위 그래프는 올라가고, 아래에 있으면 내려간다.'] },
        { k: 'rule', h: '도함수의 그래프에서 극대와 극소 찾기', f: D4G2, ctl: { k: 'tabs', o: ['극대', '극소', '닿기만'], v: 0 },
          cap: function (v) { return ['도함수의 그래프가 x축을 위에서 아래로 지난다. 올라가다가 내려간다.', '도함수의 그래프가 x축을 아래에서 위로 지난다. 내려가다가 올라간다.', '도함수의 그래프가 x축에 닿기만 한다. x = a 의 왼쪽에서도 오른쪽에서도 올라간다.'][v]; },
          box: ['미분가능한 함수 f(x) 에 대하여 y = f′(x) 의 그래프가 x = a 에서 x축과 만날 때', 'x축을 위에서 아래로 지나면 f(x) 는 x = a 에서 극대', 'x축을 아래에서 위로 지나면 f(x) 는 x = a 에서 극소', 'x축에 닿기만 하고 지나지 않으면 x = a 에서 극값을 갖지 않는다.'],
          ex: ['f′(x) = 2x − 4 의 그래프는 x = 2 에서 x축을 아래에서 위로 지난다. f(x) 는 x = 2 에서 극소다.'],
          t: ['도함수의 그래프가 x축의 위쪽에 있으면 f′(x)' + GT + '0 이고 아래쪽에 있으면 f′(x)' + LT + '0 이다. x축을 <em>지나는 곳</em>에서 부호가 바뀐다.'] },
        { k: 'walk', h: '극값을 갖는 x 의 값 찾기', q: '다항함수 f(x) 의 도함수 y = f′(x) 의 그래프가 그림과 같다. 함수 f(x) 가 극값을 갖는 모든 x 의 값의 합은?', f: D4G3, cap: '도함수의 그래프다. x축과 x = −2, 1, 3 에서 만난다.',
          steps: [[NB('f′(x) = 0 에서') + ' ' + NB('x = −2 또는 x = 1 또는 x = 3'), '도함수의 그래프가 x축과 만나는 점의 x좌표다.'],
            ['그래프가 x축보다 위에 있으면 f′(x)' + GT + '0, 아래에 있으면 f′(x)' + LT + '0', '구간마다 부호를 적는다.', D4G3S],
            ['x = −2 의 좌우에서 양에서 음으로, x = 1 의 좌우에서 음에서 양으로 바뀐다.', 'x = −2 에서 극대, x = 1 에서 극소다.', D4G3T],
            ['x = 3 의 좌우에서는 부호가 바뀌지 않는다.', '그래프가 x축에 닿기만 한다. x = 3 에서는 극값을 갖지 않는다.'],
            ['−2 + 1 = −1', '']], a: '−1' },
        { k: 'rule', h: '함수의 그래프의 개형 그리기', t0: ['그래프의 <b>개형</b>은 그래프의 대강의 모양이다. 함수가 어디에서 증가하고 감소하는지, 극값이 얼마인지가 드러나게 그린다.'], f: D4G4, ctl: { k: 'tabs', o: ['표', '점', '곡선'], v: 0 },
          cap: function (v) { return [NB('f(x) = −' + X3 + ' + 3' + X2 + ' − 1 이면') + ' ' + NB('f′(x) = −3x(x − 2) 다.') + ' 부호를 표로 정리한다.', '극소인 점 (0, −1) 과 극대인 점 (2, 3) 을 찍는다. 두 점에서 접선이 x축에 평행하다.', '표의 증가와 감소를 따라 매끄러운 곡선으로 잇는다.'][v]; },
          box: ['미분가능한 함수 f(x) 의 그래프의 개형은 다음 차례로 그린다.', NO('①') + NB('f′(x) = 0 인') + ' x 의 값을 구한다.', NO('②') + NB('f(x) 의') + ' 증가와 감소를 표로 나타내고 극값을 구한다.', NO('③') + '그래프가 좌표축과 만나는 점을 찾는다.', NO('④') + '점을 찍고 증가와 감소에 맞게 곡선을 그린다.'],
          ex: [NB('f(x) = −' + X3 + ' + 3' + X2 + ' − 1 은') + ' x = 0 에서 극솟값 −1, x = 2 에서 극댓값 3 을 가지고, y축과 점 (0, −1) 에서 만난다.'],
          t: ['③ 에서 x축과 만나는 점을 구하기 어려우면 y축과 만나는 점만 표시해도 된다.', X3 + ' 의 계수가 양수이면 오른쪽 끝이 위로 올라가고, 음수이면 오른쪽 끝이 아래로 내려간다. 그린 그래프가 맞는지 확인할 때 쓴다.'] },
        { k: 'walk', h: '삼차함수의 그래프 그리기', q: '함수 y = ' + X3 + ' − 3x + 2 의 그래프의 개형을 그리시오.',
          steps: [['f(x) = ' + X3 + ' − 3x + 2 라 하면 ' + NB('f′(x) = 3' + X2 + ' − 3 =') + ' ' + NB('3(x + 1)(x − 1)'), NB('f′(x) = 0 에서') + ' ' + NB('x = −1 또는 x = 1 이다.')],
            ['x = −1 에서 극댓값 4, x = 1 에서 극솟값 0', NB('f(−1) = −1 + 3 + 2 = 4,') + ' ' + NB('f(1) = 1 − 3 + 2 = 0 이다.'), D4G5T],
            ['y축과 점 (0, 2) 에서 만난다.', 'f(0) = 2 다.'],
            [NB(X3 + ' − 3x + 2 =') + ' ' + NB(sq('(x − 1)') + '(x + 2) = 0 에서') + ' ' + NB('x = 1 또는 x = −2'), 'x축과 만나는 점의 x좌표다. x = 1 에서는 x축에 접한다.'],
            ['점을 찍고 매끄럽게 잇는다.', '(−2, 0), (−1, 4), (0, 2), (1, 0) 을 지난다.', D4G5]], a: '그림과 같다.' },
        { k: 'see', h: '사차함수의 그래프의 모양', f: D4G6, ctl: { k: 'tabs', o: ['실근 3개', '실근 2개', '실근 1개'], v: 0 },
          t0: [X4 + ' 의 계수가 양수인 사차함수 f(x) 의 그래프는 방정식 f′(x) = 0 의 서로 다른 실근의 개수에 따라 모양이 달라진다.'],
          cap: function (v) { return [NB('y = ' + X4 + ' − 2' + X2 + ',') + ' ' + NB('y′ = 4x(x + 1)(x − 1)') + ' 이다. 2곳에서 극소이고, 1곳에서 극대다.', NB('y = 3' + X4 + ' − 4' + X3 + ',') + ' ' + NB('y′ = 12' + X2 + '(x − 1)') + ' 이다. x = 1 에서 극소이고, x = 0 에서는 기울기가 0 이지만 극값이 아니다.', NB('y = ' + X4 + ',') + ' ' + NB('y′ = 4' + X3) + ' 이다. x = 0 에서 극소다.'][v]; },
          t: [X4 + ' 의 계수가 양수이면 양쪽 끝이 모두 위로 올라가므로 <em>극솟값은 언제나 있다</em>. 극댓값은 삼차방정식 f′(x) = 0 이 <em>서로 다른 세 실근</em>을 가질 때만 있다.'] },
        { k: 'walk', h: '사차함수의 그래프 그리기', q: '함수 y = ' + X4 + ' − 2' + X2 + ' + 1 의 그래프의 개형을 그리시오.',
          steps: [['f(x) = ' + X4 + ' − 2' + X2 + ' + 1 이라 하면 ' + NB('f′(x) = 4' + X3 + ' − 4x =') + ' ' + NB('4x(x + 1)(x − 1)'), NB('f′(x) = 0 에서') + ' x = −1 또는 x = 0 또는 x = 1 이다.'],
            ['x = 0 에서 극댓값 1, x = −1 과 x = 1 에서 극솟값 0', 'f(0) = 1, ' + NB('f(−1) = f(1) = 1 − 2 + 1 = 0') + ' 이다.', D4G7T],
            [NB('f(x) = ' + sq('(' + X2 + ' − 1)') + ' ≥ 0'), 'x = −1 과 x = 1 에서 x축에 접하고, x축보다 아래로 내려가지 않는다. y축과 점 (0, 1) 에서 만난다.'],
            ['점을 찍고 매끄럽게 잇는다.', 'f(−x) = f(x) 이므로 그래프가 y축에 대하여 대칭이다.', D4G7]], a: '그림과 같다.' },
        { k: 'trap', h: '도함수의 그래프를 함수의 그래프로 읽는 실수', q: '도함수 y = f′(x) 의 그래프가 그림과 같을 때, 함수 f(x) 가 극소가 되는 x 의 값은?', f: ST(D4G8, D4G8T), cap: '위는 도함수 f′(x) = ' + X2 + ' − 2x 의 그래프, 아래는 f(x) 의 증가와 감소를 나타낸 표다.',
          bad: '그래프에서 가장 낮은 곳이 x = 1 이므로 x = 1 에서 극소다.', good: '이 그래프는 f(x) 가 아니라 f′(x) 의 그래프다. x축을 아래에서 위로 지나는 x = 2 에서 극소다.',
          t: ['x = 1 은 <em>기울기가 가장 작은 곳</em>이다. 그곳에서 f′(1) = −1 이므로 f(x) 는 내려가는 중이다.', '문제를 읽을 때 그래프 옆에 y = f(x) 라고 쓰여 있는지 y = f′(x) 라고 쓰여 있는지 먼저 확인한다.'] }
      ] },
    // ───────── 9. 최댓값과 최솟값 ─────────
    { id: 'clmax', n: '최댓값과 최솟값', s: '극값과 구간의 끝을 견준다', ty: ['clmax', 'maxminab', 'cone'], chk: ['C4.clmax'],
      gist: { f: D4C2, box: ['함수 f(x) 가 닫힌구간 [a, b] 에서 연속일 때', '열린구간 (a, b) 에서의 극댓값과 극솟값, 그리고 f(a), f(b) 중에서', '가장 큰 값이 최댓값, 가장 작은 값이 최솟값이다.'],
        t: ['극댓값이 언제나 최댓값인 것은 아니다. <em>구간의 양 끝</em>에서의 함숫값과 견주어야 한다.', '예를 들어 f(x) = ' + X3 + ' − 3x + 1 의 닫힌구간 [0, 3] 에서의 최댓값과 최솟값은', ['극솟값 f(1) = −1', 'f(0) = 1,  f(3) = 19'], '최댓값은 19, 최솟값은 −1 이고 그 합은 18 이다.'] },
      cards: [
        { k: 'see', h: '구간이 바뀌면 최댓값도 바뀐다', f: D4C1, ctl: { k: 'tabs', o: ['[−1, 1]', '[1, 3]', '[−1, 3]'], v: 0 },
          t0: ['함수 f(x) = ' + X3 + ' − 3' + X2 + ' 의 그래프를 닫힌구간에서만 본다. 구간을 바꾸면 가장 높은 점과 가장 낮은 점이 어디로 가는지 본다.'],
          cap: function (v) { return ['극댓값 f(0) = 0 이 최댓값이고, 왼쪽 끝의 함숫값 f(−1) = −4 가 최솟값이다.', '극솟값 f(2) = −4 가 최솟값이고, 오른쪽 끝의 함숫값 f(3) = 0 이 최댓값이다.', '최댓값은 f(0) = f(3) = 0, 최솟값은 f(−1) = f(2) = −4 다. 극값과 끝점의 함숫값이 같다.'][v]; },
          t: ['가장 높은 점과 가장 낮은 점은 <em>극대인 점과 극소인 점</em> 아니면 <em>구간의 끝</em>에 있다. 그래서 극값과 구간의 양 끝에서의 함숫값만 견주면 된다.'] },
        { k: 'rule', h: '닫힌구간에서의 최댓값과 최솟값', f: D4C2, cap: '극댓값, 극솟값, f(a), f(b) 를 견준다. 이 그림에서는 f(b) 가 최댓값이고 극솟값이 최솟값이다.',
          box: ['함수 f(x) 가 닫힌구간 [a, b] 에서 연속일 때', '열린구간 (a, b) 에서의 극댓값과 극솟값, 그리고 f(a), f(b) 중에서', '가장 큰 값이 최댓값이고, 가장 작은 값이 최솟값이다.'],
          ex: ['닫힌구간 [0, 3] 에서 f(x) = ' + X2 + ' − 2x 는 ' + NB('극솟값 f(1) = −1,') + ' ' + NB('f(0) = 0, f(3) = 3') + ' 이므로 최댓값은 3, 최솟값은 −1 이다.'],
          t: ['닫힌구간에서 연속인 함수는 그 구간에서 최댓값과 최솟값을 반드시 가진다.', '구간 <em>안에 있는</em> 극값만 견준다. f′(x) = 0 을 풀어 나온 x 의 값이 구간 밖에 있으면 버린다.'] },
        { k: 'walk', h: '최댓값과 최솟값의 합', q: '닫힌구간 [0, 3] 에서 함수 f(x) = ' + X3 + ' − 3x + 1 의 최댓값과 최솟값의 합은?',
          steps: [[NB('f′(x) = 3' + X2 + ' − 3 =') + ' ' + NB('3(x + 1)(x − 1)'), 'f(x) 는 다항함수이므로 닫힌구간 [0, 3] 에서 연속이다.'],
            [NB('f′(x) = 0 에서') + ' ' + NB('x = 1'), 'x = −1 은 구간 [0, 3] 에 속하지 않으므로 뺀다.'],
            [NB('f(0) = 1, f(1) = −1,') + ' ' + NB('f(3) = 27 − 9 + 1 = 19'), '극솟값과 두 끝의 함숫값을 견준다.', D4C3T],
            ['최댓값은 19, 최솟값은 −1', '', D4C3G],
            ['19 + (−1) = 18', '']], a: '18' },
        { k: 'walk', h: '사차함수의 최댓값과 최솟값', q: '닫힌구간 [−2, 1] 에서 함수 f(x) = ' + X4 + ' − 2' + X2 + ' 의 최댓값과 최솟값을 구하시오.',
          steps: [[NB('f′(x) = 4' + X3 + ' − 4x =') + ' ' + NB('4x(x + 1)(x − 1)'), ''],
            [NB('f′(x) = 0 에서') + ' ' + NB('x = −1 또는 x = 0 또는 x = 1'), 'x = 1 은 구간의 끝이다.'],
            [NB('f(−2) = 16 − 8 = 8,') + ' ' + NB('f(−1) = −1,') + ' ' + NB('f(0) = 0, f(1) = −1'), '극솟값, 극댓값과 두 끝의 함숫값이다.', D4C4T],
            ['최댓값은 8, 최솟값은 −1', '최솟값은 x = −1 과 x = 1 에서 나온다.', D4C4]], a: '최댓값 8, 최솟값 −1' },
        { k: 'walk', h: '최솟값에서 상수 구하기', q: '닫힌구간 [0, 3] 에서 함수 f(x) = ' + X3 + ' − 3x + a 의 최솟값이 1 일 때, f(x) 의 최댓값은? (단, a 는 상수이다.)',
          steps: [[NB('f′(x) = 3(x + 1)(x − 1)') + ' 이므로 열린구간 (0, 3) 에서 f′(x) = 0 인 x 는 1', ''],
            [NB('f(0) = a, f(1) = a − 2,') + ' ' + NB('f(3) = a + 18'), NB('f(1) = 1 − 3 + a,') + ' ' + NB('f(3) = 27 − 9 + a 다.')],
            [NB('a − 2 = 1 에서') + ' ' + NB('a = 3'), '세 값 가운데 a − 2 가 가장 작다. 이 값이 최솟값 1 이다.'],
            ['f(3) = 3 + 18 = 21', '최댓값은 구간의 오른쪽 끝에서 나온다.', D4C5]], a: '21' },
        { k: 'walk', h: '상자의 부피가 가장 클 때', q: '한 변의 길이가 ' + un('12', 'cm', ' 인') + ' 정사각형 모양의 종이의 네 귀퉁이에서 같은 크기의 정사각형을 잘라 내고, 나머지를 접어 뚜껑이 없는 상자를 만들려고 한다. 상자의 부피의 최댓값을 구하시오.', f: ['c4box'], cap: '잘라 내는 정사각형의 한 변의 길이를 ' + un('x', 'cm', ' 라') + ' 하면 상자의 밑면은 한 변의 길이가 ' + un('(12 − 2x)', 'cm', ' 인') + ' 정사각형이고, 높이는 ' + un('x', 'cm', ' 다') + '.',
          steps: [['0' + LT + 'x' + LT + '6', '잘라 낼 길이가 양수이고, ' + NB('12 − 2x' + GT + '0') + ' 이어야 한다.'],
            [NB('<i>V</i>(x) = x' + sq('(12 − 2x)') + ' =') + ' ' + NB('4' + X3 + ' − 48' + X2 + ' + 144x'), '부피를 ' + un('<i>V</i>(x)', 'cm<sup>3</sup>', ' 라') + ' 했다.'],
            [NB('<i>V</i>′(x) = 12' + X2 + ' − 96x + 144 =') + ' ' + NB('12(x − 2)(x − 6)'), ''],
            ['x = 2 에서 극대', '0' + LT + 'x' + LT + '6 에서 <i>V</i>′(x) = 0 인 x 는 2 다. 그 좌우에서 부호가 양에서 음으로 바뀐다.', D4BXT],
            [NB('<i>V</i>(2) = 2 × ' + sq('8') + ' = 128'), '열린구간 (0, 6) 에서 극값이 하나뿐이고 그것이 극댓값이므로 최댓값이다.', D4BXG]], a: un('128', 'cm<sup>3</sup>') },
        { k: 'walk', h: '직사각형의 넓이가 가장 클 때', q: '그림과 같이 곡선 y = 3 − ' + X2 + ' 과 x축으로 둘러싸인 부분에 한 변이 x축 위에 있는 직사각형을 넣는다. 이 직사각형의 넓이의 최댓값을 구하시오.', f: D4RC, cap: '제1사분면에 있는 꼭짓점의 좌표를 (x, 3 − ' + X2 + ') 으로 놓는다. 가로의 길이는 2x, 세로의 길이는 3 − ' + X2 + ' 이다.',
          steps: [['0' + LT + 'x' + LT + SQ3, '꼭짓점이 제1사분면에 있으므로 x' + GT + '0, 3 − ' + X2 + GT + '0 이다.'],
            [NB('<i>S</i>(x) = 2x(3 − ' + X2 + ') =') + ' ' + NB('6x − 2' + X3), '넓이를 <i>S</i>(x) 라 했다.'],
            [NB('<i>S</i>′(x) = 6 − 6' + X2 + ' =') + ' ' + NB('−6(x + 1)(x − 1)'), ''],
            ['x = 1 에서 극대', '0' + LT + 'x' + LT + SQ3 + ' 에서 <i>S</i>′(x) = 0 인 x 는 1 이다. 그 좌우에서 부호가 양에서 음으로 바뀐다.', D4RCT],
            ['<i>S</i>(1) = 6 − 2 = 4', '이 구간에서 극값이 극댓값 하나뿐이므로 최댓값이다.', D4RCG]], a: '4' },
        { k: 'walk', h: '구간의 끝이 움직일 때의 최댓값', q: '함수 f(x) = ' + X3 + ' − 3x 와 실수 t 에 대하여 x ≤ t 에서 f(x) 의 최댓값을 g(t) 라 하자. 함수 g(t) 가 t = a 에서 미분가능하지 않을 때, 상수 a 의 값은?',
          steps: [[NB('f′(x) = 3(x + 1)(x − 1) 에서') + ' ' + NB('극댓값 f(−1) = 2,') + ' ' + NB('극솟값 f(1) = −2'), ''],
            ['t ≤ −1 이면 g(t) = f(t)', 'x ≤ −1 에서 f(x) 는 증가한다. 오른쪽 끝 x = t 에서 가장 크다.'],
            [NB('f(x) = 2 에서') + ' ' + NB('(x + 1)<sup>2</sup>(x − 2) = 0, x = 2'), '함숫값이 다시 극댓값 2 와 같아지는 x 의 값을 찾는다. 곡선이 x = −1 에서 직선 y = 2 에 접하므로 ' + X3 + ' − 3x − 2 는 (x + 1)<sup>2</sup> 으로 나누어떨어진다.'],
            [NB('−1 ≤ t ≤ 2 이면 g(t) = 2') + '<br>' + NB('t ≥ 2 이면 g(t) = f(t)'), 't 가 −1 을 지나 2 에 닿을 때까지는 이미 지나온 극댓값 2 가 가장 크다. t 가 2 를 넘으면 오른쪽 끝의 값이 다시 가장 크다.', D4MXT],
            ['t = −1 에서 왼쪽 기울기는 f′(−1) = 0, 오른쪽 기울기는 0<br>t = 2 에서 왼쪽 기울기는 0, 오른쪽 기울기는 f′(2) = 9', '식이 바뀌는 두 곳에서 양쪽의 기울기를 견준다. t = −1 에서는 접선의 기울기가 0 인 곡선이 x축에 평행한 선분에 이어져 매끄럽다. t = 2 에서는 x축에 평행한 선분에서 접선의 기울기가 9 인 곡선으로 넘어가 꺾인다.'],
            ['a = 2', '']], a: '2' },
        { k: 'trap', h: '극댓값을 최댓값으로 답하는 실수', q: '닫힌구간 [−1, 4] 에서 함수 f(x) = ' + X3 + ' − 3' + X2 + ' 의 최댓값은?', f: D4C8, cap: 'x = 0 에서 극댓값 0 을 가지지만, 오른쪽 끝의 함숫값 16 이 더 크다.',
          bad: 'x = 0 에서 극대이므로 최댓값은 f(0) = 0 이다.', good: '구간의 끝까지 견준다. f(4) = 64 − 48 = 16 이 극댓값 0 보다 크므로 최댓값은 16 이다.',
          t: [NB('f(−1) = −1 − 3 = −4,') + ' ' + NB('f(0) = 0, f(2) = 8 − 12 = −4,') + ' ' + NB('f(4) = 16') + ' 을 모두 견준다. <em>극값과 양 끝의 함숫값</em>을 빠짐없이 적어 놓고 고른다.'] }
      ] },
    // ───────── 10. 방정식의 실근의 개수 ─────────
    { id: 'roots', n: '방정식의 실근의 개수', s: '근의 개수를 교점의 개수로 센다', ty: ['roots', 'groot', 'twopts'], chk: ['C4.roots', 'C4.groot'],
      gist: { f: D4R5, box: ['방정식 f(x) = g(x) 의 서로 다른 실근의 개수는', '두 함수 y = f(x) 와 y = g(x) 의 그래프의', '교점의 개수와 같다.'],
        t: ['방정식을 풀지 않아도 그래프로 실근의 개수를 셀 수 있다. 상수가 들어 있는 방정식은 <em>f(x) = k 꼴로 고쳐</em> 곡선 y = f(x) 와 직선 y = k 의 교점을 센다.'] },
      gk: {
        roots: { f: D4R6, box: ['방정식 f(x) = k 의 서로 다른 실근의 개수는', '함수 y = f(x) 의 그래프와 직선 y = k 의', '교점의 개수와 같다.'],
          t: ['예를 들어 방정식 ' + X3 + ' − 3x = k 에서 f(x) = ' + X3 + ' − 3x 라 하면 극댓값은 f(−1) = 2, 극솟값은 f(1) = −2 다.', '직선 y = k 가 극솟값과 극댓값 사이에 있을 때 세 점에서 만나므로 ' + NB('−2' + LT + 'k' + LT + '2') + ' 이고, 정수 k 는 3개다.'] },
        groot: { f: D4R8S, box: ['삼차방정식 f(x) = k 가 서로 다른 세 실근을 가지려면', '함수 y = f(x) 의 그래프와 직선 y = k 가 서로 다른 세 점에서 만나야 하므로', '(극솟값)' + LT + 'k' + LT + '(극댓값)'],
          t: ['그래프에서 <em>극대인 점과 극소인 점의 y좌표</em>를 읽는다. 그림에서는 극댓값이 4, 극솟값이 −2 이므로 ' + NB('−2' + LT + 'k' + LT + '4') + ' 이고, 정수 k 는 −1, 0, 1, 2, 3 의 5개다.'] }
      },
      cards: [
        { k: 'see', h: '그래프가 x축과 만나는 점의 개수', f: D4R2, ctl: { k: 'tabs', o: ['k = 1', 'k = 2', 'k = 3'], v: 0 },
          t0: ['방정식 ' + X3 + ' − 3x + k = 0 의 실근은 인수분해로 구하기 어려울 때가 많다. 그 대신 함수 y = ' + X3 + ' − 3x + k 의 그래프를 그려 x축과 만나는 점을 센다.'],
          cap: function (v) { return ['k = 1 일 때 그래프가 x축과 서로 다른 세 점에서 만난다. 서로 다른 실근은 3개다.', 'k = 2 일 때 그래프가 x축과 두 점에서 만난다. 오른쪽 점에서는 x축에 접한다. 서로 다른 실근은 2개다.', 'k = 3 일 때 그래프가 x축과 한 점에서 만난다. 실근은 1개다.'][v]; },
          t: ['함숫값이 0 이 되는 x 의 값이 방정식 ' + NB(X3 + ' − 3x + k = 0 의') + ' 실근이다. 그래서 <em>x축과 만나는 점의 x좌표가 방정식의 실근</em>이다. 근의 값을 몰라도 개수는 셀 수 있다.'] },
        { k: 'walk', h: '실근의 개수 구하기', q: '방정식 ' + X3 + ' − 3x + 1 = 0 의 서로 다른 실근의 개수를 구하시오.',
          steps: [['f(x) = ' + X3 + ' − 3x + 1 이라 하면 ' + NB('f′(x) = 3(x + 1)(x − 1)'), '방정식 f(x) = 0 의 실근은 y = f(x) 의 그래프와 x축의 교점의 x좌표와 같다.'],
            ['x = −1 에서 극댓값 3, x = 1 에서 극솟값 −1', NB('f(−1) = −1 + 3 + 1 = 3,') + ' ' + NB('f(1) = 1 − 3 + 1 = −1 이다.'), D4R3T],
            ['그래프가 x축과 서로 다른 세 점에서 만난다.', '극댓값은 양수이고 극솟값은 음수다.', D4R3]], a: '3' },
        { k: 'see', h: 'k 의 값에 따라 달라지는 실근의 개수', f: D4R4, ctl: { k: 'step', min: 0, max: 4, v: 0, dn: '▲ 위로', up: '아래로 ▼', lab: function (v) { return 'k = ' + ['1', '0', '−2', '−4', '−5'][v]; } },
          t0: ['곡선 y = ' + X3 + ' − 3' + X2 + ' 과 직선 y = k 를 그린다. 이 곡선의 극댓값은 0, 극솟값은 −4 다. 직선을 아래로 내리면서 만나는 점을 센다.'],
          cap: function (v) { return ['k = 1 은 극댓값 0 보다 크다. 한 점에서 만난다.', 'k = 0 은 극댓값과 같다. 두 점에서 만난다.', 'k = −2 는 극솟값과 극댓값 사이에 있다. 세 점에서 만난다.', 'k = −4 는 극솟값과 같다. 두 점에서 만난다.', 'k = −5 는 극솟값 −4 보다 작다. 한 점에서 만난다.'][v]; },
          t: ['방정식 ' + X3 + ' − 3' + X2 + ' = k 의 서로 다른 실근의 개수는', [NB('−4' + LT + 'k' + LT + '0') + ' 일 때 3개', 'k = −4 또는 k = 0 일 때 2개', 'k' + LT + '−4 또는 k' + GT + '0 일 때 1개'], 'k 가 <em>극댓값이나 극솟값</em>과 같아질 때를 경계로 개수가 바뀐다.'] },
        { k: 'rule', h: '방정식의 실근과 그래프', f: D4R5, cap: '두 그래프의 교점의 x좌표가 방정식 f(x) = g(x) 의 실근이다.',
          box: ['방정식 f(x) = 0 의 실근은', '함수 y = f(x) 의 그래프와 x축의 교점의 x좌표와 같다.', '방정식 f(x) = g(x) 의 실근은', '두 함수 y = f(x) 와 y = g(x) 의 그래프의 교점의 x좌표와 같다.'],
          ex: ['방정식 ' + X2 + ' = 4 의 실근 −2, 2 는 곡선 y = ' + X2 + ' 과 직선 y = 4 의 교점 (−2, 4), (2, 4) 의 x좌표다.'],
          t: ['그래서 서로 다른 실근의 개수는 교점의 개수와 같다. 상수 k 가 들어 있는 방정식은 k 를 한쪽으로 옮겨 <em>f(x) = k</em> 꼴로 만들면 움직이는 것이 x축에 평행한 직선 하나가 되어 세기 쉽다.'] },
        { k: 'walk', h: '세 실근을 갖는 정수 k 의 개수', q: '방정식 ' + X3 + ' − 3x − k = 0 이 서로 다른 세 실근을 갖도록 하는 정수 k 의 개수는?',
          steps: [[X3 + ' − 3x = k', 'k 만 오른쪽으로 옮긴다.'],
            ['f(x) = ' + X3 + ' − 3x 라 하면 ' + NB('f′(x) = 3(x + 1)(x − 1)'), 'f′(x) 의 부호는 x = −1 의 좌우에서 양에서 음으로, x = 1 의 좌우에서 음에서 양으로 바뀐다.'],
            ['극댓값 f(−1) = 2, 극솟값 f(1) = −2', ''],
            ['−2' + LT + 'k' + LT + '2', '직선 y = k 가 극솟값과 극댓값 사이에 있을 때 세 점에서 만난다.', D4R6],
            ['정수 k 는 −1, 0, 1', '']], a: '3' },
        { k: 'rule', h: '삼차방정식의 근과 극값의 부호', f: D4R7, ctl: { k: 'tabs', o: ['곱이 음수', '곱이 0', '곱이 양수'], v: 0 },
          cap: function (v) { return ['극댓값은 양수, 극솟값은 음수다. x축과 서로 다른 세 점에서 만난다.', '극값 하나가 0 이다. x축과 한 점에서 접하고 다른 한 점에서 만난다.', '극댓값과 극솟값의 부호가 같다. x축과 한 점에서만 만난다.'][v]; },
          box: ['삼차함수 f(x) 가 극값을 가질 때, 삼차방정식 f(x) = 0 의 근은', NB('(극댓값) × (극솟값)' + LT + '0') + ' 이면<br>서로 다른 세 실근', NB('(극댓값) × (극솟값) = 0') + ' 이면<br>중근과 다른 한 실근', NB('(극댓값) × (극솟값)' + GT + '0') + ' 이면<br>한 실근과 두 허근'],
          ex: ['f(x) = ' + X3 + ' − 3x + 1 은 극댓값 3, 극솟값 −1 이다. ' + NB('3 × (−1) = −3' + LT + '0 이므로') + ' 방정식 f(x) = 0 은 서로 다른 세 실근을 가진다.'],
          t: ['두 극값의 부호가 다르면 극대인 점과 극소인 점이 x축의 위쪽과 아래쪽에 나뉘어 있으므로 그래프가 x축을 3번 지난다.', '극값을 갖지 않는 삼차함수는 계속 증가하거나 계속 감소한다. 이때는 x축과 한 점에서만 만난다.'] },
        { k: 'walk', h: '그래프에서 세 실근의 조건 읽기', q: UP('삼차함수 y = f(x) 의 그래프가 그림과 같고, 함수 f(x) 는 점 A 에서 극대, 점 B 에서 극소이다. 방정식 f(x) = k 가 서로 다른 세 실근을 갖도록 하는 정수 k 의 개수는?'), f: D4R8, cap: UP('점 A 의 y좌표는 4, 점 B 의 y좌표는 −2 다.'),
          steps: [['극댓값은 4, 극솟값은 −2', '극대인 점과 극소인 점의 y좌표를 읽는다.'],
            ['직선 y = k 가 그래프와 서로 다른 세 점에서 만나야 한다.', '방정식 f(x) = k 의 서로 다른 실근의 개수는 교점의 개수와 같다.'],
            ['−2' + LT + 'k' + LT + '4', 'k = −2 또는 k = 4 이면 직선이 그래프에 접하므로 교점이 2개다.', D4R8S],
            ['정수 k 는 −1, 0, 1, 2, 3', '']], a: '5' },
        { k: 'walk', h: '양의 실근과 음의 실근', q: '방정식 ' + X3 + ' − 3' + X2 + ' + k = 0 이 서로 다른 두 개의 양의 실근과 한 개의 음의 실근을 갖도록 하는 실수 k 의 값의 범위를 구하시오.',
          steps: [[X3 + ' − 3' + X2 + ' = −k', '상수항만 오른쪽으로 옮긴다.'],
            ['f(x) = ' + X3 + ' − 3' + X2 + ' 이라 하면 ' + NB('f′(x) = 3' + X2 + ' − 6x =') + ' ' + NB('3x(x − 2)'), ''],
            ['극댓값 f(0) = 0, 극솟값 f(2) = 8 − 12 = −4', 'x = 0 의 좌우에서 양에서 음으로, x = 2 의 좌우에서 음에서 양으로 바뀐다.'],
            ['직선 y = −k 가 곡선과 y축의 왼쪽에서 1번, 오른쪽에서 2번 만나야 한다.', '교점의 x좌표가 근이다. 근의 부호까지 보아야 한다.'],
            [NB('−4' + LT + '−k' + LT + '0 에서') + ' ' + NB('0' + LT + 'k' + LT + '4'), '직선 y = −k 가 극솟값과 극댓값 사이에 있을 때 음의 실근 1개와 양의 실근 2개가 나온다.', D4R9]], a: '0' + LT + 'k' + LT + '4' },
        { k: 'walk', h: '한 점을 지나는 직선과 만나는 점의 개수', q: '점 (0, 3) 을 지나고 기울기가 m 인 직선이 곡선 y = ' + X3 + ' + 1 과 서로 다른 세 점에서 만나도록 하는 정수 m 의 최솟값은?',
          steps: [['만나는 점의 개수는 직선이 곡선에 접할 때를 경계로 바뀐다', '점 (0, 3) 에 핀을 꽂고 직선을 돌린다고 생각한다. 만나는 점이 새로 생기거나 없어지는 순간에 직선은 곡선에 접한다.'],
            [NB('접점을 (t, ' + T3 + ' + 1) 이라 하면') + ' ' + NB('접선은 y = 3' + T2 + '(x − t) + ' + T3 + ' + 1'), 'y′ = 3' + X2 + ' 이므로 접점에서의 접선의 기울기는 3' + T2 + ' 이다.'],
            [NB('3 = −3' + T3 + ' + ' + T3 + ' + 1 에서') + ' ' + NB(T3 + ' = −1, t = −1'), '접선이 점 (0, 3) 을 지나므로 x = 0, y = 3 을 넣는다.'],
            ['접선의 기울기는 3 × (−1)<sup>2</sup> = 3', '접선은 y = 3x + 3 하나뿐이다. 개수가 바뀌는 때는 m = 3 뿐이다.'],
            [NB('m = 3 일 때') + ' ' + NB(X3 + ' + 1 = 3x + 3 에서') + ' ' + NB('(x + 1)<sup>2</sup>(x − 2) = 0'), '접점 x = −1 과 다시 만나는 점 x = 2, 모두 2개다.'],
            [NB('m = 0 일 때 ' + X3 + ' = 2 에서 1개') + '<br>' + NB('m = 5 일 때') + ' ' + NB('(x + 2)(' + X2 + ' − 2x − 1) = 0') + ' 에서 3개', 'm = 3 의 양쪽에서 값을 하나씩 넣어 센다. ' + NB(X2 + ' − 2x − 1 = 0') + ' 은 서로 다른 두 실근을 갖고 −2 는 그 근이 아니다. m &lt; 3 이면 1개, m &gt; 3 이면 3개다.', D4SPN],
            ['m &gt; 3 이므로 정수 m 의 최솟값은 4', '']], a: '4' },
        { k: 'trap', h: '중근을 2개로 세는 실수', q: '방정식 ' + X3 + ' − 3x + 2 = 0 의 서로 다른 실근의 개수는?', f: D4R10, cap: '그래프가 x = 1 에서 x축에 접하고, x = −2 에서 x축을 지난다.',
          bad: '삼차방정식이고 허근이 없으므로 서로 다른 실근은 3개다.', good: NB(sq('(x − 1)') + '(x + 2) = 0') + ' 이므로 x = 1 (중근) 또는 x = −2 다. 서로 다른 실근은 2개다.',
          t: ['그래프가 x축에 <em>접하는 점</em>은 교점 1개로 센다. "서로 다른 실근의 개수"는 교점의 개수이므로 중근은 1개로 센다.'] }
      ] },
    // ───────── 11. 부등식에의 활용 ─────────
    { id: 'ineq', n: '부등식에의 활용', s: '언제나 성립하는지 최솟값으로 본다', ty: ['ineq', 'ineq4'], chk: ['C4.ineq'],
      gist: { f: D4Q1(1), box: ['어떤 구간에서 연속인 함수 f(x) 가 그 구간에서 최솟값을 가질 때', '그 구간의 모든 x 에 대하여 f(x) ≥ 0 이려면', '(f(x) 의 최솟값) ≥ 0'],
        t: ['가장 낮은 점이 x축보다 아래로 내려가지 않으면 다른 점도 모두 내려가지 않는다. <em>최솟값 하나</em>만 확인하면 된다.', '그림은 y = ' + X4 + ' − 4x + 3 의 그래프다. x = 1 에서 최솟값 0 을 가지므로 모든 실수 x 에 대하여 ' + X4 + ' − 4x + 3 ≥ 0 이다.', '두 함수를 견주는 부등식 f(x) ≥ g(x) 는 f(x) − g(x) 의 최솟값이 0 이상인지 본다.'] },
      cards: [
        { k: 'see', h: '가장 낮은 점만 보면 된다', f: D4Q1, ctl: { k: 'tabs', o: ['k = 2', 'k = 3', 'k = 4'], v: 0 },
          t0: ['모든 실수 x 에 대하여 부등식 ' + X4 + ' − 4x + k ≥ 0 이 성립하는지 그래프로 본다.'],
          cap: function (v) { return ['최솟값이 −1 이다. 붉게 칠한 범위의 x 에서는 함숫값이 음수이므로 부등식이 성립하지 않는다.', '최솟값이 0 이다. 그래프가 x축에 닿지만 아래로 내려가지 않으므로 성립한다.', '최솟값이 1 이다. 그래프가 모두 x축보다 위에 있으므로 성립한다.'][v]; },
          t: ['x 의 값은 끝없이 많으므로 하나씩 넣어 확인할 수는 없다. 그러나 <em>가장 작은 함숫값이 0 이상</em>이면 다른 함숫값도 모두 0 이상이다.'] },
        { k: 'rule', h: '부등식 f(x) ≥ g(x) 의 증명', f: D4Q2, cap: '화살표의 길이가 h(x) = f(x) − g(x) 의 값이다. 가장 짧은 곳에서 0 이상이면 언제나 0 이상이다.',
          box: ['어떤 구간에서 부등식 f(x) ≥ g(x) 가 성립함을 보이려면', 'h(x) = f(x) − g(x) 로 놓고, 그 구간에서', '(h(x) 의 최솟값) ≥ 0', '임을 보이면 된다. (단, h(x) 는 그 구간에서 최솟값을 가진다.)'],
          ex: ['모든 실수 x 에 대하여 ' + NB(X2 + ' + 1 ≥ 2x 이다.'), NB('h(x) = ' + X2 + ' − 2x + 1 =') + ' ' + NB(sq('(x − 1)') + ' 의 최솟값이 0 이다.')],
          t: ['그래프로 보면 y = f(x) 의 그래프가 y = g(x) 의 그래프보다 아래로 내려가지 않는다는 뜻이다. 두 함수의 값을 따로 견주지 않고 <em>차를 한 함수로 묶어</em> 최솟값을 구한다.'] },
        { k: 'walk', h: '부등식 증명하기', q: 'x ≥ 0 일 때, 부등식 ' + X3 + ' + 2 ≥ 3x 가 성립함을 증명하시오.', f: D4Q3A, cap: 'x ≥ 0 에서 곡선 y = ' + X3 + ' + 2 와 직선 y = 3x 를 함께 그렸다. 곡선이 직선보다 아래로 내려가지 않는 것처럼 보인다.',
          steps: [[NB('h(x) = (' + X3 + ' + 2) − 3x =') + ' ' + NB(X3 + ' − 3x + 2'), '왼쪽에서 오른쪽을 뺀 함수다. h(x) ≥ 0 임을 보이면 된다.'],
            [NB('h′(x) = 3' + X2 + ' − 3 =') + ' ' + NB('3(x + 1)(x − 1)'), 'x' + GT + '0 에서 h′(x) = 0 인 x 는 1 이다.'],
            ['x ≥ 0 에서 h(x) 는 x = 1 일 때 최솟값 0', NB('h(1) = 1 − 3 + 2 = 0 이다.') + ' x = 1 의 왼쪽에서 감소하고 오른쪽에서 증가한다.', D4Q3T],
            ['x ≥ 0 일 때 h(x) ≥ 0', '최솟값이 0 이므로 h(x) 는 언제나 0 이상이다.', D4Q3],
            [NB(X3 + ' + 2 ≥ 3x'), '등호는 x = 1 일 때 성립한다.']], a: 'x ≥ 0 일 때 ' + NB(X3 + ' + 2 ≥ 3x 이다.') },
        { k: 'walk', h: '모든 실수에서 성립할 조건', q: '모든 실수 x 에 대하여 부등식 ' + X4 + ' − 4x + k ≥ 0 이 성립하도록 하는 실수 k 의 최솟값은?',
          steps: [['f(x) = ' + X4 + ' − 4x + k 라 하면 ' + NB('f′(x) = 4' + X3 + ' − 4 =') + ' ' + NB('4(x − 1)(' + X2 + ' + x + 1)'), NB(X2 + ' + x + 1 =') + ' ' + NB(sq('(x + ' + fr('1', '2') + ')') + ' + ' + fr('3', '4') + GT + '0') + ' 이므로 f′(x) 의 부호는 x − 1 의 부호와 같다.'],
            ['x = 1 에서 극소이면서 최소', 'x' + LT + '1 에서 감소하고 x' + GT + '1 에서 증가하므로 가장 낮은 점은 하나다.'],
            ['최솟값은 f(1) = 1 − 4 + k = k − 3', ''],
            [NB('k − 3 ≥ 0 에서') + ' ' + NB('k ≥ 3'), 'k 의 최솟값은 3 이다. 그림은 k = 3 일 때의 그래프다.', D4Q1(1)]], a: '3' },
        { k: 'walk', h: 'x ≥ 0 에서 성립할 조건', q: 'x ≥ 0 인 모든 실수 x 에 대하여 부등식 ' + X3 + ' − 3' + X2 + ' + k ≥ 0 이 성립하도록 하는 실수 k 의 최솟값은?',
          steps: [['f(x) = ' + X3 + ' − 3' + X2 + ' + k 라 하면 ' + NB('f′(x) = 3' + X2 + ' − 6x =') + ' ' + NB('3x(x − 2)'), ''],
            ['x ≥ 0 에서 x = 2 일 때 최소', '0' + LT + 'x' + LT + '2 에서 감소하고 x' + GT + '2 에서 증가한다.', D4Q5T],
            ['최솟값은 f(2) = 8 − 12 + k = k − 4', ''],
            [NB('k − 4 ≥ 0 에서') + ' ' + NB('k ≥ 4'), 'k 의 최솟값은 4 다. 그림은 k = 4 일 때의 그래프다.', D4Q5]], a: '4',
          ask: ['x ≥ 0 이라는 조건이 없으면 답이 어떻게 달라질까?', 'x 의 값이 음수이면서 그 절댓값이 한없이 커지면 ' + X3 + ' − 3' + X2 + ' + k 의 값도 음수이면서 그 절댓값이 한없이 커진다. 모든 실수 x 에 대하여 성립하도록 하는 k 는 없다.'] },
        { k: 'walk', h: '닫힌구간에서 성립할 조건', q: '0 ≤ x ≤ 3 인 모든 실수 x 에 대하여 부등식 ' + X3 + ' − 6' + X2 + ' + 9x + k ≤ 10 이 성립하도록 하는 실수 k 의 최댓값은?',
          steps: [['f(x) = ' + X3 + ' − 6' + X2 + ' + 9x + k 라 하면 ' + NB('f′(x) = 3(x − 1)(x − 3)'), 'f(x) ≤ 10 이려면 <em>최댓값</em>이 10 이하이면 된다.'],
            [NB('f(0) = k, f(1) = k + 4,') + ' ' + NB('f(3) = k'), '극댓값과 두 끝의 함숫값을 견준다.', D4Q6T],
            ['닫힌구간 [0, 3] 에서의 최댓값은 k + 4', ''],
            [NB('k + 4 ≤ 10 에서') + ' ' + NB('k ≤ 6'), 'k 의 최댓값은 6 이다. 그림은 k = 6 일 때의 그래프다. 직선 y = 10 에 닿는다.', D4Q6]], a: '6' },
        { k: 'trap', h: '등호가 있는지 확인하지 않는 실수', q: 'x ≥ 0 인 모든 실수 x 에 대하여 부등식 ' + NB(X3 + ' + k' + GT + '3x 가') + ' 성립하도록 하는 실수 k 의 값의 범위는?', f: D4Q7, ctl: { k: 'tabs', o: ['k = 2', 'k = 3'], v: 0 },
          cap: function (v) { return ['k = 2 이면 x = 1 에서 곡선과 직선이 만난다. 그때 양쪽의 값이 3 으로 같으므로 "크다"가 성립하지 않는다.', 'k = 3 이면 x ≥ 0 에서 곡선이 언제나 직선보다 위에 있다.'][v]; },
          bad: 'h(x) = ' + X3 + ' − 3x + k 의 최솟값이 k − 2 이므로 k − 2 ≥ 0, 곧 k ≥ 2 다.', good: '등호가 없는 부등식이므로 최솟값이 0 보다 커야 한다. ' + NB('k − 2' + GT + '0 에서') + ' ' + NB('k' + GT + '2 다.'),
          t: ['h(x)' + GT + '0 이 언제나 성립하려면 <em>최솟값이 0 보다 커야</em> 한다. h(x) ≥ 0 이면 최솟값이 0 이어도 된다. 문제의 부등호에 등호가 있는지 먼저 본다.'] }
      ] },
    // ───────── 12. 속도와 가속도 ─────────
    { id: 'vel', n: '속도와 가속도', s: '위치를 미분하면 속도, 속도를 미분하면 가속도', ty: ['vt', 'acc0', 'vel', 'brake', 'pq'], chk: ['C4.vt', 'C4.vel'],
      gist: { f: D4V2, box: [UP('수직선 위를 움직이는 점 P 의 시각 t 에서의 위치 x 가 ' + NB('x = f(t) 이고') + ' f(t), v 가 미분가능할 때'), '속도 v = ' + fr('dx', 'dt') + ' = f′(t)', '가속도 a = ' + fr('dv', 'dt') + ' = v′(t)'],
        t: [UP('시각 t 에서의 속도는 위치의 순간변화율이고, 가속도는 속도의 순간변화율이다. 속도의 절댓값 |v| 를 <em>속력</em>이라 한다.'), '예를 들어 x = ' + T3 + ' − 6' + T2 + ' + 9t 이면 ' + NB('v = 3' + T2 + ' − 12t + 9,') + ' ' + NB('a = 6t − 12 다.')] },
      gk: {
        vt: { f: D4V4, box: ['위치 x = f(t) 를 t 에 대하여 미분한', 'v = f′(t)', '에 시각을 넣으면 그 시각에서의 속도다.'],
          t: ['예를 들어 x = ' + T3 + ' − 4t 이면 v = 3' + T2 + ' − 4 이므로 시각 t = 2 에서의 속도는 12 − 4 = 8 이다. 위치의 그래프에서는 t = 2 인 점에서의 접선의 기울기다.'] },
        acc0: { f: D4V5, box: ['위치를 2번 미분한', 'a = v′(t)', '가 0 이 되는 시각을 구한다.'],
          t: ['예를 들어 x = ' + T3 + ' − 6' + T2 + ' + 2t 이면 ' + NB('v = 3' + T2 + ' − 12t + 2,') + ' ' + NB('a = 6t − 12') + ' 이므로 a = 0 인 시각은 t = 2 다. 속도의 그래프에서는 접선의 기울기가 0 인 곳이다.'] },
        vel: { f: D4V6, box: ['가속도가 0 인 순간의 속도는', NO('①') + NB('a = 0 인') + ' 시각 t 를 구하고', NO('②') + '그 t 의 값을 v 에 넣는다.'],
          t: ['예를 들어 x = ' + T3 + ' − 3' + T2 + ' + 5t 이면 ' + NB('v = 3' + T2 + ' − 6t + 5,') + ' ' + NB('a = 6t − 6') + ' 이다. a = 0 인 시각은 t = 1 이고, 그때의 속도는 3 − 6 + 5 = 2 다.'] }
      },
      cards: [
        { k: 'hook', h: '1초마다 찍은 공', f: D4BALL, ctl: { k: 'step', min: 0, max: 3, v: 0, dn: '◀ 앞으로', up: '다음 ▶', lab: function (v) { return v + '초'; } },
          t0: ['비탈을 굴러 내려가는 공을 1초마다 찍어 한 장에 겹쳤다. t초 동안 굴러간 거리가 ' + NB('x = ' + T2 + TX('&nbsp;(m)') + ' 이다.')],
          cap: function (v) { return ['공이 출발점에 있다.', '첫 1초 동안 ' + un('1', 'm', ' 를') + ' 갔다.', '다음 1초 동안에는 ' + un('3', 'm', ' 를') + ' 갔다.', '그다음 1초 동안에는 ' + un('5', 'm', ' 를') + ' 갔다. 같은 시간에 가는 거리가 점점 길어진다.'][v]; },
          t: ['사진 사이의 간격에서 알 수 있는 것은 1초 동안의 평균 속력이다. <em>바로 그 순간의 빠르기</em>는 시간의 간격을 0 에 가깝게 줄여 구한다. 이것이 x 를 t 에 대하여 미분한 값이다.', 'x = ' + T2 + ' 이면 ' + fr('dx', 'dt') + ' = 2t 이므로 2초일 때의 빠르기는 2 × 2 = 4, 곧 1초에 ' + un('4', 'm', ' 를') + ' 가는 빠르기다.'] },
        { k: 'word', h: '수직선 위를 움직이는 점의 위치', f: ['c4line'], cap: UP('점 P 의 위치는 원점 O 에서 잰 좌표 x 다. 붉은 화살표는 속도의 방향이다.'),
          box: [UP('점 P 가 수직선 위를 움직일 때, 시각 t 에서의 점 P 의 좌표를 x 라 하면'), 'x 는 t 의 함수이므로 x = f(t) 로 나타낸다.', UP('x 를 시각 t 에서의 점 P 의 <em>위치</em>라 한다.')],
          ex: ['x = ' + T2 + ' − 3t 이면 시각 t = 1 에서의 위치는 1 − 3 = −2 다. 원점에서 음의 방향으로 2 만큼 떨어진 곳이다.'],
          t: ['위치에는 부호가 있다. 양수이면 원점의 오른쪽, 음수이면 원점의 왼쪽이다. <em>x = 0 이면 원점</em>에 있다.'] },
        { k: 'rule', h: '속도와 가속도', f: D4V2, ctl: { k: 'tabs', o: ['위치', '속도', '가속도'], v: 0 },
          cap: function (v) { return ['위치의 그래프다. t = 1 과 t = 3 에서 접선의 기울기가 0 이다.', '속도의 그래프다. 위치의 그래프에서 접선의 기울기를 나타낸다. t = 1 과 t = 3 에서 0 이다.', '가속도의 그래프다. 속도의 그래프에서 접선의 기울기를 나타낸다. t = 2 에서 0 이다.'][v]; },
          box: [UP('수직선 위를 움직이는 점 P 의 시각 t 에서의 위치 x 가 x = f(t) 이고 f(t) 가 미분가능할 때'), '속도 v = ' + fr('dx', 'dt') + ' = f′(t)', 'v 가 t 에 대하여 미분가능할 때', '가속도 a = ' + fr('dv', 'dt') + ' = v′(t)', '속력은 속도의 절댓값 |v|'],
          ex: [NB('x = ' + T3 + ' − 6' + T2 + ' + 9t 이면') + ' ' + NB('v = 3' + T2 + ' − 12t + 9,') + ' ' + NB('a = 6t − 12 다.'), 't = 4 일 때 ' + NB('v = 48 − 48 + 9 = 9,') + ' ' + NB('a = 24 − 12 = 12')],
          t: [fr('dx', 'dt') + ' 는 x 를 t 에 대하여 미분한다는 뜻이다. 문자가 x 가 아니라 t 일 뿐 미분하는 방법은 같다.', '위치에서 속도로, 속도에서 가속도로 갈 때 <em>한 번씩 미분한다</em>.'] },
        { k: 'see', h: '위치의 그래프에서 속도 읽기', f: D4V3, ctl: { k: 'tabs', o: ['t = 1', 't = 2', 't = 3'], v: 0 },
          t0: [UP('수직선 위를 움직이는 점 P 의 위치가 x = 4t − ' + T2 + ' (0 ≤ t ≤ 4) 이다. 가로축은 시각 t, 세로축은 위치 x 다.')],
          cap: function (v) { return UP(['접선의 기울기가 2 이므로 속도는 2 다. 점 P 는 양의 방향으로 움직인다.', '접선의 기울기가 0 이므로 속도는 0 이다. 점 P 가 순간적으로 멈춘다.', '접선의 기울기가 −2 이므로 속도는 −2 다. 점 P 는 음의 방향으로 움직인다.'][v]); },
          t: ['v = 4 − 2t 에 t 의 값을 넣은 것이 접선의 기울기다.', UP('이 포물선은 점 P 가 <em>지나간 길이 아니다</em>. 점 P 는 수직선 위에서 0 부터 4 까지 갔다가 0 으로 되돌아온다. 그래프는 시각마다의 위치를 옆으로 펼쳐 놓은 것이다.')] },
        { k: 'walk', h: '속도와 가속도 구하기', q: UP('수직선 위를 움직이는 점 P 의 시각 t (t ≥ 0) 에서의 위치가 x = ' + T3 + ' − 4t 일 때, 시각 t = 2 에서의 점 P 의 속도와 가속도를 구하시오.'),
          steps: [['v = ' + fr('dx', 'dt') + ' = 3' + T2 + ' − 4', '위치를 t 에 대하여 미분한다.'],
            ['a = ' + fr('dv', 'dt') + ' = 6t', '속도를 t 에 대하여 미분한다.'],
            [NB('t = 2 일 때') + ' ' + NB('v = 12 − 4 = 8,') + ' ' + NB('a = 12'), '그림에서 t = 2 인 점에서의 접선의 기울기가 속도 8 이다.', D4V4]], a: '속도 8, 가속도 12',
          ask: [UP('이때 점 P 의 위치는 어디일까?'), UP('t = 2 를 위치의 식에 넣으면 x = 8 − 8 = 0 이다. 원점을 지나는 순간이고, 그때의 속도가 8 이다. 위치가 0 이라고 해서 속도가 0 인 것은 아니다.')] },
        { k: 'walk', h: '가속도가 0 이 되는 시각', q: UP('수직선 위를 움직이는 점 P 의 시각 t (t ≥ 0) 에서의 위치가 x = ' + T3 + ' − 6' + T2 + ' + 2t 일 때, 점 P 의 가속도가 0 이 되는 시각은?'),
          steps: [['v = 3' + T2 + ' − 12t + 2', '위치를 미분한다.'],
            ['a = 6t − 12', '속도를 미분한다.'],
            [NB('6t − 12 = 0 에서') + ' ' + NB('t = 2'), '속도의 그래프에서 접선의 기울기가 0 인 곳이다.', D4V5]], a: '2' },
        { k: 'walk', h: '가속도가 0 인 순간의 속도', q: UP('수직선 위를 움직이는 점 P 의 시각 t (t ≥ 0) 에서의 위치가 x = ' + T3 + ' − 3' + T2 + ' + 5t 이다. 가속도가 0 인 순간의 속도는?'),
          steps: [[NB('v = 3' + T2 + ' − 6t + 5,') + ' ' + NB('a = 6t − 6'), '위치를 한 번, 다시 한 번 미분한다.'],
            [NB('6t − 6 = 0 에서') + ' ' + NB('t = 1'), '가속도가 0 인 시각이다.'],
            ['v = 3 − 6 + 5 = 2', '묻는 것은 시각이 아니라 <em>속도</em>다. t = 1 을 속도의 식에 넣는다.', D4V6]], a: '2' },
        { k: 'walk', h: '위로 던진 물체', q: '지면에서 처음 속도 ' + un('20', 'm/s', ' 로') + ' 지면에 수직으로 쏘아 올린 물체의 t초 후의 높이를 ' + un('h', 'm', ' 라') + ' 하면 h = 20t − 5' + T2 + ' 이라고 한다. 물체가 도달하는 최고 높이와, 지면에 떨어지는 순간의 속도를 구하시오.',
          steps: [['v = ' + fr('dh', 'dt') + ' = 20 − 10t', '높이를 t 에 대하여 미분하면 속도다.'],
            [NB('20 − 10t = 0 에서') + ' ' + NB('t = 2'), '최고 높이에 도달하는 순간의 속도는 0 이다.'],
            ['h = 40 − 20 = 20', 't = 2 를 높이의 식에 넣는다. 최고 높이는 ' + un('20', 'm', ' 다') + '.'],
            [NB('20t − 5' + T2 + ' = 0 에서') + ' ' + NB('5t(4 − t) = 0, t = 4'), '지면에 떨어질 때 높이는 0 이다. t = 0 은 쏘아 올린 순간이므로 뺀다.'],
            ['v = 20 − 40 = −20', '속도의 부호가 음수인 것은 아래로 움직인다는 뜻이다.', D4V7]], a: '최고 높이 ' + un('20', 'm') + ', 속도 ' + un('−20', 'm/s') },
        { k: 'trap', h: '속도와 속력을 섞어 쓰는 실수', q: '수직선 위를 움직이는 두 점의 속도가 각각 10, −20 이다. 어느 점이 더 빠르게 움직일까?', f: ['c4arr'], cap: '화살표의 방향은 움직이는 방향, 길이는 속력이다.',
          bad: '10' + GT + '−20 이므로 속도가 10 인 점이 더 빠르다.', good: '빠르기는 <em>속력 |v|</em> 로 견준다. |10| = 10, |−20| = 20 이므로 속도가 −20 인 점이 더 빠르다.',
          t: ['속도의 부호는 방향을 나타낸다. 양수이면 양의 방향, 음수이면 음의 방향으로 움직인다. 얼마나 빠른지는 <em>절댓값</em>이 알려 준다.'] }
      ] },
    // ───────── 13. 운동 방향이 바뀌는 때 ─────────
    { id: 'turn', n: '운동 방향이 바뀌는 때', s: '속도의 부호가 바뀌는 시각', ty: ['rev', 'turn', 'dirk'], chk: ['C4.rev', 'C4.turn'],
      gist: { f: D4U1, box: [UP('수직선 위를 움직이는 점 P 의 시각 t 에서의 속도가 v 일 때'), 'v = 0 이고 그 시각의 좌우에서 v 의 부호가 바뀌면', '그 시각에 운동 방향이 바뀐다.'],
        t: [UP('v' + GT + '0 이면 점 P 는 양의 방향으로, v' + LT + '0 이면 음의 방향으로 움직인다. 속도의 그래프가 <em>t축을 지나는 시각</em>이 방향을 바꾸는 시각이다.')] },
      gk: {
        rev: { f: D4U2, box: ['운동 방향을 바꾸는 시각은', 'v = 0 인 시각 t 가운데', '그 좌우에서 v 의 부호가 바뀌는 것이다.'],
          t: ['예를 들어 x = ' + T2 + ' − 10t 이면 v = 2t − 10 이고, v = 0 인 시각은 t = 5 다. 그 전에는 음의 방향으로, 그 뒤에는 양의 방향으로 움직인다.'] },
        turn: { f: D4U3, box: ['운동 방향을 바꾸는 순간의 가속도는', NO('①') + NB('v = 0 이고') + ' 부호가 바뀌는 시각 t 를 구하고', NO('②') + '그 t 의 값을 a 에 넣는다.'],
          t: ['예를 들어 x = ' + T3 + ' − 3' + T2 + ' (t ≥ 0) 이면 v = 3t(t − 2) 다. 출발한 뒤 v 의 부호가 바뀌는 시각은 t = 2 이고, a = 6t − 6 이므로 그때의 가속도는 6 이다.'] }
      },
      cards: [
        { k: 'see', h: '앞으로 갔다가 돌아온다', f: D4MVE, ctl: { k: 'step', min: 0, max: 4, v: 0, dn: '◀ 앞으로', up: '다음 ▶', lab: function (v) { return 't = ' + v; } },
          t0: [UP('수직선 위를 움직이는 점 P 의 위치가 x = ' + T3 + ' − 6' + T2 + ' + 9t 다. 시각을 1 씩 늘리며 점 P 가 어디에 있는지 본다.')],
          cap: function (v) { return UP(['t = 0 일 때 x = 0 이다. 점 P 가 원점에서 출발한다.', 't = 1 일 때 x = 4 다. 양의 방향으로 왔고, 이 순간 방향을 바꾼다.', 't = 2 일 때 x = 2 다. 음의 방향으로 되돌아가는 중이다.', 't = 3 일 때 x = 0 이다. 원점까지 돌아왔고, 이 순간 다시 방향을 바꾼다.', 't = 4 일 때 x = 4 다. 다시 양의 방향으로 갔다.'][v]); },
          t: ['속도는 ' + NB('v = 3' + T2 + ' − 12t + 9 =') + ' ' + NB('3(t − 1)(t − 3) 이다.') + ' 방향을 바꾸는 두 시각 t = 1, t = 3 에서 모두 v = 0 이다. 앞으로 가던 사람이 돌아서려면 <em>한순간 멈추어야</em> 하는 것과 같다.'] },
        { k: 'rule', h: '운동 방향이 바뀌는 시각', f: D4U1, cap: UP('점 P 의 속도의 그래프다. t축을 지나는 t = 1, t = 3 에서 방향이 바뀐다.'),
          box: [UP('수직선 위를 움직이는 점 P 의 시각 t 에서의 속도가 v 일 때'), UP('v' + GT + '0 이면 점 P 는 양의 방향으로 움직인다.'), UP('v' + LT + '0 이면 점 P 는 음의 방향으로 움직인다.'), 'v = 0 이고 그 시각의 좌우에서 v 의 부호가 바뀌면 그 시각에 운동 방향이 바뀐다.'],
          ex: ['v = 2t − 4 이면 t = 2 의 좌우에서 부호가 음에서 양으로 바뀐다. t = 2 에서 운동 방향이 바뀐다.'],
          t: ['v = 0 인 것만으로는 부족하다. 극값을 찾을 때처럼 <em>좌우의 부호</em>까지 확인한다. 속도의 부호가 바뀌는 시각은 위치 x = f(t) 가 극대나 극소가 되는 시각이다.'] },
        { k: 'walk', h: '운동 방향을 바꾸는 시각', q: UP('수직선 위를 움직이는 점 P 의 시각 t (t ≥ 0) 에서의 위치가 x = ' + T2 + ' − 10t 일 때, 점 P 가 운동 방향을 바꾸는 시각은?'),
          steps: [['v = 2t − 10', '위치를 t 에 대하여 미분한다.'],
            [NB('2t − 10 = 0 에서') + ' ' + NB('t = 5'), ''],
            [NB('t' + LT + '5 이면 v' + LT + '0,') + ' ' + NB('t' + GT + '5 이면 v' + GT + '0'), '부호가 음에서 양으로 바뀌므로 t = 5 에서 운동 방향이 바뀐다.', D4U2]], a: '5' },
        { k: 'walk', h: '방향을 바꾸는 순간의 가속도', q: UP('수직선 위를 움직이는 점 P 의 시각 t (t ≥ 0) 에서의 위치가 x = ' + T3 + ' − 3' + T2 + ' 이다. 점 P 가 출발한 후 운동 방향을 바꾸는 순간의 가속도는?'),
          steps: [[NB('v = 3' + T2 + ' − 6t =') + ' ' + NB('3t(t − 2)'), ''],
            [NB('v = 0 에서') + ' ' + NB('t = 0 또는 t = 2'), 't = 0 은 출발하는 순간이므로 뺀다.'],
            [NB('0' + LT + 't' + LT + '2 이면 v' + LT + '0,') + ' ' + NB('t' + GT + '2 이면 v' + GT + '0'), 't = 2 에서 운동 방향이 바뀐다.', D4U3],
            [NB('a = 6t − 6 이므로') + ' ' + NB('12 − 6 = 6'), 't = 2 일 때의 가속도다. 속도의 그래프에서 t = 2 인 점에서의 접선의 기울기다.']], a: '6' },
        { k: 'walk', h: '두 점이 만날 때의 속도', q: UP('수직선 위를 움직이는 두 점 P, Q 의 시각 t (t ≥ 0) 에서의 위치가 각각 ' + T2 + ' − 2t, 4t − ' + T2 + ' 이다. 두 점 P, Q 가 출발한 후 다시 만나는 순간, 두 점 P, Q 의 속도를 구하시오.'),
          steps: [[NB(T2 + ' − 2t = 4t − ' + T2), '만나는 순간에는 위치가 같다.'],
            [NB('2t(t − 3) = 0 에서') + ' ' + NB('t = 3'), 't = 0 은 출발하는 순간이므로 뺀다.', D4U4],
            [UP('점 P 의 속도는 ' + NB('2t − 2 = 4')), 't = 3 을 넣는다.'],
            [UP('점 Q 의 속도는 ' + NB('4 − 2t = −2')), UP('두 점은 위치 3 에서 만나고, 점 P 는 양의 방향으로, 점 Q 는 음의 방향으로 움직이는 중이다.')]], a: UP('점 P 의 속도 4, 점 Q 의 속도 −2') },
        { k: 'see', h: '빨라지는 때와 느려지는 때', f: D4U5, ctl: { k: 'tabs', o: ['0~1', '1~2', '2~3', '3~'], v: 0 },
          t0: ['속도가 v = 3' + T2 + ' − 12t + 9 이고 가속도가 a = 6t − 12 인 점의 속도의 그래프다. 세로선의 길이가 <em>속력</em>이다.'],
          cap: function (v) { return ['0' + LT + 't' + LT + '1 일 때 v' + GT + '0, a' + LT + '0 이다. 속력이 줄어든다.', '1' + LT + 't' + LT + '2 일 때 v' + LT + '0, a' + LT + '0 이다. 속력이 늘어난다.', '2' + LT + 't' + LT + '3 일 때 v' + LT + '0, a' + GT + '0 이다. 속력이 줄어든다.', 't' + GT + '3 일 때 v' + GT + '0, a' + GT + '0 이다. 속력이 늘어난다.'][v]; },
          t: ['속도와 가속도의 <em>부호가 같으면</em> 점점 빨라지고, <em>부호가 다르면</em> 점점 느려진다. 가속도가 음수라고 해서 언제나 느려지는 것은 아니다.', '음의 방향으로 달리는 점에 음의 방향의 가속도가 있으면 같은 방향으로 미는 셈이므로 빨라진다.'] },
        { k: 'walk', h: '위치의 그래프에서 방향이 바뀌는 시각 찾기', q: UP('수직선 위를 움직이는 점 P 의 시각 t (t ≥ 0) 에서의 위치 x = f(t) 의 그래프가 그림과 같다. 점 P 가 운동 방향을 바꾸는 모든 시각의 합은?'), f: D4U6, cap: '위치의 그래프다. t = 1 에서 극대, t = 3 에서 극소다.',
          steps: [['x 가 증가하면 양의 방향, 감소하면 음의 방향으로 움직인다.', '접선의 기울기가 속도이므로 x = f(t) 가 증가하는 동안 v' + GT + '0 이다.'],
            ['t = 1 에서 양의 방향에서 음의 방향으로 바뀐다.', '증가하다가 감소한다.'],
            ['t = 3 에서 음의 방향에서 양의 방향으로 바뀐다.', '감소하다가 증가한다.', D4U6S],
            ['1 + 3 = 4', '']], a: '4' },
        { k: 'trap', h: '속도가 0 이면 언제나 방향이 바뀐다고 보는 실수', q: UP('수직선 위를 움직이는 점 P 의 시각 t (t ≥ 0) 에서의 위치가 x = ' + T3 + ' − 3' + T2 + ' + 3t 일 때, 점 P 는 운동 방향을 몇 번 바꿀까?'), f: D4U7, cap: '속도의 그래프가 t = 1 에서 t축에 닿기만 한다.',
          bad: 't = 1 에서 v = 0 이므로 방향을 1번 바꾼다.', good: NB('v = 3' + sq('(t − 1)')) + ' 은 t = 1 의 좌우에서 모두 양수다. 부호가 바뀌지 않으므로 방향을 한 번도 바꾸지 않는다.',
          t: [NB('v = 3' + T2 + ' − 6t + 3 =') + ' ' + NB('3' + sq('(t − 1)') + ' 이다.') + UP(' t = 1 에서 한순간 멈추었다가 <em>가던 방향으로 계속</em> 간다. 답은 0번이다.')] }
      ] }
  ]);
  })();

  // ══════════ 미적분Ⅰ · 부정적분과 정적분 ══════════
  (function () {
  // ════════ 부정적분과 정적분 (C5) · 그림 ════════
  var P0 = function (x, y) { return [x, y, 1, '']; }, O0 = function (x, y) { return [x, y, 0, '']; };
  var sgn = function (n) { return n < 0 ? '−' + (-n) : String(n); };
  var ST = function () { return ['stack', Array.prototype.slice.call(arguments)]; };
  /* 넓이: 곡선 f 와 곡선 g(없으면 x축) 사이를 a 에서 b 까지 칠한다. 양수인 곳은 파랑, 음수인 곳은 K.fRED 를 넘긴다 */
  var AR = function (PX, PY, f, a, b, c, g) {
    var n = 48, i, x, d = '';
    for (i = 0; i <= n; i++) { x = a + (b - a) * i / n; d += (i ? 'L' : 'M') + r1(PX(x)) + ' ' + r1(PY(f(x))); }
    for (i = n; i >= 0; i--) { x = a + (b - a) * i / n; d += 'L' + r1(PX(x)) + ' ' + r1(PY(g ? g(x) : 0)); }
    return pa(d + 'Z', c || K.fBLU);
  };
  /* 구간의 끝에 세우는 세로선 */
  var ED = function (PX, PY, f, xs, c) { return xs.map(function (x) { return Math.abs(f(x)) > 1e-9 ? ln(PX(x), PY(0), PX(x), PY(f(x)), c || BLU, 1.7) : ''; }).join(''); };
  /* 넓이 속에 쓰는 값('9/2' 는 세로 분수) */
  var Nv = function (PX, PY, x, y, s, c) { return val(PX(x), PY(y) + 5, s, { z: 15, c: c || BLU, b: 1 }); };
  /* 대문자 함수 이름이 든 이름표(기울임): (x, y) 는 눈금 좌표 */
  var Fi = function (PX, PY, x, y, s, c, a, dx, dy) { return mt(PX(x) + (dx || 0), PY(y) + (dy || 0), s, { z: 13.5, c: c || BLU, a: a || 's', b: 1, it: 1 }); };
  /* 짧은 접선 조각: 점 (a, b) 를 지나고 기울기가 m, 화면에서 반길이 r */
  var TS = function (PX, PY, a, b, m, r, c, w) { var ux = PX(1) - PX(0), uy = PY(0) - PY(1), dx = ux, dy = -m * uy, d = Math.sqrt(dx * dx + dy * dy); return ln(PX(a) - dx / d * r, PY(b) - dy / d * r, PX(a) + dx / d * r, PY(b) + dy / d * r, c || RED, w || 2.2); };
  /* 축 아래 · 축 왼쪽의 눈금 글자 */
  var Ax = function (PX, PY, x, s, c, dx) { return mt(PX(x) + (dx || 0), PY(0) + 16, s, { z: 14, c: c || INK }); };
  var Ay = function (PX, PY, y, s, c) { return mt(PX(0) - 5, PY(y) + 4.5, s, { z: 14, a: 'e', c: c || INK }); };
  /* 양쪽 화살촉이 달린 세로 치수 */
  var DV = function (X, y1, y2, c) { return ln(X, y1, X, y2, c || RED, 1.8) + K.head(X, y1, y1 < y2 ? -Math.PI / 2 : Math.PI / 2, c || RED, 6.5) + K.head(X, y2, y1 < y2 ? Math.PI / 2 : -Math.PI / 2, c || RED, 6.5); };
  /* x축 아래에 나란한 화살표: 아래끝에서 위끝으로 */
  var DR = function (PX, PY, a, b, c, dy) { var y = PY(0) + (dy || 22); return ci(PX(a), y, 3, c || GRN) + ar(PX(a), y, PX(b), y, c || GRN, 2); };
  /* 작은 그래프: 왼쪽 위 (X, Y), 너비 w, 높이 h, 범위 xr · yr, 곡선 [함수, 색, 굵기, 점선] */
  var MN = function (X, Y, w, h, xr, yr, cs) {
    var px = function (x) { return X + (x - xr[0]) / (xr[1] - xr[0]) * w; }, py = function (y) { return Y + (yr[1] - y) / (yr[1] - yr[0]) * h; }, s = ln(X, py(0), X + w, py(0), GRY, 1) + ln(px(0), Y, px(0), Y + h, GRY, 1);
    cs.forEach(function (c) { var d = '', pen = 0, i, x, y; for (i = 0; i <= 80; i++) { x = xr[0] + (xr[1] - xr[0]) * i / 80; y = c[0](x); if (!isFinite(y) || y < yr[0] || y > yr[1]) { pen = 0; continue; } d += (pen ? 'L' : 'M') + r1(px(x)) + ' ' + r1(py(y)); pen = 1; } s += pa(d, 'none', c[1] || BLU, c[2] || 2, c[3]); });
    return { s: s, px: px, py: py };
  };
  var f2x = function (x) { return 2 * x; }, f2x1 = function (x) { return 2 * x + 1; }, fx1 = function (x) { return x - 1; }, fSq = function (x) { return x * x; };

  // ───── 0. 부정적분 ─────
  /* 처음에 물이 0 L, 1 L, 3 L 든 통 셋에 똑같은 빠르기로 물을 받는다. v: 지난 시간 0~3분 */
  F.c5tank = function (o) {
    var x = o.v || 0, B = 172, u = 10, s = '';
    [0, 1, 3].forEach(function (c, i) {
      var X = 52 + 98 * i, h0 = c * u, h1 = x * x * u, w = 1.5 + x * 1.5;
      s += rc(X - 30, 12, 34, 9, '#b9b4cc', INK, 1.1, 2) + rc(X - 3, 12, 11, 15, '#b9b4cc', INK, 1.1, 2) + rc(X - 24, 4, 12, 8, '#b9b4cc', INK, 1.1, 2);
      if (x) s += rc(X + 2.5 - w / 2, 27, w, B - h0 - h1 - 27, 'rgba(58,110,190,.62)');
      if (h0) s += rc(X - 31, B - h0, 62, h0, K.fAMB);
      if (h1) s += rc(X - 31, B - h0 - h1, 62, h1, 'rgba(58,110,190,.36)');
      s += pa('M' + (X - 32) + ' ' + (B - 126) + 'V' + B + 'H' + (X + 32) + 'V' + (B - 126), 'none', INK, 2);
      s += mt(X, B + 19, ['x^2', 'x^2 + 1', 'x^2 + 3'][i], { z: 15, c: BLU, b: 1 }) + mt(X, B + 37, (x * x + c) + ' L', { z: 14, up: 1 });
    });
    return svg(216, s);
  };
  var D5TANK = function (v) { return ['c5tank', { v: v }]; };
  /* y = x² + C 네 개와 x = −1, 0, 1 에서의 접선 */
  var D5FAM = function (v) {
    var a = v - 1, C = [-1, 0, 1, 2], nm = ['y = x^2 − 1', 'y = x^2', 'y = x^2 + 1', 'y = x^2 + 2'];
    return G({ x: [-2.3, 3.9], y: [-1.7, 5.7], uy: 23, xt: a ? [[a, sgn(a)]] : [], yt: [], c: C.map(function (c) { return PL([c, 0, 1], { d: [-1.9, 1.9] }); }), d: a ? [[a, 0, a, 3]] : [], p: C.map(function (c) { return P0(a, a * a + c); }) },
      function (PX, PY) { return C.map(function (c, i) { return TS(PX, PY, a, a * a + c, 2 * a, 22, RED, 2.4) + Lb(PX, PY, 2, 3.61 + c, nm[i], BLU, 's', 0, 4); }).join(''); });
  };
  /* 위: y = x³ + C, 아래: y = 3x² */
  var D5DEF = ST(G({ x: [-1.7, 2.9], y: [-2.1, 3.4], uy: 21, xt: tk(1), yt: [], c: [-1, 0, 1].map(function (c) { return PL([c, 0, 0, 1], { d: [-1.2, 1.3] }); }), d: [[1, 0, 1, 2]], p: [P0(1, 0), P0(1, 1), P0(1, 2)] },
    function (PX, PY) { return [-1, 0, 1].map(function (c) { return TS(PX, PY, 1, 1 + c, 3, 15, RED, 2.4) + Lb(PX, PY, 1.42, 2.2 + c, ['y = x^3 − 1', 'y = x^3', 'y = x^3 + 1'][c + 1], BLU, 's', 0, 4); }).join('') + tx(PX(-1.75), PY(2.6), '접선의 기울기 3', { z: 12.5, c: RED, a: 's' }); }),
    G({ x: [-1.7, 2.9], y: [-.5, 4.3], uy: 18, xt: tk(1), yt: tk(3), c: [PL([0, 0, 3], { d: [-1.19, 1.19] })], d: [[1, 0, 1, 3], [0, 3, 1, 3]], p: [P0(1, 3)] },
      function (PX, PY) { return Lb(PX, PY, 1.28, 3.9, 'y = 3x^2', BLU, 's') + ar(PX(2.05), PY(3.1), PX(2.05), PY(.8), GRN, 2) + ar(PX(2.45), PY(.8), PX(2.45), PY(3.1), RED, 2) + tx(PX(2.05) - 5, PY(1.75), '미분', { z: 12.5, c: GRN, a: 'e' }) + tx(PX(2.45) + 5, PY(1.75), '적분', { z: 12.5, c: RED, a: 's' }); }));
  /* 두 부정적분의 차는 상수 */
  var D5CC = (function () {
    var f = function (x) { return .22 * x * x * x - .9 * x + 1.1; };
    return G({ x: [-2.5, 3.9], y: [-.5, 4.6], uy: 32, xt: [], yt: [], c: [FN(f, { d: [-2.2, 2.5] }), FN(function (x) { return f(x) + 1.5; }, { d: [-2.2, 2.4], col: 1 })] },
      function (PX, PY) { return [-1.6, .3, 1.3].map(function (x) { return DV(PX(x), PY(f(x)) - 2, PY(f(x) + 1.5) + 2, GRN) + mt(PX(x) + 6, PY(f(x) + .75) + 5, 'C', { z: 14, a: 's', c: GRN, b: 1, it: 1 }); }).join('') + Fi(PX, PY, 2.6, f(2.5), 'y = F(x)', BLU, 's', 0, 5) + Fi(PX, PY, 2.5, f(2.4) + 1.5, 'y = G(x)', RED, 's', 0, 5); });
  })();
  /* 위: y = x³ − 3x² + C(C = 0), 아래: y = 3x² − 6x */
  var D5W0 = ST(G({ x: [-1.5, 3.9], y: [-4.5, 1.4], uy: 19, xt: tk(2), yt: [], c: [PL([0, 0, -3, 1])], d: [[2, 0, 2, -4]], p: [P0(0, 0), P0(2, -4)] },
    function (PX, PY) { return TS(PX, PY, 0, 0, 0, 20) + TS(PX, PY, 2, -4, 0, 20) + Lb(PX, PY, 1.05, 1, 'y = x^3 − 3x^2', BLU, 's', 0, 0); }),
    G({ x: [-1.5, 3.9], y: [-3.4, 4.2], uy: 14, xt: tk(2), yt: [], c: [PL([0, -6, 3], { col: 1 })], p: [P0(0, 0), P0(2, 0)] },
      function (PX, PY) { return Lb(PX, PY, .35, 3.2, 'y = 3x^2 − 6x', RED, 's'); }));
  /* 적분한 뒤 미분(v 0), 미분한 뒤 적분(v 1): 작은 그래프 셋 */
  F.c5flow = function (o) {
    var v = o.v || 0, w = 80, h = 86, Y = 8, X = [2, 110, 218], sq = function (x) { return x * x; }, s = '', T, i;
    var A = [[sq, BLU, 2.2]], B = v ? [[f2x, GRN, 2.2]] : [-1, 0, 1].map(function (c) { return [function (x) { return x * x * x / 3 + c; }, RED, c ? 1.4 : 2.2]; }), C = v ? [-1, 0, 1].map(function (c) { return [function (x) { return x * x + c; }, BLU, c ? 1.4 : 2.2]; }) : A;
    [A, B, C].forEach(function (c, k) { s += rc(X[k], Y, w, h, 'rgba(255,255,255,.35)', GRY, .8, 5) + MN(X[k] + 4, Y + 4, w - 8, h - 8, [-2, 2], [-2, 3], c).s; });
    for (i = 0; i < 2; i++) { T = (i === 0) === (v === 0) ? '적분' : '미분'; s += ar(X[i] + w + 3, Y + h / 2, X[i + 1] - 3, Y + h / 2, T === '적분' ? RED : GRN, 2) + tx(X[i] + w + 14, Y + h / 2 - 8, T, { z: 12, c: T === '적분' ? RED : GRN }); }
    s += mt(X[0] + w / 2, Y + h + 20, 'y = x^2', { z: 14, c: BLU, b: 1 });
    s += v ? mt(X[1] + w / 2, Y + h + 20, 'y = 2x', { z: 14, c: GRN, b: 1 }) + mt(X[2] + w / 2, Y + h + 20, 'y = x^2 + C', { z: 14, c: BLU, b: 1, it: 1 }) : EX(X[1] + w / 2 - 5, Y + h + 22, ['y = ', ['f', '1', '3'], 'x^3 +'], { a: 'm', c: RED, z: 13.5 }) + mt(X[1] + w / 2 + 32, Y + h + 22, 'C', { z: 13.5, c: RED, b: 1, it: 1 }) + mt(X[2] + w / 2, Y + h + 20, 'y = x^2', { z: 14, c: BLU, b: 1 });
    return svg(Y + h + 38, s);
  };
  var D5FLOW = function (v) { return ['c5flow', { v: v }]; };
  /* y = x³ − 2x + 3 (점 (0, 3) 을 지난다) */
  var D5W1 = G({ x: [-2.3, 3.2], y: [-1.7, 7.6], uy: 18, xt: tk(2), yt: [[7, '7']], c: [PL([0, -2, 0, 1], { thin: 1, dash: 1 }), PL([3, -2, 0, 1])], d: [[2, 0, 2, 7], [0, 7, 2, 7]], p: [P0(0, 3), P0(2, 7)] },
    function (PX, PY) { return Lb(PX, PY, -.12, 2.9, '(0, 3)', INK, 'e', 0, 14) + Lb(PX, PY, -.2, 5.6, 'y = x^3 − 2x + 3', BLU, 'e') + Lb(PX, PY, 2.3, 4.2, 'y = x^3 − 2x', GRY, 's', 0, 12); });
  /* y = x⁴ + C 는 모두 도함수가 4x³ */
  var D5T0 = G({ x: [-1.8, 3], y: [-1.5, 3.7], uy: 32, xt: tk(1), yt: [], c: [-1, 0, 1].map(function (c) { return PL([c, 0, 0, 0, 1], { d: [-1.25, 1.25] }); }), d: [[1, 0, 1, 2]], p: [P0(1, 0), P0(1, 1), P0(1, 2)] },
    function (PX, PY) { return [-1, 0, 1].map(function (c) { return TS(PX, PY, 1, 1 + c, 4, 20, RED, 2.4) + Lb(PX, PY, 1.35, 2.44 + c, ['y = x^4 − 1', 'y = x^4', 'y = x^4 + 1'][c + 1], BLU, 's', 0, 5); }).join(''); });

  // ───── 1. 부정적분의 계산 ─────
  /* 위: y = xⁿ⁺¹ ÷ (n + 1), 아래: y = xⁿ. v = n: 0~3 */
  var D5N = function (v) {
    var n = v, F1 = function (x) { return Math.pow(x, n + 1) / (n + 1); }, lb = [['y = x'], ['y = ', ['f', '1', '2'], 'x^2'], ['y = ', ['f', '1', '3'], 'x^3'], ['y = ', ['f', '1', '4'], 'x^4']][n];
    return ST(G({ x: [-1.8, 3], y: [-1.5, 2.5], uy: 26, xt: tk(1), yt: [], c: [FN(F1, { d: [-1.7, [2.3, 2.15, 1.9, 1.75][n]] })], d: [[1, 0, 1, F1(1)]], p: [P0(1, F1(1))] },
      function (PX, PY) { return TS(PX, PY, 1, F1(1), 1, 26, RED, 2.4) + EX(PX([2.35, 2.25, 2, 1.85][n]), PY(1.8), lb, { c: BLU }) + tx(PX(1.55), PY([.75, .55, .35, .3][n]), '기울기 1', { z: 12.5, c: RED, a: 's' }); }),
      G({ x: [-1.8, 3], y: [-1.4, 2.3], uy: 26, xt: tk(1), yt: tk(1), c: [FN(function (x) { return Math.pow(x, n); }, { d: [-1.7, [2.6, 2.1, 1.48, 1.3][n]] })], d: n ? [[1, 0, 1, 1], [0, 1, 1, 1]] : [[1, 0, 1, 1]], p: [P0(1, 1)] },
        function (PX, PY) { return Lb(PX, PY, [1.6, 2.15, 1.6, 1.42][n], [1.35, 1.75, 1.8, 1.8][n], ['y = 1', 'y = x', 'y = x^2', 'y = x^3'][n], BLU, 's'); }));
  };
  /* y = x⁴ 과 y = x⁴ ÷ 4 의 x = 1 에서의 기울기 */
  var D5POW = G({ x: [-1.9, 3.1], y: [-.6, 3.8], uy: 36, xt: tk(1), yt: [], c: [PL([0, 0, 0, 0, 1], { col: 1, dash: 1 }), PL([0, 0, 0, 0, .25])], d: [[1, 0, 1, 1]], p: [P0(1, 1), P0(1, .25)] },
    function (PX, PY) { return TS(PX, PY, 1, 1, 4, 26, RED, 2) + TS(PX, PY, 1, .25, 1, 28, BLU, 2.4) + tx(PX(1.07), PY(1.75), '기울기 4', { z: 12, c: RED, a: 'e' }) + tx(PX(1.7), PY(.62), '기울기 1', { z: 12.5, c: BLU, a: 's' }) + Lb(PX, PY, .1, 3.3, 'y = x^4', RED, 's', 6, 0) + EX(PX(2.02), PY(3.1), ['y = ', ['f', '1', '4'], 'x^4'], { c: BLU }); });
  /* y = x² 과 y = 3x 를 더한 y = x² + 3x */
  var D5SUM = G({ x: [-.7, 3.9], y: [-.8, 7.5], uy: 21, xt: tk(1), yt: tk(1, 3, 4), c: [PL([0, 0, 1], { d: [-.9, 2.15] }), PL([0, 3], { d: [-.3, 1.95] }), PL([0, 3, 1], { col: 1, d: [-.7, 1.62] })], d: [[1, 0, 1, 4], [0, 1, 1, 1], [0, 3, 1, 3], [0, 4, 1, 4]], p: [P0(1, 1), P0(1, 3), P0(1, 4)] },
    function (PX, PY) { return Lb(PX, PY, 1.72, 7.1, 'y = x^2 + 3x', RED, 's') + Lb(PX, PY, 2.05, 5.5, 'y = 3x', BLU, 's') + Lb(PX, PY, 2.25, 4.2, 'y = x^2', BLU, 's'); });
  /* 위: y = x³ − 2x² + 5x, 아래: y = 3x² − 4x + 5 */
  var D5W3 = ST(G({ x: [-2.2, 2.6], y: [-4.6, 10.4], uy: 8, xt: tk(1), yt: tk(4), c: [PL([0, 5, -2, 1])], d: [[1, 0, 1, 4], [0, 4, 1, 4]], p: [P0(1, 4)] },
    function (PX, PY) { return TS(PX, PY, 1, 4, 4, 24, RED, 2.4) + Lb(PX, PY, -.1, 6.6, 'y = x^3 − 2x^2 + 5x', BLU, 'e', 0, 0) + tx(PX(1.3), PY(3.4), '기울기 4', { z: 12.5, c: RED, a: 's' }); }),
    G({ x: [-2.2, 2.6], y: [-1.2, 11], uy: 9, xt: tk(1), yt: tk(4), c: [PL([5, -4, 3], { col: 1 })], d: [[1, 0, 1, 4], [0, 4, 1, 4]], p: [P0(1, 4)] },
      function (PX, PY) { return Lb(PX, PY, .1, 9.4, 'y = 3x^2 − 4x + 5', RED, 's', 4, 0); }));
  /* 위: y = x³/3 − x² − 3x, 아래: y = (x + 1)(x − 3) */
  var D5W4 = ST(G({ x: [-3, 5.6], y: [-9.6, 3.6], uy: 8.4, xt: tk(-1, 3), yt: [], c: [PL([0, -3, -1, 1 / 3])], d: [[-1, 0, -1, 5 / 3], [3, 0, 3, -9]], p: [P0(-1, 5 / 3), P0(3, -9)] },
    function (PX, PY) { return TS(PX, PY, -1, 5 / 3, 0, 16) + TS(PX, PY, 3, -9, 0, 16) + EX(PX(.6), PY(1.9), ['y = ', ['f', '1', '3'], 'x^3 − x^2 − 3x'], { c: BLU }); }),
    G({ x: [-3, 5.6], y: [-4.6, 6.4], uy: 9, xt: tk(-1, 3), yt: [], c: [PL([-3, -2, 1], { col: 1 })], p: [P0(-1, 0), P0(3, 0)] },
      function (PX, PY) { return Lb(PX, PY, .25, 5, 'y = x^2 − 2x − 3', RED, 's'); }));
  /* 두 곡선의 함숫값을 더하면 직선 y = x */
  var D5W5 = (function () {
    var f = function (x) { return x * x * x / (x * x + 1); }, g = function (x) { return x / (x * x + 1); };
    return G({ x: [-.5, 4.4], y: [-.5, 3.3], uy: 44, xt: tk(2), yt: tk(2), c: [FN(f), FN(g), PL([0, 1], { col: 1 })], d: [[2, 0, 2, 2], [0, 2, 2, 2]], p: [P0(2, f(2)), P0(2, g(2)), P0(2, 2)] },
      function (PX, PY) { return Lb(PX, PY, 2.75, 3.15, 'y = x', RED, 'e') + EX(PX(3.15), PY(2.35), ['y = ', ['f', 'x^3', 'x^2 + 1']], { c: BLU }) + EX(PX(3.15), PY(.72), ['y = ', ['f', 'x', 'x^2 + 1']], { c: BLU }); });
  })();
  /* 따로 적분해 곱한 답을 미분한 x³ + 3x² 과 처음 식 x² + 2x */
  var D5T1 = G({ x: [-3.7, 2.4], y: [-1.7, 5.4], uy: 23, xt: [], yt: [], c: [PL([0, 0, 3, 1], { col: 1, dash: 1 }), PL([0, 2, 1])] },
    function (PX, PY) { return Lb(PX, PY, -1.5, 4.6, 'y = x^3 + 3x^2', RED, 'e', -6, 0) + Lb(PX, PY, .8, 1, 'y = x^2 + 2x', BLU, 's', 0, 0); });

  // ───── 2. 조건으로 함수 구하기 ─────
  /* y = x² + C 와 점 (1, 3). v: C = −1, 0, 1, 2, 3 */
  var D5C = function (v) {
    var C = v - 1, on = C === 2;
    return G({ x: [-2.3, 3.6], y: [-1.6, 5.8], uy: 23, xt: tk(1), yt: tk(3), c: [-1, 0, 1, 2, 3].filter(function (c) { return c !== C; }).map(function (c) { return PL([c, 0, 1], { thin: 1, dash: 1, d: [-1.9, 1.9] }); }).concat([PL([C, 0, 1], { col: 1, d: [-2.1, 2.1] })]), d: [[1, 0, 1, 3], [0, 3, 1, 3]], p: [P0(1, 3)] },
      function (PX, PY) { return ci(PX(1), PY(3), 8, 'none', on ? RED : AMB, 2.2) + Lb(PX, PY, 2.05, 1.55, 'y = x^2' + (C ? (C < 0 ? ' − ' + (-C) : ' + ' + C) : ''), RED, 's') + tx(PX(2.1), PY(.8), on ? '점을 지난다' : '지나지 않는다', { z: 12, c: on ? RED : INK, a: 's' }); });
  };
  /* f′(x) = 4x, f(1) = 5 → y = 2x² + 3 */
  var D5R1 = G({ x: [-2, 3.2], y: [-.8, 7], uy: 21, xt: tk(1), yt: tk(5), c: [PL([0, 0, 2], { thin: 1, dash: 1, d: [-1.62, 1.62] }), PL([3, 0, 2], { d: [-1.4, 1.4] })], d: [[1, 0, 1, 5], [0, 5, 1, 5]], p: [P0(1, 5)] },
    function (PX, PY) { return Lb(PX, PY, 1.5, 6.5, 'y = 2x^2 + 3', BLU, 's') + Lb(PX, PY, 1.72, 4.7, 'y = 2x^2', GRY, 's') + ar(PX(-1), PY(2.2), PX(-1), PY(4.7), GRN, 2) + mt(PX(-1) + 6, PY(3.3) + 5, '3', { z: 14, c: GRN, a: 's', b: 1 }); });
  /* 도함수 y = −2x + 3 / y = −x² + 3x + 1 */
  var D5A1Q = G({ x: [-1.3, 4.6], y: [-2.6, 4.3], uy: 20, xt: [[1.5, '3/2']], yt: tk(3), c: [PL([3, -2], { col: 1 })], p: [P0(0, 3)] },
    function (PX, PY) { return Lb(PX, PY, .75, 2.4, 'y = −2x + 3', RED, 's', 4, 0); });
  var D5A1 = G({ x: [-1.3, 4.6], y: [-2.4, 3.9], uy: 25, xt: tk(2), yt: tk(3), c: [PL([1, 3, -1])], d: [[2, 0, 2, 3], [0, 3, 2, 3]], p: [P0(0, 1), P0(2, 3)] },
    function (PX, PY) { return Lb(PX, PY, 2.65, 2.75, 'y = −x^2 + 3x + 1', BLU, 's', -6, 0) + Lb(PX, PY, -.17, 1.15, '(0, 1)', INK, 'e'); });
  /* 접선의 기울기가 3x² − 4x 이고 점 (1, 2) 를 지나는 곡선 */
  var D5A2Q = G({ x: [-1.3, 3.2], y: [-1.8, 5.4], uy: 20, xt: [[4 / 3, '4/3']], yt: [], c: [PL([0, -4, 3], { col: 1 })], p: [P0(0, 0)] },
    function (PX, PY) { return Lb(PX, PY, .15, 4.6, 'y = 3x^2 − 4x', RED, 's', 4, 0); });
  var D5A2 = G({ x: [-1.7, 3.3], y: [-2.4, 5], uy: 22, xt: tk(1), yt: tk(2), c: [PL([3, 0, -2, 1])], d: [[1, 0, 1, 2], [0, 2, 1, 2]], p: [P0(1, 2), P0(-1, 0)] },
    function (PX, PY) { return TS(PX, PY, 1, 2, -1, 20, RED, 2.2) + Lb(PX, PY, 1.12, 2.45, '(1, 2)', INK, 's') + Lb(PX, PY, -1.08, .3, '(−1, 0)', INK, 'e') + Lb(PX, PY, .2, 4.4, 'y = x^3 − 2x^2 + 3', BLU, 's', 2, 0); });
  /* 도함수의 그래프 f′(x) = 3x(x − 2) 와 함수 f(x) = x³ − 3x² + 4 */
  var D5A3P = function () { return G({ x: [-1.5, 3.8], y: [-3.9, 4], uy: 15, xt: tk(1, 2), yt: tk(-3), c: [PL([0, -6, 3], { col: 1 })], d: [[1, 0, 1, -3], [0, -3, 1, -3]], p: [P0(0, 0), P0(2, 0), P0(1, -3)] },
    function (PX, PY) { return Lb(PX, PY, .3, 3.1, 'y = f′(x)', RED, 's'); }); };
  var D5A3Q = D5A3P();
  var D5A3 = ST(G({ x: [-1.5, 3.8], y: [-.8, 5.2], uy: 20, xt: tk(2), yt: [], c: [PL([4, 0, -3, 1])], p: [P0(0, 4), P0(2, 0)] },
    function (PX, PY) { return TS(PX, PY, 0, 4, 0, 20) + TS(PX, PY, 2, 0, 0, 20) + mt(PX(0) - 7, PY(4) - 6, '4', { z: 12, a: 'e' }) + Lb(PX, PY, .85, 3.7, 'y = x^3 − 3x^2 + 4', BLU, 's', 4, -4); }), D5A3P());
  /* 구간마다 다른 도함수 */
  var D5A4Q = G({ x: [-1.7, 4], y: [-2.9, 2.9], uy: 24, xt: tk(1), yt: tk(2, -2), c: [PL([0, 2], { col: 1, d: [-1.35, 1] }), PL([-2], { col: 1, d: [1, 3.8] })], d: [[1, 2, 1, -2], [0, 2, 1, 2], [0, -2, 1, -2]], p: [O0(1, 2), O0(1, -2)] },
    function (PX, PY) { return Lb(PX, PY, 1.35, 1.6, 'y = f′(x)', RED, 's'); });
  var D5A4 = G({ x: [-1.7, 4], y: [-2.7, 3.2], uy: 25, xt: tk(1, 3), yt: tk(2, -2), c: [PL([1, 0, 1], { d: [-1.45, 1] }), PL([4, -2], { d: [1, 3.3] })], d: [[1, 0, 1, 2], [0, 2, 1, 2], [3, 0, 3, -2], [0, -2, 3, -2]], p: [P0(0, 1), P0(1, 2), P0(3, -2)] },
    function (PX, PY) { return Lb(PX, PY, 1.7, 1.35, 'y = f(x)', BLU, 's') + Lb(PX, PY, -.12, .95, '(0, 1)', INK, 'e', 0, 12); });
  /* f′(x) = 2x, f(1) = 3 인 함수는 y = x² + 2 */
  var D5T2 = G({ x: [-2, 3.2], y: [-.7, 5.6], uy: 26, xt: tk(1), yt: tk(2, 3), c: [PL([3, 0, 1], { col: 1, dash: 1, d: [-1.55, 1.55] }), PL([2, 0, 1], { d: [-1.75, 1.75] })], d: [[1, 0, 1, 3], [0, 3, 1, 3]], p: [P0(0, 2), P0(1, 3)] },
    function (PX, PY) { return Lb(PX, PY, 1.15, 2.8, '(1, 3)', INK, 's', 2, 4) + Lb(PX, PY, 1.85, 4.6, 'y = x^2 + 2', BLU, 's') + Lb(PX, PY, 1.62, 5.4, 'y = x^2 + 3', RED, 's'); });

  // ───── 3. 정적분의 뜻 ─────
  /* 빠르기의 그래프와 받은 물의 양. v 0: 일정할 때, 1: 직사각형 4개, 2: 16개 */
  var D5RF = function (t) { return 1 + 1.35 * t - .27 * t * t; };
  var D5RATE = function (v) {
    return G({ x: [-.5, 4.8], y: [-.5, 3.6], uy: 36, xn: ' ', yn: ' ', xt: tk(4), yt: v ? [] : tk(3), c: [v ? FN(D5RF, { d: [0, 4.6] }) : PL([3], { d: [0, 4.6] })], d: [] },
      function (PX, PY) {
        var s = '', n = [1, 4, 16][v], i, a, b, m, w = 4 / n;
        if (!v) s = rc(PX(0), PY(3), PX(4) - PX(0), PY(0) - PY(3), K.fBLU, BLU, 1.5);
        else for (i = 0; i < n; i++) { a = i * w; b = a + w; m = Math.min(D5RF(a), D5RF(b)); s += rc(PX(a), PY(m), PX(b) - PX(a), PY(0) - PY(m), K.fBLU, BLU, v > 1 ? .8 : 1.3); }
        return s + tx(PX(0) + 6, PY(3.55), '1분에 들어오는 물의 양(L)', { z: 12.5, c: INK, a: 's' }) + tx(PX(4.95), PY(0) + 30, '시간(분)', { z: 12.5, c: INK, a: 'e' }) + (v ? '' : mt(PX(2), PY(1.5) + 5, '3 × 4 = 12', { z: 15, c: BLU, b: 1 }));
      });
  };
  /* f(x) ≥ 0 인 곡선 아래의 넓이. v 0: 일반, 1: y = x + 1 */
  var D5WV = function (x) { return 1.9 + .8 * Math.sin(1.15 * x - .4); };
  var D5AREA = function (v) {
    if (v) return G({ x: [-.9, 3.4], y: [-.6, 3.8], uy: 36, xt: tk(2), yt: tk(1, 3), c: [PL([1, 1])], d: [[0, 3, 2, 3]], p: [] },
      function (PX, PY) { var f = function (x) { return x + 1; }; return AR(PX, PY, f, 0, 2) + ED(PX, PY, f, [0, 2]) + Lb(PX, PY, 2.35, 3.05, 'y = x + 1', BLU, 's', 2, 4) + Nv(PX, PY, 1.1, .85, '4', BLU); });
    return G({ x: [-.6, 5], y: [-.6, 3.4], uy: 38, xt: [], yt: [], c: [FN(D5WV, { d: [.2, 4.7] })], p: [] },
      function (PX, PY) { return AR(PX, PY, D5WV, 1, 3.8) + ED(PX, PY, D5WV, [1, 3.8]) + Ax(PX, PY, 1, 'a') + Ax(PX, PY, 3.8, 'b') + Fi(PX, PY, 2.4, 1.05, 'S', BLU, 'm') + Lb(PX, PY, 3.45, 3.05, 'y = f(x)', BLU, 's'); });
  };
  /* 작은 삼각형(x = 0 과 1 사이, x축 아래)의 넓이 1/2 을 y축 왼쪽에 쓰고 가는 선으로 잇는다 */
  var D5HF = function (PX, PY, x) { return ln(PX(x) + 9, PY(-.5), PX(.16), PY(-.42), RED, 1) + val(PX(x), PY(-.55) + 5, '1/2', { z: 15, c: RED, b: 1 }); };
  /* 좁은 삼각형의 넓이를 밖에 쓰고 잇는 선: 이름표 자리 (x, y), 가리키는 점 (p, q) */
  var D5LD = function (PX, PY, x, y, p, q, s, c) { return ln(PX(x) + (p > x ? 9 : -9), PY(y), PX(p), PY(q), c, 1) + val(PX(x), PY(y) + 5, s, { z: 15, c: c, b: 1 }); };
  /* x축의 위와 아래에 걸친 곡선. v 0: 일반, 1: y = x − 1 */
  var D5SG = function (x) { return .28 * (x - .4) * (x - 3) * (x - 5.3); };
  var D5S12 = function (v) {
    if (v) return G({ x: [-.9, 4], y: [-1.5, 2.8], uy: 36, xt: tk(1, 3), yt: tk(-1), c: [PL([-1, 1])], p: [] },
      function (PX, PY) { return AR(PX, PY, fx1, 0, 1, K.fRED) + AR(PX, PY, fx1, 1, 3) + ED(PX, PY, fx1, [3]) + Lb(PX, PY, 2.2, 1.85, 'y = x − 1', BLU, 'e') + Nv(PX, PY, 2.35, .5, '2', BLU) + D5HF(PX, PY, -.68); });
    return G({ x: [-.6, 5.6], y: [-1.9, 2.3], uy: 38, xt: [], yt: [], c: [FN(D5SG, { d: [.15, 5.5] })], p: [] },
      function (PX, PY) { return AR(PX, PY, D5SG, 1, 3) + AR(PX, PY, D5SG, 3, 4.8, K.fRED) + ED(PX, PY, D5SG, [1]) + ED(PX, PY, D5SG, [4.8], RED) + Ax(PX, PY, 1, 'a') + mt(PX(4.8), PY(0) - 7, 'b', { z: 14 }) + mt(PX(1.85), PY(.6) + 5, 'S_1', { z: 15, c: BLU, b: 1, it: 1 }) + mt(PX(4), PY(-.55) + 5, 'S_2', { z: 15, c: RED, b: 1, it: 1 }) + Lb(PX, PY, 2.35, 1.75, 'y = f(x)', BLU, 's', 2, 0); });
  };
  /* 아래끝과 위끝의 크기. v 0: 1 에서 3 까지, 1: 3 에서 1 까지, 2: 2 에서 2 까지 */
  var D5REV = function (v) {
    var f = function (x) { return x; };
    return G({ x: [-.8, 4.2], y: [-1.1, 3.7], uy: 32, xt: v === 2 ? tk(2) : tk(1, 3), yt: [], c: [PL([0, 1])], p: v === 2 ? [P0(2, 2)] : [] },
      function (PX, PY) { return (v === 2 ? ED(PX, PY, f, [2], RED) : AR(PX, PY, f, 1, 3, v ? K.fRED : K.fBLU) + ED(PX, PY, f, [1, 3], v ? RED : BLU) + DR(PX, PY, v ? 3 : 1, v ? 1 : 3, v ? RED : BLU, 25) + Nv(PX, PY, 2.15, .8, '4', v ? RED : BLU)) + Lb(PX, PY, 3.45, 2.75, 'y = x', BLU, 's', 4, 0); });
  };
  /* y = x − 1, [0, 4]. d: 1 이면 값까지 */
  var D5V4 = function (d) {
    return G({ x: [-1.1, 5], y: [-1.5, 3.7], uy: 31, xt: tk(1, 4), yt: tk(-1), c: [PL([-1, 1])], d: [[0, 3, 4, 3]], p: [] },
      function (PX, PY) { return AR(PX, PY, fx1, 0, 1, K.fRED) + AR(PX, PY, fx1, 1, 4) + ED(PX, PY, fx1, [4]) + Lb(PX, PY, 2.35, 1.95, 'y = x − 1', BLU, 'e') + mt(PX(0) - 5, PY(3) + 4.5, '3', { z: 12.5, a: 'e' }) + (d ? val(PX(3), PY(.75) + 5, '9/2', { z: 15, c: BLU, b: 1 }) + D5HF(PX, PY, -.86) : mt(PX(3), PY(.75) + 5, 'S_1', { z: 15, c: BLU, b: 1, it: 1 }) + ln(PX(-.62), PY(-.5), PX(.16), PY(-.4), RED, 1) + mt(PX(-.86), PY(-.55) + 5, 'S_2', { z: 15, c: RED, b: 1, it: 1 })); });
  };
  var D5V4A = D5V4(0), D5V4B = D5V4(1);
  /* y = √(4 − x²) 는 반원 */
  var D5V5 = (function () {
    var f = function (x) { return Math.sqrt(Math.max(0, 4 - x * x)); };
    return G({ x: [-2.7, 2.9], y: [-.6, 2.5], uy: 42.8, xt: tk(-2, 2), yt: tk(2), c: [FN(f, { d: [-2, 2] })], p: [] },
      function (PX, PY) { return AR(PX, PY, f, -2, 2) + ln(PX(0), PY(0), PX(1.2), PY(1.6), RED, 1.6) + mt(PX(.72), PY(.7) + 2, '2', { z: 14, c: RED, a: 's', b: 1 }) + EX(PX(1.55), PY(1.75), ['y = ', ['r', '4 − x^2']], { c: BLU }); });
  })();
  /* 꺾은 선 (0, 2), (2, 2), (4, −2). d: 1 이면 칠하고 값까지 */
  var D5V6 = function (d) {
    var f = function (x) { return x < 2 ? 2 : 6 - 2 * x; };
    return G({ x: [-.8, 5], y: [-2.6, 2.8], uy: 28, xt: tk(2, 3, 4), yt: tk(2, -2), c: [SG([0, 2, 2, 2, 4, -2])], d: [[2, 0, 2, 2], [4, 0, 4, -2], [0, -2, 4, -2]], p: [P0(0, 2), P0(2, 2), P0(4, -2)] },
      function (PX, PY) { return (d ? AR(PX, PY, f, 0, 2) + AR(PX, PY, f, 2, 3) + AR(PX, PY, f, 3, 4, K.fRED) + Nv(PX, PY, 1, 1, '4', BLU) + Nv(PX, PY, 2.32, .52, '1', BLU) + Nv(PX, PY, 3.72, -.62, '1', RED) : '') + Lb(PX, PY, 2.35, 1.9, 'y = f(x)', BLU, 's', 4, 0); });
  };
  var D5V6A = D5V6(0), D5V6B = D5V6(1);
  /* y = 2 − 2x, [0, 3]: 위의 넓이 1, 아래의 넓이 4 */
  var D5T3 = (function () {
    var f = function (x) { return 2 - 2 * x; };
    return G({ x: [-.9, 4.2], y: [-4.6, 2.8], uy: 22, xt: tk(1), yt: tk(2, -4), c: [PL([2, -2])], d: [[0, -4, 3, -4]], p: [] },
      function (PX, PY) { return AR(PX, PY, f, 0, 1) + AR(PX, PY, f, 1, 3, K.fRED) + ED(PX, PY, f, [3], RED) + Nv(PX, PY, .3, .55, '1', BLU) + Nv(PX, PY, 2.45, -1.2, '4', RED) + mt(PX(3), PY(0) - 6, '3', { z: 12 }) + Lb(PX, PY, .75, 1.6, 'y = 2 − 2x', BLU, 's'); });
  })();

  // ───── 4. 적분과 미분의 관계 ─────
  /* 위: y = t + 1 아래의 넓이 S(x), 아래: y = S(x). v = x: 0~3 */
  var D5GROW = function (v) {
    var x = v, f = function (t) { return t + 1; }, S = function (t) { return t * t / 2 + t; };
    return ST(G({ x: [-.7, 4], y: [-.7, 4.6], uy: 20, xn: 't', xt: x ? tk(x) : [], yt: tk(1), c: [PL([1, 1], { d: [-.5, 3.6] })], p: x ? [P0(x, x + 1)] : [P0(0, 1)] },
      function (PX, PY) { return (x ? AR(PX, PY, f, 0, x) + ED(PX, PY, f, [0, x]) + Fi(PX, PY, x * .56, x * .28 + .1, 'S(' + x + ')', BLU, 'm') : '') + Lb(PX, PY, 1.7, 3.6, 'y = t + 1', BLU, 'e', 0, 0); }),
      G({ x: [-.7, 4], y: [-.8, 8.4], uy: 13, xt: x ? tk(x) : [], yt: x ? [[S(x), ['0', '3/2', '4', '15/2'][x]]] : [], c: [FN(S, { thin: 1, dash: 1, d: [0, 3.05] })].concat(x ? [FN(S, { col: 1, d: [0, x] })] : []), d: x ? [[x, 0, x, S(x)], [0, S(x), x, S(x)]] : [], p: [P0(x, S(x))] },
        function (PX, PY) { return Fi(PX, PY, 3.15, 6.6, 'y = S(x)', RED, 's'); }));
  };
  /* 얇은 띠: v 0 → h = 1, 1 → 0.5, 2 → 0.1. 아래에 띠의 넓이를 h 로 나눈 값의 표 */
  var D5STRIP = function (v) {
    var h = [1, .5, .1][v], f = function (t) { return t + 1; };
    return ST(G({ x: [-.6, 3], y: [-.6, 3.5], uy: 34, xn: 't', xt: tk(1), yt: tk(2), c: [PL([1, 1])], d: [[0, 2, 1, 2]], p: [P0(1, 2)] },
      function (PX, PY) { return AR(PX, PY, f, 0, 1, K.fGRY) + AR(PX, PY, f, 1, 1 + h, K.fAMB) + ED(PX, PY, f, [1, 1 + h], AMB) + Fi(PX, PY, .5, .55, 'S(1)', INK, 'm') + mt(PX(1 + h) + (v === 2 ? 16 : 0), PY(0) + 16, '1 + h', { z: 13, c: AMB, b: 1 }) + Lb(PX, PY, 1.75, 3.05, 'y = t + 1', BLU, 'e', -4, 0); }),
      ['tbl', { cols: ['1', '0.5', '0.1', '0.01'], cn: 'h', to: '0', rows: [{ n: ['넓이 ÷', 'h'], v: ['2.5', '2.25', '2.05', '2.005'], to: '2', hc: v }], hc: v, lw: 66, tw: 40 }]);
  };
  /* 띠의 넓이는 두 직사각형의 넓이 사이에 있다 */
  var D5MM = (function () {
    var f = function (t) { return .7 + .22 * t * t; }, a = 1, p = 2.6, q = 3.5;
    return G({ x: [-.6, 5], y: [-.6, 3.9], uy: 36, xn: 't', xt: [], yt: [], c: [FN(f, { d: [.2, 3.8] })], d: [[0, f(p), p, f(p)], [0, f(q), q, f(q)]], p: [] },
      function (PX, PY) {
        return AR(PX, PY, f, a, p, K.fGRY) + rc(PX(p), PY(f(q)), PX(q) - PX(p), PY(0) - PY(f(q)), 'none', RED, 1.6) + AR(PX, PY, f, p, q, K.fAMB) + rc(PX(p), PY(f(p)), PX(q) - PX(p), PY(0) - PY(f(p)), 'none', BLU, 1.6) + ED(PX, PY, f, [a], INK) +
          Ax(PX, PY, a, 'a') + Ax(PX, PY, p, 'x', INK, -2) + mt(PX(q) + 8, PY(0) + 16, 'x + Δx', { z: 13.5 }) + Ay(PX, PY, f(p), 'm', BLU) + mt(PX(0) - 5, PY(f(q)) + 4.5, 'M', { z: 14, a: 'e', c: RED, it: 1 }) + Fi(PX, PY, 1.85, .65, 'S(x)', INK, 'm') + Lb(PX, PY, 3.8, 3.2, 'y = f(t)', BLU, 's', 4, 0);
      });
  })();
  /* 아래끝 a = 0, 1, 2 에 따라: 위 y = 2t, 아래 y = x² − a² */
  var D5LOW = function (v) {
    var a = v, nm = ['y = x^2', 'y = x^2 − 1', 'y = x^2 − 4'];
    return ST(G({ x: [-.8, 4.7], y: [-.9, 7.2], uy: 13, xn: 't', xt: a ? tk(a, 3) : tk(3), yt: [], c: [PL([0, 2], { d: [-.3, 3.45] })], p: [] },
      function (PX, PY) { return AR(PX, PY, f2x, a, 3) + ED(PX, PY, f2x, [a, 3]) + Lb(PX, PY, 2.5, 6.2, 'y = 2t', BLU, 'e') + Nv(PX, PY, 2.35, 1.7, String(9 - a * a), BLU); }),
      G({ x: [-.8, 4.7], y: [-4.3, 9.6], uy: 9, xt: a ? tk(a, 3) : tk(3), yt: tk(9 - a * a), c: [0, 1, 2].filter(function (k) { return k !== a; }).map(function (k) { return PL([-k * k, 0, 1], { thin: 1, dash: 1, d: [0, 3.05] }); }).concat([PL([-a * a, 0, 1], { col: 1, d: [0, 3.05] })]), d: [[3, 0, 3, 9 - a * a], [0, 9 - a * a, 3, 9 - a * a]], p: [P0(a, 0), P0(3, 9 - a * a)] },
        function (PX, PY) { return Lb(PX, PY, 3.2, 8.5 - a * a, nm[a], RED, 's', 2, 0); }));
  };
  /* y = x² − x − 5. d: 1 이면 점 (3, 1) */
  var D5X1 = function (d) { return G({ x: [-2.7, 4.6], y: [-5.8, 4.2], uy: 16, xn: d ? 'x' : 't', xt: d ? tk(3) : tk(2), yt: d ? tk(1) : [], c: [PL([-5, -1, 1], { col: d })], d: d ? [[3, 0, 3, 1], [0, 1, 3, 1]] : [], p: d ? [P0(3, 1)] : [] },
    function (PX, PY) { return Lb(PX, PY, .3, 3.3, d ? 'y = x^2 − x − 5' : 'y = t^2 − t − 5', d ? RED : BLU, 's', 2, 0); }); };
  var D5X1A = D5X1(0), D5X1B = D5X1(1);
  /* y = t² + 1 아래, x 에서 3 까지: x 가 커지면 줄어든다 */
  var D5X2 = G({ x: [-1, 4], y: [-1, 10.6], uy: 14, xn: 't', xt: tk(3), yt: tk(1), c: [PL([1, 0, 1], { d: [-1, 3.07] })], p: [] },
    function (PX, PY) { var f = function (x) { return x * x + 1; }; return AR(PX, PY, f, 1.3, 3) + ED(PX, PY, f, [1.3, 3]) + Ax(PX, PY, 1.3, 'x') + ar(PX(1.3) + 3, PY(1.35), PX(2.05), PY(1.35), RED, 2.2) + Lb(PX, PY, .3, 8, 'y = t^2 + 1', BLU, 's', 4, 0) + Fi(PX, PY, 2.45, 2.6, 'F(x)', BLU, 'm'); });
  /* 두 끝이 모두 상수: y = 3t² + 1, [0, 2] */
  var D5T4 = G({ x: [-1.1, 3.3], y: [-1.2, 13.6], uy: 11, xn: 't', xt: tk(2), yt: [], c: [PL([1, 0, 3], { d: [-1.1, 2.04] })], p: [] },
    function (PX, PY) { var f = function (x) { return 3 * x * x + 1; }; return AR(PX, PY, f, 0, 2) + ED(PX, PY, f, [0, 2]) + Lb(PX, PY, .2, 9.4, 'y = 3t^2 + 1', BLU, 's', 4, 0); });

  // ───── 5. 정적분의 계산 ─────
  /* 위: 빠르기 y = 2t, 아래: 물의 양 y = t² + 1. 1 에서 3 까지 늘어난 양 8 */
  var D5LATER = ST(G({ x: [-.6, 4.4], y: [-.9, 7.2], uy: 13, xn: 't', xt: tk(1, 3), yt: [], c: [PL([0, 2], { d: [0, 3.45] })], p: [] },
    function (PX, PY) { return AR(PX, PY, f2x, 1, 3) + ED(PX, PY, f2x, [1, 3]) + Nv(PX, PY, 2.15, 1.7, '8', BLU) + Lb(PX, PY, 2.6, 6.1, 'y = 2t', BLU, 'e'); }),
    G({ x: [-.6, 4.4], y: [-1, 11.4], uy: 10.5, xn: 't', xt: tk(1, 3), yt: tk(2, 10), c: [PL([1, 0, 1], { col: 1, d: [0, 3.15] })], d: [[1, 0, 1, 2], [3, 0, 3, 10], [0, 2, 3.55, 2], [0, 10, 3.55, 10]], p: [P0(1, 2), P0(3, 10)] },
      function (PX, PY) { return DV(PX(3.45), PY(10) + 1, PY(2) - 1, BLU) + mt(PX(3.45) + 7, PY(6) + 5, '8', { z: 15, c: BLU, b: 1, a: 's' }) + Lb(PX, PY, 1.95, 7, 'y = t^2 + 1', RED, 'e', 4, 0); }));
  /* 위: y = f(x) 아래의 넓이, 아래: y = F(x) 의 함숫값의 차 */
  var D5FTC = (function () {
    var f = function (x) { return 1.05 + .55 * Math.sin(x); }, Fx = function (x) { return 1.05 * x - .55 * Math.cos(x) + .35; }, a = 1, b = 3.5;
    return ST(G({ x: [-.6, 5.7], y: [-.5, 2.3], uy: 38, xt: [], yt: [], c: [FN(f, { d: [.1, 4.4] })], p: [] },
      function (PX, PY) { return AR(PX, PY, f, a, b) + ED(PX, PY, f, [a, b]) + Ax(PX, PY, a, 'a') + Ax(PX, PY, b, 'b') + Lb(PX, PY, 3, 1.75, 'y = f(x)', BLU, 's', 0, 0); }),
      G({ x: [-.6, 5.7], y: [-.6, 5.1], uy: 21, xt: [], yt: [], c: [FN(Fx, { col: 1, d: [.2, 3.9] })], d: [[a, 0, a, Fx(a)], [b, 0, b, Fx(b)], [0, Fx(a), 4.1, Fx(a)], [0, Fx(b), 4.1, Fx(b)]], p: [P0(a, Fx(a)), P0(b, Fx(b))] },
        function (PX, PY) { return Ax(PX, PY, a, 'a') + Ax(PX, PY, b, 'b') + DV(PX(3.95), PY(Fx(b)) + 1, PY(Fx(a)) - 1, BLU) + Fi(PX, PY, 4.05, (Fx(a) + Fx(b)) / 2, 'F(b) − F(a)', BLU, 's', 1, 5).replace('font-size="13.5"', 'font-size="12"') + Fi(PX, PY, 1.95, 3.5, 'y = F(x)', RED, 'e', 0, 0); }));
  })();
  /* y = 3x + 1, [0, 2] */
  var D5Z1 = G({ x: [-1, 3.3], y: [-.9, 7.9], uy: 18, xt: tk(2), yt: tk(1, 7), c: [PL([1, 3])], d: [[0, 7, 2, 7]], p: [] },
    function (PX, PY) { var f = function (x) { return 3 * x + 1; }; return AR(PX, PY, f, 0, 2) + ED(PX, PY, f, [0, 2]) + Lb(PX, PY, 1.35, 6.1, 'y = 3x + 1', BLU, 'e'); });
  /* y = 3x² − 2x + 1, [−1, 2] */
  var D5Z2 = G({ x: [-1.5, 4.1], y: [-1.1, 10], uy: 15, xt: tk(-1, 2), yt: tk(1), c: [PL([1, -2, 3], { d: [-1.3, 2.05] })], p: [] },
    function (PX, PY) { var f = function (x) { return 3 * x * x - 2 * x + 1; }; return AR(PX, PY, f, -1, 2) + ED(PX, PY, f, [-1, 2]) + Lb(PX, PY, 2.15, 7.4, 'y = 3x^2 − 2x + 1', BLU, 's'); });
  /* y = x² + C 에서 x = 1 과 x = 2 의 함숫값의 차. v: C = 0, 1, 3 */
  var D5CST = function (v) {
    var c = [0, 1, 3][v];
    return G({ x: [-1, 3.8], y: [-.9, 8.2], uy: 18.5, xt: tk(1, 2), yt: tk(1 + c, 4 + c), c: [0, 1, 3].filter(function (k) { return k !== c; }).map(function (k) { return PL([k, 0, 1], { thin: 1, dash: 1, d: [-1, 2.2] }); }).concat([PL([c, 0, 1], { col: 1, d: [-1, 2.2] })]), d: [[1, 0, 1, 1 + c], [2, 0, 2, 4 + c], [0, 1 + c, 2.6, 1 + c], [0, 4 + c, 2.6, 4 + c]], p: [P0(1, 1 + c), P0(2, 4 + c)] },
      function (PX, PY) { return DV(PX(2.5), PY(4 + c) + 1, PY(1 + c) - 1, BLU) + mt(PX(2.5) + 7, PY(2.5 + c) + 5, '3', { z: 15, c: BLU, b: 1, a: 's' }) + Lb(PX, PY, 2.75, 1.1 + c * .1, c ? 'y = x^2 + ' + c : 'y = x^2', RED, 's', 2, v === 2 ? 0 : 0); });
  };
  /* y = 2x + 1, 2 에서 0 으로 */
  var D5Z3 = G({ x: [-1, 3.3], y: [-1.3, 5.7], uy: 23, xt: tk(2), yt: tk(1, 5), c: [PL([1, 2])], d: [[0, 5, 2, 5]], p: [] },
    function (PX, PY) { return AR(PX, PY, f2x1, 0, 2, K.fRED) + ED(PX, PY, f2x1, [0, 2], RED) + DR(PX, PY, 2, 0, RED, 25) + Lb(PX, PY, 1.35, 4.3, 'y = 2x + 1', BLU, 'e') + Nv(PX, PY, 1.15, 1.25, '6', RED); });
  /* y = 2x − 3, [−1, 2]: 아래 25/4, 위 1/4 */
  var D5T5 = G({ x: [-1.9, 3.3], y: [-5.6, 2.2], uy: 21, xt: tk(2), yt: tk(-3), c: [PL([-3, 2])], p: [] },
    function (PX, PY) { var f = function (x) { return 2 * x - 3; }; return AR(PX, PY, f, -1, 1.5, K.fRED) + AR(PX, PY, f, 1.5, 2) + ED(PX, PY, f, [-1], RED) + ED(PX, PY, f, [2]) + mt(PX(-1), PY(0) - 6, '−1', { z: 12 }) + Lb(PX, PY, .85, -2.4, 'y = 2x − 3', BLU, 's', 0, 0); });
  /* y = 2x − 1, [0, a]. d: 1 이면 a = 3 */
  var D5Z4 = function (d) { return G({ x: [-1, 4.3], y: [-1.7, 5.9], uy: 21, xt: d ? tk(3) : [], yt: tk(-1), c: [PL([-1, 2])], p: [] },
    function (PX, PY) { var f = function (x) { return 2 * x - 1; }; return AR(PX, PY, f, 0, .5, K.fRED) + AR(PX, PY, f, .5, 3) + ED(PX, PY, f, [3]) + (d ? '' : Ax(PX, PY, 3, 'a')) + Lb(PX, PY, 2.2, 4.1, 'y = 2x − 1', BLU, 'e'); }); };
  var D5Z4A = D5Z4(0), D5Z4B = D5Z4(1);

  // ───── 6. 정적분의 성질 ─────
  /* y = x + 1 아래의 넓이 = y = 1 아래의 직사각형 + 그 위의 y = x 몫 */
  var D5ADD = G({ x: [-1, 3.4], y: [-.7, 3.7], uy: 37, xt: tk(2), yt: tk(1), c: [PL([1, 1]), PL([1], { thin: 1, dash: 1 })], p: [] },
    function (PX, PY) { var f = function (x) { return x + 1; }, g = function () { return 1; }; return AR(PX, PY, f, 0, 2, K.fBLU, g) + AR(PX, PY, g, 0, 2, K.fAMB) + ED(PX, PY, f, [0, 2]) + Nv(PX, PY, 1.42, 1.55, '2', BLU) + Nv(PX, PY, 1, .5, '2', AMB) + Lb(PX, PY, 1.35, 2.75, 'y = x + 1', BLU, 'e') + Lb(PX, PY, 2.35, 1.2, 'y = 1', BLU, 's'); });
  /* y = (x + 2)² 과 y = (x − 2)² 사이, [0, 1] */
  var D5DIF = G({ x: [-1.2, 3.1], y: [-1, 9.8], uy: 15.5, xt: tk(1), yt: [], c: [PL([4, 4, 1], { d: [-1.2, 1.12] }), PL([4, -4, 1], { col: 1, d: [-1.1, 3.1] })], p: [] },
    function (PX, PY) { var f = function (x) { return (x + 2) * (x + 2); }, g = function (x) { return (x - 2) * (x - 2); }; return AR(PX, PY, f, 0, 1, K.fBLU, g) + ln(PX(1), PY(g(1)), PX(1), PY(f(1)), BLU, 1.7) + Lb(PX, PY, 1.25, 8.2, 'y = (x + 2)^2', BLU, 's') + Lb(PX, PY, 1.55, 2.6, 'y = (x − 2)^2', RED, 's', 4, 0); });
  /* y = 2x + 1, [0, 3] 을 c 에서 나누기. v: c = 1, 2 */
  var D5CUT = function (v) {
    var c = v + 1;
    return G({ x: [-1, 4.3], y: [-.9, 7.7], uy: 19, xt: tk(c, 3), yt: tk(1, 7), c: [PL([1, 2])], d: [[0, 7, 3, 7]], p: [] },
      function (PX, PY) { return AR(PX, PY, f2x1, 0, c) + AR(PX, PY, f2x1, c, 3, K.fAMB) + ED(PX, PY, f2x1, [0, c]) + ED(PX, PY, f2x1, [3], AMB) + Nv(PX, PY, c * .58, .8 + c * .15, v ? '6' : '2', BLU) + Nv(PX, PY, (c + 3) / 2 + .05, 2.2 + v * .4, v ? '6' : '10', AMB) + Lb(PX, PY, 1.95, 5.6, 'y = 2x + 1', BLU, 'e'); });
  };
  /* 일반: a < c < b */
  var D5CUTG = G({ x: [-.6, 5], y: [-.6, 3.3], uy: 38, xt: [], yt: [], c: [FN(D5WV, { d: [.2, 4.7] })], p: [] },
    function (PX, PY) { return AR(PX, PY, D5WV, .8, 2.4) + AR(PX, PY, D5WV, 2.4, 4, K.fAMB) + ED(PX, PY, D5WV, [.8, 2.4]) + ED(PX, PY, D5WV, [4], AMB) + Ax(PX, PY, .8, 'a') + Ax(PX, PY, 2.4, 'c') + Ax(PX, PY, 4, 'b') + Lb(PX, PY, 3.4, 3.05, 'y = f(x)', BLU, 's'); });
  /* c 가 구간 밖에 있을 때: y = 2x + 1. v 0: 0 에서 3, 1: 3 에서 2, 2: 0 에서 2 */
  var D5OUT = function (v) {
    var a = [0, 3, 0][v], b = [3, 2, 2][v], c = v === 1 ? RED : BLU;
    return G({ x: [-1, 4.3], y: [-1.6, 7.7], uy: 18.5, xt: tk(2, 3), yt: tk(1), c: [PL([1, 2])], p: [] },
      function (PX, PY) { return AR(PX, PY, f2x1, Math.min(a, b), Math.max(a, b), v === 1 ? K.fRED : K.fBLU) + ED(PX, PY, f2x1, [a, b], c) + DR(PX, PY, a, b, c, 25) + Nv(PX, PY, [1.8, 2.5, 1.2][v], [1.7, 2.4, 1.2][v], ['12', '6', '6'][v], c) + Lb(PX, PY, 1.95, 5.6, 'y = 2x + 1', BLU, 'e'); });
  };
  /* y = 3x² + 2x, [0, 1] 과 [1, 2] */
  var D5P5 = G({ x: [-1.2, 3.1], y: [-1.6, 16.8], uy: 9.4, xt: tk(1, 2), yt: [], c: [PL([0, 2, 3], { d: [-1.2, 2.04] })], p: [] },
    function (PX, PY) { var f = function (x) { return 3 * x * x + 2 * x; }; return AR(PX, PY, f, 0, 1) + AR(PX, PY, f, 1, 2, K.fAMB) + ED(PX, PY, f, [1]) + ED(PX, PY, f, [2], AMB) + Lb(PX, PY, 1.6, 13, 'y = 3x^2 + 2x', BLU, 'e'); });
  /* y = 2x + 1, [−1, 3] 에서 [1, 3] 을 뺀다 */
  var D5P6 = G({ x: [-2, 4.3], y: [-1.7, 7.6], uy: 18.5, xt: tk(-1, 1, 3), yt: [], c: [PL([1, 2])], p: [] },
    function (PX, PY) { return AR(PX, PY, f2x1, -1, -.5, K.fRED) + AR(PX, PY, f2x1, -.5, 1) + AR(PX, PY, f2x1, 1, 3, K.fGRY) + ED(PX, PY, f2x1, [-1], RED) + ED(PX, PY, f2x1, [1]) + ED(PX, PY, f2x1, [3], GRY) + Lb(PX, PY, 1.95, 5.9, 'y = 2x + 1', BLU, 'e'); });
  /* 넓이 6 과 3 으로 나누어진 곡선 아래. d: 1 이면 3 까지 */
  var D5P7 = function (d) {
    var f = function (x) { return 1.8057 + .3585 * Math.cos(.95 * x + .2); };   // −1 에서 2 까지 6, 2 에서 4 까지 3 이 되게 맞춘 곡선
    return G({ x: [-1.9, 5.3], y: [-.7, 2.9], uy: 42, xt: tk(-1, 2, 4), yt: [], c: [FN(f, { d: [-1.6, 4.7] })], p: [] },
      function (PX, PY) { return AR(PX, PY, f, -1, 2) + AR(PX, PY, f, 2, 4, K.fAMB) + ED(PX, PY, f, [-1, 2]) + ED(PX, PY, f, [4], AMB) + Nv(PX, PY, .75, .85, '6', BLU) + Nv(PX, PY, 3, .65, d ? '3' : '?', AMB) + Lb(PX, PY, 2.1, 2.1, 'y = f(x)', BLU, 's'); });
  };
  var D5P7A = D5P7(0), D5P7B = D5P7(1);
  /* y = x 와 y = x², [0, 2] */
  var D5T6 = G({ x: [-.9, 3.4], y: [-.7, 4.6], uy: 31, xt: tk(2), yt: tk(2, 4), c: [PL([0, 0, 1]), PL([0, 1], { col: 1 })], d: [[0, 4, 2, 4], [0, 2, 2, 2]], p: [] },
    function (PX, PY) { return AR(PX, PY, fSq, 0, 2) + ED(PX, PY, fSq, [2]) + Lb(PX, PY, 1.55, 3.35, 'y = x^2', BLU, 'e') + Lb(PX, PY, 2.75, 2.05, 'y = x', RED, 's', 4, 0); });

  // ───── 7. 구간을 나누는 정적분 ─────
  /* v 0: y = x − 1, 1: y = |x − 1|, [0, 3] */
  var D5ABS = function (v) {
    var f = v ? function (x) { return Math.abs(x - 1); } : fx1;
    return G({ x: [-1.2, 4.2], y: [-1.6, 2.8], uy: 35, xt: tk(1, 3), yt: v ? tk(1, 2) : tk(-1, 2), c: [FN(f)].concat(v ? [PL([-1, 1], { thin: 1, dash: 1, d: [-1.5, 1] })] : []), d: [[0, 2, 3, 2]], p: [] },
      function (PX, PY) { return AR(PX, PY, f, 0, 1, v ? K.fBLU : K.fRED) + AR(PX, PY, f, 1, 3) + ED(PX, PY, f, v ? [0, 3] : [3]) + (v ? D5LD(PX, PY, -.75, .58, .25, .35, '1/2', BLU) : D5HF(PX, PY, -.75)) + Nv(PX, PY, 2.35, .55, '2', BLU) + Lb(PX, PY, 1.85, 1.35, v ? 'y = |x − 1|' : 'y = x − 1', BLU, 'e', 0, v ? -4 : 0); });
  };
  /* y = |x − 2|, [0, 3] */
  var D5ABR = G({ x: [-1.2, 4.6], y: [-.7, 2.8], uy: 41, xt: tk(2, 3), yt: tk(1, 2), c: [FN(function (x) { return Math.abs(x - 2); })], d: [[0, 1, 3, 1]], p: [] },
    function (PX, PY) { var f = function (x) { return Math.abs(x - 2); }; return AR(PX, PY, f, 0, 2) + AR(PX, PY, f, 2, 3, K.fAMB) + ED(PX, PY, f, [0]) + ED(PX, PY, f, [3], AMB) + Nv(PX, PY, .6, .55, '2', BLU) + D5LD(PX, PY, 3.65, .55, 2.8, .3, '1/2', AMB) + Lb(PX, PY, 1, 1.75, 'y = |x − 2|', BLU, 's', -14, 0); });
  /* y = |x − 1|, [0, 4]. d: 1 이면 값까지 */
  var D5AB2 = function (d) { return G({ x: [-1.2, 5], y: [-.7, 3.7], uy: 37, xt: tk(1, 4), yt: tk(1, 3), c: [FN(function (x) { return Math.abs(x - 1); })], d: [[0, 3, 4, 3]], p: [] },
    function (PX, PY) { var f = function (x) { return Math.abs(x - 1); }; return AR(PX, PY, f, 0, 1) + AR(PX, PY, f, 1, 4, K.fAMB) + ED(PX, PY, f, [0]) + ED(PX, PY, f, [4], AMB) + (d ? D5LD(PX, PY, -.8, .56, .25, .32, '1/2', BLU) + val(PX(3), PY(.8) + 5, '9/2', { z: 15, c: AMB, b: 1 }) : '') + Lb(PX, PY, 2.6, 2.05, 'y = |x − 1|', BLU, 'e'); }); };
  var D5AB2A = D5AB2(0), D5AB2B = D5AB2(1);
  /* y = |x² − 1|, [0, 2]. d: 1 이면 값까지 */
  var D5AB3 = function (d) { return G({ x: [-2.2, 3.4], y: [-.6, 3.3], uy: 44, xt: tk(-1, 1, 2), yt: tk(1, 3), c: [FN(function (x) { return Math.abs(x * x - 1); })], d: [[0, 3, 2, 3]], p: [] },
    function (PX, PY) { var f = function (x) { return Math.abs(x * x - 1); }; return AR(PX, PY, f, 0, 1) + AR(PX, PY, f, 1, 2, K.fAMB) + ED(PX, PY, f, [0]) + ED(PX, PY, f, [2], AMB) + (d ? val(PX(.36), PY(.41) + 4, '2/3', { z: 12.5, c: BLU, b: 1 }) + val(PX(1.72), PY(.8) + 5, '4/3', { z: 14, c: AMB, b: 1 }) : '') + Lb(PX, PY, 2.2, 2.3, 'y = |x^2 − 1|', BLU, 's', 2, 0); }); };
  var D5AB3A = D5AB3(0), D5AB3B = D5AB3(1);
  /* x < 1 이면 2x, x ≥ 1 이면 3 − x */
  var D5PW = (function () {
    var f = function (x) { return x < 1 ? 2 * x : 3 - x; };
    return G({ x: [-1, 4.3], y: [-1, 2.8], uy: 38, xt: tk(1, 3), yt: tk(2), c: [PL([0, 2], { d: [-.5, 1] }), PL([3, -1], { d: [1, 3.8] })], d: [[0, 2, 1, 2]], p: [P0(1, 2)] },
      function (PX, PY) { return AR(PX, PY, f, 0, 1) + AR(PX, PY, f, 1, 3, K.fAMB) + ED(PX, PY, f, [1]) + Nv(PX, PY, .68, .5, '1', BLU) + Nv(PX, PY, 1.65, .62, '2', AMB) + Lb(PX, PY, 1.75, 1.6, 'y = f(x)', BLU, 's', 4, 0); });
  })();
  /* x < 1 이면 3x², x ≥ 1 이면 4x − 1. d: 1 이면 값까지 */
  var D5PW2 = function (d) {
    var f = function (x) { return x < 1 ? 3 * x * x : 4 * x - 1; };
    return G({ x: [-1.3, 3.4], y: [-.9, 7.7], uy: 19, xt: tk(1, 2), yt: tk(3, 7), c: [PL([0, 0, 3], { d: [-1.3, 1] }), PL([-1, 4], { d: [1, 2.15] })], d: [[0, 3, 1, 3], [0, 7, 2, 7]], p: [P0(1, 3)] },
      function (PX, PY) { return AR(PX, PY, f, 0, 1) + AR(PX, PY, f, 1, 2, K.fAMB) + ED(PX, PY, f, [1]) + ED(PX, PY, f, [2], AMB) + (d ? Nv(PX, PY, .75, .7, '1', BLU) + Nv(PX, PY, 1.52, 2, '5', AMB) : '') + Lb(PX, PY, 1.5, 5.6, 'y = f(x)', BLU, 'e'); });
  };
  var D5PW2A = D5PW2(0), D5PW2B = D5PW2(1);
  /* y = |x − 1| 과 y = x − 1, [0, 2] */
  var D5FA = G({ x: [-.9, 3.7], y: [-1.6, 3.5], uy: 38, xt: tk(2, 3), yt: tk(3), c: [PL([0, -2, 1], { d: [-.75, 3.12] })], p: [] },
    function (PX, PY) { var f = function (x) { return x * x - 2 * x; }; return AR(PX, PY, f, 0, 2, K.fAMB) + EX(PX(1), PY(-.45) + 4, 'f(x) < 0', { c: AMB, a: 'm' }) + Lb(PX, PY, 2.6, 2.6, 'y = f(x)', BLU, 'e'); });
  var D5FG = G({ x: [-1, 2.7], y: [-1.1, 4.5], uy: 36, xt: tk(1, 2), yt: tk(1, 4), c: [PL([0, 0, 1], { d: [-.95, 2.1], thin: 1, dash: 1 }), PL([0, 1], { d: [-.95, 2.5], thin: 1, dash: 1 }), PL([0, 0, 1], { d: [-.95, 0] }), PL([0, 1], { d: [0, 1] }), PL([0, 0, 1], { d: [1, 2.1] })], p: [[0, 0, 1, ''], [1, 1, 1, '']] },
    function (PX, PY) { var f = function (x) { return Math.max(x * x, x); }; return AR(PX, PY, f, 0, 1) + AR(PX, PY, f, 1, 2, K.fAMB) + ED(PX, PY, f, [2], AMB) + Lb(PX, PY, 1.72, 3.75, 'y = x^2', BLU, 'e') + Lb(PX, PY, 2.2, 1.55, 'y = x', BLU, 's'); });
  var D5T7 = G({ x: [-1.2, 3.6], y: [-1.6, 2.4], uy: 38, xt: tk(1, 2), yt: tk(1, -1), c: [FN(function (x) { return Math.abs(x - 1); }), PL([-1, 1], { col: 1, dash: 1, d: [-.6, 1] })], d: [[0, 1, 2, 1]], p: [] },
    function (PX, PY) { var f = function (x) { return Math.abs(x - 1); }; return AR(PX, PY, f, 0, 2) + AR(PX, PY, fx1, 0, 1, K.fRED) + ED(PX, PY, f, [0, 2]) + D5LD(PX, PY, -.68, .58, .25, .35, '1/2', BLU) + D5LD(PX, PY, 2.65, .58, 1.78, .35, '1/2', BLU) + Lb(PX, PY, .4, 1.8, 'y = |x − 1|', BLU, 's') + Lb(PX, PY, .5, -.95, 'y = x − 1', RED, 's'); });

  // ───── 8. 대칭을 이용한 정적분 ─────
  /* y = 3x² 은 y축에 대하여 대칭 */
  var D5EV = G({ x: [-2, 2.6], y: [-.6, 3.9], uy: 34, xt: tk(-1, 1), yt: tk(3), c: [PL([0, 0, 3])], d: [[-1, 3, 1, 3]], p: [] },
    function (PX, PY) { var f = function (x) { return 3 * x * x; }; return AR(PX, PY, f, -1, 0) + AR(PX, PY, f, 0, 1) + ED(PX, PY, f, [-1, 1]) + Nv(PX, PY, -.74, .5, '1', BLU) + Nv(PX, PY, .74, .5, '1', BLU) + Lb(PX, PY, 1.25, 3.3, 'y = 3x^2', BLU, 's'); });
  /* y = 4x³ 은 원점에 대하여 대칭 */
  var D5OD = G({ x: [-2, 2.6], y: [-4.3, 4.4], uy: 19.5, xt: tk(1), yt: tk(4, -4), c: [PL([0, 0, 0, 4], { d: [-1.03, 1.05] })], d: [[0, 4, 1, 4], [-1, -4, 0, -4]], p: [] },
    function (PX, PY) { var f = function (x) { return 4 * x * x * x; }; return AR(PX, PY, f, -1, 0, K.fRED) + AR(PX, PY, f, 0, 1) + ED(PX, PY, f, [-1], RED) + ED(PX, PY, f, [1]) + mt(PX(-1), PY(0) - 7, '−1', { z: 12 }) + Nv(PX, PY, -.8, -.75, '1', RED) + Nv(PX, PY, .8, .75, '1', BLU) + Lb(PX, PY, 1.15, 3.6, 'y = 4x^3', BLU, 's'); });
  /* 일반: v 0 이면 f(−x) = f(x), 1 이면 f(−x) = −f(x) */
  var D5SYM = function (v, u) {
    var f = v ? function (x) { return .85 * x - .1 * x * x * x; } : function (x) { return .9 + .22 * x * x; }, a = 2.1;
    return G({ x: [-3.2, 3.6], y: v ? [-1.8, 2] : [-.5, 2.7], uy: u || (v ? 38 : 44), xt: [], yt: [], c: [FN(f, { d: [-2.7, 2.7] })], p: [] },
      function (PX, PY) { return AR(PX, PY, f, -a, 0, v ? K.fRED : K.fBLU) + AR(PX, PY, f, 0, a) + ED(PX, PY, f, [-a], v ? RED : BLU) + ED(PX, PY, f, [a]) + (v ? mt(PX(-a), PY(0) - 7, '−a', { z: 14 }) : Ax(PX, PY, -a, '−a')) + Ax(PX, PY, a, 'a') + (v ? mt(PX(-1.35), PY(-.45) + 5, 'S', { z: 15, c: RED, b: 1, it: 1 }) : mt(PX(-1.15), PY(.5) + 5, 'S', { z: 15, c: BLU, b: 1, it: 1 })) + mt(PX(v ? 1.35 : 1.15), PY(v ? .45 : .5) + 5, 'S', { z: 15, c: BLU, b: 1, it: 1 }) + Lb(PX, PY, v ? 2.35 : 2.3, v ? 1.45 : 1.6, 'y = f(x)', BLU, 's', 4, 0); });
  };
  var D5SYMG = ST(D5SYM(0, 34), D5SYM(1, 32));   // 요약에 쓰는 두 경우 한 묶음
  /* 차수가 짝수인 항(v 0)과 홀수인 항(v 1)의 그래프 */
  var D5DEG = function (v) {
    return v ? G({ x: [-2.1, 2.9], y: [-1.9, 2], uy: 40, xt: tk(1), yt: [], c: [PL([0, 1]), PL([0, 0, 0, 1], { col: 1 })], p: [P0(1, 1), P0(-1, -1)] },
      function (PX, PY) { return Lb(PX, PY, 1.65, 1.35, 'y = x', BLU, 's', 4, 0) + Lb(PX, PY, 1.05, 1.75, 'y = x^3', RED, 'e', -2, 0) + mt(PX(-1), PY(0) - 7, '−1', { z: 12 }); }) :
      G({ x: [-2.1, 2.9], y: [-.5, 3], uy: 44, xt: tk(-1, 1), yt: tk(1), c: [PL([1], { thin: 1 }), PL([0, 0, 1]), PL([0, 0, 0, 0, 1], { col: 1 })], p: [P0(1, 1), P0(-1, 1)] },
        function (PX, PY) { return Lb(PX, PY, 1.68, 2.35, 'y = x^2', BLU, 's', 2, 0) + Lb(PX, PY, 1.1, 2.65, 'y = x^4', RED, 'e', 0, 0) + Lb(PX, PY, 2.1, 1.12, 'y = 1', BLU, 's'); });
  };
  /* y = 5x⁴ + 3x² (위) 과 y = −4x³ + x (아래), [−1, 1] */
  var D5Q4 = ST(G({ x: [-1.9, 2.7], y: [-1, 8.8], uy: 11, xt: tk(-1, 1), yt: tk(8), c: [PL([0, 0, 3, 0, 5], { d: [-1.04, 1.04] })], d: [[-1, 8, 1, 8]], p: [] },
    function (PX, PY) { var f = function (x) { return 5 * x * x * x * x + 3 * x * x; }; return AR(PX, PY, f, -1, 1) + ED(PX, PY, f, [-1, 1]) + Lb(PX, PY, 1.15, 5.4, 'y = 5x^4 + 3x^2', BLU, 's'); }),
    G({ x: [-1.9, 2.7], y: [-3.6, 3.7], uy: 13.5, xt: [], yt: tk(3, -3), c: [PL([0, 1, 0, -4], { col: 1, d: [-1.06, 1.06] })], d: [[-1, 3, 0, 3], [0, -3, 1, -3]], p: [] },
      function (PX, PY) { var f = function (x) { return x - 4 * x * x * x; }; return AR(PX, PY, f, -1, -.5) + AR(PX, PY, f, -.5, 0, K.fRED) + AR(PX, PY, f, 0, .5) + AR(PX, PY, f, .5, 1, K.fRED) + ED(PX, PY, f, [-1]) + ED(PX, PY, f, [1], RED) + mt(PX(-1), PY(0) + 16, '−1', { z: 12 }) + mt(PX(1), PY(0) - 6, '1', { z: 12 }) + Lb(PX, PY, .75, 2.1, 'y = −4x^3 + x', RED, 's'); }));
  /* y = f(x) (y축 대칭, 0 에서 2 까지 3) 와 y = x f(x) (원점 대칭) */
  var D5Q5Q = G({ x: [-2.9, 3.7], y: [-.6, 3.4], uy: 32, xt: tk(-2, 2), yt: [], c: [PL([1, 0, .375], { d: [-2.45, 2.45] })], p: [] },
    function (PX, PY) { var f = function (x) { return 1 + .375 * x * x; }; return AR(PX, PY, f, 0, 2) + ED(PX, PY, f, [0, 2]) + Nv(PX, PY, 1.05, .6, '3', BLU) + Lb(PX, PY, 2.3, 2.3, 'y = f(x)', BLU, 's', 4, 0); });
  var D5Q5 = ST(G({ x: [-2.9, 3.7], y: [-.6, 3.3], uy: 26, xt: tk(-2, 2), yt: [], c: [PL([1, 0, .375], { d: [-2.4, 2.4] })], p: [] },
    function (PX, PY) { var f = function (x) { return 1 + .375 * x * x; }; return AR(PX, PY, f, -2, 2) + ED(PX, PY, f, [-2, 2]) + Nv(PX, PY, 1.05, .55, '3', BLU) + Nv(PX, PY, -1.05, .55, '3', BLU) + Lb(PX, PY, 2.3, 2.3, 'y = f(x)', BLU, 's', 4, 0); }),
    G({ x: [-2.9, 3.7], y: [-5.3, 5.6], uy: 11.5, xt: tk(2), yt: [], c: [PL([0, 1, 0, .375], { col: 1, d: [-2.06, 2.06] })], p: [] },
      function (PX, PY) { var f = function (x) { return x + .375 * x * x * x; }; return AR(PX, PY, f, -2, 0, K.fRED) + AR(PX, PY, f, 0, 2) + ED(PX, PY, f, [-2], RED) + ED(PX, PY, f, [2]) + mt(PX(-2), PY(0) - 6, '−2', { z: 12 }) + Lb(PX, PY, 2.15, 4, 'y = x f(x)', RED, 's', 2, 0); }));
  /* y = (x − 2)², [1, 3](v 0) 과 y = x², [−1, 1](v 1) */
  var D5SHIFT = function (v) {
    var g = function (x) { return (x - 2) * (x - 2); };
    return G({ x: [-1.9, 4.1], y: [-.6, 2.6], uy: 44, xt: v ? tk(-1, 1) : tk(1, 2, 3), yt: [], c: v ? [PL([4, -4, 1], { thin: 1, dash: 1, d: [.45, 3.55] }), PL([0, 0, 1], { d: [-1.55, 1.55] })] : [PL([4, -4, 1], { d: [.45, 3.55] })], p: [] },
      function (PX, PY) { return (v ? AR(PX, PY, fSq, -1, 1) + ED(PX, PY, fSq, [-1, 1]) + ar(PX(2.35), PY(1.9), PX(1.62), PY(1.9), RED, 2.2) + Lb(PX, PY, -.12, 2.1, 'y = x^2', BLU, 'e', 0, 0) : AR(PX, PY, g, 1, 3) + ED(PX, PY, g, [1, 3]) + Lb(PX, PY, 1.5, 2.1, 'y = (x − 2)^2', BLU, 's', -8, 0)); });
  };
  /* y = x³, [−1, 2] */
  var D5T8 = G({ x: [-2.1, 3.3], y: [-2.2, 8.9], uy: 15, xt: tk(1, 2), yt: tk(8), c: [PL([0, 0, 0, 1], { d: [-1.25, 2.05] })], d: [[0, 8, 2, 8]], p: [] },
    function (PX, PY) { var f = function (x) { return x * x * x; }; return AR(PX, PY, f, -1, 0, K.fRED) + AR(PX, PY, f, 0, 1) + AR(PX, PY, f, 1, 2, K.fAMB) + ED(PX, PY, f, [-1], RED) + ED(PX, PY, f, [1]) + ED(PX, PY, f, [2], AMB) + mt(PX(-1), PY(0) - 7, '−1', { z: 12 }) + val(PX(1.72), PY(1.7) + 5, '15/4', { z: 14, c: AMB, b: 1 }) + Lb(PX, PY, 1.75, 6, 'y = x^3', BLU, 'e'); });

  // ───── 9. 정적분으로 정의된 함수 ─────
  /* 위: y = 3 − t, 아래: F(x) = (1 에서 x 까지의 정적분). v: x = 1~5 */
  var D5FF = function (v) {
    var x = v + 1, f = function (t) { return 3 - t; }, S = function (t) { return 3 * t - t * t / 2 - 2.5; };
    return ST(G({ x: [-.5, 5.7], y: [-2.3, 3.3], uy: 21, xn: 't', xt: x === 1 || x > 3 ? tk(1) : tk(1, x), yt: tk(3), c: [PL([3, -1], { d: [-.3, 5.3] })], p: x === 1 ? [P0(1, 2)] : [] },
      function (PX, PY) { return AR(PX, PY, f, 1, Math.min(3, Math.max(1, x))) + (x > 3 ? AR(PX, PY, f, 3, x, K.fRED) + ED(PX, PY, f, [x], RED) + mt(PX(x), PY(0) - 6, String(x), { z: 12 }) : '') + ED(PX, PY, f, x < 3 ? [1, x] : [1]) + Lb(PX, PY, 2, 1.7, 'y = 3 − t', BLU, 's', 0, 0); }),
      G({ x: [-.5, 5.7], y: [-1.5, 2.7], uy: 25, xt: x === 1 ? tk(1) : tk(1, x), yt: x > 1 && x < 5 ? [[S(x), ['', '0', '3/2', '2', '3/2', '0'][x]]] : [], c: [FN(S, { thin: 1, dash: 1, d: [.4, 5.5] })].concat(x > 1 ? [FN(S, { col: 1, d: [1, x] })] : []), d: x > 1 && x < 5 ? [[x, 0, x, S(x)], [0, S(x), x, S(x)]] : [], p: [P0(1, 0)].concat(x > 1 ? [P0(x, S(x))] : []) },
        function (PX, PY) { return Fi(PX, PY, 4.5, 1.75, 'y = F(x)', RED, 's'); }));
  };
  /* 위: y = 2x − 1, 아래: y = x² − x 는 점 (1, 0) 을 지난다 */
  var D5FR = ST(G({ x: [-1.5, 3.4], y: [-1.6, 3.5], uy: 19, xt: tk(1), yt: tk(1, -1), c: [PL([-1, 2])], d: [[1, 0, 1, 1], [0, 1, 1, 1]], p: [P0(1, 1)] },
    function (PX, PY) { return Lb(PX, PY, 2.2, 2.6, 'y = 2x − 1', BLU, 's', 4, 0); }),
    G({ x: [-1.5, 3.4], y: [-.9, 3.8], uy: 23, xt: [], yt: [], c: [PL([0, -1, 1], { col: 1 })], p: [P0(1, 0)] },
      function (PX, PY) { return ci(PX(1), PY(0), 8, 'none', RED, 2) + Lb(PX, PY, 1.15, 0, '(1, 0)', INK, 's', 2, 17) + Lb(PX, PY, 2.25, 2.4, 'y = x^2 − x', RED, 's', 4, 0); }));
  /* y = x³ + 2x² − 3. 점 (1, 0) */
  var D5F2 = G({ x: [-3, 3.1], y: [-4.2, 4.6], uy: 19, xt: [], yt: tk(-3), c: [PL([-3, 0, 2, 1], { col: 1 })], p: [P0(1, 0)] },
    function (PX, PY) { return ci(PX(1), PY(0), 8, 'none', RED, 2) + Lb(PX, PY, 1.1, 0, '(1, 0)', INK, 's', 4, 18) + Lb(PX, PY, -.2, 3.4, 'y = x^3 + 2x^2 − 3', RED, 'e'); });
  /* y = 3x² + 4x. 점 (1, 7) */
  var D5F2B = G({ x: [-2.4, 3], y: [-2.2, 8.4], uy: 16, xt: tk(1), yt: tk(7), c: [PL([0, 4, 3])], d: [[1, 0, 1, 7], [0, 7, 1, 7]], p: [P0(1, 7)] },
    function (PX, PY) { return Lb(PX, PY, 1.05, 4.6, 'y = 3x^2 + 4x', BLU, 's', 6, 0); });
  /* y = x² − 4x + 3 은 x = 1, 3 에서 0 */
  var D5F3 = G({ x: [-1.2, 5.6], y: [-1.6, 4.5], uy: 26, xt: [], yt: tk(3), c: [PL([3, -4, 1], { col: 1 })], p: [P0(1, 0), P0(3, 0)] },
    function (PX, PY) { return ci(PX(1), PY(0), 8, 'none', RED, 2) + ci(PX(3), PY(0), 8, 'none', RED, 2) + mt(PX(1) - 13, PY(0) + 16, '1', { z: 12 }) + mt(PX(3) + 13, PY(0) + 16, '3', { z: 12 }) + Lb(PX, PY, .85, 3.8, 'y = x^2 − 4x + 3', RED, 's', -14, 0); });
  /* 위: y = F(x) = x³ − 6x² + 9x, 아래: y = 3(x − 1)(x − 3) */
  var D5F4P = function () { return G({ x: [-.9, 4.9], y: [-3.7, 6.4], uy: 11, xt: tk(1, 3), yt: [], c: [PL([9, -12, 3])], p: [P0(1, 0), P0(3, 0)] },
    function (PX, PY) { return Lb(PX, PY, .55, 5, 'y = 3x^2 − 12x + 9', BLU, 's', 2, 0); }); };
  var D5F4Q = D5F4P();
  var D5F4 = ST(G({ x: [-.9, 4.9], y: [-1.4, 5.4], uy: 18, xt: tk(1, 3), yt: tk(4), c: [PL([0, 9, -6, 1], { col: 1 })], d: [[1, 0, 1, 4], [0, 4, 1, 4]], p: [P0(0, 0), P0(1, 4), P0(3, 0)] },
    function (PX, PY) { return TS(PX, PY, 1, 4, 0, 18, BLU) + TS(PX, PY, 3, 0, 0, 18, BLU) + Fi(PX, PY, 1.75, 3.6, 'y = F(x)', RED, 's', 4, 0); }), D5F4P());
  /* y = 6x + 2. 점 (1, 8) */
  var D5F5 = G({ x: [-1.4, 3.2], y: [-2.4, 9.6], uy: 14, xt: tk(1), yt: tk(2, 8), c: [PL([2, 6])], d: [[1, 0, 1, 8], [0, 8, 1, 8]], p: [P0(1, 8)] },
    function (PX, PY) { return Lb(PX, PY, 1.12, 5.6, 'y = 6x + 2', BLU, 's', 4, 0); });
  /* y = x³ + x² (위 문제의 오른쪽 식) */
  var D5F5Q = G({ x: [-1.8, 3], y: [-1.4, 5.4], uy: 24, xt: tk(1), yt: tk(2), c: [PL([0, 0, 1, 1], { col: 1 })], d: [[1, 0, 1, 2], [0, 2, 1, 2]], p: [P0(0, 0)] },
    function (PX, PY) { return Lb(PX, PY, 1.35, 3.2, 'y = x^3 + x^2', RED, 's', 4, 0); });
  /* y = x³ − x 는 점 (1, 0) 을 지나고 y = x³ + x 는 지나지 않는다 */
  var D5T9 = G({ x: [-1.9, 3], y: [-2.1, 3.6], uy: 29, xt: [], yt: [], c: [PL([0, 1, 0, 1], { col: 1, dash: 1 }), PL([0, -1, 0, 1])], p: [P0(1, 0)] },
    function (PX, PY) { return ci(PX(1), PY(0), 8, 'none', BLU, 2) + Lb(PX, PY, 1.1, 0, '(1, 0)', INK, 's', 4, 17) + Lb(PX, PY, 1.6, 2, 'y = x^3 − x', BLU, 's', 4, 0) + Lb(PX, PY, -.15, 2.9, 'y = x^3 + x', RED, 'e', 0, 0); });

  // ───── 10. 정적분이 든 등식 ─────
  /* y = 3x² + 2k, [0, 1]. v: k = 1, 0, −1 */
  var D5K = function (v) {
    var k = 1 - v, f = function (x) { return 3 * x * x + 2 * k; }, z = Math.sqrt(2 / 3);
    return G({ x: [-1.5, 2.6], y: [-2.5, 5.4], uy: 21, xt: tk(1), yt: k ? tk(2 * k) : [], c: [FN(f)], p: [] },
      function (PX, PY) { return (k < 0 ? AR(PX, PY, f, 0, z, K.fRED) + AR(PX, PY, f, z, 1) : AR(PX, PY, f, 0, 1)) + ED(PX, PY, f, k < 0 ? [1] : [0, 1]) + (k < 0 ? '' : Nv(PX, PY, [.5, .78][v], [1.2, .55][v], ['3', '1'][v], BLU)) + Lb(PX, PY, [1.05, 1.15, 1.25][v], [3.3, 2.6, 2][v], ['y = 3x^2 + 2', 'y = 3x^2', 'y = 3x^2 − 2'][v], BLU, 's', 6, 0); });
  };
  /* y = 2x − 4, [0, 2]: 아래의 넓이 4 */
  var D5K1 = G({ x: [-1.2, 4.2], y: [-4.8, 2.4], uy: 23, xt: tk(2), yt: tk(-4), c: [PL([-4, 2])], p: [] },
    function (PX, PY) { var f = function (x) { return 2 * x - 4; }; return AR(PX, PY, f, 0, 2, K.fRED) + ED(PX, PY, f, [0], RED) + Nv(PX, PY, .62, -1.35, '4', RED) + Lb(PX, PY, 1.35, -2.6, 'y = 2x − 4', BLU, 's', 4, 0); });
  /* y = 3x² + 2x − 4. d: 1 이면 점 (2, 12) */
  var D5K2 = G({ x: [-2.4, 4.7], y: [-5.2, 13], uy: 9.4, xt: tk(2), yt: tk(-4, 12), c: [PL([-4, 2, 3])], d: [[2, 0, 2, 12], [0, 12, 2, 12]], p: [P0(2, 12)] },
    function (PX, PY) { return Lb(PX, PY, 2.05, 7.4, 'y = 3x^2 + 2x − 4', BLU, 's', 4, 0); });
  /* y = 3x² + 4x − 2. 점 (1, 5) */
  var D5K3 = G({ x: [-2.6, 3], y: [-3.9, 6.6], uy: 16, xt: tk(1), yt: tk(-2, 5), c: [PL([-2, 4, 3])], d: [[1, 0, 1, 5], [0, 5, 1, 5]], p: [P0(1, 5)] },
    function (PX, PY) { return Lb(PX, PY, 1.05, 3, 'y = 3x^2 + 4x − 2', BLU, 's', 6, 0); });
  /* y = 6x² + 4x, [0, 1]: 넓이 4. 점 (1, 10) */
  var D5K4 = G({ x: [-1.5, 2.6], y: [-1.6, 11.4], uy: 13, xt: tk(1), yt: tk(10), c: [PL([0, 4, 6])], d: [[0, 10, 1, 10]], p: [P0(1, 10)] },
    function (PX, PY) { var f = function (x) { return 6 * x * x + 4 * x; }; return AR(PX, PY, f, 0, 1) + ED(PX, PY, f, [1]) + Nv(PX, PY, .75, 1.7, '4', BLU) + Lb(PX, PY, 1.05, 5.4, 'y = 6x^2 + 4x', BLU, 's', 6, 0); });
  /* y = 2x + k 는 k 가 무엇이어도 기울기가 2 */
  var D5T10 = G({ x: [-1.2, 4.4], y: [-4.8, 5], uy: 17, xt: tk(2), yt: tk(-4), c: [PL([0, 2], { thin: 1, dash: 1 }), PL([-2, 2], { thin: 1, dash: 1 }), PL([-4, 2])], p: [] },
    function (PX, PY) { return Lb(PX, PY, 3.2, 1.1, 'y = 2x − 4', BLU, 's', 4, 0) + tx(PX(2.5), PY(-1.6), '기울기 2', { z: 12.5, c: RED, a: 's' }) + TS(PX, PY, 1.5, -1, 2, 26, RED, 2.4); });

  // ───── 11. 정적분과 극한 ─────
  /* y = 3t² 의 띠를 넓이가 같은 직사각형으로. v: h = 1, 0.5, 0.1 */
  var D5AV = function (v) {
    var h = [1, .5, .1][v], m = 3 + 3 * h + h * h, f = function (t) { return 3 * t * t; };
    return ST(G({ x: [-.6, 3], y: [-1, 12.6], uy: 10.5, xn: 't', xt: tk(1), yt: [[3, '3']], c: [PL([0, 0, 3], { d: [0, 2.04] })], d: [[0, 3, 1, 3]], p: [P0(1, 3)] },
      function (PX, PY) { return AR(PX, PY, f, 1, 1 + h, K.fAMB) + ED(PX, PY, f, [1, 1 + h], AMB) + rc(PX(1), PY(m), PX(1 + h) - PX(1), PY(0) - PY(m), 'none', RED, 1.8) + mt(PX(1 + h) + (v === 2 ? 17 : v ? 10 : 0), PY(0) + 16, '1 + h', { z: 13, c: AMB, b: 1 }) + mt(PX(1 + h) + 7, PY(m) + 5, ['7', '4.75', '3.31'][v], { z: 14, c: RED, b: 1, a: 's' }) + Lb(PX, PY, 1.75, 10.6, 'y = 3t^2', BLU, 'e', -4, 0); }),
      ['tbl', { cols: ['1', '0.5', '0.1', '0.01'], cn: 'h', to: '0', rows: [{ n: ['넓이 ÷', 'h'], v: ['7', '4.75', '3.31', '3.0301'], to: '3', hc: v }], hc: v, lw: 66, tw: 40 }]);
  };
  /* 일반: a 와 a + h 사이의 띠 */
  var D5LR = (function () {
    var f = function (t) { return .8 + .2 * t * t; }, a = 1.8, b = 2.5;
    return G({ x: [-.6, 4.6], y: [-.6, 3.6], uy: 38, xn: 't', xt: [], yt: [], c: [FN(f, { d: [-.3, 3.6] })], d: [[0, f(a), a, f(a)]], p: [P0(a, f(a))] },
      function (PX, PY) { return AR(PX, PY, f, a, b, K.fAMB) + ED(PX, PY, f, [a, b], AMB) + Ax(PX, PY, a, 'a', INK, -2) + mt(PX(b) + 10, PY(0) + 16, 'a + h', { z: 14 }) + Ay(PX, PY, f(a), 'f(a)') + Lb(PX, PY, 3.3, 2.75, 'y = f(t)', BLU, 's', 6, 0); });
  })();
  /* 띠 하나: 곡선 c, 자리 a, 너비 w, 값 fa, 이름 nm */
  var D5BAND = function (o) {
    return G({ x: o.x, y: o.y, uy: o.uy, xn: 't', xt: tk(o.a), yt: tk(o.fa), c: [PL(o.c, { d: o.d })], d: [[0, o.fa, o.a, o.fa]], p: [P0(o.a, o.fa)] },
      function (PX, PY) { var f = function (t) { return o.c.reduce(function (s, k, i) { return s + k * Math.pow(t, i); }, 0); }; return AR(PX, PY, f, o.a, o.a + o.w, K.fAMB) + ED(PX, PY, f, [o.a, o.a + o.w], AMB) + mt(PX(o.a + o.w) + (o.dx || 0), PY(0) + 16, o.e, { z: 13, c: AMB, b: 1 }) + Lb(PX, PY, o.p[0], o.p[1], o.nm, BLU, o.p[2] || 's'); });
  };
  var D5L2 = D5BAND({ x: [-1.2, 4], y: [-.8, 6.6], uy: 22, a: 2, w: .5, fa: 3, c: [3, -2, 1], d: [-.9, 3.05], e: '2 + h', dx: 14, p: [2.55, 5.4, 'e'], nm: 'y = t^2 − 2t + 3' });
  var D5L3 = D5BAND({ x: [-1.1, 2.7], y: [-1.6, 7.4], uy: 18, a: 1, w: .3, fa: 3, c: [0, 1, 0, 2], d: [-.8, 1.45], e: 'x', dx: 4, p: [1.1, 6, 'e'], nm: 'y = 2t^3 + t' });
  var D5L4 = D5BAND({ x: [-1.2, 2.9], y: [-1.2, 11], uy: 13.5, a: 1, w: .6, fa: 4, c: [1, 0, 3], d: [-1.2, 1.8], e: '1 + 2h', dx: 10, p: [1.45, 9, 'e'], nm: 'y = 3t^2 + 1' });
  var D5L5 = D5BAND({ x: [-1.7, 3.8], y: [-1.9, 21], uy: 7.4, a: 2, w: .3, fa: 12, c: [4, 0, 0, 1], d: [-1.7, 2.55], e: 'x', dx: 4, p: [2.15, 17.6, 'e'], nm: 'y = t^3 + 4' });
  var D5T11 = D5BAND({ x: [-1.7, 4], y: [-1, 9.4], uy: 15.5, a: 2, w: .4, fa: 5, c: [1, 0, 1], d: [-1.7, 2.85], e: 'x', dx: 4, p: [2.4, 8, 'e'], nm: 'y = t^2 + 1' });

  // ════════ 부정적분과 정적분 (C5) · 글 ════════
  var X4 = 'x<sup>4</sup>', X5 = 'x<sup>5</sup>', X6 = 'x<sup>6</sup>', T2 = 't<sup>2</sup>', T3 = 't<sup>3</sup>', sq = function (s) { return s + '<sup>2</sup>'; }, cu = function (s) { return s + '<sup>3</sup>'; };
  var TX = function (t) { return '<span class="tx">' + t + '</span>'; }, un = function (n, u, j) { return NB(n + TX('&nbsp;') + '<span class="up">' + u + '</span>' + (j || '')); };
  var LT = ' &lt; ', GT = ' &gt; ', C1 = 'C<sub>1</sub>', C2 = 'C<sub>2</sub>', S1 = '<i>S</i><sub>1</sub>', S2 = '<i>S</i><sub>2</sub>';
  /* IN(식) 부정적분 · DI(아래끝, 위끝, 식) 정적분 · EV(식, 아래끝, 위끝) 대괄호에 넣어 빼기 · FF(식) 큰 분수 · DD(식) d/dx */
  var IN = function (b, d) { return '∫' + b + ' ' + (d || 'dx'); }, DI = function (a, b, body, d) { return M.intg(a, b, body, d); }, EV = function (F, a, b) { return '[' + F + ']<sub>' + a + '</sub><sup>' + b + '</sup>'; };
  var DD = function (b) { return fr('d', 'dx') + b; }, HF = fr('1', '2'), TH = fr('1', '3'), QT = fr('1', '4'), CC = NB('(C 는 적분상수)');
  var J = function () { return Array.prototype.map.call(arguments, function (s) { return NB(s); }).join(' '); };   // 등호 뒤에서만 줄이 바뀌게 토막 낸 식
  /* 사다리꼴의 두 밑변의 길이: 두 수를 한 줄에 묶는다 */
  var BT = function (a, b, j) { return '두 밑변의 길이가 ' + NB(a + ', ' + b + (j || ' 이고')); }, S_ = '<i>S</i>';
  L.add('C5', [
    // ───────── 1. 부정적분 ─────────
    { id: 'anti', n: '부정적분', s: '미분하기 전의 함수를 거꾸로 찾는다', ty: ['antif', 'dint'], chk: [],
      gist: { f: D5FAM(2), box: ['F′(x) = f(x) 일 때', J(IN('f(x)') + ' =', 'F(x) + C') + ' ' + CC],
        t: ['미분해서 f(x) 가 되는 함수를 f(x) 의 <em>부정적분</em>이라 한다.', '예를 들어 (' + X2 + ')′ = 2x 이므로', [IN('2x') + ' = ' + X2 + ' + C'], '상수는 미분하면 0 이라 ' + X2 + ' − 1, ' + X2 + ' + 1 의 도함수도 2x 다. 그래서 적분상수 C 를 붙여 모두 나타낸다.'] },
      cards: [
        { k: 'hook', h: '처음에 들어 있던 물', f: D5TANK, ctl: { k: 'step', min: 0, max: 3, v: 0, dn: '◀ 앞으로', up: '1분 뒤 ▶', lab: function (v) { return 'x = ' + v; } },
          t0: ['통 3개에 똑같은 수도꼭지로 물을 받는다. 물을 받기 시작한 지 x분이 지난 순간, 물은 <em>1분에 ' + un('2x', 'L') + '</em> 의 빠르기로 들어온다. 통에는 처음에 물이 ' + un('0', 'L', ',') + ' ' + un('1', 'L', ',') + ' ' + un('3', 'L') + ' 들어 있었다.'],
          cap: function (v) { return v ? v + '분이 지난 순간의 빠르기는 1분에 ' + un(String(2 * v), 'L', ' 다.') + ' 그동안 받은 물(푸른 부분)은 세 통 모두 ' + un(String(v * v), 'L', ' 다.') : '노란 부분이 처음에 들어 있던 물이다. 단추를 눌러 물을 받아 보자.'; },
          t: ['x분이 지났을 때 통에 든 물의 양은 ' + un(X2, 'L', ',') + ' ' + un('(' + X2 + ' + 1)', 'L', ',') + ' ' + un('(' + X2 + ' + 3)', 'L', ' 로') + ' 서로 다르다. 그런데 x 에 대하여 미분하면 모두 2x 다. 물의 양의 순간변화율이 물이 들어오는 빠르기이기 때문이다.',
            '빠르기 2x 만 알아서는 통에 든 물의 양이 하나로 정해지지 않는다. <em>처음에 들어 있던 물의 양</em>을 모르기 때문이다.', '이 주제에서는 도함수 2x 에서 거꾸로 처음 함수 ' + X2 + ', ' + X2 + ' + 1, ' + X2 + ' + 3 을 찾는다.'] },
        { k: 'see', h: '미분하면 2x 가 되는 함수', f: D5FAM, ctl: { k: 'tabs', o: ['x = −1', 'x = 0', 'x = 1'], v: 0 },
          t0: ['네 곡선 y = ' + X2 + ' − 1, y = ' + X2 + ', y = ' + X2 + ' + 1, y = ' + X2 + ' + 2 를 함께 그렸다. x좌표가 같은 점에서의 접선을 견주어 보자.'],
          cap: function (v) { return ['x좌표가 −1 인 점에서의 접선의 기울기는 모두 −2 다.', 'x좌표가 0 인 점에서의 접선의 기울기는 모두 0 이다.', 'x좌표가 1 인 점에서의 접선의 기울기는 모두 2 다.'][v]; },
          t: ['네 곡선은 y = ' + X2 + ' 을 위아래로 옮긴 것이다. 위아래로 옮겨도 x좌표가 같은 점에서의 접선은 서로 평행하므로 도함수가 같다.', ['(' + X2 + ' − 1)′ = 2x', '(' + X2 + ')′ = 2x', '(' + X2 + ' + 1)′ = 2x', '(' + X2 + ' + 2)′ = 2x'], '미분하면 2x 가 되는 함수는 하나가 아니라 끝없이 많고, 서로 <em>상수만큼</em> 다르다.'] },
        { k: 'word', h: '부정적분과 적분상수', f: D5DEF, cap: '위는 y = ' + X3 + ' + 1, y = ' + X3 + ', y = ' + X3 + ' − 1 의 그래프, 아래는 도함수 y = 3' + X2 + ' 의 그래프다.',
          t0: ['함수 F(x) 의 도함수가 f(x) 일 때, 곧 F′(x) = f(x) 일 때 F(x) 를 f(x) 의 <em>부정적분</em>이라 한다.'],
          rh: ['기호', '뜻'], rows: [[IN('f(x)'), 'f(x) 의 부정적분. 인티그럴 에프엑스 디엑스라고도 읽는다'], ['C', '적분상수'], ['dx', 'x 에 대하여 적분한다는 표시']],
          box: ['F′(x) = f(x) 일 때', J(IN('f(x)') + ' =', 'F(x) + C') + ' ' + CC],
          ex: ['(' + X3 + ')′ = 3' + X2 + ' 이므로 ' + J(IN('3' + X2) + ' =', X3 + ' + C')],
          t: ['f(x) 의 부정적분을 구하는 것을 <em>f(x) 를 적분한다</em>고 한다. 미분을 거꾸로 하는 셈이다.', '그림에서 x좌표가 1 인 점을 보자. 위의 세 곡선 위의 점은 y좌표가 달라도 접선의 기울기가 모두 3 이고, 이 값이 아래 그래프의 함숫값 3 × ' + sq('1') + ' = 3 이다.'] },
        { k: 'rule', h: '부정적분은 모두 F(x) + C 꼴이다', f: D5CC, cap: '두 곡선 사이의 세로 길이는 x 의 값이 무엇이든 C 로 같다.',
          box: ['함수 f(x) 의 한 부정적분을 F(x) 라 하면', 'f(x) 의 부정적분은 모두', 'F(x) + C ' + NB('(C 는 상수)') + ' 꼴이다.'],
          ex: [X2 + ' 은 2x 의 한 부정적분이다. 그래서 2x 의 부정적분은 모두 ' + X2 + ' + C 꼴이다.'],
          t: ['F(x) 와 G(x) 가 모두 f(x) 의 부정적분이라 하자. F′(x) = f(x), G′(x) = f(x) 이므로', [J('{G(x) − F(x)}′ =', 'f(x) − f(x) =', '0')], '모든 실수 x 에서 도함수가 0 인 함수는 상수함수다. 그 상수를 C 라 하면', ['G(x) − F(x) = C', 'G(x) = F(x) + C'], '부정적분을 하나만 찾으면 나머지는 C 를 붙여 모두 나타낼 수 있다.'] },
        { k: 'walk', h: '부정적분에서 처음 함수 찾기', q: '함수 f(x) 가 ' + J(IN('f(x)') + ' =', X3 + ' − 3' + X2 + ' + C') + ' 를 만족시킬 때, f(x) 를 구하시오. ' + CC,
          steps: [['f(x) = (' + X3 + ' − 3' + X2 + ' + C)′', '부정적분을 미분하면 적분하기 전의 함수 f(x) 가 된다.'],
            ['f(x) = 3' + X2 + ' − 6x', '상수 C 는 미분하면 0 이다.'],
            ['그래프로 확인하면 위는 C = 0 일 때의 부정적분 ' + NB('y = ' + X3 + ' − 3' + X2) + ', 아래는 ' + NB('y = 3' + X2 + ' − 6x') + ' 다.', '위 곡선에서 접선의 기울기가 0 인 x = 0, x = 2 에서 아래 곡선이 x축과 만난다.', D5W0]], a: 'f(x) = 3' + X2 + ' − 6x' },
        { k: 'rule', h: '적분하고 미분하면, 미분하고 적분하면', f: D5FLOW, ctl: { k: 'tabs', o: ['적분한 뒤 미분', '미분한 뒤 적분'], v: 0 },
          cap: function (v) { return [NB('y = ' + X2 + ' 을') + ' 적분한 다음 미분했다. 처음 함수로 돌아온다.', NB('y = ' + X2 + ' 을') + ' 미분한 다음 적분했다. 상수만큼 다른 함수가 모두 나온다.'][v]; },
          box: [NO('①') + NB('f(x) 의') + ' 부정적분이 존재할 때', NB(DD('{' + IN('f(x)') + '}') + ' = f(x)'), NO('②') + NB('f(x) 가') + ' 미분가능할 때', NB('∫{' + DD('f(x)') + '} dx = f(x) + C') + ' ' + CC],
          t: function (v) { return v ? [X2 + ' 을 미분하면 2x 이고, 이것을 적분하면', [J(IN('2x') + ' =', X2 + ' + C')], '2x 만 보아서는 처음 함수의 상수항이 무엇이었는지 알 수 없다. 그래서 <em>C 가 붙는다</em>.'] :
            [X2 + ' 을 적분하면 ' + TH + X3 + ' + C 이고, 이것을 미분하면', ['(' + TH + X3 + ' + C)′ = ' + X2], '적분상수는 미분하면 0 이 되어 사라진다. 그래서 <em>C 가 남지 않는다</em>.']; } },
        { k: 'walk', h: '미분한 뒤 적분한 함수', q: '함수 ' + J('f(x) =', '∫{' + DD('(' + X3 + ' − 2x)') + '} dx') + ' 에 대하여 f(0) = 3 일 때, f(2) 의 값은?',
          steps: [['f(x) = ' + X3 + ' − 2x + C', '미분한 뒤 적분하면 처음 식에 적분상수 C 가 붙는다.'],
            ['f(0) = C = 3', 'x = 0 을 넣으면 C 만 남는다.'],
            ['f(x) = ' + X3 + ' − 2x + 3', '점선은 y = ' + X3 + ' − 2x 의 그래프다. 위로 3 만큼 옮기면 점 (0, 3) 을 지난다.', D5W1],
            [J('f(2) =', '8 − 4 + 3 =', '7'), 'x = 2 를 넣는다.']], a: '7' },
        { k: 'trap', h: '적분상수를 빠뜨리는 실수', q: IN('4' + X3) + ' 를 구하시오.', f: D5T0, cap: '세 곡선 모두 x좌표가 1 인 점에서의 접선의 기울기가 4 다.',
          bad: '(' + X4 + ')′ = 4' + X3 + ' 이므로 ' + NB(IN('4' + X3) + ' = ' + X4 + ' 이다.'), good: X4 + ' + 1 의 도함수도, ' + X4 + ' − 1 의 도함수도 4' + X3 + ' 이다. ' + J(IN('4' + X3) + ' =', X4 + ' + C') + ' ' + CC + ' 다.',
          t: [X4 + ' 은 4' + X3 + ' 의 부정적분 가운데 하나일 뿐이다. ' + IN('4' + X3) + ' 는 부정적분을 모두 나타내는 기호이므로 <em>적분상수 C 를 꼭 붙인다</em>.', '구한 답은 미분해 보면 맞는지 알 수 있다. 적분하기 전의 식이 나오면 맞다.'] }
      ] },
    // ───────── 2. 부정적분의 계산 ─────────
    { id: 'xn', n: '다항함수의 부정적분', s: '지수에 1을 더하고 그 수로 나눈다', ty: [], chk: [],
      gist: { f: D5POW, box: ['n 이 양의 정수일 때', J(IN('x<sup>n</sup>') + ' =', fr('1', 'n + 1') + 'x<sup>n + 1</sup> + C'), J(IN('1') + ' =', 'x + C') + ' ' + CC],
        t: ['지수에 1 을 더하고, 그 수로 나눈다. ' + X4 + ' 을 미분하면 4' + X3 + ' 이므로 ' + X3 + ' 을 적분할 때는 ' + X4 + ' 을 4 로 나눈다.', '항마다 따로 적분하고 적분상수는 마지막에 하나만 쓴다.', [J(IN('(3' + X2 + ' − 4x + 5)') + ' =', X3 + ' − 2' + X2 + ' + 5x + C')]] },
      cards: [
        { k: 'see', h: '미분해서 1, x, ' + X2 + ', ' + X3 + ' 이 되는 함수', f: D5N, ctl: { k: 'tabs', o: ['1', 'x', X2, X3], v: 0 },
          t0: ['위 그래프의 접선의 기울기가 아래 그래프의 함숫값이 되는 함수를 하나씩 찾아보자.'],
          cap: function (v) { return ['위는 y = x, 아래는 그 도함수 y = 1 의 그래프다.', '위는 y = ' + HF + X2 + ', 아래는 그 도함수 y = x 의 그래프다.', '위는 y = ' + TH + X3 + ', 아래는 그 도함수 y = ' + X2 + ' 의 그래프다.', '위는 y = ' + QT + X4 + ', 아래는 그 도함수 y = ' + X3 + ' 의 그래프다.'][v]; },
          t: function (v) { return [['(x)′ = 1 이므로', [J(IN('1') + ' =', 'x + C')], '직선 y = x 의 기울기는 어디에서나 1 이다.'],
            ['(' + X2 + ')′ = 2x 는 x 의 2배다. 그래서 ' + X2 + ' 을 2 로 나눈다.', ['(' + HF + X2 + ')′ = ' + HF + ' × 2x = x', J(IN('x') + ' =', HF + X2 + ' + C')]],
            ['(' + X3 + ')′ = 3' + X2 + ' 은 ' + X2 + ' 의 3배다. 그래서 ' + X3 + ' 을 3 으로 나눈다.', ['(' + TH + X3 + ')′ = ' + TH + ' × 3' + X2 + ' = ' + X2, J(IN(X2) + ' =', TH + X3 + ' + C')]],
            ['(' + X4 + ')′ = 4' + X3 + ' 은 ' + X3 + ' 의 4배다. 그래서 ' + X4 + ' 을 4 로 나눈다.', ['(' + QT + X4 + ')′ = ' + QT + ' × 4' + X3 + ' = ' + X3, J(IN(X3) + ' =', QT + X4 + ' + C')]]][v]; } },
        { k: 'rule', h: 'x<sup>n</sup> 의 부정적분', f: D5POW, cap: 'x좌표가 1 인 점에서 y = ' + X4 + ' 의 접선의 기울기는 4, y = ' + QT + X4 + ' 의 접선의 기울기는 1 이다.',
          box: ['n 이 양의 정수일 때', J(IN('x<sup>n</sup>') + ' =', fr('1', 'n + 1') + 'x<sup>n + 1</sup> + C'), J(IN('1') + ' =', 'x + C') + ' ' + CC],
          ex: [J(IN(X3) + ' =', QT + X4 + ' + C'), J(IN(X5) + ' =', fr('1', '6') + X6 + ' + C')],
          t: ['<em>지수에 1 을 더하고, 그 수로 나눈다.</em>', '그냥 ' + X4 + ' 으로 두면 도함수가 4' + X3 + ' 이라 기울기가 4배로 커진다. 4 로 나누면 도함수가 ' + X3 + ' 이 된다.', IN('1') + ' 는 간단히 ∫dx 로 쓰기도 한다.'] },
        { k: 'rule', h: '실수배, 합, 차의 부정적분', f: D5SUM, cap: 'x = 1 에서 두 함숫값 1 과 3 을 더하면 4 다. 붉은 곡선은 푸른 곡선과 직선의 함숫값을 더한 것이다.',
          box: ['두 함수 f(x), g(x) 의 부정적분이 존재할 때', J(IN('kf(x)') + ' =', 'k' + IN('f(x)')) + ' ' + NB('(k 는 0 이 아닌 실수)'), J(IN('{f(x) + g(x)}') + ' =', IN('f(x)') + ' + ' + IN('g(x)')), J(IN('{f(x) − g(x)}') + ' =', IN('f(x)') + ' − ' + IN('g(x)'))],
          ex: [J(IN('(2x + 3)') + ' =', '2' + IN('x') + ' + 3' + IN('1') + ' =', X2 + ' + 3x + C')],
          t: ['항마다 따로 적분해서 더하면 된다.', '항마다 적분상수가 나오지만 상수끼리 더한 것도 상수다. 그래서 <em>적분상수 C 는 마지막에 하나만</em> 쓴다.', '그림은 2x 의 부정적분 ' + X2 + ' 과 3 의 부정적분 3x 를 더해 2x + 3 의 부정적분 ' + X2 + ' + 3x 를 얻은 것이다.'] },
        { k: 'walk', h: '항마다 적분하기', q: IN('(3' + X2 + ' − 4x + 5)') + ' 를 구하시오.',
          steps: [[J(IN('(3' + X2 + ' − 4x + 5)') + ' =', '3' + IN(X2) + ' − 4' + IN('x') + ' + 5' + IN('1')), '항마다 나누고 계수를 앞으로 꺼낸다.'],
            ['3 × ' + TH + X3 + ' − 4 × ' + HF + X2 + ' + 5x + C', '적분상수는 마지막에 하나만 쓴다.'],
            [X3 + ' − 2' + X2 + ' + 5x + C', '미분하면 3' + X2 + ' − 4x + 5 가 되어 처음 식과 같다.'],
            ['그래프로 확인하면 위는 C = 0 일 때의 부정적분, 아래는 ' + NB('y = 3' + X2 + ' − 4x + 5') + ' 다.', 'x좌표가 1 인 점에서 위 곡선의 접선의 기울기 4 와 아래 곡선의 함숫값 4 가 같다.', D5W3]], a: X3 + ' − 2' + X2 + ' + 5x + C ' + CC },
        { k: 'walk', h: '전개한 다음 적분하기', q: IN('(x + 1)(x − 3)') + ' 를 구하시오.',
          steps: [['(x + 1)(x − 3) = ' + X2 + ' − 2x − 3', '곱으로 된 식은 먼저 전개한다.'],
            [J(IN('(' + X2 + ' − 2x − 3)') + ' =', TH + X3 + ' − ' + X2 + ' − 3x + C'), '항마다 적분한다.'],
            ['그래프로 확인하면 위는 C = 0 일 때의 부정적분, 아래는 ' + NB('y = ' + X2 + ' − 2x − 3') + ' 이다.', '아래 곡선이 x축과 만나는 x = −1, x = 3 에서 위 곡선의 접선의 기울기가 0 이다.', D5W4]], a: TH + X3 + ' − ' + X2 + ' − 3x + C ' + CC },
        { k: 'walk', h: '합쳐서 약분하기', q: IN(fr(X3, X2 + ' + 1')) + ' + ' + IN(fr('x', X2 + ' + 1')) + ' 를 구하시오.',
          steps: [['∫(' + fr(X3, X2 + ' + 1') + ' + ' + fr('x', X2 + ' + 1') + ') dx', '두 부정적분의 합은 두 함수를 더한 함수의 부정적분이다.'],
            [J(fr(X3 + ' + x', X2 + ' + 1') + ' =', fr('x(' + X2 + ' + 1)', X2 + ' + 1') + ' =', 'x'), '그림에서 두 곡선의 함숫값을 더하면 직선 y = x 가 된다.', D5W5],
            [J(IN('x') + ' =', HF + X2 + ' + C'), '따로 적분하기 어려운 식도 합치면 간단해질 수 있다.']], a: HF + X2 + ' + C ' + CC },
        { k: 'trap', h: '곱을 따로 적분하는 실수', q: IN('x(x + 2)') + ' 를 구하시오.', f: D5T1, cap: '푸른 곡선은 적분할 함수 y = ' + X2 + ' + 2x, 붉은 점선은 잘못 구한 답을 미분한 y = ' + X3 + ' + 3' + X2 + ' 이다.',
          bad: 'x 를 적분하면 ' + HF + X2 + ', x + 2 를 적분하면 ' + HF + X2 + ' + 2x 이므로 둘을 곱해 ' + NB(QT + X4 + ' + ' + X3 + ' + C 다.'), good: NB('x(x + 2) = ' + X2 + ' + 2x 로') + ' 전개한 다음 적분한다. ' + J(IN('(' + X2 + ' + 2x)') + ' =', TH + X3 + ' + ' + X2 + ' + C') + ' 다.',
          t: ['잘못 구한 답을 미분하면 ' + X3 + ' + 3' + X2 + ' 이 되어 ' + X2 + ' + 2x 와 다르다.', '합과 차는 나누어 적분할 수 있지만 <em>곱은 나누어 적분할 수 없다</em>. 먼저 전개한다.'] }
      ] },
    // ───────── 3. 조건으로 함수 구하기 ─────────
    { id: 'fromd', n: '도함수에서 함수 구하기', s: '한 점의 값이 적분상수를 정한다', ty: ['fromd', 'tanint', 'fp2', 'extf', 'fplim'], chk: ['C5.fromd'],
      gist: { f: D5R1, box: ['f′(x) 와 함숫값 f(a) 가 주어졌을 때', NO('①') + NB('f(x) = ' + IN('f′(x)') + ' 를') + ' C 를 넣어 구한다.', NO('②') + NB('x = a 를') + ' 넣어 C 의 값을 구한다.'],
        t: ['예를 들어 f′(x) = 4x, f(1) = 5 이면', ['f(x) = 2' + X2 + ' + C', NB('f(1) = 2 + C = 5 에서') + ' ' + NB('C = 3'), 'f(x) = 2' + X2 + ' + 3'], '주어진 값이 f(1) 이면 식 전체에 x = 1 을 넣는다. C 는 f(1) 의 값이 아니다.'] },
      cards: [
        { k: 'see', h: '한 점이 곡선을 고른다', f: D5C, ctl: { k: 'step', min: 0, max: 4, v: 0, dn: '◀ 내리기', up: '올리기 ▶', lab: function (v) { return 'C = ' + sgn(v - 1); } },
          t0: ['f′(x) = 2x 인 함수는 f(x) = ' + X2 + ' + C 다. 이 가운데 그래프가 점 (1, 3) 을 지나는 것을 찾아보자.'],
          cap: function (v) { var c = v - 1; return '곡선 y = ' + X2 + (c ? (c < 0 ? ' − ' + (-c) : ' + ' + c) : '') + [' 은', ' 은', ' 은', ' 는', ' 은'][v] + (v === 3 ? ' 점 (1, 3) 을 지난다.' : ' 점 (1, 3) 을 지나지 않는다.'); },
          t: ['C 의 값에 따라 곡선이 위아래로 움직인다. 점 (1, 3) 을 지나는 곡선은 하나뿐이다.', '그려 보지 않아도 ' + NB('y = ' + X2 + ' + C 에') + ' x = 1, y = 3 을 넣으면 알 수 있다.', ['3 = ' + sq('1') + ' + C', 'C = 2'], '한 점에서의 함숫값을 알면 <em>적분상수가 하나로 정해진다</em>.'] },
        { k: 'rule', h: '도함수와 한 점의 값으로 함수 구하기', f: D5R1, cap: '점선 y = 2' + X2 + ' 을 위로 3 만큼 옮기면 점 (1, 5) 를 지난다.',
          box: ['f′(x) 와 함숫값 f(a) 가 주어졌을 때', NO('①') + NB('f(x) = ' + IN('f′(x)') + ' 를') + ' C 를 넣어 구한다.', NO('②') + NB('x = a 를') + ' 넣어 C 의 값을 구한다.'],
          ex: ['f′(x) = 4x, f(1) = 5 이면 ' + J('f(x) =', '2' + X2 + ' + C'), NB('f(1) = 2 + C = 5 에서') + ' ' + NB('C = 3 이므로') + ' ' + NB('f(x) = 2' + X2 + ' + 3')],
          t: ['② 에서는 ① 에서 구한 식 <em>전체</em>에 x = a 를 넣는다.', '그래프가 점 (a, b) 를 지난다는 말은 f(a) = b 와 같은 뜻이다.', '곡선 y = f(x) 위의 점 (x, f(x)) 에서의 접선의 기울기가 주어지면 그 식이 f′(x) 다.'] },
        { k: 'walk', h: '함숫값이 주어진 경우', q: '함수 f(x) 에 대하여 f′(x) = −2x + 3, f(0) = 1 일 때, f(2) 의 값은?', f: D5A1Q, cap: '도함수 y = −2x + 3 의 그래프다.',
          steps: [[J('f(x) =', IN('(−2x + 3)') + ' =', '−' + X2 + ' + 3x + C'), '도함수를 적분하면 f(x) 가 된다.'],
            ['f(0) = C = 1', 'x = 0 에서의 함숫값이 C 를 정한다.'],
            ['f(x) = −' + X2 + ' + 3x + 1', 'C 의 자리에 1 을 넣는다.'],
            [J('f(2) =', '−4 + 6 + 1 =', '3'), '그림은 y = f(x) 의 그래프다. 점 (0, 1) 을 지난다.', D5A1]], a: '3' },
        { k: 'walk', h: '도함수의 식 안에 함숫값이 있을 때', q: '다항함수 f(x) 가 모든 실수 x 에 대하여 f′(x) = 3' + X2 + ' − 2f(1)x 를 만족시키고 f(0) = 3 일 때, f(2) 의 값은?',
          steps: [['f(1) = k 로 놓으면 f′(x) = 3' + X2 + ' − 2kx', 'f(1) 은 x 의 값에 따라 달라지지 않는 수 하나다. 문자 k 로 이름을 붙이면 여느 도함수와 같은 꼴이 된다.'],
            [J('f(x) =', IN('(3' + X2 + ' − 2kx)') + ' =', X3 + ' − k' + X2 + ' + C'), 'k 를 상수로 보고 항마다 적분한다.'],
            ['f(0) = C = 3', 'x = 0 에서의 함숫값이 C 를 정한다.'],
            ['f(1) = 1 − k + 3 = k 에서 k = 2', 'k 는 f(1) 이었다. x = 1 을 넣은 값이 다시 k 가 되어야 하므로 k 만의 식이 나온다.'],
            [J('f(2) =', '8 − 2 × 4 + 3 =', '3'), 'f(x) = ' + X3 + ' − 2' + X2 + ' + 3 이다. 미분하면 3' + X2 + ' − 4x 이고 2f(1) = 4 이므로 처음 식과 맞는다.']], a: '3' },
        { k: 'walk', h: '접선의 기울기가 주어진 곡선', q: '점 (1, 2) 를 지나는 곡선 y = f(x) 위의 점 (x, f(x)) 에서의 접선의 기울기가 3' + X2 + ' − 4x 일 때, f(−1) 의 값은?', f: D5A2Q, cap: '접선의 기울기를 나타내는 y = 3' + X2 + ' − 4x 의 그래프다.',
          steps: [['f′(x) = 3' + X2 + ' − 4x', '점 (x, f(x)) 에서의 접선의 기울기가 f′(x) 다.'],
            [J('f(x) =', IN('(3' + X2 + ' − 4x)') + ' =', X3 + ' − 2' + X2 + ' + C'), '항마다 적분한다.'],
            [NB('f(1) = 1 − 2 + C = 2 에서') + ' ' + NB('C = 3'), '곡선이 점 (1, 2) 를 지난다.'],
            [J('f(−1) =', '−1 − 2 + 3 =', '0'), 'f(x) = ' + X3 + ' − 2' + X2 + ' + 3 이다. 점 (1, 2) 에서 그은 붉은 접선의 기울기는 3 − 4 = −1 이다.', D5A2]], a: '0' },
        { k: 'walk', h: '도함수의 그래프에서 극솟값 구하기', q: '삼차함수 f(x) 의 도함수 y = f′(x) 의 그래프가 그림과 같다. f(x) 의 극댓값이 4 일 때, 극솟값은?', f: D5A3Q,
          steps: [['f′(x) = ax(x − 2) 로 놓는다.', '삼차함수의 도함수는 이차함수이고, 그 그래프가 x축과 x = 0, x = 2 에서 만난다. a 는 0 이 아닌 상수다.'],
            [NB('f′(1) = −a = −3 에서') + ' ' + NB('a = 3'), '그래프가 점 (1, −3) 을 지난다. f′(x) = 3' + X2 + ' − 6x 다.'],
            [J('f(x) =', IN('(3' + X2 + ' − 6x)') + ' =', X3 + ' − 3' + X2 + ' + C'), '도함수를 적분한다.'],
            ['f(0) = C = 4', 'x = 0 의 좌우에서 f′(x) 의 부호가 양에서 음으로 바뀌므로 f(x) 는 x = 0 에서 극대다. 극댓값이 f(0) 이다.'],
            [J('f(2) =', '8 − 12 + 4 =', '0'), 'x = 2 의 좌우에서는 음에서 양으로 바뀌므로 극솟값은 f(2) 다.', D5A3]], a: '0' },
        { k: 'walk', h: '구간마다 도함수가 다른 경우', q: '실수 전체의 집합에서 연속인 함수 f(x) 의 도함수가 ' + NB('f′(x) = ' + cases([['2x', '(x' + LT + '1)'], ['−2', '(x' + GT + '1)']])) + ' 이고 f(0) = 1 일 때, f(3) 의 값은?', f: D5A4Q, cap: 'y = f′(x) 의 그래프다. x = 1 에서 끊어져 있다.',
          steps: [[NB('x' + LT + '1 일 때') + ' ' + NB('f(x) = ' + X2 + ' + ' + C1), '2x 를 적분한다.'],
            [NB('f(0) = ' + C1 + ' = 1 이므로') + ' ' + NB('f(x) = ' + X2 + ' + 1'), '0 은 1 보다 작으므로 이 식에 넣는다.'],
            [NB('x' + GT + '1 일 때') + ' ' + NB('f(x) = −2x + ' + C2), '−2 를 적분한다. 구간이 다르면 적분상수도 다르게 쓴다.'],
            [NB('1 + 1 = −2 + ' + C2 + ' 에서') + ' ' + NB(C2 + ' = 4'), 'f(x) 가 x = 1 에서 연속이므로 x = 1 에서의 좌극한과 우극한이 같다.'],
            [J('f(3) =', '−6 + 4 =', '−2'), '그림에서 곡선과 직선이 점 (1, 2) 에서 이어진다.', D5A4]], a: '−2' },
        { k: 'trap', h: '함숫값을 그대로 C 로 쓰는 실수', q: 'f′(x) = 2x, f(1) = 3 일 때, f(x) 를 구하시오.', f: D5T2, cap: '푸른 곡선 y = ' + X2 + ' + 2 는 점 (1, 3) 을 지나고, 붉은 점선 y = ' + X2 + ' + 3 은 지나지 않는다.',
          bad: 'f(x) = ' + X2 + ' + C 이고 f(1) = 3 이므로 C = 3 이다. ' + NB('f(x) = ' + X2 + ' + 3 이다.'), good: NB('f(1) = 1 + C = 3 이므로') + ' ' + NB('C = 2 다.') + ' ' + NB('f(x) = ' + X2 + ' + 2 다.'),
          t: ['C 가 그대로 남는 것은 x = 0 을 넣었을 때다. f(0) = 0 + C = C 이기 때문이다.', '주어진 값이 f(1) 이면 <em>식 전체에 x = 1 을 넣어</em> C 를 구한다.'] }
      ] },
    // ───────── 4. 정적분의 뜻 ─────────
    { id: 'area', n: '정적분의 뜻', s: 'x축 위의 넓이에서 아래의 넓이를 뺀다', ty: ['gint'], chk: ['C5.gint'],
      gist: { f: D5S12(0), box: ['닫힌구간 [a, b] 에서 연속인 함수 f(x) 의 그래프와 x축 및 두 직선 x = a, x = b 로 둘러싸인 도형에서', NB('f(x) ≥ 0 인') + ' 부분의 넓이를 ' + S1 + ', ' + NB('f(x) ≤ 0 인') + ' 부분의 넓이를 ' + S2 + ' 라 할 때', J(DI('a', 'b', 'f(x)') + ' =', S1 + ' − ' + S2)],
        t: ['그래프에서 구할 때는 x축 위의 넓이를 더하고 x축 아래의 넓이를 뺀다.', '삼각형, 사각형처럼 넓이를 아는 도형으로 나누어 구한다.'] },
      cards: [
        { k: 'hook', h: '받은 물의 양은 넓이로 보인다', f: D5RATE, ctl: { k: 'tabs', o: ['일정할 때', '변할 때', '더 가늘게'], v: 0 },
          t0: ['물이 들어오는 빠르기의 그래프에서 4분 동안 받은 물의 양을 찾아보자.'],
          cap: function (v) { return ['물이 1분에 ' + un('3', 'L', ' 씩') + ' 일정하게 들어왔다. 직사각형의 넓이 3 × 4 = 12 가 받은 물의 양 ' + un('12', 'L', ' 다.'), '시간을 1분씩 넷으로 나누었다. 직사각형 하나의 넓이가 1분 동안 받은 양에 가깝다.', '시간을 15초씩 16개로 나누었다. 빈틈이 줄어 곡선 아래의 도형과 거의 같아졌다.'][v]; },
          t: function (v) { return [['(1분에 들어오는 양) × (시간) 은 가로가 시간, 세로가 빠르기인 <em>직사각형의 넓이</em>다.'], ['빠르기가 시간에 따라 변해도 짧은 시간 동안은 거의 일정하다.', '각 1분 동안 가장 느릴 때의 빠르기로 일정하게 들어온다고 보고 직사각형의 넓이를 모두 더하면 받은 양에 가까운 값이 된다. 곡선과 직사각형 사이의 빈틈만큼 실제보다 적다.'], ['잘게 나눌수록 직사각형의 넓이의 합은 <em>곡선 아래의 넓이</em>에 가까워진다. 빠르기가 변할 때도 받은 물의 양은 그래프와 가로축 사이의 넓이로 나타난다.', '이 넓이를 나타내는 값이 정적분이다.']][v]; } },
        { k: 'word', h: '정적분', f: D5AREA, ctl: { k: 'tabs', o: ['정적분의 뜻', '숫자 예'], v: 0 },
          cap: function (v) { return v ? '색칠한 도형은 ' + BT(1, 3) + ' 높이가 2 인 사다리꼴이다.' : '곡선 y = f(x) 와 x축 및 두 직선 x = a, x = b 로 둘러싸인 도형의 넓이가 <i>S</i> 다.'; },
          t0: ['함수 f(x) 가 닫힌구간 [a, b] 에서 연속이고 ' + NB('f(x) ≥ 0 일 때,') + ' 곡선 y = f(x) 와 x축 및 두 직선 x = a, x = b 로 둘러싸인 도형의 넓이 <i>S</i> 를 f(x) 의 a 에서 b 까지의 <em>정적분</em>이라 한다.'],
          rh: ['기호', '이름'], rows: [[DI('a', 'b', 'f(x)'), 'f(x) 의 a 에서 b 까지의 정적분'], ['a', '아래끝'], ['b', '위끝'], ['[a, b]', '적분 구간']],
          ex: [DI('0', '2', '(x + 1)') + ' 는 ' + BT(1, 3) + ' 높이가 2 인 사다리꼴의 넓이이므로', J(DI('0', '2', '(x + 1)') + ' =', HF + ' × (1 + 3) × 2 =', '4')],
          t: ['부정적분은 <em>함수</em>이고 정적분은 <em>하나의 수</em>다. 그래서 정적분에는 적분상수가 붙지 않는다.', '적분하는 변수의 글자를 바꾸어도 넓이는 그대로다.', [J(DI('a', 'b', 'f(x)') + ' =', DI('a', 'b', 'f(t)', 'dt'))]] },
        { k: 'rule', h: 'x축 아래의 넓이는 뺀다', f: D5S12, ctl: { k: 'tabs', o: ['정적분의 뜻', '숫자 예'], v: 0 },
          cap: function (v) { return v ? 'x축 위의 삼각형의 넓이는 2, 아래의 삼각형의 넓이는 ' + HF + ' 이다.' : '푸른 부분의 넓이가 ' + S1 + ', 붉은 부분의 넓이가 ' + S2 + ' 다.'; },
          box: ['닫힌구간 [a, b] 에서 연속인 함수 f(x) 의 그래프와 x축 및 두 직선 x = a, x = b 로 둘러싸인 도형에서', NB('f(x) ≥ 0 인') + ' 부분의 넓이를 ' + S1 + ', ' + NB('f(x) ≤ 0 인') + ' 부분의 넓이를 ' + S2 + ' 라 할 때', J(DI('a', 'b', 'f(x)') + ' =', S1 + ' − ' + S2)],
          ex: [J(DI('0', '3', '(x − 1)') + ' =', '2 − ' + HF + ' =', fr('3', '2'))],
          t: ['물통으로 보면 f(x) ' + LT.trim() + ' 0 인 동안은 물이 빠져나간다. 들어온 양 ' + S1 + ' 에서 빠져나간 양 ' + S2 + ' 를 뺀 것이 <em>늘어난 양</em>이다.', '넓이 ' + S1 + ', ' + S2 + ' 는 0 이상이지만 정적분의 값은 음수일 수도 있다. ' + NB(S1 + LT + S2 + ' 이면') + ' 정적분은 음수다.'] },
        { k: 'rule', h: '아래끝과 위끝의 크기', f: D5REV, ctl: { k: 'tabs', o: ['1 에서 3', '3 에서 1', '2 에서 2'], v: 0 },
          cap: function (v) { return [J(DI('1', '3', 'x') + ' =', HF + ' × (1 + 3) × 2 =', '4'), J(DI('3', '1', 'x') + ' =', '−' + DI('1', '3', 'x') + ' =', '−4'), J(DI('2', '2', 'x') + ' =', '0') + ' 이다. 폭이 없으므로 넓이도 없다.'][v]; },
          t0: ['함수 f(x) = x 의 정적분을 아래끝과 위끝을 바꾸어 가며 구해 보자.'],
          box: ['두 수 a, b 를 포함하는 닫힌구간에서 연속인 함수 f(x) 에 대하여', NB('a = b 일 때') + ' ' + NB(DI('a', 'a', 'f(x)') + ' = 0'), NB('a' + GT + 'b 일 때') + ' ' + NB(DI('a', 'b', 'f(x)') + ' = −' + DI('b', 'a', 'f(x)'))],
          ex: [J(DI('3', '1', 'x') + ' =', '−' + DI('1', '3', 'x') + ' =', '−4')],
          t: ['시간을 거꾸로 돌리면 받던 물이 도로 빠져나간다. 그래서 <em>아래끝과 위끝을 바꾸면 부호가 바뀐다</em>.'] },
        { k: 'walk', h: '넓이로 정적분 구하기', q: '정적분 ' + DI('0', '4', '(x − 1)') + ' 의 값을 구하시오.', f: D5V4A, cap: 'x축 위의 삼각형의 넓이를 ' + S1 + ', 아래의 삼각형의 넓이를 ' + S2 + ' 라 하자.',
          steps: [['직선 y = x − 1 은 x축과 점 (1, 0) 에서 만난다.', '여기서 함숫값의 부호가 바뀐다.'],
            [J(S1 + ' =', HF + ' × 3 × 3 =', fr('9', '2')), 'x = 1 에서 x = 4 까지 x축 위에 있는 삼각형이다. 밑변의 길이와 높이가 모두 3 이다.'],
            [J(S2 + ' =', HF + ' × 1 × 1 =', HF), 'x = 0 에서 x = 1 까지 x축 아래에 있는 삼각형이다.'],
            [J(DI('0', '4', '(x − 1)') + ' =', fr('9', '2') + ' − ' + HF + ' =', '4'), 'x축 위의 넓이에서 아래의 넓이를 뺀다.', D5V4B]], a: '4' },
        { k: 'walk', h: '반원의 넓이로 구하기', q: '정적분 ' + DI('−2', '2', rt('4 − ' + X2)) + ' 의 값을 구하시오.',
          steps: [[NB('y = ' + rt('4 − ' + X2) + ' 의') + ' 양변을 제곱하면 ' + NB(X2 + ' + y<sup>2</sup> = 4'), NB('y ≥ 0 이므로') + ' 중심이 원점이고 반지름의 길이가 2 인 원의 위쪽 반이다.', D5V5],
            [J(HF + ' × π × ' + sq('2') + ' =', '2π'), NB(rt('4 − ' + X2) + ' ≥ 0 이므로') + ' 정적분의 값은 반원의 넓이와 같다.']], a: '2π' },
        { k: 'walk', h: '선분으로 이루어진 그래프의 정적분', q: '닫힌구간 [0, 4] 에서 정의된 함수 y = f(x) 의 그래프가 그림과 같을 때, ' + DI('0', '4', 'f(x)') + ' 의 값은?', f: D5V6A,
          steps: [['x = 3 에서 함숫값의 부호가 바뀐다.', '두 점 (2, 2), (4, −2) 를 잇는 선분이 x축과 만나는 점이 (3, 0) 이다.'],
            ['x축 위의 넓이는 ' + J('2 × 2 + ' + HF + ' × 1 × 2 =', '5'), '한 변의 길이가 2 인 정사각형과, 밑변의 길이가 1 이고 높이가 2 인 직각삼각형이다.'],
            ['x축 아래의 넓이는 ' + J(HF + ' × 1 × 2 =', '1'), 'x = 3 에서 x = 4 까지의 직각삼각형이다.'],
            [J(DI('0', '4', 'f(x)') + ' =', '5 − 1 =', '4'), 'x축 위의 넓이에서 아래의 넓이를 뺀다.', D5V6B]], a: '4' },
        { k: 'trap', h: '넓이와 정적분을 같게 보는 실수', q: '정적분 ' + DI('0', '3', '(2 − 2x)') + ' 의 값을 구하시오.', f: D5T3, cap: 'x축 위의 삼각형의 넓이는 1, 아래의 삼각형의 넓이는 4 다.',
          bad: '색칠한 두 삼각형의 넓이를 더하면 되므로 1 + 4 = 5 다.', good: 'x축 아래에 있는 부분의 넓이는 빼야 한다. ' + J(DI('0', '3', '(2 − 2x)') + ' =', '1 − 4 =', '−3') + ' 이다.',
          t: ['색칠한 부분의 넓이의 합은 5 가 맞지만 그것은 정적분의 값이 아니다. 정적분은 <em>x축 위의 넓이에서 아래의 넓이를 뺀 값</em>이다.', '적분 구간에서 늘 f(x) ≥ 0 일 때만 정적분의 값과 넓이가 같다.'] }
      ] },
    // ───────── 5. 적분과 미분의 관계 ─────────
    { id: 'fx', n: '적분과 미분의 관계', s: '넓이를 미분하면 함숫값이 된다', ty: ['Fp'], chk: ['C5.Fp'],
      gist: { f: D5MM, box: ['함수 f(x) 가 닫힌구간 [a, b] 에서 연속일 때', NB(DD(DI('a', 'x', 'f(t)', 'dt')) + ' = f(x)') + ' ' + NB('(단, a' + LT + 'x' + LT + 'b)')],
        t: ['아래끝이 상수이고 위끝이 x 인 정적분을 미분하면, 적분하던 함수의 t 자리에 x 를 넣은 것이 된다.', '예를 들어', [NB('F(x) = ' + DI('0', 'x', '(' + T2 + ' − 4)', 'dt') + ' 이면') + ' ' + NB('F′(x) = ' + X2 + ' − 4')], '적분할 필요 없이 바로 구한다.'] },
      cards: [
        { k: 'see', h: '위끝을 움직이면 넓이가 함수가 된다', f: D5GROW, ctl: { k: 'step', min: 0, max: 3, v: 0, dn: '◀ 앞으로', up: '다음 ▶', lab: function (v) { return 'x = ' + v; } },
          t0: ['직선 y = t + 1 과 t축 사이의 넓이를 0 에서 x 까지 구한 값을 <i>S</i>(x) 라 하자. x 를 0 에서 3 까지 움직여 보자.', [NB('<i>S</i>(x) = ' + DI('0', 'x', '(t + 1)', 'dt'))]],
          cap: function (v) { return v ? BT(1, v + 1) + ' 높이가 ' + v + ' 인 사다리꼴이므로 ' + J('<i>S</i>(' + v + ') =', ['', fr('3', '2'), '4', fr('15', '2')][v]) + ['', ' 이다.', ' 다.', ' 다.'][v] : 'x = 0 이면 폭이 없으므로 <i>S</i>(0) = 0 이다. 단추를 눌러 넓이를 늘려 보자.'; },
          t: ['위끝 x 가 정해질 때마다 넓이가 하나씩 정해진다. 그래서 정적분이 <em>x 의 함수</em>가 된다. 사다리꼴의 넓이로 식을 쓰면', [J('<i>S</i>(x) =', HF + ' × {1 + (x + 1)} × x =', HF + X2 + ' + x')], '이것을 미분하면', ['<i>S</i>′(x) = x + 1'], '처음 직선의 식 t + 1 에서 t 자리에 x 를 넣은 것과 같다.', '위끝은 x 로, 적분하는 변수는 t 로 <em>글자를 다르게</em> 쓴다.'] },
        { k: 'see', h: '얇은 띠의 넓이를 폭으로 나누면', f: D5STRIP, ctl: { k: 'tabs', o: ['h = 1', 'h = 0.5', 'h = 0.1'], v: 0 },
          t0: ['넓이 ' + NB('<i>S</i>(x) = ' + DI('0', 'x', '(t + 1)', 'dt') + ' 의') + ' x = 1 에서의 순간변화율을 그림으로 구해 보자. x 가 1 에서 1 + h 까지 늘어나면 넓이는 노란 띠만큼 늘어난다.'],
          cap: function (v) { return ['띠의 폭이 1 이면 ' + NB('(넓이) ÷ h = 2.5 ÷ 1 = 2.5'), '띠의 폭이 0.5 이면 ' + NB('(넓이) ÷ h = 1.125 ÷ 0.5 = 2.25'), '띠의 폭이 0.1 이면 ' + NB('(넓이) ÷ h = 0.205 ÷ 0.1 = 2.05')][v]; },
          t: ['띠가 얇아질수록 띠는 높이가 2 인 직사각형에 가까워진다. (띠의 넓이) ÷ (폭) 은 띠의 높이, 곧 x = 1 에서의 함숫값 1 + 1 = 2 에 가까워진다.', [J('<i>S</i>′(1) =', lim('h→0', fr('<i>S</i>(1 + h) − <i>S</i>(1)', 'h')) + ' =', '2')], '넓이의 순간변화율은 그 x 의 값에서의 <em>함숫값</em>이다.'] },
        { k: 'rule', h: '적분과 미분의 관계', f: D5MM, cap: '노란 띠의 넓이는 푸른 테두리의 작은 직사각형의 넓이보다 크거나 같고, 붉은 테두리의 큰 직사각형의 넓이보다 작거나 같다.',
          box: ['함수 f(x) 가 닫힌구간 [a, b] 에서 연속일 때', NB(DD(DI('a', 'x', 'f(t)', 'dt')) + ' = f(x)') + ' ' + NB('(단, a' + LT + 'x' + LT + 'b)')],
          ex: [J(DD(DI('1', 'x', '(' + T2 + ' + 3t)', 'dt')) + ' =', X2 + ' + 3x')],
          t: ['그림처럼 ' + NB('f(t) ≥ 0 이고') + ' ' + NB('Δx' + GT + '0 인') + ' 경우를 보자. 넓이 ' + NB('<i>S</i>(x) = ' + DI('a', 'x', 'f(t)', 'dt') + ' 가') + ' 늘어난 양을 Δ<i>S</i>, 닫힌구간 [x, x + Δx] 에서 f(t) 의 최솟값을 m, 최댓값을 <i>M</i> 이라 하면', ['mΔx ≤ Δ<i>S</i> ≤ <i>M</i>Δx', NB('m ≤ ' + fr('Δ<i>S</i>', 'Δx') + ' ≤ <i>M</i>')], 'f(x) 가 연속이므로 Δx 가 0 에 가까워지면 m 과 <i>M</i> 이 모두 f(x) 에 가까워진다. 그 사이에 있는 ' + fr('Δ<i>S</i>', 'Δx') + ' 도 f(x) 에 가까워진다.', ['<i>S</i>′(x) = f(x)'], 'Δx 가 음수일 때나 f(t) 가 음수가 되는 경우에도 같은 결과를 얻는다.'] },
        { k: 'see', h: '아래끝이 달라도 도함수는 같다', f: D5LOW, ctl: { k: 'tabs', o: ['0 부터', '1 부터', '2 부터'], v: 0 },
          t0: ['함수 y = 2t 를 아래끝을 0, 1, 2 로 바꾸어 가며 x 까지 적분했다. 아래 그림은 그 정적분을 x 의 함수로 나타낸 것이다.'],
          cap: function (v) { return [J(DI('0', 'x', '2t', 'dt') + ' =', X2) + ' 이고 x = 3 일 때 9 다.', J(DI('1', 'x', '2t', 'dt') + ' =', X2 + ' − 1') + ' 이고 x = 3 일 때 8 이다.', J(DI('2', 'x', '2t', 'dt') + ' =', X2 + ' − 4') + ' 이고 x = 3 일 때 5 다.'][v]; },
          t: ['아래끝을 바꾸면 값은 달라지지만 세 함수는 서로 상수만큼 다를 뿐이다. 그래서 미분하면 모두 2x 다.', '세 함수 ' + X2 + ', ' + X2 + ' − 1, ' + X2 + ' − 4 는 모두 2x 의 부정적분이다. 이처럼 <em>위끝이 x 인 정적분은 적분하던 함수의 한 부정적분</em>이다.'] },
        { k: 'walk', h: '미분계수 구하기', q: '함수 ' + NB('F(x) = ' + DI('2', 'x', '(' + T2 + ' − t − 5)', 'dt') + ' 에') + ' 대하여 F′(3) 의 값은?', f: D5X1A, cap: '적분하던 함수 y = ' + T2 + ' − t − 5 의 그래프다.',
          steps: [['F′(x) = ' + X2 + ' − x − 5', T2 + ' − t − 5 는 연속함수다. 위끝이 x 인 정적분을 미분하면 t 자리에 x 를 넣은 식이 된다. 아래끝 2 는 도함수에 영향을 주지 않는다.'],
            [J('F′(3) =', '9 − 3 − 5 =', '1'), 'F′(x) 의 그래프에서 x = 3 일 때의 함숫값이다.', D5X1B]], a: '1' },
        { k: 'walk', h: '아래끝이 x 인 정적분의 미분', q: '함수 ' + NB('F(x) = ' + DI('x', '3', '(' + T2 + ' + 1)', 'dt') + ' 에') + ' 대하여 F′(1) 의 값은?', f: D5X2, cap: 'x 가 커지면 색칠한 부분의 왼쪽 끝이 오른쪽으로 움직여 넓이가 줄어든다.',
          steps: [['F(x) = −' + DI('3', 'x', '(' + T2 + ' + 1)', 'dt'), '아래끝과 위끝을 바꾸면 부호가 바뀐다. 이제 위끝이 x 다.'],
            ['F′(x) = −(' + X2 + ' + 1)', '연속함수 ' + T2 + ' + 1 의 t 자리에 x 를 넣고 음의 부호는 그대로 둔다.'],
            [J('F′(1) =', '−(1 + 1) =', '−2'), '넓이가 줄어들고 있으므로 음수가 나온다.']], a: '−2' },
        { k: 'trap', h: '두 끝이 상수인 정적분', q: DD(DI('0', '2', '(3' + T2 + ' + 1)', 'dt')) + ' 를 구하시오.', f: D5T4, cap: '0 에서 2 까지의 넓이다. 두 끝이 모두 상수라 넓이가 변하지 않는다.',
          bad: '적분하고 미분했으므로 t 자리에 x 를 넣어 ' + NB('3' + X2 + ' + 1 이다.'), good: DI('0', '2', '(3' + T2 + ' + 1)', 'dt') + ' 는 하나로 정해진 수다. 상수를 미분하면 0 이므로 답은 0 이다.',
          t: ['미분해서 적분하던 함수가 나오는 것은 <em>위끝이 변수 x 일 때</em>다. 위끝과 아래끝이 모두 상수인 정적분은 상수이므로 미분하면 0 이다.'] }
      ] },
    // ───────── 6. 정적분의 계산 ─────────
    { id: 'calc', n: '정적분의 계산', s: '부정적분에 위끝을 넣은 값에서 아래끝을 넣은 값을 뺀다', ty: ['def', 'cubic', 'addint', 'linsq', 'linxf', 'uplim'], chk: ['C5.def', 'C5.cubic'],
      gist: { f: D5FTC, box: ['닫힌구간 [a, b] 에서 연속인 함수 f(x) 의 한 부정적분을 F(x) 라 할 때', J(DI('a', 'b', 'f(x)') + ' =', EV('F(x)', 'a', 'b') + ' =', 'F(b) − F(a)')],
        t: ['부정적분을 하나 구해 위끝을 넣은 값에서 아래끝을 넣은 값을 뺀다. 예를 들어', [J(DI('1', '2', '3' + X2) + ' =', EV(X3, '1', '2') + ' =', '8 − 1 =', '7')], '적분상수는 빼는 과정에서 지워지므로 쓰지 않는다.'] },
      cards: [
        { k: 'see', h: '늘어난 양은 나중 양에서 처음 양을 뺀 것', f: D5LATER, cap: '위에서는 넓이 8, 아래에서는 함숫값의 차 10 − 2 = 8 이다.',
          t0: ['통에 물을 받는다. t분이 지난 순간 물은 1분에 ' + un('2t', 'L') + ' 의 빠르기로 들어오고, 통에 든 물의 양은 ' + un('(' + T2 + ' + 1)', 'L', ' 다.') + ' 1분에서 3분까지 늘어난 물의 양을 2가지 방법으로 구해 보자.'],
          rh: ['보는 곳', '구하는 방법'], rows: [['빠르기 2t', '1 에서 3 까지의 넓이 ' + NB(DI('1', '3', '2t', 'dt'))], ['물의 양 ' + T2 + ' + 1', '나중 양 10 에서 처음 양 2 를 뺀다']],
          t: ['위 그림에서 넓이는 ' + BT(2, 6) + ' 높이가 2 인 사다리꼴의 넓이 ' + J(HF + ' × (2 + 6) × 2 =', '8') + ' 이다.', '아래 그림에서는 물의 양이 ' + un('2', 'L') + ' 에서 ' + un('10', 'L', ' 로') + ' 늘었으므로 늘어난 양이 10 − 2 = 8 이다.', '빠르기의 넓이를 직접 구하지 않아도 <em>물의 양의 차</em>로 구할 수 있다. 물의 양 ' + T2 + ' + 1 은 빠르기 2t 의 부정적분이다.'] },
        { k: 'rule', h: '부정적분과 정적분의 관계', f: D5FTC, cap: '위 그림의 넓이가 아래 그림의 함숫값의 차 F(b) − F(a) 와 같다.',
          box: ['닫힌구간 [a, b] 에서 연속인 함수 f(x) 의 한 부정적분을 F(x) 라 할 때', J(DI('a', 'b', 'f(x)') + ' =', EV('F(x)', 'a', 'b') + ' =', 'F(b) − F(a)')],
          ex: [J(DI('1', '2', '3' + X2) + ' =', EV(X3, '1', '2') + ' =', sq('2').replace('2</sup>', '3</sup>') + ' − ' + sq('1').replace('2</sup>', '3</sup>') + ' =', '7')],
          t: [NB('<i>S</i>(x) = ' + DI('a', 'x', 'f(t)', 'dt') + ' 라') + ' 하면 <i>S</i>′(x) = f(x) 이므로 <i>S</i>(x) 도 f(x) 의 부정적분이다. 그래서', ['<i>S</i>(x) = F(x) + C ' + NB('(C 는 상수)')], NB('<i>S</i>(a) = 0 이므로') + ' ' + NB('C = −F(a) 다.') + ' x = b 를 넣으면', [J('<i>S</i>(b) =', 'F(b) − F(a)')], '이 관계는 a, b 의 크기에 관계없이 성립한다. 다항함수는 모든 실수에서 연속이므로 늘 이렇게 구할 수 있다.'] },
        { k: 'walk', h: '일차함수의 정적분', q: DI('0', '2', '(3x + 1)') + ' 의 값은?', f: D5Z1, cap: BT(1, 7) + ' 높이가 2 인 사다리꼴이다.',
          steps: [[J(DI('0', '2', '(3x + 1)') + ' =', EV(fr('3', '2') + X2 + ' + x', '0', '2')), '부정적분을 하나 구해 대괄호에 넣는다. 적분상수는 쓰지 않는다.'],
            [J('(6 + 2) − (0 + 0) =', '8'), '위끝 2 를 넣은 값에서 아래끝 0 을 넣은 값을 뺀다.'],
            ['사다리꼴의 넓이로 확인하면 ' + J(HF + ' × (1 + 7) × 2 =', '8'), '구간 [0, 2] 에서 3x + 1 ' + GT.trim() + ' 0 이므로 넓이와 정적분의 값이 같다.']], a: '8' },
        { k: 'walk', h: '이차함수의 정적분', q: DI('−1', '2', '(3' + X2 + ' − 2x + 1)') + ' 의 값은?', f: D5Z2, cap: '색칠한 도형은 삼각형이나 사각형이 아니지만 부정적분으로 넓이를 구할 수 있다.',
          steps: [[J(DI('−1', '2', '(3' + X2 + ' − 2x + 1)') + ' =', EV(X3 + ' − ' + X2 + ' + x', '−1', '2')), '항마다 적분한다.'],
            [J('(8 − 4 + 2) − (−1 − 1 − 1) =', '6 − (−3)'), '아래끝에 음수를 넣을 때는 괄호로 묶는다.'],
            [J('6 − (−3) =', '9'), '뺄셈이 덧셈으로 바뀐다.']], a: '9' },
        { k: 'see', h: '정적분에서는 적분상수가 지워진다', f: D5CST, ctl: { k: 'tabs', o: ['C = 0', 'C = 1', 'C = 3'], v: 0 },
          t0: [DI('1', '2', '2x') + ' 를 2x 의 부정적분 ' + X2 + ' + C 로 구해 보자. C 를 바꾸면 값이 달라질까?'],
          cap: function (v) { var c = [0, 1, 3][v]; return 'x = 2 와 x = 1 에서의 함숫값의 차는 ' + NB((4 + c) + ' − ' + (1 + c) + ' = 3 이다.'); },
          t: ['C 가 커지면 두 함숫값이 똑같이 커지므로 차는 그대로다.', [J(EV(X2 + ' + C', '1', '2') + ' =', '(4 + C) − (1 + C) =', '3')], '그래서 정적분을 구할 때는 가장 간단한 <em>C = 0 인 부정적분</em>을 쓴다.'] },
        { k: 'walk', h: '아래끝이 위끝보다 클 때', q: DI('2', '0', '(2x + 1)') + ' 의 값은?', f: D5Z3, cap: '화살표는 아래끝 2 에서 위끝 0 으로 향한다. 색칠한 부분의 넓이는 6 이다.',
          steps: [[J(DI('2', '0', '(2x + 1)') + ' =', EV(X2 + ' + x', '2', '0')), '아래끝과 위끝의 크기에 관계없이 같은 방법으로 구한다.'],
            [J('(0 + 0) − (4 + 2) =', '−6'), '위끝 0 을 넣은 값에서 아래끝 2 를 넣은 값을 뺀다.'],
            [J('−' + DI('0', '2', '(2x + 1)') + ' =', '−6'), '아래끝과 위끝을 바꾸어 구해도 같다.']], a: '−6' },
        { k: 'trap', h: '괄호를 빠뜨리는 실수', q: DI('−1', '2', '(2x − 3)') + ' 의 값은?', f: D5T5, cap: '붉은 부분의 넓이가 푸른 부분의 넓이보다 크므로 정적분의 값은 음수다.',
          bad: EV(X2 + ' − 3x', '−1', '2') + ' 에서 ' + J('4 − 6 − 1 + 3 =', '0') + ' 이다.', good: '−1 을 넣은 값은 ' + NB(sq('(−1)') + ' − 3 × (−1) = 1 + 3') + ' 이다. ' + J('(4 − 6) − (1 + 3) =', '−2 − 4 =', '−6') + ' 이다.',
          t: ['아래끝을 넣은 값은 <em>통째로 괄호에 넣어</em> 뺀다. 괄호가 없으면 뒤의 항의 부호가 바뀌지 않는다.', '그래프를 그려 보면 답의 부호가 맞는지 바로 알 수 있다.'] },
        { k: 'walk', h: '위끝을 구하는 문제', q: DI('0', 'a', '(2x − 1)') + NB(' = 6') + ' 을 만족시키는 양수 a 의 값은?', f: D5Z4A, cap: '푸른 부분의 넓이에서 붉은 부분의 넓이를 뺀 값이 6 이 되는 a 를 찾는다.',
          steps: [[J(EV(X2 + ' − x', '0', 'a') + ' =', sq('a') + ' − a'), '위끝 a 를 넣은 값에서 0 을 넣은 값을 뺀다.'],
            [NB(sq('a') + ' − a = 6 에서') + ' ' + NB('(a − 3)(a + 2) = 0'), '이차방정식을 푼다.'],
            ['a = 3', 'a 는 양수이므로 a = −2 는 버린다.', D5Z4B]], a: '3' }
      ] },
    // ───────── 7. 정적분의 성질 ─────────
    { id: 'prop', n: '정적분의 성질', s: '구간이 이어지면 하나로 붙인다', ty: ['join', 'join3', 'pwint'], chk: ['C5.join'],
      gist: { f: D5CUTG, box: ['함수 f(x) 가 세 실수 a, b, c 를 포함하는 닫힌구간에서 연속일 때', J(DI('a', 'c', 'f(x)') + ' + ' + DI('c', 'b', 'f(x)') + ' =', DI('a', 'b', 'f(x)'))],
        t: ['적분하는 함수가 같고, 앞의 위끝과 뒤의 아래끝이 같으면 하나로 이어 붙인다.', '빼는 경우에는 아래끝과 위끝을 바꾸어 더하기로 고친다. 예를 들어', [J(DI('−1', '3', '(2x + 1)') + ' − ' + DI('1', '3', '(2x + 1)') + ' =', DI('−1', '3', '(2x + 1)') + ' + ' + DI('3', '1', '(2x + 1)') + ' =', DI('−1', '1', '(2x + 1)'))]] },
      cards: [
        { k: 'rule', h: '실수배, 합, 차의 정적분', f: D5ADD, cap: '직선 y = x + 1 아래의 넓이 4 는 노란 직사각형의 넓이 2 와 푸른 삼각형의 넓이 2 의 합이다.',
          box: ['두 함수 f(x), g(x) 가 닫힌구간 [a, b] 에서 연속일 때', J(DI('a', 'b', 'kf(x)') + ' =', 'k' + DI('a', 'b', 'f(x)')) + ' ' + NB('(k 는 실수)'), J(DI('a', 'b', '{f(x) + g(x)}') + ' =', DI('a', 'b', 'f(x)') + ' + ' + DI('a', 'b', 'g(x)')), J(DI('a', 'b', '{f(x) − g(x)}') + ' =', DI('a', 'b', 'f(x)') + ' − ' + DI('a', 'b', 'g(x)'))],
          ex: [J(DI('0', '2', '(x + 1)') + ' =', DI('0', '2', 'x') + ' + ' + DI('0', '2', '1') + ' =', '2 + 2 =', '4')],
          t: ['항마다 나누어 계산할 수 있고, 거꾸로 <em>적분 구간이 같은 두 정적분을 하나로 합칠 수도 있다</em>. 합치면 식이 간단해지는 경우가 많다.'] },
        { k: 'walk', h: '적분 구간이 같으면 합친다', q: DI('0', '1', '(x + 2)<sup>2</sup>') + ' − ' + NB(DI('0', '1', '(x − 2)<sup>2</sup>') + ' 의') + ' 값은?', f: D5DIF, cap: '두 곡선 아래의 넓이의 차가 색칠한 부분의 넓이다.',
          steps: [[DI('0', '1', '{(x + 2)<sup>2</sup> − (x − 2)<sup>2</sup>}'), '적분 구간이 [0, 1] 로 같으므로 하나로 합친다.'],
            [J('(x + 2)<sup>2</sup> − (x − 2)<sup>2</sup> =', '(' + X2 + ' + 4x + 4) − (' + X2 + ' − 4x + 4) =', '8x'), '전개하면 ' + X2 + ' 과 4 가 지워진다.'],
            [J(DI('0', '1', '8x') + ' =', EV('4' + X2, '0', '1') + ' =', '4'), '간단해진 식을 적분한다.']], a: '4' },
        { k: 'see', h: '구간을 나누어도 넓이는 같다', f: D5CUT, ctl: { k: 'tabs', o: ['c = 1', 'c = 2'], v: 0 },
          t0: ['직선 y = 2x + 1 과 x축 사이의 넓이를 0 에서 3 까지 구하면 12 다. 이 도형을 x = c 에서 잘라 두 조각으로 나누어 보자.'],
          cap: function (v) { return v ? '왼쪽 조각의 넓이 6 과 오른쪽 조각의 넓이 6 을 더하면 12 다.' : '왼쪽 조각의 넓이 2 와 오른쪽 조각의 넓이 10 을 더하면 12 다.'; },
          t: function (v) { var c = v ? '2' : '1'; return ['두 조각의 넓이를 정적분으로 쓰면', [J(DI('0', c, '(2x + 1)') + ' + ' + DI(c, '3', '(2x + 1)') + ' =', (v ? '6 + 6' : '2 + 10') + ' =', '12'), J(DI('0', '3', '(2x + 1)') + ' =', '12')], '어디서 자르든 두 조각을 이으면 처음 도형이 된다.']; } },
        { k: 'rule', h: '나누어진 구간의 정적분', f: D5CUTG, cap: '푸른 부분의 넓이와 노란 부분의 넓이를 더하면 a 에서 b 까지의 넓이가 된다.',
          box: ['함수 f(x) 가 세 실수 a, b, c 를 포함하는 닫힌구간에서 연속일 때', J(DI('a', 'c', 'f(x)') + ' + ' + DI('c', 'b', 'f(x)') + ' =', DI('a', 'b', 'f(x)'))],
          ex: [J(DI('−1', '0', '3' + X2) + ' + ' + DI('0', '2', '3' + X2) + ' =', DI('−1', '2', '3' + X2)), J(EV(X3, '−1', '2') + ' =', '8 − (−1) =', '9')],
          t: ['앞의 위끝과 뒤의 아래끝이 c 로 같고, <em>적분하는 함수가 같을 때</em> 이어 붙일 수 있다.', '이 성질은 a, b, c 의 크기에 관계없이 성립한다.'] },
        { k: 'see', h: 'c 가 구간 밖에 있어도 된다', f: D5OUT, ctl: { k: 'tabs', o: ['0 에서 3', '3 에서 2', '0 에서 2'], v: 0 },
          t0: ['c 가 a 와 b 사이에 없어도 성질은 그대로다. a = 0, c = 3, b = 2 일 때 직선 y = 2x + 1 로 확인해 보자.'],
          cap: function (v) { return [NB(DI('0', '3', '(2x + 1)') + ' = 12 다.') + ' 2 를 지나쳐 3 까지 갔다.', NB(DI('3', '2', '(2x + 1)') + ' = −6 이다.') + ' 3 에서 2 로 되돌아온다.', NB(DI('0', '2', '(2x + 1)') + ' = 6 이다.') + ' 0 에서 2 까지 바로 갔다.'][v]; },
          t: [[J(DI('0', '3', '(2x + 1)') + ' + ' + DI('3', '2', '(2x + 1)') + ' =', '12 − 6 =', '6'), J(DI('0', '2', '(2x + 1)') + ' =', '6')], '지나쳤다가 되돌아온 부분은 <em>부호가 반대라 서로 지워진다</em>.'] },
        { k: 'walk', h: '이어지는 구간은 하나로', q: DI('0', '1', '(3' + X2 + ' + 2x)') + ' + ' + NB(DI('1', '2', '(3' + X2 + ' + 2x)') + ' 의') + ' 값은?', f: D5P5, cap: '푸른 부분과 노란 부분을 이으면 0 에서 2 까지다.',
          steps: [[DI('0', '2', '(3' + X2 + ' + 2x)'), '적분하는 함수가 같고, 앞의 위끝과 뒤의 아래끝이 1 로 같다.'],
            [J(EV(X3 + ' + ' + X2, '0', '2') + ' =', '8 + 4 =', '12'), '한 번만 계산하면 된다.']], a: '12' },
        { k: 'walk', h: '빼는 경우', q: DI('−1', '3', '(2x + 1)') + ' − ' + NB(DI('1', '3', '(2x + 1)') + ' 의') + ' 값은?', f: D5P6, cap: '−1 에서 3 까지의 정적분에서 회색 부분을 빼면 −1 에서 1 까지의 정적분이 남는다.',
          steps: [[J('−' + DI('1', '3', '(2x + 1)') + ' =', DI('3', '1', '(2x + 1)')), '아래끝과 위끝을 바꾸면 부호가 바뀐다. 빼기를 더하기로 고친다.'],
            [J(DI('−1', '3', '(2x + 1)') + ' + ' + DI('3', '1', '(2x + 1)') + ' =', DI('−1', '1', '(2x + 1)')), '앞의 위끝과 뒤의 아래끝이 3 으로 같다.'],
            [J(EV(X2 + ' + x', '−1', '1') + ' =', '(1 + 1) − (1 − 1) =', '2'), '−1 을 넣은 값은 괄호로 묶어 뺀다.']], a: '2' },
        { k: 'walk', h: '함수의 식을 모를 때', q: '실수 전체의 집합에서 연속인 함수 f(x) 에 대하여 ' + NB(DI('−1', '2', 'f(x)') + ' = 6,') + ' ' + NB(DI('−1', '4', 'f(x)') + ' = 9 일 때,') + ' ' + DI('2', '4', 'f(x)') + ' 의 값은?', f: D5P7A, cap: 'f(x) ≥ 0 인 경우를 그린 것이다. 푸른 부분이 6, 전체가 9 다.',
          steps: [[J(DI('−1', '2', 'f(x)') + ' + ' + DI('2', '4', 'f(x)') + ' =', DI('−1', '4', 'f(x)')), '앞의 위끝과 뒤의 아래끝이 2 로 같다.'],
            [NB('6 + ' + DI('2', '4', 'f(x)') + ' = 9'), '주어진 값을 넣는다. f(x) 의 식을 몰라도 구할 수 있다.'],
            [J(DI('2', '4', 'f(x)') + ' =', '3'), '전체에서 푸른 부분을 뺀 나머지다.', D5P7B]], a: '3' },
        { k: 'trap', h: '곱을 나누어 적분하는 실수', q: DI('0', '2', X2) + ' 의 값은?', f: D5T6, cap: '색칠한 부분이 곡선 y = ' + X2 + ' 아래의 도형이다.',
          bad: NB(DI('0', '2', 'x') + ' = 2 이므로') + ' ' + NB(X2 + ' = x × x 의') + ' 정적분은 2 × 2 = 4 다.', good: J(DI('0', '2', X2) + ' =', EV(TH + X3, '0', '2') + ' =', fr('8', '3')) + ' 이다.',
          t: ['실수배, 합, 차는 나누어 계산할 수 있지만 <em>곱은 나누어 계산할 수 없다</em>. 곱해진 식은 먼저 전개한 다음 적분한다.', '두 정적분을 하나로 합칠 수 있는 것은 적분 구간이 같을 때, 또는 함수가 같고 구간이 이어질 때다.'] }
      ] },
    // ───────── 8. 구간을 나누는 정적분 ─────────
    { id: 'absv', n: '구간을 나누는 정적분', s: '식이 바뀌는 곳에서 자른다', ty: ['absint'], chk: ['C5.absint'],
      gist: { f: D5ABR, box: ['절댓값 기호가 든 함수의 정적분', NO('①') + '절댓값 기호 안의 식이 0 이 되는 x 의 값을 찾는다.', NO('②') + '그 값에서 적분 구간을 나누고 절댓값 기호를 없앤다.', NO('③') + '나눈 구간마다 적분해서 더한다.'],
        t: [NB('|x − 2| 는') + ' x = 2 에서 식이 바뀐다. 그래서', [J(DI('0', '3', '|x − 2|') + ' =', DI('0', '2', '(−x + 2)') + ' + ' + DI('2', '3', '(x − 2)') + ' =', '2 + ' + HF + ' =', fr('5', '2'))]] },
      cards: [
        { k: 'see', h: '절댓값을 붙이면 꺾인다', f: D5ABS, ctl: { k: 'tabs', o: ['y = x − 1', 'y = |x − 1|'], v: 0 },
          t0: ['y = x − 1 에 절댓값 기호를 붙이면 x축 아래에 있던 부분이 x축에 대하여 대칭이동되어 위로 올라온다. 0 에서 3 까지의 정적분을 견주어 보자.'],
          cap: function (v) { return v ? 'x축 위의 두 삼각형의 넓이를 더한다. ' + NB(DI('0', '3', '|x − 1|') + ' = 2 + ' + HF + ' = ' + fr('5', '2')) : 'x축 아래의 삼각형의 넓이를 뺀다. ' + NB(DI('0', '3', '(x − 1)') + ' = 2 − ' + HF + ' = ' + fr('3', '2')); },
          t: ['x 가 1 보다 작으면 x − 1 은 음수이므로 부호를 바꾸어 쓴다.', [NB('|x − 1| = ' + cases([['−x + 1', '(x' + LT + '1)'], ['x − 1', '(x ≥ 1)']]))], 'x = 1 의 왼쪽과 오른쪽에서 식이 다르다. 그래서 정적분을 구할 때 <em>x = 1 에서 구간을 나눈다</em>.'] },
        { k: 'rule', h: '절댓값 기호가 든 함수의 정적분', f: D5ABR, cap: '푸른 삼각형의 넓이는 2, 노란 삼각형의 넓이는 ' + HF + ' 이다.',
          box: ['절댓값 기호가 든 함수의 정적분', NO('①') + '절댓값 기호 안의 식이 0 이 되는 x 의 값을 찾는다.', NO('②') + '그 값에서 적분 구간을 나누고 절댓값 기호를 없앤다.', NO('③') + '나눈 구간마다 적분해서 더한다.'],
          ex: [J(DI('0', '3', '|x − 2|') + ' =', DI('0', '2', '(−x + 2)') + ' + ' + DI('2', '3', '(x − 2)') + ' =', '2 + ' + HF + ' =', fr('5', '2'))],
          t: [NB('y = |x − 2| 의') + ' 그래프는 x = 2 에서 꺾이지만 끊어지지 않고 이어져 있다. 연속함수이므로 구간을 나누어 적분한 값을 더하면 전체의 정적분이 된다.', [J(DI('0', '3', '|x − 2|') + ' =', DI('0', '2', '|x − 2|') + ' + ' + DI('2', '3', '|x − 2|'))]] },
        { k: 'walk', h: '일차식에 절댓값이 있을 때', q: DI('0', '4', '|x − 1|') + ' 의 값은?', f: D5AB2A,
          steps: [[NB('|x − 1| = ' + cases([['−x + 1', '(x' + LT + '1)'], ['x − 1', '(x ≥ 1)']])), NB('x − 1 = 0 인') + ' x = 1 에서 식이 바뀐다.'],
            [DI('0', '1', '(−x + 1)') + ' + ' + DI('1', '4', '(x − 1)'), '적분 구간 [0, 4] 를 x = 1 에서 나눈다.'],
            [EV('−' + HF + X2 + ' + x', '0', '1') + ' + ' + EV(HF + X2 + ' − x', '1', '4'), '나눈 구간마다 적분한다.'],
            [J(HF + ' + {4 − (−' + HF + ')} =', HF + ' + ' + fr('9', '2') + ' =', '5'), '두 삼각형의 넓이를 더한 것과 같다.', D5AB2B]], a: '5' },
        { k: 'walk', h: '이차식에 절댓값이 있을 때', q: DI('0', '2', '|' + X2 + ' − 1|') + ' 의 값은?', f: D5AB3A,
          steps: [[NB(X2 + ' − 1 = 0 에서') + ' x = −1 또는 x = 1', '적분 구간 [0, 2] 안에 있는 것은 x = 1 뿐이다.'],
            [NB('|' + X2 + ' − 1| = ' + cases([['−' + X2 + ' + 1', '(0 ≤ x' + LT + '1)'], [X2 + ' − 1', '(1 ≤ x ≤ 2)']])), '0 ≤ x ' + LT.trim() + ' 1 에서 ' + X2 + ' − 1 은 음수이므로 부호를 바꾼다.'],
            [DI('0', '1', '(−' + X2 + ' + 1)') + ' + ' + DI('1', '2', '(' + X2 + ' − 1)'), 'x = 1 에서 구간을 나눈다.'],
            [EV('−' + TH + X3 + ' + x', '0', '1') + ' + ' + EV(TH + X3 + ' − x', '1', '2'), '나눈 구간마다 적분한다.'],
            [J(fr('2', '3') + ' + {' + fr('2', '3') + ' − (−' + fr('2', '3') + ')} =', fr('2', '3') + ' + ' + fr('4', '3') + ' =', '2'), '두 부분의 넓이를 더한 것과 같다.', D5AB3B]], a: '2' },
        { k: 'rule', h: '구간마다 식이 다른 연속함수', f: D5PW, cap: '푸른 삼각형의 넓이 1 과 노란 삼각형의 넓이 2 를 더하면 3 이다.',
          t0: [NB('f(x) = ' + NB(cases([['2x', '(x' + LT + '1)'], ['3 − x', '(x ≥ 1)']]) + ' 는')) + ' x = 1 에서 두 식의 값이 2 로 같아 연속이다. 0 에서 3 까지의 정적분을 구해 보자.'],
          box: ['연속함수 f(x) 의 식이 x = c 에서 바뀌고 ' + NB('a' + LT + 'c' + LT + 'b 일 때'), J(DI('a', 'b', 'f(x)') + ' =', DI('a', 'c', 'f(x)') + ' + ' + DI('c', 'b', 'f(x)'))],
          ex: [J(DI('0', '3', 'f(x)') + ' =', DI('0', '1', '2x') + ' + ' + DI('1', '3', '(3 − x)') + ' =', '1 + 2 =', '3')],
          t: ['경계 x = 1 의 왼쪽에서는 2x, 오른쪽에서는 3 − x 를 적분한다. <em>구간에 맞는 식</em>을 고르는 것이 핵심이다.'] },
        { k: 'walk', h: '구간마다 식이 다를 때', q: '함수 ' + NB('f(x) = ' + NB(cases([['3' + X2, '(x' + LT + '1)'], ['4x − 1', '(x ≥ 1)']]) + ' 에')) + ' 대하여 ' + DI('0', '2', 'f(x)') + ' 의 값은?', f: D5PW2A,
          steps: [['x = 1 에서 ' + NB('3 × ' + sq('1') + ' = 3,') + ' ' + NB('4 × 1 − 1 = 3'), '두 식의 값이 같으므로 f(x) 는 x = 1 에서도 연속이다.'],
            [DI('0', '1', '3' + X2) + ' + ' + DI('1', '2', '(4x − 1)'), 'x = 1 에서 구간을 나누고 구간에 맞는 식을 쓴다.'],
            [EV(X3, '0', '1') + ' + ' + EV('2' + X2 + ' − x', '1', '2'), '나눈 구간마다 적분한다.'],
            [J('1 + (6 − 1) =', '6'), '그림에서 푸른 부분이 1, 노란 부분이 5 다.', D5PW2B]], a: '6' },
        { k: 'walk', h: 'f(x) − |f(x)| 를 적분할 때', q: '함수 ' + NB('f(x) = ' + X2 + ' − 2x 에') + ' 대하여 ' + DI('0', '3', '{f(x) − |f(x)|}') + ' 의 값은?',
          steps: [['f(x) ≥ 0 이면 ' + NB('f(x) − |f(x)| = 0') + '<br>f(x) ' + LT.trim() + ' 0 이면 ' + NB('f(x) − |f(x)| = 2f(x)'), 'f(x) ≥ 0 이면 |f(x)| = f(x) 이므로 빼면 0 이다. f(x) ' + LT.trim() + ' 0 이면 |f(x)| = −f(x) 이므로 f(x) − {−f(x)} = 2f(x) 다.'],
            ['f(x) = x(x − 2) 이므로 ' + NB('0' + LT + 'x' + LT + '2 에서') + ' f(x) ' + LT.trim() + ' 0', '적분 구간 [0, 3] 에서 함숫값이 음수인 곳은 0 과 2 사이뿐이다. 그림에서 노란 부분이다.', D5FA],
            [J(DI('0', '3', '{f(x) − |f(x)|}') + ' =', '2' + DI('0', '2', '(' + X2 + ' − 2x)')), '2 ≤ x ≤ 3 에서는 적분하는 함수가 0 이므로 남는 것이 없다.'],
            [J('2' + EV(fr('1', '3') + X3 + ' − ' + X2, '0', '2') + ' =', '2 × (' + fr('8', '3') + ' − 4) =', '−' + fr('8', '3')), '같은 방법으로 f(x) + |f(x)| 는 f(x) ≥ 0 인 곳에서 2f(x), 그 밖에서 0 이다.']], a: '−' + fr('8', '3') },
        { k: 'walk', h: '합과 곱이 주어진 두 함수', q: '두 함수 f(x), g(x) 가 모든 실수 x 에 대하여 f(x) ≥ g(x) 이고 ' + NB('f(x) + g(x) = ' + X2 + ' + x,') + ' ' + NB('f(x)g(x) = ' + X3 + ' 을') + ' 만족시킬 때, ' + DI('0', '2', 'f(x)') + ' 의 값은?',
          steps: [['x 의 값마다 f(x), g(x) 는 ' + X2 + ' 과 x 를 하나씩 나누어 가진다.', '합이 ' + X2 + ' + x 이고 곱이 ' + X2 + ' × x 인 두 수는 ' + X2 + ' 과 x 뿐이다. 두 수는 t 에 대한 이차방정식 ' + NB('(t − ' + X2 + ')(t − x) = 0 의') + ' 두 근이기 때문이다.'],
            ['f(x) ≥ g(x) 이므로 f(x) 는 ' + X2 + ' 과 x 가운데 작지 않은 것', NB(X2 + ' − x = x(x − 1) 이므로') + ' 0 ≤ x ≤ 1 에서는 x 가, 그 밖에서는 ' + X2 + ' 이 크거나 같다. 그림의 굵은 선이 y = f(x) 다.', D5FG],
            [NB('f(x) = ' + NB(cases([[X2, '(x' + LT + '0)'], ['x', '(0 ≤ x ≤ 1)'], [X2, '(x' + GT + '1)']]))), '두 그래프가 만나는 x = 0, x = 1 에서 식이 바뀐다.'],
            [J(DI('0', '1', 'x') + ' + ' + DI('1', '2', X2) + ' =', fr('1', '2') + ' + ' + fr('7', '3') + ' =', fr('17', '6')), 'x = 1 에서 구간을 나누고 구간에 맞는 식을 적분한다.']], a: fr('17', '6') },
        { k: 'trap', h: '나누지 않고 적분하는 실수', q: DI('0', '2', '|x − 1|') + ' 의 값은?', f: D5T7, cap: '붉은 점선 y = x − 1 은 x = 1 의 왼쪽에서 x축 아래에 있다.',
          bad: '절댓값 기호를 없애고 적분하면 ' + J(EV(HF + X2 + ' − x', '0', '2') + ' =', '2 − 2 =', '0') + ' 이다.', good: 'x = 1 에서 나누면 ' + J(DI('0', '1', '(−x + 1)') + ' + ' + DI('1', '2', '(x − 1)') + ' =', HF + ' + ' + HF + ' =', '1') + ' 이다.',
          t: ['0 이라는 답은 y = x − 1 의 정적분이다. x축 위와 아래의 넓이가 같아 지워진 것이다. ' + NB('y = |x − 1| 의') + ' 그래프는 x축 아래로 내려가지 않으므로 지워질 것이 없다.', '적분 구간 안에서 절댓값 기호 안의 식의 <em>부호가 바뀌면 반드시 구간을 나눈다</em>. 부호가 바뀌지 않으면 나누지 않아도 된다.'] }
      ] },
    // ───────── 9. 대칭을 이용한 정적분 ─────────
    { id: 'symm', n: '대칭을 이용한 정적분', s: '홀수 차수의 항은 지우고 짝수 차수의 항은 2배 한다', ty: ['sym'], chk: ['C5.sym'],
      gist: { f: D5SYMG, box: ['함수 f(x) 가 닫힌구간 [−a, a] 에서 연속일 때', NB('f(−x) = f(x) 이면') + ' ' + J(DI('−a', 'a', 'f(x)') + ' =', '2' + DI('0', 'a', 'f(x)')), NB('f(−x) = −f(x) 이면') + ' ' + J(DI('−a', 'a', 'f(x)') + ' =', '0')],
        t: ['다항함수는 항마다 본다. −a 에서 a 까지의 정적분에서 홀수 차수의 항은 0 이고, 짝수 차수의 항과 상수항은 0 에서 a 까지의 2배다. 예를 들어', [J(DI('−2', '2', '(2' + X3 + ' + 3' + X2 + ' − 3x − 3)') + ' =', '2' + DI('0', '2', '(3' + X2 + ' − 3)') + ' =', '4')]] },
      cards: [
        { k: 'see', h: 'y축에 대하여 대칭인 그래프', f: D5EV, cap: 'y축의 왼쪽과 오른쪽의 넓이가 1 로 같다.',
          t0: ['0 을 한가운데에 둔 구간 [−1, 1] 에서 y = 3' + X2 + ' 의 정적분을 구해 보자.'],
          t: ['y = 3' + X2 + ' 의 그래프는 y축에 대하여 대칭이다. 왼쪽과 오른쪽의 넓이가 같으므로 <em>오른쪽만 구해 2배</em> 하면 된다.', [J(DI('−1', '1', '3' + X2) + ' =', '2' + DI('0', '1', '3' + X2) + ' =', '2 × 1 =', '2')], '아래끝이 0 이면 0 을 넣은 값이 0 이라 계산도 줄어든다.'] },
        { k: 'see', h: '원점에 대하여 대칭인 그래프', f: D5OD, cap: '두 부분의 넓이가 1 로 같고, 왼쪽은 x축 아래, 오른쪽은 x축 위에 있다.',
          t0: ['같은 구간 [−1, 1] 에서 y = 4' + X3 + ' 의 정적분을 구해 보자.'],
          t: ['y = 4' + X3 + ' 의 그래프는 원점에 대하여 대칭이다. 왼쪽의 정적분은 −1, 오른쪽의 정적분은 1 이다.', [J(DI('−1', '1', '4' + X3) + ' =', '−1 + 1 =', '0')], '계산하지 않아도 <em>0</em> 임을 알 수 있다.'] },
        { k: 'rule', h: '대칭인 함수의 정적분', f: D5SYM, ctl: { k: 'tabs', o: ['y축 대칭', '원점 대칭'], v: 0 },
          cap: function (v) { return v ? NB('f(−x) = −f(x) 이면') + ' 그래프가 원점에 대하여 대칭이다. 넓이가 같은 두 부분이 x축의 아래와 위에 하나씩 있다.' : NB('f(−x) = f(x) 이면') + ' 그래프가 y축에 대하여 대칭이다. y축의 양쪽에 있는 두 부분의 넓이가 같다.'; },
          box: ['함수 f(x) 가 닫힌구간 [−a, a] 에서 연속일 때', NB('f(−x) = f(x) 이면') + ' ' + J(DI('−a', 'a', 'f(x)') + ' =', '2' + DI('0', 'a', 'f(x)')), NB('f(−x) = −f(x) 이면') + ' ' + J(DI('−a', 'a', 'f(x)') + ' =', '0')],
          ex: [NB(sq('(−x)') + ' = ' + X2 + ' 이므로') + ' ' + J(DI('−3', '3', X2) + ' =', '2' + DI('0', '3', X2) + ' =', '2 × 9 =', '18'), NB(cu('(−x)') + ' = −' + X3 + ' 이므로') + ' ' + J(DI('−3', '3', X3) + ' =', '0')],
          t: ['대칭인지는 식에 −x 를 넣어 확인한다. 아래끝과 위끝이 <em>−a 와 a</em> 처럼 부호만 다를 때 쓸 수 있다.'] },
        { k: 'word', h: '짝수 차수의 항과 홀수 차수의 항', f: D5DEG, ctl: { k: 'tabs', o: ['짝수 차수', '홀수 차수'], v: 0 },
          cap: function (v) { return v ? NB('y = x, y = ' + X3 + ' 의') + ' 그래프는 모두 원점에 대하여 대칭이다.' : NB('y = 1,') + ' ' + NB('y = ' + X2 + ', y = ' + X4 + ' 의') + ' 그래프는 모두 y축에 대하여 대칭이다.'; },
          rh: ['항', '−a 에서 a 까지'], rows: [['상수항, ' + X2 + ', ' + X4, '0 에서 a 까지의 정적분의 2배'], ['x, ' + X3 + ', ' + X5, '0']],
          ex: [J(DI('−2', '2', '(2' + X3 + ' + 3' + X2 + ' − 3x − 3)') + ' =', '2' + DI('0', '2', '(3' + X2 + ' − 3)')), J('2' + EV(X3 + ' − 3x', '0', '2') + ' =', '2 × 2 =', '4')],
          t: ['다항함수는 항마다 나누어 적분할 수 있다. −a 에서 a 까지의 정적분에서는 <em>홀수 차수의 항을 지우고</em> 남은 항만 계산하면 된다.', '상수항의 그래프도 y축에 대하여 대칭이므로 짝수 차수의 항과 똑같이 2배 한다. 지우지 않도록 한다.'] },
        { k: 'walk', h: '홀수 차수의 항 지우기', q: DI('−1', '1', '(5' + X4 + ' − 4' + X3 + ' + 3' + X2 + ' + x)') + ' 의 값은?',
          steps: [[J(DI('−1', '1', '(−4' + X3 + ' + x)') + ' =', '0'), '홀수 차수의 항끼리 모았다. 아래 그래프에서 x축 위의 넓이와 아래의 넓이가 같다.', D5Q4],
            [J(DI('−1', '1', '(5' + X4 + ' + 3' + X2 + ')') + ' =', '2' + DI('0', '1', '(5' + X4 + ' + 3' + X2 + ')')), '짝수 차수의 항은 0 에서 1 까지의 2배다.'],
            [J('2' + EV(X5 + ' + ' + X3, '0', '1') + ' =', '2 × 2 =', '4'), '위끝 1 을 넣은 값이 1 + 1 = 2 다.']], a: '4' },
        { k: 'walk', h: '대칭인 함수에 x 를 곱하면', q: '실수 전체의 집합에서 연속인 함수 f(x) 가 모든 실수 x 에 대하여 ' + NB('f(−x) = f(x) 를') + ' 만족시키고 ' + NB(DI('0', '2', 'f(x)') + ' = 3 일 때,') + ' ' + DI('−2', '2', '(x + 1)f(x)') + ' 의 값은?', f: D5Q5Q, cap: 'y = f(x) 의 그래프의 한 예다. 색칠한 부분의 넓이가 3 이다.',
          steps: [[J(DI('−2', '2', '(x + 1)f(x)') + ' =', DI('−2', '2', 'xf(x)') + ' + ' + DI('−2', '2', 'f(x)')), '전개해서 둘로 나눈다.'],
            [NB('(−x)f(−x) = −xf(x) 이므로') + ' ' + J(DI('−2', '2', 'xf(x)') + ' =', '0'), 'y = xf(x) 의 그래프는 원점에 대하여 대칭이다. 그림에서 아래에 있는 붉은 곡선이다.', D5Q5],
            [J(DI('−2', '2', 'f(x)') + ' =', '2' + DI('0', '2', 'f(x)') + ' =', '6'), 'y = f(x) 의 그래프는 y축에 대하여 대칭이다. 구하는 값은 0 + 6 = 6 이다.']], a: '6' },
        { k: 'see', h: '그래프와 구간을 함께 평행이동하기', f: D5SHIFT, ctl: { k: 'tabs', o: ['평행이동 전', '평행이동 후'], v: 0 },
          t0: [NB(DI('1', '3', '(x − 2)<sup>2</sup>') + ' 를') + ' 구해 보자. 적분 구간 [1, 3] 의 한가운데는 2 다.'],
          cap: function (v) { return v ? '곡선과 구간을 함께 x축의 방향으로 −2 만큼 평행이동했다. 색칠한 도형의 모양은 그대로다.' : '곡선 ' + NB('y = (x − 2)<sup>2</sup> 과') + ' x축 사이의 넓이를 1 에서 3 까지 구한다.'; },
          t: ['x축의 방향으로 −2 만큼 평행이동하면 곡선은 ' + NB('y = ' + X2 + ' 이') + ' 되고 구간은 [−1, 1] 이 된다. 도형을 옮겨도 넓이는 변하지 않는다.', [J(DI('1', '3', '(x − 2)<sup>2</sup>') + ' =', DI('−1', '1', X2) + ' =', '2' + DI('0', '1', X2) + ' =', fr('2', '3'))], '전개하지 않아도 되고 대칭도 쓸 수 있다.'] },
        { k: 'trap', h: '구간을 보지 않고 지우는 실수', q: DI('−1', '2', X3) + ' 의 값은?', f: D5T8, cap: '−1 에서 1 까지는 지워지지만 1 에서 2 까지의 노란 부분이 남는다.',
          bad: X3 + ' 은 홀수 차수의 항이므로 0 이다.', good: '아래끝과 위끝이 −1, 2 이므로 지울 수 없다. ' + J(EV(QT + X4, '−1', '2') + ' =', '4 − ' + QT + ' =', fr('15', '4')) + ' 다.',
          t: ['홀수 차수의 항이 0 이 되는 것은 적분 구간이 <em>−a 에서 a 까지</em>일 때다. 식보다 구간을 먼저 확인한다.'] }
      ] },
    // ───────── 10. 정적분으로 정의된 함수 ─────────
    { id: 'fdef', n: '정적분으로 정의된 함수', s: '미분하고, 아래끝을 넣는다', ty: ['Fdef', 'xtf'], chk: ['C5.Fdef'],
      gist: { f: D5FR, box: ['연속함수 f(x) 와 ' + NB('상수 a 에') + ' 대하여 ' + NB(DI('a', 'x', 'f(t)', 'dt') + ' = g(x) 이면'), NO('①') + NB('x = a 를') + ' 넣어 g(a) = 0', NO('②') + '양변을 x 에 대하여 미분해 f(x) = g′(x)'],
        t: ['예를 들어 ' + NB(DI('1', 'x', 'f(t)', 'dt') + ' = ' + X2 + ' + kx 이면'), [NB('x = 1 을') + ' 넣어 ' + NB('0 = 1 + k,') + ' ' + NB('k = −1'), '미분하면 ' + J('f(x) =', '2x + k =', '2x − 1')], '아래끝과 위끝이 같은 정적분은 0 이라는 조건으로 모르는 상수를 구한다.'] },
      cards: [
        { k: 'see', h: '위끝이 x 인 정적분의 그래프', f: D5FF, ctl: { k: 'step', min: 0, max: 4, v: 0, dn: '◀ 앞으로', up: '다음 ▶', lab: function (v) { return 'x = ' + (v + 1); } },
          t0: ['위끝 x 를 1 에서 5 까지 움직이며 F(x) 의 값을 아래 그래프에 나타내 보자.', [NB('F(x) = ' + DI('1', 'x', '(3 − t)', 'dt'))]],
          cap: function (v) { return ['아래끝과 위끝이 같으므로 F(1) = 0 이다.', '3 − t 가 양수인 구간이라 F(x) 가 커진다. ' + NB('F(2) = ' + fr('3', '2') + ' 이다.'), 'F(3) = 2 다. 여기서부터 3 − t 가 음수로 바뀐다.', 'x축 아래의 넓이를 빼므로 F(x) 가 작아진다. ' + NB('F(4) = ' + fr('3', '2') + ' 이다.'), 'x축 위의 넓이 2 와 아래의 넓이 2 가 같아 F(5) = 0 이다.'][v]; },
          t: ['아래끝이 1 이므로 F(x) 는 <em>x = 1 에서 반드시 0</em> 이다.', '또 F′(x) = 3 − x 이므로 3 − x 의 부호가 F(x) 의 증가와 감소를 정한다. x = 3 의 좌우에서 부호가 양에서 음으로 바뀌므로 F(x) 는 x = 3 에서 극대다.'] },
        { k: 'rule', h: '아래끝을 넣고, 미분한다', f: D5FR, cap: '위는 구한 함수 y = f(x), 아래는 정적분 y = ' + X2 + ' − x 의 그래프다. 아래 곡선은 x = 1 에서 x축과 만난다.',
          box: ['연속함수 f(x) 와 ' + NB('상수 a 에') + ' 대하여 ' + NB(DI('a', 'x', 'f(t)', 'dt') + ' = g(x) 이면'), NO('①') + NB('x = a 를') + ' 넣어 g(a) = 0', NO('②') + '양변을 x 에 대하여 미분해 f(x) = g′(x)'],
          ex: [NB(DI('1', 'x', 'f(t)', 'dt') + ' = ' + X2 + ' + kx 에') + ' x = 1 을 넣으면 ' + NB('0 = 1 + k,') + ' ' + NB('k = −1'), '양변을 미분하면 ' + J('f(x) =', '2x + k =', '2x − 1')],
          t: ['①은 <em>아래끝과 위끝이 같은 정적분이 0</em> 이기 때문이고, ②는 <em>위끝이 x 인 정적분을 미분하면 적분하던 함수</em>가 나오기 때문이다.', '모르는 상수가 있으면 ①로 상수부터 구한다.'] },
        { k: 'walk', h: '모르는 상수가 있을 때', q: '다항함수 f(x) 가 모든 실수 x 에 대하여 ' + NB(DI('1', 'x', 'f(t)', 'dt') + ' = ' + X3 + ' + a' + X2 + ' − 3 을') + ' 만족시킬 때, f(1) 의 값은? ' + NB('(a 는 상수)'),
          steps: [['0 = 1 + a − 3', '양변에 x = 1 을 넣으면 왼쪽은 아래끝과 위끝이 같아 0 이다.'],
            ['a = 2', '그림은 오른쪽 식 ' + NB('y = ' + X3 + ' + 2' + X2 + ' − 3 의') + ' 그래프다. 점 (1, 0) 을 지난다.', D5F2],
            ['f(x) = 3' + X2 + ' + 4x', '양변을 x 에 대하여 미분한다. f(x) 는 다항함수이므로 연속이다.'],
            [J('f(1) =', '3 + 4 =', '7'), '그림은 y = f(x) 의 그래프다.', D5F2B]], a: '7' },
        { k: 'walk', h: '아래끝을 구하는 문제', q: '다항함수 f(x) 가 모든 실수 x 에 대하여 ' + NB(DI('a', 'x', 'f(t)', 'dt') + ' = ' + X2 + ' − 4x + 3 을') + ' 만족시킬 때, 상수 a 의 값을 모두 구하시오.',
          steps: [['0 = ' + sq('a') + ' − 4a + 3', '양변에 x = a 를 넣으면 왼쪽은 0 이다.'],
            ['(a − 1)(a − 3) = 0', '인수분해한다.'],
            ['a = 1 또는 a = 3', '오른쪽 식의 그래프가 x축과 만나는 두 점의 x좌표가 아래끝이 될 수 있는 값이다.', D5F3]], a: 'a = 1 또는 a = 3' },
        { k: 'walk', h: '정적분으로 정의된 함수의 극값', q: '함수 ' + J('F(x) =', DI('0', 'x', '(3' + T2 + ' − 12t + 9)', 'dt') + ' 의') + ' 극댓값과 극솟값을 구하시오.', f: D5F4Q, cap: '적분하던 함수의 t 를 x 로 바꾸어 그린 그래프다.',
          steps: [[J('F′(x) =', '3' + X2 + ' − 12x + 9 =', '3(x − 1)(x − 3)'), '위끝이 x 인 정적분을 미분하면 t 자리에 x 를 넣은 식이 된다.'],
            ['x = 1 에서 극대, x = 3 에서 극소', 'F′(x) 의 부호가 x = 1 의 좌우에서는 양에서 음으로, x = 3 의 좌우에서는 음에서 양으로 바뀐다.'],
            [J('F(x) =', EV(T3 + ' − 6' + T2 + ' + 9t', '0', 'x') + ' =', X3 + ' − 6' + X2 + ' + 9x'), '극값을 구하려면 F(x) 의 식이 필요하다.'],
            [NB('F(1) = 1 − 6 + 9 = 4,') + ' ' + NB('F(3) = 27 − 54 + 27 = 0'), '위는 y = F(x), 아래는 y = F′(x) 의 그래프다.', D5F4]], a: '극댓값 4, 극솟값 0' },
        { k: 'walk', h: '적분하는 식 안에 x 가 있을 때', q: '다항함수 f(x) 가 모든 실수 x 에 대하여 ' + J(DI('0', 'x', '(x − t)f(t)', 'dt') + ' =', X3 + ' + ' + X2 + ' 을') + ' 만족시킬 때, f(1) 의 값은?', f: D5F5Q, cap: '오른쪽 식 y = ' + X3 + ' + ' + X2 + ' 의 그래프다.',
          steps: [[NB('x' + DI('0', 'x', 'f(t)', 'dt') + ' − ' + DI('0', 'x', 'tf(t)', 'dt') + ' =') + ' ' + NB(X3 + ' + ' + X2), '적분하는 변수는 t 다. x 는 t 에 따라 변하지 않으므로 상수처럼 정적분 앞으로 꺼낸다.'],
            [NB(DI('0', 'x', 'f(t)', 'dt') + ' + xf(x) − xf(x) =') + ' ' + NB('3' + X2 + ' + 2x'), '양변을 x 에 대하여 미분한다. 첫째 항에는 곱의 미분법을 쓴다.'],
            [J(DI('0', 'x', 'f(t)', 'dt') + ' =', '3' + X2 + ' + 2x'), 'xf(x) 가 서로 지워진다.'],
            ['f(x) = 6x + 2', '한 번 더 미분한다.'],
            [J('f(1) =', '6 + 2 =', '8'), '그림은 y = f(x) 의 그래프다.', D5F5]], a: '8' },
        { k: 'trap', h: '아래끝을 넣지 않는 실수', q: '다항함수 f(x) 가 모든 실수 x 에 대하여 ' + NB(DI('1', 'x', 'f(t)', 'dt') + ' = ' + X3 + ' + ax 를') + ' 만족시킬 때, f(x) 를 구하시오. ' + NB('(a 는 상수)'), f: D5T9, cap: '푸른 곡선 y = ' + X3 + ' − x 는 점 (1, 0) 을 지나지만 붉은 점선 y = ' + X3 + ' + x 는 지나지 않는다.',
          bad: '양변을 미분하면 ' + NB('f(x) = 3' + X2 + ' + a 다.') + ' a 의 값은 알 수 없다.', good: 'x = 1 을 넣으면 ' + NB('0 = 1 + a 이므로') + ' a = −1 이다. 그래서 ' + NB('f(x) = 3' + X2 + ' − 1 이다.'),
          t: ['미분만 하면 아래끝 1 을 쓰지 않은 것이다. <em>x = 1 이면 정적분이 0</em> 이라는 조건이 식 안에 숨어 있다.'] }
      ] },
    // ───────── 11. 정적분이 든 등식 ─────────
    { id: 'fconst', n: '정적분이 든 등식', s: '두 끝이 상수인 정적분을 k 로 놓는다', ty: ['fconst'], chk: ['C5.fconst'],
      gist: { f: D5K1, box: ['연속함수 f(x) 의 식에 아래끝과 위끝이 상수인 정적분이 들어 있을 때', NO('①') + '정적분을 상수 k 로 놓는다.', NO('②') + NB('f(x) 를') + ' k 가 든 식으로 나타낸다.', NO('③') + '그 식을 정적분에 다시 넣어 k 의 값을 구한다.'],
        t: ['예를 들어 ' + NB('f(x) = 2x + ' + DI('0', '2', 'f(t)', 'dt') + ' 이면'), [NB(DI('0', '2', 'f(t)', 'dt') + ' = k,') + ' ' + NB('f(x) = 2x + k'), J('k =', DI('0', '2', '(2t + k)', 'dt') + ' =', '4 + 2k'), NB('k = −4,') + ' ' + NB('f(x) = 2x − 4')]] },
      cards: [
        { k: 'see', h: '등식에 맞는 수 찾기', f: D5K, ctl: { k: 'tabs', o: ['k = 1', 'k = 0', 'k = −1'], v: 0 },
          t0: [NB('f(x) = 3' + X2 + ' + 2' + DI('0', '1', 'f(t)', 'dt') + ' 를') + ' 만족시키는 연속함수 f(x) 를 찾아보자. ' + NB(DI('0', '1', 'f(t)', 'dt') + ' 는') + ' 하나의 수이므로 k 라 하면 f(x) = 3' + X2 + ' + 2k 다. k 에 몇 가지 수를 넣어 본다.'],
          cap: function (v) { return ['k = 1 이면 ' + NB('f(x) = 3' + X2 + ' + 2 이고') + ' 0 에서 1 까지의 정적분은 3 이다. k 와 다르다.', 'k = 0 이면 ' + NB('f(x) = 3' + X2 + ' 이고') + ' 0 에서 1 까지의 정적분은 1 이다. k 와 다르다.', 'k = −1 이면 ' + NB('f(x) = 3' + X2 + ' − 2 이고') + ' 0 에서 1 까지의 정적분은 1 − 2 = −1 이다. k 와 같다.'][v]; },
          t: ['넣은 k 의 값과 그때의 정적분이 <em>같아야</em> 등식이 성립한다. 수를 하나씩 넣어 보는 대신 식으로 쓰면', [J('k =', DI('0', '1', '(3' + T2 + ' + 2k)', 'dt') + ' =', '1 + 2k'), 'k = −1'], '그래서 f(x) = 3' + X2 + ' − 2 다.'] },
        { k: 'rule', h: '정적분을 k 로 놓기', f: D5K1, cap: '구한 함수 y = 2x − 4 의 그래프다. x축 아래에 있는 삼각형의 넓이가 4 이므로 0 에서 2 까지의 정적분은 −4 이고, 이것이 k 의 값과 같다.',
          box: ['연속함수 f(x) 의 식에 아래끝과 위끝이 상수인 정적분이 들어 있을 때', NO('①') + '정적분을 상수 k 로 놓는다.', NO('②') + NB('f(x) 를') + ' k 가 든 식으로 나타낸다.', NO('③') + '그 식을 정적분에 다시 넣어 k 의 값을 구한다.'],
          ex: [NB('f(x) = 2x + ' + DI('0', '2', 'f(t)', 'dt') + ' 에서') + ' ' + NB(DI('0', '2', 'f(t)', 'dt') + ' = k 라') + ' 하면 ' + NB('f(x) = 2x + k'), J('k =', DI('0', '2', '(2t + k)', 'dt') + ' =', '4 + 2k 이므로') + ' ' + NB('k = −4,') + ' ' + NB('f(x) = 2x − 4')],
          t: ['아래끝과 위끝이 모두 상수인 정적분은 <em>하나의 수</em>다. f(x) 를 아직 몰라도 k 로 놓을 수 있다.', '다시 적분할 때 k 는 상수이므로 k 를 t 에 대하여 적분하면 kt 다.'] },
        { k: 'walk', h: '정적분에 수가 곱해져 있을 때', q: '다항함수 f(x) 가<br>' + J('f(x) =', '3' + X2 + ' + 2x + 2' + DI('0', '1', 'f(t)', 'dt') + ' 를') + ' 만족시킬 때, f(2) 의 값은?',
          steps: [[NB(DI('0', '1', 'f(t)', 'dt') + ' = k 로') + ' 놓으면 ' + NB('f(x) = 3' + X2 + ' + 2x + 2k'), '두 끝이 상수이므로 정적분은 하나의 수다. 앞에 곱해진 2 를 잊지 않는다.'],
            [J('k =', DI('0', '1', '(3' + T2 + ' + 2t + 2k)', 'dt') + ' =', EV(T3 + ' + ' + T2 + ' + 2kt', '0', '1')), '구한 식을 정적분에 다시 넣는다.'],
            [NB('k = 2 + 2k 에서') + ' ' + NB('k = −2'), NB('f(x) = 3' + X2 + ' + 2x − 4 다.')],
            [J('f(2) =', '12 + 4 − 4 =', '12'), '그림은 y = f(x) 의 그래프다.', D5K2]], a: '12' },
        { k: 'walk', h: '적분 구간이 대칭일 때', q: '다항함수 f(x) 가<br>' + J('f(x) =', '3' + X2 + ' + 4x + ' + DI('−1', '1', 'f(t)', 'dt') + ' 를') + ' 만족시킬 때, f(1) 의 값은?',
          steps: [[NB(DI('−1', '1', 'f(t)', 'dt') + ' = k 로') + ' 놓으면 ' + NB('f(x) = 3' + X2 + ' + 4x + k'), '정적분을 k 로 놓는다.'],
            [J('k =', DI('−1', '1', '(3' + T2 + ' + 4t + k)', 'dt') + ' =', '2' + DI('0', '1', '(3' + T2 + ' + k)', 'dt')), '적분 구간이 [−1, 1] 이므로 홀수 차수의 항 4t 는 지우고 나머지는 2배 한다.'],
            [J('k =', '2' + EV(T3 + ' + kt', '0', '1') + ' =', '2 + 2k'), 'k 도 상수항이므로 2배가 된다.'],
            ['k = −2', NB('f(x) = 3' + X2 + ' + 4x − 2 다.')],
            [J('f(1) =', '3 + 4 − 2 =', '5'), '그림은 y = f(x) 의 그래프다.', D5K3]], a: '5' },
        { k: 'walk', h: '정적분에 x 가 곱해져 있을 때', q: '다항함수 f(x) 가 ' + NB('f(x) = 6' + X2 + ' + x' + DI('0', '1', 'f(t)', 'dt') + ' 를') + ' 만족시킬 때, f(1) 의 값은?',
          steps: [[NB(DI('0', '1', 'f(t)', 'dt') + ' = k 로') + ' 놓으면 ' + NB('f(x) = 6' + X2 + ' + kx'), 'k 는 상수항이 아니라 x 의 계수가 된다.'],
            [J('k =', DI('0', '1', '(6' + T2 + ' + kt)', 'dt') + ' =', EV('2' + T3 + ' + ' + fr('k', '2') + T2, '0', '1')), 'kt 를 적분하면 ' + fr('k', '2') + T2 + ' 이다.'],
            [NB('k = 2 + ' + fr('k', '2') + ' 에서') + ' ' + NB('k = 4'), NB('f(x) = 6' + X2 + ' + 4x 다.')],
            [J('f(1) =', '6 + 4 =', '10'), '그림에서 색칠한 부분의 넓이가 4 로 k 의 값과 같다.', D5K4]], a: '10' },
        { k: 'trap', h: '상수인 정적분을 미분하는 실수', q: '연속함수 f(x) 가 ' + NB('f(x) = 2x + ' + DI('0', '2', 'f(t)', 'dt') + ' 를') + ' 만족시킬 때, f′(x) 를 구하시오.', f: D5T10, cap: '직선 y = 2x + k 의 기울기는 k 의 값이 무엇이든 2 다. 실선이 등식에 맞는 k = −4 일 때다.',
          bad: '정적분을 미분하면 f(x) 가 되므로 ' + NB('f′(x) = 2 + f(x) 다.'), good: '두 끝이 상수인 정적분은 상수다. 상수를 미분하면 0 이므로 ' + NB('f′(x) = 2 다.'),
          t: ['미분해서 f(x) 가 나오는 것은 위끝이 x 인 정적분이다. <em>위끝이 x 이면 미분하고, 두 끝이 상수이면 k 로 놓는다</em>.'] }
      ] },
    // ───────── 12. 정적분과 극한 ─────────
    { id: 'limit', n: '정적분과 극한', s: '넓이를 폭으로 나누면 함숫값이 된다', ty: ['intlim', 'intdlim'], chk: ['C5.intlim'],
      gist: { f: D5LR, box: ['함수 f(x) 가 x = a 를 포함하는 열린구간에서 연속일 때', J(lim('h→0', fr('1', 'h') + DI('a', 'a + h', 'f(t)', 'dt')) + ' =', 'f(a)'), J(lim('x→a', fr('1', 'x − a') + DI('a', 'x', 'f(t)', 'dt')) + ' =', 'f(a)')],
        t: ['띠의 넓이를 폭으로 나눈 값은 폭이 0 에 가까워질 때 x = a 에서의 함숫값 f(a) 에 가까워진다. 예를 들어', [J(lim('x→3', fr('1', 'x − 3') + DI('3', 'x', '(' + T2 + ' + 1)', 'dt')) + ' =', '9 + 1 =', '10')]] },
      cards: [
        { k: 'see', h: '넓이를 폭으로 나눈 값의 극한', f: D5AV, ctl: { k: 'tabs', o: ['h = 1', 'h = 0.5', 'h = 0.1'], v: 0 },
          t0: ['곡선 y = 3' + T2 + ' 아래에서 1 부터 1 + h 까지의 띠를 넓이와 폭이 같은 직사각형으로 바꾸어 보자. 직사각형의 높이는 (띠의 넓이) ÷ h 다.'],
          cap: function (v) { return ['h = 1 이면 붉은 직사각형의 높이는 7 이다.', 'h = 0.5 이면 붉은 직사각형의 높이는 4.75 다.', 'h = 0.1 이면 붉은 직사각형의 높이는 3.31 이다.'][v]; },
          t: ['h 가 0 에 가까워지면 직사각형의 높이는 t = 1 에서의 함숫값 ' + NB('3 × ' + sq('1') + ' = 3 에') + ' 가까워진다.', [J(lim('h→0', fr('1', 'h') + DI('1', '1 + h', '3' + T2, 'dt')) + ' =', '3')], '넓이는 0 에 가까워지지만 <em>폭으로 나눈 값은 0 이 아니다</em>.'] },
        { k: 'rule', h: '정적분으로 나타낸 함수의 극한', f: D5LR, cap: '띠의 폭 h 가 0 에 가까워지면 띠의 높이는 f(a) 에 가까워진다.',
          box: ['함수 f(x) 가 x = a 를 포함하는 열린구간에서 연속일 때', J(lim('h→0', fr('1', 'h') + DI('a', 'a + h', 'f(t)', 'dt')) + ' =', 'f(a)'), J(lim('x→a', fr('1', 'x − a') + DI('a', 'x', 'f(t)', 'dt')) + ' =', 'f(a)')],
          ex: [J(lim('x→3', fr('1', 'x − 3') + DI('3', 'x', '(' + T2 + ' + 1)', 'dt')) + ' =', '9 + 1 =', '10')],
          t: ['f(t) 의 한 부정적분을 F(t) 라 하면 정적분은 F(t) 의 함숫값의 차다.', [J(fr('1', 'h') + DI('a', 'a + h', 'f(t)', 'dt') + ' =', fr('F(a + h) − F(a)', 'h'))], 'h → 0 일 때 오른쪽은 미분계수 F′(a) 가 된다. ' + NB('F′(x) = f(x) 이므로') + ' 극한값은 <em>f(a)</em> 다.', 'a + h 를 x 로 바꾸어 쓰면 h 는 x − a 이고 둘째 식이 된다.'] },
        { k: 'walk', h: 'h 로 나누는 꼴', q: '함수 ' + NB('f(x) = ' + X2 + ' − 2x + 3 에') + ' 대하여 ' + NB(lim('h→0', fr('1', 'h') + DI('2', '2 + h', 'f(t)', 'dt')) + ' 의') + ' 값은?', f: D5L2, cap: '색칠한 띠의 넓이를 폭 h 로 나눈 값의 극한이다.',
          steps: [[J(DI('2', '2 + h', 'f(t)', 'dt') + ' =', 'F(2 + h) − F(2)'), '연속함수 f(t) 의 한 부정적분을 F(t) 라 한다.'],
            [J(lim('h→0', fr('F(2 + h) − F(2)', 'h')) + ' =', 'F′(2)'), '미분계수의 정의다.'],
            [J('F′(2) =', 'f(2) =', '4 − 4 + 3 =', '3'), NB('F′(x) = f(x) 이므로') + ' f(x) 에 x = 2 를 넣는다.']], a: '3' },
        { k: 'walk', h: 'x − a 로 나누는 꼴', q: NB(lim('x→1', fr('1', 'x − 1') + DI('1', 'x', '(2' + T3 + ' + t)', 'dt')) + ' 의') + ' 값은?', f: D5L3, cap: '1 부터 x 까지의 띠다. x 가 1 에 가까워지면 띠가 가늘어진다.',
          steps: [[J(DI('1', 'x', '(2' + T3 + ' + t)', 'dt') + ' =', 'F(x) − F(1)'), NB('f(t) = 2' + T3 + ' + t 라') + ' 하고 한 부정적분을 F(t) 라 한다.'],
            [J(lim('x→1', fr('F(x) − F(1)', 'x − 1')) + ' =', 'F′(1)'), '미분계수의 정의다.'],
            [J('F′(1) =', 'f(1) =', '2 + 1 =', '3'), '그림에서 t = 1 일 때의 함숫값이다.']], a: '3' },
        { k: 'walk', h: '위끝이 1 + 2h 일 때', q: NB(lim('h→0', fr('1', 'h') + DI('1', '1 + 2h', '(3' + T2 + ' + 1)', 'dt')) + ' 의') + ' 값은?', f: D5L4, cap: '띠의 폭이 h 가 아니라 2h 다.',
          steps: [[J(DI('1', '1 + 2h', '(3' + T2 + ' + 1)', 'dt') + ' =', 'F(1 + 2h) − F(1)'), NB('f(t) = 3' + T2 + ' + 1 이라') + ' 하고 한 부정적분을 F(t) 라 한다.'],
            [J(lim('h→0', fr('F(1 + 2h) − F(1)', '2h') + ' × 2') + ' =', '2F′(1)'), '분모를 띠의 폭 2h 에 맞추려고 2 를 곱하고 나누었다.'],
            [J('2F′(1) =', '2f(1) =', '2 × 4 =', '8'), 'f(1) = 3 + 1 = 4 다.']], a: '8' },
        { k: 'walk', h: '분모를 인수분해하는 경우', q: NB(lim('x→2', fr('1', X2 + ' − 4') + DI('2', 'x', '(' + T3 + ' + 4)', 'dt')) + ' 의') + ' 값은?', f: D5L5, cap: '2 부터 x 까지의 띠다. t = 2 일 때의 높이는 12 다.',
          steps: [[J(fr('1', X2 + ' − 4') + DI('2', 'x', '(' + T3 + ' + 4)', 'dt') + ' =', fr('F(x) − F(2)', '(x − 2)(x + 2)')), NB('f(t) = ' + T3 + ' + 4 라') + ' 하고 한 부정적분을 F(t) 라 한다. 분모는 인수분해한다.'],
            [J(lim('x→2', fr('F(x) − F(2)', 'x − 2') + ' × ' + fr('1', 'x + 2')) + ' =', 'F′(2) × ' + fr('1', '4')), '두 식이 모두 수렴하므로 극한값을 따로 구해 곱한다.'],
            [J('f(2) × ' + fr('1', '4') + ' =', '12 × ' + fr('1', '4') + ' =', '3'), NB('F′(2) = f(2) = 8 + 4 = 12 다.')]], a: '3' },
        { k: 'trap', h: '정적분이 0 이라고 답하는 실수', q: NB(lim('x→2', fr('1', 'x − 2') + DI('2', 'x', '(' + T2 + ' + 1)', 'dt')) + ' 의') + ' 값은?', f: D5T11, cap: 'x 가 2 에 가까워지면 띠의 넓이와 폭이 함께 0 에 가까워진다.',
          bad: 'x 가 2 에 가까워지면 정적분이 0 에 가까워지므로 극한값은 0 이다.', good: '분모 x − 2 도 0 에 가까워진다. 미분계수로 바꾸면 ' + NB('f(t) = ' + T2 + ' + 1 일 때') + ' ' + NB('f(2) = 4 + 1 = 5 다.'),
          t: ['분모와 분자가 모두 0 에 가까워질 때는 바로 답할 수 없다. <em>넓이를 폭으로 나눈 값</em>, 곧 띠의 높이가 어디에 가까워지는지 본다.'] }
      ] }
  ]);
  })();

  // ══════════ 미적분Ⅰ · 정적분의 활용 ══════════
  (function () {
  // ════════ 정적분의 활용 (C6) · 그림 ════════
  var P0 = function (x, y) { return [x, y, 1, '']; }, O0 = function (x, y) { return [x, y, 0, '']; };
  var sgn = function (n) { return n < 0 ? '−' + (-n) : String(n); };
  var ST = function () { return ['stack', Array.prototype.slice.call(arguments)]; };
  /* 넓이: 곡선 f 와 곡선 g(없으면 x축) 사이를 a 에서 b 까지 칠한다. 양수인 곳은 파랑, 음수인 곳은 K.fRED 를 넘긴다 */
  var AR = function (PX, PY, f, a, b, c, g) {
    var n = 48, i, x, d = '';
    for (i = 0; i <= n; i++) { x = a + (b - a) * i / n; d += (i ? 'L' : 'M') + r1(PX(x)) + ' ' + r1(PY(f(x))); }
    for (i = n; i >= 0; i--) { x = a + (b - a) * i / n; d += 'L' + r1(PX(x)) + ' ' + r1(PY(g ? g(x) : 0)); }
    return pa(d + 'Z', c || K.fBLU);
  };
  /* 구간의 끝에 세우는 세로선 */
  var ED = function (PX, PY, f, xs, c) { return xs.map(function (x) { return Math.abs(f(x)) > 1e-9 ? ln(PX(x), PY(0), PX(x), PY(f(x)), c || BLU, 1.7) : ''; }).join(''); };
  /* 넓이 속에 쓰는 값('9/2' 는 세로 분수) */
  var Nv = function (PX, PY, x, y, s, c) { return val(PX(x), PY(y) + 5, s, { z: 15, c: c || BLU, b: 1 }); };
  /* 대문자 함수 이름이 든 이름표(기울임): (x, y) 는 눈금 좌표 */
  var Fi = function (PX, PY, x, y, s, c, a, dx, dy) { return mt(PX(x) + (dx || 0), PY(y) + (dy || 0), s, { z: 13.5, c: c || BLU, a: a || 's', b: 1, it: 1 }); };
  /* 짧은 접선 조각: 점 (a, b) 를 지나고 기울기가 m, 화면에서 반길이 r */
  var TS = function (PX, PY, a, b, m, r, c, w) { var ux = PX(1) - PX(0), uy = PY(0) - PY(1), dx = ux, dy = -m * uy, d = Math.sqrt(dx * dx + dy * dy); return ln(PX(a) - dx / d * r, PY(b) - dy / d * r, PX(a) + dx / d * r, PY(b) + dy / d * r, c || RED, w || 2.2); };
  /* 축 아래 · 축 왼쪽의 눈금 글자 */
  var Ax = function (PX, PY, x, s, c, dx) { return mt(PX(x) + (dx || 0), PY(0) + 16, s, { z: 14, c: c || INK }); };
  var Ay = function (PX, PY, y, s, c) { return mt(PX(0) - 5, PY(y) + 4.5, s, { z: 14, a: 'e', c: c || INK }); };
  /* 양쪽 화살촉이 달린 세로 치수 */
  var DV = function (X, y1, y2, c) { return ln(X, y1, X, y2, c || RED, 1.8) + K.head(X, y1, y1 < y2 ? -Math.PI / 2 : Math.PI / 2, c || RED, 6.5) + K.head(X, y2, y1 < y2 ? Math.PI / 2 : -Math.PI / 2, c || RED, 6.5); };
  /* x축 아래에 나란한 화살표: 아래끝에서 위끝으로 */
  var DR = function (PX, PY, a, b, c, dy) { var y = PY(0) + (dy || 22); return ci(PX(a), y, 3, c || GRN) + ar(PX(a), y, PX(b), y, c || GRN, 2); };
  /* 작은 그래프: 왼쪽 위 (X, Y), 너비 w, 높이 h, 범위 xr · yr, 곡선 [함수, 색, 굵기, 점선] */
  var MN = function (X, Y, w, h, xr, yr, cs) {
    var px = function (x) { return X + (x - xr[0]) / (xr[1] - xr[0]) * w; }, py = function (y) { return Y + (yr[1] - y) / (yr[1] - yr[0]) * h; }, s = ln(X, py(0), X + w, py(0), GRY, 1) + ln(px(0), Y, px(0), Y + h, GRY, 1);
    cs.forEach(function (c) { var d = '', pen = 0, i, x, y; for (i = 0; i <= 80; i++) { x = xr[0] + (xr[1] - xr[0]) * i / 80; y = c[0](x); if (!isFinite(y) || y < yr[0] || y > yr[1]) { pen = 0; continue; } d += (pen ? 'L' : 'M') + r1(px(x)) + ' ' + r1(py(y)); pen = 1; } s += pa(d, 'none', c[1] || BLU, c[2] || 2, c[3]); });
    return { s: s, px: px, py: py };
  };
  var fSq = function (x) { return x * x; };
  /* 넓이의 이름 S₁, S₂ · 경계가 되는 세로 직선과 그 이름 · 대문자 이름 S, A, B */
  var Sn = function (PX, PY, x, y, i, c) { return mt(PX(x), PY(y) + 5, i ? 'S_' + i : 'S', { z: 15, c: c || BLU, b: 1, it: 1 }); };
  var LX = function (PX, PY, k, y0, y1, s, a, dx, dy) { return ln(PX(k), PY(y0), PX(k), PY(y1), GRN, 1.7) + (s ? Lb(PX, PY, k, y1, s, GRN, a || 's', dx === undefined ? 5 : dx, dy === undefined ? 9 : dy) : ''); };
  /* 일차·이차·삼차함수 */
  var pol = function (c) { return function (x) { var s = 0, i; for (i = c.length - 1; i >= 0; i--) s = s * x + c[i]; return s; }; };

  // ───── 0. 곡선과 x축 사이의 넓이 ─────
  /* 벽의 물결 모양: 가로선 위쪽 6, 아래쪽 3(제곱미터). v: 칠한 곳의 수 */
  F.c6wall = function (o) {
    var v = o.v || 0, u = 34, X0 = 26, Y = 92, a = 3 * Math.SQRT2, b = 3, h = a / 2, k = 1.5, s, i, j, d1 = '', d2 = '', x, X = function (t) { return X0 + t * u; };
    s = rc(8, 6, 284, 160, '#efe6d6', INK, 1.4, 3);
    for (i = 1; i < 10; i++) { s += ln(8, 6 + 16 * i, 292, 6 + 16 * i, '#ddd0b8', 1); for (j = 0; j < 9; j++) s += ln(8 + 34 * j + (i % 2 ? 17 : 0) + 6, 6 + 16 * (i - 1), 8 + 34 * j + (i % 2 ? 17 : 0) + 6, 6 + 16 * i, '#ddd0b8', 1); }
    for (i = 0; i <= 40; i++) { x = a * i / 40; d1 += (i ? 'L' : 'M') + r1(X(x)) + ' ' + r1(Y - u * 4 * h * x * (a - x) / (a * a)); }
    for (i = 0; i <= 40; i++) { x = b * i / 40; d2 += (i ? 'L' : 'M') + r1(X(a + x)) + ' ' + r1(Y + u * 4 * k * x * (b - x) / (b * b)); }
    if (v > 0) s += pa(d1 + 'Z', 'rgba(58,110,190,.62)');
    if (v > 1) s += pa(d2 + 'Z', 'rgba(58,110,190,.62)');
    s += pa(d1, 'none', INK, 2.2) + pa(d2, 'none', INK, 2.2) + ln(14, Y, 286, Y, INK, 1.8);
    s += mt(X(a / 2), Y - 24, '6 m^2', { z: 17, b: 1, up: 1, c: v > 0 ? '#fff' : INK }) + mt(X(a + b / 2), Y + 27, '3 m^2', { z: 16, b: 1, up: 1, c: v > 1 ? '#fff' : INK });
    /* 롤러 */
    if (v) { x = v > 1 ? X(a + b) - 24 : X(a) - 10; j = v > 1 ? Y + 16 : Y - 26; s += rc(x, j, 26, 11, '#5f86c4', INK, 1.3, 3) + pa('M' + (x + 26) + ' ' + (j + 5.5) + 'h6v13h-19v7', 'none', INK, 2) + rc(x + 9.5, j + 25, 7, 20, '#c98a4b', INK, 1.2, 2); }
    return svg(172, s);
  };
  var D6WALL = function (v) { return ['c6wall', { v: v }]; };
  /* y = x − 1, 0 ≤ x ≤ 3 */
  var D6A2 = G({ x: [-1.2, 4.2], y: [-1.6, 2.7], uy: 37, xt: tk(1, 3), yt: tk(-1, 2), c: [PL([-1, 1])], d: [[0, 2, 3, 2]], p: [] },
    function (PX, PY) { var f = pol([-1, 1]); return AR(PX, PY, f, 0, 1, K.fRED) + AR(PX, PY, f, 1, 3) + ED(PX, PY, f, [0], RED) + ED(PX, PY, f, [3]) + val(PX(-.72), PY(-.42) + 4, '1/2', { z: 13.5, c: RED, b: 1 }) + ln(PX(-.5), PY(-.4), PX(.22), PY(-.4), RED, 1) + Nv(PX, PY, 2.3, .55, '2', BLU) + Lb(PX, PY, 1.75, 1.35, 'y = x − 1', BLU, 'e'); });
  /* 오른쪽 끝 b 를 바꾸어 정적분의 값과 넓이를 견준다: b 는 1, 2, 3, 4 */
  var D6A2F = function (b) {
    b = +b;
    return G({ x: [-1.2, 5.2], y: [-1.6, 3.7], uy: 30, xt: b > 1 ? tk(1, b) : tk(1), yt: b > 1 ? tk(-1, b - 1) : tk(-1), c: [PL([-1, 1])], d: b > 1 ? [[0, b - 1, b, b - 1]] : [], p: [] },
      function (PX, PY) {
        var f = pol([-1, 1]), s = AR(PX, PY, f, 0, 1, K.fRED) + ED(PX, PY, f, [0], RED) + val(PX(-.72), PY(-.42) + 4, '1/2', { z: 13.5, c: RED, b: 1 }) + ln(PX(-.5), PY(-.4), PX(.22), PY(-.4), RED, 1);
        if (b > 1) s += AR(PX, PY, f, 1, b) + ED(PX, PY, f, [b]);
        if (b === 2) s += val(PX(2.8), PY(.45) + 4, '1/2', { z: 13.5, c: BLU, b: 1 }) + ln(PX(2.55), PY(.45), PX(1.78), PY(.35), BLU, 1);
        if (b === 3) s += Nv(PX, PY, 2.3, .55, '2', BLU);
        if (b === 4) s += Nv(PX, PY, 3.1, .75, '9/2', BLU);
        return s + (b === 2 ? Lb(PX, PY, 2.2, 1.8, 'y = x − 1', BLU, 'e') : Lb(PX, PY, 1.75, 1.35, 'y = x − 1', BLU, 'e'));
      });
  };
  /* 일반: v 0 이면 y = f(x), 1 이면 y = |f(x)| */
  var D6A3 = function (v) {
    var f = function (x) { return .28 * (x - .4) * (x - 3) * (x - 5.3); }, g = v ? function (x) { return Math.abs(f(x)); } : f;
    return G({ x: [-.6, 5.7], y: [-1.9, 2.2], uy: 39, xt: [], yt: [], c: v ? [FN(g, { d: [.4, 4.95] }), FN(f, { d: [3, 4.95], thin: 1, dash: 1 })] : [FN(f, { d: [.15, 5.45] })], p: [] },
      function (PX, PY) { return AR(PX, PY, g, 1, 3) + AR(PX, PY, g, 3, 4.7, v ? K.fBLU : K.fRED) + ED(PX, PY, g, [1]) + ED(PX, PY, g, [4.7], v ? BLU : RED) + Ax(PX, PY, 1, 'a') + (v ? Ax(PX, PY, 4.7, 'b') : mt(PX(4.7), PY(0) - 7, 'b', { z: 14 })) + Sn(PX, PY, 1.85, .6, 1, BLU) + Sn(PX, PY, 3.95, v ? .55 : -.55, 2, v ? BLU : RED) + Lb(PX, PY, 2.35, 1.75, v ? 'y = |f(x)|' : 'y = f(x)', BLU, 's', 2, 0); });
  };
  /* y = 3x², x축, x = 2 */
  var D6A4 = G({ x: [-1.6, 3.8], y: [-1.3, 13.4], uy: 11.8, xt: tk(2), yt: tk(12), c: [PL([0, 0, 3], { d: [-1.6, 2.1] })], d: [[0, 12, 2, 12]], p: [] },
    function (PX, PY) { return AR(PX, PY, pol([0, 0, 3]), 0, 2) + LX(PX, PY, 2, 0, 13, 'x = 2', 's', 6, 24) + Lb(PX, PY, 1.35, 7.4, 'y = 3x^2', BLU, 'e', -6, 0); });
  /* y = −3x², x = 1, x = 2 */
  var D6A5 = G({ x: [-1.6, 3.8], y: [-13.2, 1.5], uy: 11.6, xt: [], yt: [], c: [PL([0, 0, -3], { d: [-1.5, 2.06] })], p: [] },
    function (PX, PY) { return AR(PX, PY, pol([0, 0, -3]), 1, 2, K.fRED) + ln(PX(1), PY(.8), PX(1), PY(-12.6), GRN, 1.7) + ln(PX(2), PY(.8), PX(2), PY(-12.6), GRN, 1.7) + mt(PX(1) - 5, PY(0) - 5, '1', { z: 13, a: 'e' }) + mt(PX(2) + 5, PY(0) - 5, '2', { z: 13, a: 's' }) + Lb(PX, PY, 1, -10.6, 'x = 1', GRN, 'e', -6, 0) + Lb(PX, PY, 2, -8, 'x = 2', GRN, 's', 6, 0) + Lb(PX, PY, -1.3, -6.1, 'y = −3x^2', BLU, 's', 4, 0); });
  /* y = x² − 2x, x = 1, x = 3. d: 1 이면 값까지 */
  var D6A6 = function (d) {
    var f = pol([0, -2, 1]);
    return G({ x: [-1.2, 4.7], y: [-2.1, 3.6], uy: 30, xt: [], yt: [], c: [PL([0, -2, 1], { d: [-.95, 3.08] })], p: [] },
      function (PX, PY) { return AR(PX, PY, f, 1, 2, K.fRED) + AR(PX, PY, f, 2, 3) + ln(PX(1), PY(.9), PX(1), PY(-1.95), GRN, 1.7) + mt(PX(1) - 5, PY(0) - 6, '1', { z: 13, a: 'e' }) + ln(PX(3), PY(-.5), PX(3), PY(3.4), GRN, 1.7) + mt(PX(2) - 3, PY(0) - 6, '2', { z: 13 }) + mt(PX(3) + 5, PY(0) + 15, '3', { z: 13, a: 's' }) + Lb(PX, PY, 1, -1.8, 'x = 1', GRN, 'e', -5, 0) + Lb(PX, PY, 3, 3, 'x = 3', GRN, 's', 6, 0) + (d ? val(PX(1.4), PY(-.42) + 4, '2/3', { z: 12.5, c: RED, b: 1 }) + val(PX(2.76), PY(.72) + 4, '4/3', { z: 12.5, c: BLU, b: 1 }) : '') + Lb(PX, PY, .3, 2.5, 'y = x^2 − 2x', BLU, 's'); });
  };
  var D6A6A = D6A6(0), D6A6B = D6A6(1);
  /* 0 ≤ x ≤ 2 에서 양수, 2 ≤ x ≤ 4 에서 음수. d: 1 이면 넓이의 값까지 */
  var D6A7 = function (d) {
    var f = function (x) { return x < 2 ? 1.25 * (2 - x) * (x + .8) * 1.12 : -.42 * (x - 2) * (5.4 - x) * 1.05; };
    return G({ x: [-1, 5.6], y: [-1.9, 3.5], uy: 32, xt: [], yt: [], c: [FN(f, { d: [-.25, 4.5] })], p: [] },
      function (PX, PY) { return AR(PX, PY, f, 0, 2) + AR(PX, PY, f, 2, 4, K.fRED) + ED(PX, PY, f, [0]) + ED(PX, PY, f, [4], RED) + mt(PX(2) + 7, PY(0) - 6, '2', { z: 13 }) + mt(PX(4), PY(0) - 7, '4', { z: 13 }) + (d ? Nv(PX, PY, .85, 1, '5', BLU) + Nv(PX, PY, 3.1, -.55, '3', RED) : '') + Lb(PX, PY, 1.45, 2.7, 'y = f(x)', BLU, 's', 6, 0); });
  };
  var D6A7A = D6A7(0), D6A7B = D6A7(1);
  /* y = x³, −1 ≤ x ≤ 1 */
  var D6A8 = G({ x: [-2, 2.4], y: [-1.6, 1.7], uy: 52, xt: tk(1), yt: tk(1, -1), c: [PL([0, 0, 0, 1], { d: [-1.16, 1.18] })], d: [[0, 1, 1, 1], [-1, -1, 0, -1]], p: [] },
    function (PX, PY) { var f = pol([0, 0, 0, 1]); return AR(PX, PY, f, -1, 0, K.fRED) + AR(PX, PY, f, 0, 1) + ED(PX, PY, f, [-1], RED) + ED(PX, PY, f, [1]) + mt(PX(-1), PY(0) - 7, '−1', { z: 12.5 }) + val(PX(1.5), PY(.42) + 4, '1/4', { z: 13.5, c: BLU, b: 1 }) + ln(PX(1.38), PY(.38), PX(.82), PY(.26), BLU, 1) + val(PX(-1.5), PY(-.42) + 4, '1/4', { z: 13.5, c: RED, b: 1 }) + ln(PX(-1.38), PY(-.38), PX(-.82), PY(-.26), RED, 1) + Lb(PX, PY, 1.2, 1.45, 'y = x^3', BLU, 's', 7, 0); });

  // ───── 1. x축과의 교점으로 구간 정하기 ─────
  /* y = 4 − x². v 0: x = ±1, 1: x축과 만나는 점, 2: x = ±3 */
  var D6B1 = function (v) {
    var f = pol([4, 0, -1]), k = v + 1;
    return G({ x: [-4.2, 4.6], y: [-5.6, 4.9], uy: 16.5, xt: v === 1 ? tk(-2, 2) : [], yt: [], c: [PL([4, 0, -1], { d: [-3.07, 3.07] })], p: v === 1 ? [P0(-2, 0), P0(2, 0)] : [] },
      function (PX, PY) { return AR(PX, PY, f, -Math.min(k, 2), Math.min(k, 2)) + (v === 2 ? AR(PX, PY, f, -3, -2, K.fRED) + AR(PX, PY, f, 2, 3, K.fRED) : '') +
        (v === 1 ? '' : LX(PX, PY, -k, v ? .9 : -.9, v ? -5.4 : 4.6) + LX(PX, PY, k, v ? .9 : -.9, v ? -5.4 : 4.6) + Lb(PX, PY, -k, v ? 1.2 : -2.1, 'x = −' + k, GRN, 'm', v ? 0 : -8, 0) + Lb(PX, PY, k, v ? 1.2 : -2.1, 'x = ' + k, GRN, 'm', v ? 0 : 8, 0)) +
        val(PX(v ? .55 : .52), PY(1.6) + 5, v ? '32/3' : '22/3', { z: 15, c: BLU, b: 1 }) + (v === 2 ? [-3.5, 3.5].map(function (x) { return val(PX(x), PY(-1.5) + 5, '7/3', { z: 13.5, c: RED, b: 1 }) + ln(PX(x) + (x < 0 ? 8 : -8), PY(-1.5), PX(x * 2.72 / 3.5), PY(-1.5), RED, 1); }).join('') : '') + Lb(PX, PY, 1.35, 3.6, 'y = 4 − x^2', BLU, 's', 6, 0); });
  };
  /* y = x² − 1 */
  var D6B2 = G({ x: [-2.4, 3], y: [-1.6, 2.7], uy: 38, xt: tk(-1, 1), yt: tk(-1), c: [PL([-1, 0, 1], { d: [-1.9, 1.9] })], p: [P0(-1, 0), P0(1, 0)] },
    function (PX, PY) { return AR(PX, PY, pol([-1, 0, 1]), -1, 1, K.fRED) + Lb(PX, PY, 1.62, 1.6, 'y = x^2 − 1', BLU, 's', 12, 0); });
  /* y = −x² + x + 2 */
  var D6B3 = G({ x: [-2.3, 4.2], y: [-1.7, 2.9], uy: 36, xt: tk(-1, 2), yt: tk(2), c: [PL([2, 1, -1], { d: [-1.45, 2.45] })], p: [P0(-1, 0), P0(2, 0)] },
    function (PX, PY) { return AR(PX, PY, pol([2, 1, -1]), -1, 2) + Lb(PX, PY, 1.5, 1.7, 'y = −x^2 + x + 2', BLU, 's', 2, 0); });
  /* y = x² − 2x − 3 */
  var D6B4 = G({ x: [-2.4, 5.2], y: [-4.8, 3.1], uy: 22, xt: tk(-1, 3), yt: tk(-3), c: [PL([-3, -2, 1], { d: [-1.45, 3.45] })], p: [P0(-1, 0), P0(3, 0)] },
    function (PX, PY) { return AR(PX, PY, pol([-3, -2, 1]), -1, 3, K.fRED) + Lb(PX, PY, 3.3, 1.5, 'y = x^2 − 2x − 3', BLU, 'e', -8, -6); });
  /* 최고차항의 계수가 1, x축과 1 · 4 에서 만나는 이차함수 */
  var D6B5 = G({ x: [-1, 5.9], y: [-3.1, 4.7], uy: 22, xt: tk(1, 4), yt: [], c: [PL([4, -5, 1], { d: [.02, 4.95] })], p: [P0(1, 0), P0(4, 0)] },
    function (PX, PY) { return AR(PX, PY, pol([4, -5, 1]), 1, 4, K.fRED) + Lb(PX, PY, 4.55, 2.1, 'y = f(x)', BLU, 'e', -10, 0); });
  /* 포물선과 x축 사이: v 0 이면 α 와 β, 1 이면 0 과 β − α 로 옮긴 것 */
  var D6B6 = function (v) {
    var p = 2.6, al = v ? 0 : 1.3, f = function (x) { return .85 * (x - al) * (x - al - p); };
    return G({ x: [-1.2, 5], y: [-2, 2.2], uy: 38, xt: [], yt: [], c: [FN(f, { d: [al - .62, al + p + .62] })], p: [P0(al, 0), P0(al + p, 0)] },
      function (PX, PY) { return AR(PX, PY, f, al, al + p, K.fRED) + (v ? mt(PX(p) - 2, PY(0) - 8, 'β − α', { z: 14, a: 'e' }) : mt(PX(al) + 9, PY(0) - 7, 'α', { z: 15 }) + mt(PX(al + p) - 9, PY(0) - 7, 'β', { z: 15 })) + Sn(PX, PY, al + p / 2, -.6, 0, RED) + (v ? Lb(PX, PY, .3, 1.95, 'y = ax{x − (β − α)}', BLU, 's') : Lb(PX, PY, al + p + .5, 1.45, 'y = a(x − α)(x − β)', BLU, 'e', -14, 0)); });
  };
  /* y = x² − 4 */
  var D6B7 = G({ x: [-3.6, 4.2], y: [-4.9, 2.9], uy: 22, xt: tk(-2, 2), yt: tk(-4), c: [PL([-4, 0, 1], { d: [-2.6, 2.6] })], p: [P0(-2, 0), P0(2, 0)] },
    function (PX, PY) { return AR(PX, PY, pol([-4, 0, 1]), -2, 2, K.fRED) + Lb(PX, PY, 2.45, 1.7, 'y = x^2 − 4', BLU, 's', 4, 0); });

  // ───── 2. 부호가 여러 번 바뀌는 곡선 ─────
  /* y = x³ − 4x. v 0: 왼쪽, 1: 오른쪽, 2: 둘 다 */
  var D6C1 = function (v) {
    var f = pol([0, -4, 0, 1]);
    return G({ x: [-3.1, 3.5], y: [-4.2, 4.2], uy: 20.5, xt: tk(2), yt: [], c: [PL([0, -4, 0, 1], { d: [-2.42, 2.42] })], p: [P0(-2, 0), P0(0, 0), P0(2, 0)] },
      function (PX, PY) { return (v !== 1 ? AR(PX, PY, f, -2, 0) + Nv(PX, PY, -1.05, 1.1, '4', BLU) : '') + (v !== 0 ? AR(PX, PY, f, 0, 2, K.fRED) + Nv(PX, PY, 1.05, -1.1, '4', RED) : '') + mt(PX(-2) - 7, PY(0) - 6, '−2', { z: 12.5, a: 'm' }) + Lb(PX, PY, 2.28, 2.8, 'y = x^3 − 4x', BLU, 'e', -8, 0); });
  };
  /* 일반: α < β < γ 에서 x축과 만나는 삼차함수 */
  var D6C2 = G({ x: [-.8, 5.9], y: [-1.9, 2.2], uy: 39, xt: [], yt: [], c: [FN(function (x) { return .3 * (x - .7) * (x - 3) * (x - 5.1); }, { d: [.42, 5.38] })], p: [P0(.7, 0), P0(3, 0), P0(5.1, 0)] },
    function (PX, PY) { var f = function (x) { return .3 * (x - .7) * (x - 3) * (x - 5.1); }; return AR(PX, PY, f, .7, 3) + AR(PX, PY, f, 3, 5.1, K.fRED) + mt(PX(.7) + 7, PY(0) + 16, 'α', { z: 15 }) + mt(PX(3) - 8, PY(0) + 16, 'β', { z: 15 }) + mt(PX(5.1) - 8, PY(0) - 7, 'γ', { z: 15 }) + Sn(PX, PY, 1.8, .6, 1, BLU) + Sn(PX, PY, 4.1, -.5, 2, RED) + Lb(PX, PY, 2.5, 1.55, 'y = f(x)', BLU, 's', 2, 0); });
  /* y = 2x³ − 2x */
  var D6C3 = G({ x: [-2, 2.4], y: [-1.45, 1.55], uy: 56, xt: tk(1), yt: [], c: [PL([0, -2, 0, 2], { d: [-1.31, 1.31] })], p: [P0(-1, 0), P0(0, 0), P0(1, 0)] },
    function (PX, PY) { var f = pol([0, -2, 0, 2]); return AR(PX, PY, f, -1, 0) + AR(PX, PY, f, 0, 1, K.fRED) + mt(PX(-1) - 8, PY(0) - 6, '−1', { z: 12.5 }) + Lb(PX, PY, -.12, 1.15, 'y = 2x^3 − 2x', BLU, 'e'); });
  /* y = x³ − x² − 2x */
  var D6C4 = G({ x: [-3, 3.4], y: [-2.6, 1.9], uy: 38, xt: tk(2), yt: [], c: [PL([0, -2, -1, 1], { d: [-1.42, 2.24] })], p: [P0(-1, 0), P0(0, 0), P0(2, 0)] },
    function (PX, PY) { var f = pol([0, -2, -1, 1]); return AR(PX, PY, f, -1, 0) + AR(PX, PY, f, 0, 2, K.fRED) + mt(PX(-1) - 8, PY(0) - 6, '−1', { z: 12.5 }) + Lb(PX, PY, -.12, 1.3, 'y = x^3 − x^2 − 2x', BLU, 'e'); });
  /* y = x²(x − 3) */
  var D6C5 = G({ x: [-1.5, 4.8], y: [-4.8, 2.5], uy: 23.5, xt: tk(3), yt: [], c: [PL([0, 0, -3, 1], { d: [-.86, 3.2] })], p: [P0(0, 0), P0(3, 0)] },
    function (PX, PY) { return AR(PX, PY, pol([0, 0, -3, 1]), 0, 3, K.fRED) + Lb(PX, PY, 3.12, 1.5, 'y = x^3 − 3x^2', BLU, 'e', -8, 0); });
  /* y = (x + 2)²(x − 2) */
  var D6C6 = G({ x: [-3.7, 4.2], y: [-10.4, 4.2], uy: 11.8, xt: tk(-2, 2), yt: tk(-8), c: [PL([-8, -4, 2, 1], { d: [-3.05, 2.22] })], p: [P0(-2, 0), P0(2, 0)] },
    function (PX, PY) { return AR(PX, PY, pol([-8, -4, 2, 1]), -2, 2, K.fRED) + Lb(PX, PY, 2.2, 2.6, 'y = f(x)', BLU, 'e', -8, 0); });
  /* y = x³ − x */
  var D6C7 = G({ x: [-2, 2.4], y: [-.9, .95], uy: 90, xt: tk(1), yt: [], c: [PL([0, -1, 0, 1], { d: [-1.32, 1.32] })], p: [P0(-1, 0), P0(0, 0), P0(1, 0)] },
    function (PX, PY) { var f = pol([0, -1, 0, 1]); return AR(PX, PY, f, -1, 0) + AR(PX, PY, f, 0, 1, K.fRED) + mt(PX(-1) - 8, PY(0) - 6, '−1', { z: 12.5 }) + val(PX(-.55), PY(.17) + 4, '1/4', { z: 12.5, c: BLU, b: 1 }) + val(PX(.55), PY(-.17) + 4, '1/4', { z: 12.5, c: RED, b: 1 }) + Lb(PX, PY, 1.26, .7, 'y = x^3 − x', BLU, 'e', -8, 0); });

  // ───── 3. 두 곡선 사이의 넓이 ─────
  /* y = x + 2 와 y = x². v: x = −1, 0, 1, 2 에서의 세로 길이 */
  var D6D1G = function (v) {
    var x = v - 1, f = pol([2, 1]), h = f(x) - x * x;
    return G({ x: [-2.5, 4.1], y: [-.8, 5.3], uy: 28, xt: tk(-1, 1, 2), yt: tk(2), c: [PL([2, 1], { d: [-2.5, 2.75] }), PL([0, 0, 1], { col: 1, d: [-2.2, 2.26] })], p: [P0(-1, 1), P0(2, 4)] },
      function (PX, PY) { return AR(PX, PY, f, -1, 2, K.fGRY, fSq) + (h ? DV(PX(x), PY(f(x)) + 1, PY(x * x) - 1, GRN) + mt(PX(x) + (x ? -8 : 8), PY(x * x + h / 2) + 5, String(h), { z: 15, a: x ? 'e' : 's', b: 1, c: GRN }) : ci(PX(x), PY(f(x)), 5, GRN)) + Lb(PX, PY, 1.7, 4.55, 'y = x + 2', BLU, 'e', -6, 0) + Lb(PX, PY, -1.95, 4.4, 'y = x^2', RED, 's', 4, 0); });
  };
  var D6D1 = function (v) { return ST(D6D1G(v), ['tbl', { cols: ['−1', '0', '1', '2'], cn: 'x', rows: [{ n: 'x + 2', v: ['1', '2', '3', '4'], hc: v }, { n: 'x^2', v: ['1', '0', '1', '4'], c: RED, hc: v }, { n: '세로 길이', v: ['0', '2', '2', '0'], c: GRN, hc: v }], hc: v, lw: 66 }]); };
  /* v 0: y = x 와 y = x² − 2, 1: 둘 다 위로 2 만큼 */
  var D6D2 = function (v) {
    var k = v ? 2 : 0, f = pol([k, 1]), g = pol([k - 2, 0, 1]);
    return G({ x: [-2.6, 4.4], y: [-2.6, 5.2], uy: 22, xt: tk(-1, 2), yt: [], c: [PL([k, 1], { d: v ? [-2.4, 3] : [-2.4, 2.75] }), PL([k - 2, 0, 1], { col: 1, d: v ? [-2.1, 2.2] : [-2.35, 2.35] })], p: [P0(-1, f(-1)), P0(2, f(2))] },
      function (PX, PY) { return AR(PX, PY, f, -1, 2, K.fBLU, g) + (v ? ar(PX(3.5), PY(0), PX(3.5), PY(2), AMB, 2.4) + mt(PX(3.5) + 8, PY(1) + 5, '2', { z: 14, a: 's', b: 1, c: AMB }) + Lb(PX, PY, 3, 4.75, 'y = x + 2', BLU, 's', -2, 14) + Lb(PX, PY, -1.3, 3, 'y = x^2', RED, 's', 0, 0) : Lb(PX, PY, 2.75, 2.75, 'y = x', BLU, 's', 5, 5) + Lb(PX, PY, 2.35, 3.52, 'y = x^2 − 2', RED, 's', 6, -4)); });
  };
  /* 일반: a ≤ x ≤ b 에서 f(x) ≥ g(x). v 1 이면 세로 막대 하나를 보인다 */
  var D6D3 = (function () {
    var f = function (x) { return 3.1 - .16 * (x - 2.4) * (x - 2.4) + .12 * x; }, g = function (x) { return .9 + .14 * (x - 2.7) * (x - 2.7); };
    return G({ x: [-.8, 5.9], y: [-.6, 4.1], uy: 36, xt: [], yt: [], c: [FN(f, { d: [.35, 4.75] }), FN(g, { col: 1, d: [.35, 4.75] })], p: [] },
      function (PX, PY) { return AR(PX, PY, f, 1, 4, K.fBLU, g) + [1, 4].map(function (x) { return ln(PX(x), PY(0), PX(x), PY(f(x)), GRN, 1.7); }).join('') + Ax(PX, PY, 1, 'a') + Ax(PX, PY, 4, 'b') + DV(PX(3.2), PY(f(3.2)) + 1, PY(g(3.2)) - 1, GRN) + mt(PX(3.2) - 6, PY(2.05) + 5, 'f(x) − g(x)', { z: 13.5, a: 'e', c: GRN, b: 1 }) + Lb(PX, PY, 4.75, f(4.75), 'y = f(x)', BLU, 's', 4, 4) + Lb(PX, PY, 4.75, g(4.75), 'y = g(x)', RED, 's', 4, 4); });
  })();
  /* y = x² 과 y = 2x + 3 */
  var D6D4 = G({ x: [-3, 5.2], y: [-1.1, 10.4], uy: 14.8, xt: tk(-1, 3), yt: tk(3), c: [PL([3, 2], { d: [-1.9, 3.5] }), PL([0, 0, 1], { col: 1, d: [-2.6, 3.18] })], p: [P0(-1, 1), P0(3, 9)] },
    function (PX, PY) { return AR(PX, PY, pol([3, 2]), -1, 3, K.fBLU, fSq) + Lb(PX, PY, 2.55, 8.5, 'y = 2x + 3', BLU, 'e', -8, 0) + Lb(PX, PY, 2.65, 6.1, 'y = x^2', RED, 's', 4, 0); });
  /* y = x² − 4x + 3 과 y = −x² + 2x + 3 */
  var D6D5 = G({ x: [-1.7, 5.5], y: [-2.1, 4.9], uy: 25, xt: tk(3), yt: tk(3), c: [PL([3, 2, -1], { d: [-1.2, 3.25] }), PL([3, -4, 1], { col: 1, d: [-.4, 4.3] })], p: [P0(0, 3), P0(3, 0)] },
    function (PX, PY) { return AR(PX, PY, pol([3, 2, -1]), 0, 3, K.fBLU, pol([3, -4, 1])) + Lb(PX, PY, .3, 4.35, 'y = −x^2 + 2x + 3', BLU, 's', 0, 0) + Lb(PX, PY, 2.4, -1.75, 'y = x^2 − 4x + 3', RED, 's', 0, 0); });
  /* y = 2x² + 1 과 y = −x² − 1, x = 0, x = 2 */
  var D6D6 = G({ x: [-1.9, 4.6], y: [-6, 10.2], uy: 10.7, xt: [], yt: [], c: [PL([1, 0, 2], { d: [-1.7, 2.08] }), PL([-1, 0, -1], { col: 1, d: [-1.7, 2.12] })], p: [] },
    function (PX, PY) { return AR(PX, PY, pol([1, 0, 2]), 0, 2, K.fBLU, pol([-1, 0, -1])) + ln(PX(2), PY(9.7), PX(2), PY(-5.7), GRN, 1.7) + mt(PX(2) + 6, PY(0) - 5, '2', { z: 13, a: 's' }) + mt(PX(0) - 6, PY(1) - 7, '1', { z: 13, a: 'e' }) + mt(PX(0) - 6, PY(-1) + 16, '−1', { z: 13, a: 'e' }) + Lb(PX, PY, 2, 3.2, 'x = 2', GRN, 's', 6, 0) + Lb(PX, PY, 2.1, 8.6, 'y = 2x^2 + 1', BLU, 's', 4, 0) + Lb(PX, PY, 2.1, -4.4, 'y = −x^2 − 1', RED, 's', 4, 0); });
  /* y = x² 과 점 (2, 4) 에서의 접선, y축 */
  var D6D7 = G({ x: [-2, 4.3], y: [-4.9, 7.4], uy: 13.8, xt: tk(1, 2), yt: tk(4, -4), c: [PL([0, 0, 1], { d: [-1.9, 2.7] }), PL([-4, 4], { col: 1, d: [-.2, 2.8] })], d: [[0, 4, 2, 4], [2, 0, 2, 4]], p: [P0(2, 4)] },
    function (PX, PY) { return AR(PX, PY, fSq, 0, 2, K.fBLU, pol([-4, 4])) + Lb(PX, PY, 1.95, 6.2, 'y = x^2', BLU, 'e', 0, 0) + Lb(PX, PY, 2.45, 5, 'y = 4x − 4', RED, 's', 6, 0); });
  /* y = x² 과 y = x */
  var D6D8 = G({ x: [-1.2, 2.3], y: [-.6, 1.95], uy: 66, xt: tk(1), yt: tk(1), c: [PL([0, 1]), PL([0, 0, 1], { col: 1, d: [-1.1, 1.37] })], d: [[0, 1, 1, 1], [1, 0, 1, 1]], p: [P0(0, 0), P0(1, 1)] },
    function (PX, PY) { return AR(PX, PY, pol([0, 1]), 0, 1, K.fBLU, fSq) + Lb(PX, PY, 1.62, 1.6, 'y = x', BLU, 's', 8, 6) + Lb(PX, PY, 1.32, 1.78, 'y = x^2', RED, 'e', -6, 0); });

  // ───── 4. 위아래가 바뀌는 두 곡선 ─────
  /* y = x³ 과 y = x. v 0: −1 ~ 0, 1: 0 ~ 1 */
  var D6E1 = function (v) {
    var f = pol([0, 0, 0, 1]), g = pol([0, 1]);
    return G({ x: [-2, 2.4], y: [-1.6, 1.7], uy: 52, xt: [], yt: [], c: [PL([0, 0, 0, 1], { d: [-1.17, 1.19] }), PL([0, 1], { col: 1, d: [-1.5, 1.6] })], d: [[1, 0, 1, 1], [-1, 0, -1, -1]], p: [P0(-1, -1), P0(0, 0), P0(1, 1)] },
      function (PX, PY) { return AR(PX, PY, f, -1, 0, v === 1 ? K.fGRY : K.fBLU, g) + AR(PX, PY, g, 0, 1, v === 0 ? K.fGRY : K.fRED, f) + mt(PX(-1), PY(0) - 7, '−1', { z: 13 }) + Ax(PX, PY, 1, '1') + Lb(PX, PY, 1.08, 1.45, 'y = x^3', BLU, 'e', -4, 0) + Lb(PX, PY, 1.5, 1.35, 'y = x', RED, 's', 10, 5); });
  };
  /* 일반: a, c, b 에서 만나는 두 곡선. S₁ 과 S₂ */
  var D6E2 = (function () {
    var m = function (x) { return 1.75 + .1 * x; }, w = function (x) { return .2 * (x - .7) * (x - 2.8) * (x - 4.9); }, f = function (x) { return m(x) + w(x) / 2; }, g = function (x) { return m(x) - w(x) / 2; };
    return G({ x: [-.8, 6.5], y: [-.6, 3.7], uy: 39, xt: [], yt: [], c: [FN(f, { d: [.2, 5.45] }), FN(g, { col: 1, d: [.2, 5.45] })], d: [[.7, 0, .7, f(.7)], [2.8, 0, 2.8, f(2.8)], [4.9, 0, 4.9, f(4.9)]], p: [P0(.7, f(.7)), P0(2.8, f(2.8)), P0(4.9, f(4.9))] },
      function (PX, PY) { return AR(PX, PY, f, .7, 2.8, K.fBLU, g) + AR(PX, PY, g, 2.8, 4.9, K.fRED, f) + Ax(PX, PY, .7, 'a') + Ax(PX, PY, 2.8, 'c') + Ax(PX, PY, 4.9, 'b') + Sn(PX, PY, 1.65, m(1.65), 1, BLU) + Sn(PX, PY, 3.95, m(3.95), 2, RED) + Lb(PX, PY, 5.4, f(5.4), 'y = f(x)', BLU, 's', -14, -10) + Lb(PX, PY, 5.4, g(5.4), 'y = g(x)', RED, 's', -4, 20); });
  })();
  /* y = x³ − 3x 와 y = x. d: 1 이면 값까지 */
  var D6E3 = function (d) {
    var f = pol([0, -3, 0, 1]), g = pol([0, 1]);
    return G({ x: [-3.3, 3.9], y: [-3.4, 3.6], uy: 24.5, xt: [], yt: [], c: [PL([0, -3, 0, 1], { d: [-2.22, 2.24] }), PL([0, 1], { col: 1, d: [-2.9, 3] })], d: [[2, 0, 2, 2], [-2, 0, -2, -2]], p: [P0(-2, -2), P0(0, 0), P0(2, 2)] },
      function (PX, PY) { return AR(PX, PY, f, -2, 0, K.fBLU, g) + AR(PX, PY, g, 0, 2, K.fRED, f) + mt(PX(-2), PY(0) - 7, '−2', { z: 13 }) + Ax(PX, PY, 2, '2') + (d ? Nv(PX, PY, -1.12, .55, '4', BLU) + Nv(PX, PY, 1.12, -.55, '4', RED) : '') + Lb(PX, PY, 2.12, 3, 'y = x^3 − 3x', BLU, 'e', -8, 0) + Lb(PX, PY, 2.8, 2.6, 'y = x', RED, 's', 6, 4); });
  };
  var D6E3A = D6E3(0), D6E3B = D6E3(1);
  /* y = x³ − 2x² 과 y = x² − 2x */
  var D6E4 = (function () {
    var f = pol([0, 0, -2, 1]), g = pol([0, -2, 1]);
    return G({ x: [-.9, 3.3], y: [-1.4, .55], uy: 90, xt: [], yt: tk(-1), c: [PL([0, 0, -2, 1], { d: [-.4, 2.11] }), PL([0, -2, 1], { col: 1, d: [-.2, 2.2] })], d: [[1, 0, 1, -1], [0, -1, 1, -1]], p: [P0(0, 0), P0(1, -1), P0(2, 0)] },
      function (PX, PY) { return AR(PX, PY, f, 0, 1, K.fBLU, g) + AR(PX, PY, g, 1, 2, K.fRED, f) + mt(PX(1), PY(0) - 7, '1', { z: 13 }) + mt(PX(2) - 8, PY(0) - 7, '2', { z: 13 }) + ln(PX(1.62), PY(f(1.62)), PX(1.82), PY(-1.12), BLU, 1) + Lb(PX, PY, 1.84, -1.22, 'y = x^3 − 2x^2', BLU, 's', 2, 4) + Lb(PX, PY, 2.18, .4, 'y = x^2 − 2x', RED, 'e', -8, 0); });
  })();
  /* y = x³ 과 점 (1, 1) 에서의 접선 y = 3x − 2 */
  var D6E5 = G({ x: [-3.2, 3], y: [-8.9, 3.4], uy: 13.8, xt: tk(-2, 1), yt: tk(-2, -8), c: [PL([0, 0, 0, 1], { d: [-2.06, 1.45] }), PL([-2, 3], { col: 1, d: [-2.2, 1.6] })], d: [[-2, 0, -2, -8], [0, -8, -2, -8], [1, 0, 1, 1]], p: [P0(-2, -8), P0(1, 1)] },
    function (PX, PY) { return AR(PX, PY, pol([0, 0, 0, 1]), -2, 1, K.fBLU, pol([-2, 3])) + Lb(PX, PY, 1.32, 2.75, 'y = x^3', BLU, 'e', -6, 0) + Lb(PX, PY, -.6, -4.6, 'y = 3x − 2', RED, 's', 34, 0); });
  /* y = 2x³ 과 y = 2x */
  var D6E6 = (function () {
    var f = pol([0, 0, 0, 2]), g = pol([0, 2]);
    return G({ x: [-2, 2.4], y: [-2.7, 2.9], uy: 31, xt: [], yt: tk(2, -2), c: [PL([0, 0, 0, 2], { d: [-1.1, 1.12] }), PL([0, 2], { col: 1, d: [-1.3, 1.36] })], d: [[1, 0, 1, 2], [0, 2, 1, 2], [-1, 0, -1, -2], [-1, -2, 0, -2]], p: [P0(-1, -2), P0(0, 0), P0(1, 2)] },
      function (PX, PY) { return AR(PX, PY, f, -1, 0, K.fBLU, g) + AR(PX, PY, g, 0, 1, K.fRED, f) + mt(PX(-1), PY(0) - 7, '−1', { z: 13 }) + Ax(PX, PY, 1, '1') + val(PX(1.6), PY(.75) + 4, '1/2', { z: 13.5, c: RED, b: 1 }) + ln(PX(1.48), PY(.75), PX(.66), PY(.9), RED, 1) + val(PX(-1.6), PY(-.75) + 4, '1/2', { z: 13.5, c: BLU, b: 1 }) + ln(PX(-1.48), PY(-.75), PX(-.66), PY(-.9), BLU, 1) + Lb(PX, PY, 1.05, 2.6, 'y = 2x^3', BLU, 'e', -6, 0) + Lb(PX, PY, 1.32, 2.5, 'y = 2x', RED, 's', 8, 4); });
  })();

  // ───── 5. 두 넓이가 같을 조건 ─────
  /* y = 3x² − 6x. v: k = 2, 2.5, 3 */
  var D6F1 = function (v) {
    var f = pol([0, -6, 3]), k = 2 + v / 2;
    return G({ x: [-1.2, 4.9], y: [-3.7, 9.7], uy: 12.6, xt: tk(2), yt: [], c: [PL([0, -6, 3], { d: [-.9, 3.06] })], p: [P0(0, 0), P0(2, 0)] },
      function (PX, PY) { return AR(PX, PY, f, 0, 2, K.fRED) + Nv(PX, PY, 1, -1.4, '4', RED) + (v ? AR(PX, PY, f, 2, k) + ED(PX, PY, f, [k], GRN) + mt(PX(k) + 3, PY(0) + 15, v === 1 ? '2.5' : '3', { z: 13, a: 's' }) + (v === 1 ? mt(PX(2.95), PY(1.6), '0.875', { z: 13.5, a: 's', c: BLU, b: 1 }) + ln(PX(2.93), PY(1.4) - 3, PX(2.36), PY(.9), BLU, 1) : Nv(PX, PY, 2.72, 2, '4', BLU)) : '') + Lb(PX, PY, 2.86, 6.9, 'y = 3x^2 − 6x', BLU, 'e', -8, 0); });
  };
  /* 일반: x축 위쪽의 S₁ 과 아래쪽의 S₂ 가 같다 */
  var D6F2 = (function () {
    var f = function (x) { return .36 * (x - .8) * (x - 2.8) * (x - 4.8); };
    return G({ x: [-.8, 6], y: [-1.9, 2.1], uy: 40, xt: [], yt: [], c: [FN(f, { d: [.45, 5.15] })], p: [] },
      function (PX, PY) { return AR(PX, PY, f, .8, 2.8) + AR(PX, PY, f, 2.8, 4.8, K.fRED) + mt(PX(.8) + 8, PY(0) + 16, 'a', { z: 14 }) + mt(PX(4.8) - 8, PY(0) - 7, 'b', { z: 14 }) + Sn(PX, PY, 1.75, .5, 1, BLU) + Sn(PX, PY, 3.9, -.5, 2, RED) + Lb(PX, PY, 2.35, 1.35, 'y = f(x)', BLU, 's', 2, 0); });
  })();
  /* y = x² − 4x, x = k */
  var D6F3 = G({ x: [-1.6, 9.2], y: [-4.8, 13], uy: 9.6, xt: tk(4), yt: [], c: [PL([0, -4, 1], { d: [-1.2, 6.08] })], p: [P0(0, 0), P0(4, 0)] },
    function (PX, PY) { var f = pol([0, -4, 1]); return AR(PX, PY, f, 0, 4, K.fRED) + AR(PX, PY, f, 4, 6) + ln(PX(6), PY(-1.6), PX(6), PY(12.7), GRN, 1.7) + Lb(PX, PY, 6, 9.4, 'x = k', GRN, 's', 6, 0) + mt(PX(6) + 5, PY(0) + 15, 'k', { z: 14, a: 's' }) + Sn(PX, PY, 2, -1.9, 1, RED) + Sn(PX, PY, 5.45, 2.2, 2, BLU) + Lb(PX, PY, 5.35, 8, 'y = x^2 − 4x', BLU, 'e', -8, 0); });
  /* y = x(x − a)(x − 4) */
  var D6F4 = (function () {
    var f = pol([0, 8, -6, 1]);
    return G({ x: [-1.3, 5.6], y: [-4.1, 4.3], uy: 20.5, xt: tk(4), yt: [], c: [PL([0, 8, -6, 1], { d: [-.36, 4.38] })], p: [P0(0, 0), P0(2, 0), P0(4, 0)] },
      function (PX, PY) { return AR(PX, PY, f, 0, 2) + AR(PX, PY, f, 2, 4, K.fRED) + mt(PX(2) + 8, PY(0) - 7, 'a', { z: 14 }) + Sn(PX, PY, .9, 1.1, 1, BLU) + Sn(PX, PY, 3.1, -1.1, 2, RED) + Lb(PX, PY, 1.55, 2.9, 'y = f(x)', BLU, 's', 4, 0); });
  })();
  /* y = x² (x ≥ 0), y = k, x = 3 */
  var D6F5 = (function () {
    var r = Math.sqrt(3), h = pol([3]);
    return G({ x: [-1.1, 4.8], y: [-1.3, 9.8], uy: 15.3, xt: [], yt: [], c: [PL([0, 0, 1], { d: [0, 3.08] })], p: [] },
      function (PX, PY) { return AR(PX, PY, h, 0, r, K.fRED, fSq) + AR(PX, PY, fSq, r, 3, K.fBLU, h) + ln(PX(-.45), PY(3), PX(3.6), PY(3), AMB, 1.9) + ln(PX(3), PY(-.7), PX(3), PY(9.6), GRN, 1.7) + mt(PX(3) + 5, PY(0) + 15, '3', { z: 13, a: 's' }) + mt(PX(.62), PY(2) + 4, 'A', { z: 15, c: RED, b: 1, it: 1 }) + mt(PX(2.66), PY(4.4) + 5, 'B', { z: 15, c: BLU, b: 1, it: 1 }) + Lb(PX, PY, 3.6, 3, 'y = k', AMB, 's', 4, 4) + Lb(PX, PY, 3, 8.2, 'x = 3', GRN, 's', 6, 0) + Lb(PX, PY, 2.5, 6.9, 'y = x^2 (x ≥ 0)', BLU, 'e', -8, 0); });
  })();

  // ───── 6. 역함수의 그래프와 넓이 ─────
  /* y = x² (x ≥ 0) 과 역함수. v 0: 아래쪽 반, 1: 위쪽 반, 2: 전체 */
  var D6G1 = function (v) {
    var g = function (x) { return Math.sqrt(Math.max(x, 0)); }, h = pol([0, 1]);
    return G({ x: [-.8, 2.5], y: [-.45, 1.95], uy: 72.7, xt: tk(1), yt: tk(1), c: [FN(fSq, { d: [0, 1.37] }), FN(g, { col: 1, d: [0, 1.85] })], d: [[1, 0, 1, 1], [0, 1, 1, 1]], p: [P0(0, 0), P0(1, 1)] },
      function (PX, PY) { return (v !== 1 ? AR(PX, PY, h, 0, 1, K.fBLU, fSq) : '') + (v !== 0 ? AR(PX, PY, g, 0, 1, K.fRED, h) : '') + ln(PX(0), PY(0), PX(1.75), PY(1.75), AMB, 1.6, '6 4') + Lb(PX, PY, 1.72, 1.72, 'y = x', AMB, 's', 6, -2) + Lb(PX, PY, 1.27, 1.6, 'y = f(x)', BLU, 'e', -6, 0) + Lb(PX, PY, 1.62, 1.17, 'y = g(x)', RED, 's', 0, 6); });
  };
  /* f(x) = x³ (x ≥ 0) 과 역함수 */
  var D6G6 = (function () {
    var f = pol([0, 0, 0, 1]), g = function (x) { return Math.cbrt(Math.max(x, 0)); }, h = pol([0, 1]);
    return G({ x: [-.55, 2.117], y: [-.35, 1.55], uy: 90, xt: tk(1), yt: tk(1), c: [FN(f, { d: [0, 1.13] }), FN(g, { col: 1, d: [0, 1.5] })], d: [[1, 0, 1, 1], [0, 1, 1, 1]], p: [P0(0, 0), P0(1, 1)] },
      function (PX, PY) { return AR(PX, PY, h, 0, 1, K.fBLU, f) + AR(PX, PY, g, 0, 1, K.fRED, h) + ln(PX(0), PY(0), PX(1.42), PY(1.42), AMB, 1.6, '6 4') + Lb(PX, PY, 1.42, 1.42, 'y = x', AMB, 's', 5, -1) + Lb(PX, PY, 1.1, 1.36, 'y = f(x)', BLU, 'e', -5, 0) + Lb(PX, PY, 1.24, .92, 'y = g(x)', RED, 's', 0, 6) + val(PX(.61), PY(.42) + 4, '1/4', { z: 12, c: BLU, b: 1 }) + val(PX(.28), PY(.5) + 5, '1/4', { z: 12, c: RED, b: 1 }); });
  })();
  /* 일반: α, β 에서 만나는 y = f(x) 와 역함수 */
  var D6G2 = (function () {
    var A = .7, B = 2.9, f = function (x) { return x + .3 * (x - A) * (x - B); }, g = function (y) { var lo = .1334, hi = 6, i, m; for (i = 0; i < 40; i++) { m = (lo + hi) / 2; if (f(m) < y) lo = m; else hi = m; } return lo; }, h = pol([0, 1]);
    return G({ x: [-.9, 5.2], y: [-.6, 3.8], uy: 39.3, xt: [], yt: [], c: [FN(f, { d: [.35, 3.4] }), FN(function (x) { return g(x); }, { col: 1, d: [.62, 3.8] })], d: [[A, 0, A, A], [B, 0, B, B]], p: [P0(A, A), P0(B, B)] },
      function (PX, PY) { return AR(PX, PY, h, A, B, K.fBLU, f) + AR(PX, PY, g, A, B, K.fRED, h) + ln(PX(0), PY(0), PX(3.7), PY(3.7), AMB, 1.6, '6 4') + Ax(PX, PY, A, 'α') + Ax(PX, PY, B, 'β') + Lb(PX, PY, 3.68, 3.7, 'y = x', AMB, 's', 6, 2) + Lb(PX, PY, 3.1, 3.55, 'y = f(x)', BLU, 'e', -8, 0) + Lb(PX, PY, 3.95, 3.1, 'y = g(x)', RED, 's', -2, 14); });
  })();
  /* f(x) = x²/2 (x ≥ 0) */
  var D6G3 = (function () {
    var f = pol([0, 0, .5]), g = function (x) { return Math.sqrt(Math.max(2 * x, 0)); }, h = pol([0, 1]);
    return G({ x: [-.9, 4], y: [-.45, 3], uy: 49, xt: tk(2), yt: tk(2), c: [FN(f, { d: [0, 2.4] }), FN(g, { col: 1, d: [0, 3.3] })], d: [[2, 0, 2, 2], [0, 2, 2, 2]], p: [P0(0, 0), P0(2, 2)] },
      function (PX, PY) { return AR(PX, PY, h, 0, 2, K.fBLU, f) + AR(PX, PY, g, 0, 2, K.fRED, h) + ln(PX(0), PY(0), PX(2.85), PY(2.85), AMB, 1.6, '6 4') + Lb(PX, PY, 2.82, 2.85, 'y = x', AMB, 's', 6, 4) + Lb(PX, PY, 2.28, 2.7, 'y = f(x)', BLU, 'e', -8, 0) + Lb(PX, PY, 2.85, 2.05, 'y = g(x)', RED, 's', 2, 6); });
  })();
  /* f(x) = x² + 1 (x ≥ 0) 과 역함수 g(x): 0 ~ 2 와 1 ~ 5 의 정적분 */
  var D6G4A = (function () {
    var f = pol([1, 0, 1]), g = function (x) { return Math.sqrt(Math.max(x - 1, 0)); };
    return G({ x: [-1.6, 7.4], y: [-.8, 5.6], uy: 26.7, xt: tk(1, 2, 5), yt: tk(1, 2, 5), c: [FN(f, { d: [0, 2.1] }), FN(g, { col: 1, d: [1, 5.6] })], d: [[0, 5, 2, 5], [0, 2, 5, 2]], p: [P0(0, 1), P0(1, 0)] },
      function (PX, PY) { return AR(PX, PY, f, 0, 1) + AR(PX, PY, f, 1, 2) + AR(PX, PY, g, 1, 5, K.fRED) + ED(PX, PY, f, [2]) + ED(PX, PY, g, [5], RED) + ln(PX(0), PY(0), PX(5.3), PY(5.3), AMB, 1.5, '6 4') + Lb(PX, PY, 2.1, 4.3, 'y = f(x)', BLU, 's', 7, 0) + Lb(PX, PY, 5.6, 2.15, 'y = g(x)', RED, 's', 6, 4); });
  })();
  /* 넓이를 옮겨 직사각형 2 × 5 로 */
  var D6G4B = (function () {
    var f = pol([1, 0, 1]), five = pol([5]);
    return G({ x: [-1.4, 4.2], y: [-.8, 5.8], uy: 26.5, xt: tk(2), yt: tk(1, 5), c: [FN(f, { d: [0, 2.12] })], p: [P0(0, 1), P0(2, 5)] },
      function (PX, PY) { return AR(PX, PY, f, 0, 2) + AR(PX, PY, five, 0, 2, K.fRED, f) + ln(PX(0), PY(5), PX(2), PY(5), RED, 1.7) + ED(PX, PY, f, [2]) + Lb(PX, PY, 2.1, 4.4, 'y = f(x)', BLU, 's', 6, 0) + Sn(PX, PY, 1.3, .9, 1, BLU) + Sn(PX, PY, .6, 3.4, 2, RED); });
  })();
  /* (1, 1), (5, 5) 에서 만나는 y = f(x) 와 역함수. d: 1 이면 직선 y = x 아래의 사다리꼴까지 */
  var D6G5 = (function () {
    var f = function (x) { return x + .1875 * (x - 1) * (x - 5); }, g = function (y) { var lo = .3334, hi = 9, i, m; for (i = 0; i < 40; i++) { m = (lo + hi) / 2; if (f(m) < y) lo = m; else hi = m; } return lo; }, h = pol([0, 1]);
    return G({ x: [-1.6, 8], y: [-.9, 6.1], uy: 25, xt: tk(1, 5), yt: tk(1, 5), c: [FN(f, { d: [.5, 5.4] }), FN(function (x) { return g(x); }, { col: 1, d: [.925, 5.72] })], d: [[1, 0, 1, 1], [5, 0, 5, 5], [0, 1, 1, 1], [0, 5, 5, 5]], p: [P0(1, 1), P0(5, 5)] },
      function (PX, PY) { return AR(PX, PY, h, 1, 5, K.fBLU, f) + AR(PX, PY, g, 1, 5, K.fRED, h) + ln(PX(0), PY(0), PX(5.9), PY(5.9), AMB, 1.5, '6 4') + Lb(PX, PY, 3.2, 1.9, 'y = f(x)', BLU, 's', 0, 0) + Lb(PX, PY, 6.05, 5.2, 'y = g(x)', RED, 's', 0, 8); });
  })();
  var D6G5B = (function () {
    var f = function (x) { return x + .1875 * (x - 1) * (x - 5); }, h = pol([0, 1]);
    return G({ x: [-1.6, 8], y: [-.9, 6.1], uy: 25, xt: tk(1, 5), yt: tk(1, 5), c: [FN(f, { d: [.5, 5.4] })], d: [[0, 1, 1, 1], [0, 5, 5, 5]], p: [P0(1, 1), P0(5, 5)] },
      function (PX, PY) { return AR(PX, PY, f, 1, 5, K.fGRY) + AR(PX, PY, h, 1, 5, K.fBLU, f) + ED(PX, PY, f, [1, 5], GRY) + ln(PX(0), PY(0), PX(5.6), PY(5.6), AMB, 1.5, '6 4') + Nv(PX, PY, 3.6, 1.1, '10', INK) + Lb(PX, PY, 3.5, 3.9, 'y = x', AMB, 'e', -6, 0) + Lb(PX, PY, 5.55, 4.95, 'y = f(x)', BLU, 's', 4, 0); });
  })();

  // ───── 7. 속도와 위치 ─────
  /* 곧은 길을 3분 앞으로, 2분 뒤로 걷는다(1분에 60 m). v: 지난 시간 0~5분 */
  F.c6map = function (o) {
    var v = o.v || 0, X = function (m) { return 34 + m * 1.3; }, Y = 74, p = v <= 3 ? 60 * v : 360 - 60 * v, s = '', i, x = X(p);
    s += rc(10, Y - 5, 280, 12, '#cfc7b4', 'none', 0, 6) + ln(16, Y + 1, 284, Y + 1, '#fff', 1.6, '9 7');
    for (i = 0; i < 4; i++) s += ln(X(60 * i), Y + 8, X(60 * i), Y + 14, INK, 1.2) + mt(X(60 * i), Y + 29, String(60 * i), { z: 13 });
    s += mt(X(180) + 14, Y + 29, 'm', { z: 13, up: 1, a: 's' });
    if (v) s += ar(X(0), 26, X(Math.min(v, 3) * 60), 26, BLU, 2.6) + mt(X(Math.min(v, 3) * 30), 19, (Math.min(v, 3) * 60) + ' m', { z: 13, up: 1, c: BLU, b: 1 });
    if (v > 3) s += ar(X(180), 46, X(p), 46, RED, 2.6) + mt((X(180) + X(p)) / 2 + (v === 4 ? -10 : 0), 41, ((v - 3) * 60) + ' m', { z: 13, up: 1, c: RED, b: 1 });
    s += ci(x, Y - 19, 5, INK) + pa('M' + (x - 5) + ' ' + (Y - 3) + 'q0 -11 5 -11q5 0 5 11z', INK);
    s += rc(10, 116, 134, 52, '#fff', INK, 1.3, 8) + rc(156, 116, 134, 52, '#fff', INK, 1.3, 8) + tx(77, 134, '출발점에서', { z: 12.5 }) + tx(223, 134, '걸은 거리', { z: 12.5 });
    s += mt(77, 157, p + ' m', { z: 17, up: 1, b: 1, c: GRN }) + mt(223, 157, (60 * v) + ' m', { z: 17, up: 1, b: 1, c: AMB });
    return svg(174, s);
  };
  var D6MAP = function (v) { return ['c6map', { v: v }]; };
  /* 수직선 위의 점 P. o = { lo, hi, x, w(속도), tr: [[어디서, 어디로, 색, 높이], …], u(눈금 간격), nm } */
  F.c6pt = function (o) {
    var n = o.hi - o.lo, k = 250 / n, X = function (x) { return 20 + (x - o.lo) * k; }, tr = o.tr || [], Y = 34 + 17 * tr.length, s = ln(10, Y, 284, Y, INK, 1.4) + K.head(290, Y, 0, INK, 7), i;
    for (i = Math.ceil(o.lo); i <= o.hi; i += (o.u || 1)) s += ln(X(i), Y - 4, X(i), Y + 4, INK, 1.1) + mt(X(i), Y + 20, i === 0 ? 'O' : sgn(i), { z: 13.5, up: 1 });
    tr.forEach(function (t, j) { var y = Y - 26 - 17 * (t[3] === undefined ? j : t[3]); s += ci(X(t[0]), y, 2.6, t[2]) + (Math.abs(t[1] - t[0]) * k > 8 ? ar(X(t[0]), y, X(t[1]), y, t[2], 2.4) : ''); });
    s += ci(X(o.x), Y, 6, BLU) + (o.w ? ar(X(o.x) + (o.w > 0 ? 9 : -9), Y, X(o.x) + (o.w > 0 ? 1 : -1) * (15 + 7 * Math.abs(o.w)), Y, o.w > 0 ? RED : GRN, 3.4) : '') + mt(X(o.x), Y - (tr.length ? 9 : 12), 'P', { z: 13.5, up: 1, b: 1, c: BLU });
    return svg(Y + 26, s);
  };
  /* x₀ 에서 x 로 옮겨 가는 수직선 */
  F.c6nl = function (o) {
    var Y = 42, s = ln(10, Y, 284, Y, INK, 1.4) + K.head(290, Y, 0, INK, 7);
    s += ln(40, Y - 4, 40, Y + 4, INK, 1.1) + mt(40, Y + 21, 'O', { z: 13.5, up: 1 }) + ci(98, Y, 5, PAPER, BLU, 2) + ci(222, Y, 6, BLU) + mt(98, Y + 22, o.p || 'x_0', { z: 15 }) + mt(222, Y + 22, o.q || 'x', { z: 15 });
    s += ar(98, Y - 14, 222, Y - 14, RED, 2.4) + tx(160, Y - 22, '위치의 변화량', { z: 12.5, c: RED });
    return svg(74, s);
  };
  /* v = 2t (위) 와 x = 1 + t² (아래). v: 시각 0~3 */
  var D6H1 = function (v) {
    var f = f2t, q = 1 + v * v;
    return ST(G({ x: [-.7, 4.2], y: [-1, 7.2], uy: 10.5, xn: 't', yn: 'v', xt: tk(1, 2, 3), yt: [], c: [PL([0, 2], { d: [0, 3.4] })], p: [] },
      function (PX, PY) { return (v ? AR(PX, PY, f, 0, v) + ED(PX, PY, f, [v]) + (v > 1 ? Nv(PX, PY, v * .7, v * .5 - .25, String(v * v), BLU) : mt(PX(1) + 9, PY(.5), '1', { z: 14, a: 's', b: 1, c: BLU })) : '') + Lb(PX, PY, 3.1, 5.2, 'v = 2t', BLU, 's', 14, 0); }),
      G({ x: [-.7, 4.2], y: [-1.6, 11], uy: 8, xn: 't', yn: 'x', xt: tk(1, 2, 3), yt: v ? [[1, '1'], [q, String(q)]] : tk(1), c: [PL([1, 0, 1], { col: 1, d: [0, 3.1] })], d: v ? [[v, 0, v, q], [0, q, v, q]] : [], p: [P0(0, 1)] },
        function (PX, PY) { return ci(PX(v), PY(q), 4.4, RED) + Lb(PX, PY, 3.05, 8.2, 'x = 1 + t^2', RED, 's', 4, 0); }));
  };
  var f2t = function (t) { return 2 * t; };
  /* 일반: 시각 a 에서 t 까지의 넓이와 위치의 변화량 */
  var D6H2_ = function (e, o) {
    var f = function (x) { return 1.25 + .5 * Math.sin(.95 * x - .4); };
    return ST(G({ x: [-.7, 5.8], y: [-.6, 2.4], uy: 34, xn: ' ', yn: 'v', xt: [], yt: [], c: [FN(f, { d: [.35, 5.1] })], p: [] },
      function (PX, PY) { return AR(PX, PY, f, 1, 4) + ED(PX, PY, f, [1, 4]) + Ax(PX, PY, 1, 'a') + Ax(PX, PY, 4, e) + tx(PX(2.5), PY(.72) + 5, '위치의 변화량', { z: 12.5, c: BLU }) + Lb(PX, PY, 4.35, 1.75, 'v = v(t)', BLU, 's', 0, 0); }), ['c6nl', o]);
  };
  var D6H2 = D6H2_('t', {}), D6H2B = D6H2_('b', { p: 't = a', q: 't = b' });
  /* v = 2t − 4, 0 ≤ t ≤ 3. d: 1 이면 넓이의 값까지 */
  var D6H3 = function (d) {
    var f = pol([-4, 2]);
    return G({ x: [-.9, 4.7], y: [-4.9, 4], uy: 19, xn: 't', yn: 'v', xt: tk(3), yt: tk(-4), c: [PL([-4, 2], { d: [0, 3.8] })], p: [P0(0, -4)] },
      function (PX, PY) { return AR(PX, PY, f, 0, 2, K.fRED) + AR(PX, PY, f, 2, 3) + ED(PX, PY, f, [0], RED) + ED(PX, PY, f, [3]) + mt(PX(2) - 7, PY(0) - 6, '2', { z: 13 }) + (d ? Nv(PX, PY, .62, -1.35, '4', RED) + mt(PX(3) + 7, PY(.75) + 4, '1', { z: 14, a: 's', b: 1, c: BLU }) : '') + Lb(PX, PY, 3.4, 3.1, 'v = 2t − 4', BLU, 'e', -8, 0); });
  };
  var D6H3A = D6H3(0), D6H3B = D6H3(1);
  /* v = 3t² − 4t + 1, 0 ≤ t ≤ 2 */
  var D6H4 = G({ x: [-.7, 3.5], y: [-1.2, 6.5], uy: 22, xn: 't', yn: 'v', xt: tk(1, 2), yt: tk(1), c: [PL([1, -4, 3], { d: [0, 2.12] })], p: [P0(0, 1)] },
    function (PX, PY) { var f = pol([1, -4, 3]); return AR(PX, PY, f, 0, 1 / 3) + AR(PX, PY, f, 1 / 3, 1, K.fRED) + AR(PX, PY, f, 1, 2) + ED(PX, PY, f, [2]) + Lb(PX, PY, 1.72, 4.2, 'v = 3t^2 − 4t + 1', BLU, 'e', 0, 0); });
  /* 가속도, 속도, 위치의 작은 그래프 셋 */
  F.c6three = function (o) {
    var n = o.n === undefined ? 2 : o.n, w = 76, h = 88, Y = 8, X = [4, 112, 220], s = '',
      T = [[function (t) { return t < 0 ? NaN : 6 * t - 2; }, 'a = 6t − 2', [-4, 14]], [function (t) { return t < 0 ? NaN : 3 * t * t - 2 * t + 3; }, 'v = 3t^2 − 2t + 3', [-3, 14]], [function (t) { return t < 0 ? NaN : t * t * t - t * t + 3 * t; }, 'x = t^3 − t^2 + 3t', [-3, 14]]], i, m;
    for (i = 0; i <= n; i++) { m = MN(X[i], Y, w, h, [-.5, 2.6], T[i][2], [[T[i][0], [GRN, RED, BLU][i], 2.4]]); s += rc(X[i] - 2, Y - 3, w + 4, h + 6, 'none', '#cdbfa3', 1, 5) + m.s + EX(X[i] + w / 2, Y + h + 22, T[i][1], { z: 12, c: [GRN, RED, BLU][i], a: 'm' }); }
    for (i = 0; i < n; i++) s += ar(X[i] + w + 6, Y + h / 2 + 6, X[i + 1] - 5, Y + h / 2 + 6, INK, 2) + tx((X[i] + w + X[i + 1]) / 2, Y + h / 2 - 5, '적분', { z: 11.5 });
    return svg(126, s);
  };
  /* 쏘아 올린 공: v = 20 − 10t (위), 높이 20t − 5t² (아래). 세로 눈금은 5 를 한 칸으로 */
  var D6H6 = ST(G({ x: [-.8, 4.9], y: [-1.5, 5], uy: 13, xn: 't', yn: 'v', xt: tk(2), yt: [[4, '20']], c: [PL([4, -2], { d: [0, 2.7] })], p: [P0(0, 4), P0(2, 0)] },
    function (PX, PY) { var f = pol([4, -2]); return AR(PX, PY, f, 0, 2) + Nv(PX, PY, .62, 1.05, '20', BLU) + Lb(PX, PY, 1.05, 3, 'v = 20 − 10t', BLU, 's', 6, 0); }),
    G({ x: [-.8, 4.9], y: [-1.2, 5.2], uy: 14, xn: 't', yn: 'h', xt: tk(2, 4), yt: [[4, '20']], c: [PL([0, 4, -1], { col: 1, d: [0, 4] })], d: [[2, 0, 2, 4], [0, 4, 2, 4]], p: [P0(2, 4)] },
      function (PX, PY) { return Lb(PX, PY, 3.15, 3.2, 'h = 20t − 5t^2', RED, 's', 0, 0); }));
  var D6H6Q = G({ x: [-.8, 4.9], y: [-2.6, 5], uy: 22, xn: 't', yn: 'v', xt: tk(2), yt: [[4, '20']], c: [PL([4, -2], { d: [0, 3.1] })], p: [P0(0, 4), P0(2, 0)] },
    function (PX, PY) { return AR(PX, PY, pol([4, -2]), 0, 2) + Lb(PX, PY, 1.05, 2.7, 'v = 20 − 10t', BLU, 's', 6, 0); });
  /* 처음 위치가 4 인 점과 0 인 점: x = t² − 2t + 4, x = t² − 2t */
  var D6H7 = G({ x: [-.8, 5], y: [-1.7, 8.4], uy: 17, xn: 't', yn: 'x', xt: tk(3), yt: tk(3, 4, 7), c: [PL([4, -2, 1], { d: [0, 3.15] }), PL([0, -2, 1], { col: 1, dash: 1, d: [0, 3.15] })], d: [[3, 0, 3, 7], [0, 7, 3, 7], [0, 3, 3, 3]], p: [P0(0, 4), P0(3, 7), P0(3, 3)] },
    function (PX, PY) { return Lb(PX, PY, 2.95, 5.2, 'x = t^2 − 2t + 4', BLU, 's', 8, 0) + Lb(PX, PY, 2.95, 1.6, 'x = t^2 − 2t', RED, 's', 8, 0); });

  // ───── 8. 운동 방향 ─────
  /* v = 4 − 2t 와 점 P 의 위치 x = 4t − t². v: 시각 0~4 */
  var D6I1 = function (v) {
    var f = pol([4, -2]), x = 4 * v - v * v;
    return ST(G({ x: [-.8, 5.2], y: [-4.8, 5], uy: 11.5, xn: 't', yn: 'v', xt: v === 3 ? tk(1, 2) : tk(1, 2, 3), yt: tk(4, -4), c: [PL([4, -2], { d: [0, 4.2] })], d: v === 4 ? [[4, 0, 4, -4], [0, -4, 4, -4]] : [], p: [] },
      function (PX, PY) { return (v && v < 4 && v !== 2 ? ln(PX(v), PY(0), PX(v), PY(f(v)), f(v) > 0 ? RED : GRN, 3) : '') + (v === 3 ? mt(PX(3), PY(0) - 6, '3', { z: 11.5 }) : '') + mt(PX(4) + 3, PY(0) - 6, '4', { z: 11.5 }) + ci(PX(v), PY(f(v)), 4.6, f(v) > 0 ? RED : f(v) < 0 ? GRN : AMB) + Lb(PX, PY, .75, 3.1, 'v = 4 − 2t', BLU, 's', 6, 0); }),
      ['c6pt', { lo: -1, hi: 5, x: x, w: f(v), tr: v ? [[0, v > 2 ? 4 : x, RED, v > 2 ? 1 : 0]].concat(v > 2 ? [[4, x, GRN, 0]] : [[0, 0, 'none', 1]]) : [[0, 0, 'none'], [0, 0, 'none']] }]);
  };
  /* 일반: 속도의 부호와 운동 방향 */
  var D6I2 = (function () {
    var f = function (x) { return .34 * (x - 1.6) * (x - 4.2) * (1 + .02 * x); };
    return G({ x: [-.7, 6.2], y: [-1.6, 3], uy: 36, xn: 't', yn: 'v', xt: [], yt: [], c: [FN(f, { d: [0, 5.75] })], p: [P0(1.6, 0), P0(4.2, 0)] },
      function (PX, PY) { return tx(PX(1.05), PY(1.35), '양의 방향', { z: 12.5, c: RED, a: 's' }) + ar(PX(1.1), PY(1.02), PX(1.95), PY(1.02), RED, 2.2) + tx(PX(2.9), PY(-1.2), '음의 방향', { z: 12.5, c: GRN }) + ar(PX(3.3), PY(-.32), PX(2.5), PY(-.32), GRN, 2.2) + tx(PX(5.3), PY(.72), '양의 방향', { z: 12.5, c: RED, a: 's' }) + ar(PX(5.4), PY(.38), PX(6.2), PY(.38), RED, 2.2) + mt(PX(1.6) - 9, PY(0) + 16, 'a', { z: 14 }) + mt(PX(4.2) + 9, PY(0) + 16, 'b', { z: 14 }) + Lb(PX, PY, 4.95, 2.25, 'v = v(t)', BLU, 'e', 0, 0); });
  })();
  /* v = t² − 5t + 4 */
  var D6I3 = G({ x: [-.9, 6.2], y: [-3, 5], uy: 21, xn: 't', yn: 'v', xt: tk(1, 4), yt: tk(4), c: [PL([4, -5, 1], { d: [0, 5.1] })], p: [P0(0, 4), P0(1, 0), P0(4, 0)] },
    function (PX, PY) { return mt(PX(.36), PY(.75), '+', { z: 18, b: 1, c: RED }) + mt(PX(2.5), PY(-1.35), '−', { z: 19, b: 1, c: GRN }) + mt(PX(4.95), PY(.8), '+', { z: 18, b: 1, c: RED }) + Lb(PX, PY, 4.85, 3.4, 'v = t^2 − 5t + 4', BLU, 'e', -6, 0); });
  /* 일반: 출발한 뒤 t = c 에서 처음으로 방향이 바뀐다 */
  var D6I4 = (function () {
    var f = function (x) { return .21 * (3.3 - x) * (x + 2.4); };
    return G({ x: [-.9, 5.6], y: [-1.7, 2.4], uy: 40, xn: 't', yn: 'v', xt: [], yt: [], c: [FN(f, { d: [0, 4.35] })], p: [P0(3.3, 0)] },
      function (PX, PY) { return AR(PX, PY, f, 0, 3.3) + ED(PX, PY, f, [0]) + tx(PX(1.35), PY(.72) + 4, '움직인 거리', { z: 12.5, c: BLU }) + mt(PX(3.3) + 9, PY(0) - 7, 'c', { z: 14 }) + Lb(PX, PY, 2.1, 1.6, 'v = v(t)', BLU, 's', 6, 0); });
  })();
  /* v = −4t + 12 */
  var D6I5 = G({ x: [-.9, 5.4], y: [-5.4, 13.4], uy: 9.2, xn: 't', yn: 'v', xt: tk(3), yt: tk(12), c: [PL([12, -4], { d: [0, 4.2] })], p: [P0(0, 12), P0(3, 0)] },
    function (PX, PY) { return AR(PX, PY, pol([12, -4]), 0, 3) + Lb(PX, PY, 1.35, 7.8, 'v = −4t + 12', BLU, 's', 6, 0); });
  /* 제동 거리: v = 20 − 4t */
  var D6I6 = G({ x: [-1.1, 7.3], y: [-4.6, 22.8], uy: 6.3, xn: 't', yn: 'v', xt: tk(5), yt: tk(20), c: [PL([20, -4], { d: [0, 5] })], p: [P0(0, 20), P0(5, 0)] },
    function (PX, PY) { return AR(PX, PY, pol([20, -4]), 0, 5) + Lb(PX, PY, 2.2, 13, 'v = 20 − 4t', BLU, 's', 6, 0); });
  /* v = (t − 2)² (위) 과 x (아래) */
  var D6I7 = ST(G({ x: [-.8, 5], y: [-.9, 4.8], uy: 14, xn: 't', yn: 'v', xt: tk(2), yt: tk(4), c: [PL([4, -4, 1], { d: [0, 4.12] })], p: [P0(0, 4), P0(2, 0)] },
    function (PX, PY) { return mt(PX(.66), PY(.35), '+', { z: 18, b: 1, c: RED }) + mt(PX(3.36), PY(.35), '+', { z: 18, b: 1, c: RED }) + Lb(PX, PY, 1.2, 2.9, 'v = (t − 2)^2', BLU, 's', 0, 0); }),
    G({ x: [-.8, 5], y: [-1.1, 6.4], uy: 12, xn: 't', yn: 'x', xt: tk(2), yt: [], c: [PL([0, 4, -2, 1 / 3], { col: 1, d: [0, 4.15] })], p: [P0(0, 0)] },
      function (PX, PY) { return ci(PX(2), PY(8 / 3), 4.2, RED) + tx(PX(2.05), PY(1.15), '계속 앞으로 간다', { z: 12.5, c: RED, a: 's' }); }));

  // ───── 9. 움직인 거리 ─────
  /* v = 2t − 2, 0 ≤ t ≤ 3 과 수직선 위의 움직임 */
  var D6J1 = ST(G({ x: [-.8, 4.6], y: [-2.8, 5.2], uy: 14, xn: 't', yn: 'v', xt: tk(1, 3), yt: tk(-2, 4), c: [PL([-2, 2], { d: [0, 3.4] })], d: [[0, 4, 3, 4]], p: [] },
    function (PX, PY) { var f = pol([-2, 2]); return AR(PX, PY, f, 0, 1, K.fRED) + AR(PX, PY, f, 1, 3) + ED(PX, PY, f, [0], RED) + ED(PX, PY, f, [3]) + mt(PX(.3), PY(-.62) + 4, '1', { z: 13.5, b: 1, c: RED }) + Nv(PX, PY, 2.35, 1.1, '4', BLU) + Lb(PX, PY, 1.85, 2.6, 'v = 2t − 2', BLU, 'e', -4, 0); }),
    ['c6pt', { lo: -2, hi: 4, x: 3, tr: [[-1, 3, BLU, 0], [0, -1, RED, 1]] }]);
  /* 시각 t 까지의 움직임: t 는 0 부터 3 까지 0.5 간격 */
  var D6J1F = function (t) {
    t = +t;
    var p = t * t - 2 * t, tr = t <= 1 ? [[0, p, RED, 1], [p, p, 'none', 0]] : [[-1, p, BLU, 0], [0, -1, RED, 1]];
    return ST(G({ x: [-.8, 4.6], y: [-2.8, 5.2], uy: 14, xn: 't', yn: 'v', xt: tk(1, 3), yt: tk(-2, 4), c: [PL([-2, 2], { d: [0, 3.4] })], d: t === 3 ? [[0, 4, 3, 4]] : [], p: [] },
      function (PX, PY) {
        var f = pol([-2, 2]), s = '';
        if (t > 0) s += AR(PX, PY, f, 0, Math.min(t, 1), K.fRED) + ED(PX, PY, f, [0], RED);
        if (t > 0 && t < 1) s += ED(PX, PY, f, [t], RED);
        if (t > 1) s += AR(PX, PY, f, 1, t) + ED(PX, PY, f, [t]);
        if (t >= 1) s += mt(PX(.3), PY(-.62) + 4, '1', { z: 13.5, b: 1, c: RED });
        if (t === 2) s += Nv(PX, PY, 1.68, .35, '1', BLU);
        if (t === 2.5) s += Nv(PX, PY, 2.05, .7, '9/4', BLU);
        if (t === 3) s += Nv(PX, PY, 2.35, 1.1, '4', BLU);
        return s + Lb(PX, PY, 1.85, 2.6, 'v = 2t − 2', BLU, 'e', -4, 0);
      }),
      ['c6pt', { lo: -2, hi: 4, x: p, tr: tr }]);
  };
  /* 일반: v 0 이면 v(t), 1 이면 |v(t)| */
  var D6J2 = function (v) {
    var f = function (x) { return .28 * (x - .4) * (x - 3) * (x - 5.3); }, g = v ? function (x) { return Math.abs(f(x)); } : f;
    return G({ x: [-.6, 5.7], y: [-1.9, 2.2], uy: 39, xn: 't', yn: 'v', xt: [], yt: [], c: v ? [FN(g, { d: [.4, 4.95] }), FN(f, { d: [3, 4.95], thin: 1, dash: 1 })] : [FN(f, { d: [.15, 5.45] })], p: [] },
      function (PX, PY) { return AR(PX, PY, g, 1, 3) + AR(PX, PY, g, 3, 4.7, v ? K.fBLU : K.fRED) + ED(PX, PY, g, [1]) + ED(PX, PY, g, [4.7], v ? BLU : RED) + Ax(PX, PY, 1, 'a') + (v ? Ax(PX, PY, 4.7, 'b') : mt(PX(4.7), PY(0) - 7, 'b', { z: 14 })) + Sn(PX, PY, 1.85, .6, 1, BLU) + Sn(PX, PY, 3.95, v ? .55 : -.55, 2, v ? BLU : RED) + Lb(PX, PY, 2.35, 1.75, v ? 'v = |v(t)|' : 'v = v(t)', BLU, 's', 2, 0); });
  };
  /* v = 2t − 6, 0 ≤ t ≤ 5. d: 1 이면 넓이의 값까지 */
  var D6J3 = function (d) {
    var f = pol([-6, 2]);
    return G({ x: [-1, 6.6], y: [-6.9, 5.2], uy: 14.2, xn: 't', yn: 'v', xt: tk(5), yt: tk(-6, 4), c: [PL([-6, 2], { d: [0, 5.45] })], d: [[0, 4, 5, 4]], p: [] },
      function (PX, PY) { return AR(PX, PY, f, 0, 3, K.fRED) + AR(PX, PY, f, 3, 5) + ED(PX, PY, f, [0], RED) + ED(PX, PY, f, [5]) + mt(PX(3) - 7, PY(0) - 6, '3', { z: 13 }) + (d ? Nv(PX, PY, .92, -2, '9', RED) + Nv(PX, PY, 4.4, 1.05, '4', BLU) : '') + Lb(PX, PY, 4, 2.4, 'v = 2t − 6', BLU, 'e', -6, 0); });
  };
  var D6J3A = D6J3(0), D6J3B = D6J3(1);
  /* v = 3t² − 12t + 9, 0 ≤ t ≤ 3 */
  var D6J4 = function (d) {
    var f = pol([9, -12, 3]);
    return G({ x: [-.8, 5], y: [-3.9, 10.2], uy: 12.3, xn: 't', yn: 'v', xt: tk(1, 3), yt: tk(9), c: [PL([9, -12, 3], { d: [0, 3.95] })], p: [P0(0, 9), P0(1, 0), P0(3, 0)] },
      function (PX, PY) { return AR(PX, PY, f, 0, 1) + AR(PX, PY, f, 1, 3, K.fRED) + ED(PX, PY, f, [0]) + (d ? Nv(PX, PY, .27, 2.4, '4', BLU) + Nv(PX, PY, 2, -1.4, '4', RED) : '') + Lb(PX, PY, .75, 6.6, 'v = 3t^2 − 12t + 9', BLU, 's'); });
  };
  var D6J4A = D6J4(0), D6J4B = D6J4(1);
  /* v = 30 − 10t, 0 ≤ t ≤ 4. 세로 눈금은 10 을 한 칸으로 */
  var D6J5 = function (d) {
    var f = pol([3, -1]);
    return G({ x: [-.9, 5.6], y: [-1.5, 3.5], uy: 34, xn: 't', yn: 'v', xt: [], yt: [[3, '30'], [-1, '−10']], c: [PL([3, -1], { d: [0, 4.3] })], d: [[0, -1, 4, -1]], p: [] },
      function (PX, PY) { return AR(PX, PY, f, 0, 3) + AR(PX, PY, f, 3, 4, K.fRED) + ED(PX, PY, f, [0]) + ED(PX, PY, f, [4], RED) + mt(PX(3) + 6, PY(0) - 7, '3', { z: 13 }) + mt(PX(4) + 2, PY(0) - 7, '4', { z: 13 }) + (d ? Nv(PX, PY, .95, .75, '45', BLU) + mt(PX(3.76), PY(-.36) + 3, '5', { z: 13, b: 1, c: RED }) : '') + Lb(PX, PY, 1.2, 2, 'v = 30 − 10t', BLU, 's', 6, 0); });
  };
  var D6J5A = D6J5(0), D6J5B = D6J5(1);
  /* v = t (0 ≤ t ≤ 4), v = 12 − 2t (4 ≤ t ≤ 8) */
  var D6J6 = function (d) {
    var f = function (t) { return t < 4 ? t : 12 - 2 * t; };
    return G({ x: [-1.2, 10], y: [-4.8, 5.1], uy: 17.2, xn: 't', yn: 'v', xt: tk(4), yt: tk(4, -4), c: [SG([0, 0, 4, 4, 8, -4])], d: [[4, 0, 4, 4], [0, 4, 4, 4], [0, -4, 8, -4]], p: [P0(4, 4)] },
      function (PX, PY) { return AR(PX, PY, f, 0, 4) + AR(PX, PY, f, 4, 6) + AR(PX, PY, f, 6, 8, K.fRED) + ED(PX, PY, f, [8], RED) + mt(PX(6) + 8, PY(0) - 6, '6', { z: 13 }) + mt(PX(8), PY(0) - 7, '8', { z: 13 }) + (d ? Nv(PX, PY, 2.75, 1.05, '8', BLU) + Nv(PX, PY, 4.62, 1.05, '4', BLU) + Nv(PX, PY, 7.3, -1.1, '4', RED) : '') + Lb(PX, PY, 4.75, 3.3, 'v = v(t)', BLU, 's', 6, 0); });
  };
  var D6J6A = D6J6(0), D6J6B = D6J6(1);
  /* v = 4 − 2t, 0 ≤ t ≤ 4 */
  var D6J7 = G({ x: [-.9, 5.6], y: [-4.9, 5], uy: 17, xn: 't', yn: 'v', xt: tk(2), yt: tk(4, -4), c: [PL([4, -2], { d: [0, 4.3] })], d: [[0, -4, 4, -4]], p: [] },
    function (PX, PY) { var f = pol([4, -2]); return AR(PX, PY, f, 0, 2) + AR(PX, PY, f, 2, 4, K.fRED) + ED(PX, PY, f, [0]) + ED(PX, PY, f, [4], RED) + mt(PX(4), PY(0) - 7, '4', { z: 13 }) + Nv(PX, PY, .62, 1.05, '4', BLU) + Nv(PX, PY, 3.4, -1.25, '4', RED) + Lb(PX, PY, .85, 2.9, 'v = 4 − 2t', BLU, 's', 6, 0); });

  // ───── 10. 속도의 그래프 읽기 ─────
  /* 꺾은선 (0, 2) – (2, 2) – (4, −2) (위) 와 위치의 그래프(아래). v: 시각 0~4 */
  var D6K1 = function (v) {
    var f = function (t) { return t < 2 ? 2 : 6 - 2 * t; }, q = function (t) { return t < 2 ? 2 * t : 6 * t - t * t - 4; }, y = q(v);
    return ST(G({ x: [-.8, 5.2], y: [-2.8, 3.2], uy: 15.5, xn: 't', yn: 'v', xt: tk(1, 2), yt: tk(2, -2), c: [SG([0, 2, 2, 2, 4, -2])], d: [[0, -2, 4, -2]], p: [] },
      function (PX, PY) { return (v ? AR(PX, PY, f, 0, Math.min(v, 2)) : '') + (v > 2 ? AR(PX, PY, f, 2, 3) : '') + (v > 3 ? AR(PX, PY, f, 3, 4, K.fRED) + ED(PX, PY, f, [4], RED) : '') + (v ? ED(PX, PY, f, [0]) : '') + (v === 1 || v === 2 ? ED(PX, PY, f, [v]) : '') + mt(PX(3) + 7, PY(0) - 6, '3', { z: 12 }) + mt(PX(4), PY(0) - 6, '4', { z: 12 }) + ci(PX(v), PY(f(v)), 4.2, BLU) + Lb(PX, PY, 2.35, 1.6, 'v = v(t)', BLU, 's', 6, 0); }),
      G({ x: [-.8, 5.2], y: [-1.2, 6], uy: 13, xn: 't', yn: 'x', xt: tk(1, 2, 3, 4), yt: v ? [[y, String(y)]] : [], c: [FN(q, { col: 1, d: [0, 4.2] })], d: v ? [[v, 0, v, y], [0, y, v, y]] : [], p: [] },
        function (PX, PY) { return ci(PX(v), PY(y), 4.4, RED) + (v === 3 || v === 4 ? '' : '') + Lb(PX, PY, 4.2, 3.2, 'x = f(t)', RED, 's', 2, 6); }));
  };
  /* 일반: 세 넓이 */
  var D6K2 = (function () {
    var f = function (x) { return .2 * (x - 1.9) * (x - 4) * (x - 6.6) * -1; };
    f = function (x) { return .15 * (x - 1.7) * (x - 3.9) * (6.8 - x) + 0; };
    var g = function (x) { return x < 1.7 ? 1.55 * (1.7 - x) * (x + .5) * .75 : x < 3.9 ? -.95 * (x - 1.7) * (3.9 - x) * 1.05 : .8 * (x - 3.9) * (6.9 - x) * .62; };
    return G({ x: [-.6, 6.8], y: [-1.7, 2], uy: 42, xn: 't', yn: 'v', xt: [], yt: [], c: [FN(g, { d: [0, 5.85] })], p: [] },
      function (PX, PY) { return AR(PX, PY, g, 0, 1.7) + AR(PX, PY, g, 1.7, 3.9, K.fRED) + AR(PX, PY, g, 3.9, 5.6) + ED(PX, PY, g, [0, 5.6]) + Sn(PX, PY, .72, .55, 1, BLU) + Sn(PX, PY, 2.8, -.5, 2, RED) + Sn(PX, PY, 4.95, .42, 3, BLU) + Ax(PX, PY, 5.6, 'b') + Lb(PX, PY, 1.35, 1.35, 'v = v(t)', BLU, 's', 6, 0); });
  })();
  /* 꺾은선 (0, 0) – (1, 2) – (3, 2) – (4, 0) – (5, −2) – (6, 0). d: 0 물음, 1 색칠, 2 넓이의 값까지 */
  var D6K3 = function (d) {
    var P = [0, 0, 1, 2, 3, 2, 5, -2, 6, 0], f = function (t) { return t < 1 ? 2 * t : t < 3 ? 2 : t < 5 ? 8 - 2 * t : 2 * t - 12; };
    return G({ x: [-.8, 7.2], y: [-2.8, 3], uy: 29, xn: 't', yn: 'v', xt: tk(1, 3), yt: tk(2, -2), c: [SG(P)], d: [[0, 2, 1, 2], [1, 0, 1, 2], [3, 0, 3, 2], [0, -2, 5, -2], [5, 0, 5, -2]], p: [] },
      function (PX, PY) { return (d ? AR(PX, PY, f, 0, 4) + AR(PX, PY, f, 4, 6, K.fRED) : '') + mt(PX(4) + 7, PY(0) - 6, '4', { z: 12.5 }) + mt(PX(5), PY(0) - 6, '5', { z: 12.5 }) + mt(PX(6) + 4, PY(0) - 6, '6', { z: 12.5 }) + (d > 1 ? Nv(PX, PY, 2, .85, '6', BLU) + mt(PX(5) - 7, PY(-.75) + 5, '2', { z: 15, b: 1, c: RED }) : '') + Lb(PX, PY, 3.35, 1.55, 'v = v(t)', BLU, 's', 6, 0); });
  };
  var D6K3Q = D6K3(0), D6K3A = D6K3(1), D6K3B = D6K3(2);
  /* 넓이가 3, 7, 2 인 속도의 그래프 */
  var D6K5 = (function () {
    var g = function (x) { return x < 2 ? 2.25 * x * (2 - x) : x < 5 ? -1.5556 * (x - 2) * (5 - x) : 1.5 * (x - 5) * (7 - x); };
    return G({ x: [-.8, 8.3], y: [-4, 2.9], uy: 24.5, xn: 't', yn: 'v', xt: [], yt: [], c: [FN(g, { d: [0, 7] })], p: [P0(0, 0), P0(2, 0), P0(5, 0), P0(7, 0)] },
      function (PX, PY) { return AR(PX, PY, g, 0, 2) + AR(PX, PY, g, 2, 5, K.fRED) + AR(PX, PY, g, 5, 7) + Nv(PX, PY, 1, .95, '3', BLU) + Nv(PX, PY, 3.5, -1.5, '7', RED) + Nv(PX, PY, 6, .6, '2', BLU) + mt(PX(2) + 8, PY(0) - 6, '2', { z: 13 }) + mt(PX(5) - 8, PY(0) - 6, '5', { z: 13 }) + Ax(PX, PY, 7, '7') + Lb(PX, PY, 1.75, 2, 'v = v(t)', BLU, 's', 6, 0); });
  })();
  /* 넓이가 3, 7, 2 일 때의 위치 */
  var D6K5S = ['c6pt', { lo: -5, hi: 4, x: -2, tr: [[-4, -2, BLU, 0], [3, -4, RED, 1], [0, 3, BLU, 2]] }];
  /* 전동차: 5초 동안 빨라지고 8초 동안 15, 5초 동안 느려진다. 세로 눈금은 5 를 한 칸으로 */
  var D6K6 = G({ x: [-2.6, 21.6], y: [-.7, 3.7], uy: 38, xn: 't', yn: 'v', xt: tk(5, 13, 18), yt: [[3, '15']], c: [SG([0, 0, 5, 3, 13, 3, 18, 0])], d: [[0, 3, 5, 3], [5, 0, 5, 3], [13, 0, 13, 3]], p: [] },
    function (PX, PY) { var f = function (t) { return t < 5 ? .6 * t : t < 13 ? 3 : 3 - .6 * (t - 13); }; return AR(PX, PY, f, 0, 5) + AR(PX, PY, f, 5, 13) + AR(PX, PY, f, 13, 18) + Lb(PX, PY, 14.4, 2.7, 'v = v(t)', BLU, 's', 6, 0); });
  /* 양수인 채로 줄어드는 속도 (위) 와 위치 (아래) */
  var D6K7 = (function () {
    var f = function (t) { return t < 1 ? 1 + 2 * t : 4 - t; }, q = function (t) { return t < 1 ? t + t * t : 4 * t - t * t / 2 - 1.5; };
    return ST(G({ x: [-.8, 4.6], y: [-.9, 3.9], uy: 18, xn: 't', yn: 'v', xt: tk(1, 3), yt: tk(1, 3), c: [SG([0, 1, 1, 3, 3, 1])], d: [[1, 0, 1, 3], [3, 0, 3, 1], [0, 3, 1, 3], [0, 1, 3, 1]], p: [P0(1, 3), P0(3, 1)] },
      function (PX, PY) { return AR(PX, PY, f, 1, 3) + Lb(PX, PY, 1.95, 2.55, 'v = v(t)', BLU, 's', 4, 0); }),
      G({ x: [-.8, 4.6], y: [-1.1, 7], uy: 11.5, xn: 't', yn: 'x', xt: tk(1, 3), yt: tk(2, 6), c: [FN(q, { col: 1, d: [0, 3] })], d: [[1, 0, 1, 2], [0, 2, 1, 2], [3, 0, 3, 6], [0, 6, 3, 6]], p: [] },
        function (PX, PY) { return ci(PX(1), PY(2), 4, RED) + ci(PX(3), PY(6), 4, RED) + Lb(PX, PY, .25, 4.2, 'x = f(t)', RED, 's', 0, 0); }));
  })();

  // ───── 11. 다시 돌아올 때 ─────
  /* v = 6 − 2t 와 점 P 의 위치 x = 6t − t². v: 시각 0~6 */
  var D6L1 = function (v) {
    var f = pol([6, -2]), x = 6 * v - v * v;
    return ST(G({ x: [-1, 7.6], y: [-6.8, 7], uy: 8.6, xn: 't', yn: 'v', xt: tk(3), yt: tk(6, -6), c: [PL([6, -2], { d: [0, 6.15] })], d: v === 6 ? [[0, -6, 6, -6]] : [], p: [] },
      function (PX, PY) { return (v ? AR(PX, PY, f, 0, Math.min(v, 3)) + ED(PX, PY, f, [0]) + (v < 3 ? ED(PX, PY, f, [v]) : '') : '') + (v > 3 ? AR(PX, PY, f, 3, v, K.fRED) + ED(PX, PY, f, [v], RED) : '') + mt(PX(6), PY(0) - 6, '6', { z: 12 }) + ci(PX(v), PY(f(v)), 4.4, v < 3 ? BLU : v > 3 ? RED : AMB) + Lb(PX, PY, 1.25, 4.4, 'v = 6 − 2t', BLU, 's', 6, 0); }),
      ['c6pt', { lo: -1, hi: 10, x: x, tr: v ? (v > 3 ? [[9, x, RED, 0], [0, 9, BLU, 1]] : [[0, x, BLU, 1], [0, 0, 'none', 0]]) : [[0, 0, 'none'], [0, 0, 'none']] }]);
  };
  /* 일반: 앞으로 간 거리 S₁ 과 되돌아온 거리 S₂ */
  var D6L2 = (function () {
    var f = function (x) { return .2 * (3 - x) * (x + 2.2); }, b = 4.888;
    return G({ x: [-.9, 6.6], y: [-3, 2.1], uy: 34, xn: 't', yn: 'v', xt: [], yt: [], c: [FN(f, { d: [0, 5.2] })], p: [] },
      function (PX, PY) { return AR(PX, PY, f, 0, 3) + AR(PX, PY, f, 3, b, K.fRED) + ED(PX, PY, f, [0]) + ED(PX, PY, f, [b], RED) + Sn(PX, PY, 1.2, .52, 1, BLU) + Sn(PX, PY, 4.3, -.75, 2, RED) + mt(PX(b), PY(0) - 7, 'b', { z: 14 }) + Lb(PX, PY, 1.9, 1.35, 'v = v(t)', BLU, 's', 6, 0); });
  })();
  /* v = −2t + 10, 0 ≤ t ≤ b */
  var D6L3 = function (d) {
    var f = pol([10, -2]);
    return G({ x: [-1.8, 12.4], y: [-11.4, 11.8], uy: 7.5, xn: 't', yn: 'v', xt: tk(5), yt: tk(10), c: [PL([10, -2], { d: [0, 10.4] })], p: [] },
      function (PX, PY) { return AR(PX, PY, f, 0, 5) + AR(PX, PY, f, 5, 10, K.fRED) + ED(PX, PY, f, [0]) + ED(PX, PY, f, [10], RED) + mt(PX(10), PY(0) - 7, d ? '10' : 'b', { z: d ? 13 : 14 }) + (d ? Nv(PX, PY, 1.6, 2.7, '25', BLU) + Nv(PX, PY, 8.5, -3.1, '25', RED) : '') + Lb(PX, PY, 2.3, 7, 'v = −2t + 10', BLU, 's', 6, 0); });
  };
  var D6L3A = D6L3(0), D6L3B = D6L3(1);
  /* v = 3t² − 6t, 0 ≤ t ≤ b */
  var D6L4 = function (d) {
    var f = pol([0, -6, 3]);
    return G({ x: [-.9, 4.9], y: [-3.8, 9.9], uy: 12.5, xn: 't', yn: 'v', xt: tk(2), yt: [], c: [PL([0, -6, 3], { d: [0, 3.06] })], p: [] },
      function (PX, PY) { return AR(PX, PY, f, 0, 2, K.fRED) + AR(PX, PY, f, 2, 3) + ED(PX, PY, f, [3]) + mt(PX(3) + 5, PY(0) + 15, d ? '3' : 'b', { z: d ? 13 : 14, a: 's' }) + (d ? Nv(PX, PY, 1, -1.4, '4', RED) + Nv(PX, PY, 2.72, 2, '4', BLU) : '') + Lb(PX, PY, 2.8, 6.9, 'v = 3t^2 − 6t', BLU, 'e', -6, 0); });
  };
  var D6L4A = D6L4(0), D6L4B = D6L4(1);
  /* 25 m 높이에서 쏘아 올린 물체의 높이. 세로 눈금은 5 를 한 칸으로 */
  var D6L5 = G({ x: [-1, 7], y: [-1.3, 10], uy: 15, xn: 't', yn: 'h', xt: tk(2, 5), yt: [[5, '25'], [9, '45']], c: [PL([5, 4, -1], { d: [0, 5] })], d: [[2, 0, 2, 9], [0, 9, 2, 9]], p: [P0(0, 5), P0(2, 9), P0(5, 0)] },
    function (PX, PY) { return Lb(PX, PY, 3.5, 6.9, 'h = 25 + 20t − 5t^2', BLU, 's', 8, -2); });
  /* 두 점의 위치 x = t² 과 x = 6t − t² */
  var D6L6 = G({ x: [-1, 5.6], y: [-1.2, 10.6], uy: 14.6, xn: 't', yn: 'x', xt: tk(3), yt: tk(9), c: [PL([0, 0, 1], { d: [0, 3.22] }), PL([0, 6, -1], { col: 1, d: [0, 4.2] })], d: [[3, 0, 3, 9], [0, 9, 3, 9]], p: [P0(0, 0), P0(3, 9)] },
    function (PX, PY) { return Lb(PX, PY, 1.5, 1.35, 'x = t^2', BLU, 's', 8, 0) + Lb(PX, PY, 3.4, 6.5, 'x = 6t − t^2', RED, 's', 0, 0); });
  /* 두 점의 속도 v = 2t 와 v = 6 − 2t */
  var D6L6V = G({ x: [-1, 5.6], y: [-1.6, 7.2], uy: 19.5, xn: 't', yn: 'v', xt: tk(3), yt: tk(6), c: [PL([0, 2], { d: [0, 3.4] }), PL([6, -2], { col: 1, d: [0, 3.5] })], d: [[3, 0, 3, 6]], p: [] },
    function (PX, PY) { return Lb(PX, PY, 3.05, 5.6, 'v = 2t', BLU, 's', 6, 0) + Lb(PX, PY, .75, 5, 'v = 6 − 2t', RED, 's', 4, 0); });
  /* v = 4 − 2t (위) 와 x = 4t − t² (아래) */
  var D6L7 = ST(G({ x: [-.8, 5.4], y: [-4.8, 5], uy: 9.6, xn: 't', yn: 'v', xt: tk(2), yt: tk(4), c: [PL([4, -2], { d: [0, 4.1] })], p: [P0(2, 0)] },
    function (PX, PY) { return mt(PX(4) + 3, PY(0) - 6, '4', { z: 11.5 }) + Lb(PX, PY, .75, 3, 'v = 4 − 2t', BLU, 's', 6, 0); }),
    G({ x: [-.8, 5.4], y: [-1.1, 5], uy: 14.5, xn: 't', yn: 'x', xt: tk(2, 4), yt: tk(4), c: [PL([0, 4, -1], { col: 1, d: [0, 4.12] })], d: [[2, 0, 2, 4], [0, 4, 2, 4]], p: [P0(0, 0), P0(2, 4), P0(4, 0)] },
      function (PX, PY) { return Lb(PX, PY, 3.15, 3.2, 'x = 4t − t^2', RED, 's', 2, 0); }));

  // ════════ 정적분의 활용 (C6) · 글 ════════
  var X4 = 'x<sup>4</sup>', T2 = 't<sup>2</sup>', T3 = 't<sup>3</sup>', sq = function (s) { return s + '<sup>2</sup>'; }, cu = function (s) { return s + '<sup>3</sup>'; };
  var TX = function (t) { return '<span class="tx">' + t + '</span>'; }, un = function (n, u, j) { return NB(n + (/[a-z]\/[a-z]/.test(u) ? TX('&nbsp;' + u) : TX('&nbsp;') + '<span class="up">' + u + '</span>') + (j || '')); };
  var LT = ' &lt; ', GT = ' &gt; ', S_ = '<i>S</i>', S1 = '<i>S</i><sub>1</sub>', S2 = '<i>S</i><sub>2</sub>', S3 = '<i>S</i><sub>3</sub>';
  /* IN(식) 부정적분 · DI(아래끝, 위끝, 식) 정적분 · EV(식, 아래끝, 위끝) 대괄호에 넣어 빼기 */
  var IN = function (b, d) { return '∫' + b + ' ' + (d || 'dx'); }, DI = function (a, b, body, d) { return M.intg(a, b, body, d); }, EV = function (F, a, b) { return '[' + F + ']<sub>' + a + '</sub><sup>' + b + '</sup>'; };
  var HF = fr('1', '2'), TH = fr('1', '3'), QT = fr('1', '4'), CC = NB('(C 는 적분상수)');
  var J = function () { return Array.prototype.map.call(arguments, function (s) { return NB(s); }).join(' '); };   // 등호 뒤에서만 줄이 바뀌게 토막 낸 식
  L.add('C6', [
    // ───────── 1. 곡선과 x축 사이의 넓이 ─────────
    { id: 'area', n: '곡선과 x축 사이의 넓이', s: 'x축 아래쪽은 부호를 바꾸어 더한다', ty: ['signed', 'area1', 'areak'], chk: ['C6.signed', 'C6.area1'],
      gist: { f: D6A3(0), box: ['f(x) 가 닫힌구간 [a, b] 에서 연속일 때', '곡선 y = f(x) 와 x축 및 두 직선 x = a, x = b 로', '둘러싸인 도형의 넓이는', J(S_ + ' =', DI('a', 'b', '|f(x)|') + ' =', S1 + ' + ' + S2)],
        t: ['x축 위쪽의 넓이는 정적분의 값과 같고, x축 아래쪽의 넓이는 정적분의 값의 <em>부호를 바꾼 것</em>이다.', '예를 들어 ' + S1 + ' = 5, ' + S2 + ' = 3 이면 정적분의 값과 넓이는', [J(DI('a', 'b', 'f(x)') + ' =', '5 − 3 =', '2'), J(S_ + ' =', '5 + 3 =', '8')]] },
      gk: { area1: { f: D6A4, box: ['f(x) 가 닫힌구간 [a, b] 에서 연속이고 f(x) ≥ 0 일 때', '곡선 y = f(x) 와 x축 및 두 직선 x = a, x = b 로', '둘러싸인 도형의 넓이는', S_ + ' = ' + DI('a', 'b', 'f(x)')],
        t: ['그림은 곡선 y = 3' + X2 + ' 과 x축 및 직선 x = 2 로 둘러싸인 부분이다. 0 ≤ x ≤ 2 에서 3' + X2 + ' ≥ 0 이므로', [J(S_ + ' =', DI('0', '2', '3' + X2) + ' =', EV(X3, 0, 2) + ' =', '8')], '곡선이 x축보다 아래에 있으면 −f(x) 를 적분한다.'] } },
      cards: [
        { k: 'hook', h: '벽에 칠하는 페인트', f: D6WALL, ctl: { k: 'step', min: 0, max: 2, v: 0, dn: '◀ 앞으로', up: '칠하기 ▶', lab: function (v) { return ['칠하기 전', '위쪽까지', '아래쪽까지'][v]; } },
          t0: ['벽에 가로선을 긋고 물결 모양을 그린 다음, 가로선과 물결 사이를 페인트로 칠한다. 칠할 부분의 넓이는 가로선 위쪽이 ' + un('6', 'm<sup>2</sup>', ',') + ' 아래쪽이 ' + un('3', 'm<sup>2</sup>', ' 다.')],
          cap: function (v) { return ['단추를 눌러 위쪽부터 칠해 보자.', '위쪽을 칠했다. 지금까지 칠한 넓이는 ' + un('6', 'm<sup>2</sup>', ' 다.'), '아래쪽까지 칠했다. 칠한 넓이는 6 + 3 = 9 이므로 ' + un('9', 'm<sup>2</sup>', ' 다.')][v]; },
          t: ['가로선을 x축, 물결을 곡선 y = f(x) 라 하고 처음부터 끝까지 정적분하면, x축 아래쪽은 음수로 더해져 6 − 3 = 3 이 된다.', '그런데 아래쪽이라고 페인트가 덜 들지는 않는다. 페인트의 양은 정적분의 값 3 이 아니라 넓이 <em>6 + 3 = 9</em> 에 맞추어야 한다.', '이 주제에서는 정적분을 이용하여 <em>넓이</em>를 구하는 방법을 배운다.'] },
        { k: 'see', h: 'x축 아래쪽은 정적분이 음수다', f: D6A2F, ctl: { k: 'slide', min: 1, max: 4, v: 3, step: 1, name: '오른쪽 끝', lab: function (v) { return 'x = ' + v; } },
          cap: function (v) { return ['오른쪽 끝을 x = 1 로 옮기면 붉은 삼각형만 남는다. 0 에서 1 까지의 정적분의 값은 −' + HF + ' 이고, 넓이는 ' + HF + ' 이다.', '오른쪽 끝을 x = 2 로 옮기면 두 삼각형의 넓이가 ' + HF + ' 로 같다. 0 에서 2 까지의 정적분의 값은 ' + NB('−' + HF + ' + ' + HF + ' = 0') + ' 이고, 넓이는 ' + NB(HF + ' + ' + HF + ' = 1') + ' 이다.', '붉은 삼각형은 x축 아래쪽에, 푸른 삼각형은 x축 위쪽에 있다. 막대로 오른쪽 끝을 옮겨 본다.', '오른쪽 끝을 x = 4 로 옮기면 푸른 삼각형의 넓이가 ' + fr('9', '2') + ' 가 된다. 0 에서 4 까지의 정적분의 값은 ' + NB('−' + HF + ' + ' + fr('9', '2') + ' = 4') + ' 이고, 넓이는 ' + NB(HF + ' + ' + fr('9', '2') + ' = 5') + ' 다.'][v - 1]; },
          t0: ['직선 y = x − 1 과 x축 및 두 직선 x = 0, x = 3 으로 둘러싸인 부분은 삼각형 2개다. 정적분의 값과 넓이를 견주어 보자.'],
          rh: ['구간', '정적분의 값과 넓이'], rows: [['0 ≤ x ≤ 1', J(DI('0', '1', '(x − 1)') + ' =', '−' + HF) + ', 넓이는 ' + HF], ['1 ≤ x ≤ 3', J(DI('1', '3', '(x − 1)') + ' =', '2') + ', 넓이는 2']],
          t: ['x축 위쪽에서는 정적분의 값이 그대로 넓이다. x축 아래쪽에서는 정적분의 값이 음수이고, <em>부호를 바꾸면</em> 넓이가 된다.', '0 에서 3 까지 한꺼번에 계산하면 두 값이 다르다.', [J(DI('0', '3', '(x − 1)') + ' =', '−' + HF + ' + 2 =', fr('3', '2')), J('넓이 =', HF + ' + 2 =', fr('5', '2'))]] },
        { k: 'rule', h: '넓이는 |f(x)| 를 정적분한 값', f: D6A3, ctl: { k: 'tabs', o: ['y = f(x)', 'y = |f(x)|'], v: 0 },
          cap: function (v) { return ['x축 위쪽의 넓이를 ' + S1 + ', 아래쪽의 넓이를 ' + S2 + ' 라 하자.', 'x축 아래쪽을 위로 접어 올리면 y = |f(x)| 의 그래프가 된다. 접어 올려도 넓이 ' + S2 + ' 는 그대로다.'][v]; },
          box: ['함수 f(x) 가 닫힌구간 [a, b] 에서 연속일 때', '곡선 y = f(x) 와 x축 및 두 직선 x = a, x = b 로', '둘러싸인 도형의 넓이 ' + S_ + ' 는', S_ + ' = ' + DI('a', 'b', '|f(x)|')],
          ex: ['f(x) = x − 1 이고 구간이 [0, 3] 이면<br>' + J(S_ + ' =', DI('0', '3', '|x − 1|') + ' =', HF + ' + 2 =', fr('5', '2'))],
          t: ['f(x) ≥ 0 인 구간에서는 |f(x)| = f(x) 이고, f(x) ≤ 0 인 구간에서는 |f(x)| = −f(x) 다. 그래서 두 경우를 한 식으로 쓸 수 있다.', '계산할 때는 <em>f(x) 의 부호가 바뀌는 곳에서 구간을 나누어</em> 절댓값 기호를 없앤다.'] },
        { k: 'walk', h: '곡선이 x축 위쪽에 있을 때', q: '곡선 y = 3' + X2 + ' 과 x축 및 직선 x = 2 로 둘러싸인 부분의 넓이를 구하시오.',
          steps: [['3' + X2 + ' = 0 에서 x = 0', '곡선은 x축과 원점에서 만난다. 둘러싸인 부분은 x = 0 에서 x = 2 까지다.', D6A4],
            ['0 ≤ x ≤ 2 에서 3' + X2 + ' ≥ 0', '곡선이 x축보다 아래로 내려가지 않으므로 3' + X2 + ' 을 그대로 정적분한다.'],
            [S_ + ' = ' + DI('0', '2', '3' + X2), '넓이를 정적분으로 나타낸다.'],
            [J(S_ + ' =', EV(X3, 0, 2) + ' =', '8 − 0 =', '8'), X3 + ' 은 3' + X2 + ' 의 한 부정적분이다.']], a: '8' },
        { k: 'walk', h: '곡선이 x축 아래쪽에 있을 때', q: '곡선 y = −3' + X2 + ' 과 x축 및 두 직선 x = 1, x = 2 로 둘러싸인 부분의 넓이를 구하시오.',
          steps: [['1 ≤ x ≤ 2 에서 −3' + X2 + LT + '0', '이 구간에서 곡선은 x축보다 아래에 있다.', D6A5],
            [J(S_ + ' =', DI('1', '2', '|−3' + X2 + '|') + ' =', DI('1', '2', '3' + X2)), '−3' + X2 + ' 이 음수이므로 |−3' + X2 + '| = 3' + X2 + ' 이다.'],
            [J(S_ + ' =', EV(X3, 1, 2) + ' =', '8 − 1 =', '7'), '부호를 바꾸지 않고 정적분하면 −7 이 나온다. 넓이는 7 이다.']], a: '7' },
        { k: 'walk', h: '위쪽과 아래쪽이 함께 있을 때', q: '곡선 y = ' + X2 + ' − 2x 와 x축 및 두 직선 x = 1, x = 3 으로 둘러싸인 부분의 넓이를 구하시오.',
          steps: [[X2 + ' − 2x = 0 에서 x(x − 2) = 0, 곧 x = 0 또는 x = 2', '1 과 3 사이에서 x축과 만나는 곳은 x = 2 다. 여기서 구간을 나눈다.', D6A6A],
            ['1 ≤ x ≤ 2 에서 ' + X2 + ' − 2x ≤ 0<br>2 ≤ x ≤ 3 에서 ' + X2 + ' − 2x ≥ 0', '앞의 구간에서는 곡선이 x축 아래쪽에, 뒤의 구간에서는 위쪽에 있다.'],
            [S_ + ' = ' + NB(DI('1', '2', '(−' + X2 + ' + 2x)') + ' +') + ' ' + NB(DI('2', '3', '(' + X2 + ' − 2x)')), 'x축 아래쪽인 구간에서만 부호를 바꾼다.'],
            [J(DI('1', '2', '(−' + X2 + ' + 2x)') + ' =', EV('−' + TH + X3 + ' + ' + X2, 1, 2) + ' =', fr('4', '3') + ' − ' + fr('2', '3') + ' =', fr('2', '3')), 'x = 2 를 넣으면 −' + fr('8', '3') + ' + 4 = ' + fr('4', '3') + ', x = 1 을 넣으면 −' + TH + ' + 1 = ' + fr('2', '3') + ' 다.'],
            [J(DI('2', '3', '(' + X2 + ' − 2x)') + ' =', EV(TH + X3 + ' − ' + X2, 2, 3) + ' =', '0 − ' + NB('(−' + fr('4', '3') + ')') + ' =', fr('4', '3')), 'x = 3 을 넣으면 9 − 9 = 0, x = 2 를 넣으면 ' + fr('8', '3') + ' − 4 = −' + fr('4', '3') + ' 다.'],
            [J(S_ + ' =', fr('2', '3') + ' + ' + fr('4', '3') + ' =', '2'), '두 부분의 넓이를 더한다.', D6A6B]], a: '2' },
        { k: 'walk', h: '정적분의 값이 주어졌을 때', q: '연속함수 f(x) 가 0 ≤ x ≤ 2 에서 f(x) ≥ 0, 2 ≤ x ≤ 4 에서 f(x) ≤ 0 이고 ' + NB(DI('0', '2', 'f(x)') + ' = 5,') + ' ' + NB(DI('2', '4', 'f(x)') + ' = −3 이다.') + ' 곡선 y = f(x) 와 x축 및 두 직선 x = 0, x = 4 로 둘러싸인 부분의 넓이를 구하시오.', f: D6A7A,
          steps: [['x축 위쪽의 넓이는 5', '0 ≤ x ≤ 2 에서 f(x) ≥ 0 이므로 정적분의 값이 그대로 넓이다.'],
            ['x축 아래쪽의 넓이는 −(−3) = 3', '2 ≤ x ≤ 4 에서 f(x) ≤ 0 이므로 정적분의 값의 부호를 바꾼다.'],
            [J(S_ + ' =', '5 + 3 =', '8'), '0 에서 4 까지의 정적분의 값은 5 − 3 = 2 다. 넓이와 헷갈리지 말자.', D6A7B]], a: '8' },
        { k: 'trap', h: '정적분의 값을 넓이로 쓰는 실수', q: '곡선 y = ' + X3 + ' 과 x축 및 두 직선 x = −1, x = 1 로 둘러싸인 부분의 넓이를 구하시오.', f: D6A8, cap: 'x축 아래쪽과 위쪽에 넓이가 ' + QT + ' 인 도형이 하나씩 있다.',
          bad: NB(DI('−1', '1', X3) + ' = 0 이므로') + ' 넓이는 0 이다.', good: S_ + ' = ' + NB(DI('−1', '0', '(−' + X3 + ')') + ' +') + ' ' + J(DI('0', '1', X3) + ' =', QT + ' + ' + QT + ' =', HF),
          t: ['색칠한 부분이 있는데 넓이가 0 일 수는 없다. 정적분에서는 양수와 음수가 서로 지워졌을 뿐이다.', '넓이를 구할 때는 먼저 <em>구간 안에서 부호가 바뀌는지</em> 살피고, 바뀌는 곳에서 나누어 계산한다.'] }
      ] },
    // ───────── 2. x축과의 교점 ─────────
    { id: 'cut', n: 'x축과의 교점으로 구간 정하기', s: '곡선이 x축과 만나는 점이 적분 구간의 끝이다', ty: ['parab', 'garea'], chk: ['C6.parab', 'C6.garea'],
      gist: { f: D6B2, box: ['f(x) 가 연속함수일 때', '곡선 y = f(x) 와 x축으로 둘러싸인 부분의 넓이', NO('①') + NB('f(x) = 0 을') + ' 풀어 x축과 만나는 점을 구한다.', NO('②') + '그 사이에서 f(x) 의 부호를 본다.', NO('③') + NB('f(x) ≥ 0 이면') + ' f(x) 를, ' + NB('f(x) ≤ 0 이면') + ' −f(x) 를 적분한다.'],
        t: ['예를 들어 곡선 y = ' + X2 + ' − 1 은 x = −1, x = 1 에서 x축과 만나고, 그 사이에서 x축 아래쪽에 있다.', [J(S_ + ' =', DI('−1', '1', '(−' + X2 + ' + 1)') + ' =', fr('4', '3'))]] },
      gk: { garea: { f: D6B5, box: ['a ≠ 0 이고, 이차함수 y = f(x) 의 그래프가', '두 점 (α, 0), (β, 0) 에서 x축과 만나면', 'f(x) = a(x − α)(x − β)'],
        t: ['그림에서 x축과 만나는 점을 읽어 식을 먼저 세운다. 최고차항의 계수가 1 이고 x축과 ' + NB('x = 1, 4 에서') + ' 만나면', [J('f(x) =', '(x − 1)(x − 4) =', X2 + ' − 5x + 4')], '색칠한 부분은 x축 아래쪽이므로 −f(x) 를 1 에서 4 까지 적분한다.', [J(S_ + ' =', DI('1', '4', '(−' + X2 + ' + 5x − 4)') + ' =', fr('9', '2'))]] } },
      cards: [
        { k: 'see', h: '둘러싸인 부분은 어디까지일까', f: D6B1, ctl: { k: 'tabs', o: ['x = ±1', 'x축만', 'x = ±3'], v: 1 },
          t0: ['곡선 y = 4 − ' + X2 + ' 과 x축에 세로 직선을 어떻게 더 긋느냐에 따라 둘러싸인 부분이 달라진다.'],
          cap: function (v) { return ['곡선과 x축 및 두 직선 x = −1, x = 1 로 둘러싸인 부분이다. 넓이는 ' + fr('22', '3') + ' 다.', '곡선과 x축으로 둘러싸인 부분이다. 넓이는 ' + fr('32', '3') + ' 다.', '곡선과 x축 및 두 직선 x = −3, x = 3 으로 둘러싸인 부분이다. 넓이는 ' + J(fr('7', '3') + ' + ' + fr('32', '3') + ' + ' + fr('7', '3') + ' =', fr('46', '3') + ' 이다.')][v]; },
          t: ['문제에서 곡선과 x축으로 둘러싸인 부분이라고만 하면 세로 직선이 주어지지 않은 것이다. 이때는 <em>곡선이 x축과 만나는 점</em>이 적분 구간의 양 끝이 된다.', ['4 − ' + X2 + ' = 0', X2 + ' = 4', 'x = −2 또는 x = 2'], '그래서 곡선과 x축으로 둘러싸인 부분의 넓이는 −2 에서 2 까지 적분하여 구한다.', [J(DI('−2', '2', '(4 − ' + X2 + ')') + ' =', EV('4x − ' + TH + X3, '−2', '2') + ' =', fr('16', '3') + ' − ' + NB('(−' + fr('16', '3') + ')') + ' =', fr('32', '3'))]] },
        { k: 'rule', h: '넓이를 구하는 차례', f: D6B2, cap: '곡선 y = ' + X2 + ' − 1 은 −1 ≤ x ≤ 1 에서 x축 아래쪽에 있다.',
          box: ['f(x) 가 연속함수일 때', '곡선 y = f(x) 와 x축으로 둘러싸인 부분의 넓이', NO('①') + NB('f(x) = 0 을') + ' 풀어 x축과 만나는 점의 x좌표를 구한다.', NO('②') + '그 사이에서 f(x) 의 부호를 본다.', NO('③') + NB('f(x) ≥ 0 이면') + ' f(x) 를, ' + NB('f(x) ≤ 0 이면') + ' −f(x) 를 적분한다.'],
          ex: ['곡선 y = ' + X2 + ' − 1 과 x축으로 둘러싸인 부분의 넓이는<br>' + J(S_ + ' =', DI('−1', '1', '(−' + X2 + ' + 1)') + ' =', EV('−' + TH + X3 + ' + x', '−1', '1') + ' =', fr('4', '3'))],
          t: ['그래프를 자세히 그릴 필요는 없다. x축과 만나는 점과 그 사이에서 곡선이 x축의 위쪽인지 아래쪽인지만 알면 된다.', '이차함수라면 최고차항의 계수의 부호로 알 수 있다. 계수가 양수이면 두 교점 사이에서 <em>아래쪽</em>, 음수이면 <em>위쪽</em>에 있다.'] },
        { k: 'walk', h: '위로 볼록한 포물선', q: '곡선 y = −' + X2 + ' + x + 2 와 x축으로 둘러싸인 부분의 넓이를 구하시오.',
          steps: [['−' + X2 + ' + x + 2 = 0 에서 (x + 1)(x − 2) = 0', '양변에 −1 을 곱해 ' + X2 + ' − x − 2 = 0 으로 고친 다음 인수분해한다.'],
            ['x = −1 또는 x = 2', '적분 구간은 −1 에서 2 까지다.', D6B3],
            ['−1 ≤ x ≤ 2 에서 −' + X2 + ' + x + 2 ≥ 0', '최고차항의 계수가 음수이므로 두 교점 사이에서 곡선이 x축 위쪽에 있다.'],
            [J(S_ + ' =', DI('−1', '2', '(−' + X2 + ' + x + 2)') + ' =', EV('−' + TH + X3 + ' + ' + HF + X2 + ' + 2x', '−1', '2')), '그대로 적분한다.'],
            [J(S_ + ' =', fr('10', '3') + ' − ' + NB('(−' + fr('7', '6') + ')') + ' =', fr('27', '6') + ' =', fr('9', '2')), 'x = 2 를 넣으면 −' + fr('8', '3') + ' + 2 + 4 = ' + fr('10', '3') + ', x = −1 을 넣으면 ' + TH + ' + ' + HF + ' − 2 = −' + fr('7', '6') + ' 이다.']], a: fr('9', '2') },
        { k: 'walk', h: '아래로 볼록한 포물선', q: '곡선 y = ' + X2 + ' − 2x − 3 과 x축으로 둘러싸인 부분의 넓이를 구하시오.',
          steps: [[X2 + ' − 2x − 3 = 0 에서 (x + 1)(x − 3) = 0', '곡선이 x축과 만나는 점의 x좌표는 −1, 3 이다.', D6B4],
            ['−1 ≤ x ≤ 3 에서 ' + X2 + ' − 2x − 3 ≤ 0', '최고차항의 계수가 양수이므로 두 교점 사이에서 곡선이 x축 아래쪽에 있다.'],
            [J(S_ + ' =', DI('−1', '3', '(−' + X2 + ' + 2x + 3)') + ' =', EV('−' + TH + X3 + ' + ' + X2 + ' + 3x', '−1', '3')), '모든 항의 부호를 바꾸어 적분한다.'],
            [J(S_ + ' =', '9 − ' + NB('(−' + fr('5', '3') + ')') + ' =', fr('32', '3')), 'x = 3 을 넣으면 −9 + 9 + 9 = 9, x = −1 을 넣으면 ' + TH + ' + 1 − 3 = −' + fr('5', '3') + ' 다.']], a: fr('32', '3') },
        { k: 'walk', h: '그래프에서 식을 먼저 세우기', q: '최고차항의 계수가 1 인 이차함수 y = f(x) 의 그래프가 그림과 같을 때, 색칠한 부분의 넓이를 구하시오.', f: D6B5,
          steps: [[J('f(x) =', '(x − 1)(x − 4) =', X2 + ' − 5x + 4'), '그래프가 x축과 x = 1, x = 4 에서 만나고 최고차항의 계수가 1 이다.'],
            ['1 ≤ x ≤ 4 에서 f(x) ≤ 0', '색칠한 부분은 x축 아래쪽에 있다.'],
            [J(S_ + ' =', DI('1', '4', '(−' + X2 + ' + 5x − 4)') + ' =', EV('−' + TH + X3 + ' + ' + fr('5', '2') + X2 + ' − 4x', '1', '4')), '부호를 바꾸어 적분한다.'],
            [J(S_ + ' =', fr('8', '3') + ' − ' + NB('(−' + fr('11', '6') + ')') + ' =', fr('27', '6') + ' =', fr('9', '2')), 'x = 4 를 넣으면 −' + fr('64', '3') + ' + 40 − 16 = ' + fr('8', '3') + ', x = 1 을 넣으면 −' + TH + ' + ' + fr('5', '2') + ' − 4 = −' + fr('11', '6') + ' 이다.']], a: fr('9', '2') },
        { k: 'rule', h: '포물선과 x축 사이의 넓이 검산', f: D6B6, ctl: { k: 'tabs', o: ['처음 자리', '왼쪽으로 옮김'], v: 0 },
          cap: function (v) { return ['포물선이 x축과 x = α, x = β 에서 만난다. ' + NB('(a &gt; 0 일 때의 그림)'), 'x축의 방향으로 −α 만큼 옮기면 원점과 점 (β − α, 0) 을 지난다. 넓이는 그대로다.'][v]; },
          box: ['a ≠ 0, α' + LT + 'β 일 때', '포물선 y = a(x − α)(x − β) 와 x축으로', '둘러싸인 부분의 넓이는', J(S_ + ' =', fr('|a|', '6') + '(β − α)<sup>3</sup>')],
          ex: ['y = ' + X2 + ' − 2x − 3 은 y = (x + 1)(x − 3) 이므로<br>' + J(S_ + ' =', fr('1', '6') + ' × {3 − (−1)}<sup>3</sup> =', fr('64', '6') + ' =', fr('32', '3'))],
          t: ['평행이동해도 넓이는 변하지 않으므로 원점을 지나도록 옮겨서 계산한다. β − α = p 라 하면 옮긴 포물선은 y = ax(x − p) 이고, 0 ≤ x ≤ p 에서 x(x − p) ≤ 0 이므로', [J(S_ + ' =', '|a|' + DI('0', 'p', '(px − ' + X2 + ')') + ' =', '|a|' + EV(fr('p', '2') + X2 + ' − ' + TH + X3, 0, 'p')), J(S_ + ' =', '|a|' + NB('(' + fr('p<sup>3</sup>', '2') + ' − ' + fr('p<sup>3</sup>', '3') + ')') + ' =', fr('|a|', '6') + 'p<sup>3</sup>')], '풀이에는 적분하는 과정을 쓰고, 이 식은 <em>검산</em>할 때 쓰자. 포물선과 x축으로 둘러싸인 부분이 아니면 쓸 수 없다.'] },
        { k: 'trap', h: '부호를 바꾸지 않는 실수', q: '곡선 y = ' + X2 + ' − 4 와 x축으로 둘러싸인 부분의 넓이를 구하시오.', f: D6B7, cap: '−2 ≤ x ≤ 2 에서 곡선이 x축 아래쪽에 있다.',
          bad: J('넓이는', DI('−2', '2', '(' + X2 + ' − 4)') + ' =', '−' + fr('32', '3') + ' 다.'), good: X2 + ' − 4 ≤ 0 이므로<br>' + J(S_ + ' =', DI('−2', '2', '(−' + X2 + ' + 4)') + ' =', fr('32', '3')),
          t: ['넓이는 음수가 될 수 없다. 답이 음수로 나왔다면 부호를 바꾸지 않은 것이다.', '나온 답에서 − 를 떼는 방법은 구간 전체에서 곡선이 x축 아래쪽에 있을 때만 맞다. 위쪽과 아래쪽이 섞여 있으면 구간을 나누어야 한다.'] }
      ] },
    // ───────── 3. 부호가 여러 번 바뀌는 곡선 ─────────
    { id: 'many', n: '부호가 여러 번 바뀌는 곡선', s: '부호가 바뀌는 곳마다 구간을 나눈다', ty: ['cubic', 'cubic3'], chk: ['C6.cubic'],
      gist: { f: D6C2, box: ['연속함수 y = f(x) 의 그래프가 x축과', 'x = α, β, γ ' + NB('(α' + LT + 'β' + LT + 'γ)') + ' 에서만 만나고', 'α ≤ x ≤ β 에서 f(x) ≥ 0, β ≤ x ≤ γ 에서 f(x) ≤ 0 이면', '곡선과 x축으로 둘러싸인 부분의 넓이는', S_ + ' = ' + NB(DI('α', 'β', 'f(x)') + ' +') + ' ' + NB(DI('β', 'γ', '{−f(x)}'))],
        t: ['삼차함수의 그래프는 x축과 서로 다른 세 점에서 만나면 위쪽과 아래쪽에 도형이 하나씩 생긴다. 교점에서 구간을 나누어 따로 적분한다.', '예를 들어 곡선 y = ' + X3 + ' − 4x 와 x축으로 둘러싸인 부분의 넓이는', [J(S_ + ' =', '4 + 4 =', '8')]] },
      cards: [
        { k: 'see', h: '교점을 지날 때 부호가 바뀐다', f: D6C1, ctl: { k: 'tabs', o: ['왼쪽', '오른쪽', '모두'], v: 0 },
          t0: ['곡선 y = ' + X3 + ' − 4x 는 ' + X3 + ' − 4x = x(x + 2)(x − 2) 이므로 x축과 x = −2, 0, 2 에서 만난다.'],
          cap: function (v) { return ['−2 ≤ x ≤ 0 에서는 곡선이 x축 위쪽에 있다.', '0 ≤ x ≤ 2 에서는 곡선이 x축 아래쪽에 있다.', '곡선과 x축으로 둘러싸인 부분은 도형 2개다.'][v]; },
          rh: ['구간', '정적분의 값과 넓이'], rows: [['−2 ≤ x ≤ 0', J(DI('−2', '0', '(' + X3 + ' − 4x)') + ' =', '4') + ', 넓이는 4'], ['0 ≤ x ≤ 2', J(DI('0', '2', '(' + X3 + ' − 4x)') + ' =', '−4') + ', 넓이는 4']],
          t: ['둘러싸인 부분의 넓이는 4 + 4 = 8 이다. −2 에서 2 까지 한꺼번에 정적분하면 4 − 4 = 0 이 되어 버린다.', '그래서 <em>부호가 바뀌는 교점마다</em> 구간을 나누어야 한다.'] },
        { k: 'rule', h: '교점에서 나누어 더한다', f: D6C2, cap: 'x축 위쪽의 넓이가 ' + S1 + ', 아래쪽의 넓이가 ' + S2 + ' 다.',
          box: ['연속함수 y = f(x) 의 그래프가 x축과', 'x = α, β, γ ' + NB('(α' + LT + 'β' + LT + 'γ)') + ' 에서만 만나고', 'α ≤ x ≤ β 에서 f(x) ≥ 0, β ≤ x ≤ γ 에서 f(x) ≤ 0 이면', '곡선과 x축으로 둘러싸인 부분의 넓이는', S_ + ' = ' + NB(DI('α', 'β', 'f(x)') + ' +') + ' ' + NB(DI('β', 'γ', '{−f(x)}'))],
          ex: ['y = ' + X3 + ' − 4x 이면 ' + NB('α = −2, β = 0, γ = 2') + ' 이고<br>' + J(S_ + ' =', '4 + 4 =', '8')],
          t: ['순서를 바꾸면 실수하기 쉽다. <em>인수분해하여 교점을 모두</em> 찾고, 구간마다 부호를 정한 다음 적분하자.', '구간의 부호는 그 구간 안의 수를 하나 넣어 보면 알 수 있다. f(x) = ' + X3 + ' − 4x 에서 f(1) = −3 이므로 0 ≤ x ≤ 2 에서 f(x) ≤ 0 이다.'] },
        { k: 'walk', h: '교점이 3개인 곡선', q: '곡선 y = 2' + X3 + ' − 2x 와 x축으로 둘러싸인 부분의 넓이를 구하시오.',
          steps: [[J('2' + X3 + ' − 2x =', '2x(x + 1)(x − 1) =', '0'), 'x축과 만나는 점의 x좌표는 −1, 0, 1 이다.', D6C3],
            ['−1 ≤ x ≤ 0 에서 2' + X3 + ' − 2x ≥ 0<br>0 ≤ x ≤ 1 에서 2' + X3 + ' − 2x ≤ 0', '왼쪽 도형은 x축 위쪽에, 오른쪽 도형은 아래쪽에 있다.'],
            [J(DI('−1', '0', '(2' + X3 + ' − 2x)') + ' =', EV(HF + X4 + ' − ' + X2, '−1', '0') + ' =', '0 − ' + NB('(' + HF + ' − 1)') + ' =', HF), 'x축 위쪽은 그대로 적분한다.'],
            [J(DI('0', '1', '(−2' + X3 + ' + 2x)') + ' =', EV('−' + HF + X4 + ' + ' + X2, '0', '1') + ' =', '−' + HF + ' + 1 =', HF), 'x축 아래쪽은 부호를 바꾸어 적분한다.'],
            [J(S_ + ' =', HF + ' + ' + HF + ' =', '1'), '그래프가 원점에 대하여 대칭이므로 두 넓이가 같다.']], a: '1' },
        { k: 'walk', h: '두 부분의 넓이가 다를 때', q: '곡선 y = ' + X3 + ' − ' + X2 + ' − 2x 와 x축으로 둘러싸인 부분의 넓이를 구하시오.',
          steps: [[J(X3 + ' − ' + X2 + ' − 2x =', 'x(x + 1)(x − 2) =', '0'), 'x축과 만나는 점의 x좌표는 −1, 0, 2 다.', D6C4],
            ['−1 ≤ x ≤ 0 에서 y ≥ 0<br>0 ≤ x ≤ 2 에서 y ≤ 0', 'x = 1 을 넣으면 1 − 1 − 2 = −2 이므로 오른쪽 구간에서는 음수다.'],
            [J(DI('−1', '0', '(' + X3 + ' − ' + X2 + ' − 2x)') + ' =', EV(QT + X4 + ' − ' + TH + X3 + ' − ' + X2, '−1', '0') + ' =', fr('5', '12')), 'x = −1 을 넣으면 ' + QT + ' + ' + TH + ' − 1 = −' + fr('5', '12') + ' 다. 0 에서 이 값을 뺀다.'],
            [J(DI('0', '2', '(−' + X3 + ' + ' + X2 + ' + 2x)') + ' =', EV('−' + QT + X4 + ' + ' + TH + X3 + ' + ' + X2, '0', '2') + ' =', fr('8', '3')), 'x = 2 를 넣으면 −4 + ' + fr('8', '3') + ' + 4 = ' + fr('8', '3') + ' 이다.'],
            [J(S_ + ' =', fr('5', '12') + ' + ' + fr('8', '3') + ' =', fr('37', '12')), '두 넓이를 더한다.']], a: fr('37', '12') },
        { k: 'walk', h: 'x축에 접하는 곡선', q: '곡선 y = ' + X3 + ' − 3' + X2 + ' 과 x축으로 둘러싸인 부분의 넓이를 구하시오.',
          steps: [[J(X3 + ' − 3' + X2 + ' =', X2 + '(x − 3) =', '0'), 'x = 0 은 중근이다. 곡선은 원점에서 x축에 접하고, x = 3 에서 x축과 만난다.', D6C5],
            ['0 ≤ x ≤ 3 에서 ' + X2 + '(x − 3) ≤ 0', X2 + ' ≥ 0 이고 x − 3 ≤ 0 이다. 접하는 점 x = 0 의 양쪽에서는 부호가 바뀌지 않는다.'],
            [S_ + ' = ' + DI('0', '3', '(−' + X3 + ' + 3' + X2 + ')'), '둘러싸인 부분이 하나이므로 구간을 나누지 않는다.'],
            [J(S_ + ' =', EV('−' + QT + X4 + ' + ' + X3, '0', '3') + ' =', '−' + fr('81', '4') + ' + 27 =', fr('27', '4')), 'x = 0 을 넣은 값은 0 이다.']], a: fr('27', '4') },
        { k: 'walk', h: '도함수에서 곡선을 찾아 넓이 구하기', q: '함수 f(x) 에 대하여 f′(x) = 3' + X2 + ' + 4x − 4 이고 f(2) = 0 이다. 곡선 y = f(x) 와 x축으로 둘러싸인 부분의 넓이를 구하시오.',
          steps: [[J('f(x) =', IN('(3' + X2 + ' + 4x − 4)') + ' =', X3 + ' + 2' + X2 + ' − 4x + C'), 'f(x) 는 f′(x) 의 한 부정적분이다. ' + CC],
            ['f(2) = 8 + C = 0 에서 C = −8', '8 + 8 − 8 + C = 8 + C 다.'],
            [J('f(x) =', X3 + ' + 2' + X2 + ' − 4x − 8 =', '(x + 2)<sup>2</sup>(x − 2)'), X2 + '(x + 2) − 4(x + 2) 로 묶어 인수분해한다. 곡선은 x = −2 에서 x축에 접하고 x = 2 에서 x축과 만난다.', D6C6],
            [J(S_ + ' =', DI('−2', '2', '(−' + X3 + ' − 2' + X2 + ' + 4x + 8)') + ' =', '2' + DI('0', '2', '(−2' + X2 + ' + 8)')), '−2 ≤ x ≤ 2 에서 f(x) ≤ 0 이다. 구간이 원점에 대하여 대칭이므로 −' + X3 + ', 4x 의 정적분은 0 이고, −2' + X2 + ' + 8 의 정적분은 0 에서 2 까지의 2배다.'],
            [J(S_ + ' =', '2' + EV('−' + fr('2', '3') + X3 + ' + 8x', '0', '2') + ' =', '2' + NB('(−' + fr('16', '3') + ' + 16)') + ' =', fr('64', '3')), '−' + fr('16', '3') + ' + 16 = ' + fr('32', '3') + ' 다.']], a: fr('64', '3') },
        { k: 'trap', h: '교점을 하나 잃어버리는 실수', q: '곡선 y = ' + X3 + ' − x 와 x축으로 둘러싸인 부분의 넓이를 구하시오.', f: D6C7, cap: '곡선은 x축과 x = −1, 0, 1 에서 만난다.',
          bad: X3 + ' = x 의 양변을 x 로 나누면 ' + X2 + ' = 1 이므로 교점은 x = −1, 1 뿐이다. ' + NB(DI('−1', '1', '(' + X3 + ' − x)') + ' = 0 이다.'),
          good: 'x(x + 1)(x − 1) = 0 에서 교점은 ' + NB('x = −1, 0, 1 이다.') + '<br>' + J(S_ + ' =', QT + ' + ' + QT + ' =', HF),
          t: ['x = 0 일 수도 있으므로 양변을 x 로 나누면 안 된다. x = 0 이라는 근이 사라진다.', '방정식은 한쪽으로 모아 <em>인수분해</em>해서 푼다. 그래야 부호가 바뀌는 곳을 빠뜨리지 않는다.'] }
      ] },
    // ───────── 4. 두 곡선 사이의 넓이 ─────────
    { id: 'two', n: '두 곡선 사이의 넓이', s: '위쪽 함수에서 아래쪽 함수를 빼어 적분한다', ty: ['between', 'two', 'twoa', 'tanarea'], chk: ['C6.between', 'C6.two'],
      gist: { f: D6D3, box: ['f(x), g(x) 가 닫힌구간 [a, b] 에서 연속이고 f(x) ≥ g(x) 일 때', '두 곡선 y = f(x), y = g(x) 와 ' + NB('두 직선 x = a, x = b 로'), '둘러싸인 도형의 넓이는', S_ + ' = ' + DI('a', 'b', '{f(x) − g(x)}')],
        t: ['세로 직선이 주어지지 않으면 <em>두 곡선의 교점</em>이 적분 구간의 끝이다. f(x) = g(x) 를 풀어 구한다.', '예를 들어 곡선 y = ' + X2 + ' 과 직선 y = x + 2 는 x = −1, 2 에서 만나고, 그 사이에서 직선이 위쪽에 있다.', [J(S_ + ' =', DI('−1', '2', '(x + 2 − ' + X2 + ')') + ' =', fr('9', '2'))]] },
      cards: [
        { k: 'see', h: '두 곡선 사이의 세로 길이', f: D6D1, ctl: { k: 'tabs', o: ['x = −1', 'x = 0', 'x = 1', 'x = 2'], v: 1 },
          t0: ['직선 y = x + 2 와 곡선 y = ' + X2 + ' 사이의 세로 길이를 x 의 값마다 재어 보자.'],
          cap: function (v) { return ['x = −1 에서 두 함숫값이 1 로 같다. 직선과 곡선이 만나는 점이다.', 'x = 0 에서 세로 길이는 2 − 0 = 2 다.', 'x = 1 에서 세로 길이는 3 − 1 = 2 다.', 'x = 2 에서 두 함숫값이 4 로 같다. 직선과 곡선이 만나는 점이다.'][v]; },
          t: ['두 교점 사이에서는 직선이 위쪽에 있으므로 세로 길이는 (위쪽 함숫값) − (아래쪽 함숫값), 곧', ['(x + 2) − ' + X2], '곡선과 x축 사이의 넓이를 구할 때 세로 길이 f(x) 를 적분했듯이, 두 곡선 사이의 넓이는 <em>이 세로 길이를 적분</em>하여 구한다.', [J(DI('−1', '2', '(x + 2 − ' + X2 + ')') + ' =', fr('10', '3') + ' − ' + NB('(−' + fr('7', '6') + ')') + ' =', fr('9', '2'))]] },
        { k: 'see', h: '함께 위로 옮겨도 넓이는 같다', f: D6D2, ctl: { k: 'tabs', o: ['처음 자리', '위로 2만큼'], v: 0 },
          t0: ['직선 y = x 와 곡선 y = ' + X2 + ' − 2 로 둘러싸인 부분은 일부가 x축 아래쪽에 있다. 둘 다 위로 2 만큼 옮겨 보자.'],
          cap: function (v) { return ['처음 자리: y = x, y = ' + X2 + ' − 2', '위로 2 만큼 옮긴 자리: y = x + 2, y = ' + X2][v]; },
          t: ['두 곡선을 함께 위로 옮기면 모양이 그대로이므로 넓이도 그대로다. 식에서도 옮긴 만큼이 서로 지워진다.', [J('(x + 2) − ' + X2 + ' =', 'x − (' + X2 + ' − 2)')], '그래서 두 곡선 사이의 넓이를 구할 때는 <em>x축 아래쪽인지 따질 필요가 없다</em>. 어느 곡선이 위쪽인지만 보면 된다.'] },
        { k: 'rule', h: '두 곡선 사이의 넓이', f: D6D3, cap: '초록색 화살표의 길이가 두 함숫값의 차 f(x) − g(x) 다.',
          box: ['두 함수 f(x), g(x) 가 닫힌구간 [a, b] 에서 연속일 때', '두 곡선 y = f(x), y = g(x) 와 ' + NB('두 직선 x = a, x = b 로'), '둘러싸인 도형의 넓이 ' + S_ + ' 는', S_ + ' = ' + DI('a', 'b', '|f(x) − g(x)|')],
          ex: ['f(x) = x + 2, g(x) = ' + X2 + ' 이면 [−1, 2] 에서 f(x) ≥ g(x) 이므로<br>' + J(S_ + ' =', DI('−1', '2', '(x + 2 − ' + X2 + ')') + ' =', fr('9', '2'))],
          t: ['넓이를 구하는 차례는 이렇다.', [NO('①') + NB('f(x) = g(x) 를') + ' 풀어 교점의 x좌표를 구한다.', NO('②') + '그 사이에서 어느 곡선이 위쪽인지 본다.', NO('③') + '(위쪽 식) − (아래쪽 식)을 적분한다.'], 'x축은 직선 y = 0 이므로, 곡선과 x축 사이의 넓이는 g(x) = 0 인 경우다.'] },
        { k: 'walk', h: '곡선과 직선 사이', q: '곡선 y = ' + X2 + ' 과 직선 y = 2x + 3 으로 둘러싸인 부분의 넓이를 구하시오.',
          steps: [[X2 + ' = 2x + 3 에서 (x + 1)(x − 3) = 0', X2 + ' − 2x − 3 = 0 으로 고쳐 푼다. 교점의 x좌표는 −1, 3 이다.', D6D4],
            ['−1 ≤ x ≤ 3 에서 2x + 3 ≥ ' + X2, 'x = 0 을 넣으면 3 과 0 이므로 직선이 위쪽에 있다.'],
            [J(S_ + ' =', DI('−1', '3', '(2x + 3 − ' + X2 + ')') + ' =', EV(X2 + ' + 3x − ' + TH + X3, '−1', '3')), '위쪽 식에서 아래쪽 식을 뺀다.'],
            [J(S_ + ' =', '9 − ' + NB('(−' + fr('5', '3') + ')') + ' =', fr('32', '3')), 'x = 3 을 넣으면 9 + 9 − 9 = 9, x = −1 을 넣으면 1 − 3 + ' + TH + ' = −' + fr('5', '3') + ' 다.']], a: fr('32', '3') },
        { k: 'walk', h: '포물선과 포물선 사이', q: '두 곡선 y = ' + X2 + ' − 4x + 3, y = −' + X2 + ' + 2x + 3 으로 둘러싸인 부분의 넓이를 구하시오.',
          steps: [[X2 + ' − 4x + 3 = −' + X2 + ' + 2x + 3', '두 식을 같다고 놓는다.'],
            ['2' + X2 + ' − 6x = 0 에서 2x(x − 3) = 0', '교점의 x좌표는 0, 3 이다.', D6D5],
            ['0 ≤ x ≤ 3 에서 −' + X2 + ' + 2x + 3 ≥ ' + X2 + ' − 4x + 3', 'x = 1 을 넣으면 4 와 0 이므로 위로 볼록한 포물선이 위쪽에 있다.'],
            [J('(−' + X2 + ' + 2x + 3) − (' + X2 + ' − 4x + 3) =', '−2' + X2 + ' + 6x'), '위쪽 식에서 아래쪽 식을 뺀다. 아래쪽 식은 괄호로 묶어서 뺀다.'],
            [J(S_ + ' =', DI('0', '3', '(−2' + X2 + ' + 6x)') + ' =', EV('−' + fr('2', '3') + X3 + ' + 3' + X2, '0', '3') + ' =', '−18 + 27 =', '9'), 'x축보다 아래로 내려간 부분이 있어도 따로 나누지 않는다.']], a: '9' },
        { k: 'walk', h: '세로 직선이 주어졌을 때', q: '두 곡선 y = 2' + X2 + ' + 1, y = −' + X2 + ' − 1 과 두 직선 x = 0, x = 2 로 둘러싸인 부분의 넓이를 구하시오.',
          steps: [['0 ≤ x ≤ 2 에서 2' + X2 + ' + 1 &gt; −' + X2 + ' − 1', '한쪽은 늘 양수이고 다른 쪽은 늘 음수이므로 두 곡선은 만나지 않는다. 적분 구간은 0 에서 2 까지다.', D6D6],
            [J(S_ + ' =', DI('0', '2', '{(2' + X2 + ' + 1) − (−' + X2 + ' − 1)}') + ' =', DI('0', '2', '(3' + X2 + ' + 2)')), '음수가 든 식을 뺄 때 부호에 주의한다.'],
            [J(S_ + ' =', EV(X3 + ' + 2x', '0', '2') + ' =', '8 + 4 =', '12'), 'x = 0 을 넣은 값은 0 이다.']], a: '12' },
        { k: 'walk', h: '곡선과 접선으로 둘러싸인 부분', q: '곡선 y = ' + X2 + ' 과 이 곡선 위의 점 (2, 4) 에서의 접선 및 y축으로 둘러싸인 부분의 넓이를 구하시오.',
          steps: [['y′ = 2x 에서 접선의 기울기는 4', 'x = 2 에서의 미분계수가 접선의 기울기다.'],
            ['접선의 방정식은 y = 4x − 4', 'y − 4 = 4(x − 2) 를 정리한다. y축은 직선 x = 0 이므로 적분 구간은 0 에서 2 까지다.', D6D7],
            [J(S_ + ' =', DI('0', '2', '{' + X2 + ' − (4x − 4)}') + ' =', EV(TH + X3 + ' − 2' + X2 + ' + 4x', '0', '2')), X2 + ' − 4x + 4 = (x − 2)<sup>2</sup> ≥ 0 이므로 곡선이 접선보다 위쪽에 있다.'],
            [J(S_ + ' =', fr('8', '3') + ' − 8 + 8 =', fr('8', '3')), 'x = 0 을 넣은 값은 0 이다.']], a: fr('8', '3') },
        { k: 'trap', h: '빼는 차례를 바꾸는 실수', q: '곡선 y = ' + X2 + ' 과 직선 y = x 로 둘러싸인 부분의 넓이를 구하시오.', f: D6D8, cap: '0 ≤ x ≤ 1 에서 직선 y = x 가 위쪽에 있다.',
          bad: J('넓이는', DI('0', '1', '(' + X2 + ' − x)') + ' =', '−' + fr('1', '6') + ' 이다.'), good: '0 ≤ x ≤ 1 에서 x ≥ ' + X2 + ' 이므로<br>' + J(S_ + ' =', DI('0', '1', '(x − ' + X2 + ')') + ' =', HF + ' − ' + TH + ' =', fr('1', '6')),
          t: ['이차함수라고 늘 위쪽에 있는 것은 아니다. ' + HF + ' 을 넣어 보면 x 는 ' + HF + ', ' + X2 + ' 은 ' + QT + ' 이므로 직선이 위쪽이다.', '구간 안의 수를 하나 넣어 보고 <em>큰 쪽에서 작은 쪽을</em> 빼자.'] }
      ] },
    // ───────── 5. 위아래가 바뀌는 두 곡선 ─────────
    { id: 'swap', n: '위아래가 바뀌는 두 곡선', s: '교점마다 어느 쪽이 위인지 다시 본다', ty: ['linex'], chk: [],
      gist: { f: D6E2, box: ['연속인 두 함수 f(x), g(x) 의 그래프가', 'x = a, c, b ' + NB('(a' + LT + 'c' + LT + 'b)') + ' 에서만 만나고', 'a ≤ x ≤ c 에서 f(x) ≥ g(x), c ≤ x ≤ b 에서 f(x) ≤ g(x) 이면', '두 곡선으로 둘러싸인 부분의 넓이는', S_ + ' = ' + NB(DI('a', 'c', '{f(x) − g(x)}') + ' +') + ' ' + NB(DI('c', 'b', '{g(x) − f(x)}'))],
        t: ['교점을 지나면서 위쪽 곡선이 바뀌면 구간을 나누고, 구간마다 위쪽 식에서 아래쪽 식을 뺀다.', '예를 들어 곡선 y = ' + X3 + ' 과 직선 y = x 로 둘러싸인 부분은 x = 0 에서 나누어 구한다.', [J(S_ + ' =', QT + ' + ' + QT + ' =', HF)]] },
      cards: [
        { k: 'see', h: '교점을 지나면 위아래가 바뀐다', f: D6E1, ctl: { k: 'tabs', o: ['왼쪽', '오른쪽'], v: 0 },
          t0: [X3 + ' = x 를 풀면 x(x + 1)(x − 1) = 0 이므로, 곡선 y = ' + X3 + ' 과 직선 y = x 는 ' + NB('x = −1, 0, 1 에서') + ' 만난다.'],
          cap: function (v) { return ['−1 ≤ x ≤ 0 에서는 곡선 y = ' + X3 + ' 이 위쪽에 있다.', '0 ≤ x ≤ 1 에서는 직선 y = x 가 위쪽에 있다.'][v]; },
          rh: ['x 의 값', X3 + ' 과 x 의 크기'], rows: [['−' + HF, '−' + fr('1', '8') + ' &gt; −' + HF + ' 이므로 y = ' + X3 + ' 이 위쪽'], [HF, fr('1', '8') + ' &lt; ' + HF + ' 이므로 y = x 가 위쪽']],
          t: ['두 곡선이 세 점에서 만나면 둘러싸인 부분도 2개다. 도형마다 <em>위쪽 곡선이 다르므로</em> 식을 따로 세운다.', [DI('−1', '0', '(' + X3 + ' − x)') + ' = ' + QT, DI('0', '1', '(x − ' + X3 + ')') + ' = ' + QT], '넓이의 합은 ' + QT + ' + ' + QT + ' = ' + HF + ' 이다.'] },
        { k: 'rule', h: '구간마다 위에서 아래를 뺀다', f: D6E2, cap: 'a 와 c 사이에서는 y = f(x) 가, c 와 b 사이에서는 y = g(x) 가 위쪽에 있다.',
          box: ['연속인 두 함수 f(x), g(x) 의 그래프가', 'x = a, c, b ' + NB('(a' + LT + 'c' + LT + 'b)') + ' 에서만 만나고', 'a ≤ x ≤ c 에서 f(x) ≥ g(x), c ≤ x ≤ b 에서 f(x) ≤ g(x) 이면', '두 곡선으로 둘러싸인 부분의 넓이는', S_ + ' = ' + NB(DI('a', 'c', '{f(x) − g(x)}') + ' +') + ' ' + NB(DI('c', 'b', '{g(x) − f(x)}'))],
          ex: ['f(x) = ' + X3 + ', g(x) = x 이면 ' + NB('a = −1, c = 0, b = 1') + ' 이고<br>' + J(S_ + ' =', QT + ' + ' + QT + ' =', HF)],
          t: ['두 식을 하나로 쓰면 ' + S_ + ' = ' + DI('a', 'b', '|f(x) − g(x)|') + ' 다. 절댓값 기호를 없애려고 구간을 나누는 것이다.', 'f(x) − g(x) 를 하나의 함수로 보면, 그 그래프와 x축 사이의 넓이를 구하는 것과 같다.'] },
        { k: 'walk', h: '삼차함수의 그래프와 직선', q: '곡선 y = ' + X3 + ' − 3x 와 직선 y = x 로 둘러싸인 부분의 넓이를 구하시오.',
          steps: [[X3 + ' − 3x = x 에서 ' + X3 + ' − 4x = 0', 'x(x + 2)(x − 2) = 0 이므로 교점의 x좌표는 −2, 0, 2 다.', D6E3A],
            ['−2 ≤ x ≤ 0 에서 ' + X3 + ' − 3x ≥ x<br>0 ≤ x ≤ 2 에서 ' + X3 + ' − 3x ≤ x', 'x = −1 을 넣으면 2 와 −1, x = 1 을 넣으면 −2 와 1 이다.'],
            [S_ + ' = ' + NB(DI('−2', '0', '(' + X3 + ' − 4x)') + ' +') + ' ' + NB(DI('0', '2', '(−' + X3 + ' + 4x)')), '구간마다 위쪽 식에서 아래쪽 식을 빼고 정리한다.'],
            [J(S_ + ' =', EV(QT + X4 + ' − 2' + X2, '−2', '0') + ' + ' + EV('−' + QT + X4 + ' + 2' + X2, '0', '2')), '두 정적분을 따로 계산한다.'],
            [J(S_ + ' =', '4 + 4 =', '8'), '앞의 값은 0 − (4 − 8) = 4, 뒤의 값은 (−4 + 8) − 0 = 4 다.', D6E3B]], a: '8' },
        { k: 'walk', h: '삼차함수와 이차함수의 그래프', q: '두 곡선 y = ' + X3 + ' − 2' + X2 + ', y = ' + X2 + ' − 2x 로 둘러싸인 부분의 넓이를 구하시오.',
          steps: [[J('(' + X3 + ' − 2' + X2 + ') − (' + X2 + ' − 2x) =', X3 + ' − 3' + X2 + ' + 2x =', 'x(x − 1)(x − 2)'), '두 식의 차를 먼저 구해 인수분해한다. 교점의 x좌표는 0, 1, 2 다.', D6E4],
            ['0 ≤ x ≤ 1 에서 x(x − 1)(x − 2) ≥ 0<br>1 ≤ x ≤ 2 에서 x(x − 1)(x − 2) ≤ 0', '차가 0 이상이면 ' + NB('y = ' + X3 + ' − 2' + X2 + ' 이') + ' 위쪽이고, 0 이하이면 ' + NB('y = ' + X2 + ' − 2x 가') + ' 위쪽이다.'],
            [J(DI('0', '1', '(' + X3 + ' − 3' + X2 + ' + 2x)') + ' =', EV(QT + X4 + ' − ' + X3 + ' + ' + X2, '0', '1') + ' =', QT), 'x = 1 을 넣으면 ' + QT + ' − 1 + 1 = ' + QT + ' 이다.'],
            [J(DI('1', '2', '(−' + X3 + ' + 3' + X2 + ' − 2x)') + ' =', EV('−' + QT + X4 + ' + ' + X3 + ' − ' + X2, '1', '2') + ' =', QT), 'x = 2 를 넣으면 −4 + 8 − 4 = 0, x = 1 을 넣으면 −' + QT + ' 이다. 0 에서 −' + QT + ' 을 뺀다.'],
            [J(S_ + ' =', QT + ' + ' + QT + ' =', HF), '두 넓이를 더한다.']], a: HF },
        { k: 'walk', h: '삼차함수의 그래프와 접선', q: '곡선 y = ' + X3 + ' 과 이 곡선 위의 점 (1, 1) 에서의 접선으로 둘러싸인 부분의 넓이를 구하시오.',
          steps: [['y′ = 3' + X2 + ' 에서 접선의 기울기는 3, 접선의 방정식은 y = 3x − 2', 'y − 1 = 3(x − 1) 을 정리한다.'],
            [J(X3 + ' − (3x − 2) =', X3 + ' − 3x + 2 =', '(x − 1)<sup>2</sup>(x + 2)'), 'x = 1 에서 접하므로 (x − 1)<sup>2</sup> 이 인수다. 다른 교점의 x좌표는 −2 다.', D6E5],
            ['−2 ≤ x ≤ 1 에서 (x − 1)<sup>2</sup>(x + 2) ≥ 0', '곡선이 접선보다 위쪽에 있다. 접하는 점에서는 위아래가 바뀌지 않는다.'],
            [J(S_ + ' =', DI('−2', '1', '(' + X3 + ' − 3x + 2)') + ' =', EV(QT + X4 + ' − ' + fr('3', '2') + X2 + ' + 2x', '−2', '1')), '구간을 나누지 않고 한 번에 적분한다.'],
            [J(S_ + ' =', fr('3', '4') + ' − (−6) =', fr('27', '4')), 'x = 1 을 넣으면 ' + QT + ' − ' + fr('3', '2') + ' + 2 = ' + fr('3', '4') + ', x = −2 를 넣으면 4 − 6 − 4 = −6 이다.']], a: fr('27', '4') },
        { k: 'trap', h: '양 끝의 교점만 쓰는 실수', q: '곡선 y = 2' + X3 + ' 과 직선 y = 2x 로 둘러싸인 부분의 넓이를 구하시오.', f: D6E6, cap: 'x = −1, 0, 1 에서 만나고, x = 0 을 지나면서 위아래가 바뀐다.',
          bad: '양 끝의 교점이 −1, 1 이므로 넓이는 ' + NB(DI('−1', '1', '(2x − 2' + X3 + ')') + ' = 0 이다.'), good: S_ + ' = ' + NB(DI('−1', '0', '(2' + X3 + ' − 2x)') + ' +') + ' ' + J(DI('0', '1', '(2x − 2' + X3 + ')') + ' =', HF + ' + ' + HF + ' =', '1'),
          t: ['가운데 교점 x = 0 을 빼놓으면 왼쪽 도형은 음수로, 오른쪽 도형은 양수로 계산되어 서로 지워진다.', '교점이 3개이면 <em>가운데 교점에서 구간을 나눈다</em>.'] }
      ] },
    // ───────── 6. 두 넓이가 같을 조건 ─────────
    { id: 'eqar', n: '두 넓이가 같을 조건', s: '위쪽과 아래쪽의 넓이가 같으면 정적분은 0이다', ty: ['eqarea', 'eqcub'], chk: ['C6.eqarea'],
      gist: { f: D6F2, box: ['f(x) 가 닫힌구간 [a, b] 에서 연속이고', '곡선 y = f(x) 와 x축 및 ' + NB('두 직선 x = a, x = b 로') + ' 둘러싸인', '부분에서 x축 위쪽의 넓이 ' + S1 + ' 과 아래쪽의 넓이 ' + S2 + ' 가 같으면', J(DI('a', 'b', 'f(x)') + ' =', S1 + ' − ' + S2 + ' =', '0')],
        t: ['넓이를 하나씩 구하지 않고 <em>정적분 하나를 0 으로</em> 놓고 푼다.', '예를 들어 곡선 y = ' + X2 + ' − 4x 와 x축으로 둘러싸인 부분, 그리고 이 곡선과 x축 및 직선 x = k (k &gt; 4) 로 둘러싸인 부분의 넓이가 같으면', [J(DI('0', 'k', '(' + X2 + ' − 4x)') + ' =', TH + 'k<sup>3</sup> − 2k<sup>2</sup> =', '0'), 'k = 6']] },
      cards: [
        { k: 'see', h: '두 넓이가 같아지는 순간', f: D6F1, ctl: { k: 'tabs', o: ['k = 2', 'k = 2.5', 'k = 3'], v: 0 },
          t0: ['곡선 y = 3' + X2 + ' − 6x 와 x축으로 둘러싸인 부분의 넓이는 4 다. 직선 x = k 를 x = 2 에서 오른쪽으로 옮기면 x축 위쪽에도 도형이 생긴다.'],
          cap: function (v) { return ['k = 2 이면 위쪽 도형이 아직 없다.', 'k = 2.5 이면 위쪽의 넓이는 0.875 다. 아래쪽의 넓이 4 보다 작다.', 'k = 3 이면 위쪽의 넓이도 4 다. 두 넓이가 같다.'][v]; },
          rh: ['k 의 값', '0 에서 k 까지의 정적분'], rows: [['2', J(DI('0', '2', '(3' + X2 + ' − 6x)') + ' =', '−4')], ['2.5', J('−4 + 0.875 =', '−3.125')], ['3', '−4 + 4 = 0']],
          t: ['x축 아래쪽은 음수로, 위쪽은 양수로 더해진다. 그래서 두 넓이가 같아지는 순간 <em>정적분의 값이 0</em> 이 된다.'] },
        { k: 'rule', h: '넓이가 같으면 정적분은 0', f: D6F2, cap: 'x축 위쪽의 넓이가 ' + S1 + ', 아래쪽의 넓이가 ' + S2 + ' 다.',
          box: ['f(x) 가 닫힌구간 [a, b] 에서 연속일 때', '곡선 y = f(x) 와 x축 및 ' + NB('두 직선 x = a, x = b 로') + ' 둘러싸인', '부분에서 x축 위쪽의 넓이를 ' + S1 + ', 아래쪽의 넓이를 ' + S2 + ' 라 하면', DI('a', 'b', 'f(x)') + ' = ' + S1 + ' − ' + S2, S1 + ' = ' + S2 + ' 이면 ' + NB(DI('a', 'b', 'f(x)') + ' = 0')],
          ex: ['f(x) = 3' + X2 + ' − 6x 이고 구간이 [0, 3] 이면 ' + NB(S1 + ' = 4, ' + S2 + ' = 4') + ' 이고<br>' + J(DI('0', '3', '(3' + X2 + ' − 6x)') + ' =', EV(X3 + ' − 3' + X2, '0', '3') + ' =', '0')],
          t: ['넓이를 2개 구해 서로 같다고 놓아도 되지만, 정적분 하나를 0 으로 놓는 편이 간단하다.', '두 곡선 사이의 두 부분의 넓이가 같을 때도 마찬가지다. 두 함수의 차 f(x) − g(x) 를 구간 전체에서 정적분하면 0 이 된다.'] },
        { k: 'walk', h: '세로 직선의 자리 구하기', q: '곡선 y = ' + X2 + ' − 4x 와 x축으로 둘러싸인 부분의 넓이를 ' + S1 + ', 이 곡선과 x축 및 직선 x = k 로 둘러싸인 부분의 넓이를 ' + S2 + ' 라 하자. ' + S1 + ' = ' + S2 + ' 일 때, 4 보다 큰 상수 k 의 값을 구하시오.',
          steps: [[X2 + ' − 4x = 0 에서 x = 0 또는 x = 4', '0 ≤ x ≤ 4 에서는 x축 아래쪽, 4 ≤ x ≤ k 에서는 x축 위쪽에 있다.', D6F3],
            [J(DI('0', 'k', '(' + X2 + ' − 4x)') + ' =', '−' + S1 + ' + ' + S2 + ' =', '0'), '두 넓이가 같으므로 0 에서 k 까지의 정적분의 값이 0 이다.'],
            [J(EV(TH + X3 + ' − 2' + X2, '0', 'k') + ' =', TH + 'k<sup>3</sup> − 2k<sup>2</sup> =', '0'), 'k 에 대한 방정식을 얻는다.'],
            ['k<sup>2</sup>(k − 6) = 0 에서 k = 6', '양변에 3 을 곱해 인수분해한다. k &gt; 4 이므로 k = 0 은 답이 아니다.']], a: '6' },
        { k: 'walk', h: '삼차함수의 그래프가 만드는 두 부분', q: '0' + LT + 'a' + LT + '4 일 때, 곡선 y = x(x − a)(x − 4) 와 x축으로 둘러싸인 두 부분의 넓이가 같다. 상수 a 의 값을 구하시오.',
          steps: [['f(x) = x(x − a)(x − 4) 라 하면 x축과 ' + NB('x = 0, a, 4 에서') + ' 만난다.', '0 ≤ x ≤ a 에서는 x축 위쪽, a ≤ x ≤ 4 에서는 x축 아래쪽에 있다.', D6F4],
            [DI('0', '4', 'x(x − a)(x − 4)') + ' = 0', '두 부분의 넓이가 같으므로 0 에서 4 까지의 정적분의 값이 0 이다.'],
            [J('x(x − a)(x − 4) =', X3 + ' − (a + 4)' + X2 + ' + 4ax'), 'x 에 대한 식으로 전개한다. a 는 상수다.'],
            [J(EV(QT + X4 + ' − ' + fr('a + 4', '3') + X3 + ' + 2a' + X2, '0', '4') + ' =', '64 − ' + fr('64(a + 4)', '3') + ' + 32a =', '0'), 'x = 4 를 넣는다. x = 0 을 넣은 값은 0 이다.'],
            ['32a − 64 = 0 에서 a = 2', '양변에 3 을 곱하면 192 − 64a − 256 + 96a = 0 이다. a = 2 는 0' + LT + 'a' + LT + '4 를 만족시킨다.']], a: '2' },
        { k: 'walk', h: '가로 직선의 자리 구하기', q: '그림과 같이 곡선 y = ' + X2 + ' (x ≥ 0) 과 y축 및 직선 y = k 로 둘러싸인 부분의 넓이를 A, 이 곡선과 두 직선 y = k, x = 3 으로 둘러싸인 부분의 넓이를 B 라 하자. A = B 일 때, 상수 k 의 값을 구하시오. ' + NB('(단, 0' + LT + 'k' + LT + '9)'), f: D6F5,
          steps: [[DI('0', '3', '(' + X2 + ' − k)') + ' = −A + B', '곡선이 직선 y = k 보다 아래쪽인 부분은 음수로, 위쪽인 부분은 양수로 더해진다.'],
            [DI('0', '3', '(' + X2 + ' − k)') + ' = 0', 'A = B 이므로 정적분의 값이 0 이다.'],
            [J(EV(TH + X3 + ' − kx', '0', '3') + ' =', '9 − 3k =', '0'), '곡선과 직선의 교점을 구하지 않아도 된다.'],
            ['k = 3', '0' + LT + 'k' + LT + '9 를 만족시킨다.']], a: '3' },
        { k: 'trap', h: '정적분끼리 같다고 놓는 실수', q: '곡선 y = 3' + X2 + ' − 6x 와 x축으로 둘러싸인 부분의 넓이를 ' + S1 + ', 이 곡선과 x축 및 직선 x = k 로 둘러싸인 부분의 넓이를 ' + S2 + ' 라 하자. ' + S1 + ' = ' + S2 + ' 일 때, 2 보다 큰 상수 k 의 값을 구하시오.', f: D6F1(2), cap: '−4 와 4 가 더해져 0 에서 3 까지의 정적분의 값이 0 이 된다.',
          bad: S1 + ' = ' + S2 + ' 이므로 ' + J(DI('0', '2', '(3' + X2 + ' − 6x)') + ' =', DI('2', 'k', '(3' + X2 + ' − 6x)') + ' 로') + ' 놓는다.', good: J(DI('0', 'k', '(3' + X2 + ' − 6x)') + ' =', 'k<sup>3</sup> − 3k<sup>2</sup> =', '0') + ' 에서 k = 3',
          t: ['0 에서 2 까지의 정적분은 −4 로 음수이고, 2 에서 k 까지의 정적분은 양수다. 두 값은 같을 수 없다.', '같은 것은 정적분의 값이 아니라 <em>넓이</em>다. 한쪽의 부호가 반대이므로 두 정적분을 더하면 0 이 된다.'] }
      ] },
    // ───────── 7. 역함수의 그래프와 넓이 ─────────
    { id: 'inv', n: '역함수의 그래프와 넓이', s: '직선 y = x 에 대한 대칭을 이용한다', ty: ['invint', 'invarea'], chk: [],
      gist: { f: D6G2, box: ['증가하는 연속함수 f(x) 와 그 역함수 g(x) 의 그래프가', 'x = α, β ' + NB('(α' + LT + 'β)') + ' 에서만 만날 때', '두 곡선으로 둘러싸인 부분의 넓이는', S_ + ' = 2' + DI('α', 'β', '|x − f(x)|')],
        t: ['두 그래프는 직선 y = x 에 대하여 대칭이다. 직선 y = x 와 곡선 y = f(x) 사이의 넓이를 구해 2배 한다.', '역함수의 식은 구하지 않아도 된다.'] },
      cards: [
        { k: 'see', h: '직선 y = x 로 접으면 겹친다', f: D6G1, ctl: { k: 'tabs', o: ['아래쪽', '위쪽', '전체'], v: 0 },
          t0: ['함수 f(x) = ' + X2 + ' ' + NB('(x ≥ 0) 의') + ' 역함수를 g(x) 라 하자. 두 함수의 그래프는 <em>직선 y = x 에 대하여 대칭</em>이다.'],
          cap: function (v) { return ['직선 y = x 와 곡선 y = f(x) 로 둘러싸인 부분이다.', '직선 y = x 와 곡선 y = g(x) 로 둘러싸인 부분이다. 아래쪽 부분을 직선 y = x 로 접은 것과 같다.', '두 부분을 합치면 두 곡선으로 둘러싸인 부분이 된다.'][v]; },
          t: ['아래쪽 부분의 넓이는', [J(DI('0', '1', '(x − ' + X2 + ')') + ' =', HF + ' − ' + TH + ' =', fr('1', '6'))], '위쪽 부분도 넓이가 같으므로 두 곡선으로 둘러싸인 부분의 넓이는 ' + J('2 × ' + fr('1', '6') + ' =', TH) + ' 이다. 역함수 g(x) 의 식을 몰라도 넓이를 구할 수 있다.'] },
        { k: 'rule', h: '한쪽만 구해 2배 하기', f: D6G2, cap: '푸른 부분과 붉은 부분은 직선 y = x 에 대하여 대칭이므로 넓이가 같다.',
          box: ['증가하는 연속함수 f(x) 와 그 역함수 g(x) 의 그래프가', 'x = α, β ' + NB('(α' + LT + 'β)') + ' 에서만 만날 때', '두 곡선으로 둘러싸인 부분의 넓이는', S_ + ' = 2' + DI('α', 'β', '|x − f(x)|')],
          ex: ['f(x) = ' + X2 + ' ' + NB('(x ≥ 0) 이면') + ' ' + NB('α = 0, β = 1') + ' 이고<br>' + J(S_ + ' =', '2' + DI('0', '1', '(x − ' + X2 + ')') + ' =', TH)],
          t: ['증가하는 함수의 그래프와 그 역함수의 그래프가 만나는 점은 모두 직선 y = x 위에 있다. 그래서 교점의 x좌표는 <em>f(x) = x</em> 를 풀어 구한다.'] },
        { k: 'walk', h: '함수와 역함수의 그래프로 둘러싸인 부분', q: '함수 f(x) = ' + HF + X2 + ' ' + NB('(x ≥ 0) 의') + ' 역함수를 g(x) 라 할 때, 두 곡선 y = f(x), y = g(x) 로 둘러싸인 부분의 넓이를 구하시오.',
          steps: [[HF + X2 + ' = x 에서 x(x − 2) = 0', '두 곡선의 교점은 직선 y = x 위에 있다. 교점의 x좌표는 0, 2 다.', D6G3],
            ['0 ≤ x ≤ 2 에서 x ≥ ' + HF + X2, 'x = 1 을 넣으면 1 과 ' + HF + ' 이므로 직선 y = x 가 위쪽에 있다.'],
            [J(S_ + ' =', '2' + DI('0', '2', NB('(x − ' + HF + X2 + ')')) + ' =', '2' + EV(HF + X2 + ' − ' + fr('1', '6') + X3, '0', '2')), '직선 y = x 와 곡선 y = f(x) 사이의 넓이를 2배 한다.'],
            [J(S_ + ' =', '2' + NB('(2 − ' + fr('4', '3') + ')') + ' =', fr('4', '3')), '2 − ' + fr('4', '3') + ' = ' + fr('2', '3') + ' 다.']], a: fr('4', '3') },
        { k: 'walk', h: '함수와 역함수의 정적분의 합', q: '함수 f(x) = ' + X2 + ' + 1 ' + NB('(x ≥ 0) 의') + ' 역함수를 g(x) 라 할 때, ' + NB(DI('0', '2', 'f(x)') + ' +') + ' ' + NB(DI('1', '5', 'g(x)') + ' 의') + ' 값을 구하시오.',
          steps: [['f(0) = 1, f(2) = 5 이므로 g(1) = 0, g(5) = 2', '푸른 부분의 넓이가 앞의 정적분, 붉은 부분의 넓이가 뒤의 정적분이다.', D6G4A],
            ['붉은 부분을 직선 y = x 에 대하여 대칭이동한다.', '곡선 y = f(x) 와 y축 및 직선 y = 5 로 둘러싸인 부분이 된다. 넓이는 그대로다.', D6G4B],
            [J(S1 + ' + ' + S2 + ' =', '2 × 5 =', '10'), '두 부분을 합치면 가로의 길이가 2, 세로의 길이가 5 인 직사각형이다.']], a: '10' },
        { k: 'walk', h: '함수의 식이 주어지지 않을 때', q: '증가하는 연속함수 f(x) 와 그 역함수 g(x) 에 대하여 두 곡선 y = f(x), y = g(x) 가 두 점 (1, 1), (5, 5) 에서만 만난다. 1 ≤ x ≤ 5 에서 f(x) ≤ x 이고 ' + NB(DI('1', '5', 'f(x)') + ' = 10') + ' 일 때, 두 곡선으로 둘러싸인 부분의 넓이를 구하시오.', f: D6G5,
          steps: [[S_ + ' = 2' + DI('1', '5', '{x − f(x)}'), '두 곡선은 직선 y = x 에 대하여 대칭이므로 직선 y = x 와 곡선 y = f(x) 사이의 넓이를 2배 한다.'],
            [J(DI('1', '5', 'x') + ' =', EV(HF + X2, '1', '5') + ' =', fr('25', '2') + ' − ' + HF + ' =', '12'), '직선 y = x 아래의 넓이다.'],
            [J(DI('1', '5', '{x − f(x)}') + ' =', '12 − 10 =', '2'), '직선 아래의 넓이에서 곡선 아래의 넓이 10 을 뺀다.', D6G5B],
            [J(S_ + ' =', '2 × 2 =', '4'), '대칭인 부분까지 더한다.']], a: '4' },
        { k: 'trap', h: '2배를 빠뜨리는 실수', q: '함수 f(x) = ' + X3 + ' ' + NB('(x ≥ 0) 의') + ' 역함수를 g(x) 라 할 때, 두 곡선 y = f(x), y = g(x) 로 둘러싸인 부분의 넓이를 구하시오.', f: D6G6, cap: '점선은 직선 y = x 다. 양쪽에 넓이가 ' + QT + ' 인 부분이 하나씩 있다.',
          bad: J('넓이는', DI('0', '1', '(x − ' + X3 + ')') + ' =', QT + ' 이다.'), good: J(S_ + ' =', '2' + DI('0', '1', '(x − ' + X3 + ')') + ' =', '2 × ' + QT + ' =', HF),
          t: ['x − ' + X3 + ' 을 적분한 값은 <em>직선 y = x 와 곡선 y = f(x) 사이</em>의 넓이다. 문제에서 묻는 것은 두 곡선 사이의 넓이이므로 대칭인 부분까지 더해야 한다.'] }
      ] },
    // ───────── 8. 속도와 위치 ─────────
    { id: 'pos', n: '속도와 위치', s: '속도를 정적분하면 위치의 변화량이다', ty: ['disp', 'posat'], chk: ['C6.disp', 'C6.posat'],
      gist: { f: D6H2B, box: ['수직선 위를 움직이는 점 P 의', '시각 t 에서의 속도가 v(t) 일 때', '시각 t = a 에서 t = b 까지', '점 P 의 위치의 변화량은', DI('a', 'b', 'v(t)', 'dt')],
        t: ['값이 양수이면 양의 방향으로, 음수이면 음의 방향으로 그만큼 옮겨 간 것이다.', '예를 들어 v(t) = 2t − 4 이면 시각 t = 0 에서 t = 3 까지 위치의 변화량은', [J(DI('0', '3', '(2t − 4)', 'dt') + ' =', EV(T2 + ' − 4t', '0', '3') + ' =', '−3')]] },
      gk: { posat: { f: D6H2, box: ['수직선 위를 움직이는 점 P 의', '시각 t 에서의 속도가 v(t) 이고', '시각 t = a 에서의 위치가 x<sub>0</sub> 일 때', '시각 t 에서의 점 P 의 위치 x 는', 'x = x<sub>0</sub> + ' + DI('a', 't', 'v(s)', 'ds')],
        t: ['처음 위치에 위치의 변화량을 더한다.', '예를 들어 v(t) = 2t 이고 시각 t = 0 에서의 위치가 1 이면 시각 t = 3 에서의 위치는', [J('1 + ' + DI('0', '3', '2t', 'dt') + ' =', '1 + 9 =', '10')]] } },
      cards: [
        { k: 'hook', h: '지도 앱과 만보기', f: D6MAP, ctl: { k: 'step', min: 0, max: 5, v: 0, dn: '◀ 1분 전', up: '1분 뒤 ▶', lab: function (v) { return v + '분'; } },
          t0: ['곧은 길을 1분에 ' + un('60', 'm') + ' 씩 걷는다. 3분 동안 앞으로 걷고, 뒤돌아서 2분 동안 걸었다. 지도 앱은 출발점에서 떨어진 거리를, 만보기는 걸은 거리를 보여 준다.'],
          cap: function (v) { return !v ? '단추를 눌러 1분씩 걸어 보자.' : v < 4 ? '앞으로만 걷는 동안에는 두 값이 같다.' : v === 4 ? '뒤돌아 걸으면 출발점에서 떨어진 거리는 줄고, 걸은 거리는 계속 늘어난다.' : '출발점에서 떨어진 거리는 ' + un('60', 'm', ',') + ' 걸은 거리는 ' + un('300', 'm', ' 다.'); },
          t: ['5분 뒤에 지도 앱의 값은 60, 만보기의 값은 300 이다. 같은 움직임인데 두 값이 다르다.', '앞으로 걸을 때의 속도를 60, 되돌아 걸을 때의 속도를 −60 이라 하자. 부호를 그대로 두고 더하면 <em>위치의 변화량</em>이고, 절댓값으로 바꾸어 더하면 <em>움직인 거리</em>다.', [J('60 × 3 + (−60) × 2 =', '60'), J('60 × 3 + 60 × 2 =', '300')], '속도가 계속 변할 때는 곱해서 더하는 대신 <em>정적분</em>을 쓴다. 이 주제에서는 위치의 변화량과 위치를 구한다.'] },
        { k: 'see', h: '속도의 그래프 아래의 넓이', f: D6H1, ctl: { k: 'step', min: 0, max: 3, v: 0, dn: '◀ 1초 전', up: '1초 뒤 ▶', lab: function (v) { return 't = ' + v; } },
          t0: ['수직선 위를 움직이는 점 P 의 시각 t 에서의 속도가 v(t) = 2t 이고, 시각 t = 0 에서의 위치가 1 이다. 위는 속도의 그래프, 아래는 위치의 그래프다.'],
          cap: function (v) { return v ? '0 에서 ' + v + ' 까지의 넓이는 ' + v * v + ', 시각 t = ' + v + ' 에서의 위치는 1 + ' + v * v + ' = ' + (1 + v * v) + [' ', ' 다.', ' 다.', ' 이다.'][v] : '시각 t = 0 에서의 위치는 1 이다.'; },
          t: ['속도의 그래프 아래의 넓이만큼 위치가 변한다. 처음 위치 1 에 그 넓이를 더하면 시각 t 에서의 위치가 된다.', [J('x =', '1 + ' + DI('0', 't', '2s', 'ds') + ' =', '1 + ' + T2)], '위치를 미분하면 속도이므로, 거꾸로 <em>속도를 적분하면 위치</em>가 나온다.'] },
        { k: 'rule', h: '위치와 위치의 변화량', f: D6H2, cap: '시각 a 에서의 위치 x<sub>0</sub> 에 위치의 변화량을 더하면 시각 t 에서의 위치 x 가 된다.',
          box: ['수직선 위를 움직이는 점 P 의 시각 t 에서의 속도가 v(t) 이고', '시각 t = a 에서의 위치가 x<sub>0</sub> 일 때', NO('①') + '시각 t 에서의 위치 x 는', 'x = x<sub>0</sub> + ' + DI('a', 't', 'v(s)', 'ds'), NO('②') + '시각 t = a 에서 t = b 까지 위치의 변화량은', DI('a', 'b', 'v(t)', 'dt')],
          ex: ['v(t) = 2t, 시각 t = 0 에서의 위치가 1 이면 시각 t = 3 에서의 위치는 ' + J('1 + ' + DI('0', '3', '2t', 'dt') + ' =', '1 + 9 =', '10')],
          t: ['v(t) 는 연속함수다. 시각 t 에서의 위치를 ' + NB('x = f(t) 라') + ' 하면 ' + NB('f′(t) = v(t),') + ' ' + NB('f(a) = x<sub>0</sub> 이므로'), [J(DI('a', 't', 'v(s)', 'ds') + ' =', 'f(t) − f(a) =', 'x − x<sub>0</sub>')], '위끝에 t 를 썼으므로 적분하는 변수는 헷갈리지 않게 s 로 바꾸어 쓴다.'] },
        { k: 'walk', h: '위치의 변화량 구하기', q: '수직선 위를 움직이는 점 P 의 시각 t 에서의 속도가 v(t) = 2t − 4 일 때, 시각 t = 0 에서 t = 3 까지 점 P 의 위치의 변화량을 구하시오.',
          steps: [['위치의 변화량은 ' + DI('0', '3', '(2t − 4)', 'dt'), '부호를 바꾸지 않고 속도를 그대로 정적분한다.', D6H3A],
            [J(EV(T2 + ' − 4t', '0', '3') + ' =', '9 − 12 =', '−3'), 't = 0 을 넣은 값은 0 이다.'],
            ['점 P 는 음의 방향으로 3 만큼 옮겨 갔다.', '그래프에서 보면 −4 + 1 = −3 이다. 2초까지 음의 방향으로 4 만큼, 그 뒤 양의 방향으로 1 만큼 움직였다.', D6H3B]], a: '−3' },
        { k: 'walk', h: '처음 위치가 주어졌을 때', q: '수직선 위를 움직이는 점 P 의 시각 t 에서의 속도가 v(t) = 3' + T2 + ' − 4t + 1 이고, 시각 t = 0 에서의 위치가 5 일 때, 시각 t = 2 에서의 점 P 의 위치를 구하시오.',
          steps: [['위치는 5 + ' + DI('0', '2', '(3' + T2 + ' − 4t + 1)', 'dt'), '처음 위치 5 에 위치의 변화량을 더한다.', D6H4],
            [J(DI('0', '2', '(3' + T2 + ' − 4t + 1)', 'dt') + ' =', EV(T3 + ' − 2' + T2 + ' + t', '0', '2') + ' =', '8 − 8 + 2 =', '2'), 't = 0 을 넣은 값은 0 이다.'],
            ['5 + 2 = 7', '위치는 7 이다.']], a: '7' },
        { k: 'walk', h: '가속도에서 위치까지', q: '수직선 위를 움직이는 점 P 의 시각 t 에서의 가속도가 a(t) = 6t − 2 이다. 시각 t = 0 에서의 속도가 3, 위치가 0 일 때, 시각 t = 2 에서의 점 P 의 위치를 구하시오.', f: ['c6three', { n: 0 }],
          steps: [[J('v(t) =', '3 + ' + DI('0', 't', '(6s − 2)', 'ds') + ' =', '3' + T2 + ' − 2t + 3'), '속도를 미분하면 가속도이므로, 가속도를 정적분하면 속도의 변화량이다. 처음 속도 3 을 더한다.', ['c6three', { n: 1 }]],
            [J('x =', '0 + ' + DI('0', 't', '(3s<sup>2</sup> − 2s + 3)', 'ds') + ' =', T3 + ' − ' + T2 + ' + 3t'), '속도를 정적분하면 위치의 변화량이다. 처음 위치 0 을 더하면 시각 t 에서의 위치 x 가 된다.', ['c6three', { n: 2 }]],
            ['시각 t = 2 에서의 위치는 ' + J('8 − 4 + 6 =', '10'), '적분을 2번 하므로 처음 속도와 처음 위치가 모두 필요하다.']], a: '10' },
        { k: 'walk', h: '쏘아 올린 공의 최고 높이', q: '지면에서 지면과 수직인 방향으로 ' + un('20', 'm/s', ' 의') + ' 속도로 쏘아 올린 공의 t초 후의 속도가 ' + NB('v(t) = 20 − 10t' + TX('&nbsp;(m/s)')) + ' 일 때, 이 공이 가장 높이 올라갔을 때의 지면으로부터의 높이를 구하시오. ' + NB('(단, 0 ≤ t ≤ 4)'),
          steps: [['v(t) = 20 − 10t = 0 에서 t = 2', '가장 높이 올라간 순간의 속도는 0 이다. 0 ≤ t &lt; 2 에서 v(t) &gt; 0 이므로 공은 2초 동안 올라간다.', D6H6Q],
            [J(DI('0', '2', '(20 − 10t)', 'dt') + ' =', EV('20t − 5' + T2, '0', '2') + ' =', '40 − 20 =', '20'), '시각 t = 0 에서 t = 2 까지 높이가 변한 양이다.'],
            ['가장 높이 올라갔을 때의 높이는 ' + un('20', 'm', ' 다.'), '지면의 높이는 0 이므로 0 + 20 = 20 이다. 아래는 공의 높이 h 의 그래프다.', D6H6]], a: un('20', 'm') },
        { k: 'trap', h: '처음 위치를 빠뜨리는 실수', q: '수직선 위를 움직이는 점 P 의 시각 t 에서의 속도가 v(t) = 2t − 2 이고, 시각 t = 0 에서의 위치가 4 일 때, 시각 t = 3 에서의 점 P 의 위치를 구하시오.', f: D6H7, cap: '실선은 처음 위치가 4 일 때, 점선은 처음 위치가 0 일 때의 위치의 그래프다.',
          bad: J(DI('0', '3', '(2t − 2)', 'dt') + ' =', '3') + ' 이므로 위치는 3 이다.', good: J('4 + ' + DI('0', '3', '(2t − 2)', 'dt') + ' =', '4 + 3 =', '7'),
          t: ['속도를 정적분한 값은 위치가 아니라 <em>위치의 변화량</em>이다. 원점에서 출발할 때만 두 값이 같다.', '문제에서 처음 위치가 주어졌는지 꼭 확인하자.'] }
      ] },
    // ───────── 9. 운동 방향을 바꿀 때 ─────────
    { id: 'turn', n: '운동 방향을 바꿀 때', s: '속도의 부호가 바뀌는 시각을 찾는다', ty: ['tdir', 'stop'], chk: ['C6.tdir', 'C6.stop'],
      gist: { f: D6I2, box: ['수직선 위를 움직이는 점 P 의 시각 t 에서의', '속도 v(t) 가 연속함수일 때', 'v(t) &gt; 0 이면 양의 방향으로,', 'v(t) &lt; 0 이면 음의 방향으로 움직인다.', '운동 방향은 v(t) 의 <em>부호가 바뀌는</em> 시각에 바뀐다.'],
        t: ['v(t) = 0 을 풀어 시각을 찾고, 그 좌우에서 부호가 바뀌는지 확인한다.', '예를 들어 v(t) = (t − 1)(t − 4) 이면 t = 1 의 좌우에서 양에서 음으로, t = 4 의 좌우에서 음에서 양으로 바뀐다. 운동 방향은 ' + NB('시각 1, 4 에서') + ' 바뀐다.'] },
      gk: { stop: { f: D6I4, box: ['수직선 위를 움직이는 점 P 가', '출발한 뒤 시각 t = c 에서 처음으로', '운동 방향을 바꾸면 그때까지 움직인 거리는', NB('v(t) ≥ 0 이면') + ' ' + NB(DI('0', 'c', 'v(t)', 'dt')), NB('v(t) ≤ 0 이면') + ' ' + NB('−' + DI('0', 'c', 'v(t)', 'dt'))],
        t: ['운동 방향을 바꾸는 시각 c 를 먼저 구한다. 그때까지는 한 방향으로만 움직이므로 구간을 나누지 않아도 된다.', '예를 들어 v(t) = 4 − 2t 이면 c = 2 이고 움직인 거리는', [J(DI('0', '2', '(4 − 2t)', 'dt') + ' =', EV('4t − ' + T2, '0', '2') + ' =', '4')]] } },
      cards: [
        { k: 'see', h: '속도의 부호가 방향을 정한다', f: D6I1, ctl: { k: 'step', min: 0, max: 4, v: 0, dn: '◀ 1초 전', up: '1초 뒤 ▶', lab: function (v) { return 't = ' + v; } },
          t0: ['원점을 출발하여 수직선 위를 움직이는 점 P 의 시각 t 에서의 속도가 v(t) = 4 − 2t 다. 위는 속도의 그래프, 아래는 점 P 의 위치다.'],
          cap: function (v) { return ['시각 t = 0 에서 속도는 4, 위치는 0 이다.', '속도는 2, 위치는 3 이다. 양의 방향으로 움직인다.', '속도는 0, 위치는 4 다. 이 순간 운동 방향이 바뀐다.', '속도는 −2, 위치는 3 이다. 음의 방향으로 움직인다.', '속도는 −4, 위치는 0 이다. 음의 방향으로 움직인다.'][v]; },
          t: ['v(t) &gt; 0 인 동안에는 양의 방향으로, v(t) &lt; 0 인 동안에는 음의 방향으로 움직인다.', '속도가 양수에서 음수로 바뀌는 시각 t = 2 에서 <em>운동 방향이 바뀐다</em>.'] },
        { k: 'rule', h: '운동 방향이 바뀌는 시각', f: D6I2, cap: 't = a, t = b 의 좌우에서 속도의 부호가 바뀐다.',
          box: ['수직선 위를 움직이는 점 P 의 시각 t 에서의', '속도 v(t) 가 연속함수일 때', 'v(t) &gt; 0 이면 양의 방향으로 움직인다.', 'v(t) &lt; 0 이면 음의 방향으로 움직인다.', 'v(t) = 0 이고 그 좌우에서 v(t) 의 부호가 바뀌면', '그 시각에 운동 방향이 바뀐다.'],
          ex: ['v(t) = 4 − 2t 는 t = 2 의 좌우에서 양에서 음으로 바뀐다. 점 P 는 시각 t = 2 에서 운동 방향을 바꾼다.'],
          t: ['v(t) = 0 을 푼 것으로 끝내지 않고, <em>좌우에서 부호가 바뀌는지</em>까지 확인한다.'] },
        { k: 'walk', h: '운동 방향을 바꾸는 시각 구하기', q: '수직선 위를 움직이는 점 P 의 시각 t ' + NB('(t ≥ 0) 에서의') + ' 속도가 v(t) = ' + T2 + ' − 5t + 4 일 때, 점 P 가 두 번째로 운동 방향을 바꾸는 시각을 구하시오.',
          steps: [[T2 + ' − 5t + 4 = 0 에서 t = 1 또는 t = 4', '(t − 1)(t − 4) = 0 이다. 속도가 0 인 시각을 먼저 찾는다.'],
            ['t = 1 의 좌우에서 양에서 음으로, t = 4 의 좌우에서 음에서 양으로 바뀐다.', '그래프가 t축보다 위쪽에 있으면 속도가 양수, 아래쪽에 있으면 음수다.', D6I3],
            ['두 번째로 운동 방향을 바꾸는 시각은 4 다.', '첫 번째로 바꾸는 시각은 1 이다.']], a: '4' },
        { k: 'rule', h: '방향을 바꿀 때까지 움직인 거리', f: D6I4, cap: '0 에서 c 까지는 속도의 부호가 바뀌지 않는다.',
          box: ['수직선 위를 움직이는 점 P 의 속도 v(t) 가 연속함수이고', '점 P 가 출발한 뒤 시각 t = c 에서 처음으로', '운동 방향을 바꾸면 그때까지 움직인 거리는', NB('0 ≤ t ≤ c 에서') + ' ' + NB('v(t) ≥ 0 이면') + ' ' + NB(DI('0', 'c', 'v(t)', 'dt')), NB('0 ≤ t ≤ c 에서') + ' ' + NB('v(t) ≤ 0 이면') + ' ' + NB('−' + DI('0', 'c', 'v(t)', 'dt'))],
          ex: ['v(t) = 4 − 2t 이면 c = 2 이고 움직인 거리는<br>' + J(DI('0', '2', '(4 − 2t)', 'dt') + ' =', EV('4t − ' + T2, '0', '2') + ' =', '4')],
          t: ['한 방향으로만 움직이는 동안에는 움직인 거리가 <em>위치의 변화량의 절댓값</em>과 같다.'] },
        { k: 'walk', h: '방향을 바꿀 때까지 움직인 거리 구하기', q: '수직선 위를 움직이는 점 P 의 시각 t ' + NB('(t ≥ 0) 에서의') + ' 속도가 v(t) = −4t + 12 일 때, 점 P 가 출발한 뒤 운동 방향을 바꿀 때까지 움직인 거리를 구하시오.',
          steps: [['−4t + 12 = 0 에서 t = 3', '0 ≤ t &lt; 3 에서 v(t) &gt; 0, t &gt; 3 에서 v(t) &lt; 0 이므로 시각 t = 3 에서 운동 방향을 바꾼다.', D6I5],
            [J(DI('0', '3', '(−4t + 12)', 'dt') + ' =', EV('−2' + T2 + ' + 12t', '0', '3') + ' =', '−18 + 36 =', '18'), '0 ≤ t ≤ 3 에서 v(t) ≥ 0 이므로 정적분의 값이 움직인 거리다.'],
            [J(HF + ' × 3 × 12 =', '18'), '삼각형의 넓이로 구해도 같다.']], a: '18' },
        { k: 'walk', h: '자동차가 멈출 때까지 달린 거리', q: '직선 도로를 ' + un('20', 'm/s', ' 의') + ' 속도로 달리던 자동차가 제동을 건 지 t초 후의 속도가 ' + NB('v(t) = 20 − 4t' + TX('&nbsp;(m/s)')) + ' 일 때, 제동을 건 뒤 정지할 때까지 이 자동차가 달린 거리를 구하시오. ' + NB('(단, 0 ≤ t ≤ 5)'),
          steps: [['20 − 4t = 0 에서 t = 5', '정지하는 순간의 속도는 0 이다.', D6I6],
            [J(DI('0', '5', '(20 − 4t)', 'dt') + ' =', EV('20t − 2' + T2, '0', '5') + ' =', '100 − 50 =', '50'), '0 ≤ t ≤ 5 에서 v(t) ≥ 0 이므로 정적분의 값이 달린 거리다.'],
            ['달린 거리는 ' + un('50', 'm', ' 다.'), '속도의 단위가 ' + TX('m/s') + ', 시각의 단위가 초이므로 거리의 단위는 ' + TX('m') + ' 다.']], a: un('50', 'm') },
        { k: 'trap', h: '속도가 0 이면 늘 방향이 바뀐다?', q: '수직선 위를 움직이는 점 P 의 시각 t ' + NB('(t ≥ 0) 에서의') + ' 속도가 ' + NB('v(t) = (t − 2)<sup>2</sup>') + ' 이다. 점 P 는 시각 t = 2 에서 운동 방향을 바꾸는가?', f: D6I7, cap: '위는 속도의 그래프, 아래는 시각 t = 0 에서의 위치가 0 일 때의 위치의 그래프다.',
          bad: 'v(2) = 0 이므로 시각 t = 2 에서 운동 방향을 바꾼다.', good: 't = 2 의 좌우에서 모두 v(t) &gt; 0 이므로 운동 방향을 바꾸지 않는다.',
          t: ['점 P 는 시각 t = 2 에서 속도가 0 이 되었다가 다시 같은 방향으로 움직인다. 속도의 <em>부호가 바뀌지 않으면</em> 운동 방향도 바뀌지 않는다.'] }
      ] },
    // ───────── 10. 움직인 거리 ─────────
    { id: 'dist', n: '움직인 거리', s: '속도의 절댓값을 정적분한다', ty: ['dist1', 'dist', 'upthrow'], chk: ['C6.dist1', 'C6.dist'],
      gist: { f: D6J2(1), box: ['수직선 위를 움직이는 점 P 의', '시각 t 에서의 속도가 v(t) 일 때', '시각 t = a 에서 t = b 까지', '점 P 가 움직인 거리 s 는', NB('s = ' + DI('a', 'b', '|v(t)|', 'dt'))],
        t: ['v(t) 의 부호가 바뀌는 시각에서 구간을 나누고, v(t) ≤ 0 인 구간에서는 ' + NB('− 를') + ' 붙여 적분한다.', '예를 들어 v(t) = 2t − 2 이면 시각 t = 0 에서 t = 3 까지 움직인 거리는', [J('s =', '−' + DI('0', '1', '(2t − 2)', 'dt') + ' + ' + DI('1', '3', '(2t − 2)', 'dt')), J('s =', '1 + 4 =', '5')]] },
      cards: [
        { k: 'see', h: '위치의 변화량과 움직인 거리', f: D6J1F, ctl: { k: 'slide', min: 0, max: 3, v: 3, step: .5, name: '시각', lab: function (v) { return 't = ' + v; } },
          cap: function (v) {
            v = +v;
            var q = function (x) { var n = Math.round(x * 4), s = n < 0 ? '−' : ''; n = Math.abs(n); return n % 4 === 0 ? s + n / 4 : s + (n % 2 === 0 ? fr(String(n / 2), '2') : fr(String(n), '4')); };
            var jp = function (x) { var n = Math.abs(Math.round(x * 4)), d = n % 4 === 0 ? n / 4 : (n % 2 === 0 ? n / 2 : n); return [0, 1, 3, 6, 7, 8].indexOf(d % 10) >= 0 ? ' 이다.' : ' 다.'; };
            var p = v * v - 2 * v, d = v <= 1 ? 2 * v - v * v : 1 + (v - 1) * (v - 1);
            if (v === 0) return '시각 t = 0 일 때 점 P 는 원점에 있다. 막대로 시각을 바꾸어 본다.';
            return (v === 3 ? '원점에서 출발한 점 P 는 −1 까지 갔다가 3 까지 간다. ' : '') + 't = ' + v + ' 일 때 점 P 의 위치는 ' + q(p) + ' 이고, 그때까지 움직인 거리는 ' + q(d) + jp(d);
          },
          t0: ['원점을 출발하여 수직선 위를 움직이는 점 P 의 시각 t 에서의 속도가 v(t) = 2t − 2 다. 시각 t = 0 에서 t = 3 까지의 움직임을 보자.'],
          rh: ['구하는 것', '계산'], rows: [['위치의 변화량', '−1 + 4 = 3'], ['움직인 거리', '1 + 4 = 5']],
          t: ['위치의 변화량은 처음 위치와 나중 위치만 비교한 값이다. 움직인 거리는 지나간 길의 길이를 모두 더한 값이다.', 't축 아래쪽의 넓이 1 을 위치의 변화량에서는 빼고, 움직인 거리에서는 <em>더한다</em>.'] },
        { k: 'rule', h: '속도의 절댓값을 정적분한다', f: function (v) { return D6J2(v); }, ctl: { k: 'tabs', o: ['v(t)', '|v(t)|'], v: 0 },
          cap: function (v) { return v ? '|v(t)| 를 정적분하면 ' + NB(S1 + ' + ' + S2) + ', 곧 움직인 거리가 된다.' : 'v(t) 를 정적분하면 ' + NB(S1 + ' − ' + S2) + ', 곧 위치의 변화량이 된다.'; },
          box: ['수직선 위를 움직이는 점 P 의 시각 t 에서의 속도가 v(t) 일 때', '시각 t = a 에서 t = b 까지 점 P 가 움직인 거리 s 는', NB('s = ' + DI('a', 'b', '|v(t)|', 'dt'))],
          ex: ['v(t) = 2t − 2 이고 구간이 [0, 3] 이면<br>' + J('s =', DI('0', '3', '|2t − 2|', 'dt') + ' =', '1 + 4 =', '5')],
          t: ['v(t) 는 연속함수다. 절댓값 기호가 있는 식은 그대로 적분하지 않고, <em>v(t) 의 부호가 바뀌는 시각에서 구간을 나눈다</em>.', 'v(t) ≤ 0 인 구간에서는 |v(t)| = −v(t) 이므로 ' + NB('− 를') + ' 붙여 적분한다.'] },
        { k: 'walk', h: '속도가 일차식일 때', q: '수직선 위를 움직이는 점 P 의 시각 t 에서의 속도가 v(t) = 2t − 6 일 때, 시각 t = 0 에서 t = 5 까지 점 P 가 움직인 거리를 구하시오.',
          steps: [['2t − 6 = 0 에서 t = 3', '0 ≤ t ≤ 3 에서 v(t) ≤ 0, 3 ≤ t ≤ 5 에서 v(t) ≥ 0 이다.', D6J3A],
            [J('s =', '−' + DI('0', '3', '(2t − 6)', 'dt') + ' + ' + DI('3', '5', '(2t − 6)', 'dt')), 'v(t) ≤ 0 인 구간에서는 ' + NB('− 를') + ' 붙여 적분한다.'],
            [J('s =', '9 + 4 =', '13'), '두 삼각형의 넓이 ' + J(HF + ' × 3 × 6 =', '9') + ' 와 ' + J(HF + ' × 2 × 4 =', '4') + ' 를 더한 값이다.', D6J3B]], a: '13' },
        { k: 'walk', h: '속도가 이차식일 때', q: '수직선 위를 움직이는 점 P 의 시각 t 에서의 속도가 v(t) = 3' + T2 + ' − 12t + 9 일 때, 시각 t = 0 에서 t = 3 까지 점 P 가 움직인 거리를 구하시오.',
          steps: [[J('3' + T2 + ' − 12t + 9 =', '3(t − 1)(t − 3) =', '0') + ' 에서 t = 1 또는 t = 3', '0 ≤ t ≤ 1 에서 v(t) ≥ 0, 1 ≤ t ≤ 3 에서 v(t) ≤ 0 이다.', D6J4A],
            [J(DI('0', '1', '(3' + T2 + ' − 12t + 9)', 'dt') + ' =', EV(T3 + ' − 6' + T2 + ' + 9t', '0', '1') + ' =', '4'), '시각 1 까지 양의 방향으로 4 만큼 움직인다.'],
            [J('−' + DI('1', '3', '(3' + T2 + ' − 12t + 9)', 'dt') + ' =', '−' + EV(T3 + ' − 6' + T2 + ' + 9t', '1', '3') + ' =', '−(0 − 4) =', '4'), 'v(t) ≤ 0 이므로 ' + NB('− 를') + ' 붙인다. 음의 방향으로 4 만큼 움직인다.'],
            [J('s =', '4 + 4 =', '8'), '제자리로 돌아와 위치의 변화량은 0 이지만, 움직인 거리는 8 이다.', D6J4B]], a: '8' },
        { k: 'walk', h: '쏘아 올린 물체가 움직인 거리', q: '지면에서 지면과 수직인 방향으로 ' + un('30', 'm/s', ' 의') + ' 속도로 쏘아 올린 물체의 t초 후의 속도가 ' + NB('v(t) = 30 − 10t' + TX('&nbsp;(m/s)')) + ' 일 때, 물체를 쏘아 올린 뒤 4초 동안 이 물체가 움직인 거리를 구하시오. ' + NB('(단, 0 ≤ t ≤ 6)'),
          steps: [['30 − 10t = 0 에서 t = 3', '3초 동안 올라가고, 그 뒤 1초 동안 내려온다.', D6J5A],
            [J(DI('0', '3', '(30 − 10t)', 'dt') + ' =', EV('30t − 5' + T2, '0', '3') + ' =', '90 − 45 =', '45'), '올라간 거리다.'],
            [J('−' + DI('3', '4', '(30 − 10t)', 'dt') + ' =', '−' + EV('30t − 5' + T2, '3', '4') + ' =', '−(40 − 45) =', '5'), '내려온 거리다. v(t) ≤ 0 이므로 ' + NB('− 를') + ' 붙인다.'],
            ['움직인 거리는 ' + NB('45 + 5 = ' + un('50', 'm', ' 다.')), '4초 뒤의 높이는 45 − 5 = 40 이다. 높이와 움직인 거리는 다르다.', D6J5B]], a: un('50', 'm') },
        { k: 'walk', h: '구간에 따라 속도의 식이 다를 때', q: '수직선 위를 움직이는 점 P 의 시각 t ' + NB('(0 ≤ t ≤ 8) 에서의') + ' 속도가 ' + NB('v(t) = ' + cases([['t', '(0 ≤ t ≤ 4)'], ['12 − 2t', '(4 ≤ t ≤ 8)']])) + ' 일 때, 시각 t = 0 에서 t = 8 까지 점 P 가 움직인 거리를 구하시오.',
          steps: [['12 − 2t = 0 에서 t = 6', '0 ≤ t ≤ 6 에서 v(t) ≥ 0, 6 ≤ t ≤ 8 에서 v(t) ≤ 0 이다.', D6J6A],
            [NB('s = ' + DI('0', '4', 't', 'dt') + ' + ' + DI('4', '6', '(12 − 2t)', 'dt')) + ' ' + NB('− ' + DI('6', '8', '(12 − 2t)', 'dt')), '식이 바뀌는 시각 4 와 부호가 바뀌는 시각 6 에서 구간을 나눈다.'],
            [J('s =', '8 + 4 + 4 =', '16'), '세 삼각형의 넓이를 더한 값이다.', D6J6B]], a: '16' },
        { k: 'trap', h: '되돌아온 거리를 빼는 실수', q: '수직선 위를 움직이는 점 P 의 시각 t 에서의 속도가 v(t) = 4 − 2t 일 때, 시각 t = 0 에서 t = 4 까지 점 P 가 움직인 거리를 구하시오.', f: D6J7, cap: 't축 위쪽과 아래쪽의 넓이가 모두 4 다.',
          bad: '움직인 거리는 ' + J(DI('0', '4', '(4 − 2t)', 'dt') + ' =', '4 − 4 =', '0') + ' 이다.', good: '움직인 거리는 ' + J(DI('0', '4', '|4 − 2t|', 'dt') + ' =', '4 + 4 =', '8') + ' 이다.',
          t: ['0 은 위치의 변화량이다. 점 P 는 4 만큼 갔다가 4 만큼 되돌아왔으므로 움직인 거리는 8 이다.', '움직인 거리는 되돌아온 길도 <em>더한다</em>.'] }
      ] },
    // ───────── 11. 속도의 그래프 읽기 ─────────
    { id: 'vgr', n: '속도의 그래프 읽기', s: '그래프와 t축 사이의 넓이로 구한다', ty: ['gvel'], chk: ['C6.gvel'],
      gist: { f: D6K2, box: ['수직선 위를 움직이는 점 P 의 속도 v(t) 의 그래프와 t축 사이의 넓이가', 't축 위쪽에서 ' + NB(S1 + ', ' + S3 + ',') + ' 아래쪽에서 ' + S2 + ' 이면', '위치의 변화량은 ' + NB(S1 + ' − ' + S2 + ' + ' + S3), '움직인 거리는 ' + NB(S1 + ' + ' + S2 + ' + ' + S3)],
        t: ['위치의 변화량을 구할 때는 t축 아래쪽의 넓이를 빼고, 움직인 거리를 구할 때는 모두 더한다.', '예를 들어 ' + NB(S1 + ' = 3, ' + S2 + ' = 7, ' + S3 + ' = 2') + ' 이면 위치의 변화량은 ' + J('3 − 7 + 2 =', '−2') + ', 움직인 거리는 ' + J('3 + 7 + 2 =', '12') + ' 다.'] },
      cards: [
        { k: 'see', h: '넓이가 쌓여 위치가 된다', f: D6K1, ctl: { k: 'step', min: 0, max: 4, v: 0, dn: '◀ 1초 전', up: '1초 뒤 ▶', lab: function (v) { return 't = ' + v; } },
          t0: ['수직선 위를 움직이는 점 P 의 시각 t ' + NB('(0 ≤ t ≤ 4) 에서의') + ' 속도 v(t) 의 그래프가 위쪽 그림과 같고, 시각 t = 0 에서의 위치는 0 이다. 아래쪽 그림은 위치의 그래프다.'],
          cap: function (v) { return ['시각 t = 0 에서의 위치는 0 이다.', '0 에서 1 까지의 넓이가 2 이므로 위치는 2 다.', '0 에서 2 까지의 넓이가 4 이므로 위치는 4 다.', '넓이 1 이 더해져 위치는 4 + 1 = 5 다.', 't축 아래쪽의 넓이 1 을 빼서 위치는 5 − 1 = 4 다.'][v]; },
          t: ['속도의 그래프에서 t축 위쪽의 넓이는 더하고, 아래쪽의 넓이는 뺀다.', '속도의 부호가 양에서 음으로 바뀌는 시각 t = 3 에서 <em>위치가 가장 크다</em>.'] },
        { k: 'rule', h: '세 넓이로 구하기', f: D6K2, cap: S1 + ' 과 ' + S3 + ' 은 t축 위쪽, ' + S2 + ' 는 t축 아래쪽의 넓이다.',
          box: ['수직선 위를 움직이는 점 P 의 속도 v(t) 의 그래프와 t축 사이의 넓이가', 't축 위쪽에서 ' + NB(S1 + ', ' + S3 + ',') + ' 아래쪽에서 ' + S2 + ' 일 때', '시각 t = 0 에서 t = b 까지 위치의 변화량은', NB(DI('0', 'b', 'v(t)', 'dt') + ' = ' + S1 + ' − ' + S2 + ' + ' + S3), '시각 t = 0 에서 t = b 까지 움직인 거리는', NB(DI('0', 'b', '|v(t)|', 'dt') + ' = ' + S1 + ' + ' + S2 + ' + ' + S3)],
          ex: [NB(S1 + ' = 3, ' + S2 + ' = 7, ' + S3 + ' = 2') + ' 이면 위치의 변화량은 ' + J('3 − 7 + 2 =', '−2') + ', 움직인 거리는 ' + J('3 + 7 + 2 =', '12') + ' 다.'],
          t: ['그래프가 직선으로 이루어져 있으면 식을 세우지 않고 <em>삼각형과 사다리꼴의 넓이</em>로 구한다.', '속도의 그래프가 t축과 만나고 그 좌우에서 부호가 바뀌는 시각에 운동 방향이 바뀐다.'] },
        { k: 'walk', h: '그래프에서 위치 구하기', q: '수직선 위를 움직이는 점 P 의 시각 t ' + NB('(0 ≤ t ≤ 6) 에서의') + ' 속도 v(t) 의 그래프가 그림과 같다. 시각 t = 0 에서의 위치가 0 일 때, 시각 t = 6 에서의 점 P 의 위치를 구하시오.', f: D6K3Q,
          steps: [['0 ≤ t ≤ 4 에서 v(t) ≥ 0, 4 ≤ t ≤ 6 에서 v(t) ≤ 0', 't축보다 위쪽에 있는 부분과 아래쪽에 있는 부분으로 나눈다.', D6K3A],
            [J('t축 위쪽의 넓이는', HF + ' × (2 + 4) × 2 =', '6'), '사다리꼴의 윗변의 길이는 2, 아랫변의 길이는 4, 높이는 2 다.'],
            [J('t축 아래쪽의 넓이는', HF + ' × 2 × 2 =', '2'), '밑변의 길이가 2, 높이가 2 인 삼각형이다.', D6K3B],
            [J('0 + 6 − 2 =', '4'), '처음 위치 0 에 위쪽의 넓이를 더하고 아래쪽의 넓이를 뺀다.']], a: '4' },
        { k: 'walk', h: '그래프에서 움직인 거리 구하기', q: '수직선 위를 움직이는 점 P 의 시각 t ' + NB('(0 ≤ t ≤ 6) 에서의') + ' 속도 v(t) 의 그래프가 그림과 같을 때, 점 P 가 운동 방향을 바꾼 시각과, 시각 t = 0 에서 t = 6 까지 점 P 가 움직인 거리를 구하시오.', f: D6K3Q,
          steps: [['운동 방향을 바꾼 시각은 4 다.', '0' + LT + 't' + LT + '4 에서 v(t) &gt; 0, 4' + LT + 't' + LT + '6 에서 v(t) &lt; 0 이므로 t = 4 의 좌우에서 부호가 바뀐다.'],
            ['t축 위쪽의 넓이는 6, 아래쪽의 넓이는 2 다.', J(HF + ' × (2 + 4) × 2 =', '6') + ', ' + J(HF + ' × 2 × 2 =', '2') + ' 다.', D6K3B],
            [J('움직인 거리는', '6 + 2 =', '8 이다.'), '움직인 거리는 두 넓이를 모두 더한다.']], a: '시각 4, 움직인 거리 8' },
        { k: 'walk', h: '원점에서 가장 멀리 있는 시각', q: '원점을 출발하여 수직선 위를 움직이는 점 P 의 시각 t ' + NB('(0 ≤ t ≤ 7) 에서의') + ' 속도 v(t) 의 그래프가 그림과 같다. 그래프와 t축으로 둘러싸인 세 부분의 넓이가 차례로 3, 7, 2 일 때, 점 P 가 원점에서 가장 멀리 떨어져 있는 시각을 구하시오.', f: D6K5,
          steps: [['시각 2, 5, 7 에서의 위치를 비교한다.', '방향을 바꾸는 시각은 2 와 5 이고, 그 사이에는 한 방향으로만 움직인다. 그래서 가장 멀리 있는 시각은 2, 5 와 마지막 시각 7 가운데 하나다.'],
            [NB('시각 2 에서 3,') + ' ' + NB('시각 5 에서 3 − 7 = −4,') + ' ' + NB('시각 7 에서 −4 + 2 = −2'), 't축 위쪽의 넓이는 더하고 아래쪽의 넓이는 뺀다.', D6K5S],
            ['원점에서 가장 멀리 있는 시각은 5 다.', '원점에서 떨어진 거리는 위치의 절댓값이다. ' + NB('3, 4, 2 가운데') + ' 4 가 가장 크다.']], a: '5' },
        { k: 'walk', h: '속도의 그래프를 그려서 풀기', q: '직선 궤도를 달리는 전동차가 출발하여 5초 동안 속도가 일정하게 늘어나 ' + un('15', 'm/s', ' 가') + ' 된 뒤, 8초 동안 그 속도로 달리다가 다시 5초 동안 속도가 일정하게 줄어들어 멈추었다. 이 전동차가 달린 거리를 구하시오.',
          steps: [['속도의 그래프와 t축으로 둘러싸인 도형은 사다리꼴이다.', '속도가 일정하게 변하는 동안 그래프는 직선이다. ' + NB('시각 0, 5, 13, 18') + ' 에서의 속도는 차례로 ' + NB('0, 15, 15, 0 이다.'), D6K6],
            [J(HF + ' × (8 + 18) × 15 =', '195'), '사다리꼴의 윗변의 길이는 8, 아랫변의 길이는 18, 높이는 15 다.'],
            ['달린 거리는 ' + un('195', 'm', ' 다.'), '속도가 음수인 때가 없으므로 사다리꼴의 넓이가 달린 거리다.']], a: un('195', 'm') },
        { k: 'trap', h: '그래프가 내려가면 되돌아온다?', q: '수직선 위를 움직이는 점 P 의 시각 t ' + NB('(0 ≤ t ≤ 3) 에서의') + ' 속도 v(t) 의 그래프가 위쪽 그림과 같다. 1' + LT + 't' + LT + '3 에서 점 P 는 어느 방향으로 움직이는가?', f: D6K7, cap: '아래쪽 그림은 시각 t = 0 에서의 위치가 0 일 때의 위치의 그래프다.',
          bad: '속도의 그래프가 내려가므로 음의 방향으로 움직인다.', good: '1' + LT + 't' + LT + '3 에서 v(t) &gt; 0 이므로 양의 방향으로 움직인다.',
          t: ['속도의 그래프가 내려가는 것은 점점 <em>느려진다</em>는 뜻이다. 방향은 그래프의 기울기가 아니라 <em>속도의 부호</em>가 정한다.', '색칠한 부분의 넓이가 4 이므로 위치는 2 에서 6 으로 커진다.'] }
      ] },
    // ───────── 12. 다시 돌아올 때 ─────────
    { id: 'back', n: '다시 돌아올 때', s: '위치의 변화량이 0이 되는 시각을 구한다', ty: ['ret', 'rettime', 'meet'], chk: ['C6.ret'],
      gist: { f: D6L2, box: ['수직선 위를 움직이는 점 P 의', '시각 t 에서의 속도가 v(t) 일 때', '점 P 가 시각 t = b (b &gt; 0) 에서', '출발한 곳으로 다시 돌아오면', NB(DI('0', 'b', 'v(t)', 'dt') + ' = 0')],
        t: ['돌아오는 시각 b 를 먼저 구한 뒤, 0 에서 b 까지 |v(t)| 를 정적분하여 움직인 거리를 구한다.', '예를 들어 v(t) = 6 − 2t 이면 6b − b<sup>2</sup> = 0 에서 b = 6 이고, 움직인 거리는', [J(DI('0', '6', '|6 − 2t|', 'dt') + ' =', '9 + 9 =', '18')]] },
      cards: [
        { k: 'see', h: '갔다가 제자리로 돌아온다', f: D6L1, ctl: { k: 'step', min: 0, max: 6, v: 0, dn: '◀ 1초 전', up: '1초 뒤 ▶', lab: function (v) { return 't = ' + v; } },
          t0: ['원점을 출발하여 수직선 위를 움직이는 점 P 의 시각 t 에서의 속도가 v(t) = 6 − 2t 다. 위는 속도의 그래프, 아래는 점 P 의 위치다.'],
          cap: function (v) { return ['시각 t = 0 에서 원점을 출발한다.', '위쪽의 넓이가 5 이므로 위치는 5 다.', '위쪽의 넓이가 8 이므로 위치는 8 이다.', '위쪽의 넓이가 9 이므로 위치는 9 다. 이 순간 운동 방향이 바뀐다.', '아래쪽의 넓이가 1 이므로 위치는 9 − 1 = 8 이다.', '아래쪽의 넓이가 4 이므로 위치는 9 − 4 = 5 다.', '아래쪽의 넓이도 9 가 되어 위치는 9 − 9 = 0 이다.'][v]; },
          t: ['위쪽의 넓이와 아래쪽의 넓이가 같아지는 시각 t = 6 에 원점으로 돌아온다. 이때 <em>위치의 변화량이 0</em> 이다.', [J(DI('0', '6', '(6 − 2t)', 'dt') + ' =', '9 − 9 =', '0')]] },
        { k: 'rule', h: '돌아온 시각과 움직인 거리', f: D6L2, cap: S1 + ' = ' + S2 + ' 가 되는 시각 b 에 출발한 곳으로 돌아온다.',
          box: ['수직선 위를 움직이는 점 P 의 시각 t 에서의', '속도 v(t) 가 연속함수일 때', '점 P 가 시각 t = b (b &gt; 0) 에서', '출발한 곳으로 다시 돌아오면', NB(DI('0', 'b', 'v(t)', 'dt') + ' = 0'), '운동 방향을 한 번만 바꾸고 돌아오면', '간 거리 ' + S1 + ' 과 되돌아온 거리 ' + S2 + ' 가 같으므로', '움직인 거리는 ' + NB(S1 + ' + ' + S2 + ' = 2' + S1)],
          ex: ['v(t) = 6 − 2t 이면 ' + J(DI('0', 'b', '(6 − 2t)', 'dt') + ' =', '6b − b<sup>2</sup> =', '0') + ' 에서 b = 6 이고, 움직인 거리는 ' + J('9 + 9 =', '18') + ' 이다.'],
          t: ['출발한 곳이 원점이 아니어도 마찬가지다. 돌아온다는 것은 <em>위치의 변화량이 0</em> 이라는 뜻이다.'] },
        { k: 'walk', h: '돌아올 때까지 움직인 거리', q: '원점을 출발하여 수직선 위를 움직이는 점 P 의 시각 t 에서의 속도가 v(t) = −2t + 10 이다. 점 P 가 출발한 뒤 다시 원점으로 돌아올 때까지 움직인 거리를 구하시오.',
          steps: [[J(DI('0', 'b', '(−2t + 10)', 'dt') + ' =', '−b<sup>2</sup> + 10b =', '0'), '다시 원점으로 돌아오는 시각을 b (b &gt; 0) 라 하면 위치의 변화량이 0 이다.', D6L3A],
            ['b(b − 10) = 0 에서 b = 10', 'b &gt; 0 이므로 b = 0 은 답이 아니다.'],
            ['−2t + 10 = 0 에서 t = 5', '시각 5 에서 운동 방향을 바꾼다. 0 에서 5 까지 간 거리와 5 에서 10 까지 되돌아온 거리가 같다.'],
            [J('2' + DI('0', '5', '(−2t + 10)', 'dt') + ' =', '2' + EV('−' + T2 + ' + 10t', '0', '5') + ' =', '2 × 25 =', '50'), '간 거리 25 를 2배 한다.', D6L3B]], a: '50' },
        { k: 'walk', h: '속도가 이차식일 때 돌아오기', q: '원점을 출발하여 수직선 위를 움직이는 점 P 의 시각 t 에서의 속도가 v(t) = 3' + T2 + ' − 6t 이다. 점 P 가 출발한 뒤 다시 원점으로 돌아올 때까지 움직인 거리를 구하시오.',
          steps: [[J(DI('0', 'b', '(3' + T2 + ' − 6t)', 'dt') + ' =', 'b<sup>3</sup> − 3b<sup>2</sup> =', '0'), '다시 원점으로 돌아오는 시각을 b (b &gt; 0) 라 하면 위치의 변화량이 0 이다.', D6L4A],
            ['b<sup>2</sup>(b − 3) = 0 에서 b = 3', 'b &gt; 0 이므로 b = 0 은 답이 아니다.'],
            ['3t(t − 2) = 0 에서 t = 0 또는 t = 2', '0 ≤ t ≤ 2 에서 v(t) ≤ 0, 2 ≤ t ≤ 3 에서 v(t) ≥ 0 이다. 음의 방향으로 갔다가 돌아온다.'],
            [J('−2' + DI('0', '2', '(3' + T2 + ' − 6t)', 'dt') + ' =', '−2' + EV(T3 + ' − 3' + T2, '0', '2') + ' =', '−2 × (−4) =', '8'), '간 거리 4 를 2배 한다. v(t) ≤ 0 이므로 ' + NB('− 를') + ' 붙인다.', D6L4B]], a: '8' },
        { k: 'walk', h: '지면에 떨어질 때까지 움직인 거리', q: '지면으로부터의 높이가 ' + un('25', 'm', ' 인') + ' 곳에서 지면과 수직인 방향으로 ' + un('20', 'm/s', ' 의') + ' 속도로 쏘아 올린 물체의 t초 후의 속도가 ' + NB('v(t) = 20 − 10t' + TX('&nbsp;(m/s)')) + ' 이다. 이 물체가 지면에 떨어질 때까지 움직인 거리를 구하시오.',
          steps: [[J('25 + ' + DI('0', 'b', '(20 − 10t)', 'dt') + ' =', '25 + 20b − 5b<sup>2</sup> =', '0'), '지면에 떨어지는 시각을 b (b &gt; 0) 라 하면 그때의 높이는 0 이다. 처음 높이 25 에 높이의 변화량을 더한다.'],
            ['(b + 1)(b − 5) = 0 에서 b = 5', '양변을 −5 로 나누어 인수분해한다. b &gt; 0 이다.'],
            ['20 − 10t = 0 에서 t = 2', '2초 동안 올라간 뒤 내려온다.', D6L5],
            [J(DI('0', '2', '(20 − 10t)', 'dt') + ' =', EV('20t − 5' + T2, '0', '2') + ' =', '20'), '올라간 거리다. 가장 높이 올라갔을 때의 높이는 25 + 20 = 45 다.'],
            ['움직인 거리는 ' + NB('20 + 45 = ' + un('65', 'm', ' 다.')), '가장 높은 곳에서 지면까지 떨어진 거리는 45 다.']], a: un('65', 'm') },
        { k: 'walk', h: '두 점이 다시 만나는 시각', q: '원점을 동시에 출발하여 수직선 위를 움직이는 두 점 P, Q 의 시각 t 에서의 속도가 각각 ' + NB('v<sub>1</sub>(t) = 2t,') + ' ' + NB('v<sub>2</sub>(t) = 6 − 2t') + ' 이다. 두 점 P, Q 가 출발한 뒤 다시 만나는 시각을 구하시오.',
          steps: [[J(DI('0', 'b', '2t', 'dt') + ' =', DI('0', 'b', '(6 − 2t)', 'dt')), '다시 만나는 시각을 b (b &gt; 0) 라 하자. 출발한 곳이 같으므로 위치의 변화량이 같다.', D6L6V],
            ['b<sup>2</sup> = 6b − b<sup>2</sup> 에서 2b(b − 3) = 0', '우변을 이항하여 인수분해한다.'],
            ['b = 3', 'b &gt; 0 이므로 다시 만나는 시각은 3 이다. 그때 두 점의 위치는 모두 9 다.', D6L6]], a: '3' },
        { k: 'trap', h: '멈춘 시각과 돌아온 시각', q: '원점을 출발하여 수직선 위를 움직이는 점 P 의 시각 t 에서의 속도가 v(t) = 4 − 2t 이다. 점 P 가 출발한 뒤 다시 원점으로 돌아오는 시각을 구하시오.', f: D6L7, cap: '위는 속도의 그래프, 아래는 위치의 그래프다.',
          bad: 'v(t) = 0 에서 t = 2 이므로 시각 2 에 돌아온다.', good: J(DI('0', 'b', '(4 − 2t)', 'dt') + ' =', '4b − b<sup>2</sup> =', '0') + ' 에서 b = 4 이므로 시각 4 에 돌아온다.',
          t: ['속도가 0 인 시각 2 는 운동 방향을 바꾸는 시각이다. 그때 점 P 는 원점에서 4 만큼 떨어져 있다.', '원점으로 돌아오는 것은 속도가 아니라 <em>위치가 0</em> 이 될 때다.'] }
      ] }
  ]);
  })();
  })();
})();
