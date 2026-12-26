// LIMIT 웹판 · 그림으로 배우는 개념 — 단원의 글과 그림 (확률과 통계)
// 틀과 그림 도구는 learn.js. 글 쓰는 약속은 lessons.js 머리말과 같다.
(function () {
  'use strict';
  var L = window.LEARN; if (!L) return;
  var K = L.K, F = L.F, ln = K.ln, rc = K.rc, ci = K.ci, pa = K.pa, mt = K.mt, ar = K.ar, cv = K.cv, svg = K.svg;
  var INK = K.INK, BLU = K.BLU, RED = K.RED, GRN = K.GRN, AMB = K.AMB, GRY = K.GRY, PAPER = '#f6efdc';
  var MWD = { '=': .57, '+': .57, '−': .57, '×': .57, '≤': .55, '≥': .55, '<': .57, '>': .57, '→': 1, '∞': .713, '(': .333, ')': .333, '{': .394, '}': .394, '|': .22, ',': .25, '.': .25, ' ': .25, x: .5, y: .444, f: .333, g: .5, h: .556, t: .278, a: .5, b: .5, n: .556, k: .5, p: .5, q: .5, c: .444, 'α': .558, 'β': .527, '′': .281 };
  function mw(s, z) { var w = 0, one = function (c) { return MWD[c] || (/[A-Z]/.test(c) ? .7 : .5); }; String(s).replace(/([\^_])(\{[^}]*\}|.)|([^\^_])/g, function (m, k, sub, c) { if (k) sub.replace(/[{}]/g, '').split('').forEach(function (d) { w += one(d) * .68; }); else w += one(c); return ''; }); return w * z; }
  /* 그림 속의 글 한 줄. 우리말에 로마자가 섞여 있으면 우리말은 명조로, 글자·숫자·기호는 식 글씨로 나누어 그린다 */
  var tx0 = K.tx, MXR = /([A-Za-z0-9_^{}()+−=×÷<>≤≥!…√αβθσμπΣΠ∪∩′→↑|]+(?:,? [A-Za-z0-9_^{}()+−=×÷<>≤≥!…√αβθσμπΣΠ∪∩′→↑|]+)*)/;
  function tx(x, y, s, o) { return /[A-Za-zαβθσμπ]/.test(s) && /[가-힣]/.test(s) ? mx(x, y, String(s), o || {}) : tx0(x, y, s, o); }
  function mxp(s, z) { return s.split(MXR).map(function (t, i) { var m = i % 2, l = m ? 0 : (t.match(/^ */)[0].length) * z * .27, e = m || !t.trim() ? 0 : (t.match(/ *$/)[0].length) * z * .27; return { m: m, s: m ? t : t.trim(), l: l, w: m ? mw(t, z + 1) : l + (t.trim() ? K.tw(t.trim(), z) : 0) + e }; }).filter(function (e) { return e.w; }); }
  function mxw(s, z) { return mxp(String(s), z).reduce(function (a, e) { return a + e.w; }, 0); }
  function mx(x, y, s, o) {
    var z = o.z || 13, P = mxp(s, z), w = P.reduce(function (a, e) { return a + e.w; }, 0), X = o.a === 's' ? x : o.a === 'e' ? x - w : x - w / 2, r = '';
    P.forEach(function (e) { if (e.s) r += e.m ? mt(X, y, e.s, { z: z + 1, a: 's', c: o.c, b: o.n ? 0 : 1 }) : tx0(X + e.l, y, e.s, { z: z, a: 's', c: o.c, n: o.n }); X += e.w; });
    return r;
  }
  var M = L.M, fr = M.fr, cn = M.cn, UP = M.up;
  var NB = function (t) { return '<span class="nbu">' + t + '</span>'; };
  var FX = /^[^가-힣]+$/;   // 우리말이 없으면 식 글씨로 쓴다
  function lb(x, y, t, o) { return FX.test(t) ? mt(x, y, t, o) : tx(x, y, t, o); }
  var O = '<span>○</span>';   // 글 속의 ○. 수식 조판이 뒤의 숫자와 붙여 버리지 않게 따로 둔다.
  var lim = M.lim, cases = M.cases, sig = M.sig, frs = K.frs, r1 = K.r1, fW = '#fffdf6';
  var J = function () { return Array.prototype.map.call(arguments, function (s) { return NB(s); }).join(' '); };   // 등호 뒤에서만 줄이 바뀌게 토막 낸 식
  var TX = function (t) { return '<span class="tx">' + t + '</span>'; }, NO = function (t) { return TX(t) + ' '; };
  var LT = ' &lt; ', GT = ' &gt; ', sp = function (a, e) { return a + '<sup>' + e + '</sup>'; };
  var Pn = function (n, r) { return cn(n, r, 'P'); }, Cn = function (n, r) { return cn(n, r, 'C'); }, Pi = function (n, r) { return cn(n, r, 'Π'); }, Hn = function (n, r) { return cn(n, r, 'H'); };
  /* 색 열쇠: a 사건 A(푸른색) · b 사건 B(붉은색) · c 둘 다 또는 고른 칸(누런색) · g 초록 · x 칠하지 않음 */
  var P3C = { a: [K.fBLU, BLU], b: [K.fRED, RED], c: [K.fAMB, AMB], g: [K.fGRN, GRN], x: [K.fGRY, 'none'] };
  /* 범례 한 줄: [[색 열쇠, 조각…], …] 을 가운데에 나란히 놓는다.
     조각이 '$' 로 시작하면 사건을 나타내는 기울인 글자(A, B), '#' 로 시작하면 바로 선 식 글자(사람 이름 A, B · 순서쌍), 그 밖은 우리말 */
  function p3part(p) { var c = p.charAt(0), m = c === '$' || c === '#'; return m ? { m: 1, it: c === '$', s: p.slice(1), w: K.tw(p.slice(1), 13) } : { s: p, w: K.tw(p, 12) }; }
  function p3leg(y, items) {
    var P = items.map(function (it) { return it.slice(1).map(p3part); }),
      gp = function (q) { return /^[:,]/.test(q.s) ? 0 : 3; },   // 조각 사이 틈. 쌍점·쉼표로 시작하는 조각은 앞 글자에 붙인다
      ws = P.map(function (ps) { return 17 + ps.reduce(function (a, q, k) { return a + q.w + (k ? gp(q) : 0); }, 0); }),
      tot = ws.reduce(function (a, q) { return a + q; }, 0) + 14 * (items.length - 1), x = 150 - tot / 2, s = '';
    items.forEach(function (it, i) {
      var c = P3C[it[0]], xx = x + 17;
      s += rc(x, y - 10.5, 12, 12, c[0], c[1] === 'none' ? GRY : c[1], 1.3, 3);
      P[i].forEach(function (q, k) { if (k) xx += gp(q); s += q.m ? mt(xx, y, q.s, { a: 's', z: 13, it: q.it }) : tx(xx, y, q.s, { a: 's', z: 12, n: 1 }); xx += q.w; });
      x += ws[i] + 14;
    });
    return s;
  }
  function p3tail(o, y, s) {
    (o.leg || []).forEach(function (row) { y += 15; s += p3leg(y, row); y += 5; });
    if (o.note) { y += 17; s += tx(150, y, o.note, { z: 12.5, c: o.nc || RED }); y += 3; }
    return svg(y + 5, s);
  }
  /* 주사위 한 면의 눈 */
  function pips(cx, cy, k, w, c) {
    var d = w * .25, r = Math.max(2.2, w * .075), P = [[], [[0, 0]], [[-1, -1], [1, 1]], [[-1, -1], [0, 0], [1, 1]], [[-1, -1], [1, -1], [-1, 1], [1, 1]], [[-1, -1], [1, -1], [0, 0], [-1, 1], [1, 1]], [[-1, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [1, 1]]][k];
    return P.map(function (p) { return ci(cx + p[0] * d, cy + p[1] * d, r, c); }).join('');
  }
  /* 둥근 말: y 노란 구슬 · g 초록 구슬 · r 빨간 공 · w 흰 공(뒤에 붙인 숫자를 말 안에 쓴다) · H 동전의 앞면 · T 동전의 뒷면 */
  var TOK = { y: [K.fAMB, AMB], g: [K.fGRN, GRN], r: [K.fRED, RED], w: [fW, GRY], H: [K.fAMB, AMB], T: [fW, GRY] };
  function tok(x, y, t, r) {
    var k = t.charAt(0), c = TOK[k], coin = k === 'H' || k === 'T', lab = coin ? (k === 'H' ? '앞' : '뒤') : t.slice(1);
    return ci(x, y, r, c[0], c[1], 1.4) + (coin ? tx(x, y + r * .44, lab, { z: r1(r * 1.2), n: k === 'T' }) : lab ? mt(x, y + r * .44, lab, { z: r1(r * 1.3) }) : '');
  }

  // ══════════ 확률과 통계 · 순열과 조합 ══════════
  (function () {
  /* 줄 세운 여섯 가지가 뽑기에서는 한 가지 */
  F.p1group = function () {
    var s = '', arr = ['ABC', 'ACB', 'BAC', 'BCA', 'CAB', 'CBA'], i;
    for (i = 0; i < 6; i++) { var x = 30 + (i % 3) * 50, y = 36 + Math.floor(i / 3) * 34; s += rc(x - 22, y - 17, 44, 26, K.fBLU, 'none', 0, 4) + mt(x, y + 2, arr[i], { z: 15 }); }
    s += pa('M160 18 Q170 18 170 30 L170 42 Q170 52 180 52 Q170 52 170 62 L170 74 Q170 86 160 86', 'none', INK, 1.4);
    s += ar(186, 52, 206, 52, RED, 1.8) + rc(211, 34, 78, 36, K.fAMB, AMB, 1.6, 6) + mt(250, 58, '{A, B, C}', { z: 15 });
    s += tx(80, 110, '줄 세우면 6가지', { c: BLU, z: 12.5 }) + tx(242, 110, '뽑기만 하면 1가지', { c: AMB, z: 12.5 });
    return svg(122, s);
  };
  /* 차례로 뽑은 두 가지가 대표 2명으로는 한 가지 */
  F.p1pair = function () {
    var s = '';
    s += rc(46, 20, 56, 28, K.fBLU, 'none', 0, 4) + mt(74, 40, 'A, B', { z: 15 }) + rc(46, 56, 56, 28, K.fBLU, 'none', 0, 4) + mt(74, 76, 'B, A', { z: 15 });
    s += pa('M112 18 Q122 18 122 30 L122 42 Q122 52 132 52 Q122 52 122 62 L122 74 Q122 86 112 86', 'none', INK, 1.4);
    s += ar(140, 52, 164, 52, RED, 1.8) + rc(172, 34, 78, 36, K.fAMB, AMB, 1.6, 6) + mt(211, 58, '{A, B}', { z: 15 });
    s += tx(74, 110, '차례로 뽑으면 2가지', { c: BLU, z: 12.5 }) + tx(214, 110, '대표 2명으로는 1가지', { c: AMB, z: 12.5 });
    return svg(122, s);
  };
  /* 서로 다른 연필 5자루(연필마다 받을 사람을 고른다)와 서로 같은 연필 5자루(○ 와 칸막이) */
  F.p1diff = function () {
    var s = '', i, x, seq = 'oo|o|oo', w = 26, x0 = 22;
    s += tx(150, 17, '서로 다른 연필: 연필마다 받을 사람이 3가지', { z: 12, c: BLU });
    for (i = 0; i < 5; i++) {
      x = 34 + i * 40;
      s += ci(x, 44, 12, K.fBLU, BLU, 1.6) + mt(x, 49, String(i + 1), { z: 14, b: 1 }) + tx(x, 71, '3가지', { z: 10.5, n: 1 });
      if (i < 4) s += mt(x + 20, 49, '×', { z: 13, c: RED });
    }
    s += mt(258, 50, '= 3^5', { z: 17, b: 1 });
    s += ln(14, 86, 286, 86, GRY, 1, '3 3');
    s += tx(150, 106, '서로 같은 연필: 연필 5자루와 칸막이 2개', { z: 12, c: AMB });
    for (i = 0; i < seq.length; i++) {
      x = x0 + i * w + w / 2;
      if (seq.charAt(i) === 'o') s += ci(x, 134, 9, K.fAMB, AMB, 1.8); else s += ln(x, 119, x, 149, RED, 3);
    }
    s += mt(258, 140, '= _3H_5', { z: 17, b: 1 });
    return svg(160, s);
  };
  /* 편지 3 통이 저마다 우체통 2 개 가운데 하나를 고른다 */
  F.p1mail = function () {
    var s = '', i, j, lx = [62, 150, 238], bx = [106, 194];
    for (i = 0; i < 3; i++) for (j = 0; j < 2; j++) s += ar(lx[i] + (j ? 6 : -6), 62, bx[j] + (i - 1) * 9, 100, GRY, 1.1);
    for (i = 0; i < 3; i++) s += rc(lx[i] - 18, 14, 36, 24, '#fffaf0', INK, 1.4, 2) + pa('M' + (lx[i] - 18) + ' 14 L' + lx[i] + ' 28 L' + (lx[i] + 18) + ' 14', 'none', INK, 1.2) + tx(lx[i], 54, '편지 ' + (i + 1), { z: 12 });
    for (j = 0; j < 2; j++) s += rc(bx[j] - 24, 104, 48, 34, K.fRED, RED, 1.6, 6) + rc(bx[j] - 14, 113, 28, 4, RED) + tx(bx[j], 153, '우체통 ' + ['가', '나'][j], { z: 12 });
    s += mt(150, 180, '2 × 2 × 2 = 2^3 = 8', { z: 17, b: 1 });
    return svg(190, s);
  };
  /* 번호표를 붙인 a 두 개: 여섯 줄이 둘씩 겹친다 */
  F.p1twin = function () {
    var s = '', rows = [['1', '2', 'b'], ['1', 'b', '2'], ['b', '1', '2']], i, j;
    var cell = function (x, y, t, plain) { return t === 'b' ? mt(x, y, 'b', { z: 17, b: 1 }) : mt(x, y, plain ? 'a' : 'a_' + t, { z: 17, b: 1, c: plain ? INK : t === '1' ? BLU : RED }); };
    for (i = 0; i < 3; i++) {
      var y = 34 + i * 36, r = rows[i], r2 = r.map(function (t) { return t === '1' ? '2' : t === '2' ? '1' : t; });
      s += rc(12, y - 20, 80, 28, K.fGRY, 'none', 0, 5) + rc(100, y - 20, 80, 28, K.fGRY, 'none', 0, 5) + rc(222, y - 20, 64, 28, K.fAMB, AMB, 1.4, 5);
      for (j = 0; j < 3; j++) s += cell(29 + j * 23, y, r[j]) + cell(117 + j * 23, y, r2[j]) + cell(237 + j * 17, y, r[j], 1);
      s += ar(186, y - 6, 214, y - 6, RED, 1.6);
    }
    s += tx(96, 136, '번호표를 붙이면 6가지', { c: BLU, z: 12.5 }) + tx(254, 136, '떼면 3가지', { c: AMB, z: 12.5 });
    return svg(146, s);
  };
  /* 최단 경로 하나 = 화살표 한 줄 */
  F.p1grid = function (o, v) {
    o = o || {}; var s = '', m = o.m || 3, n = o.n || 2, wide = m > 3, c = wide ? 36 : 44, x0 = wide ? Math.round((300 - m * c) / 2) : 40, y0 = wide ? 98 : 112, i, seq, P = (o.P || ['RRRUU', 'RURUR', 'UURRR'])[v || 0], x = x0, y = y0, d = 'M' + x0 + ' ' + y0;
    for (i = 0; i <= m; i++) s += ln(x0 + i * c, y0, x0 + i * c, y0 - n * c, GRY, 1.2);
    for (i = 0; i <= n; i++) s += ln(x0, y0 - i * c, x0 + m * c, y0 - i * c, GRY, 1.2);
    for (i = 0; i < P.length; i++) { if (P.charAt(i) === 'R') x += c; else y -= c; d += 'L' + x + ' ' + y; }
    s += pa(d, 'none', RED, 3.4) + ci(x0, y0, 4.5, INK) + ci(x0 + m * c, y0 - n * c, 4.5, INK) + mt(x0 - 13, y0 + 5, 'A', { z: 15 }) + mt(x0 + m * c + 13, y0 - n * c + 5, 'B', { z: 15 });
    seq = P.split('').map(function (ch) { return ch === 'R' ? '→' : '↑'; }).join(' ');
    if (wide) s += tx(150, y0 + 32, seq, { z: 18, c: RED }) + tx(150, y0 + 54, '→ ' + m + '개, ↑ ' + n + '개', { z: 12.5 });
    else s += tx(240, 58, seq, { z: 18, c: RED }) + tx(240, 86, '→ ' + m + '개, ↑ ' + n + '개', { z: 12.5 });
    return svg(wide ? y0 + 66 : 132, s);
  };
  /* 네 가지 세는 법: 순서가 있는가 × 다시 골라도 되는가. o.num 이면 1, 2, 3 에서 2개를 택할 때의 수 */
  F.p1four = function (o, v) {
    var s = '', cw = 104, ch = 54, x0 = 82, y0 = 32, names = o && o.num ? [['순열', '_3P_2 = 6'], ['중복순열', '_3Π_2 = 9'], ['조합', '_3C_2 = 3'], ['중복조합', '_3H_2 = 6']] : [['순열', '_nP_r'], ['중복순열', '_nΠ_r'], ['조합', '_nC_r'], ['중복조합', '_nH_r']], i;
    s += tx(x0 + cw / 2, 20, '다시 못 고른다', { z: 12, c: BLU }) + tx(x0 + cw * 1.5, 20, '다시 골라도 된다', { z: 12, c: BLU });
    for (i = 0; i < 2; i++) s += tx(x0 - 8, y0 + ch * i + ch / 2 - 3, '순서가', { z: 12, c: RED, a: 'e' }) + tx(x0 - 8, y0 + ch * i + ch / 2 + 13, i ? '없다' : '있다', { z: 12, c: RED, a: 'e' });
    for (i = 0; i < 4; i++) { var x = x0 + (i % 2) * cw, y = y0 + Math.floor(i / 2) * ch, on = !(o && o.none) && v === i; s += rc(x + 2, y + 2, cw - 4, ch - 4, on ? K.fAMB : K.fGRY, on ? AMB : 'none', 1.8, 6) + tx(x + cw / 2, y + 23, names[i][0], { z: 13 }) + mt(x + cw / 2, y + 43, names[i][1], { z: 16 }); }
    return svg(146, s);
  };
  /* 이웃하는 두 a 를 한 묶음으로 본다 */
  F.p1tie = function () {
    var s = '', top = ['a', 'a', 'b', 'b', 'c'], i, x;
    for (i = 0; i < 5; i++) { x = 38 + i * 46; s += rc(x, 22, 38, 34, i < 2 ? K.fAMB : K.fGRY, 'none', 0, 5) + mt(x + 19, 46, top[i], { z: 18, b: 1 }); }
    s += rc(32, 16, 96, 46, 'none', AMB, 2, 9) + tx(80, 80, '한 묶음', { z: 12, c: AMB });
    s += ar(176, 66, 176, 90, RED, 1.6);
    s += rc(43, 98, 76, 34, K.fAMB, AMB, 1.8, 6) + mt(70, 122, 'a', { z: 18, b: 1 }) + mt(92, 122, 'a', { z: 18, b: 1 });
    for (i = 0; i < 3; i++) { x = 127 + i * 46; s += rc(x, 98, 38, 34, K.fGRY, 'none', 0, 5) + mt(x + 19, 122, ['b', 'b', 'c'][i], { z: 18, b: 1 }); }
    s += tx(150, 154, '묶음 1개와 나머지 3개, 모두 4개를 나열한다', { z: 12.5, c: RED });
    return svg(164, s);
  };

  // ════════ 순열과 조합 (P1) · 그림 ════════
  var P1FRUIT = [{ seq: 'oo|o|o', lab: ['사과 2', '배 1', '감 1'] }, { seq: 'oooo||', lab: ['사과 4'] }, { seq: '|o|ooo', lab: ['', '배 1', '감 3'] }];
  var FX = /^[^가-힣]+$/;   // 우리말이 없으면 식 글씨로 쓴다
  function lb(x, y, t, o) { return FX.test(t) ? mt(x, y, t, o) : tx(x, y, t, o); }
  /* 자리 채우기: 칸마다 고를 수 있는 가짓수. o = { n: [5, 4, 3](글자도 된다), lab: 칸 이름, dg: 칸마다 올 수 있는 것, hot: 강조할 칸, op: 칸 사이 기호, note: 붉은 한 줄, res: 계산 } 또는 o.set = [그런 것 여럿] 에서 v 번째 */
  F.p1slots = function (o, v) {
    var d = o.set ? o.set[v || 0] : o, n = d.n, k = n.length, w = k > 4 ? 44 : k > 3 ? 54 : d.dg ? 74 : 62, gap = k > 4 ? 14 : k > 3 ? 18 : 24, h = d.dg ? 64 : 48, x0 = (300 - (k * w + (k - 1) * gap)) / 2, s = '', i, lab = d.lab || ['1번째 자리', '2번째 자리', '3번째 자리', '4번째 자리', '5번째 자리'], op = d.op || [];
    for (i = 0; i < k; i++) {
      var x = x0 + i * (w + gap), hot = d.hot === i;
      if (n[i] === '…') { s += mt(x + w / 2, 55, '…', { z: 22, b: 1 }); if (i < k - 1) s += mt(x + w + gap / 2, 58, '×', { z: 18, c: RED }); continue; }
      s += lb(x + w / 2, 20, lab[i], { z: FX.test(lab[i]) ? 15 : k > 3 ? 11.5 : 12 }) + rc(x, 28, w, h, hot ? K.fAMB : K.fBLU, hot ? AMB : BLU, 1.6, 6) + mt(x + w / 2, 55, String(n[i]), { z: 22, b: 1 }) + tx(x + w / 2, 70, '가지', { z: 11, n: 1 });
      if (d.dg) s += mt(x + w / 2, 86, d.dg[i], { z: 11.5, c: hot ? AMB : BLU });
      if (i < k - 1) s += mt(x + w + gap / 2, 58, op[i] || '×', { z: op[i] ? 14 : 18, c: RED });
    }
    var y = 28 + h + 22;
    if (d.note) { s += tx(150, y, d.note, { c: RED, z: 13 }); y += 26; } else y += 6;
    if (d.res) { s += mt(150, y, d.res, { z: 18, b: 1 }); y += 10; } else y -= 16;
    return svg(y, s);
  };
  /* 이어서 타면 곱하고(v = 0), 하나만 고르면 더한다(v = 1) */
  F.p1road = function (o, v) {
    var s = '', y = 58, nd = function (x, t) { return ci(x, y, 18, PAPER, INK, 1.6) + tx(x, y + 4.5, t, { z: 12.5 }); },
      way = function (a, b, h, c) { return pa('M' + a + ' ' + y + ' Q' + (a + b) / 2 + ' ' + (y + 2 * h) + ' ' + b + ' ' + y, 'none', c, 2.2); };
    if (!v) {
      [-26, 0, 26].forEach(function (h) { s += way(32, 150, h, BLU); }); [-16, 16].forEach(function (h) { s += way(150, 268, h, GRN); });
      s += nd(32, '집') + nd(150, '역') + nd(268, '학교') + tx(91, 108, '버스 3가지', { z: 12.5, c: BLU }) + tx(209, 108, '지하철 2가지', { z: 12.5, c: GRN }) + mt(150, 138, '3 × 2 = 6', { z: 18, b: 1 });
    } else {
      [-44, -30, -16].forEach(function (h) { s += way(44, 256, h, BLU); }); [14, 30].forEach(function (h) { s += way(44, 256, h, GRN); });
      s += nd(44, '집') + nd(256, '학교') + rc(118, 49, 64, 18, PAPER) + tx(150, 62, '하나만', { z: 12.5 }) + tx(91, 108, '버스 3가지', { z: 12.5, c: BLU }) + tx(209, 108, '지하철 2가지', { z: 12.5, c: GRN }) + mt(150, 138, '3 + 2 = 5', { z: 18, b: 1 });
    }
    return svg(148, s);
  };
  /* 5! 을 2! 로 나누면 뒤의 2 × 1 이 지워진다 */
  F.p1canc = function () {
    var s = '', i, x;
    for (i = 0; i < 5; i++) { x = 66 + i * 42; s += mt(x, 34, String(5 - i), { z: 20, b: 1, c: i < 3 ? BLU : GRY }); if (i < 4) s += mt(x + 21, 34, '×', { z: 15, c: i < 2 ? INK : GRY }); if (i > 2) s += ln(x - 9, 40, x + 9, 20, RED, 2); }
    s += ln(50, 46, 250, 46, INK, 1.6);
    for (i = 3; i < 5; i++) { x = 66 + i * 42; s += mt(x, 68, String(5 - i), { z: 20, b: 1, c: GRY }) + ln(x - 9, 74, x + 9, 54, RED, 2); if (i < 4) s += mt(x + 21, 68, '×', { z: 15, c: GRY }); }
    s += mt(24, 40, '5!', { z: 18 }) + mt(24, 68, '2!', { z: 18 }) + tx(108, 72, '3개만 남는다', { z: 12.5, c: BLU }) + mt(150, 104, '5 × 4 × 3 = _5P_3', { z: 18, b: 1 });
    return svg(114, s);
  };
  /* 5명에서 3명을 뽑으면 남는 2명도 정해진다 */
  F.p1keep = function () {
    var s = '', i, on = [1, 0, 1, 1, 0], nm = 'ABCDE';
    for (i = 0; i < 5; i++) { var x = 46 + i * 52; s += ci(x, 34, 18, on[i] ? K.fBLU : K.fGRY, on[i] ? BLU : GRY, on[i] ? 2 : 1.2) + mt(x, 40, nm.charAt(i), { z: 17, b: 1, c: on[i] ? INK : GRY }); s += tx(x, 72, on[i] ? '뽑음' : '남음', { z: 12, c: on[i] ? BLU : GRY }); }
    s += tx(150, 98, '3명을 뽑는 일은 남길 2명을 고르는 일과 같다', { z: 12.5, c: RED }) + mt(150, 124, '_5C_3 = _5C_2', { z: 18, b: 1 });
    return svg(134, s);
  };
  /* 두 자리 자연수의 표. o = { r: [십의 자리], c: [일의 자리], on(a, b): 색 열쇠, note, z } */
  F.p1tab = function (o) {
    var R = o.r, C = o.c, cw = 54, ch = 30, x0 = 96, y0 = 50, s = '', i, j;
    s += tx(x0 + cw * C.length / 2, 15, '일의 자리', { z: 12.5, c: RED }) + tx(x0 - 34, 40, '십의 자리', { z: 12.5, c: BLU });
    for (j = 0; j < C.length; j++) s += rc(x0 + cw * j + 2, 22, cw - 4, 24, K.fRED, 'none', 0, 4) + mt(x0 + cw * (j + .5), 39, String(C[j]), { z: 15, b: 1 });
    for (i = 0; i < R.length; i++) {
      s += rc(x0 - 52, y0 + ch * i + 2, 36, ch - 4, K.fBLU, 'none', 0, 4) + mt(x0 - 34, y0 + ch * i + 20, String(R[i]), { z: 15, b: 1 });
      for (j = 0; j < C.length; j++) { var k = o.on(R[i], C[j]) || 'x', c = P3C[k] || P3C.x, off = k === 'n'; s += rc(x0 + cw * j + 2, y0 + ch * i + 2, cw - 4, ch - 4, off ? fW : c[0], c[1], k === 'x' || off ? 0 : 1.6, 4) + mt(x0 + cw * (j + .5), y0 + ch * i + 20, '' + R[i] + C[j], { z: 15, b: !off, c: off ? GRY : INK }); if (off) s += ln(x0 + cw * j + 14, y0 + ch * i + 15, x0 + cw * (j + 1) - 14, y0 + ch * i + 15, RED, 1.4); }
    }
    s += tx(150, y0 + ch * R.length + 20, o.note, { z: 12.5, c: RED });
    return svg(y0 + ch * R.length + 30, s);
  };
  /* 위쪽의 것마다 아래쪽 가운데 하나를 고른다. o = { top: [이름], tl: 왼쪽 글, bot: [이름], bl, sel: [고른 아래쪽 번호], res, tie: 묶은 위쪽 수 } */
  F.p1pick = function (o) {
    var s = '', T = o.top, B = o.bot, r = T.length, n = B.length, i, j, X = function (k, m) { return 64 + 228 * (k + .5) / m; };
    for (i = 0; i < r; i++) for (j = 0; j < n; j++) if (o.sel[i] !== j) s += ln(X(i, r), 46, X(j, n), 92, K.fGRY === GRY ? GRY : '#cfc6ae', 1.1);
    for (i = 0; i < r; i++) s += ar(X(i, r), 46, X(o.sel[i], n), 91, RED, 2);
    for (i = 0; i < r; i++) s += ci(X(i, r), 30, 14, K.fBLU, BLU, 1.6) + lb(X(i, r), 35, T[i], { z: 14, b: 1 });
    for (j = 0; j < n; j++) s += rc(X(j, n) - 22, 96, 44, 28, K.fAMB, AMB, 1.6, 6) + lb(X(j, n), 115, B[j], { z: 14, b: 1 });
    s += tx(26, 34, o.tl, { z: 12.5, c: BLU }) + tx(26, 114, o.bl, { z: 12.5, c: AMB });
    if (o.tie) s += rc(X(0, r) - 19, 11, X(o.tie - 1, r) - X(0, r) + 38, 38, 'none', RED, 1.8, 14);
    s += mt(150, 152, o.res, { z: 17, b: 1 });
    return svg(162, s);
  };
  /* 1번, 2번, 3번 켜서 만드는 신호의 수 */
  F.p1sig = function () {
    var s = '', cl = { r: [K.fRED, RED], y: [K.fAMB, AMB], g: [K.fGRN, GRN] }, C = [['r', 'y', 'g'], ['rr', 'ry', 'yg'], ['rrr', 'ryg', 'ggy']], N = ['3', '3^2 = 9', '3^3 = 27'], X = [44, 137, 243], i, j, k;
    for (i = 0; i < 3; i++) {
      s += tx(X[i], 16, (i + 1) + '번 켤 때', { z: 12.5 }) + rc(X[i] - 14 - i * 14, 24, 28 + i * 28, 94, K.fGRY, 'none', 0, 6);
      for (j = 0; j < 3; j++) for (k = 0; k <= i; k++) { var c = cl[C[i][j].charAt(k)]; s += ci(X[i] + (k - i / 2) * 22, 38 + j * 22, 8, c[0], c[1], 1.6); }
      s += tx(X[i], 108, i ? '⋮' : ' ', { z: 13 }) + mt(X[i], 138, N[i], { z: 16, b: 1 });
    }
    s += mt(90, 138, '+', { z: 17, c: RED }) + mt(188, 138, '+', { z: 17, c: RED });
    return svg(148, s);
  };
  /* 전체를 두 부분으로 나눈 띠. o = { tot: 전체의 말, seg: [[크기 비, 값, 말, 색 열쇠], …], note } */
  F.p1part = function (o) {
    var s = '', x = 15, W = 270, sum = o.seg.reduce(function (a, q) { return a + q[0]; }, 0);
    s += tx(150, 16, o.tot, { z: 12.5 }) + pa('M15 34 Q15 24 25 24 L140 24 Q150 24 150 19 Q150 24 160 24 L275 24 Q285 24 285 34', 'none', INK, 1.2);
    o.seg.forEach(function (q) { var w = W * q[0] / sum, c = P3C[q[3]]; s += rc(x, 38, w, 36, c[0], c[1] === 'none' ? GRY : c[1], 1.6, 3) + mt(x + w / 2, 62, q[1], { z: 18, b: 1 }) + tx(x + w / 2, 92, q[2], { z: 12, c: c[1] === 'none' ? INK : c[1] }); x += w; });
    if (o.note) s += mt(150, 120, o.note, { z: 17, b: 1 });
    return svg(o.note ? 130 : 102, s);
  };
  /* 함수의 대응. o = { x: [원소], y: [원소], m: [X 의 원소마다 대응하는 Y 의 번호(여럿이면 배열)], fix: 붉게 칠할 X 의 번호들, no: 쓸 수 없는 Y 번호, note, all: 1 이면 v 번째 함수 } */
  F.p1func = function (o, v) {
    var s = '', X = o.x, Y = o.y, h = 26, H = Math.max(X.length, Y.length) * h + 16, y0 = 26, yy = function (i, m) { return y0 + H / 2 + (i - (m - 1) / 2) * h; }, m = o.m, i, j;
    if (o.all) { m = []; for (i = 0; i < X.length; i++) m.push(Math.floor((v || 0) / Math.pow(Y.length, X.length - 1 - i)) % Y.length); }
    s += rc(56, y0, 58, H, fW, INK, 1.4, 28) + rc(186, y0, 58, H, fW, INK, 1.4, 28) + mt(85, 17, 'X', { z: 16, it: 1 }) + mt(215, 17, 'Y', { z: 16, it: 1 });
    for (i = 0; i < X.length; i++) { var a = [].concat(m[i]), hot = o.fix && o.fix.indexOf(i) >= 0; for (j = 0; j < a.length; j++) s += ar(98, yy(i, X.length), 200, yy(a[j], Y.length), hot ? RED : a.length > 1 ? GRY : BLU, hot ? 2 : a.length > 1 ? 1.2 : 1.8); }
    for (i = 0; i < X.length; i++) s += mt(85, yy(i, X.length) + 5, String(X[i]), { z: 15, b: 1 });
    for (i = 0; i < Y.length; i++) s += mt(215, yy(i, Y.length) + 5, String(Y[i]), { z: 15, b: 1, c: o.no && o.no.indexOf(i) >= 0 ? GRY : INK });
    var y = y0 + H + 20;
    if (o.note) { s += lb(150, y, o.note, { z: FX.test(o.note) ? 16 : 12.5, c: FX.test(o.note) ? INK : RED, b: FX.test(o.note) }); y += 10; } else y -= 12;
    return svg(y, s);
  };
  /* 빨간 공 3개와 파란 공 2개: 번호를 붙인 줄 12가지가 번호를 떼면 한 가지 */
  F.p1balls = function () {
    var s = '', c = ['r', 'b', 'r', 'r', 'b'], N = [['1', '4', '2', '3', '5'], ['2', '4', '1', '3', '5'], ['3', '5', '2', '1', '4']], i, j;
    for (i = 0; i < 3; i++) for (j = 0; j < 5; j++) s += ci(24 + j * 25, 22 + i * 27, 10, c[j] === 'r' ? K.fRED : K.fBLU, c[j] === 'r' ? RED : BLU, 1.6) + mt(24 + j * 25, 26.5 + i * 27, N[i][j], { z: 12.5, b: 1 });
    s += tx(74, 102, '⋮', { z: 14 }) + pa('M142 12 Q150 12 150 22 L150 46 Q150 54 158 54 Q150 54 150 62 L150 88 Q150 98 142 98', 'none', INK, 1.4) + ar(161, 54, 176, 54, RED, 1.8);
    for (j = 0; j < 5; j++) s += ci(190 + j * 22, 54, 9, c[j] === 'r' ? K.fRED : K.fBLU, c[j] === 'r' ? RED : BLU, 1.6);
    s += tx(74, 122, '번호를 붙이면', { z: 12.5 }) + mt(74, 142, '3! × 2! = 12', { z: 16, b: 1 }) + tx(234, 122, '번호를 떼면', { z: 12.5 }) + tx(234, 142, '1가지', { z: 14 });
    return svg(152, s);
  };
  /* 마지막(또는 맨 앞) 자리를 먼저 정한 줄. o = { rows: [{ c: [칸의 글자], hot: 번호, t: 오른쪽 글, r: 결과 }] } */
  F.p1line = function (o) {
    var s = '', R = o.rows, y = 10, i, w = o.w || 27, W = Math.max.apply(null, R.map(function (q) { return q.c.length * (w + 4) - 4 + (q.t || q.r ? 12 + Math.max(q.t ? mxw(q.t, 12.5) : 0, q.r ? mw(q.r, 15) : 0) : 0); })), x0 = (300 - W) / 2;
    R.forEach(function (q) {
      for (i = 0; i < q.c.length; i++) { var hot = [].concat(q.hot).indexOf(i) >= 0, x = x0 + i * (w + 4); s += rc(x, y, w, 30, hot ? K.fAMB : fW, hot ? AMB : GRY, hot ? 1.8 : 1.2, 5) + (q.c[i] ? mt(x + w / 2, y + 21, q.c[i], { z: 16, b: 1, c: q.no && hot ? RED : INK }) : ''); }
      var x2 = x0 + q.c.length * (w + 4) + 8; s += (q.t ? tx(x2, y + (q.r ? 11 : 19.5), q.t, { z: 12.5, a: 's' }) : '') + (q.r ? (/[가-힣]/.test(q.r) ? tx(x2, y + 28, q.r, { z: 12.5, a: 's', c: BLU }) : mt(x2, y + (q.t ? 28 : 20), q.r, { z: 14, a: 's', b: 1, c: BLU })) : ''); y += 42;
    });
    return svg(y - 2, s);
  };
  /* 순서가 정해진 것은 같은 문자로 보고 세운 뒤 차례로 넣는다. o = { top: [글자], bot: [글자], note, c2: 둘째 묶음의 글자 } */
  F.p1order = function (o) {
    var s = '', top = (o && o.top) || ['X', 'C', 'X', 'D'], bot = (o && o.bot) || ['A', 'C', 'B', 'D'], n = top.length, st = n > 5 ? 46 : n > 4 ? 52 : 56, w = n > 5 ? 36 : 40, i;
    for (i = 0; i < n; i++) {
      var x = 150 + (i - (n - 1) / 2) * st, t = top[i], hot = t === 'X' || t === 'Y', c = t === 'X' ? [K.fAMB, AMB, K.fRED, RED] : [K.fBLU, BLU, K.fBLU, BLU];
      s += rc(x - w / 2, 14, w, 34, hot ? c[0] : K.fGRY, hot ? c[1] : 'none', 1.6, 5) + mt(x, 38, t, { z: 18, b: 1 }) + rc(x - w / 2, 84, w, 34, hot ? c[2] : K.fGRY, hot ? c[3] : 'none', 1.6, 5) + mt(x, 108, bot[i], { z: 18, b: 1, c: hot ? c[3] : INK });
      if (hot) s += ar(x, 52, x, 80, c[3], 1.6);
    }
    s += tx(150, 140, (o && o.note) || '앞의 X 에 A, 뒤의 X 에 B 를 넣는다', { z: 12.5, c: RED });
    return svg(150, s);
  };
  /* 도로망. o = { m, n: 칸 수, P: 붉은 길 'RRU…', pt: [가로, 세로, 이름], no: 1 이면 지날 수 없는 점, num: 1 이면 교차점마다 수(v 걸음까지), note, r: 오른쪽 글 [[글, 색], …] } */
  F.p1net = function (o, v) {
    var s = '', m = o.m, n = o.n, c = o.c || (o.num ? 50 : 38), W = m * c, x0 = o.r ? 34 : (300 - W) / 2, y0 = 22 + n * c, i, j, X = function (a) { return x0 + a * c; }, Y = function (b) { return y0 - b * c; }, N = [], st = o.num ? (v === undefined ? m + n : v) : 0;
    for (i = 0; i <= m; i++) s += ln(X(i), Y(0), X(i), Y(n), GRY, 1.2);
    for (j = 0; j <= n; j++) s += ln(X(0), Y(j), X(m), Y(j), GRY, 1.2);
    if (o.P) { var x = 0, y = 0, d = 'M' + X(0) + ' ' + Y(0); o.P.split('').forEach(function (ch) { if (ch === 'R') x++; else y++; d += 'L' + X(x) + ' ' + Y(y); }); s += pa(d, 'none', RED, 3.4); }
    for (i = 0; i <= m; i++) { N[i] = []; for (j = 0; j <= n; j++) { N[i][j] = !i && !j ? 1 : (i ? N[i - 1][j] : 0) + (j ? N[i][j - 1] : 0); if (o.num && i + j <= st && (i || j)) { var hot = i + j === st; s += (hot ? ci(X(i), Y(j), 12, PAPER, 'none', 0) : '') + ci(X(i), Y(j), 12, hot ? K.fAMB : PAPER, hot ? AMB : GRY, 1.4) + mt(X(i), Y(j) + 5, String(N[i][j]), { z: 14, b: 1 }); } } }
    if (!o.num) s += ci(X(m), Y(n), 4.5, INK); s += ci(X(0), Y(0), 4.5, INK) + mt(X(0) - 13, Y(0) + 5, 'A', { z: 15 }) + mt(X(m) + (o.num ? 23 : 13), Y(n) + 5, 'B', { z: 15 });
    if (o.pt) s += ci(X(o.pt[0]), Y(o.pt[1]), 6, o.no ? fW : GRN, o.no ? RED : GRN, 2) + (o.no ? ln(X(o.pt[0]) - 4, Y(o.pt[1]) - 4, X(o.pt[0]) + 4, Y(o.pt[1]) + 4, RED, 1.8) + ln(X(o.pt[0]) - 4, Y(o.pt[1]) + 4, X(o.pt[0]) + 4, Y(o.pt[1]) - 4, RED, 1.8) : '') + mt(X(o.pt[0]) + 13, Y(o.pt[1]) - 8, o.pt[2], { z: 15, b: 1, c: o.no ? RED : GRN });
    if (o.r) o.r.forEach(function (q, k) { s += lb(X(m) + 26 + (290 - X(m) - 26) / 2, 40 + k * 24, q[0], { z: FX.test(q[0]) ? 16 : 12.5, c: q[1] || INK, b: 1 }); });
    if (o.note) s += lb(150, y0 + 26, o.note, { z: FX.test(o.note) ? 17 : 12.5, b: FX.test(o.note), c: FX.test(o.note) ? INK : RED });
    return svg(y0 + (o.note ? 36 : 16), s);
  };
  /* ○ 와 칸막이: o.set[v] = { seq: 'oo|o|o', lab: [칸마다 이름], pre: 먼저 준 것의 수(칸마다. 1 이면 모두 1개씩) } */
  F.p1bars = function (o, v) {
    var d = o.set ? o.set[v || 0] : o, seq = d.seq, n = seq.length, w = Math.min(32, 270 / n), x0 = (300 - n * w) / 2, s = '', i, start = x0, k = 0, lab = d.lab || [], used = 0, pre = function (q) { return d.pre ? (d.pre === 1 ? 1 : d.pre[q] || 0) : 0; };
    for (i = 0; i <= n; i++) {
      var ch = seq.charAt(i), x = x0 + i * w + w / 2;
      if (ch === 'o') { var g = used < pre(k); s += ci(x, 38, Math.min(10, w / 2 - 3), g ? K.fGRN : K.fAMB, g ? GRN : AMB, 1.8); used++; }
      if (ch === '|' || i === n) { var end = x0 + i * w; if (lab[k] && end > start) s += lb((start + end) / 2, 77, lab[k], FX.test(lab[k]) ? { z: 14, c: BLU } : { z: 12.5, c: BLU }); if (ch === '|') s += ln(x, 20, x, 56, RED, 3.2); start = end + w; k++; used = 0; }
    }
    if (d.nm) s += tx(150, 14, d.nm, { z: 12.5 });
    return svg(d.lab ? 90 : 66, s);
  };
  /* 홀수는 1개와 2개씩 묶은 것. o = { a: [묶음의 수 셋], nm: [글자 셋] } */
  F.p1odd = function (o) {
    var s = '', i, j;
    for (i = 0; i < 3; i++) { var y = 24 + i * 32; s += mt(34, y + 5, o.nm[i] + ' = ' + (2 * o.a[i] + 1), { z: 16, b: 1 }) + ci(76, y, 8, K.fGRN, GRN, 1.8); for (j = 0; j < o.a[i]; j++) { var x = 94 + j * 48; s += rc(x, y - 12, 42, 24, 'none', AMB, 1.4, 12) + ci(x + 12, y, 7.5, K.fAMB, AMB, 1.6) + ci(x + 30, y, 7.5, K.fAMB, AMB, 1.6); } s += mt(268, y + 5, 'abc'.charAt(i) + ' = ' + o.a[i], { z: 15, c: AMB }); }
    s += tx(76, 116, '1개', { z: 12, c: GRN }) + tx(160, 116, '2개씩 묶은 것', { z: 12, c: AMB });
    return svg(124, s);
  };
  /* 고른 수를 작은 것부터 놓으면 함수가 하나로 정해진다. o = { set: [{ pk: ['2', '2', '4'], op: ['≤', '≤'] }] 또는 그 하나, nm: 아래 이름들 } */
  F.p1mono = function (o, v) {
    var d = o && o.set ? o.set[v || 0] : o && o.pk ? o : { pk: ['2', '2', '4'], op: ['≤', '≤'] }, k = d.pk.length, s = '', st = k > 3 ? 62 : 70, i;
    s += tx(150, 16, d.top || '고른 수를 작은 것부터 놓는다', { z: 12.5, c: BLU });
    for (i = 0; i < k; i++) { var x = 150 + (i - (k - 1) / 2) * st; s += rc(x - 21, 26, 42, 34, K.fAMB, AMB, 1.6, 6) + mt(x, 50, d.pk[i], { z: 19, b: 1 }) + ar(x, 64, x, 82, GRY, 1.3) + mt(x, 100, d.nm ? d.nm[i] : 'f(' + (i + 1) + ')', { z: 15 }); if (i < k - 1) s += mt(x + st / 2, 49, d.op[i], { z: 17, c: RED }); }
    s += tx(150, 126, d.note || '고르기만 하면 함수가 하나로 정해진다', { z: 12.5 });
    return svg(136, s);
  };

  // ════════ 순열과 조합 (P1) · 글 ════════
  L.add('P1', [
    // ───────── 1. 순열과 조합 되짚기 ─────────
    { id: 'base', n: '순열과 조합 되짚기', s: '줄을 세우는가, 뽑기만 하는가', ty: [], chk: [],
      gist: { f: ['p1group'], box: ['서로 다른 n개에서 r개를 택할 때<br>' + NB('(단, 1 ≤ r ≤ n)'), '순열 ' + NB(Pn('n', 'r') + ' = n(n − 1) … (n − r + 1)'), '조합 ' + NB(Cn('n', 'r') + ' = ' + fr(Pn('n', 'r'), 'r!'))],
        t: ['뽑아서 줄을 세우면 <b>순열</b>, 뽑기만 하면 <b>조합</b>이다. 뽑은 r개를 줄 세우는 r! 가지가 조합에서는 한 가지로 묶인다.'] },
      cards: [
        { k: 'hook', h: '이어서 하면 곱하고, 하나만 하면 더한다', f: ['p1road'], ctl: { k: 'tabs', o: ['이어서 탄다', '하나만 탄다'], v: 0 },
          t0: ['집에서 학교까지 가는 방법의 수를 센다.'],
          cap: function (v) { return ['집에서 역까지 버스 3가지, 역에서 학교까지 지하철 2가지를 <em>이어서</em> 탄다. 버스 하나마다 지하철이 2가지씩이므로 3 × 2 = 6가지다.', '버스로 한 번에 가는 방법이 3가지, 지하철로 한 번에 가는 방법이 2가지다. 그중 <em>하나만</em> 타므로 3 + 2 = 5가지다.'][v]; },
          box: ['곱의 법칙: ' + UP('사건 A 가 일어나는 경우가 m가지이고 그 각각에 대하여 사건 B 가 일어나는 경우가 n가지이면, A 와 B 가 <b>잇달아</b> 일어나는 경우의 수는') + ' m × n', '합의 법칙: ' + UP('두 사건 A, B 가 동시에 일어나지 않을 때, 경우의 수가 각각 m, n 이면 A <b>또는</b> B 가 일어나는 경우의 수는') + ' m + n'],
          t: ['여러 가지 순열과 조합의 수는 모두 이 두 법칙에서 나온다. 자리를 차례로 채우면 곱하고, 경우를 나누어 세면 더한다.'] },
        { k: 'see', h: '줄을 세우는 수',
          t0: [UP('A, B, C, D, E 의 5명 가운데 3명을 뽑아 한 줄로 세운다.')],
          f: ['p1slots', { n: [5, 4, 3], note: '앞에 선 사람은 다시 설 수 없다', res: '5 × 4 × 3 = 60' }],
          t: ['1번째 자리에는 5명 가운데 누구나 설 수 있다. 2번째 자리에는 남은 4명, 3번째 자리에는 남은 3명이 설 수 있다.', '서로 다른 n개에서 r개를 택해 한 줄로 세우는 것을 <b>순열</b>이라 하고, 그 수를 ' + cn('n', 'r', 'P') + ' 로 쓴다. 위의 수는 ' + cn(5, 3, 'P') + ' = 60 이다.'] },
        { k: 'rule', h: '순열과 계승', f: ['p1canc'],
          box: ['서로 다른 n개에서 r개를 택해 일렬로 나열하는 순열의 수는', NB(cn('n', 'r', 'P') + ' = n(n − 1) … (n − r + 1)') + ' ' + NB('(단, 1 ≤ r ≤ n)'), NB(cn('n', 'r', 'P') + ' = ' + fr('n!', '(n − r)!')) + ' ' + NB('(단, 0 ≤ r ≤ n)'), NB('n! = n(n − 1) … 2 × 1,') + ' ' + NB('0! = 1,') + ' ' + NB(cn('n', '0', 'P') + ' = 1')],
          ex: [cn(5, 3, 'P') + ' = 5 × 4 × 3 = 60', '4! = 4 × 3 × 2 × 1 = 24', cn(5, 3, 'P') + ' = ' + fr('5!', '2!') + ' = ' + fr('120', '2') + ' = 60'],
          t: ['n 부터 1씩 줄여 가며 r개를 곱한다. 5! 을 2! 로 나누면 뒤의 2 × 1 이 지워지고 앞의 3개만 남는다. 그래서 순열의 수를 계승으로도 쓸 수 있다.', 'n개를 모두 세우는 수는 n 부터 1 까지를 모두 곱한 것이다. 이것을 n 의 <b>계승</b>이라 하고 n! 로 쓴다. 3! = 6, 4! = 24, 5! = 120 이다.', '0! = 1 과 ' + cn('n', '0', 'P') + ' = 1 은 그렇게 정한 값이다. 이렇게 정하면 계승으로 쓴 식이 r = n 일 때와 r = 0 일 때에도 성립한다.', [cn('n', 'n', 'P') + ' = ' + fr('n!', '0!') + ' = n!', cn('n', '0', 'P') + ' = ' + fr('n!', 'n!') + ' = 1']] },
        { k: 'see', h: '뽑기만 하면 순서가 사라진다', f: ['p1group'],
          t: [UP('이번에는 5명 가운데 3명을 <em>뽑기만</em> 한다. <span class="nbu">A, B, C 를</span> 뽑았다면, 이 셋을 줄 세우는 3! = 6가지가 모두 같은 한 가지가 된다.'), '줄 세운 60가지가 6가지씩 묶인다. 60 ÷ 6 = 10묶음이다. 뽑는 방법은 10가지다.'] },
        { k: 'rule', h: '조합', f: ['p1keep'],
          box: ['서로 다른 n개에서 r개를 택하는 조합의 수는 ' + NB('(단, 0 ≤ r ≤ n)'), NB(cn('n', 'r', 'C') + ' = ' + fr(cn('n', 'r', 'P'), 'r!') + ' = ' + fr('n!', 'r!(n − r)!')), NB(cn('n', 'r', 'C') + ' = ' + cn('n', 'n − r', 'C') + ',') + ' ' + NB(cn('n', '0', 'C') + ' = 1')],
          ex: [cn(5, 3, 'C') + ' = ' + fr(cn(5, 3, 'P'), '3!') + ' = ' + fr('60', '6') + ' = 10', cn(5, 3, 'C') + ' = ' + cn(5, 2, 'C') + ' = ' + fr('5 × 4', '2 × 1') + ' = 10'],
          t: ['서로 다른 n개에서 순서를 생각하지 않고 r개를 택하는 것을 <b>조합</b>이라 하고, 그 수를 ' + cn('n', 'r', 'C') + ' 로 쓴다.', '5명에서 3명을 뽑는 것은 남길 2명을 고르는 것과 같다. 그래서 ' + cn(5, 3, 'C') + ' = ' + cn(5, 2, 'C') + ' 이다. 작은 쪽으로 바꿔 계산하면 편하다.'] },
        { k: 'trap', h: '세우는가, 뽑기만 하는가', q: '5명 가운데 대표 2명을 뽑는 경우의 수는?',
          f: ['p1pair'],
          bad: '1번째로 5명, 2번째로 4명을 뽑을 수 있으므로 5 × 4 = 20 이다.', good: UP('대표 둘 사이에는 구별이 없다. A 와 B 를 뽑은 것과 B 와 A 를 뽑은 것은 같다. 20 ÷ 2 = 10 이다.'),
          t: ['뽑힌 것들의 자리나 역할이 서로 다르면 순열, 구별이 없으면 조합이다. 회장과 부회장을 뽑으면 순열이고, 대표 2명을 뽑으면 조합이다.'] }
      ] },
    // ───────── 2. 중복순열 ─────────
    { id: 'rep', n: '중복순열', s: '자리마다 처음부터 다시 고른다', ty: ['rep'], chk: ['P1.rep'],
      gist: { f: ['p1slots', { n: [4, 4, 4], note: '자리마다 처음부터 다시 고른다', res: '4 × 4 × 4 = 4^3 = 64' }], box: ['서로 다른 n개에서 중복을 허용하여', 'r개를 택해 일렬로 나열하는 경우의 수는', NB(Pi('n', 'r') + ' = ' + sp('n', 'r'))],
        t: ['다시 골라도 되면 자리마다 가짓수가 줄지 않는다. 그림은 서로 다른 숫자 4개로 세 자리 번호를 만들 때다.'] },
      cards: [
        { k: 'hook', h: '다시 써도 되는 번호',
          t0: ['숫자 1, 2, 3, 4 로 세 자리 번호를 만든다. 한 번 쓴 숫자를 다시 쓸 수 없을 때와 다시 써도 될 때를 견준다.'],
          f: ['p1slots', { set: [{ n: [4, 3, 2], note: '쓴 숫자는 빠진다', res: '4 × 3 × 2 = 24' }, { n: [4, 4, 4], note: '자리마다 처음부터 다시 고른다', res: '4 × 4 × 4 = 64' }] }],
          ctl: { k: 'tabs', o: ['다시 못 쓴다', '다시 써도 된다'], v: 0 },
          cap: function (v) { return ['고를 수 있는 숫자가 하나씩 줄어든다. 순열 ' + cn(4, 3, 'P') + ' = 24 이다.', '자리마다 4가지 그대로다. 4 를 3번 곱해 64 다.'][v]; },
          t: ['다시 골라도 되면 줄어드는 것이 없다. 자리마다 같은 수를 곱하므로 거듭제곱이 된다.'] },
        { k: 'see', h: '표로 모두 세어 보기', f: ['p1tab', { r: [1, 2, 3], c: [1, 2, 3], on: function (a, b) { return a === b ? 'c' : 'x'; }, note: '누런 칸은 같은 숫자를 다시 쓴 것' }],
          t0: ['숫자 1, 2, 3 으로 두 자리 자연수를 만든다. 같은 숫자를 다시 써도 된다.'],
          t: ['십의 자리에 3가지가 올 수 있고, 그 각각에 대하여 일의 자리에도 3가지가 올 수 있다. 표의 칸은 모두 3 × 3 = 9개다.', '11, 22, 33 은 같은 숫자를 다시 쓴 경우다. 이 3개를 빼면 서로 다른 숫자를 쓰는 순열 ' + Pn(3, 2) + ' = 6 이 된다.'] },
        { k: 'rule', h: '중복순열', f: ['p1slots', { n: ['n', 'n', '…', 'n'], lab: ['1번째', '2번째', '', '마지막'], note: '자리마다 처음부터 다시 고른다', res: 'n × n × … × n = n^r' }],
          box: ['서로 다른 n개에서 중복을 허용하여 r개를 택해 일렬로 나열하는 순열을 <b>중복순열</b>이라 하고, 그 수를 ' + Pi('n', 'r') + ' 로 나타낸다.', NB(Pi('n', 'r') + ' = ' + sp('n', 'r'))],
          ex: [NB(Pi(4, 3) + ' = 4<sup>3</sup> = 64'), NB(Pi(2, 5) + ' = 2<sup>5</sup> = 32')],
          t: ['밑 n 은 고를 수 있는 것의 개수이고, 지수 r 은 채울 자리의 개수다. Π 는 파이라고 읽는다.', '순열 ' + Pn('n', 'r') + ' 에서는 r 이 n 보다 클 수 없지만, 중복순열에서는 r 이 n 보다 커도 된다. 숫자 1, 2 만으로 다섯 자리 번호를 만드는 경우의 수는 ' + Pi(2, 5) + ' 이다.', '문제에 따라 ‘중복을 허락하여’라고도 쓴다. 뜻은 같다.'] },
        { k: 'walk', h: '자연수의 개수', q: '숫자 1, 2, 3, 4, 5 중에서 중복을 허락하여 3개를 택해 일렬로 나열하여 만들 수 있는 세 자리 자연수의 개수는?',
          steps: [['백의 자리, 십의 자리, 일의 자리에 각각 5가지씩 올 수 있다.', '앞에서 쓴 숫자를 다시 써도 되므로 가짓수가 줄지 않는다.', ['p1slots', { n: [5, 5, 5], lab: ['백의 자리', '십의 자리', '일의 자리'], note: '자리마다 1, 2, 3, 4, 5 가 모두 올 수 있다' }]], [NB(Pi(5, 3) + ' = 5<sup>3</sup> = 125'), '서로 다른 5개에서 중복을 허용하여 3개를 택하는 중복순열이다.']], a: '125' },
        { k: 'walk', h: '기호의 뜻으로 n, r 구하기', q: NB(Pi('n', 2) + ' = 36') + ' 을 만족시키는 자연수 n 과 ' + NB(Pi(2, 'r') + ' = 32') + ' 를 만족시키는 자연수 r 에 대하여 n + r 의 값은?',
          steps: [[NB(Pi('n', 2) + ' = ' + sp('n', 2) + ' = 36'), '자리가 2개이고 자리마다 n가지다.', ['p1slots', { n: ['n', 'n'], res: 'n^2 = 36' }]], ['n 은 자연수이므로 n = 6', sp('n', 2) + ' = 36 의 해는 6 과 −6 이고, 이 가운데 자연수는 6 이다.'], [NB(Pi(2, 'r') + ' = ' + sp(2, 'r') + ' = 32 = 2<sup>5</sup>'), '32 를 2 의 거듭제곱으로 고친다.'], ['r = 5 이므로 n + r = 11', '']], a: '11' },
        { k: 'trap', h: '밑과 지수를 뒤바꾸는 실수', q: '서로 다른 3개에서 중복을 허용하여 4개를 택해 일렬로 나열하는 경우의 수는?', f: ['p1slots', { n: [3, 3, 3, 3], note: '자리는 4개, 자리마다 3가지' }],
          bad: NB('4<sup>3</sup> = 64') + ' 가지다.', good: NB(Pi(3, 4) + ' = 3<sup>4</sup> = 81') + ' 가지다.',
          t: ['자리가 4개이므로 3 을 4번 곱한다. 숫자가 헷갈릴 때는 <em>자리를 먼저 그리고</em> 칸마다 몇 가지가 올 수 있는지 적는다.'] }
      ] },
    // ───────── 3. 고르는 쪽과 골라지는 쪽 ─────────
    { id: 'pick', n: '무엇이 무엇을 고르는가', s: '하나씩만 정해지는 쪽이 고르는 쪽이다', ty: ['mail'], chk: ['P1.mail'],
      gist: { f: ['p1mail'], box: ['r개가 저마다 서로 다른 n개 가운데 하나씩 고르고', '서로 같은 것을 골라도 될 때 경우의 수는', NB(Pi('n', 'r') + ' = ' + sp('n', 'r'))],
        t: ['고르는 쪽의 수가 곱하는 횟수 r 이고, 골라지는 쪽의 수가 n 이다.', '그림은 편지 3통이 저마다 우체통 2개 가운데 하나를 고르는 모습이다.'] },
      cards: [
        { k: 'hook', h: '무엇을 몇 번 곱하는가', f: ['p1mail'],
          t: ['서로 다른 편지 3통을 우체통 2개에 넣는다. 편지마다 들어갈 우체통을 하나씩 고른다. 편지 1 이 2가지, 편지 2 가 2가지, 편지 3 이 2가지다.', '<em>고르는 쪽</em>이 한 번씩 고른다. 고르는 쪽의 수가 곱하는 횟수 r 이고, 골라지는 쪽의 수가 n 이다.'] },
        { k: 'rule', h: '고르는 쪽이 지수다', f: ['p1pick', { top: ['1', '2', '3', '4'], tl: '학생', bot: ['가', '나', '다'], bl: '동아리', sel: [0, 2, 2, 1], res: '3 × 3 × 3 × 3 = 3^4 = 81' }], cap: '학생 4명이 저마다 동아리 3개 가운데 하나를 고른 모습이다.',
          box: ['r개가 저마다 서로 다른 n개 가운데 하나씩 고르고', '서로 같은 것을 골라도 될 때 경우의 수는', NB(Pi('n', 'r') + ' = ' + sp('n', 'r'))],
          ex: ['학생 4명이 저마다 동아리 3개 가운데 한 곳을 고르는 경우의 수는 ' + NB(Pi(3, 4) + ' = 3<sup>4</sup> = 81')],
          rh: ['고르는 쪽', '골라지는 쪽'], rows: [['편지 3통', '우체통 2개, ' + NB('2<sup>3</sup> = 8')], ['학생 4명', '동아리 3개, ' + NB('3<sup>4</sup> = 81')], ['○, ✕ 문제 5개', '답 2가지, ' + NB('2<sup>5</sup> = 32')]],
          t: ['편지 한 통은 우체통 하나에만 들어간다. 학생 한 명은 동아리 하나에만 들어간다. 이렇게 <em>하나씩만 정해지는 쪽</em>이 고르는 쪽이다.', '골라지는 쪽에는 아무도 고르지 않은 것이 있어도 되고, 여럿이 고른 것이 있어도 된다.'] },
        { k: 'walk', h: '사람마다 하나씩 낸다', q: '3명이 가위바위보를 한 번 할 때, 나올 수 있는 모든 경우의 수는?',
          steps: [['사람마다 가위, 바위, 보 3가지 가운데 하나를 낸다.', '고르는 쪽은 사람 3명, 골라지는 쪽은 3가지다.'], ['앞사람이 낸 것을 뒷사람도 낼 수 있다. 3 × 3 × 3', '서로 다른 3개에서 중복을 허용하여 3개를 택하는 중복순열이다.', ['p1pick', { top: ['1', '2', '3'], tl: '사람', bot: ['가위', '바위', '보'], bl: '내는 것', sel: [0, 2, 0], res: '3 × 3 × 3' }]], [cn(3, 3, 'Π') + ' = 3<sup>3</sup> = 27', '']], a: '27' },
        { k: 'walk', h: '○ 또는 ✕ 로 답하기', q: '○ 또는 ✕ 로 답하는 문제 6개에 모두 답하는 경우의 수는?',
          steps: [['문제마다 ○, ✕ 의 2가지 가운데 하나를 고른다.', '고르는 쪽은 문제 6개, 골라지는 쪽은 2가지다.', ['p1pick', { top: ['1', '2', '3', '4', '5', '6'], tl: '문제', bot: ['○', '✕'], bl: '답', sel: [0, 1, 1, 0, 1, 0], res: '2 × 2 × 2 × 2 × 2 × 2' }]], [NB(Pi(2, 6) + ' = 2<sup>6</sup> = 64'), '서로 다른 2개에서 중복을 허용하여 6개를 택하는 중복순열이다.']], a: '64' },
        { k: 'walk', h: '같은 곳을 고르는 두 사람', q: UP('A, B 를 포함한 학생 4명이 서로 다른 동아리 3개 가운데 한 곳에 각각 가입할 때, A 와 B 가 같은 동아리에 가입하는 경우의 수는?') + ' ' + NB('(단, 가입한 학생이') + ' 없는 동아리가 있어도 된다.)',
          steps: [[UP('A 와 B 는 함께 움직이므로 한 사람으로 본다.'), 'A 가 고르면 B 는 저절로 정해진다.'.replace(/[AB]/g, function (m) { return UP(m); }), ['p1pick', { top: ['A', 'B', '1', '2'], tl: '학생', bot: ['가', '나', '다'], bl: '동아리', sel: [1, 1, 0, 2], tie: 2, res: '3 × 3 × 3' }]], ['묶음을 한 사람으로 세면 고르는 쪽은 모두 3명이다.', '골라지는 쪽은 동아리 3개다.'], [NB(Pi(3, 3) + ' = 3<sup>3</sup> = 27'), '']], a: '27' },
        { k: 'trap', h: 'n 과 r 을 바꿔 곱하는 실수', q: '서로 다른 편지 3통을 우체통 2개에 넣는 경우의 수는?',
          f: ['p1mail'],
          bad: '우체통이 2개, 편지가 3통이므로 3<sup>2</sup> = 9 다.', good: '고르는 쪽은 편지다. 편지 3통이 저마다 2가지 가운데 하나를 고르므로 2<sup>3</sup> = 8 이다.',
          t: ['우체통이 편지를 고른다고 보면 편지 하나가 두 우체통에 들어가는 일이 생긴다. 하나씩만 정해지는 쪽이 고르는 쪽이다.'] }
      ] },
    // ───────── 4. 자연수 만들기 ─────────
    { id: 'num', n: '자연수와 신호 만들기', s: '조건이 걸린 자리부터 채운다', ty: ['zero'], chk: ['P1.zero'],
      gist: { f: ['p1slots', { n: [3, 4, 4], lab: ['맨 앞자리', '2번째 자리', '3번째 자리'], hot: 0, note: '맨 앞자리에는 0 이 올 수 없다', res: '3 × 4 × 4 = 48' }], box: ['0 을 포함한 서로 다른 숫자 n개에서', '중복을 허용하여 만드는 r자리 자연수의 개수는', NB('(n − 1) × ' + Pi('n', 'r − 1')) + ' ' + NB('(단, n ≥ 2, r ≥ 2)')],
        t: ['맨 앞자리에는 0 을 뺀 (n − 1)가지가, 나머지 (r − 1)자리에는 모든 숫자가 올 수 있다.', '그림은 숫자 0, 1, 2, 3 으로 세 자리 자연수를 만들 때다.'] },
      cards: [
        { k: 'hook', h: '02 는 두 자리 자연수일까', f: ['p1tab', { r: [0, 1, 2], c: [0, 1, 2], on: function (a) { return a ? 'a' : 'n'; }, note: '0 으로 시작하면 두 자리 자연수가 아니다' }],
          t0: ['숫자 0, 1, 2 를 중복하여 써서 두 자리 자연수를 만든다.'],
          t: ['두 자리를 아무렇게나 채우면 3 × 3 = 9가지다. 그런데 00, 01, 02 는 두 자리 자연수가 아니다.', '십의 자리에는 1, 2 의 2가지만 올 수 있고, 일의 자리에는 0 도 올 수 있으므로 3가지다. 두 자리 자연수는 2 × 3 = 6개다.'] },
        { k: 'rule', h: '조건이 걸린 자리를 먼저', f: ['p1slots', { n: [3, 4, 4, 4], lab: ['맨 앞자리', '2번째', '3번째', '4번째'], hot: 0, note: '숫자 0, 1, 2, 3 으로 만드는 네 자리 자연수', res: '3 × 4^3 = 192' }],
          box: ['숫자를 중복하여 써서 자연수를 만들 때', NO('①') + '맨 앞자리에는 0 이 올 수 없다.', NO('②') + '짝수나 홀수처럼 조건이 걸린 자리를 먼저 채운다.', NO('③') + '나머지 자리에는 주어진 숫자가 모두 올 수 있다.'],
          ex: ['숫자 0, 1, 2, 3 으로 만드는 네 자리 자연수의 개수는 ' + NB('3 × ' + Pi(4, 3) + ' =') + ' ' + NB('3 × 64 = 192')],
          t: ['자리마다 올 수 있는 가짓수를 정한 다음 모두 곱한다. 자리를 차례로 채우는 일이므로 곱의 법칙을 쓴다.', '일의 자리의 숫자가 0, 2, 4, 6, 8 이면 짝수이고, ' + NB('1, 3, 5, 7, 9 이면') + ' 홀수다.'] },
        { k: 'walk', h: '0 이 끼어 있을 때', q: '숫자 0, 1, 2, 3 중에서 중복을 허락하여 3개를 택해 일렬로 나열하여 만들 수 있는 세 자리 자연수의 개수는?',
          steps: [['맨 앞자리에는 0 이 올 수 없다. <span class="nbu">1, 2, 3 의</span> 3가지다.', '012 는 세 자리 자연수가 아니다.'], ['나머지 2자리에는 0 도 올 수 있다. 각각 4가지씩이므로 ' + cn(4, 2, 'Π') + ' = 4<sup>2</sup> = 16', ''], ['3 × 16 = 48', '', ['p1slots', { n: [3, 4, 4], lab: ['맨 앞자리', '2번째 자리', '3번째 자리'], note: '맨 앞자리에는 0 이 올 수 없다', res: '3 × 4 × 4 = 48' }]]], a: '48' },
        { k: 'walk', h: '짝수의 개수', q: '숫자 0, 1, 2, 3, 4 중에서 중복을 허락하여 3개를 택해 일렬로 나열하여 만들 수 있는 세 자리 자연수 중에서 짝수의 개수는?',
          steps: [['일의 자리에는 0, 2, 4 의 3가지가 올 수 있다.', '짝수이려면 일의 자리의 숫자가 짝수이어야 한다.'], ['백의 자리에는 0 을 뺀 4가지, 십의 자리에는 5가지가 올 수 있다.', '조건이 없는 십의 자리에는 주어진 숫자가 모두 올 수 있다.', ['p1slots', { n: [4, 5, 3], lab: ['백의 자리', '십의 자리', '일의 자리'], dg: ['1, 2, 3, 4', '0, 1, 2, 3, 4', '0, 2, 4'] }]], ['4 × 5 × 3 = 60', '']], a: '60' },
        { k: 'walk', h: '횟수를 나누어 더하기', q: '빨간색, 노란색, 초록색 등을 한 번에 하나씩 켜서 신호를 만든다. 등을 1번 이상 3번 이하로 켜서 만들 수 있는 서로 다른 신호의 개수는?',
          steps: [['등을 k번 켜서 만들 수 있는 신호는 ' + NB(Pi(3, 'k') + ' = ' + sp(3, 'k')) + ' 개다.', '켤 때마다 3가지 색 가운데 하나를 고른다.'], ['켜는 횟수가 다르면 서로 다른 신호다.', '1번, 2번, 3번 켜는 경우는 동시에 일어나지 않으므로 합의 법칙을 쓴다.', ['p1sig']], [NB('3 + 3<sup>2</sup> + 3<sup>3</sup> =') + ' ' + NB('3 + 9 + 27 = 39'), '']], a: '39' },
        { k: 'walk', h: '‘적어도’는 전체에서 뺀다', q: '숫자 1, 2, 3 중에서 중복을 허락하여 4개를 택해 일렬로 나열하여 만들 수 있는 네 자리 자연수 중에서 1 이 적어도 하나 포함되는 자연수의 개수는?',
          steps: [['만들 수 있는 네 자리 자연수는 모두 ' + NB(Pi(3, 4) + ' = 3<sup>4</sup> = 81') + ' 개다.', '1 이 1개, 2개, 3개, 4개인 경우를 따로 세는 것보다 전체에서 빼는 편이 쉽다.'], ['1 이 하나도 없는 자연수는 ' + NB(Pi(2, 4) + ' = 2<sup>4</sup> = 16') + ' 개다.', '2, 3 만으로 네 자리를 채운다.'], ['81 − 16 = 65', '', ['p1part', { tot: '네 자리 자연수 81개', seg: [[65, '65', '1 이 적어도 하나 포함', 'a'], [16, '16', '1 이 없음', 'x']] }]]], a: '65' },
        { k: 'trap', h: '맨 앞자리의 0 을 잊는 실수', q: '숫자 0, 1, 2 중에서 중복을 허락하여 4개를 택해 일렬로 나열하여 만들 수 있는 네 자리 자연수의 개수는?', f: ['p1slots', { n: [2, 3, 3, 3], lab: ['맨 앞자리', '2번째', '3번째', '4번째'], hot: 0, note: '맨 앞자리에는 1, 2 만 올 수 있다' }],
          bad: '자리마다 3가지씩이므로 ' + NB('3<sup>4</sup> = 81') + ' 이다.', good: '맨 앞자리에는 0 이 올 수 없으므로 ' + NB('2 × 3<sup>3</sup> = 54') + ' 이다.',
          t: ['81 에는 0012 나 0201 처럼 0 으로 시작하는 것 ' + NB('3<sup>3</sup> = 27') + ' 개가 들어 있다. ' + NB('81 − 27 = 54 로도') + ' 확인할 수 있다.'] }
      ] },
    // ───────── 5. 함수의 개수 ─────────
    { id: 'func', n: '함수의 개수', s: '정의역의 원소가 저마다 하나씩 고른다', ty: [], chk: ['P1.rep'],
      gist: { f: ['p1func', { x: [1, 2, 3], y: ['a', 'b'], m: [[0, 1], [0, 1], [0, 1]], note: '2 × 2 × 2 = 2^3 = 8' }], box: ['집합 X 의 원소가 r개, 집합 Y 의 원소가 n개일 때', 'X 에서 Y 로의 함수의 개수는 ' + NB(Pi('n', 'r') + ' = ' + sp('n', 'r'))],
        t: ['X 의 원소가 저마다 Y 의 원소를 하나씩 고른다. 여럿이 같은 원소를 골라도 되므로 중복순열이다.'] },
      cards: [
        { k: 'hook', h: '함수 8개를 모두 넘겨 보기', f: ['p1func', { x: [1, 2, 3], y: ['a', 'b'], all: 1 }], ctl: { k: 'step', min: 0, max: 7, v: 0, dn: '◀ 앞 함수', up: '다음 함수 ▶', lab: function (v) { return (v + 1) + '번째 함수'; } },
          t0: ['집합 X = {1, 2, 3} 에서 집합 Y = {a, b} 로의 함수를 차례로 그려 본다.'],
          cap: function (v) { var q = [v >> 2 & 1, v >> 1 & 1, v & 1].map(function (k) { return 'ab'.charAt(k); }); return NB('f(1) = ' + q[0] + ',') + ' ' + NB('f(2) = ' + q[1] + ',') + ' ' + NB('f(3) = ' + q[2]); },
          t: ['함수는 X 의 원소 하나하나에 Y 의 원소가 <em>하나씩</em> 정해지는 것이다. 1, 2, 3 이 저마다 a 와 b 가운데 하나를 고르므로 함수는 2 × 2 × 2 = 8개다.'] },
        { k: 'rule', h: '함수와 일대일함수', f: ['p1slots', { set: [{ n: [4, 4, 4], lab: ['f(1)', 'f(2)', 'f(3)'], note: '같은 값을 또 골라도 된다', res: '4 × 4 × 4 = 64' }, { n: [4, 3, 2], lab: ['f(1)', 'f(2)', 'f(3)'], note: '앞에서 고른 값은 다시 고를 수 없다', res: '4 × 3 × 2 = 24' }] }], ctl: { k: 'tabs', o: ['함수', '일대일함수'], v: 0 },
          cap: function (v) { return ['X 의 원소가 3개, Y 의 원소가 4개일 때 함수의 개수다. 중복순열 ' + Pi(4, 3) + ' 이다.', 'X 의 원소가 3개, Y 의 원소가 4개일 때 일대일함수의 개수다. 순열 ' + Pn(4, 3) + ' 이다.'][v]; },
          box: ['집합 X 의 원소가 r개, 집합 Y 의 원소가 n개일 때', 'X 에서 Y 로의 함수의 개수는 ' + NB(Pi('n', 'r') + ' = ' + sp('n', 'r')), 'X 에서 Y 로의 일대일함수의 개수는 ' + NB(Pn('n', 'r') + ' ' + NB('(단, r ≤ n)'))],
          ex: [NB('X = {1, 2, 3}, Y = {4, 5, 6, 7} 일 때'), '함수는 ' + NB(Pi(4, 3) + ' = 64개') + ', 일대일함수는 ' + NB(Pn(4, 3) + ' = 24개')],
          t: ['일대일함수는 X 의 서로 다른 원소에 Y 의 서로 다른 원소가 대응하는 함수다. 그래서 중복을 허용하지 않는 순열로 센다.'] },
        { k: 'walk', h: '함숫값 하나가 정해져 있을 때', q: '두 집합 X = {1, 2, 3, 4}, Y = {1, 2, 3} 에 대하여 f(1) = 2 를 만족시키는 함수 ' + NB('f : X → Y 의') + ' 개수는?',
          steps: [['f(1) 은 이미 2 로 정해져 있다.', '조건이 걸린 원소를 먼저 정한다.', ['p1func', { x: [1, 2, 3, 4], y: [1, 2, 3], m: [1, [0, 1, 2], [0, 1, 2], [0, 1, 2]], fix: [0] }]], ['2, 3, 4 가 저마다 Y 의 원소 3개 가운데 하나를 고른다.', '남은 원소에는 조건이 없다.'], [NB(Pi(3, 3) + ' = 3<sup>3</sup> = 27'), '']], a: '27' },
        { k: 'walk', h: '함숫값에 조건이 있을 때', q: '두 집합 X = {1, 2, 3}, Y = {1, 2, 3, 4} 에 대하여 f(1) × f(2) 의 값이 홀수인 함수 ' + NB('f : X → Y 의') + ' 개수는?',
          steps: [['f(1) 과 f(2) 가 모두 홀수이어야 한다.', '두 수의 곱이 홀수이려면 두 수가 모두 홀수이어야 한다.'], ['f(1), f(2) 는 각각 1, 3 의 2가지, f(3) 은 4가지다.', 'f(3) 에는 조건이 없다.', ['p1slots', { n: [2, 2, 4], lab: ['f(1)', 'f(2)', 'f(3)'], dg: ['1, 3', '1, 3', '1, 2, 3, 4'] }]], ['2 × 2 × 4 = 16', '']], a: '16' },
        { k: 'walk', h: '치역과 공역이 같을 때', q: '집합 X = {1, 2, 3, 4} 에서 집합 Y = {a, b} 로의 함수 중에서 치역과 공역이 같은 함수의 개수는?',
          steps: [['모든 함수의 개수는 ' + NB(Pi(2, 4) + ' = 2<sup>4</sup> = 16'), 'X 의 원소 4개가 저마다 2가지씩 고른다.'], ['치역이 {a} 인 함수가 1개, 치역이 {b} 인 함수가 1개다.', '모두 a 로 보내거나 모두 b 로 보내면 치역이 공역과 같지 않다.'], ['16 − 2 = 14', 'a 와 b 가 모두 함숫값으로 쓰이는 함수만 남는다.', ['p1part', { tot: '모든 함수 16개', seg: [[14, '14', '치역이 {a, b}', 'a'], [2, '2', '한쪽만', 'x']] }]]], a: '14' },
        { k: 'trap', h: '고르는 쪽을 뒤바꾸는 실수', q: '원소가 3개인 집합 X 에서 원소가 2개인 집합 Y 로의 함수의 개수는?', f: ['p1func', { x: [1, 2, 3], y: ['a', 'b'], m: [0, 1, 1] }],
          bad: 'X 의 원소가 3개, Y 의 원소가 2개이므로 ' + NB('3<sup>2</sup> = 9') + ' 다.', good: '고르는 쪽은 X 의 원소 3개다. 저마다 2가지 가운데 하나를 고르므로 ' + NB('2<sup>3</sup> = 8') + ' 이다.',
          t: ['Y 의 원소가 X 의 원소를 고른다고 보면, a 와 b 가 모두 1 을 골라 1 의 함숫값이 2개가 되는 일이 생긴다. 이런 대응은 함수가 아니다.'] }
      ] },
    // ───────── 6. 같은 것이 있는 순열 ─────────
    { id: 'same', n: '같은 것이 있는 순열', s: '똑같은 것끼리 바꿔도 티가 나지 않는다', ty: ['word', 'adj'], chk: ['P1.word', 'P1.adj'],
      gist: { f: ['p1twin'], box: ['n개 가운데 같은 것이 각각 p개, q개, …, r개 있을 때', '모두 일렬로 나열하는 순열의 수는', NB(fr('n!', 'p! q! … r!')) + ' ' + NB('(단, p + q + … + r = n)')],
        t: ['모두 다르다고 보고 세운 n! 가지에서, 같은 것끼리 자리를 바꾼 줄들이 한 가지로 겹친다. 겹친 만큼 나눈다.', '그림에서는 a, a, b 를 나열하는 경우의 수가 ' + NB(fr('3!', '2!') + ' = 3') + ' 이다.'] },
      gk: { adj: { f: ['p1tie'], box: [NO('①') + '이웃하는 것을 한 묶음으로 본다.', NO('②') + '묶음과 나머지를 일렬로 나열한다.', NO('③') + '묶음 안의 것들이 서로 다르면 묶음 안에서 자리를 바꾸는 수를 곱한다.'], t: ['묶음 안의 것들이 서로 같으면 자리를 바꿔도 같은 줄이므로 더 곱하지 않는다.', '그림은 a, a, b, b, c 에서 두 a 가 이웃할 때다. ' + NB(fr('4!', '2!') + ' = 12') + ' 가지다.'] } },
      cards: [
        { k: 'hook', h: '번호표를 떼면', f: ['p1twin'],
          t: ['a, a, b 세 문자를 한 줄로 늘어놓는다. 두 a 에 번호표를 붙여 서로 다른 문자로 보면 3! = 6가지다.', '번호표를 떼면 두 a 가 자리만 바꾼 2줄이 똑같아진다. 6줄이 2줄씩 겹쳐 6 ÷ 2 = 3가지가 남는다.'] },
        { k: 'rule', h: '같은 것이 있는 순열', f: ['p1balls'], cap: '빨간 공 3개와 파란 공 2개의 줄 하나에 번호를 붙이면 12가지가 된다. 번호를 떼면 그 12가지가 한 가지로 겹친다.',
          box: ['n개 가운데 같은 것이 각각 p개, q개, …, r개 있을 때', '모두 일렬로 나열하는 순열의 수는', fr('n!', 'p! q! … r!') + '<br>(단, p + q + … + r = n)'],
          ex: ['a, a, b 를 일렬로 나열하는 경우의 수는 ' + NB(fr('3!', '2!') + ' = 3'), 'a, a, b, b, c 를 일렬로 나열하는 경우의 수는 ' + NB(fr('5!', '2! × 2!') + ' = ' + fr('120', '4') + ' = 30')],
          t: ['전체를 서로 다르다고 보고 세운 n! 가지에서, 같은 것끼리 자리를 바꾼 p! 가지가 한 가지로 겹친다. 겹친 만큼 나눈다.'] },
        { k: 'walk', h: '겹친 만큼 나눈다', q: UP('A, A, A, B, B 의 5개 문자를 모두 일렬로 나열하는 경우의 수는?'),
          steps: [['모두 다르다고 보면 5! = 120', ''], [UP('A\u00A0끼리 자리를 바꾸는 3! = 6가지, B\u00A0끼리 자리를 바꾸는 2! = 2가지가 한 가지로 겹친다.'), UP('A 가 3개, B 가 2개 있다.'), ['p1line', { w: 30, rows: [{ c: ['A', 'A', 'A', 'B', 'B'], hot: [3, 4], t: 'A 는 3개', r: 'B 는 2개' }] }]], [fr('5!', '3! × 2!') + ' = ' + fr('120', '12') + ' = 10', UP('자리 5개 가운데 B 가 설 자리 2개를 고르는 ') + cn(5, 2, 'C') + ' = 10 과 같은 수다.']], a: '10' },
        { k: 'walk', h: '같은 숫자가 있는 자연수', q: '5개의 숫자 1, 1, 1, 2, 3 을 모두 일렬로 나열하여 만들 수 있는 다섯 자리 자연수 중에서 홀수의 개수는?',
          steps: [['일의 자리의 숫자가 1 또는 3 이어야 한다.', '두 경우로 나누어 센다.', ['p1line', { rows: [{ c: ['', '', '', '', '1'], hot: 4, t: '나머지 1, 1, 2, 3' }, { c: ['', '', '', '', '3'], hot: 4, t: '나머지 1, 1, 1, 2' }] }]], ['일의 자리가 1 이면 ' + NB(fr('4!', '2!') + ' = 12'), '남은 1, 1, 2, 3 을 나열한다. 1 이 2개 있다.'], ['일의 자리가 3 이면 ' + NB(fr('4!', '3!') + ' = 4'), '남은 1, 1, 1, 2 를 나열한다. 1 이 3개 있다.'], ['12 + 4 = 16', '두 경우는 동시에 일어나지 않으므로 더한다.']], a: '16' },
        { k: 'walk', h: '0 이 들어 있을 때', q: '5개의 숫자 0, 1, 1, 2, 2 를 모두 일렬로 나열하여 만들 수 있는 다섯 자리 자연수의 개수는?',
          steps: [['5개를 모두 나열하는 경우의 수는 ' + NB(fr('5!', '2! × 2!') + ' = ' + fr('120', '4') + ' = 30'), '1 이 2개, 2 가 2개 있다.'], ['맨 앞자리가 0 인 경우의 수는 ' + NB(fr('4!', '2! × 2!') + ' = ' + fr('24', '4') + ' = 6'), '0 으로 시작하면 다섯 자리 자연수가 아니다. 남은 1, 1, 2, 2 를 나열하는 경우만큼 뺀다.', ['p1line', { rows: [{ c: ['0', '', '', '', ''], hot: 0, no: 1, t: '나머지 1, 1, 2, 2' }] }]], ['30 − 6 = 24', '', ['p1part', { tot: '모두 나열한 30가지', seg: [[24, '24', '다섯 자리 자연수', 'a'], [6, '6', '0 이 맨 앞', 'x']] }]]], a: '24' },
        { k: 'walk', h: '나열의 수로 개수 구하기', q: '문자 a 가 n개, 문자 b 가 2개 있다. 이 문자를 모두 일렬로 나열하는 경우의 수가 21 일 때, 자연수 n 의 값은?',
          steps: [['전체는 (n + 2)개이고 a 가 n개, b 가 2개다.', '', ['p1line', { w: 24, rows: [{ c: ['a', 'a', '…', 'a', 'b', 'b'], hot: [4, 5], t: 'a 는 n개', r: 'b 는 2개' }] }]], [J(fr('(n + 2)!', 'n! 2!') + ' =', fr('(n + 2)(n + 1)', '2') + ' = 21'), '(n + 2)! = (n + 2)(n + 1) × n! 이므로 n! 을 약분한다.'], ['(n + 2)(n + 1) = 42 = 7 × 6', '이웃한 두 자연수의 곱이 42 가 되는 것은 7 과 6 이다.'], ['n + 2 = 7 이므로 n = 5', '']], a: '5' },
        { k: 'walk', h: '이웃하는 것은 한 묶음으로', q: 'a, a, b, b, c 의 5개 문자를 모두 일렬로 나열할 때, 2개의 a 가 서로 이웃하는 경우의 수는?',
          steps: [[UP('이웃하는 두 a 를 한 묶음 A 로 본다. <span class="nbu">A, b, b, c 의</span> 4개를 나열한다.'), '', ['p1tie']], [fr('4!', '2!') + ' = 12', 'b 가 2개 있으므로 2! 로 나눈다.']], a: '12' },
        { k: 'trap', h: '묶음 안에서 또 바꾸는 실수', q: 'a, a, b, b, c 의 5개 문자를 모두 일렬로 나열할 때, 2개의 a 가 서로 이웃하는 경우의 수는?',
          f: ['p1tie'],
          bad: '두 a 를 한 묶음으로 보고 나열한 ' + fr('4!', '2!') + ' = 12가지에, 묶음 안에서 두 a 가 자리를 바꾸는 2! 을 곱해 24가지다.', good: '두 a 는 같은 문자라 자리를 바꿔도 같은 줄이다. 곱하지 않는다. 12가지다.',
          t: ['묶음 안의 것들이 서로 다를 때에만 묶음 안에서 자리를 바꾸는 수를 곱한다.'] }
      ] },
    // ───────── 7. 순서가 정해진 나열 ─────────
    { id: 'order', n: '순서가 정해진 나열', s: '같은 문자로 바꾸어 나열한 뒤 차례로 넣는다', ty: ['order'], chk: ['P1.order'],
      gist: { f: ['p1order', { top: ['X', 'd', 'X', 'e', 'X'], bot: ['a', 'd', 'b', 'e', 'c'], note: '왼쪽의 X 부터 a, b, c 를 차례로 넣는다' }], box: ['서로 다른 n개를 모두 일렬로 나열할 때', '그중 r개의 순서가 정해져 있으면 경우의 수는', NB(fr('n!', 'r!'))],
        t: ['순서가 정해진 것들을 모두 같은 문자 ' + UP('X') + ' 로 바꾸어 나열한 다음, ' + UP('X') + ' 의 자리에 앞에서부터 정해진 순서대로 넣는다.', '예를 들어 a, b, c, d, e 를 a, b, c 가 이 순서대로 오게 나열하는 경우의 수는 ' + NB(fr('5!', '3!') + ' = 20') + ' 이다.'] },
      cards: [
        { k: 'hook', h: '순서가 정해진 것은 같은 것으로 본다', f: ['p1order'],
          t: [UP('A, B, C, D 를 한 줄로 늘어놓되 A 가 B 보다 앞에 오게 한다. A 와 B 를 같은 문자 X 로 바꾸어 <span class="nbu">X, X, C, D 를</span> 늘어놓은 다음, 앞의 X 에 A, 뒤의 X 에 B 를 넣으면 된다.'), [fr('4!', '2!') + ' = 12'], UP('A 와 B 가 자리를 바꾼 2줄 가운데 하나만 조건에 맞으므로 전체 24가지의 절반이다. 순서가 정해진 것이 셋이면 3! 로 나눈다.')] },
        { k: 'rule', h: '정해진 순서만큼 나눈다', f: ['p1order', { top: ['X', 'd', 'X', 'e', 'X'], bot: ['a', 'd', 'b', 'e', 'c'], note: '왼쪽의 X 부터 a, b, c 를 차례로 넣는다' }],
          box: ['서로 다른 n개를 모두 일렬로 나열할 때', '그중 r개의 순서가 정해져 있으면 경우의 수는', NB(fr('n!', 'r!'))],
          ex: ['a, b, c, d, e 를 a, b, c 가 이 순서대로 오게 나열하는 경우의 수는 ' + NB(fr('5!', '3!') + ' = ' + fr('120', '6') + ' = 20')],
          t: ['순서가 정해진 r개를 같은 문자 ' + UP('X') + ' 로 보면 같은 것이 r개 있는 순열이다. ' + UP('X') + ' 의 자리에 정해진 순서대로 넣는 방법은 1가지뿐이므로 더 곱하지 않는다.', '전체 n! 가지에서 r개의 순서는 r! 가지가 똑같은 횟수로 나타나고, 그중 1가지만 조건에 맞는다고 보아도 된다.', '순서만 맞으면 되고 <em>서로 이웃하지 않아도 된다</em>.'] },
        { k: 'walk', h: '작은 수부터 크기 순서로', q: '6개의 숫자 1, 2, 3, 4, 5, 6 을 모두 일렬로 나열할 때, 홀수는 작은 수부터 크기 순서로 나열되는 경우의 수는?',
          steps: [['1, 3, 5 의 순서가 정해져 있다.', '짝수 2, 4, 6 에는 조건이 없다.'], [UP('1, 3, 5 를 모두 X 로 바꾸어 <span class="nbu">X, X, X, 2, 4, 6 을</span> 나열한다.'), UP('왼쪽의 X 부터 1, 3, 5 를 차례로 넣는다.'), ['p1order', { top: ['X', '4', 'X', '2', '6', 'X'], bot: ['1', '4', '3', '2', '6', '5'], note: '왼쪽의 X 부터 1, 3, 5 를 차례로 넣는다' }]], [J(fr('6!', '3!') + ' =', '6 × 5 × 4 =', '120'), '']], a: '120' },
        { k: 'walk', h: '정해진 순서가 두 묶음일 때', q: '6개의 숫자 1, 2, 3, 4, 5, 6 을 모두 일렬로 나열할 때, 홀수는 작은 수부터 크기 순서로, 짝수는 큰 수부터 크기 순서로 나열되는 경우의 수는?',
          steps: [[UP('1, 3, 5 는 X 로, 6, 4, 2 는 Y 로 바꾼다.'), '홀수끼리의 순서와 짝수끼리의 순서가 모두 정해져 있다.', ['p1order', { top: ['X', 'Y', 'Y', 'X', 'Y', 'X'], bot: ['1', '6', '4', '3', '2', '5'], note: 'X 에는 1, 3, 5 를, Y 에는 6, 4, 2 를 차례로 넣는다' }]], [UP('X 를 3개, Y 를 3개 나열하는 경우의 수와 같다.'), '넣는 방법은 1가지뿐이다.'], [J(fr('6!', '3! × 3!') + ' =', fr('720', '36') + ' =', '20'), '']], a: '20' },
        { k: 'trap', h: '이웃한다고 여기는 실수', q: UP('A, B, C, D 의 4개 문자를 모두 일렬로 나열할 때, A 가 B 보다 앞에 오는 경우의 수는?'), f: ['p1order'],
          bad: UP('A 와 B 를 한 묶음으로 보고 나열하면 3! = 6 이다.'), good: UP('A 와 B 가 떨어져 있어도 A 가 앞이면 된다. 같은 문자 X 로 보고 나열하면') + ' ' + NB(fr('4!', '2!') + ' = 12') + ' 다.',
          t: [UP('묶음으로 보면 ACBD 처럼 A 와 B 사이에 다른 문자가 있는 경우를 빠뜨린다.'), '문제에 ‘이웃한다’는 말이 있을 때에만 한 묶음으로 본다.'] }
      ] },
    // ───────── 8. 최단 경로의 수 ─────────
    { id: 'path', n: '최단 경로의 수', s: '길 하나는 화살표를 늘어놓은 줄 하나다', ty: ['path'], chk: ['P1.path'],
      gist: { f: ['p1grid'], box: ['바둑판 모양의 도로망에서 오른쪽으로 m칸,', '위쪽으로 n칸 떨어진 곳까지', '최단 거리로 가는 경우의 수는', NB(fr('(m + n)!', 'm! n!'))],
        t: ['최단 거리로 가려면 오른쪽과 위쪽으로만 가야 한다. 어느 길로 가든 오른쪽으로 m번, 위쪽으로 n번 간다.', '길 하나는 화살표 (m + n)개를 늘어놓은 줄 하나와 같으므로 같은 것이 있는 순열로 센다.'] },
      cards: [
        { k: 'hook', h: '길 하나는 화살표 한 줄',
          t0: [UP('A 에서 B 까지 가장 짧은 길로 간다. 길을 바꿔 가며 화살표를 본다.')],
          f: ['p1grid'], ctl: { k: 'tabs', o: ['길 1', '길 2', '길 3'], v: 0 },
          t: ['어느 길로 가든 오른쪽으로 3칸, 위로 2칸을 간다. 길 하나는 오른쪽 화살표 3개와 위쪽 화살표 2개를 한 줄로 늘어놓은 것 하나와 같다.', '그래서 최단 경로의 수는 같은 것이 있는 순열의 수다.', [fr('5!', '3! × 2!') + ' = 10']] },
        { k: 'rule', h: '같은 것이 있는 순열로 센다', f: ['p1net', { m: 4, n: 3, P: 'RRURUUR', r: [['→ 4개', RED], ['↑ 3개', RED]] }],
          box: ['바둑판 모양의 도로망에서 오른쪽으로 m칸,', '위쪽으로 n칸 떨어진 곳까지', '최단 거리로 가는 경우의 수는', NB(fr('(m + n)!', 'm! n!'))],
          ex: ['m = 4, n = 3 이면 ' + J(fr('7!', '4! × 3!') + ' =', fr('7 × 6 × 5', '3 × 2 × 1') + ' =', '35')],
          t: ['왼쪽이나 아래쪽으로 한 칸이라도 가면 돌아가는 길이 되어 최단 거리가 아니다. 그래서 오른쪽과 위쪽으로만 간다.', '(m + n)개의 자리 가운데 오른쪽 화살표가 놓일 m자리를 고르는 ' + Cn('m + n', 'm') + ' 과 같은 수다.'] },
        { k: 'walk', h: '최단 경로의 수', q: UP('그림과 같은 바둑판 모양의 도로망에서 <span class="nbu">A 지점을</span> 출발하여 <span class="nbu">B 지점까지</span> 최단 거리로 가는 경우의 수는?'), f: ['p1grid', { m: 4, n: 2, P: ['RRURRU'] }],
          steps: [['오른쪽으로 한 칸 가는 것을 a, 위쪽으로 한 칸 가는 것을 b 라 하면, 길 하나는 ' + NB('a, a, a, a, b, b 를') + ' 일렬로 나열한 것 하나와 같다.', '어느 길이든 오른쪽으로 4번, 위쪽으로 2번 간다.'], [fr('6!', '4! × 2!') + ' = ' + fr('6 × 5', '2 × 1') + ' = 15', '6! 과 4! 을 약분하면 분자에 6 × 5 만 남는다.']], a: '15' },
        { k: 'walk', h: '한 지점을 지나는 길', q: UP('그림과 같은 바둑판 모양의 도로망에서 <span class="nbu">A 지점을</span> 출발하여 <span class="nbu">P 지점을</span> 지나 <span class="nbu">B 지점까지</span> 최단 거리로 가는 경우의 수는?'), f: ['p1net', { m: 4, n: 3, pt: [1, 1, 'P'] }],
          steps: [[UP('A 에서 P 까지 가는 경우의 수는') + ' ' + NB(fr('2!', '1! × 1!') + ' = 2'), '오른쪽으로 1칸, 위쪽으로 1칸이다.'], [UP('P 에서 B 까지 가는 경우의 수는') + ' ' + NB(fr('5!', '3! × 2!') + ' = 10'), '오른쪽으로 3칸, 위쪽으로 2칸이다.', ['p1net', { m: 4, n: 3, P: 'URRRUUR', pt: [1, 1, 'P'], r: [['2가지', GRN], ['× 10가지', RED]] }]], ['2 × 10 = 20', UP('A 에서 P 까지 간 길 하나마다 P 에서 B 까지 가는 길이 10가지씩이므로 곱한다.')]], a: '20' },
        { k: 'see', h: '더해 가며 세기', f: ['p1net', { m: 3, n: 2, num: 1 }], ctl: { k: 'step', min: 1, max: 5, v: 1, dn: '◀ 1칸 전', up: '1칸 더 ▶', lab: function (v) { return v + '칸 간 곳'; } },
          t0: [UP('교차점마다 A 에서 그곳까지 최단 거리로 가는 경우의 수를 적어 나간다.')],
          cap: function (v) { return ['바로 옆과 바로 위에는 1가지 길로만 간다.', '가운데 점에는 왼쪽에서 오는 1가지와 아래쪽에서 오는 1가지가 있어 1 + 1 = 2 다.', '왼쪽부터 1 + 2 = 3, 2 + 1 = 3, 그리고 맨 아래쪽 줄은 1 이다.', '위쪽 점은 3 + 3 = 6, 오른쪽 점은 3 + 1 = 4 다.', '마지막 점은 6 + 4 = 10 이다. 같은 것이 있는 순열로 센 ' + NB(fr('5!', '3! × 2!') + ' = 10') + ' 과 같다.'][v - 1]; },
          t: ['어떤 교차점에 오기 바로 전에는 <em>왼쪽 점</em>이나 <em>아래쪽 점</em>에 있어야 한다. 그래서 그 두 수를 더하면 된다.', '도로가 끊기거나 지날 수 없는 곳이 있어 식으로 세기 어려울 때도 이 방법은 그대로 쓸 수 있다.'] },
        { k: 'walk', h: '한 지점을 지나지 않는 길', q: UP('그림과 같은 바둑판 모양의 도로망에서 <span class="nbu">A 지점을</span> 출발하여 <span class="nbu">P 지점을</span> 지나지 않고 <span class="nbu">B 지점까지</span> 최단 거리로 가는 경우의 수는?'), f: ['p1net', { m: 3, n: 3, pt: [1, 1, 'P'], no: 1 }],
          steps: [[UP('A 에서 B 까지 가는 모든 경우의 수는') + ' ' + NB(fr('6!', '3! × 3!') + ' = 20'), '오른쪽으로 3칸, 위쪽으로 3칸이다.'], [UP('P 를 지나는 경우의 수는') + ' ' + J(fr('2!', '1! × 1!') + ' × ' + fr('4!', '2! × 2!') + ' =', '2 × 6 =', '12'), UP('A 에서 P 까지 2가지, P 에서 B 까지 6가지다.')], ['20 − 12 = 8', '전체에서 지나는 경우를 뺀다.', ['p1part', { tot: '모든 최단 경로 20가지', seg: [[8, '8', 'P 를 지나지 않음', 'a'], [12, '12', 'P 를 지남', 'x']] }]]], a: '8' },
        { k: 'trap', h: '이어지는 길을 더하는 실수', q: UP('그림과 같은 바둑판 모양의 도로망에서 <span class="nbu">A 지점을</span> 출발하여 <span class="nbu">P 지점을</span> 지나 <span class="nbu">B 지점까지</span> 최단 거리로 가는 경우의 수는?'), f: ['p1net', { m: 3, n: 2, pt: [1, 1, 'P'] }],
          bad: UP('A 에서 P 까지 2가지, P 에서 B 까지 3가지이므로 2 + 3 = 5 다.'), good: UP('A 에서 P 까지 간 다음 이어서 P 에서 B 까지 간다. 이어서 하는 일이므로 곱하여 2 × 3 = 6 이다.'),
          t: ['더하는 것은 서로 다른 경우로 나누었을 때다. 하나를 마친 뒤 다른 하나를 이어서 할 때는 곱한다.'] }
      ] },
    // ───────── 9. 중복조합 ─────────
    { id: 'hcomb', n: '중복조합', s: '○ 와 칸막이를 늘어놓는다', ty: ['fruit'], chk: ['P1.fruit'],
      gist: { f: ['p1bars', { seq: 'oo|o|o', lab: ['사과 2', '배 1', '감 1'] }], box: ['서로 다른 n개에서 중복을 허용하여', 'r개를 택하는 조합의 수는', NB(Hn('n', 'r') + ' = ' + Cn('n + r − 1', 'r'))],
        t: ['순서 없이, 같은 것을 다시 골라도 되는 고르기다. n종류에서 r개를 고르는 일은 ' + NB(O + ' r개와') + ' 칸막이 (n − 1)개를 한 줄로 늘어놓는 일과 같다.', '그림은 사과, 배, 감 3종류에서 4개를 고른 것이다.'] },
      cards: [
        { k: 'hook', h: '과일 4개 고르기',
          t0: ['사과, 배, 감 3종류의 과일 가운데 4개를 고른다. 같은 과일을 여러 개 골라도 되고, 고른 순서는 따지지 않는다.'],
          f: ['p1bars', { set: P1FRUIT }], ctl: { k: 'tabs', o: ['2 · 1 · 1', '4 · 0 · 0', '0 · 1 · 3'], v: 0 },
          cap: function (v) { return ['사과 2개, 배 1개, 감 1개를 고른 모습이다.', '사과만 4개를 골랐다. 칸막이 뒤가 비면 그 과일은 0개다.', '사과는 0개다. 맨 앞이 칸막이로 시작한다.'][v]; },
          t: ['고른 과일을 종류별로 모아 놓고 종류 사이에 칸막이를 세운다. 3종류이므로 칸막이는 2개다.', '고르는 방법 하나가 <span class="nbu">' + O + ' 4개와</span> 칸막이 2개를 늘어놓은 줄 하나와 꼭 맞는다.'] },
        { k: 'rule', h: '중복조합',
          t0: ['사과, 배, 감 3종류에서 4개를 고르는 방법 하나는 <span class="nbu">' + O + ' 4개와</span> 칸막이 2개를 늘어놓은 줄 하나와 같다.'],
          f: ['p1bars', { seq: 'oo|o|o', lab: ['사과 2', '배 1', '감 1'] }],
          cap: '모두 6자리 가운데 ' + O + '\u00A0가 놓일 4자리를 고르면 줄이 정해진다. ' + cn(6, 4, 'C') + ' = 15가지다.',
          box: ['서로 다른 n개에서 중복을 허용하여 r개를 택하는 조합을 <b>중복조합</b>이라 하고, 그 수를 ' + Hn('n', 'r') + ' 로 나타낸다.', NB(Hn('n', 'r') + ' = ' + Cn('n + r − 1', 'r'))],
          ex: [cn(3, 4, 'H') + ' = ' + cn(6, 4, 'C') + ' = ' + cn(6, 2, 'C') + ' = 15', cn(2, 3, 'H') + ' = ' + cn(4, 3, 'C') + ' = 4'],
          t: ['종류가 n가지이면 칸막이는 (n − 1)개다. <span class="nbu">' + O + ' r개와</span> 합쳐 모두 (n + r − 1)자리이고, 그 가운데 ' + O + '\u00A0의 자리 r개를 고른다.', '같은 것을 다시 고를 수 있으므로 r 이 n 보다 커도 된다.'] },
        { k: 'walk', h: '종류가 n, 고르는 개수가 r', q: '사과, 배, 감 3종류의 과일 중에서 중복을 허락하여 5개를 고르는 경우의 수는? <span class="nbu">(단, 과일은</span> 종류마다 5개 이상 있다.)',
          steps: [['종류가 3가지, 고르는 개수가 5개다. ' + cn(3, 5, 'H'), '순서가 없고, 같은 것을 다시 골라도 된다.'], [cn(3, 5, 'H') + ' = ' + cn(7, 5, 'C') + ' = ' + cn(7, 2, 'C'), '<span class="nbu">' + O + ' 5개와</span> 칸막이 2개, 모두 7자리다. 그림은 사과 2개, 배 1개, 감 2개를 고른 경우다.', ['p1bars', { seq: 'oo|o|oo', lab: ['사과 2', '배 1', '감 2'] }]], [fr('7 × 6', '2 × 1') + ' = 21', '']], a: '21' },
        { k: 'see', h: '나누어 주기도 같은 그림',
          t0: ['같은 연필 5자루를 가, 나, 다 세 학생에게 남김없이 나누어 준다. 한 자루도 받지 못하는 학생이 있어도 된다.'],
          f: ['p1bars', { seq: 'oo|ooo|', lab: ['가 2', '나 3'] }], cap: '가 2자루, 나 3자루, 다 0자루로 나눈 모습이다.',
          t: ['연필 한 자루마다 받을 학생을 고른다고 본다. 학생 3명 가운데 중복을 허용하여 5번 고르는 것이다. 연필이 서로 같으므로 고른 순서는 없다. ' + cn(3, 5, 'H') + ' = 21가지다.', '세 학생이 받는 자루 수를 x, y, z 라 하면 x + y + z = 5 다. 이 방정식의 음이 아닌 정수 해의 개수도 같은 수다.'] },
        { k: 'walk', h: '모두 적어도 하나씩 받을 때', q: '같은 종류의 공책 7권을 3명의 학생에게 남김없이 나누어 줄 때, 모든 학생이 적어도 한 권씩 받는 경우의 수는?',
          steps: [['먼저 3명에게 한 권씩 나누어 준다.', '7권 가운데 3권을 쓰고 4권이 남는다. 공책이 서로 같으므로 먼저 주는 방법은 1가지다.'], ['남은 4권을 3명에게 나누어 준다.', '이제는 더 받지 못하는 학생이 있어도 된다. 그림에서 초록색이 먼저 준 1권씩이다.', ['p1bars', { seq: 'ooo|o|ooo', lab: ['3권', '1권', '3권'], pre: 1 }]], [J(Hn(3, 4) + ' =', Cn(6, 4) + ' =', Cn(6, 2) + ' =', '15'), '서로 다른 3개에서 중복을 허용하여 4개를 택하는 중복조합이다.']], a: '15' },
        { k: 'walk', h: '두 종류를 나누어 줄 때', q: '같은 종류의 연필 4자루와 같은 종류의 지우개 2개를 3명의 학생에게 남김없이 나누어 주는 경우의 수는? ' + NB('(단, 아무것도') + ' 받지 못하는 학생이 있을 수 있다.)',
          steps: [['연필 4자루를 나누어 주는 경우의 수는 ' + NB(Hn(3, 4) + ' = ' + Cn(6, 2) + ' = 15'), '학생 3명에서 중복을 허용하여 4번 택한다.'], ['지우개 2개를 나누어 주는 경우의 수는 ' + NB(Hn(3, 2) + ' = ' + Cn(4, 2) + ' = 6'), '학생 3명에서 중복을 허용하여 2번 택한다.', ['stack', [['p1bars', { seq: 'oo|o|o', lab: ['2', '1', '1'], nm: '연필 4자루를 나누어 준 한 경우' }], ['p1bars', { seq: '|oo|', lab: ['', '2', ''], nm: '지우개 2개를 나누어 준 한 경우' }]]]], ['15 × 6 = 90', '연필을 나누어 준 방법 하나마다 지우개를 나누어 주는 방법이 6가지씩이다.']], a: '90' },
        { k: 'trap', h: 'n 과 r 을 뒤바꾸는 실수', q: '같은 연필 5자루를 가, 나, 다 세 학생에게 남김없이 나누어 주는 경우의 수는? <span class="nbu">(단, 한 자루도</span> 받지 못하는 학생이 있어도 된다.)',
          f: ['p1bars', { seq: 'oo|o|oo', lab: ['가 2', '나 1', '다 2'] }],
          bad: '5자루를 3명에게 나누어 주므로 ' + cn(5, 3, 'H') + ' 이다.', good: '칸을 이루는 것은 학생 3명이고, ' + O + '\u00A0는 연필 5자루다. ' + cn(3, 5, 'H') + ' = ' + cn(7, 2, 'C') + ' = 21 이다.',
          t: ['칸막이로 나뉘는 칸의 수가 n, ' + O + '\u00A0의 수가 r 이다. 그림을 먼저 그리면 헷갈리지 않는다.'] }
      ] },
    // ───────── 10. 방정식의 정수 해 ─────────
    { id: 'eqn', n: '방정식의 정수 해의 개수', s: '모든 문자를 0 이상으로 맞춘다', ty: ['eqn'], chk: ['P1.eqn'],
      gist: { f: ['p1bars', { seq: 'oo|ooo|o', lab: ['x = 2', 'y = 3', 'z = 1'] }], box: ['자연수 r 에 대하여 방정식 x + y + z = r 의', '음이 아닌 정수 해의 개수는 ' + NB(Hn(3, 'r')), '자연수 해의 개수는 ' + NB(Hn(3, 'r − 3') + ' ' + NB('(단, r ≥ 3)'))],
        t: ['해 하나는 ' + NB(O + ' r개를') + ' 3칸에 나눈 모습 하나와 같다. 그림은 x + y + z = 6 의 해 (2, 3, 1) 이다.', '자연수 해처럼 적어도 얼마씩 있어야 하면, 그만큼을 먼저 나누어 주고 남은 것으로 센다.'] },
      cards: [
        { k: 'hook', h: '해 하나가 줄 하나', f: ['p1bars', { set: [{ seq: 'oo|oo|o', lab: ['x = 2', 'y = 2', 'z = 1'] }, { seq: 'ooo||oo', lab: ['x = 3', '', 'z = 2'] }, { seq: '||ooooo', lab: ['', '', 'z = 5'] }, { seq: 'o|oooo|', lab: ['x = 1', 'y = 4', ''] }] }], ctl: { k: 'tabs', o: ['(2, 2, 1)', '(3, 0, 2)', '(0, 0, 5)', '(1, 4, 0)'], v: 0 },
          t0: ['방정식 x + y + z = 5 의 음이 아닌 정수 해를 ' + O + ' 와 칸막이로 나타내 본다.'],
          cap: function (v) { return ['2 + 2 + 1 = 5 이다.', '3 + 0 + 2 = 5 이다. 칸막이 사이가 비면 y = 0 이다.', '0 + 0 + 5 = 5 이다. 칸막이가 맨 앞에 붙어 있으면 x = 0, y = 0 이다.', '1 + 4 + 0 = 5 이다. 맨 뒤가 비면 z = 0 이다.'][v]; },
          t: [NB(O + ' 5개를') + ' x, y, z 의 3칸에 나누어 담으면 해가 하나 정해지고, 해가 하나 있으면 줄이 하나 정해진다. 그래서 해의 개수는 서로 다른 3개에서 중복을 허용하여 5개를 택하는 중복조합의 수와 같다.', [J(Hn(3, 5) + ' =', Cn(7, 5) + ' =', Cn(7, 2) + ' =', '21')]] },
        { k: 'rule', h: '음이 아닌 정수 해와 자연수 해', f: ['p1bars', { set: [{ seq: 'ooo||ooo', lab: ['x = 3', '', 'z = 3'] }, { seq: 'ooo|o|oo', lab: ['x = 3', 'y = 1', 'z = 2'], pre: 1 }] }], ctl: { k: 'tabs', o: ['음이 아닌 정수', '자연수'], v: 0 },
          cap: function (v) { return ['x + y + z = 6 의 해 (3, 0, 3) 이다. 빈칸이 있어도 된다.', 'x + y + z = 6 의 해 (3, 1, 2) 다. 초록색은 먼저 준 1개씩이다.'][v]; },
          box: ['자연수 r 에 대하여 방정식 x + y + z = r 의', '음이 아닌 정수 해의 개수는 ' + NB(Hn(3, 'r')), '자연수 해의 개수는 ' + NB(Hn(3, 'r − 3') + ' ' + NB('(단, r ≥ 3)'))],
          ex: ['x + y + z = 6 의 음이 아닌 정수 해는 ' + NB(Hn(3, 6) + ' = ' + Cn(8, 2) + ' = 28') + ' 개', 'x + y + z = 6 의 자연수 해는 ' + NB(Hn(3, 3) + ' = ' + Cn(5, 2) + ' = 10') + ' 개'],
          t: ['x, y, z 가 자연수이면 x = a + 1, y = b + 1, z = c + 1 로 놓을 수 있다. a, b, c 는 0 이상의 정수다.', ['(a + 1) + (b + 1) + (c + 1) = r', 'a + b + c = r − 3'], '그래서 자연수 해의 개수는 a + b + c = r − 3 의 음이 아닌 정수 해의 개수와 같다.', '문자가 4개이면 ' + Hn(4, 'r') + ' 처럼 앞의 수가 문자의 개수로 바뀐다.'] },
        { k: 'walk', h: '방정식의 해의 개수', q: '방정식 x + y + z = 6 을 만족시키는 음이 아닌 정수 해 (x, y, z) 의 개수는?',
          steps: [['<span class="nbu">' + O + ' 6개를</span> x, y, z 의 3칸에 나누어 주는 것과 같다.', '서로 다른 3개에서 중복을 허용하여 6개를 택하는 중복조합이다. 그림은 해 (2, 3, 1) 이다.', ['p1bars', { seq: 'oo|ooo|o', lab: ['x = 2', 'y = 3', 'z = 1'] }]], [cn(3, 6, 'H') + ' = ' + cn(8, 6, 'C') + ' = ' + cn(8, 2, 'C'), ''], [fr('8 × 7', '2 × 1') + ' = 28', '']], a: '28' },
        { k: 'walk', h: '적어도 하나씩이면 먼저 준다', q: '방정식 x + y + z = 6 을 만족시키는 자연수 해 (x, y, z) 의 개수는?',
          steps: [['자연수이므로 x, y, z 는 모두 1 이상이다. 먼저 1씩 나누어 준다.', '6개 가운데 3개를 쓰고 3개가 남는다.'], ['남은 3개를 3칸에 나누어 준다. ' + cn(3, 3, 'H') + ' = ' + cn(5, 3, 'C') + ' = ' + cn(5, 2, 'C'), '이제는 더 받지 못하는 칸이 있어도 된다. 그림에서 초록색이 먼저 준 1개씩이고, 해 (3, 1, 2) 를 나타낸다.', ['p1bars', { seq: 'ooo|o|oo', lab: ['x = 3', 'y = 1', 'z = 2'], pre: 1 }]], [fr('5 × 4', '2 × 1') + ' = 10', '']], a: '10' },
        { k: 'walk', h: '문자마다 조건이 다를 때', q: '방정식 x + y + z = 8 을 만족시키는 x ≥ 2, y ≥ 1, z ≥ 0 인 정수 해 (x, y, z) 의 개수는?',
          steps: [['x = a + 2, y = b + 1 로 놓으면 a ≥ 0, b ≥ 0', '세 문자가 모두 0 이상이 되도록 바꾼다.'], ['(a + 2) + (b + 1) + z = 8 에서 a + b + z = 5', '먼저 x 에 2개, y 에 1개를 주고 5개가 남은 것과 같다. 그림은 해 (3, 2, 3) 이다.', ['p1bars', { seq: 'ooo|oo|ooo', lab: ['x = 3', 'y = 2', 'z = 3'], pre: [2, 1, 0] }]], [J(Hn(3, 5) + ' =', Cn(7, 2) + ' =', '21'), 'a, b, z 가 음이 아닌 정수인 해의 개수다.']], a: '21' },
        { k: 'walk', h: '홀수인 해', q: '방정식 x + y + z = 13 을 만족시키는 홀수인 자연수 x, y, z 의 순서쌍 (x, y, z) 의 개수는?',
          steps: [['x = 2a + 1, y = 2b + 1, z = 2c + 1<br>' + NB('(단, a, b, c 는 음이 아닌 정수)'), '홀수인 자연수는 1 에 2 를 몇 번 더한 수다. 그림은 해 (5, 1, 7) 이다.', ['p1odd', { a: [2, 0, 3], nm: ['x', 'y', 'z'] }]], ['2(a + b + c) + 3 = 13 에서 a + b + c = 5', '2개씩 묶은 것 5개를 3칸에 나누어 주는 것과 같다.'], [J(Hn(3, 5) + ' =', Cn(7, 2) + ' =', '21'), '']], a: '21' },
        { k: 'walk', h: '크기에 위쪽 한계가 있을 때', q: '방정식 x + y + z = 6 을 만족시키는 3 이하의 음이 아닌 정수 x, y, z 의 순서쌍 (x, y, z) 의 개수는?',
          steps: [['한계가 없을 때 음이 아닌 정수 해는 ' + NB(Hn(3, 6) + ' = ' + Cn(8, 2) + ' = 28') + ' 개다.', '여기에서 4 이상인 문자가 있는 해를 뺀다.'], ['x ≥ 4 인 해는 x = a + 4 로 놓으면 a + y + z = 2 이므로 ' + NB(Hn(3, 2) + ' = 6') + ' 개다.', 'y ≥ 4 인 해, z ≥ 4 인 해도 각각 6개다.'], ['두 문자가 함께 4 이상일 수는 없으므로 빼야 할 해는 3 × 6 = 18개다.', '두 문자가 4 이상이면 합이 8 이상이 되어 6 이 될 수 없다. 그래서 세 경우는 서로 겹치지 않는다.'], ['28 − 18 = 10', '', ['p1part', { tot: '음이 아닌 정수 해 28개', seg: [[10, '10', '모두 3 이하', 'a'], [18, '18', '4 이상인 문자가 있음', 'x']] }]]], a: '10' },
        { k: 'walk', h: '전개식의 서로 다른 항', q: '다항식 (x + y + z)<sup>4</sup> 을 전개할 때 생기는 서로 다른 항의 개수는?',
          steps: [['(x + y + z)<sup>4</sup> 을 전개하면 4개의 괄호에서 x, y, z 가운데 하나씩 택해 곱한 항이 생긴다.', '항은 모두 4차이고, 문자를 택한 순서가 달라도 곱은 같다.'], ['서로 다른 3개의 문자에서 중복을 허용하여 4개를 택하는 중복조합이다.', '그림은 x 를 2번, y 를 1번, z 를 1번 택한 x<sup>2</sup>yz 다.', ['p1bars', { seq: 'oo|o|o', lab: ['x^2', 'y', 'z'] }]], [J(Hn(3, 4) + ' =', Cn(6, 2) + ' =', '15'), '세 지수의 합이 4 인 음이 아닌 정수 해의 개수와도 같다.']], a: '15' },
        { k: 'trap', h: '자연수 해에 0 을 넣는 실수', q: '방정식 x + y + z = 5 를 만족시키는 자연수 해 (x, y, z) 의 개수는?', f: ['p1bars', { seq: 'oo|o|oo', lab: ['x = 2', 'y = 1', 'z = 2'], pre: 1 }],
          bad: NB(Hn(3, 5) + ' = 21') + ' 이다.', good: '먼저 1씩 나누어 주면 2개가 남는다. ' + NB(Hn(3, 2) + ' = ' + Cn(4, 2) + ' = 6') + ' 이다.',
          t: ['21 에는 (5, 0, 0) 처럼 0 이 들어간 해가 섞여 있다. 문제에서 <em>음이 아닌 정수</em>인지 <em>자연수</em>인지를 먼저 확인한다.'] }
      ] },
    // ───────── 11. 크기 순서가 정해진 함수 ─────────
    { id: 'mono', n: '크기 순서가 정해진 함수', s: '값을 고르기만 하면 함수가 정해진다', ty: ['mono'], chk: ['P1.mono'],
      gist: { f: ['p1mono'], box: ['X = {1, 2, …, r} 에서 원소가 n개인 수의 집합 Y 로의', '함수 f 의 개수는', NB('f(1) &lt; f(2) &lt; … &lt; f(r) 이면') + ' ' + NB(Cn('n', 'r') + ' ' + NB('(단, r ≤ n)')), NB('f(1) ≤ f(2) ≤ … ≤ f(r) 이면') + ' ' + NB(Hn('n', 'r'))],
        t: ['크기 순서가 정해져 있으면, 값으로 쓸 수를 고르기만 해도 함수가 정해진다.', '≤\u00A0처럼 등호가 있으면 같은 수를 다시 골라도 되므로 중복조합이다. &lt;\u00A0처럼 등호가 없으면 서로 다른 수를 고르는 조합이다.'] },
      cards: [
        { k: 'hook', h: '고르면 줄이 저절로 선다', f: ['p1mono', { set: [{ pk: ['1', '3', '4'], op: ['<', '<'] }, { pk: ['2', '2', '4'], op: ['≤', '≤'] }] }], ctl: { k: 'tabs', o: ['등호가 없다', '등호가 있다'], v: 0 },
          t0: ['집합 X = {1, 2, 3} 에서 집합 Y = {1, 2, 3, 4} 로의 함수 f 의 값에 크기 순서를 정해 둔다.'],
          cap: function (v) { return ['f(1) &lt; f(2) &lt; f(3) 이면 서로 다른 수 3개를 고른다. 1, 3, 4 를 골랐다면 f(1) = 1, f(2) = 3, f(3) = 4 뿐이다.', 'f(1) ≤ f(2) ≤ f(3) 이면 같은 수를 다시 골라도 된다. 2, 2, 4 를 골랐다면 f(1) = 2, f(2) = 2, f(3) = 4 뿐이다.'][v]; },
          t: ['고른 수를 놓는 방법이 1가지로 정해져 있으므로, 함수의 개수는 <em>수를 고르는 경우의 수</em>와 같다.', ['등호가 없을 때 ' + NB(Cn(4, 3) + ' = 4'), '등호가 있을 때 ' + NB(Hn(4, 3) + ' = ' + Cn(6, 3) + ' = 20')]] },
        { k: 'rule', h: '등호가 없으면 조합, 있으면 중복조합', f: ['p1mono', { pk: ['1', '1', '3', '5'], op: ['≤', '≤', '≤'] }], cap: 'X = {1, 2, 3, 4}, Y = {1, 2, 3, 4, 5} 에서 ' + NB('1, 1, 3, 5 를') + ' 고른 경우다.',
          box: ['X = {1, 2, …, r} 에서 원소가 n개인 수의 집합 Y 로의', '함수 f 의 개수는', NB('f(1) &lt; f(2) &lt; … &lt; f(r) 이면') + ' ' + NB(Cn('n', 'r') + ' ' + NB('(단, r ≤ n)')), NB('f(1) ≤ f(2) ≤ … ≤ f(r) 이면') + ' ' + NB(Hn('n', 'r'))],
          ex: ['n = 5, r = 4 이고 등호가 없으면 ' + NB(Cn(5, 4) + ' = 5'), 'n = 5, r = 4 이고 등호가 있으면<br>' + J(Hn(5, 4) + ' =', Cn(8, 4) + ' =', '70')],
          t: ['등호가 없으면 같은 값을 두 번 쓸 수 없으므로 서로 다른 r개를 고른다. 등호가 있으면 같은 값을 다시 골라도 된다.', '작은 것부터가 아니라 f(1) &gt; f(2) &gt; f(3) 처럼 큰 것부터 놓을 때도 놓는 방법은 1가지이므로 개수는 같다.'] },
        { k: 'walk', h: '고르면 줄이 정해질 때', q: '집합 X = {1, 2, 3} 에서 집합 Y = {1, 2, 3, 4} 로의 함수 f 중에서 f(1) ≤ f(2) ≤ f(3) 을 만족시키는 함수의 개수는?',
          steps: [['Y 에서 수 3개를 고르면 작은 것부터 차례로 f(1), f(2), f(3) 이 된다.', '크기 순서가 정해져 있어서, 고르기만 하면 대응이 정해진다. 그림은 2, 2, 4 를 고른 경우다.', ['p1mono']], ['등호가 있으므로 같은 수를 다시 골라도 된다. ' + cn(4, 3, 'H'), '등호가 없는 f(1) &lt; f(2) &lt; f(3) 이면 서로 다른 3개를 고르는 ' + cn(4, 3, 'C') + ' 이다.'], [cn(4, 3, 'H') + ' = ' + cn(6, 3, 'C') + ' = 20', '']], a: '20' },
        { k: 'walk', h: '등호가 없을 때', q: '집합 X = {1, 2, 3, 4} 에서 <span class="nbu">집합 Y = {1, 2, 3, 4, 5, 6} 으로의</span> 함수 f 중에서 ' + NB('f(1) &lt; f(2) &lt; f(3) &lt; f(4) 를') + ' 만족시키는 함수의 개수는?',
          steps: [['Y 에서 서로 다른 수 4개를 고르면 작은 것부터 차례로 f(1), f(2), f(3), f(4) 가 된다.', '등호가 없으므로 같은 수를 다시 고를 수 없다. 그림은 1, 2, 4, 6 을 고른 경우다.', ['p1mono', { pk: ['1', '2', '4', '6'], op: ['<', '<', '<'] }]], [J(Cn(6, 4) + ' =', Cn(6, 2) + ' =', '15'), '서로 다른 6개에서 4개를 택하는 조합이다.']], a: '15' },
        { k: 'walk', h: '등호가 섞여 있을 때', q: '한 개의 주사위를 3번 던져 나온 눈의 수를 차례로 a, b, c 라 할 때, ' + NB('a ≤ b &lt; c 를') + ' 만족시키는 순서쌍 (a, b, c) 의 개수는?',
          steps: [[NB('b &lt; c 는') + ' b ≤ c − 1 과 같다.', 'b, c 가 정수이기 때문이다. 이렇게 하면 부등호가 모두 ≤ 로 바뀐다.'], ['c − 1 = d 라 하면 1 ≤ a ≤ b ≤ d ≤ 5', 'c 가 6 이하이므로 d 는 5 이하다. 그림은 2, 2, 4 를 골라 c = 5 가 된 경우다.', ['p1mono', { pk: ['2', '2', '4'], op: ['≤', '≤'], nm: ['a', 'b', 'd'], note: 'd = 4 이면 c = 5 다' }]], ['1, 2, 3, 4, 5 에서 중복을 허용하여 3개를 택하면 순서쌍이 하나 정해진다.', ''], [J(Hn(5, 3) + ' =', Cn(7, 3) + ' =', '35'), '']], a: '35' },
        { k: 'trap', h: '고른 뒤에 또 나열하는 실수', q: '집합 X = {1, 2, 3} 에서 집합 Y = {1, 2, 3, 4, 5} 로의 함수 f 중에서 ' + NB('f(1) &lt; f(2) &lt; f(3) 을') + ' 만족시키는 함수의 개수는?', f: ['p1mono', { pk: ['2', '3', '5'], op: ['<', '<'] }],
          bad: '서로 다른 수 3개를 차례로 정하므로 ' + NB(Pn(5, 3) + ' = 60') + ' 이다.', good: '수 3개를 고르면 놓는 방법은 1가지뿐이다. ' + NB(Cn(5, 3) + ' = 10') + ' 이다.',
          t: ['60 은 일대일함수의 개수다. 2, 3, 5 를 골라도 f(1) = 5, f(2) = 2, f(3) = 3 처럼 크기 순서가 맞지 않는 것까지 센 것이다.'] }
      ] },
    // ───────── 12. 4가지 세는 법 ─────────
    { id: 'four', n: '4가지 세는 법', s: '순서가 있는가, 다시 골라도 되는가', ty: ['basic', 'rev'], chk: ['P1.basic', 'P1.rev'],
      gist: { f: ['p1four', { none: 1 }], box: ['서로 다른 n개에서 r개를 택할 때', '순열 ' + NB(Pn('n', 'r') + ' = n(n − 1) … (n − r + 1)') + '<br>' + NB('(단, 1 ≤ r ≤ n)'), '중복순열 ' + NB(Pi('n', 'r') + ' = ' + sp('n', 'r')), '조합 ' + NB(Cn('n', 'r') + ' = ' + fr(Pn('n', 'r'), 'r!')) + ' ' + NB('(단, 0 ≤ r ≤ n)'), '중복조합 ' + NB(Hn('n', 'r') + ' = ' + Cn('n + r − 1', 'r'))],
        t: ['예를 들어 n = 3, r = 2 일 때 차례로 ' + NB('6, 9, 3, 6 이다.'), '순열과 조합에서는 r 이 n 보다 클 수 없고, 중복순열과 중복조합에서는 r 이 n 보다 커도 된다.'] },
      cards: [
        { k: 'see', h: '두 물음으로 가른다',
          t0: ['1, 2, 3 세 수 가운데 2개를 택한다. 칸을 바꿔 가며 경우를 세어 본다.'],
          f: ['p1four', { num: 1 }], ctl: { k: 'tabs', o: ['순열', '중복순열', '조합', '중복조합'], v: 0 },
          cap: function (v) { return ['두 자리 자연수를 만든다. ' + NB('12, 13, 21, 23, 31, 32 의') + ' 6가지다.', '같은 숫자를 또 써도 된다. ' + NB('11, 22, 33 이') + ' 더해져 9가지다.', '두 수를 고르기만 한다. 1 과 2, 1 과 3, ' + NB('2 와 3 의') + ' 3가지다.', '같은 수를 2번 골라도 된다. 1 과 1, 2 와 2, ' + NB('3 과 3 이') + ' 더해져 6가지다.'][v]; },
          t: ['문제를 읽고 2가지를 묻는다. 택한 것들의 <em>순서를 구별하는가</em>, 같은 것을 <em>다시 골라도 되는가</em>. 두 답이 정해지면 기호가 정해진다.'] },
        { k: 'rule', h: '네 기호', f: ['p1four', { none: 1 }],
          box: ['서로 다른 n개에서 r개를 택하는 경우의 수는', '순열  ' + cn('n', 'r', 'P') + ' = n(n − 1) … (n − r + 1)<br>' + NB('(단, 1 ≤ r ≤ n)'), '중복순열  ' + cn('n', 'r', 'Π') + ' = n<sup>r</sup>', '조합  ' + cn('n', 'r', 'C') + ' = ' + fr(cn('n', 'r', 'P'), 'r!') + ' ' + NB('(단, 0 ≤ r ≤ n)'), '중복조합  ' + cn('n', 'r', 'H') + ' = ' + cn('n + r − 1', 'r', 'C')],
          ex: [NB('n = 3, r = 2 일 때') + ' ' + NB(cn(3, 2, 'P') + ' = 3 × 2 = 6,') + ' ' + NB(cn(3, 2, 'Π') + ' = 3<sup>2</sup> = 9'), NB(cn(3, 2, 'C') + ' = ' + fr('3 × 2', '2 × 1') + ' = 3,') + ' ' + NB(cn(3, 2, 'H') + ' = ' + cn(4, 2, 'C') + ' = 6')],
          t: ['순열과 조합에서는 r 이 n 보다 클 수 없다. 중복순열과 중복조합에서는 다시 고를 수 있으므로 r 이 n 보다 커도 된다.'] },
        { k: 'see', h: '문제의 말로 가려내기', f: ['p1four', {}], ctl: { k: 'tabs', o: ['회장', '편지', '대표', '사탕'], v: 0 },
          t0: ['문제에 나온 말에서 순서가 있는지, 다시 골라도 되는지를 읽는다.'],
          cap: function (v) { return ['학생 5명 중에서 회장 1명과 부회장 1명을 뽑는다. 맡는 일이 서로 다르고 한 사람이 둘을 맡지 않는다. ' + NB(Pn(5, 2) + ' = 20'), '서로 다른 편지 2통을 서로 다른 우체통 5개에 넣는다. 편지가 서로 다르고 같은 우체통에 넣어도 된다. ' + NB(Pi(5, 2) + ' = 25'), '학생 5명 중에서 대표 2명을 뽑는다. 두 대표 사이에 구별이 없고 서로 다른 사람이다. ' + NB(Cn(5, 2) + ' = 10'), '같은 종류의 사탕 2개를 5명에게 나누어 준다. 사탕에 구별이 없고 한 사람이 2개를 받아도 된다. ' + NB(Hn(5, 2) + ' = ' + Cn(6, 2) + ' = 15')][v]; },
          t: ['‘일렬로 나열한다’, ‘차례로’, ‘서로 다른 물건을 나누어 준다’는 말이 있으면 순서가 있다. ‘뽑는다’, ‘같은 종류의 물건을 나누어 준다’는 말이 있으면 순서가 없다.'] },
        { k: 'walk', h: '기호를 값으로', q: cn(4, 2, 'Π') + ' + ' + cn(4, 2, 'H') + ' 의 값은?',
          steps: [[cn(4, 2, 'Π') + ' = 4<sup>2</sup> = 16', ''], [cn(4, 2, 'H') + ' = ' + cn(5, 2, 'C') + ' = ' + fr('5 × 4', '2 × 1') + ' = 10', '4 + 2 − 1 = 5 이다.'], ['16 + 10 = 26', '']], a: '26' },
        { k: 'walk', h: '기호를 기호로', q: cn(3, 4, 'H') + ' = ' + cn('n', 4, 'C') + ' 를 만족시키는 자연수 n 의 값은?',
          steps: [[cn(3, 4, 'H') + ' = ' + cn('3 + 4 − 1', 4, 'C') + ' = ' + cn(6, 4, 'C'), '중복조합은 조합으로 바꿔 쓴다.'], ['n = 6', '']], a: '6' },
        { k: 'walk', h: '중복조합의 값으로 n 구하기', q: NB(Hn('n', 2) + ' = 21') + ' 을 만족시키는 자연수 n 의 값은?',
          steps: [[J(Hn('n', 2) + ' =', Cn('n + 2 − 1', 2) + ' =', Cn('n + 1', 2)), '중복조합은 조합으로 바꿔 쓴다.', ['p1line', { w: 24, rows: [{ c: ['○', '○', '|', '|', '…', '|'], hot: [0, 1], t: '칸막이 (n − 1)개', r: '모두 (n + 1)자리' }] }]], [J(fr('(n + 1)n', '2') + ' = 21,', 'n(n + 1) = 42 = 6 × 7'), '이웃한 두 자연수의 곱이 42 가 되는 것은 6 과 7 이다.'], ['n = 6', '']], a: '6' },
        { k: 'trap', h: '서로 다른 것인가, 같은 것인가', q: '서로 다른 연필 5자루를 3명에게 남김없이 나누어 주는 경우의 수는? <span class="nbu">(단, 한 자루도</span> 받지 못하는 사람이 있어도 된다.)',
          f: ['p1diff'],
          bad: '나누어 주는 문제이므로 중복조합 ' + cn(3, 5, 'H') + ' = 21 이다.', good: '연필이 서로 다르면 누가 어느 연필을 받았는지가 구별된다. 연필마다 받을 사람을 고르는 중복순열 ' + cn(3, 5, 'Π') + ' = 3<sup>5</sup> = 243 이다. 연필이 서로 같을 때에만 중복조합 ' + cn(3, 5, 'H') + ' = 21 이다.',
          t: ['나누어 주는 물건이 서로 다른지 같은지를 먼저 본다. 서로 다르면 누가 어느 것을 받았는지가 구별되므로 순서가 있는 셈이다.'] }
      ] }
  ]);
  })();

  // ══════════ 확률과 통계 · 이항정리 ══════════
  (function () {
  // ════════ 이항정리 (P2) · 그림 ════════
  function CB(n, r) { var c = 1, i; for (i = 1; i <= r; i++) c = c * (n - r + i) / i; return Math.round(c); }
  /* 괄호마다 하나씩 고르기. o = { rows: ['100', …](0 은 앞 글자, 1 은 뒤 글자), L: [앞, 뒤], p: 곱을 적을 글(없으면 고른 글자를 이어 씀), res: 아래 한 줄, note: 붉은 한 줄 } 또는 o.set[v] */
  F.p2sel = function (o, v) {
    var d = o.set ? o.set[v || 0] : o, R = d.rows, n = R[0].length, A = d.L || o.L || ['a', 'b'], w = n > 3 ? 56 : 66, g = n > 3 ? 13.5 : 16, pr = n > 3 ? 12.5 : 14, W = n * w + (n > 3 ? 70 : 78), x0 = (300 - W) / 2, s = '', y = 24;
    R.forEach(function (q, z) {
      for (var i = 0; i < n; i++) {
        var x = x0 + i * w + w / 2, k = +q.charAt(i);
        s += ci(x + (k ? g : -g), y - 5, n > 3 ? 9 : 10, k ? K.fRED : K.fBLU, k ? RED : BLU, 1.5) + mt(x - g - pr, y, '(', { z: 18 }) + mt(x + g + pr, y, ')', { z: 18 }) + mt(x, y - .5, '+', { z: 13, c: GRY }) + mt(x - g, y, A[0], { z: 16, b: !k, c: k ? GRY : INK }) + mt(x + g, y, A[1], { z: 16, b: k, c: k ? INK : GRY });
      }
      var xr = x0 + n * w + 6; s += ar(xr, y - 5, xr + 18, y - 5, AMB, 1.8) + mt(xr + 25, y, d.p ? d.p[z] : q.split('').map(function (c) { return A[+c]; }).join(''), { z: 17, a: 's', b: 1 });
      y += 32;
    });
    if (d.res) { s += lb(150, y + 2, d.res, { z: FX.test(d.res) ? 17 : 14, b: 1 }); y += 24; }
    if (d.note) { s += tx(150, y + 2, d.note, { z: 12.5, c: RED }); y += 20; }
    return svg(y - 8, s);
  };
  /* 같은 것끼리 모은 기둥. o = { cols: [{ h: 맨 위 식, it: [칸…], n: 맨 아래 식, c: 색 열쇠, off: 1 이면 빠진 것(붉은 점선) }], note, w } */
  F.p2group = function (o) {
    var C = o.cols, n = C.length, w = o.w || Math.min(72, 292 / n), x0 = (300 - n * w) / 2, m = Math.max.apply(null, C.map(function (c) { return c.it.length; })), s = '', h = 27, y;
    C.forEach(function (c, i) {
      var x = x0 + i * w + w / 2, col = c.off ? [fW, RED] : P3C[c.c || 'a'];
      s += lb(x, 20, c.h, { z: FX.test(c.h) ? 17 : 12.5, b: 1, c: c.off ? RED : INK });
      c.it.forEach(function (t, k) { s += (c.off ? pa('M' + (x - w / 2 + 5) + ' ' + (30 + k * h) + 'h' + (w - 10) + 'v22h' + (10 - w) + 'z', fW, RED, 1.3, '4 3') : rc(x - w / 2 + 5, 30 + k * h, w - 10, 22, col[0], col[1], 1.3, 5)) + mt(x, 46 + k * h, t, { z: 15 }); });
      s += mt(x, 30 + m * h + 16, c.n, { z: 14.5, b: 1, c: c.off ? RED : INK });
    });
    y = 30 + m * h + 26;
    if (o.note) { s += lb(150, y + 12, o.note, { z: FX.test(o.note) ? 16 : 12.5, c: RED, b: 1 }); y += 20; }
    return svg(y, s);
  };
  /* 작은 표. o = { hw: 머리 칸 너비, cw, rows: [{ h: 머리, c: [칸…], z, b }], hot: 강조할 세로줄(배열도, 'v' 이면 단추 값), lo: 단추의 처음 값, note, nc } */
  F.p2tab = function (o, v) {
    var R = o.rows, n = R[0].c.length, hw = o.hw || 64, cw = Math.min(o.cw || 60, (296 - hw) / n), W = hw + n * cw, x0 = (300 - W) / 2, y = 6, s = '', i,
      H = o.hot === 'v' ? [(typeof v === 'number' ? v : o.lo || 0) - (o.lo || 0)] : o.hot === undefined ? [] : [].concat(o.hot);
    R.forEach(function (r) {
      var h = r.hh || 29;
      s += rc(x0, y, hw, h, K.fGRY, GRY, .8) + lb(x0 + hw / 2, y + h / 2 + 5, r.h, { z: FX.test(r.h) ? 14.5 : 12 });
      for (i = 0; i < n; i++) s += rc(x0 + hw + i * cw, y, cw, h, H.indexOf(i) >= 0 ? K.fAMB : fW, GRY, .8) + lb(x0 + hw + (i + .5) * cw, y + h / 2 + 5, String(r.c[i]), { z: r.z || 14.5, b: r.b || (H.indexOf(i) >= 0 ? 1 : 0) });
      y += h;
    });
    H.forEach(function (i) { if (i >= 0 && i < n) s += rc(x0 + hw + i * cw, 6, cw, y - 6, 'none', AMB, 2.2, 2); });
    if (o.note) { s += lb(150, y + 20, o.note, { z: FX.test(o.note) ? 16.5 : 12.5, b: 1, c: o.nc || (FX.test(o.note) ? INK : RED) }); y += 24; }
    return svg(y + 6, s);
  };
  /* 파스칼의 삼각형. o = { from, to, step: 1(단추 값이 마지막 줄), form: 1(조합의 수로) 또는 'v'(둘째 단추일 때), lab: 1(줄 이름), hot: [[n, r, 색 열쇠]…], par: [[n, r]…](위의 두 수와 잇기), band: [[n, r]…](칠할 길), end: [n, r], set: 단추마다 { band, end, hot }, note } */
  F.p2pas = function (o, v) {
    var q = o.set ? o.set[(v || 0) - (o.lo || 0)] || {} : {}, a = o.from === undefined ? 1 : o.from, b = o.step ? (v || a) : o.to, form = o.form === 'v' ? v === 1 : o.form, dx = o.dx || (form ? 46 : Math.min(42, (o.lab ? 222 : 236) / o.to)), dy = form ? 32 : 30, cx = o.lab ? 170 : 150, s = '', n, r,
      X = function (n, r) { return cx + (r - n / 2) * dx; }, Y = function (n) { return 22 + (n - a) * dy; }, hot = (q.hot || o.hot || []).slice(), par = (q.par || o.par || []).slice(), band = q.band || o.band, end = q.end || o.end;
    if (o.step) for (r = 0; r <= b; r++) { hot.push([b, r, 'c']); if (r > 0 && r < b && b > a) par.push([b, r]); }
    if (band) { var P = band.concat(end ? [end] : []), D = P.map(function (p, i) { return (i ? 'L' : 'M') + r1(X(p[0], p[1])) + ' ' + r1(Y(p[0])); }).join(''); s += '<g opacity=".38">' + pa(P.length > 1 ? D : D + 'l.1 0', 'none', BLU, 25) + '</g>'; }
    par.forEach(function (p) { [p[1] - 1, p[1]].forEach(function (k) { s += ln(X(p[0] - 1, k), Y(p[0] - 1) + 2, X(p[0], p[1]), Y(p[0]) - 6, RED, 1.3); }); });
    for (n = a; n <= b; n++) {
      if (o.lab) s += mt(26, Y(n) + 5, 'n = ' + n, { z: 13.5, c: GRY });
      for (r = 0; r <= n; r++) {
        var c = null; hot.forEach(function (h) { if (h[0] === n && h[1] === r) c = P3C[h[2] || 'c']; }); if (end && end[0] === n && end[1] === r) c = P3C.b;
        if (form) s += (c || !band ? rc(X(n, r) - 19, Y(n) - 12, 38, 24, PAPER, 'none', 0, 6) : '') + (c ? rc(X(n, r) - 19, Y(n) - 12, 38, 24, c[0], c[1], 1.4, 6) : '') + mt(X(n, r), Y(n) + 5, '_' + n + 'C_' + r, { z: 14.5, b: c ? 1 : 0 });
        else s += ci(X(n, r), Y(n), 12.5, band && !c ? 'none' : PAPER) + (c ? ci(X(n, r), Y(n), 12.5, c[0], c[1], 1.6) : '') + mt(X(n, r), Y(n) + 5.5, String(CB(n, r)), { z: 15.5, b: 1 });
      }
    }
    var y = Y(b) + (o.note || q.note ? 22 : 18), nt = q.note || o.note;
    if (nt) { s += lb(150, y + 12, nt, { z: FX.test(nt) ? 16.5 : 12.5, b: 1, c: FX.test(nt) ? INK : RED }); y += 22; }
    return svg(o.step ? Math.max(y, Y(o.to) + 18) : y, s);
  };
  /* 이항계수의 막대(높이는 실제 비율). o = { n, step: 1(단추 값이 n), alt: 1(r 이 짝수면 푸른색, 홀수면 붉은색), half: 1(뒤쪽 절반을 누렇게), off: [빠진 r…], note: [[글, 색]…] 또는 함수(n) } */
  F.p2bar = function (o, v) {
    var n = o.step ? (v || o.n) : o.n, w = Math.min(38, 288 / (n + 1)), x0 = (300 - w * (n + 1)) / 2, H = 82, mx = CB(n, Math.floor(n / 2)), s = '', i, y;
    for (i = 0; i <= n; i++) {
      var q = CB(n, i), h = Math.max(2, H * q / mx), x = x0 + i * w, off = (o.off || []).indexOf(i) >= 0, c = off ? RED : o.alt ? (i % 2 ? RED : BLU) : o.half && i > n / 2 ? AMB : BLU, f = c === RED ? K.fRED : c === AMB ? K.fAMB : K.fBLU;
      s += (off ? pa('M' + r1(x + 4) + ' ' + r1(24 + H - h) + 'h' + r1(w - 8) + 'v' + r1(h) + 'h' + r1(8 - w) + 'z', fW, RED, 1.4, '3 3') : rc(x + 4, 24 + H - h, w - 8, h, f, c, 1.5, 2)) + mt(x + w / 2, 19 + H - h, String(q), { z: 14.5, b: 1, c: c }) + mt(x + w / 2, 24 + H + 18, '_' + n + 'C_' + i, { z: 13 });
    }
    s += ln(x0, 24 + H, x0 + w * (n + 1), 24 + H, INK, 1.4); y = 24 + H + 28;
    (typeof o.note === 'function' ? o.note(n) : o.note || []).forEach(function (t) { s += lb(150, y + 12, t[0], { z: FX.test(t[0]) ? 15.5 : 12.5, b: 1, c: t[1] === 'r' ? RED : t[1] === 'a' ? AMB : t[1] === 'b' ? BLU : INK }); y += 20; });
    return svg(y + 2, s);
  };
  /* 일반항의 조각. o = { top: 맨 위 글, p: [[식, 이름, 색 열쇠]…], res: 아래 식 } */
  F.p2term = function (o) {
    var P = o.p, n = P.length, w = n > 2 ? 86 : 118, g = 16, x0 = (300 - n * w - (n - 1) * g) / 2, s = '', y = 8;
    if (o.top) { s += lb(150, 22, o.top, { z: FX.test(o.top) ? 18 : 14, b: 1 }); y = 34; }
    P.forEach(function (q, i) { var x = x0 + i * (w + g), c = P3C[q[2]]; s += rc(x, y, w, 38, c[0], c[1], 1.6, 7) + mt(x + w / 2, y + 26, q[0], { z: 20, b: 1 }) + tx(x + w / 2, y + 55, q[1], { z: 12, c: c[1] === 'none' ? GRY : c[1] }); if (i) s += mt(x - g / 2, y + 25, '×', { z: 16 }); });
    y += 62;
    if (o.res) { s += lb(150, y + 18, o.res, { z: FX.test(o.res) ? 17 : 13, b: 1 }); y += 26; }
    return svg(y + 4, s);
  };
  /* 두 식의 곱에서 짝 찾기. o = { an, bn: 두 식(bf: ['x', '1', 'x', '4'] 이면 (x + 1/x)^4 꼴), a: [항…], b: [항…], link: [[i, j, 곱]…], gone: [[i, j, 곱]…](놓친 짝), note } */
  F.p2pair = function (o) {
    var h = 36, A = o.a, B = o.b, m = Math.max(A.length, B.length), s = '', y0 = o.bf ? 44 : 36, xa = 46, xb = 150, wa = 50, wb = 92, i,
      ya = function (i) { return y0 + m * h / 2 + (i - (A.length - 1) / 2) * h; }, yb = function (i) { return y0 + m * h / 2 + (i - (B.length - 1) / 2) * h; }, L = o.link.concat(o.gone || []), used = function (k, t) { return L.some(function (q) { return q[t] === k; }); };
    s += mt(xa, o.bf ? 26 : 21, o.an, { z: 16.5, b: 1 }) + (o.bf ? mt(xb - 32, 29, '(', { z: 27 }) + mt(xb - 13, 26, o.bf[0] + ' +', { z: 16.5, b: 1 }) + K.fr(xb + 12, 21, o.bf[1], o.bf[2], { z: 14.5, b: 1 }) + mt(xb + 25, 29, ')', { z: 27 }) + mt(xb + 30, 14, o.bf[3], { z: 11.5, a: 's', b: 1 }) : mt(xb, 21, o.bn, { z: 16.5, b: 1 }));
    L.forEach(function (q, k) {
      var no = k >= o.link.length, c = no ? RED : k % 2 ? GRN : AMB;
      s += ln(xa + wa / 2, ya(q[0]), xb - wb / 2, yb(q[1]), c, 2.4, no ? '5 4' : '') + (q[2] ? ar(xb + wb / 2 + 2, yb(q[1]), xb + wb / 2 + 22, yb(q[1]), c, 1.8, no ? '4 3' : '') + mt(xb + wb / 2 + 27, yb(q[1]) + 5, q[2], { z: 16, a: 's', b: 1, c: c }) : '');
    });
    A.forEach(function (t, i) { s += rc(xa - wa / 2, ya(i) - 14, wa, 28, used(i, 0) ? K.fBLU : fW, used(i, 0) ? BLU : GRY, 1.4, 6) + mt(xa, ya(i) + 5, t, { z: 16, b: used(i, 0) }); });
    B.forEach(function (t, i) { s += rc(xb - wb / 2, yb(i) - 14, wb, 28, used(i, 1) ? K.fBLU : fW, used(i, 1) ? BLU : GRY, 1.4, 6) + lb(xb, yb(i) + 5, t, { z: FX.test(t) ? 16 : 14, b: used(i, 1), c: used(i, 1) ? INK : GRY }); });
    var y = y0 + m * h;
    if (o.note) { s += lb(150, y + 16, o.note, { z: FX.test(o.note) ? 16.5 : 12.5, b: 1, c: FX.test(o.note) ? INK : RED }); y += 22; }
    return svg(y + 4, s);
  };
  /* 특정한 한 명을 뽑는 경우와 뽑지 않는 경우. 5명에서 2명 */
  F.p2who = function () {
    var N = ['가', '나', '다', '라', '마'], s = '', R = [['가를 뽑는다', [0, 1], '_4C_1 = 4'], ['가를 뽑지 않는다', [2, 3], '_4C_2 = 6']];
    R.forEach(function (q, k) {
      var y = 44 + k * 66; s += tx(14, y - 22, q[0], { z: 12.5, a: 's', c: k ? BLU : AMB });
      N.forEach(function (t, i) { var on = q[1].indexOf(i) >= 0, x = 30 + i * 38 + (i ? 10 : 0); s += ci(x, y, 14, on ? (i ? K.fBLU : K.fAMB) : fW, on ? (i ? BLU : AMB) : GRY, on ? 2 : 1.2) + tx(x, y + 5, t, { z: 13, c: on ? INK : GRY, n: !on }); });
      s += ln(55, y - 16, 55, y + 16, GRY, 1.2, '3 3') + mt(222, y + 5, q[2], { z: 16, a: 's', b: 1, c: k ? BLU : AMB });
    });
    s += mt(150, 154, '_5C_2 = 4 + 6 = 10', { z: 17, b: 1 });
    return svg(164, s);
  };
  /* 이웃한 두 수와 그 아랫줄의 수. o = { a, b, c: 식 } */
  F.p2tri = function (o) {
    var s = ln(86, 36, 150, 74, RED, 1.6) + ln(214, 36, 150, 74, RED, 1.6);
    [[86, 26, o.a, 'a'], [214, 26, o.b, 'a'], [150, 84, o.c, 'c']].forEach(function (q) { s += rc(q[0] - 54, q[1] - 16, 108, 32, PAPER) + rc(q[0] - 54, q[1] - 16, 108, 32, P3C[q[3]][0], P3C[q[3]][1], 1.6, 7) + mt(q[0], q[1] + 6, q[2], { z: 17, b: 1 }); });
    return svg(106, s + mt(150, 32, '+', { z: 20, c: RED, b: 1 }));
  };
  /* 더한 것을 토막으로. o = { c: [[식, 색 열쇠, 너비]…], br: [처음, 끝, 글] } */
  F.p2seg = function (o) {
    var g = 16, W = o.c.reduce(function (a, q) { return a + q[2]; }, 0) + g * (o.c.length - 1), x = (300 - W) / 2, X = [], s = '';
    o.c.forEach(function (q, i) { var c = P3C[q[1]]; X.push([x, x + q[2]]); s += rc(x, 12, q[2], 32, c[0], c[1] === 'none' ? GRY : c[1], 1.5, 6) + mt(x + q[2] / 2, 33, q[0], { z: 15.5, b: 1 }); if (i) s += mt(x - g / 2, 33, '+', { z: 16 }); x += q[2] + g; });
    var a = X[o.br[0]][0], b = X[o.br[1]][1], m = (a + b) / 2;
    s += pa('M' + a + ' 50q0 8 8 8H' + (m - 6) + 'q6 0 6 7q0 -7 6 -7H' + (b - 8) + 'q8 0 8 -8', 'none', RED, 1.5) + tx(m, 82, o.br[2], { z: 12.5, c: RED });
    return svg(90, s);
  };

  // ════════ 이항정리 (P2) · 글 ════════
  var AB = function (n) { return '(a + b)<sup>' + n + '</sup>'; }, X1 = function (n) { return '(1 + x)<sup>' + n + '</sup>'; };
  var GT0 = Cn('n', 'r') + sp('a', 'n − r') + sp('b', 'r');   // 일반항
  L.add('P2', [
    { id: 'pick', n: '괄호마다 하나씩', s: '전개식의 계수는 왜 조합의 수인가', ty: [], chk: [],
      gist: { f: ['p2sel', { rows: ['100', '010', '001'], note: '3개의 괄호 가운데 b 를 택할 1개를 고른다' }], box: ['자연수 n 에 대하여 ' + NB(AB('n') + ' 을') + ' 전개할 때', NB(sp('a', 'n − r') + sp('b', 'r') + ' 의') + ' 계수는 ' + NB(Cn('n', 'r')) + ' ' + NB('(단, 0 ≤ r ≤ n)')],
        t: ['전개한다는 것은 괄호마다 a 또는 b 를 하나씩 택해 곱하고, 그 곱을 모두 더하는 일이다. b 를 택할 괄호 r개를 고르면 곱이 하나로 정해진다.', '그림은 ' + NB(AB(3) + ' 에서') + ' a<sup>2</sup>b 가 나오는 3가지다. ' + NB(Cn(3, 1) + ' = 3')] },
      cards: [
        { k: 'hook', h: '괄호마다 하나씩 택한다',
          t0: [AB(3) + ' 은 (a + b) 를 3번 곱한 식이다. 전개한다는 것은 괄호마다 a 또는 b 를 하나씩 택해 곱하고, 그 곱을 모두 더하는 일이다.'],
          f: ['p2sel', { set: [{ rows: ['000'] }, { rows: ['100', '010', '001'] }, { rows: ['011', '101', '110'] }, { rows: ['111'] }] }], ctl: { k: 'tabs', o: ['a<sup>3</sup>', 'a<sup>2</sup>b', 'ab<sup>2</sup>', 'b<sup>3</sup>'], v: 0 },
          cap: function (v) { return ['괄호 3개에서 모두 a 를 택한다. 1가지뿐이다.', 'b 를 택하는 괄호가 1개다. 3가지가 모두 a<sup>2</sup>b 가 된다.', 'b 를 택하는 괄호가 2개다. 3가지가 모두 ab<sup>2</sup> 이 된다.', '괄호 3개에서 모두 b 를 택한다. 1가지뿐이다.'][v]; },
          t: ['같은 곱이 나온 횟수가 그 항의 계수다.', [NB(AB(3) + ' = a<sup>3</sup> + 3a<sup>2</sup>b + 3ab<sup>2</sup> + b<sup>3</sup>')]] },
        { k: 'see', h: '곱 8개를 모두 늘어놓기',
          f: ['p2group', { cols: [{ h: 'a^3', it: ['aaa'], n: '_3C_0 = 1' }, { h: 'a^2b', it: ['aab', 'aba', 'baa'], n: '_3C_1 = 3', c: 'c' }, { h: 'ab^2', it: ['abb', 'bab', 'bba'], n: '_3C_2 = 3', c: 'c' }, { h: 'b^3', it: ['bbb'], n: '_3C_3 = 1' }] }],
          cap: NB(AB(3) + ' 에서') + ' 괄호마다 하나씩 택해 곱한 것을 같은 것끼리 모았다.',
          t: ['괄호마다 a, b 의 2가지 가운데 하나를 택하므로 곱은 모두 ' + NB('2 × 2 × 2 = 8개다.') + ' 문자끼리 정리하면 차례로 1개, 3개, 3개, 1개다.', 'b 를 택할 괄호를 고르면 나머지 괄호에서는 저절로 a 를 택한다. 그래서 b 를 r번 택하는 방법은 ' + NB(Cn(3, 'r') + ' 가지다.')] },
        { k: 'rule', h: '계수는 조합의 수', f: ['p2sel', { rows: ['0110'], p: ['a^2b^2'], res: '_4C_2 = 6', note: '4개의 괄호 가운데 b 를 택할 2개를 고른다' }],
          box: ['자연수 n 에 대하여 ' + NB(AB('n') + ' 의') + ' 전개식에서', NB(sp('a', 'n − r') + sp('b', 'r') + ' 의') + ' 계수는 ' + NB(Cn('n', 'r')) + ' ' + NB('(단, 0 ≤ r ≤ n)')],
          ex: [NB(AB(4) + ' 의') + ' 전개식에서 ' + NB('a<sup>2</sup>b<sup>2</sup> 의') + ' 계수는 ' + NB(Cn(4, 2) + ' = 6')],
          t: ['n개의 인수 (a + b) 가운데 r개에서 b 를 택하고, 나머지 (n − r)개에서 a 를 택해 곱하면 ' + NB(sp('a', 'n − r') + sp('b', 'r') + ' 이') + ' 된다. b 를 택할 r개를 고르는 방법이 ' + NB(Cn('n', 'r') + ' 가지다.'), 'a 를 택할 (n − r)개를 고른다고 보아도 ' + NB(Cn('n', 'n − r') + ' = ' + Cn('n', 'r')) + ' 이므로 같은 수다.'] },
        { k: 'walk', h: '택하는 방법으로 계수 구하기', q: '(x + 1)<sup>4</sup> 의 전개식에서 x<sup>2</sup> 의 계수는?',
          steps: [['4개의 인수 (x + 1) 가운데 2개에서 x 를, 나머지 2개에서 1 을 택해 곱하면 x<sup>2</sup> 이 된다.', '1 은 여러 번 곱해도 1 이다.', ['p2sel', { L: ['x', '1'], rows: ['0011', '0101'], p: ['x^2', 'x^2'], note: 'x^2 이 나오는 방법 가운데 2가지' }]], ['x 를 택할 2개를 고르는 방법은 ' + NB(Cn(4, 2) + ' = 6가지다.'), 'x<sup>2</sup> 이 6번 나오므로 모으면 6x<sup>2</sup> 이다.']], a: '6' },
        { k: 'trap', h: '가운데 항을 빠뜨리는 실수', q: AB(3) + ' 을 전개한 식은?', f: ['p2group', { cols: [{ h: 'a^3', it: ['aaa'], n: '1개' }, { h: 'a^2b', it: ['aab', 'aba', 'baa'], n: '3개', off: 1 }, { h: 'ab^2', it: ['abb', 'bab', 'bba'], n: '3개', off: 1 }, { h: 'b^3', it: ['bbb'], n: '1개' }], note: '점선으로 그린 6개가 빠졌다' }],
          bad: '괄호 안의 문자를 각각 세제곱해 ' + NB('a<sup>3</sup> + b<sup>3</sup> 이다.'), good: NB('a<sup>3</sup> + 3a<sup>2</sup>b + 3ab<sup>2</sup> + b<sup>3</sup> 이다.'),
          t: ['a = 1, b = 1 을 넣어 보면 바로 드러난다. ' + NB('(1 + 1)<sup>3</sup> = 8') + ' 이지만 ' + NB('1<sup>3</sup> + 1<sup>3</sup> = 2') + ' 다.'] }
      ] },
    { id: 'binom', n: '이항정리', s: '거듭제곱을 한 번에 전개하는 식', ty: [], chk: ['P2.xy'],
      gist: { f: ['p2term', { p: [['_nC_r', '이항계수', 'c'], ['a^{n−r}', 'a 의 거듭제곱', 'a'], ['b^r', 'b 의 거듭제곱', 'b']] }], box: ['자연수 n 에 대하여', J(AB('n') + ' =', sig('r = 0', 'n', GT0)), '일반항은 ' + NB(GT0) + ' ' + NB('(r = 0, 1, 2, …, n)')],
        t: ['r 에 0 부터 n 까지 차례로 넣어 모두 더하면 전개식이 된다. 항은 모두 (n + 1)개다.', 'a 의 지수와 b 의 지수를 더하면 언제나 n 이다.'] },
      cards: [
        { k: 'see', h: '지수가 하나씩 옮겨 간다', t0: [NB(AB(4) + ' 의') + ' 전개식을 b 를 택한 횟수 r 에 따라 한 항씩 본다.'],
          f: ['p2tab', { hw: 74, rows: [{ h: 'r', c: ['0', '1', '2', '3', '4'] }, { h: 'a 의 지수', c: ['4', '3', '2', '1', '0'] }, { h: 'b 의 지수', c: ['0', '1', '2', '3', '4'] }, { h: '계수', c: ['1', '4', '6', '4', '1'], b: 1 }], hot: 'v' }], ctl: { k: 'step', min: 0, max: 4, v: 0, dn: '◀ 앞의 항', up: '다음 항 ▶', lab: function (v) { return 'r = ' + v; } },
          cap: function (v) { return [J(Cn(4, 0) + 'a<sup>4</sup> = a<sup>4</sup>'), J(Cn(4, 1) + 'a<sup>3</sup>b = 4a<sup>3</sup>b'), J(Cn(4, 2) + 'a<sup>2</sup>b<sup>2</sup> = 6a<sup>2</sup>b<sup>2</sup>'), J(Cn(4, 3) + 'ab<sup>3</sup> = 4ab<sup>3</sup>'), J(Cn(4, 4) + 'b<sup>4</sup> = b<sup>4</sup>')][v]; },
          t: ['r 이 1 커질 때마다 a 의 지수는 1 줄고 b 의 지수는 1 는다. 두 지수의 합은 언제나 4 다.', '다섯 항을 모두 더한 것이 전개식이다.', [J(AB(4) + ' =', 'a<sup>4</sup> + 4a<sup>3</sup>b + 6a<sup>2</sup>b<sup>2</sup> + 4ab<sup>3</sup> + b<sup>4</sup>')]] },
        { k: 'rule', h: '이항정리', f: ['p2term', { top: '(a + b)^n 의 일반항', p: [['_nC_r', '이항계수', 'c'], ['a^{n−r}', 'a 의 거듭제곱', 'a'], ['b^r', 'b 의 거듭제곱', 'b']] }],
          box: ['자연수 n 에 대하여', J(AB('n') + ' =', Cn('n', 0) + sp('a', 'n') + ' + ' + Cn('n', 1) + sp('a', 'n − 1') + 'b + … +', GT0 + ' + … + ' + Cn('n', 'n') + sp('b', 'n')), J(AB('n') + ' =', sig('r = 0', 'n', GT0))],
          ex: [J(AB(3) + ' =', Cn(3, 0) + 'a<sup>3</sup> + ' + Cn(3, 1) + 'a<sup>2</sup>b + ' + Cn(3, 2) + 'ab<sup>2</sup> + ' + Cn(3, 3) + 'b<sup>3</sup>'), J(AB(3) + ' =', 'a<sup>3</sup> + 3a<sup>2</sup>b + 3ab<sup>2</sup> + b<sup>3</sup>')],
          t: ['이것을 <b>이항정리</b>라고 한다. 각 항의 계수 ' + NB(Cn('n', 0) + ', ' + Cn('n', 1) + ', …, ' + Cn('n', 'n') + ' 을') + ' <b>이항계수</b>라 하고, ' + NB(GT0 + ' 을') + ' 전개식의 <b>일반항</b>이라고 한다.', 'a ≠ 0, b ≠ 0 일 때 a<sup>0</sup> = 1, b<sup>0</sup> = 1 이므로 첫 항은 ' + NB(sp('a', 'n')) + ', 마지막 항은 ' + NB(sp('b', 'n') + ' 이다.'), 'r 이 0 부터 n 까지 바뀌므로 항은 모두 (n + 1)개다.'] },
        { k: 'walk', h: '이항정리로 전개하기', q: '이항정리를 이용하여 (x − 2)<sup>4</sup> 을 전개하시오.',
          steps: [['(x − 2)<sup>4</sup> 을 ' + NB('{x + (−2)}<sup>4</sup> 으로') + ' 본다.', '뺄셈은 음수를 더한 것으로 고친다. a 자리에 x, b 자리에 −2 가 온다.'], ['일반항은 ' + NB(Cn(4, 'r') + sp('x', '4 − r') + sp('(−2)', 'r')), 'r 에 0, 1, 2, 3, 4 를 넣는다.', ['p2tab', { hw: 62, rows: [{ h: 'r', c: ['0', '1', '2', '3', '4'] }, { h: '_4C_r', c: ['1', '4', '6', '4', '1'] }, { h: 'x^{4−r}', c: ['x^4', 'x^3', 'x^2', 'x', '1'] }, { h: '(−2)^r', c: ['1', '−2', '4', '−8', '16'] }, { h: '항', c: ['x^4', '−8x^3', '24x^2', '−32x', '16'], b: 1, z: 13.5 }] }]], ['다섯 항을 모두 더한다.', 'r 이 홀수인 항에만 − 가 붙는다.']], a: 'x<sup>4</sup> − 8x<sup>3</sup> + 24x<sup>2</sup> − 32x + 16' },
        { k: 'walk', h: '큰 수를 나눈 나머지', q: '11<sup>10</sup> 을 100 으로 나누었을 때의 나머지는?',
          steps: [['11 = 1 + 10 이므로 ' + NB('11<sup>10</sup> = (1 + 10)<sup>10</sup>'), '100 = 10<sup>2</sup> 과 관계있는 10 이 나오도록 나눈다.'], ['이항정리로 전개하면 ' + J('(1 + 10)<sup>10</sup> =', Cn(10, 0) + ' + ' + Cn(10, 1) + ' × 10 +', Cn(10, 2) + ' × 10<sup>2</sup> + … + ' + Cn(10, 10) + ' × 10<sup>10</sup>'), Cn(10, 2) + ' × 10<sup>2</sup> 부터는 모두 10<sup>2</sup> 이 곱해져 있어 100 의 배수다.', ['p2seg', { c: [['1', 'c', 34], ['10 × 10', 'c', 64], ['_{10}C_2 × 10^2', 'a', 92], ['…', 'a', 40]], br: [2, 3, '모두 100 의 배수'] }]], ['앞의 두 항의 합은 1 + 100 = 101', '101 을 100 으로 나눈 나머지가 구하는 나머지다.'], ['101 = 100 × 1 + 1', '']], a: '1' },
        { k: 'trap', h: '몇 번째 항인지 세는 실수', q: '(x + 1)<sup>6</sup> 의 전개식을 x 의 차수가 높은 것부터 차례로 쓸 때, 3번째 항의 계수는?', f: ['p2tab', { hw: 50, rows: [{ h: '차례', c: ['1', '2', '3', '4', '5', '6', '7'] }, { h: 'r', c: ['0', '1', '2', '3', '4', '5', '6'] }, { h: '항', c: ['x^6', '6x^5', '15x^4', '20x^3', '15x^2', '6x', '1'], z: 13 }], hot: 2 }],
          bad: '3번째이므로 r = 3 이다. ' + NB(Cn(6, 3) + ' = 20') + ' 이다.', good: '첫 항이 r = 0 이므로 3번째 항은 r = 2 다. ' + NB(Cn(6, 2) + ' = 15') + ' 다.',
          t: [NB(GT0 + ' 은') + ' 앞에서부터 (r + 1)번째 항이다.'] }
      ] },
    { id: 'coef', n: '특정한 항의 계수', s: '일반항을 쓰고 지수를 맞춘다', ty: ['coef', 'xy', 'ax'], chk: ['P2.coef', 'P2.ax'],
      gist: { f: ['p2tab', { hw: 66, rows: [{ h: 'r', c: ['0', '1', '2', '3', '4', '5'] }, { h: 'x 의 지수', c: ['5', '4', '3', '2', '1', '0'] }, { h: '계수', c: ['1', '10', '40', '80', '80', '32'] }], hot: 2 }], box: [NO('①') + '일반항 ' + NB(GT0 + ' 을') + ' 쓴다.', NO('②') + '문자의 지수를 r 의 식으로 정리한다.', NO('③') + '지수가 맞는 r 을 구해 계수를 계산한다.'],
        t: ['a, b 자리에는 부호와 앞의 수까지 통째로 넣는다.', '그림은 (x + 2)<sup>5</sup> 의 전개식이다. x<sup>3</sup> 의 계수는 5 − r = 3, 곧 r = 2 일 때이므로 ' + NB(Cn(5, 2) + ' × 2<sup>2</sup> = 40') + ' 이다.'] },
      cards: [
        { k: 'see', h: '일반항은 세 조각', f: ['p2term', { top: '(x + 2)^5 의 일반항', p: [['_5C_r', '조합의 수', 'c'], ['x^{5−r}', '문자', 'a'], ['2^r', '수', 'c']], res: '계수는 _5C_r × 2^r' }],
          t: ['일반항 ' + NB(GT0 + ' 에서') + ' a 자리에 x, b 자리에 2 를 넣은 것이다.', '수끼리 모은 ' + NB(Cn(5, 'r') + ' × 2<sup>r</sup> 이') + ' 계수이고, ' + NB(sp('x', '5 − r') + ' 은') + ' 어느 항인지를 알려 준다. 항마다 몇 차항인지는 x 의 지수만 보면 된다.'] },
        { k: 'rule', h: '지수를 맞추어 r 을 구한다', f: ['p2tab', { hw: 66, rows: [{ h: 'r', c: ['0', '1', '2', '3', '4', '5'] }, { h: 'x 의 지수', c: ['5', '4', '3', '2', '1', '0'] }, { h: '_5C_r', c: ['1', '5', '10', '10', '5', '1'] }, { h: '2^r', c: ['1', '2', '4', '8', '16', '32'] }, { h: '계수', c: ['1', '10', '40', '80', '80', '32'], b: 1 }], hot: 'v' }], ctl: { k: 'step', min: 0, max: 5, v: 0, dn: '◀ 앞의 항', up: '다음 항 ▶', lab: function (v) { return 'r = ' + v; } },
          cap: function (v) { return '(x + 2)<sup>5</sup> 의 전개식에서 ' + ['x<sup>5</sup> 의 계수는 1 이다.', 'x<sup>4</sup> 의 계수는 ' + NB('5 × 2 = 10') + ' 이다.', 'x<sup>3</sup> 의 계수는 ' + NB('10 × 4 = 40') + ' 이다.', 'x<sup>2</sup> 의 계수는 ' + NB('10 × 8 = 80') + ' 이다.', 'x 의 계수는 ' + NB('5 × 16 = 80') + ' 이다.', '상수항은 ' + NB('2<sup>5</sup> = 32') + ' 다.'][v]; },
          box: [NO('①') + '일반항 ' + NB(GT0 + ' 을') + ' 쓴다.<br>a, b 에는 부호와 앞의 수까지 넣는다.', NO('②') + '문자의 지수를 r 의 식으로 정리한다.', NO('③') + '지수가 구하는 차수와 같아지는 r 을 구해 계수를 계산한다.'],
          ex: ['(x + 2)<sup>5</sup> 의 전개식에서 x<sup>3</sup> 의 계수는<br>' + NB('5 − r = 3 에서 r = 2 이므로') + ' ' + NB(Cn(5, 2) + ' × 2<sup>2</sup> = 40')],
          t: ['r 은 0 이상 n 이하의 정수다. 그런 r 이 없으면 그 차수의 항은 없다.'] },
        { k: 'walk', h: '부호까지 통째로', q: '(x − 2)<sup>5</sup> 의 전개식에서 x<sup>2</sup> 의 계수는?',
          steps: [['일반항은 ' + NB(Cn(5, 'r') + sp('x', '5 − r') + sp('(−2)', 'r')), 'b 자리에 −2 를 통째로 넣는다.', ['p2term', { p: [['_5C_r', '조합의 수', 'c'], ['x^{5−r}', '문자', 'a'], ['(−2)^r', '수', 'c']] }]], ['5 − r = 2 에서 r = 3', 'x 의 지수를 2 로 맞춘다.'], [J(Cn(5, 3) + ' × (−2)<sup>3</sup> =', '10 × (−8) =', '−80'), 'r 이 홀수이므로 음수가 된다.']], a: '−80' },
        { k: 'walk', h: '문자가 둘일 때', q: '(x + 2y)<sup>5</sup> 의 전개식에서 x<sup>2</sup>y<sup>3</sup> 의 계수는?',
          steps: [['일반항은 ' + NB(Cn(5, 'r') + sp('x', '5 − r') + sp('(2y)', 'r')), '2y 를 통째로 r제곱한다.', ['p2term', { p: [['_5C_r', '조합의 수', 'c'], ['x^{5−r}', 'x 의 거듭제곱', 'a'], ['(2y)^r', '2y 의 거듭제곱', 'b']], res: '(2y)^r = 2^r y^r' }]], ['정리하면 ' + NB(Cn(5, 'r') + ' × ' + sp('2', 'r') + ' × ' + sp('x', '5 − r') + sp('y', 'r')), 'y 의 지수가 3 이므로 r = 3 이다. 이때 x 의 지수도 5 − 3 = 2 로 맞는다.'], [J(Cn(5, 3) + ' × 2<sup>3</sup> =', '10 × 8 =', '80'), '']], a: '80' },
        { k: 'walk', h: 'x 앞에도 수가 있을 때', q: '(2x − 3)<sup>4</sup> 의 전개식에서 x<sup>3</sup> 의 계수는?',
          steps: [['일반항은 ' + NB(Cn(4, 'r') + sp('(2x)', '4 − r') + sp('(−3)', 'r')), '2x 와 −3 을 각각 통째로 넣는다.', ['p2term', { p: [['_4C_r', '조합의 수', 'c'], ['(2x)^{4−r}', '2x 의 거듭제곱', 'a'], ['(−3)^r', '수', 'c']], res: '(2x)^{4−r} = 2^{4−r}x^{4−r}' }]], ['4 − r = 3 에서 r = 1', 'x 의 지수를 3 으로 맞춘다.'], [J(Cn(4, 1) + ' × 2<sup>3</sup> × (−3) =', '4 × 8 × (−3) =', '−96'), 'x<sup>3</sup> 과 함께 2<sup>3</sup> 도 나온다.']], a: '−96' },
        { k: 'walk', h: 'x<sup>2</sup> 과 x 가 섞여 있을 때', q: '(x<sup>2</sup> − 3x)<sup>5</sup> 의 전개식에서 x<sup>8</sup> 의 계수는?',
          steps: [['일반항은 ' + NB(Cn(5, 'r') + sp('(x<sup>2</sup>)', '5 − r') + sp('(−3x)', 'r')), 'a 자리에 x<sup>2</sup>, b 자리에 −3x 가 온다.'], ['x 의 지수는 ' + NB('2(5 − r) + r = 10 − r'), sp('(x<sup>2</sup>)', '5 − r') + ' = ' + sp('x', '2(5 − r)') + ' 이고, 곱하면 지수끼리 더해진다.'], ['10 − r = 8 에서 r = 2', '구하는 항은 x<sup>8</sup> 이다.', ['p2tab', { hw: 66, rows: [{ h: 'r', c: ['0', '1', '2', '3', '4', '5'] }, { h: 'x 의 지수', c: ['10', '9', '8', '7', '6', '5'] }], hot: 2 }]], [J(Cn(5, 2) + ' × (−3)<sup>2</sup> =', '10 × 9 =', '90'), '']], a: '90' },
        { k: 'walk', h: '계수로 미지수 구하기', q: '(x + a)<sup>6</sup> 의 전개식에서 x<sup>4</sup> 의 계수가 60 일 때, 양수 a 의 값은?',
          steps: [['일반항은 ' + NB(Cn(6, 'r') + sp('x', '6 − r') + sp('a', 'r')), '6 − r = 4 에서 r = 2 다.', ['p2term', { p: [['_6C_r', '조합의 수', 'c'], ['x^{6−r}', '문자', 'a'], ['a^r', '수', 'c']], res: 'r = 2 이면 _6C_2 a^2x^4' }]], ['x<sup>4</sup> 의 계수는 ' + NB(Cn(6, 2) + 'a<sup>2</sup> = 15a<sup>2</sup>'), ''], ['15a<sup>2</sup> = 60 에서 a<sup>2</sup> = 4', '계수가 60 이라는 조건을 쓴다.'], ['a 는 양수이므로 a = 2', 'a<sup>2</sup> = 4 의 해는 2 와 −2 다.']], a: '2' },
        { k: 'trap', h: '앞의 수를 한 번만 곱하는 실수', q: '(2x + 1)<sup>4</sup> 의 전개식에서 x<sup>2</sup> 의 계수는?', f: ['p2term', { top: 'x^2 이 나오는 항', p: [['_4C_2', '조합의 수', 'c'], ['(2x)^2', '2x 의 제곱', 'a'], ['1^2', '수', 'c']], res: '(2x)^2 = 4x^2' }],
          bad: 'x<sup>2</sup> 이 나오는 방법이 ' + NB(Cn(4, 2) + ' = 6가지이고') + ' 앞의 수가 2 이므로 ' + NB('6 × 2 = 12') + ' 다.', good: '2x 를 2번 곱하므로 ' + NB('(2x)<sup>2</sup> = 4x<sup>2</sup> 이다.') + ' ' + NB('6 × 4 = 24') + ' 다.',
          t: ['x 를 택할 때마다 앞의 2 도 함께 곱해진다.'] }
      ] },
    { id: 'const', n: '상수항', s: 'x 의 지수가 0 이 되는 항', ty: ['const'], chk: ['P2.const'],
      gist: { f: ['p2tab', { hw: 60, rows: [{ h: 'r', c: ['0', '1', '2', '3', '4', '5', '6'] }, { h: 'x 의 지수', c: ['6', '4', '2', '0', '−2', '−4', '−6'] }], hot: 3 }], box: ['x ≠ 0, a ≠ 0 이고 n 이 자연수일 때', NB(sp('(x + ' + fr('a', 'x') + ')', 'n') + ' 의') + ' 일반항은 ' + NB(Cn('n', 'r') + sp('a', 'r') + sp('x', 'n − 2r')), '상수항은 ' + NB('n − 2r = 0 인') + ' 항이다.'],
        t: [NB(fr('1', 'x') + ' = ' + sp('x', '−1')) + ' 이므로 ' + NB(fr('a', 'x')) + ' 를 한 번 택할 때마다 x 의 지수가 2 씩 줄어든다.', '그림은 n = 6 일 때 r 에 따른 x 의 지수다. r = 3 일 때 상수항이 나온다.'] },
      cards: [
        { k: 'hook', h: 'x 가 지워지는 항', t0: ['x ≠ 0 일 때 ' + NB(sp('(x + ' + fr('1', 'x') + ')', 6) + ' 의') + ' 전개식에서 ' + NB(fr('1', 'x') + ' 을') + ' 택한 횟수 r 을 바꿔 가며 x 의 지수를 본다.'],
          f: ['p2tab', { hw: 60, rows: [{ h: 'r', c: ['0', '1', '2', '3', '4', '5', '6'] }, { h: 'x 의 지수', c: ['6', '4', '2', '0', '−2', '−4', '−6'] }, { h: '계수', c: ['1', '6', '15', '20', '15', '6', '1'] }], hot: 'v' }], ctl: { k: 'step', min: 0, max: 6, v: 0, dn: '◀ 앞의 항', up: '다음 항 ▶', lab: function (v) { return 'r = ' + v; } },
          cap: function (v) { return ['x 만 6번 택했다. 항은 x<sup>6</sup> 이다.', 'x 를 5번, ' + NB(fr('1', 'x') + ' 을') + ' 1번 택했다. 항은 6x<sup>4</sup> 이다.', 'x 를 4번, ' + NB(fr('1', 'x') + ' 을') + ' 2번 택했다. 항은 15x<sup>2</sup> 이다.', 'x 를 3번, ' + NB(fr('1', 'x') + ' 을') + ' 3번 택해 x 가 모두 약분된다. 상수항은 20 이다.', 'x 를 2번, ' + NB(fr('1', 'x') + ' 을') + ' 4번 택했다. 항은 ' + NB(fr('15', 'x<sup>2</sup>') + ' 이다.'), 'x 를 1번, ' + NB(fr('1', 'x') + ' 을') + ' 5번 택했다. 항은 ' + NB(fr('6', 'x<sup>4</sup>') + ' 이다.'), fr('1', 'x') + ' 만 6번 택했다. 항은 ' + fr('1', 'x<sup>6</sup>') + ' 이다.'][v]; },
          t: [NB(fr('1', 'x') + ' = ' + sp('x', '−1')) + ' 이므로 x 대신 ' + NB(fr('1', 'x') + ' 을') + ' 한 번 택할 때마다 x 의 지수가 2 씩 줄어든다. 지수가 0 이 되는 항이 상수항이다.'] },
        { k: 'rule', h: '상수항은 지수가 0 인 항', f: ['p2term', { top: '일반항의 세 조각', p: [['_nC_r', '조합의 수', 'c'], ['a^r', '수', 'c'], ['x^{n−2r}', '문자', 'a']] }],
          box: ['x ≠ 0, a ≠ 0 이고 n 이 자연수일 때', NB(sp('(x + ' + fr('a', 'x') + ')', 'n') + ' 의') + ' 일반항은<br>' + J(Cn('n', 'r') + sp('x', 'n − r') + sp('(' + fr('a', 'x') + ')', 'r') + ' =', Cn('n', 'r') + sp('a', 'r') + sp('x', 'n − 2r')), '상수항은 ' + NB('n − 2r = 0 을') + ' 만족시키는 정수 r 이 있을 때 나온다.'],
          ex: [NB(sp('(x + ' + fr('1', 'x') + ')', 6) + ' 의') + ' 상수항은<br>' + NB('6 − 2r = 0 에서 r = 3 이므로') + ' ' + NB(Cn(6, 3) + ' = 20')],
          t: [NB(fr('a', 'x') + ' = a' + sp('x', '−1')) + ' 이므로 r제곱하면 ' + NB(sp('a', 'r') + sp('x', '−r') + ' 이') + ' 된다. ' + NB(sp('x', 'n − r') + ' 과') + ' 곱하면 지수끼리 더해져 ' + NB('(n − r) − r = n − 2r') + ' 이다.'] },
        { k: 'walk', h: '상수항 구하기', q: 'x ≠ 0 일 때, ' + sp('(x + ' + fr('3', 'x') + ')', 4) + ' 의 전개식에서 상수항은?',
          steps: [['일반항은 ' + J(Cn(4, 'r') + sp('x', '4 − r') + sp('(' + fr('3', 'x') + ')', 'r') + ' =', Cn(4, 'r') + ' × ' + sp('3', 'r') + ' × ' + sp('x', '4 − 2r')), '분수의 r제곱에서 3 과 x 를 나누어 쓴다.'], ['4 − 2r = 0 에서 r = 2', '상수항이면 x 의 지수가 0 이다.', ['p2tab', { hw: 66, rows: [{ h: 'r', c: ['0', '1', '2', '3', '4'] }, { h: 'x 의 지수', c: ['4', '2', '0', '−2', '−4'] }], hot: 2, cw: 44 }]], [J(Cn(4, 2) + ' × 3<sup>2</sup> =', '6 × 9 =', '54'), '']], a: '54' },
        { k: 'walk', h: 'x 앞의 수와 부호가 함께 있을 때', q: 'x ≠ 0 일 때, ' + sp('(2x − ' + fr('1', 'x') + ')', 6) + ' 의 전개식에서 상수항은?',
          steps: [['일반항은 ' + NB(Cn(6, 'r') + sp('(2x)', '6 − r') + sp('(−' + fr('1', 'x') + ')', 'r')), '− 까지 통째로 넣는다.'], ['정리하면 ' + NB(Cn(6, 'r') + ' × ' + sp('2', '6 − r') + ' × ' + sp('(−1)', 'r') + ' × ' + sp('x', '6 − 2r')), '수끼리, x 끼리 모은다.', ['p2term', { p: [['_6C_r', '조합의 수', 'c'], ['2^{6−r}(−1)^r', '수', 'c'], ['x^{6−2r}', '문자', 'a']] }]], ['6 − 2r = 0 에서 r = 3', ''], [J(Cn(6, 3) + ' × 2<sup>3</sup> × (−1)<sup>3</sup> =', '20 × 8 × (−1) =', '−160'), '']], a: '−160' },
        { k: 'walk', h: 'x<sup>2</sup> 과 만날 때', q: 'x ≠ 0 일 때, ' + sp('(x<sup>2</sup> + ' + fr('1', 'x') + ')', 6) + ' 의 전개식에서 상수항은?',
          steps: [['일반항은 ' + J(Cn(6, 'r') + sp('(x<sup>2</sup>)', '6 − r') + sp('(' + fr('1', 'x') + ')', 'r') + ' =', Cn(6, 'r') + sp('x', '12 − 3r')), 'x 의 지수는 ' + NB('2(6 − r) − r = 12 − 3r') + ' 이다.'], ['12 − 3r = 0 에서 r = 4', '이번에는 r 이 1 커질 때마다 지수가 3 씩 줄어든다.', ['p2tab', { hw: 60, rows: [{ h: 'r', c: ['0', '1', '2', '3', '4', '5', '6'] }, { h: 'x 의 지수', c: ['12', '9', '6', '3', '0', '−3', '−6'] }], hot: 4 }]], [J(Cn(6, 4) + ' =', Cn(6, 2) + ' =', '15'), '']], a: '15' },
        { k: 'walk', h: '상수항이 아닌 항도 같은 방법으로', q: 'x ≠ 0 일 때, ' + sp('(x + ' + fr('2', 'x') + ')', 4) + ' 의 전개식에서 x<sup>2</sup> 의 계수는?',
          steps: [['일반항은 ' + NB(Cn(4, 'r') + ' × ' + sp('2', 'r') + ' × ' + sp('x', '4 − 2r')), ''], ['4 − 2r = 2 에서 r = 1', 'x<sup>2</sup> 의 계수이므로 지수를 2 로 맞춘다.', ['p2tab', { hw: 66, rows: [{ h: 'r', c: ['0', '1', '2', '3', '4'] }, { h: 'x 의 지수', c: ['4', '2', '0', '−2', '−4'] }], hot: 1, cw: 44 }]], [J(Cn(4, 1) + ' × 2 =', '8'), '']], a: '8' },
        { k: 'trap', h: '상수항이 늘 있다고 여기는 실수', q: 'x ≠ 0 일 때, ' + sp('(x + ' + fr('1', 'x') + ')', 5) + ' 의 전개식에 상수항이 있는가?', f: ['p2tab', { hw: 66, rows: [{ h: 'r', c: ['0', '1', '2', '3', '4', '5'] }, { h: 'x 의 지수', c: ['5', '3', '1', '−1', '−3', '−5'] }], note: 'x 의 지수가 0 인 항이 없다' }],
          bad: '항이 6개나 되므로 그 가운데 하나는 상수항이다.', good: NB('5 − 2r = 0 을') + ' 만족시키는 정수 r 이 없다. 상수항은 없다.',
          t: ['n 이 홀수이면 n − 2r 도 홀수이므로 0 이 될 수 없다. r 은 0 이상 n 이하의 정수라는 것을 꼭 확인한다.'] }
      ] },
    { id: 'nfind', n: '계수로 n 구하기', s: '이웃한 두 자연수의 곱으로 고친다', ty: ['nfind'], chk: ['P2.nfind'],
      gist: { f: ['p2tab', { hw: 74, rows: [{ h: 'n', c: ['2', '3', '4', '5', '6', '7', '8'] }, { h: 'n(n − 1)', c: ['2', '6', '12', '20', '30', '42', '56'] }, { h: '_nC_2', c: ['1', '3', '6', '10', '15', '21', '28'], b: 1 }] }], box: ['n 이 2 이상의 자연수일 때', NB(X1('n') + ' 의') + ' 전개식에서 x<sup>2</sup> 의 계수는', NB(Cn('n', 2) + ' = ' + fr('n(n − 1)', '2'))],
        t: ['계수가 주어지면 n(n − 1) 의 값을 구해 이웃한 두 자연수의 곱으로 나타낸다. 큰 쪽이 n 이다.', '그림은 n 이 2 부터 8 까지일 때의 값이다.'] },
      cards: [
        { k: 'see', h: 'x<sup>2</sup> 의 계수는 어떻게 커지는가', t0: [NB(X1('n') + ' 의') + ' 전개식에서 x<sup>2</sup> 의 계수는 ' + NB(Cn('n', 2) + ' 다.') + ' ' + NB('(단, n ≥ 2)') + ' n 을 바꿔 가며 그 값을 본다.'],
          f: ['p2tab', { hw: 74, rows: [{ h: 'n', c: ['2', '3', '4', '5', '6', '7', '8'] }, { h: 'n(n − 1)', c: ['2', '6', '12', '20', '30', '42', '56'] }, { h: '_nC_2', c: ['1', '3', '6', '10', '15', '21', '28'], b: 1 }], hot: 'v', lo: 2 }], ctl: { k: 'step', min: 2, max: 8, v: 2, dn: '◀ n 을 1 작게', up: 'n 을 1 크게 ▶', lab: function (v) { return 'n = ' + v; } },
          cap: function (v) { return J(Cn(v, 2) + ' = ' + fr(v + ' × ' + (v - 1), '2 × 1') + ' =', String(v * (v - 1) / 2)); },
          t: ['n 이 커지면 계수도 커지므로, 계수가 하나 주어지면 n 도 하나로 정해진다.'] },
        { k: 'rule', h: '계수를 n 의 식으로', f: ['p2bar', { n: 5, note: [['(1 + x)^5 의 전개식의 계수', 'k']] }],
          box: ['n 이 자연수일 때 ' + NB(X1('n') + ' 의') + ' 전개식에서', 'x 의 계수는 ' + NB(Cn('n', 1) + ' = n'), 'x<sup>2</sup> 의 계수는 ' + NB(Cn('n', 2) + ' = ' + fr('n(n − 1)', '2')) + ' ' + NB('(단, n ≥ 2)'), 'x<sup>3</sup> 의 계수는 ' + NB(Cn('n', 3) + ' = ' + fr('n(n − 1)(n − 2)', '6')) + ' ' + NB('(단, n ≥ 3)')],
          ex: [NB('n = 5 일 때') + ' x 의 계수는 5, x<sup>2</sup> 의 계수는 ' + NB(fr('5 × 4', '2') + ' = 10') + ', x<sup>3</sup> 의 계수는 ' + NB(fr('5 × 4 × 3', '6') + ' = 10')],
          t: ['일반항이 ' + NB(Cn('n', 'r') + ' × ' + sp('1', 'n − r') + ' × ' + sp('x', 'r') + ' = ' + Cn('n', 'r') + sp('x', 'r')) + ' 이므로 ' + NB(sp('x', 'r') + ' 의') + ' 계수가 그대로 ' + NB(Cn('n', 'r') + ' 이다.')] },
        { k: 'walk', h: '이웃한 두 자연수의 곱', q: X1('n') + ' 의 전개식에서 x<sup>2</sup> 의 계수가 28 일 때, 자연수 n 의 값은?',
          steps: [['x<sup>2</sup> 의 계수는 ' + NB(Cn('n', 2) + ' = ' + fr('n(n − 1)', '2')), ''], [NB(fr('n(n − 1)', '2') + ' = 28 에서') + ' ' + NB('n(n − 1) = 56'), '양변에 2 를 곱한다.'], ['56 = 8 × 7 이므로 n = 8', '이웃한 두 자연수의 곱으로 나타낸다. 큰 쪽이 n 이다.', ['p2tab', { hw: 74, rows: [{ h: 'n', c: ['5', '6', '7', '8', '9'] }, { h: 'n(n − 1)', c: ['20', '30', '42', '56', '72'] }], hot: 3, cw: 44 }]]], a: '8' },
        { k: 'walk', h: 'x 앞에 수가 있을 때', q: '(1 + 2x)<sup>n</sup> 의 전개식에서 x<sup>2</sup> 의 계수가 60 일 때, 자연수 n 의 값은?',
          steps: [['x<sup>2</sup> 항은 ' + J(Cn('n', 2) + '(2x)<sup>2</sup> =', Cn('n', 2) + ' × 4x<sup>2</sup>'), '2x 를 통째로 제곱한다.', ['p2term', { p: [['_nC_2', '조합의 수', 'c'], ['(2x)^2', '2x 의 제곱', 'a']], res: '(2x)^2 = 4x^2' }]], [NB(Cn('n', 2) + ' × 4 = 60 에서') + ' ' + NB(Cn('n', 2) + ' = 15'), ''], [NB('n(n − 1) = 30 = 6 × 5') + ' 이므로 n = 6', '']], a: '6' },
        { k: 'walk', h: '두 계수의 관계가 주어질 때', q: X1('n') + ' 의 전개식에서 x<sup>2</sup> 의 계수가 x 의 계수의 3배일 때, 2 이상의 자연수 n 의 값은?',
          steps: [['x 의 계수는 n, x<sup>2</sup> 의 계수는 ' + NB(fr('n(n − 1)', '2')), NB(Cn('n', 1) + ' = n') + ' 이다.'], [NB(fr('n(n − 1)', '2') + ' = 3n 에서') + ' ' + NB('n(n − 1) = 6n'), '조건을 식으로 쓰고 양변에 2 를 곱한다.'], ['n − 1 = 6 에서 n = 7', 'n 은 0 이 아니므로 양변을 n 으로 나눈다.', ['p2bar', { n: 7, note: [['x 의 계수 7, x^2 의 계수 21', 'k']] }]]], a: '7' },
        { k: 'trap', h: '2 로 나누는 것을 잊는 실수', q: X1('n') + ' 의 전개식에서 x<sup>2</sup> 의 계수가 6 일 때, 자연수 n 의 값은?', f: ['p2tab', { hw: 74, rows: [{ h: 'n', c: ['2', '3', '4', '5'] }, { h: 'n(n − 1)', c: ['2', '6', '12', '20'] }, { h: '_nC_2', c: ['1', '3', '6', '10'], b: 1 }], hot: 2, cw: 48 }],
          bad: NB('n(n − 1) = 6 = 3 × 2') + ' 이므로 n = 3 이다.', good: NB(fr('n(n − 1)', '2') + ' = 6 에서') + ' ' + NB('n(n − 1) = 12 = 4 × 3') + ' 이므로 n = 4 다.',
          t: ['구한 n 을 다시 넣어 확인한다. ' + NB(Cn(3, 2) + ' = 3,') + ' ' + NB(Cn(4, 2) + ' = 6') + ' 이다.'] }
      ] },
    { id: 'prod', n: '두 식의 곱에서 계수', s: '어느 항끼리 곱해야 하는가', ty: ['prod'], chk: ['P2.prod'],
      gist: { f: ['p2pair', { an: 'x + 1', bn: '(x − 2)^4', a: ['x', '1'], b: ['−8x^3', '24x^2', '−32x', '16'], link: [[0, 2, '−32x^2'], [1, 1, '24x^2']] }], box: [NO('①') + '곱해서 구하는 차수가 되는 짝을 모두 찾는다.', NO('②') + '짝마다 계수를 곱한다.', NO('③') + '모두 더한다.'],
        t: ['거듭제곱인 식은 전부 전개하지 않고, 짝이 되는 항의 계수만 일반항으로 구한다.', '그림은 (x + 1)(x − 2)<sup>4</sup> 에서 x<sup>2</sup> 이 되는 짝이다. ' + NB('−32 + 24 = −8') + ' 이 x<sup>2</sup> 의 계수다.'] },
      cards: [
        { k: 'hook', h: '짝이 되는 항 찾기', t0: ['(x + 2)(x + 1)<sup>3</sup> 을 전개할 때, 앞의 식의 항과 뒤의 식의 항을 하나씩 곱한다. 구하는 차수를 바꿔 가며 짝을 본다.'],
          f: function (v) { return ['p2pair', { an: 'x + 2', bn: '(x + 1)^3', a: ['x', '2'], b: ['x^3', '3x^2', '3x', '1'], link: [[[0, 0, 'x^4']], [[0, 1, '3x^3'], [1, 0, '2x^3']], [[0, 2, '3x^2'], [1, 1, '6x^2']], [[0, 3, 'x'], [1, 2, '6x']]][v] }]; }, ctl: { k: 'tabs', o: ['x<sup>4</sup>', 'x<sup>3</sup>', 'x<sup>2</sup>', 'x'], v: 2 },
          cap: function (v) { return ['x<sup>4</sup> 이 되는 짝은 x 와 x<sup>3</sup> 뿐이다. 계수는 1 이다.', 'x 는 3x<sup>2</sup> 과, 2 는 x<sup>3</sup> 과 짝이다. 계수는 ' + NB('3 + 2 = 5') + ' 다.', 'x 는 3x 와, 2 는 3x<sup>2</sup> 과 짝이다. 계수는 ' + NB('3 + 6 = 9') + ' 다.', 'x 는 1 과, 2 는 3x 와 짝이다. 계수는 ' + NB('1 + 6 = 7') + ' 이다.'][v]; },
          t: ['앞의 식에서 x 를 쓰면 뒤의 식에서는 차수가 1 낮은 항을, 앞의 식에서 상수를 쓰면 뒤의 식에서는 차수가 같은 항을 써야 한다.'] },
        { k: 'rule', h: '짝마다 곱해서 더한다', f: ['p2pair', { an: 'x^2 + 1', bn: '(x + 1)^4', a: ['x^2', '1'], b: ['x^4', '4x^3', '6x^2', '4x', '1'], link: [[0, 2, '6x^4'], [1, 0, 'x^4']] }], cap: '(x<sup>2</sup> + 1)(x + 1)<sup>4</sup> 에서 x<sup>4</sup> 이 되는 짝이다.',
          box: [NO('①') + '앞의 식의 항마다, 곱해서 구하는 차수가 되는 뒤의 식의 항을 찾는다.', NO('②') + '뒤의 식에서 그 항의 계수를 일반항으로 구한다.', NO('③') + '짝마다 계수를 곱해서 모두 더한다.'],
          ex: ['(x<sup>2</sup> + 1)(x + 1)<sup>4</sup> 의 전개식에서 x<sup>4</sup> 의 계수는<br>' + J('1 × ' + Cn(4, 2) + ' + 1 × ' + Cn(4, 4) + ' =', '6 + 1 =', '7')],
          t: ['앞의 식에 항이 3개 있으면 짝도 3개까지 생길 수 있다. 짝이 없는 항은 넘어간다.'] },
        { k: 'walk', h: '두 짝을 찾는다', q: '(x + 1)(x − 2)<sup>4</sup> 의 전개식에서 x<sup>2</sup> 의 계수는?',
          steps: [['x 는 (x − 2)<sup>4</sup> 의 x 항과, 1 은 x<sup>2</sup> 항과 곱해야 x<sup>2</sup> 이 된다.', '짝을 먼저 찾는다.', ['p2pair', { an: 'x + 1', bn: '(x − 2)^4', a: ['x', '1'], b: ['x^2 항', 'x 항'], link: [[0, 1], [1, 0]] }]], ['x 의 계수는 ' + J(Cn(4, 3) + ' × (−2)<sup>3</sup> =', '4 × (−8) =', '−32'), '일반항 ' + NB(Cn(4, 'r') + sp('x', '4 − r') + sp('(−2)', 'r') + ' 에서') + ' r = 3 이다.'], ['x<sup>2</sup> 의 계수는 ' + J(Cn(4, 2) + ' × (−2)<sup>2</sup> =', '6 × 4 =', '24'), 'r = 2 이다.'], ['1 × (−32) + 1 × 24 = −8', '앞의 식의 두 항은 계수가 모두 1 이다.', ['p2pair', { an: 'x + 1', bn: '(x − 2)^4', a: ['x', '1'], b: ['24x^2', '−32x'], link: [[0, 1, '−32x^2'], [1, 0, '24x^2']] }]]], a: '−8' },
        { k: 'walk', h: '앞의 식에도 수가 있을 때', q: '(1 + 2x)(1 + x)<sup>5</sup> 의 전개식에서 x<sup>3</sup> 의 계수는?',
          steps: [['1 은 x<sup>3</sup> 항과, 2x 는 x<sup>2</sup> 항과 곱해야 x<sup>3</sup> 이 된다.', '짝을 먼저 찾는다.', ['p2pair', { an: '1 + 2x', bn: '(1 + x)^5', a: ['1', '2x'], b: ['x^2 항', 'x^3 항'], link: [[0, 1], [1, 0]] }]], ['(1 + x)<sup>5</sup> 에서 ' + NB('x<sup>3</sup> 의 계수는 ' + Cn(5, 3) + ' = 10,') + ' ' + NB('x<sup>2</sup> 의 계수는 ' + Cn(5, 2) + ' = 10'), ''], ['1 × 10 + 2 × 10 = 30', '2x 의 계수 2 를 잊지 않고 곱한다.', ['p2pair', { an: '1 + 2x', bn: '(1 + x)^5', a: ['1', '2x'], b: ['10x^2', '10x^3'], link: [[0, 1, '10x^3'], [1, 0, '20x^3']] }]]], a: '30' },
        { k: 'walk', h: 'x<sup>2</sup> 이 곱해질 때', q: '(x<sup>2</sup> + 1)(x + 2)<sup>4</sup> 의 전개식에서 x<sup>2</sup> 의 계수는?',
          steps: [['x<sup>2</sup> 은 상수항과, 1 은 x<sup>2</sup> 항과 곱해야 x<sup>2</sup> 이 된다.', '짝을 먼저 찾는다.', ['p2pair', { an: 'x^2 + 1', bn: '(x + 2)^4', a: ['x^2', '1'], b: ['x^2 항', '상수항'], link: [[0, 1], [1, 0]] }]], ['(x + 2)<sup>4</sup> 의 상수항은 2<sup>4</sup> = 16', '모두 2 를 택한 경우다.'], ['(x + 2)<sup>4</sup> 의 x<sup>2</sup> 의 계수는 ' + J(Cn(4, 2) + ' × 2<sup>2</sup> =', '24'), ''], ['1 × 16 + 1 × 24 = 40', '', ['p2pair', { an: 'x^2 + 1', bn: '(x + 2)^4', a: ['x^2', '1'], b: ['24x^2', '16'], link: [[0, 1, '16x^2'], [1, 0, '24x^2']] }]]], a: '40' },
        { k: 'walk', h: '분수식과 곱할 때', q: 'x ≠ 0 일 때, (x<sup>2</sup> + 2)' + sp('(x + ' + fr('1', 'x') + ')', 4) + ' 의 전개식에서 x<sup>2</sup> 의 계수는?',
          steps: [['x<sup>2</sup> 은 상수항과, 2 는 x<sup>2</sup> 항과 곱해야 x<sup>2</sup> 이 된다.', '짝을 먼저 찾는다.', ['p2pair', { an: 'x^2 + 2', bf: ['x', '1', 'x', '4'], a: ['x^2', '2'], b: ['x^2 항', '상수항'], link: [[0, 1], [1, 0]] }]], [NB(sp('(x + ' + fr('1', 'x') + ')', 4) + ' 의') + ' 일반항은 ' + NB(Cn(4, 'r') + sp('x', '4 − 2r')), '택한 ' + NB(fr('1', 'x') + ' 의') + ' 개수가 r 이다.'], ['상수항은 r = 2 일 때 ' + NB(Cn(4, 2) + ' = 6'), 'x<sup>2</sup> 의 계수는 r = 1 일 때 ' + NB(Cn(4, 1) + ' = 4') + ' 다.'], ['1 × 6 + 2 × 4 = 14', '앞의 식의 계수 1 과 2 를 곱해 더한다.', ['p2pair', { an: 'x^2 + 2', bf: ['x', '1', 'x', '4'], a: ['x^2', '2'], b: ['4x^2', '6'], link: [[0, 1, '6x^2'], [1, 0, '8x^2']] }]]], a: '14' },
        { k: 'trap', h: '한 짝만 곱하는 실수', q: '(x + 2)(x + 1)<sup>4</sup> 의 전개식에서 x<sup>3</sup> 의 계수는?', f: ['p2pair', { an: 'x + 2', bn: '(x + 1)^4', a: ['x', '2'], b: ['4x^3', '6x^2'], link: [[0, 1, '6x^3']], gone: [[1, 0, '8x^3']], note: '점선으로 이은 짝을 놓쳤다' }],
          bad: 'x 와 6x<sup>2</sup> 을 곱해 계수는 6 이다.', good: '2 와 4x<sup>3</sup> 의 곱 8x<sup>3</sup> 도 있다. ' + NB('6 + 8 = 14') + ' 다.',
          t: ['앞의 식의 항을 하나씩 짚으며 짝을 찾으면 빠뜨리지 않는다.'] }
      ] },
    { id: 'pascal', n: '파스칼의 삼각형', s: '이웃한 두 수를 더하면 아랫줄', ty: ['pas'], chk: ['P2.pas'],
      gist: { f: ['p2pas', { to: 5, hot: [[4, 1, 'a'], [4, 2, 'a'], [5, 2, 'c']], par: [[5, 2]], lab: 1 }], box: ['1 ≤ r &lt; n 인 두 자연수 n, r 에 대하여', NB(Cn('n − 1', 'r − 1') + ' + ' + Cn('n − 1', 'r') + ' = ' + Cn('n', 'r'))],
        t: ['파스칼의 삼각형에서 이웃한 두 수를 더하면 그 아래쪽 가운데의 수가 된다.', '그림에서 ' + NB(Cn(4, 1) + ' + ' + Cn(4, 2) + ' = 4 + 6 = 10 = ' + Cn(5, 2)) + ' 다.'] },
      cards: [
        { k: 'hook', h: '한 줄씩 채우기', t0: [NB(AB('n') + ' 의') + ' 전개식의 이항계수를 n = 1 부터 한 줄씩 적는다. 새 줄의 수는 바로 윗줄의 이웃한 두 수를 더한 것이다.'],
          f: ['p2pas', { to: 6, step: 1, lab: 1 }], ctl: { k: 'step', min: 1, max: 6, v: 1, dn: '◀ 한 줄 위', up: '한 줄 아래 ▶', lab: function (v) { return 'n = ' + v; } },
          cap: function (v) { return ['a + b 의 계수는 1, 1 이다.', '1 + 1 = 2 이고 양 끝은 1 이다.', '1 + 2 = 3, 2 + 1 = 3 이고 양 끝은 1 이다.', '1 + 3 = 4, 3 + 3 = 6, 3 + 1 = 4 이고 양 끝은 1 이다.', '1 + 4 = 5, 4 + 6 = 10, 6 + 4 = 10, 4 + 1 = 5 이고 양 끝은 1 이다.', '1 + 5 = 6, 5 + 10 = 15, 10 + 10 = 20 이고, 나머지는 좌우 대칭이다.'][v - 1]; },
          t: ['이렇게 이항계수를 차례로 늘어놓은 것을 <b>파스칼의 삼각형</b>이라고 한다.', '맨 위에 ' + NB(Cn(0, 0) + ' = 1 을') + ' 한 줄 더 적기도 한다.'] },
        { k: 'rule', h: '파스칼의 삼각형의 성질', f: ['p2pas', { to: 5, form: 'v', hot: [[4, 1, 'a'], [4, 2, 'a'], [5, 2, 'c']], par: [[5, 2]] }], ctl: { k: 'tabs', o: ['수로 보기', '조합으로 보기'], v: 0 }, cap: function (v) { return [NB('4 + 6 = 10') + ' 이다.', NB(Cn(4, 1) + ' + ' + Cn(4, 2) + ' = ' + Cn(5, 2)) + ' 다.'][v]; },
          box: [NO('①') + '각 줄의 양 끝의 수는 1 이다.<br>' + NB(Cn('n', 0) + ' = ' + Cn('n', 'n') + ' = 1'), NO('②') + '각 줄의 수는 좌우 대칭이다.<br>' + NB(Cn('n', 'r') + ' = ' + Cn('n', 'n − r')) + ' ' + NB('(단, 0 ≤ r ≤ n)'), NO('③') + '이웃한 두 수의 합은 그 두 수의 아래쪽 가운데의 수와 같다.<br>' + NB(Cn('n − 1', 'r − 1') + ' + ' + Cn('n − 1', 'r') + ' = ' + Cn('n', 'r')) + ' ' + NB('(단, 1 ≤ r &lt; n)')],
          ex: [NB(Cn(4, 1) + ' + ' + Cn(4, 2) + ' = 4 + 6 = 10 = ' + Cn(5, 2))],
          t: ['n번째 줄의 수는 왼쪽부터 ' + NB(Cn('n', 0) + ', ' + Cn('n', 1) + ', …, ' + Cn('n', 'n')) + ' 이다.'] },
        { k: 'see', h: '왜 더하면 되는가', f: ['p2who'], cap: '가, 나, 다, 라, 마 5명 가운데 2명을 뽑는 방법을 가를 뽑는지에 따라 나누었다.',
          t: ['가를 뽑으면 남은 4명에서 1명을 더 뽑는다. ' + NB(Cn(4, 1) + ' = 4가지다.'), '가를 뽑지 않으면 남은 4명에서 2명을 뽑는다. ' + NB(Cn(4, 2) + ' = 6가지다.'), '두 경우는 동시에 일어나지 않으므로 더하면 5명에서 2명을 뽑는 방법의 수가 된다.', [NB(Cn(4, 1) + ' + ' + Cn(4, 2) + ' = ' + Cn(5, 2))]] },
        { k: 'walk', h: '두 조합을 하나로', q: Cn(7, 3) + ' + ' + Cn(7, 4) + ' = ' + Cn('n', 4) + ' 를 만족시키는 자연수 n 의 값은?',
          steps: [['n = 7 인 줄에서 ' + NB(Cn(7, 3)) + ' 과 ' + NB(Cn(7, 4)) + ' 는 이웃한 두 수다.', '뒤의 첨자가 3 과 4 로 이어진다.', ['p2tri', { a: '_7C_3 = 35', b: '_7C_4 = 35', c: '_8C_4 = 70' }]], ['이웃한 두 수의 합은 아랫줄의 수이므로 ' + NB(Cn(7, 3) + ' + ' + Cn(7, 4) + ' = ' + Cn(8, 4)), '앞의 첨자는 1 커지고, 뒤의 첨자는 둘 가운데 큰 쪽이다.'], ['n = 8', '']], a: '8' },
        { k: 'walk', h: '삼각형의 한 줄로 전개하기', q: '파스칼의 삼각형을 이용하여 (x − 1)<sup>5</sup> 을 전개하시오.',
          steps: [['n = 5 인 줄은 1, 5, 10, 10, 5, 1', '윗줄 1, 4, 6, 4, 1 에서 이웃한 두 수를 더한다.', ['p2pas', { from: 3, to: 5, hot: [[5, 0, 'c'], [5, 1, 'c'], [5, 2, 'c'], [5, 3, 'c'], [5, 4, 'c'], [5, 5, 'c']], par: [[5, 1], [5, 2], [5, 3], [5, 4]], lab: 1 }]], ['b 자리에 −1 이 오므로 + 와 − 가 번갈아 나온다.', NB('(−1)<sup>r</sup> 은') + ' r 이 0 또는 짝수이면 1, 홀수이면 −1 이다.'], ['x 의 지수를 5 부터 1 씩 줄여 가며 쓴다.', '']], a: 'x<sup>5</sup> − 5x<sup>4</sup> + 10x<sup>3</sup> − 10x<sup>2</sup> + 5x − 1' },
        { k: 'trap', h: '뒤의 첨자를 잘못 쓰는 실수', q: Cn(6, 2) + ' + ' + Cn(6, 3) + ' 을 조합 하나로 나타내면?', f: ['p2tri', { a: '_6C_2 = 15', b: '_6C_3 = 20', c: '_7C_3 = 35' }],
          bad: '앞의 첨자만 1 키워 ' + NB(Cn(7, 2) + ' 다.'), good: '뒤의 첨자는 큰 쪽을 따라 ' + NB(Cn(7, 3) + ' 이다.'),
          t: ['값으로 확인하면 ' + NB('15 + 20 = 35 = ' + Cn(7, 3)) + ' 이고, ' + NB(Cn(7, 2) + ' = 21') + ' 이다.'] }
      ] },
    { id: 'hockey', n: '비스듬히 더하기', s: '이어진 합은 꺾인 자리의 수', ty: ['hockey'], chk: ['P2.hockey'],
      gist: { f: ['p2pas', { to: 6, band: [[2, 2], [3, 2], [4, 2], [5, 2]], end: [6, 3], note: '1 + 3 + 6 + 10 = 20' }], box: ['r ≤ n 인 두 자연수 r, n 에 대하여', J(Cn('r', 'r') + ' + ' + Cn('r + 1', 'r') + ' + … + ' + Cn('n', 'r') + ' =', Cn('n + 1', 'r + 1'))],
        t: ['파스칼의 삼각형에서 오른쪽 끝의 1 부터 비스듬히 내려가며 더한 값은, 그 끝에서 반대쪽 아래로 꺾인 자리의 수와 같다.', '그림에서 ' + NB(Cn(2, 2) + ' + ' + Cn(3, 2) + ' + ' + Cn(4, 2) + ' + ' + Cn(5, 2) + ' = ' + Cn(6, 3)) + ' 이다.'] },
      cards: [
        { k: 'see', h: '비스듬히 내려가며 더하면', t0: ['파스칼의 삼각형에서 오른쪽 끝의 1 부터 왼쪽 아래로 비스듬히 내려가며 더해 본다.'],
          f: ['p2pas', { to: 6, set: [{ band: [[2, 2]], end: [3, 3] }, { band: [[2, 2], [3, 2]], end: [4, 3] }, { band: [[2, 2], [3, 2], [4, 2]], end: [5, 3] }, { band: [[2, 2], [3, 2], [4, 2], [5, 2]], end: [6, 3] }] }], ctl: { k: 'step', min: 0, max: 3, v: 0, dn: '◀ 한 칸 빼기', up: '한 칸 더하기 ▶', lab: function (v) { return '수 ' + (v + 1) + '개의 합'; } },
          cap: function (v) { return ['1 은 오른쪽 아래의 1 과 같다.', NB('1 + 3 = 4') + ' 다. 꺾인 자리에 4 가 있다.', NB('1 + 3 + 6 = 10') + ' 이다. 꺾인 자리에 10 이 있다.', NB('1 + 3 + 6 + 10 = 20') + ' 이다. 꺾인 자리에 20 이 있다.'][v]; },
          t: ['어디에서 멈추어도 합은 마지막 수의 오른쪽 아래에 있다. 길의 모양이 하키 스틱을 닮아 ‘하키 스틱 성질’이라고도 부른다.'] },
        { k: 'rule', h: '비스듬히 더한 합', f: ['p2pas', { to: 5, form: 1, band: [[1, 1], [2, 1], [3, 1], [4, 1]], end: [5, 2] }],
          box: ['r ≤ n 인 두 자연수 r, n 에 대하여', J(Cn('r', 'r') + ' + ' + Cn('r + 1', 'r') + ' + … + ' + Cn('n', 'r') + ' =', Cn('n + 1', 'r + 1')), '합의 기호로 쓰면 ' + NB(sig('k = r', 'n', Cn('k', 'r')) + ' = ' + Cn('n + 1', 'r + 1'))],
          ex: [J(Cn(1, 1) + ' + ' + Cn(2, 1) + ' + ' + Cn(3, 1) + ' + ' + Cn(4, 1) + ' =', '1 + 2 + 3 + 4 =', '10 =', Cn(5, 2))],
          t: ['뒤의 첨자 r 이 모두 같고, 양 끝의 수인 ' + NB(Cn('r', 'r') + ' = 1 부터') + ' 빠짐없이 이어서 더할 때 쓴다.', '앞의 첨자는 마지막 것보다 1 크고, 뒤의 첨자도 1 크다.'] },
        { k: 'walk', h: '왜 꺾인 자리의 수가 되는가', q: Cn(2, 2) + ' + ' + Cn(3, 2) + ' + ' + Cn(4, 2) + ' + ' + Cn(5, 2) + ' 의 값은?',
          steps: [[NB(Cn(2, 2) + ' = 1 = ' + Cn(3, 3)) + ' 이므로 첫 항을 ' + NB(Cn(3, 3) + ' 으로') + ' 바꾼다.', '바로 옆의 ' + NB(Cn(3, 2) + ' 와') + ' 이웃하게 만든다.', ['p2pas', { from: 2, to: 4, form: 1, hot: [[2, 2, 'x'], [3, 2, 'a'], [3, 3, 'a'], [4, 3, 'c']], par: [[4, 3]] }]], [NB(Cn(3, 3) + ' + ' + Cn(3, 2) + ' = ' + Cn(4, 3)), '이웃한 두 수의 합은 아랫줄의 수다.'], [NB(Cn(4, 3) + ' + ' + Cn(4, 2) + ' = ' + Cn(5, 3)), '같은 일을 되풀이한다.'], [J(Cn(5, 3) + ' + ' + Cn(5, 2) + ' =', Cn(6, 3) + ' =', '20'), '', ['p2pas', { from: 2, to: 6, form: 1, dx: 42, band: [[2, 2], [3, 2], [4, 2], [5, 2]], end: [6, 3] }]]], a: '20' },
        { k: 'walk', h: '두 첨자가 함께 커질 때', q: Cn(2, 0) + ' + ' + Cn(3, 1) + ' + ' + Cn(4, 2) + ' + ' + Cn(5, 3) + ' 의 값은?',
          steps: [['두 첨자의 차가 언제나 2 다.', '이 네 수도 비스듬히 이어져 있다. 이번에는 왼쪽 끝에서 오른쪽 아래로 내려간다.', ['p2pas', { from: 1, to: 6, band: [[2, 0], [3, 1], [4, 2], [5, 3]] }]], [NB(Cn('n', 'r') + ' = ' + Cn('n', 'n − r') + ' 을') + ' 써서 ' + NB(Cn(2, 2) + ' + ' + Cn(3, 2) + ' + ' + Cn(4, 2) + ' + ' + Cn(5, 2)) + ' 로 고친다.', '좌우 대칭이므로 값은 그대로다.'], [J(Cn(6, 3) + ' =', '20'), '뒤의 첨자가 모두 2 이고 ' + NB(Cn(2, 2) + ' 부터') + ' 이어진 합이다.']], a: '20' },
        { k: 'walk', h: '전개식을 이어 더할 때', q: '(1 + x)<sup>2</sup> + (1 + x)<sup>3</sup> + (1 + x)<sup>4</sup> + (1 + x)<sup>5</sup> + (1 + x)<sup>6</sup> 의 전개식에서 x<sup>2</sup> 의 계수는?',
          steps: [[NB(X1('k') + ' 의') + ' 전개식에서 x<sup>2</sup> 의 계수는 ' + NB(Cn('k', 2) + ' 다.') + ' ' + NB('(단, k ≥ 2)'), '식마다 x<sup>2</sup> 의 계수를 구해 더한다.'], ['구하는 계수는 ' + NB(Cn(2, 2) + ' + ' + Cn(3, 2) + ' + ' + Cn(4, 2) + ' + ' + Cn(5, 2) + ' + ' + Cn(6, 2)), '', ['p2pas', { from: 2, to: 6, form: 1, dx: 42, band: [[2, 2], [3, 2], [4, 2], [5, 2], [6, 2]] }]], [J(Cn(7, 3) + ' =', '35'), '뒤의 첨자가 모두 2 이고 ' + NB(Cn(2, 2) + ' 부터') + ' 이어진 합이다.']], a: '35' },
        { k: 'trap', h: '중간부터 더한 합', q: Cn(4, 2) + ' + ' + Cn(5, 2) + ' + ' + Cn(6, 2) + ' 의 값은?', f: ['p2pas', { from: 2, to: 7, hot: [[2, 2, 'b'], [3, 2, 'b']], band: [[4, 2], [5, 2], [6, 2]], end: [7, 3] }], cap: '1 과 3 이 빠져 있다.',
          bad: NB(Cn(7, 3) + ' = 35') + ' 다.', good: '35 에서 빠진 ' + NB(Cn(2, 2) + ' + ' + Cn(3, 2) + ' = 1 + 3 = 4 를') + ' 빼야 한다. ' + NB('35 − 4 = 31') + ' 이다.',
          t: ['끝의 수 ' + NB(Cn('r', 'r') + ' 부터') + ' 시작하는 합인지 먼저 확인한다. ' + NB('6 + 10 + 15 = 31') + ' 로도 확인할 수 있다.'] }
      ] },
    { id: 'sumall', n: '이항계수를 모두 더하기', s: 'x 자리에 1 을 넣는다', ty: ['csum', 'sum1'], chk: ['P2.csum', 'P2.sum1'],
      gist: { f: ['p2bar', { n: 5, note: [['1 + 5 + 10 + 10 + 5 + 1 = 32 = 2^5', 'k']] }], box: ['n 이 자연수일 때', J(Cn('n', 0) + ' + ' + Cn('n', 1) + ' + … + ' + Cn('n', 'n') + ' =', sp('2', 'n'))],
        t: [NB(X1('n') + ' 의') + ' 전개식에 x = 1 을 넣으면 오른쪽에는 이항계수의 합만 남고, 왼쪽은 2<sup>n</sup> 이 된다.', '그림은 n = 5 일 때의 이항계수다.'] },
      cards: [
        { k: 'hook', h: '부분집합의 개수와 같다', f: ['p2group', { w: 74, cols: [{ h: '원소 0개', it: ['∅'], n: '_3C_0 = 1' }, { h: '원소 1개', it: ['{a}', '{b}', '{c}'], n: '_3C_1 = 3', c: 'c' }, { h: '원소 2개', it: ['{a, b}', '{a, c}', '{b, c}'], n: '_3C_2 = 3', c: 'c' }, { h: '원소 3개', it: ['{a, b, c}'], n: '_3C_3 = 1' }] }], cap: '집합 {a, b, c} 의 부분집합을 원소의 개수에 따라 나누었다.',
          t: ['원소마다 넣는다, 넣지 않는다의 2가지이므로 부분집합은 모두 ' + NB('2 × 2 × 2 = 8개다.'), '개수에 따라 나누어 센 것을 모두 더해도 8개여야 한다.', [NB(Cn(3, 0) + ' + ' + Cn(3, 1) + ' + ' + Cn(3, 2) + ' + ' + Cn(3, 3) + ' = 2<sup>3</sup>')]] },
        { k: 'rule', h: '모두 더하면 2 의 거듭제곱', f: ['p2bar', { step: 1, n: 1, note: function (n) { var a = [], i; for (i = 0; i <= n; i++) a.push(CB(n, i)); return [[a.join(' + ') + ' = ' + Math.pow(2, n) + ' = 2^' + n, 'k']]; } }], ctl: { k: 'step', min: 1, max: 6, v: 4, dn: '◀ n 을 1 작게', up: 'n 을 1 크게 ▶', lab: function (v) { return 'n = ' + v; } },
          cap: function (v) { return (v === 1 ? '1 + x 의 이항계수다. 모두 더하면 ' : NB(X1(v) + ' 의') + ' 전개식의 이항계수다. 모두 더하면 ') + Math.pow(2, v) + ' ' + ['가', '가', '이', '이', '가', '가'][v - 1] + ' 된다.'; },
          box: ['n 이 자연수일 때', J(Cn('n', 0) + ' + ' + Cn('n', 1) + ' + ' + Cn('n', 2) + ' + … + ' + Cn('n', 'n') + ' =', sp('2', 'n')), '합의 기호로 쓰면 ' + NB(sig('r = 0', 'n', Cn('n', 'r')) + ' = ' + sp('2', 'n'))],
          ex: [J(Cn(4, 0) + ' + ' + Cn(4, 1) + ' + ' + Cn(4, 2) + ' + ' + Cn(4, 3) + ' + ' + Cn(4, 4) + ' =', '2<sup>4</sup> =', '16')],
          t: ['이항정리에서 a = 1, b = x 로 놓으면 다음과 같다.', [J(X1('n') + ' =', Cn('n', 0) + ' + ' + Cn('n', 1) + 'x + ' + Cn('n', 2) + 'x<sup>2</sup> + … + ' + Cn('n', 'n') + sp('x', 'n'))], '이 식은 x 에 어떤 수를 넣어도 성립하므로 x = 1 을 넣으면 왼쪽은 (1 + 1)<sup>n</sup> = 2<sup>n</sup>, 오른쪽은 이항계수의 합이 된다.'] },
        { k: 'walk', h: '합이 주어질 때', q: Cn('n', 0) + ' + ' + Cn('n', 1) + ' + … + ' + Cn('n', 'n') + ' = 128 을 만족시키는 자연수 n 의 값은?',
          steps: [['왼쪽은 이항계수를 모두 더한 것이므로 2<sup>n</sup> 이다.', NB(Cn('n', 0) + ' 부터') + ' ' + NB(Cn('n', 'n') + ' 까지') + ' 빠진 것이 없다.'], ['2<sup>n</sup> = 128 = 2<sup>7</sup>', '128 을 2 의 거듭제곱으로 나타낸다.', ['p2bar', { n: 7, note: [['1 + 7 + 21 + 35 + 35 + 21 + 7 + 1 = 128', 'k']] }]], ['n = 7', '']], a: '7' },
        { k: 'walk', h: '빠진 항이 있을 때', q: Cn(8, 1) + ' + ' + Cn(8, 2) + ' + ' + Cn(8, 3) + ' + … + ' + Cn(8, 7) + ' 의 값은?',
          steps: [['모두 더한 값 2<sup>8</sup> 에서 ' + NB(Cn(8, 0) + ' 과 ' + Cn(8, 8) + ' 이') + ' 빠졌다.', '어느 항이 빠졌는지 먼저 찾는다.', ['p2bar', { n: 8, off: [0, 8], note: [['점선으로 그린 두 항이 빠졌다', 'r']] }]], ['2<sup>8</sup> = 256, ' + NB(Cn(8, 0) + ' = ' + Cn(8, 8) + ' = 1'), ''], ['256 − 1 − 1 = 254', '']], a: '254' },
        { k: 'walk', h: '부등식을 만족시키는 n', q: '2000 &lt; ' + Cn('n', 1) + ' + … + ' + Cn('n', 'n') + ' &lt; 3000 을 만족시키는 자연수 n 의 값은?',
          steps: [['가운데 식은 ' + NB(Cn('n', 0) + ' = 1 이') + ' 빠진 합이므로 2<sup>n</sup> − 1', ''], ['2000 &lt; 2<sup>n</sup> − 1 &lt; 3000 에서 ' + NB('2001 &lt; 2<sup>n</sup> &lt; 3001'), '각 변에 1 을 더한다.'], ['2<sup>10</sup> = 1024, 2<sup>11</sup> = 2048, 2<sup>12</sup> = 4096 이므로 n = 11', '2 의 거듭제곱을 차례로 견준다.', ['p2tab', { hw: 50, cw: 56, rows: [{ h: 'n', c: ['9', '10', '11', '12'] }, { h: '2^n', c: ['512', '1024', '2048', '4096'] }], hot: 2 }]]], a: '11' },
        { k: 'trap', h: '첫 항을 놓치는 실수', q: Cn(6, 1) + ' + ' + Cn(6, 2) + ' + ' + Cn(6, 3) + ' + … + ' + Cn(6, 6) + ' 의 값은?', f: ['p2bar', { n: 6, off: [0], note: [['점선으로 그린 첫 항이 빠졌다', 'r']] }],
          bad: '이항계수의 합이므로 2<sup>6</sup> = 64 다.', good: NB(Cn(6, 0) + ' = 1 이') + ' 빠졌으므로 ' + NB('64 − 1 = 63') + ' 이다.',
          t: ['첨자가 0 부터 시작하는지, n 까지 있는지 먼저 확인한다.'] }
      ] },
    { id: 'alt', n: '하나 걸러 더하기', s: 'x 자리에 −1 이나 다른 수를 넣는다', ty: ['sum'], chk: ['P2.sum'],
      gist: { f: ['p2bar', { n: 6, alt: 1, note: [['1 + 15 + 15 + 1 = 32', 'b'], ['6 + 20 + 6 = 32', 'r']] }], box: ['n 이 자연수일 때', J(Cn('n', 0) + ' + ' + Cn('n', 2) + ' + ' + Cn('n', 4) + ' + … =', Cn('n', 1) + ' + ' + Cn('n', 3) + ' + ' + Cn('n', 5) + ' + … =', sp('2', 'n − 1')), NB(sig('k = 0', 'n', Cn('n', 'k') + sp('a', 'k')) + ' = ' + sp('(1 + a)', 'n')) + ' ' + NB('(단, a ≠ 0)')],
        t: [NB(X1('n') + ' 의') + ' 전개식에 x = −1 을 넣으면 번갈아 더하고 뺀 값이 0 이 된다. 그래서 r 이 0 또는 짝수인 것의 합과 홀수인 것의 합이 같다.', '그림은 n = 6 일 때다. 두 합이 모두 32 로 같다.'] },
      cards: [
        { k: 'see', h: '두 합이 언제나 같다', t0: ['이항계수 ' + NB(Cn('n', 'r') + ' 을') + ' r 이 0 또는 짝수인 것과 홀수인 것으로 나누어 더해 본다.'],
          f: ['p2bar', { step: 1, n: 1, alt: 1, note: function (n) { var A = [[], []], i; for (i = 0; i <= n; i++) A[i % 2].push(CB(n, i)); return A.map(function (a, k) { return [a.join(' + ') + (a.length > 1 ? ' = ' + Math.pow(2, n - 1) : ''), k ? 'r' : 'b']; }); } }], ctl: { k: 'step', min: 1, max: 7, v: 4, dn: '◀ n 을 1 작게', up: 'n 을 1 크게 ▶', lab: function (v) { return 'n = ' + v; } },
          cap: '푸른 막대는 r 이 0 또는 짝수일 때, 붉은 막대는 r 이 홀수일 때의 값이다.',
          t: ['n 을 바꾸어도 푸른 막대의 합과 붉은 막대의 합은 같다. 전체의 합이 2<sup>n</sup> 이므로 각각 그 절반이다.'] },
        { k: 'rule', h: 'x = −1 을 넣으면', f: ['p2bar', { n: 5, alt: 1, note: [['1 + 10 + 5 = 16', 'b'], ['5 + 10 + 1 = 16', 'r']] }],
          box: ['n 이 자연수일 때', NB(Cn('n', 0) + ' − ' + Cn('n', 1) + ' + ' + Cn('n', 2) + ' − ' + Cn('n', 3) + ' + … = 0'), J(Cn('n', 0) + ' + ' + Cn('n', 2) + ' + ' + Cn('n', 4) + ' + … =', Cn('n', 1) + ' + ' + Cn('n', 3) + ' + ' + Cn('n', 5) + ' + … =', sp('2', 'n − 1'))],
          ex: [J(Cn(5, 0) + ' + ' + Cn(5, 2) + ' + ' + Cn(5, 4) + ' =', '2<sup>4</sup> =', '16')],
          t: [NB(X1('n') + ' =') + ' ' + NB(Cn('n', 0) + ' + ' + Cn('n', 1) + 'x + … + ' + Cn('n', 'n') + sp('x', 'n') + ' 에') + ' x = −1 을 넣으면 왼쪽은 (1 − 1)<sup>n</sup> = 0 이 된다.', 'r 이 홀수인 항을 왼쪽으로 옮기면 두 합이 같다는 뜻이다. 둘을 더한 것이 2<sup>n</sup> 이므로 하나는 ' + NB('2<sup>n</sup> ÷ 2 = ' + sp('2', 'n − 1')) + ' 이다.', '마지막 항 ' + NB(Cn('n', 'n') + ' 의') + ' 부호는 n 이 짝수이면 +, 홀수이면 − 다.'] },
        { k: 'walk', h: '하나 걸러 더한 값', q: Cn(9, 0) + ' + ' + Cn(9, 2) + ' + ' + Cn(9, 4) + ' + ' + Cn(9, 6) + ' + ' + Cn(9, 8) + ' 의 값은?',
          steps: [['n = 9 이고 뒤의 첨자가 0, 2, 4, 6, 8 이다.', '하나 걸러 빠짐없이 더한 합이다.', ['p2bar', { n: 9, alt: 1, note: [['푸른 막대만 더한다', 'b']] }]], [J('구하는 값은 ' + sp('2', '9 − 1') + ' =', '2<sup>8</sup> =', '256'), '전체의 합 2<sup>9</sup> 의 절반이다.']], a: '256' },
        { k: 'walk', h: '거듭제곱이 곱해진 합', q: sig('k = 0', '5', Cn(5, 'k') + ' × ' + sp('2', 'k')) + ' 의 값은?',
          steps: [[NB(Cn(5, 'k') + ' × ' + sp('2', 'k')) + ' 을 ' + NB(Cn(5, 'k') + ' × ' + sp('1', '5 − k') + ' × ' + sp('2', 'k')) + ' 으로 본다.', '1 은 여러 번 곱해도 1 이다. 이항정리의 일반항에서 a = 1, b = 2 인 꼴이다.', ['p2tab', { hw: 62, rows: [{ h: 'k', c: ['0', '1', '2', '3', '4', '5'] }, { h: '_5C_k', c: ['1', '5', '10', '10', '5', '1'] }, { h: '2^k', c: ['1', '2', '4', '8', '16', '32'] }] }]], ['k = 0 부터 5 까지 모두 더한 것이므로 (1 + 2)<sup>5</sup> 이다.', '이항정리를 거꾸로 쓴다.'], ['3<sup>5</sup> = 243', '']], a: '243' },
        { k: 'walk', h: '뒤쪽 절반만 더할 때', q: Cn(7, 4) + ' + ' + Cn(7, 5) + ' + ' + Cn(7, 6) + ' + ' + Cn(7, 7) + ' 의 값은?',
          steps: [[NB(Cn(7, 4) + ' = ' + Cn(7, 3)) + ', ' + NB(Cn(7, 5) + ' = ' + Cn(7, 2)) + ', ' + NB(Cn(7, 6) + ' = ' + Cn(7, 1)) + ', ' + NB(Cn(7, 7) + ' = ' + Cn(7, 0)), '좌우 대칭이므로 뒤쪽 4개의 합은 앞쪽 4개의 합과 같다.', ['p2bar', { n: 7, half: 1 }]], ['앞쪽과 뒤쪽을 더하면 2<sup>7</sup> = 128', '항 8개가 모두 들어간다.'], ['128 ÷ 2 = 64', '']], a: '64' },
        { k: 'walk', h: '원소가 홀수 개인 부분집합', q: '원소가 10개인 집합의 부분집합 중에서 원소가 홀수 개인 것의 개수는?',
          steps: [['원소가 r개인 부분집합은 ' + NB(Cn(10, 'r') + ' 개다.'), '10개에서 r개를 고르는 방법의 수다.'], ['구하는 개수는 ' + NB(Cn(10, 1) + ' + ' + Cn(10, 3) + ' + ' + Cn(10, 5) + ' + ' + Cn(10, 7) + ' + ' + Cn(10, 9)), '하나 걸러 빠짐없이 더한 합이다.', ['p2tab', { hw: 62, rows: [{ h: 'r', c: ['1', '3', '5', '7', '9'] }, { h: '_{10}C_r', c: ['10', '120', '252', '120', '10'] }] }]], [J(sp('2', '10 − 1') + ' =', '2<sup>9</sup> =', '512'), '']], a: '512' },
        { k: 'trap', h: '2<sup>n</sup> 을 그대로 쓰는 실수', q: Cn(8, 0) + ' + ' + Cn(8, 2) + ' + ' + Cn(8, 4) + ' + ' + Cn(8, 6) + ' + ' + Cn(8, 8) + ' 의 값은?', f: ['p2bar', { n: 8, off: [1, 3, 5, 7], note: [['점선으로 그린 네 항은 더하지 않는다', 'r']] }],
          bad: '이항계수의 합이므로 2<sup>8</sup> = 256 이다.', good: '하나 걸러 더했으므로 절반인 ' + NB('2<sup>7</sup> = 128') + ' 이다.',
          t: ['직접 더해 보아도 ' + NB('1 + 28 + 70 + 28 + 1 = 128') + ' 이다.'] }
      ] }
  ]);
  })();

  // ══════════ 확률과 통계 · 확률의 뜻과 활용 ══════════
  (function () {
  /* 수가 적힌 카드(또는 주사위의 눈) n개를 칸으로 늘어놓고 사건마다 색을 칠한다.
     o = { n: 개수, cols: 한 줄의 칸 수, die: 1 이면 주사위의 눈, a: [사건 A 의 수], b: [사건 B 의 수](둘 다이면 누런색), w, h, z, top: 위에 쓰는 글, leg: [[[색 열쇠, 글], …] 한 줄, …], note: 아래 한 줄, set: [조작 값마다의 o] } */
  F.p3row = function (o, v) {
    if (o.set) o = o.set[v || 0];
    var n = o.n, cols = o.cols || n, rows = Math.ceil(n / cols), gap = o.gap === undefined ? 4 : o.gap, w = o.w || Math.min(40, (290 - (cols - 1) * gap) / cols), h = o.h || (o.die ? w : 30), dh = o.die ? 17 : 0,
      x0 = (300 - (cols * w + (cols - 1) * gap)) / 2, y0 = o.top ? 28 : 6, s = '', i, A = o.a || [], B = o.b || [];
    if (o.top) s += tx(150, 17, o.top, { z: 12.5 });
    for (i = 1; i <= n; i++) {
      var cx = x0 + ((i - 1) % cols) * (w + gap), cy = y0 + Math.floor((i - 1) / cols) * (h + dh + gap), inA = A.indexOf(i) >= 0, inB = B.indexOf(i) >= 0, k = inA && inB ? 'c' : inA ? 'a' : inB ? 'b' : 'x', on = k !== 'x';
      s += rc(cx, cy, w, h, o.die && !on ? fW : P3C[k][0], on ? P3C[k][1] : o.die ? GRY : 'none', k === 'c' ? 2.2 : 1.5, o.die ? 7 : 5);
      if (o.die) s += pips(cx + w / 2, cy + h / 2, i, w, INK) + mt(cx + w / 2, cy + h + 14, String(i), { z: 13.5, b: on });
      else s += mt(cx + w / 2, cy + h / 2 + 5, String(i), { z: o.z || 15, b: on });
    }
    return p3tail(o, y0 + rows * (h + dh + gap) - gap, s);
  };
  /* 주사위 2개의 36칸: 줄은 첫째 주사위의 눈, 칸은 둘째 주사위의 눈.
     o = { lab: 칸에 쓸 글을 돌려주는 함수(a, b). 없으면 순서쌍, on: 칠할 칸이면 색 열쇠를 돌려주는 함수(a, b), z, leg, note, set: [조작 값마다의 o], fn: 조작 값을 받아 o 를 돌려주는 함수 } */
  F.p3grid = function (o, v) {
    if (o.set) o = o.set[v || 0]; else if (o.fn) o = o.fn(v === undefined ? 0 : v);
    var cw = 36, ch = 24, x0 = 60, y0 = 46, s = '', a, b, lab = o.lab || function (p, q) { return '(' + p + ', ' + q + ')'; }, V = ['첫', '째', '주', '사', '위'], ym = y0 + ch * 3;
    s += tx(x0 + cw * 3, 14, '둘째 주사위', { z: 12.5, c: RED });
    for (a = 0; a < 5; a++) s += tx(13, ym - 28 + a * 14 + (a > 1 ? 6 : 0), V[a], { z: 12.5, c: BLU });
    for (b = 1; b <= 6; b++) s += rc(x0 + cw * (b - 1) + 1.5, y0 - ch - 2, cw - 3, ch - 2, K.fRED, 'none', 0, 4) + mt(x0 + cw * (b - 1) + cw / 2, y0 - ch + 13.5, String(b), { z: 14, b: 1 });
    for (a = 1; a <= 6; a++) {
      s += rc(x0 - 32, y0 + ch * (a - 1) + 1.5, 28, ch - 3, K.fBLU, 'none', 0, 4) + mt(x0 - 18, y0 + ch * (a - 1) + 16.5, String(a), { z: 14, b: 1 });
      for (b = 1; b <= 6; b++) {
        var k = (o.on && o.on(a, b)) || 'x', c = P3C[k];
        s += rc(x0 + cw * (b - 1) + 1.5, y0 + ch * (a - 1) + 1.5, cw - 3, ch - 3, c[0], c[1], k === 'x' ? 0 : 1.6, 4) + mt(x0 + cw * (b - 1) + cw / 2, y0 + ch * (a - 1) + 16.5, lab(a, b), { z: o.z || 12, b: k !== 'x' });
      }
    }
    return p3tail(o, y0 + ch * 6, s);
  };
  /* 일어날 수 있는 결과를 칸에 하나씩 늘어놓는다. 칸의 내용은 글(식 글씨) 또는 [말 열쇠, …].
     o = { it: [칸…], cols, w, h, z, r: 말의 반지름, on: { 칸 번호: 색 열쇠 }, top, leg, note, set } */
  F.p3list = function (o, v) {
    if (o.set) o = o.set[v || 0];
    var it = o.it, n = it.length, cols = o.cols || n, rows = Math.ceil(n / cols), gap = o.gap === undefined ? 5 : o.gap, w = o.w || Math.min(66, (290 - (cols - 1) * gap) / cols), h = o.h || 30, r = o.r || 9,
      x0 = (300 - (cols * w + (cols - 1) * gap)) / 2, y0 = o.top ? 28 : 6, s = '', i, j, on = o.on || {};
    if (o.top) s += tx(150, 17, o.top, { z: 12.5 });
    for (i = 0; i < n; i++) {
      var cx = x0 + (i % cols) * (w + gap), cy = y0 + Math.floor(i / cols) * (h + gap), k = on[i] || 'x', c = P3C[k], e = it[i];
      s += rc(cx, cy, w, h, c[0], c[1], k === 'x' ? 0 : 1.6, 5);
      if (typeof e === 'string') s += lb(cx + w / 2, cy + h / 2 + 5, e, { z: o.z || 14, b: k !== 'x' });
      else { var m = e.length, sp = r * 2 + 3, xs = cx + w / 2 - sp * (m - 1) / 2; for (j = 0; j < m; j++) s += tok(xs + sp * j, cy + h / 2, e[j], r); }
    }
    return p3tail(o, y0 + rows * (h + gap) - gap, s);
  };
  /* 벤 다이어그램: 표본공간 S 안의 두 사건 A, B.
     o = { on: { a: A 만, ab: 둘 다, b: B 만, o: 바깥 } 자리마다 색 열쇠, val: 같은 열쇠로 그 자리에 쓰는 값('1/3' 은 세로 분수), dis: 1 이면 두 원이 떨어져 있다(배반사건), one: 1 이면 A 만 그린다, leg, note, set } */
  F.p3venn = function (o, v) {
    if (o.set) o = o.set[v || 0];
    var on = o.on || {}, val = o.val || {}, s = '', X = 22, Y = 8, W = 256, H = 128, r = 48, cy = Y + H / 2 + 6, ax = o.one ? 150 : o.dis ? 94 : 118, bx = o.dis ? 206 : 182, d = bx - ax, hh = o.dis || o.one ? 0 : Math.sqrt(r * r - d * d / 4), mx = (ax + bx) / 2, yt = r1(cy - hh), yb = r1(cy + hh), AR = 'A' + r + ' ' + r + ' 0 ';
    function fill(k) { return on[k] ? P3C[on[k]][0] : 'none'; }
    function path(dd, f, ev) { return f === 'none' ? '' : '<path d="' + dd + '" fill="' + f + '"' + (ev ? ' fill-rule="evenodd"' : '') + '/>'; }
    function circ(x) { return 'M' + (x - r) + ' ' + cy + AR + '1 0 ' + (x + r) + ' ' + cy + AR + '1 0 ' + (x - r) + ' ' + cy + 'z'; }
    var rect = 'M' + X + ' ' + Y + 'h' + W + 'v' + H + 'h' + (-W) + 'z', top = 'M' + mx + ' ' + yt, toB = mx + ' ' + yb, toT = mx + ' ' + yt + 'z';
    if (o.one) s += path(rect + circ(ax), fill('o'), 1) + path(circ(ax), fill('a'));
    else if (o.dis) s += path(rect + circ(ax) + circ(bx), fill('o'), 1) + path(circ(ax), fill('a')) + path(circ(bx), fill('b'));
    else s += path(rect + top + AR + '1 0 ' + toB + AR + '1 0 ' + toT, fill('o'), 1) + path(top + AR + '1 0 ' + toB + AR + '0 1 ' + toT, fill('a')) + path(top + AR + '0 1 ' + toB + AR + '0 1 ' + toT, fill('ab')) + path(top + AR + '1 1 ' + toB + AR + '0 0 ' + toT, fill('b'));
    s += rc(X, Y, W, H, 'none', INK, 1.4, 4) + ci(ax, cy, r, 'none', BLU, 1.7) + (o.one ? '' : ci(bx, cy, r, 'none', RED, 1.7));
    s += mt(X + 13, Y + 18, 'S', { z: 15, it: 1 }) + mt(ax - r * .78, cy - r * .78 - 3, 'A', { z: 15, it: 1, c: BLU, b: 1 }) + (o.one ? '' : mt(bx + r * .78, cy - r * .78 - 3, 'B', { z: 15, it: 1, c: RED, b: 1 }));
    var px = o.one ? { a: ax, o: X + W - 36 } : o.dis ? { a: ax, b: bx, o: mx } : { a: (ax - r + bx - r) / 2, ab: mx, b: (ax + r + bx + r) / 2, o: X + W - 26 }, py = { o: o.one || !o.dis ? Y + H - 18 : cy + 5 }, kk;
    for (kk in val) if (px[kk] !== undefined) s += K.val(px[kk], py[kk] || cy + 5, val[kk], { z: 14, b: 1 });
    return p3tail(o, Y + H, s);
  };
  /* 동전을 던진 횟수와 앞면이 나온 상대도수(컴퓨터로 동전 던지기를 흉내 낸 기록. 100번마다 점을 찍는다) */
  var P3COIN = [37, 85, 130, 181, 238, 290, 347, 404, 452, 501];
  F.p3freq = function (o) {
    var s = '', X = 46, Y = 25, W = 232, H = 104, k, G = o && o.gen, yv = function (p) { return Y + H - p * H; }, xv = function (n) { return X + n / 1000 * W; }, d = '';
    s += tx(X - 4, 15, '상대도수', { z: 12, a: 's' }) + ln(X, Y - 4, X, Y + H, INK, 1.4) + ln(X, Y + H, X + W + 8, Y + H, INK, 1.4) + (G ? tx(X + W + 8, Y + H + 18, '시행 횟수 n', { z: 12, a: 'e' }) : tx(X + W + 8, Y + H + 30, '던진 횟수', { z: 12, a: 'e' }));
    [0, .5, 1].forEach(function (p) { s += ln(X - 4, yv(p), X, yv(p), INK, 1.2) + mt(X - 8, yv(p) + 4.5, p === 0 ? '0' : p === 1 ? '1' : G ? 'p' : '0.5', { z: G && p === .5 ? 16 : 13, a: 'e', c: p === .5 ? RED : INK, b: p === .5 }); });
    s += ln(X, yv(.5), X + W + 4, yv(.5), RED, 1.3, '5 4');
    for (k = 1; k <= 10; k++) { if (!G) { s += ln(xv(k * 100), Y + H, xv(k * 100), Y + H + 4, INK, 1.2); if (k % 2 === 0) s += mt(xv(k * 100), Y + H + 16, String(k * 100), { z: 12 }); } d += (k === 1 ? 'M' : 'L') + r1(xv(k * 100)) + ' ' + r1(yv(P3COIN[k - 1] / (k * 100))); }
    s += pa(d, 'none', BLU, 1.6);
    for (k = 1; k <= 10; k++) s += ci(xv(k * 100), yv(P3COIN[k - 1] / (k * 100)), 3.2, BLU);
    return svg(Y + H + (G ? 26 : 36), s);
  };
  /* 사건과 그 여사건을 나란히 적은 표: o.rows = [[사건, 여사건], …] */
  F.p3pairs = function (o) {
    var s = '', y = 24, i, R = o.rows, w = 132, h = 27;
    s += tx(8 + w / 2, 15, '사건', { z: 12.5, c: BLU }) + tx(292 - w / 2, 15, '여사건', { z: 12.5, c: AMB });
    for (i = 0; i < R.length; i++) {
      s += rc(8, y, w, h, K.fBLU, 'none', 0, 5) + tx(8 + w / 2, y + 18, R[i][0], { z: 12.5, n: 1 }) + rc(292 - w, y, w, h, K.fAMB, 'none', 0, 5) + tx(292 - w / 2, y + 18, R[i][1], { z: 12.5, n: 1 });
      s += ln(146, y + h / 2, 154, y + h / 2, GRY, 1.4) + K.head(143, y + h / 2, Math.PI, GRY, 5.5) + K.head(157, y + h / 2, 0, GRY, 5.5);
      y += h + 5;
    }
    return svg(y, s);
  };
  /* 윷짝 한 개를 던졌을 때의 두 결과: 평평한 면이 위 · 둥근 면이 위. 위에서 본 모습과 자른 면 */
  F.p3yut = function () {
    var s = '', W = 96, H = 24, y = 14, WOOD = '#e9cf9a', DARK = '#c99a52';
    [[78, 1], [222, 0]].forEach(function (d) {
      var cx = d[0], flat = d[1], x = cx - W / 2, i;
      s += rc(x, y, W, H, flat ? '#f6ead0' : DARK, AMB, 1.5, 12);
      if (flat) for (i = -1; i <= 1; i++) { var mx = cx + i * 22, my = y + H / 2; s += ln(mx - 4.5, my - 4.5, mx + 4.5, my + 4.5, AMB, 1.5) + ln(mx - 4.5, my + 4.5, mx + 4.5, my - 4.5, AMB, 1.5); }
      else s += pa('M' + (x + 14) + ' ' + (y + 8) + 'H' + (x + W - 14), 'none', WOOD, 3.2);
      var sy = y + H + 22, r = 15;
      s += flat ? pa('M' + (cx - r) + ' ' + sy + 'h' + (2 * r) + 'a' + r + ' ' + r + ' 0 0 1 ' + (-2 * r) + ' 0z', '#f6ead0', AMB, 1.5) + ln(cx - r, sy, cx + r, sy, AMB, 2.4)
        : pa('M' + (cx - r) + ' ' + (sy + r) + 'h' + (2 * r) + 'a' + r + ' ' + r + ' 0 0 0 ' + (-2 * r) + ' 0z', DARK, AMB, 1.5);
      s += tx(cx, sy + r + 21, flat ? '평평한 면이 위' : '둥근 면이 위', { z: 12.5, c: flat ? BLU : RED });
    });
    s += tx(150, y + H + 22 + 9, '자른 면', { z: 11, c: GRY, n: 1 });
    return svg(y + H + 22 + 15 + 28, s);
  };
  /* 전체를 같은 크기의 칸으로 나눈 띠. o = { in: [칸 속 글…], on: { 칸 번호: 색 열쇠 }, un: 칸마다 아래에 쓰는 값('1/6' 은 세로 분수. 배열도), top: 위의 한 줄, w, leg, note, nc } */
  F.p3bar = function (o) {
    var n = o.in.length, w = Math.min(o.w || 44, 284 / n), h = o.h || 34, x0 = (300 - n * w) / 2, y0 = o.top ? 26 : 8, s = '', i, on = o.on || {};
    if (o.top) s += lb(150, 16, o.top, { z: FX.test(o.top) ? 14.5 : 12.5 });
    for (i = 0; i < n; i++) {
      var c = P3C[on[i] || 'x'], x = x0 + i * w, u = o.un && (o.un.map ? o.un[i] : o.un);
      s += rc(x + 1, y0, w - 2, h, c[0], on[i] ? c[1] : GRY, on[i] ? 1.7 : .9, 3) + (o.in[i] ? lb(x + w / 2, y0 + h / 2 + 5, o.in[i], { z: FX.test(o.in[i]) ? 15.5 : 12, b: on[i] ? 1 : 0 }) : '');
      if (u) s += K.val(x + w / 2, y0 + h + 25, u, { z: 14 });
    }
    return p3tail(o, y0 + h + (o.un ? 40 : 0), s);
  };
  /* 사건 e 의 확률 P(e) 를 가운데에 맞추어 쓴다(P 는 바로, 사건은 기울여) */
  function p3P(x, y, e, z, c) { var a = mw('P(', z), b = e === '∅' ? z * .8 : mw(e, z), d = mw(')', z), X = x - (a + b + d) / 2; return mt(X, y, 'P(', { z: z, b: 1, a: 's', c: c }) + mt(X + a - (e === '∅' ? 2.2 : 0), y, e, { z: z, b: 1, a: 's', c: c, it: 1 }) + mt(X + a + b, y, ')', { z: z, b: 1, a: 's', c: c }); }
  /* 0 부터 1 까지의 수직선 위에 적은 확률. o = { p: [[값, 사건, 아래의 값, 색 열쇠, 아래의 말]…] } */
  F.p3num = function (o) {
    var X = 46, W = 208, y = 50, s = ln(X - 34, y, X + W + 34, y, INK, 1.3) + rc(X, y - 5, W, 10, K.fAMB, 'none', 0);
    o.p.forEach(function (q) {
      var x = X + W * q[0], c = P3C[q[3]][1];
      s += ci(x, y, 5, c) + p3P(x, 26, q[1], 16, c) + K.val(x, y + 27, q[2], { z: 15, b: 1 }) + tx(x, y + 56, q[4], { z: 12 });
    });
    return svg(y + 64, s);
  };
  /* 전체 10칸에서 A 는 앞의 a칸, B 는 단추 값만큼 오른쪽으로 옮긴 b칸. 겹친 칸이 얼마인지 본다 */
  F.p3over = function (o, v) {
    var k = typeof v === 'number' ? v : 0, w = 27, x0 = 15, s = '', i, A, B;
    s += rc(x0 + 1, 6, o.a * w - 2, 22, K.fBLU, BLU, 1.6, 4) + mt(x0 + o.a * w / 2, 22, 'A', { z: 15, b: 1, it: 1, c: BLU });
    s += rc(x0 + k * w + 1, 33, o.b * w - 2, 22, K.fRED, RED, 1.6, 4) + mt(x0 + (k + o.b / 2) * w, 49, 'B', { z: 15, b: 1, it: 1, c: RED });
    for (i = 0; i < 10; i++) { A = i < o.a; B = i >= k && i < k + o.b; s += rc(x0 + i * w + 1, 64, w - 2, 28, P3C[A && B ? 'c' : A ? 'a' : B ? 'b' : 'x'][0], A && B ? AMB : A ? BLU : B ? RED : GRY, A && B ? 2 : 1, 3); }
    return p3tail({ leg: [[['a', '$A', '에만'], ['b', '$B', '에만'], ['c', '$A ∩ B'], ['x', '바깥']]] }, 94, s);
  };
  /* 생일이 같은 두 사람이 있을 확률: 가로는 사람 수, 세로는 확률. 단추 값의 사람 수에 점을 찍는다(1년 365일, 어느 날에 태어날 가능성도 같다) */
  function p3bd(n) { var q = 1, i; for (i = 0; i < n; i++) q *= (365 - i) / 365; return 1 - q; }
  F.p3birth = function (o, v) {
    var n = typeof v === 'number' ? v : 23, X = 44, Y = 24, W = 232, H = 118, s = '', d = '', i, xv = function (q) { return X + q / 60 * W; }, yv = function (p) { return Y + H - p * H; }, p = p3bd(n), lo = p < .5;
    s += tx(X - 6, 14, '생일이 같은 두 사람이 있을 확률', { z: 12, a: 's' }) + ln(X, Y - 4, X, Y + H, INK, 1.4) + ln(X, Y + H, X + W + 8, Y + H, INK, 1.4) + tx(X + W + 8, Y + H + 32, '사람 수(명)', { z: 12, a: 'e' });
    [0, .5, 1].forEach(function (q) { s += ln(X - 4, yv(q), X, yv(q), INK, 1.2) + mt(X - 8, yv(q) + 4.5, q === .5 ? '0.5' : String(q), { z: 13, a: 'e' }); });
    s += ln(X, yv(.5), X + W, yv(.5), GRY, 1.1, '4 4') + ln(X, yv(1), X + W, yv(1), GRY, 1.1, '4 4');
    for (i = 10; i <= 60; i += 10) s += ln(xv(i), Y + H, xv(i), Y + H + 4, INK, 1.2) + mt(xv(i), Y + H + 17, String(i), { z: 12.5 });
    for (i = 1; i <= 60; i++) d += (i === 1 ? 'M' : 'L') + r1(xv(i)) + ' ' + r1(yv(p3bd(i)));
    s += pa(d, 'none', BLU, 2) + ln(xv(n), yv(p), xv(n), Y + H, RED, 1.3, '3 3') + ci(xv(n), yv(p), 5, RED);
    // 값의 이름표: 점이 낮으면 점 위에(눈금 글자를 가리지 않게), 0.5 선 바로 위이면 선 아래에, 오른쪽 끝이면 곡선 아래 왼쪽에 쓴다
    var lx = xv(n) + 26, ly = yv(p) + 20;
    if (p < .23) { lx = Math.max(xv(n) - 8, X + 20); ly = yv(p) - 11; } else if (p >= .5 && p < .74) ly = yv(.5) + 18; else if (n > 44) { lx = xv(n) - 26; ly = yv(p) + 38; }
    s += mt(lx, ly, p.toFixed(2), { z: 15, b: 1, c: RED });
    return svg(Y + H + 38, s);
  };

  var AC = function (s) { return s + '<sup>C</sup>'; };   // 여사건
  var SUM = function (a, b) { return String(a + b); }, DIF = function (a, b) { return String(Math.abs(a - b)); }, PRD = function (a, b) { return String(a * b); };
  var R36 = function (c) { var g = [1, 2, 3, 4, 6, 9, 12, 18].filter(function (d) { return c % d === 0; }).pop(); return g > 1 ? fr(c, 36) + ' = ' + fr(c / g, 36 / g) : fr(c, 36); };
  var CARD12 = '1 부터 12 까지의 자연수가 하나씩 적힌 카드 12장 가운데 한 장을 뽑는다. ', CARD20 = '1 부터 20 까지의 자연수가 하나씩 적힌 카드 20장 가운데 임의로 한 장을 뽑는다. ';
  var EV12 = [2, 4, 6, 8, 10, 12], M3_12 = [3, 6, 9, 12], M4_12 = [4, 8, 12], PR12 = [2, 3, 5, 7, 11], NPR12 = [1, 4, 6, 8, 9, 10, 12];
  var M3_20 = [3, 6, 9, 12, 15, 18], M4_20 = [4, 8, 12, 16, 20], EV20 = [2, 4, 6, 8, 10, 12, 14, 16, 18, 20], M5_20 = [5, 10, 15, 20];
  var COIN2 = [['H', 'H'], ['H', 'T'], ['T', 'H'], ['T', 'T']], COIN3 = [['H', 'H', 'H'], ['H', 'H', 'T'], ['H', 'T', 'H'], ['T', 'H', 'H'], ['H', 'T', 'T'], ['T', 'H', 'T'], ['T', 'T', 'H'], ['T', 'T', 'T']];
  var YG = [['y1', 'y2'], ['y1', 'y3'], ['y2', 'y3'], ['y1', 'g1'], ['y1', 'g2'], ['y2', 'g1'], ['y2', 'g2'], ['y3', 'g1'], ['y3', 'g2'], ['g1', 'g2']];
  var RW = [['r1', 'r2'], ['r1', 'r3'], ['r2', 'r3'], ['r1', 'w1'], ['r1', 'w2'], ['r2', 'w1'], ['r2', 'w2'], ['r3', 'w1'], ['r3', 'w2'], ['w1', 'w2']];
  var onOf = function (idx, key) { var o = {}; idx.forEach(function (i) { o[i] = key; }); return o; };
  /* A, B, C, D 가 한 줄로 서는 24가지와, 그 가운데 A 와 B 가 이웃하는 것 */
  var PERM4 = (function () { var out = [], go = function (pre, rest) { var i; if (!rest.length) { out.push(pre); return; } for (i = 0; i < rest.length; i++) go(pre + rest.charAt(i), rest.slice(0, i) + rest.slice(i + 1)); }; go('', 'ABCD'); return out; })();
  var ADJ4 = {}; PERM4.forEach(function (p, i) { if (Math.abs(p.indexOf('A') - p.indexOf('B')) === 1) ADJ4[i] = 'c'; });
  var F_YG = ['p3list', { it: YG, cols: 5, w: 52, h: 32, r: 10, on: onOf([3, 4, 5, 6, 7, 8], 'a'), leg: [[['a', '노란 구슬 1개와 초록 구슬 1개: 6가지']]] }];
  var F_PERM = ['p3list', { it: PERM4, cols: 6, w: 44, h: 23, gap: 4, z: 13, on: ADJ4, leg: [[['c', '#A', '와', '#B', '가 이웃하는 경우: 12가지']]] }];
  var F_COIN3 = ['p3list', { it: COIN3, cols: 4, w: 68, h: 32, r: 9.5, on: { 0: 'a', 1: 'a', 2: 'a', 3: 'a', 4: 'a', 5: 'a', 6: 'a', 7: 'c' }, leg: [[['a', '적어도 한 개는 앞면: 7가지']], [['c', '모두 뒷면: 1가지']]] }];
  var VENN3 = { on: { a: 'a', ab: 'c', b: 'b' } };
  var NG = function (t) { return '<span class="nbu mxg">' + t + '</span>'; };   // 넓으면 MX.fit 이 푸는 묶음
  var ADDF = NB('P(A ∪ B) =') + ' ' + NB('P(A) + P(B) − P(A ∩ B)');
  /* 수학적 확률의 전제 */
  var EQL = NB('표본공간이 S 인 시행에서') + ' ' + NB('각 근원사건이') + ' ' + NB('일어날 가능성이 모두 같으면');
  /* 빨간 공 3개, 흰 공 4개 */
  var BAG = function (on) { return ['p3list', { it: [['r1'], ['r2'], ['r3'], ['w1'], ['w2'], ['w3'], ['w4']], cols: 7, w: 34, h: 34, r: 11, on: on }]; };
  /* 1번부터 5번까지의 학생 가운데 2명 */
  var PAIR5 = ['1, 2', '1, 3', '1, 4', '1, 5', '2, 3', '2, 4', '2, 5', '3, 4', '3, 5', '4, 5'], PAIRAB = { 0: 'c', 1: 'a', 2: 'a', 3: 'a', 4: 'b', 5: 'b', 6: 'b' };
  /* x + y + z = 4 의 음이 아닌 정수해 15개 */
  var SOL15 = [], SOLX1 = {};
  (function () { var x, y; for (x = 0; x <= 4; x++) for (y = 0; y <= 4 - x; y++) { if (x === 1) SOLX1[SOL15.length] = 'c'; SOL15.push('(' + x + ', ' + y + ', ' + (4 - x - y) + ')'); } })();
  /* 공 여러 개에서 k개를 꺼내는 경우를 모두 늘어놓기 */
  function pickAll(a, k) { var out = []; (function go(i, pre) { if (pre.length === k) { out.push(pre); return; } for (var j = i; j < a.length; j++) go(j + 1, pre.concat([a[j]])); })(0, []); return out; }
  var RW13 = pickAll(['r1', 'w1', 'w2', 'w3'], 2), SAME34 = pickAll(['r1', 'r2', 'r3'], 2).concat(pickAll(['w1', 'w2', 'w3', 'w4'], 2)), RWT = pickAll(['r1', 'r2', 'r3', 'w1', 'w2'], 3), RWTON = {};
  RWT.forEach(function (e, i) { var c = e.filter(function (t) { return t.charAt(0) === 'r'; }).length; if (c > 1) RWTON[i] = c === 3 ? 'c' : 'a'; });
  var SEED = { in: ['50', '50', '50', '50', '50', '50', '50', '50', '50', '50'], on: { 0: 'a', 1: 'a', 2: 'a', 3: 'a', 4: 'a', 5: 'a', 6: 'a' }, w: 28, top: '씨앗 500개를 50개씩 나눈 띠', leg: [[['a', '싹이 튼 350개'], ['x', '싹이 트지 않은 150개']]] };
  var NUM01 = { p: [[0, '∅', '0', 'g', '7 이상의 눈'], [.5, 'A', '1/2', 'a', '짝수의 눈'], [1, 'S', '1', 'b', '6 이하의 눈']] };
  var LEAST32 = { in: ['0개', '0개', '0개', '1개', '1개', '1개', '1개', '1개', '1개', '2개'], on: { 3: 'c', 4: 'c', 5: 'c', 6: 'c', 7: 'c', 8: 'c', 9: 'g' }, w: 28, top: '흰 공의 개수로 나눈 10가지', leg: [[['x', '0개: 3가지'], ['c', '1개: 6가지'], ['g', '2개: 1가지']]] };
  var P3T = [
    // ───────── 1. 시행과 사건 ─────────
    { id: 'event', n: '시행과 사건', s: '일어날 수 있는 결과를 모두 모은다', ty: [], chk: [],
      gist: { f: ['p3row', { n: 6, die: 1, a: [2, 4, 6], leg: [[['a', '$A', ': 짝수의 눈이 나오는 사건']]] }],
        t: ['어떤 시행에서 일어날 수 있는 모든 결과의 집합이 <b>표본공간</b> S 이고, 그 부분집합이 <b>사건</b>이다. 주사위 한 개를 던지는 시행에서 ' + NB('S = {1, 2, 3, 4, 5, 6}') + ' 이고, 짝수의 눈이 나오는 사건은 ' + NB('A = {2, 4, 6}') + ' 이다.',
          'A 또는 B 가 일어나는 사건은 A ∪ B, A 와 B 가 동시에 일어나는 사건은 A ∩ B, A 가 일어나지 않는 사건은 여사건 ' + AC('A') + ' 이다. ' + NB('A ∩ B = ∅') + ' 이면 A 와 B 는 서로 배반사건이다.'] },
      cards: [
        { k: 'hook', h: '무엇이 나올 수 있는가',
          t0: ['주사위 한 개를 던진다. 어떤 눈이 나올지는 던져 보아야 알지만, 나올 수 있는 눈이 무엇인지는 던지기 전에도 안다.'],
          f: ['p3row', { n: 6, die: 1 }],
          t: ['주사위를 던지는 것처럼, 같은 조건에서 <span class="nbu">되풀이할 수 있고</span> 그 결과가 우연에 따라 정해지는 실험이나 관찰을 <b>시행</b>이라고 한다.',
            '어떤 시행에서 일어날 수 있는 모든 결과의 집합을 <b>표본공간</b>이라 하고, 보통 S 로 쓴다. 주사위 한 개를 던지는 시행의 표본공간은 다음과 같다.', ['S = {1, 2, 3, 4, 5, 6}']] },
        { k: 'see', h: '사건은 표본공간의 일부',
          f: function (v) { return ['p3row', { n: 6, die: 1, a: [[2, 4, 6], [5, 6], [3]][v] }]; },
          ctl: { k: 'tabs', o: ['짝수의 눈', '5 이상의 눈', '3 의 눈'], v: 0 },
          cap: function (v) { return ['A = {2, 4, 6}', 'B = {5, 6}', 'C = {3}'][v]; },
          t: function (v) {
            return [
              ['“짝수의 눈이 나온다”는 것은 2, 4, 6 가운데 하나가 나온다는 말이다. 이처럼 표본공간에서 일부를 골라 모은 것, 곧 표본공간의 부분집합을 <b>사건</b>이라고 한다.', '짝수의 눈이 나오는 사건을 A 라 하면 ' + NB('A = {2, 4, 6}') + ' 이다. 던져서 4 가 나왔다면 사건 A 가 일어난 것이다.'],
              ['5 이상의 눈이 나오는 사건을 B 라 하면 ' + NB('B = {5, 6}') + ' 이다. 사건은 어떤 결과들을 모았는가로 정해진다.', '던져서 6 이 나왔다면 사건 B 가 일어난 것이고, 3 이 나왔다면 사건 B 는 일어나지 않은 것이다.'],
              ['3 의 눈이 나오는 사건을 C 라 하면 ' + NB('C = {3}') + ' 이다. 이처럼 원소가 하나뿐인 사건을 <b>근원사건</b>이라고 한다.', '주사위 한 개를 던지는 시행의 근원사건은 {1}, {2}, {3}, {4}, {5}, {6} 의 6개다.']
            ][v];
          } },
        { k: 'word', h: '쉬운 말과 교과서 말',
          rows: [['같은 조건에서 <span class="nbu">되풀이할 수 있고,</span> 결과가 우연에 따라 정해지는 실험이나 관찰', '시행'], ['일어날 수 있는 모든 결과를 모은 것', '표본공간 S'], ['그 가운데 일부를 골라 모은 것', '사건'], ['결과 하나만 담은 사건', '근원사건'],
            ['반드시 일어나는 사건', '전사건 S'], ['절대로 일어나지 않는 사건', '공사건 ∅']],
          t: ['사건은 집합이므로 집합의 기호를 그대로 쓴다. 사건 A 의 원소의 개수는 n(A) 로 쓴다.', '주사위 한 개를 던지는 시행에서 표본공간 ' + NB('S = {1, 2, 3, 4, 5, 6}') + ' 은 ' + NB('n(S) = 6') + ' 이고, 짝수의 눈이 나오는 사건 ' + NB('A = {2, 4, 6}') + ' 은 ' + NB('n(A) = 3') + ' 이다.',
            '이 시행에서 “6 이하의 눈이 나온다”는 전사건 S 이고, “7 이상의 눈이 나온다”는 공사건 ∅ 이다.'] },
        { k: 'see', h: '동전 2개를 던지는 시행',
          t0: ['서로 다른 동전 2개를 동시에 던진다. 한 동전의 결과를 앞에, 다른 동전의 결과를 뒤에 적으면 일어날 수 있는 결과는 4가지다.'],
          f: ['p3list', { it: COIN2, cols: 4, w: 62, h: 36, r: 11, on: { 1: 'a', 2: 'a' }, leg: [[['a', '서로 다른 면이 나오는 사건']]] }],
          t: [['S = {(앞, 앞), (앞, 뒤), (뒤, 앞), (뒤, 뒤)}'], '(앞, 뒤) 와 (뒤, 앞) 은 서로 다른 결과다. 앞면이 나온 동전이 서로 다르기 때문이다. 두 동전이 똑같이 생겼어도 마찬가지다.', '서로 다른 면이 나오는 사건을 A 라 하면 ' + NB('A = {(앞, 뒤), (뒤, 앞)}') + ' 이고 ' + NB('n(A) = 2') + ' 이다.'] },
        { k: 'see', h: '“또는”과 “동시에”',
          t0: [CARD12 + '카드에 적힌 수가 짝수인 사건을 A, 3 의 배수인 사건을 B 라 하자.'],
          f: function (v) {
            return ['p3row', { n: 12, cols: 6, a: v === 1 ? [] : v === 3 ? [6, 12] : EV12, b: v === 0 ? [] : v === 3 ? [6, 12] : M3_12,
              leg: [[[['a', '$A', ': 짝수']], [['b', '$B', ': 3 의 배수']], [['a', '$A', '에만'], ['b', '$B', '에만'], ['c', '양쪽 모두']], [['c', '짝수이면서 3 의 배수']]][v]] }];
          },
          ctl: { k: 'tabs', o: ['A', 'B', 'A ∪ B', 'A ∩ B'], v: 0 },
          cap: function (v) { return ['A = {2, 4, 6, 8, 10, 12}', 'B = {3, 6, 9, 12}', NB('A ∪ B =') + ' ' + NB('{2, 3, 4, 6, 8, 9, 10, 12}'), 'A ∩ B = {6, 12}'][v]; },
          t: function (v) {
            return [
              ['사건 A 는 짝수가 적힌 카드 6장을 모은 것이다. ' + NB('n(A) = 6') + ' 이다.'],
              ['사건 B 는 3 의 배수가 적힌 카드 4장을 모은 것이다. ' + NB('n(B) = 4') + ' 이다.'],
              ['<em>A 또는 B 가 일어나는 사건</em>을 A ∪ B 로 쓰고, <b>합사건</b>이라고도 한다. 짝수이거나 3 의 배수인 수를 모두 모은 것이다. 둘 다인 수도 들어간다.', '6 과 12 는 짝수이면서 3 의 배수이지만 한 번씩만 넣는다. 그래서 ' + NB('n(A ∪ B) = 8') + ' 이다.'],
              ['<em>A 와 B 가 동시에 일어나는 사건</em>을 A ∩ B 로 쓰고, <b>곱사건</b>이라고도 한다. 짝수이면서 3 의 배수인 수, 곧 6 의 배수를 모은 것이다. ' + NB('n(A ∩ B) = 2') + ' 이다.']
            ][v];
          } },
        { k: 'see', h: '동시에 일어나지 않는 두 사건',
          t0: [CARD12 + '카드에 적힌 수가 4 의 배수인 사건을 A, 소수인 사건을 B 라 하자.'],
          f: ['p3row', { n: 12, cols: 6, a: M4_12, b: PR12, leg: [[['a', '$A', ': 4 의 배수'], ['b', '$B', ': 소수']]] }],
          t: [NB('A = {4, 8, 12}') + ', ' + NB('B = {2, 3, 5, 7, 11}') + ' 이다. 4 의 배수이면서 소수인 수는 없으므로 두 사건에 함께 들어 있는 원소가 없다.', ['A ∩ B = ∅'],
            '이처럼 두 사건 A, B 가 동시에 일어나지 않을 때, 곧 ' + NB('A ∩ B = ∅') + ' 일 때 A 와 B 는 서로 <b>배반사건</b>이라고 한다.',
            '뽑은 카드가 8 이면 A 만 일어나고, 7 이면 B 만 일어난다. 1, 6, 9, 10 가운데 하나이면 둘 다 일어나지 않는다. 어느 카드를 뽑아도 A 와 B 가 함께 일어나는 일은 없다.'] },
        { k: 'see', h: '일어나지 않는 사건',
          t0: [CARD12 + '카드에 적힌 수가 소수인 사건을 B 라 하자.'],
          f: function (v) { return ['p3row', { n: 12, cols: 6, a: v ? NPR12 : [], b: v ? NPR12 : PR12, leg: [[v ? ['c', '$B', '가 일어나지 않는 경우: 7장'] : ['b', '$B', ': 소수 5장']]] }]; },
          ctl: { k: 'tabs', o: ['B', AC('B')], v: 0 },
          cap: function (v) { return ['B = {2, 3, 5, 7, 11}', NB(AC('B') + ' =') + ' ' + NB('{1, 4, 6, 8, 9, 10, 12}')][v]; },
          t: function (v) {
            return [
              ['소수가 적힌 카드는 5장이다. 이 가운데 하나를 뽑으면 사건 B 가 일어난다.'],
              ['사건 B 가 <em>일어나지 않는 사건</em>을 B 의 <b>여사건</b>이라 하고 ' + AC('B') + ' 로 쓴다. 표본공간에서 B 의 원소를 뺀 나머지를 모은 것이다.', '카드는 12장이고 B 의 원소가 5개이므로 ' + NB('n(' + AC('B') + ') = 12 − 5 = 7') + ' 이다.',
                'B 와 ' + AC('B') + ' 는 동시에 일어날 수 없으므로 서로 배반사건이다. 또 둘을 합하면 표본공간 전체가 된다.', ['B ∩ ' + AC('B') + ' = ∅', 'B ∪ ' + AC('B') + ' = S']]
            ][v];
          } },
        { k: 'walk', h: '서로 배반사건인 두 사건 찾기', q: '1 부터 10 까지의 자연수가 하나씩 적힌 공 10개가 들어 있는 주머니에서 임의로 공 1개를 꺼낸다. 공에 적힌 수가 10 의 약수인 사건을 A, 3 의 배수인 사건을 B, 소수인 사건을 C 라 할 때, A, B, C 중에서 서로 배반사건인 두 사건은?',
          steps: [[NB('A = {1, 2, 5, 10}') + ', ' + NB('B = {3, 6, 9}') + ', ' + NB('C = {2, 3, 5, 7}'), '세 사건을 원소로 적는다.'],
            ['A ∩ B = ∅', '10 의 약수이면서 3 의 배수인 수는 없다.', ['p3row', { n: 10, a: [1, 2, 5, 10], b: [3, 6, 9], leg: [[['a', '$A', ': 10 의 약수'], ['b', '$B', ': 3 의 배수']]] }]],
            ['A ∩ C = {2, 5}', '2 와 5 는 10 의 약수이면서 소수다. 함께 일어날 수 있으므로 배반사건이 아니다.', ['p3row', { n: 10, a: [1, 2, 5, 10], b: [2, 3, 5, 7], leg: [[['a', '$A', '에만'], ['b', '$C', '에만'], ['c', '둘 다']]] }]],
            ['B ∩ C = {3}', '3 은 3 의 배수이면서 소수다. 이 둘도 배반사건이 아니다.', ['p3row', { n: 10, a: [3, 6, 9], b: [2, 3, 5, 7], leg: [[['a', '$B', '에만'], ['b', '$C', '에만'], ['c', '둘 다']]] }]],
            ['서로 배반사건인 두 사건은 A 와 B', '함께 든 원소가 하나도 없는 두 사건이다.']], a: 'A 와 B' },
        { k: 'trap', h: '짝수와 소수는 서로 배반사건인가',
          q: CARD12 + '카드에 적힌 수가 짝수인 사건을 A, 소수인 사건을 B 라 할 때, A 와 B 는 서로 배반사건인가?',
          f: ['p3row', { n: 12, cols: 6, a: EV12, b: PR12, leg: [[['a', '짝수'], ['b', '소수'], ['c', '둘 다']]] }],
          bad: '짝수와 소수는 다른 종류의 수다. 서로 관계가 없는 두 사건이므로 A 와 B 는 서로 배반사건이다.',
          good: '2 는 짝수이면서 소수다. ' + NB('A ∩ B = {2}') + ' 로 공집합이 아니므로 A 와 B 는 서로 배반사건이 아니다. 2 가 적힌 카드를 뽑으면 두 사건이 함께 일어난다.',
          t: ['배반사건은 “서로 관계가 없다”거나 “함께 일어날 가능성이 작다”는 뜻이 아니다. 두 사건에 함께 든 원소가 하나도 없다는 뜻이다. 그래서 두 사건을 원소로 적어 ' + NB('A ∩ B = ∅') + ' 인지 확인한다.'] },
        { k: 'trap', h: '배반사건이면 서로 여사건인가',
          q: CARD12 + '카드에 적힌 수가 4 의 배수인 사건을 A, 소수인 사건을 B 라 할 때, B 는 A 의 여사건인가?',
          f: ['p3row', { n: 12, cols: 6, a: M4_12, b: PR12, leg: [[['a', '$A', ': 4 의 배수'], ['b', '$B', ': 소수'], ['x', '어느 쪽도 아님']]] }],
          bad: 'A 와 B 는 동시에 일어나지 않는다. 그러니 A 가 일어나지 않으면 B 가 일어난다. B 는 A 의 여사건이다.',
          good: 'A 의 여사건은 A 가 일어나지 않는 경우를 <em>모두</em> 모은 것이다. ' + NB(AC('A') + ' =') + ' ' + NB('{1, 2, 3, 5, 6, 7, 9, 10, 11}') + ' 로 원소가 9개인데, B 의 원소는 5개뿐이다. 1, 6, 9, 10 은 A 에도 B 에도 들어 있지 않다. B 는 A 의 여사건이 아니다.',
          t: ['여사건끼리는 언제나 서로 배반사건이다. 그러나 서로 배반사건이라고 해서 여사건인 것은 아니다. 여사건이 되려면 둘을 합했을 때 표본공간 전체가 되어야 한다.'] }
      ] },
    // ───────── 2. 수학적 확률 ─────────
    { id: 'math', n: '수학적 확률', s: '전체 가운데 몇 가지인가', ty: ['card', 'dice', 'diff'], chk: ['P3.card', 'P3.dice'],
      gist: { f: ['p3grid', { lab: SUM, on: function (a, b) { return a + b === 8 ? 'c' : ''; } }], box: [EQL, 'P(A) = ' + fr('n(A)', 'n(S)')],
        t: ['사건 A 가 일어날 <b>수학적 확률</b>은 사건 A 의 원소의 개수를 표본공간 S 의 원소의 개수로 나눈 값이다.',
          '그림은 서로 다른 주사위 2개를 던지는 시행의 36칸이다. 칸마다 두 눈의 수의 합을 적었다. 합이 8 인 칸은 5개이므로 그 확률은 ' + fr(5, 36) + ' 이다.'] },
      gk: {
        card: { f: ['p3row', { n: 15, cols: 8, w: 31, a: [4, 8, 12], b: [4, 8, 12] }],
          t: ['카드 한 장을 임의로 뽑으면 어느 카드나 뽑힐 가능성이 같다. 전체 장수가 분모, 조건에 맞는 카드의 장수가 분자다.', '그림은 1 부터 15 까지의 자연수가 적힌 카드 15장에서 4 의 배수를 칠한 것이다. 3장이므로 확률은 ' + NB(fr(3, 15) + ' = ' + fr(1, 5)) + ' 이다.'] },
        diff: { f: ['p3grid', { lab: DIF, on: function (a, b) { return Math.abs(a - b) === 2 ? 'c' : ''; } }],
          t: ['주사위 2개는 36칸 가운데 조건에 맞는 칸을 센다. (1, 3) 과 (3, 1) 은 서로 다른 칸이다.', '그림은 칸마다 두 눈의 수의 차를 적은 것이다. 차가 2 인 칸은 8개이므로 확률은 ' + NB(fr(8, 36) + ' = ' + fr(2, 9)) + ' 이다.'] }
      },
      cards: [
        { k: 'hook', h: '6가지 가운데 3가지',
          t0: ['주사위 한 개를 던질 때 홀수의 눈이 나올 가능성은 얼마나 될까. “절반쯤”이라는 느낌을 수로 적어 보자.'],
          f: ['p3row', { n: 6, die: 1, a: [1, 3, 5], leg: [[['a', '$A', ': 홀수의 눈이 나오는 사건']]] }],
          t: ['나올 수 있는 눈은 6가지이고, 어느 눈이나 나올 가능성이 같다. 그 가운데 홀수의 눈은 ' + NB('1, 3, 5') + ' 의 3가지다. 그래서 홀수의 눈이 나올 가능성을 6가지 가운데 3가지, 곧 ' + NB(fr(3, 6) + ' = ' + fr(1, 2)) + ' 로 나타낸다.',
            '어떤 시행에서 사건 A 가 일어날 가능성을 수로 나타낸 것을 사건 A 의 <b>확률</b>이라 하고 P(A) 로 쓴다.'] },
        { k: 'rule', h: '수학적 확률',
          f: ['p3bar', { in: ['1', '2', '3', '4', '5', '6'], on: { 0: 'a', 2: 'a', 4: 'a' }, un: '1/6', top: '전체의 확률 1 을 6칸이 똑같이 나누어 가진다', leg: [[['a', '$A', ': 홀수의 눈']]] }],
          box: [EQL, 'P(A) = ' + fr('n(A)', 'n(S)')],
          ex: ['주사위 한 개를 던질 때 홀수의 눈이 나오는 사건 A', NB('n(S) = 6') + ', ' + NB('n(A) = 3'), 'P(A) = ' + fr(3, 6) + ' = ' + fr(1, 2)],
          t: ['n(S) 는 일어날 수 있는 모든 경우의 수, n(A) 는 사건 A 가 일어나는 경우의 수다. 이렇게 구한 확률을 사건 A 의 <b>수학적 확률</b>이라고 한다.',
            '근원사건의 가능성이 <em>모두 같으면</em> 전체의 확률 1 을 똑같이 나누어 가지므로, 근원사건 하나의 확률은 ' + fr('1', 'n(S)') + ' 이다. 사건 A 에는 근원사건이 n(A)개 들어 있으니 ' + fr('1', 'n(S)') + ' 을 n(A)번 더한 값이 P(A) 이다.',
            '“임의로 한 장을 뽑는다”, “임의로 택한다”는 말은 어느 것이나 뽑힐 가능성이 같다는 뜻이다. 문제에 이 말이 있으면 위의 식을 쓸 수 있다.'] },
        { k: 'see', h: '주사위 2개는 36칸',
          t0: ['서로 다른 주사위 2개를 동시에 던진다. 첫째 주사위에서 2, 둘째 주사위에서 5 가 나온 결과를 (2, 5) 로 적으면, 일어날 수 있는 결과는 ' + NB('6 × 6 = 36가지') + '다.'],
          f: ['p3grid', { on: function (a, b) { return a === 2 && b === 5 ? 'c' : a === 5 && b === 2 ? 'a' : ''; }, leg: [[['c', '#(2, 5)'], ['a', '#(5, 2)']]] }],
          t: ['36칸은 일어날 가능성이 모두 같다. 그래서 주사위 2개를 던지는 문제는 36칸 가운데 조건에 맞는 칸이 몇 개인지를 세면 된다.', '(2, 5) 와 (5, 2) 는 서로 다른 칸이다. 나온 눈이 2 와 5 로 같아도, 어느 주사위에서 무엇이 나왔는지가 다르다.'] },
        { k: 'see', h: '두 눈의 수의 합',
          f: function (v) {
            return ['stack', [['p3grid', { lab: SUM, on: function (a, b) { return a + b === v ? 'c' : ''; } }],
              ['tbl', { cols: ['2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'], cn: '합', hc: v - 2, rows: [{ n: '칸 수', v: ['1', '2', '3', '4', '5', '6', '5', '4', '3', '2', '1'], hc: v - 2 }], lw: 46, z: 13, ch: 24 }]]];
          },
          ctl: { k: 'slide', min: 2, max: 12, v: 8, name: '두 눈의 수의 합', lab: function (v) { return '합이 ' + v; } },
          cap: function (v) { var c = 6 - Math.abs(v - 7); return '합이 ' + v + ' 인 칸은 ' + c + '개. 확률은 ' + NB(R36(c)); },
          t: ['칸마다 두 눈의 수의 합을 적었다. 합이 같은 칸은 오른쪽 위에서 왼쪽 아래로 비스듬히 한 줄을 이룬다.', '합이 7 일 때 6칸으로 가장 많고, 7 에서 멀어질수록 1칸씩 줄어든다. 격자 아래의 표는 합마다의 칸 수다.', '합은 2 부터 12 까지 11가지이지만, 11가지가 나올 가능성은 서로 다르다. 그래서 합이 7 일 확률은 ' + fr(1, 11) + ' 이 아니라 ' + NB(fr(6, 36) + ' = ' + fr(1, 6)) + ' 이다.'] },
        { k: 'see', h: '차 · 곱 · 홀짝',
          f: function (v) {
            return ['p3grid', [{ lab: DIF, on: function (a, b) { return Math.abs(a - b) === 2 ? 'c' : ''; } }, { lab: PRD, on: function (a, b) { return a * b === 12 ? 'c' : ''; } },
              { lab: SUM, on: function (a, b) { return (a + b) % 2 ? 'c' : ''; } }, { lab: PRD, on: function (a, b) { return (a * b) % 2 ? 'c' : ''; } }][v]];
          },
          ctl: { k: 'tabs', o: ['차가 2', '곱이 12', '합이 홀수', '곱이 홀수'], v: 0 },
          cap: function (v) { return ['차가 2 인 칸은 8개. 확률은 ' + NB(fr(8, 36) + ' = ' + fr(2, 9)), '곱이 12 인 칸은 4개. 확률은 ' + NB(fr(4, 36) + ' = ' + fr(1, 9)), '합이 홀수인 칸은 18개. 확률은 ' + NB(fr(18, 36) + ' = ' + fr(1, 2)), '곱이 홀수인 칸은 9개. 확률은 ' + NB(fr(9, 36) + ' = ' + fr(1, 4))][v]; },
          t: function (v) {
            return [
              ['칸마다 두 눈의 수의 차를 적었다. 차가 2 인 칸은 (1, 3), (2, 4), (3, 5), (4, 6) 의 4개와, 그 순서를 바꾼 (3, 1), (4, 2), (5, 3), (6, 4) 의 4개다. 모두 8개다.'],
              ['칸마다 두 눈의 수의 곱을 적었다. 곱이 12 인 칸은 (2, 6), (3, 4), (4, 3), (6, 2) 의 4개다. 12 를 6 이하의 두 자연수의 곱으로 나타내는 방법을 빠짐없이 찾는다.'],
              ['칸마다 두 눈의 수의 합을 적었다. 합이 홀수이려면 한 눈은 홀수, 다른 눈은 짝수여야 한다.', '첫째가 홀수이고 둘째가 짝수인 칸이 ' + NB('3 × 3 = 9개') + ', 첫째가 짝수이고 둘째가 홀수인 칸이 ' + NB('3 × 3 = 9개') + '다. 합하면 18개다.'],
              ['칸마다 두 눈의 수의 곱을 적었다. 곱이 홀수이려면 두 눈이 모두 홀수여야 한다. 첫째가 ' + NB('1, 3, 5') + ' 가운데 하나이고 둘째도 ' + NB('1, 3, 5') + ' 가운데 하나이므로 ' + NB('3 × 3 = 9개') + '다.', '곱이 짝수인 칸은 나머지 ' + NB('36 − 9 = 27개') + '다.']
            ][v];
          } },
        { k: 'walk', h: '카드 한 장 뽑기', q: '1 부터 15 까지의 자연수가 하나씩 적힌 15장의 카드 중에서 임의로 한 장을 뽑을 때, 카드에 적힌 수가 4 의 배수일 확률은?',
          steps: [['n(S) = 15', '카드는 15장이고, 임의로 뽑으므로 어느 카드나 뽑힐 가능성이 같다.'],
            ['4 의 배수는 4, 8, 12 의 3개', '15 이하의 4 의 배수를 빠짐없이 적는다.', ['p3row', { n: 15, cols: 8, w: 31, a: [4, 8, 12], b: [4, 8, 12] }]],
            ['P(A) = ' + fr(3, 15) + ' = ' + fr(1, 5), '분모는 전체 장수, 분자는 조건에 맞는 장수다. 3 으로 약분한다.']], a: fr(1, 5) },
        { k: 'walk', h: '주사위 2개 던지기', q: '서로 다른 두 개의 주사위를 동시에 던질 때, 나온 두 눈의 수의 합이 5 일 확률은?',
          steps: [['n(S) = 6 × 6 = 36', '두 주사위의 눈을 차례로 적은 순서쌍은 36가지다.'],
            ['(1, 4), (2, 3), (3, 2), (4, 1) 의 4가지', '첫째 주사위의 눈을 1 부터 차례로 키우면서 둘째 주사위의 눈을 정한다.', ['p3grid', { lab: SUM, on: function (a, b) { return a + b === 5 ? 'c' : ''; } }]],
            ['P(A) = ' + fr(4, 36) + ' = ' + fr(1, 9), '36칸 가운데 4칸이다. 4 로 약분한다.']], a: fr(1, 9) },
        { k: 'trap', h: '(1, 2) 와 (2, 1)', q: '서로 다른 두 개의 주사위를 동시에 던질 때, 나온 두 눈의 수의 합이 3 일 확률은?',
          f: ['p3grid', { on: function (a, b) { return a + b === 3 ? 'c' : ''; } }],
          bad: '합이 3 이 되려면 1 과 2 가 나와야 한다. 그런 경우는 한 가지뿐이므로 ' + fr(1, 36) + ' 이다.',
          good: '첫째 주사위에서 1, 둘째 주사위에서 2 가 나오는 (1, 2) 와, 그 반대인 (2, 1) 은 서로 다른 칸이다. 2칸이므로 ' + NB(fr(2, 36) + ' = ' + fr(1, 18)) + ' 이다.',
          t: ['두 주사위가 똑같이 생겨 구별할 수 없더라도 36칸으로 센다. 일어날 가능성이 같은 것은 “1 과 2 가 나온다” 같은 묶음이 아니라 36칸 하나하나이기 때문이다.'] },
        { k: 'trap', h: '일어날 가능성이 같은가', q: '동전 2개를 동시에 던질 때, 앞면이 1개만 나올 확률은?',
          f: ['p3list', { it: COIN2, cols: 4, w: 62, h: 36, r: 11, on: { 1: 'a', 2: 'a' }, leg: [[['a', '앞면이 1개만 나오는 경우']]] }],
          bad: '앞면의 개수는 0개, 1개, 2개의 3가지다. ' + NB('그 가운데') + ' 하나이므로 ' + fr(1, 3) + ' 이다.',
          good: '일어날 수 있는 결과는 (앞, 앞), (앞, 뒤), (뒤, 앞), (뒤, 뒤) 의 4가지이고, 이 넷은 일어날 가능성이 같다. 앞면이 1개만 나오는 결과는 2가지이므로 ' + NB(fr(2, 4) + ' = ' + fr(1, 2)) + ' 이다.',
          t: ['“앞면이 0개, 1개, 2개”의 세 경우는 일어날 가능성이 같지 않다. 0개와 2개는 1가지씩이지만 1개는 2가지다.', '수학적 확률의 식은 일어날 가능성이 같은 결과들로 나누어 놓았을 때에만 쓸 수 있다.'] }
      ] },
    // ───────── 3. 순열과 조합으로 구하는 확률 ─────────
    { id: 'count', n: '순열과 조합으로 구하는 확률', s: '다 늘어놓기 어려우면 세는 방법을 쓴다', ty: ['draw'], chk: ['P3.draw', 'P3.draw'],
      gist: { f: F_YG, box: [EQL, 'P(A) = ' + fr('n(A)', 'n(S)')],
        t: ['전체 경우의 수 n(S) 와 사건이 일어나는 경우의 수 n(A) 를 순열이나 조합으로 구해서 나눈다. 분모와 분자는 같은 방법으로 센다.',
          '그림은 노란 구슬 3개와 초록 구슬 2개에서 임의로 2개를 동시에 꺼내는 ' + NB(cn(5, 2) + ' = 10가지') + '다. 노란 구슬 1개와 초록 구슬 1개를 꺼내는 경우는 ' + NB(cn(3, 1) + ' × ' + cn(2, 1) + ' = 6가지') + '이므로 확률은 ' + NB(fr(6, 10) + ' = ' + fr(3, 5)) + ' 이다.'] },
      cards: [
        { k: 'hook', h: '10가지를 다 늘어놓으면',
          t0: ['노란 구슬 3개와 초록 구슬 2개가 들어 있는 주머니에서 임의로 2개를 동시에 꺼낸다. 노란 구슬 1개와 초록 구슬 1개가 나올 확률을 구해 보자.'],
          f: F_YG,
          t: ['색이 같은 구슬도 서로 다른 구슬이다. 그림처럼 번호를 붙여 구별하면, 5개에서 2개를 꺼내는 경우는 모두 10가지이고, ' + NB('이 10가지는') + ' 일어날 가능성이 모두 같다.',
            '그 가운데 노란 구슬 1개와 초록 구슬 1개인 경우는 칠한 6가지다. 구하는 확률은 ' + NB(fr(6, 10) + ' = ' + fr(3, 5)) + ' 이다.'] },
        { k: 'rule', h: '경우의 수로 구하는 확률',
          f: ['p2tab', { hw: 54, cw: 118, rows: [{ h: '', c: ['전체', '사건'], z: 13 }, { h: '꺼내기', c: ['5개에서 2개', '노랑 1개, 초록 1개'], z: 12.5 }, { h: '가짓수', c: ['_5C_2 = 10', '_3C_1 × _2C_1 = 6'], b: 1 }] }],
          box: [EQL, 'P(A) = ' + fr('n(A)', 'n(S)')],
          ex: ['노란 구슬 3개, 초록 구슬 2개에서 임의로 2개를 동시에 꺼낼 때, 노란 구슬 1개와 초록 구슬 1개가 나오는 사건 A', 'n(S) = ' + cn(5, 2) + ' = 10', 'n(A) = ' + cn(3, 1) + ' × ' + cn(2, 1) + ' = 6', 'P(A) = ' + fr(6, 10) + ' = ' + fr(3, 5)],
          t: ['경우를 다 늘어놓지 않고 수만 센다. 전체는 구슬 5개에서 2개를 꺼내는 조합의 수 ' + cn(5, 2) + ' 이다. 사건은 노란 구슬 3개에서 1개, 초록 구슬 2개에서 1개를 꺼내는 것이므로 ' + NB(cn(3, 1) + ' × ' + cn(2, 1)) + ' 이다.',
            '동시에 꺼낼 때에는 순서가 없으므로 조합으로, 한 줄로 세울 때에는 순서가 있으므로 순열로 센다.'] },
        { k: 'walk', h: '공 꺼내기', q: '빨간 공 3개, 흰 공 4개가 들어 있는 주머니에서 임의로 공 2개를 동시에 꺼낼 때, 모두 빨간 공일 확률은?',
          steps: [[NB('n(S) = ' + cn(7, 2) + ' =') + ' ' + NB(fr('7 × 6', '2 × 1') + ' = 21'), '공은 모두 7개다. 그 가운데 2개를 꺼내는 조합의 수가 전체 경우의 수다.', BAG({})],
            ['n(A) = ' + cn(3, 2) + ' = 3', '모두 빨간 공이려면 빨간 공 3개 가운데에서 2개를 꺼내야 한다.', BAG({ 0: 'b', 1: 'b', 2: 'b' })],
            ['P(A) = ' + fr(3, 21) + ' = ' + fr(1, 7), '분모와 분자를 모두 조합으로 세었다. 3 으로 약분한다.']], a: fr(1, 7) },
        { k: 'walk', h: '한 사람이 뽑힐 확률', q: '번호가 1, 2, 3, 4, 5 인 학생 5명 중에서 임의로 대표 2명을 뽑을 때, 1번 학생이 뽑힐 확률은?',
          steps: [['n(S) = ' + cn(5, 2) + ' = 10', '5명 중에서 2명을 뽑는 조합의 수다.', ['p3list', { it: PAIR5, cols: 5, w: 50, h: 28 }]],
            ['n(A) = ' + cn(4, 1) + ' = 4', '1번 학생은 이미 뽑혔다고 보고, 남은 4명 중에서 1명만 더 뽑는다.', ['p3list', { it: PAIR5, cols: 5, w: 50, h: 28, on: onOf([0, 1, 2, 3], 'a'), leg: [[['a', '1번 학생이 뽑히는 경우: 4가지']]] }]],
            ['P(A) = ' + fr(4, 10) + ' = ' + fr(2, 5), '2 로 약분한다.']], a: fr(2, 5) },
        { k: 'see', h: '한 줄로 설 때 이웃할 확률',
          t0: [UP('A, B, C, D 의 4명이 임의로 한 줄로 선다. A 와 B 가 서로 이웃할 확률을 구해 보자.')],
          f: F_PERM,
          t: [UP('4명이 한 줄로 서는 방법은 ') + NB('4! = 24가지') + UP('다. 그 가운데 A 와 B 가 이웃하는 경우를 칠하면 12가지다.'),
            UP('늘어놓지 않고 세려면 A 와 B 를 한 묶음으로 본다. 묶음과 C, D 의 3개를 세우는 방법이 ') + NB('3! = 6가지') + UP('이고, 묶음 안에서 A 와 B 가 자리를 바꾸는 방법이 2가지이므로 ') + NB('3! × 2 = 12가지') + '다.', '따라서 구하는 확률은 다음과 같다.',
            [fr('3! × 2', '4!') + ' = ' + fr(12, 24) + ' = ' + fr(1, 2)]] },
        { k: 'walk', h: '양 끝에 설 확률', q: UP('A, B 를 포함한 5명이 임의로 일렬로 설 때, A 와 B 가 양 끝에 설 확률은?'),
          steps: [['전체 경우의 수는 5! = 120', '5명이 한 줄로 서는 순열의 수다.'],
            [UP('양 끝에 A, B 가 서는 방법은 2가지'), UP('A 가 왼쪽 끝, B 가 오른쪽 끝에 서는 경우와 그 반대인 경우다.'), ['p1line', { rows: [{ c: ['A', '', '', '', 'B'], hot: [0, 4] }, { c: ['B', '', '', '', 'A'], hot: [0, 4] }] }]],
            ['가운데 3명이 서는 방법은 3! = 6가지', '나머지 3명이 가운데 3자리에 한 줄로 선다.', ['p1line', { rows: [{ c: ['A', '', '', '', 'B'], hot: [0, 4], r: '3! = 6' }, { c: ['B', '', '', '', 'A'], hot: [0, 4], r: '3! = 6' }] }]],
            [fr('2 × 3!', '5!') + ' = ' + fr(12, 120) + ' = ' + fr(1, 10), '2가지와 6가지를 곱한 12가지가 사건이 일어나는 경우의 수다.']], a: fr(1, 10) },
        { k: 'trap', h: '분모와 분자를 다르게 세면', q: '노란 구슬 3개와 초록 구슬 2개가 들어 있는 주머니에서 임의로 2개를 동시에 꺼낼 때, 노란 구슬 1개와 초록 구슬 1개가 나올 확률은?',
          f: ['tbl', { cols: ['순서 없이', '순서를 따져'], cn: '세는 방법', cw: 92, lw: 74, ch: 32, rows: [{ n: '전체', v: ['10', '20'] }, { n: '사건', v: ['6', '12'] }, { n: '확률', v: ['3/5', '3/5'], hl: 1 }] }],
          bad: '전체는 ' + NB(cn(5, 2) + ' = 10가지') + '다. 노란 구슬을 먼저 꺼내고 초록 구슬을 꺼내는 ' + NB('3 × 2 = 6가지') + '와, 초록 구슬을 먼저 꺼내고 노란 구슬을 꺼내는 ' + NB('2 × 3 = 6가지') + '를 더하면 12가지다. 확률은 ' + fr(12, 10) + ' 이다.',
          good: '확률이 1 보다 클 수는 없다. 분모는 순서 없이 세고 분자는 순서를 따져 세어서 생긴 일이다. 순서 없이 세면 분자는 ' + NB('3 × 2 = 6') + ' 이고 ' + NB(fr(6, 10) + ' = ' + fr(3, 5)) + ' 이다. 순서를 따져 세려면 분모도 ' + NB('5 × 4 = 20') + ' 으로 세어야 하고, 이때에도 ' + NB(fr(12, 20) + ' = ' + fr(3, 5)) + ' 이다.',
          t: ['순서를 따지든 따지지 않든, 분모와 분자를 같은 방법으로 세면 확률은 같다.'] }
      ] },
    // ───────── 4. 중복이나 같은 것이 있을 때 ─────────
    { id: 'rep', n: '중복이나 같은 것이 있을 때', s: '분모를 무엇으로 셀 것인가', ty: [], chk: [],
      gist: { f: ['p1tab', { r: [1, 2, 3], c: [1, 2, 3], on: function (a, b) { return a !== b ? 'c' : ''; }, note: '두 숫자가 서로 다른 수는 6개' }], box: [EQL, 'P(A) = ' + fr('n(A)', 'n(S)')],
        t: ['중복을 허용하여 나열할 때에는 중복순열의 수를, 같은 문자가 섞여 있을 때에는 같은 것이 있는 순열의 수를 분모로 쓴다.', '그림은 숫자 1, 2, 3 에서 중복을 허용하여 만든 두 자리 자연수 ' + NB('3 × 3 = 9개') + '다. 하나를 임의로 택할 때 두 숫자가 서로 다를 확률은 ' + NB(fr(6, 9) + ' = ' + fr(2, 3)) + ' 이다.'] },
      cards: [
        { k: 'hook', h: '숫자 3개로 만드는 두 자리 자연수',
          t0: ['숫자 1, 2, 3 에서 중복을 허용하여 2개를 택해 두 자리 자연수를 만든다. 만들 수 있는 자연수 중에서 하나를 임의로 택할 때, 십의 자리와 일의 자리의 숫자가 서로 다를 확률을 구해 보자.'],
          f: ['p1tab', { r: [1, 2, 3], c: [1, 2, 3], on: function (a, b) { return a !== b ? 'c' : ''; }, note: '칠한 수는 두 숫자가 서로 다르다' }],
          t: ['십의 자리에 3가지, 일의 자리에 3가지가 올 수 있으므로 만들 수 있는 수는 모두 ' + NB('3 × 3 = 9개') + '다. 하나를 임의로 택하므로 9개는 택할 가능성이 모두 같다.', '두 숫자가 서로 다른 수는 칠한 6개다. 구하는 확률은 ' + NB(fr(6, 9) + ' = ' + fr(2, 3)) + ' 이다.'] },
        { k: 'rule', h: '중복순열로 분모를 센다',
          f: ['p1slots', { n: [5, 5, 5], lab: ['백의 자리', '십의 자리', '일의 자리'], res: '5 × 5 × 5 = 125' }],
          box: [NB('서로 다른 n개에서 중복을 허용하여') + ' ' + NB('r개를 택해 일렬로 나열하고,') + ' ' + NB('각 경우의 가능성이 모두 같으면'), 'n(S) = ' + Pi('n', 'r') + ' = n<sup>r</sup>'],
          ex: ['숫자 1, 2, 3, 4, 5 에서 중복을 허용하여 만드는 세 자리 자연수 중에서 하나를 임의로 택할 때', 'n(S) = ' + Pi(5, 3) + ' = 5<sup>3</sup> = 125'],
          t: ['앞자리에 쓴 숫자를 다시 써도 되므로 자리마다 5가지가 올 수 있다. 그래서 5 를 3번 곱한다.', '주사위 2개를 던지는 ' + NB('6 × 6 = 36가지') + '와 동전 3개를 던지는 ' + NB('2 × 2 × 2 = 8가지') + '도 같은 방법으로 센 것이다.'] },
        { k: 'walk', h: '400 이상일 확률', q: '5개의 숫자 1, 2, 3, 4, 5 중에서 중복을 허락하여 만들 수 있는 세 자리 자연수 중에서 임의로 하나를 택할 때, 택한 수가 400 이상일 확률은?',
          steps: [['n(S) = 5<sup>3</sup> = 125', '세 자리에 저마다 5가지 숫자가 올 수 있다.', ['p1slots', { n: [5, 5, 5], lab: ['백의 자리', '십의 자리', '일의 자리'] }]],
            ['백의 자리의 숫자는 4, 5 의 2가지', '400 이상이려면 백의 자리의 숫자가 4 이거나 5 이면 된다. 나머지 두 자리에는 어떤 숫자가 와도 된다.', ['p1slots', { n: [2, 5, 5], lab: ['백의 자리', '십의 자리', '일의 자리'], hot: 0, dg: ['4, 5', '1, 2, 3, 4, 5', '1, 2, 3, 4, 5'] }]],
            ['n(A) = 2 × 5 × 5 = 50', '자리마다의 가짓수를 곱한다.'],
            ['P(A) = ' + fr(50, 125) + ' = ' + fr(2, 5), '25 로 약분한다.']], a: fr(2, 5) },
        { k: 'walk', h: '숫자가 모두 다를 확률', q: '4개의 숫자 1, 2, 3, 4 중에서 중복을 허락하여 만들 수 있는 세 자리 자연수 중에서 임의로 하나를 택할 때, 각 자리의 숫자가 모두 다를 확률은?',
          steps: [['n(S) = 4<sup>3</sup> = 64', '전체는 중복을 허용하여 만드는 수이므로 중복순열로 센다.', ['p1slots', { n: [4, 4, 4], lab: ['백의 자리', '십의 자리', '일의 자리'] }]],
            ['n(A) = ' + Pn(4, 3) + ' = 24', '각 자리의 숫자가 모두 다르면 앞에 쓴 숫자를 다시 쓸 수 없다. 그래서 순열로 센다.', ['p1slots', { n: [4, 3, 2], lab: ['백의 자리', '십의 자리', '일의 자리'] }]],
            ['P(A) = ' + fr(24, 64) + ' = ' + fr(3, 8), '8 로 약분한다.']], a: fr(3, 8) },
        { k: 'see', h: '같은 문자가 있어도 가능성은 같다',
          t0: ['a, a, b 의 세 문자를 임의로 일렬로 나열하는 방법은 ' + NB(fr('3!', '2!') + ' = 3가지') + '다. 이 3가지를 분모로 써도 되는지, 두 개의 a 에 번호를 붙여 확인해 보자.'],
          f: ['p2group', { cols: [{ h: 'aab', it: ['a_1a_2b', 'a_2a_1b'], n: '2' }, { h: 'aba', it: ['a_1ba_2', 'a_2ba_1'], n: '2' }, { h: 'baa', it: ['ba_1a_2', 'ba_2a_1'], n: '2' }], w: 84, note: '번호를 떼면 2가지가 1가지로 묶인다' }],
          t: ['번호를 붙이면 세 문자가 모두 다르므로 나열하는 방법은 ' + NB('3! = 6가지') + '이고, 이 6가지는 가능성이 모두 같다.', '번호를 떼면 6가지가 ' + NB('aab, aba, baa') + ' 에 2가지씩 똑같이 나뉜다. 그러므로 3가지도 가능성이 모두 같고, 같은 것이 있는 순열의 수를 분모로 쓸 수 있다.'] },
        { k: 'walk', h: '양 끝에 같은 문자가 올 확률', q: '5개의 문자 a, a, a, b, c 를 임의로 일렬로 나열할 때, 양 끝에 모두 a 가 올 확률은?',
          steps: [[NB('n(S) = ' + fr('5!', '3!') + ' = 20'), '5개의 문자 가운데 a 가 3개다. 같은 것이 있는 순열의 수로 센다.'],
            ['가운데에는 a, b, c 가 온다', '세 개의 a 가운데 2개를 양 끝에 놓으면 a, b, c 가 하나씩 남는다.', ['p1line', { rows: [{ c: ['a', '', '', '', 'a'], hot: [0, 4] }] }]],
            ['n(A) = 3! = 6', '서로 다른 문자 3개를 가운데 3자리에 나열하는 순열의 수다.'],
            ['P(A) = ' + fr(6, 20) + ' = ' + fr(3, 10), '2 로 약분한다.']], a: fr(3, 10) },
        { k: 'trap', h: '눈의 수를 순서 없이 21가지로 세면', q: '서로 다른 두 개의 주사위를 동시에 던질 때, 나온 두 눈의 수의 합이 4 일 확률은?',
          f: ['p3grid', { on: function (a, b) { return a + b === 4 ? (a === b ? 'b' : 'c') : ''; }, leg: [[['c', '1 과 3: 2칸'], ['b', '2 와 2: 1칸']]] }],
          bad: '두 눈을 순서 없이 고르면 전체는 ' + NB(Hn(6, 2) + ' = 21가지') + '다. 합이 4 인 것은 1 과 3, 2 와 2 의 2가지이므로 ' + fr(2, 21) + ' 이다.',
          good: '1 과 3 이 나오는 것은 (1, 3), (3, 1) 의 2칸이고, 2 와 2 가 나오는 것은 (2, 2) 의 1칸이다. 21가지는 가능성이 서로 달라서 분모로 쓸 수 없다. 36칸 가운데 3칸이므로 ' + NB(fr(3, 36) + ' = ' + fr(1, 12)) + ' 이다.',
          t: ['21가지 가운데 두 눈이 서로 다른 15가지는 2칸씩, 두 눈이 같은 6가지는 1칸씩이다. ' + NB('15 × 2 + 6 = 36') + ' 이 전체 칸의 수다.', '중복조합으로 센 경우를 분모로 쓰기 전에는, 그 경우들이 일어날 가능성이 정말 같은지부터 확인한다.'] },
        { k: 'walk', h: '순서쌍 하나를 임의로 택할 때', q: '방정식 ' + NB('x + y + z = 4') + ' 를 만족시키는 음이 아닌 정수 x, y, z 의 모든 순서쌍 (x, y, z) 중에서 임의로 하나를 택할 때, ' + NB('x = 1') + ' 일 확률은?',
          steps: [[NB('n(S) = ' + Hn(3, 4) + ' = ' + cn(6, 4) + ' = 15'), '세 문자 x, y, z 에서 중복을 허용하여 4개를 택하는 중복조합의 수다. 여기서는 순서쌍 15개 가운데 하나를 임의로 택하므로, 순서쌍마다 택할 가능성이 같다.', ['p3list', { it: SOL15, cols: 5, w: 54, h: 26, z: 13 }]],
            ['y + z = 3', 'x 에 1 을 넣으면 남은 두 문자의 합은 3 이다.'],
            [NB('n(A) = ' + Hn(2, 3) + ' = ' + cn(4, 3) + ' = 4'), '두 문자 y, z 에서 중복을 허용하여 3개를 택하는 중복조합의 수다.', ['p3list', { it: SOL15, cols: 5, w: 54, h: 26, z: 13, on: SOLX1 }]],
            ['P(A) = ' + fr(4, 15), '15개의 순서쌍 가운데 4개다.']], a: fr(4, 15) }
      ] },
    // ───────── 5. 통계적 확률 ─────────
    { id: 'stat', n: '통계적 확률', s: '여러 번 해 보아야 드러나는 값', ty: ['stat'], chk: ['P3.stat', 'P3.stat'],
      gist: { f: ['p3freq'],
        t: ['같은 시행을 n번 되풀이할 때 사건 A 가 일어난 횟수를 r<sub>n</sub> 이라 하면, n 이 충분히 클 때의 상대도수 ' + fr('r<sub>n</sub>', 'n') + ' 을 사건 A 의 <b>통계적 확률</b>로 쓴다.',
          '그림은 컴퓨터로 동전 던지기를 흉내 낸 기록이다. 던진 횟수가 커질수록 앞면이 나온 상대도수가 0.5 에 가까워진다.'] },
      gk: {
        stat: { f: ['p3bar', SEED], box: ['시행 횟수가 충분히 클 때', NB('(통계적 확률) =') + ' ' + fr('(사건이 일어난 횟수)', '(시행 횟수)')],
          t: ['조사한 전체 개수가 분모, 그 가운데 사건이 일어난 개수가 분자다. 약분해서 답한다.', '씨앗 500개를 심어 350개에서 싹이 텄다면, 싹이 틀 확률은 ' + NB(fr(350, 500) + ' = ' + fr(7, 10)) + ' 이다.'] }
      },
      cards: [
        { k: 'hook', h: '가능성이 같지 않을 때',
          t0: ['윷짝 한 개를 던지면 평평한 면이 위로 오거나 둥근 면이 위로 온다. 결과는 2가지이지만, 두 면의 생김새가 달라서 나올 가능성이 같다고 할 수 없다.'],
          f: ['p3yut'],
          t: ['주사위나 동전과 달리 각 근원사건이 일어날 가능성이 같지 않으면 ' + fr('n(A)', 'n(S)') + ' 로 확률을 <span class="nbu">구할 수 없다.</span> 내일 비가 올 확률, 자유투가 들어갈 확률도 마찬가지다.',
            '이럴 때에는 같은 시행을 여러 번 되풀이해서, 그 사건이 일어난 횟수의 비율을 본다.'] },
        { k: 'see', h: '던질수록 드러나는 값',
          t0: ['답을 아는 경우로 먼저 확인해 보자. 컴퓨터로 동전 던지기를 1000번 흉내 내어, 앞면이 나온 횟수를 100번마다 적었다.'],
          f: ['stack', [['p3freq'], ['tbl', { cols: ['100', '200', '500', '1000'], cn: '던진 횟수', rows: [{ n: '앞면', v: ['37', '85', '238', '501'] }, { n: '상대도수', v: ['0.37', '0.425', '0.476', '0.501'], hl: 1 }], lw: 72, cw: 54 }]]],
          t: ['<b>상대도수</b>는 앞면이 나온 횟수를 던진 횟수로 나눈 값이다. 100번 던졌을 때에는 0.37 로 0.5 와 차이가 컸지만, 던진 횟수가 커질수록 0.5 에 가까워진다.',
            '0.5 는 동전의 앞면이 나올 수학적 확률 ' + fr(1, 2) + ' 과 같다. 시행 횟수가 충분히 크면 상대도수는 수학적 확률에 가까워진다는 것이 알려져 있다.'] },
        { k: 'rule', h: '통계적 확률',
          t0: ['같은 시행을 n번 되풀이할 때 사건 A 가 일어난 횟수를 r<sub>n</sub> 이라 하자. 그림의 세로축은 상대도수 ' + fr('r<sub>n</sub>', 'n') + ' 이다.'],
          f: ['p3freq', { gen: 1 }],
          box: ['같은 시행을 n번 되풀이하여 사건 A 가 r<sub>n</sub>번 일어나고, n 이 충분히 크면', '(사건 A 의 통계적 확률) = ' + fr('r<sub>n</sub>', 'n')],
          ex: ['어느 공장에서 생산된 제품 500개를 조사하였더니 불량품이 2개였다.', '(불량품일 확률) = ' + fr(2, 500) + ' = ' + fr(1, 250)],
          t: ['n 이 한없이 커짐에 따라 상대도수 ' + fr('r<sub>n</sub>', 'n') + ' 이 일정한 값 p 에 가까워질 때, 이 값 p 를 사건 A 의 <b>통계적 확률</b>이라고 한다.',
            '실제로는 시행을 한없이 되풀이할 수 없다. 그래서 n 이 충분히 클 때의 상대도수를 통계적 확률로 쓴다.'] },
        { k: 'walk', h: '상대도수로 구하는 확률', q: '어느 농장에서 씨앗 500개를 심었더니 350개에서 싹이 텄다. 같은 조건에서 씨앗 한 개를 심을 때, 싹이 틀 확률은?',
          steps: [['시행 횟수는 500, 싹이 튼 횟수는 350', '씨앗 한 개를 심는 것이 시행 한 번이다. 씨앗 500개를 심었으므로 시행을 500번 한 셈이다.', ['p3bar', SEED]],
            [fr(350, 500) + ' = ' + fr(7, 10), '500번이면 충분히 큰 횟수로 보고, 상대도수를 통계적 확률로 쓴다. 분자와 분모를 50 으로 나누어 약분한다.']], a: fr(7, 10) },
        { k: 'walk', h: '확률로 횟수를 예상하기', q: '어느 농구 선수가 자유투를 성공할 통계적 확률이 ' + fr(3, 5) + ' 이다. 이 선수가 자유투를 200번 던질 때, 성공하는 횟수는 약 몇 번일 것으로 예상할 수 있는가?',
          steps: [['성공하는 횟수를 r 이라 하면 ' + fr('r', '200') + ' 은 ' + fr(3, 5) + ' 에 가깝다', '시행 횟수가 충분히 크면 상대도수는 통계적 확률에 가까워진다.'],
            [NB('200 × ' + fr(3, 5) + ' = 120'), '던지는 횟수에 확률을 곱한다. 200번을 40번씩 5묶음으로 나누면 그 가운데 3묶음이다.', ['p3bar', { in: ['40', '40', '40', '40', '40'], on: { 0: 'a', 1: 'a', 2: 'a' }, w: 52, top: '자유투 200번', leg: [[['a', '성공할 것으로 예상하는 횟수']]] }]],
            ['약 120번', '꼭 120번 성공한다는 뜻은 아니다. 120번 가까이 성공할 것으로 기대한다는 뜻이다.']], a: '약 120번' },
        { k: 'trap', h: '10번 던져 7번', q: '동전 한 개를 10번 던졌더니 앞면이 7번 나왔다. 이 동전을 던질 때 앞면이 나올 확률은 ' + fr(7, 10) + ' 이라고 할 수 있는가?',
          f: ['tbl', { cols: ['10', '100', '1000'], cn: '던진 횟수', rows: [{ n: '앞면', v: ['7', '40', '494'] }, { n: '상대도수', v: ['0.7', '0.4', '0.494'], hl: 1 }], lw: 72, cw: 62 }],
          cap: '컴퓨터로 동전 던지기를 1000번 흉내 낸 기록이다. 처음 10번 가운데 앞면이 7번이었다.',
          bad: '10번 가운데 7번이므로 상대도수는 ' + fr(7, 10) + ' 이다. 통계적 확률은 상대도수이므로 확률은 ' + fr(7, 10) + ' 이다.',
          good: '통계적 확률은 시행 횟수가 <em>충분히 클 때</em>의 상대도수다. 10번은 충분히 큰 횟수가 아니다. 위의 표에서도 상대도수는 10번에서 0.7 이었지만 100번에서 0.4, 1000번에서 0.494 로 바뀐다.',
          t: ['시행 횟수가 적을 때의 상대도수는 우연에 크게 흔들린다. 횟수를 늘릴수록 일정한 값에 가까워지고, 그 값이 확률이다.'] }
      ] },
    // ───────── 6. 확률의 기본 성질 ─────────
    { id: 'range', n: '확률의 기본 성질', s: '확률은 0 부터 1 까지', ty: [], chk: [],
      gist: { f: ['p3num', NUM01], box: ['표본공간이 S 인 시행에서', '0 ≤ P(A) ≤ 1', NB('P(S) = 1') + ', ' + NB('P(∅) = 0')],
        t: ['어떤 사건의 확률도 0 보다 작거나 1 보다 클 수 없다. 반드시 일어나는 사건 S 의 확률은 1 이고, 절대로 일어나지 않는 사건 ∅ 의 확률은 0 이다.', '그림은 주사위 한 개를 던질 때의 세 사건이다.'] },
      cards: [
        { k: 'hook', h: '0 부터 1 까지',
          t0: ['주사위 한 개를 던질 때, 다음 세 사건의 확률을 구해 보자.'],
          f: function (v) { return ['p3row', { n: 6, die: 1, a: [[], [2, 4, 6], [1, 2, 3, 4, 5, 6]][v] }]; },
          ctl: { k: 'tabs', o: ['7 이상의 눈', '짝수의 눈', '6 이하의 눈'], v: 1 },
          cap: function (v) { return ['7 이상의 눈이 나올 확률은 ' + NB(fr(0, 6) + ' = 0'), '짝수의 눈이 나올 확률은 ' + NB(fr(3, 6) + ' = ' + fr(1, 2)), '6 이하의 눈이 나올 확률은 ' + NB(fr(6, 6) + ' = 1')][v]; },
          t: function (v) {
            return [
              ['7 이상의 눈은 없다. 6가지 가운데 0가지다. 절대로 일어나지 않는 사건은 원소가 하나도 없는 공집합 ∅ 이고, 그 확률은 0 이다.'],
              ['짝수의 눈은 6가지 가운데 3가지다. ' + NB('이 사건은') + ' 일어날 수도 있고 일어나지 않을 수도 있다. 이런 사건의 확률은 0 과 1 사이의 수다.'],
              ['6 이하의 눈은 6가지 모두다. 반드시 일어나는 사건은 표본공간 S 자신이고, 그 확률은 1 이다.']
            ][v];
          } },
        { k: 'rule', h: '확률의 기본 성질',
          f: ['p3num', NUM01],
          box: ['표본공간이 S 인 시행에서', NG('임의의 사건 A 에 대하여') + ' ' + NB('0 ≤ P(A) ≤ 1'), NG('반드시 일어나는 사건 S 에 대하여') + ' ' + NB('P(S) = 1'), NG('절대로 일어나지 않는 사건 ∅ 에 대하여') + ' ' + NB('P(∅) = 0')],
          ex: ['주사위 한 개를 던질 때', '7 이상의 눈이 나올 확률은 0', '짝수의 눈이 나올 확률은 ' + fr(1, 2), '6 이하의 눈이 나올 확률은 1'],
          t: ['사건 A 는 표본공간 S 의 부분집합이므로, 원소의 개수가 0 이상이고 n(S) 이하다.', ['0 ≤ n(A) ≤ n(S)'], '각 변을 n(S) 로 나누면 확률이 놓이는 범위가 나온다.', ['0 ≤ ' + fr('n(A)', 'n(S)') + ' ≤ 1'],
            'A 가 표본공간 S 자신이면 분자가 n(S) 이므로 확률은 1 이고, A 가 공집합 ∅ 이면 분자가 0 이므로 확률은 0 이다.', [NB('P(S) = ' + fr('n(S)', 'n(S)') + ' = 1'), NB('P(∅) = ' + fr('0', 'n(S)') + ' = 0')],
            '통계적 확률에서도 사건이 일어난 횟수는 0번 이상이고 시행 횟수 이하이므로 이 성질은 그대로 성립한다.'] },
        { k: 'walk', h: '반드시 일어나는 사건', q: '빨간 공 1개와 흰 공 3개가 들어 있는 주머니에서 임의로 2개를 동시에 꺼낼 때, 흰 공이 적어도 한 개 나올 확률은?',
          steps: [['n(S) = ' + cn(4, 2) + ' = 6', '공 4개에서 2개를 꺼내는 조합의 수다.', ['p3list', { it: RW13, cols: 3, w: 66, h: 32, r: 10 }]],
            ['6가지 모두 흰 공이 들어 있다', '빨간 공은 1개뿐이다. 2개를 꺼내면 적어도 한 개는 흰 공일 수밖에 없다.', ['p3list', { it: RW13, cols: 3, w: 66, h: 32, r: 10, on: onOf([0, 1, 2, 3, 4, 5], 'a') }]],
            [fr(6, 6) + ' = 1', '표본공간 전체, 곧 반드시 일어나는 사건이므로 확률은 1 이다. 거꾸로 빨간 공이 2개 나오는 사건은 절대로 일어나지 않으므로 확률이 0 이다.']], a: '1' },
        { k: 'trap', h: '확률이 1 보다 크게 나왔다', q: '1 부터 10 까지의 자연수가 하나씩 적힌 10장의 카드 중에서 임의로 한 장을 뽑을 때, 카드에 적힌 수가 짝수이거나 5 이상일 확률은?',
          f: ['p3row', { n: 10, a: [2, 4, 6, 8, 10], b: [5, 6, 7, 8, 9, 10], leg: [[['a', '짝수'], ['b', '5 이상'], ['c', '둘 다']]] }],
          bad: '짝수는 5장, 5 이상은 6장이므로 확률은 ' + NB(fr(5, 10) + ' + ' + fr(6, 10) + ' = ' + fr(11, 10)) + ' 이다.',
          good: '확률은 1 보다 클 수 없으므로 잘못 센 것이다. 6, 8, 10 은 짝수이면서 5 이상이라 2번 세었다. 조건에 맞는 카드는 2, 4, 5, 6, 7, 8, 9, 10 의 8장이므로 ' + NB(fr(8, 10) + ' = ' + fr(4, 5)) + ' 이다.',
          t: ['계산한 확률이 음수이거나 1 보다 크면 어딘가에서 잘못 센 것이다. 답을 적기 전에 0 이상 1 이하인지 한 번 확인한다.'] }
      ] },
    // ───────── 7. 확률의 덧셈정리 ─────────
    { id: 'add', n: '확률의 덧셈정리', s: '2번 센 것은 1번 뺀다', ty: ['union', 'mult'], chk: ['P3.mult', 'P3.union'],
      gist: { f: ['p3venn', VENN3], box: ['두 사건 A, B 에 대하여', ADDF],
        t: ['P(A) 와 P(B) 를 더하면 두 사건에 함께 든 A ∩ B 를 2번 센다. 그래서 1번 뺀다.', '두 사건이 서로 배반사건이면 ' + NB('P(A ∩ B) = 0') + ' 이므로 ' + NB('P(A ∪ B) = P(A) + P(B)') + ' 이다.'] },
      gk: {
        mult: { f: ['p3row', { n: 20, cols: 10, a: M3_20, b: M4_20, leg: [[['a', '3 의 배수'], ['b', '4 의 배수'], ['c', '둘 다']]] }],
          t: ['두 배수를 따로 세어 더한 다음, 2번 센 공배수를 1번 뺀다.', '그림은 1 부터 20 까지의 자연수가 적힌 카드에서 3 의 배수 6장과 4 의 배수 5장을 칠한 것이다. 12 는 2번 세었으므로 ' + NB('6 + 5 − 1 = 10장') + '이고, 확률은 ' + NB(fr(10, 20) + ' = ' + fr(1, 2)) + ' 이다.'] }
      },
      cards: [
        { k: 'hook', h: '2번 센 카드',
          t0: [CARD20 + '카드에 적힌 수가 3 의 배수이거나 4 의 배수일 확률을 구해 보자.'],
          f: function (v) { return ['p3row', { n: 20, cols: 10, a: M3_20, b: v ? M4_20 : [], leg: [v ? [['a', '3 의 배수'], ['b', '4 의 배수'], ['c', '둘 다']] : [['a', '3 의 배수']]] }]; },
          ctl: { k: 'step', min: 0, max: 2, v: 0 },
          cap: function (v) { return ['3 의 배수는 6장', '4 의 배수는 5장. 12 가 겹친다', NB('6 + 5 − 1 = 10장') + '. 확률은 ' + NB(fr(10, 20) + ' = ' + fr(1, 2))][v]; },
          t: ['3 의 배수 6장과 4 의 배수 5장을 그냥 더하면 11장이 된다. 그런데 12 는 양쪽에서 1번씩, 모두 2번 세었다. 1번 빼야 실제 장수인 10장이 된다.'] },
        { k: 'rule', h: '확률의 덧셈정리',
          f: ['p3venn', VENN3],
          box: ['표본공간이 S 인 두 사건 A, B 에 대하여', ADDF],
          ex: ['1 부터 20 까지의 자연수가 적힌 카드 20장에서 임의로 한 장을 뽑을 때, 적힌 수가 3 의 배수인 사건 A, 4 의 배수인 사건 B', NB('P(A ∪ B) =') + ' ' + NB(fr(6, 20) + ' + ' + fr(5, 20) + ' − ' + fr(1, 20) + ' =') + ' ' + NB(fr(10, 20) + ' = ' + fr(1, 2))],
          t: ['원소의 개수에서는 ' + NB('n(A ∪ B) =') + ' ' + NB('n(A) + n(B) − n(A ∩ B)') + ' 가 성립한다. 두 집합에 함께 든 원소를 2번 세지 않으려고 1번 뺀 것이다. 양변을 n(S) 로 나누면 확률의 식이 된다.',
            [NB(fr('n(A ∪ B)', 'n(S)') + ' =') + ' ' + NB(fr('n(A)', 'n(S)') + ' + ' + fr('n(B)', 'n(S)') + ' − ' + fr('n(A ∩ B)', 'n(S)'))],
            'A 또는 B 가 일어날 확률은 두 확률을 더한 다음, 동시에 일어날 확률을 1번 뺀 값이다.'] },
        { k: 'see', h: '벤 다이어그램에 확률 적기',
          t0: ['두 사건 A, B 에 대하여 P(A) = ' + fr(1, 2) + ', P(B) = ' + fr(1, 3) + ', P(A ∩ B) = ' + fr(1, 6) + ' 이라 하자.'],
          f: ['p3venn', { on: { a: 'a', ab: 'c', b: 'b' }, val: { a: '1/3', ab: '1/6', b: '1/6', o: '1/3' } }],
          t: ['두 원이 겹친 부분에 P(A ∩ B) 의 값을 먼저 적고, 나머지 부분은 뺄셈으로 구한다.', ['A 의 나머지: ' + fr(1, 2) + ' − ' + fr(1, 6) + ' = ' + fr(1, 3), 'B 의 나머지: ' + fr(1, 3) + ' − ' + fr(1, 6) + ' = ' + fr(1, 6)],
            '세 부분을 더한 것이 P(A ∪ B) 이다. 덧셈정리로 구한 값과 같다.', [NB('P(A ∪ B) =') + ' ' + NB(fr(1, 3) + ' + ' + fr(1, 6) + ' + ' + fr(1, 6) + ' = ' + fr(2, 3)), NB('P(A ∪ B) =') + ' ' + NB(fr(1, 2) + ' + ' + fr(1, 3) + ' − ' + fr(1, 6) + ' = ' + fr(2, 3))],
            '두 원의 바깥 부분은 전체 1 에서 뺀 ' + NB('1 − ' + fr(2, 3) + ' = ' + fr(1, 3)) + ' 이다.'] },
        { k: 'walk', h: '덧셈정리로 모르는 확률 구하기', q: '두 사건 A, B 에 대하여 P(A) = ' + fr(1, 4) + ', P(B) = ' + fr(1, 2) + ', P(A ∪ B) = ' + fr(5, 8) + ' 일 때, P(A ∩ B) 의 값은?',
          steps: [[ADDF, '확률의 덧셈정리를 쓴다. 네 값 가운데 셋을 알면 나머지 하나가 정해진다.', ['p3venn', VENN3]],
            [NB(fr(5, 8) + ' =') + ' ' + NB(fr(1, 4) + ' + ' + fr(1, 2) + ' − P(A ∩ B)'), '아는 값을 넣는다.'],
            [NB('P(A ∩ B) =') + ' ' + NB(fr(1, 4) + ' + ' + fr(1, 2) + ' − ' + fr(5, 8)), 'P(A ∩ B) 를 좌변으로, ' + fr(5, 8) + ' 를 우변으로 옮긴다.'],
            [NB('P(A ∩ B) =') + ' ' + NB(fr(2, 8) + ' + ' + fr(4, 8) + ' − ' + fr(5, 8) + ' = ' + fr(1, 8)), '분모를 8 로 통분해서 계산한다. 벤 다이어그램에 값을 적어 보면 칠한 세 부분의 합이 ' + fr(5, 8) + ' 이다.', ['p3venn', { on: { a: 'a', ab: 'c', b: 'b' }, val: { a: '1/8', ab: '1/8', b: '3/8' } }]]], a: fr(1, 8) },
        { k: 'walk', h: '둘 가운데 한 사람이라도 뽑힐 확률', q: '번호가 1, 2, 3, 4, 5 인 학생 5명 중에서 임의로 대표 2명을 뽑을 때, 1번 학생 또는 2번 학생이 뽑힐 확률은?',
          steps: [['n(S) = ' + cn(5, 2) + ' = 10', '5명 중에서 2명을 뽑는 조합의 수다. 1번 학생이 뽑히는 사건을 A, 2번 학생이 뽑히는 사건을 B 라 하자.'],
            ['P(A) = P(B) = ' + fr(cn(4, 1), '10') + ' = ' + fr(4, 10), '한 학생이 뽑히면 남은 4명 중에서 1명을 더 뽑는다.'],
            ['P(A ∩ B) = ' + fr(1, 10), '1번과 2번이 함께 뽑히는 경우는 1가지다. P(A) 와 P(B) 에 모두 들어 있다.', ['p3list', { it: PAIR5, cols: 5, w: 50, h: 28, on: PAIRAB, leg: [[['a', '1번만'], ['b', '2번만'], ['c', '둘 다']]] }]],
            [NB('P(A ∪ B) =') + ' ' + NB(fr(4, 10) + ' + ' + fr(4, 10) + ' − ' + fr(1, 10) + ' = ' + fr(7, 10)), '확률의 덧셈정리로 2번 센 1가지를 뺀다.']], a: fr(7, 10) },
        { k: 'walk', h: '카드를 나열할 때의 “또는”', q: '1, 2, 3, 4 의 숫자가 하나씩 적힌 4장의 카드를 임의로 일렬로 나열할 때, 1 이 적힌 카드가 맨 앞에 오거나 4 가 적힌 카드가 맨 뒤에 올 확률은?',
          steps: [['n(S) = 4! = 24', '1 이 맨 앞에 오는 사건을 A, 4 가 맨 뒤에 오는 사건을 B 라 하자.'],
            ['n(A) = 3! = 6, n(B) = 3! = 6', '한 장의 자리를 정하면 나머지 3장을 나열하는 방법은 3! 가지다.', ['p1line', { rows: [{ c: ['1', '', '', ''], hot: 0, t: '1 이 맨 앞', r: '3! = 6' }, { c: ['', '', '', '4'], hot: 3, t: '4 가 맨 뒤', r: '3! = 6' }] }]],
            ['n(A ∩ B) = 2! = 2', '1 과 4 의 자리를 모두 정하면 가운데 2장만 나열한다.', ['p1line', { rows: [{ c: ['1', '', '', '4'], hot: [0, 3], t: '둘 다', r: '2! = 2' }] }]],
            [NB('P(A ∪ B) =') + ' ' + NB(fr(6, 24) + ' + ' + fr(6, 24) + ' − ' + fr(2, 24) + ' =') + ' ' + NB(fr(10, 24) + ' = ' + fr(5, 12)), '확률의 덧셈정리를 쓰고 2 로 약분한다.']], a: fr(5, 12) },
        { k: 'see', h: '두 사건은 얼마나 겹칠 수 있는가',
          t0: ['두 사건 A, B 에 대하여 P(A) = ' + fr(6, 10) + ', P(B) = ' + fr(7, 10) + ' 이라 하자. 전체를 10칸으로 나누면 A 는 6칸, B 는 7칸이다. B 의 자리를 옮기면서 겹친 칸을 세어 보자.'],
          f: function (v) { return ['p3over', { a: 6, b: 7 }]; },
          ctl: { k: 'step', min: 0, max: 3, v: 0, dn: '◀ 왼쪽으로', up: '오른쪽으로 ▶', lab: function (v) { return '겹친 칸 ' + (6 - v) + '개'; } },
          cap: function (v) { return NB('P(A ∩ B) = ' + (v === 0 ? fr(6, 10) + ' = ' + fr(3, 5) : v === 1 ? fr(5, 10) + ' = ' + fr(1, 2) : v === 2 ? fr(4, 10) + ' = ' + fr(2, 5) : fr(3, 10))); },
          t: ['가장 많이 겹치는 것은 A 가 B 안에 모두 들어갈 때다. 겹친 칸은 A 의 칸 수인 6칸을 넘을 수 없다.', '가장 적게 겹치는 것은 두 사건이 전체 10칸을 다 채울 때다. ' + NB('6 + 7 = 13') + ' 이 10 보다 크므로 적어도 ' + NB('13 − 10 = 3칸') + '은 겹친다.',
            '따라서 P(A ∩ B) 는 다음 범위에 있다.', [fr(3, 10) + ' ≤ P(A ∩ B) ≤ ' + fr(3, 5)], '식으로 보면 ' + NB('P(A ∩ B) =') + ' ' + NB('P(A) + P(B) − P(A ∪ B)') + ' 에서 ' + NB('P(A ∪ B) ≤ 1') + ' 이기 때문이다.'] },
        { k: 'trap', h: '그냥 더했다', q: '1 부터 20 까지의 자연수가 하나씩 적힌 20장의 카드 중에서 임의로 한 장을 뽑을 때, 카드에 적힌 수가 2 의 배수 또는 5 의 배수일 확률은?',
          f: ['p3row', { n: 20, cols: 10, a: EV20, b: M5_20, leg: [[['a', '2 의 배수'], ['b', '5 의 배수'], ['c', '둘 다']]] }],
          bad: '2 의 배수는 10장, 5 의 배수는 4장이다. 더하면 14장이므로 ' + NB(fr(14, 20) + ' = ' + fr(7, 10)) + ' 이다.',
          good: '10 과 20 은 2 의 배수이면서 5 의 배수라서 2번 세었다. 1번 빼면 ' + NB('10 + 4 − 2 = 12장') + '이고, 확률은 ' + NB(fr(12, 20) + ' = ' + fr(3, 5)) + ' 이다.',
          t: ['“또는”이 나오면 두 사건이 동시에 <span class="nbu">일어날 수 있는지부터</span> 본다. 두 수의 배수를 묻는 문제에서는 공배수가 겹치는 부분이다. 2 와 5 의 공배수는 10 의 배수다.'] }
      ] },
    // ───────── 8. 배반사건과 덧셈 ─────────
    { id: 'mutex', n: '배반사건의 덧셈정리', s: '겹치지 않게 나누면 더하기만 하면 된다', ty: ['mutex'], chk: ['P3.mutex'],
      gist: { f: ['p3venn', { dis: 1, on: { a: 'a', b: 'b' } }], box: ['두 사건 A, B 가 서로 배반사건이면', 'P(A ∪ B) = P(A) + P(B)'],
        t: ['서로 배반사건이면 두 사건에 함께 든 부분이 없다. 뺄 것이 없으므로 두 확률을 더하기만 한다.', 'P(A) = ' + fr(1, 10) + ', P(A ∪ B) = ' + fr(9, 10) + ' 이면 ' + NB('P(B) = ' + fr(9, 10) + ' − ' + fr(1, 10) + ' = ' + fr(4, 5)) + ' 이다.'] },
      cards: [
        { k: 'hook', h: '뺄 것이 없는 덧셈',
          t0: [CARD20 + '카드에 적힌 수가 5 이하이거나 17 이상일 확률을 구해 보자.'],
          f: ['p3row', { n: 20, cols: 10, a: [1, 2, 3, 4, 5], b: [17, 18, 19, 20], leg: [[['a', '5 이하'], ['b', '17 이상']]] }],
          t: ['5 이하인 카드는 5장, 17 이상인 카드는 4장이다. 5 이하이면서 17 이상인 수는 없으므로 2번 센 카드가 없다.', '그래서 더하기만 하면 된다. ' + NB('5 + 4 = 9장') + '이므로 구하는 확률은 ' + fr(9, 20) + ' 이다.'] },
        { k: 'rule', h: '배반사건의 덧셈정리',
          f: ['p3venn', { dis: 1, on: { a: 'a', b: 'b' } }],
          box: ['두 사건 A, B 가 서로 배반사건이면', 'P(A ∪ B) = P(A) + P(B)'],
          ex: ['1 부터 20 까지의 자연수가 적힌 카드 20장에서 임의로 한 장을 뽑을 때, 적힌 수가 5 이하인 사건 A, 17 이상인 사건 B', 'P(A ∪ B) = ' + fr(5, 20) + ' + ' + fr(4, 20) + ' = ' + fr(9, 20)],
          t: ['서로 배반사건이면 ' + NB('A ∩ B = ∅') + ' 이므로 ' + NB('P(A ∩ B) = 0') + ' 이다. 확률의 덧셈정리에서 빼는 항이 사라진다.', [NB('P(A ∪ B) =') + ' ' + NB('P(A) + P(B) − 0')], '두 사건이 동시에 일어날 수 있으면 이 식을 쓸 수 없고, P(A ∩ B) 를 빼야 한다.'] },
        { k: 'walk', h: '배반사건일 때', q: '두 사건 A, B 가 서로 배반사건이고 P(A) = ' + fr(1, 10) + ', P(A ∪ B) = ' + fr(9, 10) + ' 일 때, P(B) 의 값은?',
          steps: [['P(A ∩ B) = 0', '서로 배반사건이면 동시에 일어나지 않는다.', ['p3venn', { dis: 1, on: { a: 'a', b: 'b' }, val: { a: '1/10' } }]], ['P(A ∪ B) = P(A) + P(B)', '덧셈정리에서 빼는 항이 0 이다.'],
            [NB('P(B) =') + ' ' + NB(fr(9, 10) + ' − ' + fr(1, 10) + ' = ' + fr(8, 10) + ' = ' + fr(4, 5)), 'P(A) 를 우변으로 옮겨 계산하고, 2 로 약분한다.']], a: fr(4, 5) },
        { k: 'walk', h: '한 확률이 다른 확률의 3배일 때', q: '두 사건 A, B 가 서로 배반사건이고 ' + NB('P(A) = 3P(B)') + ', P(A ∪ B) = ' + fr(2, 3) + ' 일 때, P(A) 의 값은?',
          steps: [['P(A ∪ B) = P(A) + P(B)', '서로 배반사건이므로 더하기만 한다.'],
            [fr(2, 3) + ' = 3P(B) + P(B) = 4P(B)', 'P(A) 자리에 3P(B) 를 넣는다. 똑같은 4칸으로 나누면 A 가 3칸, B 가 1칸이다.', ['p3bar', { in: ['', '', '', ''], on: { 0: 'a', 1: 'a', 2: 'a', 3: 'b' }, w: 58, leg: [[['a', '$A'], ['b', '$B']]] }]],
            ['P(B) = ' + fr(2, 3) + ' × ' + fr(1, 4) + ' = ' + fr(1, 6), '양변을 4 로 나눈다.'],
            ['P(A) = 3 × ' + fr(1, 6) + ' = ' + fr(1, 2), '묻는 것은 P(A) 이므로 3 을 곱한다.']], a: fr(1, 2) },
        { k: 'walk', h: '같은 색 공을 꺼낼 확률', q: '빨간 공 3개와 흰 공 4개가 들어 있는 주머니에서 임의로 2개의 공을 동시에 꺼낼 때, 꺼낸 2개의 공의 색이 서로 같을 확률은?',
          steps: [['n(S) = ' + cn(7, 2) + ' = 21', '공 7개에서 2개를 꺼내는 조합의 수다.'],
            ['모두 빨간 공인 사건 A, 모두 흰 공인 사건 B 로 나눈다', '색이 서로 같으려면 모두 빨간 공이거나 모두 흰 공이어야 한다. 두 사건은 동시에 일어나지 않으므로 서로 배반사건이다.', ['p3list', { it: SAME34, cols: 3, w: 62, h: 28, r: 9.5, on: onOf([0, 1, 2], 'a'), leg: [[['a', '모두 빨간 공'], ['x', '모두 흰 공']]] }]],
            [NB('P(A) = ' + fr(cn(3, 2), '21') + ' = ' + fr(3, 21)) + ', ' + NB('P(B) = ' + fr(cn(4, 2), '21') + ' = ' + fr(6, 21)), '사건마다 조합으로 센다.'],
            [NB('P(A ∪ B) =') + ' ' + NB(fr(3, 21) + ' + ' + fr(6, 21) + ' = ' + fr(9, 21) + ' = ' + fr(3, 7)), '배반사건이므로 더하기만 한다. 3 으로 약분한다.']], a: fr(3, 7) },
        { k: 'walk', h: '“2개 이상”을 나누어 더하기', q: '빨간 공 3개와 흰 공 2개가 들어 있는 주머니에서 임의로 3개의 공을 동시에 꺼낼 때, 빨간 공이 ' + NB('2개 이상') + ' 나올 확률은?',
          steps: [['n(S) = ' + cn(5, 3) + ' = 10', '공 5개에서 3개를 꺼내는 조합의 수다.'],
            ['빨간 공이 2개인 사건 A, 3개인 사건 B 로 나눈다', '빨간 공이 2개이면서 3개일 수는 없다. 개수로 나누면 언제나 서로 배반사건이다.'],
            [NB('n(A) = ' + cn(3, 2) + ' × ' + cn(2, 1) + ' = 6') + ', ' + NB('n(B) = ' + cn(3, 3) + ' = 1'), '빨간 공이 2개이면 나머지 1개는 흰 공이다.', ['p3list', { it: RWT, cols: 3, w: 84, h: 28, r: 9.5, on: RWTON, leg: [[['a', '빨간 공 2개'], ['c', '빨간 공 3개']]] }]],
            [NB('P(A ∪ B) =') + ' ' + NB(fr(6, 10) + ' + ' + fr(1, 10) + ' = ' + fr(7, 10)), '배반사건이므로 두 확률을 더한다.']], a: fr(7, 10) },
        { k: 'trap', h: '조건이 다르면 배반사건인가', q: '서로 다른 두 개의 주사위를 동시에 던질 때, 나온 두 눈의 수의 합이 10 이상이거나 두 눈의 수가 서로 같을 확률은?',
          f: ['p3grid', { lab: SUM, on: function (a, b) { return a + b >= 10 ? (a === b ? 'c' : 'b') : a === b ? 'a' : ''; }, leg: [[['b', '합이 10 이상'], ['a', '두 눈이 같다'], ['c', '둘 다']]] }],
          bad: '합이 10 이상인 칸은 6개, 두 눈이 같은 칸도 6개다. 서로 다른 조건이므로 배반사건으로 보고 더하면 ' + NB(fr(12, 36) + ' = ' + fr(1, 3)) + ' 이다.',
          good: '(5, 5) 와 (6, 6) 은 두 조건에 모두 맞는다. 배반사건이 아니므로 2번 센 2칸을 뺀다. ' + NB('6 + 6 − 2 = 10칸') + '이므로 확률은 ' + NB(fr(10, 36) + ' = ' + fr(5, 18)) + ' 이다.',
          t: ['조건의 말이 다르다고 해서 겹치지 않는 것은 아니다. 더하기만 하는 식을 쓰기 전에, 두 조건에 모두 맞는 경우가 하나도 없는지 확인한다.'] }
      ] },
    // ───────── 9. 여사건의 확률 ─────────
    { id: 'comp', n: '여사건의 확률', s: '세기 어려우면 반대쪽을 센다', ty: ['nbr'], chk: ['P3.nbr'],
      gist: { f: ['p3venn', { one: 1, on: { a: 'a', o: 'c' }, leg: [[['a', '$A'], ['c', '$A', '의 여사건']]] }], box: ['사건 A 의 여사건 ' + AC('A') + ' 에 대하여', 'P(' + AC('A') + ') = 1 − P(A)'],
        t: ['사건 A 가 일어나지 않을 확률은 1 에서 A 가 일어날 확률을 뺀 값이다.', '구하려는 사건보다 그 여사건이 세기 쉬울 때, 여사건의 확률을 구해서 1 에서 뺀다.'] },
      gk: {
        nbr: { f: F_PERM,
          t: [UP('한 줄로 서는 방법 전체가 분모다. 이웃하는 경우는 두 사람을 한 묶음으로 보고 세운 다음, 묶음 안에서 자리를 바꾸는 2가지를 곱한다.'),
            UP('그림은 A, B, C, D 가 임의로 한 줄로 서는 ') + NB('4! = 24가지') + UP('다. A 와 B 가 이웃하는 경우는 ') + NB('3! × 2 = 12가지') + '이므로 이웃할 확률은 ' + NB(fr(12, 24) + ' = ' + fr(1, 2)) + ' 이다.', '이웃하지 않을 확률은 1 에서 이웃할 확률을 뺀 값이다.', UP('A 와 B 가 양 끝에 서는 경우는 A, B 의 자리를 바꾸는 2가지에 나머지를 세우는 방법의 수를 곱한다.')] }
      },
      cards: [
        { k: 'hook', h: '칠하지 않은 칸',
          t0: ['서로 다른 주사위 2개를 동시에 던질 때, 두 눈의 수가 서로 다를 확률을 구해 보자.'],
          f: ['p3grid', { on: function (a, b) { return a === b ? 'a' : ''; }, leg: [[['a', '두 눈의 수가 같다: 6칸'], ['x', '서로 다르다: 30칸']]] }],
          t: ['서로 다른 칸을 하나하나 세면 30개다. 그런데 두 눈의 수가 <em>같은</em> 칸은 (1, 1), (2, 2), …, (6, 6) 의 6개로 세기 쉽다. 전체 36칸에서 6칸을 빼면 된다.', [fr(30, 36) + ' = 1 − ' + fr(6, 36) + ' = ' + fr(5, 6)],
            '구하려는 사건보다 그 반대쪽이 세기 쉬울 때에는, 반대쪽의 확률을 구해서 1 에서 뺀다.'] },
        { k: 'rule', h: '여사건의 확률',
          f: ['p3venn', { one: 1, on: { a: 'a', o: 'c' }, leg: [[['a', '$A'], ['c', '$A', '의 여사건']]] }],
          box: ['사건 A 의 여사건 ' + AC('A') + ' 에 대하여', 'P(' + AC('A') + ') = 1 − P(A)'],
          ex: ['주사위 2개를 던질 때 두 눈의 수가 같은 사건 A', 'P(' + AC('A') + ') = 1 − ' + fr(6, 36) + ' = ' + fr(5, 6)],
          t: ['A 와 ' + AC('A') + ' 는 서로 배반사건이고, 둘을 합하면 표본공간 S 이다. 그래서 배반사건의 덧셈정리에 따라 다음이 성립한다.', ['P(A) + P(' + AC('A') + ') = P(S) = 1'], 'P(A) 를 우변으로 옮기면 위의 식이 된다. 거꾸로 P(A) 를 구하기 어려우면 ' + NB('P(A) = 1 − P(' + AC('A') + ')') + ' 로 구한다.'] },
        { k: 'word', h: '반대쪽으로 바꾸어 말하기',
          f: ['p3pairs', { rows: [['적어도 한 개는 앞면', '모두 뒷면'], ['모두 앞면', '적어도 한 개는 뒷면'], ['앞면이 2개 이상', '앞면이 1개 이하'], ['두 눈이 서로 다르다', '두 눈이 서로 같다'], ['두 눈의 곱이 짝수', '두 눈이 모두 홀수'], ['서로 이웃하지 않는다', '서로 이웃한다']] }],
          t: ['왼쪽 사건의 확률을 구할 때 오른쪽 사건이 더 세기 쉬우면, 오른쪽의 확률을 구해서 1 에서 뺀다.', '곱이 짝수인 것의 반대쪽은 곱이 홀수인 것이고, 곱이 홀수이려면 곱하는 수가 모두 홀수여야 한다.', '“2개 이상”의 반대쪽은 “2개 이하”가 아니라 “1개 이하”다. 2개는 이미 “2개 이상”에 들어 있다.'] },
        { k: 'walk', h: '곱이 짝수일 확률', q: '서로 다른 세 개의 주사위를 동시에 던질 때, 나온 세 눈의 수의 곱이 짝수일 확률은?',
          steps: [['여사건은 “세 눈의 수의 곱이 홀수”', '짝수가 하나라도 있으면 곱은 짝수다. 짝수가 1개, 2개, 3개인 경우를 따로 세는 것보다 반대쪽이 세기 쉽다.'],
            ['곱이 홀수이려면 세 눈이 모두 홀수', '홀수만 곱해야 홀수가 된다. 눈마다 ' + NB('1, 3, 5') + ' 의 3가지다.', ['p1slots', { n: [3, 3, 3], lab: ['첫째 눈', '둘째 눈', '셋째 눈'], dg: ['1, 3, 5', '1, 3, 5', '1, 3, 5'], res: '3 × 3 × 3 = 27' }]],
            ['여사건의 확률은 ' + NB(fr(27, 216) + ' = ' + fr(1, 8)), '전체 경우의 수는 ' + NB('6 × 6 × 6 = 216') + ' 이다.'],
            ['1 − ' + fr(1, 8) + ' = ' + fr(7, 8), '1 에서 여사건의 확률을 뺀다.']], a: fr(7, 8) },
        { k: 'walk', h: '이웃하지 않을 확률', q: UP('A, B 를 포함한 5명이 임의로 일렬로 설 때, A 와 B 가 서로 이웃하지 않을 확률은?'),
          steps: [['전체 경우의 수는 5! = 120', '5명이 한 줄로 서는 순열의 수다.'],
            [UP('A 와 B 가 이웃하는 경우의 수는 ') + NB('4! × 2 = 48'), UP('A 와 B 를 한 묶음으로 보면 4개를 세우는 4! = 24가지이고, 묶음 안에서 자리를 바꾸는 2가지를 곱한다.'), ['p1line', { w: 34, rows: [{ c: ['AB', '', '', ''], hot: 0 }, { c: ['BA', '', '', ''], hot: 0 }] }]],
            ['이웃할 확률은 ' + NB(fr(48, 120) + ' = ' + fr(2, 5)), '이웃하지 않는 경우보다 이웃하는 경우가 세기 쉽다.'],
            ['1 − ' + fr(2, 5) + ' = ' + fr(3, 5), '“이웃하지 않는다”는 “이웃한다”의 여사건이다.']], a: fr(3, 5) },
        { k: 'trap', h: '“모두 앞면”의 여사건', q: '동전 3개를 동시에 던질 때, “3개 모두 앞면이 나온다”의 여사건은 무엇인가?',
          f: ['p3list', { it: COIN3, cols: 4, w: 68, h: 32, r: 9.5, on: { 0: 'a', 1: 'c', 2: 'c', 3: 'c', 4: 'c', 5: 'c', 6: 'c', 7: 'c' }, leg: [[['a', '모두 앞면: 1가지'], ['c', '여사건: 7가지']]] }],
          bad: '모두 앞면의 반대는 모두 뒷면이다. 그래서 여사건은 “3개 모두 뒷면이 나온다”이다.',
          good: '여사건은 모두 앞면이 <em>아닌</em> 경우를 전부 모은 것이다. 뒷면이 1개라도 나오면 모두 앞면은 아니므로, 여사건은 “적어도 한 개는 뒷면이 나온다”이고 7가지다.',
          t: ['“모두 그렇다”의 여사건은 “적어도 하나는 그렇지 않다”이다. “적어도 하나는 그렇다”의 여사건은 “모두 그렇지 않다”이다.'] }
      ] },
    // ───────── 10. 적어도 하나일 확률 ─────────
    { id: 'least', n: '적어도 하나일 확률', s: '하나도 없는 쪽을 구해서 뺀다', ty: ['comp', 'least'], chk: ['P3.comp', 'P3.least'],
      gist: { f: ['p3bar', LEAST32], box: ['“적어도 한 개”의 여사건은 “한 개도 없다”이므로', J('(적어도 한 개일 확률) =', '1 − (한 개도 없을 확률)')],
        t: ['“적어도 한 개”의 여사건은 “한 개도 없다”이다. 한 개도 없을 확률을 구해서 1 에서 뺀다.', '그림은 빨간 공 3개와 흰 공 2개에서 임의로 2개를 동시에 꺼낼 때, 흰 공의 개수로 나눈 10가지다. 흰 공이 한 개도 없는 3가지를 빼면 확률은 ' + NB('1 − ' + fr(3, 10) + ' = ' + fr(7, 10)) + ' 이다.'] },
      gk: {
        comp: { f: F_COIN3,
          t: ['“적어도 한 개는 앞면”의 여사건은 “모두 뒷면”이다. 모두 뒷면인 경우는 동전이 몇 개든 한 가지뿐이다.', '그림은 동전 3개를 던지는 ' + NB('2 × 2 × 2 = 8가지') + '다. 모두 뒷면인 1가지를 빼면 7가지이므로 확률은 ' + NB('1 − ' + fr(1, 8) + ' = ' + fr(7, 8)) + ' 이다.'] },
        least: { f: ['p3pairs', { rows: [['흰 공이 적어도 한 개', '모두 빨간 공']] }],
          t: ['“흰 공이 적어도 한 개”의 여사건은 “모두 빨간 공”이다. 모두 빨간 공일 확률을 조합으로 구해서 1 에서 뺀다.',
            '빨간 공 4개, 흰 공 2개에서 임의로 3개를 꺼낼 때 모두 빨간 공일 확률은 ' + NB(fr(cn(4, 3), cn(6, 3)) + ' = ' + fr(4, 20) + ' = ' + fr(1, 5)) + ' 이다.', '따라서 흰 공이 적어도 한 개 나올 확률은 ' + NB('1 − ' + fr(1, 5) + ' = ' + fr(4, 5)) + ' 이다.'] }
      },
      cards: [
        { k: 'hook', h: '“적어도”를 만나면',
          t0: ['동전 3개를 동시에 던질 때, 적어도 한 개는 앞면이 나올 확률을 구해 보자.'],
          f: F_COIN3,
          t: ['“적어도 한 개는 앞면”은 앞면이 1개인 경우, 2개인 경우, 3개인 경우를 모두 합한 것이다. 따로 세면 ' + NB('3 + 3 + 1 = 7가지') + '다.', '반대쪽은 “앞면이 하나도 없다”, 곧 “모두 뒷면”의 한 가지뿐이다. 이쪽을 ' + NB('세는 것이 쉽다.'), ['1 − ' + fr(1, 8) + ' = ' + fr(7, 8)],
            '“적어도”가 보이면 여사건부터 생각한다.'] },
        { k: 'rule', h: '적어도 하나일 확률',
          f: ['p3bar', LEAST32],
          box: ['“적어도 한 개”의 여사건은 “한 개도 없다”이므로', J('(적어도 한 개일 확률) =', '1 − (한 개도 없을 확률)')],
          ex: ['빨간 공 3개, 흰 공 2개에서 임의로 2개를 동시에 꺼낼 때', '(흰 공이 한 개도 없을 확률) = ' + fr(cn(3, 2), cn(5, 2)) + ' = ' + fr(3, 10), '(흰 공이 적어도 한 개일 확률) = 1 − ' + fr(3, 10) + ' = ' + fr(7, 10)],
          t: ['“적어도 한 개”는 한 개 이상이라는 말이다. 그림에서는 흰 공이 1개인 6가지와 2개인 1가지를 합한 것이다.', '한 개 이상인 경우는 여러 갈래로 나뉘지만, 한 개도 없는 경우는 한 갈래뿐이다. 그래서 여사건의 확률을 구해 1 에서 빼는 것이 빠르다.'] },
        { k: 'walk', h: '동전 여러 개', q: '동전 4개를 동시에 던질 때, 적어도 한 개는 앞면이 나올 확률은?',
          steps: [['n(S) = 2 × 2 × 2 × 2 = 16', '동전마다 앞면과 뒷면의 2가지가 있다.'], ['여사건은 “4개 모두 뒷면”', '“적어도 한 개는 앞면”의 반대쪽은 앞면이 하나도 없는 것이다.', ['p3pairs', { rows: [['적어도 한 개는 앞면', '4개 모두 뒷면']] }]],
            ['모두 뒷면일 확률은 ' + fr(1, 16), '16가지 가운데 (뒤, 뒤, 뒤, 뒤) 의 1가지다.'], ['1 − ' + fr(1, 16) + ' = ' + fr(15, 16), '1 에서 여사건의 확률을 뺀다.']], a: fr(15, 16) },
        { k: 'walk', h: '공 꺼내기와 “적어도”', q: '빨간 공 4개, 흰 공 2개가 들어 있는 주머니에서 임의로 3개의 공을 동시에 꺼낼 때, 흰 공이 적어도 한 개 나올 확률은?',
          steps: [['여사건은 “3개 모두 빨간 공”', '흰 공이 적어도 한 개 나오는 것의 반대쪽은 흰 공이 하나도 없는 것이다.', ['p3list', { it: [['r1'], ['r2'], ['r3'], ['r4'], ['w1'], ['w2']], cols: 6, w: 38, h: 34, r: 11, on: onOf([0, 1, 2, 3], 'b'), leg: [[['b', '여기에서만 3개를 꺼낸다']]] }]],
            [NB('n(S) = ' + cn(6, 3) + ' =') + ' ' + NB(fr('6 × 5 × 4', '3 × 2 × 1') + ' = 20'), '공 6개에서 3개를 꺼내는 조합의 수다.'],
            ['모두 빨간 공인 경우의 수는 ' + NB(cn(4, 3) + ' = 4'), '빨간 공 4개에서 3개를 꺼낸다.'],
            ['모두 빨간 공일 확률은 ' + NB(fr(4, 20) + ' = ' + fr(1, 5)), '사건이 일어나는 경우의 수를 전체 경우의 수로 나눈다. 아직 답이 아니라 반대쪽의 확률이다.'],
            ['1 − ' + fr(1, 5) + ' = ' + fr(4, 5), '1 에서 여사건의 확률을 뺀다. 이 마지막 단계를 빠뜨리지 않는다.']], a: fr(4, 5) },
        { k: 'walk', h: '적어도 2개일 확률', q: '동전 5개를 동시에 던질 때, 앞면이 적어도 2개 나올 확률은?',
          steps: [['n(S) = 2<sup>5</sup> = 32', '동전마다 앞면과 뒷면의 2가지가 있다.'],
            ['여사건은 “앞면이 1개 이하”', '“적어도 2개”는 2개 이상이라는 말이다. 반대쪽은 “하나도 없다”가 아니라 0개 또는 1개다.', ['p3pairs', { rows: [['앞면이 적어도 2개', '앞면이 0개 또는 1개']] }]],
            ['1 + 5 = 6가지', '앞면이 0개인 경우는 1가지, 1개인 경우는 어느 동전이 앞면이냐에 따라 5가지다. 그림의 막대는 앞면이 r개인 경우의 수 ' + cn(5, 'r') + ' 이다.', ['p2bar', { n: 5, off: [0, 1], note: [['앞면이 0개 또는 1개: 1 + 5 = 6', 'r']] }]],
            ['여사건의 확률은 ' + NB(fr(6, 32) + ' = ' + fr(3, 16)), '32가지 가운데 6가지다.'],
            ['1 − ' + fr(3, 16) + ' = ' + fr(13, 16), '1 에서 여사건의 확률을 뺀다.']], a: fr(13, 16) },
        { k: 'trap', h: '“적어도 한 개”를 곧바로 세다가', q: '빨간 공 3개, 흰 공 2개가 들어 있는 주머니에서 임의로 2개의 공을 동시에 꺼낼 때, 흰 공이 적어도 한 개 나올 확률은?',
          f: ['p3list', { it: RW, cols: 5, w: 52, h: 32, r: 10, on: onOf([3, 4, 5, 6, 7, 8, 9], 'c'), leg: [[['c', '흰 공이 적어도 한 개: 7가지']]] }],
          bad: '흰 공 2개 가운데 하나를 먼저 고르는 방법이 2가지, 남은 공 4개 가운데 하나를 고르는 방법이 4가지이므로 ' + NB('2 × 4 = 8가지') + '다. 전체는 ' + NB(cn(5, 2) + ' = 10가지') + '이므로 ' + NB(fr(8, 10) + ' = ' + fr(4, 5)) + ' 이다.',
          good: '흰 공 2개를 함께 꺼내는 경우를 2번 세었다. 어느 흰 공을 먼저 고른 것으로 보느냐에 따라 1번씩 세어진다. 여사건으로 풀면 모두 빨간 공인 경우가 ' + NB(cn(3, 2) + ' = 3가지') + '이므로 ' + NB('1 − ' + fr(3, 10) + ' = ' + fr(7, 10)) + ' 이다.',
          t: ['곧바로 세려면 흰 공이 1개인 경우 ' + NB('2 × 3 = 6가지') + '와 2개인 경우 1가지로 나누어야 한다. 합하면 ' + NB('6 + 1 = 7가지') + '이므로 확률은 ' + fr(7, 10) + ' 이고, 여사건으로 구한 값과 같다.'] },
        { k: 'see', h: '생일이 같은 두 사람이 있을 확률',
          t0: ['여러 사람이 모였을 때 생일이 같은 사람이 적어도 2명 있을 확률은 얼마나 될까. 1년을 365일로 보고, 어느 날에 태어날 가능성도 모두 같다고 하자. 사람 수를 바꾸어 보자.'],
          f: ['p3birth', {}],
          ctl: { k: 'slide', min: 5, max: 60, v: 23, name: '사람 수', lab: function (v) { return v + '명'; } },
          cap: '확률은 소수점 아래 셋째 자리에서 반올림한 값이다.',
          t: ['23명만 모여도 확률이 0.5 를 넘는다. 30명이면 0.71, 50명이면 0.97 이다.', '생일이 같은 사람이 적어도 2명 있는 사건의 여사건은 “모든 사람의 생일이 다르다”이다. 사람이 n명이면 생일이 될 수 있는 경우는 모두 365<sup>n</sup> 가지이고, 모두 다른 경우는 ' + Pn(365, 'n') + ' 가지다.',
            ['(확률) = 1 − ' + fr(Pn(365, 'n'), '365<sup>n</sup>')], NB('(단, 2 ≤ n ≤ 365)'), '두 사람을 짝짓는 방법이 23명이면 ' + NB(cn(23, 2) + ' = 253가지') + '나 된다. 짝이 많으니 그 가운데 생일이 같은 짝이 나오기 쉽다.'] }
      ] },
    // ───────── 11. 두 사건과 여사건 ─────────
    { id: 'venn', n: '두 사건과 여사건', s: '벤 다이어그램의 어디인지부터 본다', ty: ['demorgan'], chk: ['P3.demorgan'],
      gist: { f: ['p3venn', { on: { o: 'c' }, leg: [[['c', '$A', '도', '$B', '도 일어나지 않는다']]] }], box: ['두 사건 A, B 에 대하여', NB('P(' + AC('A') + ' ∩ ' + AC('B') + ') =') + ' ' + NB('1 − P(A ∪ B)')],
        t: ['A 도 일어나지 않고 B 도 일어나지 않는 것은 두 원의 바깥이다. 그래서 ' + AC('A') + ' ∩ ' + AC('B') + ' 는 A ∪ B 의 여사건이다.', '먼저 ' + NB('P(A ∪ B) =') + ' ' + NB('1 − P(' + AC('A') + ' ∩ ' + AC('B') + ')') + ' 를 구하고, 그 값을 덧셈정리에 넣는다.'] },
      cards: [
        { k: 'hook', h: 'A 도 아니고 B 도 아닌 곳',
          t0: ['두 사건 A, B 의 여사건을 벤 다이어그램에 칠해 보자.'],
          f: function (v) { return ['p3venn', { on: [{ b: 'c', o: 'c' }, { a: 'c', o: 'c' }, { o: 'c' }, { a: 'c', b: 'c', o: 'c' }][v] }]; },
          ctl: { k: 'tabs', o: [AC('A'), AC('B'), AC('A') + ' ∩ ' + AC('B'), AC('A') + ' ∪ ' + AC('B')], v: 0 },
          t: function (v) {
            return [
              [AC('A') + ' 는 A 가 일어나지 않는 사건이다. ' + NB('벤 다이어그램에서는') + ' A 의 원 바깥 전체다.'],
              [AC('B') + ' 는 B 가 일어나지 않는 사건이다. B 의 원 바깥 전체다.'],
              ['A 의 원 바깥이면서 B 의 원 바깥인 곳은 두 원의 바깥뿐이다. A 도 일어나지 않고 B 도 일어나지 않는 사건은 A ∪ B 의 여사건이다.', [AC('A') + ' ∩ ' + AC('B') + ' = ' + AC('(A ∪ B)')]],
              ['A 가 일어나지 않거나 B 가 일어나지 않는 곳이다. 두 원이 겹친 부분만 빠지고 나머지는 모두 들어간다. A 와 B 가 동시에 일어나는 것만 아니면 되므로 A ∩ B 의 여사건이다.', [AC('A') + ' ∪ ' + AC('B') + ' = ' + AC('(A ∩ B)')]]
            ][v];
          } },
        { k: 'rule', h: '두 사건의 여사건과 확률',
          f: function (v) { return ['p3venn', { on: [{ o: 'c' }, { a: 'c', b: 'c', o: 'c' }, { a: 'c' }][v] }]; },
          ctl: { k: 'tabs', o: ['둘 다 아님', '둘 다는 아님', 'A 만'], v: 0 },
          box: ['두 사건 A, B 에 대하여', NB('P(' + AC('A') + ' ∩ ' + AC('B') + ') =') + ' ' + NB('1 − P(A ∪ B)'), NB('P(' + AC('A') + ' ∪ ' + AC('B') + ') =') + ' ' + NB('1 − P(A ∩ B)'), NB('P(A ∩ ' + AC('B') + ') =') + ' ' + NB('P(A) − P(A ∩ B)')],
          ex: ['P(A) = ' + fr(1, 2) + ', P(B) = ' + fr(1, 3) + ', P(A ∩ B) = ' + fr(1, 6) + ' 이면 P(A ∪ B) = ' + fr(2, 3), 'P(' + AC('A') + ' ∩ ' + AC('B') + ') = 1 − ' + fr(2, 3) + ' = ' + fr(1, 3), 'P(' + AC('A') + ' ∪ ' + AC('B') + ') = 1 − ' + fr(1, 6) + ' = ' + fr(5, 6), 'P(A ∩ ' + AC('B') + ') = ' + fr(1, 2) + ' − ' + fr(1, 6) + ' = ' + fr(1, 3)],
          t: function (v) {
            return [
              ['칠한 곳은 A 도 B 도 일어나지 않는 두 원의 바깥이다. A ∪ B 의 여사건이므로 1 에서 P(A ∪ B) 를 뺀다.'],
              ['칠한 곳은 A 와 B 가 동시에 일어나지는 않는 모든 경우다. A ∩ B 의 여사건이므로 1 에서 P(A ∩ B) 를 뺀다.'],
              ['칠한 곳은 A 는 일어나고 B 는 일어나지 않는 경우다. A 의 원에서 겹친 부분을 뺀 곳이므로 P(A) 에서 P(A ∩ B) 를 뺀다.']
            ][v].concat(['앞의 두 식은 집합에서 배운 드모르간의 법칙을 사건에 쓴 것이다.']);
          } },
        { k: 'walk', h: '여사건과 덧셈정리를 함께', q: '두 사건 A, B 에 대하여 P(A), P(A ∩ B), P(' + AC('A') + ' ∩ ' + AC('B') + ') 가 차례로 ' + fr(2, 5) + ', ' + fr(1, 5) + ', ' + fr(3, 10) + ' 일 때, P(B) 의 값은?',
          steps: [[NB('P(A ∪ B) =') + ' ' + NB('1 − ' + fr(3, 10) + ' = ' + fr(7, 10)), AC('A') + ' ∩ ' + AC('B') + ' 는 A ∪ B 의 여사건이다.', ['p3venn', { on: { o: 'c' }, val: { o: '3/10' } }]],
            [ADDF, '확률의 덧셈정리를 쓴다.'],
            [NB(fr(7, 10) + ' =') + ' ' + NB(fr(2, 5) + ' + P(B) − ' + fr(1, 5)), '아는 값을 넣는다.'],
            [NB('P(B) =') + ' ' + NB(fr(7, 10) + ' − ' + fr(2, 5) + ' + ' + fr(1, 5) + ' =') + ' ' + NB(fr(7, 10) + ' − ' + fr(4, 10) + ' + ' + fr(2, 10) + ' = ' + fr(1, 2)), '분모를 10 으로 통분해서 계산한다. ' + fr(5, 10) + ' 를 약분하면 ' + fr(1, 2) + ' 이다.']], a: fr(1, 2) },
        { k: 'walk', h: 'A 만 일어날 확률이 주어졌을 때', q: '두 사건 A, B 에 대하여 P(A ∩ ' + AC('B') + ') = ' + fr(1, 5) + ', P(B) = ' + fr(2, 5) + ' 일 때, P(A ∪ B) 의 값은?',
          steps: [['A ∪ B 를 A ∩ ' + AC('B') + ' 와 B 로 나눈다', 'A 만 일어나는 부분과 B 전체를 합하면 A ∪ B 이다. 두 부분은 겹치지 않으므로 서로 배반사건이다.', ['p3venn', { on: { a: 'a', ab: 'b', b: 'b' }, leg: [[['a', '$A', '만 일어난다'], ['b', '$B', '전체']]] }]],
            [NB('P(A ∪ B) =') + ' ' + NB('P(A ∩ ' + AC('B') + ') + P(B)'), '배반사건의 덧셈정리를 쓴다.'],
            [NB('P(A ∪ B) =') + ' ' + NB(fr(1, 5) + ' + ' + fr(2, 5) + ' = ' + fr(3, 5)), 'P(A) 를 따로 구하지 않아도 된다.']], a: fr(3, 5) },
        { k: 'walk', h: '“둘 다는 아닌” 확률이 주어졌을 때', q: '두 사건 A, B 에 대하여 P(A), P(B), P(' + AC('A') + ' ∪ ' + AC('B') + ') 가 차례로 ' + fr(1, 2) + ', ' + fr(3, 5) + ', ' + fr(7, 10) + ' 일 때, P(A ∪ B) 의 값은?',
          steps: [[NB('P(A ∩ B) =') + ' ' + NB('1 − ' + fr(7, 10) + ' = ' + fr(3, 10)), AC('A') + ' ∪ ' + AC('B') + ' 는 A ∩ B 의 여사건이다. 두 원이 겹친 부분만 빠져 있다.', ['p3venn', { on: { a: 'x', b: 'x', o: 'x', ab: 'c' }, val: { ab: '3/10' } }]],
            [ADDF, '확률의 덧셈정리를 쓴다.'],
            [NB('P(A ∪ B) =') + ' ' + NB(fr(1, 2) + ' + ' + fr(3, 5) + ' − ' + fr(3, 10)), '아는 값을 넣는다.'],
            [NB('P(A ∪ B) =') + ' ' + NB(fr(5, 10) + ' + ' + fr(6, 10) + ' − ' + fr(3, 10) + ' =') + ' ' + NB(fr(8, 10) + ' = ' + fr(4, 5)), '분모를 10 으로 통분해서 계산한다.']], a: fr(4, 5) },
        { k: 'trap', h: '∪ 를 그대로 두면', q: '두 사건 A, B 에 대하여 P(A ∪ B) = ' + fr(7, 10) + ' 일 때, P(' + AC('A') + ' ∪ ' + AC('B') + ') = ' + fr(3, 10) + ' 이라고 할 수 있는가?',
          f: ['p3venn', { on: { a: 'c', b: 'c', o: 'c' } }],
          cap: '칠한 곳이 ' + AC('A') + ' ∪ ' + AC('B') + ' 이다.',
          bad: AC('A') + ' ∪ ' + AC('B') + ' 는 A ∪ B 의 여사건이다. 그러므로 확률은 1 − ' + fr(7, 10) + ' = ' + fr(3, 10) + ' 이다.',
          good: 'A ∪ B 의 여사건은 ' + AC('A') + ' ∩ ' + AC('B') + ' 이고, 두 원의 바깥만 가리킨다. ' + AC('A') + ' ∪ ' + AC('B') + ' 는 A ∩ B 의 여사건이므로 그 확률은 1 − P(A ∩ B) 이다. P(A ∩ B) 를 모르면 정할 수 없다.',
          t: ['여사건으로 바꿀 때에는 사건마다 여사건이 될 뿐 아니라 ∪ 는 ∩ 로, ∩ 는 ∪ 로 함께 바뀐다.'] }
      ] }
  ];
  /* 글 다듬기: ① NB 묶음 바로 뒤에 한 칸 띄고 오는 조사·어미("… = 3/5 이다")가 줄 끝에서 혼자 떨어지지 않게 묶음째 한 덩어리(.nbu.mxg)로 싼다.
     칸보다 넓으면 MX.fit 이 바깥 묶음만 푼다. ② 짧은 따옴표 말(“모두 뒷면”)과 거기 붙은 조사가 줄 사이에서 갈리지 않게 묶는다. 그림에 넘기는 글은 건드리지 않는다. */
  var JOSA = {};
  '의 일 인 에 에서 에서의 에서는 에서도 에는 에도 가 이 은 는 을 를 와 과 로 으로 로의 도 만 다 이다 이고 고 이며 며 이므로 므로 이면 면 이라 라 이라고 라고 이라는 라는 이야 야 이어야 여야 이니까 이지만 인데 인지 인가 임을 까지 까지의 부터 보다 만큼 씩 처럼 마다 뿐이다'.split(' ').forEach(function (w) { JOSA[w] = 1; });
  function glue(s) {
    var OP = '<span class="nbu">', out = '', i = 0, j, k, d, a, b, m;
    // 동전의 결과를 적은 순서쌍 (앞, 뒤) 는 쉼표 뒤에서 줄이 바뀌지 않게 통째로 묶는다.
    s = s.replace(/\((?:앞|뒤)(?:, (?:앞|뒤))+\)/g, function (q) { return OP + q + '</span>'; });
    while ((j = s.indexOf(OP, i)) >= 0) {
      d = 1; k = j + OP.length;
      while (d && k < s.length) { a = s.indexOf('<span', k); b = s.indexOf('</span>', k); if (b < 0) { k = s.length; break; } if (a >= 0 && a < b) { d++; k = a + 5; } else { d--; k = b + 7; } }
      m = d ? null : /^ ([가-힣]+)(?![가-힣])/.exec(s.slice(k, k + 12));
      if (m && JOSA[m[1]]) { out += s.slice(i, j) + '<span class="nbu mxg">' + s.slice(j, k) + '\u00A0' + m[1] + '</span>'; i = k + m[0].length; }
      else { out += s.slice(i, k); i = k; }
    }
    // 닫는 따옴표와 거기 붙은 조사 사이에서도 줄이 바뀔 수 있다(“모두 뒷면” / 의). 짧은 따옴표 말은 통째로, 긴 것은 끝 낱말부터 조사까지 묶는다.
    return (out + s.slice(i)).replace(/“[^”<>]{1,9}”[가-힣]*|[^\s“”<>]+”[가-힣]+/g, function (q) { return '<span class="nbu">' + q + '</span>'; });
  }
  function tidy(x) {
    if (typeof x === 'string') return glue(x);
    if (typeof x === 'function') return function () { return tidy(x.apply(this, arguments)); };
    if (x && x.map) return x.map(tidy);
    return x;
  }
  function tidyCard(c) {
    ['t0', 't', 'cap', 'q', 'bad', 'good', 'box', 'ex', 'rows', 'a'].forEach(function (k) { if (c[k] !== undefined) c[k] = tidy(c[k]); });
    if (c.steps) c.steps = c.steps.map(function (st) { return [tidy(st[0]), tidy(st[1])].concat(st.slice(2)); });
  }
  P3T.forEach(function (T) { T.cards.forEach(tidyCard); if (T.gist) tidyCard(T.gist); Object.keys(T.gk || {}).forEach(function (k) { tidyCard(T.gk[k]); }); });
  L.add('P3', P3T);
  })();
})();
