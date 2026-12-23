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

  // ════════ 대수 · 교과서 유형 보강 (미래엔 대수 교과서의 문제 유형을 보고 넣음) ════════
  function an(i) { return sb(v('a'), i); }
  function rootAns(n, d, rad) { var q = Q(n, d); return (q.n === 1 ? '' : q.n) + '√' + rad + (q.d > 1 ? '/' + q.d : ''); }   // (n/d)√rad
  function simpRoot(n) { var k = 1; for (var i = 2; i * i <= n; i++) if (n % (i * i) === 0) k = i; var m = n / (k * k); return m === 1 ? String(k) : (k === 1 ? '' : k) + '√' + m; }
  function pm(n) { return n < 0 ? ' ' + M + ' ' + (-n) : ' + ' + n; }                    // 뒤에 붙는 상수항
  // A1
  add('A1', 'exp', 1, function () {
    var k = pick([2, 3, 5]), n = pick([2, 3, 4]), e, p, q, r;
    do { e = k === 2 ? ri(1, 4) : k === 3 ? ri(1, 3) : ri(1, 2); p = ri(1, 2 * n + 1); q = ri(1, 2 * n + 1); r = p + q - e * n; } while (r < 1 || r === n || p % n === 0 || q % n === 0 || r > 3 * n);
    var val = Math.pow(k, e), E = function (x) { return k + sup(fq(Q(x, n))); };
    return { q: E(p) + ' × ' + E(q) + ' ÷ ' + E(r) + ' 의 값은?', a: String(val), p: { k: k, p: p, q: q, r: r, n: n },
      hint: '밑이 같으면 곱셈은 지수의 덧셈, 나눗셈은 지수의 뺄셈이야.',
      sol: ['(주어진 식) = ' + k + sup(fq(Q(p, n)) + ' + ' + fq(Q(q, n)) + ' ' + M + ' ' + fq(Q(r, n))), '지수를 계산하면 ' + e + ' 이므로 구하는 값은 ' + (e > 1 ? k + sup(e) + ' = ' + val : val)] };
  });
  add('A1', 'logdef', 1, function () {
    var p, i, j;
    do { p = pick([2, 3, 5]); i = pick([-2, -1, 1, 2, 3]); j = nz(-4, 5); } while (i === j || (i === 1 && j > 0) || Math.pow(p, Math.abs(i)) > 27 || Math.pow(p, Math.abs(j)) > 81);
    var S = function (e) { return e > 0 ? String(Math.pow(p, e)) : fr(1, Math.pow(p, -e)); }, t = Q(j, i);
    return { q: ln(S(i), S(j)) + ' 의 값은?', a: qs(t), p: { b: Math.pow(p, i), x: Math.pow(p, j) },
      hint: '구하는 값을 ' + v('t') + ' 라 하면 (밑)' + sup(v('t')) + ' = (진수) 야. 밑과 진수를 ' + p + '의 거듭제곱으로 바꿔 봐.',
      sol: ['구하는 값을 ' + v('t') + ' 라 하면 ' + par(S(i)) + sup(v('t')) + ' = ' + S(j), '밑과 진수를 ' + p + '의 거듭제곱으로 나타내면 ' + p + sup(sg(i) + v('t')) + ' = ' + p + sup(sg(j)), '따라서 ' + sg(i) + v('t') + ' = ' + sg(j) + ' 에서 ' + v('t') + ' = ' + fq(t)] };
  });
  add('A1', 'chain', 2, function () {
    var a = pick([2, 3]), m = a === 2 ? ri(2, 5) : ri(2, 4), mids = a === 2 ? pick([[3], [5], [3, 5], [7], [3, 7]]) : pick([[2], [5], [2, 5], [7]]), c = Math.pow(a, m);
    var seq = [a].concat(mids).concat([c]), parts = [], fs = [];
    for (var i = 0; i + 1 < seq.length; i++) { parts.push(ln(seq[i], seq[i + 1])); fs.push(fr('log ' + seq[i + 1], 'log ' + seq[i])); }
    return { q: parts.join(' × ') + ' 의 값은?', a: String(m), p: { seq: seq },
      hint: '밑의 변환으로 밑을 모두 같게 만들면 가운데가 약분돼.',
      sol: ['밑의 변환을 쓰면 (주어진 식) = ' + fs.join(' × '), '약분하면 ' + fr('log ' + c, 'log ' + a) + ' = ' + ln(a, c), c + ' = ' + a + sup(m) + ' 이므로 구하는 값은 ' + m] };
  });
  add('A1', 'comm', 2, function () {
    var o = pick([[5, -1, 1], [20, 1, 1], [50, -1, 2], [0.2, 1, -1], [200, 1, 2], [0.5, -1, 0], [500, -1, 3], [4, 2, 0], [8, 3, 0], [40, 2, 1], [25, -2, 2], [0.05, -1, -1], [2000, 1, 3], [80, 3, 1], [0.4, 2, -1], [2.5, -2, 1]]);
    var N = o[0], a = o[1], b = o[2], t = a * 3010 + b * 10000, as = (t < 0 ? '-' : '') + String(Math.abs(t) / 10000);
    var P2 = function (e) { return e === 1 ? '2' : '2' + sup(e); }, P10 = function (e) { return e === 1 ? '10' : '10' + sup(e); };
    var nu = [], de = []; if (b > 0) nu.push(P10(b)); if (a > 0) nu.push(P2(a)); if (b < 0) de.push(P10(-b)); if (a < 0) de.push(P2(-a));
    var dec = de.length ? fr(nu.join(' × ') || '1', de.join(' × ')) : nu.join(' × ');
    var terms = (a === 1 ? 'log 2' : a === -1 ? M + ' log 2' : sg(a) + ' log 2'), expr = b ? b + (a < 0 ? ' ' + M + ' ' + (a === -1 ? '' : -a + ' ') + 'log 2' : ' + ' + (a === 1 ? '' : a + ' ') + 'log 2') : terms;
    if (b < 0) expr = (a === 1 ? '' : a === -1 ? M : sg(a) + ' ') + 'log 2 ' + M + ' ' + (-b);
    return { q: 'log 2 = 0.3010 으로 계산할 때, log ' + N + ' 의 값은?', a: as, p: { N: N },
      hint: N + ' 을 2 와 10 의 거듭제곱의 곱이나 몫으로 나타내 봐. log 10 = 1 이야.',
      sol: [N + ' = ' + dec + ' 이므로 log ' + N + ' = ' + expr, '따라서 log ' + N + ' = ' + as.replace('-', M)] };
  });
  add('A1', 'digits', 3, function () {
    var o = pick([[2, 3010, [10, 20, 30, 40, 50]], [3, 4771, [10, 20, 30]], [5, 6990, [10, 20, 30]], [6, 7781, [10, 20]], [7, 8451, [10, 20]]]);
    var b = o[0], n = pick(o[2]), t = o[1] * n, ip = Math.floor(t / 10000), lg = '0.' + o[1];
    return { q: 'log ' + b + ' = ' + lg + ' 으로 계산할 때, ' + b + sup(n) + ' 은 몇 자리 자연수인가?', a: String(ip + 1), p: { b: b, n: n },
      hint: 'log ' + b + sup(n) + ' 의 값을 구해서 정수 부분을 봐. 10' + sup(v('m')) + ' ≤ ' + v('N') + ' &lt; 10' + sup(v('m') + ' + 1') + ' 이면 ' + v('N') + ' 은 (' + v('m') + ' + 1)자리 수야.',
      sol: ['log ' + b + sup(n) + ' = ' + n + ' × ' + lg + ' = ' + t / 10000, ip + ' ≤ log ' + b + sup(n) + ' &lt; ' + (ip + 1) + ' 이므로 10' + sup(ip) + ' ≤ ' + b + sup(n) + ' &lt; 10' + sup(ip + 1), '따라서 ' + b + sup(n) + ' 은 ' + (ip + 1) + '자리 자연수이다.'] };
  });
  add('A1', 'sym2', 3, function () {
    var k = ri(2, 5), a = v('a'), x = v('x'), t = Q(k * k - k + 1, k);
    return { q: a + ' &gt; 0 이고 ' + a + sup('2' + x) + ' = ' + k + ' 일 때, ' + fr(a + sup('3' + x) + ' + ' + a + sup(M + '3' + x), a + sup(x) + ' + ' + a + sup(M + x)) + ' 의 값은?', a: qs(t), p: { k: k },
      hint: '분모와 분자에 ' + a + sup(x) + ' 을 곱하면 ' + a + sup('2' + x) + ' 만 남아.',
      sol: ['분모와 분자에 ' + a + sup(x) + ' 을 곱하면 (주어진 식) = ' + fr(a + sup('4' + x) + ' + ' + a + sup(M + '2' + x), a + sup('2' + x) + ' + 1'), a + sup('4' + x) + ' = ' + k * k + ', ' + a + sup(M + '2' + x) + ' = ' + fr(1, k) + ' 이므로 (주어진 식) = ' + fr(k * k + ' + ' + fr(1, k), k + ' + 1') + ' = ' + fq(t)] };
  });
  // A2
  add('A2', 'logeq', 1, function () {
    var b = pick([2, 3]), m = b === 2 ? ri(1, 5) : ri(1, 3), c = nz(-5, 5), val = Math.pow(b, m);
    return { q: '방정식 ' + ln(b, par(X + pm(-c))) + ' = ' + m + ' 의 해는?', a: String(val + c), p: { b: b, c: c, m: m },
      hint: '로그의 정의에서 (진수) = (밑)' + sup('(로그의 값)') + ' 이야.',
      sol: ['로그의 정의에서 ' + X + pm(-c) + ' = ' + b + sup(m) + ' = ' + val, '따라서 ' + X + ' = ' + (val + c) + ' (이때 진수는 양수이다.)'] };
  });
  add('A2', 'asym', 2, function () {
    var b = pick([2, 3]), m = nz(-3, 4), j = ri(1, b === 2 ? 3 : 2), n = nz(-4, 5), px = m + Math.pow(b, j), py = j + n, mm = v('m'), nn = v('n');
    return { q: '함수 ' + v('y') + ' = ' + ln(b, par(X + ' ' + M + ' ' + mm)) + ' + ' + nn + ' 의 그래프의 점근선이 직선 ' + X + ' = ' + sg(m) + ' 이고, 그래프가 점 (' + sg(px) + ', ' + sg(py) + ') 를 지난다. ' + mm + ' + ' + nn + ' 의 값은? (단, ' + mm + ', ' + nn + ' 은 상수)', a: String(m + n), p: { b: b, m: m, px: px, py: py },
      hint: v('y') + ' = ' + ln(b, par(X + ' ' + M + ' ' + mm)) + ' + ' + nn + ' 의 점근선은 직선 ' + X + ' = ' + mm + ' 이야.',
      sol: ['점근선이 직선 ' + X + ' = ' + mm + ' 이므로 ' + mm + ' = ' + sg(m), '점 (' + sg(px) + ', ' + sg(py) + ') 를 지나므로 ' + sg(py) + ' = ' + ln(b, Math.pow(b, j)) + ' + ' + nn + ' = ' + j + ' + ' + nn + ' 에서 ' + nn + ' = ' + sg(n), '따라서 ' + mm + ' + ' + nn + ' = ' + sg(m + n)] };
  });
  add('A2', 'logmax', 2, function () {
    var b = pick([2, 3]), s = pick([1, -1]), p = ri(-2, 3), i = ri(0, 1), j = i + ri(1, b === 2 ? 2 : 1), q = nz(-3, 4), lo = p + Math.pow(b, i), hi = p + Math.pow(b, j), want = pick(['M', 'm']);
    var base = s > 0 ? b : fr(1, b), val = want === 'M' ? (s > 0 ? j + q : -i + q) : (s > 0 ? i + q : -j + q), at = (want === 'M') === (s > 0) ? hi : lo;
    var body = ln(base, p ? par(X + pm(-p)) : X) + pm(q);
    return { q: sg(lo) + ' ≤ ' + X + ' ≤ ' + sg(hi) + ' 에서 함수 ' + v('y') + ' = ' + body + ' 의 ' + (want === 'M' ? '최댓값' : '최솟값') + '은?', a: String(val), p: { b: b, s: s, p: p, q: q, lo: lo, hi: hi, want: want },
      hint: '밑이 1보다 ' + (s > 0 ? '크면 증가' : '작으면 감소') + '하는 함수야. 구간의 어느 끝에서 ' + (want === 'M' ? '가장 큰지' : '가장 작은지') + ' 봐.',
      sol: ['밑이 1보다 ' + (s > 0 ? '크므로 ' + X + ' 의 값이 커지면 ' + v('y') + ' 의 값도 커진다.' : '작으므로 ' + X + ' 의 값이 커지면 ' + v('y') + ' 의 값은 작아진다.'), '따라서 ' + X + ' = ' + sg(at) + ' 일 때 ' + (want === 'M' ? '최댓값' : '최솟값') + '을 가지고, 그 값은 ' + ln(base, at - p) + pm(q) + ' = ' + sg(val)] };
  });
  add('A2', 'subst', 3, function () {
    var b = pick([2, 3]), i = ri(0, b === 2 ? 2 : 1), j = i + ri(1, b === 2 ? 3 - i : 2 - i), r1 = Math.pow(b, i), r2 = Math.pow(b, j), S = r1 + r2, P = r1 * r2, t = v('t');
    return { q: '방정식 ' + b * b + sup(X) + ' ' + M + ' ' + S + '·' + b + sup(X) + ' + ' + P + ' = 0 의 두 실근의 합은?', a: String(i + j), p: { b: b, S: S, P: P },
      hint: b * b + sup(X) + ' = (' + b + sup(X) + ')' + sup(2) + ' 이야. ' + b + sup(X) + ' = ' + t + ' 로 놓아 봐.',
      sol: [b + sup(X) + ' = ' + t + ' (' + t + ' &gt; 0) 로 놓으면 ' + t + sup(2) + ' ' + M + ' ' + S + t + ' + ' + P + ' = 0', '(' + t + ' ' + M + ' ' + r1 + ')(' + t + ' ' + M + ' ' + r2 + ') = 0 에서 ' + t + ' = ' + r1 + ' 또는 ' + t + ' = ' + r2, b + sup(X) + ' = ' + r1 + ' 에서 ' + X + ' = ' + i + ', ' + b + sup(X) + ' = ' + r2 + ' 에서 ' + X + ' = ' + j, '따라서 두 실근의 합은 ' + (i + j)] };
  });
  add('A2', 'quadineq', 3, function () {
    var b = pick([2, 3, 5]), inv = R() < 0.6, r1 = ri(-3, 3), r2 = r1 + ri(2, 6), s = r1 + r2, p = r1 * r2, base = inv ? par(fr(1, b)) : String(b), rhs = poly([-p, s]), cnt = r2 - r1 - 1;
    return { q: '부등식 ' + base + sup(X + sup(2)) + ' ' + (inv ? '&gt;' : '&lt;') + ' ' + base + sup(rhs) + ' 을 만족시키는 정수 ' + X + ' 의 개수는?', a: String(cnt), p: { b: b, inv: inv, s: s, p: p },
      hint: '밑이 같으니 지수끼리 비교해. 밑이 1보다 작으면 부등호의 방향이 바뀌어.',
      sol: [(inv ? '밑이 1보다 작으므로 부등호의 방향이 바뀌어 ' : '밑이 1보다 크므로 ') + X + sup(2) + ' &lt; ' + rhs, '정리하면 ' + poly([p, -s, 1]) + ' &lt; 0, 곧 (' + X + pm(-r1) + ')(' + X + pm(-r2) + ') &lt; 0 이므로 ' + sg(r1) + ' &lt; ' + X + ' &lt; ' + sg(r2), '따라서 정수 ' + X + ' 의 개수는 ' + cnt] };
  });
  // A3
  var TH = v('θ');
  add('A3', 'sector', 1, function () {
    var kind = ri(0, 2), r = ri(2, 9), l = ri(2, 12);
    if (kind === 1 && (r * l) % 2) l++;
    var S = r * l / 2;
    if (kind === 0) return { q: '반지름의 길이가 ' + r + ', 호의 길이가 ' + l + ' 인 부채꼴의 넓이는?', a: qs(Q(r * l, 2)), p: { kind: 0, r: r, l: l },
      hint: '부채꼴의 넓이는 ' + fr(1, 2) + v('r') + v('l') + ' 이야.', sol: ['부채꼴의 넓이는 ' + fr(1, 2) + v('r') + v('l') + ' = ' + fr(1, 2) + ' × ' + r + ' × ' + l + ' = ' + fq(Q(r * l, 2))] };
    if (kind === 1) return { q: '반지름의 길이가 ' + r + ', 넓이가 ' + S + ' 인 부채꼴의 호의 길이는?', a: String(l), p: { kind: 1, r: r, S: S },
      hint: '부채꼴의 넓이는 ' + fr(1, 2) + v('r') + v('l') + ' 이야.', sol: [fr(1, 2) + ' × ' + r + ' × ' + v('l') + ' = ' + S + ' 에서 ' + v('l') + ' = ' + l] };
    return { q: '반지름의 길이가 ' + r + ', 호의 길이가 ' + l + ' 인 부채꼴의 중심각의 크기는 몇 라디안인가?', a: qs(Q(l, r)), p: { kind: 2, r: r, l: l },
      hint: '호의 길이는 ' + v('l') + ' = ' + v('r') + TH + ' 야. (' + TH + ' 는 라디안)', sol: [v('l') + ' = ' + v('r') + TH + ' 에서 ' + l + ' = ' + r + TH + ' 이므로 ' + TH + ' = ' + fq(Q(l, r))] };
  });
  add('A3', 'quad', 2, function () {
    var tr = pick([[3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13], [8, 15, 17], [15, 8, 17]]), a = tr[0], b = tr[1], c = tr[2], qd = pick([2, 3, 4]);
    var ss = qd === 2 ? 1 : -1, cs = qd === 4 ? 1 : -1, V = { sin: Q(ss * a, c), cos: Q(cs * b, c), tan: Q(ss * cs * a, b) };
    var given = pick(['sin', 'cos']), want = pick(given === 'sin' ? ['cos', 'tan'] : ['sin', 'tan']), other = given === 'sin' ? 'cos' : 'sin';
    var sol = [other + sup(2) + ' ' + TH + ' = 1 ' + M + ' ' + given + sup(2) + ' ' + TH + ' = 1 ' + M + ' ' + fr(V[given].n * V[given].n, c * c) + ' = ' + fr(V[other].n * V[other].n, c * c), TH + ' 가 제' + qd + '사분면의 각이므로 ' + other + ' ' + TH + ' ' + (V[other].n > 0 ? '&gt;' : '&lt;') + ' 0 이고, ' + other + ' ' + TH + ' = ' + fq(V[other])];
    if (want === 'tan') sol.push('따라서 tan ' + TH + ' = ' + fr('sin ' + TH, 'cos ' + TH) + ' = ' + fq(V.tan));
    return { q: TH + ' 가 제' + qd + '사분면의 각이고 ' + given + ' ' + TH + ' = ' + fq(V[given]) + ' 일 때, ' + want + ' ' + TH + ' 의 값은?', a: qs(V[want]), p: { qd: qd, given: given, gv: [V[given].n, V[given].d], want: want },
      hint: 'sin' + sup(2) + ' ' + TH + ' + cos' + sup(2) + ' ' + TH + ' = 1 로 크기를 구하고, 사분면으로 부호를 정해.', sol: sol };
  });
  add('A3', 'per', 2, function () {
    var f = pick(['sin', 'cos']), a = nz(-5, 5), c = ri(-3, 4), k = ri(2, 6), inv = R() < 0.35, T = inv ? Q(2, k) : Q(2 * k, 1), Mx = Math.abs(a) + c, w = inv ? k + 'π' + X : fr('π' + X, k);
    if (Math.abs(a) === 1) a = a * 2, Mx = Math.abs(a) + c;
    return { q: '함수 ' + v('y') + ' = ' + sg(a) + ' ' + f + ' ' + w + pm(c).replace(/ \+ 0$/, '') + ' 의 주기를 ' + v('p') + ', 최댓값을 ' + v('M') + ' 이라 할 때, ' + v('p') + ' + ' + v('M') + ' 의 값은?', a: qs(qadd(T, Q(Mx, 1))), p: { f: f, a: a, c: c, k: k, inv: inv },
      hint: v('y') + ' = ' + v('a') + ' ' + f + ' ' + v('b') + X + ' + ' + v('c') + ' 의 주기는 ' + fr('2π', '|' + v('b') + '|') + ', 최댓값은 |' + v('a') + '| + ' + v('c') + ' 야.',
      sol: [X + ' 의 계수가 ' + (inv ? k + 'π' : fr('π', k)) + ' 이므로 주기는 ' + v('p') + ' = 2π ÷ ' + (inv ? k + 'π' : fr('π', k)) + ' = ' + fq(T), '최댓값은 ' + v('M') + ' = |' + sg(a) + '|' + pm(c) + ' = ' + sg(Mx), '따라서 ' + v('p') + ' + ' + v('M') + ' = ' + fq(qadd(T, Q(Mx, 1)))] };
  });
  add('A3', 'tanfr', 2, function () {
    var t, a, b, c, d, num, den;
    do { t = pick([Q(2, 1), Q(3, 1), Q(-2, 1), Q(-3, 1), Q(1, 2), Q(-1, 2), Q(1, 3), Q(-1, 3)]); a = nz(-3, 3); b = nz(-3, 3); c = nz(-3, 3); d = nz(-3, 3); num = qadd(qmul(Q(a, 1), t), Q(b, 1)); den = qadd(qmul(Q(c, 1), t), Q(d, 1)); } while (den.n === 0 || a * d === b * c);
    var L = function (x, y) { return co(x) + (Math.abs(x) === 1 ? '' : ' ') + 'sin ' + TH + (y < 0 ? ' ' + M + ' ' : ' + ') + (Math.abs(y) === 1 ? '' : Math.abs(y) + ' ') + 'cos ' + TH; };
    var Lt = function (x, y) { return co(x) + (Math.abs(x) === 1 ? '' : ' ') + 'tan ' + TH + pm(y); }, res = Q(num.n * den.d, num.d * den.n);
    return { q: 'tan ' + TH + ' = ' + fq(t) + ' 일 때, ' + fr(L(a, b), L(c, d)) + ' 의 값은?', a: qs(res), p: { t: [t.n, t.d], a: a, b: b, c: c, d: d },
      hint: '분모와 분자를 cos ' + TH + ' 로 나누면 tan ' + TH + ' 만 남아.',
      sol: ['분모와 분자를 cos ' + TH + ' 로 나눈다.', '(주어진 식) = ' + fr(Lt(a, b), Lt(c, d)), 'tan ' + TH + ' = ' + fq(t) + ' 를 넣으면 분자는 ' + fq(num) + ', 분모는 ' + fq(den) + ' 이므로 구하는 값은 ' + fq(res)] };
  });
  add('A3', 'sq', 3, function () {
    var f = pick(['sin', 'cos']), g = f === 'sin' ? 'cos' : 'sin', a = pick([1, -1, 2, -2, 3, -3]), c = ri(-3, 3), want = pick(['M', 'm']), t = v('t'), k0 = 1 + c;
    var Mx = Math.abs(a) === 1 ? Q(4 * k0 + 1, 4) : Q(Math.abs(a) + c, 1), mn = Q(c - Math.abs(a), 1), val = want === 'M' ? Mx : mn;
    var atM = Math.abs(a) === 1 ? fq(Q(a, 2)) : sg(a > 0 ? 1 : -1), atm = sg(a > 0 ? -1 : 1);
    return { q: '함수 ' + v('y') + ' = ' + g + sup(2) + ' ' + X + ' ' + (a < 0 ? M : '+') + ' ' + (Math.abs(a) === 1 ? '' : Math.abs(a) + ' ') + f + ' ' + X + (c ? pm(c) : '') + ' 의 ' + (want === 'M' ? '최댓값' : '최솟값') + '은?', a: qs(val), p: { f: f, a: a, c: c, want: want },
      hint: g + sup(2) + ' ' + X + ' = 1 ' + M + ' ' + f + sup(2) + ' ' + X + ' 로 바꾸고 ' + f + ' ' + X + ' = ' + t + ' 로 놓아. ' + t + ' 의 범위는 ' + M + '1 ≤ ' + t + ' ≤ 1 이야.',
      sol: [g + sup(2) + ' ' + X + ' = 1 ' + M + ' ' + f + sup(2) + ' ' + X + ' 이므로 ' + f + ' ' + X + ' = ' + t + ' (' + M + '1 ≤ ' + t + ' ≤ 1) 로 놓으면 ' + v('y') + ' = ' + poly([k0, a, -1], t), '이 이차함수의 그래프는 위로 볼록하고 꼭짓점의 ' + t + '좌표는 ' + fq(Q(a, 2)) + ' 이다.', want === 'M' ? t + ' = ' + atM + ' 일 때 최댓값 ' + fq(Mx) + ' 을 가진다.' : '꼭짓점에서 먼 쪽 끝인 ' + t + ' = ' + atm + ' 일 때 최솟값 ' + fq(mn) + ' 을 가진다.'] };
  });
  add('A3', 'cnt', 3, function () {
    var f = pick(['sin', 'cos']), a = pick([1, -1]), t2 = pick([1, -1, 0, 2, -2]), lin = -(2 * t2 + a), cst = a * t2, t = v('t'), n2 = Math.abs(t2) === 1 ? 1 : t2 === 0 ? 2 : 0;
    var eq = '2 ' + f + sup(2) + ' ' + X + ' ' + (lin < 0 ? M : '+') + ' ' + (Math.abs(lin) === 1 ? '' : Math.abs(lin) + ' ') + f + ' ' + X + (cst ? pm(cst) : '') + ' = 0';
    return { q: '0 ≤ ' + X + ' &lt; 2π 일 때, 방정식 ' + eq + ' 의 서로 다른 실근의 개수는?', a: String(2 + n2), p: { f: f, a: a, t2: t2 },
      hint: f + ' ' + X + ' = ' + t + ' 로 놓고 인수분해해. ' + M + '1 ≤ ' + f + ' ' + X + ' ≤ 1 을 벗어나는 값은 버려.',
      sol: [f + ' ' + X + ' = ' + t + ' 로 놓으면 ' + poly([cst, lin, 2], t) + ' = 0, 곧 (2' + t + pm(-a) + ')' + (t2 === 0 ? t : '(' + t + pm(-t2) + ')') + ' = 0', t + ' = ' + fq(Q(a, 2)) + ' 또는 ' + t + ' = ' + sg(t2), f + ' ' + X + ' = ' + fq(Q(a, 2)) + ' 인 ' + X + ' 는 2개, ' + f + ' ' + X + ' = ' + sg(t2) + ' 인 ' + X + ' 는 ' + (n2 ? n2 + '개' : '없다 (' + M + '1 ≤ ' + f + ' ' + X + ' ≤ 1)'), '따라서 서로 다른 실근의 개수는 ' + (2 + n2)] };
  });
  // A4
  add('A4', 'aR', 1, function () {
    if (R() < 0.5) { var k = ri(3, 16), s = pick([['a', 'A'], ['b', 'B'], ['c', 'C']]);
      return { q: '삼각형 ABC 에서 ' + v(s[0]) + ' = ' + k + ' sin ' + v(s[1]) + ' 일 때, 삼각형 ABC 의 외접원의 반지름의 길이는?', a: qs(Q(k, 2)), p: { kind: 0, k: k },
        hint: '사인법칙 ' + fr(v(s[0]), 'sin ' + v(s[1])) + ' = 2' + v('R') + ' 이야.', sol: [fr(v(s[0]), 'sin ' + v(s[1])) + ' = ' + k + ' 이고 사인법칙에서 이 값은 2' + v('R') + ' 이다.', '따라서 ' + v('R') + ' = ' + fq(Q(k, 2))] }; }
    var Rr = ri(2, 9);
    return { q: '외접원의 반지름의 길이가 ' + Rr + ' 인 삼각형 ABC 에서 ' + fr(v('a') + ' + ' + v('b'), 'sin ' + v('A') + ' + sin ' + v('B')) + ' 의 값은?', a: String(2 * Rr), p: { kind: 1, R: Rr },
      hint: '사인법칙에서 ' + v('a') + ' = 2' + v('R') + ' sin ' + v('A') + ', ' + v('b') + ' = 2' + v('R') + ' sin ' + v('B') + ' 야.',
      sol: [v('a') + ' + ' + v('b') + ' = 2' + v('R') + '(sin ' + v('A') + ' + sin ' + v('B') + ')', '따라서 (주어진 식) = 2' + v('R') + ' = ' + 2 * Rr] };
  });
  add('A4', 'ratio', 2, function () {
    var t = pick([[2, 3, 4], [4, 5, 6], [3, 5, 7], [5, 6, 7], [3, 4, 6], [2, 4, 5], [4, 7, 8], [5, 7, 8], [3, 6, 7], [6, 7, 8], [4, 5, 7]]), w = pick(['A', 'B', 'C']), i = 'ABC'.indexOf(w);
    var o = t[i], x = t[(i + 1) % 3], y = t[(i + 2) % 3], cs = Q(x * x + y * y - o * o, 2 * x * y), k = v('k'), nm = ['a', 'b', 'c'];
    return { q: '삼각형 ABC 에서 sin ' + v('A') + ' : sin ' + v('B') + ' : sin ' + v('C') + ' = ' + t.join(' : ') + ' 일 때, cos ' + v(w) + ' 의 값은?', a: qs(cs), p: { t: t, w: w },
      hint: '사인법칙에서 세 변의 길이의 비가 sin 값의 비와 같아. 코사인법칙으로 이어 가.',
      sol: ['사인법칙에서 ' + v('a') + ' : ' + v('b') + ' : ' + v('c') + ' = ' + t.join(' : ') + ' 이므로 ' + v('a') + ' = ' + t[0] + k + ', ' + v('b') + ' = ' + t[1] + k + ', ' + v('c') + ' = ' + t[2] + k + ' (' + k + ' &gt; 0) 로 놓는다.', '코사인법칙에서 cos ' + v(w) + ' = ' + fr(v(nm[(i + 1) % 3]) + sup(2) + ' + ' + v(nm[(i + 2) % 3]) + sup(2) + ' ' + M + ' ' + v(nm[i]) + sup(2), '2' + v(nm[(i + 1) % 3]) + v(nm[(i + 2) % 3])) + ' = ' + fr(x * x + ' + ' + y * y + ' ' + M + ' ' + o * o, '2·' + x + '·' + y) + ' = ' + fq(cs)] };
  });
  add('A4', 'sinsum', 2, function () {
    var Rr = pick([3, 4, 5, 6, 8, 10]), p = ri(4 * Rr + 1, 5 * Rr), res = Q(p, 2 * Rr);
    return { q: '외접원의 반지름의 길이가 ' + Rr + ' 인 삼각형 ABC 의 둘레의 길이가 ' + p + ' 일 때, sin ' + v('A') + ' + sin ' + v('B') + ' + sin ' + v('C') + ' 의 값은?', a: qs(res), p: { R: Rr, p: p },
      hint: '사인법칙에서 sin ' + v('A') + ' = ' + fr(v('a'), '2' + v('R')) + ' 야. 세 개를 더해 봐.',
      sol: ['사인법칙에서 sin ' + v('A') + ' = ' + fr(v('a'), '2' + v('R')) + ', sin ' + v('B') + ' = ' + fr(v('b'), '2' + v('R')) + ', sin ' + v('C') + ' = ' + fr(v('c'), '2' + v('R')), '따라서 (주어진 식) = ' + fr(v('a') + ' + ' + v('b') + ' + ' + v('c'), '2' + v('R')) + ' = ' + fr(p, 2 * Rr) + (res.d === 2 * Rr ? '' : ' = ' + fq(res))] };
  });
  add('A4', 'para', 2, function () {
    var a = ri(2, 8), b = ri(2, 8), th = pick([30, 45, 60, 120, 135, 150]), rad = th === 30 || th === 150 ? 1 : th === 45 || th === 135 ? 2 : 3;
    var as = rad === 1 ? qs(Q(a * b, 2)) : rootAns(a * b, 2, rad), sn = rad === 1 ? fr(1, 2) : fr(rt(rad), 2);
    return { q: '평행사변형 ABCD 에서 ' + up('AB') + ' = ' + a + ', ' + up('BC') + ' = ' + b + ', ∠' + up('B') + ' = ' + th + '° 일 때, 평행사변형 ABCD 의 넓이는?', a: as, p: { a: a, b: b, th: th },
      hint: '대각선 AC 를 그으면 넓이가 같은 삼각형 두 개로 나뉘어. 삼각형의 넓이는 ' + fr(1, 2) + v('a') + v('c') + ' sin ' + v('B') + ' 야.',
      sol: ['평행사변형의 넓이는 삼각형 ABC 의 넓이의 2배이다.', '삼각형 ABC 의 넓이는 ' + fr(1, 2) + ' × ' + a + ' × ' + b + ' × sin ' + th + '° 이고 sin ' + th + '° = ' + sn, '따라서 구하는 넓이는 ' + a + ' × ' + b + ' × ' + sn + ' = ' + amk(as)] };
  });
  add('A4', 'tri3', 3, function () {
    var o = pick([[5, 8, 7, '1/2', '√3/2', '10√3'], [3, 8, 7, '1/2', '√3/2', '6√3'], [7, 8, 13, '-1/2', '√3/2', '14√3'], [3, 5, 7, '-1/2', '√3/2', '15√3/4'], [14, 15, 13, '3/5', '4/5', '84'], [5, 5, 6, '7/25', '24/25', '12'], [5, 5, 8, '-7/25', '24/25', '12'], [13, 15, 4, '63/65', '16/65', '24'], [9, 10, 17, '-3/5', '4/5', '36'], [7, 15, 20, '-3/5', '4/5', '42'], [6, 25, 29, '-3/5', '4/5', '60'], [13, 13, 10, '119/169', '120/169', '60'], [8, 15, 13, '1/2', '√3/2', '30√3'], [5, 6, 5, '3/5', '4/5', '12'], [10, 17, 21, '-3/5', '4/5', '84']]);
    var a = o[0], b = o[1], c = o[2];
    return { q: '삼각형 ABC 에서 ' + v('a') + ' = ' + a + ', ' + v('b') + ' = ' + b + ', ' + v('c') + ' = ' + c + ' 일 때, 삼각형 ABC 의 넓이는?', a: o[5], p: { a: a, b: b, c: c },
      hint: '코사인법칙으로 cos ' + v('C') + ' 를 구하고, sin ' + v('C') + ' 로 바꾼 다음 ' + fr(1, 2) + v('a') + v('b') + ' sin ' + v('C') + ' 를 써.',
      sol: ['코사인법칙에서 cos ' + v('C') + ' = ' + fr(a + sup(2) + ' + ' + b + sup(2) + ' ' + M + ' ' + c + sup(2), '2·' + a + '·' + b) + ' = ' + amk(o[3]).replace('−', M), 'sin ' + v('C') + ' &gt; 0 이므로 sin ' + v('C') + ' = ' + rt('1 ' + M + ' cos' + sup(2) + ' ' + v('C')) + ' = ' + amk(o[4]), '따라서 넓이는 ' + fr(1, 2) + ' × ' + a + ' × ' + b + ' × ' + amk(o[4]) + ' = ' + amk(o[5])] };
  });
  add('A4', 'Sa', 3, function () {
    var b, c, obt = R() < 0.4, n;
    do { b = ri(2, 8); c = ri(2, 8); } while (b === c);
    n = b * b + c * c + (obt ? 1 : -1) * b * c;
    var S = rootAns(b * c, 4, 3), as = simpRoot(n), A = obt ? 120 : 60;
    return { q: '삼각형 ABC 에서 ' + v('b') + ' = ' + b + ', ' + v('c') + ' = ' + c + ' 이고 넓이가 ' + amk(S) + ' 이다. ' + v('A') + ' 가 ' + (obt ? '둔각' : '예각') + '일 때, ' + v('a') + ' 의 값은?', a: as, p: { b: b, c: c, obt: obt },
      hint: '넓이 ' + fr(1, 2) + v('b') + v('c') + ' sin ' + v('A') + ' 에서 sin ' + v('A') + ' 를 구하고, 각을 정한 뒤 코사인법칙을 써.',
      sol: [fr(1, 2) + ' × ' + b + ' × ' + c + ' × sin ' + v('A') + ' = ' + amk(S) + ' 에서 sin ' + v('A') + ' = ' + fr(rt(3), 2), v('A') + ' 가 ' + (obt ? '둔각' : '예각') + '이므로 ' + v('A') + ' = ' + A + '°', '코사인법칙에서 ' + v('a') + sup(2) + ' = ' + b + sup(2) + ' + ' + c + sup(2) + ' ' + M + ' 2·' + b + '·' + c + '·cos ' + A + '° = ' + n, v('a') + ' &gt; 0 이므로 ' + v('a') + ' = ' + amk(as)] };
  });
  // A5
  add('A5', 'mid', 1, function () {
    var x = ri(-5, 9), d = nz(-4, 5), y = x + 2 * d, a = x + d, b = x + 3 * d;
    return { q: '네 수 ' + sg(x) + ', ' + v('a') + ', ' + sg(y) + ', ' + v('b') + ' 가 이 순서대로 등차수열을 이룰 때, ' + v('a') + ' + ' + v('b') + ' 의 값은?', a: String(a + b), p: { x: x, y: y },
      hint: v('a') + ' 는 양옆 두 수의 평균(등차중항)이야.',
      sol: [v('a') + ' 는 ' + sg(x) + ' 와 ' + sg(y) + ' 의 등차중항이므로 ' + v('a') + ' = ' + fr(sg(x) + ' + ' + pn(y), 2) + ' = ' + sg(a), '공차는 ' + sg(y) + ' ' + M + ' ' + pn(a) + ' = ' + sg(d) + ' 이므로 ' + v('b') + ' = ' + sg(y) + ' + ' + pn(d) + ' = ' + sg(b), '따라서 ' + v('a') + ' + ' + v('b') + ' = ' + sg(a + b)] };
  });
  add('A5', 'gmid', 2, function () {
    var o = pick([[1, 2], [2, 2], [3, 2], [5, 2], [1, 3], [2, 3], [3, 3], [1, 4], [2, 4], [8, Q(1, 2)], [16, Q(1, 2)], [24, Q(1, 2)], [27, Q(1, 3)], [54, Q(1, 3)]]), x = o[0], r = typeof o[1] === 'number' ? Q(o[1], 1) : o[1];
    var a = qmul(Q(x, 1), r), y = qmul(a, r), b = qmul(y, r), s = qadd(a, b);
    return { q: '네 양수 ' + x + ', ' + v('a') + ', ' + qs(y) + ', ' + v('b') + ' 가 이 순서대로 등비수열을 이룰 때, ' + v('a') + ' + ' + v('b') + ' 의 값은?', a: qs(s), p: { x: x, y: y.n },
      hint: v('a') + ' 는 양옆 두 수의 등비중항이야. ' + v('a') + sup(2) + ' = (양옆 두 수의 곱).',
      sol: [v('a') + sup(2) + ' = ' + x + ' × ' + qs(y) + ' = ' + x * y.n + ' 이고 ' + v('a') + ' &gt; 0 이므로 ' + v('a') + ' = ' + qs(a), '공비는 ' + fr(qs(a), x) + ' = ' + fq(r) + ' 이므로 ' + v('b') + ' = ' + qs(y) + ' × ' + fq(r) + ' = ' + qs(b), '따라서 ' + v('a') + ' + ' + v('b') + ' = ' + qs(s)] };
  });
  add('A5', 'when', 2, function () {
    var neg = R() < 0.65, a = ri(10, 40), d = ri(2, 7), N = Math.floor(a / d) + 2, a1 = neg ? a : -a, dd = neg ? -d : d, n = v('n');
    return { q: '첫째항이 ' + sg(a1) + ', 공차가 ' + sg(dd) + ' 인 등차수열에서 처음으로 ' + (neg ? '음수' : '양수') + '가 되는 항은 제몇 항인가?', a: String(N), p: { a: a1, d: dd },
      hint: '일반항 ' + an(n) + ' 을 구해서 ' + an(n) + ' ' + (neg ? '&lt;' : '&gt;') + ' 0 을 풀어. ' + n + ' 은 자연수야.',
      sol: [an(n) + ' = ' + sg(a1) + ' + (' + n + ' ' + M + ' 1)·' + pn(dd) + ' = ' + poly([a1 - dd, dd], n), an(n) + ' ' + (neg ? '&lt;' : '&gt;') + ' 0 에서 ' + n + ' &gt; ' + fq(Q(a + d, d)), '이를 만족시키는 가장 작은 자연수는 ' + N + ' 이므로 제' + N + '항'] };
  });
  add('A5', 'Sn2an', 2, function () {
    var p = ri(1, 3), q = nz(-4, 5), m = ri(3, 9), n = v('n'), S = function (t) { return p * t * t + q * t; };
    return { q: '수열 {' + an(n) + '} 의 첫째항부터 제' + n + '항까지의 합 ' + sb(v('S'), n) + ' 이 ' + sb(v('S'), n) + ' = ' + poly([0, q, p], n) + ' 일 때, ' + an(m) + ' 의 값은?', a: String(S(m) - S(m - 1)), p: { p: p, q: q, m: m },
      hint: an(n) + ' = ' + sb(v('S'), n) + ' ' + M + ' ' + sb(v('S'), n + ' ' + M + ' 1') + ' (' + n + ' ≥ 2) 야.',
      sol: [an(m) + ' = ' + sb(v('S'), m) + ' ' + M + ' ' + sb(v('S'), m - 1), sb(v('S'), m) + ' = ' + S(m) + ', ' + sb(v('S'), m - 1) + ' = ' + S(m - 1) + ' 이므로 ' + an(m) + ' = ' + (S(m) - S(m - 1))] };
  });
  add('A5', 'sys', 3, function () {
    var a = ri(-4, 8), d = nz(-3, 4), ij = pick([[2, 4], [1, 5], [3, 5], [2, 6], [1, 3]]), i = ij[0], j = ij[1], k = ri(6, 9), m = k + ri(1, 4), T = function (n) { return a + (n - 1) * d; };
    var s = T(i) + T(j), t = T(k), A = v('a'), Dd = v('d');
    return { q: '등차수열 {' + an(v('n')) + '} 에서 ' + an(i) + ' + ' + an(j) + ' = ' + sg(s) + ', ' + an(k) + ' = ' + sg(t) + ' 일 때, ' + an(m) + ' 의 값은?', a: String(T(m)), p: { i: i, j: j, s: s, k: k, t: t, m: m },
      hint: '첫째항을 ' + A + ', 공차를 ' + Dd + ' 로 놓고 두 조건을 식으로 써서 연립해.',
      sol: ['첫째항을 ' + A + ', 공차를 ' + Dd + ' 라 하면 2' + A + ' + ' + (i + j - 2) + Dd + ' = ' + sg(s) + ', ' + A + ' + ' + (k - 1) + Dd + ' = ' + sg(t), '두 식을 연립하여 풀면 ' + A + ' = ' + sg(a) + ', ' + Dd + ' = ' + sg(d), '따라서 ' + an(m) + ' = ' + sg(a) + ' + ' + (m - 1) + '·' + pn(d) + ' = ' + sg(T(m))] };
  });
  add('A5', 'Smax', 3, function () {
    var a = ri(10, 30), d = ri(2, 5), N = Math.floor(a / d) + 1, n = v('n'), S = N * (2 * a - (N - 1) * d) / 2, last = a - (N - 1) * d;
    return { q: '첫째항이 ' + a + ', 공차가 ' + sg(-d) + ' 인 등차수열의 첫째항부터 제' + n + '항까지의 합을 ' + sb(v('S'), n) + ' 이라 할 때, ' + sb(v('S'), n) + ' 의 최댓값은?', a: String(S), p: { a: a, d: -d },
      hint: '양수인 항만 모두 더했을 때 합이 가장 커. 몇째 항까지 양수인지부터 찾아.',
      sol: [an(n) + ' = ' + poly([a + d, -d], n) + ' 이므로 ' + an(n) + ' &gt; 0 에서 ' + n + ' &lt; ' + fq(Q(a + d, d)), last === 0 ? '제' + (N - 1) + '항까지는 양수, 제' + N + '항은 0, 그 뒤로는 음수이므로 ' + sb(v('S'), N - 1) + ' = ' + sb(v('S'), N) + ' 이 최댓값이다.' : '제' + N + '항까지는 양수이고 그 뒤로는 음수이므로 ' + sb(v('S'), N) + ' 이 최댓값이다.', sb(v('S'), N) + ' = ' + fr(N + '{2·' + a + ' + ' + (N - 1) + '·' + pn(-d) + '}', 2) + ' = ' + S] };
  });
  add('A5', 'gsum', 3, function () {
    var r = pick([2, 3, -2]), a = r === 3 ? ri(1, 2) : ri(1, 5), s3 = a * (1 + r + r * r), s6 = s3 * (1 + r * r * r), Rv = v('r'), A = v('a');
    return { q: '공비가 실수인 등비수열 {' + an(v('n')) + '} 의 첫째항부터 제3항까지의 합이 ' + sg(s3) + ', 첫째항부터 제6항까지의 합이 ' + sg(s6) + ' 일 때, ' + an(4) + ' 의 값은?', a: String(a * r * r * r), p: { s3: s3, s6: s6 },
      hint: an(4) + ' + ' + an(5) + ' + ' + an(6) + ' = ' + Rv + sup(3) + '(' + an(1) + ' + ' + an(2) + ' + ' + an(3) + ') 이야.',
      sol: ['첫째항을 ' + A + ', 공비를 ' + Rv + ' 라 하면 ' + an(4) + ' + ' + an(5) + ' + ' + an(6) + ' = ' + Rv + sup(3) + '(' + an(1) + ' + ' + an(2) + ' + ' + an(3) + ') 이므로 ' + sg(s6) + ' ' + M + ' ' + pn(s3) + ' = ' + Rv + sup(3) + ' × ' + pn(s3), Rv + sup(3) + ' = ' + sg(r * r * r) + ' 이고 ' + Rv + ' 는 실수이므로 ' + Rv + ' = ' + sg(r), A + '(1 + ' + Rv + ' + ' + Rv + sup(2) + ') = ' + sg(s3) + ' 에서 ' + (1 + r + r * r) + A + ' = ' + sg(s3) + ', ' + A + ' = ' + a, '따라서 ' + an(4) + ' = ' + A + Rv + sup(3) + ' = ' + sg(a * r * r * r)] };
  });
  // A6
  add('A6', 'from', 2, function () {
    var a = nz(-2, 3), b = ri(-3, 4), m = ri(3, 6), n = m + ri(3, 6), k = v('k'), F = function (t) { return a * t * (t + 1) / 2 + b * t; }, body = par(poly([b, a], k));
    return { q: sig(k + '=' + m, n, body) + ' 의 값은?', a: String(F(n) - F(m - 1)), p: { a: a, b: b, m: m, n: n },
      hint: k + ' = 1 부터 더한 것에서 ' + k + ' = 1 부터 ' + (m - 1) + ' 까지 더한 것을 빼.',
      sol: ['(주어진 식) = ' + sig(k + '=1', n, body) + ' ' + M + ' ' + sig(k + '=1', m - 1, body), sig(k + '=1', n, body) + ' = ' + sg(F(n)) + ', ' + sig(k + '=1', m - 1, body) + ' = ' + sg(F(m - 1)) + ' 이므로 구하는 값은 ' + sg(F(n) - F(m - 1))] };
  });
  add('A6', 'cube', 2, function () {
    var n = ri(3, 6), c = pick([0, 0, 1, -1, 2]), k = v('k'), h = n * (n + 1) / 2, val = h * h + c * h;
    return { q: sig(k + '=1', n, c ? par(poly([0, c, 0, 1], k)) : k + sup(3)) + ' 의 값은?', a: String(val), p: { n: n, c: c },
      hint: sig(k + '=1', v('n'), k + sup(3)) + ' = ' + '{' + fr(v('n') + '(' + v('n') + ' + 1)', 2) + '}' + sup(2) + ' 을 써.',
      sol: [sig(k + '=1', n, k + sup(3)) + ' = ' + par(fr(n + '·' + (n + 1), 2)) + sup(2) + ' = ' + h + sup(2) + ' = ' + h * h].concat(c ? [sig(k + '=1', n, k) + ' = ' + h + ' 이므로 구하는 값은 ' + h * h + ' + ' + pn(c) + '·' + h + ' = ' + val] : []) };
  });
  add('A6', 'tlog', 2, function () {
    var o = pick([[2, 3, 2], [2, 7, 3], [2, 15, 4], [2, 31, 5], [3, 2, 1], [3, 8, 2], [3, 26, 3], [5, 4, 1], [5, 24, 2]]), b = o[0], n = o[1], e = o[2], k = v('k');
    return { q: sig(k + '=1', n, ln(b, par('1 + ' + fr(1, k)))) + ' 의 값은?', a: String(e), p: { b: b, n: n },
      hint: '1 + ' + fr(1, k) + ' = ' + fr(k + ' + 1', k) + ' 이야. 로그의 합은 진수의 곱으로 합쳐져.',
      sol: ['1 + ' + fr(1, k) + ' = ' + fr(k + ' + 1', k) + ' 이다.', '(주어진 식) = ' + ln(b, fr(2, 1)) + ' + ' + ln(b, fr(3, 2)) + ' + … + ' + ln(b, fr(n + 1, n)), '로그의 합은 진수의 곱의 로그이므로 ' + ln(b, par(fr(2, 1) + ' × ' + fr(3, 2) + ' × … × ' + fr(n + 1, n))) + ' = ' + ln(b, n + 1), (n + 1) + ' = ' + b + sup(e) + ' 이므로 구하는 값은 ' + e] };
  });
  add('A6', 'rat', 3, function () {
    var s = ri(2, 10), n = s * s - 1, k = v('k');
    return { q: sig(k + '=1', n, fr(1, rt(k + ' + 1') + ' + ' + rt(k))) + ' 의 값은?', a: String(s - 1), p: { n: n },
      hint: '분모를 유리화하면 ' + rt(k + ' + 1') + ' ' + M + ' ' + rt(k) + ' 가 돼. 차례로 써 보면 중간 항이 지워져.',
      sol: ['분모를 유리화하면 ' + fr(1, rt(k + ' + 1') + ' + ' + rt(k)) + ' = ' + rt(k + ' + 1') + ' ' + M + ' ' + rt(k), '(주어진 식) = (' + rt(2) + ' ' + M + ' 1) + (' + rt(3) + ' ' + M + ' ' + rt(2) + ') + … + (' + rt(n + 1) + ' ' + M + ' ' + rt(n) + ')', '중간 항이 모두 지워지므로 ' + rt(n + 1) + ' ' + M + ' 1 = ' + s + ' ' + M + ' 1 = ' + (s - 1)] };
  });
  add('A6', 'even', 3, function () {
    var c = nz(-2, 4), m = ri(4, 8), n = v('n'), k = v('k'), val = 2 * m * (m + 1) + (c - 1) * m;
    return { q: '수열 {' + an(n) + '} 에 대하여 ' + sig(k + '=1', n, an(k)) + ' = ' + poly([0, c, 1], n) + ' 일 때, ' + sig(k + '=1', m, an('2' + k)) + ' 의 값은?', a: String(val), p: { c: c, m: m },
      hint: '합에서 일반항을 구해: ' + an(n) + ' = ' + sb(v('S'), n) + ' ' + M + ' ' + sb(v('S'), n + ' ' + M + ' 1') + '. 그다음 ' + n + ' 자리에 2' + k + ' 를 넣어.',
      sol: [sb(v('S'), n) + ' = ' + poly([0, c, 1], n) + ' 이라 하면 ' + n + ' ≥ 2 일 때 ' + an(n) + ' = ' + sb(v('S'), n) + ' ' + M + ' ' + sb(v('S'), n + ' ' + M + ' 1') + ' = ' + poly([c - 1, 2], n) + ' 이고, ' + an(1) + ' = ' + sb(v('S'), 1) + ' = ' + sg(1 + c) + ' 도 이 식을 만족시킨다.', an('2' + k) + ' = ' + poly([c - 1, 4], k), '따라서 ' + sig(k + '=1', m, par(poly([c - 1, 4], k))) + ' = 4·' + fr(m + '·' + (m + 1), 2) + (c - 1 ? ' + ' + pn(c - 1) + '·' + m : '') + ' = ' + val] };
  });
  // A7
  add('A7', 'arec', 1, function () {
    var kind = ri(0, 3), n = v('n'), a1, a2, k, val, rule, why;
    if (kind < 2) { a1 = ri(-4, 8); var d = nz(-3, 5); a2 = a1 + d; k = ri(6, 12); val = a1 + (k - 1) * d;
      rule = kind === 0 ? an(n + '+1') + ' ' + M + ' ' + an(n) + ' = ' + sg(d) : '2' + an(n + '+1') + ' = ' + an(n) + ' + ' + an(n + '+2');
      why = kind === 0 ? '이웃한 두 항의 차가 ' + sg(d) + ' 로 일정하므로 공차가 ' + sg(d) + ' 인 등차수열이다.' : '가운데 항이 양옆 두 항의 평균이므로 등차수열이고, 공차는 ' + an(2) + ' ' + M + ' ' + an(1) + ' = ' + sg(d);
      return { q: an(1) + ' = ' + sg(a1) + (kind === 1 ? ', ' + an(2) + ' = ' + sg(a2) : '') + ' 이고 모든 자연수 ' + n + ' 에 대하여 ' + rule + ' 일 때, ' + an(k) + ' 의 값은?', a: String(val), p: { kind: kind, a1: a1, a2: a2, k: k },
        hint: '이 관계식이 등차수열을 뜻하는지 등비수열을 뜻하는지부터 읽어.', sol: [why, '따라서 ' + an(k) + ' = ' + sg(a1) + ' + ' + (k - 1) + '·' + pn(d) + ' = ' + sg(val)] }; }
    a1 = ri(1, 3); var r = pick([2, 3, -2]); a2 = a1 * r; k = r === 3 ? ri(4, 5) : ri(4, 6); val = a1 * Math.pow(r, k - 1);
    rule = kind === 2 ? an(n + '+1') + ' = ' + sg(r) + an(n) : an(n + '+1') + sup(2) + ' = ' + an(n) + an(n + '+2');
    why = kind === 2 ? '뒤의 항이 앞의 항의 ' + sg(r) + '배로 일정하므로 공비가 ' + sg(r) + ' 인 등비수열이다.' : '가운데 항의 제곱이 양옆 두 항의 곱과 같으므로 등비수열이고, 공비는 ' + fr(an(2), an(1)) + ' = ' + sg(r);
    return { q: an(1) + ' = ' + a1 + (kind === 3 ? ', ' + an(2) + ' = ' + sg(a2) : '') + ' 이고 모든 자연수 ' + n + ' 에 대하여 ' + rule + ' 일 때, ' + an(k) + ' 의 값은?', a: String(val), p: { kind: kind, a1: a1, a2: a2, k: k },
      hint: '이 관계식이 등차수열을 뜻하는지 등비수열을 뜻하는지부터 읽어.', sol: [why, '따라서 ' + an(k) + ' = ' + a1 + ' × ' + pn(r) + sup(k - 1) + ' = ' + sg(val)] };
  });
  add('A7', 'nrat', 2, function () {
    var up2 = R() < 0.5, c = pick([2, 3, 4, 6, 12]), m = ri(5, 10), n = v('n'), res = up2 ? Q(c * m, 1) : Q(c, m);
    var f = up2 ? fr(n + ' + 1', n) : fr(n, n + ' + 1'), chain = up2 ? fr(2, 1) + ' × ' + fr(3, 2) + ' × … × ' + fr(m, m - 1) : fr(1, 2) + ' × ' + fr(2, 3) + ' × … × ' + fr(m - 1, m);
    return { q: an(1) + ' = ' + c + ' 이고 모든 자연수 ' + n + ' 에 대하여 ' + an(n + '+1') + ' = ' + f + an(n) + ' 일 때, ' + an(m) + ' 의 값은?', a: qs(res), p: { c: c, m: m, up: up2 },
      hint: n + ' = 1, 2, 3, … 을 차례로 넣어 곱해 봐. 분모와 분자가 줄줄이 약분돼.',
      sol: [n + ' = 1, 2, …, ' + (m - 1) + ' 을 차례로 넣어 곱하면 ' + an(m) + ' = ' + an(1) + ' × ' + chain, '약분하면 ' + an(m) + ' = ' + c + ' × ' + (up2 ? String(m) : fr(1, m)) + ' = ' + fq(res)] };
  });
  add('A7', 'ind', 2, function () {
    var id = ri(0, 4), c = ri(2, 5), n = v('n'), k = v('k');
    var L = ['1 + 2 + 3 + … + ' + n, '1 + 3 + 5 + … + (2' + n + ' ' + M + ' 1)', '1 + 2 + 2' + sup(2) + ' + … + 2' + sup(n + ' ' + M + ' 1'), '1·2 + 2·3 + 3·4 + … + ' + n + '(' + n + ' + 1)', '1' + sup(2) + ' + 2' + sup(2) + ' + 3' + sup(2) + ' + … + ' + n + sup(2)][id];
    var Rr = [fr(n + '(' + n + ' + 1)', 2), n + sup(2), '2' + sup(n) + ' ' + M + ' 1', fr(n + '(' + n + ' + 1)(' + n + ' + 2)', 3), fr(n + '(' + n + ' + 1)(2' + n + ' + 1)', 6)][id];
    var T = [k + ' + 1', '2' + k + ' + 1', '2' + sup(k), '(' + k + ' + 1)(' + k + ' + 2)', '(' + k + ' + 1)' + sup(2)][id], val = [c + 1, 2 * c + 1, Math.pow(2, c), (c + 1) * (c + 2), (c + 1) * (c + 1)][id];
    return { q: '모든 자연수 ' + n + ' 에 대하여 등식 ' + L + ' = ' + Rr + ' 이 성립함을 수학적 귀납법으로 증명할 때, ' + n + ' = ' + k + ' 일 때의 등식의 양변에 식 ' + v('f') + '(' + k + ') 를 더하여 ' + n + ' = ' + k + ' + 1 일 때도 성립함을 보인다. ' + v('f') + '(' + c + ') 의 값은?', a: String(val), p: { id: id, c: c },
      hint: n + ' = ' + k + ' + 1 일 때의 좌변은 ' + n + ' = ' + k + ' 일 때의 좌변보다 항이 하나 더 많아. 그 항이 ' + v('f') + '(' + k + ') 야.',
      sol: [n + ' = ' + k + ' + 1 일 때의 좌변은 ' + n + ' = ' + k + ' 일 때의 좌변에 (' + k + ' + 1)번째 항을 더한 것이다.', '좌변의 ' + n + '번째 항에 ' + n + ' = ' + k + ' + 1 을 넣으면 ' + v('f') + '(' + k + ') = ' + T, '따라서 ' + v('f') + '(' + c + ') = ' + val] };
  });
  add('A7', 'cyc', 3, function () {
    var n = v('n'), kind = ri(0, 1), m, seq, per, q;
    if (kind === 0) { var p = nz(-3, 5), q2; do { q2 = nz(-3, 6); } while (q2 === p); seq = [p, q2, q2 - p, -p, -q2, p - q2]; per = 6; m = ri(20, 60);
      q = an(1) + ' = ' + sg(p) + ', ' + an(2) + ' = ' + sg(q2) + ' 이고 모든 자연수 ' + n + ' 에 대하여 ' + an(n + '+2') + ' = ' + an(n + '+1') + ' ' + M + ' ' + an(n) + ' 일 때, ' + an(m) + ' 의 값은?';
      seq = seq.map(function (x) { return Q(x, 1); }); }
    else { var a1 = pick([Q(2, 1), Q(3, 1), Q(-1, 1), Q(-2, 1), Q(1, 2), Q(1, 3), Q(4, 1)]), f = function (x) { return Q(x.d, x.d - x.n); }; seq = [a1, f(a1), f(f(a1))]; per = 3; m = ri(15, 50);
      q = an(1) + ' = ' + fq(a1) + ' 이고 모든 자연수 ' + n + ' 에 대하여 ' + an(n + '+1') + ' = ' + fr(1, '1 ' + M + ' ' + an(n)) + ' 일 때, ' + an(m) + ' 의 값은?'; }
    var r = (m - 1) % per, val = seq[r], qq = Math.floor((m - 1) / per);
    return { q: q, a: qs(val), p: { kind: kind, s: seq.slice(0, 2).map(function (x) { return [x.n, x.d]; }), m: m },
      hint: '앞에서부터 몇 항을 직접 구해 봐. 같은 값이 되풀이되는 마디를 찾으면 돼.',
      sol: ['차례로 구하면 ' + seq.map(fq).join(', ') + ', ' + fq(seq[0]) + ', … 로 ' + per + '개의 값이 되풀이된다.', m + ' = ' + per + ' × ' + qq + ' + ' + (r + 1) + ' 이므로 ' + an(m) + ' = ' + an(r + 1) + ' = ' + fq(val)] };
  });
  add('A7', 'Sn', 3, function () {
    var r = pick([2, 3]), c = ri(1, 4), k = r === 2 ? ri(4, 7) : ri(3, 5), n = v('n'), Sn = sb(v('S'), n), val = c * Math.pow(r, k - 1);
    var rel = r === 2 ? Sn + ' = 2' + an(n) + ' ' + M + ' ' + c : '2' + Sn + ' = 3' + an(n) + ' ' + M + ' ' + c;
    return { q: '수열 {' + an(n) + '} 의 첫째항부터 제' + n + '항까지의 합 ' + Sn + ' 이 모든 자연수 ' + n + ' 에 대하여 ' + rel + ' 를 만족시킬 때, ' + an(k) + ' 의 값은?', a: String(val), p: { r: r, c: c, k: k },
      hint: n + ' = 1 을 넣어 ' + an(1) + ' 을 구하고, ' + an(n + '+1') + ' = ' + sb(v('S'), n + '+1') + ' ' + M + ' ' + Sn + ' 으로 이웃한 두 항의 관계를 찾아.',
      sol: [n + ' = 1 을 넣으면 ' + sb(v('S'), 1) + ' = ' + an(1) + ' 이므로 ' + an(1) + ' = ' + c, (r === 2 ? an(n + '+1') + ' = ' + sb(v('S'), n + '+1') + ' ' + M + ' ' + Sn + ' = 2' + an(n + '+1') + ' ' + M + ' 2' + an(n) : '2' + an(n + '+1') + ' = 2' + sb(v('S'), n + '+1') + ' ' + M + ' 2' + Sn + ' = 3' + an(n + '+1') + ' ' + M + ' 3' + an(n)) + ' 에서 ' + an(n + '+1') + ' = ' + r + an(n), '첫째항이 ' + c + ', 공비가 ' + r + ' 인 등비수열이므로 ' + an(k) + ' = ' + c + ' × ' + r + sup(k - 1) + ' = ' + val] };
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

  // ════════ 미적분Ⅰ · 교과서 유형 보강 (미래엔 미적분Ⅰ 교과서의 문제 유형을 보고 넣음) ════════
  var Tt = v('t');
  function F_(a) { return v('f') + '(' + a + ')'; }
  function Fd(a) { return v('f') + '′(' + a + ')'; }
  function lf(r, x) { x = x || X; return r ? par(poly([-r, 1], x)) : x; }                 // (x − r)
  function ev(body, a, b) { return '[' + body + ']<sub>' + a + '</sub><sup>' + b + '</sup>'; }
  function ivl(a, b) { return '[' + sg(a) + ', ' + sg(b) + ']'; }
  function subx(h, k) { return h.replace(/<i>x<\/i>/g, par(sg(k))); }
  // C1
  add('C1', 'lr', 1, function () {
    var r = ri(0, 3), m = nz(-3, 3), a = ri(-4, 4), b = ri(-4, 4), L = m * r + a, Rr = r * r + b;
    var lm = function (s) { return lim(X + '→' + r + s, F_(X)); };
    return { q: '함수 ' + F_(X) + ' = ' + cases([[poly([a, m]), '(' + X + ' &lt; ' + r + ')'], [poly([b, 0, 1]), '(' + X + ' ≥ ' + r + ')']]) + ' 에 대하여 ' + lm(M) + ' + ' + lm('+') + ' 의 값은?',
      a: String(L + Rr), p: { r: r, m: m, a: a, b: b },
      hint: '극한 기호 아래의 ' + r + M + ' 는 ' + r + ' 보다 작은 쪽에서, ' + r + '+ 는 큰 쪽에서 다가간다는 뜻이야. 각각 그 범위의 식에 대입해.',
      sol: [X + ' &lt; ' + r + ' 일 때의 식을 쓰면 ' + lm(M) + ' = ' + subx(poly([a, m]), r) + ' = ' + sg(L), X + ' ≥ ' + r + ' 일 때의 식을 쓰면 ' + lm('+') + ' = ' + subx(poly([b, 0, 1]), r) + ' = ' + sg(Rr), '따라서 구하는 값은 ' + sg(L) + ' + ' + pn(Rr) + ' = ' + (L + Rr)] };
  });
  add('C1', 'prop', 2, function () {
    var al = ri(-4, 5), be = ri(-4, 5), p = ri(2, 3), a = ri(-2, 3), L = p * al - be, g = v('g') + '(' + X + ')', h = v('h') + '(' + X + ')';
    var lm = function (body) { return lim(X + '→' + sg(a), body); };
    return { q: '두 함수 ' + F_(X) + ', ' + g + ' 에 대하여 ' + lm(F_(X)) + ' = ' + sg(al) + ', ' + lm('{' + p + F_(X) + ' ' + M + ' ' + g + '}') + ' = ' + sg(L) + ' 일 때, ' + lm(g) + ' 의 값은?',
      a: String(be), p: { al: al, p: p, L: L },
      hint: p + F_(X) + ' ' + M + ' ' + g + ' 를 ' + h + ' 로 놓고, ' + g + ' 를 ' + F_(X) + ' 와 ' + h + ' 로 나타내 봐.',
      sol: [h + ' = ' + p + F_(X) + ' ' + M + ' ' + g + ' 라 하면 ' + g + ' = ' + p + F_(X) + ' ' + M + ' ' + h, F_(X) + ' 와 ' + h + ' 의 극한값이 각각 있으므로 ' + lm(g) + ' = ' + p + ' × ' + pn(al) + ' ' + M + ' ' + pn(L) + ' = ' + be] };
  });
  add('C1', 'rat0', 2, function () {
    var c = ri(1, 4), a = nz(-3, 5), b = c * c - a, root = rt(poly([b, 1])), val = Q(1, 2 * c);
    return { q: lim(X + '→' + sg(a), fr(root + ' ' + M + ' ' + c, poly([-a, 1]))) + ' 의 값은?', a: qs(val), p: { a: a, b: b, c: c },
      hint: '대입하면 ' + fr(0, 0) + ' 꼴이야. 근호가 있는 분자를 유리화해.',
      sol: ['분자와 분모에 ' + root + ' + ' + c + ' 를 곱하면 분자는 ' + (b ? par(poly([b, 1])) : X) + ' ' + M + ' ' + c * c + ' = ' + poly([-a, 1]) + ' 가 된다.', '약분하면 ' + fr(root + ' ' + M + ' ' + c, poly([-a, 1])) + ' = ' + fr(1, root + ' + ' + c), X + ' 가 ' + sg(a) + ' 에 가까워지면 ' + root + ' 의 값은 ' + c + ' 에 가까워지므로 극한값은 ' + fr(1, c + ' + ' + c) + ' = ' + fq(val)] };
  });
  add('C1', 'squeeze', 2, function () {
    var a = ri(2, 6), k = ri(1, 3), b = ri(1, 5), c = ri(1, 5), val = Q(a, k), den = poly([1, 0, k]), lo = poly([-b, 0, a]), hi = poly([c, 0, a]);
    return { q: '함수 ' + F_(X) + ' 가 모든 양의 실수 ' + X + ' 에 대하여 ' + lo + ' ≤ ' + F_(X) + ' ≤ ' + hi + ' 를 만족시킬 때, ' + lim(X + '→∞', fr(F_(X), den)) + ' 의 값은?', a: qs(val), p: { a: a, k: k, b: b, c: c },
      hint: '부등식의 각 변을 ' + den + ' 로 나눠. 양쪽 끝의 극한값이 같으면 가운데도 그 값이야.',
      sol: [den + ' &gt; 0 이므로 부등식의 각 변을 ' + den + ' 로 나눈다.', fr(lo, den) + ' ≤ ' + fr(F_(X), den) + ' ≤ ' + fr(hi, den), lim(X + '→∞', fr(lo, den)) + ' = ' + fq(val) + ', ' + lim(X + '→∞', fr(hi, den)) + ' = ' + fq(val), '양쪽 끝의 극한값이 같으므로 함수의 극한의 대소 관계에 의하여 구하는 값은 ' + fq(val)] };
  });
  add('C1', 'fpoly', 3, function () {
    var a = nz(-3, 3), r = ri(-2, 3), d = nz(-3, 3), s = r - d, L = a * d, k;
    do { k = ri(-2, 4); } while (k === r || k === s);
    var val = a * (k - r) * (k - s), c = v('c'), l2 = lim(X + '→' + sg(r), fr(F_(X), poly([-r, 1])));
    return { q: '다항함수 ' + F_(X) + ' 가 ' + lim(X + '→∞', fr(F_(X), X + sup(2))) + ' = ' + sg(a) + ', ' + l2 + ' = ' + sg(L) + ' 을 만족시킬 때, ' + F_(sg(k)) + ' 의 값은?', a: String(val), p: { a: a, r: r, L: L, k: k },
      hint: '첫째 조건은 차수와 최고차항의 계수를, 둘째 조건은 ' + F_(sg(r)) + ' = 0 을 알려 줘.',
      sol: ['첫째 조건에서 ' + F_(X) + ' 는 최고차항의 계수가 ' + sg(a) + ' 인 이차함수이다.', '둘째 조건에서 (분모) → 0 이므로 ' + F_(sg(r)) + ' = 0 이고, ' + F_(X) + ' = ' + co(a) + lf(r) + '(' + X + ' + ' + c + ') 로 놓을 수 있다. (' + c + ' 는 상수)', l2 + ' = ' + (r ? co(a) + '(' + sg(r) + ' + ' + c + ')' : co(a) + c) + ' = ' + sg(L) + ' 에서 ' + c + ' = ' + sg(-s), '따라서 ' + F_(X) + ' = ' + co(a) + lf(r) + lf(s) + ' 이고 ' + F_(sg(k)) + ' = ' + sg(val)] };
  });
  // C2
  add('C2', 'disc', 1, function () {
    var r = ri(-4, 4), s = r + ri(1, 5), c = ri(-5, 5), den = poly([r * s, -(r + s), 1]);
    return { q: '함수 ' + F_(X) + ' = ' + fr(poly([c, 1]), den) + ' 가 불연속이 되는 모든 ' + X + ' 의 값의 합은?', a: String(r + s), p: { r: r, s: s },
      hint: '분모가 0 이 되는 곳에서는 함숫값이 정의되지 않아.',
      sol: ['분모가 0 인 ' + X + ' 에서 함숫값이 정의되지 않으므로 불연속이다.', den + ' = ' + lf(r) + lf(s) + ' = 0 에서 ' + X + ' = ' + sg(r) + ' 또는 ' + X + ' = ' + sg(s), '따라서 구하는 합은 ' + sg(r + s)] };
  });
  add('C2', 'maxmin', 2, function () {
    var p, lo, hi; do { p = ri(-1, 3); lo = p - ri(0, 2); hi = p + ri(1, 3); } while (p - lo === hi - p);
    var q = ri(-4, 4), c = [q, -2 * p, 1], e = (p - lo > hi - p) ? lo : hi, mx = pv(c, e), mn = pv(c, p);
    return { q: '닫힌구간 ' + ivl(lo, hi) + ' 에서 함수 ' + F_(X) + ' = ' + poly(c) + ' 의 최댓값과 최솟값의 합은?', a: String(mx + mn), p: { c: c, lo: lo, hi: hi },
      hint: '완전제곱식으로 고쳐 꼭짓점이 구간 안에 있는지 봐. 최댓값은 꼭짓점에서 더 먼 쪽 끝에서 나와.',
      sol: [F_(X) + ' = ' + lf(p) + sup(2) + (mn ? pm(mn) : '') + ' 이고, 꼭짓점의 ' + X + '좌표 ' + sg(p) + ' 는 구간에 속한다.', X + ' = ' + sg(p) + ' 일 때 최솟값 ' + sg(mn) + ', ' + X + ' = ' + sg(e) + ' 일 때 최댓값 ' + sg(mx) + ' 을 갖는다.', '따라서 구하는 합은 ' + sg(mx + mn)] };
  });
  add('C2', 'pwq', 2, function () {
    var r = ri(1, 3), a = nz(-3, 4), m = nz(-2, 3), c = a * (r + 1) + m * r - r * r, A = v('a');
    return { q: '함수 ' + F_(X) + ' = ' + cases([[X + sup(2) + ' ' + M + ' ' + A + X + (c ? pm(c) : ''), '(' + X + ' ≤ ' + r + ')'], [co(m) + X + ' + ' + A, '(' + X + ' &gt; ' + r + ')']]) + ' 가 실수 전체의 집합에서 연속일 때, 상수 ' + A + ' 의 값은?', a: String(a), p: { r: r, m: m, c: c },
      hint: X + ' = ' + r + ' 에서 두 식의 값이 같아야 해. ' + A + ' 가 양쪽에 다 있으니 한쪽으로 모아.',
      sol: [X + ' = ' + r + ' 에서 연속이어야 하므로 두 식에 ' + X + ' = ' + r + ' 을 넣은 값이 같다.', r * r + ' ' + M + ' ' + co(r) + A + (c ? pm(c) : '') + ' = ' + sg(m * r) + ' + ' + A, '정리하면 ' + co(r + 1) + A + ' = ' + sg(r * r + c - m * r) + ' 이므로 ' + A + ' = ' + sg(a)] };
  });
  add('C2', 'holeab', 3, function () {
    var r = nz(-2, 2), c = ri(-3, 4), a = c - 2 * r, b = -r * r - a * r, A = v('a'), Bv = v('b'), num = X + sup(2) + ' + ' + A + X + ' + ' + Bv;
    return { q: '함수 ' + F_(X) + ' = ' + cases([[fr(num, poly([-r, 1])), '(' + X + ' ≠ ' + sg(r) + ')'], [sg(c), '(' + X + ' = ' + sg(r) + ')']]) + ' 가 ' + X + ' = ' + sg(r) + ' 에서 연속일 때, 상수 ' + A + ', ' + Bv + ' 에 대하여 ' + A + ' ' + M + ' ' + Bv + ' 의 값은?', a: String(a - b), p: { r: r, c: c },
      hint: '연속이면 극한값이 ' + F_(sg(r)) + ' 와 같아. 극한값이 있으려면 (분자) → 0 이어야 해.',
      sol: [X + ' = ' + sg(r) + ' 에서 연속이므로 ' + lim(X + '→' + sg(r), fr(num, poly([-r, 1]))) + ' = ' + sg(c), '(분모) → 0 이므로 (분자) → 0 이어야 한다. 즉 ' + r * r + ' + ' + co(r) + A + ' + ' + Bv + ' = 0', '이때 분자는 ' + lf(r) + '(' + X + ' + ' + sg(r) + ' + ' + A + ') 로 인수분해되므로 극한값은 ' + sg(2 * r) + ' + ' + A + ' = ' + sg(c), '따라서 ' + A + ' = ' + sg(a) + ', ' + Bv + ' = ' + sg(b) + ' 이고 ' + A + ' ' + M + ' ' + Bv + ' = ' + sg(a - b)] };
  });
  add('C2', 'ivt', 3, function () {
    var a, p, q, lo, hi; do { a = ri(0, 3); p = ri(0, 1); q = p + ri(1, 2); lo = p * p * p + a * p; hi = q * q * q + a * q; } while (hi - lo < 3);
    var K = v('k'), fxs = poly([0, a, 0, 1]) + ' ' + M + ' ' + K, itv = '(' + p + ', ' + q + ')';
    return { q: '방정식 ' + fxs + ' = 0 이 열린구간 ' + itv + ' 에서 오직 하나의 실근을 갖도록 하는 정수 ' + K + ' 의 개수는?', a: String(hi - lo - 1), p: { a: a, p: p, q: q },
      hint: '좌변을 ' + F_(X) + ' 라 하면 ' + X + ' 가 커질수록 ' + F_(X) + ' 도 커져. 구간의 양 끝에서 함숫값의 부호가 달라야 해.',
      sol: [F_(X) + ' = ' + fxs + ' 라 하면 ' + F_(X) + ' 는 연속함수이고, ' + X + ' 의 값이 커지면 ' + F_(X) + ' 의 값도 커진다.', '따라서 ' + F_(p) + ' &lt; 0 &lt; ' + F_(q) + ' 일 때에만 사잇값 정리에 의하여 열린구간 ' + itv + ' 에서 실근을 하나 갖는다.', F_(p) + ' = ' + (lo ? lo + ' ' + M + ' ' : M) + K + ' &lt; 0, ' + F_(q) + ' = ' + hi + ' ' + M + ' ' + K + ' &gt; 0 에서 ' + lo + ' &lt; ' + K + ' &lt; ' + hi, '따라서 정수 ' + K + ' 의 개수는 ' + (hi - lo - 1)] };
  });
  // C3
  add('C3', 'avg', 1, function () {
    var c = [ri(-5, 5), ri(-4, 4), nz(-2, 3)], p = ri(-2, 2), q = p + ri(1, 3), fp = pv(c, p), fq2 = pv(c, q), val = (fq2 - fp) / (q - p);
    return { q: '함수 ' + F_(X) + ' = ' + poly(c) + ' 에서 ' + X + ' 의 값이 ' + sg(p) + ' 에서 ' + sg(q) + ' 까지 변할 때의 평균변화율은?', a: String(val), p: { c: c, p: p, q: q },
      hint: '평균변화율은 ' + fr(F_(v('b')) + ' ' + M + ' ' + F_(v('a')), v('b') + ' ' + M + ' ' + v('a')) + ' 야.',
      sol: [F_(sg(q)) + ' = ' + sg(fq2) + ', ' + F_(sg(p)) + ' = ' + sg(fp), '평균변화율은 ' + fr(F_(sg(q)) + ' ' + M + ' ' + F_(sg(p)), sg(q) + ' ' + M + ' ' + pn(p)) + ' = ' + (q - p === 1 ? '' : fr(sg(fq2 - fp), q - p) + ' = ') + sg(val)] };
  });
  add('C3', 'avgeq', 2, function () {
    var a = nz(-2, 3), b = ri(-4, 4), c = [0, b, a], p = ri(-2, 2), q = p + ri(1, 3), A = a * (p + q) + b, val = Q(p + q, 2), cc = v('c');
    return { q: '함수 ' + F_(X) + ' = ' + poly(c) + ' 에서 ' + X + ' 의 값이 ' + sg(p) + ' 에서 ' + sg(q) + ' 까지 변할 때의 평균변화율과 ' + X + ' = ' + cc + ' 에서의 미분계수가 같을 때, 상수 ' + cc + ' 의 값은?', a: qs(val), p: { c: c, p: p, q: q },
      hint: '평균변화율을 먼저 구하고, ' + Fd(cc) + ' 와 같다고 놓아.',
      sol: ['평균변화율은 ' + fr(F_(sg(q)) + ' ' + M + ' ' + F_(sg(p)), sg(q) + ' ' + M + ' ' + pn(p)) + ' = ' + (q - p === 1 ? '' : fr(sg(pv(c, q) - pv(c, p)), q - p) + ' = ') + sg(A), Fd(X) + ' = ' + poly(pd(c)) + ' 이므로 ' + Fd(cc) + ' = ' + poly(pd(c), cc) + ' = ' + sg(A), '따라서 ' + cc + ' = ' + fq(val)] };
  });
  add('C3', 'xlim', 2, function () {
    var c = [ri(-4, 4), ri(-4, 4), nz(-2, 2)], a = nz(-2, 3), d = pv(pd(c), a), val = Q(d, 2 * a), half = Q(1, 2 * a);
    var num = F_(X) + ' ' + M + ' ' + F_(sg(a));
    return { q: F_(X) + ' = ' + poly(c) + ' 일 때, ' + lim(X + '→' + sg(a), fr(num, X + sup(2) + ' ' + M + ' ' + a * a)) + ' 의 값은?', a: qs(val), p: { c: c, a: a },
      hint: '분모를 인수분해하면 미분계수의 정의 꼴이 보여.',
      sol: ['분모를 인수분해하면 ' + X + sup(2) + ' ' + M + ' ' + a * a + ' = ' + lf(a) + lf(-a), '(주어진 식) = ' + lim(X + '→' + sg(a), '{' + fr(num, poly([-a, 1])) + ' × ' + fr(1, poly([a, 1])) + '}'), '이 극한값은 ' + Fd(sg(a)) + ' × ' + (a < 0 ? par(fq(half)) : fq(half)) + ' 이다.', Fd(X) + ' = ' + poly(pd(c)) + ' 이므로 ' + Fd(sg(a)) + ' = ' + sg(d), '따라서 구하는 값은 ' + fq(val)] };
  });
  add('C3', 'coef', 3, function () {
    var a = nz(-3, 3), b = ri(-4, 4), P1 = 3 + 2 * a + b, P2 = 3 - 2 * a + b, A = v('a'), Bv = v('b');
    return { q: '두 상수 ' + A + ', ' + Bv + ' 에 대하여 함수 ' + F_(X) + ' = ' + X + sup(3) + ' + ' + A + X + sup(2) + ' + ' + Bv + X + ' 가 ' + Fd(1) + ' = ' + sg(P1) + ', ' + Fd(M + '1') + ' = ' + sg(P2) + ' 를 만족시킬 때, ' + F_(1) + ' 의 값은?', a: String(1 + a + b), p: { P1: P1, P2: P2 },
      hint: Fd(X) + ' 를 구해 ' + X + ' = 1 과 ' + X + ' = ' + M + '1 을 넣으면 ' + A + ', ' + Bv + ' 의 연립방정식이 돼.',
      sol: [Fd(X) + ' = 3' + X + sup(2) + ' + 2' + A + X + ' + ' + Bv, Fd(1) + ' = 3 + 2' + A + ' + ' + Bv + ' = ' + sg(P1) + ', ' + Fd(M + '1') + ' = 3 ' + M + ' 2' + A + ' + ' + Bv + ' = ' + sg(P2), '두 식을 연립하여 풀면 ' + A + ' = ' + sg(a) + ', ' + Bv + ' = ' + sg(b), '따라서 ' + F_(1) + ' = 1 + ' + pn(a) + ' + ' + pn(b) + ' = ' + sg(1 + a + b)] };
  });
  add('C3', 'limprod', 3, function () {
    var r = pick([1, 2, -1]), f0 = ri(-3, 4), f1 = nz(-3, 4), c = ri(0, 3), g = v('g'), gp = c ? par(poly([c, 0, 1])) : X + sup(2);
    var val = 2 * r * f0 + (r * r + c) * f1, num = F_(X) + (f0 ? pm(-f0) : '');
    return { q: '다항함수 ' + F_(X) + ' 가 ' + lim(X + '→' + sg(r), fr(num, poly([-r, 1]))) + ' = ' + sg(f1) + ' 을 만족시킨다. 함수 ' + g + '(' + X + ') = ' + gp + F_(X) + ' 에 대하여 ' + g + '′(' + sg(r) + ') 의 값은?', a: String(val), p: { r: r, f0: f0, f1: f1, c: c },
      hint: '주어진 극한에서 ' + F_(sg(r)) + ' 와 ' + Fd(sg(r)) + ' 를 읽어 내고, 곱의 미분법을 써.',
      sol: ['(분모) → 0 이고 극한값이 있으므로 (분자) → 0, 곧 ' + F_(sg(r)) + ' = ' + sg(f0), '이때 주어진 극한은 미분계수의 정의이므로 ' + Fd(sg(r)) + ' = ' + sg(f1), g + '′(' + X + ') = 2' + X + F_(X) + ' + ' + gp + Fd(X) + ' 이므로 ' + g + '′(' + sg(r) + ') = 2·' + pn(r) + '·' + pn(f0) + ' + ' + (r * r + c) + '·' + pn(f1) + ' = ' + sg(val)] };
  });
  // C4
  add('C4', 'vt', 1, function () {
    var a = ri(-3, 3), b = ri(-5, 5), k = ri(1, 3), want = pick(['v', 'a']), c = [0, b, a, 1], d1 = pd(c), d2 = pd(d1), val = want === 'v' ? pv(d1, k) : pv(d2, k);
    return { q: '수직선 위를 움직이는 점 ' + up('P') + ' 의 시각 ' + Tt + ' 에서의 위치가 ' + X + ' = ' + poly(c, Tt) + ' 일 때, 시각 ' + Tt + ' = ' + k + ' 에서의 점 ' + up('P') + ' 의 ' + (want === 'v' ? '속도는?' : '가속도는?'), a: String(val), p: { c: c, k: k, want: want },
      hint: '속도는 위치를 미분한 것, 가속도는 속도를 미분한 것이야.',
      sol: want === 'v' ? ['속도는 ' + v('v') + ' = ' + poly(d1, Tt), '따라서 ' + Tt + ' = ' + k + ' 일 때의 속도는 ' + sg(val)] : ['속도는 ' + v('v') + ' = ' + poly(d1, Tt) + ', 가속도는 ' + v('a') + ' = ' + poly(d2, Tt), '따라서 ' + Tt + ' = ' + k + ' 일 때의 가속도는 ' + sg(val)] };
  });
  add('C4', 'tanm', 2, function () {
    var b, t, m; do { b = ri(-4, 4); t = ri(-2, 3); m = 2 * t + b; } while (m === 0);
    var c = [ri(-4, 4), b, 1], y0 = pv(c, t), val = y0 - m * t;
    return { q: '곡선 ' + v('y') + ' = ' + poly(c) + ' 에 접하고 기울기가 ' + sg(m) + ' 인 직선의 ' + v('y') + '절편은?', a: String(val), p: { c: c, m: m },
      hint: '접점의 ' + X + '좌표를 ' + Tt + ' 라 하고 ' + Fd(Tt) + ' = ' + sg(m) + ' 을 풀어.',
      sol: [F_(X) + ' = ' + poly(c) + ' 라 하면 ' + Fd(X) + ' = ' + poly(pd(c)), '접점의 ' + X + '좌표를 ' + Tt + ' 라 하면 ' + poly(pd(c), Tt) + ' = ' + sg(m) + ' 에서 ' + Tt + ' = ' + sg(t), '접점은 (' + sg(t) + ', ' + sg(y0) + ') 이므로 접선의 방정식은 ' + v('y') + ' = ' + co(m) + lf(t) + (y0 ? pm(y0) : ''), X + ' = 0 을 대입하면 ' + v('y') + '절편은 ' + sg(val)] };
  });
  add('C4', 'tanout', 3, function () {
    var t1, t2; do { t1 = ri(-3, 2); t2 = t1 + 2 * ri(1, 2); } while (t1 * t2 === 0);
    var c = ri(-2, 3), p = (t1 + t2) / 2, q = c + t1 * t2, val = 4 * t1 * t2;
    var cur = X + sup(2) + (c ? pm(c) : ''), ty = Tt + sup(2) + (c ? pm(c) : '');
    return { q: '점 (' + sg(p) + ', ' + sg(q) + ') 에서 곡선 ' + v('y') + ' = ' + cur + ' 에 그은 두 접선의 기울기의 곱은?', a: String(val), p: { p: p, q: q, c: c },
      hint: '접점을 (' + Tt + ', ' + ty + ') 로 놓고 접선의 방정식을 세운 다음, 주어진 점을 지난다는 조건을 써.',
      sol: [F_(X) + ' = ' + cur + ' 라 하면 ' + Fd(X) + ' = 2' + X, '접점을 (' + Tt + ', ' + ty + ') 라 하면 접선의 방정식은 ' + v('y') + ' = 2' + Tt + '(' + X + ' ' + M + ' ' + Tt + ') + ' + ty, '이 직선이 점 (' + sg(p) + ', ' + sg(q) + ') 를 지나므로 대입하여 정리하면 ' + poly([q - c, -2 * p, 1], Tt) + ' = 0', '인수분해하면 ' + lf(t1, Tt) + lf(t2, Tt) + ' = 0 이므로 ' + Tt + ' = ' + sg(t1) + ' 또는 ' + Tt + ' = ' + sg(t2), '접선의 기울기는 2' + Tt + ' 이므로 두 기울기의 곱은 ' + pn(2 * t1) + ' × ' + pn(2 * t2) + ' = ' + sg(val)] };
  });
  add('C4', 'inc', 3, function () {
    var b = pick([1, 2, 3, 4, 5, 6, 8, 9, 12]), n = Math.floor(Math.sqrt(3 * b)), A = v('a');
    return { q: '함수 ' + F_(X) + ' = ' + X + sup(3) + ' + ' + A + X + sup(2) + ' + ' + co(b) + X + ' 가 실수 전체의 집합에서 증가하도록 하는 정수 ' + A + ' 의 개수는?', a: String(2 * n + 1), p: { b: b },
      hint: '모든 실수 ' + X + ' 에서 ' + Fd(X) + ' ≥ 0 이어야 해. 이차식이 항상 0 이상일 조건은 판별식으로 따져.',
      sol: [Fd(X) + ' = 3' + X + sup(2) + ' + 2' + A + X + ' + ' + b, '모든 실수 ' + X + ' 에서 ' + Fd(X) + ' ≥ 0 이어야 하므로, 이차방정식 ' + Fd(X) + ' = 0 의 판별식을 ' + v('D') + ' 라 하면 ' + fr(v('D'), 4) + ' = ' + A + sup(2) + ' ' + M + ' ' + 3 * b + ' ≤ 0', A + sup(2) + ' ≤ ' + 3 * b + ' 를 만족시키는 정수 ' + A + ' 는 ' + sg(-n) + ' 부터 ' + n + ' 까지 ' + (2 * n + 1) + '개'] };
  });
  add('C4', 'clmax', 2, function () {
    var a = pick([1, 2]), b = a + ri(1, 2), c = [ri(-5, 8), -3 * a * a, 0, 1], f0 = c[0], fa = pv(c, a), fb = pv(c, b), mx = Math.max(f0, fb);
    return { q: '닫힌구간 ' + ivl(0, b) + ' 에서 함수 ' + F_(X) + ' = ' + poly(c) + ' 의 최댓값과 최솟값의 합은?', a: String(mx + fa), p: { c: c, b: b },
      hint: '구간 안에서 ' + Fd(X) + ' = 0 인 점의 함숫값과 양 끝의 함숫값을 비교해.',
      sol: [Fd(X) + ' = ' + poly(pd(c)) + ' = 3' + lf(-a) + lf(a) + ' 이므로 구간에서 ' + Fd(X) + ' = 0 인 ' + X + ' 의 값은 ' + a, F_(0) + ' = ' + sg(f0) + ', ' + F_(a) + ' = ' + sg(fa) + ', ' + F_(b) + ' = ' + sg(fb) + ' 이므로 최댓값은 ' + sg(mx) + ', 최솟값은 ' + sg(fa), '따라서 구하는 합은 ' + sg(mx + fa)] };
  });
  add('C4', 'mvt', 2, function () {
    var k = pick([1, 2, 3, 6]), b = ri(-3, 3), c = [0, b, 0, 1], A = k * k + b, cc = v('c'), a = rootAns(k, 3, 3);
    return { q: '함수 ' + F_(X) + ' = ' + poly(c) + ' 에 대하여 닫힌구간 ' + ivl(0, k) + ' 에서 평균값 정리를 만족시키는 상수 ' + cc + ' 의 값은?', a: a, p: { k: k, b: b },
      hint: fr(F_(v('b')) + ' ' + M + ' ' + F_(v('a')), v('b') + ' ' + M + ' ' + v('a')) + ' = ' + Fd(cc) + ' 인 ' + cc + ' 를 열린구간 안에서 찾아.',
      sol: ['구간의 양 끝을 잇는 직선의 기울기는 ' + fr(F_(k) + ' ' + M + ' ' + F_(0), k + ' ' + M + ' 0') + ' = ' + sg(A), Fd(X) + ' = ' + poly(pd(c)) + ' 이므로 ' + Fd(cc) + ' = ' + poly(pd(c), cc) + ' = ' + sg(A), cc + sup(2) + ' = ' + fq(Q(k * k, 3)) + ' 이고 0 &lt; ' + cc + ' &lt; ' + k + ' 이므로 ' + cc + ' = ' + amk(a)] };
  });
  add('C4', 'extab', 3, function () {
    var p = ri(-2, 1), q = p + pick([2, 2, 4]), m = ri(-5, 5), a = -3 * (p + q) / 2, b = 3 * p * q, c0 = m - (q * q * q + a * q * q + b * q), c = [c0, b, a, 1], val = pv(c, p);
    var A = v('a'), Bv = v('b'), Cv = v('c');
    return { q: '세 상수 ' + A + ', ' + Bv + ', ' + Cv + ' 에 대하여 함수 ' + F_(X) + ' = ' + X + sup(3) + ' + ' + A + X + sup(2) + ' + ' + Bv + X + ' + ' + Cv + ' 가 ' + X + ' = ' + sg(p) + ' 에서 극대이고, ' + X + ' = ' + sg(q) + ' 에서 극솟값 ' + sg(m) + ' 을 가질 때, ' + F_(X) + ' 의 극댓값은?', a: String(val), p: { p: p, q: q, m: m },
      hint: '극값을 갖는 두 점에서 ' + Fd(X) + ' = 0 이야. ' + Fd(X) + ' 를 인수분해한 꼴로 써서 계수를 비교해.',
      sol: [Fd(X) + ' = 3' + X + sup(2) + ' + 2' + A + X + ' + ' + Bv + ' 이고 ' + Fd(sg(p)) + ' = ' + Fd(sg(q)) + ' = 0 이므로 ' + Fd(X) + ' = 3' + lf(p) + lf(q) + ' = ' + poly([3 * p * q, -3 * (p + q), 3]), '계수를 비교하면 ' + A + ' = ' + sg(a) + ', ' + Bv + ' = ' + sg(b), F_(sg(q)) + ' = ' + sg(m) + ' 에서 ' + Cv + ' = ' + sg(c0), '따라서 극댓값은 ' + F_(sg(p)) + ' = ' + sg(val)] };
  });
  add('C4', 'ineq', 3, function () {
    var kind = pick([0, 1]), a = kind ? pick([1, 2]) : pick([1, 2, 3]), c = kind ? [0, 0, -3 * a, 1] : [0, -3 * a * a, 0, 1], xm = kind ? 2 * a : a, mn = pv(c, xm), K = v('k');
    return { q: X + ' ≥ 0 인 모든 실수 ' + X + ' 에 대하여 부등식 ' + poly(c) + ' + ' + K + ' ≥ 0 이 성립하도록 하는 실수 ' + K + ' 의 최솟값은?', a: String(-mn), p: { c: c },
      hint: '좌변을 ' + F_(X) + ' 라 하고 ' + X + ' ≥ 0 에서의 최솟값을 구해. 그 최솟값이 0 이상이면 돼.',
      sol: [F_(X) + ' = ' + poly(c) + ' + ' + K + ' 라 하면 ' + Fd(X) + ' = ' + poly(pd(c)) + ' = ' + (kind ? '3' + X + lf(2 * a) : '3' + lf(-a) + lf(a)), X + ' ≥ 0 에서 ' + F_(X) + ' 는 ' + X + ' = ' + xm + ' 일 때 최솟값 ' + F_(xm) + ' = ' + K + ' ' + M + ' ' + (-mn) + ' 을 갖는다.', K + ' ' + M + ' ' + (-mn) + ' ≥ 0 이어야 하므로 ' + K + ' 의 최솟값은 ' + (-mn)] };
  });
  add('C4', 'turn', 2, function () {
    var p = ri(1, 4), kind = pick([0, 1]), c = [0, 0, -3 * p, 1], val = kind ? 6 * p : 2 * p;
    return { q: '수직선 위를 움직이는 점 ' + up('P') + ' 의 시각 ' + Tt + ' (' + Tt + ' ≥ 0) 에서의 위치가 ' + X + ' = ' + poly(c, Tt) + ' 일 때, 점 ' + up('P') + ' 가 운동 방향을 바꾸는 ' + (kind ? '순간의 가속도는?' : '시각은?'), a: String(val), p: { p: p, kind: kind },
      hint: '운동 방향이 바뀌는 순간에는 속도가 0 이고, 그 앞뒤로 속도의 부호가 달라.',
      sol: ['속도는 ' + v('v') + ' = ' + poly(pd(c), Tt) + ' = 3' + Tt + lf(2 * p, Tt), Tt + ' = ' + 2 * p + ' 의 앞뒤에서 속도의 부호가 음에서 양으로 바뀌므로 이때 운동 방향을 바꾼다.'].concat(kind ? ['가속도는 ' + v('a') + ' = ' + poly(pd(pd(c)), Tt) + ' 이므로 ' + Tt + ' = ' + 2 * p + ' 일 때의 가속도는 ' + val] : ['따라서 구하는 시각은 ' + val]) };
  });
  // C5
  add('C5', 'fromd', 1, function () {
    var a = nz(-3, 3), b = ri(-4, 4), c0 = ri(-5, 5), k = nz(-2, 3), c = [c0, b, a], val = pv(c, k), Cc = v('C');
    return { q: '함수 ' + F_(X) + ' 에 대하여 ' + Fd(X) + ' = ' + poly(pd(c)) + ', ' + F_(0) + ' = ' + sg(c0) + ' 일 때, ' + F_(sg(k)) + ' 의 값은?', a: String(val), p: { c: c, k: k },
      hint: Fd(X) + ' 를 적분하면 ' + F_(X) + ' 가 나와. 적분상수는 ' + F_(0) + ' 의 값으로 정해.',
      sol: [F_(X) + ' = ∫' + par(poly(pd(c))) + ' d' + X + ' = ' + poly([0, b, a]) + ' + ' + Cc, Cc + ' 는 적분상수이고, ' + F_(0) + ' = ' + sg(c0) + ' 이므로 ' + Cc + ' = ' + sg(c0), '따라서 ' + F_(X) + ' = ' + poly(c) + ' 이고 ' + F_(sg(k)) + ' = ' + sg(val)] };
  });
  add('C5', 'Fp', 1, function () {
    var a = ri(-4, 4), b = ri(-5, 5), lo = ri(-1, 2), k = ri(-2, 3), c = [b, a, 1], val = pv(c, k), Fv = v('F');
    return { q: '함수 ' + Fv + '(' + X + ') = ' + intg(sg(lo), X, par(poly(c, Tt)), 'd' + Tt) + ' 에 대하여 ' + Fv + '′(' + sg(k) + ') 의 값은?', a: String(val), p: { c: c, k: k },
      hint: '정적분의 위끝이 ' + X + ' 이면, ' + X + ' 로 미분했을 때 적분하던 식에 ' + X + ' 를 넣은 것이 나와.',
      sol: ['위끝이 ' + X + ' 인 정적분을 ' + X + ' 에 대하여 미분하면 ' + Fv + '′(' + X + ') = ' + poly(c), '따라서 ' + Fv + '′(' + sg(k) + ') = ' + sg(val)] };
  });
  add('C5', 'absint', 2, function () {
    var a = ri(1, 3), b = a + ri(1, 3), val = Q(a * a + (b - a) * (b - a), 2), ab = '|' + poly([-a, 1]) + '|';
    return { q: intg(0, b, ab) + ' 의 값은?', a: qs(val), p: { a: a, b: b },
      hint: '절댓값 안의 식이 0 이 되는 ' + X + ' = ' + a + ' 에서 구간을 나눠.',
      sol: [X + ' &lt; ' + a + ' 일 때 ' + ab + ' = ' + poly([a, -1]) + ', ' + X + ' ≥ ' + a + ' 일 때 ' + ab + ' = ' + poly([-a, 1]), '(주어진 식) = ' + intg(0, a, par(poly([a, -1]))) + ' + ' + intg(a, b, par(poly([-a, 1]))), '두 정적분의 값은 차례로 ' + fq(Q(a * a, 2)) + ', ' + fq(Q((b - a) * (b - a), 2)) + ' 이므로 구하는 값은 ' + fq(val)] };
  });
  add('C5', 'join', 2, function () {
    var a = ri(-1, 0), b = a + ri(1, 2), d = b + ri(1, 2), c = [ri(-3, 3), 2 * ri(-2, 2), 3 * nz(-1, 1)], kind = pick([0, 1]);
    var Fc = [0, c[0], c[1] / 2, c[2] / 3], lo = a, hi = kind ? b : d, val = pv(Fc, hi) - pv(Fc, lo), body = par(poly(c));
    var q = kind ? intg(sg(a), d, body) + ' ' + M + ' ' + intg(b, d, body) : intg(sg(a), b, body) + ' + ' + intg(b, d, body);
    return { q: q + ' 의 값은?', a: String(val), p: { c: c, lo: lo, hi: hi },
      hint: '적분하는 함수가 같으면 구간을 이어 붙이거나 떼어 낼 수 있어.',
      sol: ['적분하는 함수가 같으므로 구간을 하나로 정리한다.', '(주어진 식) = ' + intg(sg(lo), hi, body), '이 값을 계산하면 ' + ev(poly(Fc), sg(lo), hi) + ' = ' + sg(val)] };
  });
  add('C5', 'intlim', 2, function () {
    var c = [ri(-5, 5), ri(-4, 4), nz(-3, 3)], a = nz(-2, 3), kind = pick([0, 1]), val = pv(c, a), h = v('h'), Fv = v('F');
    var up_ = sg(a) + ' + ' + h, Fa = Fv + '(' + sg(a) + ')';
    var body = kind ? fr(1, h) + intg(sg(a), up_, F_(Tt), 'd' + Tt) : fr(1, poly([-a, 1])) + intg(sg(a), X, F_(Tt), 'd' + Tt);
    var sb2 = kind ? h + '→0' : X + '→' + sg(a), diff = kind ? Fv + '(' + up_ + ') ' + M + ' ' + Fa : Fv + '(' + X + ') ' + M + ' ' + Fa;
    return { q: '함수 ' + F_(X) + ' = ' + poly(c) + ' 에 대하여 ' + lim(sb2, body) + ' 의 값은?', a: String(val), p: { c: c, a: a },
      hint: F_(Tt) + ' 의 한 부정적분을 ' + Fv + '(' + Tt + ') 라 하면 미분계수의 정의 꼴이 돼.',
      sol: [F_(Tt) + ' 의 한 부정적분을 ' + Fv + '(' + Tt + ') 라 하면 주어진 정적분은 ' + diff + ' 이다.', '(주어진 식) = ' + lim(sb2, fr(diff, kind ? h : poly([-a, 1]))) + ' = ' + Fv + '′(' + sg(a) + ')', '따라서 구하는 값은 ' + Fv + '′(' + sg(a) + ') = ' + F_(sg(a)) + ' = ' + sg(val)] };
  });
  add('C5', 'fconst', 3, function () {
    var m = pick([2, 3, -1]), a, b; do { a = nz(-2, 2); b = ri(-3, 3); } while ((m !== 2 && (a + b) % 2 !== 0) || a + b === 0);
    var k = (a + b) / (1 - m), K = v('k'), I = intg(0, 1, F_(Tt), 'd' + Tt), mk = (m < 0 ? ' ' + M + ' ' : ' + ') + (Math.abs(m) === 1 ? '' : Math.abs(m)), val = 3 * a + 2 * b + m * k;
    var base = poly([0, 2 * b, 3 * a]);
    return { q: '다항함수 ' + F_(X) + ' 가 ' + F_(X) + ' = ' + base + mk + I + ' 를 만족시킬 때, ' + F_(1) + ' 의 값은?', a: String(val), p: { a: a, b: b, m: m },
      hint: '정적분 ' + I + ' 는 상수야. ' + K + ' 로 놓고 그 식을 다시 0 부터 1 까지 적분해 봐.',
      sol: ['정적분 ' + I + ' 는 상수이므로 ' + K + ' 로 놓으면 ' + F_(X) + ' = ' + base + mk + K, '이 식을 0 부터 1 까지 적분한 값이 ' + K + ' 이다.', K + ' = ' + intg(0, 1, par(poly([0, 2 * b, 3 * a], Tt) + mk + K), 'd' + Tt) + ' = ' + sg(a + b) + mk + K, '따라서 ' + K + ' = ' + sg(k), F_(X) + ' = ' + poly([m * k, 2 * b, 3 * a]) + ' 이므로 ' + F_(1) + ' = ' + sg(val)] };
  });
  // C6
  add('C6', 'disp', 1, function () {
    var a = nz(-2, 3), b = ri(-3, 4), T = ri(1, 4), c = [b, 2 * a], val = a * T * T + b * T, vt = v('v') + '(' + Tt + ')';
    return { q: '수직선 위를 움직이는 점 ' + up('P') + ' 의 시각 ' + Tt + ' 에서의 속도가 ' + vt + ' = ' + poly(c, Tt) + ' 일 때, 시각 ' + Tt + ' = 0 에서 ' + Tt + ' = ' + T + ' 까지 점 ' + up('P') + ' 의 위치의 변화량은?', a: String(val), p: { c: c, T: T },
      hint: '위치의 변화량은 속도를 그대로 적분한 값이야. 움직인 거리와 달리 절댓값을 씌우지 않아.',
      sol: ['위치의 변화량은 ' + intg(0, T, vt, 'd' + Tt) + ' = ' + ev(poly([0, b, a], Tt), 0, T) + ' = ' + sg(val)] };
  });
  add('C6', 'parab', 2, function () {
    var a = pick([1, 1, 2, 3, -1, -2]), p = ri(-2, 2), w = pick([1, 2, 3, 4]), q = p + w, c = [a * p * q, -a * (p + q), a], val = Q(Math.abs(a) * w * w * w, 6);
    var Fc = [0, Q(a * p * q), Q(-a * (p + q), 2), Q(a, 3)], sgn = a > 0 ? M : '';
    return { q: '곡선 ' + v('y') + ' = ' + poly(c) + ' 과 ' + X + '축으로 둘러싸인 부분의 넓이는?', a: qs(val), p: { c: c, p: p, q: q },
      hint: X + '축과 만나는 두 점부터 구해. 그 사이에서 곡선이 ' + X + '축의 위에 있는지 아래에 있는지도 봐.',
      sol: ['곡선과 ' + X + '축의 교점의 ' + X + '좌표는 ' + co(a) + lf(p) + lf(q) + ' = 0 에서 ' + X + ' = ' + sg(p) + ' 또는 ' + X + ' = ' + sg(q), sg(p) + ' ≤ ' + X + ' ≤ ' + sg(q) + ' 에서 ' + v('y') + (a > 0 ? ' ≤ 0' : ' ≥ 0') + ' 이므로 넓이는 ' + sgn + intg(sg(p), sg(q), par(poly(c))), '이 값을 계산하면 ' + sgn + ev(poly(Fc), sg(p), sg(q)) + ' = ' + fq(val)] };
  });
  add('C6', 'cubic', 3, function () {
    var kind = pick([0, 1]), a = kind ? pick([1, 2]) : pick([1, 2, 3]), c = kind ? [0, -a * a, 0, 1] : [0, 0, -a, 1], val = kind ? Q(a * a * a * a, 2) : Q(a * a * a * a, 12);
    var Fc = kind ? [0, 0, Q(-a * a, 2), 0, Q(1, 4)] : [0, 0, 0, Q(-a, 3), Q(1, 4)];
    return { q: '곡선 ' + v('y') + ' = ' + poly(c) + ' 과 ' + X + '축으로 둘러싸인 부분의 넓이는?', a: qs(val), p: { c: c, a: a },
      hint: '곡선이 ' + X + '축과 만나는 점을 구하고, 구간마다 곡선이 ' + X + '축의 위에 있는지 아래에 있는지 따져.',
      sol: kind ? ['곡선과 ' + X + '축의 교점의 ' + X + '좌표는 ' + X + lf(-a) + lf(a) + ' = 0 에서 ' + X + ' = ' + sg(-a) + ', 0, ' + a, sg(-a) + ' ≤ ' + X + ' ≤ 0 에서 ' + v('y') + ' ≥ 0, 0 ≤ ' + X + ' ≤ ' + a + ' 에서 ' + v('y') + ' ≤ 0 이고, 그래프가 원점에 대하여 대칭이므로 두 부분의 넓이는 같다.', '넓이는 2' + intg(sg(-a), 0, par(poly(c))) + ' = 2' + ev(poly(Fc), sg(-a), 0) + ' = ' + fq(val)]
        : ['곡선과 ' + X + '축의 교점의 ' + X + '좌표는 ' + X + sup(2) + lf(a) + ' = 0 에서 ' + X + ' = 0 또는 ' + X + ' = ' + a, '0 ≤ ' + X + ' ≤ ' + a + ' 에서 ' + v('y') + ' ≤ 0 이므로 넓이는 ' + M + intg(0, a, par(poly(c))), '이 값을 계산하면 ' + M + ev(poly(Fc), 0, a) + ' = ' + fq(val)] };
  });
  add('C6', 'two', 3, function () {
    var cc = ri(1, 3), p = ri(0, 2 * cc - 1), q = 2 * cc - p, c1 = [0, -p, 1], c2 = [0, q, -1], val = Q(cc * cc * cc, 3), dc = [0, 2 * cc, -2];
    return { q: '두 곡선 ' + v('y') + ' = ' + poly(c1) + ', ' + v('y') + ' = ' + poly(c2) + ' 로 둘러싸인 부분의 넓이는?', a: qs(val), p: { p: p, q: q },
      hint: '두 식을 같다고 놓아 교점을 구하고, (위쪽 곡선) − (아래쪽 곡선) 을 적분해.',
      sol: ['교점의 ' + X + '좌표는 ' + poly(c1) + ' = ' + poly(c2) + ' 에서 2' + X + lf(cc) + ' = 0, 곧 ' + X + ' = 0 또는 ' + X + ' = ' + cc, '0 ≤ ' + X + ' ≤ ' + cc + ' 에서 ' + poly(c2) + ' ≥ ' + poly(c1) + ' 이므로 넓이는 ' + intg(0, cc, par(poly(dc))), '이 값을 계산하면 ' + ev(poly([0, 0, Q(cc), Q(-2, 3)]), 0, cc) + ' = ' + fq(val)] };
  });
  add('C6', 'posat', 2, function () {
    var x0 = ri(-3, 5), p = ri(-3, 3), q = ri(-4, 4), T = ri(1, 3), c = [q, 2 * p, 3], Fc = [0, q, p, 1], D = pv(Fc, T), vt = v('v') + '(' + Tt + ')';
    return { q: '수직선 위를 움직이는 점 ' + up('P') + ' 의 시각 ' + Tt + ' 에서의 속도가 ' + vt + ' = ' + poly(c, Tt) + ' 이고, 시각 ' + Tt + ' = 0 에서의 위치가 ' + sg(x0) + ' 일 때, 시각 ' + Tt + ' = ' + T + ' 에서의 점 ' + up('P') + ' 의 위치는?', a: String(x0 + D), p: { x0: x0, c: c, T: T },
      hint: '(나중 위치) = (처음 위치) + (속도의 정적분) 이야.',
      sol: ['속도의 정적분은 ' + intg(0, T, vt, 'd' + Tt) + ' = ' + ev(poly(Fc, Tt), 0, T) + ' = ' + sg(D), '처음 위치가 ' + sg(x0) + ' 이므로 구하는 위치는 ' + sg(x0) + ' + ' + pn(D) + ' = ' + sg(x0 + D)] };
  });
  add('C6', 'ret', 3, function () {
    var kind = pick([0, 1]), p = kind ? pick([1, 2]) : ri(1, 4), c = kind ? [0, -6 * p, 3] : [2 * p, -2], xc = kind ? [0, 0, -3 * p, 1] : [0, 2 * p, -1];
    var tb = kind ? 3 * p : 2 * p, tt = kind ? 2 * p : p, far = Math.abs(pv(xc, tt)), vt = v('v') + '(' + Tt + ')';
    return { q: '원점을 출발하여 수직선 위를 움직이는 점 ' + up('P') + ' 의 시각 ' + Tt + ' 에서의 속도가 ' + vt + ' = ' + poly(c, Tt) + ' 이다. 점 ' + up('P') + ' 가 출발한 뒤 다시 원점으로 돌아올 때까지 움직인 거리는?', a: String(2 * far), p: { c: c },
      hint: '위치를 구해 원점으로 돌아오는 시각을 찾아. 그 사이에 방향을 바꾸는 지점까지의 거리를 두 배 하면 돼.',
      sol: ['시각 ' + Tt + ' 에서의 위치를 ' + X + ' 라 하면 ' + X + ' = ' + poly(xc, Tt) + ' = ' + (kind ? Tt + sup(2) + lf(3 * p, Tt) : M + Tt + lf(2 * p, Tt)) + ' 이므로 ' + Tt + ' = ' + tb + ' 일 때 원점으로 돌아온다.', '출발한 뒤 ' + vt + ' = 0 인 시각 ' + Tt + ' = ' + tt + ' 에서 운동 방향이 바뀌고, 이때의 위치는 ' + sg(pv(xc, tt)), '원점에서 그 지점까지 갔다가 되돌아오므로 움직인 거리는 2 × ' + far + ' = ' + 2 * far] };
  });
  add('C6', 'eqarea', 3, function () {
    var a = pick([1, 2, 3, 4, 6]), c = [0, -a, 1], val = Q(3 * a, 2), K = v('k'), S1 = sb(v('S'), 1), S2 = sb(v('S'), 2);
    return { q: '곡선 ' + v('y') + ' = ' + poly(c) + ' 와 ' + X + '축으로 둘러싸인 부분의 넓이를 ' + S1 + ', 이 곡선과 ' + X + '축 및 직선 ' + X + ' = ' + K + ' 로 둘러싸인 부분의 넓이를 ' + S2 + ' 라 하자. ' + S1 + ' = ' + S2 + ' 일 때, ' + a + ' 보다 큰 상수 ' + K + ' 의 값은?', a: qs(val), p: { a: a },
      hint: X + '축 아래쪽 넓이와 위쪽 넓이가 같으면, 0 부터 ' + K + ' 까지의 정적분은 0 이야.',
      sol: ['0 ≤ ' + X + ' ≤ ' + a + ' 에서 ' + v('y') + ' ≤ 0, ' + X + ' ≥ ' + a + ' 에서 ' + v('y') + ' ≥ 0 이므로 ' + S1 + ' = ' + S2 + ' 이면 ' + intg(0, K, par(poly(c))) + ' = 0', '정적분을 계산하면 ' + ev(poly([0, 0, Q(-a, 2), Q(1, 3)]), 0, K) + ' = ' + fr(K + sup(3), 3) + ' ' + M + ' ' + (a % 2 ? fr(co(a) + K + sup(2), 2) : co(a / 2) + K + sup(2)) + ' = 0', K + ' &gt; 0 이므로 ' + K + ' = ' + fq(val)] };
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

  // ════════ 확률과 통계 · 교과서 유형 보강 (미래엔 확률과 통계 교과서의 문제 유형을 보고 넣음) ════════
  function Ac(s) { return s + sup('C'); }                                  // 여사건
  function qsub(a, b) { return qadd(a, Q(-b.n, b.d)); }
  function pw(base, e) { return e === 1 ? base : base + sup(e); }                // 지수 1 은 쓰지 않는다
  // P1
  add('P1', 'path', 2, function () {
    var m = ri(2, 5), n = ri(2, 4), val = C(m + n, n);
    return { q: '바둑판 모양의 도로망에서 ' + up('A') + ' 지점을 출발하여 오른쪽으로 ' + m + '칸, 위쪽으로 ' + n + '칸 떨어진 ' + up('B') + ' 지점까지 최단 거리로 가는 경우의 수는?', a: String(val), p: { m: m, n: n },
      hint: '오른쪽 한 칸을 ' + v('a') + ', 위쪽 한 칸을 ' + v('b') + ' 로 쓰면, ' + v('a') + ' 를 ' + m + '개, ' + v('b') + ' 를 ' + n + '개 일렬로 나열하는 것과 같아.',
      sol: ['오른쪽으로 한 칸 가는 것을 ' + v('a') + ', 위쪽으로 한 칸 가는 것을 ' + v('b') + ' 라 하면, ' + v('a') + ' 를 ' + m + '개, ' + v('b') + ' 를 ' + n + '개 일렬로 나열하는 경우의 수와 같다.', '같은 것이 있는 순열이므로 ' + fr((m + n) + '!', m + '! × ' + n + '!') + ' = ' + val] };
  });
  add('P1', 'zero', 2, function () {
    var n = ri(3, 5), r = ri(2, 4); if (n === 5 && r === 4) r = 3;
    var ds = [0, 1, 2, 3, 4].slice(0, n).join(', '), rest = Math.pow(n, r - 1), val = (n - 1) * rest;
    return { q: '숫자 ' + ds + ' 중에서 중복을 허락하여 ' + r + '개를 택해 일렬로 나열하여 만들 수 있는 ' + ['', '', '두', '세', '네'][r] + ' 자리 자연수의 개수는?', a: String(val), p: { n: n, r: r },
      hint: '맨 앞자리에는 0 이 올 수 없어. 맨 앞자리와 나머지 자리를 따로 세.',
      sol: ['맨 앞자리에는 0 을 뺀 ' + (n - 1) + '가지가 올 수 있다.', r === 2 ? '나머지 한 자리에는 ' + n + '가지가 올 수 있다.' : '나머지 ' + (r - 1) + '자리에는 각각 ' + n + '가지씩 올 수 있으므로 ' + cnr(n, r - 1, 'Π') + ' = ' + n + sup(r - 1) + ' = ' + rest, '따라서 구하는 개수는 ' + (n - 1) + ' × ' + rest + ' = ' + val] };
  });
  add('P1', 'fruit', 2, function () {
    var kind = pick([0, 1, 2]), n = ri(4, 8), val = kind === 2 ? C(n - 1, 2) : C(n + 2, 2);
    var q = kind === 0 ? '사과, 배, 감 세 종류의 과일 중에서 중복을 허락하여 ' + n + '개를 고르는 경우의 수는? (단, 과일은 종류마다 ' + n + '개 이상 있다.)'
      : kind === 1 ? '같은 종류의 연필 ' + n + '자루를 3명의 학생에게 남김없이 나누어 주는 경우의 수는? (단, 연필을 받지 못하는 학생이 있을 수 있다.)'
      : '같은 종류의 연필 ' + n + '자루를 3명의 학생에게 남김없이 나누어 줄 때, 모든 학생이 적어도 한 자루씩 받는 경우의 수는?';
    var sol = kind === 2 ? ['먼저 한 자루씩 나누어 주면 남은 ' + (n - 3) + '자루를 3명에게 나누어 주는 경우와 같다.', '서로 다른 3개에서 중복을 허락하여 ' + (n - 3) + '개를 택하는 경우의 수이므로 ' + cnr(3, n - 3, 'H') + ' = ' + cnr(n - 1, 2) + ' = ' + val]
      : [(kind ? '연필 한 자루마다 받을 학생을 고른다고 보면, ' : '') + '서로 다른 3개에서 중복을 허락하여 ' + n + '개를 택하는 중복조합의 수이다.', cnr(3, n, 'H') + ' = ' + cnr(n + 2, 2) + ' = ' + val];
    return { q: q, a: String(val), p: { kind: kind, n: n }, hint: '순서 없이 중복을 허락해 고르는 중복조합이야. ' + cnr(v('n'), v('r'), 'H') + ' = ' + cnr(v('n') + '+' + v('r') + M + '1', v('r')) + ' 을 써.', sol: sol };
  });
  add('P1', 'order', 3, function () {
    var n = ri(5, 6), k = pick([2, 3]), L = ['A', 'B', 'C', 'D', 'E', 'F'].slice(0, n), val = fact(n) / fact(k), U = function (ch) { return up(ch); };
    var names = L.map(U).join(', '), fixed = L.slice(0, k).map(U).join(', ');
    return { q: names + ' 의 ' + n + '개 문자를 모두 일렬로 나열할 때, ' + (k === 2 ? U('A') + ' 가 ' + U('B') + ' 보다 앞에 오는 경우의 수는?' : U('A') + ', ' + U('B') + ', ' + U('C') + ' 가 이 순서대로 오는 경우의 수는? (단, 서로 이웃하지 않아도 된다.)'), a: String(val), p: { n: n, k: k },
      hint: '순서가 정해진 문자들은 같은 문자로 보고 나열해. 나열한 뒤 그 자리에 정해진 순서대로 넣으면 돼.',
      sol: ['순서가 정해진 ' + fixed + ' 를 모두 같은 문자 ' + U('X') + ' 로 보고 나열한 다음, ' + U('X') + ' 의 자리에 앞에서부터 차례로 ' + fixed + ' 를 넣으면 된다.', U('X') + ' 를 ' + k + '개 포함한 ' + n + '개의 문자를 나열하는 경우의 수는 ' + fr(n + '!', k + '!') + ' = ' + val] };
  });
  add('P1', 'mono', 3, function () {
    var n = ri(4, 6), kind = pick([0, 1]), val = kind ? C(n, 3) : C(n + 2, 3), ys = [1, 2, 3, 4, 5, 6].slice(0, n).join(', '), f = function (k) { return F_(k); };
    return { q: '집합 ' + v('X') + ' = {1, 2, 3} 에서 집합 ' + v('Y') + ' = {' + ys + '} 로의 함수 ' + v('f') + ' 중에서 ' + f(1) + (kind ? ' &lt; ' : ' ≤ ') + f(2) + (kind ? ' &lt; ' : ' ≤ ') + f(3) + ' 을 만족시키는 함수의 개수는?', a: String(val), p: { n: n, kind: kind },
      hint: v('Y') + ' 에서 수 3개를 고르기만 하면 크기 순서대로 ' + f(1) + ', ' + f(2) + ', ' + f(3) + ' 이 정해져. 같은 수를 또 골라도 되는지만 따져.',
      sol: [v('Y') + ' 의 원소 ' + n + '개에서 ' + (kind ? '서로 다른 3개를' : '중복을 허락하여 3개를') + ' 택한 다음, 작은 수부터 차례로 ' + f(1) + ', ' + f(2) + ', ' + f(3) + ' 에 대응시키면 된다.', '따라서 구하는 개수는 ' + (kind ? cnr(n, 3) : cnr(n, 3, 'H') + ' = ' + cnr(n + 2, 3)) + ' = ' + val] };
  });
  add('P1', 'adj', 3, function () {
    var o = pick([[2, 1], [2, 2], [3, 1], [1, 1], [3, 2]]), kb = o[0], kc = o[1], N = 2 + kb + kc, val = fact(1 + kb + kc) / (fact(kb) * fact(kc));
    var arr = ['a', 'a']; for (var i = 0; i < kb; i++) arr.push('b'); for (i = 0; i < kc; i++) arr.push('c');
    var dens = []; if (kb > 1) dens.push(kb + '!'); if (kc > 1) dens.push(kc + '!');
    return { q: arr.map(v).join(', ') + ' 의 ' + N + '개 문자를 모두 일렬로 나열할 때, 두 개의 ' + v('a') + ' 가 서로 이웃하는 경우의 수는?', a: String(val), p: { kb: kb, kc: kc },
      hint: '이웃하는 두 ' + v('a') + ' 를 한 묶음으로 봐. 묶음 안에서 자리를 바꿔도 같은 문자라 달라지지 않아.',
      sol: ['이웃하는 두 ' + v('a') + ' 를 한 문자 ' + up('A') + ' 로 보면 ' + [up('A')].concat(arr.slice(2).map(v)).join(', ') + ' 의 ' + (N - 1) + '개를 일렬로 나열하는 것과 같다.', '따라서 구하는 경우의 수는 ' + (dens.length ? fr((N - 1) + '!', dens.join(' × ')) : (N - 1) + '!') + ' = ' + val] };
  });
  // P2
  add('P2', 'xy', 1, function () {
    var c = pick([1, 1, 2]), n = c === 2 ? ri(4, 5) : ri(4, 7), k = ri(1, n - 1), val = C(n, k) * Math.pow(c, k), Y = v('y'), r = v('r');
    var term = X + (n - k > 1 ? sup(n - k) : '') + Y + (k > 1 ? sup(k) : '');
    return { q: '(' + X + ' + ' + (c === 1 ? '' : c) + Y + ')' + sup(n) + ' 의 전개식에서 ' + term + ' 의 계수는?', a: String(val), p: { n: n, k: k, c: c },
      hint: '(' + v('a') + ' + ' + v('b') + ')' + sup(v('n')) + ' 의 전개식의 일반항은 ' + cnr(v('n'), r) + v('a') + sup(v('n') + M + r) + v('b') + sup(r) + ' 야.',
      sol: ['전개식의 일반항은 ' + cnr(n, r) + X + sup(n + M + r) + (c === 1 ? Y + sup(r) : '(' + c + Y + ')' + sup(r) + ' = ' + cnr(n, r) + '·' + c + sup(r) + X + sup(n + M + r) + Y + sup(r)), r + ' = ' + k + ' 일 때이므로 구하는 계수는 ' + cnr(n, k) + (c === 1 ? '' : '·' + c + sup(k) + ' = ' + C(n, k) + ' × ' + Math.pow(c, k)) + ' = ' + val] };
  });
  add('P2', 'ax', 2, function () {
    var a = pick([2, 2, 3]), b = pick([1, -1]), n = ri(3, 5), k = ri(1, n - 1), val = C(n, k) * Math.pow(a, k) * Math.pow(b, n - k), r = v('r'), bp = b === 1 ? '' : pn(b) + sup(n + M + r);
    return { q: '(' + poly([b, a]) + ')' + sup(n) + ' 의 전개식에서 ' + X + (k > 1 ? sup(k) : '') + ' 의 계수는?', a: String(val), p: { a: a, b: b, n: n, k: k },
      hint: '일반항은 ' + cnr(n, r) + '(' + a + X + ')' + sup(r) + bp + ' 야. ' + X + ' 앞의 ' + a + ' 도 ' + r + ' 제곱이 돼.',
      sol: ['전개식의 일반항은 ' + cnr(n, r) + '(' + a + X + ')' + sup(r) + bp, '이것을 정리하면 ' + cnr(n, r) + '·' + a + sup(r) + (b === 1 ? '' : '·' + bp) + X + sup(r), r + ' = ' + k + ' 일 때이므로 구하는 계수는 ' + cnr(n, k) + '·' + a + sup(k) + (b === 1 ? ' = ' + C(n, k) + ' × ' + Math.pow(a, k) : '·' + pn(b) + sup(n - k) + ' = ' + C(n, k) + ' × ' + Math.pow(a, k) + ' × ' + pn(Math.pow(b, n - k))) + ' = ' + sg(val)] };
  });
  add('P2', 'nfind', 2, function () {
    var n = ri(4, 9), a = pick([1, 1, 2]), c = C(n, 2) * a * a, N = v('n');
    return { q: '(1 + ' + (a === 1 ? '' : a) + X + ')' + sup(N) + ' 의 전개식에서 ' + X + sup(2) + ' 의 계수가 ' + c + ' 일 때, 자연수 ' + N + ' 의 값은?', a: String(n), p: { a: a, c: c },
      hint: X + sup(2) + ' 의 계수를 ' + N + ' 의 식으로 쓰면 ' + cnr(N, 2) + (a === 1 ? '' : '·' + a + sup(2)) + ' 야. ' + cnr(N, 2) + ' = ' + fr(N + '(' + N + ' ' + M + ' 1)', 2) + ' 로 풀어.',
      sol: [X + sup(2) + ' 의 계수는 ' + cnr(N, 2) + (a === 1 ? '' : '·' + a + sup(2)) + ' = ' + c + (a === 1 ? '' : ' 이므로 ' + cnr(N, 2) + ' = ' + c / (a * a)), fr(N + '(' + N + ' ' + M + ' 1)', 2) + ' = ' + c / (a * a) + ' 에서 ' + N + '(' + N + ' ' + M + ' 1) = ' + 2 * c / (a * a), n * (n - 1) + ' = ' + n + ' × ' + (n - 1) + ' 이므로 ' + N + ' = ' + n] };
  });
  add('P2', 'sum1', 2, function () {
    var n = ri(4, 9), kind = pick([0, 1]), tot = Math.pow(2, n), val = kind ? tot - 2 : tot - 1;
    return { q: cnr(n, 1) + ' + ' + cnr(n, 2) + ' + ' + cnr(n, 3) + ' + … + ' + cnr(n, kind ? n - 1 : n) + ' 의 값은?', a: String(val), p: { n: n, kind: kind },
      hint: cnr(n, 0) + ' 부터 ' + cnr(n, n) + ' 까지 모두 더하면 2' + sup(n) + ' 이야. 빠진 항만 빼.',
      sol: ['(1 + ' + X + ')' + sup(n) + ' 의 전개식에 ' + X + ' = 1 을 대입하면 ' + cnr(n, 0) + ' + ' + cnr(n, 1) + ' + … + ' + cnr(n, n) + ' = 2' + sup(n) + ' = ' + tot, '여기에서 ' + cnr(n, 0) + ' = 1' + (kind ? ' 과 ' + cnr(n, n) + ' = 1 을' : ' 을') + ' 빼면 구하는 값은 ' + val] };
  });
  add('P2', 'prod', 3, function () {
    var n, a, k, c1, c2, val; do { n = ri(4, 6); a = pick([-3, -2, -1, 2, 3]); k = ri(2, n - 1); c1 = C(n, k - 1); c2 = C(n, k); val = c1 + a * c2; } while (val === 0); var xk = function (e) { return X + (e > 1 ? sup(e) : ''); };
    return { q: '(' + poly([a, 1]) + ')(' + X + ' + 1)' + sup(n) + ' 의 전개식에서 ' + xk(k) + ' 의 계수는?', a: String(val), p: { n: n, a: a, k: k },
      hint: xk(k) + ' 항은 ' + X + ' × (' + xk(k - 1) + ' 항) 과 ' + sg(a) + ' × (' + xk(k) + ' 항) 두 군데에서 나와.',
      sol: ['(' + X + ' + 1)' + sup(n) + ' 의 전개식에서 ' + xk(k - 1) + ' 의 계수는 ' + cnr(n, k - 1) + ' = ' + c1 + ', ' + xk(k) + ' 의 계수는 ' + cnr(n, k) + ' = ' + c2, xk(k) + ' 항은 ' + X + ' × (' + xk(k - 1) + ' 항) 과 ' + pn(a) + ' × (' + xk(k) + ' 항) 에서 나온다.', '따라서 구하는 계수는 ' + c1 + ' + ' + pn(a) + ' × ' + c2 + ' = ' + sg(val)] };
  });
  add('P2', 'hockey', 3, function () {
    var r = pick([1, 2, 2]), n = ri(r + 3, r + 6), val = C(n + 1, r + 1), nn = v('n'), rr = v('r');
    var pas = '<sub>' + nn + M + '1</sub>C<sub>' + rr + M + '1</sub> + <sub>' + nn + M + '1</sub>C<sub>' + rr + '</sub> = ' + cnr(nn, rr);
    return { q: cnr(r, r) + ' + ' + cnr(r + 1, r) + ' + ' + cnr(r + 2, r) + ' + … + ' + cnr(n, r) + ' 의 값은?', a: String(val), p: { r: r, n: n },
      hint: '맨 앞의 ' + cnr(r, r) + ' 를 ' + cnr(r + 1, r + 1) + ' 로 바꿔 쓰고, ' + pas + ' 로 앞에서부터 두 개씩 합쳐.',
      sol: [cnr(r, r) + ' = ' + cnr(r + 1, r + 1) + ' = 1 이므로 맨 앞의 항을 ' + cnr(r + 1, r + 1) + ' 로 바꿔 쓴다.', '파스칼의 삼각형의 성질 ' + pas + ' 에 의하여 ' + cnr(r + 1, r + 1) + ' + ' + cnr(r + 1, r) + ' = ' + cnr(r + 2, r + 1) + ', 다시 ' + cnr(r + 2, r + 1) + ' + ' + cnr(r + 2, r) + ' = ' + cnr(r + 3, r + 1), '이렇게 끝까지 합치면 (주어진 식) = ' + cnr(n + 1, r + 1) + ' = ' + val] };
  });
  // P3
  add('P3', 'mutex', 1, function () {
    var d = pick([6, 8, 10, 12]), a = ri(1, d - 3), b = ri(1, d - a - 1), u = Q(a + b, d);
    return { q: '두 사건 A, B 가 서로 배반사건이고 P(A) = ' + fq(Q(a, d)) + ', P(A ∪ B) = ' + fq(u) + ' 일 때, P(B) 의 값은?', a: qs(Q(b, d)), p: { a: a, b: b, d: d },
      hint: '배반사건은 동시에 일어나지 않으니까 P(A ∪ B) = P(A) + P(B) 야.',
      sol: ['배반사건이면 P(A ∩ B) = 0 이므로 P(A ∪ B) = P(A) + P(B)', '따라서 P(B) = ' + fq(u) + ' ' + M + ' ' + fq(Q(a, d)) + ' = ' + fq(Q(b, d))] };
  });
  add('P3', 'mult', 2, function () {
    var N = pick([20, 30, 40, 50]), ks, k1, k2, L; do { ks = pick([[2, 3], [2, 5], [3, 5], [3, 4], [4, 6], [5, 6]]); k1 = ks[0]; k2 = ks[1]; L = k1 * k2 / gcd(k1, k2); } while (L > N);
    var c1 = Math.floor(N / k1), c2 = Math.floor(N / k2), c12 = Math.floor(N / L), val = Q(c1 + c2 - c12, N);
    return { q: '1 부터 ' + N + ' 까지의 자연수가 하나씩 적힌 ' + N + '장의 카드 중에서 임의로 한 장을 뽑을 때, 카드에 적힌 수가 ' + k1 + ' 의 배수 또는 ' + k2 + ' 의 배수일 확률은?', a: qs(val), p: { N: N, k1: k1, k2: k2 },
      hint: '두 배수를 따로 세어 더하고, 두 번 센 것(둘 다의 배수)을 한 번 빼.',
      sol: [k1 + ' 의 배수는 ' + c1 + '개, ' + k2 + ' 의 배수는 ' + c2 + '개이고, 둘 다의 배수인 ' + L + ' 의 배수는 ' + c12 + '개이다.', '따라서 구하는 확률은 ' + fr(c1, N) + ' + ' + fr(c2, N) + ' ' + M + ' ' + fr(c12, N) + ' = ' + fr(c1 + c2 - c12, N) + (val.d === N ? '' : ' = ' + fq(val))] };
  });
  add('P3', 'nbr', 2, function () {
    var n = ri(4, 6), kind = pick([0, 1, 2]), A = up('A'), Bq = up('B');
    var near = Q(2, n), val = kind === 0 ? near : kind === 1 ? Q(2, n * (n - 1)) : qsub(Q(1), near);
    var ask = kind === 0 ? A + ' 와 ' + Bq + ' 가 서로 이웃할 확률은?' : kind === 1 ? A + ' 와 ' + Bq + ' 가 양 끝에 설 확률은?' : A + ' 와 ' + Bq + ' 가 서로 이웃하지 않을 확률은?';
    var s1 = '전체 경우의 수는 ' + n + '! = ' + fact(n);
    var s2 = A + ' 와 ' + Bq + ' 를 한 사람으로 보고 세우는 경우는 ' + (n - 1) + '! 가지이고, 둘이 자리를 바꾸는 경우가 2가지이므로 이웃하는 경우의 수는 ' + (n - 1) + '! × 2 = ' + fact(n - 1) * 2;
    var sol = kind === 1 ? [s1, '양 끝에 ' + A + ' 와 ' + Bq + ' 가 서는 경우는 2가지, 나머지 ' + (n - 2) + '명이 가운데에 서는 경우는 ' + (n - 2) + '! = ' + fact(n - 2) + '가지이다.', '따라서 구하는 확률은 ' + fr(2 * fact(n - 2), fact(n)) + ' = ' + fq(val)]
      : kind === 0 ? [s1, s2, '따라서 구하는 확률은 ' + fr(fact(n - 1) * 2, fact(n)) + ' = ' + fq(val)]
      : [s1, s2, '이웃할 확률이 ' + fr(fact(n - 1) * 2, fact(n)) + ' = ' + fq(near) + ' 이므로 구하는 확률은 1 ' + M + ' ' + fq(near) + ' = ' + fq(val)];
    return { q: A + ', ' + Bq + ' 를 포함한 ' + n + '명이 일렬로 설 때, ' + ask, a: qs(val), p: { n: n, kind: kind },
      hint: kind === 1 ? '양 끝 두 자리에 두 사람을 세우는 방법과, 나머지가 가운데에 서는 방법을 곱해.' : '이웃하는 두 사람을 한 묶음으로 보고 세운 다음, 묶음 안에서 자리를 바꾸는 경우를 곱해.' + (kind === 2 ? ' 그리고 여사건을 써.' : ''), sol: sol };
  });
  add('P3', 'diff', 2, function () {
    var kind = pick([0, 0, 1, 2]), d = ri(1, 4), sub = pick(['곱이 짝수', '곱이 홀수', '합이 홀수']), m = pick([4, 6, 12]), cnt, what, how;
    if (kind === 0) { cnt = 2 * (6 - d); what = '차가 ' + d; how = '두 눈의 수의 차가 ' + d + ' 인 경우는 (1, ' + (1 + d) + '), (2, ' + (2 + d) + '), … 의 ' + (6 - d) + '가지와 그 순서를 바꾼 ' + (6 - d) + '가지로 모두 ' + cnt + '가지'; }
    else if (kind === 1) { cnt = sub === '곱이 짝수' ? 27 : sub === '곱이 홀수' ? 9 : 18; what = sub; how = sub === '합이 홀수' ? '합이 홀수이려면 한 눈은 홀수, 다른 눈은 짝수여야 하므로 3 × 3 × 2 = 18가지' : '곱이 홀수이려면 두 눈이 모두 홀수여야 하므로 3 × 3 = 9가지' + (sub === '곱이 짝수' ? '이고, 곱이 짝수인 경우는 36 ' + M + ' 9 = 27가지' : ''); }
    else { var prs = []; for (var i = 1; i <= 6; i++) for (var j = 1; j <= 6; j++) if (i * j === m) prs.push('(' + i + ', ' + j + ')'); cnt = prs.length; what = '곱이 ' + m; how = '두 눈의 수의 곱이 ' + m + ' 인 경우는 ' + prs.join(', ') + ' 의 ' + cnt + '가지'; }
    var val = Q(cnt, 36);
    return { q: '서로 다른 두 개의 주사위를 동시에 던질 때, 나온 두 눈의 수의 ' + what + (kind === 1 ? '일' : ' 일') + ' 확률은?', a: qs(val), p: { kind: kind, d: d, sub: sub, m: m },
      hint: '전체 36가지 중에서 조건에 맞는 순서쌍을 세.' + (kind === 1 && sub === '곱이 짝수' ? ' 짝수인 경우보다 홀수인 경우가 세기 쉬워.' : ''),
      sol: ['전체 경우의 수는 6 × 6 = 36', how, '따라서 구하는 확률은 ' + fr(cnt, 36) + ' = ' + fq(val)] };
  });
  add('P3', 'least', 3, function () {
    var r = ri(3, 5), w = ri(2, 4), k = pick([2, 3]), all = C(r + w, k), red = C(r, k), pr = Q(red, all), val = Q(all - red, all);
    return { q: '빨간 공 ' + r + '개, 흰 공 ' + w + '개가 들어 있는 주머니에서 임의로 ' + k + '개의 공을 동시에 꺼낼 때, 흰 공이 적어도 한 개 나올 확률은?', a: qs(val), p: { r: r, w: w, k: k },
      hint: '‘적어도 한 개’는 여사건으로 풀어. 1 에서 모두 빨간 공일 확률을 빼.',
      sol: ['흰 공이 적어도 한 개 나오는 사건의 여사건은 ' + k + '개 모두 빨간 공이 나오는 사건이다.', '모두 빨간 공일 확률은 ' + fr(cnr(r, k), cnr(r + w, k)) + ' = ' + fr(red, all) + (pr.d === all ? '' : ' = ' + fq(pr)), '따라서 구하는 확률은 1 ' + M + ' ' + fq(pr) + ' = ' + fq(val)] };
  });
  add('P3', 'demorgan', 3, function () {
    var d, a, b, ab; do { d = pick([8, 10, 12]); a = ri(2, d - 3); b = ri(2, d - 3); ab = ri(1, Math.min(a, b) - 1); } while (a + b - ab >= d);
    var un = a + b - ab, c = d - un, nn = 'P(' + Ac('A') + ' ∩ ' + Ac('B') + ')';
    return { q: '두 사건 A, B 에 대하여 P(A), P(A ∩ B), ' + nn + ' 가 차례로 ' + fq(Q(a, d)) + ', ' + fq(Q(ab, d)) + ', ' + fq(Q(c, d)) + ' 일 때, P(B) 의 값은?', a: qs(Q(b, d)), p: { a: a, ab: ab, c: c, d: d },
      hint: Ac('A') + ' ∩ ' + Ac('B') + ' 는 A ∪ B 의 여사건이야. 먼저 P(A ∪ B) 를 구해.',
      sol: [Ac('A') + ' ∩ ' + Ac('B') + ' 는 A ∪ B 의 여사건이므로 P(A ∪ B) = 1 ' + M + ' ' + fq(Q(c, d)) + ' = ' + fq(Q(un, d)), 'P(A ∪ B) = P(A) + P(B) ' + M + ' P(A ∩ B) 에서 P(B) = ' + fq(Q(un, d)) + ' ' + M + ' ' + fq(Q(a, d)) + ' + ' + fq(Q(ab, d)) + ' = ' + fq(Q(b, d))] };
  });
  // P4
  add('P4', 'mult1', 1, function () {
    var a = pick([Q(1, 2), Q(1, 3), Q(2, 3), Q(3, 4), Q(2, 5), Q(3, 5)]), x = pick([Q(1, 2), Q(1, 3), Q(1, 4), Q(2, 3), Q(3, 4)]), val = qmul(a, x);
    return { q: '두 사건 A, B 에 대하여 P(A) = ' + fq(a) + ', P(B | A) = ' + fq(x) + ' 일 때, P(A ∩ B) 의 값은?', a: qs(val), p: { a: a, x: x },
      hint: '조건부확률의 정의를 곱셈 꼴로 바꾸면 P(A ∩ B) = P(A)P(B | A) 야.',
      sol: ['확률의 곱셈정리에 의하여 P(A ∩ B) = P(A)P(B | A)', '따라서 P(A ∩ B) = ' + fq(a) + ' × ' + fq(x) + ' = ' + fq(val)] };
  });
  add('P4', 'tbl', 2, function () {
    var ma = ri(3, 10), mb = ri(3, 10), fa = ri(3, 10), fb = ri(3, 10), ctx = pick(['안경을 쓴 학생', '자전거로 통학하는 학생', '동아리에 가입한 학생', '급식을 신청한 학생']), kind = pick([0, 1]);
    var Mn = ma + mb, Fn = fa + fb, val = kind ? Q(ma, Mn) : Q(fa, ma + fa);
    return { q: '남학생 ' + Mn + '명, 여학생 ' + Fn + '명인 어느 반에서 ' + ctx + '은 남학생 ' + ma + '명, 여학생 ' + fa + '명이다. 이 반 학생 중에서 임의로 뽑은 한 명이 ' + (kind ? '남학생일 때, 그 학생이 ' + ctx + '일 확률은?' : ctx + '일 때, 그 학생이 여학생일 확률은?'), a: qs(val), p: { ma: ma, mb: mb, fa: fa, fb: fb, kind: kind },
      hint: '‘~일 때’로 주어진 조건에 맞는 학생만 전체로 보고, 그 안에서 세.',
      sol: kind ? ['남학생은 모두 ' + Mn + '명이고, 그중 ' + ctx + '은 ' + ma + '명이다.', '따라서 구하는 확률은 ' + fr(ma, Mn) + (val.d === Mn ? '' : ' = ' + fq(val))] : [ctx + '은 모두 ' + ma + ' + ' + fa + ' = ' + (ma + fa) + '명이고, 그중 여학생은 ' + fa + '명이다.', '따라서 구하는 확률은 ' + fr(fa, ma + fa) + (val.d === ma + fa ? '' : ' = ' + fq(val))] };
  });
  add('P4', 'seq', 2, function () {
    var r = ri(2, 5), w = ri(2, 5), n = r + w, kind = pick([0, 1]), p1 = Q(r, n), p2 = kind ? Q(w, n - 1) : Q(r - 1, n - 1), val = qmul(p1, p2);
    return { q: '빨간 공 ' + r + '개, 흰 공 ' + w + '개가 들어 있는 주머니에서 공을 한 개씩 두 번 꺼낼 때, ' + (kind ? '첫 번째에는 빨간 공이, 두 번째에는 흰 공이 나올 확률은?' : '두 번 모두 빨간 공이 나올 확률은?') + ' (단, 꺼낸 공은 다시 넣지 않는다.)', a: qs(val), p: { r: r, w: w, kind: kind },
      hint: '첫 번째 공을 꺼내고 나면 주머니 속 공의 개수가 달라져. 두 번째 확률은 그 상태에서 구해.',
      sol: ['첫 번째에 빨간 공이 나올 확률은 ' + fr(r, n) + (p1.d === n ? '' : ' = ' + fq(p1)), '이때 주머니에는 빨간 공 ' + (r - 1) + '개, 흰 공 ' + w + '개가 남으므로 두 번째에 ' + (kind ? '흰' : '빨간') + ' 공이 나올 확률은 ' + fr(kind ? w : r - 1, n - 1) + (p2.d === n - 1 ? '' : ' = ' + fq(p2)), '확률의 곱셈정리에 의하여 구하는 확률은 ' + fq(p1) + ' × ' + fq(p2) + ' = ' + fq(val)] };
  });
  add('P4', 'dice', 2, function () {
    var E = [['짝수', [2, 4, 6]], ['홀수', [1, 3, 5]], ['소수', [2, 3, 5]], ['3 의 배수', [3, 6]], ['4 이상', [4, 5, 6]], ['6 의 약수', [1, 2, 3, 6]], ['3 이하', [1, 2, 3]]], A, Bv, both;
    do { A = pick(E); Bv = pick(E); both = A[1].filter(function (x) { return Bv[1].indexOf(x) >= 0; }); } while (A === Bv || !both.length || both.length === A[1].length);
    var val = Q(both.length, A[1].length);
    return { q: '주사위 한 개를 던져서 나온 눈의 수가 ' + A[0] + '일 때, 그 눈의 수가 ' + Bv[0] + '일 확률은?', a: qs(val), p: { A: A[1], B: Bv[1] },
      hint: '나온 눈이 ' + A[0] + '인 경우만 전체로 보고, 그 안에서 ' + Bv[0] + '인 것을 세.',
      sol: ['눈의 수가 ' + A[0] + '인 경우는 ' + A[1].join(', ') + ' 의 ' + A[1].length + '가지이다.', '이 가운데 ' + Bv[0] + '인 것은 ' + both.join(', ') + ' 의 ' + both.length + '가지이다.', '따라서 구하는 확률은 ' + fr(both.length, A[1].length) + (val.d === A[1].length ? '' : ' = ' + fq(val))] };
  });
  add('P4', 'indep2', 2, function () {
    var a = pick([Q(1, 2), Q(1, 3), Q(2, 3), Q(1, 4), Q(3, 4)]), b = pick([Q(1, 2), Q(1, 3), Q(2, 3), Q(2, 5), Q(3, 5)]), kind = pick([0, 1]), na = qsub(Q(1), a), nb = qsub(Q(1), b);
    var val = kind ? qmul(na, nb) : qmul(a, nb), L = kind ? Ac('A') : 'A', ev_ = 'P(' + L + ' ∩ ' + Ac('B') + ')';
    return { q: '두 사건 A, B 가 서로 독립이고 P(A) = ' + fq(a) + ', P(B) = ' + fq(b) + ' 일 때, ' + ev_ + ' 의 값은?', a: qs(val), p: { a: a, b: b, kind: kind },
      hint: 'A 와 B 가 독립이면 여사건끼리도, 한쪽만 여사건으로 바꿔도 독립이야.',
      sol: ['A 와 B 가 서로 독립이면 ' + L + ' 와 ' + Ac('B') + ' 도 서로 독립이다.', (kind ? 'P(' + Ac('A') + ') = 1 ' + M + ' ' + fq(a) + ' = ' + fq(na) + ', ' : '') + 'P(' + Ac('B') + ') = 1 ' + M + ' ' + fq(b) + ' = ' + fq(nb), '따라서 ' + ev_ + ' = ' + fq(kind ? na : a) + ' × ' + fq(nb) + ' = ' + fq(val)] };
  });
  add('P4', 'trial', 3, function () {
    var kind = pick([0, 1]), n = kind ? pick([3, 4]) : ri(4, 6), k = ri(1, n - 1), p = kind ? Q(1, 3) : Q(1, 2), q = qsub(Q(1), p);
    var val = Q(C(n, k) * Math.pow(p.n, k) * Math.pow(q.n, n - k), Math.pow(p.d, n));
    var what = kind ? '3 의 배수의 눈' : '앞면';
    return { q: (kind ? '한 개의 주사위를 ' : '한 개의 동전을 ') + n + '번 던질 때, ' + what + '이 ' + k + '번 나올 확률은?', a: qs(val), p: { kind: kind, n: n, k: k },
      hint: n + '번 가운데 어느 ' + k + '번에 나올지 고르는 경우의 수에, 그 한 가지 경우가 일어날 확률을 곱해.',
      sol: ['한 번 던질 때 ' + what + '이 나올 확률은 ' + fq(p) + ', 나오지 않을 확률은 ' + fq(q), n + '번 가운데 ' + what + '이 나올 ' + k + '번을 고르는 경우의 수는 ' + cnr(n, k) + ' = ' + C(n, k), '따라서 구하는 확률은 ' + cnr(n, k) + ' × ' + pw(par(fq(p)), k) + ' × ' + pw(par(fq(q)), n - k) + ' = ' + fq(val)] };
  });
  // P5
  add('P5', 'ex2', 1, function () {
    var m = nz(-4, 6), vv = ri(1, 9), kind = pick([0, 1]), e2 = vv + m * m, Xv = v('X');
    return { q: '확률변수 ' + Xv + ' 에 대하여 E(' + Xv + ') = ' + sg(m) + ', ' + (kind ? 'E(' + Xv + sup(2) + ') = ' + e2 + ' 일 때, V(' + Xv + ') 의 값은?' : 'V(' + Xv + ') = ' + vv + ' 일 때, E(' + Xv + sup(2) + ') 의 값은?'), a: String(kind ? vv : e2), p: { m: m, vv: vv, kind: kind },
      hint: 'V(' + Xv + ') = E(' + Xv + sup(2) + ') ' + M + ' {E(' + Xv + ')}' + sup(2) + ' 이야.',
      sol: ['V(' + Xv + ') = E(' + Xv + sup(2) + ') ' + M + ' {E(' + Xv + ')}' + sup(2) + ' 이다.', kind ? '따라서 V(' + Xv + ') = ' + e2 + ' ' + M + ' ' + pn(m) + sup(2) + ' = ' + vv : '따라서 E(' + Xv + sup(2) + ') = V(' + Xv + ') + {E(' + Xv + ')}' + sup(2) + ' = ' + vv + ' + ' + pn(m) + sup(2) + ' = ' + e2] };
  });
  function dist3(want) {
    var w = pick([[1, 2, 1], [1, 1, 2], [2, 1, 1], [1, 2, 3], [3, 2, 1], [1, 3, 2], [2, 3, 1], [1, 4, 1], [2, 1, 3], [1, 1, 1], [3, 1, 4]]), s = w[0] + w[1] + w[2], x0 = pick([0, 1, 1, 2]), st = want === 'E' ? pick([1, 2]) : 1;
    var xs = [x0, x0 + st, x0 + 2 * st], ps = w.map(function (k) { return Q(k, s); }), Xv = v('X');
    var E = Q(xs[0] * w[0] + xs[1] * w[1] + xs[2] * w[2], s), E2 = Q(xs[0] * xs[0] * w[0] + xs[1] * xs[1] * w[1] + xs[2] * xs[2] * w[2], s), V = qsub(E2, qmul(E, E));
    var terms = function (f) { return xs.map(function (x, i) { return f(x) + ' × ' + fq(ps[i]); }).join(' + '); };
    var sol = ['E(' + Xv + ') = ' + terms(String) + ' = ' + fq(E)];
    if (want === 'V') sol.push('E(' + Xv + sup(2) + ') = ' + terms(function (x) { return x + sup(2); }) + ' = ' + fq(E2), '따라서 V(' + Xv + ') = ' + fq(E2) + ' ' + M + ' ' + (E.d === 1 && E.n >= 0 ? E.n : par(fq(E))) + sup(2) + ' = ' + fq(V));
    return { q: '확률변수 ' + Xv + ' 가 가지는 값이 ' + xs.join(', ') + ' 이고 P(' + Xv + ' = ' + xs[0] + '), P(' + Xv + ' = ' + xs[1] + '), P(' + Xv + ' = ' + xs[2] + ') 가 차례로 ' + ps.map(fq).join(', ') + ' 일 때, ' + want + '(' + Xv + ') 의 값은?', a: qs(want === 'E' ? E : V), p: { xs: xs, w: w, want: want },
      hint: want === 'E' ? '기댓값은 (값) × (확률) 을 모두 더한 것이야.' : 'E(' + Xv + ') 와 E(' + Xv + sup(2) + ') 를 구한 다음 V(' + Xv + ') = E(' + Xv + sup(2) + ') ' + M + ' {E(' + Xv + ')}' + sup(2) + ' 을 써.', sol: sol };
  }
  add('P5', 'ex', 2, function () { return dist3('E'); });
  add('P5', 'var', 3, function () { return dist3('V'); });
  add('P5', 'bnp', 2, function () {
    var o = pick([[36, 1, 6], [18, 1, 3], [20, 1, 2], [50, 1, 5], [40, 1, 4], [24, 1, 3], [60, 1, 3], [30, 1, 6], [48, 1, 4], [25, 1, 5], [16, 1, 2], [27, 2, 3], [20, 3, 4], [50, 2, 5]]), n = o[0], p = Q(o[1], o[2]), q = Q(o[2] - o[1], o[2]);
    var E = Q(n * o[1], o[2]), V = qmul(E, q), Xv = v('X'), N = v('n'), Pp = v('p');
    return { q: '확률변수 ' + Xv + ' 가 이항분포 B(' + N + ', ' + Pp + ') 를 따르고 E(' + Xv + ') = ' + fq(E) + ', V(' + Xv + ') = ' + fq(V) + ' 일 때, ' + N + ' 의 값은?', a: String(n), p: { E: E, V: V },
      hint: 'V(' + Xv + ') 를 E(' + Xv + ') 로 나누면 1 ' + M + ' ' + Pp + ' 가 나와.',
      sol: ['E(' + Xv + ') = ' + N + Pp + ' = ' + fq(E) + ', V(' + Xv + ') = ' + N + Pp + '(1 ' + M + ' ' + Pp + ') = ' + fq(V), '두 식에서 1 ' + M + ' ' + Pp + ' = ' + fq(V) + ' ÷ ' + fq(E) + ' = ' + fq(q) + ' 이므로 ' + Pp + ' = ' + fq(p), N + ' × ' + fq(p) + ' = ' + fq(E) + ' 에서 ' + N + ' = ' + n] };
  });
  add('P5', 'bpk', 2, function () {
    var kind = pick([0, 1]), n = kind ? pick([3, 4]) : ri(3, 5), k = ri(1, n - 1), p = kind ? Q(1, 3) : Q(1, 2), q = qsub(Q(1), p), Xv = v('X'), r = v('r');
    var val = Q(C(n, k) * Math.pow(p.n, k) * Math.pow(q.n, n - k), Math.pow(p.d, n));
    return { q: '확률변수 ' + Xv + ' 가 이항분포 B(' + n + ', ' + fq(p) + ') 를 따를 때, P(' + Xv + ' = ' + k + ') 의 값은?', a: qs(val), p: { n: n, k: k, kind: kind },
      hint: 'P(' + Xv + ' = ' + r + ') = ' + cnr(v('n'), r) + v('p') + sup(r) + '(1 ' + M + ' ' + v('p') + ')' + sup(v('n') + M + r) + ' 야.',
      sol: ['P(' + Xv + ' = ' + r + ') = ' + cnr(n, r) + par(fq(p)) + sup(r) + par(fq(q)) + sup(n + M + r) + ' 이다.', '따라서 P(' + Xv + ' = ' + k + ') = ' + cnr(n, k) + ' × ' + pw(par(fq(p)), k) + ' × ' + pw(par(fq(q)), n - k) + ' = ' + fq(val)] };
  });
  add('P5', 'binlin', 3, function () {
    var o = pick([[18, 1, 3], [36, 1, 2], [16, 1, 2], [100, 1, 2], [100, 1, 5], [48, 1, 4], [64, 1, 2], [72, 1, 3], [25, 1, 5]]), n = o[0], p = Q(o[1], o[2]), q = Q(o[2] - o[1], o[2]);
    var E = n * o[1] / o[2], V = E * (o[2] - o[1]) / o[2], sd = Math.round(Math.sqrt(V)), a = pick([-3, -2, 2, 3, 4]), b = ri(-5, 5), want = pick(['E', 'V', 'σ']), Xv = v('X'), Y = poly([b, a], Xv);
    var val = want === 'E' ? a * E + b : want === 'V' ? a * a * V : Math.abs(a) * sd;
    var sol = want === 'E' ? ['E(' + Xv + ') = ' + n + ' × ' + fq(p) + ' = ' + E, '따라서 E(' + Y + ') = ' + sg(a) + ' × ' + E + (b ? pm(b) : '') + ' = ' + sg(val)]
      : want === 'V' ? ['V(' + Xv + ') = ' + n + ' × ' + fq(p) + ' × ' + fq(q) + ' = ' + V, '따라서 V(' + Y + ') = ' + pn(a) + sup(2) + ' × ' + V + ' = ' + val]
      : ['V(' + Xv + ') = ' + n + ' × ' + fq(p) + ' × ' + fq(q) + ' = ' + V + ' 이므로 σ(' + Xv + ') = ' + sd, '따라서 σ(' + Y + ') = ' + Math.abs(a) + ' × ' + sd + ' = ' + val];
    return { q: '확률변수 ' + Xv + ' 가 이항분포 B(' + n + ', ' + fq(p) + ') 를 따를 때, ' + want + '(' + Y + ') 의 값은?', a: String(val), p: { n: n, pn: o[1], pd: o[2], a: a, b: b, want: want },
      hint: '먼저 ' + Xv + ' 의 평균이나 분산을 구해. 그다음 E(' + v('a') + Xv + ' + ' + v('b') + ') = ' + v('a') + 'E(' + Xv + ') + ' + v('b') + ', V(' + v('a') + Xv + ' + ' + v('b') + ') = ' + v('a') + sup(2) + 'V(' + Xv + '), σ(' + v('a') + Xv + ' + ' + v('b') + ') = |' + v('a') + '|σ(' + Xv + ') 를 써.', sol: sol };
  });
  // 표준정규분포: P(0 ≤ Z ≤ 1) = 0.3413, P(0 ≤ Z ≤ 2) = 0.4772 만 써서 구할 수 있는 확률
  var ZT = { 1: 0.3413, 2: 0.4772 }, ZNOTE = '(단, P(0 ≤ ' + v('Z') + ' ≤ 1) = 0.3413, P(0 ≤ ' + v('Z') + ' ≤ 2) = 0.4772 로 계산한다.)';
  function zA(z) { return 'P(0 ≤ ' + v('Z') + ' ≤ ' + Math.abs(z) + ')'; }
  // kind 'ge' | 'le' | 'in'  →  { val, ev(표준화한 사건), why(쪼개는 말, 필요 없으면 ''), num(계산 줄) }
  function zprob(kind, z1, z2) {
    var Z = v('Z'), a1 = ZT[Math.abs(z1)] || 0, a2 = z2 === undefined ? 0 : (ZT[Math.abs(z2)] || 0), val, why = '', num, evs;
    var eul = function (z) { return zA(z) + (Math.abs(z) === 1 ? ' 을' : ' 를'); }, gwa = function (z) { return zA(z) + (Math.abs(z) === 1 ? ' 과' : ' 와'); };
    if (kind === 'in') {
      evs = 'P(' + sg(z1) + ' ≤ ' + Z + ' ≤ ' + sg(z2) + ')';
      if (z1 < 0 && z2 > 0) { val = a1 + a2; why = evs + ' 의 값은 ' + (Math.abs(z1) === z2 ? zA(z2) + ' 의 2배와 같다.' : gwa(z1) + ' ' + zA(z2) + ' 의 합과 같다.'); num = Math.abs(z1) === z2 ? '2 × ' + a1 : a1 + ' + ' + a2; }
      else if (z1 === 0) { val = a2; num = ''; }
      else if (z2 === 0) { val = a1; why = evs + ' 의 값은 ' + zA(z1) + ' 의 값과 같다.'; num = ''; }
      else if (z1 > 0) { val = a2 - a1; why = evs + ' 의 값은 ' + zA(z2) + ' 에서 ' + eul(z1) + ' 뺀 것과 같다.'; num = a2 + ' ' + M + ' ' + a1; }
      else { val = a1 - a2; why = evs + ' 의 값은 ' + zA(z1) + ' 에서 ' + eul(z2) + ' 뺀 것과 같다.'; num = a1 + ' ' + M + ' ' + a2; }
    } else {
      var big = (kind === 'ge') === (z1 < 0);
      evs = 'P(' + Z + (kind === 'ge' ? ' ≥ ' : ' ≤ ') + sg(z1) + ')'; val = big ? 0.5 + a1 : 0.5 - a1;
      why = evs + ' 의 값은 0.5 ' + (big ? '에 ' + eul(z1) + ' 더한' : '에서 ' + eul(z1) + ' 뺀') + ' 것과 같다.'; num = '0.5 ' + (big ? '+' : M) + ' ' + a1;
    }
    var lines = []; if (why) lines.push('표준정규분포 곡선은 0 에 대하여 대칭이므로 ' + why);
    lines.push('따라서 구하는 값은 ' + (num ? num + ' = ' : '') + dec(val));
    return { val: dec(val), ev: evs, lines: lines };
  }
  function zcase() {
    var kind = pick(['ge', 'le', 'in', 'in']), z1, z2;
    if (kind === 'in') { do { z1 = ri(-2, 1); z2 = ri(z1 + 1, 2); } while (z1 === 0 && z2 === 0); } else z1 = pick([1, 2, -1, -2]);
    return { kind: kind, z1: z1, z2: z2 };
  }
  function xev(sym, zc, m, s) { return zc.kind === 'in' ? 'P(' + (m + zc.z1 * s) + ' ≤ ' + sym + ' ≤ ' + (m + zc.z2 * s) + ')' : 'P(' + sym + (zc.kind === 'ge' ? ' ≥ ' : ' ≤ ') + (m + zc.z1 * s) + ')'; }
  add('P5', 'norm', 3, function () {
    var m = ri(8, 14) * 5, s = pick([2, 4, 5, 10]), zc = zcase(), zp = zprob(zc.kind, zc.z1, zc.z2), Xv = v('X'), xe = xev(Xv, zc, m, s);
    return { q: '확률변수 ' + Xv + ' 가 정규분포 N(' + m + ', ' + s + sup(2) + ') 을 따를 때, ' + xe + ' 의 값은? ' + ZNOTE, a: zp.val, p: { m: m, s: s, zc: zc },
      hint: v('Z') + ' = ' + fr(Xv + ' ' + M + ' ' + v('m'), 'σ') + ' 로 표준화해. 표준정규분포 곡선은 0 에 대하여 대칭이고, 한쪽 넓이가 0.5 야.',
      sol: [v('Z') + ' = ' + fr(Xv + ' ' + M + ' ' + m, s) + ' 로 표준화하면 ' + xe + ' = ' + zp.ev].concat(zp.lines) };
  });
  add('P5', 'binnorm', 3, function () {
    var o = pick([[100, 1, 2, 50, 5], [400, 1, 2, 200, 10], [100, 1, 5, 20, 4], [400, 1, 5, 80, 8], [64, 1, 2, 32, 4], [72, 1, 3, 24, 4], [150, 2, 5, 60, 6], [48, 1, 4, 12, 3], [192, 1, 4, 48, 6]]);
    var n = o[0], p = Q(o[1], o[2]), q = Q(o[2] - o[1], o[2]), m = o[3], s = o[4], zc = { kind: pick(['ge', 'le']), z1: pick([1, 2, -1, -2]) }, zp = zprob(zc.kind, zc.z1), Xv = v('X'), xe = xev(Xv, zc, m, s);
    return { q: '확률변수 ' + Xv + ' 가 이항분포 B(' + n + ', ' + fq(p) + ') 를 따를 때, ' + xe + ' 의 값을 정규분포를 이용하여 구하면? ' + ZNOTE, a: zp.val, p: { n: n, pn: o[1], pd: o[2], zc: zc },
      hint: v('n') + ' 이 충분히 크면 이항분포 B(' + v('n') + ', ' + v('p') + ') 는 정규분포 N(' + v('n') + v('p') + ', ' + v('n') + v('p') + v('q') + ') 에 가까워져.',
      sol: ['E(' + Xv + ') = ' + n + ' × ' + fq(p) + ' = ' + m, 'V(' + Xv + ') = ' + n + ' × ' + fq(p) + ' × ' + fq(q) + ' = ' + s * s, n + ' 은 충분히 큰 수이므로 ' + Xv + ' 는 근사적으로 정규분포 N(' + m + ', ' + s + sup(2) + ') 을 따른다.', v('Z') + ' = ' + fr(Xv + ' ' + M + ' ' + m, s) + ' 로 표준화하면 ' + xe + ' = ' + zp.ev].concat(zp.lines) };
  });
  // P6
  add('P6', 'nfind', 2, function () {
    var o = pick([[12, 2], [12, 3], [12, 4], [10, 2], [10, 5], [20, 4], [20, 5], [8, 2], [8, 4], [6, 3], [6, 2], [15, 3], [15, 5]]), sd = o[0], rn = o[1], s = sd / rn, N = v('n'), Xb = v('X̄');
    return { q: '모표준편차가 ' + sd + ' 인 모집단에서 크기 ' + N + ' 인 표본을 임의추출할 때, 표본평균 ' + Xb + ' 의 표준편차가 ' + s + ' 이다. ' + N + ' 의 값은?', a: String(rn * rn), p: { sd: sd, s: s },
      hint: 'σ(' + Xb + ') = ' + fr('σ', rt(N)) + ' 야.',
      sol: ['σ(' + Xb + ') = ' + fr('σ', rt(N)) + ' 이므로 ' + fr(sd, rt(N)) + ' = ' + s, rt(N) + ' = ' + rn + ' 이므로 ' + N + ' = ' + rn * rn] };
  });
  add('P6', 'xbarp', 3, function () {
    var o = pick([[10, 25, 2], [12, 36, 2], [8, 16, 2], [20, 100, 2], [15, 25, 3], [6, 9, 2], [10, 100, 1], [12, 16, 3], [20, 16, 5], [8, 64, 1], [16, 64, 2]]), sd = o[0], n = o[1], se = o[2], m = ri(8, 16) * 5;
    var zc = zcase(), zp = zprob(zc.kind, zc.z1, zc.z2), Xb = v('X̄'), xe = xev(Xb, zc, m, se);
    return { q: '정규분포 N(' + m + ', ' + sd + sup(2) + ') 을 따르는 모집단에서 크기 ' + n + ' 인 표본을 임의추출할 때, 표본평균 ' + Xb + ' 에 대하여 ' + xe + ' 의 값은? ' + ZNOTE, a: zp.val, p: { m: m, sd: sd, n: n, zc: zc },
      hint: '표본평균 ' + Xb + ' 는 평균이 ' + v('m') + ', 표준편차가 ' + fr('σ', rt(v('n'))) + ' 인 정규분포를 따라. 이 표준편차로 표준화해.',
      sol: ['표본평균 ' + Xb + ' 는 평균이 ' + m + ', 표준편차가 ' + fr(sd, rt(n)) + ' = ' + se + ' 인 정규분포를 따른다.', v('Z') + ' = ' + fr(Xb + ' ' + M + ' ' + m, se) + ' 로 표준화하면 ' + xe + ' = ' + zp.ev].concat(zp.lines) };
  });
  add('P6', 'cib', 3, function () {
    var o = pick([[5, 100, 1.96], [10, 100, 1.96], [5, 25, 1.96], [10, 25, 1.96], [4, 64, 1.96], [8, 64, 1.96], [20, 100, 1.96], [5, 100, 2.58], [10, 100, 2.58], [5, 25, 2.58]]);
    var sd = o[0], n = o[1], z = o[2], xb = ri(30, 90), rn = Math.round(Math.sqrt(n)), half = z * sd / rn, side = pick(['hi', 'lo']), conf = z === 1.96 ? 95 : 99, val = side === 'hi' ? xb + half : xb - half, mm = v('m');
    return { q: '표준편차가 ' + sd + ' 인 정규분포를 따르는 모집단에서 크기 ' + n + ' 인 표본을 임의추출하여 구한 표본평균이 ' + xb + ' 이다. 모평균 ' + mm + ' 에 대한 신뢰도 ' + conf + '% 의 신뢰구간이 ' + v('a') + ' ≤ ' + mm + ' ≤ ' + v('b') + ' 일 때, ' + (side === 'hi' ? v('b') : v('a')) + ' 의 값은? (단, P(|' + v('Z') + '| ≤ ' + z + ') = 0.' + conf + ')', a: dec(val), p: { sd: sd, n: n, z: z, xb: xb, side: side },
      hint: z + ' × ' + fr('σ', rt(v('n'))) + ' 을 먼저 계산해. 표본평균에서 이 값을 빼면 아래 끝, 더하면 위 끝이야.',
      sol: [z + ' × ' + fr('σ', rt(v('n'))) + ' = ' + z + ' × ' + fr(sd, rt(n)) + ' = ' + z + ' × ' + fq(Q(sd, rn)) + ' = ' + dec(half), '신뢰구간은 ' + xb + ' ' + M + ' ' + dec(half) + ' ≤ ' + mm + ' ≤ ' + xb + ' + ' + dec(half), '따라서 ' + (side === 'hi' ? v('b') : v('a')) + ' = ' + dec(val)] };
  });
  add('P6', 'nsize', 3, function () {
    var o = pick([[5, 1.96, 10], [10, 3.92, 10], [2, 0.98, 8], [3, 1.96, 6], [5, 0.98, 20], [4, 1.96, 8], [10, 1.96, 20], [6, 1.96, 12], [1, 0.49, 8]]), sd = o[0], L = o[1], rn = o[2], N = v('n');
    return { q: '표준편차가 ' + sd + ' 인 정규분포를 따르는 모집단에서 크기 ' + N + ' 인 표본을 임의추출하여 모평균을 신뢰도 95% 로 추정할 때, 신뢰구간의 길이가 ' + L + ' 이하가 되도록 하는 ' + N + ' 의 최솟값은? (단, P(|' + v('Z') + '| ≤ 1.96) = 0.95)', a: String(rn * rn), p: { sd: sd, L: L },
      hint: '신뢰구간의 길이는 2 × 1.96 × ' + fr('σ', rt(N)) + ' 야. 이것이 ' + L + ' 이하라는 부등식을 ' + rt(N) + ' 에 대해 풀어.',
      sol: ['신뢰구간의 길이는 2 × 1.96 × ' + fr(sd, rt(N)) + ' = ' + fr(dec(3.92 * sd), rt(N)), fr(dec(3.92 * sd), rt(N)) + ' ≤ ' + L + ' 에서 ' + rt(N) + ' ≥ ' + dec(3.92 * sd) + ' ÷ ' + L + ' = ' + rn, '따라서 ' + N + ' ≥ ' + rn * rn + ' 이므로 ' + N + ' 의 최솟값은 ' + rn * rn] };
  });

  // ══════════ 그래프를 읽어 푸는 문제 ══════════
  /* 문제 카드에 넣는 그래프. 문제 객체의 g 에 아래 꼴의 자료를 넣으면 fig(g) 가 SVG 로 그린다(저장되는 오답노트에도 이 자료가 그대로 들어가므로 숫자·짧은 글뿐이다).
     g = { x:[x0,x1], y:[y0,y1], uy: y 한 칸의 높이(px, 없으면 x 한 칸과 같게), grid: 0 이면 모눈 없음, nt: 1 이면 눈금 숫자를 저절로 쓰지 않음, ax: 0 이면 y축 없음,
           xn/yn: 축 이름, xt/yt: [[값,'글']] 눈금 글('π/2' 처럼 '/' 가 있으면 세로 분수), c: 곡선들, sh: 색칠 [{ c: 곡선 번호, a, b }], d: 점선 [[x1,y1,x2,y2]],
           p: 점 [[x, y, 채움 1 / 빈 점 0, '이름', dx, dy]], t: 글 [[x, y, '글', 's'|'m'|'e']] }
     곡선 { k:'poly', c:[c0,c1,…] } { k:'exp', b, p, q } { k:'log', b, p, q } { k:'sin'|'cos', A, n, D, pd } (x 한 칸 = π/pd) { k:'seg', p:[x1,y1,x2,y2,…] } { k:'norm', m, s, h }, 공통 d:[a,b] 정의역 */
  var FIGN = 0;
  function fnum(x, d) { x = +x; return isFinite(x) ? x : (d || 0); }
  function fesc(s) { return String(s === null || s === undefined ? '' : s).slice(0, 24).replace(/[&<>"']/g, function (c) { return '&#' + c.charCodeAt(0) + ';'; }); }
  function fval(c, x) {
    if (!c) return NaN;
    var A = c.A === undefined ? 1 : fnum(c.A), p = fnum(c.p), q = fnum(c.q);
    if (c.k === 'poly') { var s = 0, a = Array.isArray(c.c) ? c.c : []; for (var k = Math.min(a.length, 8) - 1; k >= 0; k--) s = s * x + fnum(a[k]); return s; }
    if (c.k === 'exp') return A * Math.pow(fnum(c.b, 2), x - p) + q;
    if (c.k === 'log') return x - p > 0 ? A * Math.log(x - p) / Math.log(fnum(c.b, 2)) + q : NaN;
    if (c.k === 'sin' || c.k === 'cos') { var th = fnum(c.n, 1) * x * Math.PI / fnum(c.pd, 1); return A * (c.k === 'sin' ? Math.sin(th) : Math.cos(th)) + fnum(c.D); }
    if (c.k === 'norm') { var m = fnum(c.m), sd = fnum(c.s, 1) || 1; return fnum(c.h, 1) * Math.exp(-(x - m) * (x - m) / (2 * sd * sd)); }
    if (c.k === 'seg') { var P = Array.isArray(c.p) ? c.p : []; for (var i = 0; i + 3 < P.length; i += 2) { var xa = fnum(P[i]), xb = fnum(P[i + 2]); if (x >= xa && x <= xb && xb > xa) return fnum(P[i + 1]) + (fnum(P[i + 3]) - fnum(P[i + 1])) * (x - xa) / (xb - xa); } return NaN; }
    return NaN;
  }
  function fig(g) {
    if (!g || !Array.isArray(g.x) || !Array.isArray(g.y)) return '';
    var x0 = fnum(g.x[0]), x1 = fnum(g.x[1], 1), y0 = fnum(g.y[0]), y1 = fnum(g.y[1], 1); if (!(x1 > x0) || !(y1 > y0) || x1 - x0 > 40 || y1 - y0 > 40) return '';
    var W = 280, mL = 18, mR = 22, mT = 20, mB = 20, sx = (W - mL - mR) / (x1 - x0), sy = g.uy ? Math.min(90, Math.max(6, fnum(g.uy, sx))) : sx; /* 작은 화면에서 숫자판 위에 들어가도록 키를 누른다 */ if ((y1 - y0) * sy > 176) sy = Math.max(24, 176 / (y1 - y0)); var H = Math.round(mT + mB + (y1 - y0) * sy);
    var r1 = function (n) { return Math.round(n * 10) / 10; }, PX = function (x) { return r1(mL + (x - x0) * sx); }, PY = function (y) { return r1(mT + (y1 - y) * sy); };
    var ink = '#221d3d', o = [], i, j, id = 'fg' + (++FIGN), F = "font-family=\"'Times New Roman','Noto Serif KR',serif\"";
    var ln2 = function (a, b, c, d, col, w, dash) { return '<line x1="' + a + '" y1="' + b + '" x2="' + c + '" y2="' + d + '" stroke="' + col + '" stroke-width="' + w + '"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>'; };
    /* 글: '/' 가 있으면 세로 분수로 그린다. it: 기울임 */
    var FRX = /^(−?)([^\/]+)\/([^\/]+)$/;
    var tw = function (t, size) { var w = 0, k, ch; t = String(t); for (k = 0; k < t.length; k++) { ch = t.charAt(k); w += ch > '\u3000' ? 1 : /[()′,. ]/.test(ch) ? .32 : /[fltij]/.test(ch) ? .34 : /[−=+A-Z]/.test(ch) ? .64 : .5; } return w * size; };
    var txt = function (x, y, s, anc, it, size) {
      s = String(s === null || s === undefined ? '' : s).slice(0, 24); size = size || 11; var m = FRX.exec(s), st = it ? ' font-style="italic"' : '';
      if (!m) return '<text x="' + x + '" y="' + y + '" font-size="' + size + '" text-anchor="' + (anc === 's' ? 'start' : anc === 'e' ? 'end' : 'middle') + '"' + st + ' fill="' + ink + '" ' + F + '>' + fesc(s) + '</text>';
      var w = Math.max(m[2].length, m[3].length) * 5.6 + 2, cx = anc === 's' ? x + w / 2 + (m[1] ? 6 : 0) : anc === 'e' ? x - w / 2 : x + (m[1] ? 3 : 0), cy = y - 3;
      return (m[1] ? '<text x="' + r1(cx - w / 2 - 1) + '" y="' + r1(cy + 3) + '" font-size="10" text-anchor="end" fill="' + ink + '" ' + F + '>−</text>' : '') +
        '<text x="' + r1(cx) + '" y="' + r1(cy - 2) + '" font-size="10" text-anchor="middle" fill="' + ink + '" ' + F + '>' + fesc(m[2]) + '</text>' + ln2(r1(cx - w / 2), r1(cy + .5), r1(cx + w / 2), r1(cy + .5), ink, .8) +
        '<text x="' + r1(cx) + '" y="' + r1(cy + 10) + '" font-size="10" text-anchor="middle" fill="' + ink + '" ' + F + '>' + fesc(m[3]) + '</text>';
    };
    /* 글이 차지하는 네모 [왼, 위, 오른, 아래] */
    var tbox = function (x, y, s, anc, size) {
      s = String(s === null || s === undefined ? '' : s).slice(0, 24); size = size || 11; var m = FRX.exec(s), w, cx;
      if (m) { w = Math.max(m[2].length, m[3].length) * 5.6 + 2; cx = anc === 's' ? x + w / 2 + (m[1] ? 6 : 0) : anc === 'e' ? x - w / 2 : x + (m[1] ? 3 : 0); return [cx - w / 2 - (m[1] ? 7 : 0), y - 14, cx + w / 2, y + 8]; }
      w = tw(s, size); cx = anc === 's' ? x + w / 2 : anc === 'e' ? x - w / 2 : x; return [cx - w / 2, y - size * .74, cx + w / 2, y + size * .2];
    };
    /* 글자가 곡선·점·점선·먼저 놓은 글자와 겹치는지 */
    var OB = { seg: [], pt: [], box: [], fn: [] };
    var hitSeg = function (B, S) { var n = Math.min(240, Math.max(2, Math.ceil(Math.sqrt((S[2] - S[0]) * (S[2] - S[0]) + (S[3] - S[1]) * (S[3] - S[1])) / 2))), k, x, y; for (k = 0; k <= n; k++) { x = S[0] + (S[2] - S[0]) * k / n; y = S[1] + (S[3] - S[1]) * k / n; if (x >= B[0] && x <= B[2] && y >= B[1] && y <= B[3]) return true; } return false; };
    var hitFn = function (B, c) { var up = false, dn = false, k, px, xx, yy, py; for (k = 0; k <= 8; k++) { px = B[0] - 1 + (B[2] - B[0] + 2) * k / 8; xx = x0 + (px - mL) / sx; if (c.d && (xx < fnum(c.d[0]) || xx > fnum(c.d[1]))) continue; yy = fval(c, xx); if (!isFinite(yy)) continue; py = mT + (y1 - yy) * sy; if (py >= B[1] - 1 && py <= B[3] + 1) return true; if (py < B[1]) up = true; else dn = true; } return up && dn; };
    var hit = function (B) {
      var k; if (B[0] < 0 || B[2] > W || B[1] < 0 || B[3] > H) return true;
      for (k = 0; k < OB.box.length; k++) { var b = OB.box[k]; if (B[0] < b[2] + 1 && b[0] < B[2] + 1 && B[1] < b[3] + 1 && b[1] < B[3] + 1) return true; }
      for (k = 0; k < OB.pt.length; k++) if (OB.pt[k][0] > B[0] - 4.5 && OB.pt[k][0] < B[2] + 4.5 && OB.pt[k][1] > B[1] - 4.5 && OB.pt[k][1] < B[3] + 4.5) return true;
      for (k = 0; k < OB.seg.length; k++) if (hitSeg(B, OB.seg[k])) return true;
      for (k = 0; k < OB.fn.length; k++) if (hitFn(B, OB.fn[k])) return true;
      return false;
    };
    /* 후보 자리 [x, y, 맞춤] 가운데 겹치지 않는 첫 자리에 쓴다. 모두 겹치면 첫 자리(opt 이면 쓰지 않는다) */
    var put = function (cands, s, it, size, opt) {
      var k, B, c = null; for (k = 0; k < cands.length; k++) { B = tbox(cands[k][0], cands[k][1], s, cands[k][2], size); if (!hit(B)) { c = cands[k]; break; } }
      if (!c) { if (opt) return; c = cands[0]; B = tbox(c[0], c[1], s, c[2], size); }
      OB.box.push(B); o.push(txt(r1(c[0]), r1(c[1]), s, c[2], it, size));
    };
    var hasX = y0 <= 0 && y1 >= 0, hasY = x0 <= 0 && x1 >= 0 && g.ax !== 0, ay = hasX ? PY(0) : PY(y0), axx = hasY ? PX(0) : PX(x0);
    if (g.grid !== 0) {
      for (i = Math.ceil(x0); i <= x1; i++) o.push(ln2(PX(i), mT - 5, PX(i), H - mB + 5, 'rgba(34,29,61,.13)', .7));
      for (j = Math.ceil(y0); j <= y1; j++) o.push(ln2(mL - 5, PY(j), W - mR + 5, PY(j), 'rgba(34,29,61,.13)', .7));
    }
    /* 색칠: 곡선과 x축 사이 */
    (Array.isArray(g.sh) ? g.sh : []).slice(0, 6).forEach(function (s) {
      var c = (g.c || [])[fnum(s.c)], a = fnum(s.a), b = fnum(s.b), pts = [], n = 48, k; if (!c || !(b > a)) return;
      for (k = 0; k <= n; k++) { var xx = a + (b - a) * k / n, yy = fval(c, xx); if (isFinite(yy)) pts.push(PX(xx) + ',' + PY(Math.max(y0, Math.min(y1, yy)))); }
      if (pts.length > 1) o.push('<polygon points="' + PX(a) + ',' + PY(0) + ' ' + pts.join(' ') + ' ' + PX(b) + ',' + PY(0) + '" fill="rgba(74,64,160,.24)"/>');
    });
    /* 가릴 것 모으기 */
    (Array.isArray(g.d) ? g.d : []).slice(0, 12).forEach(function (d) { OB.seg.push([PX(fnum(d[0])), PY(fnum(d[1])), PX(fnum(d[2])), PY(fnum(d[3]))]); });
    (Array.isArray(g.c) ? g.c : []).slice(0, 8).forEach(function (c) { if (!c) return; if (c.k === 'seg') { var P = Array.isArray(c.p) ? c.p.slice(0, 40) : [], k; for (k = 0; k + 3 < P.length; k += 2) OB.seg.push([PX(fnum(P[k])), PY(fnum(P[k + 1])), PX(fnum(P[k + 2])), PY(fnum(P[k + 3]))]); } else OB.fn.push(c); });
    (Array.isArray(g.p) ? g.p : []).slice(0, 16).forEach(function (p) { OB.pt.push([PX(fnum(p[0])), PY(fnum(p[1]))]); });
    /* 축 */
    o.push(ln2(mL - 8, ay, W - mR + 12, ay, ink, 1.1), '<path d="M' + (W - mR + 16) + ' ' + ay + 'l-6 -3v6z" fill="' + ink + '"/>', txt(W - 4, ay + 4, g.xn || 'x', 'm', 1, 12)); OB.box.push(tbox(W - 4, ay + 4, g.xn || 'x', 'm', 12));
    if (hasY) { o.push(ln2(axx, H - mB + 8, axx, mT - 10, ink, 1.1), '<path d="M' + axx + ' ' + (mT - 14) + 'l-3 6h6z" fill="' + ink + '"/>', txt(axx - (String(g.yn || 'y').length > 1 ? 6 : 8), mT - 8, g.yn || 'y', String(g.yn || 'y').length > 1 ? 'e' : 'm', 1, 12)); OB.box.push(tbox(axx - (String(g.yn || 'y').length > 1 ? 6 : 8), mT - 8, g.yn || 'y', String(g.yn || 'y').length > 1 ? 'e' : 'm', 12)); }
    OB.seg.push([mL - 8, ay, W - mR + 16, ay]); if (hasY) OB.seg.push([axx, H - mB + 8, axx, mT - 14]);
    var LAB = [];   /* 글은 곡선 위에 그려야 하므로 모아 두었다가 맨 뒤에 붙인다 */
    var o0 = o; o = LAB;
    /* 점 이름 */
    (Array.isArray(g.p) ? g.p : []).slice(0, 16).forEach(function (p) {
      if (!p[3]) return; var x = PX(fnum(p[0])), y = PY(fnum(p[1])), dx = fnum(p[4], 8), dy = fnum(p[5], -6);
      put([[x + dx, y + dy, 'm'], [x + 9, y - 7, 'm'], [x - 9, y - 7, 'm'], [x + 9, y + 14, 'm'], [x - 9, y + 14, 'm'], [x, y - 9, 'm'], [x, y + 16, 'm'], [x + 13, y + 4, 'm'], [x - 13, y + 4, 'm']], p[3], 0, 12);
    });
    /* 곡선 이름 같은 글 */
    (Array.isArray(g.t) ? g.t : []).slice(0, 10).forEach(function (t) {
      var x = PX(fnum(t[0])), y = PY(fnum(t[1])), an = t[3] || 'm';
      put([[0, 0], [0, -12], [0, 12], [16, 0], [-16, 0], [16, -12], [-16, -12], [16, 12], [-16, 12], [0, -24], [0, 24], [32, 0], [-32, 0], [32, -14], [-32, -14], [32, 14], [-32, 14]].map(function (q) { return [x + q[0], y + q[1], an]; }), t[2], 1, 12);
    });
    /* 눈금 글 */
    var xt = Array.isArray(g.xt) ? g.xt.slice(0, 16) : null, yt = Array.isArray(g.yt) ? g.yt.slice(0, 16) : null;
    if (!xt && !g.nt) { xt = []; for (i = Math.ceil(x0); i <= x1; i++) if (i !== 0 || !hasY) xt.push([i, i < 0 ? '−' + (-i) : String(i)]); }
    if (!yt && !g.nt) { yt = []; for (j = Math.ceil(y0); j <= y1; j++) if (j !== 0) yt.push([j, j < 0 ? '−' + (-j) : String(j)]); }
    (xt || []).forEach(function (t) {
      var x = fnum(t[0]); if (x < x0 || x > x1) return; var X2 = PX(x), fr2 = /\//.test(t[1]), lo = ay + (fr2 ? 17 : 13), hi = ay - (fr2 ? 11 : 6), B = tbox(0, 0, t[1], 'm', 10), dx = (B[2] - B[0]) / 2 + 4;
      o0.push(ln2(X2, ay - 2.5, X2, ay + 2.5, ink, 1)); put([[X2, lo, 'm'], [X2 + dx, lo, 'm'], [X2 - dx, lo, 'm'], [X2 + dx, hi, 'm'], [X2 - dx, hi, 'm'], [X2, hi, 'm'], [X2 + dx + 7, lo, 'm'], [X2 - dx - 7, lo, 'm'], [X2 + dx + 7, hi, 'm'], [X2 - dx - 7, hi, 'm']], t[1], 0, 10);
    });
    (yt || []).forEach(function (t) {
      var y = fnum(t[0]); if (y < y0 || y > y1) return; var Y2 = PY(y) + 3.5, it = /[a-zA-Z]/.test(t[1]) ? 1 : 0;
      o0.push(ln2(axx - 2.5, PY(y), axx + 2.5, PY(y), ink, 1)); put([[axx - 5, Y2, 'e'], [axx + 6, Y2, 's'], [axx - 5, Y2 - 7, 'e'], [axx - 5, Y2 + 7, 'e'], [axx + 6, Y2 + 7, 's'], [axx + 6, Y2 - 7, 's']], t[1], it, 10);
    });
    if (hasX && hasY) put([[axx - 5, ay + 12, 'e'], [axx + 6, ay + 12, 's'], [axx - 5, ay - 5, 'e']], 'O', 0, 11, 1);
    o = o0;
    /* 점선 */
    (Array.isArray(g.d) ? g.d : []).slice(0, 12).forEach(function (d) { o.push(ln2(PX(fnum(d[0])), PY(fnum(d[1])), PX(fnum(d[2])), PY(fnum(d[3])), 'rgba(34,29,61,.75)', 1, '3 3')); });
    /* 곡선 */
    o.push('<clipPath id="' + id + '"><rect x="' + (mL - 8) + '" y="' + (mT - 8) + '" width="' + (W - mL - mR + 16) + '" height="' + (H - mT - mB + 16) + '"/></clipPath><g clip-path="url(#' + id + ')" fill="none" stroke-linecap="round" stroke-linejoin="round">');
    (Array.isArray(g.c) ? g.c : []).slice(0, 8).forEach(function (c) {
      if (!c) return; var col = c.col ? '#9a3348' : '#2f2a8a', sw = c.thin ? 1.2 : 2, path = '', pen = false, k;
      if (c.k === 'seg') { var P = Array.isArray(c.p) ? c.p.slice(0, 40) : []; for (k = 0; k + 1 < P.length; k += 2) path += (k ? 'L' : 'M') + PX(fnum(P[k])) + ' ' + PY(fnum(P[k + 1])); }
      else {
        var a = Math.max(x0 - .3, c.d ? fnum(c.d[0]) : x0 - .3), b = Math.min(x1 + .3, c.d ? fnum(c.d[1]) : x1 + .3), n = 200;
        for (k = 0; k <= n; k++) { var xx = a + (b - a) * k / n, yy = fval(c, xx); if (!isFinite(yy) || yy > y1 + 3 || yy < y0 - 3) { pen = false; continue; } path += (pen ? 'L' : 'M') + PX(xx) + ' ' + PY(yy); pen = true; }
      }
      if (path) o.push('<path d="' + path + '" stroke="' + col + '" stroke-width="' + sw + '"' + (c.dash ? ' stroke-dasharray="5 4"' : '') + '/>');
    });
    o.push('</g>');
    /* 점과 이름 */
    (Array.isArray(g.p) ? g.p : []).slice(0, 16).forEach(function (p) {
      var x = PX(fnum(p[0])), y = PY(fnum(p[1]));
      o.push('<circle cx="' + x + '" cy="' + y + '" r="3.3" stroke="#2f2a8a" stroke-width="1.6" style="fill:' + (p[2] ? '#2f2a8a' : 'var(--paper,#f6efdc)') + '"/>');
    });
    o = o.concat(LAB);
    return '<svg class="fig" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" role="img" aria-label="그래프">' + o.join('') + '</svg>';
  }
  var PI = 'π';
  function jo(n, a, b) { return [1, 1, 0, 1, 0, 0, 1, 1, 1, 0][Math.abs(Math.round(+n)) % 10] ? a : b; }   // 3 을 · 2 를, 1 이 · 2 가
  function pm(n) { return n < 0 ? ' ' + M + ' ' + (-n) : ' + ' + n; }                 // 식 뒤에 붙이는 ± 상수
  function xm(p) { return p === 0 ? X : p > 0 ? X + ' ' + M + ' ' + p : X + ' + ' + (-p); } // x − p

  // ── 지수함수와 로그함수 ──
  add('A2', 'gexp', 1, function () {
    var o = pick([['2', 2, 2, 4], ['2', 2, 1, 2], ['3', 3, 1, 3], ['1/2', .5, -2, 4], ['1/2', .5, -1, 2], ['1/3', 1 / 3, -1, 3], ['1/4', .25, -1, 4], ['4', 4, 1, 4]]), px = o[2], py = o[3], A = v('a');
    return { q: '그림과 같이 함수 ' + v('y') + ' = ' + A + sup(X) + ' 의 그래프가 점 ' + up('A') + ' 를 지날 때, 양수 ' + A + ' 의 값은?', a: o[0], p: { a: o[0], px: px },
      g: { x: [-3, 3], y: [-1, 5], c: [{ k: 'exp', b: o[1] }], d: [[px, 0, px, py], [0, py, px, py]], p: [[px, py, 1, 'A', px > 0 ? 9 : -9, -6]] },
      hint: '점 ' + up('A') + ' 의 좌표를 그래프에서 읽어 ' + v('y') + ' = ' + A + sup(X) + ' 에 넣어.',
      sol: ['그래프에서 점 ' + up('A') + ' 의 좌표는 (' + sg(px) + ', ' + py + ') 이다.', px === 1 ? '그래프가 이 점을 지나므로 ' + A + ' = ' + py : A + sup(sg(px)) + ' = ' + py + ' 이고 ' + A + ' &gt; 0 이므로 ' + A + ' = ' + amk(o[0])] };
  });
  add('A2', 'gexpq', 2, function () {
    var b = pick([2, 2, 3]), p = ri(-1, 2), q = pick([-2, -1, 1, 2]), P = v('p'), Qv = v('q'), f = v('f') + '(' + X + ')';
    return { q: '함수 ' + f + ' = ' + b + sup(X + ' ' + M + ' ' + P) + ' + ' + Qv + ' 의 그래프와 그 점근선(점선)이 그림과 같다. 그래프가 점 ' + up('A') + ' 를 지날 때, 두 상수 ' + P + ', ' + Qv + ' 에 대하여 ' + P + ' + ' + Qv + ' 의 값은?', a: String(p + q), p: { b: b, p: p, q: q },
      g: { x: [p - 3, p + 3], y: [Math.min(q - 1, -1), q + b + 2], c: [{ k: 'exp', b: b, p: p, q: q }], d: [[p - 3.3, q, p + 3.3, q], [p + 1, 0, p + 1, q + b], [0, q + b, p + 1, q + b]], p: [[p + 1, q + b, 1, 'A', -9, -6]] },
      hint: '점근선이 직선 ' + v('y') + ' = ' + Qv + ' 야. 점선의 높이에서 ' + Qv + ' 를 먼저 읽어.',
      sol: ['점근선이 직선 ' + v('y') + ' = ' + sg(q) + ' 이므로 ' + Qv + ' = ' + sg(q), '그래프가 점 ' + up('A') + '(' + sg(p + 1) + ', ' + sg(q + b) + ') ' + jo(q + b, '을', '를') + ' 지나므로 ' + b + sup(sg(p + 1) + ' ' + M + ' ' + P) + pm(q) + ' = ' + sg(q + b) + ', 즉 ' + b + sup(sg(p + 1) + ' ' + M + ' ' + P) + ' = ' + b,
        sg(p + 1) + ' ' + M + ' ' + P + ' = 1 에서 ' + P + ' = ' + sg(p) + ' 이므로 ' + P + ' + ' + Qv + ' = ' + sg(p + q)] };
  });
  add('A2', 'glog', 2, function () {
    var p = pick([-2, -1, 1]), q = ri(-1, 2), P = v('p'), Qv = v('q'), K = p + 8, f = v('f');
    return { q: '함수 ' + f + '(' + X + ') = ' + ln(2, par(X + ' ' + M + ' ' + P)) + ' + ' + Qv + ' 의 그래프와 그 점근선(점선)이 그림과 같다. 그래프가 점 ' + up('A') + ' 를 지날 때, ' + f + '(' + K + ') 의 값은? (단, ' + P + ', ' + Qv + ' 는 상수)', a: String(q + 3), p: { p: p, q: q },
      g: { x: [Math.min(p - 1, -1), p + 6], y: [q - 3, q + 4], c: [{ k: 'log', b: 2, p: p, q: q }], d: [[p, q - 3.3, p, q + 4.3], [p + 4, 0, p + 4, q + 2], [0, q + 2, p + 4, q + 2]], p: [[p + 4, q + 2, 1, 'A', -8, -7]] },
      hint: '점근선이 직선 ' + X + ' = ' + P + ' 야. 세로 점선의 위치에서 ' + P + ' 를 읽고, 점 ' + up('A') + ' 의 좌표를 식에 넣어.',
      sol: ['점근선이 직선 ' + X + ' = ' + sg(p) + ' 이므로 ' + P + ' = ' + sg(p), '그래프가 점 ' + up('A') + '(' + sg(p + 4) + ', ' + sg(q + 2) + ') ' + jo(q + 2, '을', '를') + ' 지나므로 ' + ln(2, 4) + ' + ' + Qv + ' = ' + sg(q + 2) + ' 에서 ' + Qv + ' = ' + sg(q),
        f + '(' + K + ') = ' + ln(2, 8) + pm(q) + ' = ' + sg(q + 3)] };
  });

  // ── 삼각함수 ──
  function trigTicks(b) { return b === 1 ? [[1, PI + '/2'], [2, PI], [3, '3' + PI + '/2'], [4, '2' + PI]] : b === 2 ? [[1, PI + '/4'], [2, PI + '/2'], [4, PI], [6, '3' + PI + '/2'], [8, '2' + PI]] : [[1, PI + '/6'], [3, PI + '/2'], [6, PI], [9, '3' + PI + '/2'], [12, '2' + PI]]; }
  add('A3', 'gamp', 1, function () {
    var a = ri(1, 3), c = pick([-2, -1, 1, 2]), A = v('a'), Cv = v('c');
    return { q: '함수 ' + v('y') + ' = ' + A + ' sin ' + X + ' + ' + Cv + ' 의 그래프가 그림과 같을 때, 양수 ' + A + ' 의 값은? (단, ' + Cv + ' 는 상수)', a: String(a), p: { a: a, c: c },
      g: { x: [0, 4], y: [Math.min(-1, c - a - 1), Math.max(1, c + a + 1)], uy: 24, xt: trigTicks(1), c: [{ k: 'sin', A: a, n: 1, D: c, pd: 2, d: [0, 4] }], d: [[0, c + a, 1, c + a], [0, c - a, 3, c - a]] },
      hint: '최댓값은 ' + A + ' + ' + Cv + ', 최솟값은 ' + M + A + ' + ' + Cv + ' 야. 두 값의 차가 2' + A + '.',
      sol: ['그래프에서 최댓값은 ' + sg(c + a) + ', 최솟값은 ' + sg(c - a) + ' 이다.', '최댓값과 최솟값의 차가 2' + A + ' 이므로 2' + A + ' = ' + sg(c + a) + ' ' + M + ' ' + pn(c - a) + ' = ' + 2 * a, '따라서 ' + A + ' = ' + a] };
  });
  add('A3', 'gsin', 2, function () {
    var a = ri(1, 3), b = pick([1, 2, 2]), c = pick([-1, 0, 1, 2]), cs = R() < .4, fn = cs ? 'cos' : 'sin', A = v('a'), Bv = v('b'), Cv = v('c'), T = b === 1 ? '2' + PI : PI, n = 4 * b;
    var d = cs ? [[0, c - a, 2, c - a], [2, 0, 2, c - a], [4, 0, 4, c + a]] : [[0, c + a, 1, c + a], [1, 0, 1, c + a], [0, c - a, 3, c - a], [3, 0, 3, c - a]];
    return { q: '0 ≤ ' + X + ' ≤ 2' + PI + ' 에서 함수 ' + v('y') + ' = ' + A + ' ' + fn + ' ' + Bv + X + ' + ' + Cv + ' 의 그래프가 그림과 같을 때, 두 양수 ' + A + ', ' + Bv + ' 와 상수 ' + Cv + ' 에 대하여 ' + A + ' + ' + Bv + ' + ' + Cv + ' 의 값은?', a: String(a + b + c), p: { a: a, b: b, c: c, cs: cs },
      g: { x: [0, n], y: [Math.min(-1, c - a - 1), Math.max(1, c + a + 1)], uy: 24, xt: trigTicks(b), c: [{ k: fn, A: a, n: 1, D: c, pd: 2, d: [0, n] }], d: d },
      hint: '최댓값과 최솟값에서 ' + A + ', ' + Cv + ' 를, 같은 모양이 되풀이되는 간격(주기)에서 ' + Bv + ' 를 읽어.',
      sol: ['최댓값이 ' + sg(c + a) + ', 최솟값이 ' + sg(c - a) + ' 이므로 ' + A + ' + ' + Cv + ' = ' + sg(c + a) + ', ' + M + A + ' + ' + Cv + ' = ' + sg(c - a) + ' 에서 ' + A + ' = ' + a + ', ' + Cv + ' = ' + sg(c),
        '주기가 ' + T + ' 이므로 ' + fr('2' + PI, Bv) + ' = ' + T + ' 에서 ' + Bv + ' = ' + b, A + ' + ' + Bv + ' + ' + Cv + ' = ' + sg(a + b + c)] };
  });
  add('A3', 'gsum', 3, function () {
    var b = pick([1, 2, 2, 3]), cs = R() < .4, neg = R() < .4, fn = cs ? 'cos' : 'sin', kv = neg ? -.5 : .5, K = v('k'), n = 4 * b, ans = cs ? 2 * b : neg ? 2 * b + 1 : 2 * b - 1, pts = [], sums = [], j;
    /* 교점의 위치(한 칸 = π/(2b), 곡선은 한 칸에 π/2 씩 나아간다): 한 주기(네 칸) 안의 두 해에 네 칸씩 더한다 */
    var base = cs ? (neg ? [4 / 3, 8 / 3] : [2 / 3, 10 / 3]) : (neg ? [7 / 3, 11 / 3] : [1 / 3, 5 / 3]);
    for (j = 0; j < b; j++) pts.push([base[0] + 4 * j, kv, 1], [base[1] + 4 * j, kv, 1]);
    var ax = function (j2) { return cs ? Q(2 * j2 + 1, b) : Q((neg ? 3 : 1) + 4 * j2, 2 * b); };          /* 대칭축 x = (이 값)π */
    for (j = 0; j < b; j++) sums.push(fq(Q(2 * ax(j).n, ax(j).d)) + PI);
    var eq = fn + ' ' + (b === 1 ? '' : b) + X + ' = ' + K;
    return { q: '그림은 0 ≤ ' + X + ' ≤ 2' + PI + ' 에서 함수 ' + v('y') + ' = ' + fn + ' ' + (b === 1 ? '' : b) + X + ' 의 그래프와 직선 ' + v('y') + ' = ' + K + ' 를 나타낸 것이다. 방정식 ' + eq + ' 의 모든 해의 합이 ' + v('p') + PI + ' 일 때, ' + v('p') + ' 의 값은? (단, ' + (neg ? M + '1 &lt; ' + K + ' &lt; 0' : '0 &lt; ' + K + ' &lt; 1') + ')', a: String(ans), p: { b: b, cs: cs, neg: neg },
      g: { x: [0, n], y: [-1.5, 1.5], uy: 40, grid: 0, xt: trigTicks(b).filter(function (t) { return t[0] % b === 0; }), yt: [[1, '1'], [-1, '−1'], [kv, 'k']], c: [{ k: fn, A: 1, n: 1, pd: 2, d: [0, n] }, { k: 'poly', c: [kv], col: 1, thin: 1 }], p: pts },
      hint: '교점은 ' + 2 * b + '개야. 이웃한 두 교점은 그래프의 봉우리(또는 골짜기)를 지나는 세로선에 대하여 대칭이니까 둘씩 묶어 더해.',
      sol: ['그래프와 직선의 교점이 ' + 2 * b + '개이므로 해는 ' + 2 * b + '개이다.', '해를 작은 것부터 둘씩 묶으면 각 묶음은 직선 ' + X + ' = ' + (function () { var s = []; for (var j3 = 0; j3 < b; j3++) s.push(fq(ax(j3)) + PI); return s.join(', '); })() + ' 에 대하여 대칭이므로 묶음의 합은 ' + (b === 1 ? '' : '차례로 ') + sums.join(', ') + ' 이다.',
        '따라서 모든 해의 합은 ' + ans + PI + ' 이고 ' + v('p') + ' = ' + ans] };
  });

  // ── 함수의 극한 · 연속 ──
  /* 두 곳(a, b)에서 끊어진 그래프: 조각 셋. 값은 정수, 끊어진 곳에서 좌우 극한이 다르다. */
  function brokenGraph(a, b) {
    var x0 = a - 2, x1 = b + 2, rv = function () { return ri(-1, 3); }, L0 = rv(), L1 = rv(), M0, M1 = rv(), R0, R1 = rv();
    do { M0 = rv(); } while (M0 === L1); do { R0 = rv(); } while (R0 === M1);
    var fa = R() < .5 ? L1 : M0, fb = R() < .5 ? M1 : R0;
    return { x0: x0, x1: x1, L0: L0, L1: L1, M0: M0, M1: M1, R0: R0, R1: R1, fa: fa, fb: fb,
      g: { x: [Math.min(x0, -1), Math.max(x1, 1)], y: [-2, 4], c: [{ k: 'seg', p: [x0, L0, a, L1] }, { k: 'seg', p: [a, M0, b, M1] }, { k: 'seg', p: [b, R0, x1, R1] }],
        p: [[x0, L0, 1], [x1, R1, 1], [a, L1, fa === L1 ? 1 : 0], [a, M0, fa === M0 ? 1 : 0], [b, M1, fb === M1 ? 1 : 0], [b, R0, fb === R0 ? 1 : 0]], t: [[x1 - .2, Math.max(R1, R0) + .8, 'y=f(x)', 'e']] } };
  }
  function dom(G2) { return '닫힌구간 [' + sg(G2.x0) + ', ' + G2.x1 + '] 에서 정의된 함수 ' + v('y') + ' = ' + v('f') + '(' + X + ') 의 그래프가 그림과 같다. '; }
  add('C1', 'glim', 1, function () {
    var a = pick([-1, -2]), b = pick([1, 2]), G2 = brokenGraph(a, b), f = v('f') + '(' + X + ')';
    return { q: dom(G2) + lim(X + '→' + sg(a) + '+', f) + ' + ' + lim(X + '→' + b + M, f) + ' 의 값은?', a: String(G2.M0 + G2.M1), p: { a: a, b: b }, g: G2.g,
      hint: X + ' → ' + sg(a) + '+ 는 ' + X + ' = ' + sg(a) + ' 의 오른쪽에서, ' + X + ' → ' + b + M + ' 는 ' + X + ' = ' + b + ' 의 왼쪽에서 다가가는 거야. 점이 채워졌는지는 극한과 상관없어.',
      sol: [X + ' = ' + sg(a) + ' 의 오른쪽에서 그래프를 따라가면 ' + lim(X + '→' + sg(a) + '+', f) + ' = ' + sg(G2.M0), X + ' = ' + b + ' 의 왼쪽에서 그래프를 따라가면 ' + lim(X + '→' + b + M, f) + ' = ' + sg(G2.M1), '따라서 구하는 값은 ' + sg(G2.M0) + ' + ' + pn(G2.M1) + ' = ' + sg(G2.M0 + G2.M1)] };
  });
  add('C1', 'glim2', 2, function () {
    var a = pick([-1, -2]), b = pick([1, 2]), G2 = brokenGraph(a, b), f = v('f') + '(' + X + ')', ans = G2.L1 + G2.fb + G2.R0;
    return { q: dom(G2) + lim(X + '→' + sg(a) + M, f) + ' + ' + v('f') + '(' + b + ') + ' + lim(X + '→' + b + '+', f) + ' 의 값은?', a: String(ans), p: { a: a, b: b }, g: G2.g,
      hint: '극한은 다가가는 쪽의 선을 따라가서 읽고, 함숫값 ' + v('f') + '(' + b + ') ' + jo(b, '은', '는') + ' 채워진 점의 높이로 읽어.',
      sol: [X + ' = ' + sg(a) + ' 의 왼쪽에서 그래프를 따라가면 ' + lim(X + '→' + sg(a) + M, f) + ' = ' + sg(G2.L1), X + ' = ' + b + ' 에서 채워진 점의 높이가 ' + sg(G2.fb) + ' 이므로 ' + v('f') + '(' + b + ') = ' + sg(G2.fb) + ', 오른쪽에서 따라가면 ' + lim(X + '→' + b + '+', f) + ' = ' + sg(G2.R0),
        '따라서 구하는 값은 ' + sg(G2.L1) + ' + ' + pn(G2.fb) + ' + ' + pn(G2.R0) + ' = ' + sg(ans)] };
  });
  add('C2', 'gcont', 3, function () {
    var a = pick([-1, -2]), b = pick([1, 2]), G2 = brokenGraph(a, b), A = v('a'), Bv = v('b'), f = v('f') + '(' + X + ')', s = -(a + b), pr = a * b;
    return { q: dom(G2) + '함수 (' + X + sup(2) + ' + ' + A + X + ' + ' + Bv + ')' + f + ' 가 이 구간에서 연속이 되도록 하는 두 상수 ' + A + ', ' + Bv + ' 에 대하여 ' + A + ' + ' + Bv + ' 의 값은?', a: String(s + pr), p: { a: a, b: b }, g: G2.g,
      hint: f + ' 가 끊어진 곳을 그래프에서 찾아. 그곳에서 이차식의 값이 0 이면 곱은 연속이 돼.',
      sol: [f + ' 는 ' + X + ' = ' + sg(a) + ', ' + X + ' = ' + b + ' 에서만 불연속이고, 두 곳 모두 좌극한과 우극한이 서로 다르다.', '곱이 연속이려면 ' + X + ' = ' + sg(a) + ', ' + X + ' = ' + b + ' 에서 이차식의 값이 0 이어야 하므로 ' + X + sup(2) + ' + ' + A + X + ' + ' + Bv + ' = (' + xm(a) + ')(' + xm(b) + ')',
        '전개하면 ' + poly([pr, s, 1]) + ' 이므로 ' + A + ' = ' + sg(s) + ', ' + Bv + ' = ' + sg(pr) + ' 이고 ' + A + ' + ' + Bv + ' = ' + sg(s + pr)] };
  });
  add('C2', 'gdisc', 2, function () {
    /* 끊어진 곳(a), 선은 이어지는데 점만 다른 높이에 찍힌 곳(b), 꺾이기만 한 곳(c: 연속). 불연속인 곳은 a, b 뿐이다. */
    var o = pick([[-1, 1, 2], [-2, 1, 2], [-2, -1, 1], [-1, 1, -2], [1, 2, -1], [-1, 2, 1], [1, -1, -2], [2, -1, 1]]), a = o[0], b = o[1], c = o[2], x0 = -3, x1 = 3, f = v('f') + '(' + X + ')';
    var left, right, ya, ya2, yb, iso, tries = 0, okc, arr, i;
    var mk = function (xs) { return xs.map(function () { return ri(-1, 3); }); }, asc = function (p, q) { return p - q; };
    do {
      var lx = [x0].concat([b, c].filter(function (x) { return x < a; }).sort(asc), [a]), rx = [a].concat([b, c].filter(function (x) { return x > a; }).sort(asc), [x1]), ly = mk(lx), ry = mk(rx);
      left = []; right = []; lx.forEach(function (x, k) { left.push(x, ly[k]); }); rx.forEach(function (x, k) { right.push(x, ry[k]); });
      ya = ly[ly.length - 1]; ya2 = ry[0]; arr = c < a ? left : right; okc = false;
      for (i = 0; i + 5 < arr.length; i += 2) if (arr[i + 2] === c) okc = Math.abs((arr[i + 3] - arr[i + 1]) / (arr[i + 2] - arr[i]) - (arr[i + 5] - arr[i + 3]) / (arr[i + 4] - arr[i + 2])) >= 1;
      arr = b < a ? left : right; for (i = 0; i < arr.length; i += 2) if (arr[i] === b) yb = arr[i + 1];
    } while ((!okc || ya === ya2) && ++tries < 80);
    do { iso = ri(-1, 3); } while (iso === yb);
    var jl = R() < .5;
    return { q: '닫힌구간 [' + sg(x0) + ', ' + x1 + '] 에서 정의된 함수 ' + v('y') + ' = ' + f + ' 의 그래프가 그림과 같다. 열린구간 (' + sg(x0) + ', ' + x1 + ') 에서 함수 ' + f + ' 가 불연속이 되는 모든 ' + X + ' 의 값의 합은?', a: String(a + b), p: { a: a, b: b, c: c },
      g: { x: [x0, x1], y: [-2, 4], c: [{ k: 'seg', p: left }, { k: 'seg', p: right }], p: [[x0, left[1], 1], [x1, right[right.length - 1], 1], [a, ya, jl ? 1 : 0], [a, ya2, jl ? 0 : 1], [b, yb, 0], [b, iso, 1]] },
      hint: '그래프가 끊어진 곳, 그리고 선은 이어져 보여도 점이 다른 높이에 찍힌 곳을 찾아. 꺾이기만 한 곳은 연속이야.',
      sol: [X + ' = ' + sg(a) + ' 에서는 좌극한 ' + sg(ya) + ' ' + jo(ya, '과', '와') + ' 우극한 ' + sg(ya2) + ' ' + jo(ya2, '이', '가') + ' 서로 달라 극한값이 없으므로 불연속이다.', X + ' = ' + sg(b) + ' 에서는 극한값이 ' + sg(yb) + ' 인데 함숫값이 ' + sg(iso) + ' 이므로 불연속이다.',
        X + ' = ' + sg(c) + ' 에서는 그래프가 꺾일 뿐 이어져 있으므로 연속이다.', '따라서 구하는 합은 ' + sg(a) + ' + ' + pn(b) + ' = ' + sg(a + b)] };
  });

  // ── 미분 ──
  /* [이차항 계수(분자, 분모), 꼭짓점 h, k, 접점 x, 지나는 점 B 의 x] : 접점과 B 가 모두 격자점 */
  var TANG = [[1, 2, 0, 0, 2, 1], [1, 2, 0, -1, 2, 1], [-1, 2, 0, 3, 2, 3], [1, 4, 0, 0, 2, 0], [-1, 4, 0, 3, 2, 4], [1, 2, 1, 0, 3, 2], [-1, 2, 1, 2, -1, 0], [1, 4, -1, 0, 1, 0], [1, 2, -1, -1, 1, 0], [-1, 4, 1, 3, -1, 1]];
  function tangFig() {
    var o = pick(TANG), an = o[0] / o[1], h = o[2], k = o[3], t = o[4], bx = o[5], ft = an * (t - h) * (t - h) + k, s = 2 * an * (t - h), by = ft + s * (bx - t);
    var c = [k + an * h * h, -2 * an * h, an], ys = [ft, by, k, 0], ylo = Math.min.apply(null, ys) - 1, yhi = Math.max.apply(null, ys) + 2, xlo = Math.min(h - 3, bx - 1, -1), xhi = Math.max(h + 3, t + 1, bx + 1, 1);
    return { t: t, ft: ft, s: s, bx: bx, by: by, g: { x: [xlo, xhi], y: [Math.floor(ylo), Math.ceil(yhi)], c: [{ k: 'poly', c: c }, { k: 'poly', c: [ft - s * t, s], col: 1, thin: 1 }], p: [[t, ft, 1, 'A', s > 0 ? 9 : -9, 12], [bx, by, 1, 'B', s > 0 ? 9 : -9, 12]], t: [[bx + (bx > t ? .7 : -.7), by + s * (bx > t ? .7 : -.7) + .25, 'l', bx > t ? 's' : 'e']] } };
  }
  add('C3', 'gtan', 2, function () {
    var T = tangFig(), f = v('f');
    return { q: '그림과 같이 곡선 ' + v('y') + ' = ' + f + '(' + X + ') 위의 점 ' + up('A') + ' 에서의 접선 ' + v('l') + ' 이 점 ' + up('B') + ' 를 지난다. ' + f + "′(" + sg(T.t) + ') 의 값은?', a: String(T.s), p: { t: T.t, s: T.s, bx: T.bx }, g: T.g,
      hint: f + "′(" + sg(T.t) + ') ' + jo(T.t, '은', '는') + ' 점 ' + up('A') + ' 에서의 접선의 기울기야. 두 점 ' + up('A') + ', ' + up('B') + ' 의 좌표를 읽어 기울기를 구해.',
      sol: [f + "′(" + sg(T.t) + ') ' + jo(T.t, '은', '는') + ' ' + X + ' 좌표가 ' + sg(T.t) + ' 인 점 ' + up('A') + ' 에서의 접선 ' + v('l') + ' 의 기울기이다.', '직선 ' + v('l') + ' 이 두 점 ' + up('A') + '(' + sg(T.t) + ', ' + sg(T.ft) + '), ' + up('B') + '(' + sg(T.bx) + ', ' + sg(T.by) + ') ' + jo(T.by, '을', '를') + ' 지나므로 기울기는 ' + fr(sg(T.ft) + ' ' + M + ' ' + pn(T.by), sg(T.t) + ' ' + M + ' ' + pn(T.bx)) + ' = ' + sg(T.s)] };
  });
  add('C3', 'gprod', 3, function () {
    var T; do { T = tangFig(); } while (T.t === 0); var f = v('f'), gg = v('g'), ans = T.ft + T.t * T.s;
    return { q: '그림과 같이 곡선 ' + v('y') + ' = ' + f + '(' + X + ') 위의 점 ' + up('A') + ' 에서의 접선 ' + v('l') + ' 이 점 ' + up('B') + ' 를 지난다. 함수 ' + gg + '(' + X + ') = ' + X + f + '(' + X + ') 에 대하여 ' + gg + "′(" + sg(T.t) + ') 의 값은?', a: String(ans), p: { t: T.t, s: T.s, bx: T.bx }, g: T.g,
      hint: '곱의 미분법으로 ' + gg + "′(" + X + ') = ' + f + '(' + X + ') + ' + X + f + "′(" + X + ') 야. ' + f + '(' + sg(T.t) + ') ' + jo(T.t, '은', '는') + ' 점 ' + up('A') + ' 의 높이, ' + f + "′(" + sg(T.t) + ') ' + jo(T.t, '은', '는') + ' 접선의 기울기.',
      sol: [gg + "′(" + X + ') = ' + f + '(' + X + ') + ' + X + f + "′(" + X + ')', '점 ' + up('A') + '(' + sg(T.t) + ', ' + sg(T.ft) + ') 에서 ' + f + '(' + sg(T.t) + ') = ' + sg(T.ft) + ' 이고, 접선이 점 ' + up('B') + '(' + sg(T.bx) + ', ' + sg(T.by) + ') ' + jo(T.by, '을', '를') + ' 지나므로 ' + f + "′(" + sg(T.t) + ') = ' + fr(sg(T.ft) + ' ' + M + ' ' + pn(T.by), sg(T.t) + ' ' + M + ' ' + pn(T.bx)) + ' = ' + sg(T.s),
        gg + "′(" + sg(T.t) + ') = ' + sg(T.ft) + ' + ' + pn(T.t) + ' × ' + pn(T.s) + ' = ' + sg(ans)] };
  });
  add('C4', 'gder', 2, function () {
    var ty = pick(['q', 'q', 'd', 't']), sgn = pick([1, -1]), f = v('f'), fp = f + "′(" + X + ')', p, q, r, c, ask, ans, sol, deg, g2, mx = 0, xx, xlo, xhi;
    var mul = function (rs) { var cf = [1]; rs.forEach(function (z) { var n = [0].concat(cf); for (var i = 0; i < cf.length; i++) n[i] -= z * cf[i]; cf = n; }); return cf; };
    if (ty === 'q') { p = ri(-2, 0); q = p + pick([2, 3, 4]); c = mul([p, q]); deg = '삼차함수'; var big = pick([true, false]);
      ask = '함수 ' + f + '(' + X + ') 가 ' + (big ? '극대' : '극소') + '가 되는 ' + X + ' 의 값은?'; ans = (sgn > 0) === big ? p : q;
      sol = [fp + ' = 0 인 ' + X + ' 는 ' + sg(p) + ', ' + sg(q) + ' 이다.', X + ' = ' + sg(p) + ' 의 좌우에서 ' + fp + ' 의 부호가 ' + (sgn > 0 ? '양에서 음으로' : '음에서 양으로') + ' 바뀌므로 ' + (sgn > 0 ? '극대' : '극소') + ', ' + X + ' = ' + sg(q) + ' 의 좌우에서 ' + (sgn > 0 ? '음에서 양으로' : '양에서 음으로') + ' 바뀌므로 ' + (sgn > 0 ? '극소' : '극대') + '이다.', '따라서 구하는 값은 ' + sg(ans)]; xlo = p - 1; xhi = q + 1; }
    else if (ty === 'd') { p = ri(-2, 1); q = p + pick([-2, 2, 3]); c = mul([p, q, q]); deg = '사차함수';
      ask = '함수 ' + f + '(' + X + ') 가 극값을 갖는 모든 ' + X + ' 의 값의 합은?'; ans = p;
      sol = [fp + ' = 0 인 ' + X + ' 는 ' + sg(Math.min(p, q)) + ', ' + sg(Math.max(p, q)) + ' 이다.', X + ' = ' + sg(q) + ' 에서는 그래프가 ' + X + ' 축에 닿기만 하여 좌우에서 ' + fp + ' 의 부호가 바뀌지 않으므로 극값을 갖지 않는다.', X + ' = ' + sg(p) + ' 의 좌우에서는 부호가 바뀌므로 극값을 갖는다. 따라서 구하는 합은 ' + sg(p)]; xlo = Math.min(p, q) - 1; xhi = Math.max(p, q) + 1; }
    else { p = ri(-3, -1); q = p + pick([1, 2]); r = q + pick([1, 2]); c = mul([p, q, r]); deg = '사차함수';
      ask = '함수 ' + f + '(' + X + ') 가 극소가 되는 모든 ' + X + ' 의 값의 합은?'; ans = sgn > 0 ? p + r : q;
      sol = [fp + ' = 0 인 ' + X + ' 는 ' + sg(p) + ', ' + sg(q) + ', ' + sg(r) + ' 이다.', fp + ' 의 부호가 음에서 양으로 바뀌는 곳에서 극소이다. 그래프에서 그런 곳은 ' + (sgn > 0 ? X + ' = ' + sg(p) + ', ' + X + ' = ' + sg(r) : X + ' = ' + sg(q)) + ' 이다.', '따라서 구하는 합은 ' + sg(ans)]; xlo = p - 1; xhi = r + 1; }
    for (xx = xlo + .4; xx <= xhi - .4; xx += .05) mx = Math.max(mx, Math.abs(pv(c, xx)));
    c = c.map(function (z) { return Math.round(sgn * z * 2.6 / mx * 1e5) / 1e5; });
    return { q: deg + ' ' + f + '(' + X + ') 의 도함수 ' + v('y') + ' = ' + fp + ' 의 그래프가 그림과 같다. ' + ask, a: String(ans), p: { ty: ty, sgn: sgn, p: p, q: q, r: r || 0 },
      g: { x: [Math.min(xlo, -1), Math.max(xhi, 1)], y: [-4, 4], uy: 20, yt: [], c: [{ k: 'poly', c: c }], t: [[Math.max(xhi, 1) - .1, 3.2, "y=f′(x)", 'e']] },
      hint: fp + ' 의 그래프가 ' + X + ' 축을 뚫고 지나가는 곳에서만 ' + f + '(' + X + ') 의 증가와 감소가 바뀌어. 위에서 아래로 지나가면 극대, 아래에서 위로 지나가면 극소.', sol: sol };
  });
  add('C4', 'groot', 3, function () {
    var o = pick([[1, 1], [1, 1], [3, 2], [1, 2], [-1, 1], [-3, 2], [-1, 2]]), cn = o[0] / o[1], h = ri(-1, 1), d = ri(-1, 1), Mx = d + 2 * Math.abs(cn), mn = d - 2 * Math.abs(cn), two = R() < .4, K = v('k'), f = v('f') + '(' + X + ')';
    var c = [d + cn * (-h * h * h + 3 * h), cn * (3 * h * h - 3), -3 * cn * h, cn], xa = cn > 0 ? h - 1 : h + 1, xb = cn > 0 ? h + 1 : h - 1, ans = two ? 2 * d : Mx - mn - 1;
    return { q: '삼차함수 ' + v('y') + ' = ' + f + ' 의 그래프가 그림과 같고, 함수 ' + f + ' 는 점 ' + up('A') + ' 에서 극대, 점 ' + up('B') + ' 에서 극소이다. ' + (two ? '방정식 ' + f + ' = ' + K + ' 가 서로 다른 두 실근을 갖도록 하는 모든 실수 ' + K + ' 의 값의 합은?' : '방정식 ' + f + ' = ' + K + ' 가 서로 다른 세 실근을 갖도록 하는 정수 ' + K + ' 의 개수는?'), a: String(ans), p: { c: o[0] + '/' + o[1], h: h, d: d, two: two },
      g: { x: [Math.min(h - 3, -1), Math.max(h + 3, 1)], y: [Math.floor(mn) - 1, Math.ceil(Mx) + 1], uy: 22, c: [{ k: 'poly', c: c }], d: [[0, Mx, xa, Mx], [0, mn, xb, mn]], p: [[xa, Mx, 1, 'A', 0, -8], [xb, mn, 1, 'B', 0, 15]] },
      hint: '방정식 ' + f + ' = ' + K + ' 의 실근의 개수는 곡선과 가로선 ' + v('y') + ' = ' + K + ' 가 만나는 점의 개수야. 가로선을 위아래로 움직여 봐.',
      sol: ['그래프에서 극댓값은 ' + sg(Mx) + ', 극솟값은 ' + sg(mn) + ' 이다.', two ? '직선 ' + v('y') + ' = ' + K + ' 가 곡선과 서로 다른 두 점에서 만나는 것은 ' + K + ' 가 극댓값 또는 극솟값과 같을 때이므로 ' + K + ' = ' + sg(Mx) + ' 또는 ' + K + ' = ' + sg(mn) : '직선 ' + v('y') + ' = ' + K + ' 가 곡선과 서로 다른 세 점에서 만나려면 ' + sg(mn) + ' &lt; ' + K + ' &lt; ' + sg(Mx),
        two ? '따라서 구하는 합은 ' + sg(Mx) + ' + ' + pn(mn) + ' = ' + sg(ans) : '따라서 정수 ' + K + ' 의 개수는 ' + ans] };
  });

  // ── 적분 ──
  /* 꺾은선: 처음에는 x축 위, z 에서 0, 그 뒤로는 x축 아래. 꼭짓점은 모두 격자점. [점들, 위 넓이×2, 아래 넓이×2] */
  function humps() {
    var n = pick([4, 5]), z = pick([2, 3]), ys = [], i, up2 = 0, dn2 = 0, pts = [];
    for (i = 0; i <= n; i++) ys.push(i === z ? 0 : i < z ? ri(i === 0 ? 0 : 1, 3) : 0 - ri(i === n && n - z > 1 ? 0 : 1, 2));
    for (i = 0; i < n; i++) { var s = ys[i] + ys[i + 1]; if (i < z) up2 += s; else dn2 -= s; }
    for (i = 0; i <= n; i++) pts.push(i, ys[i]);
    return { n: n, z: z, ys: ys, pts: pts, up2: up2, dn2: dn2 };
  }
  function hq(n2) { return amk(qs(Q(n2, 2))); }
  add('C5', 'gint', 2, function () {
    var Hh = humps(), f = v('f') + '(' + X + ')', ans = qs(Q(Hh.up2 - Hh.dn2, 2));
    return { q: '닫힌구간 [0, ' + Hh.n + '] 에서 정의된 함수 ' + v('y') + ' = ' + f + ' 의 그래프가 그림과 같이 꺾은선일 때, ' + intg(0, Hh.n, f) + ' 의 값은?', a: ans, p: { ys: Hh.ys.join(',') },
      g: { x: [-1, Hh.n + 1], y: [-3, 4], c: [{ k: 'seg', p: Hh.pts }], sh: [{ c: 0, a: 0, b: Hh.n }] },
      hint: '정적분은 ' + X + ' 축 위쪽 부분의 넓이에서 아래쪽 부분의 넓이를 뺀 값이야. 모눈으로 넓이를 세.',
      sol: ['0 ≤ ' + X + ' ≤ ' + Hh.z + ' 에서 그래프와 ' + X + ' 축 사이의 넓이는 ' + hq(Hh.up2) + ', ' + Hh.z + ' ≤ ' + X + ' ≤ ' + Hh.n + ' 에서 그래프와 ' + X + ' 축 사이의 넓이는 ' + hq(Hh.dn2) + ' 이다.', X + ' 축 아래쪽 부분은 정적분의 값이 음수이므로 ' + intg(0, Hh.n, f) + ' = ' + hq(Hh.up2) + ' ' + M + ' ' + hq(Hh.dn2) + ' = ' + amk(ans)] };
  });
  add('C6', 'gvel', 3, function () {
    var Hh = humps(), T = v('t'), dist = R() < .6, ans = qs(Q(dist ? Hh.up2 + Hh.dn2 : Hh.up2 - Hh.dn2, 2));
    return { q: '수직선 위를 움직이는 점 ' + up('P') + ' 의 시각 ' + T + ' (0 ≤ ' + T + ' ≤ ' + Hh.n + ') 에서의 속도 ' + v('v') + '(' + T + ') 의 그래프가 그림과 같이 꺾은선이다. ' + (dist ? '시각 ' + T + ' = 0 에서 ' + T + ' = ' + Hh.n + ' 까지 점 ' + up('P') + ' 가 움직인 거리는?' : '시각 ' + T + ' = 0 에서의 위치가 0 일 때, 시각 ' + T + ' = ' + Hh.n + ' 에서의 점 ' + up('P') + ' 의 위치는?'), a: ans, p: { ys: Hh.ys.join(','), dist: dist },
      g: { x: [-1, Hh.n + 1], y: [-3, 4], xn: 't', yn: 'v(t)', c: [{ k: 'seg', p: Hh.pts }], sh: [{ c: 0, a: 0, b: Hh.n }] },
      hint: dist ? '움직인 거리는 속도 그래프와 ' + T + ' 축 사이의 넓이를 위아래 가리지 않고 모두 더한 값이야.' : '위치의 변화량은 ' + T + ' 축 위쪽 넓이에서 아래쪽 넓이를 뺀 값이야.',
      sol: ['0 ≤ ' + T + ' ≤ ' + Hh.z + ' 에서 그래프와 ' + T + ' 축 사이의 넓이는 ' + hq(Hh.up2) + ', ' + Hh.z + ' ≤ ' + T + ' ≤ ' + Hh.n + ' 에서 그래프와 ' + T + ' 축 사이의 넓이는 ' + hq(Hh.dn2) + ' 이다.',
        dist ? '시각 ' + T + ' = ' + Hh.z + ' 에서 운동 방향이 바뀌므로 움직인 거리는 두 넓이의 합 ' + hq(Hh.up2) + ' + ' + hq(Hh.dn2) + ' = ' + amk(ans) : '위치의 변화량은 ' + hq(Hh.up2) + ' ' + M + ' ' + hq(Hh.dn2) + ' = ' + amk(ans) + ' 이고 처음 위치가 0 이므로 구하는 위치는 ' + amk(ans)] };
  });
  add('C6', 'garea', 3, function () {
    var p = ri(-2, 1), d = pick([2, 3, 4]), q = p + d, f = v('f') + '(' + X + ')', ans = qs(Q(d * d * d, 6)), c = [-p * q, p + q, -1], Fc = [0, Q(-p * q, 1), Q(p + q, 2), Q(-1, 3)], top = d * d / 4;
    return { q: '최고차항의 계수가 ' + M + '1 인 이차함수 ' + v('y') + ' = ' + f + ' 의 그래프가 그림과 같을 때, 색칠한 부분의 넓이는?', a: ans, p: { p: p, q: q },
      g: { x: [Math.min(p - 1, -1), Math.max(q + 1, 1)], y: [-2, Math.ceil(top) + 1], uy: 22, c: [{ k: 'poly', c: c }], sh: [{ c: 0, a: p, b: q }], t: [[q + .9, -1.4, 'y=f(x)', 'e']] },
      hint: '그래프가 ' + X + ' 축과 만나는 두 점의 ' + X + ' 좌표를 읽으면 ' + f + ' 의 식을 세울 수 있어.',
      sol: ['그래프가 ' + X + ' 축과 ' + X + ' = ' + sg(p) + ', ' + X + ' = ' + sg(q) + ' 에서 만나고 최고차항의 계수가 ' + M + '1 이므로 ' + f + ' = ' + M + '(' + xm(p) + ')(' + xm(q) + ') = ' + poly(c), '색칠한 부분의 넓이는 ' + intg(sg(p), sg(q), par(poly(c))) + ' = [' + poly(Fc) + ']<sub>' + sg(p) + '</sub><sup>' + sg(q) + '</sup> = ' + amk(ans)] };
  });

  // ── 확률분포 ──
  add('P5', 'gpdf', 2, function () {
    var tri = R() < .5, o = tri ? pick([[2, 4], [1, 4], [1, 3], [2, 3], [3, 4], [1, 2], [2, 5], [3, 5]]) : pick([[1, 3], [2, 4], [1, 2], [2, 3], [1, 4], [3, 5]]), a = o[0], b = o[1], K = v('k'), big = R() < .5, Xv = v('X');
    var kq = tri ? Q(2, b) : Q(2, a + b), pl = tri ? Q(a, b) : Q(2 * a, a + b), ans = big ? Q(pl.d - pl.n, pl.d) : pl;
    return { q: '0 ≤ ' + Xv + ' ≤ ' + b + ' 인 모든 실수 값을 가지는 연속확률변수 ' + Xv + ' 의 확률밀도함수 ' + v('y') + ' = ' + v('f') + '(' + X + ') 의 그래프가 그림과 같을 때, P(' + (big ? Xv + ' ≥ ' + a : Xv + ' ≤ ' + a) + ') 의 값은? (단, ' + K + ' 는 상수)', a: qs(ans), p: { tri: tri, a: a, b: b, big: big },
      g: { x: [-1, b + 1], y: [0, 1.4], uy: 62, grid: 0, yt: [[1, 'k']], xt: [[a, String(a)], [b, String(b)]], c: [{ k: 'seg', p: tri ? [0, 0, a, 1, b, 0] : [0, 1, a, 1, b, 0] }], d: tri ? [[0, 1, a, 1], [a, 0, a, 1]] : [[a, 0, a, 1]], sh: [{ c: 0, a: big ? a : 0, b: big ? b : a }] },
      hint: '확률밀도함수의 그래프와 ' + X + ' 축 사이의 넓이는 1 이야. 이것으로 ' + K + ' 를 먼저 구하고, 색칠한 부분의 넓이를 구해.',
      sol: [tri ? '그래프와 ' + X + ' 축 사이의 넓이가 1 이므로 ' + fr(1, 2) + ' × ' + b + ' × ' + K + ' = 1 에서 ' + K + ' = ' + fq(kq) : '그래프와 ' + X + ' 축 사이의 넓이가 1 이므로 ' + (a === 1 ? '' : a) + K + ' + ' + fr(1, 2) + ' × ' + (b - a) + ' × ' + K + ' = 1 에서 ' + K + ' = ' + fq(kq),
        'P(' + Xv + ' ≤ ' + a + ') ' + jo(a, '은', '는') + ' 0 ≤ ' + X + ' ≤ ' + a + ' 인 부분의 넓이이므로 ' + (tri ? fr(1, 2) + ' × ' + a + ' × ' + fq(kq) : a + ' × ' + fq(kq)) + ' = ' + fq(pl)].concat(big ? ['P(' + Xv + ' ≥ ' + a + ') = 1 ' + M + ' ' + fq(pl) + ' = ' + fq(ans)] : []) };
  });
  add('P5', 'gnorm', 2, function () {
    var m = pick([10, 20, 30, 50, 60, 100]), d = pick([2, 4, 5, 10]), s = pick([34, 19, 43, 38, 29, 45]), ty = ri(0, 3), Xv = v('X');
    var asks = ['P(' + Xv + ' ≥ ' + (m + d) + ')', 'P(' + Xv + ' ≤ ' + (m - d) + ')', 'P(' + (m - d) + ' ≤ ' + Xv + ' ≤ ' + (m + d) + ')', 'P(' + Xv + ' ≥ ' + (m - d) + ')'][ty], val = [50 - s, 50 - s, 2 * s, 50 + s][ty], dec = function (n) { return String(Math.round(n) / 100); };
    return { q: '정규분포를 따르는 확률변수 ' + Xv + ' 의 확률밀도함수의 그래프가 그림과 같이 점선에 대하여 대칭이고, 색칠한 부분의 넓이가 ' + dec(s) + ' 일 때, ' + asks + ' 의 값은?', a: dec(val), p: { m: m, d: d, s: s, ty: ty },
      g: { x: [-3, 3], y: [0, 1.3], uy: 70, grid: 0, ax: 0, yt: [], xt: [[-1, String(m - d)], [0, String(m)], [1, String(m + d)]], c: [{ k: 'norm', m: 0, s: 1, h: 1 }], d: [[0, 0, 0, 1.15], [1, 0, 1, .607], [-1, 0, -1, .607]], sh: [{ c: 0, a: 0, b: 1 }] },
      hint: '정규분포 곡선은 평균을 지나는 세로선에 대하여 대칭이고, 한쪽 절반의 넓이는 0.5 야.',
      sol: ['그래프가 직선 ' + X + ' = ' + m + ' 에 대하여 대칭이므로 평균은 ' + m + ' 이고 P(' + Xv + ' ≥ ' + m + ') = P(' + Xv + ' ≤ ' + m + ') = 0.5', '색칠한 부분의 넓이에서 P(' + m + ' ≤ ' + Xv + ' ≤ ' + (m + d) + ') = ' + dec(s) + ' 이고, 대칭이므로 P(' + (m - d) + ' ≤ ' + Xv + ' ≤ ' + m + ') = ' + dec(s),
        ['P(' + Xv + ' ≥ ' + (m + d) + ') = 0.5 ' + M + ' ' + dec(s) + ' = ' + dec(val), 'P(' + Xv + ' ≤ ' + (m - d) + ') = 0.5 ' + M + ' ' + dec(s) + ' = ' + dec(val), asks + ' = 2 × ' + dec(s) + ' = ' + dec(val), 'P(' + Xv + ' ≥ ' + (m - d) + ') = ' + dec(s) + ' + 0.5 = ' + dec(val)][ty]] };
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

  // ══════════ 받아치기 카드 ══════════
  // 전투의 「받아치기」와 「러시」에 몰려오는 짧은 식. 한눈에 읽고 몇 초 안에 받아칠 수 있는 크기로만 만든다.
  //   v 치기  : { c?: 조건, q: 식, a: 답, p: 검산용 값, why: 한 줄 까닭, nq?: ' = ?' 를 붙이지 않음 }
  //   c 가르기: { c?, l, r, rel: '<' | '>' | '=', why }     E(표기, 값) 둘을 cmp 에 넣으면 표기와 값이 한자리에서 나온다
  //   s 긋기  : { c?, q, pat: 'UDU', f: 수치 함수, dom: [a, b], why }     그래프가 오르내리는 모양
  // lv 1 = 한 걸음, 2 = 개념 하나, 3 = 함정이나 두 걸음.  (이 구역은 tools/patch_cards.py 가 tools/cards_*.js 로 갈아 끼운다)
  var KC = {}, KCL = [];
  function kc(u, id, k, lv, f) { var g = { u: u, id: u + '-' + id, k: k, lv: lv, f: f }; (KC[u] = KC[u] || []).push(g); KCL.push(g); }
  function E(m, val) { return { m: String(m), v: val }; }
  function cmp(l, r, why, c) { var d = l.v - r.v; return { l: l.m, r: r.m, rel: Math.abs(d) < 1e-9 ? '=' : d < 0 ? '<' : '>', why: why, c: c, x: l.v, y: r.v }; }
  function pwm(b, e) { return b + sup(e); }
  function ang(n, d) { if (n === 0) return '0'; var g = gcd(n, d), s = n < 0 ? M : ''; n = Math.abs(n) / g; d = d / g; var top = (n === 1 ? '' : n) + 'π'; return s + (d === 1 ? top : fr(top, d)); }
  function qpow(r, n) { return Q(Math.pow(r.n, n), Math.pow(r.d, n)); }
  var Yv = v('y'), GT = ' &gt; ', LT = ' &lt; ';

  // ── A1 지수와 로그 ──
  var FRP = [[4, 1, 2, 2], [8, 1, 3, 2], [8, 2, 3, 4], [9, 1, 2, 3], [9, 3, 2, 27], [16, 1, 2, 4], [16, 1, 4, 2], [16, 3, 4, 8], [27, 1, 3, 3], [27, 2, 3, 9], [32, 2, 5, 4], [25, 1, 2, 5], [4, 3, 2, 8], [81, 1, 4, 3], [32, 3, 5, 8]];   // [밑, 분자, 분모, 값]
  var LGR = [[4, 2, 1, 2], [8, 2, 1, 3], [9, 3, 1, 2], [4, 8, 3, 2], [8, 4, 2, 3], [27, 9, 2, 3], [9, 27, 3, 2], [27, 3, 1, 3], [16, 2, 1, 4], [16, 8, 3, 4], [8, 16, 4, 3], [4, 32, 5, 2], [25, 5, 1, 2], [16, 4, 1, 2]];   // [밑, 진수, 분자, 분모]
  kc('A1', 'neg', 'v', 1, function () { var a = ri(2, 5), e = ri(1, a > 3 ? 2 : 3); return { q: pwm(a, M + e), a: qs(Q(1, Math.pow(a, e))), p: { a: a, e: e }, why: pwm(a, M + e) + ' = ' + fr(1, e === 1 ? a : pwm(a, e)) }; });
  kc('A1', 'zero', 'v', 1, function () { var b = pick(['3', '7', '10', par(fr(1, 2)), par(sg(-5)), par(sg(-2))]); return { q: b + sup(0), a: '1', p: {}, why: '0 이 아닌 수의 0 제곱은 1' }; });
  kc('A1', 'frp', 'v', 1, function () { var o = pick(FRP), r = Math.round(Math.pow(o[0], 1 / o[2])); return { q: pwm(o[0], fr(o[1], o[2])), a: String(o[3]), p: { b: o[0], m: o[1], n: o[2] }, why: o[0] + ' = ' + pwm(r, o[2]) + ' 이므로 ' + (o[1] === 1 ? r : pwm(r, o[1]) + ' = ' + o[3]) }; });
  kc('A1', 'inv', 'v', 2, function () { var a = ri(2, 4), e = ri(1, a === 2 ? 4 : 2); return { q: par(fr(1, a)) + sup(M + e), a: String(Math.pow(a, e)), p: { a: a, e: e }, why: par(fr(1, a)) + sup(M + e) + ' = ' + (e === 1 ? a : pwm(a, e)) }; });
  kc('A1', 'mul', 'v', 2, function () {
    var a = pick([2, 3]), s, m, div = R() < .4, n; do { s = ri(0, a === 2 ? 5 : 3); m = ri(-3, 6); n = div ? m - s : s - m; } while (m === 0 || m === 1 || n === 0 || n === 1);
    return { q: pwm(a, sg(m)) + (div ? ' ÷ ' : ' × ') + pwm(a, sg(n)), a: String(Math.pow(a, s)), p: { a: a, m: m, n: n, div: div }, why: '밑이 같으면 지수끼리 ' + (div ? '뺀다' : '더한다') + ': ' + pwm(a, s) + (s < 2 ? ' = ' + Math.pow(a, s) : '') };
  });
  kc('A1', 'log', 'v', 1, function () { var b = pick([2, 2, 3, 5, 10]), e = ri(0, b === 2 ? 5 : b === 3 ? 4 : 3), N = Math.pow(b, e); return { q: ln(b, String(N)), a: String(e), p: { b: b, x: N }, why: e === 0 ? pwm(b, 0) + ' = 1' : e === 1 ? pwm(b, 1) + ' = ' + b : N + ' = ' + pwm(b, e) }; });
  kc('A1', 'logf', 'v', 2, function () { var b = pick([2, 3, 5, 10]), e = ri(1, b === 2 ? 4 : 2), N = Math.pow(b, e); return { q: ln(b, fr(1, N)), a: String(-e), p: { b: b, x: 1 / N }, why: fr(1, N) + ' = ' + pwm(b, M + e) }; });
  kc('A1', 'logr', 'v', 2, function () { var o = pick(LGR); return { q: ln(o[0], String(o[1])), a: qs(Q(o[2], o[3])), p: { b: o[0], x: o[1] }, why: pwm(o[0], fr(o[2], o[3])) + ' = ' + o[1] }; });
  kc('A1', 'lsum', 'v', 2, function () {
    var b = pick([2, 3, 6, 10]), e = pick([1, 2]), N = Math.pow(b, e), ds = [], d, m;
    for (d = 2; d < N; d++) if (N % d === 0 && d * d !== N) ds.push(d);
    if (!ds.length || R() < .45) { m = pick([2, 3, 5]); return { q: ln(b, String(N * m)) + ' ' + M + ' ' + ln(b, String(m)), a: String(e), p: { b: b, x: N * m, y: m, sub: 1 }, why: ln(b, fr(N * m, m)) + ' = ' + ln(b, String(N)) }; }
    d = pick(ds); return { q: ln(b, String(d)) + ' + ' + ln(b, String(N / d)), a: String(e), p: { b: b, x: d, y: N / d, sub: 0 }, why: ln(b, par(d + ' × ' + N / d)) + ' = ' + ln(b, String(N)) };
  });
  kc('A1', 'alog', 'v', 2, function () { var a = pick([2, 3, 5]), N = pick([3, 5, 7, 4, 6].filter(function (x) { return x !== a; })); return { q: a + sup(ln(a, String(N))), a: String(N), p: { a: a, N: N }, why: v('a') + sup(ln(v('a'), v('N'))) + ' = ' + v('N') }; });
  kc('A1', 'chg', 'v', 3, function () { var o = pick([[2, 3, 4, 2], [2, 3, 8, 3], [3, 5, 9, 2], [2, 5, 4, 2], [3, 2, 9, 2], [2, 3, 16, 4], [5, 2, 25, 2], [3, 2, 27, 3], [2, 7, 8, 3]]); return { q: ln(o[0], String(o[1])) + ' × ' + ln(o[1], String(o[2])), a: String(o[3]), p: { a: o[0], b: o[1], c: o[2] }, why: ln(v('a'), v('b')) + ' × ' + ln(v('b'), v('c')) + ' = ' + ln(v('a'), v('c')) }; });
  kc('A1', 'cpw', 'c', 1, function () {
    var a, b, c, d, x, y; do { a = ri(2, 5); b = ri(2, 5); c = ri(2, 6); d = ri(2, 4); x = Math.pow(a, b); y = Math.pow(c, d); } while ((a === c && b === d) || x > 130 || y > 130 || (x === y && R() < .7));
    return cmp(E(pwm(a, b), x), E(pwm(c, d), y), pwm(a, b) + ' = ' + x + ', ' + pwm(c, d) + ' = ' + y);
  });
  kc('A1', 'cng', 'c', 2, function () {
    var a = ri(2, 4), m = ri(1, 3), b, n; do { b = ri(2, 4); n = ri(1, 3); } while (a === b && m === n);
    return cmp(E(pwm(a, M + m), 1 / Math.pow(a, m)), E(pwm(b, M + n), 1 / Math.pow(b, n)), pwm(a, M + m) + ' = ' + fr(1, Math.pow(a, m)) + ', ' + pwm(b, M + n) + ' = ' + fr(1, Math.pow(b, n)));
  });
  kc('A1', 'clg', 'c', 2, function () {
    var L = [[2, 2, 1], [2, 4, 2], [2, 8, 3], [2, 16, 4], [3, 3, 1], [3, 9, 2], [3, 27, 3], [5, 5, 1], [5, 25, 2], [4, 16, 2], [4, 4, 1], [10, 100, 2], [2, 1, 0], [3, 1, 0]], a, b;
    do { a = pick(L); b = pick(L); } while (a[0] === b[0]);
    return cmp(E(ln(a[0], String(a[1])), a[2]), E(ln(b[0], String(b[1])), b[2]), ln(a[0], String(a[1])) + ' = ' + a[2] + ', ' + ln(b[0], String(b[1])) + ' = ' + b[2]);
  });
  kc('A1', 'cl1', 'c', 2, function () {
    var a = ri(2, 5), b; do { b = ri(2, 7); } while (b === a); var x = Math.log(b) / Math.log(a);
    if (R() < .5) return cmp(E(ln(a, String(b)), x), E('1', 1), '진수 ' + b + jo(b, ' 이', ' 가') + ' 밑 ' + a + ' 보다 ' + (b > a ? '크므로 1 보다 크다' : '작으므로 1 보다 작다'));
    return cmp(E(ln(a, String(b)), x), E(ln(b, String(a)), 1 / x), '한쪽은 1 보다 크고 다른 쪽은 1 보다 작다');
  });
  kc('A1', 'cfr', 'c', 3, function () {
    var a, b; do { a = pick(FRP); b = pick(FRP); } while (a[0] === b[0]);
    return cmp(E(pwm(a[0], fr(a[1], a[2])), a[3]), E(pwm(b[0], fr(b[1], b[2])), b[3]), pwm(a[0], fr(a[1], a[2])) + ' = ' + a[3] + ', ' + pwm(b[0], fr(b[1], b[2])) + ' = ' + b[3]);
  });
  kc('A1', 'ceq', 'c', 3, function () {
    var o = pick([[2, 3, 4, 9, 2], [3, 2, 9, 4, 2], [2, 3, 8, 27, 3], [2, 5, 4, 25, 2], [2, 5, 4, 5, 2], [2, 3, 4, 3, 2], [3, 5, 9, 5, 2], [3, 2, 9, 2, 2], [2, 7, 4, 7, 2], [2, 3, 4, 27, 2]]);
    return cmp(E(ln(o[0], String(o[1])), Math.log(o[1]) / Math.log(o[0])), E(ln(o[2], String(o[3])), Math.log(o[3]) / Math.log(o[2])), '밑을 맞추면 ' + ln(o[2], String(o[3])) + ' = ' + fr(1, o[4]) + ln(o[0], String(o[3])));
  });

  // ── A2 지수함수와 로그함수 ──
  var EB = [{ b: 2, m: '2', s: '2' }, { b: 3, m: '3', s: '3' }, { b: .5, m: par(fr(1, 2)), s: fr(1, 2), d: 2 }, { b: 1 / 3, m: par(fr(1, 3)), s: fr(1, 3), d: 3 }];   // 밑: 값, 거듭제곱용 표기, 로그 밑 표기
  var EQN = [[par(fr(1, 2)), .5, '8', 8, Q(-3)], [par(fr(1, 2)), .5, '4', 4, Q(-2)], [par(fr(1, 3)), 1 / 3, '9', 9, Q(-2)], ['3', 3, fr(1, 9), 1 / 9, Q(-2)], ['2', 2, fr(1, 8), 1 / 8, Q(-3)], ['4', 4, '8', 8, Q(3, 2)], ['9', 9, '27', 27, Q(3, 2)], ['8', 8, '4', 4, Q(2, 3)], ['4', 4, '2', 2, Q(1, 2)], ['5', 5, '1', 1, Q(0)], ['27', 27, '9', 9, Q(2, 3)], ['4', 4, fr(1, 2), .5, Q(-1, 2)]];
  kc('A2', 'eq', 'v', 1, function () { var b = pick([2, 3, 5]), e = ri(1, b === 2 ? 5 : b === 3 ? 4 : 3), N = Math.pow(b, e); return { c: pwm(b, X) + ' = ' + N, q: X, a: String(e), p: { b: b, y: N }, why: N + ' = ' + pwm(b, e) }; });
  kc('A2', 'eqn', 'v', 2, function () { var o = pick(EQN); return { c: o[0] + sup(X) + ' = ' + o[2], q: X, a: qs(o[4]), p: { b: o[1], y: o[3] }, why: '양변을 같은 밑의 거듭제곱으로 고친다' }; });
  kc('A2', 'leq', 'v', 1, function () {
    var o = pick([[2, Q(3), Q(8)], [2, Q(4), Q(16)], [3, Q(2), Q(9)], [3, Q(-1), Q(1, 3)], [5, Q(0), Q(1)], [4, Q(1, 2), Q(2)], [2, Q(-2), Q(1, 4)], [10, Q(2), Q(100)], [9, Q(1, 2), Q(3)], [8, Q(1, 3), Q(2)], [5, Q(2), Q(25)], [2, Q(5), Q(32)]]);
    return { c: ln(o[0], X) + ' = ' + fq(o[1]), q: X, a: qs(o[2]), p: { b: o[0], e: o[1].n / o[1].d }, why: X + ' = ' + pwm(o[0], fq(o[1])) };
  });
  kc('A2', 'val', 'v', 1, function () { var b = pick([2, 3]), k = nz(-3, 3), t = ri(0, b === 2 ? 4 : 3); return { c: F_(X) + ' = ' + pwm(b, X) + pm(k), q: F_(t), a: String(Math.pow(b, t) + k), p: { b: b, k: k, t: t }, why: pwm(b, t) + pm(k) }; });
  kc('A2', 'asym', 'v', 2, function () {
    var b = pick([2, 3]), h = nz(-3, 3), k = nz(-4, 4);
    if (R() < .5) return { c: Yv + ' = ' + pwm(b, poly([-h, 1])) + pm(k), q: '점근선: ' + Yv, a: String(k), p: { t: 'e', b: b, h: h, k: k }, why: Yv + ' = ' + pwm(b, X) + ' 의 점근선 ' + Yv + ' = 0 이 ' + Yv + '축 방향으로 ' + sg(k) + ' 만큼 옮겨진다' };
    return { c: Yv + ' = ' + ln(b, par(poly([-h, 1]))) + pm(k), q: '점근선: ' + X, a: String(h), p: { t: 'l', b: b, h: h, k: k }, why: '진수 ' + poly([-h, 1]) + jo(h, ' 이', ' 가') + ' 0 이 되는 ' + X + ' = ' + sg(h) };
  });
  kc('A2', 'mm', 'v', 2, function () {
    var o = pick(EB), big = o.b === 3 || o.d === 3, lo = ri(-2, 0), hi = ri(1, big ? 2 : 3), mx = R() < .5, at = (o.b > 1) === mx ? hi : lo;
    var d = o.d || o.b, e = o.d ? -at : at, val = e >= 0 ? Q(Math.pow(d, e)) : Q(1, Math.pow(d, -e));
    return { c: sg(lo) + ' ≤ ' + X + ' ≤ ' + hi + ', ' + Yv + ' = ' + o.m + sup(X), q: mx ? '최댓값' : '최솟값', a: qs(val), p: { b: o.b, lo: lo, hi: hi, mx: mx }, why: (o.b > 1 ? '증가하는 함수' : '감소하는 함수') + ': ' + X + ' = ' + sg(at) + ' 일 때' };
  });
  kc('A2', 'cex', 'c', 1, function () { var o = pick(EB), p = ri(-3, 4), q; do { q = ri(-3, 4); } while (q === p); return cmp(E(o.m + sup(sg(p)), Math.pow(o.b, p)), E(o.m + sup(sg(q)), Math.pow(o.b, q)), '밑이 ' + (o.b > 1 ? '1 보다 크면 지수가 클수록 크다' : '1 보다 작으면 지수가 클수록 작다')); });
  kc('A2', 'clog', 'c', 1, function () {
    var o = pick(EB), a = ri(2, 7), b; do { b = ri(2, 9); } while (b === a); var f = function (x) { return Math.log(x) / Math.log(o.b); };
    return cmp(E(ln(o.s, String(a)), f(a)), E(ln(o.s, String(b)), f(b)), '밑이 ' + (o.b > 1 ? '1 보다 크면 진수가 클수록 크다' : '1 보다 작으면 진수가 클수록 작다'));
  });
  kc('A2', 'cimp', 'c', 2, function () {
    var o = pick(EB), lg = R() < .5, gt = R() < .5, s = gt ? GT : LT, A = v('a'), Bv = v('b');
    return { c: lg ? ln(o.s, A) + s + ln(o.s, Bv) : o.m + sup(A) + s + o.m + sup(Bv), l: A, r: Bv, rel: gt === (o.b > 1) ? '>' : '<', p: { b: o.b, lg: lg, gt: gt }, why: '밑이 ' + (o.b > 1 ? '1 보다 크면 부등호 방향이 그대로' : '1 보다 작으면 부등호 방향이 바뀐다') };
  });
  kc('A2', 'cbase', 'c', 3, function () {
    var a = pick([2, 3]), b = a + ri(1, 2), xs = pick([[5, '5'], [7, '7'], [.5, fr(1, 2)], [1 / 3, fr(1, 3)], [10, '10']]);
    return cmp(E(ln(a, xs[1]), Math.log(xs[0]) / Math.log(a)), E(ln(b, xs[1]), Math.log(xs[0]) / Math.log(b)), xs[0] > 1 ? '진수가 1 보다 크면 밑이 작을수록 로그값이 크다' : '진수가 1 보다 작으면 둘 다 음수이고 밑이 작을수록 더 작다');
  });
  kc('A2', 'c1', 'c', 2, function () {
    var o = pick(EB), x = pick([[fr(1, 2), .5], [fr(1, 3), 1 / 3], [M + '1', -1], [M + '2', -2], ['0', 0], ['2', 2], [M + fr(1, 2), -.5]]);
    return cmp(E(o.m + sup(x[0]), Math.pow(o.b, x[1])), E('1', 1), x[1] === 0 ? '0 제곱은 1' : '1 = ' + o.m + sup(0) + ' 과 견주면 밑이 ' + (o.b > 1 ? '1 보다 크므로 지수가 클수록 크다' : '1 보다 작으므로 지수가 클수록 작다'));
  });
  kc('A2', 'sh', 's', 1, function () {
    var o = pick(EB);
    if (R() < .5) return { q: Yv + ' = ' + ln(o.s, X), pat: o.b > 1 ? 'U' : 'D', f: function (x) { return Math.log(x) / Math.log(o.b); }, dom: [.1, 8], why: '밑이 ' + (o.b > 1 ? '1 보다 큰 로그함수는 증가' : '1 보다 작은 로그함수는 감소') };
    return { q: Yv + ' = ' + o.m + sup(X), pat: o.b > 1 ? 'U' : 'D', f: function (x) { return Math.pow(o.b, x); }, dom: [-3, 3], why: '밑이 ' + (o.b > 1 ? '1 보다 큰 지수함수는 증가' : '1 보다 작은 지수함수는 감소') };
  });
  var lg2 = function (x) { return Math.log(x) / Math.LN2; };
  var ASH2 = [
    [Yv + ' = ' + pwm(2, M + X), function (x) { return Math.pow(2, -x); }, [-3, 3], 'D', pwm(2, M + X) + ' = ' + par(fr(1, 2)) + sup(X)],
    [Yv + ' = ' + M + pwm(2, X), function (x) { return -Math.pow(2, x); }, [-3, 3], 'D', Yv + ' = ' + pwm(2, X) + ' 을 ' + X + '축에 대하여 뒤집는다'],
    [Yv + ' = ' + M + par(fr(1, 2)) + sup(X), function (x) { return -Math.pow(.5, x); }, [-3, 3], 'U', '감소하는 그래프를 ' + X + '축에 대하여 뒤집으면 증가'],
    [Yv + ' = ' + par(fr(1, 3)) + sup(M + X), function (x) { return Math.pow(3, x); }, [-3, 3], 'U', par(fr(1, 3)) + sup(M + X) + ' = ' + pwm(3, X)],
    [Yv + ' = ' + pwm(3, M + X), function (x) { return Math.pow(3, -x); }, [-3, 3], 'D', pwm(3, M + X) + ' = ' + par(fr(1, 3)) + sup(X)],
    [Yv + ' = ' + ln(2, par(M + X)), function (x) { return lg2(-x); }, [-8, -.1], 'D', Yv + ' = ' + ln(2, X) + ' 를 ' + Yv + '축에 대하여 뒤집는다'],
    [Yv + ' = ' + M + ln(2, X), function (x) { return -lg2(x); }, [.1, 8], 'D', Yv + ' = ' + ln(2, X) + ' 를 ' + X + '축에 대하여 뒤집는다'],
    [Yv + ' = ' + M + ln(fr(1, 2), X), function (x) { return lg2(x); }, [.1, 8], 'U', M + ln(fr(1, 2), X) + ' = ' + ln(2, X)],
    [Yv + ' = ' + ln(fr(1, 2), par(M + X)), function (x) { return -lg2(-x); }, [-8, -.1], 'U', '감소하는 그래프를 ' + Yv + '축에 대하여 뒤집으면 증가']
  ];
  var ASH3 = [
    [Yv + ' = |' + pwm(2, X) + ' ' + M + ' 2|', function (x) { return Math.abs(Math.pow(2, x) - 2); }, [-3, 3], 'DU', X + ' = 1 에서 0 이 되고, 그 왼쪽은 접어 올린 부분'],
    [Yv + ' = |' + ln(2, X) + '|', function (x) { return Math.abs(lg2(x)); }, [.1, 8], 'DU', X + ' = 1 에서 0 이 되고, 그 왼쪽은 접어 올린 부분'],
    [Yv + ' = ' + pwm(2, '|' + X + '|'), function (x) { return Math.pow(2, Math.abs(x)); }, [-3, 3], 'DU', Yv + '축 대칭, ' + X + ' ≥ 0 에서 증가'],
    [Yv + ' = ' + par(fr(1, 2)) + sup('|' + X + '|'), function (x) { return Math.pow(.5, Math.abs(x)); }, [-3, 3], 'UD', Yv + '축 대칭, ' + X + ' ≥ 0 에서 감소'],
    [Yv + ' = |' + par(fr(1, 2)) + sup(X) + ' ' + M + ' 2|', function (x) { return Math.abs(Math.pow(.5, x) - 2); }, [-3, 3], 'DU', X + ' = ' + M + '1 에서 0 이 되고, 그 오른쪽은 접어 올린 부분'],
    [Yv + ' = |' + ln(fr(1, 2), X) + '|', function (x) { return Math.abs(lg2(x)); }, [.1, 8], 'DU', X + ' = 1 에서 0 이 되고, 그 오른쪽은 접어 올린 부분'],
    [Yv + ' = ' + M + '|' + pwm(2, X) + ' ' + M + ' 1|', function (x) { return -Math.abs(Math.pow(2, x) - 1); }, [-3, 1.6], 'UD', X + ' = 0 에서 0 으로 가장 크다']
  ];
  function shl(L) { return function () { var o = pick(L); return { q: o[0], f: o[1], dom: o[2], pat: o[3], why: o[4] }; }; }
  kc('A2', 'sh2', 's', 2, shl(ASH2));
  kc('A2', 'sh3', 's', 3, shl(ASH3));

  // ── A3 삼각함수 ──
  var TRV = [[1, 6], [1, 4], [1, 3], [1, 2], [2, 3], [3, 4], [5, 6], [1, 1], [7, 6], [5, 4], [4, 3], [3, 2], [5, 3], [7, 4], [11, 6], [2, 1]];
  function trn(fn, o) { return Math[fn](o[0] * Math.PI / o[1]); }
  function trv(x) { var s = x < -1e-9 ? M : '', a = Math.abs(x), eq = function (y) { return Math.abs(a - y) < 1e-9; }; return eq(0) ? '0' : eq(1) ? s + '1' : eq(.5) ? s + fr(1, 2) : eq(Math.SQRT1_2) ? s + fr(rt(2), 2) : eq(Math.sqrt(3) / 2) ? s + fr(rt(3), 2) : eq(Math.sqrt(3)) ? s + rt(3) : eq(1 / Math.sqrt(3)) ? s + fr(rt(3), 3) : null; }
  function trq(x) { for (var d = 1; d <= 2; d++) if (Math.abs(x * d - Math.round(x * d)) < 1e-9) return Q(Math.round(x * d) || 0, d); return null; }
  function trE(fn, o) { var x = trn(fn, o); return E(fn + ' ' + ang(o[0], o[1]), Math.abs(x) < 1e-9 ? 0 : x); }
  function quad(o) { var f = o[0] / o[1]; return Math.abs(f * 2 - Math.round(f * 2)) < 1e-9 ? 0 : Math.floor(f * 2) % 4 + 1; }
  function trwhy(fn, o) { var k = quad(o), x = trn(fn, o); return k ? '제' + k + '사분면의 각: ' + fn + ' 의 값은 ' + (x > 0 ? '양수' : '음수') : '단위원 위의 점 (' + trv(trn('cos', o)) + ', ' + trv(trn('sin', o)) + ')'; }
  kc('A3', 'tv', 'v', 1, function () {
    var fn, o, q; do { fn = pick(['sin', 'cos', 'tan']); o = pick(TRV); q = fn === 'tan' && o[1] === 2 ? null : trq(trn(fn, o)); } while (!q);
    return { q: fn + ' ' + ang(o[0], o[1]), a: qs(q), p: { fn: fn, n: o[0], d: o[1] }, why: trwhy(fn, o) };
  });
  kc('A3', 'rad', 'v', 1, function () {
    var o = pick([[1, 6, 30], [1, 4, 45], [1, 3, 60], [1, 2, 90], [2, 3, 120], [3, 4, 135], [5, 6, 150], [1, 1, 180], [3, 2, 270], [2, 1, 360]]);
    if (R() < .5) return { q: ang(o[0], o[1]) + ' = ?°', nq: 1, a: String(o[2]), p: { n: o[0], d: o[1], t: 0 }, why: 'π 는 180°' };
    return { q: o[2] + '° = ?π', nq: 1, a: qs(Q(o[0], o[1])), p: { n: o[0], d: o[1], t: 1 }, why: '180° 는 π' };
  });
  kc('A3', 'per', 'v', 2, function () {
    var fn = pick(['sin', 'cos', 'tan']), o = pick([[1, 1], [2, 1], [3, 1], [4, 1], [1, 2], [1, 3]]), per = qmul(Q(fn === 'tan' ? 1 : 2), Q(o[1], o[0]));
    return { c: Yv + ' = ' + fn + ' ' + (o[1] === 1 ? (o[0] === 1 ? '' : o[0]) + X : fr(X, o[1])), q: '주기 = ?π', nq: 1, a: qs(per), p: { fn: fn, b: o[0] / o[1] }, why: fn + ' ' + v('b') + X + ' 의 주기는 ' + fr((fn === 'tan' ? '' : '2') + 'π', v('b')) };
  });
  kc('A3', 'mx', 'v', 2, function () {
    var a = nz(-4, 4), c = nz(-3, 4), fn = pick(['sin', 'cos']), mx = R() < .5; if (Math.abs(a) === 1) a *= pick([2, 3]);
    return { c: Yv + ' = ' + co(a) + fn + ' ' + X + pm(c), q: mx ? '최댓값' : '최솟값', a: String((mx ? 1 : -1) * Math.abs(a) + c), p: { a: a, c: c, mx: mx }, why: M + '1 ≤ ' + fn + ' ' + X + ' ≤ 1 이므로 ' + (mx ? '' : M) + Math.abs(a) + pm(c) };
  });
  kc('A3', 'id', 'v', 2, function () {
    var o = pick([[3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13], [8, 15, 17]]), q2 = R() < .5, give = pick(['sin', 'cos']), want = give === 'sin' ? 'cos' : 'sin', gv = Q(o[0], o[2]), wv = Q(o[1], o[2]);
    if (q2) { if (give === 'cos') gv = Q(-o[0], o[2]); else wv = Q(-o[1], o[2]); }
    return { c: give + ' θ = ' + fq(gv) + ', ' + (q2 ? fr('π', 2) + LT + 'θ' + LT + 'π' : '0' + LT + 'θ' + LT + fr('π', 2)), q: want + ' θ', a: qs(wv), p: { give: give, gv: gv.n / gv.d, q2: q2 }, why: 'sin' + sup(2) + 'θ + cos' + sup(2) + 'θ = 1, ' + (q2 ? '제2사분면에서 cos 은 음수' : '제1사분면에서는 모두 양수') };
  });
  kc('A3', 'arc', 'v', 1, function () {
    var o = pick([[6, 1, 3], [4, 1, 2], [3, 2, 3], [6, 1, 2], [8, 1, 4], [4, 3, 4], [6, 2, 3], [2, 1, 2], [12, 1, 6], [3, 1, 3]]), r = o[0], th = Q(o[1], o[2]), S = R() < .4, val = S ? qmul(Q(r * r, 2), th) : qmul(Q(r), th);
    return { c: '부채꼴: ' + v('r') + ' = ' + r + ', θ = ' + ang(o[1], o[2]), q: (S ? '넓이' : '호의 길이') + ' = ?π', nq: 1, a: qs(val), p: { r: r, n: o[1], d: o[2], S: S }, why: S ? v('S') + ' = ' + fr(1, 2) + v('r') + sup(2) + 'θ' : v('l') + ' = ' + v('r') + 'θ' };
  });
  kc('A3', 'csc', 'c', 1, function () { var o = pick(TRV), s = trv(trn('sin', o)), c = trv(trn('cos', o)); return cmp(trE('sin', o), trE('cos', o), 'sin ' + ang(o[0], o[1]) + ' = ' + s + ', cos ' + ang(o[0], o[1]) + ' = ' + c); });
  kc('A3', 'c0', 'c', 1, function () { var fn = pick(['sin', 'cos', 'tan']), o; do { o = pick(TRV); } while (fn === 'tan' && o[1] === 2); return cmp(trE(fn, o), E('0', 0), trwhy(fn, o)); });
  kc('A3', 'csym', 'c', 2, function () {
    var fn = pick(['sin', 'cos']), b = pick([[1, 6], [1, 4], [1, 3]]), k = pick([1, 2, 3]), n = b[0], d = b[1], o2 = k === 1 ? [d - n, d] : k === 2 ? [d + n, d] : [2 * d - n, d];
    var w = [fn === 'sin' ? 'sin (π ' + M + ' θ) = sin θ' : 'cos (π ' + M + ' θ) = ' + M + 'cos θ', fn === 'sin' ? 'sin (π + θ) = ' + M + 'sin θ' : 'cos (π + θ) = ' + M + 'cos θ', fn === 'sin' ? 'sin (2π ' + M + ' θ) = ' + M + 'sin θ' : 'cos (2π ' + M + ' θ) = cos θ'][k - 1];
    return cmp(trE(fn, o2), trE(fn, b), w);
  });
  kc('A3', 'cmono', 'c', 3, function () { var fn = pick(['sin', 'cos', 'tan']), a = ri(3, 9), b; do { b = ri(3, 9); } while (b === a); return cmp(trE(fn, [1, a]), trE(fn, [1, b]), '0 과 ' + fr('π', 2) + ' 사이에서 ' + fn + ' 은 ' + (fn === 'cos' ? '감소' : '증가') + '한다'); });
  var PI = Math.PI, D02 = '0 ≤ ' + X + ' ≤ 2π', D01 = '0 ≤ ' + X + ' ≤ π';
  function tsh(c, q, f, dom, pat, why) { return { c: c, q: Yv + ' = ' + q, f: f, dom: dom, pat: pat, why: why }; }
  var TS1 = [
    [D02, 'sin ' + X, Math.sin, [0, 2 * PI], 'UDU', fr('π', 2) + ' 에서 가장 높고 ' + fr('3π', 2) + ' 에서 가장 낮다'],
    [D02, 'cos ' + X, Math.cos, [0, 2 * PI], 'DU', '1 에서 시작해 π 에서 가장 낮다'],
    [D01, 'sin ' + X, Math.sin, [0, PI], 'UD', fr('π', 2) + ' 에서 가장 높다'],
    [D01, 'cos ' + X, Math.cos, [0, PI], 'D', '1 에서 ' + M + '1 까지 내려간다'],
    [M + fr('π', 2) + LT + X + LT + fr('π', 2), 'tan ' + X, Math.tan, [-PI / 2 + .08, PI / 2 - .08], 'U', 'tan 은 한 주기 안에서 늘 증가'],
    [M + fr('π', 2) + ' ≤ ' + X + ' ≤ ' + fr('π', 2), 'sin ' + X, Math.sin, [-PI / 2, PI / 2], 'U', M + '1 에서 1 까지 올라간다'],
    [M + 'π ≤ ' + X + ' ≤ π', 'cos ' + X, Math.cos, [-PI, PI], 'UD', X + ' = 0 에서 가장 높다']
  ];
  var TS2 = [
    [D02, M + 'sin ' + X, function (x) { return -Math.sin(x); }, [0, 2 * PI], 'DUD', 'sin 의 그래프를 ' + X + '축에 대하여 뒤집는다'],
    [D02, M + 'cos ' + X, function (x) { return -Math.cos(x); }, [0, 2 * PI], 'UD', 'cos 의 그래프를 ' + X + '축에 대하여 뒤집는다'],
    [D01, 'sin 2' + X, function (x) { return Math.sin(2 * x); }, [0, PI], 'UDU', '주기가 π 이므로 한 주기가 다 들어간다'],
    [D01, 'cos 2' + X, function (x) { return Math.cos(2 * x); }, [0, PI], 'DU', '주기가 π 이므로 한 주기가 다 들어간다'],
    [D02, 'sin ' + fr(X, 2), function (x) { return Math.sin(x / 2); }, [0, 2 * PI], 'UD', '주기가 4π 이므로 반 주기만 들어간다'],
    [D02, '2sin ' + X + ' + 1', function (x) { return 2 * Math.sin(x) + 1; }, [0, 2 * PI], 'UDU', '위아래로 늘이고 옮겨도 오르내림은 sin 과 같다'],
    [D02, 'cos ' + fr(X, 2), function (x) { return Math.cos(x / 2); }, [0, 2 * PI], 'D', '주기가 4π 이므로 반 주기만 들어간다'],
    [D01, M + 'cos ' + X, function (x) { return -Math.cos(x); }, [0, PI], 'U', M + '1 에서 1 까지 올라간다']
  ];
  var TS3 = [
    [D02, 'sin ' + par(X + ' ' + M + ' ' + fr('π', 2)), function (x) { return Math.sin(x - PI / 2); }, [0, 2 * PI], 'UD', 'sin ' + par(X + ' ' + M + ' ' + fr('π', 2)) + ' = ' + M + 'cos ' + X],
    [D02, 'cos ' + par(X + ' + ' + fr('π', 2)), function (x) { return Math.cos(x + PI / 2); }, [0, 2 * PI], 'DUD', 'cos ' + par(X + ' + ' + fr('π', 2)) + ' = ' + M + 'sin ' + X],
    [D02, '|sin ' + X + '|', function (x) { return Math.abs(Math.sin(x)); }, [0, 2 * PI], 'UDUD', '아래쪽 반을 접어 올리면 봉우리가 둘'],
    [D01, '|cos ' + X + '|', function (x) { return Math.abs(Math.cos(x)); }, [0, PI], 'DU', fr('π', 2) + ' 에서 0, 그 뒤는 접어 올린 부분'],
    [D02, 'cos 2' + X, function (x) { return Math.cos(2 * x); }, [0, 2 * PI], 'DUDU', '주기가 π 이므로 두 주기가 들어간다'],
    [D02, 'sin ' + par(X + ' + ' + fr('π', 2)), function (x) { return Math.sin(x + PI / 2); }, [0, 2 * PI], 'DU', 'sin ' + par(X + ' + ' + fr('π', 2)) + ' = cos ' + X]
  ];
  function tsl(L) { return function () { var o = pick(L); return tsh(o[0], o[1], o[2], o[3], o[4], o[5]); }; }
  kc('A3', 'sh', 's', 1, tsl(TS1));
  kc('A3', 'sh2', 's', 2, tsl(TS2));
  kc('A3', 'sh3', 's', 3, tsl(TS3));

  // ── A4 사인법칙과 코사인법칙 ──
  var TRI = '△ABC: ';
  kc('A4', 'sinR', 'v', 1, function () { var A = pick([30, 90, 150]), r = ri(2, 6), a = A === 90 ? 2 * r : r; return { c: TRI + v('A') + ' = ' + A + '°, ' + v('a') + ' = ' + a, q: '외접원의 반지름', a: String(r), p: { A: A, a: a }, why: fr(v('a'), 'sin ' + v('A')) + ' = 2' + v('R') }; });
  kc('A4', 'sinr', 'v', 2, function () { var o = pick([[6, 2, 3], [4, 2, 4], [6, 3, 2], [8, 2, 4], [10, 2, 5], [12, 3, 4], [6, 4, 2], [9, 2, 3]]); return { c: TRI + v('a') + ' = ' + o[0] + ', sin ' + v('A') + ' = ' + fr(1, o[1]) + ', sin ' + v('B') + ' = ' + fr(1, o[2]), q: v('b'), a: String(o[0] * o[1] / o[2]), p: { a: o[0], sa: 1 / o[1], sb: 1 / o[2] }, why: fr(v('a'), 'sin ' + v('A')) + ' = ' + fr(v('b'), 'sin ' + v('B')) }; });
  kc('A4', 'cos', 'v', 2, function () { var o = pick([[3, 4, 90, 5], [6, 8, 90, 10], [5, 12, 90, 13], [3, 8, 60, 7], [5, 8, 60, 7], [7, 15, 60, 13], [8, 15, 60, 13], [3, 5, 120, 7], [7, 8, 120, 13], [5, 3, 120, 7]]); return { c: TRI + v('b') + ' = ' + o[0] + ', ' + v('c') + ' = ' + o[1] + ', ' + v('A') + ' = ' + o[2] + '°', q: v('a'), a: String(o[3]), p: { b: o[0], c: o[1], A: o[2] }, why: v('a') + sup(2) + ' = ' + v('b') + sup(2) + ' + ' + v('c') + sup(2) + ' ' + M + ' 2' + v('b') + v('c') + ' cos ' + v('A') }; });
  kc('A4', 'cosA', 'v', 2, function () { var o = pick([[7, 5, 3], [7, 8, 3], [13, 7, 8], [5, 3, 4], [7, 8, 5], [13, 15, 7], [13, 15, 8], [4, 5, 6], [6, 5, 4], [2, 3, 4], [7, 3, 5]]), a = o[0], b = o[1], c = o[2]; return { c: TRI + v('a') + ' = ' + a + ', ' + v('b') + ' = ' + b + ', ' + v('c') + ' = ' + c, q: 'cos ' + v('A'), a: qs(Q(b * b + c * c - a * a, 2 * b * c)), p: { a: a, b: b, c: c }, why: 'cos ' + v('A') + ' = ' + fr(v('b') + sup(2) + ' + ' + v('c') + sup(2) + ' ' + M + ' ' + v('a') + sup(2), '2' + v('b') + v('c')) }; });
  kc('A4', 'area', 'v', 1, function () { var A = pick([30, 150, 90, 30]), o = A === 90 ? pick([[3, 4], [5, 4], [6, 3], [2, 7], [8, 5]]) : pick([[4, 3], [4, 5], [6, 4], [8, 3], [2, 6], [8, 5], [6, 6], [4, 7], [2, 2]]); return { c: TRI + v('b') + ' = ' + o[0] + ', ' + v('c') + ' = ' + o[1] + ', ' + v('A') + ' = ' + A + '°', q: '넓이', a: String(A === 90 ? o[0] * o[1] / 2 : o[0] * o[1] / 4), p: { b: o[0], c: o[1], A: A }, why: v('S') + ' = ' + fr(1, 2) + v('b') + v('c') + ' sin ' + v('A') }; });
  kc('A4', 'cobt', 'c', 2, function () { var A = pick([120, 100, 135, 150, 60, 45, 30, 80, 90, 90]); return { c: TRI + v('A') + ' = ' + A + '°', l: v('a') + sup(2), r: v('b') + sup(2) + ' + ' + v('c') + sup(2), rel: A > 90 ? '>' : A < 90 ? '<' : '=', p: { A: A }, why: A === 90 ? '직각이면 피타고라스 정리 그대로' : 'cos ' + v('A') + ' 가 ' + (A > 90 ? '음수' : '양수') + '이므로 ' + M + '2' + v('b') + v('c') + ' cos ' + v('A') + ' 는 ' + (A > 90 ? '양수' : '음수') }; });
  kc('A4', 'cang', 'c', 1, function () { var A, B; do { A = ri(3, 10) * 10; B = ri(3, 10) * 10; } while (A + B >= 170 || (A === B && R() < .75)); return { c: TRI + v('A') + ' = ' + A + '°, ' + v('B') + ' = ' + B + '°', l: v('a'), r: v('b'), rel: A === B ? '=' : A < B ? '<' : '>', p: { A: A, B: B }, why: '큰 각과 마주 보는 변이 더 길다' }; });
  kc('A4', 'csin', 'c', 2, function () { var a = ri(3, 9), b; do { b = ri(3, 9); } while (b === a && R() < .8); return { c: TRI + v('a') + ' = ' + a + ', ' + v('b') + ' = ' + b, l: 'sin ' + v('A'), r: 'sin ' + v('B'), rel: a === b ? '=' : a < b ? '<' : '>', p: { a: a, b: b }, why: v('a') + ' : ' + v('b') + ' = sin ' + v('A') + ' : sin ' + v('B') }; });

  // ── A5 등차수열과 등비수열 ──
  var AN = sb(v('a'), v('n')), SN = sb(v('S'), v('n'));
  function an(i) { return sb(v('a'), i); }
  kc('A5', 'an', 'v', 1, function () { var a = ri(-5, 9), d = nz(-4, 5), n = ri(4, 8); return { c: '등차수열: ' + an(1) + ' = ' + sg(a) + ', 공차 ' + sg(d), q: an(n), a: String(a + (n - 1) * d), p: { a: a, d: d, n: n }, why: AN + ' = ' + an(1) + ' + (' + v('n') + ' ' + M + ' 1)' + v('d') }; });
  kc('A5', 'gn', 'v', 1, function () {
    var o = pick([[1, Q(2)], [3, Q(2)], [2, Q(3)], [1, Q(-2)], [16, Q(1, 2)], [-1, Q(2)], [1, Q(3)], [5, Q(2)], [81, Q(1, 3)], [2, Q(-2)], [32, Q(1, 2)]]), r = o[1], n = ri(3, r.d > 1 || Math.abs(r.n) === 3 ? 4 : 5);
    return { c: '등비수열: ' + an(1) + ' = ' + sg(o[0]) + ', 공비 ' + fq(r), q: an(n), a: qs(qmul(Q(o[0]), qpow(r, n - 1))), p: { a: o[0], r: r.n / r.d, n: n }, why: AN + ' = ' + an(1) + v('r') + sup(v('n') + ' ' + M + ' 1') };
  });
  kc('A5', 'd', 'v', 1, function () { var d = nz(-4, 5), i = ri(1, 3), j = i + ri(2, 4), a = ri(-6, 8), x = a + (i - 1) * d, y = a + (j - 1) * d; return { c: '등차수열: ' + an(i) + ' = ' + sg(x) + ', ' + an(j) + ' = ' + sg(y), q: '공차', a: String(d), p: { i: i, j: j, x: x, y: y }, why: '공차 = ' + fr(an(j) + ' ' + M + ' ' + an(i), j + ' ' + M + ' ' + i) }; });
  kc('A5', 'r', 'v', 2, function () {
    var r = pick([Q(2), Q(3), Q(2), Q(1, 2)]), i = ri(1, 2), m = r.d > 1 ? pick([4, 8, 12, 20]) : pick([1, 2, 3, 5, 6]), y = qmul(Q(m), qpow(r, 2));
    return { c: '등비수열: ' + an(i) + ' = ' + m + ', ' + an(i + 2) + ' = ' + fq(y) + ', 공비는 양수', q: '공비', a: qs(r), p: { x: m, y: y.n / y.d }, why: fr(an(i + 2), an(i)) + ' = ' + v('r') + sup(2) + ' = ' + fq(qpow(r, 2)) };
  });
  kc('A5', 'mid', 'v', 1, function () {
    if (R() < .5) { var a = ri(-6, 8), d = nz(-5, 6); return { c: '등차수열 ' + sg(a) + ', ' + X + ', ' + sg(a + 2 * d), q: X, a: String(a + d), p: { t: 'a', a: a, c: a + 2 * d }, why: '등차중항: ' + X + ' = ' + fr(sg(a) + ' + ' + pn(a + 2 * d), 2) }; }
    var o = pick([[2, 18, 6], [1, 9, 3], [2, 8, 4], [3, 12, 6], [4, 9, 6], [1, 16, 4], [3, 27, 9], [2, 32, 8], [5, 20, 10], [1, 4, 2]]);
    return { c: '등비수열 ' + o[0] + ', ' + X + ', ' + o[1] + ' (' + X + GT + '0)', q: X, a: String(o[2]), p: { t: 'g', a: o[0], c: o[1] }, why: '등비중항: ' + X + sup(2) + ' = ' + o[0] + ' × ' + o[1] };
  });
  kc('A5', 'sum', 'v', 2, function () { var n = pick([5, 6, 8, 10]), a = ri(-3, 6), d = ri(1, 4), l = a + (n - 1) * d; return { c: '등차수열: ' + an(1) + ' = ' + sg(a) + ', ' + an(n) + ' = ' + sg(l), q: sb(v('S'), n), a: String(n * (a + l) / 2), p: { n: n, a: a, l: l }, why: SN + ' = ' + fr(v('n') + '(' + an(1) + ' + ' + AN + ')', 2) }; });
  kc('A5', 'gsum', 'v', 2, function () { var r = pick([2, 2, 3]), n = r === 2 ? ri(4, 6) : 4, val = (Math.pow(r, n) - 1) / (r - 1); return { q: '1 + ' + r + ' + ' + pwm(r, 2) + ' + … + ' + pwm(r, n - 1), a: String(val), p: { r: r, n: n }, why: fr(pwm(r, n) + ' ' + M + ' 1', r + ' ' + M + ' 1') + ' = ' + val }; });
  kc('A5', 'sa', 'v', 2, function () {
    var p = ri(1, 3), q = ri(-3, 4), n = ri(1, 5), S = function (k) { return p * k * k + q * k; };
    return { c: SN + ' = ' + poly([0, q, p], v('n')), q: an(n), a: String(n === 1 ? S(1) : S(n) - S(n - 1)), p: { p: p, q: q, n: n }, why: n === 1 ? an(1) + ' = ' + sb(v('S'), 1) : AN + ' = ' + SN + ' ' + M + ' ' + sb(v('S'), v('n') + ' ' + M + ' 1') };
  });
  kc('A5', 'cd', 'c', 1, function () { var d = nz(-4, 4), i = ri(2, 5), j; do { j = ri(2, 8); } while (j === i); return { c: '등차수열, 공차 ' + sg(d), l: an(i), r: an(j), rel: (j - i) * d > 0 ? '<' : '>', p: { d: d, i: i, j: j }, why: '공차가 ' + (d > 0 ? '양수이면 항이 점점 커진다' : '음수이면 항이 점점 작아진다') }; });
  kc('A5', 'cr', 'c', 2, function () {
    var a = pick([1, 2, -1, -2, 8, -8]), r = pick([Q(2), Q(-2), Q(1, 2), Q(3)]), i = ri(2, 4), f = function (n) { return qmul(Q(a), qpow(r, n - 1)); }, x = f(i), y = f(i + 1);
    return cmp(E(an(i), x.n / x.d), E(an(i + 1), y.n / y.d), an(i) + ' = ' + fq(x) + ', ' + an(i + 1) + ' = ' + fq(y), '등비수열: ' + an(1) + ' = ' + sg(a) + ', 공비 ' + fq(r));
  });
  kc('A5', 'cmid', 'c', 2, function () {
    var a = v('a'), b = v('b'), c = v('c'), t = ri(0, 3), abc = a + ', ' + b + ', ' + c;
    if (t === 0) return { c: abc + ' 가 이 순서로 등차수열', l: '2' + b, r: a + ' + ' + c, rel: '=', p: { t: 0 }, why: '등차중항: 2' + b + ' = ' + a + ' + ' + c };
    if (t === 1) return { c: abc + ' 가 이 순서로 등비수열', l: b + sup(2), r: a + c, rel: '=', p: { t: 1 }, why: '등비중항: ' + b + sup(2) + ' = ' + a + c };
    if (t === 2) return { c: abc + ' 가 등차수열, 공차는 0 이 아님', l: b + sup(2), r: a + c, rel: '>', p: { t: 2 }, why: a + c + ' = (' + b + ' ' + M + ' ' + v('d') + ')(' + b + ' + ' + v('d') + ') = ' + b + sup(2) + ' ' + M + ' ' + v('d') + sup(2) };
    return { c: '양수 ' + abc + ' 가 등비수열, 공비는 1 이 아님', l: '2' + b, r: a + ' + ' + c, rel: '<', p: { t: 3 }, why: '서로 다른 두 양수의 합은 2' + rt(a + c) + ' = 2' + b + ' 보다 크다' };
  });
  kc('A5', 'sh', 's', 2, function () {
    var t = ri(0, 4), n = v('n'), c = n + ' = 1, 2, 3, … 일 때 항의 값', d, a;
    if (t === 0) { d = nz(-4, 4); a = ri(-8, 8); return { c: c, q: AN + ' = ' + poly([a, d], n), pat: d > 0 ? 'U' : 'D', f: function (k) { return d * k + a; }, dom: [1, 9], int: 1, why: '공차 ' + sg(d) + ' 인 등차수열' }; }
    if (t === 1) return { c: c, q: AN + ' = 3·' + pwm(2, n), pat: 'U', f: function (k) { return 3 * Math.pow(2, k); }, dom: [1, 7], int: 1, why: '양수에 2 를 곱해 가면 커진다' };
    if (t === 2) return { c: c, q: AN + ' = 16·' + par(fr(1, 2)) + sup(n), pat: 'D', f: function (k) { return 16 * Math.pow(.5, k); }, dom: [1, 7], int: 1, why: '양수에 ' + fr(1, 2) + ' 을 곱해 가면 작아진다' };
    if (t === 3) return { c: c, q: AN + ' = ' + M + '2·' + pwm(3, n), pat: 'D', f: function (k) { return -2 * Math.pow(3, k); }, dom: [1, 6], int: 1, why: '음수에 3 을 곱해 가면 더 작아진다' };
    return { c: c, q: AN + ' = ' + M + '8·' + par(fr(1, 2)) + sup(n), pat: 'U', f: function (k) { return -8 * Math.pow(.5, k); }, dom: [1, 7], int: 1, why: '음수에 ' + fr(1, 2) + ' 을 곱해 가면 0 에 가까워지며 커진다' };
  });
  kc('A5', 'sh2', 's', 3, function () {
    var p = ri(3, 5), up = R() < .5, n = v('n');
    return { c: n + ' = 1, 2, 3, … 일 때 ' + SN + ' 의 값', q: SN + ' = ' + poly([0, up ? 2 * p : -2 * p, up ? -1 : 1], n), pat: up ? 'UD' : 'DU', f: function (k) { return up ? -k * k + 2 * p * k : k * k - 2 * p * k; }, dom: [1, 2 * p + 1], int: 1, why: n + ' = ' + p + ' 에서 ' + (up ? '가장 크다' : '가장 작다') };
  });

  // ── A6 수열의 합 ──
  var Kv = v('k');
  function SG(lo, hi, body) { return sig(Kv + ' = ' + lo, hi, body); }
  kc('A6', 'sk', 'v', 1, function () { var n = ri(4, 10); return { q: SG(1, n, Kv), a: String(n * (n + 1) / 2), p: { n: n }, why: fr(n + ' × ' + (n + 1), 2) }; });
  kc('A6', 'sc', 'v', 1, function () { var n = ri(4, 12), c = ri(2, 5); return { q: SG(1, n, String(c)), a: String(n * c), p: { n: n, c: c }, why: c + jo(c, '을', '를') + ' ' + n + '번 더한다' }; });
  kc('A6', 'sk2', 'v', 2, function () { var n = ri(3, 6); return { q: SG(1, n, Kv + sup(2)), a: String(n * (n + 1) * (2 * n + 1) / 6), p: { n: n }, why: fr(n + ' × ' + (n + 1) + ' × ' + (2 * n + 1), 6) }; });
  kc('A6', 'sk3', 'v', 2, function () { var n = ri(2, 5), s = n * (n + 1) / 2; return { q: SG(1, n, Kv + sup(3)), a: String(s * s), p: { n: n }, why: par(fr(n + ' × ' + (n + 1), 2)) + sup(2) + ' = ' + pwm(s, 2) }; });
  kc('A6', 'lin', 'v', 2, function () { var n = ri(4, 8), a = ri(1, 3), b = nz(-3, 4); return { q: SG(1, n, par(poly([b, a], Kv))), a: String(a * n * (n + 1) / 2 + b * n), p: { n: n, a: a, b: b }, why: (a === 1 ? '' : a + ' × ') + n * (n + 1) / 2 + ' ' + (b < 0 ? M : '+') + ' ' + Math.abs(b) + ' × ' + n }; });
  kc('A6', 'prop', 'v', 2, function () { var n = pick([5, 10]), A = ri(2, 9), p = ri(1, 3), c = nz(-2, 3); return { c: SG(1, n, sb(v('a'), Kv)) + ' = ' + A, q: SG(1, n, par(co(p) + sb(v('a'), Kv) + pm(c))), a: String(p * A + c * n), p: { n: n, A: A, p: p, c: c }, why: (p === 1 ? '' : p + ' × ') + A + ' ' + (c < 0 ? M : '+') + ' ' + Math.abs(c) + ' × ' + n }; });
  kc('A6', 'tel', 'v', 3, function () { var n = ri(3, 9); return { q: SG(1, n, fr(1, Kv + '(' + Kv + ' + 1)')), a: qs(Q(n, n + 1)), p: { n: n }, why: fr(1, Kv) + ' ' + M + ' ' + fr(1, Kv + ' + 1') + ' 로 쪼개면 1 ' + M + ' ' + fr(1, n + 1) }; });
  kc('A6', 'shift', 'v', 2, function () { var lo = ri(2, 4), hi = lo + ri(3, 5); return { q: SG(lo, hi, Kv), a: String((lo + hi) * (hi - lo + 1) / 2), p: { lo: lo, hi: hi }, why: SG(1, hi, Kv) + ' ' + M + ' ' + SG(1, lo - 1, Kv) }; });
  kc('A6', 'csq', 'c', 2, function () { var n = ri(3, 5), cube = R() < .5, s = n * (n + 1) / 2, x = cube ? s * s : n * (n + 1) * (2 * n + 1) / 6; return cmp(E(SG(1, n, Kv + sup(cube ? 3 : 2)), x), E(par(SG(1, n, Kv)) + sup(2), s * s), cube ? '세제곱의 합은 합의 제곱과 같다' : '제곱의 합은 ' + x + ', 합의 제곱은 ' + s * s); });
  kc('A6', 'cc1', 'c', 2, function () { var n = ri(3, 8), c = ri(1, 3), s = n * (n + 1) / 2; return cmp(E(SG(1, n, par(Kv + ' + ' + c)), s + c * n), E(SG(1, n, Kv) + ' + ' + c, s + c), '괄호 안의 ' + c + jo(c, '은', '는') + ' ' + n + '번 더해진다'); });
  kc('A6', 'c2k', 'c', 1, function () {
    var n = ri(3, 8), c = ri(2, 4), t = ri(0, 2), s = n * (n + 1) / 2;
    if (t === 0) return cmp(E(SG(1, n, c + Kv), c * s), E(c + SG(1, n, Kv), c * s), '상수배는 Σ 밖으로 나온다');
    if (t === 1) return cmp(E(SG(1, n, String(c)), c * n), E(String(c), c), c + jo(c, '을', '를') + ' ' + n + '번 더한 값은 ' + c * n);
    return cmp(E(SG(1, n, Kv), s), E(SG(1, n + 1, Kv), s + n + 1), '오른쪽이 ' + (n + 1) + ' 만큼 더 크다');
  });

  // ── A7 수학적 귀납법 ──
  function REC(a1, rule) { return an(1) + ' = ' + sg(a1) + ', ' + sb(v('a'), v('n') + ' + 1') + ' = ' + rule; }
  kc('A7', 'rec', 'v', 1, function () { var a = ri(-4, 6), d = nz(-3, 4), n = ri(4, 6); return { c: REC(a, AN + pm(d)), q: an(n), a: String(a + (n - 1) * d), p: { a: a, d: d, n: n }, why: '공차 ' + sg(d) + ' 인 등차수열' }; });
  kc('A7', 'recg', 'v', 1, function () { var a = pick([1, 2, 3, -1]), r = pick([2, 3, -2]), n = ri(3, r === 3 ? 4 : 5); return { c: REC(a, sg(r) + AN), q: an(n), a: String(a * Math.pow(r, n - 1)), p: { a: a, r: r, n: n }, why: '공비 ' + sg(r) + ' 인 등비수열' }; });
  kc('A7', 'lin', 'v', 2, function () { var a = ri(1, 3), q, s = [a], i; do { q = nz(-2, 3); } while (q === -a); for (i = 1; i < 4; i++) s.push(2 * s[i - 1] + q); return { c: REC(a, '2' + AN + pm(q)), q: an(4), a: String(s[3]), p: { a: a, q: q }, why: '차례로 ' + s.map(sg).join(', ') }; });
  kc('A7', 'per', 'v', 3, function () {
    var t = ri(0, 2), a = pick([2, 3, 5, -2]), n = ri(9, 20), c = ri(1, 6), x = Q(a), s = [x], i;
    var f = t === 0 ? function (y) { return Q(c * y.d - y.n, y.d); } : t === 1 ? function (y) { return Q(-y.n, y.d); } : function (y) { return Q(y.d, y.n); };
    for (i = 1; i < n; i++) { x = f(x); s.push(x); }
    return { c: REC(a, t === 0 ? c + ' ' + M + ' ' + AN : t === 1 ? M + AN : fr(1, AN)), q: an(n), a: qs(x), p: { t: t, a: a, c: c, n: n }, why: '두 값이 번갈아 나온다: ' + s.slice(0, 4).map(fq).join(', ') + ', …' };
  });
  kc('A7', 'fib', 'v', 2, function () {
    var a = ri(1, 2), b = ri(1, 3), n = ri(5, 6), s = [a, b]; while (s.length < n) s.push(s[s.length - 1] + s[s.length - 2]);
    return { c: an(1) + ' = ' + a + ', ' + an(2) + ' = ' + b + ', ' + sb(v('a'), v('n') + ' + 2') + ' = ' + sb(v('a'), v('n') + ' + 1') + ' + ' + AN, q: an(n), a: String(s[n - 1]), p: { a: a, b: b, n: n }, why: '차례로 ' + s.join(', ') };
  });
  kc('A7', 'fix', 'v', 3, function () { var p = pick([2, 3, -2]), x = ri(1, 4), q = x - p * x, n = pick([10, 20, 50, 100]); return { c: REC(x, sg(p) + AN + pm(q)), q: an(n), a: String(x), p: { x: x, p: p, q: q, n: n }, why: an(2) + ' = ' + an(1) + ' 이므로 모든 항이 ' + x }; });
  kc('A7', 'dn', 'v', 2, function () { var a = ri(1, 4), n = ri(4, 5), s = [a], i; for (i = 1; i < n; i++) s.push(s[i - 1] + i); return { c: REC(a, AN + ' + ' + v('n')), q: an(n), a: String(s[n - 1]), p: { a: a, n: n }, why: '차례로 ' + s.join(', ') }; });
  kc('A7', 'cinc', 'c', 1, function () { var d = nz(-3, 3), i = ri(3, 7); return { c: sb(v('a'), v('n') + ' + 1') + ' = ' + AN + pm(d), l: an(i), r: an(i + 1), rel: d > 0 ? '<' : '>', p: { d: d }, why: '다음 항이 ' + Math.abs(d) + ' 만큼 ' + (d > 0 ? '크다' : '작다') }; });
  kc('A7', 'chalf', 'c', 2, function () {
    var a = pick([8, -8, 4, -4, 16]), t = R() < .5, i = ri(2, 4), f = function (n) { return a * Math.pow(t ? .5 : 2, n - 1); };
    return cmp(E(an(i), f(i)), E(an(i + 1), f(i + 1)), a > 0 ? (t ? '양수가 반씩 줄어든다' : '양수가 두 배씩 커진다') : (t ? '음수가 반이 되면 0 에 가까워지므로 커진다' : '음수가 두 배가 되면 더 작아진다'), REC(a, (t ? fr(1, 2) : '2') + AN));
  });

  // ── C1 함수의 극한 ──
  function LX(a, body) { return lim(X + '→' + a, body); }
  function Fp(a) { return v('f') + '′(' + a + ')'; }
  function Gx(a) { return v('g') + '(' + a + ')'; }
  function pf(c) { return function (x) { return pv(c, x); }; }
  function fac(r, m, x) { x = x || X; return (r === 0 ? x : par(poly([-r, 1], x))) + (m > 1 ? sup(m) : ''); }
  function simp(g, a, b) { var n = 60, h = (b - a) / n, s = g(a) + g(b), i; for (i = 1; i < n; i++) s += g(a + i * h) * (i % 2 ? 4 : 2); return s * h / 3; }
  function pint(c) { var r = [0], k; for (k = 0; k < c.length; k++) r.push(Q(c[k], k + 1)); return r; }
  kc('C1', 'sub', 'v', 1, function () { var c = [ri(-4, 4), ri(-3, 3), pick([0, 1, 1, 2])], a = ri(-2, 3); if (!c[1] && !c[2]) c[1] = 2; return { q: LX(sg(a), par(poly(c))), a: String(pv(c, a)), p: { num: c, den: [1], a: a }, why: '다항함수는 그대로 대입: ' + subx(poly(c), a) }; });
  kc('C1', 'zz', 'v', 2, function () { var r = nz(-4, 4), s = ri(-4, 4), num; if (s === r) s = -r; num = [r * s, -(r + s), 1]; return { q: LX(sg(r), fr(poly(num), poly([-r, 1]))), a: String(r - s), p: { num: num, den: [-r, 1], a: r }, why: '분자를 인수분해해 약분하면 ' + (s ? poly([-s, 1]) : X) + ' 에 대입' }; });
  kc('C1', 'x0', 'v', 1, function () { var a = nz(-4, 5), b = ri(1, 3); return { q: LX('0', fr(poly([0, a, b]), X)), a: String(a), p: { num: [0, a, b], den: [0, 1], a: 0 }, why: X + ' 로 약분하면 ' + poly([a, b]) + ' 에 대입' }; });
  kc('C1', 'inf', 'v', 2, function () {
    var p = nz(-6, 6), q = ri(1, 4), deg = pick([1, 1, 2]), num = [ri(-5, 5)], den = [nz(-5, 5)], i; for (i = 1; i < deg; i++) { num.push(ri(-4, 4)); den.push(ri(-4, 4)); } num.push(p); den.push(q);
    return { q: LX('∞', fr(poly(num), poly(den))), a: qs(Q(p, q)), p: { num: num, den: den, inf: 1 }, why: '분자와 분모의 차수가 같으면 최고차항의 계수의 비' };
  });
  kc('C1', 'inf0', 'v', 2, function () { var num = [ri(-5, 5), nz(-4, 4)], den = [ri(-3, 5), ri(-3, 3), ri(1, 3)]; return { q: LX('∞', fr(poly(num), poly(den))), a: '0', p: { num: num, den: den, inf: 1 }, why: '분모의 차수가 더 크면 0 에 가까워진다' }; });
  kc('C1', 'abs', 'v', 2, function () { var a = ri(-2, 3), plus = R() < .5, w = poly([-a, 1]); return { q: lim(X + '→' + sg(a) + (plus ? '+' : M), fr('|' + w + '|', w)), a: plus ? '1' : '-1', p: { a: a, plus: plus }, why: X + (plus ? GT : LT) + sg(a) + ' 이면 |' + w + '| = ' + (plus ? w : M + par(w)) }; });
  kc('C1', 'prop', 'v', 2, function () {
    var a = ri(-2, 3), L = nz(-3, 4), K = nz(-3, 4), t = ri(0, 2), p = ri(2, 3), fx = F_(X), gx = Gx(X), w = ['합', '곱', '몫'][t];
    return { c: X + ' → ' + sg(a) + ' 일 때 ' + fx + ' → ' + sg(L) + ', ' + gx + ' → ' + sg(K), q: LX(sg(a), t === 0 ? par(p + fx + ' + ' + gx) : t === 1 ? fx + gx : fr(fx, gx)), a: qs(t === 0 ? Q(p * L + K) : t === 1 ? Q(L * K) : Q(L, K)), p: { t: t, L: L, K: K, p: p }, why: '극한값이 있으면 ' + w + '의 극한은 극한의 ' + w };
  });
  kc('C1', 'sq', 'v', 3, function () { var c = ri(1, 3), a = ri(0, 3), b = c * c - a; return { q: LX(String(a), fr(rt(poly([b, 1])) + ' ' + M + ' ' + c, poly([-a, 1]))), a: qs(Q(1, 2 * c)), p: { a: a, b: b, c: c }, why: '분자를 유리화하면 ' + fr(1, rt(poly([b, 1])) + ' + ' + c) }; });
  kc('C1', 'clr', 'c', 2, function () {
    var a = ri(-1, 2), w = poly([-a, 1]), sw = R() < .5, lm = function (s, f) { return lim(X + '→' + sg(a) + s, f); }, f, l, r;
    if (R() < .3) { f = poly([ri(-2, 3), 0, 1]); l = E(lm('+', par(f)), 1); r = E(lm(M, par(f)), 1); return cmp(l, r, '다항함수는 양쪽에서 같은 값에 가까워진다'); }
    f = fr('|' + w + '|', w); l = E(lm('+', f), 1); r = E(lm(M, f), -1);
    return cmp(sw ? r : l, sw ? l : r, '오른쪽에서는 1, 왼쪽에서는 ' + M + '1 에 가까워진다');
  });
  kc('C1', 'cinf', 'c', 2, function () {
    var a = ri(1, 5), b = ri(1, 3), c = ri(1, 5), d = ri(1, 3), f = function (p, q) { return fr(poly([ri(1, 9), p]), poly([ri(1, 9), q])); };
    while (a * d === c * b && R() < .7) c = ri(1, 5);
    return cmp(E(f(a, b), a / b), E(f(c, d), c / d), '최고차항의 계수의 비: ' + fq(Q(a, b)) + ', ' + fq(Q(c, d)), X + ' → ∞ 일 때의 극한값');
  });
  kc('C1', 'cval', 'c', 2, function () {
    var a = ri(1, 3), k = 2 * a + (R() < .35 ? 0 : nz(-2, 2));
    return cmp(E(LX(String(a), F_(X)), 2 * a), E(F_(a), k), '극한값은 ' + 2 * a + ', 함숫값은 ' + k, X + ' ≠ ' + a + ' 일 때 ' + F_(X) + ' = ' + fr(poly([-a * a, 0, 1]), poly([-a, 1])) + ', ' + F_(a) + ' = ' + k);
  });

  // ── C2 함수의 연속 ──
  kc('C2', 'k', 'v', 1, function () { var a = ri(0, 2), m = ri(1, 3), b = nz(-3, 4), k = m * a + b - a; return { c: '연속함수 ' + F_(X) + ' = ' + cases([[X + ' + ' + v('k'), '(' + X + LT + a + ')'], [poly([b, m]), '(' + X + ' ≥ ' + a + ')']]), q: v('k'), a: String(k), p: { a: a, m: m, b: b }, why: X + ' = ' + a + ' 에서 두 식의 값이 같아야 한다' }; });
  kc('C2', 'hole', 'v', 2, function () { var r = nz(-3, 3), s = ri(-3, 3), num; if (s === r) s = -r; num = [r * s, -(r + s), 1]; return { c: '연속함수, ' + X + ' ≠ ' + sg(r) + ' 일 때 ' + F_(X) + ' = ' + fr(poly(num), poly([-r, 1])), q: F_(sg(r)), a: String(r - s), p: { num: num, den: [-r, 1], a: r }, why: '함숫값이 극한값과 같아야 한다' }; });
  kc('C2', 'ivt', 'v', 2, function () {
    var n = ri(3, 4), vals, i, ch; do { vals = []; ch = 0; for (i = 0; i < n; i++) vals.push(ri(1, 4) * (R() < .5 ? 1 : -1)); for (i = 1; i < n; i++) if (vals[i] * vals[i - 1] < 0) ch++; } while (!ch);
    return { c: '연속함수: ' + vals.map(function (y, i) { return F_(i + 1) + ' = ' + sg(y); }).join(', '), q: F_(X) + ' = 0 의 실근은 적어도 ?개', nq: 1, a: String(ch), p: { vals: vals }, why: '함숫값의 부호가 바뀌는 구간마다 적어도 하나' };
  });
  kc('C2', 'mm', 'v', 2, function () {
    var p = ri(0, 2), q = ri(-3, 2), lo = p - ri(1, 2), hi = p + ri(1, 3), mx = R() < .5, c; if (hi - p === p - lo) hi++;
    c = [p * p + q, -2 * p, 1];
    return { c: sg(lo) + ' ≤ ' + X + ' ≤ ' + hi + ', ' + F_(X) + ' = ' + poly(c), q: mx ? '최댓값' : '최솟값', a: String(mx ? Math.max(pv(c, lo), pv(c, hi)) : q), p: { c: c, lo: lo, hi: hi, mx: mx }, why: mx ? '꼭짓점에서 먼 쪽 끝 ' + X + ' = ' + sg(pv(c, lo) > pv(c, hi) ? lo : hi) + ' 에서 가장 크다' : '꼭짓점 ' + X + ' = ' + p + jo(p, ' 이', ' 가') + ' 구간 안에 있다' };
  });
  kc('C2', 'cont', 'v', 2, function () {
    var a = ri(-2, 3), fa = nz(-4, 5), ga = nz(-4, 5), p = ri(2, 3), t = ri(0, 1);
    return { c: v('f') + ', ' + v('g') + ' 는 연속, ' + F_(sg(a)) + ' = ' + sg(fa) + ', ' + Gx(sg(a)) + ' = ' + sg(ga), q: LX(sg(a), t ? F_(X) + Gx(X) : par(F_(X) + ' + ' + p + Gx(X))), a: String(t ? fa * ga : fa + p * ga), p: { fa: fa, ga: ga, p: p, t: t }, why: '연속이면 극한값은 함숫값과 같다' };
  });
  kc('C2', 'disc', 'v', 2, function () {
    var t = ri(0, 2), a = ri(1, 4), b = ri(1, 3), top = poly([ri(1, 3), 1]);
    if (t === 0) return { c: F_(X) + ' = ' + fr(1, poly([-a, 1])), q: '불연속인 ' + X + ' 의 값', a: String(a), p: { den: [-a, 1], one: 1 }, why: '분모가 0 이 되는 곳에서는 정의되지 않는다' };
    if (t === 1) return { c: F_(X) + ' = ' + fr(top, poly([-a * a, 0, 1])), q: '불연속인 ' + X + ' 의 개수', a: '2', p: { den: [-a * a, 0, 1] }, why: '분모가 0 이 되는 ' + X + ' = ' + a + ', ' + M + a };
    return { c: F_(X) + ' = ' + fr(top, poly([b, 0, 1])), q: '불연속인 ' + X + ' 의 개수', a: '0', p: { den: [b, 0, 1] }, why: '분모 ' + poly([b, 0, 1]) + jo(b, ' 은', ' 는') + ' 0 이 되지 않는다' };
  });
  kc('C2', 'clv', 'c', 1, function () {
    var a = ri(0, 3), m = ri(1, 2), b = ri(-2, 3), L = m * a + b, k = R() < .4 ? L : L + nz(-3, 3);
    return cmp(E(LX(String(a), F_(X)), L), E(F_(a), k), k === L ? '극한값과 함숫값이 같다: 연속' : '극한값 ' + sg(L) + ', 함숫값 ' + sg(k) + ': 불연속', F_(X) + ' = ' + cases([[poly([b, m]), '(' + X + ' ≠ ' + a + ')'], [sg(k), '(' + X + ' = ' + a + ')']]));
  });
  kc('C2', 'clr', 'c', 2, function () {
    var a = ri(0, 2), m = nz(-2, 2), b = ri(-3, 3), c = [ri(-3, 3), 0, 1], L = m * a + b, Rr = pv(c, a), sw = R() < .5, lm = function (s) { return lim(X + '→' + a + s, F_(X)); };
    return cmp(sw ? E(lm('+'), Rr) : E(lm(M), L), sw ? E(lm(M), L) : E(lm('+'), Rr), '왼쪽 식에 대입하면 ' + sg(L) + ', 오른쪽 식에 대입하면 ' + sg(Rr), F_(X) + ' = ' + cases([[poly([b, m]), '(' + X + LT + a + ')'], [poly(c), '(' + X + ' ≥ ' + a + ')']]));
  });

  // ── C3 미분계수와 도함수 ──
  kc('C3', 'd', 'v', 1, function () {
    var c = pick([[0, 0, 0, 1], [0, 0, 1], [0, ri(-4, 4), 1], [ri(-3, 3), ri(-3, 3), ri(1, 3)], [0, 0, 0, 2], [ri(1, 5), 0, 0, 1], [ri(2, 9)]]), t = ri(-2, 3);
    return { c: F_(X) + ' = ' + poly(c), q: Fp(sg(t)), a: String(pv(pd(c), t)), p: { c: c, t: t }, why: c.length === 1 ? '상수함수의 도함수는 0' : Fp(X) + ' = ' + poly(pd(c)) };
  });
  kc('C3', 'dp', 'v', 2, function () { var c = [ri(-3, 3), ri(-3, 3), nz(-3, 3), pick([1, 1, -1, 2])], t = ri(-1, 2); return { c: F_(X) + ' = ' + poly(c), q: Fp(sg(t)), a: String(pv(pd(c), t)), p: { c: c, t: t }, why: Fp(X) + ' = ' + poly(pd(c)) }; });
  kc('C3', 'avg', 'v', 1, function () { var c = [0, ri(-3, 3), 1], a = ri(-1, 2), b = a + ri(1, 3); return { c: F_(X) + ' = ' + poly(c), q: X + ' 가 ' + sg(a) + ' 에서 ' + b + ' 까지 변할 때의 평균변화율', a: String((pv(c, b) - pv(c, a)) / (b - a)), p: { c: c, a: a, b: b }, why: fr(F_(b) + ' ' + M + ' ' + F_(sg(a)), b + ' ' + M + ' ' + pn(a)) }; });
  kc('C3', 'lim', 'v', 2, function () {
    var a = ri(1, 3), d = nz(-4, 5), t = ri(0, 2), k = ri(2, 3), h = v('h');
    var num = t === 0 ? F_(a + ' + ' + k + h) + ' ' + M + ' ' + F_(a) : t === 1 ? F_(a + ' + ' + h) + ' ' + M + ' ' + F_(a + ' ' + M + ' ' + h) : F_(a + ' ' + M + ' ' + h) + ' ' + M + ' ' + F_(a);
    return { c: Fp(a) + ' = ' + sg(d), q: lim(h + '→0', fr(num, h)), a: String(t === 0 ? k * d : t === 1 ? 2 * d : -d), p: { d: d, t: t, k: k }, why: t === 0 ? '분모를 ' + k + h + ' 로 맞추면 ' + k + Fp(a) : t === 1 ? '두 조각으로 나누면 ' + Fp(a) + ' + ' + Fp(a) : M + h + ' 로 보면 ' + M + Fp(a) };
  });
  kc('C3', 'prod', 'v', 2, function () { var a = nz(-2, 3), b = nz(-2, 3), t = ri(0, 2); return { c: F_(X) + ' = ' + par(poly([a, 1])) + par(poly([b, 0, 1])), q: Fp(t), a: String((t * t + b) + (t + a) * 2 * t), p: { a: a, b: b, t: t }, why: Fp(X) + ' = ' + par(poly([b, 0, 1])) + ' + ' + par(poly([a, 1])) + '·2' + X }; });
  kc('C3', 'tan', 'v', 2, function () { var c = [ri(-2, 2), ri(-3, 3), 1], t = ri(-1, 2); return { c: '곡선 ' + Yv + ' = ' + poly(c) + ' 위의 점 (' + sg(t) + ', ' + sg(pv(c, t)) + ')', q: '접선의 기울기', a: String(pv(pd(c), t)), p: { c: c, t: t }, why: Yv + '′ = ' + poly(pd(c)) + ' 에 ' + X + ' = ' + sg(t) + ' 대입' }; });
  kc('C3', 'cs', 'c', 1, function () {
    var c = pick([[0, 0, 1], [0, 0, -1], [0, 0, 0, 1], [0, ri(-3, 3), 1], [0, 0, 0, -1], [0, ri(-3, 3), -1]]), a = ri(-2, 1), b, d = pd(c); do { b = ri(-1, 3); } while (b === a);
    return cmp(E(Fp(sg(a)), pv(d, a)), E(Fp(sg(b)), pv(d, b)), Fp(X) + ' = ' + poly(d) + ' 에 대입하면 ' + sg(pv(d, a)) + ', ' + sg(pv(d, b)), F_(X) + ' = ' + poly(c));
  });
  kc('C3', 'cmv', 'c', 3, function () {
    var cub = R() < .5, c = cub ? [0, 0, 0, 1] : [0, ri(-2, 2), 1], a = ri(0, 1), b = a + 2, m = a + 1, avg = (pv(c, b) - pv(c, a)) / (b - a);
    return cmp(E(fr(F_(b) + ' ' + M + ' ' + F_(a), b + ' ' + M + ' ' + a), avg), E(Fp(m), pv(pd(c), m)), cub ? '평균변화율은 ' + avg + ', ' + Fp(m) + ' = ' + pv(pd(c), m) : '이차함수의 평균변화율은 구간 한가운데에서의 미분계수와 같다', F_(X) + ' = ' + poly(c));
  });
  kc('C3', 'csgn', 'c', 2, function () {
    var a = ri(1, 2), c = [0, -3 * a * a, 0, 1], t = pick([0, a, -a, a + 1, -a - 1]), d = pd(c);
    return cmp(E(Fp(sg(t)), pv(d, t)), E('0', 0), Fp(X) + ' = ' + poly(d) + ' 이므로 ' + Fp(sg(t)) + ' = ' + sg(pv(d, t)), F_(X) + ' = ' + poly(c));
  });
  kc('C3', 'sh', 's', 2, function () {
    var c = R() < .4 ? [ri(-3, 3), ri(-4, 4), nz(-2, 2)] : [ri(-2, 2), 0, nz(-3, 3), pick([1, -1])], d = pd(c), lin = d.length === 2;
    return { c: F_(X) + ' = ' + poly(c), q: Yv + ' = ' + Fp(X), pat: lin ? (d[1] > 0 ? 'U' : 'D') : (d[2] > 0 ? 'DU' : 'UD'), f: pf(d), dom: [-4, 4], why: Fp(X) + ' = ' + poly(d) + (lin ? ': 기울기가 ' + (d[1] > 0 ? '양수' : '음수') + '인 직선' : ': ' + (d[2] > 0 ? '아래로' : '위로') + ' 볼록한 포물선') };
  });
  kc('C3', 'sh2', 's', 3, function () {
    var o = pick([[[0, 0, -2, 0, 1], 'UDU', 1.3], [[0, 0, 2, 0, -1], 'DUD', 1.3], [[0, 0, 0, 0, 1], 'U', 2], [[0, 0, 0, 0, -1], 'D', 2], [[1, 0, -8, 0, 1], 'UDU', 2.5], [[0, 0, 2, 0, 1], 'U', 2]]), d = pd(o[0]);
    return { c: F_(X) + ' = ' + poly(o[0]), q: Yv + ' = ' + Fp(X), pat: o[1], f: pf(d), dom: [-o[2], o[2]], why: Fp(X) + ' = ' + poly(d) };
  });

  // ── C4 도함수의 활용 ──
  kc('C4', 'ext', 'v', 2, function () {
    var a = ri(1, 2), k = ri(-3, 3), s = R() < .3 ? -1 : 1, c = [k, -3 * a * a * s, 0, s], mx = R() < .5;
    return { c: F_(X) + ' = ' + poly(c), q: mx ? '극댓값' : '극솟값', a: String((mx ? 1 : -1) * 2 * a * a * a + k), p: { c: c, mx: mx }, why: Fp(X) + ' = ' + poly(pd(c)) + ' = 0 에서 ' + X + ' = ' + M + a + ', ' + a };
  });
  kc('C4', 'min', 'v', 1, function () { var p = ri(-3, 3), q = ri(-4, 4), up = R() < .7, c = up ? [p * p + q, -2 * p, 1] : [-p * p + q, 2 * p, -1]; return { c: F_(X) + ' = ' + poly(c), q: up ? '최솟값' : '최댓값', a: String(q), p: { c: c, up: up }, why: Fp(X) + ' = ' + poly(pd(c)) + ' = 0 에서 ' + X + ' = ' + sg(p) }; });
  kc('C4', 'roots', 'v', 3, function () { var k = ri(-4, 4), c = [k, -3, 0, 1]; return { c: '방정식 ' + poly(c) + ' = 0', q: '서로 다른 실근의 개수', a: String(Math.abs(k) < 2 ? 3 : Math.abs(k) === 2 ? 2 : 1), p: { c: c }, why: '극댓값 ' + sg(k + 2) + ', 극솟값 ' + sg(k - 2) + ' 의 부호를 본다' }; });
  kc('C4', 'inc', 'v', 2, function () {
    var p = ri(-2, 1), w = ri(1, 3) * 2, q = p + w, s = pick([1, -1]), c = [0, 3 * p * q * s, -3 * (p + q) / 2 * s, s];
    return { c: F_(X) + ' = ' + poly(c), q: (s > 0 ? '감소' : '증가') + '하는 구간의 길이', a: String(w), p: { c: c, s: s }, why: Fp(X) + ' = ' + (s > 0 ? '3' : M + '3') + fac(p) + fac(q) };
  });
  kc('C4', 'v', 'v', 1, function () {
    var c = [0, nz(-6, 6), ri(-3, 3), pick([0, 1])], t = ri(1, 3), tv = v('t'), acc, d, dd; if (!c[3] && !c[2]) c[2] = 1;
    acc = c[3] && R() < .4; d = pd(c); dd = pd(d);
    return { c: '위치 ' + X + ' = ' + poly(c, tv), q: tv + ' = ' + t + ' 일 때의 ' + (acc ? '가속도' : '속도'), a: String(acc ? pv(dd, t) : pv(d, t)), p: { c: c, t: t, acc: !!acc }, why: acc ? '위치를 두 번 미분하면 ' + poly(dd, tv) : '위치를 미분하면 ' + poly(d, tv) };
  });
  kc('C4', 'turn', 'v', 2, function () { var p = ri(1, 4), s = pick([1, -1]), tv = v('t'), c = [0, -2 * p * s, s]; return { c: '위치 ' + X + ' = ' + poly(c, tv) + ' (' + tv + ' ≥ 0)', q: '운동 방향이 바뀌는 시각', a: String(p), p: { c: c }, why: '속도 ' + poly(pd(c), tv) + ' 의 부호가 바뀌는 때' }; });
  kc('C4', 'tl', 'v', 2, function () { var t = pick([1, -1, 2]), c = pick([[0, 0, 1], [0, 0, 0, 1], [1, 0, 1], [0, -1, 0, 1]]), m = pv(pd(c), t), y0 = pv(c, t); return { c: '곡선 ' + Yv + ' = ' + poly(c) + ' 위의 점 (' + sg(t) + ', ' + sg(y0) + ') 에서의 접선', q: Yv + '절편', a: String(y0 - m * t), p: { c: c, t: t }, why: '접선: ' + Yv + ' = ' + sg(m) + par(poly([-t, 1])) + pm(y0) }; });
  kc('C4', 'cf', 'c', 2, function () {
    var c = [0, -3, 0, 1], xs = [-2, -1, 0, 1, 2], p = pick(xs), q; do { q = pick(xs); } while (q === p);
    return cmp(E(F_(sg(p)), pv(c, p)), E(F_(sg(q)), pv(c, q)), F_(sg(p)) + ' = ' + sg(pv(c, p)) + ', ' + F_(sg(q)) + ' = ' + sg(pv(c, q)), F_(X) + ' = ' + poly(c));
  });
  kc('C4', 'cmono', 'c', 2, function () { var inc = R() < .5, a = ri(-2, 2), b; do { b = ri(-2, 4); } while (b === a); return { c: '모든 실수 ' + X + ' 에서 ' + Fp(X) + (inc ? GT : LT) + '0', l: F_(sg(a)), r: F_(sg(b)), rel: (a < b) === inc ? '<' : '>', p: { inc: inc, a: a, b: b }, why: (inc ? '증가' : '감소') + '하는 함수: ' + X + ' 가 클수록 함숫값이 ' + (inc ? '크다' : '작다') }; });
  kc('C4', 'cdf', 'c', 3, function () {
    var p = ri(0, 2), q = p + ri(1, 3), s = pick([1, -1]), o = pick([[p, q], [p - 1, p], [q, q + 1], [q, p]]), m = (o[0] + o[1]) / 2, dec = s * (m - p) * (m - q) < 0, lo = Math.min(o[0], o[1]), hi = Math.max(o[0], o[1]);
    return { c: Fp(X) + ' = ' + (s < 0 ? M : '') + fac(p) + fac(q), l: F_(sg(o[0])), r: F_(sg(o[1])), rel: (o[0] < o[1]) !== dec ? '<' : '>', p: { p: p, q: q, s: s, a: o[0], b: o[1] }, why: sg(lo) + LT + X + LT + hi + ' 에서 ' + Fp(X) + ' 는 ' + (dec ? '음수: 감소' : '양수: 증가') };
  });
  kc('C4', 'sh', 's', 1, function () { var p = ri(-2, 2), up = R() < .5, c = up ? [ri(-3, 3), -2 * p, 1] : [ri(-3, 3), 2 * p, -1]; return { q: Yv + ' = ' + poly(c), pat: up ? 'DU' : 'UD', f: pf(c), dom: [p - 4, p + 4], why: (up ? '아래로' : '위로') + ' 볼록한 포물선, 꼭짓점은 ' + X + ' = ' + sg(p) }; });
  kc('C4', 'sh3', 's', 2, function () {
    var t = ri(0, 4), s = pick([1, -1]), a = ri(1, 2), c;
    if (t < 2) { c = [ri(-2, 2), -3 * a * a * s, 0, s]; return { q: Yv + ' = ' + poly(c), pat: s > 0 ? 'UDU' : 'DUD', f: pf(c), dom: [-2.3 * a, 2.3 * a], why: Yv + '′ = ' + poly(pd(c)) + ': ' + X + ' = ' + M + a + ', ' + a + ' 에서 방향이 바뀐다' }; }
    if (t === 2) { c = [ri(-2, 2), 0, -3 * s, s]; return { q: Yv + ' = ' + poly(c), pat: s > 0 ? 'UDU' : 'DUD', f: pf(c), dom: [-1.2, 3.2], why: Yv + '′ = ' + poly(pd(c)) + ': ' + X + ' = 0, 2 에서 방향이 바뀐다' }; }
    if (t === 3) { c = [ri(-2, 2), ri(1, 4) * s, 0, s]; return { q: Yv + ' = ' + poly(c), pat: s > 0 ? 'U' : 'D', f: pf(c), dom: [-3, 3], why: Yv + '′ = ' + poly(pd(c)) + ' 의 부호가 바뀌지 않는다' }; }
    c = [ri(-2, 2), 0, 0, s]; return { q: Yv + ' = ' + poly(c), pat: s > 0 ? 'U' : 'D', f: pf(c), dom: [-3, 3], why: Yv + '′ = ' + poly(pd(c)) + ' 는 ' + X + ' = 0 에서 0 이지만 부호는 바뀌지 않는다' };
  });
  kc('C4', 'sh4', 's', 3, function () {
    var o = pick([[[0, 0, -2, 0, 1], 'DUDU', [-1.6, 1.6]], [[0, 0, 2, 0, -1], 'UDUD', [-1.6, 1.6]], [[0, 0, 0, -4, 1], 'DU', [-2, 5]], [[0, 0, 0, 0, 1], 'DU', [-2, 2]], [[0, 0, 1, 0, 1], 'DU', [-2, 2]], [[0, 0, 0, 4, -1], 'UD', [-2, 5]], [[3, 0, -8, 0, 1], 'DUDU', [-3, 3]]]), c = o[0];
    return { q: Yv + ' = ' + poly(c), pat: o[1], f: pf(c), dom: o[2], why: Yv + '′ = ' + poly(pd(c)) + ' 의 부호가 바뀌는 곳만 센다' };
  });
  // 도함수가 인수분해된 꼴로 주어짐: [부호, [[근, 중복도], …], 모양, 구간]
  var DFS = [[1, [[1, 1], [3, 1]], 'UDU', [-1, 5]], [-1, [[-1, 1], [2, 1]], 'DUD', [-3, 4]], [1, [[1, 2]], 'U', [-2, 4]], [-1, [[0, 2]], 'D', [-3, 3]], [1, [[0, 1], [2, 1]], 'UDU', [-2, 4]], [-1, [[1, 1], [2, 1]], 'DUD', [-1, 4]], [1, [[-2, 1], [1, 1]], 'UDU', [-4, 3]]];
  var DFS3 = [[1, [[0, 2], [2, 1]], 'DU', [-2, 4]], [1, [[0, 1], [1, 1], [2, 1]], 'DUDU', [-1, 3]], [1, [[1, 2], [3, 1]], 'DU', [-1, 5]], [-1, [[0, 1], [2, 2]], 'UD', [-2, 4]], [1, [[-1, 1], [1, 2]], 'DU', [-3, 3]], [-1, [[-1, 1], [0, 1], [1, 1]], 'UDUD', [-2, 2]]];
  function dfm(o, x) { return (o[0] < 0 ? M : '') + o[1].map(function (f) { return fac(f[0], f[1], x); }).join(''); }
  function dfn(o) { return function (x) { var y = o[0]; o[1].forEach(function (f) { y *= Math.pow(x - f[0], f[1]); }); return y; }; }
  function dfdom(o) { var r = o[1].filter(function (f) { return f[1] % 2; }).map(function (f) { return f[0]; }).sort(function (a, b) { return a - b; }), w; if (r.length < 2) return o[3]; w = .6 * (r[1] - r[0]) * (r.length > 2 ? .8 : 1); return [r[0] - w, r[r.length - 1] + w]; }
  function dsh(L) { return function () { var o = pick(L), g = dfn(o), dm = dfdom(o), a = dm[0]; return { c: Fp(X) + ' = ' + dfm(o), q: Yv + ' = ' + F_(X), pat: o[2], f: function (x) { return simp(g, a, x); }, dom: dm, why: Fp(X) + ' 의 부호가 바뀌는 곳에서만 방향이 바뀐다' }; }; }
  kc('C4', 'shd', 's', 2, dsh(DFS));
  kc('C4', 'shd3', 's', 3, dsh(DFS3));

  // ── C5 부정적분과 정적분 ──
  function IN(a, b, body) { return intg(a, b, body); }
  kc('C5', 'int', 'v', 1, function () { var n = ri(1, 3), m = ri(1, 2), b = ri(1, n === 1 ? 3 : 2), c = [], i; for (i = 0; i < n; i++) c.push(0); c.push((n + 1) * m); return { q: IN(0, b, poly(c)), a: String(m * Math.pow(b, n + 1)), p: { c: c, a: 0, b: b }, why: ev(poly(pint(c)), 0, b) }; });
  kc('C5', 'const', 'v', 1, function () { var a = ri(-2, 2), b = a + ri(2, 4), k = ri(2, 5); return { q: IN(sg(a), b, String(k)), a: String(k * (b - a)), p: { c: [k], a: a, b: b }, why: '높이 ' + k + ', 폭 ' + (b - a) + ' 인 직사각형' }; });
  kc('C5', 'lin', 'v', 2, function () { var a = ri(-1, 1), b = a + ri(1, 3), k = ri(-3, 4), c = [k, 2]; return { q: IN(sg(a), b, k ? par(poly(c)) : poly(c)), a: String(b * b - a * a + k * (b - a)), p: { c: c, a: a, b: b }, why: ev(poly([0, k, 1]), sg(a), b) }; });
  kc('C5', 'odd', 'v', 2, function () { var a = ri(1, 2), c = [ri(0, 2), nz(-4, 4), 3, pick([0, 1, 4])]; return { q: IN(M + a, a, par(poly(c))), a: String(2 * (a * a * a + c[0] * a)), p: { c: c, a: -a, b: a }, why: '홀수 차수의 항은 사라지고, 나머지는 0 부터 ' + a + ' 까지 적분한 값의 2배' }; });
  kc('C5', 'zero', 'v', 1, function () { var a = ri(-2, 4), c = [ri(1, 4), ri(-3, 3), 1]; return { q: IN(sg(a), sg(a), par(poly(c))), a: '0', p: { c: c, a: a, b: a }, why: '위끝과 아래끝이 같으면 0' }; });
  kc('C5', 'rev', 'v', 2, function () {
    var t = ri(0, 2), a = ri(0, 2), b = a + ri(1, 3), c2 = b + ri(1, 3), A = nz(-5, 6), Bv = nz(-5, 6), fx = F_(X);
    if (t === 0) return { c: IN(a, b, fx) + ' = ' + sg(A), q: IN(b, a, fx), a: String(-A), p: { t: 0, A: A }, why: '위끝과 아래끝을 바꾸면 부호가 바뀐다' };
    if (t === 1) return { c: IN(a, b, fx) + ' = ' + sg(A) + ', ' + IN(b, c2, fx) + ' = ' + sg(Bv), q: IN(a, c2, fx), a: String(A + Bv), p: { t: 1, A: A, B: Bv }, why: '구간을 이어 붙이면 더한다' };
    return { c: IN(a, c2, fx) + ' = ' + sg(A) + ', ' + IN(a, b, fx) + ' = ' + sg(Bv), q: IN(b, c2, fx), a: String(A - Bv), p: { t: 2, A: A, B: Bv }, why: '전체에서 앞 구간을 뺀다' };
  });
  kc('C5', 'ftc', 'v', 2, function () {
    var a = ri(0, 2), c = [ri(-2, 3), ri(-2, 2), 1], t = ri(-1, 3), tv = v('t'), z = R() < .3, Fv = v('F');
    return { c: Fv + '(' + X + ') = ' + intg(a, X, par(poly(c, tv)), 'd' + tv), q: z ? Fv + '(' + a + ')' : Fv + '′(' + sg(t) + ')', a: String(z ? 0 : pv(c, t)), p: { c: c, a: a, t: t, z: z }, why: z ? '위끝과 아래끝이 같으면 0' : Fv + '′(' + X + ') = ' + poly(c) };
  });
  kc('C5', 'anti', 'v', 2, function () { var k = ri(-3, 4), m = ri(1, 3), b = ri(-3, 3), t = ri(1, 2); return { c: Fp(X) + ' = ' + poly([b, 2 * m]) + ', ' + F_(0) + ' = ' + sg(k), q: F_(t), a: String(m * t * t + b * t + k), p: { m: m, b: b, k: k, t: t }, why: F_(X) + ' = ' + poly([k, b, m]) }; });
  kc('C5', 'frac', 'v', 2, function () {
    var o = pick([[2, 0, 1], [2, 0, 2], [2, -1, 1], [2, 1, 2], [2, 0, 3], [3, 0, 1], [3, 0, 2], [3, 1, 2], [3, -1, 1]]), n = o[0], a = o[1], b = o[2], c = [], i; for (i = 0; i < n; i++) c.push(0); c.push(1);
    return { q: IN(sg(a), b, poly(c)), a: qs(Q(Math.pow(b, n + 1) - Math.pow(a, n + 1), n + 1)), p: { c: c, a: a, b: b }, why: ev(fr(X + sup(n + 1), n + 1), sg(a), b) };
  });
  kc('C5', 'cx', 'c', 2, function () {
    var o = pick([[0, 1], [1, 2], [0, 1], [2, 3]]), m = ri(1, 2), sw = R() < .5, I = function (k) { return (Math.pow(o[1], k + 1) - Math.pow(o[0], k + 1)) / (k + 1); }, pw = function (k) { return k === 1 ? X : X + sup(k); };
    var l = E(IN(o[0], o[1], pw(m)), I(m)), r = E(IN(o[0], o[1], pw(m + 1)), I(m + 1));
    return cmp(sw ? r : l, sw ? l : r, o[1] <= 1 ? '0 과 1 사이에서는 차수가 높을수록 함숫값이 작다' : '1 보다 큰 곳에서는 차수가 높을수록 함숫값이 크다');
  });
  kc('C5', 'codd', 'c', 2, function () {
    var a = ri(1, 3), t = ri(0, 3), e = 2 * a * a * a / 3;
    if (t === 0) return cmp(E(IN(M + a, a, X + sup(3)), 0), E('0', 0), '원점에 대하여 대칭인 그래프: 양쪽이 서로 지워진다');
    if (t === 1) return cmp(E(IN(M + a, a, X + sup(2)), e), E('0', 0), X + sup(2) + ' ≥ 0 이므로 적분값은 양수');
    if (t === 2) return cmp(E(IN(M + a, 0, X), -a * a / 2), E('0', 0), '이 구간에서 ' + X + ' ≤ 0 이므로 적분값은 음수');
    return cmp(E(IN(M + a, a, X + sup(2)), e), E('2' + IN(0, a, X + sup(2)), e), Yv + '축에 대하여 대칭인 그래프: 한쪽의 2배');
  });
  kc('C5', 'crev', 'c', 1, function () { var A = nz(-5, 5), a = ri(0, 1), b = a + ri(1, 3), fx = F_(X); return cmp(E(IN(b, a, fx), -A), E('0', 0), '위끝과 아래끝을 바꾸면 ' + sg(-A), IN(a, b, fx) + ' = ' + sg(A)); });
  var IFS = [[1, [[2, 1]], 'DU', [-1, 5]], [-1, [[2, 1]], 'UD', [-1, 5]], [1, [[1, 1], [3, 1]], 'UDU', [-1, 5]], [1, [[0, 2]], 'U', [-3, 3]], [-1, [[-1, 1], [1, 1]], 'DUD', [-3, 3]], [1, [[0, 1], [2, 1]], 'UDU', [-2, 4]], [-1, [[0, 2]], 'D', [-3, 3]], [1, [[-1, 1], [2, 1]], 'UDU', [-3, 4]]];
  kc('C5', 'sh', 's', 2, function () {
    var o = pick(IFS), g = dfn(o), tv = v('t'), Fv = v('F'), one = o[1].length === 1 && o[1][0][1] === 1, r = o[1][0][0];
    var show = function (x) { return one ? poly(o[0] > 0 ? [-r, 1] : [r, -1], x) : dfm(o, x); }, body = show(tv);
    return { c: Fv + '(' + X + ') = ' + intg(0, X, one || o[0] < 0 ? par(body) : body, 'd' + tv), q: Yv + ' = ' + Fv + '(' + X + ')', pat: o[2], f: function (x) { return simp(g, 0, x); }, dom: dfdom(o), why: Fv + '′(' + X + ') = ' + show(X) + ' 의 부호가 바뀌는 곳에서 방향이 바뀐다' };
  });

  // ── C6 정적분의 활용 ──
  kc('C6', 'area', 'v', 2, function () {
    var a;
    if (R() < .5) { a = pick([2, 3, 6, 1]); return { c: '곡선 ' + Yv + ' = ' + X + par(a + ' ' + M + ' ' + X) + ' 와 ' + X + '축', q: '둘러싸인 넓이', a: qs(Q(a * a * a, 6)), p: { t: 0, a: a }, why: IN(0, a, par(poly([0, a, -1]))) }; }
    a = pick([1, 3, 2]); return { c: '곡선 ' + Yv + ' = ' + poly([-a * a, 0, 1]) + jo(a * a, ' 과 ', ' 와 ') + X + '축', q: '둘러싸인 넓이', a: qs(Q(4 * a * a * a, 3)), p: { t: 1, a: a }, why: X + '축 아래쪽에 있으므로 ' + M + IN(M + a, a, par(poly([-a * a, 0, 1]))) };
  });
  kc('C6', 'abs', 'v', 2, function () { var a = ri(1, 3), b = a + ri(1, 3); return { q: IN(0, b, '|' + poly([-a, 1]) + '|'), a: qs(Q(a * a + (b - a) * (b - a), 2)), p: { a: a, b: b }, why: X + ' = ' + a + ' 에서 나눠 두 삼각형의 넓이를 더한다' }; });
  kc('C6', 'pos', 'v', 2, function () {
    var p = ri(1, 2), b = p + ri(1, 2), dist = R() < .5, tv = v('t');
    return { c: '속도 ' + v('v') + ' = ' + poly([-2 * p, 2], tv) + ', ' + tv + ' = 0 부터 ' + b + ' 까지', q: dist ? '움직인 거리' : '위치의 변화량', a: String(dist ? p * p + (b - p) * (b - p) : b * b - 2 * p * b), p: { p: p, b: b, dist: dist }, why: dist ? '속도가 음수인 구간은 뒤집어 더한다: ' + p * p + ' + ' + (b - p) * (b - p) : intg(0, b, par(poly([-2 * p, 2], tv)), 'd' + tv) };
  });
  kc('C6', 'btw', 'v', 3, function () { var a = pick([1, 2, 3, 6]); return { c: '곡선 ' + Yv + ' = ' + X + sup(2) + ' 과 직선 ' + Yv + ' = ' + co(a) + X, q: '둘러싸인 넓이', a: qs(Q(a * a * a, 6)), p: { a: a }, why: IN(0, a, par(poly([0, a, -1]))) }; });
  kc('C6', 'sym', 'v', 2, function () { var a = ri(1, 2), n = pick([1, 3]); return { c: Yv + ' = ' + (n === 1 ? X : X + sup(n)) + ', ' + X + '축, ' + X + ' = ' + M + a + ', ' + X + ' = ' + a, q: '둘러싸인 넓이', a: qs(Q(2 * Math.pow(a, n + 1), n + 1)), p: { a: a, n: n }, why: '넓이는 서로 지워지지 않는다: 한쪽의 2배' }; });
  kc('C6', 'ret', 'v', 2, function () { var p = ri(1, 4), tv = v('t'); return { c: '원점에서 출발, 속도 ' + v('v') + ' = ' + poly([2 * p, -2], tv), q: '원점으로 돌아오는 시각 (' + tv + GT + '0)', a: String(2 * p), p: { p: p }, why: '위치 ' + poly([0, 2 * p, -1], tv) + ' = 0' }; });
  kc('C6', 'cabs', 'c', 2, function () {
    var p = ri(0, 2), b = ri(2, 3), tv = v('t'), vt = v('v') + '(' + tv + ')', I = b * b - 2 * p * b, D = p < b ? p * p + (b - p) * (b - p) : -I;
    return cmp(E(intg(0, b, vt, 'd' + tv), I), E(intg(0, b, '|' + vt + '|', 'd' + tv), D), p === 0 ? '속도가 음수인 때가 없으면 둘은 같다' : '속도가 음수인 때가 있으면 움직인 거리가 더 크다', vt + ' = ' + poly([-2 * p, 2], tv));
  });
  kc('C6', 'cpos', 'c', 2, function () {
    var a = ri(1, 3), b = a + ri(1, 2), t = ri(0, 1), tv = v('t'), xs = function (s) { return X + '(' + s + ')'; }, pos = R() < .5;
    var c = '속도는 0' + LT + tv + LT + a + ' 에서 ' + (pos ? '양수' : '음수') + ', ' + a + LT + tv + LT + b + ' 에서 ' + (pos ? '음수' : '양수');
    if (t === 0) return { c: c, l: xs(0), r: xs(a), rel: pos ? '<' : '>', p: { pos: pos, t: 0 }, why: '속도가 ' + (pos ? '양수' : '음수') + '인 동안 위치는 ' + (pos ? '커진다' : '작아진다') };
    return { c: c, l: xs(a), r: xs(b), rel: pos ? '>' : '<', p: { pos: pos, t: 1 }, why: '속도가 ' + (pos ? '음수' : '양수') + '인 동안 위치는 ' + (pos ? '작아진다' : '커진다') };
  });
  kc('C6', 'sh', 's', 2, function () {
    var o = pick([[[3, -4, 1], 4, 'UDU'], [[2, -1], 4, 'UD'], [[-1, 1], 3, 'DU'], [[-3, 4, -1], 4, 'DUD'], [[4, -2], 4, 'UD'], [[0, 1], 3, 'U'], [[8, -6, 1], 5, 'UDU'], [[-3, 1], 5, 'DU']]), tv = v('t'), g = pf(o[0]);
    return { c: '속도 ' + v('v') + '(' + tv + ') = ' + poly(o[0], tv) + ' (0 ≤ ' + tv + ' ≤ ' + o[1] + ')', q: '위치 ' + X + '(' + tv + ') 의 그래프', pat: o[2], f: function (x) { return simp(g, 0, x); }, dom: [0, o[1]], why: '속도가 양수이면 올라가고 음수이면 내려간다' };
  });

  // ── P1 순열과 조합 ──
  function seq(a, b, st) { var s = [], i; for (i = a; st > 0 ? i <= b : i >= b; i += st) s.push(i); return s.join(' × '); }
  kc('P1', 'p', 'v', 1, function () { var n = ri(3, 6), r = ri(1, 3); return { q: cnr(n, r, 'P'), a: String(P(n, r)), p: { n: n, r: r }, why: r === 1 ? String(n) : seq(n, n - r + 1, -1) }; });
  kc('P1', 'c', 'v', 1, function () { var n = ri(4, 7), r = ri(1, n - 1); return { q: cnr(n, r), a: String(C(n, r)), p: { n: n, r: r }, why: r > n / 2 ? cnr(n, r) + ' = ' + cnr(n, n - r) : r === 1 ? String(n) : fr(seq(n, n - r + 1, -1), seq(r, 1, -1)) }; });
  kc('P1', 'f', 'v', 1, function () {
    var n, k;
    if (R() < .5) { n = ri(0, 5); return { q: n + '!', a: String(fact(n)), p: { t: 0, n: n }, why: n < 2 ? n + '! = 1' : seq(n, 1, -1) }; }
    n = ri(4, 7); k = n - ri(1, 2); return { q: fr(n + '!', k + '!'), a: String(fact(n) / fact(k)), p: { t: 1, n: n, k: k }, why: n - k === 1 ? '약분하면 ' + n + ' 만 남는다' : '약분하면 ' + n + ' × ' + (n - 1) };
  });
  kc('P1', 'pi', 'v', 1, function () { var n = ri(2, 4), r = ri(2, n === 2 ? 4 : n === 3 ? 3 : 2); return { q: cnr(n, r, 'Π'), a: String(Math.pow(n, r)), p: { n: n, r: r }, why: '중복순열: ' + pwm(n, r) }; });
  kc('P1', 'h', 'v', 2, function () { var n = ri(2, 4), r = ri(2, 3); return { q: cnr(n, r, 'H'), a: String(C(n + r - 1, r)), p: { n: n, r: r }, why: '중복조합: ' + cnr(n + r - 1, r) }; });
  kc('P1', 'circ', 'v', 2, function () { var n = ri(3, 5); return { c: n + '명이 원탁에 둘러앉는다', q: '경우의 수', a: String(fact(n - 1)), p: { n: n }, why: '원순열: (' + n + ' ' + M + ' 1)!' }; });
  kc('P1', 'same', 'v', 2, function () {
    var o = pick([['a, a, b, b', [2, 2]], ['a, a, a, b', [3, 1]], ['a, a, b, c', [2, 1, 1]], ['a, a, a, b, b', [3, 2]], ['a, a, b, b, c', [2, 2, 1]], ['a, a, a, a, b', [4, 1]]]), n = 0, den = 1;
    o[1].forEach(function (k) { n += k; den *= fact(k); });
    return { c: o[0] + ' 를 일렬로 나열한다', q: '경우의 수', a: String(fact(n) / den), p: { ks: o[1] }, why: fr(n + '!', o[1].filter(function (k) { return k > 1; }).map(function (k) { return k + '!'; }).join(' × ')) };
  });
  kc('P1', 'n', 'v', 2, function () { var n = ri(4, 7), t = R() < .5, nv = v('n'), val = t ? n * (n - 1) : n * (n - 1) / 2; return { c: cnr(nv, 2, t ? 'P' : 'C') + ' = ' + val, q: nv, a: String(n), p: { n: n, t: t }, why: t ? nv + '(' + nv + ' ' + M + ' 1) = ' + val : fr(nv + '(' + nv + ' ' + M + ' 1)', 2) + ' = ' + val }; });
  kc('P1', 'cpc', 'c', 1, function () { var n = ri(4, 6), r = pick([0, 1, 2, 2, 3]); return cmp(E(cnr(n, r, 'P'), P(n, r)), E(cnr(n, r), C(n, r)), r < 2 ? r + '개를 뽑을 때는 순서를 따질 것이 없다' : '순열은 조합에 ' + r + '! 을 곱한 값'); });
  kc('P1', 'csym', 'c', 1, function () { var n = ri(5, 8), r = ri(1, n - 1), s; do { s = ri(1, n - 1); } while (s === r); return cmp(E(cnr(n, r), C(n, r)), E(cnr(n, s), C(n, s)), r + s === n ? cnr(n, r) + ' = ' + cnr(n, n - r) : '가운데에 가까울수록 크다: ' + C(n, r) + ', ' + C(n, s)); });
  kc('P1', 'cpih', 'c', 2, function () {
    var n = ri(2, 4), r = ri(2, 3), t = ri(0, 2), m;
    if (t === 0 && r <= n) return cmp(E(cnr(n, r, 'Π'), Math.pow(n, r)), E(cnr(n, r, 'P'), P(n, r)), '되풀이해 뽑을 수 있는 쪽이 더 많다: ' + Math.pow(n, r) + ', ' + P(n, r));
    if (t === 1 && r <= n) return cmp(E(cnr(n, r, 'H'), C(n + r - 1, r)), E(cnr(n, r), C(n, r)), '되풀이해 뽑을 수 있는 쪽이 더 많다: ' + C(n + r - 1, r) + ', ' + C(n, r));
    m = n === r ? n + 1 : r; return cmp(E(cnr(n, m, 'Π'), Math.pow(n, m)), E(cnr(m, n, 'Π'), Math.pow(m, n)), pwm(n, m) + ' = ' + Math.pow(n, m) + ', ' + pwm(m, n) + ' = ' + Math.pow(m, n));
  });

  // ── P2 이항정리 ──
  function xk(k) { return k === 1 ? X : X + sup(k); }
  function pw1(b, e) { return e === 1 ? String(b) : pwm(b, e); }
  kc('P2', 'coef', 'v', 2, function () { var n = ri(3, 5), a = ri(1, 2), k = ri(1, n - 1); return { c: par(poly([a, 1])) + sup(n) + ' 의 전개식', q: xk(k) + ' 의 계수', a: String(C(n, k) * Math.pow(a, n - k)), p: { n: n, a: a, b: 1, k: k }, why: cnr(n, k) + (a === 1 ? '' : ' × ' + pw1(a, n - k)) }; });
  kc('P2', 'neg', 'v', 3, function () { var n = ri(3, 4), t = R() < .5, k = ri(1, n - 1), a = t ? -1 : -ri(1, 2), b = t ? 2 : 1; return { c: par(poly([a, b])) + sup(n) + ' 의 전개식', q: xk(k) + ' 의 계수', a: String(C(n, k) * Math.pow(b, k) * Math.pow(a, n - k)), p: { n: n, a: a, b: b, k: k }, why: cnr(n, k) + (b === 1 ? '' : ' × ' + pw1(b, k)) + ' × ' + pw1(pn(a), n - k) }; });
  kc('P2', 'sum', 'v', 1, function () { var n = ri(3, 6); return { q: cnr(n, 0) + ' + ' + cnr(n, 1) + ' + … + ' + cnr(n, n), a: String(Math.pow(2, n)), p: { n: n, t: 0 }, why: '(1 + 1)' + sup(n) + ' 의 전개식' }; });
  kc('P2', 'alt', 'v', 2, function () { var n = ri(3, 6); return { q: cnr(n, 0) + ' ' + M + ' ' + cnr(n, 1) + ' + ' + cnr(n, 2) + ' ' + M + ' … ' + (n % 2 ? M : '+') + ' ' + cnr(n, n), a: '0', p: { n: n, t: 1 }, why: '(1 ' + M + ' 1)' + sup(n) + ' 의 전개식' }; });
  kc('P2', 'all', 'v', 2, function () { var o = pick([[1, 1], [1, 2], [-1, 2], [-1, 1], [1, 3], [-2, 1], [-1, 3]]), n = ri(3, 5), s = o[0] + o[1]; if (Math.abs(s) > 2) n = 3; return { c: par(poly(o)) + sup(n) + ' 의 전개식', q: '모든 계수의 합', a: String(Math.pow(s, n)), p: { o: o, n: n }, why: X + ' = 1 을 대입: ' + pwm(pn(s), n) }; });
  kc('P2', 'pas', 'v', 2, function () { var n = ri(4, 7), r = ri(1, n - 2); return { q: cnr(n, r) + ' + ' + cnr(n, r + 1) + ' = ' + cnr('?', r + 1), nq: 1, a: String(n + 1), p: { n: n, r: r }, why: '파스칼의 삼각형: 위의 두 수를 더하면 바로 아래 수' }; });
  kc('P2', 'const', 'v', 3, function () { var o = pick([[4, 1], [4, 2], [6, 1], [6, -1], [2, 3], [4, -1], [2, -2]]), n = o[0], a = o[1]; return { c: par(X + ' ' + (a < 0 ? M : '+') + ' ' + fr(Math.abs(a), X)) + sup(n) + ' 의 전개식', q: '상수항', a: String(C(n, n / 2) * Math.pow(a, n / 2)), p: { n: n, a: a }, why: X + ' 와 ' + fr(1, X) + ' 이 같은 횟수만큼 곱해진 항: ' + cnr(n, n / 2) + (a === 1 ? '' : ' × ' + pwm(pn(a), n / 2)) }; });
  kc('P2', 'odd', 'v', 3, function () { var n = ri(4, 6), odd = R() < .5, t = [], k; for (k = odd ? 1 : 0; k <= n; k += 2) t.push(cnr(n, k)); return { q: t.join(' + '), a: String(Math.pow(2, n - 1)), p: { n: n, odd: odd }, why: '하나 걸러 더하면 전체 ' + pwm(2, n) + ' 의 절반' }; });
  kc('P2', 'cpas', 'c', 2, function () {
    var n = ri(4, 6), r = ri(1, n - 2), a = C(n, r), b = C(n, r + 1);
    if (R() < .5) return cmp(E(cnr(n + 1, r + 1), a + b), E(cnr(n, r) + ' + ' + cnr(n, r + 1), a + b), '파스칼의 삼각형: 위의 두 수를 더하면 바로 아래 수');
    return cmp(E(cnr(n + 1, r + 1), a + b), E('2 × ' + cnr(n, r), 2 * a), cnr(n + 1, r + 1) + ' = ' + cnr(n, r) + ' + ' + cnr(n, r + 1) + ' = ' + a + ' + ' + b);
  });
  kc('P2', 'csum', 'c', 1, function () {
    var n = ri(3, 5), t = ri(0, 2), all = cnr(n, 0) + ' + ' + cnr(n, 1) + ' + … + ' + cnr(n, n);
    if (t === 0) return cmp(E(all, Math.pow(2, n)), E(pwm(2, n), Math.pow(2, n)), '(1 + 1)' + sup(n) + ' 의 전개식');
    if (t === 1) return cmp(E(all, Math.pow(2, n)), E(pwm(2, n + 1), Math.pow(2, n + 1)), '이항계수를 모두 더하면 ' + pwm(2, n));
    return cmp(E(cnr(n, 1) + ' + ' + cnr(n, n - 1), 2 * n), E(cnr(n, 0) + ' + ' + cnr(n, n), 2), cnr(n, 1) + ' = ' + n + ', ' + cnr(n, 0) + ' = 1');
  });

  // ── P3 확률의 뜻과 활용 ──
  var DIE = [['3의 배수', [3, 6]], ['짝수', [2, 4, 6]], ['홀수', [1, 3, 5]], ['5 이상', [5, 6]], ['소수', [2, 3, 5]], ['6의 약수', [1, 2, 3, 6]], ['4 이하', [1, 2, 3, 4]], ['4의 약수', [1, 2, 4]], ['3 이상', [3, 4, 5, 6]], ['2 이하', [1, 2]]];
  kc('P3', 'die', 'v', 1, function () { var o = pick(DIE); return { c: '주사위를 한 번 던진다', q: o[0] + '의 눈이 나올 확률', a: qs(Q(o[1].length, 6)), p: { set: o[1] }, why: '여섯 가지 가운데 ' + o[1].join(', ') + ' 의 ' + o[1].length + '가지' }; });
  kc('P3', 'coin', 'v', 1, function () { var n = ri(2, 3), k = ri(0, n); return { c: '동전 ' + n + '개를 동시에 던진다', q: k ? '앞면이 ' + k + '개 나올 확률' : '모두 뒷면이 나올 확률', a: qs(Q(C(n, k), Math.pow(2, n))), p: { n: n, k: k }, why: Math.pow(2, n) + '가지 가운데 ' + C(n, k) + '가지' }; });
  kc('P3', 'comp', 'v', 1, function () { var d = pick([3, 4, 5, 6, 8, 10]), a = ri(1, d - 1); return { c: 'P(A) = ' + fq(Q(a, d)), q: 'P(' + Ac('A') + ')', a: qs(Q(d - a, d)), p: { a: a, d: d }, why: '여사건의 확률: 1 ' + M + ' P(A)' }; });
  kc('P3', 'add', 'v', 2, function () {
    var d = pick([6, 8, 10, 12]), ab = ri(1, 2), a = ab + ri(1, 3), b = ab + ri(1, 3); if (a + b - ab > d) d = 12;
    return { c: 'P(A) = ' + fq(Q(a, d)) + ', P(B) = ' + fq(Q(b, d)) + ', P(A ∩ B) = ' + fq(Q(ab, d)), q: 'P(A ∪ B)', a: qs(Q(a + b - ab, d)), p: { a: a, b: b, ab: ab, d: d }, why: 'P(A) + P(B) ' + M + ' P(A ∩ B)' };
  });
  kc('P3', 'excl', 'v', 2, function () { var d = pick([6, 8, 10, 12]), a = ri(1, d / 2 - 1), b = ri(1, d / 2 - 1); return { c: 'A, B 는 배반사건, P(A) = ' + fq(Q(a, d)) + ', P(B) = ' + fq(Q(b, d)), q: 'P(A ∪ B)', a: qs(Q(a + b, d)), p: { a: a, b: b, d: d }, why: '배반사건이면 그대로 더한다' }; });
  kc('P3', 'atl', 'v', 2, function () {
    var t = ri(0, 2), n = ri(2, 4), N = Math.pow(2, n);
    if (t === 0) return { c: '동전 ' + n + '개를 동시에 던진다', q: '앞면이 적어도 한 개 나올 확률', a: qs(Q(N - 1, N)), p: { t: 0, n: n }, why: '1 ' + M + ' (모두 뒷면일 확률 ' + fr(1, N) + ')' };
    if (t === 1) return { c: '주사위를 두 번 던진다', q: '6의 눈이 적어도 한 번 나올 확률', a: '11/36', p: { t: 1 }, why: '1 ' + M + ' ' + fr(5, 6) + ' × ' + fr(5, 6) };
    return { c: '주사위를 두 번 던진다', q: '짝수의 눈이 적어도 한 번 나올 확률', a: '3/4', p: { t: 2 }, why: '1 ' + M + ' ' + fr(1, 2) + ' × ' + fr(1, 2) };
  });
  kc('P3', 'two', 'v', 2, function () {
    var t = ri(0, 3), s = t === 0 ? ri(3, 11) : pick([10, 11, 4, 3]), cnt = 0, i, j, q;
    var f = t === 0 ? function (a, b) { return a + b === s; } : t === 1 ? function (a, b) { return a === b; } : t === 2 ? function (a, b) { return s >= 10 ? a + b >= s : a + b <= s; } : function (a, b) { return a * b % 2 === 1; };
    for (i = 1; i <= 6; i++) for (j = 1; j <= 6; j++) if (f(i, j)) cnt++;
    q = t === 0 ? '눈의 수의 합이 ' + s + ' 일 확률' : t === 1 ? '두 눈의 수가 같을 확률' : t === 2 ? '눈의 수의 합이 ' + s + (s >= 10 ? ' 이상' : ' 이하') + '일 확률' : '눈의 수의 곱이 홀수일 확률';
    return { c: '주사위 두 개를 동시에 던진다', q: q, a: qs(Q(cnt, 36)), p: { t: t, s: s }, why: '36가지 가운데 ' + cnt + '가지' };
  });
  kc('P3', 'draw', 'v', 2, function () {
    var w = ri(2, 4), b = ri(2, 3), t = ri(0, 2), num = t === 0 ? C(w, 2) : t === 1 ? C(b, 2) : w * b;
    return { c: '흰 공 ' + w + '개, 검은 공 ' + b + '개 중 2개를 꺼낸다', q: ['모두 흰 공일 확률', '모두 검은 공일 확률', '서로 다른 색일 확률'][t], a: qs(Q(num, C(w + b, 2))), p: { w: w, b: b, t: t }, why: fr(t === 0 ? cnr(w, 2) : t === 1 ? cnr(b, 2) : w + ' × ' + b, cnr(w + b, 2)) };
  });
  kc('P3', 'cun', 'c', 2, function () { var ex = R() < .4; return { c: ex ? 'A, B 는 배반사건' : 'P(A ∩ B)' + GT + '0', l: 'P(A ∪ B)', r: 'P(A) + P(B)', rel: ex ? '=' : '<', p: { ex: ex }, why: ex ? '겹치는 부분이 없으면 그대로 더한다' : '겹치는 부분을 한 번 빼야 한다' }; });
  kc('P3', 'cdie', 'c', 1, function () { var a = pick(DIE), b; do { b = pick(DIE); } while (b === a); return cmp(E(a[0], a[1].length), E(b[0], b[1].length), a[0] + ' ' + a[1].length + '가지, ' + b[0] + ' ' + b[1].length + '가지', '주사위 한 번: 다음 눈이 나올 확률'); });
  kc('P3', 'ccomp', 'c', 2, function () {
    var n = ri(2, 4), N = Math.pow(2, n), c = '동전 ' + n + '개를 던질 때의 확률';
    if (n < 3 || R() < .5) return cmp(E('적어도 한 개 앞면', (N - 1) / N), E('모두 뒷면', 1 / N), '두 사건은 서로 여사건: ' + fr(N - 1, N) + ', ' + fr(1, N), c);
    return cmp(E('앞면이 한 개', n / N), E('앞면이 ' + (n - 1) + '개', C(n, n - 1) / N), cnr(n, 1) + ' = ' + cnr(n, n - 1), c);
  });

  // ── P4 조건부확률 ──
  kc('P4', 'cond', 'v', 1, function () { var d = pick([4, 6, 8, 10, 12]), a = ri(2, d - 1), ab = ri(1, a - 1); return { c: 'P(A) = ' + fq(Q(a, d)) + ', P(A ∩ B) = ' + fq(Q(ab, d)), q: 'P(B | A)', a: qs(Q(ab, a)), p: { a: a, ab: ab, d: d }, why: fr('P(A ∩ B)', 'P(A)') }; });
  kc('P4', 'mul', 'v', 1, function () { var a = pick([Q(1, 2), Q(2, 3), Q(3, 4), Q(1, 3), Q(2, 5)]), b = pick([Q(1, 2), Q(1, 3), Q(1, 4), Q(3, 4), Q(2, 3)]); return { c: 'P(A) = ' + fq(a) + ', P(B | A) = ' + fq(b), q: 'P(A ∩ B)', a: qs(qmul(a, b)), p: { a: a.n / a.d, b: b.n / b.d }, why: 'P(A) × P(B | A)' }; });
  kc('P4', 'ind', 'v', 2, function () {
    var a = pick([Q(1, 2), Q(1, 3), Q(2, 3), Q(1, 4)]), b = pick([Q(1, 2), Q(1, 3), Q(3, 4), Q(2, 5)]), t = ri(0, 2), ab = qmul(a, b);
    return { c: 'A, B 는 독립, P(A) = ' + fq(a) + ', P(B) = ' + fq(b), q: ['P(A ∩ B)', 'P(B | A)', 'P(A ∪ B)'][t], a: qs(t === 0 ? ab : t === 1 ? b : qsub(qadd(a, b), ab)), p: { a: a.n / a.d, b: b.n / b.d, t: t }, why: t === 0 ? '독립이면 P(A) × P(B)' : t === 1 ? '독립이면 A 가 일어나도 B 의 확률은 그대로' : 'P(A) + P(B) ' + M + ' P(A)P(B)' };
  });
  kc('P4', 'die', 'v', 2, function () {
    var a, b, inter; do { a = pick(DIE); b = pick(DIE); inter = a[1].filter(function (x) { return b[1].indexOf(x) >= 0; }); } while (a === b || !inter.length || (inter.length === a[1].length && R() < .7));
    return { c: '주사위 한 번: ' + a[0] + '의 눈이 나왔을 때', q: b[0] + '의 눈일 확률', a: qs(Q(inter.length, a[1].length)), p: { A: a[1], B: b[1] }, why: a[1].join(', ') + ' 가운데 ' + inter.join(', ') };
  });
  kc('P4', 'rep', 'v', 2, function () {
    var n = ri(2, 4), k = ri(1, n - 1);
    if (R() < .7) return { c: '동전을 ' + n + '번 던진다', q: '앞면이 ' + k + '번만 나올 확률', a: qs(Q(C(n, k), Math.pow(2, n))), p: { t: 0, n: n, k: k }, why: cnr(n, k) + ' × ' + par(fr(1, 2)) + sup(n) };
    return { c: '주사위를 2번 던진다', q: '6의 눈이 한 번만 나올 확률', a: '5/18', p: { t: 1 }, why: cnr(2, 1) + ' × ' + fr(1, 6) + ' × ' + fr(5, 6) };
  });
  kc('P4', 'wo', 'v', 2, function () {
    var w = ri(2, 4), b = ri(1, 3), t = ri(0, 1), n = w + b;
    return { c: '흰 공 ' + w + ', 검은 공 ' + b + ': 넣지 않고 하나씩 두 번', q: t ? '흰 공, 검은 공 순서일 확률' : '모두 흰 공일 확률', a: qs(t ? Q(w * b, n * (n - 1)) : Q(w * (w - 1), n * (n - 1))), p: { w: w, b: b, t: t }, why: t ? fr(w, n) + ' × ' + fr(b, n - 1) : fr(w, n) + ' × ' + fr(w - 1, n - 1) };
  });
  kc('P4', 'cind', 'c', 2, function () {
    var d = 12, a = pick([4, 6, 8]), b = pick([3, 4, 6]), ab;
    if (R() < .4) return { c: 'A, B 는 독립', l: 'P(B | A)', r: 'P(B)', rel: '=', p: { ind: 1 }, why: '독립이면 A 가 일어나도 B 의 확률은 그대로' };
    do { ab = ri(1, Math.min(a, b) - 1); } while (ab * d === a * b || a + b - ab > d);
    return cmp(E('P(B | A)', ab / a), E('P(B)', b / d), 'P(B | A) = ' + fq(Q(ab, a)) + ', P(B) = ' + fq(Q(b, d)), 'P(A) = ' + fq(Q(a, d)) + ', P(B) = ' + fq(Q(b, d)) + ', P(A ∩ B) = ' + fq(Q(ab, d)));
  });
  kc('P4', 'cswap', 'c', 3, function () {
    var d = 12, a = pick([6, 8, 4]), b, ab; do { b = pick([3, 4, 6, 8]); } while (b === a && R() < .7);
    ab = ri(1, Math.min(a, b) - 1); while (a + b - ab > d) ab++;
    return cmp(E('P(A | B)', ab / b), E('P(B | A)', ab / a), a === b ? '분모 P(A), P(B) 가 같다' : '분자는 같고, 분모가 작은 쪽이 크다', 'P(A) = ' + fq(Q(a, d)) + ', P(B) = ' + fq(Q(b, d)) + ', P(A ∩ B) = ' + fq(Q(ab, d)));
  });
  kc('P4', 'crep', 'c', 2, function () {
    var o = pick([[2, 1, 4, 2], [2, 1, 3, 1], [4, 2, 4, 1], [3, 1, 3, 2], [2, 2, 3, 3], [4, 2, 2, 1], [3, 0, 3, 3], [4, 1, 4, 3]]), f = function (n, k) { return Q(C(n, k), Math.pow(2, n)); }, g = function (n, k) { return n + '번 중 ' + k + '번'; }, x = f(o[0], o[1]), y = f(o[2], o[3]);
    return cmp(E(g(o[0], o[1]), x.n / x.d), E(g(o[2], o[3]), y.n / y.d), '확률은 차례로 ' + fq(x) + ', ' + fq(y), '동전을 던져 앞면이 나오는 횟수의 확률');
  });

  // ── P5 확률분포 ──
  var XV = v('X');
  kc('P5', 'e', 'v', 1, function () { var Ex = ri(-3, 6), a = nz(-3, 4), b = nz(-5, 5); return { c: 'E(' + XV + ') = ' + sg(Ex), q: 'E(' + poly([b, a], XV) + ')', a: String(a * Ex + b), p: { E: Ex, a: a, b: b }, why: (a === 1 ? sg(Ex) : sg(a) + ' × ' + pn(Ex)) + pm(b) }; });
  kc('P5', 'v', 'v', 2, function () {
    var sd = R() < .4, V = ri(1, 5), a = nz(-3, 3), b = nz(-4, 4); if (Math.abs(a) === 1) a *= 2;
    return sd ? { c: 'σ(' + XV + ') = ' + V, q: 'σ(' + poly([b, a], XV) + ')', a: String(Math.abs(a) * V), p: { sd: 1, V: V, a: a, b: b }, why: (a < 0 ? '|' + sg(a) + '|' : a) + ' × ' + V + ': 더하는 수는 영향이 없다' }
      : { c: 'V(' + XV + ') = ' + V, q: 'V(' + poly([b, a], XV) + ')', a: String(a * a * V), p: { sd: 0, V: V, a: a, b: b }, why: pwm(pn(a), 2) + ' × ' + V + ': 더하는 수는 영향이 없다' };
  });
  kc('P5', 'v2', 'v', 2, function () { var m = ri(-3, 4), V = ri(1, 6); return { c: 'E(' + XV + ') = ' + sg(m) + ', E(' + XV + sup(2) + ') = ' + (V + m * m), q: 'V(' + XV + ')', a: String(V), p: { m: m, e2: V + m * m }, why: (V + m * m) + ' ' + M + ' ' + pwm(pn(m), 2) }; });
  kc('P5', 'bin', 'v', 1, function () {
    var o = pick([[10, 1, 2], [20, 1, 4], [16, 1, 4], [9, 1, 3], [18, 2, 3], [12, 1, 2], [25, 1, 5], [8, 1, 2], [16, 1, 2], [36, 1, 6]]), n = o[0], p = Q(o[1], o[2]), want = pick(['E', 'V']), val = want === 'E' ? Q(n * p.n, p.d) : Q(n * p.n * (p.d - p.n), p.d * p.d);
    return { c: XV + ' 는 이항분포 B(' + n + ', ' + fq(p) + ') 를 따른다', q: want + '(' + XV + ')', a: qs(val), p: { n: n, p: o[1] / o[2], want: want }, why: want === 'E' ? n + ' × ' + fq(p) : n + ' × ' + fq(p) + ' × ' + fq(Q(p.d - p.n, p.d)) };
  });
  kc('P5', 'miss', 'v', 1, function () { var d = pick([4, 6, 8, 10]), a = ri(1, d / 2), b = ri(1, d / 2 - 1); return { c: XV + ' = 1, 2, 3 의 확률이 차례로 ' + fq(Q(a, d)) + ', ' + fq(Q(b, d)) + ', ' + v('k'), q: v('k'), a: qs(Q(d - a - b, d)), p: { a: a, b: b, d: d }, why: '확률을 모두 더하면 1' }; });
  kc('P5', 'z', 'v', 1, function () {
    var m = pick([20, 50, 60, 100]), s = pick([2, 4, 5, 10]), k = pick([Q(-2), Q(-1), Q(1), Q(2), Q(3), Q(1, 2), Q(3, 2)]), x; if ((s * k.n) % k.d) s = 4; x = m + s * k.n / k.d;
    return { c: XV + ' 는 정규분포 N(' + m + ', ' + pwm(s, 2) + ') 을 따른다', q: XV + ' = ' + x + ' ' + jo(x, '을', '를') + ' 표준화한 값', a: qs(k), p: { m: m, s: s, x: x }, why: fr(x + ' ' + M + ' ' + m, s) };
  });
  kc('P5', 'half', 'v', 2, function () {
    var m = pick([10, 20, 50]), s = pick([2, 5]), k = ri(1, 2), nm = XV + ' 는 정규분포 N(' + m + ', ' + pwm(s, 2) + ') 을 따른다';
    if (R() < .4) return { c: nm, q: 'P(' + XV + ' ≥ ' + m + ')', a: '1/2', p: { t: 0 }, why: '평균을 기준으로 좌우가 대칭' };
    return { c: nm + ', P(' + XV + ' ≤ ' + (m - k * s) + ') = P(' + XV + ' ≥ ' + v('k') + ')', q: v('k'), a: String(m + k * s), p: { t: 1, m: m, s: s, k: k }, why: '평균 ' + m + ' 에서 같은 거리만큼 떨어진 값' };
  });
  kc('P5', 'pdf', 'v', 2, function () {
    var a = pick([2, 4, 5, 3]), dm = ' (0 ≤ ' + X + ' ≤ ' + a + ')';
    return R() < .5 ? { c: '확률밀도함수 ' + F_(X) + ' = ' + v('k') + X + dm, q: v('k'), a: qs(Q(2, a * a)), p: { t: 1, a: a }, why: '삼각형의 넓이 ' + fr(1, 2) + ' × ' + a + ' × ' + a + v('k') + ' = 1' }
      : { c: '확률밀도함수 ' + F_(X) + ' = ' + v('k') + dm, q: v('k'), a: qs(Q(1, a)), p: { t: 0, a: a }, why: '직사각형의 넓이 ' + a + v('k') + ' = 1' };
  });
  kc('P5', 'cv', 'c', 2, function () {
    var t = ri(0, 4), a = ri(2, 3), b = ri(1, 4), V = 'V(' + XV + ')', S = 'σ(' + XV + ')';
    var L = [['V(' + a + XV + ')', a + V, '>', '분산은 ' + pwm(a, 2) + '배가 된다'], ['V(' + XV + ' + ' + b + ')', V, '=', '더하는 수는 퍼진 정도를 바꾸지 않는다'], ['σ(' + M + XV + ')', S, '=', '표준편차는 음수가 될 수 없다: |' + M + '1| 배'], ['E(' + XV + ' + ' + b + ')', 'E(' + XV + ')', '>', '평균은 ' + b + ' 만큼 커진다'], ['σ(' + a + XV + ')', a + S, '=', '표준편차는 ' + a + '배가 된다']][t];
    return { c: V + GT + '0', l: L[0], r: L[1], rel: L[2], p: { t: t, a: a, b: b }, why: L[3] };
  });
  kc('P5', 'cn', 'c', 2, function () {
    var m = pick([10, 50]), s = pick([2, 5]), i = ri(1, 2), j = ri(1, 3), k = nz(-2, 2), nm = XV + ' 는 정규분포 N(' + m + ', ' + pwm(s, 2) + ') 을 따른다';
    if (R() < .6) return cmp(E('P(' + XV + ' ≤ ' + (m - i * s) + ')', -i), E('P(' + XV + ' ≥ ' + (m + j * s) + ')', -j), i === j ? '평균에서 같은 거리: 좌우 대칭' : '평균에서 더 먼 쪽 꼬리가 더 작다', nm);
    return cmp(E('P(' + XV + ' ≥ ' + (m + k * s) + ')', -k), E(fr(1, 2), 0), k < 0 ? '평균보다 작은 값부터 세면 절반이 넘는다' : '평균보다 큰 값부터 세면 절반이 안 된다', nm);
  });
  kc('P5', 'cb', 'c', 2, function () {
    var o = pick([[10, 1, 2, 20, 1, 4], [12, 1, 2, 18, 1, 3], [16, 1, 2, 16, 1, 4], [9, 1, 3, 9, 2, 3], [20, 1, 2, 40, 1, 4], [12, 1, 3, 12, 1, 2]]), want = pick(['E', 'V']), Y = v('Y');
    var f = function (n, a, d) { return want === 'E' ? Q(n * a, d) : Q(n * a * (d - a), d * d); }, x = f(o[0], o[1], o[2]), y = f(o[3], o[4], o[5]);
    return cmp(E(want + '(' + XV + ')', x.n / x.d), E(want + '(' + Y + ')', y.n / y.d), want + '(' + XV + ') = ' + fq(x) + ', ' + want + '(' + Y + ') = ' + fq(y), XV + ' 는 B(' + o[0] + ', ' + fr(o[1], o[2]) + '), ' + Y + ' 는 B(' + o[3] + ', ' + fr(o[4], o[5]) + ') 을 따른다');
  });

  // ── P6 통계적 추정 ──
  var XB = v('X̄');
  kc('P6', 'ex', 'v', 1, function () {
    var m = pick([20, 50, 60, 100]), s = pick([4, 6, 10, 12]), n = pick([4, 9, 16, 25, 36]), want = pick(['E', 'σ', 'σ']); if (s % Math.sqrt(n)) n = 4;
    return { c: '모평균 ' + m + ', 모표준편차 ' + s + ', 표본의 크기 ' + n, q: want + '(' + XB + ')', a: String(want === 'E' ? m : s / Math.sqrt(n)), p: { m: m, s: s, n: n, want: want }, why: want === 'E' ? '표본평균의 평균은 모평균과 같다' : fr('σ', rt(v('n'))) + ' = ' + fr(s, Math.sqrt(n)) };
  });
  kc('P6', 'var', 'v', 2, function () { var o = pick([[16, 4], [36, 9], [100, 25], [20, 4], [18, 9], [50, 10], [12, 16], [9, 36]]); return { c: '모분산 ' + o[0] + ', 표본의 크기 ' + o[1], q: 'V(' + XB + ')', a: qs(Q(o[0], o[1])), p: { v: o[0], n: o[1] }, why: fr('σ' + sup(2), v('n')) + ' = ' + fr(o[0], o[1]) }; });
  kc('P6', 'z', 'v', 2, function () {
    var m = pick([50, 100, 60]), s = pick([10, 20, 12]), n = pick([4, 16, 25]), k = pick([1, 2, -1, -2, 3]), se; if (s % Math.sqrt(n)) n = 4; se = s / Math.sqrt(n);
    return { c: '모평균 ' + m + ', 모표준편차 ' + s + ', 표본의 크기 ' + n, q: XB + ' = ' + (m + k * se) + ' ' + jo(m + k * se, '을', '를') + ' 표준화한 값', a: String(k), p: { m: m, s: s, n: n, x: m + k * se }, why: 'σ(' + XB + ') = ' + se + ' 이므로 ' + fr((m + k * se) + ' ' + M + ' ' + m, se) };
  });
  kc('P6', 'len', 'v', 2, function () {
    var o = pick([['표본의 크기를 4배로', Q(1, 2)], ['표본의 크기를 9배로', Q(1, 3)], ['표본의 크기를 ' + fr(1, 4) + '배로', Q(2)], ['표본의 크기를 16배로', Q(1, 4)], ['표본의 크기를 ' + fr(1, 9) + '배로', Q(3)], ['표본의 크기를 25배로', Q(1, 5)]]);
    return { c: '신뢰도는 그대로, ' + o[0] + ' 바꾼다', q: '신뢰구간의 길이는 ?배', nq: 1, a: qs(o[1]), p: { k: o[1].n / o[1].d }, why: '길이는 ' + fr(1, rt(v('n'))) + ' 에 비례한다' };
  });
  kc('P6', 'n', 'v', 3, function () { var o = pick([[10, 2, 25], [12, 3, 16], [20, 4, 25], [6, 2, 9], [15, 3, 25], [8, 2, 16], [12, 2, 36]]); return { c: '모표준편차 ' + o[0] + ', σ(' + XB + ') = ' + o[1], q: '표본의 크기', a: String(o[2]), p: { s: o[0], se: o[1] }, why: rt(v('n')) + ' = ' + fr(o[0], o[1]) }; });
  kc('P6', 'phat', 'v', 1, function () { var n = pick([50, 100, 200, 400]), d = pick([10, 5, 4]), k, cnt; if (n % d) d = 10; k = ri(1, d - 1); cnt = n * k / d; return { c: '표본 ' + n + '명 가운데 ' + cnt + '명이 찬성', q: '표본비율', a: qs(Q(cnt, n)), p: { n: n, cnt: cnt }, why: fr(cnt, n) + ' 을 약분한다' }; });
  kc('P6', 'csd', 'c', 1, function () {
    var n = pick([4, 9, 16, 25, 1]);
    if (R() < .4) return { c: '표본의 크기 ' + n, l: 'E(' + XB + ')', r: '모평균', rel: '=', p: { t: 1 }, why: '표본평균의 평균은 모평균과 같다' };
    return { c: '표본의 크기 ' + n + ', 모표준편차는 양수', l: 'σ(' + XB + ')', r: '모표준편차', rel: n === 1 ? '=' : '<', p: { t: 0, n: n }, why: 'σ(' + XB + ') = ' + fr('σ', rt(n)) };
  });
  kc('P6', 'clen', 'c', 2, function () {
    var a = pick([25, 36, 64, 100]), b; do { b = pick([16, 49, 64, 100, 400]); } while (b === a);
    if (R() < .6) return { c: '신뢰도가 같을 때 신뢰구간의 길이', l: '표본 ' + a + '개', r: '표본 ' + b + '개', rel: a < b ? '>' : '<', p: { t: 0, a: a, b: b }, why: '표본이 클수록 신뢰구간이 짧아진다' };
    return { c: '같은 표본으로 구한 신뢰구간의 길이', l: '신뢰도 95%', r: '신뢰도 99%', rel: '<', p: { t: 1 }, why: '더 확실하게 말하려면 구간을 넓혀야 한다' };
  });

  // ── 카드 고르기 ──
  var recentC = [], lastK = [];
  function cardMake(g) {
    var r, key, i;
    for (i = 0; i < 8; i++) { r = g.f(); key = g.id + '|' + (r.c || '') + '|' + (r.q || r.l + '|' + r.r); if (recentC.indexOf(key) < 0) break; }
    recentC.push(key); if (recentC.length > 40) recentC.shift();
    ['c', 'q', 'l', 'r', 'why'].forEach(function (k) { if (r[k]) r[k] = tidy(r[k]); });
    r.gid = g.id; r.u = g.u; r.k = g.k; r.lv = g.lv; return r;
  }
  // scope: '전체' · 교과 · 단원.  o = { kinds: 'vcs' 가운데 쓸 것, lv: 수 또는 함수(단원 id) → 그 단원에서 허용할 가장 높은 단계, avoid: [gid…] }
  function card(scope, o) {
    o = o || {}; var kinds = o.kinds || 'vcs', all = [], list = [], us = unitsOf(scope); if (!us.length) us = UNITS;
    us.forEach(function (u) { var mx = typeof o.lv === 'function' ? o.lv(u.id) : (o.lv || 3); (KC[u.id] || []).forEach(function (g) { if (kinds.indexOf(g.k) < 0) return; all.push(g); if (g.lv <= mx) list.push(g); }); });
    if (!list.length) list = all; if (!list.length) list = KCL.filter(function (g) { return kinds.indexOf(g.k) >= 0; }); if (!list.length) list = KCL;
    var fresh = list.filter(function (g) { return lastK.indexOf(g.id) < 0 && (!o.avoid || o.avoid.indexOf(g.id) < 0); }); if (!fresh.length) fresh = list;
    // 치기 5 : 가르기 3 : 긋기 3 의 비율로 종류부터 고른다(있는 종류 안에서)
    var W = { v: 5, c: 3, s: 3 }, tot = 0, by = {}, k, x; fresh.forEach(function (g) { (by[g.k] = by[g.k] || []).push(g); });
    for (k in by) tot += W[k]; x = R() * tot; for (k in by) { x -= W[k]; if (x < 0) break; }
    var g = pick(by[k]); lastK.push(g.id); if (lastK.length > Math.max(1, Math.min(8, Math.floor(list.length / 2)))) lastK.shift();
    return cardMake(g);
  }
  function cardById(gid) { for (var i = 0; i < KCL.length; i++) if (KCL[i].id === gid) return cardMake(KCL[i]); return null; }
  // ══════════ 받아치기 카드 끝 ══════════

  window.MathGen = { fig: fig, UNITS: UNITS, G: G, gen: gen, byId: byId, unit: unit, same: same, parse: parse, val: val, tree: tree, num: num, amk: amk, Q: Q, qs: qs, C: C, P: P, fact: fact, pv: pv, pd: pd, cards: KC, cardList: KCL, card: card, cardById: cardById };
})();
