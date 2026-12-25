// LIMIT 웹판 · 그림으로 배우는 개념 — 틀과 그림 도구
// 단원의 글(주제와 카드)은 lessons.js 가 LEARN.add 로 넣는다. 여기에는 카드를 그리는 법과 그림 도구만 있다.
//   주제 { n: 이름, s: 한 줄 소개, ty: [이 주제가 바탕인 문제 유형 열쇠], chk: [확인 문제로 낼 생성기 id], cards: [카드], gist: 요약(없으면 첫 '정리' 카드),
//          gk: { 유형 열쇠: 그 유형의 문제를 풀다 여는 창에만 쓰는 요약 } }  요약 = { t0: [그림 앞의 글], f: 그림, box: [식], t: [글] }
//   카드 { k: 종류(hook 상황 · see 그림 · word 말 바꾸기 · rule 정리 · walk 따라 풀기 · trap 자주 틀리는 곳), h: 제목,
//          t0: [그림 앞의 글], f: [그림 이름, 값] 또는 값(v)을 받아 그것을 돌려주는 함수, ctl: 조작(step 단추 · tabs 고르기 · slide 밀기), cap: 그림 아래 한 줄(문자열 또는 함수),
//          rows: [[쉬운 말, 교과서 말]], box: [식], bad·good: 틀린 풀이와 바른 풀이, t: [글], q·steps·a: 문제와 한 줄씩 여는 풀이 [[줄, 까닭]] 와 답, ask: [물음, 답] }
// 글은 개념 노트와 같은 표기(<i>·<sup>·<sub>·빗금 분수)로 쓰고 tex.js 가 조판한다. 그림 속 글자는 SVG 라서 여기의 mt()·fr() 로 쓴다.
(function () {
  'use strict';
  var MG = window.MathGen || null;
  var INK = '#221d3d', BLU = '#2f2a8a', RED = '#9a3348', GRN = '#1f7a63', AMB = '#a8650a', GRY = '#8d87a8';
  var fBLU = 'rgba(74,64,160,.2)', fRED = 'rgba(154,51,72,.18)', fGRN = 'rgba(31,122,99,.2)', fAMB = 'rgba(224,160,30,.34)', fGRY = 'rgba(34,29,61,.08)';
  var HF = 'font-family="LimitSerif,serif"', SF = 'font-family="\'Times New Roman\',LimitSerif,serif"', ANC = { s: 'start', m: 'middle', e: 'end' };
  function r1(n) { return Math.round(n * 10) / 10; }
  function esc(s) { return String(s === null || s === undefined ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }

  // ── 그림 도구 ──
  function ln(x1, y1, x2, y2, c, w, d) { return '<line x1="' + r1(x1) + '" y1="' + r1(y1) + '" x2="' + r1(x2) + '" y2="' + r1(y2) + '" stroke="' + (c || INK) + '" stroke-width="' + (w || 1.4) + '"' + (d ? ' stroke-dasharray="' + d + '"' : '') + ' stroke-linecap="round"/>'; }
  function rc(x, y, w, h, f, s, sw, rx) { return '<rect x="' + r1(x) + '" y="' + r1(y) + '" width="' + r1(w) + '" height="' + r1(h) + '" fill="' + (f || 'none') + '"' + (s ? ' stroke="' + s + '" stroke-width="' + (sw || 1.4) + '"' : '') + (rx ? ' rx="' + rx + '"' : '') + '/>'; }
  function ci(x, y, r, f, s, sw) { return '<circle cx="' + r1(x) + '" cy="' + r1(y) + '" r="' + r + '" fill="' + (f || 'none') + '"' + (s ? ' stroke="' + s + '" stroke-width="' + (sw || 1.4) + '"' : '') + '/>'; }
  function pa(d, f, s, sw, dash) { return '<path d="' + d + '" fill="' + (f || 'none') + '"' + (s ? ' stroke="' + s + '" stroke-width="' + (sw || 1.4) + '" stroke-linecap="round" stroke-linejoin="round"' : '') + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>'; }
  /* 우리말 이름표(굵은 명조. 손글씨 글꼴은 작은 크기에서 읽기 어려워 쓰지 않는다). o.n 이면 보통 굵기 */
  function tx(x, y, s, o) { o = o || {}; return '<text x="' + r1(x) + '" y="' + r1(y) + '" font-size="' + (o.z || 13) + '" text-anchor="' + ANC[o.a || 'm'] + '" fill="' + (o.c || INK) + '" ' + HF + ' font-weight="' + (o.n ? 500 : 700) + '">' + esc(s) + '</text>'; }
  /* 수식 글자: ^ 는 위첨자, _ 는 아래첨자(여러 글자는 {} 로 묶는다). 소문자는 기울이고 대문자·숫자·sin 같은 이름은 세운다. o.it 이면 대문자도 기울인다. */
  function mt(x, y, s, o) {
    o = o || {}; s = String(s); var z = o.z || 15, out = '', i = 0, n = s.length, shift = 0;
    function span(t, kind, it) { var dz = kind ? r1(z * .68) : z, dy = kind === 'p' ? -z * .38 : kind === 'b' ? z * .22 : 0, d = dy - shift; shift = dy; out += '<tspan' + (d ? ' dy="' + r1(d) + '"' : '') + ' font-size="' + dz + '"' + (it ? ' font-style="italic"' : '') + '>' + esc(t) + '</tspan>'; }
    function run(t, kind) { t.replace(/(sin|cos|tan|log|lim)|([a-z]+)|([A-Z]+)|([^A-Za-z]+)/g, function (m, fn, lo, up) { span(m, kind, !fn && (!!lo || (!!up && !!o.it)) && !o.up); return ''; }); }
    while (i < n) {
      var c = s.charAt(i), kind = c === '^' ? 'p' : c === '_' ? 'b' : '', j;
      if (kind) { i++; if (s.charAt(i) === '{') { j = s.indexOf('}', i); if (j < 0) j = n; run(s.slice(i + 1, j), kind); i = j + 1; } else { run(s.charAt(i), kind); i++; } }
      else { j = i; while (j < n && s.charAt(j) !== '^' && s.charAt(j) !== '_') j++; run(s.slice(i, j), ''); i = j; }
    }
    return '<text x="' + r1(x) + '" y="' + r1(y) + '" text-anchor="' + ANC[o.a || 'm'] + '" fill="' + (o.c || INK) + '" ' + SF + (o.b ? ' font-weight="700"' : '') + '>' + out + '</text>';
  }
  /* 글자 폭 어림(가운데 맞춤 분수의 가로줄 길이에 쓴다) */
  function tw(s, z) { var w = 0, k, ch; s = String(s).replace(/[\^_{}]/g, ''); for (k = 0; k < s.length; k++) { ch = s.charAt(k); w += ch > '\u3000' ? 1 : /[()′,. ]/.test(ch) ? .34 : /[fltij1]/.test(ch) ? .4 : /[−=+×÷A-Zmw]/.test(ch) ? .68 : .52; } return w * (z || 14); }
  /* 세로 분수: (x, y) 는 가로줄의 가운데 */
  function fr(x, y, a, b, o) { o = o || {}; var z = o.z || 13, w = Math.max(tw(a, z), tw(b, z)) + 6; return mt(x, y - 4, a, { z: z, c: o.c, b: o.b }) + ln(x - w / 2, y, x + w / 2, y, o.c || INK, 1.1) + mt(x, y + z, b, { z: z, c: o.c, b: o.b }); }
  /* 'y =' 뒤에 세로 분수를 붙여 쓴다: (x, y) 는 등호 오른쪽 끝의 밑줄 자리 */
  function ef(x, y, lhs, a, b, o) { o = o || {}; var z = o.z || 14, w = Math.max(tw(a, z), tw(b, z)) + 6; return mt(x, y, lhs, { a: 'e', z: z, c: o.c }) + fr(x + 5 + w / 2, y - 5, a, b, { z: z, c: o.c }); }
  /* 값 한 칸: '1/2' 처럼 빗금이 있으면 세로 분수로 */
  function val(x, y, s, o) { o = o || {}; s = String(s); var m = /^(−?)([^\/]+)\/([^\/]+)$/.exec(s), z = o.z || 14; if (!m) return mt(x, y, s, o); var w = Math.max(tw(m[2], z - 1), tw(m[3], z - 1)) + 6; return (m[1] ? mt(x - w / 2 - 5, y, '−', { z: z, c: o.c }) : '') + fr(x + (m[1] ? 3 : 0), y - 4, m[2], m[3], { z: z - 1, c: o.c, b: o.b }); }
  /* 화살표 */
  function head(x, y, ang, c, sz) { sz = sz || 6; var a1 = ang + 2.6, a2 = ang - 2.6; return '<path d="M' + r1(x) + ' ' + r1(y) + 'L' + r1(x + sz * Math.cos(a1)) + ' ' + r1(y + sz * Math.sin(a1)) + 'L' + r1(x + sz * Math.cos(a2)) + ' ' + r1(y + sz * Math.sin(a2)) + 'z" fill="' + (c || INK) + '"/>'; }
  function ar(x1, y1, x2, y2, c, w, d) { var ang = Math.atan2(y2 - y1, x2 - x1); return ln(x1, y1, x2 - 3 * Math.cos(ang), y2 - 3 * Math.sin(ang), c, w || 1.6, d) + head(x2, y2, ang, c, 6.5); }
  /* 굽은 화살표: bend 가 양수면 위로 볼록. lab 은 꼭대기에 쓰는 글 */
  function cv(x1, y1, x2, y2, bend, c, lab, o) {
    o = o || {}; var mx = (x1 + x2) / 2, my = (y1 + y2) / 2 - bend, ang = Math.atan2(y2 - my, x2 - mx);
    return pa('M' + r1(x1) + ' ' + r1(y1) + 'Q' + r1(mx) + ' ' + r1(my) + ' ' + r1(x2 - 2 * Math.cos(ang)) + ' ' + r1(y2 - 2 * Math.sin(ang)), 'none', c || INK, o.w || 1.4, o.d) + head(x2, y2, ang, c, 6) +
      (lab ? mt(mx, (y1 + y2) / 2 - bend / 2 - (bend > 0 ? 5 : -14), lab, { z: o.z || 12, c: c || INK, b: 1 }) : '');
  }
  function svg(h, body, w) { w = w || 300; return '<svg class="lfig" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + w + ' ' + h + '" width="' + w + '" height="' + h + '" role="img">' + body + '</svg>'; }
  /* 작은 사람(비유 그림): (x, y) 는 발 디딘 자리, dir 은 바라보는 쪽(1 오른쪽, −1 왼쪽) */
  function man(x, y, c, dir) { c = c || INK; dir = dir || 1; return ci(x, y - 21, 4.2, c) + ln(x, y - 16, x, y - 7, c, 2) + ln(x, y - 7, x - 4, y, c, 2) + ln(x, y - 7, x + 4, y, c, 2) + ln(x, y - 13, x + 5 * dir, y - 9, c, 2) + ln(x, y - 13, x - 4 * dir, y - 10, c, 2); }

  // ── 그림 ──
  var F = {};
  /* 함수의 그래프: 문제 카드와 같은 그림 엔진을 쓴다. o.g 는 그 자료, o.ov 는 (PX, PY, W, H) 를 받아 덧그림을 돌려주는 함수 */
  F.graph = function (o) { return MG && MG.fig ? MG.fig(o.g, o.ov) : ''; };
  /* 줄 맞춘 표: 위 줄과 아래 줄을 나란히 놓고, 이웃 칸 사이에 '×2' 같은 굽은 화살표를 건다.
     o = { top, bot, tl, bl: 줄 이름, arc: 위쪽 화살표 글, arc2: 아래쪽 화살표 글, back: 1 이면 화살표가 왼쪽으로, hl: 강조할 칸(없으면 v), rev: 1 이면 v 번째 칸까지만 아래 줄을 보여 준다(−1 이면 오른쪽 끝에서 세어 v 번째 칸까지), cw: 칸 너비 } */
  F.ptab = function (o, v) {
    var n = o.top.length, W = 300, L = o.tl || o.bl ? (o.lw || 50) : 8, cw = Math.min(o.cw || 44, (W - L - 8) / n), x0 = L + ((W - L - 8) - cw * n) / 2, yT = o.arc ? 40 : 10, ch = o.ch || 30, yB = yT + ch + 4, H = yB + ch + (o.arc2 ? 34 : 10), s = '', i, vj = o.rev === -1 ? n - 1 - v : v, hl = o.hl === undefined ? vj : o.hl;
    var hasFr = function (a) { return a.some(function (t) { return /\//.test(String(t)); }); };
    if (o.tl) s += (/[가-힣]/.test(o.tl) ? tx : mt)(L - 6, yT + ch / 2 + 5, o.tl, { a: 'e', z: /[가-힣]/.test(o.tl) ? 13 : 15, c: RED });
    if (o.bl) s += (/[가-힣]/.test(o.bl) ? tx : mt)(L - 6, yB + ch / 2 + 5, o.bl, { a: 'e', z: /[가-힣]/.test(o.bl) ? 13 : 15, c: BLU });
    for (i = 0; i < n; i++) {
      var x = x0 + cw * i, on = i === hl, hid = o.rev === -1 ? i < vj : o.rev && i > v;
      s += rc(x + 2, yT, cw - 4, ch, on ? fAMB : fRED, on ? AMB : 'none', 1.6, 4) + rc(x + 2, yB, cw - 4, ch, on ? fAMB : fBLU, on ? AMB : 'none', 1.6, 4);
      s += val(x + cw / 2, yT + ch / 2 + 5, o.top[i], { z: 14, c: INK }) + val(x + cw / 2, yB + ch / 2 + 5, hid ? '?' : o.bot[i], { z: 14, c: hid ? GRY : INK, b: on });
      if (i < n - 1) {
        var xa = x + cw / 2 + 5, xb = x + cw * 1.5 - 5;
        if (o.arc) s += o.back ? cv(xb, yT - 3, xa, yT - 3, 16, RED, o.arc) : cv(xa, yT - 3, xb, yT - 3, 16, RED, o.arc);
        if (o.arc2) s += o.back ? cv(xb, yB + ch + 3, xa, yB + ch + 3, -16, BLU, o.arc2) : cv(xa, yB + ch + 3, xb, yB + ch + 3, -16, BLU, o.arc2);
      }
    }
    return svg(H + (hasFr(o.bot) ? 2 : 0), s);
  };

  // ── 카드 ──
  var U = {}, KN = { hook: '상황', see: '그림', word: '말 바꾸기', rule: '정리', walk: '따라 풀기', trap: '자주 틀리는 곳' };
  // 닫는 따옴표·낫표에 바로 붙은 말(“…없다”는, 「제자리」뿐이다)이 줄 첫머리로 떨어지지 않게, 그 사이에 줄을 못 바꾸는 이음표(U+2060)를 넣는다
  function HX(s) { s = String(s).replace(/([”’」』])(?=[가-힣])/g, '$1\u2060'); return window.MX ? window.MX.html(s) : s; }
  function v0(c) { var t = c.ctl; return !t ? 0 : t.v !== undefined ? t.v : t.min || 0; }
  function figOf(c, v) { var f = typeof c.f === 'function' ? c.f(v) : c.f; if (!f) return ''; try { return F[f[0]] ? F[f[0]](f[1] || {}, v) : ''; } catch (e) { return ''; } }
  function capOf(c, v) { var s = typeof c.cap === 'function' ? c.cap(v) : c.cap; return s ? HX(s) : ''; }
  function labOf(c, v) { var t = c.ctl; return t && t.lab ? HX(typeof t.lab === 'function' ? t.lab(v) : t.lab) : ''; }
  function ctlHtml(c, v) {
    var t = c.ctl; if (!t) return '';
    if (t.k === 'step') return '<div class="lc-ctl"><button class="btn" data-d="-1">' + esc(t.dn || '◀ 앞으로') + '</button><span class="lc-v">' + labOf(c, v) + '</span><button class="btn y" data-d="1">' + esc(t.up || '다음 ▶') + '</button></div>';
    if (t.k === 'tabs') return '<div class="lc-ctl tabs' + (t.o.length >= 4 ? ' n4' : '') + '">' + t.o.map(function (n, i) { return '<button class="btn' + (i === v ? ' on' : '') + '" data-v="' + i + '">' + HX(n) + '</button>'; }).join('') + '</div>';
    if (t.k === 'slide') return '<div class="lc-ctl slide"><input type="range" min="' + t.min + '" max="' + t.max + '" step="' + (t.step || 1) + '" value="' + v + '" aria-label="' + esc(t.name || '값 바꾸기') + '"><span class="lc-v">' + labOf(c, v) + '</span></div>';
    return '';
  }
  function boxHtml(b) { return '<div class="lc-box">' + b.map(function (x) { return '<div>' + HX(x) + '</div>'; }).join('') + '</div>'; }
  /* 글 묶음: 문자열은 한 문단, 배열은 그 자리에 놓는 식 상자 */
  function paras(a) { var h = '', open = false; a.forEach(function (p) { if (Array.isArray(p)) { if (open) { h += '</div>'; open = false; } h += boxHtml(p); } else { if (!open) { h += '<div class="lc-t">'; open = true; } h += '<p>' + HX(p) + '</p>'; } }); return h + (open ? '</div>' : ''); }
  function card(c, v) {
    if (v === undefined) v = v0(c);
    var h = '<div class="lc lc-' + c.k + '"><span class="lc-k">' + KN[c.k] + '</span><h3 class="lc-h">' + HX(c.h) + '</h3>';
    if (c.q) h += '<div class="lc-q">' + HX(c.q) + '</div>' + (c.steps ? '<p class="lc-try">먼저 풀어 보고, 아래 단추로 한 줄씩 맞춰 본다.</p>' : '');
    if (c.t0) h += paras(c.t0);
    if (c.f) h += '<div class="lc-fig">' + figOf(c, v) + '</div>';
    h += ctlHtml(c, v);
    if (c.cap) h += '<div class="lc-cap">' + capOf(c, v) + '</div>';
    if (c.rows) h += '<div class="lc-rows"><div class="lr-hd"><span>쉬운 말</span><span>교과서 말</span></div>' + c.rows.map(function (r) { return '<div><span>' + HX(r[0]) + '</span><span>' + HX(r[1]) + '</span></div>'; }).join('') + '</div>';
    if (c.box) h += boxHtml(c.box);
    if (c.bad) h += '<div class="lc-bad"><span class="lb-k">이렇게 생각하기 쉽다</span><div>' + HX(c.bad) + '</div></div><div class="lc-good"><span class="lb-k">바르게 보면</span><div>' + HX(c.good) + '</div></div>';
    if (c.t) h += paras(c.t);
    if (c.steps) h += '<ol class="lc-steps">' + c.steps.map(function (s) { return '<li hidden><div class="ls">' + HX(s[0]) + '</div>' + (s[1] ? '<div class="lw">' + HX(s[1]) + '</div>' : '') + '</li>'; }).join('') + '</ol>' + (c.a ? '<div class="lc-a" hidden><b>답</b> ' + HX(c.a) + '</div>' : '');
    if (c.ask) h += '<div class="lc-ask"><div class="lq">' + HX(c.ask[0]) + '</div><button class="btn" data-ask="1">답 보기</button><div class="la" hidden>' + HX(c.ask[1]) + '</div></div>';
    return h + '</div>';
  }
  /* 카드를 화면에 붙인 뒤 부른다. 조작 단추를 잇고, 풀이를 한 줄씩 여는 손잡이를 돌려준다. o.tap: 누를 때 부를 함수, o.fit: 다시 그린 뒤 부를 함수 */
  function wire(el, c, o) {
    o = o || {}; var t = c.ctl, v = v0(c), q = function (s) { return el.querySelector(s); };
    function redraw() {
      var f = q('.lc-fig'), cp = q('.lc-cap'), lv = q('.lc-v'); if (f && c.f) f.innerHTML = figOf(c, v); if (cp) cp.innerHTML = capOf(c, v); if (lv) lv.innerHTML = labOf(c, v);
      if (t && t.k === 'step') { var bs = el.querySelectorAll('.lc-ctl [data-d]'); bs[0].disabled = v <= (t.min || 0); bs[1].disabled = v >= t.max; }
      if (t && t.k === 'tabs') Array.prototype.forEach.call(el.querySelectorAll('.lc-ctl [data-v]'), function (b) { b.classList.toggle('on', +b.dataset.v === v); });
      if (o.fit) o.fit(el);
    }
    if (t) {
      Array.prototype.forEach.call(el.querySelectorAll('.lc-ctl [data-d]'), function (b) { b.onclick = function () { v = Math.max(t.min || 0, Math.min(t.max, v + (+b.dataset.d))); if (o.tap) o.tap(); redraw(); }; });
      Array.prototype.forEach.call(el.querySelectorAll('.lc-ctl [data-v]'), function (b) { b.onclick = function () { v = +b.dataset.v; if (o.tap) o.tap(); redraw(); }; });
      var sl = q('.lc-ctl input'); if (sl) sl.oninput = function () { v = +sl.value; redraw(); };
      if (t.k === 'step') redraw();
    }
    var ab = q('[data-ask]'); if (ab) ab.onclick = function () { ab.hidden = true; q('.lc-ask .la').hidden = false; if (o.tap) o.tap(); if (o.fit) o.fit(el); };
    return {
      /* 닫힌 풀이 줄이 남았으면 한 줄 열고 그 줄을 돌려준다. 다 열렸으면 null */
      step: function () { var li = q('.lc-steps li[hidden]'), a; if (li) { li.hidden = false; if (!q('.lc-steps li[hidden]')) { a = q('.lc-a'); if (a) a.hidden = false; } if (o.fit) o.fit(el); return li; } return null; },
      left: function () { return el.querySelectorAll('.lc-steps li[hidden]').length; },
      val: function () { return v; }, set: function (x) { v = x; redraw(); }
    };
  }
  function add(uid, topics) { topics.forEach(function (T, i) { if (!T.id) T.id = 't' + i; }); U[uid] = topics; }
  /* 문제 유형(생성기 id 의 뒷부분) → 그 유형의 바탕이 되는 주제 번호(없으면 −1) */
  function topicOf(uid, key) { var ts = U[uid] || [], i; for (i = 0; i < ts.length; i++) if ((ts[i].ty || []).indexOf(key) >= 0) return i; return -1; }
  /* 요약: 문제를 풀다가 여는 창에 넣는 그림 한 장과 한두 줄. key(문제 유형 열쇠)에 맞춘 요약이 있으면 그것을 쓴다 */
  function gist(uid, ti, key) {
    var T = (U[uid] || [])[ti], g, c; if (!T) return '';
    g = (key && T.gk && T.gk[key]) || T.gist; if (!g) { c = T.cards.filter(function (x) { return x.k === 'rule'; })[0]; if (!c) return ''; g = { f: c.f, box: c.box, t: c.t }; }
    return '<div class="lc lc-gist">' + (g.t0 ? paras(g.t0) : '') + (g.f ? '<div class="lc-fig">' + figOf(g, v0(g)) + '</div>' : '') + (g.box ? boxHtml(g.box) : '') + (g.t ? paras(g.t) : '') + '</div>';
  }
  /* 글에 쓰는 식의 표기(문제 생성기와 같은 꼴). 세로 분수 · 극한 · 근호 · n제곱근 · 구간마다 다른 식 · 합 · 정적분 · 거듭제곱 · 로그 · 순열과 조합의 기호 · 곧게 쓰는 대문자(사람·문자 이름) */
  var M = {
    fr: function (a, b) { return '<span class="fr"><span>' + a + '</span><span>' + b + '</span></span>'; },
    lim: function (sub, body) { return '<span class="lim">lim<small>' + sub + '</small></span> ' + body; },
    rt: function (x) { return '√<span class="rt">' + x + '</span>'; },
    nrt: function (n, x) { return '<sup>' + n + '</sup>√<span class="rt">' + x + '</span>'; },
    cases: function (rows) { return '<span class="cases">' + rows.map(function (r) { return '<span class="row"><span>' + r[0] + '</span><span>' + r[1] + '</span></span>'; }).join('') + '</span>'; },
    sig: function (a, b, body) { return '<span class="sig">Σ<small class="ub">' + b + '</small><small class="lb">' + a + '</small></span>' + body; },
    intg: function (a, b, body, dv) { return '<span class="int">∫<small class="ub">' + b + '</small><small class="lb">' + a + '</small></span>' + body + ' ' + (dv || 'dx'); },
    pw: function (a, e) { return a + '<sup>' + e + '</sup>'; },
    lg: function (b, x) { return 'log<sub>' + b + '</sub> ' + x; },
    cn: function (n, r, ch) { return '<sub>' + n + '</sub>' + (ch || 'C') + '<sub>' + r + '</sub>'; },
    up: function (s) { return String(s).replace(/[A-Z]+/g, function (m) { return '<span class="up">' + m + '</span>'; }); }
  };
  window.LEARN = { U: U, F: F, M: M, add: add, card: card, wire: wire, topicOf: topicOf, gist: gist, kinds: KN,
    K: { ln: ln, rc: rc, ci: ci, pa: pa, tx: tx, mt: mt, fr: fr, ef: ef, val: val, ar: ar, cv: cv, head: head, svg: svg, man: man, tw: tw, r1: r1, hx: HX, INK: INK, BLU: BLU, RED: RED, GRN: GRN, AMB: AMB, GRY: GRY, fBLU: fBLU, fRED: fRED, fGRN: fGRN, fAMB: fAMB, fGRY: fGRY } };
})();
