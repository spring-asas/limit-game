// LIMIT 웹판 · 수식 조판
// 문제 생성기가 내는 표기(<i>·<sup>·<sub>, .fr 분수, .lim, .int, .sig, .rt 근호, .cases)를 LaTeX 로 옮겨 KaTeX(lib/katex)로 그린다.
// 한글은 그대로 두고 수식 부분만 조판한다. KaTeX 를 못 불러왔거나 조판에 실패하면 원래 표기를 그대로 보여 준다.
// 답 입력 칸(분수·근호 칸이 있는 수식 입력)도 여기서 만든다.
(function () {
  'use strict';
  var K = window.katex || null, MG = window.MathGen;
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }

  // ── 표기 읽기: 문자열 → 마디(글자 묶음 또는 { tag, cls, attrs, kids }) ──
  var ENT = { lt: '<', gt: '>', amp: '&', quot: '"', nbsp: ' ' };
  function parse(src) {
    var root = { kids: [] }, st = [root];
    String(src == null ? '' : src).split(/(<[^>]*>)/).forEach(function (t) {
      if (!t) return;
      var top = st[st.length - 1], m = t.charAt(0) === '<' ? /^<(\/?)([a-z][a-z0-9]*)([^>]*)>$/i.exec(t) : null;
      if (m) {
        var tag = m[2].toLowerCase();
        if (m[1]) { for (var i = st.length - 1; i > 0; i--) if (st[i].tag === tag) { st.length = i; break; } }
        else if (tag === 'br') top.kids.push({ tag: 'br', cls: '', attrs: '', kids: [] });
        else { var c = /class="([^"]*)"/.exec(m[3]), n = { tag: tag, cls: c ? c[1] : '', attrs: m[3], kids: [] }; top.kids.push(n); st.push(n); }
      } else top.kids.push(t.replace(/&(lt|gt|amp|quot|nbsp);/g, function (a, k) { return ENT[k]; }).replace(/&#(\d+);/g, function (a, d) { return String.fromCharCode(+d); }));
    });
    return root.kids;
  }
  function ser(nodes) { return nodes.map(function (n) { return typeof n === 'string' ? esc(n) : n.tag === 'br' ? '<br>' : '<' + n.tag + n.attrs + '>' + ser(n.kids) + '</' + n.tag + '>'; }).join(''); }
  function flat(nodes) { var o = []; nodes.forEach(function (n) { if (typeof n === 'string') { for (var i = 0; i < n.length; i++) o.push(n.charAt(i)); } else o.push(n); }); return o; }
  function isHan(c) { return /[\u1100-\u11FF\u3130-\u318F\uAC00-\uD7A3‘’“”]/.test(c); }
  var MCLS = { fr: 1, lim: 1, 'int': 1, sig: 1, rt: 1, cases: 1, up: 1, tx: 1 };
  function cls(n) { return (n.cls || '').split(' ')[0]; }
  function isMath(n) { return n.tag === 'i' || n.tag === 'sup' || n.tag === 'sub' || (n.tag === 'span' && MCLS[cls(n)] === 1); }
  function kidsOf(n, tag) { return n.kids.filter(function (k) { return typeof k !== 'string' && (!tag || k.tag === tag); }); }

  // ── 빗금 분수 → 위아래 분수 ──
  // "(X − m)/σ", "1/2", "n(n + 1)/2", "a / sin A" 처럼 빗금으로 쓴 분수를 찾아 .fr 마디로 바꾼다.
  // 분자·분모는 빗금에 붙어 있는 한 덩어리(수, 문자, 괄호 묶음, 근호, 지수)까지. 통째로 괄호 하나면 괄호를 벗긴다.
  var FRN = { i: 1, sup: 1, sub: 1 }, FRC = { fr: 1, rt: 1, up: 1 };
  function facNode(x) { return FRN[x.tag] === 1 || (x.tag === 'span' && FRC[cls(x)] === 1); }
  function facCh(c) { return /[0-9A-Za-z∞πθαβγσΔ°′'!]/.test(c); }
  function isSp(x) { return typeof x === 'string' && /\s/.test(x); }
  function isDig(x) { return typeof x === 'string' && /[0-9]/.test(x); }
  function fnAt(items, k) { var w = ''; for (var j = k; j < k + 3 && j < items.length; j++) w += typeof items[j] === 'string' ? items[j] : '#'; return /^(sin|cos|tan|log)$/.test(w) && !(typeof items[k + 3] === 'string' && /[A-Za-z]/.test(items[k + 3])) && !(k > 0 && typeof items[k - 1] === 'string' && /[A-Za-z]/.test(items[k - 1])); }
  function matchBack(items, k) { var d = 0; for (var j = k; j >= 0; j--) { var c = items[j]; if (typeof c !== 'string') continue; if (CLOSE[c]) d++; else if (OPEN[c]) { d--; if (!d) return OPEN[c] === items[k] ? j : -1; } } return -1; }
  function matchFwd(items, k) { var d = 0; for (var j = k; j < items.length; j++) { var c = items[j]; if (typeof c !== 'string') continue; if (OPEN[c]) d++; else if (CLOSE[c]) { d--; if (!d) return CLOSE[c] === items[k] ? j : -1; } } return -1; }
  function runBack(items, k) {   // k 에서 왼쪽으로 붙어 있는 덩어리의 시작 자리
    while (k >= 0) {
      var c = items[k], m;
      if (typeof c !== 'string') { if (facNode(c)) { k--; continue; } break; }
      if (CLOSE[c]) { m = matchBack(items, k); if (m < 0) break; k = m - 1; continue; }
      if (c === '|') { m = -1; for (var j = k - 1; j >= 0 && k - j < 40; j--) { if (items[j] === '|') { m = j; break; } if (items[j] === '=' || items[j] === ',') break; } if (m < 0 || m === k - 1) break; k = m - 1; continue; }
      if (c === '√' || facCh(c) || (c === '.' && isDig(items[k - 1]) && isDig(items[k + 1]))) { k--; continue; }
      break;
    }
    return k + 1;
  }
  function runFwd(items, k) {   // k 에서 오른쪽으로 붙어 있는 덩어리의 끝(다음 자리)
    var n = items.length;
    while (k < n) {
      var c = items[k], m;
      if (typeof c !== 'string') { if (facNode(c)) { k++; continue; } break; }
      if (OPEN[c]) { m = matchFwd(items, k); if (m < 0) break; k = m + 1; continue; }
      if (c === '|') { m = -1; for (var j = k + 1; j < n && j - k < 40; j++) { if (items[j] === '|') { m = j; break; } if (items[j] === '=' || items[j] === ',') break; } if (m < 0 || m === k + 1) break; k = m + 1; continue; }
      if (c === '√' || facCh(c) || (c === '.' && isDig(items[k - 1]) && isDig(items[k + 1]))) { k++; continue; }
      break;
    }
    return k;
  }
  function peel(a) { if (a.length >= 2 && (a[0] === '(' || a[0] === '{') && matchFwd(a, 0) === a.length - 1) return a.slice(1, -1); return a; }
  function slash(items) {
    if (items.indexOf('/') < 0) return items;
    items = items.slice();
    for (var s = 0; s < items.length; s++) {
      if (items[s] !== '/') continue;
      var le = s, rs = s + 1, loose = false, k;
      while (le > 0 && isSp(items[le - 1])) { le--; loose = true; }
      while (rs < items.length && isSp(items[rs])) { rs++; loose = true; }
      var ls = runBack(items, le - 1), re = rs;
      if (fnAt(items, re)) { re += 3; while (re < items.length && typeof items[re] !== 'string' && FRN[items[re].tag] === 1) re++; k = re; while (k < items.length && isSp(items[k])) k++; k = runFwd(items, k); if (k > re) re = k; }
      else re = runFwd(items, re);
      if (ls >= le || re <= rs) continue;
      if (loose) {   // "sin A / sin B": 빗금을 띄어 썼으면 함수 이름까지 분자로 본다
        k = ls; while (k > 0 && isSp(items[k - 1])) k--;
        if (k < ls) { while (k > 0 && typeof items[k - 1] !== 'string' && FRN[items[k - 1].tag] === 1) k--; if (k >= 3 && fnAt(items, k - 3)) ls = k - 3; }
      }
      var L = peel(items.slice(ls, le)), R = peel(items.slice(rs, re));
      if (!L.length || !R.length) continue;
      var node = { tag: 'span', cls: 'fr', attrs: ' class="fr"', kids: [{ tag: 'span', cls: '', attrs: '', kids: L }, { tag: 'span', cls: '', attrs: '', kids: R }] };
      items.splice(ls, re - ls, node); s = ls;
    }
    return items;
  }

  // ── 마디 → LaTeX ──
  var OPEN = { '(': ')', '[': ']', '{': '}' }, CLOSE = { ')': '(', ']': '[', '}': '{' };
  var FN = ['sin', 'cos', 'tan', 'log', 'lim', 'max', 'min'];
  var OPS = { '−': '-', '-': '-', '+': '+', '×': '\\times ', '÷': '\\div ', '·': '\\cdot ', '≤': '\\le ', '≥': '\\ge ', '≠': '\\ne ', '<': '<', '>': '>', '→': '\\to ', '⇔': '\\Leftrightarrow ', '⇒': '\\Rightarrow ', '∪': '\\cup ', '∩': '\\cap ', '\u2208': '\\in ', '\u2209': '\\notin ', '\u2282': '\\subset ', '\u2261': '\\equiv ', '\u223D': '\\backsim ', '\u22A5': '\\perp ', '\u2225': '\\parallel ', '…': '\\cdots ', '±': '\\pm ', '∓': '\\mp ', '≈': '\\approx ', ',': ',', '/': '/', ':': ':', ';': ';' };
  var ATOM = { '∞': '\\infty ', 'π': '\\pi ', 'θ': '\\theta ', 'α': '\\alpha ', 'β': '\\beta ', 'γ': '\\gamma ', 'σ': '\\sigma ', 'Π': '\\Pi ', 'Δ': '\\Delta ', '∅': '\\varnothing ', '°': '^{\\circ}', '%': '\\%', '′': "'", "'": "'", '!': '!', '.': '.', '½': '\\frac{1}{2}', '∠': '\\angle ', '△': '\\triangle ', '?': '{?}', '&': '\\&', '#': '\\#', '$': '\\$', '_': '\\_', '"': "''", '*': '*', '~': '\\sim ', '∴': '\\therefore ' };
  function conv(items, o) {
    o = o || {}; items = slash(items);
    var out = [], st = [], eqs = [], i = 0, n = items.length, base = false, gap = true, ls = '', pre = false, ints = 0, trig = false, ridx = null, big = false, fnb = false, tb = -1, lb = false, nb = 0, bo = -1, bars = [];
    function tall() { st.forEach(function (g) { g.tall = true; }); bars.forEach(function (g) { g.tall = true; }); }
    function put(s, isBase) { out.push(s); base = isBase !== false; gap = false; ls = ''; big = false; fnb = false; }
    function sub(nodes, opt) { opt = opt || {}; if (o.scr) opt.scr = true; return conv(flat(nodes), opt).tex; }
    function scr(nodes) { return conv(flat(nodes), { scr: true }).tex; }
    function str(k) { return k < n && typeof items[k] === 'string' ? items[k] : ''; }
    function peek(k) { while (k < n && typeof items[k] === 'string' && /\s/.test(items[k])) k++; return k < n ? items[k] : null; }
    function mac() { if (str(i) === '\u0304') { out[out.length - 1] = '\\overline{' + out[out.length - 1] + '}'; i++; } else if (str(i) === '\u0302') { out[out.length - 1] = '\\hat{' + out[out.length - 1] + '}'; i++; } }
    function el(e) {
      var c = cls(e), k = e.kids, a, b;
      if (e.tag === 'sup' || e.tag === 'sub') {
        var body = scr(k), isPre = !base || gap;
        if (big) { out.push((e.tag === 'sup' ? '^' : '_') + '{' + body + '}'); tall(); return; }   // ∑, ∫ 바로 뒤의 위·아래 끝
        if (isPre && e.tag === 'sup' && peek(i + 1) === '√') { ridx = body; return; }
        if (isPre || ls === e.tag) out.push('{}');
        out.push((e.tag === 'sup' ? '^' : '_') + '{' + body + '}');
        pre = isPre && e.tag === 'sub'; base = !isPre; gap = false; ls = e.tag; return;
      }
      if (e.tag === 'i') { put(sub(k, { ital: true })); pre = false; trig = false; return; }
      if (c === 'fr') { a = kidsOf(e, 'span'); put((o.scr ? '\\frac{' : '\\dfrac{') + (a[0] ? sub(a[0].kids) : '') + '}{' + (a[1] ? sub(a[1].kids) : '') + '}'); tall(); return; }
      if (c === 'lim') { a = kidsOf(e, 'small'); put('\\lim_{' + (a[0] ? scr(a[0].kids) : '') + '}', false); return; }
      if (c === 'int' || c === 'sig') {
        a = ''; b = ''; kidsOf(e, 'small').forEach(function (s) { if (cls(s) === 'ub') a = scr(s.kids); else b = scr(s.kids); });
        put((c === 'int' ? '\\int' : '\\sum') + '_{' + b + '}^{' + a + '}', false); if (c === 'int') ints++; tall(); return;
      }
      if (c === 'rt') { a = sub(k); put('\\sqrt{' + a + '}'); if (/\\d?frac/.test(a)) tall(); return; }
      if (c === 'cases') {
        put('\\begin{dcases}' + kidsOf(e, 'span').map(function (r) { var x = kidsOf(r, 'span'); return (x[0] ? sub(x[0].kids) : '') + ' & ' + (x[1] ? sub(x[1].kids) : ''); }).join(' \\\\[0.3em] ') + '\\end{dcases}'); tall(); return;
      }
      if (c === 'up') { put('\\mathrm{' + sub(k, { ital: true }) + '}'); return; }
      if (c === 'tx') {   // 글자 그대로 쓰는 조각. 그 안의 위첨자·아래첨자(m²)는 버리지 않고 첨자로 살린다
        var tw = '', flush = function () { if (tw) put('\\text{' + tw.replace(/[\\{}$#&_^~]/g, '').replace(/%/g, '\\%') + '}', false); tw = ''; };
        if (k.every(function (x) { return typeof x === 'string'; })) { put('\\text{' + k.join('').replace(/[\\{}$#&_^~]/g, '').replace(/%/g, '\\%') + '}', false); return; }
        k.forEach(function (x) {
          if (typeof x === 'string') { tw += x; return; }
          flush();
          if (x.tag === 'sup' || x.tag === 'sub') out.push((x.tag === 'sup' ? '^' : '_') + '{' + scr(x.kids) + '}'); else el(x);
        });
        flush(); return;
      }
      if (e.tag === 'br') { gap = true; return; }
      put(sub(k, o));
    }
    while (i < n) {
      var c = items[i], j, w;
      if (typeof c !== 'string') { el(c); i++; if (cls(c) === 'up') mac(); continue; }
      if (/\s/.test(c)) { gap = true; i++; continue; }
      if (isHan(c)) {   // 수식 안에 든 한글(조건 설명 등)
        w = gap && out.length ? ' ' : '';
        while (i < n && typeof items[i] === 'string' && (isHan(items[i]) || /\s/.test(items[i]))) w += items[i++];
        out.push('\\text{' + w + '}'); base = false; gap = /\s$/.test(w); ls = ''; continue;
      }
      if (/[0-9]/.test(c)) {
        w = ''; j = i;
        while (j < n && typeof items[j] === 'string' && (/[0-9]/.test(items[j]) || (items[j] === '.' && /[0-9]/.test(str(j + 1))))) w += items[j++];
        put(w); i = j; continue;
      }
      if (/[A-Za-z]/.test(c)) {
        if (o.ital) { put(c); i++; mac(); continue; }
        w = ''; j = i; while (j < n && typeof items[j] === 'string' && /[A-Za-z]/.test(items[j])) w += items[j++];
        var f = null; FN.forEach(function (x) { if (!f && w.indexOf(x) === 0) f = x; });
        if (f) { put('\\' + f + ' '); fnb = true; trig = /sin|cos|tan/.test(f); i += f.length; continue; }
        if (/^[A-Z]{2,}$/.test(w)) { put('\\mathrm{' + w + '}'); i = j; mac(); continue; }
        if (/[A-Z]/.test(c)) {
          if (pre || (peek(i + 1) === '(' && 'PEVBN'.indexOf(c) >= 0 && !trig)) put('\\mathrm{' + c + '}'); else put(c);
          pre = false; trig = false; i++; mac(); continue;
        }
        var nx = i + 1 < n ? items[i + 1] : null;
        if (c === 'd' && ints > 0 && nx && (typeof nx !== 'string' ? nx.tag === 'i' : /[a-z]/.test(nx))) { put('\\,d'); ints--; i++; continue; }
        put(c); trig = false; i++; mac(); continue;
      }
      if (c === '√') {
        var idx = ridx, arg = ''; ridx = null; j = i + 1;
        if (j < n && typeof items[j] !== 'string' && cls(items[j]) === 'rt') { arg = sub(items[j].kids); j++; }
        else if (str(j) === '(') {
          var d = 0, e2 = j; for (; e2 < n; e2++) { if (items[e2] === '(') d++; else if (items[e2] === ')') { d--; if (!d) break; } }
          if (e2 < n) { arg = conv(items.slice(j + 1, e2), {}).tex; j = e2 + 1; }
        } else if (/[0-9]/.test(str(j))) { while (/[0-9.]/.test(str(j))) arg += items[j++]; }
        else if (/[A-Za-z]/.test(str(j))) arg = items[j++];
        else if (j < n && typeof items[j] !== 'string' && items[j].tag === 'i') { arg = sub([items[j]]); j++; }
        put('\\sqrt' + (idx ? '[' + idx + ']' : '') + '{' + arg + '}'); if (/\\d?frac/.test(arg)) tall(); i = j; continue;
      }
      if (c === '∫') { put('\\int ', false); tall(); big = true; ints++; i++; continue; }
      if (c === 'Σ') { var bnd = items[i + 1]; if (bnd && typeof bnd !== 'string' && (bnd.tag === 'sub' || bnd.tag === 'sup')) { put('\\sum ', false); big = true; } else put('\\Sigma ', false); i++; continue; }   // 위아래 끝이 없는 Σ(「기호 Σ 를」)는 글자 크기로 쓴다
      if (OPEN[c]) {
        /* "t (t ≥ 0)" 처럼 띄어 쓴 괄호(조건)는 함숫값 f(x) 와 달리 띄어 놓는다. log₂ (x − 1), sin (π − θ) 와 거듭제곱이 붙는 인수 ₆C₅ (½)⁵ 는 그대로 붙인다 */
        if (c === '(' && gap && base && !fnb && out.length) { var mc = matchFwd(items, i), nxp = mc < 0 ? null : peek(mc + 1); if (!(nxp && typeof nxp !== 'string' && nxp.tag === 'sup')) out.push('\\;'); }
        st.push({ at: out.length, ch: c, tall: false }); out.push(c === '{' ? '\\{' : c); base = false; gap = false; ls = ''; fnb = false; i++; continue;
      }
      if (CLOSE[c]) {
        var g = st.length && st[st.length - 1].ch === CLOSE[c] ? st.pop() : null, cl = c === '}' ? '\\}' : c, nxe = i + 1 < n ? items[i + 1] : null;
        if (g && (g.tall || (c === ']' && nxe && typeof nxe !== 'string' && nxe.tag === 'sub'))) { out[g.at] = '\\left' + out[g.at]; out.push('\\right' + cl); } else if (g) { out[g.at] = '{' + out[g.at]; out.push(cl + '}'); } else out.push(cl);
        base = true; gap = false; ls = ''; i++; continue;
      }
      if (c === '=') { if (!st.length && o.root) eqs.push(out.length); put('=', false); i++; continue; }
      if (c === '|') { var mid = gap && /\s/.test(str(i + 1)), shut = !mid && base && nb > 0, gt = st[st.length - 1] || null, x; put(mid ? '\\mid ' : '|', false);
        if (shut) { nb--; for (x = bars.length - 1; x >= 0; x--) if (bars[x].g === gt) { if (bars[x].tall) { out[bars[x].at] = '\\left|'; out[out.length - 1] = '\\right|'; base = true; } bars.length = x; break; } }   // 분수가 든 절댓값은 막대도 그만큼 길게
        else if (!mid) { nb++; bo = out.length; bars.push({ at: out.length - 1, g: gt, tall: false }); }   // 닫는 절댓값 기호가 아니면 바로 뒤 자리를 적어 둔다
        i++; continue; }
      if ((c === '−' || c === '-') && bo === out.length && bo > 0) { put('{-}', false); i++; continue; }   // 절댓값 기호 바로 안의 음수 부호(|−h|): 뺄셈처럼 띄우지 않는다
      if (c === ',' && st.length && st[st.length - 1].ch === '{') { put(',\\,', false); i++; continue; }   // 집합 { } 바로 안의 쉼표: 원소가 붙어 보이지 않게 조금 더 띄운다
      if (OPS[c] !== undefined) { if ('+−-×÷±'.indexOf(c) >= 0) { if (gap && out.length) tb = out.length; else if (!out.length && /\s/.test(str(i + 1))) lb = true; } put(OPS[c], false); i++; continue; }
      if (c === '~' && (/^[pqrPQR]$/.test(str(i + 1)) || (items[i + 1] && items[i + 1].tag === 'i'))) { out.push('{\\sim}'); base = true; gap = false; i++; continue; }   // 조건의 부정 ~p: 글자에 붙여 쓴다
      if (ATOM[c] !== undefined) { out.push(ATOM[c]); base = true; gap = false; i++; continue; }
      if (c === '^' || c === '\\' || c === '`' || c === '\u0304' || c === '\u0302') { i++; continue; }
      put(c.charCodeAt(0) > 126 ? '\\text{' + c + '}' : c); i++;
    }
    /* 한글 사이에 낀 식이 연산 기호로 시작하거나 끝날 때(「… 4) +」 · 「(두 변의 곱) × sin」): 기호와 식 사이에만 연산 띄움을 넣는다. 글 쪽은 낱말 사이 띄어쓰기가 그 몫을 한다 */
    if (o.root && lb && out.length > 1) out[0] += /^\\(sin|cos|tan|log|lim|max|min) /.test(out[1]) ? '\\mkern1mu ' : '\\:';
    if (o.root && tb > 0 && tb === out.length - 1) out[tb] = '\\:' + out[tb];
    return { tex: out.join(''), out: out, eqs: eqs };
  }

  // ── 그리기 ──
  var cache = {}, cacheN = 0;
  function rend(tex, trust) {
    if (!K) return null;
    var key = (trust ? 'T' : 'N') + tex; if (cache[key] !== undefined) return cache[key];
    var h; try { h = K.renderToString(tex, { throwOnError: true, displayMode: false, output: 'html', strict: 'ignore', trust: !!trust }); } catch (e) { h = null; }
    if (!trust) { if (cacheN++ > 600) { cache = {}; cacheN = 0; } cache[key] = h; }
    return h;
  }
  var MATHY = /[A-Za-z0-9∞π√θαβγσ∫ΣΠΔ∅]/;
  function mathy(items) { return items.some(function (x) { return typeof x !== 'string' || MATHY.test(x); }); }
  function raw(items) { return items.map(function (x) { return typeof x === 'string' ? esc(x) : ser([x]); }).join(''); }
  // 짧은 수식과 거기에 바로 붙은 한글(3번, 2가지, 제3항)은 줄 끝에서 갈라지지 않게 한 묶음(.nbu.mxg)으로 싼다.
  // 식 뒤에 한 칸 띄어 쓰는 조사·어미("= 2 이다", "x = 1 에서")와 단위 이름("x 축", "0 꼴")도 같은 묶음에 넣는다.
  var GL = false, GO = '<span class="nbu mxg">';   // GL: 방금 그린 덩어리가 앞뒤 한글과 묶을 수 있는 짧은 수식 하나인가
  var PT = {}, PU = /^(축|좌표|절편|항|꼴|제곱|개|번|배|가지|자리|라디안)/;
  '의 일 인 에 에서 에서의 에서는 에서도 에는 에도 가 이 은 는 을 를 와 과 로 으로 로의 도 만 다 이다 이고 고 이며 며 이므로 므로 이면 면 이라 라 이라고 라고 이라는 라는 이야 야 이어야 여야 이니까 이지만 인데 인지 인가 임을 까지 까지의 부터 보다 만큼 씩 처럼 마다 뿐이다 이상 이하 미만 초과 이상의 이하의 이상인 이하인 이상일 이하일'.split(' ').forEach(function (w) { PT[w] = 1; });
  function joins(w) { return PT[w] === 1 || (w.length <= 5 && PU.test(w)); }
  var HANW = /[\u1100-\u11FF\u3130-\u318F\uAC00-\uD7A3]/;   // 한글만(따옴표는 빼고)
  function endsL(w) { var c = w.charCodeAt(w.length - 1); return c >= 0xAC00 && c <= 0xD7A3 && (c - 0xAC00) % 28 === 8; }   // 끝 글자의 받침이 ㄹ(일, 할, 커질, 있을 …)
  var GLMAX = 12;   // 묶는 수식의 길이 한도(너비 어림: 글자 1, 연산 기호 2, sin·log 같은 이름 3). 더 긴 식까지 묶으면 좁은 화면에서 묶음이 줄보다 넓어질 수 있다
  function wlen(tx) { return tx.replace(/\\(sin|cos|tan|log|lim|max|min)(?![a-zA-Z])/g, 'fff').replace(/\\(times|div|le|ge|ne|to|cdots|pm|approx|Leftrightarrow|Rightarrow|cup|cap)(?![a-zA-Z])|[-+=<>]/g, 'oo').replace(/\\(alpha|beta|gamma|theta|pi|sigma|infty|Pi|Delta)(?![a-zA-Z])/g, 'g').replace(/\\[a-zA-Z]+|[{}_^\s]/g, '').length; }
  function one(items) {   // 수식 한 덩어리
    var a = 0, b = items.length; while (a < b && typeof items[a] === 'string' && /\s/.test(items[a])) a++; while (b > a && typeof items[b - 1] === 'string' && /\s/.test(items[b - 1])) b--;
    var pre = raw(items.slice(0, a)), post = raw(items.slice(b)), mid = items.slice(a, b);
    GL = false;
    if (!mathy(mid)) return raw(items);
    var tx = conv(mid, { root: true }).tex, h = rend('\\displaystyle ' + tx), shortish = tx.replace(/\\[a-zA-Z]+|[{}_^\s]/g, '').length <= 22;
    GL = h !== null && shortish && !pre && !post && wlen(tx) <= GLMAX;
    return pre + (h === null ? raw(mid) : '<span class="mx' + (shortish ? ' nb' : '') + '">' + h + '</span>') + post;
  }
  // 한글 사이에 낀 한 구간 → { s: 글, he: 맨 앞이 묶을 수 있는 수식이면 그것이 끝나는 자리(아니면 −1), ta: 맨 뒤가 묶을 수 있는 수식이면 그것이 시작하는 자리(아니면 −1) }
  function run(items) {
    if (!mathy(items)) return { s: raw(items), he: -1, ta: -1 };
    var st = [], bad = {}, a = 0, b = items.length, i, c;
    items.forEach(function (x, k) { if (typeof x !== 'string') return; if (OPEN[x]) st.push(k); else if (CLOSE[x]) { if (st.length && items[st[st.length - 1]] === CLOSE[x]) st.pop(); else bad[k] = 1; } });
    st.forEach(function (k) { bad[k] = 1; });
    while (a < b && typeof items[a] === 'string' && (/[\s,.:;?]/.test(items[a]) || bad[a])) a++;
    while (b > a && typeof items[b - 1] === 'string' && (/[\s,.:;?]/.test(items[b - 1]) || bad[b - 1])) b--;
    var out = raw(items.slice(0, a)), cur = [], depth = 0, he = -1, ta = -1, first = true, s1;
    for (i = a; i < b; i++) {
      c = items[i];
      if (typeof c === 'string' && !bad[i]) { if (OPEN[c]) depth++; else if (CLOSE[c]) depth--; }
      if ((c === ',' || c === '.') && depth === 0 && i + 1 < b && typeof items[i + 1] === 'string' && /\s/.test(items[i + 1])) { s1 = one(cur); if (first && !out && GL) he = s1.length; first = false; out += s1 + c + ' '; cur = []; i++; continue; }
      cur.push(c);
    }
    s1 = one(cur);
    if (first && !out && GL) he = s1.length;
    if (GL && b === items.length) ta = out.length;
    return { s: out + s1 + raw(items.slice(b)), he: he, ta: ta };
  }
  function blocks(nodes) {
    var out = '', cur = [], hs = -1, open = false, pw = '';   // hs: out 끝에 붙어 있는 한글 낱말이 시작하는 자리(없으면 −1), open: 묶음이 열려 있는가, pw: out 끝의 한글 낱말
    function shut() { if (open) { out += '</span>'; open = false; } hs = -1; }
    function flush(han) {   // han: 바로 뒤에 한글이 오는가
      if (!cur.length) return;
      var r = run(cur), s = r.s, he = r.he, ta = han ? r.ta : -1; cur = []; pw = '';
      if (he >= 0 && (open || hs >= 0)) {   // 앞 한글에 바로 붙은 수식: 그 낱말부터 수식까지 묶는다
        if (!open) { out = out.slice(0, hs) + GO + out.slice(hs); open = true; }
        if (ta === 0) { out += s; hs = -1; return; }   // 수식 하나가 앞뒤 한글에 모두 붙었다: 묶음을 열어 둔다
        out += s.slice(0, he); s = s.slice(he); if (ta >= 0) ta -= he;
      }
      shut();
      if (ta >= 0) { out += s.slice(0, ta) + GO + s.slice(ta); open = true; } else out += s;
    }
    var fl = slash(flat(nodes));
    function word(j) { var w = ''; while (j < fl.length && typeof fl[j] === 'string' && HANW.test(fl[j])) w += fl[j++]; return w; }   // j 에서 시작하는 한글 낱말(닫는 따옴표 앞에서 끊는다: “… 8 인가”)
    fl.forEach(function (n, j) {
      if (typeof n === 'string') {
        if (!isHan(n)) { cur.push(n); return; }
        var L = cur.length, sp = L >= 2 && cur[L - 1] === ' ' && !(typeof cur[L - 2] === 'string' && /[\s,.:;?]/.test(cur[L - 2])) && joins(word(j));   // 식 + 한 칸 + 조사
        if (L === 1 && cur[0] === ' ' && n === '때' && endsL(pw)) { cur = []; out += '\u00A0'; pw = ''; if (!open) hs = -1; }   // "…ㄹ 때"(x = 1 일 때, 실수일 때, 커질 때, 있을 때)는 갈라놓지 않는다
        else {
          if (sp) cur.pop();
          flush(true);
          if (sp) { out += open ? '\u00A0' : ' '; if (!open) hs = -1; }   // 묶음 안의 빈칸은 줄을 바꾸지 않는 빈칸으로(줄 길이를 고르게 맞추는 칸에서 보통 빈칸이면 묶음이 칸 밖으로 밀려난다)
        }
        if (hs < 0 && !open) hs = out.length;
        out += n; pw += n;
      }
      else if (isMath(n)) cur.push(n);
      else if (n.tag === 'br') { flush(false); shut(); out += '<br>'; pw = ''; }
      else { flush(false); shut(); out += '<' + n.tag + n.attrs + '>' + blocks(n.kids) + '</' + n.tag + '>'; pw = ''; }
    });
    flush(false); shut(); return out;
  }
  // 글과 수식이 섞인 한 토막(문제, 힌트, 개념 설명)
  function html(src) { if (!K || src == null) return src == null ? '' : String(src); try { return blocks(parse(src)); } catch (e) { return String(src); } }

  // 풀이: 줄마다 한 단. 식만 있는 줄에 등호가 둘 이상이면 좁은 화면에서 등호를 맞춰 여러 줄로 쓴다(fit 이 판단).
  function lead(l) { return String(l).replace(/^\s*=\s*/, '(주어진 식) = ').replace(/^\s*→\s*/, '따라서 '); }
  function line(l) {
    if (!K) return lead(l);
    try {
      var nodes = parse(lead(l).replace(/^\s*\(주어진 식\)/, '<span class="tx">(주어진 식)</span>')), fl = flat(nodes), pure = !fl.some(function (x, k) { return x === '→' || ((x === ',' || x === '.') && k + 1 < fl.length && typeof fl[k + 1] === 'string' && /\s/.test(fl[k + 1])); }) && nodes.every(function (n) { return typeof n === 'string' ? !/[\u1100-\u11FF\u3130-\u318F\uAC00-\uD7A3]/.test(n) : isMath(n); });
      if (pure) {
        var r = conv(fl, { root: true });
        if (r.eqs.length >= 2) {
          var h = rend('\\displaystyle ' + r.tex), rows = [], k;
          for (k = 0; k < r.eqs.length; k++) rows.push((k ? '' : '\\displaystyle ' + r.out.slice(0, r.eqs[0]).join('')) + ' &\\displaystyle = ' + r.out.slice(r.eqs[k] + 1, k + 1 < r.eqs.length ? r.eqs[k + 1] : r.out.length).join(''));
          if (h !== null) return '<span class="mx mxc" data-al="' + esc('\\begin{aligned}' + rows.join(' \\\\[0.45em] ') + '\\end{aligned}') + '">' + h + '</span>';
        }
      }
      return blocks(nodes);
    } catch (e) { return lead(l); }
  }
  function sol(lines) {
    if (!Array.isArray(lines)) lines = String(lines == null ? '' : lines).split(/<br\s*\/?>/);
    return lines.map(function (l) { return '<div class="sl">' + line(POLITE(l)) + '</div>'; }).join('');
  }
  function POLITE(l) { return pol(l, true); }
  // LaTeX 가 든 글("…$식$…", 기출 풀이·힌트): 달러 사이만 수식으로 그린다. 줄바꿈은 단을 나눈다.
  var HAN0 = /^(?:일\u00A0때[\u1100-\u11FF\u3130-\u318F\uAC00-\uD7A3]*|[\u1100-\u11FF\u3130-\u318F\uAC00-\uD7A3]+)/, HAN1 = /[\u1100-\u11FF\u3130-\u318F\uAC00-\uD7A3]+$/;
  function tex1(src) {
    var segs = String(src == null ? '' : src).split('$'), n = segs.length, H = [], G = [], out = '', open = false, i, t, m, hd, tl;
    for (i = 0; i < n; i += 2) segs[i] = segs[i].replace(/([\uAC00-\uD7A3]) 때/g, function (m, c) { return endsL(c) ? c + '\u00A0때' : m; });   // "…ㄹ 때"는 갈라놓지 않는다
    for (i = 1; i < n; i += 2) { H[i] = rend(segs[i]); G[i] = H[i] !== null && wlen(segs[i]) <= GLMAX; }
    for (i = 0; i < n; i++) {
      if (i % 2) {   // 수식: 짧으면 바로 붙은 한글과 묶는다
        m = G[i] && i + 1 < n && HAN0.test(segs[i + 1]);
        if (m && !open) { out += GO; open = true; }
        out += H[i] === null ? esc(segs[i]) : '<span class="mx' + (segs[i].replace(/\\[a-zA-Z]+|[{}_^\s]/g, '').length <= 22 ? ' nb' : '') + '">' + H[i] + '</span>';
        if (open && !m) { out += '</span>'; open = false; }
        continue;
      }
      t = segs[i]; hd = open ? (HAN0.exec(t) || [''])[0] : ''; t = t.slice(hd.length); out += esc(hd);
      if (open && (t || i + 1 >= n || !G[i + 1])) { out += '</span>'; open = false; }
      if (open) continue;   // 한글만 낀 채 다음 수식으로 이어진다
      tl = i + 1 < n && G[i + 1] ? (HAN1.exec(t) || [''])[0] : '';
      out += esc(t.slice(0, t.length - tl.length));
      if (tl) { out += GO + esc(tl); open = true; }
    }
    return out;
  }
  function texs(src) { return String(src == null ? '' : src).split('\n').filter(function (l) { return l.trim(); }).map(function (l) { return '<div class="sl">' + tex1(l) + '</div>'; }).join(''); }
  // 답 나무 → LaTeX
  function tbase(q) { var plain = q.every(function (it) { return typeof it === 'string' && /[0-9.π]/.test(it); }); return plain ? ttex(q) : '\\left(' + ttex(q) + '\\right)'; }
  function ttex(t) { return t.map(function (it) { return typeof it === 'string' ? (it === '−' ? '-' : it === 'π' ? '\\pi ' : it) : it.t === 'f' ? '\\dfrac{' + ttex(it.n) + '}{' + ttex(it.d) + '}' : it.t === 'p' ? '{' + tbase(it.b) + '}^{' + ttex(it.e).replace(/\\dfrac/g, '\\frac') + '}' : it.t === 'l' ? '\\log' + (it.b.length ? '_{' + ttex(it.b) + '}' : '') + '{' + ttex(it.a) + '}' : '\\sqrt' + (it.k ? '[' + ttex(it.k) + ']' : '') + '{' + ttex(it.r) + '}'; }).join(''); }
  function ans(a) {
    var t = MG.tree(a), h = t ? rend('\\displaystyle ' + ttex(t)) : null;
    return h === null ? esc(String(a).replace(/-/g, '−')) : '<span class="mx">' + h + '</span>';
  }
  // 화면에 붙인 뒤 부르는 다듬기: 너무 넓은 식은 줄이고, 등호가 이어지는 풀이 줄은 넘치면 등호를 맞춰 세로로 쓴다.
  function boxOf(el) { var p = el.parentNode; while (p && p.nodeType === 1 && getComputedStyle(p).display === 'inline') p = p.parentNode; return p; }
  function room(p) { var cs = getComputedStyle(p); return p.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight); }
  function fit(root) {
    if (!K || !root || !root.querySelectorAll) return;
    var list = root.querySelectorAll('.mx:not(.mxd)'), i, el, p, w, av, rs, k, n, m, r;
    for (i = 0; i < list.length; i++) {
      el = list[i]; p = boxOf(el); if (!p || !el.offsetParent && !el.getClientRects().length) continue;
      el.classList.add('mxd'); av = room(p); if (av < 40) continue;
      rs = el.getClientRects();
      if (el.classList.contains('mxc') && rs.length > 1) {
        var keep = el.innerHTML, h = rend(el.getAttribute('data-al'));
        if (h !== null) {
          el.innerHTML = h; el.classList.add('mxb'); w = el.offsetWidth;
          if (w > av) { if (av / w >= .7) el.style.fontSize = Math.floor(av / w * 98) + '%'; else { el.innerHTML = keep; el.classList.remove('mxb'); } }
          rs = el.getClientRects();
        }
      }
      w = 0; for (k = 0; k < rs.length; k++) w = Math.max(w, rs[k].width);
      if (w > av + 1 && el.classList.contains('nb')) { el.classList.remove('nb'); if (el.parentNode.classList.contains('mxg')) el.parentNode.classList.remove('nbu'); rs = el.getClientRects(); w = 0; for (k = 0; k < rs.length; k++) w = Math.max(w, rs[k].width); }
      if (w > av + 1 && !el.style.fontSize) el.style.fontSize = Math.max(55, Math.floor(av / w * 98)) + '%';
    }
    list = root.querySelectorAll('.mxg.nbu');   // 수식과 한글을 묶은 것이 칸보다 넓으면 묶음을 푼다
    for (i = 0; i < list.length; i++) { el = list[i]; p = boxOf(el); if (!p || !el.getClientRects().length) continue; av = room(p); if (av >= 40 && el.getBoundingClientRect().width > av + 1) el.classList.remove('nbu'); }
    list = root.querySelectorAll('.mx');   // 개념 카드: 긴 식 뒤에 한 칸 띄어 쓴 조사도 식에서 떨어지지 않게 한다. 그래서 칸을 넘으면 되돌린다
    for (i = 0; i < list.length; i++) {
      el = list[i]; if (!el.closest('.lc') || !el.getClientRects().length) continue;
      while (el.parentNode.lastChild === el && /^(SPAN|EM|B)$/.test(el.parentNode.tagName) && !el.parentNode.classList.contains('ls')) el = el.parentNode;
      n = el.nextSibling; m = n && n.nodeType === 3 ? /^ ([\uAC00-\uD7A3]+)/.exec(n.data) : null; if (!m || !joins(m[1])) continue;
      p = boxOf(el); if (!p) continue; n.data = '\u00A0' + n.data.slice(1);
      r = document.createRange(); r.setStart(n, 0); r.setEnd(n, m[0].length); rs = getComputedStyle(p);
      if (r.getBoundingClientRect().right > p.getBoundingClientRect().right - parseFloat(rs.paddingRight) - parseFloat(rs.borderRightWidth) + 1) n.data = ' ' + n.data.slice(1);
    }
  }

  // ── 답 입력 칸 ──
  // 낱자(숫자·소수점·−)와 분수 { t:'f', n, d }, 근호 { t:'r', r } 로 된 나무를 고친다. 커서는 (줄, 자리).
  // 식으로 쓰는 답(field(el, true)): 거듭제곱 { t:'p', b, e }, 로그 { t:'l', b, a }, 거듭제곱근 { t:'r', k, r }, 낱자 π · + · 가운데의 − 가 더 있다.
  function slots(it) { return it.t === 'f' ? ['n', 'd'] : it.t === 'p' ? ['b', 'e'] : it.t === 'l' ? ['b', 'a'] : it.k ? ['k', 'r'] : ['r']; }
  function field(el, X) {
    var root = [], cur = { s: root, i: 0 }, MAX = X ? 18 : 12, ids = [];
    function walk(seq, fn, par) { fn(seq, par); seq.forEach(function (it) { if (typeof it === 'string') return; slots(it).forEach(function (k) { walk(it[k], fn, { seq: seq, it: it, slot: k }); }); }); }
    function parOf(seq) { var r = null; walk(root, function (s, p) { if (s === seq) r = p || null; }); return r; }
    function inside(seq, t) { var p = parOf(seq); while (p) { if (p.it.t === t) return true; p = parOf(p.seq); } return false; }
    function size() { var c = 0; walk(root, function (s) { s.forEach(function (it) { c += typeof it === 'string' ? 1 : 2; }); }); return c; }
    function order() { var o = []; (function go(seq) { for (var i = 0; i <= seq.length; i++) { o.push({ s: seq, i: i }); var it = seq[i]; if (it && typeof it !== 'string') slots(it).forEach(function (k) { go(it[k]); }); } })(root); return o; }
    function step(dir) { var o = order(), k = 0; for (var i = 0; i < o.length; i++) if (o[i].s === cur.s && o[i].i === cur.i) k = i; k += dir; if (k >= 0 && k < o.length) cur = o[k]; }
    function tex(seq) {
      var id = ids.push(seq) - 1, s = '', C = '\\htmlClass{mcur}{\\vphantom{0}}';
      if (!seq.length) s = seq === root ? '' : '\\htmlClass{' + (cur.s === seq ? 'mslot mslon' : 'mslot') + '}{0}';   // 빈 칸: 보이지 않는 0 한 글자 크기
      else for (var i = 0; i <= seq.length; i++) {
        if (cur.s === seq && cur.i === i) s += C;
        var it = seq[i]; if (it === undefined) break;
        s += typeof it === 'string' ? (it === '−' ? '-' : it === '.' ? '{.}' : it === 'π' ? '\\pi ' : it) : it.t === 'f' ? '\\dfrac{' + tex(it.n) + '}{' + tex(it.d) + '}' : it.t === 'p' ? '{' + tex(it.b) + '}^{' + tex(it.e) + '}' : it.t === 'l' ? '\\log' + (it.b.length || cur.s === it.b ? '_{' + tex(it.b) + '}' : '') + '{' + tex(it.a) + '}' : '\\sqrt' + (it.k ? '[' + tex(it.k) + ']' : '') + '{' + tex(it.r) + '}';   // 밑을 비운 log(상용로그)는 밑 칸을 떠나면 칸을 그리지 않는다
      }
      return seq === root ? s : '\\htmlData{p=' + id + '}{' + s + '}';
    }
    function plain(seq) { return seq.map(function (it) { return typeof it === 'string' ? it : it.t === 'f' ? '(' + plain(it.n) + ')/(' + plain(it.d) + ')' : it.t === 'p' ? '(' + plain(it.b) + ')^(' + plain(it.e) + ')' : it.t === 'l' ? 'log_(' + plain(it.b) + ')(' + plain(it.a) + ')' : (it.k ? '[' + plain(it.k) + ']' : '') + '√(' + plain(it.r) + ')'; }).join(''); }
    function draw() {
      if (!root.length) { el.innerHTML = ''; return; }
      ids = []; var h = K ? rend('\\displaystyle ' + tex(root), true) : null;
      el.innerHTML = h === null ? esc(plain(root)) : h;
    }
    function ins(x) { cur.s.splice(cur.i, 0, x); cur.i++; }
    function isOp(c) { return c === '+' || c === '−'; }
    function press(k) {
      var s = cur.s, i = cur.i, p, j, it, sl;
      if (k === 'C') { root = []; cur = { s: root, i: 0 }; }
      else if (k === '⌫') {
        if (i > 0) { it = s[i - 1]; if (typeof it === 'string') { s.splice(i - 1, 1); cur.i--; } else { sl = slots(it); cur = { s: it[sl[sl.length - 1]], i: it[sl[sl.length - 1]].length }; } }
        else if ((p = parOf(s))) {
          sl = slots(p.it); j = sl.indexOf(p.slot);
          if (j > 0) cur = { s: p.it[sl[j - 1]], i: p.it[sl[j - 1]].length };
          else { j = p.seq.indexOf(p.it); var body = []; sl.forEach(function (q) { body = body.concat(p.it[q]); }); p.seq.splice.apply(p.seq, [j, 1].concat(body)); cur = { s: p.seq, i: j }; }
        }
      }
      else if (k === 'N') step(1);
      else if (k === 'B') step(-1);
      else if (k === '−' && X && i > 0) { if (isOp(s[i - 1])) s[i - 1] = '−'; else if (size() < MAX) ins('−'); else return false; }
      else if (k === '−') { if (s[0] === '−') { s.shift(); cur.i = Math.max(0, i - 1); } else if (size() < MAX) { s.unshift('−'); cur.i++; } }
      else if (k === '+' && X) { if (i === 0 || size() >= MAX) return false; if (isOp(s[i - 1])) s[i - 1] = '+'; else ins('+'); }
      else if (k === 'π' && X) { if (size() >= MAX) return false; ins('π'); }
      else if (k === 'F') {
        if (inside(s, 'f') || size() >= MAX) return false;
        j = i; while (j > 0 && (typeof s[j - 1] !== 'string' ? s[j - 1].t === 'r' || s[j - 1].t === 'p' : /[0-9.π]/.test(s[j - 1]))) j--;
        var top = s.splice(j, i - j); it = { t: 'f', n: top, d: [] }; s.splice(j, 0, it); cur = top.length ? { s: it.d, i: 0 } : { s: it.n, i: 0 };
      }
      else if (k === 'R') { if (inside(s, 'r') || size() >= MAX) return false; it = { t: 'r', r: [] }; ins(it); cur = { s: it.r, i: 0 }; }
      else if (k === 'K' && X) { if (inside(s, 'r') || size() >= MAX) return false; it = { t: 'r', k: [], r: [] }; ins(it); cur = { s: it.k, i: 0 }; }
      else if (k === 'P' && X) {   // 지수: 바로 앞에 쓴 수(또는 근호 하나)를 밑으로 삼는다. 앞에 아무것도 없으면 밑 칸부터 쓴다
        if (inside(s, 'p') || size() >= MAX) return false;
        j = i; while (j > 0 && typeof s[j - 1] === 'string' && /[0-9.π]/.test(s[j - 1])) j--;
        if (j === i && i > 0 && typeof s[i - 1] !== 'string' && s[i - 1].t === 'r') j = i - 1;
        var base = s.splice(j, i - j); it = { t: 'p', b: base, e: [] }; s.splice(j, 0, it); cur = base.length ? { s: it.e, i: 0 } : { s: it.b, i: 0 };
      }
      else if (k === 'L' && X) { if (inside(s, 'l') || size() >= MAX) return false; it = { t: 'l', b: [], a: [] }; ins(it); cur = { s: it.b, i: 0 }; }
      else if (/^[0-9.]$/.test(k)) { if (size() >= MAX) return false; ins(k); }
      else return false;
      draw(); return true;
    }
    // 칸 고르기: KaTeX 의 겹친 층 때문에 누른 요소가 칸이 아닐 수 있어, 누른 자리가 들어 있는 가장 작은 칸을 찾는다.
    el.onclick = function (e) {
      if (!root.length) return;
      var best = null, area = 1e9, list = el.querySelectorAll('[data-p]');
      for (var k = 0; k < list.length; k++) {
        var r = list[k].getBoundingClientRect(), pad = 6;
        if (e.clientX >= r.left - pad && e.clientX <= r.right + pad && e.clientY >= r.top - pad && e.clientY <= r.bottom + pad && r.width * r.height < area) { area = r.width * r.height; best = ids[+list[k].getAttribute('data-p')]; }
      }
      cur = best ? { s: best, i: best.length } : { s: root, i: root.length }; draw();
    };
    draw();
    return { press: press, tree: function () { return root; }, clear: function () { press('C'); }, empty: function () { return !root.length; },
      set: function (a) { root = MG.tree(a) || []; cur = { s: root, i: root.length }; draw(); } };
  }
  // 답 문자열을 자판으로 치는 순서(점검용): 분수는 분자 → '/' → 분모 → '>', 근호는 'r' → 안 → '>'
  function keysOf(a) {
    var t = MG.tree(a) || [];
    return (function go(seq) { return seq.map(function (it) { return typeof it === 'string' ? (it === '−' ? '-' : it === 'π' ? 'p' : it) : it.t === 'f' ? go(it.n) + '/' + go(it.d) + '>' : it.t === 'p' ? go(it.b) + '^' + go(it.e) + '>' : it.t === 'l' ? 'l' + go(it.b) + '>' + go(it.a) + '>' : it.k ? 'k' + go(it.k) + '>' + go(it.r) + '>' : 'r' + go(it.r) + '>'; }).join(''); })(t);
  }

  // 답을 자판의 단추로 누르는 차례(따라 하기 안내): 분수는 분자 → 「분수」 → 분모, 근호는 「근호」 → 안. nx 는 칸에서 나올 때 누르는 단추(큰 자판 'N', 작은 자판은 'F')
  //   식으로 쓰는 답: 지수는 밑 → 「지수」 → 지수, 로그는 「log」 → 밑 → 다음 칸 → 진수, 거듭제곱근은 「n제곱근」 → 근지수 → 다음 칸 → 안
  var PADK = { '-': '−', '/': 'F', 'r': 'R', '^': 'P', 'l': 'L', 'k': 'K', 'p': 'π' };
  function padKeys(a, nx) { var s = keysOf(a).replace(/>+$/, ''), o = [], i, c; for (i = 0; i < s.length; i++) { c = s.charAt(i); o.push(c === '>' ? (nx || 'N') : PADK[c] || c); } return o; }

  // ── 설명 글의 끝말을 존댓말로(2027-01-01 "풀이 설명에서 반말하는 거 존댓말로 바꿔"): 해라체(…이다 · 한다) → 합니다체, 해체(…야 · 해 · 봐) → 해요체.
  //    풀이 · 힌트 · 개념 카드 · 개념 노트에만 쓴다. 이야기 대사와 해설 줄에는 쓰지 않는다.
  //    바꾸면서 새로 생기는 글자(글꼴 묶음에 들어가도록 여기 적어 둔다): 갭깁꿉뀝냅뉩늡닙돕됩둡뗍뜁랍룹릅맙멉몹밉봅뺍삽섭셉쌉쏩씁옵웁읍잽줍찹춥칩큽킵폅풉핍힙 겁굽눕듭뵙쥡깹댑맵뱁샙앱챕탭팹햅랩켭볍엽협숩뭅붑툽
  function jong(ch) { var c = ch.charCodeAt(0) - 0xAC00; return c < 0 || c > 11171 ? -1 : c % 28; }
  function setJong(ch, j) { var c = ch.charCodeAt(0) - 0xAC00; return String.fromCharCode(0xAC00 + c - c % 28 + j); }
  var NOUN_I = /(넓이|길이|높이|깊이|(^|[^공편교오])차이|사이|종이|놀이|풀이|먹이|^나이)$/;
  var ADJ0 = /(하|크|아니|다르|빠르|느리|이르|고르|바르|나쁘|아프|기쁘|되|모르|오르|부르|자르|누르|흐르)$/, NOUN_HA = /(이하|지하|천하)$/;
  // 「…다」로 끝나는 낱말(다 를 뗀 것)을 합니다체로
  function da(w) {
    if (!w) return '입니다';
    var n = w.length, L = w.charAt(n - 1), j = jong(L), P = n > 1 ? w.charAt(n - 2) : '', pj = P ? jong(P) : -1;
    if (/(입니|습니)$/.test(w) || (L === '니' || L === '시') && pj === 17) return null;             // 이미 존댓말(…니다)
    if (L === '이') { if (NOUN_I.test(w)) return w + '입니다'; return w.slice(0, -1) + '입니다'; }
    if (/아니$/.test(w)) return w.slice(0, -1) + '닙니다';
    if (j === 4) {                                                                         // …ㄴ다
      if (L === '는' && pj > 0) return w.slice(0, -1) + '습니다';                           // 찾는다 → 찾습니다
      return w.slice(0, -1) + setJong(L, 17) + '니다';                                     // 한다 → 합니다
    }
    if (j === 8) return w.slice(0, -1) + setJong(L, 17) + '니다';                           // 길다 → 깁니다
    if (j === 0) {
      if (NOUN_HA.test(w)) return w + '입니다';
      if (ADJ0.test(w)) return w.slice(0, -1) + setJong(L, 17) + '니다';                    // 크다 → 큽니다
      return w + '입니다';                                                                  // 짝수다 → 짝수입니다
    }
    return w + '습니다';                                                                    // 같다 · 있다 · 없다
  }
  var HORT = /(하|보|놓|쓰|빼|두|말)$/;
  function pone(m, w, p) {
    var n = w.length, L = n ? w.charAt(n - 1) : '', j = n ? jong(L) : -1, P = n > 1 ? w.charAt(n - 2) : '', pj = P ? jong(P) : -1, st, r;
    if (!n) return m;
    if (/(니다|니까|세요|시오|요|죠)$/.test(w) && !/아니다$/.test(w)) return m;   // 아니다 는 「…니다」로 끝나도 존댓말이 아니다
    if (L === '다') {
      r = da(w.slice(0, -1)); if (r === null) return m;
      return (p === '?' ? r.replace(/니다$/, '니까') : r) + p;
    }
    if (L === '까') return w + '요' + p;                                                    // 될까? → 될까요?
    if (L === '가' && pj === 4) {                                                           // …는가 · 인가 · 한가
      if (P === '는') return w.slice(0, -2) + '나요' + p;
      return w + '요' + p;
    }
    if (p === '?') { if (L === '나' && n > 1 && (pj === 20 || pj === 0)) return w + '요' + p; return m; }
    if (L === '자' && n > 1) {                                                              // 하자 → 합시다
      st = w.slice(0, -1); if (!HORT.test(st)) return m;
      if (/말$/.test(st)) return st.slice(0, -1) + '맙시다' + p;
      return st.slice(0, -1) + setJong(st.charAt(st.length - 1), jong(st.charAt(st.length - 1)) === 0 ? 17 : jong(st.charAt(st.length - 1))) + (jong(st.charAt(st.length - 1)) === 0 ? '' : '읍') + '시다' + p;
    }
    if (/하여라$/.test(w)) return w.slice(0, -2) + '세요' + p;
    if (w === '마') return '마세요' + p;
    if (L === '야') {                                                                       // …이야 · 야
      if (/아니야$/.test(w)) return w.slice(0, -1) + '에요' + p;
      if (P === '이' && NOUN_I.test(w.slice(0, -1))) return w.slice(0, -1) + '예요' + p;
      if (P === '이' && (n === 2 || jong(w.charAt(n - 3)) > 0)) return w.slice(0, -2) + '이에요' + p;
      if (n === 1) return '예요' + p;
      if (pj === 0) return w.slice(0, -1) + '예요' + p;
      return m;
    }
    if (j === 0 && /[아어해봐돼써워져줘려겨쳐혀켜여커춰꿔눠와빼라]$/.test(L)) {
      if (L === '라' && !/(골라|빨라|달라|따라|몰라|갈라|올라|잘라|눌러)$/.test(w)) return m;
      if (L === '해' && n === 1) return m;
      return w + '요' + p;
    }
    if (w === '세' || /(쪼개|나타내|끝내|보내|지내)$/.test(w) || w === '내' || w === '커') return w + '요' + p;
    return m;
  }
  var RE = /([가-힣]*)([.!?])(?=$|[\s)”’"'」<⏎\\])/g, REEND = /([가-힣]*다)((?:<\/[a-z]+>)*)$/, RETAG = /([가-힣]+)((?:<\/[a-z]+>)+)([.!?])(?=$|[\s)”’"'」<⏎\\])/g;
  var NOEND = /(보|마|에|둘 |모두 |바)$/, RECOL = /([가-힣]+다)(?=: |\([^()]{1,24}\)[.])/g;
  function pol(s, end) {
    if (typeof s !== 'string' || !/[가-힣]/.test(s)) return s;
    s = s.replace(/(야|게|히|을|를|도|만|꼭|안|못|리|럼|같이|대로) 해([.!])(?=$|[\s)”’"'」<⏎\\])/g, '$1 해요$2').replace(RE, pone).replace(RETAG, function (m, w, t, p) { var r = pone(w + p, w, p); return r === w + p ? m : r.slice(0, -1) + t + p; });
    s = s.replace(RECOL, function (m, w) { var st = w.slice(0, -1), r = NOEND.test(st) ? null : da(st); return r === null ? m : r; });
    if (end) s = s.replace(REEND, function (m, w, t, at) { var st = w.slice(0, -1), pre = s.slice(0, at), r; if (NOEND.test(st) || !st && !/[0-9A-Za-z)°πθ] $/.test(pre) || !st && NOEND.test(pre)) return m; r = da(st); return r === null ? m : r + t; });
    return s;
  }
  // "…$식$…" 꼴(기출 힌트 · 풀이): 달러 밖의 글만 바꾼다
  function polTex(s) { if (typeof s !== 'string') return s; var a = s.split('$'), i; for (i = 0; i < a.length; i += 2) a[i] = pol(a[i]); return a.join('$'); }
  window.MX = { ok: !!K, pol: pol, polx: polTex, html: html, sol: sol, tex: tex1, texs: texs, ans: ans, fit: fit, field: field, keysOf: keysOf, padKeys: padKeys, conv: conv, parse: parse, flat: flat };
})();
