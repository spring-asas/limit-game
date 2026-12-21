// LIMIT 웹판 · 문제 생성기 (2028 수능 공통: 대수 · 미적분Ⅰ · 확률과 통계)
// 모든 문제는 주관식. 답은 정수·분수(또는 유한소수). 숫자는 암산 가능한 크기.
// 문제마다 { q: 문제(HTML), a: 정답 문자열, sol: 풀이 줄들(HTML), hint: 힌트, p: 검증용 값 }.
// tier 1 = 암산(한 줄 계산) · 2 = 개념 · 3 = 계산(두세 단계)
(function () {
  'use strict';
  // ── 유리수 ──
  function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a || 1; }
  function Q(n, d) { if (d === undefined) d = 1; if (d < 0) { n = -n; d = -d; } var g = gcd(n, d); return { n: n / g, d: d / g }; }
  function qs(x) { return x.d === 1 ? String(x.n) : x.n + '/' + x.d; }
  function qadd(a, b) { return Q(a.n * b.d + b.n * a.d, a.d * b.d); }
  function qmul(a, b) { return Q(a.n * b.n, a.d * b.d); }
  // 답 비교: "3/6" = "1/2", "0.5" = "1/2"
  function parse(s) {
    s = String(s).trim().replace(/−/g, '-');
    if (!s) return null;
    var m;
    if ((m = s.match(/^(-?\d+)\/(-?\d+)$/))) { if (+m[2] === 0) return null; return Q(+m[1], +m[2]); }
    if ((m = s.match(/^(-?)(\d*)\.(\d+)$/))) { var den = Math.pow(10, m[3].length); var v = (+(m[2] || 0)) * den + (+m[3]); return Q(m[1] ? -v : v, den); }
    if ((m = s.match(/^-?\d+$/))) return Q(+s, 1);
    return null;
  }
  function same(a, b) { var x = parse(a), y = parse(b); return !!(x && y && x.n === y.n && x.d === y.d); }

  // ── 표기 ──
  var M = '−';
  function fr(a, b) { return '<span class="fr"><span>' + a + '</span><span>' + b + '</span></span>'; }
  function fq(x) { return x.d === 1 ? sg(x.n) : (x.n < 0 ? M : '') + fr(Math.abs(x.n), x.d); }
  function sg(n) { return n < 0 ? M + Math.abs(n) : String(n); }
  function sup(e) { return '<sup>' + e + '</sup>'; }
  function v(x) { return '<i>' + x + '</i>'; }
  var X = v('x');
  // 다항식: c = [c0, c1, c2, ...]  (정수 또는 Q)
  function poly(c, x) {
    x = x || X; var s = '';
    for (var k = c.length - 1; k >= 0; k--) {
      var a = c[k]; if (typeof a === 'number') a = Q(a, 1);
      if (a.n === 0) continue;
      var neg = a.n < 0, ab = Q(Math.abs(a.n), a.d);
      var coef = (ab.n === 1 && ab.d === 1 && k > 0) ? '' : (ab.d === 1 ? String(ab.n) : fr(ab.n, ab.d));
      var term = coef + (k === 0 ? '' : x + (k > 1 ? sup(k) : ''));
      if (s === '') s = (neg ? M : '') + term; else s += (neg ? ' ' + M + ' ' : ' + ') + term;
    }
    return s || '0';
  }
  function pv(c, t) { var s = 0; for (var k = c.length - 1; k >= 0; k--) s = s * t + c[k]; return s; }
  function pd(c) { var r = []; for (var k = 1; k < c.length; k++) r.push(c[k] * k); return r.length ? r : [0]; }
  function lim(sub, body) { return '<span class="lim">lim<small>' + sub + '</small></span> ' + body; }
  function intg(a, b, body, dv) { return '<span class="int">∫<small class="ub">' + b + '</small><small class="lb">' + a + '</small></span>' + body + ' ' + (dv || 'd' + X); }
  function sig(a, b, body) { return '<span class="sig">Σ<small class="ub">' + b + '</small><small class="lb">' + a + '</small></span>' + body; }
  function rt(x) { return '√<span class="rt">' + x + '</span>'; }
  function par(s) { return '(' + s + ')'; }
  function cnr(n, r, ch) { return '<sub>' + n + '</sub>' + (ch || 'C') + '<sub>' + r + '</sub>'; }
  function ln(b, x) { return 'log<sub>' + b + '</sub>' + ' ' + x; }

  // ── 난수 ──
  var R = Math.random;
  function ri(a, b) { return a + Math.floor(R() * (b - a + 1)); }
  function pick(arr) { return arr[Math.floor(R() * arr.length)]; }
  function nz(a, b) { var x; do { x = ri(a, b); } while (x === 0); return x; }
  function fact(n) { var r = 1; for (var i = 2; i <= n; i++) r *= i; return r; }
  function C(n, r) { if (r < 0 || r > n) return 0; var x = 1; for (var i = 1; i <= r; i++) x = x * (n - r + i) / i; return Math.round(x); }
  function P(n, r) { var x = 1; for (var i = 0; i < r; i++) x *= (n - i); return x; }

  // ── 단원 ──
  var UNITS = [
    { id: 'A1', s: '대수', n: '지수와 로그' }, { id: 'A2', s: '대수', n: '지수함수와 로그함수' }, { id: 'A3', s: '대수', n: '삼각함수' },
    { id: 'A4', s: '대수', n: '사인법칙과 코사인법칙' }, { id: 'A5', s: '대수', n: '등차수열과 등비수열' }, { id: 'A6', s: '대수', n: '수열의 합' }, { id: 'A7', s: '대수', n: '수학적 귀납법' },
    { id: 'C1', s: '미적분Ⅰ', n: '함수의 극한' }, { id: 'C2', s: '미적분Ⅰ', n: '함수의 연속' }, { id: 'C3', s: '미적분Ⅰ', n: '미분계수와 도함수' },
    { id: 'C4', s: '미적분Ⅰ', n: '도함수의 활용' }, { id: 'C5', s: '미적분Ⅰ', n: '부정적분과 정적분' }, { id: 'C6', s: '미적분Ⅰ', n: '정적분의 활용' },
    { id: 'P1', s: '확률과 통계', n: '순열과 조합' }, { id: 'P2', s: '확률과 통계', n: '이항정리' }, { id: 'P3', s: '확률과 통계', n: '확률의 뜻과 활용' },
    { id: 'P4', s: '확률과 통계', n: '조건부확률' }, { id: 'P5', s: '확률과 통계', n: '확률분포' }, { id: 'P6', s: '확률과 통계', n: '통계적 추정' }
  ];

  var G = {};   // G[단원] = [ {id, t, f} ]
  function add(u, id, t, f) { (G[u] = G[u] || []).push({ id: u + '.' + id, u: u, t: t, f: f }); }
  function ans(x) { return typeof x === 'number' ? String(x) : qs(x); }

  // ════════ 대수 ════════
  // A1 지수와 로그
  add('A1', 'pow', 1, function () {
    var o = pick([[2, 2], [2, 3], [2, 4], [2, 5], [3, 2], [3, 3], [3, 4], [5, 2], [4, 3]]), k = o[0], n = o[1];
    var m; do { m = ri(1, n + 1); } while (m % n === 0 || Math.pow(k, m) > 250);
    var base = Math.pow(k, n), val = Math.pow(k, m);
    return { q: base + sup(fr(m, n)) + ' 의 값은?', a: String(val), p: { base: base, m: m, n: n },
      hint: base + ' 를 ' + k + sup(n) + ' 으로 바꿔 봐.',
      sol: [base + sup(fr(m, n)) + ' = (' + k + sup(n) + ')' + sup(fr(m, n)) + ' = ' + k + sup(n + '×' + fr(m, n)) + ' = ' + k + sup(m) + ' = ' + val] };
  });
  add('A1', 'logsum', 2, function () {
    var b = pick([2, 3]), s = pick(b === 2 ? [3, 5] : [2, 5]), s2 = pick(b === 2 ? [3, 5, 7] : [2, 4, 7]);
    var i = ri(1, 3), j = ri(0, 2), x = Math.pow(b, i) * s, y = Math.pow(b, j) * s2, z = s * s2;
    if (y === 1 || x === z) { y = y * b; j++; }
    var p = i + j;
    return { q: ln(b, x) + ' + ' + ln(b, y) + ' ' + M + ' ' + ln(b, z) + ' 의 값은?', a: String(p), p: { b: b, x: x, y: y, z: z },
      hint: '로그의 덧셈은 곱, 뺄셈은 나눗셈으로 합쳐.',
      sol: ['= ' + ln(b, par(fr(x + '×' + y, z))) + ' = ' + ln(b, x * y / z), x * y / z + ' = ' + b + sup(p) + ' 이므로 값은 ' + p] };
  });
  add('A1', 'recip', 3, function () {
    var k = ri(3, 7);
    return { q: v('a') + ' &gt; 0 이고 ' + v('a') + sup(fr(1, 2)) + ' + ' + v('a') + sup(M + fr(1, 2)) + ' = ' + k + ' 일 때, ' + v('a') + ' + ' + v('a') + sup(M + '1') + ' 의 값은?',
      a: String(k * k - 2), p: { k: k }, hint: '양변을 제곱해 봐. 가운데 항은 a¹ᐟ²·a⁻¹ᐟ² = 1.',
      sol: ['양변을 제곱: ' + v('a') + ' + 2 + ' + v('a') + sup(M + '1') + ' = ' + k * k, v('a') + ' + ' + v('a') + sup(M + '1') + ' = ' + k * k + ' ' + M + ' 2 = ' + (k * k - 2)] };
  });
  add('A1', 'chg', 2, function () {
    var b = pick([2, 3]), m, n; do { m = ri(2, 4); n = ri(2, 4); } while (n * m > (b === 2 ? 10 : 6)); var x = Math.pow(b, m), y = Math.pow(b, n * m);
    return { q: ln(x, y) + ' 의 값은?', a: String(n), p: { x: x, y: y },
      hint: '밑과 진수를 모두 ' + b + '의 거듭제곱으로.',
      sol: [ln(x, y) + ' = ' + fr(ln(b, y), ln(b, x)) + ' = ' + fr(n * m, m) + ' = ' + n] };
  });
  // A2 지수함수와 로그함수
  add('A2', 'eq', 1, function () {
    var b = pick([2, 3]), k = ri(1, 4), x = ri(1, 4), rhs = Math.pow(b, x + k);
    return { q: b + sup(X + ' + ' + k) + ' = ' + rhs + ' 을 만족시키는 ' + X + ' 의 값은?', a: String(x), p: { b: b, k: k, rhs: rhs },
      hint: rhs + ' 를 ' + b + '의 거듭제곱으로.', sol: [rhs + ' = ' + b + sup(x + k) + ' 이므로 ' + X + ' + ' + k + ' = ' + (x + k), X + ' = ' + x] };
  });
  add('A2', 'max', 2, function () {
    var p = ri(-2, 2), q = ri(-5, 5), a = ri(-1, 1), b = a + ri(2, 3);
    var val = Math.pow(2, b - p) + q;
    if (b - p < 0) return G.A2[1].f();
    return { q: '닫힌구간 [' + sg(a) + ', ' + b + '] 에서 함수 ' + v('y') + ' = 2' + sup(X + (p ? (p > 0 ? ' ' + M + ' ' + p : ' + ' + (-p)) : '')) + (q ? (q > 0 ? ' + ' + q : ' ' + M + ' ' + (-q)) : '') + ' 의 최댓값은?',
      a: String(val), p: { p: p, q: q, b: b }, hint: '밑이 1보다 크면 증가함수야. 최댓값은 오른쪽 끝.',
      sol: ['밑 2 &gt; 1 이므로 증가함수, ' + X + ' = ' + b + ' 에서 최대', '2' + sup(b - p) + (q ? ' + ' + sg(q) : '') + ' = ' + val] };
  });
  add('A2', 'ineq', 2, function () {
    var b = pick([2, 3]), k = ri(1, 3), rhs = Math.pow(b, k);
    // (1/b)^x > b^k  →  x < -k → 가장 큰 정수 -k-1
    return { q: par(fr(1, b)) + sup(X) + ' &gt; ' + rhs + ' 을 만족시키는 정수 ' + X + ' 의 최댓값은?', a: String(-k - 1), p: { b: b, k: k },
      hint: '(1/' + b + ')' + sup('x') + ' = ' + b + sup(M + 'x') + '.', sol: [b + sup(M + X) + ' &gt; ' + b + sup(k) + ' 에서 밑이 1보다 크므로 ' + M + X + ' &gt; ' + k, X + ' &lt; ' + M + k + ' → 정수 최댓값 ' + (-k - 1)] };
  });
  add('A2', 'logcnt', 3, function () {
    var a = ri(-3, 3), m = ri(1, 2), k = m + ri(1, 2);
    var lo = a + Math.pow(2, m), hi = a + Math.pow(2, k), cnt = hi - lo;
    return { q: m + ' &lt; ' + ln(2, par(X + (a ? (a > 0 ? ' ' + M + ' ' + a : ' + ' + (-a)) : ''))) + ' ≤ ' + k + ' 을 만족시키는 정수 ' + X + ' 의 개수는?',
      a: String(cnt), p: { a: a, m: m, k: k }, hint: '진수 조건과 함께, 2' + sup('m') + ' &lt; 진수 ≤ 2' + sup('k') + ' 로 바꿔.',
      sol: ['2' + sup(m) + ' &lt; ' + X + ' ' + M + ' ' + sg(a) + ' ≤ 2' + sup(k), lo + ' &lt; ' + X + ' ≤ ' + hi, '정수는 ' + (lo + 1) + ' 부터 ' + hi + ' 까지 ' + cnt + ' 개'] };
  });
  // A3 삼각함수
  var SIN6 = [0, Q(1, 2), null, Q(1), null, Q(1, 2), Q(0), Q(-1, 2), null, Q(-1), null, Q(-1, 2)];
  var COS6 = [Q(1), null, Q(1, 2), Q(0), Q(-1, 2), null, Q(-1), null, Q(-1, 2), Q(0), Q(1, 2), null];
  SIN6[0] = Q(0);
  function ang6(k) { if (k === 0) return '0'; var g = gcd(k, 6), n = k / g, d = 6 / g; return d === 1 ? (n === 1 ? 'π' : n + 'π') : fr((n === 1 ? '' : n) + 'π', d); }
  add('A3', 'val', 1, function () {
    var k1, k2; do { k1 = ri(1, 11); } while (!SIN6[k1]); do { k2 = ri(1, 11); } while (!COS6[k2]);
    var r = qadd(SIN6[k1], COS6[k2]);
    return { q: 'sin ' + ang6(k1) + ' + cos ' + ang6(k2) + ' 의 값은?', a: qs(r), p: { k1: k1, k2: k2 },
      hint: '단위원에서 각의 위치(사분면)부터.', sol: ['sin ' + ang6(k1) + ' = ' + fq(SIN6[k1]) + ', cos ' + ang6(k2) + ' = ' + fq(COS6[k2]), '합은 ' + fq(r)] };
  });
  add('A3', 'mm', 2, function () {
    var a = nz(-4, 4), b = ri(1, 4), c = ri(-3, 5);
    var Mx = Math.abs(a) + c, mn = -Math.abs(a) + c;
    return { q: '함수 ' + v('y') + ' = ' + (a === 1 ? '' : a === -1 ? M : sg(a)) + 'sin ' + (b === 1 ? '' : b) + X + (c ? (c > 0 ? ' + ' + c : ' ' + M + ' ' + (-c)) : '') + ' 의 최댓값을 ' + v('M') + ', 최솟값을 ' + v('m') + ' 이라 할 때, ' + v('M') + v('m') + ' 의 값은?',
      a: String(Mx * mn), p: { a: a, c: c }, hint: '−1 ≤ sin ≤ 1. 계수의 절댓값만큼 위아래로 흔들려.',
      sol: [v('M') + ' = |' + a + '| + ' + sg(c) + ' = ' + Mx + ', ' + v('m') + ' = ' + M + '|' + a + '| + ' + sg(c) + ' = ' + mn, v('M') + v('m') + ' = ' + Mx * mn] };
  });
  add('A3', 'sc', 3, function () {
    var o = pick([[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [1, 5], [2, 5], [3, 5], [4, 5]]), s = Q(o[0], o[1]);
    // sinθ+cosθ = s → sinθcosθ = (s²−1)/2
    var r = Q(o[0] * o[0] - o[1] * o[1], 2 * o[1] * o[1]);
    return { q: 'sin θ + cos θ = ' + fq(s) + ' 일 때, sin θ cos θ 의 값은?', a: qs(r), p: { s: o },
      hint: '양변 제곱. sin²θ + cos²θ = 1.', sol: ['1 + 2 sin θ cos θ = ' + fq(qmul(s, s)), 'sin θ cos θ = ' + fq(r)] };
  });
  add('A3', 'eqsum', 3, function () {
    var o = pick([['sin', '1/2', 1], ['sin', '-1/2', 3], ['cos', '1/2', 2], ['cos', '-1/2', 2], ['sin', '1', 0.5], ['cos', '-1', 1]]);
    var rr = o[1] === '1' || o[1] === '-1';
    if (rr) o = pick([['sin', '1/2', 1], ['sin', '-1/2', 3], ['cos', '1/2', 2], ['cos', '-1/2', 2]]);
    var val = o[1].indexOf('/') > 0 ? fq(parse(o[1])) : o[1];
    return { q: '0 ≤ ' + X + ' &lt; 2π 에서 방정식 ' + o[0] + ' ' + X + ' = ' + val + ' 의 모든 해의 합이 ' + v('k') + 'π 일 때, ' + v('k') + ' 의 값은?',
      a: String(o[2]), p: { f: o[0], c: o[1] }, hint: '단위원에서 그 값을 갖는 두 각을 찾아.',
      sol: [{ 'sin1/2': 'π/6, 5π/6 → 합 π', 'sin-1/2': '7π/6, 11π/6 → 합 3π', 'cos1/2': 'π/3, 5π/3 → 합 2π', 'cos-1/2': '2π/3, 4π/3 → 합 2π' }[o[0] + o[1]], v('k') + ' = ' + o[2]] };
  });
  // A4 사인·코사인법칙
  add('A4', 'R', 1, function () {
    var A = pick([30, 90, 150]), a = ri(1, 6) * 2, s = A === 90 ? 1 : 0.5, R2 = a / (2 * s);
    return { q: '삼각형 ABC 에서 ' + v('a') + ' = ' + a + ', A = ' + A + '° 일 때, 외접원의 반지름의 길이는?', a: String(R2), p: { a: a, A: A },
      hint: '사인법칙: a / sin A = 2R.', sol: [fr(a, 'sin ' + A + '°') + ' = 2' + v('R'), a + ' ÷ ' + (s === 1 ? '1' : fr(1, 2)) + ' = ' + 2 * R2 + ' = 2' + v('R') + ' → ' + v('R') + ' = ' + R2] };
  });
  add('A4', 'cos', 2, function () {
    var o = pick([[3, 8, 60, 7], [5, 8, 60, 7], [8, 15, 60, 13], [7, 15, 60, 13], [5, 21, 60, 19], [16, 21, 60, 19], [3, 5, 120, 7], [7, 8, 120, 13], [5, 16, 120, 19], [6, 10, 120, 14], [6, 16, 60, 14]]);
    var c = o[2] === 60 ? '1/2' : '−1/2';
    return { q: '삼각형 ABC 에서 ' + v('b') + ' = ' + o[0] + ', ' + v('c') + ' = ' + o[1] + ', A = ' + o[2] + '° 일 때, ' + v('a') + ' 의 값은?', a: String(o[3]), p: { b: o[0], c: o[1], A: o[2] },
      hint: '코사인법칙: a² = b² + c² − 2bc cos A.', sol: [v('a') + sup(2) + ' = ' + o[0] * o[0] + ' + ' + o[1] * o[1] + ' ' + M + ' 2·' + o[0] + '·' + o[1] + '·(' + c + ') = ' + o[3] * o[3], v('a') + ' = ' + o[3]] };
  });
  add('A4', 'cosA', 3, function () {
    var a, b, c; do { a = ri(3, 9); b = ri(3, 9); c = ri(3, 9); } while (a >= b + c || b >= a + c || c >= a + b || (b * b + c * c - a * a) === 0);
    var r = Q(b * b + c * c - a * a, 2 * b * c);
    return { q: '세 변의 길이가 ' + v('a') + ' = ' + a + ', ' + v('b') + ' = ' + b + ', ' + v('c') + ' = ' + c + ' 인 삼각형 ABC 에서 cos A 의 값은?', a: qs(r), p: { a: a, b: b, c: c },
      hint: 'cos A = (b² + c² − a²) / 2bc.', sol: ['cos A = ' + fr(b * b + ' + ' + c * c + ' ' + M + ' ' + a * a, '2·' + b + '·' + c) + ' = ' + fq(r)] };
  });
  add('A4', 'area', 2, function () {
    var b = ri(2, 9), c = ri(2, 9) * 2, A = pick([30, 150]);
    return { q: '삼각형 ABC 에서 ' + v('b') + ' = ' + b + ', ' + v('c') + ' = ' + c + ', A = ' + A + '° 일 때, 삼각형의 넓이는?', a: qs(Q(b * c, 4)), p: { b: b, c: c, A: A },
      hint: '넓이 = ½ bc sin A.', sol: [fr(1, 2) + '·' + b + '·' + c + '·sin ' + A + '° = ' + fr(1, 2) + '·' + b * c + '·' + fr(1, 2) + ' = ' + fq(Q(b * c, 4))] };
  });
  // A5 등차·등비
  add('A5', 'ar1', 1, function () {
    var a = ri(-5, 9), d = nz(-4, 5), n = ri(5, 12);
    return { q: '첫째항이 ' + sg(a) + ', 공차가 ' + sg(d) + ' 인 등차수열의 제' + n + '항은?', a: String(a + (n - 1) * d), p: { a: a, d: d, n: n },
      hint: '일반항 a + (n − 1)d.', sol: [sg(a) + ' + (' + n + ' ' + M + ' 1)·' + par(sg(d)) + ' = ' + (a + (n - 1) * d)] };
  });
  add('A5', 'ar2', 2, function () {
    var a = ri(-5, 9), d = nz(-3, 4), i = ri(2, 4), j = i + ri(3, 5), k = j + ri(2, 5);
    var ai = a + (i - 1) * d, aj = a + (j - 1) * d, ak = a + (k - 1) * d;
    return { q: '등차수열 {' + v('a') + '<sub>' + v('n') + '</sub>} 에서 ' + v('a') + '<sub>' + i + '</sub> = ' + sg(ai) + ', ' + v('a') + '<sub>' + j + '</sub> = ' + sg(aj) + ' 일 때, ' + v('a') + '<sub>' + k + '</sub> 의 값은?',
      a: String(ak), p: { a: a, d: d, k: k }, hint: '두 항의 차 = (항 번호 차) × 공차.',
      sol: ['공차 = ' + fr(sg(aj) + ' ' + M + ' ' + par(sg(ai)), j - i) + ' = ' + sg(d), v('a') + '<sub>' + k + '</sub> = ' + sg(aj) + ' + ' + (k - j) + '·' + par(sg(d)) + ' = ' + ak] };
  });
  add('A5', 'ge2', 2, function () {
    var a = nz(-3, 3), r = pick([2, -2, 3]), i = 2, j = 5;
    var ai = a * Math.pow(r, i - 1), aj = a * Math.pow(r, j - 1), k = pick([3, 4, 6]), ak = a * Math.pow(r, k - 1);
    if (Math.abs(ak) > 1000) k = 4, ak = a * Math.pow(r, 3);
    return { q: '등비수열 {' + v('a') + '<sub>' + v('n') + '</sub>} 에서 ' + v('a') + '<sub>2</sub> = ' + sg(ai) + ', ' + v('a') + '<sub>5</sub> = ' + sg(aj) + ' 일 때, ' + v('a') + '<sub>' + k + '</sub> 의 값은? (공비는 실수)',
      a: String(ak), p: { a: a, r: r, k: k }, hint: 'a₅ / a₂ = r³.',
      sol: [v('r') + sup(3) + ' = ' + fr(sg(aj), sg(ai)) + ' = ' + r * r * r + ' → ' + v('r') + ' = ' + sg(r), v('a') + '<sub>' + k + '</sub> = ' + sg(ai) + '·' + par(sg(r)) + sup(k - 2) + ' = ' + ak] };
  });
  add('A5', 'sum', 3, function () {
    if (R() < 0.5) {
      var a = ri(-3, 6), d = nz(-2, 4), n = ri(6, 12), S = n * (2 * a + (n - 1) * d) / 2;
      return { q: '첫째항 ' + sg(a) + ', 공차 ' + sg(d) + ' 인 등차수열의 첫째항부터 제' + n + '항까지의 합은?', a: String(S), p: { a: a, d: d, n: n, g: 0 },
        hint: 'S = n{2a + (n − 1)d} / 2.', sol: [fr(n + '{2·' + par(sg(a)) + ' + ' + (n - 1) + '·' + par(sg(d)) + '}', 2) + ' = ' + S] };
    }
    var a2 = ri(1, 3), r = pick([2, 3]), n2 = r === 2 ? ri(4, 7) : ri(3, 5), S2 = a2 * (Math.pow(r, n2) - 1) / (r - 1);
    return { q: '첫째항 ' + a2 + ', 공비 ' + r + ' 인 등비수열의 첫째항부터 제' + n2 + '항까지의 합은?', a: String(S2), p: { a: a2, r: r, n: n2, g: 1 },
      hint: 'S = a(rⁿ − 1)/(r − 1).', sol: [fr(a2 + '(' + r + sup(n2) + ' ' + M + ' 1)', r + ' ' + M + ' 1') + ' = ' + S2] };
  });
  // A6 수열의 합
  add('A6', 'lin', 1, function () {
    var a = nz(-3, 4), b = ri(-5, 5), n = ri(5, 10), S = a * n * (n + 1) / 2 + b * n;
    return { q: sig(v('k') + '=1', n, par(poly([b, a], v('k')))) + ' 의 값은?', a: String(S), p: { a: a, b: b, n: n },
      hint: 'Σk = n(n+1)/2, Σ상수 = 상수×n.', sol: [sg(a) + '·' + fr(n + '·' + (n + 1), 2) + ' + ' + par(sg(b)) + '·' + n + ' = ' + S] };
  });
  add('A6', 'prop', 2, function () {
    var n = ri(5, 10), S = ri(-6, 20), T = ri(1, 30), p = nz(-3, 4), q = ri(-4, 5);
    return { q: sig(v('k') + '=1', n, v('a') + '<sub>' + v('k') + '</sub>') + ' = ' + sg(S) + ' 일 때, ' + sig(v('k') + '=1', n, par(poly([q, p], v('a') + '<sub>' + v('k') + '</sub>'))) + ' 의 값은?',
      a: String(p * S + q * n), p: { n: n, S: S, p: p, q: q }, hint: 'Σ 는 쪼갤 수 있어. 상수의 합은 상수 × 항의 개수.',
      sol: [sg(p) + '·' + par(sg(S)) + ' + ' + par(sg(q)) + '·' + n + ' = ' + (p * S + q * n)] };
  });
  add('A6', 'sq', 2, function () {
    var n = ri(4, 9), c = ri(-3, 3), S = n * (n + 1) * (2 * n + 1) / 6 + c * n * (n + 1) / 2;
    return { q: sig(v('k') + '=1', n, par(poly([0, c, 1], v('k')))) + ' 의 값은?', a: String(S), p: { n: n, c: c },
      hint: 'Σk² = n(n+1)(2n+1)/6.', sol: [fr(n + '·' + (n + 1) + '·' + (2 * n + 1), 6) + (c ? ' + ' + par(sg(c)) + '·' + fr(n + '·' + (n + 1), 2) : '') + ' = ' + S] };
  });
  add('A6', 'tele', 3, function () {
    var n = ri(5, 20);
    if (R() < 0.5) return { q: sig(v('k') + '=1', n, fr(1, v('k') + '(' + v('k') + ' + 1)')) + ' 의 값은?', a: qs(Q(n, n + 1)), p: { n: n, g: 0 },
      hint: '1/k(k+1) = 1/k − 1/(k+1). 중간이 다 지워져.', sol: ['= ' + par('1 ' + M + ' ' + fr(1, 2)) + ' + ' + par(fr(1, 2) + ' ' + M + ' ' + fr(1, 3)) + ' + … + ' + par(fr(1, n) + ' ' + M + ' ' + fr(1, n + 1)), '= 1 ' + M + ' ' + fr(1, n + 1) + ' = ' + fq(Q(n, n + 1))] };
    return { q: sig(v('k') + '=1', n, fr(2, '(2' + v('k') + ' ' + M + ' 1)(2' + v('k') + ' + 1)')) + ' 의 값은?', a: qs(Q(2 * n, 2 * n + 1)), p: { n: n, g: 1 },
      hint: '2/(2k−1)(2k+1) = 1/(2k−1) − 1/(2k+1).', sol: ['= 1 ' + M + ' ' + fr(1, 2 * n + 1) + ' = ' + fq(Q(2 * n, 2 * n + 1))] };
  });
  // A7 수학적 귀납법 · 귀납적으로 정의된 수열
  add('A7', 'rec1', 1, function () {
    var a = ri(1, 4), p = pick([2, 3]), q = ri(-2, 2), n = 4, x = a;
    for (var i = 1; i < n; i++) x = p * x + q;
    return { q: v('a') + '<sub>1</sub> = ' + a + ', ' + v('a') + '<sub>' + v('n') + '+1</sub> = ' + p + v('a') + '<sub>' + v('n') + '</sub>' + (q ? (q > 0 ? ' + ' + q : ' ' + M + ' ' + (-q)) : '') + ' 일 때, ' + v('a') + '<sub>4</sub> 의 값은?', a: String(x), p: { a: a, p: p, q: q },
      hint: 'n = 1, 2, 3 을 차례로 넣어.', sol: (function () { var s = [], y = a; for (var i = 1; i < 4; i++) { var z = p * y + q; s.push(v('a') + '<sub>' + (i + 1) + '</sub> = ' + p + '·' + y + (q ? ' + ' + sg(q) : '') + ' = ' + z); y = z; } return s; })() };
  });
  add('A7', 'rec2', 2, function () {
    var a = ri(1, 5), m = ri(6, 12), val = a + m * (m - 1) / 2;
    return { q: v('a') + '<sub>1</sub> = ' + a + ', ' + v('a') + '<sub>' + v('n') + '+1</sub> = ' + v('a') + '<sub>' + v('n') + '</sub> + ' + v('n') + ' 일 때, ' + v('a') + '<sub>' + m + '</sub> 의 값은?', a: String(val), p: { a: a, m: m },
      hint: 'a_m = a₁ + (1 + 2 + … + (m−1)).', sol: [v('a') + '<sub>' + m + '</sub> = ' + a + ' + ' + sig(v('k') + '=1', m - 1, v('k')) + ' = ' + a + ' + ' + fr((m - 1) + '·' + m, 2) + ' = ' + val] };
  });
  add('A7', 'rec3', 3, function () {
    var a = ri(3, 15), k = ri(5, 7), x = a, path = [x];
    for (var i = 1; i < k; i++) { x = x % 2 === 0 ? x / 2 : x + 3; path.push(x); }
    return { q: v('a') + '<sub>1</sub> = ' + a + ' 이고, ' + v('a') + '<sub>' + v('n') + '+1</sub> = ' + v('a') + '<sub>' + v('n') + '</sub>/2 (' + v('a') + '<sub>' + v('n') + '</sub> 이 짝수), ' + v('a') + '<sub>' + v('n') + '</sub> + 3 (' + v('a') + '<sub>' + v('n') + '</sub> 이 홀수) 일 때, ' + v('a') + '<sub>' + k + '</sub> 의 값은?',
      a: String(x), p: { a: a, k: k }, hint: '짝홀을 확인하며 하나씩 구해.', sol: [path.join(' → ')] };
  });

  // ════════ 미적분Ⅰ ════════
  add('C1', 'sub', 1, function () {
    var c = [ri(-5, 5), ri(-4, 4), nz(-3, 3)], a = ri(-3, 3);
    return { q: lim(X + '→' + sg(a), par(poly(c))) + ' 의 값은?', a: String(pv(c, a)), p: { c: c, a: a },
      hint: '다항함수는 그냥 대입.', sol: [poly(c).replace(/<i>x<\/i>/g, par(sg(a))) + ' = ' + pv(c, a)] };
  });
  add('C1', 'zz', 2, function () {
    var r = ri(-4, 4), s = ri(-5, 5); if (r === s) s++;
    // (x−r)(x−s)/(x−r) → r − s
    var num = [r * s, -(r + s), 1];
    return { q: lim(X + '→' + sg(r), fr(poly(num), poly([-r, 1]))) + ' 의 값은?', a: String(r - s), p: { r: r, s: s },
      hint: '대입하면 0/0. 분자를 인수분해해서 약분.', sol: ['분자 = ' + par(poly([-r, 1])) + par(poly([-s, 1])), '약분 후 ' + poly([-s, 1]) + ' 에 ' + X + ' = ' + sg(r) + ' 대입 → ' + (r - s)] };
  });
  add('C1', 'inf', 2, function () {
    var p = nz(-6, 6), q = nz(1, 4), deg = pick([1, 2, 3]);
    var num = [ri(-5, 5)], den = [ri(1, 5)]; for (var i = 1; i < deg; i++) { num.push(ri(-4, 4)); den.push(ri(-4, 4)); } num.push(p); den.push(q);
    return { q: lim(X + '→∞', fr(poly(num), poly(den))) + ' 의 값은?', a: qs(Q(p, q)), p: { num: num, den: den },
      hint: '분모의 최고차항으로 분자·분모를 나눠.', sol: ['최고차항이 같으므로 극한값 = 최고차항 계수의 비 = ' + fq(Q(p, q))] };
  });
  add('C1', 'ab', 3, function () {
    var r = nz(-3, 3), L = ri(-5, 6), a = L - 2 * r, b = -r * r - a * r;
    return { q: lim(X + '→' + sg(r), fr(X + sup(2) + ' + ' + v('a') + X + ' + ' + v('b'), poly([-r, 1]))) + ' = ' + sg(L) + ' 일 때, 상수 ' + v('a') + ', ' + v('b') + ' 에 대하여 ' + v('a') + ' + ' + v('b') + ' 의 값은?',
      a: String(a + b), p: { r: r, L: L }, hint: '분모 → 0 이고 극한값이 있으면 분자 → 0.',
      sol: ['분자에 ' + X + ' = ' + sg(r) + ' 대입하면 0: ' + r * r + ' + ' + sg(r) + v('a') + ' + ' + v('b') + ' = 0', '분자 = (' + poly([-r, 1]) + ')(' + X + ' + ' + par(sg(r) + ' + ' + v('a')) + ') → 극한값 ' + 2 * r + ' + ' + v('a') + ' = ' + L, v('a') + ' = ' + a + ', ' + v('b') + ' = ' + b + ' → ' + (a + b)] };
  });
  add('C1', 'rt', 3, function () {
    var p = nz(-8, 8);
    return { q: lim(X + '→∞', par(rt(poly([0, p, 1])) + ' ' + M + ' ' + X)) + ' 의 값은?', a: qs(Q(p, 2)), p: { p: p },
      hint: '∞ − ∞ 꼴. 분자를 유리화해.', sol: ['= ' + fr(sg(p) + X, rt(poly([0, p, 1])) + ' + ' + X) + ' = ' + fr(sg(p), rt('1 + ' + fr(sg(p), X)) + ' + 1'), '→ ' + fr(sg(p), 2) + ' = ' + fq(Q(p, 2))] };
  });
  add('C2', 'pw', 1, function () {
    var r = ri(-2, 3), m = nz(-3, 3), k = ri(-4, 4), a = m * r + k - r;
    // x<r: x + a ;  x≥r: m x + k
    return { q: '함수 ' + v('f') + '(' + X + ') = { ' + X + ' + ' + v('a') + ' (' + X + ' &lt; ' + sg(r) + '), ' + poly([k, m]) + ' (' + X + ' ≥ ' + sg(r) + ') } 가 실수 전체에서 연속일 때, 상수 ' + v('a') + ' 의 값은?',
      a: String(a), p: { r: r, m: m, k: k }, hint: '이어지는 점에서 좌극한 = 우극한 = 함숫값.', sol: [sg(r) + ' + ' + v('a') + ' = ' + poly([k, m]).replace(/<i>x<\/i>/g, par(sg(r))) + ' = ' + (m * r + k), v('a') + ' = ' + a] };
  });
  add('C2', 'hole', 2, function () {
    var r = nz(-4, 4), s = ri(-4, 4);
    return { q: '함수 ' + v('f') + '(' + X + ') = { ' + fr(poly([-r * s, s - r, 1]), poly([-r, 1])) + ' (' + X + ' ≠ ' + sg(r) + '), ' + v('k') + ' (' + X + ' = ' + sg(r) + ') } 가 ' + X + ' = ' + sg(r) + ' 에서 연속일 때, ' + v('k') + ' 의 값은?',
      a: String(r + s), p: { r: r, s: s }, hint: '연속이면 함숫값 = 극한값.', sol: ['분자 = (' + poly([-r, 1]) + ')(' + poly([s, 1]) + ')', v('k') + ' = ' + lim(X + '→' + sg(r), par(poly([s, 1]))) + ' = ' + (r + s)] };
  });
  add('C2', 'prod', 3, function () {
    var r = nz(-3, 3), s = ri(-4, 4), a = s - r, c = -r * s;
    return { q: '다항함수 ' + v('f') + '(' + X + ') 가 모든 실수 ' + X + ' 에 대하여 (' + poly([-r, 1]) + ')' + v('f') + '(' + X + ') = ' + X + sup(2) + ' + ' + v('a') + X + (c ? (c > 0 ? ' + ' + c : ' ' + M + ' ' + (-c)) : '') + ' 를 만족시킬 때, ' + v('f') + '(' + sg(r) + ') 의 값은? (' + v('a') + ' 는 상수)',
      a: String(r + s), p: { r: r, s: s }, hint: 'x = ' + r + ' 을 대입하면 좌변이 0. 그걸로 a 부터.',
      sol: [X + ' = ' + sg(r) + ' 대입: 0 = ' + r * r + ' + ' + sg(r) + v('a') + ' + ' + sg(c) + ' → ' + v('a') + ' = ' + a, X + sup(2) + ' + ' + sg(a) + X + ' + ' + sg(c) + ' = (' + poly([-r, 1]) + ')(' + poly([s, 1]) + ') → ' + v('f') + '(' + X + ') = ' + poly([s, 1]), v('f') + '(' + sg(r) + ') = ' + (r + s)] };
  });
  add('C3', 'dv', 1, function () {
    var c = [ri(-5, 5), ri(-5, 5), ri(-3, 3), nz(-2, 2)], k = ri(-2, 2), d = pd(c);
    return { q: v('f') + '(' + X + ') = ' + poly(c) + ' 일 때, ' + v('f') + "′(" + sg(k) + ') 의 값은?', a: String(pv(d, k)), p: { c: c, k: k },
      hint: '(xⁿ)′ = nxⁿ⁻¹.', sol: [v('f') + "′(" + X + ') = ' + poly(d), v('f') + "′(" + sg(k) + ') = ' + pv(d, k)] };
  });
  add('C3', 'hlim', 2, function () {
    var c = [ri(-5, 5), ri(-4, 4), nz(-3, 3)], a = ri(-2, 3), p = ri(1, 3), q = ri(0, 2), fp = pv(pd(c), a);
    var num = v('f') + '(' + sg(a) + ' + ' + (p === 1 ? '' : p) + v('h') + ') ' + M + ' ' + v('f') + '(' + sg(a) + (q ? ' ' + M + ' ' + (q === 1 ? '' : q) + v('h') : '') + ')';
    return { q: v('f') + '(' + X + ') = ' + poly(c) + ' 일 때, ' + lim(v('h') + '→0', fr(num, v('h'))) + ' 의 값은?', a: String((p + q) * fp), p: { c: c, a: a, p: p, q: q },
      hint: '미분계수의 정의 꼴로 쪼개. 앞뒤 계수를 더해.', sol: ['= (' + p + ' + ' + q + ')' + v('f') + "′(" + sg(a) + ')', v('f') + "′(" + X + ') = ' + poly(pd(c)) + ', ' + v('f') + "′(" + sg(a) + ') = ' + fp, '답 ' + (p + q) * fp] };
  });
  add('C3', 'prod', 3, function () {
    var a = ri(-3, 3), b = nz(-3, 3), c = ri(-4, 4), k = ri(-2, 2);
    // f = (x²+a)(bx+c),  f' = 2x(bx+c) + b(x²+a)
    var val = 2 * k * (b * k + c) + b * (k * k + a);
    return { q: v('f') + '(' + X + ') = (' + poly([a, 0, 1]) + ')(' + poly([c, b]) + ') 일 때, ' + v('f') + "′(" + sg(k) + ') 의 값은?', a: String(val), p: { a: a, b: b, c: c, k: k },
      hint: '곱의 미분: (gh)′ = g′h + gh′.', sol: [v('f') + "′(" + X + ') = 2' + X + '(' + poly([c, b]) + ') + ' + sg(b) + '(' + poly([a, 0, 1]) + ')', X + ' = ' + sg(k) + ' 대입 → ' + val] };
  });
  add('C3', 'diffab', 3, function () {
    var p = nz(-3, 3), a = 2 + p, b = 1 + p - a; // f(x)=x²+px (x<1), ax+b (x≥1): 미분가능 → a=2+p, b=1+p−a
    return { q: '함수 ' + v('f') + '(' + X + ') = { ' + poly([0, p, 1]) + ' (' + X + ' &lt; 1), ' + v('a') + X + ' + ' + v('b') + ' (' + X + ' ≥ 1) } 가 ' + X + ' = 1 에서 미분가능할 때, ' + v('a') + v('b') + ' 의 값은?',
      a: String(a * b), p: { p: p }, hint: '연속(값이 같음) + 미분계수가 같음, 조건 두 개.', sol: ['연속: 1 + ' + sg(p) + ' = ' + v('a') + ' + ' + v('b'), '미분계수: 2 + ' + sg(p) + ' = ' + v('a') + ' → ' + v('a') + ' = ' + a + ', ' + v('b') + ' = ' + b, v('a') + v('b') + ' = ' + a * b] };
  });
  add('C4', 'tan', 1, function () {
    var c = [ri(-4, 4), ri(-3, 3), nz(-2, 2)], k = ri(-2, 2), m = pv(pd(c), k), y0 = pv(c, k), b = y0 - m * k;
    return { q: '곡선 ' + v('y') + ' = ' + poly(c) + ' 위의 점 (' + sg(k) + ', ' + sg(y0) + ') 에서의 접선의 ' + v('y') + '절편은?', a: String(b), p: { c: c, k: k },
      hint: '접선 y = f′(a)(x − a) + f(a). x = 0 을 넣어.', sol: ['기울기 ' + v('f') + "′(" + sg(k) + ') = ' + m, v('y') + ' = ' + sg(m) + '(' + X + ' ' + M + ' ' + par(sg(k)) + ') + ' + sg(y0) + ' → ' + X + ' = 0 에서 ' + b] };
  });
  add('C4', 'ext', 2, function () {
    var p = ri(-3, 1), q = p + 2 * ri(1, 2), c = ri(-4, 4);
    var cf = [c, 3 * p * q, -3 * (p + q) / 2, 1], d = pv(cf, p) - pv(cf, q);
    return { q: '함수 ' + v('f') + '(' + X + ') = ' + poly(cf) + ' 의 극댓값과 극솟값의 차는?', a: String(d), p: { cf: cf },
      hint: 'f′(x) = 0 인 두 점에서 함숫값을 구해 빼.', sol: [v('f') + "′(" + X + ') = 3(' + poly([-p, 1]) + ')(' + poly([-q, 1]) + ')', '극대 ' + v('f') + '(' + sg(p) + ') = ' + pv(cf, p) + ', 극소 ' + v('f') + '(' + sg(q) + ') = ' + pv(cf, q), '차 = ' + d] };
  });
  add('C4', 'roots', 3, function () {
    var a = ri(1, 2), cf = [0, -3 * a * a, 0, 1], m = 2 * a * a * a;
    return { q: '방정식 ' + poly(cf) + ' = ' + v('k') + ' 가 서로 다른 세 실근을 갖도록 하는 정수 ' + v('k') + ' 의 개수는?', a: String(2 * m - 1), p: { a: a },
      hint: 'y = f(x) 와 y = k 의 교점 3개 → 극솟값 &lt; k &lt; 극댓값.', sol: ['극댓값 ' + v('f') + '(' + sg(-a) + ') = ' + m + ', 극솟값 ' + v('f') + '(' + a + ') = ' + sg(-m), sg(-m) + ' &lt; ' + v('k') + ' &lt; ' + m + ' → 정수 ' + (2 * m - 1) + ' 개'] };
  });
  add('C4', 'vel', 2, function () {
    var a = ri(2, 6), b = ri(0, 4); // x(t) = t³ − 3a t² + b t → a(t)=6t−6a=0 at t=a, v(a)= 3a² −6a² + b
    var val = 3 * a * a - 6 * a * a + b;
    return { q: '수직선 위를 움직이는 점 P 의 시각 ' + v('t') + ' 에서의 위치가 ' + v('x') + ' = ' + poly([0, b, -3 * a, 1], v('t')) + ' 이다. 가속도가 0 인 순간의 속도는?', a: String(val), p: { a: a, b: b },
      hint: '속도는 위치의 미분, 가속도는 속도의 미분.', sol: [v('v') + ' = ' + poly([b, -6 * a, 3], v('t')) + ', ' + v('a') + ' = ' + poly([-6 * a, 6], v('t')), v('a') + ' = 0 → ' + v('t') + ' = ' + a + ', ' + v('v') + '(' + a + ') = ' + val] };
  });
  add('C5', 'def', 1, function () {
    var a = nz(-3, 4), b = ri(-4, 4), k = ri(1, 4), val = Q(a * k * k + 2 * b * k, 2);
    return { q: intg(0, k, par(poly([b, a]))) + ' 의 값은?', a: qs(val), p: { a: a, b: b, k: k },
      hint: '부정적분 하나 구해서 위끝 − 아래끝.', sol: ['[' + poly([0, b, Q(a, 2)]) + ']<sub>0</sub><sup>' + k + '</sup> = ' + fq(val)] };
  });
  add('C5', 'cubic', 2, function () {
    var a = ri(-1, 1), b = a + ri(1, 2), c = [ri(-3, 3), ri(-2, 2) * 2, 3 * nz(-1, 1)];
    var F = function (t) { return c[2] / 3 * t * t * t + c[1] / 2 * t * t + c[0] * t; };
    var val = Math.round(F(b) - F(a));
    return { q: intg(sg(a), b, par(poly(c))) + ' 의 값은?', a: String(val), p: { c: c, a: a, b: b },
      hint: '∫xⁿdx = xⁿ⁺¹/(n+1).', sol: ['부정적분 ' + poly([0, c[0], c[1] / 2, c[2] / 3]), 'F(' + b + ') ' + M + ' F(' + sg(a) + ') = ' + val] };
  });
  add('C5', 'sym', 2, function () {
    var a = ri(1, 2), p = 3 * nz(-1, 1), q = nz(-4, 4), r = ri(-3, 3), s = nz(-2, 2);
    var val = 2 * (p * Math.pow(a, 3) / 3 + r * a);
    return { q: intg(M + a, a, par(poly([r, q, p, s]))) + ' 의 값은?', a: String(val), p: { c: [r, q, p, s], a: a },
      hint: '구간이 대칭이면 홀수 차수 항은 0, 짝수 차수 항은 두 배.', sol: ['홀수 차수(' + v('x') + sup(3) + ', ' + X + ') 항은 0', '2' + intg(0, a, par(poly([r, 0, p]))) + ' = ' + val] };
  });
  add('C5', 'Fdef', 3, function () {
    var r = nz(-2, 2), a = nz(-3, 3), c = -r * r * r - a * r * r, k = ri(-2, 2);
    return { q: '다항함수 ' + v('f') + '(' + X + ') 가 모든 실수 ' + X + ' 에 대하여 ' + intg(sg(r), X, v('f') + '(' + v('t') + ')', 'd' + v('t')) + ' = ' + X + sup(3) + ' + ' + v('a') + X + sup(2) + (c ? (c > 0 ? ' + ' + c : ' ' + M + ' ' + (-c)) : '') + ' 를 만족시킬 때, ' + v('f') + '(' + sg(k) + ') 의 값은? (' + v('a') + ' 는 상수)',
      a: String(3 * k * k + 2 * a * k), p: { r: r, a: a, k: k }, hint: 'x = ' + r + ' 을 넣으면 좌변이 0. 그다음 양변을 미분.',
      sol: [X + ' = ' + sg(r) + ' 대입: 0 = ' + (r * r * r) + ' + ' + (r * r) + v('a') + ' + ' + sg(c) + ' → ' + v('a') + ' = ' + a, '양변 미분: ' + v('f') + '(' + X + ') = ' + poly([0, 2 * a, 3]), v('f') + '(' + sg(k) + ') = ' + (3 * k * k + 2 * a * k)] };
  });
  add('C6', 'area1', 1, function () {
    var a = ri(1, 3) * 3, b = ri(1, 3);
    return { q: '곡선 ' + v('y') + ' = ' + poly([0, 0, a]) + ' 과 ' + X + '축 및 직선 ' + X + ' = ' + b + ' 로 둘러싸인 부분의 넓이는?', a: String(a * b * b * b / 3), p: { a: a, b: b },
      hint: '넓이 = ∫(위 − 아래)dx.', sol: [intg(0, b, poly([0, 0, a])) + ' = [' + poly([0, 0, 0, a / 3]) + ']<sub>0</sub><sup>' + b + '</sup> = ' + a * b * b * b / 3] };
  });
  add('C6', 'between', 2, function () {
    var k = ri(1, 6), val = Q(k * k * k, 6);
    return { q: '곡선 ' + v('y') + ' = ' + X + sup(2) + ' 과 직선 ' + v('y') + ' = ' + (k === 1 ? '' : k) + X + ' 로 둘러싸인 부분의 넓이는?', a: qs(val), p: { k: k },
      hint: '교점부터: x² = kx. 그 사이에서는 직선이 위.', sol: ['교점 ' + X + ' = 0, ' + k, intg(0, k, par(poly([0, k, -1]))) + ' = [' + poly([0, 0, Q(k, 2), Q(-1, 3)]) + ']<sub>0</sub><sup>' + k + '</sup> = ' + fq(val)] };
  });
  add('C6', 'dist', 3, function () {
    var p = ri(1, 3), T = p + ri(1, 2);
    // v = t² − p t (음수: 0<t<p)  거리 = p³/3 + T³/3 − pT²/2
    var val = qadd(qadd(Q(p * p * p, 3), Q(T * T * T, 3)), Q(-p * T * T, 2));
    return { q: '수직선 위를 움직이는 점 P 의 시각 ' + v('t') + ' 에서의 속도가 ' + v('v') + '(' + v('t') + ') = ' + poly([0, -p, 1], v('t')) + ' 일 때, ' + v('t') + ' = 0 부터 ' + v('t') + ' = ' + T + ' 까지 움직인 거리는?', a: qs(val), p: { p: p, T: T },
      hint: '거리는 ∫|v|dt. v 의 부호가 바뀌는 t = ' + p + ' 에서 구간을 나눠.',
      sol: ['0 &lt; ' + v('t') + ' &lt; ' + p + ' 에서 ' + v('v') + ' &lt; 0', M + intg(0, p, v('v'), 'd' + v('t')) + ' + ' + intg(p, T, v('v'), 'd' + v('t')) + ' = ' + fq(val)] };
  });

  // ════════ 확률과 통계 ════════
  add('P1', 'basic', 1, function () {
    var t = pick(['P', 'C', 'Π', 'H']), n = ri(3, 6), r = ri(2, t === 'P' || t === 'C' ? Math.min(n, 4) : 3);
    var val = t === 'P' ? P(n, r) : t === 'C' ? C(n, r) : t === 'Π' ? Math.pow(n, r) : C(n + r - 1, r);
    var how = { P: n + '×' + (n - 1) + (r > 2 ? '×…' : '') + ' (' + r + '개)', C: fr(cnr(n, r, 'P'), r + '!'), 'Π': n + sup(r), H: cnr(n + r - 1, r) }[t];
    return { q: cnr(n, r, t) + ' 의 값은?', a: String(val), p: { t: t, n: n, r: r }, hint: { P: '순열: n부터 하나씩 줄여 r개 곱.', C: '조합: nPr ÷ r!.', 'Π': '중복순열: nʳ.', H: '중복조합: nHr = n+r−1Cr.' }[t], sol: [cnr(n, r, t) + ' = ' + how + ' = ' + val] };
  });
  add('P1', 'word', 2, function () {
    var w = pick(['AABBC', 'AAABB', 'AABBCC', 'AAABC', 'LEVEL', 'APPLE', 'BANANA', 'AABCD']);
    var cnt = {}, i; for (i = 0; i < w.length; i++) cnt[w[i]] = (cnt[w[i]] || 0) + 1;
    var den = 1, dens = []; for (var k in cnt) { den *= fact(cnt[k]); if (cnt[k] > 1) dens.push(cnt[k] + '!'); }
    var val = fact(w.length) / den;
    return { q: w.split('').join(', ') + ' 의 ' + w.length + '개 문자를 모두 일렬로 나열하는 경우의 수는?', a: String(val), p: { w: w },
      hint: '같은 것이 있는 순열: n! ÷ (같은 것끼리의 !).', sol: [fr(w.length + '!', dens.join('·')) + ' = ' + val] };
  });
  add('P1', 'rep', 2, function () {
    var kind = pick([0, 1]), n, r;
    if (kind === 0) {
      n = ri(2, 4); r = ri(2, 4); if (n === 4 && r === 4) r = 3;
      var ds = [1, 2, 3, 4].slice(0, n).join(', ');
      return { q: '숫자 ' + ds + ' 중에서 중복을 허락하여 ' + r + '개를 택해 일렬로 나열하여 만들 수 있는 ' + r + '자리 자연수의 개수는?', a: String(Math.pow(n, r)), p: { n: n, r: r },
        hint: '자리마다 고를 수 있는 숫자가 ' + n + '가지씩. 중복순열 ' + cnr(n, r, 'Π') + ' = ' + v('n') + sup(v('r')) + '.', sol: ['각 자리에 ' + n + '가지씩, 자리는 ' + r + '개', cnr(n, r, 'Π') + ' = ' + n + sup(r) + ' = ' + Math.pow(n, r)] };
    }
    r = ri(2, 4); n = ri(2, 4); if (n === 4 && r === 4) r = 3;
    return { q: '집합 ' + v('X') + ' = {' + [1, 2, 3, 4].slice(0, r).join(', ') + '} 에서 집합 ' + v('Y') + ' = {' + ['a', 'b', 'c', 'd'].slice(0, n).join(', ') + '} 로의 함수의 개수는?', a: String(Math.pow(n, r)), p: { n: n, r: r },
      hint: v('X') + ' 의 원소마다 대응시킬 ' + v('Y') + ' 의 원소를 ' + n + '가지 중에서 고른다.', sol: [v('X') + ' 의 원소 ' + r + '개가 각각 ' + n + '가지씩 고른다', cnr(n, r, 'Π') + ' = ' + n + sup(r) + ' = ' + Math.pow(n, r)] };
  });
  add('P1', 'eqn', 3, function () {
    var n = ri(5, 10), kind = pick([0, 1, 2]), val, how;
    if (kind === 0) { val = C(n + 2, 2); how = cnr(3, n, 'H') + ' = ' + cnr(n + 2, 2) + ' = ' + val; }
    else if (kind === 1) { val = C(n - 1, 2); how = '각 1씩 먼저 주면 ' + cnr(3, n - 3, 'H') + ' = ' + cnr(n - 1, 2) + ' = ' + val; }
    else { val = C(n - 3 + 2, 2); how = X + ' ≥ 1, ' + v('y') + ' ≥ 2 → 3 을 먼저 빼면 ' + cnr(3, n - 3, 'H') + ' = ' + val; }
    var cond = ['음이 아닌 정수', '자연수', '음이 아닌 정수이고 ' + X + ' ≥ 1, ' + v('y') + ' ≥ 2 인'][kind];
    return { q: '방정식 ' + X + ' + ' + v('y') + ' + ' + v('z') + ' = ' + n + ' 을 만족시키는 ' + cond + ' 해 (' + X + ', ' + v('y') + ', ' + v('z') + ') 의 개수는?', a: String(val), p: { n: n, kind: kind },
      hint: '중복조합 3Hr. 최소 조건이 있으면 먼저 나눠 주고 시작.', sol: [how] };
  });
  add('P2', 'coef', 1, function () {
    var n = ri(3, 6), a = nz(-2, 3), k = ri(1, n - 1), val = C(n, k) * Math.pow(a, n - k);
    return { q: '(' + poly([a, 1]) + ')' + sup(n) + ' 의 전개식에서 ' + X + (k > 1 ? sup(k) : '') + ' 의 계수는?', a: String(val), p: { n: n, a: a, k: k },
      hint: '일반항 nCr · xʳ · a^(n−r).', sol: [cnr(n, k) + '·' + par(sg(a)) + sup(n - k) + ' = ' + C(n, k) + '·' + Math.pow(a, n - k) + ' = ' + val] };
  });
  add('P2', 'const', 2, function () {
    var n = pick([4, 6]), a = nz(-2, 3), r = n / 2, val = C(n, r) * Math.pow(a, r);
    return { q: par(X + (a < 0 ? ' ' + M + ' ' : ' + ') + fr(Math.abs(a), X)) + sup(n) + ' 의 전개식에서 상수항은?', a: String(val), p: { n: n, a: a },
      hint: '일반항 nCr xⁿ⁻ʳ (a/x)ʳ = nCr aʳ xⁿ⁻²ʳ.', sol: ['상수항: ' + n + ' ' + M + ' 2' + v('r') + ' = 0 → ' + v('r') + ' = ' + r, cnr(n, r) + '·' + par(sg(a)) + sup(r) + ' = ' + val] };
  });
  add('P2', 'sum', 3, function () {
    var n = ri(4, 8), kind = pick([0, 1, 2]), val, q;
    if (kind === 0) { val = Math.pow(2, n); q = cnr(n, 0) + ' + ' + cnr(n, 1) + ' + … + ' + cnr(n, n); }
    else if (kind === 1) { val = Math.pow(2, n - 1); q = cnr(n, 0) + ' + ' + cnr(n, 2) + ' + ' + cnr(n, 4) + ' + …'; }
    else { n = Math.min(n, 5); val = Math.pow(3, n); q = sig(v('k') + '=0', n, cnr(n, v('k')) + '·2' + sup(v('k'))); }
    return { q: q + ' 의 값은?', a: String(val), p: { n: n, kind: kind }, hint: '(1 + x)ⁿ 에 x = 1, −1, 2 등을 넣어 봐.', sol: [['(1+1)' + sup(n) + ' = ' + val, '(1+1)' + sup(n) + ' 과 (1−1)' + sup(n) + ' 을 더해 반으로: 2' + sup(n - 1) + ' = ' + val, '(1+2)' + sup(n) + ' = ' + val][kind]] };
  });
  add('P3', 'dice', 1, function () {
    var s = ri(3, 11), c = 6 - Math.abs(7 - s), val = Q(c, 36);
    return { q: '주사위 두 개를 던질 때 나온 눈의 합이 ' + s + ' 일 확률은?', a: qs(val), p: { s: s }, hint: '36가지 중에서 합이 ' + s + ' 인 순서쌍을 세.', sol: ['합이 ' + s + ' 인 경우 ' + c + ' 가지', fr(c, 36) + ' = ' + fq(val)] };
  });
  add('P3', 'draw', 2, function () {
    var r = ri(2, 5), w = ri(2, 5), val = Q(C(r, 2), C(r + w, 2));
    return { q: '빨간 공 ' + r + '개, 흰 공 ' + w + '개가 들어 있는 주머니에서 공 2개를 동시에 꺼낼 때, 모두 빨간 공일 확률은?', a: qs(val), p: { r: r, w: w },
      hint: '전체 ' + (r + w) + 'C2, 빨강만 ' + r + 'C2.', sol: [fr(cnr(r, 2), cnr(r + w, 2)) + ' = ' + fr(C(r, 2), C(r + w, 2)) + ' = ' + fq(val)] };
  });
  add('P3', 'comp', 2, function () {
    var n = ri(2, 5), val = Q(Math.pow(2, n) - 1, Math.pow(2, n));
    return { q: '동전 ' + n + '개를 동시에 던질 때, 적어도 한 개는 앞면이 나올 확률은?', a: qs(val), p: { n: n }, hint: '‘적어도’는 여사건: 1 − (모두 뒷면).', sol: ['1 ' + M + ' ' + par(fr(1, 2)) + sup(n) + ' = ' + fq(val)] };
  });
  add('P3', 'union', 3, function () {
    var d = pick([6, 8, 10, 12]), a = ri(2, d - 3), b = ri(2, d - 3), ab = ri(1, Math.min(a, b) - 1 || 1);
    if (a + b - ab > d) return G.P3[3].f();
    var u = Q(a + b - ab, d);
    return { q: '두 사건 A, B 에 대하여 P(A) = ' + fq(Q(a, d)) + ', P(B) = ' + fq(Q(b, d)) + ', P(A ∪ B) = ' + fq(u) + ' 일 때, P(A ∩ B) 의 값은?', a: qs(Q(ab, d)), p: { a: a, b: b, ab: ab, d: d },
      hint: 'P(A∪B) = P(A) + P(B) − P(A∩B).', sol: ['P(A∩B) = ' + fq(Q(a, d)) + ' + ' + fq(Q(b, d)) + ' ' + M + ' ' + fq(u) + ' = ' + fq(Q(ab, d))] };
  });
  add('P4', 'cond', 1, function () {
    var d = pick([6, 8, 10, 12]), a = ri(2, d - 1), ab = ri(1, a - 1), val = Q(ab, a);
    return { q: 'P(A) = ' + fq(Q(a, d)) + ', P(A ∩ B) = ' + fq(Q(ab, d)) + ' 일 때, P(B | A) 의 값은?', a: qs(val), p: { a: a, ab: ab, d: d }, hint: 'P(B|A) = P(A∩B) / P(A).', sol: [fr(fq(Q(ab, d)), fq(Q(a, d))) + ' = ' + fq(val)] };
  });
  add('P4', 'indep', 2, function () {
    var a = pick([Q(1, 2), Q(1, 3), Q(2, 3), Q(1, 4), Q(3, 4), Q(2, 5)]), b = pick([Q(1, 2), Q(1, 3), Q(2, 3), Q(1, 4), Q(3, 5)]);
    var u = qadd(qadd(a, b), qmul(Q(-1), qmul(a, b)));
    return { q: '두 사건 A, B 가 서로 독립이고 P(A) = ' + fq(a) + ', P(A ∪ B) = ' + fq(u) + ' 일 때, P(B) 의 값은?', a: qs(b), p: { a: a, b: b },
      hint: '독립이면 P(A∩B) = P(A)P(B).', sol: [fq(u) + ' = ' + fq(a) + ' + P(B) ' + M + ' ' + fq(a) + 'P(B)', 'P(B) = ' + fq(b)] };
  });
  add('P4', 'bayes', 3, function () {
    var k = pick([2, 3]), pa = Q(1, k);   // 주사위 눈이 k의 배수면 A
    var r1 = ri(1, 4), w1 = ri(1, 4), r2 = ri(1, 4), w2 = ri(1, 4);
    var pRA = qmul(pa, Q(r1, r1 + w1)), pRB = qmul(Q(k - 1, k), Q(r2, r2 + w2)), tot = qadd(pRA, pRB);
    var val = Q(pRA.n * tot.d, pRA.d * tot.n);
    return { q: '주사위를 던져 ' + k + ' 의 배수의 눈이 나오면 주머니 A(빨강 ' + r1 + ', 흰색 ' + w1 + ')에서, 아니면 주머니 B(빨강 ' + r2 + ', 흰색 ' + w2 + ')에서 공 하나를 꺼낸다. 꺼낸 공이 빨간 공일 때, 그 공이 A 에서 나왔을 확률은?', a: qs(val), p: { k: k, r1: r1, w1: w1, r2: r2, w2: w2 },
      hint: '분모 = 빨간 공이 나올 전체 확률(A 경로 + B 경로).', sol: ['A 경로: ' + fq(pa) + '·' + fq(Q(r1, r1 + w1)) + ' = ' + fq(pRA), 'B 경로: ' + fq(Q(k - 1, k)) + '·' + fq(Q(r2, r2 + w2)) + ' = ' + fq(pRB), fr(fq(pRA), fq(tot)) + ' = ' + fq(val)] };
  });
  add('P5', 'binom', 1, function () {
    var o = pick([[36, 1, 6], [18, 1, 3], [20, 1, 2], [50, 1, 5], [40, 1, 4], [24, 1, 3], [60, 1, 3], [30, 1, 6]]), n = o[0], p = Q(o[1], o[2]);
    var want = pick(['E', 'V']), val = want === 'E' ? Q(n * p.n, p.d) : Q(n * p.n * (p.d - p.n), p.d * p.d);
    return { q: '확률변수 ' + v('X') + ' 가 이항분포 B(' + n + ', ' + fq(p) + ') 를 따를 때, ' + want + '(' + v('X') + ') 의 값은?', a: qs(val), p: { n: n, p: o, want: want },
      hint: 'E = np, V = np(1 − p).', sol: [want === 'E' ? n + '·' + fq(p) + ' = ' + fq(val) : n + '·' + fq(p) + '·' + fq(Q(p.d - p.n, p.d)) + ' = ' + fq(val)] };
  });
  add('P5', 'lin', 2, function () {
    var E = ri(-3, 6), V = ri(1, 5), a = nz(-3, 4), b = ri(-5, 5), want = pick(['E', 'V']);
    var val = want === 'E' ? a * E + b : a * a * V;
    return { q: 'E(' + v('X') + ') = ' + sg(E) + ', V(' + v('X') + ') = ' + V + ' 일 때, ' + want + '(' + poly([b, a], v('X')) + ') 의 값은?', a: String(val), p: { E: E, V: V, a: a, b: b, want: want },
      hint: 'E(aX+b) = aE(X)+b, V(aX+b) = a²V(X).', sol: [want === 'E' ? sg(a) + '·' + par(sg(E)) + ' + ' + par(sg(b)) + ' = ' + val : par(sg(a)) + sup(2) + '·' + V + ' = ' + val] };
  });
  add('P5', 'table', 3, function () {
    var w = pick([[1, 2, 3, 4], [1, 1, 2, 4], [2, 3, 3, 2], [1, 3, 3, 1], [3, 2, 2, 1], [1, 2, 2, 3]]), s = w[0] + w[1] + w[2] + w[3];
    var E = Q(w[1] + 2 * w[2] + 3 * w[3], s);
    return { q: '확률변수 ' + v('X') + ' 가 0, 1, 2, 3 을 가지고 P(' + v('X') + ' = ' + v('k') + ') 가 차례로 ' + w.map(function (x) { return (x === 1 ? '' : x) + v('a'); }).join(', ') + ' 일 때, E(' + v('X') + ') 의 값은?', a: qs(E), p: { w: w },
      hint: '확률의 합 = 1 로 a 부터.', sol: [s + v('a') + ' = 1 → ' + v('a') + ' = ' + fr(1, s), 'E = (0·' + w[0] + ' + 1·' + w[1] + ' + 2·' + w[2] + ' + 3·' + w[3] + ')' + v('a') + ' = ' + fq(E)] };
  });
  add('P6', 'mean', 1, function () {
    var m = ri(10, 80), sd = pick([2, 4, 6, 8, 10, 12]), n = pick([4, 9, 16, 25, 36]), want = pick(['E', 'V', 'σ']);
    var val = want === 'E' ? Q(m) : want === 'V' ? Q(sd * sd, n) : Q(sd, Math.sqrt(n));
    return { q: '평균 ' + m + ', 표준편차 ' + sd + ' 인 모집단에서 크기 ' + n + ' 인 표본을 임의추출할 때, 표본평균 ' + v('X̄') + ' 의 ' + { E: '평균', V: '분산', 'σ': '표준편차' }[want] + '은?', a: qs(val), p: { m: m, sd: sd, n: n, want: want },
      hint: 'E(X̄) = m, V(X̄) = σ²/n, σ(X̄) = σ/√n.', sol: [{ E: 'E(X̄) = ' + m, V: 'V(X̄) = ' + fr(sd * sd, n) + ' = ' + fq(val), 'σ': 'σ(X̄) = ' + fr(sd, rt(n)) + ' = ' + fq(val) }[want]] };
  });
  add('P6', 'sym', 2, function () {
    var m = ri(10, 60), d = ri(2, 10), a = m - d, b = m + d;
    return { q: '확률변수 ' + v('X') + ' 가 정규분포 N(' + v('m') + ', 4) 를 따르고 P(' + v('X') + ' ≤ ' + a + ') = P(' + v('X') + ' ≥ ' + b + ') 일 때, ' + v('m') + ' 의 값은?', a: String(m), p: { a: a, b: b },
      hint: '정규분포 곡선은 평균에 대해 대칭.', sol: [v('m') + ' = ' + fr(a + ' + ' + b, 2) + ' = ' + m] };
  });
  add('P6', 'z', 2, function () {
    var m = ri(40, 70), s = pick([2, 4, 5, 10]), z = pick([1, 2, -1, -2, Q(1, 2), Q(3, 2)]);
    if (typeof z === 'number') z = Q(z);
    var k = m + s * z.n / z.d;
    if (Math.round(k) !== k) return G.P6[2].f();
    return { q: '확률변수 ' + v('X') + ' 가 정규분포 N(' + m + ', ' + s * s + ') 를 따를 때, P(' + v('X') + ' ≤ ' + k + ') = P(' + v('Z') + ' ≤ ' + v('c') + ') 를 만족시키는 ' + v('c') + ' 의 값은? (' + v('Z') + ' 는 표준정규분포)', a: qs(z), p: { m: m, s: s, k: k },
      hint: '표준화: Z = (X − m)/σ.', sol: [v('c') + ' = ' + fr(k + ' ' + M + ' ' + m, s) + ' = ' + fq(z)] };
  });
  add('P6', 'ci', 3, function () {
    var o = pick([[5, 49, 1.96], [6, 36, 1.96], [10, 100, 1.96], [4, 64, 1.96], [5, 25, 2.58], [10, 100, 2.58], [3, 36, 2.58]]);
    var sd = o[0], n = o[1], z = o[2], len = Math.round(2 * z * sd / Math.sqrt(n) * 1000) / 1000;
    var lq = parse(String(len));
    return { q: '표준편차가 ' + sd + ' 인 정규분포를 따르는 모집단에서 크기 ' + n + ' 인 표본을 임의추출하여 모평균을 신뢰도 ' + (z === 1.96 ? 95 : 99) + '% 로 추정한 신뢰구간의 길이는? (P(|Z| ≤ ' + z + ') = 0.' + (z === 1.96 ? 95 : 99) + ')', a: String(len), p: { sd: sd, n: n, z: z },
      hint: '길이 = 2 × ' + z + ' × σ/√n.', sol: ['2 × ' + z + ' × ' + fr(sd, rt(n)) + ' = ' + len] };
  });

  // ── 고르기 ──
  function unitsOf(subj) { return UNITS.filter(function (u) { return !subj || subj === '전체' || u.s === subj || u.id === subj; }); }
  function gens(units, tier) {
    var out = [];
    units.forEach(function (u) { (G[u.id] || []).forEach(function (g) { if (!tier || g.t === tier) out.push(g); }); });
    if (!out.length && tier) units.forEach(function (u) { (G[u.id] || []).forEach(function (g) { if (Math.abs(g.t - tier) <= 1) out.push(g); }); });
    return out;
  }
  // 표기 다듬기: 태그 밖 글자에서만. "+ −4" → "− 4", "− −3" → "+ 3", " + 0" 지움, 숫자 앞 빼기표는 −
  var SUPS = { '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4', '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9', 'ⁿ': 'n', 'ʳ': 'r', 'ᵐ': 'm', 'ᵏ': 'k', '⁻': '−', '⁺': '+', 'ᐟ': '/' };
  var SUBS = { '₀': '0', '₁': '1', '₂': '2', '₃': '3', '₄': '4', '₅': '5', '₆': '6', '₇': '7', '₈': '8', '₉': '9' };
  function tidy(h) {
    var out = String(h).split(/(<[^>]+>)/).map(function (t) {
      if (t.charAt(0) === '<') return t;
      return t.replace(/-(?=\d)/g, M).replace(/\+\s*−\s*/g, M + ' ').replace(/−\s+−\s*/g, '+ ').replace(/\s\+\s0(?=\s|$)/g, '')
        .replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹ⁿʳᵐᵏ⁻⁺ᐟ]+/g, function (m) { return '<sup>' + m.split('').map(function (c) { return SUPS[c]; }).join('') + '</sup>'; })
        .replace(/[₀₁₂₃₄₅₆₇₈₉]+/g, function (m) { return '<sub>' + m.split('').map(function (c) { return SUBS[c]; }).join('') + '</sub>'; })
        .replace(/\^\(([^)]+)\)/g, '<sup>$1</sup>').replace(/([a-zA-Z])_([a-z0-9])/g, '$1<sub>$2</sub>');
    }).join('');
    return out.replace(/(^|[\s(=+−·])1(<i>[a-z]<\/i>)/g, '$1$2');
  }
  var recent = [];
  function make(g) {
    var r; for (var i = 0; i < 6; i++) { r = g.f(); if (recent.indexOf(r.q) < 0) break; }
    recent.push(r.q); if (recent.length > 40) recent.shift();
    r.q = tidy(r.q); r.hint = tidy(r.hint); r.sol = r.sol.map(tidy);
    r.gid = g.id; r.u = g.u; r.t = g.t; return r;
  }
  var lastG = [];
  function gen(scope, tier) {
    var list = gens(unitsOf(scope), tier); if (!list.length) list = gens(UNITS, tier);
    var fresh = list.filter(function (g) { return lastG.indexOf(g.id) < 0; }); if (!fresh.length) fresh = list;
    var g = pick(fresh); lastG.push(g.id); if (lastG.length > Math.max(1, Math.floor(list.length / 2))) lastG.shift();
    return make(g);
  }
  function byId(gid) { for (var u in G) for (var i = 0; i < G[u].length; i++) if (G[u][i].id === gid) return make(G[u][i]); return null; }
  function unit(id) { for (var i = 0; i < UNITS.length; i++) if (UNITS[i].id === id) return UNITS[i]; return null; }

  window.MathGen = { UNITS: UNITS, G: G, gen: gen, byId: byId, unit: unit, same: same, parse: parse, Q: Q, qs: qs, C: C, P: P, fact: fact, pv: pv, pd: pd };
})();
