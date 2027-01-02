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
     색 열쇠 앞에 '.' 을 붙이면 네모 대신 점으로(dot6 의 색 열쇠), '@' 를 붙이면 고리를 두른 점으로 그린다.
     조각이 '$' 로 시작하면 사건을 나타내는 기울인 글자(A, B), '#' 로 시작하면 바로 선 식 글자(사람 이름 A, B · 순서쌍), 그 밖은 우리말 */
  /* 점 하나. k: 색 열쇠(a 푸른 · b 붉은 · c 누런 · g 초록 · x 옅은 회색 · o 다 써 버린 것), sel: 1 이면 뽑힌 것이라는 누런 고리를 두른다 */
  var D6 = { a: BLU, b: RED, c: AMB, g: GRN, x: '#c9c2b2' };
  function dot6(x, y, r, k, sel) { return (sel ? ci(x, y, r1(r + 2.2), K.fAMB, AMB, 1.5) : '') + (k === 'o' ? ci(x, y, r, fW, GRY, 1) + ln(x - r * .55, y - r * .55, x + r * .55, y + r * .55, GRY, .9) + ln(x - r * .55, y + r * .55, x + r * .55, y - r * .55, GRY, .9) : ci(x, y, r, D6[k || 'x'])); }
  function p3part(p) { var c = p.charAt(0), m = c === '$' || c === '#'; return m ? { m: 1, it: c === '$', s: p.slice(1), w: K.tw(p.slice(1), 13) } : { s: p, w: K.tw(p, 12) }; }
  function p3leg(y, items) {
    var P = items.map(function (it) { return it.slice(1).map(p3part); }),
      gp = function (q) { return /^[:,]/.test(q.s) ? 0 : 3; },   // 조각 사이 틈. 쌍점·쉼표로 시작하는 조각은 앞 글자에 붙인다
      ws = P.map(function (ps) { return 17 + ps.reduce(function (a, q, k) { return a + q.w + (k ? gp(q) : 0); }, 0); }),
      tot = ws.reduce(function (a, q) { return a + q; }, 0) + 14 * (items.length - 1), x = 150 - tot / 2, s = '';
    items.forEach(function (it, i) {
      var c = P3C[it[0]], xx = x + 17;
      s += c ? rc(x, y - 10.5, 12, 12, c[0], c[1] === 'none' ? GRY : c[1], 1.3, 3) : dot6(x + 6, y - 4.5, 5, it[0].charAt(1), it[0].charAt(0) === '@');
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
  /* o.set 이 있으면 단추의 값 v 에 맞는 조각을 겹쳐 쓴다 */
  function mg(o, v) { if (!o.set) return o; var q = o.set[Math.min(v || 0, o.set.length - 1)], k, u = {}; for (k in o) if (k !== 'set') u[k] = o[k]; for (k in q) u[k] = q[k]; return u; }
  /* 확률의 기호를 글과 같은 모양으로 쓴다: 확률변수 X, Y, Z 는 기울이고 P, E, V, B, N 은 바로 세운다. X̄, x̄ 는 지붕, p̂, q̂ 는 모자까지 그린다 */
  var IW = { X: .8, Y: .7, Z: .7 };
  function mwm(s, z) { return mw(s, z) + (String(s).split('m').length - 1) * .36 * z; }   // m 은 다른 글자보다 넓다
  function fpw(t) { return t.charAt(0) === '√' ? .62 + mwm(t.slice(1), 1) : mwm(t, 1); }
  /* 토막: 기울인 확률변수 · 지붕이 있는 글자 · 세로 분수(수/수, σ/√n, σ^2/n, pq/n) · 그 밖의 식 글씨 */
  function pXp(s) {
    return String(s).split(/(√\((?:pq|p\u0302q\u0302)\/n\)|[XYZ]\u0304?|x\u0304|[pq]\u0302|(?:σ\^2|σ|pq|[0-9]+)\/(?:√n|√[0-9]+|n|[0-9]+))/).filter(Boolean).map(function (q) {
      if (q.charAt(0) === '√' && q.charAt(1) === '(') return { s: q, r: 1, w: 1.78 };
      var f = q.indexOf('/') > 0, a = q.split('/'), cap = q.charAt(1) === '\u0304' ? 'b' : q.charAt(1) === '\u0302' ? 'h' : '', t = cap ? q.charAt(0) : q;
      return { s: t, f: f, cap: cap, v: !!IW[t], w: f ? Math.max(fpw(a[0]), fpw(a[1])) * .92 + (/^[0-9]+\/[0-9]+$/.test(q) ? .5 : .3) : IW[t] || mwm(t, 1) };
    });
  }
  function pXw(s, z) { return pXp(s).reduce(function (a, q) { return a + q.w * z; }, 0); }
  /* 근호 안에 분수 pq/n 이 들어 있는 식(ht: 1 이면 p̂q̂/n) */
  function pR(X, y, ht, z, c, b) {
    var zz = z * .92 - 1, w = 1.72 * z, cx = X + 1.13 * z, top = y - 8 - zz * (ht ? 1.1 : .74), bot = y - 2 + zz, bw = b ? 1.4 : 1.1, r = pa('M' + r1(X + .05 * z) + ' ' + r1(y - .02 * z) + 'l' + r1(.13 * z) + ' ' + r1(-.1 * z) + 'L' + r1(X + .34 * z) + ' ' + r1(bot) + 'L' + r1(X + .56 * z) + ' ' + r1(top) + 'H' + r1(X + w), 'none', c, bw);
    r += mt(cx, y - 8, 'pq', { z: zz, c: c, b: b }) + ln(cx - .52 * z, y - 4, cx + .52 * z, y - 4, c, 1.1) + mt(cx, y - 4 + zz, 'n', { z: zz, c: c, b: b });
    if (ht) [-.26, .27].forEach(function (d) { r += pa('M' + r1(cx + (d - .14) * z) + ' ' + r1(y - 8 - .56 * zz) + 'l' + r1(.15 * z) + ' ' + r1(-.13 * z) + 'l' + r1(.15 * z) + ' ' + r1(.13 * z), 'none', c, bw); });
    return r;
  }
  function pX(x, y, s, o) {
    o = o || {}; var z = o.z || 14, w = pXw(s, z), X = o.a === 's' ? x : o.a === 'e' ? x - w : x - w / 2, r = '';
    pXp(s).forEach(function (q, i, A) {
      var c = o.c || INK, zz = z * .92 - 1, p = q.s.split('/'), cx = X + q.w * z / 2, wl = q.w * z / 2 - 1;
      if (q.r) r += pR(X, y, /\u0302/.test(q.s), z, c, o.b);
      else if (q.f && /^[0-9]+\/[0-9]+$/.test(q.s)) r += K.val(cx, y, q.s, { z: z * .92, c: o.c, b: o.b });
      else if (q.f) r += mt(cx, y - 8, p[0], { z: zz, c: c, b: o.b }) + ln(cx - wl, y - 4, cx + wl, y - 4, c, 1.1) + (p[1].charAt(0) === '√' ? K.rad(cx, y - 2.5 + zz, '', p[1].slice(1), { z: zz, c: c, b: o.b }) : mt(cx, y - 4 + zz, p[1], { z: zz, c: c, b: o.b }));
      else r += mt(X - (q.v ? .05 * z : i && A[i - 1].cap && /^ /.test(q.s) ? (A[i - 1].v ? -.12 : -.25) * z : 0), y, q.s, { z: z, a: 's', c: o.c, b: o.b, it: q.v ? 1 : 0 });
      if (q.cap === 'b') r += q.v ? ln(X + .1 * z, y - .8 * z, X + .8 * z, y - .8 * z, c, o.b ? 1.4 : 1.1) : ln(X + .03 * z, y - .58 * z, X + .5 * z, y - .58 * z, c, o.b ? 1.4 : 1.1);
      if (q.cap === 'h') r += pa('M' + r1(X + .12 * z) + ' ' + r1(y - .56 * z) + 'l' + r1(.17 * z) + ' ' + r1(-.16 * z) + 'l' + r1(.17 * z) + ' ' + r1(.16 * z), 'none', c, o.b ? 1.4 : 1.1);
      X += q.w * z - (q.v && A[i + 1] && /^[),]/.test(A[i + 1].s) ? .09 * z : 0);
    });
    return r;
  }
  /* 우리말과 지붕이 있는 글자·σ/√n 이 섞인 한 줄 */
  function wmp(s, z) { return String(s).split(/([가-힣][가-힣 ·‘’]*)/).filter(function (q) { return q.trim(); }).map(function (q) { var k = /[가-힣]/.test(q), t = q.trim(), g = .27 * z; return { k: k, s: t, l: /^ /.test(q) ? g : 0, w: (/^ /.test(q) ? g : 0) + (/ $/.test(q) ? g : 0) + (k ? K.tw(t, z) : pXw(t, z + 1)) }; }); }
  function wm(x, y, s, o) {
    o = o || {}; var z = o.z || 13, P = wmp(s, z), w = P.reduce(function (a, e) { return a + e.w; }, 0), X = o.a === 's' ? x : o.a === 'e' ? x - w : x - w / 2, r = '';
    P.forEach(function (e) { r += e.k ? tx0(X + e.l, y, e.s, { z: z, a: 's', c: o.c, n: o.n }) : pX(X + e.l, y, e.s, { z: z + 1, a: 's', c: o.c, b: !o.n }); X += e.w; });
    return r;
  }
  function wr(x, y, s, o) {   // 글·분수·기호를 가려 쓴다
    s = String(s); var sp = /[\u0304\u0302]|\/√|\/n/.test(s);
    return /[가-힣]/.test(s) ? (sp ? wm : tx)(x, y, s, o) : !sp && /^[−+]?[^ ()]+\/[^ ()]+$/.test(s) ? K.val(x, y, s, o) : pX(x, y, s, o);
  }
  /* 표준정규분포에서 0 부터 z 까지의 넓이(근삿값). 히스토그램의 막대 높이에만 쓴다 */
  function phi(z) { var t = 1 / (1 + .3275911 * Math.abs(z) / Math.SQRT2), e = 1 - t * (.254829592 + t * (-.284496736 + t * (1.421413741 + t * (-1.453152027 + t * 1.061405429)))) * Math.exp(-z * z / 2); return (z < 0 ? -e : e) / 2; }
  function xnm(s, y) { return /[\u0304\u0302]/.test(s) ? pX(292, y, s, { z: 14.5 }) : mt(293, y, s, { z: 14.5 }); }   // 가로축의 이름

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
    s += rc(56, y0, 58, H, fW, INK, 1.4, 28) + rc(186, y0, 58, H, fW, INK, 1.4, 28) + mt(85, 17, 'X', { z: 16, it: 1 }) + mt(215, 17, o.yn || 'Y', { z: 16, it: 1 });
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
    { id: 'num', n: '자연수와 신호 만들기', s: '조건이 걸린 자리부터 채운다', ty: ['zero', 'incl', 'signal'], chk: ['P1.zero'],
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
          steps: [[UP('이웃하는 두 a 를 한 묶음 A 로 본다. <span class="nbu">A, b, b, c 의</span> 4개를 나열한다.'), '두 a 는 같은 문자라서 묶음 안에서 자리를 바꾸어도 같은 나열이다. 그래서 2 를 곱하지 않는다.', ['p1tie']], [fr('4!', '2!') + ' = 12', 'b 가 2개 있으므로 2! 로 나눈다.']], a: '12' },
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
          steps: [['1, 3, 5 의 순서가 정해져 있다.', '짝수 2, 4, 6 에는 조건이 없다.'], [UP('1, 3, 5 를 모두 X 로 바꾸어 <span class="nbu">X, X, X, 2, 4, 6 을</span> 나열한다.'), UP('왼쪽의 X 부터 1, 3, 5 를 차례로 넣는다.'), ['p1order', { top: ['X', '4', 'X', '2', '6', 'X'], bot: ['1', '4', '3', '2', '6', '5'], note: '왼쪽의 X 부터 1, 3, 5 를 차례로 넣는다' }]], [J(fr('6!', '3!') + ' =', '6 × 5 × 4 =', '120'), UP('X 가 3개 있고 서로 같은 문자이므로 3! 로 나눈다.')]], a: '120' },
        { k: 'walk', h: '정해진 순서가 2묶음일 때', q: '6개의 숫자 1, 2, 3, 4, 5, 6 을 모두 일렬로 나열할 때, 홀수는 작은 수부터 크기 순서로, 짝수는 큰 수부터 크기 순서로 나열되는 경우의 수는?',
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
    { id: 'hcomb', n: '중복조합', s: '○ 와 칸막이를 늘어놓는다', ty: ['fruit', 'two'], chk: ['P1.fruit'],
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
          t: ['연필 한 자루마다 받을 학생을 고른다고 본다. 학생 3명 가운데 중복을 허용하여 5번 고르는 것이다. 연필이 서로 같으므로 고른 순서는 없다. ' + cn(3, 5, 'H') + ' = 21가지다.', '세 학생이 받는 자루 수를 x, y, z 라 하면 x + y + z = 5 다. 이 방정식의 음이 아닌 정수인 해의 개수도 같은 수다.'] },
        { k: 'walk', h: '모두 적어도 하나씩 받을 때', q: '같은 종류의 공책 7권을 3명의 학생에게 남김없이 나누어 줄 때, 모든 학생이 적어도 한 권씩 받는 경우의 수는?',
          steps: [['먼저 3명에게 한 권씩 나누어 준다.', '7권 가운데 3권을 쓰고 4권이 남는다. 공책이 서로 같으므로 먼저 주는 방법은 1가지다.'], ['남은 4권을 3명에게 나누어 준다.', '이제는 더 받지 못하는 학생이 있어도 된다. 그림에서 초록색이 먼저 준 1권씩이다.', ['p1bars', { seq: 'ooo|o|ooo', lab: ['3권', '1권', '3권'], pre: 1 }]], [J(Hn(3, 4) + ' =', Cn(6, 4) + ' =', Cn(6, 2) + ' =', '15'), '서로 다른 3개에서 중복을 허용하여 4개를 택하는 중복조합이다.']], a: '15' },
        { k: 'walk', h: '2종류를 나누어 줄 때', q: '같은 종류의 연필 4자루와 같은 종류의 지우개 2개를 3명의 학생에게 남김없이 나누어 주는 경우의 수는? ' + NB('(단, 아무것도') + ' 받지 못하는 학생이 있을 수 있다.)',
          steps: [['연필 4자루를 나누어 주는 경우의 수는 ' + NB(Hn(3, 4) + ' = ' + Cn(6, 2) + ' = 15'), '학생 3명에서 중복을 허용하여 4번 택한다.'], ['지우개 2개를 나누어 주는 경우의 수는 ' + NB(Hn(3, 2) + ' = ' + Cn(4, 2) + ' = 6'), '학생 3명에서 중복을 허용하여 2번 택한다.', ['stack', [['p1bars', { seq: 'oo|o|o', lab: ['2', '1', '1'], nm: '연필 4자루를 나누어 준 한 경우' }], ['p1bars', { seq: '|oo|', lab: ['', '2', ''], nm: '지우개 2개를 나누어 준 한 경우' }]]]], ['15 × 6 = 90', '연필을 나누어 준 방법 하나마다 지우개를 나누어 주는 방법이 6가지씩이다.']], a: '90' },
        { k: 'trap', h: 'n 과 r 을 뒤바꾸는 실수', q: '같은 연필 5자루를 가, 나, 다 세 학생에게 남김없이 나누어 주는 경우의 수는? <span class="nbu">(단, 한 자루도</span> 받지 못하는 학생이 있어도 된다.)',
          f: ['p1bars', { seq: 'oo|o|oo', lab: ['가 2', '나 1', '다 2'] }],
          bad: '5자루를 3명에게 나누어 주므로 ' + cn(5, 3, 'H') + ' 이다.', good: '칸을 이루는 것은 학생 3명이고, ' + O + '\u00A0는 연필 5자루다. ' + cn(3, 5, 'H') + ' = ' + cn(7, 2, 'C') + ' = 21 이다.',
          t: ['칸막이로 나뉘는 칸의 수가 n, ' + O + '\u00A0의 수가 r 이다. 그림을 먼저 그리면 헷갈리지 않는다.'] }
      ] },
    // ───────── 10. 방정식의 정수 해 ─────────
    { id: 'eqn', n: '방정식의 정수인 해의 개수', s: '모든 문자를 0 이상으로 맞춘다', ty: ['eqn', 'oddeq'], chk: ['P1.eqn'],
      gist: { f: ['p1bars', { seq: 'oo|ooo|o', lab: ['x = 2', 'y = 3', 'z = 1'] }], box: ['자연수 r 에 대하여 방정식 x + y + z = r 의', '음이 아닌 정수인 해의 개수는 ' + NB(Hn(3, 'r')), '자연수인 해의 개수는 ' + NB(Hn(3, 'r − 3') + ' ' + NB('(단, r ≥ 3)'))],
        t: ['해 하나는 ' + NB(O + ' r개를') + ' 3칸에 나눈 모습 하나와 같다. 그림은 x + y + z = 6 의 해 (2, 3, 1) 이다.', '자연수인 해처럼 적어도 얼마씩 있어야 하면, 그만큼을 먼저 나누어 주고 남은 것으로 센다.'] },
      cards: [
        { k: 'hook', h: '해 하나가 줄 하나', f: ['p1bars', { set: [{ seq: 'oo|oo|o', lab: ['x = 2', 'y = 2', 'z = 1'] }, { seq: 'ooo||oo', lab: ['x = 3', '', 'z = 2'] }, { seq: '||ooooo', lab: ['', '', 'z = 5'] }, { seq: 'o|oooo|', lab: ['x = 1', 'y = 4', ''] }] }], ctl: { k: 'tabs', o: ['(2, 2, 1)', '(3, 0, 2)', '(0, 0, 5)', '(1, 4, 0)'], v: 0 },
          t0: ['방정식 x + y + z = 5 의 음이 아닌 정수인 해를 ' + NB(O + ' 와') + ' 칸막이로 나타내 본다.'],
          cap: function (v) { return ['2 + 2 + 1 = 5 이다.', '3 + 0 + 2 = 5 이다. 칸막이 사이가 비면 y = 0 이다.', '0 + 0 + 5 = 5 이다. 칸막이가 맨 앞에 붙어 있으면 x = 0, y = 0 이다.', '1 + 4 + 0 = 5 이다. 맨 뒤가 비면 z = 0 이다.'][v]; },
          t: [NB(O + ' 5개를') + ' x, y, z 의 3칸에 나누어 담으면 해가 하나 정해지고, 해가 하나 있으면 줄이 하나 정해진다. 그래서 해의 개수는 서로 다른 3개에서 중복을 허용하여 5개를 택하는 중복조합의 수와 같다.', [J(Hn(3, 5) + ' =', Cn(7, 5) + ' =', Cn(7, 2) + ' =', '21')]] },
        { k: 'rule', h: '음이 아닌 정수인 해와 자연수인 해', f: ['p1bars', { set: [{ seq: 'ooo||ooo', lab: ['x = 3', '', 'z = 3'] }, { seq: 'ooo|o|oo', lab: ['x = 3', 'y = 1', 'z = 2'], pre: 1 }] }], ctl: { k: 'tabs', o: ['음이 아닌 정수', '자연수'], v: 0 },
          cap: function (v) { return ['x + y + z = 6 의 해 (3, 0, 3) 이다. 빈칸이 있어도 된다.', 'x + y + z = 6 의 해 (3, 1, 2) 다. 초록색은 먼저 준 1개씩이다.'][v]; },
          box: ['자연수 r 에 대하여 방정식 x + y + z = r 의', '음이 아닌 정수인 해의 개수는 ' + NB(Hn(3, 'r')), '자연수인 해의 개수는 ' + NB(Hn(3, 'r − 3') + ' ' + NB('(단, r ≥ 3)'))],
          ex: ['x + y + z = 6 의 음이 아닌 정수인 해는 ' + NB(Hn(3, 6) + ' = ' + Cn(8, 2) + ' = 28') + ' 개', 'x + y + z = 6 의 자연수인 해는 ' + NB(Hn(3, 3) + ' = ' + Cn(5, 2) + ' = 10') + ' 개'],
          t: ['x, y, z 가 자연수이면 x = a + 1, y = b + 1, z = c + 1 로 놓을 수 있다. a, b, c 는 0 이상의 정수다.', ['(a + 1) + (b + 1) + (c + 1) = r', 'a + b + c = r − 3'], '그래서 자연수인 해의 개수는 a + b + c = r − 3 의 음이 아닌 정수인 해의 개수와 같다.', '문자가 4개이면 ' + Hn(4, 'r') + ' 처럼 앞의 수가 문자의 개수로 바뀐다.'] },
        { k: 'walk', h: '방정식의 해의 개수', q: '방정식 x + y + z = 6 을 만족시키는 음이 아닌 정수 x, y, z 의 모든 순서쌍 (x, y, z) 의 개수는?',
          steps: [['<span class="nbu">' + O + ' 6개를</span> x, y, z 의 3칸에 나누어 주는 것과 같다.', '서로 다른 3개에서 중복을 허용하여 6개를 택하는 중복조합이다. 그림은 해 (2, 3, 1) 이다.', ['p1bars', { seq: 'oo|ooo|o', lab: ['x = 2', 'y = 3', 'z = 1'] }]], [cn(3, 6, 'H') + ' = ' + cn(8, 6, 'C') + ' = ' + cn(8, 2, 'C'), ''], [fr('8 × 7', '2 × 1') + ' = 28', '']], a: '28' },
        { k: 'walk', h: '적어도 하나씩이면 먼저 준다', q: '방정식 x + y + z = 6 을 만족시키는 자연수 x, y, z 의 모든 순서쌍 (x, y, z) 의 개수는?',
          steps: [['자연수이므로 x, y, z 는 모두 1 이상이다. 먼저 1씩 나누어 준다.', '6개 가운데 3개를 쓰고 3개가 남는다.'], ['남은 3개를 3칸에 나누어 준다. ' + cn(3, 3, 'H') + ' = ' + cn(5, 3, 'C') + ' = ' + cn(5, 2, 'C'), '이제는 더 받지 못하는 칸이 있어도 된다. 그림에서 초록색이 먼저 준 1개씩이고, 해 (3, 1, 2) 를 나타낸다.', ['p1bars', { seq: 'ooo|o|oo', lab: ['x = 3', 'y = 1', 'z = 2'], pre: 1 }]], [fr('5 × 4', '2 × 1') + ' = 10', '']], a: '10' },
        { k: 'walk', h: '문자마다 조건이 다를 때', q: '방정식 x + y + z = 8 을 만족시키는 정수 x, y, z 의 모든 순서쌍 (x, y, z) 의 개수는? (단, x ≥ 2, y ≥ 1, z ≥ 0)',
          steps: [['x = a + 2, y = b + 1 로 놓으면 a ≥ 0, b ≥ 0', '세 문자가 모두 0 이상이 되도록 바꾼다.'], ['(a + 2) + (b + 1) + z = 8 에서 a + b + z = 5', '먼저 x 에 2개, y 에 1개를 주고 5개가 남은 것과 같다. 그림은 해 (3, 2, 3) 이다.', ['p1bars', { seq: 'ooo|oo|ooo', lab: ['x = 3', 'y = 2', 'z = 3'], pre: [2, 1, 0] }]], [J(Hn(3, 5) + ' =', Cn(7, 2) + ' =', '21'), 'a, b, z 가 음이 아닌 정수인 해의 개수다.']], a: '21' },
        { k: 'walk', h: '홀수인 해', q: '방정식 x + y + z = 13 을 만족시키는 홀수인 자연수 x, y, z 의 모든 순서쌍 (x, y, z) 의 개수는?',
          steps: [['x = 2a + 1, y = 2b + 1, z = 2c + 1<br>' + NB('(단, a, b, c 는 음이 아닌 정수)'), '홀수인 자연수는 1 에 2 를 몇 번 더한 수다. 그림은 해 (5, 1, 7) 이다.', ['p1odd', { a: [2, 0, 3], nm: ['x', 'y', 'z'] }]], ['2(a + b + c) + 3 = 13 에서 a + b + c = 5', '2개씩 묶은 것 5개를 3칸에 나누어 주는 것과 같다.'], [J(Hn(3, 5) + ' =', Cn(7, 2) + ' =', '21'), '']], a: '21' },
        { k: 'walk', h: '크기에 위쪽 한계가 있을 때', q: '방정식 x + y + z = 6 을 만족시키는 3 이하의 음이 아닌 정수 x, y, z 의 모든 순서쌍 (x, y, z) 의 개수는?',
          steps: [['한계가 없을 때 음이 아닌 정수인 해는 ' + NB(Hn(3, 6) + ' = ' + Cn(8, 2) + ' = 28') + ' 개다.', '여기에서 4 이상인 문자가 있는 해를 뺀다.'], ['x ≥ 4 인 해는 x = a + 4 로 놓으면 a + y + z = 2 이므로 ' + NB(Hn(3, 2) + ' = 6') + ' 개다.', 'y ≥ 4 인 해, z ≥ 4 인 해도 각각 6개다.'], ['두 문자가 함께 4 이상일 수는 없으므로 빼야 할 해는 3 × 6 = 18개다.', '두 문자가 4 이상이면 합이 8 이상이 되어 6 이 될 수 없다. 그래서 세 경우는 서로 겹치지 않는다.'], ['28 − 18 = 10', '', ['p1part', { tot: '음이 아닌 정수인 해 28개', seg: [[10, '10', '모두 3 이하', 'a'], [18, '18', '4 이상인 문자가 있음', 'x']] }]]], a: '10' },
        { k: 'walk', h: '전개식의 서로 다른 항', q: '다항식 (x + y + z)<sup>4</sup> 을 전개할 때 생기는 서로 다른 항의 개수는?',
          steps: [['(x + y + z)<sup>4</sup> 을 전개하면 4개의 괄호에서 x, y, z 가운데 하나씩 택해 곱한 항이 생긴다.', '항은 모두 4차이고, 문자를 택한 순서가 달라도 곱은 같다.'], ['서로 다른 3개의 문자에서 중복을 허용하여 4개를 택하는 중복조합이다.', '그림은 x 를 2번, y 를 1번, z 를 1번 택한 x<sup>2</sup>yz 다.', ['p1bars', { seq: 'oo|o|o', lab: ['x^2', 'y', 'z'] }]], [J(Hn(3, 4) + ' =', Cn(6, 2) + ' =', '15'), 'x, y, z 의 지수를 차례로 a, b, c 라 하면 방정식 a + b + c = 4 의 음이 아닌 정수인 해의 개수와도 같다.']], a: '15' },
        { k: 'trap', h: '자연수인 해에 0 을 넣는 실수', q: '방정식 x + y + z = 5 를 만족시키는 자연수 x, y, z 의 모든 순서쌍 (x, y, z) 의 개수는?', f: ['p1bars', { seq: 'oo|o|oo', lab: ['x = 2', 'y = 1', 'z = 2'], pre: 1 }],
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
          t: ['등호가 없으면 같은 값을 2번 쓸 수 없으므로 서로 다른 r개를 고른다. 등호가 있으면 같은 값을 다시 골라도 된다.', '작은 것부터가 아니라 f(1) &gt; f(2) &gt; f(3) 처럼 큰 것부터 놓을 때도 놓는 방법은 1가지이므로 개수는 같다.'] },
        { k: 'walk', h: '고르면 줄이 정해질 때', q: '집합 X = {1, 2, 3} 에서 집합 Y = {1, 2, 3, 4} 로의 함수 f 중에서 f(1) ≤ f(2) ≤ f(3) 을 만족시키는 함수의 개수는?',
          steps: [['Y 에서 수 3개를 고르면 작은 것부터 차례로 f(1), f(2), f(3) 이 된다.', '크기 순서가 정해져 있어서, 고르기만 하면 대응이 정해진다. 그림은 2, 2, 4 를 고른 경우다.', ['p1mono']], ['등호가 있으므로 같은 수를 다시 골라도 된다. ' + cn(4, 3, 'H'), '등호가 없는 f(1) &lt; f(2) &lt; f(3) 이면 서로 다른 3개를 고르는 ' + cn(4, 3, 'C') + ' 이다.'], [cn(4, 3, 'H') + ' = ' + cn(6, 3, 'C') + ' = 20', '']], a: '20' },
        { k: 'walk', h: '등호가 없을 때', q: '집합 X = {1, 2, 3, 4} 에서 집합 <span class="nbu">Y = {1, 2, 3, 4, 5, 6} 으로의</span> 함수 f 중에서 ' + NB('f(1) &lt; f(2) &lt; f(3) &lt; f(4) 를') + ' 만족시키는 함수의 개수는?',
          steps: [['Y 에서 서로 다른 수 4개를 고르면 작은 것부터 차례로 f(1), f(2), f(3), f(4) 가 된다.', '등호가 없으므로 같은 수를 다시 고를 수 없다. 그림은 1, 2, 4, 6 을 고른 경우다.', ['p1mono', { pk: ['1', '2', '4', '6'], op: ['<', '<', '<'] }]], [J(Cn(6, 4) + ' =', Cn(6, 2) + ' =', '15'), '서로 다른 6개에서 4개를 택하는 조합이다.']], a: '15' },
        { k: 'walk', h: '등호가 섞여 있을 때', q: '한 개의 주사위를 3번 던져 나온 눈의 수를 차례로 a, b, c 라 할 때, ' + NB('a ≤ b &lt; c 를') + ' 만족시키는 순서쌍 (a, b, c) 의 개수는?',
          steps: [[NB('b &lt; c 는') + ' b ≤ c − 1 과 같다.', 'b, c 가 정수이기 때문이다. 이렇게 하면 부등호가 모두 ≤ 로 바뀐다.'], ['c − 1 = d 라 하면 1 ≤ a ≤ b ≤ d ≤ 5', 'c 가 6 이하이므로 d 는 5 이하다. 그림은 2, 2, 4 를 골라 c = 5 가 된 경우다.', ['p1mono', { pk: ['2', '2', '4'], op: ['≤', '≤'], nm: ['a', 'b', 'd'], note: 'd = 4 이면 c = 5 다' }]], ['1, 2, 3, 4, 5 에서 중복을 허용하여 3개를 택하면 순서쌍이 하나 정해진다.', ''], [J(Hn(5, 3) + ' =', Cn(7, 3) + ' =', '35'), '']], a: '35' },
        { k: 'walk', h: '차가 2 이상이어야 할 때', q: NB('a + 2 ≤ b,') + ' ' + NB('b + 2 ≤ c,') + ' ' + NB('c ≤ 9 를') + ' 모두 만족시키는 음이 아닌 정수 a, b, c 의 모든 순서쌍 (a, b, c) 의 개수는?',
          steps: [['b − 2 = p, c − 4 = q 라 하면 a ≤ p ≤ q', 'a + 2 ≤ b 는 a ≤ b − 2 이다. b + 2 ≤ c 는 양변에서 4 를 빼면 b − 2 ≤ c − 4 이다. 벌어져야 하는 만큼을 미리 빼 두면 크기 순서만 남는다.'], ['c ≤ 9 이므로 0 ≤ a ≤ p ≤ q ≤ 5', 'q = c − 4 이므로 q 는 5 이하다. 그림은 1, 1, 3 을 골라 (a, b, c) = (1, 3, 7) 이 된 경우다.', ['p1mono', { pk: ['1', '1', '3'], op: ['≤', '≤'], nm: ['a', 'p', 'q'], note: 'p = 1 이면 b = 3, q = 3 이면 c = 7 이다' }]], ['0, 1, 2, 3, 4, 5 에서 중복을 허용하여 3개를 택하면 순서쌍이 하나 정해진다.', 'a, p, q 가 정해지면 b = p + 2, c = q + 4 도 하나로 정해진다.'], [J(Hn(6, 3) + ' =', Cn(8, 3) + ' =', '56'), '']], a: '56' },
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
    { id: 'binom', n: '이항정리', s: '거듭제곱을 한 번에 전개하는 식', ty: ['rem'], chk: ['P2.xy'],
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
          t: ['이것을 <b>이항정리</b>라고 한다. 각 항의 계수 ' + NB(Cn('n', 0) + ', ' + Cn('n', 1) + ', …, ' + Cn('n', 'n') + ' 을') + ' <b>이항계수</b>라 하고, ' + NB(GT0 + ' 을') + ' 전개식의 <b>일반항</b>이라고 한다.', '둘째 식의 Σ 는 합의 기호이고 시그마라고 읽는다. r 에 0, 1, 2, …, n 을 차례로 넣어 얻은 항을 모두 더한다는 뜻이므로 첫째 식과 같다.', 'a ≠ 0, b ≠ 0 일 때 a<sup>0</sup> = 1, b<sup>0</sup> = 1 이므로 첫 항은 ' + NB(sp('a', 'n')) + ', 마지막 항은 ' + NB(sp('b', 'n') + ' 이다.'), 'r 이 0 부터 n 까지 바뀌므로 항은 모두 (n + 1)개다.'] },
        { k: 'walk', h: '이항정리로 전개하기', q: '이항정리를 이용하여 (x − 2)<sup>4</sup> 을 전개하시오.',
          steps: [['(x − 2)<sup>4</sup> 을 ' + NB('{x + (−2)}<sup>4</sup> 으로') + ' 본다.', '뺄셈은 음수를 더한 것으로 고친다. a 자리에 x, b 자리에 −2 가 온다.'], ['일반항은 ' + NB(Cn(4, 'r') + sp('x', '4 − r') + sp('(−2)', 'r')), 'r 에 0, 1, 2, 3, 4 를 넣는다.', ['p2tab', { hw: 62, rows: [{ h: 'r', c: ['0', '1', '2', '3', '4'] }, { h: '_4C_r', c: ['1', '4', '6', '4', '1'] }, { h: 'x^{4−r}', c: ['x^4', 'x^3', 'x^2', 'x', '1'] }, { h: '(−2)^r', c: ['1', '−2', '4', '−8', '16'] }, { h: '항', c: ['x^4', '−8x^3', '24x^2', '−32x', '16'], b: 1, z: 13.5 }] }]], ['다섯 항을 모두 더한다.', 'r 이 홀수인 항에만 − 가 붙는다.']], a: 'x<sup>4</sup> − 8x<sup>3</sup> + 24x<sup>2</sup> − 32x + 16' },
        { k: 'walk', h: '큰 수를 나눈 나머지', q: '11<sup>10</sup> 을 100 으로 나누었을 때의 나머지는?',
          steps: [['11 = 1 + 10 이므로 ' + NB('11<sup>10</sup> = (1 + 10)<sup>10</sup>'), '100 = 10<sup>2</sup> 과 관계있는 10 이 나오도록 나눈다.'], ['이항정리로 전개하면 ' + J('(1 + 10)<sup>10</sup> =', Cn(10, 0) + ' + ' + Cn(10, 1) + ' × 10 +', Cn(10, 2) + ' × 10<sup>2</sup> + … + ' + Cn(10, 10) + ' × 10<sup>10</sup>'), Cn(10, 2) + ' × 10<sup>2</sup> 부터는 모두 10<sup>2</sup> 이 곱해져 있어 100 의 배수다.', ['p2seg', { c: [['1', 'c', 34], ['10 × 10', 'c', 64], ['_{10}C_2 × 10^2', 'a', 92], ['…', 'a', 40]], br: [2, 3, '모두 100 의 배수'] }]], ['앞의 두 항의 합은 1 + 100 = 101', '101 을 100 으로 나눈 나머지가 구하는 나머지다.'], ['101 = 100 × 1 + 1', '']], a: '1' },
        { k: 'trap', h: '몇 번째 항인지 세는 실수', q: '(x + 1)<sup>6</sup> 의 전개식을 x 의 차수가 높은 것부터 차례로 쓸 때, 3번째 항의 계수는?', f: ['p2tab', { hw: 50, rows: [{ h: '차례', c: ['1', '2', '3', '4', '5', '6', '7'] }, { h: 'r', c: ['0', '1', '2', '3', '4', '5', '6'] }, { h: '항', c: ['x^6', '6x^5', '15x^4', '20x^3', '15x^2', '6x', '1'], z: 13 }], hot: 2 }],
          bad: '3번째이므로 r = 3 이다. ' + NB(Cn(6, 3) + ' = 20') + ' 이다.', good: '첫 항이 r = 0 이므로 3번째 항은 r = 2 다. ' + NB(Cn(6, 2) + ' = 15') + ' 다.',
          t: [NB(GT0 + ' 은') + ' 앞에서부터 (r + 1)번째 항이다.'] }
      ] },
    { id: 'coef', n: '특정한 항의 계수', s: '일반항을 쓰고 지수를 맞춘다', ty: ['coef', 'xy', 'ax', 'afind'], chk: ['P2.coef', 'P2.ax'],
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
    { id: 'pascal', n: '파스칼의 삼각형', s: '이웃하는 두 수의 합은 아래쪽 중앙의 수', ty: ['pas'], chk: ['P2.pas'],
      gist: { f: ['p2pas', { to: 5, hot: [[4, 1, 'a'], [4, 2, 'a'], [5, 2, 'c']], par: [[5, 2]], lab: 1 }], box: ['1 ≤ r &lt; n 인 두 자연수 n, r 에 대하여', NB(Cn('n − 1', 'r − 1') + ' + ' + Cn('n − 1', 'r') + ' = ' + Cn('n', 'r'))],
        t: ['파스칼의 삼각형에서 이웃하는 두 수의 합은 그 두 수의 아래쪽 중앙에 있는 수와 같다.', '그림에서 ' + NB(Cn(4, 1) + ' + ' + Cn(4, 2) + ' = 4 + 6 = 10 = ' + Cn(5, 2)) + ' 다.'] },
      cards: [
        { k: 'hook', h: '한 단계씩 채우기', t0: [NB(AB('n') + ' 의') + ' 전개식의 이항계수를 n = 1 부터 차례로 배열한다. 새 단계의 수는 바로 위 단계의 이웃하는 두 수를 더한 것이다.'],
          f: ['p2pas', { to: 6, step: 1, lab: 1 }], ctl: { k: 'step', min: 1, max: 6, v: 1, dn: '◀ 앞 단계', up: '다음 단계 ▶', lab: function (v) { return 'n = ' + v; } },
          cap: function (v) { return ['a + b 의 계수는 1, 1 이다.', '1 + 1 = 2 이고 양 끝은 1 이다.', '1 + 2 = 3, 2 + 1 = 3 이고 양 끝은 1 이다.', '1 + 3 = 4, 3 + 3 = 6, 3 + 1 = 4 이고 양 끝은 1 이다.', '1 + 4 = 5, 4 + 6 = 10, 6 + 4 = 10, 4 + 1 = 5 이고 양 끝은 1 이다.', '1 + 5 = 6, 5 + 10 = 15, 10 + 10 = 20 이고, 나머지는 좌우 대칭이다.'][v - 1]; },
          t: ['이렇게 이항계수를 차례로 배열한 것을 <b>파스칼의 삼각형</b>이라고 한다.', '맨 위에 ' + NB(Cn(0, 0) + ' = 1 을') + ' 더 적기도 한다.'] },
        { k: 'rule', h: '파스칼의 삼각형의 성질', f: ['p2pas', { to: 5, form: 'v', hot: [[4, 1, 'a'], [4, 2, 'a'], [5, 2, 'c']], par: [[5, 2]] }], ctl: { k: 'tabs', o: ['수로 보기', '조합으로 보기'], v: 0 }, cap: function (v) { return [NB('4 + 6 = 10') + ' 이다.', NB(Cn(4, 1) + ' + ' + Cn(4, 2) + ' = ' + Cn(5, 2)) + ' 다.'][v]; },
          box: [NO('①') + '각 단계에서 양 끝의 수는 1 이다.<br>' + NB(Cn('n', 0) + ' = ' + Cn('n', 'n') + ' = 1'), NO('②') + '각 단계의 수의 배열은 좌우 대칭이다.<br>' + NB(Cn('n', 'r') + ' = ' + Cn('n', 'n − r')) + ' ' + NB('(단, 0 ≤ r ≤ n)'), NO('③') + '각 단계에서 이웃하는 두 수의 합은 그 두 수의 아래쪽 중앙에 있는 수와 같다.<br>' + NB(Cn('n − 1', 'r − 1') + ' + ' + Cn('n − 1', 'r') + ' = ' + Cn('n', 'r')) + ' ' + NB('(단, 1 ≤ r &lt; n)')],
          ex: [NB(Cn(4, 1) + ' + ' + Cn(4, 2) + ' = 4 + 6 = 10 = ' + Cn(5, 2))],
          t: ['n번째 단계의 수는 왼쪽부터 차례로 ' + NB(Cn('n', 0) + ', ' + Cn('n', 1) + ', …, ' + Cn('n', 'n')) + ' 이다.'] },
        { k: 'see', h: '왜 더하면 되는가', f: ['p2who'], cap: '가, 나, 다, 라, 마 5명 가운데 2명을 뽑는 방법을 가를 뽑는지에 따라 나누었다.',
          t: ['가를 뽑으면 남은 4명에서 1명을 더 뽑는다. ' + NB(Cn(4, 1) + ' = 4가지다.'), '가를 뽑지 않으면 남은 4명에서 2명을 뽑는다. ' + NB(Cn(4, 2) + ' = 6가지다.'), '두 경우는 동시에 일어나지 않으므로 더하면 5명에서 2명을 뽑는 방법의 수가 된다.', [NB(Cn(4, 1) + ' + ' + Cn(4, 2) + ' = ' + Cn(5, 2))]] },
        { k: 'walk', h: '두 조합을 하나로', q: Cn(7, 3) + ' + ' + Cn(7, 4) + ' = ' + Cn('n', 4) + ' 를 만족시키는 자연수 n 의 값은?',
          steps: [['n = 7 인 단계에서 ' + NB(Cn(7, 3)) + ' 과 ' + NB(Cn(7, 4)) + ' 는 이웃하는 두 수다.', '뒤의 첨자가 3 과 4 로 이어진다.', ['p2tri', { a: '_7C_3 = 35', b: '_7C_4 = 35', c: '_8C_4 = 70' }]], ['이웃하는 두 수의 합은 그 두 수의 아래쪽 중앙에 있는 수와 같으므로 ' + NB(Cn(7, 3) + ' + ' + Cn(7, 4) + ' = ' + Cn(8, 4)), '앞의 첨자는 1 커지고, 뒤의 첨자는 둘 가운데 큰 쪽이다.'], ['n = 8', '']], a: '8' },
        { k: 'walk', h: '파스칼의 삼각형으로 전개하기', q: '파스칼의 삼각형을 이용하여 (x − 1)<sup>5</sup> 을 전개하시오.',
          steps: [['n = 5 인 단계의 수는 1, 5, 10, 10, 5, 1', '위 단계 1, 4, 6, 4, 1 에서 이웃하는 두 수를 더한다.', ['p2pas', { from: 3, to: 5, hot: [[5, 0, 'c'], [5, 1, 'c'], [5, 2, 'c'], [5, 3, 'c'], [5, 4, 'c'], [5, 5, 'c']], par: [[5, 1], [5, 2], [5, 3], [5, 4]], lab: 1 }]], ['b 자리에 −1 이 오므로 + 와 − 가 번갈아 나온다.', NB('(−1)<sup>r</sup> 은') + ' r 이 0 또는 짝수이면 1, 홀수이면 −1 이다.'], ['x 의 지수를 5 부터 1 씩 줄여 가며 쓴다.', '']], a: 'x<sup>5</sup> − 5x<sup>4</sup> + 10x<sup>3</sup> − 10x<sup>2</sup> + 5x − 1' },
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
          steps: [[NB(Cn(2, 2) + ' = 1 = ' + Cn(3, 3)) + ' 이므로 첫 항을 ' + NB(Cn(3, 3) + ' 으로') + ' 바꾼다.', '바로 옆의 ' + NB(Cn(3, 2) + ' 와') + ' 이웃하게 만든다.', ['p2pas', { from: 2, to: 4, form: 1, hot: [[2, 2, 'x'], [3, 2, 'a'], [3, 3, 'a'], [4, 3, 'c']], par: [[4, 3]] }]], [NB(Cn(3, 3) + ' + ' + Cn(3, 2) + ' = ' + Cn(4, 3)), '이웃하는 두 수의 합은 그 두 수의 아래쪽 중앙에 있는 수와 같다.'], [NB(Cn(4, 3) + ' + ' + Cn(4, 2) + ' = ' + Cn(5, 3)), '같은 일을 되풀이한다.'], [J(Cn(5, 3) + ' + ' + Cn(5, 2) + ' =', Cn(6, 3) + ' =', '20'), '', ['p2pas', { from: 2, to: 6, form: 1, dx: 42, band: [[2, 2], [3, 2], [4, 2], [5, 2]], end: [6, 3] }]]], a: '20' },
        { k: 'walk', h: '두 첨자가 함께 커질 때', q: Cn(2, 0) + ' + ' + Cn(3, 1) + ' + ' + Cn(4, 2) + ' + ' + Cn(5, 3) + ' 의 값은?',
          steps: [['두 첨자의 차가 언제나 2 다.', '이 네 수도 비스듬히 이어져 있다. 이번에는 왼쪽 끝에서 오른쪽 아래로 내려간다.', ['p2pas', { from: 1, to: 6, band: [[2, 0], [3, 1], [4, 2], [5, 3]] }]], [NB(Cn('n', 'r') + ' = ' + Cn('n', 'n − r') + ' 을') + ' 써서 ' + NB(Cn(2, 2) + ' + ' + Cn(3, 2) + ' + ' + Cn(4, 2) + ' + ' + Cn(5, 2)) + ' 로 고친다.', '좌우 대칭이므로 값은 그대로다.'], [J(Cn(6, 3) + ' =', '20'), '뒤의 첨자가 모두 2 이고 ' + NB(Cn(2, 2) + ' 부터') + ' 이어진 합이다.']], a: '20' },
        { k: 'walk', h: '전개식을 이어 더할 때', q: '(1 + x)<sup>2</sup> + (1 + x)<sup>3</sup> + (1 + x)<sup>4</sup> + (1 + x)<sup>5</sup> + (1 + x)<sup>6</sup> 의 전개식에서 x<sup>2</sup> 의 계수는?',
          steps: [[NB(X1('k') + ' 의') + ' 전개식에서 x<sup>2</sup> 의 계수는 ' + NB(Cn('k', 2) + ' 다.') + ' ' + NB('(단, k ≥ 2)'), '식마다 x<sup>2</sup> 의 계수를 구해 더한다.'], ['구하는 계수는 ' + NB(Cn(2, 2) + ' + ' + Cn(3, 2) + ' + ' + Cn(4, 2) + ' + ' + Cn(5, 2) + ' + ' + Cn(6, 2)), '', ['p2pas', { from: 2, to: 6, form: 1, dx: 42, band: [[2, 2], [3, 2], [4, 2], [5, 2], [6, 2]] }]], [J(Cn(7, 3) + ' =', '35'), '뒤의 첨자가 모두 2 이고 ' + NB(Cn(2, 2) + ' 부터') + ' 이어진 합이다.']], a: '35' },
        { k: 'trap', h: '중간부터 더한 합', q: Cn(4, 2) + ' + ' + Cn(5, 2) + ' + ' + Cn(6, 2) + ' 의 값은?', f: ['p2pas', { from: 2, to: 7, hot: [[2, 2, 'b'], [3, 2, 'b']], band: [[4, 2], [5, 2], [6, 2]], end: [7, 3] }], cap: '1 과 3 이 빠져 있다.',
          bad: NB(Cn(7, 3) + ' = 35') + ' 다.', good: '35 에서 빠진 ' + NB(Cn(2, 2) + ' + ' + Cn(3, 2) + ' = 1 + 3 = 4 를') + ' 빼야 한다. ' + NB('35 − 4 = 31') + ' 이다.',
          t: ['끝의 수 ' + NB(Cn('r', 'r') + ' 부터') + ' 시작하는 합인지 먼저 확인한다. ' + NB('6 + 10 + 15 = 31') + ' 로도 확인할 수 있다.'] }
      ] },
    { id: 'sumall', n: '이항계수를 모두 더하기', s: 'x 자리에 1 을 넣는다', ty: ['csum', 'sum1', 'atl'], chk: ['P2.csum', 'P2.sum1'],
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
            ['모든 결과를 담고 있어 반드시 일어나는 사건', 'S'], ['아무 결과도 담지 않아 절대로 일어나지 않는 사건', '∅']],
          t: ['사건은 집합이므로 집합의 기호를 그대로 쓴다. 사건 A 의 원소의 개수는 n(A) 로 쓴다.', '주사위 한 개를 던지는 시행에서 표본공간 ' + NB('S = {1, 2, 3, 4, 5, 6}') + ' 은 ' + NB('n(S) = 6') + ' 이고, 짝수의 눈이 나오는 사건 ' + NB('A = {2, 4, 6}') + ' 은 ' + NB('n(A) = 3') + ' 이다.',
            '이 시행에서 6 이하의 눈이 나오는 사건은 반드시 일어나므로 S 이고, 7 이상의 눈이 나오는 사건은 절대로 일어나지 않으므로 ∅ 이다.'] },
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
              ['<em>A 또는 B 가 일어나는 사건</em>을 A ∪ B 로 나타낸다. 짝수이거나 3 의 배수인 수를 모두 모은 것이다. 둘 다인 수도 들어간다.', '6 과 12 는 짝수이면서 3 의 배수이지만 한 번씩만 넣는다. 그래서 ' + NB('n(A ∪ B) = 8') + ' 이다.'],
              ['<em>A 와 B 가 동시에 일어나는 사건</em>을 A ∩ B 로 나타낸다. 짝수이면서 3 의 배수인 수, 곧 6 의 배수를 모은 것이다. ' + NB('n(A ∩ B) = 2') + ' 이다.']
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
    { id: 'math', n: '수학적 확률', s: '전체 가운데 몇 가지인가', ty: ['card', 'dice', 'diff', 'prod'], chk: ['P3.card', 'P3.dice'],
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
        { k: 'trap', h: '일어날 가능성이 같은가', q: '서로 다른 동전 2개를 동시에 던질 때, 앞면이 1개만 나올 확률은?',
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
    { id: 'rep', n: '중복이나 같은 것이 있을 때', s: '분모를 무엇으로 셀 것인가', ty: ['digit'], chk: [],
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
          t0: ['a, a, b 의 세 문자를 임의로 일렬로 나열하는 방법은 ' + NB(fr('3!', '2!') + ' = 3가지') + '다. 이 3가지를 분모로 써도 되는지, 두 문자 a 에 번호를 붙여 확인해 보자.'],
          f: ['p2group', { cols: [{ h: 'aab', it: ['a_1a_2b', 'a_2a_1b'], n: '2' }, { h: 'aba', it: ['a_1ba_2', 'a_2ba_1'], n: '2' }, { h: 'baa', it: ['ba_1a_2', 'ba_2a_1'], n: '2' }], w: 84, note: '번호를 떼면 2가지가 1가지로 묶인다' }],
          t: ['번호를 붙이면 세 문자가 모두 다르므로 나열하는 방법은 ' + NB('3! = 6가지') + '이고, 이 6가지는 가능성이 모두 같다.', '번호를 떼면 6가지가 ' + NB('aab, aba, baa') + ' 에 2가지씩 똑같이 나뉜다. 그러므로 3가지도 가능성이 모두 같고, 같은 것이 있는 순열의 수를 분모로 쓸 수 있다.'] },
        { k: 'walk', h: '양 끝에 같은 문자가 올 확률', q: '5개의 문자 a, a, a, b, c 를 임의로 일렬로 나열할 때, 양 끝에 모두 a 가 올 확률은?',
          steps: [[NB('n(S) = ' + fr('5!', '3!') + ' = 20'), '5개의 문자 가운데 a 가 3개다. 같은 것이 있는 순열의 수로 센다.'],
            ['가운데에는 a, b, c 가 온다', '세 문자 a 가운데 2개를 양 끝에 놓으면 a, b, c 가 하나씩 남는다.', ['p1line', { rows: [{ c: ['a', '', '', '', 'a'], hot: [0, 4] }] }]],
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
        { k: 'trap', h: '“모두 앞면”의 여사건', q: '서로 다른 동전 3개를 동시에 던질 때, “3개 모두 앞면이 나온다”의 여사건은 무엇인가?',
          f: ['p3list', { it: COIN3, cols: 4, w: 68, h: 32, r: 9.5, on: { 0: 'a', 1: 'c', 2: 'c', 3: 'c', 4: 'c', 5: 'c', 6: 'c', 7: 'c' }, leg: [[['a', '모두 앞면: 1가지'], ['c', '여사건: 7가지']]] }],
          bad: '모두 앞면의 반대는 모두 뒷면이다. 그래서 여사건은 “3개 모두 뒷면이 나온다”이다.',
          good: '여사건은 모두 앞면이 <em>아닌</em> 경우를 전부 모은 것이다. 뒷면이 1개라도 나오면 모두 앞면은 아니므로, 여사건은 “적어도 한 개는 뒷면이 나온다”이고 7가지다.',
          t: ['“모두 그렇다”의 여사건은 “적어도 하나는 그렇지 않다”이다. “적어도 하나는 그렇다”의 여사건은 “모두 그렇지 않다”이다.'] }
      ] },
    // ───────── 10. 적어도 하나일 확률 ─────────
    { id: 'least', n: '적어도 하나일 확률', s: '하나도 없는 쪽을 구해서 뺀다', ty: ['comp', 'least', 'colors'], chk: ['P3.comp', 'P3.least'],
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
          t0: ['서로 다른 동전 3개를 동시에 던질 때, 적어도 한 개는 앞면이 나올 확률을 구해 보자.'],
          f: F_COIN3,
          t: ['“적어도 한 개는 앞면”은 앞면이 1개인 경우, 2개인 경우, 3개인 경우를 모두 합한 것이다. 따로 세면 ' + NB('3 + 3 + 1 = 7가지') + '다.', '반대쪽은 “앞면이 하나도 없다”, 곧 “모두 뒷면”의 한 가지뿐이다. 이쪽을 ' + NB('세는 것이 쉽다.'), ['1 − ' + fr(1, 8) + ' = ' + fr(7, 8)],
            '“적어도”가 보이면 여사건부터 생각한다.'] },
        { k: 'rule', h: '적어도 하나일 확률',
          f: ['p3bar', LEAST32],
          box: ['“적어도 한 개”의 여사건은 “한 개도 없다”이므로', J('(적어도 한 개일 확률) =', '1 − (한 개도 없을 확률)')],
          ex: ['빨간 공 3개, 흰 공 2개에서 임의로 2개를 동시에 꺼낼 때', '(흰 공이 한 개도 없을 확률) = ' + fr(cn(3, 2), cn(5, 2)) + ' = ' + fr(3, 10), '(흰 공이 적어도 한 개일 확률) = 1 − ' + fr(3, 10) + ' = ' + fr(7, 10)],
          t: ['“적어도 한 개”는 한 개 이상이라는 말이다. 그림에서는 흰 공이 1개인 6가지와 2개인 1가지를 합한 것이다.', '한 개 이상인 경우는 여러 갈래로 나뉘지만, 한 개도 없는 경우는 한 갈래뿐이다. 그래서 여사건의 확률을 구해 1 에서 빼는 것이 빠르다.'] },
        { k: 'walk', h: '동전 여러 개', q: '서로 다른 동전 4개를 동시에 던질 때, 적어도 한 개는 앞면이 나올 확률은?',
          steps: [['n(S) = 2 × 2 × 2 × 2 = 16', '동전마다 앞면과 뒷면의 2가지가 있다.'], ['여사건은 “4개 모두 뒷면”', '“적어도 한 개는 앞면”의 반대쪽은 앞면이 하나도 없는 것이다.', ['p3pairs', { rows: [['적어도 한 개는 앞면', '4개 모두 뒷면']] }]],
            ['모두 뒷면일 확률은 ' + fr(1, 16), '16가지 가운데 (뒤, 뒤, 뒤, 뒤) 의 1가지다.'], ['1 − ' + fr(1, 16) + ' = ' + fr(15, 16), '1 에서 여사건의 확률을 뺀다.']], a: fr(15, 16) },
        { k: 'walk', h: '공 꺼내기와 “적어도”', q: '빨간 공 4개, 흰 공 2개가 들어 있는 주머니에서 임의로 3개의 공을 동시에 꺼낼 때, 흰 공이 적어도 한 개 나올 확률은?',
          steps: [['여사건은 “3개 모두 빨간 공”', '흰 공이 적어도 한 개 나오는 것의 반대쪽은 흰 공이 하나도 없는 것이다.', ['p3list', { it: [['r1'], ['r2'], ['r3'], ['r4'], ['w1'], ['w2']], cols: 6, w: 38, h: 34, r: 11, on: onOf([0, 1, 2, 3], 'b'), leg: [[['b', '여기에서만 3개를 꺼낸다']]] }]],
            [NB('n(S) = ' + cn(6, 3) + ' =') + ' ' + NB(fr('6 × 5 × 4', '3 × 2 × 1') + ' = 20'), '공 6개에서 3개를 꺼내는 조합의 수다.'],
            ['모두 빨간 공인 경우의 수는 ' + NB(cn(4, 3) + ' = 4'), '빨간 공 4개에서 3개를 꺼낸다.'],
            ['모두 빨간 공일 확률은 ' + NB(fr(4, 20) + ' = ' + fr(1, 5)), '사건이 일어나는 경우의 수를 전체 경우의 수로 나눈다. 아직 답이 아니라 반대쪽의 확률이다.'],
            ['1 − ' + fr(1, 5) + ' = ' + fr(4, 5), '1 에서 여사건의 확률을 뺀다. 이 마지막 단계를 빠뜨리지 않는다.']], a: fr(4, 5) },
        { k: 'walk', h: '적어도 2개일 확률', q: '서로 다른 동전 5개를 동시에 던질 때, 앞면이 적어도 2개 나올 확률은?',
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
        { k: 'walk', h: '여사건과 서로 배반사건일 때', q: '두 사건 A, B 에 대하여 ' + AC('A') + ' 과 B 는 서로 배반사건이고 P(A) = ' + fr(2, 3) + ', P(B) = ' + fr(1, 4) + ' 일 때, P(A ∩ ' + AC('B') + ') 의 값은?',
          steps: [['B 만 일어나는 경우는 없다', AC('A') + ' ∩ B 는 A 는 일어나지 않고 B 만 일어나는 사건이다. ' + AC('A') + ' 과 B 가 서로 배반사건이므로 이 사건은 일어나지 않는다. B 가 일어나면 반드시 A 도 일어난다.', ['p3venn', { on: { b: 'x' }, val: { b: '0' } }]],
            [NB('P(A ∩ B) =') + ' ' + NB('P(B) = ' + fr(1, 4)), 'B 의 원에서 B 만 일어나는 부분이 비어 있으므로 B 는 겹친 부분과 같다. B 는 A 에 포함된다.', ['p3venn', { on: { b: 'x', ab: 'b' }, val: { ab: '1/4', b: '0' } }]],
            [NB('P(A ∩ ' + AC('B') + ') =') + ' ' + NB('P(A) − P(A ∩ B)'), 'A 만 일어날 확률은 A 의 원에서 겹친 부분을 뺀 것이다.'],
            [NB('P(A ∩ ' + AC('B') + ') =') + ' ' + NB(fr(2, 3) + ' − ' + fr(1, 4) + ' = ' + fr(5, 12)), '분모를 12 로 통분하면 ' + fr(8, 12) + ' − ' + fr(3, 12) + ' 이다. 「A 와 ' + AC('B') + ' 이 서로 배반사건」이면 거꾸로 A 가 B 에 포함된다.', ['p3venn', { on: { a: 'a', ab: 'b', b: 'x' }, val: { a: '5/12', ab: '1/4', b: '0' } }]]], a: fr(5, 12) },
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

  // ══════════ 확률과 통계 · 조건부확률 ══════════
  (function () {
  /* 주사위 한 개의 여섯 눈에서 조건에 맞지 않는 눈을 지운다.
     o = { keep: [조건에 맞는 눈](없으면 여섯 눈 모두), hot: [구하는 사건의 눈], leg, note, set: [조작 값마다의 o] } */
  F.p4die = function (o, v) {
    if (o.set) o = o.set[v || 0];
    var w = 40, gap = 7, x0 = (300 - 6 * w - 5 * gap) / 2, y0 = 6, s = '', i;
    for (i = 1; i <= 6; i++) {
      var x = x0 + (i - 1) * (w + gap), k = !o.keep || o.keep.indexOf(i) >= 0, h = k && (o.hot || []).indexOf(i) >= 0;
      s += '<g opacity="' + (k ? 1 : .28) + '">' + rc(x, y0, w, w, h ? K.fAMB : k && o.keep ? K.fBLU : fW, h ? AMB : k && o.keep ? BLU : GRY, h ? 2.2 : 1.5, 7) + pips(x + w / 2, y0 + w / 2, i, w, INK) + mt(x + w / 2, y0 + w + 15, String(i), { z: 14, b: h }) + '</g>';
      if (!k) s += ln(x + 3, y0 + w - 3, x + w - 3, y0 + 3, RED, 1.8);
    }
    return p3tail(o, y0 + w + 18, s);
  };
  /* 기호 P(B | A) 의 자리마다 이름을 붙인 그림. o = { b: 앞 글자, a: 뒤 글자 } */
  F.p4name = function (o) {
    var y = 38, z = 32, s = mt(78, y, 'P(', { z: z, a: 's' }) + mt(134, y, o.b || 'B', { z: z, it: 1, b: 1, c: AMB }) + ln(163, y - 25, 163, y + 7, INK, 1.7) + mt(192, y, o.a || 'A', { z: z, it: 1, b: 1, c: BLU }) + mt(214, y, ')', { z: z, a: 's' });
    s += ln(134, y + 9, 104, y + 27, AMB, 1.4) + tx(92, y + 42, '구하는 사건', { z: 12.5, c: AMB }) + ln(192, y + 9, 214, y + 27, BLU, 1.4) + tx(216, y + 42, '조건이 되는 사건', { z: 12.5, c: BLU });
    return svg(y + 50, s);
  };
  /* 두 기준으로 나눈 표. o = { cn: 왼쪽 위 글, cols: [칸 이름], rows: [{ n: 줄 이름, v: [수…] }], on: { '줄,칸': 색 열쇠 }, lw, cw, leg, note, set } */
  F.p4tab = function (o, v) {
    if (o.set) { var q = o.set[v || 0], k0, t = {}; for (k0 in o) t[k0] = o[k0]; for (k0 in q) t[k0] = q[k0]; o = t; }
    /* '$A' 처럼 $ 로 시작하는 이름은 글과 같은 모양의 사건 글자로 */
    function nm(x, y, s, z, a, c) { return s.charAt(0) === '$' ? mt(x, y, s.slice(1), { z: 15, a: a, c: c, b: 1, it: 1 }) : tx(x, y, s, a ? { a: a, z: z, c: c } : { z: z, c: c }); }
    var n = o.cols.length, lw = o.lw || 62, cw = o.cw || Math.min(74, (292 - lw) / n), h = 30, x0 = (300 - lw - n * cw) / 2 + lw, y = 6, s = '', i, j;
    if (o.cn) s += tx(x0 - 8, y + 20, o.cn, { a: 'e', z: 12, n: 1 });
    for (j = 0; j < n; j++) s += rc(x0 + j * cw + 1.5, y, cw - 3, h - 3, K.fRED, 'none', 0, 4) + nm(x0 + (j + .5) * cw, y + 18, o.cols[j], 12, 'm', RED);
    y += h;
    for (i = 0; i < o.rows.length; i++) {
      s += nm(x0 - 8, y + 18, o.rows[i].n, 12.5, 'e', BLU);
      for (j = 0; j < n; j++) { var c = P3C[(o.on || {})[i + ',' + j] || 'x'], hot = c !== P3C.x; s += rc(x0 + j * cw + 1.5, y, cw - 3, h - 3, c[0], c[1], hot ? 1.8 : 0, 4) + (o.rows[i].v[j] === '' ? '' : K.val(x0 + (j + .5) * cw, y + 18.5, String(o.rows[i].v[j]), { z: 15, b: hot })); }
      y += h;
    }
    return p3tail(o, y - 2, s);
  };
  /* 주머니에서 공을 차례로 꺼낼 때, 꺼내기 바로 전의 주머니.
     o = { rows: [{ n: 이름, r: 빨간 공의 수, w: 흰 공의 수, out: [꺼낸 공 'r'|'w' …], p: 오른쪽에 쓰는 확률, pn: 확률 위의 글 }], leg, note, set } */
  F.p4bag = function (o, v) {
    if (o.set) o = o.set[v || 0];
    var s = '', y = 4, cnt = function (R) { return R.r + R.w + (R.out || []).length; }, N = Math.max.apply(null, o.rows.map(cnt)), st = Math.min(23, 226 / N), r = Math.min(9.5, st / 2 - 1.5), WM = Math.max(N * st + 14, 96), has = o.rows.some(function (R) { return R.p; }), x0 = (300 - WM - (has ? 56 : 0)) / 2, xp = x0 + WM + 32;
    o.rows.forEach(function (R) {
      var all = [], i, gone = { r: 0, w: 0 }, W = Math.max(cnt(R) * st + 14, 96), xs;
      (R.out || []).forEach(function (k) { gone[k]++; });
      for (i = 0; i < R.r + gone.r; i++) all.push(['r', i >= R.r]); for (i = 0; i < R.w + gone.w; i++) all.push(['w', i >= R.w]);
      xs = x0 + (W - all.length * st) / 2;
      s += tx(x0, y + 13, R.n, { z: 12.5, a: 's' }) + pa('M' + r1(x0 + 7) + ' ' + (y + 20) + 'h' + r1(W - 14) + 'q7 0 7 7v20q0 9 -9 9h' + r1(-(W - 18)) + 'q-9 0 -9 -9v-20q0 -7 7 -7z', fW, INK, 1.4);
      all.forEach(function (e, j) { var x = xs + st / 2 + j * st, c = TOK[e[0]]; s += e[1] ? '<circle cx="' + r1(x) + '" cy="' + (y + 38) + '" r="' + r1(r) + '" fill="none" stroke="' + GRY + '" stroke-width="1.3" stroke-dasharray="3 3"/>' : ci(r1(x), y + 38, r1(r), c[0], c[1], 1.5); });
      if (R.p) s += (R.pn ? tx(xp, y + 13, R.pn, { z: 12, c: RED }) : '') + K.val(xp, y + 42, R.p, { z: 16, b: 1, c: RED });
      y += 62;
    });
    return p3tail(o, y - 2, s);
  };
  /* 수형도: 두 갈래씩 두 단계. o = { hd: [첫 단계 이름, 둘째 단계 이름, 끝 이름], b: [{ n, p, c: [{ n, p, q }, …] }, …], on: [칠할 길의 번호…], lv: 1 이면 첫 단계만 2 이면 가지까지 3(처음 값)이면 끝의 값까지, only: 1 이면 칠한 길의 확률만 적는다, leg, note, set, all: 모든 set 에 함께 쓰는 값 } */
  F.p4tree = function (o, v) {
    if (o.set) { var q = o.set[v || 0], k0, t = {}; for (k0 in o) t[k0] = o[k0]; for (k0 in q) t[k0] = q[k0]; o = t; }
    var lv = o.lv || 3, on = o.on || [], y0 = o.hd ? 20 : 0, st = 53, s = '', back = '', no = 0, X0 = 12, X1 = 96, X2 = 196, X3 = 262, w1 = o.w1 || 46, w2 = o.w2 || 50, tot = o.b.reduce(function (a, b) { return a + b.c.length; }, 0), ym = y0 + tot * st / 2;
    if (o.hd) s += tx(X1, 14, o.hd[0], { z: 12.5, c: BLU }) + (lv > 1 ? tx(X2, 14, o.hd[1], { z: 12.5, c: RED }) : '') + (lv > 2 && o.hd[2] ? tx(X3, 14, o.hd[2], { z: 12.5 }) : '');
    function box(x, y, w, t, hot, c) { return rc(x - w / 2, y - 12, w, 24, PAPER, 'none', 0, 6) + rc(x - w / 2, y - 12, w, 24, hot ? K.fAMB : c[0], hot ? AMB : c[1], hot ? 2 : 1.3, 6) + lb(x, y + 4.8, t, { z: FX.test(t) ? 15 : 12.5, b: 1 }); }
    function twig(xa, ya, xb, yb, p, hot, f) { var xm = xa + (xb - xa) * f, yy = ya + (yb - ya) * f; back += ln(xa, ya, xb, yb, hot ? AMB : GRY, hot ? 2.6 : 1.4); return o.only && !hot ? '' : rc(xm - 9, yy - 14, 18, 28, PAPER, 'none', 0, 3) + K.val(xm, yy + 4.5, p, { z: 13, b: hot, c: hot ? RED : INK }); }
    s += ci(X0, ym, 4, INK);
    o.b.forEach(function (b) {
      var a = no, yb = y0 + (a + b.c.length / 2) * st, hot1 = b.c.some(function (c, i) { return on.indexOf(a + i) >= 0; });
      s += twig(X0 + 4, ym, X1 - w1 / 2, yb, b.p, hot1, .5) + box(X1, yb, w1, b.n, hot1, P3C.a);
      b.c.forEach(function (c, i) {
        var y = y0 + (a + i + .5) * st, h = on.indexOf(a + i) >= 0;
        if (lv > 1) s += twig(X1 + w1 / 2, yb, X2 - w2 / 2, y, c.p, h, .62) + box(X2, y, w2, c.n, h, P3C.b);
        if (lv > 2 && c.q && (h || !o.only)) { back += ln(X2 + w2 / 2 + 3, y, X3 - 17, y, h ? AMB : GRY, 1.2, '3 3'); s += K.val(X3, y + 4.5, c.q, { z: 15, b: h, c: h ? RED : INK }); }
        no++;
      });
    });
    return p3tail(o, y0 + tot * st, back + s);
  };
  /* 확률의 기호를 글과 같은 모양으로(P 와 괄호는 바로, 사건 A, B 는 기울여) 가운데에 맞추어 쓴다 */
  function pP(x, y, s, o) {
    if (/[가-힣]/.test(s)) return tx(x, y + 1.5, s, { z: 12.5, c: o.c });
    var P = s.split(/([ABES](?:\^C)?)/).filter(Boolean), W = P.map(function (q) { return mw(q.replace('|', ' | '), o.z); }), X = x - W.reduce(function (a, b) { return a + b; }, 0) / 2, r = '';
    P.forEach(function (q, i) { var ev = /^[ABES]/.test(q); r += q === '|' ? ln(X + W[i] / 2, y - o.z * .76, X + W[i] / 2, y + o.z * .22, o.c, 1.3) : mt(X, y, q, { z: o.z, b: o.b, c: o.c, a: 's', it: ev ? 1 : 0 }); X += W[i]; });
    return r;
  }
  /* 넓이로 보는 확률: 한 변의 길이가 1 인 정사각형을 가로로 P(A), P(A^C) 만큼 나누고, 칸마다 아래에서부터 B 의 조건부확률만큼 칠한다.
     o = { a: P(A) 의 값, h1, h2: 두 칸에서 B 가 차지하는 높이, t: { a, ac, h1, h2: 변에 쓰는 값(세로 분수) }, in: { ab, acb, abc, acbc: 칸 속의 값 }, on: { 같은 열쇠: 색 열쇠 }, nm: [가로 둘, 세로 둘의 이름], one: 1 이면 왼쪽 칸만 본다, leg, note, set } */
  F.p4sq = function (o, v) {
    if (o.set) { var q = o.set[v || 0], k0, u = {}; for (k0 in o) u[k0] = o[k0]; for (k0 in q) u[k0] = q[k0]; o = u; }
    var S = 140, X = 81, Y = 50, t = o.t || {}, I = o.in || {}, on = o.on || { ab: 'c', acb: 'b' }, xa = X + S * o.a, y1 = Y + S * (1 - o.h1), y2 = Y + S * (1 - (o.h2 || 0)), s = '', nm = o.nm || ['P(A)', 'P(A^C)', 'P(B|A)', 'P(B|A^C)'];
    function cell(x, y, w, h, k, val) { var c = P3C[on[k]] || [fW, 'none']; return rc(x, y, w, h, c[0], 'none', 0, 0) + (val ? K.val(x + w / 2, y + h / 2 + 4.5, val, { z: h < 36 ? 12 : 15, b: 1 }) : ''); }
    function side(x, y0, d, name, val, c, xl) { var ym = (y0 + Y + S) / 2; return ln(x, y0, x, Y + S, c, 1.6) + ln(x - 3, y0, x + 3, y0, c, 1.6) + ln(x - 3, Y + S, x + 3, Y + S, c, 1.6) + pP(xl, ym + (val ? -14 : 5), name, { z: 14, b: 1, c: c }) + (val ? K.val(xl, ym + 11, val, { z: 14, c: c }) : ''); }
    s += rc(X, Y, S, S, fW, 'none', 0, 0) + cell(X, y1, xa - X, Y + S - y1, 'ab', I.ab) + cell(X, Y, xa - X, y1 - Y, 'abc', I.abc) + (o.one ? '' : cell(xa, y2, X + S - xa, Y + S - y2, 'acb', I.acb) + cell(xa, Y, X + S - xa, y2 - Y, 'acbc', I.acbc));
    s += rc(X, Y, S, S, 'none', INK, 1.6, 0) + ln(xa, Y, xa, Y + S, INK, 1.4) + ln(X, y1, xa, y1, AMB, 2.2) + (o.one ? '' : ln(xa, y2, X + S, y2, RED, 2.2));
    s += pP((X + xa) / 2, 13, nm[0], { z: 14, b: 1, c: BLU }) + (o.one ? '' : pP((xa + X + S) / 2, 13, nm[1], { z: 14, b: 1, c: BLU }));
    if (t.a) s += K.val((X + xa) / 2, 35.5, t.a, { z: 13.5, c: BLU }); if (t.ac && !o.one) s += K.val((xa + X + S) / 2, 35.5, t.ac, { z: 13.5, c: BLU });
    s += side(X - 7, y1, -1, nm[2], t.h1, AMB, X - 42) + (o.one ? '' : side(X + S + 7, y2, 1, nm[3], t.h2, RED, X + S + 44));
    return p3tail(o, Y + S + 3, s);
  };
  /* 시행의 결과를 차례로 적은 줄. 칸은 'o'(일어남) · 'x'(일어나지 않음) · '-'(시행하지 않음) · 글.
     o = { hd: [칸 이름…], rows: [{ c: [칸…], r: 오른쪽 값, t: 오른쪽 글, k: 줄 전체의 색 열쇠 }], n: 칸의 수, w, h, two: 1 이면 줄을 두 묶음으로 나란히, rh: 오른쪽 값의 이름, leg, note, set } */
  F.p4seq = function (o, v) {
    if (o.set) o = o.set[v || 0];
    var n = o.n || o.rows[0].c.length, w = o.w || 34, R = o.rows, h = o.h || (R.some(function (q) { return /\//.test(q.r || ''); }) ? 30 : 25), m = R.length, per = o.two ? Math.ceil(m / 2) : m, rw = o.rw || (R.some(function (q) { return q.r || q.t; }) ? 62 : 0), W = n * w + rw, gx = 22, x0 = o.two ? (300 - 2 * W - gx) / 2 : (300 - W) / 2, y0 = o.hd ? 24 : 6, s = '', i, j, g;
    for (g = 0; g < (o.two ? 2 : 1); g++) { if (o.hd) for (j = 0; j < n; j++) s += tx(x0 + g * (W + gx) + (j + .5) * w, 15, o.hd[j], { z: 11.5, n: 1 }); if (o.rh) s += tx(x0 + g * (W + gx) + n * w + rw / 2, 15, o.rh, { z: 11.5, c: RED }); }
    for (i = 0; i < m; i++) {
      var X = x0 + (o.two && i >= per ? W + gx : 0), y = y0 + (i % per) * (h + 4), q = R[i], c0 = P3C[q.k || 'x'];
      for (j = 0; j < n; j++) {
        var e = q.c[j], cx = X + (j + .5) * w, cy = y + h / 2; if (e === undefined) continue;
        var hit = e === 'o' || (e === '승' && !q.k);
        s += e === '-' ? '<rect x="' + r1(X + j * w + 1.5) + '" y="' + y + '" width="' + (w - 3) + '" height="' + h + '" rx="4" fill="none" stroke="' + GRY + '" stroke-width="1" stroke-dasharray="3 3"/>' : rc(X + j * w + 1.5, y, w - 3, h, hit ? K.fAMB : c0[0], hit ? AMB : c0[1], hit || q.k ? 1.4 : 0, 4);
        if (e === 'o') s += ci(cx, cy, 6.5, 'none', RED, 2.2); else if (e === 'x') s += ln(cx - 5.5, cy - 5.5, cx + 5.5, cy + 5.5, BLU, 2) + ln(cx - 5.5, cy + 5.5, cx + 5.5, cy - 5.5, BLU, 2); else if (e !== '-') s += e.indexOf('/') > 0 ? K.val(cx, cy + 5, e, { z: 12 }) : lb(cx, cy + 5, e, { z: 13, b: 1 });
      }
      if (q.r) s += K.val(X + n * w + rw / 2 + 2, y + h / 2 + 4.5, q.r, { z: 13.5, b: 1, c: RED }); else if (q.t) s += lb(X + n * w + 8, y + h / 2 + 4.5, q.t, { z: 12.5, a: 's' });
    }
    return p3tail(o, y0 + per * (h + 4) - 4, s);
  };
  /* 독립시행의 확률을 막대로: 가로는 일어난 횟수 r, 세로는 그 확률. 막대 위에 확률을 적는다.
     o = { n: 시행 횟수, p: [분자, 분모], hot: [칠할 r…], xt: 가로축 이름, only: 1 이면 칠한 막대에만 확률을 적는다, nv: 1 이면 확률을 적지 않는다, note, leg, set } */
  F.p4bar = function (o, v) {
    if (o.set) { var q = o.set[v || 0], k0, u = {}; for (k0 in o) u[k0] = o[k0]; for (k0 in q) u[k0] = q[k0]; o = u; }
    var n = o.n, a = o.p[0], b = o.p[1], D = Math.pow(b, n), c = 1, N = [], r, H = 92, Y = 36, X = 26, W = 250, st = W / (n + 1), mx = 0, s = '', hot = o.hot;
    for (r = 0; r <= n; r++) { N.push(Math.round(c * Math.pow(a, r) * Math.pow(b - a, n - r))); c = c * (n - r) / (r + 1); mx = Math.max(mx, N[r]); }
    for (r = 0; r <= n; r++) { var h = N[r] / mx * H, x = X + st * (r + .5), on = !hot || hot.indexOf(r) >= 0; s += rc(x - st * .31, Y + H - h, st * .62, h, on ? K.fBLU : fW, on ? BLU : GRY, on ? 1.6 : 1, 2) + (o.nv || (o.only && !on) ? '' : K.val(x, Y + H - h - 13, N[r] + '/' + D, { z: 12.5, b: on, c: on ? BLU : INK })) + mt(x, Y + H + 17, String(r), { z: 14.5, b: on }); }
    s += ln(X - 6, Y + H, X + W + 6, Y + H, INK, 1.5) + tx(150, Y + H + 34, o.xt || '일어난 횟수', { z: 12.5 });
    return p3tail(o, Y + H + 37, s);
  };
  /* 수직선 위를 옮겨 다니는 점. 앞면이 나온 k번은 한 번에 up 씩 오른쪽으로(위쪽 화살표 줄), 나머지는 dn 씩 왼쪽으로(아래쪽 화살표 줄) 옮긴다.
     o = { n: 던지는 횟수, up, dn: 왼쪽으로 옮기는 크기, lo, hi: 수직선의 두 끝, tk: 눈금에 수를 쓰는 간격, goal: 목표 좌표, leg, k: 단추가 없을 때의 k, note } */
  F.p4walk = function (o, v) {
    var k = o.k !== undefined ? o.k : v || 0, m = o.n - k, X = 18, W = 264, y = 74, u = W / (o.hi - o.lo), xv = function (q) { return X + (q - o.lo) * u; }, top = o.up * k, end = top - o.dn * m, s = '', i;
    s += ln(X - 10, y, X + W + 10, y, INK, 1.5);
    for (i = o.lo; i <= o.hi; i++) s += ln(xv(i), y - 4, xv(i), y + 4, INK, 1.1);
    if (k) { s += ln(xv(0), y - 6, xv(0), 18, GRY, 1, '3 3') + ln(xv(top), 18, xv(top), m ? 44 : y - 8, GRY, 1, '3 3'); for (i = 0; i < k; i++) s += ar(xv(i * o.up) + 1.5, 18, xv((i + 1) * o.up) - 1.5, 18, AMB, 2); }
    if (m) { if (!k) s += ln(xv(0), y - 6, xv(0), 44, GRY, 1, '3 3'); s += ln(xv(end), 44, xv(end), y - 8, GRY, 1, '3 3'); for (i = 0; i < m; i++) s += ar(xv(top - i * o.dn) - 1.5, 44, xv(top - (i + 1) * o.dn) + 1.5, 44, BLU, 2); }
    s += ci(xv(0), y, 4, INK) + ci(xv(end), y, 6, RED);
    if (o.goal !== undefined) s += rc(xv(o.goal) - 10, y + 7, 20, 17, 'none', AMB, 1.6, 4);
    for (i = o.lo; i <= o.hi; i++) if (i === 0 || i === end || i === o.goal || (i % (o.tk || 1) === 0 && Math.abs(i - end) > 1 && i !== 0)) s += mt(xv(i), y + 20, i === 0 ? 'O' : String(i).replace('-', '−'), { z: 13, b: i === end || i === o.goal, c: i === end ? RED : INK });
    return p3tail(o, y + 24, s);
  };

  var AC = function (s) { return s + '<sup>C</sup>'; };   // 여사건
  var CPF = NB('P(B | A) = ' + fr('P(A ∩ B)', 'P(A)')), CNF = NB('P(B | A) = ' + fr('n(A ∩ B)', 'n(A)')), MUL = NB('P(A ∩ B) = P(A)P(B | A)');
  var blank = function (n) { var a = []; while (n--) a.push(''); return a; };
  var fill = function (list) { var o = {}, i = 0; list.forEach(function (q) { for (var k = 0; k < q[1]; k++) o[i++] = q[0]; }); return o; };   // [[색 열쇠, 칸의 수], …] 를 앞에서부터 칠한다
  /* 학교에 오는 방법을 조사한 표 (40명) */
  var WAY = function (on, o) { var t = { cn: '(명)', cols: ['버스', '도보', '합계'], rows: [{ n: '남학생', v: [8, 10, 18] }, { n: '여학생', v: [12, 10, 22] }, { n: '합계', v: [20, 20, 40] }], on: on }, k; for (k in o || {}) t[k] = o[k]; return t; };
  /* 빨간 공 3개, 흰 공 2개에서 다시 넣지 않고 2번 꺼내는 수형도 */
  var RW = [{ n: '빨간 공', p: '3/5', c: [{ n: '빨간 공', p: '2/4', q: '3/10' }, { n: '흰 공', p: '2/4', q: '3/10' }] }, { n: '흰 공', p: '2/5', c: [{ n: '빨간 공', p: '3/4', q: '3/10' }, { n: '흰 공', p: '1/4', q: '1/10' }] }];
  var RWT = function (o) { var t = { hd: ['첫 번째', '두 번째', '확률'], b: RW }, k; for (k in o || {}) t[k] = o[k]; return t; };
  /* 빨간 공 3개와 흰 공 2개에서 2개를 꺼내는 10가지 */
  var RW2 = [['r1', 'r2'], ['r1', 'r3'], ['r2', 'r3'], ['r1', 'w1'], ['r1', 'w2'], ['r2', 'w1'], ['r2', 'w2'], ['r3', 'w1'], ['r3', 'w2'], ['w1', 'w2']];
  var P4T = [
    // ───────── 0. 조건부확률의 뜻 ─────────
    { id: 'cond', n: '조건부확률의 뜻', s: '조건이 붙으면 전체가 줄어든다', ty: ['cond'], chk: ['P4.cond'],
      gist: { f: ['p3venn', { on: { a: 'a', ab: 'c' }, leg: [[['a', '$A', '의 나머지'], ['c', '$A ∩ B']]] }],
        box: ['두 사건 A, B 에 대하여 사건 A 가 일어났을 때 사건 B 의 조건부확률은', CPF, NB('(단, P(A) &gt; 0)')],
        t: ['A 가 일어났다고 하면 전체가 S 에서 A 로 바뀐다. 그 안에서 A ∩ B 가 차지하는 비율이 조건부확률이다.', 'P(A) = ' + fr(4, 5) + ', P(A ∩ B) = ' + fr(3, 10) + ' 이면 ' + NB('P(B | A) = ' + fr(3, 10) + ' ÷ ' + fr(4, 5) + ' = ' + fr(3, 8)) + ' 이다.'] },
      cards: [
        { k: 'hook', h: '‘짝수’라는 말을 들었을 때',
          t0: ['한 개의 주사위를 던졌다. 나온 눈의 수가 4 이상일 확률은 ' + NB(fr(3, 6) + ' = ' + fr(1, 2)) + ' 이다. 그런데 결과를 먼저 본 친구가 “짝수가 나왔어.” 하고 알려 주었다. 4 이상일 확률은 그대로일까?'],
          f: ['p4die', { set: [{ hot: [4, 5, 6], leg: [[['c', '4 이상의 눈']]] }, { keep: [2, 4, 6], hot: [4, 6], leg: [[['a', '짝수의 눈'], ['c', '그 가운데 4 이상의 눈']]] }, { keep: [1, 3, 5], hot: [5], leg: [[['a', '홀수의 눈'], ['c', '그 가운데 4 이상의 눈']]] }] }],
          ctl: { k: 'tabs', o: ['모를 때', '짝수일 때', '홀수일 때'], v: 0 },
          cap: function (v) { return ['6가지 눈 가운데 4, 5, 6 의 3가지. 확률은 ' + fr(1, 2), '짝수의 눈 3가지 가운데 4, 6 의 2가지. 확률은 ' + fr(2, 3), '홀수의 눈 3가지 가운데 5 의 1가지. 확률은 ' + fr(1, 3)][v]; },
          t: ['친구가 알려 준 말이 <em>조건</em>이 된다. 조건에 맞지 않는 눈은 나왔을 리가 없으므로 지우고, 남은 눈만 전체로 본다. 전체가 달라지니 확률도 달라진다.', '이렇게 어떤 사건이 일어났다는 조건 아래에서 구하는 확률이 조건부확률이다.'] },
        { k: 'word', h: '조건부확률과 그 기호',
          f: ['p4name', {}],
          box: ['표본공간이 S 인 두 사건 A, B 에 대하여 확률이 0 이 아닌 사건 A 가 일어났다고 가정할 때 사건 B 가 일어날 확률을 <em>사건 A 가 일어났을 때 사건 B 의 조건부확률</em>이라 하고, 기호로 ' + NB('P(B | A) 와') + ' 같이 나타낸다.'],
          ex: ['한 개의 주사위를 던질 때 짝수의 눈이 나오는 사건 A, 4 이상의 눈이 나오는 사건 B', '짝수의 눈 2, 4, 6 가운데 4 이상의 눈은 ' + NB('4, 6 이므로') + ' ' + NB('P(B | A) = ' + fr(2, 3))],
          t: ['세로 막대의 오른쪽이 <em>조건이 되는 사건</em>, 왼쪽이 <em>확률을 구하는 사건</em>이다. 문제에는 “A 일 때, B 일 확률”로 나온다. ‘~일 때’ 앞에 있는 말을 막대의 오른쪽에 쓴다.', 'P(B | A) 는 나눗셈이 아니다. 기호 전체가 하나의 확률을 나타낸다.'] },
        { k: 'see', h: '전체가 S 에서 A 로 바뀐다',
          t0: ['1 부터 12 까지의 자연수가 하나씩 적힌 카드 12장 가운데 임의로 한 장을 뽑는다. 카드에 적힌 수가 소수인 사건을 A, 홀수인 사건을 B 라 하자. 그림의 수는 각 부분에 드는 카드의 장수다.'],
          f: ['p3venn', { set: [{ on: { ab: 'b', b: 'b' }, val: { a: '1', ab: '4', b: '2', o: '5' }, leg: [[['b', '$B', ': 홀수']]] }, { on: { a: 'a', ab: 'c' }, val: { a: '1', ab: '4', b: '2', o: '5' }, leg: [[['a', '$A', '의 나머지'], ['c', '$A ∩ B', ': 홀수인 소수']]] }] }],
          ctl: { k: 'tabs', o: ['P(B)', 'P(B | A)'], v: 0 },
          cap: function (v) { return v ? '소수 5장 가운데 홀수는 4장이므로 ' + NB('P(B | A) = ' + fr(4, 5)) : '12장 가운데 홀수는 6장이므로 ' + NB('P(B) = ' + fr(6, 12) + ' = ' + fr(1, 2)); },
          t: ['P(B) 는 전체 S 에서 B 가 차지하는 비율이다. P(B | A) 는 A 안에서 B 가 차지하는 비율이다.', '소수가 나왔다는 것을 알면 A 의 바깥에 있는 카드는 볼 필요가 없다. A 의 5장이 새로운 전체가 된다. A 안에 있는 홀수는 3, 5, 7, 11 의 4장, 곧 A ∩ B 이므로 분자에는 n(B) 가 아니라 n(A ∩ B) 가 온다.'] },
        { k: 'rule', h: '조건부확률을 구하는 식',
          f: ['p3venn', { on: { a: 'a', ab: 'c' }, leg: [[['a', '$A', '의 나머지'], ['c', '$A ∩ B']]] }],
          box: ['두 사건 A, B 에 대하여 사건 A 가 일어났을 때 사건 B 의 조건부확률은', CPF, NB('(단, P(A) &gt; 0)')],
          ex: ['1 부터 10 까지의 자연수가 하나씩 적힌 카드 10장에서 임의로 한 장을 뽑을 때, 8 의 약수인 사건 A, 짝수인 사건 B', NB('A = {1, 2, 4, 8}') + ', ' + NB('A ∩ B = {2, 4, 8}') + ' 이므로 ' + NB('P(A) = ' + fr(4, 10)) + ', ' + NB('P(A ∩ B) = ' + fr(3, 10)), NB('P(B | A) = ' + fr(3, 10) + ' ÷ ' + fr(4, 10) + ' = ' + fr(3, 4))],
          t: ['각 근원사건이 일어날 가능성이 모두 같으면 개수로 바로 셀 수 있다. A 를 전체로 보고 그 안의 A ∩ B 를 센다.', [CNF], '분자와 분모를 n(S) 로 나누면 ' + NB(fr('n(A ∩ B)', 'n(S)') + ' = P(A ∩ B)') + ', ' + NB(fr('n(A)', 'n(S)') + ' = P(A)') + ' 이므로 확률의 식이 된다. 개수를 모르고 확률만 알 때는 확률의 식을 쓴다.', 'P(A) 로 나누기 때문에 P(A) 는 0 이 아니어야 한다. 일어날 수 없는 사건을 일어났다고 가정할 수는 없다.'] },
        { k: 'see', h: 'P(A) 로 나누는 까닭',
          t0: ['넓이가 같은 12칸으로 나눈 띠를 전체 1 로 본다. 앞의 8칸이 사건 A 이고, 그 가운데 5칸이 A ∩ B 이다.'],
          f: function (v) { return ['p3bar', v ? { in: blank(8), on: fill([['c', 5], ['a', 3]]), w: 35, top: '새로운 전체: 8칸', leg: [[['c', '$A ∩ B', ': 5칸'], ['a', '$A', '의 나머지: 3칸']]] } : { in: blank(12), on: fill([['c', 5], ['a', 3]]), w: 23, top: '전체: 12칸', leg: [[['c', '$A ∩ B', ': 5칸'], ['a', '$A', '의 나머지: 3칸']]] }]; },
          ctl: { k: 'tabs', o: ['S 가 전체', 'A 가 전체'], v: 0 },
          cap: function (v) { return v ? 'A 의 8칸 가운데 5칸이므로 ' + NB('P(B | A) = ' + fr(5, 8)) : NB('P(A) = ' + fr(8, 12) + ' = ' + fr(2, 3)) + ', ' + NB('P(A ∩ B) = ' + fr(5, 12)); },
          t: ['P(A ∩ B) 는 띠 전체를 1 로 보고 잰 값이다. 조건부확률은 A 를 1 로 보고 다시 잰 값이다. 기준을 A 로 바꾸려면 P(A) 로 나눈다.', [NB('P(B | A) = ' + fr(5, 12) + ' ÷ ' + fr(2, 3) + ' =') + ' ' + NB(fr(5, 12) + ' × ' + fr(3, 2) + ' = ' + fr(5, 8))], 'A ∩ B 는 A 의 일부이므로 P(A ∩ B) 는 P(A) 보다 클 수 없다. 그래서 조건부확률도 0 이상 1 이하의 값이다.'] },
        { k: 'walk', h: '두 확률로 조건부확률 구하기', q: '두 사건 A, B 에 대하여 P(A) = ' + fr(4, 5) + ', P(A ∩ B) = ' + fr(3, 10) + ' 일 때, P(B | A) 의 값은?',
          steps: [[CPF, '조건부확률의 식을 쓴다. 조건이 되는 사건은 세로 막대의 오른쪽에 있는 A 이므로 분모에 P(A) 가 온다.', ['p4name', {}]],
            [NB('P(B | A) = ' + fr(3, 10) + ' ÷ ' + fr(4, 5)), '주어진 두 값을 넣는다.'],
            [NB(fr(3, 10) + ' × ' + fr(5, 4) + ' =') + ' ' + NB(fr(15, 40) + ' = ' + fr(3, 8)), '분수로 나누는 것은 그 역수를 곱하는 것과 같다. 전체를 10칸으로 보면 A 는 8칸, 그 가운데 A ∩ B 가 3칸이다.', ['p3bar', { in: blank(10), on: fill([['c', 3], ['a', 5]]), w: 28, leg: [[['c', '$A ∩ B', ': 3칸'], ['a', '$A', '의 나머지: 5칸']]] }]]], a: fr(3, 8) },
        { k: 'walk', h: '덧셈정리를 거쳐 구하기', q: '두 사건 A, B 에 대하여 P(A) = ' + fr(3, 5) + ', P(B) = ' + fr(1, 2) + ', P(A ∪ B) = ' + fr(9, 10) + ' 일 때, P(B | A) 와 P(A | B) 의 값은?',
          steps: [[NB('P(A ∩ B) =') + ' ' + NB('P(A) + P(B) − P(A ∪ B)'), '두 조건부확률의 분자는 모두 P(A ∩ B) 이다. 확률의 덧셈정리로 먼저 구한다.', ['p3venn', { on: { a: 'a', ab: 'c', b: 'b' } }]],
            [NB('P(A ∩ B) =') + ' ' + NB(fr(6, 10) + ' + ' + fr(5, 10) + ' − ' + fr(9, 10) + ' =') + ' ' + NB(fr(2, 10) + ' = ' + fr(1, 5)), '분모를 10 으로 통분해서 계산한다.', ['p3venn', { on: { a: 'a', ab: 'c', b: 'b' }, val: { a: '4/10', ab: '2/10', b: '3/10', o: '1/10' } }]],
            [NB('P(B | A) = ' + fr(1, 5) + ' ÷ ' + fr(3, 5) + ' = ' + fr(1, 3)), '조건이 A 이면 P(A) 로 나눈다.'],
            [NB('P(A | B) = ' + fr(1, 5) + ' ÷ ' + fr(1, 2) + ' = ' + fr(2, 5)), '조건이 B 이면 P(B) 로 나눈다. 분자는 같아도 분모가 다르므로 두 값이 다르다.']], a: NB('P(B | A) = ' + fr(1, 3)) + ', ' + NB('P(A | B) = ' + fr(2, 5)) },
        { k: 'trap', h: '조건의 자리를 바꾸었다', q: '1 부터 10 까지의 자연수가 하나씩 적힌 10장의 카드 중에서 임의로 한 장을 뽑는다. 카드에 적힌 수가 짝수일 때, 그 수가 4 의 배수일 확률은?',
          f: ['p3row', { n: 10, cols: 10, w: 25, a: [2, 4, 6, 8, 10], b: [4, 8], leg: [[['a', '짝수'], ['c', '짝수이면서 4 의 배수']]] }],
          bad: '4 의 배수 4, 8 은 모두 짝수이므로 확률은 1 이다.',
          good: '조건은 ‘짝수일 때’다. 짝수 2, 4, 6, 8, 10 의 5장 가운데 4 의 배수는 4, 8 의 2장이므로 확률은 ' + fr(2, 5) + ' 이다.',
          t: ['1 은 4 의 배수일 때 그 수가 짝수일 확률이다. 짝수인 사건을 A, 4 의 배수인 사건을 B 라 하면 묻는 것은 P(B | A) 인데 P(A | B) 를 구한 것이다.', '두 조건부확률은 분자가 P(A ∩ B) 로 같지만 분모가 다르다. ‘~일 때’ 앞에 있는 사건이 분모다.'] },
        { k: 'trap', h: '‘~일 때’를 놓쳤다', q: '어느 반 학생 30명 중에서 안경을 쓴 학생은 12명이고, 이 가운데 여학생은 5명이다. 이 반 학생 중에서 임의로 뽑은 1명이 안경을 쓴 학생일 때, 그 학생이 여학생일 확률은?',
          f: ['p3bar', { in: blank(12), on: fill([['c', 5], ['a', 7]]), w: 23, top: '안경을 쓴 학생 12명', leg: [[['c', '여학생 5명'], ['a', '남학생 7명']]] }],
          bad: '안경을 쓴 여학생은 30명 중에 5명이므로 확률은 ' + NB(fr(5, 30) + ' = ' + fr(1, 6)) + ' 이다.',
          good: '안경을 쓴 학생일 때이므로 전체는 30명이 아니라 12명이다. 그 가운데 여학생이 5명이므로 확률은 ' + fr(5, 12) + ' 이다.',
          t: ['안경을 쓴 학생인 사건을 A, 여학생인 사건을 B 라 하자. “안경을 쓴 여학생일 확률”은 P(A ∩ B) 이고 분모가 30 이다. “안경을 쓴 학생일 때, 여학생일 확률”은 P(B | A) 이고 분모가 12 다.', '문제를 읽을 때 ‘~일 때’가 있는지부터 본다.'] }
      ] },
    // ───────── 1. 경우를 세어 구하기 ─────────
    { id: 'dice', n: '경우를 세어 구하는 조건부확률', s: '조건에 맞는 것만 남기고 센다', ty: ['dice'], chk: ['P4.dice'],
      gist: { f: ['p4die', { keep: [1, 2, 3], hot: [1, 3], leg: [[['a', '3 이하의 눈'], ['c', '그 가운데 홀수의 눈']]] }],
        box: ['각 근원사건이 일어날 가능성이 모두 같은 시행에서 사건 A 가 일어났을 때 사건 B 의 조건부확률은', CNF, NB('(단, n(A) ≠ 0)')],
        t: ['조건에 맞는 경우만 남겨서 전체로 보고, 그 안에서 구하는 사건을 센다.', '그림은 한 개의 주사위를 던져서 나온 눈의 수가 3 이하일 때다. 1, 2, 3 가운데 홀수는 1, 3 이므로 확률은 ' + fr(2, 3) + ' 이다.'] },
      cards: [
        { k: 'see', h: '조건에 맞는 눈만 남긴다',
          t0: ['한 개의 주사위를 던져서 나온 눈의 수가 3 이하일 때, 그 눈의 수가 홀수일 확률을 구해 보자.'],
          f: ['p4die', { set: [{ leg: [[['x', '나올 수 있는 눈']]] }, { keep: [1, 2, 3], leg: [[['a', '3 이하의 눈']]] }, { keep: [1, 2, 3], hot: [1, 3], leg: [[['a', '3 이하의 눈'], ['c', '그 가운데 홀수의 눈']]] }] }],
          ctl: { k: 'step', min: 0, max: 2, v: 0 },
          cap: function (v) { return ['나올 수 있는 눈은 6가지', '3 이하의 눈은 1, 2, 3 의 3가지. 나머지는 지운다', '남은 3가지 가운데 홀수는 1, 3 의 2가지. 확률은 ' + fr(2, 3)][v]; },
          t: ['5 도 홀수지만 3 이하가 아니어서 이미 지워졌다. 지워진 눈은 분모에도 분자에도 들어가지 않는다.'] },
        { k: 'rule', h: '세어서 구하는 차례',
          f: ['p3venn', { on: { a: 'a', ab: 'c' }, val: { a: '1', ab: '2', b: '1', o: '2' }, leg: [[['a', '$A', '의 나머지'], ['c', '$A ∩ B']]] }],
          box: ['각 근원사건이 일어날 가능성이 모두 같은 시행에서 사건 A 가 일어났을 때 사건 B 의 조건부확률은', CNF, NB('(단, n(A) ≠ 0)')],
          ex: ['한 개의 주사위를 던질 때 3 이하의 눈이 나오는 사건 A, 홀수의 눈이 나오는 사건 B', 'A = {1, 2, 3}, ' + NB('A ∩ B = {1, 3}') + ' 이므로 ' + NB('P(B | A) = ' + fr(2, 3))],
          t: ['먼저 조건에 맞는 경우를 모두 적어 n(A) 를 구한다.', '그 가운데 구하는 사건에도 맞는 것을 세어 n(A ∩ B) 를 구한다.', '마지막으로 n(A ∩ B) 를 n(A) 로 나눈다.', '그림의 수는 이 예에서 각 부분에 드는 눈의 개수다. 분모는 6 이 아니라 A 에 드는 눈의 개수인 3 이다.'] },
        { k: 'walk', h: '두 눈의 수의 합이 조건일 때', q: '서로 다른 두 개의 주사위를 동시에 던져서 나온 두 눈의 수의 합이 6 일 때, 두 눈의 수가 모두 홀수일 확률은?',
          steps: [['n(A) = 5', '두 눈의 수의 합이 6 인 사건을 A 라 하면 ' + NB('(1, 5)') + ', ' + NB('(2, 4)') + ', ' + NB('(3, 3)') + ', ' + NB('(4, 2)') + ', ' + NB('(5, 1)') + ' 의 5가지다.', ['p3grid', { on: function (a, b) { return a + b === 6 ? 'a' : 0; }, leg: [[['a', '두 눈의 수의 합이 6']]] }]],
            ['n(A ∩ B) = 3', '두 눈의 수가 모두 홀수인 사건을 B 라 하면, 5가지 가운데 ' + NB('(1, 5)') + ', ' + NB('(3, 3)') + ', ' + NB('(5, 1)') + ' 의 3가지다.', ['p3grid', { on: function (a, b) { return a + b === 6 ? (a % 2 ? 'c' : 'a') : 0; }, leg: [[['a', '합이 6'], ['c', '합이 6 이고 모두 홀수']]] }]],
            [NB('P(B | A) = ' + fr('n(A ∩ B)', 'n(A)') + ' = ' + fr(3, 5)), '36가지는 쓰지 않는다. 조건에 맞는 5가지가 전체다.']], a: fr(3, 5) },
        { k: 'walk', h: '조건을 여사건으로 셀 때', q: '서로 다른 두 개의 주사위를 동시에 던져서 나온 두 눈의 수의 곱이 짝수일 때, 두 눈의 수의 합이 홀수일 확률은?',
          steps: [[NB('36 − 3 × 3 = 27'), '곱이 짝수인 사건을 A 라 하자. 곱이 홀수인 경우는 두 눈이 모두 홀수인 ' + NB('3 × 3 = 9가지') + '이므로 전체에서 뺀다.', ['p3grid', { on: function (a, b) { return a * b % 2 ? 0 : 'a'; }, leg: [[['a', '곱이 짝수: 27가지']]] }]],
            [NB('3 × 3 + 3 × 3 = 18'), '합이 홀수인 사건을 B 라 하자. 한 눈은 홀수, 다른 눈은 짝수인 경우다. 이때 곱은 언제나 짝수이므로 18가지가 모두 A 에 든다.', ['p3grid', { on: function (a, b) { return a * b % 2 ? 0 : (a + b) % 2 ? 'c' : 'a'; }, leg: [[['a', '곱이 짝수'], ['c', '합도 홀수: 18가지']]] }]],
            [NB('P(B | A) = ' + fr(18, 27) + ' = ' + fr(2, 3)), '분모는 조건에 맞는 27가지다.']], a: fr(2, 3) },
        { k: 'walk', h: '공 2개를 동시에 꺼낼 때', q: '빨간 공 3개와 흰 공 2개가 들어 있는 주머니에서 임의로 2개의 공을 동시에 꺼낸다. 꺼낸 2개의 공 중에서 적어도 1개가 빨간 공일 때, 2개가 모두 빨간 공일 확률은?',
          steps: [[NB(cn(5, 2) + ' − ' + cn(2, 2) + ' = 10 − 1 = 9'), '적어도 1개가 빨간 공인 사건을 A 라 하자. 전체 10가지에서 2개가 모두 흰 공인 1가지를 뺀다.', ['p3list', { it: RW2, cols: 5, w: 52, h: 32, r: 10, on: fill([['a', 9]]), leg: [[['a', '적어도 1개가 빨간 공: 9가지']]] }]],
            [NB(cn(3, 2) + ' = 3'), '모두 빨간 공인 사건을 B 라 하자. 빨간 공 3개에서 2개를 고르는 3가지는 모두 A 에 든다.', ['p3list', { it: RW2, cols: 5, w: 52, h: 32, r: 10, on: fill([['c', 3], ['a', 6]]), leg: [[['a', '적어도 1개가 빨간 공'], ['c', '모두 빨간 공']]] }]],
            [NB('P(B | A) = ' + fr(3, 9) + ' = ' + fr(1, 3)), '조건이 없을 때의 확률 ' + fr(3, 10) + ' 보다 조금 크다. 모두 흰 공인 경우가 빠졌기 때문이다.']], a: fr(1, 3) },
        { k: 'walk', h: '세 자리 자연수를 만들 때', q: '1, 2, 3, 4, 5 의 숫자가 하나씩 적힌 5장의 카드 중에서 임의로 3장을 뽑아 일렬로 나열하여 세 자리 자연수를 만든다. 이 자연수가 짝수일 때, 300 보다 클 확률은?',
          steps: [[NB('2 × ' + Pn(4, 2) + ' = 2 × 12 = 24'), '짝수인 사건을 A 라 하자. 일의 자리에 2 또는 4 를 놓고, 나머지 4장에서 2장을 뽑아 백의 자리와 십의 자리에 나열한다.', ['p1line', { rows: [{ c: ['', '', '2'], hot: 2, t: '일의 자리가 2', r: '4 × 3 = 12' }, { c: ['', '', '4'], hot: 2, t: '일의 자리가 4', r: '4 × 3 = 12' }] }]],
            [NB('3 × 3 = 9'), '300 보다 큰 사건을 B 라 하자. 일의 자리가 2 이면 백의 자리에는 3, 4, 5 의 3가지, 십의 자리에는 남은 3가지가 올 수 있다.'],
            [NB('2 × 3 = 6'), '일의 자리가 4 이면 백의 자리에는 3, 5 의 2가지, 십의 자리에는 남은 3가지가 올 수 있다.', ['p1line', { rows: [{ c: ['3·4·5', '', '2'], hot: [0, 2], t: '백의 자리 3가지', r: '3 × 3 = 9' }, { c: ['3·5', '', '4'], hot: [0, 2], t: '백의 자리 2가지', r: '2 × 3 = 6' }], w: 40 }]],
            [NB('P(B | A) = ' + fr('9 + 6', '24') + ' =') + ' ' + NB(fr(15, 24) + ' = ' + fr(5, 8)), '짝수 24개 가운데 300 보다 큰 수는 15개다.']], a: fr(5, 8) },
        { k: 'trap', h: '구하는 사건을 전체에서 세었다', q: '한 개의 주사위를 던져서 나온 눈의 수가 짝수일 때, 그 눈의 수가 소수일 확률은?',
          f: ['p4die', { keep: [2, 4, 6], hot: [2], leg: [[['a', '짝수의 눈'], ['c', '그 가운데 소수의 눈']]] }],
          bad: '소수의 눈은 2, 3, 5 의 3가지이므로 확률은 ' + NB(fr(3, 6) + ' = ' + fr(1, 2)) + ' 이다.',
          good: '짝수의 눈 2, 4, 6 의 3가지 가운데 소수는 2 의 1가지다. 확률은 ' + fr(1, 3) + ' 이다.',
          t: ['분자에는 소수의 눈 전체가 아니라 <em>조건에 맞는 소수의 눈</em>만 온다. 3 과 5 는 소수지만 짝수가 아니므로 이미 지워진 눈이다.', '조건에 맞는 경우를 먼저 적어 놓고, 그 안에서만 찾으면 틀리지 않는다.'] }
      ] },
    // ───────── 2. 표에서 읽기 ─────────
    { id: 'tbl', n: '표에서 읽는 조건부확률', s: '조건에 맞는 줄이나 칸만 본다', ty: ['tbl'], chk: ['P4.tbl'],
      gist: { f: ['p4tab', WAY({ '0,0': 'c', '0,1': 'a', '0,2': 'a' }, { leg: [[['a', '남학생'], ['c', '버스로 오는 남학생']]] })],
        box: ['임의로 뽑은 1명이 조건에 맞을 때 구하는 확률은', fr('조건에 맞으면서 구하는 쪽에도 드는 수', '조건에 맞는 수의 합계')],
        t: ['‘~일 때’로 주어진 줄(또는 칸)만 남기고 나머지는 가린다. 남은 줄의 합계가 분모다.', '그림에서 임의로 뽑은 1명이 남학생일 때, 그 학생이 버스로 올 확률은 ' + NB(fr(8, 18) + ' = ' + fr(4, 9)) + ' 이다.'] },
      cards: [
        { k: 'hook', h: '조건이 되는 줄만 남긴다',
          t0: ['어느 동아리 학생 40명이 학교에 오는 방법을 조사한 표다. 이 40명 중에서 임의로 1명을 뽑는다. 뽑은 학생에 대하여 무엇을 알고 있는지에 따라 볼 곳이 달라진다.'],
          f: ['p4tab', WAY({}, { set: [{ on: { '0,0': 'c', '0,1': 'a', '0,2': 'a' }, leg: [[['a', '남학생'], ['c', '그 가운데 버스']]] }, { on: { '0,0': 'c', '1,0': 'a', '2,0': 'a' }, leg: [[['a', '버스로 오는 학생'], ['c', '그 가운데 남학생']]] }, { on: { '1,0': 'c', '1,1': 'a', '1,2': 'a' }, leg: [[['a', '여학생'], ['c', '그 가운데 버스']]] }] })],
          ctl: { k: 'tabs', o: ['남학생일 때', '버스일 때', '여학생일 때'], v: 0 },
          cap: function (v) { return ['남학생 18명 가운데 버스로 오는 학생은 8명. 버스로 올 확률은 ' + NB(fr(8, 18) + ' = ' + fr(4, 9)), '버스로 오는 20명 가운데 남학생은 8명. 남학생일 확률은 ' + NB(fr(8, 20) + ' = ' + fr(2, 5)), '여학생 22명 가운데 버스로 오는 학생은 12명. 버스로 올 확률은 ' + NB(fr(12, 22) + ' = ' + fr(6, 11))][v]; },
          t: ['남학생이라는 것을 알면 남학생 줄만 본다. 버스로 온다는 것을 알면 버스 칸만 세로로 본다. 분모는 전체 40명이 아니라 남긴 줄이나 칸의 합계다.', '첫째와 둘째는 똑같이 8명을 분자로 쓰지만 분모가 18명과 20명으로 다르다.'] },
        { k: 'rule', h: '표에서 구하는 차례',
          f: ['p4tab', { cn: '', cols: ['$B', '$B^C', '합계'], rows: [{ n: '$A', v: ['a', 'b', 'a + b'] }, { n: '$A^C', v: ['c', 'd', 'c + d'] }], on: { '0,0': 'c', '0,1': 'a', '0,2': 'a' }, leg: [[['a', '조건이 되는', '$A'], ['c', '$A ∩ B']]] }],
          box: ['두 사건 A, B 로 나눈 표에서 각 칸에 드는 수가 그림과 같이 a, b, c, d 이고, 이 가운데 하나를 임의로 뽑을 때', NB('P(B | A) = ' + fr('a', 'a + b')), NB('P(A | B) = ' + fr('a', 'a + c')), NB('(단, a + b ≠ 0, a + c ≠ 0)')],
          ex: ['a = 8, b = 10, c = 12 이면', NB('P(B | A) = ' + fr(8, 18) + ' = ' + fr(4, 9)), NB('P(A | B) = ' + fr(8, 20) + ' = ' + fr(2, 5))],
          t: ['먼저 ‘~일 때’로 주어진 사건의 줄이나 칸을 찾아 표시한다. 그 합계가 분모다.', '표시한 곳 안에서 구하는 사건에도 드는 수를 찾는다. 그 수가 분자다.', '그림은 조건이 A 일 때다. A 의 줄만 보면 합계가 a + b 이고, 그 가운데 B 에도 드는 수는 a 다.'] },
        { k: 'walk', h: '글로 된 조건을 표로 옮기기', q: '어느 학교 학생 50명 중에서 남학생은 28명, 여학생은 22명이다. 이 가운데 수영을 배운 학생은 남학생 12명, 여학생 8명이다. 이 50명 중에서 임의로 뽑은 1명이 수영을 배운 학생일 때, 그 학생이 여학생일 확률은?',
          steps: [['표로 옮긴다.', '남학생과 여학생을 줄에, 수영을 배웠는지를 칸에 놓고 아는 수부터 채운다. 나머지는 줄의 합계에서 빼서 채운다.', ['p4tab', { cn: '(명)', cols: ['배웠다', '안 배웠다', '합계'], rows: [{ n: '남학생', v: [12, 16, 28] }, { n: '여학생', v: [8, 14, 22] }, { n: '합계', v: [20, 30, 50] }] }]],
            [NB('12 + 8 = 20'), '조건은 ‘수영을 배운 학생일 때’다. 배운 학생의 칸만 세로로 본다. 합계는 20명이다.', ['p4tab', { cn: '(명)', cols: ['배웠다', '안 배웠다', '합계'], rows: [{ n: '남학생', v: [12, 16, 28] }, { n: '여학생', v: [8, 14, 22] }, { n: '합계', v: [20, 30, 50] }], on: { '0,0': 'a', '1,0': 'c', '2,0': 'a' }, leg: [[['a', '수영을 배운 학생'], ['c', '그 가운데 여학생']]] }]],
            [NB(fr(8, 20) + ' = ' + fr(2, 5)), '20명 가운데 여학생은 8명이다.']], a: fr(2, 5) },
        { k: 'walk', h: '비율로 주어질 때', q: '어느 학교 학생의 60% 가 여학생이고, 이 학교 학생의 24% 가 봉사 활동에 참여한 여학생이다. 이 학교 학생 중에서 임의로 뽑은 1명이 여학생일 때, 그 학생이 봉사 활동에 참여한 학생일 확률은?',
          steps: [['P(A) = 0.6, P(A ∩ B) = 0.24', '여학생인 사건을 A, 봉사 활동에 참여한 학생인 사건을 B 라 하자. 24% 는 <em>이 학교 학생 전체</em> 가운데 참여한 여학생의 비율이므로 P(A ∩ B) 다.'],
            ['전체를 100명으로 생각한다.', '비율만 주어지면 사람 수를 100명으로 놓고 표를 만들어도 된다. 여학생은 60명, 참여한 여학생은 24명이다.', ['p4tab', { cn: '(명)', cols: ['참여함', '참여 안 함', '합계'], rows: [{ n: '여학생', v: [24, 36, 60] }], on: { '0,0': 'c', '0,1': 'a', '0,2': 'a' } }]],
            [NB('P(B | A) = ' + fr('0.24', '0.6') + ' = ' + fr(24, 60) + ' = ' + fr(2, 5)), '여학생 60명 가운데 24명이다.']], a: fr(2, 5) },
        { k: 'walk', h: '표의 빈칸을 구할 때', q: '어느 반 학생 30명이 축구와 농구 중에서 한 가지씩 골랐다. 축구를 고른 학생은 남학생 9명, 여학생 6명이고, 농구를 고른 남학생은 x명이다. 이 반 학생 중에서 임의로 뽑은 1명이 농구를 고른 학생일 때, 그 학생이 남학생일 확률은 ' + fr(2, 5) + ' 이다. x 의 값은?',
          steps: [[NB('30 − (9 + 6) = 15'), '농구를 고른 학생의 수를 구한다. 조건에 맞는 수의 합계이므로 분모가 된다.', ['p4tab', { cn: '(명)', cols: ['축구', '농구', '합계'], rows: [{ n: '남학생', v: [9, 'x', ''] }, { n: '여학생', v: [6, '', ''] }, { n: '합계', v: [15, 15, 30] }], on: { '0,1': 'c', '1,1': 'a', '2,1': 'a' }, leg: [[['a', '농구를 고른 학생'], ['c', '그 가운데 남학생']]] }]],
            [NB(fr('x', 15) + ' = ' + fr(2, 5)), '농구를 고른 15명 가운데 남학생이 x명일 확률이 ' + fr(2, 5) + ' 다.'],
            ['x = 6', '양변에 15 를 곱한다. 여학생은 ' + NB('15 − 6 = 9명') + '이다.']], a: 'x = 6' },
        { k: 'trap', h: '조건을 거꾸로 읽었다', q: '남학생 18명과 여학생 22명 중에서 버스로 학교에 오는 학생은 남학생 8명, 여학생 12명이다. 이 40명 중에서 임의로 뽑은 1명이 버스로 오는 학생일 때, 그 학생이 남학생일 확률은?',
          f: ['p4tab', WAY({ '0,0': 'c', '1,0': 'a', '2,0': 'a' }, { leg: [[['a', '버스로 오는 학생'], ['c', '그 가운데 남학생']]] })],
          bad: '남학생 18명 가운데 버스로 오는 학생이 8명이므로 확률은 ' + NB(fr(8, 18) + ' = ' + fr(4, 9)) + ' 이다.',
          good: '조건은 ‘버스로 오는 학생일 때’다. 버스로 오는 학생은 ' + NB('8 + 12 = 20명') + '이고 그 가운데 남학생이 8명이므로 확률은 ' + NB(fr(8, 20) + ' = ' + fr(2, 5)) + ' 이다.',
          t: [NB(fr(4, 9) + ' 는') + ' 남학생일 때 버스로 올 확률이다. 문장에서 ‘~일 때’가 어디에 붙어 있는지 보고, 그 줄이나 칸에 먼저 표시를 한 다음 센다.'] }
      ] },
    // ───────── 3. 조건부확률과 여사건 ─────────
    { id: 'comp', n: '조건부확률과 여사건', s: '조건은 그대로 두고 1 에서 뺀다', ty: ['compl'], chk: [],
      gist: { f: ['p3venn', { on: { a: 'g', ab: 'c' }, leg: [[['c', '$A ∩ B'], ['g', '$A ∩ B^C']]] }], box: ['P(A) &gt; 0 인 사건 A 와 사건 B 에 대하여', NB('P(' + AC('B') + ' | A) =') + ' ' + NB('1 − P(B | A)')],
        t: ['A 안은 B 에 드는 부분과 들지 않는 부분으로 나뉜다. A 를 전체 1 로 보므로 두 조건부확률을 더하면 1 이다.'] },
      cards: [
        { k: 'see', h: '같은 조건 안에서는 합이 1',
          t0: ['여학생 22명 가운데 12명은 버스로, 10명은 걸어서 학교에 온다. 이 가운데 임의로 1명을 뽑는다.'],
          f: ['p4tab', { cn: '(명)', cols: ['버스', '도보', '합계'], rows: [{ n: '여학생', v: [12, 10, 22] }], on: { '0,0': 'c', '0,1': 'g', '0,2': 'x' } }],
          t: ['버스로 올 확률과 걸어서 올 확률을 더해 보자.', [NB(fr(12, 22) + ' + ' + fr(10, 22) + ' = ' + fr(22, 22) + ' = 1')], '조건이 여학생으로 같으므로 두 확률의 분모가 같다. 여학생은 둘 가운데 하나에 반드시 드니까 두 확률의 합은 1 이다. 그래서 하나를 알면 다른 하나는 1 에서 빼면 된다.'] },
        { k: 'rule', h: '여사건의 조건부확률',
          f: ['p3venn', { on: { a: 'g', ab: 'c' }, leg: [[['c', '$A ∩ B'], ['g', '$A ∩ B^C']]] }],
          box: ['P(A) &gt; 0 인 사건 A 와 사건 B 에 대하여', NB('P(' + AC('B') + ' | A) =') + ' ' + NB('1 − P(B | A)')],
          ex: ['P(B | A) = ' + fr(3, 7) + ' 이면 ' + NB('P(' + AC('B') + ' | A) = 1 − ' + fr(3, 7) + ' = ' + fr(4, 7))],
          t: ['A 는 A ∩ B 와 A ∩ ' + AC('B') + ' 로 나뉘고, 둘은 서로 배반사건이다.', [NB('P(A) =') + ' ' + NB('P(A ∩ B) + P(A ∩ ' + AC('B') + ')')], '양변을 P(A) 로 나누면 ' + NB('1 = P(B | A) + P(' + AC('B') + ' | A)') + ' 가 된다. 세로 막대의 오른쪽에 있는 조건 A 는 그대로 두고, 왼쪽만 여사건으로 바꾼다.'] },
        { k: 'walk', h: 'A 에서 B 가 아닌 부분을 알 때', q: '두 사건 A, B 에 대하여 P(A) = ' + fr(2, 3) + ', P(A ∩ ' + AC('B') + ') = ' + fr(1, 4) + ' 일 때, P(B | A) 의 값은?',
          steps: [[NB('P(' + AC('B') + ' | A) = ' + fr('P(A ∩ ' + AC('B') + ')', 'P(A)')), '조건 A 를 그대로 두고 ' + AC('B') + ' 의 조건부확률부터 구한다.', ['p3venn', { on: { a: 'g', ab: 'c' }, val: { a: '1/4' }, leg: [[['c', '$A ∩ B'], ['g', '$A ∩ B^C']]] }]],
            [NB(fr(1, 4) + ' ÷ ' + fr(2, 3) + ' =') + ' ' + NB(fr(1, 4) + ' × ' + fr(3, 2) + ' = ' + fr(3, 8)), '주어진 두 값을 넣는다.'],
            [NB('P(B | A) = 1 − ' + fr(3, 8) + ' = ' + fr(5, 8)), '조건이 같은 두 조건부확률의 합은 1 이다.'],
            [NB('P(A ∩ B) = ' + fr(2, 3) + ' − ' + fr(1, 4) + ' = ' + fr(5, 12)), '다른 방법으로 확인해 보자. A 에서 빼서 P(A ∩ B) 를 구하고 P(A) 로 나누면 ' + NB(fr(5, 12) + ' ÷ ' + fr(2, 3) + ' = ' + fr(5, 8)) + ' 로 같다.']], a: fr(5, 8) },
        { k: 'walk', h: '조건 안에서 ‘아닌 것’을 셀 때', q: '서로 다른 두 개의 주사위를 동시에 던져서 나온 두 눈의 수의 합이 8 일 때, 두 눈의 수가 서로 다를 확률은?',
          steps: [['n(A) = 5', '두 눈의 수의 합이 8 인 사건을 A 라 하면 ' + NB('(2, 6)') + ', ' + NB('(3, 5)') + ', ' + NB('(4, 4)') + ', ' + NB('(5, 3)') + ', ' + NB('(6, 2)') + ' 의 5가지다.', ['p3grid', { on: function (a, b) { return a + b === 8 ? 'a' : 0; }, leg: [[['a', '두 눈의 수의 합이 8']]] }]],
            ['두 눈의 수가 같을 확률은 ' + fr(1, 5), '두 눈의 수가 같은 것은 ' + NB('(4, 4)') + ' 의 1가지뿐이다.', ['p3grid', { on: function (a, b) { return a + b === 8 ? (a === b ? 'g' : 'a') : 0; }, leg: [[['a', '합이 8 이고 두 수가 다름'], ['g', '두 수가 같음']]] }]],
            [NB('1 − ' + fr(1, 5) + ' = ' + fr(4, 5)), '조건 A 안에서 1 에서 뺀다.']], a: fr(4, 5) },
        { k: 'trap', h: '조건을 뒤집고 더했다', q: '두 사건 A, B 에 대하여 P(B | A) = ' + fr(4, 9) + ' 일 때, P(B | ' + AC('A') + ') = 1 − ' + fr(4, 9) + ' = ' + fr(5, 9) + ' 라고 해도 되는가?',
          f: ['p4tab', WAY({ '0,0': 'c', '0,1': 'a', '0,2': 'a', '1,0': 'c', '1,1': 'b', '1,2': 'b' }, { rows: [{ n: '남학생', v: [8, 10, 18] }, { n: '여학생', v: [12, 10, 22] }], leg: [[['a', '남학생:', '$A'], ['b', '여학생:', '$A^C'], ['c', '버스:', '$B']]] })],
          bad: 'A 와 ' + AC('A') + ' 는 여사건이므로 두 조건부확률을 더하면 1 이다.',
          good: '안 된다. 그림의 표에서 남학생인 사건을 A, 버스로 오는 사건을 B 라 하면 ' + NB('P(B | A) = ' + fr(8, 18) + ' = ' + fr(4, 9)) + ' 이고 ' + NB('P(B | ' + AC('A') + ') = ' + fr(12, 22) + ' = ' + fr(6, 11)) + ' 이다. 더해도 1 이 아니다.',
          t: ['합이 1 이 되려면 <em>전체가 같아야</em> 한다. 조건이 A 이면 전체는 남학생이고 조건이 ' + AC('A') + ' 이면 전체는 여학생이다. 전체가 서로 다른 두 비율을 더한 값에는 아무 뜻이 없다.', 'P(B | A) 에서 여사건으로 바꾸어 1 에서 뺄 수 있는 것은 세로 막대의 왼쪽에 있는 B 뿐이다. ' + NB('P(' + AC('B') + ' | A) = 1 − ' + fr(4, 9) + ' = ' + fr(5, 9)) + ' 는 맞다.'] }
      ] },
    // ───────── 4. 확률의 곱셈정리 ─────────
    { id: 'mult', n: '확률의 곱셈정리', s: '차례로 일어날 확률은 곱한다', ty: ['mult1', 'seq'], chk: ['P4.mult1', 'P4.seq'],
      gist: { f: ['p4sq', { a: .6, h1: .5, h2: .75, t: { a: '3/5', ac: '2/5', h1: '1/2', h2: '3/4' }, on: { ab: 'c' }, leg: [[['c', '$A ∩ B', '의 확률']]] }],
        box: ['두 사건 A, B 에 대하여 P(A) &gt; 0 일 때', MUL],
        t: ['A 가 일어날 확률에, A 가 일어났을 때 B 가 일어날 확률을 곱하면 두 사건이 함께 일어날 확률이다.', '그림에서 색칠한 직사각형은 가로가 P(A) = ' + fr(3, 5) + ', 세로가 P(B | A) = ' + fr(1, 2) + ' 이므로 넓이가 ' + NB(fr(3, 5) + ' × ' + fr(1, 2) + ' = ' + fr(3, 10)) + ' 이다.'] },
      gk: {
        seq: { f: ['p4bag', { rows: [{ n: '첫 번째에 꺼내기 전', r: 4, w: 2, p: '4/6', pn: '빨간 공' }, { n: '두 번째에 꺼내기 전', r: 3, w: 2, out: ['r'], p: '3/5', pn: '빨간 공' }] }],
          box: ['주머니에서 임의로 공을 1개씩 2번 꺼낸다. 꺼낸 공을 다시 넣지 않을 때, 첫 번째의 사건을 A, 두 번째의 사건을 B 라 하면', NB('P(A ∩ B) = P(A)P(B | A)'), 'P(B | A) 는 A 가 일어난 뒤의 주머니에서 구한다.'],
          t: ['한 번 꺼낼 때마다 주머니 속의 공이 달라진다. 남은 공을 다시 센 다음 확률을 곱한다.', '그림에서 2번 모두 빨간 공이 나올 확률은 ' + NB(fr(4, 6) + ' × ' + fr(3, 5) + ' = ' + fr(2, 5)) + ' 이다.'] }
      },
      cards: [
        { k: 'hook', h: '다시 넣지 않고 2번 꺼내기',
          t0: ['빨간 공 3개와 흰 공 2개가 들어 있는 주머니에서 임의로 공을 1개씩 2번 꺼낸다. 꺼낸 공은 다시 넣지 않는다. 2번 모두 빨간 공이 나올 확률은 얼마일까?'],
          f: ['p4bag', { set: [{ rows: [{ n: '첫 번째에 꺼내기 전', r: 3, w: 2, p: '3/5', pn: '빨간 공' }] }, { rows: [{ n: '첫 번째에 꺼내기 전', r: 3, w: 2, p: '3/5', pn: '빨간 공' }, { n: '두 번째에 꺼내기 전', r: 2, w: 2, out: ['r'], p: '2/4', pn: '빨간 공' }] }] }],
          ctl: { k: 'step', min: 0, max: 1, v: 0 },
          cap: function (v) { return ['공 5개 가운데 빨간 공이 3개. 첫 번째에 빨간 공이 나올 확률은 ' + fr(3, 5), '빨간 공 1개가 빠졌다. 남은 4개 가운데 빨간 공이 2개이므로 확률은 ' + NB(fr(2, 4) + ' = ' + fr(1, 2))][v]; },
          t: ['두 번째 확률은 <em>첫 번째에 빨간 공이 나왔을 때</em>의 조건부확률이다. 처음의 ' + fr(3, 5) + ' 이 두 번째까지 이어지는 비율이 ' + fr(1, 2) + ' 이므로, 둘을 곱한 ' + NB(fr(3, 5) + ' × ' + fr(1, 2) + ' = ' + fr(3, 10)) + ' 이 구하는 확률이다.'] },
        { k: 'rule', h: '확률의 곱셈정리',
          f: ['p4sq', { a: .6, h1: .5, h2: .75, t: { a: '3/5', ac: '2/5', h1: '1/2', h2: '3/4' }, on: { ab: 'c' }, leg: [[['c', '$A ∩ B', '의 확률']]] }],
          box: ['두 사건 A, B 에 대하여', 'P(A) &gt; 0 이면 ' + MUL, 'P(B) &gt; 0 이면 ' + NB('P(A ∩ B) = P(B)P(A | B)')],
          ex: ['P(A) = ' + fr(3, 5) + ', P(B | A) = ' + fr(1, 2) + ' 이면 ' + NB('P(A ∩ B) = ' + fr(3, 5) + ' × ' + fr(1, 2) + ' = ' + fr(3, 10))],
          t: ['조건부확률의 식 ' + CPF + ' 의 양변에 P(A) 를 곱하면 첫째 식이 되고, ' + NB('P(A | B) = ' + fr('P(A ∩ B)', 'P(B)')) + ' 의 양변에 P(B) 를 곱하면 둘째 식이 된다.', '한 변의 길이가 1 인 정사각형의 넓이로도 볼 수 있다. 가로를 P(A) 만큼 자르고, 그 안에서 세로를 P(B | A) 만큼 칠한 직사각형의 넓이가 P(A ∩ B) 이다.'] },
        { k: 'see', h: 'P(B | A) 가 커지면',
          t0: ['P(A) = ' + fr(3, 5) + ' 으로 두고 P(B | A) 의 값을 바꾸어 보자.'],
          f: ['p4sq', { a: .6, h2: .5, t: { a: '3/5' }, on: { ab: 'c' }, nm: ['P(A)', '', 'P(B|A)', ''], one: 1, set: [{ h1: .25, t: { a: '3/5', h1: '1/4' }, in: { ab: '3/20' } }, { h1: .5, t: { a: '3/5', h1: '1/2' }, in: { ab: '3/10' } }, { h1: .75, t: { a: '3/5', h1: '3/4' }, in: { ab: '9/20' } }, { h1: 1, t: { a: '3/5', h1: '1' }, in: { ab: '3/5' } }] }],
          ctl: { k: 'step', min: 0, max: 3, v: 0 },
          cap: function (v) { return NB('P(A ∩ B) = P(A) × P(B | A) =') + ' ' + NB([fr(3, 5) + ' × ' + fr(1, 4) + ' = ' + fr(3, 20), fr(3, 5) + ' × ' + fr(1, 2) + ' = ' + fr(3, 10), fr(3, 5) + ' × ' + fr(3, 4) + ' = ' + fr(9, 20), fr(3, 5) + ' × 1 = ' + fr(3, 5)][v]); },
          t: ['P(B | A) 가 커질수록 색칠한 넓이도 커진다. 가장 클 때는 P(B | A) = 1 일 때, 곧 A 가 일어나면 B 도 반드시 일어날 때다. 이때 P(A ∩ B) 는 P(A) 와 같다.'] },
        { k: 'walk', h: '두 값을 곱해서 구하기', q: '두 사건 A, B 에 대하여 P(A) = ' + fr(3, 8) + ', P(B | A) = ' + fr(2, 3) + ' 일 때, P(A ∩ B) 의 값은?',
          steps: [[MUL, '확률의 곱셈정리를 쓴다. 조건이 되는 사건 A 의 확률을 곱한다.', ['p4name', {}]],
            [NB('P(A ∩ B) = ' + fr(3, 8) + ' × ' + fr(2, 3) + ' = ' + fr(1, 4)), '두 값을 넣고 약분한다. 전체를 8칸으로 보면 A 는 3칸, 그 가운데 ' + fr(2, 3) + ' 인 2칸이 A ∩ B 다.', ['p3bar', { in: blank(8), on: fill([['c', 2], ['a', 1]]), w: 34, leg: [[['c', '$A ∩ B', ': 2칸'], ['a', '$A', '의 나머지: 1칸']]] }]]], a: fr(1, 4) },
        { k: 'walk', h: '조건부확률에서 P(A), P(B) 찾기', q: '두 사건 A, B 에 대하여 P(A ∩ B) = ' + fr(1, 8) + ', P(B | A) = ' + fr(1, 2) + ', P(A | B) = ' + fr(1, 3) + ' 일 때, P(A ∪ B) 의 값은?',
          steps: [[NB(fr(1, 8) + ' = P(A) × ' + fr(1, 2)), MUL + ' 에 아는 값을 넣는다.'],
            ['P(A) = ' + fr(1, 4), '양변에 2 를 곱한다.'],
            [NB(fr(1, 8) + ' = P(B) × ' + fr(1, 3)) + ', ' + NB('P(B) = ' + fr(3, 8)), '이번에는 ' + NB('P(A ∩ B) = P(B)P(A | B)') + ' 에 넣는다. 양변에 3 을 곱한다.'],
            [NB('P(A ∪ B) =') + ' ' + NB(fr(1, 4) + ' + ' + fr(3, 8) + ' − ' + fr(1, 8) + ' = ' + fr(1, 2)), '확률의 덧셈정리를 쓴다.', ['p3venn', { on: { a: 'a', ab: 'c', b: 'b' }, val: { a: '1/8', ab: '1/8', b: '2/8', o: '4/8' } }]]], a: fr(1, 2) },
        { k: 'walk', h: '2번 모두 빨간 공', q: '빨간 공 4개와 흰 공 2개가 들어 있는 주머니에서 임의로 공을 1개씩 2번 꺼낼 때, 2번 모두 빨간 공이 나올 확률은? (단, 꺼낸 공은 다시 넣지 않는다.)',
          steps: [[NB('P(A) = ' + fr(4, 6) + ' = ' + fr(2, 3)), '첫 번째에 빨간 공이 나오는 사건을 A 라 하자. 6개 가운데 빨간 공은 4개다.', ['p4bag', { rows: [{ n: '첫 번째에 꺼내기 전', r: 4, w: 2, p: '4/6', pn: '빨간 공' }] }]],
            ['P(B | A) = ' + fr(3, 5), '두 번째에 빨간 공이 나오는 사건을 B 라 하자. 첫 번째에 빨간 공이 나왔으므로 남은 5개 가운데 빨간 공은 3개다.', ['p4bag', { rows: [{ n: '두 번째에 꺼내기 전', r: 3, w: 2, out: ['r'], p: '3/5', pn: '빨간 공' }] }]],
            [NB('P(A ∩ B) = ' + fr(2, 3) + ' × ' + fr(3, 5) + ' = ' + fr(2, 5)), '확률의 곱셈정리로 곱한다.'],
            [NB(fr(cn(4, 2), cn(6, 2)) + ' = ' + fr(6, 15) + ' = ' + fr(2, 5)), '조합으로 세어도 같다. 2개를 한꺼번에 꺼내서 모두 빨간 공일 확률과 같기 때문이다.']], a: fr(2, 5) },
        { k: 'walk', h: '흰 공 다음에 빨간 공', q: '빨간 공 3개와 흰 공 5개가 들어 있는 주머니에서 임의로 공을 1개씩 2번 꺼낼 때, 첫 번째에는 흰 공이, 두 번째에는 빨간 공이 나올 확률은? (단, 꺼낸 공은 다시 넣지 않는다.)',
          steps: [['P(A) = ' + fr(5, 8), '첫 번째에 흰 공이 나오는 사건을 A 라 하자. 8개 가운데 흰 공은 5개다.', ['p4bag', { rows: [{ n: '첫 번째에 꺼내기 전', r: 3, w: 5, p: '5/8', pn: '흰 공' }] }]],
            ['P(B | A) = ' + fr(3, 7), '두 번째에 빨간 공이 나오는 사건을 B 라 하자. 흰 공이 1개 빠졌으므로 모두 7개이고, 빨간 공은 3개 그대로다.', ['p4bag', { rows: [{ n: '두 번째에 꺼내기 전', r: 3, w: 4, out: ['w'], p: '3/7', pn: '빨간 공' }] }]],
            [NB('P(A ∩ B) = ' + fr(5, 8) + ' × ' + fr(3, 7) + ' = ' + fr(15, 56)), '확률의 곱셈정리로 곱한다. 빨간 공의 수는 그대로여도 전체 개수는 1 줄어든다.']], a: fr(15, 56) },
        { k: 'walk', h: '3번 이어질 때', q: '빨간 공 4개와 흰 공 2개가 들어 있는 주머니에서 임의로 공을 1개씩 3번 꺼낼 때, 3번 모두 빨간 공이 나올 확률은? (단, 꺼낸 공은 다시 넣지 않는다.)',
          steps: [[NB(fr(4, 6) + ' × ' + fr(3, 5)), '2번까지 모두 빨간 공이 나올 확률이다.', ['p4bag', { rows: [{ n: '첫 번째', r: 4, w: 2, p: '4/6' }, { n: '두 번째', r: 3, w: 2, out: ['r'], p: '3/5' }] }]],
            [fr(2, 4), '앞에서 빨간 공이 2번 나왔을 때 세 번째에도 빨간 공이 나올 확률이다. 남은 4개 가운데 빨간 공은 2개다.', ['p4bag', { rows: [{ n: '세 번째', r: 2, w: 2, out: ['r', 'r'], p: '2/4' }] }]],
            [NB(fr(4, 6) + ' × ' + fr(3, 5) + ' × ' + fr(2, 4) + ' =') + ' ' + NB(fr(24, 120) + ' = ' + fr(1, 5)), '앞의 결과가 모두 일어났을 때의 확률을 차례로 곱한다. 조합으로 세어도 ' + NB(fr(cn(4, 3), cn(6, 3)) + ' = ' + fr(4, 20) + ' = ' + fr(1, 5)) + ' 로 같다.']], a: fr(1, 5) },
        { k: 'trap', h: '남은 공을 다시 세지 않았다', q: '당첨 제비 2개를 포함한 10개의 제비 중에서 ' + UP('A, B') + ' 두 사람이 차례로 임의로 1개씩 뽑을 때, 두 사람이 모두 당첨 제비를 뽑을 확률은? (단, 뽑은 제비는 다시 넣지 않는다.)',
          f: ['p4bag', { rows: [{ n: 'A 가 뽑기 전', r: 2, w: 8, p: '2/10', pn: '당첨' }, { n: 'B 가 뽑기 전', r: 1, w: 8, out: ['r'], p: '1/9', pn: '당첨' }], leg: [[['b', '당첨 제비'], ['x', '나머지 제비']]] }],
          bad: '당첨 제비를 뽑을 확률이 ' + fr(2, 10) + ' 이므로 ' + NB(fr(2, 10) + ' × ' + fr(2, 10) + ' = ' + fr(1, 25)) + ' 이다.',
          good: UP('A') + ' 가 당첨 제비를 뽑으면 남은 9개 가운데 당첨 제비는 1개다. ' + NB(fr(2, 10) + ' × ' + fr(1, 9) + ' = ' + fr(1, 45)) + ' 이다.',
          t: ['다시 넣지 않으면 전체 개수와 당첨 제비의 개수가 모두 줄어든다. ' + fr(1, 25) + ' 은 뽑은 제비를 다시 넣을 때의 확률이다.', '문제 끝의 ‘(단, …)’에서 다시 넣는지, 넣지 않는지를 꼭 확인한다.'] }
      ] },
    // ───────── 5. 경우를 나누어 구하기 ─────────
    { id: 'total', n: '경우를 나누어 구하는 확률', s: '길마다 곱하고, 길끼리 더한다', ty: ['relay'], chk: [],
      gist: { f: ['p4tree', RWT({ on: [0, 2] })], box: ['0 &lt; P(A) &lt; 1 인 사건 A 와 사건 B 에 대하여', NB('P(B) = P(A ∩ B) + P(' + AC('A') + ' ∩ B)'), NB('P(B) =') + ' ' + NB('P(A)P(B | A) + P(' + AC('A') + ')P(B | ' + AC('A') + ')')],
        t: ['B 가 일어나는 길을 모두 찾는다. 길마다 가지에 적힌 확률을 곱하고, 길끼리는 더한다.', '그림은 빨간 공 3개와 흰 공 2개에서 임의로 1개씩, 다시 넣지 않고 2번 꺼낼 때다. 두 번째에 빨간 공이 나올 확률은 ' + NB(fr(3, 10) + ' + ' + fr(3, 10) + ' = ' + fr(3, 5)) + ' 이다.'] },
      cards: [
        { k: 'hook', h: '두 번째 공이 빨간 공일 확률',
          t0: ['빨간 공 3개와 흰 공 2개가 들어 있는 주머니에서 임의로 공을 1개씩 2번 꺼낸다. 꺼낸 공은 다시 넣지 않는다. 첫 번째에 무엇이 나왔는지 모를 때, 두 번째에 빨간 공이 나올 확률은 얼마일까?'],
          f: ['p4tree', RWT({ set: [{ lv: 1 }, { lv: 2 }, { lv: 3 }, { on: [0, 2] }] })],
          ctl: { k: 'step', min: 0, max: 3, v: 0 },
          cap: function (v) { return ['첫 번째에는 빨간 공 또는 흰 공이 나온다', '첫 번째 결과에 따라 두 번째 확률이 달라진다', '길을 따라가며 가지의 확률을 곱한다', '두 번째가 빨간 공인 길은 2개: ' + NB(fr(3, 10) + ' + ' + fr(3, 10) + ' = ' + fr(3, 5))][v]; },
          t: ['길을 따라 곱한 값은 그 길대로 일어날 확률이다. 확률의 곱셈정리를 쓴 것이다. 두 길은 동시에 일어날 수 없으므로 더한다. 배반사건의 덧셈정리를 쓴 것이다.'] },
        { k: 'rule', h: '경우를 나누어 더하기',
          f: ['p4sq', { a: .6, h1: .5, h2: .75, t: { a: '3/5', ac: '2/5', h1: '1/2', h2: '3/4' }, in: { ab: '3/10', acb: '3/10' }, on: { ab: 'c', acb: 'b' }, leg: [[['c', '$A ∩ B'], ['b', '$A^C ∩ B']]] }],
          box: ['0 &lt; P(A) &lt; 1 인 사건 A 와 사건 B 에 대하여', NB('P(B) = P(A ∩ B) + P(' + AC('A') + ' ∩ B)'), NB('P(B) =') + ' ' + NB('P(A)P(B | A) + P(' + AC('A') + ')P(B | ' + AC('A') + ')')],
          ex: ['P(A) = ' + fr(3, 5) + ', P(B | A) = ' + fr(1, 2) + ', P(B | ' + AC('A') + ') = ' + fr(3, 4) + ' 이면', NB('P(B) = ' + fr(3, 5) + ' × ' + fr(1, 2) + ' + ' + fr(2, 5) + ' × ' + fr(3, 4) + ' =') + ' ' + NB(fr(3, 10) + ' + ' + fr(3, 10) + ' = ' + fr(3, 5))],
          t: ['B 는 A 와 함께 일어나거나 ' + AC('A') + ' 와 함께 일어난다. 두 경우는 겹치지 않으므로 B 의 확률은 두 확률의 합이다.', '그림에서 한 변의 길이가 1 인 정사각형을 A 의 칸과 ' + AC('A') + ' 의 칸으로 나누었다. 칠한 두 직사각형의 넓이를 더한 것이 P(B) 이다.'] },
        { k: 'see', h: '그림으로 확인하는 2가지 합',
          t0: ['빨간 공 3개와 흰 공 2개가 들어 있는 주머니에서 임의로 공을 1개씩 2번 꺼낸다. 꺼낸 공은 다시 넣지 않는다. 일어날 수 있는 경우를 나뭇가지 모양으로 그렸다.'],
          f: ['p4tree', RWT({})],
          t: ['① 한 점에서 갈라진 가지의 확률을 더하면 1 이다. ' + NB(fr(3, 5) + ' + ' + fr(2, 5) + ' = 1') + ', ' + NB(fr(2, 4) + ' + ' + fr(2, 4) + ' = 1') + ', ' + NB(fr(3, 4) + ' + ' + fr(1, 4) + ' = 1') + ' 이다.',
            '② 오른쪽 끝의 확률을 모두 더해도 1 이다. 일어날 수 있는 길을 빠짐없이 적었다는 뜻이다.', [NB(fr(3, 10) + ' + ' + fr(3, 10) + ' + ' + fr(3, 10) + ' + ' + fr(1, 10) + ' = 1')], '이런 그림을 그린 다음 이 두 합을 확인하면 가지에 잘못 적은 확률을 찾을 수 있다. 오른쪽 끝의 확률은 약분하지 않고 두면 더하기 쉽다.'] },
        { k: 'walk', h: '제비는 먼저 뽑는 것이 유리할까', q: '당첨 제비 2개를 포함한 5개의 제비 중에서 ' + UP('A, B') + ' 두 사람이 이 순서대로 임의로 1개씩 뽑는다. ' + UP('B') + ' 가 당첨 제비를 뽑을 확률은? (단, 뽑은 제비는 다시 넣지 않는다.)',
          steps: [[NB(fr(2, 5) + ' × ' + fr(1, 4) + ' = ' + fr(2, 20)), UP('A') + ' 가 당첨 제비를 뽑고 ' + UP('B') + ' 도 당첨 제비를 뽑는 길이다. 남은 4개 가운데 당첨 제비는 1개다.', ['p4tree', { only: 1, hd: ['A', 'B', '확률'], w1: 44, b: [{ n: '당첨', p: '2/5', c: [{ n: '당첨', p: '1/4', q: '2/20' }, { n: '꽝', p: '3/4', q: '6/20' }] }, { n: '꽝', p: '3/5', c: [{ n: '당첨', p: '2/4', q: '6/20' }, { n: '꽝', p: '2/4', q: '6/20' }] }], on: [0] }]],
            [NB(fr(3, 5) + ' × ' + fr(2, 4) + ' = ' + fr(6, 20)), UP('A') + ' 가 당첨 제비를 뽑지 못하고 ' + UP('B') + ' 가 당첨 제비를 뽑는 길이다. 남은 4개 가운데 당첨 제비는 2개 그대로다.', ['p4tree', { only: 1, hd: ['A', 'B', '확률'], w1: 44, b: [{ n: '당첨', p: '2/5', c: [{ n: '당첨', p: '1/4', q: '2/20' }, { n: '꽝', p: '3/4', q: '6/20' }] }, { n: '꽝', p: '3/5', c: [{ n: '당첨', p: '2/4', q: '6/20' }, { n: '꽝', p: '2/4', q: '6/20' }] }], on: [0, 2] }]],
            [NB(fr(2, 20) + ' + ' + fr(6, 20) + ' = ' + fr(8, 20) + ' = ' + fr(2, 5)), '두 길의 확률을 더한다. 먼저 뽑는 ' + UP('A') + ' 의 확률도 ' + fr(2, 5) + ' 다. 앞사람의 결과를 모르는 동안에는 뽑는 차례가 달라도 당첨 제비를 뽑을 확률이 같다.']], a: fr(2, 5) },
        { k: 'walk', h: '주머니를 고른 다음 공을 꺼낼 때', q: UP('주머니 A') + ' 에는 빨간 공 2개와 흰 공 3개, ' + UP('주머니 B') + ' 에는 빨간 공 4개와 흰 공 1개가 들어 있다. 한 개의 주사위를 던져서 나온 눈의 수가 5 이상이면 ' + UP('주머니 A') + ' 에서, 4 이하이면 ' + UP('주머니 B') + ' 에서 임의로 공 1개를 꺼낼 때, 꺼낸 공이 빨간 공일 확률은?',
          steps: [[NB(fr(1, 3) + ' × ' + fr(2, 5) + ' = ' + fr(2, 15)), '5 이상의 눈은 5, 6 의 2가지이므로 ' + UP('주머니 A') + ' 를 고를 확률은 ' + fr(1, 3) + ' 이다. 여기에 ' + UP('주머니 A') + ' 에서 빨간 공이 나올 확률을 곱한다.', ['p4tree', { only: 1, hd: ['주머니', '공', '확률'], w1: 34, b: [{ n: 'A', p: '1/3', c: [{ n: '빨간 공', p: '2/5', q: '2/15' }, { n: '흰 공', p: '3/5', q: '3/15' }] }, { n: 'B', p: '2/3', c: [{ n: '빨간 공', p: '4/5', q: '8/15' }, { n: '흰 공', p: '1/5', q: '2/15' }] }], on: [0] }]],
            [NB(fr(2, 3) + ' × ' + fr(4, 5) + ' = ' + fr(8, 15)), UP('주머니 B') + ' 를 고를 확률 ' + fr(2, 3) + ' 에 ' + UP('주머니 B') + ' 에서 빨간 공이 나올 확률을 곱한다.', ['p4tree', { only: 1, hd: ['주머니', '공', '확률'], w1: 34, b: [{ n: 'A', p: '1/3', c: [{ n: '빨간 공', p: '2/5', q: '2/15' }, { n: '흰 공', p: '3/5', q: '3/15' }] }, { n: 'B', p: '2/3', c: [{ n: '빨간 공', p: '4/5', q: '8/15' }, { n: '흰 공', p: '1/5', q: '2/15' }] }], on: [0, 2] }]],
            [NB(fr(2, 15) + ' + ' + fr(8, 15) + ' = ' + fr(10, 15) + ' = ' + fr(2, 3)), '빨간 공이 나오는 두 길의 확률을 더한다.']], a: fr(2, 3) },
        { k: 'walk', h: '두 집단의 비율이 다를 때', q: '어느 학교 학생의 60% 는 여학생이고 40% 는 남학생이다. 여학생의 30% 와 남학생의 45% 가 독서 모임에 참여한다. 이 학교 학생 중에서 임의로 뽑은 1명이 독서 모임에 참여하는 학생일 확률은?',
          steps: [[NB('0.6 × 0.3 = 0.18'), '여학생이면서 독서 모임에 참여할 확률이다. 30% 는 여학생 가운데의 비율이므로 조건부확률이다.', ['p4sq', { a: .6, h1: .3, h2: .45, nm: ['여학생', '남학생', '참여', '참여'], ko: 1, t: { a: '0.6', ac: '0.4', h1: '0.3', h2: '0.45' }, in: { ab: '0.18' }, on: { ab: 'c' } }]],
            [NB('0.4 × 0.45 = 0.18'), '남학생이면서 독서 모임에 참여할 확률이다.', ['p4sq', { a: .6, h1: .3, h2: .45, nm: ['여학생', '남학생', '참여', '참여'], ko: 1, t: { a: '0.6', ac: '0.4', h1: '0.3', h2: '0.45' }, in: { ab: '0.18', acb: '0.18' }, on: { ab: 'c', acb: 'b' } }]],
            [NB('0.18 + 0.18 = 0.36'), '두 경우는 겹치지 않으므로 더한다. 30% 와 45% 를 그냥 더하거나 평균을 내면 안 된다. 여학생과 남학생의 비율이 다르기 때문이다.']], a: '0.36' },
        { k: 'trap', h: '길 하나를 빠뜨렸다', q: '흰 공 3개와 검은 공 2개가 들어 있는 주머니에서 임의로 공을 1개씩 2번 꺼낼 때, 두 번째에 검은 공이 나올 확률은? (단, 꺼낸 공은 다시 넣지 않는다.)',
          f: ['p4tree', { hd: ['첫 번째', '두 번째', '확률'], b: [{ n: '흰 공', p: '3/5', c: [{ n: '흰 공', p: '2/4', q: '6/20' }, { n: '검은 공', p: '2/4', q: '6/20' }] }, { n: '검은 공', p: '2/5', c: [{ n: '흰 공', p: '3/4', q: '6/20' }, { n: '검은 공', p: '1/4', q: '2/20' }] }], on: [1, 3] }],
          bad: '첫 번째도 검은 공, 두 번째도 검은 공이므로 ' + NB(fr(2, 5) + ' × ' + fr(1, 4) + ' = ' + fr(1, 10)) + ' 이다.',
          good: '첫 번째에 흰 공이 나온 길도 있다. ' + NB(fr(3, 5) + ' × ' + fr(2, 4) + ' = ' + fr(3, 10)) + ' 을 더하면 ' + NB(fr(1, 10) + ' + ' + fr(3, 10) + ' = ' + fr(2, 5)) + ' 이다.',
          t: ['“두 번째에 검은 공”은 첫 번째에 무엇이 나와도 된다는 뜻이다. 첫 번째 결과로 경우를 나누고, 두 번째가 검은 공인 길을 모두 찾는다.'] }
      ] },
    // ───────── 6. 결과를 알 때 원인의 확률 ─────────
    { id: 'bayes', n: '결과를 알 때 원인의 확률', s: '일어난 결과 안에서 그 길의 비율', ty: ['bayes'], chk: ['P4.bayes'],
      gist: { f: ['p4tree', { hd: ['주머니', '공', '확률'], w1: 34, b: [{ n: 'A', p: '1/2', c: [{ n: '빨간 공', p: '1/5', q: '1/10' }, { n: '흰 공', p: '4/5', q: '4/10' }] }, { n: 'B', p: '1/2', c: [{ n: '빨간 공', p: '3/5', q: '3/10' }, { n: '흰 공', p: '2/5', q: '2/10' }] }], on: [0, 2] }],
        box: ['결과 E 가 일어났을 때 그것이 원인 A 에서 나왔을 확률은 P(E) &gt; 0 일 때', NB('P(A | E) = ' + fr('P(A ∩ E)', 'P(E)')), NB('P(E) =') + ' ' + NB('P(A ∩ E) + P(' + AC('A') + ' ∩ E)')],
        t: ['분모는 그 결과가 나오는 모든 길의 합, 분자는 묻는 길 하나다.', '그림은 두 주머니 ' + UP('A, B') + ' 중에서 임의로 하나를 골라 공 1개를 임의로 꺼낼 때다. 꺼낸 공이 빨간 공일 때, 그 공이 ' + UP('주머니 A') + ' 에서 나왔을 확률은 ' + NB(fr(1, 10) + ' ÷ ' + fr(4, 10) + ' = ' + fr(1, 4)) + ' 이다.'] },
      cards: [
        { k: 'hook', h: '이 공은 어느 주머니에서 나왔을까',
          t0: [UP('주머니 A') + ' 에는 빨간 공 1개와 흰 공 4개, ' + UP('주머니 B') + ' 에는 빨간 공 3개와 흰 공 2개가 들어 있다. 두 주머니 중에서 임의로 하나를 골라 공 1개를 임의로 꺼냈더니 빨간 공이었다. 고른 주머니가 ' + UP('A') + ' 였을 확률은 얼마일까?'],
          f: ['p4tree', { hd: ['주머니', '공', '확률'], w1: 34, b: [{ n: 'A', p: '1/2', c: [{ n: '빨간 공', p: '1/5', q: '1/10' }, { n: '흰 공', p: '4/5', q: '4/10' }] }, { n: 'B', p: '1/2', c: [{ n: '빨간 공', p: '3/5', q: '3/10' }, { n: '흰 공', p: '2/5', q: '2/10' }] }], set: [{ lv: 1 }, { on: [0, 2] }, { on: [0] }] }],
          ctl: { k: 'step', min: 0, max: 2, v: 0 },
          cap: function (v) { return ['공을 보기 전에는 두 주머니의 확률이 ' + fr(1, 2) + ' 로 같다', '빨간 공이 나오는 길은 2개. 합은 ' + NB(fr(1, 10) + ' + ' + fr(3, 10) + ' = ' + fr(4, 10)), '그 가운데 ' + UP('주머니 A') + ' 의 길은 ' + fr(1, 10) + '. 확률은 ' + NB(fr(1, 10) + ' ÷ ' + fr(4, 10) + ' = ' + fr(1, 4))][v]; },
          t: ['빨간 공이 나왔다는 것을 알면 흰 공이 나오는 두 길은 지워진다. 남은 두 길의 합 ' + fr(4, 10) + ' 가 새로운 전체다. ' + UP('주머니 A') + ' 에는 빨간 공이 적으므로, 빨간 공을 보고 나면 ' + UP('A') + ' 였을 확률이 ' + fr(1, 2) + ' 에서 ' + fr(1, 4) + ' 로 줄어든다.'] },
        { k: 'rule', h: '원인을 묻는 조건부확률',
          f: ['p4sq', { a: .5, h1: .2, h2: .6, nm: ['P(A)', 'P(A^C)', 'P(E|A)', 'P(E|A^C)'], t: { a: '1/2', ac: '1/2', h1: '1/5', h2: '3/5' }, in: { ab: '1/10', acb: '3/10' }, on: { ab: 'c', acb: 'b' }, leg: [[['c', '$A ∩ E'], ['b', '$A^C ∩ E']]] }],
          box: ['0 &lt; P(A) &lt; 1, P(E) &gt; 0 인 두 사건 A, E 에 대하여', NB('P(A | E) = ' + fr('P(A ∩ E)', 'P(E)')), NB('P(E) =') + ' ' + NB('P(A)P(E | A) + P(' + AC('A') + ')P(E | ' + AC('A') + ')')],
          ex: ['P(A) = ' + fr(1, 2) + ', P(E | A) = ' + fr(1, 5) + ', P(E | ' + AC('A') + ') = ' + fr(3, 5) + ' 이면', NB('P(A ∩ E) = ' + fr(1, 10)) + ', ' + NB('P(E) = ' + fr(1, 10) + ' + ' + fr(3, 10) + ' = ' + fr(4, 10)), NB('P(A | E) = ' + fr(1, 10) + ' ÷ ' + fr(4, 10) + ' = ' + fr(1, 4))],
          t: ['처음에 주어지는 것은 원인 A 를 알 때 결과 E 의 확률이다. 묻는 것은 거꾸로 결과 E 를 알 때 원인 A 의 확률이다. 조건이 E 로 바뀌었으므로 P(E) 부터 구한다.', '그림에서 칠한 두 직사각형이 E 다. 그 가운데 왼쪽 것이 차지하는 비율이 답이다.'] },
        { k: 'see', h: '조건은 시간의 순서가 아니다',
          t0: ['빨간 공 3개와 흰 공 2개가 들어 있는 주머니에서 임의로 공을 1개씩 2번 꺼낸다. 꺼낸 공은 다시 넣지 않는다. 두 번째에 꺼낸 공이 빨간 공일 때, 첫 번째에 꺼낸 공도 빨간 공이었을 확률을 구해 보자.'],
          f: ['p4tree', RWT({ on: [0, 2] })],
          t: ['두 번째가 빨간 공인 길은 2개이고 확률의 합은 ' + NB(fr(3, 10) + ' + ' + fr(3, 10) + ' = ' + fr(6, 10)) + ' 이다. 그 가운데 첫 번째도 빨간 공인 길은 ' + fr(3, 10) + ' 이다.', [NB(fr(3, 10) + ' ÷ ' + fr(6, 10) + ' = ' + fr(1, 2))],
            '나중에 일어난 일이 먼저 일어난 일의 조건이 되었다. 조건부확률의 조건은 먼저 일어난 일이 아니라 <em>이미 알고 있는 일</em>이다. 처음에 ' + fr(3, 5) + ' 이던 확률이, 두 번째가 빨간 공이라는 것을 알고 나서 ' + fr(1, 2) + ' 로 바뀌었다.'] },
        { k: 'see', h: '사람 수로 바꾸어 보기',
          t0: ['어떤 바이러스에 감염된 사람은 전체의 10% 다. 이 바이러스 검사는 감염된 사람의 90% 를 양성으로, 감염되지 않은 사람의 10% 도 양성으로 잘못 판정한다고 하자. 1000명이 이 비율대로 검사를 받았다고 생각하고 표를 만든다.'],
          f: ['p4tab', { cn: '(명)', cols: ['양성', '음성', '합계'], rows: [{ n: '감염', v: [90, 10, 100] }, { n: '감염 안 됨', v: [90, 810, 900] }, { n: '합계', v: [180, 820, 1000] }], lw: 76, on: { '0,0': 'c', '1,0': 'a', '2,0': 'a' }, leg: [[['a', '양성으로 판정된 사람'], ['c', '그 가운데 감염된 사람']]] }],
          t: ['임의로 뽑은 1명이 양성으로 판정되었을 때, 그 사람이 실제로 감염되었을 확률을 구해 보자. 양성은 모두 180명이고 그 가운데 감염된 사람은 90명이다.', [NB(fr(90, 180) + ' = ' + fr(1, 2))], '검사가 감염된 사람의 90% 를 찾아내는데도 확률은 ' + fr(1, 2) + ' 이다. 감염되지 않은 사람이 900명으로 훨씬 많아서, 그 10% 만 잘못 판정해도 90명이 되기 때문이다.', '비율이 헷갈리면 이렇게 사람 수로 바꾸어 표를 만든다. 식으로 구해도 ' + NB(fr('0.1 × 0.9', '0.1 × 0.9 + 0.9 × 0.1') + ' = ' + fr(1, 2)) + ' 로 같다.'] },
        { k: 'walk', h: '불량품은 어느 기계에서 나왔을까', q: '어느 공장에서 만드는 제품의 80% 는 ' + UP('기계 A') + ' 가, 20% 는 ' + UP('기계 B') + ' 가 만든다. ' + UP('기계 A') + ' 가 만든 제품의 1%, ' + UP('기계 B') + ' 가 만든 제품의 3% 가 불량품이다. 이 공장에서 만든 제품 중에서 임의로 뽑은 1개가 불량품일 때, 그 제품이 ' + UP('기계 B') + ' 가 만든 것일 확률은?',
          steps: [[NB('0.8 × 0.01 = 0.008'), UP('기계 A') + ' 가 만든 불량품일 확률이다. 표는 주어진 비율대로 제품 1000개를 나눈 것이다.', ['p4tab', { cn: '1000개', cols: ['불량품', '정상', '합계'], rows: [{ n: '기계 A', v: [8, 792, 800] }, { n: '기계 B', v: ['', '', 200] }, { n: '합계', v: ['', '', 1000] }], on: { '0,0': 'a' } }]],
            [NB('0.2 × 0.03 = 0.006'), UP('기계 B') + ' 가 만든 불량품일 확률이다.', ['p4tab', { cn: '1000개', cols: ['불량품', '정상', '합계'], rows: [{ n: '기계 A', v: [8, 792, 800] }, { n: '기계 B', v: [6, 194, 200] }, { n: '합계', v: ['', '', 1000] }], on: { '1,0': 'c' } }]],
            [NB('0.008 + 0.006 = 0.014'), '임의로 뽑은 1개가 불량품일 확률이다. 조건이 불량품이므로 이것이 분모가 된다.', ['p4tab', { cn: '1000개', cols: ['불량품', '정상', '합계'], rows: [{ n: '기계 A', v: [8, 792, 800] }, { n: '기계 B', v: [6, 194, 200] }, { n: '합계', v: [14, 986, 1000] }], on: { '0,0': 'a', '1,0': 'c', '2,0': 'a' }, leg: [[['a', '불량품'], ['c', 'B 가 만든 불량품']]] }]],
            [NB(fr('0.006', '0.014') + ' = ' + fr(6, 14) + ' = ' + fr(3, 7)), '분자는 묻는 길인 ' + UP('기계 B') + ' 의 확률이다.']], a: fr(3, 7) },
        { k: 'walk', h: '주사위로 주머니를 고를 때', q: UP('주머니 A') + ' 에는 빨간 공 3개와 흰 공 1개, ' + UP('주머니 B') + ' 에는 빨간 공 1개와 흰 공 3개가 들어 있다. 한 개의 주사위를 던져서 나온 눈의 수가 3 의 배수이면 ' + UP('주머니 A') + ' 에서, 3 의 배수가 아니면 ' + UP('주머니 B') + ' 에서 임의로 공 1개를 꺼낸다. 꺼낸 공이 빨간 공일 때, 그 공이 ' + UP('주머니 A') + ' 에서 나왔을 확률은?',
          steps: [[NB(fr(1, 3) + ' × ' + fr(3, 4) + ' = ' + fr(3, 12)), UP('주머니 A') + ' 를 고르고 빨간 공이 나오는 길이다. 3 의 배수의 눈은 3, 6 의 2가지다.', ['p4tree', { only: 1, hd: ['주머니', '공', '확률'], w1: 34, b: [{ n: 'A', p: '1/3', c: [{ n: '빨간 공', p: '3/4', q: '3/12' }, { n: '흰 공', p: '1/4', q: '1/12' }] }, { n: 'B', p: '2/3', c: [{ n: '빨간 공', p: '1/4', q: '2/12' }, { n: '흰 공', p: '3/4', q: '6/12' }] }], on: [0] }]],
            [NB(fr(2, 3) + ' × ' + fr(1, 4) + ' = ' + fr(2, 12)), UP('주머니 B') + ' 를 고르고 빨간 공이 나오는 길이다.', ['p4tree', { only: 1, hd: ['주머니', '공', '확률'], w1: 34, b: [{ n: 'A', p: '1/3', c: [{ n: '빨간 공', p: '3/4', q: '3/12' }, { n: '흰 공', p: '1/4', q: '1/12' }] }, { n: 'B', p: '2/3', c: [{ n: '빨간 공', p: '1/4', q: '2/12' }, { n: '흰 공', p: '3/4', q: '6/12' }] }], on: [0, 2] }]],
            [NB(fr(3, 12) + ' + ' + fr(2, 12) + ' = ' + fr(5, 12)), '꺼낸 공이 빨간 공일 확률이다. 분모가 된다.'],
            [NB(fr(3, 12) + ' ÷ ' + fr(5, 12) + ' = ' + fr(3, 5)), '빨간 공이 나온 길 가운데 ' + UP('주머니 A') + ' 의 길이 차지하는 비율이다. 두 분수의 분모가 같으면 분자끼리 나누면 된다.']], a: fr(3, 5) },
        { k: 'trap', h: '고를 확률을 그대로 답했다', q: UP('주머니 A') + ' 에는 빨간 공 4개와 흰 공 1개, ' + UP('주머니 B') + ' 에는 빨간 공 1개와 흰 공 4개가 들어 있다. 한 개의 동전을 던져서 앞면이 나오면 ' + UP('주머니 A') + ' 에서, 뒷면이 나오면 ' + UP('주머니 B') + ' 에서 임의로 공 1개를 꺼낸다. 꺼낸 공이 빨간 공일 때, 그 공이 ' + UP('주머니 A') + ' 에서 나왔을 확률은?',
          f: ['p4tree', { hd: ['주머니', '공', '확률'], w1: 34, b: [{ n: 'A', p: '1/2', c: [{ n: '빨간 공', p: '4/5', q: '4/10' }, { n: '흰 공', p: '1/5', q: '1/10' }] }, { n: 'B', p: '1/2', c: [{ n: '빨간 공', p: '1/5', q: '1/10' }, { n: '흰 공', p: '4/5', q: '4/10' }] }], on: [0, 2] }],
          bad: '동전의 앞면이 나올 확률이 ' + fr(1, 2) + ' 이므로 ' + fr(1, 2) + ' 이다.',
          good: '빨간 공이 나오는 두 길의 합은 ' + NB(fr(4, 10) + ' + ' + fr(1, 10) + ' = ' + fr(5, 10)) + ' 이고, 그 가운데 ' + UP('주머니 A') + ' 의 길은 ' + fr(4, 10) + ' 이다. 확률은 ' + NB(fr(4, 10) + ' ÷ ' + fr(5, 10) + ' = ' + fr(4, 5)) + ' 이다.',
          t: [fr(1, 2) + ' 은 공을 보기 전의 확률이다. 빨간 공이 나왔다는 것을 알면, 빨간 공이 많은 ' + UP('주머니 A') + ' 였을 확률이 커진다.', '반대로 분자인 ' + fr(4, 10) + ' 만 답하는 실수도 많다. 그것은 ' + UP('주머니 A') + ' 를 고르고 <em>동시에</em> 빨간 공이 나올 확률이다. 빨간 공이 나올 확률로 나누어야 한다.'] }
      ] },
    // ───────── 7. 독립과 종속 ─────────
    { id: 'indp', n: '사건의 독립과 종속', s: '조건이 붙어도 확률이 그대로다', ty: ['indp'], chk: ['P4.indp'],
      gist: { f: ['p4sq', { a: 2 / 3, h1: .75, h2: .75, t: { a: '2/3', ac: '1/3', h1: '3/4', h2: '3/4' }, in: { ab: '1/2' }, on: { ab: 'c' } }],
        box: ['P(A) &gt; 0, P(B) &gt; 0 인 두 사건 A, B 가 서로 독립이기 위한 필요충분조건은', NB('P(A ∩ B) = P(A)P(B)')],
        t: ['A 가 일어났다는 조건이 붙어도 B 의 확률이 그대로일 때, 두 사건은 서로 독립이다.', '그림은 P(A) = ' + fr(2, 3) + ', P(B) = ' + fr(3, 4) + ' 인 독립인 두 사건이다. ' + NB('P(A ∩ B) = ' + fr(2, 3) + ' × ' + fr(3, 4) + ' = ' + fr(1, 2)) + ' 이다.'] },
      cards: [
        { k: 'hook', h: '알려 주어도 확률이 그대로일 때',
          t0: ['한 개의 주사위를 던졌다. 나온 눈의 수가 5 이상일 확률은 ' + NB(fr(2, 6) + ' = ' + fr(1, 3)) + ' 이다. 결과를 먼저 본 친구가 어떤 말을 해 주면 이 확률은 바뀔까?'],
          f: ['p4die', { set: [{ hot: [5, 6], leg: [[['c', '5 이상의 눈']]] }, { keep: [2, 4, 6], hot: [6], leg: [[['a', '짝수의 눈'], ['c', '그 가운데 5 이상의 눈']]] }, { keep: [4, 5, 6], hot: [5, 6], leg: [[['a', '4 이상의 눈'], ['c', '그 가운데 5 이상의 눈']]] }] }],
          ctl: { k: 'tabs', o: ['모를 때', '짝수일 때', '4 이상일 때'], v: 0 },
          cap: function (v) { return ['6가지 눈 가운데 5, 6 의 2가지. 확률은 ' + fr(1, 3), '짝수의 눈 3가지 가운데 6 의 1가지. 확률은 ' + fr(1, 3) + ' 그대로', '4 이상의 눈 3가지 가운데 5, 6 의 2가지. 확률은 ' + NB(fr(2, 3) + ' 로') + ' 커진다'][v]; },
          t: ['“짝수가 나왔다”는 말은 5 이상일 확률에 아무 영향을 주지 않는다. “4 이상이 나왔다”는 말은 영향을 준다. 앞의 것이 독립, 뒤의 것이 종속이다.'] },
        { k: 'word', h: '독립과 종속의 뜻',
          f: ['p4sq', { a: .6, t: { a: '3/5', ac: '2/5' }, set: [{ h1: .5, h2: .5, t: { a: '3/5', ac: '2/5', h1: '1/2', h2: '1/2' } }, { h1: .5, h2: .25, t: { a: '3/5', ac: '2/5', h1: '1/2', h2: '1/4' } }], on: { ab: 'c', acb: 'b' } }],
          ctl: { k: 'tabs', o: ['독립', '종속'], v: 0 },
          cap: function (v) { return v ? 'A 가 일어났는지에 따라 B 의 확률이 다르다' : 'A 가 일어나도, 일어나지 않아도 B 의 확률이 같다'; },
          box: ['P(A) &gt; 0, P(B) &gt; 0 인 두 사건 A, B 에 대하여', NB('P(B | A) = P(B)'), '일 때, 두 사건 A, B 는 서로 <em>독립</em>이라고 한다. 두 사건 A, B 가 서로 독립이 아닐 때, 두 사건은 서로 <em>종속</em>이라고 한다.'],
          ex: ['한 개의 주사위를 던질 때 짝수의 눈이 나오는 사건 A, 5 이상의 눈이 나오는 사건 B', NB('P(B | A) = ' + fr(1, 3)) + ', ' + NB('P(B) = ' + fr(2, 6) + ' = ' + fr(1, 3)) + ' 이므로 서로 독립'],
          t: ['그림에서 2칸의 높이가 같으면 독립이고 다르면 종속이다. 0 &lt; P(A) &lt; 1 이고 두 사건이 서로 독립이면 ' + NB('P(B | A) = P(B | ' + AC('A') + ') = P(B)') + ' 이다.', 'P(B | A) = P(B) 이면 P(A | B) = P(A) 도 성립한다. 그래서 두 사건은 “서로” 독립이라고 말한다.'] },
        { k: 'rule', h: '두 사건이 서로 독립일 조건',
          f: ['p4sq', { a: 2 / 3, h1: .75, h2: .75, t: { a: '2/3', ac: '1/3', h1: '3/4', h2: '3/4' }, in: { ab: '1/2' }, on: { ab: 'c' } }],
          box: ['P(A) &gt; 0, P(B) &gt; 0 인 두 사건 A, B 가 서로 독립이기 위한 필요충분조건은', NB('P(A ∩ B) = P(A)P(B)')],
          ex: ['서로 독립인 두 사건 A, B 에 대하여 P(A) = ' + fr(2, 3) + ', P(B) = ' + fr(3, 4) + ' 이면', NB('P(A ∩ B) = ' + fr(2, 3) + ' × ' + fr(3, 4) + ' = ' + fr(1, 2))],
          t: ['서로 독립이면 P(B | A) = P(B) 이므로 확률의 곱셈정리에서', [NB('P(A ∩ B) = P(A)P(B | A) = P(A)P(B)')], '거꾸로 P(A ∩ B) = P(A)P(B) 이면', [NB('P(B | A) = ' + fr('P(A ∩ B)', 'P(A)') + ' =') + ' ' + NB(fr('P(A)P(B)', 'P(A)') + ' = P(B)')], '이므로 서로 독립이다. 독립인지 알아볼 때도, 독립임을 알고 계산할 때도 이 식 하나를 쓴다.'] },
        { k: 'walk', h: '독립인지 종속인지 알아보기', q: '1 부터 12 까지의 자연수가 하나씩 적힌 12장의 카드 중에서 임의로 한 장을 뽑을 때, 카드에 적힌 수가 짝수인 사건을 A, 3 의 배수인 사건을 B, 소수인 사건을 C 라 하자. A 와 B, A 와 C 는 각각 서로 독립인가, 종속인가?',
          steps: [[NB('P(A) = ' + fr(6, 12) + ' = ' + fr(1, 2)) + ', ' + NB('P(B) = ' + fr(4, 12) + ' = ' + fr(1, 3)), '짝수는 6장이고, 3 의 배수는 3, 6, 9, 12 의 4장이다.', ['p3row', { n: 12, cols: 6, a: [2, 4, 6, 8, 10, 12], b: [3, 6, 9, 12], leg: [[['a', '짝수'], ['b', '3 의 배수'], ['c', '둘 다']]] }]],
            [NB('P(A ∩ B) = ' + fr(2, 12) + ' = ' + fr(1, 6)) + ', ' + NB('P(A)P(B) = ' + fr(1, 6)), '둘 다인 것은 6 과 12 의 2장이다. 두 값이 같으므로 A 와 B 는 서로 독립이다.'],
            [NB('P(C) = ' + fr(5, 12)) + ', ' + NB('P(A ∩ C) = ' + fr(1, 12)), '소수는 2, 3, 5, 7, 11 의 5장이고, 짝수인 소수는 2 의 1장이다.', ['p3row', { n: 12, cols: 6, a: [2, 4, 6, 8, 10, 12], b: [2, 3, 5, 7, 11], leg: [[['a', '짝수'], ['b', '소수'], ['c', '둘 다']]] }]],
            [NB('P(A)P(C) = ' + fr(1, 2) + ' × ' + fr(5, 12) + ' = ' + fr(5, 24)), fr(1, 12) + ' 과 같지 않으므로 A 와 C 는 서로 종속이다.']], a: 'A 와 B 는 독립, A 와 C 는 종속' },
        { k: 'walk', h: '표에서 독립인지 알아보기', q: '어느 학교 학생 100명에게 교복을 바꾸는 것에 대하여 물었더니 남학생 40명 중에서 24명, 여학생 60명 중에서 36명이 찬성하였다. 이 100명 중에서 임의로 1명을 뽑을 때, 뽑은 학생이 남학생인 사건을 A, 찬성한 학생인 사건을 B 라 하자. 두 사건 A, B 는 서로 독립인가?',
          steps: [[NB('P(B) = ' + fr(60, 100) + ' = ' + fr(3, 5)), '찬성한 학생은 모두 ' + NB('24 + 36 = 60명') + '이다.', ['p4tab', { cn: '(명)', cols: ['찬성', '반대', '합계'], rows: [{ n: '남학생', v: [24, 16, 40] }, { n: '여학생', v: [36, 24, 60] }, { n: '합계', v: [60, 40, 100] }], on: { '2,0': 'b', '2,1': 'b', '2,2': 'b' } }]],
            [NB('P(B | A) = ' + fr(24, 40) + ' = ' + fr(3, 5)), '남학생 줄만 본다.', ['p4tab', { cn: '(명)', cols: ['찬성', '반대', '합계'], rows: [{ n: '남학생', v: [24, 16, 40] }, { n: '여학생', v: [36, 24, 60] }, { n: '합계', v: [60, 40, 100] }], on: { '0,0': 'c', '0,1': 'a', '0,2': 'a' } }]],
            ['P(B | A) = P(B)', '남학생이라는 것을 알아도 찬성할 확률이 그대로이므로 서로 독립이다. 표에서는 두 줄의 비 ' + NB('24 : 16') + ' 과 ' + NB('36 : 24') + ' 가 같은 것으로 나타난다.']], a: '서로 독립이다' },
        { k: 'walk', h: '독립임을 알고 확률 구하기', q: '두 사건 A, B 가 서로 독립이고 P(A) = ' + fr(3, 4) + ', P(A ∩ B) = ' + fr(3, 10) + ' 일 때, P(B) 의 값은?',
          steps: [[NB('P(A ∩ B) = P(A)P(B)'), '서로 독립이므로 함께 일어날 확률은 두 확률의 곱이다.', ['p4sq', { a: .75, h1: .4, h2: .4, t: { a: '3/4' }, in: { ab: '3/10' }, on: { ab: 'c' } }]],
            [NB(fr(3, 10) + ' = ' + fr(3, 4) + ' × P(B)'), '아는 값을 넣는다.'],
            [NB('P(B) = ' + fr(3, 10) + ' × ' + fr(4, 3) + ' = ' + fr(2, 5)), '양변에 ' + fr(4, 3) + ' 를 곱한다.']], a: fr(2, 5) },
        { k: 'see', h: '다시 넣으면 독립, 넣지 않으면 종속',
          t0: ['빨간 공 3개와 흰 공 2개가 들어 있는 주머니에서 임의로 공을 1개씩 2번 꺼낸다. 첫 번째에 빨간 공이 나오는 사건을 A, 두 번째에 빨간 공이 나오는 사건을 B 라 하자. 첫 번째에 빨간 공이 나왔다고 하고, 두 번째에 꺼내기 전의 주머니를 비교해 보자.'],
          f: ['p4bag', { set: [{ rows: [{ n: '첫 번째에 꺼내기 전', r: 3, w: 2, p: '3/5', pn: '빨간 공' }, { n: '다시 넣은 뒤', r: 3, w: 2, p: '3/5', pn: '빨간 공' }] }, { rows: [{ n: '첫 번째에 꺼내기 전', r: 3, w: 2, p: '3/5', pn: '빨간 공' }, { n: '다시 넣지 않았을 때', r: 2, w: 2, out: ['r'], p: '2/4', pn: '빨간 공' }] }] }],
          ctl: { k: 'tabs', o: ['다시 넣을 때', '넣지 않을 때'], v: 0 },
          cap: function (v) { return v ? '첫 번째 결과에 따라 확률이 달라진다: 종속' : '첫 번째 결과와 관계없이 확률이 같다: 독립'; },
          t: ['꺼낸 공을 다시 넣으면 두 번째에도 주머니가 처음과 똑같다. 첫 번째에 무엇이 나왔든 ' + NB('P(B | A) = P(B) = ' + fr(3, 5)) + ' 이다.', '다시 넣지 않으면 ' + NB('P(B | A) = ' + fr(2, 4) + ' = ' + fr(1, 2)) + ' 인데 P(B) 는 ' + fr(3, 5) + ' 이므로 같지 않다.'] },
        { k: 'trap', h: '배반과 독립을 섞었다', q: 'P(A) = ' + fr(1, 2) + ', P(B) = ' + fr(1, 3) + ' 인 두 사건 A, B 가 서로 배반사건이다. A 와 B 는 서로 독립인가?',
          f: ['p3venn', { dis: 1, on: { a: 'a', b: 'b' }, val: { a: '1/2', b: '1/3' } }],
          bad: '겹치는 부분이 없으므로 서로 영향을 주지 않는다. 서로 독립이다.',
          good: 'P(A ∩ B) = 0 인데 ' + NB('P(A)P(B) = ' + fr(1, 6)) + ' 이다. 두 값이 같지 않으므로 서로 종속이다.',
          t: ['A 가 일어나면 B 는 절대로 일어날 수 없다. ' + NB('P(B | A) = 0') + ' 이고 P(B) = ' + fr(1, 3) + ' 이니, A 가 B 에 아주 큰 영향을 준 것이다.', '배반은 <em>함께 일어날 수 없다</em>는 뜻이고, 독립은 <em>확률에 영향을 주지 않는다</em>는 뜻이다. P(A) &gt; 0, P(B) &gt; 0 이면 배반사건은 언제나 서로 종속이다.'] }
      ] },
    // ───────── 8. 독립과 여사건 ─────────
    { id: 'indco', n: '독립인 사건의 여사건과 덧셈정리', s: '한쪽을 뒤집어도 독립이다', ty: ['indep', 'indep2'], chk: ['P4.indep2', 'P4.indep'],
      gist: { f: ['p4sq', { a: 2 / 3, h1: .75, h2: .75, t: { a: '2/3', ac: '1/3', h1: '3/4', h2: '3/4' }, in: { ab: '1/2', acb: '1/4', abc: '1/6', acbc: '1/12' }, on: { ab: 'c', acb: 'b', abc: 'a', acbc: 'x' } }],
        box: ['0 &lt; P(A) &lt; 1, 0 &lt; P(B) &lt; 1 인 두 사건 A, B 가 서로 독립이면 다음 두 사건도 각각 서로 독립이다.', NB('A 와 ' + AC('B')) + ', ' + NB(AC('A') + ' 와 B') + ', ' + NB(AC('A') + ' 와 ' + AC('B'))],
        t: ['어느 한쪽이나 양쪽을 여사건으로 바꾸어도 곱해서 구할 수 있다.'] },
      gk: {
        indep: { f: ['p3venn', { on: { a: 'a', ab: 'c', b: 'b' }, leg: [[['c', '$A ∩ B', '의 확률은 두 확률의 곱']]] }],
          box: ['두 사건 A, B 가 서로 독립이면', NB('P(A ∪ B) =') + ' ' + NB('P(A) + P(B) − P(A)P(B)')],
          t: ['확률의 덧셈정리에서 P(A ∩ B) 를 P(A)P(B) 로 바꾼 식이다. 모르는 확률을 하나 두고 방정식을 푼다.', 'P(A) = ' + fr(1, 3) + ', P(A ∪ B) = ' + fr(3, 5) + ' 이면 ' + NB(fr(3, 5) + ' = ' + fr(1, 3) + ' + P(B) − ' + fr(1, 3) + 'P(B)') + ' 에서 ' + NB('P(B) = ' + fr(2, 5)) + ' 이다.'] }
      },
      cards: [
        { k: 'rule', h: '여사건으로 바꾸어도 독립',
          f: ['p4sq', { a: 2 / 3, h1: .75, h2: .75, t: { a: '2/3', ac: '1/3', h1: '3/4', h2: '3/4' }, in: { ab: '1/2', acb: '1/4', abc: '1/6', acbc: '1/12' }, on: { ab: 'c', acb: 'b', abc: 'a', acbc: 'x' } }],
          box: ['0 &lt; P(A) &lt; 1, 0 &lt; P(B) &lt; 1 인 두 사건 A, B 가 서로 독립이면 다음 두 사건도 각각 서로 독립이다.', NB('A 와 ' + AC('B')) + ', ' + NB(AC('A') + ' 와 B') + ', ' + NB(AC('A') + ' 와 ' + AC('B'))],
          ex: ['서로 독립인 두 사건 A, B 에 대하여 P(A) = ' + fr(2, 3) + ', P(B) = ' + fr(3, 4) + ' 이면', NB('P(A ∩ ' + AC('B') + ') = ' + fr(2, 3) + ' × ' + fr(1, 4) + ' = ' + fr(1, 6)), NB('P(' + AC('A') + ' ∩ B) = ' + fr(1, 3) + ' × ' + fr(3, 4) + ' = ' + fr(1, 4)), NB('P(' + AC('A') + ' ∩ ' + AC('B') + ') = ' + fr(1, 3) + ' × ' + fr(1, 4) + ' = ' + fr(1, 12))],
          t: ['두 사건이 서로 독립이면 정사각형이 바둑판처럼 곧게 나뉜다. 4칸의 넓이는 모두 ' + NB('(가로) × (세로)이다.') + ' 아래 줄은 B, 위 줄은 ' + AC('B') + ' 다.'] },
        { k: 'walk', h: '여사건도 독립임을 확인하기', q: '두 사건 A, B 가 서로 독립일 때, A 와 ' + AC('B') + ' 도 서로 독립임을 보이시오. (단, 0 &lt; P(A) &lt; 1, 0 &lt; P(B) &lt; 1)',
          steps: [[NB('P(A ∩ ' + AC('B') + ') = P(A) − P(A ∩ B)'), 'A 는 A ∩ B 와 A ∩ ' + AC('B') + ' 로 나뉘므로 A 에서 A ∩ B 를 뺀다.', ['p3venn', { on: { a: 'g', ab: 'c' }, leg: [[['c', '$A ∩ B'], ['g', '$A ∩ B^C']]] }]],
            [NB('P(A) − P(A)P(B)'), '서로 독립이므로 P(A ∩ B) = P(A)P(B) 이다.'],
            [NB('P(A){1 − P(B)}'), 'P(A) 로 묶는다.'],
            [NB('P(A)P(' + AC('B') + ')'), NB('1 − P(B) = P(' + AC('B') + ')') + ' 이다. ' + NB('P(A ∩ ' + AC('B') + ') = P(A)P(' + AC('B') + ')') + ' 이므로 A 와 ' + AC('B') + ' 도 서로 독립이다.']], a: NB('P(A ∩ ' + AC('B') + ') = P(A)P(' + AC('B') + ')') },
        { k: 'walk', h: '여사건이 들어간 확률', q: '두 사건 A, B 가 서로 독립이고 P(A) = ' + fr(3, 5) + ', P(B) = ' + fr(1, 4) + ' 일 때, P(' + AC('A') + ' ∩ ' + AC('B') + ') 의 값은?',
          steps: [[NB('P(' + AC('A') + ') = ' + fr(2, 5)) + ', ' + NB('P(' + AC('B') + ') = ' + fr(3, 4)), '여사건의 확률은 1 에서 뺀다.'],
            [NB('P(' + AC('A') + ' ∩ ' + AC('B') + ') = P(' + AC('A') + ')P(' + AC('B') + ')'), 'A 와 B 가 서로 독립이면 ' + AC('A') + ' 와 ' + AC('B') + ' 도 서로 독립이다.', ['p4sq', { a: .6, h1: .25, h2: .25, t: { a: '3/5', ac: '2/5', h1: '1/4', h2: '1/4' }, on: { acbc: 'g' }, leg: [[['g', '$A^C ∩ B^C']]] }]],
            [NB(fr(2, 5) + ' × ' + fr(3, 4) + ' = ' + fr(3, 10)), '두 확률을 곱하고 약분한다.']], a: fr(3, 10) },
        { k: 'rule', h: '독립일 때의 덧셈정리',
          f: ['p4sq', { a: .5, h1: .4, h2: .4, t: { a: '1/2', ac: '1/2', h1: '2/5', h2: '2/5' }, in: { ab: '1/5', acb: '1/5', abc: '3/10' }, on: { ab: 'c', acb: 'b', abc: 'a' }, leg: [[['a', '$A', '만'], ['b', '$B', '만'], ['c', '둘 다']]] }],
          box: ['두 사건 A, B 가 서로 독립이면', NB('P(A ∪ B) =') + ' ' + NB('P(A) + P(B) − P(A)P(B)')],
          ex: ['서로 독립인 두 사건 A, B 에 대하여 P(A) = ' + fr(1, 2) + ', P(B) = ' + fr(2, 5) + ' 이면', NB('P(A ∪ B) = ' + fr(1, 2) + ' + ' + fr(2, 5) + ' − ' + fr(1, 5) + ' = ' + fr(7, 10))],
          t: ['확률의 덧셈정리에서 P(A ∩ B) 를 P(A)P(B) 로 바꾼 것이다.', '그림에서 칠하지 않은 칸은 ' + NB(AC('A') + ' ∩ ' + AC('B')) + ' 이다. 전체 1 에서 그 칸을 빼도 같은 값이 나온다. ' + NB('1 − ' + fr(1, 2) + ' × ' + fr(3, 5) + ' = 1 − ' + fr(3, 10) + ' = ' + fr(7, 10)) + ' 이다.'] },
        { k: 'walk', h: '덧셈정리로 방정식 세우기', q: '두 사건 A, B 가 서로 독립이고 P(A) = ' + fr(1, 3) + ', P(A ∪ B) = ' + fr(3, 5) + ' 일 때, P(B) 의 값은?',
          steps: [[NB('P(A ∪ B) =') + ' ' + NB('P(A) + P(B) − P(A)P(B)'), '확률의 덧셈정리에서 P(A ∩ B) 를 P(A)P(B) 로 바꾼다.', ['p3venn', { on: { a: 'a', ab: 'c', b: 'b' } }]],
            [NB(fr(3, 5) + ' = ' + fr(1, 3) + ' + P(B) − ' + fr(1, 3) + 'P(B)'), '아는 값을 넣는다. 모르는 것은 P(B) 하나다.'],
            [NB(fr(3, 5) + ' − ' + fr(1, 3) + ' = ' + fr(2, 3) + 'P(B)'), '상수항을 옮기고 P(B) 끼리 모은다.'],
            [NB('P(B) = ' + fr(4, 15) + ' × ' + fr(3, 2) + ' = ' + fr(2, 5)), '좌변은 ' + NB(fr(9, 15) + ' − ' + fr(5, 15) + ' = ' + fr(4, 15)) + ' 이다. 양변에 ' + fr(3, 2) + ' 을 곱한다.']], a: fr(2, 5) },
        { k: 'see', h: '두 사람이 자유투를 던질 때',
          t0: ['자유투를 1번 던질 때 성공할 확률이 ' + UP('A') + ' 는 ' + fr(3, 4) + ', ' + UP('B') + ' 는 ' + fr(2, 3) + ' 이다. 두 사람이 성공하는 사건은 서로 독립이다. 두 사람이 1번씩 던진다.'],
          f: ['p4sq', { a: .75, h1: 2 / 3, h2: 2 / 3, nm: ['A 성공', 'A 실패', 'B 성공', 'B 성공'], t: { a: '3/4', ac: '1/4', h1: '2/3', h2: '2/3' }, set: [{ on: { ab: 'c' }, in: { ab: '6/12' } }, { on: { ab: 'c', acb: 'c', abc: 'c' }, in: { ab: '6/12', acb: '2/12', abc: '3/12', acbc: '1/12' } }, { on: { acb: 'c', abc: 'c' }, in: { acb: '2/12', abc: '3/12' } }] }],
          ctl: { k: 'tabs', o: ['둘 다', '적어도 한 명', '한 명만'], v: 0 },
          cap: function (v) { return ['두 사람 모두 성공: ' + NB(fr(3, 4) + ' × ' + fr(2, 3) + ' = ' + fr(1, 2)), '적어도 한 명은 성공: ' + NB('1 − ' + fr(1, 4) + ' × ' + fr(1, 3) + ' = ' + fr(11, 12)), '한 명만 성공: ' + NB(fr(3, 4) + ' × ' + fr(1, 3) + ' + ' + fr(1, 4) + ' × ' + fr(2, 3) + ' = ' + fr(5, 12))][v]; },
          t: ['‘적어도 한 명’의 여사건은 두 사람 모두 실패하는 것이다. 두 사람이 성공하는 사건이 서로 독립이면 실패하는 사건도 서로 독립이므로 ' + NB(fr(1, 4) + ' × ' + fr(1, 3)) + ' 을 1 에서 뺀다.', '‘한 명만’은 두 경우로 나뉜다. ' + UP('A') + ' 만 성공하거나 ' + UP('B') + ' 만 성공한다. 두 경우는 동시에 일어날 수 없으므로 더한다.'] },
        { k: 'trap', h: '독립이라는 말이 없는데 곱했다', q: '두 사건 A, B 에 대하여 P(A) = ' + fr(1, 2) + ', P(B) = ' + fr(2, 3) + ', P(A ∪ B) = ' + fr(3, 4) + ' 일 때, P(A ∩ B) 의 값은?',
          f: ['p3venn', { on: { a: 'a', ab: 'c', b: 'b' }, val: { a: '1/12', ab: '5/12', b: '3/12', o: '3/12' } }],
          bad: NB('P(A ∩ B) = P(A)P(B) =') + ' ' + NB(fr(1, 2) + ' × ' + fr(2, 3) + ' = ' + fr(1, 3)) + ' 이다.',
          good: '두 사건이 서로 독립이라는 말이 없다. 확률의 덧셈정리로 구하면 ' + NB('P(A ∩ B) =') + ' ' + NB(fr(1, 2) + ' + ' + fr(2, 3) + ' − ' + fr(3, 4) + ' = ' + fr(5, 12)) + ' 이다.',
          t: ['P(A ∩ B) = P(A)P(B) 는 두 사건이 서로 독립일 때만 쓸 수 있다. 이 문제에서는 ' + NB(fr(5, 12) + ' ≠ ' + fr(1, 3)) + ' 이므로 두 사건은 서로 종속이다.', '문제에 ‘서로 독립’이라는 말이 있는지 먼저 찾는다. 없으면 덧셈정리나 조건부확률로 구한다.'] }
      ] },
    // ───────── 9. 독립시행의 확률 ─────────
    { id: 'trial', n: '독립시행의 확률', s: '일어날 자리를 고르고, 확률을 곱한다', ty: ['trial'], chk: ['P4.trial'],
      gist: { f: ['p4seq', { rows: [{ c: ['o', 'o', 'x', 'x'] }, { c: ['o', 'x', 'o', 'x'] }, { c: ['o', 'x', 'x', 'o'] }, { c: ['x', 'o', 'o', 'x'] }, { c: ['x', 'o', 'x', 'o'] }, { c: ['x', 'x', 'o', 'o'] }], two: 1, w: 28, note: '4번 가운데 2번 일어나는 순서: 6가지', nc: INK }],
        box: ['한 번의 시행에서 사건 A 가 일어날 확률이 ' + NB('p (0 &lt; p &lt; 1)') + ' 일 때, 이 시행을 n번 반복하는 독립시행에서 사건 A 가 r번 일어날 확률은', NB(Cn('n', 'r') + ' ' + sp('p', 'r') + sp('(1 − p)', 'n − r')), NB('(단, r = 0, 1, 2, …, n)')],
        t: ['r번 일어나는 자리를 고르는 경우의 수에, 한 순서의 확률을 곱한다.', '한 개의 주사위를 4번 던질 때 3 의 배수의 눈이 2번 나올 확률은 ' + NB(Cn(4, 2) + ' × ' + sp('(' + fr(1, 3) + ')', 2) + ' × ' + sp('(' + fr(2, 3) + ')', 2) + ' = ' + fr(8, 27)) + ' 이다.'] },
      cards: [
        { k: 'hook', h: '3번 던져서 6 의 눈이 2번',
          t0: ['한 개의 주사위를 3번 던질 때, 6 의 눈이 2번 나올 확률을 구해 보자. 6 의 눈이 나오면 ○, 다른 눈이 나오면 ×로 적는다.'],
          f: ['p4seq', { set: [{ hd: ['1번째', '2번째', '3번째'], rh: '확률', w: 44, rows: [{ c: ['o', 'o', 'x'], r: '5/216' }] }, { hd: ['1번째', '2번째', '3번째'], rh: '확률', w: 44, rows: [{ c: ['o', 'o', 'x'], r: '5/216' }, { c: ['o', 'x', 'o'], r: '5/216' }, { c: ['x', 'o', 'o'], r: '5/216' }] }], h: 30 }],
          ctl: { k: 'step', min: 0, max: 1, v: 0 },
          cap: function (v) { return v ? '순서는 3가지이고 확률이 모두 같다. 더하면 ' + NB('3 × ' + fr(5, 216) + ' = ' + fr(5, 72)) : '이 순서대로 나올 확률은 ' + NB(fr(1, 6) + ' × ' + fr(1, 6) + ' × ' + fr(5, 6) + ' = ' + fr(5, 216)); },
          t: ['주사위를 던질 때마다 앞의 결과는 다음 결과에 영향을 주지 않는다. 그래서 확률을 그대로 곱할 수 있다.', '○의 자리가 어디든 곱하는 수는 ' + NB(fr(1, 6)) + ' 이 2번, ' + NB(fr(5, 6)) + ' 가 1번으로 같다. 세 순서는 동시에 일어날 수 없으므로 더한다.'] },
        { k: 'word', h: '독립시행',
          f: ['p4seq', { hd: ['1번째', '2번째', '3번째', '4번째'], w: 50, h: 30, rows: [{ c: ['o', 'x', 'x', 'o'] }, { c: ['1/6', '5/6', '5/6', '1/6'] }], note: '한 개의 주사위를 4번 던질 때 (○: 6 의 눈)', nc: INK }],
          box: ['동일한 시행을 반복할 때, 각 시행에서 일어나는 사건이 서로 독립인 경우 이러한 시행을 <em>독립시행</em>이라고 한다.'],
          rh: ['시행', '독립시행인가'],
          rows: [['한 개의 주사위를 4번 던진다.', '그렇다. 던질 때마다 6 의 눈이 나올 확률이 ' + fr(1, 6) + ' 로 같다.'], ['주머니에서 임의로 공을 1개씩 꺼내고, 꺼낸 공을 다시 넣는다.', '그렇다. 주머니가 늘 처음과 같다.'], ['주머니에서 임의로 공을 1개씩 꺼내고, 꺼낸 공을 다시 넣지 않는다.', '아니다. 앞의 결과에 따라 확률이 달라진다.']],
          t: ['독립시행에서는 시행마다 확률이 같고 서로 영향을 주지 않는다. 그래서 각 시행의 확률을 차례로 곱하면 그 순서대로 일어날 확률이 된다.'] },
        { k: 'rule', h: '독립시행의 확률',
          f: ['p4seq', { rows: [{ c: ['o', 'o', 'x', 'x'] }, { c: ['o', 'x', 'o', 'x'] }, { c: ['o', 'x', 'x', 'o'] }, { c: ['x', 'o', 'o', 'x'] }, { c: ['x', 'o', 'x', 'o'] }, { c: ['x', 'x', 'o', 'o'] }], two: 1, w: 28, note: '4번 가운데 2번 일어나는 순서: 6가지', nc: INK }],
          box: ['한 번의 시행에서 사건 A 가 일어날 확률이 ' + NB('p (0 &lt; p &lt; 1)') + ' 일 때, 이 시행을 n번 반복하는 독립시행에서 사건 A 가 r번 일어날 확률은', NB(Cn('n', 'r') + ' ' + sp('p', 'r') + sp('(1 − p)', 'n − r')), NB('(단, r = 0, 1, 2, …, n)')],
          ex: ['한 개의 주사위를 4번 던질 때 3 의 배수의 눈이 2번 나올 확률은 p = ' + fr(1, 3) + ', n = 4, r = 2 이므로', NB(Cn(4, 2) + ' × ' + sp('(' + fr(1, 3) + ')', 2) + ' × ' + sp('(' + fr(2, 3) + ')', 2) + ' =') + ' ' + NB('6 × ' + fr(4, 81) + ' = ' + fr(8, 27))],
          rh: ['식의 부분', '뜻'],
          rows: [[Cn('n', 'r'), 'n번 가운데 A 가 일어나는 r번의 자리를 고르는 경우의 수'], [sp('p', 'r'), 'A 가 일어나는 r번의 확률을 곱한 것'], [sp('(1 − p)', 'n − r'), 'A 가 일어나지 않는 나머지 (n − r)번의 확률을 곱한 것']],
          t: ['두 지수를 더하면 언제나 시행한 횟수 n 이 된다. 식을 세운 다음 확인해 본다.'] },
        { k: 'see', h: '횟수마다의 확률을 막대로',
          t0: ['한 번의 시행에서 사건 A 가 일어날 확률이 p 인 시행을 4번 반복한다. A 가 일어난 횟수마다 확률을 구해 막대로 나타냈다.'],
          f: ['p4bar', { n: 4, set: [{ p: [1, 2] }, { p: [1, 3] }, { p: [2, 3] }] }],
          ctl: { k: 'tabs', o: ['p 는 1/2', 'p 는 1/3', 'p 는 2/3'], v: 0 },
          cap: function (v) { return ['p = ' + fr(1, 2) + ' 일 때: 2번을 가운데로 양쪽이 같다', 'p = ' + fr(1, 3) + ' 일 때: 적게 일어나는 쪽으로 치우친다', 'p = ' + fr(2, 3) + ' 일 때: 많이 일어나는 쪽으로 치우친다'][v]; },
          t: ['p = ' + fr(1, 3) + ' 일 때 막대 5개의 확률을 모두 더해 보자.', [NB(fr('16 + 32 + 24 + 8 + 1', '81') + ' = 1')], '0번부터 4번까지 가운데 하나는 반드시 일어나므로 합은 1 이다.', '이항정리로 보아도 같다. ' + NB(sp('{p + (1 − p)}', 4)) + ' 을 전개한 식의 각 항이 막대 하나하나의 확률인데, 괄호 안이 1 이므로 모두 더하면 1 이다.'] },
        { k: 'walk', h: '한 번의 확률부터 구하기', q: '한 개의 주사위를 4번 던질 때, 5 이상의 눈이 3번 나올 확률은?',
          steps: [['p = ' + fr(1, 3) + ', 1 − p = ' + fr(2, 3), '한 번 던질 때 5 이상의 눈은 5, 6 의 2가지이므로 확률은 ' + NB(fr(2, 6) + ' = ' + fr(1, 3)) + ' 이다.', ['p4die', { keep: [5, 6], hot: [5, 6], leg: [[['c', '5 이상의 눈']]] }]],
            [NB(Cn(4, 3) + ' = 4'), '4번 가운데 5 이상의 눈이 나오는 3번의 자리를 고른다.', ['p4seq', { rows: [{ c: ['o', 'o', 'o', 'x'] }, { c: ['o', 'o', 'x', 'o'] }, { c: ['o', 'x', 'o', 'o'] }, { c: ['x', 'o', 'o', 'o'] }], two: 1, w: 28 }]],
            [NB(Cn(4, 3) + ' × ' + sp('(' + fr(1, 3) + ')', 3) + ' × ' + fr(2, 3) + ' =') + ' ' + NB('4 × ' + fr(2, 81) + ' = ' + fr(8, 81)), '나오지 않는 횟수는 ' + NB('4 − 3 = 1번') + '이므로 ' + fr(2, 3) + ' 를 1번 곱한다.']], a: fr(8, 81) },
        { k: 'walk', h: '동전을 여러 번 던질 때', q: '한 개의 동전을 5번 던질 때, 앞면이 2번 나올 확률은?',
          steps: [[NB('p = ' + fr(1, 2)) + ', ' + NB('1 − p = ' + fr(1, 2)), '한 번 던질 때 앞면이 나올 확률과 뒷면이 나올 확률이 같다.'],
            [NB(Cn(5, 2) + ' = 10'), '5번 가운데 앞면이 나오는 2번의 자리를 고른다.'],
            [NB('10 × ' + sp('(' + fr(1, 2) + ')', 2) + ' × ' + sp('(' + fr(1, 2) + ')', 3) + ' =') + ' ' + NB(fr(10, 32) + ' = ' + fr(5, 16)), 'p 와 1 − p 가 모두 ' + fr(1, 2) + ' 이면 어느 순서든 확률이 ' + NB(sp('(' + fr(1, 2) + ')', 5) + ' = ' + fr(1, 32)) + ' 이다.', ['p4bar', { n: 5, p: [1, 2], hot: [2], xt: '앞면이 나온 횟수' }]]], a: fr(5, 16) },
        { k: 'trap', h: '자리를 고르는 수를 빠뜨렸다', q: '한 개의 주사위를 3번 던질 때, 6 의 눈이 1번 나올 확률은?',
          f: ['p4seq', { hd: ['1번째', '2번째', '3번째'], rh: '확률', w: 44, h: 30, rows: [{ c: ['o', 'x', 'x'], r: '25/216' }, { c: ['x', 'o', 'x'], r: '25/216' }, { c: ['x', 'x', 'o'], r: '25/216' }] }],
          bad: '6 의 눈이 1번, 다른 눈이 2번이므로 ' + NB(fr(1, 6) + ' × ' + sp('(' + fr(5, 6) + ')', 2) + ' = ' + fr(25, 216)) + ' 이다.',
          good: NB(fr(25, 216) + ' 는') + ' 한 가지 순서의 확률이다. 6 의 눈이 나오는 자리는 ' + NB(Cn(3, 1) + ' = 3가지') + '이므로 ' + NB('3 × ' + fr(25, 216) + ' = ' + fr(25, 72)) + ' 이다.',
          t: ['“첫 번째에만 6 의 눈이 나올 확률”을 물었다면 ' + NB(fr(25, 216) + ' 가') + ' 맞다. 차례를 정하지 않고 횟수만 물으면 자리를 고르는 수 ' + Cn('n', 'r') + ' 을 꼭 곱한다.'] },
        { k: 'trap', h: '독립시행이 아닌데 썼다', q: '빨간 공 3개와 흰 공 2개가 들어 있는 주머니에서 임의로 공을 1개씩 3번 꺼낼 때, 빨간 공이 2번 나올 확률은? (단, 꺼낸 공은 다시 넣지 않는다.)',
          f: ['p4bag', { rows: [{ n: '첫 번째', r: 3, w: 2, p: '3/5', pn: '빨간 공' }, { n: '두 번째', r: 2, w: 2, out: ['r'], p: '2/4', pn: '빨간 공' }] }],
          bad: NB(Cn(3, 2) + ' × ' + sp('(' + fr(3, 5) + ')', 2) + ' × ' + fr(2, 5) + ' = ' + fr(54, 125)) + ' 이다.',
          good: '다시 넣지 않으면 꺼낼 때마다 확률이 달라지므로 독립시행이 아니다. 3개를 한꺼번에 꺼내는 것으로 보고 조합으로 세면 ' + NB(fr(cn(3, 2) + ' × ' + cn(2, 1), cn(5, 3)) + ' = ' + fr(6, 10) + ' = ' + fr(3, 5)) + ' 이다.',
          t: [NB(fr(54, 125) + ' 는') + ' 꺼낸 공을 다시 넣을 때의 확률이다. 독립시행의 식을 쓰기 전에, 시행마다 확률이 그대로인지부터 확인한다.'] }
      ] },
    // ───────── 10. 적어도 · 이상 ─────────
    { id: 'atleast', n: '‘적어도’와 ‘이상’이 있는 독립시행', s: '횟수로 나누어 더하거나 1 에서 뺀다', ty: [], chk: [],
      gist: { f: ['p4bar', { n: 4, p: [1, 2], hot: [1, 2, 3, 4], xt: '앞면이 나온 횟수' }], box: ['한 번의 시행에서 사건 A 가 일어날 확률이 ' + NB('p (0 &lt; p &lt; 1)') + ' 일 때, 이 시행을 n번 반복하는 독립시행에서 A 가 적어도 1번 일어날 확률은', NB('1 − ' + sp('(1 − p)', 'n'))],
        t: ['‘이상’, ‘이하’는 횟수마다의 확률을 더한다. 더할 것이 많으면 여사건의 확률을 1 에서 뺀다.', '그림은 한 개의 동전을 4번 던질 때다. 앞면이 적어도 1번 나올 확률은 ' + NB('1 − ' + fr(1, 16) + ' = ' + fr(15, 16)) + ' 이다.'] },
      cards: [
        { k: 'hook', h: '막대를 골라서 더하기',
          t0: ['한 개의 동전을 4번 던질 때, 앞면이 나온 횟수마다의 확률을 막대로 나타냈다. 물음에 따라 더할 막대가 달라진다.'],
          f: ['p4bar', { n: 4, p: [1, 2], xt: '앞면이 나온 횟수', set: [{ hot: [3, 4] }, { hot: [0, 1] }, { hot: [1, 2, 3, 4] }] }],
          ctl: { k: 'tabs', o: ['3번 이상', '1번 이하', '적어도 1번'], v: 0 },
          cap: function (v) { return ['3번 또는 4번: ' + NB(fr(4, 16) + ' + ' + fr(1, 16) + ' = ' + fr(5, 16)), '0번 또는 1번: ' + NB(fr(1, 16) + ' + ' + fr(4, 16) + ' = ' + fr(5, 16)), '0번만 빼면 된다: ' + NB('1 − ' + fr(1, 16) + ' = ' + fr(15, 16))][v]; },
          t: ['앞면이 3번 나오는 사건과 4번 나오는 사건은 동시에 일어날 수 없다. 서로 배반사건이므로 확률을 더한다.', '더할 막대가 많으면 남은 막대를 1 에서 뺀다. 모든 막대의 합이 1 이기 때문이다.'] },
        { k: 'rule', h: '적어도 1번 일어날 확률',
          f: ['p4seq', { hd: ['1번째', '2번째', '3번째'], rh: '확률', w: 44, h: 30, rows: [{ c: ['x', 'x', 'x'], r: '125/216', k: 'a' }], note: '이 한 가지만 전체에서 뺀다', nc: INK }],
          box: ['한 번의 시행에서 사건 A 가 일어날 확률이 ' + NB('p (0 &lt; p &lt; 1)') + ' 일 때, 이 시행을 n번 반복하는 독립시행에서 A 가 적어도 1번 일어날 확률은', NB('1 − ' + sp('(1 − p)', 'n'))],
          ex: ['한 개의 주사위를 3번 던질 때 6 의 눈이 적어도 1번 나올 확률은 p = ' + fr(1, 6) + ', n = 3 이므로', NB('1 − ' + sp('(' + fr(5, 6) + ')', 3) + ' =') + ' ' + NB('1 − ' + fr(125, 216) + ' = ' + fr(91, 216))],
          t: ['‘적어도 1번’의 여사건은 ‘1번도 일어나지 않는다’이다. n번 모두 일어나지 않을 확률은 1 − p 를 n번 곱한 ' + NB(sp('(1 − p)', 'n')) + ' 이다.'] },
        { k: 'walk', h: '2번 이상 성공할 확률', q: '자유투를 1번 던질 때 성공할 확률이 ' + fr(3, 4) + ' 인 농구 선수가 자유투를 3번 던질 때, ' + NB('2번 이상') + ' 성공할 확률은? (단, 각 자유투의 결과는 서로 독립이다.)',
          steps: [[NB(Cn(3, 2) + ' × ' + sp('(' + fr(3, 4) + ')', 2) + ' × ' + fr(1, 4) + ' = ' + fr(27, 64)), '2번 성공할 확률이다.', ['p4bar', { n: 3, p: [3, 4], hot: [2], only: 1, xt: '성공한 횟수' }]],
            [NB(sp('(' + fr(3, 4) + ')', 3) + ' = ' + fr(27, 64)), '3번 모두 성공할 확률이다.'],
            [NB(fr(27, 64) + ' + ' + fr(27, 64) + ' = ' + fr(54, 64) + ' = ' + fr(27, 32)), '두 사건은 서로 배반사건이므로 더한다.', ['p4bar', { n: 3, p: [3, 4], hot: [2, 3], xt: '성공한 횟수' }]]], a: fr(27, 32) },
        { k: 'walk', h: '횟수를 비교하는 조건', q: '한 개의 동전을 5번 던질 때, 앞면이 나온 횟수가 뒷면이 나온 횟수보다 클 확률은?',
          steps: [['x &gt; 5 − x', '앞면이 나온 횟수를 x 라 하면 뒷면이 나온 횟수는 5 − x 이다.'],
            ['x = 3, 4, 5', 'x &gt; ' + fr(5, 2) + ' 이고 x 는 0 이상 5 이하의 정수다.', ['p4bar', { n: 5, p: [1, 2], hot: [3, 4, 5], nv: 1, xt: '앞면이 나온 횟수' }]],
            [NB(fr(Cn(5, 3) + ' + ' + Cn(5, 4) + ' + ' + Cn(5, 5), '32') + ' = ' + fr(16, 32) + ' = ' + fr(1, 2)), '어느 순서든 확률이 ' + fr(1, 32) + ' 이므로 자리를 고르는 수만 더한다. ' + NB('10 + 5 + 1 = 16') + ' 이다.', ['p4bar', { n: 5, p: [1, 2], hot: [3, 4, 5], xt: '앞면이 나온 횟수' }]]], a: fr(1, 2) },
        { k: 'walk', h: '몇 번을 던져야 할까', q: '한 개의 동전을 n번 던질 때, 앞면이 적어도 1번 나올 확률이 ' + fr(9, 10) + ' 보다 크게 되는 자연수 n 의 최솟값은?',
          steps: [[NB('1 − ' + sp('(' + fr(1, 2) + ')', 'n') + ' &gt; ' + fr(9, 10)), '앞면이 적어도 1번 나올 확률은 1 에서 n번 모두 뒷면이 나올 확률을 뺀 것이다.'],
            [NB(sp('(' + fr(1, 2) + ')', 'n') + ' &lt; ' + fr(1, 10)), '1 과 거듭제곱을 옮겨 정리한다.'],
            [NB(sp(2, 'n') + ' &gt; 10'), '양변이 모두 양수이므로 역수를 취하면 부등호의 방향이 바뀐다.'],
            ['n = 4', NB(sp(2, 3) + ' = 8') + ', ' + NB(sp(2, 4) + ' = 16') + ' 이므로 n 은 4 이상이다. 4번 던지면 확률은 ' + NB('1 − ' + fr(1, 16) + ' = ' + fr(15, 16)) + ' 이다.', ['p4bar', { n: 4, p: [1, 2], hot: [1, 2, 3, 4], xt: '앞면이 나온 횟수' }]]], a: '4' },
        { k: 'trap', h: '‘적어도 1번’을 ‘1번’으로 읽었다', q: '한 개의 주사위를 2번 던질 때, 1 의 눈이 적어도 1번 나올 확률은?',
          f: ['p4bar', { n: 2, p: [1, 6], hot: [1, 2], xt: '1 의 눈이 나온 횟수' }],
          bad: NB(Cn(2, 1) + ' × ' + fr(1, 6) + ' × ' + fr(5, 6) + ' = ' + fr(10, 36) + ' = ' + fr(5, 18)) + ' 이다.',
          good: '1번 나오는 경우와 2번 나오는 경우를 모두 더해야 한다. 1 에서 1번도 나오지 않을 확률을 빼면 ' + NB('1 − ' + sp('(' + fr(5, 6) + ')', 2) + ' = 1 − ' + fr(25, 36) + ' = ' + fr(11, 36)) + ' 이다.',
          t: [NB(fr(10, 36) + ' 은') + ' 꼭 1번만 나올 확률이다. 2번 모두 나올 확률 ' + fr(1, 36) + ' 을 더하면 ' + fr(11, 36) + ' 이 된다. ‘적어도’가 있으면 막대 하나가 아니라 여러 개를 더하는 문제다.'] }
      ] },
    // ───────── 11. 독립시행의 활용 ─────────
    { id: 'use', n: '독립시행의 활용', s: '횟수를 x 로 놓고, 마지막 경기를 따로 본다', ty: ['move'], chk: ['P4.trial'],
      gist: { f: ['p4walk', { n: 5, up: 2, dn: 1, lo: -5, hi: 10, k: 3, goal: 4, tk: 5, leg: [[['c', '앞면 3번'], ['a', '뒷면 2번']]] }],
        box: ['한 시행을 n번 반복하는 독립시행에서 사건 A 가 일어난 횟수를 x 라 하면', '일어나지 않은 횟수는 ' + NB('n − x'), '주어진 조건을 x 의 방정식으로 바꾼 다음 독립시행의 확률을 구한다.'],
        t: ['그림에서 한 개의 동전을 5번 던져 앞면이면 +2, 뒷면이면 −1 만큼 옮긴다. ' + NB('2x − (5 − x) = 4') + ' 에서 x = 3 이다.', '확률은 ' + NB(Cn(5, 3) + ' × ' + sp('(' + fr(1, 2) + ')', 5) + ' = ' + fr(5, 16)) + ' 이다.'] },
      cards: [
        { k: 'see', h: '수직선 위를 옮겨 다니는 점',
          t0: ['수직선 위의 원점에 점 ' + UP('P') + ' 가 있다. 한 개의 동전을 던져서 앞면이 나오면 점 ' + UP('P') + ' 를 양의 방향으로 2만큼, 뒷면이 나오면 음의 방향으로 1만큼 이동시킨다. 동전을 5번 던졌을 때, 앞면이 나온 횟수에 따라 점 ' + UP('P') + ' 의 좌표가 어떻게 달라지는지 보자.'],
          f: ['p4walk', { n: 5, up: 2, dn: 1, lo: -5, hi: 10, tk: 5, leg: [[['c', '앞면: 오른쪽으로 2'], ['a', '뒷면: 왼쪽으로 1']]] }],
          ctl: { k: 'step', min: 0, max: 5, v: 3, lab: function (v) { return '앞면 ' + v + '번'; } },
          cap: function (v) { return '좌표는 ' + NB('2 × ' + v + ' − 1 × ' + (5 - v) + ' = ' + (3 * v - 5 < 0 ? '−' + (5 - 3 * v) : 3 * v - 5)); },
          t: ['앞면이 나온 횟수가 정해지면 뒷면이 나온 횟수도 정해진다. 어떤 차례로 나왔는지는 마지막 좌표에 영향을 주지 않는다. 그래서 <em>횟수만</em> 알면 된다.', '앞면이 x번 나오면 뒷면은 (5 − x)번 나오므로 좌표는 ' + NB('2x − (5 − x) = 3x − 5') + ' 이다.'] },
        { k: 'walk', h: '점의 좌표가 정해졌을 때', q: '수직선 위의 원점에 점 ' + UP('P') + ' 가 있다. 한 개의 동전을 던져서 앞면이 나오면 점 ' + UP('P') + ' 를 양의 방향으로 2만큼, 뒷면이 나오면 음의 방향으로 1만큼 이동시킨다. 동전을 5번 던졌을 때, 점 ' + UP('P') + ' 의 좌표가 4 일 확률은?',
          steps: [[NB('2x − (5 − x) = 4'), '앞면이 나온 횟수를 x 라 하면 뒷면이 나온 횟수는 5 − x 이다. 좌표가 4 라는 조건을 식으로 쓴다.'],
            ['x = 3', NB('3x − 5 = 4') + ' 를 푼다. 앞면이 3번, 뒷면이 2번 나와야 한다.', ['p4walk', { n: 5, up: 2, dn: 1, lo: -5, hi: 10, k: 3, goal: 4, tk: 5, leg: [[['c', '앞면 3번'], ['a', '뒷면 2번']]] }]],
            [NB(Cn(5, 3) + ' × ' + sp('(' + fr(1, 2) + ')', 3) + ' × ' + sp('(' + fr(1, 2) + ')', 2) + ' =') + ' ' + NB(fr(10, 32) + ' = ' + fr(5, 16)), '독립시행의 확률을 구한다.', ['p4bar', { n: 5, p: [1, 2], hot: [3], xt: '앞면이 나온 횟수' }]]], a: fr(5, 16) },
        { k: 'walk', h: '점수를 얻고 잃을 때', q: '한 개의 주사위를 던져서 3 의 배수의 눈이 나오면 3점을 얻고, 그 외의 눈이 나오면 1점을 잃는 놀이가 있다. 주사위를 4번 던졌을 때, 얻은 점수의 합이 4점일 확률은?',
          steps: [[NB('3x − (4 − x) = 4'), '3 의 배수의 눈이 나온 횟수를 x 라 하면 다른 눈이 나온 횟수는 4 − x 이다. 잃는 점수는 뺀다.'],
            ['x = 2', NB('4x − 4 = 4') + ' 를 푼다. 3 의 배수의 눈이 2번 나와야 한다.', ['p4walk', { n: 4, up: 3, dn: 1, lo: -4, hi: 12, k: 2, goal: 4, tk: 4, leg: [[['c', '3 의 배수의 눈 2번'], ['a', '다른 눈 2번']]] }]],
            [NB(Cn(4, 2) + ' × ' + sp('(' + fr(1, 3) + ')', 2) + ' × ' + sp('(' + fr(2, 3) + ')', 2) + ' =') + ' ' + NB(fr(24, 81) + ' = ' + fr(8, 27)), '한 번 던질 때 3 의 배수의 눈이 나올 확률은 ' + fr(1, 3) + ' 이다.', ['p4bar', { n: 4, p: [1, 3], hot: [2], xt: '3 의 배수의 눈이 나온 횟수' }]]], a: fr(8, 27) },
        { k: 'walk', h: '경우를 나눈 다음 독립시행', q: '한 개의 주사위를 1번 던져서 나온 눈의 수가 5 이상이면 한 개의 동전을 3번 던지고, 4 이하이면 한 개의 동전을 2번 던진다. 앞면이 2번 나올 확률은?',
          steps: [[NB(fr(1, 3) + ' × ' + Cn(3, 2) + sp('(' + fr(1, 2) + ')', 3) + ' = ' + fr(1, 3) + ' × ' + fr(3, 8) + ' = ' + fr(1, 8)), '5 이상의 눈이 나올 확률은 ' + fr(1, 3) + ' 이다. 이때 동전을 3번 던져서 앞면이 2번 나올 확률을 곱한다.', ['p4tree', { only: 1, hd: ['주사위', '앞면', '확률'], w1: 58, w2: 60, b: [{ n: '5 이상', p: '1/3', c: [{ n: '2번', p: '3/8', q: '1/8' }, { n: '2번 아님', p: '5/8', q: '5/24' }] }, { n: '4 이하', p: '2/3', c: [{ n: '2번', p: '1/4', q: '1/6' }, { n: '2번 아님', p: '3/4', q: '1/2' }] }], on: [0] }]],
            [NB(fr(2, 3) + ' × ' + Cn(2, 2) + sp('(' + fr(1, 2) + ')', 2) + ' = ' + fr(2, 3) + ' × ' + fr(1, 4) + ' = ' + fr(1, 6)), '4 이하의 눈이 나올 확률은 ' + fr(2, 3) + ' 이다. 동전을 2번 던져서 모두 앞면이 나올 확률을 곱한다.', ['p4tree', { only: 1, hd: ['주사위', '앞면', '확률'], w1: 58, w2: 60, b: [{ n: '5 이상', p: '1/3', c: [{ n: '2번', p: '3/8', q: '1/8' }, { n: '2번 아님', p: '5/8', q: '5/24' }] }, { n: '4 이하', p: '2/3', c: [{ n: '2번', p: '1/4', q: '1/6' }, { n: '2번 아님', p: '3/4', q: '1/2' }] }], on: [0, 2] }]],
            [NB(fr(1, 8) + ' + ' + fr(1, 6) + ' =') + ' ' + NB(fr(3, 24) + ' + ' + fr(4, 24) + ' = ' + fr(7, 24)), '두 경우는 동시에 일어날 수 없으므로 더한다.']], a: fr(7, 24) },
        { k: 'see', h: '우승은 마지막 경기에서 정해진다',
          t0: [UP('A, B') + ' 두 사람이 시합을 하여 먼저 2번 이기는 사람이 우승한다. 매 경기에서 ' + UP('A') + ' 가 이길 확률은 ' + fr(3, 5) + ' 이고 비기는 경우는 없다. 각 경기의 결과는 서로 독립이다. ' + UP('A') + ' 가 우승하는 경우를 모두 적어 보자.'],
          f: ['p4seq', { hd: ['1경기', '2경기', '3경기'], rh: '확률', w: 46, h: 30, rows: [{ c: ['승', '승', '-'], r: '9/25' }, { c: ['승', '패', '승'], r: '18/125' }, { c: ['패', '승', '승'], r: '18/125' }], win: 1 }],
          t: ['2번째 경기에서 우승하면 3번째 경기는 하지 않는다. 세 경우 모두 <em>마지막 경기는 ' + UP('A') + ' 의 승리</em>다. 우승하는 순간 시합이 끝나기 때문이다.',
            '3번째 경기에서 우승하려면 앞의 2경기에서 1번만 이기고, 3번째 경기를 이겨야 한다. 확률은 다음과 같다.', [NB(Cn(2, 1) + ' × ' + fr(3, 5) + ' × ' + fr(2, 5) + ' × ' + fr(3, 5) + ' = ' + fr(36, 125))], '따라서 ' + UP('A') + ' 가 우승할 확률은 ' + NB(fr(9, 25) + ' + ' + fr(36, 125) + ' = ' + fr(81, 125)) + ' 이다.'] },
        { k: 'walk', h: '시합이 중간에 있을 때', q: '두 팀 ' + UP('A, B') + ' 가 시합을 하여 먼저 4번 이기는 팀이 우승한다. 지금까지 ' + UP('A') + ' 팀이 2번, ' + UP('B') + ' 팀이 1번 이겼다. 매 경기에서 각 팀이 이길 확률은 ' + fr(1, 2) + ' 로 같고 비기는 경우는 없을 때, ' + UP('A') + ' 팀이 우승할 확률은? (단, 각 경기의 결과는 서로 독립이다.)',
          steps: [[NB(sp('(' + fr(1, 2) + ')', 2) + ' = ' + fr(1, 4)), UP('A') + ' 팀은 2번 더 이기면 우승한다. 다음 2경기를 모두 이기는 경우다.', ['p4seq', { hd: ['4경기', '5경기', '6경기', '7경기'], rh: '확률', w: 42, h: 30, rows: [{ c: ['승', '승', '-', '-'], r: '1/4' }], win: 1 }]],
            [NB(Cn(2, 1) + ' × ' + sp('(' + fr(1, 2) + ')', 3) + ' = ' + fr(1, 4)), '6번째 경기에서 우승하는 경우다. 앞의 2경기에서 1번만 이기고 6번째 경기를 이긴다.', ['p4seq', { hd: ['4경기', '5경기', '6경기', '7경기'], rh: '확률', w: 42, h: 30, rows: [{ c: ['승', '패', '승', '-'], r: '1/8' }, { c: ['패', '승', '승', '-'], r: '1/8' }], win: 1 }]],
            [NB(Cn(3, 1) + ' × ' + sp('(' + fr(1, 2) + ')', 4) + ' = ' + fr(3, 16)), '7번째 경기에서 우승하는 경우다. 앞의 3경기에서 1번만 이기고 7번째 경기를 이긴다.', ['p4seq', { hd: ['4경기', '5경기', '6경기', '7경기'], rh: '확률', w: 42, h: 30, rows: [{ c: ['승', '패', '패', '승'], r: '1/16' }, { c: ['패', '승', '패', '승'], r: '1/16' }, { c: ['패', '패', '승', '승'], r: '1/16' }], win: 1 }]],
            [NB(fr(1, 4) + ' + ' + fr(1, 4) + ' + ' + fr(3, 16) + ' = ' + fr(11, 16)), '세 경우는 동시에 일어날 수 없으므로 더한다. 앞서고 있으므로 ' + fr(1, 2) + ' 보다 크다.']], a: fr(11, 16) },
        { k: 'trap', h: '마지막 경기를 정해 두지 않았다', q: UP('A, B') + ' 두 사람이 시합을 하여 먼저 2번 이기는 사람이 우승한다. 매 경기에서 ' + UP('A') + ' 가 이길 확률은 ' + fr(1, 2) + ' 이고 비기는 경우는 없을 때, 3번째 경기에서 ' + UP('A') + ' 가 우승할 확률은? (단, 각 경기의 결과는 서로 독립이다.)',
          f: ['p4seq', { hd: ['1경기', '2경기', '3경기'], w: 46, h: 30, rw: 116, rows: [{ c: ['승', '패', '승'], t: '3번째에 우승' }, { c: ['패', '승', '승'], t: '3번째에 우승' }, { c: ['승', '승', '패'], t: '2번째에 이미 우승', k: 'a' }], win: 1 }],
          bad: '3번 가운데 2번 이기면 되므로 ' + NB(Cn(3, 2) + ' × ' + sp('(' + fr(1, 2) + ')', 3) + ' = ' + fr(3, 8)) + ' 이다.',
          good: '앞의 2경기에서 1번만 이기고 3번째 경기를 이겨야 한다. ' + NB(Cn(2, 1) + ' × ' + sp('(' + fr(1, 2) + ')', 2) + ' × ' + fr(1, 2) + ' = ' + fr(1, 4)) + ' 이다.',
          t: [Cn(3, 2) + ' 에는 1번째와 2번째 경기를 이긴 경우까지 들어 있다. 그때는 2번째 경기에서 이미 우승이 정해져 3번째 경기를 하지 않는다.', '몇 번째 경기에서 끝나는지 묻는 문제는 마지막 경기의 결과를 먼저 정해 놓고, 그 앞의 경기에서만 자리를 고른다.'] }
      ] },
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
    // 닫는 따옴표와 거기 붙은 조사 사이에서도 줄이 바뀔 수 있다(“모두 뒷면” / 의). 짧은 따옴표 말(‘~일 때’가)은 통째로, 긴 것은 끝 낱말부터 조사까지 묶는다.
    return (out + s.slice(i)).replace(/“[^”<>]{1,9}”[가-힣]*|‘[^’<>]{1,9}’[가-힣]*|[^\s“”‘’<>]+[”’][가-힣]+/g, function (q) { return '<span class="nbu">' + q + '</span>'; });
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
  P4T.forEach(function (T) { T.cards.forEach(tidyCard); if (T.gist) tidyCard(T.gist); Object.keys(T.gk || {}).forEach(function (k) { tidyCard(T.gk[k]); }); });
  L.add('P4', P4T);
  })();

  // ══════════ 확률과 통계 · 확률분포 ══════════
  (function () {
  /* 표본공간의 원소마다 실수를 하나씩 대응시키는 그림.
     o = { it: ['HT', …](H 앞면, T 뒷면), val: [원소마다의 값…], vs: [값…], on: 칠할 값, note, leg, set } */
  F.p5map = function (o, v) {
    o = mg(o, v);
    var hit = function (q) { return Array.isArray(o.on) ? o.on.indexOf(q) >= 0 : o.on === q; }, n = o.it.length, h = n > 5 ? 22 : 28, H = n * h + 12, y0 = 24, k = o.it[0].length, r = n > 5 ? 8 : 9.5, dx = 2 * r + 4, bw = Math.max(74, k * dx + 18), xl = 24 + bw / 2, xr = 244, m = o.vs.length, s = '', back = '';
    s += tx(xl, 15, '일어날 수 있는 결과', { z: 12 }) + tx(xr, 15, 'X 의 값', { z: 12 });
    s += rc(xl - bw / 2, y0, bw, H, fW, GRY, 1.3, 14) + rc(xr - 23, y0, 46, H, fW, GRY, 1.3, 14);
    o.vs.forEach(function (q, j) { var on = hit(q), y = y0 + H * (j + .5) / m; if (on) s += rc(xr - 14, y - 12, 28, 24, K.fAMB, AMB, 1.6, 6); s += mt(xr, y + 5, String(q), { z: 16, b: on }); });
    o.it.forEach(function (t, i) {
      var y = y0 + 6 + h * (i + .5), j = o.vs.indexOf(o.val[i]), on = hit(o.val[i]), c;
      if (on) s += rc(xl - bw / 2 + 5, y - h / 2 + 1.5, bw - 10, h - 3, K.fAMB, AMB, 1.4, 7);
      for (c = 0; c < k; c++) s += tok(xl + (c - (k - 1) / 2) * dx, y, t.charAt(c), r);
      back += ar(xl + bw / 2 + 4, y, xr - 28, y0 + H * (j + .5) / m, on ? RED : GRY, on ? 1.9 : 1.2);
    });
    return p3tail(o, y0 + H + 2, back + s);
  };
  /* 가질 수 있는 값을 수직선에. o = { rows: [{ n: 이름, d: [떨어진 값…] 또는 s: [이어진 구간의 두 끝], lo, hi, tk: [눈금에 쓸 수…], more: 1 이면 오른쪽으로 끝없이 이어진다 }], note, leg, set } */
  F.p5nl = function (o, v) {
    o = mg(o, v);
    var y = 0, s = '', X = 26, W = 236;
    o.rows.forEach(function (R) {
      var u = W / (R.hi - R.lo), xv = function (q) { return X + (q - R.lo) * u; }, Y = y + 42;
      s += tx(150, y + 16, R.n, { z: 12.5 }) + ar(X - 12, Y, X + W + 20, Y, INK, 1.4);
      if (R.s) s += ln(xv(R.s[0]), Y, xv(R.s[1]), Y, BLU, 6) + ci(xv(R.s[0]), Y, 5, BLU) + ci(xv(R.s[1]), Y, 5, BLU);
      (R.d || []).forEach(function (q) { s += ci(xv(q), Y, 5.5, RED); });
      (R.tk || R.d).forEach(function (q) { s += (R.s ? ln(xv(q), Y - 4, xv(q), Y + 4, INK, 1.1) : '') + mt(xv(q), Y + 21, String(q), { z: 14 }); });
      if (R.more) s += mt(X + W + 4, Y + 20, '…', { z: 14 });
      y = Y + 26;
    });
    return p3tail(o, y - 2, s);
  };
  /* 기호의 두 자리에 이름을 붙인 그림. o = { s: 앞의 글자, a, b: 두 자리의 글자, ta, tb: 그 뜻 } */
  F.p5name = function (o) {
    var y = 36, z = 32, W = [mwm(o.s + '(', z), mwm(o.a, z), mwm(', ', z), mwm(o.b, z)], x0 = 150 - (W[0] + W[1] + W[2] + W[3] + 11) / 2, xa = x0 + W[0] + W[1] / 2, xb = x0 + W[0] + W[1] + W[2] + W[3] / 2, la = o.xa || 78, l2 = o.xb || 214;
    return svg(y + 48, mt(x0, y, o.s + '(', { z: z, a: 's' }) + mt(x0 + W[0], y, o.a, { z: z, a: 's', b: 1, c: BLU }) + mt(x0 + W[0] + W[1], y, ',', { z: z, a: 's' }) + mt(x0 + W[0] + W[1] + W[2], y, o.b, { z: z, a: 's', b: 1, c: RED }) + mt(xb + W[3] / 2 + 1, y, ')', { z: z, a: 's' }) +
      ln(xa, y + 8, la + 12, y + 25, BLU, 1.4) + tx(la, y + 40, o.ta, { z: 12.5, c: BLU }) + ln(xb, y + 8, l2 - 6, y + 25, RED, 1.4) + tx(l2, y + 40, o.tb, { z: 12.5, c: RED }));
  };
  /* 확률분포를 나타낸 표. 맨 윗줄은 확률변수의 값.
     o = { xn: 확률변수(처음 값 X), x: [값…], rows: [{ n: 줄 이름, v: [칸…], s: 합계 칸 }], sum: 0 이면 합계 칸이 없다, hot: [칠할 칸…], hs: 1 이면 합계 칸도 칠한다, lw: 이름 칸의 너비, cw, z, leg, note, set } */
  F.p5tab = function (o, v) {
    o = mg(o, v);
    var n = o.x.length, sum = o.sum !== 0, nc = n + (sum ? 1 : 0), lw = o.lw || 62, cw = Math.min(o.cw || 46, (294 - lw) / nc), x0 = (300 - lw - nc * cw) / 2 + lw, y = 5, s = '', z = o.z || (cw < 40 ? 13 : 14.5), hot = o.hot || [];
    [{ n: o.xn || 'X', v: o.x, s: '합계', top: 1 }].concat(o.rows).forEach(function (R) {
      var all = R.v.concat(R.s === undefined ? [] : [R.s]), h = all.some(function (q) { return /\//.test(String(q)); }) ? 37 : 26, j, c, on;
      s += wr(x0 - 7, y + h / 2 + 5, R.n, { a: 'e', z: /[가-힣]/.test(R.n) ? 12 : 13.5, c: R.top ? RED : BLU });
      for (j = 0; j < nc; j++) {
        c = j < n ? R.v[j] : R.s; if (c === undefined) continue; on = j < n ? hot.indexOf(j) >= 0 : !R.top && o.hs;
        s += rc(x0 + j * cw + 1.5, y, cw - 3, h - 3, on ? K.fAMB : R.top ? K.fRED : j === n ? K.fGRY : fW, on ? AMB : R.top || j === n ? 'none' : GRY, on ? 1.7 : .8, 4) + (c === '' ? '' : wr(x0 + (j + .5) * cw, y + h / 2 + 3.5, c, { z: /[가-힣]/.test(String(c)) ? 12 : z, b: on || R.top }));
      }
      y += h;
    });
    return p3tail(o, y - 1, s);
  };
  /* 이산확률변수의 확률분포를 나타낸 막대그래프.
     o = { x: [값…], p: [확률(수)…], t: [막대 위에 쓰는 확률], xl: [값 대신 아래에 쓰는 글], hot: [칠할 번호…], lo, hi: 가로축의 두 끝, mx: 세로축의 가장 큰 확률, H: 그림의 높이, xn, yn: 두 축의 이름,
           nv: 1 이면 확률을 적지 않는다, only: 1 이면 칠한 막대에만 적는다, ct: 평균(받침점), ctt: 받침점 옆의 글, sd: [평균, 표준편차, 글], leg, note, set } */
  F.p5bar = function (o, v) {
    o = mg(o, v);
    var lo = o.lo === undefined ? Math.min.apply(null, o.x) : o.lo, hi = o.hi === undefined ? Math.max.apply(null, o.x) : o.hi, H = o.H || 88, X = 34, W = 240, Y = o.nv ? 26 : 48, B = Y + H, pd = o.pd || .75, u = W / (hi - lo + 2 * pd), top = o.mx || Math.max.apply(null, o.p), bw = Math.min(26, u * .58), hot = o.hot, s = '', yl = B + (o.ct === undefined ? 18 : 30), y = yl + 4;
    function xv(q) { return X + (q - lo + pd) * u; }
    if (o.dn || !o.nv && o.t && o.x.some(function (q, i) { return o.t[i] !== '' && xv(q) < 104 && o.p[i] / top * H > H - 14; })) { Y += 8; B += 8; yl += 8; y += 8; }   // 세로축 이름 밑에 높은 막대가 오면 조금 내린다
    o.x.forEach(function (q, i) {
      var h = Math.max(1.5, o.p[i] / top * H), on = !hot || hot.indexOf(i) >= 0, x = xv(q);
      s += rc(x - bw / 2, B - h, bw, h, on ? K.fBLU : fW, on ? BLU : GRY, on ? 1.6 : 1.1, 2) + (o.nv || (o.only && !on) || !o.t || o.t[i] === '' ? '' : wr(x, B - h - (/\//.test(o.t[i]) ? 12 : 7), o.t[i], { z: 13, b: on, c: on ? BLU : INK })) + mt(x, yl, String(o.xl ? o.xl[i] : q).replace('-', '−'), { z: 14.5, b: on && !!hot });
    });
    s += ar(X, B + 6, X, 8, INK, 1.4) + ar(X - 6, B, 285, B, INK, 1.4) + wr(X + 7, 15, o.yn || 'P(X = x)', { z: 13, a: 's' }) + xnm(o.xn || 'x', B + 4.5);
    if (o.ct !== undefined) { var c = xv(o.ct); s += pa('M' + r1(c) + ' ' + (B + 1) + 'l-7.5 13h15z', RED, RED, 1); if (o.ctt) { s += wr(c, yl + 21, o.ctt, { z: 13.5, c: RED, b: 1 }); y = yl + 25; } }
    if (o.sd) { var a = xv(o.sd[0]), d = xv(o.sd[0] + o.sd[1]) - a; y += 12; s += ln(a, y - 5, a, y + 5, GRN, 1.4) + ar(a, y, a + d, y, GRN, 1.8) + ar(a, y, a - d, y, GRN, 1.8) + wr(a, y + 18, o.sd[2], { z: 13, c: GRN, b: 1 }); y += 22; }
    return p3tail(o, y, s);
  };
  /* 이항분포 B(n, p) 의 막대그래프(막대가 많을 때).
     o = { n, p: 확률(수), x: [가로축의 두 끝], tk: 눈금의 간격, tl: [[자리, 글]…](눈금의 글을 직접 정할 때), hot: [칠할 처음 값, 끝 값], cv: 1 이면 평균과 분산이 같은 정규분포곡선을 겹친다, ym: 세로축의 가장 큰 확률, ct: 1 이면 평균에 점선, t: 오른쪽 위의 이름, xn, H, leg, note, set } */
  F.p5bin = function (o, v) {
    o = mg(o, v);
    var n = o.n, p = o.p, q = 1 - p, lo = o.x ? o.x[0] : 0, hi = o.x ? o.x[1] : n, X = 26, W = 246, H = o.H || 92, ft = /\//.test(o.t || ''), Y = ft ? 38 : 30, B = Y + H, u = W / (hi - lo + 1), P = [], k, lg = n * Math.log(q), mx0 = 0, s = '', m = n * p, sd = Math.sqrt(n * p * q), top, path = '';
    for (k = 0; k <= n; k++) { P.push(Math.exp(lg)); mx0 = Math.max(mx0, P[k]); lg += Math.log((n - k) / (k + 1) * p / q); }
    function xv(t) { return X + (t - lo + .5) * u; }
    top = o.ym || Math.max(mx0, o.cv ? 1 / (sd * Math.sqrt(2 * Math.PI)) : 0);
    for (k = Math.max(0, lo); k <= Math.min(n, hi); k++) { var h = P[k] / top * H, on = !o.hot || (k >= o.hot[0] && k <= o.hot[1]), w = Math.max(1.6, Math.min(18, u * .72)); if (h > .3) s += rc(xv(k) - w / 2, B - h, w, h, on ? K.fBLU : fW, on ? BLU : GRY, u < 4 ? .7 : 1.1, u < 5 ? 0 : 1.5); }
    if (o.cv) { for (k = 0; k <= 120; k++) { var t = lo - .5 + (hi - lo + 1) * k / 120, y = B - Math.exp(-(t - m) * (t - m) / (2 * sd * sd)) / (sd * Math.sqrt(2 * Math.PI)) / top * H; path += (k ? 'L' : 'M') + r1(xv(t)) + ' ' + r1(y); } s += pa(path, 'none', RED, 2.2); }
    if (o.ct) s += ln(xv(m), Y - 8, xv(m), B, RED, 1.3, '4 3');
    s += ar(X - 8, B, 285, B, INK, 1.4) + xnm(o.xn === undefined ? 'x' : o.xn, B + 4.5) + (o.t ? wr(276, ft ? 21 : 16, o.t, { a: 'e', z: 14, b: 1, c: BLU }) : '');
    (o.tl || (function () { var a = [], j; for (j = Math.ceil(lo / o.tk) * o.tk; j <= hi; j += o.tk) a.push([j, String(j)]); return a; })()).forEach(function (e) { s += ln(xv(e[0]), B - 3, xv(e[0]), B + 3, INK, 1.1) + wr(xv(e[0]), B + 18, e[1], { z: 13.5, c: e[2], b: !!e[2] }); });
    return p3tail(o, B + 21, s);
  };
  /* 확률밀도함수의 그래프(꺾은선 또는 곡선).
     o = { x: [가로축의 두 끝], ym: 세로축의 끝 값, pts: [[x, y]…] 꺾은선 또는 fn: 함수와 d: [정의역], sh: [[a, b, 색 열쇠, 글, dx, dy]…], xt: [[x, 글, 색]…], yt: [[y, 글, 그래프까지의 x]…], vl: [그래프까지 세로 점선을 그을 x…], nm: [그래프의 이름, x, y], H, X, leg, note, set } */
  F.p5pdf = function (o, v) {
    o = mg(o, v);
    var X = o.X || 40, W = 276 - X - 6, Y = 22, H = o.H || 96, B = Y + H, x0 = o.x[0], x1 = o.x[1], u = W / (x1 - x0), D = o.pts ? [o.pts[0][0], o.pts[o.pts.length - 1][0]] : o.d, s = '', back = '', ax;
    function xv(q) { return X + (q - x0) * u; } function yv(q) { return B - q / o.ym * H; }
    function f(t) { if (o.fn) return o.fn(t); for (var i = 1; i < o.pts.length; i++) if (t <= o.pts[i][0] + 1e-9) { var a = o.pts[i - 1], b = o.pts[i]; return a[1] + (b[1] - a[1]) * (t - a[0]) / (b[0] - a[0]); } return 0; }
    function go(a, b) { var L = [a], i; if (o.pts) o.pts.forEach(function (q) { if (q[0] > a + 1e-9 && q[0] < b - 1e-9) L.push(q[0]); }); else for (i = 1; i < 60; i++) L.push(a + (b - a) * i / 60); L.push(b); return L.map(function (t) { return r1(xv(t)) + ' ' + r1(yv(f(t))); }); }
    (o.sh || []).forEach(function (q) { var c = P3C[q[2] || 'a']; back += pa('M' + r1(xv(q[0])) + ' ' + B + 'L' + go(q[0], q[1]).join('L') + 'L' + r1(xv(q[1])) + ' ' + B + 'z', c[0], 'none', 0); if (q[3]) s += wr(xv((q[0] + q[1]) / 2) + (q[4] || 0), B - 12 + (/\//.test(q[3]) ? Math.min(q[5] || 0, -3) : q[5] || 0), q[3], { z: /[가-힣]/.test(q[3]) ? 12 : 14, b: 1, c: c[1] === 'none' ? INK : c[1] }); });
    ax = xv(Math.max(0, x0));
    (o.vl || []).forEach(function (t) { back += ln(xv(t), B, xv(t), yv(f(t)), GRY, 1.2, '4 3'); });
    (o.yt || []).forEach(function (q) { if (q[2] !== undefined) back += ln(ax, yv(q[0]), xv(q[2]), yv(q[0]), GRY, 1.2, '4 3'); s += ln(ax - 3, yv(q[0]), ax + 3, yv(q[0]), INK, 1.1) + wr(ax - 7 - (/\//.test(q[1]) ? 7 : 0), yv(q[0]) + 4.5, q[1], { z: 13.5, a: /\//.test(q[1]) ? 'm' : 'e' }); });
    s += pa('M' + go(D[0], D[1]).join('L'), 'none', RED, 2.5) + ar(X - 10, B, 283, B, INK, 1.4) + ar(ax, B + 8, ax, 8, INK, 1.4) + mt(291, B + 4.5, 'x', { z: 14.5 }) + mt(ax - 9, 14, 'y', { z: 14.5 }) + mt(ax - 8, B + 15, 'O', { z: 13 });
    (o.xt || []).forEach(function (q) { var F1 = /\//.test(q[1]); s += ln(xv(q[0]), B - 3, xv(q[0]), B + 3, INK, 1.1) + wr(xv(q[0]), B + (F1 ? 23 : 18), q[1], { z: 14, c: q[2], b: !!q[2] }); });
    if (o.nm) s += mt(xv(o.nm[1]), yv(o.nm[2]), o.nm[0], { z: 14, c: RED, a: o.nm[3] || 's' });
    return p3tail(o, B + ((o.xt || []).some(function (q) { return /\//.test(q[1]); }) ? 36 : 21), back + s);
  };
  /* 정규분포곡선.
     o = { c: [{ m, s, k: 색 열쇠, t: 이름, at: [이름을 쓰는 x, 위로 띄우는 거리], dash }…], x: [가로축의 두 끝], ym: 가장 높은 곳의 높이(처음 값은 가장 뾰족한 곡선), sh: [[a, b, 색 열쇠, 글, dx, dy, 곡선 번호]…], xt: [[x, 글, 색]…], ax: [대칭축의 x…],
           z: [[x, 글]…] 아래에 붙이는 둘째 눈금(표준화한 값), sd: [[a, b, 글]…] 길이를 나타내는 화살표, xn: 가로축의 이름, yax: 1 이면 세로축도 그린다, H, leg, note, set } */
  F.p5norm = function (o, v) {
    o = mg(o, v);
    var X = 14, W = 262, Y = o.top || 24, H = o.H || 92, B = Y + H, C = o.c || [{ m: 0, s: 1 }], x0 = o.x[0], x1 = o.x[1], u = W / (x1 - x0), xf = (o.xt || []).some(function (q) { return /\/√|\/n/.test(q[1]); }) ? 13 : 0, top = o.ym || Math.max.apply(null, C.map(function (c) { return 1 / c.s; })), s = '', back = '', y = B + 21 + xf, COL = { a: BLU, b: RED, c: AMB, g: GRN, x: GRY };
    function xv(q) { return X + (q - x0) * u; } function yv(c, t) { return B - Math.exp(-(t - c.m) * (t - c.m) / (2 * c.s * c.s)) / c.s / top * H; }
    function run(c, a, b, N) { var L = [], i; for (i = 0; i <= N; i++) L.push(r1(xv(a + (b - a) * i / N)) + ' ' + r1(yv(c, a + (b - a) * i / N))); return L.join('L'); }
    (o.sh || []).forEach(function (q) { var c = C[q[6] || 0], k = P3C[q[2] || 'a'], a = Math.max(q[0], x0), b = Math.min(q[1], x1), i; back += pa('M' + r1(xv(a)) + ' ' + B + 'L' + run(c, a, b, 50) + 'L' + r1(xv(b)) + ' ' + B + 'z', k[0], 'none', 0);
      [q[0], q[1]].forEach(function (e) { if (e > x0 && e < x1) back += ln(xv(e), B, xv(e), yv(c, e), k[1] === 'none' ? GRY : k[1], 1.3); });
      if (q[3]) { var xm = (a + b) / 2, hh = /\//.test(q[3]) ? 42 : 25, lw = pXw(q[3], 13.5) / 2 / u; if (q[4] === undefined && !q[5]) while (B - yv(c, xm) < hh && (xm > c.m ? xm - lw - .06 * c.s > Math.max(a, c.m) : xm + lw + .06 * c.s < Math.min(b, c.m))) xm += (xm > c.m ? -1 : 1) / u; }
      if (q[3]) s += wr(xv(q[4] === undefined && !q[5] ? xm : (a + b) / 2) + (q[4] || 0), B - 11 + (/\//.test(q[3]) ? Math.min(q[5] || 0, -4) : q[5] || 0), q[3], { z: /[가-힣]/.test(q[3]) ? 12 : q[5] ? 13.5 : Math.max(10.5, Math.min(13.5, ((b - a) * u - 5) / pXw(q[3], 1))), b: 1, c: k[1] === 'none' ? INK : k[1] }); });
    (o.ax || []).forEach(function (t) { back += ln(xv(t), B - (o.ab || 0), xv(t), Y - 8, GRY, 1.3, '4 3'); });
    if (o.yax) s += ar(xv(0), B + 6, xv(0), 6, INK, 1.3);
    C.forEach(function (c) { var k = COL[c.k || 'b']; s += '<path d="M' + run(c, x0, x1, 110) + '" fill="none" stroke="' + k + '" stroke-width="2.4"' + (c.dash ? ' stroke-dasharray="6 4"' : '') + '/>' + (c.t ? (function (p) { return wr(xv(p[0]), yv(c, p[0]) - p[1], c.t, { z: 13.5, c: k, b: 1, a: p[2] }); })(c.at || [c.m + .8 * c.s, 8, 's']) : ''); });
    s += ar(X - 8, B, 285, B, INK, 1.4) + xnm(o.xn === undefined ? 'x' : o.xn, B + 4.5);
    (o.xt || []).forEach(function (q) { s += ln(xv(q[0]), B - 3, xv(q[0]), B + 3, INK, 1.1) + wr(xv(q[0]), B + 18 + (xf ? 7 : 0), q[1], { z: 13.5, c: q[2], b: !!q[2] }); });
    if (o.sd) { o.sd.forEach(function (q) { var a = xv(q[0]), b = xv(q[1]), yy = y + 7; s += ln(a, yy - 5, a, yy + 5, GRN, 1.3) + ln(b, yy - 5, b, yy + 5, GRN, 1.3) + ar((a + b) / 2, yy, b - 1, yy, GRN, 1.6) + ar((a + b) / 2, yy, a + 1, yy, GRN, 1.6) + wr((a + b) / 2, yy + (/\//.test(q[2]) ? 25 : 18), q[2], { z: 13, c: GRN, b: 1 }); }); y += o.sd.some(function (q) { return /\//.test(q[2]); }) ? 41 : 29; }
    if (o.z) { var Z = y + 12, zf = o.z.some(function (q) { return /\//.test(q[1]); }) ? 6 : 0; o.z.forEach(function (q) { back += ln(xv(q[0]), B + 23, xv(q[0]), Z, GRY, 1, '2 3'); s += ln(xv(q[0]), Z - 3, xv(q[0]), Z + 3, INK, 1.1) + wr(xv(q[0]), Z + 17 + zf, q[1], { z: 13.5, c: BLU, b: 1 }); }); s += ar(X - 8, Z, 285, Z, INK, 1.4) + mt(293, Z + 4.5, 'z', { z: 14.5 }); y = Z + 20 + 2 * zf; }
    return p3tail(o, y, back + s);
  };
  /* 표준정규분포표와 그 값이 나타내는 넓이. o = { a, b: 색칠하는 구간, hot: [칠할 줄의 z…], t: 넓이 위의 글, xt: [[z, 글]…], leg, note, set } */
  var ZT = [['0.5', '0.1915'], ['1.0', '0.3413'], ['1.5', '0.4332'], ['2.0', '0.4772'], ['2.5', '0.4938'], ['3.0', '0.4987']];
  F.p5zt = function (o, v) {
    o = mg(o, v);
    var X = 8, W = 158, B = 122, H = 84, s = '', path = '', ar0 = '', i, t, hot = o.hot || [], x1 = 182, w1 = 34, w2 = 76, y = 6;
    function xv(z) { return X + (z + 3.1) / 6.2 * W; } function yv(z) { return B - Math.exp(-z * z / 2) * H; }
    for (i = 0; i <= 80; i++) { t = -3.1 + 6.2 * i / 80; path += (i ? 'L' : 'M') + r1(xv(t)) + ' ' + r1(yv(t)); }
    if (o.b !== undefined) { for (i = 0; i <= 40; i++) { t = o.a + (o.b - o.a) * i / 40; ar0 += 'L' + r1(xv(t)) + ' ' + r1(yv(t)); } s += pa('M' + r1(xv(o.a)) + ' ' + B + ar0 + 'L' + r1(xv(o.b)) + ' ' + B + 'z', K.fAMB, 'none', 0) + ln(xv(o.a), B, xv(o.a), yv(o.a), AMB, 1.3) + ln(xv(o.b), B, xv(o.b), yv(o.b), AMB, 1.3); }
    s += pa(path, 'none', RED, 2.3) + ar(X - 6, B, X + W + 2, B, INK, 1.3) + mt(X + W + 6, B + 15, 'z', { z: 14 });
    (o.xt || []).forEach(function (q) { s += ln(xv(q[0]), B - 3, xv(q[0]), B + 3, INK, 1.1) + mt(xv(q[0]), B + 17, q[1], { z: 13 }); });
    if (o.t) s += wr(xv(0) + (o.dx || 0), 20, o.t, { z: 13, c: AMB, b: 1 });
    s += rc(x1, y, w1 - 2, 22, K.fRED, 'none', 0, 4) + mt(x1 + w1 / 2 - 1, y + 15.5, 'z', { z: 14, b: 1 }) + rc(x1 + w1, y, w2, 22, K.fRED, 'none', 0, 4) + pX(x1 + w1 + w2 / 2, y + 15.5, 'P(0 ≤ Z ≤ z)', { z: 12.5, b: 1 });
    ZT.forEach(function (r) { y += 23; var on = hot.indexOf(r[0]) >= 0, c = on ? [K.fAMB, AMB] : [fW, GRY]; s += rc(x1, y, w1 - 2, 21, c[0], c[1], on ? 1.6 : .8, 4) + mt(x1 + w1 / 2 - 1, y + 15, r[0], { z: 13.5, b: on }) + rc(x1 + w1, y, w2, 21, c[0], c[1], on ? 1.6 : .8, 4) + mt(x1 + w1 + w2 / 2, y + 15, r[1], { z: 13.5, b: on }); });
    return p3tail(o, y + 21, s);
  };
  /* 계급의 크기를 줄여 가는 히스토그램. 막대의 넓이가 상대도수가 되게 세로를 잡았다.
     o = { m, s: 자료의 평균과 표준편차, lo, hi: 가로축의 두 끝, w: 계급의 크기, tk: 눈금의 간격, cv: 1 이면 매끄러운 곡선도 그린다, bars: 0 이면 곡선만, un: 단위, leg, note, set } */
  F.p5hist = function (o, v) {
    o = mg(o, v);
    var X = 20, W = 250, H = 96, Y = 14, B = Y + H, u = W / (o.hi - o.lo), pk = 1 / (o.s * Math.sqrt(2 * Math.PI)), s = '', a, path = '', i, t;
    function xv(q) { return X + (q - o.lo) * u; }
    if (o.bars !== 0) for (a = o.lo; a < o.hi - 1e-9; a += o.w) { var h = (phi((a + o.w - o.m) / o.s) - phi((a - o.m) / o.s)) / o.w / pk * H; if (h > .4) s += rc(xv(a), B - h, o.w * u, h, K.fBLU, BLU, o.w * u < 6 ? .7 : 1.1, 0); }
    if (o.cv) { for (i = 0; i <= 100; i++) { t = o.lo + (o.hi - o.lo) * i / 100; path += (i ? 'L' : 'M') + r1(xv(t)) + ' ' + r1(B - Math.exp(-(t - o.m) * (t - o.m) / (2 * o.s * o.s)) * H); } s += pa(path, 'none', RED, 2.3); }
    s += ln(X - 8, B, X + W + 10, B, INK, 1.4);
    for (a = o.lo; a <= o.hi + 1e-9; a += o.tk) s += ln(xv(a), B - 3, xv(a), B + 3, INK, 1.1) + mt(xv(a), B + 17, String(a), { z: 13 });
    if (o.un) s += tx(X + W + 10, B - 7, '(' + o.un + ')', { z: 11.5, a: 'm', n: 1 });
    return p3tail(o, B + 20, s);
  };
  /* 0 부터 10 까지 눈금이 있는 원판과 확률밀도함수의 그래프를 나란히. o = { a, b: 바늘이 멈추는 구간, t: 넓이 속의 글, set } */
  F.p5spin = function (o, v) {
    o = mg(o, v);
    var cx = 68, cy = 72, R = 46, s = '', i, th = function (q) { return (q / 10 * 360 - 90) * Math.PI / 180; }, px = function (q, r) { return r1(cx + r * Math.cos(th(q))) + ' ' + r1(cy + r * Math.sin(th(q))); }, X = 166, W = 108, B = 112, u = W / 10, h = 56, q;
    s += ci(cx, cy, R, fW, INK, 1.6) + pa('M' + cx + ' ' + cy + 'L' + px(o.a, R) + 'A' + R + ' ' + R + ' 0 ' + (o.b - o.a > 5 ? 1 : 0) + ' 1 ' + px(o.b, R) + 'z', K.fAMB, AMB, 1.4);
    for (i = 0; i < 10; i++) { q = th(i); s += ln(cx + (R - 5) * Math.cos(q), cy + (R - 5) * Math.sin(q), cx + R * Math.cos(q), cy + R * Math.sin(q), INK, 1.2) + mt(cx + (R + 11) * Math.cos(q), cy + (R + 11) * Math.sin(q) + 5, i ? String(i) : '10(0)', { z: 13 }); }
    q = th((o.a + o.b) / 2); s += ar(cx - 12 * Math.cos(q), cy - 12 * Math.sin(q), cx + (R - 9) * Math.cos(q), cy + (R - 9) * Math.sin(q), RED, 2.4) + ci(cx, cy, 3.5, INK);
    s += rc(X + o.a * u, B - h, (o.b - o.a) * u, h, K.fAMB, 'none', 0, 0) + ln(X, B - h, X + W, B - h, RED, 2.5) + ln(X + W, B - h, X + W, B, GRY, 1.2, '4 3') + ar(X - 6, B, 286, B, INK, 1.3) + ar(X, B + 7, X, 26, INK, 1.3) + mt(293, B + 4.5, 'x', { z: 14 }) + mt(X - 8, 32, 'y', { z: 14 }) + mt(X - 7, B + 15, 'O', { z: 12.5 }) + K.val(X - 13, B - h + 4.5, '1/10', { z: 12.5 });
    [o.a, o.b, 10].forEach(function (t, k) { if (t && (k < 2 || o.b < 8.5)) s += ln(X + t * u, B - 3, X + t * u, B + 3, INK, 1.1) + mt(X + t * u, B + 17, String(t), { z: 13.5, b: k < 2 }); });
    if (o.t) s += K.val(X + (o.a + o.b) / 2 * u, B - h / 2 + 5, o.t, { z: 14, b: 1, c: AMB });
    return p3tail(o, 134, s);
  };

  var EX = 'E(X)', VX = 'V(X)', SX = 'σ(X)', X2 = 'X<sup>2</sup>', EX2 = 'E(X<sup>2</sup>)', SQE = '{E(X)}<sup>2</sup>';
  var PX = 'P(X = x)', rt = M.rt, xi = function (i) { return 'x<sub>' + i + '</sub>'; }, pi = function (i) { return 'p<sub>' + i + '</sub>'; };
  var NM = function (m, s) { return 'N(' + m + ', ' + s + '<sup>2</sup>)'; }, BN = function (n, p) { return 'B(' + n + ', ' + p + ')'; };
  var ZF = fr('X − m', 'σ');
  /* 동전을 2번, 3번 던질 때 앞면이 나온 횟수 */
  var C2 = function (on) { return { it: ['TT', 'HT', 'TH', 'HH'], val: [0, 1, 1, 2], vs: [0, 1, 2], on: on }; };
  var C3 = function (on) { return { it: ['TTT', 'HTT', 'THT', 'TTH', 'HHT', 'HTH', 'THH', 'HHH'], val: [0, 1, 1, 1, 2, 2, 2, 3], vs: [0, 1, 2, 3], on: on }; };
  var mo = function (t, o) { for (var k in o || {}) t[k] = o[k]; return t; };
  /* 확률분포표: 값과 확률 한 줄 */
  var TB = function (x, p, o) { return mo({ x: x.map(String), rows: [{ n: PX, v: p, s: '1' }] }, o); };
  /* 막대그래프: 확률은 '분자/분모' 로 적는다 */
  var BR = function (x, p, o) { return mo({ x: x, p: p.map(function (q) { q = q.split('/'); return q[0] / (q[1] || 1); }), t: p }, o); };
  /* 평균 m, 표준편차 s 인 정규분포곡선. zs 는 눈금, sh 는 칠하는 구간인데 모두 평균에서 표준편차의 몇 배인지로 적는다. o.zr: 1 이면 표준화한 눈금도 그린다 */
  var NC = function (m, s, zs, sh, o) {
    var lb0 = function (q) { return String(Math.round(q * 100) / 100).replace('-', '−'); }, t = { x: [m - 3.4 * s, m + 3.4 * s], c: [{ m: m, s: s }], ax: [m], xt: zs.map(function (z) { return [m + z * s, lb0(m + z * s)]; }), sh: (sh || []).map(function (q) { return [m + q[0] * s, m + q[1] * s].concat(q.slice(2)); }) };
    if (o && o.zr) t.z = zs.map(function (z) { return [m + z * s, lb0(z)]; });
    return mo(t, o);
  };
  /* 표준정규분포곡선 */
  var ZC = function (zs, sh, o) { return NC(0, 1, zs, sh, mo({ xn: 'z' }, o)); };
  var ZV = function (z, p) { return NB('P(0 ≤ Z ≤ ' + z + ') = ' + p); };
  var UN = function (n, u) { return NB(n + TX('&nbsp;' + u)); };   // 단위는 곧게: 300 g
  var NO = function (t) { return TX(t + '&nbsp;'); };   // 식 앞에 오는 원문자
  var blank = function (n) { var a = []; while (n--) a.push(''); return a; };
  var fill = function (list) { var o = {}, i = 0; list.forEach(function (q) { for (var k = 0; k < q[1]; k++) o[i++] = q[0]; }); return o; };   // [[색 열쇠, 칸의 수], …] 를 앞에서부터 칠한다
  var P5T = [
    // ───────── 0. 확률변수 ─────────
    { id: 'rv', n: '확률변수', s: '결과마다 수를 하나씩 붙인다', ty: [], chk: [],
      gist: { f: ['p5map', C3(2)], box: ['어떤 시행에서 표본공간의 각 원소에 실수가 하나씩 대응되는 함수를 <em>확률변수</em>라고 한다.', '확률변수 X 가 어떤 값 x 를 가질 확률을 ' + NB(PX + ' 와') + ' 같이 나타낸다.'],
        t: ['한 개의 동전을 3번 던질 때 앞면이 나온 횟수를 확률변수 X 라 하면, X 가 가질 수 있는 값은 0, 1, 2, 3 이고 ' + NB('P(X = 2) = ' + fr(3, 8)) + ' 이다.', '가질 수 있는 값을 하나씩 셀 수 있으면 이산확률변수, 어떤 범위의 모든 실수의 값을 가지면 연속확률변수다.'] },
      cards: [
        { k: 'hook', h: '앞면이 몇 번 나왔을까',
          t0: ['한 개의 동전을 2번 던지면 일어날 수 있는 결과는 4가지다. 어떤 순서로 나왔는지는 보지 않고 <em>앞면이 나온 횟수</em>만 적어 보자.'],
          f: ['p5map', { it: C2().it, val: C2().val, vs: C2().vs, set: [{ on: 0 }, { on: 1 }, { on: 2 }] }],
          ctl: { k: 'tabs', o: ['0번', '1번', '2번'], v: 0 },
          cap: function (v) { return ['앞면이 0번 나오는 결과는 1가지. 확률은 ' + fr(1, 4), '앞면이 1번 나오는 결과는 2가지. 확률은 ' + NB(fr(2, 4) + ' = ' + fr(1, 2)), '앞면이 2번 나오는 결과는 1가지. 확률은 ' + fr(1, 4)][v]; },
          t: ['4가지 결과마다 0, 1, 2 가운데 하나의 수가 정해진다. 이렇게 결과에 수를 붙이면 결과를 일일이 늘어놓지 않고 수로 확률을 말할 수 있다.'] },
        { k: 'word', h: '확률변수',
          f: ['p5map', C3()],
          box: ['어떤 시행에서 표본공간의 각 원소에 실수가 하나씩 대응되는 함수를 <em>확률변수</em>라고 한다.', '확률변수는 보통 X, Y, Z 등으로 나타내고, 확률변수가 가질 수 있는 값은 x, y, z 등으로 나타낸다.'],
          ex: ['한 개의 동전을 3번 던질 때 앞면이 나온 횟수를 X 라 하면, 표본공간의 원소 8개마다 0, 1, 2, 3 가운데 하나가 대응된다.', 'X 가 가질 수 있는 값은 0, 1, 2, 3 이다.'],
          t: ['이름은 변수이지만 하는 일은 함수다. 결과를 넣으면 수가 하나 나온다. 시행을 하기 전에는 어떤 값을 가질지 모르기 때문에 변수처럼 쓴다.', '같은 시행에서도 무엇을 세느냐에 따라 다른 확률변수가 된다. 동전을 3번 던질 때 뒷면이 나온 횟수를 Y 라 하면 ' + NB('Y = 3 − X') + ' 이다.'] },
        { k: 'word', h: '확률변수로 나타내는 확률',
          t0: ['한 개의 동전을 3번 던질 때 앞면이 나온 횟수를 확률변수 X 라 하자.'],
          f: ['p5map', { it: C3().it, val: C3().val, vs: C3().vs, set: [{ on: 2 }, { on: [1, 2] }] }],
          ctl: { k: 'tabs', o: ['X = 2', '1 ≤ X ≤ 2'], v: 0 },
          cap: function (v) { return v ? '앞면이 1번 이상 2번 이하로 나오는 결과는 6가지' : '앞면이 2번 나오는 결과는 3가지'; },
          box: ['확률변수 X 가 어떤 값 x 를 가질 확률을 ' + NB(PX + ' 와') + ' 같이 나타낸다.', '확률변수 X 가 a 이상 b 이하의 값을 가질 확률을 ' + NB('P(a ≤ X ≤ b) 와') + ' 같이 나타낸다.'],
          ex: ['한 개의 동전을 3번 던질 때 앞면이 나온 횟수 X 에 대하여', NB('P(X = 2) = ' + fr(3, 8)) + ', ' + NB('P(1 ≤ X ≤ 2) = ' + fr(6, 8) + ' = ' + fr(3, 4))],
          t: ['X = 2 는 방정식이 아니다. 앞면이 2번 나오는 결과 3가지를 모은 <em>사건</em>을 짧게 쓴 것이다.'] },
        { k: 'word', h: '이산확률변수와 연속확률변수',
          f: ['p5nl', { rows: [{ n: '한 개의 주사위를 던져서 나온 눈의 수', d: [1, 2, 3, 4, 5, 6], lo: 0, hi: 7 }, { n: '10분 간격으로 오는 버스를 기다리는 시간(분)', s: [0, 10], lo: 0, hi: 10, tk: [0, 2, 4, 6, 8, 10] }] }],
          box: ['확률변수가 가질 수 있는 값이 유한개이거나, 무수히 많더라도 자연수처럼 셀 수 있을 때 그 확률변수를 <em>이산확률변수</em>라고 한다.', '어떤 범위에 속하는 모든 실수의 값을 가질 때 그 확률변수를 <em>연속확률변수</em>라고 한다.'],
          ex: ['한 개의 주사위를 던져서 나온 눈의 수는 1, 2, 3, 4, 5, 6 만 가지므로 이산확률변수다.', '10분 간격으로 오는 버스를 기다리는 ' + NB('시간(분)은') + ' 0 이상 10 이하의 모든 실수의 값을 가지므로 연속확률변수다.'],
          t: ['수직선에 나타내면 이산확률변수의 값은 점이 떨어져 있고, 연속확률변수의 값은 빈틈없이 이어진다.', '개수, 횟수, 사람 수처럼 <em>세는</em> 것은 이산확률변수다. 시간, 길이, 무게, 온도처럼 <em>재는</em> 것은 연속확률변수로 다룬다.'] },
        { k: 'walk', h: '가질 수 있는 값 찾기', q: '빨간 공 2개와 흰 공 3개가 들어 있는 주머니에서 임의로 3개의 공을 동시에 꺼낼 때, 꺼낸 흰 공의 개수를 확률변수 X 라 하자. X 가 가질 수 있는 값을 모두 구하면?',
          f: ['p4bag', { rows: [{ n: '주머니', r: 2, w: 3 }] }],
          steps: [['빨간 공: 0개, 1개, 2개', '빨간 공은 2개뿐이므로 꺼낸 3개 가운데 빨간 공은 많아야 2개다.'],
            ['흰 공: 3개, 2개, 1개', '모두 3개를 꺼내므로 흰 공의 개수는 3 에서 빨간 공의 개수를 뺀 것이다.', ['p3list', { it: [['w', 'w', 'w'], ['r', 'w', 'w'], ['r', 'r', 'w']], cols: 3 }]]], a: '1, 2, 3' },
        { k: 'trap', h: '무수히 많으면 연속확률변수일까', q: '한 개의 주사위를 6 의 눈이 처음 나올 때까지 던진다. 던진 횟수를 확률변수 X 라 할 때, X 는 이산확률변수인가, 연속확률변수인가?',
          f: ['p5nl', { rows: [{ n: '던진 횟수', d: [1, 2, 3, 4, 5, 6, 7], lo: 0, hi: 7.6, more: 1 }] }],
          bad: 'X 의 값은 1, 2, 3, … 으로 무수히 많으므로 연속확률변수이다.',
          good: '값이 무수히 많아도 자연수처럼 하나씩 셀 수 있으므로 이산확률변수이다.',
          t: ['연속확률변수라면 1.5 나 2.3 처럼 두 자연수 사이에 있는 값도 모두 가질 수 있어야 한다. 던진 횟수는 그런 값을 가지지 않는다.'] }
      ] },
    // ───────── 1. 확률분포와 확률질량함수 ─────────
    { id: 'dist', n: '확률분포와 확률질량함수', s: '값마다 확률을 짝짓고, 모두 더하면 1', ty: ['sumone', 'pmfk'], chk: ['P5.sumone'],
      gist: { f: ['p5bar', BR([0, 1, 2, 3], ['1/8', '3/8', '3/8', '1/8'])], box: ['이산확률변수 X 의 확률질량함수가 ' + J('P(X = ' + xi('i') + ') = ' + pi('i'), '(i = 1, 2, …, n)') + ' 일 때', J('0 ≤ ' + pi('i') + ' ≤ 1') + ', ' + NB(pi(1) + ' + ' + pi(2) + ' + … + ' + pi('n') + ' = 1')],
        t: ['X 는 가질 수 있는 값 가운데 반드시 하나를 가진다. 그래서 확률을 모두 더하면 1 이다. 모르는 확률은 1 에서 나머지를 빼서 구한다.', '그림은 한 개의 동전을 3번 던질 때 앞면이 나온 횟수 X 의 확률분포다. ' + NB(fr(1, 8) + ' + ' + fr(3, 8) + ' + ' + fr(3, 8) + ' + ' + fr(1, 8) + ' = 1') + ' 이다.'] },
      cards: [
        { k: 'hook', h: '표와 그래프로 한눈에',
          t0: ['한 개의 동전을 3번 던질 때 앞면이 나온 횟수를 확률변수 X 라 하자. X 의 값마다 확률을 구해서 한자리에 모았다.'],
          f: function (v) { return v ? ['p5bar', BR([0, 1, 2, 3], ['1/8', '3/8', '3/8', '1/8'])] : ['p5tab', TB([0, 1, 2, 3], ['1/8', '3/8', '3/8', '1/8'])]; },
          ctl: { k: 'tabs', o: ['표', '그래프'], v: 0 },
          cap: function (v) { return v ? '막대의 높이가 그 값을 가질 확률이다' : '값 아래에 그 값을 가질 확률을 적었다'; },
          t: ['8가지 결과 가운데 앞면이 0번, 1번, 2번, 3번인 것은 차례로 1가지, 3가지, 3가지, 1가지다.', '이렇게 모아 두면 X 가 어떤 값을 얼마의 확률로 가지는지 한눈에 보인다.'] },
        { k: 'word', h: '확률분포와 확률질량함수',
          f: ['p5tab', { x: ['x_1', 'x_2', '…', 'x_n'], rows: [{ n: 'P(X = x)', v: ['p_1', 'p_2', '…', 'p_n'], s: '1' }] }],
          box: ['이산확률변수 X 가 가질 수 있는 모든 값이 ' + NB(xi(1) + ', ' + xi(2) + ', …, ' + xi('n')) + ' 이고 X 가 이 값을 가질 확률이 각각 ' + NB(pi(1) + ', ' + pi(2) + ', …, ' + pi('n')) + ' 일 때, 이 대응 관계를 X 의 <em>확률분포</em>라고 한다.', '이 대응 관계를 나타내는 함수 ' + J('P(X = ' + xi('i') + ') = ' + pi('i'), '(i = 1, 2, …, n) 을') + ' X 의 <em>확률질량함수</em>라고 한다.'],
          ex: ['한 개의 동전을 3번 던질 때 앞면이 나온 횟수 X 의 확률질량함수는', NB(PX + ' = ' + fr(cn(3, 'x'), 8) + ' (x = 0, 1, 2, 3)'), 'x 에 1 을 넣으면 ' + NB('P(X = 1) = ' + fr(3, 8))],
          t: ['확률분포는 “어떤 값을 얼마의 확률로 가지는가”를 빠짐없이 적은 것이다. 표, 그래프, 식 가운데 어느 것으로 나타내도 된다. 식으로 나타낸 것이 확률질량함수다.'] },
        { k: 'rule', h: '확률질량함수의 성질',
          f: ['p5bar', BR([0, 1, 2, 3], ['1/8', '3/8', '3/8', '1/8'], { hot: [1, 2], leg: [[['a', '1 이상 2 이하인 값']]] })],
          box: ['이산확률변수 X 의 확률질량함수가 ' + J('P(X = ' + xi('i') + ') = ' + pi('i'), '(i = 1, 2, …, n)') + ' 이고 ' + NB(xi(1) + LT + xi(2) + LT + '…' + LT + xi('n')) + ' 일 때', NO('①') + NB('0 ≤ ' + pi('i') + ' ≤ 1'), NO('②') + J(pi(1) + ' + ' + pi(2) + ' + … + ' + pi('n') + ' =', sig('i = 1', 'n', pi('i')) + ' = 1'), NO('③') + J('P(' + xi('i') + ' ≤ X ≤ ' + xi('j') + ') =', pi('i') + ' + ' + pi('i + 1') + ' + … + ' + pi('j')) + ' ' + NB('(단, i ≤ j)')],
          ex: ['한 개의 동전을 3번 던질 때 앞면이 나온 횟수 X 에 대하여', NB(fr(1, 8) + ' + ' + fr(3, 8) + ' + ' + fr(3, 8) + ' + ' + fr(1, 8) + ' = 1'), J('P(1 ≤ X ≤ 2) =', fr(3, 8) + ' + ' + fr(3, 8) + ' = ' + fr(3, 4))],
          t: ['②의 Σ 는 합의 기호다. i 에 1, 2, …, n 을 차례로 넣은 ' + NB(pi('i') + ' 를') + ' 모두 더한다는 뜻이다.', '①과 ②는 확률의 기본 성질에서 나온다. X 는 가질 수 있는 값 가운데 반드시 하나를 가지므로 확률을 모두 더하면 1 이다.', '③은 배반사건의 확률을 더한 것이다. X 가 서로 다른 두 값을 동시에 가질 수는 없으므로 확률을 그대로 더한다.'] },
        { k: 'walk', h: '표에서 모르는 확률 구하기', q: '확률변수 X 의 확률분포를 나타낸 표가 그림과 같을 때, 상수 a 의 값과 P(X ≥ 3) 의 값은?',
          f: ['p5tab', TB([1, 2, 3, 4], ['1/8', 'a', '3/8', '1/4'])],
          steps: [[NB(fr(1, 8) + ' + a + ' + fr(3, 8) + ' + ' + fr(1, 4) + ' = 1'), '확률을 모두 더하면 1 이다.'],
            [NB('a = 1 − ' + fr(6, 8) + ' = ' + fr(1, 4)), 'a 를 뺀 나머지의 합은 ' + NB(fr(1, 8) + ' + ' + fr(3, 8) + ' + ' + fr(2, 8) + ' = ' + fr(6, 8)) + ' 이다.', ['p5tab', TB([1, 2, 3, 4], ['1/8', '1/4', '3/8', '1/4'], { hot: [1] })]],
            [J('P(X ≥ 3) =', fr(3, 8) + ' + ' + fr(1, 4) + ' = ' + fr(5, 8)), 'X 가 가질 수 있는 값 가운데 3 이상인 것은 3, 4 이다. 두 확률을 더한다.', ['p5bar', BR([1, 2, 3, 4], ['1/8', '1/4', '3/8', '1/4'], { hot: [2, 3] })]]], a: NB('a = ' + fr(1, 4)) + ', ' + NB('P(X ≥ 3) = ' + fr(5, 8)) },
        { k: 'walk', h: '확률질량함수가 식으로 주어질 때', q: '확률변수 X 의 확률질량함수가 ' + J(PX + ' = kx', '(x = 1, 2, 3, 4, 5)') + ' ' + NB('일 때') + ', 상수 k 의 값과 P(X ≥ 4) 의 값은?',
          steps: [[NB('k + 2k + 3k + 4k + 5k = 1'), 'x 에 1, 2, 3, 4, 5 를 차례로 넣어 값마다의 확률을 쓴다. 모두 더하면 1 이다.', ['p5tab', TB([1, 2, 3, 4, 5], ['k', '2k', '3k', '4k', '5k'])]],
            [NB('15k = 1, k = ' + fr(1, 15)), '1 + 2 + 3 + 4 + 5 = 15 이다.'],
            [J('P(X ≥ 4) =', fr(4, 15) + ' + ' + fr(5, 15) + ' =', fr(9, 15) + ' = ' + fr(3, 5)), '4 이상인 값은 4, 5 이므로 4k 와 5k 를 더한다.', ['p5bar', BR([1, 2, 3, 4, 5], ['1/15', '2/15', '3/15', '4/15', '5/15'], { hot: [3, 4] })]]], a: NB('k = ' + fr(1, 15)) + ', ' + NB('P(X ≥ 4) = ' + fr(3, 5)) },
        { k: 'trap', h: '값 0 을 빠뜨렸다', q: '흰 공 2개와 검은 공 4개가 들어 있는 주머니에서 임의로 2개의 공을 동시에 꺼낼 때, 꺼낸 흰 공의 개수를 확률변수 X 라 하자. X 의 확률분포를 표로 나타내면?',
          f: ['p5tab', TB([0, 1, 2], ['6/15', '8/15', '1/15'], { hot: [0] })],
          bad: 'X 의 값은 1, 2 이고 그 확률은 차례로 ' + fr(8, 15) + ', ' + fr(1, 15) + ' 이다.',
          good: '검은 공만 2개 꺼내면 X = 0 이다. ' + NB('P(X = 0) = ' + fr(cn(4, 2), cn(6, 2)) + ' = ' + fr(6, 15)) + ' 까지 적어야 합이 1 이 된다.',
          t: ['표를 다 쓰면 확률을 모두 더해 본다. ' + NB(fr(8, 15) + ' + ' + fr(1, 15) + ' = ' + fr(9, 15)) + ' 처럼 1 이 아니면 빠뜨린 값이 있거나 계산이 틀린 것이다.'] },
        { k: 'trap', h: '‘미만’을 ‘이하’로 읽었다', q: '한 개의 동전을 3번 던질 때 앞면이 나온 횟수를 확률변수 X 라 하자. ' + NB('P(X &lt; 2)') + ' 의 값은?',
          f: ['p5bar', BR([0, 1, 2, 3], ['1/8', '3/8', '3/8', '1/8'], { hot: [0, 1] })],
          bad: J(fr(1, 8) + ' + ' + fr(3, 8) + ' + ' + fr(3, 8) + ' =', fr(7, 8)) + ' 이다.',
          good: 'X &lt; 2 를 만족시키는 값은 0, 1 뿐이므로 ' + NB(fr(1, 8) + ' + ' + fr(3, 8) + ' = ' + fr(1, 2)) + ' 이다.',
          t: [NB(fr(7, 8) + ' 은') + ' ' + NB('P(X ≤ 2)') + ' 의 값이다. 이산확률변수에서는 X = 2 인 막대를 넣느냐 빼느냐에 따라 확률이 달라진다. 등호가 있는지 꼭 본다.'] }
      ] },
    // ───────── 2. 확률분포 구하기 ─────────
    { id: 'make', n: '확률분포 구하기', s: '값을 모두 적고, 값마다 확률을 구한다', ty: [], chk: [],
      gist: { f: ['p5tab', TB([0, 1, 2], ['1/10', '6/10', '3/10'])], box: ['이산확률변수의 확률분포는 가질 수 있는 값을 모두 적고, 값마다 확률을 구한 다음, 확률의 합이 1 인지 확인한다.'],
        t: ['그림은 흰 공 3개와 검은 공 2개가 들어 있는 주머니에서 임의로 2개를 동시에 꺼낼 때 꺼낸 흰 공의 개수 X 의 확률분포다. ' + NB('P(X = 1) = ' + fr(cn(3, 1) + ' × ' + cn(2, 1), cn(5, 2)) + ' = ' + fr(6, 10)) + ' 이다.'] },
      cards: [
        { k: 'see', h: '확률분포를 구하는 차례',
          t0: ['흰 공 3개와 검은 공 2개가 들어 있는 주머니에서 임의로 2개의 공을 동시에 꺼낼 때, 꺼낸 흰 공의 개수를 확률변수 X 라 하자.'],
          f: ['p5tab', { x: ['0', '1', '2'], set: [{ rows: [{ n: PX, v: ['', '', ''], s: '' }] }, { rows: [{ n: PX, v: ['1/10', '6/10', '3/10'], s: '' }], hot: [0, 1, 2] }, { rows: [{ n: PX, v: ['1/10', '6/10', '3/10'], s: '1' }], hs: 1 }] }],
          ctl: { k: 'step', min: 0, max: 2, v: 0 },
          cap: function (v) { return ['가질 수 있는 값을 모두 적는다: 0, 1, 2', '값마다 확률을 구한다', '확률의 합이 1 인지 확인한다'][v]; },
          t: ['5개 가운데 2개를 꺼내는 경우의 수는 ' + NB(cn(5, 2) + ' = 10') + ' 이다. 흰 공을 x개 꺼내면 검은 공은 (2 − x)개 꺼낸다.', [NB(PX + ' = ' + fr(cn(3, 'x') + ' × ' + cn(2, '2 − x'), cn(5, 2)) + ' (x = 0, 1, 2)')], '예를 들어 x = 1 이면 ' + NB(fr('3 × 2', 10) + ' = ' + fr(6, 10)) + ' 이다.'] },
        { k: 'walk', h: '조합으로 확률분포 구하기', q: '당첨 제비 3개를 포함한 제비 10개가 들어 있는 상자에서 임의로 2개를 동시에 뽑을 때, 뽑힌 당첨 제비의 개수를 확률변수 X 라 하자. X 의 확률분포를 구하고, 당첨 제비가 ' + NB('1개 이상') + ' 뽑힐 확률을 구하면?',
          steps: [['X 의 값: 0, 1, 2', '당첨 제비는 2개까지 뽑힐 수 있다. 뽑는 경우의 수는 모두 ' + NB(cn(10, 2) + ' = 45') + ' 이다.', ['p5tab', TB([0, 1, 2], ['', '', ''])]],
            [J('P(X = 0) = ' + fr(cn(7, 2), 45) + ' = ' + fr(21, 45)), '2개 모두 당첨 제비가 아닌 7개에서 뽑는다.'],
            [J('P(X = 1) =', fr(cn(3, 1) + ' × ' + cn(7, 1), 45) + ' = ' + fr(21, 45)), '당첨 제비에서 1개, 나머지에서 1개를 뽑는다.'],
            [J('P(X = 2) = ' + fr(cn(3, 2), 45) + ' = ' + fr(3, 45)), '2개 모두 당첨 제비에서 뽑는다. 세 확률을 더하면 1 이 된다.', ['p5tab', TB([0, 1, 2], ['21/45', '21/45', '3/45'])]],
            [J('P(X ≥ 1) =', fr(21, 45) + ' + ' + fr(3, 45) + ' =', fr(24, 45) + ' = ' + fr(8, 15)), '1개 이상이면 X = 1 또는 X = 2 이다.', ['p5bar', BR([0, 1, 2], ['21/45', '21/45', '3/45'], { hot: [1, 2] })]]], a: fr(8, 15) },
        { k: 'walk', h: '두 눈의 수의 차', q: '한 개의 주사위를 2번 던져서 나온 두 눈의 수의 차를 확률변수 X 라 하자. P(X ≥ 3) 의 값은?',
          steps: [['X 의 값: 0, 1, 2, 3, 4, 5', '36가지 결과를 칸에 놓고 칸마다 두 눈의 수의 차를 적는다.', ['p3grid', { lab: function (a, b) { return Math.abs(a - b); }, on: function () { return ''; } }]],
            ['차가 3, 4, 5 인 칸: 6개, 4개, 2개', '같은 수가 적힌 칸은 비스듬한 줄에 모여 있다.', ['p3grid', { lab: function (a, b) { return Math.abs(a - b); }, on: function (a, b) { return Math.abs(a - b) >= 3 ? 'c' : ''; }, leg: [[['c', '두 눈의 수의 차가 3 이상']]] }]],
            [J('P(X ≥ 3) =', fr(6, 36) + ' + ' + fr(4, 36) + ' + ' + fr(2, 36) + ' =', fr(12, 36) + ' = ' + fr(1, 3)), 'X = 3, X = 4, X = 5 일 확률을 더한다.', ['p5bar', BR([0, 1, 2, 3, 4, 5], ['6/36', '10/36', '8/36', '6/36', '4/36', '2/36'], { hot: [3, 4, 5] })]]], a: fr(1, 3) },
        { k: 'see', h: '‘이하’부터 구하고 빼기',
          t0: ['한 개의 주사위를 2번 던져서 나온 두 눈의 수 중에서 작지 않은 수를 확률변수 X 라 하자. 두 눈의 수가 같으면 그 수가 X 의 값이다.'],
          f: function (v) { return ['p3grid', { lab: function (a, b) { return Math.max(a, b); }, on: function (a, b) { var m = Math.max(a, b); return m === v ? 'c' : m < v ? 'a' : ''; }, leg: [v > 1 ? [['c', '큰 쪽이 ' + v], ['a', '큰 쪽이 ' + v + ' 보다 작음']] : [['c', '두 눈이 모두 1']]] }]; },
          ctl: { k: 'step', min: 1, max: 6, v: 3, dn: '◀ 작게', up: '크게 ▶', lab: function (v) { return 'k = ' + v; } },
          cap: function (v) { return NB('P(X ≤ ' + v + ') = ' + fr(v * v, 36)) + ', ' + NB('P(X = ' + v + ') = ' + fr(2 * v - 1, 36)); },
          t: ['X 가 k 이하라는 것은 두 눈의 수가 <em>모두</em> k 이하라는 뜻이다. 칸이 가로 k개, 세로 k개이므로 ' + NB('P(X ≤ k) = ' + fr(sp('k', 2), 36)) + ' 이다.', 'X = k 인 칸은 거기에서 X 가 k − 1 이하인 칸을 뺀 것이다.', [J('P(X = k) =', fr(sp('k', 2) + ' − ' + sp('(k − 1)', 2), 36) + ' = ' + fr('2k − 1', 36))], NB('(단, k = 1, 2, 3, 4, 5, 6)')] },
        { k: 'walk', h: '조건을 X 의 값으로 바꾸기', q: '확률변수 X 의 확률분포를 나타낸 표가 그림과 같을 때, ' + NB('P(' + X2 + ' = 1)') + ' 의 값은?',
          f: ['p5tab', TB(['−1', '0', '1', '2'], ['1/6', '1/3', '1/4', '1/4'])],
          steps: [['X = −1 또는 X = 1', NB(X2 + ' = 1') + ' 을 만족시키는 X 의 값을 찾는다. 제곱해서 1 이 되는 값은 둘이다.', ['p5tab', TB(['−1', '0', '1', '2'], ['1/6', '1/3', '1/4', '1/4'], { hot: [0, 2] })]],
            [J('P(' + X2 + ' = 1) =', fr(1, 6) + ' + ' + fr(1, 4) + ' = ' + fr(5, 12)), '두 값을 가질 확률을 더한다.', ['p5bar', { x: [-1, 0, 1, 2], p: [2, 4, 3, 3], t: ['1/6', '1/3', '1/4', '1/4'], hot: [0, 2] }]]], a: fr(5, 12) },
        { k: 'trap', h: 'X 의 값의 개수로 나누었다', q: '한 개의 동전을 2번 던질 때 앞면이 나온 횟수를 확률변수 X 라 하자. P(X = 1) 의 값은?',
          f: ['p5map', C2(1)],
          bad: 'X 의 값은 0, 1, 2 의 3가지이므로 ' + NB('P(X = 1) = ' + fr(1, 3)) + ' 이다.',
          good: '일어날 가능성이 같은 결과는 4가지이고, 그 가운데 앞면이 1번 나오는 것은 2가지이므로 ' + NB('P(X = 1) = ' + fr(2, 4) + ' = ' + fr(1, 2)) + ' 이다.',
          t: ['X 의 값이 3가지라고 해서 세 값을 가질 가능성이 모두 같은 것은 아니다. 확률은 가능성이 같은 결과, 곧 표본공간의 원소로 돌아가서 센다.'] }
      ] },
    // ───────── 3. 기댓값 ─────────
    { id: 'mean', n: '이산확률변수의 기댓값(평균)', s: '값마다 확률을 곱해서 더한다', ty: ['ex', 'table'], chk: ['P5.ex', 'P5.table'],
      gist: { f: ['p5bar', BR([1, 2, 3, 4], ['4/10', '3/10', '2/10', '1/10'], { ct: 2, ctt: 'E(X) = 2' })], box: ['이산확률변수 X 의 확률질량함수가 ' + J('P(X = ' + xi('i') + ') = ' + pi('i'), '(i = 1, 2, …, n)') + ' 일 때', J('E(X) =', xi(1) + pi(1) + ' + ' + xi(2) + pi(2) + ' + … + ' + xi('n') + pi('n'))],
        t: ['값마다 그 값을 가질 확률을 곱해서 모두 더한다. 기댓값은 막대그래프가 균형을 잡는 자리다.', '그림에서는 ' + J('1 × ' + fr(4, 10) + ' + 2 × ' + fr(3, 10), '+ 3 × ' + fr(2, 10) + ' + 4 × ' + fr(1, 10) + ' = 2') + ' 이다.'] },
      gk: { table: { f: ['p5tab', TB([0, 1, 2, 3], ['2a', '3a', '2a', 'a'])], box: ['확률을 모두 더하면 1 이라는 것으로 모르는 확률을 먼저 구한 다음', J('E(X) =', xi(1) + pi(1) + ' + ' + xi(2) + pi(2) + ' + … + ' + xi('n') + pi('n'))],
        t: ['그림의 표에서는 ' + NB('2a + 3a + 2a + a = 8a = 1') + ' 이므로 ' + NB('a = ' + fr(1, 8)) + ' 이다.', J('E(X) = (0 × 2 + 1 × 3 + 2 × 2 + 3 × 1)a =', '10a = ' + fr(5, 4)) + ' 이다.'] } },
      cards: [
        { k: 'hook', h: '쿠폰 한 장으로 받는 금액',
          t0: ['상자에 쿠폰 10장이 들어 있다. 1000원 쿠폰이 6장, 2000원 쿠폰이 3장, 5000원 쿠폰이 1장이다. 임의로 한 장을 뽑을 때 받는 금액은 평균 얼마일까?'],
          f: ['p5tab', { xn: '금액(원)', x: ['1000', '2000', '5000'], lw: 82, set: [{ rows: [{ n: '장수', v: ['6', '3', '1'], s: '10' }] }, { rows: [{ n: '확률', v: ['6/10', '3/10', '1/10'], s: '1' }] }, { rows: [{ n: '확률', v: ['6/10', '3/10', '1/10'], s: '1' }, { n: '금액 × 확률', v: ['600', '600', '500'], s: '1700' }], hs: 1 }] }],
          ctl: { k: 'step', min: 0, max: 2, v: 0 },
          cap: function (v) { return [J(fr('1000 × 6 + 2000 × 3 + 5000 × 1', 10), '= 1700(원)'), '장수를 10 으로 나누면 그 금액을 받을 확률이다', '금액마다 확률을 곱해서 더해도 1700원이다'][v]; },
          t: ['10장의 금액을 모두 더해 장수로 나눈 평균은 <em>금액마다 확률을 곱해서 더한 것</em>과 같다.', [J('1000 × ' + fr(6, 10) + ' + 2000 × ' + fr(3, 10), '+ 5000 × ' + fr(1, 10) + ' = 1700')], '쿠폰이 몇 장인지 몰라도 확률분포만 알면 평균을 구할 수 있다.'] },
        { k: 'rule', h: '이산확률변수의 기댓값(평균)',
          f: ['p5tab', TB([0, 1, 2], ['3/10', '6/10', '1/10'], { rows: [{ n: PX, v: ['3/10', '6/10', '1/10'], s: '1' }, { n: '값 × 확률', v: ['0', '6/10', '2/10'], s: '8/10' }], lw: 72, hs: 1 })],
          box: ['이산확률변수 X 의 확률질량함수가 ' + J('P(X = ' + xi('i') + ') = ' + pi('i'), '(i = 1, 2, …, n)') + ' 일 때, X 의 <em>기댓값</em> 또는 <em>평균</em>은', J('E(X) =', xi(1) + pi(1) + ' + ' + xi(2) + pi(2) + ' + … + ' + xi('n') + pi('n') + ' =', sig('i = 1', 'n', xi('i') + pi('i')))],
          ex: ['X 의 확률분포가 그림의 표와 같을 때', J('E(X) =', '0 × ' + fr(3, 10) + ' + 1 × ' + fr(6, 10) + ' + 2 × ' + fr(1, 10) + ' =', fr(8, 10) + ' = ' + fr(4, 5))],
          t: ['기댓값은 평균을 뜻하는 영어 낱말의 첫 글자를 따서 m 으로 나타내기도 한다.', '표를 만들 때 줄을 하나 더 두고 값과 확률의 곱을 적어 두면 빠뜨리지 않는다.'] },
        { k: 'see', h: '평균은 막대가 균형을 잡는 자리',
          t0: ['막대의 높이를 무게라고 생각하자. 붉은 세모로 가로축을 받칠 때 어느 쪽으로도 기울지 않는 자리가 평균이다.'],
          f: ['p5bar', { x: [1, 2, 3, 4], mx: .4, dn: 1, set: [BR([1, 2, 3, 4], ['1/4', '1/4', '1/4', '1/4'], { ct: 2.5, ctt: 'E(X) = 5/2' }), BR([1, 2, 3, 4], ['4/10', '3/10', '2/10', '1/10'], { ct: 2, ctt: 'E(X) = 2' }), BR([1, 2, 3, 4], ['1/10', '2/10', '3/10', '4/10'], { ct: 3, ctt: 'E(X) = 3' })] }],
          ctl: { k: 'tabs', o: ['고르게', '왼쪽이 높게', '오른쪽이 높게'], v: 0 },
          cap: function (v) { return [NB('(1 + 2 + 3 + 4) × ' + fr(1, 4) + ' = ' + fr(10, 4) + ' = ' + fr(5, 2)), J('1 × ' + fr(4, 10) + ' + 2 × ' + fr(3, 10), '+ 3 × ' + fr(2, 10) + ' + 4 × ' + fr(1, 10) + ' = 2'), J('1 × ' + fr(1, 10) + ' + 2 × ' + fr(2, 10), '+ 3 × ' + fr(3, 10) + ' + 4 × ' + fr(4, 10) + ' = 3')][v]; },
          t: ['세 그래프에서 X 가 가질 수 있는 값은 모두 1, 2, 3, 4 이다. 그러나 확률이 달라지면 평균은 확률이 큰 쪽으로 옮겨 간다.', '확률이 모두 같을 때만 값을 더해서 개수로 나눈 것과 같아진다.'] },
        { k: 'walk', h: '확률분포를 구해서 기댓값까지', q: '한 개의 주사위를 던져서 6 의 눈이 나오면 3000원, 4 또는 5 의 눈이 나오면 900원을 받고, 그 밖의 눈이 나오면 받지 못하는 놀이가 있다. 이 놀이를 한 번 할 때 받는 금액의 기댓값은?',
          steps: [['X 의 값: 0, 900, 3000', '받는 금액을 확률변수 X(원)라 한다. 받지 못하는 경우는 X = 0 이다.', ['p4die', { keep: [4, 5, 6], hot: [6], leg: [[['c', '3000원'], ['a', '900원']]] }]],
            ['확률: ' + fr(3, 6) + ', ' + fr(2, 6) + ', ' + fr(1, 6), '1, 2, 3 의 눈이면 0원, 4, 5 의 눈이면 900원, 6 의 눈이면 3000원이다.', ['p5tab', { xn: 'X', x: ['0', '900', '3000'], rows: [{ n: PX, v: ['3/6', '2/6', '1/6'], s: '1' }] }]],
            [J('E(X) =', '0 × ' + fr(3, 6) + ' + 900 × ' + fr(2, 6) + ' + 3000 × ' + fr(1, 6)), '값마다 확률을 곱해서 더한다.'],
            [NB('0 + 300 + 500 = 800'), '한 번 할 때마다 평균 800원을 받는다고 기대할 수 있다.']], a: '800원' },
        { k: 'walk', h: '모르는 확률부터 구하기', q: '확률변수 X 가 갖는 값이 0, 1, 2, 3 이고 그 확률이 차례로 2a, 3a, 2a, a 일 때, E(X) 의 값은? (단, a 는 상수)',
          steps: [[NB('2a + 3a + 2a + a = 1'), '확률을 모두 더하면 1 이다.', ['p5tab', TB([0, 1, 2, 3], ['2a', '3a', '2a', 'a'])]],
            [NB('8a = 1, a = ' + fr(1, 8)), 'a 의 값을 넣으면 확률을 모두 알 수 있다.', ['p5tab', TB([0, 1, 2, 3], ['2/8', '3/8', '2/8', '1/8'])]],
            [J('E(X) =', '0 × ' + fr(2, 8) + ' + 1 × ' + fr(3, 8) + ' + 2 × ' + fr(2, 8) + ' + 3 × ' + fr(1, 8)), '값마다 확률을 곱해서 더한다.'],
            [NB(fr('0 + 3 + 4 + 3', 8) + ' = ' + fr(10, 8) + ' = ' + fr(5, 4)), '분모가 같으면 분자끼리 더하는 것이 편하다.', ['p5bar', BR([0, 1, 2, 3], ['2/8', '3/8', '2/8', '1/8'], { ct: 1.25, ctt: 'E(X) = 5/4' })]]], a: fr(5, 4) },
        { k: 'walk', h: '평균이 주어질 때 확률 구하기', q: '확률변수 X 의 확률분포를 나타낸 표가 그림과 같고 E(X) = 2 일 때, 두 상수 a, b 의 값은?',
          f: ['p5tab', TB([1, 2, 4], ['a', 'b', '1/4'])],
          steps: [[NB('a + b + ' + fr(1, 4) + ' = 1'), '확률의 합이 1 이라는 식을 세운다. 정리하면 ' + NB('a + b = ' + fr(3, 4)) + ' 이다.'],
            [NB('1 × a + 2 × b + 4 × ' + fr(1, 4) + ' = 2'), '평균이 2 라는 식을 세운다. 정리하면 ' + NB('a + 2b = 1') + ' 이다.'],
            [NB('b = 1 − ' + fr(3, 4) + ' = ' + fr(1, 4)), '아래 식에서 위 식을 뺀다.'],
            [NB('a = ' + fr(3, 4) + ' − ' + fr(1, 4) + ' = ' + fr(1, 2)), 'b 의 값을 넣는다. 모르는 것이 2개이면 합이 1 이라는 식과 평균의 식을 함께 쓴다.', ['p5bar', BR([1, 2, 4], ['1/2', '1/4', '1/4'], { ct: 2, ctt: 'E(X) = 2' })]]], a: NB('a = ' + fr(1, 2)) + ', ' + NB('b = ' + fr(1, 4)) },
        { k: 'walk', h: '확률이 다른 확률의 식으로 주어질 때', q: '두 이산확률변수 X, Y 가 가지는 값이 각각 1, 2, 3, 4 이고, k = 1, 2, 3, 4 에 대하여 ' + NB('P(Y = k) = ' + fr(1, 2) + ' P(X = k) + ' + fr(1, 8)) + ' 이다. E(X) = 3 일 때, E(Y) 의 값은?',
          steps: [['E(Y) 는 k × P(Y = k) 를 모두 더한 값', 'k = 1, 2, 3, 4 에 대하여 더한다. 기댓값의 뜻이다. 더하는 항 하나에 주어진 식을 넣는다.'],
            [NB('k × P(Y = k) =') + ' ' + NB(fr(1, 2) + ' × k × P(X = k) + ' + fr('k', 8)), '항 하나가 두 부분으로 나뉜다. 두 부분을 따로 더한다.'],
            ['앞부분을 모두 더하면 ' + NB(fr(1, 2) + ' × E(X) = ' + fr(3, 2)), 'k × P(X = k) 를 모두 더한 값이 E(X) 이기 때문이다.'],
            ['뒷부분을 모두 더하면 ' + NB(fr('1 + 2 + 3 + 4', 8) + ' = ' + fr(5, 4)), ''],
            [J('E(Y) = ' + fr(3, 2) + ' + ' + fr(5, 4) + ' =', fr(11, 4)), 'X 의 확률을 하나하나 구하지 않아도 E(X) 만으로 구해진다.']], a: fr(11, 4) },
        { k: 'trap', h: '값만 더해서 나누었다', q: '확률변수 X 의 확률분포를 나타낸 그래프가 그림과 같을 때, E(X) 의 값은?',
          f: ['p5bar', BR([0, 1, 2], ['1/2', '1/3', '1/6'])],
          bad: NB(fr('0 + 1 + 2', 3) + ' = 1') + ' 이다.',
          good: J('0 × ' + fr(1, 2) + ' + 1 × ' + fr(1, 3) + ' + 2 × ' + fr(1, 6) + ' =', fr(2, 3)) + ' 이다.',
          t: ['3 으로 나눈 것은 세 값의 확률이 모두 ' + fr(1, 3) + ' 일 때의 평균이다. 확률이 서로 다르면 값마다 자기 확률을 곱해야 한다.'] },
        { k: 'trap', h: 'X 가 가질 수 없는 값이 나왔다', q: '한 개의 주사위를 던져서 나온 눈의 수를 확률변수 X 라 할 때, E(X) 의 값은?',
          f: ['p5bar', BR([1, 2, 3, 4, 5, 6], ['1/6', '1/6', '1/6', '1/6', '1/6', '1/6'], { H: 60, ct: 3.5, ctt: 'E(X) = 7/2' })],
          bad: NB(fr(7, 2)) + ' 이 나왔는데 그런 눈은 없으므로 계산이 틀렸다.',
          good: J('E(X) = (1 + 2 + 3 + 4 + 5 + 6) × ' + fr(1, 6) + ' =', fr(21, 6) + ' = ' + fr(7, 2)) + ' 이 맞다.',
          t: ['기댓값은 시행을 여러 번 되풀이할 때 나온 값들의 평균이 가까워지는 수다. X 가 실제로 가지는 값이 아니어도 된다. 다만 X 의 가장 작은 값보다 작거나 가장 큰 값보다 클 수는 없으므로, 그런 값이 나왔다면 계산을 다시 본다.'] }
      ] },
    // ───────── 4. 분산과 표준편차 ─────────
    { id: 'vari', n: '이산확률변수의 분산과 표준편차', s: '평균에서 얼마나 흩어져 있는가', ty: ['ex2', 'var'], chk: ['P5.ex2', 'P5.var'],
      gist: { f: ['p5tab', TB([0, 1, 2], ['3/10', '6/10', '1/10'], { rows: [{ n: PX, v: ['3/10', '6/10', '1/10'], s: '1' }, { n: 'x × P(X = x)', v: ['0', '6/10', '2/10'], s: '8/10' }, { n: 'x^2 × P(X = x)', v: ['0', '6/10', '4/10'], s: '1' }], lw: 92, hs: 1 })], box: ['이산확률변수 X 에 대하여', NB('V(X) = ' + EX2 + ' − ' + SQE), NB('σ(X) = ' + rt('V(X)'))],
        t: ['(제곱의 평균) − ' + NB('(평균의 제곱)이다.') + ' 표에 두 줄을 더해 E(X) 와 ' + EX2 + ' 을 먼저 구한다.', '그림에서는 ' + NB('E(X) = ' + fr(4, 5)) + ', ' + NB(EX2 + ' = 1') + ' 이므로 ' + NB('V(X) = 1 − ' + fr(16, 25) + ' = ' + fr(9, 25)) + ' 이다.'] },
      gk: { ex2: { f: ['p3bar', { in: blank(19), on: fill([['b', 3], ['a', 16]]), w: 14, leg: [[['b', '분산 3'], ['a', '평균의 제곱 16']]] }], box: ['확률변수 X 에 대하여', NB(EX2 + ' = V(X) + ' + SQE)], t: ['V(X) = ' + EX2 + ' − ' + SQE + ' 을 옮겨 적은 것이다.', 'E(X) = 4, V(X) = 3 이면 ' + NB(EX2 + ' = 3 + ' + sp(4, 2) + ' = 19') + ' 이다.'] } },
      cards: [
        { k: 'hook', h: '평균이 같아도 다르다',
          t0: ['두 확률변수 X, Y 는 평균이 모두 3 이다. 그런데 막대그래프를 보면 값이 흩어진 정도가 다르다.'],
          f: ['p5bar', { x: [2, 3, 4], lo: 1, hi: 5, p: [1, 2, 1], t: ['1/4', '1/2', '1/4'], ct: 3, set: [{ ctt: 'E(X) = 3' }, { x: [1, 3, 5], xn: 'y', yn: 'P(Y = y)', ctt: 'E(Y) = 3' }] }],
          ctl: { k: 'tabs', o: ['X', 'Y'], v: 0 },
          cap: function (v) { return v ? J('1 × ' + fr(1, 4) + ' + 3 × ' + fr(1, 2) + ' + 5 × ' + fr(1, 4), '= 3') : J('2 × ' + fr(1, 4) + ' + 3 × ' + fr(1, 2) + ' + 4 × ' + fr(1, 4), '= 3'); },
          t: ['X 의 값은 평균 3 에서 1 만큼까지만 떨어져 있고, Y 의 값은 2 만큼까지 떨어져 있다.', '평균만으로는 이 차이를 알 수 없다. 값이 평균에서 얼마나 떨어져 있는지를 나타내는 수가 따로 필요하다.'] },
        { k: 'see', h: '편차를 제곱하는 까닭',
          t0: ['확률변수 X 의 평균을 m 이라 할 때, X − m 을 X 의 <em>편차</em>라고 한다. 그림에서는 m = 3 이다.'],
          f: ['p5tab', { x: ['2', '3', '4'], lw: 98, set: [{ rows: [{ n: PX, v: ['1/4', '1/2', '1/4'], s: '1' }, { n: '편차 x − 3', v: ['−1', '0', '1'] }, { n: '편차 × 확률', v: ['−1/4', '0', '1/4'], s: '0' }], hs: 1 }, { rows: [{ n: PX, v: ['1/4', '1/2', '1/4'], s: '1' }, { n: '편차의 제곱', v: ['1', '0', '1'] }, { n: '제곱 × 확률', v: ['1/4', '0', '1/4'], s: '1/2' }], hs: 1 }] }],
          ctl: { k: 'tabs', o: ['편차', '편차의 제곱'], v: 0 },
          cap: function (v) { return v ? '편차의 제곱의 평균은 ' + fr(1, 2) + ' 이다' : '편차의 평균은 언제나 0 이 된다'; },
          t: ['평균보다 작은 값의 편차는 음수, 큰 값의 편차는 양수라서 그대로 평균을 내면 서로 지워져 0 이 된다.', '제곱하면 모두 0 이상이 되어 지워지지 않는다. 평균에서 멀리 떨어진 값일수록 제곱이 크므로, 흩어진 정도가 수에 나타난다.'] },
        { k: 'rule', h: '분산과 표준편차',
          f: ['p5bar', BR([2, 3, 4], ['1/4', '1/2', '1/4'], { lo: 1, hi: 5, ct: 3, ctt: 'E(X) = 3', sd: [3, .7071, 'σ(X)'] })],
          box: ['이산확률변수 X 의 확률질량함수가 ' + J('P(X = ' + xi('i') + ') = ' + pi('i'), '(i = 1, 2, …, n)') + ' 이고 E(X) = m 일 때, 편차의 제곱의 평균', J('V(X) = E(' + sp('(X − m)', 2) + ') =', sig('i = 1', 'n', sp('(' + xi('i') + ' − m)', 2) + pi('i')) + ' 를') + ' X 의 <em>분산</em>이라 하고, 분산의 양의 제곱근', NB('σ(X) = ' + rt('V(X)') + ' 를') + ' X 의 <em>표준편차</em>라고 한다.'],
          ex: ['X 가 값 2, 3, 4 를 차례로 ' + fr(1, 4) + ', ' + fr(1, 2) + ', ' + fr(1, 4) + ' 의 확률로 가질 때, m = 3 이므로', J('V(X) =', sp('(−1)', 2) + ' × ' + fr(1, 4) + ' + ' + sp(0, 2) + ' × ' + fr(1, 2) + ' + ' + sp(1, 2) + ' × ' + fr(1, 4) + ' =', fr(1, 2)), NB('σ(X) = ' + rt(fr(1, 2)) + ' = ' + fr(rt(2), 2))],
          t: ['제곱해서 구한 분산은 단위까지 제곱된다. 길이를 ' + TX('cm') + ' 로 재었다면 분산의 단위는 ' + NB(TX('cm<sup>2</sup>') + ' 이다.') + ' 다시 제곱근을 구하면 처음 단위로 돌아온다. 그래서 흩어진 정도를 처음의 값과 견줄 때는 표준편차를 쓴다.', '표준편차가 작을수록 X 의 값이 평균 가까이에 모여 있다.'] },
        { k: 'rule', h: '분산을 쉽게 구하는 식',
          f: ['p5tab', TB([0, 1, 2], ['3/10', '6/10', '1/10'], { rows: [{ n: PX, v: ['3/10', '6/10', '1/10'], s: '1' }, { n: 'x × P(X = x)', v: ['0', '6/10', '2/10'], s: '8/10' }, { n: 'x^2 × P(X = x)', v: ['0', '6/10', '4/10'], s: '1' }], lw: 92, hs: 1 })],
          box: ['이산확률변수 X 에 대하여', NB('V(X) = ' + EX2 + ' − ' + SQE)],
          ex: ['X 의 확률분포가 그림의 표와 같을 때 ' + NB('E(X) = ' + fr(8, 10) + ' = ' + fr(4, 5)) + ', ' + NB(EX2 + ' = 1') + ' 이므로', J('V(X) = 1 − ' + sp('(' + fr(4, 5) + ')', 2) + ' =', fr(9, 25)) + ', ' + NB('σ(X) = ' + fr(3, 5))],
          t: ['E(X) = m 이라 하고 ' + NB(sp('(' + xi('i') + ' − m)', 2)) + ' 을 전개해서 확률을 곱해 더하면', [J('V(X) =', sig('i = 1', 'n', xi('i') + '<sup>2</sup>' + pi('i')) + ' − 2m' + sig('i = 1', 'n', xi('i') + pi('i')) + ' + ' + sp('m', 2) + sig('i = 1', 'n', pi('i'))), J('= ' + EX2 + ' − 2m × m + ' + sp('m', 2) + ' × 1 =', EX2 + ' − ' + sp('m', 2))], '편차를 일일이 구하지 않아도 된다. 평균이 분수일 때 특히 편하다.'] },
        { k: 'walk', h: '표에서 분산과 표준편차 구하기', q: '확률변수 X 의 확률분포를 나타낸 표가 그림과 같을 때, V(X) 와 σ(X) 의 값은?',
          f: ['p5tab', TB([0, 1, 3], ['1/3', '1/2', '1/6'])],
          steps: [[J('E(X) =', '0 × ' + fr(1, 3) + ' + 1 × ' + fr(1, 2) + ' + 3 × ' + fr(1, 6) + ' = 1'), '평균을 먼저 구한다.', ['p5bar', BR([0, 1, 3], ['1/3', '1/2', '1/6'], { ct: 1, ctt: 'E(X) = 1' })]],
            [J(EX2 + ' =', sp(0, 2) + ' × ' + fr(1, 3) + ' + ' + sp(1, 2) + ' × ' + fr(1, 2) + ' + ' + sp(3, 2) + ' × ' + fr(1, 6) + ' = 2'), '제곱하는 것은 값이다. 확률은 제곱하지 않는다.'],
            [NB('V(X) = 2 − ' + sp(1, 2) + ' = 1'), '제곱의 평균에서 평균의 제곱을 뺀다.'],
            [NB('σ(X) = ' + rt(1) + ' = 1'), '분산의 양의 제곱근을 구한다.']], a: NB('V(X) = 1') + ', ' + NB('σ(X) = 1') },
        { k: 'walk', h: '확률분포를 구해서 표준편차까지', q: '빨간 공 2개와 흰 공 2개가 들어 있는 주머니에서 임의로 2개의 공을 동시에 꺼낼 때, 꺼낸 빨간 공의 개수를 확률변수 X 라 하자. σ(X) 의 값은?',
          f: ['p4bag', { rows: [{ n: '주머니', r: 2, w: 2 }] }],
          steps: [[NB(PX + ' = ' + fr(cn(2, 'x') + ' × ' + cn(2, '2 − x'), cn(4, 2))), '빨간 공을 x개, 흰 공을 (2 − x)개 꺼낸다. X 의 값은 0, 1, 2 이다.', ['p5tab', TB([0, 1, 2], ['1/6', '4/6', '1/6'])]],
            [J('E(X) =', '0 × ' + fr(1, 6) + ' + 1 × ' + fr(4, 6) + ' + 2 × ' + fr(1, 6) + ' = 1'), '평균을 구한다. 좌우가 대칭이므로 가운데 값 1 이 된다.'],
            [J(EX2 + ' =', sp(0, 2) + ' × ' + fr(1, 6) + ' + ' + sp(1, 2) + ' × ' + fr(4, 6) + ' + ' + sp(2, 2) + ' × ' + fr(1, 6) + ' =', fr(8, 6) + ' = ' + fr(4, 3)), '제곱의 평균을 구한다.'],
            [NB('V(X) = ' + fr(4, 3) + ' − 1 = ' + fr(1, 3)), '분산을 구한다.'],
            [NB('σ(X) = ' + rt(fr(1, 3)) + ' = ' + fr(rt(3), 3)), '묻는 것은 표준편차이므로 제곱근까지 구한다.', ['p5bar', BR([0, 1, 2], ['1/6', '4/6', '1/6'], { ct: 1, ctt: 'E(X) = 1', sd: [1, .5774, 'σ(X)'] })]]], a: fr(rt(3), 3) },
        { k: 'walk', h: '평균과 분산에서 제곱의 평균으로', q: '확률변수 X 에 대하여 E(X) = 4, V(X) = 3 일 때, ' + EX2 + ' 의 값은?',
          steps: [[NB('V(X) = ' + EX2 + ' − ' + SQE), '세 값을 잇는 식을 쓴다.'],
            [NB(EX2 + ' = V(X) + ' + SQE), EX2 + ' 을 남기고 옮긴다.', ['p3bar', { in: blank(19), on: fill([['b', 3], ['a', 16]]), w: 14, leg: [[['b', '분산 3'], ['a', '평균의 제곱 16']]] }]],
            [NB(EX2 + ' = 3 + ' + sp(4, 2) + ' = 19'), '평균은 제곱해서 넣는다.']], a: '19' },
        { k: 'trap', h: '제곱의 평균과 평균의 제곱', q: '확률변수 X 의 확률분포를 나타낸 표가 그림과 같을 때, ' + EX2 + ' 의 값은?',
          f: ['p5tab', TB([0, 2], ['1/2', '1/2'])],
          bad: NB('E(X) = 0 × ' + fr(1, 2) + ' + 2 × ' + fr(1, 2) + ' = 1') + ' 이므로 ' + NB(EX2 + ' = ' + sp(1, 2) + ' = 1') + ' 이다.',
          good: J(EX2 + ' = ' + sp(0, 2) + ' × ' + fr(1, 2) + ' + ' + sp(2, 2) + ' × ' + fr(1, 2) + ' =', '2') + ' 이다.',
          t: [EX2 + ' 은 값을 먼저 제곱해서 평균을 낸 것이고, ' + SQE + ' 은 평균을 내고 나서 제곱한 것이다. 둘의 차가 바로 분산이다.', [NB('V(X) = 2 − 1 = 1')], '분산은 0 이상이므로 ' + EX2 + ' 은 ' + NB(SQE + ' 보다') + ' 작을 수 없다.'] }
      ] },
    // ───────── 5. aX + b ─────────
    { id: 'lin', n: '확률변수 aX + b', s: '평균은 따라 옮겨지고, 흩어진 정도는 배로만 변한다', ty: ['lin'], chk: ['P5.lin'],
      gist: { f: ['stack', [['p5bar', { x: [1, 2, 3], p: [1, 2, 1], nv: 1, H: 34, lo: 0, hi: 8 }], ['p5bar', { x: [3, 5, 7], p: [1, 2, 1], nv: 1, H: 34, lo: 0, hi: 8, xn: 'y', yn: 'P(Y = y)' }]]], box: ['확률변수 X 와 두 상수 a (a ≠ 0), b 에 대하여', NB('E(aX + b) = aE(X) + b'), NB('V(aX + b) = ' + sp('a', 2) + 'V(X)'), NB('σ(aX + b) = |a|σ(X)')],
        t: ['그림은 X 와 Y = 2X + 1 의 확률분포다. 막대의 높이는 그대로이고 가로축에서의 위치만 바뀐다.', 'b 를 더하면 통째로 옮겨질 뿐이라 분산은 변하지 않는다. a 를 곱하면 사이가 |a|배가 되므로 표준편차는 |a|배, 분산은 ' + sp('a', 2) + '배가 된다.'] },
      cards: [
        { k: 'hook', h: '더하면 옮겨지고, 곱하면 벌어진다',
          t0: ['확률변수 X 는 값 1, 2, 3 을 차례로 ' + fr(1, 4) + ', ' + fr(1, 2) + ', ' + fr(1, 4) + ' 의 확률로 가진다. X 의 값에 3 을 더하거나 2 를 곱하면 어떻게 될까?'],
          f: ['p5bar', { p: [1, 2, 1], t: ['1/4', '1/2', '1/4'], x: [1, 2, 3], lo: 0, hi: 7, H: 60, set: [{ ct: 2, ctt: 'E(X) = 2', sd: [2, .7071, 'σ(X)'] }, { x: [4, 5, 6], ct: 5, ctt: 'E(Y) = 5', sd: [5, .7071, 'σ(Y)'], xn: 'y', yn: 'P(Y = y)' }, { x: [2, 4, 6], ct: 4, ctt: 'E(Y) = 4', sd: [4, 1.4142, 'σ(Y)'], xn: 'y', yn: 'P(Y = y)' }] }],
          ctl: { k: 'tabs', o: ['X', 'Y = X + 3', 'Y = 2X'], v: 0 },
          cap: function (v) { return ['평균 2, 분산 ' + fr(1, 2), '평균 5, 분산 ' + fr(1, 2) + '. 오른쪽으로 3 만큼 옮겨졌다', '평균 4, 분산 2. 막대 사이가 2배로 벌어졌다'][v]; },
          t: ['3 을 더하면 막대가 통째로 옮겨진다. 평균은 3 만큼 커지지만 흩어진 정도는 그대로다.', '2 를 곱하면 막대 사이가 2배가 된다. 평균도 2배, 표준편차도 2배가 된다. 분산은 표준편차의 제곱이므로 4배다.'] },
        { k: 'see', h: '확률은 그대로, 값만 바뀐다',
          t0: ['Y = 2X + 1 이라 하자. X = 1 이면 Y = 3 이므로 ' + NB('P(Y = 3) = P(X = 1)') + ' 이다.'],
          f: ['p5tab', { x: ['1', '2', '3'], rows: [{ n: 'Y = 2X + 1', v: ['3', '5', '7'] }, { n: '확률', v: ['1/4', '1/2', '1/4'], s: '1' }], lw: 82 }],
          t: ['Y 의 평균은 Y 의 값에 X 의 확률을 그대로 곱해서 더하면 된다.', [J('E(Y) = (2 × 1 + 1) × ' + fr(1, 4), '+ (2 × 2 + 1) × ' + fr(1, 2), '+ (2 × 3 + 1) × ' + fr(1, 4))], '곱한 2 와 더한 1 을 따로 모으면', [J('E(Y) =', '2 × E(X) + 1 × (확률의 합) =', '2E(X) + 1')], 'E(X) = 2 이므로 E(Y) = 5 이다. 표에서 직접 구해도 ' + NB('3 × ' + fr(1, 4) + ' + 5 × ' + fr(1, 2) + ' + 7 × ' + fr(1, 4) + ' = 5') + ' 로 같다.'] },
        { k: 'rule', h: 'aX + b 의 평균, 분산, 표준편차',
          f: ['stack', [['p5bar', { x: [1, 2, 3], p: [1, 2, 1], nv: 1, H: 34, lo: 0, hi: 8 }], ['p5bar', { x: [3, 5, 7], p: [1, 2, 1], nv: 1, H: 34, lo: 0, hi: 8, xn: 'y', yn: 'P(Y = y)', note: 'X 와 Y = 2X + 1 의 확률분포', nc: INK }]]],
          box: ['확률변수 X 와 두 상수 a (a ≠ 0), b 에 대하여', NO('①') + NB('E(aX + b) = aE(X) + b'), NO('②') + NB('V(aX + b) = ' + sp('a', 2) + 'V(X)'), NO('③') + NB('σ(aX + b) = |a|σ(X)')],
          ex: ['E(X) = 5, V(X) = 4 일 때 Y = −3X + 2 에 대하여', NB('E(Y) = −3 × 5 + 2 = −13'), NB('V(Y) = ' + sp('(−3)', 2) + ' × 4 = 36') + ', ' + NB('σ(Y) = |−3| × 2 = 6')],
          t: ['편차를 보면 까닭을 알 수 있다. Y = aX + b 의 편차는 ' + NB('(aX + b) − (am + b) = a(X − m)') + ' 이다. b 는 지워지고 a 만 남는다. (단, m = E(X))', '편차를 제곱하면 ' + sp('a', 2) + ' 이 곱해지므로 분산은 ' + sp('a', 2) + '배다. 표준편차는 0 이상이므로 a 가 음수여도 |a| 를 곱한다.'] },
        { k: 'walk', h: '표에서 aX + b 까지', q: '확률변수 X 의 확률분포를 나타낸 표가 그림과 같을 때, 확률변수 Y = 3X + 1 의 평균, 분산, 표준편차는?',
          f: ['p5tab', TB([1, 2, 3], ['1/3', '1/3', '1/3'])],
          steps: [[NB('E(X) = (1 + 2 + 3) × ' + fr(1, 3) + ' = 2'), 'X 의 평균부터 구한다.'],
            [J('V(X) = (' + sp(1, 2) + ' + ' + sp(2, 2) + ' + ' + sp(3, 2) + ') × ' + fr(1, 3) + ' − ' + sp(2, 2) + ' =', fr(14, 3) + ' − 4 = ' + fr(2, 3)), '제곱의 평균에서 평균의 제곱을 뺀다.'],
            [NB('E(Y) = 3 × 2 + 1 = 7'), '평균에는 3 을 곱하고 1 을 더한다.'],
            [NB('V(Y) = ' + sp(3, 2) + ' × ' + fr(2, 3) + ' = 6') + ', ' + NB('σ(Y) = ' + rt(6)), '분산에는 ' + sp(3, 2) + ' 을 곱한다. 더한 1 은 쓰지 않는다.', ['p5tab', { x: ['1', '2', '3'], rows: [{ n: 'Y = 3X + 1', v: ['4', '7', '10'] }, { n: '확률', v: ['1/3', '1/3', '1/3'], s: '1' }], lw: 82 }]]], a: '평균 7, 분산 6, 표준편차 ' + rt(6) },
        { k: 'walk', h: '거꾸로 X 의 평균과 분산 구하기', q: '확률변수 X 에 대하여 E(3X − 2) = 10, V(3X − 2) = 45 일 때, ' + EX2 + ' 의 값은?',
          steps: [[NB('3E(X) − 2 = 10, E(X) = 4'), '평균의 성질로 E(X) 를 구한다.'],
            [NB(sp(3, 2) + ' × V(X) = 45, V(X) = 5'), '분산의 성질로 V(X) 를 구한다. −2 는 분산에 영향을 주지 않는다.'],
            [J(EX2 + ' = V(X) + ' + SQE + ' =', '5 + ' + sp(4, 2) + ' = 21'), '제곱의 평균은 분산에 평균의 제곱을 더한 것이다.', ['p3bar', { in: blank(21), on: fill([['b', 5], ['a', 16]]), w: 12.6, leg: [[['b', '분산 5'], ['a', '평균의 제곱 16']]] }]]], a: '21' },
        { k: 'walk', h: '큰 값을 작게 바꾸어 구하기', q: '확률변수 X 의 확률분포를 나타낸 표가 그림과 같을 때, σ(X) 의 값은?',
          f: ['p5tab', TB([110, 120, 130, 140], ['1/10', '2/10', '3/10', '4/10'])],
          steps: [[NB('Y = ' + fr('X − 100', 10)), '100 을 빼고 10 으로 나누면 값이 1, 2, 3, 4 로 작아진다.', ['p5tab', { xn: 'Y', x: ['1', '2', '3', '4'], rows: [{ n: 'P(Y = y)', v: ['1/10', '2/10', '3/10', '4/10'], s: '1' }] }]],
            [J('E(Y) =', fr('1 + 4 + 9 + 16', 10) + ' = 3'), '값마다 확률을 곱해서 더한다.'],
            [J('V(Y) =', fr('1 + 8 + 27 + 64', 10) + ' − ' + sp(3, 2) + ' = 10 − 9 = 1'), '값의 제곱마다 확률을 곱해서 더하고 평균의 제곱을 뺀다.'],
            [J('σ(X) = σ(10Y + 100) =', '10 × σ(Y) = 10'), 'X 를 Y 로 나타내면 X = 10Y + 100 이다. 표준편차는 10배가 된다.']], a: '10' },
        { k: 'trap', h: '분산에 b 를 더했다', q: '확률변수 X 에 대하여 V(X) = 3 일 때, V(2X + 5) 의 값은?',
          f: ['p5bar', { p: [3, 2, 3], t: ['3/8', '2/8', '3/8'], lo: 0, hi: 16, H: 50, dn: 1, set: [{ x: [1, 3, 5], ct: 3, ctt: 'E(X) = 3', sd: [3, 1.7321, 'σ(X)'] }, { x: [2, 6, 10], xn: 'y', yn: 'P(Y = y)', ct: 6, ctt: 'E(Y) = 6', sd: [6, 3.4641, 'σ(Y)'] }, { x: [7, 11, 15], xn: 'y', yn: 'P(Y = y)', ct: 11, ctt: 'E(Y) = 11', sd: [11, 3.4641, 'σ(Y)'] }] }],
          ctl: { k: 'tabs', o: ['X', 'Y = 2X', 'Y = 2X + 5'], v: 0 },
          cap: function (v) { return ['V(X) = 3 인 분포의 한 예', '막대 사이가 2배로 벌어져 분산은 12 가 된다', '통째로 옮겨질 뿐이라 분산은 12 그대로다'][v]; },
          bad: '평균처럼 ' + NB('2 × 3 + 5 = 11') + ' 이다.',
          good: J('V(2X + 5) =', sp(2, 2) + ' × V(X) =', '4 × 3 = 12 이다.'),
          t: ['분산은 흩어진 정도다. 모든 값에 똑같이 5 를 더하면 통째로 옮겨질 뿐이므로 5 는 나타나지 않는다. 곱한 2 는 <em>제곱해서</em> 곱한다.'] }
      ] },
    // ───────── 6. 이항분포 ─────────
    { id: 'binom', n: '이항분포', s: '독립시행에서 일어난 횟수의 확률분포', ty: ['bpk'], chk: ['P5.bpk'],
      gist: { f: ['p4bar', { n: 4, p: [1, 3], xt: '일어난 횟수 x' }], box: ['한 번의 시행에서 사건 A 가 일어날 확률이 ' + NB('p (0 &lt; p &lt; 1)') + ' 일 때, n번의 독립시행에서 A 가 일어나는 횟수를 X 라 하면', J(PX + ' =', Cn('n', 'x') + ' ' + sp('p', 'x') + sp('q', 'n − x')), J('(단, x = 0, 1, 2, …, n 이고', 'q = 1 − p)')],
        t: ['이 확률분포를 이항분포라 하고 기호로 ' + NB(BN('n', 'p') + ' 와') + ' 같이 나타낸다.', '그림은 X 가 이항분포 ' + NB(BN(4, fr(1, 3)) + ' 을') + ' 따를 때다. ' + J('P(X = 2) =', Cn(4, 2) + ' × ' + sp('(' + fr(1, 3) + ')', 2) + ' × ' + sp('(' + fr(2, 3) + ')', 2) + ' =', fr(24, 81) + ' 이다.')] },
      cards: [
        { k: 'hook', h: '자유투 3번 가운데 몇 번 성공할까',
          t0: ['자유투를 1번 던질 때 성공할 확률이 ' + fr(2, 3) + ' 인 선수가 자유투를 3번 던진다. 성공한 횟수를 확률변수 X 라 하고 X 의 확률분포를 구해 보자. (단, 각 자유투의 결과는 서로 독립이다.)'],
          f: ['p4bar', { n: 3, p: [2, 3], xt: '성공한 횟수', set: [{ hot: [0] }, { hot: [1] }, { hot: [2] }, { hot: [3] }] }],
          ctl: { k: 'tabs', o: ['0번', '1번', '2번', '3번'], v: 0 },
          cap: function (v) { return [NB(Cn(3, 0) + ' × ' + sp('(' + fr(1, 3) + ')', 3) + ' = ' + fr(1, 27)), NB(Cn(3, 1) + ' × ' + fr(2, 3) + ' × ' + sp('(' + fr(1, 3) + ')', 2) + ' = ' + fr(6, 27)), NB(Cn(3, 2) + ' × ' + sp('(' + fr(2, 3) + ')', 2) + ' × ' + fr(1, 3) + ' = ' + fr(12, 27)), NB(Cn(3, 3) + ' × ' + sp('(' + fr(2, 3) + ')', 3) + ' = ' + fr(8, 27))][v]; },
          t: ['3번 가운데 성공하는 자리를 고르는 경우의 수에 성공할 확률과 실패할 확률을 횟수만큼 곱한다. 곧 독립시행의 확률이다.', '횟수마다 이렇게 구한 확률을 모두 모으면 하나의 확률분포가 된다.'] },
        { k: 'word', h: '이항분포와 그 기호',
          f: ['p5name', { s: 'B', a: 'n', b: 'p', ta: '시행 횟수', tb: '한 번의 시행에서 일어날 확률', xb: 206 }],
          box: ['한 번의 시행에서 사건 A 가 일어날 확률이 ' + NB('p (0 &lt; p &lt; 1)') + ' 로 일정할 때, n번의 독립시행에서 사건 A 가 일어나는 횟수를 확률변수 X 라 하면 X 의 확률질량함수는', J(PX + ' =', Cn('n', 'x') + ' ' + sp('p', 'x') + sp('q', 'n − x')) + ' ' + J('(단, x = 0, 1, 2, …, n 이고', 'q = 1 − p)'), '이 확률분포를 <em>이항분포</em>라 하고 기호로 ' + NB(BN('n', 'p') + ' 와') + ' 같이 나타내며, X 는 이항분포 ' + NB(BN('n', 'p') + ' 를') + ' 따른다고 한다.'],
          ex: ['한 개의 주사위를 20번 던질 때 3 의 배수의 눈이 나오는 횟수 X 는 이항분포 ' + NB(BN(20, fr(1, 3)) + ' 을') + ' 따른다.', NB(PX + ' = ' + Cn(20, 'x') + ' ' + sp('(' + fr(1, 3) + ')', 'x') + sp('(' + fr(2, 3) + ')', '20 − x')) + ' ' + NB('(x = 0, 1, 2, …, 20)')],
          t: ['몇 번 하는지(n)와 한 번에 일어날 확률(p), 두 수만 알면 분포가 정해진다. X 가 가질 수 있는 값은 0 부터 n 까지 (n + 1)개다.'] },
        { k: 'see', h: '왜 ‘이항’분포일까',
          t0: ['n = 3 일 때 X 의 확률분포를 p 와 q 로 적어 보자. (단, q = 1 − p)'],
          f: ['p5tab', { x: ['0', '1', '2', '3'], rows: [{ n: PX, v: ['q^3', '3pq^2', '3p^2q', 'p^3'], s: '1' }] }],
          t: ['네 확률은 이항정리로 ' + NB(sp('(q + p)', 3) + ' 을') + ' 전개한 식의 각 항과 같다.', [J(sp('(q + p)', 3) + ' =', sp('q', 3) + ' + 3p' + sp('q', 2) + ' + 3' + sp('p', 2) + 'q + ' + sp('p', 3))], 'q + p = 1 이므로 네 확률을 모두 더하면 1 이 된다. 항이 둘인 식 q + p 의 거듭제곱을 전개할 때 나오는 분포라서 이항분포라고 부른다.'] },
        { k: 'see', h: '이항분포인지 가려 보기',
          t0: ['빨간 공 3개와 흰 공 2개가 들어 있는 주머니에서 임의로 공을 1개씩 2번 꺼낼 때, 빨간 공이 나오는 횟수를 X 라 하자.'],
          f: ['p4bag', { set: [{ rows: [{ n: '첫 번째', r: 3, w: 2, p: '3/5', pn: '빨간 공' }, { n: '두 번째(다시 넣었다)', r: 3, w: 2, p: '3/5', pn: '빨간 공' }] }, { rows: [{ n: '첫 번째', r: 3, w: 2, p: '3/5', pn: '빨간 공' }, { n: '두 번째(넣지 않았다)', r: 2, w: 2, out: ['r'], p: '2/4', pn: '빨간 공' }] }] }],
          ctl: { k: 'tabs', o: ['다시 넣을 때', '넣지 않을 때'], v: 0 },
          cap: function (v) { return v ? '첫 번째에 빨간 공을 꺼내면 두 번째의 확률이 달라지므로 이항분포를 따르지 않는다' : '꺼낼 때마다 확률이 같으므로 ' + BN(2, fr(3, 5)) + ' 을 따른다'; },
          rh: ['확률변수 X', '이항분포인가'],
          rows: [['한 개의 동전을 10번 던질 때 앞면이 나오는 횟수', '그렇다. ' + NB(BN(10, fr(1, 2)))], ['한 개의 주사위를 6 의 눈이 나올 때까지 던지는 횟수', '아니다. 시행 횟수가 정해져 있지 않다.'], ['흰 공 3개, 검은 공 5개에서 임의로 2개를 동시에 꺼낼 때 흰 공의 개수', '아니다. 독립시행이 아니다.']],
          t: ['3가지를 확인한다. 시행 횟수가 정해져 있는가, 시행마다 확률이 같은가, 시행이 서로 독립인가.'] },
        { k: 'walk', h: '이항분포의 확률 구하기', q: '확률변수 X 가 이항분포 ' + NB(BN(4, fr(1, 3)) + ' 을') + ' 따를 때, P(X = 2) 와 P(X ≥ 1) 의 값은?',
          steps: [['n = 4, p = ' + fr(1, 3) + ', q = ' + fr(2, 3), '기호의 앞자리가 시행 횟수, 뒷자리가 한 번의 시행에서 일어날 확률이다. q 는 1 − p 이다.', ['p4bar', { n: 4, p: [1, 3], nv: 1, xt: '일어난 횟수 x' }]],
            [J('P(X = 2) =', Cn(4, 2) + ' × ' + sp('(' + fr(1, 3) + ')', 2) + ' × ' + sp('(' + fr(2, 3) + ')', 2) + ' =', fr(24, 81) + ' = ' + fr(8, 27)), 'x = 2 를 넣는다. ' + Cn(4, 2) + ' = 6 이고 ' + NB(fr(1, 9) + ' × ' + fr(4, 9) + ' = ' + fr(4, 81)) + ' 이다.'],
            [J('P(X ≥ 1) = 1 − P(X = 0) =', '1 − ' + sp('(' + fr(2, 3) + ')', 4) + ' =', '1 − ' + fr(16, 81) + ' = ' + fr(65, 81)), '1 이상인 값은 4개나 되므로 여사건인 X = 0 의 확률을 1 에서 뺀다.', ['p4bar', { n: 4, p: [1, 3], hot: [1, 2, 3, 4], xt: '일어난 횟수 x' }]]], a: NB('P(X = 2) = ' + fr(8, 27)) + ', ' + NB('P(X ≥ 1) = ' + fr(65, 81)) },
        { k: 'walk', h: '글에서 이항분포 찾기', q: '화살을 1번 쏠 때 10점을 맞힐 확률이 ' + fr(3, 4) + ' 인 양궁 선수가 화살을 4번 쏜다. 10점을 맞힌 횟수를 확률변수 X 라 할 때, P(X ≥ 3) 의 값은? (단, 각 화살의 결과는 서로 독립이다.)',
          steps: [['X 는 ' + NB(BN(4, fr(3, 4)) + ' 을') + ' 따른다.', '4번의 독립시행이고, 한 번에 10점을 맞힐 확률이 ' + fr(3, 4) + ' 으로 일정하다.'],
            [NB('P(X = 3) = ' + Cn(4, 3) + ' × ' + sp('(' + fr(3, 4) + ')', 3) + ' × ' + fr(1, 4) + ' = ' + fr(108, 256)), '3번 맞히고 1번 맞히지 못한다.', ['p4bar', { n: 4, p: [3, 4], hot: [3], only: 1, xt: '10점을 맞힌 횟수' }]],
            [NB('P(X = 4) = ' + sp('(' + fr(3, 4) + ')', 4) + ' = ' + fr(81, 256)), '4번 모두 맞힌다.'],
            [J('P(X ≥ 3) =', fr(108, 256) + ' + ' + fr(81, 256) + ' = ' + fr(189, 256)), '3 이상인 값은 3, 4 이다. 두 확률을 더한다.', ['p4bar', { n: 4, p: [3, 4], hot: [3, 4], xt: '10점을 맞힌 횟수' }]]], a: fr(189, 256) },
        { k: 'walk', h: '확률 사이의 관계로 p 구하기', q: '확률변수 X 가 이항분포 ' + NB(BN(5, 'p') + ' 를') + ' 따르고 P(X = 3) = 2P(X = 2) 일 때, p 의 값은? (단, 0 &lt; p &lt; 1)',
          steps: [[J(Cn(5, 3) + ' ' + sp('p', 3) + sp('q', 2) + ' =', '2 × ' + Cn(5, 2) + ' ' + sp('p', 2) + sp('q', 3)), '두 확률을 식으로 쓴다. (단, q = 1 − p)'],
            [NB('p = 2q'), Cn(5, 3) + ' = ' + Cn(5, 2) + ' = 10 이고, 0 &lt; p &lt; 1 에서 p 와 q 는 0 이 아니므로 양변을 ' + NB('10' + sp('p', 2) + sp('q', 2) + ' 으로') + ' 나눌 수 있다.'],
            [NB('p = 2(1 − p), p = ' + fr(2, 3)), 'q 에 1 − p 를 넣어 푼다. 막대를 보면 3번의 확률이 2번의 확률의 2배다.', ['p4bar', { n: 5, p: [2, 3], hot: [2, 3], xt: '일어난 횟수 x' }]]], a: fr(2, 3) }
      ] },
    // ───────── 7. 이항분포의 평균과 표준편차 ─────────
    { id: 'bmean', n: '이항분포의 평균과 표준편차', s: '평균은 np, 분산은 npq', ty: ['binom', 'bnp', 'binlin'], chk: ['P5.binom', 'P5.bnp'],
      gist: { f: ['p5bin', { n: 180, p: 1 / 6, x: [12, 48], tk: 6, ct: 1, t: 'B(180, 1/6)' }], box: ['확률변수 X 가 이항분포 ' + NB(BN('n', 'p') + ' 를') + ' 따를 때', NB('E(X) = np') + ', ' + NB('V(X) = npq') + ', ' + NB('σ(X) = ' + rt('npq')), NB('(단, q = 1 − p)')],
        t: ['그림은 X 가 이항분포 ' + NB(BN(180, fr(1, 6)) + ' 을') + ' 따를 때다. 평균은 ' + NB('180 × ' + fr(1, 6) + ' = 30') + ', 분산은 ' + NB('30 × ' + fr(5, 6) + ' = 25') + ', 표준편차는 5 이다.'] },
      gk: { bnp: { f: ['p5bin', { n: 80, p: 1 / 4, x: [6, 34], tk: 5, ct: 1, t: 'B(80, 1/4)' }], box: ['확률변수 X 가 이항분포 ' + NB(BN('n', 'p') + ' 를') + ' 따를 때', NB('q = 1 − p = ' + fr('V(X)', 'E(X)')) + ', ' + NB('n = ' + fr('E(X)', 'p')) + ' ' + NB('(단, 0 &lt; p &lt; 1)')], t: ['V(X) = npq 를 E(X) = np 로 나누면 q 만 남는다. q 를 알면 p, 그다음 n 을 구한다.', 'E(X) = 20, V(X) = 15 이면 ' + NB('q = ' + fr(15, 20) + ' = ' + fr(3, 4)) + ', ' + NB('p = ' + fr(1, 4)) + ', ' + NB('n = 80') + ' 이다.'] },
        binlin: { f: ['p5bin', { n: 72, p: 1 / 3, x: [11, 37], tk: 4, ct: 1, t: 'B(72, 1/3)' }], box: ['확률변수 X 가 이항분포 ' + NB(BN('n', 'p') + ' 를') + ' 따르고 ' + NB('q = 1 − p, a ≠ 0') + ' 일 때', NB('E(aX + b) = anp + b'), NB('V(aX + b) = ' + sp('a', 2) + 'npq') + ', ' + NB('σ(aX + b) = |a|' + rt('npq'))], t: ['X 의 평균과 분산을 먼저 구한 다음 aX + b 의 식에 넣는다.', NB(BN(72, fr(1, 3)) + ' 이면') + ' E(X) = 24, V(X) = 16 이므로 ' + NB('E(4X − 72) = 24') + ', ' + NB('σ(4X − 72) = 4 × 4 = 16') + ' 이다.'] } },
      cards: [
        { k: 'hook', h: '60번 던지면 1 의 눈은 몇 번쯤 나올까',
          t0: ['한 개의 주사위를 n번 던질 때 1 의 눈이 나오는 횟수를 X 라 하면 X 는 이항분포 ' + NB(BN('n', fr(1, 6)) + ' 을') + ' 따른다.'],
          f: ['p5bin', { p: 1 / 6, x: [0, 34], tk: 5, ct: 1, set: [{ n: 30, t: 'n = 30' }, { n: 60, t: 'n = 60' }, { n: 120, t: 'n = 120' }] }],
          ctl: { k: 'tabs', o: ['30번', '60번', '120번'], v: 0 },
          cap: function (v) { return '평균은 ' + NB([30, 60, 120][v] + ' × ' + fr(1, 6) + ' = ' + [5, 10, 20][v] + '번'); },
          t: ['한 번에 ' + fr(1, 6) + ' 의 확률로 나오는 눈이라면 60번 가운데 10번쯤 나오리라고 짐작한다. 이 짐작이 바로 이항분포의 평균이다.', '막대그래프도 평균 근처가 가장 높고, 평균에서 멀어질수록 낮아진다.'] },
        { k: 'rule', h: '이항분포의 평균, 분산, 표준편차',
          f: ['p5bin', { n: 180, p: 1 / 6, x: [12, 48], tk: 6, ct: 1, t: 'B(180, 1/6)' }],
          box: ['확률변수 X 가 이항분포 ' + NB(BN('n', 'p') + ' 를') + ' 따를 때', NB('E(X) = np'), NB('V(X) = npq'), NB('σ(X) = ' + rt('npq')), NB('(단, q = 1 − p)')],
          ex: ['한 개의 주사위를 180번 던질 때 1 의 눈이 나오는 횟수 X 는 이항분포 ' + NB(BN(180, fr(1, 6)) + ' 을') + ' 따르므로', NB('E(X) = 180 × ' + fr(1, 6) + ' = 30'), NB('V(X) = 180 × ' + fr(1, 6) + ' × ' + fr(5, 6) + ' = 25') + ', ' + NB('σ(X) = 5')],
          t: ['X 의 값은 0 부터 180 까지 181개나 되지만 표를 만들 필요가 없다. n 과 p 만 읽으면 평균과 분산이 나온다.', '분산은 평균 np 에 q 를 한 번 더 곱한 것이다. q 는 1 보다 작으므로 이항분포의 분산은 언제나 평균보다 작다.'] },
        { k: 'see', h: 'n = 3 일 때 확인해 보기',
          t0: ['X 가 이항분포 ' + NB(BN(3, 'p') + ' 를') + ' 따를 때 확률분포표에서 평균을 직접 구해 보자. (단, q = 1 − p)'],
          f: ['p5tab', { x: ['0', '1', '2', '3'], rows: [{ n: PX, v: ['q^3', '3pq^2', '3p^2q', 'p^3'], s: '1' }, { n: 'x × P(X = x)', v: ['0', '3pq^2', '6p^2q', '3p^3'], s: '3p' }], lw: 88, hs: 1 }],
          t: [[J('E(X) =', '3p' + sp('q', 2) + ' + 6' + sp('p', 2) + 'q + 3' + sp('p', 3) + ' =', '3p(' + sp('q', 2) + ' + 2pq + ' + sp('p', 2) + ') =', '3p' + sp('(q + p)', 2) + ' = 3p')], 'q + p = 1 이므로 3p 만 남는다. n = 3 이니 np 와 같다.', '같은 방법으로 ' + EX2 + ' 을 구하면', [J(EX2 + ' =', '3p' + sp('q', 2) + ' + 12' + sp('p', 2) + 'q + 9' + sp('p', 3) + ' =', '3p(q + p)(q + 3p) = 3pq + 9' + sp('p', 2))], [J('V(X) =', '3pq + 9' + sp('p', 2) + ' − ' + sp('(3p)', 2) + ' = 3pq')], '분산도 npq 와 같다.'] },
        { k: 'see', h: 'p 에 따라 자리와 폭이 달라진다',
          t0: ['시행 횟수는 20번으로 같고 p 만 다른 세 이항분포다. 붉은 점선이 평균의 자리다.'],
          f: ['p5bin', { n: 20, x: [0, 20], tk: 5, ct: 1, ym: .22, set: [{ p: .2, t: 'B(20, 1/5)' }, { p: .5, t: 'B(20, 1/2)' }, { p: .8, t: 'B(20, 4/5)' }] }],
          ctl: { k: 'tabs', o: ['p 는 1/5', 'p 는 1/2', 'p 는 4/5'], v: 0 },
          cap: function (v) { return ['평균 4, 분산 ' + fr(16, 5), '평균 10, 분산 5', '평균 16, 분산 ' + fr(16, 5)][v]; },
          t: ['p 가 커지면 평균 np 가 커져 막대가 오른쪽으로 옮겨 간다.', '분산 npq 는 p = ' + fr(1, 2) + ' 일 때 가장 크다. p 가 0 이나 1 에 가까우면 결과가 한쪽으로 거의 정해지므로 흩어진 정도가 작다. p 와 q 를 서로 바꾼 두 분포는 분산이 같다.'] },
        { k: 'walk', h: '확률질량함수에서 n, p 읽기', q: '확률변수 X 의 확률질량함수가 ' + J(PX + ' =', Cn(48, 'x') + ' ' + sp('(' + fr(1, 4) + ')', 'x') + sp('(' + fr(3, 4) + ')', '48 − x')) + ' ' + NB('(x = 0, 1, 2, …, 48)') + ' 일 때, ' + EX2 + ' 의 값은?',
          steps: [['X 는 ' + NB(BN(48, fr(1, 4)) + ' 을') + ' 따른다.', '조합 기호의 앞 수가 n, x 제곱을 한 수가 p 이다.'],
            [NB('E(X) = 48 × ' + fr(1, 4) + ' = 12'), '평균은 np 이다.', ['p5bin', { n: 48, p: 1 / 4, x: [1, 24], tk: 4, ct: 1, t: 'B(48, 1/4)' }]],
            [NB('V(X) = 12 × ' + fr(3, 4) + ' = 9'), '분산은 np 에 q 를 곱한 것이다.'],
            [J(EX2 + ' = V(X) + ' + SQE + ' =', '9 + ' + sp(12, 2) + ' = 153'), '제곱의 평균은 분산에 평균의 제곱을 더한 것이다.']], a: '153' },
        { k: 'walk', h: '평균과 분산으로 n, p 구하기', q: '이항분포 ' + NB(BN('n', 'p') + ' 를') + ' 따르는 확률변수 X 에 대하여 E(X) = 20, V(X) = 15 일 때, n 의 값은?',
          steps: [[NB('np = 20') + ', ' + NB('npq = 15'), '평균과 분산의 식을 쓴다. (단, q = 1 − p)'],
            [NB('q = ' + fr(15, 20) + ' = ' + fr(3, 4)), '둘째 식을 첫째 식으로 나누면 np 가 지워지고 q 만 남는다. 평균이 0 이 아니므로 나눌 수 있다.'],
            [NB('p = 1 − ' + fr(3, 4) + ' = ' + fr(1, 4)), 'p 와 q 의 합은 1 이다.'],
            [NB('n × ' + fr(1, 4) + ' = 20, n = 80'), '첫째 식에 p 를 넣는다.', ['p5bin', { n: 80, p: 1 / 4, x: [6, 34], tk: 5, ct: 1, t: 'B(80, 1/4)' }]]], a: '80' },
        { k: 'walk', h: '점수의 평균과 표준편차', q: '한 개의 주사위를 던져서 3 의 배수의 눈이 나오면 3점을 얻고, 그 밖의 눈이 나오면 1점을 잃는 놀이를 한다. 주사위를 72번 던져서 얻은 점수의 평균과 표준편차는? (단, 처음 점수는 0점이다.)',
          steps: [['X 는 ' + NB(BN(72, fr(1, 3)) + ' 을') + ' 따른다.', '3 의 배수의 눈이 나오는 횟수를 X 라 한다. 한 번에 나올 확률은 ' + NB(fr(2, 6) + ' = ' + fr(1, 3)) + ' 이다.', ['p5bin', { n: 72, p: 1 / 3, x: [11, 37], tk: 4, t: 'B(72, 1/3)' }]],
            [NB('E(X) = 24') + ', ' + NB('V(X) = 24 × ' + fr(2, 3) + ' = 16'), '표준편차는 σ(X) = 4 이다.'],
            [J('Y = 3X − (72 − X) =', '4X − 72'), '점수를 Y 라 하면 3점을 얻는 것이 X번, 1점을 잃는 것이 (72 − X)번이다.'],
            [NB('E(Y) = 4 × 24 − 72 = 24'), '평균에는 4 를 곱하고 72 를 뺀다.'],
            [NB('σ(Y) = 4 × 4 = 16'), '표준편차에는 |4| = 4 를 곱한다. 뺀 72 는 쓰지 않는다.']], a: '평균 24점, 표준편차 16점' },
        { k: 'trap', h: '분산에서 멈추었다', q: '확률변수 X 가 이항분포 ' + NB(BN(100, fr(1, 2)) + ' 을') + ' 따를 때, σ(X) 의 값은?',
          f: ['p5bin', { n: 100, p: .5, x: [32, 68], tk: 5, t: 'B(100, 1/2)', tl: [[40, '40'], [45, '45', GRN], [50, '50', RED], [55, '55', GRN], [60, '60']] }],
          bad: NB('σ(X) = 100 × ' + fr(1, 2) + ' × ' + fr(1, 2) + ' = 25') + ' 이다.',
          good: '25 는 분산이다. 표준편차는 ' + NB('σ(X) = ' + rt(25) + ' = 5') + ' 이다.',
          t: ['그래프에서 표준편차가 어느 정도인지 확인해 볼 수 있다. 막대는 대부분 평균 50 에서 5 의 2배쯤 되는 곳까지 모여 있다. 25 라면 25 에서 75 까지 넓게 퍼져 있어야 한다.', 'np 에서 멈추면 평균, npq 에서 멈추면 분산이다. 무엇을 묻는지 다시 읽는다.'] }
      ] },
    // ───────── 8. 큰수의 법칙 ─────────
    { id: 'lln', n: '큰수의 법칙', s: '많이 되풀이하면 상대도수가 확률에 가까워진다', ty: [], chk: [],
      gist: { f: ['p5bar', { x: [0, 1, 2, 3], xl: ['10', '25', '50', '100'], p: [.6137, .8279, .9455, .9925], t: ['0.6137', '0.8279', '0.9455', '0.9925'], mx: 1, H: 70, xn: 'n', yn: '차가 0.1 보다 작을 확률' }], box: ['어떤 시행에서 사건 A 가 일어날 수학적 확률이 p 일 때, n번의 독립시행에서 A 가 일어나는 횟수를 X 라 하면, 아무리 작은 양수 h 를 택하더라도 n 을 충분히 크게 하면 ' + NB('P(|' + fr('X', 'n') + ' − p|' + LT + 'h) 는') + ' 1 에 가까워진다.'],
        t: ['그림은 한 개의 주사위를 n번 던질 때 1 의 눈이 나오는 상대도수와 ' + fr(1, 6) + ' 의 차가 0.1 보다 작을 확률이다. n 이 커질수록 1 에 가까워진다.'] },
      cards: [
        { k: 'hook', h: '많이 던질수록 어떻게 될까',
          t0: ['한 개의 주사위를 n번 던질 때 1 의 눈이 나오는 횟수를 X 라 하자. 상대도수 ' + fr('X', 'n') + ' 의 분포를 막대로 나타내고, ' + NB(fr(1, 6) + ' 과의') + ' 차가 0.1 보다 작은 곳을 칠했다.'],
          f: ['p5bin', { p: 1 / 6, xn: '', note: '가로축은 상대도수, 점선은 확률의 자리', set: [10, 25, 50, 100].map(function (n, i) { return { n: n, x: [0, n / 2], hot: [[1, 2], [2, 6], [4, 13], [7, 26]][i], ct: 1, t: 'n = ' + n, tl: [0, .1, .2, .3, .4, .5].map(function (r) { return [r * n, String(r)]; }) }; }) }],
          ctl: { k: 'tabs', o: ['10번', '25번', '50번', '100번'], v: 0 },
          cap: function (v) { return '칠한 막대의 확률을 모두 더하면 ' + ['0.6137', '0.8279', '0.9455', '0.9925'][v]; },
          t: ['많이 던질수록 상대도수가 ' + NB(fr(1, 6) + ' 가까이에') + ' 모인다. 칠하지 않은 막대, 곧 ' + NB(fr(1, 6) + ' 과의') + ' 차가 0.1 이상일 확률은 0 에 가까워진다.', '확률은 소수점 아래 다섯째 자리에서 반올림한 값이다.'] },
        { k: 'rule', h: '큰수의 법칙',
          f: ['p5bar', { x: [0, 1, 2, 3], xl: ['10', '25', '50', '100'], p: [.6137, .8279, .9455, .9925], t: ['0.6137', '0.8279', '0.9455', '0.9925'], mx: 1, H: 70, xn: 'n', yn: '차가 0.1 보다 작을 확률' }],
          box: ['어떤 시행에서 사건 A 가 일어날 수학적 확률이 p 일 때, n번의 독립시행에서 사건 A 가 일어나는 횟수를 X 라 하면, 아무리 작은 양수 h 를 택하더라도 n 을 충분히 크게 하면 ' + NB('P(|' + fr('X', 'n') + ' − p|' + LT + 'h) 는') + ' 1 에 가까워진다. 이것을 <em>큰수의 법칙</em>이라고 한다.'],
          ex: ['한 개의 주사위를 n번 던질 때 1 의 눈이 나오는 횟수 X 와 h = 0.1 에 대하여', NB('P(|' + fr('X', 'n') + ' − ' + fr(1, 6) + '|' + LT + '0.1) 의') + ' 값은 n = 10 일 때 0.6137, n = 100 일 때 0.9925 이다.'],
          t: ['h 는 “이만큼까지는 가깝다고 보자”고 정한 폭이다. 0.1 대신 0.01 처럼 더 좁게 잡아도 n 을 그만큼 크게 하면 확률이 1 에 가까워진다.', '시행 횟수가 충분히 크면 상대도수, 곧 통계적 확률이 수학적 확률에 가까워진다는 뜻이다.'] },
        { k: 'walk', h: 'n = 10 일 때 직접 구하기', q: '한 개의 주사위를 10번 던질 때 1 의 눈이 나오는 횟수를 X 라 하자. X 의 확률분포의 일부가 그림의 표와 같을 때, ' + NB('P(|' + fr('X', 10) + ' − ' + fr(1, 6) + '|' + LT + '0.1) 의') + ' 값은?',
          f: ['p5tab', { x: ['0', '1', '2', '3'], sum: 0, cw: 54, z: 13.5, rows: [{ n: PX, v: ['0.1615', '0.3230', '0.2907', '0.1550'] }] }],
          steps: [[NB('−' + fr(1, 10) + LT + fr('X', 10) + ' − ' + fr(1, 6) + LT + fr(1, 10)), '절댓값이 0.1 보다 작다는 것을 두 부등식으로 푼다.'],
            [NB(fr(2, 3) + LT + 'X' + LT + fr(8, 3)), '각 변에 ' + NB(fr(1, 6) + ' 을') + ' 더하면 ' + fr(1, 15) + ' 과 ' + NB(fr(4, 15) + ' 가') + ' 되고, 여기에 10 을 곱한다.'],
            ['X = 1, 2', '이 범위에 있는 정수를 찾는다.', ['p5tab', { x: ['0', '1', '2', '3'], sum: 0, cw: 54, z: 13.5, hot: [1, 2], rows: [{ n: PX, v: ['0.1615', '0.3230', '0.2907', '0.1550'] }] }]],
            [NB('0.3230 + 0.2907 = 0.6137'), '두 확률을 더한다.']], a: '0.6137' },
        { k: 'see', h: '통계적 확률을 쓰는 까닭',
          t0: ['그래프는 어떤 시행을 되풀이하면서 사건 A 가 일어난 상대도수를 이어 그린 것이다.'],
          f: ['p3freq', {}],
          t: ['압정을 던져 핀이 위로 향할 확률, 씨앗이 싹틀 확률, 야구 선수의 타율처럼 수학적 확률을 구하기 어려운 것이 많다.', '큰수의 법칙에 따르면 시행 횟수가 충분히 클 때 상대도수는 그 일이 일어날 확률에 가까워진다. 그래서 많이 조사해서 얻은 상대도수를 확률 대신 쓴다.'] },
        { k: 'trap', h: '‘정확히 np번’이라고 생각했다', q: '한 개의 주사위를 600번 던지면 1 의 눈은 정확히 100번 나온다고 할 수 있는가?',
          f: ['p5bin', { n: 600, p: 1 / 6, x: [66, 134], hot: [100, 100], tk: 10, t: 'B(600, 1/6)' }],
          bad: '1 의 눈이 나올 확률이 ' + fr(1, 6) + ' 이므로 600번 던지면 100번 나온다.',
          good: '할 수 없다. 100번은 평균이다. 정확히 100번 나올 확률은 소수점 아래 넷째 자리에서 반올림하면 0.044 로 매우 작다.',
          t: ['큰수의 법칙은 횟수가 평균과 꼭 같아진다는 뜻이 아니다. <em>상대도수</em>가 확률 가까이에 있을 확률이 1 에 가까워진다는 뜻이다.', '앞면이 5번 이어서 나왔으니 다음에는 뒷면이 나올 차례라는 생각도 틀렸다. 동전을 던지는 시행은 서로 독립이므로 다음에 뒷면이 나올 확률은 그대로 ' + fr(1, 2) + ' 이다.'] }
      ] },
    // ───────── 9. 연속확률변수와 확률밀도함수 ─────────
    { id: 'pdf', n: '연속확률변수와 확률밀도함수', s: '확률을 그래프 아래의 넓이로 나타낸다', ty: ['gpdf', 'pdfk'], chk: ['P5.gpdf'],
      gist: { f: ['p5pdf', { x: [0, 11], ym: .16, pts: [[0, .1], [10, .1]], X: 46, yt: [[.1, '1/10']], xt: [[3, '3', GRN], [5, '5', GRN], [10, '10']], vl: [10], sh: [[3, 5, 'g', '1/5', 0, 6]], nm: ['y = f(x)', 7, .118] }], box: ['연속확률변수 X 의 확률밀도함수가 f(x) (α ≤ x ≤ β) 일 때', NO('①') + 'f(x) ≥ 0', NO('②') + 'y = f(x) 의 그래프와 x축 및 두 직선 x = α, x = β 로 둘러싸인 도형의 넓이는 1 이다.', NO('③') + 'P(a ≤ X ≤ b) 는 y = f(x) 의 그래프와 x축 및 두 직선 x = a, x = b 로 둘러싸인 도형의 넓이와 같다. ' + NB('(단, α ≤ a ≤ b ≤ β)')],
        t: ['그림은 f(x) = ' + NB(fr(1, 10) + ' (0 ≤ x ≤ 10) 일') + ' 때다. ' + NB('P(3 ≤ X ≤ 5) = 2 × ' + fr(1, 10) + ' = ' + fr(1, 5)) + ' 이다.'] },
      cards: [
        { k: 'hook', h: '바늘이 멈춘 자리',
          t0: ['둘레의 길이가 10 인 원판의 둘레에 0 부터 10 까지 눈금이 있다. 바늘을 돌려 멈춘 자리의 눈금을 X 라 하면, X 는 0 이상 10 이하의 모든 실수값을 가질 수 있다. (단, 바늘은 어느 자리에나 고르게 멈춘다.)'],
          f: ['p5spin', { set: [{ a: 3, b: 5, t: '1/5' }, { a: 0, b: 5, t: '1/2' }, { a: 2, b: 9, t: '7/10' }] }],
          ctl: { k: 'tabs', o: ['3 부터 5', '0 부터 5', '2 부터 9'], v: 0 },
          cap: function (v) { return [NB('P(3 ≤ X ≤ 5) = ' + fr(2, 10) + ' = ' + fr(1, 5)), NB('P(0 ≤ X ≤ 5) = ' + fr(5, 10) + ' = ' + fr(1, 2)), NB('P(2 ≤ X ≤ 9) = ' + fr(7, 10))][v]; },
          t: ['X 가 가지는 값은 하나하나 셀 수 없으므로 표로 적을 수 없다. 대신 <em>구간</em>에 들어갈 확률을 생각한다.', '구간의 길이를 전체 길이 10 으로 나눈 것이 확률이다. 높이가 ' + NB(fr(1, 10) + ' 인') + ' 직사각형을 그리면 이 확률이 칠한 부분의 넓이와 같다.', '이처럼 어떤 범위에 속하는 모든 실수값을 가지는 확률변수를 <em>연속확률변수</em>라 한다. 길이, 무게, 시간이 여기에 든다.'] },
        { k: 'rule', h: '확률밀도함수의 성질',
          f: ['p5pdf', { x: [0, 11], ym: .16, pts: [[0, .1], [10, .1]], X: 46, yt: [[.1, '1/10']], xt: [[10, '10']], vl: [10], nm: ['y = f(x)', 7, .118], set: [{ sh: [[0, 10, 'a', '넓이 1', 0, 6]] }, { xt: [[3, '3', GRN], [5, '5', GRN], [10, '10']], sh: [[3, 5, 'g', '1/5', 0, 6]] }] }],
          ctl: { k: 'tabs', o: ['전체 넓이', '구간의 넓이'], v: 0 },
          box: ['α ≤ X ≤ β 에서 모든 실수값을 가지는 연속확률변수 X 에 대하여 다음을 만족시키는 함수 f(x) (α ≤ x ≤ β) 를 X 의 <em>확률밀도함수</em>라 한다.', NO('①') + 'f(x) ≥ 0', NO('②') + 'y = f(x) 의 그래프와 x축 및 두 직선 x = α, x = β 로 둘러싸인 도형의 넓이는 1 이다.', NO('③') + 'P(a ≤ X ≤ b) 는 y = f(x) 의 그래프와 x축 및 두 직선 x = a, x = b 로 둘러싸인 도형의 넓이와 같다. ' + NB('(단, α ≤ a ≤ b ≤ β)')],
          ex: [NB('f(x) = ' + fr(1, 10) + ' (0 ≤ x ≤ 10) 이면'), '전체 넓이는 ' + NB('10 × ' + fr(1, 10) + ' = 1') + ' 이고, ' + NB('P(3 ≤ X ≤ 5) = 2 × ' + fr(1, 10) + ' = ' + fr(1, 5)) + ' 이다.'],
          t: ['이산확률변수의 ‘확률을 모두 더하면 1’이 연속확률변수에서는 ‘전체 넓이가 1’로 바뀐다.'] },
        { k: 'see', h: '한 값을 가질 확률은 0 이다',
          t0: [NB('f(x) = ' + fr(1, 10) + ' (0 ≤ x ≤ 10) 에서') + ' 4 를 가운데에 둔 구간을 점점 좁혀 보자.'],
          f: ['p5pdf', { x: [0, 11], ym: .16, pts: [[0, .1], [10, .1]], X: 46, yt: [[.1, '1/10']], vl: [10], nm: ['y = f(x)', 7, .118], set: [{ sh: [[3, 5, 'g']], xt: [[3, '3', GRN], [5, '5', GRN], [10, '10']] }, { sh: [[3.5, 4.5, 'g']], xt: [[3.5, '3.5', GRN], [4.5, '4.5', GRN], [10, '10']] }, { sh: [[3.9, 4.1, 'g']], xt: [[4, '4', GRN], [10, '10']] }] }],
          ctl: { k: 'step', min: 0, max: 2, v: 0 },
          cap: function (v) { return [NB('P(3 ≤ X ≤ 5) = 2 × 0.1 = 0.2'), NB('P(3.5 ≤ X ≤ 4.5) = 1 × 0.1 = 0.1'), NB('P(3.9 ≤ X ≤ 4.1) = 0.2 × 0.1 = 0.02')][v]; },
          t: ['폭이 줄면 넓이도 줄어 0 에 가까워진다. 구간이 한 점이 되면 넓이는 0 이므로 P(X = 4) = 0 이다.', '그래서 연속확률변수에서는 끝값이 들어가든 빠지든 확률이 같다.', [J('P(3 ≤ X ≤ 5) =', 'P(3 ≤ X &lt; 5) =', 'P(3 &lt; X ≤ 5) =', 'P(3 &lt; X &lt; 5)')], '값을 하나씩 세는 이산확률변수에서는 그렇지 않다.'] },
        { k: 'walk', h: '전체 넓이로 상수 구하기', q: '연속확률변수 X 의 확률밀도함수가 f(x) = kx (0 ≤ x ≤ 4) 일 때, 상수 k 의 값과 P(X ≥ 2) 의 값은?',
          steps: [['직각삼각형의 넓이가 1 이다.', '그래프와 x축 및 직선 x = 4 로 둘러싸인 도형은 밑변의 길이가 4, 높이가 4k 인 직각삼각형이다.', ['p5pdf', { x: [0, 4.6], ym: .62, pts: [[0, 0], [4, .5]], X: 40, yt: [[.5, '4k', 4]], xt: [[4, '4']], vl: [4], sh: [[0, 4, 'a', '넓이 1', 24, 2]], nm: ['y = kx', 1.1, .32, 'e'] }]],
            [NB(fr(1, 2) + ' × 4 × 4k = 8k = 1, k = ' + fr(1, 8)), 'k &gt; 0 이므로 f(x) ≥ 0 도 만족시킨다.'],
            [NB('P(0 ≤ X ≤ 2) = ' + fr(1, 2) + ' × 2 × ' + fr(1, 4) + ' = ' + fr(1, 4)), 'f(2) = ' + NB(fr(2, 8) + ' = ' + fr(1, 4)) + ' 이므로 0 부터 2 까지는 밑변의 길이가 2, 높이가 ' + fr(1, 4) + ' 인 직각삼각형이다.', ['p5pdf', { x: [0, 4.6], ym: .62, pts: [[0, 0], [4, .5]], X: 46, yt: [[.25, '1/4', 2], [.5, '1/2', 4]], xt: [[2, '2', AMB], [4, '4']], vl: [2, 4], sh: [[0, 2, 'c'], [2, 4, 'g', '3/4', 4, 6]] }]],
            [NB('P(X ≥ 2) = 1 − ' + fr(1, 4) + ' = ' + fr(3, 4)), '사다리꼴의 넓이는 전체 1 에서 작은 삼각형을 뺀 것이다.']], a: NB('k = ' + fr(1, 8)) + ', ' + NB('P(X ≥ 2) = ' + fr(3, 4)) },
        { k: 'walk', h: '그래프의 넓이로 확률 구하기', q: '연속확률변수 X 가 가지는 값의 범위는 0 ≤ X ≤ 6 이고, 확률밀도함수의 그래프가 그림과 같다. P(X ≥ 4) 의 값은?',
          f: ['p5pdf', { x: [0, 6.8], ym: .44, pts: [[0, 0], [2, 1 / 3], [6, 0]], X: 40, yt: [[1 / 3, 'k', 2]], xt: [[2, '2'], [4, '4'], [6, '6']], vl: [2] }],
          steps: [[NB(fr(1, 2) + ' × 6 × k = 1, k = ' + fr(1, 3)), '전체는 밑변의 길이가 6, 높이가 k 인 삼각형이고 그 넓이는 1 이다.', ['p5pdf', { x: [0, 6.8], ym: .44, pts: [[0, 0], [2, 1 / 3], [6, 0]], X: 46, yt: [[1 / 3, '1/3', 2]], xt: [[2, '2'], [4, '4'], [6, '6']], vl: [2], sh: [[0, 6, 'a', '넓이 1', -14, 4]] }]],
            [NB('f(4) = ' + fr(1, 2) + ' × ' + fr(1, 3) + ' = ' + fr(1, 6)), '2 부터 6 까지는 곧게 내려가 0 이 된다. 4 는 그 한가운데이므로 함숫값도 절반이다.'],
            [NB('P(X ≥ 4) = ' + fr(1, 2) + ' × 2 × ' + fr(1, 6) + ' = ' + fr(1, 6)), '밑변의 길이가 2, 높이가 ' + fr(1, 6) + ' 인 삼각형의 넓이다.', ['p5pdf', { x: [0, 6.8], ym: .44, pts: [[0, 0], [2, 1 / 3], [6, 0]], X: 46, yt: [[1 / 6, '1/6', 4], [1 / 3, '1/3', 2]], xt: [[2, '2'], [4, '4'], [6, '6']], vl: [2, 4], sh: [[4, 6, 'g']] }]]], a: fr(1, 6) },
        { k: 'walk', h: '대칭인 그래프', q: '0 ≤ X ≤ 6 에서 모든 실수값을 가지는 연속확률변수 X 의 확률밀도함수의 그래프가 직선 x = 3 에 대하여 대칭이다. ' + NB('P(2 ≤ X ≤ 3) = ' + fr(1, 5)) + ' 일 때, P(X ≥ 4) 의 값은?',
          f: ['p5pdf', { x: [0, 6.8], ym: .27, fn: function (t) { return .2 * (1 - Math.pow(Math.abs(t - 3) / 3, 5)); }, d: [0, 6], X: 30, xt: [[2, '2'], [3, '3', RED], [4, '4'], [6, '6']], vl: [2, 3, 4], sh: [[2, 3, 'a', '1/5', 0, 2]] }],
          steps: [[NB('P(3 ≤ X ≤ 6) = ' + fr(1, 2)), '대칭축 x = 3 이 전체 넓이 1 을 절반으로 나눈다.', ['p5pdf', { x: [0, 6.8], ym: .27, fn: function (t) { return .2 * (1 - Math.pow(Math.abs(t - 3) / 3, 5)); }, d: [0, 6], X: 30, xt: [[2, '2'], [3, '3', RED], [4, '4'], [6, '6']], vl: [2, 3, 4], sh: [[3, 6, 'g', '1/2', 14, 2]] }]],
            [NB('P(3 ≤ X ≤ 4) = P(2 ≤ X ≤ 3) = ' + fr(1, 5)), '2 와 4 는 3 에서 같은 거리만큼 떨어져 있다.'],
            [NB('P(X ≥ 4) = ' + fr(1, 2) + ' − ' + fr(1, 5) + ' = ' + fr(3, 10)), '오른쪽 절반에서 3 부터 4 까지를 뺀다.', ['p5pdf', { x: [0, 6.8], ym: .27, fn: function (t) { return .2 * (1 - Math.pow(Math.abs(t - 3) / 3, 5)); }, d: [0, 6], X: 30, xt: [[2, '2'], [3, '3', RED], [4, '4'], [6, '6']], vl: [2, 3, 4], sh: [[3, 4, 'a', '1/5', 0, 2], [4, 6, 'g', '3/10', -8, 0]] }]]], a: fr(3, 10) },
        { k: 'trap', h: '함숫값을 확률로 읽었다', q: '연속확률변수 X 의 확률밀도함수가 f(x) = 2x (0 ≤ x ≤ 1) 일 때, P(X = 1) 의 값은?',
          f: ['p5pdf', { x: [0, 1.25], ym: 2.4, pts: [[0, 0], [1, 2]], X: 36, yt: [[2, '2', 1]], xt: [[1, '1']], vl: [1], sh: [[0, 1, 'a', '넓이 1', 26, 4]], nm: ['y = 2x', .42, 1.25, 'e'] }],
          bad: 'f(1) = 2 이므로 P(X = 1) = 2 이다.',
          good: 'P(X = 1) = 0 이다.',
          t: ['확률은 1 을 넘을 수 없으므로 2 는 확률일 수 없다. f(1) 은 x = 1 에서의 함숫값일 뿐이다.', '연속확률변수에서 확률은 언제나 <em>넓이</em>다. 한 점의 폭은 0 이므로 넓이도 0 이다. 그래서 확률밀도함수의 값은 1 보다 커도 된다.'] }
      ] },
    // ───────── 10. 정규분포 ─────────
    { id: 'norm', n: '정규분포와 정규분포곡선', s: '평균에서 가장 높은 종 모양의 곡선', ty: [], chk: [],
      gist: { f: ['p5norm', { c: [{ m: 50, s: 10 }], x: [14, 86], ax: [50], xt: [[40, 'm − σ'], [50, 'm', RED], [60, 'm + σ']], sd: [[50, 60, 'σ']] }], box: ['정규분포 ' + NB(NM('m', 'σ') + ' 을') + ' 따르는 확률변수 X 의 정규분포곡선은 (단, σ &gt; 0)', '① 직선 x = m 에 대하여 대칭인 종 모양의 곡선이다.', '② 곡선과 x축 사이의 넓이는 1 이다.', NO('③') + 'σ 의 값이 일정할 때 m 의 값이 달라지면 모양은 같고 대칭축의 위치만 바뀐다.', NO('④') + 'm 의 값이 일정할 때 σ 의 값이 커지면 가운데 부분의 높이는 낮아지고 양쪽으로 넓게 퍼진다.'],
        t: ['평균 m 이 대칭축의 위치를, 표준편차 σ 가 흩어진 정도를 정한다. 기호 ' + NM('m', 'σ') + ' 의 둘째 자리는 분산이다. 예를 들어 ' + NB(NM(50, 10) + ' 은') + ' 평균이 50, 표준편차가 10 인 정규분포다.'] },
      cards: [
        { k: 'hook', h: '막대의 폭을 좁혀 가면',
          t0: ['키나 몸무게처럼 많은 사람을 조사한 자료의 상대도수를 히스토그램으로 나타냈다. 각 직사각형의 넓이가 그 계급의 상대도수와 같게 그렸다.'],
          f: ['p5hist', { m: 170, s: 6, lo: 150, hi: 190, tk: 10, un: 'cm', set: [{ w: 5 }, { w: 2.5 }, { w: 1 }, { w: 1, cv: 1 }] }],
          ctl: { k: 'step', min: 0, max: 3, v: 0 },
          cap: function (v) { return ['계급의 크기 ' + UN(5, 'cm'), '계급의 크기 ' + UN(2.5, 'cm'), '계급의 크기 ' + UN(1, 'cm'), '윗부분을 이으면 매끄러운 종 모양의 곡선에 가까워진다'][v]; },
          t: ['자료의 수를 늘리고 계급의 크기를 줄이면 히스토그램은 좌우가 대칭인 종 모양의 곡선에 가까워진다.', '키, 몸무게, 측정한 값의 오차처럼 자연이나 사회에서 얻는 자료에는 이런 모양이 많다. 이 곡선으로 나타나는 분포가 정규분포다. (이 그림은 평균이 ' + UN(170, 'cm') + ', 표준편차가 ' + UN(6, 'cm 인') + ' 자료를 본떠 그린 것이다.)'] },
        { k: 'word', h: '정규분포와 그 기호',
          f: ['p5name', { s: 'N', a: 'm', b: 'σ^2', ta: '평균', tb: '분산' }],
          box: ['실수 전체의 집합에서 정의된 연속확률변수 X 의 확률밀도함수 f(x) 가 두 상수 ' + NB('m, σ (σ &gt; 0) 에') + ' 대하여', J('f(x) =', fr(1, rt('2π') + 'σ') + ' ' + sp('e', '−' + fr('(x − m)<sup>2</sup>', '2σ<sup>2</sup>'))) + ' ' + NB('(단, e = 2.718281…)'), '일 때, X 의 확률분포를 <em>정규분포</em>라 하고, 곡선 y = f(x) 를 정규분포곡선이라 한다.', '평균이 m, 표준편차가 σ 인 정규분포를 기호로 ' + NB(NM('m', 'σ') + ' 과') + ' 같이 나타내고, X 는 정규분포 ' + NB(NM('m', 'σ') + ' 을') + ' 따른다고 한다.'],
          ex: ['평균이 50, 표준편차가 10 인 정규분포는 ' + NB(NM(50, 10)) + ' 이다.'],
          t: ['식을 외울 필요는 없다. 평균 m 과 표준편차 σ 두 수만 정해지면 곡선이 하나로 정해진다는 것이 중요하다.', '둘째 자리에는 표준편차가 아니라 <em>분산</em>을 쓴다.'] },
        { k: 'rule', h: '정규분포곡선의 성질',
          f: ['p5norm', { c: [{ m: 50, s: 10 }], x: [14, 86], ax: [50], xt: [[50, 'm', RED]], set: [{}, { sh: [[14, 86, 'a', '넓이 1', -23, 0]] }, { sh: [[14, 50, 'a', '1/2'], [50, 86, 'g', '1/2']] }] }],
          ctl: { k: 'tabs', o: ['대칭', '넓이 1', '절반씩'], v: 0 },
          box: ['정규분포 ' + NB(NM('m', 'σ') + ' 을') + ' 따르는 확률변수 X 의 정규분포곡선은 (단, σ &gt; 0)', '① 직선 x = m 에 대하여 대칭인 종 모양의 곡선이다.', '② 곡선과 x축 사이의 넓이는 1 이다.', NO('③') + 'σ 의 값이 일정할 때 m 의 값이 달라지면 모양은 같고 대칭축의 위치만 바뀐다.', NO('④') + 'm 의 값이 일정할 때 σ 의 값이 커지면 가운데 부분의 높이는 낮아지고 양쪽으로 넓게 퍼진다.'],
          ex: ['정규분포 ' + NB(NM(50, 10) + ' 을') + ' 따르는 확률변수 X 의 정규분포곡선은 직선 x = 50 에 대하여 대칭이고, 곡선과 x축 사이의 넓이는 1 이다.'],
          t: ['①과 ②를 합치면 대칭축의 왼쪽과 오른쪽의 넓이는 각각 ' + fr(1, 2) + ' 이다.', '곡선은 x축에 한없이 가까워지지만 만나지는 않는다.'] },
        { k: 'see', h: '평균 m 이 바뀌면 옆으로 옮겨 간다',
          t0: ['표준편차가 10 으로 같고 평균만 다른 세 정규분포곡선이다.'],
          f: ['p5norm', { x: [6, 94], set: [{ c: [{ m: 40, s: 10, k: 'a', t: 'm = 40' }], ax: [40], xt: [[40, '40', BLU]] }, { c: [{ m: 40, s: 10, k: 'x', dash: 1 }, { m: 50, s: 10, k: 'a', t: 'm = 50' }], ax: [50], xt: [[40, '40'], [50, '50', BLU]] }, { c: [{ m: 40, s: 10, k: 'x', dash: 1 }, { m: 50, s: 10, k: 'x', dash: 1 }, { m: 60, s: 10, k: 'a', t: 'm = 60' }], ax: [60], xt: [[40, '40'], [50, '50'], [60, '60', BLU]] }] }],
          ctl: { k: 'tabs', o: [NM(40, 10), NM(50, 10), NM(60, 10)], v: 0 },
          t: ['모양과 높이는 그대로이고 대칭축만 40, 50, 60 으로 옮겨 간다.', '학급마다 점수가 흩어진 정도는 비슷한데 평균만 다른 경우를 떠올리면 된다.'] },
        { k: 'see', h: '표준편차 σ 가 바뀌면 폭이 달라진다',
          t0: ['평균이 50 으로 같고 표준편차만 다른 세 정규분포곡선이다.'],
          f: ['p5norm', { x: [0, 100], ym: .2, ax: [50], xt: [[50, '50', RED]], set: [{ c: [{ m: 50, s: 5, k: 'a', t: 'σ = 5', at: [55, 6, 's'] }] }, { c: [{ m: 50, s: 5, k: 'x', dash: 1 }, { m: 50, s: 10, k: 'a', t: 'σ = 10', at: [60, 6, 's'] }] }, { c: [{ m: 50, s: 5, k: 'x', dash: 1 }, { m: 50, s: 10, k: 'x', dash: 1 }, { m: 50, s: 20, k: 'a', t: 'σ = 20', at: [70, 8, 's'] }] }] }],
          ctl: { k: 'tabs', o: [NM(50, 5), NM(50, 10), NM(50, 20)], v: 0 },
          t: ['σ 가 커질수록 가운데가 낮아지고 옆으로 퍼진다. 넓이는 언제나 1 이어야 하므로 퍼진 만큼 낮아지는 것이다.', 'σ 가 작다는 것은 값들이 평균 가까이에 모여 있다는 뜻이다. 이때 곡선은 높고 뾰족하다.'] },
        { k: 'walk', h: '세 곡선 견주기', q: '세 정규분포곡선 ①, ②, ③의 평균을 각각 ' + NB('m<sub>1</sub>, m<sub>2</sub>, m<sub>3</sub>') + ', 표준편차를 각각 ' + NB('σ<sub>1</sub>, σ<sub>2</sub>, σ<sub>3</sub>') + ' 이라 하자. 그림을 보고 평균끼리, 표준편차끼리 크기를 비교하면?',
          f: ['p5norm', { x: [0, 60], c: [{ m: 18, s: 4, k: 'a', t: '①', at: [9.6, 16, 'e'] }, { m: 38, s: 4, k: 'g', t: '②', at: [44, 12, 's'] }, { m: 38, s: 8, k: 'b', t: '③', at: [52, 14, 's'] }], ax: [18, 38], xt: [] }],
          steps: [[NB('m<sub>1</sub> &lt; m<sub>2</sub> = m<sub>3</sub>'), '평균은 대칭축의 자리다. ②와 ③은 대칭축이 같고, ①의 대칭축이 가장 왼쪽에 있다.', ['p5norm', { x: [0, 60], c: [{ m: 18, s: 4, k: 'a' }, { m: 38, s: 4, k: 'g' }, { m: 38, s: 8, k: 'b' }], ax: [18, 38], xt: [[18, 'm_1', BLU], [38, 'm_2 = m_3', GRN]] }]],
            [NB('σ<sub>1</sub> = σ<sub>2</sub> &lt; σ<sub>3</sub>'), '표준편차는 흩어진 정도를 나타낸다. ①과 ②는 모양이 같고, ③은 더 낮고 넓게 퍼져 있다.']], a: NB('m<sub>1</sub> &lt; m<sub>2</sub> = m<sub>3</sub>') + ', ' + NB('σ<sub>1</sub> = σ<sub>2</sub> &lt; σ<sub>3</sub>') },
        { k: 'trap', h: '분산을 표준편차로 읽었다', q: '확률변수 X 가 정규분포 N(20, 9) 를 따를 때, X 의 표준편차는?',
          f: ['p5norm', { c: [{ m: 20, s: 3 }], x: [9, 31], ax: [20], xt: [[14, '14'], [17, '17'], [20, '20', RED], [23, '23'], [26, '26']], sd: [[20, 23, '3']] }],
          bad: '기호의 둘째 자리가 9 이므로 표준편차는 9 이다.',
          good: '9 는 분산이다. ' + NB('9 = 3<sup>2</sup>') + ' 이므로 표준편차는 3 이다.',
          t: ['정규분포의 기호 ' + NB(NM('m', 'σ') + ' 에서') + ' 둘째 자리는 언제나 표준편차를 <em>제곱한</em> 값이다. 숫자로 적혀 있으면 어떤 수의 제곱인지 먼저 바꾸어 적는다.'] }
      ] },
    // ───────── 11. 대칭으로 구하는 확률 ─────────
    { id: 'sym', n: '정규분포곡선의 대칭과 확률', s: '평균을 기준으로 양쪽을 옮겨 가며 구한다', ty: ['gnorm'], chk: ['P5.gnorm'],
      gist: { f: ['p5norm', NC(50, 4, [-1, 0, 1], [[0, 1, 'a', '0.3413', 0, 4], [1, 3.4, 'g']], { xt: [[46, 'm − a'], [50, 'm', RED], [54, 'm + a']] })], box: ['확률변수 X 가 정규분포 ' + NB(NM('m', 'σ') + ' 을') + ' 따르고 a &gt; 0 일 때', NB('P(X ≤ m) = P(X ≥ m) = ' + fr(1, 2)), NB('P(m − a ≤ X ≤ m) = P(m ≤ X ≤ m + a)'), NB('P(X ≥ m + a) = ' + fr(1, 2) + ' − P(m ≤ X ≤ m + a)')],
        t: ['정규분포곡선이 직선 x = m 에 대하여 대칭이기 때문이다. 그림처럼 가운데의 확률이 0.3413 이면 오른쪽 끝의 확률은 ' + NB('0.5 − 0.3413 = 0.1587') + ' 이다.'] },
      cards: [
        { k: 'hook', h: '평균보다 클 확률',
          t0: ['어느 공장에서 만드는 과자 한 봉지의 무게 X 가 정규분포 ' + NB(NM(50, 4) + ' 을') + ' 따른다고 한다. ' + NB('(단위: ' + TX('g') + ')') + ' 임의로 고른 한 봉지의 무게가 ' + UN(50, 'g') + ' 이상일 확률은 얼마일까?'],
          f: ['p5norm', NC(50, 4, [-2, -1, 0, 1, 2], [], { set: [{}, { sh: [[50, 63.6, 'g', '0.5', -14, 6]] }] })],
          ctl: { k: 'tabs', o: ['곡선', '50 이상'], v: 0 },
          t: ['표도 계산도 필요 없다. 곡선이 평균 50 을 기준으로 대칭이고 전체 넓이가 1 이므로 오른쪽 절반의 넓이는 ' + fr(1, 2) + ' 이다.', '정규분포의 확률 문제는 이 절반에서 출발하는 것이 많다.'] },
        { k: 'rule', h: '대칭으로 확률 옮기기',
          f: ['p5norm', { c: [{ m: 50, s: 4 }], x: [36.4, 63.6], ax: [50], xt: [[45, 'm − a'], [50, 'm', RED], [55, 'm + a']], set: [{ sh: [[45, 50, 'a'], [50, 55, 'c']] }, { sh: [[36.4, 45, 'g'], [55, 63.6, 'g']] }] }],
          ctl: { k: 'tabs', o: ['가운데 둘', '양 끝 둘'], v: 0 },
          box: ['확률변수 X 가 정규분포 ' + NB(NM('m', 'σ') + ' 을') + ' 따르고 a &gt; 0 일 때', NB('P(X ≤ m) = P(X ≥ m) = ' + fr(1, 2)), NB('P(m − a ≤ X ≤ m) = P(m ≤ X ≤ m + a)'), NB('P(X ≤ m − a) = P(X ≥ m + a)'), NB('P(X ≥ m + a) = ' + fr(1, 2) + ' − P(m ≤ X ≤ m + a)')],
          ex: ['X 가 정규분포 ' + NB(NM(50, 4) + ' 을') + ' 따르고 ' + NB('P(50 ≤ X ≤ 54) = 0.3413') + ' 이면', J('P(X ≥ 54) =', '0.5 − 0.3413 = 0.1587')],
          t: ['평균에서 <em>같은 거리</em>만큼 떨어진 두 자리는 서로 거울에 비친 모습이다. 왼쪽의 확률을 오른쪽으로 옮겨 생각해도 값이 같다.'] },
        { k: 'see', h: '확률 하나로 여러 구간 구하기',
          t0: ['X 가 정규분포 ' + NB(NM(50, 4) + ' 을') + ' 따르고 P(50 ≤ X ≤ 54) = 0.3413 이다. 이 값 하나로 여러 구간의 확률을 구할 수 있다.'],
          f: ['p5norm', NC(50, 4, [-1, 0, 1], [], { set: [{ sh: [[36.4, 50, 'c', '0.5', 12, 4], [50, 54, 'a', '0.3413', 0, 4]] }, { sh: [[54, 63.6, 'g', '0.1587', 4, -22]] }, { sh: [[46, 50, 'a', '0.3413', 0, 4], [50, 54, 'a', '0.3413', 0, 4]] }] })],
          ctl: { k: 'tabs', o: ['54 이하', '54 이상', '46 부터 54'], v: 0 },
          cap: function (v) { return [NB('P(X ≤ 54) = 0.5 + 0.3413 = 0.8413'), NB('P(X ≥ 54) = 0.5 − 0.3413 = 0.1587'), NB('P(46 ≤ X ≤ 54) = 2 × 0.3413 = 0.6826')][v]; },
          t: ['평균을 넘어가는 구간은 절반을 <em>더하고</em>, 평균에서 떨어진 바깥쪽은 절반에서 <em>뺀다</em>. 평균에서 양쪽으로 같은 거리만큼 펼친 구간은 2배를 한다.', '어느 쪽인지 헷갈리면 그림부터 그린다. 칠한 부분이 절반보다 넓으면 답도 0.5 보다 커야 한다.'] },
        { k: 'walk', h: '같은 확률에서 평균 구하기', q: '정규분포를 따르는 확률변수 X 에 대하여 P(X ≤ 14) = P(X ≥ 26) 일 때, X 의 평균은?',
          steps: [['두 넓이가 같다.', '14 의 왼쪽과 26 의 오른쪽의 넓이가 같으므로 14 와 26 은 평균에서 같은 거리에 있다.', ['p5norm', { c: [{ m: 20, s: 5 }], x: [3, 37], ax: [20], xt: [[14, '14'], [20, 'm', RED], [26, '26']], sh: [[3, 14, 'g'], [26, 37, 'g']] }]],
            [NB('m = ' + fr('14 + 26', 2) + ' = 20'), '평균은 두 수의 한가운데다.']], a: '20' },
        { k: 'walk', h: '방향이 다른 두 확률', q: '확률변수 X 가 정규분포 ' + NB('N(m, 4<sup>2</sup>) 을') + ' 따르고 P(X ≥ 12) = P(X ≤ 20) 일 때, 상수 m 의 값은?',
          steps: [['두 넓이가 같다.', '12 의 오른쪽 전체와 20 의 왼쪽 전체의 넓이가 같다. 겹치는 부분이 있어도 괜찮다.', ['p5norm', { c: [{ m: 16, s: 4 }], x: [2.4, 29.6], ax: [16], xt: [[12, '12'], [16, 'm', RED], [20, '20']], set: [{ sh: [[12, 29.6, 'a']] }] }]],
            [NB('P(X ≤ 12) = P(X ≥ 20)'), '전체 1 에서 각각을 빼면 양 끝의 넓이도 같다. 끝값은 넣든 빼든 확률이 같다.', ['p5norm', { c: [{ m: 16, s: 4 }], x: [2.4, 29.6], ax: [16], xt: [[12, '12'], [16, 'm', RED], [20, '20']], sh: [[2.4, 12, 'g'], [20, 29.6, 'g']] }]],
            [NB('m = ' + fr('12 + 20', 2) + ' = 16'), '12 와 20 이 평균에서 같은 거리에 있다.']], a: '16' },
        { k: 'walk', h: '가운데의 확률에서 끝의 확률로', q: '확률변수 X 가 정규분포 ' + NB(NM(50, 5) + ' 을') + ' 따르고 P(45 ≤ X ≤ 55) = 0.6826 일 때, P(X ≥ 55) 의 값은?',
          f: ['p5norm', NC(50, 5, [-1, 0, 1], [[-1, 1, 'a', '0.6826', 0, 4]], { ab: 22 })],
          steps: [[NB('P(50 ≤ X ≤ 55) = ' + fr(1, 2) + ' × 0.6826 = 0.3413'), '45 와 55 는 평균 50 에서 같은 거리에 있으므로 절반이 오른쪽에 있다.', ['p5norm', NC(50, 5, [-1, 0, 1], [[0, 1, 'a', '0.3413', 0, 4]])]],
            [NB('P(X ≥ 55) = 0.5 − 0.3413 = 0.1587'), '오른쪽 절반에서 뺀다.', ['p5norm', NC(50, 5, [-1, 0, 1], [[0, 1, 'a', '0.3413', 0, 4], [1, 3.4, 'g', '0.1587', 4, -22]])]]], a: '0.1587' },
        { k: 'walk', h: '표준편차가 다른 두 분포', q: '두 확률변수 X, Y 가 각각 정규분포 ' + NB(NM(10, 2)) + ', ' + NB(NM(10, 4) + ' 을') + ' 따를 때, P(X ≥ 14) 와 P(Y ≥ 14) 중에서 더 큰 것은?',
          f: ['p5norm', { x: [-4, 24], c: [{ m: 10, s: 2, k: 'a', t: 'X', at: [12.6, 8, 's'] }, { m: 10, s: 4, k: 'b', t: 'Y', at: [17, 12, 's'] }], ax: [10], xt: [[10, '10', RED], [14, '14']] }],
          steps: [['두 곡선은 대칭축이 같다.', '평균이 10 으로 같다. 표준편차가 큰 Y 의 곡선이 더 낮고 넓게 퍼져 있다.'],
            [NB('P(X ≥ 14) &lt; P(Y ≥ 14)'), '14 보다 오른쪽에서 곡선과 x축 사이의 넓이를 견준다. 넓게 퍼진 Y 쪽이 더 크다.', ['p5norm', { x: [-4, 24], c: [{ m: 10, s: 2, k: 'a', t: 'X', at: [12.6, 8, 's'] }, { m: 10, s: 4, k: 'b', t: 'Y', at: [17, 14, 's'] }], ax: [10], xt: [[10, '10', RED], [14, '14']], sh: [[14, 24, 'b', '', 0, 0, 1], [14, 24, 'a', '', 0, 0, 0]] }]]], a: NB('P(Y ≥ 14)') },
        { k: 'trap', h: '대칭의 기준을 0 으로 생각했다', q: '확률변수 X 가 정규분포 ' + NB(NM(5, 2) + ' 을') + ' 따를 때, P(X ≤ 3) = P(X ≥ a) 를 만족시키는 상수 a 의 값은?',
          f: ['p5norm', { c: [{ m: 5, s: 2 }], x: [-1.8, 11.8], ax: [5], xt: [[0, '0'], [3, '3', GRN], [5, '5', RED], [7, '7', GRN]], sh: [[-1.8, 3, 'g'], [7, 11.8, 'g']] }],
          bad: NB('a = −3 이다.') + ' 3 의 부호를 바꾸면 반대쪽이 된다.',
          good: NB('a = 7 이다.') + ' 3 은 평균 5 에서 2 만큼 왼쪽에 있으므로 반대쪽은 5 에서 2 만큼 오른쪽인 7 이다.',
          t: ['거울은 0 이 아니라 <em>평균</em>에 서 있다. 평균이 0 일 때에만 부호를 바꾸는 것으로 반대쪽을 찾을 수 있다.'] }
      ] },
    // ───────── 12. 표준정규분포 ─────────
    { id: 'std', n: '표준정규분포', s: '평균이 0, 표준편차가 1 인 기준 분포', ty: [], chk: [],
      gist: { f: ['p5zt', { a: 0, b: 1, hot: ['1.0'], xt: [[0, '0'], [1, '1']], t: '0.3413', dx: 14 }], box: ['평균이 0, 분산이 1 인 정규분포 N(0, 1) 을 표준정규분포라 한다. 확률변수 Z 가 표준정규분포를 따르고 a &gt; 0 일 때', NB('P(Z ≤ 0) = P(Z ≥ 0) = 0.5'), NB('P(−a ≤ Z ≤ 0) = P(0 ≤ Z ≤ a)'), NB('P(Z ≤ a) = 0.5 + P(0 ≤ Z ≤ a)'), NB('P(Z ≥ a) = 0.5 − P(0 ≤ Z ≤ a)')],
        t: ['표준정규분포표에는 0 부터 z 까지의 확률 P(0 ≤ Z ≤ z) 가 적혀 있다. 나머지는 절반 0.5 와 대칭으로 구한다. 예를 들어 ' + J('P(Z ≥ 1) =', '0.5 − 0.3413 = 0.1587 이다.')] },
      cards: [
        { k: 'word', h: '표준정규분포',
          f: ['p5norm', ZC([-3, -2, -1, 0, 1, 2, 3], [], { sd: [[0, 1, '표준편차 1']] })],
          box: ['평균이 0, 분산이 1 인 정규분포 N(0, 1) 을 <em>표준정규분포</em>라 한다.', '확률변수 Z 가 표준정규분포를 따를 때 Z 의 확률밀도함수는', J('f(z) =', fr(1, rt('2π')) + ' ' + sp('e', '−' + fr('z<sup>2</sup>', 2))) + ' ' + NB('(단, z 는 모든 실수)')],
          ex: ['확률변수 Z 가 N(0, 1) 을 따르면 ' + NB('E(Z) = 0') + ', ' + NB('σ(Z) = 1') + ' 이고 ' + NB('P(Z ≥ 0) = 0.5') + ' 이다.'],
          t: ['정규분포곡선과 가로축 사이의 넓이는 직접 계산하기 어렵다. 그래서 기준이 되는 분포 하나를 정해 두고 넓이를 미리 구해 표로 만들었다. 이 표가 표준정규분포표다.', '표준정규분포를 따르는 확률변수는 보통 Z 로 나타낸다.'] },
        { k: 'see', h: '표준정규분포표 읽기',
          t0: ['표에는 0 부터 z 까지의 확률 P(0 ≤ Z ≤ z), 곧 칠한 부분의 넓이가 적혀 있다.'],
          f: ['p5zt', { a: 0, set: [{ b: 1, hot: ['1.0'], xt: [[0, '0'], [1, '1']] }, { b: 1.5, hot: ['1.5'], xt: [[0, '0'], [1.5, '1.5']] }, { b: 2, hot: ['2.0'], xt: [[0, '0'], [2, '2']] }] }],
          ctl: { k: 'tabs', o: ['z = 1', 'z = 1.5', 'z = 2'], v: 0 },
          cap: function (v) { return [ZV(1, '0.3413'), ZV('1.5', '0.4332'), ZV(2, '0.4772')][v]; },
          t: ['z 가 커질수록 칠한 부분이 넓어져 0.5 에 가까워진다. 오른쪽 절반의 넓이가 0.5 이므로 표의 값은 0.5 를 넘지 못한다.', '표의 값은 소수점 아래 다섯째 자리에서 반올림한 값이다. 문제에서는 표의 값을 그대로 써서 계산한다.'] },
        { k: 'rule', h: '0 을 기준으로 나누기',
          f: ['p5norm', { c: [{ m: 0, s: 1 }], x: [-3.4, 3.4], xn: 'z', ax: [0], set: [{ sh: [[-1.4, 0, 'c'], [0, 1.4, 'a']], xt: [[-1.4, '−a'], [0, '0', RED], [1.4, 'a']] }, { sh: [[-3.4, 0, 'c', '0.5', 14, 6], [0, 1.4, 'a']], xt: [[0, '0', RED], [1.4, 'a']] }, { sh: [[0, 1.4, 'a'], [1.4, 3.4, 'g']], xt: [[0, '0', RED], [1.4, 'a']] }] }],
          ctl: { k: 'tabs', o: ['대칭', 'a 이하', 'a 이상'], v: 0 },
          box: ['확률변수 Z 가 표준정규분포를 따르고 a &gt; 0 일 때', NB('P(−a ≤ Z ≤ 0) = P(0 ≤ Z ≤ a)'), NB('P(Z ≤ a) = 0.5 + P(0 ≤ Z ≤ a)'), NB('P(Z ≥ a) = 0.5 − P(0 ≤ Z ≤ a)')],
          ex: [ZV(1, '0.3413') + ' 일 때', NB('P(−1 ≤ Z ≤ 0) = 0.3413'), NB('P(Z ≤ 1) = 0.5 + 0.3413 = 0.8413'), NB('P(Z ≥ 1) = 0.5 − 0.3413 = 0.1587')],
          t: ['어떤 구간이든 표에 있는 모양, 곧 0 부터 시작하는 구간으로 쪼개서 더하거나 뺀다.'] },
        { k: 'see', h: '구간의 4가지 모양',
          t0: ['표의 값 P(0 ≤ Z ≤ z) 는 z 가 0.5, 1, 1.5, 2, 2.5 일 때 차례로 0.1915, 0.3413, 0.4332, 0.4772, 0.4938 이다.'],
          f: ['p5norm', ZC([], [], { set: [{ xt: [[0, '0', RED], [1.5, '1.5']], sh: [[-3.4, 0, 'c', '0.5', 14, 6], [0, 1.5, 'a', '0.4332', 0, 4]] }, { xt: [[-1, '−1'], [0, '0', RED], [2, '2']], sh: [[-1, 0, 'c', '0.3413', 0, 4], [0, 2, 'a', '0.4772', -6, 4]] }, { xt: [[0, '0', RED], [2.5, '2.5']], sh: [[0, 2.5, 'x', '0.4938', -14, 4], [2.5, 3.4, 'g']] }, { xt: [[0, '0', RED], [.5, '0.5'], [1.5, '1.5']], sh: [[0, .5, 'x'], [.5, 1.5, 'g', '0.2417', 0, 4]] }] })],
          ctl: { k: 'tabs', o: ['한쪽 전체', '0 을 낀다', '끝쪽', '한쪽 가운데'], v: 0 },
          cap: function (v) { return [NB('P(Z ≤ 1.5) = 0.5 + 0.4332 = 0.9332'), NB('P(−1 ≤ Z ≤ 2) = 0.3413 + 0.4772 = 0.8185'), NB('P(Z ≥ 2.5) = 0.5 − 0.4938 = 0.0062'), NB('P(0.5 ≤ Z ≤ 1.5) = 0.4332 − 0.1915 = 0.2417')][v]; },
          t: ['0 이 구간 안에 들어 있으면 두 넓이를 더하고, 0 이 구간 밖에 있으면 뺀다.'] },
        { k: 'walk', h: '0 을 끼고 있는 구간', q: '확률변수 Z 가 표준정규분포를 따를 때, P(−1.5 ≤ Z ≤ 0.5) 의 값은? ' + NB('(단, P(0 ≤ Z ≤ 0.5) = 0.1915,') + ' ' + NB('P(0 ≤ Z ≤ 1.5) = 0.4332)'),
          steps: [[NB('P(−1.5 ≤ Z ≤ 0) + P(0 ≤ Z ≤ 0.5)'), '0 에서 둘로 나눈다.', ['p5norm', ZC([], [[-1.5, 0, 'c'], [0, .5, 'a']], { xt: [[-1.5, '−1.5'], [0, '0', RED], [.5, '0.5']] })]],
            [NB('P(−1.5 ≤ Z ≤ 0) = P(0 ≤ Z ≤ 1.5) = 0.4332'), '왼쪽 구간은 대칭으로 옮겨서 표의 값을 쓴다.'],
            [NB('0.4332 + 0.1915 = 0.6247'), '두 넓이를 더한다.']], a: '0.6247' },
        { k: 'walk', h: '음수가 있는 구간과 절댓값', q: '확률변수 Z 가 표준정규분포를 따를 때, P(Z ≤ −1) 과 P(|Z| ≤ 2) 의 값은? ' + NB('(단, P(0 ≤ Z ≤ 1) = 0.3413,') + ' ' + NB('P(0 ≤ Z ≤ 2) = 0.4772)'),
          steps: [[J('P(Z ≤ −1) = P(Z ≥ 1) =', '0.5 − 0.3413 = 0.1587'), '−1 의 왼쪽은 1 의 오른쪽과 넓이가 같다.', ['p5norm', ZC([-1, 0, 1], [[-3.4, -1, 'g'], [1, 3.4, 'g']])]],
            [NB('P(|Z| ≤ 2) = P(−2 ≤ Z ≤ 2)'), '|Z| ≤ 2 는 −2 ≤ Z ≤ 2 와 같은 말이다.', ['p5norm', ZC([-2, 0, 2], [[-2, 0, 'a'], [0, 2, 'a']])]],
            [NB('2 × 0.4772 = 0.9544'), '0 에서 양쪽으로 같은 거리만큼 펼친 구간이므로 2배를 한다.']], a: NB('P(Z ≤ −1) = 0.1587') + ', ' + NB('P(|Z| ≤ 2) = 0.9544') },
        { k: 'walk', h: '확률에서 거꾸로 z 찾기', q: '확률변수 Z 가 표준정규분포를 따를 때, P(Z ≤ a) = 0.9332 와 P(Z ≥ b) = 0.0228 을 만족시키는 상수 a, b 의 값은? ' + NB('(단, P(0 ≤ Z ≤ 1.5) = 0.4332,') + ' ' + NB('P(0 ≤ Z ≤ 2) = 0.4772)'),
          steps: [['a &gt; 0', '0.9332 는 0.5 보다 크다. a 의 왼쪽 넓이가 절반보다 넓으므로 a 는 0 의 오른쪽에 있다.', ['p5norm', ZC([], [[-3.4, 0, 'c', '0.5', 14, 6], [0, 1.5, 'a']], { xt: [[0, '0', RED], [1.5, 'a']] })]],
            [J('P(0 ≤ Z ≤ a) =', '0.9332 − 0.5 = 0.4332') + ', ' + NB('a = 1.5'), '0.5 를 빼면 표에서 찾을 수 있는 모양이 된다.'],
            [J('P(0 ≤ Z ≤ b) =', '0.5 − 0.0228 = 0.4772') + ', ' + NB('b = 2'), '0.0228 은 0.5 보다 작으므로 b 도 0 의 오른쪽에 있다. 절반에서 뺀다.', ['p5norm', ZC([], [[0, 2, 'a'], [2, 3.4, 'g']], { xt: [[0, '0', RED], [2, 'b']] })]]], a: NB('a = 1.5') + ', ' + NB('b = 2') },
        { k: 'trap', h: '표의 값을 그대로 답으로 썼다', q: '확률변수 Z 가 표준정규분포를 따를 때, P(Z ≥ 1) 의 값은? ' + NB('(단, P(0 ≤ Z ≤ 1) = 0.3413)'),
          f: ['p5norm', ZC([0, 1], [[0, 1, 'x', '0.3413', 0, 4], [1, 3.4, 'g', '구하는 곳', 6, -30]])],
          bad: '표에서 z = 1 을 찾아 0.3413 이라고 답했다.',
          good: J('P(Z ≥ 1) =', '0.5 − 0.3413 = 0.1587 이다.'),
          t: ['표의 0.3413 은 0 부터 1 까지의 넓이다. 묻는 것은 1 의 오른쪽이므로 절반에서 빼야 한다. 곡선을 그리고 묻는 곳을 칠해 보면 이런 실수를 막을 수 있다.'] }
      ] },
    // ───────── 13. 정규분포의 표준화 ─────────
    { id: 'zsc', n: '정규분포의 표준화', s: '평균을 빼고 표준편차로 나눈다', ty: ['norm'], chk: ['P5.norm'],
      gist: { f: ['p5norm', NC(50, 10, [-2, -1, 0, 1, 2], [[-2, 2, 'a']], { zr: 1 })], box: ['확률변수 X 가 정규분포 ' + NB(NM('m', 'σ') + ' 을') + ' 따를 때 (단, σ &gt; 0)', '① 확률변수 ' + NB('Z = ' + ZF + ' 은') + ' 표준정규분포 N(0, 1) 을 따른다.', '② ' + J('P(a ≤ X ≤ b) =', 'P(' + fr('a − m', 'σ') + ' ≤ Z ≤ ' + fr('b − m', 'σ') + ')') + ' ' + NB('(단, a ≤ b)')],
        t: ['그림은 X 가 정규분포 ' + NB(NM(50, 10) + ' 을') + ' 따를 때다. 30 은 −2, 70 은 2 가 되므로 ' + J('P(30 ≤ X ≤ 70) =', 'P(−2 ≤ Z ≤ 2) 이다.')] },
      cards: [
        { k: 'hook', h: '어느 과목을 더 잘 본 걸까',
          t0: ['수학은 평균 60점, 표준편차 5점이고 국어는 평균 75점, 표준편차 8점이다. 수학 70점과 국어 87점 가운데 다른 학생들에 견주어 더 높은 성적은 어느 쪽일까? (단, 두 과목의 점수는 각각 정규분포를 따른다.)'],
          f: ['p5norm', { set: [NC(60, 5, [0, 1, 2], [[2, 3.4, 'g']], { zr: 1, sd: undefined }), NC(75, 8, [0, 1, 1.5], [[1.5, 3.4, 'g']], { zr: 1 })] }],
          ctl: { k: 'tabs', o: ['수학 70점', '국어 87점'], v: 0 },
          cap: function (v) { return [NB(fr('70 − 60', 5) + ' = 2'), NB(fr('87 − 75', 8) + ' = 1.5')][v]; },
          t: ['평균보다 얼마나 높은지는 수학이 10점, 국어가 12점이다. 그러나 점수가 흩어진 정도가 다르므로 그대로 견줄 수 없다.', '표준편차로 나누면 수학은 평균에서 표준편차의 2배, 국어는 1.5배만큼 떨어져 있다. 자기보다 점수가 높은 학생의 비율(칠한 부분)은 수학 쪽이 더 작다. 수학 70점이 더 높은 성적이다.', '이렇게 <em>평균을 빼고 표준편차로 나누는</em> 것을 표준화라 한다.'] },
        { k: 'rule', h: '정규분포의 표준화',
          f: ['p5norm', NC(50, 10, [-2, -1, 0, 1, 2], [[-2, 2, 'a']], { zr: 1 })],
          box: ['확률변수 X 가 정규분포 ' + NB(NM('m', 'σ') + ' 을') + ' 따를 때 (단, σ &gt; 0)', '① 확률변수 ' + NB('Z = ' + ZF + ' 은') + ' 표준정규분포 N(0, 1) 을 따른다.', '② ' + J('P(a ≤ X ≤ b) =', 'P(' + fr('a − m', 'σ') + ' ≤ Z ≤ ' + fr('b − m', 'σ') + ')') + ' ' + NB('(단, a ≤ b)')],
          ex: ['X 가 정규분포 ' + NB(NM(50, 10) + ' 을') + ' 따르면 ' + NB('Z = ' + fr('X − 50', 10)) + ' 이고', J('P(30 ≤ X ≤ 70) =', 'P(' + fr('30 − 50', 10) + ' ≤ Z ≤ ' + fr('70 − 50', 10) + ') =', 'P(−2 ≤ Z ≤ 2)'), ZV(2, '0.4772') + ' 이면 ' + NB('2 × 0.4772 = 0.9544') + ' 이다.'],
          t: ['Z 의 값은 ‘평균에서 표준편차의 몇 배만큼 떨어져 있는가’를 나타낸다. 평균은 0, 평균에서 표준편차만큼 오른쪽은 1 이 된다.', '모든 정규분포가 하나의 표준정규분포로 바뀌므로 표 하나로 모든 확률을 구할 수 있다.'] },
        { k: 'see', h: '옮기고, 폭을 맞춘다',
          t0: ['정규분포 ' + NB(NM(6, 2) + ' 을') + ' 따르는 확률변수 X 를 표준화하는 과정을 그래프로 보자.'],
          f: ['p5norm', { x: [-5, 13], ym: 1, xn: '', yax: 1, set: [{ c: [{ m: 6, s: 2, k: 'a', t: 'X', at: [8.6, 10, 's'] }], ax: [6], xt: [[4, '4'], [6, '6', BLU], [8, '8']], sh: [[6, 8, 'a']] }, { c: [{ m: 6, s: 2, k: 'x', dash: 1 }, { m: 0, s: 2, k: 'a', t: 'X − 6', at: [-2, 8, 'e'] }], ax: [0], xt: [[-2, '−2'], [0, '0', BLU], [2, '2'], [6, '6']], sh: [[0, 2, 'a', '', 0, 0, 1]] }, { c: [{ m: 0, s: 2, k: 'x', dash: 1 }, { m: 0, s: 1, k: 'b', t: 'Z', at: [1.6, 14, 's'] }], ax: [0], xt: [[-1, '−1'], [0, '0', RED], [1, '1']], sh: [[0, 1, 'b', '', 0, 0, 1]] }] }],
          ctl: { k: 'step', min: 0, max: 2, v: 0 },
          cap: function (v) { return ['X 는 평균 6, 표준편차 2 이다', '평균 6 을 빼면 X − 6 은 평균 0, 표준편차 2 이다', NB('표준편차 2 로 나누면 ' + fr('X − 6', 2) + ' 은') + ' 평균 0, 표준편차 1 이다'][v]; },
          t: ['평균과 표준편차의 성질로 확인해 보면, ' + NB('Z = ' + fr('X − m', 'σ') + ' 일') + ' 때', [NB('E(Z) = ' + fr('E(X) − m', 'σ') + ' = 0') , NB('σ(Z) = ' + fr('σ(X)', 'σ') + ' = 1')], '칠한 부분의 넓이는 세 그림에서 모두 같다. 자리와 폭이 바뀌어도 확률은 그대로다.'] },
        { k: 'walk', h: '표준화해서 확률 구하기', q: '확률변수 X 가 정규분포 ' + NB(NM(40, 6) + ' 을') + ' 따를 때, P(34 ≤ X ≤ 49) 의 값은? ' + NB('(단, P(0 ≤ Z ≤ 1) = 0.3413,') + ' ' + NB('P(0 ≤ Z ≤ 1.5) = 0.4332)'),
          steps: [[NB('Z = ' + fr('X − 40', 6)), '평균 40 을 빼고 표준편차 6 으로 나눈다.', ['p5norm', NC(40, 6, [-1, 0, 1.5], [[-1, 1.5, 'a']])]],
            [J('P(34 ≤ X ≤ 49) =', 'P(' + fr('34 − 40', 6) + ' ≤ Z ≤ ' + fr('49 − 40', 6) + ') =', 'P(−1 ≤ Z ≤ 1.5)'), '양 끝을 모두 같은 식으로 바꾼다.', ['p5norm', NC(40, 6, [-1, 0, 1.5], [[-1, 0, 'c'], [0, 1.5, 'a']], { zr: 1 })]],
            [NB('0.3413 + 0.4332 = 0.7745'), '0 을 끼고 있으므로 두 넓이를 더한다.']], a: '0.7745' },
        { k: 'see', h: '평균에서 표준편차의 1배, 2배, 3배',
          t0: ['X 가 정규분포 ' + NB(NM('m', 'σ') + ' 을') + ' 따를 때, 평균에서 양쪽으로 표준편차의 k배만큼 펼친 구간의 확률을 구해 보자.'],
          f: ['p5norm', { c: [{ m: 0, s: 1 }], x: [-3.6, 3.6], ax: [0], ab: 24, set: [{ sh: [[-1, 1, 'a', '0.6826', 0, 2]], xt: [[-1, 'm − σ'], [0, 'm', RED], [1, 'm + σ']] }, { sh: [[-2, 2, 'a', '0.9544', 0, 2]], xt: [[-2, 'm − 2σ'], [0, 'm', RED], [2, 'm + 2σ']] }, { sh: [[-3, 3, 'a', '0.9974', 0, 2]], xt: [[-3, 'm − 3σ'], [0, 'm', RED], [3, 'm + 3σ']] }] }],
          ctl: { k: 'tabs', o: ['σ 만큼', '2σ 만큼', '3σ 만큼'], v: 0 },
          cap: function (v) { return [NB('P(−1 ≤ Z ≤ 1) = 2 × 0.3413 = 0.6826'), NB('P(−2 ≤ Z ≤ 2) = 2 × 0.4772 = 0.9544'), NB('P(−3 ≤ Z ≤ 3) = 2 × 0.4987 = 0.9974')][v]; },
          t: ['표준화하면 m 과 σ 가 지워지므로 <em>어떤 정규분포에서나</em> 값이 같다. 평균에서 표준편차의 3배가 넘게 떨어진 값은 거의 나오지 않는다.'] },
        { k: 'trap', h: '분산으로 나누었다', q: '확률변수 X 가 정규분포 N(50, 16) 을 따를 때, P(X ≥ 58) 의 값은? ' + NB('(단, P(0 ≤ Z ≤ 0.5) = 0.1915,') + ' ' + NB('P(0 ≤ Z ≤ 2) = 0.4772)'),
          f: ['p5norm', NC(50, 4, [-1, 0, 1, 2], [[2, 3.4, 'g']], { zr: 1 })],
          bad: NB(fr('58 − 50', 16) + ' = 0.5') + ' 이므로 ' + NB('0.5 − 0.1915 = 0.3085') + ' 이다.',
          good: '16 은 분산이고 표준편차는 4 이다. ' + NB(fr('58 − 50', 4) + ' = 2') + ' 이므로 ' + NB('0.5 − 0.4772 = 0.0228') + ' 이다.',
          t: ['표준화는 <em>표준편차</em>로 나눈다. 문제에 분산이 주어졌는지 표준편차가 주어졌는지 먼저 확인한다.'] },
        { k: 'trap', h: '음수가 나왔는데 더했다', q: '확률변수 X 가 정규분포 ' + NB(NM(50, 4) + ' 을') + ' 따를 때, P(X ≤ 44) 의 값은? ' + NB('(단, P(0 ≤ Z ≤ 1.5) = 0.4332)'),
          f: ['p5norm', NC(50, 4, [-1.5, 0], [[-3.4, -1.5, 'g']], { zr: 1 })],
          bad: NB(fr('44 − 50', 4) + ' = −1.5') + ' 이고 ‘이하’이므로 ' + NB('0.5 + 0.4332 = 0.9332') + ' 이다.',
          good: J('P(Z ≤ −1.5) = P(Z ≥ 1.5) =', '0.5 − 0.4332 = 0.0668') + ' 이다.',
          t: ['‘이하이면 더한다’처럼 외우면 음수에서 틀린다. 44 는 평균 50 보다 작으므로 44 이하는 왼쪽 끝의 좁은 부분이다. 답이 0.5 보다 작아야 한다.'] }
      ] },
    // ───────── 14. 정규분포의 활용 ─────────
    { id: 'nuse', n: '정규분포의 활용', s: '확률변수를 정하고 표준화한다', ty: ['cut'], chk: ['P5.norm'],
      gist: { f: ['p5norm', NC(300, 20, [-1.5, 0], [[-3.4, -1.5, 'g']], { zr: 1 })], box: ['자료가 정규분포를 따른다고 할 때', '① 무엇을 확률변수 X 라 할지 정하고 ' + NB(NM('m', 'σ') + ' 의') + ' m 과 σ 를 읽는다. ' + NB('(단, σ &gt; 0)'), '② 구하는 것을 X 의 부등식으로 쓴다.', '③ ' + NB('Z = ' + ZF + ' 으로') + ' 표준화하고 표의 값을 쓴다.', '④ 개수나 인원은 전체 수에 확률을 곱한다.'],
        t: ['그림은 무게가 정규분포 ' + NB(NM(300, 20) + ' 을') + ' 따를 때 ' + UN(270, 'g') + ' 이하인 부분이다. 표준화하면 ' + NB('P(Z ≤ −1.5)') + ' 가 된다.'] },
      cards: [
        { k: 'see', h: '글에서 확률까지 가는 차례',
          t0: ['어느 학교 학생들이 등교하는 데 걸리는 시간은 평균이 25분, 표준편차가 6분인 정규분포를 따른다고 한다. 이 학교 학생 중에서 임의로 뽑은 한 명이 등교하는 데 ' + NB('34분 이상') + ' 걸릴 확률을 구해 보자.'],
          f: ['p5norm', { set: [NC(25, 6, [-1, 0, 1], []), NC(25, 6, [0, 1.5], [[1.5, 3.4, 'g']]), NC(25, 6, [0, 1.5], [[1.5, 3.4, 'g']], { zr: 1 })] }],
          ctl: { k: 'step', min: 0, max: 2, v: 0 },
          cap: function (v) { return ['등교하는 데 걸리는 시간을 X분이라 하면 X 는 ' + NB(NM(25, 6) + ' 을') + ' 따른다', '구하는 확률은 P(X ≥ 34) 이다', NB('P(Z ≥ ' + fr('34 − 25', 6) + ') = P(Z ≥ 1.5)')][v]; },
          t: [ZV('1.5', '0.4332') + ' 이므로 구하는 확률은 ' + NB('0.5 − 0.4332 = 0.0668') + ' 이다.', '글이 길어도 하는 일은 같다. 확률변수를 정하고, 부등식으로 쓰고, 표준화한다.'] },
        { k: 'walk', h: '비율과 개수 구하기', q: '어느 과수원에서 수확한 사과 5000개의 무게는 평균이 ' + UN(300, 'g') + ', 표준편차가 ' + UN(20, 'g 인') + ' 정규분포를 따른다고 한다. 무게가 ' + UN(270, 'g') + ' 이하인 사과는 몇 개인가? ' + NB('(단, P(0 ≤ Z ≤ 1.5) = 0.4332)'),
          steps: [['X 는 ' + NB(NM(300, 20) + ' 을') + ' 따른다.', '사과 한 개의 무게를 ' + UN('X', 'g') + ' 이라 한다.'],
            [J('P(X ≤ 270) =', 'P(Z ≤ ' + fr('270 − 300', 20) + ') =', 'P(Z ≤ −1.5)'), '평균을 빼고 표준편차로 나눈다.', ['p5norm', NC(300, 20, [-1.5, 0], [[-3.4, -1.5, 'g']], { zr: 1 })]],
            [NB('0.5 − 0.4332 = 0.0668'), '−1.5 의 왼쪽은 1.5 의 오른쪽과 넓이가 같다. 전체의 6.68 % 이다.'],
            [NB('5000 × 0.0668 = 334'), '개수는 전체 개수에 확률을 곱한다.']], a: '334개' },
        { k: 'walk', h: '제품의 기준 안에 들 확률', q: '어느 공장에서 만드는 음료수 한 병의 용량은 평균이 ' + UN(500, 'mL') + ', 표준편차가 ' + UN(4, 'mL 인') + ' 정규분포를 따른다고 한다. 이 공장에서 만든 음료수 중에서 임의로 고른 한 병의 용량이 ' + UN(492, 'mL') + ' 이상 ' + UN(506, 'mL') + ' 이하일 확률은? ' + NB('(단, P(0 ≤ Z ≤ 1.5) = 0.4332,') + ' ' + NB('P(0 ≤ Z ≤ 2) = 0.4772)'),
          steps: [['X 는 ' + NB(NM(500, 4) + ' 을') + ' 따른다.', '음료수 한 병의 용량을 ' + UN('X', 'mL') + ' 라 한다.'],
            [J('P(492 ≤ X ≤ 506) =', 'P(' + fr('492 − 500', 4) + ' ≤ Z ≤ ' + fr('506 − 500', 4) + ') =', 'P(−2 ≤ Z ≤ 1.5)'), '양 끝을 표준화한다.', ['p5norm', NC(500, 4, [-2, 0, 1.5], [[-2, 0, 'c'], [0, 1.5, 'a']], { zr: 1 })]],
            [NB('0.4772 + 0.4332 = 0.9104'), '0 을 끼고 있으므로 더한다.']], a: '0.9104' },
        { k: 'walk', h: '합격하려면 몇 점이어야 할까', q: '어느 회사의 입사 시험에 2500명이 지원하여 57명을 뽑는다. 지원자의 점수가 평균 60점, 표준편차 12점인 정규분포를 따른다고 할 때, 합격자의 최저 점수는? ' + NB('(단, P(0 ≤ Z ≤ 2) = 0.4772)'),
          steps: [[NB(fr(57, 2500) + ' = 0.0228'), '점수가 높은 쪽에서 0.0228 의 비율 안에 들어야 한다.'],
            ['P(X ≥ a) = 0.0228', '점수를 X점, 합격자의 최저 점수를 a점이라 한다. X 는 ' + NB(NM(60, 12) + ' 을') + ' 따른다.', ['p5norm', { c: [{ m: 60, s: 12 }], x: [19.2, 100.8], ax: [60], xt: [[60, '60', RED], [84, 'a']], sh: [[84, 100.8, 'g', '0.0228', 4, -22]] }]],
            [NB('P(0 ≤ Z ≤ ' + fr('a − 60', 12) + ') = 0.5 − 0.0228 = 0.4772'), '표준화해서 표에 있는 모양으로 바꾼다.'],
            [NB(fr('a − 60', 12) + ' = 2, a = 84'), '표에서 0.4772 가 되는 z 의 값은 2 이다.', ['p5norm', NC(60, 12, [0, 1, 2], [[2, 3.4, 'g']], { zr: 1 })]]], a: '84점' },
        { k: 'walk', h: '모르는 표준편차 구하기', q: '확률변수 X 가 정규분포 ' + NB('N(30, σ<sup>2</sup>) 을') + ' 따르고 P(X ≤ 24) = 0.1587 일 때, 양수 σ 의 값은? ' + NB('(단, P(0 ≤ Z ≤ 1) = 0.3413)'),
          steps: [[NB('P(Z ≤ ' + fr('24 − 30', 'σ') + ') = 0.1587'), '표준화한다. 0.1587 은 0.5 보다 작으므로 왼쪽 끝부분이다.', ['p5norm', { c: [{ m: 30, s: 6 }], x: [9.6, 50.4], ax: [30], xt: [[24, '24'], [30, '30', RED]], sh: [[9.6, 24, 'g', '0.1587', -4, -22]] }]],
            [NB('0.5 − 0.3413 = 0.1587'), '주어진 값에서 P(Z ≥ 1) = 0.1587 이므로 대칭으로 P(Z ≤ −1) = 0.1587 이다.'],
            [NB('−' + fr(6, 'σ') + ' = −1, σ = 6'), '두 확률이 같으므로 ' + NB(fr('24 − 30', 'σ') + ' = −1') + ' 이다.']], a: '6' },
        { k: 'walk', h: '두 정규분포의 확률이 같을 때', q: '두 확률변수 X, Y 가 각각 정규분포 ' + NB(NM(10, 2)) + ', ' + NB('N(m, 3<sup>2</sup>) 을') + ' 따르고 P(X ≥ 14) = P(Y ≤ 9) 일 때, 상수 m 의 값은?',
          steps: [[NB('P(X ≥ 14) = P(Z ≥ ' + fr('14 − 10', 2) + ') = P(Z ≥ 2)'), 'X 를 표준화한다.', ['p5norm', NC(10, 2, [0, 1, 2], [[2, 3.4, 'g']], { zr: 1 })]],
            [NB('P(Y ≤ 9) = P(Z ≤ ' + fr('9 − m', 3) + ')'), 'Y 는 평균 m 을 빼고 표준편차 3 으로 나눈다.'],
            [NB(fr('9 − m', 3) + ' = −2'), '하나는 오른쪽 끝, 하나는 왼쪽 끝이고 넓이가 같으므로 두 자리는 0 에서 같은 거리에 있다.', ['p5norm', ZC([-2, 0, 2], [[-3.4, -2, 'g'], [2, 3.4, 'g']])]],
            [NB('9 − m = −6, m = 15'), '양변에 3 을 곱한다.']], a: '15' }
      ] },
    // ───────── 15. 이항분포와 정규분포의 관계 ─────────
    { id: 'bn', n: '이항분포와 정규분포의 관계', s: '시행 횟수가 크면 정규분포로 바꾸어 구한다', ty: ['binnorm'], chk: ['P5.binnorm'],
      gist: { f: ['p5bin', { n: 100, p: .2, x: [4, 36], tk: 4, cv: 1, t: 'B(100, 1/5)' }], box: ['확률변수 X 가 이항분포 ' + NB(BN('n', 'p') + ' 를') + ' 따를 때, n 이 충분히 크면 X 는 근사적으로 정규분포 ' + NB('N(np, npq) 를') + ' 따른다. ' + NB('(단, q = 1 − p)')],
        t: ['평균 np 와 분산 npq 를 구한 다음 정규분포로 바꾸어 표준화한다. 그림은 ' + NB(BN(100, fr(1, 5)) + ' 과') + ' 정규분포 ' + NB(NM(20, 4) + ' 의') + ' 곡선을 겹쳐 그린 것이다.'] },
      cards: [
        { k: 'hook', h: '막대그래프 위에 곡선을 얹으면',
          t0: ['이항분포 ' + NB(BN('n', fr(1, 5)) + ' 의') + ' 막대그래프에, 평균과 표준편차가 같은 정규분포곡선을 겹쳐 그렸다.'],
          f: ['p5bin', { p: .2, cv: 1, set: [{ n: 10, x: [0, 10], tk: 2, t: 'n = 10' }, { n: 25, x: [0, 14], tk: 2, t: 'n = 25' }, { n: 50, x: [0, 22], tk: 5, t: 'n = 50' }, { n: 100, x: [4, 36], tk: 4, t: 'n = 100' }] }],
          ctl: { k: 'tabs', o: ['10번', '25번', '50번', '100번'], v: 0 },
          t: ['시행 횟수 n 이 작을 때는 막대가 한쪽으로 치우쳐 곡선과 어긋난다. n 이 커질수록 막대그래프가 대칭인 종 모양에 가까워지고 곡선과 거의 겹친다.', 'n 이 크면 ' + NB(Cn(100, 30) + ' × ' + sp('0.2', 30) + ' × ' + sp('0.8', 70)) + ' 같은 계산을 수십 번 하는 대신 정규분포곡선의 넓이로 확률을 구할 수 있다.'] },
        { k: 'rule', h: '이항분포와 정규분포의 관계',
          f: ['p5bin', { n: 100, p: .2, x: [4, 36], tk: 4, cv: 1, t: 'B(100, 1/5)' }],
          box: ['확률변수 X 가 이항분포 ' + NB(BN('n', 'p') + ' 를') + ' 따를 때, n 이 충분히 크면 X 는 근사적으로 정규분포 ' + NB('N(np, npq) 를') + ' 따른다. ' + NB('(단, q = 1 − p)')],
          ex: ['X 가 이항분포 ' + NB(BN(100, fr(1, 5)) + ' 을') + ' 따를 때', NB('np = 100 × ' + fr(1, 5) + ' = 20') + ', ' + NB('npq = 20 × ' + fr(4, 5) + ' = 16') + ' 이고', '100 은 충분히 큰 수이므로 X 는 근사적으로 정규분포 ' + NB(NM(20, 4) + ' 을') + ' 따른다.'],
          t: ['이항분포의 평균과 분산을 그대로 정규분포의 평균과 분산으로 쓴다. ‘근사적으로’는 꼭 같지는 않지만 매우 가깝다는 뜻이다.'] },
        { k: 'see', h: 'n 이 얼마나 커야 충분할까',
          t0: ['일반적으로 np ≥ 5 이고 nq ≥ 5 이면 n 이 충분히 크다고 본다. (단, q = 1 − p)'],
          f: ['p5bin', { cv: 1, set: [{ n: 10, p: .2, x: [0, 10], tk: 2, t: 'B(10, 1/5)' }, { n: 50, p: .4, x: [8, 32], tk: 4, t: 'B(50, 2/5)' }] }],
          ctl: { k: 'tabs', o: [BN(10, fr(1, 5)), BN(50, fr(2, 5))], v: 0 },
          cap: function (v) { return v ? NB('np = 20') + ', ' + NB('nq = 30') + ' 이므로 충분히 크다' : NB('np = 2') + ', ' + NB('nq = 8') + ' 이므로 충분히 크지 않다'; },
          t: ['n 만 보는 것이 아니라 p 도 함께 본다. p 가 0 이나 1 에 가까우면 분포가 한쪽으로 치우치므로 n 이 더 커야 한다.'] },
        { k: 'walk', h: '주사위를 450번 던질 때', q: '한 개의 주사위를 450번 던질 때, 3 의 배수의 눈이 165번 이하로 나올 확률은? ' + NB('(단, P(0 ≤ Z ≤ 1.5) = 0.4332)'),
          steps: [['X 는 ' + NB(BN(450, fr(1, 3)) + ' 을') + ' 따른다.', '3 의 배수의 눈이 나오는 횟수를 X 라 한다. 한 번에 나올 확률은 ' + NB(fr(2, 6) + ' = ' + fr(1, 3)) + ' 이다.'],
            [NB('E(X) = 450 × ' + fr(1, 3) + ' = 150') + ', ' + NB('V(X) = 150 × ' + fr(2, 3) + ' = 100'), '평균 np 와 분산 npq 를 구한다.', ['p5bin', { n: 450, p: 1 / 3, x: [115, 185], tk: 10, cv: 1, t: 'B(450, 1/3)' }]],
            ['X 는 근사적으로 ' + NB(NM(150, 10) + ' 을') + ' 따른다.', '450 은 충분히 큰 수이다. 분산이 100 이므로 표준편차는 10 이다.'],
            [J('P(X ≤ 165) =', 'P(Z ≤ ' + fr('165 − 150', 10) + ') =', 'P(Z ≤ 1.5)'), '표준화한다.', ['p5norm', NC(150, 10, [0, 1, 1.5], [[-3.4, 0, 'c', '0.5', 14, 6], [0, 1.5, 'a']], { zr: 1, xt: [[150, '150', RED], [165, '165']], z: [[150, '0'], [165, '1.5']] })]],
            [NB('0.5 + 0.4332 = 0.9332'), '평균의 왼쪽 절반까지 모두 들어간다.']], a: '0.9332' },
        { k: 'walk', h: '씨앗 400개를 심을 때', q: '발아율이 90 % 인 씨앗 400개를 심을 때, ' + NB('369개 이상') + ' 싹이 틀 확률은? (단, 각 씨앗이 싹트는 것은 서로 독립이고, ' + NB('P(0 ≤ Z ≤ 1.5) = 0.4332') + ' 이다.)',
          steps: [['X 는 ' + NB(BN(400, fr(9, 10)) + ' 를') + ' 따른다.', '싹이 트는 씨앗의 개수를 X 라 한다. 씨앗 한 개가 싹틀 확률은 0.9 이다.'],
            [NB('E(X) = 360') + ', ' + NB('V(X) = 360 × ' + fr(1, 10) + ' = 36'), '표준편차는 6 이다. 400 은 충분히 큰 수이므로 X 는 근사적으로 ' + NB(NM(360, 6) + ' 을') + ' 따른다.', ['p5bin', { n: 400, p: .9, x: [340, 380], tk: 10, cv: 1, t: 'B(400, 9/10)' }]],
            [J('P(X ≥ 369) =', 'P(Z ≥ ' + fr('369 − 360', 6) + ') =', 'P(Z ≥ 1.5)'), '표준화한다.', ['p5norm', NC(360, 6, [0, 1.5], [[1.5, 3.4, 'g']], { zr: 1 })]],
            [NB('0.5 − 0.4332 = 0.0668'), '오른쪽 끝의 넓이다.']], a: '0.0668' },
        { k: 'walk', h: '확률이 주어지고 횟수를 구할 때', q: '한 개의 동전을 100번 던질 때 앞면이 나오는 횟수를 X 라 하자. P(X ≥ k) = 0.1587 을 만족시키는 상수 k 의 값은? ' + NB('(단, P(0 ≤ Z ≤ 1) = 0.3413)'),
          steps: [['X 는 근사적으로 ' + NB(NM(50, 5) + ' 을') + ' 따른다.', 'X 는 ' + NB(BN(100, fr(1, 2)) + ' 을') + ' 따르므로 ' + NB('np = 50') + ', ' + NB('npq = 25') + ' 이다.', ['p5bin', { n: 100, p: .5, x: [32, 68], tk: 5, cv: 1, t: 'B(100, 1/2)' }]],
            [NB('P(Z ≥ ' + fr('k − 50', 5) + ') = 0.1587'), '표준화한다.'],
            [NB('0.5 − 0.3413 = 0.1587'), '주어진 값에서 P(Z ≥ 1) = 0.1587 이다.', ['p5norm', ZC([0, 1], [[0, 1, 'x'], [1, 3.4, 'g', '0.1587', 4, -22]])]],
            [NB(fr('k − 50', 5) + ' = 1, k = 55'), '두 확률이 같으므로 끝값도 같다.']], a: '55' },
        { k: 'trap', h: '분산으로 나누었다', q: '한 개의 동전을 100번 던질 때, 앞면이 ' + NB('60번 이상') + ' 나올 확률은? ' + NB('(단, P(0 ≤ Z ≤ 2) = 0.4772)'),
          f: ['p5norm', NC(50, 5, [-1, 0, 1, 2], [[2, 3.4, 'g']], { zr: 1 })],
          bad: NB('npq = 25') + ' 이므로 ' + NB(fr('60 − 50', 25) + ' = 0.4') + ' 로 표준화한다.',
          good: '25 는 분산이다. 표준편차 5 로 나누면 ' + NB(fr('60 − 50', 5) + ' = 2') + ' 이므로 ' + NB('0.5 − 0.4772 = 0.0228') + ' 이다.',
          t: ['정규분포 N(np, npq) 의 둘째 자리는 분산이다. 표준화할 때는 ' + NB(rt('npq') + ' 로') + ' 나눈다.'] },
        { k: 'see', h: '큰수의 법칙을 다시 보면',
          t0: ['한 개의 동전을 n번 던질 때 앞면이 나오는 횟수를 X 라 하자. 상대도수 ' + NB(fr('X', 'n') + ' 가') + ' 0.45 이상 0.55 이하일 확률은 n 에 따라 어떻게 달라질까?'],
          f: ['p5norm', { x: [.33, .67], ym: 1 / .0125, xn: '', note: '가로축은 상대도수', nc: INK, ax: [.5], xt: [[.35, '0.35'], [.4, '0.4'], [.45, '0.45', GRN], [.5, '0.5', RED], [.55, '0.55', GRN], [.6, '0.6'], [.65, '0.65']], set: [{ c: [{ m: .5, s: .05 }], sh: [[.45, .55, 'g']] }, { c: [{ m: .5, s: .025 }], sh: [[.45, .55, 'g']] }, { c: [{ m: .5, s: .0125 }], sh: [[.45, .55, 'g']] }] }],
          ctl: { k: 'tabs', o: ['100번', '400번', '1600번'], v: 0 },
          cap: function (v) { return [NB('P(45 ≤ X ≤ 55) = P(−1 ≤ Z ≤ 1) = 0.6826'), NB('P(180 ≤ X ≤ 220) = P(−2 ≤ Z ≤ 2) = 0.9544'), NB('P(720 ≤ X ≤ 880) = P(−4 ≤ Z ≤ 4) = 0.9999')][v]; },
          t: ['n 이 4배가 될 때마다 상대도수의 표준편차는 절반으로 줄어 0.5 가까이에 모인다. n 을 크게 하면 상대도수가 확률 가까이에 있을 확률이 1 에 가까워진다는 큰수의 법칙을 정규분포로도 확인할 수 있다.', '확률은 X 가 근사적으로 정규분포를 따른다고 보고 구한 값이다. n = 1600 일 때의 값은 소수점 아래 다섯째 자리에서 반올림했다.'] }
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
    // 닫는 따옴표와 거기 붙은 조사 사이에서도 줄이 바뀔 수 있다(“모두 뒷면” / 의). 짧은 따옴표 말(‘~일 때’가)은 통째로, 긴 것은 끝 낱말부터 조사까지 묶는다.
    return (out + s.slice(i)).replace(/“[^”<>]{1,9}”[가-힣]*|‘[^’<>]{1,9}’[가-힣]*|[^\s“”‘’<>]+[”’][가-힣]+/g, function (q) { return '<span class="nbu">' + q + '</span>'; });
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
  P5T.forEach(function (T) { T.cards.forEach(tidyCard); if (T.gist) tidyCard(T.gist); Object.keys(T.gk || {}).forEach(function (k) { tidyCard(T.gk[k]); }); });
  L.add('P5', P5T);
  })();

  // ══════════ 확률과 통계 · 통계적 추정 ══════════
  (function () {
  /* 점을 줄지어 놓은 상자를 나란히.
     o = { B: [{ c, r: 가로·세로 칸의 수, n: 점의 개수, on: [칠할 번호…] 또는 { 번호: 색 열쇠 }, k: 칠하는 색, bk: 나머지 점의 색, t: 위의 글, d: 아래의 글, dc: 아래 글의 색 }…], w: 상자의 너비, leg, note, set } */
  F.p6boxes = function (o, v) {
    o = mg(o, v);
    var m = o.B.length, gap = 12, w = Math.min(o.w || 280, (292 - gap * (m - 1)) / m), x0 = (300 - m * w - (m - 1) * gap) / 2, y0 = o.B.some(function (b) { return b.t; }) ? 26 : 6, s = '', H = 0, hd = o.B.some(function (b) { return b.d; });
    o.B.forEach(function (b) { b.sp = Math.min(o.sp || 15, (w - 12) / b.c); H = Math.max(H, b.r * b.sp + 12); });
    o.B.forEach(function (b, i) {
      var X = x0 + i * (w + gap), n = b.n || b.c * b.r, r = r1(b.sp * .36), sx = X + (w - b.c * b.sp) / 2, sy = y0 + (H - b.r * b.sp) / 2, j, k;
      s += rc(X, y0, w, H, fW, GRY, 1.2, 9) + (b.t ? tx(X + w / 2, y0 - 9, b.t, { z: 12.5 }) : '') + (b.d ? wr(X + w / 2, y0 + H + 18, b.d, { z: 12.5, c: b.dc || BLU, b: 1 }) : '');
      for (j = 0; j < n; j++) { k = Array.isArray(b.on) ? (b.on.indexOf(j) >= 0 ? b.k || 'c' : b.bk || 'x') : (b.on && b.on[j]) || b.bk || 'x'; s += dot6(sx + (j % b.c + .5) * b.sp, sy + (Math.floor(j / b.c) + .5) * b.sp, r, k); }
    });
    return p3tail(o, y0 + H + (hd ? 22 : 2), s);
  };
  /* 모집단에서 표본을 뽑는 그림. 점 하나가 대상 하나이다.
     o = { c, r: 모집단의 점을 놓는 칸, hot: [어떤 특성을 갖는 대상의 번호…], sm: [뽑은 번호…], sc: 표본의 가로 칸, tl, tr: 위의 이름, bl, br: 아래의 글, up, dn: 두 화살표의 글, dk: 1 이면 모집단의 점을 물음표로 가린다, leg, note, set } */
  F.p6pop = function (o, v) {
    o = mg(o, v);
    var W1 = 170, X2 = 226, W2 = 68, sp = W1 / (o.c + .6), H = o.r * sp + 12, y0 = 26, s = '', n = o.c * o.r, r = r1(sp * .34), i, sm = o.sm || [], hot = o.hot || [], ss = o.ss || Math.min(16, (W2 - 8) / (o.sc || 2)), sr = Math.ceil(sm.length / (o.sc || 2)), ya = y0 + H / 2, two = o.up && o.dn;
    s += rc(6, y0, W1, H, fW, GRY, 1.3, 12) + rc(X2, y0, W2, H, fW, AMB, 1.5, 12) + wr(6 + W1 / 2, 17, o.tl || '모집단', { z: 12.5, b: 1 }) + wr(X2 + W2 / 2, 17, o.tr || '표본', { z: 12.5, b: 1 });
    for (i = 0; i < n; i++) s += dot6(6 + (i % o.c + .8) * sp, y0 + 6 + (Math.floor(i / o.c) + .5) * sp, r, hot.indexOf(i) >= 0 ? 'b' : 'x', sm.indexOf(i) >= 0);
    sm.forEach(function (q, j) { s += dot6(X2 + W2 / 2 + (j % (o.sc || 2) - ((o.sc || 2) - 1) / 2) * ss, ya + (Math.floor(j / (o.sc || 2)) - (sr - 1) / 2) * ss, r1(ss * .34), hot.indexOf(q) >= 0 ? 'b' : hot.length ? 'x' : 'c'); });
    if (o.up) s += ar(W1 + 12, ya - (two ? 11 : 0), X2 - 5, ya - (two ? 11 : 0), AMB, 2) + tx((W1 + X2 + 6) / 2, ya - (two ? 19 : 8), o.up, { z: 12, c: AMB });
    if (o.dn) s += ar(X2 - 6, ya + 11, W1 + 11, ya + 11, GRN, 2) + tx((W1 + X2 + 6) / 2, ya + 28, o.dn, { z: 12, c: GRN });
    if (o.bl) s += wr(6 + W1 / 2, y0 + H + 19, o.bl, { z: 13, c: RED, b: 1 });
    if (o.br) s += wr(o.br.length > 9 ? Math.min(X2 + W2 / 2, 294 - pXw(o.br, 13) / 2) : X2 + W2 / 2, y0 + H + 19, o.br, { z: 13, c: AMB, b: 1 });
    return p3tail(o, y0 + H + (o.bl || o.br ? (/\//.test((o.bl || '') + (o.br || '')) ? 30 : 23) : 2), s);
  };
  /* 냄비와 숟가락. o = { mix: 1 이면 소금이 고루 섞였다, set } */
  F.p6pot = function (o, v) {
    o = mg(o, v);
    var s = '', i, x, y;
    s += pa('M34 44V98q0 22 24 22H158q24 0 24 -22V44', '#f3e2b8', INK, 2) + pa('M34 60H182V98q0 22 -24 22H58q-24 0 -24 -22z', 'rgba(224,160,30,.22)', 'none', 0) + ln(34, 60, 182, 60, AMB, 1.4) + pa('M34 70h-14v14h14M182 70h14v14h-14', 'none', INK, 2);
    for (i = 0; i < 40; i++) {
      if (o.mix) { x = 45 + (i % 10) * 14 + (Math.floor(i / 10) % 2 ? 5 : 0); y = 70 + Math.floor(i / 10) * 13.5; if (y > 104 && (x < 52 || x > 170)) y -= 7; }
      else { x = 58 + (i % 20) * 5.2; y = 109 + Math.floor(i / 20) * 5.5; }
      s += ci(x, y, 2.1, RED);
    }
    s += pa('M120 60C132 22 160 14 196 26', 'none', GRY, 1.3, '4 3') + K.head(200, 27.5, .32, GRY, 6);
    s += pa('M256 50L290 20', 'none', INK, 5) + ci(236, 62, 25, fW, INK, 2) + pa('M211.5 57A25 25 0 1 0 260.5 57z', 'rgba(224,160,30,.22)', AMB, 1);
    if (o.mix) s += ci(224, 68, 2.4, RED) + ci(240, 75, 2.4, RED) + ci(250, 65, 2.4, RED);
    s += tx(108, 30, '냄비', { z: 12.5 }) + tx(236, 104, '숟가락', { z: 12.5 });
    return p3tail({ leg: [[['b', '소금']]] }, 124, s);
  };
  /* 번호가 적힌 공이 든 주머니. o = { B: [{ t: 위의 글, it: [공의 번호…], hot: [고른 공의 자리…], out: 1 이면 고른 공을 밖에 그린다, c: 한 줄에 놓는 공의 수 }…], ar: 두 주머니 사이의 글(두 줄까지), leg, note, set } */
  F.p6bag = function (o, v) {
    o = mg(o, v);
    var m = o.B.length, gap = m > 1 ? 58 : 0, w = m > 1 ? (290 - gap) / 2 : Math.min(236, 30 + 27 * (o.B[0].c || 5)), x0 = (300 - m * w - (m - 1) * gap) / 2, y0 = o.B.some(function (b) { return b.t; }) ? 24 : 2, rows = Math.max.apply(null, o.B.map(function (b) { return Math.ceil(b.it.length / (b.c || 5)); })), H = rows * 27 + 24, s = '';
    o.B.forEach(function (b, i) {
      var X = x0 + i * (w + gap), c = b.c || 5, hot = b.hot || [];
      s += pa('M' + r1(X + 16) + ' ' + (y0 + 6) + 'q6 5 0 10q-20 12 -14 ' + (H - 26) + 'q2 12 16 12h' + r1(w - 36) + 'q14 0 16 -12q6 -' + (H - 38) + ' -14 -' + (H - 26) + 'q-6 -5 0 -10z', '#f1e3c2', GRY, 1.4) + ln(X + 15, y0 + 11, X + w - 15, y0 + 11, AMB, 2);
      if (b.t) s += tx(X + w / 2, 14, b.t, { z: 12.5 });
      b.it.forEach(function (t, j) { var L = b.it.length, row = Math.floor(j / c), k = Math.min(c, L - row * c), x = X + w / 2 + (j % c - (k - 1) / 2) * 27, y = y0 + 32 + row * 27, on = hot.indexOf(j) >= 0; s += t === '' ? ci(x, y, 11, 'none', GRY, 1).replace('/>', ' stroke-dasharray="3 3"/>') : ci(x, y, 11, on ? K.fAMB : fW, on ? AMB : BLU, on ? 2.2 : 1.3) + mt(x, y + 5, t, { z: 14, b: on }); });
    });
    if (o.ar) { var a = x0 + w + 5, e = x0 + w + gap - 5, ya = y0 + H / 2 + 4; s += ar(a, ya, e, ya, AMB, 2.2); String(o.ar).split('|').forEach(function (t, k, A) { s += tx((a + e) / 2, ya - 9 - (A.length - 1 - k) * 15, t, { z: 11.5, c: AMB }); }); }
    return p3tail(o, y0 + H + 2, s);
  };
  /* 첫 번째와 두 번째에 나온 값을 가로줄과 세로줄로 놓은 표.
     o = { A: [첫 번째의 값…], B: [두 번째의 값…], lab: 칸의 글을 돌려주는 함수(i, j), on: 칸의 색 열쇠를 돌려주는 함수(i, j)('-' 이면 뽑을 수 없는 칸), ta, tb: 두 줄의 이름, cw, ch, z, leg, note, set, fn } */
  F.p6grid = function (o, v) {
    if (o.fn) o = o.fn(v || 0); o = mg(o, v);
    var A = o.A, B = o.B || A, cw = o.cw || Math.min(54, 214 / B.length), ch = o.ch || 26, x0 = (300 - cw * B.length - 56) / 2 + 56, y0 = 48, s = '', ta = o.ta || '첫 번째', i, j, V = ta.replace(/ /g, '').split('');
    s += tx(x0 + cw * B.length / 2, 14, o.tb || '두 번째', { z: 12.5, c: RED });
    V.forEach(function (q, k) { s += tx(x0 - 48, y0 + ch * A.length / 2 + (k - (V.length - 1) / 2) * 15 + 4.5, q, { z: 12.5, c: BLU }); });
    B.forEach(function (b, k) { s += rc(x0 + cw * k + 1.5, y0 - 27, cw - 3, 24, K.fRED, 'none', 0, 4) + mt(x0 + cw * (k + .5), y0 - 10, String(b), { z: 14.5, b: 1 }); });
    for (i = 0; i < A.length; i++) {
      s += rc(x0 - 36, y0 + ch * i + 1.5, 32, ch - 3, K.fBLU, 'none', 0, 4) + mt(x0 - 20, y0 + ch * (i + .5) + 5, String(A[i]), { z: 14.5, b: 1 });
      for (j = 0; j < B.length; j++) {
        var k = (o.on && o.on(i, j)) || 'x', no = k === '-', c = P3C[no ? 'x' : k], t = no ? '' : o.lab ? o.lab(i, j) : '(' + A[i] + ', ' + B[j] + ')', X = x0 + cw * j, Y = y0 + ch * i;
        s += rc(X + 1.5, Y + 1.5, cw - 3, ch - 3, no ? 'none' : c[0], no ? GRY : c[1], k === 'x' ? 0 : no ? .7 : 1.6, 4) + (no ? ln(X + cw / 2 - 5, Y + ch / 2 - 5, X + cw / 2 + 5, Y + ch / 2 + 5, GRY, 1.2) + ln(X + cw / 2 - 5, Y + ch / 2 + 5, X + cw / 2 + 5, Y + ch / 2 - 5, GRY, 1.2) : t === '' ? '' : wr(X + cw / 2, Y + ch / 2 + (/\//.test(t) ? 4.5 : 5), t, { z: o.z || 13.5, b: k !== 'x' }));
      }
    }
    return p3tail(o, y0 + ch * A.length + 1, s);
  };
  /* 표본의 값을 수직선 위의 점으로.
     o = { x: [값…], lo, hi, tk: [눈금…], m: 표본평균, ml: 그 이름, dv: 1 이면 평균에서 떨어진 정도를 화살표로, M: 모평균(점선), Ml: 그 이름, leg, note, set } */
  F.p6smp = function (o, v) {
    o = mg(o, v);
    var X = 22, W = 244, u = W / (o.hi - o.lo), n = o.x.length, top = o.dv ? 14 + n * 19 : 0, Y = top + (o.M === undefined ? 24 : 43), seen = {}, s = '', back = '', y = Y + 24;
    function xv(q) { return X + (q - o.lo) * u; }
    s += ar(X - 14, Y, X + W + 22, Y, INK, 1.4);
    (o.tk || o.x).forEach(function (q) { s += ln(xv(q), Y - 3, xv(q), Y + 3, INK, 1.1) + mt(xv(q), Y + 18, String(q).replace('-', '−'), { z: 14 }); });
    o.x.forEach(function (q) { var k = seen[q] = (seen[q] || 0) + 1; s += ci(xv(q), Y - 7 - (k - 1) * 12.5, 5.3, BLU); });
    if (o.M !== undefined) back += ln(xv(o.M), Y + 2, xv(o.M), top + 18, RED, 1.5, '4 3') + wr(xv(o.M), top + 13, o.Ml || 'm', { z: 13.5, c: RED, b: 1 });
    if (o.dv) o.x.forEach(function (q, i) {
      var yy = 12 + i * 19, d = q - o.m, a = xv(o.m), b = xv(q); back += ln(b, yy, b, Y - 8, GRY, 1, '2 3');
      s += d ? ar(a, yy, b, yy, GRN, 1.8) + mt(b + (d > 0 ? 6 : -6), yy + 5, (d > 0 ? '+' : '−') + Math.abs(d), { z: 13.5, a: d > 0 ? 's' : 'e', c: GRN, b: 1 }) : ci(a, yy, 3, GRN) + mt(a + 7, yy + 5, '0', { z: 13.5, a: 's', c: GRN, b: 1 });
    });
    if (o.m !== undefined) { if (o.dv) back += ln(xv(o.m), 6, xv(o.m), Y, AMB, 1.2, '4 3'); s += pa('M' + r1(xv(o.m)) + ' ' + (Y + 24) + 'l-7.5 12h15z', AMB, AMB, 1) + wr(xv(o.m), Y + 52, o.ml, { z: 13.5, c: AMB, b: 1 }); y = Y + 57; }
    return p3tail(o, y, s ? back + s : '');
  };
  /* 평균에서 표준편차만큼 양쪽으로 펼친 화살표를 줄마다. o = { rows: [{ n: 줄 이름, s: 표준편차, t: 화살표 위의 글, k: 색 열쇠 }…], mx: 가장 긴 표준편차, ml: 가운데의 이름, on: 보일 줄의 수, leg, note, set } */
  F.p6sds = function (o, v) {
    o = mg(o, v);
    var C = 186, R = 96, y = 22, s = '', mx0 = o.mx || Math.max.apply(null, o.rows.map(function (q) { return q.s; })), N = o.on === undefined ? o.rows.length : o.on, y0 = 6;
    o.rows.forEach(function (q, i) {
      var w = q.s / mx0 * R, c = q.k === 'x' ? GRY : D6[q.k || 'a'], fr0 = /\//.test(q.t || '');
      y += fr0 ? 22 : 6;
      if (i < N) s += wr(8, y + 5, q.n, { z: 12.5, a: 's', b: 1 }) + (w > 9 ? ar(C, y, C + w, y, c, 2.2) + ar(C, y, C - w, y, c, 2.2) : ln(C - w, y, C + w, y, c, 3)) + ln(C - w, y - 6, C - w, y + 6, c, 1.8) + ln(C + w, y - 6, C + w, y + 6, c, 1.8) + (q.t ? wr(w > 26 ? C + w / 2 : C + w + 8, w > 26 ? y - (fr0 ? 19 : 8) : y + 5, q.t, { z: 13.5, c: c, b: 1, a: w > 26 ? 'm' : 's' }) : '');
      y += 26;
    });
    return p3tail(o, y + 12, ln(C, y0, C, y - 6, RED, 1.4, '4 3') + s + wr(C, y + 9, o.ml || 'm', { z: 14, c: RED, b: 1 }));
  };
  /* 표본평균의 확률분포를 실제로 셈해서 그린 막대그래프.
     o = { pop: [[값, 확률]…](값의 간격이 같다), n: 표본의 크기, x: [가로축의 두 끝], tk: [눈금…], cv: 1 이면 평균과 분산이 같은 정규분포곡선, t: 오른쪽 위의 이름, xn, H, leg, note, set } */
  F.p6conv = function (o, v) {
    o = mg(o, v);
    var P = o.pop, d = P[1][0] - P[0][0], a0 = P[0][0], q = [1], n = o.n, i, j, k, X = 26, W = 246, H = o.H || 92, Y = 30, B = Y + H, u = W / (o.x[1] - o.x[0]), top, s = '', m = 0, e = 0, path = '', st = d / n, sd, w = Math.max(1.6, Math.min(20, st * u * .72)), out;
    P.forEach(function (r) { m += r[0] * r[1]; e += r[0] * r[0] * r[1]; }); sd = Math.sqrt((e - m * m) / n);
    for (i = 0; i < n; i++) { out = []; for (k = 0; k < q.length + P.length - 1; k++) out.push(0); for (j = 0; j < q.length; j++) for (k = 0; k < P.length; k++) out[j + k] += q[j] * P[k][1]; q = out; }
    function xv(t) { return X + (t - o.x[0]) * u; }
    top = Math.max(Math.max.apply(null, q), o.cv ? st / (sd * Math.sqrt(2 * Math.PI)) : 0);
    q.forEach(function (p, i) { var t = a0 + i * st, h = p / top * H; if (h > .3 && t > o.x[0] - 1e-9 && t < o.x[1] + 1e-9) s += rc(xv(t) - w / 2, B - h, w, h, K.fBLU, BLU, w < 4 ? .7 : 1.2, w < 5 ? 0 : 1.5); });
    if (o.cv) { for (k = 0; k <= 120; k++) { var t = o.x[0] + (o.x[1] - o.x[0]) * k / 120; path += (k ? 'L' : 'M') + r1(xv(t)) + ' ' + r1(B - st * Math.exp(-(t - m) * (t - m) / (2 * sd * sd)) / (sd * Math.sqrt(2 * Math.PI)) / top * H); } s += pa(path, 'none', RED, 2.2); }
    s = ln(xv(m), Y - 10, xv(m), B, RED, 1.3, '4 3') + s + ar(X - 10, B, 285, B, INK, 1.4) + xnm(o.xn || 'x̄', B + 4.5) + (o.t ? wr(276, 16, o.t, { a: 'e', z: 14, b: 1, c: BLU }) : '');
    o.tk.forEach(function (e) { s += ln(xv(e), B - 3, xv(e), B + 3, INK, 1.1) + mt(xv(e), B + 18, String(e), { z: 13.5, c: Math.abs(e - m) < 1e-9 ? RED : INK, b: Math.abs(e - m) < 1e-9 }); });
    return p3tail(o, B + 21, s);
  };
  /* 구간을 수직선 위에.
     o = { x: [가로축의 두 끝], rows: [{ n: 줄 이름, a, b: 두 끝, c: 가운데, la, lb, lc: 그 글, k: 색 열쇠, len: 길이의 글, half: 반쪽 길이의 글 }…], on: 보이는 줄의 수, m: 세로 점선을 그을 값, ml: 그 이름, mc: 색, xt: [[눈금, 글]…], leg, note, set } */
  F.p6ci = function (o, v) {
    o = mg(o, v);
    var X = 12, W = 276, u = W / (o.x[1] - o.x[0]), y = o.m === undefined ? 4 : 22, y0 = y, yb = y, s = '', back = '';
    function xv(q) { return X + (q - o.x[0]) * u; }
    o.rows.forEach(function (q, i0) {
      var c = q.k === 'x' ? GRY : D6[q.k || 'a'], A = xv(q.a), Bb = xv(q.b), fr0 = /\//.test((q.la || '') + (q.lb || '')), Y, s0 = s, hf = /\//.test(q.half || '');
      if (q.n) { y += i0 ? 20 : 15; s += wr(150, y, q.n, { z: 12.5 }); }
      if (q.half) { y += hf ? (/√\(/.test(q.half) ? 42 : 39) : 22; s += ar((A + Bb) / 2, y, Bb - 1, y, GRN, 1.6) + ar((A + Bb) / 2, y, A + 1, y, GRN, 1.6) + wr((3 * A + Bb) / 4, y - (hf ? 19 : 8), q.half, { z: 13, c: GRN, b: 1 }) + wr((A + 3 * Bb) / 4, y - (hf ? 19 : 8), q.half, { z: 13, c: GRN, b: 1 }); }
      y += q.half ? 15 : 20; Y = y; yb = Y + 10;
      s += ln(A, Y, Bb, Y, c, 4) + ln(A, Y - 8, A, Y + 8, c, 2.4) + ln(Bb, Y - 8, Bb, Y + 8, c, 2.4);
      if (q.c !== undefined) s += ci(xv(q.c), Y, 5, q.ck ? D6[q.ck] : AMB) + (q.lc ? wr(xv(q.c), Y + 22, q.lc, { z: 13.5, c: q.ck ? D6[q.ck] : AMB, b: 1 }) : '');
      if (q.p !== undefined) s += ci(xv(q.p), Y, 5, q.pk ? D6[q.pk] : RED) + (q.lp ? wr(xv(q.p), Y + 22, q.lp, { z: 13.5, c: q.pk ? D6[q.pk] : RED, b: 1 }) : '');
      if (q.la) s += wr(A, Y + (fr0 ? 27 : 23), q.la, { z: q.z || 13.5, c: c, b: 1 });
      if (q.lb) s += wr(Bb, Y + (fr0 ? 27 : 23), q.lb, { z: q.z || 13.5, c: c, b: 1 });
      y = Y + (q.la || q.lb ? (fr0 ? 40 : 29) : q.lc || q.lp ? 28 : 12);
      if (q.len) { y += 9; s += ar((A + Bb) / 2, y, Bb - 1, y, GRN, 1.6) + ar((A + Bb) / 2, y, A + 1, y, GRN, 1.6) + ln(A, y - 5, A, y + 5, GRN, 1.2) + ln(Bb, y - 5, Bb, y + 5, GRN, 1.2) + wr((A + Bb) / 2, y + (/\//.test(q.len) ? 25 : 18), q.len, { z: 13.5, c: GRN, b: 1 }); y += /\//.test(q.len) ? 36 : 23; }
      if (o.on !== undefined && i0 >= o.on) s = s0;
    });
    if (o.m !== undefined) back = ln(xv(o.m), y0 - 3, xv(o.m), yb, D6[o.mc || 'b'], 1.5, '4 3') + wr(xv(o.m), 14, o.ml || 'm', { z: 14, c: D6[o.mc || 'b'], b: 1 });
    if (o.xt) { y += 8; s += ar(4, y, 294, y, INK, 1.3); o.xt.forEach(function (q) { s += ln(xv(q[0]), y - 3, xv(q[0]), y + 3, INK, 1.1) + wr(xv(q[0]), y + 18, q[1], { z: 13.5, c: q[2], b: !!q[2] }); }); y += 23; }
    return p3tail(o, y, back + s);
  };
  /* 표본을 여러 번 뽑아 만든 신뢰구간들. o = { m, h: 반쪽 길이, xs: [표본평균…], on: 보일 개수, x: [가로축의 두 끝], leg, note, set } */
  F.p6many = function (o, v) {
    o = mg(o, v);
    var X = 14, W = 272, u = W / (o.x[1] - o.x[0]), n = o.xs.length, dy = o.dy || 9.6, Y = 24, s = '', N = o.on === undefined ? n : o.on;
    function xv(q) { return X + (q - o.x[0]) * u; }
    o.xs.slice(0, N).forEach(function (q, i) { var y = Y + 8 + i * dy, ok = Math.abs(q - o.m) <= o.h, c = ok ? BLU : RED, a = xv(q - o.h), b = xv(q + o.h); s += ln(a, y, b, y, c, 2) + ln(a, y - 3, a, y + 3, c, 1.5) + ln(b, y - 3, b, y + 3, c, 1.5) + ci(xv(q), y, 2.6, c); });
    var B = Y + 6 + n * dy + 4;
    return p3tail(o, B + 2, ln(xv(o.m), 19, xv(o.m), B, AMB, 1.6, '5 3') + wr(xv(o.m), 14, o.ml || 'm', { z: 14.5, c: AMB, b: 1 }) + s);
  };
  /* 작살과 그물. 물고기가 있는 자리가 모평균이다. o = { x: 던진 자리(모평균에서 떨어진 정도), net: 그물의 반쪽 너비(없으면 작살), set } */
  F.p6fish = function (o, v) {
    o = mg(o, v);
    var m = 150, xx = m + o.x, s = rc(8, 34, 284, 84, 'rgba(74,64,160,.13)', 'none', 0, 8) + pa('M8 38q12 -6 24 0t24 0t24 0t24 0t24 0t24 0t24 0t24 0t24 0t24 0t24 0t20 0', 'none', BLU, 1.4), y = 88;
    s += pa('M' + (m - 15) + ' ' + y + 'q14 -13 30 0q-16 13 -30 0z', RED, RED, 1) + pa('M' + (m - 14) + ' ' + y + 'l-10 -7v14z', RED, RED, 1) + ci(m + 8, y - 2, 1.6, '#fff');
    if (o.net) {
      var i, w = o.net; s += pa('M' + xx + ' 12L' + (xx - w) + ' 104M' + xx + ' 12L' + (xx + w) + ' 104', 'none', GRN, 1.8) + pa('M' + (xx - w) + ' 104q' + w + ' 14 ' + 2 * w + ' 0', 'none', GRN, 1.8);
      for (i = 1; i < 6; i++) s += ln(xx - w * i / 6 * 1, 12 + 92 * i / 6, xx + w * i / 6, 12 + 92 * i / 6, GRN, .8) + ln(xx, 12, xx - w + 2 * w * i / 6, 104 + 7 * Math.sin(Math.PI * i / 6), GRN, .8);
      s += tx(xx + 14, 18, '그물', { z: 12.5, c: GRN, a: 's' });
    } else s += ln(xx, 8, xx, 82, INK, 3) + pa('M' + xx + ' 100l-6 -14h12z', INK, INK, 1) + tx(xx + 10, 22, '작살', { z: 12.5, a: 's' });
    s += ar(8, 136, 294, 136, INK, 1.4) + ln(m, 131, m, 141, RED, 2) + mt(m, 155, 'm', { z: 14.5, c: RED, b: 1 }) + ln(m, 100, m, 131, RED, 1.1, '3 3');
    if (o.net) s += ln(xx - o.net, 136, xx + o.net, 136, GRN, 4.5) + ln(xx - o.net, 104, xx - o.net, 141, GRN, 1.1, '3 3') + ln(xx + o.net, 104, xx + o.net, 141, GRN, 1.1, '3 3');
    else s += ci(xx, 136, 4.5, INK) + pX(xx, 155, 'x̄', { z: 14.5, b: 1 });
    return p3tail(o, 160, s);
  };
  /* 신뢰구간의 길이 k/√n 을 n 의 함수로 그린 그래프.
     o = { k, N: 가로축의 끝, ym: 세로축의 끝, pt: [[n, n 의 글, 길이의 글, 색 열쇠]…], L: [길이의 기준, 글], from: 가로축에서 굵게 칠하기 시작할 값, leg, note, set } */
  F.p6len = function (o, v) {
    o = mg(o, v);
    var X = 46, W = 232, Y = 24, H = o.H || 104, B = Y + H, n0 = Math.pow(o.k / o.ym, 2), i, n, P = [], s = '', back = '';
    function xv(q) { return X + q / o.N * W; } function yv(q) { return B - q / o.ym * H; }
    for (i = 0; i <= 90; i++) { n = n0 + (o.N - n0) * i * i / 8100; P.push(r1(xv(n)) + ' ' + r1(yv(o.k / Math.sqrt(n)))); }
    if (o.L) back += ln(X, yv(o.L[0]), 278, yv(o.L[0]), GRN, 1.5, '5 3') + wr(X - 6, yv(o.L[0]) + 4.5, o.L[1], { z: 13.5, a: 'e', c: GRN, b: 1 });
    if (o.from) back += ln(xv(o.from), B, 278, B, GRN, 5);
    s += pa('M' + P.join('L'), 'none', RED, 2.5) + ar(X, B + 6, X, 8, INK, 1.4) + ar(X - 6, B, 285, B, INK, 1.4) + mt(292, B + 4.5, 'n', { z: 14.5 }) + tx(X + 8, 15, '신뢰구간의 길이', { a: 's', z: 12 }) + mt(X - 8, B + 15, 'O', { z: 13 });
    (o.pt || []).forEach(function (q) { var a = xv(q[0]), b = yv(o.k / Math.sqrt(q[0])), c = D6[q[3] || 'a']; if (q[2]) back += ln(X, b, a, b, GRY, 1.1, '4 3') + (o.L && Math.abs(o.L[0] - o.k / Math.sqrt(q[0])) < 1e-9 ? '' : wr(X - 6, b + 4.5, q[2], { z: 13.5, a: 'e' })); back += ln(a, b, a, B, GRY, 1.1, '4 3'); s += ci(a, b, 4.4, c) + ln(a, B - 3, a, B + 3, INK, 1.1) + wr(a, B + 18, q[1], { z: 13.5, c: c, b: 1 }); });
    return p3tail(o, B + 21, back + s);
  };

  var XB = 'X̄', xb = 'x̄', PH = 'p̂', QH = 'q̂', rt = M.rt;
  var NM = function (m, s) { return 'N(' + m + ', ' + s + '<sup>2</sup>)'; };
  var SN = fr('σ', rt('n')), S2 = 'σ<sup>2</sup>', NXB = 'N(m, ' + fr(S2, 'n') + ')', PQ = fr('pq', 'n'), PQH = fr(PH + QH, 'n');
  var mo = function (t, o) { for (var k in o || {}) t[k] = o[k]; return t; };
  /* 막대그래프: 확률은 '분자/분모' 로 적는다 */
  var BR = function (x, p, o) { return mo({ x: x, p: p.map(function (q) { q = q.split('/'); return q[0] / (q[1] || 1); }), t: p }, o); };
  /* 확률분포표: 값과 확률 한 줄 */
  var TB = function (x, p, o) { return mo({ x: x.map(String), rows: [{ n: 'P(X = x)', v: p, s: '1' }] }, o); };
  /* 평균 m, 표준편차 s 인 정규분포곡선. zs 는 눈금, sh 는 칠하는 구간인데 모두 평균에서 표준편차의 몇 배인지로 적는다. o.zr: 1 이면 표준화한 눈금도 그린다 */
  var NC = function (m, s, zs, sh, o) {
    var lb0 = function (q) { return String(Math.round(q * 1e4) / 1e4).replace('-', '−'); }, t = { x: [m - 3.4 * s, m + 3.4 * s], c: [{ m: m, s: s }], ax: [m], xt: zs.map(function (z) { return [m + z * s, lb0(m + z * s)]; }), sh: (sh || []).map(function (q) { return [m + q[0] * s, m + q[1] * s].concat(q.slice(2)); }) };
    if (o && o.zr) t.z = zs.map(function (z) { return [m + z * s, lb0(z)]; });
    return mo(t, o);
  };
  /* 표준정규분포곡선 */
  var ZC = function (zs, sh, o) { return NC(0, 1, zs, sh, mo({ xn: 'z' }, o)); };
  var ZV = function (z, p) { return NB('P(0 ≤ Z ≤ ' + z + ') = ' + p); };
  var C95 = NB('(단, P(|Z| ≤ 1.96) = 0.95)'), C99 = NB('(단, P(|Z| ≤ 2.58) = 0.99)');
  var UN = function (n, u) { return NB(n + TX('&nbsp;' + u)); };   // 단위는 곧게: 300 g
  var NO = function (t) { return TX(t + '&nbsp;'); };   // 식 앞에 오는 원문자
  var seq = function (a, b) { var r = []; for (; a <= b; a++) r.push(a); return r; };   // a 부터 b 까지의 번호
  /* 숫자 1, 3, 5 가 하나씩 적힌 공 3개에서 크기가 2 인 표본을 복원추출할 때 */
  var O3 = [1, 3, 5], G3 = function (o) { return mo({ A: O3, cw: 58, ch: 30 }, o); }, AVG = function (i, j) { return String((O3[i] + O3[j]) / 2); };
  /* 표본을 20번 뽑아 얻은 표본평균의 예. 모평균 50 에서 3.92 넘게 떨어진 것은 8번째 하나뿐이다 */
  var XS20 = [51.2, 47.6, 50.7, 52.9, 48.8, 49.5, 46.9, 54.8, 50.2, 51.9, 48.1, 53.3, 49.8, 47.2, 50.9, 52.2, 49.1, 50.4, 48.5, 51.5];
  /* 안경을 쓴 학생이 50명 중에서 20명인 모집단과, 그중에서 10명을 뽑은 세 표본(차례로 3명, 5명, 4명이 안경을 썼다) */
  var POP = { c: 10, r: 5, sc: 2, up: '추출', bl: 'p = 2/5', hot: [1, 4, 6, 9, 12, 13, 17, 20, 22, 25, 28, 31, 33, 36, 38, 40, 42, 45, 47, 49] };
  var SMP = [[3, 6, 11, 18, 22, 27, 30, 39, 44, 45], [1, 8, 14, 17, 23, 25, 32, 36, 41, 49], [2, 9, 13, 19, 21, 26, 31, 35, 42, 48]];
  var PP = NB('(단, 0 &lt; p &lt; 1, q = 1 − p)'), QQ = NB('(단, ' + QH + ' = 1 − ' + PH + ')'), PQ1 = NB(fr(9, 10) + ' × ' + fr(1, 10));
  var PT = function (n) { return NB('±' + n + TX('&nbsp;%포인트')); };   // 여론조사의 표본오차
  var P6T = [
    // ───────── 0. 모집단과 표본 ─────────
    { id: 'pop', n: '모집단과 표본', s: '전체를 다 조사하지 않고 일부를 뽑아 조사한다', ty: [], chk: [],
      gist: { f: ['p6pop', { c: 20, r: 10, sm: [13, 28, 47, 62, 85, 99, 114, 136, 151, 187], sc: 2, up: '추출' }], box: ['조사의 대상이 되는 집단 전체를 <em>모집단</em>, 모집단에서 뽑은 일부분을 <em>표본</em>이라 한다.', '표본에 포함되어 있는 대상의 개수를 <em>표본의 크기</em>라 한다.'], t: ['그림은 전구 200개에서 10개를 뽑은 것이다. 모집단은 전구 200개이고, 표본의 크기는 10 이다.'] },
      cards: [
        { k: 'hook', h: '전구의 수명을 모두 재 본다면',
          t0: ['어느 공장에서 만든 전구 200개의 수명을 알아보려고 한다. 수명은 전구가 꺼질 때까지 켜 두어야 알 수 있다.'],
          f: ['p6boxes', { sp: 13.6, leg: [[['.c', '켜 보지 않은 전구'], ['.o', '다 써 버린 전구']]], set: [{ B: [{ c: 20, r: 10, on: seq(0, 199), k: 'o' }] }, { B: [{ c: 20, r: 10, on: [13, 28, 47, 62, 85, 99, 114, 136, 151, 187], k: 'o', bk: 'c' }] }] }],
          ctl: { k: 'tabs', o: ['모두 조사', '10개만 조사'], v: 0 },
          cap: function (v) { return ['수명은 정확히 알 수 있지만 쓸 수 있는 전구가 하나도 남지 않는다', '전구 190개가 남는다'][v]; },
          t: ['대상을 모두 조사하기 어려운 때가 있다. 시간과 비용이 너무 많이 들거나, 전구의 수명처럼 조사하고 나면 물건을 쓸 수 없게 되는 때다.', '그래서 일부만 뽑아 조사하고, 그 결과로 전체를 짐작한다. 그 짐작을 얼마나 믿을 수 있는지도 확률로 따질 수 있다.'] },
        { k: 'word', h: '모집단, 표본, 표본의 크기',
          f: ['p6pop', { c: 20, r: 10, sm: [13, 28, 47, 62, 85, 99, 114, 136, 151, 187], sc: 2, up: '추출', bl: '전구 200개', br: '전구 10개' }],
          box: ['조사의 대상이 되는 집단 전체를 <em>모집단</em>이라 하고, 조사하기 위하여 모집단에서 뽑은 일부분을 <em>표본</em>이라 한다.', '모집단에서 표본을 뽑는 것을 <em>추출</em>이라 하고, 표본에 포함되어 있는 대상의 개수를 <em>표본의 크기</em>라 한다.'],
          ex: ['어느 공장에서 만든 전구 200개의 수명을 알아보려고 10개를 뽑아 조사하면', '모집단은 전구 200개, 표본은 뽑은 전구 10개이고, 표본의 크기는 10 이다.'],
          t: ['정말 알고 싶은 것은 모집단의 값이고, 실제로 볼 수 있는 것은 표본의 값이다. 이 둘을 구별하는 것이 시작이다.'] },
        { k: 'rule', h: '전수조사와 표본조사',
          f: ['p6boxes', { B: [{ c: 10, r: 6, on: seq(0, 59), t: '전수조사', d: '모두 조사한다' }, { c: 10, r: 6, on: [4, 11, 17, 26, 32, 45, 48, 53], t: '표본조사', d: '일부만 조사한다' }], leg: [[['.c', '조사한 대상']]] }],
          box: ['모집단 전체를 조사하는 것을 <em>전수조사</em>, 모집단에서 뽑은 표본을 조사하는 것을 <em>표본조사</em>라 한다.'],
          rh: ['전수조사', '표본조사'],
          rows: [['모집단의 정확한 정보를 얻는다', '모집단의 실제 값과 차이가 날 수 있다'], ['비용이 많이 들고 시간이 오래 걸린다', '비용과 시간을 줄일 수 있다'], ['조사하면 물건을 쓸 수 없게 되는 때에는 할 수 없다', '일부만 쓰므로 할 수 있다']],
          ex: ['한 학급 학생의 혈액형은 전수조사로 알아볼 수 있다.', '건전지의 수명이나 텔레비전 프로그램의 시청률은 표본조사로 알아본다.'] },
        { k: 'walk', h: '어느 조사가 더 적합할까', q: '다음은 전수조사와 표본조사 중에서 어느 것이 더 적합한가?<br>(1) 어느 회사에서 만든 건전지의 수명<br>(2) 우리 반 학생의 혈액형<br>(3) 전국 고등학생의 하루 수면 시간',
          steps: [['(1) 표본조사', '건전지를 다 쓸 때까지 재야 하므로 모두 조사하면 팔 건전지가 남지 않는다.'],
            ['(2) 전수조사', '한 반의 학생은 많지 않으므로 모두 조사하여 정확한 결과를 얻는 것이 좋다.'],
            ['(3) 표본조사', '전국의 고등학생을 모두 조사하려면 비용이 많이 들고 시간이 오래 걸린다.', ['p6boxes', { B: [{ c: 8, r: 5, on: [5, 12, 26, 31], t: '건전지의 수명', d: '표본조사' }, { c: 6, r: 5, on: seq(0, 29), t: '우리 반 혈액형', d: '전수조사', dc: RED }, { c: 11, r: 7, on: [7, 20, 36, 45, 62, 70], t: '수면 시간', d: '표본조사' }], leg: [[['.c', '조사한 대상']]] }]]], a: NB('(1) 표본조사') + ', ' + NB('(2) 전수조사') + ', ' + NB('(3) 표본조사') },
        { k: 'trap', h: '표본의 크기와 표본의 개수', q: '어느 학교의 학생 중에서 40명을 뽑아 통학 시간을 조사하고, 다시 전체 학생 중에서 40명을 뽑아 조사하였다. 이때 표본의 크기는?',
          f: ['p6boxes', { B: [{ c: 8, r: 5, on: seq(0, 39), t: '첫 번째 표본', d: '크기 40' }, { c: 8, r: 5, on: seq(0, 39), t: '두 번째 표본', d: '크기 40' }] }],
          bad: '모두 80명을 조사했으므로 표본의 크기는 80 이다.',
          good: '표본의 크기는 한 표본에 포함되어 있는 대상의 개수이므로 40 이다.',
          t: ['크기가 40 인 표본을 2개 얻은 것이다. ‘크기’는 한 표본 안의 대상을 센 수이고, ‘개수’는 표본을 몇 번 뽑았는지를 센 수이다.'] }
      ] },
    // ───────── 1. 임의추출 ─────────
    { id: 'draw', n: '임의추출', s: '모집단의 모든 대상이 같은 확률로 뽑히게 한다', ty: [], chk: [],
      gist: { f: ['p6bag', { B: [{ it: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10'], hot: [6], c: 5 }] }], box: ['모집단에 속하는 각 대상이 같은 확률로 추출되도록 하는 방법을 <em>임의추출</em>이라 한다.', '한 번 추출한 대상을 되돌려 놓은 후 다음 대상을 추출하는 것을 <em>복원추출</em>, 되돌려 놓지 않고 다음 대상을 추출하는 것을 <em>비복원추출</em>이라 한다.'], t: ['특별한 말이 없으면 임의추출은 복원추출로 생각한다.'] },
      cards: [
        { k: 'hook', h: '국은 저은 뒤에 간을 본다',
          t0: ['국의 간은 한 숟가락만 떠서 본다. 그런데 소금을 넣은 뒤 젓지 않고 위에서 뜨면 어떻게 될까?'],
          f: ['p6pot', { set: [{}, { mix: 1 }] }],
          ctl: { k: 'tabs', o: ['젓기 전', '저은 뒤'], v: 0 },
          cap: function (v) { return ['소금이 바닥에 모여 있어서 위에서 뜬 한 숟가락은 싱겁다', '고루 섞였으므로 어디에서 떠도 냄비 전체의 맛과 비슷하다'][v]; },
          t: ['한 숟가락으로 냄비 전체의 맛을 알 수 있는 것은 많이 떴기 때문이 아니라 잘 저었기 때문이다.', '표본도 마찬가지다. 모집단의 어느 한쪽에 치우치지 않게 뽑아야 표본으로 모집단을 짐작할 수 있다.'] },
        { k: 'rule', h: '임의추출',
          f: ['p6bag', { B: [{ it: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10'], hot: [6], c: 5 }] }],
          cap: '공 10개 중에서 1개를 꺼낼 때, 어느 공이든 나올 확률은 ' + fr(1, 10) + ' 이다',
          box: ['모집단에 속하는 각 대상이 같은 확률로 추출되도록 하는 방법을 <em>임의추출</em>이라 한다.'],
          ex: ['어느 학교의 학생 300명에게 1 부터 300 까지 번호를 붙이고, 번호가 하나씩 적힌 공 300개를 넣은 주머니에서 공을 꺼내어 그 번호의 학생을 뽑으면 임의추출이다.'],
          t: ['제비뽑기를 하거나, 난수표 또는 컴퓨터로 만든 난수를 이용하기도 한다. 어느 방법이든 고르는 사람의 뜻이 들어가지 않는 것이 중요하다.'] },
        { k: 'word', h: '복원추출과 비복원추출',
          t0: ['1, 2, 3, 4 의 숫자가 하나씩 적힌 공 4개가 들어 있는 주머니에서 공을 1개씩 2번 꺼낸다. 첫 번째에 3 이 적힌 공이 나왔다고 하자.'],
          f: ['p6bag', { set: [{ B: [{ t: '첫 번째', it: ['1', '2', '3', '4'], hot: [2], c: 2 }, { t: '두 번째', it: ['1', '2', '3', '4'], c: 2 }], ar: '되돌려|놓는다' }, { B: [{ t: '첫 번째', it: ['1', '2', '3', '4'], hot: [2], c: 2 }, { t: '두 번째', it: ['1', '2', '', '4'], c: 2 }], ar: '되돌려|놓지|않는다' }] }],
          ctl: { k: 'tabs', o: ['복원추출', '비복원추출'], v: 0 },
          cap: function (v) { return ['두 번째에도 공 4개 중에서 하나를 꺼낸다', '두 번째에는 남은 공 3개 중에서 하나를 꺼낸다'][v]; },
          box: ['한 번 추출한 대상을 되돌려 놓은 후 다음 대상을 추출하는 것을 <em>복원추출</em>이라 하고, 되돌려 놓지 않고 다음 대상을 추출하는 것을 <em>비복원추출</em>이라 한다.'],
          t: ['복원추출에서는 첫 번째에 무엇이 나왔든 두 번째의 확률이 달라지지 않는다. 특별한 말이 없으면 임의추출은 복원추출로 생각한다.'] },
        { k: 'see', h: '표본을 뽑는 경우의 수',
          t0: ['1, 2, 3, 4 의 숫자가 하나씩 적힌 공 4개가 들어 있는 주머니에서 크기가 2 인 표본을 추출하는 경우의 수를 세어 보자.'],
          f: ['p6grid', { A: [1, 2, 3, 4], cw: 50, z: 13, set: [{ on: function () { return 'a'; } }, { on: function (i, j) { return i === j ? '-' : 'a'; } }, { on: function (i, j) { return i < j ? 'a' : i === j ? '-' : 'x'; } }] }],
          ctl: { k: 'tabs', o: ['복원추출', '비복원추출', '동시에 추출'], v: 0 },
          cap: function (v) { return [NB('4 × 4 = 16(가지)'), NB('4 × 3 = 12(가지)'), NB(Cn(4, 2) + ' = 6(가지)')][v]; },
          t: function (v) { return [['공을 1개씩 꺼내고 꺼낸 공을 되돌려 놓으므로 같은 수가 2번 나올 수도 있다.'], ['공을 1개씩 꺼내고 꺼낸 공을 되돌려 놓지 않으므로 (1, 1) 과 같은 칸이 빠진다.'], ['공 2개를 동시에 꺼내면 순서를 생각하지 않는다. (1, 2) 와 (2, 1) 이 같은 표본이므로 1개씩 비복원추출할 때의 절반이 된다.']][v]; } },
        { k: 'walk', h: '공 6개에서 뽑을 때', q: '1 부터 6 까지의 자연수가 하나씩 적힌 공 6개가 들어 있는 주머니에서 크기가 2 인 표본을 다음과 같이 추출하는 경우의 수를 각각 구하시오.<br>' + NO('(1)') + '1개씩 복원추출<br>' + NO('(2)') + '1개씩 비복원추출<br>' + NO('(3)') + '동시에 2개를 추출',
          steps: [['(1) ' + NB('6 × 6 = 36(가지)'), '꺼낸 공을 되돌려 놓으므로 두 번째에도 6가지이다.', ['p6grid', { A: [1, 2, 3, 4, 5, 6], cw: 38, ch: 23, z: 11.5, on: function () { return 'a'; } }]],
            ['(2) ' + NB('6 × 5 = 30(가지)'), '꺼낸 공을 되돌려 놓지 않으므로 두 번째에는 5가지이다.', ['p6grid', { A: [1, 2, 3, 4, 5, 6], cw: 38, ch: 23, z: 11.5, on: function (i, j) { return i === j ? '-' : 'a'; } }]],
            ['(3) ' + NB(Cn(6, 2) + ' = ' + fr('6 × 5', '2 × 1') + ' = 15(가지)'), '순서를 생각하지 않는 조합의 수이다.', ['p6grid', { A: [1, 2, 3, 4, 5, 6], cw: 38, ch: 23, z: 11.5, on: function (i, j) { return i < j ? 'a' : i === j ? '-' : 'x'; } }]]], a: NB(NO('(1)') + '36') + ', ' + NB(NO('(2)') + '30') + ', ' + NB(NO('(3)') + '15') },
        { k: 'see', h: '모집단이 크면 되돌려 놓지 않아도 된다',
          t0: ['주머니에 든 공의 절반이 붉은 공이다. 공을 1개씩 2번 꺼내는데 첫 번째에 붉은 공이 나왔을 때, 두 번째에도 붉은 공이 나올 확률을 견주어 보자.'],
          f: ['tbl', { cn: '공의 수', cols: ['10', '100', '1000'], lw: 82, cw: 66, rows: [{ n: '복원추출', v: ['0.5000', '0.5000', '0.5000'] }, { n: '비복원추출', v: ['0.4444', '0.4949', '0.4995'], hl: 1 }] }],
          t: ['공이 10개이면 비복원추출에서 그 확률은 ' + NB(fr(4, 9)) + ' 이다. 공이 1000개이면 ' + NB(fr(499, 999) + ' 로') + ' 0.5 와 거의 같다. (표의 값은 소수점 아래 다섯째 자리에서 반올림한 것이다.)', '이처럼 모집단의 크기가 충분히 크면 한 대상을 되돌려 놓지 않아도 남은 것의 비율이 거의 그대로이므로, 비복원추출도 복원추출로 볼 수 있다.'] },
        { k: 'trap', h: '많이 뽑으면 임의추출일까', q: '어느 고등학교 전체 학생의 하루 수면 시간을 알아보려고 3학년 학생 중에서만 100명을 뽑아 조사하였다. 이 고등학교 전체 학생에서 임의추출한 표본이라 할 수 있는가?',
          f: ['p6boxes', { set: [{ B: [{ c: 6, r: 6, on: [], t: '1학년' }, { c: 6, r: 6, on: [], t: '2학년' }, { c: 6, r: 6, on: [1, 3, 6, 8, 11, 13, 16, 20, 22, 25, 28, 33], t: '3학년' }] }, { B: [{ c: 6, r: 6, on: [4, 13, 21, 33], t: '1학년' }, { c: 6, r: 6, on: [2, 17, 20, 30], t: '2학년' }, { c: 6, r: 6, on: [7, 16, 25, 34], t: '3학년' }] }], leg: [[['.c', '뽑힌 학생']]] }],
          ctl: { k: 'tabs', o: ['3학년에서만', '전체 학생에서'], v: 0 },
          bad: '100명이나 뽑았으므로 전체 학생을 잘 나타낸다.',
          good: '1, 2학년 학생이 뽑힐 확률은 0 이다. 각 학생이 같은 확률로 뽑힌 것이 아니므로 임의추출이 아니다.',
          t: ['학년에 따라 수면 시간이 다를 수 있으므로 한쪽에 치우친 결과가 나온다. 표본의 크기를 키워도 이 치우침은 없어지지 않는다.'] }
      ] },
    // ───────── 2. 모평균과 표본평균 ─────────
    { id: 'mstat', n: '모평균과 표본평균', s: '모집단의 값과 표본에서 얻은 값을 구별한다', ty: ['xbar'], chk: ['P6.xbar'],
      gist: { f: ['p6smp', { x: [2, 5, 8], lo: 0, hi: 10, tk: [0, 2, 5, 8, 10], m: 5, ml: 'x̄ = 5', dv: 1 }], box: ['모집단에서 임의추출한 크기가 n 인 표본을 ' + NB('X<sub>1</sub>, X<sub>2</sub>, …, X<sub>n</sub> 이라') + ' 할 때 ' + NB('(단, n ≥ 2)'), NB(XB + ' = ' + fr(1, 'n') + '(X<sub>1</sub> + X<sub>2</sub> + … + X<sub>n</sub>)'), J('S<sup>2</sup> =', fr(1, 'n − 1') + '{(X<sub>1</sub> − ' + XB + ')<sup>2</sup> + (X<sub>2</sub> − ' + XB + ')<sup>2</sup>', '+ … + (X<sub>n</sub> − ' + XB + ')<sup>2</sup>}'), NB('S = ' + rt('S<sup>2</sup>'))],
        t: ['표본분산은 n 이 아니라 ' + NB('n − 1 로') + ' 나눈다. 그림의 표본 2, 5, 8 에서는 ' + NB(xb + ' = 5') + ', ' + NB('s<sup>2</sup> = ' + fr('9 + 0 + 9', '3 − 1') + ' = 9') + ' 이다.'] },
      gk: { xbar: { f: ['p6smp', { x: [3, 5, 6, 10], lo: 2, hi: 11, tk: [3, 5, 6, 10], m: 6, ml: 'x̄ = 6' }], box: ['크기가 n 인 표본의 값을 모두 더하여 n 으로 나눈 것이 표본평균이다.', NB(XB + ' = ' + fr(1, 'n') + '(X<sub>1</sub> + X<sub>2</sub> + … + X<sub>n</sub>)')], t: ['표본이 3, 5, 6, 10 이면 ' + NB(xb + ' = ' + fr('3 + 5 + 6 + 10', 4) + ' = ' + fr(24, 4) + ' = 6') + ' 이다.'] } },
      cards: [
        { k: 'word', h: '모평균, 모분산, 모표준편차',
          f: ['p5bar', BR([1, 3, 5], ['1/3', '1/3', '1/3'], { lo: 0, hi: 6, ct: 3, ctt: 'm = 3' })],
          box: ['모집단에서 조사하고자 하는 특성을 나타내는 확률변수를 X 라 할 때, X 의 평균, 분산, 표준편차를 각각 <em>모평균</em>, <em>모분산</em>, <em>모표준편차</em>라 하고, 기호로 각각 ' + NB('m, ' + S2 + ', σ 와') + ' 같이 나타낸다.'],
          ex: ['1, 3, 5 의 숫자가 하나씩 적힌 공 3개를 모집단으로 하고 공에 적힌 숫자를 X 라 하면', NB('m = 1 × ' + fr(1, 3) + ' + 3 × ' + fr(1, 3) + ' + 5 × ' + fr(1, 3) + ' = 3'), J(S2 + ' = 1<sup>2</sup> × ' + fr(1, 3) + ' + 3<sup>2</sup> × ' + fr(1, 3) + ' + 5<sup>2</sup> × ' + fr(1, 3) + ' − 3<sup>2</sup> =', fr(35, 3) + ' − 9 = ' + fr(8, 3))],
          t: ['확률변수의 평균과 분산을 구하는 방법 그대로다. 앞에 ‘모’가 붙으면 모집단의 값이라는 뜻이다.'] },
        { k: 'word', h: '표본평균, 표본분산, 표본표준편차',
          f: ['p6smp', { x: [2, 5, 8], lo: 0, hi: 10, tk: [0, 2, 5, 8, 10], m: 5, ml: 'x̄ = 5', dv: 1 }],
          cap: '화살표는 표본의 값에서 표본평균을 뺀 값이다',
          box: ['모집단에서 임의추출한 크기가 n 인 표본을 ' + NB('X<sub>1</sub>, X<sub>2</sub>, …, X<sub>n</sub> 이라') + ' 할 때, 이들의 평균, 분산, 표준편차를 각각 <em>표본평균</em>, <em>표본분산</em>, <em>표본표준편차</em>라 하고, 기호로 각각 ' + NB(XB + ', S<sup>2</sup>, S 와') + ' 같이 나타낸다. ' + NB('(단, n ≥ 2)'), NB(XB + ' = ' + fr(1, 'n') + '(X<sub>1</sub> + X<sub>2</sub> + … + X<sub>n</sub>)'), J('S<sup>2</sup> =', fr(1, 'n − 1') + '{(X<sub>1</sub> − ' + XB + ')<sup>2</sup> + (X<sub>2</sub> − ' + XB + ')<sup>2</sup>', '+ … + (X<sub>n</sub> − ' + XB + ')<sup>2</sup>}'), NB('S = ' + rt('S<sup>2</sup>'))],
          ex: ['표본이 2, 5, 8 이면 표본평균, 표본분산, 표본표준편차의 값은', NB(xb + ' = ' + fr('2 + 5 + 8', 3) + ' = 5'), J('s<sup>2</sup> =', fr(1, '3 − 1') + '{(2 − 5)<sup>2</sup> + (5 − 5)<sup>2</sup> + (8 − 5)<sup>2</sup>} =', fr(18, 2) + ' = 9'), NB('s = ' + rt(9) + ' = 3')] },
        { k: 'see', h: '표본평균은 뽑을 때마다 다르다',
          t0: ['1, 3, 5 의 숫자가 하나씩 적힌 공 3개가 들어 있는 주머니에서 크기가 2 인 표본을 복원추출하는 일을 3번 하였다. 단추에는 첫 번째와 두 번째에 나온 수를 차례로 적었다.'],
          f: ['p6smp', { lo: 0, hi: 6, tk: [0, 1, 2, 3, 4, 5, 6], M: 3, Ml: 'm = 3', set: [{ x: [1, 3], m: 2, ml: 'x̄ = 2' }, { x: [5, 3], m: 4, ml: 'x̄ = 4' }, { x: [3, 3], m: 3, ml: 'x̄ = 3' }] }],
          ctl: { k: 'tabs', o: ['(1, 3)', '(5, 3)', '(3, 3)'], v: 0 },
          rh: ['기호', '뜻'],
          rows: [['m', '모평균. 모집단이 정해지면 하나로 정해지는 상수'], [XB, '표본평균. 추출한 표본에 따라 다른 값을 가질 수 있는 확률변수'], [xb, '실제로 뽑은 표본에서 얻은 ' + NB(XB + ' 의') + ' 값']],
          t: ['점선으로 나타낸 모평균은 움직이지 않는데 표본평균은 뽑을 때마다 달라진다. 그래서 표본평균은 <em>확률변수</em>이다.'] },
        { k: 'walk', h: '표본평균 구하기', q: '어느 모집단에서 임의추출한 크기가 4 인 표본이 3, 5, 6, 10 일 때, 표본평균 ' + NB(XB + ' 의') + ' 값은?',
          steps: [[NB('3 + 5 + 6 + 10 = 24'), '표본의 값을 모두 더한다.', ['p6smp', { x: [3, 5, 6, 10], lo: 2, hi: 11, tk: [3, 5, 6, 10] }]],
            [NB(xb + ' = ' + fr(24, 4) + ' = 6'), '표본의 크기 4 로 나눈다.', ['p6smp', { x: [3, 5, 6, 10], lo: 2, hi: 11, tk: [3, 5, 6, 10], m: 6, ml: 'x̄ = 6' }]]], a: '6' },
        { k: 'walk', h: '표본분산 구하기', q: '어느 모집단에서 임의추출한 크기가 5 인 표본이 2, 4, 5, 6, 8 일 때, 표본분산 ' + NB('S<sup>2</sup> 의') + ' 값은?',
          steps: [[NB(xb + ' = ' + fr('2 + 4 + 5 + 6 + 8', 5) + ' = ' + fr(25, 5) + ' = 5'), '표본평균부터 구한다.'],
            [NB('(−3)<sup>2</sup> + (−1)<sup>2</sup> + 0<sup>2</sup> + 1<sup>2</sup> + 3<sup>2</sup> = 20'), '표본의 값에서 표본평균 5 를 뺀 값을 각각 제곱하여 더한다.', ['p6smp', { x: [2, 4, 5, 6, 8], lo: 1, hi: 9, tk: [2, 4, 5, 6, 8], m: 5, ml: 'x̄ = 5', dv: 1 }]],
            [NB('s<sup>2</sup> = ' + fr(20, '5 − 1') + ' = 5'), '표본의 크기 5 에서 1 을 뺀 4 로 나눈다.']], a: '5' },
        { k: 'see', h: '왜 n − 1 로 나눌까',
          t0: ['1, 3, 5 의 숫자가 하나씩 적힌 공 3개가 들어 있는 주머니에서 크기가 2 인 표본을 복원추출하면 표본은 모두 9가지이다. 표본마다 분산을 구하여 칸에 적었다. (이 모집단의 모분산은 ' + NB(fr(8, 3) + ' 이다.') + ')'],
          f: ['p6grid', G3({ set: [{ lab: function (i, j) { return String([0, 2, 8][Math.abs(i - j)]); }, on: function () { return 'a'; } }, { lab: function (i, j) { return String([0, 1, 4][Math.abs(i - j)]); }, on: function () { return 'c'; } }] })],
          ctl: { k: 'tabs', o: ['n − 1 로 나눌 때', 'n 으로 나눌 때'], v: 0 },
          cap: function (v) { return ['9칸의 평균은 ' + NB(fr('0 × 3 + 2 × 4 + 8 × 2', 9) + ' = ' + fr(24, 9) + ' = ' + fr(8, 3)), '9칸의 평균은 ' + NB(fr('0 × 3 + 1 × 4 + 4 × 2', 9) + ' = ' + fr(12, 9) + ' = ' + fr(4, 3))][v]; },
          t: ['표본분산을 n 으로 나누어 구하면 모분산보다 작은 쪽으로 치우친다. n 대신 ' + NB('n − 1 로') + ' 나누면 이 차이를 줄일 수 있다.', '모집단이 1, 3, 5 인 이 예에서는 ' + NB('n − 1 로') + ' 나눈 표본분산의 평균이 모분산 ' + NB(fr(8, 3) + ' 과') + ' 꼭 같다.'] },
        { k: 'trap', h: '표본분산을 n 으로 나누었다', q: '어느 모집단에서 임의추출한 크기가 3 인 표본이 4, 6, 8 일 때, 표본분산 ' + NB('S<sup>2</sup> 의') + ' 값은?',
          f: ['p6smp', { x: [4, 6, 8], lo: 2, hi: 10, tk: [2, 4, 6, 8, 10], m: 6, ml: 'x̄ = 6', dv: 1 }],
          bad: NB('(−2)<sup>2</sup> + 0<sup>2</sup> + 2<sup>2</sup> = 8') + ' 을 표본의 크기 3 으로 나누면 ' + fr(8, 3) + ' 이다.',
          good: '표본분산은 ' + NB('3 − 1 = 2 로') + ' 나누므로 ' + NB(fr(8, 2) + ' = 4') + ' 이다.',
          t: ['표본평균은 n 으로 나누고, 표본분산은 ' + NB('n − 1 로') + ' 나눈다. 모분산을 구할 때와 다르다.'] }
      ] },
    // ───────── 3. 표본평균의 확률분포 ─────────
    { id: 'xdist', n: '표본평균의 확률분포', s: '표본평균도 확률변수이므로 분포가 있다', ty: ['urn'], chk: [],
      gist: { f: ['p6grid', G3({ lab: AVG, on: function (i, j) { return ['a', 'c', 'g', 'c', 'a'][i + j]; } })], box: ['크기가 n 인 표본을 임의추출할 때', '① 나올 수 있는 표본을 모두 늘어놓고 표본마다 평균을 구한다.', '② 표본평균이 같은 것끼리 모아 그 확률을 더한다.'], t: ['그림은 1, 3, 5 의 숫자가 하나씩 적힌 공 3개에서 크기가 2 인 표본을 복원추출할 때, 칸마다 두 수의 평균을 적은 것이다. ' + NB('P(' + XB + ' = 3) = ' + fr(3, 9) + ' = ' + fr(1, 3)) + ' 이다.'] },
      cards: [
        { k: 'hook', h: '나올 수 있는 표본을 모두 늘어놓으면',
          t0: ['1, 3, 5 의 숫자가 하나씩 적힌 공 3개가 들어 있는 주머니에서 크기가 2 인 표본을 복원추출한다. 첫 번째와 두 번째에 나온 수를 순서쌍으로 나타내 보자.'],
          f: ['p6grid', G3({ set: [{ on: function () { return 'a'; } }, { lab: AVG, on: function (i, j) { return ['a', 'c', 'g', 'c', 'a'][i + j]; } }] })],
          ctl: { k: 'tabs', o: ['표본', '표본평균'], v: 0 },
          cap: function (v) { return ['표본은 모두 ' + NB('3 × 3 = 9(가지)') + ' 이고, 각 표본이 나올 확률은 ' + fr(1, 9) + ' 이다', '칸마다 두 수의 평균을 적었다'][v]; },
          t: ['표본평균이 가지는 값은 1, 2, 3, 4, 5 이다. 값마다 칸의 수가 다르므로 나올 확률도 다르다.', '표본평균은 확률변수이므로 확률분포를 구할 수 있다.'] },
        { k: 'see', h: '표본평균의 확률분포를 표로 나타내기',
          t0: ['1, 3, 5 의 숫자가 하나씩 적힌 공 3개에서 크기가 2 인 표본을 복원추출할 때, 표본평균 ' + NB(XB + ' 가') + ' 가지는 값마다 칸을 세어 보자.'],
          f: ['stack', [['p6grid', G3({ set: [0, 1, 2, 3, 4].map(function (k) { return { lab: AVG, on: function (i, j) { return i + j === k ? 'c' : 'x'; } }; }) })], ['p5tab', { xn: 'X̄', x: ['1', '2', '3', '4', '5'], rows: [{ n: 'P(X̄ = x̄)', v: ['1/9', '2/9', '3/9', '2/9', '1/9'], s: '1' }], lw: 72, set: [0, 1, 2, 3, 4].map(function (k) { return { hot: [k] }; }) }]]],
          ctl: { k: 'step', min: 0, max: 4, v: 0 },
          cap: function (v) { return '표본평균이 ' + (v + 1) + ' 인 표본은 9가지 중에서 ' + [1, 2, 3, 2, 1][v] + '가지이므로 ' + NB('P(' + XB + ' = ' + (v + 1) + ') = ' + fr([1, 2, 3, 2, 1][v], 9)); },
          t: ['확률을 모두 더하면 ' + NB(fr('1 + 2 + 3 + 2 + 1', 9) + ' = 1') + ' 이다. 표본평균도 여느 확률변수와 다르지 않다.'] },
        { k: 'see', h: '모집단의 분포와 견주면',
          t0: ['1, 3, 5 의 숫자가 하나씩 적힌 공 3개에서 1개를 뽑을 때의 숫자 ' + NB('X 와') + ', 크기가 2 인 표본을 복원추출할 때의 표본평균 ' + NB(XB + ' 를') + ' 견주어 보자.'],
          f: ['p5bar', { lo: 0, hi: 6, mx: 1 / 3, ct: 3, set: [BR([1, 3, 5], ['1/3', '1/3', '1/3'], { ctt: 'E(X) = 3' }), BR([1, 2, 3, 4, 5], ['1/9', '2/9', '3/9', '2/9', '1/9'], { ctt: 'E(X̄) = 3', xn: 'x̄', yn: 'P(X̄ = x̄)' })] }],
          ctl: { k: 'tabs', o: ['X', XB], v: 0 },
          t: function (v) { return [['모평균과 모분산을 구하면', [NB('m = E(X) = 3'), J(S2 + ' = V(X) =', fr('1<sup>2</sup> + 3<sup>2</sup> + 5<sup>2</sup>', 3) + ' − 3<sup>2</sup> =', fr(35, 3) + ' − 9 = ' + fr(8, 3))], '확률이 가운데와 양 끝에 똑같이 나뉘어 있다.'], ['표본평균의 평균과 분산을 구하면', [J('E(' + XB + ') =', '1 × ' + fr(1, 9) + ' + 2 × ' + fr(2, 9) + ' + 3 × ' + fr(3, 9), '+ 4 × ' + fr(2, 9) + ' + 5 × ' + fr(1, 9) + ' = ' + fr(27, 9) + ' = 3'), J('E(' + XB + '<sup>2</sup>) =', '1<sup>2</sup> × ' + fr(1, 9) + ' + 2<sup>2</sup> × ' + fr(2, 9) + ' + 3<sup>2</sup> × ' + fr(3, 9), '+ 4<sup>2</sup> × ' + fr(2, 9) + ' + 5<sup>2</sup> × ' + fr(1, 9) + ' = ' + fr(93, 9) + ' = ' + fr(31, 3)), NB('V(' + XB + ') = ' + fr(31, 3) + ' − 3<sup>2</sup> = ' + fr(4, 3))], '평균은 모평균과 같고, 분산은 모분산 ' + NB(fr(8, 3) + ' 을') + ' 표본의 크기 2 로 나눈 것과 같다. 표본평균이 모평균 가까이에 모인다.']][v]; } },
        { k: 'see', h: '표본의 크기를 키우면',
          t0: ['1, 3, 5 의 숫자가 하나씩 적힌 공 3개에서 크기가 n 인 표본을 복원추출할 때, 표본평균 ' + NB(XB + ' 의') + ' 확률분포를 막대그래프로 나타냈다.'],
          f: ['p6conv', { pop: [[1, 1 / 3], [3, 1 / 3], [5, 1 / 3]], x: [0.4, 5.6], tk: [1, 2, 3, 4, 5], set: [{ n: 1, t: 'n = 1' }, { n: 2, t: 'n = 2' }, { n: 5, t: 'n = 5' }, { n: 10, t: 'n = 10' }] }],
          ctl: { k: 'tabs', o: ['n = 1', 'n = 2', 'n = 5', 'n = 10'], v: 0 },
          t: ['표본의 크기가 커질수록 막대가 모평균 3 가까이에 모이고, 흩어진 정도는 작아진다. 크게 뽑을수록 표본평균이 모평균에서 멀리 벗어날 확률이 작아진다는 뜻이다.', '모양도 가운데가 높고 좌우가 대칭인 종 모양에 가까워진다. (세로의 눈금은 그림마다 다르다.)'] },
        { k: 'walk', h: '표본평균이 한 값을 가질 확률', q: '모집단의 확률변수 X 의 확률분포를 표로 나타내면 다음과 같다. 이 모집단에서 크기가 2 인 표본을 임의추출하여 구한 표본평균을 ' + NB(XB + ' 라') + ' 할 때, ' + NB('P(' + XB + ' = 2) 의') + ' 값은?',
          f: ['p5tab', TB([1, 2, 3], ['1/2', '1/4', '1/4'])],
          steps: [['두 값의 합이 4 이다.', '평균이 2 이려면 합은 ' + NB('2 × 2 = 4') + ' 이어야 한다.', ['p6grid', { A: [1, 2, 3], cw: 58, ch: 30, lab: function (i, j) { return String(i + j + 2); }, on: function (i, j) { return i + j === 2 ? 'c' : 'x'; }, note: '칸에는 두 수의 합을 적었다', nc: INK }]],
            ['(1, 3), (2, 2), (3, 1)', '합이 4 인 순서쌍은 3가지이다.'],
            [J(fr(1, 2) + ' × ' + fr(1, 4) + ' + ' + fr(1, 4) + ' × ' + fr(1, 4) + ' + ' + fr(1, 4) + ' × ' + fr(1, 2) + ' =', fr(5, 16)), '첫 번째와 두 번째는 서로 독립이므로 순서쌍마다 확률을 곱하고, 그 값을 모두 더한다.', ['p6grid', { A: [1, 2, 3], cw: 58, ch: 36, lab: function (i, j) { return i + j === 2 ? ['1/8', '1/16', '1/8'][i] : ''; }, on: function (i, j) { return i + j === 2 ? 'c' : 'x'; } }]]], a: fr(5, 16) },
        { k: 'trap', h: '순서가 다른 표본을 하나로 세었다', q: '모집단의 확률변수 X 가 0, 1, 2 의 값을 가지고 그 확률이 차례로 ' + NB(fr(1, 4) + ', ' + fr(1, 2) + ', ' + fr(1, 4) + ' 이다.') + ' 이 모집단에서 크기가 2 인 표본을 임의추출할 때, 표본평균 ' + NB(XB + ' 에') + ' 대하여 ' + NB('P(' + XB + ' = ' + fr(1, 2) + ') 의') + ' 값은?',
          f: ['p6grid', { A: [0, 1, 2], cw: 58, ch: 30, on: function (i, j) { return i + j === 1 ? 'c' : 'x'; } }],
          bad: '합이 1 이려면 0 과 1 을 뽑아야 하므로 ' + NB(fr(1, 4) + ' × ' + fr(1, 2) + ' = ' + fr(1, 8)) + ' 이다.',
          good: '(0, 1) 과 (1, 0) 은 서로 다른 표본이므로 ' + NB(fr(1, 8) + ' + ' + fr(1, 8) + ' = ' + fr(1, 4)) + ' 이다.',
          t: ['첫 번째와 두 번째를 구별하여 순서쌍으로 적으면 빠뜨리지 않는다.'] }
      ] },
    // ───────── 4. 표본평균의 평균과 분산 ─────────
    { id: 'xmean', n: '표본평균의 평균, 분산, 표준편차', s: '평균은 그대로, 분산은 표본의 크기로 나눈다', ty: ['mean', 'nfind'], chk: ['P6.mean', 'P6.nfind'],
      gist: { f: ['p6sds', { rows: [{ n: '모집단', s: 2, t: 'σ', k: 'x' }, { n: '표본평균', s: 1, t: 'σ/√n', k: 'a' }] }], box: ['모평균이 m 이고 모표준편차가 σ 인 모집단에서 임의추출한 크기가 n 인 표본의 표본평균 ' + NB(XB + ' 에') + ' 대하여', NB('E(' + XB + ') = m'), NB('V(' + XB + ') = ' + fr(S2, 'n')), NB('σ(' + XB + ') = ' + SN)], t: ['그림의 화살표는 표준편차의 크기다. 그림은 ' + NB('n = 4 일') + ' 때를 그린 것으로, 표본평균의 표준편차는 모표준편차의 절반이다.'] },
      gk: { mean: { f: ['p6sds', { rows: [{ n: '모집단', s: 6, t: '6', k: 'x' }, { n: '표본평균', s: 2, t: '2', k: 'a' }], ml: '70' }], box: ['모평균이 m 이고 모표준편차가 σ 인 모집단에서 크기가 n 인 표본을 임의추출할 때', J('E(' + XB + ') = m,', 'V(' + XB + ') = ' + fr(S2, 'n') + ',', 'σ(' + XB + ') = ' + SN)], t: ['모평균이 70, 모표준편차가 6 이고 ' + NB('n = 9') + ' 이면 ' + NB('E(' + XB + ') = 70') + ', ' + NB('V(' + XB + ') = ' + fr(36, 9) + ' = 4') + ', ' + NB('σ(' + XB + ') = ' + fr(6, rt(9)) + ' = 2') + ' 이다.'] },
        nfind: { f: ['p6sds', { mx: 12, rows: [{ n: 'n = 1', s: 12, t: '12', k: 'x' }, { n: 'n = 16', s: 3, t: '3', k: 'a' }] }], box: ['모표준편차가 σ 인 모집단에서 크기가 n 인 표본을 임의추출할 때', NB('σ(' + XB + ') = ' + SN)], t: ['모표준편차가 12 이고 ' + NB('σ(' + XB + ') = 3') + ' 이면 ' + NB(fr(12, rt('n')) + ' = 3') + ' 에서 ' + NB(rt('n') + ' = 4') + ', ' + NB('n = 16') + ' 이다.'] } },
      cards: [
        { k: 'rule', h: '표본평균의 평균, 분산, 표준편차',
          f: ['p6sds', { rows: [{ n: '모집단', s: 2, t: 'σ', k: 'x' }, { n: '표본평균', s: 1, t: 'σ/√n', k: 'a' }] }],
          cap: '화살표는 표준편차의 크기다. ' + NB('n = 4 일') + ' 때를 그렸다',
          box: ['모평균이 m 이고 모표준편차가 σ 인 모집단에서 임의추출한 크기가 n 인 표본의 표본평균 ' + NB(XB + ' 에') + ' 대하여', NB('E(' + XB + ') = m'), NB('V(' + XB + ') = ' + fr(S2, 'n')), NB('σ(' + XB + ') = ' + SN)],
          ex: ['모평균이 50, 모표준편차가 8 인 모집단에서 크기가 16 인 표본을 임의추출하면', J('E(' + XB + ') = 50,', 'V(' + XB + ') = ' + fr('8<sup>2</sup>', 16) + ' = 4,', 'σ(' + XB + ') = ' + fr(8, rt(16)) + ' = 2')],
          t: ['표본평균의 평균은 모평균과 같다. 분산은 표본의 크기 ' + NB('n 으로') + ' 나누고, 표준편차는 ' + NB(rt('n') + ' 으로') + ' 나눈다.', '모집단이 어떤 분포이든 이 관계는 성립한다.'] },
        { k: 'see', h: '표본의 크기가 4배가 되면',
          t0: ['모표준편차가 8 인 모집단에서 크기가 n 인 표본을 임의추출한다. 표본평균 ' + NB(XB + ' 의') + ' 표준편차는 n 에 따라 어떻게 달라질까?'],
          f: ['p6sds', { mx: 8, rows: [{ n: 'n = 1', s: 8, t: '8', k: 'x' }, { n: 'n = 4', s: 4, t: '4', k: 'a' }, { n: 'n = 16', s: 2, t: '2', k: 'a' }, { n: 'n = 64', s: 1, t: '1', k: 'a' }], set: [{ on: 1 }, { on: 2 }, { on: 3 }, { on: 4 }] }],
          ctl: { k: 'step', min: 0, max: 3, v: 0 },
          cap: function (v) { return NB('σ(' + XB + ') = ' + fr(8, rt([1, 4, 16, 64][v])) + ' = ' + [8, 4, 2, 1][v]); },
          t: ['표본의 크기가 4배가 될 때마다 표본평균의 분산은 ' + NB(fr(1, 4) + '배') + ', 표준편차는 ' + NB(fr(1, 2) + '배가') + ' 된다.', '표본을 크게 뽑을수록 표본평균은 모평균 가까이에 모인다.'] },
        { k: 'walk', h: '평균, 분산, 표준편차 구하기', q: '모평균이 70, 모분산이 36 인 모집단에서 크기가 9 인 표본을 임의추출할 때, 표본평균 ' + NB(XB + ' 의') + ' 평균, 분산, 표준편차를 각각 구하시오.',
          steps: [[NB('E(' + XB + ') = 70'), '표본평균의 평균은 모평균과 같다.'],
            [NB('V(' + XB + ') = ' + fr(36, 9) + ' = 4'), '모분산을 표본의 크기로 나눈다. 36 은 이미 분산이므로 다시 제곱하지 않는다.'],
            [NB('σ(' + XB + ') = ' + rt(4) + ' = 2'), '모표준편차 6 을 ' + NB(rt(9) + ' = 3 으로') + ' 나눈 값과 같다.', ['p6sds', { rows: [{ n: '모집단', s: 6, t: '6', k: 'x' }, { n: '표본평균', s: 2, t: '2', k: 'a' }], ml: '70' }]]], a: '평균 70, 분산 4, 표준편차 2' },
        { k: 'walk', h: '모집단의 확률분포가 주어졌을 때', q: '모집단의 확률변수 X 의 확률분포를 표로 나타내면 다음과 같다. 이 모집단에서 크기가 8 인 표본을 임의추출할 때, 표본평균 ' + NB(XB + ' 의') + ' 표준편차는?',
          f: ['p5tab', TB([0, 2, 4], ['1/4', '1/2', '1/4'])],
          steps: [[NB('m = 0 × ' + fr(1, 4) + ' + 2 × ' + fr(1, 2) + ' + 4 × ' + fr(1, 4) + ' = 2'), '먼저 모평균을 구한다.'],
            [J(S2 + ' = 0<sup>2</sup> × ' + fr(1, 4) + ' + 2<sup>2</sup> × ' + fr(1, 2) + ' + 4<sup>2</sup> × ' + fr(1, 4) + ' − 2<sup>2</sup> =', '6 − 4 = 2'), '모분산은 제곱의 평균에서 평균의 제곱을 뺀 것이다.'],
            [NB('V(' + XB + ') = ' + fr(2, 8) + ' = ' + fr(1, 4)), '표본의 크기 8 로 나눈다.', ['p6conv', { pop: [[0, .25], [2, .5], [4, .25]], n: 8, x: [-.4, 4.4], tk: [0, 1, 2, 3, 4], t: 'n = 8' }]],
            [NB('σ(' + XB + ') = ' + rt(fr(1, 4)) + ' = ' + fr(1, 2)), '분산의 양의 제곱근이다.']], a: fr(1, 2) },
        { k: 'walk', h: '제곱의 평균 구하기', q: '모평균이 5, 모분산이 12 인 모집단에서 크기가 4 인 표본을 임의추출하여 구한 표본평균을 ' + NB(XB + ' 라') + ' 할 때, ' + NB('E(' + XB + '<sup>2</sup>) 의') + ' 값은?',
          steps: [[NB('E(' + XB + ') = 5') + ', ' + NB('V(' + XB + ') = ' + fr(12, 4) + ' = 3'), '평균은 모평균과 같고, 분산은 모분산을 표본의 크기로 나눈다.', ['p6sds', { rows: [{ n: '모집단', s: Math.sqrt(12), t: '√12', k: 'x' }, { n: '표본평균', s: Math.sqrt(3), t: '√3', k: 'a' }], ml: '5' }]],
            [NB('V(' + XB + ') = E(' + XB + '<sup>2</sup>) − {E(' + XB + ')}<sup>2</sup>'), '표본평균도 확률변수이므로 분산을 구하는 식을 그대로 쓴다.'],
            [NB('E(' + XB + '<sup>2</sup>) = 3 + 5<sup>2</sup> = 28'), '분산에 평균의 제곱을 더한다.']], a: '28' },
        { k: 'walk', h: '표본의 크기 구하기', q: '모표준편차가 12 인 모집단에서 크기가 n 인 표본을 임의추출할 때, 표본평균 ' + NB(XB + ' 의') + ' 표준편차가 1.5 이하가 되도록 하는 자연수 n 의 최솟값은?',
          steps: [[NB('σ(' + XB + ') = ' + fr(12, rt('n')) + ' ≤ 1.5'), '표본평균의 표준편차를 n 의 식으로 쓴다.'],
            [NB(rt('n') + ' ≥ 12 ÷ 1.5 = 8'), rt('n') + ' 은 양수이므로 양변에 곱해도 부등호의 방향이 바뀌지 않는다.'],
            [NB('n ≥ 64'), '양변이 모두 양수이므로 제곱해도 부등호의 방향이 바뀌지 않는다.', ['p6sds', { mx: 12, rows: [{ n: 'n = 1', s: 12, t: '12', k: 'x' }, { n: 'n = 16', s: 3, t: '3', k: 'a' }, { n: 'n = 64', s: 1.5, t: '1.5', k: 'g' }] }]]], a: '64' },
        { k: 'trap', h: '표준편차를 n 으로 나누었다', q: '모표준편차가 10 인 모집단에서 크기가 25 인 표본을 임의추출할 때, 표본평균 ' + NB(XB + ' 의') + ' 표준편차는?',
          f: ['p6sds', { mx: 10, rows: [{ n: '모집단', s: 10, t: '10', k: 'x' }, { n: '표본평균', s: 2, t: '2', k: 'a' }] }],
          bad: '표본의 크기로 나누면 ' + NB(fr(10, 25) + ' = 0.4') + ' 이다.',
          good: '표준편차는 ' + NB(rt(25) + ' = 5 로') + ' 나누므로 ' + NB(fr(10, 5) + ' = 2') + ' 이다.',
          t: ['표본의 크기 ' + NB('n 으로') + ' 나누는 것은 분산이다. 분산은 ' + NB(fr(100, 25) + ' = 4') + ' 이고, 그 양의 제곱근이 2 이다.'] }
      ] },
    // ───────── 5. 정규분포 되짚기 ─────────
    { id: 'nrev', n: '정규분포 되짚기', s: '표본평균의 확률을 구할 때 쓰는 두 가지', ty: ['sym', 'z'], chk: ['P6.sym', 'P6.z'],
      gist: { f: ['p5norm', NC(50, 10, [-1, 0, 1], [[1, 3.4, 'g']], { zr: 1 })], box: ['확률변수 X 가 정규분포 ' + NB(NM('m', 'σ') + ' 을') + ' 따를 때 (단, σ &gt; 0)', NO('①') + '정규분포곡선은 직선 x = m 에 대하여 대칭이다.', '② 확률변수 ' + NB('Z = ' + fr('X − m', 'σ') + ' 은') + ' 표준정규분포 N(0, 1) 을 따른다.'], t: ['그림은 평균이 50, 표준편차가 10 일 때다. 60 은 평균에서 표준편차만큼 오른쪽에 있으므로 ' + NB('P(X ≥ 60) = P(Z ≥ 1)') + ' 이다.'] },
      gk: { sym: { f: ['p5norm', { c: [{ m: 50, s: 10 }], x: [16, 84], ax: [50], xt: [[40, '40'], [50, 'm', RED], [60, '60']], sh: [[16, 40, 'g'], [60, 84, 'g']] }], box: ['정규분포곡선은 직선 x = m 에 대하여 대칭이므로, 평균이 m 인 정규분포를 따르는 확률변수 X 에 대하여', NB('P(X ≤ a) = P(X ≥ b) 이면'), NB('m = ' + fr('a + b', 2))], t: ['그림에서는 ' + NB('P(X ≤ 40) = P(X ≥ 60)') + ' 이므로 ' + NB('m = ' + fr('40 + 60', 2) + ' = 50') + ' 이다.'] },
        z: { f: ['p5norm', NC(60, 4, [-1, 0, 1, 2], [[-3.4, 2, 'a']], { zr: 1 })], box: ['확률변수 X 가 정규분포 ' + NB(NM('m', 'σ') + ' 을') + ' 따를 때 (단, σ &gt; 0)', NB('P(X ≤ k) = P(Z ≤ ' + fr('k − m', 'σ') + ')')], t: ['X 가 정규분포 N(60, 16) 을 따르면 표준편차는 ' + NB(rt(16) + ' = 4') + ' 이므로 ' + J('P(X ≤ 68) =', 'P(Z ≤ ' + fr('68 − 60', 4) + ') =', 'P(Z ≤ 2)') + ' 이다.'] } },
      cards: [
        { k: 'rule', h: '대칭과 표준화',
          f: ['p5norm', { set: [{ c: [{ m: 50, s: 10 }], x: [16, 84], ax: [50], xt: [[40, 'm − d'], [50, 'm', RED], [60, 'm + d']], sh: [[16, 40, 'g'], [60, 84, 'g']] }, { c: [{ m: 50, s: 10 }], x: [16, 84], ax: [50], xt: [[40, 'm − σ'], [50, 'm', RED], [60, 'm + σ']], sh: [[50, 60, 'a']], z: [[40, '−1'], [50, '0'], [60, '1']] }] }],
          ctl: { k: 'tabs', o: ['대칭', '표준화'], v: 0 },
          cap: function (v) { return ['평균에서 같은 거리에 있는 두 끝의 넓이는 서로 같다 (단, d &gt; 0)', '평균을 빼고 표준편차로 나누면 표준정규분포의 값이 된다'][v]; },
          box: ['확률변수 X 가 정규분포 ' + NB(NM('m', 'σ') + ' 을') + ' 따를 때 (단, σ &gt; 0)', NO('①') + '정규분포곡선은 직선 x = m 에 대하여 대칭이다.', '② 확률변수 ' + NB('Z = ' + fr('X − m', 'σ') + ' 은') + ' 표준정규분포 N(0, 1) 을 따른다.'],
          ex: ['X 가 정규분포 ' + NB(NM(50, 10) + ' 을') + ' 따르면', NB('P(X ≤ 40) = P(X ≥ 60)'), NB('P(X ≥ 60) = P(Z ≥ ' + fr('60 − 50', 10) + ') = P(Z ≥ 1)')],
          t: ['표본평균의 확률도 이 두 가지로 구한다.'] },
        { k: 'walk', h: '두 확률이 같을 때 평균 구하기', q: '확률변수 X 가 정규분포 N(m, 4) 를 따르고 ' + NB('P(X ≤ 27) = P(X ≥ 33) 일') + ' 때, m 의 값은?',
          steps: [['27 과 33 은 평균에서 같은 거리에 있다.', '정규분포곡선은 직선 x = m 에 대하여 대칭이고, 양 끝의 넓이가 같다.', ['p5norm', { c: [{ m: 30, s: 2 }], x: [23.2, 36.8], ax: [30], xt: [[27, '27'], [30, 'm', RED], [33, '33']], sh: [[23.2, 27, 'g'], [33, 36.8, 'g']] }]],
            [NB('m = ' + fr('27 + 33', 2) + ' = 30'), '평균은 두 값의 한가운데이다. 분산 4 는 쓰지 않아도 된다.']], a: '30' },
        { k: 'walk', h: '표준화한 값 구하기', q: '확률변수 X 가 정규분포 N(60, 16) 을 따를 때, ' + NB('P(X ≤ 66) = P(Z ≤ c) 를') + ' 만족시키는 상수 c 의 값은? ' + NB('(단, Z 는') + ' 표준정규분포를 따르는 확률변수이다.)',
          steps: [[NB('σ = ' + rt(16) + ' = 4'), '정규분포를 나타내는 기호의 둘째 자리는 분산이다.'],
            [NB('c = ' + fr('66 − 60', 4) + ' = ' + fr(3, 2)), '평균 60 을 빼고 표준편차 4 로 나눈다.', ['p5norm', NC(60, 4, [-1, 0, 1, 1.5], [[-3.4, 1.5, 'a']], { zr: 1, xt: [[56, '56'], [60, '60', RED], [66, '66']], z: [[56, '−1'], [60, '0'], [66, '3/2']] })]]], a: fr(3, 2) },
        { k: 'walk', h: '표준화해서 확률 구하기', q: '확률변수 X 가 정규분포 ' + NB(NM(50, 10) + ' 을') + ' 따를 때, ' + NB('P(40 ≤ X ≤ 70) 의') + ' 값은? ' + NB('(단, P(0 ≤ Z ≤ 1) = 0.3413,') + ' ' + NB('P(0 ≤ Z ≤ 2) = 0.4772)'),
          steps: [[J('P(40 ≤ X ≤ 70) =', 'P(' + fr('40 − 50', 10) + ' ≤ Z ≤ ' + fr('70 − 50', 10) + ') =', 'P(−1 ≤ Z ≤ 2)'), '양 끝을 모두 표준화한다.', ['p5norm', NC(50, 10, [-1, 0, 2], [[-1, 0, 'c'], [0, 2, 'a']], { zr: 1 })]],
            [NB('0.3413 + 0.4772 = 0.8185'), '0 을 끼고 있으므로 두 넓이를 더한다. 대칭이므로 ' + J('P(−1 ≤ Z ≤ 0) =', 'P(0 ≤ Z ≤ 1)') + ' 이다.']], a: '0.8185' },
        { k: 'trap', h: '분산을 표준편차로 읽었다', q: '확률변수 X 가 정규분포 N(20, 25) 를 따를 때, ' + NB('P(X ≥ 30) 의') + ' 값은? ' + NB('(단, P(0 ≤ Z ≤ 0.4) = 0.1554,') + ' ' + NB('P(0 ≤ Z ≤ 2) = 0.4772)'),
          f: ['p5norm', NC(20, 5, [-1, 0, 1, 2], [[2, 3.4, 'g']], { zr: 1 })],
          bad: NB(fr('30 − 20', 25) + ' = 0.4') + ' 이므로 ' + NB('0.5 − 0.1554 = 0.3446') + ' 이다.',
          good: '25 는 분산이므로 표준편차는 5 이다. ' + NB(fr('30 − 20', 5) + ' = 2') + ' 이므로 ' + NB('0.5 − 0.4772 = 0.0228') + ' 이다.',
          t: ['표본평균의 분포에서는 분산과 표준편차를 헷갈리기가 더 쉽다. 나누기 전에 둘 중 무엇인지 확인한다.'] }
      ] },
    // ───────── 6. 표본평균의 분포 ─────────
    { id: 'xnorm', n: '표본평균의 분포와 정규분포', s: '모집단이 정규분포를 따르면 표본평균도 따른다', ty: ['xbarp', 'diffn'], chk: ['P6.xbarp'],
      gist: { f: ['p5norm', { c: [{ m: 0, s: 2, k: 'x', t: '모집단', at: [2.6, 8, 's'] }, { m: 0, s: 1, k: 'b', t: 'X̄', at: [1.02, 14, 's'] }], x: [-6.2, 6.2], xn: '', ax: [0], xt: [[0, 'm', RED]] }], box: ['정규분포 ' + NB(NM('m', 'σ') + ' 을') + ' 따르는 모집단에서 임의추출한 크기가 n 인 표본의 표본평균 ' + NB(XB + ' 는') + ' 정규분포 ' + NB(NXB + ' 을') + ' 따른다. ' + NB('(단, σ &gt; 0)'), '표준화는 ' + NB('Z = ' + fr(XB + ' − m', SN) + ' 으로') + ' 한다.'], t: ['그림은 ' + NB('n = 4 일') + ' 때다. 표본평균의 평균은 모평균과 같고, 표준편차는 모표준편차의 ' + NB(fr(1, 2) + '배이다') + '.'] },
      cards: [
        { k: 'hook', h: '사과 한 개의 무게와 여러 개의 평균',
          t0: ['어느 과수원에서 수확한 사과의 무게는 평균이 ' + UN(300, 'g') + ', 표준편차가 ' + UN(20, 'g 인') + ' 정규분포를 따른다고 한다. 사과 n개를 임의추출하여 무게의 평균을 구하면 어떤 값이 나올까?'],
          f: ['p5norm', { x: [232, 368], ym: 1 / 5, ax: [300], xt: [[260, '260'], [280, '280'], [300, '300', RED], [320, '320'], [340, '340']], set: [{ c: [{ m: 300, s: 20, k: 'a', t: 'n = 1', at: [322, 9, 's'] }] }, { c: [{ m: 300, s: 20, k: 'x', dash: 1 }, { m: 300, s: 10, k: 'a', t: 'n = 4', at: [309, 8, 's'] }] }, { c: [{ m: 300, s: 20, k: 'x', dash: 1 }, { m: 300, s: 5, k: 'a', t: 'n = 16', at: [309.5, 14, 's'] }] }] }],
          ctl: { k: 'tabs', o: ['1개', '4개', '16개'], v: 0 },
          cap: function (v) { return ['표준편차는 ' + UN(20, 'g') + ' 이다', '표본평균의 표준편차는 ' + NB(fr(20, rt(4)) + ' = 10' + TX('&nbsp;(g)')), '표본평균의 표준편차는 ' + NB(fr(20, rt(16)) + ' = 5' + TX('&nbsp;(g)'))][v]; },
          t: ['한 개씩 재면 무거운 것도 가벼운 것도 있지만, 여러 개를 평균하면 큰 값과 작은 값이 서로 메워져 ' + UN(300, 'g') + ' 가까이에 모인다.', '곡선은 여전히 정규분포곡선이고 대칭축도 그대로다. 폭만 좁아진다.'] },
        { k: 'rule', h: '표본평균의 분포',
          f: ['p5norm', { c: [{ m: 0, s: 2, k: 'x', t: '모집단', at: [2.6, 8, 's'] }, { m: 0, s: 1, k: 'b', t: 'X̄', at: [1.02, 14, 's'] }], x: [-4.6, 4.6], xn: '', ax: [0], xt: [[0, 'm', RED]], sd: [[0, 1, 'σ/√n']] }],
          box: ['정규분포 ' + NB(NM('m', 'σ') + ' 을') + ' 따르는 모집단에서 임의추출한 크기가 n 인 표본의 표본평균 ' + NB(XB + ' 는') + ' 정규분포 ' + NB(NXB + ' 을') + ' 따른다. ' + NB('(단, σ &gt; 0)'), '모집단이 정규분포를 따르지 않을 때도 n 이 충분히 크면 ' + NB(XB + ' 는') + ' 근사적으로 정규분포 ' + NB(NXB + ' 을') + ' 따른다.'],
          ex: ['정규분포 ' + NB(NM(50, 10) + ' 을') + ' 따르는 모집단에서 크기가 25 인 표본을 임의추출하면', NB(fr('10<sup>2</sup>', 25) + ' = 4 = 2<sup>2</sup>') + ' 이므로 ' + NB(XB + ' 는') + ' 정규분포 ' + NB(NM(50, 2) + ' 을') + ' 따른다.'],
          t: ['일반적으로 ' + NB('n ≥ 30') + ' 이면 n 이 충분히 크다고 본다.'] },
        { k: 'see', h: '모집단이 정규분포가 아니어도',
          t0: ['0, 1, 2, 3 의 값을 가지고 그 확률이 차례로 ' + NB(fr(4, 8) + ', ' + fr(2, 8) + ', ' + fr(1, 8) + ', ' + fr(1, 8) + ' 인') + ' 모집단이 있다. 작은 값에 몰려 있는 이 모집단에서 크기가 n 인 표본을 임의추출할 때, 표본평균 ' + NB(XB + ' 의') + ' 분포를 보자.'],
          f: ['p6conv', { pop: [[0, .5], [1, .25], [2, .125], [3, .125]], set: [{ n: 1, x: [-.4, 3.3], tk: [0, 1, 2, 3], t: 'n = 1' }, { n: 2, x: [-.4, 3.3], tk: [0, 1, 2, 3], t: 'n = 2' }, { n: 5, x: [-.4, 3.3], tk: [0, 1, 2, 3], t: 'n = 5' }, { n: 30, x: [-.4, 3.3], tk: [0, 1, 2, 3], t: 'n = 30', cv: 1 }] }],
          ctl: { k: 'tabs', o: ['n = 1', 'n = 2', 'n = 5', 'n = 30'], v: 0 },
          cap: function (v) { return ['점선은 모평균 ' + fr(7, 8) + ' 의 자리이다', '점선은 모평균 ' + fr(7, 8) + ' 의 자리이다', '점선은 모평균 ' + fr(7, 8) + ' 의 자리이다', '붉은 곡선은 평균과 분산이 같은 정규분포곡선이다'][v]; },
          t: ['n 이 커질수록 치우친 모양이 사라지고 좌우가 대칭인 종 모양에 가까워진다. ' + NB('n = 30') + ' 이면 정규분포곡선과 거의 겹친다. (세로의 눈금은 그림마다 다르다.)', '그래서 모집단이 정규분포를 따르지 않아도 표본의 크기가 충분히 크면 표본평균의 확률은 정규분포로 구할 수 있다.'] },
        { k: 'walk', h: '표본평균의 확률 구하기', q: '정규분포 ' + NB(NM(50, 8) + ' 을') + ' 따르는 모집단에서 크기가 16 인 표본을 임의추출할 때, 표본평균 ' + NB(XB + ' 에') + ' 대하여 ' + NB('P(48 ≤ ' + XB + ' ≤ 53) 의') + ' 값은? ' + NB('(단, P(0 ≤ Z ≤ 1) = 0.3413,') + ' ' + NB('P(0 ≤ Z ≤ 1.5) = 0.4332)'),
          steps: [[NB(XB + ' 는') + ' 정규분포 ' + NB(NM(50, 2) + ' 을') + ' 따른다.', NB('σ(' + XB + ') = ' + fr(8, rt(16)) + ' = 2') + ' 이다.', ['p5norm', { c: [{ m: 50, s: 8, k: 'x', t: '모집단', at: [59, 8, 's'] }, { m: 50, s: 2, k: 'b', t: 'X̄', at: [52.6, 14, 's'] }], x: [30, 70], ax: [50], xt: [[34, '34'], [42, '42'], [50, '50', RED], [58, '58'], [66, '66']], xn: '' }]],
            [J('P(48 ≤ ' + XB + ' ≤ 53) =', 'P(' + fr('48 − 50', 2) + ' ≤ Z ≤ ' + fr('53 − 50', 2) + ') =', 'P(−1 ≤ Z ≤ 1.5)'), '모표준편차 8 이 아니라 표본평균의 표준편차 2 로 나눈다.', ['p5norm', NC(50, 2, [-1, 0, 1.5], [[-1, 0, 'c'], [0, 1.5, 'a']], { zr: 1, xn: 'x̄' })]],
            [NB('0.3413 + 0.4332 = 0.7745'), '0 을 끼고 있으므로 두 넓이를 더한다.']], a: '0.7745' },
        { k: 'walk', h: '상자에 담은 사과의 무게', q: '어느 과수원에서 수확한 사과 한 개의 무게는 평균이 ' + UN(300, 'g') + ', 표준편차가 ' + UN(20, 'g 인') + ' 정규분포를 따른다고 한다. 이 과수원에서 수확한 사과 중에서 임의추출한 16개를 한 상자에 담을 때, 사과 16개의 무게의 합이 ' + UN(4920, 'g') + ' 이상일 확률은? ' + NB('(단, P(0 ≤ Z ≤ 1.5) = 0.4332)'),
          steps: [[NB(fr(4920, 16) + ' = 307.5'), '무게의 합을 16 으로 나누면 표본평균이다. 합이 ' + UN(4920, 'g') + ' 이상인 것은 표본평균 ' + NB(XB + ' 가') + ' ' + UN(307.5, 'g') + ' 이상인 것과 같다.'],
            [NB(XB + ' 는') + ' 정규분포 ' + NB(NM(300, 5) + ' 을') + ' 따른다.', NB('σ(' + XB + ') = ' + fr(20, rt(16)) + ' = 5') + ' 이다.'],
            [J('P(' + XB + ' ≥ 307.5) =', 'P(Z ≥ ' + fr('307.5 − 300', 5) + ') =', 'P(Z ≥ 1.5)'), '표준화한다.', ['p5norm', NC(300, 5, [-1, 0, 1.5], [[1.5, 3.4, 'g']], { zr: 1, xn: 'x̄' })]],
            [NB('0.5 − 0.4332 = 0.0668'), '오른쪽 끝의 넓이다.']], a: '0.0668' },
        { k: 'walk', h: '확률이 주어지고 표본의 크기를 구할 때', q: '정규분포 ' + NB(NM('m', 10) + ' 을') + ' 따르는 모집단에서 크기가 n 인 표본을 임의추출할 때, 표본평균 ' + NB(XB + ' 에') + ' 대하여 ' + J('P(m − 2 ≤ ' + XB + ' ≤ m + 2)', '≥ 0.9544') + ' 를 만족시키는 자연수 n 의 최솟값은? ' + NB('(단, P(0 ≤ Z ≤ 2) = 0.4772)'),
          steps: [[NB(XB + ' 는') + ' 정규분포 ' + NB('N(m, ' + fr('10<sup>2</sup>', 'n') + ') 을') + ' 따른다.', '표준편차는 ' + NB(fr(10, rt('n'))) + ' 이다.'],
            [NB('P(−' + fr(rt('n'), 5) + ' ≤ Z ≤ ' + fr(rt('n'), 5) + ') ≥ 0.9544'), '표준화하면 ' + NB('2 ÷ ' + fr(10, rt('n')) + ' = ' + fr('2' + rt('n'), 10) + ' = ' + fr(rt('n'), 5)) + ' 이다. 모평균 m 은 지워진다.'],
            [NB(fr(rt('n'), 5) + ' ≥ 2'), J('P(−2 ≤ Z ≤ 2) =', '2 × 0.4772 = 0.9544') + ' 이므로 끝값이 2 이상이어야 한다.', ['p5norm', ZC([-2, 0, 2], [[-2, 2, 'a', '0.9544', 0, 2]], { ab: 26 })]],
            [NB(rt('n') + ' ≥ 10') + ', ' + NB('n ≥ 100'), '양변이 모두 양수이므로 제곱해도 부등호의 방향이 바뀌지 않는다.']], a: '100' },
        { k: 'trap', h: '모표준편차로 표준화했다', q: '정규분포 ' + NB(NM(50, 10) + ' 을') + ' 따르는 모집단에서 크기가 4 인 표본을 임의추출할 때, 표본평균 ' + NB(XB + ' 에') + ' 대하여 ' + NB('P(' + XB + ' ≥ 60) 의') + ' 값은? ' + NB('(단, P(0 ≤ Z ≤ 1) = 0.3413,') + ' ' + NB('P(0 ≤ Z ≤ 2) = 0.4772)'),
          f: ['p5norm', { c: [{ m: 50, s: 10, k: 'x', t: '모집단', at: [62, 8, 's'] }, { m: 50, s: 5, k: 'b', t: 'X̄', at: [55.4, 14, 's'] }], x: [22, 78], ax: [50], xt: [[30, '30'], [40, '40'], [50, '50', RED], [60, '60'], [70, '70']], sh: [[60, 78, 'g', '', 0, 0, 1]], xn: '' }],
          bad: NB(fr('60 − 50', 10) + ' = 1') + ' 이므로 ' + NB('0.5 − 0.3413 = 0.1587') + ' 이다.',
          good: '표본평균의 표준편차는 ' + NB(fr(10, rt(4)) + ' = 5') + ' 이다. ' + NB(fr('60 − 50', 5) + ' = 2') + ' 이므로 ' + NB('0.5 − 0.4772 = 0.0228') + ' 이다.',
          t: ['대상 하나의 확률을 구할 때는 ' + NB('σ 로') + ', 표본평균의 확률을 구할 때는 ' + NB(SN + ' 로') + ' 나눈다.'] }
      ] },
    // ───────── 7. 추정과 신뢰구간 ─────────
    { id: 'est', n: '추정과 신뢰구간', s: '모평균이 들어 있을 만한 구간을 구한다', ty: [], chk: [],
      gist: { f: ['p6ci', { x: [0, 10], rows: [{ a: 2, b: 8, c: 5, la: 'x̄ − 1.96σ/√n', lb: 'x̄ + 1.96σ/√n', lc: 'x̄' }] }], box: ['정규분포 ' + NB(NM('m', 'σ') + ' 을') + ' 따르는 모집단에서 임의추출한 크기가 n 인 표본의 표본평균 ' + NB(XB + ' 의') + ' 값이 ' + NB(xb + ' 이면') + ' 모평균 m 에 대한 신뢰도 95 % 의 신뢰구간은 ' + NB('(단, σ &gt; 0)'), J(xb + ' − 1.96' + SN + ' ≤ m', '≤ ' + xb + ' + 1.96' + SN)], t: ['신뢰도 99 % 의 신뢰구간은 1.96 대신 2.58 을 쓴다.'] },
      cards: [
        { k: 'hook', h: '작살과 그물',
          t0: ['흐린 물속에 있는 물고기의 자리를 맞혀야 한다. 작살로 한 곳을 찌르는 것과 그물을 던지는 것 중에서 어느 쪽이 나을까?'],
          f: ['p6fish', { set: [{ x: 34 }, { x: 34, net: 62 }] }],
          ctl: { k: 'tabs', o: ['작살', '그물'], v: 0 },
          cap: function (v) { return ['한 점을 꼭 맞히기는 어렵다', '넓게 던지면 물고기가 그물 안에 들어올 가능성이 커진다'][v]; },
          t: ['물고기의 자리가 모평균 m 이다. 표본평균의 값 하나로 ‘모평균은 이 값이다’라고 하면 빗나가기 쉽다. 대신 표본평균을 가운데에 두고 구간을 잡아 ‘모평균은 이 구간에 있을 것이다’라고 한다.', '그물이 넓을수록 놓칠 걱정은 줄지만, 너무 넓으면 물고기가 어디쯤 있는지 알 수 없다. 얼마나 넓게 잡을지를 확률로 정한다.'] },
        { k: 'word', h: '추정',
          f: ['p6pop', { c: 14, r: 7, sm: [9, 16, 31, 38, 52, 60, 71, 89], sc: 2, up: '추출', dn: '추정', bl: '모평균 m', br: 'x̄' }],
          box: ['표본에서 얻은 자료를 이용하여 모평균, 모표준편차와 같은 모집단의 특성을 추측하는 것을 <em>추정</em>이라 한다.'],
          ex: ['전국 고등학생 중에서 1000명을 임의추출하여 키의 평균을 구하고, 그 값으로 전국 고등학생의 키의 평균이 얼마쯤인지 추측하는 것은 추정이다.'],
          t: ['모평균은 정해져 있지만 우리가 모르는 값이고, 표본평균의 값은 우리가 구한 값이다. 아는 것으로 모르는 것을 추측한다.'] },
        { k: 'see', h: '확률이 0.95 가 되는 구간',
          t0: ['표준정규분포를 따르는 확률변수 Z 가 0 을 가운데에 둔 구간에 속할 확률이 0.95, 0.99 가 되게 하는 끝값은 얼마일까?'],
          f: ['p5norm', { c: [{ m: 0, s: 1 }], x: [-3.6, 3.6], ax: [0], ab: 26, xn: 'z', set: [{ sh: [[-1.96, 1.96, 'a', '0.95', 0, 2]], xt: [[-1.96, '−1.96', BLU], [0, '0'], [1.96, '1.96', BLU]] }, { sh: [[-2.58, 2.58, 'a', '0.99', 0, 2]], xt: [[-2.58, '−2.58', BLU], [0, '0'], [2.58, '2.58', BLU]] }] }],
          ctl: { k: 'tabs', o: ['0.95', '0.99'], v: 0 },
          cap: function (v) { return [NB('P(−1.96 ≤ Z ≤ 1.96) = 0.95'), NB('P(−2.58 ≤ Z ≤ 2.58) = 0.99')][v]; },
          t: function (v) { return [['표준정규분포표에서 ' + NB('P(0 ≤ Z ≤ 1.96) = 0.4750') + ' 이므로 ' + NB('2 × 0.4750 = 0.95') + ' 이다.'], ['표준정규분포표에서 ' + NB('P(0 ≤ Z ≤ 2.58) = 0.4951') + ' 이므로 ' + NB('2 × 0.4951 = 0.9902') + ' 이다. 소수점 아래 셋째 자리에서 반올림하면 0.99 이다. 확률을 높이려면 구간이 넓어져야 한다.']][v]; } },
        { k: 'see', h: '거리는 어느 쪽에서 재어도 같다',
          t0: ['정규분포 ' + NB(NM('m', 'σ') + ' 을') + ' 따르는 모집단에서 크기가 n 인 표본을 임의추출하면, 표본평균 ' + NB(XB + ' 가') + ' 모평균 m 에서 ' + NB('1.96' + SN) + ' 이내에 있을 확률은 0.95 이다. ' + NB('(단, σ &gt; 0)')],
          f: ['p6ci', { x: [0, 10], set: [{ rows: [{ a: 2, b: 8, c: 5, ck: 'b', lc: 'm', p: 6.7, pk: 'c', lp: 'X̄', half: '1.96σ/√n', k: 'b' }] }, { rows: [{ a: 3.7, b: 9.7, c: 6.7, ck: 'c', lc: 'X̄', p: 5, pk: 'b', lp: 'm', half: '1.96σ/√n', k: 'a' }] }] }],
          ctl: { k: 'tabs', o: ['m 을 가운데에', XB + ' 를 가운데에'], v: 0 },
          cap: function (v) { return [NB(XB + ' 가') + ' m 에서 ' + NB('1.96' + SN) + ' 이내에 있으면', 'm 도 ' + NB(XB + ' 에서') + ' ' + NB('1.96' + SN) + ' 이내에 있다'][v]; },
          t: ['집에서 학교까지의 거리와 학교에서 집까지의 거리가 같은 것과 마찬가지다. 그래서 m 을 모르더라도, 표본평균 ' + NB(XB + ' 를') + ' 가운데에 두고 같은 거리만큼 양쪽으로 벌린 구간이 m 을 포함할 확률은 0.95 이다.'] },
        { k: 'rule', h: '모평균에 대한 신뢰구간',
          t0: ['정규분포 ' + NB(NM('m', 'σ') + ' 을') + ' 따르는 모집단에서 크기가 n 인 표본을 임의추출하면 ' + NB('Z = ' + fr(XB + ' − m', SN) + ' 은') + ' 표준정규분포를 따른다. ' + NB('P(−1.96 ≤ Z ≤ 1.96) = 0.95 를') + ' m 에 대하여 정리하면 다음과 같다.', [J('P(' + XB + ' − 1.96' + SN + ' ≤ m', '≤ ' + XB + ' + 1.96' + SN + ')', '= 0.95')]],
          f: ['p6ci', { x: [0, 10], set: [{ rows: [{ a: 2.4, b: 7.6, c: 5, la: 'x̄ − 1.96σ/√n', lb: 'x̄ + 1.96σ/√n', lc: 'x̄' }] }, { rows: [{ a: 1.6, b: 8.4, c: 5, la: 'x̄ − 2.58σ/√n', lb: 'x̄ + 2.58σ/√n', lc: 'x̄' }] }] }],
          ctl: { k: 'tabs', o: ['신뢰도 95 %', '신뢰도 99 %'], v: 0 },
          box: ['정규분포 ' + NB(NM('m', 'σ') + ' 을') + ' 따르는 모집단에서 임의추출한 크기가 n 인 표본의 표본평균 ' + NB(XB + ' 의') + ' 값이 ' + NB(xb + ' 이면') + ' 모평균 m 에 대한 <em>신뢰구간</em>은 ' + NB('(단, σ &gt; 0)'), '신뢰도 95 % 일 때 ' + J(xb + ' − 1.96' + SN + ' ≤ m', '≤ ' + xb + ' + 1.96' + SN), '신뢰도 99 % 일 때 ' + J(xb + ' − 2.58' + SN + ' ≤ m', '≤ ' + xb + ' + 2.58' + SN)],
          t: ['<b>신뢰도</b> 95 % 는 표본을 여러 번 뽑아 이런 구간을 만들면 그 가운데 약 95 % 가 모평균 m 을 포함한다는 뜻이다. 그래서 이 구간을 믿을 만한 구간이라는 뜻으로 <b>신뢰구간</b>이라고 한다.', 'n 이 충분히 크면 모집단이 정규분포를 따르지 않을 때도 이 구간을 쓸 수 있다. 또 모표준편차 σ 를 모르면 표본표준편차의 값 s 를 대신 써도 된다.'] },
        { k: 'trap', h: '구간의 가운데가 모평균일까', q: '정규분포를 따르는 모집단에서 크기가 n 인 표본을 임의추출하여 구한 모평균 m 에 대한 신뢰도 95 % 의 신뢰구간이 ' + NB('40 ≤ m ≤ 50') + ' 이었다. ' + NB('m = 45 라고') + ' 할 수 있는가?',
          f: ['p6ci', { x: [37, 53], rows: [{ a: 40, b: 50, c: 45, la: '40', lb: '50', lc: 'x̄ = 45' }] }],
          bad: '구간의 한가운데가 45 이므로 ' + NB('m = 45') + ' 이다.',
          good: '45 는 표본평균의 값 ' + NB(xb + ' 이다.') + ' 모평균 m 의 값은 여전히 알 수 없다.',
          t: ['신뢰구간은 표본평균의 값을 가운데에 두고 만든다. 이 구간의 어디쯤에 m 이 있는지는 신뢰구간만 보고 알 수 없다.'] }
      ] },
    // ───────── 8. 모평균의 신뢰구간 구하기 ─────────
    { id: 'cib', n: '모평균의 신뢰구간 구하기', s: '표본평균에서 빼고 더한다', ty: ['cib', 'cicount'], chk: ['P6.cib'],
      gist: { f: ['p6ci', { x: [54, 66], rows: [{ a: 56.08, b: 63.92, c: 60, la: '56.08', lb: '63.92', lc: 'x̄ = 60', half: '3.92' }] }], box: ['정규분포 ' + NB(NM('m', 'σ') + ' 을') + ' 따르는 모집단에서 임의추출한 크기가 n 인 표본의 표본평균의 값이 ' + NB(xb + ' 일') + ' 때 ' + NB('(단, σ &gt; 0)'), NO('①') + NB(SN + ' 를') + ' 구한다.', '② 신뢰도 95 % 이면 1.96, 99 % 이면 2.58 을 곱한다.', NO('③') + NB(xb + ' 에서') + ' 빼면 아래 끝, 더하면 위 끝이다.'], t: [NB('σ = 10') + ', ' + NB('n = 25') + ', ' + NB(xb + ' = 60') + ' 이면 ' + NB('1.96 × ' + fr(10, rt(25)) + ' = 3.92') + ' 이므로 신뢰도 95 % 의 신뢰구간은 ' + NB('56.08 ≤ m ≤ 63.92') + ' 이다.'] },
      cards: [
        { k: 'see', h: '신뢰구간을 구하는 차례',
          t0: ['모표준편차가 10 인 정규분포를 따르는 모집단에서 크기가 25 인 표본을 임의추출하여 구한 표본평균이 60 이다. 모평균 m 에 대한 신뢰도 95 % 의 신뢰구간을 차례로 구해 보자.'],
          f: ['p6ci', { x: [54, 66], set: [{ rows: [{ a: 58, b: 62, c: 60, lc: 'x̄ = 60', half: '2', k: 'x' }] }, { rows: [{ a: 56.08, b: 63.92, c: 60, lc: 'x̄ = 60', half: '3.92' }] }, { rows: [{ a: 56.08, b: 63.92, c: 60, la: '56.08', lb: '63.92', lc: 'x̄ = 60', half: '3.92' }] }] }],
          ctl: { k: 'step', min: 0, max: 2, v: 0 },
          cap: function (v) { return ['표본평균의 표준편차를 구한다. ' + NB(SN + ' = ' + fr(10, rt(25)) + ' = 2'), '신뢰도 95 % 이므로 1.96 을 곱한다. ' + NB('1.96 × 2 = 3.92'), '표본평균에서 빼고 더한다. ' + NB('60 − 3.92 ≤ m ≤ 60 + 3.92')][v]; },
          t: function (v) { return [['모표준편차를 ' + NB(rt('n') + ' 으로') + ' 나눈다. 표본의 크기 25 로 나누는 것이 아니다.'], ['신뢰도가 99 % 이면 1.96 대신 2.58 을 곱한다.'], ['따라서 신뢰구간은 ' + NB('56.08 ≤ m ≤ 63.92') + ' 이다.']][v]; } },
        { k: 'walk', h: '신뢰도 95 % 의 신뢰구간', q: '모표준편차가 5 인 정규분포를 따르는 모집단에서 크기가 100 인 표본을 임의추출하여 구한 표본평균이 30 이다. 모평균 m 에 대한 신뢰도 95 % 의 신뢰구간을 구하시오. ' + C95,
          steps: [[NB(fr(5, rt(100)) + ' = 0.5'), '모표준편차 5 를 ' + NB(rt(100) + ' = 10 으로') + ' 나눈다.'],
            [NB('1.96 × 0.5 = 0.98'), '신뢰도 95 % 이므로 1.96 을 곱한다.'],
            [NB('30 − 0.98 ≤ m ≤ 30 + 0.98'), '표본평균에서 빼고 더한다.', ['p6ci', { x: [28.4, 31.6], rows: [{ a: 29.02, b: 30.98, c: 30, la: '29.02', lb: '30.98', lc: 'x̄ = 30', half: '0.98' }] }]]], a: NB('29.02 ≤ m ≤ 30.98') },
        { k: 'walk', h: '신뢰도 99 % 의 신뢰구간', q: '어느 학교 학생들의 통학 시간은 표준편차가 12분인 정규분포를 따른다고 한다. 이 학교 학생 중에서 36명을 임의추출하여 구한 통학 시간의 평균이 40분일 때, 이 학교 학생 전체의 통학 시간의 평균 m 에 대한 신뢰도 99 % 의 신뢰구간을 구하시오. ' + C99,
          steps: [[NB(fr(12, rt(36)) + ' = 2'), '모표준편차 12 를 ' + NB(rt(36) + ' = 6 으로') + ' 나눈다.'],
            [NB('2.58 × 2 = 5.16'), '신뢰도 99 % 이므로 2.58 을 곱한다.'],
            [NB('40 − 5.16 ≤ m ≤ 40 + 5.16'), '표본평균에서 빼고 더한다.', ['p6ci', { x: [32, 48], rows: [{ a: 34.84, b: 45.16, c: 40, la: '34.84', lb: '45.16', lc: 'x̄ = 40', half: '5.16' }] }]]], a: NB('34.84 ≤ m ≤ 45.16') + ' (단위: 분)' },
        { k: 'walk', h: '모표준편차를 모를 때', q: '어느 지역의 고등학생 400명을 임의추출하여 하루 스마트폰 사용 시간을 조사하였더니 평균이 180분, 표준편차가 20분이었다. 이 지역 고등학생의 하루 스마트폰 사용 시간이 정규분포를 따른다고 할 때, 하루 스마트폰 사용 시간의 평균 m 에 대한 신뢰도 95 % 의 신뢰구간을 구하시오. ' + C95,
          steps: [['σ 대신 ' + NB('s = 20 을') + ' 쓴다.', '표본의 크기 400 은 충분히 크므로 모표준편차 대신 표본표준편차를 쓸 수 있다.'],
            [NB('1.96 × ' + fr(20, rt(400)) + ' = 1.96'), NB(fr(20, 20) + ' = 1') + ' 이다.'],
            [NB('180 − 1.96 ≤ m ≤ 180 + 1.96'), '표본평균에서 빼고 더한다.', ['p6ci', { x: [176.8, 183.2], rows: [{ a: 178.04, b: 181.96, c: 180, la: '178.04', lb: '181.96', lc: 'x̄ = 180', half: '1.96' }] }]]], a: NB('178.04 ≤ m ≤ 181.96') + ' (단위: 분)' },
        { k: 'walk', h: '신뢰구간에서 거꾸로 구하기', q: '정규분포 ' + NB(NM('m', 'σ') + ' 을') + ' 따르는 모집단에서 크기가 36 인 표본을 임의추출하여 구한 모평균 m 에 대한 신뢰도 95 % 의 신뢰구간이 ' + NB('76.08 ≤ m ≤ 83.92') + ' 일 때, 양수 σ 의 값은? ' + C95,
          steps: [[NB(xb + ' = ' + fr('76.08 + 83.92', 2) + ' = 80'), '표본평균은 신뢰구간의 한가운데이다.', ['p6ci', { x: [73, 87], rows: [{ a: 76.08, b: 83.92, c: 80, la: '76.08', lb: '83.92', lc: 'x̄ = 80', half: '3.92' }] }]],
            [NB('1.96 × ' + fr('σ', rt(36)) + ' = 83.92 − 80 = 3.92'), '가운데에서 끝까지의 길이다.'],
            [NB(fr('σ', 6) + ' = 2') + ', ' + NB('σ = 12'), NB('3.92 = 1.96 × 2') + ' 이므로 양변을 1.96 으로 나눈다.']], a: '12' },
        { k: 'walk', h: '신뢰도를 바꾸어 구하기', q: '정규분포를 따르는 모집단에서 크기가 n 인 표본을 임의추출하여 구한 모평균 m 에 대한 신뢰도 95 % 의 신뢰구간이 ' + NB('56.08 ≤ m ≤ 63.92') + ' 이다. 같은 표본을 이용하여 구한 모평균 m 에 대한 신뢰도 99 % 의 신뢰구간에 속하는 자연수의 개수는? ' + NB('(단, P(|Z| ≤ 1.96) = 0.95,') + ' ' + NB('P(|Z| ≤ 2.58) = 0.99)'),
          steps: [[NB(xb + ' = ' + fr('56.08 + 63.92', 2) + ' = 60') + ', ' + NB('1.96 × ' + SN + ' = 3.92'), '가운데가 표본평균이고, 가운데에서 끝까지가 ' + NB('1.96' + SN + ' 이다.')],
            [NB(SN + ' = 2'), '양변을 1.96 으로 나눈다. 같은 표본이므로 이 값은 신뢰도가 달라져도 그대로다.'],
            [NB('60 − 2.58 × 2 ≤ m ≤ 60 + 2.58 × 2'), '신뢰도 99 % 이므로 2.58 을 곱한다.', ['p6ci', { x: [52, 68], rows: [{ n: '신뢰도 95 %', a: 56.08, b: 63.92, c: 60, la: '56.08', lb: '63.92', k: 'x' }, { n: '신뢰도 99 %', a: 54.84, b: 65.16, c: 60, la: '54.84', lb: '65.16', lc: '60' }] }]],
            [NB('54.84 ≤ m ≤ 65.16'), '이 구간에 속하는 자연수는 55, 56, 57, …, 65 이다.']], a: '11' },
        { k: 'trap', h: '표본의 크기로 나누었다', q: '모표준편차가 10 인 정규분포를 따르는 모집단에서 크기가 25 인 표본을 임의추출하여 구한 표본평균이 40 이다. 모평균 m 에 대한 신뢰도 95 % 의 신뢰구간은? ' + C95,
          f: ['p6ci', { x: [34, 46], rows: [{ a: 36.08, b: 43.92, c: 40, la: '36.08', lb: '43.92', lc: 'x̄ = 40', half: '3.92' }] }],
          bad: NB('1.96 × ' + fr(10, 25) + ' = 0.784') + ' 이므로 ' + NB('39.216 ≤ m ≤ 40.784') + ' 이다.',
          good: NB('1.96 × ' + fr(10, rt(25)) + ' = 3.92') + ' 이므로 ' + NB('36.08 ≤ m ≤ 43.92') + ' 이다.',
          t: ['곱해야 하는 것은 표본평균의 <em>표준편차</em>이므로 ' + NB(rt('n') + ' 으로') + ' 나눈다. ' + NB('n 으로') + ' 나누면 구간이 실제보다 훨씬 좁아진다.'] }
      ] },
    // ───────── 9. 신뢰도의 뜻 ─────────
    { id: 'cmean', n: '신뢰도 95 %의 뜻', s: '표본을 여러 번 뽑아 구간을 만든다고 생각한다', ty: [], chk: [],
      gist: { f: ['p6many', { m: 50, h: 3.92, xs: XS20, x: [40.5, 59.5], leg: [[['a', 'm 을 포함하는 구간'], ['b', '포함하지 않는 구간']]] }], box: ['모평균 m 에 대한 신뢰도 95 % 의 신뢰구간이란, 크기가 n 인 표본을 여러 번 임의추출하여 신뢰구간을 만드는 일을 반복할 때, 구한 신뢰구간 중에서 약 95 % 가 모평균 m 을 포함한다는 뜻이다.'], t: ['그림은 표본을 20번 뽑아 만든 신뢰구간의 한 예이다. 20개 중에서 19개가 m 을 포함한다.'] },
      cards: [
        { k: 'see', h: '표본을 여러 번 뽑으면',
          t0: ['정규분포 ' + NB(NM(50, 10) + ' 을') + ' 따르는 모집단에서 크기가 25 인 표본을 임의추출하여 모평균에 대한 신뢰도 95 % 의 신뢰구간을 만드는 일을 되풀이했다. 가로로 그은 선 하나가 신뢰구간 하나이다.'],
          f: ['p6many', { m: 50, h: 3.92, xs: XS20, x: [40.5, 59.5], ml: 'm = 50', leg: [[['a', 'm 을 포함하는 구간'], ['b', '포함하지 않는 구간']]], set: [{ on: 5 }, { on: 10 }, { on: 20 }] }],
          ctl: { k: 'tabs', o: ['5번', '10번', '20번'], v: 0 },
          cap: function (v) { return ['5개가 모두 m 을 포함한다', '10개 중에서 9개가 m 을 포함한다', '20개 중에서 19개가 m 을 포함한다'][v]; },
          t: ['표본이 달라지면 표본평균이 달라지므로 구간의 자리도 달라진다. 구간의 길이는 모두 같다. 대부분은 m 을 포함하지만 가끔 빗나가는 것도 있다.', '(예로 든 그림이다. 실제로 뽑으면 빗나가는 개수는 그때그때 조금씩 다르다.)'] },
        { k: 'word', h: '신뢰도 95 % 의 뜻',
          f: ['p6boxes', { sp: 13.6, B: [{ c: 20, r: 5, on: [17, 38, 52, 71, 96], k: 'b', bk: 'a' }], leg: [[['.a', 'm 을 포함하는 구간'], ['.b', '포함하지 않는 구간']]] }],
          cap: '신뢰구간을 100개 만들 때, 점 하나가 신뢰구간 하나이다',
          box: ['모평균 m 에 대한 신뢰도 95 % 의 신뢰구간이란, 크기가 n 인 표본을 여러 번 임의추출하여 신뢰구간을 만드는 일을 반복할 때, 구한 신뢰구간 중에서 약 95 % 가 모평균 m 을 포함한다는 뜻이다.'],
          ex: ['크기가 n 인 표본을 1000번 임의추출하여 신뢰도 95 % 의 신뢰구간을 1000개 만들면, 그중에서 약 950개가 모평균을 포함한다.'],
          t: ['신뢰도는 구간을 만드는 <em>방법</em>이 얼마나 잘 맞는지를 나타낸다. ‘이 일기 예보는 100번 중에서 약 95번 맞는다’라고 말하는 것과 비슷하다.'] },
        { k: 'see', h: '움직이는 것은 구간이다',
          t0: ['정규분포 ' + NB(NM(50, 10) + ' 을') + ' 따르는 모집단에서 크기가 25 인 표본을 임의추출한다. 표본평균의 값 ' + NB(xb + ' 를') + ' 바꾸어 가며 신뢰도 95 % 의 신뢰구간이 ' + NB('m = 50 을') + ' 포함하는지 보자.'],
          f: function (v) { var x = 50 + v, ok = Math.abs(v) <= 3.92; return ['p6ci', { x: [38, 62], m: 50, ml: 'm = 50', mc: 'c', rows: [{ a: x - 3.92, b: x + 3.92, c: x, ck: ok ? 'a' : 'b', la: (x - 3.92).toFixed(2), lb: (x + 3.92).toFixed(2), k: ok ? 'a' : 'b' }] }]; },
          ctl: { k: 'slide', min: -6, max: 6, step: 1, v: 0, name: '표본평균 바꾸기', lab: function (v) { return NB(xb + ' = ' + (50 + v)); } },
          cap: function (v) { return Math.abs(v) <= 3.92 ? '이 신뢰구간은 모평균 50 을 포함한다' : '이 신뢰구간은 모평균 50 을 포함하지 않는다'; },
          t: ['모평균 m 은 상수이므로 움직이지 않는다. 표본을 새로 뽑을 때마다 움직이는 것은 구간이다.', '표본평균의 값이 m 에서 ' + NB('1.96 × ' + fr(10, rt(25)) + ' = 3.92') + ' 이내에 있을 때만 구간이 m 을 포함한다. 그럴 확률이 0.95 이다.'] },
        { k: 'trap', h: '이미 구한 구간 하나', q: '정규분포를 따르는 모집단에서 표본을 임의추출하여 모평균 m 에 대한 신뢰도 95 % 의 신뢰구간을 구하였더니 ' + NB('46.08 ≤ m ≤ 53.92') + ' 였다. 이 구간에 m 이 속할 확률은 0.95 인가?',
          f: ['p6ci', { x: [40, 60], rows: [{ a: 46.08, b: 53.92, c: 50, la: '46.08', lb: '53.92', lc: 'x̄ = 50' }] }],
          bad: '신뢰도가 95 % 이므로 ' + NB('P(46.08 ≤ m ≤ 53.92) = 0.95') + ' 이다.',
          good: 'm 은 상수이므로 이미 구한 이 구간에 m 은 속하거나 속하지 않거나 둘 중 하나이다.',
          t: ['0.95 는 표본을 뽑기 전에, 표본에 따라 달라지는 다음 구간이 m 을 포함할 확률이다. ' + NB('(단, σ &gt; 0)'), [J(XB + ' − 1.96' + SN + ' ≤ m', '≤ ' + XB + ' + 1.96' + SN)], '표본을 뽑아 수로 정해진 구간에는 확률을 붙이지 않는다.'] }
      ] },
    // ───────── 10. 신뢰구간의 길이 ─────────
    { id: 'clen', n: '신뢰구간의 길이', s: '신뢰도와 표본의 크기가 길이를 정한다', ty: ['ci', 'nsize'], chk: ['P6.ci', 'P6.nsize'],
      gist: { f: ['p6ci', { x: [0, 10], rows: [{ a: 2, b: 8, c: 5, lc: 'x̄', len: '2 × 1.96σ/√n' }] }], box: ['정규분포 ' + NB(NM('m', 'σ') + ' 을') + ' 따르는 모집단에서 임의추출한 크기가 n 인 표본으로 모평균을 추정할 때, 신뢰구간의 길이는 ' + NB('(단, σ &gt; 0)'), '신뢰도 95 % 이면 ' + NB('2 × 1.96' + SN), '신뢰도 99 % 이면 ' + NB('2 × 2.58' + SN)], t: ['신뢰도를 높이면 길어지고, 표본의 크기를 크게 하면 짧아진다. 길이를 절반으로 줄이려면 표본의 크기를 4배로 해야 한다.'] },
      gk: { ci: { f: ['p6ci', { x: [0, 10], rows: [{ a: 2, b: 8, c: 5, la: 'a', lb: 'b', len: 'b − a' }] }], box: ['정규분포 ' + NB(NM('m', 'σ') + ' 을') + ' 따르는 모집단에서 임의추출한 크기가 n 인 표본으로 모평균을 추정할 때, 신뢰구간의 길이는 ' + NB('(단, σ &gt; 0)'), '신뢰도 95 % 이면 ' + NB('2 × 1.96' + SN), '신뢰도 99 % 이면 ' + NB('2 × 2.58' + SN)], t: ['신뢰구간이 ' + NB('a ≤ m ≤ b 일') + ' 때 길이는 ' + NB('b − a') + ' 이다. ' + NB('σ = 14') + ', ' + NB('n = 49') + ' 이고 신뢰도가 95 % 이면 ' + NB('2 × 1.96 × ' + fr(14, rt(49)) + ' = 7.84') + ' 이다.'] },
        nsize: { f: ['p6len', { k: 78.4, N: 900, ym: 12.5, L: [3.92, '3.92'], from: 400, pt: [[400, '400', '3.92']] }], box: ['정규분포 ' + NB(NM('m', 'σ') + ' 을') + ' 따르는 모집단에서 임의추출한 크기가 n 인 표본으로 모평균을 신뢰도 95 % 로 추정할 때, 신뢰구간의 길이가 L 이하이려면 ' + NB('(단, σ &gt; 0, L &gt; 0)'), NB('2 × 1.96' + SN + ' ≤ L')], t: ['이 부등식을 ' + NB(rt('n') + ' 에') + ' 대하여 풀고 양변을 제곱한다. ' + NB('σ = 20') + ', ' + NB('L = 3.92') + ' 이면 ' + NB(fr(20, rt('n')) + ' ≤ 1') + ' 에서 ' + NB(rt('n') + ' ≥ 20') + ', ' + NB('n ≥ 400') + ' 이다.'] } },
      cards: [
        { k: 'rule', h: '신뢰구간의 길이',
          t0: ['표본평균에서 왼쪽과 오른쪽으로 같은 거리만큼 벌린 구간이므로, 길이는 한쪽 거리의 2배이다.'],
          f: ['p6ci', { x: [0, 10], set: [{ rows: [{ a: 2.4, b: 7.6, c: 5, lc: 'x̄', half: '1.96σ/√n', len: '2 × 1.96σ/√n' }] }, { rows: [{ a: 1.6, b: 8.4, c: 5, lc: 'x̄', half: '2.58σ/√n', len: '2 × 2.58σ/√n' }] }] }],
          ctl: { k: 'tabs', o: ['신뢰도 95 %', '신뢰도 99 %'], v: 0 },
          box: ['정규분포 ' + NB(NM('m', 'σ') + ' 을') + ' 따르는 모집단에서 임의추출한 크기가 n 인 표본으로 모평균을 추정할 때, 신뢰구간의 길이는 ' + NB('(단, σ &gt; 0)'), '신뢰도 95 % 이면 ' + NB('2 × 1.96' + SN), '신뢰도 99 % 이면 ' + NB('2 × 2.58' + SN)],
          ex: [NB('σ = 10') + ', ' + NB('n = 100') + ' 이고 신뢰도가 95 % 이면 신뢰구간의 길이는', NB('2 × 1.96 × ' + fr(10, rt(100)) + ' = 3.92')],
          t: ['신뢰구간이 ' + NB('a ≤ m ≤ b 일') + ' 때 길이는 ' + NB('b − a') + ' 이다.'] },
        { k: 'see', h: '신뢰도를 높이면 길어진다',
          t0: ['정규분포 ' + NB(NM('m', 10) + ' 을') + ' 따르는 모집단에서 크기가 100 인 표본을 임의추출하여 구한 표본평균이 50 이다. 같은 표본으로 신뢰도만 바꾸어 신뢰구간을 구해 보자.'],
          f: ['p6ci', { x: [45.5, 54.5], rows: [{ n: '신뢰도 95 %', a: 48.04, b: 51.96, c: 50, la: '48.04', lb: '51.96', len: '3.92' }, { n: '신뢰도 99 %', a: 47.42, b: 52.58, c: 50, la: '47.42', lb: '52.58', len: '5.16', k: 'b' }] }],
          rh: ['신뢰도', '신뢰구간의 길이'], rows: [['95 %', NB('2 × 1.96 × ' + fr(10, rt(100)) + ' = 3.92')], ['99 %', NB('2 × 2.58 × ' + fr(10, rt(100)) + ' = 5.16')]],
          t: ['같은 표본이면 ' + NB(SN + ' 는') + ' 그대로이고, 곱하는 수만 1.96 에서 2.58 로 커진다. 그물을 넓게 던질수록 물고기를 놓칠 걱정이 줄어드는 것과 같다. 더 믿을 만하게 말하려면 구간을 넓게 잡아야 한다.'] },
        { k: 'see', h: '표본의 크기를 크게 하면 짧아진다',
          t0: ['정규분포 ' + NB(NM('m', 10) + ' 을') + ' 따르는 모집단에서 표본을 임의추출하여 구한 표본평균이 50 이라고 하자. 신뢰도 95 % 를 그대로 두고 표본의 크기를 4배씩 늘려 보자.'],
          f: ['p6ci', { x: [44, 56], rows: [{ n: 'n = 25', a: 46.08, b: 53.92, c: 50, len: '7.84' }, { n: 'n = 100', a: 48.04, b: 51.96, c: 50, len: '3.92' }, { n: 'n = 400', a: 49.02, b: 50.98, c: 50, len: '1.96' }], set: [{ on: 1 }, { on: 2 }, { on: 3 }] }],
          ctl: { k: 'step', min: 0, max: 2, v: 0 },
          cap: function (v) { return [NB('2 × 1.96 × ' + fr(10, rt(25)) + ' = 7.84'), NB('2 × 1.96 × ' + fr(10, rt(100)) + ' = 3.92'), NB('2 × 1.96 × ' + fr(10, rt(400)) + ' = 1.96')][v]; },
          t: ['n 이 4배가 되면 ' + NB(rt('n') + ' 은') + ' 2배가 되므로 길이는 ' + NB(fr(1, 2) + '배가') + ' 된다. 신뢰도를 낮추지 않고 구간을 좁히려면 표본의 크기를 크게 해야 한다.'] },
        { k: 'see', h: '표본평균은 길이와 관계가 없다',
          t0: ['정규분포 ' + NB(NM('m', 10) + ' 을') + ' 따르는 모집단에서 크기가 100 인 표본을 임의추출한다. 표본평균의 값에 따라 신뢰도 95 % 의 신뢰구간이 어떻게 달라지는지 보자.'],
          f: function (v) { var c = 50 + 2 * v; return ['p6ci', { x: [40, 60], rows: [{ a: c - 1.96, b: c + 1.96, c: c, la: (c - 1.96).toFixed(2), lb: (c + 1.96).toFixed(2), z: 12.5, len: '3.92' }] }]; },
          ctl: { k: 'slide', min: -3, max: 3, step: 1, v: 0, name: '표본평균 바꾸기', lab: function (v) { return NB(xb + ' = ' + (50 + 2 * v)); } },
          cap: '자리는 옮겨 가지만 길이는 3.92 그대로이다',
          t: ['길이를 나타내는 식 ' + NB('2 × 1.96' + SN) + ' 에는 ' + NB(xb + ' 가') + ' 없다. 그래서 표본평균을 몰라도 신뢰구간의 길이는 구할 수 있다.'] },
        { k: 'walk', h: '신뢰구간의 길이 구하기', q: '모표준편차가 14 인 정규분포를 따르는 모집단에서 크기가 49 인 표본을 임의추출하여 구한 모평균 m 에 대한 신뢰도 95 % 의 신뢰구간이 ' + NB('a ≤ m ≤ b 일') + ' 때, ' + NB('b − a 의') + ' 값은? ' + C95,
          steps: [[NB('b − a = 2 × 1.96 × ' + fr(14, rt(49))), NB('b − a 는') + ' 신뢰구간의 길이다. 표본평균이 주어지지 않아도 된다.', ['p6ci', { x: [0, 10], rows: [{ a: 2, b: 8, c: 5, la: 'a', lb: 'b', len: 'b − a' }] }]],
            [NB(fr(14, rt(49)) + ' = 2'), NB(rt(49) + ' = 7') + ' 이다.'],
            [NB('2 × 1.96 × 2 = 7.84'), '세 수를 곱한다.']], a: '7.84' },
        { k: 'walk', h: '길이가 주어지고 표본의 크기를 구할 때', q: '모표준편차가 20 인 정규분포를 따르는 모집단에서 크기가 n 인 표본을 임의추출하여 모평균을 신뢰도 95 % 로 추정할 때, 신뢰구간의 길이가 3.92 이하가 되도록 하는 자연수 n 의 최솟값은? ' + C95,
          steps: [[NB('2 × 1.96 × ' + fr(20, rt('n')) + ' ≤ 3.92'), '신뢰구간의 길이가 3.92 이하라는 것을 부등식으로 나타낸다.', ['p6len', { k: 78.4, N: 900, ym: 12.5, L: [3.92, '3.92'], pt: [[100, '100', '7.84']] }]],
            [NB(fr(20, rt('n')) + ' ≤ 1'), NB('2 × 1.96 = 3.92') + ' 이므로 양변을 3.92 로 나눈다.'],
            [NB(rt('n') + ' ≥ 20') + ', ' + NB('n ≥ 400'), '양변에 양수 ' + NB(rt('n') + ' 을') + ' 곱한 뒤, 양변이 모두 양수이므로 제곱한다.', ['p6len', { k: 78.4, N: 900, ym: 12.5, L: [3.92, '3.92'], from: 400, pt: [[100, '100', '7.84'], [400, '400', '3.92', 'g']] }]]], a: '400' },
        { k: 'walk', h: '길이를 절반으로 줄이려면', q: '정규분포를 따르는 모집단에서 크기가 100 인 표본을 임의추출하여 모평균에 대한 신뢰도 95 % 의 신뢰구간을 구하였다. 신뢰도는 그대로 두고 신뢰구간의 길이를 ' + NB(fr(1, 2) + '배로') + ' 줄이려고 할 때, 필요한 표본의 크기는?',
          steps: [['길이는 ' + NB('2 × 1.96' + SN) + ' 이다.', '모표준편차 σ 와 신뢰도가 그대로이므로 길이는 ' + NB(rt('n') + ' 에만') + ' 달려 있다.', ['p6ci', { x: [0, 10], rows: [{ n: 'n = 100', a: 1, b: 9, c: 5, len: '처음 길이' }] }]],
            [NB(rt('n') + ' = 2 × ' + rt(100) + ' = 20'), '분모인 ' + NB(rt('n') + ' 이') + ' 2배가 되어야 길이가 ' + NB(fr(1, 2) + '배가') + ' 된다.'],
            [NB('n = 400'), '표본의 크기는 4배가 되어야 한다.', ['p6ci', { x: [0, 10], rows: [{ n: 'n = 100', a: 1, b: 9, c: 5, len: '처음 길이' }, { n: 'n = 400', a: 3, b: 7, c: 5, len: '절반' }] }]]], a: '400' },
        { k: 'trap', h: '표본을 2배로 하면 절반이 될까', q: '정규분포를 따르는 모집단에서 표본을 임의추출하여 신뢰도 95 % 로 모평균을 추정한다. 표본의 크기를 2배로 하면 신뢰구간의 길이는 몇 배가 되는가?',
          f: ['p6len', { k: 39.2, N: 480, ym: 6.6, pt: [[100, '100', '3.92'], [200, '200', '2.77', 'b'], [400, '400', '1.96', 'g']] }],
          cap: '모표준편차가 10 일 때의 그래프이다. 2.77 은 소수점 아래 셋째 자리에서 반올림한 값이다',
          bad: '표본의 크기가 2배이므로 길이는 ' + NB(fr(1, 2) + '배가') + ' 된다.',
          good: NB(rt('n') + ' 이') + ' ' + NB(rt(2) + '배가') + ' 되므로 길이는 ' + NB(fr(1, rt(2)) + '배가') + ' 된다.',
          t: ['길이는 n 이 아니라 ' + NB(rt('n') + ' 에') + ' 반비례한다. 그래프에서 n 이 100 에서 200 이 되어도 길이는 절반까지 줄지 않고, 400 이 되어야 절반이 된다.'] }
      ] },
    // ───────── 11. 모비율과 표본비율 ─────────
    { id: 'prop', n: '모비율과 표본비율', s: '전체에서의 비율과 뽑은 것에서의 비율', ty: ['phat1'], chk: ['P6.phat1'],
      gist: { f: ['p6pop', mo({ sm: SMP[0], br: 'p̂ = 3/10' }, POP)], box: ['모집단에서 어떤 특성을 갖는 대상의 비율을 모비율이라 하고 p 로 나타낸다.', '모집단에서 임의추출한 표본에서 그 특성을 갖는 대상의 비율을 표본비율이라 하고 ' + NB(PH + ' 으로') + ' 나타낸다.', '크기가 n 인 표본에서 그 특성을 갖는 대상이 추출된 횟수를 X 라 하면 ' + NB(PH + ' = ' + fr('X', 'n'))], t: ['붉은 점이 그 특성을 갖는 대상이다. 모집단 50명 중에서 20명, 표본 10명 중에서 3명이다.'] },
      cards: [
        { k: 'word', h: '모비율과 표본비율',
          t0: ['어느 동아리의 학생 50명 중에서 안경을 쓴 학생은 20명이다. 이 중에서 10명을 임의추출하였더니 3명이 안경을 쓰고 있었다.'],
          f: ['p6pop', mo({ sm: SMP[0], br: 'p̂ = 3/10', leg: [[['.b', '안경을 쓴 학생'], ['.x', '쓰지 않은 학생']]] }, POP)],
          box: ['모집단에서 어떤 특성을 갖는 대상의 비율을 그 특성에 대한 <em>모비율</em>이라 하고, 기호 p 로 나타낸다.', '모집단에서 임의추출한 표본에서 어떤 특성을 갖는 대상의 비율을 그 특성에 대한 <em>표본비율</em>이라 하고, 기호 ' + NB(PH + ' 으로') + ' 나타낸다.'],
          ex: ['모집단이 동아리의 학생 50명이고 특성이 ‘안경을 썼다’일 때, 모비율은 ' + NB('p = ' + fr(20, 50) + ' = ' + fr(2, 5)) + ' 이고 표본비율은 ' + NB(PH + ' = ' + fr(3, 10)) + ' 이다.'],
          t: [NB(PH + ' 은') + ' ‘피 햇’이라고 읽는다. p 위에 모자를 씌운 모양이다.'] },
        { k: 'see', h: '표본비율은 표본마다 다르다',
          t0: ['50명 중에서 20명이 안경을 쓴 동아리에서 10명을 임의추출하는 일을 3번 하였다.'],
          f: ['p6pop', mo({ leg: [[['.b', '안경을 쓴 학생'], ['.x', '쓰지 않은 학생']]], set: [{ sm: SMP[0], br: 'p̂ = 3/10' }, { sm: SMP[1], br: 'p̂ = 5/10' }, { sm: SMP[2], br: 'p̂ = 4/10' }] }, POP)],
          ctl: { k: 'tabs', o: ['첫째 표본', '둘째 표본', '셋째 표본'], v: 0 },
          cap: function (v) { return '표본 10명 중에서 ' + [3, 5, 4][v] + '명이 안경을 썼다'; },
          t: ['모비율 ' + NB('p = ' + fr(2, 5) + ' 는') + ' 변하지 않는 값이지만, 표본비율 ' + NB(PH + ' 은') + ' 어떤 표본이 뽑히는지에 따라 달라지는 확률변수이다. 모평균 m 과 표본평균 ' + NB(XB + ' 의') + ' 관계와 같다.'] },
        { k: 'rule', h: '표본비율을 식으로 나타내기',
          f: ['p6boxes', { sp: 13, B: [{ c: 20, r: 5, on: seq(0, 34), k: 'b', bk: 'x' }], leg: [[['.b', '특성을 갖는 대상'], ['.x', '갖지 않는 대상']]] }],
          cap: '크기가 100 인 표본이다. 붉은 점은 35개이다',
          box: ['모집단에서 임의추출한 크기가 n 인 표본에서 어떤 특성을 갖는 대상이 추출된 횟수를 확률변수 X 라 할 때, 표본비율 ' + NB(PH + ' 은'), NB(PH + ' = ' + fr('X', 'n'))],
          ex: ['그림에서 ' + NB('n = 100') + ', ' + NB('X = 35') + ' 이므로 ' + NB(PH + ' = ' + fr(35, 100) + ' = 0.35') + ' 이다.'],
          t: ['표본의 크기 n 은 분모에, 특성을 갖는 대상의 개수는 분자에 쓴다. 비율이므로 ' + NB(PH + ' 의') + ' 값은 0 이상 1 이하이다.'] },
        { k: 'walk', h: '표본비율 구하기', q: '어느 지역의 주민 중에서 200명을 임의추출하여 조사하였더니 140명이 공원을 새로 만드는 것에 찬성하였다. 이때 공원을 새로 만드는 것에 찬성하는 주민의 표본비율 ' + NB(PH + ' 의') + ' 값은?',
          steps: [[NB('n = 200') + ', ' + NB('X = 140'), '표본의 크기는 200 이고, 그중 찬성한 주민은 140명이다.', ['p6boxes', { sp: 13, B: [{ c: 20, r: 10, on: seq(0, 139), k: 'b', bk: 'x' }], leg: [[['.b', '찬성한 주민'], ['.x', '그 밖의 주민']]] }]],
            [NB(PH + ' = ' + fr(140, 200) + ' = ' + fr(7, 10)), '찬성한 사람의 수를 표본의 크기로 나눈다.']], a: fr(7, 10) },
        { k: 'trap', h: '모비율과 표본비율을 섞어 썼다', q: '어느 도시 고등학생의 60 % 가 버스로 통학한다고 한다. 이 도시의 고등학생 중에서 200명을 임의추출하였더니 130명이 버스로 통학하고 있었다. 버스로 통학하는 학생의 표본비율 ' + NB(PH + ' 의') + ' 값은?',
          f: ['p6boxes', { w: 134, B: [{ c: 10, r: 10, on: seq(0, 59), k: 'b', bk: 'x', t: '모집단', d: 'p = 0.6', dc: K.RED }, { c: 10, r: 10, on: seq(0, 64), k: 'c', bk: 'x', t: '표본', d: 'p̂ = 0.65', dc: K.AMB }] }],
          cap: '점 하나가 전체의 1 % 를 나타낸다',
          bad: '60 % 라고 하였으므로 ' + NB(PH + ' = 0.6') + ' 이다.',
          good: '뽑은 200명 중에서 130명이므로 ' + NB(PH + ' = ' + fr(130, 200) + ' = 0.65') + ' 이다.',
          t: ['0.6 은 이 도시의 고등학생 전체에서의 비율이므로 모비율 p 이다. 표본비율은 뽑은 표본만 보고 구한다.'] }
      ] },
    // ───────── 12. 표본비율의 분포 ─────────
    { id: 'pdist', n: '표본비율의 분포', s: '평균은 p, 분산은 pq를 n으로 나눈 값', ty: ['phat'], chk: ['P6.phat'],
      gist: { f: ['p5norm', { c: [{ m: 0, s: 1 }], x: [-3.6, 3.6], ax: [0], xt: [[0, 'p', K.RED]], xn: 'p̂', sd: [[0, 1, 'σ(p̂)']] }], box: ['모비율이 p 인 모집단에서 임의추출한 크기가 n 인 표본의 표본비율 ' + NB(PH + ' 에') + ' 대하여 ' + PP, J('E(' + PH + ') = p,', 'V(' + PH + ') = ' + PQ + ',', 'σ(' + PH + ') = ' + rt(PQ)), 'n 이 충분히 크면 ' + NB(PH + ' 은') + ' 근사적으로 정규분포 ' + NB('N(p, ' + PQ + ') 을') + ' 따른다.'], t: [NB('p = 0.2') + ', ' + NB('n = 100') + ' 이면 평균은 0.2, 분산은 ' + NB(fr('0.2 × 0.8', 100) + ' = 0.0016') + ', 표준편차는 0.04 이다.'] },
      cards: [
        { k: 'see', h: '횟수를 표본의 크기로 나누면',
          t0: ['어떤 특성에 대한 모비율이 0.2 인 모집단에서 크기가 100 인 표본을 임의추출할 때, 그 특성을 갖는 대상이 추출된 횟수를 X 라 하면 X 는 이항분포 ' + NB('B(100, 0.2) 를') + ' 따른다. 표본비율은 ' + NB(PH + ' = ' + fr('X', 100)) + ' 이다.'],
          f: ['p5bin', { n: 100, p: .2, x: [7, 33], ct: 1, set: [{ tl: [[12, '12'], [16, '16'], [20, '20', K.RED], [24, '24'], [28, '28']], xn: 'x' }, { tl: [[12, '0.12'], [16, '0.16'], [20, '0.2', K.RED], [24, '0.24'], [28, '0.28']], xn: 'p̂' }] }],
          ctl: { k: 'tabs', o: ['횟수 X', '표본비율 ' + PH], v: 0 },
          cap: function (v) { return ['X 의 평균은 ' + NB('100 × 0.2 = 20') + ' 이다', NB(PH + ' 의') + ' 평균은 ' + NB(fr(20, 100) + ' = 0.2') + ' 이고, 이것은 모비율과 같다'][v]; },
          t: ['막대의 모양은 그대로이고 가로축의 눈금만 ' + NB(fr(1, 100) + '배가') + ' 된다. 그래서 표본비율의 분포는 이항분포에서 바로 얻을 수 있다.'] },
        { k: 'rule', h: '표본비율의 평균, 분산, 표준편차',
          t0: ['어떤 특성에 대한 모비율이 p 인 모집단에서 크기가 n 인 표본을 임의추출하면, 그 특성을 갖는 대상이 추출된 횟수 X 는 이항분포 ' + NB('B(n, p) 를') + ' 따르므로 ' + NB('E(X) = np') + ', ' + NB('V(X) = npq') + ' 이다. ' + NB(PH + ' = ' + fr('X', 'n') + ' 이므로') + ' 다음과 같다.', [NB('E(' + PH + ') = ' + fr(1, 'n') + 'E(X) = ' + fr(1, 'n') + ' × np = p'), J('V(' + PH + ') = ' + fr(1, 'n<sup>2</sup>') + 'V(X) =', fr(1, 'n<sup>2</sup>') + ' × npq = ' + PQ)]],
          f: ['p5norm', { c: [{ m: 0, s: 1 }], x: [-3.6, 3.6], ax: [0], xt: [[0, 'p', K.RED]], xn: 'p̂', sd: [[0, 1, 'σ(p̂)']] }],
          box: ['모비율이 p 인 모집단에서 임의추출한 크기가 n 인 표본의 표본비율 ' + NB(PH + ' 에') + ' 대하여 ' + PP, NB('E(' + PH + ') = p'), NB('V(' + PH + ') = ' + PQ), NB('σ(' + PH + ') = ' + rt(PQ))],
          ex: ['모비율이 0.2 인 모집단에서 크기가 100 인 표본을 임의추출하면 ' + NB('q = 1 − 0.2 = 0.8') + ' 이므로', NB('E(' + PH + ') = 0.2'), NB('V(' + PH + ') = ' + fr('0.2 × 0.8', 100) + ' = 0.0016'), NB('σ(' + PH + ') = ' + rt('0.0016') + ' = 0.04')] },
        { k: 'walk', h: '표본비율의 표준편차 구하기', q: '모비율이 ' + NB(fr(9, 10) + ' 인') + ' 모집단에서 크기가 100 인 표본을 임의추출할 때, 표본비율 ' + NB(PH + ' 의') + ' 표준편차는?',
          steps: [[NB('q = 1 − ' + fr(9, 10) + ' = ' + fr(1, 10)), '그 특성을 갖지 않는 대상의 비율이다.'],
            [J('V(' + PH + ') = ' + fr(PQ1, 100) + ' =', fr(9, 100) + ' × ' + fr(1, 100) + ' = ' + fr(9, 10000)), NB('V(' + PH + ') = ' + PQ) + ' 에 넣는다.'],
            [J('σ(' + PH + ') = ' + rt(fr(9, 10000)) + ' =', fr(3, 100)), '분산의 양의 제곱근이다.', ['p5norm', { c: [{ m: .9, s: .03 }], x: [.795, 1.005], ax: [.9], xt: [[.84, '0.84'], [.87, '0.87'], [.9, '0.9', K.RED], [.93, '0.93'], [.96, '0.96']], xn: 'p̂', sd: [[.9, .93, '0.03']] }]]], a: fr(3, 100) },
        { k: 'rule', h: '표본비율과 정규분포',
          t0: ['모비율이 0.2 인 모집단에서 크기가 n 인 표본을 임의추출할 때 표본비율 ' + NB(PH + ' 의') + ' 분포를 막대로, 평균과 분산이 같은 정규분포곡선을 붉은 선으로 나타냈다.'],
          f: ['p5bin', { p: .2, cv: 1, xn: 'p̂', set: [{ n: 10, x: [0, 6], tl: [[0, '0'], [2, '0.2', K.RED], [4, '0.4'], [6, '0.6']], t: 'n = 10' }, { n: 100, x: [0, 60], tl: [[0, '0'], [20, '0.2', K.RED], [40, '0.4'], [60, '0.6']], t: 'n = 100' }] }],
          ctl: { k: 'tabs', o: ['n = 10', 'n = 100'], v: 0 },
          cap: function (v) { return [NB('np = 2 이므로') + ' n 이 충분히 크다고 할 수 없다. 막대와 곡선이 어긋난다', NB('np = 20') + ', ' + NB('nq = 80 이므로') + ' n 이 충분히 크다. 막대와 곡선이 거의 겹친다'][v]; },
          box: ['모비율이 p 인 모집단에서 임의추출한 크기가 n 인 표본의 표본비율 ' + NB(PH + ' 은') + ' n 이 충분히 크면 근사적으로 정규분포 ' + NB('N(p, ' + PQ + ') 을') + ' 따른다. ' + PP, '이때 ' + NB('Z = ' + fr(PH + ' − p', rt(PQ)) + ' 는') + ' 근사적으로 표준정규분포 ' + NB('N(0, 1) 을') + ' 따른다.'],
          t: ['일반적으로 ' + NB('np ≥ 5') + ' 이고 ' + NB('nq ≥ 5') + ' 이면 n 이 충분히 크다고 본다.'] },
        { k: 'see', h: '표본이 커지면 모비율 가까이에 모인다',
          t0: ['모비율이 0.5 인 모집단에서 크기가 n 인 표본을 임의추출할 때, 표본비율 ' + NB(PH + ' 이') + ' 근사적으로 따르는 정규분포의 곡선이다.'],
          f: ['p5norm', { x: [.13, .87], ym: 40, ax: [.5], xn: 'p̂', xt: [[.2, '0.2'], [.3, '0.3'], [.4, '0.4'], [.5, '0.5', K.RED], [.6, '0.6'], [.7, '0.7'], [.8, '0.8']], set: [{ c: [{ m: .5, s: .1, k: 'a', t: 'n = 25', at: [.6, 9, 's'] }] }, { c: [{ m: .5, s: .1, k: 'x', dash: 1 }, { m: .5, s: .05, k: 'a', t: 'n = 100', at: [.555, 9, 's'] }] }, { c: [{ m: .5, s: .1, k: 'x', dash: 1 }, { m: .5, s: .025, k: 'a', t: 'n = 400', at: [.549, 14, 's'] }] }] }],
          ctl: { k: 'tabs', o: ['n = 25', 'n = 100', 'n = 400'], v: 0 },
          cap: function (v) { return '표준편차는 ' + NB(rt(fr('0.5 × 0.5', [25, 100, 400][v])) + ' = ' + [0.1, 0.05, 0.025][v]) + ' 이다'; },
          t: ['표본의 크기가 4배가 되면 표준편차는 ' + NB(fr(1, 2) + '배가') + ' 된다. 많이 조사할수록 표본비율이 모비율 가까이에 있을 확률이 커진다.'] },
        { k: 'walk', h: '표본비율의 확률 구하기', q: '어느 도시 고등학생의 20 % 가 자전거로 통학한다고 한다. 이 도시의 고등학생 중에서 400명을 임의추출할 때, 자전거로 통학하는 학생의 비율이 0.17 이상 0.24 이하일 확률은? ' + NB('(단, P(0 ≤ Z ≤ 1.5) = 0.4332,') + ' ' + NB('P(0 ≤ Z ≤ 2) = 0.4772)'),
          steps: [[J('σ(' + PH + ') = ' + rt(fr('0.2 × 0.8', 400)) + ' =', rt('0.0004') + ' = 0.02'), '모비율이 0.2 이므로 ' + NB('q = 0.8') + ' 이다.'],
            [NB(PH + ' 은') + ' 근사적으로 정규분포 ' + NB('N(0.2, 0.02<sup>2</sup>) 을') + ' 따른다.', NB('400 × 0.2 = 80') + ', ' + NB('400 × 0.8 = 320') + ' 이 모두 5 이상이므로 400 은 충분히 크다.'],
            [J('P(0.17 ≤ ' + PH + ' ≤ 0.24) =', 'P(' + fr('0.17 − 0.2', '0.02') + ' ≤ Z ≤ ' + fr('0.24 − 0.2', '0.02') + ') =', 'P(−1.5 ≤ Z ≤ 2)'), '표본비율의 평균 0.2 를 빼고 표준편차 0.02 로 나눈다.', ['p5norm', NC(.2, .02, [-1.5, 0, 2], [[-1.5, 0, 'c'], [0, 2, 'a']], { zr: 1, xn: 'p̂' })]],
            [NB('0.4332 + 0.4772 = 0.9104'), '0 을 끼고 있으므로 두 넓이를 더한다.']], a: '0.9104' },
        { k: 'walk', h: '인원수로 물을 때', q: '어느 지역 주민의 50 % 가 도서관을 이용한다고 한다. 이 지역 주민 중에서 100명을 임의추출할 때, 도서관을 이용하는 주민이 ' + NB('55명 이상') + ' ' + NB('60명 이하일') + ' 확률을 표본비율의 분포를 이용하여 구하면? ' + NB('(단, P(0 ≤ Z ≤ 1) = 0.3413,') + ' ' + NB('P(0 ≤ Z ≤ 2) = 0.4772)'),
          steps: [[NB(fr(55, 100) + ' ≤ ' + PH + ' ≤ ' + fr(60, 100)), '인원수를 표본의 크기 100 으로 나누어 표본비율로 바꾼다.'],
            [J('σ(' + PH + ') = ' + rt(fr('0.5 × 0.5', 100)) + ' =', '0.05'), NB('np = 50') + ', ' + NB('nq = 50') + ' 이 모두 5 이상이므로 ' + NB(PH + ' 은') + ' 근사적으로 정규분포 ' + NB('N(0.5, 0.05<sup>2</sup>) 을') + ' 따른다.'],
            [J('P(0.55 ≤ ' + PH + ' ≤ 0.6) =', 'P(' + fr('0.55 − 0.5', '0.05') + ' ≤ Z ≤ ' + fr('0.6 − 0.5', '0.05') + ') =', 'P(1 ≤ Z ≤ 2)'), '표준화한다.', ['p5norm', NC(.5, .05, [-1, 0, 1, 2], [[1, 2, 'g']], { zr: 1, xn: 'p̂' })]],
            [NB('0.4772 − 0.3413 = 0.1359'), '둘 다 0 의 오른쪽에 있으므로 큰 넓이에서 작은 넓이를 뺀다.']], a: '0.1359' },
        { k: 'trap', h: '분산을 표준편차로 썼다', q: '모비율이 0.2 인 모집단에서 크기가 100 인 표본을 임의추출할 때, 표본비율 ' + NB(PH + ' 의') + ' 표준편차는?',
          f: ['p5norm', { c: [{ m: .2, s: .04 }], x: [.06, .34], ax: [.2], xt: [[.12, '0.12'], [.16, '0.16'], [.2, '0.2', K.RED], [.24, '0.24'], [.28, '0.28']], xn: 'p̂', sd: [[.2, .24, '0.04']] }],
          bad: NB(fr('0.2 × 0.8', 100) + ' = 0.0016') + ' 이므로 표준편차는 0.0016 이다.',
          good: '0.0016 은 분산이다. 표준편차는 ' + NB(rt('0.0016') + ' = 0.04') + ' 이다.',
          t: ['표준편차는 분산의 양의 제곱근이다. ' + NB('0.04<sup>2</sup> = 0.0016') + ' 인지 거꾸로 확인하면 실수를 막을 수 있다.'] }
      ] },
    // ───────── 13. 모비율의 신뢰구간 ─────────
    { id: 'pci', n: '모비율의 신뢰구간', s: '표본비율에서 빼고 더한다', ty: ['pb', 'pci'], chk: ['P6.pb', 'P6.pci'],
      gist: { f: ['p6ci', { x: [0, 10], rows: [{ a: 1.4, b: 8.6, c: 5, lc: 'p̂', half: '1.96√(p̂q̂/n)' }] }], box: ['모집단에서 임의추출한 크기가 n 인 표본의 표본비율의 값이 ' + NB(PH + ' 이고') + ' n 이 충분히 클 때, 모비율 p 에 대한 신뢰도 95 % 의 신뢰구간은 ' + QQ, J(PH + ' − 1.96' + rt(PQH) + ' ≤ p', '≤ ' + PH + ' + 1.96' + rt(PQH))], t: ['신뢰도 99 % 의 신뢰구간은 1.96 대신 2.58 을 쓴다.'] },
      gk: { pb: { f: ['p6ci', { x: [.12, .28], rows: [{ a: .1608, b: .2392, c: .2, la: '0.1608', lb: '0.2392', lc: 'p̂ = 0.2', half: '0.0392' }] }], box: ['모집단에서 임의추출한 크기가 n 인 표본의 표본비율의 값이 ' + NB(PH + ' 이고') + ' n 이 충분히 클 때, 모비율 p 에 대한 신뢰도 95 % 의 신뢰구간은 ' + QQ, J(PH + ' − 1.96' + rt(PQH) + ' ≤ p', '≤ ' + PH + ' + 1.96' + rt(PQH))], t: [NB('n = 400') + ', ' + NB(PH + ' = 0.2') + ' 이면 ' + NB('1.96 × ' + rt(fr('0.2 × 0.8', 400)) + ' = 0.0392') + ' 이므로 신뢰구간은 ' + NB('0.1608 ≤ p ≤ 0.2392') + ' 이다.'] },
        pci: { f: ['p6ci', { x: [0, 10], rows: [{ a: 1.4, b: 8.6, c: 5, la: 'a', lb: 'b', lc: 'p̂', len: 'b − a' }] }], box: ['모집단에서 임의추출한 크기가 n 인 표본의 표본비율의 값이 ' + NB(PH + ' 이고') + ' n 이 충분히 클 때, 모비율 p 에 대한 신뢰구간의 길이는 ' + QQ, '신뢰도 95 % 이면 ' + NB('2 × 1.96' + rt(PQH)), '신뢰도 99 % 이면 ' + NB('2 × 2.58' + rt(PQH))], t: [NB('n = 400') + ', ' + NB(PH + ' = 0.2') + ' 이고 신뢰도가 95 % 이면 ' + NB('2 × 1.96 × 0.02 = 0.0784') + ' 이다.'] } },
      cards: [
        { k: 'see', h: '모비율 대신 표본비율을 넣는다',
          t0: ['표본비율 ' + NB(PH + ' 은') + ' n 이 충분히 크면 근사적으로 정규분포 ' + NB('N(p, ' + PQ + ') 을') + ' 따르므로, 모평균을 추정할 때와 같은 방법으로 다음을 얻는다. ' + PP, [J('P(' + PH + ' − 1.96' + rt(PQ) + ' ≤ p', '≤ ' + PH + ' + 1.96' + rt(PQ) + ')', '= 0.95')], '그런데 구간의 두 끝에 우리가 모르는 p 와 q 가 들어 있다. 그래서 그 자리에 표본에서 구한 ' + NB(PH + ' 과') + ' ' + NB(QH + ' 을') + ' 넣는다. ' + QQ],
          f: ['p6ci', { x: [.11, .25], rows: [{ n: 'p = 0.2 를 넣은 구간', a: .1408, b: .2192, c: .18, la: '0.1408', lb: '0.2192', k: 'x' }, { n: 'p̂ = 0.18 을 넣은 구간', a: .1423, b: .2177, c: .18, la: '0.1423', lb: '0.2177', lc: '0.18' }] }],
          cap: '모비율이 0.2 인 모집단에서 크기가 400 인 표본을 임의추출하여 ' + NB(PH + ' = 0.18 을') + ' 얻었을 때이다',
          t: ['n 이 충분히 크면 ' + NB(PH + ' 은') + ' p 에 가까우므로 두 구간은 거의 같다. (끝값은 소수점 아래 다섯째 자리에서 반올림하였다.)'] },
        { k: 'rule', h: '모비율에 대한 신뢰구간',
          f: ['p6ci', { x: [0, 10], set: [{ rows: [{ a: 1.5, b: 8.5, c: 5, lc: 'p̂', half: '1.96√(p̂q̂/n)' }] }, { rows: [{ a: .6, b: 9.4, c: 5, lc: 'p̂', half: '2.58√(p̂q̂/n)' }] }] }],
          ctl: { k: 'tabs', o: ['신뢰도 95 %', '신뢰도 99 %'], v: 0 },
          box: ['모집단에서 임의추출한 크기가 n 인 표본의 표본비율의 값이 ' + NB(PH + ' 이고') + ' n 이 충분히 클 때, 모비율 p 에 대한 <em>신뢰구간</em>은 ' + QQ, '신뢰도 95 % 일 때 ' + J(PH + ' − 1.96' + rt(PQH) + ' ≤ p', '≤ ' + PH + ' + 1.96' + rt(PQH)), '신뢰도 99 % 일 때 ' + J(PH + ' − 2.58' + rt(PQH) + ' ≤ p', '≤ ' + PH + ' + 2.58' + rt(PQH))],
          t: ['일반적으로 ' + NB('n' + PH + ' ≥ 5') + ' 이고 ' + NB('n' + QH + ' ≥ 5') + ' 이면 n 이 충분히 크다고 본다.'] },
        { k: 'walk', h: '신뢰도 95 % 의 신뢰구간', q: '어느 도시의 시민 400명을 임의추출하여 조사하였더니 80명이 자전거를 이용한다고 답하였다. 이 도시 전체 시민 중에서 자전거를 이용하는 시민의 비율 p 에 대한 신뢰도 95 % 의 신뢰구간을 구하시오. ' + C95,
          steps: [[NB(PH + ' = ' + fr(80, 400) + ' = 0.2') + ', ' + NB(QH + ' = 0.8'), '표본비율부터 구한다. ' + NB('400 × 0.2 = 80') + ', ' + NB('400 × 0.8 = 320') + ' 이 모두 5 이상이므로 400 은 충분히 크다.'],
            [J(rt(fr('0.2 × 0.8', 400)) + ' =', rt('0.0004') + ' = 0.02'), '근호 안을 먼저 계산한다.'],
            [NB('1.96 × 0.02 = 0.0392'), '신뢰도 95 % 이므로 1.96 을 곱한다.'],
            [NB('0.2 − 0.0392 ≤ p ≤ 0.2 + 0.0392'), '표본비율에서 빼고 더한다.', ['p6ci', { x: [.13, .27], rows: [{ a: .1608, b: .2392, c: .2, la: '0.1608', lb: '0.2392', lc: 'p̂ = 0.2', half: '0.0392' }] }]]], a: NB('0.1608 ≤ p ≤ 0.2392') },
        { k: 'walk', h: '신뢰도 99 % 의 신뢰구간', q: '어느 지역의 고등학생 100명을 임의추출하여 조사하였더니 50명이 아침 식사를 한다고 답하였다. 이 지역 전체 고등학생 중에서 아침 식사를 하는 학생의 비율 p 에 대한 신뢰도 99 % 의 신뢰구간을 구하시오. ' + C99,
          steps: [[NB(PH + ' = ' + fr(50, 100) + ' = 0.5') + ', ' + NB(QH + ' = 0.5'), NB('100 × 0.5 = 50') + ' 은 5 이상이므로 100 은 충분히 크다.'],
            [J(rt(fr('0.5 × 0.5', 100)) + ' =', rt('0.0025') + ' = 0.05'), '근호 안을 먼저 계산한다.'],
            [NB('2.58 × 0.05 = 0.129'), '신뢰도 99 % 이므로 2.58 을 곱한다.'],
            [NB('0.5 − 0.129 ≤ p ≤ 0.5 + 0.129'), '표본비율에서 빼고 더한다.', ['p6ci', { x: [.25, .75], rows: [{ a: .371, b: .629, c: .5, la: '0.371', lb: '0.629', lc: 'p̂ = 0.5', half: '0.129' }] }]]], a: NB('0.371 ≤ p ≤ 0.629') },
        { k: 'walk', h: '신뢰구간의 길이 구하기', q: '어느 도서관의 회원 2100명을 임의추출하여 조사하였더니 630명이 전자책을 이용한다고 답하였다. 이 도서관 전체 회원 중에서 전자책을 이용하는 회원의 비율 p 에 대한 신뢰도 95 % 의 신뢰구간이 ' + NB('a ≤ p ≤ b 일') + ' 때, ' + NB('b − a 의') + ' 값은? ' + C95,
          steps: [[NB(PH + ' = ' + fr(630, 2100) + ' = 0.3') + ', ' + NB(QH + ' = 0.7'), '표본비율부터 구한다. ' + NB('2100 × 0.3 = 630') + ', ' + NB('2100 × 0.7 = 1470') + ' 이 모두 5 이상이므로 2100 은 충분히 크다.'],
            [J(rt(fr('0.3 × 0.7', 2100)) + ' =', rt('0.0001') + ' = 0.01'), NB('0.3 × 0.7 = 0.21') + ' 이고 ' + NB('0.21 ÷ 2100 = 0.0001') + ' 이다.'],
            [NB('b − a = 2 × 1.96 × 0.01 = 0.0392'), '신뢰구간의 길이는 한쪽 거리의 2배이다.', ['p6ci', { x: [.265, .335], rows: [{ a: .2804, b: .3196, c: .3, la: 'a', lb: 'b', lc: 'p̂ = 0.3', len: '0.0392' }] }]]], a: '0.0392' },
        { k: 'walk', h: '신뢰구간에서 거꾸로 구하기', q: '모집단에서 크기가 n 인 표본을 임의추출하여 구한 모비율 p 에 대한 신뢰도 95 % 의 신뢰구간이 ' + NB('0.4804 ≤ p ≤ 0.5196') + ' 일 때, n 의 값은? (단, n 은 충분히 크고, ' + NB('P(|Z| ≤ 1.96) = 0.95 이다.)'),
          steps: [[NB(PH + ' = ' + fr('0.4804 + 0.5196', 2) + ' = 0.5'), '표본비율은 신뢰구간의 한가운데이다.', ['p6ci', { x: [.465, .535], rows: [{ a: .4804, b: .5196, c: .5, la: '0.4804', lb: '0.5196', lc: 'p̂ = 0.5', half: '0.0196' }] }]],
            [J('1.96 × ' + rt(fr('0.5 × 0.5', 'n')) + ' =', '0.5196 − 0.5 = 0.0196'), '가운데에서 끝까지의 길이다.'],
            [NB(rt(fr('0.25', 'n')) + ' = 0.01'), '양변을 1.96 으로 나눈다.'],
            [NB(fr('0.25', 'n') + ' = 0.0001') + ', ' + NB('n = 2500'), '양변을 제곱하여 n 을 구한다.']], a: '2500' },
        { k: 'see', h: '여론조사의 표본오차',
          t0: ['유권자 2400명을 임의추출하여 조사하였더니 40 % 가 어느 후보를 지지하였다. 뉴스에서는 이 결과를 ‘신뢰도 95 %, 표본오차 ' + PT(1.96) + '’라고 전한다.'],
          f: ['p6ci', { x: [36, 44], rows: [{ a: 38.04, b: 41.96, c: 40, la: '38.04 %', lb: '41.96 %', lc: '40 %', half: '1.96' }] }],
          cap: J('1.96 × ' + rt(fr('0.4 × 0.6', 2400)) + ' =', '1.96 × 0.01 = 0.0196') + ' 이고, 백분율로는 1.96 % 이다',
          t: ['표본오차 ' + PT(1.96) + '는 신뢰구간에서 표본비율에 더하고 빼는 값이다. 지지율이 40 % 라는 말은 전체 유권자의 지지율이 정확히 40 % 라는 뜻이 아니라, 신뢰도 95 % 로 38.04 % 이상 41.96 % 이하라고 추정한다는 뜻이다.', '흔히 보는 ' + PT(3.1) + '는 1000명쯤을 조사하고 표본비율이 0.5 라고 보았을 때의 값이다. ' + NB('1.96 × ' + rt(fr('0.5 × 0.5', 1000)) + ' 는') + ' 소수점 아래 넷째 자리에서 반올림하면 0.031 이다.'] },
        { k: 'trap', h: '길이를 절반만 구했다', q: '모집단에서 크기가 400 인 표본을 임의추출하여 구한 표본비율이 0.2 이다. 모비율 p 에 대한 신뢰도 95 % 의 신뢰구간의 길이는? ' + C95,
          f: ['p6ci', { x: [.13, .27], rows: [{ a: .1608, b: .2392, c: .2, lc: 'p̂ = 0.2', half: '0.0392', len: '0.0784' }] }],
          bad: NB('1.96 × ' + rt(fr('0.2 × 0.8', 400)) + ' = 0.0392') + ' 이므로 길이는 0.0392 이다.',
          good: '0.0392 는 가운데에서 한쪽 끝까지의 거리이다. 길이는 ' + NB('2 × 0.0392 = 0.0784') + ' 이다.',
          t: ['신뢰구간은 표본비율에서 양쪽으로 벌린 구간이므로 길이를 구할 때는 2 를 곱해야 한다.'] }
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
    // 닫는 따옴표와 거기 붙은 조사 사이에서도 줄이 바뀔 수 있다(“모두 뒷면” / 의). 짧은 따옴표 말(‘~일 때’가)은 통째로, 긴 것은 끝 낱말부터 조사까지 묶는다.
    return (out + s.slice(i)).replace(/“[^”<>]{1,9}”[가-힣]*|‘[^’<>]{1,9}’[가-힣]*|[^\s“”‘’<>]+[”’][가-힣]+/g, function (q) { return '<span class="nbu">' + q + '</span>'; });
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
  P6T.forEach(function (T) { T.cards.forEach(tidyCard); if (T.gist) tidyCard(T.gist); Object.keys(T.gk || {}).forEach(function (k) { tidyCard(T.gk[k]); }); });
  L.add('P6', P6T);
  })();
})();
