// LIMIT 웹판 · 그림으로 배우는 개념 — 틀과 그림 도구
// 단원의 글(주제와 카드)은 lessons.js 가 LEARN.add 로 넣는다. 여기에는 카드를 그리는 법과 그림 도구만 있다.
//   주제 { n: 이름, s: 한 줄 소개, ty: [이 주제가 바탕인 문제 유형 열쇠], chk: [확인 문제로 낼 생성기 id], cards: [카드], gist: 요약(없으면 첫 '정리' 카드),
//          gk: { 유형 열쇠: 그 유형의 문제를 풀다 여는 창에만 쓰는 요약 } }  요약 = { t0: [그림 앞의 글], f: 그림, box: [식], t: [글] }
//   카드 { k: 종류(hook 상황 · see 그림 · word 말 바꾸기 · rule 정리 · walk 따라 풀기 · trap 자주 틀리는 곳), h: 제목,
//          t0: [그림 앞의 글], f: [그림 이름, 값] 또는 값(v)을 받아 그것을 돌려주는 함수, ctl: 조작(step 단추 · tabs 고르기 · slide 밀기), cap: 그림 아래 한 줄(문자열 또는 함수),
//          rows: [[쉬운 말, 교과서 말]], rh: [왼쪽 머리글, 오른쪽 머리글](쉬운 말과 교과서 말이 아닐 때), box: [식], ex: [상자 아래에 붙이는 숫자 예], bad·good: 틀린 풀이와 바른 풀이, t: [글] 또는 조작 값(v)을 받아 글 묶음을 돌려주는 함수(탭마다 설명이 다를 때), q·steps·a: 문제와 한 줄씩 여는 풀이 [[줄, 까닭, 그 줄에 붙이는 그림]] 와 답, ask: [물음, 답] }
// 글은 개념 노트와 같은 표기(<i>·<sup>·<sub>·빗금 분수)로 쓰고 tex.js 가 조판한다. 그림 속 글자는 SVG 라서 여기의 mt()·fr() 로 쓴다.
(function () {
  'use strict';
  var MG = window.MathGen || null;
  var INK = '#221d3d', BLU = '#2f2a8a', RED = '#9a3348', GRN = '#1f7a63', AMB = '#a8650a', GRY = '#8d87a8';
  var fBLU = 'rgba(74,64,160,.2)', fRED = 'rgba(154,51,72,.18)', fGRN = 'rgba(31,122,99,.2)', fAMB = 'rgba(224,160,30,.34)', fGRY = 'rgba(34,29,61,.08)';
  var HF = 'font-family="LimitSerif,serif"', SF = 'font-family="LimitMath,\'Times New Roman\',LimitSerif,serif"', ANC = { s: 'start', m: 'middle', e: 'end' };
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
    o = o || {}; s = String(s); var z = o.z || 15, out = '', i = 0, n = s.length, shift = 0, q = /^([−×]?\d*)√(\d+)$/.exec(s);
    if (q) { var w1 = q[1] ? tw(q[1], z) : 0, w2 = w1 + radw('', q[2], z), xs = o.a === 's' ? x : o.a === 'e' ? x - w2 : x - w2 / 2; return (q[1] ? mt(xs, y, q[1], { z: z, c: o.c, b: o.b, a: 's' }) : '') + rad(xs + w1, y, '', q[2], { z: z, c: o.c, b: o.b, a: 's' }); }   // 2√3 처럼 근호 하나로 끝나는 값은 근호의 지붕까지 그린다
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
  function lbw(s, z) { var q = /^([−×]?\d*)√(\d+)$/.exec(String(s)); return q ? tw(q[1], z) + radw('', q[2], z) : tw(s, z); }
  function fr(x, y, a, b, o) { o = o || {}; var z = o.z || 13, w = Math.max(lbw(a, z), lbw(b, z)) + 6; return mt(x, y - 4, a, { z: z, c: o.c, b: o.b }) + ln(x - w / 2, y, x + w / 2, y, o.c || INK, 1.1) + mt(x, y + z, b, { z: z, c: o.c, b: o.b }); }
  /* 'y =' 뒤에 세로 분수를 붙여 쓴다: (x, y) 는 등호 오른쪽 끝의 밑줄 자리 */
  function ef(x, y, lhs, a, b, o) { o = o || {}; var z = o.z || 14, w = Math.max(tw(a, z), tw(b, z)) + 6; return mt(x, y, lhs, { a: 'e', z: z, c: o.c }) + fr(x + 5 + w / 2, y - 5, a, b, { z: z, c: o.c }); }
  /* 값 한 칸: '1/2' 처럼 빗금이 있으면 세로 분수로 */
  function val(x, y, s, o) { o = o || {}; s = String(s); var m = /^(−?)([^\/]+)\/([^\/]+)$/.exec(s), z = o.z || 14; if (!m) return mt(x, y, s, o); var w = Math.max(lbw(m[2], z - 1), lbw(m[3], z - 1)) + 6; return (m[1] ? mt(x - w / 2 - 5, y, '−', { z: z, c: o.c }) : '') + fr(x + (m[1] ? 3 : 0), y - 4, m[2], m[3], { z: z - 1, c: o.c, b: o.b }); }
  /* 거듭제곱근 ⁿ√body: (x, y) 는 글자 밑줄의 기준점, o.a 는 맞춤(s 왼쪽 · m 가운데 · e 오른쪽), o.neg 이면 앞에 − 를 붙인다. n 이 빈 글이면 제곱근 */
  function radw(n, body, z, neg) { z = z || 15; return (neg ? tw('−', z) + 1 : 0) + (n ? Math.max(0, tw(n, z * .62) - z * .06) : 0) + z * .5 + 2 + tw(body, z) + 2; }
  function rad(x, y, n, body, o) {
    o = o || {}; var z = o.z || 15, c = o.c || INK, w = radw(n, body, z, o.neg), x0 = o.a === 's' ? x : o.a === 'e' ? x - w : x - w / 2, s = '', top = y - z * (/\^/.test(body) ? 1.12 : .9), bw = tw(body, z), x1;
    if (o.neg) { s += mt(x0, y, '−', { z: z, c: c, a: 's', b: o.b }); x0 += tw('−', z) + 1; }
    x1 = x0 + (n ? Math.max(0, tw(n, z * .62) - z * .06) : 0);
    if (n) s += mt(x1 + z * .1, y - z * .5, n, { z: r1(z * .62), c: c, a: 'e' });
    s += pa('M' + r1(x1) + ' ' + r1(y - z * .34) + 'l' + r1(z * .1) + ' ' + r1(-z * .06) + 'L' + r1(x1 + z * .27) + ' ' + r1(y + z * .1) + 'L' + r1(x1 + z * .5) + ' ' + r1(top) + 'H' + r1(x1 + z * .5 + 2 + bw + 1), 'none', c, 1.2);
    return s + mt(x1 + z * .5 + 2 + bw / 2, y, body, { z: z, c: c, b: o.b });
  }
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

  /* 여러 줄 표: 머리 줄(cols) 아래에 줄을 여럿 놓는다. 값이 어떻게 달라지는지 수로 보일 때 쓴다.
     o = { cols: [머리 칸], cn: 머리 줄 이름, to: 머리 줄 끝에 붙이는 값(화살표 뒤), rows: [{ n: 줄 이름(한글이면 우리말 글씨, 'a/b' 면 세로 분수), v: [값], to: 끝에 붙이는 값, hl: 1 이면 강조, hc: 강조할 한 칸의 번호, sep: 1 이면 위를 조금 띄움 }], hc: 머리 줄에서 강조할 칸,
           grp: [{ n: 묶음 이름, a: 첫 줄, b: 끝 줄 }], eq: [왼쪽, 분자, 분모] 표 위에 쓰는 식(분모가 없으면 한 줄 식), lw: 이름 칸 너비, gw: 묶음 이름 칸 너비, cw: 값 칸 너비, ch: 줄 높이, z: 글자 크기, tw: 끝 칸 너비 } */
  F.tbl = function (o) {
    var n = o.cols.length, W = 300, gw = o.grp ? (o.gw || 34) : 0, tail = (o.to !== undefined || o.rows.some(function (R) { return R.to !== undefined; })) ? (o.tw || 46) : 0, L = gw + (o.lw === undefined ? 50 : o.lw);
    var cw = Math.min(o.cw || 60, (W - L - tail - 6) / n), x0 = L + ((W - L - tail - 6) - cw * n) / 2, ch = o.ch || 26, gap = 4, z = o.z || 14, y = 8, s = '', ys = [];
    var han = function (t) { return /[가-힣]/.test(String(t)); };
    var nm = function (t, yy, c) { if (Array.isArray(t)) return mt(L - 6, yy, t[1], { a: 'e', z: 15, c: c }) + tx(L - 6 - tw(t[1], 15) - 5, yy, t[0], { a: 'e', z: 12.5, c: c });   // [우리말, 식]: 앞은 우리말 글씨, 뒤는 식 글씨
      t = String(t); return han(t) ? tx(L - 6, yy, t, { a: 'e', z: 12.5, c: c }) : /\//.test(t) ? val(L - 8 - Math.max(tw(t.split('/')[0], 13), tw(t.split('/')[1], 13)) / 2, yy, t, { z: 14, c: c }) : mt(L - 6, yy, t, { a: 'e', z: 15, c: c }); };
    var line = function (name, vals, to, yy, fill, on, c, hc) {
      var k, r = name !== undefined && name !== '' ? nm(name, yy + ch / 2 + 5, c) : '', xe = x0 + cw * n;
      for (k = 0; k < n; k++) { var on1 = on || hc === k; r += rc(x0 + cw * k + 2, yy, cw - 4, ch, on1 ? fAMB : fill, on1 ? AMB : 'none', 1.4, 4) + (han(vals[k]) ? tx(x0 + cw * k + cw / 2, yy + ch / 2 + 4.5, vals[k], { z: 12.5, n: !on1 }) : val(x0 + cw * k + cw / 2, yy + ch / 2 + 5, vals[k], { z: z, b: on1 })); }
      if (to !== undefined) r += ar(xe + 3, yy + ch / 2, xe + 17, yy + ch / 2, RED, 1.4) + (han(to) ? tx(xe + 21, yy + ch / 2 + 4.5, to, { z: 12, c: RED, a: 's' }) : val(xe + 20 + (tail - 20) / 2, yy + ch / 2 + 5, to, { z: z + 1, c: RED, b: 1 }));
      return r;
    };
    if (o.eq) {
      if (o.eq[2]) { var lw0 = o.eq[0] ? tw(o.eq[0], 15) + 5 : 0, fw = Math.max(tw(o.eq[1], 15), tw(o.eq[2], 15)) + 6, xs = 150 - (lw0 + fw) / 2; s += (o.eq[0] ? mt(xs + lw0 - 5, y + 23, o.eq[0], { a: 'e', z: 15 }) : '') + fr(xs + lw0 + fw / 2, y + 18, o.eq[1], o.eq[2], { z: 15 }); y += 46; }
      else { s += mt(150, y + 16, o.eq[0], { z: 15 }); y += 28; }
    }
    s += line(o.cn, o.cols, o.to, y, fRED, 0, RED, o.hc); y += ch + gap + 2;
    o.rows.forEach(function (R) { if (R.sep) y += 5; ys.push(y); s += line(R.n, R.v, R.to, y, fBLU, R.hl, R.c || BLU, R.hc); y += ch + gap; });
    (o.grp || []).forEach(function (G) { var ya = ys[G.a], yb = ys[G.b] + ch; s += ln(gw - 1, ya + 3, gw - 1, yb - 3, GRY, 1.6) + tx(gw - 7, (ya + yb) / 2 + 4.5, G.n, { a: 'e', z: 12, c: INK }); });
    return svg(y + 2, s);
  };
  /* 양쪽에서 다가가는 표: 왼쪽 묶음과 오른쪽 묶음을 나란히 놓고 위에서부터 (v + 1)줄을 보인다. 줄을 다 보인 다음 걸음에서 향하는 값을 밝힌다.
     o = { hx: 'x', hy: 'f(x)', L: { t: 묶음 이름, x: [넣는 수], y: [값], to: [x 가 향하는 수, 값이 향하는 수] }, R: 같은 꼴, to: 두 묶음이 같을 때 } */
  F.near = function (o, v) {
    var m = o.L.x.length, show = v === undefined ? m : Math.min(m, v + 1), done = v === undefined || v >= m, cw = 66, ch = 22, s = '', k;
    var hd = function (x, y, t) { return /[가-힣]/.test(t) ? tx(x, y + 15.5, t, { z: 12 }) : mt(x, y + 16, t, { z: 14 }); };   // 표 머리: 한글이면 우리말 글씨로
    [o.L, o.R].forEach(function (B, bi) {
      var bx = bi ? 156 : 12, y = 22, to = B.to || o.to;
      s += tx(bx + cw, 14, B.t, { z: 12.5, c: bi ? RED : BLU });
      s += rc(bx + 1, y, cw - 2, ch, fRED, 'none', 0, 4) + rc(bx + cw + 1, y, cw - 2, ch, fRED, 'none', 0, 4) + hd(bx + cw / 2, y, o.hx || 'x') + hd(bx + cw * 1.5, y, o.hy || 'f(x)');
      for (k = 0; k < m; k++) { y += ch + 3; s += rc(bx + 1, y, cw - 2, ch, fGRY, 'none', 0, 4) + rc(bx + cw + 1, y, cw - 2, ch, fBLU, 'none', 0, 4) + (k < show ? mt(bx + cw / 2, y + 16, B.x[k], { z: 14 }) + mt(bx + cw * 1.5, y + 16, B.y[k], { z: 14 }) : ''); }
      y += ch + 2; s += ar(bx + cw / 2, y, bx + cw / 2, y + 12, GRY, 1.3) + ar(bx + cw * 1.5, y, bx + cw * 1.5, y + 12, done ? RED : GRY, 1.3); y += 15;
      s += rc(bx + 1, y, cw - 2, ch, 'none', GRY, 1, 4) + rc(bx + cw + 1, y, cw - 2, ch, done ? fAMB : 'none', done ? AMB : GRY, done ? 1.6 : 1, 4) + mt(bx + cw / 2, y + 16, to[0], { z: 14 }) + mt(bx + cw * 1.5, y + 16.5, done ? to[1] : '?', { z: 15, b: done, c: done ? RED : GRY });
    });
    return svg(22 + (ch + 3) * m + ch + 2 + 15 + ch + 6, s);
  };
  /* 그림 여럿을 위아래로 쌓는다: o = [[그림 이름, 값], …] */
  F.stack = function (o, v) { return o.map(function (f) { return F[f[0]] ? F[f[0]](f[1] || {}, v) : ''; }).join(''); };

  // ── 카드 ──
  var U = {}, KN = { hook: '상황', see: '그림', word: '말 바꾸기', rule: '정리', walk: '따라 풀기', trap: '자주 틀리는 곳', talk: '선생님 설명' };
  // 닫는 따옴표·낫표에 바로 붙은 말(“…없다”는, 「제자리」뿐이다)이 줄 첫머리로 떨어지지 않게, 그 사이에 줄을 못 바꾸는 이음표(U+2060)를 넣는다
  // 줄 끝 다듬기: 닫는 따옴표와 뒤 조사, 짧은 따옴표 말, 「쓸 수 있다」, 「안 된다」가 줄 사이에서 갈라지지 않게 한다
  function HX(s, raw) {
    s = String(s); if (!raw && window.MX && window.MX.pol) s = window.MX.pol(s, true);
    s = s.replace(/([”’」』])(?=[가-힣])/g, '$1\u2060').replace(/“([^“”<>]{1,12})”/g, '<span class="nbu mxg">“$1”</span>')
      .replace(/([가-힣]) 수 (?=있|없)/g, function (m, c) { return (c.charCodeAt(0) - 0xAC00) % 28 === 8 ? c + '\u00A0수\u00A0' : m; }).replace(/(^|[ >])(안|못) (?=[가-힣])/g, '$1$2\u00A0');
    return window.MX ? window.MX.html(s) : s;
  }
  /* 표의 칸은 풀이말을 떼고 짧게 쓴다(2027-01-01 민우 "표에서 연속입니다, 미분가능합니다 이런거는 가독성있게 그냥 간단하게 연속, 미분가능 이런식으로 써.").
     한 문장짜리 칸만 바꾼다: 연속이다 → 연속 · 미분가능하다 → 미분가능 · 만난다 → 만남 · 없다 → 없음. 문장이 둘 이상인 칸은 설명이므로 존댓말로 둔다.
     새로 생기는 글자: 함 됨 짐 남 꿈 봄 씀 뀜 림 옴 감 줌 킴 힘 임 님 름 큼 뺌 냄 렴 김 핌 움 춤 눔 둠 뜸 맘 섬 엄 점 참 탐 팸 험 흠 */
  var TXD = [['갖는다', '가짐'], ['긋는다', '그음'], ['주어졌다', '주어짐'], ['같다', '같음'], ['없다', '없음'], ['있다', '있음'], ['않다', '않음'], ['많다', '많음'], ['다르다', '다름'], ['아니다', '아님'], ['크다', '큼'], ['작다', '작음']], TXNO = /^(푼다|만든다|든다|안다|논다|운다|그렇다|이렇다|저렇다)$/;
  function tx1(s) {   // 한 문장. 못 바꾸면 null
    var m = s.match(/^([\s\S]*?)([가-힣]*)다((?:[)”]|<\/[a-z]+>)*)\s*$/), w, st, i, c, out = null;
    if (!m) return s;
    w = m[2] + '다'; if (TXNO.test(w)) return null;
    if (w === '이다') return s; if (w === '다') return m[1].replace(/\s+$/, '') + m[3];   // 「모든 x 에 대하여 p 이다」처럼 식 뒤에 붙은 것은 쓴 그대로 둔다
    for (i = 0; i < TXD.length; i++) if (w.slice(-TXD[i][0].length) === TXD[i][0]) { out = w.slice(0, -TXD[i][0].length) + TXD[i][1]; break; }
    if (out === null && /(한다|하다)$/.test(w)) { st = w.slice(0, -2); out = st.length >= 2 || !st && /[가-힣]{2}(<\/[a-z]+>)+$/.test(m[1]) ? st : st + '함'; }   // <b>미분가능</b>하다 → 미분가능
    if (out === null && /이다$/.test(w)) out = w.slice(0, -2);
    if (out === null && /는다$/.test(w) && w.length > 2 && (w.charCodeAt(w.length - 3) - 0xAC00) % 28) out = w.slice(0, -2) + '음';
    if (out === null && w.length > 1) { c = w.charCodeAt(w.length - 2) - 0xAC00; if (c % 28 === 4) out = w.slice(0, -2) + String.fromCharCode(0xAC00 + c - 4 + 16); else if (c % 28 === 0) out = w.slice(0, -1); }
    return out === null ? null : (m[1] + out).replace(/\s+$/, '') + m[3];
  }
  function TX(s) {   // 칸 하나. 문장마다 바꾸고, 하나라도 못 바꾸면 null
    var a = String(s).split(/(\.(?:\s+|\s*<br>\s*|$)|<br>)/), i, r, out = '';
    for (i = 0; i < a.length; i += 2) { r = tx1(a[i]); if (r === null) return null; out += r + (a[i + 1] || ''); }
    return out.replace(/\.\s*$/, '');
  }
  function rowsHtml(rows) {   // 표 하나는 한 말투로: 어느 칸이든 짧게 못 바꾸면 표 전체를 존댓말로 둔다
    var t = rows.map(function (r) { return [TX(r[0]), TX(r[1])]; }), ok = t.every(function (r) { return r[0] !== null && r[1] !== null; });
    return rows.map(function (r, i) { return '<div><span>' + (ok ? HX(t[i][0], true) : HX(r[0])) + '</span><span>' + (ok ? HX(t[i][1], true) : HX(r[1])) + '</span></div>'; }).join('');
  }
  function v0(c) { var t = c.ctl; return !t ? 0 : t.v !== undefined ? t.v : t.min || 0; }
  function figOf(c, v) { var f = typeof c.f === 'function' ? c.f(v) : c.f; if (!f) return ''; try { return F[f[0]] ? F[f[0]](f[1] || {}, v) : ''; } catch (e) { return ''; } }
  function capOf(c, v) { var s = typeof c.cap === 'function' ? c.cap(v) : c.cap; return s ? HX(s) : ''; }
  function labOf(c, v) { var t = c.ctl; return t && t.lab ? HX(typeof t.lab === 'function' ? t.lab(v) : t.lab) : ''; }
  function ctlHtml(c, v) {
    var t = c.ctl; if (!t) return '';
    if (t.k === 'step') return '<div class="lc-ctl"><button class="btn" data-d="-1">' + esc(t.dn || '◀ 앞으로') + '</button><span class="lc-v">' + labOf(c, v) + '</span><button class="btn y" data-d="1">' + esc(t.up || '다음 ▶') + '</button></div>';
    if (t.k === 'tabs') return '<div class="lc-ctl tabs' + (t.o.length >= 4 ? ' n4' : '') + '">' + t.o.map(function (n, i) { return '<button class="btn' + (i === v ? ' on' : '') + '" data-v="' + i + '">' + HX(n, 1) + '</button>'; }).join('') + '</div>';
    if (t.k === 'slide') return '<div class="lc-ctl slide"><input type="range" min="' + t.min + '" max="' + t.max + '" step="' + (t.step || 1) + '" value="' + v + '" aria-label="' + esc(t.name || '값 바꾸기') + '"><span class="lc-v">' + labOf(c, v) + '</span></div>';
    return '';
  }
  function boxHtml(b) { return '<div class="lc-box">' + b.map(function (x) { return '<div>' + HX(x) + '</div>'; }).join('') + '</div>'; }
  /* 글 묶음: 문자열은 한 문단, 배열은 그 자리에 놓는 식 상자 */
  function paras(a) { var h = '', open = false; a.forEach(function (p) { if (Array.isArray(p)) { if (open) { h += '</div>'; open = false; } h += boxHtml(p); } else { if (!open) { h += '<div class="lc-t">'; open = true; } h += '<p>' + HX(p) + '</p>'; } }); return h + (open ? '</div>' : ''); }
  function card(c, v) {
    if (v === undefined) v = v0(c);
    /* 제목이 「기본 · …」「고난도 · …」로 시작하면 수준은 제목에서 떼어 카드 종류 옆의 딱지로 보인다(제목과 한 줄로 읽히지 않게). */
    var lv = /^(기본|고난도) · /.exec(c.h || ''), ch = lv ? c.h.slice(lv[0].length) : c.h;
    var h = '<div class="lc lc-' + c.k + '"><span class="lc-k">' + KN[c.k] + '</span>' + (lv ? '<span class="lc-lv' + (lv[1] === '고난도' ? ' lc-lv2' : '') + '">' + lv[1] + '</span>' : '') + '<h3 class="lc-h">' + HX(ch) + '</h3>';
    if (c.q) h += '<div class="lc-q">' + HX(c.q, true) + '</div>' + (c.steps ? '<p class="lc-try">먼저 풀어 보고, 아래 단추로 한 줄씩 맞춰 보세요.</p>' : '');
    if (c.t0) h += paras(c.t0);
    if (c.f) h += '<div class="lc-fig">' + figOf(c, v) + '</div>';
    h += ctlHtml(c, v);
    if (c.cap) h += '<div class="lc-cap">' + capOf(c, v) + '</div>';
    if (c.rows) h += '<div class="lc-rows"><div class="lr-hd"><span>' + (c.rh || ['쉬운 말'])[0] + '</span><span>' + (c.rh || ['', '교과서 말'])[1] + '</span></div>' + rowsHtml(c.rows) + '</div>';
    if (c.box) h += boxHtml(c.box);
    if (c.ex) h += '<div class="lc-ex">' + c.ex.map(function (x, i) { return '<div>' + (i ? '' : '<span class="lx-k">예</span>') + HX(x) + '</div>'; }).join('') + '</div>';
    if (c.bad) h += '<div class="lc-bad"><span class="lb-k">이렇게 생각하기 쉽습니다</span><div>' + HX(c.bad) + '</div></div><div class="lc-good"><span class="lb-k">바르게 보면</span><div>' + HX(c.good) + '</div></div>';
    if (c.t) h += typeof c.t === 'function' ? '<div class="lc-tv" style="display:contents">' + paras(c.t(v)) + '</div>' : paras(c.t);   // 함수이면 조작 값마다 다시 그릴 수 있게 한 겹 싼다(배치는 그대로)
    if (c.steps) h += '<ol class="lc-steps">' + c.steps.map(function (s) { return '<li hidden><div class="ls">' + HX(s[0]) + '</div>' + (s[1] ? '<div class="lw">' + HX(s[1]) + '</div>' : '') + (s[2] ? '<div class="ls-fig">' + figOf({ f: s[2] }, 0) + '</div>' : '') + '</li>'; }).join('') + '</ol>' + (c.a ? '<div class="lc-a" hidden><b>답</b> ' + HX(c.a) + '</div>' : '');
    /* 선생님 설명: 먼저 하는 말(say) → 묻고 답하기(qa: [물음, 답 또는 답 문단들]) → 가져갈 것(sum) */
    if (c.say) h += '<div class="lc-say">' + paras(c.say) + '</div>';
    if (c.qa) h += '<div class="lc-qa">' + c.qa.map(function (x) { return '<div class="lq-s"><i>질문</i>' + HX(x[0]) + '</div><div class="lq-t"><i>선생님</i>' + (Array.isArray(x[1]) ? x[1].map(function (y) { return '<p>' + HX(y) + '</p>'; }).join('') : HX(x[1])) + '</div>'; }).join('') + '</div>';
    if (c.sum) h += '<div class="lc-sum"><span class="lb-k">이것만은 가져가세요</span><ol>' + c.sum.map(function (x) { return '<li>' + HX(x) + '</li>'; }).join('') + '</ol></div>';
    if (c.ask) h += '<div class="lc-ask"><div class="lq">' + HX(c.ask[0]) + '</div><button class="btn" data-ask="1">답 보기</button><div class="la" hidden>' + HX(c.ask[1]) + '</div></div>';
    return h + '</div>';
  }
  /* 카드를 화면에 붙인 뒤 부른다. 조작 단추를 잇고, 풀이를 한 줄씩 여는 손잡이를 돌려준다. o.tap: 누를 때 부를 함수, o.fit: 다시 그린 뒤 부를 함수 */
  function wire(el, c, o) {
    o = o || {}; var t = c.ctl, v = v0(c), q = function (s) { return el.querySelector(s); };
    function redraw() {
      var f = q('.lc-fig'), cp = q('.lc-cap'), lv = q('.lc-v'); if (f && c.f) f.innerHTML = figOf(c, v); if (cp) cp.innerHTML = capOf(c, v); if (lv) lv.innerHTML = labOf(c, v);
      var tv = q('.lc-tv'); if (tv && typeof c.t === 'function') tv.innerHTML = paras(c.t(v));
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
  /* 선생님 설명 카드를 주제의 끝에 붙인다: talk('C1', { 주제 id: { h, say, qa, sum } }) */
  function talk(uid, o) { (U[uid] || []).forEach(function (T) { var c = o[T.id]; if (c && !T.cards.some(function (x) { return x.k === 'talk'; })) { c.k = 'talk'; T.cards.push(c); } }); }
  function add(uid, topics) { topics.forEach(function (T, i) { if (!T.id) T.id = 't' + i; }); U[uid] = topics; }
  /* 문제 유형(생성기 id 의 뒷부분) → 그 유형의 바탕이 되는 주제 번호(없으면 −1) */
  function topicOf(uid, key) { var ts = U[uid] || [], i; for (i = 0; i < ts.length; i++) if ((ts[i].ty || []).indexOf(key) >= 0) return i; return -1; }
  /* 요약: 문제를 풀다가 여는 창에 넣는 그림 한 장과 한두 줄. key(문제 유형 열쇠)에 맞춘 요약이 있으면 그것을 쓴다 */
  function gist(uid, ti, key) {
    var T = (U[uid] || [])[ti], g, c; if (!T) return '';
    g = (key && T.gk && T.gk[key]) || T.gist; if (!g) { c = T.cards.filter(function (x) { return x.k === 'rule'; })[0]; if (!c) return ''; g = { f: c.f, box: c.box, t: typeof c.t === 'function' ? c.t(v0(c)) : c.t }; }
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
  window.LEARN = { U: U, F: F, M: M, add: add, talk: talk, card: card, tx: TX, wire: wire, topicOf: topicOf, gist: gist, kinds: KN,
    K: { ln: ln, rc: rc, ci: ci, pa: pa, tx: tx, mt: mt, fr: fr, ef: ef, val: val, rad: rad, radw: radw, ar: ar, cv: cv, head: head, svg: svg, man: man, tw: tw, lbw: lbw, r1: r1, hx: HX, INK: INK, BLU: BLU, RED: RED, GRN: GRN, AMB: AMB, GRY: GRY, fBLU: fBLU, fRED: fRED, fGRN: fGRN, fAMB: fAMB, fGRY: fGRY } };
})();
