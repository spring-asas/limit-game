// LIMIT 웹판 · 문제 생성기 (2028 수능 공통: 대수 · 미적분Ⅰ · 확률과 통계)
// 모든 문제는 주관식. 답은 정수·분수(또는 유한소수), 몇몇 유형은 근호가 든 값. 숫자는 암산 가능한 크기.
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
  // ── 답의 값 ──
  // 답은 글자·분수·근호가 섞인 나무로 다룬다. 낱자는 '0'~'9', '.', '−', 분수는 { t:'f', n:[…], d:[…] }, 근호는 { t:'r', r:[…] }.
  // 값은 부호 × √(n/d) 꼴로 정확히 갖고 있어서 2/4 = 1/2 = 0.5, √12 = 2√3 처럼 같은 수는 같다고 본다.
  var B = typeof BigInt === 'function' ? BigInt : Number, B0 = B(0), B1 = B(1);
  function bgcd(a, b) { if (a < B0) a = -a; if (b < B0) b = -b; while (b) { var t = a % b; a = b; b = t; } return a || B1; }
  function V(s, n, d) { if (!s || n === B0) return { s: 0, n: B0, d: B1 }; var g = bgcd(n, d); return { s: s, n: n / g, d: d / g }; }
  function vnum(str) {
    var m = /^(\d*)(?:\.(\d+))?$/.exec(str); if (!m || (!m[1] && !m[2])) return null;
    var a = B((m[1] || '0') + (m[2] || '')), den = B1; for (var i = 0; i < (m[2] || '').length; i++) den = den * B(10);
    return V(a === B0 ? 0 : 1, a * a, den * den);
  }
  function vmul(x, y) { return V(x.s * y.s, x.n * y.n, x.d * y.d); }
  function vdiv(x, y) { return y.s ? V(x.s * y.s, x.n * y.d, x.d * y.n) : null; }
  function isq(x) { var r = B(Math.round(Math.sqrt(Number(x)))); return r * r === x ? r : null; }
  function vsqrt(x) { if (x.s < 0) return null; if (!x.s) return x; var a = isq(x.n), b = isq(x.d); return a === null || b === null ? null : { s: 1, n: a, d: b }; }
  function tval(seq) {
    if (!seq || !seq.length) return null;
    var i = 0, neg = false, acc = null, num = '';
    function push(x) { if (!x) return false; acc = acc ? vmul(acc, x) : x; return true; }
    if (seq[0] === '−' || seq[0] === '-') { neg = true; i = 1; }
    for (; i < seq.length; i++) {
      var it = seq[i];
      if (typeof it === 'string') { if (/^[0-9.]$/.test(it)) { num += it; continue; } return null; }
      if (num) { if (!push(vnum(num))) return null; num = ''; }
      if (it.t === 'f') { var a = tval(it.n), b = tval(it.d); if (!a || !b || !push(vdiv(a, b))) return null; }
      else if (it.t === 'r') { var r = tval(it.r); if (!r || !push(vsqrt(r))) return null; }
      else return null;
    }
    if (num && !push(vnum(num))) return null;
    if (!acc) return null;
    return neg ? V(-acc.s, acc.n, acc.d) : acc;
  }
  // 답 문자열("3/4", "-2", "0.5", "2√3", "√3/2", "√(1/2)") → 나무
  function tree(str) {
    var s = String(str).replace(/\s+/g, '').replace(/-/g, '−'), p = 0;
    function prod() {
      var o = [];
      while (p < s.length) {
        var c = s.charAt(p);
        if (/[0-9.]/.test(c)) { o.push(c); p++; }
        else if (c === '√') {
          p++; var r = [];
          if (s.charAt(p) === '(') { p++; r = expr(); if (s.charAt(p) !== ')') throw 0; p++; }
          else while (p < s.length && /[0-9.]/.test(s.charAt(p))) r.push(s.charAt(p++));
          o.push({ t: 'r', r: r });
        } else break;
      }
      return o;
    }
    function expr() {
      var o = []; if (s.charAt(p) === '−') { o.push('−'); p++; }
      var a = prod(); if (s.charAt(p) === '/') { p++; o.push({ t: 'f', n: a, d: prod() }); } else o = o.concat(a);
      return o;
    }
    try { var t = expr(); return p === s.length && t.length ? t : null; } catch (e) { return null; }
  }
  function val(x) { return tval(typeof x === 'string' ? tree(x) : x); }
  function same(a, b) { var x = val(a), y = val(b); return !!(x && y && x.s === y.s && x.n === y.n && x.d === y.d); }
  function num(x) { var q = val(x); return q ? q.s * Math.sqrt(Number(q.n) / Number(q.d)) : NaN; }
  // 답 나무 → 표기(HTML)
  function tmk(t) { return t.map(function (it) { return typeof it === 'string' ? it : it.t === 'f' ? fr(tmk(it.n), tmk(it.d)) : rt(tmk(it.r)); }).join(''); }
  function amk(a) { var t = tree(a); return t ? tmk(t) : String(a); }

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
  function sb(x, i) { return x + '<sub>' + i + '</sub>'; }
  function up(s) { return '<span class="up">' + s + '</span>'; }                 // 점 P, 주머니 A 처럼 곧게 쓰는 글자
  function pn(n) { return n < 0 ? par(sg(n)) : String(n); }                     // 음수만 괄호
  function co(n) { return n === 1 ? '' : n === -1 ? M : sg(n); }                // 문자 앞 계수 (1 은 생략)
  // 구간마다 식이 다른 함수: rows = [[식, 조건], …]
  function cases(rows) { return '<span class="cases">' + rows.map(function (r) { return '<span class="row"><span>' + r[0] + '</span><span>' + r[1] + '</span></span>'; }).join('') + '</span>'; }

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
      hint: '로그의 덧셈은 진수의 곱으로, 뺄셈은 진수의 나눗셈으로 합쳐.',
      sol: [ln(b, x) + ' + ' + ln(b, y) + ' ' + M + ' ' + ln(b, z) + ' = ' + ln(b, fr(x + '×' + y, z)) + ' = ' + ln(b, x * y / z), x * y / z + ' = ' + b + sup(p) + ' 이므로 구하는 값은 ' + p] };
  });
  add('A1', 'recip', 3, function () {
    var k = ri(3, 7);
    return { q: v('a') + ' &gt; 0 이고 ' + v('a') + sup(fr(1, 2)) + ' + ' + v('a') + sup(M + fr(1, 2)) + ' = ' + k + ' 일 때, ' + v('a') + ' + ' + v('a') + sup(M + '1') + ' 의 값은?',
      a: String(k * k - 2), p: { k: k }, hint: '양변을 제곱해 봐. ' + v('a') + sup(fr(1, 2)) + '·' + v('a') + sup(M + fr(1, 2)) + ' = 1 이야.',
      sol: ['양변을 제곱하면 ' + v('a') + ' + 2 + ' + v('a') + sup(M + '1') + ' = ' + k * k, '따라서 ' + v('a') + ' + ' + v('a') + sup(M + '1') + ' = ' + k * k + ' ' + M + ' 2 = ' + (k * k - 2)] };
  });
  add('A1', 'chg', 2, function () {
    var b = pick([2, 3]), m, n; do { m = ri(2, 4); n = ri(2, 4); } while (n * m > (b === 2 ? 10 : 6)); var x = Math.pow(b, m), y = Math.pow(b, n * m);
    return { q: ln(x, y) + ' 의 값은?', a: String(n), p: { x: x, y: y },
      hint: '밑과 진수를 모두 ' + b + '의 거듭제곱으로.',
      sol: [ln(x, y) + ' = ' + fr(ln(b, y), ln(b, x)) + ' = ' + fr(n * m, m) + ' = ' + n] };
  });
  add('A1', 'rpow', 1, function () {
    // 밑 k^e, 지수 m/n → k^(t/2) (t 는 홀수) = k^((t−1)/2)·√k
    var o = pick([[2, 2, 3, 4], [2, 3, 1, 2], [3, 3, 1, 2], [3, 2, 3, 4], [2, 2, 1, 4], [3, 2, 1, 4], [2, 1, 5, 2], [3, 1, 3, 2], [2, 1, 3, 2], [2, 2, 5, 4], [5, 2, 3, 4], [5, 2, 1, 4], [2, 3, 5, 6], [3, 1, 5, 2], [5, 1, 3, 2], [2, 4, 3, 8], [3, 3, 5, 6]]);
    var k = o[0], e = o[1], m = o[2], n = o[3], base = Math.pow(k, e), t = 2 * e * m / n, h = (t - 1) / 2, c = Math.pow(k, h), a = (c === 1 ? '' : c) + '√' + k;
    var s1 = base + sup(fr(m, n)) + ' = (' + k + sup(e) + ')' + sup(fr(m, n)) + ' = ' + k + sup(fr(t, 2));
    var s2 = k + sup(fr(t, 2)) + ' = ' + k + (h > 1 ? sup(h) : '') + ' × ' + k + sup(fr(1, 2)) + ' = ' + amk(a);
    return { q: base + sup(fr(m, n)) + ' 의 값은?', a: a, p: { base: base, m: m, n: n },
      hint: (e > 1 ? base + ' 를 ' + k + sup(e) + ' 으로 바꾸고, ' : '') + v('a') + sup(fr(1, 2)) + ' = ' + rt(v('a')) + ' 를 써.',
      sol: e === 1 ? [s2] : t === 1 ? [s1 + ' = ' + amk(a)] : [s1, s2] };
  });
  // A2 지수함수와 로그함수
  add('A2', 'eq', 1, function () {
    var b = pick([2, 3]), k = ri(1, 4), x = ri(1, 4), rhs = Math.pow(b, x + k);
    return { q: b + sup(X + ' + ' + k) + ' = ' + rhs + ' 을 만족시키는 ' + X + ' 의 값은?', a: String(x), p: { b: b, k: k, rhs: rhs },
      hint: rhs + ' 를 ' + b + '의 거듭제곱으로.', sol: [rhs + ' = ' + b + sup(x + k) + ' 이므로 ' + X + ' + ' + k + ' = ' + (x + k), '따라서 ' + X + ' = ' + x] };
  });
  add('A2', 'max', 2, function () {
    var p = ri(-2, 2), q = ri(-5, 5), a = ri(-1, 1), b = a + ri(2, 3);
    var val = Math.pow(2, b - p) + q;
    if (b - p < 0) return G.A2[1].f();
    return { q: '닫힌구간 [' + sg(a) + ', ' + b + '] 에서 함수 ' + v('y') + ' = 2' + sup(X + (p ? (p > 0 ? ' ' + M + ' ' + p : ' + ' + (-p)) : '')) + (q ? (q > 0 ? ' + ' + q : ' ' + M + ' ' + (-q)) : '') + ' 의 최댓값은?',
      a: String(val), p: { p: p, q: q, b: b }, hint: '밑이 1보다 크면 증가함수야. 최댓값은 구간의 오른쪽 끝에서.',
      sol: ['밑 2 가 1 보다 크므로 증가함수이고, ' + X + ' = ' + b + ' 에서 최댓값을 가진다.', '최댓값은 2' + sup(b - p) + (q ? ' + ' + sg(q) : '') + ' = ' + val] };
  });
  add('A2', 'ineq', 2, function () {
    var b = pick([2, 3]), k = ri(1, 3), rhs = Math.pow(b, k);
    // (1/b)^x > b^k  →  x < -k → 가장 큰 정수 -k-1
    return { q: par(fr(1, b)) + sup(X) + ' &gt; ' + rhs + ' 을 만족시키는 정수 ' + X + ' 의 최댓값은?', a: String(-k - 1), p: { b: b, k: k },
      hint: par(fr(1, b)) + sup(X) + ' = ' + b + sup(M + X) + ' 으로 바꿔 봐.',
      sol: [b + sup(M + X) + ' &gt; ' + b + sup(k) + ' 에서 밑이 1보다 크므로 ' + M + X + ' &gt; ' + k, X + ' &lt; ' + M + k + ' 이므로 정수 ' + X + ' 의 최댓값은 ' + (-k - 1)] };
  });
  add('A2', 'logcnt', 3, function () {
    var a = ri(-3, 3), m = ri(1, 2), k = m + ri(1, 2);
    var lo = a + Math.pow(2, m), hi = a + Math.pow(2, k), cnt = hi - lo;
    return { q: m + ' &lt; ' + ln(2, a ? par(X + (a > 0 ? ' ' + M + ' ' + a : ' + ' + (-a))) : X) + ' ≤ ' + k + ' 을 만족시키는 정수 ' + X + ' 의 개수는?',
      a: String(cnt), p: { a: a, m: m, k: k }, hint: '진수 조건과 함께, 2' + sup(v('m')) + ' &lt; (진수) ≤ 2' + sup(v('k')) + ' 꼴로 바꿔.',
      sol: ['로그의 정의에서 2' + sup(m) + ' &lt; ' + X + (a ? (a > 0 ? ' ' + M + ' ' + a : ' + ' + (-a)) : '') + ' ≤ 2' + sup(k), '즉 ' + lo + ' &lt; ' + X + ' ≤ ' + hi, '정수 ' + X + ' 는 ' + (lo + 1) + ' 부터 ' + hi + ' 까지 ' + cnt + ' 개'] };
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
      hint: '단위원에서 각의 위치(사분면)부터.', sol: ['sin ' + ang6(k1) + ' = ' + fq(SIN6[k1]) + ', cos ' + ang6(k2) + ' = ' + fq(COS6[k2]), '따라서 합은 ' + fq(r)] };
  });
  add('A3', 'mm', 2, function () {
    var a = nz(-4, 4), b = ri(1, 4), c = ri(-3, 5);
    var Mx = Math.abs(a) + c, mn = -Math.abs(a) + c;
    return { q: '함수 ' + v('y') + ' = ' + (a === 1 ? '' : a === -1 ? M : sg(a)) + 'sin ' + (b === 1 ? '' : b) + X + (c ? (c > 0 ? ' + ' + c : ' ' + M + ' ' + (-c)) : '') + ' 의 최댓값을 ' + v('M') + ', 최솟값을 ' + v('m') + ' 이라 할 때, ' + v('M') + v('m') + ' 의 값은?',
      a: String(Mx * mn), p: { a: a, c: c }, hint: M + '1 ≤ sin ' + X + ' ≤ 1 이니까, 계수의 절댓값만큼 위아래로 움직여.',
      sol: [v('M') + ' = |' + a + '| + ' + sg(c) + ' = ' + Mx + ', ' + v('m') + ' = ' + M + '|' + a + '| + ' + sg(c) + ' = ' + mn, '따라서 ' + v('M') + v('m') + ' = ' + Mx * mn] };
  });
  add('A3', 'sc', 3, function () {
    var o = pick([[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [1, 5], [2, 5], [3, 5], [4, 5]]), s = Q(o[0], o[1]);
    // sinθ+cosθ = s → sinθcosθ = (s²−1)/2
    var r = Q(o[0] * o[0] - o[1] * o[1], 2 * o[1] * o[1]);
    return { q: 'sin θ + cos θ = ' + fq(s) + ' 일 때, sin θ cos θ 의 값은?', a: qs(r), p: { s: o },
      hint: '양변을 제곱해 봐. sin' + sup(2) + 'θ + cos' + sup(2) + 'θ = 1 이야.', sol: ['양변을 제곱하면 1 + 2 sin θ cos θ = ' + fq(qmul(s, s)), '따라서 sin θ cos θ = ' + fq(r)] };
  });
  add('A3', 'eqsum', 3, function () {
    var o = pick([['sin', '1/2', 1], ['sin', '-1/2', 3], ['cos', '1/2', 2], ['cos', '-1/2', 2], ['sin', '1', 0.5], ['cos', '-1', 1]]);
    var rr = o[1] === '1' || o[1] === '-1';
    if (rr) o = pick([['sin', '1/2', 1], ['sin', '-1/2', 3], ['cos', '1/2', 2], ['cos', '-1/2', 2]]);
    var val = o[1].indexOf('/') > 0 ? fq(parse(o[1])) : o[1];
    return { q: '0 ≤ ' + X + ' &lt; 2π 에서 방정식 ' + o[0] + ' ' + X + ' = ' + val + ' 의 모든 해의 합이 ' + v('k') + 'π 일 때, ' + v('k') + ' 의 값은?',
      a: String(o[2]), p: { f: o[0], c: o[1] }, hint: '단위원에서 그 값을 갖는 두 각을 찾아.',
      sol: (function () { var t = { 'sin1/2': [fr('π', 6), fr('5π', 6), 'π'], 'sin-1/2': [fr('7π', 6), fr('11π', 6), '3π'], 'cos1/2': [fr('π', 3), fr('5π', 3), '2π'], 'cos-1/2': [fr('2π', 3), fr('4π', 3), '2π'] }[o[0] + o[1]]; return ['해는 ' + X + ' = ' + t[0] + ', ' + t[1] + ' 이고, 그 합은 ' + t[2], '따라서 ' + v('k') + ' = ' + o[2]]; })() };
  });
  add('A3', 'spv', 1, function () {
    var f = pick(['sin', 'cos', 'tan']), den = f === 'tan' ? 6 : pick([6, 4, 6]);
    var k = pick(den === 4 ? [1, 3, 5, 7] : f === 'sin' ? [2, 4, 8, 10] : f === 'cos' ? [1, 5, 7, 11] : [1, 2, 4, 5, 7, 8, 10, 11]);
    var deg = k * 180 / den, qd = Math.floor(deg / 90) + 1, rd = [deg, 180 - deg, deg - 180, 360 - deg][qd - 1];   // 기준이 되는 예각 30·45·60
    var sign = { sin: [1, 1, -1, -1], cos: [1, -1, -1, 1], tan: [1, -1, 1, -1] }[f][qd - 1];
    var base = { sin: { 30: '1/2', 45: '√2/2', 60: '√3/2' }, cos: { 30: '√3/2', 45: '√2/2', 60: '1/2' }, tan: { 30: '√3/3', 45: '1', 60: '√3' } }[f][rd];
    var a = (sign < 0 ? '-' : '') + base, ang = den === 6 ? ang6(k) : fr((k === 1 ? '' : k) + 'π', 4), rang = { 30: fr('π', 6), 45: fr('π', 4), 60: fr('π', 3) }[rd];
    return { q: f + ' ' + ang + ' 의 값은?', a: a, p: { f: f, k: k, den: den },
      hint: '각이 몇 사분면에 있는지 보고 부호를 정한 뒤, ' + X + '축과 이루는 예각의 삼각함수 값을 써.',
      sol: qd === 1 ? [f + ' ' + ang + ' = ' + amk(a)] : [ang + ' 는 제' + qd + '사분면의 각이고, ' + X + '축과 이루는 예각의 크기는 ' + rang, '제' + qd + '사분면에서 ' + f + ' 의 값은 ' + (sign > 0 ? '양수' : '음수') + '이므로 ' + f + ' ' + ang + ' = ' + (sign < 0 ? M : '') + f + ' ' + rang + ' = ' + amk(a)] };
  });
  // A4 사인·코사인법칙
  add('A4', 'R', 1, function () {
    var A = pick([30, 90, 150]), a = ri(1, 6) * 2, s = A === 90 ? 1 : 0.5, R2 = a / (2 * s);
    return { q: '삼각형 ABC 에서 ' + v('a') + ' = ' + a + ', A = ' + A + '° 일 때, 외접원의 반지름의 길이는?', a: String(R2), p: { a: a, A: A },
      hint: '사인법칙 ' + fr(v('a'), 'sin ' + v('A')) + ' = 2' + v('R') + ' 를 써.',
      sol: ['사인법칙에서 ' + fr(a, 'sin ' + A + '°') + ' = 2' + v('R'), 'sin ' + A + '° = ' + (s === 1 ? '1' : fr(1, 2)) + ' 이므로 2' + v('R') + ' = ' + 2 * R2 + ', ' + v('R') + ' = ' + R2] };
  });
  add('A4', 'cos', 2, function () {
    var o = pick([[3, 8, 60, 7], [5, 8, 60, 7], [8, 15, 60, 13], [7, 15, 60, 13], [5, 21, 60, 19], [16, 21, 60, 19], [3, 5, 120, 7], [7, 8, 120, 13], [5, 16, 120, 19], [6, 10, 120, 14], [6, 16, 60, 14]]);
    var c = o[2] === 60 ? '1/2' : '−1/2';
    return { q: '삼각형 ABC 에서 ' + v('b') + ' = ' + o[0] + ', ' + v('c') + ' = ' + o[1] + ', A = ' + o[2] + '° 일 때, ' + v('a') + ' 의 값은?', a: String(o[3]), p: { b: o[0], c: o[1], A: o[2] },
      hint: '코사인법칙 ' + v('a') + sup(2) + ' = ' + v('b') + sup(2) + ' + ' + v('c') + sup(2) + ' ' + M + ' 2' + v('b') + v('c') + ' cos ' + v('A') + ' 를 써.',
      sol: [v('a') + sup(2) + ' = ' + o[0] + sup(2) + ' + ' + o[1] + sup(2) + ' ' + M + ' 2·' + o[0] + '·' + o[1] + '·cos ' + o[2] + '°', v('a') + sup(2) + ' = ' + o[0] * o[0] + ' + ' + o[1] * o[1] + ' ' + M + ' 2·' + o[0] + '·' + o[1] + '·' + par((o[2] === 60 ? '' : M) + fr(1, 2)) + ' = ' + o[3] * o[3], v('a') + ' &gt; 0 이므로 ' + v('a') + ' = ' + o[3]] };
  });
  add('A4', 'cosA', 3, function () {
    var a, b, c; do { a = ri(3, 9); b = ri(3, 9); c = ri(3, 9); } while (a >= b + c || b >= a + c || c >= a + b || (b * b + c * c - a * a) === 0);
    var r = Q(b * b + c * c - a * a, 2 * b * c);
    return { q: '세 변의 길이가 ' + v('a') + ' = ' + a + ', ' + v('b') + ' = ' + b + ', ' + v('c') + ' = ' + c + ' 인 삼각형 ABC 에서 cos A 의 값은?', a: qs(r), p: { a: a, b: b, c: c },
      hint: 'cos ' + v('A') + ' = ' + fr(v('b') + sup(2) + ' + ' + v('c') + sup(2) + ' ' + M + ' ' + v('a') + sup(2), '2' + v('b') + v('c')) + ' 를 써.',
      sol: ['cos ' + v('A') + ' = ' + fr(b + sup(2) + ' + ' + c + sup(2) + ' ' + M + ' ' + a + sup(2), '2·' + b + '·' + c) + ' = ' + (r.n < 0 ? M : '') + fr(Math.abs(b * b + c * c - a * a), 2 * b * c) + (r.d === 2 * b * c ? '' : ' = ' + fq(r))] };
  });
  add('A4', 'area', 2, function () {
    var b = ri(2, 9), c = ri(2, 9) * 2, A = pick([30, 150]);
    return { q: '삼각형 ABC 에서 ' + v('b') + ' = ' + b + ', ' + v('c') + ' = ' + c + ', A = ' + A + '° 일 때, 삼각형의 넓이는?', a: qs(Q(b * c, 4)), p: { b: b, c: c, A: A },
      hint: '넓이는 ' + fr(1, 2) + v('b') + v('c') + ' sin ' + v('A') + ' 야.',
      sol: ['넓이는 ' + fr(1, 2) + '·' + b + '·' + c + '·sin ' + A + '° = ' + fr(1, 2) + '·' + b * c + '·' + fr(1, 2) + ' = ' + fq(Q(b * c, 4))] };
  });
  var SINV = { 30: '1/2', 45: '√2/2', 60: '√3/2', 90: '1', 120: '√3/2', 135: '√2/2', 150: '1/2' };
  add('A4', 'sinb', 2, function () {
    // [A, B, a 의 단위, 답의 계수 단위, 근호 안]  b = a·sin B / sin A
    var o = pick([[30, 45, 1, 1, 2], [45, 30, 2, 1, 2], [60, 45, 3, 1, 6], [45, 60, 2, 1, 6], [30, 60, 1, 1, 3], [60, 30, 3, 1, 3], [30, 120, 1, 1, 3], [120, 30, 3, 1, 3], [45, 90, 1, 1, 2], [90, 45, 2, 1, 2], [60, 90, 3, 2, 3], [90, 60, 2, 1, 3], [30, 135, 1, 1, 2], [135, 30, 2, 1, 2]]);
    var m = ri(1, 4), a = o[2] * m, c = o[3] * m, an = (c === 1 ? '' : c) + '√' + o[4];
    return { q: '삼각형 ABC 에서 ' + v('a') + ' = ' + a + ', ' + v('A') + ' = ' + o[0] + '°, ' + v('B') + ' = ' + o[1] + '° 일 때, ' + v('b') + ' 의 값은?', a: an, p: { a: a, A: o[0], B: o[1] },
      hint: '사인법칙 ' + fr(v('a'), 'sin ' + v('A')) + ' = ' + fr(v('b'), 'sin ' + v('B')) + ' 를 써.',
      sol: ['사인법칙에서 ' + fr(a, 'sin ' + o[0] + '°') + ' = ' + fr(v('b'), 'sin ' + o[1] + '°'), v('b') + ' = ' + a + ' × sin ' + o[1] + '° ÷ sin ' + o[0] + '° = ' + a + ' × ' + amk(SINV[o[1]]) + ' ÷ ' + amk(SINV[o[0]]) + ' = ' + amk(an)] };
  });
  add('A4', 'cosr', 2, function () {
    var b, c, A, n, s;
    do { b = ri(1, 6); c = ri(1, 6); A = pick([60, 120]); n = b * b + c * c + (A === 60 ? -1 : 1) * b * c; s = Math.round(Math.sqrt(n)); } while (s * s === n);
    var k = 1; for (var i = 2; i * i <= n; i++) if (n % (i * i) === 0) k = i;
    var an = (k === 1 ? '' : k) + '√' + n / (k * k);
    return { q: '삼각형 ABC 에서 ' + v('b') + ' = ' + b + ', ' + v('c') + ' = ' + c + ', ' + v('A') + ' = ' + A + '° 일 때, ' + v('a') + ' 의 값은?', a: an, p: { b: b, c: c, A: A },
      hint: '코사인법칙 ' + v('a') + sup(2) + ' = ' + v('b') + sup(2) + ' + ' + v('c') + sup(2) + ' ' + M + ' 2' + v('b') + v('c') + ' cos ' + v('A') + ' 를 써.',
      sol: [v('a') + sup(2) + ' = ' + b + sup(2) + ' + ' + c + sup(2) + ' ' + M + ' 2·' + b + '·' + c + '·cos ' + A + '°', v('a') + sup(2) + ' = ' + b * b + ' + ' + c * c + ' ' + M + ' 2·' + b + '·' + c + '·' + par((A === 60 ? '' : M) + fr(1, 2)) + ' = ' + n, v('a') + ' &gt; 0 이므로 ' + v('a') + ' = ' + rt(n) + (k > 1 ? ' = ' + amk(an) : '')] };
  });
  // A5 등차·등비
  add('A5', 'ar1', 1, function () {
    var a = ri(-5, 9), d = nz(-4, 5), n = ri(5, 12);
    return { q: '첫째항이 ' + sg(a) + ', 공차가 ' + sg(d) + ' 인 등차수열의 제' + n + '항은?', a: String(a + (n - 1) * d), p: { a: a, d: d, n: n },
      hint: '일반항은 ' + sb(v('a'), v('n')) + ' = ' + v('a') + ' + (' + v('n') + ' ' + M + ' 1)' + v('d') + ' 야.',
      sol: [sb(v('a'), n) + ' = ' + sg(a) + ' + (' + n + ' ' + M + ' 1)·' + pn(d) + ' = ' + (a + (n - 1) * d)] };
  });
  add('A5', 'ar2', 2, function () {
    var a = ri(-5, 9), d = nz(-3, 4), i = ri(2, 4), j = i + ri(3, 5), k = j + ri(2, 5);
    var ai = a + (i - 1) * d, aj = a + (j - 1) * d, ak = a + (k - 1) * d;
    return { q: '등차수열 {' + v('a') + '<sub>' + v('n') + '</sub>} 에서 ' + v('a') + '<sub>' + i + '</sub> = ' + sg(ai) + ', ' + v('a') + '<sub>' + j + '</sub> = ' + sg(aj) + ' 일 때, ' + v('a') + '<sub>' + k + '</sub> 의 값은?',
      a: String(ak), p: { a: a, d: d, k: k }, hint: '두 항의 차는 (항 번호의 차) × (공차) 야.',
      sol: ['공차를 ' + v('d') + ' 라 하면 ' + v('d') + ' = ' + fr(sg(aj) + ' ' + M + ' ' + pn(ai), j - i) + ' = ' + sg(d), '따라서 ' + sb(v('a'), k) + ' = ' + sb(v('a'), j) + ' + ' + (k - j) + v('d') + ' = ' + sg(aj) + ' + ' + (k - j) + '·' + pn(d) + ' = ' + ak] };
  });
  add('A5', 'ge2', 2, function () {
    var a = nz(-3, 3), r = pick([2, -2, 3]), i = 2, j = 5;
    var ai = a * Math.pow(r, i - 1), aj = a * Math.pow(r, j - 1), k = pick([3, 4, 6]), ak = a * Math.pow(r, k - 1);
    if (Math.abs(ak) > 1000) k = 4, ak = a * Math.pow(r, 3);
    return { q: '등비수열 {' + v('a') + '<sub>' + v('n') + '</sub>} 에서 ' + v('a') + '<sub>2</sub> = ' + sg(ai) + ', ' + v('a') + '<sub>5</sub> = ' + sg(aj) + ' 일 때, ' + v('a') + '<sub>' + k + '</sub> 의 값은? (공비는 실수)',
      a: String(ak), p: { a: a, r: r, k: k }, hint: fr(sb(v('a'), 5), sb(v('a'), 2)) + ' = ' + v('r') + sup(3) + ' 을 이용해.',
      sol: ['공비를 ' + v('r') + ' 라 하면 ' + v('r') + sup(3) + ' = ' + fr(sg(aj), sg(ai)) + ' = ' + r * r * r + ' 이고, ' + v('r') + ' 는 실수이므로 ' + v('r') + ' = ' + sg(r), '따라서 ' + sb(v('a'), k) + ' = ' + sb(v('a'), 2) + v('r') + (k > 3 ? sup(k - 2) : '') + ' = ' + sg(ai) + '·' + pn(r) + (k > 3 ? sup(k - 2) : '') + ' = ' + ak] };
  });
  add('A5', 'sum', 3, function () {
    if (R() < 0.5) {
      var a = ri(-3, 6), d = nz(-2, 4), n = ri(6, 12), S = n * (2 * a + (n - 1) * d) / 2;
      return { q: '첫째항 ' + sg(a) + ', 공차 ' + sg(d) + ' 인 등차수열의 첫째항부터 제' + n + '항까지의 합은?', a: String(S), p: { a: a, d: d, n: n, g: 0 },
        hint: sb(v('S'), v('n')) + ' = ' + fr(v('n') + '{2' + v('a') + ' + (' + v('n') + ' ' + M + ' 1)' + v('d') + '}', 2) + ' 를 써.', sol: [sb(v('S'), n) + ' = ' + fr(n + '{2·' + pn(a) + ' + ' + (n - 1) + '·' + pn(d) + '}', 2) + ' = ' + S] };
    }
    var a2 = ri(1, 3), r = pick([2, 3]), n2 = r === 2 ? ri(4, 7) : ri(3, 5), S2 = a2 * (Math.pow(r, n2) - 1) / (r - 1);
    return { q: '첫째항 ' + a2 + ', 공비 ' + r + ' 인 등비수열의 첫째항부터 제' + n2 + '항까지의 합은?', a: String(S2), p: { a: a2, r: r, n: n2, g: 1 },
      hint: sb(v('S'), v('n')) + ' = ' + fr(v('a') + '(' + v('r') + sup(v('n')) + ' ' + M + ' 1)', v('r') + ' ' + M + ' 1') + ' 을 써.', sol: [sb(v('S'), n2) + ' = ' + fr((a2 === 1 ? '' : a2) + '(' + r + sup(n2) + ' ' + M + ' 1)', r + ' ' + M + ' 1') + ' = ' + S2] };
  });
  // A6 수열의 합
  add('A6', 'lin', 1, function () {
    var a = nz(-3, 4), b = ri(-5, 5), n = ri(5, 10), S = a * n * (n + 1) / 2 + b * n;
    return { q: sig(v('k') + '=1', n, par(poly([b, a], v('k')))) + ' 의 값은?', a: String(S), p: { a: a, b: b, n: n },
      hint: sig(v('k') + '=1', v('n'), v('k')) + ' = ' + fr(v('n') + '(' + v('n') + ' + 1)', 2) + ' 이고, 상수의 합은 (상수) × (항의 개수) 야.',
      sol: ['(주어진 식) = ' + sg(a) + '·' + fr(n + '·' + (n + 1), 2) + (b ? ' + ' + pn(b) + '·' + n : '') + ' = ' + S] };
  });
  add('A6', 'prop', 2, function () {
    var n = ri(5, 10), S = ri(-6, 20), T = ri(1, 30), p = nz(-3, 4), q = ri(-4, 5);
    return { q: sig(v('k') + '=1', n, v('a') + '<sub>' + v('k') + '</sub>') + ' = ' + sg(S) + ' 일 때, ' + sig(v('k') + '=1', n, par(poly([q, p], v('a') + '<sub>' + v('k') + '</sub>'))) + ' 의 값은?',
      a: String(p * S + q * n), p: { n: n, S: S, p: p, q: q }, hint: 'Σ 는 쪼갤 수 있어. 상수의 합은 (상수) × (항의 개수) 야.',
      sol: ['(주어진 식) = ' + co(p) + sig(v('k') + '=1', n, sb(v('a'), v('k'))) + (q ? ' + ' + sig(v('k') + '=1', n, pn(q)) : ''), '(주어진 식) = ' + sg(p) + '·' + pn(S) + (q ? ' + ' + pn(q) + '·' + n : '') + ' = ' + (p * S + q * n)] };
  });
  add('A6', 'sq', 2, function () {
    var n = ri(4, 9), c = ri(-3, 3), S = n * (n + 1) * (2 * n + 1) / 6 + c * n * (n + 1) / 2;
    return { q: sig(v('k') + '=1', n, par(poly([0, c, 1], v('k')))) + ' 의 값은?', a: String(S), p: { n: n, c: c },
      hint: sig(v('k') + '=1', v('n'), v('k') + sup(2)) + ' = ' + fr(v('n') + '(' + v('n') + ' + 1)(2' + v('n') + ' + 1)', 6) + ' 을 써.',
      sol: ['(주어진 식) = ' + fr(n + '·' + (n + 1) + '·' + (2 * n + 1), 6) + (c ? ' + ' + pn(c) + '·' + fr(n + '·' + (n + 1), 2) : '') + ' = ' + S] };
  });
  add('A6', 'tele', 3, function () {
    var n = ri(5, 20);
    if (R() < 0.5) return { q: sig(v('k') + '=1', n, fr(1, v('k') + '(' + v('k') + ' + 1)')) + ' 의 값은?', a: qs(Q(n, n + 1)), p: { n: n, g: 0 },
      hint: fr(1, v('k') + '(' + v('k') + ' + 1)') + ' = ' + fr(1, v('k')) + ' ' + M + ' ' + fr(1, v('k') + ' + 1') + ' 로 쪼개면 중간 항이 모두 지워져.',
      sol: ['(주어진 식) = ' + par('1 ' + M + ' ' + fr(1, 2)) + ' + ' + par(fr(1, 2) + ' ' + M + ' ' + fr(1, 3)) + ' + … + ' + par(fr(1, n) + ' ' + M + ' ' + fr(1, n + 1)), '중간 항이 모두 지워지므로 1 ' + M + ' ' + fr(1, n + 1) + ' = ' + fq(Q(n, n + 1))] };
    return { q: sig(v('k') + '=1', n, fr(2, '(2' + v('k') + ' ' + M + ' 1)(2' + v('k') + ' + 1)')) + ' 의 값은?', a: qs(Q(2 * n, 2 * n + 1)), p: { n: n, g: 1 },
      hint: fr(2, '(2' + v('k') + ' ' + M + ' 1)(2' + v('k') + ' + 1)') + ' = ' + fr(1, '2' + v('k') + ' ' + M + ' 1') + ' ' + M + ' ' + fr(1, '2' + v('k') + ' + 1') + ' 로 쪼개 봐.',
      sol: ['(주어진 식) = ' + par('1 ' + M + ' ' + fr(1, 3)) + ' + ' + par(fr(1, 3) + ' ' + M + ' ' + fr(1, 5)) + ' + … + ' + par(fr(1, 2 * n - 1) + ' ' + M + ' ' + fr(1, 2 * n + 1)), '중간 항이 모두 지워지므로 1 ' + M + ' ' + fr(1, 2 * n + 1) + ' = ' + fq(Q(2 * n, 2 * n + 1))] };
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
    return { q: v('a') + '<sub>1</sub> = ' + a + ' 이고, ' + sb(v('a'), v('n') + '+1') + ' = ' + cases([[fr(sb(v('a'), v('n')), 2), '(' + sb(v('a'), v('n')) + ' 이 짝수)'], [sb(v('a'), v('n')) + ' + 3', '(' + sb(v('a'), v('n')) + ' 이 홀수)']]) + ' 일 때, ' + sb(v('a'), k) + ' 의 값은?',
      a: String(x), p: { a: a, k: k }, hint: '짝수인지 홀수인지 확인하며 하나씩 구해.', sol: [sb(v('a'), 1) + ' 부터 차례로 구하면 ' + path.join(', ')] };
  });

  // ════════ 미적분Ⅰ ════════
  add('C1', 'sub', 1, function () {
    var c = [ri(-5, 5), ri(-4, 4), nz(-3, 3)], a = ri(-3, 3);
    return { q: lim(X + '→' + sg(a), par(poly(c))) + ' 의 값은?', a: String(pv(c, a)), p: { c: c, a: a },
      hint: '다항함수는 그냥 대입.', sol: ['다항함수이므로 ' + X + ' = ' + sg(a) + ' 에서의 함숫값과 같다.', poly(c).replace(/<i>x<\/i>/g, par(sg(a))) + ' = ' + pv(c, a)] };
  });
  add('C1', 'zz', 2, function () {
    var r = ri(-4, 4), s = ri(-5, 5); if (r === s) s++;
    // (x−r)(x−s)/(x−r) → r − s
    var num = [r * s, -(r + s), 1];
    return { q: lim(X + '→' + sg(r), fr(poly(num), poly([-r, 1]))) + ' 의 값은?', a: String(r - s), p: { r: r, s: s },
      hint: '대입하면 ' + fr(0, 0) + ' 꼴이야. 분자를 인수분해해서 약분해.',
      sol: ['분자를 인수분해하면 ' + poly(num) + ' = ' + (r ? par(poly([-r, 1])) : X) + (s ? par(poly([-s, 1])) : X), '약분하면 ' + lim(X + '→' + sg(r), (s ? par(poly([-s, 1])) : X)) + ' = ' + (r - s)] };
  });
  add('C1', 'inf', 2, function () {
    var p = nz(-6, 6), q = nz(1, 4), deg = pick([1, 2, 3]);
    var num = [ri(-5, 5)], den = [ri(1, 5)]; for (var i = 1; i < deg; i++) { num.push(ri(-4, 4)); den.push(ri(-4, 4)); } num.push(p); den.push(q);
    return { q: lim(X + '→∞', fr(poly(num), poly(den))) + ' 의 값은?', a: qs(Q(p, q)), p: { num: num, den: den },
      hint: '분모의 최고차항으로 분자·분모를 나눠.', sol: ['분자와 분모의 차수가 같으므로 극한값은 최고차항의 계수의 비이다.', '따라서 극한값은 ' + (p < 0 ? M : '') + fr(Math.abs(p), q) + (Q(p, q).d === q ? '' : ' = ' + fq(Q(p, q)))] };
  });
  add('C1', 'ab', 3, function () {
    var r = nz(-3, 3), L = ri(-5, 6), a = L - 2 * r, b = -r * r - a * r;
    return { q: lim(X + '→' + sg(r), fr(X + sup(2) + ' + ' + v('a') + X + ' + ' + v('b'), poly([-r, 1]))) + ' = ' + sg(L) + ' 일 때, 상수 ' + v('a') + ', ' + v('b') + ' 에 대하여 ' + v('a') + ' + ' + v('b') + ' 의 값은?',
      a: String(a + b), p: { r: r, L: L }, hint: '(분모) → 0 이고 극한값이 있으면 (분자) → 0 이어야 해.',
      sol: ['(분모) → 0 이므로 (분자) → 0 이어야 한다. 즉 ' + r * r + ' + ' + co(r) + v('a') + ' + ' + v('b') + ' = 0', '이때 분자는 (' + poly([-r, 1]) + ')(' + X + ' + ' + sg(r) + ' + ' + v('a') + ') 로 인수분해되므로 극한값은 ' + sg(2 * r) + ' + ' + v('a') + ' = ' + sg(L), '따라서 ' + v('a') + ' = ' + sg(a) + ', ' + v('b') + ' = ' + sg(b) + ' 이고 ' + v('a') + ' + ' + v('b') + ' = ' + (a + b)] };
  });
  add('C1', 'rt', 3, function () {
    var p = nz(-8, 8);
    return { q: lim(X + '→∞', par(rt(poly([0, p, 1])) + ' ' + M + ' ' + X)) + ' 의 값은?', a: qs(Q(p, 2)), p: { p: p },
      hint: '∞ ' + M + ' ∞ 꼴이야. 분모를 1 로 보고 분자를 유리화해.',
      sol: ['분자를 유리화하면', rt(poly([0, p, 1])) + ' ' + M + ' ' + X + ' = ' + fr(co(p) + X, rt(poly([0, p, 1])) + ' + ' + X) + ' = ' + fr(sg(p), rt('1 ' + (p < 0 ? M : '+') + ' ' + fr(Math.abs(p), X)) + ' + 1'), X + ' → ∞ 일 때 ' + fr(Math.abs(p), X) + ' → 0 이므로 극한값은 ' + (p < 0 ? M : '') + fr(Math.abs(p), 2) + (p % 2 ? '' : ' = ' + sg(p / 2))] };
  });
  add('C2', 'pw', 1, function () {
    var r = ri(-2, 3), m = nz(-3, 3), k = ri(-4, 4), a = m * r + k - r;
    // x<r: x + a ;  x≥r: m x + k
    return { q: '함수 ' + v('f') + '(' + X + ') = ' + cases([[X + ' + ' + v('a'), '(' + X + ' &lt; ' + sg(r) + ')'], [poly([k, m]), '(' + X + ' ≥ ' + sg(r) + ')']]) + ' 가 실수 전체에서 연속일 때, 상수 ' + v('a') + ' 의 값은?',
      a: String(a), p: { r: r, m: m, k: k }, hint: '이어지는 점에서 좌극한, 우극한, 함숫값이 모두 같아야 해.',
      sol: [X + ' = ' + sg(r) + ' 에서 연속이어야 하므로 좌극한과 함숫값이 같다.', sg(r) + ' + ' + v('a') + ' = ' + sg(m) + '·' + pn(r) + (k ? ' + ' + sg(k) : '') + ' = ' + (m * r + k), '따라서 ' + v('a') + ' = ' + a] };
  });
  add('C2', 'hole', 2, function () {
    var r = nz(-4, 4), s = ri(-4, 4);
    return { q: '함수 ' + v('f') + '(' + X + ') = ' + cases([[fr(poly([-r * s, s - r, 1]), poly([-r, 1])), '(' + X + ' ≠ ' + sg(r) + ')'], [v('k'), '(' + X + ' = ' + sg(r) + ')']]) + ' 가 ' + X + ' = ' + sg(r) + ' 에서 연속일 때, ' + v('k') + ' 의 값은?',
      a: String(r + s), p: { r: r, s: s }, hint: '연속이면 함숫값과 극한값이 같아.',
      sol: ['분자를 인수분해하면 ' + poly([-r * s, s - r, 1]) + ' = (' + poly([-r, 1]) + ')' + (s ? '(' + poly([s, 1]) + ')' : X), '연속이므로 ' + v('k') + ' = ' + lim(X + '→' + sg(r), (s ? par(poly([s, 1])) : X)) + ' = ' + (r + s)] };
  });
  add('C2', 'prod', 3, function () {
    var r = nz(-3, 3), s = ri(-4, 4), a = s - r, c = -r * s;
    return { q: '다항함수 ' + v('f') + '(' + X + ') 가 모든 실수 ' + X + ' 에 대하여 (' + poly([-r, 1]) + ')' + v('f') + '(' + X + ') = ' + X + sup(2) + ' + ' + v('a') + X + (c ? (c > 0 ? ' + ' + c : ' ' + M + ' ' + (-c)) : '') + ' 를 만족시킬 때, ' + v('f') + '(' + sg(r) + ') 의 값은? (' + v('a') + ' 는 상수)',
      a: String(r + s), p: { r: r, s: s }, hint: X + ' = ' + sg(r) + ' 일 때 좌변이 0 이야. 그걸로 ' + v('a') + ' 부터 구해.',
      sol: [X + ' = ' + sg(r) + ' 일 때 좌변이 0 이므로 ' + r * r + ' + ' + co(r) + v('a') + ' + ' + sg(c) + ' = 0, ' + v('a') + ' = ' + sg(a), poly([c, a, 1]) + ' = (' + poly([-r, 1]) + ')' + (s ? '(' + poly([s, 1]) + ')' : X) + ' 이므로 ' + v('f') + '(' + X + ') = ' + poly([s, 1]), '따라서 ' + v('f') + '(' + sg(r) + ') = ' + (r + s)] };
  });
  add('C3', 'dv', 1, function () {
    var c = [ri(-5, 5), ri(-5, 5), ri(-3, 3), nz(-2, 2)], k = ri(-2, 2), d = pd(c);
    return { q: v('f') + '(' + X + ') = ' + poly(c) + ' 일 때, ' + v('f') + "′(" + sg(k) + ') 의 값은?', a: String(pv(d, k)), p: { c: c, k: k },
      hint: '(xⁿ)′ = nxⁿ⁻¹.', sol: [v('f') + "′(" + X + ') = ' + poly(d), '따라서 ' + v('f') + "′(" + sg(k) + ') = ' + pv(d, k)] };
  });
  add('C3', 'hlim', 2, function () {
    var c = [ri(-5, 5), ri(-4, 4), nz(-3, 3)], a = ri(-2, 3), p = ri(1, 3), q = ri(0, 2), fp = pv(pd(c), a);
    var num = v('f') + '(' + sg(a) + ' + ' + (p === 1 ? '' : p) + v('h') + ') ' + M + ' ' + v('f') + '(' + sg(a) + (q ? ' ' + M + ' ' + (q === 1 ? '' : q) + v('h') : '') + ')';
    return { q: v('f') + '(' + X + ') = ' + poly(c) + ' 일 때, ' + lim(v('h') + '→0', fr(num, v('h'))) + ' 의 값은?', a: String((p + q) * fp), p: { c: c, a: a, p: p, q: q },
      hint: '미분계수의 정의 꼴 두 개로 쪼개 봐. ' + v('h') + ' 의 계수만큼 곱해져.',
      sol: ['(주어진 식) = ' + (p === 1 ? '' : p) + v('f') + "′(" + sg(a) + ')' + (q ? ' + ' + (q === 1 ? '' : q) + v('f') + "′(" + sg(a) + ') = ' + (p + q) + v('f') + "′(" + sg(a) + ')' : ''), v('f') + "′(" + X + ') = ' + poly(pd(c)) + ' 이므로 ' + v('f') + "′(" + sg(a) + ') = ' + fp, '따라서 구하는 값은 ' + (p + q === 1 ? '' : (p + q) + ' × ' + pn(fp) + ' = ') + (p + q) * fp] };
  });
  add('C3', 'prod', 3, function () {
    var a = ri(-3, 3), b = nz(-3, 3), c = ri(-4, 4), k = ri(-2, 2);
    // f = (x²+a)(bx+c),  f' = 2x(bx+c) + b(x²+a)
    var val = 2 * k * (b * k + c) + b * (k * k + a);
    return { q: v('f') + '(' + X + ') = (' + poly([a, 0, 1]) + ')(' + poly([c, b]) + ') 일 때, ' + v('f') + "′(" + sg(k) + ') 의 값은?', a: String(val), p: { a: a, b: b, c: c, k: k },
      hint: '곱의 미분: (gh)′ = g′h + gh′.',
      sol: [v('f') + "′(" + X + ') = 2' + X + '(' + poly([c, b]) + ') + ' + co(b) + '(' + poly([a, 0, 1]) + ')', '따라서 ' + v('f') + "′(" + sg(k) + ') = 2·' + pn(k) + '·' + pn(b * k + c) + ' + ' + sg(b) + '·' + pn(k * k + a) + ' = ' + val] };
  });
  add('C3', 'diffab', 3, function () {
    var p = nz(-3, 3), a = 2 + p, b = 1 + p - a; // f(x)=x²+px (x<1), ax+b (x≥1): 미분가능 → a=2+p, b=1+p−a
    return { q: '함수 ' + v('f') + '(' + X + ') = ' + cases([[poly([0, p, 1]), '(' + X + ' &lt; 1)'], [v('a') + X + ' + ' + v('b'), '(' + X + ' ≥ 1)']]) + ' 가 ' + X + ' = 1 에서 미분가능할 때, ' + v('a') + v('b') + ' 의 값은?',
      a: String(a * b), p: { p: p }, hint: '연속이라는 조건과 미분계수가 같다는 조건, 두 가지를 써.',
      sol: [X + ' = 1 에서 연속이므로 1 + ' + sg(p) + ' = ' + v('a') + ' + ' + v('b'), X + ' = 1 에서 좌우 미분계수가 같으므로 2 + ' + sg(p) + ' = ' + v('a'), '따라서 ' + v('a') + ' = ' + sg(a) + ', ' + v('b') + ' = ' + sg(b) + ' 이고 ' + v('a') + v('b') + ' = ' + a * b] };
  });
  add('C4', 'tan', 1, function () {
    var c = [ri(-4, 4), ri(-3, 3), nz(-2, 2)], k = ri(-2, 2), m = pv(pd(c), k), y0 = pv(c, k), b = y0 - m * k;
    return { q: '곡선 ' + v('y') + ' = ' + poly(c) + ' 위의 점 (' + sg(k) + ', ' + sg(y0) + ') 에서의 접선의 ' + v('y') + '절편은?', a: String(b), p: { c: c, k: k },
      hint: '접선의 방정식은 ' + v('y') + ' = ' + v('f') + '′(' + v('a') + ')(' + X + ' ' + M + ' ' + v('a') + ') + ' + v('f') + '(' + v('a') + ') 야. 여기에 ' + X + ' = 0 을 넣어.',
      sol: [v('f') + "′(" + X + ') = ' + poly(pd(c)) + ' 이므로 접선의 기울기는 ' + v('f') + "′(" + sg(k) + ') = ' + sg(m), '접선의 방정식은 ' + v('y') + ' = ' + co(m) + (k ? '(' + X + ' ' + M + ' ' + pn(k) + ')' : X) + ' + ' + sg(y0), X + ' = 0 을 대입하면 ' + v('y') + '절편은 ' + sg(b)] };
  });
  add('C4', 'ext', 2, function () {
    var p = ri(-3, 1), q = p + 2 * ri(1, 2), c = ri(-4, 4);
    var cf = [c, 3 * p * q, -3 * (p + q) / 2, 1], d = pv(cf, p) - pv(cf, q);
    return { q: '함수 ' + v('f') + '(' + X + ') = ' + poly(cf) + ' 의 극댓값과 극솟값의 차는?', a: String(d), p: { cf: cf },
      hint: 'f′(x) = 0 인 두 점에서 함숫값을 구해 빼.',
      sol: [v('f') + "′(" + X + ') = 3' + (p ? '(' + poly([-p, 1]) + ')' : X) + (q ? '(' + poly([-q, 1]) + ')' : X) + ' = 0 에서 ' + X + ' = ' + sg(p) + ', ' + sg(q), '극댓값은 ' + v('f') + '(' + sg(p) + ') = ' + pv(cf, p) + ', 극솟값은 ' + v('f') + '(' + sg(q) + ') = ' + pv(cf, q), '따라서 차는 ' + d] };
  });
  add('C4', 'roots', 3, function () {
    var a = ri(1, 2), cf = [0, -3 * a * a, 0, 1], m = 2 * a * a * a;
    return { q: '방정식 ' + poly(cf) + ' = ' + v('k') + ' 가 서로 다른 세 실근을 갖도록 하는 정수 ' + v('k') + ' 의 개수는?', a: String(2 * m - 1), p: { a: a },
      hint: 'y = f(x) 와 y = k 의 교점 3개 → 극솟값 &lt; k &lt; 극댓값.',
      sol: [v('f') + '(' + X + ') = ' + poly(cf) + ' 라 하면 ' + v('f') + "′(" + X + ') = 3(' + poly([a, 1]) + ')(' + poly([-a, 1]) + ')', '극댓값은 ' + v('f') + '(' + sg(-a) + ') = ' + m + ', 극솟값은 ' + v('f') + '(' + a + ') = ' + sg(-m), sg(-m) + ' &lt; ' + v('k') + ' &lt; ' + m + ' 이어야 하므로 정수 ' + v('k') + ' 는 ' + (2 * m - 1) + ' 개'] };
  });
  add('C4', 'vel', 2, function () {
    var a = ri(2, 6), b = ri(0, 4); // x(t) = t³ − 3a t² + b t → a(t)=6t−6a=0 at t=a, v(a)= 3a² −6a² + b
    var val = 3 * a * a - 6 * a * a + b;
    return { q: '수직선 위를 움직이는 점 ' + up('P') + ' 의 시각 ' + v('t') + ' 에서의 위치가 ' + v('x') + ' = ' + poly([0, b, -3 * a, 1], v('t')) + ' 이다. 가속도가 0 인 순간의 속도는?', a: String(val), p: { a: a, b: b },
      hint: '속도는 위치의 미분, 가속도는 속도의 미분.',
      sol: ['속도는 ' + v('v') + ' = ' + poly([b, -6 * a, 3], v('t')) + ', 가속도는 ' + v('a') + ' = ' + poly([-6 * a, 6], v('t')), '가속도가 0 인 시각은 ' + v('t') + ' = ' + a + ' 이고, 이때의 속도는 ' + val] };
  });
  add('C5', 'def', 1, function () {
    var a = nz(-3, 4), b = ri(-4, 4), k = ri(1, 4), val = Q(a * k * k + 2 * b * k, 2);
    return { q: intg(0, k, par(poly([b, a]))) + ' 의 값은?', a: qs(val), p: { a: a, b: b, k: k },
      hint: '부정적분 하나 구해서 위끝 − 아래끝.', sol: [intg(0, k, par(poly([b, a]))) + ' = [' + poly([0, b, Q(a, 2)]) + ']<sub>0</sub><sup>' + k + '</sup> = ' + fq(val)] };
  });
  add('C5', 'cubic', 2, function () {
    var a = ri(-1, 1), b = a + ri(1, 2), c = [ri(-3, 3), ri(-2, 2) * 2, 3 * nz(-1, 1)];
    var F = function (t) { return c[2] / 3 * t * t * t + c[1] / 2 * t * t + c[0] * t; };
    var val = Math.round(F(b) - F(a));
    return { q: intg(sg(a), b, par(poly(c))) + ' 의 값은?', a: String(val), p: { c: c, a: a, b: b },
      hint: '∫' + X + sup(v('n')) + ' d' + X + ' = ' + fr(X + sup(v('n') + '+1'), v('n') + ' + 1') + ' 을 항마다 써.',
      sol: [intg(sg(a), b, par(poly(c))) + ' = [' + poly([0, c[0], c[1] / 2, c[2] / 3]) + ']<sub>' + sg(a) + '</sub><sup>' + b + '</sup> = ' + val] };
  });
  add('C5', 'sym', 2, function () {
    var a = ri(1, 2), p = 3 * nz(-1, 1), q = nz(-4, 4), r = ri(-3, 3), s = nz(-2, 2);
    var val = 2 * (p * Math.pow(a, 3) / 3 + r * a);
    return { q: intg(M + a, a, par(poly([r, q, p, s]))) + ' 의 값은?', a: String(val), p: { c: [r, q, p, s], a: a },
      hint: '구간이 대칭이면 홀수 차수 항은 0, 짝수 차수 항은 두 배.',
      sol: ['구간이 대칭이므로 홀수 차수 항 ' + X + sup(3) + ', ' + X + ' 의 적분은 0 이고, 짝수 차수 항의 적분은 두 배가 된다.', '(주어진 식) = 2' + intg(0, a, par(poly([r, 0, p]))) + ' = 2[' + poly([0, r, 0, p / 3]) + ']<sub>0</sub><sup>' + a + '</sup> = ' + val] };
  });
  add('C5', 'Fdef', 3, function () {
    var r = nz(-2, 2), a = nz(-3, 3), c = -r * r * r - a * r * r, k = ri(-2, 2);
    return { q: '다항함수 ' + v('f') + '(' + X + ') 가 모든 실수 ' + X + ' 에 대하여 ' + intg(sg(r), X, v('f') + '(' + v('t') + ')', 'd' + v('t')) + ' = ' + X + sup(3) + ' + ' + v('a') + X + sup(2) + (c ? (c > 0 ? ' + ' + c : ' ' + M + ' ' + (-c)) : '') + ' 를 만족시킬 때, ' + v('f') + '(' + sg(k) + ') 의 값은? (' + v('a') + ' 는 상수)',
      a: String(3 * k * k + 2 * a * k), p: { r: r, a: a, k: k }, hint: X + ' = ' + sg(r) + ' 일 때 좌변이 0 이야. 그다음 양변을 미분해.',
      sol: [X + ' = ' + sg(r) + ' 일 때 좌변이 0 이므로 ' + (r * r * r) + ' + ' + (r * r === 1 ? '' : r * r) + v('a') + ' + ' + sg(c) + ' = 0, ' + v('a') + ' = ' + sg(a), '양변을 ' + X + ' 에 대하여 미분하면 ' + v('f') + '(' + X + ') = ' + poly([0, 2 * a, 3]), '따라서 ' + v('f') + '(' + sg(k) + ') = ' + (3 * k * k + 2 * a * k)] };
  });
  add('C6', 'area1', 1, function () {
    var a = ri(1, 3) * 3, b = ri(1, 3);
    return { q: '곡선 ' + v('y') + ' = ' + poly([0, 0, a]) + ' 과 ' + X + '축 및 직선 ' + X + ' = ' + b + ' 로 둘러싸인 부분의 넓이는?', a: String(a * b * b * b / 3), p: { a: a, b: b },
      hint: '넓이는 (위쪽 함수) − (아래쪽 함수) 를 적분한 값이야.', sol: ['넓이는 ' + intg(0, b, poly([0, 0, a])) + ' = [' + poly([0, 0, 0, a / 3]) + ']<sub>0</sub><sup>' + b + '</sup> = ' + a * b * b * b / 3] };
  });
  add('C6', 'between', 2, function () {
    var k = ri(1, 6), val = Q(k * k * k, 6);
    return { q: '곡선 ' + v('y') + ' = ' + X + sup(2) + ' 과 직선 ' + v('y') + ' = ' + (k === 1 ? '' : k) + X + ' 로 둘러싸인 부분의 넓이는?', a: qs(val), p: { k: k },
      hint: '교점부터 구해. 두 교점 사이에서는 직선이 곡선보다 위에 있어.',
      sol: ['교점의 ' + X + '좌표는 ' + X + sup(2) + ' = ' + (k === 1 ? '' : k) + X + ' 에서 ' + X + ' = 0, ' + k, '넓이는 ' + intg(0, k, par(poly([0, k, -1]))) + ' = [' + poly([0, 0, Q(k, 2), Q(-1, 3)]) + ']<sub>0</sub><sup>' + k + '</sup> = ' + fq(val)] };
  });
  add('C6', 'dist', 3, function () {
    var p = ri(1, 3), T = p + ri(1, 2);
    // v = t² − p t (음수: 0<t<p)  거리 = p³/3 + T³/3 − pT²/2
    var val = qadd(qadd(Q(p * p * p, 3), Q(T * T * T, 3)), Q(-p * T * T, 2));
    return { q: '수직선 위를 움직이는 점 ' + up('P') + ' 의 시각 ' + v('t') + ' 에서의 속도가 ' + v('v') + '(' + v('t') + ') = ' + poly([0, -p, 1], v('t')) + ' 일 때, ' + v('t') + ' = 0 부터 ' + v('t') + ' = ' + T + ' 까지 움직인 거리는?', a: qs(val), p: { p: p, T: T },
      hint: '움직인 거리는 속도의 절댓값을 적분한 값이야. ' + v('v') + ' 의 부호가 바뀌는 ' + v('t') + ' = ' + p + ' 에서 구간을 나눠.',
      sol: ['0 &lt; ' + v('t') + ' &lt; ' + p + ' 에서 ' + v('v') + '(' + v('t') + ') &lt; 0 이고, ' + v('t') + ' &gt; ' + p + ' 에서 ' + v('v') + '(' + v('t') + ') &gt; 0 이다.', '움직인 거리는 ' + M + intg(0, p, v('v') + '(' + v('t') + ')', 'd' + v('t')) + ' + ' + intg(p, T, v('v') + '(' + v('t') + ')', 'd' + v('t')) + ' = ' + fq(Q(p * p * p, 6)) + ' + ' + fq(qadd(val, Q(-p * p * p, 6))) + ' = ' + fq(val)] };
  });

  // ════════ 확률과 통계 ════════
  add('P1', 'basic', 1, function () {
    var t = pick(['P', 'C', 'Π', 'H']), n = ri(3, 6), r = ri(2, t === 'P' || t === 'C' ? Math.min(n, 4) : 3);
    var val = t === 'P' ? P(n, r) : t === 'C' ? C(n, r) : t === 'Π' ? Math.pow(n, r) : C(n + r - 1, r);
    var how = { P: (function () { var s = []; for (var i = 0; i < r; i++) s.push(n - i); return s.join(' × '); })(), C: fr(cnr(n, r, 'P'), r + '!') + ' = ' + fr(P(n, r), fact(r)), 'Π': n + sup(r), H: cnr(n + r - 1, r) + ' = ' + fr(cnr(n + r - 1, r, 'P'), r + '!') }[t];
    return { q: cnr(n, r, t) + ' 의 값은?', a: String(val), p: { t: t, n: n, r: r }, hint: { P: '서로 다른 ' + v('n') + ' 개에서 ' + v('r') + ' 개를 뽑아 나열하는 순열이야. ' + v('n') + ' 부터 1 씩 줄여 가며 ' + v('r') + ' 개를 곱해.', C: '조합은 ' + cnr(v('n'), v('r')) + ' = ' + fr(cnr(v('n'), v('r'), 'P'), v('r') + '!') + ' 로 계산해.', 'Π': '중복순열은 ' + cnr(v('n'), v('r'), 'Π') + ' = ' + v('n') + sup(v('r')) + ' 이야.', H: '중복조합은 ' + cnr(v('n'), v('r'), 'H') + ' = ' + cnr(v('n') + '+' + v('r') + M + '1', v('r')) + ' 로 바꿔 계산해.' }[t], sol: [cnr(n, r, t) + ' = ' + how + ' = ' + val] };
  });
  add('P1', 'word', 2, function () {
    var w = pick(['AABBC', 'AAABB', 'AABBCC', 'AAABC', 'LEVEL', 'APPLE', 'BANANA', 'AABCD']);
    var cnt = {}, i; for (i = 0; i < w.length; i++) cnt[w[i]] = (cnt[w[i]] || 0) + 1;
    var den = 1, dens = []; for (var k in cnt) { den *= fact(cnt[k]); if (cnt[k] > 1) dens.push(cnt[k] + '!'); }
    var val = fact(w.length) / den;
    return { q: w.split('').map(function (ch) { return up(ch); }).join(', ') + ' 의 ' + w.length + '개 문자를 모두 일렬로 나열하는 경우의 수는?', a: String(val), p: { w: w },
      hint: '같은 것이 있는 순열이야. 전체를 나열하는 경우의 수를, 같은 문자끼리 자리를 바꾸는 경우의 수로 나눠.', sol: [fr(w.length + '!', dens.join(' × ')) + ' = ' + val] };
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
    if (kind === 0) { val = C(n + 2, 2); how = '서로 다른 3개에서 중복을 허락하여 ' + n + '개를 고르는 경우와 같으므로 ' + cnr(3, n, 'H') + ' = ' + cnr(n + 2, 2) + ' = ' + val; }
    else if (kind === 1) { val = C(n - 1, 2); how = X + ', ' + v('y') + ', ' + v('z') + ' 에 1 씩 먼저 주면 남은 ' + (n - 3) + '개를 나누어 주는 경우이므로 ' + cnr(3, n - 3, 'H') + ' = ' + cnr(n - 1, 2) + ' = ' + val; }
    else { val = C(n - 3 + 2, 2); how = X + ' 에 1, ' + v('y') + ' 에 2 를 먼저 주면 남은 ' + (n - 3) + '개를 나누어 주는 경우이므로 ' + cnr(3, n - 3, 'H') + ' = ' + cnr(n - 1, 2) + ' = ' + val; }
    var cond = ['음이 아닌 정수', '자연수', '음이 아닌 정수이고 ' + X + ' ≥ 1, ' + v('y') + ' ≥ 2 인'][kind];
    return { q: '방정식 ' + X + ' + ' + v('y') + ' + ' + v('z') + ' = ' + n + ' 을 만족시키는 ' + cond + ' 해 (' + X + ', ' + v('y') + ', ' + v('z') + ') 의 개수는?', a: String(val), p: { n: n, kind: kind },
      hint: '중복조합으로 세. 최소 조건이 있으면 그만큼 먼저 나누어 주고 시작해.', sol: [how] };
  });
  add('P2', 'coef', 1, function () {
    var n = ri(3, 6), a = nz(-2, 3), k = ri(1, n - 1), val = C(n, k) * Math.pow(a, n - k);
    return { q: '(' + poly([a, 1]) + ')' + sup(n) + ' 의 전개식에서 ' + X + (k > 1 ? sup(k) : '') + ' 의 계수는?', a: String(val), p: { n: n, a: a, k: k },
      hint: '(' + X + ' + ' + v('a') + ')' + sup(v('n')) + ' 의 전개식의 일반항은 ' + cnr(v('n'), v('r')) + X + sup(v('r')) + v('a') + sup(v('n') + M + v('r')) + ' 이야.',
      sol: [X + (k > 1 ? sup(k) : '') + ' 의 계수는 ' + cnr(n, k) + '·' + pn(a) + sup(n - k) + ' = ' + C(n, k) + '·' + pn(Math.pow(a, n - k)) + ' = ' + val] };
  });
  add('P2', 'const', 2, function () {
    var n = pick([4, 6]), a = nz(-2, 3), r = n / 2, val = C(n, r) * Math.pow(a, r);
    return { q: par(X + (a < 0 ? ' ' + M + ' ' : ' + ') + fr(Math.abs(a), X)) + sup(n) + ' 의 전개식에서 상수항은?', a: String(val), p: { n: n, a: a },
      hint: '일반항은 ' + cnr(v('n'), v('r')) + X + sup(v('n') + M + v('r')) + par(fr(v('a'), X)) + sup(v('r')) + ' = ' + cnr(v('n'), v('r')) + v('a') + sup(v('r')) + X + sup(v('n') + M + '2' + v('r')) + ' 이야.',
      sol: ['일반항 ' + cnr(n, v('r')) + pn(a) + sup(v('r')) + X + sup(n + M + '2' + v('r')) + ' 에서 ' + n + ' ' + M + ' 2' + v('r') + ' = 0 이므로 ' + v('r') + ' = ' + r, '상수항은 ' + cnr(n, r) + '·' + pn(a) + sup(r) + ' = ' + val] };
  });
  add('P2', 'sum', 3, function () {
    var n = ri(4, 8), kind = pick([0, 1, 2]), val, q;
    if (kind === 0) { val = Math.pow(2, n); q = cnr(n, 0) + ' + ' + cnr(n, 1) + ' + … + ' + cnr(n, n); }
    else if (kind === 1) { val = Math.pow(2, n - 1); q = cnr(n, 0) + ' + ' + cnr(n, 2) + ' + ' + cnr(n, 4) + ' + …'; }
    else { n = Math.min(n, 5); val = Math.pow(3, n); q = sig(v('k') + '=0', n, cnr(n, v('k')) + '·2' + sup(v('k'))); }
    return { q: q + ' 의 값은?', a: String(val), p: { n: n, kind: kind }, hint: '(1 + x)ⁿ 에 x = 1, −1, 2 등을 넣어 봐.',
      sol: [['(1 + ' + X + ')' + sup(n) + ' 의 전개식에 ' + X + ' = 1 을 대입하면 (1 + 1)' + sup(n) + ' = 2' + sup(n) + ' = ' + val, '(1 + 1)' + sup(n) + ' 과 (1 ' + M + ' 1)' + sup(n) + ' 의 전개식을 더하면 짝수 번째 항만 두 번씩 남으므로 2' + sup(n) + ' ÷ 2 = ' + val, '(1 + ' + X + ')' + sup(n) + ' 의 전개식에 ' + X + ' = 2 를 대입하면 (1 + 2)' + sup(n) + ' = 3' + sup(n) + ' = ' + val][kind]] };
  });
  add('P3', 'dice', 1, function () {
    var s = ri(3, 11), c = 6 - Math.abs(7 - s), val = Q(c, 36);
    return { q: '주사위 두 개를 던질 때 나온 눈의 합이 ' + s + ' 일 확률은?', a: qs(val), p: { s: s }, hint: '36가지 중에서 합이 ' + s + ' 인 순서쌍을 세.', sol: ['전체 36가지 중 합이 ' + s + ' 인 경우는 ' + c + '가지', '따라서 확률은 ' + fr(c, 36) + (val.d === 36 ? '' : ' = ' + fq(val))] };
  });
  add('P3', 'draw', 2, function () {
    var r = ri(2, 5), w = ri(2, 5), val = Q(C(r, 2), C(r + w, 2));
    return { q: '빨간 공 ' + r + '개, 흰 공 ' + w + '개가 들어 있는 주머니에서 공 2개를 동시에 꺼낼 때, 모두 빨간 공일 확률은?', a: qs(val), p: { r: r, w: w },
      hint: '전체 경우는 ' + cnr(r + w, 2) + ', 빨간 공만 뽑는 경우는 ' + cnr(r, 2) + ' 야.', sol: [fr(cnr(r, 2), cnr(r + w, 2)) + ' = ' + fr(C(r, 2), C(r + w, 2)) + (val.d === C(r + w, 2) ? '' : ' = ' + fq(val))] };
  });
  add('P3', 'comp', 2, function () {
    var n = ri(2, 5), val = Q(Math.pow(2, n) - 1, Math.pow(2, n));
    return { q: '동전 ' + n + '개를 동시에 던질 때, 적어도 한 개는 앞면이 나올 확률은?', a: qs(val), p: { n: n }, hint: '‘적어도’는 여사건으로. 1 에서 모두 뒷면일 확률을 빼.', sol: ['모두 뒷면이 나올 확률은 ' + par(fr(1, 2)) + sup(n) + ' = ' + fr(1, Math.pow(2, n)), '따라서 구하는 확률은 1 ' + M + ' ' + fr(1, Math.pow(2, n)) + ' = ' + fq(val)] };
  });
  add('P3', 'union', 3, function () {
    var d = pick([6, 8, 10, 12]), a = ri(2, d - 3), b = ri(2, d - 3), ab = ri(1, Math.min(a, b) - 1 || 1);
    if (a + b - ab > d) return G.P3[3].f();
    var u = Q(a + b - ab, d);
    return { q: '두 사건 A, B 에 대하여 P(A) = ' + fq(Q(a, d)) + ', P(B) = ' + fq(Q(b, d)) + ', P(A ∪ B) = ' + fq(u) + ' 일 때, P(A ∩ B) 의 값은?', a: qs(Q(ab, d)), p: { a: a, b: b, ab: ab, d: d },
      hint: 'P(A ∪ B) = P(A) + P(B) − P(A ∩ B).', sol: ['P(A ∩ B) = P(A) + P(B) ' + M + ' P(A ∪ B)', 'P(A ∩ B) = ' + fq(Q(a, d)) + ' + ' + fq(Q(b, d)) + ' ' + M + ' ' + fq(u) + ' = ' + fq(Q(ab, d))] };
  });
  add('P4', 'cond', 1, function () {
    var d = pick([6, 8, 10, 12]), a = ri(2, d - 1), ab = ri(1, a - 1), val = Q(ab, a);
    return { q: 'P(A) = ' + fq(Q(a, d)) + ', P(A ∩ B) = ' + fq(Q(ab, d)) + ' 일 때, P(B | A) 의 값은?', a: qs(val), p: { a: a, ab: ab, d: d }, hint: 'P(B | A) = ' + fr('P(A ∩ B)', 'P(A)') + ' 야.', sol: ['P(B | A) = ' + fr('P(A ∩ B)', 'P(A)') + ' = ' + fq(Q(ab, d)) + ' ÷ ' + fq(Q(a, d)) + ' = ' + fq(val)] };
  });
  add('P4', 'indep', 2, function () {
    var a = pick([Q(1, 2), Q(1, 3), Q(2, 3), Q(1, 4), Q(3, 4), Q(2, 5)]), b = pick([Q(1, 2), Q(1, 3), Q(2, 3), Q(1, 4), Q(3, 5)]);
    var u = qadd(qadd(a, b), qmul(Q(-1), qmul(a, b)));
    return { q: '두 사건 A, B 가 서로 독립이고 P(A) = ' + fq(a) + ', P(A ∪ B) = ' + fq(u) + ' 일 때, P(B) 의 값은?', a: qs(b), p: { a: a, b: b },
      hint: '독립이면 P(A ∩ B) = P(A)P(B).',
      sol: ['독립이므로 P(A ∩ B) = P(A)P(B) = ' + fq(a) + 'P(B)', 'P(A ∪ B) = P(A) + P(B) ' + M + ' P(A ∩ B) 에서 ' + fq(u) + ' = ' + fq(a) + ' + P(B) ' + M + ' ' + fq(a) + 'P(B)', '이것을 풀면 P(B) = ' + fq(b)] };
  });
  add('P4', 'bayes', 3, function () {
    var k = pick([2, 3]), pa = Q(1, k);   // 주사위 눈이 k의 배수면 A
    var r1 = ri(1, 4), w1 = ri(1, 4), r2 = ri(1, 4), w2 = ri(1, 4);
    var pRA = qmul(pa, Q(r1, r1 + w1)), pRB = qmul(Q(k - 1, k), Q(r2, r2 + w2)), tot = qadd(pRA, pRB);
    var val = Q(pRA.n * tot.d, pRA.d * tot.n);
    return { q: '주사위를 던져 ' + k + ' 의 배수의 눈이 나오면 주머니 ' + up('A') + '(빨강 ' + r1 + ', 흰색 ' + w1 + ')에서, 아니면 주머니 ' + up('B') + '(빨강 ' + r2 + ', 흰색 ' + w2 + ')에서 공 하나를 꺼낸다. 꺼낸 공이 빨간 공일 때, 그 공이 주머니 ' + up('A') + ' 에서 나왔을 확률은?', a: qs(val), p: { k: k, r1: r1, w1: w1, r2: r2, w2: w2 },
      hint: '분모는 빨간 공이 나오는 전체 확률, 곧 두 주머니의 경우를 더한 값이야.',
      sol: ['주머니 ' + up('A') + ' 를 고르고 빨간 공이 나올 확률은 ' + fq(pa) + ' × ' + fq(Q(r1, r1 + w1)) + ' = ' + fq(pRA), '주머니 ' + up('B') + ' 를 고르고 빨간 공이 나올 확률은 ' + fq(Q(k - 1, k)) + ' × ' + fq(Q(r2, r2 + w2)) + ' = ' + fq(pRB), '따라서 구하는 확률은 ' + fr(fq(pRA), fq(pRA) + ' + ' + fq(pRB)) + ' = ' + fq(val)] };
  });
  add('P5', 'binom', 1, function () {
    var o = pick([[36, 1, 6], [18, 1, 3], [20, 1, 2], [50, 1, 5], [40, 1, 4], [24, 1, 3], [60, 1, 3], [30, 1, 6]]), n = o[0], p = Q(o[1], o[2]);
    var want = pick(['E', 'V']), val = want === 'E' ? Q(n * p.n, p.d) : Q(n * p.n * (p.d - p.n), p.d * p.d);
    return { q: '확률변수 ' + v('X') + ' 가 이항분포 B(' + n + ', ' + fq(p) + ') 를 따를 때, ' + want + '(' + v('X') + ') 의 값은?', a: qs(val), p: { n: n, p: o, want: want },
      hint: 'E(' + v('X') + ') = ' + v('n') + v('p') + ', V(' + v('X') + ') = ' + v('n') + v('p') + '(1 ' + M + ' ' + v('p') + ') 야.',
      sol: [want === 'E' ? 'E(' + v('X') + ') = ' + n + ' × ' + fq(p) + ' = ' + fq(val) : 'V(' + v('X') + ') = ' + n + ' × ' + fq(p) + ' × ' + fq(Q(p.d - p.n, p.d)) + ' = ' + fq(val)] };
  });
  add('P5', 'lin', 2, function () {
    var E = ri(-3, 6), V = ri(1, 5), a = nz(-3, 4), b = ri(-5, 5), want = pick(['E', 'V']);
    var val = want === 'E' ? a * E + b : a * a * V;
    return { q: 'E(' + v('X') + ') = ' + sg(E) + ', V(' + v('X') + ') = ' + V + ' 일 때, ' + want + '(' + poly([b, a], v('X')) + ') 의 값은?', a: String(val), p: { E: E, V: V, a: a, b: b, want: want },
      hint: 'E(aX+b) = aE(X)+b, V(aX+b) = a²V(X).',
      sol: [want === 'E' ? 'E(' + poly([b, a], v('X')) + ') = ' + sg(a) + '·' + pn(E) + (b ? ' + ' + sg(b) : '') + ' = ' + val : 'V(' + poly([b, a], v('X')) + ') = ' + pn(a) + sup(2) + '·' + V + ' = ' + val] };
  });
  add('P5', 'table', 3, function () {
    var w = pick([[1, 2, 3, 4], [1, 1, 2, 4], [2, 3, 3, 2], [1, 3, 3, 1], [3, 2, 2, 1], [1, 2, 2, 3]]), s = w[0] + w[1] + w[2] + w[3];
    var E = Q(w[1] + 2 * w[2] + 3 * w[3], s);
    return { q: '확률변수 ' + v('X') + ' 가 0, 1, 2, 3 을 가지고 P(' + v('X') + ' = ' + v('k') + ') 가 차례로 ' + w.map(function (x) { return (x === 1 ? '' : x) + v('a'); }).join(', ') + ' 일 때, E(' + v('X') + ') 의 값은?', a: qs(E), p: { w: w },
      hint: '확률의 합이 1 이라는 것에서 ' + v('a') + ' 부터 구해.',
      sol: ['확률의 합이 1 이므로 ' + s + v('a') + ' = 1, ' + v('a') + ' = ' + fr(1, s), 'E(' + v('X') + ') = (0·' + w[0] + ' + 1·' + w[1] + ' + 2·' + w[2] + ' + 3·' + w[3] + ')' + v('a') + ' = ' + (w[1] + 2 * w[2] + 3 * w[3]) + ' × ' + fr(1, s) + ' = ' + fq(E)] };
  });
  add('P6', 'mean', 1, function () {
    var m = ri(10, 80), sd = pick([2, 4, 6, 8, 10, 12]), n = pick([4, 9, 16, 25, 36]), want = pick(['E', 'V', 'σ']);
    var val = want === 'E' ? Q(m) : want === 'V' ? Q(sd * sd, n) : Q(sd, Math.sqrt(n));
    return { q: '평균 ' + m + ', 표준편차 ' + sd + ' 인 모집단에서 크기 ' + n + ' 인 표본을 임의추출할 때, 표본평균 ' + v('X̄') + ' 의 ' + { E: '평균은', V: '분산은', 'σ': '표준편차는' }[want] + '?', a: qs(val), p: { m: m, sd: sd, n: n, want: want },
      hint: 'E(' + v('X̄') + ') = ' + v('m') + ', V(' + v('X̄') + ') = ' + fr('σ' + sup(2), v('n')) + ', σ(' + v('X̄') + ') = ' + fr('σ', rt(v('n'))) + ' 야.',
      sol: [{ E: 'E(' + v('X̄') + ') = ' + m, V: 'V(' + v('X̄') + ') = ' + fr(sd + sup(2), n) + ' = ' + fq(val), 'σ': 'σ(' + v('X̄') + ') = ' + fr(sd, rt(n)) + ' = ' + fq(val) }[want]] };
  });
  add('P6', 'sym', 2, function () {
    var m = ri(10, 60), d = ri(2, 10), a = m - d, b = m + d;
    return { q: '확률변수 ' + v('X') + ' 가 정규분포 N(' + v('m') + ', 4) 를 따르고 P(' + v('X') + ' ≤ ' + a + ') = P(' + v('X') + ' ≥ ' + b + ') 일 때, ' + v('m') + ' 의 값은?', a: String(m), p: { a: a, b: b },
      hint: '정규분포 곡선은 평균에 대해 대칭.', sol: ['정규분포 곡선은 직선 ' + X + ' = ' + v('m') + ' 에 대하여 대칭이므로 ' + v('m') + ' = ' + fr(a + ' + ' + b, 2) + ' = ' + m] };
  });
  add('P6', 'z', 2, function () {
    var m = ri(40, 70), s = pick([2, 4, 5, 10]), z = pick([1, 2, -1, -2, Q(1, 2), Q(3, 2)]);
    if (typeof z === 'number') z = Q(z);
    var k = m + s * z.n / z.d;
    if (Math.round(k) !== k) return G.P6[2].f();
    return { q: '확률변수 ' + v('X') + ' 가 정규분포 N(' + m + ', ' + s * s + ') 를 따를 때, P(' + v('X') + ' ≤ ' + k + ') = P(' + v('Z') + ' ≤ ' + v('c') + ') 를 만족시키는 ' + v('c') + ' 의 값은? (' + v('Z') + ' 는 표준정규분포)', a: qs(z), p: { m: m, s: s, k: k },
      hint: v('Z') + ' = ' + fr(v('X') + ' ' + M + ' ' + v('m'), 'σ') + ' 로 표준화해.', sol: [v('c') + ' = ' + fr(k + ' ' + M + ' ' + m, s) + ' = ' + fq(z)] };
  });
  add('P6', 'ci', 3, function () {
    var o = pick([[5, 49, 1.96], [6, 36, 1.96], [10, 100, 1.96], [4, 64, 1.96], [5, 25, 2.58], [10, 100, 2.58], [3, 36, 2.58]]);
    var sd = o[0], n = o[1], z = o[2], len = Math.round(2 * z * sd / Math.sqrt(n) * 1000) / 1000;
    var lq = parse(String(len));
    return { q: '표준편차가 ' + sd + ' 인 정규분포를 따르는 모집단에서 크기 ' + n + ' 인 표본을 임의추출하여 모평균을 신뢰도 ' + (z === 1.96 ? 95 : 99) + '% 로 추정한 신뢰구간의 길이는? (P(|Z| ≤ ' + z + ') = 0.' + (z === 1.96 ? 95 : 99) + ')', a: String(len), p: { sd: sd, n: n, z: z },
      hint: '신뢰구간의 길이는 2 × ' + z + ' × ' + fr('σ', rt(v('n'))) + ' 야.', sol: ['신뢰구간의 길이는', '2 × ' + z + ' × ' + fr(sd, rt(n)) + ' = 2 × ' + z + ' × ' + fq(Q(sd, Math.sqrt(n))) + ' = ' + len] };
  });

  // 모비율: √(pq/n) 이 깔끔하게 떨어지는 (p, n) 만 쓴다.
  var PHAT = [[1, 2, 100], [1, 2, 400], [1, 5, 100], [4, 5, 100], [1, 5, 400], [4, 5, 400], [1, 10, 100], [9, 10, 100], [1, 10, 900], [9, 10, 900], [1, 5, 1600], [4, 5, 1600]];
  var PH = v('p\u0302'), QH = v('q\u0302');
  function dec(x) { return String(Math.round(x * 1e6) / 1e6); }
  function phatSd(o) { return Q(Math.round(Math.sqrt(o[0] * (o[1] - o[0]))), o[1] * Math.round(Math.sqrt(o[2]))); }
  add('P6', 'phat', 2, function () {
    var o = pick(PHAT), P = Q(o[0], o[1]), Qq = Q(o[1] - o[0], o[1]), n = o[2], want = pick(['E', 'V', 'σ', 'σ']);
    var V = Q(o[0] * (o[1] - o[0]), o[1] * o[1] * n), sd = phatSd(o), val = want === 'E' ? P : want === 'V' ? V : sd;
    var pq = fq(P) + ' × ' + fq(Qq);
    return { q: '모비율이 ' + fq(P) + ' 인 모집단에서 크기 ' + n + ' 인 표본을 임의추출할 때, 표본비율 ' + PH + ' 의 ' + { E: '평균은', V: '분산은', 'σ': '표준편차는' }[want] + '?', a: qs(val), p: { pn: o[0], pd: o[1], n: n, want: want },
      hint: 'E(' + PH + ') = ' + v('p') + ', V(' + PH + ') = ' + fr(v('p') + v('q'), v('n')) + ', σ(' + PH + ') = ' + rt(fr(v('p') + v('q'), v('n'))) + ' 야. (' + v('q') + ' = 1 ' + M + ' ' + v('p') + ')',
      sol: want === 'E' ? ['표본비율의 평균은 모비율과 같으므로 E(' + PH + ') = ' + fq(P)] : [v('q') + ' = 1 ' + M + ' ' + fq(P) + ' = ' + fq(Qq), want === 'V' ? 'V(' + PH + ') = ' + fr(pq, n) + ' = ' + fq(V) : 'σ(' + PH + ') = ' + rt(fr(pq, n)) + ' = ' + rt(fq(V)) + ' = ' + fq(sd)] };
  });
  var PCTX = [['어느 고등학교 학생', '자전거로 통학한다고', '이 고등학교 전체 학생 중 자전거로 통학하는 학생의 비율'], ['어느 고등학교 학생', '아침 식사를 한다고', '이 고등학교 전체 학생 중 아침 식사를 하는 학생의 비율'], ['어느 도시의 시민', '대중교통으로 출근한다고', '이 도시 전체 시민 중 대중교통으로 출근하는 시민의 비율'], ['어느 지역의 고등학생', '동아리 활동을 한다고', '이 지역 전체 고등학생 중 동아리 활동을 하는 학생의 비율'], ['어느 도서관의 회원', '전자책을 이용한다고', '이 도서관 전체 회원 중 전자책을 이용하는 회원의 비율']];
  function pest(side) {
    var o = pick(PHAT), n = o[2], k = n * o[0] / o[1], z = pick([1.96, 1.96, 2.58]), c = pick(PCTX), ph = o[0] / o[1], sd = phatSd(o), s = sd.n / sd.d;
    var who = c[0], what = c[1], conf = z === 1.96 ? 95 : 99, val = side === 'len' ? 2 * z * s : side === 'hi' ? ph + z * s : ph - z * s;
    var root = rt(fr(dec(ph) + ' × ' + dec(1 - ph), n));
    return { q: who + ' ' + n + '명을 임의추출하여 조사하였더니 ' + k + '명이 ' + what + ' 답하였다. ' + c[2] + ' ' + v('p') + ' 에 대한 신뢰도 ' + conf + '% 의 신뢰구간이 ' + v('a') + ' ≤ ' + v('p') + ' ≤ ' + v('b') + ' 일 때, ' + (side === 'len' ? v('b') + ' ' + M + ' ' + v('a') : side === 'hi' ? v('b') : v('a')) + ' 의 값은? (단, P(|' + v('Z') + '| ≤ ' + z + ') = 0.' + conf + ')', a: dec(val), p: { k: k, n: n, z: z, side: side },
      hint: '표본비율 ' + PH + ' = ' + fr(k, n) + ' 부터 구해. 신뢰구간은 ' + PH + ' ' + M + ' ' + z + rt(fr(PH + QH, v('n'))) + ' ≤ ' + v('p') + ' ≤ ' + PH + ' + ' + z + rt(fr(PH + QH, v('n'))) + ' 야. (' + QH + ' = 1 ' + M + ' ' + PH + ')',
      sol: ['표본비율은 ' + PH + ' = ' + fr(k, n) + ' = ' + dec(ph) + ', ' + QH + ' = ' + dec(1 - ph), rt(fr(PH + QH, v('n'))) + ' = ' + root + ' = ' + dec(s),
        side === 'len' ? '따라서 ' + v('b') + ' ' + M + ' ' + v('a') + ' = 2 × ' + z + ' × ' + dec(s) + ' = ' + dec(val) : '따라서 ' + (side === 'hi' ? v('b') : v('a')) + ' = ' + dec(ph) + (side === 'hi' ? ' + ' : ' ' + M + ' ') + z + ' × ' + dec(s) + ' = ' + dec(val)] };
  }
  add('P6', 'pci', 3, function () { return pest('len'); });
  add('P6', 'pb', 3, function () { return pest(pick(['hi', 'lo'])); });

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

  window.MathGen = { UNITS: UNITS, G: G, gen: gen, byId: byId, unit: unit, same: same, parse: parse, val: val, tree: tree, num: num, amk: amk, Q: Q, qs: qs, C: C, P: P, fact: fact, pv: pv, pd: pd };
})();
