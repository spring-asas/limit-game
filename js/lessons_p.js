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
      var x2 = x0 + q.c.length * (w + 4) + 8; s += (q.t ? tx(x2, y + (q.r ? 11 : 19.5), q.t, { z: 12.5, a: 's' }) : '') + (q.r ? (/[가-힣]/.test(q.r) ? tx(x2, y + 28, q.r, { z: 12.5, a: 's', c: BLU }) : mt(x2, y + 28, q.r, { z: 14, a: 's', b: 1, c: BLU })) : ''); y += 42;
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
      if (typeof e === 'string') s += mt(cx + w / 2, cy + h / 2 + 5, e, { z: o.z || 14, b: k !== 'x' });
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
  F.p3freq = function () {
    var s = '', X = 46, Y = 25, W = 232, H = 104, k, yv = function (p) { return Y + H - p * H; }, xv = function (n) { return X + n / 1000 * W; }, d = '';
    s += tx(X - 4, 15, '상대도수', { z: 12, a: 's' }) + ln(X, Y - 4, X, Y + H, INK, 1.4) + ln(X, Y + H, X + W + 8, Y + H, INK, 1.4) + tx(X + W + 8, Y + H + 30, '던진 횟수', { z: 12, a: 'e' });
    [0, .5, 1].forEach(function (p) { s += ln(X - 4, yv(p), X, yv(p), INK, 1.2) + mt(X - 8, yv(p) + 4.5, p === 0 ? '0' : p === 1 ? '1' : '0.5', { z: 13, a: 'e', c: p === .5 ? RED : INK, b: p === .5 }); });
    s += ln(X, yv(.5), X + W + 4, yv(.5), RED, 1.3, '5 4');
    for (k = 1; k <= 10; k++) { s += ln(xv(k * 100), Y + H, xv(k * 100), Y + H + 4, INK, 1.2); if (k % 2 === 0) s += mt(xv(k * 100), Y + H + 16, String(k * 100), { z: 12 }); d += (k === 1 ? 'M' : 'L') + r1(xv(k * 100)) + ' ' + r1(yv(P3COIN[k - 1] / (k * 100))); }
    s += pa(d, 'none', BLU, 1.6);
    for (k = 1; k <= 10; k++) s += ci(xv(k * 100), yv(P3COIN[k - 1] / (k * 100)), 3.2, BLU);
    return svg(Y + H + 36, s);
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
          rows: [['같은 조건에서 <span class="nbu">되풀이할 수 있고,</span> 결과가 우연에 따라 정해지는 실험이나 관찰', '시행'], ['일어날 수 있는 모든 결과를 모은 것', '표본공간 S'], ['그 가운데 일부를 골라 모은 것', '사건'], ['결과 하나만 담은 사건', '근원사건']],
          t: ['사건은 집합이므로 집합의 기호를 그대로 쓴다. 사건 A 의 원소의 개수는 n(A) 로 쓴다.', '주사위 한 개를 던지는 시행에서 표본공간 ' + NB('S = {1, 2, 3, 4, 5, 6}') + ' 은 ' + NB('n(S) = 6') + ' 이고, 짝수의 눈이 나오는 사건 ' + NB('A = {2, 4, 6}') + ' 은 ' + NB('n(A) = 3') + ' 이다.'] },
        { k: 'see', h: '동전 2개를 던지는 시행',
          t0: ['서로 다른 동전 2개를 동시에 던진다. 한 동전의 결과를 앞에, 다른 동전의 결과를 뒤에 적으면 일어날 수 있는 결과는 4가지다.'],
          f: ['p3list', { it: COIN2, cols: 4, w: 62, h: 36, r: 11, on: { 1: 'a', 2: 'a' }, leg: [[['a', '서로 다른 면이 나오는 사건']]] }],
          t: [['S = {(앞, 앞), (앞, 뒤), (뒤, 앞), (뒤, 뒤)}'], '(앞, 뒤) 와 (뒤, 앞) 은 서로 다른 결과다. 앞면이 나온 동전이 서로 다르기 때문이다.', '서로 다른 면이 나오는 사건을 A 라 하면 ' + NB('A = {(앞, 뒤), (뒤, 앞)}') + ' 이고 ' + NB('n(A) = 2') + ' 이다.'] },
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
              ['<em>A 또는 B 가 일어나는 사건</em>을 A ∪ B 로 쓴다. 짝수이거나 3 의 배수인 수를 모두 모은 것이다. 둘 다인 수도 들어간다.', '6 과 12 는 짝수이면서 3 의 배수이지만 한 번씩만 넣는다. 그래서 ' + NB('n(A ∪ B) = 8') + ' 이다.'],
              ['<em>A 와 B 가 동시에 일어나는 사건</em>을 A ∩ B 로 쓴다. 짝수이면서 3 의 배수인 수, 곧 6 의 배수를 모은 것이다. ' + NB('n(A ∩ B) = 2') + ' 이다.']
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
        { k: 'trap', h: '배반사건이면 서로 여사건인가',
          q: CARD12 + '카드에 적힌 수가 4 의 배수인 사건을 A, 소수인 사건을 B 라 할 때, B 는 A 의 여사건인가?',
          f: ['p3row', { n: 12, cols: 6, a: M4_12, b: PR12, leg: [[['a', '$A', ': 4 의 배수'], ['b', '$B', ': 소수'], ['x', '어느 쪽도 아님']]] }],
          bad: 'A 와 B 는 동시에 일어나지 않는다. 그러니 A 가 일어나지 않으면 B 가 일어난다. B 는 A 의 여사건이다.',
          good: 'A 의 여사건은 A 가 일어나지 않는 경우를 <em>모두</em> 모은 것이다. ' + NB(AC('A') + ' =') + ' ' + NB('{1, 2, 3, 5, 6, 7, 9, 10, 11}') + ' 로 원소가 9개인데, B 의 원소는 5개뿐이다. 1, 6, 9, 10 은 A 에도 B 에도 들어 있지 않다. B 는 A 의 여사건이 아니다.',
          t: ['여사건끼리는 언제나 서로 배반사건이다. 그러나 서로 배반사건이라고 해서 여사건인 것은 아니다. 여사건이 되려면 둘을 합했을 때 표본공간 전체가 되어야 한다.'] }
      ] },
    // ───────── 2. 수학적 확률 ─────────
    { id: 'math', n: '수학적 확률', s: '전체 가운데 몇 가지인가', ty: ['card', 'dice', 'diff'], chk: ['P3.card', 'P3.dice'],
      gist: { f: ['p3grid', { lab: SUM, on: function (a, b) { return a + b === 8 ? 'c' : ''; } }], box: ['P(A) = ' + fr('n(A)', 'n(S)')],
        t: ['표본공간 S 의 각 근원사건이 일어날 가능성이 모두 같을 때, 사건 A 가 일어날 <b>수학적 확률</b>은 사건 A 의 원소의 개수를 표본공간의 원소의 개수로 나눈 값이다.',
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
          box: ['P(A) = ' + fr('n(A)', 'n(S)')],
          ex: ['주사위 한 개를 던질 때 홀수의 눈이 나오는 사건 A', NB('n(S) = 6') + ', ' + NB('n(A) = 3'), 'P(A) = ' + fr(3, 6) + ' = ' + fr(1, 2)],
          t: ['n(S) 는 일어날 수 있는 모든 경우의 수, n(A) 는 사건 A 가 일어나는 경우의 수다.', '표본공간 S 의 근원사건이 일어날 가능성이 <em>모두 같을 때</em> 쓰는 식이다. 이렇게 구한 확률을 <b>수학적 확률</b>이라고 한다.',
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
          t: ['칸마다 두 눈의 수의 합을 적었다. 합이 같은 칸은 오른쪽 위에서 왼쪽 아래로 비스듬히 한 줄을 이룬다.', '합이 7 일 때 6칸으로 가장 많고, 7 에서 멀어질수록 1칸씩 줄어든다. 격자 아래의 표는 합마다의 칸 수다.'] },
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
    // ───────── 3. 경우의 수로 구하는 확률 ─────────
    { id: 'count', n: '경우의 수로 구하는 확률', s: '다 늘어놓기 어려우면 순열과 조합으로 센다', ty: ['draw', 'nbr'], chk: ['P3.draw', 'P3.nbr'],
      gist: { f: F_YG, box: ['P(A) = ' + fr('n(A)', 'n(S)')],
        t: ['전체 경우의 수 n(S) 와 사건이 일어나는 경우의 수 n(A) 를 순열이나 조합으로 구해서 나눈다. 분모와 분자는 같은 방법으로 센다.',
          '그림은 노란 구슬 3개와 초록 구슬 2개에서 2개를 동시에 꺼내는 ' + NB(cn(5, 2) + ' = 10가지') + '다. 노란 구슬 1개와 초록 구슬 1개를 꺼내는 경우는 ' + NB(cn(3, 1) + ' × ' + cn(2, 1) + ' = 6가지') + '이므로 확률은 ' + NB(fr(6, 10) + ' = ' + fr(3, 5)) + ' 이다.'] },
      gk: {
        nbr: { f: F_PERM,
          t: [UP('한 줄로 서는 방법 전체가 분모다. 이웃하는 경우는 두 사람을 한 묶음으로 보고 세운 다음, 묶음 안에서 자리를 바꾸는 2가지를 곱한다.'),
            UP('그림은 A, B, C, D 가 한 줄로 서는 ') + NB('4! = 24가지') + UP('다. A 와 B 가 이웃하는 경우는 ') + NB('3! × 2 = 12가지') + '이므로 이웃할 확률은 ' + NB(fr(12, 24) + ' = ' + fr(1, 2)) + ' 이다.', '이웃하지 않을 확률은 1 에서 이웃할 확률을 뺀 값이다.'] }
      },
      cards: [
        { k: 'hook', h: '10가지를 다 늘어놓으면',
          t0: ['노란 구슬 3개와 초록 구슬 2개가 들어 있는 주머니에서 임의로 2개를 동시에 꺼낸다. 노란 구슬 1개와 초록 구슬 1개가 나올 확률을 구해 보자.'],
          f: F_YG,
          t: ['색이 같은 구슬도 서로 다른 구슬이다. 그림처럼 번호를 붙여 구별하면, 5개에서 2개를 꺼내는 경우는 모두 10가지이고, ' + NB('이 10가지는') + ' 일어날 가능성이 모두 같다.',
            '그 가운데 노란 구슬 1개와 초록 구슬 1개인 경우는 칠한 6가지다. 구하는 확률은 ' + NB(fr(6, 10) + ' = ' + fr(3, 5)) + ' 이다.'] },
        { k: 'rule', h: '경우의 수로 구하는 확률',
          box: ['P(A) = ' + fr('n(A)', 'n(S)')],
          ex: ['노란 구슬 3개, 초록 구슬 2개에서 2개를 동시에 꺼낼 때, 노란 구슬 1개와 초록 구슬 1개가 나오는 사건 A', 'n(S) = ' + cn(5, 2) + ' = 10', 'n(A) = ' + cn(3, 1) + ' × ' + cn(2, 1) + ' = 6', 'P(A) = ' + fr(6, 10) + ' = ' + fr(3, 5)],
          t: ['경우를 다 늘어놓지 않고 수만 센다. 전체는 구슬 5개에서 2개를 꺼내는 조합의 수 ' + cn(5, 2) + ' 이다. 사건은 노란 구슬 3개에서 1개, 초록 구슬 2개에서 1개를 꺼내는 것이므로 ' + NB(cn(3, 1) + ' × ' + cn(2, 1)) + ' 이다.',
            '동시에 꺼낼 때에는 순서가 없으므로 조합으로, 한 줄로 세울 때에는 순서가 있으므로 순열로 센다.'] },
        { k: 'walk', h: '공 꺼내기', q: '빨간 공 3개, 흰 공 4개가 들어 있는 주머니에서 공 2개를 동시에 꺼낼 때, 모두 빨간 공일 확률은?',
          steps: [[NB('n(S) = ' + cn(7, 2) + ' =') + ' ' + NB(fr('7 × 6', '2 × 1') + ' = 21'), '공은 모두 7개다. 그 가운데 2개를 꺼내는 조합의 수가 전체 경우의 수다.'],
            ['n(A) = ' + cn(3, 2) + ' = 3', '모두 빨간 공이려면 빨간 공 3개 가운데에서 2개를 꺼내야 한다.'],
            ['P(A) = ' + fr(3, 21) + ' = ' + fr(1, 7), '분모와 분자를 모두 조합으로 세었다. 3 으로 약분한다.']], a: fr(1, 7) },
        { k: 'see', h: '한 줄로 설 때 이웃할 확률',
          t0: [UP('A, B, C, D 의 4명이 한 줄로 선다. A 와 B 가 서로 이웃할 확률을 구해 보자.')],
          f: F_PERM,
          t: [UP('4명이 한 줄로 서는 방법은 ') + NB('4! = 24가지') + UP('다. 그 가운데 A 와 B 가 이웃하는 경우를 칠하면 12가지다.'),
            UP('늘어놓지 않고 세려면 A 와 B 를 한 묶음으로 본다. 묶음과 C, D 의 3개를 세우는 방법이 ') + NB('3! = 6가지') + UP('이고, 묶음 안에서 A 와 B 가 자리를 바꾸는 방법이 2가지이므로 ') + NB('3! × 2 = 12가지') + '다.', '따라서 구하는 확률은 다음과 같다.',
            [fr('3! × 2', '4!') + ' = ' + fr(12, 24) + ' = ' + fr(1, 2)]] },
        { k: 'walk', h: '양 끝에 설 확률', q: UP('A, B 를 포함한 5명이 일렬로 설 때, A 와 B 가 양 끝에 설 확률은?'),
          steps: [['전체 경우의 수는 5! = 120', '5명이 한 줄로 서는 순열의 수다.'],
            [UP('양 끝에 A, B 가 서는 방법은 2가지'), UP('A 가 왼쪽 끝, B 가 오른쪽 끝에 서는 경우와 그 반대인 경우다.')],
            ['가운데 3명이 서는 방법은 3! = 6가지', '나머지 3명이 가운데 3자리에 한 줄로 선다.'],
            [fr('2 × 3!', '5!') + ' = ' + fr(12, 120) + ' = ' + fr(1, 10), '2가지와 6가지를 곱한 12가지가 사건이 일어나는 경우의 수다.']], a: fr(1, 10) },
        { k: 'trap', h: '분모와 분자를 다르게 세면', q: '노란 구슬 3개와 초록 구슬 2개가 들어 있는 주머니에서 임의로 2개를 동시에 꺼낼 때, 노란 구슬 1개와 초록 구슬 1개가 나올 확률은?',
          f: ['tbl', { cols: ['순서 없이', '순서를 따져'], cn: '세는 방법', cw: 92, lw: 74, ch: 32, rows: [{ n: '전체', v: ['10', '20'] }, { n: '사건', v: ['6', '12'] }, { n: '확률', v: ['3/5', '3/5'], hl: 1 }] }],
          bad: '전체는 ' + NB(cn(5, 2) + ' = 10가지') + '다. 노란 구슬을 먼저 꺼내고 초록 구슬을 꺼내는 ' + NB('3 × 2 = 6가지') + '와, 초록 구슬을 먼저 꺼내고 노란 구슬을 꺼내는 ' + NB('2 × 3 = 6가지') + '를 더하면 12가지다. 확률은 ' + fr(12, 10) + ' 이다.',
          good: '확률이 1 보다 클 수는 없다. 분모는 순서 없이 세고 분자는 순서를 따져 세어서 생긴 일이다. 순서 없이 세면 분자는 ' + NB('3 × 2 = 6') + ' 이고 ' + NB(fr(6, 10) + ' = ' + fr(3, 5)) + ' 이다. 순서를 따져 세려면 분모도 ' + NB('5 × 4 = 20') + ' 으로 세어야 하고, 이때에도 ' + NB(fr(12, 20) + ' = ' + fr(3, 5)) + ' 이다.',
          t: ['순서를 따지든 따지지 않든, 분모와 분자를 같은 방법으로 세면 확률은 같다.'] }
      ] },
    // ───────── 4. 통계적 확률과 확률의 기본 성질 ─────────
    { id: 'stat', n: '통계적 확률과 확률의 기본 성질', s: '여러 번 해 보아야 드러나는 값, 그리고 확률이 놓이는 범위', ty: ['stat'], chk: ['P3.stat', 'P3.stat'],
      gist: { f: ['p3freq'],
        t: ['같은 시행을 n번 되풀이할 때 사건 A 가 일어난 횟수를 r<sub>n</sub> 이라 하면, n 이 충분히 클 때의 상대도수 ' + fr('r<sub>n</sub>', 'n') + ' 을 사건 A 의 <b>통계적 확률</b>로 쓴다.',
          '그림은 컴퓨터로 동전 던지기를 흉내 낸 기록이다. 던진 횟수가 커질수록 앞면이 나온 상대도수가 0.5 에 가까워진다.', '어떤 사건 A 에 대해서도 ' + NB('0 ≤ P(A) ≤ 1') + ' 이고, ' + NB('P(S) = 1') + ', ' + NB('P(∅) = 0') + ' 이다.'] },
      gk: {
        stat: { box: [NB('(통계적 확률) =') + ' ' + fr('(사건이 일어난 횟수)', '(시행 횟수)')],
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
          t0: ['같은 시행을 n번 되풀이할 때 사건 A 가 일어난 횟수를 r<sub>n</sub> 이라 하자.'],
          box: ['n 이 충분히 클 때', '(사건 A 의 통계적 확률) = ' + fr('r<sub>n</sub>', 'n')],
          ex: ['어느 공장에서 생산된 제품 500개를 조사하였더니 불량품이 2개였다.', '(불량품일 확률) = ' + fr(2, 500) + ' = ' + fr(1, 250)],
          t: ['n 이 한없이 커짐에 따라 상대도수 ' + fr('r<sub>n</sub>', 'n') + ' 이 일정한 값 p 에 가까워질 때, 이 값 p 를 사건 A 의 <b>통계적 확률</b>이라고 한다.',
            '실제로는 시행을 한없이 되풀이할 수 없다. 그래서 n 이 충분히 클 때의 상대도수를 통계적 확률로 쓴다.'] },
        { k: 'walk', h: '상대도수로 구하는 확률', q: '어느 농장에서 씨앗 500개를 심었더니 350개에서 싹이 텄다. 같은 조건에서 씨앗 한 개를 심을 때, 싹이 틀 확률은?',
          steps: [['시행 횟수는 500, 싹이 튼 횟수는 350', '씨앗 한 개를 심는 것이 시행 한 번이다. 씨앗 500개를 심었으므로 시행을 500번 한 셈이다.'],
            [fr(350, 500) + ' = ' + fr(7, 10), '500번이면 충분히 큰 횟수로 보고, 상대도수를 통계적 확률로 쓴다. 분자와 분모를 50 으로 나누어 약분한다.']], a: fr(7, 10) },
        { k: 'see', h: '0 부터 1 까지',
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
          box: [NG('임의의 사건 A 에 대하여') + ' ' + NB('0 ≤ P(A) ≤ 1'), NG('반드시 일어나는 사건 S 에 대하여') + ' ' + NB('P(S) = 1'), NG('절대로 일어나지 않는 사건 ∅ 에 대하여') + ' ' + NB('P(∅) = 0')],
          ex: ['주사위 한 개를 던질 때', '7 이상의 눈이 나올 확률은 0', '짝수의 눈이 나올 확률은 ' + fr(1, 2), '6 이하의 눈이 나올 확률은 1'],
          t: ['사건 A 는 표본공간 S 의 부분집합이므로, 원소의 개수가 0 이상이고 n(S) 이하다.', ['0 ≤ n(A) ≤ n(S)'], '각 변을 n(S) 로 나누면 확률이 놓이는 범위가 나온다.', ['0 ≤ ' + fr('n(A)', 'n(S)') + ' ≤ 1'],
            'A 가 표본공간 S 자신이면 분자가 n(S) 이므로 확률은 1 이고, A 가 공집합 ∅ 이면 분자가 0 이므로 확률은 0 이다.', [NB('P(S) = ' + fr('n(S)', 'n(S)') + ' = 1'), NB('P(∅) = ' + fr('0', 'n(S)') + ' = 0')],
            '계산한 확률이 음수이거나 1 보다 크면 어딘가에서 잘못 센 것이다.'] },
        { k: 'trap', h: '10번 던져 7번', q: '동전 한 개를 10번 던졌더니 앞면이 7번 나왔다. 이 동전을 던질 때 앞면이 나올 확률은 ' + fr(7, 10) + ' 이라고 할 수 있는가?',
          f: ['tbl', { cols: ['10', '100', '1000'], cn: '던진 횟수', rows: [{ n: '앞면', v: ['7', '40', '494'] }, { n: '상대도수', v: ['0.7', '0.4', '0.494'], hl: 1 }], lw: 72, cw: 62 }],
          cap: '컴퓨터로 동전 던지기를 1000번 흉내 낸 기록이다. 처음 10번 가운데 앞면이 7번이었다.',
          bad: '10번 가운데 7번이므로 상대도수는 ' + fr(7, 10) + ' 이다. 통계적 확률은 상대도수이므로 확률은 ' + fr(7, 10) + ' 이다.',
          good: '통계적 확률은 시행 횟수가 <em>충분히 클 때</em>의 상대도수다. 10번은 충분히 큰 횟수가 아니다. 위의 표에서도 상대도수는 10번에서 0.7 이었지만 100번에서 0.4, 1000번에서 0.494 로 바뀐다.',
          t: ['시행 횟수가 적을 때의 상대도수는 우연에 크게 흔들린다. 횟수를 늘릴수록 일정한 값에 가까워지고, 그 값이 확률이다.'] }
      ] },
    // ───────── 5. 확률의 덧셈정리 ─────────
    { id: 'add', n: '확률의 덧셈정리', s: '2번 센 것은 1번 뺀다', ty: ['union', 'mutex', 'mult'], chk: ['P3.mult', 'P3.mutex'],
      gist: { f: ['p3venn', VENN3], box: [ADDF],
        t: ['P(A) 와 P(B) 를 더하면 두 사건에 함께 든 A ∩ B 를 2번 센다. 그래서 1번 뺀다.', '두 사건이 서로 배반사건이면 ' + NB('P(A ∩ B) = 0') + ' 이므로 ' + NB('P(A ∪ B) = P(A) + P(B)') + ' 이다.'] },
      gk: {
        mult: { f: ['p3row', { n: 20, cols: 10, a: M3_20, b: M4_20, leg: [[['a', '3 의 배수'], ['b', '4 의 배수'], ['c', '둘 다']]] }],
          t: ['두 배수를 따로 세어 더한 다음, 2번 센 공배수를 1번 뺀다.', '그림은 1 부터 20 까지의 자연수가 적힌 카드에서 3 의 배수 6장과 4 의 배수 5장을 칠한 것이다. 12 는 2번 세었으므로 ' + NB('6 + 5 − 1 = 10장') + '이고, 확률은 ' + NB(fr(10, 20) + ' = ' + fr(1, 2)) + ' 이다.'] },
        mutex: { f: ['p3venn', { dis: 1, on: { a: 'a', b: 'b' } }], box: ['P(A ∪ B) = P(A) + P(B)'],
          t: ['서로 배반사건이면 두 사건에 함께 든 부분이 없다. 뺄 것이 없으므로 두 확률을 더하기만 한다.', 'P(A) = ' + fr(1, 10) + ', P(A ∪ B) = ' + fr(9, 10) + ' 이면 ' + NB('P(B) = ' + fr(9, 10) + ' − ' + fr(1, 10) + ' = ' + fr(4, 5)) + ' 이다.'] }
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
          box: [ADDF],
          ex: ['1 부터 20 까지의 자연수가 적힌 카드 20장에서 한 장을 뽑을 때, 적힌 수가 3 의 배수인 사건 A, 4 의 배수인 사건 B', NB('P(A ∪ B) =') + ' ' + NB(fr(6, 20) + ' + ' + fr(5, 20) + ' − ' + fr(1, 20) + ' =') + ' ' + NB(fr(10, 20) + ' = ' + fr(1, 2))],
          t: ['원소의 개수에서는 ' + NB('n(A ∪ B) =') + ' ' + NB('n(A) + n(B) − n(A ∩ B)') + ' 가 성립한다. 두 집합에 함께 든 원소를 2번 세지 않으려고 1번 뺀 것이다. 양변을 n(S) 로 나누면 확률의 식이 된다.',
            [NB(fr('n(A ∪ B)', 'n(S)') + ' =') + ' ' + NB(fr('n(A)', 'n(S)') + ' + ' + fr('n(B)', 'n(S)') + ' − ' + fr('n(A ∩ B)', 'n(S)'))],
            'A 또는 B 가 일어날 확률은 두 확률을 더한 다음, 동시에 일어날 확률을 1번 뺀 값이다.'] },
        { k: 'rule', h: '배반사건의 덧셈정리',
          t0: [CARD20 + '카드에 적힌 수가 5 이하인 사건을 A, 17 이상인 사건을 B 라 하자.'],
          f: ['p3row', { n: 20, cols: 10, a: [1, 2, 3, 4, 5], b: [17, 18, 19, 20], leg: [[['a', '$A', ': 5 이하'], ['b', '$B', ': 17 이상']]] }],
          box: ['두 사건 A, B 가 서로 배반사건이면', 'P(A ∪ B) = P(A) + P(B)'],
          ex: ['P(A ∪ B) = ' + fr(5, 20) + ' + ' + fr(4, 20) + ' = ' + fr(9, 20)],
          t: ['5 이하이면서 17 이상인 수는 없다. ' + NB('A ∩ B = ∅') + ' 이므로 ' + NB('P(A ∩ B) = 0') + ' 이고, 덧셈정리에서 빼는 항이 사라진다.', '두 사건이 동시에 일어날 수 없으면 확률을 더하기만 하면 된다.'] },
        { k: 'see', h: '벤 다이어그램에 확률 적기',
          t0: ['두 사건 A, B 에 대하여 P(A) = ' + fr(1, 2) + ', P(B) = ' + fr(1, 3) + ', P(A ∩ B) = ' + fr(1, 6) + ' 이라 하자.'],
          f: ['p3venn', { on: { a: 'a', ab: 'c', b: 'b' }, val: { a: '1/3', ab: '1/6', b: '1/6', o: '1/3' } }],
          t: ['두 원이 겹친 부분에 P(A ∩ B) 의 값을 먼저 적고, 나머지 부분은 뺄셈으로 구한다.', ['A 의 나머지: ' + fr(1, 2) + ' − ' + fr(1, 6) + ' = ' + fr(1, 3), 'B 의 나머지: ' + fr(1, 3) + ' − ' + fr(1, 6) + ' = ' + fr(1, 6)],
            '세 부분을 더한 것이 P(A ∪ B) 이다. 덧셈정리로 구한 값과 같다.', [NB('P(A ∪ B) =') + ' ' + NB(fr(1, 3) + ' + ' + fr(1, 6) + ' + ' + fr(1, 6) + ' = ' + fr(2, 3)), NB('P(A ∪ B) =') + ' ' + NB(fr(1, 2) + ' + ' + fr(1, 3) + ' − ' + fr(1, 6) + ' = ' + fr(2, 3))],
            '두 원의 바깥 부분은 전체 1 에서 뺀 ' + NB('1 − ' + fr(2, 3) + ' = ' + fr(1, 3)) + ' 이다.'] },
        { k: 'walk', h: '덧셈정리로 모르는 확률 구하기', q: '두 사건 A, B 에 대하여 P(A) = ' + fr(1, 4) + ', P(B) = ' + fr(1, 2) + ', P(A ∪ B) = ' + fr(5, 8) + ' 일 때, P(A ∩ B) 의 값은?',
          steps: [[ADDF, '확률의 덧셈정리를 쓴다. 네 값 가운데 셋을 알면 나머지 하나가 정해진다.'],
            [NB(fr(5, 8) + ' =') + ' ' + NB(fr(1, 4) + ' + ' + fr(1, 2) + ' − P(A ∩ B)'), '아는 값을 넣는다.'],
            [NB('P(A ∩ B) =') + ' ' + NB(fr(1, 4) + ' + ' + fr(1, 2) + ' − ' + fr(5, 8)), 'P(A ∩ B) 를 좌변으로, ' + fr(5, 8) + ' 를 우변으로 옮긴다.'],
            [NB('P(A ∩ B) =') + ' ' + NB(fr(2, 8) + ' + ' + fr(4, 8) + ' − ' + fr(5, 8) + ' = ' + fr(1, 8)), '분모를 8 로 통분해서 계산한다.']], a: fr(1, 8) },
        { k: 'walk', h: '배반사건일 때', q: '두 사건 A, B 가 서로 배반사건이고 P(A) = ' + fr(1, 10) + ', P(A ∪ B) = ' + fr(9, 10) + ' 일 때, P(B) 의 값은?',
          steps: [['P(A ∩ B) = 0', '서로 배반사건이면 동시에 일어나지 않는다.'], ['P(A ∪ B) = P(A) + P(B)', '덧셈정리에서 빼는 항이 0 이다.'],
            [NB('P(B) =') + ' ' + NB(fr(9, 10) + ' − ' + fr(1, 10) + ' = ' + fr(8, 10) + ' = ' + fr(4, 5)), 'P(A) 를 우변으로 옮겨 계산하고, 2 로 약분한다.']], a: fr(4, 5) },
        { k: 'trap', h: '그냥 더했다', q: '1 부터 20 까지의 자연수가 하나씩 적힌 20장의 카드 중에서 임의로 한 장을 뽑을 때, 카드에 적힌 수가 2 의 배수 또는 5 의 배수일 확률은?',
          f: ['p3row', { n: 20, cols: 10, a: EV20, b: M5_20, leg: [[['a', '2 의 배수'], ['b', '5 의 배수'], ['c', '둘 다']]] }],
          bad: '2 의 배수는 10장, 5 의 배수는 4장이다. 더하면 14장이므로 ' + NB(fr(14, 20) + ' = ' + fr(7, 10)) + ' 이다.',
          good: '10 과 20 은 2 의 배수이면서 5 의 배수라서 2번 세었다. 1번 빼면 ' + NB('10 + 4 − 2 = 12장') + '이고, 확률은 ' + NB(fr(12, 20) + ' = ' + fr(3, 5)) + ' 이다.',
          t: ['“또는”이 나오면 두 사건이 동시에 <span class="nbu">일어날 수 있는지부터</span> 본다. 두 수의 배수를 묻는 문제에서는 공배수가 겹치는 부분이다. 2 와 5 의 공배수는 10 의 배수다.'] }
      ] },
    // ───────── 6. 여사건의 확률 ─────────
    { id: 'comp', n: '여사건의 확률', s: '세기 어려우면 반대쪽을 센다', ty: ['comp', 'least', 'demorgan'], chk: ['P3.comp', 'P3.least'],
      gist: { f: ['p3venn', { one: 1, on: { a: 'a', o: 'c' }, leg: [[['a', '$A'], ['c', '$A', '의 여사건']]] }], box: ['P(' + AC('A') + ') = 1 − P(A)'],
        t: ['사건 A 가 일어나지 않을 확률은 1 에서 A 가 일어날 확률을 뺀 값이다.', '“적어도 하나”는 “하나도 없다”의 여사건이다. 하나도 없을 확률을 구해서 1 에서 뺀다.'] },
      gk: {
        comp: { f: F_COIN3,
          t: ['“적어도 한 개는 앞면”의 여사건은 “모두 뒷면”이다. 모두 뒷면인 경우는 동전이 몇 개든 한 가지뿐이다.', '그림은 동전 3개를 던지는 ' + NB('2 × 2 × 2 = 8가지') + '다. 모두 뒷면인 1가지를 빼면 7가지이므로 확률은 ' + NB('1 − ' + fr(1, 8) + ' = ' + fr(7, 8)) + ' 이다.'] },
        least: { f: ['p3pairs', { rows: [['흰 공이 적어도 한 개', '모두 빨간 공']] }],
          t: ['“흰 공이 적어도 한 개”의 여사건은 “모두 빨간 공”이다. 모두 빨간 공일 확률을 조합으로 구해서 1 에서 뺀다.',
            '빨간 공 4개, 흰 공 2개에서 3개를 꺼낼 때 모두 빨간 공일 확률은 ' + NB(fr(cn(4, 3), cn(6, 3)) + ' = ' + fr(4, 20) + ' = ' + fr(1, 5)) + ' 이다.', '따라서 흰 공이 적어도 한 개 나올 확률은 ' + NB('1 − ' + fr(1, 5) + ' = ' + fr(4, 5)) + ' 이다.'] },
        demorgan: { f: ['p3venn', { on: { o: 'c' }, leg: [[['c', '$A', '도', '$B', '도 일어나지 않는다']]] }], box: [NB('P(' + AC('A') + ' ∩ ' + AC('B') + ') =') + ' ' + NB('1 − P(A ∪ B)')],
          t: ['A 도 일어나지 않고 B 도 일어나지 않는 것은 두 원의 바깥이다. 그래서 ' + AC('A') + ' ∩ ' + AC('B') + ' 는 A ∪ B 의 여사건이다.', '먼저 ' + NB('P(A ∪ B) =') + ' ' + NB('1 − P(' + AC('A') + ' ∩ ' + AC('B') + ')') + ' 를 구하고, 그 값을 덧셈정리에 넣는다.'] }
      },
      cards: [
        { k: 'hook', h: '칠하지 않은 칸',
          t0: ['서로 다른 주사위 2개를 동시에 던질 때, 두 눈의 수가 서로 다를 확률을 구해 보자.'],
          f: ['p3grid', { on: function (a, b) { return a === b ? 'a' : ''; }, leg: [[['a', '두 눈의 수가 같다: 6칸'], ['x', '서로 다르다: 30칸']]] }],
          t: ['서로 다른 칸을 하나하나 세면 30개다. 그런데 두 눈의 수가 <em>같은</em> 칸은 (1, 1), (2, 2), …, (6, 6) 의 6개로 세기 쉽다. 전체 36칸에서 6칸을 빼면 된다.', [fr(30, 36) + ' = 1 − ' + fr(6, 36) + ' = ' + fr(5, 6)],
            '구하려는 사건보다 그 반대쪽이 세기 쉬울 때에는, 반대쪽의 확률을 구해서 1 에서 뺀다.'] },
        { k: 'rule', h: '여사건의 확률',
          f: ['p3venn', { one: 1, on: { a: 'a', o: 'c' }, leg: [[['a', '$A'], ['c', '$A', '의 여사건']]] }],
          box: ['P(' + AC('A') + ') = 1 − P(A)'],
          ex: ['주사위 2개를 던질 때 두 눈의 수가 같은 사건 A', 'P(' + AC('A') + ') = 1 − ' + fr(6, 36) + ' = ' + fr(5, 6)],
          t: ['A 와 ' + AC('A') + ' 는 서로 배반사건이고, 둘을 합하면 표본공간 S 이다. 그래서 배반사건의 덧셈정리에 따라 다음이 성립한다.', ['P(A) + P(' + AC('A') + ') = P(S) = 1'], 'P(A) 를 우변으로 옮기면 위의 식이 된다.'] },
        { k: 'see', h: '“적어도”를 만나면',
          t0: ['동전 3개를 동시에 던질 때, 적어도 한 개는 앞면이 나올 확률을 구해 보자.'],
          f: F_COIN3,
          t: ['“적어도 한 개는 앞면”은 앞면이 1개인 경우, 2개인 경우, 3개인 경우를 모두 합한 것이다. 따로 세면 ' + NB('3 + 3 + 1 = 7가지') + '다.', '반대쪽은 “앞면이 하나도 없다”, 곧 “모두 뒷면”의 한 가지뿐이다. 이쪽을 ' + NB('세는 것이 쉽다.'), ['1 − ' + fr(1, 8) + ' = ' + fr(7, 8)],
            '“적어도”가 보이면 여사건부터 생각한다.'] },
        { k: 'word', h: '반대쪽으로 바꾸어 말하기',
          f: ['p3pairs', { rows: [['적어도 한 개는 앞면', '모두 뒷면'], ['적어도 한 명은 여학생', '모두 남학생'], ['두 눈이 서로 다르다', '두 눈이 서로 같다'], ['두 눈의 곱이 짝수', '두 눈이 모두 홀수'], ['서로 이웃하지 않는다', '서로 이웃한다']] }],
          t: ['왼쪽 사건의 확률을 구할 때 오른쪽 사건이 더 세기 쉬우면, 오른쪽의 확률을 구해서 1 에서 뺀다.', '곱이 짝수인 것의 반대쪽은 곱이 홀수인 것이고, 곱이 홀수이려면 곱하는 수가 모두 홀수여야 한다.'] },
        { k: 'walk', h: '동전 여러 개', q: '동전 4개를 동시에 던질 때, 적어도 한 개는 앞면이 나올 확률은?',
          steps: [['n(S) = 2 × 2 × 2 × 2 = 16', '동전마다 앞면과 뒷면의 2가지가 있다.'], ['여사건은 “4개 모두 뒷면”', '“적어도 한 개는 앞면”의 반대쪽은 앞면이 하나도 없는 것이다.'],
            ['모두 뒷면일 확률은 ' + fr(1, 16), '16가지 가운데 (뒤, 뒤, 뒤, 뒤) 의 1가지다.'], ['1 − ' + fr(1, 16) + ' = ' + fr(15, 16), '1 에서 여사건의 확률을 뺀다.']], a: fr(15, 16) },
        { k: 'walk', h: '공 꺼내기와 “적어도”', q: '빨간 공 4개, 흰 공 2개가 들어 있는 주머니에서 임의로 3개의 공을 동시에 꺼낼 때, 흰 공이 적어도 한 개 나올 확률은?',
          steps: [['여사건은 “3개 모두 빨간 공”', '흰 공이 적어도 한 개 나오는 것의 반대쪽은 흰 공이 하나도 없는 것이다.'],
            [NB('n(S) = ' + cn(6, 3) + ' =') + ' ' + NB(fr('6 × 5 × 4', '3 × 2 × 1') + ' = 20'), '공 6개에서 3개를 꺼내는 조합의 수다.'],
            ['모두 빨간 공인 경우의 수는 ' + NB(cn(4, 3) + ' = 4'), '빨간 공 4개에서 3개를 꺼낸다.'],
            ['모두 빨간 공일 확률은 ' + NB(fr(4, 20) + ' = ' + fr(1, 5)), '사건이 일어나는 경우의 수를 전체 경우의 수로 나눈다.'],
            ['1 − ' + fr(1, 5) + ' = ' + fr(4, 5), '1 에서 여사건의 확률을 뺀다.']], a: fr(4, 5) },
        { k: 'see', h: 'A 도 아니고 B 도 아닌 곳',
          f: function (v) { return ['p3venn', { on: [{ b: 'c', o: 'c' }, { a: 'c', o: 'c' }, { o: 'c' }][v] }]; },
          ctl: { k: 'tabs', o: [AC('A'), AC('B'), AC('A') + ' ∩ ' + AC('B')], v: 0 },
          t: function (v) {
            return [
              [AC('A') + ' 는 A 가 일어나지 않는 사건이다. ' + NB('벤 다이어그램에서는') + ' A 의 원 바깥 전체다.'],
              [AC('B') + ' 는 B 가 일어나지 않는 사건이다. B 의 원 바깥 전체다.'],
              ['A 의 원 바깥이면서 B 의 원 바깥인 곳은 두 원의 바깥뿐이다. A 도 일어나지 않고 B 도 일어나지 않는 사건은 A ∪ B 의 여사건이다.', [AC('A') + ' ∩ ' + AC('B') + ' = ' + AC('(A ∪ B)')], '그래서 다음이 성립한다.', [NB('P(' + AC('A') + ' ∩ ' + AC('B') + ') =') + ' ' + NB('1 − P(A ∪ B)')]]
            ][v];
          } },
        { k: 'walk', h: '여사건과 덧셈정리를 함께', q: '두 사건 A, B 에 대하여 P(A), P(A ∩ B), P(' + AC('A') + ' ∩ ' + AC('B') + ') 가 차례로 ' + fr(2, 5) + ', ' + fr(1, 5) + ', ' + fr(3, 10) + ' 일 때, P(B) 의 값은?',
          steps: [[NB('P(A ∪ B) =') + ' ' + NB('1 − ' + fr(3, 10) + ' = ' + fr(7, 10)), AC('A') + ' ∩ ' + AC('B') + ' 는 A ∪ B 의 여사건이다.', ['p3venn', { on: { o: 'c' }, val: { o: '3/10' } }]],
            [ADDF, '확률의 덧셈정리를 쓴다.'],
            [NB(fr(7, 10) + ' =') + ' ' + NB(fr(2, 5) + ' + P(B) − ' + fr(1, 5)), '아는 값을 넣는다.'],
            [NB('P(B) =') + ' ' + NB(fr(7, 10) + ' − ' + fr(2, 5) + ' + ' + fr(1, 5) + ' =') + ' ' + NB(fr(7, 10) + ' − ' + fr(4, 10) + ' + ' + fr(2, 10) + ' = ' + fr(1, 2)), '분모를 10 으로 통분해서 계산한다. ' + fr(5, 10) + ' 를 약분하면 ' + fr(1, 2) + ' 이다.']], a: fr(1, 2) },
        { k: 'walk', h: '이웃하지 않을 확률', q: UP('A, B 를 포함한 5명이 일렬로 설 때, A 와 B 가 서로 이웃하지 않을 확률은?'),
          steps: [['전체 경우의 수는 5! = 120', '5명이 한 줄로 서는 순열의 수다.'],
            [UP('A 와 B 가 이웃하는 경우의 수는 ') + NB('4! × 2 = 48'), UP('A 와 B 를 한 묶음으로 보면 4개를 세우는 4! = 24가지이고, 묶음 안에서 자리를 바꾸는 2가지를 곱한다.')],
            ['이웃할 확률은 ' + NB(fr(48, 120) + ' = ' + fr(2, 5)), '이웃하지 않는 경우보다 이웃하는 경우가 세기 쉽다.'],
            ['1 − ' + fr(2, 5) + ' = ' + fr(3, 5), '“이웃하지 않는다”는 “이웃한다”의 여사건이다.']], a: fr(3, 5) },
        { k: 'trap', h: '“적어도 한 개”를 곧바로 세다가', q: '빨간 공 3개, 흰 공 2개가 들어 있는 주머니에서 임의로 2개의 공을 동시에 꺼낼 때, 흰 공이 적어도 한 개 나올 확률은?',
          f: ['p3list', { it: RW, cols: 5, w: 52, h: 32, r: 10, on: onOf([3, 4, 5, 6, 7, 8, 9], 'c'), leg: [[['c', '흰 공이 적어도 한 개: 7가지']]] }],
          bad: '흰 공 2개 가운데 하나를 먼저 고르는 방법이 2가지, 남은 공 4개 가운데 하나를 고르는 방법이 4가지이므로 ' + NB('2 × 4 = 8가지') + '다. 전체는 ' + NB(cn(5, 2) + ' = 10가지') + '이므로 ' + NB(fr(8, 10) + ' = ' + fr(4, 5)) + ' 이다.',
          good: '흰 공 2개를 함께 꺼내는 경우를 2번 세었다. 어느 흰 공을 먼저 고른 것으로 보느냐에 따라 1번씩 세어진다. 여사건으로 풀면 모두 빨간 공인 경우가 ' + NB(cn(3, 2) + ' = 3가지') + '이므로 ' + NB('1 − ' + fr(3, 10) + ' = ' + fr(7, 10)) + ' 이다.',
          t: ['곧바로 세려면 흰 공이 1개인 경우 ' + NB('2 × 3 = 6가지') + '와 2개인 경우 1가지로 나누어야 한다. 합하면 ' + NB('6 + 1 = 7가지') + '이므로 확률은 ' + fr(7, 10) + ' 이고, 여사건으로 구한 값과 같다.'] }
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
