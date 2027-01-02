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
      else if (it.t === 'r' && !it.k) { var r = tval(it.r); if (!r || !push(vsqrt(r))) return null; }
      else return null;
    }
    if (num && !push(vnum(num))) return null;
    if (!acc) return null;
    return neg ? V(-acc.s, acc.n, acc.d) : acc;
  }
  // 답 문자열("3/4", "-2", "0.5", "2√3", "√3/2", "√(1/2)") → 나무
  // 식으로 쓰는 답: 거듭제곱 P(밑,지수) · 로그 L(밑,진수)(밑을 비우면 상용로그) · 거듭제곱근 R(근지수,안) · π · 덧셈과 뺄셈 · {7/2}L(2,3) 처럼 분수를 묶어 곱하기
  function tree(str) {
    var s = String(str).replace(/\s+/g, '').replace(/-/g, '−'), p = 0;
    function args() { var x = expr(); if (s.charAt(p) !== ',') throw 0; p++; var y = expr(); if (s.charAt(p) !== ')') throw 0; p++; return [x, y]; }
    function prod() {
      var o = [], g;
      while (p < s.length) {
        var c = s.charAt(p);
        if (/[0-9.π]/.test(c)) { o.push(c); p++; }
        else if (c === '√') {
          p++; var r = [];
          if (s.charAt(p) === '(') { p++; r = expr(); if (s.charAt(p) !== ')') throw 0; p++; }
          else while (p < s.length && /[0-9.]/.test(s.charAt(p))) r.push(s.charAt(p++));
          o.push({ t: 'r', r: r });
        }
        else if (/[PLR]/.test(c) && s.charAt(p + 1) === '(') { p += 2; g = args(); o.push(c === 'P' ? { t: 'p', b: g[0], e: g[1] } : c === 'L' ? { t: 'l', b: g[0], a: g[1] } : { t: 'r', k: g[0], r: g[1] }); }
        else if (c === '{') { p++; g = expr(); if (s.charAt(p) !== '}') throw 0; p++; o = o.concat(g); }
        else break;
      }
      return o;
    }
    function term() { var x = prod(); if (s.charAt(p) === '/') { p++; return [{ t: 'f', n: x, d: prod() }]; } return x; }
    function expr() {
      var o = []; if (s.charAt(p) === '−') { o.push('−'); p++; }
      o = o.concat(term());
      while (s.charAt(p) === '+' || s.charAt(p) === '−') { o.push(s.charAt(p)); p++; var t = term(); if (!t.length) throw 0; o = o.concat(t); }
      return o;
    }
    try { var t = expr(); return p === s.length && t.length ? t : null; } catch (e) { return null; }
  }
  function val(x) { return tval(typeof x === 'string' ? tree(x) : x); }
  // 식으로 쓴 답(지수 · 로그 · 거듭제곱근 · π · 합)은 값을 수로 구해 견준다. 2^(5/2) 과 4√2 처럼 꼴이 달라도 값이 같으면 같은 답이다.
  function nval(seq) {
    if (!seq || !seq.length) return NaN;
    var tot = 0, sgn = 1, term = null, num = '', i, it, x;
    function mul(v) { term = term === null ? v : term * v; }
    function flush() { if (num) { mul(/^(\d+\.?\d*|\.\d+)$/.test(num) ? parseFloat(num) : NaN); num = ''; } }
    function close() { flush(); if (term === null) return false; tot += sgn * term; term = null; return true; }
    for (i = 0; i < seq.length; i++) {
      it = seq[i];
      if (typeof it === 'string') {
        if (/^[0-9.]$/.test(it)) num += it;
        else if (it === 'π') { flush(); mul(Math.PI); }
        else if (it === '+' || it === '−' || it === '-') {
          if (i === 0) { if (it === '+') return NaN; sgn = -1; }
          else { if (!close()) return NaN; sgn = it === '+' ? 1 : -1; }
        } else return NaN;
      } else {
        flush();
        if (it.t === 'f') x = nval(it.n) / nval(it.d);
        else if (it.t === 'r') { var r = nval(it.r), k = it.k ? nval(it.k) : 2; x = !(k >= 2 && k === Math.floor(k)) ? NaN : r >= 0 ? Math.pow(r, 1 / k) : k % 2 === 1 ? -Math.pow(-r, 1 / k) : NaN; }
        else if (it.t === 'p') { var pb = nval(it.b), pe = nval(it.e); x = pb > 0 || (pb < 0 && pe === Math.floor(pe)) ? Math.pow(pb, pe) : pb === 0 && pe > 0 ? 0 : NaN; }
        else if (it.t === 'l') { var lb = it.b.length ? nval(it.b) : 10, la = nval(it.a); x = lb > 0 && lb !== 1 && la > 0 ? Math.log(la) / Math.log(lb) : NaN; }
        else return NaN;
        mul(x);
      }
    }
    if (!close()) return NaN;
    return isFinite(tot) ? tot : NaN;
  }
  function ext(x) {
    var t = typeof x === 'string' ? tree(x) : x, f = false;
    (function go(q) { (q || []).forEach(function (it, i) { if (typeof it === 'string') { if (it === '+' || it === 'π' || (i > 0 && (it === '−' || it === '-'))) f = true; } else { if (it.t === 'p' || it.t === 'l' || it.k) f = true; ['n', 'd', 'r', 'k', 'b', 'e', 'a'].forEach(function (k) { if (it[k]) go(it[k]); }); } }); })(t);
    return f;
  }
  function okv(x) { var t = typeof x === 'string' ? tree(x) : x; return !!tval(t) || (ext(t) && isFinite(nval(t))); }
  function same(a, b) {
    var ta = typeof a === 'string' ? tree(a) : a, tb = typeof b === 'string' ? tree(b) : b, x = tval(ta), y = tval(tb);
    if (x && y) return x.s === y.s && x.n === y.n && x.d === y.d;
    if (!ext(ta) && !ext(tb)) return false;
    var p = nval(ta), q = nval(tb);
    return isFinite(p) && isFinite(q) && Math.abs(p - q) <= 1e-9 * Math.max(1, Math.abs(p), Math.abs(q));
  }
  function num(x) { var q = val(x); return q ? q.s * Math.sqrt(Number(q.n) / Number(q.d)) : nval(typeof x === 'string' ? tree(x) : x); }
  // 답 나무 → 표기(HTML)
  function tmk(t) { return t.map(function (it) { return typeof it === 'string' ? it : it.t === 'f' ? fr(tmk(it.n), tmk(it.d)) : it.t === 'p' ? tmk(it.b) + '<sup>' + tmk(it.e) + '</sup>' : it.t === 'l' ? 'log' + (it.b.length ? '<sub>' + tmk(it.b) + '</sub>' : '') + ' ' + tmk(it.a) + ' ' : (it.k ? '<sup>' + tmk(it.k) + '</sup>' : '') + rt(tmk(it.r)); }).join(''); }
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
  function pob(c, x) { var s = poly(c, x); return s.indexOf(' + ') < 0 && s.indexOf(' ' + M + ' ') < 0 && s.charAt(0) !== M ? s : par(s); }   // lim · Σ · ∫ 뒤의 다항식: 양의 항 하나뿐이면 괄호를 쓰지 않는다
  /* 차례로 이어지는 항 t 를 op 로 잇는다. 줄일 항이 둘 이상일 때만 앞의 hd개 다음에 줄임표를 쓰고, 아니면 다 쓴다("₂C₂ + ₃C₂ + ₄C₂ + … + ₅C₂" 는 줄인 것이 없다). 점검: test/check_dots.js */
  function dotted(t, op, hd) { return t.length < hd + 3 ? t.join(op) : t.slice(0, hd).concat(['…', t[t.length - 1]]).join(op); }
  function upto(a, b, f) { var t = [], i; for (i = a; i <= b; i++) t.push(f ? f(i) : String(i)); return t; }
  function cnr(n, r, ch) { return '<sub>' + n + '</sub>' + (ch || 'C') + '<sub>' + r + '</sub>'; }
  function ln(b, x) { return 'log<sub>' + b + '</sub>' + ' ' + x; }
  function sb(x, i) { return x + '<sub>' + i + '</sub>'; }
  function segm(s) { return '<span class="up">' + s + '</span>\u0304'; }           // 선분의 길이: 글자 위에 줄을 긋는다
  function up(s) { return '<span class="up">' + s + '</span>'; }                 // 점 P, 주머니 A 처럼 곧게 쓰는 글자
  function psub(c, a) {   // 다항식에 x = a 를 넣은 식. 계수와 수 사이에 곱셈표를 쓰고, 음수만 괄호에 넣는다
    var A = a < 0 ? par(sg(a)) : String(a), out = '';
    for (var k = c.length - 1; k >= 0; k--) {
      if (!c[k]) continue;
      var m = Math.abs(c[k]), t = k === 0 ? String(m) : (m === 1 ? '' : m + ' × ') + A + (k > 1 ? sup(k) : '');
      out += out ? (c[k] < 0 ? ' ' + M + ' ' : ' + ') + t : (c[k] < 0 ? M : '') + t;
    }
    return out || '0';
  }
  function pn(n) { return n < 0 ? par(sg(n)) : String(n); }                     // 음수만 괄호
  function co(n) { return n === 1 ? '' : n === -1 ? M : sg(n); }                // 문자 앞 계수 (1 은 생략)
  // 구간마다 식이 다른 함수: rows = [[식, 조건], …]
  /* 귀납적으로 정의된 수열을 묻는 글: "수열 {aₙ} 이 a₁ = … 이고, 모든 자연수 n 에 대하여 … 을 만족시킬 때, aₖ 의 값은?" */
  function recq(head, rule, k) { return '수열 {' + sb(v('a'), v('n')) + '} 이 ' + head + ' 이고, 모든 자연수 ' + v('n') + ' 에 대하여 ' + rule + ' 을 만족시킬 때, ' + sb(v('a'), k) + ' 의 값은?'; }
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
    var m; do { m = ri(1, n + 1); } while (m % n === 0 || Math.pow(k, m) > 125);
    var base = Math.pow(k, n), val = Math.pow(k, m);
    return { q: base + sup(fr(m, n)) + ' 의 값은?', a: String(val), p: { base: base, m: m, n: n },
      hint: base + ' 를 ' + k + sup(n) + ' 으로 바꿔 봐.',
      sol: [base + sup(fr(m, n)) + ' = (' + k + sup(n) + ')' + sup(fr(m, n)) + ' = ' + k + sup(n + '×' + fr(m, n)) + ' = ' + k + sup(m) + ' = ' + val] };
  });
  add('A1', 'logsum', 2, function () {
    var b, s, s2, i, j, x, y, z;
    do { b = pick([2, 3]); s = pick(b === 2 ? [3, 5] : [2, 5]); s2 = pick(b === 2 ? [3, 5, 7] : [2, 4, 7]); i = ri(1, 3); j = ri(0, 2); x = Math.pow(b, i) * s; y = Math.pow(b, j) * s2; z = s * s2; } while (x === z || x * y > 120);      // 진수의 곱이 120 을 넘지 않게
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
    var b, m, e; do { b = pick([2, 2, 3]); m = ri(2, b === 2 ? 4 : 3); e = ri(2, b === 2 ? 6 : 4); } while (e === m);
    var x = Math.pow(b, m), y = Math.pow(b, e), t = Q(e, m);
    return { q: ln(x, y) + ' 의 값은?', a: qs(t), p: { x: x, y: y },
      hint: '밑과 진수를 모두 ' + b + '의 거듭제곱으로.',
      sol: [ln(x, y) + ' = ' + fr(ln(b, y), ln(b, x)) + ' = ' + fr(e, m) + (t.d === m ? '' : ' = ' + fq(t))] };
  });
  add('A1', 'rpow', 2, function () {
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
    var b, k, x, rhs; do { b = pick([2, 2, 3, 5]); k = ri(1, 4); x = ri(1, 4); rhs = Math.pow(b, x + k); } while (rhs > 128);
    return { q: '방정식 ' + b + sup(X + ' + ' + k) + ' = ' + rhs + ' 을 만족시키는 실수 ' + X + ' 의 값은?', a: String(x), p: { b: b, k: k, rhs: rhs },
      hint: rhs + ' 를 ' + b + '의 거듭제곱으로.', sol: [rhs + ' = ' + b + sup(x + k) + ' 이므로 ' + X + ' + ' + k + ' = ' + (x + k), '따라서 ' + X + ' = ' + x] };
  });
  add('A2', 'max', 2, function () {
    var p = ri(-2, 2), q = ri(-5, 5), a = ri(-1, 1), b = a + ri(2, 3);
    var val = Math.pow(2, b - p) + q;
    if (b - p < 0) return G.A2[1].f();
    return { q: sg(a) + ' ≤ ' + X + ' ≤ ' + b + ' 에서 함수 ' + v('y') + ' = 2' + sup(X + (p ? (p > 0 ? ' ' + M + ' ' + p : ' + ' + (-p)) : '')) + (q ? (q > 0 ? ' + ' + q : ' ' + M + ' ' + (-q)) : '') + ' 의 최댓값은?',
      a: String(val), p: { p: p, q: q, b: b }, hint: '밑이 1보다 크면 ' + X + ' 의 값이 증가할 때 ' + v('y') + ' 의 값도 증가해. 최댓값은 구간의 오른쪽 끝에서 나와.',
      sol: ['밑 2 가 1 보다 크므로 ' + X + ' 의 값이 증가하면 ' + v('y') + ' 의 값도 증가한다. ' + X + ' = ' + b + ' 일 때 최댓값을 가진다.', '최댓값은 2' + sup(b - p) + (q ? pm(q) : '') + ' = ' + sg(val)] };
  });
  add('A2', 'ineq', 2, function () {
    var b = pick([2, 3]), k = ri(1, 3), rhs = Math.pow(b, k);
    // (1/b)^x > b^k  →  x < -k → 가장 큰 정수 -k-1
    return { q: '부등식 ' + par(fr(1, b)) + sup(X) + ' &gt; ' + rhs + ' 을 만족시키는 정수 ' + X + ' 의 최댓값은?', a: String(-k - 1), p: { b: b, k: k },
      hint: par(fr(1, b)) + sup(X) + ' = ' + b + sup(M + X) + ' 으로 바꿔 봐.',
      sol: [b + sup(M + X) + ' &gt; ' + b + sup(k) + ' 에서 밑이 1보다 크므로 ' + M + X + ' &gt; ' + k, X + ' &lt; ' + M + k + ' 이므로 정수 ' + X + ' 의 최댓값은 ' + sg(-k - 1)] };
  });
  add('A2', 'logcnt', 3, function () {
    var a = ri(-3, 3), m = ri(1, 2), k = m + ri(1, 2);
    var lo = a + Math.pow(2, m), hi = a + Math.pow(2, k), cnt = hi - lo;
    return { q: '부등식 ' + m + ' &lt; ' + ln(2, a ? par(X + (a > 0 ? ' ' + M + ' ' + a : ' + ' + (-a))) : X) + ' ≤ ' + k + ' 을 만족시키는 정수 ' + X + ' 의 개수는?',
      a: String(cnt), p: { a: a, m: m, k: k }, hint: '진수 조건과 함께, 2' + sup(v('m')) + ' &lt; (진수) ≤ 2' + sup(v('k')) + ' 꼴로 바꿔.',
      sol: ['밑 2 가 1 보다 크므로 2' + sup(m) + ' &lt; ' + X + (a ? (a > 0 ? ' ' + M + ' ' + a : ' + ' + (-a)) : '') + ' ≤ 2' + sup(k) + ' 이고, 이때 진수는 양수이다.', '즉 ' + sg(lo) + ' &lt; ' + X + ' ≤ ' + sg(hi), '정수 ' + X + ' 는 ' + sg(lo + 1) + ' 부터 ' + sg(hi) + ' 까지 ' + cnt + '개'] };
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
      sol: [v('M') + ' = |' + a + '|' + (c ? pm(c) : '') + ' = ' + Mx + ', ' + v('m') + ' = ' + M + '|' + a + '|' + (c ? pm(c) : '') + ' = ' + mn, '따라서 ' + v('M') + v('m') + ' = ' + Mx * mn] };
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
  add('A4', 'cos', 3, function () {
    var o = pick([[3, 8, 60, 7], [5, 8, 60, 7], [8, 15, 60, 13], [7, 15, 60, 13], [5, 21, 60, 19], [16, 21, 60, 19], [3, 5, 120, 7], [7, 8, 120, 13], [5, 16, 120, 19], [6, 10, 120, 14], [6, 16, 60, 14]]);
    var c = o[2] === 60 ? '1/2' : '−1/2';
    return { q: '삼각형 ABC 에서 ' + v('b') + ' = ' + o[0] + ', ' + v('c') + ' = ' + o[1] + ', A = ' + o[2] + '° 일 때, ' + v('a') + ' 의 값은?', a: String(o[3]), p: { b: o[0], c: o[1], A: o[2] },
      hint: '코사인법칙 ' + v('a') + sup(2) + ' = ' + v('b') + sup(2) + ' + ' + v('c') + sup(2) + ' ' + M + ' 2' + v('b') + v('c') + ' cos ' + v('A') + ' 를 써.',
      sol: [v('a') + sup(2) + ' = ' + o[0] + sup(2) + ' + ' + o[1] + sup(2) + ' ' + M + ' 2·' + o[0] + '·' + o[1] + '·cos ' + o[2] + '°', v('a') + sup(2) + ' = ' + o[0] * o[0] + ' + ' + o[1] * o[1] + ' ' + M + ' 2·' + o[0] + '·' + o[1] + '·' + par((o[2] === 60 ? '' : M) + fr(1, 2)) + ' = ' + o[3] * o[3], v('a') + ' &gt; 0 이므로 ' + v('a') + ' = ' + o[3]] };
  });
  add('A4', 'cosA', 3, function () {
    var a, b, c; do { a = ri(3, 9); b = ri(3, 9); c = ri(3, 9); } while (a >= b + c || b >= a + c || c >= a + b || (b * b + c * c - a * a) === 0);
    var r = Q(b * b + c * c - a * a, 2 * b * c);
    return { q: '삼각형 ABC 에서 ' + v('a') + ' = ' + a + ', ' + v('b') + ' = ' + b + ', ' + v('c') + ' = ' + c + ' 일 때, cos A 의 값은?', a: qs(r), p: { a: a, b: b, c: c },
      hint: 'cos ' + v('A') + ' = ' + fr(v('b') + sup(2) + ' + ' + v('c') + sup(2) + ' ' + M + ' ' + v('a') + sup(2), '2' + v('b') + v('c')) + ' 를 써.',
      sol: ['cos ' + v('A') + ' = ' + fr(b + sup(2) + ' + ' + c + sup(2) + ' ' + M + ' ' + a + sup(2), '2·' + b + '·' + c) + ' = ' + (r.n < 0 ? M : '') + fr(Math.abs(b * b + c * c - a * a), 2 * b * c) + (r.d === 2 * b * c ? '' : ' = ' + fq(r))] };
  });
  add('A4', 'area', 2, function () {
    var b, c, A = pick([30, 150]); do { b = ri(3, 10); c = ri(3, 10); } while (b * c % 4 || b * c > 80);
    return { q: '삼각형 ABC 에서 ' + v('b') + ' = ' + b + ', ' + v('c') + ' = ' + c + ', A = ' + A + '° 일 때, 삼각형 ABC 의 넓이는?', a: qs(Q(b * c, 4)), p: { b: b, c: c, A: A },
      hint: '넓이는 ' + fr(1, 2) + v('b') + v('c') + ' sin ' + v('A') + ' 야.',
      sol: ['넓이는 ' + fr(1, 2) + '·' + b + '·' + c + '·sin ' + A + '° = ' + fr(1, 2) + '·' + b * c + '·' + fr(1, 2) + ' = ' + fq(Q(b * c, 4))] };
  });
  var SINV = { 30: '1/2', 45: '√2/2', 60: '√3/2', 90: '1', 120: '√3/2', 135: '√2/2', 150: '1/2' };
  add('A4', 'sinb', 3, function () {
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
    var a, r, k, i = 2, j = 5, ai, aj, ak;
    do { a = nz(-3, 3); r = pick([2, -2, 3]); k = pick([3, 4, 6]); ai = a * Math.pow(r, i - 1); aj = a * Math.pow(r, j - 1); ak = a * Math.pow(r, k - 1); } while (Math.abs(aj) > 100 || Math.abs(ak) > 100);
    return { q: '모든 항이 실수인 등비수열 {' + v('a') + '<sub>' + v('n') + '</sub>} 에서 ' + v('a') + '<sub>2</sub> = ' + sg(ai) + ', ' + v('a') + '<sub>5</sub> = ' + sg(aj) + ' 일 때, ' + v('a') + '<sub>' + k + '</sub> 의 값은?',
      a: String(ak), p: { a: a, r: r, k: k }, hint: fr(sb(v('a'), 5), sb(v('a'), 2)) + ' = ' + v('r') + sup(3) + ' 을 이용해.',
      sol: ['공비를 ' + v('r') + ' 라 하면 ' + v('r') + sup(3) + ' = ' + fr(sg(aj), sg(ai)) + ' = ' + r * r * r + ' 이고, ' + v('r') + ' 는 실수이므로 ' + v('r') + ' = ' + sg(r), '따라서 ' + sb(v('a'), k) + ' = ' + sb(v('a'), 2) + v('r') + (k > 3 ? sup(k - 2) : '') + ' = ' + sg(ai) + '·' + pn(r) + (k > 3 ? sup(k - 2) : '') + ' = ' + ak] };
  });
  add('A5', 'sum', 3, function () {
    var a = ri(-3, 6), d = nz(-2, 4), n = ri(6, 12), S = n * (2 * a + (n - 1) * d) / 2;
    return { q: '첫째항이 ' + sg(a) + ', 공차가 ' + sg(d) + ' 인 등차수열의 첫째항부터 제' + n + '항까지의 합은?', a: String(S), p: { a: a, d: d, n: n, g: 0 },
      hint: sb(v('S'), v('n')) + ' = ' + fr(v('n') + '{2' + v('a') + ' + (' + v('n') + ' ' + M + ' 1)' + v('d') + '}', 2) + ' 를 써.', sol: [sb(v('S'), n) + ' = ' + fr(n + '{2·' + pn(a) + ' + ' + (n - 1) + '·' + pn(d) + '}', 2) + ' = ' + S] };
  });
  add('A5', 'gesum', 3, function () {
    var a2 = ri(1, 3), r = pick([2, 3]), n2 = r === 2 ? ri(4, 7) : ri(3, 5), S2 = a2 * (Math.pow(r, n2) - 1) / (r - 1);
    return { q: '첫째항이 ' + a2 + ', 공비가 ' + r + ' 인 등비수열의 첫째항부터 제' + n2 + '항까지의 합은?', a: String(S2), p: { a: a2, r: r, n: n2, g: 1 },
      hint: sb(v('S'), v('n')) + ' = ' + fr(v('a') + '(' + v('r') + sup(v('n')) + ' ' + M + ' 1)', v('r') + ' ' + M + ' 1') + ' 을 써.', sol: [sb(v('S'), n2) + ' = ' + fr(a2 === 1 ? r + sup(n2) + ' ' + M + ' 1' : a2 + '(' + r + sup(n2) + ' ' + M + ' 1)', r + ' ' + M + ' 1') + ' = ' + S2] };
  });
  add('A6', 'lin', 1, function () {
    // 직접 더해 봐도 금방 되는 크기만: 항이 셋~다섯이거나, 항이 열이면 k 앞의 수는 1
    var n = pick([3, 4, 5, 5, 10]), a = n === 10 ? 1 : pick([1, 2, 2, 3]), b = nz(-3, 3), h = n * (n + 1) / 2, S = a * h + b * n;
    return { q: sig(v('k') + '=1', n, pob([b, a], v('k'))) + ' 의 값은?', a: String(S), p: { a: a, b: b, n: n },
      hint: sig(v('k') + '=1', v('n'), v('k')) + ' = ' + fr(v('n') + '(' + v('n') + ' + 1)', 2) + ' 이고, 상수의 합은 (상수) × (항의 개수) 야.',
      sol: [sig(v('k') + '=1', n, v('k')) + ' = ' + fr(n + ' × ' + (n + 1), 2) + ' = ' + h, sig(v('k') + '=1', n, pn(b)) + ' = ' + pn(b) + ' × ' + n + ' = ' + sg(b * n), '(주어진 식) = ' + (a === 1 ? h : a + ' × ' + h) + pm(b * n) + ' = ' + sg(S)] };
  });
  add('A6', 'prop', 2, function () {
    var n, S, p, q; do { n = ri(5, 10); S = ri(-4, 12); p = nz(-2, 3); q = nz(-3, 4); } while (!S || Math.abs(p * S + q * n) > 50);
    return { q: '수열 {' + sb(v('a'), v('n')) + '} 에 대하여 ' + sig(v('k') + '=1', n, v('a') + '<sub>' + v('k') + '</sub>') + ' = ' + sg(S) + ' 일 때, ' + sig(v('k') + '=1', n, par(poly([q, p], v('a') + '<sub>' + v('k') + '</sub>'))) + ' 의 값은?',
      a: String(p * S + q * n), p: { n: n, S: S, p: p, q: q }, hint: 'Σ 는 쪼갤 수 있어. 상수의 합은 (상수) × (항의 개수) 야.',
      sol: ['(주어진 식) = ' + co(p) + sig(v('k') + '=1', n, sb(v('a'), v('k'))) + (q ? ' + ' + sig(v('k') + '=1', n, pn(q)) : ''), '(주어진 식) = ' + sg(p) + '·' + pn(S) + (q ? ' + ' + pn(q) + '·' + n : '') + ' = ' + (p * S + q * n)] };
  });
  add('A6', 'sq', 2, function () {
    var n = pick([3, 4, 4, 5]), c = n === 5 ? 0 : ri(-2, 2), S = n * (n + 1) * (2 * n + 1) / 6 + c * n * (n + 1) / 2;
    return { q: sig(v('k') + '=1', n, pob([0, c, 1], v('k'))) + ' 의 값은?', a: String(S), p: { n: n, c: c },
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
    var a, p, q, n, x, i; do { a = ri(1, 4); p = pick([2, 2, 3]); q = nz(-2, 3); n = p === 3 ? 3 : pick([3, 4]); x = a; for (i = 1; i < n; i++) x = p * x + q; } while (p * a + q <= a || x > 40);
    return { q: recq(v('a') + '<sub>1</sub> = ' + a, v('a') + '<sub>' + v('n') + '+1</sub> = ' + p + v('a') + '<sub>' + v('n') + '</sub>' + pm(q), n), a: String(x), p: { a: a, p: p, q: q, n: n },
      hint: v('n') + ' = 1, 2' + (n > 3 ? ', 3 을' : ' 를') + ' 차례로 넣어.', sol: (function () { var s = [], y = a; for (var i = 1; i < n; i++) { var z = p * y + q; s.push(v('a') + '<sub>' + (i + 1) + '</sub> = ' + p + ' × ' + y + pm(q) + ' = ' + z); y = z; } return s; })() };
  });
  add('A7', 'rec2', 2, function () {
    var a = ri(1, 5), m = pick([5, 6, 7, 8, 11]), val = a + m * (m - 1) / 2;
    return { q: recq(v('a') + '<sub>1</sub> = ' + a, v('a') + '<sub>' + v('n') + '+1</sub> = ' + v('a') + '<sub>' + v('n') + '</sub> + ' + v('n'), m), a: String(val), p: { a: a, m: m },
      hint: 'a_m = a₁ + (1 + 2 + … + (m−1)).', sol: [v('a') + '<sub>' + m + '</sub> = ' + a + ' + ' + sig(v('k') + '=1', m - 1, v('k')) + ' = ' + a + ' + ' + fr((m - 1) + '·' + m, 2) + ' = ' + val] };
  });
  add('A7', 'rec3', 3, function () {
    var a = ri(3, 15), k = ri(5, 7), x = a, path = [x];
    for (var i = 1; i < k; i++) { x = x % 2 === 0 ? x / 2 : x + 3; path.push(x); }
    return { q: recq(v('a') + '<sub>1</sub> = ' + a, sb(v('a'), v('n') + '+1') + ' = ' + cases([[fr(sb(v('a'), v('n')), 2), '(' + sb(v('a'), v('n')) + ' 이 짝수)'], [sb(v('a'), v('n')) + ' + 3', '(' + sb(v('a'), v('n')) + ' 이 홀수)']]), k),
      a: String(x), p: { a: a, k: k }, hint: '짝수인지 홀수인지 확인하며 하나씩 구해.', sol: [sb(v('a'), 1) + ' 부터 차례로 구하면 ' + path.join(', ')] };
  });

  /* ── 교과서 중단원 마무리 · 대단원 평가 유형: 등차수열과 등비수열 · 수열의 합 · 수학적 귀납법 (2027-01-01, tools/fit_gens_a57.js) ── */
  function sn_(i) { return sb(v('S'), i); }
  function seq_(x) { return '{' + sb(v(x || 'a'), v('n')) + '}'; }
  function gcd_(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a; }
  add('A5', 'mult34', 3, function () {
    var o = pick([[50, 3, 4], [30, 2, 3], [40, 3, 5], [60, 4, 6], [40, 2, 5], [50, 4, 6]]), N = o[0], p = o[1], q = o[2], l = p * q / gcd_(p, q);
    var S = function (m) { var c = Math.floor(N / m); return { c: c, last: c * m, s: m * c * (c + 1) / 2 }; }, A = S(p), B = S(q), C = S(l), ans = A.s + B.s - C.s;
    var ln = function (m, T) { return m + ' 의 배수는 ' + (T.c <= 3 ? upto(1, T.c, function (i) { return String(i * m); }).join(', ') : m + ', ' + 2 * m + ', …, ' + T.last) + ' 의 ' + T.c + '개이고, 그 합은 ' + fr(T.c + par(m + ' + ' + T.last), 2) + ' = ' + T.s; };
    return { q: N + ' 이하의 자연수 중에서 ' + p + ' 또는 ' + q + ' 로 나누어떨어지는 수의 합은?', a: String(ans), p: { N: N, p: p, q: q },
      hint: p + ' 의 배수의 합과 ' + q + ' 의 배수의 합을 더하면 ' + l + ' 의 배수를 두 번 더하게 돼. 그만큼 빼야 해.',
      sol: [ln(p, A), ln(q, B), p + ' 과 ' + q + ' 의 공배수인 ' + ln(l, C), '공배수는 두 번 더해졌으므로 구하는 합은 ' + A.s + ' + ' + B.s + ' ' + M + ' ' + C.s + ' = ' + ans] };
  });
  add('A5', 'gesys', 3, function () {
    var a = ri(1, 4), r = pick([2, 3, -2]), A = a * (1 + r * r), B = A * r * r * r, rr = v('r');
    return { q: '공비가 실수인 등비수열 ' + seq_() + ' 에 대하여 ' + an(1) + ' + ' + an(3) + ' = ' + A + ', ' + an(4) + ' + ' + an(6) + ' = ' + sg(B) + ' 일 때, ' + an(1) + ' 의 값은?', a: String(a), p: { A: A, B: B },
      hint: an(4) + ' + ' + an(6) + ' 은 ' + an(1) + ' + ' + an(3) + ' 에 ' + rr + sup(3) + ' 을 곱한 값이야.',
      sol: ['공비를 ' + rr + ' 라 하면 ' + an(4) + ' + ' + an(6) + ' = ' + rr + sup(3) + par(an(1) + ' + ' + an(3)) + ' 이므로 ' + A + rr + sup(3) + ' = ' + sg(B),
        rr + sup(3) + ' = ' + sg(r * r * r) + ' 이고 ' + rr + ' 는 실수이므로 ' + rr + ' = ' + sg(r),
        an(1) + ' + ' + an(3) + ' = ' + an(1) + par('1 + ' + rr + sup(2)) + ' = ' + (1 + r * r) + an(1) + ' = ' + A + ' 이므로 ' + an(1) + ' = ' + a] };
  });
  add('A5', 'ap_gp', 3, function () {
    var o = pick([[13, 6], [10, 4], [5, 2], [10, 3], [15, 6], [17, 4]]), S = o[0], g = o[1] * pick([1, -1]), a = v('a'), b = v('b'), ans = S * S - 2 * g * g, h = fq(Q(S, 2));
    return { q: '세 수 ' + a + ', ' + h + ', ' + b + ' 가 이 순서대로 등차수열을 이루고, 세 수 ' + a + ', ' + sg(g) + ', ' + b + ' 가 이 순서대로 등비수열을 이룰 때, ' + a + sup(2) + ' + ' + b + sup(2) + ' 의 값은?', a: String(ans), p: { S: S, g: g },
      hint: '가운데 수가 등차중항이면 두 배가 양 끝의 합이고, 등비중항이면 제곱이 양 끝의 곱이야.',
      sol: [h + ' 는 ' + a + ' 와 ' + b + ' 의 등차중항이므로 ' + a + ' + ' + b + ' = 2 × ' + h + ' = ' + S,
        sg(g) + ' 은 ' + a + ' 와 ' + b + ' 의 등비중항이므로 ' + a + b + ' = ' + pn(g) + sup(2) + ' = ' + g * g,
        a + sup(2) + ' + ' + b + sup(2) + ' = ' + par(a + ' + ' + b) + sup(2) + ' ' + M + ' 2' + a + b + ' = ' + S * S + ' ' + M + ' ' + 2 * g * g + ' = ' + ans] };
  });
  add('A5', 'pow2ap', 3, function () {
    var o = pick([[1, 2, 4], [1, 2, 5], [1, 1, 6], [2, 1, 5], [0, 2, 5], [3, 1, 4], [2, 2, 4]]), a1 = o[0], d = o[1], n = o[2], f = Math.pow(2, a1), r = Math.pow(2, d), ans = f * (Math.pow(r, n) - 1) / (r - 1), nn = v('n');
    var pw = function (i) { return '2' + sup(an(i)); };
    return { q: '수열 ' + seq_() + ' 이 첫째항이 ' + a1 + ', 공차가 ' + d + ' 인 등차수열일 때, 수열 {' + pw(nn) + '} 의 첫째항부터 제' + n + '항까지의 합은?', a: String(ans), p: { a1: a1, d: d, n: n },
      hint: '이웃한 두 항의 비 ' + pw(nn + '+1') + ' ÷ ' + pw(nn) + ' 를 구해 봐. 지수끼리 빼면 공차가 남아.',
      sol: [pw(nn + '+1') + ' ÷ ' + pw(nn) + ' = 2' + sup(an(nn + '+1') + ' ' + M + ' ' + an(nn)) + ' = 2' + sup(d) + (d === 1 ? '' : ' = ' + r) + ' 로 일정하다.',
        '따라서 수열 {' + pw(nn) + '} 은 첫째항이 2' + sup(a1) + ' = ' + f + ', 공비가 ' + r + ' 인 등비수열이다.',
        '첫째항부터 제' + n + '항까지의 합은 ' + fr((f === 1 ? '' : f) + (f === 1 ? r + sup(n) + ' ' + M + ' 1' : par(r + sup(n) + ' ' + M + ' 1')), r + ' ' + M + ' 1') + ' = ' + ans] };
  });
  add('A5', 'insert', 3, function () {
    var a = ri(1, 6), h = pick([10, 12, 15, 16, 20, 22]), b = 2 * h - a, n0 = ri(3, 9), T = h * (n0 + 2), n = v('n');
    return { q: '두 수 ' + a + ' 와 ' + b + ' 사이에 ' + n + '개의 수를 넣어 만든 등차수열 ' + a + ', ' + an(1) + ', ' + an(2) + ', …, ' + an(n) + ', ' + b + ' 의 모든 항의 합이 ' + T + ' 일 때, ' + n + ' 의 값은?', a: String(n0), p: { a: a, b: b, T: T },
      hint: '항이 모두 몇 개인지부터 세어 봐. 첫째항과 끝항을 알면 합의 공식을 쓸 수 있어.',
      sol: ['이 등차수열은 첫째항이 ' + a + ', 끝항이 ' + b + ' 이고 항의 개수는 ' + n + ' + 2 이다.',
        '모든 항의 합은 ' + fr(par(n + ' + 2') + par(a + ' + ' + b), 2) + ' = ' + h + par(n + ' + 2') + ' 이므로 ' + h + par(n + ' + 2') + ' = ' + T,
        n + ' + 2 = ' + (n0 + 2) + ' 에서 ' + n + ' = ' + n0] };
  });
  add('A5', 'sdiff', 3, function () {
    var r = pick([2, 3]), j = pick([2, 3, 5]), a = ri(1, r === 2 ? 3 : 2), g = (Math.pow(r, j) - 1) / (r - 1), c = a * g, n = v('n'), rr = v('r');
    var terms = dotted(upto(2, j + 1, function (i) { return an(i); }), ' + ', 2), geo = dotted(upto(0, j - 1, function (i) { return i === 0 ? '1' : i === 1 ? String(r) : r + sup(i); }), ' + ', 2);
    return { q: '등비수열 ' + seq_() + ' 의 첫째항부터 제' + n + '항까지의 합 ' + sn_(n) + ' 이 모든 자연수 ' + n + ' 에 대하여 ' + sn_(n + '+' + j) + ' ' + M + ' ' + sn_(n) + ' = ' + c + ' × ' + r + sup(n) + ' 을 만족시킬 때, ' + an(3) + ' 의 값은?', a: String(a * r * r), p: { r: r, j: j, c: c },
      hint: sn_(n + '+' + j) + ' ' + M + ' ' + sn_(n) + ' 은 제' + par(n + ' + 1') + '항부터 이어지는 ' + j + '개 항의 합이야. ' + n + ' 이 1 커지면 이 합은 공비만큼 곱해져.',
      sol: [sn_(n + '+' + j) + ' ' + M + ' ' + sn_(n) + ' 은 ' + an(n + '+1') + ' 부터 ' + an(n + '+' + j) + ' 까지 ' + j + '개 항의 합이다.',
        n + ' 이 1 커지면 이 합은 공비만큼 곱해지고, 우변 ' + c + ' × ' + r + sup(n) + ' 은 ' + r + '배가 되므로 공비는 ' + r + ' 이다.',
        n + ' = 1 을 넣으면 ' + terms + ' = ' + c + ' × ' + r + ' 이고, 좌변은 ' + an(2) + par(geo) + ' = ' + g + an(2) + ' 이므로 ' + an(2) + ' = ' + a * r,
        '따라서 ' + an(3) + ' = ' + a * r + ' × ' + r + ' = ' + a * r * r] };
  });
  add('A5', 'ratioS', 3, function () {
    var md = ri(0, 2), m = md === 1 ? 2 : 3, k = md === 0 ? pick([9, 17, 28, 5]) : md === 1 ? pick([5, 10, 3, 17]) : pick([3, 4, 5]), rr = v('r'), n = v('n'), ans = md === 2 ? (k - 1) * (k - 1) : k - 1;
    var want = md === 2 ? fr(an(7), an(1)) : fr(an(2 * m), an(m)), head = dotted(upto(1, m, function (i) { return an(i); }), ' + ', 3), tail = dotted(upto(m + 1, 2 * m, function (i) { return an(i); }), ' + ', 3);
    return { q: '등비수열 ' + seq_() + ' 의 첫째항부터 제' + n + '항까지의 합 ' + sn_(n) + ' 에 대하여 ' + fr(sn_(2 * m), sn_(m)) + ' = ' + k + ' 일 때, ' + want + ' 의 값은?', a: String(ans), p: { md: md, m: m, k: k },
      hint: sn_(2 * m) + ' 을 앞의 ' + m + '개 항과 뒤의 ' + m + '개 항으로 나눠 봐. 뒤쪽 합은 앞쪽 합에 ' + rr + sup(m) + ' 을 곱한 값이야.',
      sol: ['공비를 ' + rr + ' 라 하면 ' + tail + ' = ' + rr + sup(m) + par(head) + ' 이므로 ' + sn_(2 * m) + ' = ' + sn_(m) + ' + ' + rr + sup(m) + sn_(m) + ' = ' + par('1 + ' + rr + sup(m)) + sn_(m),
        fr(sn_(2 * m), sn_(m)) + ' = 1 + ' + rr + sup(m) + ' = ' + k + ' 에서 ' + rr + sup(m) + ' = ' + (k - 1),
        md === 2 ? want + ' = ' + rr + sup(6) + ' = ' + par(rr + sup(3)) + sup(2) + ' = ' + (k - 1) + sup(2) + ' = ' + ans : want + ' = ' + rr + sup(m) + ' = ' + ans] };
  });
  add('A5', 'gepos', 3, function () {
    var o = pick([[2, 27, 5, 0, 3, 6], [1, 2, 3, 1, 2, 7], [2, 4, 4, 1, 3, 6], [3, 5, 4, 1, 2, 7], [1, 48, 2, 0, 2, 5], [2, 32, 3, 0, 2, 8]]), i = o[0], A = o[1], j = o[2], upw = o[3], c = o[4], m = o[5], t = (m - i) / 2, ans = upw ? A * Math.pow(c, t) : A / Math.pow(c, t), rr = v('r');
    var r2 = upw ? String(c) : fr(1, c), rel = an(j + 2) + ' = ' + (upw ? c : fr(1, c)) + an(j);
    return { q: '모든 항이 양수인 등비수열 ' + seq_() + ' 에 대하여 ' + an(i) + ' = ' + A + ', ' + rel + ' 일 때, ' + an(m) + ' 의 값은?', a: String(ans), p: { i: i, A: A, upw: upw, c: c, m: m },
      hint: an(j + 2) + ' 는 ' + an(j) + ' 에 ' + rr + sup(2) + ' 을 곱한 값이야. ' + rr + ' 를 따로 구하지 않고 ' + rr + sup(2) + ' 만 써도 돼.',
      sol: ['공비를 ' + rr + ' 라 하면 ' + an(j + 2) + ' = ' + an(j) + rr + sup(2) + ' 이므로 ' + rr + sup(2) + ' = ' + r2,
        an(m) + ' = ' + an(i) + rr + sup(m - i) + ' = ' + an(i) + (t === 1 ? rr + sup(2) : par(rr + sup(2)) + sup(t)),
        '따라서 ' + an(m) + ' = ' + A + ' × ' + (t === 1 ? r2 : (upw ? c : par(r2)) + sup(t)) + ' = ' + ans] };
  });
  add('A5', 'which', 2, function () {
    var n = v('n'), md = ri(0, 1), b, c, n0, V, gen, sol;
    if (md === 0) { b = pick([2, 3]); c = ri(1, 5); n0 = b === 2 ? ri(4, 6) : ri(3, 4); V = Math.pow(b, n0) - c; gen = b + sup(n) + ' ' + M + ' ' + c;
      sol = [b + sup(n) + ' ' + M + ' ' + c + ' = ' + V + ' 에서 ' + b + sup(n) + ' = ' + (V + c), (V + c) + ' = ' + b + sup(n0) + ' 이므로 ' + n + ' = ' + n0 + ', 곧 제' + n0 + '항이다.']; }
    else { c = ri(1, 4); n0 = ri(4, 8); V = n0 * n0 + c * n0; gen = poly([0, c, 1], n);
      sol = [gen + ' = ' + V + ' 에서 ' + poly([-V, c, 1], n) + ' = 0', par(n + ' ' + M + ' ' + n0) + par(n + ' + ' + (n0 + c)) + ' = 0 이고 ' + n + ' 은 자연수이므로 ' + n + ' = ' + n0 + ', 곧 제' + n0 + '항이다.']; }
    return { q: '수열 ' + seq_() + ' 의 일반항이 ' + an(n) + ' = ' + gen + ' 일 때, ' + V + ' 는 이 수열의 제몇 항인가?', a: String(n0), p: { md: md, b: b || 0, c: c, V: V },
      hint: an(n) + ' = ' + V + ' 로 놓고 ' + n + ' 에 대한 방정식을 풀어.', sol: sol };
  });
  add('A5', 'saving', 3, function () {
    var o = pick([[5, '1.05', '1.6', 10, 0], [5, '1.05', '1.6', 20, 0], [5, '1.05', '1.6', 50, 0], [2, '1.02', '1.2', 10, 0], [2, '1.02', '1.2', 50, 0], [5, '1.05', '1.6', 10, 1], [5, '1.05', '1.6', 30, 1]]), pc = o[0], R1 = o[1], P10 = o[2], A = o[3], end = o[4];
    var dn = (+R1 - 1).toFixed(2), up1 = (+P10 - 1).toFixed(1), ans = Math.round(A * (end ? 1 : +R1) * (+P10 - 1) / (+R1 - 1)), pw = function (e) { return A + ' × ' + R1 + (e === 1 ? '' : sup(e)); }, first = end ? String(A) : pw(1);
    return { q: '연이율 ' + pc + '%, 1년마다 복리로 매년 ' + (end ? '말' : '초') + '에 ' + A + '만 원씩 10년 동안 적립할 때, 10년째 말의 적립금의 원리합계는 몇 만 원인가? (단, ' + R1 + sup(10) + ' = ' + P10 + ' 으로 계산한다.)', a: String(ans), p: { R: +R1, P: +P10, A: A, end: end },
      hint: '넣은 돈마다 이자가 붙는 햇수가 달라. 맨 처음 넣은 돈과 맨 나중에 넣은 돈이 각각 얼마가 되는지 써 봐.',
      sol: [end ? '첫해 말에 넣은 ' + A + '만 원은 9년 동안 이자가 붙어 ' + pw(9) + ' (만 원) 이 되고, 10년째 말에 넣은 ' + A + '만 원은 그대로 ' + A + ' (만 원) 이다.' : '첫해 초에 넣은 ' + A + '만 원은 10년 동안 이자가 붙어 ' + pw(10) + ' (만 원) 이 되고, 10년째 초에 넣은 ' + A + '만 원은 ' + pw(1) + ' (만 원) 이 된다.',
        '원리합계는 ' + (end ? A + ' + ' + pw(1) + ' + … + ' + pw(9) : pw(1) + ' + ' + pw(2) + ' + … + ' + pw(10)) + ' 이다.',
        '이것은 첫째항이 ' + first + ', 공비가 ' + R1 + ', 항의 개수가 10 인 등비수열의 합이다.',
        fr(first + ' × ' + par(R1 + sup(10) + ' ' + M + ' 1'), R1 + ' ' + M + ' 1') + ' = ' + fr(first + ' × ' + up1, dn) + ' = ' + ans + ' (만 원)'] };
  });
  add('A5', 'ap3', 3, function () {
    var o = pick([[2, 3], [3, 2], [4, 3], [1, 2], [3, 4], [5, 2], [2, 1], [4, 1]]), b0 = o[0], d0 = o[1], s = 3 * b0, pr = b0 * (b0 * b0 - d0 * d0), ans = 3 * b0 * b0 + 2 * d0 * d0, a = v('a'), b = v('b'), c = v('c'), d = v('d');
    return { q: '세 수 ' + a + ', ' + b + ', ' + c + ' 가 이 순서대로 등차수열을 이루고 ' + a + ' + ' + b + ' + ' + c + ' = ' + s + ', ' + a + b + c + ' = ' + sg(pr) + ' 일 때, ' + a + sup(2) + ' + ' + b + sup(2) + ' + ' + c + sup(2) + ' 의 값은?', a: String(ans), p: { s: s, pr: pr },
      hint: b + ' 가 등차중항이니까 ' + a + ' + ' + c + ' = 2' + b + ' 야. 합에서 ' + b + ' 부터 구하고, 세 수를 ' + b + ' ' + M + ' ' + d + ', ' + b + ', ' + b + ' + ' + d + ' 로 놓아.',
      sol: [b + ' 가 ' + a + ' 와 ' + c + ' 의 등차중항이므로 ' + a + ' + ' + c + ' = 2' + b + ' 이고, ' + a + ' + ' + b + ' + ' + c + ' = 3' + b + ' = ' + s + ' 에서 ' + b + ' = ' + b0,
        '공차를 ' + d + ' 라 하면 ' + a + ' = ' + b0 + ' ' + M + ' ' + d + ', ' + c + ' = ' + b0 + ' + ' + d + ' 이므로 ' + a + b + c + ' = ' + b0 + par(b0 * b0 + ' ' + M + ' ' + d + sup(2)) + ' = ' + sg(pr),
        b0 * b0 + ' ' + M + ' ' + d + sup(2) + ' = ' + sg(pr / b0) + ' 에서 ' + d + sup(2) + ' = ' + d0 * d0,
        a + sup(2) + ' + ' + b + sup(2) + ' + ' + c + sup(2) + ' = ' + par(b0 + ' ' + M + ' ' + d) + sup(2) + ' + ' + b0 + sup(2) + ' + ' + par(b0 + ' + ' + d) + sup(2) + ' = ' + 3 * b0 * b0 + ' + 2' + d + sup(2) + ' = ' + ans] };
  });
  add('A6', 'sysab', 3, function () {
    var n = pick([10, 15, 20]), A0 = nz(-4, 6), B0 = ri(1, 8), c = pick([2, 3]), P = B0 - A0, Qv = A0 + c * B0, k = v('k'), ak = an(k), bk = sb(v('b'), k), want = pick([0, 1]), A = v('A'), B = v('B');
    var Sg = function (body) { return sig(k + '=1', n, body); };
    return { q: '두 수열 ' + seq_() + ', ' + seq_('b') + ' 에 대하여 ' + Sg(par(bk + ' ' + M + ' ' + ak)) + ' = ' + sg(P) + ', ' + Sg(par(ak + ' + ' + c + bk)) + ' = ' + sg(Qv) + ' 일 때, ' + Sg(want ? bk : ak) + ' 의 값은?', a: String(want ? B0 : A0), p: { P: P, Q: Qv, c: c, want: want },
      hint: '두 합을 각각 한 문자로 놓아 봐. Σ 는 덧셈·뺄셈과 상수배를 나누어 쓸 수 있으니까 연립방정식이 돼.',
      sol: [Sg(ak) + ' = ' + A + ', ' + Sg(bk) + ' = ' + B + ' 라 하면 Σ 의 성질에 의하여 ' + B + ' ' + M + ' ' + A + ' = ' + sg(P) + ', ' + A + ' + ' + c + B + ' = ' + sg(Qv),
        '두 식을 변끼리 더하면 ' + (c + 1) + B + ' = ' + sg(P + Qv) + ' 이므로 ' + B + ' = ' + B0 + ', ' + A + ' = ' + (P === 0 ? B : B + ' ' + M + ' ' + pn(P)) + ' = ' + sg(A0),
        '따라서 ' + Sg(want ? bk : ak) + ' = ' + sg(want ? B0 : A0)] };
  });
  add('A6', 'sumfind_a', 2, function () {
    var n = pick([10, 20]), c = n === 20 ? pick([1, 2]) : pick([1, 2, 3, 4]), a0 = nz(-5, 6), k = v('k'), a = v('a'), sk = n * (n + 1) / 2, T = c * sk + n * a0, ck = (c === 1 ? '' : c) + k;
    return { q: sig(k + '=1', n, par(ck + ' + ' + a)) + ' = ' + sg(T) + ' 를 만족시키는 상수 ' + a + ' 의 값은?', a: String(a0), p: { n: n, c: c, T: T },
      hint: 'Σ 를 ' + ck + ' 의 합과 ' + a + ' 의 합으로 나눠. 상수 ' + a + ' 를 ' + n + '번 더하면 ' + n + a + ' 야.',
      sol: [sig(k + '=1', n, par(ck + ' + ' + a)) + ' = ' + (c === 1 ? '' : c) + sig(k + '=1', n, k) + ' + ' + n + a,
        sig(k + '=1', n, k) + ' = ' + fr(n + ' × ' + (n + 1), 2) + ' = ' + sk + ' 이므로 ' + (c === 1 ? '' : c + ' × ') + sk + ' + ' + n + a + ' = ' + sg(T),
        n + a + ' = ' + sg(T - c * sk) + ' 에서 ' + a + ' = ' + sg(a0)] };
  });
  add('A6', 'rootsum', 3, function () {
    var s, p; do { s = nz(-4, 5); p = nz(-5, 6); } while (s * s - 4 * p <= 0);
    var n = pick([5, 6, 7]), k = v('k'), al = v('α'), be = v('β'), s1 = n * (n + 1) / 2, s2 = n * (n + 1) * (2 * n + 1) / 6, val = s2 + s * s1 + p * n;
    return { q: '이차방정식 ' + poly([p, -s, 1]) + ' = 0 의 두 근을 ' + al + ', ' + be + ' 라 할 때, ' + sig(k + '=1', n, par(k + ' + ' + al) + par(k + ' + ' + be)) + ' 의 값은?', a: String(val), p: { s: s, p: p, n: n },
      hint: par(k + ' + ' + al) + par(k + ' + ' + be) + ' 를 전개하면 ' + al + ' + ' + be + ' 와 ' + al + be + ' 만 보여. 근과 계수의 관계로 두 값을 구해.',
      sol: ['근과 계수의 관계에서 ' + al + ' + ' + be + ' = ' + sg(s) + ', ' + al + be + ' = ' + sg(p),
        par(k + ' + ' + al) + par(k + ' + ' + be) + ' = ' + k + sup(2) + ' + ' + par(al + ' + ' + be) + k + ' + ' + al + be + ' = ' + poly([p, s, 1], k),
        sig(k + '=1', n, k + sup(2)) + ' = ' + s2 + ', ' + sig(k + '=1', n, k) + ' = ' + s1 + ' 이므로 구하는 값은 ' + s2 + pm(s * s1) + pm(p * n) + ' = ' + sg(val)] };
  });
  add('A6', 'k2k1', 3, function () {
    var n = pick([4, 5, 6, 7, 8]), k = v('k'), h = n * (n + 1) / 2, s3 = h * h, s2 = n * (n + 1) * (2 * n + 1) / 6;
    return { q: '1' + sup(2) + ' × 2 + 2' + sup(2) + ' × 3 + … + ' + n + sup(2) + ' × ' + (n + 1) + ' 의 값은?', a: String(s3 + s2), p: { n: n },
      hint: '제' + k + '항을 ' + k + ' 로 나타내 봐. ' + k + sup(2) + par(k + ' + 1') + ' 을 전개하면 아는 합 두 개가 돼.',
      sol: ['제' + k + '항은 ' + k + sup(2) + par(k + ' + 1') + ' = ' + k + sup(3) + ' + ' + k + sup(2) + ' 이므로 (주어진 식) = ' + sig(k + '=1', n, par(k + sup(3) + ' + ' + k + sup(2))),
        sig(k + '=1', n, k + sup(3)) + ' = ' + par(fr(n + ' × ' + (n + 1), 2)) + sup(2) + ' = ' + s3 + ', ' + sig(k + '=1', n, k + sup(2)) + ' = ' + fr(n + ' × ' + (n + 1) + ' × ' + (2 * n + 1), 6) + ' = ' + s2,
        '따라서 구하는 값은 ' + s3 + ' + ' + s2 + ' = ' + (s3 + s2)] };
  });
  add('A6', 'triinv', 3, function () {
    var n0 = pick([5, 8, 9, 10, 11, 14, 19]), n = v('n'), k = v('k'), val = Q(2 * n0, n0 + 1);
    return { q: '수열 1, ' + fr(1, '1 + 2') + ', ' + fr(1, '1 + 2 + 3') + ', ' + fr(1, '1 + 2 + 3 + 4') + ', … 의 첫째항부터 제' + n + '항까지의 합이 ' + fq(val) + ' 일 때, 자연수 ' + n + ' 의 값은?', a: String(n0), p: { vn: val.n, vd: val.d },
      hint: '제' + k + '항의 분모 1 + 2 + … + ' + k + ' 를 공식으로 바꿔. 그러면 분수를 두 분수의 차로 쪼갤 수 있어.',
      sol: ['제' + k + '항의 분모는 1 + 2 + … + ' + k + ' = ' + fr(k + par(k + ' + 1'), 2) + ' 이므로 제' + k + '항은 ' + fr(2, k + par(k + ' + 1')) + ' = 2' + par(fr(1, k) + ' ' + M + ' ' + fr(1, k + ' + 1')),
        '차례로 더하면 가운데 항이 모두 지워지므로 첫째항부터 제' + n + '항까지의 합은 2' + par('1 ' + M + ' ' + fr(1, n + ' + 1')) + ' = ' + fr('2' + n, n + ' + 1'),
        fr('2' + n, n + ' + 1') + ' = ' + fq(val) + ' 에서 ' + 2 * val.d + n + ' = ' + val.n + par(n + ' + 1') + ' 이므로 ' + n + ' = ' + n0] };
  });
  add('A6', 'cubefrac', 3, function () {
    var n = pick([4, 5, 6, 7]), k = v('k'), s1 = n * (n + 1) / 2, s2 = n * (n + 1) * (2 * n + 1) / 6, ans = s2 - s1 + n;
    return { q: sig(k + '=1', n, fr(k + sup(3), k + ' + 1')) + ' + ' + sig(k + '=1', n, fr(1, k + ' + 1')) + ' 의 값은?', a: String(ans), p: { n: n },
      hint: '두 Σ 는 ' + k + ' 의 범위가 같으니까 하나로 합칠 수 있어. 분자 ' + k + sup(3) + ' + 1 을 인수분해해 봐.',
      sol: ['두 Σ 를 하나로 합치면 ' + sig(k + '=1', n, fr(k + sup(3) + ' + 1', k + ' + 1')),
        k + sup(3) + ' + 1 = ' + par(k + ' + 1') + par(k + sup(2) + ' ' + M + ' ' + k + ' + 1') + ' 이므로 ' + fr(k + sup(3) + ' + 1', k + ' + 1') + ' = ' + k + sup(2) + ' ' + M + ' ' + k + ' + 1',
        sig(k + '=1', n, par(k + sup(2) + ' ' + M + ' ' + k + ' + 1')) + ' = ' + s2 + ' ' + M + ' ' + s1 + ' + ' + n + ' = ' + ans] };
  });
  add('A6', 'kak', 3, function () {
    var n = pick([5, 8, 10]), c = ri(2, 9), k = v('k');
    return { q: '수열 ' + seq_() + ' 에 대하여 ' + an(n + 1) + ' = ' + c + ' 이고 ' + sig(k + '=1', n, k + an(k)) + ' = ' + sig(k + '=1', n, k + an(k + '+1')) + ' 일 때, ' + sig(k + '=1', n, an(k)) + ' 의 값은?', a: String(n * c), p: { n: n, c: c },
      hint: '두 합을 Σ 없이 풀어 써서 위아래로 나란히 놓아 봐. 같은 항끼리 앞의 수가 1 씩 차이가 있어.',
      sol: [sig(k + '=1', n, k + an(k)) + ' = ' + an(1) + ' + 2' + an(2) + ' + 3' + an(3) + ' + … + ' + n + an(n),
        sig(k + '=1', n, k + an(k + '+1')) + ' = ' + an(2) + ' + 2' + an(3) + ' + … + ' + (n - 1) + an(n) + ' + ' + n + an(n + 1),
        '두 값이 같으므로 위 식에서 아래 식을 변끼리 빼면 ' + an(1) + ' + ' + an(2) + ' + … + ' + an(n) + ' ' + M + ' ' + n + an(n + 1) + ' = 0',
        '따라서 ' + sig(k + '=1', n, an(k)) + ' = ' + n + an(n + 1) + ' = ' + n + ' × ' + c + ' = ' + n * c] };
  });
  add('A6', 'sntele', 3, function () {
    var o = pick([[2, 3], [2, 6], [2, 12], [2, 30], [4, 5], [4, 10], [0, 4], [0, 10]]), c = o[0], N = o[1], n = v('n'), k = v('k'), ans = Q(N, (c + 1) * (2 * N + c + 1)), h = fr(1, 2);
    var L = function (x, e) { return '2' + x + pm(c + e); }, Sf = poly([0, c, 1], n), f1 = c + 1, fN = 2 * N + c + 1;
    return { q: '수열 ' + seq_() + ' 의 첫째항부터 제' + n + '항까지의 합 ' + sn_(n) + ' 이 ' + sn_(n) + ' = ' + Sf + ' 일 때, ' + sig(k + '=1', N, fr(1, an(k) + an(k + '+1'))) + ' 의 값은?', a: qs(ans), p: { c: c, N: N },
      hint: '먼저 ' + an(n) + ' = ' + sn_(n) + ' ' + M + ' ' + sn_(n + ' ' + M + ' 1') + ' 로 일반항을 구해. 그다음 분수를 두 분수의 차로 쪼개.',
      sol: [n + ' ≥ 2 일 때 ' + an(n) + ' = ' + sn_(n) + ' ' + M + ' ' + sn_(n + ' ' + M + ' 1') + ' = ' + L(n, -1),
        an(1) + ' = ' + sn_(1) + ' = ' + f1 + ' 은 이 식에 ' + n + ' = 1 을 넣은 값과 같으므로 모든 자연수 ' + n + ' 에 대하여 ' + an(n) + ' = ' + L(n, -1),
        fr(1, an(k) + an(k + '+1')) + ' = ' + fr(1, par(L(k, -1)) + par(L(k, 1))) + ' = ' + h + par(fr(1, L(k, -1)) + ' ' + M + ' ' + fr(1, L(k, 1))),
        '차례로 더하면 가운데 항이 모두 지워지므로 구하는 값은 ' + h + par(fr(1, f1) + ' ' + M + ' ' + fr(1, fN)) + ' = ' + fq(ans)] };
  });
  add('A6', 'sqrtap', 3, function () {
    var o = pick([[8, 16], [8, 4], [15, 9], [3, 4], [15, 4], [24, 16], [8, 9]]), N = o[0], d0 = o[1], m = Math.sqrt(N + 1) - 1, rd = Math.sqrt(d0), val = Q(m, rd), d = v('d'), k = v('k'), n = v('n');
    var term = fr(1, rt(an(k)) + ' + ' + rt(an(k + '+1'))), mm = m === 1 ? '' : m;
    return { q: '모든 항이 양수이고 첫째항과 공차가 같은 등차수열 ' + seq_() + ' 이 ' + sig(k + '=1', N, term) + ' = ' + fq(val) + ' 을 만족시킬 때, ' + an(5) + ' 의 값은?', a: String(5 * d0), p: { N: N, vn: val.n, vd: val.d },
      hint: '첫째항과 공차를 ' + d + ' 로 놓으면 ' + an(n) + ' = ' + d + n + ' 이야. 분모를 유리화하면 이웃한 항끼리 지워져.',
      sol: ['첫째항과 공차를 ' + d + ' (' + d + ' &gt; 0) 라 하면 ' + an(n) + ' = ' + d + ' + ' + par(n + ' ' + M + ' 1') + d + ' = ' + d + n,
        '분모를 유리화하면 ' + term + ' = ' + fr(rt(an(k + '+1')) + ' ' + M + ' ' + rt(an(k)), an(k + '+1') + ' ' + M + ' ' + an(k)) + ' = ' + fr(rt(an(k + '+1')) + ' ' + M + ' ' + rt(an(k)), d),
        '차례로 더하면 가운데 항이 모두 지워지므로 (주어진 식) = ' + fr(rt(an(N + 1)) + ' ' + M + ' ' + rt(an(1)), d), an(N + 1) + ' = ' + (N + 1) + d + ', ' + an(1) + ' = ' + d + ' 이므로 이 값은 ' + fr(rt((N + 1) + d) + ' ' + M + ' ' + rt(d), d) + ' = ' + fr(mm + rt(d), d) + ' 이고, 약분하면 ' + fr(m, rt(d)),
        fr(m, rt(d)) + ' = ' + fq(val) + ' 에서 ' + rt(d) + ' = ' + rd + ', 곧 ' + d + ' = ' + d0 + ' 이므로 ' + an(5) + ' = 5' + d + ' = ' + 5 * d0] };
  });
  add('A6', 'remsum', 3, function () {
    var b = nz(-3, 4), c = nz(-4, 5), N = ri(5, 10), n = v('n'), k = v('k'), s1 = N * (N + 1) / 2, ans = b * s1 + c * N;
    return { q: '자연수 ' + n + ' 에 대하여 다항식 ' + poly([c, b, 1]) + ' 를 ' + X + ' ' + M + ' ' + n + ' 으로 나누었을 때의 나머지를 ' + an(n) + ' 이라 할 때, ' + sig(k + '=1', N, par(an(k) + ' ' + M + ' ' + k + sup(2))) + ' 의 값은?', a: String(ans), p: { b: b, c: c, N: N },
      hint: '나머지정리를 써. ' + X + ' ' + M + ' ' + n + ' 으로 나눈 나머지는 ' + X + ' 자리에 ' + n + ' 을 넣은 값이야.',
      sol: ['나머지정리에 의하여 ' + an(n) + ' = ' + poly([c, b, 1], n), an(k) + ' ' + M + ' ' + k + sup(2) + ' = ' + poly([c, b], k),
        sig(k + '=1', N, par(poly([c, b], k))) + ' = ' + (b === 1 ? '' : pn(b) + ' × ') + s1 + pm(c * N) + ' = ' + sg(ans)] };
  });
  add('A6', 'lin_inv', 2, function () {
    var n = pick([5, 10]), c = pick([2, 3, 4]), d = nz(-3, 4), A = nz(-5, 10), T = c * A + d * n, k = v('k'), Sa = sig(k + '=1', n, an(k));
    return { q: '수열 ' + seq_() + ' 에 대하여 ' + sig(k + '=1', n, par(c + an(k) + pm(d))) + ' = ' + sg(T) + ' 일 때, ' + Sa + ' 의 값은?', a: String(A), p: { n: n, c: c, d: d, T: T },
      hint: 'Σ 를 ' + c + an(k) + ' 의 합과 상수의 합으로 나눠. 상수 ' + sg(d) + ' 을 ' + n + '번 더하면 ' + sg(d * n) + ' 이야.',
      sol: [sig(k + '=1', n, par(c + an(k) + pm(d))) + ' = ' + c + Sa + pm(d * n), c + Sa + pm(d * n) + ' = ' + sg(T) + ' 에서 ' + c + Sa + ' = ' + sg(T - d * n), '따라서 ' + Sa + ' = ' + sg(A)] };
  });
  add('A6', 'sninv', 3, function () {
    var sgn = pick([1, -1]), N = pick([5, 6, 8, 10]), n = v('n'), k = v('k'), h = fr(1, 2), bn = function (i) { return sb(v('b'), i); }, e2 = sgn === 1 ? 1 : -3, lo = Math.min(-1, e2), hi = Math.max(-1, e2);
    var rhs = poly([0, 2 * sgn, 1], n), ans = sgn === 1 ? Q(N, 2 * N + 1) : Q(-N, 2 * N - 1), L = function (x, e) { return '2' + x + pm(e); };
    return { q: '수열 ' + seq_() + ' 이 모든 자연수 ' + n + ' 에 대하여 ' + sig(k + '=1', n, fr(1, par(L(k, -1)) + an(k))) + ' = ' + rhs + ' 을 만족시킬 때, ' + sig(k + '=1', N, an(k)) + ' 의 값은?', a: qs(ans), p: { sgn: sgn, N: N },
      hint: fr(1, par(L(n, -1)) + an(n)) + ' 을 한 덩어리 ' + bn(n) + ' 으로 봐. 그러면 ' + rhs + ' 은 수열 ' + seq_('b') + ' 의 합이야.',
      sol: [bn(n) + ' = ' + fr(1, par(L(n, -1)) + an(n)) + ' 이라 하면 수열 ' + seq_('b') + ' 의 첫째항부터 제' + n + '항까지의 합이 ' + rhs + ' 이다.',
        n + ' ≥ 2 일 때 ' + bn(n) + ' = ' + par(rhs) + ' ' + M + ' {' + par(n + ' ' + M + ' 1') + sup(2) + pm(2 * sgn) + par(n + ' ' + M + ' 1') + '} = ' + L(n, e2) + ' 이고, ' + bn(1) + ' = ' + sg(1 + 2 * sgn) + ' 도 이 식을 만족시킨다.',
        an(n) + ' = ' + fr(1, par(L(n, -1)) + bn(n)) + ' = ' + fr(1, par(L(n, lo)) + par(L(n, hi))) + ' = ' + h + par(fr(1, L(n, lo)) + ' ' + M + ' ' + fr(1, L(n, hi))),
        '차례로 더하면 가운데 항이 모두 지워지므로 ' + sig(k + '=1', N, an(k)) + ' = ' + h + par((sgn === 1 ? '1' : M + '1') + ' ' + M + ' ' + fr(1, 2 * N + hi)) + ' = ' + fq(ans)] };
  });
  add('A7', 'apsum', 3, function () {
    var a1 = ri(-7, 5), d0 = nz(-2, 3), N = pick([10, 12, 15]), n = v('n'), k = v('k'), d = v('d'), a2 = a1 + d0, a4 = a1 + 3 * d0, S = N * (2 * a1 + (N - 1) * d0) / 2;
    return { q: '수열 ' + seq_() + ' 이 모든 자연수 ' + n + ' 에 대하여 2' + an(n + '+1') + ' = ' + an(n) + ' + ' + an(n + '+2') + ' 를 만족시킨다. ' + an(2) + ' = ' + sg(a2) + ', ' + an(4) + ' = ' + sg(a4) + ' 일 때, ' + sig(k + '=1', N, an(k)) + ' 의 값은?', a: String(S), p: { a2: a2, a4: a4, N: N },
      hint: '가운데 항의 두 배가 양옆 두 항의 합과 같으면 등차수열이야. 공차와 첫째항부터 구해.',
      sol: ['2' + an(n + '+1') + ' = ' + an(n) + ' + ' + an(n + '+2') + ' 이므로 수열 ' + seq_() + ' 은 등차수열이다.',
        '공차를 ' + d + ' 라 하면 ' + an(4) + ' ' + M + ' ' + an(2) + ' = 2' + d + ' = ' + sg(a4 - a2) + ' 이므로 ' + d + ' = ' + sg(d0) + ', ' + an(1) + ' = ' + an(2) + ' ' + M + ' ' + d + ' = ' + sg(a1),
        sig(k + '=1', N, an(k)) + ' = ' + fr(N + '{2 × ' + pn(a1) + ' + ' + (N - 1) + ' × ' + pn(d0) + '}', 2) + ' = ' + sg(S)] };
  });
  add('A7', 'msum', 3, function () {
    var o = pick([[1, 4, 13], [2, 3, 10], [3, 2, 8], [1, 2, 12], [5, 3, 7], [2, 4, 9], [4, 2, 10]]), a = o[0], d = o[1], m0 = o[2], T = m0 * (2 * a + (m0 - 1) * d) / 2, n = v('n'), m = v('m'), k = v('k');
    var g = gcd_(gcd_(d, 2 * a - d), 2 * T), A2 = d / g, B1 = (2 * a - d) / g, C0 = -2 * T / g, e = (2 * a + (m0 - 1) * d) / g;
    return { q: '수열 ' + seq_() + ' 이 ' + an(1) + ' = ' + a + ', ' + an(n + '+1') + ' = ' + an(n) + ' + ' + d + ' (' + n + ' = 1, 2, 3, …) 로 정의될 때, ' + sig(k + '=1', m, an(k)) + ' = ' + T + ' 를 만족시키는 자연수 ' + m + ' 의 값은?', a: String(m0), p: { a: a, d: d, T: T },
      hint: '이웃한 두 항의 차가 일정하니까 등차수열이야. 합의 공식에 넣으면 ' + m + ' 에 대한 이차방정식이 돼.',
      sol: [an(n + '+1') + ' ' + M + ' ' + an(n) + ' = ' + d + ' 이므로 첫째항이 ' + a + ', 공차가 ' + d + ' 인 등차수열이다.',
        sig(k + '=1', m, an(k)) + ' = ' + fr(m + '{2 × ' + a + ' + ' + par(m + ' ' + M + ' 1') + ' × ' + d + '}', 2) + ' = ' + T + ' 를 정리하면 ' + poly([C0, B1, A2], m) + ' = 0',
        par(m + ' ' + M + ' ' + m0) + par((A2 === 1 ? '' : A2) + m + ' + ' + e) + ' = 0 이고 ' + m + ' 은 자연수이므로 ' + m + ' = ' + m0] };
  });
  add('A7', 'first200', 3, function () {
    var o = pick([[3, 2, 200], [6, 2, 100], [8, 3, 200], [9, 2, 500], [16, 3, 500], [3, 2, 1000], [15, 2, 300]]), c = o[0], r = o[1], T = o[2], a1 = c / (r * r - 1), n = v('n'), n0 = 1;
    while (a1 * Math.pow(r, n0 - 1) < T) n0++;
    var gen = (a1 === 1 ? '' : a1 + ' × ') + r + sup(n + ' ' + M + ' 1'), val = function (i) { return a1 * Math.pow(r, i - 1); };
    return { q: '수열 ' + seq_() + ' 이 ' + an(3) + ' = ' + an(1) + ' + ' + c + ' 이고 모든 자연수 ' + n + ' 에 대하여 ' + an(n + '+1') + ' = ' + r + an(n) + ' 을 만족시킬 때, 이 수열에서 처음으로 ' + T + ' 이상이 되는 항은 제몇 항인가?', a: String(n0), p: { c: c, r: r, T: T },
      hint: '뒤의 항이 앞의 항의 ' + r + '배니까 등비수열이야. ' + an(3) + ' 을 ' + an(1) + ' 로 나타내서 첫째항부터 구해.',
      sol: [an(n + '+1') + ' = ' + r + an(n) + ' 이므로 공비가 ' + r + ' 인 등비수열이고 ' + an(3) + ' = ' + r * r + an(1),
        r * r + an(1) + ' = ' + an(1) + ' + ' + c + ' 에서 ' + an(1) + ' = ' + a1 + ' 이므로 ' + an(n) + ' = ' + gen,
        an(n0 - 1) + ' = ' + val(n0 - 1) + ' &lt; ' + T + ', ' + an(n0) + ' = ' + val(n0) + ' ≥ ' + T + ' 이므로 처음으로 ' + T + ' 이상이 되는 항은 제' + n0 + '항이다.'] };
  });
  // ════════ 대수 · 교과서 유형 보강 (미래엔 대수 교과서의 문제 유형을 보고 넣음) ════════
  function an(i) { return sb(v('a'), i); }
  function rootAns(n, d, rad) { var q = Q(n, d); return (q.n === 1 ? '' : q.n) + '√' + rad + (q.d > 1 ? '/' + q.d : ''); }   // (n/d)√rad
  function simpRoot(n) { var k = 1; for (var i = 2; i * i <= n; i++) if (n % (i * i) === 0) k = i; var m = n / (k * k); return m === 1 ? String(k) : (k === 1 ? '' : k) + '√' + m; }
  function pm(n) { return n < 0 ? ' ' + M + ' ' + (-n) : ' + ' + n; }                    // 뒤에 붙는 상수항
  // A1
  add('A1', 'exp', 1, function () {
    var k = pick([2, 3, 5]), n = pick([2, 3, 3, 5]), mx = n === 5 ? 9 : 2 * n + 1, e, p, q, r;      // 분모가 서로 같은 지수만
    do { e = k === 2 ? ri(1, 4) : k === 3 ? ri(1, 3) : ri(1, 2); p = ri(1, mx); q = ri(1, mx); r = p + q - e * n; } while (r < 1 || r === n || p % n === 0 || q % n === 0 || r > 3 * n);
    var val = Math.pow(k, e), E = function (x) { return k + sup(fq(Q(x, n))); };
    return { q: E(p) + ' × ' + E(q) + ' ÷ ' + E(r) + ' 의 값은?', a: String(val), p: { k: k, p: p, q: q, r: r, n: n },
      hint: '밑이 같으면 곱셈은 지수의 덧셈, 나눗셈은 지수의 뺄셈이야.',
      sol: ['(주어진 식) = ' + k + sup(fq(Q(p, n)) + ' + ' + fq(Q(q, n)) + ' ' + M + ' ' + fq(Q(r, n))), '지수를 계산하면 ' + e + ' 이므로 구하는 값은 ' + (e > 1 ? k + sup(e) + ' = ' + val : val)] };
  });
  add('A1', 'logdef', 1, function () {
    var p, i, j;
    do { p = pick([2, 2, 3, 5]); i = pick([-1, -1, 1, 1, 2, 2, 3]); j = i === 3 ? ri(1, 2) : i === 2 ? pick([1, 3]) : i === 1 ? ri(-4, -1) : nz(-3, 4); } while (i === j || Math.pow(p, Math.abs(i)) > 27 || Math.pow(p, Math.abs(j)) > 32);      // 밑이 p², p³ 이면 진수는 바로 옆의 거듭제곱만
    var S = function (e) { return e > 0 ? String(Math.pow(p, e)) : fr(1, Math.pow(p, -e)); }, t = Q(j, i);
    return { q: ln(S(i), S(j)) + ' 의 값은?', a: qs(t), p: { b: Math.pow(p, i), x: Math.pow(p, j) },
      hint: '구하는 값을 ' + v('t') + ' 라 하면 (밑)' + sup(v('t')) + ' = (진수) 야. 밑과 진수를 ' + p + '의 거듭제곱으로 바꿔 봐.',
      sol: ['구하는 값을 ' + v('t') + ' 라 하면 ' + (i > 0 ? S(i) : par(S(i))) + sup(v('t')) + ' = ' + S(j), i === 1 ? S(j) + ' = ' + p + sup(sg(j)) + ' 이므로 ' + v('t') + ' = ' + sg(j) : '밑과 진수를 ' + p + '의 거듭제곱으로 나타내면 ' + p + sup(co(i) + v('t')) + ' = ' + (j === 1 ? p : p + sup(sg(j)))].concat(i === 1 ? [] : ['따라서 ' + co(i) + v('t') + ' = ' + sg(j) + ' 에서 ' + v('t') + ' = ' + fq(t)]) };
  });
  add('A1', 'chain', 2, function () {
    var a = pick([2, 3]), m = a === 2 ? ri(2, 5) : ri(2, 4), mids = a === 2 ? pick([[3], [5], [3, 5], [7], [3, 7]]) : pick([[2], [5], [2, 5], [7]]), c = Math.pow(a, m);
    var seq = [a].concat(mids).concat([c]), parts = [], fs = [];
    for (var i = 0; i + 1 < seq.length; i++) { parts.push(ln(seq[i], seq[i + 1])); fs.push(fr('log ' + seq[i + 1], 'log ' + seq[i])); }
    return { q: parts.join(' × ') + ' 의 값은?', a: String(m), p: { seq: seq },
      hint: '밑의 변환으로 밑을 모두 같게 만들면 가운데가 약분돼.',
      sol: ['밑의 변환을 쓰면 (주어진 식) = ' + fs.join(' × '), '약분하면 ' + fr('log ' + c, 'log ' + a) + ' = ' + ln(a, c), c + ' = ' + a + sup(m) + ' 이므로 구하는 값은 ' + m] };
  });
  add('A1', 'comm', 3, function () {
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
    return { q: '방정식 ' + ln(b, par(X + pm(-c))) + ' = ' + m + ' 을 만족시키는 실수 ' + X + ' 의 값은?', a: String(val + c), p: { b: b, c: c, m: m },
      hint: '로그의 정의에서 (진수) = (밑)' + sup('(로그의 값)') + ' 이야.',
      sol: ['로그의 정의에서 ' + X + pm(-c) + ' = ' + b + sup(m) + ' = ' + val, '따라서 ' + X + ' = ' + (val + c) + ' (이때 진수는 양수이다.)'] };
  });
  add('A2', 'asym', 2, function () {
    var b = pick([2, 3]), m = nz(-3, 4), j = ri(1, b === 2 ? 3 : 2), n = nz(-4, 5), px = m + Math.pow(b, j), py = j + n, mm = v('m'), nn = v('n');
    return { q: '함수 ' + v('y') + ' = ' + ln(b, par(X + ' ' + M + ' ' + mm)) + ' + ' + nn + ' 의 그래프의 점근선이 직선 ' + X + ' = ' + sg(m) + ' 이고, 이 그래프가 점 (' + sg(px) + ', ' + sg(py) + ') 를 지날 때, ' + mm + ' + ' + nn + ' 의 값은? (단, ' + mm + ', ' + nn + ' 은 상수)', a: String(m + n), p: { b: b, m: m, px: px, py: py },
      hint: v('y') + ' = ' + ln(b, par(X + ' ' + M + ' ' + mm)) + ' + ' + nn + ' 의 점근선은 직선 ' + X + ' = ' + mm + ' 이야.',
      sol: ['점근선이 직선 ' + X + ' = ' + mm + ' 이므로 ' + mm + ' = ' + sg(m), '점 (' + sg(px) + ', ' + sg(py) + ') 를 지나므로 ' + sg(py) + ' = ' + ln(b, Math.pow(b, j)) + ' + ' + nn + ' = ' + j + ' + ' + nn + ' 에서 ' + nn + ' = ' + sg(n), '따라서 ' + mm + ' + ' + nn + ' = ' + sg(m + n)] };
  });
  add('A2', 'logmax', 2, function () {
    var b = pick([2, 3]), s = pick([1, -1]), p = ri(-2, 3), i = ri(0, 1), j = i + ri(1, b === 2 ? 2 : 1), q = nz(-3, 4), lo = p + Math.pow(b, i), hi = p + Math.pow(b, j), want = pick(['M', 'm']);
    var base = s > 0 ? b : fr(1, b), val = want === 'M' ? (s > 0 ? j + q : -i + q) : (s > 0 ? i + q : -j + q), at = (want === 'M') === (s > 0) ? hi : lo;
    var body = ln(base, p ? par(X + pm(-p)) : X) + pm(q);
    return { q: sg(lo) + ' ≤ ' + X + ' ≤ ' + sg(hi) + ' 에서 함수 ' + v('y') + ' = ' + body + ' 의 ' + (want === 'M' ? '최댓값' : '최솟값') + '은?', a: String(val), p: { b: b, s: s, p: p, q: q, lo: lo, hi: hi, want: want },
      hint: '밑이 1보다 ' + (s > 0 ? '크면 ' + X + ' 의 값이 증가할 때 ' + v('y') + ' 의 값도 증가해' : '작으면 ' + X + ' 의 값이 증가할 때 ' + v('y') + ' 의 값은 감소해') + '. 구간의 어느 끝에서 ' + (want === 'M' ? '가장 큰지' : '가장 작은지') + ' 봐.',
      sol: ['밑이 1보다 ' + (s > 0 ? '크므로 ' + X + ' 의 값이 증가하면 ' + v('y') + ' 의 값도 증가한다.' : '작으므로 ' + X + ' 의 값이 증가하면 ' + v('y') + ' 의 값은 감소한다.'), '따라서 ' + X + ' = ' + sg(at) + ' 일 때 ' + (want === 'M' ? '최댓값' : '최솟값') + '을 가지고, 그 값은 ' + ln(base, at - p) + pm(q) + ' = ' + sg(val)] };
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
      sol: [(inv ? '밑이 0보다 크고 1보다 작으므로 부등호의 방향이 바뀌어 ' : '밑이 1보다 크므로 ') + X + sup(2) + ' &lt; ' + rhs, '정리하면 ' + poly([p, -s, 1]) + ' &lt; 0, 곧 ' + (r1 === 0 ? X + par(X + pm(-r2)) : r2 === 0 ? X + par(X + pm(-r1)) : par(X + pm(-r1)) + par(X + pm(-r2))) + ' &lt; 0 이므로 ' + sg(r1) + ' &lt; ' + X + ' &lt; ' + sg(r2), '따라서 정수 ' + X + ' 의 개수는 ' + cnt] };
  });
  /* ── 교과서 중단원 마무리 · 대단원 평가 유형: 지수와 로그 · 지수함수와 로그함수 (2027-01-01, tools/fit_gens_a12.js) ── */
  function xm_(r) { return r === 0 ? X : par(X + pm(-r)); }
  function xs_(r) { return r === 0 ? X : X + pm(-r); }
  add('A1', 'recip3', 3, function () {
    var mode = pick([0, 1]), x = v('x'), k, s1, ans;
    if (mode === 0) {
      k = pick([3, 4]); s1 = k * k - 2; ans = s1 * s1 - 2;
      return { q: '양수 ' + x + ' 에 대하여 ' + x + sup(fr(1, 2)) + ' + ' + x + sup(M + fr(1, 2)) + ' = ' + k + ' 일 때, ' + x + sup(2) + ' + ' + x + sup(M + '2') + ' 의 값은?', a: String(ans), p: { mode: 0, k: k },
        hint: '양변을 제곱하면 ' + x + ' + ' + x + sup(M + '1') + ' 의 값이 나와. 한 번 더 제곱해.',
        sol: ['양변을 제곱하면 ' + x + ' + 2 + ' + x + sup(M + '1') + ' = ' + k * k + ' 이므로 ' + x + ' + ' + x + sup(M + '1') + ' = ' + s1,
          '다시 양변을 제곱하면 ' + x + sup(2) + ' + 2 + ' + x + sup(M + '2') + ' = ' + s1 * s1, '따라서 ' + x + sup(2) + ' + ' + x + sup(M + '2') + ' = ' + s1 * s1 + ' ' + M + ' 2 = ' + ans] };
    }
    k = pick([3, 4, 5]); ans = k * k * k - 3 * k;
    var e = x + ' + ' + x + sup(M + '1');
    return { q: '양수 ' + x + ' 에 대하여 ' + e + ' = ' + k + ' 일 때, ' + x + sup(3) + ' + ' + x + sup(M + '3') + ' 의 값은?', a: String(ans), p: { mode: 1, k: k },
      hint: par(e) + sup(3) + ' 을 전개해 봐. ' + x + ' × ' + x + sup(M + '1') + ' = 1 이야.',
      sol: [par(e) + sup(3) + ' = ' + x + sup(3) + ' + ' + x + sup(M + '3') + ' + 3' + par(e) + ' 이므로', x + sup(3) + ' + ' + x + sup(M + '3') + ' = ' + k + sup(3) + ' ' + M + ' 3 × ' + k + ' = ' + k * k * k + ' ' + M + ' ' + 3 * k + ' = ' + ans] };
  });
  add('A1', 'logdom', 3, function () {
    var a0 = ri(-1, 3), w = ri(4, 6), c = [-a0 * (a0 + w), 2 * a0 + w, -1], n = w - 2, list = [], i;
    for (i = a0 + 2; i < a0 + w; i++) list.push(sg(i));
    return { q: ln(xs_(a0), par(poly(c))) + ' 가 정의되도록 하는 정수 ' + X + ' 의 개수는?', a: String(n), p: { a0: a0, w: w },
      hint: '밑은 1 이 아닌 양수, 진수는 양수여야 해. 두 조건을 모두 만족시키는 정수를 세.',
      sol: ['밑의 조건에서 ' + xs_(a0) + ' &gt; 0, ' + xs_(a0) + ' ≠ 1' + (a0 === 0 ? '' : ' 이므로 ' + X + ' &gt; ' + sg(a0) + ', ' + X + ' ≠ ' + sg(a0 + 1)),
        '진수의 조건에서 ' + poly(c) + ' &gt; 0, 곧 ' + xm_(a0) + xm_(a0 + w) + ' &lt; 0 이므로 ' + sg(a0) + ' &lt; ' + X + ' &lt; ' + sg(a0 + w),
        '따라서 정수 ' + X + ' 는 ' + list.join(', ') + ' 의 ' + n + '개'] };
  });
  add('A1', 'ab2', 3, function () {
    var o = pick([[1, 2], [3, 1], [0, 3]]), p = o[0], q = o[1], P = Math.pow(2, p), S = P * Math.pow(2, q) - P - 1, ans = S * S - 2 * P, a = v('a'), b = v('b');
    var c1 = ln(2, a) + ' + ' + ln(2, b) + ' = ' + p, c2 = ln(2, par('1 + ' + fr(1, a))) + ' + ' + ln(2, par('1 + ' + fr(1, b))) + ' = ' + q;
    return { q: '두 양수 ' + a + ', ' + b + ' 가 ' + c1 + ', ' + c2 + ' 을 만족시킬 때, ' + a + sup(2) + ' + ' + b + sup(2) + ' 의 값은?', a: String(ans), p: { p: p, q: q },
      hint: '로그의 합은 진수의 곱으로 합쳐. ' + a + b + ' 의 값과 ' + a + ' + ' + b + ' 의 값을 차례로 구해.',
      sol: [ln(2, a + b) + ' = ' + p + ' 에서 ' + a + b + ' = ' + P,
        ln(2, par('1 + ' + fr(1, a)) + par('1 + ' + fr(1, b))) + ' = ' + q + ' 에서 ' + fr(par(a + ' + 1') + par(b + ' + 1'), a + b) + ' = ' + Math.pow(2, q),
        a + b + ' + ' + a + ' + ' + b + ' + 1 = ' + Math.pow(2, q) + ' × ' + P + ' = ' + P * Math.pow(2, q) + ' 이므로 ' + a + ' + ' + b + ' = ' + S,
        '따라서 ' + a + sup(2) + ' + ' + b + sup(2) + ' = ' + par(a + ' + ' + b) + sup(2) + ' ' + M + ' 2' + a + b + ' = ' + S * S + ' ' + M + ' ' + 2 * P + ' = ' + ans] };
  });
  add('A1', 'frac2a', 3, function () {
    var o = pick([[1, 2, 3], [1, 3, 2], [3, 5, 4], [2, 3, 5]]), B = pick([2, 3]), p = o[0], q = o[1], t = o[2], a = v('a'), B2 = B * B, ans = Q(t * t + 1, t);
    var up_ = B + sup(a), dn_ = B + sup(M + a), lhs = fr(up_ + ' ' + M + ' ' + dn_, up_ + ' + ' + dn_), T = B2 + sup(a), Ti = B2 + sup(M + a);
    return { q: '실수 ' + a + ' 에 대하여 ' + lhs + ' = ' + fr(p, q) + ' 일 때, ' + T + ' + ' + Ti + ' 의 값은?', a: qs(ans), p: { B: B, p: p, q: q, t: t },
      hint: '좌변의 분모와 분자에 ' + up_ + ' 을 곱하면 ' + T + ' 만 남아.',
      sol: ['좌변의 분모와 분자에 ' + up_ + ' 을 곱하면 ' + fr(T + ' ' + M + ' 1', T + ' + 1') + ' = ' + fr(p, q),
        q + par(T + ' ' + M + ' 1') + ' = ' + (p === 1 ? '' : p) + (p === 1 ? T + ' + 1' : par(T + ' + 1')) + ' 에서 ' + T + ' = ' + t,
        '따라서 ' + T + ' + ' + Ti + ' = ' + t + ' + ' + fr(1, t) + ' = ' + fq(ans)] };
  });
  add('A1', 'abk', 3, function () {
    var o = pick([[2, 3], [2, 5], [3, 5], [2, 7], [5, 7], [3, 7]]), p = o[0], q = o[1], a = v('a'), b = v('b'), c = v('c'), k = v('k'), t = v('t');
    return { q: '세 양수 ' + a + ', ' + b + ', ' + c + ' 에 대하여 ' + a + b + ' = ' + b + c + ' + ' + c + a + ' 이고 ' + p + sup(a) + ' = ' + q + sup(b) + ' = ' + k + sup(c) + ' 이 성립할 때, 양수 ' + k + ' 의 값은?', a: String(p * q), p: { p: p, q: q },
      hint: p + sup(a) + ' = ' + q + sup(b) + ' = ' + k + sup(c) + ' = ' + t + ' 로 놓고 ' + p + ', ' + q + ', ' + k + ' 를 ' + t + ' 의 거듭제곱으로 나타내 봐.',
      sol: [p + sup(a) + ' = ' + q + sup(b) + ' = ' + k + sup(c) + ' = ' + t + ' 로 놓으면 ' + p + ' = ' + t + sup(fr(1, a)) + ', ' + q + ' = ' + t + sup(fr(1, b)) + ', ' + k + ' = ' + t + sup(fr(1, c)),
        a + b + ' = ' + b + c + ' + ' + c + a + ' 의 양변을 ' + a + b + c + ' 로 나누면 ' + fr(1, c) + ' = ' + fr(1, a) + ' + ' + fr(1, b),
        '따라서 ' + k + ' = ' + t + sup(fr(1, c)) + ' = ' + t + sup(fr(1, a) + ' + ' + fr(1, b)) + ' = ' + t + sup(fr(1, a)) + ' × ' + t + sup(fr(1, b)) + ' = ' + p + ' × ' + q + ' = ' + p * q] };
  });
  add('A1', 'logab', 3, function () {
    var o = pick([[1, 2, 2, 3], [1, 1, 3, 2], [1, 2, 3, 5], [2, 1, 3, -1]]), a = v('a'), b = v('b');
    var un = o[0], ud = o[1], w = o[2], r = o[3] === -1 ? Q(1, 2) : Q(o[3], 1);
    var b1 = un === 1 && ud === 2 ? rt(2) : String(Math.pow(2, un / ud)), b2 = String(Math.pow(2, w));
    var L = un === 1 && ud === 2 ? '2' + ln(2, a) : un === 2 ? fr(1, 2) + ln(2, a) : ln(2, a), A = ln(2, a), Bb = ln(2, b);
    var mid = un === 1 && ud === 2 ? 2 * w + A + ' = ' + A + ' + ' + Bb : un === 2 ? w + A + ' = 2' + par(A + ' + ' + Bb) : w + A + ' = ' + A + ' + ' + Bb;
    return { q: '1 보다 큰 두 실수 ' + a + ', ' + b + ' 에 대하여 ' + ln(b1, a) + ' = ' + ln(b2, a + b) + ' 가 성립할 때, ' + ln(a, b) + ' 의 값은?', a: qs(r), p: { u: un / ud, w: w },
      hint: '두 로그의 밑을 모두 2 로 바꿔서 ' + A + ' 와 ' + Bb + ' 사이의 관계를 구해.',
      sol: [(un === ud ? '우변의 밑을 2 로 바꾸면 ' : '밑을 2 로 바꾸면 ' + ln(b1, a) + ' = ' + L + ', ') + ln(b2, a + b) + ' = ' + fr(1, w) + par(A + ' + ' + Bb),
        L + ' = ' + fr(1, w) + par(A + ' + ' + Bb) + ' 에서 ' + mid + ' 이므로 ' + Bb + ' = ' + (r.d === 1 ? r.n : fq(r)) + A,
        '따라서 ' + ln(a, b) + ' = ' + fr(Bb, A) + ' = ' + fq(r)] };
  });
  add('A1', 'quadlog', 3, function () {
    var o = pick([[4, 2], [3, 1], [4, 1], [6, 2], [6, 3], [5, 5], [6, 4]]), s = o[0], p = o[1], a = v('a'), b = v('b'), num = s * s - 2 * p, ans = num / p;
    var la = 'log ' + a, lb = 'log ' + b;
    return { q: '이차방정식 ' + poly([p, -s, 1]) + ' = 0 의 두 근이 ' + la + ', ' + lb + ' 일 때, ' + ln(a, b) + ' + ' + ln(b, a) + ' 의 값은?', a: String(ans), p: { s: s, p: p },
      hint: '근과 계수의 관계로 ' + la + ' + ' + lb + ' 와 ' + la + ' × ' + lb + ' 의 값을 구해. 구하는 식은 밑을 10 으로 바꿔.',
      sol: ['근과 계수의 관계에서 ' + la + ' + ' + lb + ' = ' + s + ', ' + la + ' × ' + lb + ' = ' + p,
        ln(a, b) + ' + ' + ln(b, a) + ' = ' + fr(lb, la) + ' + ' + fr(la, lb) + ' = ' + fr(par(la) + sup(2) + ' + ' + par(lb) + sup(2), la + ' × ' + lb),
        par(la) + sup(2) + ' + ' + par(lb) + sup(2) + ' = ' + s + sup(2) + ' ' + M + ' 2 × ' + p + ' = ' + num,
        '따라서 구하는 값은 ' + (p === 1 ? String(ans) : fr(num, p) + ' = ' + ans)] };
  });
  add('A1', 'apow', 3, function () {
    var o = pick([[2, 3], [3, 4], [2, 5], [1, 2], [1, 3]]), m = o[0], n = o[1], a = v('a'), b = v('b'), ans = Q(m * m + n * n, m * n);
    var lhs = m === 1 ? a : a + sup(m), rhs = b + sup(n);
    return { q: '1 이 아닌 두 양수 ' + a + ', ' + b + ' 에 대하여 ' + lhs + ' = ' + rhs + ' 일 때, ' + ln(a, b) + ' + ' + ln(b, a) + ' 의 값은?', a: qs(ans), p: { m: m, n: n },
      hint: '양변에 밑이 ' + a + ' 인 로그를 취하면 ' + ln(a, b) + ' 의 값이 나와. ' + ln(b, a) + ' 는 그 역수야.',
      sol: [lhs + ' = ' + rhs + ' 의 양변에 밑이 ' + a + ' 인 로그를 취하면 ' + m + ' = ' + n + ln(a, b) + ' 이므로 ' + ln(a, b) + ' = ' + fr(m, n),
        ln(b, a) + ' = ' + fr(1, ln(a, b)) + ' = ' + (m === 1 ? String(n) : fr(n, m)),
        '따라서 구하는 값은 ' + fr(m, n) + ' + ' + (m === 1 ? String(n) : fr(n, m)) + ' = ' + fq(ans)] };
  });
  add('A1', 'ex45', 3, function () {
    var o = pick([[45, 27, 3, 5, 3, 2], [12, 8, 3, 3, 2, 2], [24, 16, 4, 3, 2, 3], [18, 27, 3, 2, 3, 2], [54, 9, 2, 2, 3, 3], [20, 8, 3, 5, 2, 2]]);
    var N = o[0], rhs = o[1], k = o[2], p = o[3], b = o[4], m = o[5], x = v('x'), y = v('y'), ex = fr(k, x) + ' ' + M + ' ' + fr(1, y);
    return { q: '두 실수 ' + x + ', ' + y + ' 에 대하여 ' + N + sup(x) + ' = ' + rhs + ', ' + p + sup(y) + ' = ' + b + ' 일 때, ' + ex + ' 의 값은?', a: String(m), p: { N: N, k: k, p: p, b: b },
      hint: N + ' 와 ' + p + ' 를 각각 ' + b + ' 의 거듭제곱으로 나타낸 다음 두 식을 나눠 봐.',
      sol: [N + sup(x) + ' = ' + b + sup(k) + ' 에서 ' + N + ' = ' + b + sup(fr(k, x)), p + sup(y) + ' = ' + b + ' 에서 ' + p + ' = ' + b + sup(fr(1, y)),
        '두 식을 변끼리 나누면 ' + fr(N, p) + ' = ' + N / p + ' = ' + b + sup(ex), N / p + ' = ' + b + sup(m) + ' 이므로 구하는 값은 ' + m] };
  });
  add('A1', 'n64', 3, function () {
    var o = pick([[16, 2, 4], [64, 2, 6], [81, 3, 4], [32, 2, 5], [27, 3, 3], [8, 2, 3], [9, 3, 2], [25, 5, 2]]), D = o[0], b = o[1], e = o[2], n = v('n'), ds = [], i, sum = 0;
    for (i = 1; i <= e; i++) if (e % i === 0) { ds.push(M + i); sum += i; }
    return { q: par(fr(1, D)) + sup(fr(1, n)) + ' 이 자연수가 되도록 하는 모든 정수 ' + n + ' 의 값의 합은?', a: String(-sum), p: { D: D },
      hint: fr(1, D) + ' = ' + b + sup(M + e) + ' 이야. 지수 ' + M + fr(e, n) + ' 이 자연수가 되는 ' + n + ' 을 찾아.',
      sol: [par(fr(1, D)) + sup(fr(1, n)) + ' = ' + par(b + sup(M + e)) + sup(fr(1, n)) + ' = ' + b + sup(M + fr(e, n)),
        '이 값이 자연수이려면 지수 ' + M + fr(e, n) + ' 이 자연수이어야 한다.', n + ' 은 ' + e + ' 의 약수에 ' + M + ' 부호를 붙인 수이므로 ' + n + ' = ' + ds.join(', '),
        '따라서 구하는 합은 ' + M + sum] };
  });
  add('A2', 'shiftm', 2, function () {
    var b = pick([2, 3]), p = b === 2 ? nz(-3, 2) : nz(-2, 2), m = v('m'), y = v('y'), ans = p > 0 ? Q(-1, Math.pow(b, p)) : Q(-Math.pow(b, -p), 1);
    return { q: '함수 ' + y + ' = ' + b + sup(X) + ' 의 그래프를 ' + X + '축의 방향으로 ' + sg(p) + ' 만큼, ' + y + '축의 방향으로 ' + m + ' 만큼 평행이동한 그래프가 원점을 지날 때, 상수 ' + m + ' 의 값은?', a: qs(ans), p: { b: b, p: p },
      hint: X + ' 대신 ' + xs_(p) + ' 를 넣고 ' + m + ' 을 더한 식에 ' + X + ' = 0, ' + y + ' = 0 을 넣어.',
      sol: ['평행이동한 그래프의 식은 ' + y + ' = ' + b + sup(xs_(p)) + ' + ' + m, '원점을 지나므로 0 = ' + b + (p === -1 ? '' : sup(sg(-p))) + ' + ' + m, '따라서 ' + m + ' = ' + (p === -1 ? '' : M + b + sup(sg(-p)) + ' = ') + fq(ans)] };
  });
  add('A2', 'quad1', 3, function () {
    var b = pick([2, 3, 5]), p = b === 5 ? 1 : ri(1, 2), k = v('k'), y = v('y'), base = par(fr(1, b)), top = Math.pow(b, p);
    return { q: '함수 ' + y + ' = ' + base + sup(xs_(p)) + ' + ' + k + ' 의 그래프가 제1사분면을 지나지 않도록 하는 상수 ' + k + ' 의 최댓값은?', a: String(-top), p: { b: b, p: p },
      hint: '밑이 1 보다 작으니 오른쪽으로 갈수록 내려가는 그래프야. ' + X + ' = 0 일 때의 ' + y + ' 의 값이 0 이하이면 돼.',
      sol: ['밑이 1 보다 작으므로 ' + X + ' 의 값이 증가하면 ' + y + ' 의 값은 감소한다.',
        X + ' ≥ 0 에서 ' + y + ' 의 값은 ' + X + ' = 0 일 때 가장 크므로, 그 값 ' + base + sup(sg(-p)) + ' + ' + k + ' = ' + top + ' + ' + k + ' 가 0 이하이면 그래프가 제1사분면을 지나지 않는다.',
        top + ' + ' + k + ' ≤ 0 에서 ' + k + ' ≤ ' + M + top + ' 이므로 ' + k + ' 의 최댓값은 ' + M + top] };
  });
  add('A2', 'invmeet', 3, function () {
    var o = pick([0, 1, 2]), a = v('a'), b = v('b'), y = v('y'), x1 = [1, 1, 2][o], x2 = [2, 3, 4][o], a2 = [4, 3, 2][o], bb = [1, 1, 0][o], f = ln(a, X) + ' + ' + b, sol;
    var head = ['함수 ' + y + ' = ' + f + ' 는 ' + X + ' 의 값이 증가하면 ' + y + ' 의 값도 증가하므로, 그 그래프와 역함수의 그래프가 만나는 점은 직선 ' + y + ' = ' + X + ' 위에 있다.',
      '따라서 곡선 ' + y + ' = ' + f + ' 가 두 점 (' + x1 + ', ' + x1 + '), (' + x2 + ', ' + x2 + ') 를 지난다.'];
    if (o < 2) sol = head.concat(['1 = ' + ln(a, 1) + ' + ' + b + ' 에서 ' + b + ' = 1', x2 + ' = ' + ln(a, x2) + ' + 1 에서 ' + ln(a, x2) + ' = ' + (x2 - 1) + ', 곧 ' + a + sup(x2 - 1 === 1 ? '' : x2 - 1).replace('<sup></sup>', '') + ' = ' + x2,
      '따라서 ' + a + sup(2) + ' + ' + b + ' = ' + a2 + ' + 1 = ' + (a2 + 1)]);
    else sol = head.concat(['2 = ' + ln(a, 2) + ' + ' + b + ', 4 = ' + ln(a, 4) + ' + ' + b + ' = 2' + ln(a, 2) + ' + ' + b, '두 식을 변끼리 빼면 ' + ln(a, 2) + ' = 2, 곧 ' + a + sup(2) + ' = 2 이고 ' + b + ' = 0',
      '따라서 ' + a + sup(2) + ' + ' + b + ' = 2']);
    return { q: '함수 ' + y + ' = ' + f + ' (' + a + ' &gt; 1) 의 그래프와 그 역함수의 그래프가 두 점에서 만나고, 두 교점의 ' + X + '좌표가 ' + x1 + ' 과 ' + x2 + ' 일 때, ' + a + sup(2) + ' + ' + b + ' 의 값은? (단, ' + a + ', ' + b + ' 는 상수)', a: String(a2 + bb), p: { x1: x1, x2: x2, a2: a2, b: bb },
      hint: '증가하는 함수의 그래프와 그 역함수의 그래프가 만나는 점은 직선 ' + y + ' = ' + X + ' 위에 있어. 두 교점의 좌표를 식에 넣어.', sol: sol };
  });
  add('A2', 'fire', 3, function () {
    var a = pick([9, 3, 1]), T0 = pick([20, 25]), k = pick([100, 150, 200]), t1 = 9 / a, ans = 99 / a, T = v('T'), t = v('t'), T0s = sb(T, 0), kk = v('k'), C = ' ' + up('°C'), at = (a === 1 ? '' : a) + t + ' + 1';
    return { q: '어떤 건물에서 불이 난 지 ' + t + '분 후의 실내 온도를 ' + T + C + ' 라 하면 ' + T + ' = ' + T0s + ' + ' + kk + ' log ' + par(at) + ' (' + T0s + ' 은 처음 온도, ' + kk + ' 는 상수) 인 관계가 성립한다고 한다. 처음 온도가 ' + T0 + C + ' 인 이 건물에서 불이 난 지 ' + t1 + '분 후의 온도가 ' + (T0 + k) + C + ' 였을 때, 온도가 ' + (T0 + 2 * k) + C + ' 가 되는 것은 불이 난 지 몇 분 후인가?', a: String(ans), p: { a: a, T0: T0, k: k, t1: t1 },
      hint: '먼저 ' + t + ' = ' + t1 + ' 일 때의 온도로 ' + kk + ' 의 값을 구해. log 10 = 1 이야.',
      sol: [t + ' = ' + t1 + ' 일 때 ' + T + ' = ' + (T0 + k) + ' 이므로 ' + (T0 + k) + ' = ' + T0 + ' + ' + kk + ' log 10, 곧 ' + kk + ' = ' + k,
        T + ' = ' + (T0 + 2 * k) + ' 이면 ' + (T0 + 2 * k) + ' = ' + T0 + ' + ' + k + ' log ' + par(at) + ' 에서 log ' + par(at) + ' = 2',
        at + ' = 100 이므로 ' + t + ' = ' + ans + ' (분)'] };
  });
  add('A2', 'mprod', 3, function () {
    var o = pick([[-1, 3], [-2, 4], [-1, 2], [-2, 3]]), lo = o[0], hi = o[1], e = lo + hi, A = pick([[2, 1], [3, 1], [1, 2], [1, 3]]), a = v('a'), y = v('y'), Mv = v('M'), mv = v('m');
    var aq = Q(A[0], A[1]), val = Q(Math.pow(A[0], e), Math.pow(A[1], e));
    return { q: sg(lo) + ' ≤ ' + X + ' ≤ ' + hi + ' 에서 함수 ' + y + ' = ' + a + sup(X) + ' (' + a + ' &gt; 0, ' + a + ' ≠ 1) 의 최댓값을 ' + Mv + ', 최솟값을 ' + mv + ' 이라 하자. ' + Mv + mv + ' = ' + fq(val) + ' 일 때, 상수 ' + a + ' 의 값은?', a: qs(aq), p: { lo: lo, hi: hi, an: A[0], ad: A[1] },
      hint: '밑이 1 보다 크든 작든 최댓값과 최솟값은 양 끝 ' + X + ' = ' + sg(lo) + ', ' + X + ' = ' + hi + ' 에서 나와. 두 값을 곱해 봐.',
      sol: [y + ' = ' + a + sup(X) + ' 은 ' + a + ' &gt; 1 이면 ' + X + ' 의 값이 증가할 때 ' + y + ' 의 값도 증가하고, 0 &lt; ' + a + ' &lt; 1 이면 감소한다. 어느 경우에나 최댓값과 최솟값은 ' + X + ' = ' + sg(lo) + ', ' + X + ' = ' + hi + ' 일 때의 값이다.',
        Mv + mv + ' = ' + a + sup(sg(lo)) + ' × ' + a + sup(hi) + ' = ' + (e === 1 ? a : a + sup(e)) + ' = ' + fq(val), (e === 1 ? '따라서 ' : a + ' &gt; 0 이므로 ') + a + ' = ' + fq(aq)] };
  });
  add('A2', 'allx', 3, function () {
    var o = pick([[3, 7, 9, 1], [2, 2, 7, 2], [2, 7, 9, 3], [3, 2, 7, 1]]), b = o[0], c = o[1], r = o[2], ans = o[3], s = r - 6, a = v('a'), t = v('t'), ba = b + sup(a);
    var last = Math.pow(b, ans + 1) === r ? ba + ' &lt; ' + r + ' = ' + b + sup(ans + 1) + ' 에서 ' + a + ' &lt; ' + (ans + 1) + ' 이므로 정수 ' + a + ' 의 최댓값은 ' + ans
      : ba + ' &lt; ' + r + ' 이고 ' + b + (ans === 1 ? '' : sup(ans)) + ' = ' + Math.pow(b, ans) + ' &lt; ' + r + ' &lt; ' + Math.pow(b, ans + 1) + ' = ' + b + sup(ans + 1) + ' 이므로 정수 ' + a + ' 의 최댓값은 ' + ans;
    return { q: '모든 실수 ' + X + ' 에 대하여 이차부등식 ' + X + sup(2) + ' ' + M + ' ' + par(ba + ' ' + M + ' 1') + X + ' + ' + ba + ' + ' + c + ' &gt; 0 이 성립하도록 하는 정수 ' + a + ' 의 최댓값은?', a: String(ans), p: { b: b, c: c },
      hint: ba + ' = ' + t + ' 로 놓아 봐. 모든 실수에서 성립하려면 판별식이 음수여야 해.',
      sol: [ba + ' = ' + t + ' (' + t + ' &gt; 0) 로 놓으면 ' + X + sup(2) + ' ' + M + ' ' + par(t + ' ' + M + ' 1') + X + ' + ' + t + ' + ' + c + ' &gt; 0',
        '모든 실수 ' + X + ' 에 대하여 성립하려면 이차방정식 ' + X + sup(2) + ' ' + M + ' ' + par(t + ' ' + M + ' 1') + X + ' + ' + t + ' + ' + c + ' = 0 의 판별식이 음수이어야 하므로 ' + par(t + ' ' + M + ' 1') + sup(2) + ' ' + M + ' 4' + par(t + ' + ' + c) + ' &lt; 0',
        '정리하면 ' + poly([-r * s, -6, 1], t) + ' &lt; 0, 곧 ' + par(t + ' + ' + s) + par(t + ' ' + M + ' ' + r) + ' &lt; 0 이고 ' + t + ' &gt; 0 이므로 0 &lt; ' + t + ' &lt; ' + r, last] };
  });
  add('A2', 'flog3', 2, function () {
    var B = pick([2, 3, 5]), k = B === 2 ? ri(2, 5) : ri(2, 3), a = v('a'), b = v('b'), f = v('f'), val = Math.pow(B, k);
    return { q: '함수 ' + f + '(' + X + ') = ' + ln(B, X) + ' 에 대하여 ' + f + '(' + b + ') ' + M + ' ' + f + '(' + a + ') = ' + k + ' 일 때, ' + fr(b, a) + ' 의 값은?', a: String(val), p: { B: B, k: k },
      hint: '로그의 뺄셈은 진수의 나눗셈으로 합쳐.',
      sol: [f + '(' + b + ') ' + M + ' ' + f + '(' + a + ') = ' + ln(B, b) + ' ' + M + ' ' + ln(B, a) + ' = ' + ln(B, fr(b, a)) + ' = ' + k, '따라서 ' + fr(b, a) + ' = ' + B + sup(k) + ' = ' + val] };
  });
  add('A2', 'grow', 3, function () {
    var o = pick([0, 1, 2]), n = v('n'), A = v('A'), pc = ' ' + up('%');
    if (o === 2) return { q: '어떤 자동차의 가격이 해마다 20' + pc + ' 씩 떨어진다고 한다. 이 자동차의 가격이 처음으로 지금 가격의 절반 이하가 되는 것은 몇 년 후인가? (단, log 2 = 0.3010 으로 계산한다.)', a: '4', p: { o: 2 },
      hint: n + '년 후의 가격은 지금 가격에 0.8 을 ' + n + '번 곱한 값이야. 부등식을 세우고 양변에 상용로그를 취해.',
      sol: ['지금 가격을 ' + A + ' 라 하면 ' + n + '년 후의 가격은 ' + A + ' × 0.8' + sup(n) + ' 이므로 0.8' + sup(n) + ' ≤ ' + fr(1, 2),
        '양변에 상용로그를 취하면 ' + n + ' log 0.8 ≤ ' + M + 'log 2', 'log 0.8 = log ' + fr(8, 10) + ' = 3 log 2 ' + M + ' 1 = ' + M + '0.0970',
        M + '0.0970' + n + ' ≤ ' + M + '0.3010 에서 ' + n + ' ≥ ' + fr('0.3010', '0.0970') + ' = 3.1… 이므로 4년 후'] };
    var times = o === 0 ? 2 : 3, lg = o === 0 ? '0.3010' : '0.4771', qv = o === 0 ? '7.2…' : '11.5…', ans = o === 0 ? 8 : 12;
    return { q: '어떤 그림의 가격이 해마다 10' + pc + ' 씩 오른다고 한다. 이 그림의 가격이 처음으로 지금 가격의 ' + times + '배 이상이 되는 것은 몇 년 후인가? (단, log ' + times + ' = ' + lg + ', log 1.1 = 0.0414 로 계산한다.)', a: String(ans), p: { o: o },
      hint: n + '년 후의 가격은 지금 가격에 1.1 을 ' + n + '번 곱한 값이야. 부등식을 세우고 양변에 상용로그를 취해.',
      sol: ['지금 가격을 ' + A + ' 라 하면 ' + n + '년 후의 가격은 ' + A + ' × 1.1' + sup(n) + ' 이므로 1.1' + sup(n) + ' ≥ ' + times,
        '양변에 상용로그를 취하면 ' + n + ' log 1.1 ≥ log ' + times, n + ' ≥ ' + fr(lg, '0.0414') + ' = ' + qv + ' 이므로 ' + ans + '년 후'] };
  });
  add('A2', 'invsym', 3, function () {
    var b = pick([2, 3]), k = ri(1, 3), q0 = ri(1, 3), m = v('m'), y = v('y'), bk = Math.pow(b, k);
    var g1 = ln(b, bk + X), g2 = ln(b, bk + par(X + ' ' + M + ' ' + q0)), g3 = ln(b, par(X + ' ' + M + ' ' + q0)) + ' + ' + k;
    return { q: '함수 ' + y + ' = ' + b + sup(X) + ' + ' + q0 + ' 의 그래프를 ' + X + '축의 방향으로 ' + m + ' 만큼 평행이동한 그래프가 함수 ' + y + ' = ' + g1 + ' 의 그래프를 ' + X + '축의 방향으로 ' + q0 + ' 만큼 평행이동한 그래프와 직선 ' + y + ' = ' + X + ' 에 대하여 대칭일 때, 상수 ' + m + ' 의 값은?', a: String(k), p: { b: b, k: k, q0: q0 },
      hint: '직선 ' + y + ' = ' + X + ' 에 대하여 대칭인 그래프는 역함수의 그래프야. 로그함수를 옮긴 식의 역함수를 구해.',
      sol: [y + ' = ' + g1 + ' 의 그래프를 ' + X + '축의 방향으로 ' + q0 + ' 만큼 평행이동하면 ' + y + ' = ' + g2 + ' = ' + g3,
        '이 함수의 역함수를 구하려고 ' + X + ' 와 ' + y + ' 를 바꾸면 ' + X + ' = ' + ln(b, par(y + ' ' + M + ' ' + q0)) + ' + ' + k + ' 에서 ' + y + ' ' + M + ' ' + q0 + ' = ' + b + sup(X + ' ' + M + ' ' + k) + ', 곧 ' + y + ' = ' + b + sup(X + ' ' + M + ' ' + k) + ' + ' + q0,
        '이것은 ' + y + ' = ' + b + sup(X) + ' + ' + q0 + ' 의 그래프를 ' + X + '축의 방향으로 ' + k + ' 만큼 평행이동한 것이므로 ' + m + ' = ' + k] };
  });
  add('A2', 'sys2', 3, function () {
    var o = pick([[2, 2, 3, 1, 3], [3, 2, 3, 1, 3], [2, 3, 4, 1, 4], [3, 3, 4, 1, 4], [3, 4, 8, 2, 4], [4, 4, 8, 2, 4]]), c = o[0], k = o[1], d = o[2], r1 = o[3], r2 = o[4], lo = r1, hi = Math.min(c, r2);
    var i1 = '4' + sup(M + X + sup(2)) + ' &gt; ' + par(fr(1, 2)) + sup(2 * c + X), q2 = poly([d, -2, 1]), i2 = ln(2, par(q2)) + ' &lt; ' + ln(2, k + X), al = v('α'), be = v('β');
    return { q: '두 부등식 ' + i1 + ', ' + i2 + ' 를 동시에 만족시키는 ' + X + ' 의 값의 범위가 ' + al + ' &lt; ' + X + ' &lt; ' + be + ' 일 때, ' + al + ' + ' + be + ' 의 값은?', a: String(lo + hi), p: { c: c, k: k, d: d },
      hint: '첫째 부등식은 밑을 2 로 같게 만들고, 둘째 부등식은 진수의 조건을 먼저 적어. 그다음 공통 범위를 찾아.',
      sol: ['4' + sup(M + X + sup(2)) + ' = 2' + sup(M + '2' + X + sup(2)) + ', ' + par(fr(1, 2)) + sup(2 * c + X) + ' = 2' + sup(M + 2 * c + X) + ' 이고 밑 2 가 1 보다 크므로 ' + M + '2' + X + sup(2) + ' &gt; ' + M + 2 * c + X + ', 곧 ' + X + par(X + ' ' + M + ' ' + c) + ' &lt; 0 에서 0 &lt; ' + X + ' &lt; ' + c + ' …… ①',
        '진수의 조건에서 ' + q2 + ' = ' + par(X + ' ' + M + ' 1') + sup(2) + ' + ' + (d - 1) + ' &gt; 0 은 항상 성립하고, ' + k + X + ' &gt; 0 에서 ' + X + ' &gt; 0 …… ②',
        '밑 2 가 1 보다 크므로 ' + q2 + ' &lt; ' + k + X + ', 곧 ' + par(X + ' ' + M + ' ' + r1) + par(X + ' ' + M + ' ' + r2) + ' &lt; 0 에서 ' + r1 + ' &lt; ' + X + ' &lt; ' + r2 + ' …… ③',
        '①, ②, ③ 을 모두 만족시키는 범위는 ' + lo + ' &lt; ' + X + ' &lt; ' + hi + ' 이므로 ' + al + ' + ' + be + ' = ' + (lo + hi)] };
  });
  add('A2', 'maxa', 3, function () {
    var b = pick([2, 3]), p = ri(1, 2), j = ri(1, 2), lo = -1, hi = p + j, a0 = nz(-9, 5), a = v('a'), y = v('y'), Mx = Math.pow(b, j) + a0, ex = p + ' ' + M + ' ' + X;
    return { q: sg(lo) + ' ≤ ' + X + ' ≤ ' + hi + ' 에서 함수 ' + y + ' = ' + par(fr(1, b)) + sup(ex) + ' + ' + a + ' 의 최댓값이 ' + sg(Mx) + ' 일 때, 상수 ' + a + ' 의 값은?', a: String(a0), p: { b: b, p: p, hi: hi, Mx: Mx },
      hint: par(fr(1, b)) + sup(ex) + ' 을 밑이 ' + b + ' 인 식으로 바꾸면 증가하는지 감소하는지 바로 보여.',
      sol: [par(fr(1, b)) + sup(ex) + ' = ' + b + sup(xs_(p)) + ' 이므로 ' + y + ' = ' + b + sup(xs_(p)) + ' + ' + a,
        '밑 ' + b + ' 가 1 보다 크므로 ' + X + ' 의 값이 증가하면 ' + y + ' 의 값도 증가한다. 따라서 ' + X + ' = ' + hi + ' 일 때 최댓값을 가진다.',
        b + (j === 1 ? '' : sup(j)) + ' + ' + a + ' = ' + sg(Mx) + ' 에서 ' + a + ' = ' + sg(a0)] };
  });
  add('A2', 'fa', 3, function () {
    var k = pick([2, 3]), a = v('a'), f = v('f'), ans = Q(k * k * k * k + 1, k * k);
    return { q: '지수함수 ' + f + '(' + X + ') = ' + a + sup(X) + ' 이 ' + k + f + '(' + M + '1) + ' + f + '(1) = ' + (k + 1) + ' 을 만족시킬 때, ' + f + '(' + M + '2) + ' + f + '(2) 의 값은?', a: qs(ans), p: { k: k },
      hint: f + '(' + M + '1) = ' + fr(1, a) + ', ' + f + '(1) = ' + a + ' 를 넣고 양변에 ' + a + ' 를 곱해. 지수함수의 밑은 1 이 아니야.',
      sol: [k + f + '(' + M + '1) + ' + f + '(1) = ' + fr(k, a) + ' + ' + a + ' = ' + (k + 1) + ' 의 양변에 ' + a + ' 를 곱해 정리하면 ' + poly([k, -(k + 1), 1], a) + ' = 0',
        par(a + ' ' + M + ' 1') + par(a + ' ' + M + ' ' + k) + ' = 0 이고 지수함수의 밑은 1 이 아니므로 ' + a + ' = ' + k,
        '따라서 ' + f + '(' + M + '2) + ' + f + '(2) = ' + k + sup(M + '2') + ' + ' + k + sup(2) + ' = ' + fr(1, k * k) + ' + ' + k * k + ' = ' + fq(ans)] };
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
    var tr = pick([[3, 4, 5], [4, 3, 5]]), a = tr[0], b = tr[1], c = tr[2], qd = pick([2, 3, 4]);
    var ss = qd === 2 ? 1 : -1, cs = qd === 4 ? 1 : -1, V = { sin: Q(ss * a, c), cos: Q(cs * b, c), tan: Q(ss * cs * a, b) };
    var given = pick(['sin', 'cos']), want = pick(given === 'sin' ? ['cos', 'tan'] : ['sin', 'tan']), other = given === 'sin' ? 'cos' : 'sin';
    var sol = [other + sup(2) + ' ' + TH + ' = 1 ' + M + ' ' + given + sup(2) + ' ' + TH + ' = 1 ' + M + ' ' + fr(V[given].n * V[given].n, c * c) + ' = ' + fr(V[other].n * V[other].n, c * c), TH + ' 가 제' + qd + '사분면의 각이므로 ' + other + ' ' + TH + ' ' + (V[other].n > 0 ? '&gt;' : '&lt;') + ' 0 이고, ' + other + ' ' + TH + ' = ' + fq(V[other])];
    if (want === 'tan') sol.push('따라서 tan ' + TH + ' = ' + fr('sin ' + TH, 'cos ' + TH) + ' = ' + fq(V.tan));
    return { q: TH + ' 가 제' + qd + '사분면의 각이고 ' + given + ' ' + TH + ' = ' + fq(V[given]) + ' 일 때, ' + want + ' ' + TH + ' 의 값은?', a: qs(V[want]), p: { qd: qd, given: given, gv: [V[given].n, V[given].d], want: want },
      hint: 'sin' + sup(2) + ' ' + TH + ' + cos' + sup(2) + ' ' + TH + ' = 1 로 크기를 구하고, 사분면으로 부호를 정해.', sol: sol };
  });
  add('A3', 'per', 2, function () {
    var f = pick(['sin', 'cos']), a = nz(-5, 5), c = ri(-3, 4), inv = R() < 0.4, k = inv ? ri(1, 2) : ri(2, 4), T = inv ? Q(2, k) : Q(2 * k, 1), Mx = Math.abs(a) + c, kp = inv ? (k === 1 ? '' : k) + 'π' : fr('π', k), w = inv ? kp + X : fr('π' + X, k);
    if (Math.abs(a) === 1) a = a * 2, Mx = Math.abs(a) + c;
    return { q: '함수 ' + v('y') + ' = ' + sg(a) + ' ' + f + ' ' + w + pm(c).replace(/ \+ 0$/, '') + ' 의 주기를 ' + v('p') + ', 최댓값을 ' + v('M') + ' 이라 할 때, ' + v('p') + ' + ' + v('M') + ' 의 값은?', a: qs(qadd(T, Q(Mx, 1))), p: { f: f, a: a, c: c, k: k, inv: inv },
      hint: v('y') + ' = ' + v('a') + ' ' + f + ' ' + v('b') + X + ' + ' + v('c') + ' 의 주기는 ' + fr('2π', '|' + v('b') + '|') + ', 최댓값은 |' + v('a') + '| + ' + v('c') + ' 야.',
      sol: [X + ' 의 계수가 ' + kp + ' 이므로 주기는 ' + v('p') + ' = 2π ÷ ' + kp + ' = ' + fq(T), '최댓값은 ' + v('M') + ' = |' + sg(a) + '|' + (c ? pm(c) : '') + ' = ' + sg(Mx), '따라서 ' + v('p') + ' + ' + v('M') + ' = ' + fq(qadd(T, Q(Mx, 1)))] };
  });
  add('A3', 'tanfr', 2, function () {
    var t, a, b, c, d, num, den;
    do { t = pick([Q(2, 1), Q(3, 1)]); a = ri(1, 3); b = nz(-2, 3); c = ri(1, 2); d = nz(-2, 3); num = qadd(qmul(Q(a, 1), t), Q(b, 1)); den = qadd(qmul(Q(c, 1), t), Q(d, 1)); } while (den.n === 0 || num.n === 0 || a * d === b * c);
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
  add('A4', 'ratio', 3, function () {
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
    return { q: '평행사변형 ABCD 에서 ' + segm('AB') + ' = ' + a + ', ' + segm('BC') + ' = ' + b + ', ∠' + up('B') + ' = ' + th + '° 일 때, 평행사변형 ABCD 의 넓이는?', a: as, p: { a: a, b: b, th: th },
      hint: '대각선 AC 를 그으면 넓이가 같은 삼각형 두 개로 나뉘어. 삼각형의 넓이는 ' + fr(1, 2) + v('a') + v('c') + ' sin ' + v('B') + ' 야.',
      sol: ['평행사변형의 넓이는 삼각형 ABC 의 넓이의 2배이다.', '삼각형 ABC 의 넓이는 ' + fr(1, 2) + ' × ' + a + ' × ' + b + ' × sin ' + th + '° 이고 sin ' + th + '° = ' + sn, '따라서 구하는 넓이는 ' + a + ' × ' + b + ' × ' + sn + ' = ' + amk(as)] };
  });
  add('A4', 'tri3', 3, function () {
    var o = pick([[5, 8, 7, '1/2', '√3/2', '10√3'], [3, 8, 7, '1/2', '√3/2', '6√3'], [7, 8, 13, '-1/2', '√3/2', '14√3'], [3, 5, 7, '-1/2', '√3/2', '15√3/4'], [14, 15, 13, '3/5', '4/5', '84'], [5, 5, 6, '7/25', '24/25', '12'], [5, 5, 8, '-7/25', '24/25', '12'], [13, 15, 4, '63/65', '16/65', '24'], [9, 10, 17, '-3/5', '4/5', '36'], [7, 15, 20, '-3/5', '4/5', '42'], [6, 25, 29, '-3/5', '4/5', '60'], [13, 13, 10, '119/169', '120/169', '60'], [8, 15, 13, '1/2', '√3/2', '30√3'], [5, 6, 5, '3/5', '4/5', '12'], [13, 14, 15, '5/13', '12/13', '84']]);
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
    return { q: '삼각형 ABC 에서 ' + v('b') + ' = ' + b + ', ' + v('c') + ' = ' + c + ' 이고 넓이가 ' + amk(S) + ' 일 때, ' + v('a') + ' 의 값은? (단, ' + (obt ? '90° &lt; ' + v('A') + ' &lt; 180°' : '0° &lt; ' + v('A') + ' &lt; 90°') + ')', a: as, p: { b: b, c: c, obt: obt },
      hint: '넓이 ' + fr(1, 2) + v('b') + v('c') + ' sin ' + v('A') + ' 에서 sin ' + v('A') + ' 를 구하고, 각을 정한 뒤 코사인법칙을 써.',
      sol: [fr(1, 2) + ' × ' + b + ' × ' + c + ' × sin ' + v('A') + ' = ' + amk(S) + ' 에서 sin ' + v('A') + ' = ' + fr(rt(3), 2), v('A') + ' 가 ' + (obt ? '둔각' : '예각') + '이므로 ' + v('A') + ' = ' + A + '°', '코사인법칙에서 ' + v('a') + sup(2) + ' = ' + b + sup(2) + ' + ' + c + sup(2) + ' ' + M + ' 2·' + b + '·' + c + '·cos ' + A + '° = ' + n, v('a') + ' &gt; 0 이므로 ' + v('a') + ' = ' + amk(as)] };
  });
  /* ── 교과서 중단원 마무리 · 대단원 평가 유형: 삼각함수 · 사인법칙과 코사인법칙 (2027-01-01, tools/fit_gens_a34.js) ── */
  function r3_(q) { return (q.n === 1 ? '' : q.n) + '√3' + (q.d === 1 ? '' : '/' + q.d); }
  function piq_(q) { return q.n === 0 ? '0' : q.d === 1 ? (q.n === 1 ? '' : q.n) + 'π' : fr((q.n === 1 ? '' : q.n) + 'π', q.d); }
  add('A3', 'cube3', 3, function () {
    var o = pick([[1, 2], [1, 3], [2, 3]]), n = o[0], d = o[1], s = Q(n, d), sc = Q(n * n - d * d, 2 * d * d), s3 = Q(n * n * n, d * d * d), t2 = Q(3 * n * (d * d - n * n), 2 * d * d * d), ans = Q(3 * n * d * d - n * n * n, 2 * d * d * d);
    var S = 'sin ' + TH, Cc = 'cos ' + TH, S3 = 'sin' + sup(3) + ' ' + TH, C3 = 'cos' + sup(3) + ' ' + TH;
    return { q: S + ' + ' + Cc + ' = ' + fq(s) + ' 일 때, ' + S3 + ' + ' + C3 + ' 의 값은?', a: qs(ans), p: { n: n, d: d },
      hint: '먼저 양변을 제곱해서 ' + S + ' ' + Cc + ' 의 값을 구해. 그다음 ' + par(S + ' + ' + Cc) + sup(3) + ' 을 전개한 식을 써.',
      sol: ['양변을 제곱하면 1 + 2 ' + S + ' ' + Cc + ' = ' + fq(qmul(s, s)) + ' 이므로 ' + S + ' ' + Cc + ' = ' + fq(sc),
        '곱셈 공식의 변형에서 ' + S3 + ' + ' + C3 + ' 은 ' + par(S + ' + ' + Cc) + sup(3) + ' 에서 3 ' + S + ' ' + Cc + ' ' + par(S + ' + ' + Cc) + ' 를 뺀 값과 같다.',
        '따라서 구하는 값은 ' + par(fq(s)) + sup(3) + ' ' + M + ' 3 × ' + par(fq(sc)) + ' × ' + fq(s) + ' = ' + fq(s3) + ' + ' + fq(t2) + ' = ' + fq(ans)] };
  });
  add('A3', 'secmax', 3, function () {
    var L = pick([8, 12, 16, 20, 24]), r = v('r'), l = v('l'), S = v('S'), h = L / 2, r0 = L / 4, ans = r0 * r0;
    return { q: '둘레의 길이가 ' + L + ' 인 부채꼴의 넓이의 최댓값은?', a: String(ans), p: { L: L },
      hint: '반지름의 길이를 ' + r + ' 라 하면 호의 길이는 ' + L + ' ' + M + ' 2' + r + ' 야. 넓이를 ' + r + ' 에 대한 이차식으로 나타내.',
      sol: ['반지름의 길이를 ' + r + ', 호의 길이를 ' + l + ' 이라 하면 2' + r + ' + ' + l + ' = ' + L + ' 이므로 ' + l + ' = ' + L + ' ' + M + ' 2' + r + ' (0 &lt; ' + r + ' &lt; ' + h + ')',
        '넓이는 ' + S + ' = ' + fr(1, 2) + r + l + ' = ' + fr(1, 2) + r + par(L + ' ' + M + ' 2' + r) + ' = ' + M + r + sup(2) + ' + ' + h + r + ' = ' + M + par(r + ' ' + M + ' ' + r0) + sup(2) + ' + ' + ans,
        '따라서 ' + r + ' = ' + r0 + ' 일 때 넓이의 최댓값은 ' + ans + ' (이때 중심각의 크기는 2 이다.)'] };
  });
  add('A3', 'rootk', 3, function () {
    var n = ri(2, 5), sgn = pick([1, -1]), k = v('k'), ans = Q(1 - n * n, 2 * n), sm = Q(-sgn, n), sc = Q(1 - n * n, 2 * n * n), S = 'sin ' + TH, Cc = 'cos ' + TH;
    return { q: '이차방정식 ' + poly([0, sgn, n]) + ' + ' + k + ' = 0 의 두 근이 ' + S + ', ' + Cc + ' 일 때, 상수 ' + k + ' 의 값은?', a: qs(ans), p: { n: n, sgn: sgn },
      hint: '근과 계수의 관계로 두 근의 합과 곱을 써. 합을 제곱하면 곱이 나와.',
      sol: ['근과 계수의 관계에서 ' + S + ' + ' + Cc + ' = ' + fq(sm) + ', ' + S + ' ' + Cc + ' = ' + fr(k, n),
        '첫째 식의 양변을 제곱하면 1 + 2 ' + S + ' ' + Cc + ' = ' + fr(1, n * n) + ' 이므로 ' + S + ' ' + Cc + ' = ' + fq(sc),
        fr(k, n) + ' = ' + fq(sc) + ' 에서 ' + k + ' = ' + fq(ans)] };
  });
  add('A3', 'invcos', 3, function () {
    var o = pick([[Q(8, 1), Q(1, 4), '√3/2'], [Q(4, 1), Q(1, 2), '√2/2'], [Q(8, 3), Q(3, 4), '1/2']]), qd = pick([2, 3, 4]), neg = qd !== 4, c2 = Q(o[1].d - o[1].n, o[1].d);
    var Cc = 'cos ' + TH, S2 = 'sin' + sup(2) + ' ' + TH, C2 = 'cos' + sup(2) + ' ' + TH, lhs = fr(1, '1 + ' + Cc) + ' + ' + fr(1, '1 ' + M + ' ' + Cc);
    return { q: TH + ' 가 제' + qd + '사분면의 각이고 ' + lhs + ' = ' + fq(o[0]) + ' 일 때, ' + Cc + ' 의 값은?', a: (neg ? '-' : '') + o[2], p: { k: [o[0].n, o[0].d], c2: [c2.n, c2.d], qd: qd },
      hint: '좌변을 통분해 봐. 분모가 1 ' + M + ' ' + C2 + ' = ' + S2 + ' 이 돼.',
      sol: ['좌변을 통분하면 ' + fr(par('1 ' + M + ' ' + Cc) + ' + ' + par('1 + ' + Cc), par('1 + ' + Cc) + par('1 ' + M + ' ' + Cc)) + ' = ' + fr(2, '1 ' + M + ' ' + C2) + ' = ' + fr(2, S2),
        fr(2, S2) + ' = ' + fq(o[0]) + ' 에서 ' + S2 + ' = ' + fq(o[1]) + ' 이므로 ' + C2 + ' = 1 ' + M + ' ' + fq(o[1]) + ' = ' + fq(c2),
        TH + ' 가 제' + qd + '사분면의 각이므로 ' + Cc + (neg ? ' &lt; 0' : ' &gt; 0') + ' 이다. 따라서 ' + Cc + ' = ' + (neg ? M : '') + amk(o[2])] };
  });
  add('A3', 'sinab', 3, function () {
    var a0 = pick([2, 3, 4, 6]), b0 = ri(-2, 3), a = v('a'), b = v('b'), f = v('f'), Mx = a0 + b0, fv = Q(a0 + 2 * b0, 2);
    return { q: '함수 ' + f + '(' + X + ') = ' + a + ' sin π' + X + ' + ' + b + ' 의 최댓값이 ' + sg(Mx) + ' 이고 ' + f + par(fr(1, 6)) + ' = ' + fq(fv) + ' 일 때, ' + a + ' ' + M + ' ' + b + ' 의 값은? (단, ' + a + ' &gt; 0 이고 ' + a + ', ' + b + ' 는 상수)', a: String(a0 - b0), p: { a: a0, b: b0 },
      hint: a + ' &gt; 0 이면 최댓값은 ' + a + ' + ' + b + ' 야. ' + X + ' = ' + fr(1, 6) + ' 을 넣은 식과 연립해.',
      sol: [a + ' &gt; 0 이므로 최댓값은 ' + a + ' + ' + b + ' = ' + sg(Mx), f + par(fr(1, 6)) + ' = ' + a + ' sin ' + fr('π', 6) + ' + ' + b + ' = ' + fr(1, 2) + a + ' + ' + b + ' = ' + fq(fv),
        '두 식을 연립하여 풀면 ' + a + ' = ' + a0 + ', ' + b + ' = ' + sg(b0) + ' 이므로 ' + a + ' ' + M + ' ' + b + ' = ' + sg(a0 - b0)] };
  });
  add('A3', 'eqsum2', 3, function () {
    var i = ri(0, 3), s2 = 'sin' + sup(2) + ' ' + X, c2 = 'cos' + sup(2) + ' ' + X, sx = 'sin ' + X, cx = 'cos ' + X, k = v('k'), h = fr(1, 2), P = function (n, d) { return piq_(Q(n, d)); };
    var V = [
      { dom: 'π', eq: '8 ' + c2 + ' + 2 ' + sx + ' ' + M + ' 7 = 0', k: '1', one: sx,
        sol: [c2 + ' = 1 ' + M + ' ' + s2 + ' 이므로 8' + par('1 ' + M + ' ' + s2) + ' + 2 ' + sx + ' ' + M + ' 7 = 0, 곧 8 ' + s2 + ' ' + M + ' 2 ' + sx + ' ' + M + ' 1 = 0',
          par('4 ' + sx + ' + 1') + par('2 ' + sx + ' ' + M + ' 1') + ' = 0 에서 ' + sx + ' = ' + M + fr(1, 4) + ' 또는 ' + sx + ' = ' + h,
          '0 ≤ ' + X + ' &lt; π 에서 ' + sx + ' ≥ 0 이므로 ' + sx + ' = ' + h + ', 곧 ' + X + ' = ' + P(1, 6) + ' 또는 ' + X + ' = ' + P(5, 6), '모든 해의 합은 π 이므로 ' + k + ' = 1'] },
      { dom: '2π', eq: '2 ' + c2 + ' + 3 ' + sx + ' ' + M + ' 3 = 0', k: '3/2', one: sx,
        sol: [c2 + ' = 1 ' + M + ' ' + s2 + ' 이므로 2' + par('1 ' + M + ' ' + s2) + ' + 3 ' + sx + ' ' + M + ' 3 = 0, 곧 2 ' + s2 + ' ' + M + ' 3 ' + sx + ' + 1 = 0',
          par('2 ' + sx + ' ' + M + ' 1') + par(sx + ' ' + M + ' 1') + ' = 0 에서 ' + sx + ' = ' + h + ' 또는 ' + sx + ' = 1',
          sx + ' = ' + h + ' 에서 ' + X + ' = ' + P(1, 6) + ', ' + P(5, 6) + ' 이고 ' + sx + ' = 1 에서 ' + X + ' = ' + P(1, 2), '모든 해의 합은 ' + P(3, 2) + ' 이므로 ' + k + ' = ' + fr(3, 2)] },
      { dom: '2π', eq: '2 ' + s2 + ' + 3 ' + cx + ' ' + M + ' 3 = 0', k: '2', one: cx,
        sol: [s2 + ' = 1 ' + M + ' ' + c2 + ' 이므로 2' + par('1 ' + M + ' ' + c2) + ' + 3 ' + cx + ' ' + M + ' 3 = 0, 곧 2 ' + c2 + ' ' + M + ' 3 ' + cx + ' + 1 = 0',
          par('2 ' + cx + ' ' + M + ' 1') + par(cx + ' ' + M + ' 1') + ' = 0 에서 ' + cx + ' = ' + h + ' 또는 ' + cx + ' = 1',
          cx + ' = ' + h + ' 에서 ' + X + ' = ' + P(1, 3) + ', ' + P(5, 3) + ' 이고 ' + cx + ' = 1 에서 ' + X + ' = 0', '모든 해의 합은 2π 이므로 ' + k + ' = 2'] },
      { dom: '2π', eq: '2 ' + s2 + ' ' + M + ' ' + cx + ' ' + M + ' 1 = 0', k: '3', one: cx,
        sol: [s2 + ' = 1 ' + M + ' ' + c2 + ' 이므로 2' + par('1 ' + M + ' ' + c2) + ' ' + M + ' ' + cx + ' ' + M + ' 1 = 0, 곧 2 ' + c2 + ' + ' + cx + ' ' + M + ' 1 = 0',
          par('2 ' + cx + ' ' + M + ' 1') + par(cx + ' + 1') + ' = 0 에서 ' + cx + ' = ' + h + ' 또는 ' + cx + ' = ' + M + '1',
          cx + ' = ' + h + ' 에서 ' + X + ' = ' + P(1, 3) + ', ' + P(5, 3) + ' 이고 ' + cx + ' = ' + M + '1 에서 ' + X + ' = π', '모든 해의 합은 3π 이므로 ' + k + ' = 3'] }][i];
    return { q: '0 ≤ ' + X + ' &lt; ' + V.dom + ' 에서 방정식 ' + V.eq + ' 의 모든 해의 합이 ' + k + 'π 일 때, ' + k + ' 의 값은?', a: V.k, p: { i: i },
      hint: '제곱인 쪽을 바꿔서 ' + V.one + ' 만 남겨. 그러면 ' + V.one + ' 에 대한 이차방정식이 돼.', sol: V.sol };
  });
  add('A3', 'same', 3, function () {
    var o = pick([[1, 2, 1, 1, 4], [1, 2, 1, 1, 7], [1, 1, 3, 2, 4], [0, 1, 1, 2, 6], [1, 2, 1, 1, 6], [0, 1, 1, 2, 7]]), Lq = Q(o[0], o[1]), Hq = Q(o[2], o[3]), m = o[4], n = v('n'), k = v('k'), n0 = null, i;
    for (i = -10; i <= 10; i++) if (2 * i * Lq.d > Lq.n * (m - 1) && 2 * i * Hq.d < Hq.n * (m - 1)) n0 = i;
    var co2 = Q(2, m - 1), gen = (co2.d === 1 ? co2.n + n + 'π' : fr((co2.n === 1 ? '' : co2.n) + n, co2.d) + 'π'), kq = Q(2 * n0, m - 1), lb = Q(Lq.n * (m - 1), 2 * Lq.d), hb = Q(Hq.n * (m - 1), 2 * Hq.d);
    return { q: piq_(Lq) + ' &lt; ' + TH + ' &lt; ' + piq_(Hq) + ' 이고 각 ' + TH + ' 를 나타내는 동경과 각 ' + m + TH + ' 를 나타내는 동경이 일치할 때, ' + TH + ' = ' + k + 'π 이다. 상수 ' + k + ' 의 값은?', a: qs(kq), p: { L: [Lq.n, Lq.d], H: [Hq.n, Hq.d], m: m },
      hint: '두 동경이 일치하면 두 각의 차가 2π 의 정수배야. ' + m + TH + ' ' + M + ' ' + TH + ' = 2' + n + 'π 로 놓아.',
      sol: ['두 동경이 일치하므로 ' + m + TH + ' ' + M + ' ' + TH + ' = 2' + n + 'π (' + n + ' 은 정수), 곧 ' + TH + ' = ' + gen,
        piq_(Lq) + ' &lt; ' + gen + ' &lt; ' + piq_(Hq) + ' 에서 ' + fq(lb) + ' &lt; ' + n + ' &lt; ' + fq(hb) + ' 이므로 ' + n + ' = ' + n0,
        '따라서 ' + TH + ' = ' + piq_(kq) + ' 이므로 ' + k + ' = ' + fq(kq)] };
  });
  add('A4', 'Rcos', 3, function () {
    var o = pick([[5, 3, 120, 7], [3, 5, 120, 7], [8, 3, 60, 7], [8, 5, 60, 7], [7, 8, 120, 13], [3, 8, 60, 7], [15, 7, 60, 13], [7, 15, 60, 13]]), a = o[0], b = o[1], C = o[2], c = o[3], Rr = v('R'), cc = v('c'), ans = r3_(Q(c, 3));
    return { q: '삼각형 ABC 에서 ' + v('a') + ' = ' + a + ', ' + v('b') + ' = ' + b + ', ' + v('C') + ' = ' + C + '° 일 때, 삼각형 ABC 의 외접원의 반지름의 길이는?', a: ans, p: { a: a, b: b, C: C },
      hint: '코사인법칙으로 ' + cc + ' 를 먼저 구해. 그다음 사인법칙 ' + fr(cc, 'sin ' + v('C')) + ' = 2' + Rr + ' 를 써.',
      sol: ['코사인법칙에서 ' + cc + sup(2) + ' = ' + a + sup(2) + ' + ' + b + sup(2) + ' ' + M + ' 2 × ' + a + ' × ' + b + ' × cos ' + C + '° = ' + a * a + ' + ' + b * b + (C === 120 ? ' + ' : ' ' + M + ' ') + a * b + ' = ' + c * c + ' 이므로 ' + cc + ' = ' + c,
        '외접원의 반지름의 길이를 ' + Rr + ' 라 하면 사인법칙에서 ' + fr(cc, 'sin ' + v('C')) + ' = 2' + Rr,
        Rr + ' = ' + fr(c, '2 sin ' + C + '°') + ' = ' + fr(c, rt(3)) + ' = ' + amk(ans)] };
  });
  add('A4', 'triA', 3, function () {
    var o = pick([[4, 60, '4√2', 45], [2, 45, '2', 30], [2, 60, '2', 30], [2, 120, '2', 30], [4, 45, '4', 30], [3, 60, '3√2', 45], [3, 120, '3', 30]]), Rr = o[0], A = o[1], bs = o[2], B = o[3], C = 180 - A - B, sv = B === 45 ? '√2/2' : '1/2';
    return { q: '삼각형 ABC 의 외접원의 반지름의 길이가 ' + Rr + ' 이고 ' + v('A') + ' = ' + A + '°, ' + v('b') + ' = ' + amk(bs) + ' 일 때, ' + v('C') + ' 의 크기는 몇 도인가?', a: String(C), p: { R: Rr, A: A, B: B },
      hint: '사인법칙 ' + fr(v('b'), 'sin ' + v('B')) + ' = 2' + v('R') + ' 로 sin ' + v('B') + ' 의 값을 구해. 세 내각의 크기의 합은 180° 야.',
      sol: ['사인법칙에서 ' + fr(v('b'), 'sin ' + v('B')) + ' = 2' + v('R') + ' 이므로 sin ' + v('B') + ' = ' + fr(v('b'), '2' + v('R')) + ' = ' + fr(amk(bs), 2 * Rr) + ' = ' + amk(sv),
        v('B') + ' = ' + B + '° 또는 ' + v('B') + ' = ' + (180 - B) + '° 인데, ' + v('A') + ' + ' + v('B') + ' &lt; 180° 이어야 하므로 ' + v('B') + ' = ' + B + '°',
        '따라서 ' + v('C') + ' = 180° ' + M + ' ' + par(A + '° + ' + B + '°') + ' = ' + C + '°'] };
  });
  add('A4', 'sinapb', 2, function () {
    var a, b, s; do { a = ri(3, 10); b = ri(3, 10); s = pick([[1, 2], [2, 3], [3, 4], [1, 3]]); } while (a * b * s[0] % (2 * s[1]));
    var S = a * b * s[0] / (2 * s[1]), A = v('A'), B = v('B'), C = v('C');
    return { q: '삼각형 ABC 에서 ' + v('a') + ' = ' + a + ', ' + v('b') + ' = ' + b + ', sin ' + par(A + ' + ' + B) + ' = ' + fr(s[0], s[1]) + ' 일 때, 삼각형 ABC 의 넓이는?', a: String(S), p: { a: a, b: b, sn: s[0], sd: s[1] },
      hint: A + ' + ' + B + ' = 180° ' + M + ' ' + C + ' 이니까 sin ' + par(A + ' + ' + B) + ' = sin ' + C + ' 야.',
      sol: [A + ' + ' + B + ' + ' + C + ' = 180° 이므로 ' + A + ' + ' + B + ' = 180° ' + M + ' ' + C, 'sin ' + par(A + ' + ' + B) + ' = sin ' + par('180° ' + M + ' ' + C) + ' 이고 이 값은 sin ' + C + ' 와 같으므로 sin ' + C + ' = ' + fr(s[0], s[1]),
        '넓이는 ' + fr(1, 2) + v('a') + v('b') + ' sin ' + C + ' = ' + fr(1, 2) + ' × ' + a + ' × ' + b + ' × ' + fr(s[0], s[1]) + ' = ' + S] };
  });
  add('A4', 'bisect', 3, function () {
    var o = pick([[6, 4], [6, 3], [4, 4], [3, 2], [12, 4], [12, 6], [10, 10], [4, 6]]), c = o[0], b = o[1], ans = Q(b * c, b + c), x = v('x'), h = fr(1, 2);
    return { q: '삼각형 ABC 에서 ' + segm('AB') + ' = ' + c + ', ' + segm('AC') + ' = ' + b + ', ' + v('A') + ' = 120° 이고, ∠A 의 이등분선이 변 BC 와 만나는 점을 D 라 할 때, 선분 AD 의 길이는?', a: qs(ans), p: { b: b, c: c },
      hint: '삼각형 ABC 의 넓이는 두 삼각형 ABD, ACD 의 넓이의 합과 같아. ' + segm('AD') + ' = ' + x + ' 로 놓고 넓이로 식을 세워.',
      sol: [segm('AD') + ' = ' + x + ' 라 하자. ∠BAD = ∠CAD = 60° 이고, 삼각형 ABC 의 넓이는 두 삼각형 ABD, ACD 의 넓이의 합과 같다.',
        '삼각형 ABC 의 넓이는 ' + h + ' × ' + c + ' × ' + b + ' × sin 120°', '삼각형 ABD 의 넓이는 ' + h + ' × ' + c + ' × ' + x + ' × sin 60° 이고, 삼각형 ACD 의 넓이는 ' + h + ' × ' + b + ' × ' + x + ' × sin 60°',
        'sin 120° = sin 60° 이므로 ' + c * b + ' = ' + (c + b) + x + ', 곧 ' + x + ' = ' + fq(ans)] };
  });
  add('A4', 'quadS', 3, function () {
    var o = pick([[5, 3, 120, 7, 8, 3, 60], [3, 5, 120, 7, 3, 8, 60], [8, 3, 60, 7, 5, 3, 120], [8, 5, 60, 7, 3, 5, 120], [5, 8, 60, 7, 5, 3, 120]]), AB = o[0], AD = o[1], A = o[2], BD = o[3], BC = o[4], CD = o[5], C = o[6], h = fr(1, 2);
    var t1 = Q(AB * AD, 4), t2 = Q(BC * CD, 4), tot = Q(AB * AD + BC * CD, 4), ans = r3_(tot), cn = BC * BC + CD * CD - BD * BD;
    return { q: '사각형 ABCD 에서 ' + segm('AB') + ' = ' + AB + ', ' + segm('BC') + ' = ' + BC + ', ' + segm('CD') + ' = ' + CD + ', ' + segm('DA') + ' = ' + AD + ', ' + v('A') + ' = ' + A + '° 일 때, 사각형 ABCD 의 넓이는? (단, 두 점 A, C 는 직선 BD 에 대하여 서로 반대쪽에 있다.)', a: ans, p: { AB: AB, AD: AD, A: A, BC: BC, CD: CD },
      hint: '대각선 BD 를 그어 두 삼각형으로 나눠. 삼각형 ABD 에서 ' + segm('BD') + ' 를, 삼각형 BCD 에서 ' + v('C') + ' 를 차례로 구해.',
      sol: ['삼각형 ABD 에서 코사인법칙을 쓰면 ' + segm('BD') + sup(2) + ' = ' + AB + sup(2) + ' + ' + AD + sup(2) + ' ' + M + ' 2 × ' + AB + ' × ' + AD + ' × cos ' + A + '° 이고, 이 값이 ' + BD * BD + ' 이므로 ' + segm('BD') + ' = ' + BD,
        '삼각형 BCD 에서 cos ' + v('C') + ' = ' + fr(BC + sup(2) + ' + ' + CD + sup(2) + ' ' + M + ' ' + BD + sup(2), '2 × ' + BC + ' × ' + CD) + ' = ' + fq(Q(cn, 2 * BC * CD)) + ' 이므로 ' + v('C') + ' = ' + C + '°',
        '삼각형 ABD 의 넓이는 ' + h + ' × ' + AB + ' × ' + AD + ' × sin ' + A + '° = ' + amk(r3_(t1)) + ', 삼각형 BCD 의 넓이는 ' + h + ' × ' + BC + ' × ' + CD + ' × sin ' + C + '° = ' + amk(r3_(t2)),
        '따라서 사각형 ABCD 의 넓이는 ' + amk(r3_(t1)) + ' + ' + amk(r3_(t2)) + ' = ' + amk(ans)] };
  });
  add('A4', 'lineang', 3, function () {
    var o = pick([[1, 3, '2√5/5'], [1, 2, '3√10/10'], [2, 3, '7√2/10']]), m1 = o[0], m2 = o[1], y = v('y'), OA2 = 1 + m1 * m1, OB2 = 1 + m2 * m2, AB = m2 - m1, num = OA2 + OB2 - AB * AB;
    var L = function (m) { return y + ' = ' + (m === 1 ? '' : m) + X; };
    return { q: '두 직선 ' + L(m1) + ', ' + L(m2) + ' 가 이루는 예각의 크기를 ' + TH + ' 라 할 때, cos ' + TH + ' 의 값은?', a: o[2], p: { m1: m1, m2: m2 },
      hint: '두 직선 위에 ' + X + '좌표가 1 인 점을 하나씩 잡고, 원점과 이어 삼각형을 만들어. 세 변의 길이를 알면 코사인법칙을 쓸 수 있어.',
      sol: ['두 직선 위에 ' + X + '좌표가 1 인 점 ' + up('A') + '(1, ' + m1 + '), ' + up('B') + '(1, ' + m2 + ') 를 잡으면 원점 ' + up('O') + ' 에 대하여 ' + segm('OA') + ' = ' + rt(OA2) + ', ' + segm('OB') + ' = ' + rt(OB2) + ', ' + segm('AB') + ' = ' + AB,
        '삼각형 OAB 에서 코사인법칙을 쓰면 cos ' + TH + ' = ' + fr(OA2 + ' + ' + OB2 + ' ' + M + ' ' + AB * AB, '2 × ' + rt(OA2) + ' × ' + rt(OB2)) + ' = ' + fr(num, '2' + rt(OA2 * OB2)),
        '분모를 유리화하면 cos ' + TH + ' = ' + amk(o[2])] };
  });
  add('A4', 'sin3', 3, function () {
    var o = pick([[75, 45, 60, 3, 1, 3, 6], [105, 45, 30, 1, 1, 1, 2], [105, 30, 45, 2, 1, 2, 2], [75, 60, 45, 2, 1, 2, 6]]), A = o[0], B = o[1], C = o[2], m = ri(1, 3), c = o[3] * m, cf = Q(c * o[4], o[5]), an = (cf.n === 1 ? '' : cf.n) + '√' + o[6] + (cf.d === 1 ? '' : '/' + cf.d);
    return { q: '삼각형 ABC 에서 ' + v('c') + ' = ' + c + ', ' + v('A') + ' = ' + A + '°, ' + v('B') + ' = ' + B + '° 일 때, ' + v('b') + ' 의 값은?', a: an, p: { c: c, A: A, B: B },
      hint: '먼저 ' + v('C') + ' 의 크기를 구해. 그러면 ' + v('c') + ' 와 ' + v('C') + ' 가 짝이 되어 사인법칙을 쓸 수 있어.',
      sol: [v('C') + ' = 180° ' + M + ' ' + par(A + '° + ' + B + '°') + ' = ' + C + '°', '사인법칙에서 ' + fr(v('b'), 'sin ' + B + '°') + ' = ' + fr(c, 'sin ' + C + '°'),
        v('b') + ' = ' + c + ' × sin ' + B + '° ÷ sin ' + C + '° = ' + c + ' × ' + amk(SINV[B]) + ' ÷ ' + amk(SINV[C]) + ' = ' + amk(an)] };
  });
  // A5
  add('A5', 'mid', 1, function () {
    // 세 수 가운데 하나만 모르게 한다(at = a 의 자리)
    var s = ri(-5, 9), d = nz(-4, 5), at = pick([1, 1, 2, 0]), z = [s, s + d, s + 2 * d], A = v('a'), val = z[at], u = z[at === 0 ? 1 : 0], w = z[at === 2 ? 1 : 2];
    return { q: '세 수 ' + z.map(function (x, i) { return i === at ? A : sg(x); }).join(', ') + ' 가 이 순서대로 등차수열을 이룰 때, ' + A + ' 의 값은?', a: String(val), p: { at: at, u: u, w: w },
      hint: '세 수가 이 순서대로 등차수열을 이루면 (가운데 수) × 2 = (양 끝 두 수의 합) 이야.',
      sol: at === 1 ? ['가운데 수 ' + A + ' 는 양 끝 두 수의 등차중항이므로 2' + A + ' = ' + sg(u) + ' + ' + pn(w) + ' = ' + sg(u + w), '따라서 ' + A + ' = ' + sg(val)]
        : at === 2 ? ['가운데 수 ' + sg(w) + ' 가 양 끝 두 수의 등차중항이므로 2 × ' + pn(w) + ' = ' + sg(u) + ' + ' + A, '따라서 ' + A + ' = ' + sg(2 * w) + ' ' + M + ' ' + pn(u) + ' = ' + sg(val)]
          : ['가운데 수 ' + sg(u) + ' 가 양 끝 두 수의 등차중항이므로 2 × ' + pn(u) + ' = ' + A + ' + ' + pn(w), '따라서 ' + A + ' = ' + sg(2 * u) + ' ' + M + ' ' + pn(w) + ' = ' + sg(val)] };
  });
  add('A5', 'gmid', 2, function () {
    var o = pick([[1, 2], [2, 2], [3, 2], [5, 2], [1, 3], [2, 3], [3, 3], [1, 4], [8, Q(1, 2)], [16, Q(1, 2)], [24, Q(1, 2)], [27, Q(1, 3)]]), x = o[0], r = typeof o[1] === 'number' ? Q(o[1], 1) : o[1];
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
  add('A5', 'Sn2an', 3, function () {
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
  add('A6', 'from', 3, function () {
    var a = nz(-2, 3), b = ri(-3, 4), m = ri(3, 6), n = m + ri(3, 6), k = v('k'), F = function (t) { return a * t * (t + 1) / 2 + b * t; }, body = pob([b, a], k);
    return { q: sig(k + '=' + m, n, body) + ' 의 값은?', a: String(F(n) - F(m - 1)), p: { a: a, b: b, m: m, n: n },
      hint: k + ' = 1 부터 더한 것에서 ' + k + ' = 1 부터 ' + (m - 1) + ' 까지 더한 것을 빼.',
      sol: ['(주어진 식) = ' + sig(k + '=1', n, body) + ' ' + M + ' ' + sig(k + '=1', m - 1, body), sig(k + '=1', n, body) + ' = ' + sg(F(n)) + ', ' + sig(k + '=1', m - 1, body) + ' = ' + sg(F(m - 1)) + ' 이므로 구하는 값은 ' + sg(F(n) - F(m - 1))] };
  });
  add('A6', 'cube', 2, function () {
    var n = ri(3, 5), c = n === 5 ? 0 : pick([0, 1, -1, 2]), k = v('k'), h = n * (n + 1) / 2, val = h * h + c * h;
    return { q: sig(k + '=1', n, c ? par(poly([0, c, 0, 1], k)) : k + sup(3)) + ' 의 값은?', a: String(val), p: { n: n, c: c },
      hint: sig(k + '=1', v('n'), k + sup(3)) + ' = ' + '{' + fr(v('n') + '(' + v('n') + ' + 1)', 2) + '}' + sup(2) + ' 을 써.',
      sol: [sig(k + '=1', n, k + sup(3)) + ' = ' + par(fr(n + '·' + (n + 1), 2)) + sup(2) + ' = ' + h + sup(2) + ' = ' + h * h].concat(c ? [sig(k + '=1', n, k) + ' = ' + h + ' 이므로 구하는 값은 ' + h * h + ' + ' + pn(c) + '·' + h + ' = ' + val] : []) };
  });
  add('A6', 'tlog', 2, function () {
    var o = pick([[2, 3, 2], [2, 7, 3], [2, 15, 4], [2, 31, 5], [3, 2, 1], [3, 8, 2], [3, 26, 3], [5, 4, 1], [5, 24, 2]]), b = o[0], n = o[1], e = o[2], k = v('k');
    return { q: sig(k + '=1', n, ln(b, par('1 + ' + fr(1, k)))) + ' 의 값은?', a: String(e), p: { b: b, n: n },
      hint: '1 + ' + fr(1, k) + ' = ' + fr(k + ' + 1', k) + ' 이야. 로그의 합은 진수의 곱으로 합쳐져.',
      sol: ['1 + ' + fr(1, k) + ' = ' + fr(k + ' + 1', k) + ' 이다.', '(주어진 식) = ' + dotted(upto(1, n, function (i) { return ln(b, fr(i + 1, i)); }), ' + ', 2), '로그의 합은 진수의 곱의 로그이므로 ' + ln(b, par(dotted(upto(1, n, function (i) { return fr(i + 1, i); }), ' × ', 2))) + ' = ' + ln(b, n + 1), (n + 1) + ' = ' + b + sup(e) + ' 이므로 구하는 값은 ' + e] };
  });
  add('A6', 'rat', 3, function () {
    var s = ri(2, 10), n = s * s - 1, k = v('k');
    return { q: sig(k + '=1', n, fr(1, rt(k + ' + 1') + ' + ' + rt(k))) + ' 의 값은?', a: String(s - 1), p: { n: n },
      hint: '분모를 유리화하면 ' + rt(k + ' + 1') + ' ' + M + ' ' + rt(k) + ' 가 돼. 차례로 써 보면 중간 항이 지워져.',
      sol: ['분모를 유리화하면 ' + fr(1, rt(k + ' + 1') + ' + ' + rt(k)) + ' = ' + rt(k + ' + 1') + ' ' + M + ' ' + rt(k), '(주어진 식) = ' + dotted(upto(1, n, function (i) { return '(' + rt(i + 1) + ' ' + M + ' ' + (i === 1 ? '1' : rt(i)) + ')'; }), ' + ', 2), '중간 항이 모두 지워지므로 ' + rt(n + 1) + ' ' + M + ' 1 = ' + s + ' ' + M + ' 1 = ' + (s - 1)] };
  });
  add('A6', 'even', 3, function () {
    var c = nz(-2, 4), m = ri(4, 8), n = v('n'), k = v('k'), val = 2 * m * (m + 1) + (c - 1) * m;
    return { q: '수열 {' + an(n) + '} 에 대하여 ' + sig(k + '=1', n, an(k)) + ' = ' + poly([0, c, 1], n) + ' 일 때, ' + sig(k + '=1', m, an('2' + k)) + ' 의 값은?', a: String(val), p: { c: c, m: m },
      hint: '합에서 일반항을 구해: ' + an(n) + ' = ' + sb(v('S'), n) + ' ' + M + ' ' + sb(v('S'), n + ' ' + M + ' 1') + '. 그다음 ' + n + ' 자리에 2' + k + ' 를 넣어.',
      sol: [sb(v('S'), n) + ' = ' + poly([0, c, 1], n) + ' 이라 하면 ' + n + ' ≥ 2 일 때 ' + an(n) + ' = ' + sb(v('S'), n) + ' ' + M + ' ' + sb(v('S'), n + ' ' + M + ' 1') + ' = ' + poly([c - 1, 2], n) + ' 이고, ' + an(1) + ' = ' + sb(v('S'), 1) + ' = ' + sg(1 + c) + ' 도 이 식을 만족시킨다.', an('2' + k) + ' = ' + poly([c - 1, 4], k), '따라서 ' + sig(k + '=1', m, pob([c - 1, 4], k)) + ' = 4·' + fr(m + '·' + (m + 1), 2) + (c - 1 ? ' + ' + pn(c - 1) + '·' + m : '') + ' = ' + val] };
  });
  // A7
  add('A7', 'arec', 1, function () {
    var kind = ri(0, 3), n = v('n'), a1, a2, k, val, rule, why;
    if (kind < 2) { a1 = ri(-4, 8); var d = nz(-3, 5); a2 = a1 + d; k = ri(6, 12); val = a1 + (k - 1) * d;
      rule = kind === 0 ? an(n + '+1') + ' ' + M + ' ' + an(n) + ' = ' + sg(d) : '2' + an(n + '+1') + ' = ' + an(n) + ' + ' + an(n + '+2');
      why = kind === 0 ? '이웃한 두 항의 차가 ' + sg(d) + ' 로 일정하므로 공차가 ' + sg(d) + ' 인 등차수열이다.' : '가운데 항이 양옆 두 항의 평균이므로 등차수열이고, 공차는 ' + an(2) + ' ' + M + ' ' + an(1) + ' = ' + sg(d);
      return { q: recq(an(1) + ' = ' + sg(a1) + (kind === 1 ? ', ' + an(2) + ' = ' + sg(a2) : ''), rule, k), a: String(val), p: { kind: kind, a1: a1, a2: a2, k: k },
        hint: '이 관계식이 등차수열을 뜻하는지 등비수열을 뜻하는지부터 읽어.', sol: [why, '따라서 ' + an(k) + ' = ' + sg(a1) + ' + ' + (k - 1) + '·' + pn(d) + ' = ' + sg(val)] }; }
    a1 = ri(1, 3); var r = pick([2, 3, -2]); a2 = a1 * r; k = r === 3 ? 4 : ri(4, 6); val = a1 * Math.pow(r, k - 1);
    rule = kind === 2 ? an(n + '+1') + ' = ' + sg(r) + an(n) : an(n + '+1') + sup(2) + ' = ' + an(n) + an(n + '+2');
    why = kind === 2 ? '뒤의 항이 앞의 항의 ' + sg(r) + '배로 일정하므로 공비가 ' + sg(r) + ' 인 등비수열이다.' : '가운데 항의 제곱이 양옆 두 항의 곱과 같으므로 등비수열이고, 공비는 ' + fr(an(2), an(1)) + ' = ' + sg(r);
    return { q: recq(an(1) + ' = ' + a1 + (kind === 3 ? ', ' + an(2) + ' = ' + sg(a2) : ''), rule, k), a: String(val), p: { kind: kind, a1: a1, a2: a2, k: k },
      hint: '이 관계식이 등차수열을 뜻하는지 등비수열을 뜻하는지부터 읽어.', sol: [why, '따라서 ' + an(k) + ' = ' + a1 + ' × ' + pn(r) + sup(k - 1) + ' = ' + sg(val)] };
  });
  add('A7', 'nrat', 2, function () {
    var up2 = R() < 0.5, c = pick([2, 3, 4, 6, 12]), m = ri(5, 10), n = v('n'), res = up2 ? Q(c * m, 1) : Q(c, m);
    var f = up2 ? fr(n + ' + 1', n) : fr(n, n + ' + 1'), chain = dotted(upto(1, m - 1, function (i) { return up2 ? fr(i + 1, i) : fr(i, i + 1); }), ' × ', 2);
    return { q: recq(an(1) + ' = ' + c, an(n + '+1') + ' = ' + f + an(n), m), a: qs(res), p: { c: c, m: m, up: up2 },
      hint: n + ' = 1, 2, 3, … 을 차례로 넣어 곱해 봐. 분모와 분자가 줄줄이 약분돼.',
      sol: [n + ' = ' + dotted(upto(1, m - 1), ', ', 2) + jo(m - 1, ' 을', ' 를') + ' 차례로 넣어 곱하면 ' + an(m) + ' = ' + an(1) + ' × ' + chain, '약분하면 ' + an(m) + ' = ' + c + ' × ' + (up2 ? String(m) : fr(1, m)) + ' = ' + fq(res)] };
  });
  add('A7', 'ind', 2, function () {
    var id = ri(0, 4), c = ri(2, 5), n = v('n'), k = v('k');
    var L = ['1 + 2 + 3 + … + ' + n, '1 + 3 + 5 + … + (2' + n + ' ' + M + ' 1)', '1 + 2 + 2' + sup(2) + ' + … + 2' + sup(n + ' ' + M + ' 1'), '1·2 + 2·3 + 3·4 + … + ' + n + '(' + n + ' + 1)', '1' + sup(2) + ' + 2' + sup(2) + ' + 3' + sup(2) + ' + … + ' + n + sup(2)][id];
    var Rr = [fr(n + '(' + n + ' + 1)', 2), n + sup(2), '2' + sup(n) + ' ' + M + ' 1', fr(n + '(' + n + ' + 1)(' + n + ' + 2)', 3), fr(n + '(' + n + ' + 1)(2' + n + ' + 1)', 6)][id];
    var T = [k + ' + 1', '2' + k + ' + 1', '2' + sup(k), '(' + k + ' + 1)(' + k + ' + 2)', '(' + k + ' + 1)' + sup(2)][id], val = [c + 1, 2 * c + 1, Math.pow(2, c), (c + 1) * (c + 2), (c + 1) * (c + 1)][id];
    return { q: '모든 자연수 ' + n + ' 에 대하여 등식 ' + L + ' = ' + Rr + ' 이 성립함을 수학적 귀납법으로 증명하려고 한다. ' + n + ' = ' + k + ' 일 때 이 등식이 성립한다고 가정하고 양변에 (가) 를 더하면 ' + n + ' = ' + k + ' + 1 일 때도 성립함을 보일 수 있다. (가)에 알맞은 식을 ' + v('f') + '(' + k + ') 라 할 때, ' + v('f') + '(' + c + ') 의 값은?', a: String(val), p: { id: id, c: c },
      hint: n + ' = ' + k + ' + 1 일 때의 좌변은 ' + n + ' = ' + k + ' 일 때의 좌변보다 항이 하나 더 많아. 그 항이 ' + v('f') + '(' + k + ') 야.',
      sol: [n + ' = ' + k + ' + 1 일 때의 좌변은 ' + n + ' = ' + k + ' 일 때의 좌변에 (' + k + ' + 1)번째 항을 더한 것이다.', '좌변의 ' + n + '번째 항에 ' + n + ' = ' + k + ' + 1 을 넣으면 ' + v('f') + '(' + k + ') = ' + T, '따라서 ' + v('f') + '(' + c + ') = ' + val] };
  });
  add('A7', 'cyc', 3, function () {
    var n = v('n'), kind = ri(0, 1), m, seq, per, q;
    if (kind === 0) { var p = nz(-3, 5), q2; do { q2 = nz(-3, 6); } while (q2 === p); seq = [p, q2, q2 - p, -p, -q2, p - q2]; per = 6; m = ri(20, 60);
      q = recq(an(1) + ' = ' + sg(p) + ', ' + an(2) + ' = ' + sg(q2), an(n + '+2') + ' = ' + an(n + '+1') + ' ' + M + ' ' + an(n), m);
      seq = seq.map(function (x) { return Q(x, 1); }); }
    else { var a1 = pick([Q(2, 1), Q(3, 1), Q(-1, 1), Q(-2, 1), Q(1, 2), Q(1, 3), Q(4, 1)]), f = function (x) { return Q(x.d, x.d - x.n); }; seq = [a1, f(a1), f(f(a1))]; per = 3; m = ri(15, 50);
      q = recq(an(1) + ' = ' + fq(a1), an(n + '+1') + ' = ' + fr(1, '1 ' + M + ' ' + an(n)), m); }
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
    var a = nz(-2, 3), c = [ri(-5, 5), ri(-3, 3), a === 3 ? 1 : pick([1, 1, -1, 2])];
    return { q: lim(X + '→' + sg(a), pob(c)) + ' 의 값은?', a: String(pv(c, a)), p: { c: c, a: a },
      hint: '다항함수는 그냥 대입.', sol: ['다항함수이므로 ' + X + ' = ' + sg(a) + ' 에서의 함숫값과 같다.', psub(c, a) + ' = ' + sg(pv(c, a))] };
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
    var r = nz(-3, 3), L = ri(-5, 6), a = L - 2 * r, b = -r * r - a * r, op = r === 1 ? 1 : r === -1 ? 0 : ri(0, 1), s = op ? ' ' + M + ' ' : ' + ', val = op ? a - b : a + b;      // r = 1 이면 a + b, r = −1 이면 a − b 가 조건 하나로 나와 버린다
    return { q: '두 상수 ' + v('a') + ', ' + v('b') + ' 에 대하여 ' + lim(X + '→' + sg(r), fr(X + sup(2) + ' + ' + v('a') + X + ' + ' + v('b'), poly([-r, 1]))) + ' = ' + sg(L) + ' 일 때, ' + v('a') + s + v('b') + ' 의 값은?',
      a: String(val), p: { r: r, L: L, op: op }, hint: '(분모) → 0 이고 극한값이 존재하면 (분자) → 0 이어야 해.',
      sol: ['(분모) → 0 이므로 (분자) → 0 이어야 한다. 즉 ' + r * r + ' + ' + co(r) + v('a') + ' + ' + v('b') + ' = 0', '이때 분자는 (' + poly([-r, 1]) + ')(' + X + ' + ' + sg(r) + ' + ' + v('a') + ') 로 인수분해되므로 극한값은 ' + sg(2 * r) + ' + ' + v('a') + ' = ' + sg(L), '따라서 ' + v('a') + ' = ' + sg(a) + ', ' + v('b') + ' = ' + sg(b) + ' 이고 ' + v('a') + s + v('b') + ' = ' + sg(val)] };
  });
  add('C1', 'rt', 3, function () {
    var p = nz(-8, 8);
    return { q: lim(X + '→∞', par(rt(poly([0, p, 1])) + ' ' + M + ' ' + X)) + ' 의 값은?', a: qs(Q(p, 2)), p: { p: p },
      hint: '∞ ' + M + ' ∞ 꼴이야. 분모를 1 로 보고 분자를 유리화해.',
      sol: ['분자를 유리화하면', rt(poly([0, p, 1])) + ' ' + M + ' ' + X + ' = ' + fr(co(p) + X, rt(poly([0, p, 1])) + ' + ' + X) + ' = ' + fr(sg(p), rt('1 ' + (p < 0 ? M : '+') + ' ' + fr(Math.abs(p), X)) + ' + 1'), X + ' → ∞ 일 때 ' + fr(Math.abs(p), X) + ' → 0 이므로 극한값은 ' + (p < 0 ? M : '') + fr(Math.abs(p), 2) + (p % 2 ? '' : ' = ' + sg(p / 2))] };
  });
  add('C2', 'pw', 1, function () {
    var r, m, k, a; do { r = ri(-2, 3); m = pick([-2, -1, 2, 2, 3]); k = ri(-4, 4); a = m * r + k - r; } while (Math.abs(a) > 9);
    // x<r: x + a ;  x≥r: m x + k
    return { q: '함수 ' + v('f') + '(' + X + ') = ' + cases([[X + ' + ' + v('a'), '(' + X + ' &lt; ' + sg(r) + ')'], [poly([k, m]), '(' + X + ' ≥ ' + sg(r) + ')']]) + ' 가 실수 전체의 집합에서 연속일 때, 상수 ' + v('a') + ' 의 값은?',
      a: String(a), p: { r: r, m: m, k: k }, hint: '이어지는 점에서 좌극한, 우극한, 함숫값이 모두 같아야 해.',
      sol: [X + ' = ' + sg(r) + ' 에서 연속이어야 하므로 좌극한과 함숫값이 같다.', sg(r) + ' + ' + v('a') + ' = ' + sg(m) + '·' + pn(r) + (k ? ' + ' + sg(k) : '') + ' = ' + (m * r + k), '따라서 ' + v('a') + ' = ' + a] };
  });
  add('C2', 'hole', 2, function () {
    var r = nz(-4, 4), s = ri(-4, 4);
    return { q: '함수 ' + v('f') + '(' + X + ') = ' + cases([[fr(poly([-r * s, s - r, 1]), poly([-r, 1])), '(' + X + ' ≠ ' + sg(r) + ')'], [v('k'), '(' + X + ' = ' + sg(r) + ')']]) + ' 가 ' + X + ' = ' + sg(r) + ' 에서 연속일 때, 상수 ' + v('k') + ' 의 값은?',
      a: String(r + s), p: { r: r, s: s }, hint: '연속이면 함숫값과 극한값이 같아.',
      sol: ['분자를 인수분해하면 ' + poly([-r * s, s - r, 1]) + ' = (' + poly([-r, 1]) + ')' + (s ? '(' + poly([s, 1]) + ')' : X), '연속이므로 ' + v('k') + ' = ' + lim(X + '→' + sg(r), (s ? par(poly([s, 1])) : X)) + ' = ' + (r + s)] };
  });
  add('C2', 'prod', 3, function () {
    var r = nz(-3, 3), s = ri(-4, 4), a = s - r, c = -r * s;
    return { q: '다항함수 ' + v('f') + '(' + X + ') 가 모든 실수 ' + X + ' 에 대하여 (' + poly([-r, 1]) + ')' + v('f') + '(' + X + ') = ' + X + sup(2) + ' + ' + v('a') + X + (c ? (c > 0 ? ' + ' + c : ' ' + M + ' ' + (-c)) : '') + ' 를 만족시킬 때, ' + v('f') + '(' + sg(r) + ') 의 값은? (단, ' + v('a') + ' 는 상수)',
      a: String(r + s), p: { r: r, s: s }, hint: X + ' = ' + sg(r) + ' 일 때 좌변이 0 이야. 그걸로 ' + v('a') + ' 부터 구해.',
      sol: [X + ' = ' + sg(r) + ' 일 때 좌변이 0 이므로 ' + r * r + ' + ' + co(r) + v('a') + ' + ' + sg(c) + ' = 0, ' + v('a') + ' = ' + sg(a), poly([c, a, 1]) + ' = (' + poly([-r, 1]) + ')' + (s ? '(' + poly([s, 1]) + ')' : X) + ' 이므로 ' + v('f') + '(' + X + ') = ' + poly([s, 1]), '따라서 ' + v('f') + '(' + sg(r) + ') = ' + (r + s)] };
  });
  /* ── 교과서 중단원 마무리 · 대단원 평가 유형: 미분계수와 도함수 · 도함수의 활용 (2027-01-01, tools/fit_gens_c34.js) ── */
  add('C3', 'hlimk', 2, function () {
    var a = nz(-2, 3), m = nz(-4, 5), k = pick([2, 3, 4, 5, -2, -3]), h = v('h'), ak = Math.abs(k), arg = sg(a) + (k > 0 ? ' + ' : ' ' + M + ' ') + ak + h, lm = function (s) { return lim(h + '→0', s); }, top = F_(arg) + ' ' + M + ' ' + F_(sg(a)), kh = (k > 0 ? '' : M) + ak + h;
    return { q: '미분가능한 함수 ' + F_(X) + ' 에 대하여 ' + Fd(sg(a)) + ' = ' + sg(m) + ' 일 때, ' + lm(fr(top, h)) + ' 의 값은?', a: String(k * m), p: { m: m, k: k },
      hint: '분모를 분자의 괄호 안에서 더해진 양 ' + kh + ' 와 같게 맞춰. 그러면 미분계수의 정의 모양이 돼.',
      sol: ['분모를 ' + kh + ' 로 맞추면 ' + fr(top, h) + ' = ' + fr(top, kh) + ' × ' + pn(k), h + ' → 0 이면 ' + kh + ' → 0 이므로 ' + lm(fr(top, kh)) + ' = ' + Fd(sg(a)), '따라서 구하는 값은 ' + Fd(sg(a)) + ' × ' + pn(k) + ' = ' + pn(m) + ' × ' + pn(k) + ' = ' + sg(k * m)] };
  });
  add('C3', 'x2lim', 3, function () {
    var a = pick([1, 2, 3, -1, -2]), m = nz(-4, 5), a2 = a * a, lm = function (s) { return lim(X + '→' + sg(a), s); }, fx2 = F_(X + sup(2)), top = fx2 + ' ' + M + ' ' + F_(a2);
    return { q: '미분가능한 함수 ' + F_(X) + ' 에 대하여 ' + Fd(a2) + ' = ' + sg(m) + ' 일 때, ' + lm(fr(top, poly([-a, 1]))) + ' 의 값은?', a: String(2 * a * m), p: { a: a, m: m },
      hint: '분자의 괄호 안이 ' + X + sup(2) + ' 이니까 분모도 ' + poly([-a2, 0, 1]) + ' 로 맞춰. 모자라는 ' + poly([a, 1]) + ' 는 따로 곱해.',
      sol: [fr(top, poly([-a, 1])) + ' = ' + fr(top, poly([-a2, 0, 1])) + ' × ' + par(poly([a, 1])), X + ' → ' + sg(a) + ' 이면 ' + X + sup(2) + ' → ' + a2 + ' 이므로 ' + lm(fr(top, poly([-a2, 0, 1]))) + ' = ' + Fd(a2) + ' = ' + sg(m), lm(par(poly([a, 1]))) + ' = ' + sg(2 * a) + ' 이므로 구하는 값은 ' + pn(m) + ' × ' + pn(2 * a) + ' = ' + sg(2 * a * m)] };
  });
  add('C3', 'sqlim', 3, function () {
    var a = ri(-2, 4), p = nz(-4, 5), q = nz(-3, 4), lm = function (s) { return lim(X + '→' + sg(a), s); }, f2 = '{' + F_(X) + '}' + sup(2), top = f2 + ' ' + M + ' ' + p * p, d = poly([-a, 1]), sp = p < 0 ? ' ' + M + ' ' + (-p) : ' + ' + p, sm = p < 0 ? ' + ' + (-p) : ' ' + M + ' ' + p;
    return { q: '미분가능한 함수 ' + F_(X) + ' 에 대하여 ' + F_(sg(a)) + ' = ' + sg(p) + ', ' + Fd(sg(a)) + ' = ' + sg(q) + ' 일 때, ' + lm(fr(top, d)) + ' 의 값은?', a: String(2 * p * q), p: { p: p, q: q },
      hint: '분자를 합과 차의 곱으로 인수분해해. ' + p * p + ' 는 {' + F_(sg(a)) + '}' + sup(2) + ' 이야.',
      sol: [top + ' = {' + F_(X) + sm + '}{' + F_(X) + sp + '} 이고 ' + sg(p) + ' = ' + F_(sg(a)) + ' 이다.', lm(fr(F_(X) + sm, d)) + ' = ' + lm(fr(F_(X) + ' ' + M + ' ' + F_(sg(a)), d)) + ' = ' + Fd(sg(a)) + ' = ' + sg(q), F_(X) + ' 는 미분가능하므로 연속이고 ' + lm('{' + F_(X) + sp + '}') + ' = ' + sg(p) + sp + ' = ' + sg(2 * p), '따라서 구하는 값은 ' + pn(q) + ' × ' + pn(2 * p) + ' = ' + sg(2 * p * q)] };
  });
  add('C3', 'sum10', 3, function () {
    var n = pick([4, 6, 8, 10]), fx = '1 + ' + X + ' + ' + X + sup(2) + ' + … + ' + X + sup(n), val = n + 1 - n / 2;
    return { q: '함수 ' + F_(X) + ' = ' + fx + ' 에 대하여 ' + F_(1) + ' + ' + Fd(sg(-1)) + ' 의 값은?', a: String(val), p: { n: n },
      hint: F_(1) + ' 은 1 을 몇 번 더한 값인지 세. ' + Fd(sg(-1)) + ' 은 항을 2개씩 묶어.',
      sol: [F_(1) + ' 은 1 을 ' + (n + 1) + '번 더한 값이므로 ' + F_(1) + ' = ' + (n + 1), Fd(X) + ' = 1 + 2' + X + ' + 3' + X + sup(2) + ' + … + ' + n + X + sup(n - 1), Fd(sg(-1)) + ' = 1 ' + M + ' 2 + 3 ' + M + ' 4 + … + ' + (n - 1) + ' ' + M + ' ' + n + ' 이다. 앞에서부터 2개씩 묶으면 ' + M + '1 이 ' + n / 2 + '개이므로 ' + Fd(sg(-1)) + ' = ' + sg(-n / 2), '따라서 구하는 값은 ' + (n + 1) + ' + ' + pn(-n / 2) + ' = ' + val] };
  });
  add('C3', 'prod3', 3, function () {
    var p = ri(1, 2), q = p + ri(1, 2), A0 = ri(1, 5), m = (q - p) * (q + A0), A = v('a'), f1 = lf(p), f2 = lf(q), f3 = par(X + ' + ' + A), val = p * q * A0;
    return { q: '함수 ' + F_(X) + ' = ' + f1 + f2 + f3 + ' 에 대하여 ' + Fd(q) + ' = ' + m + ' 일 때, ' + F_(0) + ' 의 값은? (단, ' + A + ' 는 상수)', a: String(val), p: { p: p, q: q, m: m },
      hint: '세 함수의 곱은 하나씩 번갈아 미분해서 더해. ' + X + ' = ' + q + ' 를 넣으면 ' + f2 + ' 가 남아 있는 항은 0 이 돼.',
      sol: [Fd(X) + ' = ' + f2 + f3 + ' + ' + f1 + f3 + ' + ' + f1 + f2, X + ' = ' + q + ' 를 넣으면 ' + f2 + ' 가 있는 항은 0 이므로 ' + Fd(q) + ' = ' + par(q + ' ' + M + ' ' + p) + par(q + ' + ' + A) + ' = ' + co(q - p) + (q - p === 1 ? q + ' + ' + A : par(q + ' + ' + A)), co(q - p) + (q - p === 1 ? q + ' + ' + A : par(q + ' + ' + A)) + ' = ' + m + ' 에서 ' + A + ' = ' + A0, '따라서 ' + F_(0) + ' = ' + par(sg(-p)) + ' × ' + par(sg(-q)) + ' × ' + A0 + ' = ' + val] };
  });
  add('C3', 'fxy', 3, function () {
    var c = pick([2, 4, 6, -2, -4]), m = nz(-3, 9), k = ri(2, 4), Y = v('y'), h = v('h'), ac = Math.abs(c), sc = (c > 0 ? ' + ' : ' ' + M + ' ') + ac, f0 = m - c, val = c * k + f0, lm = function (s) { return lim(h + '→0', s); };
    return { q: '미분가능한 함수 ' + F_(X) + ' 가 모든 실수 ' + X + ', ' + Y + ' 에 대하여 ' + F_(X + ' + ' + Y) + ' = ' + F_(X) + ' + ' + F_(Y) + sc + X + Y + ' 를 만족시키고 ' + Fd(1) + ' = ' + sg(m) + ' 일 때, ' + Fd(k) + ' 의 값은?', a: String(val), p: { c: c, m: m, k: k },
      hint: '먼저 ' + X + ' = 0, ' + Y + ' = 0 을 넣어 ' + F_(0) + ' 을 구해. 그다음 도함수의 정의에 ' + F_(X + ' + ' + h) + ' 를 주어진 식으로 풀어 넣어.',
      sol: [X + ' = 0, ' + Y + ' = 0 을 넣으면 ' + F_(0) + ' = ' + F_(0) + ' + ' + F_(0) + ' 이므로 ' + F_(0) + ' = 0', F_(X + ' + ' + h) + ' = ' + F_(X) + ' + ' + F_(h) + sc + X + h + ' 이므로 ' + Fd(X) + ' = ' + lm(fr(F_(X + ' + ' + h) + ' ' + M + ' ' + F_(X), h)) + ' = ' + lm(fr(F_(h) + sc + X + h, h)) + ' = ' + lm(fr(F_(h), h)) + sc + X,
        F_(0) + ' = 0 이므로 ' + lm(fr(F_(h), h)) + ' = ' + lm(fr(F_(h) + ' ' + M + ' ' + F_(0), h)) + ' = ' + Fd(0) + ' 이다. 따라서 ' + Fd(X) + ' = ' + co(c) + X + ' + ' + Fd(0), Fd(1) + ' = ' + sg(c) + ' + ' + Fd(0) + ' = ' + sg(m) + ' 에서 ' + Fd(0) + ' = ' + sg(f0), '따라서 ' + Fd(X) + ' = ' + poly([f0, c]) + ' 이고 ' + Fd(k) + ' = ' + sg(val)] };
  });
  add('C3', 'lim26', 3, function () {
    var n = pick([10, 20, 30, 50, 100]), fx = X + sup(n) + ' + ' + X + sup(n - 1), lm = function (s) { return lim(X + '→1', s); };
    return { q: lm(fr(fx + ' ' + M + ' 2', poly([-1, 1]))) + ' 의 값은?', a: String(2 * n - 1), p: { n: n },
      hint: F_(X) + ' = ' + fx + ' 로 놓으면 2 는 ' + F_(1) + ' 이야. 미분계수의 정의 모양이 보여.',
      sol: [F_(X) + ' = ' + fx + ' 라 하면 ' + F_(1) + ' = 2 이므로 주어진 식은 ' + lm(fr(F_(X) + ' ' + M + ' ' + F_(1), poly([-1, 1]))) + ' = ' + Fd(1), Fd(X) + ' = ' + n + X + sup(n - 1) + ' + ' + (n - 1) + X + sup(n - 2), '따라서 ' + Fd(1) + ' = ' + n + ' + ' + (n - 1) + ' = ' + (2 * n - 1)] };
  });
  add('C3', 'f1f1', 3, function () {
    var d = ri(2, 3), p = nz(-3, 5), q = nz(-3, 4), den = X + sup(d) + ' ' + M + ' 1', rest = d === 2 ? poly([1, 1]) : poly([1, 1, 1]), lm = function (s) { return lim(X + '→1', s); }, top = F_(X) + (p < 0 ? ' + ' + (-p) : ' ' + M + ' ' + p), val = p * d * q;
    return { q: '미분가능한 함수 ' + F_(X) + ' 에 대하여 ' + lm(fr(top, den)) + ' = ' + sg(q) + ' 일 때, ' + F_(1) + Fd(1) + ' 의 값은?', a: String(val), p: { d: d, p: p, q: q },
      hint: '(분모) → 0 이고 극한값이 있으니까 (분자) → 0 이야. 그걸로 ' + F_(1) + ' 을 구하고, 분모를 인수분해해서 미분계수의 정의 모양을 만들어.',
      sol: [X + ' → 1 일 때 (분모) → 0 이고 극한값이 있으므로 (분자) → 0 이다. ' + F_(X) + ' 는 연속이므로 ' + F_(1) + ' = ' + sg(p), den + ' = ' + lf(1) + par(rest) + ' 이므로 ' + fr(top, den) + ' = ' + fr(F_(X) + ' ' + M + ' ' + F_(1), poly([-1, 1])) + ' × ' + fr(1, rest), lm(fr(1, rest)) + ' = ' + fr(1, d) + ' 이므로 ' + Fd(1) + ' × ' + fr(1, d) + ' = ' + sg(q) + ' 에서 ' + Fd(1) + ' = ' + sg(d * q), '따라서 ' + F_(1) + Fd(1) + ' = ' + pn(p) + ' × ' + pn(d * q) + ' = ' + sg(val)] };
  });
  add('C3', 'par2', 3, function () {
    var t = pick([1, 2, 3, -1, -2]), c = ri(1, 2), A = v('a'), fx = (c === 1 ? '' : c) + X + sup(3) + ' ' + M + ' 3' + A + X, dfx = 3 * c + X + sup(2) + ' ' + M + ' 3' + A;
    return { q: '함수 ' + F_(X) + ' = ' + fx + ' 에 대하여 곡선 ' + v('y') + ' = ' + F_(X) + ' 위의 서로 다른 두 점 (' + A + ', ' + F_(A) + '), (' + sg(t) + ', ' + F_(sg(t)) + ') 에서의 접선이 서로 평행할 때, 상수 ' + A + ' 의 값은?', a: String(-t), p: { t: t },
      hint: '평행한 두 직선은 기울기가 같아. 접선의 기울기는 미분계수니까 ' + Fd(A) + ' = ' + Fd(sg(t)) + ' 로 놓아.',
      sol: [Fd(X) + ' = ' + dfx, '두 접선이 평행하면 기울기가 같으므로 ' + Fd(A) + ' = ' + Fd(sg(t)) + ' 이다. ' + 3 * c + A + sup(2) + ' ' + M + ' 3' + A + ' = ' + 3 * c * t * t + ' ' + M + ' 3' + A, A + sup(2) + ' = ' + t * t + ' 에서 ' + A + ' = ' + sg(t) + ' 또는 ' + A + ' = ' + sg(-t), '두 점이 서로 다르므로 ' + A + ' ≠ ' + sg(t) + ' 이다. 따라서 ' + A + ' = ' + sg(-t)] };
  });
  add('C4', 'perp', 3, function () {
    var m = pick([1, -1, 2, -2]), t = Math.abs(m) === 2 ? pick([-2, 2, 4]) : nz(-2, 3), b = m - 2 * t, c = ri(-3, 4), y0 = t * t + b * t + c, val = Q(y0 * m + t, m), sl = Q(-1, m), Y = v('y'), cur = poly([c, b, 1]);
    var slS = sl.d === 1 ? co(sl.n) : fq(sl), lhs = Y + (y0 ? (y0 < 0 ? ' + ' + (-y0) : ' ' + M + ' ' + y0) : '');
    return { q: '곡선 ' + Y + ' = ' + cur + ' 위의 점 (' + sg(t) + ', ' + sg(y0) + ') 을 지나고 이 점에서의 접선에 수직인 직선의 ' + Y + '절편은?', a: qs(val), p: { t: t, b: b, c: c },
      hint: '먼저 그 점에서의 접선의 기울기를 구해. 수직인 두 직선은 기울기의 곱이 ' + M + '1 이야.',
      sol: [F_(X) + ' = ' + cur + ' 라 하면 ' + Fd(X) + ' = ' + poly([b, 2]) + ' 이므로 접선의 기울기는 ' + Fd(sg(t)) + ' = ' + sg(m), '수직인 두 직선의 기울기의 곱은 ' + M + '1 이므로 구하는 직선의 기울기는 ' + fq(sl), '직선의 방정식은 ' + lhs + ' = ' + (sl.d === 1 && sl.n === 1 ? poly([-t, 1]) : slS + lf(t)), X + ' = 0 을 넣으면 ' + Y + ' = ' + fq(val) + ' 이므로 ' + Y + '절편은 ' + fq(val)] };
  });
  add('C4', 'tanmin', 3, function () {
    var p = pick([1, 2, -1]), s = nz(-3, 3), q = s + 3 * p * p, d = ri(-3, 4), fp = -2 * p * p * p + q * p + d, val = fp - s * p, Y = v('y'), cur = poly([d, q, -3 * p, 1]);
    return { q: '곡선 ' + Y + ' = ' + cur + ' 의 접선 중에서 기울기가 최소인 접선의 ' + Y + '절편은?', a: String(val), p: { p: p, q: q, d: d },
      hint: '접선의 기울기는 ' + Y + '′ 이야. 이차식 ' + Y + '′ 을 완전제곱식으로 고쳐서 최소가 되는 ' + X + ' 를 찾아.',
      sol: [Y + '′ = ' + poly([q, -6 * p, 3]) + ' = 3' + lf(p) + sup(2) + (s < 0 ? ' ' + M + ' ' + (-s) : ' + ' + s), X + ' = ' + sg(p) + ' 일 때 기울기가 최소이고 그 값은 ' + sg(s) + ' 이다.', X + ' = ' + sg(p) + ' 일 때 ' + Y + ' = ' + psub([d, q, -3 * p, 1], p) + ' = ' + sg(fp) + ' 이므로 접점은 (' + sg(p) + ', ' + sg(fp) + ')', '접선의 방정식은 ' + Y + ' = ' + co(s) + lf(p) + (fp ? (fp < 0 ? ' ' + M + ' ' + (-fp) : ' + ' + fp) : '') + ' 이고 ' + X + ' = 0 을 넣으면 ' + Y + '절편은 ' + sg(val)] };
  });
  add('C4', 'mvtprod', 3, function () {
    var a = pick([3, 6]), k = a === 3 ? ri(2, 12) : 36 - ri(1, 5), sgn = pick([1, -1]), C = v('c'), cur = poly([0, -sgn * k, 0, sgn]), fa = sgn * (a * a * a - k * a), avg = sgn * (a * a - k), rtS = a === 3 ? rt(3) : '2' + rt(3), val = -a * a / 3;
    return { q: '함수 ' + F_(X) + ' = ' + cur + ' 에 대하여 닫힌구간 ' + ivl(-a, a) + ' 에서 평균값 정리를 만족시키는 모든 실수 ' + C + ' 의 값의 곱은?', a: String(val), p: { a: a, k: k, sgn: sgn },
      hint: '구간의 양 끝을 이은 직선의 기울기를 구하고, ' + Fd(C) + ' 가 그 값과 같다고 놓아.',
      sol: [F_(a) + ' = ' + sg(fa) + ', ' + F_(sg(-a)) + ' = ' + sg(-fa) + ' 이므로 ' + fr(F_(a) + ' ' + M + ' ' + F_(sg(-a)), a + ' ' + M + ' ' + pn(-a)) + ' = ' + fr(sg(2 * fa), 2 * a) + ' = ' + sg(avg), Fd(X) + ' = ' + poly([-sgn * k, 0, 3 * sgn]) + ' 이므로 ' + poly([-sgn * k, 0, 3 * sgn], C) + ' = ' + sg(avg) + ' 에서 ' + C + sup(2) + ' = ' + a * a / 3, C + ' = ' + M + rtS + ' 또는 ' + C + ' = ' + rtS + ' 이고 둘 다 열린구간 (' + M + a + ', ' + a + ') 에 속한다.', '따라서 구하는 곱은 ' + sg(val)] };
  });
  add('C4', 'rolle', 3, function () {
    var p = pick([3, 6]), c = ri(-5, 6), A = v('a'), B = v('b'), cur = poly([c, p * p, -2 * p, 1]), val = p + p / 3;
    return { q: '함수 ' + F_(X) + ' = ' + cur + ' 에 대하여 닫힌구간 [0, ' + A + '] 에서 롤의 정리를 만족시키는 실수의 값이 ' + B + ' 일 때, ' + A + ' + ' + B + ' 의 값은? (단, ' + A + ' &gt; 0)', a: String(val), p: { p: p, c: c },
      hint: '롤의 정리를 쓰려면 양 끝의 함숫값이 같아야 해. ' + F_(0) + ' = ' + F_(A) + ' 에서 ' + A + ' 부터 구해.',
      sol: ['롤의 정리를 쓰려면 ' + F_(0) + ' = ' + F_(A) + ' 이어야 한다. ' + poly([0, p * p, -2 * p, 1], A) + ' = 0 에서 ' + A + lf(p, A) + sup(2) + ' = 0 이고 ' + A + ' &gt; 0 이므로 ' + A + ' = ' + p, Fd(X) + ' = ' + poly([p * p, -4 * p, 3]) + ' = 3' + lf(p / 3) + lf(p), Fd(B) + ' = 0 이고 0 &lt; ' + B + ' &lt; ' + p + ' 이므로 ' + B + ' = ' + p / 3, '따라서 ' + A + ' + ' + B + ' = ' + p + ' + ' + p / 3 + ' = ' + val] };
  });
  add('C4', 'extk', 3, function () {
    var a = ri(1, 3), mode = ri(0, 1), A = v('a'), Mx = (mode ? 2 : 4) * a * a * a, a3 = A + sup(3);
    return { q: '함수 ' + F_(X) + ' = ' + (mode ? X + sup(3) + ' ' + M + ' 3' + A + sup(2) + X : X + sup(3) + ' + 3' + A + X + sup(2)) + ' 의 극댓값이 ' + Mx + ' 일 때, 양수 ' + A + ' 의 값은?', a: String(a), p: { mode: mode, Mx: Mx },
      hint: Fd(X) + ' = 0 인 ' + X + ' 를 ' + A + ' 로 나타내고, 극대가 되는 쪽의 함숫값을 ' + A + ' 로 써.',
      sol: mode ? [Fd(X) + ' = 3' + X + sup(2) + ' ' + M + ' 3' + A + sup(2) + ' = 3(' + X + ' + ' + A + ')(' + X + ' ' + M + ' ' + A + ')', A + ' &gt; 0 이므로 ' + X + ' = ' + M + A + ' 의 좌우에서 ' + Fd(X) + ' 의 부호가 양에서 음으로 바뀐다. ' + X + ' = ' + M + A + ' 에서 극대이다.', '극댓값은 ' + F_(M + A) + ' = ' + M + a3 + ' + 3' + a3 + ' = 2' + a3, '2' + a3 + ' = ' + Mx + ' 에서 ' + a3 + ' = ' + Mx / 2 + ' 이므로 ' + A + ' = ' + a]
        : [Fd(X) + ' = 3' + X + sup(2) + ' + 6' + A + X + ' = 3' + X + '(' + X + ' + 2' + A + ')', A + ' &gt; 0 이므로 ' + X + ' = ' + M + '2' + A + ' 의 좌우에서 ' + Fd(X) + ' 의 부호가 양에서 음으로 바뀐다. ' + X + ' = ' + M + '2' + A + ' 에서 극대이다.', '극댓값은 ' + F_(M + '2' + A) + ' = ' + M + '8' + a3 + ' + 12' + a3 + ' = 4' + a3, '4' + a3 + ' = ' + Mx + ' 에서 ' + a3 + ' = ' + Mx / 4 + ' 이므로 ' + A + ' = ' + a] };
  });
  add('C4', 'ineq4', 3, function () {
    var p = pick([1, -1, 2, -2]), K = v('k'), p3 = p * p * p, p4 = p3 * p, lhs = poly([0, -4 * p3, 0, 0, 1]) + ' + ' + K;
    return { q: '모든 실수 ' + X + ' 에 대하여 부등식 ' + lhs + ' ≥ 0 이 성립하도록 하는 실수 ' + K + ' 의 최솟값은?', a: String(3 * p4), p: { p: p },
      hint: '좌변을 ' + F_(X) + ' 로 놓고 최솟값을 구해. 최솟값이 0 이상이면 모든 실수에서 성립해.',
      sol: [F_(X) + ' = ' + lhs + ' 라 하면 ' + Fd(X) + ' = ' + poly([-4 * p3, 0, 0, 4]) + ' = 4' + lf(p) + par(poly([p * p, p, 1])), poly([p * p, p, 1]) + ' &gt; 0 이므로 ' + Fd(X) + ' = 0 인 ' + X + ' 는 ' + sg(p) + ' 뿐이고, 그 좌우에서 ' + Fd(X) + ' 의 부호가 음에서 양으로 바뀐다. ' + F_(X) + ' 는 ' + X + ' = ' + sg(p) + ' 에서 최소이다.', '최솟값은 ' + F_(sg(p)) + ' = ' + p4 + ' ' + M + ' ' + 4 * p4 + ' + ' + K + ' = ' + K + ' ' + M + ' ' + 3 * p4, K + ' ' + M + ' ' + 3 * p4 + ' ≥ 0 에서 ' + K + ' ≥ ' + 3 * p4 + ' 이므로 최솟값은 ' + 3 * p4] };
  });
  add('C4', 'maxminab', 3, function () {
    var a = ri(1, 4), b = ri(-6, 5), A = v('a'), B = v('b'), Mx = 4 * a + b, mn = b, cur = A + X + sup(3) + ' + 3' + A + X + sup(2) + ' + ' + B;
    return { q: '닫힌구간 [' + M + '1, 1] 에서 함수 ' + F_(X) + ' = ' + cur + ' (' + A + ' &gt; 0) 가 최댓값 ' + sg(Mx) + ', 최솟값 ' + sg(mn) + ' 을 가질 때, ' + A + ' + ' + B + ' 의 값은? (단, ' + A + ', ' + B + ' 는 상수)', a: String(a + b), p: { Mx: Mx, mn: mn },
      hint: Fd(X) + ' = 0 인 ' + X + ' 가운데 구간 안에 있는 것을 찾고, 그 자리와 양 끝의 함숫값을 ' + A + ', ' + B + ' 로 써서 견줘.',
      sol: [Fd(X) + ' = 3' + A + X + sup(2) + ' + 6' + A + X + ' = 3' + A + X + '(' + X + ' + 2)', '닫힌구간 [' + M + '1, 1] 에서 ' + Fd(X) + ' = 0 인 ' + X + ' 는 0 이다. ' + A + ' &gt; 0 이므로 ' + X + ' = 0 의 좌우에서 ' + Fd(X) + ' 의 부호가 음에서 양으로 바뀐다.', F_(sg(-1)) + ' = 2' + A + ' + ' + B + ', ' + F_(0) + ' = ' + B + ', ' + F_(1) + ' = 4' + A + ' + ' + B + ' 이고 ' + A + ' &gt; 0 이므로 최댓값은 4' + A + ' + ' + B + ', 최솟값은 ' + B, B + ' = ' + sg(mn) + ', 4' + A + ' + ' + B + ' = ' + sg(Mx) + ' 에서 ' + A + ' = ' + a, '따라서 ' + A + ' + ' + B + ' = ' + a + ' + ' + pn(b) + ' = ' + sg(a + b)] };
  });
  add('C4', 'twopts', 3, function () {
    var p, q, m = pick([1, -1, 2]), gp, gq; do { p = ri(-2, 1); q = p + ri(1, 3); gp = -p * p * p + 3 * p * p * q; gq = -q * q * q + 3 * p * q * q; } while (Math.abs(gp) > 60 || Math.abs(gq) > 60);
    var K = v('k'), Y = v('y'), g = v('g') + '(' + X + ')', gc = [0, 6 * p * q, -3 * (p + q), 2], cur = poly([0, 6 * p * q + m, -3 * (p + q), 2]);
    return { q: '곡선 ' + Y + ' = ' + cur + ' 와 직선 ' + Y + ' = ' + co(m) + X + ' + ' + K + ' 가 서로 다른 두 점에서 만나도록 하는 모든 실수 ' + K + ' 의 값의 합은?', a: String(gp + gq), p: { p: p, q: q },
      hint: '두 식을 같다고 놓고 ' + K + ' 만 우변에 남겨. 좌변의 그래프와 직선 ' + Y + ' = ' + K + ' 가 두 점에서 만나는 높이를 찾아.',
      sol: [cur + ' = ' + co(m) + X + ' + ' + K + ' 에서 ' + poly(gc) + ' = ' + K, g + ' = ' + poly(gc) + ' 라 하면 ' + v('g') + '′(' + X + ') = ' + poly([6 * p * q, -6 * (p + q), 6]) + ' = 6' + lf(p) + lf(q), g + ' 는 ' + X + ' = ' + sg(p) + ' 에서 극댓값 ' + sg(gp) + ', ' + X + ' = ' + sg(q) + ' 에서 극솟값 ' + sg(gq) + ' 를 가진다.', '곡선 ' + Y + ' = ' + g + ' 와 직선 ' + Y + ' = ' + K + ' 가 서로 다른 두 점에서 만나는 것은 ' + K + ' 가 극댓값이나 극솟값과 같을 때이다.', '따라서 ' + K + ' = ' + sg(gp) + ' 또는 ' + K + ' = ' + sg(gq) + ' 이고 그 합은 ' + sg(gp + gq)] };
  });
  add('C4', 'tanmeet', 3, function () {
    var P, t, c, a, y0, b, m; do { P = nz(-3, 4); t = nz(-3, 2); c = ri(-4, 4); a = -P - 2 * t; y0 = t * t * t + P * t * t + c; b = a * a * a + P * a * a + c; m = 3 * t * t + 2 * P * t; } while (a === t || Math.abs(a) > 4 || Math.abs(b - a) > 60 || Math.abs(y0) > 30);
    var A = v('a'), B = v('b'), Y = v('y'), cur = poly([c, 0, P, 1]), d0 = c - (y0 - m * t);
    return { q: '곡선 ' + Y + ' = ' + cur + ' 위의 점 (' + sg(t) + ', ' + sg(y0) + ') 에서의 접선이 이 곡선과 점 (' + A + ', ' + B + ') 에서 다시 만날 때, ' + B + ' ' + M + ' ' + A + ' 의 값은? (단, ' + A + ' ≠ ' + sg(t) + ')', a: String(b - a), p: { P: P, t: t, c: c },
      hint: '접선의 식을 구해서 곡선의 식과 같다고 놓아. 접점의 ' + X + '좌표 ' + sg(t) + ' 는 그 방정식의 중근이야.',
      sol: [F_(X) + ' = ' + cur + ' 라 하면 ' + Fd(X) + ' = ' + poly([0, 2 * P, 3]) + ', ' + Fd(sg(t)) + ' = ' + sg(m) + ' 이므로 접선의 방정식은 ' + Y + ' = ' + (m ? poly([y0 - m * t, m]) : sg(y0)), '곡선과 접선의 식을 같다고 놓고 정리하면 ' + poly([d0, -m, P, 1]) + ' = 0', '접점에서 만나므로 좌변은 ' + lf(t) + sup(2) + ' 을 인수로 가진다. ' + lf(t) + sup(2) + '(' + X + ' ' + M + ' ' + A + ') 로 놓고 ' + X + sup(2) + ' 의 계수를 견주면 ' + M + '(' + sg(2 * t) + ' + ' + A + ') = ' + sg(P) + ' 에서 ' + A + ' = ' + sg(a), B + ' = ' + F_(sg(a)) + ' = ' + sg(b) + ' 이므로 ' + B + ' ' + M + ' ' + A + ' = ' + sg(b) + ' ' + M + ' ' + pn(a) + ' = ' + sg(b - a)] };
  });
  add('C4', 'noslope', 3, function () {
    var n = ri(1, 6), m = ri(1, 3), c = n + m, d = ri(-3, 4), k = 0, A = v('a'), Y = v('y'); while ((k + 1) * (k + 1) < 3 * n) k++;
    var cur = X + sup(3) + ' ' + M + ' ' + A + X + sup(2) + ' + ' + co(c) + X + (d ? (d < 0 ? ' ' + M + ' ' + (-d) : ' + ' + d) : ''), dq = '3' + X + sup(2) + ' ' + M + ' 2' + A + X + ' + ';
    return { q: '곡선 ' + Y + ' = ' + cur + ' 에 접하는 직선 중에서 기울기가 ' + m + ' 인 것이 존재하지 않도록 하는 정수 ' + A + ' 의 개수는?', a: String(2 * k + 1), p: { n: n },
      hint: '접선의 기울기는 ' + Y + '′ 이야. ' + Y + '′ = ' + m + ' 인 ' + X + ' 가 없으면 돼. 이차방정식의 판별식을 봐.',
      sol: [Y + '′ = ' + dq + c, '기울기가 ' + m + ' 인 접선이 없으려면 방정식 ' + dq + c + ' = ' + m + ', 곧 ' + dq + n + ' = 0 이 실근을 갖지 않아야 한다.', '판별식을 ' + v('D') + ' 라 하면 ' + fr(v('D'), 4) + ' = ' + A + sup(2) + ' ' + M + ' ' + 3 * n + ' &lt; 0 에서 ' + A + sup(2) + ' &lt; ' + 3 * n, '이것을 만족시키는 정수 ' + A + ' 는 ' + (k ? M + k + ' 부터 ' + k + ' 까지 ' : '0 의 ') + (2 * k + 1) + '개'] };
  });
  add('C4', 'brake', 2, function () {
    var b = ri(1, 3), T = ri(3, 8), a = 2 * b * T, t = v('t'), up = '<span class="up">m</span>', xs = a + t + ' ' + M + ' ' + (b === 1 ? '' : b) + t + sup(2);
    return { q: '직선 철로 위를 달리는 기차가 제동을 건 뒤 ' + t + '초 동안 움직인 거리를 ' + X + ' ' + up + ' 라 하면 ' + X + ' = ' + xs + ' 이다. 이 기차가 제동을 건 뒤 정지할 때까지 움직인 거리는 몇 ' + up + ' 인가?', a: String(b * T * T), p: { a: a, b: b },
      hint: '정지하는 순간에는 속도가 0 이야. 거리를 시각으로 미분해서 속도를 구해.',
      sol: ['제동을 건 뒤 ' + t + '초 후의 속도를 ' + v('v') + ' 라 하면 ' + v('v') + ' = ' + a + ' ' + M + ' ' + 2 * b + t, '정지할 때 ' + v('v') + ' = 0 이므로 ' + t + ' = ' + T, '따라서 정지할 때까지 움직인 거리는 ' + a + ' × ' + T + ' ' + M + ' ' + (b === 1 ? '' : b + ' × ') + T + sup(2) + ' = ' + b * T * T + ' (' + up + ')'] };
  });
  add('C4', 'pq', 3, function () {
    var T = ri(2, 5), a = ri(1, Math.min(4, 2 * T - 1)), b = 2 * T - a, t = v('t'), xP = X + '<sub>P</sub>', xQ = X + '<sub>Q</sub>', sP = t + sup(2) + ' + ' + co(a) + t, sQ = '2' + t + sup(2) + ' ' + M + ' ' + co(b) + t;
    return { q: '수직선 위를 움직이는 두 점 P, Q 의 시각 ' + t + ' (' + t + ' ≥ 0) 에서의 위치가 각각 ' + xP + ' = ' + sP + ', ' + xQ + ' = ' + sQ + ' 일 때, 두 점 P, Q 의 속도가 같아지는 순간 두 점 사이의 거리는?', a: String(T * T), p: { a: a, b: b },
      hint: '위치를 미분하면 속도야. 두 속도가 같아지는 시각을 구해서 두 위치에 넣어.',
      sol: ['두 점 P, Q 의 속도는 각각 2' + t + ' + ' + a + ', 4' + t + ' ' + M + ' ' + b, '2' + t + ' + ' + a + ' = 4' + t + ' ' + M + ' ' + b + ' 에서 ' + t + ' = ' + T, t + ' = ' + T + ' 일 때 ' + xP + ' = ' + (T * T + a * T) + ', ' + xQ + ' = ' + (2 * T * T - b * T), '따라서 두 점 사이의 거리는 |' + (T * T + a * T) + ' ' + M + ' ' + pn(2 * T * T - b * T) + '| = ' + T * T] };
  });
  add('C4', 'cone', 3, function () {
    var Rr = pick([3, 6, 9, 12]), h = v('h'), r = v('r'), V = v('V'), val = 4 * Rr / 3;
    return { q: '반지름의 길이가 ' + Rr + ' 인 구에 내접하는 원뿔의 부피가 최대일 때, 이 원뿔의 높이는?', a: String(val), p: { R: Rr },
      hint: '원뿔의 높이를 ' + h + ' 로 놓고 밑면의 반지름의 길이를 ' + h + ' 로 나타내. 구의 중심, 밑면의 중심, 밑면의 둘레 위의 한 점이 직각삼각형을 만들어.',
      sol: ['원뿔의 높이를 ' + h + ', 밑면의 반지름의 길이를 ' + r + ' 라 하면 구의 중심에서 밑면까지의 거리는 |' + h + ' ' + M + ' ' + Rr + '| 이므로 ' + r + sup(2) + ' = ' + Rr * Rr + ' ' + M + ' (' + h + ' ' + M + ' ' + Rr + ')' + sup(2) + ' = ' + 2 * Rr + h + ' ' + M + ' ' + h + sup(2) + '  (0 &lt; ' + h + ' &lt; ' + 2 * Rr + ')', '부피는 ' + V + ' = ' + fr(1, 3) + 'π' + r + sup(2) + h + ' = ' + fr('π', 3) + '(' + 2 * Rr + h + sup(2) + ' ' + M + ' ' + h + sup(3) + ')', V + '′ = ' + fr('π', 3) + '(' + 4 * Rr + h + ' ' + M + ' 3' + h + sup(2) + ') = ' + fr('π', 3) + h + '(' + 4 * Rr + ' ' + M + ' 3' + h + ')', h + ' = ' + val + ' 의 좌우에서 ' + V + '′ 의 부호가 양에서 음으로 바뀌므로 이때 부피가 최대이다. 구하는 높이는 ' + val] };
  });
  add('C4', 'dirk', 3, function () {
    var p = ri(1, 3), K = v('k'), t = v('t'), n = 3 * p * p - 1, xs = t + sup(3) + ' ' + M + ' ' + 3 * p + t + sup(2) + ' + ' + K + t, vs = '3' + t + sup(2) + ' ' + M + ' ' + 6 * p + t + ' + ' + K;
    return { q: '수직선 위를 움직이는 점 P 의 시각 ' + t + ' (' + t + ' ≥ 0) 에서의 위치가 ' + X + ' = ' + xs + ' 일 때, 점 P 가 움직이는 방향이 두 번 바뀌도록 하는 정수 ' + K + ' 의 개수는?', a: String(n), p: { p: p },
      hint: '방향이 바뀌는 때는 속도의 부호가 바뀌는 때야. 속도 = 0 인 이차방정식이 서로 다른 두 양의 실근을 가져야 해.',
      sol: ['점 P 의 속도는 ' + v('v') + ' = ' + vs, '방향이 두 번 바뀌려면 ' + t + ' &gt; 0 에서 ' + v('v') + ' 의 부호가 두 번 바뀌어야 하므로 이차방정식 ' + vs + ' = 0 이 서로 다른 두 양의 실근을 가져야 한다.', '판별식을 ' + v('D') + ' 라 하면 ' + fr(v('D'), 4) + ' = ' + 9 * p * p + ' ' + M + ' 3' + K + ' &gt; 0 에서 ' + K + ' &lt; ' + 3 * p * p, '두 근의 합 ' + 2 * p + ' 는 양수이고, 두 근의 곱 ' + fr(K, 3) + ' 도 양수여야 하므로 ' + K + ' &gt; 0', '0 &lt; ' + K + ' &lt; ' + 3 * p * p + ' 인 정수 ' + K + ' 는 ' + n + '개'] };
  });
  add('C3', 'dv', 1, function () {
    var k = pick([-1, 1, 1, 2]), c = [ri(-5, 5), ri(-4, 4), ri(-2, 2), pick([1, 1, -1])], d; if (k === 2) c[ri(1, 2)] = 0; d = pd(c);      // x = 2 를 넣을 때는 항이 둘까지
    return { q: '함수 ' + v('f') + '(' + X + ') = ' + poly(c) + ' 에 대하여 ' + v('f') + "′(" + sg(k) + ') 의 값은?', a: String(pv(d, k)), p: { c: c, k: k },
      hint: '(xⁿ)′ = nxⁿ⁻¹.', sol: [v('f') + "′(" + X + ') = ' + poly(d), '따라서 ' + v('f') + "′(" + sg(k) + ') = ' + pv(d, k)] };
  });
  add('C3', 'hlim', 2, function () {
    var c, a, p, q, fp; do { c = [ri(-5, 5), ri(-3, 4), pick([1, 1, -1])]; a = pick([-1, 1, 1, 2]); p = ri(1, 3); q = ri(0, 2); fp = pv(pd(c), a); } while (!fp || Math.abs(fp) > 6 || p + q > 4 || p + q === 1);      // 답이 24 를 넘지 않게
    var num = v('f') + '(' + sg(a) + ' + ' + (p === 1 ? '' : p) + v('h') + ') ' + M + ' ' + v('f') + '(' + sg(a) + (q ? ' ' + M + ' ' + (q === 1 ? '' : q) + v('h') : '') + ')';
    return { q: '함수 ' + v('f') + '(' + X + ') = ' + poly(c) + ' 에 대하여 ' + lim(v('h') + '→0', fr(num, v('h'))) + ' 의 값은?', a: String((p + q) * fp), p: { c: c, a: a, p: p, q: q },
      hint: '미분계수의 정의 꼴 두 개로 쪼개 봐. ' + v('h') + ' 의 계수만큼 곱해져.',
      sol: ['(주어진 식) = ' + (p === 1 ? '' : p) + v('f') + "′(" + sg(a) + ')' + (q ? ' + ' + (q === 1 ? '' : q) + v('f') + "′(" + sg(a) + ') = ' + (p + q) + v('f') + "′(" + sg(a) + ')' : ''), v('f') + "′(" + X + ') = ' + poly(pd(c)) + ' 이므로 ' + v('f') + "′(" + sg(a) + ') = ' + fp, '따라서 구하는 값은 ' + (p + q === 1 ? '' : (p + q) + ' × ' + pn(fp) + ' = ') + (p + q) * fp] };
  });
  add('C3', 'prod', 3, function () {
    // 교과서에 나오는 꼴만 쓴다: (x² + a)(bx + c) · bx(x² + a) · x²(bx + c). 항이 하나뿐인 인수는 괄호 없이 앞에 쓴다. (x²)(−3x) 처럼 괄호 속에 항이 하나뿐인 꼴은 만들지 않는다.
    // 풀이는 세 줄이다: 곱의 미분법에 맞춰 쓴 줄, 두 인수를 각각 미분해 넣은 줄(인수의 자리는 그대로 둔다), x 의 값을 넣은 줄.
    var kind = pick([0, 0, 0, 1, 2]), a = kind === 2 ? 0 : nz(-3, 3), b = kind === 1 ? nz(-2, 3) : ri(1, 3), c = kind === 1 ? 0 : nz(-4, 4), k = kind ? nz(-2, 2) : ri(-2, 2);
    while (kind !== 1 && b > 1 && c % b === 0) c = nz(-4, 4);   // (2x + 2) · (3x − 3) 처럼 공통인수가 남는 일차식은 쓰지 않는다
    var f = v('f'), A = '(' + poly([a, 0, 1]) + ')', B = '(' + poly([c, b]) + ')', val = 2 * k * (b * k + c) + b * (k * k + a), G, H, dG, dH, Gp, s0, s1;
    if (kind === 0) {          // f = (x² + a)(bx + c),  f′ = 2x(bx + c) + (x² + a) × b
      G = A; H = B; Gp = G; dG = '2' + X; dH = String(b);
      s0 = '2' + X + H + ' + ' + G + ' × ' + b;
      s1 = '2 × ' + pn(k) + ' × ' + pn(b * k + c) + ' + ' + pn(k * k + a) + ' × ' + b;
    } else if (kind === 1) {   // f = bx(x² + a),  f′ = b(x² + a) + bx × 2x
      G = co(b) + X; H = A; Gp = b < 0 ? par(G) : G; dG = sg(b); dH = '2' + X;
      s0 = (b === 1 ? '1 × ' : co(b)) + H + ' + ' + Gp + ' × 2' + X;
      s1 = sg(b) + ' × ' + pn(k * k + a) + ' + ' + pn(b * k) + ' × ' + pn(2 * k);
    } else {                   // f = x²(bx + c),  f′ = 2x(bx + c) + x² × b
      G = X + sup(2); H = B; Gp = G; dG = '2' + X; dH = String(b);
      s0 = '2' + X + H + ' + ' + G + ' × ' + b;
      s1 = '2 × ' + pn(k) + ' × ' + pn(b * k + c) + ' + ' + k * k + ' × ' + b;
    }
    var pG = kind === 0 ? G : par(G), fx = f + "′(" + X + ') = ';
    return { q: '함수 ' + f + '(' + X + ') = ' + G + H + ' 에 대하여 ' + f + "′(" + sg(k) + ') 의 값은?', a: String(val), p: { a: a, b: b, c: c, k: k },
      hint: '곱의 미분: (gh)′ = g′h + gh′.',
      sol: [fx + pG + '′' + H + ' + ' + Gp + H + '′',
        pG + '′ = ' + dG + ', ' + H + '′ = ' + dH + ' 이므로 ' + fx + s0,
        '따라서 ' + f + "′(" + sg(k) + ') = ' + s1 + ' = ' + sg(val)] };
  });
  add('C3', 'diffab', 3, function () {
    // x < r 에서 x² + px + q, x ≥ r 에서 ax + b. 연속이라는 조건만으로 답이 나오지 않게 묻는다(r = 1 이면 a + b, r = −1 이면 a − b 는 묻지 않음)
    var r, p, q, a, b; do { r = pick([1, 1, -1, 2]); p = nz(-3, 3); q = ri(-2, 3); a = 2 * r + p; b = q - r * r; } while (!a || !b);
    var w = r === 1 ? pick(['ab', 'a-b']) : r === -1 ? pick(['ab', 'a+b']) : 'a+b', A = v('a'), B = v('b'), ask = w === 'ab' ? A + B : w === 'a+b' ? A + ' + ' + B : A + ' ' + M + ' ' + B, val = w === 'ab' ? a * b : w === 'a+b' ? a + b : a - b, f = v('f'), Rv = sg(r);
    return { q: '함수 ' + f + '(' + X + ') = ' + cases([[poly([q, p, 1]), '(' + X + ' &lt; ' + Rv + ')'], [A + X + ' + ' + B, '(' + X + ' ≥ ' + Rv + ')']]) + ' 가 ' + X + ' = ' + Rv + ' 에서 미분가능할 때, 두 상수 ' + A + ', ' + B + ' 에 대하여 ' + ask + ' 의 값은?',
      a: String(val), p: { r: r, p: p, q: q, w: w }, hint: '연속이라는 조건과 미분계수가 같다는 조건, 두 가지를 써.',
      sol: [X + ' = ' + Rv + ' 에서 연속이므로 두 식에 ' + X + ' = ' + Rv + ' 을 넣은 값이 같다. 즉 ' + co(r) + A + ' + ' + B + ' = ' + sg(r * r + p * r + q), X + ' &lt; ' + Rv + ' 에서 ' + f + '′(' + X + ') = ' + poly([p, 2]) + ' 이고, ' + X + ' &gt; ' + Rv + ' 에서 ' + f + '′(' + X + ') = ' + A + ' 이다.', f + '′(' + Rv + ') 이 존재하므로 ' + A + ' = 2 × ' + pn(r) + pm(p) + ' = ' + sg(a), '따라서 ' + A + ' = ' + sg(a) + ', ' + B + ' = ' + sg(b) + ' 이고 ' + ask + ' = ' + sg(val)] };
  });
  add('C4', 'tan', 2, function () {
    var c, k, m, y0, b; do { c = [ri(-4, 4), ri(-3, 3), pick([1, 1, -1])]; k = pick([-1, 1, 1, 2]); m = pv(pd(c), k); y0 = pv(c, k); b = y0 - m * k; } while (!m || Math.abs(m) > 6 || Math.abs(y0) > 6);
    return { q: '곡선 ' + v('y') + ' = ' + poly(c) + ' 위의 점 (' + sg(k) + ', ' + sg(y0) + ') 에서의 접선의 ' + v('y') + '절편은?', a: String(b), p: { c: c, k: k },
      hint: '접선의 방정식은 ' + v('y') + ' = ' + v('f') + '′(' + v('a') + ')(' + X + ' ' + M + ' ' + v('a') + ') + ' + v('f') + '(' + v('a') + ') 야. 여기에 ' + X + ' = 0 을 넣어.',
      sol: [v('f') + "′(" + X + ') = ' + poly(pd(c)) + ' 이므로 접선의 기울기는 ' + v('f') + "′(" + sg(k) + ') = ' + sg(m), '접선의 방정식은 ' + v('y') + ' = ' + (m === 0 ? sg(y0) : m === 1 && k && !y0 ? X + pm(-k) : co(m) + (k ? '(' + X + pm(-k) + ')' : X) + (y0 ? pm(y0) : '')), X + ' = 0 을 대입하면 ' + v('y') + '절편은 ' + sg(b)] };
  });
  add('C4', 'ext', 3, function () {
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
  add('C4', 'vel', 3, function () {
    var a = ri(1, 3), b = ri(0, 4); // x(t) = t³ − 3a t² + b t → a(t)=6t−6a=0 at t=a, v(a)= 3a² −6a² + b
    var val = 3 * a * a - 6 * a * a + b;
    return { q: '수직선 위를 움직이는 점 ' + up('P') + ' 의 시각 ' + v('t') + ' (' + v('t') + ' ≥ 0) 에서의 위치가 ' + v('x') + ' = ' + poly([0, b, -3 * a, 1], v('t')) + ' 일 때, 점 ' + up('P') + ' 의 가속도가 0 이 되는 시각에서의 속도는?', a: String(val), p: { a: a, b: b },
      hint: '속도는 위치의 미분, 가속도는 속도의 미분.',
      sol: ['속도는 ' + v('v') + ' = ' + poly([b, -6 * a, 3], v('t')) + ', 가속도는 ' + v('a') + ' = ' + poly([-6 * a, 6], v('t')), '가속도가 0 인 시각은 ' + v('t') + ' = ' + a + ' 이고, 이때의 속도는 ' + val] };
  });
  add('C5', 'def', 1, function () {
    var a = pick([2, 2, 4, -2]), b = ri(-3, 4), k = ri(1, 3), val = Q(a * k * k + 2 * b * k, 2);
    return { q: intg(0, k, pob([b, a])) + ' 의 값은?', a: qs(val), p: { a: a, b: b, k: k },
      hint: '부정적분 하나 구해서 위끝 − 아래끝.', sol: [intg(0, k, pob([b, a])) + ' = [' + poly([0, b, Q(a, 2)]) + ']<sub>0</sub><sup>' + k + '</sup> = ' + fq(val)] };
  });
  add('C5', 'cubic', 2, function () {
    var a = ri(-1, 0), b = a + ri(1, 2), c = [ri(-3, 3), ri(-2, 2) * 2, 3 * nz(-1, 1)];
    var F = function (t) { return c[2] / 3 * t * t * t + c[1] / 2 * t * t + c[0] * t; };
    var val = Math.round(F(b) - F(a));
    return { q: intg(sg(a), b, pob(c)) + ' 의 값은?', a: String(val), p: { c: c, a: a, b: b },
      hint: '∫' + X + sup(v('n')) + ' d' + X + ' = ' + fr(X + sup(v('n') + '+1'), v('n') + ' + 1') + ' 을 항마다 써.',
      sol: [intg(sg(a), b, pob(c)) + ' = [' + poly([0, c[0], c[1] / 2, c[2] / 3]) + ']<sub>' + sg(a) + '</sub><sup>' + b + '</sup> = ' + val] };
  });
  add('C5', 'sym', 2, function () {
    var a = ri(1, 2), p = 3 * nz(-1, 1), q = nz(-4, 4), r = ri(-3, 3), s = nz(-2, 2);
    var val = 2 * (p * Math.pow(a, 3) / 3 + r * a);
    return { q: intg(M + a, a, par(poly([r, q, p, s]))) + ' 의 값은?', a: String(val), p: { c: [r, q, p, s], a: a },
      hint: '구간이 대칭이면 홀수 차수 항은 0, 짝수 차수 항은 두 배.',
      sol: ['구간이 대칭이므로 홀수 차수 항 ' + X + sup(3) + ', ' + X + ' 의 적분은 0 이고, 짝수 차수 항의 적분은 두 배가 된다.', '(주어진 식) = 2' + intg(0, a, pob([r, 0, p])) + ' = 2[' + poly([0, r, 0, p / 3]) + ']<sub>0</sub><sup>' + a + '</sup> = ' + val] };
  });
  add('C5', 'Fdef', 3, function () {
    var r = nz(-2, 2), a = nz(-3, 3), c = -r * r * r - a * r * r, k = nz(-2, 2), fk = 3 * k * k + 2 * a * k;      // a 와 f(k) 를 모두 물어 a 를 구하는 일이 헛되지 않게
    return { q: '다항함수 ' + v('f') + '(' + X + ') 가 모든 실수 ' + X + ' 에 대하여 ' + intg(sg(r), X, v('f') + '(' + v('t') + ')', 'd' + v('t')) + ' = ' + X + sup(3) + ' + ' + v('a') + X + sup(2) + (c ? (c > 0 ? ' + ' + c : ' ' + M + ' ' + (-c)) : '') + ' 를 만족시킬 때, ' + v('a') + ' + ' + v('f') + '(' + sg(k) + ') 의 값은? (단, ' + v('a') + ' 는 상수)',
      a: String(a + fk), p: { r: r, a: a, k: k }, hint: X + ' = ' + sg(r) + ' 일 때 좌변이 0 이야. 그다음 양변을 미분해.',
      sol: [X + ' = ' + sg(r) + ' 일 때 좌변이 0 이므로 ' + (r * r * r) + ' + ' + (r * r === 1 ? '' : r * r) + v('a') + ' + ' + sg(c) + ' = 0, ' + v('a') + ' = ' + sg(a), '양변을 ' + X + ' 에 대하여 미분하면 ' + v('f') + '(' + X + ') = ' + poly([0, 2 * a, 3]), v('f') + '(' + sg(k) + ') = ' + sg(fk) + ' 이므로 ' + v('a') + ' + ' + v('f') + '(' + sg(k) + ') = ' + sg(a) + ' + ' + pn(fk) + ' = ' + sg(a + fk)] };
  });
  add('C6', 'area1', 1, function () {
    var b = ri(1, 3), a = ri(1, b === 3 ? 2 : 3) * 3;
    return { q: '곡선 ' + v('y') + ' = ' + poly([0, 0, a]) + ' 과 ' + X + '축 및 직선 ' + X + ' = ' + b + ' ' + ro(b) + ' 둘러싸인 부분의 넓이는?', a: String(a * b * b * b / 3), p: { a: a, b: b },
      hint: '넓이는 (위쪽 함수) − (아래쪽 함수) 를 적분한 값이야.', sol: ['넓이는 ' + intg(0, b, poly([0, 0, a])) + ' = [' + poly([0, 0, 0, a / 3]) + ']<sub>0</sub><sup>' + b + '</sup> = ' + a * b * b * b / 3] };
  });
  add('C6', 'between', 3, function () {
    var k = ri(1, 6), val = Q(k * k * k, 6);
    return { q: '곡선 ' + v('y') + ' = ' + X + sup(2) + ' 과 직선 ' + v('y') + ' = ' + (k === 1 ? '' : k) + X + ' 로 둘러싸인 부분의 넓이는?', a: qs(val), p: { k: k },
      hint: '교점부터 구해. 두 교점 사이에서는 직선이 곡선보다 위에 있어.',
      sol: ['교점의 ' + X + '좌표는 ' + X + sup(2) + ' = ' + (k === 1 ? '' : k) + X + ' 에서 ' + X + ' = 0, ' + k, '넓이는 ' + intg(0, k, par(poly([0, k, -1]))) + ' = [' + poly([0, 0, Q(k, 2), Q(-1, 3)]) + ']<sub>0</sub><sup>' + k + '</sup> = ' + fq(val)] };
  });
  add('C6', 'dist', 3, function () {
    var p = ri(1, 3), T = p + ri(1, 2);
    // v = t² − p t (음수: 0<t<p)  거리 = p³/3 + T³/3 − pT²/2
    var val = qadd(qadd(Q(p * p * p, 3), Q(T * T * T, 3)), Q(-p * T * T, 2));
    return { q: '수직선 위를 움직이는 점 ' + up('P') + ' 의 시각 ' + v('t') + ' (' + v('t') + ' ≥ 0) 에서의 속도가 ' + v('v') + '(' + v('t') + ') = ' + poly([0, -p, 1], v('t')) + ' 일 때, 시각 ' + v('t') + ' = 0 에서 ' + v('t') + ' = ' + T + ' 까지 점 ' + up('P') + ' 가 움직인 거리는?', a: qs(val), p: { p: p, T: T },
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
  /* ── 교과서 중단원 마무리 · 대단원 평가 유형: 함수의 극한 · 함수의 연속 (2027-01-01, tools/fit_gens_c12.js) ── */
  add('C1', 'pmul', 2, function () {
    var r = nz(-3, 3), s, L = nz(-4, 5); do { s = ri(-4, 4); } while (s === r);
    var lm = function (b) { return lim(X + '→' + sg(r), b); }, qd = poly([r * s, -(r + s), 1]);
    return { q: '함수 ' + F_(X) + ' 에 대하여 ' + lm(lf(r) + F_(X)) + ' = ' + sg(L) + ' 일 때, ' + lm(par(qd) + F_(X)) + ' 의 값은?', a: String((r - s) * L), p: { r: r, s: s, L: L },
      hint: qd + ' 를 인수분해하면 ' + lf(r) + ' 가 나와. 극한값을 아는 식 ' + lf(r) + F_(X) + ' 가 보이게 묶어.',
      sol: [qd + ' = ' + (s ? lf(r) + lf(s) : X + lf(r)) + ' 이므로 ' + par(qd) + F_(X) + ' = ' + lf(s) + ' × ' + lf(r) + F_(X), lm(lf(s)) + ' = ' + sg(r - s) + ', ' + lm(lf(r) + F_(X)) + ' = ' + sg(L) + ' 로 두 극한값이 각각 있다.', '함수의 극한에 대한 성질에 의하여 구하는 값은 ' + pn(r - s) + ' × ' + pn(L) + ' = ' + sg((r - s) * L)] };
  });
  add('C1', 'propk', 3, function () {
    var al, k, p, V, den, a = ri(-2, 3), g = v('g') + '(' + X + ')', K = v('k');
    do { al = nz(-4, 5); k = nz(-5, 6); p = ri(2, 3); den = al - k; V = den ? (p * al + k) / den : .5; } while (!den || V !== Math.round(V) || V === -1 || V === 0 || Math.abs(V) > 9);
    var lm = function (b) { return lim(X + '→' + sg(a), b); };
    return { q: '두 함수 ' + F_(X) + ', ' + g + ' 에 대하여 ' + lm(F_(X)) + ' = ' + sg(al) + ', ' + lm(g) + ' = ' + K + ' 이고 ' + lm(fr(p + F_(X) + ' + ' + g, F_(X) + ' ' + M + ' ' + g)) + ' = ' + sg(V) + ' 일 때, 상수 ' + K + ' 의 값은?', a: String(k), p: { al: al, p: p, V: V },
      hint: '분자와 분모의 극한값을 각각 ' + K + ' 로 나타내. 그 비가 ' + sg(V) + ' 야.',
      sol: ['함수의 극한에 대한 성질에 의하여 분자의 극한값은 ' + p + ' × ' + pn(al) + ' + ' + K + ' = ' + sg(p * al) + ' + ' + K + ', 분모의 극한값은 ' + sg(al) + ' ' + M + ' ' + K + ' 이다.',
        fr(sg(p * al) + ' + ' + K, sg(al) + ' ' + M + ' ' + K) + ' = ' + sg(V) + ' 에서 ' + sg(p * al) + ' + ' + K + ' = ' + sg(V) + par(sg(al) + ' ' + M + ' ' + K),
        co(1 + V) + K + ' = ' + sg(V * al - p * al) + ' 이므로 ' + K + ' = ' + sg(k)] };
  });
  add('C1', 'pwa', 2, function () {
    var r = nz(-2, 3), m = pick([-2, -1, 2, 3]), b = ri(-4, 5), a = m * r + b - r * r, A = v('a'), top = X + sup(2) + ' + ' + A;
    return { q: '함수 ' + F_(X) + ' = ' + cases([[top, '(' + X + ' &lt; ' + sg(r) + ')'], [poly([b, m]), '(' + X + ' ≥ ' + sg(r) + ')']]) + ' 에 대하여 ' + lim(X + '→' + sg(r), F_(X)) + ' 의 값이 존재할 때, 상수 ' + A + ' 의 값은?',
      a: String(a), p: { r: r, m: m, b: b },
      hint: '극한값이 존재하려면 좌극한과 우극한이 같아야 해. 각각 그 범위의 식에 ' + X + ' = ' + sg(r) + ' 를 넣어.',
      sol: ['좌극한은 ' + lim(X + '→' + sg(r) + M, par(top)) + ' = ' + r * r + ' + ' + A, '우극한은 ' + lim(X + '→' + sg(r) + '+', pob([b, m])) + ' = ' + psub([b, m], r) + ' = ' + sg(m * r + b), '극한값이 존재하려면 좌극한과 우극한이 같아야 하므로 ' + r * r + ' + ' + A + ' = ' + sg(m * r + b), '따라서 ' + A + ' = ' + sg(a)] };
  });
  add('C1', 'rprod', 3, function () {
    var c = ri(2, 4), a = nz(-3, 5), b = c * c - a, L = nz(-4, 6), root = rt(poly([b, 1])), lm = function (s) { return lim(X + '→' + sg(a), s); }, val = 2 * c * L, den = root + ' ' + M + ' ' + c;
    return { q: '함수 ' + F_(X) + ' 에 대하여 ' + lm(F_(X)) + ' = ' + sg(L) + ' 일 때, ' + lm(fr(lf(a) + F_(X), den)) + ' 의 값은?', a: String(val), p: { a: a, b: b, c: c, L: L },
      hint: F_(X) + ' 를 떼어 놓고 ' + fr(poly([-a, 1]), den) + ' 의 극한값부터 구해. 분모를 유리화하면 돼.',
      sol: [fr(poly([-a, 1]), den) + ' 의 분모와 분자에 ' + root + ' + ' + c + ' 를 곱하면 분모는 ' + (b ? par(poly([b, 1])) + ' ' + M + ' ' + c * c + ' = ' : '') + poly([-a, 1]) + ' 가 된다.', '약분하면 ' + fr(poly([-a, 1]), den) + ' = ' + root + ' + ' + c + ' 이고 ' + lm(par(root + ' + ' + c)) + ' = ' + c + ' + ' + c + ' = ' + 2 * c, lm(F_(X)) + ' = ' + sg(L) + ' 이므로 구하는 값은 ' + 2 * c + ' × ' + pn(L) + ' = ' + sg(val)] };
  });
  add('C1', 'infx', 3, function () {
    var m, p, q, r, num, den, V; do { m = nz(-4, 6); p = nz(-4, 5); q = ri(2, 5); r = nz(-5, 5); num = p + q * m; den = r + m; V = den ? num / den : .5; } while (!den || V !== Math.round(V) || !V || Math.abs(V) > 30);
    var lm = function (s) { return lim(X + '→0', s); }, fx = fr(F_(X), X);
    return { q: '함수 ' + F_(X) + ' 가 ' + lm(fx) + ' = ' + sg(m) + ' 을 만족시킬 때, ' + lm(fr(co(p) + X + ' + ' + q + F_(X), poly([0, r, 1]) + ' + ' + F_(X))) + ' 의 값은?', a: String(V), p: { m: m, p: p, q: q, r: r },
      hint: '분모와 분자를 ' + X + ' 로 나눠. 그러면 극한값을 아는 식 ' + fx + ' 가 보여.',
      sol: ['분모와 분자를 ' + X + ' 로 나누면 ' + fr(sg(p) + ' + ' + q + ' × ' + fx, poly([r, 1]) + ' + ' + fx), X + ' → 0 일 때 ' + fx + ' → ' + sg(m) + ' 이므로 구하는 값은 ' + fr(sg(p) + ' + ' + q + ' × ' + pn(m), sg(r) + ' + ' + pn(m)) + ' = ' + (den === 1 ? sg(num) : fr(sg(num), sg(den)) + ' = ' + sg(V))] };
  });
  add('C1', 'fg', 3, function () {
    var p, a, b, c = nz(-4, 6), A, V; do { p = ri(2, 3); a = nz(-4, 5); b = nz(-3, 3); A = a + b * p; V = A / (1 + p); } while (V !== Math.round(V) || !V || a === b);
    var g = v('g') + '(' + X + ')', h = v('h') + '(' + X + ')', lm = function (s) { return lim(X + '→∞', s); }, sgn = function (n) { return n < 0 ? ' ' + M + ' ' : ' + '; }, ab = Math.abs(b);
    return { q: '두 함수 ' + F_(X) + ', ' + g + ' 가 ' + lm(F_(X)) + ' = ∞, ' + lm('{' + p + F_(X) + ' ' + M + ' ' + g + '}') + ' = ' + sg(c) + ' 를 만족시킬 때, ' + lm(fr(co(a) + F_(X) + sgn(b) + co(ab) + g, F_(X) + ' + ' + g)) + ' 의 값은?', a: String(V), p: { p: p, a: a, b: b, c: c },
      hint: p + F_(X) + ' ' + M + ' ' + g + ' 를 ' + h + ' 로 놓고 ' + g + ' 를 지워. 그다음 분모와 분자를 ' + F_(X) + ' 로 나눠.',
      sol: [h + ' = ' + p + F_(X) + ' ' + M + ' ' + g + ' 라 하면 ' + g + ' = ' + p + F_(X) + ' ' + M + ' ' + h + ' 이고 ' + lm(h) + ' = ' + sg(c), '이것을 넣으면 ' + fr(co(a) + F_(X) + sgn(b) + co(ab) + g, F_(X) + ' + ' + g) + ' = ' + fr(co(A) + F_(X) + sgn(-b) + co(ab) + h, (1 + p) + F_(X) + ' ' + M + ' ' + h), '분모와 분자를 ' + F_(X) + ' 로 나눈다. ' + X + ' → ∞ 일 때 ' + F_(X) + ' → ∞ 이고 ' + h + ' → ' + sg(c) + ' 이므로 ' + fr(h, F_(X)) + ' → 0 이다.', '따라서 구하는 값은 ' + fr(sg(A), 1 + p) + ' = ' + sg(V)] };
  });
  add('C1', 'sumprod', 3, function () {
    var al, be, p, q, r, V, a = ri(-1, 3); do { al = ri(-2, 6); be = ri(-6, 3); p = ri(2, 3); q = nz(-4, 4); r = nz(-3, 6); V = be + r ? (p * al + q) / (be + r) : .5; } while (al <= be || !al || !be || V !== Math.round(V) || !V);
    var g = v('g') + '(' + X + ')', lm = function (s) { return lim(X + '→' + sg(a), s); }, S = al + be, P = al * be, t = v('t'), sgn = function (n) { return n < 0 ? ' ' + M + ' ' + (-n) : ' + ' + n; };
    return { q: X + ' = ' + sg(a) + ' 에서의 극한값이 존재하는 두 함수 ' + F_(X) + ', ' + g + ' 에 대하여 ' + lm('{' + F_(X) + ' + ' + g + '}') + ' = ' + sg(S) + ', ' + lm(F_(X) + g) + ' = ' + sg(P) + ' 일 때, ' + lm(fr(p + F_(X) + sgn(q), g + sgn(r))) + ' 의 값은? (단, ' + lm(F_(X)) + ' &gt; ' + lm(g) + ')', a: String(V), p: { S: S, P: P, p: p, q: q, r: r },
      hint: '두 극한값을 α, β 로 놓으면 합과 곱을 아는 두 수야. 이차방정식의 두 근으로 구해.',
      sol: [lm(F_(X)) + ' = α, ' + lm(g) + ' = β 라 하면 함수의 극한에 대한 성질에 의하여 α + β = ' + sg(S) + ', αβ = ' + sg(P), 'α, β 는 이차방정식 ' + poly([P, -S, 1], t) + ' = 0 의 두 근이다. ' + lf(al, t) + lf(be, t) + ' = 0 이고 α &gt; β 이므로 α = ' + sg(al) + ', β = ' + sg(be), '따라서 구하는 값은 ' + fr(p + ' × ' + pn(al) + sgn(q), sg(be) + sgn(r)) + ' = ' + (be + r === 1 ? sg(p * al + q) : fr(sg(p * al + q), sg(be + r)) + ' = ' + sg(V))] };
  });
  add('C1', 'absjump', 2, function () {
    var r = nz(-3, 4), s; do { s = ri(-5, 5); } while (s === r);
    var num = poly([r * s, -(r + s), 1]), ab = '|' + poly([-r, 1]) + '|', d = r - s, lmR = lim(X + '→' + sg(r) + '+', F_(X)), lmL = lim(X + '→' + sg(r) + M, F_(X));
    return { q: '함수 ' + F_(X) + ' = ' + fr(num, ab) + ' 에 대하여 ' + lmR + ' ' + M + ' ' + lmL + ' 의 값은?', a: String(2 * d), p: { r: r, s: s },
      hint: '분자를 인수분해해. ' + X + ' 가 ' + sg(r) + ' 보다 클 때와 작을 때 절댓값 기호가 다르게 풀려.',
      sol: ['분자를 인수분해하면 ' + num + ' = ' + lf(r) + lf(s), X + ' &gt; ' + sg(r) + ' 일 때 ' + ab + ' = ' + poly([-r, 1]) + ' 이므로 ' + F_(X) + ' = ' + poly([-s, 1]) + ', ' + lmR + ' = ' + sg(d), X + ' &lt; ' + sg(r) + ' 일 때 ' + ab + ' = ' + M + lf(r) + ' 이므로 ' + F_(X) + ' = ' + M + lf(s) + ', ' + lmL + ' = ' + sg(-d), '따라서 구하는 값은 ' + sg(d) + ' ' + M + ' ' + pn(-d) + ' = ' + sg(2 * d)] };
  });
  add('C1', 'rtab', 3, function () {
    var k = ri(1, 3), L = nz(-4, 4), a = 2 * k * L, A = v('a'), kk = (k === 1 ? '' : k * k) + X + sup(2), kx = (k === 1 ? '' : k) + X, root = rt(kk + ' + ' + A + X);
    return { q: lim(X + '→∞', par(root + ' ' + M + ' ' + kx)) + ' = ' + sg(L) + ' 일 때, 상수 ' + A + ' 의 값은?', a: String(a), p: { k: k, L: L },
      hint: '∞ ' + M + ' ∞ 꼴이야. 분모를 1 로 보고 분자를 유리화하면 극한값을 ' + A + ' 로 쓸 수 있어.',
      sol: ['분자를 유리화하면 ' + root + ' ' + M + ' ' + kx + ' = ' + fr(A + X, root + ' + ' + kx) + ' = ' + fr(A, rt(k * k + ' + ' + fr(A, X)) + ' + ' + k), X + ' → ∞ 일 때 ' + fr(A, X) + ' → 0 이므로 극한값은 ' + fr(A, k + ' + ' + k) + ' = ' + fr(A, 2 * k), fr(A, 2 * k) + ' = ' + sg(L) + ' 에서 ' + A + ' = ' + sg(a)] };
  });
  add('C1', 'squeeze2', 3, function () {
    var r = ri(1, 3), p = ri(1, 5), b = ri(0, 3), c = r + p - r * r - b * r, lo = poly([-p * r, p - r, 1]), hi = poly([-c * r, c - b * r, b - r, 1]), mid = lf(r) + F_(X), lm = function (s) { return lim(X + '→' + r + '+', s); }, q2 = poly([c, b, 1]);
    return { q: X + ' &gt; ' + r + ' 인 모든 실수 ' + X + ' 에 대하여 함수 ' + F_(X) + ' 가 ' + lo + ' &lt; ' + mid + ' &lt; ' + hi + ' 를 만족시킬 때, ' + lm(F_(X)) + ' 의 값은?', a: String(r + p), p: { r: r, p: p, b: b },
      hint: '양쪽 끝 식은 ' + X + ' = ' + r + ' 을 넣으면 0 이 돼. ' + lf(r) + ' 로 인수분해한 다음 각 변을 ' + poly([-r, 1]) + ' 로 나눠.',
      sol: [lo + ' = ' + lf(r) + par(poly([p, 1])) + ', ' + hi + ' = ' + lf(r) + par(q2), X + ' &gt; ' + r + ' 이면 ' + poly([-r, 1]) + ' &gt; 0 이므로 각 변을 ' + poly([-r, 1]) + ' 로 나누면 ' + poly([p, 1]) + ' &lt; ' + F_(X) + ' &lt; ' + q2, lm(par(poly([p, 1]))) + ' = ' + (r + p) + ', ' + lm(par(q2)) + ' = ' + (r + p), '양쪽 끝의 극한값이 같으므로 함수의 극한의 대소 관계에 의하여 구하는 값은 ' + (r + p)] };
  });
  add('C1', 'cubic0', 3, function () {
    var r, b, c, N; do { r = nz(-3, 3); b = ri(-3, 4); c = ri(-4, 5); N = r * r + b * r + c; } while (!N);
    var num = poly([-c * r, c - b * r, b - r, 1]), den = poly([-r * r, 0, 1]), q2 = poly([c, b, 1]), val = Q(N, 2 * r), lm = function (s) { return lim(X + '→' + sg(r), s); };
    return { q: lm(fr(num, den)) + ' 의 값은?', a: qs(val), p: { r: r, b: b, c: c },
      hint: '대입하면 ' + fr(0, 0) + ' 꼴이야. 분자도 ' + lf(r) + ' 를 인수로 가져. 분자를 ' + poly([-r, 1]) + ' 로 나눠 봐.',
      sol: [X + ' = ' + sg(r) + ' 을 넣으면 분자도 분모도 0 이다. 그러므로 분자와 분모는 모두 ' + poly([-r, 1]) + ' 를 인수로 가진다.', '분자는 ' + num + ' = ' + lf(r) + par(q2) + ', 분모는 ' + den + ' = ' + lf(r) + lf(-r), '약분하면 ' + lm(fr(q2, poly([r, 1]))) + ' = ' + fr(psub([c, b, 1], r), sg(r) + ' + ' + pn(r)) + ' = ' + fr(sg(N), sg(2 * r)) + (r > 0 && val.d === 2 * r ? '' : ' = ' + fq(val))] };
  });
  add('C1', 'rtb', 3, function () {
    var c = ri(2, 4), r = nz(-2, 4), a = c * c - r, b = 2 * c, A = v('a'), B = v('b'), root = rt(X + ' + ' + A), lm = function (s) { return lim(X + '→' + sg(r), s); };
    return { q: '두 상수 ' + A + ', ' + B + ' 에 대하여 ' + lm(fr(poly([-r, 1]), root + ' ' + M + ' ' + c)) + ' = ' + B + ' 일 때, ' + A + ' + ' + B + ' 의 값은? (단, ' + B + ' ≠ 0)', a: String(a + b), p: { r: r, c: c },
      hint: '(분자) → 0 인데 0 이 아닌 극한값이 있으면 (분모) → 0 이어야 해. 그걸로 ' + A + ' 부터 구해.',
      sol: [X + ' → ' + sg(r) + ' 일 때 (분자) → 0 이고 0 이 아닌 극한값이 있으므로 (분모) → 0 이어야 한다. ' + rt(sg(r) + ' + ' + A) + ' ' + M + ' ' + c + ' = 0 에서 ' + A + ' = ' + sg(a), '분모와 분자에 ' + rt(poly([a, 1])) + ' + ' + c + ' 를 곱하면 분모는 ' + par(poly([a, 1])) + ' ' + M + ' ' + c * c + ' = ' + poly([-r, 1]) + ' 이므로 약분하면 ' + rt(poly([a, 1])) + ' + ' + c, '극한값은 ' + c + ' + ' + c + ' = ' + b + ' 이므로 ' + B + ' = ' + b, '따라서 ' + A + ' + ' + B + ' = ' + sg(a) + ' + ' + b + ' = ' + sg(a + b)] };
  });
  add('C2', 'lim3', 2, function () {
    var r = nz(-3, 4), s, Fv = nz(-4, 5); do { s = ri(-4, 5); } while (s === r);
    var qd = poly([r * s, -(r + s), 1]), L = (r - s) * Fv, lm = function (b) { return lim(X + '→' + sg(r), b); };
    return { q: '모든 실수 ' + X + ' 에서 연속인 함수 ' + F_(X) + ' 가 ' + lm(fr(par(qd) + F_(X), poly([-r, 1]))) + ' = ' + sg(L) + ' 을 만족시킬 때, ' + F_(sg(r)) + ' 의 값은?', a: String(Fv), p: { r: r, s: s, L: L },
      hint: qd + ' 를 인수분해해서 약분해. ' + F_(X) + ' 가 연속이니까 ' + lm(F_(X)) + ' = ' + F_(sg(r)) + ' 야.',
      sol: [qd + ' = ' + lf(r) + lf(s) + ' 이므로 약분하면 ' + lm(lf(s) + F_(X)) + ' = ' + sg(L), F_(X) + ' 가 ' + X + ' = ' + sg(r) + ' 에서 연속이므로 ' + lm(F_(X)) + ' = ' + F_(sg(r)), r - s === 1 ? '따라서 ' + F_(sg(r)) + ' = ' + sg(Fv) : '따라서 ' + co(r - s) + F_(sg(r)) + ' = ' + sg(L) + ' 에서 ' + F_(sg(r)) + ' = ' + sg(Fv)] };
  });
  add('C2', 'denall', 3, function () {
    var c = ri(1, 9), mode = ri(0, 1), m = 0, A = v('a'), g = v('g') + '(' + X + ')'; while ((m + 1) * (m + 1) < 4 * c) m++;
    var den = X + sup(2) + (mode ? ' ' + M + ' ' : ' + ') + A + X + ' + ' + c, q0 = mode
      ? '두 함수 ' + F_(X) + ' = ' + poly([ri(1, 5), 0, -ri(1, 3), 1]) + ', ' + g + ' = ' + den + ' 에 대하여 함수 ' + fr(F_(X), g) + ' 가 모든 실수 ' + X + ' 에서 연속이 되도록 하는 자연수 ' + A + ' 의 최댓값은?'
      : '함수 ' + F_(X) + ' = ' + fr(poly([nz(-3, 4), 1]), den) + ' 가 모든 실수 ' + X + ' 에서 연속이 되도록 하는 정수 ' + A + ' 의 개수는?';
    return { q: q0, a: String(mode ? m : 2 * m + 1), p: { c: c, mode: mode },
      hint: '분모가 0 이 되는 ' + X + ' 가 하나도 없어야 해. 분모 = 0 인 이차방정식의 판별식을 봐.',
      sol: ['분자와 분모가 다항식이므로 이 함수는 분모가 0 이 되는 곳에서만 불연속이다. 모든 실수에서 연속이려면 이차방정식 ' + den + ' = 0 이 실근을 갖지 않아야 한다.', '판별식 ' + v('D') + ' = ' + A + sup(2) + ' ' + M + ' ' + 4 * c + ' &lt; 0 에서 ' + A + sup(2) + ' &lt; ' + 4 * c, mode ? '이것을 만족시키는 자연수 ' + A + ' 는 1 부터 ' + m + ' 까지이므로 최댓값은 ' + m : '이것을 만족시키는 정수 ' + A + ' 는 ' + M + m + ' 부터 ' + m + ' 까지 ' + (2 * m + 1) + '개'] };
  });
  add('C2', 'fgk', 3, function () {
    var r, m, a, b, L, Rr; do { r = nz(-2, 2); m = pick([-1, 1, 2, 3]); a = ri(-3, 4); b = ri(-3, 4); L = m * r + a; Rr = r * r + b; } while (L === Rr || !L || !Rr);
    var bb; do { bb = nz(-3, 4); } while (r * r + bb * r === 0); var k = -r * r - bb * r, g = v('g') + '(' + X + ')', K = v('k'), gr = v('g') + '(' + sg(r) + ')';
    return { q: '두 함수 ' + F_(X) + ' = ' + cases([[poly([a, m]), '(' + X + ' &lt; ' + sg(r) + ')'], [poly([b, 0, 1]), '(' + X + ' ≥ ' + sg(r) + ')']]) + ', ' + g + ' = ' + poly([0, bb, 1]) + ' + ' + K + ' 에 대하여 함수 ' + F_(X) + g + ' 가 모든 실수 ' + X + ' 에서 연속일 때, 상수 ' + K + ' 의 값은?', a: String(k), p: { r: r, bb: bb, L: L, Rr: Rr },
      hint: F_(X) + ' 가 끊기는 자리는 ' + X + ' = ' + sg(r) + ' 하나야. 거기에서 ' + F_(X) + g + ' 의 좌극한과 우극한을 같게 놓아.',
      sol: [F_(X) + ' 는 ' + X + ' = ' + sg(r) + ' 에서만 불연속이고 ' + g + ' 는 모든 실수에서 연속이다. 그러므로 ' + F_(X) + g + ' 가 ' + X + ' = ' + sg(r) + ' 에서 연속이면 된다.', X + ' = ' + sg(r) + ' 에서 ' + F_(X) + g + ' 의 좌극한은 ' + co(L) + gr + ', 우극한과 함숫값은 ' + co(Rr) + gr, co(L) + gr + ' = ' + co(Rr) + gr + ' 에서 ' + gr + ' = 0', gr + ' = ' + psub([0, bb, 1], r) + ' + ' + K + ' = ' + sg(r * r + bb * r) + ' + ' + K + ' = 0 이므로 ' + K + ' = ' + sg(k)] };
  });
  add('C2', 'ivtk', 3, function () {
    var a = ri(-1, 2), b = a + ri(1, 3), p = ri(2, 6), q = ri(2, 6), K = v('k'), s = v('s'), t = v('t'), n = p + q - 1;
    return { q: sg(a) + ' ≤ ' + s + ' &lt; ' + t + ' ≤ ' + b + ' 인 모든 실수 ' + s + ', ' + t + ' 에 대하여 ' + F_(s) + ' ≠ ' + F_(t) + ' 인 다항함수 ' + F_(X) + ' 가 ' + F_(sg(a)) + ' = ' + K + ' + ' + p + ', ' + F_(b) + ' = ' + K + ' ' + M + ' ' + q + ' 를 만족시킬 때, 방정식 ' + F_(X) + ' = 0 이 열린구간 (' + sg(a) + ', ' + b + ') 에서 적어도 하나의 실근을 갖도록 하는 정수 ' + K + ' 의 개수는?', a: String(n), p: { p: p, q: q },
      hint: '같은 값을 두 번 갖지 않는 연속함수야. 양 끝의 함숫값의 부호가 다를 때에만 그 사이에 실근이 있어.',
      sol: [F_(X) + ' 는 닫힌구간 [' + sg(a) + ', ' + b + '] 에서 연속이고 이 구간에서 같은 값을 두 번 갖지 않는다. 그러므로 ' + F_(sg(a)) + F_(b) + ' &lt; 0 일 때에만 열린구간 (' + sg(a) + ', ' + b + ') 에서 실근을 갖는다.', par(K + ' + ' + p) + par(K + ' ' + M + ' ' + q) + ' &lt; 0 에서 ' + M + p + ' &lt; ' + K + ' &lt; ' + q, '정수 ' + K + ' 는 ' + sg(-p + 1) + ' 부터 ' + (q - 1) + ' 까지 ' + n + '개'] };
  });
  add('C2', 'ivcount', 3, function () {
    var f, g, n, i, ok; do { f = [nz(-4, 4), nz(-4, 4), nz(-4, 5), nz(-4, 6)]; g = f.map(function (y, x) { return x * x - 2 * y; }); ok = g.every(function (y) { return y !== 0; }); n = 0; for (i = 0; i < 3; i++) if (g[i] * g[i + 1] < 0) n++; } while (!ok || n < 1);
    var G = v('g'), gx = G + '(' + X + ')', eq = X + sup(2) + ' ' + M + ' 2' + F_(X), iv = []; for (i = 0; i < 3; i++) if (g[i] * g[i + 1] < 0) iv.push('(' + i + ', ' + (i + 1) + ')');
    return { q: '모든 실수 ' + X + ' 에서 연속인 함수 ' + F_(X) + ' 에 대하여 ' + f.map(function (y, x) { return F_(x) + ' = ' + sg(y); }).join(', ') + ' 일 때, 방정식 ' + eq + ' = 0 은 열린구간 (0, 3) 에서 적어도 몇 개의 실근을 갖는가?', a: String(n), p: { f: f },
      hint: '좌변을 ' + gx + ' 로 놓고 ' + G + '(0), ' + G + '(1), ' + G + '(2), ' + G + '(3) 의 부호를 차례로 써 봐. 부호가 바뀌는 구간마다 실근이 있어.',
      sol: [gx + ' = ' + eq + ' 라 하면 ' + gx + ' 는 모든 실수 ' + X + ' 에서 연속이다.', g.map(function (y, x) { return G + '(' + x + ') = ' + sg(y); }).join(', '), '함숫값의 부호가 바뀌는 구간은 ' + iv.join(', ') + ' 의 ' + n + '개이다. 사잇값의 정리에 의하여 이 구간마다 적어도 하나의 실근을 갖는다.', '따라서 적어도 ' + n + '개의 실근을 갖는다.'] };
  });
  add('C2', 'gprod', 3, function () {
    var c = ri(2, 7), m = ri(1, 4), A = v('a'), g = v('g') + '(' + X + ')', sq = function (s) { return s + sup(2); };
    return { q: '함수 ' + F_(X) + ' = ' + cases([[X + ' + ' + A, '(' + X + ' &lt; 0)'], [String(c), '(' + X + ' = 0)'], [X + ' ' + M + ' ' + A, '(' + X + ' &gt; 0)']]) + ' 에 대하여 함수 ' + g + ' = {' + F_(X) + ' + ' + m + '}{' + F_(X) + ' ' + M + ' ' + m + '} 이 모든 실수 ' + X + ' 에서 연속이 되도록 하는 양수 ' + A + ' 의 값은?', a: String(c), p: { c: c, m: m },
      hint: g + ' 가 끊길 수 있는 자리는 ' + X + ' = 0 뿐이야. 거기에서 좌극한, 우극한, 함숫값 ' + v('g') + '(0) 을 각각 구해서 같게 놓아.',
      sol: [X + ' ≠ 0 에서 ' + F_(X) + ' 가 연속이므로 ' + g + ' 도 연속이다. ' + X + ' = 0 에서만 연속이면 된다.', '좌극한은 ' + par(A + ' + ' + m) + par(A + ' ' + M + ' ' + m) + ' = ' + sq(A) + ' ' + M + ' ' + m * m, '우극한은 ' + par(M + A + ' + ' + m) + par(M + A + ' ' + M + ' ' + m) + ' = ' + sq(A) + ' ' + M + ' ' + m * m, '함숫값은 ' + v('g') + '(0) = ' + par(c + ' + ' + m) + par(c + ' ' + M + ' ' + m) + ' = ' + (c * c - m * m), sq(A) + ' ' + M + ' ' + m * m + ' = ' + (c * c - m * m) + ' 에서 ' + sq(A) + ' = ' + c * c + ' 이고 ' + A + ' &gt; 0 이므로 ' + A + ' = ' + c] };
  });
  add('C2', 'xf', 3, function () {
    var r = nz(-2, 2), c = ri(-3, 4), m = 2 * r * r + c, k; do { k = ri(-2, 3); } while (k === r);
    var A = v('a'), B = v('b'), a = c - r * r, ar = Math.abs(r), sgr = r > 0 ? ' + ' : ' ' + M + ' ', rhs = X + sup(3) + ' + ' + A + X + ' + ' + B, val = k * k + r * k + c, fx = poly([c, r, 1]);
    return { q: '모든 실수 ' + X + ' 에서 연속인 함수 ' + F_(X) + ' 가 ' + lf(r) + F_(X) + ' = ' + rhs + ', ' + F_(sg(r)) + ' = ' + sg(m) + ' 을 만족시킬 때, ' + F_(sg(k)) + ' 의 값은? (단, ' + A + ', ' + B + ' 는 상수)', a: String(val), p: { r: r, m: m, k: k },
      hint: X + ' = ' + sg(r) + ' 을 넣으면 좌변이 0 이야. 그리고 연속이니까 ' + F_(sg(r)) + ' 는 ' + X + ' → ' + sg(r) + ' 일 때의 극한값이야.',
      sol: [X + ' = ' + sg(r) + ' 을 넣으면 좌변이 0 이므로 ' + sg(r * r * r) + sgr + co(ar) + A + ' + ' + B + ' = 0  …… ①', '①에서 우변은 ' + poly([-r, 1]) + ' 를 인수로 가지고 ' + rhs + ' = ' + lf(r) + par(X + sup(2) + sgr + co(ar) + X + ' + ' + r * r + ' + ' + A),
        X + ' ≠ ' + sg(r) + ' 일 때 ' + F_(X) + ' = ' + X + sup(2) + sgr + co(ar) + X + ' + ' + r * r + ' + ' + A + ' 이고, ' + F_(X) + ' 가 ' + X + ' = ' + sg(r) + ' 에서 연속이므로 ' + F_(sg(r)) + ' = ' + lim(X + '→' + sg(r), F_(X)) + ' = ' + 3 * r * r + ' + ' + A, 3 * r * r + ' + ' + A + ' = ' + sg(m) + ' 에서 ' + A + ' = ' + sg(a) + ' 이므로 ' + F_(X) + ' = ' + fx, '따라서 ' + F_(sg(k)) + ' = ' + psub([c, r, 1], k) + ' = ' + sg(val)] };
  });
  add('C2', 'sq1', 3, function () {
    var r = pick([-2, -1, 1, 2]), p = pick([2, 4]), c = p * r / 2, val = p * r + c, A = v('a'), B = v('b'), C = v('c'), ar = Math.abs(r), sq = par(poly([-r, 1])) + sup(2), rhs = p + X + sup(3) + ' + ' + A + X + sup(2) + ' + ' + B;
    return { q: '모든 실수 ' + X + ' 에서 연속인 함수 ' + F_(X) + ' 가 ' + sq + F_(X) + ' = ' + rhs + ' 를 만족시킬 때, ' + F_(sg(r)) + ' 의 값은? (단, ' + A + ', ' + B + ' 는 상수)', a: String(val), p: { r: r, p: p },
      hint: X + ' ≠ ' + sg(r) + ' 일 때 ' + F_(X) + ' 는 우변을 ' + sq + ' 으로 나눈 식이야. 극한값이 있으려면 우변이 ' + sq + ' 을 인수로 가져야 해.',
      sol: [X + ' ≠ ' + sg(r) + ' 일 때 ' + F_(X) + ' = ' + fr(rhs, sq) + ' 이고 ' + X + ' → ' + sg(r) + ' 일 때 극한값 ' + F_(sg(r)) + ' 가 있어야 하므로 분자는 ' + sq + ' 을 인수로 가진다.', '최고차항을 견주어 ' + rhs + ' = ' + sq + par(p + X + ' + ' + C) + ' 로 놓는다. (' + C + ' 는 상수)',
        '우변을 전개했을 때 ' + X + ' 의 계수는 ' + p * r * r + (r > 0 ? ' ' + M + ' ' : ' + ') + co(2 * ar) + C + ' 이고 좌변에는 ' + X + ' 의 항이 없으므로 ' + p * r * r + (r > 0 ? ' ' + M + ' ' : ' + ') + co(2 * ar) + C + ' = 0, ' + C + ' = ' + sg(c), X + ' ≠ ' + sg(r) + ' 일 때 ' + F_(X) + ' = ' + poly([c, p]) + ' 이고 ' + F_(X) + ' 가 연속이므로 ' + F_(sg(r)) + ' = ' + psub([c, p], r) + ' = ' + sg(val)] };
  });
  add('C2', 'kpos', 3, function () {
    var k1 = ri(2, 6), n = ri(1, 4), b = 2 + n - k1, c = -k1 * n, K = v('k');
    return { q: '함수 ' + F_(X) + ' = ' + cases([[poly([c, b, 1]), '(' + X + ' ≤ ' + K + ')'], [X + ' + ' + K, '(' + X + ' &gt; ' + K + ')']]) + ' 가 모든 실수 ' + X + ' 에서 연속이 되도록 하는 양수 ' + K + ' 의 값은?', a: String(k1), p: { b: b, c: c },
      hint: '식이 바뀌는 자리 ' + X + ' = ' + K + ' 에서 두 식의 값이 같아야 해. 두 식에 ' + X + ' = ' + K + ' 를 넣어.',
      sol: ['두 식이 모두 다항식이므로 ' + X + ' = ' + K + ' 에서 연속이면 된다.', X + ' = ' + K + ' 에서 함숫값과 좌극한은 ' + poly([c, b, 1], K) + ', 우극한은 ' + K + ' + ' + K + ' = 2' + K, poly([c, b, 1], K) + ' = 2' + K + ' 에서 ' + poly([c, b - 2, 1], K) + ' = 0, ' + lf(k1, K) + lf(-n, K) + ' = 0', K + ' &gt; 0 이므로 ' + K + ' = ' + k1] };
  });
  add('C2', 'mm2', 3, function () {
    var a0 = ri(-1, 1), b0 = a0 + ri(3, 4), t = ri(0, 2), q = 1 - a0 + t, w = ri(2, 5), p = (1 + t) * w, s = ri(2, 3), c = s * s - b0, d = ri(1, 6), g = v('g') + '(' + X + ')', A = v('a'), B = v('b'), iv = ivl(a0, b0), fx = fr(p, poly([q, 1])), gx = M + rt(poly([c, 1])) + ' + ' + d;
    return { q: '닫힌구간 ' + iv + ' 에서 함수 ' + F_(X) + ' = ' + fx + ' 의 최댓값을 ' + A + ', 함수 ' + g + ' = ' + gx + ' 의 최솟값을 ' + B + ' 라 할 때, ' + A + ' + ' + B + ' 의 값은?', a: String(w + d - s), p: { a0: a0, b0: b0, p: p, q: q, c: c, d: d },
      hint: '두 함수 모두 이 구간에서 ' + X + ' 의 값이 커지면 함숫값이 작아져. 최댓값은 왼쪽 끝에서, 최솟값은 오른쪽 끝에서 나와.',
      sol: [F_(X) + ' 는 닫힌구간 ' + iv + ' 에서 연속이고, 이 구간에서 ' + X + ' 의 값이 커지면 ' + F_(X) + ' 의 값은 작아진다. 최댓값은 ' + F_(sg(a0)) + ' = ' + (q ? fr(p, sg(a0) + ' + ' + q) + ' = ' : '') + w, g + ' 도 이 구간에서 연속이고, ' + X + ' 의 값이 커지면 ' + g + ' 의 값은 작아진다. 최솟값은 ' + v('g') + '(' + b0 + ') = ' + M + rt(b0 + (c < 0 ? ' ' + M + ' ' + (-c) : c ? ' + ' + c : '')) + ' + ' + d + ' = ' + M + s + ' + ' + d + ' = ' + sg(d - s), '따라서 ' + A + ' + ' + B + ' = ' + w + ' + ' + pn(d - s) + ' = ' + sg(w + d - s)] };
  });
  // C1
  add('C1', 'lr', 1, function () {
    var r, m, a, b, L, Rr; do { r = ri(0, 2); m = pick([-1, 1, 1, 2]); a = ri(-3, 4); b = ri(-3, 4); L = m * r + a; Rr = r * r + b; } while (L === Rr);      // 좌극한과 우극한이 서로 다른 것만
    var lm = function (s) { return lim(X + '→' + r + s, F_(X)); };
    return { q: '함수 ' + F_(X) + ' = ' + cases([[poly([a, m]), '(' + X + ' &lt; ' + r + ')'], [poly([b, 0, 1]), '(' + X + ' ≥ ' + r + ')']]) + ' 에 대하여 ' + lm(M) + ' + ' + lm('+') + ' 의 값은?',
      a: String(L + Rr), p: { r: r, m: m, a: a, b: b },
      hint: '극한 기호 아래의 ' + r + M + ' 는 ' + r + ' 보다 작은 쪽에서, ' + r + '+ 는 큰 쪽에서 다가간다는 뜻이야. 각각 그 범위의 식에 대입해.',
      sol: [X + ' &lt; ' + r + ' 일 때의 식을 쓰면 ' + lm(M) + ' = ' + psub([a, m], r) + ' = ' + sg(L), X + ' ≥ ' + r + ' 일 때의 식을 쓰면 ' + lm('+') + ' = ' + psub([b, 0, 1], r) + ' = ' + sg(Rr), '따라서 구하는 값은 ' + sg(L) + ' + ' + pn(Rr) + ' = ' + (L + Rr)] };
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
    var p, lo, hi; do { p = ri(-1, 2); lo = p - ri(0, 2); hi = p + ri(1, 3); } while (p - lo === hi - p);
    var q = ri(-3, 4), c = [q, -2 * p, 1], e = (p - lo > hi - p) ? lo : hi, mx = pv(c, e), mn = pv(c, p);
    return { q: '닫힌구간 ' + ivl(lo, hi) + ' 에서 함수 ' + F_(X) + ' = ' + poly(c) + ' 의 최댓값과 최솟값의 합은?', a: String(mx + mn), p: { c: c, lo: lo, hi: hi },
      hint: '완전제곱식으로 고쳐 꼭짓점이 구간 안에 있는지 봐. 최댓값은 꼭짓점에서 더 먼 쪽 끝에서 나와.',
      sol: [F_(X) + ' = ' + lf(p) + sup(2) + (mn ? pm(mn) : '') + ' 이고, 꼭짓점의 ' + X + '좌표 ' + sg(p) + ' 는 구간에 속한다.', X + ' = ' + sg(p) + ' 일 때 최솟값 ' + sg(mn) + ', ' + X + ' = ' + sg(e) + ' 일 때 최댓값 ' + sg(mx) + ' 을 갖는다.', '따라서 구하는 합은 ' + sg(mx + mn)] };
  });
  add('C2', 'pwq', 2, function () {
    var r = ri(1, 2), a = nz(-2, 3), m = nz(-2, 2), c = a * (r + 1) + m * r - r * r, A = v('a');
    return { q: '함수 ' + F_(X) + ' = ' + cases([[X + sup(2) + ' ' + M + ' ' + A + X + (c ? pm(c) : ''), '(' + X + ' ≤ ' + r + ')'], [co(m) + X + ' + ' + A, '(' + X + ' &gt; ' + r + ')']]) + ' 가 실수 전체의 집합에서 연속일 때, 상수 ' + A + ' 의 값은?', a: String(a), p: { r: r, m: m, c: c },
      hint: X + ' = ' + r + ' 에서 두 식의 값이 같아야 해. ' + A + ' 가 양쪽에 다 있으니 한쪽으로 모아.',
      sol: [X + ' = ' + r + ' 에서 연속이어야 하므로 두 식에 ' + X + ' = ' + r + ' 을 넣은 값이 같다.', r * r + ' ' + M + ' ' + co(r) + A + (c ? pm(c) : '') + ' = ' + sg(m * r) + ' + ' + A, '정리하면 ' + co(r + 1) + A + ' = ' + sg(r * r + c - m * r) + ' 이므로 ' + A + ' = ' + sg(a)] };
  });
  add('C2', 'holeab', 3, function () {
    var r = nz(-2, 2), c = ri(-3, 4), a = c - 2 * r, b = -r * r - a * r, A = v('a'), Bv = v('b'), num = X + sup(2) + ' + ' + A + X + ' + ' + Bv, op = r === -1 ? 0 : r === 1 ? 1 : ri(0, 1), s = op ? ' ' + M + ' ' : ' + ', val = op ? a - b : a + b;
    return { q: '함수 ' + F_(X) + ' = ' + cases([[fr(num, poly([-r, 1])), '(' + X + ' ≠ ' + sg(r) + ')'], [sg(c), '(' + X + ' = ' + sg(r) + ')']]) + ' 가 ' + X + ' = ' + sg(r) + ' 에서 연속일 때, 두 상수 ' + A + ', ' + Bv + ' 에 대하여 ' + A + s + Bv + ' 의 값은?', a: String(val), p: { r: r, c: c, op: op },
      hint: '연속이면 극한값이 ' + F_(sg(r)) + ' 와 같아. 극한값이 존재하려면 (분자) → 0 이어야 해.',
      sol: [X + ' = ' + sg(r) + ' 에서 연속이므로 ' + lim(X + '→' + sg(r), fr(num, poly([-r, 1]))) + ' = ' + sg(c), '(분모) → 0 이므로 (분자) → 0 이어야 한다. 즉 ' + r * r + ' + ' + co(r) + A + ' + ' + Bv + ' = 0', '이때 분자는 ' + lf(r) + '(' + X + ' + ' + sg(r) + ' + ' + A + ') 로 인수분해되므로 극한값은 ' + sg(2 * r) + ' + ' + A + ' = ' + sg(c), '따라서 ' + A + ' = ' + sg(a) + ', ' + Bv + ' = ' + sg(b) + ' 이고 ' + A + s + Bv + ' = ' + sg(val)] };
  });
  add('C2', 'ivt', 3, function () {
    var a, p, q, lo, hi; do { a = ri(0, 3); p = ri(0, 1); q = p + ri(1, 2); lo = p * p * p + a * p; hi = q * q * q + a * q; } while (hi - lo < 3);
    var K = v('k'), fxs = poly([0, a, 0, 1]) + ' ' + M + ' ' + K, itv = '(' + p + ', ' + q + ')';
    return { q: '방정식 ' + fxs + ' = 0 이 열린구간 ' + itv + ' 에서 오직 하나의 실근을 갖도록 하는 정수 ' + K + ' 의 개수는?', a: String(hi - lo - 1), p: { a: a, p: p, q: q },
      hint: '좌변을 ' + F_(X) + ' 라 하면 ' + X + ' 의 값이 증가할 때 ' + F_(X) + ' 의 값도 증가해. 구간의 양 끝에서 함숫값의 부호가 달라야 해.',
      sol: [F_(X) + ' = ' + fxs + ' 라 하면 ' + F_(X) + ' 는 연속함수이고, ' + X + ' 의 값이 증가하면 ' + F_(X) + ' 의 값도 증가한다.', '따라서 ' + F_(p) + ' &lt; 0 &lt; ' + F_(q) + ' 일 때에만 사잇값 정리에 의하여 열린구간 ' + itv + ' 에서 실근을 하나 갖는다.', F_(p) + ' = ' + (lo ? lo + ' ' + M + ' ' : M) + K + ' &lt; 0, ' + F_(q) + ' = ' + hi + ' ' + M + ' ' + K + ' &gt; 0 에서 ' + lo + ' &lt; ' + K + ' &lt; ' + hi, '따라서 정수 ' + K + ' 의 개수는 ' + (hi - lo - 1)] };
  });
  // C3
  add('C3', 'avg', 2, function () {
    var c = [ri(-3, 4), ri(-3, 3), pick([1, 1, -1, 2])], p = ri(-1, 1), q = p + ri(1, 2), fp = pv(c, p), fq2 = pv(c, q), val = (fq2 - fp) / (q - p);
    return { q: '함수 ' + F_(X) + ' = ' + poly(c) + ' 에서 ' + X + ' 의 값이 ' + sg(p) + ' 에서 ' + sg(q) + ' 까지 변할 때의 평균변화율은?', a: String(val), p: { c: c, p: p, q: q },
      hint: '평균변화율은 ' + fr(F_(v('b')) + ' ' + M + ' ' + F_(v('a')), v('b') + ' ' + M + ' ' + v('a')) + ' 야.',
      sol: [F_(sg(q)) + ' = ' + sg(fq2) + ', ' + F_(sg(p)) + ' = ' + sg(fp), '평균변화율은 ' + fr(F_(sg(q)) + ' ' + M + ' ' + F_(sg(p)), sg(q) + ' ' + M + ' ' + pn(p)) + ' = ' + (q - p === 1 ? '' : fr(sg(fq2 - fp), q - p) + ' = ') + sg(val)] };
  });
  add('C3', 'dfn', 1, function () {
    // 미분계수의 정의로 구한다. f(x) = mx² + bx + c0 (m 은 1 또는 2). 풀이는 f(a + h) − f(a) 를 h 의 식으로 정리해 h 로 나눈 뒤 극한을 구한다.
    var m, b, c0, a, c, fa; do { m = pick([1, 1, 1, 2]); b = ri(-4, 4); c0 = pick([0, 0, 0, 1, -1, 2, -2, 3]); a = pick([-1, 1, 1, 2, 2]); c = [c0, b, m]; fa = pv(c, a); } while (fa === 0);   // f(a) = 0 이면 풀이에 '− 0' 이 남는다
    var k = 2 * m * a + b, h = v('h');
    var ah = par(sg(a) + ' + ' + h), body = (m === 1 ? '' : m) + ah + sup(2) + (b ? (b > 0 ? ' + ' : ' ' + M + ' ') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + ah : '') + (c0 ? pm(c0) : '');
    var diff = poly([0, k, m], h), quo = k ? par(poly([k, m], h)) : poly([0, m], h);
    return { q: '함수 ' + F_(X) + ' = ' + poly(c) + ' 의 ' + X + ' = ' + sg(a) + ' 에서의 미분계수는?', a: String(k), p: { c: c, a: a },
      hint: '미분계수의 정의 ' + Fd(v('a')) + ' = ' + lim(h + '→0', fr(F_(v('a') + ' + ' + h) + ' ' + M + ' ' + F_(v('a')), h)) + ' 에 넣어 봐.',
      sol: [F_(sg(a) + ' + ' + h) + ' ' + M + ' ' + F_(sg(a)) + ' = ' + (b || c0 ? '{' + body + '}' : body) + ' ' + M + ' ' + pn(fa) + ' = ' + diff,
        Fd(sg(a)) + ' = ' + lim(h + '→0', fr(diff, h)) + ' = ' + lim(h + '→0', quo), '따라서 ' + Fd(sg(a)) + ' = ' + sg(k)] };
  });
  add('C3', 'avgeq', 3, function () {
    var a = nz(-2, 3), b = ri(-4, 4), c = [0, b, a], p = ri(-2, 2), q = p + ri(1, 3), A = a * (p + q) + b, val = Q(p + q, 2), cc = v('c');
    return { q: '함수 ' + F_(X) + ' = ' + poly(c) + ' 에서 ' + X + ' 의 값이 ' + sg(p) + ' 에서 ' + sg(q) + ' 까지 변할 때의 평균변화율과 ' + X + ' = ' + cc + ' 에서의 미분계수가 같을 때, 상수 ' + cc + ' 의 값은?', a: qs(val), p: { c: c, p: p, q: q },
      hint: '평균변화율을 먼저 구하고, ' + Fd(cc) + ' 와 같다고 놓아.',
      sol: ['평균변화율은 ' + fr(F_(sg(q)) + ' ' + M + ' ' + F_(sg(p)), sg(q) + ' ' + M + ' ' + pn(p)) + ' = ' + (q - p === 1 ? '' : fr(sg(pv(c, q) - pv(c, p)), q - p) + ' = ') + sg(A), Fd(X) + ' = ' + poly(pd(c)) + ' 이므로 ' + Fd(cc) + ' = ' + poly(pd(c), cc) + ' = ' + sg(A), '따라서 ' + cc + ' = ' + fq(val)] };
  });
  add('C3', 'xlim', 3, function () {
    var c = [ri(-4, 4), nz(-4, 4), nz(-2, 2)], a = nz(-2, 3), d = pv(pd(c), a), val = Q(d, 2 * a), half = Q(1, 2 * a);
    var num = F_(X) + ' ' + M + ' ' + F_(sg(a));
    return { q: '함수 ' + F_(X) + ' = ' + poly(c) + ' 에 대하여 ' + lim(X + '→' + sg(a), fr(num, X + sup(2) + ' ' + M + ' ' + a * a)) + ' 의 값은?', a: qs(val), p: { c: c, a: a },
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
    var want = pick(['v', 'a']), k = ri(1, 2), two = want === 'a' ? 1 : pick([0, 1]), a = two ? nz(-3, 3) : 0, b = two ? 0 : nz(-5, 5), c = [0, b, a, 1], d1 = pd(c), d2 = pd(d1), val = want === 'v' ? pv(d1, k) : pv(d2, k);      // 두 항, 시각은 1 · 2
    return { q: '수직선 위를 움직이는 점 ' + up('P') + ' 의 시각 ' + Tt + ' (' + Tt + ' ≥ 0) 에서의 위치가 ' + X + ' = ' + poly(c, Tt) + ' 일 때, 시각 ' + Tt + ' = ' + k + ' 에서의 점 ' + up('P') + ' 의 ' + (want === 'v' ? '속도는?' : '가속도는?'), a: String(val), p: { c: c, k: k, want: want },
      hint: '속도는 위치를 미분한 것, 가속도는 속도를 미분한 것이야.',
      sol: want === 'v' ? ['속도는 ' + v('v') + ' = ' + poly(d1, Tt), '따라서 시각 ' + Tt + ' = ' + k + ' 에서의 속도는 ' + sg(val)] : ['속도는 ' + v('v') + ' = ' + poly(d1, Tt) + ', 가속도는 ' + v('a') + ' = ' + poly(d2, Tt), '따라서 시각 ' + Tt + ' = ' + k + ' 에서의 가속도는 ' + sg(val)] };
  });
  add('C4', 'tanm', 3, function () {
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
  add('C4', 'clmax', 3, function () {
    var a = pick([1, 2]), b = a + ri(1, 2), c = [ri(-5, 8), -3 * a * a, 0, 1], f0 = c[0], fa = pv(c, a), fb = pv(c, b), mx = Math.max(f0, fb);
    return { q: '닫힌구간 ' + ivl(0, b) + ' 에서 함수 ' + F_(X) + ' = ' + poly(c) + ' 의 최댓값과 최솟값의 합은?', a: String(mx + fa), p: { c: c, b: b },
      hint: '구간 안에서 ' + Fd(X) + ' = 0 인 점의 함숫값과 양 끝의 함숫값을 비교해.',
      sol: [Fd(X) + ' = ' + poly(pd(c)) + ' = 3' + lf(-a) + lf(a) + ' 이므로 구간에서 ' + Fd(X) + ' = 0 인 ' + X + ' 의 값은 ' + a, F_(0) + ' = ' + sg(f0) + ', ' + F_(a) + ' = ' + sg(fa) + ', ' + F_(b) + ' = ' + sg(fb) + ' 이므로 최댓값은 ' + sg(mx) + ', 최솟값은 ' + sg(fa), '따라서 구하는 합은 ' + sg(mx + fa)] };
  });
  add('C4', 'mvt', 3, function () {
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
  add('C4', 'turn', 3, function () {
    var p = ri(1, 4), kind = pick([0, 1]), c = [0, 0, -3 * p, 1], val = kind ? 6 * p : 2 * p;
    return { q: '수직선 위를 움직이는 점 ' + up('P') + ' 의 시각 ' + Tt + ' (' + Tt + ' ≥ 0) 에서의 위치가 ' + X + ' = ' + poly(c, Tt) + ' 일 때, 점 ' + up('P') + ' 가 운동 방향을 바꾸는 ' + (kind ? '순간의 가속도는?' : '시각은?'), a: String(val), p: { p: p, kind: kind },
      hint: '운동 방향이 바뀌는 순간에는 속도가 0 이고, 그 앞뒤로 속도의 부호가 달라.',
      sol: ['속도는 ' + v('v') + ' = ' + poly(pd(c), Tt) + ' = 3' + Tt + lf(2 * p, Tt), Tt + ' = ' + 2 * p + ' 의 앞뒤에서 속도의 부호가 음에서 양으로 바뀌므로 이때 운동 방향을 바꾼다.'].concat(kind ? ['가속도는 ' + v('a') + ' = ' + poly(pd(pd(c)), Tt) + ' 이므로 시각 ' + Tt + ' = ' + 2 * p + ' 에서의 가속도는 ' + val] : ['따라서 구하는 시각은 ' + val]) };
  });
  // 속도와 가속도 가운데 눈으로 풀리는 꼴. 미분 두 번에 인수분해와 대입이 이어지는 꼴(turn · vel)은 3단계(예제 풀이)에 둔다.
  add('C4', 'rev', 2, function () {
    var kind = pick([0, 0, 1]), p = kind ? ri(1, 3) : ri(1, 6), s = kind ? 1 : pick([1, -1]), c = kind ? [0, -3 * p * p, 0, 1] : [0, -2 * p * s, s], d = pd(c);
    return { q: '수직선 위를 움직이는 점 ' + up('P') + ' 의 시각 ' + Tt + ' (' + Tt + ' ≥ 0) 에서의 위치가 ' + X + ' = ' + poly(c, Tt) + ' 일 때, 점 ' + up('P') + ' 가 운동 방향을 바꾸는 시각은?', a: String(p), p: { c: c },
      hint: '운동 방향이 바뀌는 순간에는 속도가 0 이고, 그 앞뒤로 속도의 부호가 달라.',
      sol: ['속도는 ' + v('v') + ' = ' + poly(d, Tt) + (kind ? ' = 3' + lf(-p, Tt) + lf(p, Tt) : ''), (kind ? Tt + ' ≥ 0 에서 속도가 0 인 시각은 ' + Tt + ' = ' + p + ' 이고, 그 앞뒤에서 속도의 부호가 음에서 양으로 바뀐다.' : Tt + ' = ' + p + ' 의 앞뒤에서 속도의 부호가 ' + (s > 0 ? '음에서 양으로' : '양에서 음으로') + ' 바뀌므로 이때 운동 방향을 바꾼다.'), '따라서 구하는 시각은 ' + p] };
  });
  add('C4', 'acc0', 2, function () {
    var p = ri(1, 3), b = ri(-4, 4), c = [0, b, -3 * p, 1], d1 = pd(c), d2 = pd(d1);
    return { q: '수직선 위를 움직이는 점 ' + up('P') + ' 의 시각 ' + Tt + ' (' + Tt + ' ≥ 0) 에서의 위치가 ' + X + ' = ' + poly(c, Tt) + ' 일 때, 점 ' + up('P') + ' 의 가속도가 0 이 되는 시각은?', a: String(p), p: { c: c },
      hint: '속도는 위치를 미분한 것, 가속도는 속도를 미분한 것이야.',
      sol: ['속도는 ' + v('v') + ' = ' + poly(d1, Tt) + ', 가속도는 ' + v('a') + ' = ' + poly(d2, Tt), '가속도가 0 이 되는 시각은 ' + poly(d2, Tt) + ' = 0 에서 ' + Tt + ' = ' + p] };
  });
  // C5
  add('C5', 'fromd', 1, function () {
    var a = pick([1, 1, 2, -1]), b = ri(-3, 4), c0 = nz(-5, 5), k = pick([-1, 1, 1, 2]), c = [c0, b, a], val = pv(c, k), Cc = v('C');
    return { q: '함수 ' + F_(X) + ' 에 대하여 ' + Fd(X) + ' = ' + poly(pd(c)) + ' 이고 ' + F_(0) + ' = ' + sg(c0) + ' 일 때, ' + F_(sg(k)) + ' 의 값은?', a: String(val), p: { c: c, k: k },
      hint: Fd(X) + ' 를 적분하면 ' + F_(X) + ' 가 나와. 적분상수는 ' + F_(0) + ' 의 값으로 정해.',
      sol: [F_(X) + ' = ∫' + pob(pd(c)) + ' d' + X + ' = ' + poly([0, b, a]) + ' + ' + Cc, Cc + ' 는 적분상수이고, ' + F_(0) + ' = ' + sg(c0) + ' 이므로 ' + Cc + ' = ' + sg(c0), '따라서 ' + F_(X) + ' = ' + poly(c) + ' 이고 ' + F_(sg(k)) + ' = ' + sg(val)] };
  });
  add('C5', 'Fp', 1, function () {
    var a = ri(-3, 3), b = ri(-4, 4), lo = ri(-1, 2), k = pick([-1, 1, 2, 2]), c = [b, a, 1], val = pv(c, k), Fv = v('F');
    return { q: '함수 ' + Fv + '(' + X + ') = ' + intg(sg(lo), X, pob(c, Tt), 'd' + Tt) + ' 에 대하여 ' + Fv + '′(' + sg(k) + ') 의 값은?', a: String(val), p: { c: c, k: k },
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
    var kind = pick([0, 1]), iv = pick(kind ? [[0, 1, 2], [0, 1, 3], [0, 2, 3], [-1, 1, 2], [-1, 1, 3]] : [[0, 1, 2], [-1, 0, 1]]), a = iv[0], b = iv[1], d = iv[2], c = [ri(-3, 3), 2 * ri(-2, 2), 3 * nz(-1, 1)];      // 이어 붙인 구간은 [0, 1] · [0, 2] · [−1, 1] 뿐
    var Fc = [0, c[0], c[1] / 2, c[2] / 3], lo = a, hi = kind ? b : d, val = pv(Fc, hi) - pv(Fc, lo), body = pob(c);
    var q = kind ? intg(sg(a), d, body) + ' ' + M + ' ' + intg(b, d, body) : intg(sg(a), b, body) + ' + ' + intg(b, d, body);
    return { q: q + ' 의 값은?', a: String(val), p: { c: c, lo: lo, hi: hi },
      hint: '적분하는 함수가 같으면 구간을 이어 붙이거나 떼어 낼 수 있어.',
      sol: ['적분하는 함수가 같으므로 구간을 하나로 정리한다.', '(주어진 식) = ' + intg(sg(lo), hi, body), '이 값을 계산하면 ' + ev(poly(Fc), sg(lo), hi) + ' = ' + sg(val)] };
  });
  add('C5', 'intlim', 2, function () {
    var c = [ri(-4, 4), ri(-3, 3), pick([1, 1, -1, 2])], a = pick([-1, 1, 1, 2]), kind = pick([0, 1]), val = pv(c, a), h = v('h'), Fv = v('F');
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
  /* ── 교과서 중단원 마무리 · 대단원 평가 유형: 부정적분과 정적분 · 정적분의 활용 (2027-01-01, tools/fit_gens_c56.js) ── */
  function sc_(n) { return n ? (n < 0 ? ' ' + M + ' ' + (-n) : ' + ' + n) : ''; }                                   // 뒤에 붙는 상수항
  function sx_(n, x) { return n ? (n < 0 ? ' ' + M + ' ' : ' + ') + (Math.abs(n) === 1 ? '' : Math.abs(n)) + (x || X) : ''; }   // 뒤에 붙는 일차항
  add('C5', 'antif', 2, function () {
    var c = [0, ri(-3, 3), nz(-3, 3), ri(1, 2)], k = nz(-2, 2), f = [c[1], 2 * c[2], 3 * c[3]], val = pv(f, k), Cc = v('C'), I = '∫' + F_(X) + ' d' + X;
    return { q: '다항함수 ' + F_(X) + ' 에 대하여 ' + I + ' = ' + poly(c) + ' + ' + Cc + ' 일 때, ' + F_(sg(k)) + ' 의 값은? (단, ' + Cc + ' 는 적분상수)', a: String(val), p: { c: c, k: k },
      hint: '부정적분을 미분하면 원래 함수가 나와. 우변을 ' + X + ' 에 대하여 미분해.',
      sol: [I + ' = ' + poly(c) + ' + ' + Cc + ' 의 양변을 ' + X + ' 에 대하여 미분하면 ' + F_(X) + ' = ' + poly(f), '따라서 ' + F_(sg(k)) + ' = ' + psub(f, k) + ' = ' + sg(val)] };
  });
  add('C5', 'dint', 2, function () {
    var f = [ri(-3, 3), nz(-3, 3), ri(1, 2)], k = pick([1, 2, 3, -1, -2]), fk = pv(f, k), g = v('g'), dd = fr('d', 'd' + X), I = '{∫' + X + F_(X) + ' d' + X + '}';
    return { q: '함수 ' + F_(X) + ' = ' + poly(f) + ' 에 대하여 ' + g + '(' + X + ') = ' + dd + I + ' 라 할 때, ' + g + '(' + sg(k) + ') 의 값은?', a: String(k * fk), p: { f: f, k: k },
      hint: '부정적분을 다시 미분하면 적분하기 전의 식으로 돌아와. 적분하던 식이 무엇인지 봐.',
      sol: ['부정적분을 미분하면 적분하기 전의 함수가 되므로 ' + g + '(' + X + ') = ' + X + F_(X), F_(sg(k)) + ' = ' + psub(f, k) + ' = ' + sg(fk), '따라서 ' + g + '(' + sg(k) + ') = ' + pn(k) + ' × ' + pn(fk) + ' = ' + sg(k * fk)] };
  });
  add('C5', 'addint', 2, function () {
    var a = ri(-1, 0), b = ri(1, 2), p2 = nz(-2, 2), p1 = nz(-3, 3), p0 = ri(-3, 4), q0 = ri(-3, 4), s = ri(0, 1), P = [p0, p1, 3 * p2], Qc = [q0, 2 * s - p1, -3 * p2], S = [p0 + q0, 2 * s];
    if (!S[0] && !s) { q0 += 1; Qc[0] = q0; S[0] = p0 + q0; }
    var val = S[0] * (b - a) + s * (b * b - a * a), I1 = intg(sg(a), b, pob(P)), I2 = intg(sg(a), b, pob(Qc)), Ss = s ? poly(S) : String(sg(S[0])), FS = poly([0, S[0], s]);
    return { q: I1 + ' + ' + I2 + ' 의 값은?', a: String(val), p: { a: a, b: b, S: S },
      hint: '두 정적분의 적분 구간이 같아. 적분하는 식을 먼저 더한 다음 한 번만 적분해.',
      sol: ['적분 구간이 같으므로 적분하는 두 식을 더하면 ' + par(poly(P)) + ' + ' + par(poly(Qc)) + ' = ' + Ss, '(주어진 식) = ' + intg(sg(a), b, s ? par(Ss) : Ss) + ' = ' + ev(FS, sg(a), b) + ' = ' + sg(val)] };
  });
  add('C5', 'fp2', 3, function () {
    var a0 = nz(-3, 3), b1 = ri(-2, 3), c0 = ri(-3, 3), A = v('a'), Cc = v('C'), v1 = 1 + a0 + b1 + c0, val = -1 + a0 - b1 + c0, d = '3' + X + sup(2) + ' + 2' + A + X + sc_(b1), Fx = X + sup(3) + ' + ' + A + X + sup(2) + sx_(b1);
    return { q: '함수 ' + F_(X) + ' 에 대하여 ' + Fd(X) + ' = ' + d + ' 이고 ' + F_(0) + ' = ' + sg(c0) + ', ' + F_(1) + ' = ' + sg(v1) + ' 일 때, ' + F_(sg(-1)) + ' 의 값은? (단, ' + A + ' 는 상수)', a: String(val), p: { b1: b1, c0: c0, v1: v1 },
      hint: Fd(X) + ' 를 적분해서 ' + F_(X) + ' 를 ' + A + ' 와 적분상수로 써. ' + F_(0) + ' 으로 적분상수를, ' + F_(1) + ' 로 ' + A + ' 를 정해.',
      sol: [F_(X) + ' = ∫' + par(d) + ' d' + X + ' = ' + Fx + ' + ' + Cc + ' (' + Cc + ' 는 적분상수)', F_(0) + ' = ' + sg(c0) + ' 에서 ' + Cc + ' = ' + sg(c0), F_(1) + ' = 1 + ' + A + sc_(b1) + sc_(c0) + ' = ' + sg(v1) + ' 에서 ' + A + ' = ' + sg(a0), '따라서 ' + F_(X) + ' = ' + poly([c0, b1, a0, 1]) + ' 이고 ' + F_(sg(-1)) + ' = ' + sg(val)] };
  });
  add('C5', 'tanint', 3, function () {
    var s2 = ri(0, 1), s1 = nz(-2, 2), s0 = ri(-3, 3), C0 = ri(-4, 4), p = pick([-1, 1, 2]), k, F0 = [0, s0, s1, s2], Fc = [C0, s0, s1, s2], d = [s0, 2 * s1, 3 * s2], Cc = v('C'), Y = v('y'); do { k = ri(-2, 2); } while (k === p);
    var q0 = pv(Fc, p), val = pv(Fc, k), base = pv(F0, p);
    return { q: '곡선 ' + Y + ' = ' + F_(X) + ' 위의 임의의 점 (' + X + ', ' + F_(X) + ') 에서의 접선의 기울기가 ' + poly(d) + ' 이고, 이 곡선이 점 (' + sg(p) + ', ' + sg(q0) + ') 을 지날 때, ' + F_(sg(k)) + ' 의 값은?', a: String(val), p: { Fc: Fc, p: p, k: k },
      hint: '접선의 기울기가 곧 ' + Fd(X) + ' 야. 적분해서 ' + F_(X) + ' 를 구하고, 지나는 점으로 적분상수를 정해.',
      sol: ['접선의 기울기는 ' + Fd(X) + ' 이므로 ' + Fd(X) + ' = ' + poly(d), F_(X) + ' = ∫' + pob(d) + ' d' + X + ' = ' + poly(F0) + ' + ' + Cc + ' (' + Cc + ' 는 적분상수)', '곡선이 점 (' + sg(p) + ', ' + sg(q0) + ') 을 지나므로 ' + F_(sg(p)) + ' = ' + (base ? sg(base) + ' + ' : '') + Cc + ' = ' + sg(q0) + ' 에서 ' + Cc + ' = ' + sg(C0), '따라서 ' + F_(X) + ' = ' + poly(Fc) + ' 이고 ' + F_(sg(k)) + ' = ' + sg(val)] };
  });
  add('C5', 'extf', 3, function () {
    var mode = ri(0, 1), p = mode ? pick([1, 2, -1]) : ri(1, 2), Cc = v('C'), lo = mode ? Math.min(0, 2 * p) : -p, hi = mode ? Math.max(0, 2 * p) : p, d = mode ? [0, -6 * p, 3] : [-3 * p * p, 0, 3], F0 = mode ? [0, 0, -3 * p, 1] : [0, -3 * p * p, 0, 1];
    var gap = pv(F0, lo) - pv(F0, hi), giveMax = ri(0, 1), given = ri(-5, 9), C0 = given - pv(F0, giveMax ? lo : hi), val = giveMax ? given - gap : given + gap;
    var cst = function (n) { return n ? sg(n) + ' + ' + Cc : Cc; }, gx = giveMax ? lo : hi, ox = giveMax ? hi : lo, gN = giveMax ? '극댓값' : '극솟값', oN = giveMax ? '극솟값' : '극댓값';
    return { q: '함수 ' + F_(X) + ' 에 대하여 ' + Fd(X) + ' = ' + poly(d) + ' 이고 ' + F_(X) + ' 의 ' + gN + '이 ' + sg(given) + ' 일 때, ' + F_(X) + ' 의 ' + oN + '은?', a: String(val), p: { mode: mode, p: p, giveMax: giveMax, given: given },
      hint: Fd(X) + ' = 0 인 ' + X + ' 에서 부호가 어떻게 바뀌는지 보고 극대·극소인 자리를 정해. ' + F_(X) + ' 는 ' + Fd(X) + ' 를 적분해서 적분상수와 함께 써.',
      sol: [Fd(X) + ' = ' + poly(d) + ' = 3' + lf(lo) + lf(hi) + ' 이므로 ' + Fd(X) + ' = 0 에서 ' + X + ' = ' + sg(lo) + ' 또는 ' + X + ' = ' + sg(hi), X + ' = ' + sg(lo) + ' 의 좌우에서 ' + Fd(X) + ' 의 부호가 양에서 음으로, ' + X + ' = ' + sg(hi) + ' 의 좌우에서 음에서 양으로 바뀐다. ' + F_(X) + ' 는 ' + X + ' = ' + sg(lo) + ' 에서 극대, ' + X + ' = ' + sg(hi) + ' 에서 극소이다.',
        F_(X) + ' = ∫' + pob(d) + ' d' + X + ' = ' + poly(F0) + ' + ' + Cc + ' (' + Cc + ' 는 적분상수)', gN + '은 ' + F_(sg(gx)) + ' = ' + cst(pv(F0, gx)) + ' = ' + sg(given) + ' 에서 ' + Cc + ' = ' + sg(C0), '따라서 ' + oN + '은 ' + F_(sg(ox)) + ' = ' + (pv(F0, ox) ? sg(pv(F0, ox)) + ' + ' + pn(C0) : sg(C0)) + ' = ' + sg(val)] };
  });
  add('C5', 'pwint', 3, function () {
    var c0 = ri(-2, 3), r1 = pick([-4, -2, 2]), a0 = 3 + c0 - r1, A = v('a'), L = '3' + X + sup(2) + sc_(c0), Rr = co(r1) + X + ' + ' + A, I1 = 1 + c0, I2 = 3 * r1 / 2 + a0, val = I1 + I2, R0 = [a0, r1];
    return { q: '함수 ' + F_(X) + ' = ' + cases([[L, '(' + X + ' ≤ 1)'], [Rr, '(' + X + ' &gt; 1)']]) + ' 가 모든 실수 ' + X + ' 에서 연속일 때, ' + intg(0, 2, F_(X)) + ' 의 값은? (단, ' + A + ' 는 상수)', a: String(val), p: { c0: c0, r1: r1 },
      hint: '먼저 ' + X + ' = 1 에서 두 식의 값이 같다는 것으로 ' + A + ' 를 구해. 정적분은 ' + X + ' = 1 에서 구간을 나눠서 각각 계산해.',
      sol: [F_(X) + ' 가 ' + X + ' = 1 에서 연속이므로 ' + sg(3 + c0) + ' = ' + sg(r1) + ' + ' + A + ' 에서 ' + A + ' = ' + sg(a0), intg(0, 2, F_(X)) + ' = ' + intg(0, 1, par(L)) + ' + ' + intg(1, 2, pob(R0)), intg(0, 1, par(L)) + ' = ' + ev(poly([0, c0, 0, 1]), 0, 1) + ' = ' + sg(I1), intg(1, 2, pob(R0)) + ' = ' + ev(poly([0, a0, r1 / 2]), 1, 2) + ' = ' + sg(I2), '따라서 구하는 값은 ' + sg(I1) + ' + ' + pn(I2) + ' = ' + sg(val)] };
  });
  add('C5', 'linsq', 3, function () {
    var b = pick([1, 2, 3, -1, -2, -3]), A = v('a'), a0 = -2 * b, val = Q(b * b, 3), b2 = b * b, f2 = '{' + F_(X) + '}' + sup(2);
    return { q: '일차함수 ' + F_(X) + ' = ' + A + X + sc_(b) + ' 에 대하여 ' + intg(0, 1, F_(X)) + ' = 0 일 때, ' + intg(0, 1, f2) + ' 의 값은? (단, ' + A + ' 는 상수)', a: qs(val), p: { b: b },
      hint: '첫 조건을 계산해서 ' + A + ' 부터 구해. 그다음 ' + f2 + ' 을 전개해서 적분해.',
      sol: [intg(0, 1, par(A + X + sc_(b))) + ' = ' + ev(fr(A, 2) + X + sup(2) + sx_(b), 0, 1) + ' = ' + fr(A, 2) + sc_(b) + ' = 0 에서 ' + A + ' = ' + sg(a0), f2 + ' = ' + par(poly([b, a0])) + sup(2) + ' = ' + poly([b2, 2 * a0 * b, 4 * b2]), intg(0, 1, par(poly([b2, 2 * a0 * b, 4 * b2]))) + ' = ' + ev(fq(Q(4 * b2, 3)) + X + sup(3) + ' ' + M + ' ' + 2 * b2 + X + sup(2) + ' + ' + co(b2) + X, 0, 1) + ' = ' + fq(Q(4 * b2, 3)) + ' ' + M + ' ' + 2 * b2 + ' + ' + b2 + ' = ' + fq(val)] };
  });
  add('C5', 'uplim', 3, function () {
    var p = ri(0, 2), q = p + ri(1, 2), r = p - ri(1, 3), A = v('a'), s = p + q + r, t = p * q + q * r + r * p, f = [t, -2 * s, 3], F0 = [0, t, -s, 1], Fp = pv(F0, p);
    return { q: intg(p, A, pob(f)) + ' = 0 일 때, 상수 ' + A + ' 의 값은? (단, ' + A + ' &gt; ' + p + ')', a: String(q), p: { p: p, q: q, r: r },
      hint: '정적분을 계산하면 ' + A + ' 에 대한 삼차방정식이 돼. ' + A + ' = ' + p + ' 일 때 정적분이 0 이니까 ' + lf(p, A) + ' 가 인수야.',
      sol: [intg(p, A, pob(f)) + ' = ' + ev(poly(F0), p, A) + ' = ' + poly(F0, A) + sc_(-Fp), '이 값이 0 이므로 ' + poly([-Fp, t, -s, 1], A) + ' = 0', A + ' = ' + p + ' 이면 위끝과 아래끝이 같아 정적분이 0 이므로 좌변은 ' + lf(p, A) + ' 를 인수로 가진다. 인수분해하면 ' + lf(p, A) + lf(q, A) + lf(r, A) + ' = 0', A + ' &gt; ' + p + ' 이므로 ' + A + ' = ' + q] };
  });
  add('C5', 'xtf', 3, function () {
    var p = pick([2, -2]), k = ri(1, 3), a0 = -3 * p / 2, b0 = p * p * p / 2, A = v('a'), B = v('b'), val = b0 + 6 * k + 2 * a0, If = intg(sg(p), X, F_(Tt), 'd' + Tt), R1 = '3' + X + sup(2) + ' + 2' + A + X, rhs = X + sup(3) + ' + ' + A + X + sup(2) + ' + ' + B;
    return { q: '다항함수 ' + F_(X) + ' 가 모든 실수 ' + X + ' 에 대하여 ' + intg(sg(p), X, '(' + X + ' ' + M + ' ' + Tt + ')' + F_(Tt), 'd' + Tt) + ' = ' + rhs + ' 를 만족시킬 때, ' + B + ' + ' + F_(k) + ' 의 값은? (단, ' + A + ', ' + B + ' 는 상수)', a: String(val), p: { p: p, k: k },
      hint: '좌변을 ' + X + If + ' ' + M + ' ' + intg(sg(p), X, Tt + F_(Tt), 'd' + Tt) + ' 로 나눠 쓰고 양변을 ' + X + ' 에 대하여 미분해. 그리고 ' + X + ' = ' + sg(p) + ' 를 넣으면 정적분이 0 이 돼.',
      sol: ['주어진 식에 ' + X + ' = ' + sg(p) + ' 를 넣으면 좌변이 0 이므로 ' + sg(p * p * p) + ' + ' + co(p * p) + A + ' + ' + B + ' = 0 ……①', '좌변은 ' + X + If + ' ' + M + ' ' + intg(sg(p), X, Tt + F_(Tt), 'd' + Tt) + ' 이므로 양변을 ' + X + ' 에 대하여 미분하면 ' + If + ' + ' + X + F_(X) + ' ' + M + ' ' + X + F_(X) + ' = ' + R1 + ', 곧 ' + If + ' = ' + R1 + ' ……②',
        '②에 ' + X + ' = ' + sg(p) + ' 를 넣으면 0 = ' + 3 * p * p + ' + ' + co(2 * p) + A + ' 에서 ' + A + ' = ' + sg(a0) + ' 이고, ①에서 ' + B + ' = ' + sg(b0), '②의 양변을 다시 ' + X + ' 에 대하여 미분하면 ' + F_(X) + ' = 6' + X + ' + 2' + A + ' = ' + poly([2 * a0, 6]), '따라서 ' + B + ' + ' + F_(k) + ' = ' + sg(b0) + ' + ' + pn(6 * k + 2 * a0) + ' = ' + sg(val)] };
  });
  add('C5', 'linxf', 3, function () {
    var a0 = pick([6, -6, 12]), b0 = 2 * ri(-2, 2), pq = a0 / 2 + b0, qq = a0 / 3 + b0 / 2, A = v('a'), B = v('b');
    return { q: '일차함수 ' + F_(X) + ' 가 ' + intg(0, 1, F_(X)) + ' = ' + sg(pq) + ', ' + intg(0, 1, X + F_(X)) + ' = ' + sg(qq) + ' 를 만족시킬 때, ' + F_(1) + ' 의 값은?', a: String(a0 + b0), p: { pq: pq, qq: qq },
      hint: F_(X) + ' = ' + A + X + ' + ' + B + ' 로 놓고 두 정적분을 ' + A + ', ' + B + ' 로 계산해. 식이 2개 나오니까 연립해서 풀어.',
      sol: [F_(X) + ' = ' + A + X + ' + ' + B + ' (' + A + ' ≠ 0) 라 하면 ' + intg(0, 1, '(' + A + X + ' + ' + B + ')') + ' = ' + fr(A, 2) + ' + ' + B + ' = ' + sg(pq) + ' ……①', intg(0, 1, '(' + A + X + sup(2) + ' + ' + B + X + ')') + ' = ' + fr(A, 3) + ' + ' + fr(B, 2) + ' = ' + sg(qq) + ' ……②', '①, ②를 연립하여 풀면 ' + A + ' = ' + sg(a0) + ', ' + B + ' = ' + sg(b0), '따라서 ' + F_(X) + ' = ' + poly([b0, a0]) + ' 이고 ' + F_(1) + ' = ' + sg(a0 + b0)] };
  });
  add('C5', 'fplim', 3, function () {
    var a0 = nz(-3, 4), r = pick([1, 2, 3, -1]), m = 2 * r - 2 * a0, C0 = a0 * r - r * r, k = pick([0, r + 1]), val = k * k - a0 * k + C0, A = v('a'), Cc = v('C'), lm = function (s) { return lim(X + '→' + sg(r), s); }, d = poly([-r, 1]), rhs = A + sc_(m);
    return { q: '다항함수 ' + F_(X) + ' 에 대하여 ' + Fd(X) + ' = 2' + X + ' ' + M + ' ' + A + ', ' + lm(fr(F_(X), d)) + ' = ' + rhs + ' 일 때, ' + F_(k) + ' 의 값은? (단, ' + A + ' 는 상수)', a: String(val), p: { a0: a0, r: r, k: k },
      hint: '(분모) → 0 이고 극한값이 있으니까 ' + F_(sg(r)) + ' = 0 이야. 그러면 주어진 극한은 ' + Fd(sg(r)) + ' 와 같아.',
      sol: [X + ' → ' + sg(r) + ' 일 때 (분모) → 0 이고 극한값이 있으므로 (분자) → 0, 곧 ' + F_(sg(r)) + ' = 0', lm(fr(F_(X), d)) + ' = ' + lm(fr(F_(X) + ' ' + M + ' ' + F_(sg(r)), d)) + ' = ' + Fd(sg(r)) + ' 이므로 ' + sg(2 * r) + ' ' + M + ' ' + A + ' = ' + rhs + ' 에서 ' + A + ' = ' + sg(a0), F_(X) + ' = ∫' + pob([-a0, 2]) + ' d' + X + ' = ' + poly([0, -a0, 1]) + ' + ' + Cc + ' 이고 ' + F_(sg(r)) + ' = 0 에서 ' + Cc + ' = ' + sg(C0), '따라서 ' + F_(X) + ' = ' + poly([C0, -a0, 1]) + ' 이고 ' + F_(k) + ' = ' + sg(val)] };
  });
  add('C5', 'join3', 3, function () {
    var iv = pick([[-2, 0, 3, 4], [-1, 1, 2, 5], [0, 1, 3, 4], [-3, -1, 0, 2]]), a = iv[0], b = iv[1], c = iv[2], d = iv[3], P = nz(-5, 6), Qv = nz(-5, 6), Rv = nz(-5, 6), I = function (x, y) { return intg(sg(x), sg(y), F_(X)); }, val = P - Qv - Rv;
    return { q: '연속함수 ' + F_(X) + ' 에 대하여 ' + I(a, c) + ' = ' + sg(P) + ', ' + I(b, c) + ' = ' + sg(Qv) + ', ' + I(d, b) + ' = ' + sg(Rv) + ' 일 때, ' + I(a, d) + ' 의 값은?', a: String(val), p: { P: P, Q: Qv, R: Rv },
      hint: sg(a) + ' 부터 ' + d + ' 까지를 ' + sg(b) + ' 에서 끊어. 위끝과 아래끝을 바꾸면 부호가 바뀌는 것도 써.',
      sol: [I(a, b) + ' = ' + I(a, c) + ' ' + M + ' ' + I(b, c) + ' = ' + sg(P) + ' ' + M + ' ' + pn(Qv) + ' = ' + sg(P - Qv), I(b, d) + ' = ' + M + I(d, b) + ' = ' + sg(-Rv), '따라서 ' + I(a, d) + ' = ' + I(a, b) + ' + ' + I(b, d) + ' = ' + sg(P - Qv) + ' + ' + pn(-Rv) + ' = ' + sg(val)] };
  });
  add('C5', 'intdlim', 3, function () {
    var g = [ri(-3, 3), nz(-3, 3), ri(1, 2)], r = pick([1, 2, 3, -1]), h = v('h'), gr = pv(g, r), lm = function (s) { return lim(h + '→0', s); }, fa = F_(sg(r) + ' + ' + h), fb = F_(sg(r) + ' ' + M + ' ' + h), fr0 = F_(sg(r));
    return { q: '함수 ' + F_(X) + ' = ∫' + pob(g) + ' d' + X + ' 에 대하여 ' + lm(fr(fa + ' ' + M + ' ' + fb, h)) + ' 의 값은?', a: String(2 * gr), p: { g: g, r: r },
      hint: F_(X) + ' 는 부정적분이니까 미분하면 ' + Fd(X) + ' = ' + poly(g) + ' 야. 분자에 ' + fr0 + ' 를 빼고 더해서 미분계수의 정의 모양 2개로 나눠.',
      sol: [F_(X) + ' 는 ' + poly(g) + ' 의 부정적분이므로 ' + Fd(X) + ' = ' + poly(g), fr(fa + ' ' + M + ' ' + fb, h) + ' = ' + fr(fa + ' ' + M + ' ' + fr0, h) + ' + ' + fr(fb + ' ' + M + ' ' + fr0, M + h), h + ' → 0 일 때 두 식은 모두 ' + Fd(sg(r)) + ' 에 한없이 가까워지므로 구하는 값은 2' + Fd(sg(r)), Fd(sg(r)) + ' = ' + psub(g, r) + ' = ' + sg(gr) + ' 이므로 구하는 값은 2 × ' + pn(gr) + ' = ' + sg(2 * gr)] };
  });
  add('C6', 'invint', 3, function () {
    var c = ri(1, 3), a = ri(1, 3), top = a * a + c, g = v('g') + '(' + X + ')', Y = v('y'), I1 = intg(0, a, F_(X)), I2 = intg(c, top, g);
    return { q: '함수 ' + F_(X) + ' = ' + X + sup(2) + ' + ' + c + ' (' + X + ' ≥ 0) 의 역함수를 ' + g + ' 라 할 때, ' + I1 + ' + ' + I2 + ' 의 값은?', a: String(a * top), p: { c: c, a: a },
      hint: '역함수를 직접 적분하지 마. ' + Y + ' = ' + g + ' 의 그래프는 ' + Y + ' = ' + F_(X) + ' 의 그래프를 직선 ' + Y + ' = ' + X + ' 에 대하여 대칭이동한 거야. 두 정적분을 넓이로 보고 한 그림에 모아.',
      sol: [F_(0) + ' = ' + c + ', ' + F_(a) + ' = ' + top + ' 이고 ' + F_(X) + ' 는 ' + X + ' ≥ 0 에서 증가한다.', Y + ' = ' + g + ' 의 그래프는 ' + Y + ' = ' + F_(X) + ' 의 그래프와 직선 ' + Y + ' = ' + X + ' 에 대하여 대칭이다. 그러므로 ' + I2 + ' 는 곡선 ' + Y + ' = ' + F_(X) + ' 와 ' + Y + '축 및 두 직선 ' + Y + ' = ' + c + ', ' + Y + ' = ' + top + ' 으로 둘러싸인 부분의 넓이와 같다.',
        I1 + ' 는 곡선 ' + Y + ' = ' + F_(X) + ' 와 ' + X + '축 및 두 직선 ' + X + ' = 0, ' + X + ' = ' + a + ' 로 둘러싸인 부분의 넓이이다. 두 부분을 합치면 가로의 길이가 ' + a + ', 세로의 길이가 ' + top + ' 인 직사각형이 된다.', '따라서 구하는 값은 ' + a + ' × ' + top + ' = ' + a * top] };
  });
  add('C6', 'areak', 3, function () {
    var p = ri(1, 2), a = ri(1, 3), S = p * p * p * p + a * a * a * a, A = v('a'), Y = v('y'), f = '4' + X + sup(3);
    return { q: '곡선 ' + Y + ' = ' + f + ' 과 ' + X + '축 및 두 직선 ' + X + ' = ' + M + p + ', ' + X + ' = ' + A + ' 로 둘러싸인 부분의 넓이가 ' + S + ' 일 때, 양수 ' + A + ' 의 값은?', a: String(a), p: { p: p, S: S },
      hint: X + ' &lt; 0 에서는 곡선이 ' + X + '축의 아래쪽에 있어. ' + X + ' = 0 에서 구간을 나눠서 넓이를 따로 구해.',
      sol: [M + p + ' ≤ ' + X + ' ≤ 0 에서 ' + f + ' ≤ 0, 0 ≤ ' + X + ' ≤ ' + A + ' 에서 ' + f + ' ≥ 0 이므로 넓이는 ' + intg(M + p, 0, '(' + M + f + ')') + ' + ' + intg(0, A, f), intg(M + p, 0, '(' + M + f + ')') + ' = ' + ev(M + X + sup(4), M + p, 0) + ' = ' + p * p * p * p + ', ' + intg(0, A, f) + ' = ' + ev(X + sup(4), 0, A) + ' = ' + A + sup(4), p * p * p * p + ' + ' + A + sup(4) + ' = ' + S + ' 에서 ' + A + sup(4) + ' = ' + a * a * a * a, A + ' &gt; 0 이므로 ' + A + ' = ' + a] };
  });
  add('C6', 'tanarea', 3, function () {
    var t = pick([1, 2, -1, -2]), c = ri(0, 4), y0 = 3 * t * t + c, Y = v('y'), cur = '3' + X + sup(2) + sc_(c), tan = poly([c - 3 * t * t, 6 * t]), lo = Math.min(0, t), hi = Math.max(0, t), val = Math.abs(t * t * t), dif = poly([3 * t * t, -6 * t, 3]);
    return { q: '곡선 ' + Y + ' = ' + cur + ' 위의 점 (' + sg(t) + ', ' + y0 + ') 에서의 접선과 이 곡선 및 ' + Y + '축으로 둘러싸인 부분의 넓이는?', a: String(val), p: { t: t, c: c },
      hint: '접선의 방정식을 구한 다음 (곡선의 식) ' + M + ' (접선의 식) 을 ' + Y + '축에서 접점까지 적분해. 빼고 나면 완전제곱식이 돼.',
      sol: [Y + '′ = 6' + X + ' 이므로 접선의 기울기는 ' + sg(6 * t) + ' 이고 접선의 방정식은 ' + Y + ' = ' + tan, '(곡선의 식) ' + M + ' (접선의 식) = ' + dif + ' = 3' + lf(t) + sup(2) + ' ≥ 0 이므로 곡선은 접선의 위쪽에 있고 접점에서만 만난다.', '구하는 넓이는 ' + intg(sg(lo), sg(hi), par(dif)) + ' = ' + ev(poly([0, 3 * t * t, -3 * t, 1]), sg(lo), sg(hi)) + ' = ' + val] };
  });
  add('C6', 'twoa', 3, function () {
    var a = ri(1, 4), S = Q(a * a * a, 3), A = v('a'), Y = v('y'), c1 = X + sup(2) + ' ' + M + ' ' + A + X, c2 = A + X + ' ' + M + ' ' + X + sup(2), dif = '2' + A + X + ' ' + M + ' 2' + X + sup(2);
    return { q: '두 곡선 ' + Y + ' = ' + c1 + ', ' + Y + ' = ' + c2 + ' 로 둘러싸인 부분의 넓이가 ' + fq(S) + ' 일 때, 양수 ' + A + ' 의 값은?', a: String(a), p: { a: a },
      hint: '두 곡선이 만나는 점의 ' + X + '좌표부터 구해. 그 사이에서 위쪽 식에서 아래쪽 식을 빼서 적분하면 넓이가 ' + A + ' 로 나와.',
      sol: [c1 + ' = ' + c2 + ' 에서 2' + X + '(' + X + ' ' + M + ' ' + A + ') = 0 이므로 두 곡선은 ' + X + ' = 0, ' + X + ' = ' + A + ' 에서 만난다.', '0 ≤ ' + X + ' ≤ ' + A + ' 에서 ' + c2 + ' ≥ ' + c1 + ' 이므로 넓이는 ' + intg(0, A, '(' + dif + ')') + ' = ' + ev(A + X + sup(2) + ' ' + M + ' ' + fr(2, 3) + X + sup(3), 0, A) + ' = ' + A + sup(3) + ' ' + M + ' ' + fr(2, 3) + A + sup(3) + ' = ' + fr(1, 3) + A + sup(3), fr(1, 3) + A + sup(3) + ' = ' + fq(S) + ' 에서 ' + A + sup(3) + ' = ' + a * a * a + ' 이므로 ' + A + ' = ' + a] };
  });
  add('C6', 'invarea', 3, function () {
    var pq = pick([[1, 3], [1, 5], [2, 4], [0, 4], [2, 6], [1, 6], [0, 3]]), p = pq[0], q = pq[1], tri = Q(q * q - p * p, 2), gap = ri(1, 6), I = Q(tri.n * (2 / tri.d) + 2 * gap, 2), g = v('g') + '(' + X + ')', Y = v('y'), If = intg(p, q, F_(X)), Ix = intg(p, q, X);
    return { q: X + ' ≥ 0 에서 증가하는 연속함수 ' + F_(X) + ' 의 역함수를 ' + g + ' 라 하자. 두 곡선 ' + Y + ' = ' + F_(X) + ', ' + Y + ' = ' + g + ' 가 두 점 (' + p + ', ' + p + '), (' + q + ', ' + q + ') 에서만 만나고 ' + If + ' = ' + fq(I) + ' 일 때, 두 곡선으로 둘러싸인 부분의 넓이는? (단, ' + p + ' ≤ ' + X + ' ≤ ' + q + ' 에서 ' + F_(X) + ' ≥ ' + X + ')', a: String(2 * gap), p: { p: p, q: q, gap: gap },
      hint: '두 곡선은 직선 ' + Y + ' = ' + X + ' 에 대하여 대칭이야. 곡선 ' + Y + ' = ' + F_(X) + ' 와 직선 ' + Y + ' = ' + X + ' 사이의 넓이를 구해서 2배 하면 돼.',
      sol: ['두 곡선 ' + Y + ' = ' + F_(X) + ', ' + Y + ' = ' + g + ' 는 직선 ' + Y + ' = ' + X + ' 에 대하여 대칭이므로 구하는 넓이는 곡선 ' + Y + ' = ' + F_(X) + ' 와 직선 ' + Y + ' = ' + X + ' 로 둘러싸인 부분의 넓이의 2배이다.', Ix + ' = ' + ev(fr(1, 2) + X + sup(2), p, q) + ' = ' + fq(tri), '곡선 ' + Y + ' = ' + F_(X) + ' 와 직선 ' + Y + ' = ' + X + ' 로 둘러싸인 부분의 넓이는 ' + intg(p, q, '{' + F_(X) + ' ' + M + ' ' + X + '}') + ' = ' + fq(I) + ' ' + M + ' ' + fq(tri) + ' = ' + gap, '따라서 구하는 넓이는 2 × ' + gap + ' = ' + 2 * gap] };
  });
  add('C6', 'linex', 3, function () {
    var k = ri(1, 2), b = nz(-2, 3), c = ri(-2, 3), side = pick([1, -1]), e = k + 1, Y = v('y'), cur = poly([c + 3 * k * k, b, -3]), line = poly([c, b]), A1 = e * e * e - k * k * k - 3 * k * k, A2 = 4 * k * k * k, dif = poly([3 * k * k, 0, -3]), neg = poly([-3 * k * k, 0, 3]);
    var lo1 = side > 0 ? k : -e, hi1 = side > 0 ? e : -k;
    return { q: '곡선 ' + Y + ' = ' + cur + ' 및 두 직선 ' + Y + ' = ' + line + ', ' + X + ' = ' + sg(side * e) + ' 로 둘러싸인 부분의 넓이는?', a: String(A1 + A2), p: { k: k, side: side },
      hint: '곡선과 직선 ' + Y + ' = ' + line + ' 가 만나는 점부터 구해. 그 점을 지나면 위아래가 바뀌니까 구간을 나눠서 적분해.',
      sol: [cur + ' = ' + line + ' 에서 ' + dif + ' = 0 이므로 곡선과 직선은 ' + X + ' = ' + M + k + ', ' + X + ' = ' + k + ' 에서 만난다.', M + k + ' ≤ ' + X + ' ≤ ' + k + ' 에서는 곡선이 위쪽에 있고 그 넓이는 ' + intg(M + k, k, par(dif)) + ' = ' + ev(poly([0, 3 * k * k, 0, -1]), M + k, k) + ' = ' + A2, sg(lo1) + ' ≤ ' + X + ' ≤ ' + sg(hi1) + ' 에서는 직선이 위쪽에 있고 그 넓이는 ' + intg(sg(lo1), sg(hi1), par(neg)) + ' = ' + ev(poly([0, -3 * k * k, 0, 1]), sg(lo1), sg(hi1)) + ' = ' + A1, '따라서 구하는 넓이는 ' + A2 + ' + ' + A1 + ' = ' + (A1 + A2)] };
  });
  add('C6', 'eqcub', 3, function () {
    var c = pick([2, 4]), A = v('a'), Y = v('y'), cur = X + sup(3) + ' ' + M + ' (' + A + ' + ' + c + ')' + X + sup(2) + ' + ' + c + A + X, c3 = c * c * c, c4 = c3 * c;
    return { q: '곡선 ' + Y + ' = ' + cur + ' 와 ' + X + '축으로 둘러싸인 두 부분의 넓이가 서로 같을 때, 상수 ' + A + ' 의 값은? (단, 0 &lt; ' + A + ' &lt; ' + c + ')', a: String(c / 2), p: { c: c },
      hint: X + '축 위쪽의 넓이와 아래쪽의 넓이가 같으면 처음부터 끝까지 한 번에 적분한 값이 0 이야.',
      sol: [cur + ' = ' + X + '(' + X + ' ' + M + ' ' + A + ')' + lf(c) + ' 이므로 곡선은 ' + X + '축과 ' + X + ' = 0, ' + X + ' = ' + A + ', ' + X + ' = ' + c + ' 에서 만난다.', '0 ≤ ' + X + ' ≤ ' + A + ' 에서는 곡선이 ' + X + '축의 위쪽에, ' + A + ' ≤ ' + X + ' ≤ ' + c + ' 에서는 아래쪽에 있다. 두 넓이가 같으므로 ' + intg(0, c, '{' + cur + '}') + ' = 0',
        ev(fr(1, 4) + X + sup(4) + ' ' + M + ' ' + fr(A + ' + ' + c, 3) + X + sup(3) + ' + ' + fq(Q(c, 2)) + A + X + sup(2), 0, c) + ' = ' + c4 / 4 + ' ' + M + ' ' + fr(c3 + '(' + A + ' + ' + c + ')', 3) + ' + ' + c3 / 2 + A + ' = 0', '양변에 3 을 곱해 정리하면 ' + c3 / 2 + A + ' = ' + c4 / 4 + ' 이므로 ' + A + ' = ' + c / 2] };
  });
  add('C6', 'rettime', 2, function () {
    var c = ri(2, 6), sgn = pick([1, -1]), t = Tt, vs = sgn > 0 ? '3' + t + sup(2) + ' ' + M + ' ' + 2 * c + t : M + '3' + t + sup(2) + ' + ' + 2 * c + t, xs = sgn > 0 ? t + sup(3) + ' ' + M + ' ' + c + t + sup(2) : M + t + sup(3) + ' + ' + c + t + sup(2);
    return { q: '원점을 출발하여 수직선 위를 움직이는 점 P 의 시각 ' + t + ' (' + t + ' ≥ 0) 에서의 속도가 ' + v('v') + '(' + t + ') = ' + vs + ' 일 때, 점 P 가 출발한 뒤 다시 원점으로 돌아오는 시각은?', a: String(c), p: { c: c, sgn: sgn },
      hint: '속도를 0 부터 ' + t + ' 까지 적분하면 시각 ' + t + ' 에서의 위치야. 위치가 다시 0 이 되는 시각을 찾아.',
      sol: ['원점을 출발했으므로 시각 ' + t + ' 에서의 위치는 ' + intg(0, t, par(sgn > 0 ? '3' + v('s') + sup(2) + ' ' + M + ' ' + 2 * c + v('s') : M + '3' + v('s') + sup(2) + ' + ' + 2 * c + v('s')), 'd' + v('s')) + ' = ' + xs, xs + ' = 0 에서 ' + (sgn > 0 ? '' : M) + t + sup(2) + '(' + t + ' ' + M + ' ' + c + ') = 0', t + ' &gt; 0 이므로 ' + t + ' = ' + c] };
  });
  add('C6', 'meet', 3, function () {
    var p = ri(1, 3), q = ri(1, 3), t = Tt, vP = '3' + t + sup(2) + ' ' + M + ' ' + 2 * p + t, vQ = 2 * q + t, xP = t + sup(3) + ' ' + M + ' ' + co(p) + t + sup(2), xQ = co(q) + t + sup(2), T = p + q, vp = v('v') + '<sub>P</sub>(' + t + ')', vq = v('v') + '<sub>Q</sub>(' + t + ')';
    return { q: '원점을 동시에 출발하여 수직선 위를 움직이는 두 점 P, Q 의 시각 ' + t + ' (' + t + ' ≥ 0) 에서의 속도가 각각 ' + vp + ' = ' + vP + ', ' + vq + ' = ' + vQ + ' 일 때, 두 점 P, Q 가 출발한 뒤 다시 만나는 시각은?', a: String(T), p: { p: p, q: q },
      hint: '속도를 적분해서 두 점의 위치를 각각 구해. 다시 만난다는 건 두 위치가 같다는 거야.',
      sol: ['두 점 모두 원점을 출발했으므로 시각 ' + t + ' 에서의 위치는 점 P 가 ' + xP + ', 점 Q 가 ' + xQ, '두 위치가 같을 때 만나므로 ' + xP + ' = ' + xQ + ' 에서 ' + t + sup(3) + ' ' + M + ' ' + T + t + sup(2) + ' = 0, ' + t + sup(2) + '(' + t + ' ' + M + ' ' + T + ') = 0', t + ' &gt; 0 이므로 ' + t + ' = ' + T] };
  });
  add('C6', 'cubic3', 3, function () {
    var k = pick([1, 4]), p = ri(1, 2), Y = v('y'), f = [0, -k * p * p, 0, k], cur = poly(f), half = Q(k * p * p * p * p, 4), val = Q(k * p * p * p * p, 2), F0 = (k === 1 ? fr(1, 4) : '') + X + sup(4) + ' ' + M + ' ' + fq(Q(k * p * p, 2)) + X + sup(2);
    return { q: '곡선 ' + Y + ' = ' + cur + ' 와 ' + X + '축으로 둘러싸인 부분의 넓이는?', a: qs(val), p: { k: k, p: p },
      hint: '인수분해해서 ' + X + '축과 만나는 점 3개를 구해. 가운데 점을 지나면 곡선이 ' + X + '축의 위아래로 바뀌니까 구간을 나눠.',
      sol: [cur + ' = ' + co(k) + X + lf(-p) + lf(p) + ' 이므로 곡선은 ' + X + '축과 ' + X + ' = ' + M + p + ', 0, ' + p + ' 에서 만난다.', M + p + ' ≤ ' + X + ' ≤ 0 에서 ' + Y + ' ≥ 0, 0 ≤ ' + X + ' ≤ ' + p + ' 에서 ' + Y + ' ≤ 0 이다.', intg(M + p, 0, par(cur)) + ' = ' + ev(F0, M + p, 0) + ' = ' + fq(half), '곡선이 원점에 대하여 대칭이므로 ' + X + '축 아래쪽 부분의 넓이도 ' + fq(half) + ' 이다. 따라서 구하는 넓이는 2 × ' + fq(half) + ' = ' + fq(val)] };
  });
  add('C6', 'upthrow', 3, function () {
    var a = pick([20, 30, 40]), t0 = a / 10, T = t0 + ri(1, 2), up = a * a / 20, dn = 5 * (T - t0) * (T - t0), t = Tt, m = '<span class="up">m</span>', vs = a + ' ' + M + ' 10' + t;
    return { q: '지면에서 똑바로 위로 쏘아 올린 물체의 ' + t + '초 후의 속도를 초속 ' + v('v') + '(' + t + ') ' + m + ' 라 하면 ' + v('v') + '(' + t + ') = ' + vs + ' 이다. 쏘아 올린 뒤 ' + T + '초 동안 이 물체가 움직인 거리는 몇 ' + m + ' 인가?', a: String(up + dn), p: { a: a, T: T },
      hint: '속도가 0 이 되는 시각에 물체가 가장 높은 곳에 있어. 그 앞은 올라간 거리, 그 뒤는 내려온 거리니까 따로 구해서 더해.',
      sol: [v('v') + '(' + t + ') = 0 에서 ' + t + ' = ' + t0 + ' 이다. 0 ≤ ' + t + ' ≤ ' + t0 + ' 에서 ' + v('v') + '(' + t + ') ≥ 0, ' + t0 + ' ≤ ' + t + ' ≤ ' + T + ' 에서 ' + v('v') + '(' + t + ') ≤ 0', '올라간 거리는 ' + intg(0, t0, par(vs), 'd' + t) + ' = ' + ev(a + t + ' ' + M + ' 5' + t + sup(2), 0, t0) + ' = ' + up, '내려온 거리는 ' + intg(t0, T, '(10' + t + ' ' + M + ' ' + a + ')', 'd' + t) + ' = ' + ev('5' + t + sup(2) + ' ' + M + ' ' + a + t, t0, T) + ' = ' + dn, '따라서 움직인 거리는 ' + up + ' + ' + dn + ' = ' + (up + dn) + ' (' + m + ')'] };
  });
  // C6
  add('C6', 'disp', 1, function () {
    var a = pick([1, 1, 2, -1]), b = ri(-3, 4), T = ri(1, 3), c = [b, 2 * a], val = a * T * T + b * T, vt = v('v') + '(' + Tt + ')';
    return { q: '수직선 위를 움직이는 점 ' + up('P') + ' 의 시각 ' + Tt + ' (' + Tt + ' ≥ 0) 에서의 속도가 ' + vt + ' = ' + poly(c, Tt) + ' 일 때, 시각 ' + Tt + ' = 0 에서 ' + Tt + ' = ' + T + ' 까지 점 ' + up('P') + ' 의 위치의 변화량은?', a: String(val), p: { c: c, T: T },
      hint: '위치의 변화량은 속도를 그대로 적분한 값이야. 움직인 거리와 달리 절댓값을 씌우지 않아.',
      sol: ['위치의 변화량은 ' + intg(0, T, vt, 'd' + Tt) + ' = ' + ev(poly([0, b, a], Tt), 0, T) + ' = ' + sg(val)] };
  });
  add('C6', 'parab', 3, function () {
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
    var x0 = nz(-3, 5), tw = R() < .5, p = tw ? nz(-2, 2) : 0, q = tw ? 0 : nz(-3, 3), T = ri(1, 2), c = [q, 2 * p, 3], Fc = [0, q, p, 1], D = pv(Fc, T), vt = v('v') + '(' + Tt + ')';
    return { q: '수직선 위를 움직이는 점 ' + up('P') + ' 의 시각 ' + Tt + ' (' + Tt + ' ≥ 0) 에서의 속도가 ' + vt + ' = ' + poly(c, Tt) + ' 이고, 시각 ' + Tt + ' = 0 에서의 위치가 ' + sg(x0) + ' 일 때, 시각 ' + Tt + ' = ' + T + ' 에서의 점 ' + up('P') + ' 의 위치는?', a: String(x0 + D), p: { x0: x0, c: c, T: T },
      hint: '(나중 위치) = (처음 위치) + (속도의 정적분) 이야.',
      sol: ['속도의 정적분은 ' + intg(0, T, vt, 'd' + Tt) + ' = ' + ev(poly(Fc, Tt), 0, T) + ' = ' + sg(D), '처음 위치가 ' + sg(x0) + ' 이므로 구하는 위치는 ' + sg(x0) + ' + ' + pn(D) + ' = ' + sg(x0 + D)] };
  });
  add('C6', 'ret', 3, function () {
    var kind = pick([0, 1]), p = kind ? pick([1, 2]) : ri(1, 4), c = kind ? [0, -6 * p, 3] : [2 * p, -2], xc = kind ? [0, 0, -3 * p, 1] : [0, 2 * p, -1];
    var tb = kind ? 3 * p : 2 * p, tt = kind ? 2 * p : p, far = Math.abs(pv(xc, tt)), vt = v('v') + '(' + Tt + ')';
    return { q: '원점을 출발하여 수직선 위를 움직이는 점 ' + up('P') + ' 의 시각 ' + Tt + ' (' + Tt + ' ≥ 0) 에서의 속도가 ' + vt + ' = ' + poly(c, Tt) + ' 이다. 점 ' + up('P') + ' 가 출발한 뒤 다시 원점으로 돌아올 때까지 움직인 거리는?', a: String(2 * far), p: { c: c },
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
    var t = pick(['Π', 'H', 'Π', 'H']), r = ri(2, 3), n = ri(3, r === 3 ? 5 : 6);
    var val = t === 'Π' ? Math.pow(n, r) : C(n + r - 1, r);
    var how = { 'Π': n + sup(r), H: cnr(n + r - 1, r) + ' = ' + fr(cnr(n + r - 1, r, 'P'), r + '!') }[t];
    return { q: cnr(n, r, t) + ' 의 값은?', a: String(val), p: { t: t, n: n, r: r }, hint: { 'Π': '중복순열은 ' + cnr(v('n'), v('r'), 'Π') + ' = ' + v('n') + sup(v('r')) + ' 이야.', H: '중복조합은 ' + cnr(v('n'), v('r'), 'H') + ' = ' + cnr(v('n') + '+' + v('r') + M + '1', v('r')) + ' 로 바꿔 계산해.' }[t], sol: [cnr(n, r, t) + ' = ' + how + ' = ' + val] };
  });
  add('P1', 'word', 2, function () {
    var w = pick(['AABB', 'AABC', 'NOON', 'AABBC', 'AAABB', 'AAABC', 'LEVEL', 'APPLE', 'BANANA', 'AABCD']);
    var cnt = {}, i; for (i = 0; i < w.length; i++) cnt[w[i]] = (cnt[w[i]] || 0) + 1;
    var den = 1, dens = []; for (var k in cnt) { den *= fact(cnt[k]); if (cnt[k] > 1) dens.push(cnt[k] + '!'); }
    var val = fact(w.length) / den;
    return { q: w.length + '개의 문자 ' + w.split('').map(function (ch) { return up(ch); }).join(', ') + ' 를 모두 일렬로 나열하는 경우의 수는?', a: String(val), p: { w: w },
      hint: '같은 것이 있는 순열이야. 전체를 나열하는 경우의 수를, 같은 문자끼리 자리를 바꾸는 경우의 수로 나눠.', sol: [fr(w.length + '!', dens.join(' × ')) + ' = ' + val] };
  });
  add('P1', 'rep', 2, function () {
    var kind = pick([0, 1]), n, r;
    if (kind === 0) {
      n = ri(2, 4); r = ri(2, 4); if (n === 4 && r === 4) r = 3;
      var ds = [1, 2, 3, 4].slice(0, n).join(', ');
      return { q: '숫자 ' + ds + ' 중에서 중복을 허락하여 ' + r + '개를 택해 일렬로 나열하여 만들 수 있는 ' + ['', '', '두', '세', '네'][r] + ' 자리 자연수의 개수는?', a: String(Math.pow(n, r)), p: { n: n, r: r },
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
    var xyz = X + ', ' + v('y') + ', ' + v('z');
    return { q: '방정식 ' + X + ' + ' + v('y') + ' + ' + v('z') + ' = ' + n + ' 을 만족시키는 ' + ['음이 아닌 정수 ', '자연수 ', '정수 '][kind] + xyz + ' 의 모든 순서쌍 (' + xyz + ') 의 개수는?' + (kind === 2 ? ' (단, ' + X + ' ≥ 1, ' + v('y') + ' ≥ 2, ' + v('z') + ' ≥ 0)' : ''), a: String(val), p: { n: n, kind: kind },
      hint: '중복조합으로 세. 최소 조건이 있으면 그만큼 먼저 나누어 주고 시작해.', sol: [how] };
  });
  add('P2', 'coef', 2, function () {
    var n, a, k, val; do { n = ri(3, 6); a = nz(-2, 3); k = ri(1, n - 1); val = C(n, k) * Math.pow(a, n - k); } while (Math.abs(val) > 90);
    return { q: '(' + poly([a, 1]) + ')' + sup(n) + ' 의 전개식에서 ' + X + (k > 1 ? sup(k) : '') + ' 의 계수는?', a: String(val), p: { n: n, a: a, k: k },
      hint: '(' + X + ' + ' + v('a') + ')' + sup(v('n')) + ' 의 전개식의 일반항은 ' + cnr(v('n'), v('r')) + X + sup(v('r')) + v('a') + sup(v('n') + M + v('r')) + ' 이야.',
      sol: [X + (k > 1 ? sup(k) : '') + ' 의 계수는 ' + cnr(n, k) + '·' + pn(a) + sup(n - k) + ' = ' + C(n, k) + '·' + pn(Math.pow(a, n - k)) + ' = ' + val] };
  });
  add('P2', 'const', 2, function () {
    var n, a, r, val; do { n = pick([4, 4, 6]); a = nz(-2, 3); r = n / 2; val = C(n, r) * Math.pow(a, r); } while (Math.abs(val) > 60);
    return { q: par(X + (a < 0 ? ' ' + M + ' ' : ' + ') + fr(Math.abs(a), X)) + sup(n) + ' 의 전개식에서 상수항은?', a: String(val), p: { n: n, a: a },
      hint: '일반항은 ' + cnr(v('n'), v('r')) + X + sup(v('n') + M + v('r')) + par(fr(v('a'), X)) + sup(v('r')) + ' = ' + cnr(v('n'), v('r')) + v('a') + sup(v('r')) + X + sup(v('n') + M + '2' + v('r')) + ' 이야.',
      sol: ['일반항 ' + cnr(n, v('r')) + pn(a) + sup(v('r')) + X + sup(n + M + '2' + v('r')) + ' 에서 ' + n + ' ' + M + ' 2' + v('r') + ' = 0 이므로 ' + v('r') + ' = ' + r, '상수항은 ' + cnr(n, r) + '·' + pn(a) + sup(r) + ' = ' + val] };
  });
  add('P2', 'sum', 3, function () {
    var n = ri(4, 8), kind = pick([1, 2]), val, q;
    if (kind === 0) { val = Math.pow(2, n); q = cnr(n, 0) + ' + ' + cnr(n, 1) + ' + … + ' + cnr(n, n); }
    else if (kind === 1) { val = Math.pow(2, n - 1); q = [0, 2, 4, 6, 8].filter(function (r) { return r <= n; }).map(function (r) { return cnr(n, r); }).join(' + '); }
    else { n = Math.min(n, 5); val = Math.pow(3, n); q = sig(v('k') + '=0', n, cnr(n, v('k')) + ' × 2' + sup(v('k'))); }
    return { q: q + ' 의 값은?', a: String(val), p: { n: n, kind: kind }, hint: '(1 + x)ⁿ 에 x = 1, −1, 2 등을 넣어 봐.',
      sol: [['(1 + ' + X + ')' + sup(n) + ' 의 전개식에 ' + X + ' = 1 을 대입하면 (1 + 1)' + sup(n) + ' = 2' + sup(n) + ' = ' + val, '(1 + 1)' + sup(n) + ' 과 (1 ' + M + ' 1)' + sup(n) + ' 의 전개식을 더하면 짝수 번째 항만 두 번씩 남으므로 2' + sup(n) + ' ÷ 2 = ' + val, '(1 + ' + X + ')' + sup(n) + ' 의 전개식에 ' + X + ' = 2 를 대입하면 (1 + 2)' + sup(n) + ' = 3' + sup(n) + ' = ' + val][kind]] };
  });
  add('P3', 'dice', 1, function () {
    var s = ri(3, 11), c = 6 - Math.abs(7 - s), val = Q(c, 36);
    return { q: '서로 다른 두 개의 주사위를 동시에 던질 때, 나온 두 눈의 수의 합이 ' + s + ' 일 확률은?', a: qs(val), p: { s: s }, hint: '36가지 중에서 합이 ' + s + ' 인 순서쌍을 세.', sol: ['전체 경우의 수는 6 × 6 = 36', '합이 ' + s + ' 인 순서쌍은 ' + c + '가지', '따라서 구하는 확률은 ' + fr(c, 36) + (val.d === 36 ? '' : ' = ' + fq(val))] };
  });
  add('P3', 'draw', 2, function () {
    var r = ri(2, 4), w = ri(2, 6 - r), val = Q(C(r, 2), C(r + w, 2));
    return { q: '빨간 공 ' + r + '개, 흰 공 ' + w + '개가 들어 있는 주머니에서 임의로 2개의 공을 동시에 꺼낼 때, 꺼낸 2개의 공이 모두 빨간 공일 확률은?', a: qs(val), p: { r: r, w: w },
      hint: '전체 경우는 ' + cnr(r + w, 2) + ', 빨간 공만 뽑는 경우는 ' + cnr(r, 2) + ' 야.', sol: ['전체 경우의 수는 공 ' + (r + w) + '개에서 2개를 꺼내는 ' + cnr(r + w, 2) + ' = ' + C(r + w, 2), '모두 빨간 공인 경우의 수는 빨간 공 ' + r + '개에서 2개를 꺼내는 ' + cnr(r, 2) + ' = ' + C(r, 2), '따라서 구하는 확률은 ' + fr(C(r, 2), C(r + w, 2)) + (val.d === C(r + w, 2) ? '' : ' = ' + fq(val))] };
  });
  add('P3', 'comp', 2, function () {
    var n = ri(2, 5), val = Q(Math.pow(2, n) - 1, Math.pow(2, n));
    return { q: '서로 다른 동전 ' + n + '개를 동시에 던질 때, 적어도 한 개는 앞면이 나올 확률은?', a: qs(val), p: { n: n }, hint: '‘적어도’는 여사건으로. 1 에서 모두 뒷면일 확률을 빼.', sol: ['모두 뒷면이 나올 확률은 ' + par(fr(1, 2)) + sup(n) + ' = ' + fr(1, Math.pow(2, n)), '따라서 구하는 확률은 1 ' + M + ' ' + fr(1, Math.pow(2, n)) + ' = ' + fq(val)] };
  });
  add('P3', 'union', 3, function () {
    var d = pick([6, 8, 10, 12]), a = ri(2, d - 3), b = ri(2, d - 3), ab = ri(1, Math.min(a, b) - 1 || 1);
    if (a + b - ab > d) return G.P3[3].f();
    var u = Q(a + b - ab, d);
    return { q: '두 사건 A, B 에 대하여 P(A) = ' + fq(Q(a, d)) + ', P(B) = ' + fq(Q(b, d)) + ', P(A ∪ B) = ' + fq(u) + ' 일 때, P(A ∩ B) 의 값은?', a: qs(Q(ab, d)), p: { a: a, b: b, ab: ab, d: d },
      hint: 'P(A ∪ B) = P(A) + P(B) − P(A ∩ B).', sol: ['P(A ∩ B) = P(A) + P(B) ' + M + ' P(A ∪ B)', 'P(A ∩ B) = ' + fq(Q(a, d)) + ' + ' + fq(Q(b, d)) + ' ' + M + ' ' + fq(u) + ' = ' + fq(Q(ab, d))] };
  });
  add('P4', 'cond', 1, function () {
    // 두 확률의 분모가 같거나(분자끼리 나누면 된다), 둘 다 분자가 1 인 분수다
    var o, d, a, ab, val; if (R() < .55) { d = pick([3, 5, 5, 7, 7]); a = ri(2, d - 1); ab = ri(1, a - 1); } else { o = pick([[2, 2], [2, 3], [2, 4], [2, 5], [3, 2], [3, 3], [3, 4], [4, 2], [4, 3]]); d = o[0] * o[1]; a = o[1]; ab = 1; } val = Q(ab, a);
    return { q: '두 사건 A, B 에 대하여 P(A) = ' + fq(Q(a, d)) + ', P(A ∩ B) = ' + fq(Q(ab, d)) + ' 일 때, P(B | A) 의 값은?', a: qs(val), p: { a: a, ab: ab, d: d }, hint: 'P(B | A) = ' + fr('P(A ∩ B)', 'P(A)') + ' 야.', sol: ['P(B | A) = ' + fr('P(A ∩ B)', 'P(A)') + ' = ' + fq(Q(ab, d)) + ' ÷ ' + fq(Q(a, d)) + ' = ' + fq(val)] };
  });
  add('P4', 'indep', 3, function () {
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
    return { q: '주머니 ' + up('A') + ' 에는 빨간 공 ' + r1 + '개와 흰 공 ' + w1 + '개, 주머니 ' + up('B') + ' 에는 빨간 공 ' + r2 + '개와 흰 공 ' + w2 + '개가 들어 있다. 한 개의 주사위를 던져서 나온 눈의 수가 ' + (k === 2 ? '짝수이면' : '3 의 배수이면') + ' 주머니 ' + up('A') + ' 에서, ' + (k === 2 ? '홀수이면' : '3 의 배수가 아니면') + ' 주머니 ' + up('B') + ' 에서 임의로 공 1개를 꺼낸다. 꺼낸 공이 빨간 공일 때, 그 공이 주머니 ' + up('A') + ' 에서 나왔을 확률은?', a: qs(val), p: { k: k, r1: r1, w1: w1, r2: r2, w2: w2 },
      hint: '분모는 빨간 공이 나오는 전체 확률, 곧 두 주머니의 경우를 더한 값이야.',
      sol: ['주머니 ' + up('A') + ' 를 고르고 빨간 공이 나올 확률은 ' + fq(pa) + ' × ' + fq(Q(r1, r1 + w1)) + ' = ' + fq(pRA), '주머니 ' + up('B') + ' 를 고르고 빨간 공이 나올 확률은 ' + fq(Q(k - 1, k)) + ' × ' + fq(Q(r2, r2 + w2)) + ' = ' + fq(pRB), '따라서 구하는 확률은 ' + fr(fq(pRA), fq(pRA) + ' + ' + fq(pRB)) + ' = ' + fq(val)] };
  });
  add('P5', 'binom', 1, function () {
    var o = pick([[36, 1, 6], [18, 1, 3], [20, 1, 2], [50, 1, 5], [16, 1, 4], [32, 1, 4], [27, 1, 3], [25, 1, 5], [16, 1, 2], [36, 1, 3]]), n = o[0], p = Q(o[1], o[2]);
    var want = pick(['E', 'V']), val = want === 'E' ? Q(n * p.n, p.d) : Q(n * p.n * (p.d - p.n), p.d * p.d);
    return { q: '확률변수 ' + v('X') + ' 가 이항분포 B(' + n + ', ' + fq(p) + ') 를 따를 때, ' + want + '(' + v('X') + ') 의 값은?', a: qs(val), p: { n: n, p: o, want: want },
      hint: 'E(' + v('X') + ') = ' + v('n') + v('p') + ', V(' + v('X') + ') = ' + v('n') + v('p') + '(1 ' + M + ' ' + v('p') + ') 야.',
      sol: [want === 'E' ? 'E(' + v('X') + ') = ' + n + ' × ' + fq(p) + ' = ' + fq(val) : 'V(' + v('X') + ') = ' + n + ' × ' + fq(p) + ' × ' + fq(Q(p.d - p.n, p.d)) + ' = ' + fq(val)] };
  });
  add('P5', 'lin', 2, function () {
    var E = ri(-3, 6), V = ri(1, 5), a = nz(-3, 4), b = ri(-5, 5), want = pick(['E', 'V']);
    var val = want === 'E' ? a * E + b : a * a * V;
    return { q: '확률변수 ' + v('X') + ' 에 대하여 ' + (want === 'E' ? 'E(' + v('X') + ') = ' + sg(E) : 'V(' + v('X') + ') = ' + V) + ' 일 때, ' + want + '(' + poly([b, a], v('X')) + ') 의 값은?', a: String(val), p: { E: E, V: V, a: a, b: b, want: want },
      hint: 'E(' + v('a') + v('X') + ' + ' + v('b') + ') = ' + v('a') + 'E(' + v('X') + ') + ' + v('b') + ', V(' + v('a') + v('X') + ' + ' + v('b') + ') = ' + v('a') + sup(2) + 'V(' + v('X') + ') 를 써.',
      sol: [want === 'E' ? 'E(' + poly([b, a], v('X')) + ') = ' + sg(a) + ' × ' + pn(E) + (b ? pm(b) : '') + ' = ' + sg(val) : 'V(' + poly([b, a], v('X')) + ') = ' + pn(a) + sup(2) + ' × ' + V + ' = ' + val] };
  });
  add('P5', 'table', 3, function () {
    var w = pick([[1, 2, 3, 4], [1, 1, 2, 4], [4, 3, 2, 1], [1, 4, 3, 2], [3, 2, 2, 1], [1, 2, 2, 3]]), s = w[0] + w[1] + w[2] + w[3];
    var E = Q(w[1] + 2 * w[2] + 3 * w[3], s);
    return { q: '확률변수 ' + v('X') + ' 의 확률분포가 다음 표와 같을 때, E(' + v('X') + ') 의 값은? (단, ' + v('a') + ' 는 상수)', a: qs(E), p: { w: w }, g: ptab([0, 1, 2, 3], w.map(function (x) { return (x === 1 ? '' : x) + 'a'; })),
      hint: '확률의 합이 1 이라는 것에서 ' + v('a') + ' 부터 구해.',
      sol: ['확률의 합이 1 이므로 ' + s + v('a') + ' = 1, ' + v('a') + ' = ' + fr(1, s), 'E(' + v('X') + ') = (0 × ' + w[0] + ' + 1 × ' + w[1] + ' + 2 × ' + w[2] + ' + 3 × ' + w[3] + ')' + v('a') + ' = ' + (w[1] + 2 * w[2] + 3 * w[3]) + ' × ' + fr(1, s) + ' = ' + fq(E)] };
  });
  add('P6', 'mean', 1, function () {
    var m = ri(10, 80), o = pick([[2, 4], [4, 4], [6, 4], [8, 4], [10, 4], [3, 9], [6, 9], [12, 9], [4, 16], [8, 16], [12, 16], [5, 25], [10, 25], [6, 36], [12, 36]]), sd = o[0], n = o[1], want = pick(['E', 'V', 'σ']);
    var val = want === 'E' ? Q(m) : want === 'V' ? Q(sd * sd, n) : Q(sd, Math.sqrt(n));
    return { q: '모평균이 ' + m + ', 모표준편차가 ' + sd + ' 인 모집단에서 크기가 ' + n + ' 인 표본을 임의추출할 때, 표본평균 ' + v('X̄') + ' 의 ' + { E: '평균은', V: '분산은', 'σ': '표준편차는' }[want] + '?', a: qs(val), p: { m: m, sd: sd, n: n, want: want },
      hint: 'E(' + v('X̄') + ') = ' + v('m') + ', V(' + v('X̄') + ') = ' + fr('σ' + sup(2), v('n')) + ', σ(' + v('X̄') + ') = ' + fr('σ', rt(v('n'))) + ' 야.',
      sol: [{ E: 'E(' + v('X̄') + ') = ' + m, V: 'V(' + v('X̄') + ') = ' + fr(sd + sup(2), n) + ' = ' + fq(val), 'σ': 'σ(' + v('X̄') + ') = ' + fr(sd, rt(n)) + ' = ' + fq(val) }[want]] };
  });
  add('P6', 'sym', 2, function () {
    var m = ri(10, 60), d = ri(2, 10), a = m - d, b = m + d;
    return { q: '확률변수 ' + v('X') + ' 가 정규분포 N(' + v('m') + ', 4) 를 따르고 P(' + v('X') + ' ≤ ' + a + ') = P(' + v('X') + ' ≥ ' + b + ') 일 때, ' + v('m') + ' 의 값은?', a: String(m), p: { a: a, b: b },
      hint: '정규분포곡선은 직선 ' + X + ' = ' + v('m') + ' 에 대하여 대칭이야.', sol: ['정규분포곡선은 직선 ' + X + ' = ' + v('m') + ' 에 대하여 대칭이므로 ' + v('m') + ' = ' + fr(a + ' + ' + b, 2) + ' = ' + m] };
  });
  add('P6', 'z', 2, function () {
    var m = ri(40, 70), s = pick([2, 4, 5, 10]), z = pick([1, 2, -1, -2, Q(1, 2), Q(3, 2)]);
    if (typeof z === 'number') z = Q(z);
    var k = m + s * z.n / z.d;
    if (Math.round(k) !== k) return G.P6[2].f();
    return { q: '확률변수 ' + v('X') + ' 가 정규분포 N(' + m + ', ' + s * s + ') 를 따를 때, P(' + v('X') + ' ≤ ' + k + ') = P(' + v('Z') + ' ≤ ' + v('c') + ') 를 만족시키는 상수 ' + v('c') + ' 의 값은? (단, ' + v('Z') + ' 는 표준정규분포를 따르는 확률변수이다.)', a: qs(z), p: { m: m, s: s, k: k },
      hint: v('Z') + ' = ' + fr(v('X') + ' ' + M + ' ' + v('m'), 'σ') + ' 로 표준화해.', sol: [v('c') + ' = ' + fr(k + ' ' + M + ' ' + m, s) + ' = ' + fq(z)] };
  });
  add('P6', 'ci', 3, function () {
    var o = pick([[5, 49, 1.96], [6, 36, 1.96], [10, 100, 1.96], [4, 64, 1.96], [5, 25, 2.58], [10, 100, 2.58], [3, 36, 2.58]]);
    var sd = o[0], n = o[1], z = o[2], len = Math.round(2 * z * sd / Math.sqrt(n) * 1000) / 1000;
    var lq = parse(String(len));
    return { q: '표준편차가 ' + sd + ' 인 정규분포를 따르는 모집단에서 크기가 ' + n + ' 인 표본을 임의추출하여 구한 모평균 ' + v('m') + ' 에 대한 신뢰도 ' + (z === 1.96 ? 95 : 99) + '% 의 신뢰구간이 ' + v('a') + ' ≤ ' + v('m') + ' ≤ ' + v('b') + ' 일 때, ' + v('b') + ' ' + M + ' ' + v('a') + ' 의 값은? (단, P(|' + v('Z') + '| ≤ ' + z + ') = 0.' + (z === 1.96 ? 95 : 99) + ')', a: String(len), p: { sd: sd, n: n, z: z },
      hint: '신뢰구간의 길이는 2 × ' + z + ' × ' + fr('σ', rt(v('n'))) + ' 야.', sol: [v('b') + ' ' + M + ' ' + v('a') + ' 는 신뢰구간의 길이이다.', v('b') + ' ' + M + ' ' + v('a') + ' = 2 × ' + z + ' × ' + fr(sd, rt(n)) + ' = 2 × ' + z + ' × ' + fq(Q(sd, Math.sqrt(n))) + ' = ' + len] };
  });

  // 모비율: √(pq/n) 이 깔끔하게 떨어지는 (p, n) 만 쓴다.
  var PHAT = [[1, 2, 100], [1, 2, 400], [1, 5, 100], [4, 5, 100], [1, 5, 400], [4, 5, 400], [1, 10, 100], [9, 10, 100], [1, 10, 900], [9, 10, 900], [1, 5, 1600], [4, 5, 1600]];
  var PH = v('p\u0302'), QH = v('q\u0302');
  function dec(x) { return String(Math.round(x * 1e6) / 1e6); }
  function phatSd(o) { return Q(Math.round(Math.sqrt(o[0] * (o[1] - o[0]))), o[1] * Math.round(Math.sqrt(o[2]))); }
  add('P6', 'phat', 2, function () {
    var o = pick([[1, 2, 25], [1, 2, 100], [1, 5, 16], [4, 5, 16], [1, 5, 64], [4, 5, 64], [1, 10, 36], [9, 10, 36], [1, 10, 9], [9, 10, 9]]), P = Q(o[0], o[1]), Qq = Q(o[1] - o[0], o[1]), n = o[2], want = pick(['E', 'V', 'σ', 'σ']);
    var V = Q(o[0] * (o[1] - o[0]), o[1] * o[1] * n), sd = phatSd(o), val = want === 'E' ? P : want === 'V' ? V : sd;
    var pq = fq(P) + ' × ' + fq(Qq);
    return { q: '모비율이 ' + fq(P) + ' 인 모집단에서 크기가 ' + n + ' 인 표본을 임의추출할 때, 표본비율 ' + PH + ' 의 ' + { E: '평균은', V: '분산은', 'σ': '표준편차는' }[want] + '?', a: qs(val), p: { pn: o[0], pd: o[1], n: n, want: want },
      hint: 'E(' + PH + ') = ' + v('p') + ', V(' + PH + ') = ' + fr(v('p') + v('q'), v('n')) + ', σ(' + PH + ') = ' + rt(fr(v('p') + v('q'), v('n'))) + ' 야. (단, ' + v('q') + ' = 1 ' + M + ' ' + v('p') + ')',
      sol: want === 'E' ? ['표본비율의 평균은 모비율과 같으므로 E(' + PH + ') = ' + fq(P)] : [v('q') + ' = 1 ' + M + ' ' + fq(P) + ' = ' + fq(Qq), want === 'V' ? 'V(' + PH + ') = ' + fr(pq, n) + ' = ' + fq(V) : 'σ(' + PH + ') = ' + rt(fr(pq, n)) + ' = ' + rt(fq(V)) + ' = ' + fq(sd)] };
  });
  var PCTX = [['어느 고등학교 학생', '자전거로 통학한다고', '이 고등학교 전체 학생 중 자전거로 통학하는 학생의 비율'], ['어느 고등학교 학생', '아침 식사를 한다고', '이 고등학교 전체 학생 중 아침 식사를 하는 학생의 비율'], ['어느 도시의 시민', '대중교통으로 출근한다고', '이 도시 전체 시민 중 대중교통으로 출근하는 시민의 비율'], ['어느 지역의 고등학생', '동아리 활동을 한다고', '이 지역 전체 고등학생 중 동아리 활동을 하는 학생의 비율'], ['어느 도서관의 회원', '전자책을 이용한다고', '이 도서관 전체 회원 중 전자책을 이용하는 회원의 비율']];
  function pest(side) {
    var o = pick(PHAT), n = o[2], k = n * o[0] / o[1], z = pick([1.96, 1.96, 2.58]), c = pick(PCTX), ph = o[0] / o[1], sd = phatSd(o), s = sd.n / sd.d;
    var who = c[0], what = c[1], conf = z === 1.96 ? 95 : 99, val = side === 'len' ? 2 * z * s : side === 'hi' ? ph + z * s : ph - z * s;
    var root = rt(fr(dec(ph) + ' × ' + dec(1 - ph), n));
    return { q: who + ' ' + n + '명을 임의추출하여 조사하였더니 ' + k + '명이 ' + what + ' 답하였다. ' + c[2] + ' ' + v('p') + ' 에 대한 신뢰도 ' + conf + '% 의 신뢰구간이 ' + v('a') + ' ≤ ' + v('p') + ' ≤ ' + v('b') + ' 일 때, ' + (side === 'len' ? v('b') + ' ' + M + ' ' + v('a') : side === 'hi' ? v('b') : v('a')) + ' 의 값은? (단, P(|' + v('Z') + '| ≤ ' + z + ') = 0.' + conf + ')', a: dec(val), p: { k: k, n: n, z: z, side: side },
      hint: '표본비율 ' + PH + ' = ' + fr(k, n) + ' 부터 구해. 신뢰구간은 ' + PH + ' ' + M + ' ' + z + rt(fr(PH + QH, v('n'))) + ' ≤ ' + v('p') + ' ≤ ' + PH + ' + ' + z + rt(fr(PH + QH, v('n'))) + ' 야. (단, ' + QH + ' = 1 ' + M + ' ' + PH + ')',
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
    var m, n, val; do { m = ri(2, 5); n = ri(2, 4); val = C(m + n, n); } while (val > 35);
    return { q: '그림과 같이 직사각형 모양으로 연결된 도로망이 있다. 이 도로망을 따라 ' + up('A') + ' 지점에서 출발하여 ' + up('B') + ' 지점까지 최단 거리로 가는 경우의 수는?', a: String(val), p: { m: m, n: n }, g: { rd: [m, n] },
      hint: '오른쪽 한 칸을 ' + v('a') + ', 위쪽 한 칸을 ' + v('b') + ' 로 쓰면, ' + v('a') + ' 를 ' + m + '개, ' + v('b') + ' 를 ' + n + '개 일렬로 나열하는 것과 같아.',
      sol: ['오른쪽으로 한 칸 가는 것을 ' + v('a') + ', 위쪽으로 한 칸 가는 것을 ' + v('b') + ' 라 하면, ' + v('a') + ' 를 ' + m + '개, ' + v('b') + ' 를 ' + n + '개 일렬로 나열하는 경우의 수와 같다.', '같은 것이 있는 순열이므로 ' + fr((m + n) + '!', m + '! × ' + n + '!') + ' = ' + val] };
  });
  add('P1', 'zero', 2, function () {
    var n, r; do { n = ri(3, 5); r = ri(2, 4); } while ((n - 1) * Math.pow(n, r - 1) > 100);
    var ds = [0, 1, 2, 3, 4].slice(0, n).join(', '), rest = Math.pow(n, r - 1), val = (n - 1) * rest;
    return { q: '숫자 ' + ds + ' 중에서 중복을 허락하여 ' + r + '개를 택해 일렬로 나열하여 만들 수 있는 ' + ['', '', '두', '세', '네'][r] + ' 자리 자연수의 개수는?', a: String(val), p: { n: n, r: r },
      hint: '맨 앞자리에는 0 이 올 수 없어. 맨 앞자리와 나머지 자리를 따로 세.',
      sol: ['맨 앞자리에는 0 을 뺀 ' + (n - 1) + '가지가 올 수 있다.', r === 2 ? '나머지 한 자리에는 ' + n + '가지가 올 수 있다.' : '나머지 ' + (r - 1) + '자리에는 각각 ' + n + '가지씩 올 수 있으므로 ' + cnr(n, r - 1, 'Π') + ' = ' + n + sup(r - 1) + ' = ' + rest, '따라서 구하는 개수는 ' + (n - 1) + ' × ' + rest + ' = ' + val] };
  });
  add('P1', 'fruit', 2, function () {
    var kind = pick([0, 1, 2]), n = ri(4, 8), val = kind === 2 ? C(n - 1, 2) : C(n + 2, 2);
    var q = kind === 0 ? '사과, 배, 감 중에서 중복을 허락하여 ' + n + '개를 택하는 경우의 수는? (단, 같은 종류의 과일끼리는 서로 구별하지 않고, 각 종류의 과일은 ' + n + '개 이상씩 있다.)'
      : kind === 1 ? '같은 종류의 연필 ' + n + '자루를 3명의 학생에게 남김없이 나누어 주는 경우의 수는? (단, 연필을 받지 못하는 학생이 있을 수 있다.)'
      : '같은 종류의 연필 ' + n + '자루를 3명의 학생에게 남김없이 나누어 줄 때, 각 학생이 적어도 한 자루의 연필을 받는 경우의 수는?';
    var sol = kind === 2 ? ['먼저 한 자루씩 나누어 주면 남은 ' + (n - 3) + '자루를 3명에게 나누어 주는 경우와 같다.', '서로 다른 3개에서 중복을 허락하여 ' + (n - 3) + '개를 택하는 경우의 수이므로 ' + cnr(3, n - 3, 'H') + ' = ' + cnr(n - 1, 2) + ' = ' + val]
      : [(kind ? '연필 한 자루마다 받을 학생을 고른다고 보면, ' : '') + '서로 다른 3개에서 중복을 허락하여 ' + n + '개를 택하는 중복조합의 수이다.', cnr(3, n, 'H') + ' = ' + cnr(n + 2, 2) + ' = ' + val];
    return { q: q, a: String(val), p: { kind: kind, n: n }, hint: '순서 없이 중복을 허락해 고르는 중복조합이야. ' + cnr(v('n'), v('r'), 'H') + ' = ' + cnr(v('n') + '+' + v('r') + M + '1', v('r')) + ' 을 써.', sol: sol };
  });
  add('P1', 'order', 3, function () {
    var n = ri(5, 6), k = pick([2, 3]), L = ['A', 'B', 'C', 'D', 'E', 'F'].slice(0, n), val = fact(n) / fact(k), U = function (ch) { return up(ch); };
    var names = L.map(U).join(', '), fixed = L.slice(0, k).map(U).join(', ');
    return { q: n + '개의 문자 ' + names + ' 를 모두 일렬로 나열할 때, ' + (k === 2 ? U('A') + ' 가 ' + U('B') + ' 보다 앞에 오는 경우의 수는?' : U('A') + ', ' + U('B') + ', ' + U('C') + ' 가 이 순서대로 오는 경우의 수는? (단, 서로 이웃하지 않아도 된다.)'), a: String(val), p: { n: n, k: k },
      hint: '순서가 정해진 문자들은 같은 문자로 보고 나열해. 나열한 뒤 그 자리에 정해진 순서대로 넣으면 돼.',
      sol: ['순서가 정해진 ' + fixed + ' 를 모두 같은 문자 ' + U('X') + ' 로 보고 나열한 다음, ' + U('X') + ' 의 자리에 앞에서부터 차례로 ' + fixed + ' 를 넣으면 된다.', U('X') + ' 를 ' + k + '개 포함한 ' + n + '개의 문자를 나열하는 경우의 수는 ' + fr(n + '!', k + '!') + ' = ' + val] };
  });
  add('P1', 'mono', 3, function () {
    var n = ri(4, 6), kind = pick([0, 1]), val = kind ? C(n, 3) : C(n + 2, 3), ys = [1, 2, 3, 4, 5, 6].slice(0, n).join(', '), f = function (k) { return F_(k); };
    return { q: '집합 ' + v('X') + ' = {1, 2, 3} 에서 집합 ' + v('Y') + ' = {' + ys + '} 로의 함수 ' + v('f') + ' 중에서 ' + f(1) + (kind ? ' &lt; ' : ' ≤ ') + f(2) + (kind ? ' &lt; ' : ' ≤ ') + f(3) + ' 을 만족시키는 함수 ' + v('f') + ' 의 개수는?', a: String(val), p: { n: n, kind: kind },
      hint: v('Y') + ' 에서 수 3개를 고르기만 하면 크기 순서대로 ' + f(1) + ', ' + f(2) + ', ' + f(3) + ' 이 정해져. 같은 수를 또 골라도 되는지만 따져.',
      sol: [v('Y') + ' 의 원소 ' + n + '개에서 ' + (kind ? '서로 다른 3개를' : '중복을 허락하여 3개를') + ' 택한 다음, 작은 수부터 차례로 ' + f(1) + ', ' + f(2) + ', ' + f(3) + ' 에 대응시키면 된다.', '따라서 구하는 개수는 ' + (kind ? cnr(n, 3) : cnr(n, 3, 'H') + ' = ' + cnr(n + 2, 3)) + ' = ' + val] };
  });
  add('P1', 'adj', 3, function () {
    var o = pick([[2, 1], [2, 2], [3, 1], [1, 1], [3, 2]]), kb = o[0], kc = o[1], N = 2 + kb + kc, val = fact(1 + kb + kc) / (fact(kb) * fact(kc));
    var arr = ['a', 'a']; for (var i = 0; i < kb; i++) arr.push('b'); for (i = 0; i < kc; i++) arr.push('c');
    var dens = []; if (kb > 1) dens.push(kb + '!'); if (kc > 1) dens.push(kc + '!');
    return { q: N + '개의 문자 ' + arr.map(v).join(', ') + ' 를 모두 일렬로 나열할 때, 2개의 ' + v('a') + ' 가 서로 이웃하는 경우의 수는?', a: String(val), p: { kb: kb, kc: kc },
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
    var a, b, n, k, val; do { a = pick([2, 2, 3]); b = pick([1, -1]); n = ri(3, 5); k = ri(1, n - 1); val = C(n, k) * Math.pow(a, k) * Math.pow(b, n - k); } while (Math.abs(val) > 90);
    var r = v('r'), bp = b === 1 ? '' : pn(b) + sup(n + M + r);
    return { q: '(' + poly([b, a]) + ')' + sup(n) + ' 의 전개식에서 ' + X + (k > 1 ? sup(k) : '') + ' 의 계수는?', a: String(val), p: { a: a, b: b, n: n, k: k },
      hint: '일반항은 ' + cnr(n, r) + '(' + a + X + ')' + sup(r) + bp + ' 야. ' + X + ' 앞의 ' + a + ' 도 ' + r + ' 제곱이 돼.',
      sol: ['전개식의 일반항은 ' + cnr(n, r) + '(' + a + X + ')' + sup(r) + bp, '이것을 정리하면 ' + cnr(n, r) + '·' + a + sup(r) + (b === 1 ? '' : '·' + bp) + X + sup(r), r + ' = ' + k + ' 일 때이므로 구하는 계수는 ' + cnr(n, k) + '·' + a + sup(k) + (b === 1 ? ' = ' + C(n, k) + ' × ' + Math.pow(a, k) : '·' + pn(b) + sup(n - k) + ' = ' + C(n, k) + ' × ' + Math.pow(a, k) + ' × ' + pn(Math.pow(b, n - k))) + ' = ' + sg(val)] };
  });
  add('P2', 'nfind', 2, function () {
    var a = pick([1, 1, 2]), n = ri(4, a === 2 ? 6 : 9), c = C(n, 2) * a * a, N = v('n');
    return { q: '(1 + ' + (a === 1 ? '' : a) + X + ')' + sup(N) + ' 의 전개식에서 ' + X + sup(2) + ' 의 계수가 ' + c + ' 일 때, 자연수 ' + N + ' 의 값은?', a: String(n), p: { a: a, c: c },
      hint: X + sup(2) + ' 의 계수를 ' + N + ' 의 식으로 쓰면 ' + cnr(N, 2) + (a === 1 ? '' : '·' + a + sup(2)) + ' 야. ' + cnr(N, 2) + ' = ' + fr(N + '(' + N + ' ' + M + ' 1)', 2) + ' 로 풀어.',
      sol: [X + sup(2) + ' 의 계수는 ' + cnr(N, 2) + (a === 1 ? '' : '·' + a + sup(2)) + ' = ' + c + (a === 1 ? '' : ' 이므로 ' + cnr(N, 2) + ' = ' + c / (a * a)), fr(N + '(' + N + ' ' + M + ' 1)', 2) + ' = ' + c / (a * a) + ' 에서 ' + N + '(' + N + ' ' + M + ' 1) = ' + 2 * c / (a * a), n * (n - 1) + ' = ' + n + ' × ' + (n - 1) + ' 이므로 ' + N + ' = ' + n] };
  });
  add('P2', 'sum1', 2, function () {
    var n = ri(4, 7), kind = pick([0, 1]), tot = Math.pow(2, n), val = kind ? tot - 2 : tot - 1;
    var last = kind ? n - 1 : n, lst = last <= 6 ? [1, 2, 3, 4, 5, 6].slice(0, last).map(function (r) { return cnr(n, r); }).join(' + ') : cnr(n, 1) + ' + ' + cnr(n, 2) + ' + ' + cnr(n, 3) + ' + … + ' + cnr(n, last);      // 항이 여섯 이하면 줄임표 없이 다 쓴다
    return { q: lst + ' 의 값은?', a: String(val), p: { n: n, kind: kind },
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
    var r = pick([1, 2, 2, 2, 3]), n = r === 3 ? 8 : ri(7, 8), val = C(n + 1, r + 1), nn = v('n'), rr = v('r');      // 7 이나 8 까지 더한다(민우 12-28: 5 까지면 줄임표가 쓸데없다)
    var pas = '<sub>' + nn + M + '1</sub>C<sub>' + rr + M + '1</sub> + <sub>' + nn + M + '1</sub>C<sub>' + rr + '</sub> = ' + cnr(nn, rr);
    return { q: dotted(upto(r, n, function (i) { return cnr(i, r); }), ' + ', 3) + ' 의 값은?', a: String(val), p: { r: r, n: n },
      hint: '맨 앞의 ' + cnr(r, r) + ' 를 ' + cnr(r + 1, r + 1) + ' 로 바꿔 쓰고, ' + pas + ' 로 앞에서부터 두 개씩 합쳐.',
      sol: [cnr(r, r) + ' = ' + cnr(r + 1, r + 1) + ' = 1 이므로 맨 앞의 항을 ' + cnr(r + 1, r + 1) + ' 로 바꿔 쓴다.', '파스칼의 삼각형의 성질 ' + pas + ' 에 의하여 ' + cnr(r + 1, r + 1) + ' + ' + cnr(r + 1, r) + ' = ' + cnr(r + 2, r + 1) + ', 다시 ' + cnr(r + 2, r + 1) + ' + ' + cnr(r + 2, r) + ' = ' + cnr(r + 3, r + 1), '이렇게 끝까지 합치면 ' + cnr(n + 1, r + 1) + jo(r + 1, ' 이', ' 가') + ' 된다.', cnr(n + 1, r + 1) + ' = ' + fr(upto(0, r, function (i) { return n + 1 - i; }).join(' × '), upto(0, r, function (i) { return r + 1 - i; }).join(' × ')) + ' = ' + val] };
  });
  // P3
  add('P3', 'mutex', 1, function () {
    // 분모가 같은 두 확률의 차이거나, 한쪽이 1/2 이라 바로 통분되는 것만 낸다
    var o = R() < .65 ? null : pick([[1, 1, 4], [2, 1, 4], [1, 2, 6], [2, 1, 6], [3, 2, 6], [1, 3, 8], [4, 1, 8], [4, 3, 8]]), d, a, b, u;
    if (o) { a = o[0]; b = o[1]; d = o[2]; } else { d = pick([5, 7, 7]); a = ri(1, d - 2); b = ri(1, d - a - 1); } u = Q(a + b, d);
    return { q: '두 사건 A, B 가 서로 배반사건이고 P(A) = ' + fq(Q(a, d)) + ', P(A ∪ B) = ' + fq(u) + ' 일 때, P(B) 의 값은?', a: qs(Q(b, d)), p: { a: a, b: b, d: d },
      hint: '배반사건은 동시에 일어나지 않으니까 P(A ∪ B) = P(A) + P(B) 야.',
      sol: ['배반사건이면 P(A ∩ B) = 0 이므로 P(A ∪ B) = P(A) + P(B)', '따라서 P(B) = ' + fq(u) + ' ' + M + ' ' + fq(Q(a, d)) + ' = ' + fq(Q(b, d))] };
  });
  add('P3', 'mult', 2, function () {
    var o = pick([[10, 2, 5], [12, 2, 3], [12, 3, 4], [12, 4, 6], [15, 3, 5], [20, 2, 5], [20, 4, 5], [20, 4, 10], [30, 2, 3], [30, 2, 5], [30, 3, 5], [30, 5, 6]]), N = o[0], k1 = o[1], k2 = o[2], L = k1 * k2 / gcd(k1, k2);
    var c1 = Math.floor(N / k1), c2 = Math.floor(N / k2), c12 = Math.floor(N / L), val = Q(c1 + c2 - c12, N);
    return { q: '1 부터 ' + N + ' 까지의 자연수가 하나씩 적힌 ' + N + '장의 카드 중에서 임의로 한 장을 뽑을 때, 카드에 적힌 수가 ' + k1 + ' 의 배수 또는 ' + k2 + ' 의 배수일 확률은?', a: qs(val), p: { N: N, k1: k1, k2: k2 },
      hint: '두 배수를 따로 세어 더하고, 두 번 센 것(둘 다의 배수)을 한 번 빼.',
      sol: [k1 + ' 의 배수는 ' + c1 + '개, ' + k2 + ' 의 배수는 ' + c2 + '개이고, 둘 다의 배수인 ' + L + ' 의 배수는 ' + c12 + '개이다.', '따라서 구하는 확률은 ' + fr(c1, N) + ' + ' + fr(c2, N) + ' ' + M + ' ' + fr(c12, N) + ' = ' + fr(c1 + c2 - c12, N) + (val.d === N ? '' : ' = ' + fq(val))] };
  });
  add('P3', 'nbr', 2, function () {
    var n = ri(3, 5), kind = pick([0, 1, 2]), A = up('A'), Bq = up('B');
    var near = Q(2, n), val = kind === 0 ? near : kind === 1 ? Q(2, n * (n - 1)) : qsub(Q(1), near);
    var ask = kind === 0 ? A + ' 와 ' + Bq + ' 가 서로 이웃할 확률은?' : kind === 1 ? A + ' 와 ' + Bq + ' 가 양 끝에 설 확률은?' : A + ' 와 ' + Bq + ' 가 서로 이웃하지 않을 확률은?';
    /* 계승은 다 곱하지 않고 약분한다: n! = n × (n − 1)! */
    var s1 = '전체 경우의 수는 ' + n + '!', nearP = fr((n - 1) + '! × 2', n + '!') + ' = ' + fr('2', String(n));
    var s2 = A + ' 와 ' + Bq + ' 를 한 사람으로 보고 세우는 경우는 ' + (n - 1) + '! 가지이고, 둘이 자리를 바꾸는 경우가 2가지이므로 이웃하는 경우의 수는 ' + (n - 1) + '! × 2', s3 = n + '! = ' + n + ' × ' + (n - 1) + '! 이므로 ';
    var sol = kind === 1 ? [s1 + ' = ' + fact(n), '양 끝에 ' + A + ' 와 ' + Bq + ' 가 서는 경우는 2가지, ' + (n === 3 ? '나머지 1명이 가운데에 서는 경우는 1가지이다.' : '나머지 ' + (n - 2) + '명이 가운데에 서는 경우는 ' + (n - 2) + '! = ' + fact(n - 2) + '가지이다.'), '따라서 구하는 확률은 ' + fr('2 × ' + fact(n - 2), fact(n)) + ' = ' + fq(val)]
      : kind === 0 ? [s1, s2, s3 + '구하는 확률은 ' + nearP + (near.d === n ? '' : ' = ' + fq(near))]
      : [s1, s2, s3 + '이웃할 확률은 ' + nearP + (near.d === n ? '' : ' = ' + fq(near)), '따라서 구하는 확률은 1 ' + M + ' ' + fq(near) + ' = ' + fq(val)];
    return { q: A + ', ' + Bq + ' 를 포함한 ' + n + '명이 임의로 일렬로 설 때, ' + ask, a: qs(val), p: { n: n, kind: kind },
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
    var a, x, val; do { a = pick([Q(1, 2), Q(1, 3), Q(2, 3), Q(3, 4), Q(2, 5), Q(3, 5)]); x = pick([Q(1, 2), Q(1, 3), Q(1, 4), Q(2, 3), Q(3, 4)]); } while (a.n > 1 && x.n > 1); val = qmul(a, x);      // 둘 가운데 하나는 분자가 1
    return { q: '두 사건 A, B 에 대하여 P(A) = ' + fq(a) + ', P(B | A) = ' + fq(x) + ' 일 때, P(A ∩ B) 의 값은?', a: qs(val), p: { a: a, x: x },
      hint: '조건부확률의 정의를 곱셈 꼴로 바꾸면 P(A ∩ B) = P(A)P(B | A) 야.',
      sol: ['확률의 곱셈정리에 의하여 P(A ∩ B) = P(A)P(B | A)', '따라서 P(A ∩ B) = ' + fq(a) + ' × ' + fq(x) + ' = ' + fq(val)] };
  });
  add('P4', 'tbl', 2, function () {
    var ma = ri(3, 10), mb = ri(3, 10), fa = ri(3, 10), fb = ri(3, 10), cx = pick([['안경을 쓴 학생', '안경을 쓰는지', '안경을 씀', '안경을|쓰지 않음'], ['자전거로 통학하는 학생', '자전거로 통학하는지', '자전거로|통학함', '자전거로|통학하지 않음'], ['동아리에 가입한 학생', '동아리에 가입하였는지', '가입함', '가입하지 않음'], ['급식을 신청한 학생', '급식을 신청하였는지', '신청함', '신청하지 않음']]), ctx = cx[0], kind = pick([0, 1]);
    var Mn = ma + mb, Fn = fa + fb, val = kind ? Q(ma, Mn) : Q(fa, ma + fa);
    return { q: '다음 표는 어느 반 학생 ' + (Mn + Fn) + '명을 대상으로 ' + cx[1] + ' 조사한 것이다. 이 반 학생 중에서 임의로 택한 한 명이 ' + (kind ? '남학생일 때, 이 학생이 ' + ctx + '일 확률은?' : ctx + '일 때, 이 학생이 여학생일 확률은?'), a: qs(val), p: { ma: ma, mb: mb, fa: fa, fb: fb, kind: kind },
      g: { un: '(단위: 명)', tb: [['', cx[2], cx[3], '합계'], ['남학생', String(ma), String(mb), String(Mn)], ['여학생', String(fa), String(fb), String(Fn)], ['합계', String(ma + fa), String(mb + fb), String(Mn + Fn)]] },
      hint: '‘~일 때’로 주어진 조건에 맞는 학생만 전체로 보고, 그 안에서 세.',
      sol: kind ? ['남학생은 모두 ' + Mn + '명이고, 그중 ' + ctx + '은 ' + ma + '명이다.', '따라서 구하는 확률은 ' + fr(ma, Mn) + (val.d === Mn ? '' : ' = ' + fq(val))] : [ctx + '은 모두 ' + ma + ' + ' + fa + ' = ' + (ma + fa) + '명이고, 그중 여학생은 ' + fa + '명이다.', '따라서 구하는 확률은 ' + fr(fa, ma + fa) + (val.d === ma + fa ? '' : ' = ' + fq(val))] };
  });
  add('P4', 'seq', 2, function () {
    var r = ri(2, 4), w = ri(2, 6 - r), n = r + w, kind = pick([0, 1]), p1 = Q(r, n), p2 = kind ? Q(w, n - 1) : Q(r - 1, n - 1), val = qmul(p1, p2);
    return { q: '빨간 공 ' + r + '개, 흰 공 ' + w + '개가 들어 있는 주머니에서 임의로 공을 한 개씩 두 번 꺼낼 때, ' + (kind ? '첫 번째에는 빨간 공이, 두 번째에는 흰 공이 나올 확률은?' : '두 번 모두 빨간 공이 나올 확률은?') + ' (단, 꺼낸 공은 다시 넣지 않는다.)', a: qs(val), p: { r: r, w: w, kind: kind },
      hint: '첫 번째 공을 꺼내고 나면 주머니 속 공의 개수가 달라져. 두 번째 확률은 그 상태에서 구해.',
      sol: ['첫 번째에 빨간 공이 나올 확률은 ' + fr(r, n) + (p1.d === n ? '' : ' = ' + fq(p1)), '이때 주머니에는 빨간 공 ' + (r - 1) + '개, 흰 공 ' + w + '개가 남으므로 두 번째에 ' + (kind ? '흰' : '빨간') + ' 공이 나올 확률은 ' + fr(kind ? w : r - 1, n - 1) + (p2.d === n - 1 ? '' : ' = ' + fq(p2)), '확률의 곱셈정리에 의하여 구하는 확률은 ' + fq(p1) + ' × ' + fq(p2) + ' = ' + fq(val)] };
  });
  add('P4', 'dice', 2, function () {
    var E = [['짝수', [2, 4, 6]], ['홀수', [1, 3, 5]], ['소수', [2, 3, 5]], ['3 의 배수', [3, 6]], ['4 이상', [4, 5, 6]], ['6 의 약수', [1, 2, 3, 6]], ['3 이하', [1, 2, 3]]], A, Bv, both;
    do { A = pick(E); Bv = pick(E); both = A[1].filter(function (x) { return Bv[1].indexOf(x) >= 0; }); } while (A === Bv || !both.length || both.length === A[1].length);
    var val = Q(both.length, A[1].length);
    return { q: '한 개의 주사위를 던져서 나온 눈의 수가 ' + A[0] + '일 때, 그 눈의 수가 ' + Bv[0] + '일 확률은?', a: qs(val), p: { A: A[1], B: Bv[1] },
      hint: '나온 눈이 ' + A[0] + '인 경우만 전체로 보고, 그 안에서 ' + Bv[0] + '인 것을 세.',
      sol: ['눈의 수가 ' + A[0] + '인 경우는 ' + A[1].join(', ') + ' 의 ' + A[1].length + '가지이다.', '이 가운데 ' + Bv[0] + '인 것은 ' + both.join(', ') + ' 의 ' + both.length + '가지이다.', '따라서 구하는 확률은 ' + fr(both.length, A[1].length) + (val.d === A[1].length ? '' : ' = ' + fq(val))] };
  });
  add('P4', 'indep2', 2, function () {
    var a = pick([Q(1, 2), Q(1, 3), Q(2, 3), Q(1, 4), Q(3, 4)]), b = pick([Q(1, 2), Q(1, 3), Q(2, 3), Q(3, 4)]), kind = pick([0, 0, 1]), na = qsub(Q(1), a), nb = qsub(Q(1), b);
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
  /* 확률분포를 나타낸 표: 윗줄은 확률변수의 값, 아랫줄은 그 확률. ps 의 칸은 글('a', '2a') 이거나 분수 Q */
  function ptab(xs, ps) { return { tb: [['X'].concat(xs.map(sg), '합계'), ['P(X = x)'].concat(ps.map(function (r) { return typeof r === 'string' ? r : r.d === 1 ? String(r.n) : r.n + '/' + r.d; }), '1')] }; }
  function dist3(want) {
    var w = pick([[1, 2, 1], [1, 1, 2], [2, 1, 1], [1, 2, 3], [3, 2, 1], [1, 3, 2], [2, 3, 1], [1, 4, 1], [2, 1, 3], [1, 1, 1], [3, 1, 4]]), s = w[0] + w[1] + w[2], x0 = pick([0, 1, 1, 2]), st = want === 'E' ? pick([1, 2]) : 1;
    var xs = [x0, x0 + st, x0 + 2 * st], ps = w.map(function (k) { return Q(k, s); }), Xv = v('X');
    var E = Q(xs[0] * w[0] + xs[1] * w[1] + xs[2] * w[2], s), E2 = Q(xs[0] * xs[0] * w[0] + xs[1] * xs[1] * w[1] + xs[2] * xs[2] * w[2], s), V = qsub(E2, qmul(E, E));
    var terms = function (f) { return xs.map(function (x, i) { return f(x) + ' × ' + fq(ps[i]); }).join(' + '); };
    var sol = ['E(' + Xv + ') = ' + terms(String) + ' = ' + fq(E)];
    if (want === 'V') sol.push('E(' + Xv + sup(2) + ') = ' + terms(function (x) { return x + sup(2); }) + ' = ' + fq(E2), '따라서 V(' + Xv + ') = ' + fq(E2) + ' ' + M + ' ' + (E.d === 1 && E.n >= 0 ? E.n : par(fq(E))) + sup(2) + ' = ' + fq(V));
    return { q: '확률변수 ' + Xv + ' 의 확률분포가 다음 표와 같을 때, ' + want + '(' + Xv + ') 의 값은?', a: qs(want === 'E' ? E : V), p: { xs: xs, w: w, want: want }, g: ptab(xs, ps),
      hint: want === 'E' ? '기댓값은 (값) × (확률) 을 모두 더한 것이야.' : 'E(' + Xv + ') 와 E(' + Xv + sup(2) + ') 를 구한 다음 V(' + Xv + ') = E(' + Xv + sup(2) + ') ' + M + ' {E(' + Xv + ')}' + sup(2) + ' 을 써.', sol: sol };
  }
  add('P5', 'ex', 3, function () { return dist3('E'); });
  add('P5', 'var', 3, function () { return dist3('V'); });
  add('P5', 'bnp', 2, function () {
    var o = pick([[36, 1, 6], [18, 1, 3], [20, 1, 2], [50, 1, 5], [32, 1, 4], [36, 1, 3], [16, 1, 4], [27, 1, 3], [48, 1, 4], [25, 1, 5], [16, 1, 2], [27, 2, 3], [16, 3, 4], [50, 2, 5]]), n = o[0], p = Q(o[1], o[2]), q = Q(o[2] - o[1], o[2]);
    var E = Q(n * o[1], o[2]), V = qmul(E, q), Xv = v('X'), N = v('n'), Pp = v('p');
    return { q: '확률변수 ' + Xv + ' 가 이항분포 B(' + N + ', ' + Pp + ') 를 따르고 E(' + Xv + ') = ' + fq(E) + ', V(' + Xv + ') = ' + fq(V) + ' 일 때, ' + N + ' 의 값은?', a: String(n), p: { E: E, V: V },
      hint: 'V(' + Xv + ') 를 E(' + Xv + ') 로 나누면 1 ' + M + ' ' + Pp + ' 가 나와.',
      sol: ['E(' + Xv + ') = ' + N + Pp + ' = ' + fq(E) + ', V(' + Xv + ') = ' + N + Pp + '(1 ' + M + ' ' + Pp + ') = ' + fq(V), '두 식에서 1 ' + M + ' ' + Pp + ' = ' + fq(V) + ' ÷ ' + fq(E) + ' = ' + fq(q) + ' 이므로 ' + Pp + ' = ' + fq(p), N + ' × ' + fq(p) + ' = ' + fq(E) + ' 에서 ' + N + ' = ' + n] };
  });
  add('P5', 'bpk', 2, function () {
    var kind = pick([0, 0, 1]), n = kind ? 3 : ri(3, 5), k = ri(1, n - 1), p = kind ? Q(1, 3) : Q(1, 2), q = qsub(Q(1), p), Xv = v('X'), r = v('r');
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
    var lines = []; if (why) lines.push('표준정규분포곡선은 직선 ' + v('z') + ' = 0 에 대하여 대칭이므로 ' + why);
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
      hint: v('Z') + ' = ' + fr(Xv + ' ' + M + ' ' + v('m'), 'σ') + ' 로 표준화해. 표준정규분포곡선은 직선 ' + v('z') + ' = 0 에 대하여 대칭이고, 한쪽 넓이가 0.5 야.',
      sol: [v('Z') + ' = ' + fr(Xv + ' ' + M + ' ' + m, s) + ' 로 표준화하면 ' + xe + ' = ' + zp.ev].concat(zp.lines) };
  });
  add('P5', 'binnorm', 3, function () {
    var o = pick([[100, 1, 2, 50, 5], [400, 1, 2, 200, 10], [100, 1, 5, 20, 4], [400, 1, 5, 80, 8], [64, 1, 2, 32, 4], [72, 1, 3, 24, 4], [150, 2, 5, 60, 6], [48, 1, 4, 12, 3], [192, 1, 4, 48, 6]]);
    var n = o[0], p = Q(o[1], o[2]), q = Q(o[2] - o[1], o[2]), m = o[3], s = o[4], zc = { kind: pick(['ge', 'le']), z1: pick([1, 2, -1, -2]) }, zp = zprob(zc.kind, zc.z1), Xv = v('X'), xe = xev(Xv, zc, m, s);
    return { q: '확률변수 ' + Xv + ' 가 이항분포 B(' + n + ', ' + fq(p) + ') 를 따를 때, ' + xe + ' 의 값을 정규분포를 이용하여 구하면? ' + ZNOTE, a: zp.val, p: { n: n, pn: o[1], pd: o[2], zc: zc },
      hint: v('n') + ' 이 충분히 크면 이항분포 B(' + v('n') + ', ' + v('p') + ') 는 정규분포 N(' + v('n') + v('p') + ', ' + v('n') + v('p') + v('q') + ') 에 가까워져. (단, ' + v('q') + ' = 1 ' + M + ' ' + v('p') + ')',
      sol: ['E(' + Xv + ') = ' + n + ' × ' + fq(p) + ' = ' + m, 'V(' + Xv + ') = ' + n + ' × ' + fq(p) + ' × ' + fq(q) + ' = ' + s * s, n + ' 은 충분히 큰 수이므로 ' + Xv + ' 는 근사적으로 정규분포 N(' + m + ', ' + s + sup(2) + ') 을 따른다.', v('Z') + ' = ' + fr(Xv + ' ' + M + ' ' + m, s) + ' 로 표준화하면 ' + xe + ' = ' + zp.ev].concat(zp.lines) };
  });
  // P6
  add('P6', 'nfind', 2, function () {
    var o = pick([[12, 2], [12, 3], [12, 4], [10, 2], [10, 5], [20, 4], [20, 5], [8, 2], [8, 4], [6, 3], [6, 2], [15, 3], [15, 5]]), sd = o[0], rn = o[1], s = sd / rn, N = v('n'), Xb = v('X̄');
    return { q: '모표준편차가 ' + sd + ' 인 모집단에서 크기가 ' + N + ' 인 표본을 임의추출하여 구한 표본평균을 ' + Xb + ' 라 하자. σ(' + Xb + ') = ' + s + ' 일 때, ' + N + ' 의 값은?', a: String(rn * rn), p: { sd: sd, s: s },
      hint: 'σ(' + Xb + ') = ' + fr('σ', rt(N)) + ' 야.',
      sol: ['σ(' + Xb + ') = ' + fr('σ', rt(N)) + ' 이므로 ' + fr(sd, rt(N)) + ' = ' + s, rt(N) + ' = ' + rn + ' 이므로 ' + N + ' = ' + rn * rn] };
  });
  add('P6', 'xbarp', 3, function () {
    var o = pick([[10, 25, 2], [12, 36, 2], [8, 16, 2], [20, 100, 2], [15, 25, 3], [6, 9, 2], [10, 100, 1], [12, 16, 3], [20, 16, 5], [8, 64, 1], [16, 64, 2]]), sd = o[0], n = o[1], se = o[2], m = ri(8, 16) * 5;
    var zc = zcase(), zp = zprob(zc.kind, zc.z1, zc.z2), Xb = v('X̄'), xe = xev(Xb, zc, m, se);
    return { q: '정규분포 N(' + m + ', ' + sd + sup(2) + ') 을 따르는 모집단에서 크기가 ' + n + ' 인 표본을 임의추출할 때, 표본평균 ' + Xb + ' 에 대하여 ' + xe + ' 의 값은? ' + ZNOTE, a: zp.val, p: { m: m, sd: sd, n: n, zc: zc },
      hint: '표본평균 ' + Xb + ' 는 평균이 ' + v('m') + ', 표준편차가 ' + fr('σ', rt(v('n'))) + ' 인 정규분포를 따라. 이 표준편차로 표준화해.',
      sol: ['표본평균 ' + Xb + ' 는 평균이 ' + m + ', 표준편차가 ' + fr(sd, rt(n)) + ' = ' + se + ' 인 정규분포를 따른다.', v('Z') + ' = ' + (se === 1 ? Xb + ' ' + M + ' ' + m : fr(Xb + ' ' + M + ' ' + m, se)) + ' 로 표준화하면 ' + xe + ' = ' + zp.ev].concat(zp.lines) };
  });
  add('P6', 'cib', 3, function () {
    var o = pick([[5, 100, 1.96], [10, 100, 1.96], [5, 25, 1.96], [10, 25, 1.96], [4, 64, 1.96], [8, 64, 1.96], [20, 100, 1.96], [5, 100, 2.58], [10, 100, 2.58], [5, 25, 2.58]]);
    var sd = o[0], n = o[1], z = o[2], xb = ri(30, 90), rn = Math.round(Math.sqrt(n)), half = z * sd / rn, side = pick(['hi', 'lo']), conf = z === 1.96 ? 95 : 99, val = side === 'hi' ? xb + half : xb - half, mm = v('m');
    return { q: '표준편차가 ' + sd + ' 인 정규분포를 따르는 모집단에서 크기가 ' + n + ' 인 표본을 임의추출하여 구한 표본평균이 ' + xb + ' 이다. 모평균 ' + mm + ' 에 대한 신뢰도 ' + conf + '% 의 신뢰구간이 ' + v('a') + ' ≤ ' + mm + ' ≤ ' + v('b') + ' 일 때, ' + (side === 'hi' ? v('b') : v('a')) + ' 의 값은? (단, P(|' + v('Z') + '| ≤ ' + z + ') = 0.' + conf + ')', a: dec(val), p: { sd: sd, n: n, z: z, xb: xb, side: side },
      hint: z + ' × ' + fr('σ', rt(v('n'))) + ' 을 먼저 계산해. 표본평균에서 이 값을 빼면 아래 끝, 더하면 위 끝이야.',
      sol: [z + ' × ' + fr('σ', rt(v('n'))) + ' = ' + z + ' × ' + fr(sd, rt(n)) + ' = ' + z + ' × ' + fq(Q(sd, rn)) + ' = ' + dec(half), '신뢰구간은 ' + xb + ' ' + M + ' ' + dec(half) + ' ≤ ' + mm + ' ≤ ' + xb + ' + ' + dec(half), '따라서 ' + (side === 'hi' ? v('b') : v('a')) + ' = ' + dec(val)] };
  });
  add('P6', 'nsize', 3, function () {
    var o = pick([[5, 1.96, 10], [10, 3.92, 10], [2, 0.98, 8], [3, 1.96, 6], [5, 0.98, 20], [4, 1.96, 8], [10, 1.96, 20], [6, 1.96, 12], [1, 0.49, 8]]), sd = o[0], L = o[1], rn = o[2], N = v('n');
    return { q: '표준편차가 ' + sd + ' 인 정규분포를 따르는 모집단에서 크기가 ' + N + ' 인 표본을 임의추출하여 모평균을 신뢰도 95% 로 추정할 때, 신뢰구간의 길이가 ' + L + ' 이하가 되도록 하는 자연수 ' + N + ' 의 최솟값은? (단, P(|' + v('Z') + '| ≤ 1.96) = 0.95)', a: String(rn * rn), p: { sd: sd, L: L },
      hint: '신뢰구간의 길이는 2 × 1.96 × ' + fr('σ', rt(N)) + ' 야. 이것이 ' + L + ' 이하라는 부등식을 ' + rt(N) + ' 에 대하여 풀어.',
      sol: ['신뢰구간의 길이는 2 × 1.96 × ' + fr(sd, rt(N)) + ' = ' + fr(dec(3.92 * sd), rt(N)), fr(dec(3.92 * sd), rt(N)) + ' ≤ ' + L + ' 에서 ' + rt(N) + ' ≥ ' + dec(3.92 * sd) + ' ÷ ' + L + ' = ' + rn, '따라서 ' + N + ' ≥ ' + rn * rn + ' 이므로 ' + N + ' 의 최솟값은 ' + rn * rn] };
  });

  /* ── 교과서 중단원 마무리 · 대단원 평가 유형: 확률과 통계 여섯 단원 (2027-01-01, tools/fit_gens_p.js) ── */
  function pwn_(b, e) { return Math.pow(b, e); }
  add('P1', 'incl', 3, function () {
    var o = pick([[3, 3], [3, 4], [3, 5], [4, 3], [4, 4]]), k = o[0], n = o[1], ab = pick(k === 3 ? [[1, 2], [1, 3], [2, 3]] : [[1, 2], [2, 3], [3, 4], [1, 4]]), a = ab[0], b = ab[1];
    var T = pwn_(k, n), U = pwn_(k - 1, n), W = pwn_(k - 2, n), val = T - 2 * U + W;
    return { q: k + '개의 숫자 ' + upto(1, k).join(', ') + ' 중에서 중복을 허용하여 ' + n + '개를 택해 일렬로 나열하여 만든 ' + ['', '', '', '세', '네', '다섯'][n] + ' 자리 자연수 중에서 숫자 ' + a + ', ' + b + ' 둘 다 들어 있는 자연수의 개수는?', a: String(val), p: { k: k, n: n, a: a, b: b },
      hint: '전체에서 ' + a + ' 없이 만든 수와 ' + b + ' 없이 만든 수를 빼. 둘 다 없이 만든 수는 두 번 뺐으니 한 번 더해.',
      sol: ['만들 수 있는 자연수는 모두 ' + cnr(k, n, 'Π') + ' = ' + pw(k, n) + ' = ' + T + '개', '숫자 ' + a + ' 없이 만든 수는 나머지 ' + (k - 1) + '개의 숫자로 만들므로 ' + pw(k - 1, n) + ' = ' + U + '개이고, 숫자 ' + b + ' 없이 만든 수도 ' + U + '개이다.',
        '두 숫자 ' + a + ', ' + b + ' 둘 다 없이 만든 수는 ' + (k - 2 === 1 ? '1개' : pw(k - 2, n) + ' = ' + W + '개') + '이고, 이 수는 위에서 두 번 세었다.', '따라서 구하는 개수는 ' + T + ' ' + M + ' 2 × ' + U + ' + ' + W + ' = ' + val] };
  });
  add('P1', 'two', 3, function () {
    var o = pick([[3, 4, 2], [3, 5, 2], [3, 3, 2], [3, 4, 3], [4, 3, 2], [3, 5, 3]]), n = o[0], a = o[1], b = o[2], A = C(n + a - 1, a), B = C(n + b - 1, b);
    return { q: '같은 종류의 연필 ' + a + '자루와 같은 종류의 볼펜 ' + b + '자루를 ' + n + '명의 학생에게 남김없이 나누어 주는 경우의 수는? (단, 아무것도 받지 못하는 학생이 있을 수 있다.)', a: String(A * B), p: { n: n, a: a, b: b },
      hint: '연필을 나누어 주는 경우의 수와 볼펜을 나누어 주는 경우의 수를 따로 구해서 곱해.',
      sol: ['연필 ' + a + '자루를 ' + n + '명에게 나누어 주는 경우의 수는 ' + cnr(n, a, 'H') + ' = ' + cnr(n + a - 1, a) + ' = ' + A, '볼펜 ' + b + '자루를 ' + n + '명에게 나누어 주는 경우의 수는 ' + cnr(n, b, 'H') + ' = ' + cnr(n + b - 1, b) + ' = ' + B, '연필을 나누어 주는 각 경우마다 볼펜을 나누어 주는 경우가 ' + B + '가지씩 있으므로 ' + A + ' × ' + B + ' = ' + A * B] };
  });
  add('P1', 'oddeq', 3, function () {
    var odd = R() < .6, N = odd ? pick([9, 11, 13, 15]) : pick([10, 12, 14, 16]), r = odd ? (N - 3) / 2 : (N - 6) / 2, val = C(r + 2, 2), Y = v('y'), Z = v('z'), a = v('a'), b = v('b'), c = v('c'), xyz = X + ', ' + Y + ', ' + Z;
    return { q: '방정식 ' + X + ' + ' + Y + ' + ' + Z + ' = ' + N + ' 을 만족시키는 ' + (odd ? '홀수' : '짝수') + '인 자연수 ' + xyz + ' 의 모든 순서쌍 (' + xyz + ') 의 개수는?', a: String(val), p: { N: N, odd: odd ? 1 : 0 },
      hint: (odd ? X + ' = 2' + a + ' + 1' : X + ' = 2' + a + ' + 2') + ' 처럼 음이 아닌 정수 ' + a + ' 로 바꿔 놓아. 그러면 중복조합으로 셀 수 있어.',
      sol: [odd ? X + ' = 2' + a + ' + 1, ' + Y + ' = 2' + b + ' + 1, ' + Z + ' = 2' + c + ' + 1 (' + a + ', ' + b + ', ' + c + ' 는 음이 아닌 정수) 로 놓는다.' : X + ' = 2' + a + ' + 2, ' + Y + ' = 2' + b + ' + 2, ' + Z + ' = 2' + c + ' + 2 (' + a + ', ' + b + ', ' + c + ' 는 음이 아닌 정수) 로 놓는다.',
        '2' + par(a + ' + ' + b + ' + ' + c) + ' + ' + (odd ? 3 : 6) + ' = ' + N + ' 에서 ' + a + ' + ' + b + ' + ' + c + ' = ' + r, '음이 아닌 정수 ' + a + ', ' + b + ', ' + c + ' 의 순서쌍의 개수는 ' + cnr(3, r, 'H') + ' = ' + cnr(r + 2, r) + ' = ' + val] };
  });
  add('P1', 'signal', 3, function () {
    var o = pick([[2, 3], [2, 4], [2, 5], [3, 2], [3, 3]]), m = o[0], k = o[1], parts = upto(1, k, function (j) { return pwn_(m, j); }), val = parts.reduce(function (x, y) { return x + y; }, 0);
    var q = m === 2 ? '짧은 소리와 긴 소리를 합하여 1번 이상 ' + k + '번 이하로 차례로 내어 만들 수 있는 서로 다른 신호의 개수는?' : '빨간색, 파란색, 노란색 깃발을 한 번에 하나씩, 1번 이상 ' + k + '번 이하로 들어 올려 만들 수 있는 서로 다른 신호의 개수는? (단, 같은 색 깃발을 여러 번 들어 올릴 수 있다.)';
    return { q: q, a: String(val), p: { m: m, k: k },
      hint: '횟수가 1번일 때, 2번일 때, …로 나누어 세. 횟수가 정해지면 중복순열이야.',
      sol: upto(1, k, function (j) { return j + '번으로 만드는 신호는 ' + cnr(m, j, 'Π') + ' = ' + (j === 1 ? m : pw(m, j) + ' = ' + parts[j - 1]) + '개'; }).concat(['횟수가 다르면 다른 신호이므로 모두 더하면 ' + parts.join(' + ') + ' = ' + val]) };
  });
  add('P2', 'afind', 3, function () {
    var kind = pick([0, 1]), n = pick([4, 5, 6, 7]), a = pick([2, 3]), c = C(n, 2), K = c * a * a, A = v('a'), e = kind ? 2 : n - 2, rr = v('r');
    var ex = kind ? pw(par(A + X + ' + 1'), n) : pw(par(X + ' + ' + A), n);
    return { q: ex + ' 의 전개식에서 ' + pw(X, e) + ' 의 계수가 ' + K + ' 일 때, 양수 ' + A + ' 의 값은?', a: String(a), p: { kind: kind, n: n, K: K },
      hint: '일반항을 쓰고 ' + X + ' 의 지수가 ' + e + ' 인 항을 찾아. 그 항의 계수는 ' + A + sup(2) + ' 에 수를 곱한 꼴이야.',
      sol: ['일반항은 ' + (kind ? cnr(n, rr) + pw(par(A + X), rr) + ' = ' + cnr(n, rr) + pw(A, rr) + pw(X, rr) : cnr(n, rr) + pw(X, n + M + rr) + pw(A, rr)), pw(X, e) + ' 의 항은 ' + rr + ' = 2 일 때이므로 계수는 ' + cnr(n, 2) + pw(A, 2) + ' = ' + c + pw(A, 2), c + pw(A, 2) + ' = ' + K + ' 에서 ' + pw(A, 2) + ' = ' + a * a + ' 이고 ' + A + ' 는 양수이므로 ' + A + ' = ' + a] };
  });
  add('P2', 'rem', 3, function () {
    var b = pick([10, 10, 20, 30]), n = b === 10 ? ri(3, 9) : b === 20 ? pick([6, 8, 12, 15]) : pick([7, 11, 20]), N = b + 1, m = b * b, val = 1 + n * b;
    return { q: pw(N, n) + ' 을 ' + m + ' 으로 나눈 나머지는?', a: String(val), p: { b: b, n: n },
      hint: N + ' = ' + b + ' + 1 로 보고 이항정리로 전개해. ' + pw(b, 2) + ' 이 곱해진 항은 모두 ' + m + ' 으로 나누어떨어져.',
      sol: [pw(N, n) + ' = ' + pw(par('1 + ' + b), n) + ' = ' + cnr(n, 0) + ' + ' + cnr(n, 1) + ' × ' + b + ' + ' + cnr(n, 2) + ' × ' + pw(b, 2) + ' + … + ' + cnr(n, n) + ' × ' + pw(b, n), '셋째 항부터는 ' + pw(b, 2) + ' = ' + m + ' 이 곱해져 있으므로 ' + m + ' 으로 나누어떨어진다.', '앞의 두 항의 합은 1 + ' + n + ' × ' + b + ' = ' + val + ' 이고, 이 수는 ' + m + ' 보다 작다.', '따라서 나머지는 ' + val] };
  });
  add('P2', 'atl', 3, function () {
    var h = pick([2, 3, 4, 5]), N = 2 * h + 1, k = h + 1, val = pwn_(2, N - 1);
    return { q: '어느 동아리의 학생 ' + N + '명 중에서 행사에 참가할 학생을 ' + k + '명 이상 뽑는 경우의 수는?', a: String(val), p: { N: N, k: k },
      hint: cnr(v('n'), v('r')) + ' = ' + cnr(v('n'), v('n') + M + v('r')) + ' 이야. ' + k + '명 이상 뽑는 경우의 수와 ' + h + '명 이하로 뽑는 경우의 수가 같아.',
      sol: ['구하는 경우의 수를 ' + v('S') + ' 라 하면 ' + v('S') + ' = ' + cnr(N, k) + ' + ' + cnr(N, k + 1) + ' + … + ' + cnr(N, N), cnr(N, v('r')) + ' = ' + cnr(N, N + M + v('r')) + ' 이므로 ' + cnr(N, 0) + ' + ' + cnr(N, 1) + ' + … + ' + cnr(N, h) + ' 의 값도 ' + v('S') + ' 이다.', '두 합을 더하면 ' + cnr(N, 0) + ' + ' + cnr(N, 1) + ' + … + ' + cnr(N, N) + ' = ' + pw(2, N) + ' 이므로 2' + v('S') + ' = ' + pw(2, N), '따라서 ' + v('S') + ' = ' + pw(2, N - 1) + ' = ' + val] };
  });
  add('P3', 'digit', 3, function () {
    var m = pick([4, 5]), a = pick([2, 3]), b = ri(2, m), T = 100 * a + 10 * b, tot = m * m * m, c1 = (a - 1) * m * m, c2 = (b - 1) * m, val = Q(c1 + c2, tot);
    return { q: m + '개의 숫자 ' + upto(1, m).join(', ') + ' 중에서 중복을 허용하여 만들 수 있는 세 자리 자연수 중에서 임의로 하나를 택할 때, 택한 수가 ' + T + ' 보다 작을 확률은?', a: qs(val), p: { m: m, a: a, b: b },
      hint: '백의 자리 숫자가 ' + a + ' 보다 작은 수와, 백의 자리 숫자가 ' + a + ' 이면서 ' + T + ' 보다 작은 수로 나누어 세.',
      sol: ['만들 수 있는 세 자리 자연수는 모두 ' + cnr(m, 3, 'Π') + ' = ' + pw(m, 3) + ' = ' + tot + '개', '백의 자리 숫자가 ' + a + ' 보다 작은 수는 ' + (a - 1) + ' × ' + m + ' × ' + m + ' = ' + c1 + '개', '백의 자리 숫자가 ' + a + ' 이고 십의 자리 숫자가 ' + b + ' 보다 작은 수는 ' + (b - 1) + ' × ' + m + ' = ' + c2 + '개', '따라서 구하는 확률은 ' + fr(c1 + ' + ' + c2, tot) + ' = ' + fr(c1 + c2, tot) + (val.d === tot ? '' : ' = ' + fq(val))] };
  });
  add('P3', 'prod', 3, function () {
    var K = pick([4, 6, 8, 12, 18, 20]), sets = [], x, y, z, cnt = 0;
    for (x = 1; x <= 6; x++) for (y = x; y <= 6; y++) for (z = y; z <= 6; z++) if (x * y * z === K) { var w = x === y && y === z ? 1 : x === y || y === z ? 3 : 6; sets.push([x, y, z, w]); cnt += w; }
    var val = Q(cnt, 216);
    return { q: '한 개의 주사위를 3번 던져서 나오는 눈의 수를 차례로 ' + v('a') + ', ' + v('b') + ', ' + v('c') + ' 라 할 때, ' + v('a') + v('b') + v('c') + ' = ' + K + ' 일 확률은?', a: qs(val), p: { K: K },
      hint: '곱이 ' + K + ' 가 되는 세 눈을 크기 순서로 먼저 찾아. 그다음 그 세 수를 나열하는 경우의 수를 세.',
      sol: ['일어날 수 있는 모든 경우의 수는 ' + pw(6, 3) + ' = 216'].concat(sets.map(function (s) { return '세 눈이 ' + s[0] + ', ' + s[1] + ', ' + s[2] + ' 인 경우: 나열하는 경우의 수는 ' + (s[3] === 6 ? '3! = 6' : s[3] === 3 ? fr('3!', '2!') + ' = 3' : '1'); }), ['따라서 구하는 확률은 ' + fr(sets.length > 1 ? sets.map(function (s) { return s[3]; }).join(' + ') : cnt, 216) + (sets.length > 1 ? ' = ' + fr(cnt, 216) : '') + (val.d === 216 ? '' : ' = ' + fq(val))]) };
  });
  add('P3', 'colors', 3, function () {
    var o = pick([[3, 3, 2], [3, 3, 3], [4, 4, 2], [4, 3, 3]]), a = o[0], b = o[1], c = o[2], tot = C(a + b + c, 3), same = C(a, 3) + C(b, 3) + C(c, 3), pr = Q(same, tot), val = Q(tot - same, tot);
    var parts = [[a, '빨간'], [b, '노란'], [c, '파란']].filter(function (t) { return t[0] >= 3; });
    return { q: '빨간 구슬 ' + a + '개, 노란 구슬 ' + b + '개, 파란 구슬 ' + c + '개가 들어 있는 상자에서 임의로 3개의 구슬을 동시에 꺼낼 때, 두 가지 색 이상의 구슬이 나올 확률은?', a: qs(val), p: { a: a, b: b, c: c },
      hint: '여사건은 ‘3개가 모두 같은 색’이야. 이쪽이 훨씬 세기 쉬워.',
      sol: ['두 가지 색 이상의 구슬이 나오는 사건의 여사건은 3개가 모두 같은 색인 사건이다.', '전체 경우의 수는 ' + cnr(a + b + c, 3) + ' = ' + tot, '모두 같은 색인 경우의 수는 ' + parts.map(function (t) { return cnr(t[0], 3); }).join(' + ') + ' = ' + same + (c < 3 ? ' (파란 구슬은 ' + c + '개뿐이어서 3개를 꺼낼 수 없다.)' : ''), '따라서 구하는 확률은 1 ' + M + ' ' + fr(same, tot) + ' = ' + fq(val)] };
  });
  add('P4', 'compl', 3, function () {
    var o = pick([[1, 3, 3, 4], [1, 2, 3, 4], [1, 4, 2, 3], [2, 5, 4, 5], [1, 3, 5, 6], [1, 2, 5, 6]]), pa = Q(o[0], o[1]), pu = Q(o[2], o[3]), nu = qsub(Q(1), pu), na = qsub(Q(1), pa), val = Q(nu.n * na.d, nu.d * na.n);
    var tg = 'P(' + Ac('B') + '|' + Ac('A') + ')', cap = 'P(' + Ac('A') + ' ∩ ' + Ac('B') + ')';
    return { q: '두 사건 A, B 에 대하여 P(A) = ' + fq(pa) + ', P(A ∪ B) = ' + fq(pu) + ' 일 때, ' + tg + ' 의 값은?', a: qs(val), p: { o: o },
      hint: Ac('A') + ' ∩ ' + Ac('B') + ' 는 A ∪ B 의 여사건이야. 이것으로 조건부확률의 분자를 구해.',
      sol: [tg + ' = ' + fr(cap, 'P(' + Ac('A') + ')'), Ac('A') + ' ∩ ' + Ac('B') + ' 는 A ∪ B 의 여사건이므로 ' + cap + ' = 1 ' + M + ' ' + fq(pu) + ' = ' + fq(nu), 'P(' + Ac('A') + ') = 1 ' + M + ' ' + fq(pa) + ' = ' + fq(na), '따라서 ' + tg + ' = ' + fq(nu) + ' ÷ ' + fq(na) + ' = ' + fq(val)] };
  });
  add('P4', 'move', 3, function () {
    var n = pick([4, 5]), ab = pick([[2, 1], [1, 1], [3, 1], [1, 2]]), a = ab[0], b = ab[1], h = ri(1, n - 1), T = a * h - b * (n - h), val = Q(C(n, h), pwn_(2, n)), P = up('P'), xx = v('x');
    return { q: '수직선의 원점에 점 ' + P + ' 가 있다. 한 개의 동전을 던져서 앞면이 나오면 점 ' + P + ' 를 양의 방향으로 ' + a + ' 만큼, 뒷면이 나오면 음의 방향으로 ' + b + ' 만큼 옮긴다. 동전을 ' + n + '번 던진 뒤 점 ' + P + ' 의 좌표가 ' + sg(T) + ' 일 확률은?', a: qs(val), p: { n: n, a: a, b: b, T: T },
      hint: '앞면이 나온 횟수를 ' + xx + ' 로 놓고 점 ' + P + ' 의 좌표를 ' + xx + ' 로 나타내. 횟수가 정해지면 독립시행의 확률이야.',
      sol: ['앞면이 ' + xx + '번 나오면 뒷면은 ' + par(n + ' ' + M + ' ' + xx) + '번 나오므로 점 ' + P + ' 의 좌표는 ' + (a === 1 ? '' : a) + xx + ' ' + M + ' ' + (b === 1 ? '' : b) + par(n + ' ' + M + ' ' + xx) + ' = ' + (a + b) + xx + ' ' + M + ' ' + b * n, (a + b) + xx + ' ' + M + ' ' + b * n + ' = ' + sg(T) + ' 에서 ' + xx + ' = ' + h, '동전을 ' + n + '번 던질 때 앞면이 ' + h + '번 나올 확률은 ' + cnr(n, h) + ' × ' + pw(par(fr(1, 2)), n) + ' = ' + fr(C(n, h), pwn_(2, n)) + (val.d === pwn_(2, n) ? '' : ' = ' + fq(val))] };
  });
  add('P4', 'relay', 3, function () {
    var o = pick([[2, 1, 1, 1], [1, 2, 2, 1], [3, 1, 1, 2], [2, 2, 1, 2], [1, 3, 2, 1], [2, 3, 2, 2]]), a = o[0], b = o[1], c = o[2], d = o[3], A = up('A'), B = up('B');
    var pw1 = Q(a, a + b), pb1 = Q(b, a + b), w1 = Q(c + 1, c + d + 1), w2 = Q(c, c + d + 1), t1 = qmul(pw1, w1), t2 = qmul(pb1, w2), val = qadd(t1, t2);
    return { q: '주머니 ' + A + ' 에는 흰 공 ' + a + '개와 검은 공 ' + b + '개, 주머니 ' + B + ' 에는 흰 공 ' + c + '개와 검은 공 ' + d + '개가 들어 있다. 주머니 ' + A + ' 에서 임의로 공 1개를 꺼내어 주머니 ' + B + ' 에 넣은 다음, 주머니 ' + B + ' 에서 임의로 공 1개를 꺼낼 때, 꺼낸 공이 흰 공일 확률은?', a: qs(val), p: { o: o },
      hint: '옮긴 공이 흰 공일 때와 검은 공일 때로 나누어. 경우마다 주머니 ' + B + ' 에 든 흰 공의 개수를 다시 세.',
      sol: ['옮긴 공이 흰 공이면 주머니 ' + B + ' 에는 흰 공 ' + (c + 1) + '개, 검은 공 ' + d + '개가 있으므로 이때의 확률은 ' + fq(pw1) + ' × ' + fq(w1) + ' = ' + fq(t1), '옮긴 공이 검은 공이면 주머니 ' + B + ' 에는 흰 공 ' + c + '개, 검은 공 ' + (d + 1) + '개가 있으므로 이때의 확률은 ' + fq(pb1) + ' × ' + fq(w2) + ' = ' + fq(t2), '두 경우는 동시에 일어나지 않으므로 구하는 확률은 ' + fq(t1) + ' + ' + fq(t2) + ' = ' + fq(val)] };
  });
  add('P5', 'pmfk', 3, function () {
    var o = pick([[1, 3], [1, 4], [1, 5], [2, 3], [2, 4]]), e = o[0], m = o[1], Xv = v('X'), K = v('k'), g = function (x) { return e === 1 ? x : x * x; }, tot = upto(1, m, g).reduce(function (s, t) { return s + t; }, 0), kq = Q(1, tot), val = Q(g(1) + g(2), tot);
    return { q: '확률변수 ' + Xv + ' 의 확률질량함수가 P(' + Xv + ' = ' + X + ') = ' + K + pw(X, e) + ' (' + X + ' = ' + upto(1, m).join(', ') + ') 일 때, P(' + Xv + ' ≤ 2) 의 값은? (단, ' + K + ' 는 상수이다.)', a: qs(val), p: { e: e, m: m },
      hint: X + ' 의 값마다 확률을 ' + K + ' 로 나타내고, 모두 더한 값이 1 이 되게 ' + K + ' 를 정해.',
      sol: ['확률의 합은 1 이므로 ' + K + par(upto(1, m, g).join(' + ')) + ' = 1 에서 ' + tot + K + ' = 1, ' + K + ' = ' + fq(kq), 'P(' + Xv + ' ≤ 2) = P(' + Xv + ' = 1) + P(' + Xv + ' = 2) = ' + K + ' + ' + g(2) + K + ' = ' + (1 + g(2)) + K, '따라서 P(' + Xv + ' ≤ 2) = ' + (1 + g(2)) + ' × ' + fq(kq) + ' = ' + fq(val)] };
  });
  add('P5', 'cut', 3, function () {
    var m = ri(10, 15) * 5, s = pick([4, 5, 8, 10]), z = pick([1, 2]), tail = z === 1 ? '0.1587' : '0.0228', pct = z === 1 ? '15.87' : '2.28', val = m + z * s, Xv = v('X'), K = v('k'), Z = v('Z');
    return { q: '어느 시험에서 응시자의 점수는 평균이 ' + m + '점, 표준편차가 ' + s + '점인 정규분포를 따른다고 한다. 점수가 높은 응시자부터 차례로 전체의 ' + pct + '% 를 합격시킬 때, 합격자의 최저 점수는? ' + ZNOTE, a: String(val), p: { m: m, s: s, z: z },
      hint: '합격자의 최저 점수를 ' + K + '점으로 놓으면 P(' + Xv + ' ≥ ' + K + ') = ' + tail + ' 야. 표준정규분포에서 오른쪽 끝의 넓이 ' + tail + ' 에 맞는 ' + v('z') + ' 의 값부터 찾아.',
      sol: ['응시자의 점수를 ' + Xv + ', 합격자의 최저 점수를 ' + K + '점이라 하면 P(' + Xv + ' ≥ ' + K + ') = ' + tail, 'P(' + Z + ' ≥ ' + z + ') = 0.5 ' + M + ' ' + dec(ZT[z]) + ' = ' + tail + ' 이므로 ' + fr(K + ' ' + M + ' ' + m, s) + ' = ' + z, '따라서 ' + K + ' = ' + m + ' + ' + (z === 1 ? '' : z + ' × ') + s + ' = ' + val] };
  });
  add('P5', 'pdfk', 3, function () {
    var kind = pick([0, 1]), c = kind ? pick([2, 3, 4]) : pick([2, 4]), t = kind ? 1 : (c === 2 ? 1 : pick([1, 2, 3])), Xv = v('X'), A = v('a'), F = v('f') + '(' + X + ')';
    var aq = kind ? Q(1, c * c + c) : Q(2, c * c), val = kind ? Q(t * t + t, c * c + c) : Q(t * t, c * c);
    var sol = kind ? ['확률밀도함수의 그래프와 ' + X + '축 및 두 직선 ' + X + ' = 0, ' + X + ' = ' + c + ' 로 둘러싸인 부분은 사다리꼴이다. 윗변과 아랫변의 길이는 ' + v('f') + '(0) = ' + A + ', ' + v('f') + '(' + c + ') = ' + (2 * c + 1) + A + ' 이고 높이는 ' + c + ' 이다.', '넓이가 1 이므로 ' + fr(1, 2) + ' × ' + par(A + ' + ' + (2 * c + 1) + A) + ' × ' + c + ' = 1 에서 ' + (c * c + c) + A + ' = 1, ' + A + ' = ' + fq(aq), 'P(0 ≤ ' + Xv + ' ≤ 1) 은 윗변과 아랫변의 길이가 ' + A + ', 3' + A + ' 이고 높이가 1 인 사다리꼴의 넓이이므로 ' + fr(1, 2) + ' × 4' + A + ' × 1 = 2' + A + ' = ' + fq(val)]
      : ['확률밀도함수의 그래프와 ' + X + '축 및 직선 ' + X + ' = ' + c + ' 로 둘러싸인 부분은 밑변의 길이가 ' + c + ', 높이가 ' + v('f') + '(' + c + ') = ' + c + A + ' 인 삼각형이다.', '넓이가 1 이므로 ' + fr(1, 2) + ' × ' + c + ' × ' + c + A + ' = 1 에서 ' + A + ' = ' + fq(aq), 'P(0 ≤ ' + Xv + ' ≤ ' + t + ') 는 밑변의 길이가 ' + t + ', 높이가 ' + (t === 1 ? '' : t) + A + ' 인 삼각형의 넓이이므로 ' + fr(1, 2) + ' × ' + t + ' × ' + (t === 1 ? '' : t) + A + ' = ' + fq(Q(t * t, 2)) + A + ' = ' + fq(val)];
    return { q: '연속확률변수 ' + Xv + ' 가 갖는 값의 범위는 0 ≤ ' + Xv + ' ≤ ' + c + ' 이고, ' + Xv + ' 의 확률밀도함수가 ' + F + ' = ' + (kind ? '2' + A + X + ' + ' + A : A + X) + ' 일 때, P(0 ≤ ' + Xv + ' ≤ ' + t + ') 의 값은? (단, ' + A + ' 는 상수이다.)', a: qs(val), p: { kind: kind, c: c, t: t },
      hint: '확률밀도함수의 그래프와 ' + X + '축 사이의 넓이가 1 이야. ' + (kind ? '사다리꼴' : '삼각형') + '의 넓이로 ' + A + ' 를 먼저 구해.', sol: sol };
  });
  add('P6', 'urn', 3, function () {
    var pop = pick([[1, 1, 2, 2, 2, 2, 3, 3], [1, 2, 3], [1, 1, 1, 3], [2, 4, 4, 6], [1, 3, 5], [1, 1, 3, 3]]), n = pick([2, 3, 4]), Xv = v('X');
    var N = pop.length, sum = pop.reduce(function (s, t) { return s + t; }, 0), sq = pop.reduce(function (s, t) { return s + t * t; }, 0), mq = Q(sum, N), e2 = Q(sq, N), vq = qsub(e2, qmul(mq, mq)), val = Q(vq.n, vq.d * n);
    return { q: pop.join(', ') + ' 의 숫자가 각각 하나씩 적힌 공 ' + N + '개가 들어 있는 주머니에서 임의로 공 1개를 꺼내어 적힌 수를 확인하고 다시 넣는다. 이 시행을 ' + n + '번 반복하여 확인한 ' + n + '개의 수의 평균을 ' + XB + ' 라 할 때, V(' + XB + ') 의 값은?', a: qs(val), p: { pop: pop, n: n },
      hint: '공 1개를 꺼낼 때 적힌 수의 분산(모분산)을 먼저 구해. 표본평균의 분산은 모분산을 표본의 크기로 나눈 값이야.',
      sol: ['공 1개를 꺼낼 때 적힌 수를 ' + Xv + ' 라 하면 E(' + Xv + ') = ' + fr(pop.join(' + '), N) + ' = ' + fq(mq), 'E(' + Xv + sup(2) + ') = ' + fr(pop.map(function (t) { return t * t; }).join(' + '), N) + ' = ' + fq(e2) + ' 이므로 V(' + Xv + ') = ' + fq(e2) + ' ' + M + ' ' + pw(mq.d === 1 ? String(mq.n) : par(fq(mq)), 2) + ' = ' + fq(vq), '표본의 크기가 ' + n + ' 이므로 V(' + XB + ') = ' + fr('V(' + Xv + ')', n) + ' = ' + fq(val)] };
  });
  add('P6', 'diffn', 3, function () {
    var k = pick([2, 4, 5, 10]), lim = 1.96 * k, val = Math.ceil(lim * lim - 1e-9), N = v('n'), mm = v('m'), Z = v('Z');
    return { q: '정규분포 N(' + mm + ', σ' + sup(2) + ') 을 따르는 모집단에서 크기가 ' + N + ' 인 표본을 임의추출하여 구한 표본평균을 ' + XB + ' 라 하자. P(|' + XB + ' ' + M + ' ' + mm + '| ≤ ' + fr('σ', k) + ') ≥ 0.95 가 되도록 하는 자연수 ' + N + ' 의 최솟값은? (단, P(|' + Z + '| ≤ 1.96) = 0.95)', a: String(val), p: { k: k },
      hint: XB + ' 를 표준화하면 조건은 P(|' + Z + '| ≤ ' + fr(rt(N), k) + ') ≥ 0.95 야. 그러니 ' + fr(rt(N), k) + ' ≥ 1.96 을 풀면 돼.',
      sol: [XB + ' 는 정규분포 N(' + mm + ', ' + fr('σ' + sup(2), N) + ') 을 따르므로 ' + Z + ' = ' + fr(XB + ' ' + M + ' ' + mm, fr('σ', rt(N))) + ' 은 표준정규분포를 따른다.', 'P(|' + XB + ' ' + M + ' ' + mm + '| ≤ ' + fr('σ', k) + ') = P(|' + Z + '| ≤ ' + fr(rt(N), k) + ') 이므로 ' + fr(rt(N), k) + ' ≥ 1.96', rt(N) + ' ≥ ' + dec(lim) + ' 에서 ' + N + ' ≥ ' + pw(dec(lim), 2) + ' = ' + dec(lim * lim), '따라서 자연수 ' + N + ' 의 최솟값은 ' + val] };
  });
  add('P6', 'cicount', 3, function () {
    var o = pick([[10, 25], [5, 25], [8, 16], [6, 9], [10, 100], [15, 25], [12, 16]]), sd = o[0], n = o[1], rn = Math.round(Math.sqrt(n)), z = pick([1.96, 1.96, 2.58]), conf = z === 1.96 ? 95 : 99, xb = ri(40, 80), half = z * sd / rn, lo = xb - half, hi = xb + half, val = Math.floor(hi + 1e-9) - Math.ceil(lo - 1e-9) + 1, mm = v('m');
    return { q: '표준편차가 ' + sd + ' 인 정규분포를 따르는 모집단에서 크기가 ' + n + ' 인 표본을 임의추출하여 구한 표본평균이 ' + xb + ' 이다. 모평균 ' + mm + ' 에 대한 신뢰도 ' + conf + '% 의 신뢰구간에 속하는 자연수의 개수는? (단, P(|' + v('Z') + '| ≤ ' + z + ') = 0.' + conf + ')', a: String(val), p: { sd: sd, n: n, z: z, xb: xb },
      hint: '신뢰구간의 양 끝을 먼저 구해. 그 사이에 있는 자연수를 가장 작은 것부터 가장 큰 것까지 세.',
      sol: [z + ' × ' + fr('σ', rt(v('n'))) + ' = ' + z + ' × ' + fr(sd, rt(n)) + ' = ' + dec(half), '신뢰구간은 ' + xb + ' ' + M + ' ' + dec(half) + ' ≤ ' + mm + ' ≤ ' + xb + ' + ' + dec(half) + ', 곧 ' + dec(lo) + ' ≤ ' + mm + ' ≤ ' + dec(hi), '이 구간에 속하는 자연수는 ' + (val <= 4 ? upto(Math.ceil(lo - 1e-9), Math.floor(hi + 1e-9)).join(', ') : Math.ceil(lo - 1e-9) + ', ' + (Math.ceil(lo - 1e-9) + 1) + ', …, ' + Math.floor(hi + 1e-9)) + ' 의 ' + val + '개'] };
  });

  // ══════════ 눈으로 보고 암산으로 푸는 유형 ══════════
  // 전투 · 승부 · 탑처럼 시간제한이 있는 곳에는 1 · 2단계만 나온다(gen 의 cap). 그 단계의 유형이 한두 가지뿐이던 단원에, 한두 걸음이면 풀리는 유형을 보탰다.
  // 원본은 tools/mental_gens.js, 끼우기는 tools/patch_mental.py. 검산은 test/check.js, 유형 이름과 푸는 방법은 js/concepts.js.
  function ro(n) { return [1, 0, 0, 1, 0, 0, 1, 0, 0, 0][Math.abs(n) % 10] ? '으로' : '로'; }      // 3 으로 · 2 로
  add('A4', 'sinr', 1, function () {
    var pq = pick([[1, 2], [2, 3], [3, 4], [2, 5], [3, 5], [1, 3], [3, 2], [4, 3], [5, 2], [2, 1], [3, 1], [5, 3]]), k = ri(2, 4), a = pq[0] * k, b = pq[1] * k, A = v('A'), Bq = v('B'), sa = v('a'), sb2 = v('b');
    return { q: '삼각형 ABC 에서 sin ' + A + ' : sin ' + Bq + ' = ' + pq[0] + ' : ' + pq[1] + ' 이고 ' + sa + ' = ' + a + ' 일 때, ' + sb2 + ' 의 값은?', a: String(b), p: { p: pq[0], q: pq[1], a: a },
      hint: '사인법칙에서 ' + sa + ' : ' + sb2 + ' = sin ' + A + ' : sin ' + Bq + ' 야.',
      sol: ['사인법칙에서 ' + sa + ' = 2' + v('R') + ' sin ' + A + ', ' + sb2 + ' = 2' + v('R') + ' sin ' + Bq + ' 이므로 ' + sa + ' : ' + sb2 + ' = sin ' + A + ' : sin ' + Bq, a + ' : ' + sb2 + ' = ' + pq[0] + ' : ' + pq[1] + ' 에서 ' + sb2 + ' = ' + b] };
  });
  add('A5', 'dfind', 1, function () {
    var d = nz(-4, 5), i = ri(2, 5), gap = pick([2, 2, 3]), j = i + gap, ai = ri(-6, 12), aj = ai + gap * d;
    return { q: '등차수열 {' + an(v('n')) + '} 에서 ' + an(i) + ' = ' + sg(ai) + ', ' + an(j) + ' = ' + sg(aj) + ' 일 때, 공차는?', a: String(d), p: { i: i, j: j, ai: ai, aj: aj },
      hint: '공차를 ' + v('d') + ' 라 하면 ' + an(j) + ' ' + M + ' ' + an(i) + ' = ' + gap + v('d') + ' 야.',
      sol: [an(j) + ' ' + M + ' ' + an(i) + ' = ' + sg(aj) + ' ' + M + ' ' + pn(ai) + ' = ' + sg(aj - ai) + ' 이고, 이 값은 공차의 ' + gap + '배이다.', '따라서 공차는 ' + sg(aj - ai) + ' ÷ ' + gap + ' = ' + sg(d)] };
  });
  add('A5', 'ge1', 1, function () {
    var a, r, n, pw, val; do { a = pick([2, 3, 4, 5, -2, -3]); r = pick([2, 2, 3, -2]); n = r === 3 ? ri(3, 4) : ri(3, 5); pw = Math.pow(r, n - 1); val = a * pw; } while (Math.abs(val) > 81);
    return { q: '첫째항이 ' + sg(a) + ', 공비가 ' + sg(r) + ' 인 등비수열의 제' + n + '항은?', a: String(val), p: { a: a, r: r, n: n },
      hint: '일반항은 ' + an(v('n')) + ' = ' + an(1) + v('r') + sup(v('n') + ' ' + M + ' 1') + ' 이야.',
      sol: [an(n) + ' = ' + pn(a) + ' × ' + pn(r) + sup(n - 1) + ' = ' + pn(a) + ' × ' + pn(pw) + ' = ' + sg(val)] };
  });
  add('A6', 'sumk', 1, function () {
    var k = v('k'), kind = pick([0, 0, 1]), n = kind ? ri(5, 12) : ri(5, 10), c = ri(2, 6), val = kind ? c * n : n * (n + 1) / 2;
    return { q: sig(k + '=1', n, kind ? String(c) : k) + ' 의 값은?', a: String(val), p: { kind: kind, n: n, c: c },
      hint: kind ? '같은 수 ' + v('c') + ' 를 ' + v('n') + '번 더하면 ' + v('c') + v('n') + ' 이야.' : sig(k + '=1', v('n'), k) + ' = ' + fr(v('n') + '(' + v('n') + ' + 1)', 2) + ' 이야.',
      sol: kind ? ['같은 수 ' + c + jo(c, ' 을 ', ' 를 ') + n + '번 더한 것이므로 ' + c + ' × ' + n + ' = ' + val] : ['(주어진 식) = ' + dotted(upto(1, n), ' + ', 3) + ' = ' + fr(n + ' × ' + (n + 1), 2) + ' = ' + val] };
  });
  add('A6', 'two', 1, function () {
    var k = v('k'), n = pick([5, 8, 10]), S = ri(2, 12), T = ri(1, 9), c = pick([1, -1, 2, 2, 3]), ak = sb(v('a'), k), bk = sb(v('b'), k), val = S + c * T;
    var op = c < 0 ? ' ' + M + ' ' : ' + ', m = Math.abs(c) === 1 ? '' : String(Math.abs(c)), sa = sig(k + '=1', n, ak), sb2 = sig(k + '=1', n, bk);
    return { q: '두 수열 {' + sb(v('a'), v('n')) + '}, {' + sb(v('b'), v('n')) + '} 에 대하여 ' + sa + ' = ' + S + ', ' + sb2 + ' = ' + T + ' 일 때, ' + sig(k + '=1', n, par(ak + op + m + bk)) + ' 의 값은?', a: String(val), p: { S: S, T: T, c: c },
      hint: '합의 기호는 항별로 나눌 수 있고, 곱해진 상수는 Σ 앞으로 꺼낼 수 있어.',
      sol: ['(주어진 식) = ' + sa + op + m + sb2, '따라서 ' + S + op + (m ? m + ' × ' : '') + T + ' = ' + sg(val)] };
  });
  add('A7', 'next', 1, function () {
    var n = v('n'), p = pick([1, 2, 2, 3]), q = nz(-4, 5), i = ri(2, 6), back = R() < .4, x = ri(-3, 6), y = p * x + q;
    var tail = q > 0 ? ' + ' + q : ' ' + M + ' ' + (-q), co2 = p === 1 ? '' : String(p);
    return { q: recq(back ? an(i + 1) + ' = ' + sg(y) : an(i) + ' = ' + sg(x), an(n + '+1') + ' = ' + co2 + an(n) + tail, back ? i : i + 1), a: String(back ? x : y), p: { p: p, q: q, x: x, y: y, back: back ? 1 : 0 },
      hint: n + ' = ' + i + jo(i, ' 을', ' 를') + ' 넣으면 이웃한 두 항 사이의 식이 돼.',
      sol: back ? [n + ' = ' + i + jo(i, ' 을', ' 를') + ' 넣으면 ' + an(i + 1) + ' = ' + co2 + an(i) + tail + ' 이므로 ' + sg(y) + ' = ' + co2 + an(i) + tail, '따라서 ' + an(i) + ' = ' + sg(x)]
        : [n + ' = ' + i + jo(i, ' 을', ' 를') + ' 넣으면 ' + an(i + 1) + ' = ' + co2 + an(i) + tail, '따라서 ' + an(i + 1) + ' = ' + (p === 1 ? sg(x) : p + ' × ' + pn(x)) + tail + ' = ' + sg(y)] };
  });
  add('A7', 'per', 2, function () {
    var n = v('n'), kind = pick([0, 0, 1]), a, c, b, k = pick([10, 15, 20, 25, 30, 49, 50, 99, 100]), rule;
    if (kind === 0) { a = ri(-2, 6); do { c = ri(1, 9); } while (c === 2 * a); b = c - a; rule = an(n + '+1') + ' = ' + c + ' ' + M + ' ' + an(n); }
    else { var pr = pick([[2, 6], [1, 5], [2, 8], [3, 12], [1, 3], [2, 10], [4, 12]]); a = pr[0]; c = pr[1]; b = c / a; rule = an(n + '+1') + ' = ' + fr(c, an(n)); }
    var val = k % 2 ? a : b;
    return { q: recq(an(1) + ' = ' + sg(a), rule, k), a: String(val), p: { kind: kind, a: a, c: c, k: k },
      hint: '앞에서부터 몇 항을 구해 보면 같은 값이 되풀이돼.',
      sol: [an(1) + ' = ' + sg(a) + ', ' + an(2) + ' = ' + sg(b) + ', ' + an(3) + ' = ' + sg(a) + ', ' + an(4) + ' = ' + sg(b) + ', … 로 두 값이 번갈아 나온다.', '홀수 번째 항은 ' + sg(a) + ', 짝수 번째 항은 ' + sg(b) + ' 이다.', k + jo(k, ' 은 ', ' 는 ') + (k % 2 ? '홀수' : '짝수') + '이므로 ' + an(k) + ' = ' + sg(val)] };
  });
  add('A7', 'mult', 3, function () {
    var n = v('n'), k = v('k'), b = ri(4, 10), t = b - 1, alt = R() < .4, c = alt ? b - 2 : -1, N = function (e) { return b + sup(e); }, tl = c < 0 ? ' ' + M + ' 1' : ' + ' + c, q = alt ? -c : 1, val = alt ? b + c : b + 1, op = alt ? ' ' + M + ' ' : ' + ', PV = v('p'), QV = v('q'), mm = v('m');
    return { q: '모든 자연수 ' + n + ' 에 대하여 ' + N(n) + tl + ' 이 ' + t + ' 의 배수임을 수학적 귀납법으로 증명할 때, ' + n + ' = ' + k + ' 일 때 ' + N(k) + tl + ' = ' + t + mm + ' <span class="nbu">(' + mm + ' 은 자연수)이라</span> 가정하면 ' + N(k + ' + 1') + tl + ' = <span class="nbu">' + t + '(' + PV + mm + ' + ' + QV + ') 이다.</span> 두 상수 ' + PV + ', ' + QV + ' 에 대하여 ' + PV + op + QV + ' 의 값은?', a: String(val), p: { b: b, c: c, alt: alt ? 1 : 0 },
      hint: N(k) + ' 을 ' + mm + ' 의 식으로 나타내고, ' + N(k + ' + 1') + ' = ' + b + ' × ' + N(k) + ' 에 넣어.',
      sol: [N(k) + ' = ' + t + mm + (alt ? ' ' + M + ' ' + c : ' + 1') + ' 이므로 ' + N(k + ' + 1') + tl + ' = ' + b + '(' + t + mm + (alt ? ' ' + M + ' ' + c : ' + 1') + ')' + tl, b + '(' + t + mm + (alt ? ' ' + M + ' ' + c : ' + 1') + ')' + tl + ' = ' + b * t + mm + (alt ? ' ' + M + ' ' + c * t : ' + ' + t) + ' = ' + t + '(' + b + mm + (alt ? ' ' + M + ' ' + c : ' + 1') + ')', PV + ' = ' + b + ', ' + QV + ' = ' + sg(q) + ' 이므로 ' + PV + op + QV + ' = ' + val] };
  });
  add('A7', 'ineqp', 3, function () {
    var n = v('n'), k = v('k'), z = pick([[2, 2, 1, 3], [3, 2, 1, 2], [3, 3, 0, 2], [2, 1, 1, 2], [3, 1, 2, 2], [4, 3, 1, 2], [2, 3, 0, 4], [2, 2, 3, 4]]), b = z[0], c = z[1], d = z[2], n0 = z[3], t = ri(4, 6), f = v('f'), co3 = c === 1 ? '' : c;
    var L = function (x) { return co3 + x + (d ? ' + ' + d : ''); }, A = (b - 1) * c, B = (b - 1) * d - c, val = A * t + B, fk = (A === 1 ? '' : A) + k + (B > 0 ? ' + ' + B : B < 0 ? ' ' + M + ' ' + (-B) : ''), tg = (c === 1 ? '(' + k + ' + 1)' : c + '(' + k + ' + 1)') + (d ? ' + ' + d : ''), big = b * c + k + (d ? ' + ' + b * d : '');
    return { q: n + ' ≥ ' + n0 + ' 인 모든 자연수 ' + n + ' 에 대하여 부등식 ' + b + sup(n) + ' > ' + L(n) + ' 이 성립함을 수학적 귀납법으로 증명할 때, ' + n + ' = ' + k + ' (' + k + ' ≥ ' + n0 + ') 일 때의 부등식의 양변에 ' + b + ' 를 곱하면 ' + b + sup(k + ' + 1') + ' > ' + big + ' = ' + (d ? '{' + tg + '}' : tg) + ' + ' + f + '(' + k + ') 이다. ' + f + '(' + t + ') 의 값은?', a: String(val), p: { b: b, c: c, d: d, n0: n0, t: t },
      hint: tg + ' 은 ' + n + ' = ' + k + ' + 1 일 때의 우변이야. 양변에 ' + b + ' 를 곱해서 나온 식에서 그 식을 빼면 ' + f + '(' + k + ') 가 돼.',
      sol: [n + ' = ' + k + ' + 1 일 때의 우변은 ' + tg + ' = ' + co3 + k + ' + ' + (c + d), f + '(' + k + ') = (' + big + ') ' + M + ' (' + co3 + k + ' + ' + (c + d) + ') = ' + fk, '따라서 ' + f + '(' + t + ') = ' + val] };
  });
  add('C2', 'clim', 1, function () {
    var a = ri(-2, 3), kind = ri(0, 2), fa = kind === 2 ? nz(-3, 5) : ri(-3, 5), ga = nz(-3, 5), c = ri(2, 3), fx = F_(X), g = v('g'), gx = g + '(' + X + ')', A = sg(a);
    var body = kind === 0 ? c + fx + ' + ' + gx : kind === 1 ? fx + ' ' + M + ' ' + c + gx : fx + gx, val = kind === 0 ? c * fa + ga : kind === 1 ? fa - c * ga : fa * ga;
    var calc = kind === 0 ? c + ' × ' + pn(fa) + ' + ' + pn(ga) : kind === 1 ? sg(fa) + ' ' + M + ' ' + c + ' × ' + pn(ga) : pn(fa) + ' × ' + pn(ga);
    return { q: '두 함수 ' + fx + ', ' + gx + ' 가 ' + X + ' = ' + A + ' 에서 연속이고 ' + F_(A) + ' = ' + sg(fa) + ', ' + g + '(' + A + ') = ' + sg(ga) + ' 일 때, ' + lim(X + '→' + A, '{' + body + '}') + ' 의 값은?', a: String(val), p: { a: a, fa: fa, ga: ga, kind: kind, c: c },
      hint: X + ' = ' + A + ' 에서 연속이면 그 점에서의 극한값이 함숫값과 같아.',
      sol: ['두 함수가 ' + X + ' = ' + A + ' 에서 연속이므로 ' + lim(X + '→' + A, fx) + ' = ' + F_(A) + ' = ' + sg(fa) + ', ' + lim(X + '→' + A, gx) + ' = ' + g + '(' + A + ') = ' + sg(ga), '따라서 구하는 값은 ' + calc + ' = ' + sg(val)] };
  });
  add('C3', 'dcoef', 1, function () {
    var kind = pick([0, 1]), k = pick([1, -1, 2]), a = nz(-4, 5), c0 = ri(-3, 3), dk = kind ? 3 * k * k : 2 * k, m = dk + a, A = v('a'), fp = v('f') + '′';
    var fxs = X + sup(kind ? 3 : 2) + ' + ' + A + X + (c0 ? (c0 > 0 ? ' + ' + c0 : ' ' + M + ' ' + (-c0)) : '');
    return { q: '함수 ' + F_(X) + ' = ' + fxs + ' 에 대하여 ' + fp + '(' + sg(k) + ') = ' + sg(m) + ' 일 때, 상수 ' + A + ' 의 값은?', a: String(a), p: { kind: kind, k: k, m: m },
      hint: '먼저 미분해. ' + A + X + ' 를 미분하면 ' + A + ' 가 되고, 상수항은 없어져.',
      sol: [fp + '(' + X + ') = ' + (kind ? '3' + X + sup(2) : '2' + X) + ' + ' + A, fp + '(' + sg(k) + ') = ' + sg(dk) + ' + ' + A + ' = ' + sg(m) + ' 에서 ' + A + ' = ' + sg(a)] };
  });
  add('C3', 'lin', 1, function () {
    var a = ri(-1, 3), fpv = nz(-3, 5), gpv = nz(-4, 4), c = ri(2, 3), minus = R() < .4, val = c * fpv + (minus ? -gpv : gpv), g = v('g'), h = v('h'), A = sg(a), op = minus ? ' ' + M + ' ' : ' + ';
    return { q: '미분가능한 두 함수 ' + F_(X) + ', ' + g + '(' + X + ') 에 대하여 ' + v('f') + '′(' + A + ') = ' + sg(fpv) + ', ' + g + '′(' + A + ') = ' + sg(gpv) + ' 일 때, 함수 ' + h + '(' + X + ') = ' + c + F_(X) + op + g + '(' + X + ') 의 ' + X + ' = ' + A + ' 에서의 미분계수는?', a: String(val), p: { fp: fpv, gp: gpv, c: c, minus: minus ? 1 : 0 },
      hint: '실수배와 합, 차는 항별로 미분해.',
      sol: [h + '′(' + X + ') = ' + c + v('f') + '′(' + X + ')' + op + g + '′(' + X + ')', '따라서 ' + h + '′(' + A + ') = ' + c + ' × ' + pn(fpv) + op + pn(gpv) + ' = ' + sg(val)] };
  });
  add('C4', 'crit', 1, function () {
    var r = ri(-3, 2), s = r + ri(1, 4), neg = R() < .35, wantMin = R() < .5, val = (wantMin !== neg) ? s : r, fp = v('f') + '′(' + X + ')';
    return { q: '함수 ' + F_(X) + ' 의 도함수가 ' + fp + ' = ' + (neg ? M : '') + (s === 0 ? X + lf(r) : lf(r) + lf(s)) + ' 일 때, 함수 ' + F_(X) + ' 가 ' + (wantMin ? '극소' : '극대') + '가 되는 ' + X + ' 의 값은?', a: String(val), p: { r: r, s: s, neg: neg ? 1 : 0, min: wantMin ? 1 : 0 },
      hint: fp + ' 의 부호가 음에서 양으로 바뀌는 곳이 극소, 양에서 음으로 바뀌는 곳이 극대야.',
      sol: [fp + ' = 0 에서 ' + X + ' = ' + sg(r) + ' 또는 ' + X + ' = ' + sg(s), X + ' = ' + sg(val) + ' 의 앞뒤에서 ' + fp + ' 의 부호가 ' + (wantMin ? '음에서 양' : '양에서 음') + '으로 바뀌므로 이때 ' + (wantMin ? '극소' : '극대') + '이다.'] };
  });
  add('C4', 'incr', 1, function () {
    var p = ri(-3, 4), c0 = ri(-3, 5), neg = R() < .3, inc = R() < .5, c = neg ? [c0, 2 * p, -1] : [c0, -2 * p, 1], A = v('a'), fp = v('f') + '′(' + X + ')', ge = inc !== neg;
    var rng = X + (ge ? ' ≥ ' : ' ≤ '), word = inc ? '증가' : '감소';
    return { q: '함수 ' + F_(X) + ' = ' + poly(c) + ' 에 대하여, ' + F_(X) + ' 가 ' + rng + A + ' 에서 ' + word + '하도록 하는 실수 ' + A + ' 의 ' + (ge ? '최솟값' : '최댓값') + '은?', a: String(p), p: { c: c, inc: inc ? 1 : 0, ge: ge ? 1 : 0 },
      hint: fp + ' ≥ 0 인 범위에서 증가하고, ' + fp + ' ≤ 0 인 범위에서 감소해.',
      sol: [fp + ' = ' + poly(pd(c)), fp + (inc ? ' ≥ 0' : ' ≤ 0') + ' 을 풀면 ' + rng + sg(p) + ' 이므로 ' + F_(X) + ' 는 ' + rng + sg(p) + ' 에서 ' + word + '한다.', '따라서 ' + A + ' 의 ' + (ge ? '최솟값' : '최댓값') + '은 ' + sg(p)] };
  });
  add('C6', 'tdir', 1, function () {
    var vt = v('v') + '(' + Tt + ')', kind = pick([0, 0, 1]), Pp = up('P'), head = '수직선 위를 움직이는 점 ' + Pp + ' 의 시각 ' + Tt + ' (' + Tt + ' ≥ 0) 에서의 속도가 ' + vt + ' = ';
    var hint = '운동 방향이 바뀌는 순간에는 속도가 0 이고, 그 앞뒤에서 속도의 부호가 바뀌어.';
    if (kind === 0) {
      var a = pick([1, 2, 3, -1, -2, -3]), t0 = ri(1, 6), c = [-a * t0, a];
      return { q: head + poly(c, Tt) + ' 일 때, 점 ' + Pp + ' 가 운동 방향을 바꾸는 시각은?', a: String(t0), p: { kind: 0, c: c }, hint: hint,
        sol: [vt + ' = 0 에서 ' + Tt + ' = ' + t0, Tt + ' = ' + t0 + ' 의 앞뒤에서 속도의 부호가 바뀌므로 이때 운동 방향을 바꾼다.'] };
    }
    var r = ri(1, 3), s = r + ri(1, 4), second = R() < .5, ord = second ? '두 번째로' : '처음으로';
    return { q: head + lf(r, Tt) + lf(s, Tt) + ' 일 때, 점 ' + Pp + ' 가 ' + ord + ' 운동 방향을 바꾸는 시각은?', a: String(second ? s : r), p: { kind: 1, r: r, s: s, second: second ? 1 : 0 }, hint: hint,
      sol: [vt + ' = 0 에서 ' + Tt + ' = ' + r + ' 또는 ' + Tt + ' = ' + s, '두 시각 모두 그 앞뒤에서 속도의 부호가 바뀌므로, ' + ord + ' 운동 방향을 바꾸는 시각은 ' + Tt + ' = ' + (second ? s : r)] };
  });
  add('C6', 'dist1', 2, function () {
    var a = pick([2, -2, 2, -2, 4]), t0 = ri(1, 3), w = ri(1, 2), T = t0 + w, c = [-a * t0, a], vt = v('v') + '(' + Tt + ')', m = Math.abs(a), A1 = m * t0 * t0 / 2, A2 = m * w * w / 2;
    return { q: '수직선 위를 움직이는 점 ' + up('P') + ' 의 시각 ' + Tt + ' (' + Tt + ' ≥ 0) 에서의 속도가 ' + vt + ' = ' + poly(c, Tt) + ' 일 때, 시각 ' + Tt + ' = 0 에서 ' + Tt + ' = ' + T + ' 까지 점 ' + up('P') + ' 가 움직인 거리는?', a: String(A1 + A2), p: { c: c, T: T },
      hint: '속도의 부호가 바뀌는 시각에서 구간을 나누고, 속도가 음수인 구간은 부호를 바꿔 더해.',
      sol: [vt + ' = 0 에서 ' + Tt + ' = ' + t0 + ' 이고, 이 시각의 앞뒤에서 속도의 부호가 바뀐다.', '움직인 거리는 ' + intg(0, T, '|' + vt + '|', 'd' + Tt) + ' 이고, 이것은 속도의 그래프와 ' + Tt + '축 사이에 생기는 두 삼각형의 넓이의 합이다.',
        fr(1, 2) + ' × ' + t0 + ' × ' + m * t0 + ' + ' + fr(1, 2) + ' × ' + w + ' × ' + m * w + ' = ' + A1 + ' + ' + A2 + ' = ' + (A1 + A2)] };
  });
  add('C6', 'signed', 2, function () {
    var m = ri(1, 3), b = m + ri(1, 3), up1 = R() < .5, S1 = ri(2, 9), S2, kind = pick([0, 1]), fx = F_(X);
    do { S2 = ri(1, 9); } while (S2 === S1);
    var i1 = up1 ? S1 : -S1, i2 = up1 ? -S2 : S2, hi = up1 ? S1 : S2, lo = up1 ? S2 : S1;
    var sign = '0 ≤ ' + X + ' ≤ ' + m + ' 에서 ' + fx + (up1 ? ' ≥ 0' : ' ≤ 0') + ', ' + m + ' ≤ ' + X + ' ≤ ' + b + ' 에서 ' + fx + (up1 ? ' ≤ 0' : ' ≥ 0');
    var region = '곡선 ' + v('y') + ' = ' + fx + ' 와 ' + X + '축 및 두 직선 ' + X + ' = 0, ' + X + ' = ' + b + ' ' + ro(b) + ' 둘러싸인 부분';
    if (kind === 0) return { q: '연속함수 ' + fx + ' 가 ' + sign + ' 이고 ' + intg(0, m, fx) + ' = ' + sg(i1) + ', ' + intg(m, b, fx) + ' = ' + sg(i2) + ' 일 때, ' + region + '의 넓이는?', a: String(S1 + S2), p: { kind: 0, i1: i1, i2: i2 },
      hint: X + '축 아래쪽에 있는 부분은 정적분의 값이 음수야. 넓이는 부호를 바꿔 더해.',
      sol: ['넓이는 ' + intg(0, b, '|' + fx + '|') + ' 이므로, ' + fx + ' ≤ 0 인 구간의 정적분은 부호를 바꿔 더한다.', '따라서 넓이는 ' + S1 + ' + ' + S2 + ' = ' + (S1 + S2)] };
    return { q: '연속함수 ' + fx + ' 가 ' + sign + ' 이다. ' + region + ' 중에서 ' + X + '축의 위쪽에 있는 부분의 넓이가 ' + hi + ', 아래쪽에 있는 부분의 넓이가 ' + lo + ' 일 때, ' + intg(0, b, fx) + ' 의 값은?', a: String(i1 + i2), p: { kind: 1, i1: i1, i2: i2 },
      hint: '정적분의 값은 ' + X + '축 위쪽의 넓이에서 아래쪽의 넓이를 뺀 값이야.',
      sol: [X + '축 위쪽 부분의 정적분은 넓이 그대로이고, 아래쪽 부분의 정적분은 넓이에 ' + M + ' 부호를 붙인 값이다.', '따라서 ' + intg(0, b, fx) + ' = ' + hi + ' ' + M + ' ' + lo + ' = ' + sg(i1 + i2)] };
  });
  add('C6', 'stop', 2, function () {
    var a = pick([2, 2, 4]), t0 = ri(2, 4), v0 = a * t0, val = a * t0 * t0 / 2, vt = v('v') + '(' + Tt + ')', c = [v0, -a];
    return { q: '수직선 위를 움직이는 점 ' + up('P') + ' 의 시각 ' + Tt + ' (' + Tt + ' ≥ 0) 에서의 속도가 ' + vt + ' = ' + poly(c, Tt) + ' 일 때, 점 ' + up('P') + ' 가 출발한 뒤 운동 방향을 바꿀 때까지 움직인 거리는?', a: String(val), p: { c: c },
      hint: '운동 방향을 바꾸는 순간에는 속도가 0 이야. 그 시각까지 속도를 적분해.',
      sol: [vt + ' = 0 에서 ' + Tt + ' = ' + t0, '0 ≤ ' + Tt + ' ≤ ' + t0 + ' 에서 ' + vt + ' ≥ 0 이므로 움직인 거리는 속도를 그대로 적분한 값이다.', intg(0, t0, par(poly(c, Tt)), 'd' + Tt) + ' = ' + ev(poly([0, v0, -a / 2], Tt), 0, t0) + ' = ' + M + a * t0 * t0 / 2 + ' + ' + v0 * t0 + ' = ' + val] };
  });
  add('P1', 'rev', 1, function () {
    var kind = pick([0, 1, 2, 2]), N = v('n'), Rv = v('r'), n, r, val;
    if (kind === 0) {
      n = ri(3, 9); val = n * n;
      return { q: cnr(N, 2, 'Π') + ' = ' + val + jo(val, ' 을', ' 를') + ' 만족시키는 자연수 ' + N + ' 의 값은?', a: String(n), p: { kind: 0, val: val },
        hint: '중복순열의 수는 ' + cnr(N, Rv, 'Π') + ' = ' + N + sup(Rv) + ' 이야.', sol: [cnr(N, 2, 'Π') + ' = ' + N + sup(2) + ' = ' + val, N + ' 은 자연수이므로 ' + N + ' = ' + n] };
    }
    if (kind === 1) {
      n = pick([2, 2, 3]); r = n === 2 ? ri(3, 6) : ri(2, 4); val = Math.pow(n, r);
      return { q: cnr(n, Rv, 'Π') + ' = ' + val + jo(val, ' 을', ' 를') + ' 만족시키는 자연수 ' + Rv + ' 의 값은?', a: String(r), p: { kind: 1, n: n, val: val },
        hint: '중복순열의 수는 ' + cnr(N, Rv, 'Π') + ' = ' + N + sup(Rv) + ' 이야.', sol: [cnr(n, Rv, 'Π') + ' = ' + n + sup(Rv) + ' = ' + val, val + ' = ' + n + sup(r) + ' 이므로 ' + Rv + ' = ' + r] };
    }
    n = ri(2, 5); r = ri(2, 5);
    return { q: cnr(n, r, 'H') + ' = ' + cnr(N, r) + jo(r, ' 을', ' 를') + ' 만족시키는 자연수 ' + N + ' 의 값은?', a: String(n + r - 1), p: { kind: 2, n: n, r: r },
      hint: '중복조합의 수는 ' + cnr(N, Rv, 'H') + ' = ' + cnr(N + ' + ' + Rv + ' ' + M + ' 1', Rv) + ' 로 바꿔 계산해.', sol: [cnr(n, r, 'H') + ' = ' + cnr(n + ' + ' + r + ' ' + M + ' 1', r) + ' = ' + cnr(n + r - 1, r), '따라서 ' + N + ' = ' + (n + r - 1)] };
  });
  add('P1', 'mail', 1, function () {
    var kind = pick([0, 1, 2]), n, r, q, why;
    if (kind === 0) { n = ri(2, 4); r = ri(2, 3); q = '서로 다른 편지 ' + r + '통을 서로 다른 우체통 ' + n + '개에 넣는 경우의 수는? (단, 한 우체통에 여러 통을 넣을 수 있다.)'; why = '편지마다 넣을 우체통을 ' + n + '개 가운데 하나씩 고른다.'; }
    else if (kind === 1) { n = 3; r = ri(2, 4); q = r + '명이 가위바위보를 한 번 할 때, 나올 수 있는 모든 경우의 수는?'; why = '사람마다 가위, 바위, 보 3가지 가운데 하나를 낸다.'; }
    else { n = 2; r = ri(3, 6); q = '○ 또는 ✕ 로 답하는 문제 ' + r + '개에 모두 답하는 경우의 수는?'; why = '문제마다 ○, ✕ 2가지 가운데 하나를 고른다.'; }
    var val = Math.pow(n, r);
    return { q: q, a: String(val), p: { n: n, r: r },
      hint: '고르는 일을 ' + r + '번 되풀이하고, 앞에서 고른 것을 다시 골라도 돼. 중복순열이야.',
      sol: [why, '서로 다른 ' + n + '개에서 중복을 허락하여 ' + r + '개를 뽑아 나열하는 중복순열이므로 ' + cnr(n, r, 'Π') + ' = ' + n + sup(r) + ' = ' + val] };
  });
  add('P2', 'csum', 1, function () {
    var n = pick([4, 5, 6, 7, 8, 10]), val = Math.pow(2, n), back = R() < .4, N = v('n'), hint = '(1 + ' + X + ')' + sup(N) + ' 의 전개식에 ' + X + ' = 1 을 넣어 봐.';
    if (back) { n = Math.min(n, 8); val = Math.pow(2, n);
      return { q: cnr(N, 0) + ' + ' + cnr(N, 1) + ' + ' + cnr(N, 2) + ' + … + ' + cnr(N, N) + ' = ' + val + jo(val, ' 을', ' 를') + ' 만족시키는 자연수 ' + N + ' 의 값은?', a: String(n), p: { n: n, back: 1, val: val }, hint: hint,
        sol: ['(1 + ' + X + ')' + sup(N) + ' 의 전개식에 ' + X + ' = 1 을 넣으면 ' + cnr(N, 0) + ' + ' + cnr(N, 1) + ' + … + ' + cnr(N, N) + ' = 2' + sup(N), '2' + sup(N) + ' = ' + val + ' = 2' + sup(n) + ' 이므로 ' + N + ' = ' + n] }; }
    return { q: dotted(upto(0, n, function (i) { return cnr(n, i); }), ' + ', 3) + ' 의 값은?', a: String(val), p: { n: n, back: 0, val: val }, hint: hint,
      sol: ['주어진 식은 (1 + ' + X + ')' + sup(n) + ' 의 전개식의 계수를 모두 더한 값이다.', '전개식에 ' + X + ' = 1 을 넣으면 (1 + 1)' + sup(n) + ' = 2' + sup(n) + ' = ' + val] };
  });
  add('P2', 'pas', 1, function () {
    var n = ri(4, 9), r = ri(1, n - 2), N = v('n');
    return { q: cnr(n, r) + ' + ' + cnr(n, r + 1) + ' = ' + cnr(N, r + 1) + ' 을 만족시키는 자연수 ' + N + ' 의 값은?', a: String(n + 1), p: { n: n, r: r },
      hint: '파스칼의 삼각형에서 이웃하는 두 수의 합은 그 두 수의 아래쪽 중앙에 있는 수야.',
      sol: ['파스칼의 삼각형에서 이웃하는 두 수의 합은 그 두 수의 아래쪽 중앙에 있는 수와 같으므로 ' + cnr(n, r) + ' + ' + cnr(n, r + 1) + ' = ' + cnr(n + 1, r + 1), '따라서 ' + N + ' = ' + (n + 1)] };
  });
  add('P3', 'stat', 1, function () {
    // 통계적 확률: 시행 N번 가운데 사건이 r번 일어났다 → 상대도수 r/N 을 약분한다. [N, r] 은 약분이 암산으로 되는 것만 골라 적었다.
    var o = pick([
      { nr: [[100, 70], [100, 75], [100, 80], [100, 90], [200, 140], [200, 150], [200, 160], [200, 180]],
        q: function (N, r) { return '어느 농장에서 씨앗 ' + N + '개를 심었더니 ' + r + '개에서 싹이 텄다. 같은 조건에서 씨앗 한 개를 심을 때, 싹이 틀 확률은?'; }, w: '심은 씨앗의 수', e: '싹이 튼 씨앗의 수' },
      { nr: [[100, 60], [100, 70], [100, 75], [100, 80], [200, 120], [200, 140], [200, 150], [200, 160]],
        q: function (N, r) { return '어느 농구 선수가 자유투를 ' + N + '번 던져 ' + r + '번 성공하였다. 이 선수가 자유투를 한 번 던질 때, 성공할 확률은?'; }, w: '던진 횟수', e: '성공한 횟수' },
      { nr: [[100, 55], [100, 60], [200, 110], [200, 120], [500, 300], [1000, 600]],
        q: function (N, r) { return '윷짝 한 개를 ' + N + '번 던졌더니 평평한 면이 ' + r + '번 나왔다. 이 윷짝을 한 번 던질 때, 평평한 면이 나올 확률은?'; }, w: '던진 횟수', e: '평평한 면이 나온 횟수' },
      { nr: [[200, 2], [200, 4], [500, 5], [500, 10], [1000, 2], [1000, 5], [1000, 10], [1000, 20]],
        q: function (N, r) { return '어느 공장의 제품 ' + N + '개를 조사하였더니 불량품이 ' + r + '개였다. 이 공장의 제품 한 개를 임의로 택할 때, 불량품일 확률은?'; }, w: '조사한 제품의 수', e: '불량품의 수' }
    ]);
    var f = pick(o.nr), N = f[0], r = f[1], val = Q(r, N);
    return { q: o.q(N, r), a: qs(val), p: { N: N, r: r },
      hint: '(통계적 확률) = (사건이 일어난 횟수) ÷ (시행 횟수) 야.',
      sol: [o.w + '는 ' + N + ', ' + o.e + '는 ' + r + ' 이다.', '시행 횟수가 충분히 크므로 상대도수를 확률로 쓴다. 구하는 확률은 ' + fr(r, N) + ' = ' + fq(val)] };
  });
  add('P3', 'card', 1, function () {
    var N = pick([10, 12, 15, 20]), PR = [2, 3, 5, 7, 11, 13, 17, 19];
    var o = pick([{ t: '소수', f: function (x) { return PR.indexOf(x) >= 0; } }, { t: '3 의 배수', f: function (x) { return x % 3 === 0; } }, { t: '4 의 배수', f: function (x) { return x % 4 === 0; } }, { t: '5 의 배수', f: function (x) { return x % 5 === 0; } }, { t: N + ' 의 약수', f: function (x) { return N % x === 0; } }]);
    var hit = []; for (var x = 1; x <= N; x++) if (o.f(x)) hit.push(x);
    var val = Q(hit.length, N);
    return { q: '1 부터 ' + N + ' 까지의 자연수가 하나씩 적힌 ' + N + '장의 카드 중에서 임의로 한 장을 뽑을 때, 카드에 적힌 수가 ' + o.t + '일 확률은?', a: qs(val), p: { N: N, t: o.t },
      hint: '(확률) = (그 사건이 일어나는 경우의 수) ÷ (모든 경우의 수) 야.',
      sol: [o.t + '인 수는 ' + hit.join(', ') + ' 의 ' + hit.length + '개이다.', '모든 경우의 수는 ' + N + ' 이므로 구하는 확률은 ' + fr(hit.length, N) + (val.d !== N ? ' = ' + fq(val) : '')] };
  });
  add('P4', 'indp', 1, function () {
    // 둘 가운데 하나는 분자가 1 인 분수로 둔다. 거꾸로 P(B) 를 구할 때는 나누는 쪽 P(A) 가 분자 1 이다.
    var back = R() < .4, a, b, ab; do { a = pick([Q(1, 2), Q(1, 3), Q(2, 3), Q(1, 4), Q(3, 4), Q(2, 5)]); b = pick([Q(1, 2), Q(1, 3), Q(2, 3), Q(1, 5), Q(3, 5)]); } while (back ? a.n > 1 : a.n > 1 && b.n > 1); ab = qmul(a, b);
    return { q: '두 사건 A, B 가 서로 독립이고 P(A) = ' + fq(a) + ', ' + (back ? 'P(A ∩ B) = ' + fq(ab) + ' 일 때, P(B) 의 값은?' : 'P(B) = ' + fq(b) + ' 일 때, P(A ∩ B) 의 값은?'), a: qs(back ? b : ab), p: { a: a, b: b, back: back ? 1 : 0 },
      hint: '두 사건이 서로 독립이면 P(A ∩ B) = P(A)P(B) 야.',
      sol: ['두 사건이 서로 독립이므로 P(A ∩ B) = P(A)P(B)', back ? '따라서 P(B) = ' + fq(ab) + ' ÷ ' + fq(a) + ' = ' + fq(b) : '따라서 P(A ∩ B) = ' + fq(a) + ' × ' + fq(b) + ' = ' + fq(ab)] };
  });
  add('P5', 'sumone', 1, function () {
    var d = pick([4, 5, 6, 8, 10]), p1 = ri(1, d - 2), p3 = ri(1, d - p1 - 1), p2 = d - p1 - p3, Xv = v('X'), A = v('a'), kind = pick([0, 0, 1]);
    var PX = function (k) { return 'P(' + Xv + ' = ' + k + ')'; }, head = '확률변수 ' + Xv + ' 가 가지는 값이 1, 2, 3 이고 ';
    if (kind === 0) return { q: '확률변수 ' + Xv + ' 의 확률분포가 다음 표와 같을 때, 상수 ' + A + ' 의 값은?', a: qs(Q(p2, d)), p: { kind: 0, d: d, p1: p1, p3: p3 }, g: ptab([1, 2, 3], [Q(p1, d), 'a', Q(p3, d)]),
      hint: '확률변수가 가지는 모든 값의 확률을 더하면 1 이야.',
      sol: ['확률의 합은 1 이므로 ' + fq(Q(p1, d)) + ' + ' + A + ' + ' + fq(Q(p3, d)) + ' = 1', '따라서 ' + A + ' = 1 ' + M + ' ' + fq(Q(p1, d)) + ' ' + M + ' ' + fq(Q(p3, d)) + ' = ' + fq(Q(p2, d))] };
    return { q: head + PX(1) + ' = ' + fq(Q(p1, d)) + ' 일 때, P(' + Xv + ' ≥ 2) 의 값은?', a: qs(Q(d - p1, d)), p: { kind: 1, d: d, p1: p1, p3: p3 },
      hint: '확률변수가 가지는 모든 값의 확률을 더하면 1 이야.',
      sol: ['확률의 합은 1 이므로 P(' + Xv + ' ≥ 2) = 1 ' + M + ' ' + PX(1), '따라서 P(' + Xv + ' ≥ 2) = 1 ' + M + ' ' + fq(Q(p1, d)) + ' = ' + fq(Q(d - p1, d))] };
  });
  add('P6', 'xbar', 1, function () {
    var n = pick([3, 4]), xs, s, i;
    do { xs = []; s = 0; for (i = 0; i < n; i++) { var x = ri(1, 9); xs.push(x); s += x; } } while (s % n || xs.every(function (x) { return x === xs[0]; }));
    return { q: '어느 모집단에서 임의추출한 크기가 ' + n + ' 인 표본이 ' + xs.join(', ') + ' 일 때, 표본평균 ' + v('X̄') + ' 의 값은?', a: String(s / n), p: { xs: xs },
      hint: '표본평균은 표본의 값을 모두 더해 표본의 크기로 나눈 값이야.',
      sol: [v('x̄') + ' = ' + fr(xs.join(' + '), n) + ' = ' + fr(s, n) + ' = ' + s / n] };
  });
  add('P6', 'phat1', 1, function () {
    var n = pick([50, 100, 200, 400]), w = pick([['어느 지역의 주민', '명', '어떤 정책에 찬성하였다', [2, 3, 4, 6, 7, 8], '이 정책에 찬성하는 주민의'], ['어느 학교의 학생', '명', '자전거로 통학한다고 답하였다', [1, 2, 3, 4], '자전거로 통학하는 학생의'], ['어느 공장의 제품', '개', '불량품이었다', [1, 1, 2], '불량품의']]), k = pick(w[3]) * n / 10, val = Q(k, n), person = w[1] === '명';
    return { q: w[0] + ' 중에서 ' + n + w[1] + (person ? '을' : '를') + ' 임의추출하여 조사하였더니 ' + k + w[1] + (person ? '이 ' : '가 ') + w[2] + '. 이때 ' + w[4] + ' 표본비율 ' + PH + ' 의 값은?', a: qs(val), p: { n: n, k: k },
      hint: '표본비율은 (그 특성을 갖는 대상의 개수) ÷ (표본의 크기) 야.',
      sol: [PH + ' = ' + fr(k, n) + ' = ' + fq(val)] };
  });
  // ══════════ 눈으로 보고 암산으로 푸는 유형 끝 ══════════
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
    if (c.k === 'f') return typeof c.f === 'function' ? +c.f(x) : NaN;   /* 개념 공부의 그림에서만 쓴다(저장되는 자료에는 함수가 들어갈 수 없다) */
    if (c.k === 'seg') { var P = Array.isArray(c.p) ? c.p : []; for (var i = 0; i + 3 < P.length; i += 2) { var xa = fnum(P[i]), xb = fnum(P[i + 2]); if (x >= xa && x <= xb && xb > xa) return fnum(P[i + 1]) + (fnum(P[i + 3]) - fnum(P[i + 1])) * (x - xa) / (xb - xa); } return NaN; }
    return NaN;
  }
  /* 그래프가 아닌 그림 둘. 글은 짧은 글뿐이고 fesc 를 거친다.
     g.tb = [[칸, …], …] 표('1/4' 처럼 '/' 가 있으면 세로 분수, '|' 는 줄바꿈), g.un = 표 위 오른쪽에 쓰는 단위
     g.rd = [가로 칸 수, 세로 칸 수] 도로망(왼쪽 아래가 A, 오른쪽 위가 B) */
  var FINK = '#221d3d', FSER = 'font-family="LimitMath,\'Times New Roman\',LimitSerif,serif"', FHAN = 'font-family="LimitSerif,serif"';
  function fline(a, b, c, d, w) { return '<line x1="' + a + '" y1="' + b + '" x2="' + c + '" y2="' + d + '" stroke="' + FINK + '" stroke-width="' + w + '"/>'; }
  function fword(x, y, s, z, anc) {      // 글 한 줄: 변수는 기울이고 P( ) 의 P 는 곧게 쓴다
    var h = fesc(s).replace(/[A-Za-z]/g, function (c, i, t) { return c === 'P' && t.charAt(i + 1) === '(' ? c : '<tspan font-style="italic">' + c + '</tspan>'; });
    return '<text x="' + x + '" y="' + y + '" font-size="' + z + '" text-anchor="' + (anc || 'middle') + '" fill="' + FINK + '" ' + (/[가-힣]/.test(s) ? FHAN : FSER) + '>' + h + '</text>';
  }
  function figtab(g) {
    var R = g.tb.slice(0, 6).filter(Array.isArray).map(function (r) { return r.slice(0, 8).map(function (s) { return String(s === null || s === undefined ? '' : s).slice(0, 24); }); });
    var nc = R.reduce(function (m, r) { return Math.max(m, r.length); }, 0), W = 300, top = g.un ? 20 : 1, o = [], need = [], xs = [1], ys = [top], i, j, H; if (!R.length || nc < 2) return '';
    var wd = function (s) { return s.split('|').reduce(function (m, l) { var w = 0, f = l.split('/'), k, c; if (f.length === 2) return Math.max(m, Math.max(f[0].length, f[1].length) * 8 + 4); for (k = 0; k < l.length; k++) { c = l.charAt(k); w += c >= '가' ? 13 : c === ' ' ? 4 : /[()]/.test(c) ? 5 : 8; } return Math.max(m, w); }, 0); };
    for (j = 0; j < nc; j++) need.push(R.reduce(function (m, r) { return Math.max(m, wd(r[j] || '')); }, 0));
    var mid = Math.max.apply(null, need.slice(1, nc - 1).concat(0)); need = need.map(function (w, k) { return k && k < nc - 1 ? mid : w; });      // 가운데 칸들은 너비를 같게
    var ex = (W - 2 - need.reduce(function (a, b) { return a + b; }, 0)) / nc; for (j = 0; j < nc; j++) xs.push(Math.round((xs[j] + need[j] + ex) * 10) / 10);
    for (i = 0; i < R.length; i++) ys.push(ys[i] + (R[i].some(function (s) { return s.indexOf('/') > 0; }) ? 42 : R[i].some(function (s) { return s.indexOf('|') > 0; }) ? 42 : 29));
    H = ys[R.length] + 1;
    o.push('<rect x="1" y="' + top + '" width="' + (xs[1] - 1) + '" height="' + (H - 1 - top) + '" fill="rgba(74,64,160,.1)"/>'); if (/[가-힣]/.test(R[0][1] || '')) o.push('<rect x="' + xs[1] + '" y="' + top + '" width="' + (W - 1 - xs[1]) + '" height="' + (ys[1] - top) + '" fill="rgba(74,64,160,.1)"/>');
    if (g.un) o.push(fword(W - 2, 13, g.un, 12, 'end'));
    for (i = 0; i <= R.length; i++) o.push(fline(1, ys[i], W - 1, ys[i], i && i < R.length ? .7 : 1.3));
    for (j = 0; j <= nc; j++) o.push(fline(j === nc ? W - 1 : xs[j], top, j === nc ? W - 1 : xs[j], H - 1, j && j < nc ? .7 : 1.3));
    R.forEach(function (r, a) {
      r.forEach(function (s, b) {
        var x = Math.round((xs[b] + (b === nc - 1 ? W - 1 : xs[b + 1])) * 5) / 10, y = (ys[a] + ys[a + 1]) / 2, z = /[가-힣]/.test(s) ? 13 : 15, f = s.split('/'), l = s.split('|');
        if (f.length === 2) { var w = Math.max(f[0].length, f[1].length) * 7.5 + 3; o.push(fword(x, y - 4, f[0], 14), fline(Math.round((x - w / 2) * 10) / 10, y, Math.round((x + w / 2) * 10) / 10, y, .9), fword(x, y + 13.5, f[1], 14)); }
        else l.forEach(function (t, k) { o.push(fword(x, Math.round((y + z * .36 + (k - (l.length - 1) / 2) * 16) * 10) / 10, t, z)); });
      });
    });
    return '<svg class="fig" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" role="img" aria-label="표">' + o.join('') + '</svg>';
  }
  function figroad(g) {
    var m = Math.max(1, Math.min(8, Math.round(fnum(g.rd[0], 1)))), n = Math.max(1, Math.min(6, Math.round(fnum(g.rd[1], 1)))), cx = Math.min(48, Math.floor(208 / m)), cy = Math.min(32, Math.floor(104 / n)), X0 = 30, Y0 = 22, X1 = X0 + m * cx, Y1 = Y0 + n * cy, W = X1 + 30, H = Y1 + 22, o = [], k;
    for (k = 0; k <= m; k++) o.push(fline(X0 + k * cx, Y0, X0 + k * cx, Y1, 1.6));
    for (k = 0; k <= n; k++) o.push(fline(X0, Y0 + k * cy, X1, Y0 + k * cy, 1.6));
    [[X0, Y1, 'A', X0 - 13, Y1 + 13], [X1, Y0, 'B', X1 + 13, Y0 - 5]].forEach(function (p) { o.push('<circle cx="' + p[0] + '" cy="' + p[1] + '" r="4" fill="' + FINK + '"/><text x="' + p[3] + '" y="' + p[4] + '" font-size="16" text-anchor="middle" fill="' + FINK + '" ' + FSER + '>' + p[2] + '</text>'); });
    return '<svg class="fig" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" role="img" aria-label="도로망">' + o.join('') + '</svg>';
  }
  function fig(g, ov) {
    if (g && Array.isArray(g.tb)) return figtab(g); if (g && Array.isArray(g.rd)) return figroad(g);
    if (!g || !Array.isArray(g.x) || !Array.isArray(g.y)) return '';
    var x0 = fnum(g.x[0]), x1 = fnum(g.x[1], 1), y0 = fnum(g.y[0]), y1 = fnum(g.y[1], 1); if (!(x1 > x0) || !(y1 > y0) || x1 - x0 > 40 || y1 - y0 > 40) return '';
    var W = 280, mL = 18, mR = 22, mT = 20, mB = 20, sx = (W - mL - mR) / (x1 - x0), sy = g.uy ? Math.min(g.tall ? 240 : 90, Math.max(6, fnum(g.uy, sx))) : sx; /* 작은 화면에서 숫자판 위에 들어가도록 키를 누른다. tall: 1 은 개념 공부 그림에서만 쓴다 */ if (!g.tall && (y1 - y0) * sy > 176) sy = Math.max(24, 176 / (y1 - y0)); var H = Math.round(mT + mB + (y1 - y0) * sy);
    var r1 = function (n) { return Math.round(n * 10) / 10; }, PX = function (x) { return r1(mL + (x - x0) * sx); }, PY = function (y) { return r1(mT + (y1 - y) * sy); };
    var ink = '#221d3d', o = [], i, j, id = 'fg' + (++FIGN), F = "font-family=\"LimitMath,'Times New Roman','Noto Serif KR',serif\"";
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
    /* 덧그림: 개념 공부에서 화살표·색칠을 얹을 때 쓴다. 눈금 좌표를 화면 좌표로 바꾸는 PX·PY 를 넘겨준다 */
    if (typeof ov === 'function') { try { o.push(ov(PX, PY, W, H)); } catch (e) { } }
    return '<svg class="fig" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" role="img" aria-label="그래프">' + o.join('') + '</svg>';
  }
  var PI = 'π';
  function jo(n, a, b) { return [1, 1, 0, 1, 0, 0, 1, 1, 1, 0][Math.abs(Math.round(+n)) % 10] ? a : b; }   // 3 을 · 2 를, 1 이 · 2 가
  function pm(n) { return n < 0 ? ' ' + M + ' ' + (-n) : ' + ' + n; }                 // 식 뒤에 붙이는 ± 상수
  function xm(p) { return p === 0 ? X : p > 0 ? X + ' ' + M + ' ' + p : X + ' + ' + (-p); } // x − p

  // ── 지수함수와 로그함수 ──
  add('A2', 'gexp', 1, function () {
    var o = pick([['2', 2, 2, 4], ['2', 2, 1, 2], ['3', 3, 1, 3], ['1/2', .5, -2, 4], ['1/2', .5, -1, 2], ['1/3', 1 / 3, -1, 3], ['1/4', .25, -1, 4], ['4', 4, 1, 4]]), px = o[2], py = o[3], A = v('a');
    return { q: '그림과 같이 함수 ' + v('y') + ' = ' + A + sup(X) + ' 의 그래프가 점 ' + up('A') + ' 를 지날 때, 양수 ' + A + ' 의 값은? (단, ' + A + ' ≠ 1)', a: o[0], p: { a: o[0], px: px },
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
  add('A2', 'gloga', 1, function () {
    // [답, 그릴 밑, 점의 x좌표, 점의 y좌표]
    var o = pick([['2', 2, 2, 1], ['2', 2, 4, 2], ['3', 3, 3, 1], ['4', 4, 4, 1], ['1/2', .5, 2, -1], ['1/2', .5, 4, -2], ['1/3', 1 / 3, 3, -1], ['1/4', .25, 4, -1]]), px = o[2], py = o[3], A = v('a');
    return { q: '그림과 같이 함수 ' + v('y') + ' = ' + ln(A, X) + ' 의 그래프가 점 ' + up('A') + ' 를 지날 때, 양수 ' + A + ' 의 값은? (단, ' + A + ' ≠ 1)', a: o[0], p: { px: px, py: py },
      g: { x: [-1, 6], y: [-3, 3], uy: 28, c: [{ k: 'log', b: o[1] }], d: [[px, 0, px, py], [0, py, px, py]], p: [[px, py, 1, 'A', py > 0 ? -9 : 9, -6]] },
      hint: '점 ' + up('A') + ' 의 좌표를 그래프에서 읽고, 로그의 정의를 써서 지수의 식으로 바꿔.',
      sol: ['그래프에서 점 ' + up('A') + ' 의 좌표는 (' + px + ', ' + sg(py) + ') 이다.', py === 1 ? ln(A, px) + ' = 1 에서 ' + A + ' = ' + px : ln(A, px) + ' = ' + sg(py) + ' 에서 ' + A + sup(sg(py)) + ' = ' + px + ' 이고 ' + A + ' &gt; 0 이므로 ' + A + ' = ' + amk(o[0])] };
  });
  add('A2', 'glog', 2, function () {
    var p = pick([-2, -1, 1]), q = ri(-1, 2), P = v('p'), Qv = v('q'), K = p + 8, f = v('f');
    return { q: '함수 ' + f + '(' + X + ') = ' + ln(2, par(X + ' ' + M + ' ' + P)) + ' + ' + Qv + ' 의 그래프와 그 점근선(점선)이 그림과 같다. 그래프가 점 ' + up('A') + ' 를 지날 때, ' + f + '(' + K + ') 의 값은? (단, ' + P + ', ' + Qv + ' 는 상수)', a: String(q + 3), p: { p: p, q: q },
      g: { x: [Math.min(p - 1, -1), p + 6], y: [q - 3, q + 4], c: [{ k: 'log', b: 2, p: p, q: q }], d: [[p, q - 3.3, p, q + 4.3], [p + 4, 0, p + 4, q + 2], [0, q + 2, p + 4, q + 2]], p: [[p + 4, q + 2, 1, 'A', -8, -7]] },
      hint: '점근선이 직선 ' + X + ' = ' + P + ' 야. 세로 점선의 위치에서 ' + P + ' 를 읽고, 점 ' + up('A') + ' 의 좌표를 식에 넣어.',
      sol: ['점근선이 직선 ' + X + ' = ' + sg(p) + ' 이므로 ' + P + ' = ' + sg(p), '그래프가 점 ' + up('A') + '(' + sg(p + 4) + ', ' + sg(q + 2) + ') ' + jo(q + 2, '을', '를') + ' 지나므로 ' + ln(2, 4) + ' + ' + Qv + ' = ' + sg(q + 2) + ' 에서 ' + Qv + ' = ' + sg(q),
        f + '(' + K + ') = ' + ln(2, 8) + (q ? pm(q) : '') + ' = ' + sg(q + 3)] };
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
    return { q: '0 ≤ ' + X + ' ≤ 2' + PI + ' 에서 함수 ' + v('y') + ' = ' + A + ' ' + fn + ' ' + Bv + X + ' + ' + Cv + ' 의 그래프가 그림과 같을 때, 두 양수 ' + A + ', ' + Bv + ' 와 상수 ' + Cv + ' 에 대하여 2' + A + ' + ' + Bv + ' + ' + Cv + ' 의 값은?', a: String(2 * a + b + c), p: { a: a, b: b, c: c, cs: cs },
      g: { x: [0, n], y: [Math.min(-1, c - a - 1), Math.max(1, c + a + 1)], uy: 24, xt: trigTicks(b), c: [{ k: fn, A: a, n: 1, D: c, pd: 2, d: [0, n] }], d: d },
      hint: '최댓값과 최솟값에서 ' + A + ', ' + Cv + ' 를, 같은 모양이 되풀이되는 간격(주기)에서 ' + Bv + ' 를 읽어.',
      sol: ['최댓값이 ' + sg(c + a) + ', 최솟값이 ' + sg(c - a) + ' 이므로 ' + A + ' + ' + Cv + ' = ' + sg(c + a) + ', ' + M + A + ' + ' + Cv + ' = ' + sg(c - a) + ' 에서 ' + A + ' = ' + a + ', ' + Cv + ' = ' + sg(c),
        '주기가 ' + T + ' 이므로 ' + fr('2' + PI, Bv) + ' = ' + T + ' 에서 ' + Bv + ' = ' + b, '2' + A + ' + ' + Bv + ' + ' + Cv + ' = ' + sg(2 * a + b + c)] };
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
  /* ineq: 함수의 극한 단원은 구간을 배우기 전이라 부등식으로 쓴다(2027-01-01 민우) */
  function dom(G2, ineq) { return (ineq ? sg(G2.x0) + ' ≤ ' + X + ' ≤ ' + G2.x1 : '닫힌구간 [' + sg(G2.x0) + ', ' + G2.x1 + ']') + ' 에서 정의된 함수 ' + v('y') + ' = ' + v('f') + '(' + X + ') 의 그래프가 그림과 같다. '; }
  add('C1', 'glim', 1, function () {
    var a = pick([-1, -2]), b = pick([1, 2]), G2 = brokenGraph(a, b), f = v('f') + '(' + X + ')';
    return { q: dom(G2, 1) + lim(X + '→' + sg(a) + '+', f) + ' + ' + lim(X + '→' + b + M, f) + ' 의 값은?', a: String(G2.M0 + G2.M1), p: { a: a, b: b }, g: G2.g,
      hint: X + ' → ' + sg(a) + '+ 는 ' + X + ' = ' + sg(a) + ' 의 오른쪽에서, ' + X + ' → ' + b + M + ' 는 ' + X + ' = ' + b + ' 의 왼쪽에서 다가가는 거야. 점이 채워졌는지는 극한과 상관없어.',
      sol: [X + ' = ' + sg(a) + ' 의 오른쪽에서 그래프를 따라가면 ' + lim(X + '→' + sg(a) + '+', f) + ' = ' + sg(G2.M0), X + ' = ' + b + ' 의 왼쪽에서 그래프를 따라가면 ' + lim(X + '→' + b + M, f) + ' = ' + sg(G2.M1), '따라서 구하는 값은 ' + sg(G2.M0) + ' + ' + pn(G2.M1) + ' = ' + sg(G2.M0 + G2.M1)] };
  });
  add('C1', 'glim2', 2, function () {
    var a = pick([-1, -2]), b = pick([1, 2]), G2 = brokenGraph(a, b), f = v('f') + '(' + X + ')', ans = G2.L1 + G2.fb + G2.R0;
    return { q: dom(G2, 1) + lim(X + '→' + sg(a) + M, f) + ' + ' + v('f') + '(' + b + ') + ' + lim(X + '→' + b + '+', f) + ' 의 값은?', a: String(ans), p: { a: a, b: b }, g: G2.g,
      hint: '극한은 다가가는 쪽의 선을 따라가서 읽고, 함숫값 ' + v('f') + '(' + b + ') ' + jo(b, '은', '는') + ' 채워진 점의 높이로 읽어.',
      sol: [X + ' = ' + sg(a) + ' 의 왼쪽에서 그래프를 따라가면 ' + lim(X + '→' + sg(a) + M, f) + ' = ' + sg(G2.L1), X + ' = ' + b + ' 에서 채워진 점의 높이가 ' + sg(G2.fb) + ' 이므로 ' + v('f') + '(' + b + ') = ' + sg(G2.fb) + ', 오른쪽에서 따라가면 ' + lim(X + '→' + b + '+', f) + ' = ' + sg(G2.R0),
        '따라서 구하는 값은 ' + sg(G2.L1) + ' + ' + pn(G2.fb) + ' + ' + pn(G2.R0) + ' = ' + sg(ans)] };
  });
  add('C2', 'gcont', 3, function () {
    var o = pick([[-1, 2], [-2, 1], [-2, 2], [-1, 3], [-3, 1]]), a = o[0], b = o[1], G2 = brokenGraph(a, b), A = v('a'), Bv = v('b'), f = v('f') + '(' + X + ')', s = -(a + b), pr = a * b, op = b === 1 ? 1 : a === -1 ? 0 : ri(0, 1), ps = op ? ' ' + M + ' ' : ' + ', val = op ? s - pr : s + pr;      // 끊어진 곳이 1 이면 a + b, −1 이면 a − b 가 한 곳만 보고도 나와 버린다
    return { q: dom(G2) + '함수 (' + X + sup(2) + ' + ' + A + X + ' + ' + Bv + ')' + f + ' 가 이 구간에서 연속이 되도록 하는 두 상수 ' + A + ', ' + Bv + ' 에 대하여 ' + A + ps + Bv + ' 의 값은?', a: String(val), p: { a: a, b: b, op: op }, g: G2.g,
      hint: f + ' 가 끊어진 곳을 그래프에서 찾아. 그곳에서 이차식의 값이 0 이면 곱은 연속이 돼.',
      sol: [f + ' 는 ' + X + ' = ' + sg(a) + ', ' + X + ' = ' + b + ' 에서만 불연속이고, 두 곳 모두 좌극한과 우극한이 서로 다르다.', '곱이 연속이려면 ' + X + ' = ' + sg(a) + ', ' + X + ' = ' + b + ' 에서 이차식의 값이 0 이어야 하므로 ' + X + sup(2) + ' + ' + A + X + ' + ' + Bv + ' = (' + xm(a) + ')(' + xm(b) + ')',
        '전개하면 ' + poly([pr, s, 1]) + ' 이므로 ' + A + ' = ' + sg(s) + ', ' + Bv + ' = ' + sg(pr) + ' 이고 ' + A + ps + Bv + ' = ' + sg(val)] };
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
    return { q: sg(x0) + ' ≤ ' + X + ' ≤ ' + x1 + ' 에서 정의된 함수 ' + v('y') + ' = ' + f + ' 의 그래프가 그림과 같다. ' + sg(x0) + ' &lt; ' + X + ' &lt; ' + x1 + ' 에서 함수 ' + f + ' 가 불연속이 되는 모든 ' + X + ' 의 값의 합은?', a: String(a + b), p: { a: a, b: b, c: c },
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
    return { q: '미분가능한 함수 ' + f + '(' + X + ') 에 대하여 그림과 같이 곡선 ' + v('y') + ' = ' + f + '(' + X + ') 위의 점 ' + up('A') + ' 에서의 접선 ' + v('l') + ' 이 점 ' + up('B') + ' 를 지난다. ' + f + "′(" + sg(T.t) + ') 의 값은?', a: String(T.s), p: { t: T.t, s: T.s, bx: T.bx }, g: T.g,
      hint: f + "′(" + sg(T.t) + ') ' + jo(T.t, '은', '는') + ' 점 ' + up('A') + ' 에서의 접선의 기울기야. 두 점 ' + up('A') + ', ' + up('B') + ' 의 좌표를 읽어 기울기를 구해.',
      sol: [f + "′(" + sg(T.t) + ') ' + jo(T.t, '은', '는') + ' ' + X + ' 좌표가 ' + sg(T.t) + ' 인 점 ' + up('A') + ' 에서의 접선 ' + v('l') + ' 의 기울기이다.', '직선 ' + v('l') + ' 이 두 점 ' + up('A') + '(' + sg(T.t) + ', ' + sg(T.ft) + '), ' + up('B') + '(' + sg(T.bx) + ', ' + sg(T.by) + ') ' + jo(T.by, '을', '를') + ' 지나므로 기울기는 ' + fr(sg(T.ft) + ' ' + M + ' ' + pn(T.by), sg(T.t) + ' ' + M + ' ' + pn(T.bx)) + ' = ' + sg(T.s)] };
  });
  add('C3', 'gprod', 3, function () {
    var T; do { T = tangFig(); } while (T.t === 0); var f = v('f'), gg = v('g'), ans = T.ft + T.t * T.s;
    return { q: '미분가능한 함수 ' + f + '(' + X + ') 에 대하여 그림과 같이 곡선 ' + v('y') + ' = ' + f + '(' + X + ') 위의 점 ' + up('A') + ' 에서의 접선 ' + v('l') + ' 이 점 ' + up('B') + ' 를 지난다. 함수 ' + gg + '(' + X + ') = ' + X + f + '(' + X + ') 에 대하여 ' + gg + "′(" + sg(T.t) + ') 의 값은?', a: String(ans), p: { t: T.t, s: T.s, bx: T.bx }, g: T.g,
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
      sol = [fp + ' = 0 인 ' + X + ' 는 ' + sg(Math.min(p, q)) + ', ' + sg(Math.max(p, q)) + ' 이다.', X + ' = ' + sg(q) + ' 에서는 그래프가 ' + X + '축에 닿기만 하여 좌우에서 ' + fp + ' 의 부호가 바뀌지 않으므로 극값을 갖지 않는다.', X + ' = ' + sg(p) + ' 의 좌우에서는 부호가 바뀌므로 극값을 갖는다. 따라서 구하는 합은 ' + sg(p)]; xlo = Math.min(p, q) - 1; xhi = Math.max(p, q) + 1; }
    else { p = ri(-3, -1); q = p + pick([1, 2]); r = q + pick([1, 2]); c = mul([p, q, r]); deg = '사차함수';
      ask = '함수 ' + f + '(' + X + ') 가 극소가 되는 모든 ' + X + ' 의 값의 합은?'; ans = sgn > 0 ? p + r : q;
      sol = [fp + ' = 0 인 ' + X + ' 는 ' + sg(p) + ', ' + sg(q) + ', ' + sg(r) + ' 이다.', fp + ' 의 부호가 음에서 양으로 바뀌는 곳에서 극소이다. 그래프에서 그런 곳은 ' + (sgn > 0 ? X + ' = ' + sg(p) + ', ' + X + ' = ' + sg(r) : X + ' = ' + sg(q)) + ' 이다.', '따라서 구하는 합은 ' + sg(ans)]; xlo = p - 1; xhi = r + 1; }
    for (xx = xlo + .4; xx <= xhi - .4; xx += .05) mx = Math.max(mx, Math.abs(pv(c, xx)));
    c = c.map(function (z) { return Math.round(sgn * z * 2.6 / mx * 1e5) / 1e5; });
    return { q: deg + ' ' + f + '(' + X + ') 의 도함수 ' + v('y') + ' = ' + fp + ' 의 그래프가 그림과 같다. ' + ask, a: String(ans), p: { ty: ty, sgn: sgn, p: p, q: q, r: r || 0 },
      g: { x: [Math.min(xlo, -1), Math.max(xhi, 1)], y: [-4, 4], uy: 20, yt: [], c: [{ k: 'poly', c: c }], t: [[Math.max(xhi, 1) - .1, 3.2, "y=f′(x)", 'e']] },
      hint: fp + ' 의 그래프가 ' + X + '축을 뚫고 지나가는 곳에서만 ' + f + '(' + X + ') 의 증가와 감소가 바뀌어. 위에서 아래로 지나가면 극대, 아래에서 위로 지나가면 극소.', sol: sol };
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
    return { q: '닫힌구간 [0, ' + Hh.n + '] 에서 정의된 함수 ' + v('y') + ' = ' + f + ' 의 그래프가 그림과 같을 때, ' + intg(0, Hh.n, f) + ' 의 값은?', a: ans, p: { ys: Hh.ys.join(',') },
      g: { x: [-1, Hh.n + 1], y: [-3, 4], c: [{ k: 'seg', p: Hh.pts }], sh: [{ c: 0, a: 0, b: Hh.n }] },
      hint: '정적분은 ' + X + '축 위쪽 부분의 넓이에서 아래쪽 부분의 넓이를 뺀 값이야. 모눈으로 넓이를 세.',
      sol: ['0 ≤ ' + X + ' ≤ ' + Hh.z + ' 에서 그래프와 ' + X + '축 사이의 넓이는 ' + hq(Hh.up2) + ', ' + Hh.z + ' ≤ ' + X + ' ≤ ' + Hh.n + ' 에서 그래프와 ' + X + '축 사이의 넓이는 ' + hq(Hh.dn2) + ' 이다.', X + '축 아래쪽 부분은 정적분의 값이 음수이므로 ' + intg(0, Hh.n, f) + ' = ' + hq(Hh.up2) + ' ' + M + ' ' + hq(Hh.dn2) + ' = ' + amk(ans)] };
  });
  add('C6', 'gvel', 3, function () {
    var Hh = humps(), T = v('t'), dist = R() < .6, ans = qs(Q(dist ? Hh.up2 + Hh.dn2 : Hh.up2 - Hh.dn2, 2));
    return { q: '수직선 위를 움직이는 점 ' + up('P') + ' 의 시각 ' + T + ' (0 ≤ ' + T + ' ≤ ' + Hh.n + ') 에서의 속도 ' + v('v') + '(' + T + ') 의 그래프가 그림과 같다. ' + (dist ? '시각 ' + T + ' = 0 에서 ' + T + ' = ' + Hh.n + ' 까지 점 ' + up('P') + ' 가 움직인 거리는?' : '시각 ' + T + ' = 0 에서의 위치가 0 일 때, 시각 ' + T + ' = ' + Hh.n + ' 에서의 점 ' + up('P') + ' 의 위치는?'), a: ans, p: { ys: Hh.ys.join(','), dist: dist },
      g: { x: [-1, Hh.n + 1], y: [-3, 4], xn: 't', yn: 'v(t)', c: [{ k: 'seg', p: Hh.pts }], sh: [{ c: 0, a: 0, b: Hh.n }] },
      hint: dist ? '움직인 거리는 속도 그래프와 ' + T + '축 사이의 넓이를 위아래 가리지 않고 모두 더한 값이야.' : '위치의 변화량은 ' + T + '축 위쪽 넓이에서 아래쪽 넓이를 뺀 값이야.',
      sol: ['0 ≤ ' + T + ' ≤ ' + Hh.z + ' 에서 그래프와 ' + T + '축 사이의 넓이는 ' + hq(Hh.up2) + ', ' + Hh.z + ' ≤ ' + T + ' ≤ ' + Hh.n + ' 에서 그래프와 ' + T + '축 사이의 넓이는 ' + hq(Hh.dn2) + ' 이다.',
        dist ? '시각 ' + T + ' = ' + Hh.z + ' 에서 운동 방향이 바뀌므로 움직인 거리는 두 넓이의 합 ' + hq(Hh.up2) + ' + ' + hq(Hh.dn2) + ' = ' + amk(ans) : '위치의 변화량은 ' + hq(Hh.up2) + ' ' + M + ' ' + hq(Hh.dn2) + ' = ' + amk(ans) + ' 이고 처음 위치가 0 이므로 구하는 위치는 ' + amk(ans)] };
  });
  add('C6', 'garea', 3, function () {
    var p = ri(-2, 1), d = pick([2, 3, 4]), q = p + d, f = v('f') + '(' + X + ')', ans = qs(Q(d * d * d, 6)), c = [-p * q, p + q, -1], Fc = [0, Q(-p * q, 1), Q(p + q, 2), Q(-1, 3)], top = d * d / 4;
    return { q: '최고차항의 계수가 ' + M + '1 인 이차함수 ' + v('y') + ' = ' + f + ' 의 그래프가 그림과 같을 때, 색칠한 부분의 넓이는?', a: ans, p: { p: p, q: q },
      g: { x: [Math.min(p - 1, -1), Math.max(q + 1, 1)], y: [-2, Math.ceil(top) + 1], uy: 22, c: [{ k: 'poly', c: c }], sh: [{ c: 0, a: p, b: q }], t: [[q + .9, -1.4, 'y=f(x)', 'e']] },
      hint: '그래프가 ' + X + '축과 만나는 두 점의 ' + X + ' 좌표를 읽으면 ' + f + ' 의 식을 세울 수 있어.',
      sol: ['그래프가 ' + X + '축과 ' + X + ' = ' + sg(p) + ', ' + X + ' = ' + sg(q) + ' 에서 만나고 최고차항의 계수가 ' + M + '1 이므로 ' + f + ' = ' + M + (q === 0 ? X + lf(p) : lf(p) + lf(q)) + ' = ' + poly(c), '색칠한 부분의 넓이는 ' + intg(sg(p), sg(q), par(poly(c))) + ' = [' + poly(Fc) + ']<sub>' + sg(p) + '</sub><sup>' + sg(q) + '</sup> = ' + amk(ans)] };
  });

  // ── 확률분포 ──
  add('P5', 'gpdf', 2, function () {
    var tri = R() < .5, o = tri ? pick([[1, 4], [1, 3], [2, 3], [3, 4], [2, 5], [3, 5]]) : pick([[1, 3], [2, 4], [1, 2], [2, 3], [1, 4], [3, 5]]), a = o[0], b = o[1], K = v('k'), big = R() < .5, Xv = v('X');
    var kq = tri ? Q(2, b) : Q(2, a + b), pl = tri ? Q(a, b) : Q(2 * a, a + b), ans = big ? Q(pl.d - pl.n, pl.d) : pl;
    return { q: '연속확률변수 ' + Xv + ' 가 갖는 값의 범위는 0 ≤ ' + Xv + ' ≤ ' + b + ' 이고, ' + Xv + ' 의 확률밀도함수 ' + v('y') + ' = ' + v('f') + '(' + X + ') 의 그래프가 그림과 같을 때, P(' + (big ? Xv + ' ≥ ' + a : Xv + ' ≤ ' + a) + ') 의 값은? (단, ' + K + ' 는 상수)', a: qs(ans), p: { tri: tri, a: a, b: b, big: big },
      g: { x: [-1, b + 1], y: [0, 1.4], uy: 62, grid: 0, yt: [[1, 'k']], xt: [[a, String(a)], [b, String(b)]], c: [{ k: 'seg', p: tri ? [0, 0, a, 1, b, 0] : [0, 1, a, 1, b, 0] }], d: tri ? [[0, 1, a, 1], [a, 0, a, 1]] : [[a, 0, a, 1]], sh: [{ c: 0, a: big ? a : 0, b: big ? b : a }] },
      hint: '확률밀도함수의 그래프와 ' + X + '축 사이의 넓이는 1 이야. 이것으로 ' + K + ' 를 먼저 구하고, 색칠한 부분의 넓이를 구해.',
      sol: [tri ? '그래프와 ' + X + '축 사이의 넓이가 1 이므로 ' + fr(1, 2) + ' × ' + b + ' × ' + K + ' = 1 에서 ' + K + ' = ' + fq(kq) : '그래프와 ' + X + '축 사이의 넓이가 1 이므로 ' + (a === 1 ? '' : a) + K + ' + ' + fr(1, 2) + ' × ' + (b - a) + ' × ' + K + ' = 1 에서 ' + K + ' = ' + fq(kq),
        'P(' + Xv + ' ≤ ' + a + ') ' + jo(a, '은', '는') + ' 0 ≤ ' + X + ' ≤ ' + a + ' 인 부분의 넓이이므로 ' + (tri ? fr(1, 2) + ' × ' + a + ' × ' + fq(kq) : a + ' × ' + fq(kq)) + ' = ' + fq(pl)].concat(big ? ['P(' + Xv + ' ≥ ' + a + ') = 1 ' + M + ' ' + fq(pl) + ' = ' + fq(ans)] : []) };
  });
  add('P5', 'gnorm', 2, function () {
    var m = pick([10, 20, 30, 50, 60, 100]), d = pick([2, 4, 5, 10]), s = pick([34, 19, 43, 38, 29, 45]), ty = ri(0, 3), Xv = v('X');
    var asks = ['P(' + Xv + ' ≥ ' + (m + d) + ')', 'P(' + Xv + ' ≤ ' + (m - d) + ')', 'P(' + (m - d) + ' ≤ ' + Xv + ' ≤ ' + (m + d) + ')', 'P(' + Xv + ' ≥ ' + (m - d) + ')'][ty], val = [50 - s, 50 - s, 2 * s, 50 + s][ty], dec = function (n) { return String(Math.round(n) / 100); };
    return { q: '정규분포를 따르는 확률변수 ' + Xv + ' 의 확률밀도함수의 그래프가 그림과 같이 점선에 대하여 대칭이고, 색칠한 부분의 넓이가 ' + dec(s) + ' 일 때, ' + asks + ' 의 값은?', a: dec(val), p: { m: m, d: d, s: s, ty: ty },
      g: { x: [-3, 3], y: [0, 1.3], uy: 70, grid: 0, ax: 0, yt: [], xt: [[-1, String(m - d)], [0, String(m)], [1, String(m + d)]], c: [{ k: 'norm', m: 0, s: 1, h: 1 }], d: [[0, 0, 0, 1.15], [1, 0, 1, .607], [-1, 0, -1, .607]], sh: [{ c: 0, a: 0, b: 1 }] },
      hint: '정규분포곡선은 평균을 지나는 세로선에 대하여 대칭이고, 한쪽 절반의 넓이는 0.5 야.',
      sol: ['그래프가 직선 ' + X + ' = ' + m + ' 에 대하여 대칭이므로 평균은 ' + m + ' 이고 P(' + Xv + ' ≥ ' + m + ') = P(' + Xv + ' ≤ ' + m + ') = 0.5', '색칠한 부분의 넓이에서 P(' + m + ' ≤ ' + Xv + ' ≤ ' + (m + d) + ') = ' + dec(s) + ' 이고, 대칭이므로 P(' + (m - d) + ' ≤ ' + Xv + ' ≤ ' + m + ') = ' + dec(s),
        ['P(' + Xv + ' ≥ ' + (m + d) + ') = 0.5 ' + M + ' ' + dec(s) + ' = ' + dec(val), 'P(' + Xv + ' ≤ ' + (m - d) + ') = 0.5 ' + M + ' ' + dec(s) + ' = ' + dec(val), asks + ' = 2 × ' + dec(s) + ' = ' + dec(val), 'P(' + Xv + ' ≥ ' + (m - d) + ') = ' + dec(s) + ' + 0.5 = ' + dec(val)][ty]] };
  });

  // ════════ 시간제한이 있는 곳에서도 머릿속으로 풀리는 2단계 ════════
  add('A4', 'sinS', 2, function () {
    var b, c, S, r; do { b = ri(3, 10); c = ri(3, 10); S = ri(2, 30); r = Q(2 * S, b * c); } while (b * c % 2 || 2 * S >= b * c || r.d > 6);
    var h = b * c / 2, sa = 'sin ' + v('A');
    return { q: '삼각형 ABC 에서 ' + v('b') + ' = ' + b + ', ' + v('c') + ' = ' + c + ' 이고 넓이가 ' + S + ' 일 때, ' + sa + ' 의 값은?', a: qs(r), p: { b: b, c: c, S: S },
      hint: '넓이 공식 ' + fr(1, 2) + v('b') + v('c') + ' ' + sa + ' 에 아는 값을 넣어 봐.',
      sol: ['넓이가 ' + S + ' 이므로 ' + fr(1, 2) + '·' + b + '·' + c + '·' + sa + ' = ' + S, '정리하면 ' + h + ' ' + sa + ' = ' + S + ' 이므로 ' + sa + ' = ' + fr(S, h) + (r.d === h ? '' : ' = ' + fq(r))] };
  });
  add('A7', 'fib', 2, function () {
    var n = v('n'), a, b, k, x, y, z, i, s = [];
    do { a = ri(1, 4); b = ri(1, 5); k = pick([4, 5, 5]); x = a; y = b; for (i = 3; i <= k; i++) { z = x + y; x = y; y = z; } } while (y > 20);
    x = a; y = b; for (i = 3; i <= k; i++) { z = x + y; s.push(an(i) + ' = ' + an(i - 1) + ' + ' + an(i - 2) + ' = ' + y + ' + ' + x + ' = ' + z); x = y; y = z; }
    return { q: recq(an(1) + ' = ' + a + ', ' + an(2) + ' = ' + b, an(n + '+2') + ' = ' + an(n + '+1') + ' + ' + an(n), k), a: String(y), p: { a: a, b: b, k: k },
      hint: '이웃한 두 항을 더하면 그다음 항이 돼. ' + an(3) + ' 부터 구해 봐.', sol: s };
  });
  add('A7', 'idx', 2, function () {
    var n = v('n'), a, d, k, x, z, i, odd, s;
    do { a = ri(1, 5); d = ri(1, 5); k = pick([3, 4, 4]); odd = R() < .5; s = []; x = a;      // odd: 번호가 홀수일 때 d 를 더하고 짝수일 때 2배. 아니면 그 반대
      for (i = 1; i < k; i++) { z = (i % 2 === 1) === odd; s.push(n + ' = ' + i + jo(i, ' 은 ', ' 는 ') + (i % 2 ? '홀수' : '짝수') + '이므로 ' + an(i + 1) + ' = ' + (z ? an(i) + ' + ' + d : '2' + an(i)) + ' = ' + (z ? x + ' + ' + d : '2 × ' + x) + ' = ' + (z ? x + d : 2 * x)); x = z ? x + d : 2 * x; }
    } while (x > 30);
    var P = an(n) + ' + ' + d, T = '2' + an(n);
    return { q: recq(an(1) + ' = ' + a, an(n + '+1') + ' = ' + cases([[odd ? P : T, '(' + n + ' 이 홀수)'], [odd ? T : P, '(' + n + ' 이 짝수)']]), k), a: String(x), p: { a: a, d: d, k: k, odd: odd ? 1 : 0 },
      hint: an(2) + ' 를 구할 때는 ' + n + ' = 1 이니까 홀수일 때의 식을 써.', sol: s };
  });
  add('C2', 'mmv', 2, function () {
    var p = ri(-1, 3), l, r; do { l = ri(0, 3); r = ri(0, 3); } while (l === r || l + r < 2);
    var lo = p - l, hi = p + r, d = Math.max(l, r), e = l > r ? lo : hi, q = ri(-3, 5), s = pick([1, 1, -1]), w = q + s * d * d, val = q + w, eq = function (x) { return X + ' = ' + sg(x) + ' 일 때 '; };
    return { q: '닫힌구간 ' + ivl(lo, hi) + ' 에서 함수 ' + F_(X) + ' = ' + (s < 0 ? M : '') + lf(p) + sup(2) + (q ? pm(q) : '') + ' 의 최댓값과 최솟값의 합은?', a: String(val), p: { p: p, q: q, s: s, lo: lo, hi: hi },
      hint: '꼭짓점의 ' + X + '좌표 ' + sg(p) + ' 가 구간에 속해. 나머지 하나는 꼭짓점에서 더 먼 쪽 끝에서 나와.',
      sol: ['꼭짓점의 ' + X + '좌표 ' + sg(p) + ' 는 구간에 속하고, 두 끝 가운데 꼭짓점에서 더 먼 것은 ' + X + ' = ' + sg(e) + ' 이다.', s > 0 ? eq(p) + '최솟값 ' + sg(q) + ', ' + eq(e) + '최댓값 ' + sg(w) + ' 을 갖는다.' : eq(p) + '최댓값 ' + sg(q) + ', ' + eq(e) + '최솟값 ' + sg(w) + ' 을 갖는다.', '따라서 구하는 합은 ' + sg(val)] };
  });
  add('C2', 'ivn', 2, function () {
    var a = ri(1, 3), m = pick([-2, -1, 0, 1, 1, 2]), n = v('n'), f = function (x) { return x * x * x + a * x; }, c; do { c = ri(f(m) + 1, f(m + 1) - 1); } while (Math.abs(c) > 20);
    var g = poly([-c, a, 0, 1]), y0 = f(m) - c, y1 = f(m + 1) - c;
    return { q: '방정식 ' + g + ' = 0 은 오직 하나의 실근을 갖는다. 이 실근이 열린구간 <span class="nbu">(' + n + ', ' + n + ' + 1)</span> 에 속할 때, 정수 ' + n + ' 의 값은?', a: String(m), p: { a: a, c: c, n: m },
      hint: '정수를 차례로 넣어 좌변의 부호가 바뀌는 곳을 찾아봐.',
      sol: [F_(X) + ' = ' + g + ' 이라 하면 함수 ' + F_(X) + ' 는 실수 전체의 집합에서 연속이다.', F_(sg(m)) + ' = ' + sg(y0) + ' &lt; 0, ' + F_(sg(m + 1)) + ' = ' + sg(y1) + ' &gt; 0 이므로 사잇값 정리에 의하여 방정식 ' + F_(X) + ' = 0 은 열린구간 ' + par(sg(m) + ', ' + sg(m + 1)) + ' 에서 실근을 갖는다.', '따라서 ' + n + ' = ' + sg(m)] };
  });

  // ── 고르기 ──
  // 시간제한이 있는 곳(cap 을 주는 곳)에서는 내지 않는 유형. 머릿속으로 하기에는 계산이나 과정이 길다. 시간제한이 없는 예제 풀이와 맞춤 연습에는 그대로 나온다.
  // ════════ 기초 다지기 (중학 수학 · 공통수학1 · 공통수학2) ════════
  // 수능 과목의 단원이 풀이 없이 쓰는 앞 내용만 다룬다(2026-12-30 "공통수학1,2와 중학수학 기본 개념도 모르는 애들도").
  // UNITS 에는 넣지 않는다: 전투의 범위 · 러시 · 탑 · 기출 · 약점 표에 섞이지 않는다. 개념 공부의 「기초 다지기」와 「기초부터」 수준에서만 쓴다.
  // 원본은 tools/basics/z_gens.js (python3 tools/basics/patch_z.py 가 여기에 끼운다). 이 구간을 직접 고치지 말 것.
  var ZUNITS = [{ id: 'Z1', s: '기초', n: '중학 수학' }, { id: 'Z2', s: '기초', n: '공통수학1' }, { id: 'Z3', s: '기초', n: '공통수학2' },
    { id: 'X0', s: '심화', n: '문제를 푸는 생각의 흐름' }, { id: 'X1', s: '심화', n: '대수 실전' }, { id: 'X2', s: '심화', n: '미적분Ⅰ 실전' }, { id: 'X3', s: '심화', n: '확률과 통계 실전' }];   // X 는 심화 · 실전(문제 유형 없이 카드만)
  ZUNITS.forEach(function (u) { G[u.id] = G[u.id] || []; });
  var Yz = v('y');
  function zn(n) { return n < 0 ? par(sg(n)) : String(n); }                    // 음수만 괄호에: (−3)
  function zpt(x, y) { return '(' + sg(x) + ', ' + sg(y) + ')'; }             // 점의 좌표
  function zshuf(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = ri(0, i), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function zsq(s) { return par(s) + sup(2); }

  // ── Z1 중학 수학 ──
  add('Z1', 'sign', 1, function () {
    var t = ri(0, 3), a, b, q, val, hint, sol;
    if (t === 0) { a = nz(-9, 9); b = nz(-9, 9); if (a > 0 && b > 0) a = -a; q = zn(a) + ' × ' + zn(b); val = a * b; hint = '부호가 같은 두 수의 곱은 양수, 부호가 다른 두 수의 곱은 음수야.'; sol = [a * b > 0 ? '두 수의 부호가 같으므로 곱은 양수다.' : '두 수의 부호가 다르므로 곱은 음수다.', q + ' = ' + sg(val)]; }
    else if (t === 1) { a = ri(1, 9); b = ri(a + 1, a + 9); q = a + ' ' + M + ' ' + b; val = a - b; hint = '작은 수에서 큰 수를 빼면 음수야. 큰 수에서 작은 수를 뺀 다음 ' + M + ' 를 붙여.'; sol = [b + ' ' + M + ' ' + a + ' = ' + (b - a) + ' 이다.', '빼는 수가 더 크므로 ' + q + ' = ' + sg(val)]; }
    else if (t === 2) { a = ri(1, 9); b = ri(1, 9); q = zn(-a) + ' ' + M + ' ' + b; val = -a - b; hint = '음수에서 더 빼면 0 에서 더 멀어져. 두 수를 더한 다음 ' + M + ' 를 붙여.'; sol = ['수직선에서 ' + sg(-a) + ' 의 자리에서 왼쪽으로 ' + b + '칸 더 간다.', q + ' = ' + M + par(a + ' + ' + b) + ' = ' + sg(val)]; }
    else { a = ri(2, 5); b = a > 3 ? 2 : ri(2, 3); q = zn(-a) + sup(b); val = Math.pow(-a, b); hint = '음수를 짝수 번 곱하면 양수, 홀수 번 곱하면 음수야.'; sol = [q + ' = ' + upto(1, b, function () { return zn(-a); }).join(' × '), M + ' 를 ' + b + '번 곱하므로 부호는 ' + (b % 2 ? M : '+') + ' 이다. ' + q + ' = ' + sg(val)]; }
    return { q: q + ' 의 값은?', a: String(val), p: { t: t, a: a, b: b }, hint: hint, sol: sol };
  });
  add('Z1', 'frac', 1, function () {
    var t = ri(0, 3), D = pick([[2, 3], [2, 4], [3, 4], [2, 6], [3, 6], [4, 6], [2, 5], [3, 5]]), x = Q(ri(1, D[0] - 1), D[0]), y = Q(ri(1, D[1] - 1), D[1]), r, q, hint, sol, l, z;
    if (R() < .5) { z = x; x = y; y = z; }
    if (t === 1 && x.n * y.d === y.n * x.d) t = 0;
    if (t === 1 && x.n * y.d < y.n * x.d) { z = x; x = y; y = z; }
    l = x.d * y.d / gcd(x.d, y.d);
    if (t < 2) {
      var xa = x.n * l / x.d, ya = y.n * l / y.d, s = t ? xa - ya : xa + ya, op = t ? ' ' + M + ' ' : ' + '; r = Q(s, l);
      q = fq(x) + op + fq(y); hint = x.d === y.d ? '분모가 같으면 분자끼리 계산해.' : '분모를 같게 만든 다음(통분) 분자끼리 계산해.';
      sol = [x.d === y.d ? '분모가 같으므로 분자끼리 계산한다.' : '두 분모 ' + x.d + ', ' + y.d + ' 의 최소공배수 ' + l + jo(l, '으로', '로') + ' 통분한다.', q + ' = ' + (x.d === y.d ? '' : fr(xa, l) + op + fr(ya, l) + ' = ') + fr(s, l) + (r.d !== l ? ' = ' + fq(r) : '')];
    } else if (t === 2) {
      r = qmul(x, y); q = fq(x) + ' × ' + fq(y); hint = '분자는 분자끼리, 분모는 분모끼리 곱해.';
      sol = ['분자는 분자끼리, 분모는 분모끼리 곱한다.', q + ' = ' + fr(x.n + ' × ' + y.n, x.d + ' × ' + y.d) + ' = ' + fr(x.n * y.n, x.d * y.d) + (r.d !== x.d * y.d ? ' = ' + fq(r) : '')];
    } else {
      r = qmul(x, Q(y.d, y.n)); q = fq(x) + ' ÷ ' + fq(y); hint = '나누는 수의 분자와 분모를 바꾼 수(역수)를 곱해.';
      sol = [fq(y) + ' 의 역수는 ' + (y.n === 1 ? y.d : fr(y.d, y.n)) + ' 이다. 나눗셈은 역수의 곱셈으로 바꾼다.', q + ' = ' + fq(x) + ' × ' + (y.n === 1 ? y.d : fr(y.d, y.n)) + ' = ' + fr(x.n * y.d, x.d * y.n) + (r.d !== x.d * y.n ? ' = ' + fq(r) : '')];
    }
    return { q: q + ' 의 값은?', a: qs(r), p: { t: t, x: [x.n, x.d], y: [y.n, y.d] }, hint: hint, sol: sol };
  });
  add('Z1', 'subst', 1, function () {
    var a = nz(-3, 4), c = R() < .5 ? [nz(-9, 9), nz(-4, 5)] : [nz(-6, 6), nz(-3, 3), 1], val = pv(c, a);
    return { q: X + ' = ' + sg(a) + ' 일 때, ' + poly(c) + ' 의 값은?', a: String(val), p: { a: a, c: c },
      hint: '문자 ' + X + ' 의 자리에 ' + sg(a) + jo(a, '을', '를') + ' 넣어.' + (a < 0 ? ' 음수는 괄호에 넣어서.' : ''),
      sol: [X + ' 의 자리에 ' + sg(a) + jo(a, '을', '를') + ' 넣는다.' + (a < 0 ? ' 음수는 괄호에 넣는다.' : ''), psub(c, a) + ' = ' + sg(val)] };
  });
  add('Z1', 'lineq', 2, function () {
    var x0 = nz(-5, 6), k = pick([2, 3, 4, 5, -2, -3]), c = nz(-9, 9), d = k * x0 + c;
    return { q: '방정식 ' + poly([c, k]) + ' = ' + sg(d) + ' 의 해는 ' + X + ' = □ 이다. □ 안에 알맞은 수는?', a: String(x0), p: { k: k, c: c, d: d },
      hint: '수만 있는 항 ' + sg(c) + jo(c, '을', '를') + ' 오른쪽으로 옮겨. 옮기면 부호가 바뀌어.',
      sol: [sg(c) + jo(c, '을', '를') + ' 우변으로 옮긴다(이항). 부호가 바뀐다.', poly([0, k]) + ' = ' + sg(d) + pm(-c) + ' = ' + sg(d - c), '양변을 ' + sg(k) + ro(k) + ' 나누면 ' + X + ' = ' + sg(x0)] };
  });
  add('Z1', 'powlaw', 1, function () {
    var t = ri(0, 2), a = pick(['2', '3', '5', v('a'), X]), m = ri(2, 5), n = ri(2, 4), l, r, why;
    if (t === 2 && m === n) m++;
    if (t === 2 && m < n) { r = m; m = n; n = r; }
    if (t === 0) { l = a + sup(m) + ' × ' + a + sup(n); r = m + n; why = '밑이 같은 거듭제곱의 곱은 지수를 더한다: ' + m + ' + ' + n + ' = ' + r; }
    else if (t === 1) { l = par(a + sup(m)) + sup(n); r = m * n; why = '거듭제곱의 거듭제곱은 지수를 곱한다: ' + m + ' × ' + n + ' = ' + r; }
    else { l = a + sup(m) + ' ÷ ' + a + sup(n); r = m - n; why = '밑이 같은 거듭제곱의 나눗셈은 지수를 뺀다: ' + m + ' ' + M + ' ' + n + ' = ' + r; }
    return { q: l + ' = ' + a + sup('□') + ' 일 때, □ 안에 알맞은 수는?', a: String(r), p: { t: t, m: m, n: n },
      hint: ['곱하면 지수를 더해.', '거듭제곱을 다시 거듭제곱하면 지수를 곱해.', '나누면 지수를 빼.'][t], sol: [why, l + ' = ' + a + sup(r)] };
  });
  add('Z1', 'powval', 1, function () {
    var t = ri(0, 3), a, m, n, q, val, sol, hint;
    if (t === 0) { a = pick([2, 2, 3]); m = ri(1, a === 2 ? 4 : 2); n = ri(1, a === 2 ? 6 - m : 4 - m); q = a + sup(m) + ' × ' + a + sup(n); val = Math.pow(a, m + n); hint = '밑이 같으면 지수를 더해.'; sol = [q + ' = ' + a + sup(m + ' + ' + n) + ' = ' + a + sup(m + n), a + sup(m + n) + ' = ' + val]; }
    else if (t === 1) { a = pick([2, 3, 5]); n = ri(1, 3); m = n + ri(1, a === 2 ? 4 : 2); q = a + sup(m) + ' ÷ ' + a + sup(n); val = Math.pow(a, m - n); hint = '밑이 같으면 지수를 빼.'; sol = [q + ' = ' + a + sup(m + ' ' + M + ' ' + n) + ' = ' + a + sup(m - n), a + sup(m - n) + ' = ' + val]; }
    else if (t === 2) { a = pick([2, 2, 3]); m = 2; n = a === 2 ? ri(2, 3) : 2; q = par(a + sup(m)) + sup(n); val = Math.pow(a, m * n); hint = '거듭제곱의 거듭제곱은 지수를 곱해.'; sol = [q + ' = ' + a + sup(m + ' × ' + n) + ' = ' + a + sup(m * n), a + sup(m * n) + ' = ' + val]; }
    else { n = ri(2, 3); a = 2; m = 5; q = '2' + sup(n) + ' × 5' + sup(n); val = Math.pow(10, n); hint = '지수가 같으면 밑끼리 먼저 곱해도 돼.'; sol = ['지수가 같으므로 밑끼리 묶는다. ' + q + ' = (2 × 5)' + sup(n) + ' = 10' + sup(n), '10' + sup(n) + ' = ' + val]; }
    return { q: q + ' 의 값은?', a: String(val), p: { t: t, a: a, m: m, n: n }, hint: hint, sol: sol };
  });
  add('Z1', 'expand', 2, function () {
    var a = nz(-6, 6), b = nz(-6, 6), w = ri(0, 1); if (a + b === 0) b = b > 0 ? b - 1 || 2 : b + 1 || -2;
    var val = w ? a * b : a + b, e = lf(-a) + lf(-b);
    return { q: e + ' 를 전개한 식에서 ' + (w ? '상수항은?' : X + ' 의 계수는?'), a: String(val), p: { a: a, b: b, w: w },
      hint: '앞의 괄호의 두 항을 뒤의 괄호의 두 항에 하나씩 곱해. 모두 4번이야.',
      sol: ['앞의 두 항을 뒤의 두 항에 하나씩 곱한다. ' + X + ' × ' + X + ',  ' + X + ' × ' + zn(b) + ',  ' + zn(a) + ' × ' + X + ',  ' + zn(a) + ' × ' + zn(b), e + ' = ' + X + sup(2) + pm(b).replace(/(\d+)$/, '$1' + X) + pm(a).replace(/(\d+)$/, '$1' + X) + pm(a * b), '같은 문자의 항끼리 모으면 ' + poly([a * b, a + b, 1]), w ? '상수항은 ' + sg(val) : X + ' 의 계수는 ' + sg(val)] };
  });
  add('Z1', 'factor', 2, function () {
    var a = nz(-6, 6), b = nz(-6, 6); if (a + b === 0) b = b > 0 ? b - 1 || 2 : b + 1 || -2;
    return { q: poly([a * b, a + b, 1]) + ' = ' + lf(-a) + '(' + X + ' + □) 일 때, □ 안에 알맞은 수는?', a: String(b), p: { a: a, b: b },
      hint: '곱해서 상수항 ' + sg(a * b) + ', 더해서 ' + X + ' 의 계수 ' + sg(a + b) + jo(a + b, '이', '가') + ' 되는 두 수를 찾아.',
      sol: [X + sup(2) + ' + (합)' + X + ' + (곱) 꼴이다. 곱이 ' + sg(a * b) + ', 합이 ' + sg(a + b) + ' 인 두 수를 찾는다.', '두 수는 ' + sg(a) + ', ' + sg(b) + ' 이다. ' + zn(a) + ' × ' + zn(b) + ' = ' + sg(a * b) + ',  ' + zn(a) + ' + ' + zn(b) + ' = ' + sg(a + b), poly([a * b, a + b, 1]) + ' = ' + lf(-a) + lf(-b) + ' 이므로 □ = ' + sg(b)] };
  });
  add('Z1', 'sqv', 1, function () {
    var t = ri(0, 2), a = ri(2, 9), b = ri(2, 9), q, val, sol;
    if (t === 0) { q = rt(a * a) + ' + ' + rt(b * b); val = a + b; sol = [a * a + ' = ' + a + sup(2) + ' 이므로 ' + rt(a * a) + ' = ' + a + ',  ' + b * b + ' = ' + b + sup(2) + ' 이므로 ' + rt(b * b) + ' = ' + b, q + ' = ' + a + ' + ' + b + ' = ' + val]; }
    else if (t === 1) { b = pick([2, 3, 5, 6, 7]); q = zsq(rt(b)) + ' + ' + rt(a * a); val = b + a; sol = [rt(b) + ' 는 제곱해서 ' + b + jo(b, '이', '가') + ' 되는 양수다. 그래서 ' + zsq(rt(b)) + ' = ' + b, rt(a * a) + ' = ' + a + ' 이므로 ' + q + ' = ' + b + ' + ' + a + ' = ' + val]; }
    else { if (a === b) b = a === 9 ? 2 : a + 1; q = rt(a * a) + ' × ' + rt(b * b); val = a * b; sol = [rt(a * a) + ' = ' + a + ',  ' + rt(b * b) + ' = ' + b, q + ' = ' + a + ' × ' + b + ' = ' + val]; }
    return { q: q + ' 의 값은?', a: String(val), p: { t: t, a: a, b: b }, hint: '√ 안의 수가 어떤 수의 제곱인지 봐. 49 = 7' + sup(2) + ' 이니까 ' + rt(49) + ' = 7 이야.', sol: sol };
  });
  add('Z1', 'sqsim', 2, function () {
    var m = pick([2, 3, 5, 6, 7]), k = ri(2, 5), A = v('a');
    if (R() < .5) return { q: rt(k * k * m) + ' = ' + A + rt(m) + ' 일 때, 자연수 ' + A + ' 의 값은?', a: String(k), p: { t: 0, k: k, m: m },
      hint: k * k * m + ' 를 (제곱인 수) × ' + m + ' 으로 나눠 봐. 제곱인 수는 √ 밖으로 나와.',
      sol: [k * k * m + ' = ' + k + sup(2) + ' × ' + m + ' 이다.', rt(k * k * m) + ' = ' + rt(k + sup(2) + ' × ' + m) + ' = ' + k + rt(m), A + ' = ' + k] };
    return { q: fr(k * m, rt(m)) + ' 의 분모를 유리화하면 ' + A + rt(m) + ' 이다. 자연수 ' + A + ' 의 값은?', a: String(k), p: { t: 1, k: k, m: m },
      hint: '분모와 분자에 똑같이 ' + rt(m) + ' 를 곱해. 분모가 ' + rt(m) + ' × ' + rt(m) + ' = ' + m + ' 이 돼.',
      sol: ['분모의 √ 를 없애려고 분모와 분자에 ' + rt(m) + ' 를 곱한다.', fr(k * m, rt(m)) + ' = ' + fr(k * m + ' × ' + rt(m), rt(m) + ' × ' + rt(m)) + ' = ' + fr(k * m + rt(m), m) + ' = ' + k + rt(m), A + ' = ' + k] };
  });
  add('Z1', 'slope', 1, function () {
    var x1 = ri(-3, 3), dx = ri(1, 4), k = nz(-3, 4), y1 = ri(-4, 5), x2 = x1 + dx, y2 = y1 + k * dx;
    return { q: '두 점 ' + zpt(x1, y1) + ', ' + zpt(x2, y2) + ' 를 지나는 직선의 기울기는?', a: String(k), p: { x1: x1, y1: y1, x2: x2, y2: y2 },
      hint: '기울기는 ' + X + ' 의 값이 1 늘 때 ' + Yz + ' 의 값이 얼마나 느는지야. (' + Yz + ' 의 값의 증가량) ÷ (' + X + ' 의 값의 증가량).',
      sol: ['(기울기) = ' + fr(Yz + ' 의 값의 증가량', X + ' 의 값의 증가량'), fr(sg(y2) + ' ' + M + ' ' + zn(y1), sg(x2) + ' ' + M + ' ' + zn(x1)) + ' = ' + fr(sg(k * dx), dx) + ' = ' + sg(k)] };
  });
  add('Z1', 'yint', 2, function () {
    var k = nz(-3, 3), p = nz(-3, 4), q = ri(-5, 6), b = q - k * p, B = v('b');
    return { q: '기울기가 ' + sg(k) + ' 이고 점 ' + zpt(p, q) + ' 를 지나는 직선의 ' + Yz + '절편은?', a: String(b), p: { k: k, p: p, q: q },
      hint: '직선의 식을 ' + Yz + ' = ' + poly([0, k]) + ' + ' + B + ' 로 놓고 점의 좌표를 넣어.',
      sol: ['직선의 식을 ' + Yz + ' = ' + poly([0, k]) + ' + ' + B + ' 로 놓는다. ' + B + ' 가 ' + Yz + '절편이다.', '점 ' + zpt(p, q) + ' 를 지나므로 ' + X + ' = ' + sg(p) + ', ' + Yz + ' = ' + sg(q) + jo(q, '을', '를') + ' 넣는다. ' + sg(q) + ' = ' + zn(k) + ' × ' + zn(p) + ' + ' + B, sg(q) + ' = ' + sg(k * p) + ' + ' + B + ' 이므로 ' + B + ' = ' + sg(b)] };
  });
  add('Z1', 'qroot', 1, function () {
    var a = ri(-5, 5), b = ri(a + 1, a + 6), big = ri(0, 1), c = [a * b, -(a + b), 1];
    return { q: '이차방정식 ' + poly(c) + ' = 0 의 두 근 중 ' + (big ? '큰' : '작은') + ' 근은?', a: String(big ? b : a), p: { a: a, b: b, big: big },
      hint: '좌변을 인수분해해. 곱해서 ' + sg(a * b) + ', 더해서 ' + sg(-(a + b)) + jo(a + b, '이', '가') + ' 되는 두 수를 찾아.',
      sol: ['좌변을 인수분해한다. ' + poly(c) + ' = ' + lf(a) + lf(b), '두 수의 곱이 0 이면 둘 중 하나는 0 이다. ' + lf(a).replace(/^\(|\)$/g, '') + ' = 0 또는 ' + lf(b).replace(/^\(|\)$/g, '') + ' = 0', X + ' = ' + sg(a) + ' 또는 ' + X + ' = ' + sg(b) + ' 이므로 ' + (big ? '큰' : '작은') + ' 근은 ' + sg(big ? b : a)] };
  });
  add('Z1', 'qform', 2, function () {
    var p = nz(-3, 3), k = pick([2, 3, 5, 6, 7]), q = p * p - k, c = [q, 2 * p, 1], K = v('k');
    return { q: '이차방정식 ' + poly(c) + ' = 0 의 근은 ' + X + ' = ' + sg(-p) + ' ± ' + rt(K) + ' 이다. 자연수 ' + K + ' 의 값은?', a: String(k), p: { p: p, k: k },
      hint: '근의 공식 ' + X + ' = ' + fr(M + v('b') + ' ± ' + rt(v('b') + sup(2) + ' ' + M + ' 4' + v('a') + v('c')), '2' + v('a')) + ' 에 ' + v('a') + ' = 1, ' + v('b') + ' = ' + sg(2 * p) + ', ' + v('c') + ' = ' + sg(q) + jo(q, '을', '를') + ' 넣어.',
      sol: [v('a') + ' = 1, ' + v('b') + ' = ' + sg(2 * p) + ', ' + v('c') + ' = ' + sg(q) + jo(q, '을', '를') + ' 근의 공식에 넣는다.', X + ' = ' + fr(sg(-2 * p) + ' ± ' + rt(zn(2 * p) + sup(2) + ' ' + M + ' 4 × 1 × ' + zn(q)), '2 × 1') + ' = ' + fr(sg(-2 * p) + ' ± ' + rt(4 * k), 2), rt(4 * k) + ' = 2' + rt(k) + ' 이므로 ' + X + ' = ' + fr(sg(-2 * p) + ' ± 2' + rt(k), 2) + ' = ' + sg(-p) + ' ± ' + rt(k), K + ' = ' + k] };
  });
  add('Z1', 'vertex', 2, function () {
    var p = nz(-3, 3), q = ri(-5, 6), s = pick([1, 1, -1]), c = [s * p * p + q, -2 * s * p, s], w = s > 0 ? '최솟값' : '최댓값';
    var body = (s < 0 ? M : '') + zsq(poly([-p, 1])) + (q ? pm(q) : '');
    return { q: '이차함수 ' + Yz + ' = ' + poly(c) + ' 의 ' + w + '은?', a: String(q), p: { p: p, q: q, s: s },
      hint: '완전제곱식 ' + zsq(poly([-p, 1])) + ' 이 보이게 식을 고쳐. 제곱한 값은 0 이상이야.',
      sol: ['완전제곱식이 보이게 고친다. ' + Yz + ' = ' + poly(c) + ' = ' + body, zsq(poly([-p, 1])) + ' 은 0 이상이고, ' + X + ' = ' + sg(p) + ' 일 때 0 이다.', (s < 0 ? '앞에 ' + M + ' 가 붙어 있으므로 ' + M + zsq(poly([-p, 1])) + ' 은 0 이하다. ' : '') + X + ' = ' + sg(p) + ' 일 때 ' + w + ' ' + sg(q) + jo(q, '을', '를') + ' 갖는다.'] };
  });
  add('Z1', 'pyth', 1, function () {
    var T = pick([[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17], [9, 12, 15]]), a = T[0], b = T[1], c = T[2];
    if (R() < .5) return { q: '직각삼각형에서 직각을 낀 두 변의 길이가 ' + a + ', ' + b + ' 일 때, 빗변의 길이는?', a: String(c), p: { t: 0, T: T },
      hint: '(빗변의 길이)' + sup(2) + ' = ' + a + sup(2) + ' + ' + b + sup(2) + ' 이야.',
      sol: ['피타고라스 정리: (빗변의 길이)' + sup(2) + ' = ' + a + sup(2) + ' + ' + b + sup(2) + ' = ' + a * a + ' + ' + b * b + ' = ' + c * c, c * c + ' = ' + c + sup(2) + ' 이므로 빗변의 길이는 ' + c] };
    return { q: '직각삼각형에서 빗변의 길이가 ' + c + ' 이고 다른 한 변의 길이가 ' + a + ' 일 때, 나머지 한 변의 길이는?', a: String(b), p: { t: 1, T: T },
      hint: a + sup(2) + ' + (나머지 변의 길이)' + sup(2) + ' = ' + c + sup(2) + ' 이야.',
      sol: ['나머지 한 변의 길이를 ' + X + ' 라 하면 피타고라스 정리에서 ' + a + sup(2) + ' + ' + X + sup(2) + ' = ' + c + sup(2), X + sup(2) + ' = ' + c * c + ' ' + M + ' ' + a * a + ' = ' + b * b, b * b + ' = ' + b + sup(2) + ' 이고 길이는 양수이므로 ' + X + ' = ' + b] };
  });
  add('Z1', 'tratio', 2, function () {
    var t = ri(0, 2), c = 2 * ri(2, 9), AB = segm('AB'), BC = segm('BC'), AC = segm('AC'), head = '∠C = 90° 인 직각삼각형 ABC 에서 ';
    if (t === 0) return { q: head + AB + ' = ' + c + ', ∠A = 30° 일 때, ' + BC + ' 의 길이는?', a: String(c / 2), p: { t: t, c: c },
      hint: '∠A 의 맞은편 변이 ' + BC + ', 빗변이 ' + AB + ' 야. sin A = ' + fr(BC, AB) + ' 이고 sin 30° = ' + fr(1, 2) + ' 이야.',
      sol: ['sin A = ' + fr('높이', '빗변의 길이') + ' = ' + fr(BC, AB) + ' 이다.', BC + ' = ' + AB + ' × sin 30° = ' + c + ' × ' + fr(1, 2) + ' = ' + c / 2] };
    if (t === 1) return { q: head + AB + ' = ' + c + ', ∠A = 60° 일 때, ' + AC + ' 의 길이는?', a: String(c / 2), p: { t: t, c: c },
      hint: '∠A 옆에 붙은 변이 ' + AC + ', 빗변이 ' + AB + ' 야. cos A = ' + fr(AC, AB) + ' 이고 cos 60° = ' + fr(1, 2) + ' 이야.',
      sol: ['cos A = ' + fr('밑변의 길이', '빗변의 길이') + ' = ' + fr(AC, AB) + ' 이다.', AC + ' = ' + AB + ' × cos 60° = ' + c + ' × ' + fr(1, 2) + ' = ' + c / 2] };
    c = ri(2, 9);
    return { q: head + AC + ' = ' + c + ', ∠A = 45° 일 때, ' + BC + ' 의 길이는?', a: String(c), p: { t: t, c: c },
      hint: 'tan A = ' + fr(BC, AC) + ' 이고 tan 45° = 1 이야.',
      sol: ['tan A = ' + fr('높이', '밑변의 길이') + ' = ' + fr(BC, AC) + ' 이다.', BC + ' = ' + AC + ' × tan 45° = ' + c + ' × 1 = ' + c] };
  });
  add('Z1', 'cases', 1, function () {
    if (R() < .5) {
      var s = ri(3, 11), ps = [], i; for (i = 1; i <= 6; i++) if (s - i >= 1 && s - i <= 6) ps.push('(' + i + ', ' + (s - i) + ')');
      return { q: '서로 다른 주사위 2개를 동시에 던질 때, 나오는 두 눈의 수의 합이 ' + s + ' 인 경우의 수는?', a: String(ps.length), p: { t: 0, s: s },
        hint: '두 주사위의 눈을 (첫째, 둘째)로 짝지어 빠짐없이 적어 봐. (1, 2) 와 (2, 1) 은 다른 경우야.',
        sol: ['두 눈의 수를 순서쌍으로 적는다. 합이 ' + s + ' 인 것은 ' + ps.join(', '), '모두 ' + ps.length + '가지'] };
    }
    var o = pick([['짝수', [2, 4, 6]], ['홀수', [1, 3, 5]], ['3 의 배수', [3, 6]], ['6 의 약수', [1, 2, 3, 6]], ['4 의 약수', [1, 2, 4]], ['소수', [2, 3, 5]], ['4 이상', [4, 5, 6]]]);
    return { q: '주사위 1개를 던질 때, ' + o[0] + '의 눈이 나오는 경우의 수는?', a: String(o[1].length), p: { t: 1, o: o[0] },
      hint: '1 부터 6 까지의 눈 가운데 조건에 맞는 것을 하나씩 골라 적어 봐.' + (o[0] === '소수' ? ' 1 은 소수가 아니야.' : ''),
      sol: ['주사위의 눈 1, 2, 3, 4, 5, 6 가운데 ' + o[0] + '인 것은 ' + o[1].join(', '), '모두 ' + o[1].length + '가지'] };
  });
  add('Z1', 'prob1', 1, function () {
    var r = ri(1, 5), b = ri(1, 5), x = Q(r, r + b);
    return { q: '주머니에 빨간 공 ' + r + '개와 파란 공 ' + b + '개가 들어 있다. 이 주머니에서 공 1개를 꺼낼 때, 빨간 공이 나올 확률은?', a: qs(x), p: { r: r, b: b },
      hint: '(확률) = ' + fr('그 일이 일어나는 경우의 수', '일어날 수 있는 모든 경우의 수') + ' 야.',
      sol: ['공은 모두 ' + r + ' + ' + b + ' = ' + (r + b) + '개이므로 일어날 수 있는 모든 경우의 수는 ' + (r + b), '빨간 공이 나오는 경우의 수는 ' + r, '구하는 확률은 ' + fr(r, r + b) + (x.d !== r + b ? ' = ' + fq(x) : '')] };
  });
  var ZDEV = [[[-2, -1, 0, 1, 2], 2], [[-3, -1, 0, 1, 3], 4], [[-4, -2, 0, 2, 4], 8], [[-3, -2, 0, 1, 4], 6], [[-1, -1, 1, 1], 1], [[-2, 0, 0, 2], 2], [[-3, -1, 1, 3], 5], [[-3, 1, 1, 1], 3]];
  add('Z1', 'mean', 1, function () {
    var o = pick(ZDEV), m = ri(5, 9), d = zshuf(o[0]).map(function (x) { return m + x; }), n = d.length, tot = d.reduce(function (s, x) { return s + x; }, 0);
    return { q: '자료 ' + d.join(', ') + ' 의 평균은?', a: String(m), p: { d: d },
      hint: '자료의 값을 모두 더한 다음 자료의 개수 ' + n + jo(n, '으로', '로') + ' 나눠.',
      sol: ['(평균) = ' + fr('자료의 값의 합', '자료의 개수'), fr(d.join(' + '), n) + ' = ' + fr(tot, n) + ' = ' + m] };
  });
  add('Z1', 'var', 2, function () {
    var o = pick(ZDEV), m = ri(5, 9), dv = zshuf(o[0]), d = dv.map(function (x) { return m + x; }), n = d.length, tot = d.reduce(function (s, x) { return s + x; }, 0), sq = dv.map(function (x) { return x * x; }), st = sq.reduce(function (s, x) { return s + x; }, 0);
    return { q: '자료 ' + d.join(', ') + ' 의 분산은?', a: String(o[1]), p: { d: d },
      hint: '평균을 먼저 구해. 그다음 각 값에서 평균을 뺀 수(편차)를 제곱해서 평균을 내.',
      sol: ['평균은 ' + fr(tot, n) + ' = ' + m, '편차(자료의 값 ' + M + ' 평균)는 ' + dv.map(sg).join(', '), '편차의 제곱은 ' + sq.join(', ') + ' 이고, 그 평균이 분산이다. ' + fr(sq.join(' + '), n) + ' = ' + fr(st, n) + ' = ' + o[1]] };
  });

  // ── Z2 공통수학1 ──
  add('Z2', 'remv', 1, function () {
    var k = pick([1, -1, 2, -2]), c = R() < .5 ? [nz(-5, 5), nz(-3, 3), 0, 1] : [nz(-6, 6), nz(-4, 4), 1], val = pv(c, k), F = v('f');
    return { q: '다항식 ' + poly(c) + jo(c[0], '을', '를') + ' ' + poly([-k, 1]) + ro(k) + ' 나누었을 때의 나머지는?', a: String(val), p: { c: c, k: k },
      hint: '직접 나누지 않아도 돼. ' + poly([-k, 1]) + ' = 0 이 되는 ' + X + ' = ' + sg(k) + jo(k, '을', '를') + ' 식에 넣은 값이 나머지야.',
      sol: ['나머지정리: 다항식 ' + F + par(X) + ' 를 ' + X + ' ' + M + ' ' + v('a') + ' 로 나누었을 때의 나머지는 ' + F + par(v('a')) + ' 이다.', poly([-k, 1]) + ' = 0 이 되는 값은 ' + X + ' = ' + sg(k) + ' 이다.', F + par(sg(k)) + ' = ' + psub(c, k) + ' = ' + sg(val)] };
  });
  add('Z2', 'fthm', 2, function () {
    var r = pick([1, -1, 2, -2]), k = nz(-5, 5), c0 = -r * r * r - k * r, K = v('k'); if (!c0) { k = k > 0 ? k + 1 : k - 1; c0 = -r * r * r - k * r; }
    var e = X + sup(3) + ' + ' + K + X + pm(c0), F = v('f');
    return { q: '다항식 ' + e + jo(c0, '이', '가') + ' ' + poly([-r, 1]) + ro(r) + ' 나누어떨어질 때, 상수 ' + K + ' 의 값은?', a: String(k), p: { r: r, k: k, c0: c0 },
      hint: '나누어떨어진다는 말은 나머지가 0 이라는 뜻이야. ' + X + ' = ' + sg(r) + jo(r, '을', '를') + ' 넣은 값이 0 이 되게 해.',
      sol: ['나누어떨어지면 나머지가 0 이다. ' + F + par(X) + ' = ' + e + ' 라 하면 인수정리에 따라 ' + F + par(sg(r)) + ' = 0', F + par(sg(r)) + ' = ' + zn(r) + sup(3) + ' + ' + K + ' × ' + zn(r) + pm(c0) + ' = ' + sg(r * r * r + c0) + (r < 0 ? ' ' + M + ' ' : ' + ') + (Math.abs(r) === 1 ? '' : Math.abs(r)) + K + ' = 0', K + ' = ' + sg(k)] };
  });
  add('Z2', 'disc', 2, function () {
    var p = nz(-5, 5), K = v('k'), D = v('D');
    if (R() < .5) return { q: '이차방정식 ' + X + sup(2) + pm(2 * p).replace(/(\d+)$/, '$1' + X) + ' + ' + K + ' = 0 이 중근을 가질 때, 상수 ' + K + ' 의 값은?', a: String(p * p), p: { t: 0, p: p },
      hint: '중근을 가지면 판별식 ' + D + ' = ' + v('b') + sup(2) + ' ' + M + ' 4' + v('a') + v('c') + ' 의 값이 0 이야.',
      sol: ['중근을 가질 조건은 판별식 ' + D + ' = ' + v('b') + sup(2) + ' ' + M + ' 4' + v('a') + v('c') + ' = 0 이다.', D + ' = ' + zn(2 * p) + sup(2) + ' ' + M + ' 4 × 1 × ' + K + ' = ' + 4 * p * p + ' ' + M + ' 4' + K + ' = 0', K + ' = ' + p * p] };
    p = pick([2, -2, 3, -3]);
    return { q: '이차방정식 ' + X + sup(2) + pm(2 * p).replace(/(\d+)$/, '$1' + X) + ' + ' + K + ' = 0 이 서로 다른 두 실근을 갖도록 하는 자연수 ' + K + ' 의 개수는?', a: String(p * p - 1), p: { t: 1, p: p },
      hint: '서로 다른 두 실근을 가지면 판별식 ' + D + ' = ' + v('b') + sup(2) + ' ' + M + ' 4' + v('a') + v('c') + ' 의 값이 0 보다 커.',
      sol: ['서로 다른 두 실근을 가질 조건은 판별식 ' + D + ' &gt; 0 이다.', D + ' = ' + zn(2 * p) + sup(2) + ' ' + M + ' 4 × 1 × ' + K + ' = ' + 4 * p * p + ' ' + M + ' 4' + K + ' &gt; 0 이므로 ' + K + ' &lt; ' + p * p, '자연수 ' + K + ' 는 1 부터 ' + (p * p - 1) + ' 까지, 모두 ' + (p * p - 1) + '개'] };
  });
  add('Z2', 'vieta', 1, function () {
    var s = nz(-6, 6), p = nz(-6, 6), t = ri(0, 2), c = [p, -s, 1], al = v('α'), be = v('β'), val = [s, p, s * s - 2 * p][t];
    var ask = [al + ' + ' + be, al + be, al + sup(2) + ' + ' + be + sup(2)][t];
    var sol = ['이차방정식 ' + v('a') + X + sup(2) + ' + ' + v('b') + X + ' + ' + v('c') + ' = 0 의 두 근의 합은 ' + M + fr(v('b'), v('a')) + ', 두 근의 곱은 ' + fr(v('c'), v('a')) + ' 이다.', al + ' + ' + be + ' = ' + M + fr(sg(-s), 1).replace(/<span class="fr"><span>(.*?)<\/span><span>1<\/span><\/span>/, zn(-s)) + ' = ' + sg(s) + ',  ' + al + be + ' = ' + sg(p)];
    if (t === 2) sol.push(ask + ' = ' + zsq(al + ' + ' + be) + ' ' + M + ' 2' + al + be + ' = ' + zn(s) + sup(2) + ' ' + M + ' 2 × ' + zn(p) + ' = ' + sg(val));
    return { q: '이차방정식 ' + poly(c) + ' = 0 의 두 근을 ' + al + ', ' + be + ' 라 할 때, ' + ask + ' 의 값은?', a: String(val), p: { s: s, p: p, t: t },
      hint: '근을 구하지 않아도 돼. 두 근의 합은 ' + M + fr(v('b'), v('a')) + ', 두 근의 곱은 ' + fr(v('c'), v('a')) + ' 야.' + (t === 2 ? ' ' + ask + ' = ' + zsq(al + ' + ' + be) + ' ' + M + ' 2' + al + be + ' 로 고쳐.' : ''), sol: sol };
  });
  add('Z2', 'qin', 2, function () {
    var eq = R() < .5, a = ri(-4, 3), b = a + ri(2, 5), c = [a * b, -(a + b), 1], n = eq ? b - a + 1 : b - a - 1, rel = eq ? ' ≤ ' : ' &lt; ', xs = upto(eq ? a : a + 1, eq ? b : b - 1, sg);
    return { q: '이차부등식 ' + poly(c) + rel + '0 을 만족시키는 정수 ' + X + ' 의 개수는?', a: String(n), p: { a: a, b: b, eq: eq },
      hint: '좌변을 인수분해해서 그래프가 ' + X + '축과 만나는 두 점을 찾아. 그래프가 ' + X + '축보다 아래에 있는 범위가 답이야.',
      sol: ['좌변을 인수분해한다. ' + lf(a) + lf(b) + rel + '0', '이차함수 ' + Yz + ' = ' + lf(a) + lf(b) + ' 의 그래프는 아래로 볼록하고 ' + X + '축과 ' + X + ' = ' + sg(a) + ', ' + X + ' = ' + sg(b) + ' 에서 만난다. 그래프가 ' + X + '축보다 ' + (eq ? '위에 있지 않은' : '아래에 있는') + ' 범위는 ' + sg(a) + rel + X + rel + sg(b), '정수 ' + X + ' 는 ' + dotted(xs, ', ', 3) + ' 로 모두 ' + n + '개'] };
  });
  add('Z2', 'qall', 2, function () {
    var p = nz(-3, 3), K = v('k'), D = v('D');
    return { q: '모든 실수 ' + X + ' 에 대하여 이차부등식 ' + X + sup(2) + pm(2 * p).replace(/(\d+)$/, '$1' + X) + ' + ' + K + ' &gt; 0 이 성립하도록 하는 정수 ' + K + ' 의 최솟값은?', a: String(p * p + 1), p: { p: p },
      hint: '그래프가 ' + X + '축과 만나지 않고 늘 위에 떠 있어야 해. 판별식의 값이 0 보다 작으면 돼.',
      sol: ['이차함수 ' + Yz + ' = ' + X + sup(2) + pm(2 * p).replace(/(\d+)$/, '$1' + X) + ' + ' + K + ' 의 그래프는 아래로 볼록하다. 늘 ' + X + '축보다 위에 있으려면 ' + X + '축과 만나지 않아야 한다.', '판별식 ' + D + ' = ' + zn(2 * p) + sup(2) + ' ' + M + ' 4' + K + ' = ' + 4 * p * p + ' ' + M + ' 4' + K + ' &lt; 0 이므로 ' + K + ' &gt; ' + p * p, '정수 ' + K + ' 의 최솟값은 ' + (p * p + 1)] };
  });
  add('Z2', 'absv', 1, function () {
    var a = nz(-5, 6), r = ri(1, 6), big = ri(0, 1), e = '|' + poly([-a, 1]) + '|';
    return { q: '방정식 ' + e + ' = ' + r + ' 의 두 근 중 ' + (big ? '큰' : '작은') + ' 근은?', a: String(big ? a + r : a - r), p: { a: a, r: r, big: big },
      hint: '절댓값이 ' + r + ' 인 수는 ' + r + jo(r, '과', '와') + ' ' + sg(-r) + ', 둘이야.',
      sol: ['절댓값이 ' + r + ' 인 수는 ' + r + ' 또는 ' + sg(-r) + ' 이다. ' + poly([-a, 1]) + ' = ' + r + ' 또는 ' + poly([-a, 1]) + ' = ' + sg(-r), X + ' = ' + sg(a + r) + ' 또는 ' + X + ' = ' + sg(a - r) + ' 이므로 ' + (big ? '큰' : '작은') + ' 근은 ' + sg(big ? a + r : a - r)] };
  });
  add('Z2', 'absin', 2, function () {
    var a = nz(-4, 5), r = ri(2, 5), eq = R() < .5, n = eq ? 2 * r + 1 : 2 * r - 1, rel = eq ? ' ≤ ' : ' &lt; ', e = '|' + poly([-a, 1]) + '|';
    return { q: '부등식 ' + e + rel + r + jo(r, '을', '를') + ' 만족시키는 정수 ' + X + ' 의 개수는?', a: String(n), p: { a: a, r: r, eq: eq },
      hint: e + ' 는 수직선에서 ' + X + ' 와 ' + sg(a) + ' 사이의 거리야. 거리가 ' + r + (eq ? ' 이하' : ' 보다 작은') + ' 범위를 찾아.',
      sol: [e + rel + r + ' 는 ' + sg(-r) + rel + poly([-a, 1]) + rel + r + ' 와 같다.', '각 변에 ' + sg(a) + jo(a, '을', '를') + ' 더하면 ' + sg(a - r) + rel + X + rel + sg(a + r), '정수 ' + X + ' 는 ' + dotted(upto(eq ? a - r : a - r + 1, eq ? a + r : a + r - 1, sg), ', ', 3) + ' 로 모두 ' + n + '개'] };
  });
  add('Z2', 'perm', 1, function () {
    var n = ri(4, 6), r = ri(2, 3), fac = R() < .3, val = fac ? fact(n - 1) : P(n, r);
    if (fac) return { q: (n - 1) + '! 의 값은?', a: String(val), p: { t: 1, n: n - 1 }, hint: (n - 1) + '! 은 ' + (n - 1) + ' 부터 1 까지의 자연수를 모두 곱한 수야.', sol: [(n - 1) + '! = ' + upto(1, n - 1, function (i) { return n - i; }).join(' × ') + ' = ' + val] };
    return { q: cnr(n, r, 'P') + ' 의 값은?', a: String(val), p: { t: 0, n: n, r: r },
      hint: cnr(n, r, 'P') + ' 는 ' + n + ' 부터 1 씩 줄여 가며 ' + r + '개를 곱한 수야.',
      sol: ['서로 다른 ' + n + '개에서 ' + r + '개를 골라 한 줄로 세우는 경우의 수다. ' + n + ' 부터 1 씩 줄여 가며 ' + r + '개를 곱한다.', cnr(n, r, 'P') + ' = ' + upto(0, r - 1, function (i) { return n - i; }).join(' × ') + ' = ' + val] };
  });
  add('Z2', 'comb', 1, function () {
    var n = ri(4, 7), r = ri(2, 3), val = C(n, r);
    return { q: cnr(n, r) + ' 의 값은?', a: String(val), p: { n: n, r: r },
      hint: cnr(n, r) + ' = ' + fr(cnr(n, r, 'P'), r + '!') + ' 야. 순서를 따지지 않으니까 ' + r + '! 로 나눠.',
      sol: ['서로 다른 ' + n + '개에서 순서를 따지지 않고 ' + r + '개를 고르는 경우의 수다. 줄 세우는 경우의 수 ' + cnr(n, r, 'P') + ' 를, 같은 것으로 치는 ' + r + '! 가지로 나눈다.', cnr(n, r) + ' = ' + fr(upto(0, r - 1, function (i) { return n - i; }).join(' × '), upto(0, r - 1, function (i) { return r - i; }).join(' × ')) + ' = ' + fr(P(n, r), fact(r)) + ' = ' + val] };
  });
  add('Z2', 'rule', 1, function () {
    var a = ri(2, 5), b = ri(2, 5), mul = R() < .5, o;
    if (mul) { o = pick([['티셔츠 ' + a + '종류와 바지 ' + b + '종류가 있다. 티셔츠와 바지를 하나씩 골라 입는 경우의 수는?', '티셔츠를 고르고, 이어서 바지를 고른다'], ['집에서 학교까지 가는 길이 ' + a + '가지, 학교에서 도서관까지 가는 길이 ' + b + '가지 있다. 집에서 학교를 거쳐 도서관까지 가는 경우의 수는?', '학교까지 가고, 이어서 도서관까지 간다'], ['김밥 ' + a + '종류와 음료 ' + b + '종류가 있다. 김밥과 음료를 하나씩 고르는 경우의 수는?', '김밥을 고르고, 이어서 음료를 고른다']]);
      return { q: o[0], a: String(a * b), p: { mul: 1, a: a, b: b }, hint: '두 가지를 이어서 다 해야 하면 경우의 수를 곱해.', sol: [o[1] + '. 두 일이 잇달아 일어나므로 곱의 법칙을 쓴다.', a + ' × ' + b + ' = ' + a * b] }; }
    o = pick([['집에서 학교까지 가는 버스 노선이 ' + a + '가지, 지하철 노선이 ' + b + '가지 있다. 버스 또는 지하철 가운데 하나를 타고 학교까지 가는 경우의 수는?', '버스와 지하철을 동시에 탈 수는 없다'], ['매점에 빵이 ' + a + '종류, 과자가 ' + b + '종류 있다. 빵 또는 과자 가운데 하나만 고르는 경우의 수는?', '빵과 과자를 동시에 고르지 않는다']]);
    return { q: o[0], a: String(a + b), p: { mul: 0, a: a, b: b }, hint: '둘 중 하나만 하면 되면 경우의 수를 더해.', sol: [o[1] + '. 두 일이 동시에 일어나지 않으므로 합의 법칙을 쓴다.', a + ' + ' + b + ' = ' + (a + b)] };
  });

  // ── Z3 공통수학2 ──
  add('Z3', 'dist', 1, function () {
    var T = pick([[3, 4, 5], [4, 3, 5], [6, 8, 10], [8, 6, 10], [5, 12, 13], [12, 5, 13]]), sx = pick([1, -1]), sy = pick([1, -1]), x1 = ri(-3, 3), y1 = ri(-3, 3), x2 = x1 + sx * T[0], y2 = y1 + sy * T[1];
    return { q: '두 점 ' + zpt(x1, y1) + ', ' + zpt(x2, y2) + ' 사이의 거리는?', a: String(T[2]), p: { x1: x1, y1: y1, x2: x2, y2: y2 },
      hint: '가로로 ' + T[0] + ', 세로로 ' + T[1] + ' 만큼 떨어져 있어. 두 길이를 변으로 하는 직각삼각형의 빗변이 거리야.',
      sol: ['두 점 사이의 거리는 ' + rt('(' + X + ' 좌표의 차)' + sup(2) + ' + (' + Yz + ' 좌표의 차)' + sup(2)) + ' 이다.', rt(zsq(sg(x2) + ' ' + M + ' ' + zn(x1)) + ' + ' + zsq(sg(y2) + ' ' + M + ' ' + zn(y1))) + ' = ' + rt(T[0] * T[0] + ' + ' + T[1] * T[1]) + ' = ' + rt(T[2] * T[2]) + ' = ' + T[2]] };
  });
  add('Z3', 'lperp', 1, function () {
    var k = pick([2, 3, 4, -2, -3, -4]), c = nz(-5, 5), par0 = R() < .4, m = Q(-1, k);
    if (par0) return { q: '직선 ' + Yz + ' = ' + poly([c, k]) + ' 에 평행한 직선의 기울기는?', a: String(k), p: { t: 0, k: k }, hint: '평행한 두 직선은 기울기가 같아.', sol: ['평행한 두 직선은 기울기가 같다.', '직선 ' + Yz + ' = ' + poly([c, k]) + ' 의 기울기는 ' + sg(k) + ' 이므로 구하는 기울기도 ' + sg(k)] };
    return { q: '직선 ' + Yz + ' = ' + poly([c, k]) + ' 에 수직인 직선의 기울기는?', a: qs(m), p: { t: 1, k: k },
      hint: '수직인 두 직선의 기울기를 곱하면 ' + M + '1 이야.',
      sol: ['수직인 두 직선의 기울기의 곱은 ' + M + '1 이다.', '구하는 기울기를 ' + v('m') + ' 이라 하면 ' + zn(k) + ' × ' + v('m') + ' = ' + M + '1', v('m') + ' = ' + fq(m)] };
  });
  add('Z3', 'leq', 2, function () {
    var k = nz(-3, 3), c = nz(-5, 5), p = nz(-3, 3), q = ri(-4, 5), b = q - k * p, B = v('b');
    return { q: '점 ' + zpt(p, q) + ' 를 지나고 직선 ' + Yz + ' = ' + poly([c, k]) + ' 에 평행한 직선의 ' + Yz + '절편은?', a: String(b), p: { k: k, p: p, q: q },
      hint: '평행하면 기울기가 같아. 기울기가 ' + sg(k) + ' 이고 점 ' + zpt(p, q) + ' 를 지나는 직선을 구해.',
      sol: ['평행한 직선은 기울기가 같으므로 구하는 직선의 기울기는 ' + sg(k) + ' 이다.', '기울기가 ' + v('m') + ' 이고 점 (' + sb(X, 1) + ', ' + sb(Yz, 1) + ') 을 지나는 직선의 방정식은 ' + Yz + ' ' + M + ' ' + sb(Yz, 1) + ' = ' + v('m') + par(X + ' ' + M + ' ' + sb(X, 1)), Yz + (q ? pm(-q) : '') + ' = ' + (k === 1 ? '' : k === -1 ? M : sg(k)) + par(poly([-p, 1])) + ' 을 정리하면 ' + Yz + ' = ' + poly([b, k]), Yz + '절편은 ' + sg(b)] };
  });
  add('Z3', 'crad', 2, function () {
    var a = ri(-3, 3), b = nz(-3, 3), r = ri(2, 5), A = -2 * a, B = -2 * b, Cc = a * a + b * b - r * r;
    var e = X + sup(2) + ' + ' + Yz + sup(2) + (A ? pm(A).replace(/(\d+)$/, '$1' + X) : '') + pm(B).replace(/(\d+)$/, '$1' + Yz) + (Cc ? pm(Cc) : '');
    return { q: '원 ' + e + ' = 0 의 반지름의 길이는?', a: String(r), p: { a: a, b: b, r: r },
      hint: X + ' 끼리, ' + Yz + ' 끼리 묶어서 완전제곱식 두 개로 고쳐. ' + zsq(X + ' ' + M + ' ' + v('a')) + ' + ' + zsq(Yz + ' ' + M + ' ' + v('b')) + ' = ' + v('r') + sup(2) + ' 꼴이 되면 ' + v('r') + ' 가 반지름의 길이야.',
      sol: [X + ' 끼리, ' + Yz + ' 끼리 묶어 완전제곱식으로 고친다.', (a ? zsq(poly([-a, 1])) : X + sup(2)) + ' + ' + zsq(poly([-b, 1], Yz)) + ' = ' + (a ? a * a + ' + ' : '') + b * b + (Cc ? pm(-Cc) : '') + ' = ' + r * r, r * r + ' = ' + r + sup(2) + ' 이므로 반지름의 길이는 ' + r] };
  });
  add('Z3', 'ccen', 1, function () {
    var a = nz(-4, 4), b = nz(-4, 4), r = ri(2, 6), t = ri(0, 2), e = zsq(poly([-a, 1])) + ' + ' + zsq(poly([-b, 1], Yz)) + ' = ' + r * r;
    return { q: '원 ' + e + ' 의 ' + ['중심의 ' + X + '좌표는?', '중심의 ' + Yz + '좌표는?', '반지름의 길이는?'][t], a: String([a, b, r][t]), p: { a: a, b: b, r: r, t: t },
      hint: '원 ' + zsq(X + ' ' + M + ' ' + v('a')) + ' + ' + zsq(Yz + ' ' + M + ' ' + v('b')) + ' = ' + v('r') + sup(2) + ' 의 중심은 (' + v('a') + ', ' + v('b') + '), 반지름의 길이는 ' + v('r') + ' 야. 괄호 안의 부호에 조심해.',
      sol: ['원 ' + zsq(X + ' ' + M + ' ' + v('a')) + ' + ' + zsq(Yz + ' ' + M + ' ' + v('b')) + ' = ' + v('r') + sup(2) + ' 의 중심은 (' + v('a') + ', ' + v('b') + '), 반지름의 길이는 ' + v('r') + ' 이다.', e + ' 에서 ' + (a < 0 ? poly([-a, 1]) + ' = ' + X + ' ' + M + ' ' + zn(a) + ',  ' : '') + (b < 0 ? poly([-b, 1], Yz) + ' = ' + Yz + ' ' + M + ' ' + zn(b) + ',  ' : '') + r * r + ' = ' + r + sup(2), '중심은 ' + zpt(a, b) + ', 반지름의 길이는 ' + r + ' 이므로 답은 ' + sg([a, b, r][t])] };
  });
  add('Z3', 'shift', 2, function () {
    var m = nz(-3, 3), n = nz(-4, 4), t = m + pick([-2, -1, 1, 2, 3]), k = (t - m) * (t - m) + n, K = v('k');
    return { q: '함수 ' + Yz + ' = ' + X + sup(2) + ' 의 그래프를 ' + X + '축의 방향으로 ' + sg(m) + ' 만큼, ' + Yz + '축의 방향으로 ' + sg(n) + ' 만큼 평행이동한 그래프가 점 ' + '(' + sg(t) + ', ' + K + ')' + ' 를 지날 때, ' + K + ' 의 값은?', a: String(k), p: { m: m, n: n, t: t },
      hint: X + ' 대신 ' + poly([-m, 1]) + ', ' + Yz + ' 대신 ' + poly([-n, 1], Yz) + jo(n, '을', '를') + ' 넣어. 부호가 반대로 들어가는 데 조심해.',
      sol: [X + '축의 방향으로 ' + sg(m) + ' 만큼, ' + Yz + '축의 방향으로 ' + sg(n) + ' 만큼 평행이동하면 ' + X + ' 대신 ' + X + ' ' + M + ' ' + zn(m) + ', ' + Yz + ' 대신 ' + Yz + ' ' + M + ' ' + zn(n) + jo(n, '을', '를') + ' 넣는다.', Yz + pm(-n) + ' = ' + zsq(poly([-m, 1])) + ' 이므로 ' + Yz + ' = ' + zsq(poly([-m, 1])) + pm(n), X + ' = ' + sg(t) + jo(t, '을', '를') + ' 넣으면 ' + K + ' = ' + zsq(sg(t) + pm(-m)) + pm(n) + ' = ' + (t - m) * (t - m) + pm(n) + ' = ' + sg(k)] };
  });
  add('Z3', 'sym', 1, function () {
    var a = nz(-5, 5), b = nz(-5, 5), t = ri(0, 3), w = ri(0, 1); if (a === b) b = -b; if (a === -b && t === 2) b = b > 0 ? b + 1 : b - 1;
    var P2 = [[a, -b], [-a, b], [-a, -b], [b, a]][t], nm = [X + '축', Yz + '축', '원점', '직선 ' + Yz + ' = ' + X][t];
    return { q: '점 ' + zpt(a, b) + jo(b, '을', '를') + ' ' + nm + '에 대하여 대칭이동한 점의 ' + (w ? Yz : X) + '좌표는?', a: String(P2[w]), p: { a: a, b: b, t: t, w: w },
      hint: [X + '축에 대하여 접으면 ' + Yz + '좌표의 부호만 바뀌어.', Yz + '축에 대하여 접으면 ' + X + '좌표의 부호만 바뀌어.', '원점에 대하여 대칭이동하면 두 좌표의 부호가 모두 바뀌어.', '직선 ' + Yz + ' = ' + X + ' 에 대하여 대칭이동하면 ' + X + '좌표와 ' + Yz + '좌표가 서로 바뀌어.'][t],
      sol: [[X + '축에 대하여 대칭이동하면 ' + Yz + '좌표의 부호만 바뀐다.', Yz + '축에 대하여 대칭이동하면 ' + X + '좌표의 부호만 바뀐다.', '원점에 대하여 대칭이동하면 ' + X + '좌표와 ' + Yz + '좌표의 부호가 모두 바뀐다.', '직선 ' + Yz + ' = ' + X + ' 에 대하여 대칭이동하면 ' + X + '좌표와 ' + Yz + '좌표가 서로 바뀐다.'][t], zpt(a, b) + ' → ' + zpt(P2[0], P2[1]) + ' 이므로 ' + (w ? Yz : X) + '좌표는 ' + sg(P2[w])] };
  });
  add('Z3', 'nset', 1, function () {
    var c = ri(1, 4), a = c + ri(1, 5), b = c + ri(1, 5), u = a + b - c, nA = v('n') + '(A)', nB = v('n') + '(B)', nU = v('n') + '(A ∪ B)', nI = v('n') + '(A ∩ B)', rev = R() < .4;
    if (rev) return { q: '두 집합 A, B 에 대하여 ' + nA + ' = ' + a + ', ' + nB + ' = ' + b + ', ' + nU + ' = ' + u + ' 일 때, ' + nI + ' 의 값은?', a: String(c), p: { a: a, b: b, c: c, rev: 1 },
      hint: nU + ' = ' + nA + ' + ' + nB + ' ' + M + ' ' + nI + ' 에 아는 수를 넣어.',
      sol: [nU + ' = ' + nA + ' + ' + nB + ' ' + M + ' ' + nI, u + ' = ' + a + ' + ' + b + ' ' + M + ' ' + nI + ' 이므로 ' + nI + ' = ' + (a + b) + ' ' + M + ' ' + u + ' = ' + c] };
    return { q: '두 집합 A, B 에 대하여 ' + nA + ' = ' + a + ', ' + nB + ' = ' + b + ', ' + nI + ' = ' + c + ' 일 때, ' + nU + ' 의 값은?', a: String(u), p: { a: a, b: b, c: c, rev: 0 },
      hint: '그냥 더하면 두 집합에 모두 들어 있는 원소를 2번 세게 돼. 한 번 빼 줘.',
      sol: [nA + ' + ' + nB + ' 는 A ∩ B 의 원소를 2번 센다. 한 번 뺀다.', nU + ' = ' + nA + ' + ' + nB + ' ' + M + ' ' + nI + ' = ' + a + ' + ' + b + ' ' + M + ' ' + c + ' = ' + u] };
  });
  add('Z3', 'subs', 1, function () {
    var n = ri(3, 5), inc = R() < .4, el = upto(1, n).join(', '), val = Math.pow(2, inc ? n - 1 : n);
    if (inc) return { q: '집합 A = {' + el + '} 의 부분집합 중에서 원소 1 을 반드시 포함하는 것의 개수는?', a: String(val), p: { n: n, inc: 1 },
      hint: '1 은 넣기로 정해졌어. 남은 원소 ' + (n - 1) + '개를 하나씩 넣을지 뺄지만 정하면 돼.',
      sol: ['1 은 반드시 넣는다. 남은 원소 ' + (n - 1) + '개는 저마다 넣거나 빼거나, 2가지씩이다.', '2' + sup(n - 1) + ' = ' + val] };
    return { q: '집합 A = {' + el + '} 의 부분집합의 개수는?', a: String(val), p: { n: n, inc: 0 },
      hint: '원소마다 넣거나 빼거나, 2가지씩이야. 원소가 ' + n + '개이면 2 를 ' + n + '번 곱해.',
      sol: ['부분집합을 만들 때 원소 ' + n + '개는 저마다 넣거나 빼거나, 2가지씩이다. 아무것도 넣지 않은 공집합과 A 자신도 부분집합이다.', '2' + sup(n) + ' = ' + val] };
  });
  add('Z3', 'comp', 1, function () {
    var a = pick([2, 3, -1, -2]), b = nz(-4, 4), c = nz(-3, 3), t = nz(-2, 3), F = v('f'), Gf = v('g'), gf = R() < .5;
    var f = function (x) { return a * x + b; }, g = function (x) { return x * x + c; }, in1 = gf ? f(t) : g(t), val = gf ? g(in1) : f(in1);
    return { q: '두 함수 ' + F + par(X) + ' = ' + poly([b, a]) + ', ' + Gf + par(X) + ' = ' + poly([c, 0, 1]) + ' 에 대하여 ' + (gf ? Gf + par(F + par(sg(t))) : F + par(Gf + par(sg(t)))) + ' 의 값은?', a: String(val), p: { a: a, b: b, c: c, t: t, gf: gf },
      hint: '안쪽 괄호부터 계산해. ' + (gf ? F : Gf) + par(sg(t)) + ' 의 값을 먼저 구하고, 그 값을 ' + (gf ? Gf : F) + ' 에 넣어.',
      sol: ['안쪽부터 계산한다. ' + (gf ? F + par(sg(t)) + ' = ' + psub([b, a], t) : Gf + par(sg(t)) + ' = ' + psub([c, 0, 1], t)) + ' = ' + sg(in1), (gf ? Gf + par(sg(in1)) + ' = ' + psub([c, 0, 1], in1) : F + par(sg(in1)) + ' = ' + psub([b, a], in1)) + ' = ' + sg(val)] };
  });
  add('Z3', 'inv', 1, function () {
    var a = pick([2, 3, 4, -2, -3]), b = nz(-5, 5), x0 = nz(-3, 4), k = a * x0 + b, F = v('f'), K = v('k');
    return { q: '함수 ' + F + par(X) + ' = ' + poly([b, a]) + ' 에 대하여 ' + F + sup(M + '1') + par(sg(k)) + ' 의 값은?', a: String(x0), p: { a: a, b: b, k: k },
      hint: F + sup(M + '1') + par(sg(k)) + ' 는 “' + F + ' 에 넣었더니 ' + sg(k) + jo(k, '이', '가') + ' 나온 수”야. ' + poly([b, a]) + ' = ' + sg(k) + ' 를 풀어.',
      sol: [F + sup(M + '1') + par(sg(k)) + ' = ' + K + ' 라 하면 ' + F + par(K) + ' = ' + sg(k) + ' 이다. 역함수는 화살표를 거꾸로 읽는다.', poly([b, a], K) + ' = ' + sg(k) + ' 이므로 ' + poly([0, a], K) + ' = ' + sg(k - b), K + ' = ' + sg(x0)] };
  });
  add('Z3', 'asym', 1, function () {
    var k = nz(-4, 4), p = nz(-4, 4), q = nz(-4, 4), t = ri(0, 1), e = Yz + ' = ' + fr(sg(k), poly([-p, 1])) + pm(q);
    return { q: '함수 ' + e + ' 의 그래프의 점근선 중 ' + (t ? Yz + '축에 평행한 것은 직선 ' + X + ' = □ 이다.' : X + '축에 평행한 것은 직선 ' + Yz + ' = □ 이다.') + ' □ 안에 알맞은 수는?', a: String(t ? p : q), p: { k: k, p: p, q: q, t: t },
      hint: '분모가 0 이 되는 ' + X + ' 의 값에서 세로 점근선이 생기고, 분수 뒤에 더한 수가 가로 점근선의 높이야.',
      sol: ['함수 ' + Yz + ' = ' + fr(v('k'), X + ' ' + M + ' ' + v('p')) + ' + ' + v('q') + ' 의 그래프의 점근선은 두 직선 ' + X + ' = ' + v('p') + ', ' + Yz + ' = ' + v('q') + ' 이다.', '분모 ' + poly([-p, 1]) + ' 이 0 이 되는 값은 ' + X + ' = ' + sg(p) + ' 이고, 분수에 더한 수는 ' + sg(q) + ' 이다.', '점근선은 ' + X + ' = ' + sg(p) + ', ' + Yz + ' = ' + sg(q) + ' 이므로 □ = ' + sg(t ? p : q)] };
  });
  add('Z3', 'irr', 1, function () {
    var p = nz(-4, 4), q = nz(-3, 4), s = pick([1, 2, 3, 4]), t = p + s * s, F = v('f'), e = rt(poly([-p, 1])) + pm(q);
    if (R() < .5) return { q: '함수 ' + F + par(X) + ' = ' + e + ' 에 대하여 ' + F + par(sg(t)) + ' 의 값은?', a: String(s + q), p: { p: p, q: q, t: t, w: 0 },
      hint: X + ' 의 자리에 ' + sg(t) + jo(t, '을', '를') + ' 넣고 √ 안부터 계산해.',
      sol: [F + par(sg(t)) + ' = ' + rt(sg(t) + pm(-p)) + pm(q) + ' = ' + rt(s * s) + pm(q), rt(s * s) + ' = ' + s + ' 이므로 ' + F + par(sg(t)) + ' = ' + s + pm(q) + ' = ' + sg(s + q)] };
    return { q: '함수 ' + Yz + ' = ' + e + ' 의 정의역은 {' + X + ' | ' + X + ' ≥ □} 이다. □ 안에 알맞은 수는?', a: String(p), p: { p: p, q: q, w: 1 },
      hint: '√ 안의 식의 값은 0 이상이어야 해. ' + poly([-p, 1]) + ' ≥ 0 을 풀어.',
      sol: ['√ 안의 식의 값이 0 이상일 때만 함숫값이 실수다. ' + poly([-p, 1]) + ' ≥ 0', X + ' ≥ ' + sg(p) + ' 이므로 □ = ' + sg(p)] };
  });
  // ── Z1 중학 수학: 도형 (2026-12-30 "중학수학에 기하파트가 부실한 거 같아" · "합동도 빼먹지 말고") ──
  // 점 이름은 교과서처럼 바로 선 글자로 쓴다(zup). 각의 크기는 "x° 라 할 때 x 의 값" 으로 묻는다.
  function zup(s) { return '<span class="up">' + s + '</span>'; }
  function zag(s) { return '∠' + zup(s); }
  function ztr(s) { return '△' + zup(s); }
  function zxq(what) { return what + (/[가-힣]$/.test(what) ? '의 크기를 ' : ' 의 크기를 ') + X + '° 라 할 때, ' + X + ' 의 값은?'; }
  add('Z1', 'angp', 1, function () {
    var t = ri(0, 3), a, b, k, c, d, x, w;
    if (t === 0) { do { a = 5 * ri(5, 31); } while (a === 90);
      return { q: '두 직선이 한 점에서 만날 때 생기는 네 각 가운데 한 각의 크기가 ' + a + '° 이다. ' + zxq('이 각과 이웃한 각'), a: String(180 - a), p: { t: t, a: a },
        hint: '이웃한 두 각을 붙이면 일직선이 돼. 일직선은 180° 야.', sol: ['이웃한 두 각의 크기의 합은 180° 이다.', X + ' = 180 ' + M + ' ' + a + ' = ' + (180 - a)] }; }
    if (t === 1) { k = ri(2, 3); x = 5 * ri(2, 6); c = 10 * ri(1, 4); d = k * x + c; w = pick(['맞꼭지각', '동위각', '엇각']);
      return { q: (w === '맞꼭지각' ? '두 직선이 한 점에서 만날 때 생기는 한 쌍의 맞꼭지각' : '평행한 두 직선이 다른 한 직선과 만날 때 생기는 한 쌍의 ' + w) + '의 크기가 각각 ' + par(k + X + ' + ' + c) + '°, ' + d + '° 이다. ' + X + ' 의 값은?', a: String(x), p: { t: t, k: k, c: c, d: d, w: w },
        hint: w === '맞꼭지각' ? '맞꼭지각의 크기는 서로 같아. 두 식을 같다고 놓아.' : '두 직선이 평행하면 ' + w + '의 크기는 서로 같아. 두 식을 같다고 놓아.',
        sol: [w === '맞꼭지각' ? '맞꼭지각의 크기는 서로 같다.' : '두 직선이 평행하면 ' + w + '의 크기는 서로 같다.', k + X + ' + ' + c + ' = ' + d, k + X + ' = ' + (d - c), X + ' = ' + x] }; }
    do { a = 5 * ri(5, 16); b = 5 * ri(5, 16); } while (a + b > 150 || a === b);
    if (t === 2) return { q: '삼각형 ' + zup('ABC') + ' 에서 ' + zag('A') + ' = ' + a + '°, ' + zag('B') + ' = ' + b + '° 이다. ' + zxq(zag('C') + ' 의 외각'), a: String(a + b), p: { t: t, a: a, b: b },
      hint: '삼각형의 한 외각의 크기는 그와 이웃하지 않는 두 내각의 크기를 더한 것과 같아.', sol: ['삼각형의 한 외각의 크기는 그와 이웃하지 않는 두 내각의 크기의 합과 같다.', X + ' = ' + a + ' + ' + b + ' = ' + (a + b)] };
    return { q: '삼각형 ' + zup('ABC') + ' 에서 ' + zag('A') + ' = ' + a + '°, ' + zag('B') + ' = ' + b + '° 이다. ' + zxq(zag('C')), a: String(180 - a - b), p: { t: t, a: a, b: b },
      hint: '삼각형의 세 내각의 크기를 모두 더하면 180° 야.', sol: ['삼각형의 세 내각의 크기의 합은 180° 이다.', X + ' = 180 ' + M + ' ' + a + ' ' + M + ' ' + b + ' = ' + (180 - a - b)] };
  });
  add('Z1', 'polya', 1, function () {
    var t = ri(0, 3), NM = { 5: '오', 6: '육', 7: '칠', 8: '팔', 9: '구', 10: '십', 12: '십이' }, n = t === 0 || t === 3 ? ri(5, 10) : pick([5, 6, 8, 9, 10, 12]), S = 180 * (n - 2), e = 360 / n;
    var f1 = v('n') + '각형의 내각의 크기의 합은 180° × ' + par(v('n') + ' ' + M + ' 2') + ' 이다.';
    if (t === 0) return { q: NM[n] + '각형의 내각의 크기의 합을 ' + X + '° 라 할 때, ' + X + ' 의 값은?', a: String(S), p: { t: t, n: n },
      hint: '한 꼭짓점에서 대각선을 모두 그으면 삼각형 ' + (n - 2) + '개로 나뉘어.', sol: [f1, X + ' = 180 × ' + par(n + ' ' + M + ' 2') + ' = 180 × ' + (n - 2) + ' = ' + S] };
    if (t === 1) return { q: '정' + NM[n] + '각형의 한 외각의 크기를 ' + X + '° 라 할 때, ' + X + ' 의 값은?', a: String(e), p: { t: t, n: n },
      hint: '다각형의 외각의 크기를 모두 더하면 언제나 360° 야. 정다각형은 외각의 크기가 모두 같아.', sol: ['다각형의 외각의 크기의 합은 360° 이다.', '정' + NM[n] + '각형은 크기가 같은 외각이 ' + n + '개이다.', X + ' = 360 ÷ ' + n + ' = ' + e] };
    if (t === 2) return { q: '정' + NM[n] + '각형의 한 내각의 크기를 ' + X + '° 라 할 때, ' + X + ' 의 값은?', a: String(180 - e), p: { t: t, n: n },
      hint: '한 외각의 크기 360° ÷ ' + n + ' 을 먼저 구해. 내각과 외각을 더하면 180° 야.', sol: ['한 외각의 크기는 360° ÷ ' + n + ' = ' + e + '° 이다.', '한 꼭짓점에서 내각과 외각의 크기의 합은 180° 이다.', X + ' = 180 ' + M + ' ' + e + ' = ' + (180 - e)] };
    return { q: '내각의 크기의 합이 ' + S + '° 인 다각형의 변의 개수는?', a: String(n), p: { t: t, n: n },
      hint: '변의 개수를 ' + v('n') + ' 이라 하고 180 × ' + par(v('n') + ' ' + M + ' 2') + ' = ' + S + ' 를 풀어.', sol: [f1, '180 × ' + par(v('n') + ' ' + M + ' 2') + ' = ' + S, v('n') + ' ' + M + ' 2 = ' + (n - 2), v('n') + ' = ' + n] };
  });
  add('Z1', 'congl', 1, function () {
    var t = ri(0, 3), s = zshuf([4, 5, 6, 7, 8, 9, 10]).slice(0, 3), n2 = t === 3 ? pick(['EFD', 'FDE']) : 'DEF', k = ri(0, 2), a, b, S1 = ['AB', 'BC', 'CA'], S2 = [0, 1, 2].map(function (i) { return n2.charAt(i) + n2.charAt((i + 1) % 3); });
    var base = ztr('ABC') + ' ≡ ' + ztr(n2) + ' 이고 ', co = '합동 기호는 대응하는 꼭짓점의 순서대로 쓴다. ' + [0, 1, 2].map(function (i) { return zup('ABC'.charAt(i)) + ' 와 ' + zup(n2.charAt(i)); }).join(', ') + ' 가 각각 대응한다.';
    do { a = 5 * ri(8, 16); b = 5 * ri(6, 14); } while (a + b > 150 || a === b || 180 - a - b === a || 180 - a - b === b);
    if (t === 0 || t === 3) return { q: base + segm('AB') + ' = ' + s[0] + ', ' + segm('BC') + ' = ' + s[1] + ', ' + segm('CA') + ' = ' + s[2] + ' 일 때, ' + segm(S2[k]) + ' 의 길이는?', a: String(s[k]), p: { t: t, s: s, k: k, n2: n2 },
      hint: '기호에 쓴 꼭짓점의 순서를 봐. 첫째끼리, 둘째끼리, 셋째끼리 대응해. 대응변의 길이는 서로 같아.', sol: [co, '변 ' + zup(S2[k]) + ' 의 대응변은 변 ' + zup(S1[k]) + ' 이다.', segm(S2[k]) + ' = ' + segm(S1[k]) + ' = ' + s[k]] };
    if (t === 1) { k = ri(0, 1); return { q: base + zag('A') + ' = ' + a + '°, ' + zag('B') + ' = ' + b + '° 이다. ' + zxq(zag('DE'.charAt(k))), a: String([a, b][k]), p: { t: t, a: a, b: b, k: k },
      hint: '기호에 쓴 꼭짓점의 순서를 봐. 대응각의 크기는 서로 같아.', sol: [co, zag('DE'.charAt(k)) + ' 의 대응각은 ' + zag('AB'.charAt(k)) + ' 이다.', X + ' = ' + [a, b][k]] }; }
    return { q: base + zag('A') + ' = ' + a + '°, ' + zag('B') + ' = ' + b + '° 이다. ' + zxq(zag('F')), a: String(180 - a - b), p: { t: t, a: a, b: b },
      hint: zag('F') + ' 의 대응각은 ' + zag('C') + ' 야. 삼각형의 세 내각의 크기의 합이 180° 인 것으로 ' + zag('C') + ' 부터 구해.', sol: [zag('C') + ' = 180° ' + M + ' ' + a + '° ' + M + ' ' + b + '° = ' + (180 - a - b) + '°', zag('F') + ' 의 대응각은 ' + zag('C') + ' 이다.', X + ' = ' + (180 - a - b)] };
  });
  add('Z1', 'isos', 1, function () {
    var t = ri(0, 3), a = R() < .7 ? 10 * ri(2, 15) : pick([36, 44, 52, 64, 76, 84, 96, 108, 116]), b = 5 * ri(5, 16), k = ri(3, 9), base = segm('AB') + ' = ' + segm('AC') + ' 인 이등변삼각형 ' + zup('ABC') + ' 에서 ';
    if (t === 0) return { q: base + zag('A') + ' = ' + a + '° 이다. ' + zxq(zag('B')), a: String((180 - a) / 2), p: { t: t, a: a },
      hint: '이등변삼각형의 두 밑각의 크기는 같아. 180° 에서 꼭지각을 뺀 것을 반으로 나눠.', sol: ['이등변삼각형의 두 밑각의 크기는 같으므로 ' + zag('B') + ' = ' + zag('C') + ' 이다.', X + ' = ' + par('180 ' + M + ' ' + a) + ' ÷ 2 = ' + (180 - a) / 2] };
    if (t === 1) return { q: base + zag('B') + ' = ' + b + '° 이다. ' + zxq(zag('A')), a: String(180 - 2 * b), p: { t: t, b: b },
      hint: '두 밑각의 크기가 같으니까 ' + zag('C') + ' 도 ' + b + '° 야.', sol: ['이등변삼각형의 두 밑각의 크기는 같으므로 ' + zag('C') + ' = ' + zag('B') + ' = ' + b + '°', X + ' = 180 ' + M + ' 2 × ' + b + ' = ' + (180 - 2 * b)] };
    if (t === 2) return { q: base + zag('A') + ' 의 이등분선이 변 ' + zup('BC') + ' 와 만나는 점을 ' + zup('D') + ' 라 하자. ' + segm('BC') + ' = ' + 2 * k + ' 일 때, ' + segm('BD') + ' 의 길이는?', a: String(k), p: { t: t, k: k },
      hint: '이등변삼각형의 꼭지각의 이등분선은 밑변을 수직이등분해.', sol: ['이등변삼각형의 꼭지각의 이등분선은 밑변을 수직이등분한다.', segm('BD') + ' = ' + fr('1', '2') + ' × ' + segm('BC') + ' = ' + k] };
    return { q: base + zag('B') + ' = ' + b + '° 이다. ' + zxq(zag('A') + ' 의 외각'), a: String(2 * b), p: { t: t, b: b },
      hint: '외각의 크기는 이웃하지 않는 두 내각의 크기를 더한 것과 같아. 두 밑각의 크기는 서로 같아.', sol: ['이등변삼각형의 두 밑각의 크기는 같으므로 ' + zag('C') + ' = ' + zag('B') + ' = ' + b + '°', zag('A') + ' 의 외각의 크기는 ' + zag('B') + ' + ' + zag('C') + ' 와 같다.', X + ' = ' + b + ' + ' + b + ' = ' + 2 * b] };
  });
  add('Z1', 'pgram', 1, function () {
    var t = ri(0, 3), a, k = ri(3, 8), m = ri(3, 8), p = ri(3, 9), q = ri(3, 9), base = '평행사변형 ' + zup('ABCD') + ' 에서 ';
    do { a = 5 * ri(10, 26); } while (a === 90);
    if (t === 0) return { q: base + zag('A') + ' = ' + a + '° 이다. ' + zxq(zag('B')), a: String(180 - a), p: { t: t, a: a },
      hint: '평행사변형에서 이웃한 두 각의 크기를 더하면 180° 야.', sol: ['변 ' + zup('AD') + ' 와 변 ' + zup('BC') + ' 가 평행하므로 이웃한 두 각의 크기의 합은 180° 이다.', X + ' = 180 ' + M + ' ' + a + ' = ' + (180 - a)] };
    if (t === 1) return { q: base + zag('A') + ' + ' + zag('C') + ' = ' + 2 * a + '° 이다. ' + zxq(zag('B')), a: String(180 - a), p: { t: t, a: a },
      hint: '평행사변형의 대각의 크기는 같아. ' + zag('A') + ' 부터 구해.', sol: ['평행사변형의 두 쌍의 대각의 크기는 각각 같으므로 ' + zag('A') + ' = ' + zag('C') + ' = ' + a + '°', '이웃한 두 각의 크기의 합은 180° 이다.', X + ' = 180 ' + M + ' ' + a + ' = ' + (180 - a)] };
    if (t === 2) return { q: base + '두 대각선의 교점을 ' + zup('O') + ' 라 하자. ' + segm('AC') + ' = ' + 2 * k + ', ' + segm('BD') + ' = ' + 2 * m + ' 일 때, ' + segm('OA') + ' + ' + segm('OB') + ' 의 값은?', a: String(k + m), p: { t: t, k: k, m: m },
      hint: '평행사변형의 두 대각선은 서로 다른 것을 이등분해.', sol: ['평행사변형의 두 대각선은 서로 다른 것을 이등분한다.', segm('OA') + ' = ' + fr('1', '2') + ' × ' + 2 * k + ' = ' + k + ', ' + segm('OB') + ' = ' + fr('1', '2') + ' × ' + 2 * m + ' = ' + m, segm('OA') + ' + ' + segm('OB') + ' = ' + (k + m)] };
    if (p === q) q = p + 2;
    return { q: base + segm('AB') + ' = ' + p + ', ' + segm('BC') + ' = ' + q + ' 일 때, 평행사변형 ' + zup('ABCD') + ' 의 둘레의 길이는?', a: String(2 * (p + q)), p: { t: t, p: p, q: q },
      hint: '평행사변형의 대변의 길이는 같아.', sol: ['평행사변형의 두 쌍의 대변의 길이는 각각 같으므로 ' + segm('DC') + ' = ' + p + ', ' + segm('AD') + ' = ' + q, '둘레의 길이는 2 × ' + par(p + ' + ' + q) + ' = ' + 2 * (p + q)] };
  });
  add('Z1', 'simr', 1, function () {
    var t = ri(0, 2), r = pick([[1, 2], [2, 3], [3, 4], [1, 3], [2, 5], [3, 5]]), m = r[0], n = r[1], u, w, h, s, kk;
    do { u = ri(2, 4); w = ri(1, 4); } while (w === u);
    var base = ztr('ABC') + ' ∽ ' + ztr('DEF') + ' 이고 ' + segm('AB') + ' = ' + m * u + ', ' + segm('DE') + ' = ' + n * u + ', ', l1 = '대응변의 길이의 비는 ' + segm('AB') + ' : ' + segm('DE') + ' = ' + m * u + ' : ' + n * u + ' = ' + m + ' : ' + n;
    if (t === 0) return { q: base + segm('BC') + ' = ' + m * w + ' 일 때, ' + segm('EF') + ' 의 길이는?', a: String(n * w), p: { t: t, r: r, u: u, w: w },
      hint: '닮은 두 삼각형에서 대응변의 길이의 비는 모두 같아. 먼저 ' + segm('AB') + ' : ' + segm('DE') + ' 를 가장 간단한 자연수의 비로 나타내.', sol: [l1, segm('BC') + ' : ' + segm('EF') + ' = ' + m + ' : ' + n + ' 이므로 ' + m * w + ' : ' + segm('EF') + ' = ' + m + ' : ' + n, segm('EF') + ' = ' + n * w] };
    if (t === 1) return { q: base + segm('EF') + ' = ' + n * w + ' 일 때, ' + segm('BC') + ' 의 길이는?', a: String(m * w), p: { t: t, r: r, u: u, w: w },
      hint: '닮은 두 삼각형에서 대응변의 길이의 비는 모두 같아. 먼저 ' + segm('AB') + ' : ' + segm('DE') + ' 를 가장 간단한 자연수의 비로 나타내.', sol: [l1, segm('BC') + ' : ' + segm('EF') + ' = ' + m + ' : ' + n + ' 이므로 ' + segm('BC') + ' : ' + n * w + ' = ' + m + ' : ' + n, segm('BC') + ' = ' + m * w] };
    h = ri(1, 2); do { s = ri(2, 5); } while (s === h); kk = ri(3, 6);
    return { q: '길이가 ' + h + '미터인 막대의 그림자의 길이가 ' + s + '미터일 때, 같은 시각에 그림자의 길이가 ' + s * kk + '미터인 나무의 높이는 몇 미터인가?', a: String(h * kk), p: { t: t, h: h, s: s, kk: kk },
      hint: '막대와 그림자가 만드는 직각삼각형과 나무와 그림자가 만드는 직각삼각형은 닮음이야. 그림자가 몇 배인지 봐.', sol: ['같은 시각에는 햇빛이 비추는 각이 같으므로 두 직각삼각형은 닮음이다.', '그림자의 길이의 비는 ' + s + ' : ' + s * kk + ' = 1 : ' + kk, '나무의 높이는 ' + h + ' × ' + kk + ' = ' + h * kk + ' (미터)'] };
  });
  add('Z1', 'midl', 2, function () {
    var t = ri(0, 3), k = ri(3, 9), p, q, w, base = '삼각형 ' + zup('ABC') + ' 에서 ';
    if (t < 2) { var mid = base + '두 변 ' + zup('AB') + ', ' + zup('AC') + ' 의 중점을 각각 ' + zup('M') + ', ' + zup('N') + ' 이라 하자. ', th = '삼각형의 두 변의 중점을 이은 선분은 나머지 변과 평행하고, 그 길이는 나머지 변의 길이의 ' + fr('1', '2') + ' 이다.';
      if (t === 0) return { q: mid + segm('BC') + ' = ' + 2 * k + ' 일 때, ' + segm('MN') + ' 의 길이는?', a: String(k), p: { t: t, k: k }, hint: '두 변의 중점을 이은 선분의 길이는 나머지 변의 길이의 절반이야.', sol: [th, segm('MN') + ' = ' + fr('1', '2') + ' × ' + 2 * k + ' = ' + k] };
      return { q: mid + segm('MN') + ' = ' + k + ' 일 때, ' + segm('BC') + ' 의 길이는?', a: String(2 * k), p: { t: t, k: k }, hint: '두 변의 중점을 이은 선분의 길이는 나머지 변의 길이의 절반이야. 거꾸로 2배 하면 돼.', sol: [th, segm('BC') + ' = 2 × ' + k + ' = ' + 2 * k] }; }
    do { p = ri(2, 4); q = ri(1, 5); } while (p === q); w = ri(2, 3);
    var par2 = base + '변 ' + zup('BC') + ' 에 평행한 직선이 두 변 ' + zup('AB') + ', ' + zup('AC') + ' 와 만나는 점을 각각 ' + zup('D') + ', ' + zup('E') + ' 라 하자. ' + segm('AD') + ' = ' + p + ', ' + segm('DB') + ' = ' + q + ', ';
    if (t === 2) return { q: par2 + segm('DE') + ' = ' + p * w + ' 일 때, ' + segm('BC') + ' 의 길이는?', a: String((p + q) * w), p: { t: t, p: p, q: q, w: w },
      hint: ztr('ADE') + ' 와 ' + ztr('ABC') + ' 는 닮음이야. 닮음비는 ' + segm('AD') + ' : ' + segm('AB') + ' 인데, ' + segm('AB') + ' = ' + p + ' + ' + q + ' 인 것에 주의해.',
      sol: [zup('DE') + ' ∥ ' + zup('BC') + ' 이므로 ' + ztr('ADE') + ' ∽ ' + ztr('ABC') + ' (' + zup('AA') + ' 닮음)', segm('AD') + ' : ' + segm('AB') + ' = ' + p + ' : ' + (p + q), segm('DE') + ' : ' + segm('BC') + ' = ' + p + ' : ' + (p + q) + ' 이므로 ' + p * w + ' : ' + segm('BC') + ' = ' + p + ' : ' + (p + q), segm('BC') + ' = ' + (p + q) * w] };
    return { q: par2 + segm('AE') + ' = ' + p * w + ' 일 때, ' + segm('EC') + ' 의 길이는?', a: String(q * w), p: { t: t, p: p, q: q, w: w },
      hint: '평행선은 두 변을 같은 비로 나눠. ' + segm('AD') + ' : ' + segm('DB') + ' = ' + segm('AE') + ' : ' + segm('EC') + ' 야.',
      sol: [zup('DE') + ' ∥ ' + zup('BC') + ' 이므로 ' + segm('AD') + ' : ' + segm('DB') + ' = ' + segm('AE') + ' : ' + segm('EC'), p + ' : ' + q + ' = ' + p * w + ' : ' + segm('EC'), segm('EC') + ' = ' + q * w] };
  });
  add('Z1', 'simar', 2, function () {
    var t = ri(0, 2), r = t === 1 ? pick([[1, 2], [2, 3], [1, 3]]) : pick([[1, 2], [2, 3], [1, 3], [3, 4], [2, 5]]), m = r[0], n = r[1], u = t === 1 ? ri(1, 2) : ri(1, 3);
    if (t === 0) return { q: '닮음비가 ' + m + ' : ' + n + ' 인 두 삼각형이 있다. 작은 삼각형의 넓이가 ' + m * m * u + ' 일 때, 큰 삼각형의 넓이는?', a: String(n * n * u), p: { t: t, r: r, u: u },
      hint: '넓이의 비는 닮음비를 제곱한 ' + m + sup(2) + ' : ' + n + sup(2) + ' 이야.', sol: ['닮음비가 ' + m + ' : ' + n + ' 이면 넓이의 비는 ' + m + sup(2) + ' : ' + n + sup(2) + ' = ' + m * m + ' : ' + n * n, m * m * u + ' : (큰 삼각형의 넓이) = ' + m * m + ' : ' + n * n, '큰 삼각형의 넓이는 ' + n * n * u] };
    if (t === 1) return { q: '닮음비가 ' + m + ' : ' + n + ' 인 두 사각뿔이 있다. 작은 사각뿔의 부피가 ' + m * m * m * u + ' 일 때, 큰 사각뿔의 부피는?', a: String(n * n * n * u), p: { t: t, r: r, u: u },
      hint: '부피의 비는 닮음비를 세제곱한 ' + m + sup(3) + ' : ' + n + sup(3) + ' 이야.', sol: ['닮음비가 ' + m + ' : ' + n + ' 이면 부피의 비는 ' + m + sup(3) + ' : ' + n + sup(3) + ' = ' + m * m * m + ' : ' + n * n * n, m * m * m * u + ' : (큰 사각뿔의 부피) = ' + m * m * m + ' : ' + n * n * n, '큰 사각뿔의 부피는 ' + n * n * n * u] };
    u = ri(2, 4);
    return { q: '닮은 두 삼각형의 넓이의 비가 ' + m * m + ' : ' + n * n + ' 이다. 작은 삼각형의 한 변의 길이가 ' + m * u + ' 일 때, 큰 삼각형에서 그 변에 대응하는 변의 길이는?', a: String(n * u), p: { t: t, r: r, u: u },
      hint: '넓이의 비는 닮음비의 제곱이야. ' + m * m + ' = ' + m + sup(2) + ', ' + n * n + ' = ' + n + sup(2) + ' 이니까 닮음비를 알 수 있어.', sol: ['넓이의 비가 ' + m * m + ' : ' + n * n + ' = ' + m + sup(2) + ' : ' + n + sup(2) + ' 이므로 닮음비는 ' + m + ' : ' + n, m * u + ' : (대응하는 변의 길이) = ' + m + ' : ' + n, '대응하는 변의 길이는 ' + n * u] };
  });
  add('Z1', 'sect', 1, function () {
    var t = ri(0, 2), r, x, K = v('k'), val;
    do { r = pick([2, 3, 4, 6, 8, 9, 10, 12]); x = pick([30, 36, 40, 45, 60, 72, 90, 120, 135, 150]); val = t === 1 ? r * r * x / 360 : r * x / 180; } while (val !== Math.floor(val) || val > 40);
    if (t === 0) return { q: '반지름의 길이가 ' + r + ', 중심각의 크기가 ' + x + '° 인 부채꼴의 호의 길이를 ' + K + 'π 라 할 때, ' + K + ' 의 값은?', a: String(val), p: { t: t, r: r, x: x },
      hint: '원의 둘레의 길이 2π × ' + r + ' 에 ' + fr(x, '360') + ' 을 곱해.', sol: ['부채꼴의 호의 길이는 원의 둘레의 길이의 ' + fr(x, '360') + ' 이다.', '2π × ' + r + ' × ' + fr(x, '360') + ' = ' + (val === 1 ? '' : val) + 'π', K + ' = ' + val] };
    if (t === 1) return { q: '반지름의 길이가 ' + r + ', 중심각의 크기가 ' + x + '° 인 부채꼴의 넓이를 ' + K + 'π 라 할 때, ' + K + ' 의 값은?', a: String(val), p: { t: t, r: r, x: x },
      hint: '원의 넓이 π × ' + r + sup(2) + ' 에 ' + fr(x, '360') + ' 을 곱해.', sol: ['부채꼴의 넓이는 원의 넓이의 ' + fr(x, '360') + ' 이다.', 'π × ' + r + sup(2) + ' × ' + fr(x, '360') + ' = ' + (val === 1 ? '' : val) + 'π', K + ' = ' + val] };
    return { q: '반지름의 길이가 ' + r + ', 호의 길이가 ' + (val === 1 ? '' : val) + 'π 인 부채꼴의 중심각의 크기를 ' + X + '° 라 할 때, ' + X + ' 의 값은?', a: String(x), p: { t: t, r: r, x: x },
      hint: '원의 둘레의 길이는 2π × ' + r + ' = ' + 2 * r + 'π 야. 호의 길이가 그 가운데 얼마만큼인지 봐.', sol: ['원의 둘레의 길이는 2π × ' + r + ' = ' + 2 * r + 'π', '호의 길이는 원의 둘레의 길이의 ' + fr((val === 1 ? '' : val) + 'π', 2 * r + 'π') + ' = ' + fr(x, '360') + ' 이다.', '중심각의 크기는 360° × ' + fr(x, '360') + ' = ' + x + '°', X + ' = ' + x] };
  });
  add('Z1', 'tang', 2, function () {
    var t = ri(0, 3), T = pick([[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17], [9, 12, 15]]), a = T[0], b = T[1], c = T[2], g = 5 * ri(6, 26), z;
    if (R() < .5) { z = a; a = b; b = z; }
    if (t === 0) return { q: '반지름의 길이가 ' + c + ' 인 원의 중심에서 어떤 현까지의 거리가 ' + a + ' 일 때, 이 현의 길이는?', a: String(2 * b), p: { t: t, T: [a, b, c] },
      hint: '원의 중심에서 현에 내린 수선은 현을 이등분해. 반지름, 수선, 현의 절반이 직각삼각형을 만들어.', sol: ['원의 중심에서 현에 내린 수선은 그 현을 이등분한다.', '현의 길이의 절반을 ' + X + ' 라 하면 피타고라스 정리에 따라 ' + X + sup(2) + ' = ' + c + sup(2) + ' ' + M + ' ' + a + sup(2) + ' = ' + b * b, X + ' = ' + b + ' 이므로 현의 길이는 2 × ' + b + ' = ' + 2 * b] };
    if (t === 1) return { q: '반지름의 길이가 ' + c + ' 인 원에서 길이가 ' + 2 * b + ' 인 현이 있다. 원의 중심에서 이 현까지의 거리는?', a: String(a), p: { t: t, T: [a, b, c] },
      hint: '원의 중심에서 현에 내린 수선은 현을 이등분해. 현의 절반 ' + b + ' 과 반지름 ' + c + ' 로 직각삼각형을 만들어.', sol: ['원의 중심에서 현에 내린 수선은 그 현을 이등분하므로 현의 길이의 절반은 ' + b, '구하는 거리를 ' + X + ' 라 하면 피타고라스 정리에 따라 ' + X + sup(2) + ' = ' + c + sup(2) + ' ' + M + ' ' + b + sup(2) + ' = ' + a * a, X + ' = ' + a] };
    if (t === 2) return { q: '반지름의 길이가 ' + a + ' 인 원 ' + zup('O') + ' 밖의 한 점 ' + zup('P') + ' 에서 이 원에 그은 접선의 접점을 ' + zup('A') + ' 라 하자. ' + segm('OP') + ' = ' + c + ' 일 때, ' + segm('PA') + ' 의 길이는?', a: String(b), p: { t: t, T: [a, b, c] },
      hint: '접선은 접점을 지나는 반지름과 수직이야. 삼각형 ' + zup('OAP') + ' 는 ' + zag('A') + ' 가 직각인 직각삼각형이야.', sol: ['원의 접선은 그 접점을 지나는 반지름과 수직이므로 ' + zag('OAP') + ' = 90°', '피타고라스 정리에 따라 ' + segm('PA') + sup(2) + ' = ' + c + sup(2) + ' ' + M + ' ' + a + sup(2) + ' = ' + b * b, segm('PA') + ' = ' + b] };
    return { q: '원 ' + zup('O') + ' 밖의 한 점 ' + zup('P') + ' 에서 이 원에 그은 두 접선의 접점을 각각 ' + zup('A') + ', ' + zup('B') + ' 라 하자. ' + zag('APB') + ' = ' + g + '° 이다. ' + zxq(zag('AOB')), a: String(180 - g), p: { t: t, g: g },
      hint: '접선은 접점을 지나는 반지름과 수직이야. 사각형 ' + zup('OAPB') + ' 의 네 각 가운데 두 각이 90° 야.', sol: [zag('OAP') + ' = ' + zag('OBP') + ' = 90°', '사각형 ' + zup('OAPB') + ' 의 내각의 크기의 합은 360° 이다.', X + ' = 360 ' + M + ' 90 ' + M + ' 90 ' + M + ' ' + g + ' = ' + (180 - g)] };
  });
  add('Z1', 'circa', 1, function () {
    var t = ri(0, 3), a = 5 * ri(4, 17), arc = '원 ' + zup('O') + ' 에서 호 ' + zup('AB') + ' 에 대한 ';
    if (t === 0) return { q: arc + '중심각의 크기가 ' + 2 * a + '° 이다. 호 ' + zup('AB') + ' 에 대한 원주각의 크기를 ' + X + '° 라 할 때, ' + X + ' 의 값은?', a: String(a), p: { t: t, a: a },
      hint: '원주각의 크기는 중심각의 크기의 절반이야.', sol: ['한 호에 대한 원주각의 크기는 그 호에 대한 중심각의 크기의 ' + fr('1', '2') + ' 이다.', X + ' = ' + fr('1', '2') + ' × ' + 2 * a + ' = ' + a] };
    if (t === 1) return { q: arc + '원주각의 크기가 ' + a + '° 이다. 호 ' + zup('AB') + ' 에 대한 중심각의 크기를 ' + X + '° 라 할 때, ' + X + ' 의 값은?', a: String(2 * a), p: { t: t, a: a },
      hint: '중심각의 크기는 원주각의 크기의 2배야.', sol: ['한 호에 대한 원주각의 크기는 그 호에 대한 중심각의 크기의 ' + fr('1', '2') + ' 이다.', X + ' = 2 × ' + a + ' = ' + 2 * a] };
    if (a === 45) a = 40;
    if (t === 2) return { q: '선분 ' + zup('AB') + ' 가 원 ' + zup('O') + ' 의 지름이고, 점 ' + zup('P') + ' 는 이 원 위의 점이다. ' + zag('PAB') + ' = ' + a + '° 이다. ' + zxq(zag('PBA')), a: String(90 - a), p: { t: t, a: a },
      hint: '반원에 대한 원주각의 크기는 90° 야. ' + zag('APB') + ' 가 직각이야.', sol: ['반원에 대한 원주각의 크기는 90° 이므로 ' + zag('APB') + ' = 90°', '삼각형 ' + zup('PAB') + ' 의 세 내각의 크기의 합은 180° 이다.', X + ' = 180 ' + M + ' 90 ' + M + ' ' + a + ' = ' + (90 - a)] };
    return { q: arc + '원주각 ' + zag('APB') + ' 의 크기가 ' + a + '° 이다. ' + zxq(zag('OAB')), a: String(90 - a), p: { t: t, a: a },
      hint: '중심각 ' + zag('AOB') + ' 부터 구해. 삼각형 ' + zup('OAB') + ' 는 두 변이 반지름인 이등변삼각형이야.', sol: ['중심각의 크기는 원주각의 크기의 2배이므로 ' + zag('AOB') + ' = ' + 2 * a + '°', segm('OA') + ' = ' + segm('OB') + ' 이므로 삼각형 ' + zup('OAB') + ' 는 이등변삼각형이다.', X + ' = ' + par('180 ' + M + ' ' + 2 * a) + ' ÷ 2 = ' + (90 - a)] };
  });
  add('Z1', 'solid', 2, function () {
    var t = ri(0, 5), r = ri(2, 5), h = ri(2, 9), l, S, K = v('k'), kp = function (what) { return what + K + 'π 라 할 때, ' + K + ' 의 값은?'; };
    if (t === 0) return { q: '밑면의 반지름의 길이가 ' + r + ', 높이가 ' + h + ' 인 원기둥의 ' + kp('부피를 '), a: String(r * r * h), p: { t: t, r: r, h: h },
      hint: '기둥의 부피는 (밑넓이) × (높이) 야. 밑넓이는 π × ' + r + sup(2) + ' 이야.', sol: ['밑넓이: π × ' + r + sup(2) + ' = ' + r * r + 'π', '부피: ' + r * r + 'π × ' + h + ' = ' + r * r * h + 'π', K + ' = ' + r * r * h] };
    if (t === 1) { while (r * r * h % 3) h++;
      return { q: '밑면의 반지름의 길이가 ' + r + ', 높이가 ' + h + ' 인 원뿔의 ' + kp('부피를 '), a: String(r * r * h / 3), p: { t: t, r: r, h: h },
        hint: '뿔의 부피는 ' + fr('1', '3') + ' × (밑넓이) × (높이) 야.', sol: ['밑넓이: π × ' + r + sup(2) + ' = ' + r * r + 'π', '부피: ' + fr('1', '3') + ' × ' + r * r + 'π × ' + h + ' = ' + r * r * h / 3 + 'π', K + ' = ' + r * r * h / 3] }; }
    if (t === 2) { if (R() < .5) { r = ri(1, 6); return { q: '반지름의 길이가 ' + r + ' 인 구의 ' + kp('겉넓이를 '), a: String(4 * r * r), p: { t: t, r: r, s: 1 },
        hint: '반지름의 길이가 ' + v('r') + ' 인 구의 겉넓이는 4π' + v('r') + sup(2) + ' 이야.', sol: ['구의 겉넓이: 4π × ' + r + sup(2) + ' = ' + 4 * r * r + 'π', K + ' = ' + 4 * r * r] }; }
      r = pick([3, 6]); return { q: '반지름의 길이가 ' + r + ' 인 구의 ' + kp('부피를 '), a: String(4 * r * r * r / 3), p: { t: t, r: r, s: 0 },
        hint: '반지름의 길이가 ' + v('r') + ' 인 구의 부피는 ' + fr('4', '3') + 'π' + v('r') + sup(3) + ' 이야.', sol: ['구의 부피: ' + fr('4', '3') + 'π × ' + r + sup(3) + ' = ' + fr('4', '3') + 'π × ' + r * r * r + ' = ' + 4 * r * r * r / 3 + 'π', K + ' = ' + 4 * r * r * r / 3] }; }
    if (t === 3) return { q: '밑면의 반지름의 길이가 ' + r + ', 높이가 ' + h + ' 인 원기둥의 ' + kp('겉넓이를 '), a: String(2 * r * r + 2 * r * h), p: { t: t, r: r, h: h },
      hint: '전개도를 떠올려. 밑면인 원이 2개, 옆면은 가로의 길이가 밑면의 둘레의 길이와 같은 직사각형이야.', sol: ['두 밑면의 넓이: 2 × π × ' + r + sup(2) + ' = ' + 2 * r * r + 'π', '옆넓이: 2π × ' + r + ' × ' + h + ' = ' + 2 * r * h + 'π', '겉넓이: ' + 2 * r * r + 'π + ' + 2 * r * h + 'π = ' + (2 * r * r + 2 * r * h) + 'π', K + ' = ' + (2 * r * r + 2 * r * h)] };
    if (t === 4) { l = r + ri(1, 6); return { q: '밑면의 반지름의 길이가 ' + r + ', 모선의 길이가 ' + l + ' 인 원뿔의 ' + kp('겉넓이를 '), a: String(r * r + r * l), p: { t: t, r: r, l: l },
      hint: '전개도를 떠올려. 밑면은 원 1개, 옆면은 부채꼴이야. 옆넓이는 π × (반지름의 길이) × (모선의 길이) 야.', sol: ['밑넓이: π × ' + r + sup(2) + ' = ' + r * r + 'π', '옆넓이: π × ' + r + ' × ' + l + ' = ' + r * l + 'π', '겉넓이: ' + r * r + 'π + ' + r * l + 'π = ' + (r * r + r * l) + 'π', K + ' = ' + (r * r + r * l)] }; }
    S = pick([9, 12, 15, 16, 18, 24, 25, 30, 36]); h = ri(2, 9); while (S * h % 3) h++;
    return { q: '밑넓이가 ' + S + ', 높이가 ' + h + ' 인 사각뿔의 부피는?', a: String(S * h / 3), p: { t: t, S: S, h: h },
      hint: '뿔의 부피는 ' + fr('1', '3') + ' × (밑넓이) × (높이) 야.', sol: ['뿔의 부피는 ' + fr('1', '3') + ' × (밑넓이) × (높이) 이다.', fr('1', '3') + ' × ' + S + ' × ' + h + ' = ' + S * h / 3] };
  });
  // ════════ Z1 중학 수학 보충: 중학 3년의 빠진 소단원 (2026-12-30 민우 "교과서에 있는 모든 개념과 유형은 다뤄져야해." · "일단 쭉 채워나가") ════════
  // 수와 식 · 함수. 물음은 교과서 예제의 꼴로 쓴다. 답은 정수나 분수.
  var ZPR = [2, 3, 5, 7, 11], zqa = v('a'), zqb = v('b'), zqc = v('c'), zqn = v('n'), ZNM = { 3: '삼', 4: '사', 5: '오', 6: '육', 7: '칠', 8: '팔', 9: '구', 10: '십', 11: '십일', 12: '십이' };
  function zpe(n) { return ZPR.map(function (p) { var k = 0; while (n % p === 0) { n /= p; k++; } return k; }); }      // 소인수의 지수들
  function zpf(e) { var t = []; e.forEach(function (k, i) { if (k) t.push(ZPR[i] + (k > 1 ? sup(k) : '')); }); return t.join(' × '); }   // 2³ × 3
  function zpv(e) { var n = 1; e.forEach(function (k, i) { n *= Math.pow(ZPR[i], k); }); return n; }
  function zfz(n) { return zpf(zpe(n)); }
  function zlt(strict, up) { return up ? (strict ? ' &gt; ' : ' ≥ ') : (strict ? ' &lt; ' : ' ≤ '); }
  function zmono(c, m, n) { return sg(c) + X + (m > 1 ? sup(m) : '') + Yz + (n > 1 ? sup(n) : ''); }                // 6x²y

  add('Z1', 'pfac', 1, function () {
    var e, n, t = ri(0, 1), ps, f = [], rem, ch = [], i, L = [zqa, zqb, zqc], ex, val;
    do { e = [ri(1, 3), ri(0, 2), ri(0, 1), ri(0, 1), 0]; n = zpv(e); ps = ZPR.filter(function (p, k) { return e[k]; }); } while (n < 12 || n > 360 || ps.length < 2 || ps.length > 3);
    e.forEach(function (k, j) { for (i = 0; i < k; i++) f.push(ZPR[j]); });
    rem = n; for (i = 0; i < f.length - 1; i++) { rem /= f[i]; ch.push(f.slice(0, i + 1).join(' × ') + ' × ' + rem); }
    ex = e.filter(function (k) { return k; }); L = L.slice(0, ps.length);
    val = t ? ps.reduce(function (s, p) { return s + p; }, 0) : ex.reduce(function (s, k) { return s + k; }, 0);
    return { q: t ? n + ' 의 모든 소인수의 합은?' : n + ' ' + jo(n, '을', '를') + ' 소인수분해하면 ' + znb(ps.map(function (p, k) { return p + sup(L[k]); }).join(' × ')) + ' 이다. 자연수 ' + L.join(', ') + ' 에 대하여 ' + L.join(' + ') + ' 의 값은?', a: String(val), p: { t: t, n: n },
      hint: '가장 작은 소수 2 부터, 나누어떨어지는 동안 계속 나눠. 몫이 소수가 되면 끝이야.',
      sol: [n + ' ' + jo(n, '을', '를') + ' 작은 소수부터 차례로 나눈다.', znb(n + ' = ' + ch[0]) + ch.slice(1).map(function (c) { return ' ' + znb('= ' + c); }).join(''), '같은 소인수끼리 거듭제곱으로 쓰면 ' + znb(n + ' = ' + zpf(e)),
        t ? '소인수는 ' + ps.join(', ') + ' 이므로 합은 ' + ps.join(' + ') + ' = ' + val : L.map(function (l, k) { return l + ' = ' + ex[k]; }).join(', ') + ' 이므로 ' + L.join(' + ') + ' = ' + val] };
  });
  add('Z1', 'divn', 1, function () {
    var e, n, ps, ex, t = ri(0, 1), val;
    do { e = [ri(0, 4), ri(0, 3), ri(0, 1), 0, 0]; n = zpv(e); ex = e.filter(function (k) { return k; }); } while (n < 12 || n > 500 || ex.length < 2);
    ps = ZPR.filter(function (p, k) { return e[k]; }); val = ex.reduce(function (s, k) { return s * (k + 1); }, 1);
    return { q: (t ? znb(zpf(e)) : String(n)) + ' 의 약수의 개수는?', a: String(val), p: { n: n },
      hint: (t ? '' : '먼저 소인수분해해. ') + '소인수마다 지수에 1 을 더해서 모두 곱해.',
      sol: (t ? [] : [n + ' ' + jo(n, '을', '를') + ' 소인수분해하면 ' + znb(n + ' = ' + zpf(e))]).concat([
        ps.map(function (p, k) { return p + (ex[k] > 1 ? sup(ex[k]) : '') + ' 의 약수는 ' + (ex[k] + 1) + '개'; }).join(', ') + '이다.', '이 약수들을 하나씩 골라 곱한 것이 모두 약수다.',
        '약수의 개수: ' + znb(ex.map(function (k) { return par(k + ' + 1'); }).join(' × ') + ' = ' + ex.map(function (k) { return k + 1; }).join(' × ') + ' = ' + val)]) };
  });
  add('Z1', 'gcdl', 1, function () {
    var g, m, n, t = ri(0, 3), a, b, l, q, val, last;
    do { g = pick([2, 3, 4, 5, 6, 8, 9, 10, 12]); m = ri(2, 7); n = ri(2, 7); } while (m >= n || gcd(m, n) !== 1 || g * n > 90);
    a = g * m; b = g * n; l = g * m * n; val = t === 0 || t === 2 ? g : l;
    q = t === 0 ? '두 수 ' + a + ', ' + b + ' 의 최대공약수는?' : t === 1 ? '두 수 ' + a + ', ' + b + ' 의 최소공배수는?'
      : t === 2 ? '가로의 길이가 ' + a + zup('cm') + ', 세로의 길이가 ' + b + zup('cm') + ' 인 직사각형 모양의 종이를 남는 부분 없이 크기가 같은 정사각형 모양으로 자르려고 한다. 가장 큰 정사각형의 한 변의 길이는 몇 ' + zup('cm') + ' 인가?'
        : '어느 정류장에서 두 버스가 각각 ' + a + '분, ' + b + '분마다 출발한다. 두 버스가 동시에 출발한 뒤, 처음으로 다시 동시에 출발하는 것은 몇 분 후인가?';
    last = t === 0 || t === 2 ? '최대공약수는 공통인 소인수를 지수가 작은 쪽으로 골라 곱한다. ' + znb((zfz(g) === String(g) ? '' : zfz(g) + ' = ') + g) : '최소공배수는 모든 소인수를 지수가 큰 쪽으로 골라 곱한다. ' + znb(zfz(l) + ' = ' + l);
    return { q: q, a: String(val), p: { t: t, a: a, b: b },
      hint: t === 2 ? '정사각형의 한 변의 길이는 가로와 세로를 모두 나누어떨어지게 해야 해. 그런 수 가운데 가장 큰 수를 찾아.' : t === 3 ? '동시에 출발하는 시각은 두 간격의 공배수야. 그 가운데 가장 작은 수를 찾아.' : '두 수를 각각 소인수분해해서 소인수를 견줘 봐.',
      sol: (t === 2 ? ['정사각형의 한 변의 길이는 ' + a + ' 과 ' + b + ' 의 공약수이다. 가장 큰 것은 최대공약수이다.'] : t === 3 ? ['동시에 출발하는 것은 ' + a + ' 과 ' + b + ' 의 공배수만큼 지난 때이다. 처음은 최소공배수이다.'] : []).concat([
        znb(a + ' = ' + zfz(a)) + ', ' + znb(b + ' = ' + zfz(b)), last]).concat(t === 2 ? [g + zup('cm')] : t === 3 ? [l + '분 후'] : []) };
  });
  add('Z1', 'fin', 1, function () {
    var o = pick([[12, 3], [24, 3], [30, 3], [60, 3], [15, 3], [14, 7], [28, 7], [35, 7], [70, 7], [18, 9], [36, 9], [45, 9], [90, 9], [22, 11], [44, 11], [55, 11], [42, 21], [84, 21], [66, 33]]), D = o[0], m = o[1];
    return { q: '분수 ' + fr(X, D) + ' 를 소수로 나타내면 유한소수가 된다. ' + X + ' 의 값이 될 수 있는 가장 작은 자연수는?', a: String(m), p: { D: D },
      hint: '분모를 소인수분해해 봐. 약분하고 나서 분모에 2 와 5 만 남아야 유한소수가 돼.',
      sol: ['분모를 소인수분해하면 ' + znb(D + ' = ' + zfz(D)), '기약분수로 고쳤을 때 분모의 소인수가 2 나 5 뿐이어야 유한소수가 된다.', (m === 9 ? '분모의 3' + sup(2) + ' 이 모두 약분되어야 하므로 ' : m === 21 || m === 33 ? '분모의 소인수 3 과 ' + m / 3 + ' ' + jo(m / 3, '이', '가') + ' 모두 약분되어야 하므로 ' : '분모의 소인수 ' + m + ' ' + jo(m, '이', '가') + ' 약분되어야 하므로 ') + X + ' 는 ' + m + ' 의 배수이다.', '가장 작은 자연수는 ' + m] };
  });
  add('Z1', 'rec2f', 2, function () {
    var t = ri(0, 2), a, b, n, x, dec, sol;
    if (t === 0) { do { n = ri(12, 98); } while (n % 11 === 0 || n % 10 === 0);
      x = Q(n, 99); dec = '0.' + n + n + '…';
      sol = [znb(X + ' = ' + dec) + ' 로 놓는다. 순환마디는 ' + n + ' 이다.', '순환마디가 2자리이므로 양변에 100 을 곱한다. ' + znb('100' + X + ' = ' + n + '.' + n + n + '…'), '두 식을 변끼리 빼면 소수점 아래가 없어진다. ' + znb('99' + X + ' = ' + n), znb(X + ' = ' + fr(n, 99) + (x.d !== 99 ? ' = ' + fq(x) : ''))]; }
    else if (t === 1) { a = pick([1, 2, 4, 5, 7, 8]); x = Q(a, 9); dec = '0.' + a + a + a + '…';
      sol = [znb(X + ' = ' + dec) + ' 로 놓는다. 순환마디는 ' + a + ' 이다.', '순환마디가 1자리이므로 양변에 10 을 곱한다. ' + znb('10' + X + ' = ' + a + '.' + a + a + a + '…'), '두 식을 변끼리 빼면 ' + znb('9' + X + ' = ' + a), znb(X + ' = ' + fr(a, 9))]; }
    else { do { b = ri(1, 8); a = ri(1, 8); } while (a === b);
      n = 10 * b + a - b; x = Q(n, 90); dec = '0.' + b + a + a + a + '…';
      sol = [znb(X + ' = ' + dec) + ' 로 놓는다. 소수점 아래 둘째 자리부터 ' + a + ' ' + jo(a, '이', '가') + ' 되풀이된다.', znb('10' + X + ' = ' + b + '.' + a + a + a + '…') + ', ' + znb('100' + X + ' = ' + b + a + '.' + a + a + a + '…'), '소수점 아래가 같은 두 식을 변끼리 빼면 ' + znb('90' + X + ' = ' + (10 * b + a) + ' ' + M + ' ' + b + ' = ' + n), znb(X + ' = ' + fr(n, 90) + (x.d !== 90 ? ' = ' + fq(x) : ''))]; }
    return { q: '순환소수 ' + dec + ' ' + (t === 0 ? jo(n % 10, '을', '를') : jo(a, '을', '를')) + ' 기약분수로 나타내면?', a: qs(x), p: { t: t, n: n, a: a, b: b },
      hint: '순환소수를 ' + X + ' 로 놓고 10 이나 100 을 곱해서, 소수점 아래가 똑같은 두 식을 만들어 빼.', sol: sol };
  });
  add('Z1', 'lfrac', 2, function () {
    var o, m, n, L, A, B, x0, b, c, lines;
    do { o = pick([[2, 3], [3, 2], [2, 5], [3, 4], [4, 3], [4, 2], [2, 4], [3, 6], [6, 4]]); m = o[0]; n = o[1]; x0 = m * nz(-3, 4); b = nz(-5, 5); } while ((x0 - b) % n !== 0 || x0 === b);
    L = m * n / gcd(m, n); A = L / m; B = L / n; c = x0 / m - (x0 - b) / n;
    lines = ['양변에 분모 ' + m + ', ' + n + ' 의 최소공배수 ' + L + ' ' + jo(L, '을', '를') + ' 곱한다.', znb(zco(A, X) + ' ' + M + ' ' + (B === 1 ? '' : B) + par(poly([-b, 1])) + ' = ' + sg(c * L)), '괄호를 푼다. 괄호 앞이 − 이므로 부호가 바뀐다. ' + znb(zco(A, X) + zpc(-B, X) + zpm(B * b) + ' = ' + sg(c * L))];
    if (A - B !== 1) lines.push(znb(zco(A - B, X) + ' = ' + sg(c * L - B * b)));
    lines.push(X + ' = ' + sg(x0));
    return { q: '일차방정식 ' + znb(fr(X, m) + ' ' + M + ' ' + fr(poly([-b, 1]), n) + ' = ' + sg(c)) + ' 의 해는?', a: String(x0), p: { m: m, n: n, b: b, c: c },
      hint: '분모의 최소공배수를 양변에 곱해서 분수를 없애. 분자 ' + poly([-b, 1]) + ' 에는 괄호를 쳐 둬.', sol: lines };
  });
  add('Z1', 'lword', 2, function () {
    var t = ri(0, 2), n, S, k, x, s, f, a, r, d;
    if (t === 0) { n = ri(5, 30); S = 3 * n; k = ri(0, 1);
      return { q: '연속하는 세 자연수의 합이 ' + S + ' 일 때, 세 수 중 가장 ' + (k ? '큰' : '작은') + ' 수는?', a: String(k ? n + 1 : n - 1), p: { t: t, S: S, k: k },
        hint: '가운데 수를 ' + X + ' 로 놓으면 세 수는 ' + X + ' − 1, ' + X + ', ' + X + ' + 1 이야.',
        sol: ['가운데 수를 ' + X + ' 라 하면 세 수는 ' + znb(X + ' ' + M + ' 1') + ', ' + X + ', ' + znb(X + ' + 1') + ' 이다.', znb(par(X + ' ' + M + ' 1') + ' + ' + X + ' + ' + par(X + ' + 1') + ' = ' + S), znb('3' + X + ' = ' + S) + ', ' + znb(X + ' = ' + n), '가장 ' + (k ? '큰' : '작은') + ' 수는 ' + znb(n + (k ? ' + 1 = ' + (n + 1) : ' ' + M + ' 1 = ' + (n - 1)))] }; }
    if (t === 1) { do { k = ri(2, 3); x = ri(2, 10); s = ri(8, 16); f = k * (s + x) - x; } while (f < 35 || f > 56);
      return { q: '현재 아버지의 나이는 ' + f + '살, 아들의 나이는 ' + s + '살이다. 아버지의 나이가 아들의 나이의 ' + k + '배가 되는 것은 몇 년 후인가?', a: String(x), p: { t: t, f: f, s: s, k: k },
        hint: X + '년 후에는 두 사람 모두 ' + X + '살씩 많아져. 그때의 나이로 식을 세워.',
        sol: [X + '년 후 아버지의 나이는 ' + par(f + ' + ' + X) + '살, 아들의 나이는 ' + par(s + ' + ' + X) + '살이다.', znb(f + ' + ' + X + ' = ' + k + par(s + ' + ' + X)), znb(f + ' + ' + X + ' = ' + k * s + ' + ' + k + X), znb((k - 1 === 1 ? '' : k - 1) + X + ' = ' + f + ' ' + M + ' ' + k * s + ' = ' + (f - k * s)), X + ' = ' + x + ' 이므로 ' + x + '년 후'] }; }
    n = ri(4, 9); r = ri(1, n - 1); d = n - r; a = ri(2, 5);
    return { q: '학생들에게 공책을 나누어 주는데, 한 명에게 ' + a + '권씩 주면 ' + r + '권이 남고, ' + (a + 1) + '권씩 주면 ' + d + '권이 모자란다. 학생은 모두 몇 명인가?', a: String(n), p: { t: t, a: a, r: r, d: d },
      hint: '학생 수를 ' + X + ' 로 놓고 공책의 수를 두 가지로 나타내. 공책의 수는 변하지 않아.',
      sol: ['학생 수를 ' + X + '명이라 하면 공책의 수는 ' + znb(a + X + ' + ' + r) + ' 이고, 또 ' + znb((a + 1) + X + ' ' + M + ' ' + d) + ' 이다.', znb(a + X + ' + ' + r + ' = ' + (a + 1) + X + ' ' + M + ' ' + d), znb(X + ' = ' + r + ' + ' + d + ' = ' + n), '학생은 ' + n + '명'] };
  });
  add('Z1', 'ldist', 2, function () {
    var a, b, d, T, L;
    do { a = ri(2, 5); b = ri(3, 6); d = ri(2, 15); T = d / a + d / b; } while (a >= b || T !== Math.round(T) || T > 6);
    L = a * b / gcd(a, b);
    return { q: '두 지점 ' + zup('A') + ', ' + zup('B') + ' 사이를 왕복하는데, 갈 때는 시속 ' + a + zup('km') + ', 올 때는 같은 길을 시속 ' + b + zup('km') + ' 의 속력으로 걸어서 모두 ' + T + '시간이 걸렸다. 두 지점 ' + zup('A') + ', ' + zup('B') + ' 사이의 거리는 몇 ' + zup('km') + ' 인가?', a: String(d), p: { a: a, b: b, T: T },
      hint: '(시간) = ' + fr('거리', '속력') + ' 이야. 갈 때 걸린 시간과 올 때 걸린 시간을 더하면 ' + T + '시간이야.',
      sol: ['구하는 거리를 ' + X + ' 로 놓는다. 거리가 ' + X + zup('km') + ' 이면 갈 때 걸린 시간은 ' + fr(X, a) + '시간, 올 때 걸린 시간은 ' + fr(X, b) + '시간이다.', znb(fr(X, a) + ' + ' + fr(X, b) + ' = ' + T), '양변에 ' + L + ' ' + jo(L, '을', '를') + ' 곱하면 ' + znb(zco(L / a, X) + zpc(L / b, X) + ' = ' + T * L), znb((L / a + L / b) + X + ' = ' + T * L) + ', ' + znb(X + ' = ' + d), d + zup('km')] };
  });
  add('Z1', 'ineq1', 1, function () {
    var k, m, x0, strict = ri(0, 1), up = ri(0, 1), n, sup2, val, big;
    do { k = nz(-5, 5); m = nz(-8, 8); x0 = ri(-5, 6); } while (Math.abs(k) === 1);
    n = k * x0 + m; sup2 = k > 0 ? up : 1 - up;                                   // 푼 뒤의 방향: 1 이면 x 가 x0 보다 크다
    big = !sup2; val = sup2 ? (strict ? x0 + 1 : x0) : (strict ? x0 - 1 : x0);
    return { q: '일차부등식 ' + znb(zco(k, X) + zpm(m) + zlt(strict, up) + sg(n)) + ' ' + jo(n, '을', '를') + ' 만족시키는 가장 ' + (big ? '큰' : '작은') + ' 정수 ' + X + ' 의 값은?', a: String(val), p: { k: k, m: m, n: n, strict: strict, up: up },
      hint: '방정식처럼 이항해서 풀어. ' + (k < 0 ? '음수로 나눌 때는 부등호의 방향이 바뀌어.' : '양수로 나눌 때는 부등호의 방향이 그대로야.'),
      sol: [sg(m) + ' ' + jo(m, '을', '를') + ' 이항하면 ' + znb(zco(k, X) + zlt(strict, up) + sg(n - m)), '양변을 ' + sg(k) + ' ' + ro(k) + ' 나눈다. ' + (k < 0 ? '음수로 나누므로 부등호의 방향이 바뀐다.' : '양수로 나누므로 부등호의 방향은 그대로다.'), znb(X + zlt(strict, sup2) + sg(x0)),
        '이 범위에서 가장 ' + (big ? '큰' : '작은') + ' 정수는 ' + sg(val)] };
  });
  add('Z1', 'ineqn', 1, function () {
    var k, m, x0, strict = ri(0, 1), n, val;
    do { k = nz(-4, 4); m = nz(-9, 9); x0 = ri(3, 8); } while (Math.abs(k) === 1);
    n = k * x0 + m; val = strict ? x0 - 1 : x0;                                  // 푼 결과가 x < x0 또는 x ≤ x0 이 되게
    return { q: '일차부등식 ' + znb(zco(k, X) + zpm(m) + zlt(strict, k < 0) + sg(n)) + ' ' + jo(n, '을', '를') + ' 만족시키는 자연수 ' + X + ' 의 개수는?', a: String(val), p: { k: k, m: m, n: n, strict: strict },
      hint: '먼저 부등식을 풀어. ' + (k < 0 ? '음수로 나눌 때는 부등호의 방향이 바뀌어. ' : '') + '그 범위에 드는 자연수를 1 부터 세.',
      sol: [sg(m) + ' ' + jo(m, '을', '를') + ' 이항하면 ' + znb(zco(k, X) + zlt(strict, k < 0) + sg(n - m)), '양변을 ' + sg(k) + ' ' + ro(k) + ' 나눈다. ' + (k < 0 ? '음수로 나누므로 부등호의 방향이 바뀐다.' : '양수로 나누므로 부등호의 방향은 그대로다.'), znb(X + zlt(strict, 0) + x0), '자연수 ' + X + ' 는 ' + dotted(upto(1, val), ', ', 2) + ' 의 ' + val + '개'] };
  });
  add('Z1', 'ineqw', 2, function () {
    var p = pick([500, 700, 800, 900, 1200]), n = ri(3, 9), q = pick([1000, 1500, 2000]), ex = pick([0, 100, 200, 300, 400]), B = p * n + q + ex;
    return { q: '한 개에 ' + p + '원인 빵 여러 개와 ' + q + '원짜리 우유 1개를 사려고 한다. 전체 금액이 ' + B + '원 이하가 되게 하려면 빵은 최대 몇 개까지 살 수 있는가?', a: String(n), p: { p: p, q: q, B: B },
      hint: '빵을 ' + X + '개 산다고 하고 전체 금액을 식으로 써. "이하"는 ≤ 야.',
      sol: ['빵을 ' + X + '개 산다고 하면 ' + znb(p + X + ' + ' + q + ' ≤ ' + B), znb(p + X + ' ≤ ' + (B - q)), ex ? znb(p + ' × ' + n + ' = ' + p * n) + ', ' + znb(p + ' × ' + (n + 1) + ' = ' + p * (n + 1)) + ' 이므로 ' + X + ' 는 ' + n + ' 이하이다.' : znb(X + ' ≤ ' + n), '빵은 최대 ' + n + '개'] };
  });
  add('Z1', 'sys1', 2, function () {
    var x0, y0, a, b, d, e, c, f, L, m1, m2, same, kx, rhs, lines, E1, E2;
    do { x0 = nz(-4, 5); y0 = nz(-4, 5); a = ri(1, 4); b = nz(-3, 3); d = ri(1, 4); e = nz(-3, 3); L = Math.abs(b * e) / gcd(b, e); m1 = L / Math.abs(b); m2 = L / Math.abs(e); same = b * e > 0; kx = same ? m1 * a - m2 * d : m1 * a + m2 * d; } while (kx === 0 || L > 6 || a * e === b * d);
    c = a * x0 + b * y0; f = d * x0 + e * y0; rhs = same ? m1 * c - m2 * f : m1 * c + m2 * f;
    E1 = zco(a, X) + zpc(b, Yz) + ' = ' + sg(c); E2 = zco(d, X) + zpc(e, Yz) + ' = ' + sg(f);
    lines = [m1 === 1 && m2 === 1 ? '두 식에서 ' + Yz + ' 의 계수의 절댓값이 같다.' : (m1 === 1 ? '' : '첫째 식에 ' + m1 + ' ' + jo(m1, '을', '를')) + (m1 !== 1 && m2 !== 1 ? ', ' : '') + (m2 === 1 ? '' : '둘째 식에 ' + m2 + ' ' + jo(m2, '을', '를')) + ' 곱해서 ' + Yz + ' 의 계수의 절댓값을 ' + L + ' ' + ro(L) + ' 맞춘다.'];
    if (m1 !== 1 || m2 !== 1) lines.push(znb(zco(m1 * a, X) + zpc(m1 * b, Yz) + ' = ' + sg(m1 * c)) + ', ' + znb(zco(m2 * d, X) + zpc(m2 * e, Yz) + ' = ' + sg(m2 * f)));
    lines.push('두 식을 변끼리 ' + (same ? '빼면' : '더하면') + ' ' + Yz + ' 가 없어진다. ' + znb(zco(kx, X) + ' = ' + sg(rhs)) + (Math.abs(kx) === 1 && kx === 1 ? '' : ', ' + znb(X + ' = ' + sg(x0))));
    lines.push(znb(X + ' = ' + sg(x0)) + ' ' + jo(x0, '을', '를') + ' 첫째 식에 넣으면 ' + znb(sg(a * x0) + zpc(b, Yz) + ' = ' + sg(c)) + ', ' + znb(Yz + ' = ' + sg(y0)));
    lines.push(znb(X + ' + ' + Yz + ' = ' + sg(x0) + ' + ' + pn(y0) + ' = ' + sg(x0 + y0)));
    return { q: '연립방정식 ' + zsys(E1, E2) + ' 의 해가 ' + znb(X + ' = ' + zqa) + ', ' + znb(Yz + ' = ' + zqb) + ' 일 때, ' + zqa + ' + ' + zqb + ' 의 값은?', a: String(x0 + y0), p: { a: a, b: b, c: c, d: d, e: e, f: f },
      hint: '한 문자의 계수의 절댓값을 같게 만든 다음, 두 식을 더하거나 빼서 그 문자를 없애.', sol: lines };
  });
  add('Z1', 'sys2', 2, function () {
    var x0, a, b, y0, c, d, e;
    do { x0 = nz(-3, 4); a = nz(-3, 3); b = ri(-5, 5); c = ri(1, 4); d = nz(-3, 3); } while (c + d * a === 0 || b === 0);
    y0 = a * x0 + b; e = c * x0 + d * y0;
    var lines = ['첫째 식을 둘째 식의 ' + Yz + ' 자리에 넣는다.', znb(zco(c, X) + (d < 0 ? ' ' + M + ' ' : ' + ') + (Math.abs(d) === 1 ? '' : Math.abs(d)) + par(zco(a, X) + zpm(b)) + ' = ' + sg(e)), znb(zco(c, X) + zpc(d * a, X) + zpm(d * b) + ' = ' + sg(e))];
    if (c + d * a !== 1) lines.push(znb(zco(c + d * a, X) + ' = ' + sg(e - d * b)));
    lines.push(znb(X + ' = ' + sg(x0)), '첫째 식에 넣으면 ' + znb(Yz + ' = ' + (Math.abs(a) === 1 ? (a < 0 ? M : '') + pn(x0) : sg(a) + ' × ' + pn(x0)) + zpm(b) + ' = ' + sg(y0)), znb(X + ' + ' + Yz + ' = ' + sg(x0 + y0)));
    return { q: '연립방정식 ' + zsys(Yz + ' = ' + zco(a, X) + zpm(b), zco(c, X) + zpc(d, Yz) + ' = ' + sg(e)) + ' 의 해가 ' + znb(X + ' = ' + zqa) + ', ' + znb(Yz + ' = ' + zqb) + ' 일 때, ' + zqa + ' + ' + zqb + ' 의 값은?', a: String(x0 + y0), p: { a: a, b: b, c: c, d: d, e: e },
      hint: '첫째 식이 ' + Yz + ' = (' + X + ' 의 식) 꼴이야. 이것을 둘째 식의 ' + Yz + ' 자리에 통째로 넣어.', sol: lines };
  });
  add('Z1', 'sysw', 2, function () {
    var t = ri(0, 1), n = ri(6, 15), y = ri(2, n - 2), Mn, Lg;
    if (t === 0) { Mn = 100 * (n - y) + 500 * y;
      return { q: '100원짜리 동전과 500원짜리 동전이 모두 ' + n + '개 있고, 금액의 합은 ' + Mn + '원이다. 500원짜리 동전은 몇 개인가?', a: String(y), p: { t: t, n: n, M: Mn },
        hint: '100원짜리를 ' + X + '개, 500원짜리를 ' + Yz + '개로 놓고 개수의 식과 금액의 식을 하나씩 세워.',
        sol: ['100원짜리 동전을 ' + X + '개, 500원짜리 동전을 ' + Yz + '개라 하면 ' + znb(X + ' + ' + Yz + ' = ' + n) + ', ' + znb('100' + X + ' + 500' + Yz + ' = ' + Mn), '둘째 식의 양변을 100 으로 나누면 ' + znb(X + ' + 5' + Yz + ' = ' + Mn / 100), '이 식에서 첫째 식을 빼면 ' + znb('4' + Yz + ' = ' + (Mn / 100 - n)), znb(Yz + ' = ' + y), '500원짜리 동전은 ' + y + '개'] }; }
    Lg = 2 * (n - y) + 4 * y;
    return { q: '닭과 토끼가 모두 ' + n + '마리 있고, 다리의 수의 합은 ' + Lg + '개이다. 토끼는 몇 마리인가?', a: String(y), p: { t: t, n: n, M: Lg },
      hint: '닭을 ' + X + '마리, 토끼를 ' + Yz + '마리로 놓아. 닭의 다리는 2개, 토끼의 다리는 4개야.',
      sol: ['닭을 ' + X + '마리, 토끼를 ' + Yz + '마리라 하면 ' + znb(X + ' + ' + Yz + ' = ' + n) + ', ' + znb('2' + X + ' + 4' + Yz + ' = ' + Lg), '둘째 식의 양변을 2 로 나누면 ' + znb(X + ' + 2' + Yz + ' = ' + Lg / 2), '이 식에서 첫째 식을 빼면 ' + znb(Yz + ' = ' + Lg / 2 + ' ' + M + ' ' + n + ' = ' + y), '토끼는 ' + y + '마리'] };
  });
  // ════════ Z1 중학 수학 보충 2 (2027-01-02): 좌표평면 · 정비례와 반비례 · 일차함수와 일차방정식 · 대푯값과 자료의 정리 ════════
  add('Z1', 'quadr', 1, function () {
    var k = ri(1, 4), sx = k === 1 || k === 4 ? 1 : -1, sy = k <= 2 ? 1 : -1, t = ri(0, 3), nx, ny, P, val, W = ['', '양수', '음수'];
    if (t === 0) { nx = -sx; ny = sy; P = par(M + zqa + ', ' + zqb); } else if (t === 1) { nx = sx; ny = -sy; P = par(zqa + ', ' + M + zqb); } else if (t === 2) { nx = -sx; ny = -sy; P = par(M + zqa + ', ' + M + zqb); } else { nx = sy; ny = sx; P = par(zqb + ', ' + zqa); }
    val = nx > 0 ? (ny > 0 ? 1 : 4) : (ny > 0 ? 2 : 3);
    function gt(s) { return s > 0 ? ' &gt; 0' : ' &lt; 0'; }
    return { q: '점 ' + par(zqa + ', ' + zqb) + ' 가 제' + k + '사분면 위의 점일 때, 점 ' + P + ' 는 제' + zqn + '사분면 위의 점이다. ' + zqn + ' 의 값은?', a: String(val), p: { k: k, t: t },
      hint: '사분면마다 ' + X + '좌표와 ' + Yz + '좌표의 부호가 정해져 있어. 먼저 ' + zqa + ', ' + zqb + ' 의 부호를 정해.',
      sol: ['제' + k + '사분면 위의 점은 ' + X + '좌표가 ' + W[sx > 0 ? 1 : 2] + ', ' + Yz + '좌표가 ' + W[sy > 0 ? 1 : 2] + '이다. ' + znb(zqa + gt(sx)) + ', ' + znb(zqb + gt(sy)),
        '점 ' + P + ' 의 ' + X + '좌표는 ' + W[nx > 0 ? 1 : 2] + ', ' + Yz + '좌표는 ' + W[ny > 0 ? 1 : 2] + '이다.', '이런 점은 제' + val + '사분면 위에 있다. ' + zqn + ' = ' + val] };
  });
  add('Z1', 'dprop', 1, function () {
    var a, p, r;
    do { a = nz(-4, 4); p = nz(-4, 4); r = nz(-5, 5); } while (r === p || Math.abs(a) === 1 && Math.abs(p) === 1);
    return { q: Yz + ' 가 ' + X + ' 에 정비례하고, ' + znb(X + ' = ' + sg(p)) + ' 일 때 ' + znb(Yz + ' = ' + sg(a * p)) + ' 이다. ' + znb(X + ' = ' + sg(r)) + ' 일 때 ' + Yz + ' 의 값은?', a: String(a * r), p: { p: p, q: a * p, r: r },
      hint: '정비례하면 ' + Yz + ' = ' + zqa + X + ' 꼴이야. 주어진 값을 넣어 ' + zqa + ' 부터 구해.',
      sol: [Yz + ' 가 ' + X + ' 에 정비례하므로 ' + znb(Yz + ' = ' + zqa + X) + ' 로 놓는다.', znb(sg(a * p) + ' = ' + zqa + ' × ' + pn(p)) + ' 에서 ' + znb(zqa + ' = ' + sg(a)), znb(Yz + ' = ' + zco(a, X)), znb(X + ' = ' + sg(r)) + ' 일 때 ' + znb(Yz + ' = ' + (Math.abs(a) === 1 ? (a < 0 ? M : '') + pn(r) : sg(a) + ' × ' + pn(r)) + ' = ' + sg(a * r))] };
  });
  add('Z1', 'iprop', 1, function () {
    var a = pick([6, 8, 12, 16, 18, 20, 24]) * pick([1, 1, -1]), D = [1, 2, 3, 4, 5, 6, 8, 9, 10, 12].filter(function (d) { return Math.abs(a) % d === 0; }), p, r;
    do { p = pick(D) * pick([1, 1, -1]); r = pick(D) * pick([1, 1, -1]); } while (p === r || Math.abs(p) === 1);
    return { q: Yz + ' 가 ' + X + ' 에 반비례하고, ' + znb(X + ' = ' + sg(p)) + ' 일 때 ' + znb(Yz + ' = ' + sg(a / p)) + ' 이다. ' + znb(X + ' = ' + sg(r)) + ' 일 때 ' + Yz + ' 의 값은?', a: String(a / r), p: { p: p, q: a / p, r: r },
      hint: '반비례하면 ' + Yz + ' = ' + fr(zqa, X) + ' 꼴이야. ' + X + ' 와 ' + Yz + ' 를 곱한 값이 언제나 ' + zqa + ' 로 같아.',
      sol: [Yz + ' 가 ' + X + ' 에 반비례하므로 ' + znb(Yz + ' = ' + fr(zqa, X)) + ' 로 놓는다.', znb(zqa + ' = ' + X + Yz + ' = ' + pn(p) + ' × ' + pn(a / p) + ' = ' + sg(a)), znb(Yz + ' = ' + (a < 0 ? M : '') + fr(Math.abs(a), X)), znb(X + ' = ' + sg(r)) + ' 일 때 ' + znb(Yz + ' = ' + (a < 0 ? M : '') + fr(Math.abs(a), sg(r)) + ' = ' + sg(a / r))] };
  });
  add('Z1', 'xint', 1, function () {
    var a = nz(-4, 4), x0 = nz(-5, 5), b = -a * x0, t = ri(0, 1), f = zco(a, X) + zpm(b);
    return { q: '일차함수 ' + znb(Yz + ' = ' + f) + ' 의 그래프의 ' + (t ? X + '절편과 ' + Yz + '절편의 합은?' : X + '절편은?'), a: String(t ? x0 + b : x0), p: { a: a, b: b, t: t },
      hint: X + '절편은 그래프가 ' + X + '축과 만나는 점의 ' + X + '좌표야. ' + Yz + ' = 0 을 넣어.',
      sol: [X + '절편은 ' + Yz + ' = 0 일 때의 ' + X + ' 의 값이다.', znb('0 = ' + f) + ' 에서 ' + znb(zco(a, X) + ' = ' + sg(-b)) + ', ' + znb(X + ' = ' + sg(x0))].concat(t ? [Yz + '절편은 ' + X + ' = 0 일 때의 ' + Yz + ' 의 값이므로 ' + sg(b), znb(sg(x0) + ' + ' + pn(b) + ' = ' + sg(x0 + b))] : [X + '절편은 ' + sg(x0)]) };
  });
  add('Z1', 'lpar', 2, function () {
    var m, c, d, p, bv;
    do { m = nz(-4, 4); c = nz(-5, 5); d = nz(-5, 5); p = nz(-3, 3); } while (c === d);
    bv = m * p + c;
    return { q: '일차함수 ' + znb(Yz + ' = ' + zqa + X + zpm(c)) + ' 의 그래프가 일차함수 ' + znb(Yz + ' = ' + zco(m, X) + zpm(d)) + ' 의 그래프와 평행하고, 점 ' + par(sg(p) + ', ' + zqb) + ' ' + '를 지난다. 상수 ' + zqa + ', ' + zqb + ' 에 대하여 ' + zqa + ' + ' + zqb + ' 의 값은?', a: String(m + bv), p: { m: m, c: c, d: d, p: p },
      hint: '평행한 두 직선은 기울기가 같아. ' + zqa + ' 를 정한 다음 점의 좌표를 넣어.',
      sol: ['두 그래프가 평행하면 기울기가 같다. ' + znb(zqa + ' = ' + sg(m)), znb(Yz + ' = ' + zco(m, X) + zpm(c)) + ' 에 ' + znb(X + ' = ' + sg(p)) + ', ' + znb(Yz + ' = ' + zqb) + ' 를 넣는다.', znb(zqb + ' = ' + (Math.abs(m) === 1 ? (m < 0 ? M : '') + pn(p) : sg(m) + ' × ' + pn(p)) + zpm(c) + ' = ' + sg(bv)), znb(zqa + ' + ' + zqb + ' = ' + sg(m) + ' + ' + pn(bv) + ' = ' + sg(m + bv))] };
  });
  add('Z1', 'lsec', 2, function () {
    var a1, a2, p, q, b1, b2;
    do { a1 = nz(-3, 3); a2 = nz(-3, 3); p = nz(-4, 4); q = ri(-5, 5); b1 = q - a1 * p; b2 = q - a2 * p; } while (a1 === a2 || b1 === 0 || b2 === 0 || Math.abs(b1) > 9 || Math.abs(b2) > 9);
    var lines = ['교점에서는 두 함수의 ' + Yz + ' 의 값이 같다.', znb(zco(a1, X) + zpm(b1) + ' = ' + zco(a2, X) + zpm(b2))];
    if (a1 - a2 !== 1) lines.push(znb(zco(a1 - a2, X) + ' = ' + sg(b2 - b1)));
    lines.push(znb(X + ' = ' + sg(p)), '첫째 식에 넣으면 ' + znb(Yz + ' = ' + (Math.abs(a1) === 1 ? (a1 < 0 ? M : '') + pn(p) : sg(a1) + ' × ' + pn(p)) + zpm(b1) + ' = ' + sg(q)), '교점의 좌표는 ' + zpt(p, q) + ' 이므로 ' + znb(zqa + ' + ' + zqb + ' = ' + sg(p + q)));
    return { q: '두 일차함수 ' + znb(Yz + ' = ' + zco(a1, X) + zpm(b1)) + ', ' + znb(Yz + ' = ' + zco(a2, X) + zpm(b2)) + ' 의 그래프의 교점의 좌표를 ' + par(zqa + ', ' + zqb) + ' 라 할 때, ' + zqa + ' + ' + zqb + ' 의 값은?', a: String(p + q), p: { a1: a1, b1: b1, a2: a2, b2: b2 },
      hint: '교점의 좌표는 두 식을 한꺼번에 만족시켜. 두 식의 오른쪽을 같다고 놓고 풀어.', sol: lines };
  });
  add('Z1', 'larea', 2, function () {
    var a, x0, b;
    do { a = nz(-4, 4); x0 = nz(-6, 6); b = -a * x0; } while ((x0 * b) % 2 !== 0 || Math.abs(b) > 12);
    var f = zco(a, X) + zpm(b), val = Math.abs(x0 * b) / 2;
    return { q: '일차함수 ' + znb(Yz + ' = ' + f) + ' 의 그래프와 ' + X + '축, ' + Yz + '축으로 둘러싸인 도형의 넓이는?', a: String(val), p: { a: a, b: b },
      hint: X + '절편과 ' + Yz + '절편을 구해. 둘러싸인 도형은 직각삼각형이야.',
      sol: [X + '절편: ' + znb('0 = ' + f) + ' 에서 ' + znb(X + ' = ' + sg(x0)), Yz + '절편: ' + sg(b), '밑변의 길이가 ' + Math.abs(x0) + ', 높이가 ' + Math.abs(b) + ' 인 직각삼각형이다. 길이는 절편의 절댓값이다.', znb('넓이: ' + fr(1, 2) + ' × ' + Math.abs(x0) + ' × ' + Math.abs(b) + ' = ' + val)] };
  });
  add('Z1', 'psym', 1, function () {
    var p, q, t = ri(0, 2), nm = [X + '축', Yz + '축', '원점'][t], nx, ny;
    do { p = nz(-6, 6); q = nz(-6, 6); } while (Math.abs(p) === Math.abs(q));
    nx = t === 0 ? p : -p; ny = t === 1 ? q : -q;
    return { q: '점 ' + zpt(p, q) + ' 와 ' + nm + '에 대하여 대칭인 점의 좌표를 ' + par(zqa + ', ' + zqb) + ' 라 할 때, ' + zqa + ' + ' + zqb + ' 의 값은?', a: String(nx + ny), p: { p: p, q: q, t: t },
      hint: [X + '축에 대하여 대칭인 점은 ' + X + '축을 접는 선으로 접었을 때 겹치는 점이야. ' + Yz + '좌표의 부호만 바뀌어.', Yz + '축에 대하여 대칭인 점은 ' + Yz + '축을 접는 선으로 접었을 때 겹치는 점이야. ' + X + '좌표의 부호만 바뀌어.', '원점에 대하여 대칭인 점은 원점을 사이에 두고 정반대 쪽에 있어. 두 좌표의 부호가 모두 바뀌어.'][t],
      sol: [[nm + '에 대하여 대칭인 점은 ' + Yz + '좌표의 부호만 바뀐다.', nm + '에 대하여 대칭인 점은 ' + X + '좌표의 부호만 바뀐다.', nm + '에 대하여 대칭인 점은 ' + X + '좌표와 ' + Yz + '좌표의 부호가 모두 바뀐다.'][t], '대칭인 점의 좌표: ' + zpt(nx, ny), znb(zqa + ' + ' + zqb + ' = ' + sg(nx) + ' + ' + pn(ny) + ' = ' + sg(nx + ny))] };
  });
  add('Z1', 'l2pt', 2, function () {
    var m, x1, dx, x2, b, y1, y2;
    do { m = nz(-3, 3); x1 = nz(-3, 3); dx = ri(1, 3); x2 = x1 + dx; b = ri(-5, 5); y1 = m * x1 + b; y2 = m * x2 + b; } while (x2 === 0 || x1 === 1 || x2 === 1 || m + b === 0 || Math.abs(y1) > 9 || Math.abs(y2) > 9);
    return { q: '두 점 ' + zpt(x1, y1) + ', ' + zpt(x2, y2) + ' 를 지나는 직선을 그래프로 하는 일차함수의 식을 ' + znb(Yz + ' = ' + zqa + X + ' + ' + zqb) + ' 라 할 때, 상수 ' + zqa + ', ' + zqb + ' 에 대하여 ' + zqa + ' + ' + zqb + ' 의 값은?', a: String(m + b), p: { x1: x1, y1: y1, x2: x2, y2: y2 },
      hint: '두 점의 좌표로 기울기부터 구해. 그다음 한 점의 좌표를 넣어 ' + zqb + ' 를 구해.',
      sol: ['기울기: ' + znb(zqa + ' = ' + fr(sg(y2) + ' ' + M + ' ' + pn(y1), sg(x2) + ' ' + M + ' ' + pn(x1)) + ' = ' + fr(sg(y2 - y1), dx) + ' = ' + sg(m)), znb(Yz + ' = ' + zco(m, X) + ' + ' + zqb) + ' 에 ' + znb(X + ' = ' + sg(x1)) + ', ' + znb(Yz + ' = ' + sg(y1)) + ' 을 넣는다.', znb(sg(y1) + ' = ' + (Math.abs(m) === 1 ? (m < 0 ? M : '') + pn(x1) : sg(m) + ' × ' + pn(x1)) + ' + ' + zqb) + ' 에서 ' + znb(zqb + ' = ' + sg(b)), znb(zqa + ' + ' + zqb + ' = ' + sg(m) + ' + ' + pn(b) + ' = ' + sg(m + b))] };
  });
  add('Z1', 'medn', 1, function () {
    var n = pick([5, 6, 7, 8]), s, i, ok, med;
    do { s = []; for (i = 0; i < n; i++) s.push(ri(1, 20)); s.sort(function (a, b) { return a - b; }); ok = n % 2 === 1 || (s[n / 2 - 1] + s[n / 2]) % 2 === 0 && s[n / 2 - 1] !== s[n / 2]; for (i = 2; i < n; i++) if (s[i] === s[i - 2]) ok = false; } while (!ok);
    med = n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2;
    var d; do { d = zshuf(s); } while (d.join() === s.join());
    return { q: '자료 ' + d.join(', ') + ' 의 중앙값은?', a: String(med), p: { d: d },
      hint: '먼저 자료를 작은 값부터 크기순으로 늘어놓아. 자료가 ' + n + '개이니까 ' + (n % 2 ? '한가운데 값이 하나 있어.' : '한가운데에 두 값이 있어.'),
      sol: ['자료를 작은 값부터 크기순으로 늘어놓는다.', s.join(', '), n % 2 ? '자료가 ' + n + '개이므로 ' + ((n + 1) / 2) + '번째 값이 중앙값이다.' : '자료가 ' + n + '개이므로 ' + (n / 2) + '번째와 ' + (n / 2 + 1) + '번째 값의 평균이 중앙값이다.', n % 2 ? '중앙값: ' + med : znb('중앙값: ' + fr(s[n / 2 - 1] + ' + ' + s[n / 2], 2) + ' = ' + med)] };
  });
  add('Z1', 'modem', 2, function () {
    var n = pick([7, 9]), mo, s, i, cnt, ok, med, d;
    do { mo = ri(2, 9); s = [mo, mo, mo]; while (s.length < n) s.push(ri(1, 12)); s.sort(function (a, b) { return a - b; }); cnt = {}; s.forEach(function (x) { cnt[x] = (cnt[x] || 0) + 1; }); ok = cnt[mo] === 3; for (i in cnt) if (+i !== mo && cnt[i] > 2) ok = false; med = s[(n - 1) / 2]; } while (!ok || med === mo);
    do { d = zshuf(s); } while (d.join() === s.join());
    return { q: '자료 ' + d.join(', ') + ' 의 중앙값을 ' + zqa + ', 최빈값을 ' + zqb + ' 라 할 때, ' + zqa + ' + ' + zqb + ' 의 값은?', a: String(med + mo), p: { d: d },
      hint: '크기순으로 늘어놓으면 한가운데 값과 가장 많이 나온 값이 한눈에 보여.',
      sol: ['자료를 작은 값부터 크기순으로 늘어놓는다.', s.join(', '), '자료가 ' + n + '개이므로 ' + ((n + 1) / 2) + '번째 값이 중앙값이다. ' + znb(zqa + ' = ' + med), mo + ' ' + jo(mo, '이', '가') + ' 3번으로 가장 많이 나타나므로 최빈값이다. ' + znb(zqb + ' = ' + mo), znb(zqa + ' + ' + zqb + ' = ' + med + ' + ' + mo + ' = ' + (med + mo))] };
  });
  add('Z1', 'mfind', 2, function () {
    var n = pick([4, 5]), m, o, i, S, x, k, it;
    do { m = ri(5, 12); o = []; for (i = 0; i < n - 1; i++) o.push(ri(1, 18)); S = o.reduce(function (a, b) { return a + b; }, 0); x = m * n - S; } while (x < 1 || x > 20 || o.indexOf(x) >= 0);
    k = ri(0, n - 1); it = o.slice(0, k).concat([X], o.slice(k));
    return { q: '자료 ' + it.join(', ') + ' 의 평균이 ' + m + ' 일 때, ' + X + ' 의 값은?', a: String(x), p: { o: o, m: m, n: n },
      hint: '평균에 자료의 개수를 곱하면 자료의 값의 합이야. 합부터 구해.',
      sol: ['(평균) = ' + fr('자료의 값의 합', '자료의 개수') + ' 이므로 (자료의 값의 합) = (평균) × (자료의 개수)', znb('자료의 값의 합: ' + m + ' × ' + n + ' = ' + (m * n)), znb(it.join(' + ') + ' = ' + (m * n)) + ' 에서 ' + znb(X + ' + ' + S + ' = ' + (m * n)), znb(X + ' = ' + (m * n) + ' ' + M + ' ' + S + ' = ' + x)] };
  });
  add('Z1', 'relf', 1, function () {
    var t = ri(0, 1), N, f, r, rs;
    if (t === 0) { N = pick([20, 25, 40, 50]); do { f = ri(2, N / 2); r = f / N; } while (Math.round(r * 100) !== r * 100 || f === N / 2 && N === 20); }
    else { r = pick([0.1, 0.2, 0.25, 0.3, 0.4, 0.5]); do { N = pick([20, 30, 40, 50, 60, 80]); f = N * r; } while (Math.round(f) !== f); f = Math.round(f); }
    rs = String(Math.round(r * 100) / 100);
    return { q: t === 0 ? '도수의 총합이 ' + N + ' 인 도수분포표에서 어떤 계급의 상대도수가 ' + rs + ' 일 때, 이 계급의 도수는?' : '어떤 도수분포표에서 도수가 ' + f + ' 인 계급의 상대도수가 ' + rs + ' 일 때, 도수의 총합은?', a: String(t === 0 ? f : N), p: { t: t, N: N, f: f, rs: rs },
      hint: '(상대도수) = ' + fr('그 계급의 도수', '도수의 총합') + ' 이야. 이 식에 아는 값을 넣어.',
      sol: t === 0 ? ['(상대도수) = ' + fr('그 계급의 도수', '도수의 총합') + ' 이므로 (도수) = (도수의 총합) × (상대도수)', znb(N + ' × ' + rs + ' = ' + f)] : ['(상대도수) = ' + fr('그 계급의 도수', '도수의 총합') + ' 이므로 (도수의 총합) = ' + fr('그 계급의 도수', '상대도수'), znb(fr(f, rs) + ' = ' + N), '확인: ' + znb(N + ' × ' + rs + ' = ' + f)] };
  });
  // ════════ Z1 중학 수학 보충 3: 기존 주제에 덧붙이는 유형 (수와 식 · 함수) ════════
  add('Z1', 'absv', 1, function () {
    var t = ri(0, 2), k = ri(2, 7), val = t === 0 ? 2 * k : t === 1 ? 2 * k + 1 : 2 * k - 1;
    return { q: t === 0 ? '절댓값이 ' + k + ' 인 두 수를 수직선 위에 나타낼 때, 두 수를 나타내는 두 점 사이의 거리는?' : t === 1 ? '절댓값이 ' + k + ' 이하인 정수의 개수는?' : '절댓값이 ' + k + ' 보다 작은 정수의 개수는?', a: String(val), p: { t: t, k: k },
      hint: '절댓값은 수직선에서 0 을 나타내는 점까지의 거리야. 0 의 양쪽을 모두 봐.',
      sol: t === 0 ? ['절댓값이 ' + k + ' 인 수는 ' + k + ' 와 ' + sg(-k) + ' 이다.', '두 점은 0 을 나타내는 점에서 양쪽으로 ' + k + ' 만큼씩 떨어져 있다.', '두 점 사이의 거리: ' + k + ' + ' + k + ' = ' + val]
        : ['절댓값이 ' + (t === 1 ? k + ' 이하' : k + ' 보다 작은') + ' 정수는 ' + (t === 1 ? sg(-k) : sg(-k + 1)) + ' 부터 ' + (t === 1 ? k : k - 1) + ' 까지의 정수이다.', '음의 정수 ' + (t === 1 ? k : k - 1) + '개, 0, 양의 정수 ' + (t === 1 ? k : k - 1) + '개', (t === 1 ? k : k - 1) + ' + 1 + ' + (t === 1 ? k : k - 1) + ' = ' + val] };
  });
  add('Z1', 'mixc', 1, function () {
    var t = ri(0, 1), a, e, b, d, m, c, P, val, p, q, r, s;
    if (t === 0) { a = ri(2, 3); e = ri(2, 3); b = ri(2, 4); d = ri(2, 4); m = ri(1, 4); c = d * m; P = Math.pow(-a, e); val = P * b + m;
      return { q: znb(par(sg(-a)) + sup(e) + ' × ' + b + ' ' + M + ' ' + c + ' ÷ ' + par(sg(-d))) + ' 의 값은?', a: String(val), p: { t: t, a: a, e: e, b: b, c: c, d: d },
        hint: '거듭제곱을 맨 먼저, 그다음 곱셈과 나눗셈, 마지막에 덧셈과 뺄셈을 해.',
        sol: ['거듭제곱을 먼저 계산한다. ' + znb(par(sg(-a)) + sup(e) + ' = ' + sg(P)), '곱셈과 나눗셈을 계산한다. ' + znb(pn(P) + ' × ' + b + ' = ' + sg(P * b)) + ', ' + znb(c + ' ÷ ' + par(sg(-d)) + ' = ' + sg(-m)), znb(sg(P * b) + ' ' + M + ' ' + par(sg(-m)) + ' = ' + sg(P * b) + ' + ' + m + ' = ' + sg(val))] }; }
    do { p = nz(-6, 6); q = ri(2, 4); r = ri(1, 5); s = ri(1, 6); } while (r === s || Math.abs(r - s) > 3);
    val = p + q * (r - s) * (r - s);
    return { q: znb(sg(p) + ' + ' + q + ' × ' + par(r + ' ' + M + ' ' + s) + sup(2)) + ' 의 값은?', a: String(val), p: { t: t, p: p, q: q, r: r, s: s },
      hint: '괄호 안을 먼저 계산하고, 그다음 거듭제곱, 곱셈, 덧셈 차례로 해.',
      sol: ['괄호 안을 먼저 계산한다. ' + znb(r + ' ' + M + ' ' + s + ' = ' + sg(r - s)), '거듭제곱: ' + znb(pn(r - s) + sup(2) + ' = ' + (r - s) * (r - s)), '곱셈: ' + znb(q + ' × ' + (r - s) * (r - s) + ' = ' + q * (r - s) * (r - s)), znb(sg(p) + ' + ' + q * (r - s) * (r - s) + ' = ' + sg(val))] };
  });
  add('Z1', 'mono', 1, function () {
    var o = pick([[6, 2, 4, 3], [4, 3, 6, 2], [8, 3, 6, 4], [6, -2, 3, -4], [9, 2, 6, 3], [-4, 6, 8, -3], [10, 3, 6, 5], [2, 6, 4, 3], [12, 2, 8, 3]]), c1 = o[0], c2 = o[1], c3 = o[2], k = o[3];
    var p = ri(1, 3), q = ri(1, 3), r = ri(1, 2), s = ri(1, 2), m1 = ri(1, p + r - 1), n1 = ri(1, q + s - 1), m2 = p + r - m1, n2 = q + s - n1, t1 = zmono(c1, m1, n1), t2 = zmono(c2, m2, n2), t3 = zmono(c3, r, s), val = k + p + q;
    return { q: znb(t1 + ' × ' + (c2 < 0 ? par(t2) : t2) + ' ÷ ' + t3) + ' 을 간단히 하면 ' + znb(v('k') + X + sup(zqa) + Yz + sup(zqb)) + ' 이다. 상수 ' + v('k') + ' 와 자연수 ' + zqa + ', ' + zqb + ' 에 대하여 ' + v('k') + ' + ' + zqa + ' + ' + zqb + ' 의 값은?', a: String(val), p: { c1: c1, c2: c2, c3: c3, m1: m1, n1: n1, m2: m2, n2: n2, r: r, s: s },
      hint: '수는 수끼리, 같은 문자는 같은 문자끼리 계산해. 곱하면 지수를 더하고 나누면 지수를 빼.',
      sol: ['수끼리 계산한다. ' + znb(pn(c1) + ' × ' + pn(c2) + ' ÷ ' + c3 + ' = ' + sg(k)), X + ' 끼리 계산한다. 지수는 ' + znb(m1 + ' + ' + m2 + ' ' + M + ' ' + r + ' = ' + p), Yz + ' 끼리 계산한다. 지수는 ' + znb(n1 + ' + ' + n2 + ' ' + M + ' ' + s + ' = ' + q), '간단히 한 식은 ' + zmono(k, p, q),
        v('k') + ' = ' + sg(k) + ', ' + zqa + ' = ' + p + ', ' + zqb + ' = ' + q + ' 이므로 ' + v('k') + ' + ' + zqa + ' + ' + zqb + ' = ' + sg(val)] };
  });
  add('Z1', 'polyadd', 1, function () {
    var m, n, a, b, c, d, P, Qc;
    do { m = ri(1, 3); n = ri(2, 3); a = ri(1, 4); b = nz(-4, 4); c = ri(1, 4); d = nz(-4, 4); P = m * a - n * c; Qc = m * b - n * d; } while (P === 0 || Qc === 0 || (m === 1 && n === 1));
    var e1 = par(zco(a, X) + zpc(b, Yz)), e2 = par(zco(c, X) + zpc(d, Yz));
    return { q: znb((m === 1 ? '' : m) + e1 + ' ' + M + ' ' + n + e2) + ' 를 간단히 했을 때, ' + X + ' 의 계수와 ' + Yz + ' 의 계수의 합은?', a: String(P + Qc), p: { m: m, n: n, a: a, b: b, c: c, d: d },
      hint: '분배법칙으로 괄호를 풀어. 괄호 앞이 − 이면 괄호 안의 부호가 모두 바뀌어. 그다음 같은 문자끼리 모아.',
      sol: ['분배법칙으로 괄호를 푼다. 괄호 앞의 ' + M + n + ' ' + jo(n, '을', '를') + ' 괄호 안의 모든 항에 곱한다.', znb(zco(m * a, X) + zpc(m * b, Yz) + zpc(-n * c, X) + zpc(-n * d, Yz)), '동류항끼리 모은다. ' + znb(par(sg(m * a) + ' ' + M + ' ' + n * c) + X + ' + ' + par(sg(m * b) + (n * d < 0 ? ' + ' + (-n * d) : ' ' + M + ' ' + n * d)) + Yz + ' = ' + zco(P, X) + zpc(Qc, Yz)),
        X + ' 의 계수는 ' + sg(P) + ', ' + Yz + ' 의 계수는 ' + sg(Qc) + ' 이므로 합은 ' + sg(P + Qc)] };
  });
  add('Z1', 'sqabs', 1, function () {
    var a = ri(2, 9), b = pick([2, 3, 5, 6, 7]), c = ri(2, 9), neg = ri(0, 1), val = a + b - c;
    return { q: znb(rt(par(sg(-a)) + sup(2)) + ' + ' + par((neg ? M : '') + rt(b)) + sup(2) + ' ' + M + ' ' + rt(c + sup(2))) + ' 의 값은?', a: String(val), p: { a: a, b: b, c: c },
      hint: '근호 안을 먼저 계산해. ' + rt('□') + ' 는 0 이상인 수야. 제곱하고 근호를 씌우면 절댓값이 나와.',
      sol: [znb(rt(par(sg(-a)) + sup(2)) + ' = ' + rt(a * a) + ' = ' + a) + ' (근호 안을 먼저 계산한다.)', znb(par((neg ? M : '') + rt(b)) + sup(2) + ' = ' + b), znb(rt(c + sup(2)) + ' = ' + c), znb(a + ' + ' + b + ' ' + M + ' ' + c + ' = ' + sg(val))] };
  });
  add('Z1', 'qcs', 2, function () {
    var p = nz(-4, 4), b = pick([2, 3, 5, 6, 7]), c0 = p * p - b, eq = poly([c0, -2 * p, 1]);
    return { q: '이차방정식 ' + znb(eq + ' = 0') + ' 의 해가 ' + znb(X + ' = ' + zqa + ' ± ' + rt(zqb)) + ' 일 때, 유리수 ' + zqa + ', ' + zqb + ' 에 대하여 ' + zqa + ' + ' + zqb + ' 의 값은?', a: String(p + b), p: { p: p, b: b },
      hint: '인수분해가 안 되면 완전제곱식으로 고쳐. 상수항을 넘기고, ' + X + ' 의 계수의 절반을 제곱해서 양변에 더해.',
      sol: ['상수항을 이항하면 ' + znb(poly([0, -2 * p, 1]) + ' = ' + sg(-c0)), X + ' 의 계수 ' + sg(-2 * p) + ' 의 절반을 제곱한 ' + p * p + ' ' + jo(p * p, '을', '를') + ' 양변에 더한다. ' + znb(poly([p * p, -2 * p, 1]) + ' = ' + b), znb(zsq(poly([-p, 1])) + ' = ' + b), znb(poly([-p, 1]) + ' = ±' + rt(b)) + ', ' + znb(X + ' = ' + sg(p) + ' ± ' + rt(b)), znb(zqa + ' + ' + zqb + ' = ' + sg(p) + ' + ' + b + ' = ' + sg(p + b))] };
  });
  add('Z1', 'qdbl', 1, function () {
    var t = ri(0, 1), a = nz(-6, 6), c = ri(2, 7);
    if (t === 0) return { q: '이차방정식 ' + znb(zX2 + zpc(-2 * a, X) + ' + ' + v('k') + ' = 0') + ' 이 중근을 가질 때, 상수 ' + v('k') + ' 의 값은?', a: String(a * a), p: { t: t, a: a },
      hint: '중근을 가지려면 왼쪽이 완전제곱식이 되어야 해. ' + X + ' 의 계수의 절반을 제곱해 봐.',
      sol: ['중근을 가지려면 좌변이 완전제곱식이어야 한다.', znb(zX2 + zpc(-2 * a, X) + ' + ' + v('k') + ' = ' + zsq(poly([-a, 1]))), znb(zsq(poly([-a, 1])) + ' = ' + poly([a * a, -2 * a, 1])) + ' 이므로 ' + znb(v('k') + ' = ' + a * a)] };
    return { q: '이차방정식 ' + znb(zX2 + ' + ' + v('k') + X + ' + ' + c * c + ' = 0') + ' 이 중근을 가질 때, 양수 ' + v('k') + ' 의 값은?', a: String(2 * c), p: { t: t, c: c },
      hint: '중근을 가지려면 왼쪽이 완전제곱식이 되어야 해. ' + c * c + ' ' + jo(c * c, '은', '는') + ' 어떤 수의 제곱일까?',
      sol: ['중근을 가지려면 좌변이 완전제곱식이어야 한다.', znb(c * c + ' = ' + c + sup(2)) + ' 이고 ' + v('k') + ' 가 양수이므로 ' + znb(zX2 + ' + ' + v('k') + X + ' + ' + c * c + ' = ' + zsq(poly([c, 1]))), znb(zsq(poly([c, 1])) + ' = ' + poly([c * c, 2 * c, 1])) + ' 이므로 ' + znb(v('k') + ' = ' + 2 * c)] };
  });
  add('Z1', 'qword', 2, function () {
    var t = ri(0, 1), x0 = ri(3, 9), d = ri(1, 5), A;
    if (t === 0) { A = x0 * (x0 + d);
      return { q: '가로의 길이가 세로의 길이보다 ' + d + zup('cm') + ' 더 긴 직사각형의 넓이가 ' + A + zup('cm') + sup(2) + ' 일 때, 세로의 길이는 몇 ' + zup('cm') + ' 인가?', a: String(x0), p: { t: t, d: d, A: A },
        hint: '세로의 길이를 ' + X + ' 로 놓으면 가로의 길이는 ' + X + ' + ' + d + ' 야. 길이는 양수라는 것을 잊지 마.',
        sol: ['세로의 길이를 ' + X + ' 라 하면 가로의 길이는 ' + znb(X + ' + ' + d) + ' 이다.', znb(X + par(X + ' + ' + d) + ' = ' + A), znb(poly([-A, d, 1]) + ' = 0'), znb(par(poly([-x0, 1])) + par(poly([x0 + d, 1])) + ' = 0'), znb(X + ' = ' + x0) + ' 또는 ' + znb(X + ' = ' + sg(-x0 - d)), '길이는 양수이므로 ' + znb(X + ' = ' + x0) + ' 이다. 세로의 길이는 ' + x0 + zup('cm')] }; }
    x0 = ri(4, 11); A = x0 * (x0 + 1);
    return { q: '연속하는 두 자연수의 곱이 ' + A + ' 일 때, 두 수 중 큰 수는?', a: String(x0 + 1), p: { t: t, d: 1, A: A },
      hint: '작은 수를 ' + X + ' 로 놓으면 큰 수는 ' + X + ' + 1 이야. 자연수라는 조건으로 답을 골라.',
      sol: ['작은 수를 ' + X + ' 라 하면 큰 수는 ' + znb(X + ' + 1') + ' 이다.', znb(X + par(X + ' + 1') + ' = ' + A), znb(poly([-A, 1, 1]) + ' = 0'), znb(par(poly([-x0, 1])) + par(poly([x0 + 1, 1])) + ' = 0'), znb(X + ' = ' + x0) + ' 또는 ' + znb(X + ' = ' + sg(-x0 - 1)), X + ' 는 자연수이므로 ' + znb(X + ' = ' + x0) + ' 이다. 큰 수는 ' + (x0 + 1)] };
  });
  add('Z1', 'pfind', 2, function () {
    var a = pick([1, 2, 3, -1, -2, -3]), p = nz(-3, 3), q = ri(-5, 5), dx = pick([1, 2, -1, -2]), x1 = p + dx, y1 = a * dx * dx + q;
    return { q: '꼭짓점의 좌표가 ' + zpt(p, q) + ' 이고 점 ' + zpt(x1, y1) + ' ' + jo(y1, '을', '를') + ' 지나는 포물선을 그래프로 하는 이차함수의 식을 ' + znb(Yz + ' = ' + zqa + zsq(X + ' ' + M + ' ' + v('p')) + ' + ' + v('q')) + ' 라 할 때, 상수 ' + zqa + ' 의 값은?', a: String(a), p: { p: p, q: q, x1: x1, y1: y1 },
      hint: '꼭짓점의 좌표가 ' + v('p') + ', ' + v('q') + ' 자리에 그대로 들어가. 그다음 지나는 점의 좌표를 넣어 ' + zqa + ' 를 구해.',
      sol: ['꼭짓점의 좌표가 ' + zpt(p, q) + ' 이므로 ' + znb(Yz + ' = ' + zqa + zsq(poly([-p, 1])) + (q ? zpm(q) : '')), '점 ' + zpt(x1, y1) + ' 의 좌표를 넣으면 ' + znb(sg(y1) + ' = ' + zqa + ' × ' + pn(dx) + sup(2) + (q ? zpm(q) : '')), znb(sg(y1) + ' = ' + (dx * dx === 1 ? '' : dx * dx) + zqa + (q ? zpm(q) : ''))].concat(q ? [znb((dx * dx === 1 ? '' : dx * dx) + zqa + ' = ' + sg(y1 - q))] : []).concat(dx * dx !== 1 || !q ? [znb(zqa + ' = ' + sg(a))] : []) };
  });
  add('Z1', 'pxint', 1, function () {
    var r, s;
    do { r = ri(-5, 5); s = ri(-5, 6); } while (r >= s);
    var eq = poly([r * s, -(r + s), 1]);
    return { q: '이차함수 ' + znb(Yz + ' = ' + eq) + ' 의 그래프가 ' + X + '축과 만나는 두 점 사이의 거리는?', a: String(s - r), p: { r: r, s: s },
      hint: X + '축과 만나는 점에서는 ' + Yz + ' = 0 이야. 이차방정식을 풀어서 두 점의 ' + X + '좌표를 구해.',
      sol: [X + '축과 만나는 점에서는 ' + Yz + ' = 0 이다.', znb(eq + ' = 0'), znb((r ? par(poly([-r, 1])) : X) + (s ? par(poly([-s, 1])) : X) + ' = 0'), znb(X + ' = ' + sg(r)) + ' 또는 ' + znb(X + ' = ' + sg(s)), '두 점 사이의 거리: ' + znb(sg(s) + ' ' + M + ' ' + pn(r) + ' = ' + (s - r))] };
  });
  add('Z1', 'irrc', 1, function () {
    var IR = [2, 3, 5, 6, 7, 10].map(function (n) { return ['r', n]; }).concat([['nr', 8], ['nr', 3]]), RA = [['r', 4], ['r', 9], ['nr', 16], ['r', 25], ['d', '0.5'], ['d', '−1.2'], ['f', 1, 3], ['f', 2, 5], ['i', '−2'], ['r', 36]];
    var k = ri(1, 4), L = zshuf(zshuf(IR).slice(0, k).concat(zshuf(RA).slice(0, 5 - k)));
    var show = function (e) { return e[0] === 'r' ? rt(e[1]) : e[0] === 'nr' ? M + rt(e[1]) : e[0] === 'f' ? fr(e[1], e[2]) : e[1]; }, root = function (e) { return Math.round(Math.sqrt(e[1])); };
    var rat = L.filter(function (e) { return (e[0] === 'r' || e[0] === 'nr') && root(e) * root(e) === e[1]; }), irr = L.filter(function (e) { return (e[0] === 'r' || e[0] === 'nr') && root(e) * root(e) !== e[1]; });
    return { q: '다섯 수 ' + znb(L.map(show).join(', ')) + ' 가운데 무리수의 개수는?', a: String(k), p: { L: L },
      hint: '근호 안의 수가 어떤 수의 제곱이면 근호를 쓰지 않고 나타낼 수 있어. 근호를 쓰지 않고는 나타낼 수 없는 수만 세어 봐.',
      sol: ['분수로 나타낼 수 없는 수가 무리수이다. 근호 안의 수가 어떤 유리수의 제곱이 아니면 무리수이다.'].concat(rat.length ? ['근호를 쓰지 않고 나타낼 수 있는 수: ' + rat.map(function (e) { return znb(show(e) + ' = ' + (e[0] === 'nr' ? M : '') + root(e)); }).join(', ') + ' (유리수)'] : []).concat(['근호를 쓰지 않고는 나타낼 수 없는 수: ' + irr.map(function (e) { return znb(show(e)); }).join(', '), '무리수는 ' + k + '개']) };
  });
  // ════════ Z1 중학 수학 보충 3: 기존 주제에 덧붙이는 유형 (도형 · 확률) ════════
  var ZNG = { 5: '오', 6: '육', 7: '칠', 8: '팔', 9: '구', 10: '십', 12: '십이' };
  add('Z1', 'diag', 1, function () {
    var t = ri(0, 1), n = pick([5, 6, 7, 8, 9, 10, 12]), d = n * (n - 3) / 2, N = v('n');
    if (t === 0) return { q: ZNG[n] + '각형의 대각선의 개수는?', a: String(d), p: { t: t, n: n },
      hint: '한 꼭짓점에서 그을 수 있는 대각선은 자기 자신과 이웃한 두 꼭짓점을 뺀 ' + (n - 3) + '개야. 같은 대각선을 두 번 세지 않게 조심해.',
      sol: ['한 꼭짓점에서 자기 자신과 이웃한 두 꼭짓점으로는 대각선을 그을 수 없다. 한 꼭짓점에서 그을 수 있는 대각선의 개수: ' + znb(n + ' ' + M + ' 3 = ' + (n - 3)), '꼭짓점이 ' + n + '개이므로 ' + znb(n + ' × ' + (n - 3) + ' = ' + n * (n - 3)), '대각선 하나를 양 끝의 꼭짓점에서 한 번씩, 모두 두 번 세었으므로 2 로 나눈다.', znb(fr(n * (n - 3), 2) + ' = ' + d)] };
    return { q: '한 꼭짓점에서 그을 수 있는 대각선의 개수가 ' + (n - 3) + ' 인 다각형의 대각선의 개수는?', a: String(d), p: { t: t, n: n },
      hint: N + '각형의 한 꼭짓점에서 그을 수 있는 대각선은 ' + N + ' ' + M + ' 3 개야. 먼저 몇 각형인지 구해.',
      sol: [N + '각형의 한 꼭짓점에서 그을 수 있는 대각선의 개수는 ' + znb(N + ' ' + M + ' 3'), znb(N + ' ' + M + ' 3 = ' + (n - 3)) + ' 이므로 ' + znb(N + ' = ' + n), ZNG[n] + '각형의 대각선의 개수: ' + znb(fr(n + ' × ' + (n - 3), 2) + ' = ' + d)] };
  });
  add('Z1', 'tricond', 1, function () {
    var a, b; do { a = ri(2, 9); b = ri(2, 9); } while (a === b);
    var lo = Math.abs(a - b), hi = a + b, cnt = hi - lo - 1, big = Math.max(a, b), sm = Math.min(a, b);
    return { q: '삼각형의 세 변의 길이가 ' + a + ', ' + b + ', ' + X + ' 일 때, 자연수 ' + X + ' 의 개수는?', a: String(cnt), p: { a: a, b: b },
      hint: '가장 긴 변의 길이는 나머지 두 변의 길이의 합보다 작아야 해. ' + X + ' 가 가장 긴 변일 때와 ' + big + ' ' + jo(big, '이', '가') + ' 가장 긴 변일 때를 모두 봐.',
      sol: ['삼각형에서 가장 긴 변의 길이는 나머지 두 변의 길이의 합보다 작다.', X + ' 가 가장 긴 변이면 ' + znb(X + ' &lt; ' + a + ' + ' + b + ' = ' + hi), big + ' ' + jo(big, '이', '가') + ' 가장 긴 변이면 ' + znb(big + ' &lt; ' + X + ' + ' + sm) + ' 에서 ' + znb(X + ' &gt; ' + lo), znb(lo + ' &lt; ' + X + ' &lt; ' + hi) + ' 인 자연수는 ' + (lo + 1) + ' 부터 ' + (hi - 1) + ' 까지이다.', '개수: ' + znb((hi - 1) + ' ' + M + ' ' + (lo + 1) + ' + 1 = ' + cnt)] };
  });
  add('Z1', 'ocen', 2, function () {
    var t = ri(0, 1), a = 5 * ri(5, 16), y = 5 * ri(4, 14);
    if (t === 0) return { q: '점 ' + zup('O') + ' 가 ' + ztr('ABC') + ' 의 외심이고 ' + zag('A') + ' = ' + a + '° 일 때, ' + zag('BOC') + ' 의 크기를 ' + X + '° 라 하자. ' + X + ' 의 값은? (단, ' + ztr('ABC') + ' 는 예각삼각형이다.)', a: String(2 * a), p: { t: t, a: a },
      hint: '외심에서 세 꼭짓점까지의 거리는 같아. 선분 OA 를 긋고 이등변삼각형 두 개를 찾아 봐.',
      sol: ['외심에서 세 꼭짓점까지의 거리는 같으므로 ' + ztr('OAB') + ', ' + ztr('OCA') + ' 는 이등변삼각형이다.', zag('OAB') + ' = ' + zag('OBA') + ', ' + zag('OAC') + ' = ' + zag('OCA') + ' 이다.', '선분 ' + zup('AO') + ' 의 연장선을 그으면, 삼각형의 한 외각의 크기는 이웃하지 않는 두 내각의 크기의 합과 같으므로 ' + zag('BOC') + ' = 2 × ' + zag('OAB') + ' + 2 × ' + zag('OAC') + ' = 2 × ' + zag('A'), X + ' = 2 × ' + a + ' = ' + 2 * a] };
    return { q: '점 ' + zup('O') + ' 가 ' + ztr('ABC') + ' 의 외심이고 ' + zag('OBC') + ' = ' + y / 5 * 2 + '° 일 때, ' + zag('BOC') + ' 의 크기를 ' + X + '° 라 하자. ' + X + ' 의 값은?', a: String(180 - 2 * (y / 5 * 2)), p: { t: t, y: y / 5 * 2 },
      hint: '외심에서 세 꼭짓점까지의 거리는 같아. ' + ztr('OBC') + ' 가 어떤 삼각형인지 봐.',
      sol: ['외심에서 세 꼭짓점까지의 거리는 같으므로 ' + zup('OB') + ' 와 ' + zup('OC') + ' 의 길이가 같다.', ztr('OBC') + ' 는 이등변삼각형이므로 ' + zag('OCB') + ' = ' + zag('OBC') + ' = ' + y / 5 * 2 + '°', X + ' = 180 ' + M + ' 2 × ' + y / 5 * 2 + ' = ' + (180 - 2 * (y / 5 * 2))] };
  });
  add('Z1', 'icen', 2, function () {
    var t = ri(0, 1), a = 10 * ri(3, 13), S, P, r, T;
    if (t === 0) return { q: '점 ' + zup('I') + ' 가 ' + ztr('ABC') + ' 의 내심이고 ' + zag('A') + ' = ' + a + '° 일 때, ' + zag('BIC') + ' 의 크기를 ' + X + '° 라 하자. ' + X + ' 의 값은?', a: String(90 + a / 2), p: { t: t, a: a },
      hint: '내심은 세 내각의 이등분선이 만나는 점이야. ' + zag('IBC') + ' 와 ' + zag('ICB') + ' 의 크기의 합부터 구해.',
      sol: [zag('B') + ' + ' + zag('C') + ' = 180° ' + M + ' ' + a + '° = ' + (180 - a) + '°', '내심은 내각의 이등분선 위에 있으므로 ' + zag('IBC') + ' + ' + zag('ICB') + ' = ' + znb(fr(180 - a, 2) + '° = ' + (180 - a) / 2 + '°'), ztr('IBC') + ' 에서 ' + X + ' = 180 ' + M + ' ' + (180 - a) / 2 + ' = ' + (90 + a / 2)] };
    T = pick([[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17]]); S = T[0] * T[1] / 2; P = T[0] + T[1] + T[2]; r = 2 * S / P;
    return { q: '세 변의 길이가 ' + T[0] + ', ' + T[1] + ', ' + T[2] + ' 인 직각삼각형의 내접원의 반지름의 길이는?', a: String(r), p: { t: t, T: T },
      hint: '내심에서 세 변까지의 거리가 모두 반지름의 길이야. 내심과 세 꼭짓점을 이어 삼각형을 셋으로 나누고 넓이를 두 가지로 나타내 봐.',
      sol: ['직각을 낀 두 변의 길이가 ' + T[0] + ', ' + T[1] + ' 이므로 넓이는 ' + znb(fr(1, 2) + ' × ' + T[0] + ' × ' + T[1] + ' = ' + S), '내접원의 반지름의 길이를 ' + v('r') + ' 라 하자. 내심과 세 꼭짓점을 이으면 높이가 ' + v('r') + ' 인 삼각형 3개로 나뉜다.', '넓이: ' + znb(fr(1, 2) + ' × ' + v('r') + ' × ' + par(T[0] + ' + ' + T[1] + ' + ' + T[2]) + ' = ' + P / 2 + v('r')), znb(P / 2 + v('r') + ' = ' + S) + ' 이므로 ' + znb(v('r') + ' = ' + r)] };
  });
  add('Z1', 'gcen', 1, function () {
    var t = ri(0, 2), k = ri(2, 9);
    var f = '삼각형의 무게중심은 세 중선의 길이를 각 꼭짓점으로부터 2 : 1 로 나눈다.', st = '점 ' + zup('G') + ' 가 ' + ztr('ABC') + ' 의 무게중심이고 점 ' + zup('D') + ' 가 변 ' + zup('BC') + ' 의 중점이다. ';
    if (t === 0) return { q: st + '중선 ' + zup('AD') + ' 의 길이가 ' + 3 * k + ' 일 때, 선분 ' + zup('AG') + ' 의 길이는?', a: String(2 * k), p: { t: t, k: k },
      hint: '무게중심은 중선을 꼭짓점 쪽에서부터 2 : 1 로 나눠. 전체 3 가운데 2 만큼이야.', sol: [f, '선분 ' + zup('AG') + ' 의 길이는 중선 ' + zup('AD') + ' 의 길이의 ' + fr(2, 3), znb(3 * k + ' × ' + fr(2, 3) + ' = ' + 2 * k)] };
    if (t === 1) return { q: st + '선분 ' + zup('GD') + ' 의 길이가 ' + k + ' 일 때, 중선 ' + zup('AD') + ' 의 길이는?', a: String(3 * k), p: { t: t, k: k },
      hint: '무게중심은 중선을 꼭짓점 쪽에서부터 2 : 1 로 나눠. 선분 GD 는 전체 3 가운데 1 이야.', sol: [f, '선분 ' + zup('GD') + ' 의 길이는 중선 ' + zup('AD') + ' 의 길이의 ' + fr(1, 3), '중선 ' + zup('AD') + ' 의 길이: ' + znb(k + ' × 3 = ' + 3 * k)] };
    return { q: '점 ' + zup('G') + ' 가 ' + ztr('ABC') + ' 의 무게중심이고 ' + ztr('ABC') + ' 의 넓이가 ' + 6 * k + ' 일 때, ' + ztr('GBC') + ' 의 넓이는?', a: String(2 * k), p: { t: t, k: k },
      hint: '무게중심과 세 꼭짓점을 이으면 넓이가 같은 삼각형 3개로 나뉘어.', sol: ['무게중심과 세 꼭짓점을 이어서 생기는 세 삼각형 ' + zup('GAB') + ', ' + zup('GBC') + ', ' + zup('GCA') + ' 의 넓이는 모두 같다.', ztr('GBC') + ' 의 넓이는 ' + ztr('ABC') + ' 의 넓이의 ' + fr(1, 3), znb(6 * k + ' × ' + fr(1, 3) + ' = ' + 2 * k)] };
  });
  add('Z1', 'triar', 2, function () {
    var t = ri(0, 2), a = 4 * ri(1, 3), b = ri(3, 9), m = ri(2, 5), n = ri(2, 5);
    if (t === 0) return { q: ztr('ABC') + ' 에서 ' + zup('AB') + ' = ' + a + ', ' + zup('AC') + ' = ' + b + ', ' + zag('A') + ' = 30° 일 때, ' + ztr('ABC') + ' 의 넓이는?', a: String(a * b / 4), p: { t: t, a: a, b: b },
      hint: 'sin 30° = ' + fr(1, 2) + ' 이야. 넓이는 ' + fr(1, 2) + ' × (두 변의 길이의 곱) × sin (끼인각) 이야.',
      sol: ['두 변의 길이가 ' + v('b') + ', ' + v('c') + ' 이고 그 끼인각 ' + zup('A') + ' 가 예각인 삼각형의 넓이는 ' + znb(fr(1, 2) + v('b') + v('c') + ' sin ' + zup('A')), znb(fr(1, 2) + ' × ' + a + ' × ' + b + ' × sin 30° = ' + fr(1, 2) + ' × ' + a + ' × ' + b + ' × ' + fr(1, 2)), znb('= ' + fr(a * b, 4) + ' = ' + a * b / 4)] };
    if (t === 1) return { q: ztr('ABC') + ' 에서 ' + zup('AB') + ' = ' + 2 * m + rt(2) + ', ' + zup('AC') + ' = ' + n + ', ' + zag('A') + ' = 45° 일 때, ' + ztr('ABC') + ' 의 넓이는?', a: String(m * n), p: { t: t, m: m, n: n },
      hint: 'sin 45° = ' + fr(rt(2), 2) + ' 야. 넓이는 ' + fr(1, 2) + ' × (두 변의 길이의 곱) × sin (끼인각) 이야.',
      sol: ['두 변의 길이가 ' + v('b') + ', ' + v('c') + ' 이고 그 끼인각 ' + zup('A') + ' 가 예각인 삼각형의 넓이는 ' + znb(fr(1, 2) + v('b') + v('c') + ' sin ' + zup('A')), znb(fr(1, 2) + ' × ' + 2 * m + rt(2) + ' × ' + n + ' × ' + fr(rt(2), 2)), znb(rt(2) + ' × ' + rt(2) + ' = 2') + ' 이므로 ' + znb(fr(2 * m + ' × ' + n + ' × 2', 4) + ' = ' + m * n)] };
    return { q: ztr('ABC') + ' 에서 ' + zup('AB') + ' = ' + 4 * m + ', ' + zup('AC') + ' = ' + n + ', ' + zag('A') + ' = 60° 일 때, ' + ztr('ABC') + ' 의 넓이를 ' + v('k') + rt(3) + ' 이라 하자. ' + v('k') + ' 의 값은?', a: String(m * n), p: { t: t, m: m, n: n },
      hint: 'sin 60° = ' + fr(rt(3), 2) + ' 이야. 넓이는 ' + fr(1, 2) + ' × (두 변의 길이의 곱) × sin (끼인각) 이야.',
      sol: ['두 변의 길이가 ' + v('b') + ', ' + v('c') + ' 이고 그 끼인각 ' + zup('A') + ' 가 예각인 삼각형의 넓이는 ' + znb(fr(1, 2) + v('b') + v('c') + ' sin ' + zup('A')), znb(fr(1, 2) + ' × ' + 4 * m + ' × ' + n + ' × ' + fr(rt(3), 2)), znb('= ' + m * n + rt(3)) + ' 이므로 ' + znb(v('k') + ' = ' + m * n)] };
  });
  add('Z1', 'polyh', 1, function () {
    var t = ri(0, 2), n = pick([3, 4, 5, 6, 8]), NM = { 3: '삼', 4: '사', 5: '오', 6: '육', 8: '팔' }, w = ri(0, 2), nm, F, V, E, ask = ['면', '꼭짓점', '모서리'][w], val;
    if (t === 0) { nm = NM[n] + '각기둥'; F = n + 2; V = 2 * n; E = 3 * n; } else if (t === 1) { nm = NM[n] + '각뿔'; F = n + 1; V = n + 1; E = 2 * n; } else { nm = NM[n] + '각뿔대'; F = n + 2; V = 2 * n; E = 3 * n; }
    val = [F, V, E][w];
    var why = t === 0 ? ['밑면이 2개, 옆면이 ' + n + '개이므로 면의 개수는 ' + n + ' + 2 = ' + F, '두 밑면에 꼭짓점이 ' + n + '개씩 있으므로 꼭짓점의 개수는 ' + n + ' × 2 = ' + V, '두 밑면에 모서리가 ' + n + '개씩, 옆면 사이에 ' + n + '개 있으므로 모서리의 개수는 ' + n + ' × 3 = ' + E]
      : t === 1 ? ['밑면이 1개, 옆면이 ' + n + '개이므로 면의 개수는 ' + n + ' + 1 = ' + F, '밑면에 꼭짓점이 ' + n + '개, 뿔의 꼭짓점이 1개이므로 꼭짓점의 개수는 ' + n + ' + 1 = ' + V, '밑면에 모서리가 ' + n + '개, 옆면 사이에 ' + n + '개 있으므로 모서리의 개수는 ' + n + ' × 2 = ' + E]
      : ['밑면이 2개, 옆면이 ' + n + '개이므로 면의 개수는 ' + n + ' + 2 = ' + F, '두 밑면에 꼭짓점이 ' + n + '개씩 있으므로 꼭짓점의 개수는 ' + n + ' × 2 = ' + V, '두 밑면에 모서리가 ' + n + '개씩, 옆면 사이에 ' + n + '개 있으므로 모서리의 개수는 ' + n + ' × 3 = ' + E];
    return { q: nm + '의 ' + ask + '의 개수는?', a: String(val), p: { t: t, n: n, w: w },
      hint: '밑면이 ' + NM[n] + '각형이야. 밑면과 옆면을 따로 세어 봐.', sol: [nm + (t === 2 ? '는 ' + NM[n] + '각뿔을 밑면에 평행한 평면으로 잘라서 만든 입체도형으로, 두 밑면이 ' : '의 밑면은 ') + NM[n] + '각형이다.', why[w]] };
  });
  add('Z1', 'pcomp', 2, function () {
    var t = ri(0, 1), n = ri(2, 4), tot = Math.pow(2, n), r, b, x;
    if (t === 0) return { q: '동전 ' + n + '개를 동시에 던질 때, 적어도 한 개는 앞면이 나올 확률은?', a: qs(Q(tot - 1, tot)), p: { t: t, n: n },
      hint: '「적어도 한 개는 앞면」 이 아닌 경우는 「모두 뒷면」 하나뿐이야. 전체 1 에서 그 확률을 빼.',
      sol: ['일어날 수 있는 모든 경우의 수는 ' + znb(['2 × 2', '2 × 2 × 2', '2 × 2 × 2 × 2'][n - 2] + ' = ' + tot), '모두 뒷면이 나오는 경우는 1가지이므로 그 확률은 ' + fr(1, tot), '(적어도 한 개는 앞면이 나올 확률) = 1 ' + M + ' (모두 뒷면이 나올 확률)', znb('1 ' + M + ' ' + fr(1, tot) + ' = ' + fr(tot - 1, tot))] };
    do { r = ri(2, 5); b = ri(2, 5); } while (r === b);
    x = Q(r, r + b);
    return { q: '주머니에 빨간 공 ' + r + '개와 파란 공 ' + b + '개가 들어 있다. 이 주머니에서 공 1개를 꺼낼 때, 빨간 공이 나오지 않을 확률은?', a: qs(Q(b, r + b)), p: { t: t, r: r, b: b },
      hint: '(어떤 일이 일어나지 않을 확률) = 1 − (그 일이 일어날 확률) 이야.',
      sol: ['빨간 공이 나올 확률은 ' + fr(r, r + b) + (x.d !== r + b ? ' = ' + fq(x) : ''), '(빨간 공이 나오지 않을 확률) = 1 ' + M + ' (빨간 공이 나올 확률)', znb('1 ' + M + ' ' + fq(x) + ' = ' + fq(Q(b, r + b)))] };
  });
  add('Z1', 'pseq', 2, function () {
    var t = ri(0, 1), r, b, N, x;
    do { r = ri(2, 5); b = ri(2, 5); N = r + b; } while (N > 8);
    if (t === 0) { x = Q(r * (r - 1), N * (N - 1));
      return { q: '주머니에 빨간 공 ' + r + '개와 파란 공 ' + b + '개가 들어 있다. 이 주머니에서 공을 1개씩 2번 꺼낼 때, 2개 모두 빨간 공일 확률은? (단, 꺼낸 공은 다시 넣지 않는다.)', a: qs(x), p: { t: t, r: r, b: b },
        hint: '처음에 빨간 공을 꺼내면 주머니에는 공이 ' + (N - 1) + '개, 빨간 공이 ' + (r - 1) + '개 남아. 두 확률을 곱해.',
        sol: ['처음에 빨간 공이 나올 확률은 ' + fr(r, N), '꺼낸 공을 다시 넣지 않으므로 공은 ' + (N - 1) + '개, 빨간 공은 ' + (r - 1) + '개 남는다. 두 번째에 빨간 공이 나올 확률은 ' + fr(r - 1, N - 1), '두 일이 잇달아 일어나므로 곱한다. ' + znb(fr(r, N) + ' × ' + fr(r - 1, N - 1) + ' = ' + fr(r * (r - 1), N * (N - 1)) + (x.d !== N * (N - 1) ? ' = ' + fq(x) : ''))] }; }
    x = Q(r * r, N * N);
    return { q: '주머니에 빨간 공 ' + r + '개와 파란 공 ' + b + '개가 들어 있다. 이 주머니에서 공을 1개씩 2번 꺼낼 때, 2개 모두 빨간 공일 확률은? (단, 꺼낸 공은 다시 넣는다.)', a: qs(x), p: { t: t, r: r, b: b },
      hint: '꺼낸 공을 다시 넣으면 두 번째에도 처음과 똑같은 주머니야. 같은 확률을 두 번 곱해.',
      sol: ['처음에 빨간 공이 나올 확률은 ' + fr(r, N), '꺼낸 공을 다시 넣으므로 두 번째에 빨간 공이 나올 확률도 ' + fr(r, N), '두 일이 잇달아 일어나므로 곱한다. ' + znb(fr(r, N) + ' × ' + fr(r, N) + ' = ' + fr(r * r, N * N) + (x.d !== N * N ? ' = ' + fq(x) : ''))] };
  });
  // ── Z2 공통수학1: 교과 내용 전부(2026-12-30 민우 "공통수학1, 2는 모든 교과 내용이 들어가 있어야해.") ──
  var zI = v('i');
  function zcx(a, b) { if (!b) return sg(a); var im = (Math.abs(b) === 1 ? '' : Math.abs(b)) + zI; return a ? sg(a) + (b < 0 ? ' ' + M + ' ' : ' + ') + im : (b < 0 ? M : '') + im; }   // 복소수 a + bi
  function znb(t) { return '<span class="nbu">' + t + '</span>'; }   // 줄 끝에서 갈라지지 않게 묶는다
  function zmt(m) { return '<span class="mtx">' + m.map(function (r) { return '<span class="mr">' + r.map(function (e) { return '<span class="mc">' + (typeof e === 'number' ? sg(e) : e) + '</span>'; }).join('') + '</span>'; }).join('') + '</span>'; }
  function zsys(a, b) { return '<span class="sysq"><span class="sb">{</span><span class="sr"><span>' + a + '</span><span>' + b + '</span></span></span>'; }
  function zmmul(A, B) { return [0, 1].map(function (i) { return [0, 1].map(function (j) { return A[i][0] * B[0][j] + A[i][1] * B[1][j]; }); }); }
  function zsum(m) { return m[0][0] + m[0][1] + m[1][0] + m[1][1]; }
  var zX2 = X + sup(2), zX3 = X + sup(3), zY2 = v('y') + sup(2);
  add('Z2', 'padd', 1, function () {
    var A = [nz(-5, 5), nz(-5, 5), ri(1, 4)], B = [nz(-5, 5), nz(-5, 5), ri(1, 3)], t = ri(0, 3), k = t === 3 ? 2 : 1, s = t === 0 ? 1 : -1, C = [0, 1, 2].map(function (i) { return k * A[i] + s * B[i]; }), d = [1, 1, 0, 2][t], AV = v('A'), BV = v('B');
    var ex = (k === 2 ? '2' : '') + AV + (s > 0 ? ' + ' : ' ' + M + ' ') + BV, nm = [' 의 상수항', X + ' 의 계수', zX2 + ' 의 계수'][d];
    return { q: '두 다항식 ' + AV + ' = ' + poly(A) + ', ' + BV + ' = ' + poly(B) + ' 에 대하여 ' + ex + ' 를 계산한 식에서 ' + (d ? nm + '는?' : '상수항은?'), a: String(C[d]), p: { A: A, B: B, t: t },
      hint: '같은 차수의 항끼리만 계산해. ' + (s < 0 ? '빼는 식은 모든 항의 부호가 바뀌어.' : '계수끼리 더하면 돼.'),
      sol: ['동류항끼리 계산한다.' + (s < 0 ? ' 빼는 식은 모든 항의 부호를 바꾼다.' : ''), (d ? [X, zX2][d - 1] + ' 항' : '상수항') + '만 모으면 ' + (k === 2 ? '2 × ' + pn(A[d]) : sg(A[d])) + (s > 0 ? ' + ' : ' ' + M + ' ') + pn(B[d]) + ' = ' + sg(C[d])] };
  });
  add('Z2', 'pmul', 1, function () {
    var t = ri(0, 3), a = nz(-4, 4), b = nz(-4, 4), c = nz(-5, 5), val, q, hint, sol;
    if (t < 2) {
      q = lf(-a) + par(poly([c, b, 1])); val = t ? c + a * b : a + b;
      hint = (t ? X : zX2) + ' 항이 나오는 곱만 골라서 더해. 다 전개하지 않아도 돼.';
      sol = t ? [X + ' 항이 나오는 곱은 ' + X + ' × ' + pn(c) + ' 와 ' + pn(a) + ' × ' + pn(b) + X + ' 이다.', sg(c) + X + ' ' + (a * b < 0 ? M + ' ' + Math.abs(a * b) : '+ ' + a * b) + X + ' = ' + sg(val) + X + ' 이므로 ' + X + ' 의 계수는 ' + sg(val)]
        : [zX2 + ' 항이 나오는 곱은 ' + X + ' × ' + pn(b) + X + ' 와 ' + pn(a) + ' × ' + zX2 + ' 이다.', sg(b) + zX2 + ' ' + (a < 0 ? M + ' ' + Math.abs(a) : '+ ' + a) + zX2 + ' = ' + sg(val) + zX2 + ' 이므로 ' + zX2 + ' 의 계수는 ' + sg(val)];
    } else {
      a = nz(-3, 3); q = lf(-a) + sup(3); val = t === 2 ? 3 * a : 3 * a * a;
      hint = par(v('a') + ' + ' + v('b')) + sup(3) + ' = ' + v('a') + sup(3) + ' + 3' + v('a') + sup(2) + v('b') + ' + 3' + v('a') + v('b') + sup(2) + ' + ' + v('b') + sup(3) + ' 을 써.';
      sol = ['곱셈 공식 ' + par(v('a') + ' + ' + v('b')) + sup(3) + ' = ' + v('a') + sup(3) + ' + 3' + v('a') + sup(2) + v('b') + ' + 3' + v('a') + v('b') + sup(2) + ' + ' + v('b') + sup(3) + ' 에 ' + v('a') + ' = ' + X + ', ' + v('b') + ' = ' + sg(a) + ' 를 넣는다.', q + ' = ' + poly([a * a * a, 3 * a * a, 3 * a, 1]), (t === 2 ? zX2 : X) + ' 의 계수는 ' + sg(val)];
    }
    return { q: q + ' 를 전개한 식에서 ' + (t === 0 || t === 2 ? zX2 : X) + ' 의 계수는?', a: String(val), p: { t: t, a: a, b: b, c: c }, hint: hint, sol: sol };
  });
  add('Z2', 'pdiv', 2, function () {
    var k = pick([1, -1, 2, -2, 3]), p = nz(-4, 4), q = nz(-5, 5), r = ri(-6, 6), t = ri(0, 2), c = [r - k * q, q - k * p, p - k, 1], val = [q, p, r][t], QV = v('Q');
    return { q: '다항식 ' + poly(c) + jo(c[0], '을', '를') + ' ' + poly([-k, 1]) + ro(k) + ' 나누었을 때의 ' + ['몫의 상수항은?', '몫의 ' + X + ' 의 계수는?', '나머지는?'][t], a: String(val), p: { k: k, p: p, q: q, r: r, t: t },
      hint: '조립제법을 써. 계수 ' + [1, c[2], c[1], c[0]].map(sg).join(', ') + ' 를 적고 ' + sg(k) + jo(k, '을', '를') + ' 곱해서 더하기를 되풀이해.',
      sol: ['조립제법: 계수 ' + [1, c[2], c[1], c[0]].map(sg).join(', ') + ' 를 차례로 적고, ' + poly([-k, 1]) + ' = 0 이 되는 ' + sg(k) + jo(k, '을', '를') + ' 곱해서 더한다.', '1 을 내려 쓴다. ' + sg(c[2]) + ' + ' + pn(k) + ' × 1 = ' + sg(p) + ',  ' + sg(c[1]) + ' + ' + pn(k) + ' × ' + pn(p) + ' = ' + sg(q) + ',  ' + sg(c[0]) + ' + ' + pn(k) + ' × ' + pn(q) + ' = ' + sg(r), '몫은 ' + poly([q, p, 1]) + ', 나머지는 ' + sg(r) + ' 이다.'] };
  });
  add('Z2', 'iden', 1, function () {
    var t = ri(0, 2), AV = v('a'), BV = v('b'), m, n, w, val, q, hint, sol;
    if (t === 0) {
      m = nz(-5, 5); n = nz(-5, 5); w = ri(0, 1); val = w ? m * n : -(m + n);
      q = '등식 ' + zX2 + ' + ' + AV + X + ' + ' + BV + ' = ' + lf(m) + lf(n) + ' 이 ' + X + ' 에 대한 항등식일 때, 상수 ' + (w ? BV : AV) + ' 의 값은?';
      hint = '우변을 전개해서 양변의 계수를 견줘.';
      sol = ['우변을 전개하면 ' + poly([m * n, -(m + n), 1]) + ' 이다.', '항등식이므로 양변에서 차수가 같은 항의 계수가 같다. ' + AV + ' = ' + sg(-(m + n)) + ',  ' + BV + ' = ' + sg(m * n)];
    } else if (t === 1) {
      m = nz(-4, 4); n = nz(-5, 5); w = ri(0, 1); val = w ? 1 + m + n : m + 2;
      q = '등식 ' + poly([n, m, 1]) + ' = ' + par(X + ' ' + M + ' 1') + sup(2) + ' + ' + AV + par(X + ' ' + M + ' 1') + ' + ' + BV + ' 가 ' + X + ' 에 대한 항등식일 때, 상수 ' + (w ? BV : AV) + ' 의 값은?';
      hint = X + ' = 1 을 넣으면 ' + BV + ' 만 남아. 그다음 ' + X + ' = 0 을 넣어.';
      sol = [X + ' = 1 을 넣으면 ' + psub([n, m, 1], 1) + ' = ' + BV + ' 이므로 ' + BV + ' = ' + sg(1 + m + n), X + ' = 0 을 넣으면 ' + sg(n) + ' = 1 ' + M + ' ' + AV + ' + ' + BV + ' 이므로 ' + AV + ' = 1 + ' + pn(1 + m + n) + ' ' + M + ' ' + pn(n) + ' = ' + sg(m + 2)];
    } else {
      do { m = nz(-4, 5); n = nz(-4, 5); } while (m + n === 0 || m === n); w = ri(0, 1); val = w ? n : m;
      q = '등식 ' + AV + par(X + ' + 1') + ' + ' + BV + par(X + ' ' + M + ' 1') + ' = ' + poly([m - n, m + n]) + ' 이 ' + X + ' 에 대한 항등식일 때, 상수 ' + (w ? BV : AV) + ' 의 값은?';
      hint = X + ' = 1 을 넣으면 ' + BV + ' 가 사라지고, ' + X + ' = ' + M + '1 을 넣으면 ' + AV + ' 가 사라져.';
      sol = [X + ' = 1 을 넣으면 2' + AV + ' = ' + sg(2 * m) + ' 이므로 ' + AV + ' = ' + sg(m), X + ' = ' + M + '1 을 넣으면 ' + M + '2' + BV + ' = ' + sg(-2 * n) + ' 이므로 ' + BV + ' = ' + sg(n)];
    }
    return { q: q, a: String(val), p: { t: t, m: m, n: n, w: w }, hint: hint, sol: sol };
  });
  add('Z2', 'fcub', 1, function () {
    var k = ri(1, 4), s = R() < .5 ? 1 : -1, w = ri(0, 2), AV = v('p'), BV = v('q'), CV = v('r'), val = [s * k, -s * k, k * k][w];
    return { q: '다항식 ' + zX3 + (s > 0 ? ' + ' : ' ' + M + ' ') + k * k * k + jo(k * k * k, '을', '를') + ' 인수분해하면 ' + par(X + ' + ' + AV) + par(zX2 + ' + ' + BV + X + ' + ' + CV) + ' 이다. 상수 ' + [AV, BV, CV][w] + ' 의 값은?', a: String(val), p: { k: k, s: s, w: w },
      hint: k * k * k + ' = ' + k + sup(3) + ' 이야. ' + v('a') + sup(3) + (s > 0 ? ' + ' : ' ' + M + ' ') + v('b') + sup(3) + ' 을 인수분해하는 공식을 써.',
      sol: [v('a') + sup(3) + (s > 0 ? ' + ' : ' ' + M + ' ') + v('b') + sup(3) + ' = ' + par(v('a') + (s > 0 ? ' + ' : ' ' + M + ' ') + v('b')) + par(v('a') + sup(2) + (s > 0 ? ' ' + M + ' ' : ' + ') + v('a') + v('b') + ' + ' + v('b') + sup(2)), zX3 + (s > 0 ? ' + ' : ' ' + M + ' ') + k + sup(3) + ' = ' + par(poly([s * k, 1])) + par(poly([k * k, -s * k, 1])), AV + ' = ' + sg(s * k) + ',  ' + BV + ' = ' + sg(-s * k) + ',  ' + CV + ' = ' + k * k] };
  });
  add('Z2', 'fthr', 2, function () {
    var r1 = pick([1, -1, 2, -2]), r2, r3, w = ri(0, 1), AV = v('a'), BV = v('b'), F = v('f');
    do { r2 = nz(-4, 4); r3 = nz(-4, 4); } while (r2 === r1 || r3 === r1 || r2 > r3);
    var c = [-r1 * r2 * r3, r1 * r2 + r2 * r3 + r3 * r1, -(r1 + r2 + r3), 1], val = w ? r2 * r3 : -(r2 + r3), qd = [r2 * r3, -(r2 + r3), 1];
    return { q: '다항식 ' + poly(c) + jo(c[0], '을', '를') + ' 인수분해하면 ' + lf(r1) + par(X + ' + ' + AV) + par(X + ' + ' + BV) + ' 이다. 상수 ' + AV + ', ' + BV + ' 에 대하여 ' + (w ? AV + BV : AV + ' + ' + BV) + ' 의 값은?', a: String(val), p: { r: [r1, r2, r3], w: w },
      hint: '주어진 식을 ' + poly([-r1, 1]) + ro(r1) + ' 나눠. 조립제법이 빨라. 나온 몫이 ' + par(X + ' + ' + AV) + par(X + ' + ' + BV) + ' 야.',
      sol: [F + par(X) + ' = ' + poly(c) + ' 라 하면 ' + F + par(sg(r1)) + ' = 0 이므로 ' + poly([-r1, 1]) + ' 이 인수다(인수정리).', '조립제법으로 ' + poly([-r1, 1]) + ro(r1) + ' 나눈 몫은 ' + poly(qd) + ' 이다.', poly(qd) + ' = ' + lf(r2) + lf(r3) + ' 이므로 ' + (w ? AV + BV + ' = ' + pn(-r2) + ' × ' + pn(-r3) : AV + ' + ' + BV + ' = ' + pn(-r2) + ' + ' + pn(-r3)) + ' = ' + sg(val)] };
  });
  add('Z2', 'cxop', 1, function () {
    var t = ri(0, 3), a = nz(-4, 4), b = nz(-4, 4), c = nz(-4, 4), d = nz(-4, 4), re, im, q, val, hint, sol, I2 = zI + sup(2);
    if (t === 0) { re = a - c; im = b - d; val = im; q = '복소수 ' + par(zcx(a, b)) + ' ' + M + ' ' + par(zcx(c, d)) + ' 의 허수부분은?'; hint = '실수부분끼리, 허수부분끼리 빼.'; sol = ['실수부분끼리, 허수부분끼리 계산한다.', par(sg(a) + ' ' + M + ' ' + pn(c)) + ' + ' + par(sg(b) + ' ' + M + ' ' + pn(d)) + zI + ' = ' + zcx(re, im), '허수부분은 ' + sg(im)]; }
    else if (t < 3) { re = a * c - b * d; im = a * d + b * c; val = t === 1 ? re : im; q = '복소수 ' + par(zcx(a, b)) + par(zcx(c, d)) + ' 의 ' + (t === 1 ? '실수부분' : '허수부분') + '은?'; hint = zI + ' 를 문자처럼 보고 전개해. ' + I2 + ' 이 나오면 ' + M + '1 로 바꿔.'; sol = ['전개한다. ' + sg(a * c) + (a * d < 0 ? ' ' + M + ' ' : ' + ') + Math.abs(a * d) + zI + (b * c < 0 ? ' ' + M + ' ' : ' + ') + Math.abs(b * c) + zI + (b * d < 0 ? ' ' + M + ' ' : ' + ') + Math.abs(b * d) + I2, I2 + ' = ' + M + '1 이므로 ' + sg(b * d) + I2 + ' = ' + sg(-b * d) + ' 이다. 정리하면 ' + zcx(re, im), (t === 1 ? '실수부분은 ' + sg(re) : '허수부분은 ' + sg(im))]; }
    else { a = nz(-5, 5); b = nz(-5, 5); val = a * a + b * b; q = par(zcx(a, b)) + par(zcx(a, -b)) + ' 의 값은?'; hint = '켤레복소수끼리의 곱이야. ' + par(v('a') + ' + ' + v('b') + zI) + par(v('a') + ' ' + M + ' ' + v('b') + zI) + ' = ' + v('a') + sup(2) + ' + ' + v('b') + sup(2); sol = ['켤레복소수의 곱: ' + par(v('a') + ' + ' + v('b') + zI) + par(v('a') + ' ' + M + ' ' + v('b') + zI) + ' = ' + v('a') + sup(2) + ' ' + M + ' ' + v('b') + sup(2) + I2 + ' = ' + v('a') + sup(2) + ' + ' + v('b') + sup(2), pn(a) + sup(2) + ' + ' + pn(Math.abs(b)) + sup(2) + ' = ' + val]; }
    return { q: q, a: String(val), p: { t: t, a: a, b: b, c: c, d: d }, hint: hint, sol: sol };
  });
  add('Z2', 'cxeq', 1, function () {
    var t = ri(0, 1), x = nz(-5, 5), y = nz(-5, 5), Y = v('y'), p, q2, q, val, hint, sol, w = ri(0, 1);
    if (t === 0) { do { p = nz(-4, 4); } while (x + p === 0); do { q2 = nz(-4, 4); } while (y + q2 === 0); val = w ? x * y : x + y;
      q = '등식 ' + par(poly([p, 1])) + ' + ' + par(poly([q2, 1], Y)) + zI + ' = ' + zcx(x + p, y + q2) + ' 를 만족시키는 실수 ' + X + ', ' + Y + ' 에 대하여 ' + (w ? X + Y : X + ' + ' + Y) + ' 의 값은?';
      hint = '실수부분끼리, 허수부분끼리 같다고 놓아.';
      sol = ['두 복소수가 서로 같으면 실수부분끼리, 허수부분끼리 같다.', poly([p, 1]) + ' = ' + sg(x + p) + ',  ' + poly([q2, 1], Y) + ' = ' + sg(y + q2), X + ' = ' + sg(x) + ',  ' + Y + ' = ' + sg(y) + ' 이므로 ' + (w ? X + Y : X + ' + ' + Y) + ' = ' + sg(val)]; }
    else { if (x === y) y = -y; val = w ? y : x;
      q = '등식 ' + par(X + ' + ' + Y) + ' + ' + par(X + ' ' + M + ' ' + Y) + zI + ' = ' + zcx(x + y, x - y) + ' 를 만족시키는 실수 ' + X + ', ' + Y + ' 에 대하여 ' + (w ? Y : X) + ' 의 값은?';
      hint = '실수부분끼리, 허수부분끼리 같다고 놓으면 연립방정식이 돼.';
      sol = ['실수부분끼리, 허수부분끼리 같다. ' + X + ' + ' + Y + ' = ' + sg(x + y) + ',  ' + X + ' ' + M + ' ' + Y + ' = ' + sg(x - y), '두 식을 더하면 2' + X + ' = ' + sg(2 * x) + ' 이므로 ' + X + ' = ' + sg(x) + ', ' + Y + ' = ' + sg(y)]; }
    return { q: q, a: String(val), p: { t: t, x: x, y: y, w: w }, hint: hint, sol: sol };
  });
  add('Z2', 'cxpow', 1, function () {
    var t = R() < .7 ? 0 : 1, n, val, q, hint, sol;
    if (t === 0) { n = 2 * ri(3, 15); val = n % 4 ? -1 : 1; q = zI + sup(n) + ' 의 값은?'; hint = zI + sup(4) + ' = 1 이야. 지수를 4 로 나눈 나머지만 보면 돼.';
      sol = [zI + sup(2) + ' = ' + M + '1,  ' + zI + sup(4) + ' = 1 이다.', n + ' = 4 × ' + Math.floor(n / 4) + (n % 4 ? ' + 2' : '') + ' 이므로 ' + zI + sup(n) + ' = ' + par(zI + sup(4)) + sup(Math.floor(n / 4)) + (n % 4 ? ' × ' + zI + sup(2) : '') + ' = ' + sg(val)]; }
    else { var s = R() < .5 ? 1 : -1, e = pick([4, 8]), bs = par('1 ' + (s > 0 ? '+' : M) + ' ' + zI), tw = (s > 0 ? '' : M) + '2' + zI; val = e === 4 ? -4 : 16; n = e * s;
      q = bs + sup(e) + ' 의 값은?'; hint = '먼저 ' + bs + sup(2) + ' 을 계산해. 그 결과를 다시 제곱하면 돼.';
      sol = [bs + sup(2) + ' = 1 ' + (s > 0 ? '+' : M) + ' 2' + zI + ' + ' + zI + sup(2) + ' = ' + tw, bs + sup(4) + ' = ' + par(tw) + sup(2) + ' = 4' + zI + sup(2) + ' = ' + M + '4'].concat(e === 8 ? [bs + sup(8) + ' = ' + par(M + '4') + sup(2) + ' = 16'] : []); }
    return { q: q, a: String(val), p: { t: t, n: n }, hint: hint, sol: sol };
  });
  add('Z2', 'qline', 2, function () {
    var e = nz(-3, 3), m = nz(-3, 3), b = m + 2 * e, c = nz(-4, 6), t = ri(0, 1), K = v('k'), k0 = c - e * e, val = t ? k0 + 1 : k0, D = v('D');
    return { q: '이차함수 ' + Yz + ' = ' + poly([c, b, 1]) + ' 의 그래프와 직선 ' + Yz + ' = ' + (m === 1 ? '' : m === -1 ? M : sg(m)) + X + ' + ' + K + (t ? ' 가 서로 다른 두 점에서 만나도록 하는 정수 ' + K + ' 의 최솟값은?' : ' 가 접할 때, 상수 ' + K + ' 의 값은?'), a: String(val), p: { e: e, m: m, c: c, t: t },
      hint: '두 식을 같다고 놓고 한쪽으로 모아. 그 이차방정식의 판별식이 ' + (t ? '0 보다 커야 해.' : '0 이어야 해.'),
      sol: ['두 식을 같다고 놓고 정리하면 ' + zX2 + (2 * e < 0 ? ' ' + M + ' ' + (-2 * e) : ' + ' + 2 * e) + X + ' + ' + par(sg(c) + ' ' + M + ' ' + K) + ' = 0', D + ' = ' + pn(2 * e) + sup(2) + ' ' + M + ' 4' + par(sg(c) + ' ' + M + ' ' + K) + ' = ' + (4 * e * e - 4 * c === 0 ? '' : sg(4 * e * e - 4 * c) + ' + ') + '4' + K, t ? '서로 다른 두 점에서 만나면 ' + D + ' &gt; 0 이므로 ' + K + ' &gt; ' + sg(k0) + ' 이다. 가장 작은 정수는 ' + sg(val) : '접하면 ' + D + ' = 0 이므로 ' + K + ' = ' + sg(k0)] };
  });
  add('Z2', 'qmax', 2, function () {
    var s = R() < .65 ? 1 : -1, h = nz(-2, 3), k = ri(-3, 5), inside = R() < .65, p, q2, t = ri(0, 1), F = v('f');
    if (inside) { p = h - ri(1, 2); q2 = h + ri(1, 3); if (h - p === q2 - h) q2 += 1; } else if (R() < .5) { p = h + ri(1, 2); q2 = p + ri(1, 2); } else { q2 = h - ri(1, 2); p = q2 - ri(1, 2); }
    var c = [s * h * h + k, -2 * s * h, s], f = function (x) { return s * (x - h) * (x - h) + k; }, vs = [f(p), f(q2)].concat(inside ? [k] : []), mx = Math.max.apply(null, vs), mn = Math.min.apply(null, vs), val = t ? mn : mx;
    return { q: sg(p) + ' ≤ ' + X + ' ≤ ' + sg(q2) + ' 에서 이차함수 ' + Yz + ' = ' + poly(c) + ' 의 ' + (t ? '최솟값' : '최댓값') + '은?', a: String(val), p: { s: s, h: h, k: k, p: p, q: q2, t: t },
      hint: '완전제곱 꼴로 고쳐서 꼭짓점을 찾아. 꼭짓점의 ' + X + ' 좌표가 범위 안에 있는지부터 봐.',
      sol: [Yz + ' = ' + (s < 0 ? M : '') + zsq(poly([-h, 1])) + (k ? pm(k) : '') + ' 이므로 꼭짓점은 ' + zpt(h, k) + ' 이고 ' + (s > 0 ? '아래로' : '위로') + ' 볼록하다.', '꼭짓점의 ' + X + ' 좌표 ' + sg(h) + jo(h, '은', '는') + ' 범위 ' + sg(p) + ' ≤ ' + X + ' ≤ ' + sg(q2) + (inside ? ' 안에 있다.' : ' 밖에 있다. 양 끝 값만 견준다.'), F + par(sg(p)) + ' = ' + sg(f(p)) + ',  ' + F + par(sg(q2)) + ' = ' + sg(f(q2)) + (inside ? ',  꼭짓점에서 ' + sg(k) : ''), '가장 ' + (t ? '작은' : '큰') + ' 값은 ' + sg(val)] };
  });
  add('Z2', 'cubic', 2, function () {
    var t = ri(0, 2), r1, r2, r3, c, val, q, hint, sol, F = v('f'), w = ri(0, 1);
    if (t === 0) { r1 = pick([1, -1]); do { r2 = nz(-4, 4); r3 = nz(-4, 4); } while (r2 === r1 || r3 === r1 || r2 >= r3);
      c = [-r1 * r2 * r3, r1 * r2 + r2 * r3 + r3 * r1, -(r1 + r2 + r3), 1]; val = w ? Math.min(r1, r2, r3) : Math.max(r1, r2, r3);
      q = '삼차방정식 ' + poly(c) + ' = 0 의 세 근 중 가장 ' + (w ? '작은' : '큰') + ' 근은?'; hint = X + ' = ' + sg(r1) + jo(r1, '을', '를') + ' 넣으면 0 이 돼. ' + poly([-r1, 1]) + ro(r1) + ' 나눠서 인수분해해.';
      sol = [F + par(X) + ' = ' + poly(c) + ' 라 하면 ' + F + par(sg(r1)) + ' = 0 이므로 ' + poly([-r1, 1]) + ' 이 인수다.', '조립제법으로 나누면 ' + F + par(X) + ' = ' + lf(r1) + par(poly([r2 * r3, -(r2 + r3), 1])) + ' = ' + lf(r1) + lf(r2) + lf(r3), '세 근은 ' + [r1, r2, r3].sort(function (a, b) { return a - b; }).map(sg).join(', ') + ' 이다. 가장 ' + (w ? '작은' : '큰') + ' 근은 ' + sg(val)]; }
    else if (t === 1) { r1 = nz(-3, 3); var pq = pick([[0, 1], [1, 1], [2, 2], [-2, 2], [0, 4], [-1, 1]]), p = pq[0], q0 = pq[1];
      c = [-r1 * q0, q0 - r1 * p, p - r1, 1]; val = r1;
      q = '삼차방정식 ' + poly(c) + ' = 0 의 실근은?'; hint = X + ' = ' + sg(r1) + jo(r1, '을', '를') + ' 넣으면 0 이 돼. 나눈 몫이 이차식인데 그 판별식을 봐.';
      sol = [F + par(X) + ' = ' + poly(c) + ' 라 하면 ' + F + par(sg(r1)) + ' = 0 이므로 ' + poly([-r1, 1]) + ' 이 인수다.', F + par(X) + ' = ' + lf(r1) + par(poly([q0, p, 1])), poly([q0, p, 1]) + ' = 0 의 판별식은 ' + sg(p * p - 4 * q0) + ' 로 음수이므로 이 식에서는 허근만 나온다. 실근은 ' + X + ' = ' + sg(r1) + ' 하나다.']; }
    else { r1 = ri(1, 2); r2 = ri(r1 + 1, 4); c = [r1 * r1 * r2 * r2, 0, -(r1 * r1 + r2 * r2), 0, 1]; val = w ? r1 + r2 : r2; var TV = v('t');
      q = '사차방정식 ' + poly(c) + ' = 0 의 ' + (w ? '양수인 근의 합은?' : '근 중 가장 큰 것은?'); hint = zX2 + ' 을 한 문자 ' + TV + ' 로 놓으면 이차방정식이 돼.';
      sol = [zX2 + ' = ' + TV + ' 로 놓으면 ' + poly([r1 * r1 * r2 * r2, -(r1 * r1 + r2 * r2), 1], TV) + ' = 0,  ' + lf(r1 * r1, TV) + lf(r2 * r2, TV) + ' = 0', zX2 + ' = ' + r1 * r1 + ' 또는 ' + zX2 + ' = ' + r2 * r2 + ' 이므로 ' + X + ' = ±' + r1 + ' 또는 ' + X + ' = ±' + r2, w ? '양수인 근은 ' + r1 + ', ' + r2 + ' 이고 합은 ' + val : '가장 큰 근은 ' + val]; }
    return { q: q, a: String(val), p: { t: t, r: [r1, r2, r3], w: w }, hint: hint, sol: sol };
  });
  add('Z2', 'sysq', 2, function () {
    var t = ri(0, 1), Y = v('y'), x1, x2, k, c, val, q, hint, sol, AL = v('α'), BE = v('β');
    if (t === 0) { x1 = ri(1, 4); do { x2 = -ri(1, 4); } while (x2 === -x1); k = -(x1 + x2); c = x1 * x1 + x2 * x2; val = 2 * x1 + k;
      q = '연립방정식 ' + zsys(Y + ' = ' + poly([k, 1]), zX2 + ' + ' + zY2 + ' = ' + c) + ' 의 해 가운데 ' + X + ' &gt; 0 인 것을 ' + X + ' = ' + AL + ', ' + Y + ' = ' + BE + ' 라 할 때, ' + AL + ' + ' + BE + ' 의 값은?';
      hint = '일차식을 이차식의 ' + Y + ' 자리에 넣어. ' + X + ' 에 대한 이차방정식이 돼.';
      sol = [Y + ' = ' + poly([k, 1]) + jo(k, '을', '를') + ' 대입하면 ' + zX2 + ' + ' + zsq(poly([k, 1])) + ' = ' + c, '정리하면 ' + poly([x1 * x2, -(x1 + x2), 1]) + ' = 0,  ' + lf(x1) + lf(x2) + ' = 0', X + ' &gt; 0 이므로 ' + X + ' = ' + x1 + ', ' + Y + ' = ' + sg(x1 + k) + ' 이다. ' + AL + ' + ' + BE + ' = ' + sg(val)]; }
    else { x1 = nz(-5, 5); do { x2 = nz(-5, 6); } while (x2 <= x1); val = x2;
      q = '연립방정식 ' + zsys(X + ' + ' + Y + ' = ' + sg(x1 + x2), X + Y + ' = ' + sg(x1 * x2)) + ' 의 해 가운데 ' + X + ' &lt; ' + Y + ' 인 것에서 ' + Y + ' 의 값은?';
      hint = Y + ' = ' + sg(x1 + x2) + ' ' + M + ' ' + X + ' 를 둘째 식에 넣어.';
      sol = [Y + ' = ' + sg(x1 + x2) + ' ' + M + ' ' + X + ' 를 ' + X + Y + ' = ' + sg(x1 * x2) + ' 에 대입하면 ' + X + par(sg(x1 + x2) + ' ' + M + ' ' + X) + ' = ' + sg(x1 * x2), '정리하면 ' + poly([x1 * x2, -(x1 + x2), 1]) + ' = 0,  ' + lf(x1) + lf(x2) + ' = 0', X + ' = ' + sg(x1) + ' 이면 ' + Y + ' = ' + sg(x2) + ', ' + X + ' = ' + sg(x2) + ' 이면 ' + Y + ' = ' + sg(x1) + ' 이다. ' + X + ' &lt; ' + Y + ' 인 것은 ' + X + ' = ' + sg(x1) + ', ' + Y + ' = ' + sg(x2)]; }
    return { q: q, a: String(val), p: { t: t, x1: x1, x2: x2 }, hint: hint, sol: sol };
  });
  add('Z2', 'lsys', 1, function () {
    var lo = ri(-4, 3), hi = lo + ri(2, 6), m = ri(2, 4), c = nz(-5, 5), n = pick([1, 2, -1, -2]), e = nz(-5, 5), w = ri(0, 1), val = w ? hi - lo : lo + hi, AV = v('a'), BV = v('b');
    var i1 = poly([c, m]) + ' &gt; ' + sg(m * lo + c), i2 = poly([e, n]) + (n > 0 ? ' ≤ ' : ' ≥ ') + sg(n * hi + e);
    return { q: '연립부등식 ' + zsys(i1, i2) + (w ? ' 을 만족시키는 정수 ' + X + ' 의 개수는?' : ' 의 해가 ' + AV + ' &lt; ' + X + ' ≤ ' + BV + ' 일 때, ' + AV + ' + ' + BV + ' 의 값은?'), a: String(val), p: { lo: lo, hi: hi, m: m, n: n, w: w },
      hint: '부등식을 하나씩 풀어서 수직선에 그려. 겹치는 부분이 답이야.' + (n < 0 ? ' 음수로 나누면 부등호 방향이 바뀌어.' : ''),
      sol: ['첫째 부등식: ' + m + X + ' &gt; ' + sg(m * lo) + ' 이므로 ' + X + ' &gt; ' + sg(lo), '둘째 부등식: ' + (n === 1 ? '' : n === -1 ? M : sg(n)) + X + (n > 0 ? ' ≤ ' : ' ≥ ') + sg(n * hi) + ' 이므로 ' + X + ' ≤ ' + sg(hi) + (n < 0 ? ' (음수로 나누어 부등호 방향이 바뀐다)' : ''), '겹치는 부분은 ' + sg(lo) + ' &lt; ' + X + ' ≤ ' + sg(hi) + (w ? ' 이고 정수는 ' + dotted(upto(lo + 1, hi, sg), ', ', 3) + ' 로 모두 ' + val + '개' : ' 이므로 ' + AV + ' + ' + BV + ' = ' + sg(val))] };
  });
  add('Z2', 'lsysn', 1, function () {
    var a = pick([2, 3, -2]), b = nz(-4, 4), L = ri(-3, 2), U = L + ri(2, 5), val = U - L, l = a > 0 ? a * L + b : a * U + b, r = a > 0 ? a * U + b : a * L + b;
    return { q: '부등식 ' + sg(l) + (a > 0 ? ' &lt; ' : ' ≤ ') + poly([b, a]) + (a > 0 ? ' ≤ ' : ' &lt; ') + sg(r) + ' 을 만족시키는 정수 ' + X + ' 의 개수는?', a: String(val), p: { a: a, b: b, L: L, U: U },
      hint: '세 변에 같은 계산을 한꺼번에 해. 먼저 ' + sg(b) + jo(b, '을', '를') + ' 없애고, 그다음 ' + sg(a) + ro(a) + ' 나눠.' + (a < 0 ? ' 음수로 나누면 부등호 방향이 모두 바뀌어.' : ''),
      sol: ['세 변에서 ' + (b > 0 ? b + jo(b, '을', '를') + ' 뺀다. ' : -b + jo(b, '을', '를') + ' 더한다. ') + sg(l - b) + (a > 0 ? ' &lt; ' : ' ≤ ') + sg(a) + X + (a > 0 ? ' ≤ ' : ' &lt; ') + sg(r - b), '세 변을 ' + sg(a) + ro(a) + ' 나눈다.' + (a < 0 ? ' 음수로 나누므로 부등호 방향이 모두 바뀐다. ' + sg(U) + ' ≥ ' + X + ' &gt; ' + sg(L) + ', 곧 ' : ' ') + sg(L) + ' &lt; ' + X + ' ≤ ' + sg(U), '정수 ' + X + ' 는 ' + dotted(upto(L + 1, U, sg), ', ', 3) + ' 로 모두 ' + val + '개'] };
  });
  add('Z2', 'qsys', 2, function () {
    var t = ri(0, 1), a, b, c, d, val, xs;
    if (t === 0) { c = ri(-4, 0); a = c + ri(1, 2); d = a + ri(1, 2); b = d + ri(1, 3); val = b - d; xs = upto(d + 1, b, sg); }
    else { a = ri(-4, 0); c = a + ri(1, 3); b = c + ri(1, 2); d = b + ri(1, 2); val = c - a; xs = upto(a, c - 1, sg); }
    return { q: '연립부등식 ' + zsys(poly([a * b, -(a + b), 1]) + ' ≤ 0', poly([c * d, -(c + d), 1]) + ' &gt; 0') + ' 을 만족시키는 정수 ' + X + ' 의 개수는?', a: String(val), p: { a: a, b: b, c: c, d: d },
      hint: '이차부등식을 하나씩 풀어. 첫째는 두 수 사이, 둘째는 두 수의 바깥쪽이야. 수직선에서 겹치는 부분을 찾아.',
      sol: ['첫째: ' + lf(a) + lf(b) + ' ≤ 0 이므로 ' + sg(a) + ' ≤ ' + X + ' ≤ ' + sg(b), '둘째: ' + lf(c) + lf(d) + ' &gt; 0 이므로 ' + X + ' &lt; ' + sg(c) + ' 또는 ' + X + ' &gt; ' + sg(d), '겹치는 부분은 ' + (t ? sg(a) + ' ≤ ' + X + ' &lt; ' + sg(c) : sg(d) + ' &lt; ' + X + ' ≤ ' + sg(b)) + ' 이다.', '정수 ' + X + ' 는 ' + xs.join(', ') + ' 로 모두 ' + val + '개'] };
  });
  add('Z2', 'mel', 1, function () {
    var t = ri(0, 2), p = ri(1, 3), q0 = pick([1, 2, 3, -1]), IJ = v('i') + v('j'), aij = v('a') + '<sub>' + IJ + '</sub>', f, ex, w = ri(0, 1), i0 = ri(1, 2), j0 = 3 - i0, AV = v('A');
    if (t === 0) { f = function (i, j) { return p * i + q0 * j; }; ex = (p === 1 ? '' : p) + v('i') + (q0 < 0 ? ' ' + M + ' ' : ' + ') + (Math.abs(q0) === 1 ? '' : Math.abs(q0)) + v('j'); }
    else if (t === 1) { f = function (i, j) { return i * j + q0; }; ex = v('i') + v('j') + pm(q0); }
    else { f = function (i, j) { return i * i - j; }; ex = v('i') + sup(2) + ' ' + M + ' ' + v('j'); }
    var m = [[f(1, 1), f(1, 2)], [f(2, 1), f(2, 2)]], val = w ? zsum(m) : f(i0, j0), an = function (i, j) { return v('a') + '<sub>' + i + j + '</sub>'; };
    return { q: '이차정사각행렬 ' + AV + ' 의 ' + par(v('i') + ', ' + v('j')) + ' 성분 ' + aij + ' 가 ' + aij + ' = ' + ex + ' 일 때, ' + (w ? '행렬 ' + AV + ' 의 모든 성분의 합은?' : AV + ' 의 ' + par(i0 + ', ' + j0) + ' 성분은?'), a: String(val), p: { t: t, p: p, q: q0, w: w, i: i0 },
      hint: v('i') + ' 는 행의 번호, ' + v('j') + ' 는 열의 번호야. ' + (w ? '네 자리에 차례로 넣어서 구해.' : '제' + i0 + '행 제' + j0 + '열이니까 ' + v('i') + ' = ' + i0 + ', ' + v('j') + ' = ' + j0 + ' 를 넣어.'),
      sol: w ? [an(1, 1) + ' = ' + sg(m[0][0]) + ',  ' + an(1, 2) + ' = ' + sg(m[0][1]) + ',  ' + an(2, 1) + ' = ' + sg(m[1][0]) + ',  ' + an(2, 2) + ' = ' + sg(m[1][1]), AV + ' = ' + zmt(m) + ' 이므로 모든 성분의 합은 ' + sg(val)] : [par(i0 + ', ' + j0) + ' 성분은 제' + i0 + '행과 제' + j0 + '열이 만나는 자리의 성분이다. ' + v('i') + ' = ' + i0 + ', ' + v('j') + ' = ' + j0 + ' 를 넣는다.', an(i0, j0) + ' = ' + sg(val)] };
  });
  add('Z2', 'madd', 1, function () {
    var rm = function () { return [[ri(-4, 5), ri(-4, 5)], [ri(-4, 5), ri(-4, 5)]]; }, A = rm(), B = rm(), t = ri(0, 1), i0 = ri(0, 1), j0 = ri(0, 1), AV = v('A'), BV = v('B'), XV = v('X'), p = pick([1, 2, 3]), s = pick([1, -1]), val, q, hint, sol;
    if (t === 0) { val = p * A[i0][j0] + s * B[i0][j0]; var ex = (p === 1 ? '' : p) + AV + (s > 0 ? ' + ' : ' ' + M + ' ') + BV;
      q = '두 행렬 ' + znb(AV + ' = ' + zmt(A)) + ', ' + znb(BV + ' = ' + zmt(B)) + ' 에 대하여 행렬 ' + ex + ' 의 ' + par((i0 + 1) + ', ' + (j0 + 1)) + ' 성분은?';
      hint = '같은 자리의 성분끼리 계산해. ' + par((i0 + 1) + ', ' + (j0 + 1)) + ' 성분은 제' + (i0 + 1) + '행 제' + (j0 + 1) + '열의 수야.';
      sol = [AV + ' 의 ' + par((i0 + 1) + ', ' + (j0 + 1)) + ' 성분은 ' + sg(A[i0][j0]) + ', ' + BV + ' 의 ' + par((i0 + 1) + ', ' + (j0 + 1)) + ' 성분은 ' + sg(B[i0][j0]) + ' 이다.', (p === 1 ? '' : p + ' × ') + (p === 1 ? sg(A[i0][j0]) : pn(A[i0][j0])) + (s > 0 ? ' + ' : ' ' + M + ' ') + pn(B[i0][j0]) + ' = ' + sg(val)]; }
    else { val = B[i0][j0] - A[i0][j0];
      q = '두 행렬 ' + znb(AV + ' = ' + zmt(A)) + ', ' + znb(BV + ' = ' + zmt(B)) + ' 에 대하여 ' + AV + ' + ' + XV + ' = ' + BV + ' 를 만족시키는 행렬 ' + XV + ' 의 ' + par((i0 + 1) + ', ' + (j0 + 1)) + ' 성분은?';
      hint = XV + ' = ' + BV + ' ' + M + ' ' + AV + ' 야. 같은 자리의 성분끼리 빼.';
      sol = [XV + ' = ' + BV + ' ' + M + ' ' + AV + ' 이다.', par((i0 + 1) + ', ' + (j0 + 1)) + ' 성분은 ' + sg(B[i0][j0]) + ' ' + M + ' ' + pn(A[i0][j0]) + ' = ' + sg(val)]; }
    return { q: q, a: String(val), p: { A: A, B: B, t: t, i: i0, j: j0, p: p, s: s }, hint: hint, sol: sol };
  });
  add('Z2', 'mmul', 2, function () {
    var rm = function () { return [[ri(-2, 3), ri(-2, 3)], [ri(-2, 3), ri(-2, 3)]]; }, A = rm(), B = rm(), t = ri(0, 2), i0 = ri(0, 1), j0 = ri(0, 1), AV = v('A'), BV = v('B'), P, val, q, hint, sol;
    if (t === 2) B = A;
    P = zmmul(A, B); val = t === 1 ? zsum(P) : P[i0][j0];
    var nm = t === 2 ? AV + sup(2) : AV + BV, row = sg(A[i0][0]) + ', ' + sg(A[i0][1]), colm = sg(B[0][j0]) + ', ' + sg(B[1][j0]), calc = pn(A[i0][0]) + ' × ' + pn(B[0][j0]) + ' + ' + pn(A[i0][1]) + ' × ' + pn(B[1][j0]);
    q = (t === 2 ? '행렬 ' + znb(AV + ' = ' + zmt(A)) : '두 행렬 ' + znb(AV + ' = ' + zmt(A)) + ', ' + znb(BV + ' = ' + zmt(B))) + ' 에 대하여 행렬 ' + nm + ' 의 ' + (t === 1 ? '모든 성분의 합은?' : par((i0 + 1) + ', ' + (j0 + 1)) + ' 성분은?');
    hint = t === 1 ? '성분 네 개를 하나씩 구해. 앞 행렬의 행과 뒤 행렬의 열에서 차례대로 곱해서 더해.' : '앞 행렬의 제' + (i0 + 1) + '행과 뒤 행렬의 제' + (j0 + 1) + '열을 차례대로 곱해서 더해.';
    sol = t === 1 ? [nm + ' 의 성분은 ' + AV + ' 의 행과 ' + BV + ' 의 열에서 차례대로 곱해서 더한 값이다.', nm + ' = ' + zmt(P), '모든 성분의 합은 ' + sg(val)]
      : [(t === 2 ? AV + sup(2) + ' = ' + AV + AV + ' 이다. ' : '') + par((i0 + 1) + ', ' + (j0 + 1)) + ' 성분은 앞 행렬의 제' + (i0 + 1) + '행 ' + par(row) + ' 과 뒤 행렬의 제' + (j0 + 1) + '열 ' + par(colm) + ' 을 차례대로 곱해서 더한 값이다.', calc + ' = ' + sg(val)];
    return { q: q, a: String(val), p: { A: A, B: B, t: t, i: i0, j: j0 }, hint: hint, sol: sol };
  });
  // ── Z2 공통수학1 보충(2026-12-30 민우 "세제곱 또다른 식도 넣어. 그리고 절댓값 포함 부등식에서 절댓값 2개 있는 경우도 다뤄. … 교과서에 있는 모든 개념과 유형은 다뤄져야해.") ──
  var zY = v('y'), zX4 = X + sup(4), zK = v('k'), zVa = v('a'), zB = v('b'), zOm = 'ω';
  function zco(c, x) { return (Math.abs(c) === 1 ? (c < 0 ? M : '') : sg(c)) + x; }   // 계수 c 와 문자: 1x → x, −1x → −x
  function zpc(c, x) { return (c < 0 ? ' ' + M + ' ' : ' + ') + (Math.abs(c) === 1 ? '' : Math.abs(c)) + x; }   // 이어 붙이는 항: + 2x, − x
  add('Z2', 'pvar', 2, function () {
    var a, b, t = ri(0, 3), s, d, p, val, cond, ask, sol, xy = X + zY, sum = X + ' + ' + zY, dif = X + ' ' + M + ' ' + zY;
    do { a = ri(1, 3); b = nz(-2, 2); } while (a <= b || a + b === 0);
    s = a + b; d = a - b; p = a * b;
    var x2 = zX2 + ' + ' + zY + sup(2), x3p = zX3 + ' + ' + zY + sup(3), x3m = zX3 + ' ' + M + ' ' + zY + sup(3);
    if (t === 0) { val = s * s - 2 * p; cond = sum + ' = ' + sg(s); ask = x2; sol = [x2 + ' = ' + par(sum) + sup(2) + ' ' + M + ' 2' + xy, '= ' + pn(s) + sup(2) + ' ' + M + ' 2 × ' + pn(p) + ' = ' + sg(val)]; }
    else if (t === 1) { val = s * s * s - 3 * p * s; cond = sum + ' = ' + sg(s); ask = x3p; sol = [x3p + ' = ' + par(sum) + sup(3) + ' ' + M + ' 3' + xy + par(sum), '= ' + pn(s) + sup(3) + ' ' + M + ' 3 × ' + pn(p) + ' × ' + pn(s) + ' = ' + sg(val)]; }
    else if (t === 2) { val = d * d * d + 3 * p * d; cond = dif + ' = ' + sg(d); ask = x3m; sol = [x3m + ' = ' + par(dif) + sup(3) + ' + 3' + xy + par(dif), '= ' + d + sup(3) + ' + 3 × ' + pn(p) + ' × ' + d + ' = ' + sg(val)]; }
    else { val = d * d + 2 * p; cond = dif + ' = ' + sg(d); ask = x2; sol = [x2 + ' = ' + par(dif) + sup(2) + ' + 2' + xy, '= ' + d + sup(2) + ' + 2 × ' + pn(p) + ' = ' + sg(val)]; }
    return { q: cond + ', ' + xy + ' = ' + sg(p) + ' 일 때, ' + ask + ' 의 값은?', a: String(val), p: { t: t, a: a, b: b },
      hint: (t < 2 ? '합' : '차') + '과 곱이 주어졌어. ' + X + ' 와 ' + zY + ' 를 따로 구하지 말고 곱셈 공식의 변형을 써.', sol: sol };
  });
  add('Z2', 'prec', 2, function () {
    var t = ri(0, 2), k = t === 2 ? ri(2, 4) : ri(3, 5), inv = fr('1', X), op = t === 2 ? ' ' + M + ' ' : ' + ', val, ask, sol, base = par(X + op + inv);
    if (t === 1) { val = k * k * k - 3 * k; ask = zX3 + ' + ' + fr('1', zX3); sol = [X + ' 와 ' + inv + ' 의 곱은 1 이다.', ask + ' = ' + base + sup(3) + ' ' + M + ' 3 × 1 × ' + k, '= ' + k + sup(3) + ' ' + M + ' ' + 3 * k + ' = ' + val]; }
    else { val = t ? k * k + 2 : k * k - 2; ask = zX2 + ' + ' + fr('1', zX2); sol = [X + ' 와 ' + inv + ' 의 곱은 1 이다.', ask + ' = ' + base + sup(2) + (t ? ' + 2' : ' ' + M + ' 2'), '= ' + k + sup(2) + (t ? ' + 2' : ' ' + M + ' 2') + ' = ' + val]; }
    return { q: znb(X + op + inv + ' = ' + k) + ' 일 때, ' + znb(ask) + ' 의 값은?', a: String(val), p: { t: t, k: k },
      hint: X + ' 와 ' + inv + ' 는 곱하면 1 이야. ' + (t === 2 ? '차' : '합') + '과 곱을 아는 두 수로 봐.', sol: sol };
  });
  add('Z2', 'psq3', 1, function () {
    var s = ri(2, 5), m, c = v('c');
    do { m = nz(-3, 6); } while (3 * m > s * s);
    var val = s * s - 2 * m, e = zVa + sup(2) + ' + ' + zB + sup(2) + ' + ' + c + sup(2), sm = zVa + ' + ' + zB + ' + ' + c, pr = zVa + zB + ' + ' + zB + c + ' + ' + c + zVa;
    return { q: sm + ' = ' + s + ', ' + pr + ' = ' + sg(m) + ' 일 때, ' + e + ' 의 값은?', a: String(val), p: { s: s, m: m },
      hint: par(sm) + sup(2) + ' 을 전개하면 제곱의 합에 2' + par(pr) + ' 가 더해져.',
      sol: [e + ' = ' + par(sm) + sup(2) + ' ' + M + ' 2' + par(pr), '= ' + s + sup(2) + ' ' + M + ' 2 × ' + pn(m) + ' = ' + sg(val)] };
  });
  add('Z2', 'idenk', 2, function () {
    var x0, y0, a = ri(1, 3), b = -ri(1, 3), c, d;
    do { x0 = nz(-3, 3); y0 = nz(-3, 3); c = -(x0 + y0); d = -(a * x0 + b * y0); } while (c === 0 || d === 0);
    var e1 = X + ' + ' + zY + zpm(c), e2 = zco(a, X) + zpc(b, zY) + zpm(d);
    return { q: '등식 ' + par(zK + zpm(a)) + X + ' + ' + par(zK + zpm(b)) + zY + zpc(c, zK) + zpm(d) + ' = 0 이 ' + zK + ' 의 값에 관계없이 항상 성립할 때, 상수 ' + X + ', ' + zY + ' 에 대하여 ' + X + zY + ' 의 값은?', a: String(x0 * y0), p: { a: a, b: b, c: c, d: d },
      hint: zK + ' 에 대한 항등식이야. ' + zK + ' 가 있는 항과 없는 항으로 나누어 정리해.',
      sol: [zK + ' 에 대하여 정리하면 ' + par(e1) + zK + ' + ' + par(e2) + ' = 0', zK + ' 의 값에 관계없이 성립하므로 ' + e1 + ' = 0 이고 ' + e2 + ' = 0 이다.', '연립해서 풀면 ' + X + ' = ' + sg(x0) + ', ' + zY + ' = ' + sg(y0), X + zY + ' = ' + sg(x0 * y0)] };
  });
  add('Z2', 'rem2', 2, function () {
    var a = nz(-3, 3), b = ri(-4, 4), p = ri(1, 3), q = -ri(1, 2), A = a * p + b, B = a * q + b, k0 = pick([0, 4, 5]), val = a * k0 + b, f = v('f') + par(X), Rx = v('R') + par(X);
    return { q: '다항식 ' + f + ' 를 ' + poly([-p, 1]) + ' 로 나누었을 때의 나머지가 ' + sg(A) + ' 이고, ' + poly([-q, 1]) + ' 로 나누었을 때의 나머지가 ' + sg(B) + ' 이다. ' + f + ' 를 ' + lf(p) + lf(q) + ' 로 나누었을 때의 나머지를 ' + Rx + ' 라 할 때, ' + v('R') + par(k0) + ' 의 값은?', a: String(val), p: { a: a, b: b, p: p, q: q, k: k0 },
      hint: '이차식으로 나눈 나머지는 일차 이하의 식이야. ' + Rx + ' = ' + zVa + X + ' + ' + zB + ' 로 놓고 ' + X + ' = ' + p + ', ' + X + ' = ' + sg(q) + ' 를 넣어.',
      sol: [Rx + ' = ' + zVa + X + ' + ' + zB + ' 로 놓으면 ' + f + ' = ' + lf(p) + lf(q) + v('Q') + par(X) + ' + ' + zVa + X + ' + ' + zB, v('f') + par(p) + ' = ' + sg(A) + ', ' + v('f') + par(sg(q)) + ' = ' + sg(B) + ' 이므로 ' + zco(p, zVa) + ' + ' + zB + ' = ' + sg(A) + ', ' + zco(q, zVa) + ' + ' + zB + ' = ' + sg(B), zVa + ' = ' + sg(a) + ', ' + zB + ' = ' + sg(b) + ' 이므로 ' + Rx + ' = ' + poly([b, a]), v('R') + par(k0) + ' = ' + sg(val)] };
  });
  add('Z2', 'remab', 1, function () {
    var s = pick([1, -1]), c = 2 * nz(-3, 3), d = ri(-3, 5), val = 1 + s * c / 2 + d, r = (s < 0 ? M : '') + fr('1', '2'), f = v('f');
    return { q: '다항식 ' + f + par(X) + ' = ' + poly([d, c, 4]) + ' 를 ' + poly([-s, 2]) + ' 로 나누었을 때의 나머지는?', a: String(val), p: { s: s, c: c, d: d },
      hint: poly([-s, 2]) + ' = 0 이 되는 ' + X + ' 의 값을 ' + f + par(X) + ' 에 넣어.',
      sol: [poly([-s, 2]) + ' = 0 이 되는 ' + X + ' 의 값은 ' + r + ' 이므로 나머지는 ' + znb(f + par(r)) + ' 이다.', '4 × ' + fr('1', '4') + ' = 1 이고 ' + sg(c) + ' × ' + (s < 0 ? par(r) : r) + ' = ' + sg(s * c / 2) + ' 이다.', '1' + zpm(s * c / 2) + (d ? zpm(d) : '') + ' = ' + sg(val)] };
  });
  add('Z2', 'fbiq', 2, function () {
    var a = ri(1, 3), b = ri(a + 1, 4), S = a * a + b * b, Q = a * a * b * b, t = v('t');
    return { q: zX4 + ' ' + M + ' ' + S + zX2 + ' + ' + Q + ' 을 인수분해하면 ' + par(X + ' ' + M + ' ' + zVa) + par(X + ' + ' + zVa) + par(X + ' ' + M + ' ' + zB) + par(X + ' + ' + zB) + ' 이다. 자연수 ' + zVa + ', ' + zB + ' (' + zVa + ' &lt; ' + zB + ') 에 대하여 ' + zVa + ' + ' + zB + ' 의 값은?', a: String(a + b), p: { a: a, b: b },
      hint: zX2 + ' 을 한 문자 ' + t + ' 로 놓으면 이차식이야.',
      sol: [zX2 + ' = ' + t + ' 로 놓으면 ' + t + sup(2) + ' ' + M + ' ' + S + t + ' + ' + Q + ' = ' + par(t + ' ' + M + ' ' + a * a) + par(t + ' ' + M + ' ' + b * b), '= ' + par(zX2 + ' ' + M + ' ' + a * a) + par(zX2 + ' ' + M + ' ' + b * b), '= ' + lf(a) + lf(-a) + lf(b) + lf(-b), zVa + ' = ' + a + ', ' + zB + ' = ' + b + ' 이므로 ' + zVa + ' + ' + zB + ' = ' + (a + b)] };
  });
  add('Z2', 'fnum', 1, function () {
    if (R() < .5) { var pr = pick([[103, 97], [52, 48], [101, 99], [75, 25], [64, 36], [55, 45]]), n = pr[0], m = pr[1];
      return { q: n + sup(2) + ' ' + M + ' ' + m + sup(2) + ' 의 값은?', a: String((n - m) * (n + m)), p: { t: 0, n: n, m: m }, hint: zVa + sup(2) + ' ' + M + ' ' + zB + sup(2) + ' = ' + par(zVa + ' ' + M + ' ' + zB) + par(zVa + ' + ' + zB) + ' 를 써.',
        sol: [n + sup(2) + ' ' + M + ' ' + m + sup(2) + ' = ' + par(n + ' ' + M + ' ' + m) + par(n + ' + ' + m), '= ' + (n - m) + ' × ' + (n + m) + ' = ' + (n - m) * (n + m)] }; }
    var k = pick([9, 19, 99]), e = k + sup(3) + ' + 3 × ' + k + sup(2) + ' + 3 × ' + k + ' + 1';
    return { q: e + ' 의 값은?', a: String((k + 1) * (k + 1) * (k + 1)), p: { t: 1, n: k }, hint: zVa + sup(3) + ' + 3' + zVa + sup(2) + zB + ' + 3' + zVa + zB + sup(2) + ' + ' + zB + sup(3) + ' = ' + par(zVa + ' + ' + zB) + sup(3) + ' 에서 ' + zB + ' = 1 인 꼴이야.',
      sol: [zVa + ' = ' + k + ', ' + zB + ' = 1 로 보면 ' + zVa + sup(3) + ' + 3' + zVa + sup(2) + zB + ' + 3' + zVa + zB + sup(2) + ' + ' + zB + sup(3) + ' 꼴이다.', '= ' + par(k + ' + 1') + sup(3) + ' = ' + (k + 1) + sup(3) + ' = ' + (k + 1) * (k + 1) * (k + 1)] };
  });
  add('Z2', 'cxdiv', 2, function () {
    var p, q, c, d, n1, n2;
    do { p = nz(-3, 3); q = nz(-3, 3); c = pick([1, 2]); d = pick([1, -1]); n1 = p * c - q * d; n2 = p * d + q * c; } while (!n1 || !n2);
    var N = c * c + d * d;
    return { q: znb(fr(zcx(n1, n2), zcx(c, d)) + ' = ' + zVa + ' + ' + zB + zI) + ' 일 때, 실수 ' + zVa + ', ' + zB + ' 에 대하여 ' + zVa + ' + ' + zB + ' 의 값은?', a: String(p + q), p: { n1: n1, n2: n2, c: c, d: d },
      hint: '분모의 켤레복소수 ' + zcx(c, -d) + ' 를 분모와 분자에 곱해.',
      sol: ['분모의 켤레복소수 ' + zcx(c, -d) + ' 를 분모와 분자에 곱한다.', '분모: ' + par(zcx(c, d)) + par(zcx(c, -d)) + ' = ' + c * c + ' + ' + d * d + ' = ' + N, '분자: ' + par(zcx(n1, n2)) + par(zcx(c, -d)) + ' = ' + zcx(N * p, N * q), fr(zcx(N * p, N * q), N) + ' = ' + zcx(p, q) + ' 이므로 ' + zVa + ' + ' + zB + ' = ' + sg(p + q)] };
  });
  add('Z2', 'cxneg', 1, function () {
    var pr = pick([[2, 8], [3, 12], [2, 18], [3, 27], [5, 20], [4, 9], [2, 32]]), a = pr[0], b = pr[1], r = Math.round(Math.sqrt(a * b)), e = rt(M + a) + ' × ' + rt(M + b);
    return { q: znb(e) + ' 의 값은?', a: String(-r), p: { a: a, b: b },
      hint: '근호 안이 음수면 먼저 ' + zI + ' 를 써서 고쳐. ' + rt(M + a) + ' = ' + rt(a) + ' ' + zI + ' 야.',
      sol: [rt(M + a) + ' = ' + rt(a) + ' ' + zI + ', ' + rt(M + b) + ' = ' + rt(b) + ' ' + zI + ' 로 고친다.', rt(a) + ' ' + zI + ' × ' + rt(b) + ' ' + zI + ' = ' + rt(a * b) + ' ' + zI + sup(2), '= ' + r + ' × ' + par(sg(-1)) + ' = ' + sg(-r)] };
  });
  add('Z2', 'dreal', 2, function () {
    var m, c, N, t = ri(0, 2);
    do { m = pick([1, 2, 3]) * pick([1, -1]); c = ri(-2, 2); N = m * m - c; } while (N < 3 || N > 9);
    var eq = zX2 + zpc(2 * m, X) + ' + ' + zK + (c ? zpm(c) : '') + ' = 0', val = t === 0 ? N : t === 1 ? N - 1 : N + 1, D4 = fr(v('D'), '4');
    return { q: '이차방정식 ' + eq + ' 이 ' + ['실근을 갖도록 하는 자연수 ' + zK + ' 의 개수는?', '서로 다른 두 실근을 갖도록 하는 자연수 ' + zK + ' 의 개수는?', '서로 다른 두 허근을 갖도록 하는 자연수 ' + zK + ' 의 최솟값은?'][t], a: String(val), p: { t: t, m: m, c: c },
      hint: ['실근을 가지면 ' + v('D') + ' ≥ 0 이야. 중근도 실근이야.', '서로 다른 두 실근이면 ' + v('D') + ' &gt; 0 이야.', '허근이면 ' + v('D') + ' &lt; 0 이야.'][t],
      sol: [znb(D4 + ' = ' + pn(m) + sup(2) + ' ' + M + ' ' + par(zK + (c ? zpm(c) : '')) + ' = ' + N + ' ' + M + ' ' + zK), [N + ' ' + M + ' ' + zK + ' ≥ 0 에서 ' + zK + ' ≤ ' + N, N + ' ' + M + ' ' + zK + ' &gt; 0 에서 ' + zK + ' &lt; ' + N, N + ' ' + M + ' ' + zK + ' &lt; 0 에서 ' + zK + ' &gt; ' + N][t], t === 2 ? '가장 작은 자연수는 ' + val : '자연수 ' + zK + ' 는 ' + dotted(upto(1, val), ', ', 3) + ' 의 ' + val + '개'] };
  });
  add('Z2', 'qmake', 2, function () {
    var s = ri(2, 5), p = nz(-4, 4), t = ri(0, 2), ns = [s + 2, 2 * s, s + p][t], np = [p + s + 1, 4 * p, s * p][t], al = 'α', be = 'β', nm = [al + ' + 1, ' + be + ' + 1', '2' + al + ', 2' + be, al + ' + ' + be + ', ' + al + be][t];
    return { q: '이차방정식 ' + poly([p, -s, 1]) + ' = 0 의 두 근을 ' + al + ', ' + be + ' 라 하자. 두 수 ' + nm + ' 를 근으로 하는 이차방정식이 ' + zX2 + ' + ' + zVa + X + ' + ' + zB + ' = 0 일 때, 상수 ' + zVa + ', ' + zB + ' 에 대하여 ' + zVa + ' + ' + zB + ' 의 값은?', a: String(np - ns), p: { t: t, s: s, p: p },
      hint: al + ', ' + be + ' 를 구하지 마. 근과 계수의 관계로 새 두 근의 합과 곱을 구해.',
      sol: ['근과 계수의 관계에서 ' + al + ' + ' + be + ' = ' + s + ', ' + al + be + ' = ' + sg(p), ['새 두 근의 합은 ' + al + ' + ' + be + ' + 2 = ' + ns + ', 곱은 ' + al + be + ' + ' + al + ' + ' + be + ' + 1 = ' + sg(np), '새 두 근의 합은 2' + par(al + ' + ' + be) + ' = ' + ns + ', 곱은 4' + al + be + ' = ' + sg(np), '새 두 근의 합은 ' + s + zpm(p) + ' = ' + sg(ns) + ', 곱은 ' + s + ' × ' + pn(p) + ' = ' + sg(np)][t], zX2 + ' ' + M + ' (합)' + X + ' + (곱) = 0 이므로 ' + zVa + ' = ' + sg(-ns) + ', ' + zB + ' = ' + sg(np), zVa + ' + ' + zB + ' = ' + sg(np - ns)] };
  });
  add('Z2', 'conj', 2, function () {
    var p = nz(-3, 3), q = ri(1, 3), a = -2 * p, b = p * p + q * q;
    return { q: '실수 ' + zVa + ', ' + zB + ' 에 대하여 이차방정식 ' + zX2 + ' + ' + zVa + X + ' + ' + zB + ' = 0 의 한 근이 ' + zcx(p, q) + ' 일 때, ' + zVa + ' + ' + zB + ' 의 값은?', a: String(a + b), p: { p: p, q: q },
      hint: '계수가 실수면 켤레복소수 ' + zcx(p, -q) + ' 도 근이야. 두 근의 합과 곱을 구해.',
      sol: ['계수가 실수이므로 다른 한 근은 ' + zcx(p, -q) + ' 다.', '두 근의 합은 ' + sg(2 * p) + ' 이고 이것이 ' + M + zVa + ' 이므로 ' + zVa + ' = ' + sg(a), '두 근의 곱은 ' + pn(p) + sup(2) + ' + ' + q + sup(2) + ' = ' + b + ' 이므로 ' + zB + ' = ' + b, zVa + ' + ' + zB + ' = ' + sg(a + b)] };
  });
  add('Z2', 'qxax', 2, function () {
    var m = ri(2, 4) * pick([1, -1]), t = ri(0, 2), N = m * m, val = [N - 1, N, N + 1][t], e = v('y') + ' = ' + zX2 + zpc(-2 * m, X) + ' + ' + zK, D4 = fr(v('D'), '4');
    return { q: '이차함수 ' + e + ' 의 그래프가 ' + [X + '축과 서로 다른 두 점에서 만나도록 하는 자연수 ' + zK + ' 의 개수는?', X + '축에 접할 때, 상수 ' + zK + ' 의 값은?', X + '축과 만나지 않도록 하는 정수 ' + zK + ' 의 최솟값은?'][t], a: String(val), p: { t: t, m: m },
      hint: '이차방정식 ' + zX2 + zpc(-2 * m, X) + ' + ' + zK + ' = 0 의 판별식을 봐. ' + ['두 점에서 만나면 ' + v('D') + ' &gt; 0', '접하면 ' + v('D') + ' = 0', '만나지 않으면 ' + v('D') + ' &lt; 0'][t] + ' 이야.',
      sol: [znb(D4 + ' = ' + pn(-m) + sup(2) + ' ' + M + ' ' + zK + ' = ' + N + ' ' + M + ' ' + zK), [N + ' ' + M + ' ' + zK + ' &gt; 0 에서 ' + zK + ' &lt; ' + N, N + ' ' + M + ' ' + zK + ' = 0 에서 ' + zK + ' = ' + N, N + ' ' + M + ' ' + zK + ' &lt; 0 에서 ' + zK + ' &gt; ' + N][t]].concat(t === 0 ? ['자연수 ' + zK + ' 는 ' + dotted(upto(1, val), ', ', 3) + ' 의 ' + val + '개'] : t === 2 ? ['가장 작은 정수는 ' + val] : []) };
  });
  add('Z2', 'qreal', 2, function () {
    var n = ri(3, 8), t = ri(0, 1), L = 4 * n, val = t ? 2 * n * n : n * n, um = zup('m'), m2 = um + sup(2);
    return { q: t ? '길이가 ' + L + ' ' + um + ' 인 철망을 모두 써서, 벽을 한 변으로 하는 직사각형 모양의 닭장을 만든다. 벽에는 철망을 치지 않을 때, 닭장의 넓이의 최댓값은 몇 ' + m2 + ' 인가?' : '길이가 ' + L + ' ' + um + ' 인 줄을 모두 써서 직사각형 모양의 꽃밭을 만들 때, 꽃밭의 넓이의 최댓값은 몇 ' + m2 + ' 인가?', a: String(val), p: { t: t, n: n },
      hint: '한 변의 길이를 ' + X + ' 로 놓고 넓이를 ' + X + ' 에 대한 이차식으로 써. 그다음 완전제곱식으로 고쳐.',
      sol: t ? ['벽과 수직인 변의 길이를 ' + X + ' ' + um + ' 라 하면 벽과 나란한 변의 길이는 ' + par(L + ' ' + M + ' 2' + X) + ' ' + um + ' 다.', '넓이는 ' + X + par(L + ' ' + M + ' 2' + X) + ' = ' + M + '2' + par(X + ' ' + M + ' ' + n) + sup(2) + ' + ' + val, X + ' = ' + n + ' 일 때 최댓값 ' + val]
        : ['가로의 길이를 ' + X + ' ' + um + ' 라 하면 세로의 길이는 ' + par(2 * n + ' ' + M + ' ' + X) + ' ' + um + ' 다.', '넓이는 ' + X + par(2 * n + ' ' + M + ' ' + X) + ' = ' + M + par(X + ' ' + M + ' ' + n) + sup(2) + ' + ' + val, X + ' = ' + n + ' 일 때 최댓값 ' + val] };
  });
  add('Z2', 'omega', 2, function () {
    var t = ri(0, 2), a = 3 * ri(1, 5) + 1, b = 3 * ri(1, 5) + 2, c = 3 * ri(2, 6), w = zOm, e, val, sol;
    if (t === 0) { e = w + sup(a) + ' + ' + w + sup(b) + ' + 1'; val = 0; sol = [w + sup(3) + ' = 1 이므로 ' + w + sup(a) + ' = ' + w + ', ' + w + sup(b) + ' = ' + w + sup(2), w + ' + ' + w + sup(2) + ' + 1 = 0']; }
    else if (t === 1) { e = w + sup(a) + ' + ' + w + sup(b); val = -1; sol = [w + sup(3) + ' = 1 이므로 ' + w + sup(a) + ' = ' + w + ', ' + w + sup(b) + ' = ' + w + sup(2), w + sup(2) + ' + ' + w + ' + 1 = 0 에서 ' + w + ' + ' + w + sup(2) + ' = ' + M + '1']; }
    else { e = w + sup(c) + ' + ' + w + sup(a) + ' + ' + w + sup(b); val = 0; sol = [w + sup(3) + ' = 1 이므로 ' + w + sup(c) + ' = 1, ' + w + sup(a) + ' = ' + w + ', ' + w + sup(b) + ' = ' + w + sup(2), '1 + ' + w + ' + ' + w + sup(2) + ' = 0']; }
    return { q: '방정식 ' + zX3 + ' = 1 의 한 허근을 ' + w + ' 라 할 때, ' + e + ' 의 값은?', a: String(val), p: { t: t, a: a, b: b, c: c },
      hint: w + sup(3) + ' = 1 로 지수를 낮춰. 지수를 3 으로 나눈 나머지만 보면 돼. 그다음 ' + w + sup(2) + ' + ' + w + ' + 1 = 0 을 써.', sol: sol };
  });
  add('Z2', 'sysym', 2, function () {
    var r1 = ri(1, 4), r2 = ri(r1 + 1, 7), s = r1 + r2, p = r1 * r2, t = ri(0, 1), sq = r1 * r1 + r2 * r2, tt = v('t'), xy = X + zY;
    if (t) return { q: '연립방정식 ' + zsys(X + ' + ' + zY + ' = ' + s, zX2 + ' + ' + zY + sup(2) + ' = ' + sq) + ' 을 만족시키는 ' + X + ', ' + zY + ' 에 대하여 ' + xy + ' 의 값은?', a: String(p), p: { t: 1, r1: r1, r2: r2 },
      hint: zX2 + ' + ' + zY + sup(2) + ' = ' + par(X + ' + ' + zY) + sup(2) + ' ' + M + ' 2' + xy + ' 를 써.',
      sol: [zX2 + ' + ' + zY + sup(2) + ' = ' + par(X + ' + ' + zY) + sup(2) + ' ' + M + ' 2' + xy + ' 이므로 ' + sq + ' = ' + s + sup(2) + ' ' + M + ' 2' + xy, '2' + xy + ' = ' + (s * s - sq) + ' 에서 ' + xy + ' = ' + p] };
    return { q: '연립방정식 ' + zsys(X + ' + ' + zY + ' = ' + s, xy + ' = ' + p) + ' 의 해 가운데 ' + X + ' &lt; ' + zY + ' 인 것에 대하여 ' + zY + ' ' + M + ' ' + X + ' 의 값은?', a: String(r2 - r1), p: { t: 0, r1: r1, r2: r2 },
      hint: '합이 ' + s + ', 곱이 ' + p + ' 인 두 수는 ' + tt + sup(2) + ' ' + M + ' ' + s + tt + ' + ' + p + ' = 0 의 두 근이야.',
      sol: [X + ', ' + zY + ' 는 이차방정식 ' + tt + sup(2) + ' ' + M + ' ' + s + tt + ' + ' + p + ' = 0 의 두 근이다.', par(tt + ' ' + M + ' ' + r1) + par(tt + ' ' + M + ' ' + r2) + ' = 0 에서 ' + tt + ' = ' + r1 + ' 또는 ' + tt + ' = ' + r2, X + ' &lt; ' + zY + ' 이므로 ' + X + ' = ' + r1 + ', ' + zY + ' = ' + r2 + ' 이고 ' + zY + ' ' + M + ' ' + X + ' = ' + (r2 - r1)] };
  });
  add('Z2', 'lsysa', 2, function () {
    var p = ri(-2, 3), q = ri(p + 2, p + 5), c = ri(1, 4), a = 2 * p - 1, b = q + c;
    return { q: '연립부등식 ' + zsys('2' + X + ' ' + M + ' ' + zVa + ' &gt; 1', X + ' + ' + c + ' ≤ ' + zB) + ' 의 해가 ' + sg(p) + ' &lt; ' + X + ' ≤ ' + sg(q) + ' 일 때, 상수 ' + zVa + ', ' + zB + ' 에 대하여 ' + zVa + ' + ' + zB + ' 의 값은?', a: String(a + b), p: { p: p, q: q, c: c },
      hint: zVa + ', ' + zB + ' 를 수처럼 다루어 두 부등식을 먼저 풀어. 그다음 주어진 해와 양 끝을 맞춰.',
      sol: ['첫째 부등식을 풀면 ' + znb(X + ' &gt; ' + fr(zVa + ' + 1', '2')) + ', 둘째 부등식을 풀면 ' + X + ' ≤ ' + zB + ' ' + M + ' ' + c, znb(fr(zVa + ' + 1', '2') + ' = ' + sg(p)) + ' 에서 ' + zVa + ' = ' + sg(a), zB + ' ' + M + ' ' + c + ' = ' + sg(q) + ' 에서 ' + zB + ' = ' + sg(b), zVa + ' + ' + zB + ' = ' + sg(a + b)] };
  });
  add('Z2', 'lsysk', 2, function () {
    var p = ri(-2, 3), n = ri(2, 4), val = p + n;
    return { q: '연립부등식 ' + zsys(X + ' &gt; ' + sg(p), X + ' ≤ ' + zVa) + ' 를 만족시키는 정수 ' + X + ' 가 ' + n + '개가 되도록 하는 실수 ' + zVa + ' 의 최솟값은?', a: String(val), p: { p: p, n: n },
      hint: sg(p) + ' 보다 큰 정수를 작은 것부터 ' + n + '개 적어 봐. ' + zVa + ' 는 그 가운데 가장 큰 수를 넣어야 해.',
      sol: ['정수 ' + X + ' 는 ' + upto(p + 1, p + n, sg).join(', ') + ' 의 ' + n + '개다.', sg(val) + ' 는 넣고 ' + sg(val + 1) + ' 은 넣지 않아야 하므로 ' + sg(val) + ' ≤ ' + zVa + ' &lt; ' + sg(val + 1), zVa + ' 의 최솟값은 ' + sg(val)] };
  });
  add('Z2', 'absout', 1, function () {
    var m = nz(-3, 4), r = ri(2, 5), t = ri(0, 1), e = '|' + poly([-m, 1]) + '|', val = t ? 2 * r : 2 * m;
    return { q: '부등식 ' + e + ' ≥ ' + r + ' 의 해가 ' + X + ' ≤ ' + zVa + ' 또는 ' + X + ' ≥ ' + zB + ' 일 때, ' + (t ? zB + ' ' + M + ' ' + zVa : zVa + ' + ' + zB) + ' 의 값은?', a: String(val), p: { t: t, m: m, r: r },
      hint: '절댓값이 ' + r + ' 이상이면 안의 식은 ' + sg(-r) + ' 이하이거나 ' + r + ' 이상이야. 바깥쪽 두 군데로 갈라져.',
      sol: [poly([-m, 1]) + ' ≤ ' + sg(-r) + ' 또는 ' + poly([-m, 1]) + ' ≥ ' + r, X + ' ≤ ' + sg(m - r) + ' 또는 ' + X + ' ≥ ' + sg(m + r), zVa + ' = ' + sg(m - r) + ', ' + zB + ' = ' + sg(m + r) + ' 이므로 ' + (t ? zB + ' ' + M + ' ' + zVa : zVa + ' + ' + zB) + ' = ' + sg(val)] };
  });
  function zab2(a, b) { return '|' + poly([-a, 1]) + '| + |' + poly([-b, 1]) + '|'; }
  add('Z2', 'abs2n', 2, function () {
    var a = ri(-3, 1), d = ri(1, 3), b = a + d, e = ri(1, 2), c = d + 2 * e, eq = R() < .5, lo = a - e, hi = b + e, n = eq ? c + 1 : c - 1, rel = eq ? ' ≤ ' : ' &lt; ';
    return { q: '부등식 ' + zab2(a, b) + rel + c + ' ' + jo(c, '을', '를') + ' 만족시키는 정수 ' + X + ' 의 개수는?', a: String(n), p: { a: a, b: b, c: c, eq: eq },
      hint: '절댓값 기호 안이 0 이 되는 ' + X + ' = ' + sg(a) + ', ' + X + ' = ' + sg(b) + ' 를 경계로 세 구간을 나누어 풀어.',
      sol: [X + ' &lt; ' + sg(a) + ' 일 때: ' + poly([a + b, -2]) + rel + c + ' 에서 ' + X + (eq ? ' ≥ ' : ' &gt; ') + sg(lo) + ' 이므로 ' + sg(lo) + rel + X + ' &lt; ' + sg(a), sg(a) + ' ≤ ' + X + ' &lt; ' + sg(b) + ' 일 때: 식의 값이 ' + d + ' 이고 ' + d + rel + c + ' 이므로 언제나 성립한다.', X + ' ≥ ' + sg(b) + ' 일 때: ' + poly([-(a + b), 2]) + rel + c + ' 에서 ' + X + rel + sg(hi) + ' 이므로 ' + sg(b) + ' ≤ ' + X + rel + sg(hi), '합치면 ' + sg(lo) + rel + X + rel + sg(hi) + ' 이고, 정수 ' + X + ' 는 ' + n + '개다.'] };
  });
  add('Z2', 'absx', 2, function () {
    var a = ri(-3, 1), d = ri(1, 3), b = a + d, e = ri(1, 3), c = d + 2 * e, lo = a - e, hi = b + e, t = ri(0, 1), val = t ? hi - lo : lo + hi;
    return { q: '방정식 ' + zab2(a, b) + ' = ' + c + ' 의 두 근을 ' + 'α, β (α &lt; β) 라 할 때, ' + (t ? 'β ' + M + ' α' : 'α + β') + ' 의 값은?', a: String(val), p: { a: a, b: b, c: c, t: t },
      hint: X + ' = ' + sg(a) + ', ' + X + ' = ' + sg(b) + ' 를 경계로 세 구간을 나누어 풀어. 구한 값이 그 구간에 들어가는지도 확인해.',
      sol: [X + ' &lt; ' + sg(a) + ' 일 때: ' + poly([a + b, -2]) + ' = ' + c + ' 에서 ' + X + ' = ' + sg(lo) + ' (구간에 들어간다)', sg(a) + ' ≤ ' + X + ' &lt; ' + sg(b) + ' 일 때: 식의 값이 ' + d + ' 로 일정하므로 근이 없다.', X + ' ≥ ' + sg(b) + ' 일 때: ' + poly([-(a + b), 2]) + ' = ' + c + ' 에서 ' + X + ' = ' + sg(hi) + ' (구간에 들어간다)', 'α = ' + sg(lo) + ', β = ' + sg(hi) + ' 이므로 ' + (t ? 'β ' + M + ' α' : 'α + β') + ' = ' + sg(val)] };
  });
  add('Z2', 'qgiven', 2, function () {
    var p = ri(-4, 1), q = ri(p + 2, p + 6), a = -(p + q), b = p * q;
    if (!a || !b) { p = -1; q = 3; a = -2; b = -3; }
    return { q: '이차부등식 ' + zX2 + ' + ' + zVa + X + ' + ' + zB + ' &lt; 0 의 해가 ' + sg(p) + ' &lt; ' + X + ' &lt; ' + sg(q) + ' 일 때, 상수 ' + zVa + ', ' + zB + ' 에 대하여 ' + zVa + ' + ' + zB + ' 의 값은?', a: String(a + b), p: { p: p, q: q },
      hint: '해가 ' + sg(p) + ' 와 ' + sg(q) + ' 사이인 이차부등식을 거꾸로 만들어. ' + lf(p) + lf(q) + ' &lt; 0 이야.',
      sol: ['해가 ' + sg(p) + ' &lt; ' + X + ' &lt; ' + sg(q) + ' 이고 ' + zX2 + ' 의 계수가 1 인 이차부등식은 ' + lf(p) + lf(q) + ' &lt; 0', '전개하면 ' + poly([b, a, 1]) + ' &lt; 0', zVa + ' = ' + sg(a) + ', ' + zB + ' = ' + sg(b) + ' 이므로 ' + zVa + ' + ' + zB + ' = ' + sg(a + b)] };
  });
  add('Z2', 'qd0', 2, function () {
    var m = nz(-4, 4), t = ri(0, 1), N = m * m, base = zX2 + zpc(-2 * m, X);
    if (t) return { q: '이차부등식 ' + base + ' + ' + N + ' &gt; 0 의 해가 ' + X + ' ≠ ' + zVa + ' 인 모든 실수일 때, 상수 ' + zVa + ' 의 값은?', a: String(m), p: { t: 1, m: m },
      hint: '왼쪽을 인수분해하면 완전제곱식이야. 제곱은 0 이 될 때만 빼고 언제나 양수야.',
      sol: [base + ' + ' + N + ' = ' + lf(m) + sup(2), lf(m) + sup(2) + ' 은 ' + X + ' = ' + sg(m) + ' 일 때만 0 이고 나머지는 모두 양수다.', '해는 ' + X + ' ≠ ' + sg(m) + ' 인 모든 실수이므로 ' + zVa + ' = ' + sg(m)] };
    return { q: '이차부등식 ' + base + ' + ' + zK + ' ≤ 0 의 해가 오직 하나일 때, 상수 ' + zK + ' 의 값은?', a: String(N), p: { t: 0, m: m },
      hint: '해가 하나뿐이려면 그래프가 ' + X + '축에 접해야 해. 판별식이 0 이야.',
      sol: ['이차함수 ' + v('y') + ' = ' + base + ' + ' + zK + ' 의 그래프가 ' + X + '축에 접할 때, 0 이하인 곳이 접하는 점 하나뿐이다.', znb(fr(v('D'), '4') + ' = ' + pn(-m) + sup(2) + ' ' + M + ' ' + zK + ' = 0') + ' 에서 ' + zK + ' = ' + N] };
  });
  add('Z2', 'divn', 1, function () {
    var n = pick([12, 18, 24, 36, 48, 54, 60, 72, 90, 100, 108, 200]), m = n, fs = [], val = 1;
    [2, 3, 5].forEach(function (pp) { var e = 0; while (m % pp === 0) { m /= pp; e++; } if (e) { fs.push([pp, e]); val *= e + 1; } });
    return { q: n + ' 의 양의 약수의 개수는?', a: String(val), p: { n: n },
      hint: '소인수분해한 다음, 지수마다 1 을 더해서 곱해.',
      sol: [n + ' = ' + fs.map(function (f) { return f[0] + (f[1] > 1 ? sup(f[1]) : ''); }).join(' × '), '소인수마다 0번부터 지수만큼 곱할 수 있으므로 ' + fs.map(function (f) { return par(f[1] + ' + 1'); }).join(' × ') + ' = ' + val] };
  });
  add('Z2', 'color', 1, function () {
    var n = ri(3, 5), k = ri(3, 4), val = k * Math.pow(k - 1, n - 1);
    return { q: '가로로 이어진 ' + n + '개의 칸을 서로 다른 ' + k + '가지 색으로 칠한다. 같은 색을 여러 번 써도 되지만 이웃한 칸은 서로 다른 색으로 칠할 때, 칠하는 경우의 수는?', a: String(val), p: { n: n, k: k },
      hint: '왼쪽 칸부터 차례로 칠해. 둘째 칸부터는 바로 앞 칸의 색만 못 써.',
      sol: ['첫 칸에 칠할 수 있는 색은 ' + k + '가지', '둘째 칸부터는 바로 앞 칸의 색을 뺀 ' + (k - 1) + '가지씩', k + ' × ' + upto(1, n - 1, function () { return String(k - 1); }).join(' × ') + ' = ' + val] };
  });
  add('Z2', 'pnb', 2, function () {
    var n = ri(4, 6), t = ri(0, 1), nb = 2 * fact(n - 1), val = t ? fact(n) - nb : nb;
    return { q: 'A, B 를 포함한 ' + n + '명을 한 줄로 세울 때, A 와 B 가 서로 ' + (t ? '이웃하지 않는' : '이웃하는') + ' 경우의 수는?', a: String(val), p: { n: n, t: t },
      hint: t ? '전체 경우의 수에서 A 와 B 가 이웃하는 경우의 수를 빼.' : 'A 와 B 를 한 묶음으로 보고 세워. 묶음 안에서 자리를 바꾸는 것도 세야 해.',
      sol: ['A 와 B 를 한 묶음으로 보면 ' + (n - 1) + '개를 세우는 경우의 수는 ' + (n - 1) + '! = ' + fact(n - 1), '묶음 안에서 A 와 B 가 자리를 바꾸는 경우가 2가지이므로 이웃하는 경우의 수는 ' + fact(n - 1) + ' × 2 = ' + nb].concat(t ? ['전체 ' + n + '! = ' + fact(n) + ' 에서 빼면 ' + fact(n) + ' ' + M + ' ' + nb + ' = ' + val] : []) };
  });
  add('Z2', 'pdig', 2, function () {
    var k = ri(3, 5), t = ri(0, 1), val = t ? k * (k - 1) : k * k * (k - 1), cards = upto(0, k).join(', ');
    return { q: cards + ' 의 숫자가 하나씩 적힌 ' + (k + 1) + '장의 카드에서 서로 다른 3장을 뽑아 만들 수 있는 세 자리 자연수' + (t ? ' 가운데 일의 자리의 숫자가 0 인 것의 개수는?' : '의 개수는?'), a: String(val), p: { k: k, t: t },
      hint: t ? '일의 자리를 0 으로 정해 놓고, 백의 자리와 십의 자리를 차례로 정해.' : '백의 자리에는 0 이 올 수 없어. 백의 자리부터 정해.',
      sol: t ? ['일의 자리는 0 으로 정해졌다.', '백의 자리는 0 을 뺀 ' + k + '가지, 십의 자리는 남은 ' + (k - 1) + '가지', k + ' × ' + (k - 1) + ' = ' + val]
        : ['백의 자리는 0 을 뺀 ' + k + '가지', '십의 자리는 백의 자리에 쓴 숫자를 뺀 ' + k + '가지, 일의 자리는 남은 ' + (k - 1) + '가지', k + ' × ' + k + ' × ' + (k - 1) + ' = ' + val] };
  });
  add('Z2', 'pend', 1, function () {
    var n = ri(5, 6), t = ri(0, 1), val = t ? fact(n - 1) : 2 * fact(n - 2);
    return { q: 'A, B 를 포함한 ' + n + '명을 한 줄로 세울 때, ' + (t ? 'A 가 맨 앞에 서는' : 'A 와 B 가 양 끝에 서는') + ' 경우의 수는?', a: String(val), p: { n: n, t: t },
      hint: '조건이 붙은 자리부터 정해. 남은 사람은 남은 자리에 세우면 돼.',
      sol: t ? ['A 를 맨 앞에 세운다. 1가지다.', '남은 ' + (n - 1) + '명을 세우는 경우의 수는 ' + (n - 1) + '! = ' + val]
        : ['양 끝에 A 와 B 를 세우는 경우의 수는 2! = 2', '가운데 ' + (n - 2) + '자리에 남은 ' + (n - 2) + '명을 세우는 경우의 수는 ' + (n - 2) + '! = ' + fact(n - 2), '2 × ' + fact(n - 2) + ' = ' + val] };
  });
  add('Z2', 'cinc', 2, function () {
    var n = ri(6, 9), r = ri(3, 4), t = ri(0, 2), nn = t === 2 ? n - 2 : n - 1, rr = t === 1 ? r : r - 1, val = C(nn, rr);
    return { q: 'A, B 를 포함한 ' + n + '명 가운데 ' + r + '명을 뽑을 때, ' + ['A 를 반드시 뽑는', 'A 를 뽑지 않는', 'A 는 뽑고 B 는 뽑지 않는'][t] + ' 경우의 수는?', a: String(val), p: { n: n, r: r, t: t },
      hint: ['A 를 먼저 뽑아 놓고, 남은 사람 가운데 나머지 인원을 뽑아.', 'A 를 빼고 남은 사람 가운데 뽑아.', 'A 를 먼저 뽑아 놓고 B 를 빼. 남은 사람 가운데 나머지 인원을 뽑아.'][t],
      sol: [['A 를 먼저 뽑으면 남은 ' + nn + '명 가운데 ' + rr + '명을 더 뽑으면 된다.', 'A 를 빼면 ' + nn + '명 가운데 ' + rr + '명을 뽑으면 된다.', 'A 를 먼저 뽑고 B 를 빼면 남은 ' + nn + '명 가운데 ' + rr + '명을 더 뽑으면 된다.'][t], cnr(nn, rr) + ' = ' + val] };
  });
  add('Z2', 'catl', 2, function () {
    var a = ri(3, 5), b = ri(2, 4), r = ri(2, 3), all = C(a + b, r), no = C(a, r), val = all - no;
    return { q: '남학생 ' + a + '명과 여학생 ' + b + '명 가운데 ' + r + '명을 뽑을 때, 여학생이 적어도 한 명 뽑히는 경우의 수는?', a: String(val), p: { a: a, b: b, r: r },
      hint: '전체 경우의 수에서 여학생이 한 명도 뽑히지 않는 경우의 수를 빼.',
      sol: ['전체 ' + (a + b) + '명 가운데 ' + r + '명을 뽑는 경우의 수는 ' + cnr(a + b, r) + ' = ' + all, '여학생이 한 명도 없는 경우는 남학생 ' + a + '명 가운데 ' + r + '명을 뽑는 ' + cnr(a, r) + ' = ' + no, all + ' ' + M + ' ' + no + ' = ' + val] };
  });
  add('Z2', 'cgeo', 1, function () {
    var t = ri(0, 2), n = t === 0 ? ri(5, 9) : ri(5, 8), val = t === 0 ? n * (n - 3) / 2 : t === 1 ? C(n, 3) : C(n, 2), nm = ['', '', '', '', '', '오', '육', '칠', '팔', '구'][n] + '각형';
    return { q: [nm + '의 대각선의 개수는?', '원 위에 있는 서로 다른 ' + n + '개의 점 가운데 3개를 꼭짓점으로 하는 삼각형의 개수는?', '원 위에 있는 서로 다른 ' + n + '개의 점 가운데 2개를 이어 만들 수 있는 직선의 개수는?'][t], a: String(val), p: { t: t, n: n },
      hint: ['꼭짓점 2개를 이은 선분의 개수에서 변의 개수를 빼.', '원 위의 점은 어느 3개도 한 직선 위에 있지 않아. 3개를 뽑기만 하면 삼각형이 돼.', '점 2개를 뽑으면 직선이 하나 정해져.'][t],
      sol: [['꼭짓점 ' + n + '개에서 2개를 뽑아 이은 선분은 ' + cnr(n, 2) + ' = ' + C(n, 2) + '개', '그 가운데 변이 ' + n + '개이므로 대각선은 ' + C(n, 2) + ' ' + M + ' ' + n + ' = ' + val + '개'], ['어느 세 점도 한 직선 위에 있지 않으므로 3개를 뽑으면 삼각형이 하나 정해진다.', cnr(n, 3) + ' = ' + val], ['점 2개를 뽑으면 직선이 하나 정해진다.', cnr(n, 2) + ' = ' + val]][t] };
  });
  add('Z2', 'cmix', 2, function () {
    var a = ri(3, 5), b = ri(2, 4), t = ri(0, 1), c2 = C(a, 2), val = c2 * b * (t ? 6 : 1);
    return { q: '남학생 ' + a + '명과 여학생 ' + b + '명 가운데 남학생 2명과 여학생 1명을 뽑' + (t ? '아 한 줄로 세우는' : '는') + ' 경우의 수는?', a: String(val), p: { a: a, b: b, t: t },
      hint: '남학생을 뽑는 일과 여학생을 뽑는 일을 따로 세어서 곱해.' + (t ? ' 뽑은 3명을 세우는 경우의 수도 곱해.' : ''),
      sol: ['남학생 2명을 뽑는 경우의 수는 ' + cnr(a, 2) + ' = ' + c2, '여학생 1명을 뽑는 경우의 수는 ' + b].concat(t ? ['뽑은 3명을 한 줄로 세우는 경우의 수는 3! = 6', c2 + ' × ' + b + ' × 6 = ' + val] : [c2 + ' × ' + b + ' = ' + val]) };
  });
  add('Z2', 'meq', 1, function () {
    var x0 = ri(2, 5), y0 = ri(1, x0 - 1 || 1), c = ri(1, 6), d = ri(-3, 3);
    return { q: '등식 ' + zmt([[X + ' + ' + zY, c], [d, X + ' ' + M + ' ' + zY]]) + ' = ' + zmt([[x0 + y0, c], [d, x0 - y0]]) + ' 을 만족시키는 실수 ' + X + ', ' + zY + ' 에 대하여 ' + X + zY + ' 의 값은?', a: String(x0 * y0), p: { x: x0, y: y0 },
      hint: '두 행렬이 서로 같으면 같은 자리의 성분이 모두 같아.',
      sol: ['(1, 1) 성분에서 ' + X + ' + ' + zY + ' = ' + (x0 + y0) + ', (2, 2) 성분에서 ' + X + ' ' + M + ' ' + zY + ' = ' + (x0 - y0), '두 식을 더하면 2' + X + ' = ' + 2 * x0 + ' 이므로 ' + X + ' = ' + x0 + ', ' + zY + ' = ' + y0, X + zY + ' = ' + x0 * y0] };
  });
  add('Z2', 'mpow', 2, function () {
    var t = ri(0, 1), A = v('A');
    if (t) { var a = nz(-2, 3), n = ri(5, 10); return { q: '행렬 ' + A + ' = ' + zmt([[1, a], [0, 1]]) + ' 에 대하여 ' + A + sup(n) + ' 의 (1, 2) 성분은?', a: String(n * a), p: { t: 1, a: a, n: n },
      hint: A + sup(2) + ', ' + A + sup(3) + ' 을 직접 구해서 규칙을 찾아.',
      sol: [A + sup(2) + ' = ' + zmt([[1, 2 * a], [0, 1]]) + ', ' + A + sup(3) + ' = ' + zmt([[1, 3 * a], [0, 1]]), '곱할 때마다 (1, 2) 성분이 ' + sg(a) + ' 씩 ' + (a < 0 ? '달라진다.' : '커진다.'), A + sup(n) + ' 의 (1, 2) 성분은 ' + n + ' × ' + pn(a) + ' = ' + sg(n * a)] }; }
    var m = [[nz(-2, 3), nz(-2, 3)], [nz(-2, 3), nz(-2, 3)]], m2 = zmmul(m, m), i = ri(0, 1), j = ri(0, 1);
    return { q: '행렬 ' + A + ' = ' + zmt(m) + ' 에 대하여 ' + A + sup(2) + ' 의 (' + (i + 1) + ', ' + (j + 1) + ') 성분은?', a: String(m2[i][j]), p: { t: 0, m: m, i: i, j: j },
      hint: A + sup(2) + ' 은 ' + A + ' 를 두 번 곱한 거야. 성분을 제곱하는 게 아니야.',
      sol: [A + sup(2) + ' = ' + A + A + ' 이다. ' + A + ' 의 제' + (i + 1) + '행과 ' + A + ' 의 제' + (j + 1) + '열을 곱해서 더한다.', pn(m[i][0]) + ' × ' + pn(m[0][j]) + ' + ' + pn(m[i][1]) + ' × ' + pn(m[1][j]) + ' = ' + sg(m2[i][j])] };
  });
  add('Z2', 'mreal', 1, function () {
    var a = ri(1, 4), b = ri(1, 4), c = pick([2, 3, 5]) * 1000, d = pick([1, 2, 4]) * 1000, val = a * c + b * d;
    return { q: '어느 가게에서 공책은 한 권에 ' + c + '원, 펜은 한 자루에 ' + d + '원이다. 공책 ' + a + '권과 펜 ' + b + '자루의 값을 행렬의 곱 ' + znb(zmt([[a, b]]) + zmt([[c], [d]])) + ' 으로 나타낼 때, 이 곱의 성분은?', a: String(val), p: { a: a, b: b, c: c, d: d },
      hint: '앞 행렬의 행과 뒤 행렬의 열을 차례대로 곱해서 더해.',
      sol: ['행의 성분과 열의 성분을 차례대로 곱해서 더한다.', a + ' × ' + c + ' + ' + b + ' × ' + d + ' = ' + val, '값은 모두 ' + val + '원이다.'] };
  });
  // ── Z3 공통수학2: 교과 내용 전부(2026-12-30 민우 "공통수학1, 2는 모든 교과 내용이 들어가 있어야해.") ──
  function zlin(a, b, c) { var s = (a === 1 ? '' : a === -1 ? M : sg(a)) + X; if (b) s += (b < 0 ? ' ' + M + ' ' : ' + ') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + Yz; if (c) s += pm(c); return s; }   // ax + by + c
  function zcomp(s) { return s + '<sup>C</sup>'; }
  var zF = v('f'), zG = v('g'), zP = v('p'), zQ = v('q');
  var zPA = '<i>A</i>', zPB = '<i>B</i>', zPC = '<i>C</i>';
  add('Z3', 'divp', 1, function () {
    var r = pick([[1, 2], [2, 1], [1, 3], [3, 1], [2, 3], [3, 2]]), m = r[0], n = r[1], t = ri(0, 2), x1 = ri(-4, 3), y1 = ri(-4, 3), dx = nz(-2, 2), dy = nz(-2, 2), AV = v('a'), BV = v('b'), x2, y2, px, py;
    if (t === 2) { m = 1; n = 1; }
    x2 = x1 + (m + n) * dx; y2 = y1 + (m + n) * dy; px = x1 + m * dx; py = y1 + m * dy;
    var fx = fr(m + ' × ' + pn(x2) + ' + ' + n + ' × ' + pn(x1), m + ' + ' + n) + ' = ' + fr(sg(m * x2 + n * x1), String(m + n)) + ' = ' + sg(px), fy = fr(m + ' × ' + pn(y2) + ' + ' + n + ' × ' + pn(y1), m + ' + ' + n) + ' = ' + fr(sg(m * y2 + n * y1), String(m + n)) + ' = ' + sg(py);
    if (t === 0) return { q: '수직선 위의 두 점 ' + zPA + par(sg(x1)) + ', ' + zPB + par(sg(x2)) + ' 에 대하여 선분 ' + zPA + zPB + ' 를 ' + m + ' : ' + n + ' ' + ro(n) + ' 내분하는 점의 좌표는?', a: String(px), p: { t: t, m: m, n: n, x1: x1, x2: x2 },
      hint: '비의 앞의 수 ' + m + jo(m, '은', '는') + ' B 의 좌표에, 뒤의 수 ' + n + jo(n, '은', '는') + ' A 의 좌표에 곱해. 그리고 ' + (m + n) + ro(m + n) + ' 나눠.',
      sol: ['선분 ' + zPA + zPB + ' 를 ' + v('m') + ' : ' + v('n') + ' 으로 내분하는 점의 좌표는 ' + fr(v('m') + X + '<sub>2</sub> + ' + v('n') + X + '<sub>1</sub>', v('m') + ' + ' + v('n')) + ' 이다.', fx] };
    if (t === 2) return { q: '두 점 ' + zPA + zpt(x1, y1) + ', ' + zPB + zpt(x2, y2) + ' 를 이은 선분 ' + zPA + zPB + ' 의 중점의 좌표를 ' + par(AV + ', ' + BV) + ' 라 할 때, ' + AV + ' + ' + BV + ' 의 값은?', a: String(px + py), p: { t: t, x1: x1, y1: y1, x2: x2, y2: y2 },
      hint: '중점의 좌표는 두 점의 좌표의 평균이야. ' + X + ' 좌표끼리, ' + Yz + ' 좌표끼리 더해서 2 로 나눠.',
      sol: [X + ' 좌표: ' + fr(sg(x1) + ' + ' + pn(x2), '2') + ' = ' + sg(px), Yz + ' 좌표: ' + fr(sg(y1) + ' + ' + pn(y2), '2') + ' = ' + sg(py), AV + ' + ' + BV + ' = ' + sg(px) + ' + ' + pn(py) + ' = ' + sg(px + py)] };
    return { q: '두 점 ' + zPA + zpt(x1, y1) + ', ' + zPB + zpt(x2, y2) + ' 에 대하여 선분 ' + zPA + zPB + ' 를 ' + m + ' : ' + n + ' ' + ro(n) + ' 내분하는 점의 좌표를 ' + par(AV + ', ' + BV) + ' 라 할 때, ' + AV + ' + ' + BV + ' 의 값은?', a: String(px + py), p: { t: t, m: m, n: n, x1: x1, y1: y1, x2: x2, y2: y2 },
      hint: X + ' 좌표와 ' + Yz + ' 좌표를 따로 구해. 비의 앞의 수 ' + m + jo(m, '은', '는') + ' B 의 좌표에, 뒤의 수 ' + n + jo(n, '은', '는') + ' A 의 좌표에 곱해.',
      sol: [X + ' 좌표: ' + fx, Yz + ' 좌표: ' + fy, AV + ' + ' + BV + ' = ' + sg(px) + ' + ' + pn(py) + ' = ' + sg(px + py)] };
  });
  add('Z3', 'cent', 1, function () {
    var gx, gy, x1, x2, x3, y1, y2, y3, t = ri(0, 1), AV = v('a'), BV = v('b');
    do { gx = ri(-2, 4); gy = ri(-2, 4); x1 = ri(-4, 5); x2 = ri(-4, 5); y1 = ri(-4, 5); y2 = ri(-4, 5); x3 = 3 * gx - x1 - x2; y3 = 3 * gy - y1 - y2; } while (Math.abs(x3) > 9 || Math.abs(y3) > 9 || (x2 - x1) * (y3 - y1) === (x3 - x1) * (y2 - y1));
    if (t === 0) return { q: '세 점 ' + zPA + zpt(x1, y1) + ', ' + zPB + zpt(x2, y2) + ', ' + zPC + zpt(x3, y3) + ' 을 꼭짓점으로 하는 삼각형 ' + zPA + zPB + zPC + ' 의 무게중심의 좌표를 ' + par(AV + ', ' + BV) + ' 라 할 때, ' + AV + ' + ' + BV + ' 의 값은?', a: String(gx + gy), p: { t: t, x: [x1, x2, x3], y: [y1, y2, y3] },
      hint: '무게중심의 좌표는 세 꼭짓점의 좌표의 평균이야. ' + X + ' 좌표 셋을 더해서 3 으로 나누고, ' + Yz + ' 좌표도 그렇게 해.',
      sol: [X + ' 좌표: ' + fr(sg(x1) + ' + ' + pn(x2) + ' + ' + pn(x3), '3') + ' = ' + fr(sg(3 * gx), '3') + ' = ' + sg(gx), Yz + ' 좌표: ' + fr(sg(y1) + ' + ' + pn(y2) + ' + ' + pn(y3), '3') + ' = ' + fr(sg(3 * gy), '3') + ' = ' + sg(gy), AV + ' + ' + BV + ' = ' + sg(gx) + ' + ' + pn(gy) + ' = ' + sg(gx + gy)] };
    return { q: '세 점 ' + zPA + zpt(x1, y1) + ', ' + zPB + zpt(x2, y2) + ', ' + zPC + par(AV + ', ' + BV) + ' 를 꼭짓점으로 하는 삼각형 ' + zPA + zPB + zPC + ' 의 무게중심의 좌표가 ' + zpt(gx, gy) + ' 일 때, ' + AV + ' + ' + BV + ' 의 값은?', a: String(x3 + y3), p: { t: t, x: [x1, x2, x3], y: [y1, y2, y3] },
      hint: '무게중심의 좌표는 세 꼭짓점의 좌표의 평균이야. 세 좌표의 합이 무게중심의 좌표의 3배가 돼.',
      sol: [X + ' 좌표: ' + fr(sg(x1) + ' + ' + pn(x2) + ' + ' + AV, '3') + ' = ' + sg(gx) + ' 이므로 ' + sg(x1 + x2) + ' + ' + AV + ' = ' + sg(3 * gx), AV + ' = ' + sg(x3), Yz + ' 좌표: ' + fr(sg(y1) + ' + ' + pn(y2) + ' + ' + BV, '3') + ' = ' + sg(gy) + ' 이므로 ' + BV + ' = ' + sg(3 * gy) + ' ' + M + ' ' + pn(y1 + y2) + ' = ' + sg(y3), AV + ' + ' + BV + ' = ' + sg(x3 + y3)] };
  });
  add('Z3', 'pld', 2, function () {
    var T = pick([[3, 4, 5], [4, 3, 5], [3, -4, 5], [4, -3, 5], [5, 12, 13], [12, -5, 13]]), a = T[0], b = T[1], h = T[2], d = ri(1, h === 13 ? 2 : 4), s = pick([1, -1]), t = ri(0, 2), x1 = 0, y1 = 0, c, c2, val;
    var den = rt(a + sup(2) + ' + ' + pn(b) + sup(2)), fm = '점 ' + par(X + '<sub>1</sub>, ' + Yz + '<sub>1</sub>') + ' 과 직선 ' + v('a') + X + ' + ' + v('b') + Yz + ' + ' + v('c') + ' = 0 사이의 거리는 ' + fr('|' + v('a') + X + '<sub>1</sub> + ' + v('b') + Yz + '<sub>1</sub> + ' + v('c') + '|', rt(v('a') + sup(2) + ' + ' + v('b') + sup(2))) + ' 이다.';
    if (t === 0) { c = s * d * h; return { q: '원점과 직선 ' + zlin(a, b, c) + ' = 0 사이의 거리는?', a: String(d), p: { t: t, a: a, b: b, c: c },
      hint: '원점은 (0, 0) 이야. 공식의 분자에는 상수항의 절댓값만 남아.',
      sol: [fm, fr('|' + sg(c) + '|', den) + ' = ' + fr(String(d * h), String(h)) + ' = ' + d] }; }
    do { x1 = ri(-3, 3); y1 = ri(-3, 3); c = s * d * h - (a * x1 + b * y1); } while (Math.abs(c) > 30 || c === 0 || (x1 === 0 && y1 === 0));
    val = a * x1 + b * y1 + c;
    var num = '|' + a + ' × ' + pn(x1) + (b < 0 ? ' ' + M + ' ' : ' + ') + Math.abs(b) + ' × ' + pn(y1) + pm(c) + '|';
    if (t === 1) return { q: '점 ' + zpt(x1, y1) + ' 과 직선 ' + zlin(a, b, c) + ' = 0 사이의 거리는?', a: String(d), p: { t: t, a: a, b: b, c: c, x1: x1, y1: y1 },
      hint: '직선의 식의 좌변에 점의 좌표를 넣고 절댓값을 씌워. 그 값을 ' + den + ' 로 나눠.',
      sol: [fm, fr(num, den) + ' = ' + fr('|' + sg(val) + '|', String(h)) + ' = ' + d] };
    c2 = -(a * x1 + b * y1);
    return { q: '평행한 두 직선 ' + zlin(a, b, c2) + ' = 0, ' + zlin(a, b, c) + ' = 0 사이의 거리는?', a: String(d), p: { t: t, a: a, b: b, c: c, c2: c2, x1: x1, y1: y1 },
      hint: '한 직선 위의 점을 하나 잡아. 그 점과 다른 직선 사이의 거리가 답이야. 점 ' + zpt(x1, y1) + ' 이 첫째 직선 위에 있어.',
      sol: ['평행한 두 직선 사이의 거리는 한 직선 위의 한 점과 다른 직선 사이의 거리와 같다.', '점 ' + zpt(x1, y1) + ' 은 직선 ' + zlin(a, b, c2) + ' = 0 위의 점이다.', '이 점과 직선 ' + zlin(a, b, c) + ' = 0 사이의 거리는 ' + fr(num, den) + ' = ' + fr('|' + sg(val) + '|', String(h)) + ' = ' + d] };
  });
  add('Z3', 'ctl', 2, function () {
    var T = pick([[3, 4, 5], [4, 3, 5], [3, -4, 5], [4, -3, 5], [5, 12, 13]]), a = T[0], b = T[1], h = T[2], t = ri(0, 1), r = ri(1, h === 13 ? 2 : 4), K = v('k'), RV = v('r'), DV = v('d');
    if (t === 0) return { q: '원 ' + zX2 + ' + ' + zY2 + ' = ' + r * r + ' 과 직선 ' + zlin(a, b, 0) + ' + ' + K + ' = 0 이 접하도록 하는 양수 ' + K + ' 의 값은?', a: String(r * h), p: { t: t, a: a, b: b, r: r },
      hint: '접하면 원의 중심과 직선 사이의 거리가 반지름의 길이와 같아. 중심은 원점이고 반지름의 길이는 ' + r + jo(r, '이야.', '야.'),
      sol: ['원의 중심은 원점, 반지름의 길이는 ' + r + jo(r, '이다.', '다.'), '원점과 직선 사이의 거리는 ' + fr('|' + K + '|', rt(a + sup(2) + ' + ' + pn(b) + sup(2))) + ' = ' + fr('|' + K + '|', String(h)), '접하면 이 거리가 ' + r + jo(r, '과', '와') + ' 같다. |' + K + '| = ' + r * h + ' 이고 ' + K + ' 가 양수이므로 ' + K + ' = ' + r * h] };
    var p, q, dd, c, s = pick([1, -1]), val; r = ri(2, 4);
    do { p = ri(-3, 3); q = ri(-3, 3); dd = r + pick([-1, 0, 1]); c = s * dd * h - (a * p + b * q); } while (Math.abs(c) > 40 || c === 0);
    val = a * p + b * q + c;
    var cir = (p ? zsq(poly([-p, 1])) : zX2) + ' + ' + (q ? zsq(poly([-q, 1], Yz)) : zY2) + ' = ' + r * r, ans = dd < r ? 2 : dd === r ? 1 : 0;
    return { q: '원 ' + cir + ' 과 직선 ' + zlin(a, b, c) + ' = 0 이 만나는 점의 개수는?', a: String(ans), p: { t: t, a: a, b: b, c: c, p: p, q: q, r: r },
      hint: '원의 중심 ' + zpt(p, q) + ' 과 직선 사이의 거리 ' + DV + ' 를 구해서 반지름의 길이 ' + r + jo(r, '과', '와') + ' 견줘.',
      sol: ['원의 중심은 ' + zpt(p, q) + ', 반지름의 길이는 ' + RV + ' = ' + r + jo(r, '이다.', '다.'), '중심과 직선 사이의 거리 ' + DV + ' 를 구한다.', DV + ' = ' + fr('|' + a + ' × ' + pn(p) + (b < 0 ? ' ' + M + ' ' : ' + ') + Math.abs(b) + ' × ' + pn(q) + pm(c) + '|', rt(a + sup(2) + ' + ' + pn(b) + sup(2))) + ' = ' + fr('|' + sg(val) + '|', String(h)) + ' = ' + dd, DV + (dd < r ? ' &lt; ' : dd === r ? ' = ' : ' &gt; ') + RV + ' 이므로 ' + (ans === 2 ? '서로 다른 두 점에서 만난다. 2개' : ans === 1 ? '한 점에서 만난다(접한다). 1개' : '만나지 않는다. 0개')] };
  });
  add('Z3', 'tanl', 2, function () {
    var t = ri(0, 1), AV = v('a'), BV = v('b');
    if (t === 0) { var P = pick([[25, 3, 4], [25, 4, 3], [10, 1, 3], [10, 3, 1], [5, 1, 2], [5, 2, 1], [13, 2, 3], [13, 3, 2], [20, 2, 4], [20, 4, 2]]), r2 = P[0], x1 = P[1] * pick([1, -1]), y1 = P[2] * pick([1, -1]);
      return { q: '원 ' + zX2 + ' + ' + zY2 + ' = ' + r2 + ' 위의 점 ' + zpt(x1, y1) + ' 에서의 접선의 방정식을 ' + AV + X + ' + ' + BV + Yz + ' = ' + r2 + ' 라 할 때, 상수 ' + AV + ', ' + BV + ' 에 대하여 ' + AV + ' + ' + BV + ' 의 값은?', a: String(x1 + y1), p: { t: t, r2: r2, x1: x1, y1: y1 },
        hint: '원 ' + zX2 + ' + ' + zY2 + ' = ' + v('r') + sup(2) + ' 위의 점 ' + par(X + '<sub>1</sub>, ' + Yz + '<sub>1</sub>') + ' 에서의 접선은 ' + X + '<sub>1</sub>' + X + ' + ' + Yz + '<sub>1</sub>' + Yz + ' = ' + v('r') + sup(2) + ' 이야. 접점의 좌표가 그대로 계수가 돼.',
        sol: ['원 ' + zX2 + ' + ' + zY2 + ' = ' + v('r') + sup(2) + ' 위의 점 ' + par(X + '<sub>1</sub>, ' + Yz + '<sub>1</sub>') + ' 에서의 접선의 방정식은 ' + X + '<sub>1</sub>' + X + ' + ' + Yz + '<sub>1</sub>' + Yz + ' = ' + v('r') + sup(2) + ' 이다.', '접점이 ' + zpt(x1, y1) + ' 이므로 접선은 ' + zlin(x1, y1, 0) + ' = ' + r2, AV + ' = ' + sg(x1) + ', ' + BV + ' = ' + sg(y1) + ' 이므로 ' + AV + ' + ' + BV + ' = ' + sg(x1 + y1)] }; }
    var Q2 = pick([[5, 2, 5], [2, 1, 2], [10, 3, 10], [8, 1, 4], [20, 2, 10], [18, 1, 6], [45, 2, 15]]), m = Q2[1] * pick([1, -1]), K = v('k');
    return { q: '원 ' + zX2 + ' + ' + zY2 + ' = ' + Q2[0] + ' 에 접하고 기울기가 ' + sg(m) + ' 인 직선의 방정식이 ' + Yz + ' = ' + (m === 1 ? '' : m === -1 ? M : sg(m)) + X + ' + ' + K + ' 일 때, 양수 ' + K + ' 의 값은?', a: String(Q2[2]), p: { t: t, r2: Q2[0], m: m },
      hint: '원 ' + zX2 + ' + ' + zY2 + ' = ' + v('r') + sup(2) + ' 에 접하고 기울기가 ' + v('m') + ' 인 직선은 ' + Yz + ' = ' + v('m') + X + ' ± ' + v('r') + rt(v('m') + sup(2) + ' + 1') + ' 이야.',
      sol: ['원 ' + zX2 + ' + ' + zY2 + ' = ' + v('r') + sup(2) + ' 에 접하고 기울기가 ' + v('m') + ' 인 직선의 방정식은 ' + Yz + ' = ' + v('m') + X + ' ± ' + v('r') + rt(v('m') + sup(2) + ' + 1') + ' 이다.', v('r') + ' = ' + rt(Q2[0]) + ', ' + v('m') + ' = ' + sg(m) + ' 이므로 ' + v('r') + rt(v('m') + sup(2) + ' + 1') + ' = ' + rt(Q2[0]) + ' × ' + rt(m * m + 1) + ' = ' + rt(Q2[0] * (m * m + 1)) + ' = ' + Q2[2], K + ' 가 양수이므로 ' + K + ' = ' + Q2[2]] };
  });
  add('Z3', 'chord', 2, function () {
    var P = pick([[5, 3, 4], [5, 4, 3], [10, 6, 8], [10, 8, 6], [13, 5, 12], [13, 12, 5]]), r = P[0], d = P[1], hf = P[2], t = ri(0, 2), s = pick([1, -1]), ln, dl;
    if (t === 0) { ln = (R() < .5 ? Yz : X) + ' = ' + sg(s * d); dl = '원의 중심 (0, 0) 과 직선 ' + ln + ' 사이의 거리는 ' + d + jo(d, '이다.', '다.'); }
    else if (t === 1) { var T = pick([[3, 4], [4, 3], [3, -4], [4, -3]]); ln = zlin(T[0], T[1], s * 5 * d) + ' = 0'; dl = '원의 중심 (0, 0) 과 직선 사이의 거리는 ' + fr('|' + sg(s * 5 * d) + '|', rt(T[0] + sup(2) + ' + ' + pn(T[1]) + sup(2))) + ' = ' + fr(String(5 * d), '5') + ' = ' + d; }
    else return { q: '반지름의 길이가 ' + r + ' 인 원이 있다. 원의 중심에서 거리가 ' + d + ' 인 직선이 이 원과 만나서 생기는 현의 길이는?', a: String(2 * hf), p: { t: t, r: r, d: d },
      hint: '원의 중심에서 현에 내린 수선은 현을 이등분해. 반지름, 수선, 현의 절반으로 직각삼각형이 생겨.',
      sol: ['원의 중심에서 현에 내린 수선은 현을 이등분한다.', '현의 절반은 ' + rt(r + sup(2) + ' ' + M + ' ' + d + sup(2)) + ' = ' + rt(hf * hf) + ' = ' + hf, '현의 길이는 2 × ' + hf + ' = ' + 2 * hf] };
    return { q: '원 ' + zX2 + ' + ' + zY2 + ' = ' + r * r + ' 과 직선 ' + ln + ' 이 만나서 생기는 현의 길이는?', a: String(2 * hf), p: { t: t, r: r, d: d, s: s },
      hint: '먼저 원의 중심과 직선 사이의 거리를 구해. 그 거리와 반지름, 현의 절반으로 직각삼각형이 생겨.',
      sol: ['반지름의 길이는 ' + r + jo(r, '이다.', '다.') + ' ' + dl, '현의 절반은 ' + rt(r + sup(2) + ' ' + M + ' ' + d + sup(2)) + ' = ' + rt(hf * hf) + ' = ' + hf, '현의 길이는 2 × ' + hf + ' = ' + 2 * hf] };
  });
  add('Z3', 'truth', 1, function () {
    var n = pick([8, 9, 10]), C = pick([['d', 6], ['d', 8], ['d', 12], ['d', 18], ['d', 20], ['m', 2], ['m', 3], ['m', 4], ['p', 0]]), neg = R() < .5, U = upto(1, n), ok = function (x) { return C[0] === 'd' ? C[1] % x === 0 : C[0] === 'm' ? x % C[1] === 0 : [2, 3, 5, 7].indexOf(x) >= 0; }, In = [], Out = [];
    U.forEach(function (s) { (ok(+s) ? In : Out).push(s); });
    var cd = C[0] === 'd' ? X + ' 는 ' + C[1] + ' 의 약수이다.' : C[0] === 'm' ? X + ' 는 ' + C[1] + ' 의 배수이다.' : X + ' 는 소수이다.', ans = neg ? Out.length : In.length;
    return { q: '전체집합 U = {' + U.join(', ') + '} 에 대하여 조건 ' + zP + ' 가 “' + cd + '” 일 때, 조건 ' + (neg ? '~' + zP : zP) + ' 의 진리집합의 원소의 개수는?', a: String(ans), p: { n: n, c: C, neg: neg ? 1 : 0 },
      hint: '전체집합의 원소를 하나씩 넣어 봐. ' + (neg ? '~' + zP + ' 는 ' + zP + ' 의 부정이니까, 조건에 맞지 않는 원소를 세면 돼.' : '조건이 참이 되는 원소만 모은 것이 진리집합이야.'),
      sol: [zP + ' 의 진리집합은 {' + In.join(', ') + '} 이다.'].concat(neg ? ['~' + zP + ' 의 진리집합은 그 여집합 {' + Out.join(', ') + '} 이다.', '원소의 개수는 ' + ans] : ['원소의 개수는 ' + ans]) };
  });
  add('Z3', 'incl', 2, function () {
    var t = ri(0, 2), AV = v('a'), c = ri(-3, 6), lo = ri(-4, 1), hi = lo + ri(2, 6), m = ri(2, 6), n = ri(2, 6), base = '명제 ' + zP + ' → ' + zQ + ' 가 참이려면 ' + zP + ' 의 진리집합이 ' + zQ + ' 의 진리집합의 부분집합이어야 한다.';
    while (t === 2 && m === n) n = ri(2, 6);
    if (t === 0) return { q: '두 조건 ' + zP + ': ' + X + ' ≥ ' + AV + ', ' + zQ + ': ' + X + ' &gt; ' + sg(c) + ' 에 대하여 명제 ' + zP + ' → ' + zQ + ' 가 참이 되도록 하는 정수 ' + AV + ' 의 최솟값은?', a: String(c + 1), p: { t: t, c: c },
      hint: X + ' ≥ ' + AV + ' 인 수가 모두 ' + sg(c) + ' 보다 커야 해. 수직선에 그려 봐. ' + AV + ' 자신도 ' + sg(c) + ' 보다 커야 해.',
      sol: [base, X + ' ≥ ' + AV + ' 인 범위가 ' + X + ' &gt; ' + sg(c) + ' 인 범위 안에 들어가려면 ' + AV + ' &gt; ' + sg(c) + ' 이어야 한다.', '정수 ' + AV + ' 의 최솟값은 ' + sg(c + 1)] };
    if (t === 1) return { q: '두 조건 ' + zP + ': ' + sg(lo) + ' ≤ ' + X + ' ≤ ' + sg(hi) + ', ' + zQ + ': ' + X + ' ≤ ' + AV + ' 에 대하여 명제 ' + zP + ' → ' + zQ + ' 가 참이 되도록 하는 실수 ' + AV + ' 의 최솟값은?', a: String(hi), p: { t: t, lo: lo, hi: hi },
      hint: sg(lo) + ' 부터 ' + sg(hi) + ' 까지의 수가 모두 ' + AV + ' 이하여야 해. 가장 큰 수 ' + sg(hi) + ' 만 보면 돼.',
      sol: [base, sg(lo) + ' ≤ ' + X + ' ≤ ' + sg(hi) + ' 인 범위가 ' + X + ' ≤ ' + AV + ' 인 범위 안에 들어가려면 ' + AV + ' ≥ ' + sg(hi) + ' 이어야 한다.', AV + ' 의 최솟값은 ' + sg(hi)] };
    return { q: '두 조건 ' + zP + ': |' + X + '| ≤ ' + AV + ', ' + zQ + ': ' + sg(-m) + ' ≤ ' + X + ' ≤ ' + n + ' 에 대하여 명제 ' + zP + ' → ' + zQ + ' 가 참이 되도록 하는 자연수 ' + AV + ' 의 최댓값은?', a: String(Math.min(m, n)), p: { t: t, m: m, n: n },
      hint: '|' + X + '| ≤ ' + AV + ' 는 ' + M + AV + ' ≤ ' + X + ' ≤ ' + AV + ' 야. 이 범위가 ' + sg(-m) + ' 부터 ' + n + ' 까지의 범위 안에 들어가야 해.',
      sol: [base, '|' + X + '| ≤ ' + AV + ' 는 ' + M + AV + ' ≤ ' + X + ' ≤ ' + AV + ' 이다.', sg(-m) + ' ≤ ' + M + AV + ' 이고 ' + AV + ' ≤ ' + n + ' 이어야 하므로 ' + AV + ' ≤ ' + m + ' 이고 ' + AV + ' ≤ ' + n + ' 이다.', '자연수 ' + AV + ' 의 최댓값은 ' + Math.min(m, n)] };
  });
  add('Z3', 'quant', 2, function () {
    var t = ri(0, 2), K = v('k'), n = t === 2 ? ri(3, 5) : 5, U = upto(1, n).join(', '), c;
    if (t === 0) { c = ri(3, 8); return { q: '전체집합 U = {' + U + '} 에 대하여 명제 “모든 ' + X + ' 에 대하여 ' + X + ' + ' + K + ' ≥ ' + c + ' 이다.” 가 참이 되도록 하는 정수 ' + K + ' 의 최솟값은?', a: String(c - 1), p: { t: t, c: c },
      hint: '“모든” 이 붙으면 전체집합의 원소가 하나도 빠짐없이 만족시켜야 해. 가장 작은 원소 1 이 만족시키면 나머지도 다 만족시켜.',
      sol: ['모든 원소가 만족시켜야 한다. ' + X + ' + ' + K + ' 가 가장 작을 때는 ' + X + ' = 1 일 때다.', '1 + ' + K + ' ≥ ' + c + ' 이므로 ' + K + ' ≥ ' + (c - 1), '정수 ' + K + ' 의 최솟값은 ' + (c - 1)] }; }
    if (t === 1) { c = ri(7, 12); return { q: '전체집합 U = {' + U + '} 에 대하여 명제 “어떤 ' + X + ' 에 대하여 ' + X + ' + ' + K + ' ≥ ' + c + ' 이다.” 가 참이 되도록 하는 정수 ' + K + ' 의 최솟값은?', a: String(c - 5), p: { t: t, c: c },
      hint: '“어떤” 이 붙으면 만족시키는 원소가 하나만 있어도 참이야. 가장 큰 원소 5 가 만족시키는지만 보면 돼.',
      sol: ['만족시키는 원소가 하나라도 있으면 된다. ' + X + ' + ' + K + ' 가 가장 클 때는 ' + X + ' = 5 일 때다.', '5 + ' + K + ' ≥ ' + c + ' 이므로 ' + K + ' ≥ ' + (c - 5), '정수 ' + K + ' 의 최솟값은 ' + (c - 5)] }; }
    return { q: '전체집합 U = {' + U + '} 에 대하여 명제 “모든 ' + X + ' 에 대하여 ' + zX2 + ' ≤ ' + K + ' 이다.” 가 참이 되도록 하는 자연수 ' + K + ' 의 최솟값은?', a: String(n * n), p: { t: t, n: n },
      hint: '“모든” 이 붙으면 전체집합의 원소가 하나도 빠짐없이 만족시켜야 해. ' + zX2 + ' 이 가장 큰 원소 ' + n + ' 이 만족시키면 나머지도 다 만족시켜.',
      sol: ['모든 원소가 만족시켜야 한다. ' + zX2 + ' 이 가장 클 때는 ' + X + ' = ' + n + ' 일 때다.', n + sup(2) + ' = ' + n * n + ' ≤ ' + K + ' 이어야 한다.', '자연수 ' + K + ' 의 최솟값은 ' + n * n] };
  });
  add('Z3', 'suff', 2, function () {
    var t = ri(0, 2), AV = v('a'), r1, r2, c = ri(-3, 6), k = ri(2, 7);
    if (t === 0) { do { r1 = ri(-4, 5); r2 = ri(-4, 5); } while (r1 >= r2 || r1 + r2 === 0);
      return { q: '두 조건 ' + zP + ': ' + X + ' = ' + AV + ', ' + zQ + ': ' + poly([r1 * r2, -(r1 + r2), 1]) + ' = 0 에 대하여 ' + zP + ' 가 ' + zQ + ' 이기 위한 충분조건이 되도록 하는 모든 실수 ' + AV + ' 의 값의 합은?', a: String(r1 + r2), p: { t: t, r1: r1, r2: r2 },
        hint: zP + ' 가 ' + zQ + ' 이기 위한 충분조건이면 명제 ' + zP + ' → ' + zQ + ' 가 참이야. ' + X + ' = ' + AV + ' 가 방정식의 근이어야 해.',
        sol: [zP + ' 가 ' + zQ + ' 이기 위한 충분조건이면 ' + zP + ' 의 진리집합 {' + AV + '} 가 ' + zQ + ' 의 진리집합의 부분집합이다.', poly([r1 * r2, -(r1 + r2), 1]) + ' = ' + lf(r1) + lf(r2) + ' = 0 이므로 ' + zQ + ' 의 진리집합은 {' + sg(r1) + ', ' + sg(r2) + '} 이다.', AV + ' = ' + sg(r1) + ' 또는 ' + AV + ' = ' + sg(r2) + ' 이므로 합은 ' + sg(r1 + r2)] }; }
    if (t === 1) return { q: '두 조건 ' + zP + ': ' + X + ' &gt; ' + AV + ', ' + zQ + ': ' + X + ' &gt; ' + sg(c) + ' 에 대하여 ' + zP + ' 가 ' + zQ + ' 이기 위한 필요조건이 되도록 하는 실수 ' + AV + ' 의 최댓값은?', a: String(c), p: { t: t, c: c },
      hint: zP + ' 가 ' + zQ + ' 이기 위한 필요조건이면 명제 ' + zQ + ' → ' + zP + ' 가 참이야. 화살표의 방향을 조심해. ' + zQ + ' 의 범위가 ' + zP + ' 의 범위 안에 들어가야 해.',
      sol: [zP + ' 가 ' + zQ + ' 이기 위한 필요조건이면 ' + zQ + ' → ' + zP + ' 가 참이다. ' + zQ + ' 의 진리집합이 ' + zP + ' 의 진리집합의 부분집합이다.', X + ' &gt; ' + sg(c) + ' 인 범위가 ' + X + ' &gt; ' + AV + ' 인 범위 안에 들어가려면 ' + AV + ' ≤ ' + sg(c) + ' 이어야 한다.', AV + ' 의 최댓값은 ' + sg(c)] };
    return { q: '두 조건 ' + zP + ': ' + zX2 + ' = ' + k * k + ', ' + zQ + ': ' + X + ' = ' + AV + ' 에 대하여 ' + zP + ' 가 ' + zQ + ' 이기 위한 필요조건이 되도록 하는 양수 ' + AV + ' 의 값은?', a: String(k), p: { t: t, k: k },
      hint: zP + ' 가 ' + zQ + ' 이기 위한 필요조건이면 명제 ' + zQ + ' → ' + zP + ' 가 참이야. ' + X + ' = ' + AV + ' 이면 ' + zX2 + ' = ' + k * k + ' 이어야 해.',
      sol: [zP + ' 가 ' + zQ + ' 이기 위한 필요조건이면 ' + zQ + ' → ' + zP + ' 가 참이다. ' + zQ + ' 의 진리집합 {' + AV + '} 가 ' + zP + ' 의 진리집합의 부분집합이다.', zX2 + ' = ' + k * k + ' 에서 ' + zP + ' 의 진리집합은 {' + sg(-k) + ', ' + k + '} 이다.', AV + ' 가 양수이므로 ' + AV + ' = ' + k] };
  });
  add('Z3', 'amgm', 2, function () {
    var t = ri(0, 3), k = ri(2, 6), AV = v('a'), BV = v('b'), P;
    if (t === 0) return { q: X + ' &gt; 0 일 때, ' + X + ' + ' + fr(String(k * k), X) + ' 의 최솟값은?', a: String(2 * k), p: { t: t, k: k },
      hint: '두 양수의 합이 나오면 산술평균과 기하평균의 관계를 써. 두 수를 곱하면 ' + X + ' 가 약분돼서 ' + k * k + ' 만 남아.',
      sol: [X + ' &gt; 0, ' + fr(String(k * k), X) + ' &gt; 0 이므로 산술평균과 기하평균의 관계를 쓴다.', X + ' + ' + fr(String(k * k), X) + ' ≥ 2' + rt(X + ' × ' + fr(String(k * k), X)) + ' = 2' + rt(k * k) + ' = ' + 2 * k, '등호는 ' + X + ' = ' + fr(String(k * k), X) + ', 곧 ' + X + ' = ' + k + ' 일 때 성립한다. 최솟값은 ' + 2 * k] };
    if (t === 1) return { q: AV + ' &gt; 0, ' + BV + ' &gt; 0 이고 ' + AV + ' + ' + BV + ' = ' + 2 * k + ' 일 때, ' + AV + BV + ' 의 최댓값은?', a: String(k * k), p: { t: t, k: k },
      hint: '합이 정해져 있으면 두 수가 같을 때 곱이 가장 커. ' + fr(AV + ' + ' + BV, '2') + ' ≥ ' + rt(AV + BV) + ' 에 합을 넣어 봐.',
      sol: [fr(AV + ' + ' + BV, '2') + ' ≥ ' + rt(AV + BV) + ' 에 ' + AV + ' + ' + BV + ' = ' + 2 * k + ' 를 넣으면 ' + k + ' ≥ ' + rt(AV + BV), '양변을 제곱하면 ' + AV + BV + ' ≤ ' + k * k, '등호는 ' + AV + ' = ' + BV + ' = ' + k + ' 일 때 성립한다. 최댓값은 ' + k * k] };
    if (t === 2) return { q: AV + ' &gt; 0, ' + BV + ' &gt; 0 이고 ' + AV + BV + ' = ' + k * k + ' 일 때, ' + AV + ' + ' + BV + ' 의 최솟값은?', a: String(2 * k), p: { t: t, k: k },
      hint: '곱이 정해져 있으면 두 수가 같을 때 합이 가장 작아. ' + AV + ' + ' + BV + ' ≥ 2' + rt(AV + BV) + ' 에 곱을 넣어 봐.',
      sol: [AV + ' + ' + BV + ' ≥ 2' + rt(AV + BV) + ' = 2' + rt(k * k) + ' = ' + 2 * k, '등호는 ' + AV + ' = ' + BV + ' = ' + k + ' 일 때 성립한다. 최솟값은 ' + 2 * k] };
    P = pick([[4, 9, 12], [9, 4, 12], [2, 8, 8], [4, 1, 4], [9, 1, 6], [3, 12, 12], [4, 25, 20]]);
    return { q: X + ' &gt; 0 일 때, ' + P[0] + X + ' + ' + fr(String(P[1]), X) + ' 의 최솟값은?', a: String(P[2]), p: { t: t, a: P[0], b: P[1] },
      hint: '두 양수 ' + P[0] + X + ' 와 ' + fr(String(P[1]), X) + ' 에 산술평균과 기하평균의 관계를 써. 곱하면 ' + X + ' 가 약분돼.',
      sol: [P[0] + X + ' &gt; 0, ' + fr(String(P[1]), X) + ' &gt; 0 이므로 산술평균과 기하평균의 관계를 쓴다.', P[0] + X + ' + ' + fr(String(P[1]), X) + ' ≥ 2' + rt(P[0] + X + ' × ' + fr(String(P[1]), X)) + ' = 2' + rt(P[0] * P[1]) + ' = ' + P[2], '등호는 ' + P[0] + X + ' = ' + fr(String(P[1]), X) + ' 일 때 성립한다. 최솟값은 ' + P[2]] };
  });
  add('Z3', 'dmg', 1, function () {
    var t = ri(0, 2), c = ri(1, 4), a = c + ri(1, 5), b = c + ri(1, 5), un = a + b - c, u = un + ri(2, 8), N = v('n'), nU = N + '(U)', AcBc = zcomp('A') + ' ∩ ' + zcomp('B'), AcuBc = zcomp('A') + ' ∪ ' + zcomp('B');
    if (t === 0) return { q: '전체집합 U 의 두 부분집합 A, B 에 대하여 ' + nU + ' = ' + u + ', ' + N + '(A ∪ B) = ' + un + ' 일 때, ' + N + par(AcBc) + ' 의 값은?', a: String(u - un), p: { t: t, u: u, un: un },
      hint: '드모르간의 법칙으로 ' + AcBc + ' = ' + zcomp('(A ∪ B)') + ' 야. 전체에서 합집합을 빼면 돼.',
      sol: ['드모르간의 법칙에 따라 ' + AcBc + ' = ' + zcomp('(A ∪ B)') + ' 이다.', N + par(zcomp('(A ∪ B)')) + ' = ' + nU + ' ' + M + ' ' + N + '(A ∪ B) = ' + u + ' ' + M + ' ' + un + ' = ' + (u - un)] };
    if (t === 1) return { q: '전체집합 U 의 두 부분집합 A, B 에 대하여 ' + nU + ' = ' + u + ', ' + N + '(A ∩ B) = ' + c + ' 일 때, ' + N + par(AcuBc) + ' 의 값은?', a: String(u - c), p: { t: t, u: u, c: c },
      hint: '드모르간의 법칙으로 ' + AcuBc + ' = ' + zcomp('(A ∩ B)') + ' 야. 전체에서 교집합을 빼면 돼.',
      sol: ['드모르간의 법칙에 따라 ' + AcuBc + ' = ' + zcomp('(A ∩ B)') + ' 이다.', N + par(zcomp('(A ∩ B)')) + ' = ' + nU + ' ' + M + ' ' + N + '(A ∩ B) = ' + u + ' ' + M + ' ' + c + ' = ' + (u - c)] };
    return { q: '전체집합 U 의 두 부분집합 A, B 에 대하여 ' + nU + ' = ' + u + ', ' + N + '(A) = ' + a + ', ' + N + '(B) = ' + b + ', ' + N + '(A ∩ B) = ' + c + ' 일 때, ' + N + par(AcBc) + ' 의 값은?', a: String(u - un), p: { t: t, u: u, a: a, b: b, c: c },
      hint: '먼저 ' + N + '(A ∪ B) 를 구해. 그다음 드모르간의 법칙으로 ' + AcBc + ' = ' + zcomp('(A ∪ B)') + ' 를 써.',
      sol: [N + '(A ∪ B) = ' + a + ' + ' + b + ' ' + M + ' ' + c + ' = ' + un, '드모르간의 법칙에 따라 ' + AcBc + ' = ' + zcomp('(A ∪ B)') + ' 이다.', u + ' ' + M + ' ' + un + ' = ' + (u - un)] };
  });
  add('Z3', 'ftype', 1, function () {
    var t = ri(0, 1), XS = [1, 2, 3], c, a, b;
    if (t === 0) { c = pick(XS); a = pick(XS); b = pick(XS); var b0 = pick(XS.filter(function (x) { return x !== b; }));
      return { q: '집합 X = {1, 2, 3} 에 대하여 X 에서 X 로의 두 함수 ' + zF + ', ' + zG + ' 가 있다. ' + zF + ' 는 항등함수이고 ' + zG + ' 는 상수함수이다. ' + zG + par(String(b0)) + ' = ' + c + ' 일 때, ' + zF + par(String(a)) + ' + ' + zG + par(String(b)) + ' 의 값은?', a: String(a + c), p: { t: t, a: a, b: b, c: c },
        hint: '항등함수는 넣은 수가 그대로 나와. 상수함수는 무엇을 넣어도 같은 값이 나와.',
        sol: [zF + ' 는 항등함수이므로 ' + zF + par(String(a)) + ' = ' + a, zG + ' 는 상수함수이고 ' + zG + par(String(b0)) + ' = ' + c + ' 이므로 ' + zG + par(String(b)) + ' = ' + c, a + ' + ' + c + ' = ' + (a + c)] }; }
    var lo = ri(4, 6), Y = [lo, lo + 1, lo + 2], pm3 = pick([[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]]), ask = ri(0, 2), giv = XS.filter(function (x, i) { return i !== ask; });
    return { q: '두 집합 X = {1, 2, 3}, Y = {' + Y.join(', ') + '} 에 대하여 X 에서 Y 로의 함수 ' + zF + ' 가 일대일대응이다. ' + giv.map(function (x) { return zF + par(String(x)) + ' = ' + Y[pm3[x - 1]]; }).join(', ') + ' 일 때, ' + zF + par(String(ask + 1)) + ' 의 값은?', a: String(Y[pm3[ask]]), p: { t: t, lo: lo, pm: pm3, ask: ask },
      hint: '일대일대응이면 Y 의 원소가 하나도 겹치지 않고 하나도 남지 않아. 아직 안 쓴 원소를 찾아.',
      sol: ['일대일대응이면 X 의 서로 다른 원소가 Y 의 서로 다른 원소로 가고, Y 에 남는 원소가 없다.', 'Y 의 원소 가운데 ' + giv.map(function (x) { return Y[pm3[x - 1]]; }).join(', ') + ' 는 이미 쓰였다.', '남은 원소는 ' + Y[pm3[ask]] + ' 이므로 ' + zF + par(String(ask + 1)) + ' = ' + Y[pm3[ask]]] };
  });
  // ── Z3 공통수학2 보충(2026-12-30 민우 "파일 참고해서 교과서에 있는 모든 개념과 유형은 다뤄져야해." "일단 쭉 채워나가") ──
  var zCc = v('c'), zRr = v('r'), zH = v('h'), zNn = v('n'), zFi = zF + sup(M + '1'), zGi = zG + sup(M + '1');
  function zcir(a, b, r2) { return (a ? zsq(poly([-a, 1])) : zX2) + ' + ' + (b ? zsq(poly([-b, 1], Yz)) : zY2) + ' = ' + r2; }
  function zNP(nm, x, y) { return '<i>' + nm + '</i>' + zpt(x, y); }
  function zSG(s) { return s.split('').map(function (c) { return c === '′' ? c : '<i>' + c + '</i>'; }).join(''); }
  function zmc(m) { return m === 1 ? '' : m === -1 ? M : sg(m); }                // 계수: 1 은 안 쓰고 −1 은 − 만
  function zlst(a, b) { return dotted(upto(a, b, sg), ', ', 2); }               // a, a+1, …, b
  function zabsn(a, x, b, y, c) { return '|' + (x === 0 && y === 0 ? sg(c) : a + ' × ' + pn(x) + (b < 0 ? ' ' + M + ' ' : ' + ') + Math.abs(b) + ' × ' + pn(y) + (c ? zpm(c) : '')) + '|'; }

  add('Z3', 'ltwo', 1, function () {
    var t = ri(0, 1), m = nz(-3, 3), x1, x2, b, c = 0, y1, y2;
    do { x1 = nz(-3, 3); x2 = nz(-3, 3); if (t) { c = nz(-4, 4); b = -m * c; } else b = ri(-5, 5); } while (x1 === x2 || (t && (x1 === c || x2 === c)));
    y1 = m * x1 + b; y2 = m * x2 + b;
    return { q: '두 점 ' + zpt(x1, y1) + ', ' + zpt(x2, y2) + ' ' + jo(y2, '을', '를') + ' 지나는 직선의 ' + (t ? X : Yz) + '절편은?', a: String(t ? c : b), p: { t: t, x1: x1, y1: y1, x2: x2, y2: y2 },
      hint: '먼저 두 점으로 기울기를 구해. 그다음 한 점의 좌표를 넣어 직선의 방정식을 세워.',
      sol: ['기울기: ' + fr(sg(y2) + ' ' + M + ' ' + zn(y1), sg(x2) + ' ' + M + ' ' + zn(x1)) + ' = ' + fr(sg(y2 - y1), sg(x2 - x1)) + ' = ' + sg(m),
        '점 ' + zpt(x1, y1) + ' ' + jo(y1, '을', '를') + ' 지나고 기울기가 ' + sg(m) + ' 인 직선: ' + Yz + (y1 ? zpm(-y1) : '') + ' = ' + zmc(m) + lf(x1),
        '정리하면 ' + Yz + ' = ' + poly([b, m]),
        t ? Yz + ' = 0 을 넣으면 ' + X + ' = ' + sg(c) + ' 이다. ' + X + '절편은 ' + sg(c) : X + ' = 0 을 넣으면 ' + Yz + ' = ' + sg(b) + ' 이다. ' + Yz + '절편은 ' + sg(b)] };
  });
  add('Z3', 'lcoef', 2, function () {
    var t = ri(0, 1), a1, a2, b2, c1, c2, k, pa = v('a') + '′', pb = v('b') + '′', pc = v('c') + '′';
    do { a1 = ri(1, 4); a2 = ri(1, 4); b2 = nz(-4, 4); c1 = nz(-5, 5); c2 = nz(-5, 5); k = t ? a1 * b2 / a2 : -a1 * a2 / b2; } while (k !== Math.round(k) || Math.abs(k) > 8 || (t && a1 * c2 === a2 * c1));
    var L1 = zmc(a1) + X + ' + ' + zK + Yz + zpm(c1) + ' = 0', L2 = zlin(a2, b2, c2) + ' = 0', gen = '두 직선 ' + v('a') + X + ' + ' + v('b') + Yz + ' + ' + v('c') + ' = 0, ' + pa + X + ' + ' + pb + Yz + ' + ' + pc + ' = 0 이 ';
    return { q: '두 직선 ' + L1 + ', ' + L2 + ' 이 서로 ' + (t ? '평행' : '수직') + '일 때, 상수 ' + zK + ' 의 값은?', a: String(k), p: { t: t, a1: a1, a2: a2, b2: b2, c1: c1, c2: c2 },
      hint: t ? X + ' 의 계수의 비와 ' + Yz + ' 의 계수의 비가 같아야 평행해. ' + fr(String(a1), String(a2)) + ' = ' + fr(zK, sg(b2)) + ' 를 풀어.' : X + ' 의 계수끼리 곱한 것과 ' + Yz + ' 의 계수끼리 곱한 것을 더하면 0 이 돼야 수직이야.',
      sol: t ? [gen + '서로 평행하면 ' + fr(v('a'), pa) + ' = ' + fr(v('b'), pb) + ' ≠ ' + fr(v('c'), pc) + ' 이다.', fr(String(a1), String(a2)) + ' = ' + fr(zK, sg(b2)) + ' 에서 ' + (a2 === 1 ? '' : a2 + zK + ' = ' + sg(a1 * b2) + ', ') + zK + ' = ' + sg(k), '이때 상수항의 비 ' + fr(sg(c1), sg(c2)) + ' 는 ' + fr(String(a1), String(a2)) + ' 와 다르므로 두 직선은 일치하지 않는다.']
        : [gen + '서로 수직이면 ' + v('a') + pa + ' + ' + v('b') + pb + ' = 0 이다.', a1 + ' × ' + a2 + ' + ' + zK + ' × ' + pn(b2) + ' = 0', a1 * a2 + (b2 < 0 ? ' ' + M + ' ' : ' + ') + (Math.abs(b2) === 1 ? '' : Math.abs(b2)) + zK + ' = 0 에서 ' + zK + ' = ' + sg(k)] };
  });
  add('Z3', 'perpb', 2, function () {
    var m = pick([-3, -2, -1, 1, 2, 3]), h = pick([1, -1]) * (Math.abs(m) === 3 ? 1 : ri(1, 2)), p = ri(-3, 3), q = ri(-3, 3), x1 = p - m * h, y1 = q + h, x2 = p + m * h, y2 = q - h, b = q - m * p;
    var sAB = Math.abs(m) === 1 ? sg(-m) : (m > 0 ? M : '') + fr('1', String(Math.abs(m))), AB = zSG('AB');
    return { q: '두 점 ' + zNP('A', x1, y1) + ', ' + zNP('B', x2, y2) + ' 에 대하여 선분 ' + AB + ' 의 수직이등분선의 ' + Yz + '절편은?', a: String(b), p: { m: m, h: h, p: p, q: q },
      hint: '수직이등분선은 선분의 중점을 지나고 선분과 수직이야. 중점과 기울기를 차례로 구해.',
      sol: ['선분 ' + AB + ' 의 중점: ' + par(fr(sg(x1) + zpm(x2), '2') + ', ' + fr(sg(y1) + zpm(y2), '2')) + ' = ' + zpt(p, q),
        '직선 ' + AB + ' 의 기울기: ' + fr(sg(y2) + ' ' + M + ' ' + zn(y1), sg(x2) + ' ' + M + ' ' + zn(x1)) + ' = ' + sAB,
        '수직인 두 직선의 기울기의 곱은 ' + M + '1 이므로 수직이등분선의 기울기는 ' + sg(m) + ' 이다.',
        '점 ' + zpt(p, q) + ' ' + jo(q, '을', '를') + ' 지나고 기울기가 ' + sg(m) + ' 인 직선: ' + Yz + (q ? zpm(-q) : '') + ' = ' + zmc(m) + lf(p) + ', 곧 ' + Yz + ' = ' + poly([b, m]),
        Yz + '절편은 ' + sg(b)] };
  });
  add('Z3', 'triar', 2, function () {
    var T = pick([[4, 3], [3, 4], [4, -3], [3, -4]]), a = T[0], b = T[1], x1 = ri(-3, 1), y1 = ri(-2, 2), x2 = x1 + a, y2 = y1 + b, cx, cy, cr;
    do { cx = ri(-4, 5); cy = ri(-5, 6); cr = b * (cx - x1) - a * (cy - y1); } while (Math.abs(cr) !== 10 && Math.abs(cr) !== 20);
    var s = b < 0 ? -1 : 1, la = s * b, lb = -s * a, lc = s * (a * y1 - b * x1), d = Math.abs(cr) / 5, ar = Math.abs(cr) / 2, AB = zSG('AB'), tri = '삼각형 ' + zSG('ABC');
    return { q: '세 점 ' + zNP('A', x1, y1) + ', ' + zNP('B', x2, y2) + ', ' + zNP('C', cx, cy) + ' ' + jo(cy, '을', '를') + ' 꼭짓점으로 하는 ' + tri + ' 의 넓이는?', a: String(ar), p: { x1: x1, y1: y1, a: a, b: b, cx: cx, cy: cy },
      hint: '선분 ' + AB + ' 를 밑변으로 봐. 높이는 점 ' + zPC + ' 와 직선 ' + AB + ' 사이의 거리야.',
      sol: ['밑변 ' + AB + ' 의 길이: ' + rt(a + sup(2) + ' + ' + pn(b) + sup(2)) + ' = ' + rt('25') + ' = 5',
        '직선 ' + AB + ' 는 기울기가 ' + (b < 0 ? M : '') + fr(String(Math.abs(b)), String(a)) + ' 이고 점 ' + zPA + ' 를 지난다. 정리하면 ' + zlin(la, lb, lc) + ' = 0',
        '높이는 점 ' + zPC + ' 와 직선 ' + AB + ' 사이의 거리다. ' + fr(zabsn(la, cx, lb, cy, lc), rt(la + sup(2) + ' + ' + pn(lb) + sup(2))) + ' = ' + fr('|' + sg(s * cr) + '|', '5') + ' = ' + d,
        '넓이: ' + fr('1', '2') + ' × 5 × ' + d + ' = ' + ar] };
  });
  add('Z3', 'lfix', 2, function () {
    var x0, y0, a = ri(1, 3), b = -ri(1, 3), c, d;
    do { x0 = nz(-3, 3); y0 = nz(-3, 3); c = -(x0 + y0); d = -(a * x0 + b * y0); } while (c === 0 || d === 0);
    var e1 = X + ' + ' + Yz + zpm(c), e2 = zco(a, X) + zpc(b, Yz) + zpm(d);
    return { q: '직선 ' + par(zK + zpm(a)) + X + ' + ' + par(zK + zpm(b)) + Yz + zpc(c, zK) + zpm(d) + ' = 0 이 실수 ' + zK + ' 의 값에 관계없이 항상 지나는 점의 ' + X + '좌표는?', a: String(x0), p: { a: a, b: b, c: c, d: d },
      hint: zK + ' 가 있는 항과 없는 항으로 나누어 정리해. 두 묶음이 모두 0 이 되는 점을 찾으면 돼.',
      sol: [zK + ' 에 대하여 정리하면 ' + par(e1) + zK + ' + ' + par(e2) + ' = 0', zK + ' 의 값에 관계없이 성립하려면 ' + e1 + ' = 0 이고 ' + e2 + ' = 0 이어야 한다.', '연립해서 풀면 ' + X + ' = ' + sg(x0) + ', ' + Yz + ' = ' + sg(y0), '항상 지나는 점은 ' + zpt(x0, y0) + ' 이고 ' + X + '좌표는 ' + sg(x0)] };
  });
  add('Z3', 'cdia', 1, function () {
    var p = ri(-3, 3), q = ri(-3, 3), h, k;
    do { h = ri(-3, 3); k = ri(-3, 3); } while (h === 0 && k === 0);
    var r2 = h * h + k * k, x1 = p - h, y1 = q - k, x2 = p + h, y2 = q + k, AB = zSG('AB'), val = p + q + r2;
    return { q: '두 점 ' + zNP('A', x1, y1) + ', ' + zNP('B', x2, y2) + ' ' + jo(y2, '을', '를') + ' 지름의 양 끝 점으로 하는 원의 방정식이 ' + zsq(X + ' ' + M + ' ' + zVa) + ' + ' + zsq(Yz + ' ' + M + ' ' + zB) + ' = ' + zCc + ' 일 때, 상수 ' + zVa + ', ' + zB + ', ' + zCc + ' 에 대하여 ' + zVa + ' + ' + zB + ' + ' + zCc + ' 의 값은?', a: String(val), p: { p: p, q: q, h: h, k: k },
      hint: '지름의 한가운데가 원의 중심이야. 중심에서 점 ' + zPA + ' 까지의 거리가 반지름의 길이야.',
      sol: ['원의 중심은 선분 ' + AB + ' 의 중점이다. ' + par(fr(sg(x1) + zpm(x2), '2') + ', ' + fr(sg(y1) + zpm(y2), '2')) + ' = ' + zpt(p, q),
        '반지름의 길이는 중심 ' + zpt(p, q) + ' ' + jo(q, '과', '와') + ' 점 ' + zNP('A', x1, y1) + ' 사이의 거리다. ' + rt(Math.abs(h) + sup(2) + ' + ' + Math.abs(k) + sup(2)) + ' = ' + rt(r2) + (Math.round(Math.sqrt(r2)) * Math.round(Math.sqrt(r2)) === r2 ? ' = ' + Math.round(Math.sqrt(r2)) : ''),
        '원의 방정식: ' + zcir(p, q, r2),
        zVa + ' = ' + sg(p) + ', ' + zB + ' = ' + sg(q) + ', ' + zCc + ' = ' + r2 + ' 이므로 ' + zVa + ' + ' + zB + ' + ' + zCc + ' = ' + sg(val)] };
  });
  add('Z3', 'ctax', 2, function () {
    var t = ri(0, 2), p, q;
    if (t === 2) { p = ri(1, 4); q = ri(1, 4); var S = p + q, N = p * p + q * q;
      return { q: '점 ' + zpt(p, q) + ' ' + jo(q, '을', '를') + ' 지나고 ' + X + '축과 ' + Yz + '축에 동시에 접하는 원은 2개이다. 두 원의 반지름의 길이의 합은?', a: String(2 * S), p: { t: t, p: p, q: q },
        hint: '반지름의 길이를 ' + zRr + ' 라 하면 중심은 ' + par(zRr + ', ' + zRr) + ' 야. 원의 방정식에 점의 좌표를 넣으면 ' + zRr + ' 에 대한 이차방정식이 나와.',
        sol: ['점 ' + zpt(p, q) + ' 가 제1사분면 위에 있으므로 원의 중심도 제1사분면 위에 있다. 반지름의 길이를 ' + zRr + ' 라 하면 중심은 ' + par(zRr + ', ' + zRr) + ' 이다.',
          zsq(X + ' ' + M + ' ' + zRr) + ' + ' + zsq(Yz + ' ' + M + ' ' + zRr) + ' = ' + zRr + sup(2) + ' 에 점의 좌표를 넣으면 ' + zsq(p + ' ' + M + ' ' + zRr) + ' + ' + zsq(q + ' ' + M + ' ' + zRr) + ' = ' + zRr + sup(2),
          '정리하면 ' + poly([N, -2 * S, 1], zRr) + ' = 0', '이차방정식의 근과 계수의 관계에서 두 근의 합은 ' + 2 * S + ' 이다. 두 반지름의 길이의 합은 ' + 2 * S] }; }
    do { p = nz(-4, 4); q = nz(-4, 4); } while (Math.abs(p) === Math.abs(q));
    var r = Math.abs(t ? p : q), ax = t ? Yz : X, co = t ? X : Yz;
    return { q: '원 ' + zcir(p, q, zK) + ' 가 ' + ax + '축에 접할 때, 상수 ' + zK + ' 의 값은?', a: String(r * r), p: { t: t, p: p, q: q },
      hint: ax + '축에 접하는 원의 반지름의 길이는 중심에서 ' + ax + '축까지의 거리야. 중심의 ' + co + '좌표의 절댓값을 봐.',
      sol: [ax + '축에 접하는 원의 반지름의 길이는 중심의 ' + co + '좌표의 절댓값과 같다.', '중심이 ' + zpt(p, q) + ' 이므로 반지름의 길이는 |' + sg(t ? p : q) + '| = ' + r, zK + ' = ' + r + sup(2) + ' = ' + r * r] };
  });
  add('Z3', 'ccond', 2, function () {
    var t = ri(0, 1), p = nz(-3, 3), q = nz(-3, 3), N = p * p + q * q, r = ri(1, 3);
    var e = zX2 + ' + ' + zY2 + zpc(-2 * p, X) + zpc(-2 * q, Yz) + ' + ' + zK + ' = 0', std = zsq(poly([-p, 1])) + ' + ' + zsq(poly([-q, 1], Yz)) + ' = ' + N + ' ' + M + ' ' + zK;
    return t ? { q: '방정식 ' + e + ' 이 반지름의 길이가 ' + r + ' 인 원을 나타낼 때, 상수 ' + zK + ' 의 값은?', a: String(N - r * r), p: { t: t, p: p, q: q, r: r },
        hint: X + ' 끼리, ' + Yz + ' 끼리 묶어서 완전제곱식 두 개로 고쳐. 우변이 반지름의 길이의 제곱이야.',
        sol: ['완전제곱식으로 고치면 ' + std, '우변이 ' + r + sup(2) + ' = ' + r * r + ' 이어야 한다. ' + N + ' ' + M + ' ' + zK + ' = ' + r * r, zK + ' = ' + sg(N - r * r)] }
      : { q: '방정식 ' + e + ' 이 원을 나타내도록 하는 자연수 ' + zK + ' 의 개수는?', a: String(N - 1), p: { t: t, p: p, q: q },
        hint: X + ' 끼리, ' + Yz + ' 끼리 묶어서 완전제곱식 두 개로 고쳐. 우변이 양수여야 원이야.',
        sol: ['완전제곱식으로 고치면 ' + std, '원을 나타내려면 우변이 양수여야 한다. ' + N + ' ' + M + ' ' + zK + ' &gt; 0 에서 ' + zK + ' &lt; ' + N, '자연수 ' + zK + ' 는 ' + zlst(1, N - 1) + ' 의 ' + (N - 1) + '개'] };
  });
  add('Z3', 'cmaxd', 2, function () {
    var T = pick([[3, 4], [4, 3], [3, -4], [4, -3]]), a = T[0], b = T[1], t = ri(0, 1), r = ri(1, 3), d = r + ri(1, 3), p, q, c, s = pick([1, -1]);
    do { p = ri(-2, 2); q = ri(-2, 2); c = s * 5 * d - (a * p + b * q); } while (c === 0 || Math.abs(c) > 30);
    var val = t ? d - r : d + r;
    return { q: '원 ' + zcir(p, q, r * r) + ' 위의 점과 직선 ' + zlin(a, b, c) + ' = 0 사이의 거리의 ' + (t ? '최솟값' : '최댓값') + '은?', a: String(val), p: { t: t, a: a, b: b, c: c, p: p, q: q, r: r },
      hint: '먼저 원의 중심과 직선 사이의 거리를 구해. 거기에 반지름의 길이를 ' + (t ? '빼면 가장 가까운 거리야.' : '더하면 가장 먼 거리야.'),
      sol: ['원의 중심 ' + zpt(p, q) + ' ' + jo(q, '과', '와') + ' 직선 사이의 거리: ' + fr(zabsn(a, p, b, q, c), rt(a + sup(2) + ' + ' + pn(b) + sup(2))) + ' = ' + fr(String(5 * d), '5') + ' = ' + d,
        '이 거리가 반지름의 길이 ' + r + ' 보다 크므로 직선은 원과 만나지 않는다.',
        '원 위의 점 가운데 직선에서 가장 먼 점과 가장 가까운 점은, 중심을 지나고 직선에 수직인 직선이 원과 만나는 두 점이다.',
        (t ? '최솟값: ' + d + ' ' + M + ' ' + r : '최댓값: ' + d + ' + ' + r) + ' = ' + val] };
  });
  add('Z3', 'ctlen', 2, function () {
    var x0, y0, r, S, L;
    do { x0 = ri(0, 5); y0 = ri(0, 5); r = ri(1, 5); S = x0 * x0 + y0 * y0; L = Math.round(Math.sqrt(Math.max(S - r * r, 0))); } while (L < 1 || L * L !== S - r * r);
    x0 *= pick([1, -1]); y0 *= pick([1, -1]);
    var OP = zSG('OP'), PT = zSG('PT'), OT = zSG('OT');
    return { q: '점 ' + zNP('P', x0, y0) + ' 에서 원 ' + zcir(0, 0, r * r) + ' 에 그은 접선의 접점을 ' + zSG('T') + ' 라 할 때, 선분 ' + PT + ' 의 길이는?', a: String(L), p: { x0: x0, y0: y0, r: r },
      hint: '원의 중심 ' + zSG('O') + ' 와 접점 ' + zSG('T') + ' 를 이어 봐. 반지름과 접선은 수직이라서 직각삼각형이 생겨.',
      sol: ['원의 중심을 ' + zSG('O') + ' 라 하면 반지름 ' + OT + ' 와 접선 ' + PT + ' 는 수직이다. 삼각형 ' + zSG('OPT') + ' 는 직각삼각형이다.',
        OP + sup(2) + ' = ' + pn(x0) + sup(2) + ' + ' + pn(y0) + sup(2) + ' = ' + S,
        PT + sup(2) + ' = ' + OP + sup(2) + ' ' + M + ' ' + OT + sup(2) + ' = ' + S + ' ' + M + ' ' + r * r + ' = ' + L * L,
        PT + ' = ' + L] };
  });
  add('Z3', 'mcirc', 2, function () {
    var t = ri(0, 1), a = nz(-3, 3), b = nz(-3, 3), r = ri(1, 4), m = nz(-4, 4), n = nz(-4, 4), Cc = a * a + b * b - r * r, val = a + m + b + n;
    var e = t ? zX2 + ' + ' + zY2 + zpc(-2 * a, X) + zpc(-2 * b, Yz) + (Cc ? zpm(Cc) : '') + ' = 0' : zcir(a, b, r * r);
    return { q: '원 ' + e + (t ? ' 을 ' : ' ' + jo(r * r, '을', '를') + ' ') + X + '축의 방향으로 ' + sg(m) + ' 만큼, ' + Yz + '축의 방향으로 ' + sg(n) + ' 만큼 평행이동한 원의 중심의 좌표를 ' + par(zVa + ', ' + zB) + ' 라 할 때, ' + zVa + ' + ' + zB + ' 의 값은?', a: String(val), p: { t: t, a: a, b: b, r: r, m: m, n: n },
      hint: '원을 평행이동하면 중심도 똑같이 옮겨져. ' + (t ? '먼저 완전제곱식으로 고쳐서 중심을 찾아.' : '중심의 좌표를 읽고 그 점을 옮겨.'),
      sol: [t ? '완전제곱식으로 고치면 ' + zcir(a, b, r * r) + ' 이다. 중심은 ' + zpt(a, b) : '원의 중심은 ' + zpt(a, b) + ' 이다.',
        '원을 평행이동하면 중심도 똑같이 옮겨지고 반지름의 길이는 그대로다.',
        '옮긴 중심: ' + par(sg(a) + zpm(m) + ', ' + sg(b) + zpm(n)) + ' = ' + zpt(a + m, b + n),
        zVa + ' + ' + zB + ' = ' + sg(a + m) + zpm(b + n) + ' = ' + sg(val)] };
  });
  add('Z3', 'mline', 2, function () {
    var t = ri(0, 1), m = nz(-3, 3), n = nz(-3, 3), a, b, val, rep = X + ' 대신 ' + X + zpm(-m) + ', ' + Yz + ' 대신 ' + Yz + zpm(-n) + ' ' + jo(n, '을', '를') + ' 넣는다.';
    var mv = X + '축의 방향으로 ' + sg(m) + ' 만큼, ' + Yz + '축의 방향으로 ' + sg(n) + ' 만큼 평행이동한 직선';
    if (t === 0) { a = nz(-3, 3); b = ri(-4, 4); val = b - a * m + n;
      return { q: '직선 ' + Yz + ' = ' + poly([b, a]) + ' ' + (b ? jo(b, '을', '를') : '를') + ' ' + mv + '의 ' + Yz + '절편은?', a: String(val), p: { t: t, a: a, b: b, m: m, n: n },
        hint: '도형을 평행이동할 때는 식의 ' + X + ' 자리에 ' + X + zpm(-m) + ', ' + Yz + ' 자리에 ' + Yz + zpm(-n) + ' ' + jo(n, '을', '를') + ' 넣어. 부호가 반대라는 것을 조심해.',
        sol: [rep, Yz + zpm(-n) + ' = ' + zmc(a) + par(X + zpm(-m)) + (b ? zpm(b) : ''), '정리하면 ' + Yz + ' = ' + poly([val, a]), Yz + '절편은 ' + sg(val)] }; }
    a = ri(1, 3); b = nz(-3, 3); val = a * m + b * n;
    return { q: '직선 ' + zlin(a, b, 0) + ' + ' + zK + ' = 0 을 ' + mv + '이 원점을 지날 때, 상수 ' + zK + ' 의 값은?', a: String(val), p: { t: t, a: a, b: b, m: m, n: n },
      hint: '식의 ' + X + ' 자리에 ' + X + zpm(-m) + ', ' + Yz + ' 자리에 ' + Yz + zpm(-n) + ' ' + jo(n, '을', '를') + ' 넣어. 그다음 원점의 좌표를 넣어.',
      sol: [rep, (a === 1 ? '' : a) + par(X + zpm(-m)) + (b < 0 ? ' ' + M + ' ' : ' + ') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + par(Yz + zpm(-n)) + ' + ' + zK + ' = 0',
        '원점을 지나므로 ' + X + ' = 0, ' + Yz + ' = 0 을 넣는다. ' + sg(-a * m) + zpm(-b * n) + ' + ' + zK + ' = 0', zK + ' = ' + sg(val)] };
  });
  add('Z3', 'msym2', 2, function () {
    var t = ri(0, 5), a, b, r = ri(1, 4), m = nz(-3, 3), n = nz(-3, 3);
    do { a = nz(-4, 4); b = nz(-4, 4); } while (Math.abs(a) === Math.abs(b));
    var NM = [X + '축', Yz + '축', '원점', '직선 ' + Yz + ' = ' + X], RL = [Yz + '좌표의 부호가 바뀐다.', X + '좌표의 부호가 바뀐다.', X + '좌표와 ' + Yz + '좌표의 부호가 모두 바뀐다.', X + '좌표와 ' + Yz + '좌표가 서로 바뀐다.'];
    function mv(k, x, y) { return k === 0 ? [x, -y] : k === 1 ? [-x, y] : k === 2 ? [-x, -y] : [y, x]; }
    if (t < 4) { var c = mv(t, a, b), wy = t === 0 || t === 2, val = wy ? c[1] : c[0];
      return { q: '원 ' + zcir(a, b, r * r) + ' ' + jo(r * r, '을', '를') + ' ' + NM[t] + '에 대하여 대칭이동한 원의 중심의 ' + (wy ? Yz : X) + '좌표는?', a: String(val), p: { t: t, a: a, b: b, r: r },
        hint: '원을 대칭이동하면 중심이 옮겨지고 반지름의 길이는 그대로야. 중심 ' + zpt(a, b) + ' ' + jo(b, '을', '를') + ' 대칭이동해.',
        sol: ['원의 중심은 ' + zpt(a, b) + ' 이다.', NM[t] + '에 대하여 대칭이동하면 ' + RL[t], '옮긴 원의 중심은 ' + zpt(c[0], c[1]) + ' 이고 반지름의 길이는 그대로 ' + r + ' 이다.', (wy ? Yz : X) + '좌표는 ' + sg(val)] }; }
    var k2 = t === 4 ? 2 : 3, p1 = [a + m, b + n], p2 = mv(k2, p1[0], p1[1]);
    return { q: '점 ' + zpt(a, b) + ' ' + jo(b, '을', '를') + ' ' + X + '축의 방향으로 ' + sg(m) + ' 만큼, ' + Yz + '축의 방향으로 ' + sg(n) + ' 만큼 평행이동한 다음 ' + NM[k2] + '에 대하여 대칭이동한 점의 ' + X + '좌표는?', a: String(p2[0]), p: { t: t, a: a, b: b, m: m, n: n },
      hint: '차례대로 해. 먼저 평행이동한 점을 구하고, 그 점을 대칭이동해.',
      sol: ['평행이동한 점: ' + par(sg(a) + zpm(m) + ', ' + sg(b) + zpm(n)) + ' = ' + zpt(p1[0], p1[1]), NM[k2] + '에 대하여 대칭이동하면 ' + RL[k2], '대칭이동한 점: ' + zpt(p2[0], p2[1]), X + '좌표는 ' + sg(p2[0])] };
  });
  add('Z3', 'mshort', 2, function () {
    var T = pick([[3, 4, 5], [4, 3, 5], [6, 8, 10], [8, 6, 10], [5, 12, 13], [12, 5, 13]]), d = T[0], s = T[1], hy = T[2], t = ri(0, 1), a = ri(1, s - 1), b = s - a, o = ri(-2, 2);
    var A = t ? [a, o] : [o, a], B = t ? [b, o + d] : [o + d, b], A2 = t ? [-a, o] : [o, -a], ax = t ? Yz : X, AP = zSG('AP'), PB = zSG('PB'), A2n = zSG('A′');
    return { q: '두 점 ' + zNP('A', A[0], A[1]) + ', ' + zNP('B', B[0], B[1]) + ' ' + jo(B[1], '과', '와') + ' ' + ax + '축 위의 점 ' + zSG('P') + ' 에 대하여 ' + AP + ' + ' + PB + ' 의 최솟값은?', a: String(hy), p: { t: t, d: d, a: a, b: b, o: o },
      hint: '점 ' + zPA + ' 를 ' + ax + '축에 대하여 대칭이동해 봐. 꺾인 길이 곧은 길로 펴져.',
      sol: ['점 ' + zPA + ' 를 ' + ax + '축에 대하여 대칭이동한 점을 ' + A2n + ' 이라 하면 ' + A2n + zpt(A2[0], A2[1]) + ' 이다.',
        AP + ' = ' + zSG('A′P') + ' 이므로 ' + AP + ' + ' + PB + ' = ' + zSG('A′P') + ' + ' + PB + ' ≥ ' + zSG('A′B'),
        '최솟값은 선분 ' + zSG('A′B') + ' 의 길이다. ' + rt(d + sup(2) + ' + ' + s + sup(2)) + ' = ' + rt(hy * hy) + ' = ' + hy] };
  });
  add('Z3', 'seq', 1, function () {
    var t = ri(0, 1), S = zshuf([1, 2, 3, 4, 5, 6, 7, 8, 9]), p = S[0], q = S[1], r = S[2], c = nz(-3, 3), e = nz(-3, 3), ea = zVa + zpm(c), eb = zB + zpm(e), tgt = t ? r : q, a = tgt - c, b = (t ? q : p) - e;
    var As = t ? '{' + p + ', ' + q + ', ' + ea + '}' : '{' + p + ', ' + ea + '}', Bs = t ? '{' + p + ', ' + eb + ', ' + r + '}' : '{' + eb + ', ' + q + '}';
    return { q: '두 집합 A = ' + As + ', B = ' + Bs + ' 에 대하여 A = B 일 때, 상수 ' + zVa + ', ' + zB + ' 에 대하여 ' + zVa + ' + ' + zB + ' 의 값은?', a: String(a + b), p: { t: t, p: p, q: q, r: r, c: c, e: e },
      hint: '서로 같은 집합은 원소가 모두 같아. 한쪽에만 보이는 수가 다른 쪽의 문자 자리에 들어가야 해.',
      sol: ['A = B 이면 두 집합의 원소가 모두 같다.',
        (t ? q : p) + ' 는 A 의 원소이므로 B 의 원소다. B 에서 ' + (t ? q : p) + ' 가 될 수 있는 것은 ' + eb + ' 뿐이므로 ' + eb + ' = ' + (t ? q : p) + ', ' + zB + ' = ' + sg(b),
        tgt + ' 는 B 의 원소이므로 A 의 원소다. A 에서 ' + tgt + ' 가 될 수 있는 것은 ' + ea + ' 뿐이므로 ' + ea + ' = ' + tgt + ', ' + zVa + ' = ' + sg(a),
        zVa + ' + ' + zB + ' = ' + sg(a) + zpm(b) + ' = ' + sg(a + b)] };
  });
  add('Z3', 'sbtw', 2, function () {
    var t = ri(0, 1), k = t ? ri(2, 3) : ri(1, 2), n = k + (t ? ri(1, 3) : ri(2, 4)), As = '{' + upto(1, k).join(', ') + '}', Bs = '{' + upto(1, n).join(', ') + '}', rest = upto(k + 1, n).join(', '), e = t ? k : n - k, val = Math.pow(2, e);
    return { q: '두 집합 A = ' + As + ', B = ' + Bs + ' 에 대하여 ' + (t ? 'A ∪ X = B' : 'A ⊂ X ⊂ B') + ' 를 만족시키는 집합 X 의 개수는?', a: String(val), p: { t: t, k: k, n: n },
      hint: t ? 'A 에 없는 ' + rest + ' ' + jo(n, '은', '는') + ' X 에 꼭 있어야 해. A 의 원소는 X 에 있어도 되고 없어도 돼.' : 'A 의 원소는 X 에 꼭 있어야 해. B 의 나머지 원소는 X 에 있어도 되고 없어도 돼.',
      sol: t ? ['A ∪ X = B 이면 X 는 B 의 부분집합이고, A 에 없는 원소 ' + rest + ' ' + jo(n, '을', '를') + ' 반드시 원소로 가진다.', 'A 의 원소 ' + upto(1, k).join(', ') + ' ' + jo(k, '은', '는') + ' 각각 X 에 넣거나 넣지 않는 2가지다.', upto(1, k, function () { return '2'; }).join(' × ') + ' = ' + val]
        : ['X 는 A 의 원소 ' + upto(1, k).join(', ') + ' ' + jo(k, '을', '를') + ' 반드시 원소로 가진다.', 'B 의 나머지 원소 ' + rest + ' ' + jo(n, '은', '는') + ' 각각 X 에 넣거나 넣지 않는 2가지다.', upto(k + 1, n, function () { return '2'; }).join(' × ') + ' = ' + val] };
  });
  add('Z3', 'sany', 2, function () {
    var t = ri(0, 2), n = ri(4, 6), ev = Math.floor(n / 2), od = n - ev, all = Math.pow(2, n), As = '{' + upto(1, n).join(', ') + '}', S = zshuf(upto(1, n).map(Number)), u = Math.min(S[0], S[1]), w = Math.max(S[0], S[1]);
    var ex = t === 0 ? ev : t === 1 ? od : n - 2, no = Math.pow(2, ex), nm = t === 0 ? '홀수' : '짝수', oth = upto(1, n).filter(function (x) { return t === 2 ? +x !== u && +x !== w : (+x % 2 === 1) === (t === 1); }).join(', ');
    return { q: '집합 A = ' + As + ' 의 부분집합 중에서 ' + (t === 2 ? u + ' 또는 ' + w + ' ' + jo(w, '을', '를') + ' 원소로 갖는 집합' : nm + '를 적어도 하나 원소로 갖는 집합') + '의 개수는?', a: String(all - no), p: { t: t, n: n, u: u, w: w },
      hint: '직접 세지 말고 전체에서 빼. ' + (t === 2 ? u + ' 도 ' + w + ' 도 없는 부분집합' : nm + '가 하나도 없는 부분집합') + '의 개수를 구해서 빼면 돼.',
      sol: ['A 의 부분집합의 개수: 2' + sup(n) + ' = ' + all,
        (t === 2 ? u + ' 도 ' + w + ' 도 원소로 갖지 않는 부분집합' : nm + '를 하나도 원소로 갖지 않는 부분집합') + '은 {' + oth + '} 의 부분집합이다. 그 개수는 2' + sup(ex) + ' = ' + no,
        all + ' ' + M + ' ' + no + ' = ' + (all - no)] };
  });
  add('Z3', 'sdiff', 1, function () {
    var t = ri(0, 3), c = ri(1, 4), a = c + ri(1, 5), b = c + ri(1, 5), u = a + b - c, N = zNn, bb = a + ri(2, 6), u1 = a + ri(2, 7);
    if (t === 0) return { q: '두 집합 A, B 에 대하여 ' + N + '(A) = ' + a + ', ' + N + '(B) = ' + b + ', ' + N + '(A ∪ B) = ' + u + ' 일 때, ' + N + '(A ' + M + ' B) 의 값은?', a: String(u - b), p: { t: t, a: a, b: b, u: u },
      hint: 'A ' + M + ' B 는 A ∪ B 에서 B 를 뺀 부분이야. 벤 다이어그램을 그려 봐.',
      sol: ['A ' + M + ' B 는 A ∪ B 에서 B 를 뺀 부분이다.', N + '(A ' + M + ' B) = ' + N + '(A ∪ B) ' + M + ' ' + N + '(B) = ' + u + ' ' + M + ' ' + b + ' = ' + (u - b)] };
    if (t === 1) return { q: '두 집합 A, B 가 서로소이고 ' + N + '(A) = ' + a + ', ' + N + '(A ∪ B) = ' + u1 + ' 일 때, ' + N + '(B) 의 값은?', a: String(u1 - a), p: { t: t, a: a, u: u1 },
      hint: '서로소인 두 집합은 공통인 원소가 없어. 합집합의 원소의 개수는 두 집합의 원소의 개수를 그냥 더한 거야.',
      sol: ['A, B 가 서로소이면 A ∩ B = ∅ 이므로 ' + N + '(A ∩ B) = 0 이다.', N + '(A ∪ B) = ' + N + '(A) + ' + N + '(B) 에서 ' + u1 + ' = ' + a + ' + ' + N + '(B)', N + '(B) = ' + (u1 - a)] };
    if (t === 2) return { q: '두 집합 A, B 에 대하여 A ⊂ B 이고 ' + N + '(A) = ' + a + ', ' + N + '(B) = ' + bb + ' 일 때, ' + N + '(B ' + M + ' A) 의 값은?', a: String(bb - a), p: { t: t, a: a, b: bb },
      hint: 'A 가 B 안에 통째로 들어 있어. B 에서 A 를 덜어 낸 부분의 원소의 개수를 구해.',
      sol: ['A ⊂ B 이면 A ∩ B = A 이다.', N + '(B ' + M + ' A) = ' + N + '(B) ' + M + ' ' + N + '(A ∩ B) = ' + bb + ' ' + M + ' ' + a + ' = ' + (bb - a)] };
    return { q: '두 집합 A, B 에 대하여 ' + N + '(A ∪ B) = ' + u + ', ' + N + '(A ∩ B) = ' + c + ' 일 때, ' + N + '(A ' + M + ' B) + ' + N + '(B ' + M + ' A) 의 값은?', a: String(u - c), p: { t: t, u: u, c: c },
      hint: 'A ∪ B 는 A ' + M + ' B, A ∩ B, B ' + M + ' A 의 세 부분으로 나뉘어. 가운데 부분만 빼면 돼.',
      sol: ['A ∪ B 는 공통인 원소가 없는 세 부분 A ' + M + ' B, A ∩ B, B ' + M + ' A 로 나뉜다.', N + '(A ' + M + ' B) + ' + N + '(B ' + M + ' A) = ' + N + '(A ∪ B) ' + M + ' ' + N + '(A ∩ B) = ' + u + ' ' + M + ' ' + c + ' = ' + (u - c)] };
  });
  add('Z3', 'smax', 2, function () {
    var t = ri(0, 2), u, a, b, N = zNn;
    do { u = ri(12, 20); a = ri(6, u - 3); b = ri(6, u - 3); } while (a === b || a + b <= u);
    var Mx = Math.min(a, b), mn = a + b - u, val = t === 0 ? Mx : t === 1 ? mn : Mx + mn, small = a < b ? 'A' : 'B', big = a < b ? 'B' : 'A';
    var s1 = N + '(A ∩ B) 가 가장 클 때는 ' + small + ' ⊂ ' + big + ' 일 때다. 최댓값은 ' + N + '(' + small + ') = ' + Mx, s2 = N + '(A ∩ B) = ' + N + '(A) + ' + N + '(B) ' + M + ' ' + N + '(A ∪ B) = ' + (a + b) + ' ' + M + ' ' + N + '(A ∪ B) 이므로 ' + N + '(A ∪ B) 가 가장 클 때 ' + N + '(A ∩ B) 가 가장 작다.', s3 = N + '(A ∪ B) 는 ' + N + '(U) = ' + u + ' 를 넘지 못한다. 최솟값은 ' + (a + b) + ' ' + M + ' ' + u + ' = ' + mn;
    return { q: '전체집합 U 의 두 부분집합 A, B 에 대하여 ' + N + '(U) = ' + u + ', ' + N + '(A) = ' + a + ', ' + N + '(B) = ' + b + ' 일 때, ' + N + '(A ∩ B) 의 ' + ['최댓값은?', '최솟값은?', '최댓값과 최솟값의 합은?'][t], a: String(val), p: { t: t, u: u, a: a, b: b },
      hint: t === 0 ? '두 집합이 가장 많이 겹칠 때를 생각해. 작은 집합이 큰 집합 안에 통째로 들어갈 때야.' : '두 집합이 가장 적게 겹칠 때는 합집합이 가장 클 때야. 합집합은 전체집합보다 클 수 없어.',
      sol: t === 0 ? [s1] : t === 1 ? [s2, s3] : [s1, s2, s3, Mx + ' + ' + mn + ' = ' + (Mx + mn)] };
  });
  add('Z3', 'sreal', 2, function () {
    var t = ri(0, 1), N, c, a, b, un;
    do { N = ri(25, 35); c = ri(3, 8); a = c + ri(5, 10); b = c + ri(5, 10); un = a + b - c; } while (un >= N);
    var val = t ? un - c : N - un, n = zNn;
    return { q: '어느 반 학생 ' + N + '명 중에서 방과 후 수업 A 를 신청한 학생이 ' + a + '명, 방과 후 수업 B 를 신청한 학생이 ' + b + '명, 두 수업을 모두 신청한 학생이 ' + c + '명이다. ' + (t ? '두 수업 중 한 수업만 신청한 학생 수는?' : '두 수업 중 어느 것도 신청하지 않은 학생 수는?'), a: String(val), p: { t: t, N: N, a: a, b: b, c: c },
      hint: '신청한 학생들을 두 집합으로 놓고 벤 다이어그램을 그려. 먼저 하나라도 신청한 학생 수를 구해.',
      sol: ['수업 A 를 신청한 학생의 집합을 A, 수업 B 를 신청한 학생의 집합을 B 라 한다.', n + '(A ∪ B) = ' + n + '(A) + ' + n + '(B) ' + M + ' ' + n + '(A ∩ B) = ' + a + ' + ' + b + ' ' + M + ' ' + c + ' = ' + un,
        t ? '한 수업만 신청한 학생 수: ' + n + '(A ∪ B) ' + M + ' ' + n + '(A ∩ B) = ' + un + ' ' + M + ' ' + c + ' = ' + val : '어느 것도 신청하지 않은 학생 수: ' + N + ' ' + M + ' ' + un + ' = ' + val] };
  });
  add('Z3', 'pneg', 2, function () {
    var t = ri(0, 3), lo = ri(-4, 2), w = ri(3, 6), hi = lo + w, L = t === 0 || t === 2, Rr = t === 1 || t === 2, first = L ? lo : lo + 1, last = Rr ? hi : hi - 1, cnt = last - first + 1;
    var pp = X + (L ? ' &lt; ' : ' ≤ ') + sg(lo) + ' 또는 ' + X + (Rr ? ' &gt; ' : ' ≥ ') + sg(hi), np = sg(lo) + (L ? ' ≤ ' : ' &lt; ') + X + (Rr ? ' ≤ ' : ' &lt; ') + sg(hi);
    return { q: '실수 ' + X + ' 에 대한 조건 ' + zP + ': ' + pp + ' 에 대하여 조건 ~' + zP + ' 를 만족시키는 정수 ' + X + ' 의 개수는?', a: String(cnt), p: { t: t, lo: lo, hi: hi },
      hint: '“또는” 을 부정하면 “그리고” 가 돼. 부등호를 뒤집을 때 등호가 붙는지 떨어지는지 잘 봐.',
      sol: ['“또는” 의 부정은 “그리고” 다. 두 부등식도 각각 부정한다.', '~' + zP + ': ' + X + (L ? ' ≥ ' : ' &gt; ') + sg(lo) + ' 그리고 ' + X + (Rr ? ' ≤ ' : ' &lt; ') + sg(hi) + ', 곧 ' + np, '정수 ' + X + ' 는 ' + zlst(first, last) + ' 의 ' + cnt + '개'] };
  });
  add('Z3', 'pcex', 2, function () {
    var t = ri(0, 2), a = ri(-3, 3), b = a + ri(2, 5), k = ri(2, 6), base = '반례는 가정은 만족시키고 결론은 만족시키지 않는 예다.';
    if (t === 2) return { q: '명제 “' + zX2 + ' = ' + k * k + ' 이면 ' + X + ' = ' + k + ' 이다.” 가 거짓임을 보이는 반례가 되는 ' + X + ' 의 값은?', a: String(-k), p: { t: t, k: k },
      hint: '반례는 가정은 맞고 결론은 틀린 수야. 제곱해서 ' + k * k + ' 가 되는 수를 모두 떠올려.',
      sol: [base, zX2 + ' = ' + k * k + ' 을 만족시키는 ' + X + ' 는 ' + k + ', ' + sg(-k) + ' 이다.', '이 가운데 ' + X + ' = ' + k + ' 가 아닌 것은 ' + sg(-k)] };
    var first = t ? a : a + 1, cnt = b - first + 1;
    return { q: '명제 “' + X + (t ? ' ≥ ' : ' &gt; ') + sg(a) + ' 이면 ' + X + ' &gt; ' + sg(b) + ' 이다.” 가 거짓임을 보이는 반례가 되는 정수 ' + X + ' 의 개수는?', a: String(cnt), p: { t: t, a: a, b: b },
      hint: '반례는 가정은 맞고 결론은 틀린 수야. 가정의 범위 안에 있으면서 ' + sg(b) + ' 보다 크지 않은 정수를 세.',
      sol: [base, '가정 ' + X + (t ? ' ≥ ' : ' &gt; ') + sg(a) + ' 를 만족시키고, 결론의 부정 ' + X + ' ≤ ' + sg(b) + ' 를 만족시킨다.', sg(a) + (t ? ' ≤ ' : ' &lt; ') + X + ' ≤ ' + sg(b), '정수 ' + X + ' 는 ' + zlst(first, b) + ' 의 ' + cnt + '개'] };
  });
  add('Z3', 'psuf2', 2, function () {
    var t = ri(0, 2), lo = ri(-3, 2), hi = lo + ri(2, 4), ex = t === 1 ? ri(2, 4) : ri(1, 3), w = hi - lo + ex, A = zVa, cnt = t ? ex - 1 : ex + 1, l2 = -ri(1, 5), h2;
    do { h2 = ri(1, 6); } while (h2 === -l2);
    if (t === 2) return { q: '두 조건 ' + zP + ': ' + M + zK + ' ≤ ' + X + ' ≤ ' + zK + ', ' + zQ + ': ' + sg(l2) + ' ≤ ' + X + ' ≤ ' + h2 + ' 에 대하여 ' + zP + ' 가 ' + zQ + ' 이기 위한 필요조건이 되도록 하는 자연수 ' + zK + ' 의 최솟값은?', a: String(Math.max(-l2, h2)), p: { t: t, l2: l2, h2: h2 },
      hint: zP + ' 가 ' + zQ + ' 이기 위한 필요조건이면 ' + zQ + ' → ' + zP + ' 가 참이야. ' + zQ + ' 의 범위가 ' + zP + ' 의 범위 안에 들어가야 해.',
      sol: [zP + ' 가 ' + zQ + ' 이기 위한 필요조건이면 명제 ' + zQ + ' → ' + zP + ' 가 참이다. ' + zQ + ' 의 진리집합이 ' + zP + ' 의 진리집합에 포함된다.', M + zK + ' ≤ ' + sg(l2) + ' 이고 ' + h2 + ' ≤ ' + zK, zK + ' ≥ ' + (-l2) + ' 이고 ' + zK + ' ≥ ' + h2, '자연수 ' + zK + ' 의 최솟값은 ' + Math.max(-l2, h2)] };
    var le = t ? ' ≤ ' : ' &lt; ';
    return { q: '두 조건 ' + zP + ': ' + sg(lo) + le + X + le + sg(hi) + ', ' + zQ + ': ' + A + ' &lt; ' + X + ' &lt; ' + A + ' + ' + w + ' 에 대하여 ' + zP + ' 가 ' + zQ + ' 이기 위한 충분조건이 되도록 하는 정수 ' + A + ' 의 개수는?', a: String(cnt), p: { t: t, lo: lo, hi: hi, w: w },
      hint: zP + ' 의 범위가 ' + zQ + ' 의 범위 안에 들어가야 해. 수직선에 그리고 양 끝을 하나씩 견줘. 끝이 같아도 되는지도 따져.',
      sol: [zP + ' 가 ' + zQ + ' 이기 위한 충분조건이면 ' + zP + ' 의 진리집합이 ' + zQ + ' 의 진리집합에 포함된다.',
        t ? A + ' &lt; ' + sg(lo) + ' 이고 ' + A + ' + ' + w + ' &gt; ' + sg(hi) + ' 이다. ' + zP + ' 는 끝의 수를 포함하고 ' + zQ + ' 는 포함하지 않으므로 끝이 같으면 안 된다.' : A + ' ≤ ' + sg(lo) + ' 이고 ' + A + ' + ' + w + ' ≥ ' + sg(hi) + ' 이다. 두 범위 모두 끝의 수를 포함하지 않으므로 끝이 같아도 된다.',
        sg(hi - w) + (t ? ' &lt; ' : ' ≤ ') + A + (t ? ' &lt; ' : ' ≤ ') + sg(lo),
        '정수 ' + A + ' 는 ' + zlst(t ? hi - w + 1 : hi - w, t ? lo - 1 : lo) + ' 의 ' + cnt + '개'] };
  });
  add('Z3', 'amx', 2, function () {
    var t = ri(0, 1), a = ri(1, 4), k = ri(2, 4), d = poly([-a, 1]), f = fr(String(k * k), d);
    if (t === 0) return { q: X + ' &gt; ' + a + ' 일 때, ' + znb(X + ' + ' + f) + ' 의 최솟값은?', a: String(2 * k + a), p: { t: t, a: a, k: k },
      hint: '분모와 같은 ' + d + ' 를 앞에 만들어. ' + X + ' = ' + par(d) + ' + ' + a + ' 로 고쳐 쓰면 곱이 일정한 두 양수가 보여.',
      sol: [X + ' &gt; ' + a + ' 이면 ' + d + ' &gt; 0 이므로 ' + d + ' 와 ' + f + ' 는 모두 양수다.', znb(X + ' + ' + f + ' = ' + par(d) + ' + ' + f + ' + ' + a), znb('≥ 2' + rt(par(d) + ' × ' + f) + ' + ' + a + ' = 2' + rt(k * k) + ' + ' + a + ' = ' + (2 * k + a)), '등호는 ' + d + ' = ' + k + ', 곧 ' + X + ' = ' + (a + k) + ' 일 때 성립한다. 최솟값은 ' + (2 * k + a)] };
    var P = pick([[1, 4, 4], [1, 9, 6], [4, 9, 12], [2, 8, 8], [1, 16, 8], [4, 1, 4], [9, 1, 6]]), f1 = fr((P[0] === 1 ? '' : P[0]) + zB, zVa), f2 = fr((P[1] === 1 ? '' : P[1]) + zVa, zB);
    return { q: zVa + ' &gt; 0, ' + zB + ' &gt; 0 일 때, ' + znb(f1 + ' + ' + f2) + ' 의 최솟값은?', a: String(P[2]), p: { t: t, m: P[0], n: P[1] },
      hint: '두 분수를 곱하면 ' + zVa + ' 와 ' + zB + ' 가 모두 약분돼. 곱이 일정한 두 양수의 합이야.',
      sol: [f1 + ' 와 ' + f2 + ' 는 모두 양수이므로 산술평균과 기하평균의 관계를 쓴다.', znb(f1 + ' + ' + f2 + ' ≥ 2' + rt(f1 + ' × ' + f2) + ' = 2' + rt(P[0] * P[1]) + ' = ' + P[2]), '등호는 ' + f1 + ' = ' + f2 + ' 일 때 성립한다. 최솟값은 ' + P[2]] };
  });
  add('Z3', 'amprod', 2, function () {
    var P = pick([[1, 4, 9], [1, 9, 16], [4, 9, 25], [2, 8, 18], [1, 1, 4], [4, 4, 16], [1, 16, 25], [4, 1, 9], [9, 1, 16]]), p = P[0], q = P[1], ab = zVa + zB, f = fr(String(p * q), ab), g = Math.round(Math.sqrt(p * q));
    return { q: zVa + ' &gt; 0, ' + zB + ' &gt; 0 일 때, ' + znb(par(zVa + ' + ' + fr(String(p), zB)) + par(zB + ' + ' + fr(String(q), zVa))) + ' 의 최솟값은?', a: String(P[2]), p: { p: p, q: q },
      hint: '괄호마다 따로 부등식을 쓰면 안 돼. 먼저 전개해서 곱이 일정한 두 항을 찾아.',
      sol: ['전개하면 ' + znb(ab + ' + ' + q + ' + ' + p + ' + ' + f + ' = ' + ab + ' + ' + f + ' + ' + (p + q)), ab + ' 와 ' + f + ' 는 모두 양수이고 곱이 ' + p * q + ' ' + ro(p * q) + ' 일정하다.', znb(ab + ' + ' + f + ' ≥ 2' + rt(p * q) + ' = ' + 2 * g), '최솟값은 ' + 2 * g + ' + ' + (p + q) + ' = ' + P[2] + ' 이다. 등호는 ' + ab + ' = ' + g + ' 일 때 성립한다.'] };
  });
  add('Z3', 'amfence', 2, function () {
    var t = ri(0, 2), k = ri(2, 6), um = zup('m'), m2 = um + sup(2), Y = Yz, L, val;
    if (t === 0) return { q: '넓이가 ' + k * k + ' ' + m2 + ' 인 직사각형 모양의 꽃밭의 둘레의 길이의 최솟값은 몇 ' + um + ' 인가?', a: String(4 * k), p: { t: t, k: k },
      hint: '가로와 세로의 길이를 두 문자로 놓아. 곱이 정해져 있으니 합의 최솟값을 구할 수 있어.',
      sol: ['가로의 길이를 ' + X + ' ' + um + ', 세로의 길이를 ' + Y + ' ' + um + ' 라 하면 ' + X + Y + ' = ' + k * k + ' 이고 ' + X + ' &gt; 0, ' + Y + ' &gt; 0 이다.', X + ' + ' + Y + ' ≥ 2' + rt(X + Y) + ' = 2' + rt(k * k) + ' = ' + 2 * k, '둘레의 길이는 2' + par(X + ' + ' + Y) + ' ≥ ' + 4 * k, '등호는 ' + X + ' = ' + Y + ' = ' + k + ' 일 때 성립한다. 최솟값은 ' + 4 * k + ' ' + um] };
    if (t === 1) return { q: '둘레의 길이가 ' + 4 * k + ' ' + um + ' 인 직사각형의 넓이의 최댓값은 몇 ' + m2 + ' 인가?', a: String(k * k), p: { t: t, k: k },
      hint: '가로와 세로의 길이의 합이 정해져 있어. 합이 일정하면 두 수가 같을 때 곱이 가장 커.',
      sol: ['가로의 길이를 ' + X + ' ' + um + ', 세로의 길이를 ' + Y + ' ' + um + ' 라 하면 2' + par(X + ' + ' + Y) + ' = ' + 4 * k + ' 에서 ' + X + ' + ' + Y + ' = ' + 2 * k, X + ' + ' + Y + ' ≥ 2' + rt(X + Y) + ' 이므로 ' + 2 * k + ' ≥ 2' + rt(X + Y) + ', 곧 ' + rt(X + Y) + ' ≤ ' + k, '양변을 제곱하면 ' + X + Y + ' ≤ ' + k * k, '등호는 ' + X + ' = ' + Y + ' = ' + k + ' 일 때 성립한다. 최댓값은 ' + k * k + ' ' + m2] };
    k = ri(2, 5); L = 4 * k; val = 2 * k * k;
    return { q: '길이가 ' + L + ' ' + um + ' 인 철망을 모두 써서, 벽을 한 변으로 하는 직사각형 모양의 닭장을 만든다. 벽에는 철망을 치지 않을 때, 닭장의 넓이의 최댓값은 몇 ' + m2 + ' 인가?', a: String(val), p: { t: t, k: k },
      hint: '벽과 나란한 변을 ' + X + ', 나머지 두 변을 각각 ' + Y + ' 로 놓으면 ' + X + ' + 2' + Y + ' = ' + L + ' 야. 두 양수 ' + X + ' 와 2' + Y + ' 에 산술평균과 기하평균의 관계를 써.',
      sol: ['벽과 나란한 변의 길이를 ' + X + ' ' + um + ', 나머지 두 변의 길이를 각각 ' + Y + ' ' + um + ' 라 하면 ' + X + ' + 2' + Y + ' = ' + L, X + ' + 2' + Y + ' ≥ 2' + rt('2' + X + Y) + ' 이므로 ' + L + ' ≥ 2' + rt('2' + X + Y) + ', 곧 ' + rt('2' + X + Y) + ' ≤ ' + 2 * k, '양변을 제곱하면 2' + X + Y + ' ≤ ' + 4 * k * k + ', ' + X + Y + ' ≤ ' + val, '등호는 ' + X + ' = 2' + Y + ', 곧 ' + X + ' = ' + 2 * k + ', ' + Y + ' = ' + k + ' 일 때 성립한다. 최댓값은 ' + val + ' ' + m2] };
  });
  add('Z3', 'fcnt', 2, function () {
    var t = ri(0, 3), m = ri(2, 3), n = t === 2 ? ri(3, 4) : ri(3, 5), val, sol;
    if (t === 2) m = n;
    if (t === 1 && n === m) n = m + 1;
    var Xs = '{' + upto(1, m).join(', ') + '}', Ys = '{' + upto(m + 1, m + n).join(', ') + '}', fs = upto(1, m, function (i) { return zF + par(String(i)); });
    if (t === 0) { val = Math.pow(n, m); sol = ['X 의 원소 ' + m + '개 각각에 Y 의 원소 ' + n + '개 가운데 하나를 대응시킨다. 같은 원소를 여러 번 골라도 된다.', upto(1, m, function () { return String(n); }).join(' × ') + ' = ' + val]; }
    else if (t === 3) { val = n; sol = ['상수함수는 X 의 모든 원소에 Y 의 같은 원소 하나를 대응시킨다.', '그 원소를 고르는 방법은 ' + n + '가지'] ; }
    else { val = P(n, m); sol = [(t === 2 ? 'X 와 Y 의 원소의 개수가 같으므로, 함숫값이 서로 다르면 일대일대응이다. ' : '일대일함수는 함숫값이 서로 달라야 한다. ') + fs.map(function (f, i) { return f + ' ' + jo(i + 1, '은', '는') + ' ' + (i ? '남은 ' : '') + (n - i) + '가지'; }).join(', ') + '다.', upto(0, m - 1, function (i) { return String(n - i); }).join(' × ') + ' = ' + val]; }
    return { q: '두 집합 X = ' + Xs + ', Y = ' + Ys + ' 에 대하여 X 에서 Y 로의 ' + ['함수', '일대일함수', '일대일대응', '상수함수'][t] + '의 개수는?', a: String(val), p: { t: t, m: m, n: n },
      hint: ['X 의 원소마다 갈 곳을 하나씩 골라. 고르는 방법의 수를 곱해.', '함숫값이 겹치면 안 돼. 앞에서 쓴 원소는 빼고 골라.', '함숫값이 겹치지 않고 Y 의 원소가 남지도 않아야 해. 앞에서 쓴 원소는 빼고 골라.', '상수함수는 함숫값이 하나뿐이야. 그 값을 고르는 방법만 세면 돼.'][t], sol: sol };
  });
  add('Z3', 'fbij', 2, function () {
    var s = pick([1, -1]), a = s * ri(1, 3), b = ri(-4, 4), p = ri(-2, 1), q = p + ri(1, 3), fp = a * p + b, fq = a * q + b, lo = Math.min(fp, fq), hi = Math.max(fp, fq);
    function lin(c) { return c === 0 ? zB : zco(c, zVa) + ' + ' + zB; }
    return { q: '정의역이 {' + X + ' | ' + sg(p) + ' ≤ ' + X + ' ≤ ' + sg(q) + '}, 공역이 {' + Yz + ' | ' + sg(lo) + ' ≤ ' + Yz + ' ≤ ' + sg(hi) + '} 인 함수 ' + zF + par(X) + ' = ' + zVa + X + ' + ' + zB + ' 가 일대일대응일 때, 상수 ' + zVa + ', ' + zB + ' 에 대하여 ' + zVa + ' + ' + zB + ' 의 값은? (단, ' + zVa + (s > 0 ? ' &gt; 0)' : ' &lt; 0)'), a: String(a + b), p: { a: a, b: b, p: p, q: q },
      hint: '일대일대응이면 치역과 공역이 같아. 직선이니까 정의역의 양 끝이 공역의 양 끝으로 가. ' + zVa + ' 의 부호로 어느 끝이 어느 끝으로 가는지 정해.',
      sol: [zVa + (s > 0 ? ' &gt; 0 이면 ' + X + ' 가 커질 때 함숫값도 커진다.' : ' &lt; 0 이면 ' + X + ' 가 커질 때 함숫값은 작아진다.') + ' 치역이 공역과 같으려면 정의역의 양 끝이 공역의 양 끝에 대응해야 한다.',
        zF + par(sg(p)) + ' = ' + sg(fp) + ', ' + zF + par(sg(q)) + ' = ' + sg(fq), lin(p) + ' = ' + sg(fp) + ', ' + lin(q) + ' = ' + sg(fq),
        '둘째 식에서 첫째 식을 빼면 ' + (q - p === 1 ? '' : (q - p) + zVa + ' = ' + sg(fq - fp) + ' 이므로 ') + zVa + ' = ' + sg(a) + ' 이다. 첫째 식에 넣으면 ' + zB + ' = ' + sg(b), zVa + ' + ' + zB + ' = ' + sg(a + b)] };
  });
  add('Z3', 'fsub', 2, function () {
    var t = ri(0, 1), a = pick([2, 3, -2]), b = nz(-3, 3), fx = zF + par(X) + ' = ' + poly([b, a]);
    if (t === 0) { var p = nz(-3, 3), q = ri(-3, 3), k0 = ri(1, 3), c = a * p, d = a * q + b, gx = zG + par(X), val = p * k0 + q;
      return { q: '함수 ' + fx + ' 에 대하여 ' + par(zF + ' ∘ ' + zG) + par(X) + ' = ' + poly([d, c]) + ' 를 만족시키는 함수 ' + zG + ' 에 대하여 ' + zG + par(String(k0)) + ' 의 값은?', a: String(val), p: { t: t, a: a, b: b, p: p, q: q, k: k0 },
        hint: par(zF + ' ∘ ' + zG) + par(X) + ' 는 ' + zF + ' 의 ' + X + ' 자리에 ' + gx + ' 를 통째로 넣은 거야. 그 식을 주어진 식과 같다고 놓아.',
        sol: [zF + par(gx) + ' = ' + zmc(a) + gx + zpm(b), zmc(a) + gx + zpm(b) + ' = ' + poly([d, c]) + ' 이므로 ' + zmc(a) + gx + ' = ' + poly([d - b, c]), gx + ' = ' + poly([q, p]), zG + par(String(k0)) + ' = ' + sg(val)] }; }
    var x0 = nz(-3, 3), kk = a * x0 + b, c2 = nz(-3, 3), d2 = ri(-4, 4), v2 = c2 * x0 + d2;
    return { q: '함수 ' + fx + ' 에 대하여 ' + par(zH + ' ∘ ' + zF) + par(X) + ' = ' + poly([d2, c2]) + ' 를 만족시키는 함수 ' + zH + ' 에 대하여 ' + zH + par(sg(kk)) + ' 의 값은?', a: String(v2), p: { t: t, a: a, b: b, x0: x0, c: c2, d: d2 },
      hint: zH + par(zF + par(X)) + ' 의 식을 알아. ' + zF + par(X) + ' = ' + sg(kk) + ' ' + jo(kk, '이', '가') + ' 되는 ' + X + ' 를 찾아서 넣으면 돼.',
      sol: [zH + par(zF + par(X)) + ' = ' + poly([d2, c2]) + ' 에서 ' + zF + par(X) + ' = ' + sg(kk) + ' ' + jo(kk, '이', '가') + ' 되는 ' + X + ' 를 찾는다.', poly([b, a]) + ' = ' + sg(kk) + ' 에서 ' + X + ' = ' + sg(x0), X + ' = ' + sg(x0) + ' ' + jo(x0, '을', '를') + ' 넣으면 ' + zH + par(sg(kk)) + ' = ' + (Math.abs(c2) === 1 ? (c2 < 0 ? M : '') + pn(x0) : sg(c2) + ' × ' + pn(x0)) + (d2 ? zpm(d2) : '') + ' = ' + sg(v2)] };
  });
  add('Z3', 'finv2', 2, function () {
    var m = ri(2, 4), c = nz(-3, 3), f = fr('1', String(m)) + X + zpm(c), val = m - m * c;
    return { q: '함수 ' + zF + par(X) + ' = ' + znb(f) + ' 의 역함수가 ' + zFi + par(X) + ' = ' + zVa + X + ' + ' + zB + ' 일 때, 상수 ' + zVa + ', ' + zB + ' 에 대하여 ' + zVa + ' + ' + zB + ' 의 값은?', a: String(val), p: { m: m, c: c },
      hint: Yz + ' = ' + f + ' 를 ' + X + ' 에 대하여 풀어. 그다음 ' + X + ' 와 ' + Yz + ' 를 서로 바꿔.',
      sol: [znb(Yz + ' = ' + f) + ' 를 ' + X + ' 에 대하여 푼다. ' + znb(fr('1', String(m)) + X + ' = ' + Yz + zpm(-c)) + ' 에서 ' + X + ' = ' + poly([-m * c, m], Yz), X + ' 와 ' + Yz + ' 를 서로 바꾸면 ' + Yz + ' = ' + poly([-m * c, m]), zVa + ' = ' + m + ', ' + zB + ' = ' + sg(-m * c) + ' 이므로 ' + zVa + ' + ' + zB + ' = ' + sg(val)] };
  });
  add('Z3', 'finvc', 2, function () {
    var t = ri(0, 2), a1 = pick([1, 2, 3]), a2 = pick([2, 3, -1, -2]), b1, b2 = nz(-4, 4), x0 = nz(-3, 3), k, y0, val, sol, ask;
    var fx = zF + par(X) + ' = ', gx = zG + par(X) + ' = ';
    if (t === 1) { do { k = nz(-3, 3); b2 = nz(-4, 4); x0 = nz(-3, 3); y0 = a2 * k + b2; b1 = y0 - a1 * x0; } while (b1 === 0 || Math.abs(b1) > 9);
      ask = par(zFi + ' ∘ ' + zG) + par(sg(k)); val = x0;
      sol = [ask + ' = ' + zFi + par(zG + par(sg(k))), zG + par(sg(k)) + ' = ' + sg(y0), zFi + par(sg(y0)) + ' 의 값: ' + poly([b1, a1]) + ' = ' + sg(y0) + ' 에서 ' + X + ' = ' + sg(x0)]; }
    else { b1 = nz(-4, 4); y0 = a1 * x0 + b1;
      if (t === 0) { k = a2 * y0 + b2; ask = par(zG + ' ∘ ' + zF) + sup(M + '1') + par(sg(k)); val = x0;
        sol = [par(zG + ' ∘ ' + zF) + sup(M + '1') + ' = ' + zFi + ' ∘ ' + zGi + ' 이므로 ' + zFi + par(zGi + par(sg(k))) + ' 를 구한다.', zGi + par(sg(k)) + ' 의 값: ' + poly([b2, a2]) + ' = ' + sg(k) + ' 에서 ' + X + ' = ' + sg(y0), zFi + par(sg(y0)) + ' 의 값: ' + poly([b1, a1]) + ' = ' + sg(y0) + ' 에서 ' + X + ' = ' + sg(x0)]; }
      else { k = a2 * x0 + b2; ask = par(zF + ' ∘ ' + zGi) + par(sg(k)); val = y0;
        sol = [ask + ' = ' + zF + par(zGi + par(sg(k))), zGi + par(sg(k)) + ' 의 값: ' + poly([b2, a2]) + ' = ' + sg(k) + ' 에서 ' + X + ' = ' + sg(x0), zF + par(sg(x0)) + ' = ' + sg(y0)]; } }
    return { q: '두 함수 ' + fx + poly([b1, a1]) + ', ' + gx + poly([b2, a2]) + ' 에 대하여 ' + ask + ' 의 값은?', a: String(val), p: { t: t, a1: a1, b1: b1, a2: a2, b2: b2, k: k },
      hint: t === 0 ? '합성함수의 역함수는 순서가 뒤집혀. ' + zG + ' 를 먼저 되돌리고 ' + zF + ' 를 되돌려.' : '오른쪽에 적힌 함수부터 계산해. 역함수의 값은 식을 구하지 말고 방정식을 풀어서 찾아.', sol: sol };
  });
  add('Z3', 'fxsec', 2, function () {
    var t = ri(0, 1), a, m, b, x0, f, mid;
    if (t === 0) { a = ri(2, 4); x0 = nz(-3, 3); b = -(a - 1) * x0; f = poly([b, a]); mid = zmc(a - 1) + X + ' = ' + sg(-b); }
    else { m = ri(2, 3); b = nz(-2, 2) * (m - 1); x0 = b * m / (m - 1); f = fr('1', String(m)) + X + zpm(b); mid = fr(String(m - 1), String(m)) + X + ' = ' + sg(b); }
    return { q: '함수 ' + zF + par(X) + ' = ' + znb(f) + ' 의 그래프와 그 역함수 ' + Yz + ' = ' + zFi + par(X) + ' 의 그래프의 교점의 좌표를 ' + par(zVa + ', ' + zB) + ' 라 할 때, ' + zVa + ' + ' + zB + ' 의 값은?', a: String(2 * x0), p: { t: t, a: a, m: m, b: b },
      hint: '역함수의 식을 구하지 않아도 돼. 두 그래프는 직선 ' + Yz + ' = ' + X + ' 에 대하여 대칭이니까, 교점이 이 직선 위에 있어.',
      sol: [X + ' 가 커질 때 함숫값도 커지는 함수다. 이런 함수의 그래프와 그 역함수의 그래프의 교점은 직선 ' + Yz + ' = ' + X + ' 위에 있다.', znb(f + ' = ' + X) + ' 를 푼다.', znb(mid) + ' 에서 ' + X + ' = ' + sg(x0), '교점은 ' + zpt(x0, x0) + ' 이므로 ' + zVa + ' + ' + zB + ' = ' + sg(2 * x0)] };
  });
  add('Z3', 'rsum', 2, function () {
    var t = ri(0, 1);
    function fac(s) { return s ? par(poly([s, 1])) : X; }
    if (t === 0) { var n1 = ri(1, 3), n2, p, q;
      do { n2 = nz(-3, 3); p = nz(-3, 3); q = nz(-3, 3); } while (p === q || n1 + n2 === 0);
      var A = n1 + n2, Bc = -n1 * q - n2 * p, den = lf(p) + lf(q), n2a = Math.abs(n2), op = n2 < 0 ? ' ' + M + ' ' : ' + ';
      return { q: znb(fr(String(n1), poly([-p, 1])) + op + fr(String(n2a), poly([-q, 1]))) + ' = ' + znb(fr(zVa + X + ' + ' + zB, den)) + ' 일 때, 상수 ' + zVa + ', ' + zB + ' 에 대하여 ' + zVa + ' + ' + zB + ' 의 값은?', a: String(A + Bc), p: { t: t, n1: n1, n2: n2, p: p, q: q },
        hint: '분모가 다르면 통분해. 앞의 분수에는 ' + lf(q) + ' 를, 뒤의 분수에는 ' + lf(p) + ' 를 분모와 분자에 곱해.',
        sol: ['통분하면 ' + fr((n1 === 1 ? '' : n1) + lf(q) + op + (n2a === 1 ? '' : n2a) + lf(p), den), '분자를 정리하면 ' + poly([-n1 * q, n1]) + (n2 < 0 ? ' ' + M + ' ' : ' + ') + par(poly([-n2a * p, n2a])) + ' = ' + poly([Bc, A]), zVa + ' = ' + sg(A) + ', ' + zB + ' = ' + sg(Bc) + ' 이므로 ' + zVa + ' + ' + zB + ' = ' + sg(A + Bc)] }; }
    var g = ri(1, 3), n = ri(2, 3), s0 = ri(0, 2), terms = upto(0, n - 1, function (i) { return fr(String(g), fac(s0 + i * g) + fac(s0 + (i + 1) * g)); }), end = s0 + n * g, f1 = fr('1', s0 ? poly([s0, 1]) : X), f2 = fr('1', poly([end, 1])), fin = fac(s0) + fac(end);
    return { q: znb(terms.join(' + ')) + ' = ' + znb(fr(zK, fin)) + ' 일 때, 상수 ' + zK + ' 의 값은?', a: String(n * g), p: { t: t, g: g, n: n, s0: s0 },
      hint: '분수 하나를 두 분수의 차로 쪼개. ' + terms[0] + ' = ' + f1 + ' ' + M + ' ' + fr('1', poly([s0 + g, 1])) + ' 이야. 쪼개서 더하면 가운데가 지워져.',
      sol: [znb(terms[0] + ' = ' + f1 + ' ' + M + ' ' + fr('1', poly([s0 + g, 1]))) + ' 이다. 분모의 두 인수의 차가 ' + g + ' 이기 때문이다.', '모든 항을 이렇게 쪼개어 더하면 가운데 항이 지워지고 ' + znb(f1 + ' ' + M + ' ' + f2) + ' 만 남는다.', '통분하면 ' + znb(fr(par(poly([end, 1])) + ' ' + M + ' ' + fac(s0), fin) + ' = ' + fr(String(n * g), fin)), zK + ' = ' + n * g] };
  });
  add('Z3', 'rform', 2, function () {
    var a = nz(-3, 3), c = nz(-4, 4), k, b;
    do { k = nz(-5, 5); b = k + a * c; } while (b === 0);
    var den = poly([c, 1]), val = k - c + a, P = zP, Q = zQ;
    return { q: '함수 ' + znb(Yz + ' = ' + fr(poly([b, a]), den)) + ' 의 식을 ' + znb(Yz + ' = ' + fr(zK, X + ' ' + M + ' ' + P) + ' + ' + Q) + ' 꼴로 나타낼 때, 상수 ' + zK + ', ' + P + ', ' + Q + ' 에 대하여 ' + zK + ' + ' + P + ' + ' + Q + ' 의 값은?', a: String(val), p: { a: a, b: b, c: c },
      hint: '분자를 분모로 나눠. 분자 ' + poly([b, a]) + ' 안에서 ' + den + ' 의 ' + sg(a) + '배를 떼어 내고 남는 수를 봐.',
      sol: ['분자를 분모로 나눈다. ' + poly([b, a]) + ' = ' + zmc(a) + par(den) + zpm(k), znb(Yz + ' = ' + fr(zmc(a) + par(den) + zpm(k), den) + ' = ' + fr(sg(k), den) + zpm(a)), den + ' = ' + X + ' ' + M + ' ' + pn(-c) + ' 이므로 ' + zK + ' = ' + sg(k) + ', ' + P + ' = ' + sg(-c) + ', ' + Q + ' = ' + sg(a), zK + ' + ' + P + ' + ' + Q + ' = ' + sg(val)] };
  });
  add('Z3', 'rmaxmin', 2, function () {
    var K = pick([2, 4, 6, 8, 12, -2, -4, -6, -8, -12]), D = [1, 2, 3, 4, 6, 8, 12].filter(function (d) { return Math.abs(K) % d === 0; }), d1, d2, p = ri(-3, 3), q = ri(-3, 3), t = ri(0, 1);
    do { d1 = pick(D); d2 = pick(D); } while (d1 >= d2 || d2 > 6);
    var x1 = p + d1, x2 = p + d2, v1 = K / d1 + q, v2 = K / d2 + q, val = t ? Math.min(v1, v2) : Math.max(v1, v2), den = poly([-p, 1]), e = fr(sg(K), den) + (q ? zpm(q) : '');
    return { q: sg(x1) + ' ≤ ' + X + ' ≤ ' + sg(x2) + ' 에서 함수 ' + znb(Yz + ' = ' + e) + ' 의 ' + (t ? '최솟값' : '최댓값') + '은?', a: String(val), p: { t: t, K: K, p: p, q: q, d1: d1, d2: d2 },
      hint: '점근선 ' + X + ' = ' + sg(p) + ' 의 오른쪽 그래프만 보면 돼. 이 범위에서 그래프가 올라가는지 내려가는지 먼저 정하고, 양 끝의 값을 구해.',
      sol: ['점근선은 ' + X + ' = ' + sg(p) + ', ' + Yz + ' = ' + sg(q) + ' 이다. 범위 ' + sg(x1) + ' ≤ ' + X + ' ≤ ' + sg(x2) + ' 는 점근선 ' + X + ' = ' + sg(p) + ' 의 오른쪽에 있다.',
        '분자 ' + sg(K) + (K > 0 ? ' 가 양수이므로 이 범위에서 ' + X + ' 가 커지면 ' + Yz + ' 는 작아진다.' : ' 가 음수이므로 이 범위에서 ' + X + ' 가 커지면 ' + Yz + ' 도 커진다.'),
        X + ' = ' + sg(x1) + ' 일 때 ' + znb(Yz + ' = ' + fr(sg(K), String(d1)) + (q ? zpm(q) : '') + ' = ' + sg(v1)), X + ' = ' + sg(x2) + ' 일 때 ' + znb(Yz + ' = ' + fr(sg(K), String(d2)) + (q ? zpm(q) : '') + ' = ' + sg(v2)),
        (t ? '최솟값은 ' : '최댓값은 ') + sg(val)] };
  });
  add('Z3', 'rinv', 2, function () {
    var a, b, c;
    do { a = nz(-3, 3); c = nz(-3, 3); b = nz(-4, 4); } while (a * c === b);
    var val = -c + b - a, f = fr(poly([b, a]), poly([c, 1]));
    return { q: '함수 ' + zF + par(X) + ' = ' + znb(f) + ' 의 역함수가 ' + znb(zFi + par(X) + ' = ' + fr(zVa + X + ' + ' + zB, X + ' + ' + zCc)) + ' 일 때, 상수 ' + zVa + ', ' + zB + ', ' + zCc + ' 에 대하여 ' + zVa + ' + ' + zB + ' + ' + zCc + ' 의 값은?', a: String(val), p: { a: a, b: b, c: c },
      hint: Yz + ' = ' + f + ' 의 양변에 분모를 곱해. ' + X + ' 가 있는 항을 한쪽으로 모아서 ' + X + ' 에 대하여 푼 다음 ' + X + ' 와 ' + Yz + ' 를 바꿔.',
      sol: [znb(Yz + ' = ' + f) + ' 의 양변에 ' + poly([c, 1]) + ' ' + jo(c, '을', '를') + ' 곱하면 ' + Yz + par(poly([c, 1])) + ' = ' + poly([b, a]),
        X + ' 가 있는 항을 왼쪽으로 모으면 ' + X + par(poly([-a, 1], Yz)) + ' = ' + poly([b, -c], Yz), znb(X + ' = ' + fr(poly([b, -c], Yz), poly([-a, 1], Yz))),
        X + ' 와 ' + Yz + ' 를 서로 바꾸면 ' + znb(Yz + ' = ' + fr(poly([b, -c]), poly([-a, 1]))), zVa + ' = ' + sg(-c) + ', ' + zB + ' = ' + sg(b) + ', ' + zCc + ' = ' + sg(-a) + ' 이므로 ' + zVa + ' + ' + zB + ' + ' + zCc + ' = ' + sg(val)] };
  });
  add('Z3', 'rpass', 2, function () {
    var p = nz(-3, 3), q = nz(-3, 3), dx = pick([1, 2, -1, -2]), k;
    do { k = nz(-6, 6); } while (k % dx !== 0);
    var x0 = p + dx, y0 = q + k / dx, val = -p + q + k, kd = (dx < 0 ? M : '') + (Math.abs(dx) === 1 ? zK : fr(zK, String(Math.abs(dx))));
    return { q: '함수 ' + znb(Yz + ' = ' + fr(zK, X + ' + ' + zVa) + ' + ' + zB) + ' 의 그래프의 점근선이 두 직선 ' + X + ' = ' + sg(p) + ', ' + Yz + ' = ' + sg(q) + ' 이고, 이 그래프가 점 ' + zpt(x0, y0) + ' ' + jo(y0, '을', '를') + ' 지난다. 상수 ' + zVa + ', ' + zB + ', ' + zK + ' 에 대하여 ' + zVa + ' + ' + zB + ' + ' + zK + ' 의 값은?', a: String(val), p: { p: p, q: q, dx: dx, k: k },
      hint: '점근선에서 ' + zVa + ' 와 ' + zB + ' 를 먼저 정해. 세로 점근선은 분모가 0 이 되는 곳이야. 그다음 점의 좌표를 넣어 ' + zK + ' 를 구해.',
      sol: ['점근선 ' + X + ' = ' + sg(p) + ' 에서 분모가 0 이 되므로 ' + sg(p) + ' + ' + zVa + ' = 0, ' + zVa + ' = ' + sg(-p), '점근선이 ' + Yz + ' = ' + sg(q) + ' 이므로 ' + zB + ' = ' + sg(q),
        znb(Yz + ' = ' + fr(zK, poly([-p, 1])) + zpm(q)) + ' 에 점 ' + zpt(x0, y0) + ' 의 좌표를 넣으면 ' + znb(sg(y0) + ' = ' + kd + zpm(q)), (dx === 1 ? '' : kd + ' = ' + sg(y0 - q) + ' 이므로 ') + zK + ' = ' + sg(k), zVa + ' + ' + zB + ' + ' + zK + ' = ' + sg(val)] };
  });
  add('Z3', 'irat', 2, function () {
    var t = ri(0, 1), n = ri(2, 5), x0 = n * n - 1, r1 = rt(X + ' + 1'), r0 = rt(X), b = pick([9, 16, 25]), m = Math.round(Math.sqrt(b)), K = zK;
    if (t === 0) return { q: X + ' = ' + x0 + ' 일 때, ' + znb(fr('1', r1 + ' + ' + r0) + ' + ' + fr('1', r1 + ' ' + M + ' ' + r0)) + ' 의 값은?', a: String(2 * n), p: { t: t, n: n },
      hint: '수를 바로 넣지 말고 먼저 통분해. 두 분모를 곱하면 근호가 없어져.',
      sol: ['통분한다. 분모는 ' + znb(par(r1 + ' + ' + r0) + par(r1 + ' ' + M + ' ' + r0) + ' = ' + par(X + ' + 1') + ' ' + M + ' ' + X + ' = 1'), '분자는 ' + znb(par(r1 + ' ' + M + ' ' + r0) + ' + ' + par(r1 + ' + ' + r0) + ' = 2' + r1), X + ' = ' + x0 + ' ' + jo(x0, '을', '를') + ' 넣으면 2' + rt(String(n * n)) + ' = ' + 2 * n] };
    function tm(k) { return fr('1', rt(String(k + 1)) + ' + ' + (k === 1 ? '1' : rt(String(k)))); }
    return { q: znb(tm(1) + ' + ' + tm(2) + ' + … + ' + tm(b - 1)) + ' 의 값은?', a: String(m - 1), p: { t: t, b: b },
      hint: '분모를 하나씩 유리화해. ' + tm(2) + ' = ' + rt('3') + ' ' + M + ' ' + rt('2') + ' 야. 모두 고쳐서 더하면 가운데가 지워져.',
      sol: [znb(fr('1', rt(K + ' + 1') + ' + ' + rt(K))) + ' 의 분모를 유리화하면 ' + znb(rt(K + ' + 1') + ' ' + M + ' ' + rt(K)) + ' 이다. 분모가 ' + par(K + ' + 1') + ' ' + M + ' ' + K + ' = 1 이 되기 때문이다.',
        '모든 항을 이렇게 고치면 ' + znb(par(rt('2') + ' ' + M + ' 1') + ' + ' + par(rt('3') + ' ' + M + ' ' + rt('2')) + ' + … + ' + par(rt(String(b)) + ' ' + M + ' ' + rt(String(b - 1)))),
        '가운데 항이 모두 지워지고 ' + rt(String(b)) + ' ' + M + ' 1 만 남는다.', rt(String(b)) + ' ' + M + ' 1 = ' + m + ' ' + M + ' 1 = ' + (m - 1)] };
  });
  add('Z3', 'idom', 1, function () {
    var a = pick([1, 2, 3, -1, -2]), p = nz(-4, 4), q = nz(-4, 4), s = pick([1, -1]), inner = poly([-a * p, a]), e = (s < 0 ? M : '') + rt(inner) + zpm(q), gx = a > 0 ? ' ≥ ' : ' ≤ ', gy = s > 0 ? ' ≥ ' : ' ≤ ';
    return { q: '함수 ' + znb(Yz + ' = ' + e) + ' 의 정의역이 {' + X + ' | ' + X + gx + zVa + '}, 치역이 {' + Yz + ' | ' + Yz + gy + zB + '} 일 때, 상수 ' + zVa + ', ' + zB + ' 에 대하여 ' + zVa + ' + ' + zB + ' 의 값은?', a: String(p + q), p: { a: a, p: p, q: q, s: s },
      hint: '근호 안의 식의 값이 0 이상이 되는 ' + X + ' 의 범위가 정의역이야. 근호의 값은 0 이상이라는 것으로 치역을 구해.',
      sol: ['근호 안의 식의 값이 0 이상이어야 한다. ' + inner + ' ≥ 0 에서 ' + X + gx + sg(p) + (a < 0 ? ' 이다. 음수로 나누면 부등호의 방향이 바뀐다.' : ''),
        (s > 0 ? rt(inner) + ' ≥ 0 이므로 ' : rt(inner) + ' ≥ 0 이므로 ' + M + rt(inner) + ' ≤ 0 이고, ') + Yz + gy + sg(q), zVa + ' = ' + sg(p) + ', ' + zB + ' = ' + sg(q) + ' 이므로 ' + zVa + ' + ' + zB + ' = ' + sg(p + q)] };
  });
  add('Z3', 'imax', 2, function () {
    var c = ri(-3, 3), d = ri(-3, 3), n1 = ri(0, 2), n2 = n1 + ri(1, 2), s = pick([1, -1]), u = pick([1, -1]), t = ri(0, 1);
    var xa = u > 0 ? n1 * n1 - c : c - n2 * n2, xb = u > 0 ? n2 * n2 - c : c - n1 * n1, na = u > 0 ? n1 : n2, nb = u > 0 ? n2 : n1, va = s * na + d, vb = s * nb + d, val = t ? Math.min(va, vb) : Math.max(va, vb);
    var inner = u > 0 ? poly([c, 1]) : c > 0 ? c + ' ' + M + ' ' + X : poly([c, -1]), sgn = s < 0 ? M : '', e = sgn + rt(inner) + (d ? zpm(d) : ''), up = s * u > 0;
    function at(x, n, vv) { return X + ' = ' + sg(x) + ' 일 때 ' + znb(Yz + ' = ' + sgn + rt(String(n * n)) + (d ? zpm(d) : '') + ' = ' + sg(vv)); }
    return { q: sg(xa) + ' ≤ ' + X + ' ≤ ' + sg(xb) + ' 에서 함수 ' + znb(Yz + ' = ' + e) + ' 의 ' + (t ? '최솟값' : '최댓값') + '은?', a: String(val), p: { t: t, c: c, d: d, n1: n1, n2: n2, s: s, u: u },
      hint: X + ' 가 커질 때 근호 안의 값이 커지는지 작아지는지 봐. 근호 앞의 부호까지 보면 그래프가 올라가는지 내려가는지 알 수 있어. 답은 범위의 끝에서 나와.',
      sol: [X + ' 가 커지면 근호 안의 값 ' + inner + ' ' + (u > 0 ? '도 커진다.' : '는 작아진다.') + (s < 0 ? ' 근호 앞에 ' + M + ' 가 있으므로 ' : ' 그래서 ') + Yz + ' 는 ' + (up ? '커진다.' : '작아진다.'), at(xa, na, va) + ', ' + at(xb, nb, vb), (t ? '최솟값은 ' : '최댓값은 ') + sg(val)] };
  });
  add('Z3', 'iline', 2, function () {
    var t = ri(0, 1), p = ri(-3, 3), cur = '2' + rt(poly([-p, 1])), kt = 1 - p, ks = -p, c4 = 4 - 4 * p, D4 = fr(v('D'), '4');
    var quad = zX2 + ' + ' + par('2' + zK + ' ' + M + ' 4') + X + ' + ' + zK + sup(2) + (p ? zpm(4 * p) : '') + ' = 0';
    var s1 = znb(cur + ' = ' + X + ' + ' + zK) + ' 의 양변을 제곱하면 ' + znb('4' + lf(p) + ' = ' + zsq(X + ' + ' + zK)), s2 = '정리하면 ' + znb(quad), s3 = '접하면 이 이차방정식이 중근을 가진다. ' + znb(D4 + ' = ' + zsq(zK + ' ' + M + ' 2') + ' ' + M + ' ' + par(zK + sup(2) + (p ? zpm(4 * p) : '')) + ' = ' + (c4 ? sg(c4) + ' ' + M + ' 4' + zK : M + '4' + zK) + ' = 0') + ' 에서 ' + zK + ' = ' + sg(kt);
    if (t === 0) return { q: '함수 ' + znb(Yz + ' = ' + cur) + ' 의 그래프와 직선 ' + Yz + ' = ' + X + ' + ' + zK + ' 가 접할 때, 상수 ' + zK + ' 의 값은?', a: String(kt), p: { t: t, p: p },
      hint: '두 식을 같다고 놓고 양변을 제곱해. 접한다는 것은 그 이차방정식의 판별식이 0 이라는 뜻이야.',
      sol: [s1, s2, s3] };
    return { q: '함수 ' + znb(Yz + ' = ' + cur) + ' 의 그래프와 직선 ' + Yz + ' = ' + X + ' + ' + zK + ' 가 서로 다른 두 점에서 만나도록 하는 실수 ' + zK + ' 의 값의 범위가 ' + zVa + ' ≤ ' + zK + ' &lt; ' + zB + ' 일 때, ' + zVa + ' + ' + zB + ' 의 값은?', a: String(kt + ks), p: { t: t, p: p },
      hint: '직선을 위아래로 움직여 봐. 그래프가 시작하는 점을 지날 때와 접할 때, 이 두 경우가 범위의 양 끝이야.',
      sol: ['직선이 그래프가 시작하는 점 ' + zpt(p, 0) + ' 을 지날 때: 0 = ' + sg(p) + ' + ' + zK + ' 에서 ' + zK + ' = ' + sg(ks), '접할 때를 구한다. ' + s1, s2, s3,
        '직선이 두 경우 사이에 있을 때 두 점에서 만난다. ' + zK + ' = ' + sg(ks) + ' 이면 시작하는 점까지 2개이므로 들어가고, ' + zK + ' = ' + sg(kt) + ' 이면 접해서 1개이므로 빠진다.', sg(ks) + ' ≤ ' + zK + ' &lt; ' + sg(kt) + ' 이므로 ' + zVa + ' + ' + zB + ' = ' + sg(ks) + zpm(kt) + ' = ' + sg(ks + kt)] };
  });
  add('Z3', 'iinv', 2, function () {
    var t = ri(0, 1);
    if (t === 0) { var p = ri(-3, 3), q = nz(-3, 3), f = rt(poly([-p, 1])) + zpm(q), A = -2 * q, B = q * q + p, val = A + B + q;
      return { q: '함수 ' + znb(Yz + ' = ' + f) + ' 의 역함수가 ' + znb(Yz + ' = ' + zX2 + ' + ' + zVa + X + ' + ' + zB) + ' ' + par(X + ' ≥ ' + zCc) + ' 일 때, 상수 ' + zVa + ', ' + zB + ', ' + zCc + ' 에 대하여 ' + zVa + ' + ' + zB + ' + ' + zCc + ' 의 값은?', a: String(val), p: { t: t, p: p, q: q },
        hint: '처음 함수의 치역이 역함수의 정의역이 돼. 식은 근호만 남기고 양변을 제곱해서 ' + X + ' 에 대하여 풀어.',
        sol: ['처음 함수의 치역은 {' + Yz + ' | ' + Yz + ' ≥ ' + sg(q) + '} 이다. 이것이 역함수의 정의역이 되므로 ' + zCc + ' = ' + sg(q),
          znb(Yz + zpm(-q) + ' = ' + rt(poly([-p, 1]))) + ' 의 양변을 제곱하면 ' + znb(zsq(Yz + zpm(-q)) + ' = ' + poly([-p, 1])), X + ' 에 대하여 풀고 ' + X + ' 와 ' + Yz + ' 를 서로 바꾸면 ' + znb(Yz + ' = ' + zsq(poly([-q, 1])) + (p ? zpm(p) : '')),
          '전개하면 ' + znb(Yz + ' = ' + poly([B, A, 1])), zVa + ' = ' + sg(A) + ', ' + zB + ' = ' + sg(B) + ' 이므로 ' + zVa + ' + ' + zB + ' + ' + zCc + ' = ' + sg(val)] }; }
    var T = pick([[1, 2], [1, 3], [1, 4], [2, 3], [2, 4]]), m = T[0], n = T[1], c = n * (n - m), inner = poly([c, m]), o = n - m;
    return { q: '함수 ' + zF + par(X) + ' = ' + rt(inner) + ' 의 그래프와 그 역함수의 그래프의 교점의 ' + X + '좌표는?', a: String(n), p: { t: t, m: m, n: n },
      hint: '역함수의 식을 구하지 않아도 돼. 교점이 직선 ' + Yz + ' = ' + X + ' 위에 있으니까 ' + rt(inner) + ' = ' + X + ' 를 풀어. 제곱해서 나온 값은 처음 식에 넣어 확인해.',
      sol: [X + ' 가 커질 때 함숫값도 커지는 함수이므로 교점은 직선 ' + Yz + ' = ' + X + ' 위에 있다. ' + znb(rt(inner) + ' = ' + X) + ' 를 푼다.', '양변을 제곱해서 정리하면 ' + poly([-c, -m, 1]) + ' = 0', lf(n) + lf(-o) + ' = 0 에서 ' + X + ' = ' + n + ' 또는 ' + X + ' = ' + sg(-o),
        rt(inner) + ' 의 값은 0 이상이므로 ' + X + ' ≥ 0 이어야 한다. ' + X + ' = ' + sg(-o) + ' ' + jo(o, '은', '는') + ' 버린다.', '교점의 ' + X + '좌표는 ' + n] };
  });
  // ════════ 기초 다지기 끝 ════════
  var NT = {}; 'A2.asym A2.glog A3.gsin A4.cosr A6.tlog A7.nrat A7.ind C1.rat0 C2.maxmin C2.pwq P2.nfind P5.bnp P5.gpdf P6.phat'.split(' ').forEach(function (k) { NT[k] = 1; });
  function unitsOf(subj) { var z = ZUNITS.filter(function (u) { return u.id === subj; }); return z.length ? z : UNITS.filter(function (u) { return !subj || subj === '전체' || u.s === subj || u.id === subj; }); }   // 기초 단원(Z1~Z3)은 그 이름으로 물을 때만 나온다
  function gens(units, tier, cap) {
    var out = [], ok = function (g) { return !cap || !NT[g.id]; };
    units.forEach(function (u) { (G[u.id] || []).forEach(function (g) { if ((!tier || g.t === tier) && ok(g)) out.push(g); }); });
    if (!out.length && tier) units.forEach(function (u) { (G[u.id] || []).forEach(function (g) { if (Math.abs(g.t - tier) <= 1 && (!cap || g.t <= cap) && ok(g)) out.push(g); }); });
    return out;
  }
  // 표기 다듬기: 태그 밖 글자에서만. "+ −4" → "− 4", "− −3" → "+ 3", 문자식 뒤의 " + 0" 지움, 숫자 앞 빼기표는 −
  var SUPS = { '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4', '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9', 'ⁿ': 'n', 'ʳ': 'r', 'ᵐ': 'm', 'ᵏ': 'k', '⁻': '−', '⁺': '+', 'ᐟ': '/' };
  var SUBS = { '₀': '0', '₁': '1', '₂': '2', '₃': '3', '₄': '4', '₅': '5', '₆': '6', '₇': '7', '₈': '8', '₉': '9' };
  function tidy(h) {
    var out = String(h).split(/(<[^>]+>)/).map(function (t, i, arr) {
      if (t.charAt(0) === '<') return t;
      t = t.replace(/-(?=\d)/g, M).replace(/\+\s*−\s*/g, M + ' ').replace(/−\s+−\s*/g, '+ ');
      // "+ 0" 은 문자식 바로 뒤(x + 0, x² + 0)에서만 지운다. "2 + 0 = 2" 같은 숫자 계산에서 지우면 "2 = 2" 가 되어 버린다.
      if (i > 0 && /^<\/(i|sup)>$/.test(arr[i - 1])) t = t.replace(/^\s\+\s0(?=\s|$)/, '');
      return t
        .replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹ⁿʳᵐᵏ⁻⁺ᐟ]+/g, function (m) { return '<sup>' + m.split('').map(function (c) { return SUPS[c]; }).join('') + '</sup>'; })
        .replace(/[₀₁₂₃₄₅₆₇₈₉]+/g, function (m) { return '<sub>' + m.split('').map(function (c) { return SUBS[c]; }).join('') + '</sub>'; })
        .replace(/\^\(([^)]+)\)/g, '<sup>$1</sup>').replace(/([a-zA-Z])_([a-z0-9])/g, '$1<sub>$2</sub>');
    }).join('');
    return josaFix(out.replace(/(^|[\s(=+−·])1(<i>[a-z]<\/i>)/g, '$1$2'));
  }
  /* 식 바로 뒤의 조사는 그 식을 읽은 마지막 소리를 따른다.
     3 을 · 2 를, x 는 · n 은 · r 은, x² 을(제곱), a₅ 가, 분수는 분자로 끝나므로 ⁵⁄₄ 를 · ¹⁄₂ 을, f(3) 을, 점 (1, 2) 를, sin 은 · tan 는.
     (이)야 · (이)라 하면 같은 말도 같다: 3 이야 · 2 야, r 이라 하면 · x 라 하면.
     "t (t > 0) 로 놓으면" 처럼 조건을 덧붙인 괄호는 괄호 앞의 말을 따른다.
     구간별로 정의한 함수 묶음, 한글로 끝나는 괄호, 둘 이상의 글자로 된 이름(AC 따위)은 건드리지 않는다. */
  var JDIG = 'blnbnnblln', JWORD = { sin: 'b', cos: 'b', tan: 'n', log: 'n' };
  var JOSA = { '을': ['을', '를'], '를': ['을', '를'], '이': ['이', '가'], '가': ['이', '가'], '은': ['은', '는'], '는': ['은', '는'], '과': ['과', '와'], '와': ['과', '와'], '으로': ['으로', '로'], '로': ['으로', '로'] };
  function josaTail(f, k, lo, hi) {             // 편 글 f 의 [lo, hi) 를 읽었을 때 마지막 소리: b 받침 · l ㄹ 받침 · n 받침 없음 · '' 모름
    while (hi > lo && /\s/.test(f.charAt(hi - 1))) hi--;
    if (hi <= lo) return '';
    var c = f.charAt(hi - 1), i, d, o, ch;
    if (c >= '0' && c <= '9') {                 // 줄글로 쓴 분수 1/2 는 "이분의 일"이라 분자를 따른다
      for (i = hi - 1; i > lo && /\d/.test(f.charAt(i - 1)); i--);
      return i > lo + 1 && f.charAt(i - 1) === '/' && /[\da-zA-Z)]/.test(f.charAt(i - 2)) ? josaTail(f, k, lo, i - 1) : JDIG.charAt(+c);
    }
    if (c === '^') return 'b';                  // 제곱
    if (c === '\u0002') return 'n';             // 여사건 표시 A 위의 C 는 "씨"로 읽는다
    if (/[a-zA-Z]/.test(c)) {
      if (k.charAt(hi - 1) !== 'i') {           // 기울이지 않은 글자가 둘 이상 이어지면 이름(sin, cos, AC …)
        i = hi - 1; while (i > lo && /[a-zA-Z]/.test(f.charAt(i - 1)) && k.charAt(i - 1) !== 'i') i--;
        if (hi - i > 1) return JWORD[f.slice(i, hi)] || '';
      }
      return /[lLrR]/.test(c) ? 'l' : /[mMnN]/.test(c) ? 'b' : 'n';
    }
    if ('θαβγπσμΣ∞%°\u0304'.indexOf(c) >= 0) return 'n';
    if (c === '\u0302') return 'b';             // p̂ 은 "피 햇"
    if (c === '!') return 'l';                  // 팩토리얼
    if (c === '′') return 'b';                  // 프라임
    if (c === ')' || c === '}' || c === ']' || c === '⟩') {
      o = c === ')' ? '(' : c === '}' ? '{' : c === ']' ? '[' : '⟨';
      for (i = hi - 2, d = 1; i >= lo; i--) { ch = f.charAt(i); if (ch === c) d++; else if (ch === o && !--d) break; }
      if (i < lo) return '';
      if (c === ')' && (i === lo || /\s/.test(f.charAt(i - 1))) && /[<>≤≥≠]|&[lg]t;|단,/.test(f.slice(i + 1, hi - 1))) return josaTail(f, k, lo, i);
      return josaTail(f, k, i + 1, hi - 1);
    }
    return '';
  }
  function josaFix(h) {
    if (!/[을를이가은는과와로야라란든나랑]/.test(h)) return h;
    var f = '', k = '', at = [], st = [], re = /<(\/?)([a-z]+)([^>]*)>|([^<]+)/g, m, n, i, x, t, p, a;
    function put(s, idx, kind) { for (var y = 0; y < s.length; y++) { f += s.charAt(y); k += kind; at.push(idx < 0 ? -1 : idx + y); } }
    function hid() { for (var y = 0; y < st.length; y++) if (st[y].hide) return true; return false; }
    function ital() { for (var y = 0; y < st.length; y++) if (st[y].tag === 'i' || st[y].cls === 'up') return true; return false; }
    while ((m = re.exec(h))) {
      if (m[4] != null) { if (!hid()) put(m[4], m.index, ital() ? 'i' : 'r'); continue; }
      if (m[2] === 'br') { put(' ', -1, 'r'); continue; }
      if (!m[1]) {
        var cl = /class="([^"]*)"/.exec(m[3]), par = st[st.length - 1], vis = !hid();
        n = { tag: m[2], cls: cl ? cl[1] : '', kids: 0, hide: m[2] === 'sup' || m[2] === 'small', from: re.lastIndex };
        if (par && par.cls === 'fr') { par.kids++; if (par.kids === 1) { if (vis) put('⟨', -1, 'r'); } else n.hide = true; }
        if (m[2] === 'sub' && vis) put('_', -1, 'r');
        st.push(n);
      } else {
        n = st.pop(); if (!n || n.tag !== m[2]) return h;      // 짝이 안 맞는 글은 손대지 않는다
        if (hid()) continue;
        if (n.tag === 'sup') put(/^[cC]$/.test(h.slice(n.from, m.index).replace(/<[^>]+>/g, '')) ? '\u0002' : '^', -1, 'r');
        else if (n.cls === 'fr') put('⟩', -1, 'r');
        else if (n.cls === 'cases') put('\u0001', -1, 'r');
      }
    }
    if (st.length) return h;
    var cre = /([^\s가-힣])(\s?)(을|를|이|가|은|는|과|와|으로|로)(?=[\s,.)]|$)/g, ed = [];
    while ((m = cre.exec(f))) {
      t = josaTail(f, k, 0, m.index + 1); if (!t) continue;
      var j = m[3], g = JOSA[j], want = t === 'n' ? g[1] : (t === 'l' && g[0] === '으로') ? '로' : g[0];
      if (want === j) continue;
      p = m.index + 1 + m[2].length; a = at[p];
      for (x = 1; a >= 0 && x < j.length; x++) if (at[p + x] !== a + x) a = -1;
      if (a >= 0) ed.push([a, j.length, want]);
    }
    // (이)야 · (이)라 · (이)든 · (이)나 · (이)랑: 받침 있는 소리 뒤에만 '이'가 붙는다. 3 이야 · 2 야, r 이라 하면 · x 라 하면
    // 이다 · 이고 · 이며 · 이므로 의 '이'는 언제나 쓰는 말이라 건드리지 않는다.
    var cre2 = /([^\s가-힣])(\s?)(이?)(야|라고|라는|라서|라면|라|란|든|나|랑)(?=[\s,.)!?]|$)/g;
    while ((m = cre2.exec(f))) {
      t = josaTail(f, k, 0, m.index + 1); if (!t || (t !== 'n') === !!m[3]) continue;
      p = m.index + 1 + m[2].length; a = at[p];
      if (a >= 0) ed.push(m[3] ? [a, 1, ''] : [a, 0, '이']);
    }
    ed.sort(function (u, v) { return u[0] - v[0]; });
    for (i = ed.length - 1; i >= 0; i--) h = h.slice(0, ed[i][0]) + ed[i][2] + h.slice(ed[i][0] + ed[i][1]);
    return h;
  }
  var recent = [];
  function make(g) {
    var r, key; for (var i = 0; i < 6; i++) { r = g.f(); key = r.q + (r.g ? JSON.stringify(r.g) : ''); if (recent.indexOf(key) < 0) break; }      // 물음이 같아도 그림이 다르면 다른 문제다
    recent.push(key); if (recent.length > 40) recent.shift();
    r.q = tidy(r.q); r.hint = tidy(r.hint); r.sol = r.sol.map(tidy);
    r.gid = g.id; r.u = g.u; r.t = g.t; return r;
  }
  var lastG = [];
  /* cap: 낼 수 있는 가장 높은 단계. 시간제한이 있는 곳(전투 · 승부 · 탑 · 이야기 속 놀이)은 2 를 주어, 써서 풀어야 하는 계산 단계(3)가 섞이지 않게 한다. */
  function gen(scope, tier, cap) {
    if (cap && tier > cap) tier = cap;
    var list = gens(unitsOf(scope), tier, cap); if (!list.length) list = gens(UNITS, tier, cap);
    var fresh = list.filter(function (g) { return lastG.indexOf(g.id) < 0; }); if (!fresh.length) fresh = list;
    var g = pick(fresh); lastG.push(g.id); if (lastG.length > Math.max(1, Math.floor(list.length / 2))) lastG.shift();
    return make(g);
  }
  function byId(gid) { for (var u in G) for (var i = 0; i < G[u].length; i++) if (G[u][i].id === gid) return make(G[u][i]); return null; }
  function unit(id) { var i; for (i = 0; i < UNITS.length; i++) if (UNITS[i].id === id) return UNITS[i]; for (i = 0; i < ZUNITS.length; i++) if (ZUNITS[i].id === id) return ZUNITS[i]; return null; }

  /* 읽을 글의 길이: 태그 · 그림 · 빈칸을 빼고 센 글자 수. 시간을 재는 곳에서 글이 긴 문제에 읽는 시간을 더 주는 데 쓴다. */
  function textLen(h) { return String(h || '').replace(/<svg[\s\S]*?<\/svg>/g, '').replace(/<[^>]+>/g, '').replace(/&\w+;/g, '#').replace(/\s+/g, '').length; }
  function cardLen(c) { return textLen((c.c || '') + (c.q || (c.l || '') + (c.r || ''))); }      // 받아치기 카드의 글(조건 + 식)
  // ══════════ 받아치기 카드 ══════════
  // 전투의 「받아치기」와 「러시」, 이야기 속 「속공」에 나오는 짧은 물음. 보자마자 답이 나오거나 작은 계산 한 번으로 끝나는 것만 둔다.
  //   v 치기  : { c?: 조건, q: 식, a: 답(정수), why: 한 줄 까닭, nq?: 식 안에 ? 가 있어 ' = ?' 를 붙이지 않음 }
  //   c 가르기: { c?, l, r, rel: '<' | '>' | '=', why }     E(표기, 값) 둘을 cmp 에 넣으면 표기와 값이 한자리에서 나온다
  //   s 긋기  : { c?, q, pat: 'UDU', f: 수치 함수, dom: [a, b], why }     그래프가 오르내리는 모양
  //   o 가리기: { c?, q: 문장이나 식, ok: 옳으면 true, why }     ○ ✕ 로 답하는 개념 물음. OX([[q, 1|0, why, c?], …]) 로 묶어 둔다
  // lv 1 = 보자마자, 2 = 작은 계산 한 번, 3 = 한 번 더 생각.  답은 정수만 받는다(분수가 답이면 분자나 분모 한 칸을 ? 로 묻는다).
  // (이 구역은 tools/patch_cards.py 가 tools/cards_*.js 로 갈아 끼운다)
  var KC = {}, KCL = [];
  function kc(u, id, k, lv, f) { var g = { u: u, id: u + '-' + id, k: k, lv: lv, f: f }; (KC[u] = KC[u] || []).push(g); KCL.push(g); }
  function E(m, val) { return { m: String(m), v: val }; }
  function cmp(l, r, why, c) { var d = l.v - r.v; return { l: l.m, r: r.m, rel: Math.abs(d) < 1e-9 ? '=' : d < 0 ? '<' : '>', why: why, c: c, x: l.v, y: r.v }; }
  function vq(q, a, why, c) { return { c: c, q: q, a: String(a), why: why }; }                 // 값을 묻는 카드
  function bq(q, a, why, c) { return { c: c, q: q, a: String(a), why: why, nq: 1 }; }          // 식 안의 ? 한 칸을 묻는 카드
  var QB = '<span class="qb"></span>';      // 그림이나 표 안의 빈칸(□). 교과서의 "□ 안에 알맞은 수" 꼴. 답이 드러날 때는 fight.js 가 이 칸에 답을 채운다(같은 글을 거기서도 쓴다).
  function ox(q, ok, why, c) { return { c: c, q: q, ok: !!ok, why: why }; }                    // 옳은지 가리는 카드
  function OX(L) {      // 옳은 글과 틀린 글이 반반쯤 나오게 고른다(한쪽이 훨씬 많이 적혀 있어도 45~55% 안)
    var T = L.filter(function (o) { return o[1]; }), F = L.filter(function (o) { return !o[1]; }), p = Math.max(.45, Math.min(.55, T.length / L.length));
    return function () { var o = pick(R() < p ? T : F); return ox(o[0], o[1], o[2], o[3]); };
  }
  function pwm(b, e) { return b + sup(e); }
  function pw1(b, e) { return e === 1 ? String(b) : pwm(b, e); }
  function lgb(b, x) { return Math.log(x) / Math.log(b); }
  function ang(n, d) { if (n === 0) return '0'; var g = gcd(n, d), s = n < 0 ? M : ''; n = Math.abs(n) / g; d = d / g; var top = (n === 1 ? '' : n) + 'π'; return s + (d === 1 ? top : fr(top, d)); }
  function qpow(r, n) { return Q(Math.pow(r.n, n), Math.pow(r.d, n)); }
  var Yv = v('y'), GT = ' &gt; ', LT = ' &lt; ';
  var Av = v('a'), Bv = v('b'), Cv = v('c'), Mv = v('M'), Nv = v('N'), mv = v('m'), nv = v('n'), Kv = v('k'), dv = v('d'), rv = v('r');

  // ── A1 지수와 로그 ──
  var FR1 = [[4, 2, 2], [9, 2, 3], [16, 2, 4], [25, 2, 5], [36, 2, 6], [49, 2, 7], [100, 2, 10], [8, 3, 2], [27, 3, 3], [64, 3, 4], [125, 3, 5], [16, 4, 2], [81, 4, 3], [32, 5, 2]];   // [밑, 분모, 값]: 밑의 (1/분모) 제곱 = 값
  var FRP = [[8, 2, 3, 4], [27, 2, 3, 9], [4, 3, 2, 8], [9, 3, 2, 27], [16, 3, 4, 8], [32, 2, 5, 4], [32, 3, 5, 8], [8, 4, 3, 16], [16, 3, 2, 64]];   // [밑, 분자, 분모, 값]
  function la(x) { return ln(Av, x); }
  function l2(b, x) { return ln(b, String(x)); }
  kc('A1', 'zero', 'v', 1, function () { var b = pick(['3', '7', '10', par(fr(1, 2)), par(sg(-5)), par(sg(-2))]); return vq(b + sup(0), 1, '0 이 아닌 수의 0 제곱은 1'); });
  kc('A1', 'pw', 'v', 1, function () { var o = pick([[2, 4], [2, 5], [2, 6], [3, 3], [3, 4], [4, 3], [5, 3], [10, 3], [6, 2], [7, 2], [2, 3], [5, 2]]); return vq(pwm(o[0], o[1]), Math.pow(o[0], o[1]), o[0] + jo(o[0], '을', '를') + ' ' + o[1] + '번 곱한다'); });
  kc('A1', 'neg1', 'v', 1, function () { var a = ri(2, 5), e = ri(1, a > 3 ? 2 : 3); return bq(pwm(a, M + e) + ' = ' + fr(1, '?'), Math.pow(a, e), pwm(a, M + e) + ' = ' + fr(1, pw1(a, e))); });
  kc('A1', 'log', 'v', 1, function () { var b = pick([2, 2, 3, 5, 10]), e = ri(0, b === 2 ? 5 : b === 3 ? 4 : 3), N = Math.pow(b, e); return vq(l2(b, N), e, e === 0 ? pwm(b, 0) + ' = 1' : e === 1 ? pwm(b, 1) + ' = ' + b : N + ' = ' + pwm(b, e)); });
  kc('A1', 'lpow', 'v', 1, function () { var b = pick([2, 3, 5, 7, 10]), k = ri(2, 9); return vq(ln(b, pwm(b, k)), k, la(pwm(Av, Kv)) + ' = ' + Kv); });
  kc('A1', 'frp', 'v', 1, function () { var o = pick(FR1); return vq(pwm(o[0], fr(1, o[1])), o[2], o[0] + ' = ' + pwm(o[2], o[1])); });
  kc('A1', 'root', 'v', 1, function () { var r = nz(-5, 5), N = r * r * r; return vq(sg(N) + ' 의 세제곱근 중 실수인 것', r, pwm(pn(r), 3) + ' = ' + sg(N)); });
  kc('A1', 'comm', 'v', 1, function () { var o = pick([['10', 1], ['100', 2], ['1000', 3], ['10000', 4], ['1', 0], [fr(1, 10), -1], [fr(1, 100), -2], [fr(1, 1000), -3], ['0.1', -1], ['0.01', -2]]); return vq('log ' + o[0], o[1], '상용로그는 밑이 10: ' + pwm(10, sg(o[1])) + ' = ' + o[0]); });
  kc('A1', 'mul', 'v', 1, function () { var a = pick([2, 3, 5, 7]), m = ri(2, 6), n = ri(2, 6); return bq(pwm(a, m) + ' × ' + pwm(a, n) + ' = ' + pwm(a, '?'), m + n, '밑이 같은 거듭제곱의 곱: 지수끼리 더한다'); });
  kc('A1', 'div', 'v', 1, function () { var a = pick([2, 3, 5, 7]), n = ri(2, 5), m = n + ri(1, 5); return bq(pwm(a, m) + ' ÷ ' + pwm(a, n) + ' = ' + pwm(a, '?'), m - n, '밑이 같은 거듭제곱의 나눗셈: 지수끼리 뺀다'); });
  kc('A1', 'pp', 'v', 1, function () { var a = pick([2, 3, 5]), m = ri(2, 5), n = ri(2, 4); return bq(par(pwm(a, m)) + sup(n) + ' = ' + pwm(a, '?'), m * n, '거듭제곱의 거듭제곱: 지수끼리 곱한다'); });
  kc('A1', 'muln', 'v', 2, function () {
    var a = pick([2, 3, 5]), m, n, div = R() < .4; do { m = nz(-5, 6); n = nz(-5, 6); } while (m > 0 && n > 0);
    return bq(pwm(a, sg(m)) + (div ? ' ÷ ' : ' × ') + pwm(a, sg(n)) + ' = ' + pwm(a, '?'), div ? m - n : m + n, '지수끼리 ' + (div ? '뺀다: ' + sg(m) + ' ' + M + ' ' + pn(n) : '더한다: ' + sg(m) + ' + ' + pn(n)));
  });
  kc('A1', 'inv', 'v', 2, function () { var a = ri(2, 4), e = ri(1, a === 2 ? 4 : 2); return vq(par(fr(1, a)) + sup(M + e), Math.pow(a, e), '역수로 뒤집으면 ' + pw1(a, e)); });
  kc('A1', 'frp2', 'v', 2, function () { var o = pick([[8, 2, 3, 4], [27, 2, 3, 9], [4, 3, 2, 8], [9, 3, 2, 27], [16, 3, 4, 8]]), r = Math.round(Math.pow(o[0], 1 / o[2])); return vq(pwm(o[0], fr(o[1], o[2])), o[3], o[0] + ' = ' + pwm(r, o[2]) + ' 이므로 ' + pwm(r, o[1]) + ' = ' + o[3]); });
  kc('A1', 'logf', 'v', 2, function () { var b = pick([2, 3, 5, 10]), e = ri(1, b === 2 ? 4 : 2), N = Math.pow(b, e); return vq(ln(b, fr(1, N)), -e, fr(1, N) + ' = ' + pwm(b, M + e)); });
  kc('A1', 'lsum', 'v', 2, function () {
    var b = pick([2, 3, 6, 10]), e = pick([1, 2]), N = Math.pow(b, e), ds = [], d, m;
    for (d = 2; d < N; d++) if (N % d === 0 && d * d !== N) ds.push(d);
    if (!ds.length || R() < .45) { m = pick([2, 3, 5]); return vq(l2(b, N * m) + ' ' + M + ' ' + l2(b, m), e, ln(b, fr(N * m, m)) + ' = ' + l2(b, N)); }
    d = pick(ds); return vq(l2(b, d) + ' + ' + l2(b, N / d), e, ln(b, par(d + ' × ' + N / d)) + ' = ' + l2(b, N));
  });
  kc('A1', 'lk', 'v', 2, function () { var o = pick([[2, 4, 2], [2, 8, 3], [3, 9, 2], [10, 100, 2], [5, 25, 2]]), k = ri(2, 4); return vq(ln(o[0], pwm(o[1], k)), o[2] * k, '지수는 로그 앞으로: ' + k + ' × ' + l2(o[0], o[1]) + ' = ' + k + ' × ' + o[2]); });
  kc('A1', 'alog', 'v', 2, function () { var a = pick([2, 3, 5]), N = pick([3, 5, 7, 4, 6].filter(function (x) { return x !== a; })); return vq(a + sup(l2(a, N)), N, pwm(Av, la(Nv)) + ' = ' + Nv); });
  kc('A1', 'chg', 'v', 3, function () { var o = pick([[2, 3, 4, 2], [2, 3, 8, 3], [3, 5, 9, 2], [2, 5, 4, 2], [3, 2, 9, 2], [2, 3, 16, 4], [5, 2, 25, 2], [3, 2, 27, 3], [2, 7, 8, 3]]); return vq(l2(o[0], o[1]) + ' × ' + l2(o[1], o[2]), o[3], la(Bv) + ' × ' + ln(Bv, Cv) + ' = ' + la(Cv)); });
  kc('A1', 'cpw', 'c', 1, function () {
    var a, b, c, d, x, y; do { a = ri(2, 6); b = ri(2, 5); c = ri(2, 6); d = ri(2, 5); x = Math.pow(a, b); y = Math.pow(c, d); } while ((a === c && b === d) || x > 40 || y > 40 || (x === y && R() < .7));
    return cmp(E(pwm(a, b), x), E(pwm(c, d), y), pwm(a, b) + ' = ' + x + ', ' + pwm(c, d) + ' = ' + y);
  });
  kc('A1', 'c01', 'c', 1, function () {
    var a = ri(2, 7), o = pick([[M + '1', -1], [M + '2', -2], [M + '3', -3], ['0', 0], [fr(1, 2), .5], [fr(1, 3), 1 / 3], [M + fr(1, 2), -.5], ['0', 0]]);
    return cmp(E(pwm(a, o[0]), Math.pow(a, o[1])), E('1', 1), o[1] === 0 ? '0 제곱은 1' : '밑이 1 보다 클 때, 지수가 ' + (o[1] > 0 ? '양수이면 1 보다 크다' : '음수이면 1 보다 작다'));
  });
  kc('A1', 'clz', 'c', 1, function () {
    var b = ri(2, 5), o = pick([['1', 1], [fr(1, 2), .5], [fr(1, 3), 1 / 3], ['2', 2], ['3', 3], ['7', 7], [fr(2, 3), 2 / 3], ['0.1', .1], ['1', 1], ['10', 10]]);
    return cmp(E(ln(b, o[0]), o[1] === 1 ? 0 : lgb(b, o[1])), E('0', 0), o[1] === 1 ? la('1') + ' = 0' : '밑이 1 보다 클 때, 진수가 1 보다 ' + (o[1] > 1 ? '크면 로그값은 양수' : '작으면 로그값은 음수'));
  });
  kc('A1', 'cng', 'c', 2, function () {
    var a = ri(2, 5), m = ri(1, 3), b, n;
    if (R() < .5) { do { n = ri(1, 4); } while (n === m); return cmp(E(pwm(a, M + m), Math.pow(a, -m)), E(pwm(a, M + n), Math.pow(a, -n)), '밑이 1 보다 크면 지수가 클수록 크다: ' + M + m + (m < n ? GT : LT) + M + n); }
    do { b = ri(2, 5); } while (b === a); return cmp(E(pwm(a, M + m), Math.pow(a, -m)), E(pwm(b, M + m), Math.pow(b, -m)), fr(1, pw1(a, m)) + ', ' + fr(1, pw1(b, m)) + ': 분모가 작은 쪽이 크다');
  });
  kc('A1', 'clg', 'c', 2, function () {
    var L = [[2, 2, 1], [2, 4, 2], [2, 8, 3], [2, 16, 4], [3, 3, 1], [3, 9, 2], [3, 27, 3], [5, 5, 1], [5, 25, 2], [4, 16, 2], [4, 4, 1], [10, 100, 2], [2, 1, 0], [3, 1, 0]], a, b;
    do { a = pick(L); b = pick(L); } while (a[0] === b[0]);
    return cmp(E(l2(a[0], a[1]), a[2]), E(l2(b[0], b[1]), b[2]), l2(a[0], a[1]) + ' = ' + a[2] + ', ' + l2(b[0], b[1]) + ' = ' + b[2]);
  });
  kc('A1', 'cl1', 'c', 2, function () {
    var a = ri(2, 5), b; do { b = ri(2, 7); } while (b === a); var x = lgb(a, b);
    if (R() < .5) return cmp(E(l2(a, b), x), E('1', 1), '진수 ' + b + jo(b, ' 이', ' 가') + ' 밑 ' + a + ' 보다 ' + (b > a ? '크므로 1 보다 크다' : '작으므로 1 보다 작다'));
    return cmp(E(l2(a, b), x), E(l2(b, a), 1 / x), '한쪽은 1 보다 크고 다른 쪽은 1 보다 작다');
  });
  kc('A1', 'cfr', 'c', 2, function () {
    var a, b; do { a = pick(FR1); b = pick(FR1); } while (a[0] === b[0] || (a[2] === b[2] && R() < .7));
    return cmp(E(pwm(a[0], fr(1, a[1])), a[2]), E(pwm(b[0], fr(1, b[1])), b[2]), pwm(a[0], fr(1, a[1])) + ' = ' + a[2] + ', ' + pwm(b[0], fr(1, b[1])) + ' = ' + b[2]);
  });
  kc('A1', 'ceq', 'c', 2, function () {
    var o = pick([[2, 3, 4, 9, 2], [3, 2, 9, 4, 2], [2, 3, 8, 27, 3], [2, 5, 4, 25, 2], [2, 5, 4, 5, 2], [2, 3, 4, 3, 2], [3, 5, 9, 5, 2], [3, 2, 9, 2, 2], [2, 7, 4, 7, 2], [3, 4, 9, 16, 2]]);
    return cmp(E(l2(o[0], o[1]), lgb(o[0], o[1])), E(l2(o[2], o[3]), lgb(o[2], o[3])), '밑을 맞추면 ' + l2(o[2], o[3]) + ' = ' + fr(1, o[4]) + l2(o[0], o[3]));
  });
  var apm = pwm(Av, mv), apn = pwm(Av, nv), A0 = Av + GT + '0', AB0 = A0 + ', ' + Bv + GT + '0';
  kc('A1', 'oxp', 'o', 1, OX([
    [apm + ' × ' + apn + ' = ' + pwm(Av, mv + ' + ' + nv), 1, '밑이 같은 거듭제곱의 곱: 지수끼리 더한다', A0],
    [apm + ' × ' + apn + ' = ' + pwm(Av, mv + nv), 0, '곱하면 지수끼리 더한다: ' + pwm(Av, mv + ' + ' + nv), A0],
    [par(apm) + sup(nv) + ' = ' + pwm(Av, mv + nv), 1, '거듭제곱의 거듭제곱: 지수끼리 곱한다', A0],
    [par(apm) + sup(nv) + ' = ' + pwm(Av, mv + ' + ' + nv), 0, '거듭제곱의 거듭제곱은 지수끼리 곱한다: ' + pwm(Av, mv + nv), A0],
    [apm + ' ÷ ' + apn + ' = ' + pwm(Av, mv + ' ' + M + ' ' + nv), 1, '나누면 지수끼리 뺀다', A0],
    [apm + ' ÷ ' + apn + ' = ' + pwm(Av, fr(mv, nv)), 0, '나누면 지수끼리 뺀다: ' + pwm(Av, mv + ' ' + M + ' ' + nv), A0],
    [par(Av + Bv) + sup(nv) + ' = ' + apn + pwm(Bv, nv), 1, '곱의 거듭제곱은 각각의 거듭제곱의 곱', AB0],
    [par(Av + ' + ' + Bv) + sup(2) + ' = ' + pwm(Av, 2) + ' + ' + pwm(Bv, 2), 0, '합의 제곱은 쪼갤 수 없다: 2' + Av + Bv + ' 가 빠졌다', AB0],
    [pwm(Av, M + nv) + ' = ' + fr(1, apn), 1, '음수 지수는 역수', A0],
    [pwm(Av, M + nv) + ' = ' + M + apn, 0, '음수 지수는 부호가 아니라 역수: ' + fr(1, apn), A0],
    [pwm(Av, 0) + ' = 1', 1, '0 이 아닌 수의 0 제곱은 1', Av + ' ≠ 0'],
    [pwm(Av, 0) + ' = 0', 0, '0 이 아닌 수의 0 제곱은 1', Av + ' ≠ 0'],
    [pwm(Av, fr(1, 2)) + ' = ' + rt(Av), 1, fr(1, 2) + ' 제곱은 제곱근', A0],
    [pwm(Av, fr(1, 2)) + ' = ' + fr(Av, 2), 0, fr(1, 2) + ' 제곱은 반이 아니라 제곱근: ' + rt(Av), A0],
    [par(fr(Av, Bv)) + sup(nv) + ' = ' + fr(apn, pwm(Bv, nv)), 1, '몫의 거듭제곱은 각각의 거듭제곱의 몫', AB0],
    [pwm(Av, fr(1, 2)) + ' × ' + pwm(Av, fr(1, 2)) + ' = ' + Av, 1, '지수끼리 더하면 ' + fr(1, 2) + ' + ' + fr(1, 2) + ' = 1', A0],
    [apm + ' + ' + apn + ' = ' + pwm(Av, mv + ' + ' + nv), 0, '덧셈에는 지수법칙을 쓸 수 없다', A0],
    [pwm(Av, M + fr(1, 2)) + ' = ' + fr(1, rt(Av)), 1, '음수 지수는 역수, ' + fr(1, 2) + ' 제곱은 제곱근', A0]
  ]));
  kc('A1', 'oxn', 'o', 1, function () {
    var a = pick([2, 3, 5]), m = ri(2, 5), n = ri(2, 4), t = ri(0, 2), ok = R() < .5, pa = function (e) { return pwm(a, e); };
    if (t < 2 && m === 2 && n === 2) m = 3;
    if (t === 0) return ox(pa(m) + ' × ' + pa(n) + ' = ' + pa(ok ? m + n : m * n), ok, '곱하면 지수끼리 더한다: ' + pa(m + n));
    if (t === 1) return ox(par(pa(m)) + sup(n) + ' = ' + pa(ok ? m * n : m + n), ok, '거듭제곱의 거듭제곱은 지수끼리 곱한다: ' + pa(m * n));
    m = n * ri(2, 3); if (m - n === m / n) m += n;
    return ox(pa(m) + ' ÷ ' + pa(n) + ' = ' + pa(ok ? m - n : m / n), ok, '나누면 지수끼리 뺀다: ' + pa(m - n));
  });
  kc('A1', 'oxe', 'o', 2, function () {
    var t = ri(0, 3), ok = R() < .5, a = ri(2, 5), e = ri(1, a > 3 ? 2 : 3), o;
    if (t === 0) return ox(pwm(a, M + e) + ' = ' + (ok ? fr(1, Math.pow(a, e)) : M + pick([Math.pow(a, e), a * e])), ok, '음수 지수는 역수: ' + fr(1, pw1(a, e)));
    if (t === 1) { o = pick(['3', '7', par(fr(1, 2)), par(M + '4'), '10']); return ox(o + sup(0) + ' = ' + (ok ? '1' : '0'), ok, '0 이 아닌 수의 0 제곱은 1'); }
    if (t === 2) { do { o = pick(FR1); } while (o[0] === 4); return ox(pwm(o[0], fr(1, o[1])) + ' = ' + (ok ? o[2] : o[0] % o[1] ? fr(o[0], o[1]) : o[0] / o[1]), ok, o[0] + ' = ' + pwm(o[2], o[1]) + ' 이므로 값은 ' + o[2]); }
    return ox(par(fr(1, a)) + sup(M + e) + ' = ' + (ok ? Math.pow(a, e) : M + fr(1, Math.pow(a, e))), ok, '역수로 뒤집으면 ' + pw1(a, e));
  });
  var LMN = Mv + GT + '0, ' + Nv + GT + '0', M0 = Mv + GT + '0';
  kc('A1', 'oxl', 'o', 1, OX([
    [la(Mv + Nv) + ' = ' + la(Mv) + ' + ' + la(Nv), 1, '곱의 로그는 로그의 합', LMN],
    [la(par(Mv + ' + ' + Nv)) + ' = ' + la(Mv) + ' + ' + la(Nv), 0, '합의 로그는 쪼갤 수 없다. 곱의 로그가 로그의 합', LMN],
    [la(Mv + Nv) + ' = ' + la(Mv) + ' × ' + la(Nv), 0, '곱의 로그는 로그의 합: ' + la(Mv) + ' + ' + la(Nv), LMN],
    [la(fr(Mv, Nv)) + ' = ' + la(Mv) + ' ' + M + ' ' + la(Nv), 1, '몫의 로그는 로그의 차', LMN],
    [la(fr(Mv, Nv)) + ' = ' + fr(la(Mv), la(Nv)), 0, '몫의 로그는 로그의 차: ' + la(Mv) + ' ' + M + ' ' + la(Nv), LMN],
    [la(pwm(Mv, Kv)) + ' = ' + Kv + ' ' + la(Mv), 1, '지수는 로그 앞으로 나온다', M0],
    [la(pwm(Mv, Kv)) + ' = ' + par(la(Mv)) + sup(Kv), 0, '지수는 로그 앞으로 나온다: ' + Kv + ' ' + la(Mv), M0],
    [la(Av) + ' = 1', 1, pwm(Av, 1) + ' = ' + Av],
    [la('1') + ' = 0', 1, pwm(Av, 0) + ' = 1'],
    [la('1') + ' = 1', 0, pwm(Av, 0) + ' = 1 이므로 ' + la('1') + ' = 0'],
    [la(Av) + ' = 0', 0, pwm(Av, 1) + ' = ' + Av + ' 이므로 ' + la(Av) + ' = 1'],
    [la(Bv) + ' = ' + fr(ln(Cv, Bv), ln(Cv, Av)), 1, '밑의 변환: 진수가 분자, 밑이 분모'],
    [la(Bv) + ' = ' + fr(ln(Cv, Av), ln(Cv, Bv)), 0, '밑의 변환: 진수가 분자, 밑이 분모로 간다'],
    [la(Bv) + ' = ' + fr(1, ln(Bv, Av)), 1, '밑과 진수를 바꾸면 역수'],
    [la(Bv) + ' × ' + ln(Bv, Av) + ' = 1', 1, '밑과 진수를 바꾼 로그는 서로 역수'],
    [pwm(Av, la(Mv)) + ' = ' + Mv, 1, '로그의 뜻 그대로', M0],
    [la(fr(1, Mv)) + ' = ' + M + la(Mv), 1, fr(1, Mv) + ' = ' + pwm(Mv, M + '1'), M0],
    [la(par(Mv + ' ' + M + ' ' + Nv)) + ' = ' + la(Mv) + ' ' + M + ' ' + la(Nv), 0, '차의 로그는 쪼갤 수 없다. 몫의 로그가 로그의 차', Mv + GT + Nv + GT + '0']
  ]));
  kc('A1', 'oxln', 'o', 2, OX([
    [l2(2, 6) + ' = ' + l2(2, 2) + ' + ' + l2(2, 3), 1, '2 × 3 = 6: 곱의 로그는 로그의 합'],
    [l2(2, 5) + ' = ' + l2(2, 2) + ' + ' + l2(2, 3), 0, '2 × 3 = 6 이므로 합은 ' + l2(2, 6)],
    [l2(2, 3) + ' + ' + l2(2, 5) + ' = ' + l2(2, 8), 0, '진수끼리 곱한다: ' + l2(2, 15)],
    [l2(2, 3) + ' + ' + l2(2, 5) + ' = ' + l2(2, 15), 1, '진수끼리 곱한다: 3 × 5 = 15'],
    [l2(3, 18) + ' ' + M + ' ' + l2(3, 2) + ' = 2', 1, l2(3, 9) + ' = 2'],
    [l2(2, 12) + ' ' + M + ' ' + l2(2, 3) + ' = ' + l2(2, 9), 0, '진수끼리 나눈다: ' + l2(2, 4)],
    [l2(2, 9) + ' = 2 ' + l2(2, 3), 1, '9 = ' + pwm(3, 2) + ': 지수는 로그 앞으로'],
    [l2(2, 9) + ' = ' + par(l2(2, 3)) + sup(2), 0, '지수는 로그 앞으로 나온다: 2 ' + l2(2, 3)],
    [l2(2, 3) + ' × ' + l2(3, 2) + ' = 1', 1, '밑과 진수를 바꾼 로그는 서로 역수'],
    [l2(4, 2) + ' = 2', 0, pwm(4, fr(1, 2)) + ' = 2 이므로 값은 ' + fr(1, 2)],
    [l2(4, 2) + ' = ' + fr(1, 2), 1, pwm(4, fr(1, 2)) + ' = 2'],
    ['log 5 + log 2 = 1', 1, 'log 10 = 1'],
    ['log 20 + log 5 = 2', 1, 'log 100 = 2'],
    [ln(2, fr(1, 2)) + ' = ' + M + '1', 1, pwm(2, M + '1') + ' = ' + fr(1, 2)],
    [ln(3, fr(1, 9)) + ' = 2', 0, fr(1, 9) + ' = ' + pwm(3, M + '2') + ' 이므로 값은 ' + M + '2'],
    [l2(8, 2) + ' = 3', 0, pwm(8, fr(1, 3)) + ' = 2 이므로 값은 ' + fr(1, 3)],
    [l2(5, 1) + ' = 0', 1, pwm(5, 0) + ' = 1'],
    [l2(5, 5) + ' = 0', 0, pwm(5, 1) + ' = 5 이므로 값은 1'],
    [l2(2, 10) + ' = 1 + ' + l2(2, 5), 1, l2(2, 2) + ' + ' + l2(2, 5)],
    ['log 200 = 2 + log 2', 1, 'log 100 + log 2'],
    [l2(3, 6) + ' = 2', 0, pwm(3, 2) + ' = 9 이므로 ' + l2(3, 9) + ' = 2'],
    [l2(9, 3) + ' = ' + fr(1, 2), 1, pwm(9, fr(1, 2)) + ' = 3'],
    ['log 2 + log 3 = log 5', 0, '진수끼리 곱한다: log 6']
  ]));
  kc('A1', 'oxd', 'o', 2, OX([
    [M + '8 의 세제곱근 중 실수인 것은 ' + M + '2', 1, pwm(par(M + '2'), 3) + ' = ' + M + '8'],
    ['16 의 네제곱근 중 실수인 것은 2 하나뿐이다', 0, '2 와 ' + M + '2 의 2개'],
    [M + '4 의 제곱근 중 실수인 것은 없다', 1, '제곱해서 음수가 되는 실수는 없다'],
    ['8 의 세제곱근 중 실수인 것은 1개', 1, '세제곱근 중 실수인 것은 늘 하나'],
    [M + '16 의 네제곱근 중 실수인 것은 2개', 0, '네제곱해서 음수가 되는 실수는 없다'],
    ['27 의 세제곱근 중 실수인 것은 3', 1, pwm(3, 3) + ' = 27'],
    ['밑 ' + Av + ' 는 1 이 될 수 없다', 1, '밑의 조건: ' + Av + GT + '0, ' + Av + ' ≠ 1', la(Nv)],
    ['진수 ' + Nv + ' 은 양수여야 한다', 1, '진수의 조건: ' + Nv + GT + '0', la(Nv)],
    [ln(2, par(M + '4')) + ' = ' + M + '2', 0, '진수는 양수여야 한다: 정의되지 않는다'],
    [l2(2, 0) + ' = 0', 0, '진수가 0 이면 정의되지 않는다. ' + l2(2, 1) + ' = 0'],
    ['로그의 밑은 음수가 될 수 있다', 0, '밑의 조건: 1 이 아닌 양수'],
    [pwm(Av, X) + ' = ' + Nv, 1, '로그의 뜻', la(Nv) + ' = ' + X + ' 이면'],
    [pwm(Nv, X) + ' = ' + Av, 0, '로그의 뜻: ' + pwm(Av, X) + ' = ' + Nv, la(Nv) + ' = ' + X + ' 이면'],
    ['상용로그는 밑이 10 인 로그', 1, 'log ' + Nv + ' = ' + ln(10, Nv)],
    ['0 의 세제곱근은 0', 1, pwm(0, 3) + ' = 0']
  ]));

  // ── A2 지수함수와 로그함수 ──
  var EB = [{ b: 2, m: '2', s: '2' }, { b: 3, m: '3', s: '3' }, { b: .5, m: par(fr(1, 2)), s: fr(1, 2), d: 2 }, { b: 1 / 3, m: par(fr(1, 3)), s: fr(1, 3), d: 3 }];   // 밑: 값, 거듭제곱용 표기, 로그 밑 표기
  var EQN = [[par(fr(1, 2)), '8', -3], [par(fr(1, 2)), '4', -2], [par(fr(1, 3)), '9', -2], ['3', fr(1, 9), -2], ['2', fr(1, 8), -3], ['5', '1', 0], [par(fr(1, 2)), fr(1, 4), 2], ['4', fr(1, 16), -2], ['10', '0.01', -2], ['2', fr(1, 2), -1], [par(fr(1, 3)), '27', -3], ['5', fr(1, 25), -2], [par(fr(1, 2)), '1', 0], ['3', fr(1, 3), -1], [par(fr(1, 3)), fr(1, 9), 2]];   // [밑, 우변, 해]
  kc('A2', 'eq', 'v', 1, function () { var b = pick([2, 3, 5]), e = ri(1, b === 2 ? 5 : b === 3 ? 4 : 3), N = Math.pow(b, e); return vq(X, e, N + ' = ' + pwm(b, e), pwm(b, X) + ' = ' + N); });
  kc('A2', 'eqn', 'v', 2, function () { var o = pick(EQN); return vq(X, o[2], '양변을 같은 밑의 거듭제곱으로 고친다', o[0] + sup(X) + ' = ' + o[1]); });
  kc('A2', 'eq2', 'v', 2, function () { var b = pick([2, 3]), e = ri(2, b === 2 ? 5 : 3), h = nz(-2, 2), N = Math.pow(b, e); return vq(X, e - h, N + ' = ' + pwm(b, e) + ' 이므로 ' + poly([h, 1]) + ' = ' + e, pwm(b, poly([h, 1])) + ' = ' + N); });
  kc('A2', 'leq', 'v', 1, function () { var b = pick([2, 3, 5, 10]), e = ri(0, b === 2 ? 5 : b === 3 ? 3 : 2); return vq(X, Math.pow(b, e), X + ' = ' + pwm(b, e), ln(b, X) + ' = ' + e); });
  kc('A2', 'leq2', 'v', 2, function () { var b = pick([2, 3]), e = ri(1, b === 2 ? 4 : 2), h = nz(-3, 3); return vq(X, Math.pow(b, e) - h, poly([h, 1]) + ' = ' + pwm(b, e), ln(b, par(poly([h, 1]))) + ' = ' + e); });
  kc('A2', 'pt', 'v', 1, function () {
    var a = ri(2, 5), t = ri(0, 3);
    if (t === 0) return bq('지나는 점: (0, ?)', 1, pwm(a, 0) + ' = 1', Yv + ' = ' + pwm(a, X));
    if (t === 1) return bq('지나는 점: (1, ?)', 0, l2(a, 1) + ' = 0', Yv + ' = ' + ln(a, X));
    if (t === 2) return bq('지나는 점: (1, ?)', a, pwm(a, 1) + ' = ' + a, Yv + ' = ' + pwm(a, X));
    return bq('지나는 점: (' + a + ', ?)', 1, l2(a, a) + ' = 1', Yv + ' = ' + ln(a, X));
  });
  kc('A2', 'val', 'v', 2, function () { var b = pick([2, 3]), k = nz(-3, 3), t = ri(0, b === 2 ? 4 : 3); return vq(F_(t), Math.pow(b, t) + k, pwm(b, t) + pm(k), F_(X) + ' = ' + pwm(b, X) + pm(k)); });
  kc('A2', 'asym', 'v', 1, function () {
    var b = pick([2, 3]), k = nz(-4, 4);
    if (R() < .5) return bq('점근선: ' + Yv + ' = ?', k, '점근선 ' + Yv + ' = 0 을 ' + Yv + '축의 방향으로 ' + sg(k) + ' 만큼 평행이동한 직선이다', Yv + ' = ' + pwm(b, X) + pm(k));
    return bq('점근선: ' + X + ' = ?', k, '진수 ' + poly([-k, 1]) + jo(k, ' 이', ' 가') + ' 0 이 되는 곳', Yv + ' = ' + ln(b, par(poly([-k, 1]))));
  });
  kc('A2', 'asym2', 'v', 2, function () {
    var b = pick([2, 3]), h = nz(-3, 3), k = nz(-4, 4);
    if (R() < .5) return bq('점근선: ' + Yv + ' = ?', k, X + '축의 방향으로 평행이동해도 점근선은 그대로다. ' + Yv + '축의 방향으로 ' + sg(k) + ' 만큼 평행이동한다', Yv + ' = ' + pwm(b, poly([-h, 1])) + pm(k));
    return bq('점근선: ' + X + ' = ?', h, '진수 ' + poly([-h, 1]) + jo(h, ' 이', ' 가') + ' 0 이 되는 곳', Yv + ' = ' + ln(b, par(poly([-h, 1]))) + pm(k));
  });
  kc('A2', 'dom', 'v', 1, function () {
    var b = pick([2, 3, 5]), k = nz(-4, 4);
    if (R() < .5) return bq('정의역: ' + X + GT + '?', k, '진수 ' + poly([-k, 1]) + jo(k, ' 이', ' 가') + ' 양수여야 한다', Yv + ' = ' + ln(b, par(poly([-k, 1]))));
    return bq('치역: ' + Yv + GT + '?', k, pwm(b, X) + GT + '0 이므로 ' + Yv + GT + sg(k), Yv + ' = ' + pwm(b, X) + pm(k));
  });
  kc('A2', 'mm', 'v', 2, function () {
    var o = pick(EB), d = o.d || o.b, inc = o.b > 1, mx = R() < .6, lo, hi, at, t, val;
    if (mx) { hi = ri(1, d === 3 ? 2 : 3); lo = hi - ri(1, 3); at = hi; } else { lo = ri(0, 1); hi = lo + ri(1, 2); at = lo; }     // 값이 정수가 되는 끝에서 묻는다
    val = Math.pow(d, at);
    if (!inc) { t = lo; lo = -hi; hi = -t; at = -at; }
    return vq(mx ? '최댓값' : '최솟값', val, (inc ? '증가하는 함수' : '감소하는 함수') + ': ' + X + ' = ' + sg(at) + ' 일 때', sg(lo) + ' ≤ ' + X + ' ≤ ' + sg(hi) + ', ' + Yv + ' = ' + o.m + sup(X));
  });
  kc('A2', 'inv', 'v', 2, function () {
    var b = pick([2, 3]), e = ri(1, b === 2 ? 4 : 2), N = Math.pow(b, e), fi = v('f') + sup(M + '1');
    if (R() < .5) return vq(fi + '(' + N + ')', e, F_(e) + ' = ' + N + ' 이므로 거꾸로 ' + e, F_(X) + ' = ' + pwm(b, X));
    return vq(fi + '(' + e + ')', N, F_(N) + ' = ' + e + ' 이므로 거꾸로 ' + N, F_(X) + ' = ' + ln(b, X));
  });
  kc('A2', 'ineq', 'v', 2, function () {
    var b = pick([2, 3]), e = ri(1, b === 2 ? 4 : 3), N = Math.pow(b, e), gt = R() < .5, s = gt ? GT : LT;
    if (R() < .5) return bq('해: ' + X + s + '?', e, '밑이 1 보다 크면 부등호 방향이 그대로: ' + N + ' = ' + pwm(b, e), pwm(b, X) + s + N);
    return bq(gt ? '해: ' + X + GT + '?' : '해: 0' + LT + X + LT + '?', N, '밑이 1 보다 크면 방향이 그대로: ' + X + s + pwm(b, e), ln(b, X) + s + e);
  });
  kc('A2', 'ineqf', 'v', 3, function () {
    var d = pick([2, 3]), e = ri(1, d === 2 ? 3 : 2), N = Math.pow(d, e), gt = R() < .5, bm = par(fr(1, d)), s = gt ? GT : LT, f = gt ? LT : GT;
    if (R() < .5) return bq('해: ' + X + f + '?', e, '밑이 1 보다 작으면 부등호 방향이 바뀐다: ' + fr(1, N) + ' = ' + bm + sup(e), bm + sup(X) + s + fr(1, N));
    return bq('해: ' + X + f + '?', -e, '밑이 1 보다 작으면 부등호 방향이 바뀐다: ' + N + ' = ' + bm + sup(M + e), bm + sup(X) + s + N);
  });
  kc('A2', 'cex', 'c', 1, function () { var b = pick([2, 3, 5]), p = ri(-3, 5), q; do { q = ri(-3, 5); } while (q === p); return cmp(E(pwm(b, sg(p)), Math.pow(b, p)), E(pwm(b, sg(q)), Math.pow(b, q)), '밑이 1 보다 크면 지수가 클수록 크다'); });
  kc('A2', 'cexf', 'c', 2, function () { var o = pick([EB[2], EB[3]]), p = ri(-3, 4), q; do { q = ri(-3, 4); } while (q === p); return cmp(E(o.m + sup(sg(p)), Math.pow(o.b, p)), E(o.m + sup(sg(q)), Math.pow(o.b, q)), '밑이 1 보다 작으면 지수가 클수록 작다'); });
  kc('A2', 'clog', 'c', 1, function () { var b = pick([2, 3, 5]), a = ri(2, 9), c; do { c = ri(2, 9); } while (c === a); return cmp(E(l2(b, a), lgb(b, a)), E(l2(b, c), lgb(b, c)), '밑이 1 보다 크면 진수가 클수록 크다'); });
  kc('A2', 'clogf', 'c', 2, function () { var o = pick([EB[2], EB[3]]), a = ri(2, 9), c; do { c = ri(2, 9); } while (c === a); return cmp(E(ln(o.s, String(a)), lgb(o.b, a)), E(ln(o.s, String(c)), lgb(o.b, c)), '밑이 1 보다 작으면 진수가 클수록 작다'); });
  kc('A2', 'cimp', 'c', 2, function () {
    var o = pick(EB), lg = R() < .5, gt = R() < .5, s = gt ? GT : LT;
    return { c: lg ? ln(o.s, Av) + s + ln(o.s, Bv) : o.m + sup(Av) + s + o.m + sup(Bv), l: Av, r: Bv, rel: gt === (o.b > 1) ? '>' : '<', p: { b: o.b, lg: lg, gt: gt }, why: '밑이 ' + (o.b > 1 ? '1 보다 크면 부등호 방향이 그대로' : '1 보다 작으면 부등호 방향이 바뀐다') };
  });
  kc('A2', 'cbase', 'c', 3, function () {
    var a = pick([2, 3]), b = a + ri(1, 2), xs = pick([[5, '5'], [7, '7'], [.5, fr(1, 2)], [1 / 3, fr(1, 3)], [10, '10']]);
    return cmp(E(ln(a, xs[1]), lgb(a, xs[0])), E(ln(b, xs[1]), lgb(b, xs[0])), xs[0] > 1 ? '진수가 1 보다 크면 밑이 작을수록 로그값이 크다' : '진수가 1 보다 작으면 둘 다 음수이고 밑이 작을수록 더 작다');
  });
  kc('A2', 'c1', 'c', 2, function () {
    var o = pick(EB), x = pick([[fr(1, 2), .5], [fr(1, 3), 1 / 3], [M + '1', -1], [M + '2', -2], ['0', 0], ['2', 2], [M + fr(1, 2), -.5]]);
    return cmp(E(o.m + sup(x[0]), Math.pow(o.b, x[1])), E('1', 1), x[1] === 0 ? '0 제곱은 1' : '1 = ' + o.m + sup(0) + ' 과 견주면 밑이 ' + (o.b > 1 ? '1 보다 크므로 지수가 클수록 크다' : '1 보다 작으므로 지수가 클수록 작다'));
  });
  kc('A2', 'sh', 's', 1, function () {
    var o = pick(EB);
    if (R() < .5) return { q: Yv + ' = ' + ln(o.s, X), pat: o.b > 1 ? 'U' : 'D', f: function (x) { return lgb(o.b, x); }, dom: [.1, 8], why: '밑이 ' + (o.b > 1 ? '1 보다 큰 로그함수는 증가' : '1 보다 작은 로그함수는 감소') };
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
  var fE2 = Yv + ' = ' + pwm(2, X), fL2 = Yv + ' = ' + ln(2, X), fEh = Yv + ' = ' + par(fr(1, 2)) + sup(X), fLh = Yv + ' = ' + ln(fr(1, 2), X), fE3 = Yv + ' = ' + pwm(3, X), fL3 = Yv + ' = ' + ln(3, X);
  kc('A2', 'ox1', 'o', 1, OX([
    ['그래프가 점 (0, 1) 을 지난다', 1, pwm(2, 0) + ' = 1', fE2],
    ['그래프가 점 (1, 0) 을 지난다', 0, pwm(2, 0) + ' = 1 이므로 점 (0, 1) 을 지난다', fE2],
    ['그래프가 점 (1, 0) 을 지난다', 1, l2(2, 1) + ' = 0', fL2],
    ['그래프가 점 (0, 1) 을 지난다', 0, l2(2, 1) + ' = 0 이므로 점 (1, 0) 을 지난다', fL2],
    ['점근선은 ' + X + '축', 1, X + ' 가 작아질수록 ' + Yv + ' 는 0 에 가까워진다', fE3],
    ['점근선은 ' + Yv + '축', 0, '지수함수의 점근선은 ' + X + '축', fE3],
    ['점근선은 ' + Yv + '축', 1, X + ' 가 0 에 가까워질수록 그래프가 ' + Yv + '축에 붙는다', fL3],
    ['점근선은 ' + X + '축', 0, '로그함수의 점근선은 ' + Yv + '축', fL3],
    ['치역은 양의 실수 전체의 집합', 1, pwm(2, X) + GT + '0', fE2],
    ['치역은 실수 전체의 집합', 0, pwm(2, X) + GT + '0: 양의 실수 전체의 집합', fE2],
    ['정의역은 양의 실수 전체의 집합', 1, '진수 ' + X + ' 는 양수', fL2],
    ['치역은 실수 전체의 집합', 1, '로그값은 모든 실수가 될 수 있다', fL2],
    ['정의역은 실수 전체의 집합', 0, '진수는 양수: 정의역은 양의 실수 전체의 집합', fL2],
    [X + ' 의 값이 증가하면 ' + Yv + ' 의 값은 감소한다', 1, '밑이 1 보다 작은 지수함수', fEh],
    [X + ' 의 값이 증가하면 ' + Yv + ' 의 값도 증가한다', 0, '밑이 1 보다 작은 지수함수: ' + Yv + ' 의 값은 감소한다', fEh],
    [X + ' 의 값이 증가하면 ' + Yv + ' 의 값은 감소한다', 1, '밑이 1 보다 작은 로그함수', fLh],
    [X + ' 의 값이 증가하면 ' + Yv + ' 의 값도 증가한다', 1, '밑이 1 보다 큰 로그함수', fL3],
    [X + ' 의 값이 증가하면 ' + Yv + ' 의 값은 감소한다', 0, '밑이 1 보다 큰 지수함수: ' + Yv + ' 의 값도 증가한다', fE3],
    [X + ' 의 값이 증가하면 ' + Yv + ' 의 값은 감소한다', 1, '밑이 1 보다 작은 지수함수', Yv + ' = ' + pwm(Av, X) + ' (0' + LT + Av + LT + '1)'],
    [X + ' 의 값이 증가하면 ' + Yv + ' 의 값도 증가한다', 0, '밑이 1 보다 작은 로그함수: ' + Yv + ' 의 값은 감소한다', Yv + ' = ' + ln(Av, X) + ' (0' + LT + Av + LT + '1)']
  ]));
  kc('A2', 'ox2', 'o', 2, OX([
    ['두 함수는 서로 역함수', 1, Yv + ' = ' + pwm(2, X) + ' 을 ' + X + ' 에 대하여 풀면 ' + X + ' = ' + ln(2, Yv), fE2 + ', ' + fL2],
    ['두 그래프는 직선 ' + Yv + ' = ' + X + ' 에 대하여 대칭', 1, '서로 역함수이기 때문', fE2 + ', ' + fL2],
    ['두 그래프는 ' + Yv + '축에 대하여 대칭', 0, '역함수끼리는 직선 ' + Yv + ' = ' + X + ' 에 대하여 대칭', fE2 + ', ' + fL2],
    ['두 그래프는 ' + Yv + '축에 대하여 대칭', 1, par(fr(1, 2)) + sup(X) + ' = ' + pwm(2, M + X), fE2 + ', ' + fEh],
    ['두 그래프는 ' + X + '축에 대하여 대칭', 0, par(fr(1, 2)) + sup(X) + ' = ' + pwm(2, M + X) + ': ' + Yv + '축에 대하여 대칭', fE2 + ', ' + fEh],
    ['두 그래프는 ' + X + '축에 대하여 대칭', 1, ln(fr(1, 2), X) + ' = ' + M + ln(2, X), fL2 + ', ' + fLh],
    ['두 그래프는 ' + X + '축에 대하여 대칭', 1, Yv + ' 의 부호만 반대', fE2 + ', ' + Yv + ' = ' + M + pwm(2, X)],
    [fE2 + ' 의 그래프를 ' + X + '축의 방향으로 1 만큼 평행이동한 것', 1, X + ' 대신 ' + X + ' ' + M + ' 1 을 넣었다', Yv + ' = ' + pwm(2, X + ' ' + M + ' 1') + ' 의 그래프'],
    [fE2 + ' 의 그래프를 ' + X + '축의 방향으로 1 만큼 평행이동한 것', 0, X + ' 대신 ' + X + ' + 1 이면 ' + M + '1 만큼', Yv + ' = ' + pwm(2, X + ' + 1') + ' 의 그래프'],
    ['점근선은 ' + Yv + ' = 3', 1, Yv + '축의 방향으로 3 만큼 평행이동했다', Yv + ' = ' + pwm(2, X) + ' + 3'],
    ['점근선은 ' + Yv + ' = 3', 0, X + '축의 방향으로 평행이동해도 점근선은 ' + Yv + ' = 0 그대로다', Yv + ' = ' + pwm(2, X + ' ' + M + ' 3')],
    ['점근선은 ' + X + ' = 2', 1, '진수가 0 이 되는 곳', Yv + ' = ' + ln(2, par(X + ' ' + M + ' 2'))],
    ['점근선은 ' + X + ' = 2', 0, Yv + '축의 방향으로 평행이동해도 점근선은 ' + X + ' = 0 그대로다', Yv + ' = ' + ln(2, X) + ' + 2'],
    ['두 함수는 같은 함수', 1, pwm(2, M + X) + ' = ' + par(fr(1, 2)) + sup(X), Yv + ' = ' + pwm(2, M + X) + ', ' + fEh]
  ]));
  kc('A2', 'ox3', 'o', 2, OX([
    [mv + LT + nv, 1, '밑이 1 보다 크면 부등호 방향이 그대로', Av + GT + '1, ' + pwm(Av, mv) + LT + pwm(Av, nv) + ' 이면'],
    [mv + LT + nv, 0, '밑이 1 보다 작으면 방향이 바뀐다: ' + mv + GT + nv, '0' + LT + Av + LT + '1, ' + pwm(Av, mv) + LT + pwm(Av, nv) + ' 이면'],
    [mv + GT + nv, 1, '밑이 1 보다 작으면 방향이 바뀐다', '0' + LT + Av + LT + '1, ' + ln(Av, mv) + LT + ln(Av, nv) + ' 이면'],
    [mv + LT + nv, 1, '밑이 1 보다 크면 방향이 그대로', Av + GT + '1, ' + ln(Av, mv) + LT + ln(Av, nv) + ' 이면'],
    ['해는 ' + X + GT + '3', 1, '8 = ' + pwm(2, 3) + ', 밑이 1 보다 크다', pwm(2, X) + GT + '8'],
    ['해는 ' + X + GT + '3', 0, '밑이 1 보다 작으면 방향이 바뀐다: ' + X + LT + '3', par(fr(1, 2)) + sup(X) + GT + fr(1, 8)],
    ['해는 ' + X + LT + '8', 0, '진수는 양수여야 한다: 0' + LT + X + LT + '8', ln(2, X) + LT + '3'],
    ['해는 0' + LT + X + LT + '8', 1, '진수 조건 ' + X + GT + '0 을 함께 쓴다', ln(2, X) + LT + '3'],
    ['실수인 해가 있다', 0, pwm(2, X) + ' 은 늘 양수', pwm(2, X) + ' = ' + M + '4'],
    ['해는 ' + X + ' = ' + l2(2, 5), 1, '로그의 뜻', pwm(2, X) + ' = 5'],
    ['모든 실수 ' + X + ' 에 대하여 성립한다', 1, '지수함수의 값은 늘 양수', pwm(3, X) + GT + '0'],
    ['해는 ' + X + GT + '1', 1, l2(3, 1) + ' = 0, 밑이 1 보다 크다', ln(3, X) + GT + '0'],
    ['해는 ' + X + GT + '0', 0, l2(3, 1) + ' = 0 이므로 ' + X + GT + '1', ln(3, X) + GT + '0']
  ]));

  // ── A3 삼각함수 ──
  var TRV = [[1, 6], [1, 4], [1, 3], [1, 2], [2, 3], [3, 4], [5, 6], [1, 1], [7, 6], [5, 4], [4, 3], [3, 2], [5, 3], [7, 4], [11, 6], [2, 1]];
  function trn(fn, o) { return Math[fn](o[0] * Math.PI / o[1]); }
  function trv(x) { var s = x < -1e-9 ? M : '', a = Math.abs(x), eq = function (y) { return Math.abs(a - y) < 1e-9; }; return eq(0) ? '0' : eq(1) ? s + '1' : eq(.5) ? s + fr(1, 2) : eq(Math.SQRT1_2) ? s + fr(rt(2), 2) : eq(Math.sqrt(3) / 2) ? s + fr(rt(3), 2) : eq(Math.sqrt(3)) ? s + rt(3) : eq(1 / Math.sqrt(3)) ? s + fr(rt(3), 3) : null; }
  function trE(fn, o) { var x = trn(fn, o); return E(fn + ' ' + ang(o[0], o[1]), Math.abs(x) < 1e-9 ? 0 : x); }
  function quad(o) { var f = o[0] / o[1]; return Math.abs(f * 2 - Math.round(f * 2)) < 1e-9 ? 0 : Math.floor(f * 2) % 4 + 1; }
  function trwhy(fn, o) { var k = quad(o), x = trn(fn, o); return k ? '제' + k + '사분면의 각: ' + fn + ' 의 값은 ' + (x > 0 ? '양수' : '음수') : '단위원 위의 점 (' + trv(trn('cos', o)) + ', ' + trv(trn('sin', o)) + ')'; }
  kc('A3', 'tv', 'v', 1, function () {
    var o = pick([['sin', 0, 1, 0], ['sin', 1, 2, 1], ['sin', 1, 1, 0], ['sin', 3, 2, -1], ['cos', 0, 1, 1], ['cos', 1, 2, 0], ['cos', 1, 1, -1], ['cos', 3, 2, 0], ['cos', 2, 1, 1], ['sin', 2, 1, 0], ['tan', 0, 1, 0], ['tan', 1, 4, 1], ['tan', 3, 4, -1], ['tan', 1, 1, 0], ['tan', 5, 4, 1], ['tan', 7, 4, -1]]), an2 = [o[1], o[2]];
    return vq(o[0] + ' ' + ang(o[1], o[2]), o[3], o[0] === 'tan' && o[3] ? 'tan ' + fr('π', 4) + ' = 1 에 제' + quad(an2) + '사분면의 부호를 붙인다' : '단위원 위의 점 (' + trv(trn('cos', an2)) + ', ' + trv(trn('sin', an2)) + ')');
  });
  kc('A3', 'tvb', 'v', 2, function () { var o = pick([['sin', 1, 6, 1], ['sin', 5, 6, 1], ['sin', 7, 6, -1], ['sin', 11, 6, -1], ['cos', 1, 3, 1], ['cos', 2, 3, -1], ['cos', 4, 3, -1], ['cos', 5, 3, 1]]); return bq(o[0] + ' ' + ang(o[1], o[2]) + ' = ' + fr('?', 2), o[3], trwhy(o[0], [o[1], o[2]])); });
  kc('A3', 'tvs', 'v', 2, function () {
    var o = pick([['sin', 1, 6, 1, 4], ['sin', 1, 4, 2, 4], ['sin', 1, 3, 3, 4], ['cos', 1, 6, 3, 4], ['cos', 1, 4, 2, 4], ['cos', 1, 3, 1, 4], ['sin', 2, 3, 3, 4], ['cos', 5, 6, 3, 4], ['tan', 1, 3, 3, 1], ['tan', 2, 3, 3, 1], ['tan', 1, 4, 1, 1], ['cos', 3, 4, 2, 4]]);
    return bq(o[0] + sup(2) + ' ' + ang(o[1], o[2]) + ' = ' + (o[4] === 1 ? '?' : fr('?', 4)), o[3], o[0] + ' ' + ang(o[1], o[2]) + ' = ' + trv(trn(o[0], [o[1], o[2]])) + ' 의 제곱');
  });
  kc('A3', 'rad', 'v', 1, function () {
    var t = ri(0, 2), o;
    if (t === 0) { o = pick([[1, 6, 30], [1, 4, 45], [1, 3, 60], [1, 2, 90], [2, 3, 120], [3, 4, 135], [5, 6, 150], [1, 1, 180], [3, 2, 270], [2, 1, 360]]); return bq(ang(o[0], o[1]) + ' = ?°', o[2], 'π 는 180°'); }
    if (t === 1) { o = pick([[30, 6], [45, 4], [60, 3], [90, 2]]); return bq(o[0] + '° = ' + fr('π', '?'), o[1], '180° 가 π 이므로 180 ÷ ' + o[0]); }
    o = pick([[180, 1], [360, 2], [540, 3], [720, 4]]); return bq(o[0] + '° = ?π', o[1], '180° 가 π');
  });
  kc('A3', 'per', 'v', 2, function () {
    var o = pick([['sin ' + X, '?π', 2], ['cos ' + X, '?π', 2], ['tan ' + X, '?π', 1], ['sin 2' + X, '?π', 1], ['cos 2' + X, '?π', 1], ['sin ' + fr(X, 2), '?π', 4], ['cos ' + fr(X, 2), '?π', 4], ['tan ' + fr(X, 2), '?π', 2], ['sin ' + fr(X, 3), '?π', 6], ['tan ' + fr(X, 3), '?π', 3], ['sin 4' + X, fr('π', '?'), 2], ['tan 2' + X, fr('π', '?'), 2], ['cos 3' + X, fr('2π', '?'), 3], ['tan 3' + X, fr('π', '?'), 3], ['sin π' + X, '?', 2], ['cos 2π' + X, '?', 1], ['tan π' + X, '?', 1]]);
    return bq('주기 = ' + o[1], o[2], /^tan/.test(o[0]) ? 'tan ' + Bv + X + ' 의 주기는 ' + fr('π', Bv) : 'sin ' + Bv + X + ', cos ' + Bv + X + ' 의 주기는 ' + fr('2π', Bv), Yv + ' = ' + o[0]);
  });
  kc('A3', 'mx1', 'v', 1, function () {
    var fn = pick(['sin', 'cos']), a = ri(2, 6), c = nz(-4, 5), mx = R() < .5;
    if (R() < .5) return vq(mx ? '최댓값' : '최솟값', mx ? a : -a, M + '1 ≤ ' + fn + ' ' + X + ' ≤ 1 을 ' + a + '배 한다', Yv + ' = ' + a + fn + ' ' + X);
    return vq(mx ? '최댓값' : '최솟값', (mx ? 1 : -1) + c, M + '1 ≤ ' + fn + ' ' + X + ' ≤ 1 에 ' + sg(c) + jo(c, '을', '를') + ' 더한다', Yv + ' = ' + fn + ' ' + X + pm(c));
  });
  kc('A3', 'mx', 'v', 2, function () {
    var a = nz(-4, 4), c = nz(-3, 4), fn = pick(['sin', 'cos']), mx = R() < .5; if (Math.abs(a) === 1) a *= pick([2, 3]);
    return vq(mx ? '최댓값' : '최솟값', (mx ? 1 : -1) * Math.abs(a) + c, M + '1 ≤ ' + fn + ' ' + X + ' ≤ 1 이므로 ' + (mx ? '' : M) + Math.abs(a) + pm(c), Yv + ' = ' + co(a) + fn + ' ' + X + pm(c));
  });
  var S2 = 'sin' + sup(2) + ' θ', C2 = 'cos' + sup(2) + ' θ';
  kc('A3', 'py', 'v', 1, function () { var k = ri(1, 9); if (R() < .3) return bq('1 ' + M + ' ' + S2 + ' = cos' + sup('?') + ' θ', 2, S2 + ' + ' + C2 + ' = 1'); return vq(co(k) + S2 + ' + ' + co(k) + C2, k, S2 + ' + ' + C2 + ' = 1'); });
  kc('A3', 'py2', 'v', 2, function () { var o = pick([[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [3, 5], [4, 5], [2, 5]]), give = pick(['sin', 'cos']), want = give === 'sin' ? 'cos' : 'sin', d2 = o[1] * o[1]; return bq(want + sup(2) + ' θ = ' + fr('?', d2), d2 - o[0] * o[0], '1 ' + M + ' ' + fr(o[0] * o[0], d2), give + ' θ = ' + fr(o[0], o[1])); });
  kc('A3', 'tanq', 'v', 2, function () { var o = pick([[3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13]]), q = ri(1, 4), ss = q < 3 ? 1 : -1, cs = q === 1 || q === 4 ? 1 : -1; return bq('tan θ = ' + fr('?', o[1]), ss * cs * o[0], 'tan θ = ' + fr('sin θ', 'cos θ'), 'sin θ = ' + fq(Q(ss * o[0], o[2])) + ', cos θ = ' + fq(Q(cs * o[1], o[2]))); });
  kc('A3', 'arc', 'v', 1, function () {
    var r = ri(2, 6), th = ri(2, 4), o;
    if (R() < .5) return vq('호의 길이', r * th, v('l') + ' = ' + rv + 'θ', '반지름의 길이 ' + r + ', 중심각의 크기 ' + th + '(라디안)인 부채꼴');
    o = pick([[6, 1, 3, 2], [4, 1, 2, 2], [3, 2, 3, 2], [6, 1, 2, 3], [8, 1, 4, 2], [4, 3, 4, 3], [6, 2, 3, 4], [12, 1, 6, 2], [3, 1, 3, 1], [8, 3, 4, 6]]);
    return bq('호의 길이 = ?π', o[3], v('l') + ' = ' + rv + 'θ', '반지름의 길이 ' + o[0] + ', 중심각의 크기 ' + ang(o[1], o[2]) + ' 인 부채꼴');
  });
  kc('A3', 'sect', 'v', 2, function () {
    var r = ri(2, 6), l = ri(2, 6), th;
    if (R() < .5) { if (r * l % 2) l++; return vq('넓이', r * l / 2, v('S') + ' = ' + fr(1, 2) + rv + v('l'), '반지름의 길이 ' + r + ', 호의 길이 ' + l + ' 인 부채꼴'); }
    r = pick([2, 4, 6]); th = ri(1, 3); return vq('넓이', r * r * th / 2, v('S') + ' = ' + fr(1, 2) + rv + sup(2) + 'θ', '반지름의 길이 ' + r + ', 중심각의 크기 ' + th + '(라디안)인 부채꼴');
  });
  kc('A3', 'quad', 'v', 1, function () { var d; do { d = ri(1, 35) * 10; } while (d % 90 === 0); return bq(d + '° 는 제?사분면의 각', Math.floor(d / 90) + 1, '90°, 180°, 270° 를 경계로 나눈다'); });
  kc('A3', 'quad2', 'v', 2, function () {
    var q = ri(1, 4), s = q < 3, c = q === 1 || q === 4, t = ri(0, 2), g = function (b) { return (b ? GT : LT) + '0'; };
    var cond = t === 0 ? 'sin θ' + g(s) + ', cos θ' + g(c) : t === 1 ? 'sin θ' + g(s) + ', tan θ' + g(s === c) : 'cos θ' + g(c) + ', tan θ' + g(s === c);
    return bq('θ 는 제?사분면의 각', q, 'sin 은 1·2사분면, cos 은 1·4사분면, tan 은 1·3사분면에서 양수', cond);
  });
  kc('A3', 'quad3', 'v', 2, function () { var o; do { o = pick(TRV); } while (!quad(o)); return bq(ang(o[0], o[1]) + ' 는 제?사분면의 각', quad(o), fr('π', 2) + ', π, ' + fr('3π', 2) + ' 를 경계로 나눈다'); });
  kc('A3', 'ref', 'v', 2, function () { var d; do { d = ri(1, 35) * 10; } while (d % 90 === 0); return bq(sg(d + 360 * pick([1, 1, -1])) + '° 와 동경이 일치하는 각: ?°', d, '360° 의 정수배만큼 차이가 난다', '0° 이상 360° 미만에서'); });
  kc('A3', 'csc', 'c', 2, function () { var o = pick(TRV), s = trv(trn('sin', o)), c = trv(trn('cos', o)); return cmp(trE('sin', o), trE('cos', o), 'sin ' + ang(o[0], o[1]) + ' = ' + s + ', cos ' + ang(o[0], o[1]) + ' = ' + c); });
  kc('A3', 'c0', 'c', 1, function () {
    var fn = pick(['sin', 'cos', 'tan']), o, d, q, pos;
    if (R() < .5) { do { o = pick(TRV); } while (fn === 'tan' && o[1] === 2); return cmp(trE(fn, o), E('0', 0), trwhy(fn, o)); }
    do { d = ri(1, 35) * 10; } while (d % 90 === 0); q = Math.floor(d / 90) + 1; pos = fn === 'sin' ? q < 3 : fn === 'cos' ? q === 1 || q === 4 : q === 1 || q === 3;
    return cmp(E(fn + ' ' + d + '°', pos ? 1 : -1), E('0', 0), '제' + q + '사분면의 각: ' + fn + ' 의 값은 ' + (pos ? '양수' : '음수'));
  });
  kc('A3', 'csym', 'c', 2, function () {
    var fn = pick(['sin', 'cos']), b = pick([[1, 6], [1, 4], [1, 3]]), k = pick([1, 2, 3]), n = b[0], d = b[1], o2 = k === 1 ? [d - n, d] : k === 2 ? [d + n, d] : [2 * d - n, d];
    var w = [fn === 'sin' ? 'sin (π ' + M + ' θ) = sin θ' : 'cos (π ' + M + ' θ) = ' + M + 'cos θ', fn === 'sin' ? 'sin (π + θ) = ' + M + 'sin θ' : 'cos (π + θ) = ' + M + 'cos θ', fn === 'sin' ? 'sin (2π ' + M + ' θ) = ' + M + 'sin θ' : 'cos (2π ' + M + ' θ) = cos θ'][k - 1];
    return cmp(trE(fn, o2), trE(fn, b), w);
  });
  kc('A3', 'cdeg', 'c', 2, function () {
    var fn = pick(['sin', 'cos', 'tan']), a = ri(1, 8) * 10, b, f = function (d) { return Math[fn](d * Math.PI / 180); };
    if (R() < .25) return cmp(E('sin ' + a + '°', 1), E('sin ' + (180 - a) + '°', 1), 'sin (180° ' + M + ' θ) = sin θ');
    do { b = ri(1, 8) * 10; } while (b === a);
    return cmp(E(fn + ' ' + a + '°', f(a)), E(fn + ' ' + b + '°', f(b)), '0° 와 90° 사이에서 ' + fn + ' 은 ' + (fn === 'cos' ? '감소' : '증가') + '한다');
  });
  kc('A3', 'cmono', 'c', 3, function () { var fn = pick(['sin', 'cos', 'tan']), a = ri(3, 9), b; do { b = ri(3, 9); } while (b === a); return cmp(trE(fn, [1, a]), trE(fn, [1, b]), '0 과 ' + fr('π', 2) + ' 사이에서 ' + fn + ' 은 ' + (fn === 'cos' ? '감소' : '증가') + '한다'); });
  var PIN = Math.PI, D02 = '0 ≤ ' + X + ' ≤ 2π', D01 = '0 ≤ ' + X + ' ≤ π';
  function tsh(c, q, f, dom, pat, why) { return { c: c, q: Yv + ' = ' + q, f: f, dom: dom, pat: pat, why: why }; }
  var TS1 = [
    [D02, 'sin ' + X, Math.sin, [0, 2 * PIN], 'UDU', fr('π', 2) + ' 에서 가장 높고 ' + fr('3π', 2) + ' 에서 가장 낮다'],
    [D02, 'cos ' + X, Math.cos, [0, 2 * PIN], 'DU', '1 에서 시작해 π 에서 가장 낮다'],
    [D01, 'sin ' + X, Math.sin, [0, PIN], 'UD', fr('π', 2) + ' 에서 가장 높다'],
    [D01, 'cos ' + X, Math.cos, [0, PIN], 'D', '1 에서 ' + M + '1 까지 내려간다'],
    [M + fr('π', 2) + LT + X + LT + fr('π', 2), 'tan ' + X, Math.tan, [-PIN / 2 + .08, PIN / 2 - .08], 'U', 'tan 은 한 주기 안에서 늘 증가'],
    [M + fr('π', 2) + ' ≤ ' + X + ' ≤ ' + fr('π', 2), 'sin ' + X, Math.sin, [-PIN / 2, PIN / 2], 'U', M + '1 에서 1 까지 올라간다'],
    [M + 'π ≤ ' + X + ' ≤ π', 'cos ' + X, Math.cos, [-PIN, PIN], 'UD', X + ' = 0 에서 가장 높다']
  ];
  var TS2 = [
    [D02, M + 'sin ' + X, function (x) { return -Math.sin(x); }, [0, 2 * PIN], 'DUD', 'sin 의 그래프를 ' + X + '축에 대하여 뒤집는다'],
    [D02, M + 'cos ' + X, function (x) { return -Math.cos(x); }, [0, 2 * PIN], 'UD', 'cos 의 그래프를 ' + X + '축에 대하여 뒤집는다'],
    [D01, 'sin 2' + X, function (x) { return Math.sin(2 * x); }, [0, PIN], 'UDU', '주기가 π 이므로 한 주기가 다 들어간다'],
    [D01, 'cos 2' + X, function (x) { return Math.cos(2 * x); }, [0, PIN], 'DU', '주기가 π 이므로 한 주기가 다 들어간다'],
    [D02, 'sin ' + fr(X, 2), function (x) { return Math.sin(x / 2); }, [0, 2 * PIN], 'UD', '주기가 4π 이므로 반 주기만 들어간다'],
    [D02, '2sin ' + X + ' + 1', function (x) { return 2 * Math.sin(x) + 1; }, [0, 2 * PIN], 'UDU', '위아래로 늘이고 옮겨도 오르내림은 sin 과 같다'],
    [D02, 'cos ' + fr(X, 2), function (x) { return Math.cos(x / 2); }, [0, 2 * PIN], 'D', '주기가 4π 이므로 반 주기만 들어간다'],
    [D01, M + 'cos ' + X, function (x) { return -Math.cos(x); }, [0, PIN], 'U', M + '1 에서 1 까지 올라간다']
  ];
  var TS3 = [
    [D02, 'sin ' + par(X + ' ' + M + ' ' + fr('π', 2)), function (x) { return Math.sin(x - PIN / 2); }, [0, 2 * PIN], 'UD', 'sin ' + par(X + ' ' + M + ' ' + fr('π', 2)) + ' = ' + M + 'cos ' + X],
    [D02, 'cos ' + par(X + ' + ' + fr('π', 2)), function (x) { return Math.cos(x + PIN / 2); }, [0, 2 * PIN], 'DUD', 'cos ' + par(X + ' + ' + fr('π', 2)) + ' = ' + M + 'sin ' + X],
    [D02, '|sin ' + X + '|', function (x) { return Math.abs(Math.sin(x)); }, [0, 2 * PIN], 'UDUD', '아래쪽 반을 접어 올리면 봉우리가 둘'],
    [D01, '|cos ' + X + '|', function (x) { return Math.abs(Math.cos(x)); }, [0, PIN], 'DU', fr('π', 2) + ' 에서 0, 그 뒤는 접어 올린 부분'],
    [D02, 'cos 2' + X, function (x) { return Math.cos(2 * x); }, [0, 2 * PIN], 'DUDU', '주기가 π 이므로 두 주기가 들어간다'],
    [D02, 'sin ' + par(X + ' + ' + fr('π', 2)), function (x) { return Math.sin(x + PIN / 2); }, [0, 2 * PIN], 'DU', 'sin ' + par(X + ' + ' + fr('π', 2)) + ' = cos ' + X]
  ];
  function tsl(L) { return function () { var o = pick(L); return tsh(o[0], o[1], o[2], o[3], o[4], o[5]); }; }
  kc('A3', 'sh', 's', 1, tsl(TS1));
  kc('A3', 'sh2', 's', 2, tsl(TS2));
  kc('A3', 'sh3', 's', 3, tsl(TS3));
  kc('A3', 'oxv', 'o', 1, function () {
    var fn = pick(['sin', 'cos', 'tan']), o, x, tv, alt, ok = R() < .5, L = [[1, 6], [1, 4], [1, 3], [1, 2], [1, 1], [0, 1], [2, 3], [3, 4], [5, 6], [3, 2]];
    do { o = pick(L); } while (fn === 'tan' && o[1] === 2);
    x = trn(fn, o); tv = trv(x);
    alt = fn === 'tan' ? (Math.abs(x) > 1e-9 && Math.abs(Math.abs(x) - 1) > 1e-9 ? trv(1 / x) : null) : trv(trn(fn === 'sin' ? 'cos' : 'sin', o));
    if (!alt || alt === tv) alt = Math.abs(x) < 1e-9 ? '1' : trv(-x);
    return ox(fn + ' ' + ang(o[0], o[1]) + ' = ' + (ok ? tv : alt), ok, fn + ' ' + ang(o[0], o[1]) + ' = ' + tv);
  });
  var hp = fr('π', 2);
  kc('A3', 'oxs', 'o', 2, OX([
    [S2 + ' + ' + C2 + ' = 1', 1, '단위원 위의 점 (cos θ, sin θ)'],
    ['sin θ + cos θ = 1', 0, '제곱해서 더해야 1: ' + S2 + ' + ' + C2 + ' = 1'],
    ['tan θ = ' + fr('sin θ', 'cos θ'), 1, 'tan 의 뜻'],
    ['tan θ = ' + fr('cos θ', 'sin θ'), 0, 'tan θ = ' + fr('sin θ', 'cos θ')],
    ['sin (' + M + 'θ) = ' + M + 'sin θ', 1, 'sin 의 그래프는 원점에 대하여 대칭'],
    ['cos (' + M + 'θ) = ' + M + 'cos θ', 0, 'cos 의 그래프는 ' + Yv + '축에 대하여 대칭: cos (' + M + 'θ) = cos θ'],
    ['cos (' + M + 'θ) = cos θ', 1, 'cos 의 그래프는 ' + Yv + '축에 대하여 대칭'],
    ['tan (' + M + 'θ) = ' + M + 'tan θ', 1, 'tan 의 그래프는 원점에 대하여 대칭'],
    ['sin (π ' + M + ' θ) = sin θ', 1, Yv + '축에 대하여 대칭인 점: ' + Yv + '좌표가 같다'],
    ['cos (π ' + M + ' θ) = cos θ', 0, Yv + '축에 대하여 대칭인 점: ' + X + '좌표의 부호가 반대'],
    ['sin (π + θ) = ' + M + 'sin θ', 1, '원점에 대하여 대칭인 점: 좌표의 부호가 모두 반대'],
    ['cos (π + θ) = ' + M + 'cos θ', 1, '원점에 대하여 대칭인 점: 좌표의 부호가 모두 반대'],
    ['tan (π + θ) = tan θ', 1, 'tan 의 주기는 π'],
    ['sin ' + par(hp + ' ' + M + ' θ') + ' = cos θ', 1, '여각: sin 과 cos 이 바뀐다'],
    ['cos ' + par(hp + ' ' + M + ' θ') + ' = sin θ', 1, '여각: sin 과 cos 이 바뀐다'],
    ['sin ' + par(hp + ' + θ') + ' = cos θ', 1, 'sin 과 cos 이 바뀌고, 제2사분면에서 sin 은 양수'],
    ['cos ' + par(hp + ' + θ') + ' = sin θ', 0, '제2사분면에서 cos 은 음수: ' + M + 'sin θ'],
    ['cos ' + par(hp + ' + θ') + ' = ' + M + 'sin θ', 1, 'sin 과 cos 이 바뀌고, 제2사분면에서 cos 은 음수'],
    ['sin (θ + 2π) = sin θ', 1, 'sin 의 주기는 2π'],
    ['sin (π ' + M + ' θ) = ' + M + 'sin θ', 0, Yv + '좌표가 같다: sin θ'],
    ['sin (π + θ) = sin θ', 0, '원점에 대하여 대칭인 점: ' + M + 'sin θ'],
    ['tan (π ' + M + ' θ) = tan θ', 0, 'sin 은 그대로, cos 의 부호가 반대: ' + M + 'tan θ']
  ]));
  var fS = Yv + ' = sin ' + X, fC = Yv + ' = cos ' + X, fT = Yv + ' = tan ' + X;
  kc('A3', 'oxg', 'o', 1, OX([
    ['주기는 2π', 1, '2π 마다 같은 모양이 되풀이된다', fS],
    ['주기는 2π', 0, '탄젠트함수의 주기는 π', fT],
    ['주기는 π', 1, 'π 마다 같은 모양이 되풀이된다', fT],
    ['그래프는 ' + Yv + '축에 대하여 대칭', 1, 'cos (' + M + X + ') = cos ' + X, fC],
    ['그래프는 ' + Yv + '축에 대하여 대칭', 0, 'sin (' + M + X + ') = ' + M + 'sin ' + X + ': 원점에 대하여 대칭', fS],
    ['그래프는 원점에 대하여 대칭', 1, 'sin (' + M + X + ') = ' + M + 'sin ' + X, fS],
    ['그래프는 원점에 대하여 대칭', 1, 'tan (' + M + X + ') = ' + M + 'tan ' + X, fT],
    ['최댓값은 1', 1, M + '1 ≤ sin ' + X + ' ≤ 1', fS],
    ['최솟값은 0', 0, M + '1 ≤ cos ' + X + ' ≤ 1: 최솟값은 ' + M + '1', fC],
    ['최댓값이 없다', 1, '탄젠트함수의 치역은 실수 전체의 집합', fT],
    ['직선 ' + X + ' = ' + hp + ' 는 점근선', 1, 'cos ' + X + ' = 0 인 곳에서 정의되지 않는다', fT],
    ['치역은 ' + M + '1 ≤ ' + Yv + ' ≤ 1', 1, '단위원 위의 점의 좌표', fS],
    ['주기는 4π', 0, '앞의 2 는 높이만 바꾼다: 주기는 2π', Yv + ' = 2sin ' + X],
    ['주기는 π', 1, fr('2π', 2) + ' = π', Yv + ' = sin 2' + X],
    ['주기는 4π', 0, fr('2π', 2) + ' = π', Yv + ' = sin 2' + X],
    ['주기는 4π', 1, '2π ÷ ' + fr(1, 2) + ' = 4π', Yv + ' = cos ' + fr(X, 2)],
    ['최댓값은 3', 1, '3 × 1', Yv + ' = 3cos ' + X],
    ['최댓값은 3', 0, '1 + 1 = 2', Yv + ' = sin ' + X + ' + 1'],
    ['정의역은 실수 전체의 집합', 0, X + ' = ' + hp + ' 같은 곳에서 정의되지 않는다', fT]
  ]));
  var SEC = '반지름의 길이 ' + rv + ', 중심각의 크기 θ(라디안)인 부채꼴';
  kc('A3', 'oxq', 'o', 2, OX([
    ['sin θ' + GT + '0', 1, '제2사분면: ' + Yv + '좌표가 양수', 'θ 는 제2사분면의 각'],
    ['cos θ' + GT + '0', 0, '제2사분면: ' + X + '좌표가 음수', 'θ 는 제2사분면의 각'],
    ['tan θ' + GT + '0', 1, 'sin, cos 이 모두 음수이므로 비는 양수', 'θ 는 제3사분면의 각'],
    ['cos θ' + GT + '0', 1, '제4사분면: ' + X + '좌표가 양수', 'θ 는 제4사분면의 각'],
    ['sin θ' + GT + '0', 0, '제3사분면: ' + Yv + '좌표가 음수', 'θ 는 제3사분면의 각'],
    ['tan θ' + GT + '0', 0, 'sin 은 음수, cos 은 양수', 'θ 는 제4사분면의 각'],
    ['π 라디안은 180°', 1, '반원의 호의 길이는 반지름의 길이의 π 배'],
    ['1 라디안은 1° 보다 크다', 1, '1 라디안은 약 57°'],
    ['2π 라디안은 180°', 0, 'π 라디안이 180°: 2π 라디안은 360°'],
    ['호의 길이는 ' + rv + 'θ', 1, v('l') + ' = ' + rv + 'θ', SEC],
    ['넓이는 ' + fr(1, 2) + rv + sup(2) + 'θ', 1, v('S') + ' = ' + fr(1, 2) + rv + sup(2) + 'θ', SEC],
    ['넓이는 ' + rv + sup(2) + 'θ', 0, fr(1, 2) + ' 이 빠졌다', SEC],
    ['넓이는 ' + fr(1, 2) + rv + v('l'), 1, v('S') + ' = ' + fr(1, 2) + rv + v('l'), '반지름의 길이 ' + rv + ', 호의 길이 ' + v('l') + ' 인 부채꼴'],
    ['390° 와 30° 의 동경은 일치한다', 1, '390° = 360° + 30°'],
    [M + '30° 와 330° 의 동경은 일치한다', 1, M + '30° + 360° = 330°'],
    ['200° 는 제2사분면의 각', 0, '180° 와 270° 사이: 제3사분면'],
    ['tan θ' + GT + '0', 1, 'tan θ = ' + fr('sin θ', 'cos θ'), 'sin θ 와 cos θ 의 부호가 같다']
  ]));

  // ── A4 사인법칙과 코사인법칙 ──
  var TRI = '△ABC: ', AA = v('A'), BB = v('B'), CC = v('C'), RR = v('R'), SS = v('S');
  var sA = 'sin ' + AA, sB = 'sin ' + BB, sC = 'sin ' + CC, a2 = pwm(Av, 2), b2 = pwm(Bv, 2), c2 = pwm(Cv, 2), TRr = '△ABC, 외접원의 반지름의 길이 ' + RR, TRs = '△ABC 의 넓이 ' + SS;
  kc('A4', 'sin2R', 'v', 1, function () { var r = ri(2, 9); if (R() < .5) return vq('외접원의 반지름의 길이', r, fr(Av, sA) + ' = 2' + RR, TRI + fr(Av, sA) + ' = ' + 2 * r); return vq(fr(Av, sA), 2 * r, fr(Av, sA) + ' = 2' + RR, TRI + '외접원의 반지름의 길이 ' + r); });
  kc('A4', 'sinR', 'v', 2, function () { var A = pick([30, 90, 150]), r = ri(2, 6), a = A === 90 ? 2 * r : r; return vq('외접원의 반지름의 길이', r, fr(Av, sA) + ' = 2' + RR + ', sin ' + A + '° = ' + (A === 90 ? '1' : fr(1, 2)), TRI + AA + ' = ' + A + '°, ' + Av + ' = ' + a); });
  kc('A4', 'radq', 'v', 1, function () { var o = pick([[1, 4], [1, 6], [1, 8], [1, 10], [2, 3], [2, 4], [2, 5], [2, 6], [2, 7], [3, 2], [3, 4], [4, 2], [4, 1], [4, 3]]), q = o[0], a = o[1]; return vq('외접원의 반지름의 길이', a * q / 2, '2' + RR + ' = ' + fr(Av, sA) + ' = ' + a + ' ÷ ' + (q === 1 ? '1' : fr(1, q)) + ' = ' + a * q, TRI + Av + ' = ' + a + ', ' + sA + ' = ' + (q === 1 ? '1' : fr(1, q))); });
  kc('A4', 'aofR', 'v', 2, function () {
    var r, o;
    if (R() < .5) { o = pick([30, 30, 90, 150]); r = ri(2, 9); return vq(Av, o === 90 ? 2 * r : r, Av + ' = 2' + RR + ' ' + sA + ', sin ' + o + '° = ' + (o === 90 ? '1' : fr(1, 2)), TRI + AA + ' = ' + o + '°, 외접원의 반지름의 길이 ' + r); }
    o = pick([[5, 3, 5], [5, 4, 5], [5, 2, 5], [5, 1, 5], [3, 1, 3], [3, 2, 3], [4, 1, 4], [4, 3, 4], [2, 1, 4], [2, 3, 4], [6, 1, 3], [6, 1, 4]]); r = o[0];
    return vq(Av, 2 * r * o[1] / o[2], Av + ' = 2' + RR + ' ' + sA + ' = ' + 2 * r + ' × ' + fr(o[1], o[2]), TRI + sA + ' = ' + fr(o[1], o[2]) + ', 외접원의 반지름의 길이 ' + r);
  });
  kc('A4', 'saR', 'v', 2, function () { var o = pick([[2, 3], [2, 4], [2, 5], [3, 3], [4, 4], [5, 5], [6, 6], [4, 6], [3, 6], [1, 2], [1, 3]]); return bq(sA + ' = ' + fr(1, '?'), 2 * o[1] / o[0], sA + ' = ' + fr(Av, '2' + RR) + ' = ' + fr(o[0], 2 * o[1]), TRI + Av + ' = ' + o[0] + ', 외접원의 반지름의 길이 ' + o[1]); });
  kc('A4', 'rat', 'v', 1, function () { var p = ri(1, 5), q; do { q = ri(2, 7); } while (q === p || gcd(p, q) > 1); return bq(sA + ' : ' + sB + ' = ' + p + ' : ?', q, '변의 길이의 비가 사인의 비', TRI + Av + ' : ' + Bv + ' = ' + p + ' : ' + q); });
  kc('A4', 'rat2', 'v', 1, function () { var p = ri(1, 3), q, k = ri(2, 4); do { q = ri(1, 4); } while (q === p || gcd(p, q) > 1); return vq(Bv, q * k, Av + ' : ' + Bv + ' = ' + sA + ' : ' + sB, TRI + sA + ' : ' + sB + ' = ' + p + ' : ' + q + ', ' + Av + ' = ' + p * k); });
  kc('A4', 'area', 'v', 2, function () { var A = pick([30, 150]), o = pick([[4, 3], [4, 5], [6, 4], [8, 3], [2, 6], [8, 5], [6, 6], [4, 7], [2, 2], [4, 4], [8, 2]]); return vq('넓이', o[0] * o[1] / 4, SS + ' = ' + fr(1, 2) + Bv + Cv + ' ' + sA + ', sin ' + A + '° = ' + fr(1, 2), TRI + Bv + ' = ' + o[0] + ', ' + Cv + ' = ' + o[1] + ', ' + AA + ' = ' + A + '°'); });
  kc('A4', 'cobt', 'c', 1, function () { var A = pick([120, 100, 135, 150, 60, 45, 30, 80, 90, 90]); return { c: TRI + AA + ' = ' + A + '°', l: a2, r: b2 + ' + ' + c2, rel: A > 90 ? '>' : A < 90 ? '<' : '=', p: { A: A }, why: A === 90 ? 'cos 90° = 0 이므로 ' + M + '2' + Bv + Cv + ' cos ' + AA + ' 는 0' : 'cos ' + AA + ' 가 ' + (A > 90 ? '음수' : '양수') + '이므로 ' + M + '2' + Bv + Cv + ' cos ' + AA + ' 는 ' + (A > 90 ? '양수' : '음수') }; });
  kc('A4', 'csab', 'c', 1, function () { var d = pick([5, 7]), p = ri(1, d - 1), q; do { q = ri(1, d - 1); } while (q === p && R() < .8); return { c: TRI + sA + ' = ' + fr(p, d) + ', ' + sB + ' = ' + fr(q, d), l: Av, r: Bv, rel: p === q ? '=' : p < q ? '<' : '>', p: { p: p, q: q, d: d }, why: Av + ' : ' + Bv + ' = ' + sA + ' : ' + sB }; });
  kc('A4', 'csin', 'c', 1, function () { var a = ri(3, 9), b; do { b = ri(3, 9); } while (b === a && R() < .8); return { c: TRI + Av + ' = ' + a + ', ' + Bv + ' = ' + b, l: sA, r: sB, rel: a === b ? '=' : a < b ? '<' : '>', p: { a: a, b: b }, why: Av + ' : ' + Bv + ' = ' + sA + ' : ' + sB }; });
  kc('A4', 'ox1', 'o', 1, OX([
    [fr(Av, sA) + ' = ' + fr(Bv, sB), 1, '사인법칙', '△ABC'],
    [fr(Av, sA) + ' = 2' + RR, 1, '사인법칙: 외접원의 반지름의 길이의 2배와 같다', TRr],
    [fr(Av, sA) + ' = ' + RR, 0, '사인법칙: 2' + RR, TRr],
    [Av + ' ' + sA + ' = ' + Bv + ' ' + sB, 0, fr(Av, sA) + ' = ' + fr(Bv, sB) + ' 에서 ' + Av + ' ' + sB + ' = ' + Bv + ' ' + sA, '△ABC'],
    [Av + ' ' + sB + ' = ' + Bv + ' ' + sA, 1, fr(Av, sA) + ' = ' + fr(Bv, sB) + ' 의 양변에 곱한다', '△ABC'],
    [a2 + ' = ' + b2 + ' + ' + c2 + ' ' + M + ' 2' + Bv + Cv + ' cos ' + AA, 1, '코사인법칙', '△ABC'],
    [a2 + ' = ' + b2 + ' + ' + c2 + ' + 2' + Bv + Cv + ' cos ' + AA, 0, '코사인법칙: 2' + Bv + Cv + ' cos ' + AA + ' 를 뺀다', '△ABC'],
    [a2 + ' = ' + b2 + ' + ' + c2 + ' ' + M + ' ' + Bv + Cv + ' cos ' + AA, 0, '코사인법칙: 2' + Bv + Cv + ' cos ' + AA + ' 를 뺀다', '△ABC'],
    ['cos ' + AA + ' = ' + fr(b2 + ' + ' + c2 + ' ' + M + ' ' + a2, '2' + Bv + Cv), 1, '코사인법칙을 cos ' + AA + ' 에 대해 푼 꼴', '△ABC'],
    ['cos ' + AA + ' = ' + fr(a2 + ' + ' + b2 + ' ' + M + ' ' + c2, '2' + Av + Bv), 0, '그 식은 cos ' + CC, '△ABC'],
    [SS + ' = ' + fr(1, 2) + Bv + Cv + ' ' + sA, 1, '두 변의 길이와 그 끼인각의 크기로 구한다', TRs],
    [SS + ' = ' + Bv + Cv + ' ' + sA, 0, fr(1, 2) + ' 이 빠졌다', TRs],
    [SS + ' = ' + fr(1, 2) + Av + Bv + ' ' + sC, 1, '두 변의 길이와 그 끼인각의 크기로 구한다', TRs],
    [SS + ' = ' + fr(1, 2) + Av + Bv + ' ' + sA, 0, Av + ', ' + Bv + ' 의 끼인각은 ' + CC, TRs],
    [Av + ' : ' + Bv + ' : ' + Cv + ' = ' + sA + ' : ' + sB + ' : ' + sC, 1, '사인법칙', '△ABC'],
    [Av + ' = 2' + RR + ' ' + sA, 1, fr(Av, sA) + ' = 2' + RR, TRr],
    [Av + ' = 2' + RR + ' cos ' + AA, 0, fr(Av, sA) + ' = 2' + RR + ' 이므로 ' + Av + ' = 2' + RR + ' ' + sA, TRr]
  ]));
  kc('A4', 'ox2', 'o', 2, OX([
    ['가장 긴 변과 마주 보는 각의 크기가 가장 크다', 1, '변의 길이의 비가 사인의 비', '△ABC'],
    [a2 + ' = ' + b2 + ' + ' + c2, 1, 'cos 90° = 0', TRI + AA + ' = 90°'],
    [a2 + GT + b2 + ' + ' + c2, 1, 'cos ' + AA + LT + '0 이므로 ' + M + '2' + Bv + Cv + ' cos ' + AA + GT + '0', TRI + AA + ' 는 둔각'],
    [a2 + GT + b2 + ' + ' + c2, 0, 'cos ' + AA + GT + '0 이므로 ' + a2 + LT + b2 + ' + ' + c2, TRI + AA + ' 는 예각'],
    ['코사인법칙으로 각의 크기를 구할 수 있다', 1, 'cos ' + AA + ' = ' + fr(b2 + ' + ' + c2 + ' ' + M + ' ' + a2, '2' + Bv + Cv), TRI + '세 변의 길이를 안다'],
    ['코사인법칙으로 나머지 한 변의 길이를 구할 수 있다', 1, a2 + ' = ' + b2 + ' + ' + c2 + ' ' + M + ' 2' + Bv + Cv + ' cos ' + AA, TRI + '두 변의 길이와 그 끼인각의 크기를 안다'],
    ['외접원의 반지름의 길이를 구할 수 있다', 1, fr(Av, sA) + ' = 2' + RR, TRI + '한 변의 길이와 그 대각의 크기를 안다'],
    [sA + ' = ' + sB, 1, '변의 길이의 비가 사인의 비', TRI + Av + ' = ' + Bv],
    [Av + GT + Bv, 1, '큰 각과 마주 보는 변이 더 길다', TRI + AA + GT + BB],
    [Av + ' = ' + RR, 1, Av + ' = 2' + RR + ' sin 30° = ' + RR, TRI + AA + ' = 30°, 외접원의 반지름의 길이 ' + RR],
    [Av + ' = 2' + RR, 1, Av + ' = 2' + RR + ' sin 90° = 2' + RR, TRI + AA + ' = 90°, 외접원의 반지름의 길이 ' + RR],
    ['넓이는 3', 1, fr(1, 2) + ' × 3 × 4 × sin 30° = 3', TRI + Bv + ' = 3, ' + Cv + ' = 4, ' + AA + ' = 30°'],
    ['넓이는 6', 0, fr(1, 2) + ' × 3 × 4 × sin 30° = 3', TRI + Bv + ' = 3, ' + Cv + ' = 4, ' + AA + ' = 30°'],
    [sA + GT + sB, 0, '긴 변과 마주 보는 각의 사인이 크다: ' + sA + LT + sB, TRI + Av + ' = 3, ' + Bv + ' = 5'],
    [a2 + LT + b2 + ' + ' + c2, 0, 'cos ' + AA + LT + '0 이므로 ' + a2 + GT + b2 + ' + ' + c2, TRI + AA + ' 는 둔각'],
    [Av + ' = 2' + RR, 0, Av + ' = 2' + RR + ' sin 30° = ' + RR, TRI + AA + ' = 30°, 외접원의 반지름의 길이 ' + RR],
    ['가장 짧은 변과 마주 보는 각의 크기가 가장 크다', 0, '가장 긴 변과 마주 보는 각의 크기가 가장 크다', '세 변의 길이가 서로 다른 △ABC'],
    [Av + LT + Bv, 0, '큰 각과 마주 보는 변이 더 길다: ' + Av + GT + Bv, TRI + AA + GT + BB]
  ]));

  // ── A5 등차수열과 등비수열 ──
  var AN = sb(Av, nv), SN = sb(SS, nv), an1 = sb(Av, nv + ' + 1'), an2 = sb(Av, nv + ' + 2'), sn1 = sb(SS, nv + ' ' + M + ' 1');
  function Sn(i) { return sb(SS, i); }
  function terms(s) { return s.map(sg).join(', '); }
  kc('A5', 'nx', 'v', 1, function () { var a = ri(-6, 9), d = nz(-5, 6); return bq(terms([a, a + d, a + 2 * d]) + ', ?', a + 3 * d, '공차 ' + sg(d) + jo(d, '을', '를') + ' 더해 간다', '등차수열'); });
  kc('A5', 'gnx', 'v', 1, function () {
    var o = pick([[1, 2], [3, 2], [2, 3], [1, 3], [5, 2], [1, -2], [2, -2], [1, 4], [-1, 3], [2, 5], [1, 10]]), a = o[0], r = o[1];
    if (R() < .25) { a = pick([16, 24, 32, 40, 8]); return bq([a, a / 2, a / 4].join(', ') + ', ?', a / 8, '공비 ' + fr(1, 2) + ' 을 곱해 간다', '등비수열'); }
    return bq(terms([a, a * r, a * r * r]) + ', ?', a * r * r * r, '공비 ' + sg(r) + jo(r, '을', '를') + ' 곱해 간다', '등비수열');
  });
  kc('A5', 'cd0', 'v', 1, function () {
    var a = ri(-6, 9), d = nz(-5, 6), o;
    if (R() < .5) return vq('공차', d, '이웃한 두 항의 차: ' + sg(a + d) + ' ' + M + ' ' + pn(a), '등차수열 ' + terms([a, a + d, a + 2 * d]) + ', …');
    o = pick([[1, 2], [3, 2], [2, 3], [1, 3], [5, 2], [1, -2], [2, -3], [1, 4], [-2, 3], [3, -2]]);
    return vq('공비', o[1], '이웃한 두 항의 비: ' + sg(o[0] * o[1]) + ' ÷ ' + pn(o[0]), '등비수열 ' + terms([o[0], o[0] * o[1], o[0] * o[1] * o[1]]) + ', …');
  });
  kc('A5', 'gen', 'v', 1, function () {
    var p = nz(-4, 5), q = ri(-5, 6), t = ri(0, 2), r = pick([2, 3, 5]), a = ri(1, 4);
    if (t === 0) return vq('공차', p, nv + ' 의 계수가 공차', AN + ' = ' + poly([q, p], nv));
    if (t === 1) return vq(an(1), p + q, nv + ' = 1 을 대입', AN + ' = ' + poly([q, p], nv));
    return vq('공비', r, nv + ' 이 1 커질 때마다 ' + r + '배', AN + ' = ' + (a === 1 ? '' : a + '·') + pwm(r, nv));
  });
  kc('A5', 'an', 'v', 2, function () { var a = ri(-5, 9), d = nz(-4, 5), n = ri(3, 6); return vq(an(n), a + (n - 1) * d, AN + ' = ' + an(1) + ' + (' + nv + ' ' + M + ' 1)' + dv, '등차수열: ' + an(1) + ' = ' + sg(a) + ', 공차 ' + sg(d)); });
  kc('A5', 'gn', 'v', 2, function () { var o = pick([[1, 2, 5], [3, 2, 4], [2, 3, 3], [1, -2, 4], [5, 2, 3], [1, 3, 4], [2, -2, 3], [-1, 2, 4], [4, 3, 3], [1, 2, 6], [2, 2, 5], [1, -3, 3], [3, 2, 3]]); return vq(an(o[2]), o[0] * Math.pow(o[1], o[2] - 1), AN + ' = ' + an(1) + rv + sup(nv + ' ' + M + ' 1'), '등비수열: ' + an(1) + ' = ' + sg(o[0]) + ', 공비 ' + sg(o[1])); });
  kc('A5', 'd', 'v', 2, function () { var d = nz(-4, 5), i = ri(1, 4), a = ri(-6, 8); return vq('공차', d, '두 칸 차이: ' + sg(a + 2 * d) + ' ' + M + ' ' + pn(a) + ' = 2' + dv, '등차수열: ' + an(i) + ' = ' + sg(a) + ', ' + an(i + 2) + ' = ' + sg(a + 2 * d)); });
  kc('A5', 'r', 'v', 2, function () { var r = pick([2, 3, 2, 4]), i = ri(1, 3), m = pick([1, 2, 3, 5]); return vq('공비', r, fr(an(i + 2), an(i)) + ' = ' + rv + sup(2) + ' = ' + r * r, '등비수열: ' + an(i) + ' = ' + m + ', ' + an(i + 2) + ' = ' + m * r * r + ', 공비는 양수'); });
  kc('A5', 'mid', 'v', 1, function () { var a = ri(-6, 8), d = nz(-5, 6); return vq(X, a + d, '등차중항: ' + X + ' = ' + fr(sg(a) + ' + ' + pn(a + 2 * d), 2), '등차수열 ' + sg(a) + ', ' + X + ', ' + sg(a + 2 * d)); });
  kc('A5', 'gmid', 'v', 2, function () { var o = pick([[2, 18, 6], [1, 9, 3], [2, 8, 4], [3, 12, 6], [4, 9, 6], [1, 16, 4], [3, 27, 9], [2, 32, 8], [5, 20, 10], [1, 4, 2], [1, 25, 5], [4, 16, 8]]); return vq(X, o[2], '등비중항: ' + X + sup(2) + ' = ' + o[0] + ' × ' + o[1], '등비수열 ' + o[0] + ', ' + X + ', ' + o[1] + ' (' + X + GT + '0)'); });
  kc('A5', 'gsum', 'v', 2, function () { var n = ri(4, 10); return bq(dotted(['1', '2'].concat(upto(2, n - 1, function (i) { return pwm(2, i); })), ' + ', 3) + ' = ' + pwm(2, '?') + ' ' + M + ' 1', n, '항이 ' + n + '개: ' + fr(pwm(2, n) + ' ' + M + ' 1', '2 ' + M + ' 1')); });
  kc('A5', 'sum', 'v', 2, function () { var n = pick([4, 6, 8, 10, 20]), s = ri(2, 12); return vq(Sn(n), n / 2 * s, SN + ' = ' + fr(nv + '(' + an(1) + ' + ' + AN + ')', 2) + ' 이므로 ' + n / 2 + ' × ' + s, '등차수열: ' + an(1) + ' + ' + an(n) + ' = ' + s); });
  kc('A5', 'sodd', 'v', 2, function () { var n = ri(3, 5), t = [], i; for (i = 0; i < n; i++) t.push(2 * i + 1); return vq(t.join(' + '), n * n, '1 부터 홀수 ' + n + '개의 합은 ' + pwm(n, 2)); });
  kc('A5', 's1', 'v', 1, function () { var p = ri(1, 3), q = ri(-3, 5); return vq(an(1), p + q, an(1) + ' = ' + Sn(1), SN + ' = ' + poly([0, q, p], nv)); });
  kc('A5', 'sa', 'v', 2, function () { var n = ri(3, 9), s = ri(5, 30), a = nz(-6, 9); return vq(an(n), a, AN + ' = ' + SN + ' ' + M + ' ' + sn1, Sn(n) + ' = ' + sg(s + a) + ', ' + Sn(n - 1) + ' = ' + s); });
  kc('A5', 'cd', 'c', 1, function () { var d = nz(-4, 4), i = ri(2, 5), j; do { j = ri(2, 8); } while (j === i); return { c: '등차수열, 공차 ' + sg(d), l: an(i), r: an(j), rel: (j - i) * d > 0 ? '<' : '>', p: { d: d, i: i, j: j }, why: '공차가 ' + (d > 0 ? '양수이면 항이 점점 커진다' : '음수이면 항이 점점 작아진다') }; });
  kc('A5', 'cr', 'c', 2, function () {
    var a = pick([1, 2, -1, -2, 8, -8]), r = pick([Q(2), Q(-2), Q(1, 2), Q(3)]), i = ri(2, 4), f = function (n) { return qmul(Q(a), qpow(r, n - 1)); }, x = f(i), y = f(i + 1);
    return cmp(E(an(i), x.n / x.d), E(an(i + 1), y.n / y.d), an(i) + ' = ' + fq(x) + ', ' + an(i + 1) + ' = ' + fq(y), '등비수열: ' + an(1) + ' = ' + sg(a) + ', 공비 ' + fq(r));
  });
  kc('A5', 'cs', 'c', 2, function () { var n = ri(3, 8), a = ri(-5, 5); return { c: an(n + 1) + ' = ' + sg(a), l: Sn(n), r: Sn(n + 1), rel: a > 0 ? '<' : a < 0 ? '>' : '=', p: { a: a }, why: Sn(n + 1) + ' = ' + Sn(n) + ' + ' + an(n + 1) }; });
  var SEQC = nv + ' = 1, 2, 3, … 일 때 항의 값';
  kc('A5', 'sh1', 's', 1, function () { var d = nz(-4, 4), a = ri(-8, 8); return { c: SEQC, q: AN + ' = ' + poly([a, d], nv), pat: d > 0 ? 'U' : 'D', f: function (k) { return d * k + a; }, dom: [1, 9], int: 1, why: '공차 ' + sg(d) + ' 인 등차수열' }; });
  kc('A5', 'sh', 's', 2, function () {
    var t = ri(1, 4);
    if (t === 1) return { c: SEQC, q: AN + ' = 3·' + pwm(2, nv), pat: 'U', f: function (k) { return 3 * Math.pow(2, k); }, dom: [1, 7], int: 1, why: '양수에 2 를 곱해 가면 커진다' };
    if (t === 2) return { c: SEQC, q: AN + ' = 16·' + par(fr(1, 2)) + sup(nv), pat: 'D', f: function (k) { return 16 * Math.pow(.5, k); }, dom: [1, 7], int: 1, why: '양수에 ' + fr(1, 2) + ' 을 곱해 가면 작아진다' };
    if (t === 3) return { c: SEQC, q: AN + ' = ' + M + '2·' + pwm(3, nv), pat: 'D', f: function (k) { return -2 * Math.pow(3, k); }, dom: [1, 6], int: 1, why: '음수에 3 을 곱해 가면 더 작아진다' };
    return { c: SEQC, q: AN + ' = ' + M + '8·' + par(fr(1, 2)) + sup(nv), pat: 'U', f: function (k) { return -8 * Math.pow(.5, k); }, dom: [1, 7], int: 1, why: '음수에 ' + fr(1, 2) + ' 을 곱해 가면 0 에 가까워지며 커진다' };
  });
  kc('A5', 'sh2', 's', 3, function () {
    var p = ri(3, 5), up = R() < .5;
    return { c: nv + ' = 1, 2, 3, … 일 때 ' + SN + ' 의 값', q: SN + ' = ' + poly([0, up ? 2 * p : -2 * p, up ? -1 : 1], nv), pat: up ? 'UD' : 'DU', f: function (k) { return up ? -k * k + 2 * p * k : k * k - 2 * p * k; }, dom: [1, 2 * p + 1], int: 1, why: nv + ' = ' + p + ' 에서 ' + (up ? '가장 크다' : '가장 작다') };
  });
  var ABC = Av + ', ' + Bv + ', ' + Cv;
  kc('A5', 'ox1', 'o', 1, OX([
    ['이웃한 두 항의 차가 일정하다', 1, '그 일정한 차가 공차', '등차수열'],
    ['이웃한 두 항의 비가 일정하다', 1, '그 일정한 비가 공비', '등비수열'],
    ['이웃한 두 항의 비가 일정하다', 0, '등차수열은 차가 일정하다', '공차가 0 이 아닌 등차수열'],
    [AN + ' = ' + an(1) + ' + (' + nv + ' ' + M + ' 1)' + dv, 1, '첫째항에 공차를 ' + nv + ' ' + M + ' 1 번 더한다', '등차수열의 일반항'],
    [AN + ' = ' + an(1) + ' + ' + nv + dv, 0, '공차는 ' + nv + ' ' + M + ' 1 번 더한다', '등차수열의 일반항'],
    [AN + ' = ' + an(1) + rv + sup(nv + ' ' + M + ' 1'), 1, '첫째항에 공비를 ' + nv + ' ' + M + ' 1 번 곱한다', '등비수열의 일반항'],
    [AN + ' = ' + an(1) + rv + sup(nv), 0, '공비는 ' + nv + ' ' + M + ' 1 번 곱한다', '등비수열의 일반항'],
    ['2' + Bv + ' = ' + Av + ' + ' + Cv, 1, '등차중항', ABC + ' 가 이 순서대로 등차수열'],
    [b2 + ' = ' + Av + Cv, 1, '등비중항', ABC + ' 가 이 순서대로 등비수열'],
    ['2' + Bv + ' = ' + Av + ' + ' + Cv, 0, '등비중항: ' + b2 + ' = ' + Av + Cv, ABC + ' 가 이 순서대로 등비수열 (공비는 1 이 아님)'],
    [b2 + ' = ' + Av + Cv, 0, '등차중항: 2' + Bv + ' = ' + Av + ' + ' + Cv, ABC + ' 가 이 순서대로 등차수열 (공차는 0 이 아님)'],
    [SN + ' = ' + fr(nv + '(' + an(1) + ' + ' + AN + ')', 2), 1, '첫째항과 제' + nv + '항의 평균에 항의 개수를 곱한다', '등차수열의 합'],
    [SN + ' = ' + nv + '(' + an(1) + ' + ' + AN + ')', 0, '2 로 나눠야 한다', '등차수열의 합'],
    [SN + ' = ' + fr(an(1) + '(' + rv + sup(nv) + ' ' + M + ' 1)', rv + ' ' + M + ' 1'), 1, '등비수열의 합 공식', '등비수열의 합 (' + rv + ' ≠ 1)'],
    [AN + ' = ' + SN + ' ' + M + ' ' + sn1, 1, '앞의 ' + nv + ' ' + M + ' 1 개의 합을 빼면 ' + '제' + nv + '항만 남는다', nv + ' ≥ 2'],
    [an(1) + ' = ' + Sn(1), 1, '첫째항부터 첫째항까지의 합은 첫째항'],
    [AN + ' = ' + sb(SS, nv + ' + 1') + ' ' + M + ' ' + SN, 0, '그 차는 ' + an1],
    [SN + ' = ' + nv + an(1), 1, '같은 수를 ' + nv + '번 더한다', '공비가 1 인 등비수열의 합']
  ]));
  kc('A5', 'ox2', 'o', 1, function () {
    var t = pick([0, 0, 1, 1, 2, 3, 3, 4]), a = ri(1, 5), d = nz(-3, 4), r = pick([2, 3, -2, -1]), ar = R() < .5, s, isA, isG;
    s = t === 0 ? [a, a + d, a + 2 * d, a + 3 * d] : t === 1 ? [a, a * r, a * r * r, a * r * r * r] : t === 2 ? [1, 4, 9, 16] : t === 3 ? [a, a, a, a] : [1, 2, 4, 7];
    isA = s[1] - s[0] === s[2] - s[1] && s[2] - s[1] === s[3] - s[2]; isG = s[0] !== 0 && s[1] * s[1] === s[0] * s[2] && s[2] * s[2] === s[1] * s[3];
    if (ar) return ox('이 순서대로 등차수열을 이룬다', isA, isA ? '이웃한 항의 차가 모두 ' + sg(s[1] - s[0]) : '이웃한 항의 차가 ' + terms([s[1] - s[0], s[2] - s[1], s[3] - s[2]]) + ': 일정하지 않다', terms(s));
    return ox('이 순서대로 등비수열을 이룬다', isG, isG ? '이웃한 항의 비가 모두 ' + sg(s[1] / s[0]) : '이웃한 항의 비가 일정하지 않다', terms(s));
  });
  kc('A5', 'ox3', 'o', 2, OX([
    ['공차가 2 인 등차수열', 1, nv + ' 의 계수가 공차', AN + ' = 2' + nv + ' + 1'],
    ['공차가 1 인 등차수열', 0, nv + ' 의 계수 2 가 공차', AN + ' = 2' + nv + ' + 1'],
    ['공비가 2 인 등비수열', 1, nv + ' 이 1 커질 때마다 2 배', AN + ' = 3·' + pwm(2, nv)],
    ['공비가 3 인 등비수열', 0, '공비는 2. 앞의 3 은 곱해진 수일 뿐', AN + ' = 3·' + pwm(2, nv)],
    ['등차수열이다', 0, '1, 4, 9, 16, …: 차가 일정하지 않다', AN + ' = ' + pwm(nv, 2)],
    ['수열 {' + AN + '} 은 등차수열', 1, AN + ' = 2' + nv + ' ' + M + ' 1', SN + ' = ' + pwm(nv, 2)],
    ['항이 점점 작아진다', 1, '음수를 더해 간다', '공차가 음수인 등차수열'],
    ['항의 부호가 번갈아 바뀐다', 1, '음수를 곱할 때마다 부호가 바뀐다', '공비가 음수인 등비수열 (첫째항은 0 이 아님)'],
    [an(1) + ' + ' + an(5) + ' = ' + an(2) + ' + ' + an(4), 1, '번호의 합이 같으면 항의 합도 같다', '등차수열'],
    [an(1) + ' + ' + an(5) + ' = 2' + an(3), 1, an(3) + ' 은 ' + an(1) + ', ' + an(5) + ' 의 등차중항', '등차수열'],
    [an(1) + an(5) + ' = ' + pwm(an(3), 2), 1, an(3) + ' 은 ' + an(1) + ', ' + an(5) + ' 의 등비중항', '등비수열'],
    [an(1) + ' + ' + an(5) + ' = 2' + an(3), 0, '등비수열에서는 ' + an(1) + an(5) + ' = ' + pwm(an(3), 2), '양수로 된 등비수열 (공비는 1 이 아님)'],
    [an(2) + ' ' + M + ' ' + an(1) + ' = ' + an(5) + ' ' + M + ' ' + an(4), 1, '이웃한 항의 차는 늘 공차', '등차수열'],
    [an(10) + ' ' + M + ' ' + an(7) + ' = 3' + dv, 1, '공차를 3번 더한 만큼 차이가 난다', '공차가 ' + dv + ' 인 등차수열'],
    ['항이 점점 커진다', 0, '음수를 더해 가므로 점점 작아진다', '공차가 음수인 등차수열'],
    [an(10) + ' ' + M + ' ' + an(7) + ' = 2' + dv, 0, '공차를 3번 더한 만큼 차이가 난다: 3' + dv, '공차가 ' + dv + ' 인 등차수열 (' + dv + ' ≠ 0)'],
    [an(1) + ' + ' + an(5) + ' = ' + an(2) + ' + ' + an(3), 0, '번호의 합이 6 과 5 로 다르다', '공차가 0 이 아닌 등차수열']
  ]));

  // ── A6 수열의 합 ──
  var ak = sb(Av, Kv), bk = sb(Bv, Kv), ak1 = sb(Av, Kv + ' + 1');
  function SG(lo, hi, body) { return sig(Kv + ' = ' + lo, hi, body); }
  function Sg(body) { return SG(1, nv, body); }
  kc('A6', 'sc', 'v', 1, function () { var n = ri(4, 12), c = ri(2, 5); return vq(SG(1, n, String(c)), n * c, c + jo(c, '을', '를') + ' ' + n + '번 더한다'); });
  kc('A6', 'sk', 'v', 1, function () { var n = pick([3, 4, 5, 6, 10, 4, 5]); return vq(SG(1, n, Kv), n * (n + 1) / 2, fr(n + ' × ' + (n + 1), 2)); });
  kc('A6', 'ex', 'v', 2, function () {   // 항이 셋을 넘지 않고 합이 20 안쪽인 것만
    var o = pick([[3, '2' + Kv, 12, '2 + 4 + 6'], [3, pwm(Kv, 2), 14, '1 + 4 + 9'], [2, pwm(Kv, 2), 5, '1 + 4'], [3, par(Kv + ' + 1'), 9, '2 + 3 + 4'], [3, pwm(2, Kv), 14, '2 + 4 + 8'], [2, pwm(Kv, 3), 9, '1 + 8'], [2, pwm(3, Kv), 12, '3 + 9'], [3, par('2' + Kv + ' ' + M + ' 1'), 9, '1 + 3 + 5'], [3, '3' + Kv, 18, '3 + 6 + 9'], [2, par(pwm(Kv, 2) + ' + 1'), 7, '2 + 5'], [3, par(Kv + ' ' + M + ' 1'), 3, '0 + 1 + 2']]);
    return vq(SG(1, o[0], o[1]), o[2], o[3]);
  });
  kc('A6', 'cnt', 'v', 1, function () { var lo = ri(1, 5), hi = lo + ri(3, 9); return vq('더하는 항의 개수', hi - lo + 1, hi + ' ' + M + ' ' + lo + ' + 1', SG(lo, hi, ak)); });
  kc('A6', 'term', 'v', 1, function () { var n = ri(3, 6), p = ri(2, 4), q = nz(-3, 4), last = R() < .6; return vq(last ? '마지막에 더하는 항' : '처음에 더하는 항', p * (last ? n : 1) + q, Kv + ' = ' + (last ? n : 1) + jo(last ? n : 1, ' 을', ' 를') + ' 대입', SG(1, n, par(poly([q, p], Kv)))); });
  kc('A6', 'fm', 'v', 1, function () {
    var np = nv + '(' + nv + ' + 1)', t = ri(0, 2);
    if (t === 0) return bq(Sg(Kv) + ' = ' + fr(np, '?'), 2, '1 부터 ' + nv + ' 까지의 합');
    if (t === 1) return bq(Sg(pwm(Kv, 2)) + ' = ' + fr(np + '(2' + nv + ' + 1)', '?'), 6, '제곱의 합 공식');
    return bq(Sg(pwm(Kv, 3)) + ' = ' + par(fr(np, '?')) + sup(2), 2, '세제곱의 합은 합의 제곱');
  });
  kc('A6', 'pr1', 'v', 1, function () { var n = pick([5, 10, 20]), A = ri(2, 9), p = ri(2, 5); return vq(SG(1, n, p + ak), p * A, '곱해진 상수는 Σ 밖으로: ' + p + ' × ' + A, SG(1, n, ak) + ' = ' + A); });
  kc('A6', 'add', 'v', 1, function () { var n = pick([5, 10]), A = ri(2, 9), B = ri(1, 8), sub = R() < .4; return vq(SG(1, n, par(ak + (sub ? ' ' + M + ' ' : ' + ') + bk)), sub ? A - B : A + B, sub ? '차의 Σ 는 Σ 의 차' : '합의 Σ 는 Σ 의 합', SG(1, n, ak) + ' = ' + A + ', ' + SG(1, n, bk) + ' = ' + B); });
  kc('A6', 'pr2', 'v', 2, function () { var n = pick([5, 10]), A = ri(2, 9), c = nz(-2, 3); return vq(SG(1, n, par(ak + pm(c))), A + c * n, A + ' ' + (c < 0 ? M : '+') + ' ' + Math.abs(c) + ' × ' + n, SG(1, n, ak) + ' = ' + A); });
  kc('A6', 'rng', 'v', 2, function () { var m = ri(2, 5), n = m + ri(3, 6), A = ri(10, 30), B = ri(2, 9); return vq(SG(m + 1, n, ak), A - B, '전체에서 앞부분을 뺀다', SG(1, n, ak) + ' = ' + A + ', ' + SG(1, m, ak) + ' = ' + B); });
  kc('A6', 'tel', 'v', 2, function () { var n = ri(4, 9), a1 = ri(-3, 5), b1 = a1 + nz(-6, 9); return vq(SG(1, n, par(ak1 + ' ' + M + ' ' + ak)), b1 - a1, '가운데 항이 모두 지워지고 ' + an(n + 1) + ' ' + M + ' ' + an(1) + ' 만 남는다', an(1) + ' = ' + sg(a1) + ', ' + an(n + 1) + ' = ' + sg(b1)); });
  kc('A6', 'tel2', 'v', 3, function () { var n = ri(3, 9); return bq(SG(1, n, fr(1, Kv + '(' + Kv + ' + 1)')) + ' = ' + fr('?', n + 1), n, fr(1, Kv) + ' ' + M + ' ' + fr(1, Kv + ' + 1') + ' 로 쪼개면 1 ' + M + ' ' + fr(1, n + 1)); });
  kc('A6', 'shift', 'v', 2, function () { var lo = ri(2, 5), hi = lo + ri(1, 2), t = [], i; for (i = lo; i <= hi; i++) t.push(i); return vq(SG(lo, hi, Kv), (lo + hi) * (hi - lo + 1) / 2, t.join(' + ')); });
  kc('A6', 'c2k', 'c', 1, function () {
    var n = ri(3, 8), c = ri(2, 4), t = ri(0, 2), s = n * (n + 1) / 2;
    if (t === 0) return cmp(E(SG(1, n, c + Kv), c * s), E(c + SG(1, n, Kv), c * s), '곱해진 상수는 Σ 밖으로 나온다');
    if (t === 1) return cmp(E(SG(1, n, String(c)), c * n), E(String(c), c), c + jo(c, '을', '를') + ' ' + n + '번 더한 값은 ' + c * n);
    return cmp(E(SG(1, n, Kv), s), E(SG(1, n + 1, Kv), s + n + 1), '오른쪽이 ' + (n + 1) + ' 만큼 더 크다');
  });
  kc('A6', 'cc1', 'c', 2, function () { var n = ri(3, 8), c = nz(-3, 3), s = n * (n + 1) / 2; return cmp(E(SG(1, n, par(Kv + pm(c))), s + c * n), E(sg(c) + ' + ' + SG(1, n, Kv), s + c), '괄호 안의 ' + sg(c) + jo(c, '은', '는') + ' ' + n + '번 더해진다'); });
  kc('A6', 'csq', 'c', 3, function () { var n = ri(3, 5), cube = R() < .5, s = n * (n + 1) / 2, x = cube ? s * s : n * (n + 1) * (2 * n + 1) / 6; return cmp(E(SG(1, n, Kv + sup(cube ? 3 : 2)), x), E(par(SG(1, n, Kv)) + sup(2), s * s), cube ? '세제곱의 합은 합의 제곱과 같다' : '제곱의 합은 ' + x + ', 합의 제곱은 ' + s * s); });
  kc('A6', 'cidx', 'c', 2, function () {
    var n = ri(4, 8), t = pick([0, 1, 2, 3, 3, 4, 4, 5, 5]), s = n * (n + 1) / 2, iv = v('i');
    if (t === 0) return cmp(E(SG(1, n, ak), 1), E(sig(iv + ' = 1', n, sb(Av, iv)), 1), '문자만 다를 뿐 같은 합');
    if (t === 1) return cmp(E(SG(1, n, Kv), s), E(SG(0, n, Kv), s), '0 을 더해도 그대로');
    if (t === 2) return cmp(E(SG(1, n, Kv), s), E(SG(2, n + 1, par(Kv + ' ' + M + ' 1')), s), '둘 다 ' + dotted(upto(1, n), ' + ', 2));
    if (t === 3) return cmp(E(SG(1, n, Kv), s), E(SG(2, n, Kv), s - 1), '왼쪽이 1 만큼 더 크다');
    if (t === 4) return cmp(E(SG(1, n, Kv), s), E(SG(1, n + 1, Kv), s + n + 1), '오른쪽이 ' + (n + 1) + ' 만큼 더 크다');
    return R() < .5 ? cmp(E(SG(2, n, Kv), s - 1), E(SG(1, n, Kv), s), '오른쪽이 1 만큼 더 크다') : cmp(E(SG(1, n, Kv), s), E(SG(1, n - 1, Kv), s - n), '왼쪽이 ' + n + ' 만큼 더 크다');
  });
  var CC0 = Cv + ' 는 0 이 아닌 상수', nn1 = nv + '(' + nv + ' + 1)';
  kc('A6', 'ox1', 'o', 1, OX([
    [Sg(par(ak + ' + ' + bk)) + ' = ' + Sg(ak) + ' + ' + Sg(bk), 1, '합의 Σ 는 Σ 의 합'],
    [Sg(ak + bk) + ' = ' + Sg(ak) + ' × ' + Sg(bk), 0, '곱의 Σ 는 쪼갤 수 없다'],
    [Sg(Cv + ak) + ' = ' + Cv + Sg(ak), 1, '곱해진 상수는 Σ 밖으로 나온다', CC0],
    [Sg(Cv) + ' = ' + Cv, 0, Cv + ' 를 ' + nv + '번 더한다: ' + Cv + nv, CC0 + ', ' + nv + ' ≥ 2'],
    [Sg(Cv) + ' = ' + Cv + nv, 1, Cv + ' 를 ' + nv + '번 더한다', CC0],
    [Sg(pwm(ak, 2)) + ' = ' + par(Sg(ak)) + sup(2), 0, '제곱의 합과 합의 제곱은 다르다'],
    [Sg(Kv) + ' = ' + fr(nn1, 2), 1, '1 부터 ' + nv + ' 까지의 합'],
    [Sg(Kv) + ' = ' + fr(nv + '(' + nv + ' ' + M + ' 1)', 2), 0, '옳은 식은 ' + fr(nn1, 2)],
    [Sg(pwm(Kv, 2)) + ' = ' + fr(nn1 + '(2' + nv + ' + 1)', 6), 1, '제곱의 합 공식'],
    [Sg(pwm(Kv, 3)) + ' = ' + par(Sg(Kv)) + sup(2), 1, '세제곱의 합은 합의 제곱'],
    [Sg(pwm(Kv, 2)) + ' = ' + par(Sg(Kv)) + sup(2), 0, '합의 제곱과 같은 것은 세제곱의 합', nv + ' ≥ 2'],
    [Sg(par(ak + ' ' + M + ' ' + bk)) + ' = ' + Sg(ak) + ' ' + M + ' ' + Sg(bk), 1, '차의 Σ 는 Σ 의 차'],
    [Sg(par(ak + ' + ' + Cv)) + ' = ' + Sg(ak) + ' + ' + Cv, 0, Cv + ' 는 ' + nv + '번 더해진다: ' + Cv + nv, CC0 + ', ' + nv + ' ≥ 2']
  ]));
  kc('A6', 'ox2', 'o', 2, function () {
    var t = ri(0, 3), n = ri(3, 6), c = ri(2, 4), ok = R() < .5, s = n * (n + 1) / 2;
    if (t === 0) return ox(SG(1, n, Kv) + ' = ' + (ok ? s : pick([n * n, s + n, s - 1])), ok, dotted(upto(1, n), ' + ', 2) + ' = ' + s);
    if (t === 1) return ox(SG(1, n, String(c)) + ' = ' + (ok ? c * n : pick([c, c + n])), ok, c + jo(c, '을', '를') + ' ' + n + '번 더한다: ' + c * n);
    if (t === 2) return ox(SG(1, 3, pwm(Kv, 2)) + ' = ' + (ok ? 14 : pick([36, 9, 12])), ok, '1 + 4 + 9 = 14');
    return ox(SG(2, n, Kv) + ' = ' + (ok ? s - 1 : s), ok, '2 부터 더한다: ' + s + ' ' + M + ' 1');
  });
  kc('A6', 'ox3', 'o', 2, OX([
    [fr(1, Kv + '(' + Kv + ' + 1)') + ' = ' + fr(1, Kv) + ' ' + M + ' ' + fr(1, Kv + ' + 1'), 1, '통분해 보면 분자가 1'],
    [fr(1, Kv + '(' + Kv + ' + 1)') + ' = ' + fr(1, Kv) + ' + ' + fr(1, Kv + ' + 1'), 0, '차로 쪼갠다: ' + fr(1, Kv) + ' ' + M + ' ' + fr(1, Kv + ' + 1')],
    [fr(1, Kv + '(' + Kv + ' + 2)') + ' = ' + fr(1, 2) + par(fr(1, Kv) + ' ' + M + ' ' + fr(1, Kv + ' + 2')), 1, '통분하면 분자가 2 이므로 ' + fr(1, 2) + ' 을 곱한다'],
    [fr(1, Kv + '(' + Kv + ' + 2)') + ' = ' + fr(1, Kv) + ' ' + M + ' ' + fr(1, Kv + ' + 2'), 0, '통분하면 분자가 2: ' + fr(1, 2) + ' 을 곱해야 한다'],
    [Sg(par(ak1 + ' ' + M + ' ' + ak)) + ' = ' + an1 + ' ' + M + ' ' + an(1), 1, '가운데 항이 모두 지워진다'],
    [Sg(par(ak1 + ' ' + M + ' ' + ak)) + ' = ' + AN + ' ' + M + ' ' + an(1), 0, '마지막에 남는 것은 ' + an1],
    [fr(1, rt(Kv + ' + 1') + ' + ' + rt(Kv)) + ' = ' + rt(Kv + ' + 1') + ' ' + M + ' ' + rt(Kv), 1, '분모를 유리화한다'],
    [Sg(ak) + ' ' + M + ' ' + SG(1, nv + ' ' + M + ' 1', ak) + ' = ' + AN, 1, '마지막 항만 남는다', nv + ' ≥ 2'],
    [fr(1, rt(Kv + ' + 1') + ' + ' + rt(Kv)) + ' = ' + rt(Kv + ' + 1') + ' + ' + rt(Kv), 0, '분모를 유리화하면 ' + rt(Kv + ' + 1') + ' ' + M + ' ' + rt(Kv)],
    [fr(1, Kv + '(' + Kv + ' + 1)') + ' = ' + fr(1, Kv + ' + 1') + ' ' + M + ' ' + fr(1, Kv), 0, '순서가 거꾸로다: ' + fr(1, Kv) + ' ' + M + ' ' + fr(1, Kv + ' + 1')],
    [Sg(ak) + ' ' + M + ' ' + SG(1, nv + ' ' + M + ' 1', ak) + ' = ' + an(nv + ' ' + M + ' 1'), 0, '마지막 항 ' + AN + ' 만 남는다', nv + ' ≥ 2']
  ]));

  // ── A7 수학적 귀납법 ──
  function REC(a1, rule) { return an(1) + ' = ' + sg(a1) + ', ' + an1 + ' = ' + rule; }
  var MI = '수학적 귀납법';
  kc('A7', 'nx', 'v', 1, function () { var a = nz(-4, 7), d = nz(-4, 5), r = pick([2, 3, -2]); return R() < .5 ? vq(an(2), a + d, an(2) + ' = ' + an(1) + pm(d), REC(a, AN + pm(d))) : vq(an(2), a * r, an(2) + ' = ' + sg(r) + ' × ' + pn(a), REC(a, sg(r) + AN)); });
  kc('A7', 'rd', 'v', 1, function () {
    var d = nz(-5, 6), r = pick([2, 3, 4, -2, 5]), t = ri(0, 2);
    if (t === 0) return vq('공차', d, '더해 가는 수가 공차', an1 + ' = ' + AN + pm(d));
    if (t === 1) return vq('공비', r, '곱해 가는 수가 공비', an1 + ' = ' + sg(r) + AN);
    return vq('공차', d, '이웃한 항의 차가 공차', an1 + ' ' + M + ' ' + AN + ' = ' + sg(d));
  });
  kc('A7', 'step', 'v', 1, function () { var p = pick([2, 3]), q = nz(-3, 3), x = ri(1, 4), k = ri(2, 5); return vq(an(k + 1), p * x + q, p + ' × ' + x + pm(q), an1 + ' = ' + p + AN + pm(q) + ', ' + an(k) + ' = ' + x); });
  kc('A7', 'ind', 'v', 1, function () {
    var m = ri(2, 5);
    if (R() < .5) return bq('먼저 ' + nv + ' = ? 일 때 성립함을 보인다', m, '성립해야 하는 가장 작은 자연수부터 보인다', MI + ': ' + nv + ' ≥ ' + m + ' 인 모든 자연수 ' + nv + ' 에 대하여 성립함을 증명');
    return bq(nv + ' = ' + Kv + ' + <i>?</i> 일 때도 성립함을 보인다', 1, '바로 다음 자연수일 때도 성립함을 보인다', MI + ': ' + nv + ' = ' + Kv + ' 일 때 성립한다고 가정');
  });
  kc('A7', 'rec', 'v', 2, function () { var a = ri(-4, 6), d = nz(-3, 4), n = ri(3, 5); return vq(an(n), a + (n - 1) * d, '공차 ' + sg(d) + ' 인 등차수열', REC(a, AN + pm(d))); });
  kc('A7', 'recg', 'v', 2, function () { var a = pick([1, 2, 3, -1]), r = pick([2, 3, -2]), n = ri(3, r === 2 ? 5 : 4); return vq(an(n), a * Math.pow(r, n - 1), '공비 ' + sg(r) + ' 인 등비수열', REC(a, sg(r) + AN)); });
  kc('A7', 'per', 'v', 2, function () {
    var t = R() < .5, a = pick([2, 3, 5, -2, 4]), c = ri(1, 6), n = pick([9, 10, 20, 21, 50, 99, 100]), b; if (c === 2 * a) c++; b = t ? c - a : -a;
    return vq(an(n), n % 2 ? a : b, '두 값이 번갈아 나온다: ' + terms([a, b, a, b]) + ', …', REC(a, t ? c + ' ' + M + ' ' + AN : M + AN));
  });
  kc('A7', 'fib', 'v', 2, function () { var a = ri(1, 3), b = ri(1, 4); return vq(an(4), a + 2 * b, '차례로 ' + [a, b, a + b, a + 2 * b].join(', '), an(1) + ' = ' + a + ', ' + an(2) + ' = ' + b + ', ' + an2 + ' = ' + an1 + ' + ' + AN); });
  kc('A7', 'fix', 'v', 3, function () { var p = pick([2, 3, -2]), x = ri(1, 4), q = x - p * x, n = pick([10, 20, 50, 100]); return vq(an(n), x, an(2) + ' = ' + an(1) + ' 이므로 모든 항이 ' + x, REC(x, sg(p) + AN + pm(q))); });
  kc('A7', 'dn', 'v', 2, function () { var a = ri(1, 4), n = 3, s = [a], i; for (i = 1; i < n; i++) s.push(s[i - 1] + i); return vq(an(n), s[n - 1], '차례로 ' + s.join(', '), REC(a, AN + ' + ' + nv)); });
  kc('A7', 'prv', 'v', 1, function () {
    var d = nz(-4, 5), r = pick([2, 3]), n = ri(2, 4), x = ri(1, 6);
    if (R() < .5) return vq(an(n - 1), x, '거꾸로 간다: ' + sg(x + d) + ' ' + M + ' ' + pn(d), an1 + ' = ' + AN + pm(d) + ', ' + an(n) + ' = ' + sg(x + d));
    return vq(an(n - 1), x, '거꾸로 간다: ' + x * r + ' ÷ ' + r, an1 + ' = ' + r + AN + ', ' + an(n) + ' = ' + x * r);
  });
  kc('A7', 'cinc', 'c', 1, function () { var d = nz(-3, 3), i = ri(3, 7); return { c: an1 + ' = ' + AN + pm(d), l: an(i), r: an(i + 1), rel: d > 0 ? '<' : '>', p: { d: d }, why: '다음 항이 ' + Math.abs(d) + ' 만큼 ' + (d > 0 ? '크다' : '작다') }; });
  kc('A7', 'csgn', 'c', 1, function () { var a = nz(-5, 5), i = ri(2, 7), val = (i % 2 ? 1 : -1) * a; return { c: REC(a, M + AN), l: an(i), r: '0', rel: val > 0 ? '>' : '<', p: { a: a, i: i }, why: '부호가 번갈아 바뀐다: ' + terms([a, -a, a]) + ', …' }; });
  kc('A7', 'chalf', 'c', 2, function () {
    var a = pick([8, -8, 4, -4, 16]), t = R() < .5, i = ri(2, 4), f = function (n) { return a * Math.pow(t ? .5 : 2, n - 1); };
    return cmp(E(an(i), f(i)), E(an(i + 1), f(i + 1)), a > 0 ? (t ? '양수가 반씩 줄어든다' : '양수가 두 배씩 커진다') : (t ? '음수가 반이 되면 0 에 가까워지므로 커진다' : '음수가 두 배가 되면 더 작아진다'), REC(a, (t ? fr(1, 2) : '2') + AN));
  });
  kc('A7', 'ox1', 'o', 1, OX([
    ['등차수열이다', 1, '일정한 수 ' + dv + ' 를 더해 간다', an1 + ' = ' + AN + ' + ' + dv],
    ['등비수열이다', 1, '일정한 수 ' + rv + ' 를 곱해 간다', an1 + ' = ' + rv + AN + ' (' + rv + ' ≠ 0, ' + an(1) + ' ≠ 0)'],
    ['등차수열이다', 0, '더하는 수 ' + nv + ' 이 항마다 달라진다', an1 + ' = ' + AN + ' + ' + nv],
    ['등차수열이다', 1, an1 + ' 이 늘 ' + AN + ' 과 ' + an2 + ' 의 등차중항', '2' + an1 + ' = ' + AN + ' + ' + an2],
    [nv + ' = 1 일 때 성립함을 먼저 보인다', 1, '먼저 가장 작은 자연수부터 보인다', MI],
    [nv + ' = ' + Kv + ' 일 때 성립한다고 가정하고 ' + nv + ' = ' + Kv + ' + 1 일 때도 성립함을 보인다', 1, '바로 다음 자연수일 때도 성립함을 보인다', MI],
    [nv + ' = 1 일 때 성립함만 보이면 충분하다', 0, nv + ' = ' + Kv + ' 일 때 성립한다고 가정하고 ' + nv + ' = ' + Kv + ' + 1 일 때도 보여야 한다', MI],
    [nv + ' = 1 일 때 성립함은 보이지 않아도 된다', 0, nv + ' = 1 일 때 성립함도 보여야 한다', MI],
    ['첫째항과 이웃한 항 사이의 관계식으로 수열을 정할 수 있다', 1, '수열의 귀납적 정의'],
    ['모든 항이 같은 수열이다', 1, '다음 항이 늘 앞의 항과 같다', an1 + ' = ' + AN],
    ['등비수열이다', 0, '곱하지 않고 2 를 더해 간다: 등차수열', an1 + ' = ' + AN + ' + 2'],
    ['등차수열이다', 0, '2 를 곱해 간다: 등비수열', an1 + ' = 2' + AN + ' (' + an(1) + ' ≠ 0)'],
    [nv + ' = 1, 2, 3 일 때 성립하는 명제는 모든 자연수 ' + nv + ' 에 대하여 성립한다', 0, '몇 개를 확인한 것으로는 증명이 되지 않는다']
  ]));
  kc('A7', 'oxv', 'o', 2, function () {
    var t = ri(0, 2), a = ri(1, 4), d = nz(-3, 4), r = pick([2, 3, -2]), q = ri(1, 3), ok = R() < .5, n = t === 0 ? ri(3, 4) : t === 1 ? 3 : 2, s = [a], i;   // 더해 가는 것은 서너째 항, 곱해 가는 것은 셋째 항, 2배 하고 더하는 것은 둘째 항까지만 묻는다
    var f = t === 0 ? function (x) { return x + d; } : t === 1 ? function (x) { return x * r; } : function (x) { return 2 * x + q; };
    for (i = 1; i < 5; i++) s.push(f(s[i - 1]));
    return ox(an(n) + ' = ' + sg(ok ? s[n - 1] : s[n]), ok, '차례로 ' + terms(s.slice(0, n)), REC(a, t === 0 ? AN + pm(d) : t === 1 ? sg(r) + AN : '2' + AN + ' + ' + q));
  });
  kc('A7', 'ox3', 'o', 2, OX([
    [AN + ' = 2' + nv + ' ' + M + ' 1', 1, '첫째항 1, 공차 2 인 등차수열', REC(1, AN + ' + 2')],
    [AN + ' = ' + pwm(2, nv), 0, '첫째항이 1 이므로 ' + AN + ' = ' + pwm(2, nv + ' ' + M + ' 1'), REC(1, '2' + AN)],
    [AN + ' = ' + pwm(2, nv), 1, '첫째항 2, 공비 2 인 등비수열', REC(2, '2' + AN)],
    ['모든 항이 3', 1, '다음 항이 늘 앞의 항과 같다', REC(3, AN)],
    [an(100) + ' = 1', 0, '짝수 번째 항은 ' + M + '1', REC(1, M + AN)],
    [an(99) + ' = 1', 1, '홀수 번째 항은 1', REC(1, M + AN)],
    [an(4) + ' = ' + M + '1', 1, '차례로 5, 3, 1, ' + M + '1', REC(5, AN + ' ' + M + ' 2')],
    [an(2) + ' ' + M + ' ' + an(1) + ' = 2', 1, nv + ' = 1 을 대입', an1 + ' = ' + AN + ' + 2' + nv],
    [an(3) + ' ' + M + ' ' + an(2) + ' = 2', 0, nv + ' = 2 를 대입하면 4', an1 + ' = ' + AN + ' + 2' + nv],
    [an(3) + ' = 7', 1, '차례로 1, 3, 7', REC(1, '2' + AN + ' + 1')],
    [an(3) + ' = 5', 0, '차례로 1, 3, 7', REC(1, '2' + AN + ' + 1')],
    [an(5) + ' = 9', 1, '공차 2: 1, 3, 5, 7, 9', REC(1, AN + ' + 2')],
    [an(4) + ' = 1', 0, '차례로 5, 3, 1, ' + M + '1', REC(5, AN + ' ' + M + ' 2')],
    ['모든 항이 3', 0, '차례로 3, 6, 12, …', REC(3, '2' + AN)],
    [AN + ' = 2' + nv + ' + 1', 0, '첫째항이 1 이므로 ' + AN + ' = 2' + nv + ' ' + M + ' 1', REC(1, AN + ' + 2')]
  ]));

  // ── C1 함수의 극한 ──
  function LX(a, body) { return lim(X + '→' + a, body); }
  function Fp(a) { return v('f') + '′(' + a + ')'; }
  function Gx(a) { return v('g') + '(' + a + ')'; }
  function pf(c) { return function (x) { return pv(c, x); }; }
  function pp(c, x) { var s = poly(c, x); return c.filter(function (k) { return k; }).length > 1 ? par(s) : s; }     // 항이 둘 이상이면 괄호
  function fac(r, m, x) { x = x || X; return (r === 0 ? x : par(poly([-r, 1], x))) + (m > 1 ? sup(m) : ''); }
  function simp(g, a, b) { var n = 60, h = (b - a) / n, s = g(a) + g(b), i; for (i = 1; i < n; i++) s += g(a + i * h) * (i % 2 ? 4 : 2); return s * h / 3; }
  var fX = F_(X), gX = Gx(X), gP = v('g') + '′(' + X + ')', hv = v('h'), tv = v('t'), vv = v('v');
  var LA = LX(Av, fX), LIMC = LA + ' = α, ' + LX(Av, gX) + ' = β';
  kc('C1', 'sub1', 'v', 1, function () { var a = ri(-3, 4), c = R() < .5 ? [nz(-5, 5), 1] : [0, ri(2, 5)]; return vq(LX(sg(a), pp(c)), pv(c, a), '다항함수의 극한은 그대로 대입: ' + psub(c, a)); });
  kc('C1', 'sub', 'v', 2, function () { var a = pick([-1, 0, 1, 2]), c = [ri(-3, 3), ri(-2, 2), 1]; return vq(LX(sg(a), pp(c)), pv(c, a), '다항함수의 극한은 그대로 대입: ' + psub(c, a)); });
  kc('C1', 'x0', 'v', 1, function () { var a = nz(-4, 5), b = ri(1, 3); return vq(LX('0', fr(poly([0, a, b]), X)), a, X + ' 로 약분하면 ' + poly([a, b]) + ' 에 대입'); });
  kc('C1', 'zz1', 'v', 2, function () { var a = ri(1, 5); return vq(LX(String(a), fr(poly([-a * a, 0, 1]), poly([-a, 1]))), 2 * a, '분자가 ' + fac(a) + par(poly([a, 1])) + ' 이므로 약분하면 ' + poly([a, 1]) + ' 에 대입'); });
  kc('C1', 'zz', 'v', 2, function () { var r = nz(-4, 4), s = ri(-4, 4), num; if (s === r) s = -r; num = fac(s) + fac(r); if (R() < .5 && s) num = fac(r) + fac(s); return vq(LX(sg(r), fr(num, poly([-r, 1]))), r - s, '약분하면 ' + (s ? poly([-s, 1]) : X) + ' 에 대입'); });
  kc('C1', 'inf', 'v', 2, function () {
    var q = ri(1, 3), k = nz(-3, 4), deg = pick([1, 1, 2]), num = [ri(-5, 5)], den = [nz(-5, 5)], i;
    if (R() < .25) { num = [ri(-5, 5), nz(-4, 4)]; den = [ri(-3, 5), ri(-3, 3), ri(1, 3)]; return vq(LX('∞', fr(poly(num), poly(den))), 0, '분모의 차수가 더 크면 0 에 가까워진다'); }
    for (i = 1; i < deg; i++) { num.push(ri(-4, 4)); den.push(ri(-4, 4)); } num.push(k * q); den.push(q);
    return vq(LX('∞', fr(poly(num), poly(den))), k, '차수가 같으면 최고차항의 계수의 비: ' + sg(k * q) + ' ÷ ' + q);
  });
  kc('C1', 'infp', 'v', 1, function () { var k = nz(-5, 6), c = ri(1, 9), t = fr(c, R() < .4 ? X + sup(2) : X); return vq(LX('∞', par(sg(k) + (R() < .4 ? ' ' + M + ' ' : ' + ') + t)), k, X + ' 가 한없이 커지면 ' + t + jo(c, ' 은', ' 는') + ' 0 에 가까워진다'); });
  kc('C1', 'abs', 'v', 2, function () { var a = ri(-2, 3), plus = R() < .5, w = poly([-a, 1]); return vq(lim(X + '→' + sg(a) + (plus ? '+' : M), fr('|' + w + '|', w)), plus ? 1 : -1, X + (plus ? GT : LT) + sg(a) + ' 이면 |' + w + '| = ' + (plus ? w : M + par(w))); });
  kc('C1', 'prop', 'v', 1, function () {
    var a = ri(-2, 3), L = nz(-3, 5), K = nz(-3, 5), t = ri(0, 3), p = ri(2, 4);
    return vq(LX(sg(a), t === 0 ? par(fX + ' + ' + gX) : t === 1 ? par(fX + ' ' + M + ' ' + gX) : t === 2 ? p + fX : fX + gX), t === 0 ? L + K : t === 1 ? L - K : t === 2 ? p * L : L * K,
      '극한값이 존재하면 ' + ['합의 극한은 극한의 합', '차의 극한은 극한의 차', '실수배의 극한은 극한의 실수배', '곱의 극한은 극한의 곱'][t], X + ' → ' + sg(a) + ' 일 때 ' + fX + ' → ' + sg(L) + ', ' + gX + ' → ' + sg(K));
  });
  kc('C1', 'cst', 'v', 1, function () { var a = ri(-3, 5), c = nz(-6, 9); return vq(LX(sg(a), c < 0 ? par(sg(c)) : sg(c)), c, '상수함수의 극한값은 그 상수: ' + X + ' 가 어디로 가든 함숫값은 늘 ' + sg(c)); });
  kc('C1', 'lr', 'v', 1, function () { var a = ri(0, 4), L = nz(-5, 7); return vq(LX(String(a), fX), L, '좌극한과 우극한이 같으면 그 값이 극한값', X + ' = ' + a + ' 에서의 좌극한 ' + sg(L) + ', 우극한 ' + sg(L)); });
  kc('C1', 'one', 'v', 2, function () {
    var a = ri(0, 2), lf = [nz(-3, 4), 1], rg = [ri(-3, 3), pick([2, -1, 3])], plus = R() < .5;
    return vq(lim(X + '→' + a + (plus ? '+' : M), fX), pv(plus ? rg : lf, a), (plus ? '오른쪽' : '왼쪽') + '에서 다가가므로 ' + X + (plus ? ' ≥ ' : LT) + a + ' 일 때의 식에 대입', fX + ' = ' + cases([[poly(lf), '(' + X + LT + a + ')'], [poly(rg), '(' + X + ' ≥ ' + a + ')']]));
  });
  kc('C1', 'infa', 'v', 3, function () { var q = ri(1, 3), k = nz(-3, 4), b = ri(1, 5); return vq(Av, k * q, '최고차항의 계수의 비: ' + (q === 1 ? Av : fr(Av, q)) + ' = ' + sg(k), LX('∞', fr(Av + X + ' + ' + b, poly([nz(-5, 5), q]))) + ' = ' + sg(k)); });
  kc('C1', 'clr', 'c', 2, function () {
    var a = ri(-1, 2), w = poly([-a, 1]), sw = R() < .5, lm = function (s, f) { return lim(X + '→' + sg(a) + s, f); }, f, l, r;
    if (R() < .3) { f = par(poly([nz(-2, 3), 0, 1])); return cmp(E(lm('+', f), 1), E(lm(M, f), 1), '다항함수는 양쪽에서 같은 값에 가까워진다'); }
    f = fr('|' + w + '|', w); l = E(lm('+', f), 1); r = E(lm(M, f), -1);
    return cmp(sw ? r : l, sw ? l : r, '오른쪽에서는 1, 왼쪽에서는 ' + M + '1 에 가까워진다');
  });
  kc('C1', 'cinf', 'c', 3, function () {
    var a = ri(1, 6), b = ri(1, 2), c = ri(1, 6), d = ri(1, 2), f = function (p, q) { return fr(poly([ri(1, 9), p]), poly([ri(1, 9), q])); };
    while (a * d === c * b && R() < .7) c = ri(1, 6);
    return cmp(E(f(a, b), a / b), E(f(c, d), c / d), '최고차항의 계수의 비: ' + fq(Q(a, b)) + ', ' + fq(Q(c, d)), X + ' → ∞ 일 때의 극한값');
  });
  kc('C1', 'cval', 'c', 2, function () {
    var a = ri(1, 3), k = 2 * a + (R() < .35 ? 0 : nz(-2, 2));
    return cmp(E(LX(String(a), fX), 2 * a), E(F_(a), k), '극한값은 ' + 2 * a + ', 함숫값은 ' + k, X + ' ≠ ' + a + ' 일 때 ' + fX + ' = ' + fr(poly([-a * a, 0, 1]), poly([-a, 1])) + ', ' + F_(a) + ' = ' + k);
  });
  kc('C1', 'ox1', 'o', 1, OX([
    [F_(Av) + ' 의 값이 존재하지 않아도 ' + LA + ' 의 값은 존재할 수 있다', 1, X + ' 가 ' + Av + ' 에 가까워질 때의 값만 본다'],
    ['반드시 ' + F_(Av) + ' = 3', 0, '극한값은 ' + X + ' = ' + Av + ' 에서의 함숫값과 상관없다', LA + ' = 3'],
    ['좌극한과 우극한이 존재하고 그 값이 같으면 극한값이 존재한다', 1, '양쪽에서 가까워지는 값이 같으면 그 값이 극한값'],
    ['좌극한과 우극한이 서로 다르면 극한값은 존재하지 않는다', 1, '양쪽에서 가까워지는 값이 같아야 한다'],
    ['좌극한과 우극한이 서로 다르면 그 평균이 극한값이다', 0, '양쪽에서 가까워지는 값이 다르면 극한값은 존재하지 않는다'],
    [LX('∞', fr(1, X)) + ' = 0', 1, '분모가 한없이 커지면 0 에 가까워진다'],
    [LX('0', fr(1, pwm(X, 2))) + ' = 0', 0, '분모가 0 에 가까워지므로 한없이 커진다'],
    [LX('3', '5') + ' = 5', 1, '상수함수의 극한값은 그 상수'],
    [LX('3', '5') + ' = 3', 0, '상수함수의 극한값은 그 상수: 5'],
    [LX(Av, X) + ' = ' + Av, 1, X + ' 가 ' + Av + ' 에 가까워진다는 말 그대로'],
    [X + ' → 0 일 때 극한값이 존재한다', 0, '우극한은 1, 좌극한은 ' + M + '1 로 다르다', fX + ' = ' + fr('|' + X + '|', X)],
    [X + ' → 0 일 때 극한값이 존재한다', 1, '양쪽에서 모두 0 에 가까워진다', fX + ' = |' + X + '|'],
    [X + ' → 0+ 일 때 ' + fr(1, X) + ' 의 값은 한없이 커진다', 1, '양수인 분모가 0 에 가까워진다']
  ]));
  kc('C1', 'ox2', 'o', 1, OX([
    [LX(Av, par(fX + ' + ' + gX)) + ' = α + β', 1, '합의 극한은 극한의 합', LIMC],
    [LX(Av, par(fX + ' ' + M + ' ' + gX)) + ' = α ' + M + ' β', 1, '차의 극한은 극한의 차', LIMC],
    [LX(Av, fX + gX) + ' = αβ', 1, '곱의 극한은 극한의 곱', LIMC],
    [LX(Av, fX + gX) + ' = α + β', 0, '곱의 극한은 극한의 곱: αβ', LIMC],
    [LX(Av, par(fX + ' + ' + gX)) + ' = αβ', 0, '합의 극한은 극한의 합: α + β', LIMC],
    [LX(Av, '3' + fX) + ' = 3α', 1, '실수배의 극한은 극한의 실수배', LIMC],
    [LX(Av, '3' + fX) + ' = α + 3', 0, '실수배의 극한은 극한의 실수배: 3α', LIMC],
    [LX(Av, fr(fX, gX)) + ' = ' + fr('α', 'β'), 1, '몫의 극한은 극한의 몫', LIMC + ' (β ≠ 0)'],
    [LA + ' = ' + F_(Av), 1, '다항함수의 극한값은 함숫값과 같다', fX + ' 는 다항함수'],
    ['극한값은 최고차항의 계수의 비', 1, '낮은 차수의 항은 영향을 주지 못한다', X + ' → ∞, 분자와 분모의 차수가 같은 유리식'],
    ['극한값은 0', 1, '분모가 훨씬 빨리 커진다', X + ' → ∞, 분모의 차수가 더 큰 유리식'],
    ['극한값은 0', 0, '분자가 훨씬 빨리 커지므로 발산한다', X + ' → ∞, 분자의 차수가 더 큰 유리식'],
    [LX(Av, fr(fX, gX)) + ' = α ' + M + ' β', 0, '몫의 극한은 극한의 몫: ' + fr('α', 'β'), LIMC + ' (β ≠ 0)'],
    ['극한값은 최고차항의 계수의 비', 0, '분모가 훨씬 빨리 커지므로 0', X + ' → ∞, 분모의 차수가 더 큰 유리식']
  ]));
  kc('C1', 'oxn', 'o', 2, function () {
    var t = ri(0, 3), ok = R() < .5, a, b, k, q;
    if (t === 0) { a = ri(1, 4); b = ri(1, 5); if (a + b === a * b) b++; return ox(LX(String(a), par(poly([b, 1]))) + ' = ' + (ok ? a + b : a * b), ok, '그대로 대입: ' + a + ' + ' + b + ' = ' + (a + b)); }
    if (t === 1) { q = ri(1, 3); k = ri(2, 4); return ox(LX('∞', fr(poly([ri(1, 5), k * q]), poly([ri(1, 5), q]))) + ' = ' + (ok ? k : pick([0, 1])), ok, '차수가 같으면 최고차항의 계수의 비: ' + k * q + ' ÷ ' + q + ' = ' + k); }
    if (t === 2) { a = ri(2, 5); b = nz(-4, 5); if (b === a) b = -a; return ox(LX('0', fr(poly([0, b, a]), X)) + ' = ' + sg(ok ? b : pick([a, 0])), ok, X + ' 로 약분하면 ' + poly([b, a]) + ' 에 대입: ' + sg(b)); }
    k = ri(2, 5); return ox(LX('∞', fr(poly([ri(1, 4), k]), poly([ri(1, 4), 0, 1]))) + ' = ' + (ok ? 0 : k), ok, '분모의 차수가 더 크면 0 에 가까워진다');
  });

  // ── C2 함수의 연속 ──
  var CF = v('f') + ' 는 연속함수, ', CA = fX + ' 가 ' + X + ' = ' + Av + ' 에서 연속', FG = fX + ', ' + gX + ' 가 ' + X + ' = ' + Av + ' 에서 연속';
  var CI = '닫힌구간 [' + Av + ', ' + Bv + '] 에서 연속인 함수 ' + fX, OAB = '열린구간 (' + Av + ', ' + Bv + ')', fab = F_(Av) + F_(Bv);
  kc('C2', 'lv', 'v', 1, function () { var a = ri(-2, 4), k = nz(-6, 9); return vq(LX(sg(a), fX), k, '연속이면 극한값은 함숫값과 같다', CF + F_(sg(a)) + ' = ' + sg(k)); });
  kc('C2', 'k1', 'v', 1, function () { var a = ri(0, 3), m = ri(1, 3), b = ri(-3, 4); return vq(Kv, m * a + b, '함숫값이 극한값과 같아야 한다: ' + X + ' = ' + a + ' 대입', '연속함수 ' + fX + ' = ' + cases([[poly([b, m]), '(' + X + ' ≠ ' + a + ')'], [Kv, '(' + X + ' = ' + a + ')']])); });
  kc('C2', 'k', 'v', 2, function () { var a = ri(0, 2), m = ri(1, 3), b = nz(-3, 4); return vq(Kv, m * a + b - a, X + ' = ' + a + ' 에서 두 식의 값이 같아야 한다: ' + a + ' + ' + Kv + ' = ' + sg(m * a + b), '연속함수 ' + fX + ' = ' + cases([[X + ' + ' + Kv, '(' + X + LT + a + ')'], [poly([b, m]), '(' + X + ' ≥ ' + a + ')']])); });
  kc('C2', 'cont', 'v', 1, function () {
    var a = ri(-2, 3), fa = nz(-4, 5), ga = nz(-4, 5), t = ri(0, 2), p = ri(2, 3);
    return vq(LX(sg(a), t === 0 ? par(fX + ' + ' + gX) : t === 1 ? fX + gX : p + fX), t === 0 ? fa + ga : t === 1 ? fa * ga : p * fa, '연속이면 극한값은 함숫값과 같다', v('f') + ', ' + v('g') + ' 는 연속함수, ' + F_(sg(a)) + ' = ' + sg(fa) + ', ' + Gx(sg(a)) + ' = ' + sg(ga));
  });
  kc('C2', 'disc', 'v', 1, function () { var a = nz(-4, 5), top = R() < .5 ? '1' : poly([ri(1, 3), 1]); return vq('불연속인 ' + X + ' 의 값', a, '분모가 0 이 되는 곳에서는 정의되지 않는다', fX + ' = ' + fr(top, poly([-a, 1]))); });
  kc('C2', 'dcnt', 'v', 2, function () {
    var a = ri(1, 4), b = ri(1, 3), o = pick([[poly([-a * a, 0, 1]), 2, '분모가 0 이 되는 ' + X + ' = ' + a + ', ' + M + a], [poly([b, 0, 1]), 0, '분모 ' + poly([b, 0, 1]) + jo(b, ' 은', ' 는') + ' 0 이 되지 않는다'], [X + fac(a), 2, '분모가 0 이 되는 ' + X + ' = 0, ' + a], [fac(a, 2), 1, '분모가 0 이 되는 곳은 ' + X + ' = ' + a + ' 하나'], [fac(-a) + fac(a + 1), 2, '분모가 0 이 되는 ' + X + ' = ' + M + a + ', ' + (a + 1)]]);
    return vq('불연속인 ' + X + ' 의 개수', o[1], o[2], fX + ' = ' + fr(1, o[0]));
  });
  kc('C2', 'hole', 'v', 2, function () { var r = ri(1, 4); return vq(F_(r), 2 * r, '함숫값이 극한값과 같아야 한다: 약분하면 ' + poly([r, 1]), '연속함수, ' + X + ' ≠ ' + r + ' 일 때 ' + fX + ' = ' + fr(poly([-r * r, 0, 1]), poly([-r, 1]))); });
  kc('C2', 'ivt', 'v', 2, function () {
    var vals, i, ch; do { vals = []; ch = 0; for (i = 0; i < 3; i++) vals.push(ri(1, 4) * (R() < .5 ? 1 : -1)); for (i = 1; i < 3; i++) if (vals[i] * vals[i - 1] < 0) ch++; } while (!ch);
    return bq('방정식 ' + fX + ' = 0 은 열린구간 (1, 3) 에서 적어도 ?개의 실근을 갖는다', ch, '함숫값의 부호가 바뀌는 구간마다 적어도 하나의 실근을 갖는다', '연속함수: ' + vals.map(function (y, i) { return F_(i + 1) + ' = ' + sg(y); }).join(', '));
  });
  kc('C2', 'mm1', 'v', 1, function () { var m = nz(-3, 3), k = ri(-3, 4), lo = ri(-2, 1), hi = lo + ri(1, 3), mx = R() < .5, at = (m > 0) === mx ? hi : lo; return vq(mx ? '최댓값' : '최솟값', m * at + k, (m > 0 ? '증가' : '감소') + '하는 함수: ' + X + ' = ' + sg(at) + ' 일 때', sg(lo) + ' ≤ ' + X + ' ≤ ' + sg(hi) + ', ' + fX + ' = ' + poly([k, m])); });
  kc('C2', 'mm', 'v', 2, function () {
    var p = ri(-1, 2), q = ri(-3, 3), lo = p - ri(1, 2), hi = p + ri(1, 3), mx = R() < .4, far; if (hi - p === p - lo) hi++;
    far = hi - p > p - lo ? hi : lo;
    return vq(mx ? '최댓값' : '최솟값', mx ? (far - p) * (far - p) + q : q, mx ? '꼭짓점에서 먼 쪽 끝 ' + X + ' = ' + sg(far) + ' 에서 가장 크다' : '꼭짓점 ' + X + ' = ' + sg(p) + jo(p, ' 이', ' 가') + ' 구간 안에 있다', sg(lo) + ' ≤ ' + X + ' ≤ ' + sg(hi) + ', ' + fX + ' = ' + fac(p, 2) + pm(q));
  });
  kc('C2', 'clv', 'c', 1, function () {
    var a = ri(0, 3), m = ri(1, 2), b = ri(-2, 3), L = m * a + b, k = R() < .4 ? L : L + nz(-3, 3);
    return cmp(E(LX(String(a), fX), L), E(F_(a), k), k === L ? '극한값과 함숫값이 같다: 연속' : '극한값 ' + sg(L) + ', 함숫값 ' + sg(k) + ': 불연속', fX + ' = ' + cases([[poly([b, m]), '(' + X + ' ≠ ' + a + ')'], [sg(k), '(' + X + ' = ' + a + ')']]));
  });
  kc('C2', 'clr', 'c', 2, function () {   // 한쪽은 넣기만, 다른 쪽은 상수
    var a = ri(0, 3), b = nz(-3, 3), L = a + b, k = R() < .25 ? L : L + nz(-3, 3), flip = R() < .5, sw = R() < .5, lm = function (s) { return lim(X + '→' + a + s, fX); }, ln = poly([b, 1]), vl = flip ? k : L, vr = flip ? L : k;
    return cmp(sw ? E(lm('+'), vr) : E(lm(M), vl), sw ? E(lm(M), vl) : E(lm('+'), vr), '좌극한은 ' + sg(vl) + ', 우극한은 ' + sg(vr), fX + ' = ' + cases([[flip ? sg(k) : ln, '(' + X + LT + a + ')'], [flip ? ln : sg(k), '(' + X + ' ≥ ' + a + ')']]));
  });
  kc('C2', 'ccont', 'c', 1, function () { var a = ri(-1, 2), b = a + ri(1, 3), p = ri(-4, 5), q = R() < .25 ? p : ri(-4, 5); return cmp(E(LX(sg(a), fX), p), E(LX(sg(b), fX), q), '연속이면 극한값은 함숫값과 같다: ' + sg(p) + ', ' + sg(q), CF + F_(sg(a)) + ' = ' + sg(p) + ', ' + F_(sg(b)) + ' = ' + sg(q)); });
  kc('C2', 'ox1', 'o', 1, OX([
    [X + ' = ' + Av + ' 에서 정의되어 있다', 1, '연속이려면 먼저 함숫값이 정의되어야 한다', CA],
    [LA + ' = ' + F_(Av), 1, '연속의 뜻: 극한값이 함숫값과 같다', CA],
    ['좌극한과 우극한이 같다', 1, '극한값이 존재해야 연속', CA],
    ['극한값이 존재하면 그 점에서 연속이다', 0, '극한값이 함숫값과 같아야 한다'],
    ['함숫값이 존재하면 그 점에서 연속이다', 0, '극한값이 존재하고 함숫값과 같아야 한다'],
    ['다항함수는 모든 실수에서 연속', 1, '어디서나 극한값이 함숫값과 같다'],
    [X + ' = 0 에서 연속', 0, X + ' = 0 에서 정의되지 않는다', fX + ' = ' + fr(1, X)],
    [X + ' = 0 에서 연속', 1, '극한값 0 이 함숫값 0 과 같다', fX + ' = |' + X + '|'],
    [X + ' = 1 에서 연속', 0, X + ' = 1 에서 정의되지 않는다', fX + ' = ' + fr(poly([-1, 0, 1]), poly([-1, 1]))],
    [fX + ' + ' + gX + ' 도 ' + X + ' = ' + Av + ' 에서 연속', 1, '연속함수의 합은 연속', FG],
    [fX + gX + ' 도 ' + X + ' = ' + Av + ' 에서 연속', 1, '연속함수의 곱은 연속', FG],
    [fr(fX, gX) + ' 도 반드시 ' + X + ' = ' + Av + ' 에서 연속', 0, Gx(Av) + ' = 0 이면 정의되지 않는다', FG],
    [X + ' = 1 에서 연속', 0, '극한값 2 와 함숫값 3 이 다르다', LX('1', fX) + ' = 2, ' + F_(1) + ' = 3'],
    [X + ' = 1 에서 연속', 1, '극한값과 함숫값이 2 로 같다', LX('1', fX) + ' = 2, ' + F_(1) + ' = 2']
  ]));
  kc('C2', 'ox2', 'o', 2, OX([
    ['이 구간에서 최댓값과 최솟값을 반드시 갖는다', 1, '최대·최소 정리', CI],
    ['이 구간에서 최댓값을 반드시 갖는다', 0, '열린구간에서는 장담할 수 없다. 예: (0, 1) 에서 ' + Yv + ' = ' + X, '열린구간 (' + Av + ', ' + Bv + ') 에서 연속인 함수 ' + fX],
    ['방정식 ' + fX + ' = 0 은 ' + OAB + ' 에서 적어도 하나의 실근을 갖는다', 1, '사잇값 정리: 부호가 바뀌면 0 을 지난다', CI + ', ' + fab + LT + '0'],
    ['방정식 ' + fX + ' = 0 은 ' + OAB + ' 에서 오직 하나의 실근을 갖는다', 0, '적어도 하나: 여러 개일 수도 있다', CI + ', ' + fab + LT + '0'],
    ['방정식 ' + fX + ' = 0 은 ' + OAB + ' 에서 실근을 갖지 않는다', 0, '부호가 같아도 0 을 2번 지날 수 있다', CI + ', ' + fab + GT + '0'],
    [F_(Cv) + ' = ' + Kv + ' 인 ' + Cv + ' 가 ' + OAB + ' 에 적어도 하나 존재한다', 1, '사잇값 정리', CI + ', ' + F_(Av) + LT + Kv + LT + F_(Bv)],
    ['방정식 ' + fX + ' = 0 은 열린구간 (1, 3) 에서 적어도 하나의 실근을 갖는다', 1, '연속이고 부호가 다르다: 사잇값 정리', CF + F_(1) + ' = ' + M + '2, ' + F_(3) + ' = 4'],
    ['함숫값의 부호가 바뀌어도 방정식 ' + fX + ' = 0 의 실근이 없을 수 있다', 1, '사잇값 정리는 연속일 때만 쓸 수 있다', '연속이 아닌 함수 ' + fX],
    ['이 구간에서 최솟값을 반드시 갖는다', 1, '최대·최소 정리', CI],
    ['방정식 ' + fX + ' = 0 은 ' + OAB + ' 에서 반드시 실근을 갖는다', 0, '부호가 같으면 장담할 수 없다', CI + ', ' + fab + GT + '0'],
    ['방정식 ' + fX + ' = 0 은 열린구간 (1, 3) 에서 반드시 실근을 갖는다', 0, '연속이 아니면 0 을 건너뛸 수 있다', F_(1) + ' = ' + M + '2, ' + F_(3) + ' = 4 (연속인지는 알 수 없다)'],
    ['방정식 ' + fX + ' = 0 은 열린구간 (1, 3) 에서 실근을 갖지 않는다', 0, '연속이고 부호가 다르면 반드시 실근을 갖는다', CF + F_(1) + ' = ' + M + '2, ' + F_(3) + ' = 4']
  ]));
  kc('C2', 'oxivt', 'o', 1, function () {
    var a = ri(0, 3), p = nz(-5, 5), q = nz(-5, 5), ok = p * q < 0;
    return ox('방정식 ' + fX + ' = 0 은 열린구간 (' + a + ', ' + (a + 1) + ') 에서 반드시 실근을 갖는다', ok, ok ? '두 함숫값의 부호가 다르다: 사잇값 정리' : '두 함숫값의 부호가 같으면 장담할 수 없다', CF + F_(a) + ' = ' + sg(p) + ', ' + F_(a + 1) + ' = ' + sg(q));
  });

  // ── C3 미분계수와 도함수 ──
  function D_(s) { return par(s) + '′'; }
  kc('C3', 'd1', 'v', 1, function () {
    var n = ri(2, 6), t = ri(0, 2), k = ri(2, 9);
    if (t === 0) return bq(D_(pwm(X, n)) + ' = ?' + pw1(X, n - 1), n, '지수가 앞으로 나오고 하나 줄어든다');
    if (t === 1) { n = ri(3, 6); return bq(D_(pwm(X, n)) + ' = ' + n + pwm(X, '?'), n - 1, '지수가 앞으로 나오고 하나 줄어든다'); }
    return vq(D_(k + X), k, '일차항을 미분하면 계수만 남는다');
  });
  kc('C3', 'dc', 'v', 1, function () {
    var k = ri(2, 9), t = ri(0, 2), a = ri(1, 5);
    if (t === 0) return vq(Fp(a), 0, '상수함수의 도함수는 0', fX + ' = ' + k);
    if (t === 1) return vq(Fp(a), 1, Fp(X) + ' = 1: 상수항은 사라진다', fX + ' = ' + poly([k, 1]));
    return vq(Fp(a), k, Fp(X) + ' = ' + k + ': 직선의 기울기가 그대로 미분계수', fX + ' = ' + poly([nz(-5, 5), k]));
  });
  kc('C3', 'd', 'v', 2, function () {
    var c = pick([[0, 0, 1], [0, nz(-4, 4), 1], [ri(1, 5), 0, 1], [0, 0, 0, 1], [0, 0, 2], [0, 0, 3], [ri(1, 5), 0, 0, 1], [0, nz(-3, 3), 2]]), t = c.length === 4 ? ri(-1, 2) : ri(-2, 3);
    return vq(Fp(sg(t)), pv(pd(c), t), Fp(X) + ' = ' + poly(pd(c)), fX + ' = ' + poly(c));
  });
  kc('C3', 'avg', 'v', 2, function () { var a = ri(0, 2), w = ri(1, 3), m = nz(-3, 4), p = ri(-3, 5), b = a + w, q = p + m * w; return vq('평균변화율', m, fr(sg(q) + ' ' + M + ' ' + pn(p), b + ' ' + M + ' ' + a), X + ' 의 값이 ' + a + ' 에서 ' + b + ' 까지 변할 때, ' + F_(a) + ' = ' + sg(p) + ', ' + F_(b) + ' = ' + sg(q)); });
  kc('C3', 'def', 'v', 1, function () { var a = ri(1, 3), d = nz(-5, 6); return vq(R() < .5 ? lim(hv + '→0', fr(F_(a + ' + ' + hv) + ' ' + M + ' ' + F_(a), hv)) : LX(String(a), fr(fX + ' ' + M + ' ' + F_(a), poly([-a, 1]))), d, '미분계수의 뜻 그대로: ' + Fp(a), Fp(a) + ' = ' + sg(d)); });
  kc('C3', 'lim', 'v', 3, function () {
    var a = ri(1, 3), d = nz(-4, 5), t = ri(0, 2), k = ri(2, 3);
    var num = t === 0 ? F_(a + ' + ' + k + hv) + ' ' + M + ' ' + F_(a) : t === 1 ? F_(a + ' + ' + hv) + ' ' + M + ' ' + F_(a + ' ' + M + ' ' + hv) : F_(a + ' ' + M + ' ' + hv) + ' ' + M + ' ' + F_(a);
    return vq(lim(hv + '→0', fr(num, hv)), t === 0 ? k * d : t === 1 ? 2 * d : -d, t === 0 ? '분모를 ' + k + hv + ' 로 맞추면 ' + k + Fp(a) : t === 1 ? '두 조각으로 나누면 ' + Fp(a) + ' + ' + Fp(a) : M + hv + ' 로 보면 ' + M + Fp(a), Fp(a) + ' = ' + sg(d));
  });
  kc('C3', 'tan', 'v', 2, function () { var c = pick([[ri(-2, 2), 0, 1], [0, nz(-3, 3), 1], [0, 0, 0, 1]]), t = ri(-1, 2); return vq('접선의 기울기', pv(pd(c), t), Yv + '′ = ' + poly(pd(c)) + ' 에 ' + X + ' = ' + sg(t) + ' 대입', '곡선 ' + Yv + ' = ' + poly(c) + ' 위의 ' + X + ' = ' + sg(t) + ' 인 점'); });
  kc('C3', 'sum', 'v', 1, function () {
    var a = ri(0, 3), p = nz(-4, 5), q = nz(-4, 5), t = ri(0, 2), k = ri(2, 4), ga = v('g') + '′(' + a + ')';
    return vq(hv + '′(' + a + ')', t === 0 ? p + q : t === 1 ? p - q : k * p, t === 2 ? '실수배는 그대로: ' + k + Fp(a) : '합과 차는 따로 미분한다: ' + Fp(a) + (t ? ' ' + M + ' ' : ' + ') + ga,
      hv + '(' + X + ') = ' + (t === 0 ? fX + ' + ' + gX : t === 1 ? fX + ' ' + M + ' ' + gX : k + fX) + ', ' + Fp(a) + ' = ' + sg(p) + (t === 2 ? '' : ', ' + ga + ' = ' + sg(q)));
  });
  kc('C3', 'coef', 'v', 2, function () { var t = ri(0, 2), a = nz(-4, 5); return vq(Av, a, Fp(X) + ' = 2' + X + ' + ' + Av + ' 이므로 ' + 2 * t + ' + ' + Av + ' = ' + sg(2 * t + a), fX + ' = ' + pwm(X, 2) + ' + ' + Av + X + ', ' + Fp(t) + ' = ' + sg(2 * t + a)); });
  kc('C3', 'cs', 'c', 2, function () {
    var c = pick([[0, 0, 1], [0, 0, -1], [0, 0, 0, 1], [0, ri(-3, 3), 1], [0, 0, 0, -1], [0, ri(-3, 3), -1]]), a = ri(-2, 1), b, d = pd(c); do { b = ri(-1, 3); } while (b === a);
    return cmp(E(Fp(sg(a)), pv(d, a)), E(Fp(sg(b)), pv(d, b)), Fp(X) + ' = ' + poly(d) + ' 에 대입하면 ' + sg(pv(d, a)) + ', ' + sg(pv(d, b)), fX + ' = ' + poly(c));
  });
  kc('C3', 'csgn', 'c', 3, function () {
    var a = ri(1, 2), c = [0, -3 * a * a, 0, 1], t = pick([0, a, -a, a + 1, -a - 1]), d = pd(c);
    return cmp(E(Fp(sg(t)), pv(d, t)), E('0', 0), Fp(X) + ' = ' + poly(d) + ' 이므로 ' + Fp(sg(t)) + ' = ' + sg(pv(d, t)), fX + ' = ' + poly(c));
  });
  kc('C3', 'cavg', 'c', 1, function () {
    var a = ri(0, 2), b = a + ri(1, 3), p = ri(-3, 6), q = R() < .2 ? p : ri(-3, 6);
    return { c: X + ' 의 값이 ' + a + ' 에서 ' + b + ' 까지 변할 때, ' + F_(a) + ' = ' + sg(p) + ', ' + F_(b) + ' = ' + sg(q), l: '평균변화율', r: '0', rel: q > p ? '>' : q < p ? '<' : '=', p: { p: p, q: q }, why: '함숫값이 ' + (q > p ? '늘었으므로 양수' : q < p ? '줄었으므로 음수' : '그대로이므로 0') };
  });
  kc('C3', 'sh', 's', 2, function () {
    var c = R() < .4 ? [ri(-3, 3), ri(-4, 4), nz(-2, 2)] : [ri(-2, 2), 0, nz(-3, 3), pick([1, -1])], d = pd(c), lin = d.length === 2;
    return { c: fX + ' = ' + poly(c), q: Yv + ' = ' + Fp(X), pat: lin ? (d[1] > 0 ? 'U' : 'D') : (d[2] > 0 ? 'DU' : 'UD'), f: pf(d), dom: [-4, 4], why: Fp(X) + ' = ' + poly(d) + (lin ? ': 기울기가 ' + (d[1] > 0 ? '양수' : '음수') + '인 직선' : ': ' + (d[2] > 0 ? '아래로' : '위로') + ' 볼록한 포물선') };
  });
  kc('C3', 'sh2', 's', 3, function () {
    var o = pick([[[0, 0, -2, 0, 1], 'UDU', 1.3], [[0, 0, 2, 0, -1], 'DUD', 1.3], [[0, 0, 0, 0, 1], 'U', 2], [[0, 0, 0, 0, -1], 'D', 2], [[1, 0, -8, 0, 1], 'UDU', 2.5], [[0, 0, 2, 0, 1], 'U', 2]]), d = pd(o[0]);
    return { c: fX + ' = ' + poly(o[0]), q: Yv + ' = ' + Fp(X), pat: o[1], f: pf(d), dom: [-o[2], o[2]], why: Fp(X) + ' = ' + poly(d) };
  });
  var XN = nv + ' 은 2 이상의 자연수';
  kc('C3', 'ox1', 'o', 1, OX([
    [D_(pwm(X, 3)) + ' = 3' + pwm(X, 2), 1, '지수가 앞으로 나오고 하나 줄어든다'],
    [D_(pwm(X, 3)) + ' = 3' + pwm(X, 3), 0, '지수가 하나 줄어든다: 3' + pwm(X, 2)],
    [D_(pwm(X, 2)) + ' = ' + X, 0, '지수 2 가 앞으로 나온다: 2' + X],
    [D_(pwm(X, 2)) + ' = 2' + X, 1, '지수가 앞으로 나오고 하나 줄어든다'],
    [D_('3' + X) + ' = 3', 1, '일차항을 미분하면 계수만 남는다'],
    [D_(pwm(X, 2) + ' + 1') + ' = 2' + X + ' + 1', 0, '상수항은 미분하면 0: 2' + X],
    [D_(pwm(X, 2) + ' + 3' + X) + ' = 2' + X + ' + 3', 1, '항마다 따로 미분한다'],
    [D_(fX + ' + ' + gX) + ' = ' + Fp(X) + ' + ' + gP, 1, '합의 미분은 미분의 합'],
    [D_(fX + ' ' + M + ' ' + gX) + ' = ' + Fp(X) + ' ' + M + ' ' + gP, 1, '차의 미분은 미분의 차'],
    [D_(fX + gX) + ' = ' + Fp(X) + gP, 0, '곱의 미분법: ' + Fp(X) + gX + ' + ' + fX + gP],
    [D_(fX + gX) + ' = ' + Fp(X) + gX + ' + ' + fX + gP, 1, '곱의 미분법'],
    [D_(Cv + fX) + ' = ' + Cv + Fp(X), 1, '곱해진 상수는 그대로 남는다', Cv + ' 는 상수'],
    [D_(pwm(X, nv)) + ' = ' + nv + pwm(X, nv + ' ' + M + ' 1'), 1, '지수가 앞으로 나오고 하나 줄어든다', XN],
    [D_(pwm(X, nv)) + ' = ' + nv + pwm(X, nv), 0, '지수가 하나 줄어든다: ' + nv + pwm(X, nv + ' ' + M + ' 1'), XN],
    [D_(pwm(X, 4)) + ' = 4' + pwm(X, 3), 1, '지수가 앞으로 나오고 하나 줄어든다'],
    [D_('2' + pwm(X, 3)) + ' = 6' + pwm(X, 2), 1, '계수는 2 × 3 = 6'],
    [D_('2' + pwm(X, 3)) + ' = 5' + pwm(X, 2), 0, '계수는 2 × 3 = 6'],
    [Fp(X) + ' = 0', 1, '상수함수의 도함수는 0', fX + ' = 5'],
    [Fp(X) + ' = 5', 0, '상수함수의 도함수는 0', fX + ' = 5']
  ]));
  var CUR = '곡선 ' + Yv + ' = ' + fX, AB1 = fX + ' = |' + X + '|';
  kc('C3', 'ox2', 'o', 1, OX([
    [Fp(Av) + ' 는 ' + X + ' = ' + Av + ' 인 점에서의 접선의 기울기', 1, '미분계수의 기하적 의미', CUR],
    ['평균변화율은 그래프 위의 두 점을 지나는 직선의 기울기', 1, fr(Yv + ' 의 변화량', X + ' 의 변화량')],
    ['미분가능하면 연속이다', 1, '미분가능한 점에서는 그래프가 끊기지 않는다'],
    ['연속이면 반드시 미분가능하다', 0, '예: ' + Yv + ' = |' + X + '| 는 ' + X + ' = 0 에서 연속이지만 미분가능하지 않다'],
    [X + ' = 0 에서 미분가능하다', 0, '좌우의 기울기가 ' + M + '1, 1 로 다르다', AB1],
    [X + ' = 0 에서 연속이다', 1, '극한값 0 이 함숫값 0 과 같다', AB1],
    [Fp(Av) + ' = ' + lim(hv + '→0', fr(F_(Av + ' + ' + hv) + ' ' + M + ' ' + F_(Av), hv)), 1, '미분계수의 뜻'],
    [Fp(Av) + ' = ' + LX(Av, fr(fX + ' ' + M + ' ' + F_(Av), X + ' ' + M + ' ' + Av)), 1, '미분계수의 뜻'],
    ['그래프가 뾰족하게 꺾인 점에서는 미분가능하지 않다', 1, '좌우의 기울기가 다르다'],
    ['불연속인 점에서도 미분가능할 수 있다', 0, '미분가능하면 반드시 연속'],
    [X + ' = ' + Av + ' 에서의 접선은 오른쪽 위로 올라간다', 1, '접선의 기울기가 양수', CUR + ', ' + Fp(Av) + GT + '0'],
    [X + ' = ' + Av + ' 에서의 접선의 기울기는 0', 1, '미분계수가 접선의 기울기', CUR + ', ' + Fp(Av) + ' = 0'],
    ['평균변화율과 미분계수는 늘 같다', 0, '평균변화율은 구간, 미분계수는 한 점에서의 값'],
    ['평균변화율은 어느 구간에서나 ' + mv, 1, '직선은 기울기가 일정하다', fX + ' = ' + mv + X + ' + ' + nv],
    [Fp(X) + ' 에 ' + X + ' = ' + Av + ' 를 대입하면 ' + Fp(Av), 1, '도함수의 함숫값이 미분계수'],
    [Fp(Av) + ' 는 ' + X + ' = ' + Av + ' 에서의 함숫값', 0, '함숫값은 ' + F_(Av) + '. ' + Fp(Av) + ' 는 접선의 기울기', CUR],
    ['평균변화율은 그래프 위의 한 점에서의 접선의 기울기', 0, '두 점을 지나는 직선의 기울기다. 접선의 기울기는 미분계수'],
    [X + ' = ' + Av + ' 에서의 접선은 오른쪽 아래로 내려간다', 0, '접선의 기울기가 양수이므로 올라간다', CUR + ', ' + Fp(Av) + GT + '0'],
    [Fp(Av) + ' = ' + lim(hv + '→0', fr(F_(Av + ' + ' + hv) + ' ' + M + ' ' + F_(Av), Av)), 0, '분모는 ' + hv]
  ]));
  kc('C3', 'oxn', 'o', 2, function () {
    var c, t, ok = R() < .5, d, tr, fa;
    do { c = pick([[0, 0, 1], [0, nz(-3, 3), 1], [ri(1, 4), 0, 1], [0, 0, 0, 1], [0, 0, 2]]); t = ri(1, 3); d = pd(c); tr = pv(d, t); fa = pv(c, t); } while (tr === fa);
    return ox(Fp(t) + ' = ' + sg(ok ? tr : fa), ok, Fp(X) + ' = ' + poly(d) + ' 에 대입: ' + sg(tr), fX + ' = ' + poly(c));
  });

  // ── C4 도함수의 활용 ──
  kc('C4', 'crit', 'v', 2, function () { var p = ri(-3, 2), q = p + ri(1, 4), s = pick([1, 1, -1]), mx = R() < .5; return vq((mx ? '극대' : '극소') + '가 되는 ' + X + ' 의 값', (s > 0) === mx ? p : q, Fp(X) + ' 의 부호가 ' + (mx ? '+ 에서 ' + M : M + ' 에서 +') + ' 로 바뀌는 곳', Fp(X) + ' = ' + (s < 0 ? M : '') + fac(p) + fac(q)); });
  kc('C4', 'cnt', 'v', 2, function () {
    var o = pick([[fac(1) + fac(3), 2], [M + fac(-1) + fac(2), 2], [X + fac(2), 2], [fac(-1) + X + fac(1), 3], [X + fac(1) + fac(3), 3], [poly([-2, 1]), 1], [poly([3, -1]), 1], [poly([1, 0, 1]), 0], [poly([4, 0, 1]), 0], [M + fac(-2) + fac(1), 2]]);
    return vq('극값을 갖는 ' + X + ' 의 개수', o[1], o[1] ? Fp(X) + ' 의 부호가 바뀌는 곳마다 극값' : Fp(X) + ' 는 늘 양수: 부호가 바뀌지 않는다', Fp(X) + ' = ' + o[0]);
  });
  kc('C4', 'cnt2', 'v', 3, function () {
    var o = pick([[fac(1, 2), 0], [fac(0, 2) + fac(2), 1], [fac(1, 2) + fac(3), 1], [M + X + fac(2, 2), 1], [fac(-1) + fac(1, 2), 1], [M + fac(0, 2), 0], [fac(0, 2) + fac(1) + fac(2), 2], [X + fac(1, 2) + fac(2), 2]]);
    return vq('극값을 갖는 ' + X + ' 의 개수', o[1], '제곱인 인수에서는 ' + Fp(X) + ' 의 부호가 바뀌지 않는다', Fp(X) + ' = ' + o[0]);
  });
  kc('C4', 'inc', 'v', 2, function () { var p = ri(-3, 2), q = p + ri(1, 4), s = pick([1, -1]); return bq((s > 0 ? '감소' : '증가') + '하는 구간: ' + sg(p) + ' ≤ ' + X + ' ≤ ?', q, Fp(X) + (s > 0 ? ' ≤' : ' ≥') + ' 0 인 구간', Fp(X) + ' = ' + (s < 0 ? M : '') + fac(p) + fac(q)); });
  kc('C4', 'v', 'v', 2, function () { var c = pick([[0, nz(-6, 6), 1], [0, 0, 2], [0, nz(-4, 4), 2], [0, 0, 0, 1], [0, ri(2, 9)]]), t = ri(1, 3); return vq(tv + ' = ' + t + ' 에서의 속도', pv(pd(c), t), '위치를 미분하면 속도: ' + poly(pd(c), tv), '시각 ' + tv + ' 에서의 위치 ' + X + ' = ' + poly(c, tv)); });
  kc('C4', 'acc', 'v', 1, function () { var a = nz(-5, 6), b = ri(-5, 6); return vq('가속도', a, '속도를 미분하면 가속도', '속도 ' + vv + ' = ' + poly([b, a], tv)); });
  kc('C4', 'turn', 'v', 1, function () { var p = ri(1, 5), m = pick([1, 2, 3, -1, -2]); return vq('운동 방향이 바뀌는 시각', p, '속도의 부호가 바뀌는 때: ' + poly([-m * p, m], tv) + ' = 0', '속도 ' + vv + ' = ' + poly([-m * p, m], tv)); });
  kc('C4', 'stop', 'v', 3, function () { var p = ri(1, 4), s = pick([1, -1]), c = [0, -2 * p * s, s]; return vq('속도가 0 이 되는 시각', p, '속도 ' + poly(pd(c), tv) + ' = 0', '위치 ' + X + ' = ' + poly(c, tv)); });
  kc('C4', 'roots', 'v', 2, function () {
    var hi = ri(-2, 5), lo, n; do { lo = hi - ri(1, 5); } while (lo < -6);      // 극댓값 hi 가 극솟값 lo 보다 크다
    n = hi * lo < 0 ? 3 : hi * lo === 0 ? 2 : 1;
    return vq('방정식 ' + fX + ' = 0 의 서로 다른 실근의 개수', n, n === 3 ? '극댓값은 양수, 극솟값은 음수: 그래프가 ' + X + '축과 3번 만난다' : n === 2 ? '극값이 0 이면 그래프가 ' + X + '축에 접한다: 접점과 또 한 점' : '극댓값과 극솟값의 부호가 같다: 그래프가 ' + X + '축과 한 번만 만난다', '삼차함수 ' + fX + ': 극댓값 ' + sg(hi) + ', 극솟값 ' + sg(lo));
  });
  kc('C4', 'tl', 'v', 2, function () { var p = nz(-4, 4), k = ri(-3, 3); return vq('접선의 기울기가 0 인 점의 ' + X + '좌표', p, Yv + '′ = ' + poly([-2 * p, 2]) + ' = 0', '곡선 ' + Yv + ' = ' + poly([k, -2 * p, 1])); });
  kc('C4', 'ext', 'v', 2, function () { var k = ri(-3, 4), mx = R() < .5, at = mx ? M + '1' : '1'; return vq(mx ? '극댓값' : '극솟값', mx ? k + 2 : k - 2, (mx ? '극대' : '극소') + '인 곳의 함숫값: ' + F_(at) + ' = ' + (mx ? M + '1 + 3' : '1 ' + M + ' 3') + (k ? pm(k) : ''), fX + ' = ' + poly([k, -3, 0, 1]) + ', ' + X + ' = ' + at + ' 에서 ' + (mx ? '극대' : '극소')); });
  kc('C4', 'exa', 'v', 3, function () { var p = nz(-3, 4); return vq(Av, -2 * p, Fp(sg(p)) + ' = 0 이므로 ' + sg(2 * p) + ' + ' + Av + ' = 0', fX + ' = ' + pwm(X, 2) + ' + ' + Av + X + ' 는 ' + X + ' = ' + sg(p) + ' 에서 극값을 갖는다'); });
  kc('C4', 'cmono', 'c', 1, function () { var inc = R() < .5, a = ri(-2, 2), b; do { b = ri(-2, 4); } while (b === a); return { c: '모든 실수 ' + X + ' 에 대하여 ' + Fp(X) + (inc ? GT : LT) + '0', l: F_(sg(a)), r: F_(sg(b)), rel: (a < b) === inc ? '<' : '>', p: { inc: inc, a: a, b: b }, why: (inc ? '증가' : '감소') + '하는 함수: ' + X + ' 가 클수록 함숫값이 ' + (inc ? '크다' : '작다') }; });
  kc('C4', 'cdf', 'c', 3, function () {
    var p = ri(0, 2), q = p + ri(1, 3), s = pick([1, -1]), o = pick([[p, q], [p - 1, p], [q, q + 1], [q, p]]), m = (o[0] + o[1]) / 2, dec = s * (m - p) * (m - q) < 0, lo = Math.min(o[0], o[1]), hi = Math.max(o[0], o[1]);
    return { c: Fp(X) + ' = ' + (s < 0 ? M : '') + fac(p) + fac(q), l: F_(sg(o[0])), r: F_(sg(o[1])), rel: (o[0] < o[1]) !== dec ? '<' : '>', p: { p: p, q: q, s: s, a: o[0], b: o[1] }, why: sg(lo) + LT + X + LT + hi + ' 에서 ' + Fp(X) + ' 는 ' + (dec ? '음수: 감소' : '양수: 증가') };
  });
  kc('C4', 'cext', 'c', 2, function () {
    var p = ri(-2, 2), q = p + ri(1, 3), mf = R() < .5, sw = R() < .5, l = sw ? q : p, r = sw ? p : q;
    return { c: '삼차함수 ' + fX + ': ' + X + ' = ' + sg(p) + ' 에서 ' + (mf ? '극대' : '극소') + ', ' + X + ' = ' + sg(q) + ' 에서 ' + (mf ? '극소' : '극대'), l: F_(sg(l)), r: F_(sg(r)), rel: (l === p) === mf ? '>' : '<', p: { p: p, q: q, mf: mf, l: l }, why: '삼차함수의 극댓값은 극솟값보다 크다' };
  });
  kc('C4', 'cv', 'c', 2, function () { var p = ri(1, 4), a = ri(0, 5), c = [0, -2 * p, 1]; return cmp(E(vv + '(' + a + ')', 2 * a - 2 * p), E('0', 0), '속도 ' + vv + '(' + tv + ') = ' + poly(pd(c), tv) + ' 에 대입하면 ' + sg(2 * a - 2 * p), '위치 ' + X + ' = ' + poly(c, tv) + ', 속도 ' + vv + '(' + tv + ')'); });
  /* 도함수의 식을 보고 f 의 오르내림을 긋는다(1단계: 도함수가 상수 · 일차식 · 부호가 안 바뀌는 이차식) */
  kc('C4', 'sh0', 's', 1, function () {
    var k = nz(-3, 3), t = ri(0, 2), s = pick([1, -1]);
    if (t === 0) return { c: Fp(X) + ' = ' + sg(k), q: Yv + ' = ' + fX, pat: k > 0 ? 'U' : 'D', f: pf([0, k]), dom: [-4, 4], why: Fp(X) + ' 가 늘 ' + (k > 0 ? '양수: 증가한다' : '음수: 감소한다') };
    if (t === 1) return { c: Fp(X) + ' = ' + poly([0, 2 * s]), q: Yv + ' = ' + fX, pat: s > 0 ? 'DU' : 'UD', f: pf([0, 0, s]), dom: [-3, 3], why: Fp(X) + ' 의 부호가 ' + X + ' = 0 에서 ' + (s > 0 ? M + ' 에서 + 로' : '+ 에서 ' + M + ' 로') + ' 바뀐다' };
    return { c: Fp(X) + ' = ' + poly([0, 0, 3 * s]), q: Yv + ' = ' + fX, pat: s > 0 ? 'U' : 'D', f: pf([0, 0, 0, s]), dom: [-2, 2], why: Fp(X) + ' 는 ' + X + ' = 0 에서 0 이지만 부호는 바뀌지 않는다' };
  });
  kc('C4', 'sh', 's', 1, function () { var p = nz(-3, 3), s = pick([1, -1]); return { c: Fp(X) + ' = ' + poly([-2 * p * s, 2 * s]), q: Yv + ' = ' + fX, pat: s > 0 ? 'DU' : 'UD', f: pf([p * p * s, -2 * p * s, s]), dom: [p - 4, p + 4], why: Fp(X) + ' 의 부호가 ' + X + ' = ' + sg(p) + ' 에서 ' + (s > 0 ? M + ' 에서 + 로' : '+ 에서 ' + M + ' 로') + ' 바뀐다' }; });
  kc('C4', 'sh3', 's', 2, function () {
    var t = ri(0, 4), s = pick([1, -1]), a = ri(1, 2), c;
    if (t < 2) { c = [ri(-2, 2), -3 * a * a * s, 0, s]; return { q: Yv + ' = ' + poly(c), pat: s > 0 ? 'UDU' : 'DUD', f: pf(c), dom: [-2.3 * a, 2.3 * a], why: Yv + '′ = ' + poly(pd(c)) + ': ' + X + ' = ' + M + a + ', ' + a + ' 에서 방향이 바뀐다' }; }
    if (t === 2) { c = [ri(-2, 2), 0, -3 * s, s]; return { q: Yv + ' = ' + poly(c), pat: s > 0 ? 'UDU' : 'DUD', f: pf(c), dom: [-1.2, 3.2], why: Yv + '′ = ' + poly(pd(c)) + ': ' + X + ' = 0, 2 에서 방향이 바뀐다' }; }
    if (t === 3) { c = [ri(-2, 2), ri(1, 4) * s, 0, s]; return { q: Yv + ' = ' + poly(c), pat: s > 0 ? 'U' : 'D', f: pf(c), dom: [-3, 3], why: Yv + '′ = ' + poly(pd(c)) + ' 의 부호가 바뀌지 않는다' }; }
    c = [ri(-2, 2), 0, 0, s]; return { q: Yv + ' = ' + poly(c), pat: s > 0 ? 'U' : 'D', f: pf(c), dom: [-3, 3], why: Yv + '′ = ' + poly(pd(c)) + ' 는 ' + X + ' = 0 에서 0 이지만 부호는 바뀌지 않는다' };
  });
  kc('C4', 'sh4', 's', 3, function () {   // x²(x² − a) 꼴만: x⁴ − 4x³ 처럼 미분해서 인수분해까지 해야 하는 것은 뺐다
    var o = pick([[[0, 0, -2, 0, 1], 'DUDU', [-1.6, 1.6]], [[0, 0, 2, 0, -1], 'UDUD', [-1.6, 1.6]], [[1, 0, -2, 0, 1], 'DUDU', [-1.6, 1.6]], [[0, 0, 0, 0, 1], 'DU', [-2, 2]], [[0, 0, 1, 0, 1], 'DU', [-2, 2]], [[0, 0, 0, 0, -1], 'UD', [-2, 2]], [[0, 0, -8, 0, 1], 'DUDU', [-3, 3]], [[0, 0, 8, 0, -1], 'UDUD', [-3, 3]]]), c = o[0];
    return { q: Yv + ' = ' + poly(c), pat: o[1], f: pf(c), dom: o[2], why: Yv + '′ = ' + poly(pd(c)) + ' 의 부호가 바뀌는 곳만 센다' };
  });
  // 도함수가 인수분해된 꼴로 주어짐: [부호, [[근, 중복도], …], 모양, 구간]
  var DFS = [[1, [[1, 1], [3, 1]], 'UDU', [-1, 5]], [-1, [[-1, 1], [2, 1]], 'DUD', [-3, 4]], [1, [[1, 2]], 'U', [-2, 4]], [-1, [[0, 2]], 'D', [-3, 3]], [1, [[0, 1], [2, 1]], 'UDU', [-2, 4]], [-1, [[1, 1], [2, 1]], 'DUD', [-1, 4]], [1, [[-2, 1], [1, 1]], 'UDU', [-4, 3]]];
  var DFS3 = [[1, [[0, 2], [2, 1]], 'DU', [-2, 4]], [1, [[0, 1], [1, 1], [2, 1]], 'DUDU', [-1, 3]], [1, [[1, 2], [3, 1]], 'DU', [-1, 5]], [-1, [[0, 1], [2, 2]], 'UD', [-2, 4]], [1, [[-1, 1], [1, 2]], 'DU', [-3, 3]], [-1, [[-1, 1], [0, 1], [1, 1]], 'UDUD', [-2, 2]]];
  function dfm(o, x) { return (o[0] < 0 ? M : '') + o[1].map(function (f) { return fac(f[0], f[1], x); }).join(''); }
  function dfn(o) { return function (x) { var y = o[0]; o[1].forEach(function (f) { y *= Math.pow(x - f[0], f[1]); }); return y; }; }
  function dfdom(o) { var r = o[1].filter(function (f) { return f[1] % 2; }).map(function (f) { return f[0]; }).sort(function (a, b) { return a - b; }), w; if (r.length < 2) return o[3]; w = .6 * (r[1] - r[0]) * (r.length > 2 ? .8 : 1); return [r[0] - w, r[r.length - 1] + w]; }
  function dsh(L) { return function () { var o = pick(L), g = dfn(o), dm = dfdom(o), a = dm[0]; return { c: Fp(X) + ' = ' + dfm(o), q: Yv + ' = ' + fX, pat: o[2], f: function (x) { return simp(g, a, x); }, dom: dm, why: Fp(X) + ' 의 부호가 바뀌는 곳에서만 방향이 바뀐다' }; }; }
  kc('C4', 'shd', 's', 2, dsh(DFS));
  kc('C4', 'shd3', 's', 3, dsh(DFS3));
  var SGN = X + ' = ' + Av + ' 의 좌우에서 ' + Fp(X) + ' 의 부호가 ', CUB = '삼차방정식 ' + fX + ' = 0';
  kc('C4', 'ox1', 'o', 1, OX([
    [fX + ' 는 그 구간에서 증가한다', 1, '접선의 기울기가 늘 양수', '어떤 구간에서 늘 ' + Fp(X) + GT + '0'],
    [fX + ' 는 그 구간에서 증가한다', 0, '접선의 기울기가 늘 음수: 감소', '어떤 구간에서 늘 ' + Fp(X) + LT + '0'],
    [Fp(Av) + ' = 0', 1, '극값을 갖는 점에서 접선의 기울기는 0', '미분가능한 ' + fX + ' 가 ' + X + ' = ' + Av + ' 에서 극값을 갖는다'],
    [fX + ' 는 ' + X + ' = ' + Av + ' 에서 반드시 극값을 갖는다', 0, '부호가 바뀌어야 한다. 예: ' + Yv + ' = ' + pwm(X, 3) + ' 의 ' + X + ' = 0', Fp(Av) + ' = 0'],
    [X + ' = ' + Av + ' 에서 극대', 1, '증가하다가 감소한다', SGN + '+ 에서 ' + M + ' 로 바뀐다'],
    [X + ' = ' + Av + ' 에서 극소', 0, '증가하다가 감소한다: 극대', SGN + '+ 에서 ' + M + ' 로 바뀐다'],
    [X + ' = ' + Av + ' 에서 극소', 1, '감소하다가 증가한다', SGN + M + ' 에서 + 로 바뀐다'],
    ['극댓값은 언제나 극솟값보다 크다', 0, '극값이 여러 개이면 극솟값이 더 클 수도 있다'],
    ['극댓값이 곧 최댓값이다', 0, '구간의 끝이나 다른 곳에서 더 클 수 있다'],
    [X + ' = 0 에서 극값을 갖는다', 0, Fp(X) + ' = 3' + pwm(X, 2) + ' 의 부호가 바뀌지 않는다', fX + ' = ' + pwm(X, 3)],
    [X + ' = 0 에서 극소', 1, Fp(X) + ' = 2' + X + ' 의 부호가 ' + M + ' 에서 + 로 바뀐다', fX + ' = ' + pwm(X, 2)],
    ['극값과 구간 양 끝의 함숫값 가운데 가장 큰 값', 1, '최댓값은 극대인 곳이나 구간의 끝에서 나온다', '닫힌구간에서 연속인 함수의 최댓값'],
    [fX + ' 는 ' + X + ' = 1 에서 극값을 갖는다', 0, '제곱이라 부호가 바뀌지 않는다', Fp(X) + ' = ' + fac(1, 2)],
    ['극댓값과 극솟값을 모두 갖는다', 1, Fp(X) + ' 의 부호가 2번 바뀐다', '삼차함수 ' + fX + ', ' + Fp(X) + ' = 0 이 서로 다른 두 실근을 갖는다']
  ]));
  kc('C4', 'ox2', 'o', 1, OX([
    ['위치를 미분하면 속도', 1, '위치의 순간변화율이 속도'],
    ['속도를 미분하면 가속도', 1, '속도의 순간변화율이 가속도'],
    ['위치를 한 번 미분하면 가속도', 0, '1번 미분하면 속도, 2번 미분하면 가속도'],
    ['운동 방향이 반드시 바뀐다', 0, '속도의 부호가 바뀌어야 방향이 바뀐다', '수직선 위를 움직이는 점의 속도가 0 이 되는 순간'],
    ['속도의 부호가 바뀌면 운동 방향이 바뀐다', 1, '속도의 부호가 움직이는 방향'],
    ['점은 음의 방향으로 움직인다', 1, '속도의 부호가 움직이는 방향', '수직선 위를 움직이는 점의 속도가 음수'],
    ['접선의 방정식은 ' + Yv + ' ' + M + ' ' + F_(Av) + ' = ' + Fp(Av) + par(X + ' ' + M + ' ' + Av), 1, '기울기가 ' + Fp(Av) + ' 이고 점 (' + Av + ', ' + F_(Av) + ') 를 지난다', CUR + ' 위의 점 (' + Av + ', ' + F_(Av) + ')'],
    ['접선의 기울기는 ' + F_(Av), 0, '접선의 기울기는 미분계수 ' + Fp(Av), CUR + ' 위의 점 (' + Av + ', ' + F_(Av) + ')'],
    [CUR + ' 의 그래프와 ' + X + '축이 만나는 점의 ' + X + '좌표', 1, Yv + ' = 0 인 곳', '방정식 ' + fX + ' = 0 의 실근'],
    [CUR + ' 와 직선 ' + Yv + ' = ' + Kv + ' 가 만나는 점의 개수', 1, '두 그래프의 교점의 ' + X + '좌표가 실근', '방정식 ' + fX + ' = ' + Kv + ' 의 서로 다른 실근의 개수'],
    ['서로 다른 실근은 3개', 1, '그래프가 ' + X + '축과 3번 만난다', CUB + ', 극댓값과 극솟값의 부호가 다르다'],
    ['서로 다른 실근은 3개', 0, '그래프가 ' + X + '축과 한 번만 만난다: 1개', CUB + ', 극댓값과 극솟값이 모두 양수'],
    ['서로 다른 실근은 2개', 1, '그래프가 ' + X + '축에 접하면서 한 번 더 만난다', CUB + ', 극값 중 하나가 0'],
    [X + GT + '0 에서 ' + fX + GT + '0 이 성립한다', 1, '가장 작은 값이 양수이면 모두 양수', X + GT + '0 에서 ' + fX + ' 의 최솟값이 양수'],
    ['점은 양의 방향으로 움직인다', 0, '속도가 음수이면 음의 방향으로 움직인다', '수직선 위를 움직이는 점의 속도가 음수'],
    ['서로 다른 실근은 3개', 0, X + '축에 접하면서 한 번 더 만난다: 2개', CUB + ', 극값 중 하나가 0'],
    ['가속도를 미분하면 속도', 0, '거꾸로다: 속도를 미분하면 가속도'],
    ['접선의 방정식은 ' + Yv + ' ' + M + ' ' + F_(Av) + ' = ' + F_(Av) + par(X + ' ' + M + ' ' + Av), 0, '기울기는 ' + Fp(Av), CUR + ' 위의 점 (' + Av + ', ' + F_(Av) + ')']
  ]));
  kc('C4', 'oxn', 'o', 2, function () {
    var p = ri(-2, 2), q = p + ri(1, 3), up = R() < .65, t = ri(0, 3), m = R() < .5;
    var c = Fp(X) + ' = ' + (up ? '' : M) + fac(p) + fac(q), why = sg(p) + LT + X + LT + sg(q) + ' 에서 ' + Fp(X) + (up ? LT : GT) + '0, 그 바깥에서는 ' + (up ? '양수' : '음수');
    if (t === 0) return ox(X + ' = ' + sg(p) + ' 에서 ' + (m ? '극대' : '극소'), m === up, why, c);
    if (t === 1) return ox(X + ' = ' + sg(q) + ' 에서 ' + (m ? '극대' : '극소'), m !== up, why, c);
    if (t === 2) return ox(sg(p) + LT + X + LT + sg(q) + ' 에서 ' + (m ? '증가' : '감소'), m !== up, why, c);
    return ox(X + GT + sg(q) + ' 에서 ' + (m ? '증가' : '감소'), m === up, why, c);
  });

  // ── C5 부정적분과 정적분 ──
  function IN(a, b, body) { return intg(a, b, body); }
  function II(body) { return '∫ ' + body + ' d' + X; }
  var Fv = v('F'), FF = Fv + '(' + X + ')', ddx = fr('d', 'd' + X), FDF = Fv + '′(' + X + ') = ' + fX;
  kc('C5', 'const', 'v', 1, function () { var a = ri(-2, 2), b = a + ri(2, 4), k = ri(2, 5); return vq(IN(sg(a), b, String(k)), k * (b - a), '높이 ' + k + ', 폭 ' + (b - a) + ' 인 직사각형'); });
  kc('C5', 'zero', 'v', 1, function () { var a = ri(-2, 4), c = [ri(1, 4), ri(-3, 3), 1]; return vq(IN(sg(a), sg(a), par(poly(c))), 0, '위끝과 아래끝이 같으면 0'); });
  kc('C5', 'anti1', 'v', 1, function () {
    var n = ri(1, 4), t = ri(0, 2), k = ri(2, 9);
    if (t === 0) return bq(II((n + 1) + pw1(X, n)) + ' = ' + pwm(X, '?') + ' + ' + CC, n + 1, '미분하면 ' + (n + 1) + pw1(X, n) + jo(n > 1 ? n : 2, ' 이', ' 가') + ' 되는 함수');
    if (t === 1) return bq(II(pw1(X, n)) + ' = ' + fr(1, '?') + pwm(X, n + 1) + ' + ' + CC, n + 1, '지수를 하나 올리고 그 수로 나눈다');
    return bq(II(String(k)) + ' = ?' + X + ' + ' + CC, k, '미분하면 ' + k + jo(k, ' 이', ' 가') + ' 되는 함수');
  });
  kc('C5', 'int', 'v', 2, function () { var n = ri(1, 2), m = ri(1, 2), b = ri(1, n === 1 ? 3 : 2), c = [], i; for (i = 0; i < n; i++) c.push(0); c.push((n + 1) * m); return vq(IN(0, b, poly(c)), m * Math.pow(b, n + 1), ev(co(m) + pwm(X, n + 1), 0, b)); });
  kc('C5', 'tri', 'v', 2, function () { var m = pick([1, 1, 2, 3]), b = m === 2 ? ri(1, 4) : pick([2, 4]); return vq(IN(0, b, co(m) + X), m * b * b / 2, '밑변 ' + b + ', 높이 ' + m * b + ' 인 삼각형의 넓이'); });
  kc('C5', 'rev', 'v', 1, function () {
    var t = ri(0, 2), a = ri(0, 2), b = a + ri(1, 3), e = b + ri(1, 3), p = nz(-5, 6), q = nz(-5, 6);
    if (t === 0) return vq(IN(b, a, fX), -p, '위끝과 아래끝을 바꾸면 부호가 바뀐다', IN(a, b, fX) + ' = ' + sg(p));
    if (t === 1) return vq(IN(a, e, fX), p + q, '구간을 이어 붙이면 더한다', IN(a, b, fX) + ' = ' + sg(p) + ', ' + IN(b, e, fX) + ' = ' + sg(q));
    return vq(IN(b, e, fX), p - q, '전체에서 앞 구간을 뺀다', IN(a, e, fX) + ' = ' + sg(p) + ', ' + IN(a, b, fX) + ' = ' + sg(q));
  });
  kc('C5', 'ftc', 'v', 2, function () {
    var a = ri(0, 2), c = [ri(-2, 3), ri(-2, 2), 1], t = ri(0, 2), z = R() < .3;
    return vq(z ? Fv + '(' + a + ')' : Fv + '′(' + t + ')', z ? 0 : pv(c, t), z ? '위끝과 아래끝이 같으면 0' : Fv + '′(' + X + ') = ' + poly(c), FF + ' = ' + intg(a, X, par(poly(c, tv)), 'd' + tv));
  });
  kc('C5', 'odd', 'v', 2, function () {
    var a = ri(1, 3), t = ri(0, 3), k = ri(1, 4), c = t === 0 ? [0, 0, 0, 1] : t === 1 ? [0, nz(-4, 4), 0, pick([1, 4])] : t === 2 ? [k, nz(-3, 3)] : [k, 0, 0, pick([1, 4])];
    return vq(IN(M + a, a, pp(c)), t < 2 ? 0 : 2 * a * k, t < 2 ? '홀수 차수의 항뿐: 양쪽이 서로 지워져 0' : '홀수 차수의 항은 사라지고 상수 ' + k + ' 만 남는다: ' + k + ' × ' + 2 * a);
  });
  kc('C5', 'anti', 'v', 2, function () {   // 도함수의 항은 하나, 부정적분에 넣는 수는 1 이나 2
    var k = ri(-3, 5), o = pick([[2, 1, 1], [2, 1, 2], [2, 1, 3], [3, 2, 1], [3, 2, 2], [4, 1, 1], [6, 1, 1], [4, 3, 1], [2, 0, 1], [3, 0, 2], [4, 0, 2], [5, 0, 1]]), m = o[0], p = o[1], t = o[2], d = [0, 0, 0, 0], g = [k, 0, 0, 0, 0]; d[p] = m; g[p + 1] = m / (p + 1);
    return vq(F_(t), k + g[p + 1] * Math.pow(t, p + 1), fX + ' = ' + poly(g), Fp(X) + ' = ' + poly(d) + ', ' + F_(0) + ' = ' + sg(k));
  });
  kc('C5', 'add', 'v', 1, function () {
    var a = ri(0, 1), b = a + ri(1, 3), p = nz(-4, 6), q = nz(-4, 6), t = ri(0, 2), k = ri(2, 4);
    return vq(IN(a, b, t === 0 ? par(fX + ' + ' + gX) : t === 1 ? par(fX + ' ' + M + ' ' + gX) : k + fX), t === 0 ? p + q : t === 1 ? p - q : k * p, t === 2 ? '곱해진 상수는 적분 기호 밖으로: ' + k + ' × ' + pn(p) : '합과 차는 따로 적분한다', IN(a, b, fX) + ' = ' + sg(p) + (t === 2 ? '' : ', ' + IN(a, b, gX) + ' = ' + sg(q)));
  });
  kc('C5', 'kk', 'v', 2, function () { var k = nz(-3, 6), b = 1, tot = b * b + k * b; return vq(Kv, k, IN(0, b, '2' + X) + ' = ' + b * b + ' 이므로 ' + b * b + ' + ' + co(b) + Kv + ' = ' + sg(tot), IN(0, b, par('2' + X + ' + ' + Kv)) + ' = ' + sg(tot)); });
  kc('C5', 'crev', 'c', 1, function () { var p = nz(-5, 5), a = ri(0, 1), b = a + ri(1, 3); return cmp(E(IN(b, a, fX), -p), E('0', 0), '위끝과 아래끝을 바꾸면 ' + sg(-p), IN(a, b, fX) + ' = ' + sg(p)); });
  kc('C5', 'cx', 'c', 2, function () {
    var o = pick([[0, 1], [1, 2], [0, 1], [2, 3]]), m = ri(1, 2), sw = R() < .5, I = function (k) { return (Math.pow(o[1], k + 1) - Math.pow(o[0], k + 1)) / (k + 1); };
    var l = E(IN(o[0], o[1], pw1(X, m)), I(m)), r = E(IN(o[0], o[1], pw1(X, m + 1)), I(m + 1));
    return cmp(sw ? r : l, sw ? l : r, o[1] <= 1 ? '0 과 1 사이에서는 차수가 높을수록 함숫값이 작다' : '1 보다 큰 곳에서는 차수가 높을수록 함숫값이 크다');
  });
  kc('C5', 'codd', 'c', 2, function () {
    var a = ri(1, 3), t = ri(0, 3), e = 2 * a * a * a / 3;
    if (t === 0) return cmp(E(IN(M + a, a, pwm(X, 3)), 0), E('0', 0), '원점에 대하여 대칭인 그래프: 양쪽이 서로 지워진다');
    if (t === 1) return cmp(E(IN(M + a, a, pwm(X, 2)), e), E('0', 0), pwm(X, 2) + ' ≥ 0 이므로 적분값은 양수');
    if (t === 2) return cmp(E(IN(M + a, 0, X), -a * a / 2), E('0', 0), '이 구간에서 ' + X + ' ≤ 0 이므로 적분값은 음수');
    return cmp(E(IN(M + a, a, pwm(X, 2)), e), E('2' + IN(0, a, pwm(X, 2)), e), Yv + '축에 대하여 대칭인 그래프: 한쪽의 2배');
  });
  kc('C5', 'cpos', 'c', 2, function () {
    var a = ri(0, 2), b = a + ri(1, 3), pos = R() < .5, rev = R() < .4;
    return { c: a + ' ≤ ' + X + ' ≤ ' + b + ' 에서 ' + fX + (pos ? GT : LT) + '0', l: rev ? IN(b, a, fX) : IN(a, b, fX), r: '0', rel: pos !== rev ? '>' : '<', p: { pos: pos, rev: rev }, why: '그래프가 ' + X + '축 ' + (pos ? '위쪽: ' : '아래쪽: ') + IN(a, b, fX) + (pos ? GT : LT) + '0' + (rev ? ', 위끝과 아래끝이 바뀌어 부호가 반대' : '') };
  });
  var IFS = [[1, [[2, 1]], 'DU', [-1, 5]], [-1, [[2, 1]], 'UD', [-1, 5]], [1, [[1, 1], [3, 1]], 'UDU', [-1, 5]], [1, [[0, 2]], 'U', [-3, 3]], [-1, [[-1, 1], [1, 1]], 'DUD', [-3, 3]], [1, [[0, 1], [2, 1]], 'UDU', [-2, 4]], [-1, [[0, 2]], 'D', [-3, 3]], [1, [[-1, 1], [2, 1]], 'UDU', [-3, 4]]];
  kc('C5', 'sh', 's', 2, function () {
    var o = pick(IFS), g = dfn(o), one = o[1].length === 1 && o[1][0][1] === 1, r = o[1][0][0];
    var show = function (x) { return one ? poly(o[0] > 0 ? [-r, 1] : [r, -1], x) : dfm(o, x); }, body = show(tv);
    return { c: FF + ' = ' + intg(0, X, one || o[0] < 0 ? par(body) : body, 'd' + tv), q: Yv + ' = ' + FF, pat: o[2], f: function (x) { return simp(g, 0, x); }, dom: dfdom(o), why: Fv + '′(' + X + ') = ' + show(X) + (o[2].length === 1 ? ' 의 부호가 바뀌지 않는다: 줄곧 ' + (o[2] === 'U' ? '증가' : '감소') : ' 의 부호가 바뀌는 곳에서 방향이 바뀐다') };
  });
  var NNAT = nv + ' 은 자연수', IAB = function (body) { return IN(Av, Bv, body); };
  kc('C5', 'ox1', 'o', 1, OX([
    [II('2' + X) + ' = ' + pwm(X, 2) + ' + ' + CC, 1, '미분하면 2' + X + ' 가 된다'],
    [II('2' + X) + ' = 2' + pwm(X, 2) + ' + ' + CC, 0, '미분하면 4' + X + ' 가 된다. 옳은 것은 ' + pwm(X, 2) + ' + ' + CC],
    [II(pwm(X, 2)) + ' = ' + fr(1, 3) + pwm(X, 3) + ' + ' + CC, 1, '지수를 하나 올리고 그 수로 나눈다'],
    [II(pwm(X, 2)) + ' = 2' + X + ' + ' + CC, 0, '그것은 미분한 것. 적분하면 ' + fr(1, 3) + pwm(X, 3) + ' + ' + CC],
    [II('3') + ' = 3' + X + ' + ' + CC, 1, '미분하면 3 이 된다'],
    [II('1') + ' = ' + CC, 0, '미분해서 1 이 되는 것은 ' + X + ' + ' + CC],
    [II(pwm(X, nv)) + ' = ' + fr(1, nv + ' + 1') + pwm(X, nv + ' + 1') + ' + ' + CC, 1, '지수를 하나 올리고 그 수로 나눈다', NNAT],
    [II(pwm(X, nv)) + ' = ' + nv + pwm(X, nv + ' ' + M + ' 1') + ' + ' + CC, 0, '그것은 미분한 것', NNAT],
    [II(fX) + ' = ' + FF + ' + ' + CC, 1, '미분해서 ' + fX + ' 가 되는 함수에 적분상수를 붙인다', FDF],
    [ddx + ' ' + II(fX) + ' = ' + fX, 1, '적분한 뒤 미분하면 처음 함수'],
    ['∫ ' + par(ddx + ' ' + fX) + ' d' + X + ' = ' + fX, 0, '미분한 뒤 적분하면 적분상수가 붙는다: ' + fX + ' + ' + CC],
    [II(par(fX + ' + ' + gX)) + ' = ' + II(fX) + ' + ' + II(gX), 1, '합은 따로 적분한다'],
    [II(Kv + fX) + ' = ' + Kv + ' ' + II(fX), 1, '곱해진 상수는 적분 기호 밖으로', Kv + ' 는 0 이 아닌 상수'],
    [II(fX + gX) + ' = ' + II(fX) + ' × ' + II(gX), 0, '곱은 따로 적분할 수 없다'],
    [II('4' + pwm(X, 3)) + ' = ' + pwm(X, 4) + ' + ' + CC, 1, '미분하면 4' + pwm(X, 3)],
    [II(par('2' + X + ' + 1')) + ' = ' + pwm(X, 2) + ' + ' + X + ' + ' + CC, 1, '항마다 따로 적분한다'],
    [II(par('2' + X + ' + 1')) + ' = ' + pwm(X, 2) + ' + ' + CC, 0, '1 을 적분한 ' + X + ' 가 빠졌다']
  ]));
  kc('C5', 'ox2', 'o', 1, OX([
    [IN(Av, Av, fX) + ' = 0', 1, '위끝과 아래끝이 같으면 0'],
    [IAB(fX) + ' = ' + M + IN(Bv, Av, fX), 1, '위끝과 아래끝을 바꾸면 부호가 바뀐다'],
    [IN(2, 0, fX) + ' = 3', 0, '위끝과 아래끝을 바꾸면 부호가 바뀐다: ' + M + '3', IN(0, 2, fX) + ' = 3'],
    [IN(Av, Cv, fX) + ' + ' + IN(Cv, Bv, fX) + ' = ' + IAB(fX), 1, '구간을 이어 붙인다'],
    [IAB(fX) + ' = ' + Fv + '(' + Bv + ') ' + M + ' ' + Fv + '(' + Av + ')', 1, '위끝의 값에서 아래끝의 값을 뺀다', FDF],
    [IN(1, 3, fX) + ' = 5', 1, Fv + '(3) ' + M + ' ' + Fv + '(1) = 7 ' + M + ' 2', FDF + ', ' + Fv + '(1) = 2, ' + Fv + '(3) = 7'],
    [IN(1, 3, fX) + ' = 9', 0, '더하지 않고 뺀다: 7 ' + M + ' 2 = 5', FDF + ', ' + Fv + '(1) = 2, ' + Fv + '(3) = 7'],
    [ddx + ' ' + intg(Av, X, F_(tv), 'd' + tv) + ' = ' + fX, 1, '위끝이 ' + X + ' 인 정적분을 미분하면 처음 함수'],
    [ddx + ' ' + intg(Av, X, F_(tv), 'd' + tv) + ' = ' + fX + ' ' + M + ' ' + F_(Av), 0, F_(Av) + ' 는 빼지 않는다: ' + fX],
    [IN(M + Av, Av, pwm(X, 3)) + ' = 0', 1, '원점에 대하여 대칭인 그래프: 양쪽이 서로 지워진다'],
    [IN(M + '1', 1, pwm(X, 2)) + ' = 0', 0, pwm(X, 2) + ' ≥ 0 이므로 양수: ' + fr(2, 3)],
    [IN(M + Av, Av, pwm(X, 2)) + ' = 2' + IN(0, Av, pwm(X, 2)), 1, Yv + '축에 대하여 대칭인 그래프: 한쪽의 2배'],
    [IAB(Kv) + ' = ' + Kv + par(Bv + ' ' + M + ' ' + Av), 1, '높이 ' + Kv + ', 폭 ' + Bv + ' ' + M + ' ' + Av + ' 인 직사각형', Kv + ' 는 상수'],
    [IAB(par(fX + ' + ' + gX)) + ' = ' + IAB(fX) + ' + ' + IAB(gX), 1, '합은 따로 적분한다'],
    [IN(0, 1, X) + ' = 1', 0, '밑변 1, 높이 1 인 삼각형: ' + fr(1, 2)],
    [IN(0, 1, '2' + X) + ' = 1', 1, ev(pwm(X, 2), 0, 1) + ' = 1'],
    [IAB(fX) + ' = ' + intg(Av, Bv, F_(tv), 'd' + tv), 1, '정적분의 값은 적분변수의 문자와 상관없다']
  ]));
  kc('C5', 'oxn', 'o', 2, function () {
    var t = ri(0, 3), ok = R() < .5, a, b, k;
    if (t === 0) { b = pick([1, 3, 4]); return ox(IN(0, b, '2' + X) + ' = ' + (ok ? b * b : 2 * b), ok, ev(pwm(X, 2), 0, b) + ' = ' + b * b); }
    if (t === 1) { a = ri(1, 3); b = a + ri(1, 3); k = ri(2, 5); return ox(IN(a, b, String(k)) + ' = ' + (ok ? k * (b - a) : k * b), ok, '높이 ' + k + ', 폭 ' + (b - a) + ' 인 직사각형: ' + k * (b - a)); }
    if (t === 2) { b = pick([1, 2]); return ox(IN(0, b, '3' + pwm(X, 2)) + ' = ' + (ok ? b * b * b : 3 * b * b), ok, ev(pwm(X, 3), 0, b) + ' = ' + b * b * b); }
    a = ri(1, 3); return ox(IN(M + a, a, X) + ' = ' + (ok ? 0 : a * a), ok, '원점에 대하여 대칭인 그래프: 양쪽이 서로 지워져 0');
  });

  // ── C6 정적분의 활용 ──
  var MOVE = function (p, q) { return '양의 방향으로 ' + p + ', 이어서 음의 방향으로 ' + q + ' 만큼 움직였다'; }, vT = vv + '(' + tv + ')';
  kc('C6', 'rect', 'v', 1, function () { var k = ri(2, 5), a = ri(0, 2), b = a + ri(2, 4); return vq('둘러싸인 부분의 넓이', k * (b - a), '가로의 길이 ' + (b - a) + ', 세로의 길이 ' + k + ' 인 직사각형', '직선 ' + Yv + ' = ' + k + ' 와 ' + X + '축 및 두 직선 ' + X + ' = ' + a + ', ' + X + ' = ' + b + ' ' + ro(b)); });
  kc('C6', 'tri', 'v', 2, function () { var m = pick([1, 2, 3]), b = m === 2 ? ri(1, 4) : pick([2, 4]); return vq('둘러싸인 부분의 넓이', m * b * b / 2, '밑변의 길이 ' + b + ', 높이 ' + m * b + ' 인 삼각형', '직선 ' + Yv + ' = ' + co(m) + X + ' 와 ' + X + '축 및 직선 ' + X + ' = ' + b + ' ' + ro(b)); });
  kc('C6', 'neg', 'v', 1, function () { var a = ri(0, 2), b = a + ri(1, 3), p = ri(2, 9); return vq(IN(a, b, '|' + fX + '|'), p, '음수인 값을 뒤집으면 넓이: 부호만 바뀐다', a + ' ≤ ' + X + ' ≤ ' + b + ' 에서 ' + fX + ' ≤ 0, ' + IN(a, b, fX) + ' = ' + M + p); });
  kc('C6', 'split', 'v', 1, function () {
    var a = ri(0, 1), b = a + ri(2, 4), up = ri(1, 7), dn = ri(1, 7), ab = R() < .5;
    return vq(IN(a, b, ab ? '|' + fX + '|' : fX), ab ? up + dn : up - dn, ab ? '절댓값을 붙이면 두 넓이의 합: ' + up + ' + ' + dn : '아래쪽의 넓이는 뺀다: ' + up + ' ' + M + ' ' + dn, '곡선 ' + Yv + ' = ' + fX + ' (' + a + ' ≤ ' + X + ' ≤ ' + b + ') 와 ' + X + '축 사이의 넓이: ' + X + '축 위쪽 ' + up + ', 아래쪽 ' + dn);
  });
  kc('C6', 'dist', 'v', 2, function () {
    var b = ri(1, 4), k = ri(2, 5), t = ri(0, 2); if (t === 2) b = ri(1, 2);
    return vq(tv + ' = 0 에서 ' + tv + ' = ' + b + ' 까지 움직인 거리', t === 0 ? b * b : t === 1 ? k * b : b * b * b, '속도가 음수인 때가 없으므로 그대로 적분: ' + (t === 1 ? k + ' × ' + b : ev(pwm(tv, t === 0 ? 2 : 3), 0, b)), '속도 ' + vv + ' = ' + (t === 0 ? '2' + tv : t === 1 ? k : '3' + pwm(tv, 2)));
  });
  kc('C6', 'pos', 'v', 2, function () {
    var x0 = nz(-4, 6), b = ri(1, 3), k = nz(-3, 4), lin = R() < .5, ch = lin ? b * b : k * b;
    return vq(tv + ' = ' + b + ' 에서의 위치', x0 + ch, '처음 위치에 위치의 변화량을 더한다: ' + sg(x0) + ' + ' + pn(ch), '시각 ' + tv + ' = 0 에서의 위치 ' + sg(x0) + ',<br>속도 ' + vv + ' = ' + (lin ? '2' + tv : sg(k)));
  });
  kc('C6', 'dd', 'v', 1, function () { var p = ri(2, 9), q = ri(1, 8), d = R() < .5; return vq(d ? '움직인 거리' : '위치의 변화량', d ? p + q : p - q, d ? '방향과 상관없이 더한다: ' + p + ' + ' + q : '되돌아온 만큼 뺀다: ' + p + ' ' + M + ' ' + q, MOVE(p, q)); });
  kc('C6', 'btw', 'v', 1, function () {
    var a = ri(0, 1), b = a + ri(1, 3), g = ri(-3, 5), d = ri(1, 7);
    return vq('두 곡선 사이의 넓이', d, IN(a, b, par(fX + ' ' + M + ' ' + gX)) + ' = ' + sg(g + d) + ' ' + M + ' ' + pn(g), a + ' ≤ ' + X + ' ≤ ' + b + ' 에서 ' + fX + ' ≥ ' + gX + ', ' + IN(a, b, fX) + ' = ' + sg(g + d) + ', ' + IN(a, b, gX) + ' = ' + sg(g));
  });
  kc('C6', 'par', 'v', 2, function () {
    var k = pick([1, 1, 3]), a = ri(1, 3), x2 = pwm(X, 2), A3 = a * a * a, c = '곡선 ' + Yv + ' = ' + (k === 1 ? '' : k) + x2 + ' 과 ' + X + '축 및 직선 ' + X + ' = ' + a + ' ' + ro(a);
    if (k === 3) return vq('둘러싸인 부분의 넓이', A3, ev(pwm(X, 3), 0, a) + ' = ' + A3, c);
    if (a === 3) return vq('둘러싸인 부분의 넓이', 9, ev(fr(pwm(X, 3), 3), 0, 3) + ' = 9', c);
    return bq('둘러싸인 부분의 넓이 = ' + fr('?', 3), A3, ev(fr(pwm(X, 3), 3), 0, a), c);
  });
  kc('C6', 'carea', 'c', 1, function () {
    var a = ri(0, 1), b = a + ri(1, 3), t = ri(0, 2);
    return { c: a + ' ≤ ' + X + ' ≤ ' + b + ' 에서 ' + (t === 0 ? fX + ' ≥ 0' : t === 1 ? fX + LT + '0' : fX + ' 의 부호가 한 번 바뀐다'), l: IN(a, b, fX), r: IN(a, b, '|' + fX + '|'), rel: t === 0 ? '=' : '<', p: { t: t }, why: t === 0 ? '음수인 곳이 없으면 절댓값을 붙여도 그대로' : '음수인 부분이 뒤집혀 더해지므로 오른쪽이 더 크다' };
  });
  kc('C6', 'cabs', 'c', 2, function () {
    var p = ri(0, 2), b = ri(2, 3), I = b * b - 2 * p * b, D = p < b ? p * p + (b - p) * (b - p) : -I;
    return cmp(E(intg(0, b, vT, 'd' + tv), I), E(intg(0, b, '|' + vT + '|', 'd' + tv), D), p === 0 ? '속도가 음수인 때가 없으면 둘은 같다' : '속도가 음수인 때가 있으면 움직인 거리가 더 크다', vT + ' = ' + poly([-2 * p, 2], tv));
  });
  kc('C6', 'sh', 's', 2, function () {
    var o = pick([[[3, -4, 1], 4, 'UDU'], [[2, -1], 4, 'UD'], [[-1, 1], 3, 'DU'], [[-3, 4, -1], 4, 'DUD'], [[4, -2], 4, 'UD'], [[0, 1], 3, 'U'], [[8, -6, 1], 5, 'UDU'], [[-3, 1], 5, 'DU']]), g = pf(o[0]);
    return { c: '속도 ' + vT + ' = ' + poly(o[0], tv) + ' (0 ≤ ' + tv + ' ≤ ' + o[1] + ')', q: '위치 ' + X + ' 의 그래프', pat: o[2], f: function (x) { return simp(g, 0, x); }, dom: [0, o[1]], why: '속도가 양수이면 올라가고 음수이면 내려간다' };
  });
  var ABX = Av + ' ≤ ' + X + ' ≤ ' + Bv + ' 에서 ', ARX = CUR + ' 와 ' + X + '축 사이의 넓이는 ', ARB = '두 곡선 ' + Yv + ' = ' + fX + ', ' + Yv + ' = ' + gX + ' 사이의 넓이는 ';
  kc('C6', 'ox1', 'o', 1, OX([
    [ARX + IAB(fX), 1, '그래프가 ' + X + '축 위쪽에 있으면 적분값이 그대로 넓이', ABX + fX + ' ≥ 0'],
    [ARX + IAB(fX), 0, '적분값이 음수이므로 부호를 바꾼다: ' + M + IAB(fX), ABX + fX + ' ≤ 0'],
    [ARX + IAB('|' + fX + '|'), 1, '아래쪽 부분을 뒤집어 더한다', ABX],
    [ARB + IAB('|' + fX + ' ' + M + ' ' + gX + '|'), 1, '위쪽 곡선에서 아래쪽 곡선을 뺀 값을 적분한다', ABX],
    [ARB + IAB(par(fX + ' + ' + gX)), 0, '두 함수의 차를 적분한다', ABX],
    [ARB + IAB(par(fX + ' ' + M + ' ' + gX)), 1, '위쪽 곡선에서 아래쪽 곡선을 뺀다', ABX + fX + ' ≥ ' + gX],
    [ARB + IAB(par(gX + ' ' + M + ' ' + fX)), 0, '위쪽에서 아래쪽을 뺀다: ' + fX + ' ' + M + ' ' + gX, ABX + fX + GT + gX],
    ['넓이는 음수가 될 수 없다', 1, '넓이는 늘 0 이상'],
    ['정적분의 값은 음수가 될 수 없다', 0, '그래프가 ' + X + '축 아래쪽에 있으면 음수'],
    [ARX + '|' + IAB(fX) + '|', 0, '위아래 부분이 서로 지워진다. 절댓값은 적분 기호 안에 넣는다', ABX + fX + ' 의 부호가 바뀐다'],
    [ARX + M + IAB(fX), 1, '적분값이 음수이므로 부호를 바꾼다', ABX + fX + ' ≤ 0']
  ]));
  kc('C6', 'ox2', 'o', 1, OX([
    ['속도를 적분하면 위치의 변화량', 1, tv + ' = ' + Av + ' 에서 ' + tv + ' = ' + Bv + ' 까지 위치의 변화량은 ' + intg(Av, Bv, vT, 'd' + tv)],
    ['움직인 거리는 ' + intg(Av, Bv, '|' + vT + '|', 'd' + tv), 1, '속력을 적분한다', tv + ' = ' + Av + ' 에서 ' + tv + ' = ' + Bv + ' 까지'],
    ['움직인 거리는 언제나 ' + intg(Av, Bv, vT, 'd' + tv) + ' 와 같다', 0, '속도가 음수인 때가 있으면 다르다', tv + ' = ' + Av + ' 에서 ' + tv + ' = ' + Bv + ' 까지'],
    ['움직인 거리와 위치의 변화량이 같다', 1, '되돌아가지 않으면 둘은 같다', '속도가 늘 양수'],
    ['움직인 거리는 위치의 변화량보다 작을 수 없다', 1, '되돌아간 만큼 거리는 더 늘어난다'],
    ['위치의 변화량은 0', 1, '처음 위치와 나중 위치가 같다', '출발한 곳으로 돌아왔다'],
    ['움직인 거리는 0', 0, '갔다가 돌아온 길이를 모두 더한다', '출발한 곳으로 돌아왔다'],
    ['시각 ' + tv + ' = ' + Av + ' 에서의 위치는 처음 위치에 ' + intg(0, Av, vT, 'd' + tv) + ' 를 더한 값', 1, '처음 위치에 위치의 변화량을 더한다'],
    ['움직인 거리', 1, '속력을 적분한 값', '속도 ' + vT + ' 의 그래프와 ' + tv + '축 사이의 넓이'],
    ['가속도를 적분하면 위치의 변화량', 0, '가속도를 적분하면 속도의 변화량'],
    ['속도를 적분하면 움직인 거리', 0, '속도를 적분하면 위치의 변화량. 거리는 속력을 적분한다', '속도의 부호가 바뀌는 운동'],
    ['움직인 거리와 위치의 변화량이 같다', 0, '되돌아간 만큼 움직인 거리가 더 길다', '운동 방향이 한 번 바뀌었다'],
    ['움직인 거리는 음수가 될 수 있다', 0, '거리는 늘 0 이상']
  ]));
  kc('C6', 'oxn', 'o', 1, function () {
    var p = ri(2, 9), q = ri(1, 8), d = R() < .5, ok = R() < .5;
    return ox((d ? '움직인 거리는 ' : '위치의 변화량은 ') + sg(d === ok ? p + q : p - q), ok, d ? '움직인 거리는 방향과 상관없이 더한다: ' + (p + q) : '위치의 변화량은 되돌아온 만큼 뺀다: ' + sg(p - q), MOVE(p, q));
  });

  // ── 기초 식(중학 수학 · 공통수학1 · 공통수학2) ──
  // 「기초부터」를 켠 학생의 전투 첫머리와 기초 단원의 연습에만 나온다. 일반 전투 · 러시 · 덮어 둔 식의 복습에는 섞이지 않게 KC · KCL 과 따로 둔다.
  // kz(기초 주제, id, 종류, 함수). 모두 보자마자 답하는 1단계. 주제 이름은 lessons_z.js 의 주제 id 와 같다(예: 'Z1.pow').
  var ZKC = {}, ZKL = [];
  function kz(tp, id, k, f) { var u = tp.split('.')[0], g = { u: u, tp: tp, id: u + '-' + tp.split('.')[1] + '_' + id, k: k, lv: 1, f: f, z: 1 }; (ZKC[tp] = ZKC[tp] || []).push(g); ZKL.push(g); }
  function zpm(n) { return n < 0 ? ' ' + M + ' ' + (-n) : ' + ' + n; }
  function zf(r) { return r === 0 ? X : par(poly([-r, 1])); }          // 인수 (x − r). r = 0 이면 괄호 없이 x

  // Z1 중학 수학 · 음수와 분수의 계산
  kz('Z1.int', 'sub', 'v', function () { var a = ri(1, 9), b = ri(a + 1, a + 9); return vq(a + ' ' + M + ' ' + b, a - b, b + ' ' + M + ' ' + a + ' = ' + (b - a) + ' 이고, 빼는 수가 더 크므로 음수'); });
  kz('Z1.int', 'addn', 'v', function () { var a = ri(2, 9), b = ri(1, 9); return vq(par(sg(-a)) + ' + ' + b, b - a, '수직선의 ' + sg(-a) + ' 에서 오른쪽으로 ' + b + '칸'); });
  kz('Z1.int', 'subn', 'v', function () { var a = ri(1, 9), b = ri(1, 9); return vq(a + ' ' + M + ' ' + par(sg(-b)), a + b, '음수를 빼는 것은 그만큼 더하는 것: ' + a + ' + ' + b); });
  kz('Z1.int', 'mul', 'v', function () { var a = nz(-9, 9), b = nz(-9, 9); if (a > 0 && b > 0) a = -a; return vq(pn(a) + ' × ' + pn(b), a * b, (a * b > 0 ? '부호가 같으면 양수' : '부호가 다르면 음수') + ': ' + Math.abs(a) + ' × ' + Math.abs(b) + ' = ' + Math.abs(a * b)); });
  kz('Z1.int', 'div', 'v', function () { var b = nz(-9, 9), q = nz(-9, 9); if (b > 0 && q > 0) b = -b; var a = b * q; return vq(pn(a) + ' ÷ ' + pn(b), q, (q > 0 ? '부호가 같으면 양수' : '부호가 다르면 음수') + ': ' + Math.abs(a) + ' ÷ ' + Math.abs(b) + ' = ' + Math.abs(q)); });
  kz('Z1.int', 'sq', 'c', function () { var a = ri(2, 5); return R() < .5 ? cmp(E(M + a + sup(2), -a * a), E(par(M + a) + sup(2), a * a), M + a + sup(2) + ' = ' + M + a * a + ', ' + par(M + a) + sup(2) + ' = ' + a * a) : cmp(E(par(M + a) + sup(2), a * a), E(a + sup(2), a * a), '음수를 2번 곱하면 양수'); });
  kz('Z1.int', 'cmpn', 'c', function () { var a = ri(1, 9), b = ri(1, 9); if (a === b) b = a + 1; return cmp(E(sg(-a), -a), E(sg(-b), -b), '음수는 0 에서 멀수록 작다'); });
  kz('Z1.int', 'fadd', 'v', function () { var o = pick([[1, 2, 1, 3], [1, 2, 1, 4], [1, 2, 1, 5], [1, 3, 1, 4], [2, 3, 1, 6], [1, 4, 1, 3], [3, 4, 1, 8], [1, 2, 3, 8], [2, 5, 1, 2]]), L = o[1] * o[3] / gcd(o[1], o[3]), p = o[0] * L / o[1], q = o[2] * L / o[3]; return bq(fr(o[0], o[1]) + ' + ' + fr(o[2], o[3]) + ' = ' + fr('?', L), p + q, '통분하면 ' + fr(p, L) + ' + ' + fr(q, L)); });
  kz('Z1.int', 'fmul', 'v', function () { var o = pick([[2, 3, 3, 4, 1, 2], [1, 2, 2, 3, 1, 3], [3, 4, 2, 3, 1, 2], [2, 5, 5, 6, 1, 3], [3, 5, 5, 9, 1, 3], [1, 3, 3, 5, 1, 5], [4, 5, 5, 8, 1, 2]]); return bq(fr(o[0], o[1]) + ' × ' + fr(o[2], o[3]) + ' = ' + fr(o[4], '?'), o[5], '분자끼리, 분모끼리 곱하고 약분: ' + fr(o[0] * o[2], o[1] * o[3]) + ' = ' + fr(o[4], o[5])); });
  kz('Z1.int', 'ox', 'o', OX([
    ['음수와 음수를 곱하면 양수다', 1, '부호가 같은 두 수의 곱은 양수'],
    ['양수와 음수를 곱하면 음수다', 1, '부호가 다른 두 수의 곱은 음수'],
    ['음수를 빼는 것은 그 수의 절댓값을 더하는 것과 같다', 1, '3 ' + M + ' ' + par(M + '2') + ' = 3 + 2'],
    [fr(2, 3) + ' 의 역수는 ' + fr(3, 2) + ' 이다', 1, '곱해서 1 이 되는 수'],
    ['분수의 나눗셈은 나누는 수의 역수를 곱한다', 1, fr(1, 2) + ' ÷ ' + fr(1, 3) + ' = ' + fr(1, 2) + ' × 3'],
    ['0 에 어떤 수를 곱해도 0 이다', 1, '0 × 5 = 0'],
    ['음수와 음수를 더하면 양수다', 0, par(M + '2') + ' + ' + par(M + '3') + ' = ' + M + '5'],
    ['음수와 음수를 곱하면 음수다', 0, par(M + '2') + ' × ' + par(M + '3') + ' = 6'],
    [fr(1, 2) + ' + ' + fr(1, 3) + ' = ' + fr(2, 5), 0, '통분해야 한다: ' + fr(3, 6) + ' + ' + fr(2, 6) + ' = ' + fr(5, 6)],
    [M + '5 는 ' + M + '2 보다 크다', 0, '음수는 0 에서 멀수록 작다'],
    ['2 의 역수는 ' + M + '2 다', 0, '역수는 곱해서 1 이 되는 수 ' + fr(1, 2)],
    [fr(1, 2) + ' × ' + fr(1, 3) + ' = ' + fr(1, 5), 0, '분모끼리 곱한다: ' + fr(1, 6)]
  ]));

  // Z1 · 문자와 식, 일차방정식
  kz('Z1.expr', 'val', 'v', function () { var a = ri(2, 5), b = nz(-6, 6), x = nz(-3, 4); return vq(poly([b, a]), a * x + b, X + ' 의 자리에 ' + sg(x) + jo(x, ' 을', ' 를') + ' 넣는다: ' + a + ' × ' + pn(x) + zpm(b), X + ' = ' + sg(x) + ' 일 때'); });
  kz('Z1.expr', 'eq', 'v', function () { var a = ri(2, 5), x = nz(-4, 6), b = nz(-9, 9); return vq(X, x, a + X + ' = ' + sg(a * x) + ' 이므로 ' + X + ' = ' + sg(x), poly([b, a]) + ' = ' + sg(a * x + b)); });
  kz('Z1.expr', 'like', 'v', function () { var a = ri(2, 7), b = pick([-5, -4, -3, -2, 2, 3, 4, 5]); if (a + b <= 0) b = -b; return vq(X + ' 의 계수', a + b, X + ' 가 ' + a + '개' + (b < 0 ? ' 있다가 ' + (-b) + '개 빠진다' : '와 ' + b + '개'), a + X + (b < 0 ? ' ' + M + ' ' + (-b) : ' + ' + b) + X + ' 를 간단히 한 식'); });
  kz('Z1.expr', 'ox', 'o', OX([
    ['2' + X + ' + 3' + X + ' = 5' + X, 1, '같은 문자끼리는 계수를 더한다'],
    ['방정식에서 항이 등호를 건너가면 부호가 바뀐다', 1, '이항'],
    ['2' + par(X + ' + 3') + ' = 2' + X + ' + 6', 1, '괄호 안의 두 항에 모두 2 를 곱한다'],
    [X + ' = 2 는 방정식 3' + X + ' ' + M + ' 1 = 5 의 해다', 1, '3 × 2 ' + M + ' 1 = 5'],
    ['등식의 양변을 0 이 아닌 같은 수로 나누어도 등식은 성립한다', 1, '등식의 성질'],
    ['2' + X + ' + 3 = 5' + X, 0, X + ' 가 있는 항과 수는 더해서 합칠 수 없다'],
    ['2' + par(X + ' + 3') + ' = 2' + X + ' + 3', 0, '3 에도 2 를 곱한다: 2' + X + ' + 6'],
    [X + ' = 1 은 방정식 2' + X + ' + 1 = 5 의 해다', 0, '2 × 1 + 1 = 3'],
    ['3' + X + ' ' + M + ' ' + X + ' = 3', 0, X + ' 가 3개에서 1개 빠진다: 2' + X],
    [X + ' × ' + X + ' = 2' + X, 0, X + ' × ' + X + ' = ' + X + sup(2)]
  ]));

  // Z1 · 거듭제곱과 지수법칙
  kz('Z1.pow', 'val', 'v', function () { var o = pick([[2, 3], [2, 4], [2, 5], [3, 2], [3, 3], [4, 2], [5, 2], [10, 2], [10, 3], [6, 2]]); return vq(pwm(o[0], o[1]), Math.pow(o[0], o[1]), o[0] + jo(o[0], ' 을', ' 를') + ' ' + o[1] + '번 곱한다'); });
  kz('Z1.pow', 'mul', 'v', function () { var b = pick([2, 3, 5, 'a', 'x']), m = ri(2, 5), n = ri(2, 5); b = typeof b === 'string' ? v(b) : b; return bq(b + sup(m) + ' × ' + b + sup(n) + ' = ' + b + sup('?'), m + n, '곱하면 지수를 더한다: ' + m + ' + ' + n); });
  kz('Z1.pow', 'pow', 'v', function () { var b = pick([2, 3, 'a', 'x']), m = ri(2, 4), n = ri(2, 3); b = typeof b === 'string' ? v(b) : b; return bq(par(b + sup(m)) + sup(n) + ' = ' + b + sup('?'), m * n, '거듭제곱의 거듭제곱은 지수를 곱한다: ' + m + ' × ' + n); });
  kz('Z1.pow', 'dvd', 'v', function () { var b = pick([2, 3, 5, 'a', 'x']), n = ri(2, 4), m = n + ri(1, 4); b = typeof b === 'string' ? v(b) : b; return bq(b + sup(m) + ' ÷ ' + b + sup(n) + ' = ' + b + sup('?'), m - n, '나누면 지수를 뺀다: ' + m + ' ' + M + ' ' + n); });
  kz('Z1.pow', 'cmp', 'c', function () { var o = pick([[2, 3, 3, 2], [2, 4, 4, 2], [2, 5, 5, 2], [3, 4, 4, 3], [2, 6, 6, 2], [10, 2, 2, 10], [3, 3, 5, 2]]); return cmp(E(pwm(o[0], o[1]), Math.pow(o[0], o[1])), E(pwm(o[2], o[3]), Math.pow(o[2], o[3])), pwm(o[0], o[1]) + ' = ' + Math.pow(o[0], o[1]) + ', ' + pwm(o[2], o[3]) + ' = ' + Math.pow(o[2], o[3])); });
  kz('Z1.pow', 'ox', 'o', OX([
    [Av + sup(2) + ' × ' + Av + sup(3) + ' = ' + Av + sup(5), 1, '곱하면 지수를 더한다'],
    [par(Av + sup(2)) + sup(3) + ' = ' + Av + sup(6), 1, '거듭제곱의 거듭제곱은 지수를 곱한다'],
    [par(Av + Bv) + sup(2) + ' = ' + Av + sup(2) + Bv + sup(2), 1, '곱의 거듭제곱은 각각 거듭제곱한다'],
    [pwm(2, 3) + ' 은 2 를 3번 곱한 수다', 1, '2 × 2 × 2 = 8'],
    [Av + sup(5) + ' ÷ ' + Av + sup(2) + ' = ' + Av + sup(3) + ' (' + Av + ' ≠ 0)', 1, '나누면 지수를 뺀다'],
    [Av + sup(2) + ' × ' + Av + sup(3) + ' = ' + Av + sup(6), 0, '곱하면 지수를 더한다: ' + Av + sup(5)],
    [par(Av + sup(2)) + sup(3) + ' = ' + Av + sup(5), 0, '지수를 곱한다: ' + Av + sup(6)],
    [pwm(2, 3) + ' = 6', 0, '2 × 2 × 2 = 8'],
    [Av + sup(2) + ' + ' + Av + sup(3) + ' = ' + Av + sup(5), 0, '지수법칙은 곱셈과 나눗셈에만 쓴다'],
    [Av + sup(6) + ' ÷ ' + Av + sup(2) + ' = ' + Av + sup(3) + ' (' + Av + ' ≠ 0)', 0, '나누면 지수를 뺀다: ' + Av + sup(4)]
  ]));

  // Z1 · 전개와 인수분해
  kz('Z1.fact', 'exc', 'v', function () { var a = nz(-5, 6), b = nz(-5, 6); if (a + b === 0) b = b + 1 || 1; return bq(par(poly([a, 1])) + par(poly([b, 1])) + ' = ' + X + sup(2) + ' + <i>?</i>' + X + zpm(a * b), a + b, X + ' 의 계수는 두 수의 합: ' + pn(a) + ' + ' + pn(b)); });
  kz('Z1.fact', 'exk', 'v', function () { var a = nz(-5, 6), b = nz(-5, 6); return vq('상수항', a * b, '상수항은 두 수의 곱: ' + pn(a) + ' × ' + pn(b), par(poly([a, 1])) + par(poly([b, 1])) + jo(Math.abs(b), ' 을', ' 를') + ' 전개한 식'); });
  kz('Z1.fact', 'fac', 'v', function () { var a = ri(1, 5), b = ri(1, 6); return bq(poly([a * b, a + b, 1]) + ' = ' + par(poly([a, 1])) + par(X + ' + <i>?</i>'), b, '곱이 ' + a * b + ', 합이 ' + (a + b) + ' 인 두 수는 ' + a + ', ' + b); });
  kz('Z1.fact', 'sqd', 'v', function () { var a = ri(1, 6); return bq(par(poly([a, 1])) + sup(2) + ' = ' + X + sup(2) + ' + <i>?</i>' + X + ' + ' + a * a, 2 * a, par(Av + ' + ' + Bv) + sup(2) + ' = ' + Av + sup(2) + ' + 2' + Av + Bv + ' + ' + Bv + sup(2)); });
  kz('Z1.fact', 'dsq', 'v', function () { var a = ri(2, 9); return bq(X + sup(2) + ' ' + M + ' ' + a * a + ' = ' + par(poly([a, 1])) + par(X + ' ' + M + ' <i>?</i>'), a, Av + sup(2) + ' ' + M + ' ' + Bv + sup(2) + ' = ' + par(Av + ' + ' + Bv) + par(Av + ' ' + M + ' ' + Bv)); });
  kz('Z1.fact', 'ox', 'o', OX([
    [par(X + ' + 1') + sup(2) + ' = ' + X + sup(2) + ' + 2' + X + ' + 1', 1, '가운데 항 2' + X + ' 가 생긴다'],
    [par(X + ' + 2') + par(X + ' ' + M + ' 2') + ' = ' + X + sup(2) + ' ' + M + ' 4', 1, '합과 차의 곱은 제곱의 차'],
    [X + sup(2) + ' + 5' + X + ' + 6 = ' + par(X + ' + 2') + par(X + ' + 3'), 1, '곱이 6, 합이 5 인 두 수는 2, 3'],
    [X + sup(2) + ' ' + M + ' 9 = ' + par(X + ' + 3') + par(X + ' ' + M + ' 3'), 1, '9 = ' + pwm(3, 2)],
    ['인수분해는 전개를 거꾸로 한 것이다', 1, '합으로 된 식을 곱으로 고친다'],
    [par(X + ' + 1') + sup(2) + ' = ' + X + sup(2) + ' + 1', 0, '가운데 항 2' + X + ' 가 빠졌다'],
    [par(X + ' + 3') + sup(2) + ' = ' + X + sup(2) + ' + 3' + X + ' + 9', 0, '가운데 항은 2 × 3 × ' + X + ' = 6' + X],
    [X + sup(2) + ' + 4 = ' + par(X + ' + 2') + sup(2), 0, par(X + ' + 2') + sup(2) + ' = ' + X + sup(2) + ' + 4' + X + ' + 4'],
    [X + sup(2) + ' + 5' + X + ' + 6 = ' + par(X + ' + 1') + par(X + ' + 6'), 0, '1 + 6 = 7 이라 ' + X + ' 의 계수가 맞지 않는다'],
    [par(X + ' ' + M + ' 2') + sup(2) + ' = ' + X + sup(2) + ' ' + M + ' 4', 0, X + sup(2) + ' ' + M + ' 4' + X + ' + 4']
  ]));

  // Z1 · 제곱근
  kz('Z1.sqrt', 'val', 'v', function () { var a = ri(2, 12); return vq(rt(a * a), a, a * a + ' = ' + pwm(a, 2)); });
  kz('Z1.sqrt', 'out', 'v', function () { var o = pick([[2, 2], [2, 3], [2, 5], [3, 2], [3, 3], [2, 7], [4, 2], [5, 2], [3, 5], [4, 3]]), a = o[0], b = o[1]; return bq(rt(a * a * b) + ' = <i>?</i>' + rt(b), a, a * a * b + ' = ' + pwm(a, 2) + ' × ' + b); });
  kz('Z1.sqrt', 'mul', 'v', function () { var o = pick([[2, 8, 4], [3, 12, 6], [2, 18, 6], [5, 20, 10], [3, 27, 9], [2, 32, 8], [6, 24, 12], [2, 50, 10]]); return vq(rt(o[0]) + ' × ' + rt(o[1]), o[2], rt(o[0] * o[1]) + ' = ' + o[2]); });
  kz('Z1.sqrt', 'cmp', 'c', function () { var n = ri(2, 6), d = pick([-2, -1, 1, 2]), k = n * n + d; return R() < .5 ? cmp(E(rt(k), Math.sqrt(k)), E(String(n), n), n + ' = ' + rt(n * n)) : cmp(E(String(n), n), E(rt(k), Math.sqrt(k)), n + ' = ' + rt(n * n)); });
  kz('Z1.sqrt', 'add', 'v', function () { var b = pick([2, 3, 5]), m = ri(2, 6), n = ri(1, 5); return bq(m + rt(b) + ' + ' + (n === 1 ? '' : n) + rt(b) + ' = <i>?</i>' + rt(b), m + n, rt(b) + ' 가 ' + m + '개와 ' + n + '개'); });
  kz('Z1.sqrt', 'ox', 'o', OX([
    ['9 의 제곱근은 3 과 ' + M + '3 이다', 1, pwm(3, 2) + ' = 9, ' + par(M + '3') + sup(2) + ' = 9'],
    [rt(2) + ' × ' + rt(3) + ' = ' + rt(6), 1, '근호 안의 수끼리 곱한다'],
    [rt(16) + ' = 4', 1, '16 = ' + pwm(4, 2)],
    ['2' + rt(3) + ' + 3' + rt(3) + ' = 5' + rt(3), 1, rt(3) + ' 가 2개와 3개'],
    [rt(5) + ' 는 2 보다 크고 3 보다 작다', 1, '4 &lt; 5 &lt; 9'],
    [rt(2) + ' + ' + rt(3) + ' = ' + rt(5), 0, '근호 안의 수가 다르면 더해서 합칠 수 없다'],
    [rt(9) + ' = ' + M + '3', 0, rt(9) + ' 는 양수인 제곱근 3'],
    [rt(8) + ' = 4', 0, rt(8) + ' = 2' + rt(2) + '. 4 = ' + rt(16)],
    [rt(4) + ' + ' + rt(9) + ' = ' + rt(13), 0, '2 + 3 = 5'],
    [rt(10) + ' 은 3 보다 작다', 0, '3 = ' + rt(9)]
  ]));

  // Z1 · 일차함수와 기울기
  kz('Z1.line', 'slope', 'v', function () { var m = nz(-3, 4), x1 = ri(-2, 2), dx = pick([1, 2, 3]), y1 = ri(-3, 4); return vq('기울기', m, X + ' 의 값이 ' + dx + ' 늘 때 ' + v('y') + ' 의 값은 ' + sg(m * dx) + ' 만큼 변한다', '두 점 ' + zpt(x1, y1) + ', ' + zpt(x1 + dx, y1 + m * dx) + jo(Math.abs(y1 + m * dx), ' 을', ' 를') + ' 지나는 직선'); });
  kz('Z1.line', 'yint', 'v', function () { var m = nz(-4, 5), b = nz(-7, 8); return R() < .5 ? vq(v('y') + '절편', b, X + ' = 0 일 때의 ' + v('y') + ' 의 값', '직선 ' + v('y') + ' = ' + poly([b, m])) : vq('기울기', m, X + ' 의 계수', '직선 ' + v('y') + ' = ' + poly([b, m])); });
  kz('Z1.line', 'val', 'v', function () { var m = nz(-3, 4), b = nz(-5, 6), x = nz(-2, 3); return vq(v('y'), m * x + b, m + ' × ' + pn(x) + zpm(b), v('y') + ' = ' + poly([b, m]) + ', ' + X + ' = ' + sg(x) + ' 일 때'); });
  kz('Z1.line', 'ox', 'o', OX([
    ['기울기가 양수인 직선은 오른쪽 위로 올라간다', 1, X + ' 가 커질 때 ' + v('y') + ' 도 커진다'],
    ['직선 ' + v('y') + ' = 2' + X + ' + 3 의 ' + v('y') + '절편은 3 이다', 1, X + ' = 0 일 때 ' + v('y') + ' = 3'],
    ['직선 ' + v('y') + ' = ' + M + X + ' + 1 은 오른쪽 아래로 내려간다', 1, '기울기 ' + M + '1 이 음수'],
    ['기울기가 같은 두 직선은 평행하거나 일치한다', 1, '기운 정도가 같다'],
    ['직선 ' + v('y') + ' = 3' + X + ' 는 원점을 지난다', 1, X + ' = 0 일 때 ' + v('y') + ' = 0'],
    ['직선 ' + v('y') + ' = 2' + X + ' + 3 의 기울기는 3 이다', 0, '기울기는 ' + X + ' 의 계수 2'],
    ['기울기가 음수인 직선은 오른쪽 위로 올라간다', 0, X + ' 가 커질 때 ' + v('y') + ' 는 작아진다'],
    ['직선 ' + v('y') + ' = 2' + X + ' + 3 은 점 (1, 4) 를 지난다', 0, '2 × 1 + 3 = 5'],
    ['직선 ' + v('y') + ' = ' + X + ' + 2 의 ' + X + '절편은 2 다', 0, v('y') + ' = 0 일 때 ' + X + ' = ' + M + '2'],
    ['기울기는 ' + X + ' 의 값의 증가량을 ' + v('y') + ' 의 값의 증가량으로 나눈 값이다', 0, v('y') + ' 의 값의 증가량을 ' + X + ' 의 값의 증가량으로 나눈다']
  ]));

  // Z1 · 이차방정식
  kz('Z1.quad', 'root', 'v', function () { var a = nz(-5, 6), b = nz(-5, 6); if (a === b) b = a + 2 || 2; var big = R() < .5; return vq('두 근 중 ' + (big ? '큰' : '작은') + ' 근', big ? Math.max(a, b) : Math.min(a, b), '괄호가 0 이 되는 값: ' + X + ' = ' + sg(a) + ' 또는 ' + X + ' = ' + sg(b), par(poly([-a, 1])) + par(poly([-b, 1])) + ' = 0'); });
  kz('Z1.quad', 'sq', 'v', function () { var a = ri(2, 9), pos = R() < .5; return vq((pos ? '양수' : '음수') + '인 근', pos ? a : -a, X + ' = ' + a + ' 또는 ' + X + ' = ' + sg(-a), X + sup(2) + ' = ' + a * a); });
  kz('Z1.quad', 'fac', 'v', function () { var a = ri(1, 4), b = ri(a + 1, a + 3); return vq('두 근 중 큰 근', b, par(poly([-a, 1])) + par(poly([-b, 1])) + ' = 0', poly([a * b, -(a + b), 1]) + ' = 0'); });
  kz('Z1.quad', 'ox', 'o', OX([
    [v('A') + v('B') + ' = 0 이면 ' + v('A') + ' = 0 또는 ' + v('B') + ' = 0 이다', 1, '곱해서 0 이면 둘 중 하나는 0'],
    [X + ' = 3 은 ' + X + sup(2) + ' = 9 의 근이다', 1, pwm(3, 2) + ' = 9'],
    [X + sup(2) + ' = 4 의 근은 2 와 ' + M + '2 다', 1, '제곱해서 4 가 되는 수는 둘'],
    [par(X + ' ' + M + ' 1') + par(X + ' + 2') + ' = 0 의 근은 1 과 ' + M + '2 다', 1, '괄호가 0 이 되는 값'],
    [X + sup(2) + ' = 9 의 근은 3 뿐이다', 0, M + '3 도 근이다'],
    [par(X + ' ' + M + ' 1') + par(X + ' + 2') + ' = 0 의 근은 ' + M + '1 과 2 다', 0, '부호가 반대다: 1 과 ' + M + '2'],
    [X + sup(2) + ' ' + M + ' 5' + X + ' = 0 의 근은 5 뿐이다', 0, X + par(X + ' ' + M + ' 5') + ' = 0 이므로 0 도 근이다'],
    [par(X + ' ' + M + ' 2') + sup(2) + ' = 0 의 근은 2 와 ' + M + '2 다', 0, '근은 2 하나(중근)'],
    [X + ' = 1 은 ' + X + sup(2) + ' + ' + X + ' = 3 의 근이다', 0, '1 + 1 = 2']
  ]));

  // Z1 · 이차함수의 그래프
  kz('Z1.para', 'min', 'v', function () { var p = nz(-4, 5), q = nz(-6, 7), up = R() < .6; return vq(up ? '최솟값' : '최댓값', q, X + ' = ' + sg(p) + ' 일 때 괄호가 0 이 된다', v('y') + ' = ' + (up ? '' : M) + par(poly([-p, 1])) + sup(2) + zpm(q)); });
  kz('Z1.para', 'vx', 'v', function () { var p = nz(-5, 6), q = nz(-6, 7), wx = R() < .6; return vq('꼭짓점의 ' + (wx ? X : v('y')) + '좌표', wx ? p : q, '꼭짓점은 ' + zpt(p, q), v('y') + ' = ' + par(poly([-p, 1])) + sup(2) + zpm(q)); });
  kz('Z1.para', 'ox', 'o', OX([
    [v('y') + ' = ' + X + sup(2) + ' 의 그래프는 아래로 볼록하다', 1, X + sup(2) + ' 의 계수가 양수'],
    [v('y') + ' = ' + M + X + sup(2) + ' 의 그래프는 위로 볼록하다', 1, X + sup(2) + ' 의 계수가 음수'],
    [v('y') + ' = ' + par(X + ' ' + M + ' 1') + sup(2) + ' + 2 의 꼭짓점은 (1, 2) 다', 1, X + ' = 1 일 때 괄호가 0'],
    [v('y') + ' = ' + X + sup(2) + ' + 3 의 최솟값은 3 이다', 1, X + sup(2) + ' 은 0 이상'],
    [v('y') + ' = ' + X + sup(2) + ' 의 그래프는 ' + v('y') + '축에 대하여 대칭이다', 1, X + ' 와 ' + M + X + ' 에서 값이 같다'],
    [v('y') + ' = ' + par(X + ' + 1') + sup(2) + ' 의 꼭짓점의 ' + X + '좌표는 1 이다', 0, X + ' = ' + M + '1 일 때 괄호가 0'],
    [v('y') + ' = ' + M + X + sup(2) + ' + 4 의 최솟값은 4 다', 0, '위로 볼록하므로 4 는 최댓값'],
    [v('y') + ' = ' + X + sup(2) + ' 의 그래프는 점 (2, 2) 를 지난다', 0, pwm(2, 2) + ' = 4'],
    [v('y') + ' = 2' + X + sup(2) + ' 의 그래프는 위로 볼록하다', 0, X + sup(2) + ' 의 계수가 양수이면 아래로 볼록'],
    [v('y') + ' = ' + par(X + ' ' + M + ' 3') + sup(2) + ' + 1 의 최솟값은 3 이다', 0, '최솟값은 1. 3 은 꼭짓점의 ' + X + '좌표']
  ]));

  // Z1 · 피타고라스 정리와 삼각비
  kz('Z1.trig', 'py', 'v', function () { var o = pick([[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17]]); return R() < .6 ? vq('빗변의 길이', o[2], pwm(o[0], 2) + ' + ' + pwm(o[1], 2) + ' = ' + o[2] * o[2] + ' = ' + pwm(o[2], 2), '직각을 낀 두 변의 길이가 ' + o[0] + ', ' + o[1] + ' 인 직각삼각형') : vq('나머지 한 변의 길이', o[1], pwm(o[2], 2) + ' ' + M + ' ' + pwm(o[0], 2) + ' = ' + o[1] * o[1] + ' = ' + pwm(o[1], 2), '빗변의 길이가 ' + o[2] + ', 다른 한 변의 길이가 ' + o[0] + ' 인 직각삼각형'); });
  kz('Z1.trig', 'val', 'v', function () { var o = pick(['sin 30°', 'cos 60°', 'tan 45°']); return o === 'tan 45°' ? vq(o, 1, '직각을 낀 두 변의 길이가 같다') : bq(o + ' = ' + fr(1, '?'), 2, o + ' = ' + fr(1, 2)); });
  kz('Z1.trig', 'cmp', 'c', function () { var o = pick([['sin 30°', .5, 'sin 60°', .866, 'sin 30° = ' + fr(1, 2) + ', sin 60° = ' + fr(rt(3), 2)], ['cos 30°', .866, 'cos 60°', .5, 'cos 30° = ' + fr(rt(3), 2) + ', cos 60° = ' + fr(1, 2)], ['sin 30°', .5, 'cos 60°', .5, '둘 다 ' + fr(1, 2)], ['tan 45°', 1, 'sin 30°', .5, 'tan 45° = 1, sin 30° = ' + fr(1, 2)], ['sin 45°', .7071, 'cos 45°', .7071, '둘 다 ' + fr(rt(2), 2)], ['tan 45°', 1, 'cos 60°', .5, 'tan 45° = 1, cos 60° = ' + fr(1, 2)]]); return R() < .5 ? cmp(E(o[0], o[1]), E(o[2], o[3]), o[4]) : cmp(E(o[2], o[3]), E(o[0], o[1]), o[4]); });
  kz('Z1.trig', 'side', 'v', function () { var k = ri(2, 9); return vq('30° 인 각의 대변의 길이', k, 2 * k + ' × sin 30° = ' + 2 * k + ' × ' + fr(1, 2), '빗변의 길이가 ' + 2 * k + ' 이고 한 예각의 크기가 30° 인 직각삼각형'); });

  // Z1 · 경우의 수와 확률
  kz('Z1.prob', 'cases', 'v', function () { var o = pick([['짝수의 눈', 3, '2, 4, 6'], ['홀수의 눈', 3, '1, 3, 5'], ['3 의 배수의 눈', 2, '3, 6'], ['4 이상의 눈', 3, '4, 5, 6'], ['6 의 약수의 눈', 4, '1, 2, 3, 6'], ['소수의 눈', 3, '2, 3, 5'], ['2 이하의 눈', 2, '1, 2'], ['5 이상의 눈', 2, '5, 6']]); return vq('경우의 수', o[1], o[2], '주사위 1개를 던질 때 ' + o[0] + '이 나오는'); });
  kz('Z1.prob', 'pr', 'v', function () { var o = pick([['동전 1개를 던질 때 앞면이 나올', 2, '2가지 가운데 1가지'], ['주사위 1개를 던질 때 3 의 배수의 눈이 나올', 3, '6가지 가운데 2가지: ' + fr(2, 6)], ['주사위 1개를 던질 때 짝수의 눈이 나올', 2, '6가지 가운데 3가지: ' + fr(3, 6)], ['주사위 1개를 던질 때 1 의 눈이 나올', 6, '6가지 가운데 1가지'], ['주사위 1개를 던질 때 5 이상의 눈이 나올', 3, '6가지 가운데 2가지: ' + fr(2, 6)]]); return bq('확률 = ' + fr(1, '?'), o[1], o[2], o[0]); });
  kz('Z1.prob', 'bag', 'v', function () { var r = ri(1, 4), b = ri(1, 4), n = r + b; return bq('확률 = ' + fr('?', n), r, '공 ' + n + '개 가운데 빨간 공 ' + r + '개', '빨간 공 ' + r + '개, 파란 공 ' + b + '개가 든 주머니에서 공 1개를 꺼낼 때 빨간 공이 나올'); });
  kz('Z1.prob', 'ox', 'o', OX([
    ['확률은 0 이상 1 이하의 수다', 1, '일어나는 경우의 수는 모든 경우의 수를 넘지 못한다'],
    ['반드시 일어나는 일의 확률은 1 이다', 1, '모든 경우가 그 일이다'],
    ['절대로 일어나지 않는 일의 확률은 0 이다', 1, '그 일이 일어나는 경우가 없다'],
    ['어떤 일이 일어날 확률이 ' + fr(1, 4) + ' 이면 일어나지 않을 확률은 ' + fr(3, 4) + ' 이다', 1, '1 ' + M + ' ' + fr(1, 4)],
    ['주사위 1개를 던질 때 일어날 수 있는 모든 경우의 수는 6 이다', 1, '1 부터 6 까지'],
    ['주사위 1개를 던질 때 7 의 눈이 나올 확률은 ' + fr(1, 6) + ' 이다', 0, '7 의 눈은 없으므로 0'],
    ['확률이 2 인 일도 있다', 0, '확률은 1 을 넘지 못한다'],
    ['동전 1개를 던질 때 앞면이 나올 확률은 1 이다', 0, '2가지 가운데 1가지이므로 ' + fr(1, 2)],
    ['서로 다른 동전 2개를 던질 때 일어날 수 있는 모든 경우의 수는 2 다', 0, '2 × 2 = 4'],
    ['어떤 일이 일어날 확률이 ' + fr(1, 3) + ' 이면 일어나지 않을 확률도 ' + fr(1, 3) + ' 이다', 0, '1 ' + M + ' ' + fr(1, 3) + ' = ' + fr(2, 3)]
  ]));

  // Z1 · 평균과 분산
  kz('Z1.stat', 'mean', 'v', function () { var m = ri(3, 8), d = pick([[-1, 0, 1], [-2, 0, 2], [-2, 1, 1], [-1, -1, 2], [-3, 1, 2], [-2, -1, 1, 2], [-1, -1, 1, 1], [-3, 0, 1, 2]]), a = d.map(function (x) { return m + x; }); return vq('평균', m, '합 ' + m * a.length + jo(m * a.length, ' 을', ' 를') + ' 개수 ' + a.length + ' 로 나눈다', '자료 ' + a.join(', ')); });
  kz('Z1.stat', 'dev', 'v', function () { var m = ri(4, 9), d = nz(-4, 5); return vq('편차', d, '편차 = 변량 ' + M + ' 평균 = ' + (m + d) + ' ' + M + ' ' + m, '평균이 ' + m + ' 인 자료에서 변량 ' + (m + d) + ' 의'); });
  kz('Z1.stat', 'var', 'v', function () { var d = pick([[-1, 1], [-2, 2], [-3, 3], [-1, -1, 2], [-2, 1, 1], [-3, 0, 3], [-2, -2, 4], [-1, -1, 1, 1], [-2, -2, 2, 2], [-2, 0, 0, 2], [-3, -1, 1, 3], [-2, -1, 0, 1, 2]]), s2 = d.map(function (x) { return x * x; }), tot = s2.reduce(function (p, c) { return p + c; }, 0); return vq('분산', tot / d.length, '편차의 제곱 ' + s2.join(', ') + ' 의 평균', '편차가 ' + d.map(sg).join(', ') + ' 인 자료의'); });
  kz('Z1.stat', 'ox', 'o', OX([
    ['편차의 합은 항상 0 이다', 1, '평균보다 큰 만큼과 작은 만큼이 같다'],
    ['분산은 편차의 제곱의 평균이다', 1, '분산의 뜻'],
    ['표준편차는 분산의 양의 제곱근이다', 1, '표준편차의 뜻'],
    ['자료가 평균 가까이에 모여 있을수록 분산이 작다', 1, '편차의 크기가 작다'],
    ['변량이 평균보다 크면 편차는 양수다', 1, '편차 = 변량 ' + M + ' 평균'],
    ['분산은 편차의 평균이다', 0, '편차의 평균은 늘 0. 제곱해서 평균을 낸다'],
    ['분산이 4 이면 표준편차는 16 이다', 0, '표준편차는 ' + rt(4) + ' = 2'],
    ['자료 2, 4, 6 의 평균은 6 이다', 0, fr(12, 3) + ' = 4'],
    ['편차는 평균에서 변량을 뺀 값이다', 0, '변량에서 평균을 뺀다'],
    ['자료가 넓게 흩어져 있을수록 분산이 작다', 0, '흩어질수록 분산이 크다']
  ]));

  // Z2 공통수학1 · 나머지정리와 인수정리
  kz('Z2.rem', 'rv', 'v', function () { var a = pick([-2, -1, 1, 2]), c = [nz(-5, 6), nz(-3, 4), 1]; return vq('나머지', pv(c, a), v('f') + par(sg(a)) + ' = ' + pwm(pn(a), 2) + (c[1] < 0 ? ' ' + M + ' ' : ' + ') + (Math.abs(c[1]) === 1 ? '' : Math.abs(c[1]) + ' × ') + pn(a) + zpm(c[0]), '다항식 ' + v('f') + par(X) + ' = ' + poly(c) + jo(Math.abs(c[0]), ' 을', ' 를') + ' ' + poly([-a, 1]) + ' 로 나누었을 때의'); });
  kz('Z2.rem', 'fz', 'v', function () { var a = pick([-2, -1, 1, 2]); return vq(v('f') + par(sg(a)), 0, '인수정리: 나누어떨어지면 ' + X + ' = ' + sg(a) + ' 일 때의 값이 0', '다항식 ' + v('f') + par(X) + ' 가 ' + poly([-a, 1]) + ' 로 나누어떨어질 때'); });
  kz('Z2.rem', 'ox', 'o', OX([
    ['다항식 ' + v('f') + par(X) + ' 를 ' + X + ' ' + M + ' 1 로 나눈 나머지는 ' + v('f') + '(1) 이다', 1, '나머지정리'],
    [v('f') + '(2) = 0 이면 ' + v('f') + par(X) + ' 는 ' + X + ' ' + M + ' 2 로 나누어떨어진다', 1, '인수정리'],
    ['다항식 ' + v('f') + par(X) + ' 를 ' + X + ' + 1 로 나눈 나머지는 ' + v('f') + par(M + '1') + ' 이다', 1, X + ' + 1 = 0 이 되는 값은 ' + M + '1'],
    ['일차식으로 나눈 나머지는 상수다', 1, '나머지의 차수는 나누는 식의 차수보다 낮다'],
    ['다항식 ' + v('f') + par(X) + ' 를 ' + X + ' + 1 로 나눈 나머지는 ' + v('f') + '(1) 이다', 0, X + ' + 1 = 0 이 되는 값 ' + M + '1 을 넣는다'],
    [v('f') + '(2) = 0 이면 ' + v('f') + par(X) + ' 는 ' + X + ' + 2 로 나누어떨어진다', 0, X + ' ' + M + ' 2 로 나누어떨어진다'],
    [X + sup(2) + ' + 1 을 ' + X + ' ' + M + ' 1 로 나눈 나머지는 1 이다', 0, pwm(1, 2) + ' + 1 = 2'],
    [v('f') + '(3) = 5 이면 ' + v('f') + par(X) + ' 는 ' + X + ' ' + M + ' 3 으로 나누어떨어진다', 0, '나머지가 5 다']
  ]));

  // Z2 · 판별식, 근과 계수의 관계
  kz('Z2.disc', 'sum', 'v', function () { var a = nz(-5, 6), b = nz(-5, 6); if (a + b === 0) b = b + 1 || 1; return vq('두 근의 합', a + b, '두 근의 합은 ' + M + fr(v('b'), v('a')) + ' = ' + sg(a + b), poly([a * b, -(a + b), 1]) + ' = 0'); });
  kz('Z2.disc', 'prod', 'v', function () { var a = nz(-5, 6), b = nz(-5, 6); return vq('두 근의 곱', a * b, '두 근의 곱은 ' + fr(v('c'), v('a')) + ' = ' + sg(a * b), poly([a * b, -(a + b), 1]) + ' = 0'); });
  kz('Z2.disc', 'dv', 'v', function () { var b = pick([2, 3, 4, 5, 6]), c = ri(1, 6); return vq(v('D'), b * b - 4 * c, v('D') + ' = ' + v('b') + sup(2) + ' ' + M + ' 4' + v('a') + v('c') + ' = ' + b * b + ' ' + M + ' ' + 4 * c, poly([c, b, 1]) + ' = 0 의 판별식'); });
  kz('Z2.disc', 'dbl', 'v', function () { var k = ri(1, 6); return vq(v('k'), k * k, v('D') + ' = ' + 4 * k * k + ' ' + M + ' 4' + v('k') + ' = 0', poly([0, 2 * k, 1]) + ' + ' + v('k') + ' = 0 이 중근을 가질 때'); });
  kz('Z2.disc', 'ox', 'o', OX([
    [v('D') + ' &gt; 0 이면 서로 다른 두 실근을 가진다', 1, '그래프가 ' + X + '축과 두 점에서 만난다'],
    [v('D') + ' = 0 이면 중근을 가진다', 1, '그래프가 ' + X + '축에 접한다'],
    [v('D') + ' &lt; 0 이면 실근을 갖지 않는다', 1, '그래프가 ' + X + '축과 만나지 않는다'],
    [X + sup(2) + ' ' + M + ' 3' + X + ' + 2 = 0 의 두 근의 합은 3 이다', 1, M + par(M + '3') + ' = 3'],
    [X + sup(2) + ' + 2' + X + ' + 1 = 0 은 중근을 가진다', 1, v('D') + ' = 4 ' + M + ' 4 = 0'],
    [v('D') + ' &lt; 0 이면 서로 다른 두 실근을 가진다', 0, '실근이 없다'],
    [X + sup(2) + ' ' + M + ' 3' + X + ' + 2 = 0 의 두 근의 합은 ' + M + '3 이다', 0, '합은 ' + M + fr(v('b'), v('a')) + ' = 3'],
    [X + sup(2) + ' ' + M + ' 3' + X + ' + 2 = 0 의 두 근의 곱은 3 이다', 0, '곱은 ' + fr(v('c'), v('a')) + ' = 2'],
    [X + sup(2) + ' + ' + X + ' + 1 = 0 은 서로 다른 두 실근을 가진다', 0, v('D') + ' = 1 ' + M + ' 4 &lt; 0'],
    ['판별식은 ' + v('b') + sup(2) + ' + 4' + v('a') + v('c') + ' 다', 0, v('b') + sup(2) + ' ' + M + ' 4' + v('a') + v('c')]
  ]));

  // Z2 · 이차부등식
  kz('Z2.qineq', 'cnt', 'v', function () { var a = ri(-3, 3), w = ri(2, 5), eq = R() < .4; return vq('정수 ' + X + ' 의 개수', eq ? w + 1 : w - 1, sg(a) + (eq ? ' ≤ ' : ' &lt; ') + X + (eq ? ' ≤ ' : ' &lt; ') + sg(a + w), zf(a) + zf(a + w) + (eq ? ' ≤ 0' : ' &lt; 0') + ' 을 만족시키는'); });
  kz('Z2.qineq', 'end', 'v', function () { var a = ri(-4, 3), w = ri(1, 5), big = R() < .5; return bq(big ? '해: ' + sg(a) + ' &lt; ' + X + ' &lt; ?' : '해: ? &lt; ' + X + ' &lt; ' + sg(a + w), big ? a + w : a, '0 보다 작으면 두 근 사이', zf(a) + zf(a + w) + ' &lt; 0'); });
  kz('Z2.qineq', 'ox', 'o', OX([
    [par(X + ' ' + M + ' 1') + par(X + ' ' + M + ' 3') + ' &lt; 0 의 해는 1 &lt; ' + X + ' &lt; 3 이다', 1, '0 보다 작으면 두 근 사이'],
    [par(X + ' ' + M + ' 1') + par(X + ' ' + M + ' 3') + ' &gt; 0 의 해는 ' + X + ' &lt; 1 또는 ' + X + ' &gt; 3 이다', 1, '0 보다 크면 두 근의 바깥쪽'],
    [X + sup(2) + ' ≥ 0 은 모든 실수 ' + X + ' 에 대하여 성립한다', 1, '실수의 제곱은 0 이상'],
    [X + sup(2) + ' &lt; 4 의 해는 ' + M + '2 &lt; ' + X + ' &lt; 2 다', 1, par(X + ' + 2') + par(X + ' ' + M + ' 2') + ' &lt; 0'],
    [par(X + ' ' + M + ' 1') + par(X + ' ' + M + ' 3') + ' &gt; 0 의 해는 1 &lt; ' + X + ' &lt; 3 이다', 0, '0 보다 크면 두 근의 바깥쪽'],
    [X + sup(2) + ' &lt; 0 을 만족시키는 실수 ' + X + ' 가 있다', 0, '실수의 제곱은 0 이상'],
    [X + sup(2) + ' &gt; 4 의 해는 ' + X + ' &gt; 2 다', 0, X + ' &lt; ' + M + '2 일 때도 성립한다'],
    [par(X + ' + 1') + par(X + ' ' + M + ' 2') + ' &lt; 0 의 해는 ' + M + '2 &lt; ' + X + ' &lt; 1 이다', 0, '두 근은 ' + M + '1 과 2: ' + M + '1 &lt; ' + X + ' &lt; 2']
  ]));

  // Z2 · 절댓값이 있는 방정식과 부등식
  kz('Z2.abs', 'val', 'v', function () { var a = ri(1, 9), b = ri(1, 9); if (a === b) b = a + 2; return R() < .4 ? vq('|' + sg(-a) + '|', a, '0 에서 ' + sg(-a) + ' 까지의 거리') : vq('|' + a + ' ' + M + ' ' + b + '|', Math.abs(a - b), a + ' 와 ' + b + ' 사이의 거리'); });
  kz('Z2.abs', 'eq', 'v', function () { var a = nz(-4, 5), k = ri(1, 5), big = R() < .5; return vq('두 근 중 ' + (big ? '큰' : '작은') + ' 근', big ? a + k : a - k, sg(a) + ' 에서 거리가 ' + k + ' 인 수: ' + sg(a - k) + ', ' + sg(a + k), '|' + poly([-a, 1]) + '| = ' + k); });
  kz('Z2.abs', 'cnt', 'v', function () { var k = ri(1, 4), a = nz(-3, 4), eq = R() < .4; return vq('정수 ' + X + ' 의 개수', eq ? 2 * k + 1 : 2 * k - 1, sg(a - k) + (eq ? ' ≤ ' : ' &lt; ') + X + (eq ? ' ≤ ' : ' &lt; ') + sg(a + k), '|' + poly([-a, 1]) + '|' + (eq ? ' ≤ ' : ' &lt; ') + k + jo(k, ' 을', ' 를') + ' 만족시키는'); });
  kz('Z2.abs', 'cmp', 'c', function () { var a = ri(1, 9), b = ri(1, 9); return R() < .5 ? cmp(E('|' + sg(-a) + '|', a), E(String(b), b), '|' + sg(-a) + '| = ' + a) : cmp(E('|' + sg(-a) + '|', a), E('|' + b + '|', b), '절댓값은 0 에서 떨어진 거리'); });

  // Z2 · 경우의 수
  kz('Z2.count', 'fac', 'v', function () { var n = ri(2, 5); return vq(n + '!', [0, 1, 2, 6, 24, 120][n], n + ' 부터 1 까지 모두 곱한다'); });
  kz('Z2.count', 'perm', 'v', function () { var n = ri(3, 6), r = 2; return vq('<sub>' + n + '</sub>P<sub>' + r + '</sub>', n * (n - 1), n + ' × ' + (n - 1)); });
  kz('Z2.count', 'comb', 'v', function () { var n = ri(3, 6); return vq('<sub>' + n + '</sub>C<sub>2</sub>', n * (n - 1) / 2, fr(n + ' × ' + (n - 1), '2 × 1')); });
  kz('Z2.count', 'rule', 'v', function () { var a = ri(2, 5), b = ri(2, 4); return R() < .5 ? vq('경우의 수', a * b, '두 가지를 모두 고르므로 곱한다: ' + a + ' × ' + b, '김밥 ' + a + '종류와 음료 ' + b + '종류에서 하나씩 고르는') : vq('경우의 수', a + b, '둘 가운데 하나만 고르므로 더한다: ' + a + ' + ' + b, '빵 ' + a + '종류와 과자 ' + b + '종류 가운데 하나만 고르는'); });
  kz('Z2.count', 'cmp', 'c', function () { var n = ri(4, 6); return R() < .5 ? cmp(E('<sub>' + n + '</sub>P<sub>2</sub>', n * (n - 1)), E('<sub>' + n + '</sub>C<sub>2</sub>', n * (n - 1) / 2), '순서를 따지는 순열이 더 많다') : cmp(E('<sub>' + n + '</sub>C<sub>1</sub>', n), E('<sub>' + n + '</sub>C<sub>' + (n - 1) + '</sub>', n), n + '개에서 1개를 고르는 것은 ' + (n - 1) + '개를 남기는 것과 같다'); });

  // Z3 공통수학2 · 두 점 사이의 거리와 직선
  kz('Z3.coord', 'dist', 'v', function () { var o = pick([[3, 4, 5], [4, 3, 5], [6, 8, 10], [8, 6, 10]]), x = ri(-2, 2), y = ri(-2, 2), sx = pick([1, -1]); return vq('두 점 사이의 거리', o[2], rt(pwm(o[0], 2) + ' + ' + pwm(o[1], 2)) + ' = ' + rt(o[2] * o[2]), '두 점 ' + zpt(x, y) + ', ' + zpt(x + sx * o[0], y + o[1])); });
  kz('Z3.coord', 'par', 'v', function () { var m = nz(-4, 5), b = nz(-5, 6); return vq('기울기', m, '평행한 두 직선은 기울기가 같다', '직선 ' + v('y') + ' = ' + poly([b, m]) + ' 에 평행한 직선의'); });
  kz('Z3.coord', 'perp', 'v', function () { var m = ri(2, 5), b = nz(-5, 6); return R() < .5 ? bq('기울기 = ' + M + fr(1, '?'), m, '수직인 두 직선의 기울기의 곱은 ' + M + '1', '직선 ' + v('y') + ' = ' + poly([b, m]) + ' 에 수직인 직선의') : vq('기울기', -1, '곱해서 ' + M + '1 이 되는 수', '직선 ' + v('y') + ' = ' + poly([b, 1]) + ' 에 수직인 직선의'); });
  kz('Z3.coord', 'mid', 'v', function () { var a = ri(-4, 4), d = ri(1, 4), y1 = ri(-3, 3), y2 = y1 + 2 * ri(0, 3); return vq('중점의 ' + X + '좌표', a + d, fr(sg(a) + ' + ' + pn(a + 2 * d), 2), '두 점 ' + zpt(a, y1) + ', ' + zpt(a + 2 * d, y2) + jo(Math.abs(y2), ' 을', ' 를') + ' 이은 선분의'); });

  // Z3 · 원의 방정식
  kz('Z3.circ', 'rad', 'v', function () { var r = ri(2, 9); return vq('반지름의 길이', r, r * r + ' = ' + pwm(r, 2), '원 ' + X + sup(2) + ' + ' + v('y') + sup(2) + ' = ' + r * r + ' 의'); });
  kz('Z3.circ', 'cen', 'v', function () { var a = nz(-5, 6), b = nz(-5, 6), r = ri(1, 5), wx = R() < .5; return vq('중심의 ' + (wx ? X : v('y')) + '좌표', wx ? a : b, '괄호 안을 0 으로 만드는 수: 중심 ' + zpt(a, b), '원 ' + par(poly([-a, 1])) + sup(2) + ' + ' + par(poly([-b, 1], v('y'))) + sup(2) + ' = ' + r * r + ' 의'); });
  kz('Z3.circ', 'ox', 'o', OX([
    ['원 ' + X + sup(2) + ' + ' + v('y') + sup(2) + ' = 9 의 반지름의 길이는 3 이다', 1, '9 = ' + pwm(3, 2)],
    ['원 ' + par(X + ' ' + M + ' 1') + sup(2) + ' + ' + par(v('y') + ' ' + M + ' 2') + sup(2) + ' = 4 의 중심은 (1, 2) 다', 1, '괄호 안을 0 으로 만드는 수'],
    ['원 ' + X + sup(2) + ' + ' + v('y') + sup(2) + ' = 1 의 중심은 원점이다', 1, '중심 (0, 0), 반지름의 길이 1'],
    ['점 (3, 4) 는 원 ' + X + sup(2) + ' + ' + v('y') + sup(2) + ' = 25 위에 있다', 1, '9 + 16 = 25'],
    ['원 ' + X + sup(2) + ' + ' + v('y') + sup(2) + ' = 9 의 반지름의 길이는 9 다', 0, '9 는 반지름의 길이의 제곱'],
    ['원 ' + par(X + ' + 1') + sup(2) + ' + ' + v('y') + sup(2) + ' = 4 의 중심은 (1, 0) 이다', 0, X + ' + 1 = 0 이 되는 수는 ' + M + '1'],
    ['점 (1, 1) 은 원 ' + X + sup(2) + ' + ' + v('y') + sup(2) + ' = 4 위에 있다', 0, '1 + 1 = 2'],
    ['원 ' + X + sup(2) + ' + ' + v('y') + sup(2) + ' = 16 의 지름의 길이는 4 다', 0, '반지름의 길이가 4, 지름의 길이는 8']
  ]));

  // Z3 · 평행이동과 대칭이동
  kz('Z3.move', 'shift', 'v', function () { var x = nz(-4, 5), y = nz(-4, 5), p = nz(-4, 5), wx = R() < .5; return vq('옮긴 점의 ' + (wx ? X : v('y')) + '좌표', wx ? x + p : y + p, (wx ? sg(x) : sg(y)) + (p < 0 ? ' ' + M + ' ' + (-p) : ' + ' + p), '점 ' + zpt(x, y) + jo(Math.abs(y), ' 을', ' 를') + ' ' + (wx ? X : v('y')) + '축의 방향으로 ' + sg(p) + ' 만큼 평행이동할 때'); });
  kz('Z3.move', 'sym', 'v', function () { var x = nz(-5, 6), y = nz(-5, 6), o = pick([[X + '축', 1, y, -y, v('y') + '좌표의 부호만 바뀐다'], [v('y') + '축', 0, x, -x, X + '좌표의 부호만 바뀐다'], ['원점', 0, x, -x, '두 좌표의 부호가 모두 바뀐다'], ['원점', 1, y, -y, '두 좌표의 부호가 모두 바뀐다'], ['직선 ' + v('y') + ' = ' + X, 0, x, y, '두 좌표를 서로 바꾼다']]); return vq('옮긴 점의 ' + (o[1] ? v('y') : X) + '좌표', o[3], o[4], '점 ' + zpt(x, y) + jo(Math.abs(y), ' 을', ' 를') + ' ' + o[0] + '에 대하여 대칭이동할 때'); });
  kz('Z3.move', 'ox', 'o', OX([
    ['점 (2, 3) 을 ' + X + '축에 대하여 대칭이동하면 (2, ' + M + '3) 이다', 1, v('y') + '좌표의 부호만 바뀐다'],
    ['점 (2, 3) 을 원점에 대하여 대칭이동하면 (' + M + '2, ' + M + '3) 이다', 1, '두 좌표의 부호가 모두 바뀐다'],
    ['점 (2, 3) 을 직선 ' + v('y') + ' = ' + X + ' 에 대하여 대칭이동하면 (3, 2) 다', 1, '두 좌표를 서로 바꾼다'],
    [v('y') + ' = ' + X + sup(2) + ' 의 그래프를 ' + v('y') + '축의 방향으로 3 만큼 평행이동하면 ' + v('y') + ' = ' + X + sup(2) + ' + 3 이다', 1, v('y') + ' 대신 ' + v('y') + ' ' + M + ' 3'],
    ['평행이동해도 도형의 모양과 크기는 그대로다', 1, '자리만 바뀐다'],
    ['점 (2, 3) 을 ' + v('y') + '축에 대하여 대칭이동하면 (2, ' + M + '3) 이다', 0, X + '좌표의 부호가 바뀐다: (' + M + '2, 3)'],
    [v('y') + ' = ' + X + sup(2) + ' 의 그래프를 ' + X + '축의 방향으로 2 만큼 평행이동하면 ' + v('y') + ' = ' + par(X + ' + 2') + sup(2) + ' 이다', 0, X + ' 대신 ' + X + ' ' + M + ' 2: ' + v('y') + ' = ' + par(X + ' ' + M + ' 2') + sup(2)],
    ['점 (1, 2) 를 ' + X + '축의 방향으로 3 만큼 평행이동하면 (1, 5) 다', 0, X + '좌표에 더한다: (4, 2)'],
    ['점 (2, 3) 을 원점에 대하여 대칭이동하면 (3, 2) 다', 0, '(' + M + '2, ' + M + '3)']
  ]));

  // Z3 · 집합
  kz('Z3.set', 'un', 'v', function () { var a = ri(3, 8), b = ri(3, 8), c = ri(1, Math.min(a, b) - 1); return R() < .6 ? vq(v('n') + par(v('A') + ' ∪ ' + v('B')), a + b - c, a + ' + ' + b + ' ' + M + ' ' + c, v('n') + par(v('A')) + ' = ' + a + ', ' + v('n') + par(v('B')) + ' = ' + b + ', ' + v('n') + par(v('A') + ' ∩ ' + v('B')) + ' = ' + c) : vq(v('n') + par(v('A') + ' ∩ ' + v('B')), c, a + ' + ' + b + ' ' + M + ' ' + (a + b - c), v('n') + par(v('A')) + ' = ' + a + ', ' + v('n') + par(v('B')) + ' = ' + b + ', ' + v('n') + par(v('A') + ' ∪ ' + v('B')) + ' = ' + (a + b - c)); });
  kz('Z3.set', 'sub', 'v', function () { var n = ri(1, 5); return vq('부분집합의 개수', Math.pow(2, n), '원소마다 넣거나 빼거나 2가지: ' + pwm(2, n), '원소가 ' + n + '개인 집합의'); });
  kz('Z3.set', 'cnt', 'v', function () { var o = pick([['6 의 약수', 4, '1, 2, 3, 6'], ['10 보다 작은 소수', 4, '2, 3, 5, 7'], ['8 의 약수', 4, '1, 2, 4, 8'], ['10 이하의 짝수인 자연수', 5, '2, 4, 6, 8, 10'], ['5 보다 작은 자연수', 4, '1, 2, 3, 4'], ['12 의 약수', 6, '1, 2, 3, 4, 6, 12'], ['10 이하의 3 의 배수인 자연수', 3, '3, 6, 9']]); return vq(v('n') + par(v('A')), o[1], '원소는 ' + o[2], '집합 ' + v('A') + ' 의 원소가 ' + o[0] + ' 전체일 때'); });
  kz('Z3.set', 'ox', 'o', OX([
    ['공집합은 모든 집합의 부분집합이다', 1, '부분집합의 약속'],
    ['모든 집합은 자기 자신의 부분집합이다', 1, v('A') + ' 의 모든 원소가 ' + v('A') + ' 에 속한다'],
    ['원소가 3개인 집합의 부분집합은 8개다', 1, pwm(2, 3) + ' = 8'],
    [v('A') + ' ∩ ' + v('B') + ' 는 ' + v('A') + ' 에도 속하고 ' + v('B') + ' 에도 속하는 원소의 집합이다', 1, '교집합의 뜻'],
    ['두 집합의 교집합의 원소의 개수는 합집합의 원소의 개수보다 클 수 없다', 1, '교집합은 합집합의 부분집합'],
    ['원소가 3개인 집합의 부분집합은 6개다', 0, pwm(2, 3) + ' = 8'],
    [v('n') + par(v('A') + ' ∪ ' + v('B')) + ' = ' + v('n') + par(v('A')) + ' + ' + v('n') + par(v('B')) + ' 가 늘 성립한다', 0, '겹치는 원소가 있으면 한 번 뺀다'],
    [v('A') + ' ∪ ' + v('B') + ' 는 ' + v('A') + ' 에도 속하고 ' + v('B') + ' 에도 속하는 원소의 집합이다', 0, '그것은 교집합. 합집합은 적어도 한쪽에 속하는 원소의 집합'],
    ['공집합의 원소는 1개다', 0, '원소가 하나도 없다']
  ]));

  // Z3 · 함수, 합성함수, 역함수
  kz('Z3.func', 'val', 'v', function () { var a = nz(-3, 4), b = nz(-5, 6), x = nz(-3, 4); return vq(v('f') + par(sg(x)), a * x + b, a + ' × ' + pn(x) + zpm(b), v('f') + par(X) + ' = ' + poly([b, a])); });
  kz('Z3.func', 'comp', 'v', function () { var a = ri(2, 3), b = nz(-3, 4), c = nz(-3, 4), x = nz(-2, 3), fg = R() < .5; return fg ? vq(v('f') + par(v('g') + par(sg(x))), a * (x + c) + b, v('g') + par(sg(x)) + ' = ' + sg(x + c) + ' 부터 구하고 ' + v('f') + ' 에 넣는다', v('f') + par(X) + ' = ' + poly([b, a]) + ', ' + v('g') + par(X) + ' = ' + poly([c, 1])) : vq(v('g') + par(v('f') + par(sg(x))), a * x + b + c, v('f') + par(sg(x)) + ' = ' + sg(a * x + b) + ' 부터 구하고 ' + v('g') + ' 에 넣는다', v('f') + par(X) + ' = ' + poly([b, a]) + ', ' + v('g') + par(X) + ' = ' + poly([c, 1])); });
  kz('Z3.func', 'inv', 'v', function () { var a = pick([1, 2, 3]), b = nz(-4, 5), x = nz(-3, 4); return vq(v('f') + sup(M + '1') + par(sg(a * x + b)), x, v('f') + par(sg(x)) + ' = ' + sg(a * x + b) + ' 이므로 거꾸로 읽는다', v('f') + par(X) + ' = ' + poly([b, a])); });
  kz('Z3.func', 'ox', 'o', OX([
    ['함수는 ' + X + ' 의 값 하나에 ' + v('y') + ' 의 값이 하나만 정해진다', 1, '함수의 뜻'],
    [v('f') + '(2) = 5 이면 ' + v('f') + sup(M + '1') + '(5) = 2 다', 1, '역함수는 화살표를 거꾸로 읽는다'],
    [v('f') + par(v('g') + par(X)) + ' 는 ' + X + ' 를 ' + v('g') + ' 에 먼저 넣는다', 1, '안쪽부터 계산한다'],
    ['함수와 그 역함수의 그래프는 직선 ' + v('y') + ' = ' + X + ' 에 대하여 대칭이다', 1, X + ' 와 ' + v('y') + ' 의 자리가 바뀐다'],
    [v('f') + '(2) = 5 이면 ' + v('f') + sup(M + '1') + '(2) = 5 다', 0, v('f') + sup(M + '1') + '(5) = 2'],
    [v('f') + par(v('g') + par(X)) + ' 와 ' + v('g') + par(v('f') + par(X)) + ' 는 늘 같다', 0, '넣는 차례가 다르면 값이 달라질 수 있다'],
    [v('f') + par(v('g') + par(X)) + ' 는 ' + X + ' 를 ' + v('f') + ' 에 먼저 넣는다', 0, '안쪽의 ' + v('g') + ' 부터'],
    [X + ' 의 값 하나에 ' + v('y') + ' 의 값이 2개 정해져도 함수다', 0, v('y') + ' 의 값은 하나만 정해져야 한다']
  ]));

  // Z3 · 유리함수와 무리함수
  kz('Z3.rat', 'asym', 'v', function () { var p = nz(-4, 5), q = nz(-4, 5), k = pick([1, 2, 3, -1, -2]), wx = R() < .5; return bq('점근선: ' + (wx ? X : v('y')) + ' = ?', wx ? p : q, wx ? '분모가 0 이 되는 ' + X + ' 의 값' : '분수 뒤에 더한 수', v('y') + ' = ' + fr(sg(k), poly([-p, 1])) + zpm(q)); });
  kz('Z3.rat', 'dom', 'v', function () { var p = nz(-5, 6), q = nz(-4, 5); return R() < .6 ? bq('정의역: ' + X + ' ≥ ?', p, '근호 안이 0 이상: ' + poly([-p, 1]) + ' ≥ 0', v('y') + ' = ' + rt(poly([-p, 1])) + zpm(q)) : bq('치역: ' + v('y') + ' ≥ ?', q, '근호의 값은 0 이상', v('y') + ' = ' + rt(poly([-p, 1])) + zpm(q)); });
  kz('Z3.rat', 'val', 'v', function () { var p = nz(-4, 5), r = ri(1, 4), q = nz(-3, 4); return vq(v('f') + par(sg(p + r * r)), r + q, rt(r * r) + zpm(q), v('f') + par(X) + ' = ' + rt(poly([-p, 1])) + zpm(q)); });

  // 기초 식 고르기. tps: 기초 주제 id 의 목록(없으면 전부) 또는 단원 id('Z1'). o = { kinds, avoid }
  var lastZ = [];
  function zcard(tps, o) {
    o = o || {}; var kinds = o.kinds || 'vco', list = [];
    if (typeof tps === 'string') tps = Object.keys(ZKC).filter(function (t) { return t.indexOf(tps + '.') === 0; });
    (tps && tps.length ? tps : Object.keys(ZKC)).forEach(function (t) { (ZKC[t] || []).forEach(function (g) { if (kinds.indexOf(g.k) >= 0) list.push(g); }); });
    if (!list.length) list = ZKL.filter(function (g) { return g.k === 'v'; });
    var fresh = list.filter(function (g) { return lastZ.indexOf(g.id) < 0 && (!o.avoid || o.avoid.indexOf(g.id) < 0); }); if (!fresh.length) fresh = list;
    var W = { v: 5, o: 3, c: 2 }, tot = 0, by = {}, k, x; fresh.forEach(function (g) { (by[g.k] = by[g.k] || []).push(g); });
    for (k in by) tot += W[k]; x = R() * tot; for (k in by) { x -= W[k]; if (x < 0) break; }
    var g = pick(by[k]); lastZ.push(g.id); if (lastZ.length > Math.max(1, Math.min(8, Math.floor(list.length / 2)))) lastZ.shift();
    var r = cardMake(g); r.z = 1; r.tp = g.tp; return r;
  }
  function zcardById(gid) { for (var i = 0; i < ZKL.length; i++) if (ZKL[i].id === gid) { var r = cardMake(ZKL[i]); r.z = 1; r.tp = ZKL[i].tp; return r; } return null; }

  // ── P1 순열과 조합: 이 단원에서 새로 배우는 것(중복순열·중복조합·같은 것이 있는 순열)을 묻고, 조합의 수는 그 계산에 쓰이는 만큼만 묻는다 ──
  function seq(a, b, st) { var s = [], i; for (i = a; st > 0 ? i <= b : i >= b; i += st) s.push(i); return s.join(' × '); }
  var nCr = cnr(nv, rv), nPi = cnr(nv, rv, 'Π'), nHr = cnr(nv, rv, 'H'), nmr = nv + ' ' + M + ' ' + rv, RN = '1 ≤ ' + rv + ' ≤ ' + nv;
  kc('P1', 'p', 'v', 2, function () { var o = pick([[4, 2, 2], [5, 3, 2], [6, 4, 2], [7, 5, 2]]), n = o[0], a = o[1], b = o[2]; return vq(fr(n + '!', a + '! × ' + b + '!'), fact(n) / fact(a) / fact(b), a + '! 을 약분하면 ' + fr(seq(n, a + 1, -1), seq(b, 1, -1)), '같은 것이 각각 ' + a + '개, ' + b + '개 있는 순열의 수'); });
  kc('P1', 'c', 'v', 1, function () { var n = ri(4, 7), r = pick([0, 1, 2, 2, n - 2, n - 1, n]); return vq(cnr(n, r), C(n, r), r === 0 || r === n ? '하나도 택하지 않거나 모두 택하는 방법은 한 가지' : r > n / 2 ? cnr(n, r) + ' = ' + cnr(n, n - r) : r === 1 ? n + '개에서 하나를 택한다' : fr(seq(n, n - r + 1, -1), seq(r, 1, -1))); });
  kc('P1', 'c3', 'v', 2, function () { var o = pick([[6, 3], [7, 3], [7, 4], [5, 3], [6, 4], [8, 2], [8, 6], [9, 2]]), n = o[0], r = o[1]; return vq(cnr(n, r), C(n, r), r > n / 2 ? cnr(n, r) + ' = ' + cnr(n, n - r) + ' = ' + C(n, r) : fr(seq(n, n - r + 1, -1), seq(r, 1, -1))); });
  kc('P1', 'f', 'v', 1, function () {
    var n, k;
    if (R() < .5) { n = ri(0, 5); return vq(n + '!', fact(n), n === 0 ? '0! 은 1 로 약속한다' : n === 1 ? '1! = 1' : seq(n, 1, -1)); }
    n = ri(4, 7); k = n - ri(1, 2); return vq(fr(n + '!', k + '!'), fact(n) / fact(k), n - k === 1 ? '약분하면 ' + n + ' 만 남는다' : '약분하면 ' + n + ' × ' + (n - 1));
  });
  kc('P1', 'pi', 'v', 1, function () { var n = ri(2, 4), r = ri(2, n === 2 ? 4 : n === 3 ? 3 : 2); return vq(cnr(n, r, 'Π'), Math.pow(n, r), '중복순열: ' + pwm(n, r)); });
  kc('P1', 'h', 'v', 1, function () { var n = ri(2, 5), r = ri(2, 4); return bq(cnr(n, r, 'H') + ' = ' + cnr('?', r), n + r - 1, nHr + ' = ' + cnr(nv + ' + ' + rv + ' ' + M + ' 1', rv)); });
  kc('P1', 'hv', 'v', 2, function () { var o = pick([[2, 2], [2, 3], [3, 2], [3, 3], [4, 2], [2, 4], [2, 5], [5, 2]]); return vq(cnr(o[0], o[1], 'H'), C(o[0] + o[1] - 1, o[1]), '중복조합: ' + cnr(o[0] + o[1] - 1, o[1])); });
  kc('P1', 'same', 'v', 2, function () {
    var o = pick([['a, a, b', [2, 1]], ['a, a, b, b', [2, 2]], ['a, a, a, b', [3, 1]], ['a, a, b, c', [2, 1, 1]], ['a, a, a, b, b', [3, 2]], ['a, a, a, a, b', [4, 1]]]), n = 0, den = 1;
    o[1].forEach(function (k) { n += k; den *= fact(k); });
    return vq('경우의 수', fact(n) / den, fr(n + '!', o[1].filter(function (k) { return k > 1; }).map(function (k) { return k + '!'; }).join(' × ')), n + '개의 문자 ' + o[0] + ' 를 모두 일렬로 나열한다');
  });
  kc('P1', 'word', 'v', 2, function () {
    var n = ri(2, 5), t = ri(0, 4), k;
    if (t === 0) return vq('두 자리 자연수의 개수', n * n, '중복순열의 수 ' + cnr(n, 2, 'Π') + ' = ' + pwm(n, 2), '숫자 ' + [1, 2, 3, 4, 5].slice(0, n).join(', ') + ' 중에서 중복을 허락하여 2개를 택해 일렬로 나열하여 만든다');
    if (t === 1) return vq('경우의 수', n * n, '중복순열의 수 ' + cnr(n, 2, 'Π') + ' = ' + pwm(n, 2), '서로 다른 ' + n + '개에서 중복을 허락하여 2개를 택해 일렬로 나열한다');
    if (t === 2) return vq('경우의 수', n * (n + 1) / 2, '중복조합의 수 ' + cnr(n, 2, 'H') + ' = ' + cnr(n + 1, 2) + ' = ' + n * (n + 1) / 2, '서로 다른 ' + n + '개에서 중복을 허락하여 2개를 택한다');
    k = ri(2, 4); if (t === 3) return vq('경우의 수', Math.pow(2, k), '중복순열의 수 ' + cnr(2, k, 'Π') + ' = ' + pwm(2, k), k + '개의 문제에 각각 ○, ✕ 중 하나로 답한다');
    k = ri(2, 3); return vq('경우의 수', Math.pow(2, k), '중복순열의 수 ' + cnr(2, k, 'Π') + ' = ' + pwm(2, k), '서로 다른 편지 ' + k + '통을 서로 다른 우체통 2개에 넣는다 (빈 우체통이 있을 수 있다)');
  });
  kc('P1', 'sym', 'v', 1, function () { var n = ri(5, 9), r = ri(1, n - 1); if (2 * r === n) r++; return bq(cnr(n, r) + ' = ' + cnr(n, '?'), n - r, r + '개를 택하는 것은 남길 ' + (n - r) + '개를 택하는 것과 같다', '? 는 ' + r + jo(r, ' 이', ' 가') + ' 아닌 수'); });
  kc('P1', 'cpc', 'c', 1, function () { var n = ri(2, 4), r = ri(1, 3), a = Math.pow(n, r), b = C(n + r - 1, r); return cmp(E(cnr(n, r, 'Π'), a), E(cnr(n, r, 'H'), b), r < 2 ? '1개를 택할 때는 순서를 생각할 것이 없다' : '순서를 생각하는 쪽이 더 많다: ' + a + ', ' + b); });
  kc('P1', 'csym', 'c', 2, function () { var n = ri(5, 8), r = ri(1, n - 1), s; do { s = ri(1, n - 1); } while (s === r); return cmp(E(cnr(n, r), C(n, r)), E(cnr(n, s), C(n, s)), r + s === n ? cnr(n, r) + ' = ' + cnr(n, n - r) : '가운데에 가까울수록 크다: ' + C(n, r) + ', ' + C(n, s)); });
  kc('P1', 'cpih', 'c', 2, function () {
    var n = ri(2, 4), r = ri(2, 3), t = ri(0, 2), m;
    if (t === 0 && r <= n) return cmp(E(cnr(n, r, 'Π'), Math.pow(n, r)), E(cnr(n, r, 'P'), P(n, r)), '중복을 허락하는 쪽이 더 많다: ' + Math.pow(n, r) + ', ' + P(n, r));
    if (t === 1 && r <= n) return cmp(E(cnr(n, r, 'H'), C(n + r - 1, r)), E(cnr(n, r), C(n, r)), '중복을 허락하는 쪽이 더 많다: ' + C(n + r - 1, r) + ', ' + C(n, r));
    m = n === r ? n + 1 : r; return cmp(E(cnr(n, m, 'Π'), Math.pow(n, m)), E(cnr(m, n, 'Π'), Math.pow(m, n)), pwm(n, m) + ' = ' + Math.pow(n, m) + ', ' + pwm(m, n) + ' = ' + Math.pow(m, n));
  });
  kc('P1', 'ox1', 'o', 1, OX([
    [nPi + ' 에서는 ' + rv + ' 가 ' + nv + ' 보다 클 수도 있다', 1, '같은 것을 거듭하여 택할 수 있다'],
    [nCr + ' = ' + fr(nv + '!', rv + '!' + par(nmr) + '!'), 1, '순열의 수를 ' + rv + '! 로 나눈 것', RN],
    [nCr + ' = ' + cnr(nv, nmr), 1, rv + '개를 택하는 것은 남길 ' + nmr + '개를 택하는 것과 같다', RN],
    [nHr + ' 에서는 ' + rv + ' 가 ' + nv + ' 보다 클 수 없다', 0, '같은 것을 거듭하여 택할 수 있으므로 ' + rv + ' 는 ' + nv + ' 보다 클 수도 있다'],
    [nHr + ' = ' + fr(nPi, rv + '!'), 0, '같은 것이 섞이면 나열하는 경우의 수가 ' + rv + '! 보다 작다', rv + ' ≥ 2'],
    [nPi + ' = ' + pwm(nv, rv), 1, rv + '개의 자리마다 ' + nv + '가지씩 택할 수 있다'],
    [nPi + ' = ' + pwm(rv, nv), 0, rv + '개의 자리마다 ' + nv + '가지씩 택할 수 있다: ' + pwm(nv, rv)],
    [nHr + ' = ' + cnr(nv + ' + ' + rv + ' ' + M + ' 1', rv), 1, '중복조합의 수'],
    [nHr + ' = ' + cnr(nv + ' + ' + rv, rv), 0, '중복조합의 수: ' + cnr(nv + ' + ' + rv + ' ' + M + ' 1', rv)],
    ['0! = 1', 1, '약속: 0! = 1'],
    ['0! = 0', 0, '약속: 0! = 1'],
    [cnr(nv, 0) + ' = 1', 1, '하나도 택하지 않는 방법은 한 가지'],
    [cnr(nv, 1, 'H') + ' = ' + nv, 1, nv + '개에서 하나를 택한다'],
    [cnr(nv, nv) + ' = 1', 1, '모두 택하는 방법은 한 가지'],
    [nPi + ' = ' + cnr(rv, nv, 'Π'), 0, pwm(nv, rv) + ' 과 ' + pwm(rv, nv) + ' 은 일반적으로 같지 않다'],
    [cnr(nv, 1) + ' = ' + nv, 1, nv + '개에서 하나를 택한다'],
    [nCr + ' = ' + cnr(nv + ' ' + M + ' 1', rv + ' ' + M + ' 1') + ' + ' + cnr(nv + ' ' + M + ' 1', rv), 1, '특정한 하나를 택하는 경우와 택하지 않는 경우로 나눈다', '1 ≤ ' + rv + LT + nv]
  ]));
  var W4a = '서로 다른 4개에서 중복을 허락하여 2개를 택해 일렬로 나열한다', W4b = '서로 다른 4개에서 중복을 허락하여 2개를 택한다', W3a = '서로 다른 3개에서 중복을 허락하여 2개를 택해 일렬로 나열한다', W3b = '서로 다른 3개에서 중복을 허락하여 2개를 택한다';
  var WBa = '같은 종류의 공 4개를 서로 다른 상자 3개에 남김없이 넣는다 (빈 상자가 있을 수 있다)', WBb = '서로 다른 공 4개를 서로 다른 상자 3개에 남김없이 넣는다 (빈 상자가 있을 수 있다)', WS = '5개의 문자 a, a, b, b, b 를 모두 일렬로 나열한다', NW = '경우의 수는 ';
  kc('P1', 'ox2', 'o', 2, OX([
    [NW + cnr(4, 2, 'Π'), 1, '중복을 허락하고 순서를 생각한다: 중복순열', W4a],
    [NW + cnr(4, 2, 'P'), 0, '중복을 허락한다: 중복순열 ' + cnr(4, 2, 'Π'), W4a],
    [NW + cnr(4, 2, 'H'), 1, '중복을 허락하고 순서를 생각하지 않는다: 중복조합', W4b],
    [NW + cnr(4, 2), 0, '중복을 허락한다: 중복조합 ' + cnr(4, 2, 'H'), W4b],
    [NW + cnr(3, 2, 'Π'), 1, '중복을 허락하고 순서를 생각한다: 중복순열', W3a],
    [NW + cnr(3, 2, 'H'), 0, '순서를 생각한다: 중복순열 ' + cnr(3, 2, 'Π'), W3a],
    [NW + cnr(3, 2, 'H'), 1, '중복을 허락하고 순서를 생각하지 않는다: 중복조합', W3b],
    [NW + cnr(3, 4, 'H'), 1, '상자 3개에서 중복을 허락하여 4개를 택한다', WBa],
    [NW + cnr(4, 3, 'H'), 0, '상자 3개에서 중복을 허락하여 4개를 택한다: ' + cnr(3, 4, 'H'), WBa],
    [NW + cnr(3, 4, 'Π'), 1, '공마다 넣을 상자가 3가지씩: ' + pwm(3, 4), WBb],
    [NW + cnr(4, 3, 'Π'), 0, '공마다 넣을 상자가 3가지씩: ' + pwm(3, 4), WBb],
    ['음이 아닌 정수인 해의 개수는 ' + cnr(3, 5, 'H'), 1, '문자 3개에서 중복을 허락하여 5개를 택한다', '방정식 ' + X + ' + ' + Yv + ' + ' + v('z') + ' = 5'],
    [NW + fr('5!', '2! × 3!'), 1, '같은 것이 있는 순열: 같은 문자가 2개, 3개', WS],
    [NW + '5!', 0, '같은 문자끼리 자리를 바꾼 것은 한 가지로 센다: ' + fr('5!', '2! × 3!'), WS]
  ]));
  kc('P1', 'oxn', 'o', 2, function () {
    var t = ri(0, 3), ok = R() < .5, n = ri(4, 6), a, b;
    if (t === 0) { n = ri(3, 5); return ox(cnr(n, 2, 'H') + ' = ' + (ok ? n * (n + 1) / 2 : n * (n - 1) / 2), ok, cnr(n + 1, 2) + ' = ' + n * (n + 1) / 2); }
    if (t === 1) return ox(cnr(n, 2) + ' = ' + (ok ? n * (n - 1) / 2 : n * (n - 1)), ok, fr(n + ' × ' + (n - 1), 2) + ' = ' + n * (n - 1) / 2);
    if (t === 2) { a = ri(2, 3); b = a === 2 ? 3 : 2; return ox(cnr(a, b, 'Π') + ' = ' + (ok ? Math.pow(a, b) : Math.pow(b, a)), ok, pwm(a, b) + ' = ' + Math.pow(a, b)); }
    a = ri(3, 5); return ox(a + '! = ' + (ok ? fact(a) : a * a), ok, seq(a, 1, -1) + ' = ' + fact(a));
  });

  // ── P2 이항정리 ──
  function xk(k) { return k === 1 ? X : X + sup(k); }
  function bsum(n) { return dotted(upto(0, n, function (i) { return cnr(n, i); }), ' + ', 2); }
  function bx(inner, n) { return par(inner) + sup(n) + ' 의 전개식'; }
  var ABn = par(Av + ' + ' + Bv) + sup(nv), X1n = par(X + ' + 1') + sup(nv);
  kc('P2', 'sum', 'v', 1, function () { var n = ri(3, 6); return R() < .5 ? vq(bsum(n), Math.pow(2, n), '(1 + 1)' + sup(n) + ' 의 전개식: ' + pwm(2, n)) : bq(bsum(n) + ' = ' + pwm(2, '?'), n, '(1 + 1)' + sup(n) + ' 의 전개식'); });
  kc('P2', 'pas', 'v', 1, function () { var n = ri(4, 7), r = ri(1, n - 2); return bq(cnr(n, r) + ' + ' + cnr(n, r + 1) + ' = ' + cnr('?', r + 1), n + 1, '파스칼의 삼각형: 이웃하는 두 수의 합은 아래쪽 중앙에 있는 수'); });
  kc('P2', 'terms', 'v', 1, function () { var n = ri(3, 9); return vq('전개식의 항의 개수', n + 1, pwm(Av, n) + ' 부터 ' + pwm(Bv, n) + ' 까지 ' + (n + 1) + '개', par(Av + ' + ' + Bv) + sup(n)); });
  kc('P2', 'c1', 'v', 1, function () { var n = ri(3, 9), hi = R() < .5; return vq((hi ? xk(n - 1) : X) + ' 의 계수', n, (hi ? cnr(n, n - 1) : cnr(n, 1)) + ' = ' + n, bx(X + ' + 1', n)); });
  kc('P2', 'c2', 'v', 2, function () { var n = ri(4, 6); return vq(xk(2) + ' 의 계수', C(n, 2), cnr(n, 2) + ' = ' + fr(n + ' × ' + (n - 1), 2), bx(X + ' + 1', n)); });
  kc('P2', 'all', 'v', 2, function () { var o = pick([[1, 1], [1, 2], [-1, 2], [-1, 1], [1, 3], [-2, 1], [-1, 3]]), n = ri(3, 5), s = o[0] + o[1]; if (Math.abs(s) > 2) n = 2; return vq('모든 계수의 합', Math.pow(s, n), X + ' = 1 을 대입: ' + pwm(pn(s), n), bx(poly(o), n)); });
  kc('P2', 'coef', 'v', 2, function () {
    var o = pick([[2, 3], [3, 2], [2, 4], [3, 3], [5, 2], [4, 2]]), a = o[0], n = o[1], cst = R() < .5;
    return vq(cst ? '상수항' : xk(n - 1) + ' 의 계수', cst ? Math.pow(a, n) : n * a, cst ? pwm(a, n) + ' = ' + Math.pow(a, n) : cnr(n, 1) + ' × ' + a, bx(X + ' + ' + a, n));
  });
  kc('P2', 'gen', 'v', 2, function () { var n = ri(4, 6), r = ri(1, n - 1); return vq(pw1(Av, n - r) + pw1(Bv, r) + ' 의 계수', C(n, r), cnr(n, r) + ' = ' + C(n, r), bx(Av + ' + ' + Bv, n)); });
  kc('P2', 'odd', 'v', 3, function () { var n = ri(4, 6), odd = R() < .5, t = [], k; for (k = odd ? 1 : 0; k <= n; k += 2) t.push(cnr(n, k)); return vq(t.join(' + '), Math.pow(2, n - 1), '하나 걸러 더하면 전체 ' + pwm(2, n) + ' 의 절반'); });
  kc('P2', 'alt', 'v', 1, function () { var n = ri(4, 7); return vq(cnr(n, 0) + ' ' + M + ' ' + cnr(n, 1) + ' + ' + cnr(n, 2) + ' ' + M + ' ' + (n === 4 ? cnr(n, 3) : '…') + ' ' + (n % 2 ? M : '+') + ' ' + cnr(n, n), 0, '(1 ' + M + ' 1)' + sup(n) + ' 의 전개식'); });
  /* 파스칼의 삼각형의 이어진 세 단계를 보여 주고 맨 아래 단계의 한 칸을 비운다(교과서의 "□ 안에 알맞은 수" 꼴). 교과서의 삼각형은 1 1 에서 시작한다. */
  kc('P2', 'row', 'v', 1, function () {
    var n = ri(3, 6), k = ri(1, n - 1), h = '', i, j;
    for (i = n - 2; i <= n; i++) { h += '<span class="pasr">'; for (j = 0; j <= i; j++) h += '<span class="pasc">' + (i === n && j === k ? QB : C(i, j)) + '</span>'; h += '</span>'; }
    return bq('<span class="pas' + (n === 6 ? ' p7' : '') + '">' + h + '</span>', C(n, k), '이웃하는 두 수 ' + C(n - 1, k - 1) + ', ' + C(n - 1, k) + ' 의 합은 그 두 수의 아래쪽 중앙에 있는 수', '파스칼의 삼각형');
  });
  kc('P2', 'csum', 'c', 1, function () {
    var n = ri(3, 5), t = ri(0, 2), all = bsum(n);
    if (t === 0) return cmp(E(all, Math.pow(2, n)), E(pwm(2, n), Math.pow(2, n)), '(1 + 1)' + sup(n) + ' 의 전개식');
    if (t === 1) return cmp(E(all, Math.pow(2, n)), E(pwm(2, n + 1), Math.pow(2, n + 1)), '이항계수를 모두 더하면 ' + pwm(2, n));
    return cmp(E(cnr(n, 1) + ' + ' + cnr(n, n - 1), 2 * n), E(cnr(n, 0) + ' + ' + cnr(n, n), 2), cnr(n, 1) + ' = ' + n + ', ' + cnr(n, 0) + ' = 1');
  });
  var BS = cnr(nv, 0) + ' + ' + cnr(nv, 1) + ' + … + ' + cnr(nv, nv), abE = ABn + ' 의 전개식', x1E = X1n + ' 의 전개식';
  kc('P2', 'ox1', 'o', 1, OX([
    [BS + ' = ' + pwm(2, nv), 1, '(1 + 1)' + sup(nv) + ' 의 전개식'],
    [BS + ' = 2' + nv, 0, '이항계수를 모두 더하면 ' + pwm(2, nv), nv + ' ≥ 3'],
    [cnr(nv, 0) + ' ' + M + ' ' + cnr(nv, 1) + ' + ' + cnr(nv, 2) + ' ' + M + ' … 의 값은 0', 1, '(1 ' + M + ' 1)' + sup(nv) + ' 의 전개식', '부호를 번갈아 ' + cnr(nv, nv) + ' 까지 더한다'],
    ['항의 개수는 ' + nv + ' + 1', 1, pwm(Av, nv) + ' 부터 ' + pwm(Bv, nv) + ' 까지', abE],
    ['항의 개수는 ' + nv, 0, pwm(Av, nv) + ' 부터 ' + pwm(Bv, nv) + ' 까지 ' + nv + ' + 1 개', abE],
    [pwm(Av, nmr) + pwm(Bv, rv) + ' 의 계수는 ' + nCr, 1, nv + '개의 괄호 가운데 ' + Bv + ' 를 택할 ' + rv + '개를 정한다', abE],
    [cnr(nv + ' ' + M + ' 1', rv + ' ' + M + ' 1') + ' + ' + cnr(nv + ' ' + M + ' 1', rv) + ' = ' + nCr, 1, '파스칼의 삼각형: 이웃하는 두 수의 합은 아래쪽 중앙에 있는 수', '1 ≤ ' + rv + LT + nv],
    [par(Av + ' + ' + Bv) + sup(2) + ' = ' + pwm(Av, 2) + ' + ' + pwm(Bv, 2), 0, '2' + Av + Bv + ' 가 빠졌다'],
    [par(Av + ' + ' + Bv) + sup(3) + ' = ' + pwm(Av, 3) + ' + 3' + pwm(Av, 2) + Bv + ' + 3' + Av + pwm(Bv, 2) + ' + ' + pwm(Bv, 3), 1, '계수는 파스칼의 삼각형의 1, 3, 3, 1'],
    [X + ' 의 계수는 ' + nv, 1, cnr(nv, 1) + ' = ' + nv, x1E],
    ['모든 계수의 합은 ' + pwm(2, nv), 1, X + ' = 1 을 대입한다', x1E],
    ['모든 계수의 합은 0', 1, X + ' = 1 을 대입한다', par(X + ' ' + M + ' 1') + sup(nv) + ' 의 전개식'],
    ['파스칼의 삼각형에서 각 단계의 수의 배열은 좌우 대칭', 1, nCr + ' = ' + cnr(nv, nmr)],
    [pwm(Av, 2) + pwm(Bv, 2) + ' 의 계수는 4', 0, cnr(4, 2) + ' = 6', bx(Av + ' + ' + Bv, 4)],
    [cnr(nv, 0) + ' + ' + cnr(nv, 2) + ' + … = ' + cnr(nv, 1) + ' + ' + cnr(nv, 3) + ' + …', 1, '부호를 번갈아 더하면 0 이므로 두 합이 같다'],
    ['모든 계수의 합은 ' + nv, 0, X + ' = 1 을 대입하면 ' + pwm(2, nv), x1E],
    [X + ' 의 계수는 1', 0, cnr(nv, 1) + ' = ' + nv, x1E + ' (' + nv + ' ≥ 2)'],
    [pwm(Av, nmr) + pwm(Bv, rv) + ' 의 계수는 ' + cnr(nv, rv, 'P'), 0, '순서를 생각하지 않는다: ' + nCr, abE + ' (' + rv + ' ≥ 2)'],
    ['파스칼의 삼각형에서 각 단계의 양 끝의 수는 1', 1, cnr(nv, 0) + ' = ' + cnr(nv, nv) + ' = 1']
  ]));
  kc('P2', 'oxn', 'o', 2, function () {
    var t = ri(0, 3), ok = R() < .5, n = ri(3, 5), r, a;
    if (t === 0) return ox(bsum(n) + ' = ' + (ok ? Math.pow(2, n) : 2 * n), ok, '이항계수를 모두 더하면 ' + pwm(2, n) + ' = ' + Math.pow(2, n));
    if (t === 1) { n = ri(4, 6); return ox(xk(2) + ' 의 계수는 ' + (ok ? C(n, 2) : n), ok, cnr(n, 2) + ' = ' + C(n, 2), bx(X + ' + 1', n)); }
    if (t === 2) { n = ri(4, 6); do { r = ri(1, n - 2); } while (2 * r === n); return ox(cnr(n, r) + ' + ' + cnr(n, r + 1) + ' = ' + cnr(n + 1, ok ? r + 1 : r), ok, '파스칼의 삼각형: 아래쪽 중앙에 있는 수는 ' + cnr(n + 1, r + 1)); }
    a = ri(2, 3); n = a === 2 ? 3 : ri(2, 3); return ox('상수항은 ' + (ok ? Math.pow(a, n) : a * n), ok, pwm(a, n) + ' = ' + Math.pow(a, n), bx(X + ' + ' + a, n));
  });

  // ── P3 확률의 뜻과 활용 ──
  var DIE = [['3의 배수', [3, 6]], ['짝수', [2, 4, 6]], ['홀수', [1, 3, 5]], ['5 이상', [5, 6]], ['소수', [2, 3, 5]], ['6의 약수', [1, 2, 3, 6]], ['4 이하', [1, 2, 3, 4]], ['4의 약수', [1, 2, 4]], ['3 이상', [3, 4, 5, 6]], ['2 이하', [1, 2]]], DIE1 = DIE.filter(function (x) { return !/소수|약수/.test(x[0]); });      // DIE1: 읽자마자 눈이 떠오르는 사건(두 사건을 견주는 식에는 이것만 쓴다)
  var D1 = '한 개의 주사위를 한 번 던질 때', AcA = Ac('A'), DJ = [], DN = [], OV = [], CP = [], DJAB = 'A 와 B 는 서로 배반사건';
  function both(a, b) { return a[1].filter(function (x) { return b[1].indexOf(x) >= 0; }); }
  DIE.forEach(function (a) { DIE.forEach(function (b) { if (a === b) return; if (both(a, b).length) OV.push([a, b]); else { DJ.push([a, b]); (a[1].length + b[1].length === 6 ? CP : DN).push([a, b]); } }); });
  kc('P3', 'cnt', 'v', 1, function () { var o = pick(DIE); return vq(nv + '(A)', o[1].length, 'A = {' + o[1].join(', ') + '}', D1 + ' ' + o[0] + '의 눈이 나오는 사건 A'); });
  kc('P3', 'tot', 'v', 1, function () { var o = pick([['서로 다른 동전 2개를', 4, '2 × 2'], ['서로 다른 동전 3개를', 8, '2 × 2 × 2'], ['서로 다른 두 개의 주사위를', 36, '6 × 6'], ['동전 1개와 주사위 1개를', 12, '2 × 6']]); return vq(nv + '(S)', o[1], o[2], o[0] + ' 동시에 던지는 시행의 표본공간 S'); });
  kc('P3', 'num', 'v', 1, function () { var o = pick(DIE); return bq(o[0] + '의 눈이 나올 확률 = ' + fr('?', 6), o[1].length, '6가지 가운데 ' + o[1].join(', ') + ' 의 ' + o[1].length + '가지', D1); });
  kc('P3', 'two', 'v', 2, function () {
    var s = pick([2, 3, 4, 10, 11, 12, 0]), cnt = 0, i, j;
    for (i = 1; i <= 6; i++) for (j = 1; j <= 6; j++) if (s ? i + j === s : i === j) cnt++;
    return bq((s ? '눈의 수의 합이 ' + s + ' 일 확률' : '두 눈의 수가 서로 같을 확률') + ' = ' + fr('?', 36), cnt, '36가지 가운데 ' + cnt + '가지', '서로 다른 두 개의 주사위를 동시에 던질 때');
  });
  kc('P3', 'comp', 'v', 1, function () { var d = pick([5, 7, 9, 11]), a = ri(1, d - 1); if (gcd(a, d) > 1) a = 1; return bq('P(' + AcA + ') = ' + fr('?', d), d - a, '여사건의 확률: 1 ' + M + ' P(A)', 'P(A) = ' + fr(a, d)); });
  kc('P3', 'excl', 'v', 1, function () { var d = pick([7, 11, 13]), a = ri(1, 3), b = ri(1, 3); return bq('P(A ∪ B) = ' + fr('?', d), a + b, '배반사건이면 P(A ∪ B) = P(A) + P(B)', DJAB + ', P(A) = ' + fr(a, d) + ', P(B) = ' + fr(b, d)); });
  kc('P3', 'add', 'v', 2, function () { var d = pick([7, 11, 13]), ab = ri(1, 2), a = ab + ri(1, 2), b = ab + ri(1, 2); return bq('P(A ∪ B) = ' + fr('?', d), a + b - ab, 'P(A) + P(B) ' + M + ' P(A ∩ B): ' + a + ' + ' + b + ' ' + M + ' ' + ab, 'P(A) = ' + fr(a, d) + ', P(B) = ' + fr(b, d) + ', P(A ∩ B) = ' + fr(ab, d)); });
  kc('P3', 'atl', 'v', 2, function () { var n = ri(2, 4), N = Math.pow(2, n); return bq('적어도 한 개는 앞면이 나올 확률 = ' + fr('?', N), N - 1, '1 ' + M + ' (모두 뒷면일 확률 ' + fr(1, N) + ')', '서로 다른 동전 ' + n + '개를 동시에 던질 때'); });
  kc('P3', 'one', 'v', 1, function () { var o = pick([['반드시 일어나는 사건의 확률', 1, '표본공간 S 에 대하여 P(S) = 1'], ['절대로 <span class="nw">일어나지 않는</span> 사건의 확률', 0, 'P(∅) = 0'], ['P(A) + P(' + AcA + ')', 1, '여사건의 확률: P(' + AcA + ') = 1 ' + M + ' P(A)'], ['P(A ∩ ' + AcA + ')', 0, 'A 와 ' + AcA + ' 은 동시에 일어날 수 없다'], ['P(A ∪ ' + AcA + ')', 1, 'A ∪ ' + AcA + ' 은 표본공간 전체']]); return vq(o[0], o[1], o[2]); });
  kc('P3', 'coin', 'v', 1, function () { var n = ri(2, 3), k = n === 3 ? pick([0, 3]) : ri(0, n), N = Math.pow(2, n); return bq((k ? '앞면이 ' + k + '개 나올 확률' : '모두 뒷면이 나올 확률') + ' = ' + fr('?', N), C(n, k), N + '가지 가운데 ' + C(n, k) + '가지', '서로 다른 동전 ' + n + '개를 동시에 던질 때'); });
  kc('P3', 'cun', 'c', 1, function () { var ex = R() < .4; return { c: ex ? DJAB : 'P(A ∩ B)' + GT + '0', l: 'P(A ∪ B)', r: 'P(A) + P(B)', rel: ex ? '=' : '<', p: { ex: ex }, why: ex ? '겹치는 부분이 없으면 그대로 더한다' : '겹치는 부분을 한 번 빼야 한다' }; });
  kc('P3', 'cdie', 'c', 1, function () { var a = pick(DIE1), b; do { b = pick(DIE1); } while (b === a); return cmp(E(a[0], a[1].length), E(b[0], b[1].length), a[0] + ' ' + a[1].length + '가지, ' + b[0] + ' ' + b[1].length + '가지', D1 + ' 다음 눈이 나올 확률'); });
  kc('P3', 'ccomp', 'c', 2, function () {
    var n = ri(2, 3), N = Math.pow(2, n), c = '서로 다른 동전 ' + n + '개를 동시에 던질 때의 확률', i, j, nm = function (k) { return k === 0 ? '모두 뒷면' : k === n ? '모두 앞면' : '앞면이 ' + k + '개'; };
    if (R() < .25) return cmp(E('적어도 한 개는 앞면', (N - 1) / N), E('모두 뒷면', 1 / N), '여사건의 확률: 1 ' + M + ' ' + fr(1, N) + ' = ' + fr(N - 1, N), c);
    do { i = ri(0, n); j = ri(0, n); } while (i === j);
    return cmp(E(nm(i), C(n, i) / N), E(nm(j), C(n, j) / N), N + '가지 가운데 ' + C(n, i) + '가지, ' + C(n, j) + '가지', c);
  });
  kc('P3', 'ox1', 'o', 1, OX([
    ['0 ≤ P(A) ≤ 1', 1, '확률은 0 이상 1 이하'],
    ['P(A) 는 1 보다 클 수도 있다', 0, '확률은 0 이상 1 이하'],
    ['P(' + AcA + ') = 1 ' + M + ' P(A)', 1, '여사건의 확률'],
    ['P(A ∪ B) = P(A) + P(B) ' + M + ' P(A ∩ B)', 1, '겹치는 부분을 한 번 뺀다'],
    ['P(A ∪ B) = P(A) + P(B)', 1, '배반사건이면 P(A ∩ B) = 0', DJAB],
    ['P(A ∪ B) = P(A) + P(B)', 0, '겹치는 부분을 한 번 빼야 한다', 'P(A ∩ B)' + GT + '0'],
    ['반드시 일어나는 사건의 확률은 1', 1, '표본공간 S 에 대하여 P(S) = 1'],
    ['절대로 <span class="nw">일어나지 않는</span> 사건의 확률은 0', 1, 'P(∅) = 0'],
    ['P(A ∩ B) = 0', 1, '배반사건은 동시에 일어나지 않는다', DJAB],
    ['A 와 ' + AcA + ' 은 서로 배반사건', 1, 'A ∩ ' + AcA + ' = ∅'],
    ['P(A) + P(' + AcA + ') = 1', 1, '여사건의 확률'],
    ['P(A ∩ B) = P(A) + P(B)', 0, 'P(A ∪ B) = P(A) + P(B) ' + M + ' P(A ∩ B)', 'P(A)' + GT + '0, P(B)' + GT + '0'],
    ['적어도 하나일 확률은 1 ' + M + ' (하나도 없을 확률)', 1, '여사건의 확률'],
    ['P(A ∪ B) ≤ P(A) + P(B)', 1, '겹치는 부분만큼 작거나 같다'],
    ['P(A ∩ B)' + GT + 'P(A) 일 수 있다', 0, 'A ∩ B 는 A 의 부분집합'],
    ['P(' + AcA + ') = P(A) ' + M + ' 1', 0, '순서가 거꾸로다: 1 ' + M + ' P(A)', 'P(A)' + LT + '1'],
    ['P(A ∪ B)' + GT + 'P(A) + P(B) 일 수 있다', 0, '겹치는 부분을 빼므로 더한 값보다 클 수 없다'],
    [DJAB, 0, '동시에 일어날 수 있다', 'P(A ∩ B)' + GT + '0']
  ]));
  kc('P3', 'ox2', 'o', 2, function () {
    var comp = R() < .35, ok = R() < .5, o = comp ? pick(ok ? CP : R() < .5 ? OV : DN) : pick(ok ? DJ : OV), a = o[0], b = o[1], it = both(a, b);
    var c = (comp ? '표본공간 S = {1, 2, 3, 4, 5, 6}<br>' : '') + '두 사건 A = {' + a[1].join(', ') + '}, B = {' + b[1].join(', ') + '}';
    if (comp) return ox('B 는 A 의 여사건', ok, ok ? 'A ∩ B = ∅ 이고 A ∪ B = S' : it.length ? '겹치는 원소가 있다: ' + it.join(', ') : 'A ∪ B 가 S 전체가 아니다', c);
    return ox(DJAB, ok, ok ? '겹치는 원소가 없다: A ∩ B = ∅' : '겹치는 원소가 있다: ' + it.join(', '), c);
  });
  kc('P3', 'oxn', 'o', 2, function () {
    var t = ri(0, 2), ok = R() < .5, o, d, a, n, N;
    if (t === 0) { o = pick(DIE1); n = o[1].length; return ox(o[0] + '의 눈이 나올 확률은 ' + fq(Q(ok ? n : n > 3 ? n - 1 : n + 1, 6)), ok, '6가지 가운데 ' + o[1].join(', ') + ' 의 ' + n + '가지: ' + fq(Q(n, 6)), D1); }
    if (t === 1) { d = pick([5, 7, 9]); a = ri(1, d - 1); return ox('P(' + AcA + ') = ' + fq(Q(ok ? d - a : a, d)), ok, '1 ' + M + ' ' + fq(Q(a, d)) + ' = ' + fq(Q(d - a, d)), 'P(A) = ' + fq(Q(a, d))); }
    n = ri(2, 3); N = Math.pow(2, n); return ox('모두 앞면이 나올 확률은 ' + fr(1, ok ? N : n === 2 ? 2 : 6), ok, N + '가지 가운데 1가지: ' + fr(1, N), '서로 다른 동전 ' + n + '개를 동시에 던질 때');
  });

  // ── P4 조건부확률 ──
  var PBA = 'P(B | A)', IND = 'A 와 B 는 서로 독립', REPC = '확률이 ' + v('p') + ' 인 사건이 ' + nv + '번의 독립시행에서 ' + rv + '번 일어날 확률';
  kc('P4', 'cond', 'v', 1, function () { var a = pick([3, 5, 7]), ab = ri(1, a - 1); return bq(PBA + ' = ' + fr('?', a), ab, 'A 가 일어난 ' + a + '가지 가운데 B 도 일어난 ' + ab + '가지', nv + '(A) = ' + a + ', ' + nv + '(A ∩ B) = ' + ab); });
  kc('P4', 'condp', 'v', 2, function () {
    var o = pick([[2, 4, 2], [2, 6, 3], [3, 6, 2], [2, 8, 4], [3, 9, 3], [4, 8, 2], [3, 12, 4], [2, 10, 5]]);
    return bq(PBA + ' = ' + fr(1, '?'), o[2], fr('P(A ∩ B)', 'P(A)') + ' = ' + fr(1, o[1]) + ' ÷ ' + fr(1, o[0]), 'P(A) = ' + fr(1, o[0]) + ', P(A ∩ B) = ' + fr(1, o[1]));
  });
  kc('P4', 'mul', 'v', 1, function () { var a = ri(2, 5), b = ri(2, 4); return bq('P(A ∩ B) = ' + fr(1, '?'), a * b, 'P(A) × ' + PBA + ' = ' + fr(1, a) + ' × ' + fr(1, b), 'P(A) = ' + fr(1, a) + ', ' + PBA + ' = ' + fr(1, b)); });
  kc('P4', 'ind', 'v', 1, function () { var a = ri(2, 5), b = ri(2, 4); return bq('P(A ∩ B) = ' + fr(1, '?'), a * b, '서로 독립이면 P(A)P(B) = ' + fr(1, a) + ' × ' + fr(1, b), IND + ', P(A) = ' + fr(1, a) + ', P(B) = ' + fr(1, b)); });
  kc('P4', 'indq', 'v', 1, function () { var a = ri(2, 5), b = ri(2, 6); return bq(PBA + ' = ' + fr(1, '?'), b, '서로 독립이면 ' + PBA + ' = P(B)', IND + ', P(A) = ' + fr(1, a) + ', P(B) = ' + fr(1, b)); });
  kc('P4', 'split', 'v', 1, function () { var d = pick([5, 7, 9, 11]), x = ri(1, d - 3), y = ri(1, d - 1 - x); return bq('P(A) = ' + fr('?', d), x + y, 'A 는 B 와 함께 일어나거나, B 없이 일어난다: ' + x + ' + ' + y, 'P(A ∩ B) = ' + fr(x, d) + ', P(A ∩ ' + Ac('B') + ') = ' + fr(y, d)); });
  kc('P4', 'indc', 'v', 3, function () { var o = pick([[1, 2, 1, 3, 3], [1, 2, 1, 2, 4], [1, 3, 1, 2, 6], [1, 4, 1, 2, 8], [1, 2, 2, 3, 6], [1, 2, 3, 4, 8], [1, 3, 1, 4, 4]]); return bq('P(A ∩ ' + Ac('B') + ') = ' + fr(1, '?'), o[4], 'P(A) × (1 ' + M + ' P(B)) = ' + fr(o[0], o[1]) + ' × ' + fr(o[3] - o[2], o[3]), IND + ', P(A) = ' + fr(o[0], o[1]) + ', P(B) = ' + fr(o[2], o[3])); });
  kc('P4', 'die', 'v', 2, function () {
    var a, b, it; do { a = pick(DIE1); b = pick(DIE1); it = both(a, b); } while (a === b || a[1].length > 3 || !it.length || it.length === a[1].length);
    return bq('그 수가 ' + b[0] + '일 확률 = ' + fr('?', a[1].length), it.length, a[1].join(', ') + ' 가운데 ' + it.join(', '), '한 개의 주사위를 한 번 던져 ' + a[0] + '의 눈이 나왔을 때');
  });
  kc('P4', 'rep', 'v', 2, function () { var n = ri(2, 4), k = n === 4 ? pick([1, 3]) : ri(1, n - 1), N = Math.pow(2, n); return bq('앞면이 ' + k + '번 나올 확률 = ' + fr('?', N), C(n, k), cnr(n, k) + ' × ' + par(fr(1, 2)) + sup(n), '한 개의 동전을 ' + n + '번 던질 때'); });
  kc('P4', 'repf', 'v', 2, function () {
    var n = ri(3, 5), k = ri(1, n - 1);
    if (R() < .5) return bq('확률 = ' + cnr(n, k) + ' ' + par(fr(1, 2)) + sup('?'), n, '앞면 ' + k + '번, 뒷면 ' + (n - k) + '번: ' + fr(1, 2) + ' 을 모두 ' + n + '번 곱한다', '한 개의 동전을 ' + n + '번 던질 때 앞면이 ' + k + '번 나올 확률');
    return bq('확률 = ' + cnr(n, k) + ' ' + par(fr(1, 6)) + sup(k) + ' ' + par(fr(5, 6)) + sup('?'), n - k, '6 이 아닌 눈은 나머지 ' + (n - k) + '번', '한 개의 주사위를 ' + n + '번 던질 때 6의 눈이 ' + k + '번 나올 확률');
  });
  kc('P4', 'cind', 'c', 2, function () {
    var o = pick([[IND + ', P(A)' + GT + '0', PBA, 'P(B)', '=', '서로 독립이면 A 가 일어나도 B 의 확률은 그대로'], [IND, 'P(A ∩ B)', 'P(A)P(B)', '=', '서로 독립이면 두 확률의 곱'], [IND + ', P(A)' + GT + '0, 0' + LT + 'P(B)' + LT + '1', 'P(A ∩ B)', 'P(A)', '<', 'P(A)P(B) 는 P(A) 에 1 보다 작은 수를 곱한 값'], [DJAB + ', P(A)' + GT + '0, P(B)' + GT + '0', PBA, 'P(B)', '<', '동시에 일어나지 않으므로 ' + PBA + ' = 0']]);
    return { c: o[0], l: o[1], r: o[2], rel: o[3], p: { fixed: 1 }, why: o[4] };
  });
  kc('P4', 'chalf', 'c', 1, function () { var a = pick([4, 6, 8, 10]), ab; do { ab = ri(1, a - 1); } while (2 * ab === a && R() < .7); return cmp(E(PBA, ab / a), E(fr(1, 2), .5), 'A 가 일어난 ' + a + '가지 가운데 ' + ab + '가지: 절반은 ' + a / 2 + '가지', nv + '(A) = ' + a + ', ' + nv + '(A ∩ B) = ' + ab); });
  kc('P4', 'cswap', 'c', 2, function () { var a = ri(3, 8), b, ab; do { b = ri(3, 8); } while (b === a && R() < .75); ab = ri(1, Math.min(a, b) - 1); return cmp(E('P(A | B)', ab / b), E(PBA, ab / a), a === b ? '분모가 되는 ' + nv + '(A), ' + nv + '(B) 가 같다' : '분자는 같고, 분모가 작은 쪽이 크다: ' + fr(ab, b) + ', ' + fr(ab, a), nv + '(A) = ' + a + ', ' + nv + '(B) = ' + b + ', ' + nv + '(A ∩ B) = ' + ab); });
  kc('P4', 'crep', 'c', 3, function () {
    var o = pick([[2, 1, 3, 1], [2, 1, 2, 2], [2, 2, 3, 3], [3, 3, 3, 2], [3, 3, 2, 1], [3, 1, 2, 1], [3, 1, 3, 2], [3, 0, 3, 3]]), f = function (n, k) { return Q(C(n, k), Math.pow(2, n)); }, g = function (n, k) { return n + '번 중 ' + k + '번'; }, x = f(o[0], o[1]), y = f(o[2], o[3]);
    return cmp(E(g(o[0], o[1]), x.n / x.d), E(g(o[2], o[3]), y.n / y.d), '확률은 차례로 ' + fq(x) + ', ' + fq(y), '한 개의 동전을 여러 번 던질 때 앞면이 나올 확률');
  });
  kc('P4', 'ox1', 'o', 1, OX([
    [PBA + ' = ' + fr('P(A ∩ B)', 'P(A)'), 1, '조건인 A 의 확률이 분모', 'P(A)' + GT + '0'],
    [PBA + ' = ' + fr('P(A ∩ B)', 'P(B)'), 0, '분모는 조건인 A 의 확률: ' + fr('P(A ∩ B)', 'P(A)'), 'P(A ∩ B)' + GT + '0, P(A) ≠ P(B)'],
    ['P(A ∩ B) = P(A) ' + PBA, 1, '확률의 곱셈정리', 'P(A)' + GT + '0'],
    ['P(A | B) 와 ' + PBA + ' 는 늘 같다', 0, '분모가 P(B), P(A) 로 다르다'],
    ['P(A ∩ B) = P(A)P(B)', 1, '서로 독립이면 두 확률의 곱', IND],
    [PBA + ' = P(B)', 1, 'A 가 일어나도 B 의 확률은 그대로', IND + ', P(A)' + GT + '0'],
    ['P(A ∪ B) = P(A) + P(B)', 0, '그대로 더하는 것은 배반사건일 때', IND + ', P(A)' + GT + '0, P(B)' + GT + '0'],
    [IND, 0, 'P(A ∩ B) = 0 인데 P(A)P(B)' + GT + '0', DJAB + ', P(A)' + GT + '0, P(B)' + GT + '0'],
    ['A 와 ' + Ac('B') + ' 도 서로 독립', 1, 'A 가 일어나도 ' + Ac('B') + ' 의 확률은 그대로', IND],
    [PBA + ' + P(' + Ac('B') + ' | A) = 1', 1, 'A 가 일어났을 때 B 는 일어나거나 일어나지 않는다', 'P(A)' + GT + '0'],
    [IND, 1, '두 사건이 서로 독립이기 위한 필요충분조건', 'P(A ∩ B) = P(A)P(B), P(A)' + GT + '0, P(B)' + GT + '0']
  ]));
  kc('P4', 'ox2', 'o', 2, function () {
    var T = [[2, 3, 6], [2, 2, 4], [3, 3, 9], [2, 4, 8], [2, 5, 10], [3, 4, 12]], F = [[2, 3, 5], [2, 2, 3], [3, 3, 6], [2, 4, 6], [2, 5, 7], [3, 4, 7]], ok = R() < .5, o = pick(ok ? T : F);
    return ox(IND, ok, 'P(A)P(B) = ' + fr(1, o[0] * o[1]) + (ok ? ' 이 P(A ∩ B) 와 같다' : ' 이 P(A ∩ B) 와 다르다'), 'P(A) = ' + fr(1, o[0]) + ', P(B) = ' + fr(1, o[1]) + ', P(A ∩ B) = ' + fr(1, o[2]));
  });
  var EVEN = '한 개의 주사위를 한 번 던져 짝수의 눈이 나왔을 때', BAG = '흰 공과 검은 공이 들어 있는 주머니에서 임의로 공을 한 개씩 2번 꺼낸다 ', TOSS3 = '한 개의 동전을 3번 던질 때';
  kc('P4', 'ox3', 'o', 1, OX([
    ['첫 번째, 두 번째에 앞면이 나오는 두 사건은 서로 독립', 1, '첫 번째 결과가 두 번째에 영향을 주지 않는다', '한 개의 동전을 2번 던질 때'],
    ['한 개의 주사위를 여러 번 던지는 시행은 독립시행', 1, '앞의 결과가 다음 결과에 영향을 주지 않는다'],
    ['꺼낸 공을 다시 넣지 않고 <span class="nw">한 개씩</span> 꺼내는 시행은 독립시행', 0, '남은 공이 달라져 다음 결과에 영향을 준다'],
    ['그 수가 2일 확률은 ' + fr(1, 3), 1, '짝수 2, 4, 6 가운데 하나', EVEN],
    ['그 수가 2일 확률은 ' + fr(1, 6), 0, '짝수 2, 4, 6 가운데 하나: ' + fr(1, 3), EVEN],
    ['앞면이 2번 나올 확률은 ' + cnr(3, 2) + ' ' + par(fr(1, 2)) + sup(3), 1, '3번 가운데 앞면이 나올 2번을 택한다', TOSS3],
    [PBA + ' 는 A 가 일어났을 때의 B 의 조건부확률', 1, 'A 가 일어났다고 가정할 때 B 가 일어날 확률'],
    [PBA + ' 는 B 가 일어났을 때의 A 의 조건부확률', 0, '순서가 바뀌었다: A 가 일어났을 때의 B 의 조건부확률'],
    ['첫 번째, 두 번째에 6의 눈이 나오는 두 사건은 서로 종속', 0, '첫 번째 결과가 두 번째에 영향을 주지 않는다: 서로 독립', '한 개의 주사위를 2번 던질 때'],
    ['앞면이 2번 나올 확률은 ' + cnr(3, 2) + ' ' + par(fr(1, 2)) + sup(2), 0, '뒷면 한 번의 확률도 곱한다: ' + par(fr(1, 2)) + sup(3), TOSS3],
    ['그 수가 3의 배수일 확률은 ' + fr(1, 3), 1, '짝수 2, 4, 6 가운데 6 하나', EVEN]
  ]));
  // 글이 길거나 문자로 된 식을 읽어야 하는 것은 2단계로 따로 둔다
  kc('P4', 'oxr', 'o', 2, OX([
    [nCr + ' ' + pwm(v('p'), rv) + par('1 ' + M + ' ' + v('p')) + sup(nmr), 1, rv + '번은 일어나고 나머지 ' + nmr + '번은 일어나지 않는다', REPC],
    [nCr + ' ' + pwm(v('p'), rv), 0, '일어나지 않는 ' + nmr + '번의 확률이 빠졌다', REPC + ' (0' + LT + v('p') + LT + '1, ' + rv + LT + nv + ')'],
    ['첫 번째, 두 번째에 흰 공이 나오는 두 사건은 서로 독립', 0, '첫 번째 결과에 따라 남은 공이 달라진다', BAG + '(꺼낸 공은 다시 넣지 않는다)'],
    ['첫 번째, 두 번째에 흰 공이 나오는 두 사건은 서로 독립', 1, '다시 넣으면 처음과 같은 상태', BAG + '(꺼낸 공은 다시 넣는다)']
  ]));

  // ── P5 확률분포 ──
  var XV = v('X'), EX = 'E(' + XV + ')', VX = 'V(' + XV + ')', SX = 'σ(' + XV + ')', pV = v('p'), ZV = v('Z'), npq = nv + pV + '(1 ' + M + ' ' + pV + ')';
  var BNP = XV + ' 는 이항분포 B(' + nv + ', ' + pV + ') 를 따른다', NMS = XV + ' 는 정규분포 N(' + mv + ', σ' + sup(2) + ') 을 따른다', B100 = XV + ' 는 이항분포 B(100, ' + fr(1, 2) + ') 를 따른다';
  // 확률분포표(교과서의 "확률변수 X 의 확률분포를 표로 나타내면" 꼴). 조건 글 자리에 작은 표로 넣는다.
  function dtab(xs, ps) { function row(h, a) { return '<span class="dtr"><span class="dtc dth">' + h + '</span>' + a.map(function (x) { return '<span class="dtc">' + x + '</span>'; }).join('') + '</span>'; } return '<span class="dt">' + row(XV, xs.map(sg).concat('합계')) + row('P(' + XV + ' = ' + v('x') + ')', ps.concat(1)) + '</span>'; }
  function BN(n, a, d) { return XV + ' 는 이항분포 B(' + n + ', ' + fr(a, d) + ') 를 따른다'; }
  function NM(m, s) { return XV + ' 는 정규분포 N(' + m + ', ' + pwm(s, 2) + ') 을 따른다'; }
  kc('P5', 'e', 'v', 1, function () { var Ex = ri(-3, 6), a = ri(2, 4), b = nz(-5, 5), t = R() < .5; return vq('E(' + (t ? a + XV : XV + pm(b)) + ')', t ? a * Ex : Ex + b, t ? a + ' × ' + pn(Ex) : sg(Ex) + pm(b), EX + ' = ' + sg(Ex)); });
  kc('P5', 'e2', 'v', 2, function () { var Ex = ri(-3, 6), a = nz(-3, 4), b = nz(-5, 5); if (Math.abs(a) === 1) a = 2; return vq('E(' + poly([b, a], XV) + ')', a * Ex + b, sg(a) + ' × ' + pn(Ex) + pm(b), EX + ' = ' + sg(Ex)); });
  kc('P5', 'v', 'v', 2, function () {
    var sd = R() < .4, V = ri(1, 5), a = nz(-3, 3), b = nz(-4, 4); if (Math.abs(a) === 1) a *= 2;
    return sd ? vq('σ(' + poly([b, a], XV) + ')', Math.abs(a) * V, (a < 0 ? '|' + sg(a) + '|' : a) + ' × ' + V + ': 더하는 수는 영향이 없다', SX + ' = ' + V)
      : vq('V(' + poly([b, a], XV) + ')', a * a * V, pwm(pn(a), 2) + ' × ' + V + ': 더하는 수는 영향이 없다', VX + ' = ' + V);
  });
  kc('P5', 'v2', 'v', 2, function () { var m = ri(-3, 4), V = ri(1, 6); return vq(VX, V, (V + m * m) + ' ' + M + ' ' + pwm(pn(m), 2), EX + ' = ' + sg(m) + ', E(' + pwm(XV, 2) + ') = ' + (V + m * m)); });
  kc('P5', 'bin', 'v', 1, function () { var o = pick([[10, 1, 2], [20, 1, 4], [16, 1, 4], [9, 1, 3], [12, 1, 2], [25, 1, 5], [8, 1, 2], [16, 1, 2], [36, 1, 6], [100, 1, 2], [100, 1, 5], [30, 1, 3]]); return vq(EX, o[0] * o[1] / o[2], nv + pV + ' = ' + o[0] + ' × ' + fr(o[1], o[2]), BN(o[0], o[1], o[2])); });
  kc('P5', 'binv', 'v', 2, function () { var o = pick([[16, 1, 2], [36, 1, 2], [100, 1, 2], [9, 1, 3], [18, 1, 3], [18, 2, 3], [16, 1, 4], [64, 1, 4], [48, 1, 4], [25, 1, 5], [36, 1, 6], [27, 1, 3], [8, 1, 2], [12, 1, 2], [20, 1, 2]]), n = o[0], a = o[1], d = o[2]; return vq(VX, n * a * (d - a) / (d * d), npq + ' = ' + n + ' × ' + fr(a, d) + ' × ' + fr(d - a, d), BN(n, a, d)); });
  kc('P5', 'binp', 'v', 2, function () {
    var o = pick([[12, 3], [10, 2], [20, 4], [18, 3], [30, 6], [25, 5], [16, 4], [8, 2], [24, 3], [30, 5]]), n = o[0], d = o[1], e = n / d;
    if (R() < .5) return bq(pV + ' = ' + fr(1, '?'), d, EX + ' = ' + nv + pV + ' 이므로 ' + n + pV + ' = ' + e, XV + ' 는 이항분포 B(' + n + ', ' + pV + ') 를 따르고 ' + EX + ' = ' + e);
    return vq(nv, n, EX + ' = ' + nv + pV + ' 이므로 ' + fr(nv, d) + ' = ' + e, XV + ' 는 이항분포 B(' + nv + ', ' + fr(1, d) + ') 를 따르고 ' + EX + ' = ' + e);
  });
  kc('P5', 'miss', 'v', 1, function () { var d = pick([7, 11, 13]), a = ri(1, 3), b = ri(1, 3); return bq(Kv + ' = ' + fr('?', d), d - a - b, '확률을 모두 더하면 1', dtab([1, 2, 3], [fr(a, d), fr(b, d), Kv])); });
  kc('P5', 'ex', 'v', 2, function () {
    var a = ri(1, 5), w = ri(1, 3), o;
    if (R() < .5) { o = pick([[1, 4, 1, 2], [1, 3, 1, 3], [1, 6, 2, 3], [1, 5, 3, 5]]); return vq(EX, a, '확률이 좌우 대칭이면 평균은 가운데 값', dtab([a - w, a, a + w], [fr(o[0], o[1]), fr(o[2], o[3]), fr(o[0], o[1])])); }
    o = pick([[6, 2, 3], [10, 1, 5], [8, 1, 4], [9, 1, 3], [4, 1, 2], [12, 3, 4], [10, 1, 2], [6, 1, 3]]);
    return vq(EX, o[0] * o[1] / o[2], '0 × ' + fr(o[2] - o[1], o[2]) + ' + ' + o[0] + ' × ' + fr(o[1], o[2]), dtab([0, o[0]], [fr(o[2] - o[1], o[2]), fr(o[1], o[2])]));
  });
  kc('P5', 'z', 'v', 2, function () { var m = pick([20, 50, 60, 100]), s = pick([2, 4, 5, 10]), k = pick([-2, -1, 1, 2, 3]), x = m + s * k; return vq(XV + ' = ' + x + jo(x, ' 을', ' 를') + ' 표준화한 값', k, fr(x + ' ' + M + ' ' + m, s), NM(m, s)); });
  kc('P5', 'zrev', 'v', 2, function () { var m = pick([20, 50, 60, 100]), s = pick([2, 4, 5, 10]), k = pick([-2, -1, 1, 2, 3]); return vq(ZV + ' = ' + sg(k) + ' 에 해당하는 ' + XV + ' 의 값', m + s * k, m + ' + ' + pn(k) + ' × ' + s, NM(m, s)); });
  kc('P5', 'half', 'v', 2, function () {
    var m = pick([10, 20, 50]), s = pick([2, 5]), k = ri(1, 2), t = ri(0, 2);
    if (t === 0) return bq('P(' + XV + (R() < .5 ? ' ≥ ' : ' ≤ ') + m + ') = ' + fr(1, '?'), 2, '평균을 기준으로 좌우가 대칭', NM(m, s));
    if (t === 1) return bq('P(' + XV + ' ≤ ' + (m - k * s) + ') = P(' + XV + ' ≥ ?)', m + k * s, '평균 ' + m + ' 에서 같은 거리만큼 떨어진 값', NM(m, s));
    return bq('P(' + XV + ' ≥ ' + (m + k * s) + ') = P(' + XV + ' ≤ ?)', m - k * s, '평균 ' + m + ' 에서 같은 거리만큼 떨어진 값', NM(m, s));
  });
  kc('P5', 'nm', 'v', 1, function () {
    var m = pick([10, 20, 50, 60, 100]), s = ri(2, 6), t = ri(0, 3);
    if (t === 3) return bq('곡선의 대칭축: ' + X + ' = ?', m, '정규분포곡선은 평균을 지나는 세로선에 대하여 대칭', NM(m, s));
    return vq([EX, SX, VX][t], [m, s, s * s][t], ['N(평균, 분산) 에서 앞의 수가 평균', '뒤의 수 ' + pwm(s, 2) + ' 이 분산: 표준편차는 ' + s, '뒤의 수가 분산: ' + pwm(s, 2) + ' = ' + s * s][t], NM(m, s));
  });
  kc('P5', 'pdf', 'v', 2, function () {
    var a = pick([2, 4, 5, 3]), t = ri(0, 2), dm = ' (0 ≤ ' + X + ' ≤ ';
    if (t === 0) return bq(Kv + ' = ' + fr(1, '?'), a, '직사각형의 넓이 ' + a + Kv + ' = 1', '확률밀도함수 ' + fX + ' = ' + Kv + dm + a + ')');
    if (t === 1) { a = pick([2, 4]); return bq(Kv + ' = ' + fr(1, '?'), a * a / 2, '삼각형의 넓이 ' + fr(1, 2) + ' × ' + a + ' × ' + a + Kv + ' = 1', '확률밀도함수 ' + fX + ' = ' + Kv + X + dm + a + ')'); }
    return vq('그래프와 ' + X + '축 사이의 넓이', 1, '확률을 모두 더한 값은 1', '확률밀도함수 ' + Yv + ' = ' + fX + dm + a + ')');
  });
  kc('P5', 'cv', 'c', 2, function () {
    var t = ri(0, 6), a = ri(2, 3), b = ri(1, 4);
    var L = [['E(' + XV + ' ' + M + ' ' + b + ')', EX, '<', '평균은 ' + b + ' 만큼 작아진다'], ['σ(' + a + XV + ')', a * a + SX, '<', '표준편차는 ' + a + '배. ' + a * a + '배가 되는 것은 분산'], ['V(' + a + XV + ')', a + VX, '>', '분산은 ' + pwm(a, 2) + '배가 된다'], ['V(' + XV + ' + ' + b + ')', VX, '=', '더하는 수는 흩어진 정도를 바꾸지 않는다'], ['σ(' + M + XV + ')', SX, '=', '표준편차는 음수가 될 수 없다: |' + M + '1| 배'], ['E(' + XV + ' + ' + b + ')', EX, '>', '평균은 ' + b + ' 만큼 커진다'], ['σ(' + a + XV + ')', a + SX, '=', '표준편차는 ' + a + '배가 된다']][t];
    return { c: VX + GT + '0', l: L[0], r: L[1], rel: L[2], p: { t: t, a: a, b: b }, why: L[3] };
  });
  kc('P5', 'cn', 'c', 2, function () {
    var m = pick([10, 50]), s = pick([2, 5]), i = ri(1, 2), j = ri(1, 3), k = nz(-2, 2);
    if (R() < .6) return cmp(E('P(' + XV + ' ≤ ' + (m - i * s) + ')', -i), E('P(' + XV + ' ≥ ' + (m + j * s) + ')', -j), i === j ? '평균에서 같은 거리: 좌우 대칭' : '평균에서 더 먼 쪽 꼬리가 더 작다', NM(m, s));
    return cmp(E('P(' + XV + ' ≥ ' + (m + k * s) + ')', -k), E(fr(1, 2), 0), k < 0 ? '평균보다 작은 값부터 세면 절반이 넘는다' : '평균보다 큰 값부터 세면 절반이 안 된다', NM(m, s));
  });
  kc('P5', 'ccur', 'c', 2, function () {
    var m = pick([10, 20, 50]), a = ri(1, 5), b, m2; do { b = ri(1, 5); } while (b === a && R() < .8);
    if (R() < .6) return { c: '정규분포곡선의 가운데 부분의 높이', l: 'N(' + m + ', ' + pwm(a, 2) + ')', r: 'N(' + m + ', ' + pwm(b, 2) + ')', rel: a < b ? '>' : a > b ? '<' : '=', p: { t: 0, a: a, b: b }, why: '표준편차가 작을수록 가운데 부분의 높이가 높다' };
    do { m2 = pick([10, 20, 30, 50]); } while (m2 === m);
    return { c: '정규분포곡선의 대칭축의 ' + X + '좌표', l: 'N(' + m + ', ' + pwm(a, 2) + ')', r: 'N(' + m2 + ', ' + pwm(b, 2) + ')', rel: m < m2 ? '<' : '>', p: { t: 1, m: m, m2: m2 }, why: '대칭축은 평균을 지난다: ' + X + ' = ' + m + ', ' + X + ' = ' + m2 };
  });
  var aXb = Av + XV + ' + ' + Bv, VP = VX + GT + '0';
  kc('P5', 'ox1', 'o', 1, OX([
    ['E(' + aXb + ') = ' + Av + EX + ' + ' + Bv, 1, '평균은 식 그대로 따라간다'],
    ['V(' + aXb + ') = ' + pwm(Av, 2) + VX, 1, '곱한 수는 제곱이 되고, 더한 수는 사라진다'],
    ['V(' + aXb + ') = ' + Av + VX + ' + ' + Bv, 0, '곱한 수는 제곱이 되고, 더한 수는 사라진다: ' + pwm(Av, 2) + VX],
    ['σ(' + aXb + ') = |' + Av + '|' + SX, 1, '표준편차는 음수가 될 수 없다'],
    ['σ(' + aXb + ') = ' + Av + SX + ' + ' + Bv, 0, '더한 수는 흩어진 정도를 바꾸지 않는다: |' + Av + '|' + SX],
    [VX + ' = E(' + pwm(XV, 2) + ') ' + M + ' ' + par(EX) + sup(2), 1, '제곱의 평균에서 평균의 제곱을 뺀다'],
    [VX + ' = E(' + pwm(XV, 2) + ') ' + M + ' ' + EX, 0, '평균의 제곱을 뺀다: ' + par(EX) + sup(2)],
    [SX + ' = ' + rt(VX), 1, '표준편차는 분산의 양의 제곱근'],
    ['확률변수가 가질 수 있는 모든 값의 확률을 더하면 1', 1, '어느 하나는 반드시 일어난다'],
    ['E(' + XV + ' + 3) = ' + EX + ' + 3', 1, '모든 값이 3 씩 커지면 평균도 3 커진다'],
    ['V(' + XV + ' + 3) = ' + VX + ' + 3', 0, '더하는 수는 흩어진 정도를 바꾸지 않는다: ' + VX],
    ['V(2' + XV + ') = 2' + VX, 0, '분산은 ' + pwm(2, 2) + ' = 4배', VP],
    ['V(2' + XV + ') = 4' + VX, 1, '분산은 ' + pwm(2, 2) + ' = 4배'],
    ['σ(' + M + XV + ') = ' + M + SX, 0, '표준편차는 음수가 될 수 없다: ' + SX, VP],
    ['E(2' + XV + ') = 2' + EX, 1, '모든 값이 2배가 되면 평균도 2배'],
    ['V(' + M + XV + ') = ' + VX, 1, pwm(par(M + '1'), 2) + ' = 1'],
    ['분산은 음수가 될 수 없다', 1, '평균과의 차를 제곱해서 평균을 낸 값']
  ]));
  kc('P5', 'ox2', 'o', 1, OX([
    [EX + ' = ' + nv + pV, 1, '이항분포의 평균', BNP],
    [VX + ' = ' + npq, 1, '이항분포의 분산', BNP],
    [VX + ' = ' + nv + pV, 0, '그것은 평균. 분산은 ' + npq, BNP + ' (0' + LT + pV + LT + '1)'],
    [SX + ' = ' + rt(npq), 1, '분산의 양의 제곱근', BNP],
    [EX + ' = ' + nv + ' + ' + pV, 0, '평균은 ' + nv + pV, BNP],
    ['P(' + XV + ' = ' + rv + ') = ' + nCr + ' ' + pwm(pV, rv) + par('1 ' + M + ' ' + pV) + sup(nmr), 1, nv + '번 가운데 ' + rv + '번 일어날 확률', BNP],
    [XV + ' 가 가질 수 있는 값은 0, 1, 2, …, ' + nv, 1, '한 번도 안 일어날 수도 있다', BNP],
    [XV + ' 가 가질 수 있는 값은 1, 2, …, ' + nv + ' 뿐이다', 0, '0 도 가질 수 있다', BNP],
    [EX + ' = 50', 1, '100 × ' + fr(1, 2), B100],
    [VX + ' = 50', 0, '100 × ' + fr(1, 2) + ' × ' + fr(1, 2) + ' = 25', B100],
    [SX + ' = 5', 1, '분산 25 의 양의 제곱근', B100],
    [nv + ' 이 충분히 크면 ' + XV + ' 는 근사적으로 정규분포 N(' + nv + pV + ', ' + npq + ') 을 따른다', 1, '평균과 분산을 그대로 이어받는다', BNP],
    [SX + ' = ' + npq, 0, '그것은 분산. 표준편차는 ' + rt(npq), BNP],
    [EX + ' = 25', 0, '100 × ' + fr(1, 2) + ' = 50', B100],
    [SX + ' = 25', 0, '25 는 분산. 표준편차는 5', B100]
  ]));
  var NCV = '정규분포곡선', PDF = '확률밀도함수 ' + fX;
  kc('P5', 'ox3', 'o', 1, OX([
    [NCV + '은 직선 ' + X + ' = ' + mv + ' 에 대하여 대칭', 1, '평균을 기준으로 좌우가 같다', NMS],
    ['P(' + XV + ' ≥ ' + mv + ') = ' + fr(1, 2), 1, '평균을 기준으로 좌우가 대칭', NMS],
    [NCV + '과 ' + X + '축 사이의 넓이는 1', 1, '확률을 모두 더한 값'],
    ['σ 가 커지면 곡선은 낮아지고 옆으로 퍼진다', 1, '넓이는 1 로 그대로이므로 퍼지면 낮아진다', NMS],
    ['σ 가 커지면 곡선은 높아지고 뾰족해진다', 0, '흩어진 정도가 커지므로 낮아지고 퍼진다', NMS],
    [mv + ' 이 달라지면 곡선의 모양이 달라진다', 0, '모양은 그대로이고 좌우로 옮겨질 뿐', NMS],
    [ZV + ' = ' + fr(XV + ' ' + M + ' ' + mv, 'σ') + ' 는 표준정규분포 N(0, 1) 을 따른다', 1, '평균을 빼고 표준편차로 나눈다', NMS],
    [ZV + ' = ' + fr(XV + ' ' + M + ' σ', mv) + ' 는 표준정규분포를 따른다', 0, '평균을 빼고 표준편차로 나눈다: ' + fr(XV + ' ' + M + ' ' + mv, 'σ'), NMS],
    ['P(' + XV + ' ≤ ' + mv + ' ' + M + ' σ) = P(' + XV + ' ≥ ' + mv + ' + σ)', 1, '평균에서 같은 거리: 좌우 대칭', NMS],
    ['P(' + XV + ' = ' + Av + ') = 0', 1, '한 점 위에는 넓이가 없다', '연속확률변수 ' + XV],
    [fX + ' ≥ 0', 1, '확률이 음수가 될 수 없다', PDF],
    [fX + ' 의 값은 1 보다 클 수 없다', 0, '넓이가 1 이면 된다. 예: 0 ≤ ' + X + ' ≤ ' + fr(1, 2) + ' 에서 ' + fX + ' = 2', PDF],
    ['P(' + Av + ' ≤ ' + XV + ' ≤ ' + Bv + ') 는 ' + Av + ' 에서 ' + Bv + ' 까지 그래프와 ' + X + '축 사이의 넓이', 1, '연속확률변수의 확률은 넓이', PDF],
    ['표준정규분포의 평균은 0, 표준편차는 1', 1, 'N(0, 1)'],
    ['P(' + XV + ' ≥ ' + mv + ')' + GT + fr(1, 2), 0, '평균을 기준으로 정확히 절반', NMS],
    [NCV + '과 ' + X + '축 사이의 넓이는 σ 에 따라 달라진다', 0, '넓이는 늘 1'],
    ['P(' + XV + ' = ' + Av + ')' + GT + '0', 0, '한 점 위에는 넓이가 없다: 0', '연속확률변수 ' + XV],
    ['표준정규분포의 평균은 1, 표준편차는 0', 0, 'N(0, 1): 평균 0, 표준편차 1']
  ]));

  // ── P6 통계적 추정 ──
  var XB = v('X̄'), EXB = 'E(' + XB + ')', SXB = 'σ(' + XB + ')', SMP = '모평균 ' + mv + ', 모표준편차 σ, 표본의 크기 ' + nv, sqn = fr('σ', rt(nv));
  function POP(m, s, n) { return '모평균 ' + m + ', 모표준편차 ' + s + ', 표본의 크기 ' + n; }
  kc('P6', 'em', 'v', 1, function () { var m = pick([20, 50, 60, 100, 170]), s = pick([4, 6, 10, 12]), n = pick([4, 9, 16, 25, 36]); return vq(EXB, m, '표본평균의 평균은 모평균과 같다', POP(m, s, n)); });
  kc('P6', 'ex', 'v', 1, function () { var o = pick([[10, 25, 2], [12, 9, 4], [6, 4, 3], [10, 4, 5], [12, 16, 3], [4, 16, 1], [20, 100, 2], [6, 36, 1], [12, 36, 2], [8, 16, 2], [15, 9, 5], [15, 25, 3]]); return vq(SXB, o[2], sqn + ' = ' + fr(o[0], Math.sqrt(o[1])), '모표준편차 ' + o[0] + ', 표본의 크기 ' + o[1]); });
  kc('P6', 'var', 'v', 2, function () { var o = pick([[16, 4], [36, 9], [100, 25], [20, 4], [18, 9], [50, 10], [48, 16], [36, 4], [100, 4], [64, 16]]); return vq('V(' + XB + ')', o[0] / o[1], fr('σ' + sup(2), nv) + ' = ' + fr(o[0], o[1]), '모분산 ' + o[0] + ', 표본의 크기 ' + o[1]); });
  kc('P6', 'n', 'v', 2, function () { var o = pick([[10, 2, 25], [12, 3, 16], [20, 4, 25], [6, 2, 9], [15, 3, 25], [8, 2, 16], [12, 2, 36]]); return vq('표본의 크기', o[2], rt(nv) + ' = ' + fr(o[0], o[1]) + ' = ' + o[0] / o[1], '모표준편차 ' + o[0] + ', ' + SXB + ' = ' + o[1]); });
  kc('P6', 'len', 'v', 2, function () {
    var k = pick([2, 3, 4, 5]);
    if (R() < .6) return bq('신뢰구간의 길이는 ' + fr(1, '?') + '배', k, '길이는 ' + fr(1, rt(nv)) + ' 에 비례한다: ' + fr(1, rt(k * k)), '신뢰도는 그대로, 표본의 크기를 ' + k * k + '배로 바꾼다');
    return bq('신뢰구간의 길이는 ?배', k, '길이는 ' + fr(1, rt(nv)) + ' 에 비례한다: 표본의 크기가 작을수록 길다', '신뢰도는 그대로, 표본의 크기를 ' + fr(1, k * k) + '배로 바꾼다');
  });
  kc('P6', 'phat', 'v', 1, function () { var o = pick([[100, 25, 4], [100, 20, 5], [100, 50, 2], [100, 10, 10], [200, 50, 4], [200, 40, 5], [50, 10, 5], [400, 100, 4], [300, 100, 3], [60, 20, 3]]); return bq('표본비율 = ' + fr(1, '?'), o[2], fr(o[1], o[0]) + ' 을 약분한다', '임의추출한 ' + o[0] + '명 중에서 찬성한 사람이 ' + o[1] + '명'); });
  kc('P6', 'ci', 'v', 2, function () { var m = pick([20, 50, 60, 100]), h = ri(1, 5), t = R() < .5; return vq(t ? '표본평균' : '신뢰구간의 길이', t ? m : 2 * h, t ? '신뢰구간의 한가운데 값: ' + fr((m - h) + ' + ' + (m + h), 2) : (m + h) + ' ' + M + ' ' + (m - h), '모평균 ' + mv + ' 의 신뢰구간이 ' + (m - h) + ' ≤ ' + mv + ' ≤ ' + (m + h)); });
  kc('P6', 'pe', 'v', 1, function () { var d = ri(2, 6), n = pick([100, 200, 400]); return bq('표본비율의 평균 = ' + fr(1, '?'), d, '표본비율의 평균은 모비율과 같다', '모비율 ' + fr(1, d) + ', 표본의 크기 ' + n); });
  kc('P6', 'csd', 'c', 1, function () {
    var n = pick([4, 9, 16, 25, 1]);
    if (R() < .4) return { c: '표본의 크기 ' + n, l: EXB, r: '모평균', rel: '=', p: { t: 1 }, why: '표본평균의 평균은 모평균과 같다' };
    return { c: '표본의 크기 ' + n + ', 모표준편차는 양수', l: SXB, r: '모표준편차', rel: n === 1 ? '=' : '<', p: { t: 0, n: n }, why: SXB + ' = ' + fr('σ', rt(n)) };
  });
  kc('P6', 'clen', 'c', 2, function () {
    var a = pick([25, 36, 64, 100]), b; do { b = pick([16, 49, 64, 100, 400]); } while (b === a);
    if (R() < .6) return { c: '신뢰도가 같을 때 신뢰구간의 길이', l: '표본의 크기 ' + a, r: '표본의 크기 ' + b, rel: a < b ? '>' : '<', p: { t: 0, a: a, b: b }, why: '표본의 크기가 클수록 신뢰구간의 길이는 짧다' };
    return { c: '같은 표본으로 구한 신뢰구간의 길이', l: '신뢰도 95%', r: '신뢰도 99%', rel: '<', p: { t: 1 }, why: '신뢰도가 높을수록 신뢰구간의 길이는 길다' };
  });
  kc('P6', 'ox1', 'o', 1, OX([
    [EXB + ' = ' + mv, 1, '표본평균의 평균은 모평균과 같다', SMP],
    ['V(' + XB + ') = ' + fr('σ' + sup(2), nv), 1, '모분산을 표본의 크기로 나눈다', SMP],
    [SXB + ' = ' + sqn, 1, '분산 ' + fr('σ' + sup(2), nv) + ' 의 양의 제곱근', SMP],
    [SXB + ' = ' + fr('σ', nv), 0, nv + ' 이 아니라 ' + rt(nv) + ' 으로 나눈다', SMP + ' (' + nv + ' ≥ 2)'],
    ['V(' + XB + ') = σ' + sup(2), 0, '표본의 크기로 나눈다: ' + fr('σ' + sup(2), nv), SMP + ' (' + nv + ' ≥ 2)'],
    [EXB + ' = ' + fr(mv, nv), 0, '평균은 나누지 않는다: ' + mv, SMP + ' (' + nv + ' ≥ 2)'],
    ['표본의 크기가 커지면 ' + SXB + ' 는 작아진다', 1, sqn + ' 에서 분모가 커진다'],
    ['표본의 크기가 커지면 ' + EXB + ' 도 커진다', 0, EXB + ' 는 표본의 크기와 상관없이 모평균'],
    [XB + ' 는 정규분포 N(' + mv + ', ' + fr('σ' + sup(2), nv) + ') 을 따른다', 1, '평균은 그대로, 분산은 ' + nv + ' 으로 나눈다', '정규분포 N(' + mv + ', σ' + sup(2) + ') 을 따르는 모집단, 표본의 크기 ' + nv],
    ['표본평균 ' + XB + ' 는 확률변수', 1, '추출한 표본에 따라 값이 달라진다'],
    ['모평균은 추출한 표본에 따라 달라진다', 0, '모평균은 모집단에 정해져 있는 값'],
    ['표본의 크기를 4배로 하면 ' + SXB + ' 는 ' + fr(1, 2) + '배', 1, sqn + ' 에서 ' + rt(4) + ' = 2']
  ]));
  var xb = v('x̄'), CIM = '모평균 ' + mv + ' 의 신뢰구간', C95 = '신뢰도 95% 로 추정한 ' + CIM + ' (모표준편차 σ, 표본의 크기 ' + nv + ')';
  kc('P6', 'ox2', 'o', 1, OX([
    ['신뢰도가 같으면, 표본의 크기가 클수록 신뢰구간의 길이는 짧다', 1, '길이는 ' + fr(1, rt(nv)) + ' 에 비례한다'],
    ['표본의 크기가 같으면, 신뢰도가 높을수록 신뢰구간의 길이는 짧다', 0, '신뢰도가 높을수록 신뢰구간의 길이는 길다'],
    ['같은 표본이면 신뢰도 99% 의 신뢰구간이 95% 의 신뢰구간보다 길다', 1, '2.58 이 1.96 보다 크다'],
    ['신뢰구간의 한가운데 값은 표본평균', 1, xb + ' 에서 같은 만큼씩 양쪽으로 벌린다', CIM],
    ['신뢰구간의 한가운데 값은 모평균', 0, '한가운데는 표본평균. 모평균은 모르는 값', CIM],
    [xb + ' ' + M + ' 1.96 ' + sqn + ' ≤ ' + mv + ' ≤ ' + xb + ' + 1.96 ' + sqn, 1, 'P(|' + ZV + '| ≤ 1.96) = 0.95', C95],
    ['신뢰도 99% 로 추정할 때는 1.96 대신 2.58 을 쓴다', 1, 'P(|' + ZV + '| ≤ 2.58) = 0.99'],
    ['신뢰도 95% 로 추정할 때는 2.58 을 쓴다', 0, '95% 는 1.96, 99% 가 2.58'],
    ['표본의 크기를 4배로 하면 신뢰구간의 길이는 ' + fr(1, 4) + '배', 0, rt(nv) + ' 에 반비례하므로 ' + fr(1, 2) + '배', '신뢰도는 그대로'],
    ['표본의 크기를 4배로 하면 신뢰구간의 길이는 ' + fr(1, 2) + '배', 1, '길이는 ' + fr(1, rt(nv)) + ' 에 비례한다', '신뢰도는 그대로'],
    ['길이는 2 × 1.96 × ' + sqn, 1, '신뢰구간의 양 끝 값의 차', C95],
    ['신뢰구간은 추출한 표본에 따라 달라질 수 있다', 1, '표본평균이 달라지면 신뢰구간도 달라진다'],
    ['신뢰구간은 모평균을 반드시 포함한다', 0, '포함하지 않는 경우도 있다']
  ]));
  var PN = '모비율 ' + pV + ', 표본의 크기 ' + nv;
  kc('P6', 'ox3', 'o', 1, OX([
    ['표본비율은 ' + fr(XV, nv), 1, '표본 가운데 그 성질을 가진 것의 비율', '표본 ' + nv + '개 가운데 ' + XV + '개가 그 성질을 가진다'],
    ['표본비율의 평균은 모비율과 같다', 1, 'E(표본비율) = ' + pV],
    ['표본비율의 분산은 ' + fr(pV + '(1 ' + M + ' ' + pV + ')', nv), 1, '이항분포의 분산 ' + npq + ' 를 ' + pwm(nv, 2) + ' 으로 나눈다', PN],
    ['표본비율의 분산은 ' + npq, 0, '그것은 이항분포의 분산. ' + pwm(nv, 2) + ' 으로 나눠야 한다', PN + ' (' + nv + ' ≥ 2)'],
    ['표본의 크기가 클수록 표본비율의 표준편차는 작아진다', 1, '분모의 ' + nv + ' 이 커진다'],
    ['표본비율은 추출한 표본에 따라 달라질 수 있다', 1, '표본비율은 확률변수'],
    ['모비율은 추출한 표본에 따라 달라진다', 0, '모비율은 모집단에 정해져 있는 값'],
    ['표본의 크기가 충분히 크면 표본비율은 근사적으로 정규분포를 따른다', 1, '이항분포가 정규분포에 가까워지기 때문'],
    ['신뢰도가 같으면, 표본의 크기가 클수록 모비율의 신뢰구간의 길이는 짧다', 1, '길이는 ' + fr(1, rt(nv)) + ' 에 비례한다'],
    ['표본비율은 1 보다 클 수 있다', 0, '비율은 0 이상 1 이하'],
    ['표본비율의 평균은 ' + fr(pV, nv), 0, '평균은 모비율 ' + pV + ' 그대로', PN + ' (' + nv + ' ≥ 2)'],
    ['표본의 크기가 클수록 표본비율의 표준편차는 커진다', 0, '분모의 ' + nv + ' 이 커지므로 작아진다'],
    ['표본비율은 ' + fr(nv, XV), 0, '뒤집혔다: ' + fr(XV, nv), '표본 ' + nv + '개 가운데 ' + XV + '개가 그 성질을 가진다']
  ]));

  // ── 카드 고르기 ──
  var recentC = [], lastK = [];
  function cardKey(g, r) { return g.id + '|' + (r.c || '') + '|' + (r.q || r.l + '|' + r.r); }
  function cardFin(g, r) {
    recentC.push(cardKey(g, r)); if (recentC.length > 60) recentC.shift();
    ['c', 'q', 'l', 'r', 'why'].forEach(function (k) { if (r[k]) r[k] = tidy(r[k]); });
    r.gid = g.id; r.u = g.u; r.k = g.k; r.lv = g.lv; return r;
  }
  function cardMake(g) {
    var r, i;
    for (i = 0; i < 8; i++) { r = g.f(); if (recentC.indexOf(cardKey(g, r)) < 0) break; }
    return cardFin(g, r);
  }
  // scope: '전체' · 교과 · 단원.  o = { kinds: 'vcso' 가운데 쓸 것, lv: 수 또는 함수(단원 id) → 그 단원에서 허용할 가장 높은 단계, avoid: [gid…] }
  function card(scope, o) {
    o = o || {}; var kinds = o.kinds || 'vcso', all = [], list = [], us = unitsOf(scope); if (!us.length) us = UNITS;
    us.forEach(function (u) { var mx = typeof o.lv === 'function' ? o.lv(u.id) : (o.lv || 3); (KC[u.id] || []).forEach(function (g) { if (kinds.indexOf(g.k) < 0) return; all.push(g); if (g.lv <= mx) list.push(g); }); });
    if (!list.length) list = all; if (!list.length) list = KCL.filter(function (g) { return kinds.indexOf(g.k) >= 0; }); if (!list.length) list = KCL;
    var fresh = list.filter(function (g) { return lastK.indexOf(g.id) < 0 && (!o.avoid || o.avoid.indexOf(g.id) < 0); }); if (!fresh.length) fresh = list;
    // 치기 4 : 가리기 4 : 가르기 3 : 긋기 2 의 비율로 종류부터 고른다(있는 종류 안에서)
    var W = { v: 4, o: 4, c: 3, s: 2 }, tot = 0, by = {}, k, x; fresh.forEach(function (g) { (by[g.k] = by[g.k] || []).push(g); });
    for (k in by) tot += W[k]; x = R() * tot; for (k in by) { x -= W[k]; if (x < 0) break; }
    var g = pick(by[k]); lastK.push(g.id); if (lastK.length > Math.max(1, Math.min(10, Math.floor(list.length / 2)))) lastK.shift();
    return cardMake(g);
  }
  function cardById(gid) { for (var i = 0; i < KCL.length; i++) if (KCL[i].id === gid) return cardMake(KCL[i]); return null; }
  /* 답이 정해진 치기 카드(괴물의 버릇 「물감」): 답이 1부터 9까지의 자연수인 것만 다룬다.
     nmap(단원): 그 단원의 치기 종류마다 40번씩 뽑아 본, 나온 답 → 종류의 목록(한 번 재어 두고 다시 쓴다).
     cardNums(scope, lv) 그 범위에서 낼 수 있는 답의 목록 · cardOf(scope, 답, { lv, avoid }) 그 답이 나오는 카드(없으면 null). lv 는 card() 와 같다. */
  var NMAP = {};
  function num9(a) { return /^[1-9]$/.test(String(a)) ? +a : 0; }
  function nmap(u) {
    if (NMAP[u]) return NMAP[u];
    var m = NMAP[u] = {}; (KC[u] || []).forEach(function (g) { if (g.k !== 'v') return; var seen = {}; for (var i = 0, x; i < 40; i++) { x = num9(g.f().a); if (x && !seen[x]) { seen[x] = 1; (m[x] = m[x] || []).push(g); } } });
    return m;
  }
  function numList(scope, x, lv) { var out = [], us = unitsOf(scope); if (!us.length) us = UNITS; us.forEach(function (u) { var mx = typeof lv === 'function' ? lv(u.id) : (lv || 3); (nmap(u.id)[x] || []).forEach(function (g) { if (g.lv <= mx) out.push(g); }); }); return out; }
  function cardNums(scope, lv) { var a = []; for (var x = 1; x < 10; x++) if (numList(scope, x, lv).length) a.push(x); return a; }
  function cardOf(scope, x, o) {
    o = o || {}; var all = numList(scope, x, o.lv), fresh = all.filter(function (g) { return lastK.indexOf(g.id) < 0 && (!o.avoid || o.avoid.indexOf(g.id) < 0); }), i, j, g, r, old;
    fresh = shufc(fresh).concat(shufc(all.filter(function (g) { return fresh.indexOf(g) < 0; })));
    for (i = 0; i < fresh.length; i++) {
      g = fresh[i]; old = null;
      for (j = 0; j < 160; j++) { r = g.f(); if (num9(r.a) !== x) continue; if (recentC.indexOf(cardKey(g, r)) < 0) break; old = old || r; r = null; }      // 얼마 전에 나온 식과 똑같으면 다른 것을 찾아 본다
      if (r && num9(r.a) !== x) r = null;
      if (r || old) { lastK.push(g.id); if (lastK.length > 10) lastK.shift(); return cardFin(g, r || old); }
    }
    return null;
  }
  function shufc(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(R() * (i + 1)), x = a[i]; a[i] = a[j]; a[j] = x; } return a; }
  // ══════════ 받아치기 카드 끝 ══════════

  window.MathGen = { textLen: textLen, cardLen: cardLen, fig: fig, UNITS: UNITS, ZUNITS: ZUNITS, G: G, gen: gen, byId: byId, unit: unit, same: same, parse: parse, val: val, okv: okv, ext: ext, tree: tree, num: num, amk: amk, Q: Q, qs: qs, C: C, P: P, fact: fact, pv: pv, pd: pd, cards: KC, cardList: KCL, card: card, zcards: ZKL, zcard: zcard, zcardById: zcardById, cardById: cardById, cardOf: cardOf, cardNums: cardNums };
})();
