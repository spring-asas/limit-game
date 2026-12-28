// LIMIT 웹판 · 미사일 전투(마지막 전투의 「백지」)
//   막기: 화면을 밀어(자판은 화살표) 날아오는 백지 미사일을 피한다. 지나갈 길이 빨간 점선으로 먼저 보인다.
//   치기: 조건에 맞는 식을 누르면 분필 미사일이 날아간다. 맞지 않는 식을 누르면 백지가 이쪽을 겨누어 더 쏜다.
// 날아오는 모양은 그때 돕는 친구의 괴물에서 따온다(PAT). 이 파일은 화면과 움직임만 맡고, 체력과 하트는 game.js 가 정한다.
(function () {
  'use strict';
  var PI = Math.PI;
  function R(a, b) { return a + Math.random() * (b - a); }
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
  function shuf(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), x = a[i]; a[i] = a[j]; a[j] = x; } return a; }
  /* 길: 꺾은선으로 만들어 두고 길이로 따라간다. 곧은 길 · 사인 곡선 · 포물선 · ㄱ 자가 모두 같은 꼴이 된다. */
  function path(pts) {
    var L = [0], i; for (i = 1; i < pts.length; i++) L.push(L[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
    return { pts: pts, len: L[L.length - 1], at: function (s) {
      var i = 1; while (i < pts.length - 1 && L[i] < s) i++;
      var a = pts[i - 1], b = pts[i], k = (s - L[i - 1]) / ((L[i] - L[i - 1]) || 1); return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, Math.atan2(b[1] - a[1], b[0] - a[0])];
    } };
  }

  /* ── 날아오는 모양 ──
     함수 하나가 한 번의 공격이다. [몇 ms 뒤, 할 일] 의 목록을 돌려주고, 할 일은 그때 부른다(그 순간의 주인공 자리를 본다).
     c.add(길, { d 늦춤 · w 미리 보이는 시간(배) · v 빠르기(배) · sc 크기 · k 생김새(0 비행기 1 뭉치 2 별 3 편지) · f 옅은 점선 · q 점선 없음 })
     앞의 열다섯은 친구의 괴물에서 따온 것, 뒤의 여섯은 누구와 싸울 때나 섞이는 것(그래프의 모양이 많다). */
  var PAT = {
    lamp: function (c) {          // 빨간 불이 켜진 줄로 쏟아진다
      function lane() { var x = clamp(c.hx(), 28, c.W - 28), i; c.light(x, 54, 1 + 5 * 170 / 950); for (i = 0; i < 5; i++) c.add(c.col(x), { d: i * 170, q: 1 }); }
      return [[0, lane], [1500, lane], [3000, lane]].slice(0, c.lv ? 3 : 2);
    },
    ask: function (c) {           // 1발, 2발, 3발로 늘어난다
      function n(k) { return function () { var a = c.aim(), i; for (i = 0; i < k; i++) c.add(c.ray(c.bx(), c.by, a + (i - (k - 1) / 2) * .27), {}); }; }
      return [[0, n(1)], [1150, n(2)], [2300, n(3)]];
    },
    knight: function (c) {        // 내려오다 옆으로 꺾는다
      var cw = c.W / 5, cs = shuf([0, 1, 2, 3, 4]).slice(0, c.lv > 1 ? 4 : 3);
      return cs.map(function (q, i) { return [i * 640, function () {
        var x = (q + .5) * cw, s = q === 0 ? 1 : q === 4 ? -1 : pick([-1, 1]), y = R(c.z0 + 8, c.z0 + (c.z1 - c.z0) * .62), x2 = clamp(x + s * cw * 2, cw * .5, c.W - cw * .5);
        c.add([[x, c.by], [x, y], [x2, y], [x2, c.H + 30]], { w: 1.15 });
      }]; });
    },
    tails: function (c) {         // 3발씩 꼬리를 물고 휘어져 온다
      function tr(s) { return function () { var A = c.W * .2, g = function (y) { return s * A * Math.sin((y - c.by) / (c.H * .62) * 2 * PI); }, x0 = clamp(c.hx() - g(c.hy()), c.W * .08, c.W * .92), p = [], y, i; for (y = c.by; y <= c.H + 30; y += 14) p.push([x0 + g(y), y]); for (i = 0; i < 3; i++) c.add(p, { d: i * 190, q: i }); }; }
      return [[0, tr(1)], [1300, tr(-1)], [2600, tr(1)]].slice(0, c.lv ? 3 : 2);
    },
    key: function (c) {           // 빈틈이 하나뿐인 벽이 내려온다
      var last = c.hx();
      function wall() { var g = clamp(last + pick([-1, 1]) * R(80, 130), 62, c.W - 62), x; if (Math.abs(g - last) < 56) g = clamp(last + (last < c.W / 2 ? 1 : -1) * R(90, 140), 62, c.W - 62); last = g; for (x = 14; x < c.W; x += 32) if (Math.abs(x - g) > 50) c.add(c.col(x), { w: 1.3, f: 1 }); }
      return [[0, wall], [2000, wall], [4000, wall]].slice(0, c.lv > 1 ? 3 : 2);
    },
    record: function (c) {        // 초침처럼 한쪽 끝에서 반대쪽 끝까지 훑는다
      var s = pick([-1, 1]), n = 9 + c.lv;
      return [[0, function () { for (var i = 0; i < n; i++) c.add(c.ray(c.bx(), c.by, PI / 2 + s * (1.05 - 2.1 * i / (n - 1))), { d: i * 180 }); }]];
    },
    echo: function (c) {          // 한 번 지나가면, 그 사이로 한 번 더 온다
      function arc(o) { return function () { for (var i = 0; i < 8; i++) c.add(c.ray(c.bx(), c.by, PI / 2 + (i - 3.5 + o) * .28), { f: 1 }); }; }
      return [[0, arc(0)], [1250, arc(.5)], [2500, arc(0)]].slice(0, c.lv ? 3 : 2);
    },
    shot: function (c) {          // 바닥에 튕긴다
      function ball(s) { return function () {
        var x = s > 0 ? -16 : c.W + 16, y0 = c.by + 20, yF = c.H - 20, dx = clamp(c.hx() + R(-50, 50), 50, c.W - 50) - x, p = [], u, k, h = (yF - y0) * .4, d2 = s * Math.max(90, Math.abs(dx) * .7);
        for (u = 0; u <= 1.001; u += .1) p.push([x + dx * u, y0 + (yF - y0) * u * u]); x += dx;
        for (k = 0; k < 5 && x > -20 && x < c.W + 20; k++) { for (u = .1; u <= 1.001; u += .1) p.push([x + d2 * u, yF - h * 4 * u * (1 - u)]); x += d2; h *= .62; d2 *= .85; }
        c.add(p, { k: 1, v: 1.15, w: 1.1 });
      }; }
      var s = pick([-1, 1]); return [[0, ball(s)], [950, ball(-s)], [1900, ball(s)]];
    },
    peek: function (c) {          // 느리지만 크다
      function big() { var x = c.hx(), far = [.12, .37, .63, .88].filter(function (q) { return Math.abs(q * c.W - x) > 96; }); [x, pick(far) * c.W].forEach(function (z, i) { c.add(c.col(z), { d: i * 300, v: .56, sc: 2.1 }); }); }
      return [[0, big], [2100, big]];
    },
    twin: function (c) {          // 왼쪽 반, 오른쪽 반이 번갈아 내려온다
      var s = c.hx() < c.W / 2 ? 0 : 1;
      function half(h) { return function () { var x = h ? c.W / 2 + 14 : 14, b = h ? c.W : c.W / 2 - 4; for (; x < b; x += 34) c.add(c.col(x), { f: 1, w: 1.25 }); }; }
      return [[0, half(s)], [1600, half(1 - s)], [3200, half(s)]].slice(0, c.lv ? 3 : 2);
    },
    letter: function (c) {        // 바람에 흔들리며 떨어진다
      return [[0, function () { shuf([.12, .31, .5, .69, .88]).forEach(function (q, i) { var p = [], y, ph = R(0, 6.28); for (y = c.by; y <= c.H + 30; y += 12) p.push([clamp(q * c.W + 34 * Math.sin(ph + (y - c.by) / (c.H * .42) * 2 * PI), 12, c.W - 12), y]); c.add(p, { d: i * 430, k: 3, v: .74 }); }); }]];
    },
    door: function (c) {          // 옆에서 튀어나와 가로지른다
      var s = pick([0, 1]);
      return shuf([.06, .36, .66, .94]).slice(0, c.lv > 1 ? 4 : 3).map(function (q, i) { return [i * 800, function () { var y = i % 2 ? c.z0 + (c.z1 - c.z0) * q : c.hy(), p = [[-28, y], [c.W + 28, y]]; c.add((i + s) % 2 ? p.reverse() : p, { w: 1.15 }); }]; });
    },
    paint: function (c) {         // 액자 안만 안전하다
      var fx = c.hx() < c.W / 2 ? R(c.W * .6, c.W - 64) : R(64, c.W * .4);
      return [[0, function () { var r, x; c.frame(fx - 52, c.z0 - 20, 104, c.z1 - c.z0 + 40, 4.6); for (r = 0; r < 3; r++) for (x = 14 + (r % 2) * 16; x < c.W; x += 34) if (Math.abs(x - fx) > 62) c.add(c.col(x), { d: r * 430, w: 1.6, f: 1, q: r }); }]];
    },
    stars: function (c) {         // 별자리가 그려지고, 별이 하나씩 떨어진다
      var p = [0, 1, 2, 3, 4].map(function (i) { return [c.W * (.1 + .16 * (i + .5)) + R(-14, 14), c.yb + 14 + Math.random() * Math.max(20, c.z0 - 60 - c.yb)]; });
      return [[0, function () { c.link(p, 4.2); }]].concat(shuf(p.slice()).map(function (s, i) { return [400 + i * 540, function () { c.add(c.ray(s[0], s[1], Math.atan2(c.hy() - s[1], c.hx() - s[0])), { k: 2, w: .9, v: .9 }); }]; }));
    },
    steal: function (c) {         // 서 있던 자리로 떨어진다
      var st = [], i; for (i = 0; i < 6 + c.lv; i++) st.push([i * 460, function () { c.add(c.col(c.hx()), { w: .85 }); }]); return st;
    },
    /* 여기서부터는 누구와 싸울 때나 섞인다 */
    rain: function (c) { return [[0, function () { var xs = [c.hx()], x, k; for (k = 0; k < 60 && xs.length < 6; k++) { x = R(18, c.W - 18); if (xs.every(function (z) { return Math.abs(z - x) > 36; })) xs.push(x); } xs.forEach(function (z, i) { c.add(c.col(z), { d: i * 240 }); }); }]]; },
    fan: function (c) { return [[0, function () { var a = c.aim(), i; for (i = -2; i <= 2; i++) c.add(c.ray(c.bx(), c.by, a + i * .3), {}); }]]; },
    cross: function (c) {          // 두 직선
      function ln(s) { return function () { var a = [s > 0 ? -20 : c.W + 20, c.yb - 30], p = c.ray(a[0], a[1], Math.atan2(c.hy() - a[1], c.hx() - a[0])), i; for (i = 0; i < 3; i++) c.add(p, { d: i * 210, q: i }); }; }
      var s = pick([-1, 1]); return [[0, ln(s)], [1000, ln(-s)]];
    },
    para: function (c) {           // 포물선
      return [[0, function () { var xv = c.hx(), yv = c.hy() + 4, k = (yv - c.yb) / Math.pow(Math.max(xv, c.W - xv) + 30, 2), p = [], x, i; for (x = -30; x <= c.W + 30; x += 12) p.push([x, yv - k * (x - xv) * (x - xv)]); if (Math.random() < .5) p.reverse(); for (i = 0; i < 3; i++) c.add(p, { d: i * 220, q: i }); }]];
    },
    abs: function (c) {            // 절댓값 함수의 그래프
      return [[0, function () { var xv = c.hx(), yv = c.hy() + 6, h = yv - c.yb + 20, p = [[xv - h * .8, yv - h], [xv, yv], [xv + h * .8, yv - h]], i; if (Math.random() < .5) p.reverse(); for (i = 0; i < 3; i++) c.add(p, { d: i * 220, q: i }); }]];
    },
    sine: function (c) {           // 사인함수의 그래프
      return [[0, function () { var A = (c.z1 - c.z0) * .4, s = pick([-1, 1]), m = clamp(c.hy() - s * A * Math.sin(c.hx() / c.W * 2 * PI), c.z0 + A * .3, c.z1 - A * .3), p = [], x, i; for (x = -30; x <= c.W + 30; x += 9) p.push([x, m + s * A * Math.sin(x / c.W * 2 * PI)]); if (Math.random() < .5) p.reverse(); for (i = 0; i < 4; i++) c.add(p, { d: i * 230, q: i }); }]];
    }
  };
  var MIX = ['rain', 'fan', 'cross', 'para', 'abs', 'sine'];
  /* 첫 화면에 적는 한 줄. 괴물 이름은 game.js 가 앞에 붙인다. */
  var NOTE = { lamp: '빨간 불이 켜진 줄로 쏟아진다', ask: '1발, 2발, 3발로 늘어난다', knight: '내려오다 옆으로 꺾는다', tails: '3발씩 꼬리를 물고 휘어져 온다', key: '빈틈이 하나뿐인 벽이 내려온다', record: '초침처럼 이쪽 끝에서 저쪽 끝까지 훑는다', echo: '지나간 자리 사이로 한 번 더 온다', shot: '바닥에 튕긴다', peek: '느리지만 크다', twin: '왼쪽 반, 오른쪽 반이 번갈아 내려온다', letter: '바람에 흔들리며 떨어진다', door: '옆에서 튀어나와 가로지른다', paint: '액자 안만 안전하다', stars: '별자리가 그려지고, 별이 하나씩 떨어진다', steal: '서 있던 자리로 떨어진다' };

  function make(env) {
    var $ = env.$, esc = env.esc, SND = env.SND, buzz = env.buzz || function () { };

    function run(o) {
      var box = o.box, dead = false, raf = 0, last = 0, t = 0, W = 0, H = 0, dpr = 1, cv, cx, fld, C;
      var pace = o.pace || 1, lv = o.lv || 0, need = o.need || 8, T = o.T || 36000, WARN = 950, SP = .2;
      var ms = [], shots = [], parts = [], zones = [], vq = [], bubs = [], lastIt = [], nextB = 450, nextV = (2600 - lv * 300) * pace, vi = 0, lastMix = '', uid = 0;
      var hero = { x: 0, y: 0, inv: 0, sh: false, tilt: 0, face: 'n', faceT: 0 }, boss = { x: 0, ph: 0 }, L = { by: 0, yb: 0, rowH: 0, z0: 0, z1: 0 };
      var n = 0, combo = 0, best = 0, wrong = [], hurts = 0, graze = 0, helps = 0, moved = 0, gauge = o.gauge || 0, needG = o.needG || 5, closing = '', tClose = 0, ended = false, killed = false, fin = 0, sayT = 0, holdUntil = 0;
      var steer = null, keys = {}, blk = 0;
      var kb = !!(window.matchMedia && window.matchMedia('(pointer: fine)').matches);

      box.innerHTML = '<div class="field wvf msf' + (kb ? ' kb' : '') + '" id="msf" style="background-image:url(' + o.bg + ')">' +
        '<div class="mname"><span class="small">' + esc(o.sub || '') + '</span><b><span>' + esc(o.name || '') + '</span></b><div class="hp"><i id="bhp" style="width:' + o.hp + '%"></i></div></div><button class="bflee" id="bflee">' + esc(o.flee || '물러나기') + '</button>' +
        '<div class="msbw" id="msbw"><div class="mon msmon" id="mon" style="background-image:url(' + o.mon + ')"></div></div>' +
        '<div class="mshero" id="mshero"><span class="fc"><i id="mshi" style="' + o.hero('n') + '"></i></span></div><div class="msmate" id="msmate"></div><div class="mscrew" id="mscrew"></div>' +
        '<canvas class="msc" id="msc"></canvas><div class="msq" id="msq"><div class="mst">' + o.t + '</div>' + (o.s ? '<div class="mss">' + o.s + '</div>' : '') + '<div class="msp" id="msp">' + new Array(need + 1).join('<i></i>') + '</div><div class="timer" id="mstm"><i style="width:100%"></i></div></div>' +
        '<div class="msl" id="msl"></div><div class="mstip" id="mstip">' + (o.first ? (kb ? '화살표로 피한다' : '밀어서 피한다') : '') + '</div><div class="wvban" id="wvban"></div></div>' +
        '<div class="wvbar msbar"><div class="wvpt" id="wvpt"><span>' + '<i id="wvpi" style="' + o.partner('n') + '"></i></span></div><div class="mssay" id="mssay"></div><div class="wvh" id="wvh"></div></div>';
      fld = $('#msf', box); cv = $('#msc', box); cx = cv.getContext('2d');
      var hEl = $('#mshero', box), bEl = $('#msbw', box), mon = $('#mon', box), lay = $('#msl', box), hi = $('#mshi', box);

      function size() {
        var r = fld.getBoundingClientRect(), q = $('#msq', box); W = r.width; H = r.height; dpr = Math.min(2, window.devicePixelRatio || 1); cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); cx.setTransform(dpr, 0, 0, dpr, 0, 0);
        var bs = H < 540 ? 62 : H < 620 ? 74 : 86; bEl.style.width = bEl.style.height = bs + 'px'; bEl.style.top = '58px'; q.style.top = 58 + bs - 6 + 'px';
        L.by = 58 + bs / 2; L.yb = 58 + bs - 6 + q.offsetHeight + 8; L.rowH = clamp((H * .6 - L.yb) / 2, 54, 78); L.z0 = L.yb + 2 * L.rowH + 30; L.z1 = H - 40; if (L.z1 - L.z0 < 90) L.z0 = L.z1 - 90;
        SP = H * .00033;
        if (!hero.x) { hero.x = W / 2; hero.y = (L.z0 + L.z1) / 2; } hero.x = clamp(hero.x, 24, W - 24); hero.y = clamp(hero.y, L.z0, L.z1);
        bubs.forEach(place);
        if (C) { C.W = W; C.H = H; C.by = L.by; C.yb = L.yb; C.z0 = L.z0; C.z1 = L.z1; }
      }
      if (o.onFlee) $('#bflee', box).onclick = o.onFlee;
      function hearts(a, m) { var h = ''; for (var i = 0; i < m; i++) h += a >= i + 1 ? '<span>♥</span>' : a >= i + .5 ? '<span class="hf">♥</span>' : '<span class="no">♥</span>'; $('#wvh', box).innerHTML = h; }
      hearts(o.hearts[0], o.hearts[1]);
      function setGauge() { var b = $('#wvpt', box); if (b) b.style.setProperty('--g', Math.min(1, gauge / needG)); }
      function hp(p) { var b = $('#bhp', box); if (b) b.style.width = Math.max(0, p) + '%'; }
      function banner(txt, cls) { var b = $('#wvban', box); if (!b) return; b.textContent = txt; b.className = 'wvban on ' + (cls || ''); clearTimeout(banner.tm); banner.tm = setTimeout(function () { b.className = 'wvban'; }, 900); }
      function say(ev, force) { if (!o.bark || (!force && t - sayT < 2600)) return; var b = o.bark(ev), e = $('#mssay', box), p = $('#wvpi', box); if (!b || !e) return; sayT = t; e.textContent = b.t; e.classList.add('on'); if (p) p.style.cssText = o.partner(b.e || 'n'); }
      function face(e, msec) { if (hero.face !== e) { hero.face = e; hi.style.cssText = o.hero(e); } hero.faceT = t + (msec || 900); }
      function burst(x, y, k, col, sp) { for (var i = 0; i < k && parts.length < 150; i++) { var a = Math.random() * 6.283, v = R(.04, sp || .2); parts.push({ x: x, y: y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - .03, l: R(300, 620), m: 620, c: col, s: R(1.6, 3.6) }); } }
      function yes(k) { var sc = [0, 2, 4, 5, 7, 9, 11, 12][Math.min(7, Math.max(0, k - 1))]; SND.sfx(sc < 7 ? 'yes0' : 'yes1', Math.pow(2, (sc < 7 ? sc : sc - 7) / 12)); }

      /* ── 백지의 공격 ── */
      function add(pts, q) { var d = (q.d || 0) * pace, w = WARN * (q.w || 1) * pace; ms.push({ id: ++uid, p: path(pts), w0: t + d, t0: t + d + w, v: SP * (q.v || 1) / pace, k: q.k || 0, sc: q.sc || 1, r: 8 * (q.sc || 1), f: q.f, q: q.q, s: 0, gz: 0, near: 1e9 }); }
      C = { W: 0, H: 0, by: 0, yb: 0, z0: 0, z1: 0, lv: lv, add: add,
        hx: function () { return hero.x; }, hy: function () { return hero.y; }, bx: function () { return boss.x; }, aim: function () { return Math.atan2(hero.y - L.by, hero.x - boss.x); },
        col: function (x) { return [[x, L.by], [x, H + 30]]; },
        ray: function (ax, ay, a) { var dx = Math.cos(a), dy = Math.sin(a), k = 1e9; if (dx > 1e-6) k = Math.min(k, (W + 30 - ax) / dx); if (dx < -1e-6) k = Math.min(k, (-30 - ax) / dx); if (dy > 1e-6) k = Math.min(k, (H + 30 - ay) / dy); if (dy < -1e-6) k = Math.min(k, (-30 - ay) / dy); return [[ax, ay], [ax + dx * k, ay + dy * k]]; },
        light: function (x, w, d) { zones.push({ k: 'l', x: x, w: w, t0: t, t1: t + WARN * d * pace }); },
        frame: function (x, y, w, h, d) { zones.push({ k: 'f', x: x, y: y, w: w, h: h, t0: t, t1: t + WARN * d * pace }); },
        link: function (p, d) { zones.push({ k: 's', p: p, t0: t, t1: t + WARN * d * pace }); } };
      function volley(name) { var st = PAT[name](C), end = 0; st.forEach(function (s) { vq.push({ at: t + s[0] * pace, f: s[1] }); end = Math.max(end, s[0]); }); mon.classList.remove('spit'); void mon.offsetWidth; mon.classList.add('spit'); SND.sfx('pop', .5, .45); return end; }
      function clearMs(col) { ms.forEach(function (m) { if (t >= m.t0) { var q = m.p.at(m.s); burst(q[0], q[1], 4, col || '#fbfaff', .14); } }); ms = []; vq = []; zones = []; }

      /* ── 식 방울 ── 자리는 넷(두 줄 두 칸), 한꺼번에 셋까지. 눌러야 할 것이 늘 하나는 떠 있다. */
      function place(b) { b.x = W * (b.sl % 2 ? .74 : .26); b.y = L.yb + L.rowH * (Math.floor(b.sl / 2) + .5); b.el.style.transform = 'translate(' + Math.round(b.x - b.w / 2) + 'px,' + Math.round(b.y - b.h / 2) + 'px)'; }
      function spawn() {
        var on = bubs.filter(function (b) { return !b.dead; }); if (on.length >= 3) return;
        var g = on.filter(function (b) { return b.ok; }).length, good = !g ? true : g === on.length && on.length > 1 ? false : Math.random() < .5;
        var used = on.map(function (b) { return b.it; }), pf = function (pool, strict) { var c = pool.filter(function (x) { return used.indexOf(x) < 0 && (!strict || lastIt.indexOf(x) < 0); }); return c.length ? pick(c) : null; };
        var it = pf(good ? o.g : o.b, 1); if (it == null) it = pf(good ? o.g : o.b, 0); if (it == null) return;
        var free = [0, 1, 2, 3].filter(function (s) { return !bubs.some(function (b) { return b.sl === s; }); }); if (!free.length) return;
        lastIt.push(it); if (lastIt.length > 5) lastIt.shift();
        var el = document.createElement('div'), lab = it instanceof Array ? it[0] : it, fs = o.fs || 18, mw = W * .49 - 6, b;
        el.className = 'msb'; el.innerHTML = '<em></em><div class="msx">' + o.lab(lab) + '</div><u><i></i></u>'; el.style.fontSize = fs + 'px'; el.style.visibility = 'hidden'; lay.appendChild(el);
        while ((el.offsetWidth > mw || el.offsetHeight > L.rowH - 4) && fs > 11) { fs -= 1; el.style.fontSize = fs + 'px'; }
        b = { sl: pick(free), el: el, it: it, ok: good, t0: t, life: 7400 * pace, w: el.offsetWidth, h: el.offsetHeight, bar: el.querySelector('u i') }; el.querySelector('em').textContent = b.sl + 1; bubs.push(b); place(b); el.style.visibility = ''; el.classList.add('in');
      }
      function drop(b, cls) { if (b.dead) return; b.dead = true; b.td = t + (cls === 'out' ? 200 : 260); b.el.classList.add(cls); }
      function tap(b) {
        if (b.dead || closing || t < holdUntil) return;
        if (b.ok) {
          n++; combo++; best = Math.max(best, combo); drop(b, 'yes'); yes(combo); buzz(16); burst(b.x, b.y, 12, '#f2d45c'); face('s', 700);
          var p = $('#msp', box).children[n - 1]; if (p) p.className = 'on';
          fire({ n: combo, last: n >= need }); gauge = Math.min(needG, gauge + 1); setGauge(); if (combo === 5) banner('5 COMBO', 'gold');
          if (gauge >= needG) help(); else if (combo === 3 || combo === 6) say('combo');
          if (n >= need) close('done');
        } else {
          combo = 0; wrong.push(b.it); drop(b, 'no'); SND.sfx('bad'); buzz(40); banner('빗나갔다', 'bad'); holdUntil = t + 380; face('f', 900);
          vq.push({ at: t + 260, f: function () { var a = C.aim(); add(C.ray(boss.x, L.by, a - .1), {}); add(C.ray(boss.x, L.by, a + .1), {}); } });
        }
      }
      /* 분필 미사일. 콤보가 이어지면 2발, 3발로 늘어나 보인다(피해는 game.js 가 정한다). */
      function fire(s, x, y) {
        var k = s.friend ? 1 : Math.min(3, 1 + Math.floor(combo / 3)), i, cs = ['#fffdf0', '#f2d45c', '#ff9ec7', '#7fd3f5'];
        for (i = 0; i < k; i++) shots.push({ x: x == null ? hero.x : x, y: y == null ? hero.y - 20 : y, cx: (i % 2 ? -1 : 1) * R(30, 90) * (i || Math.random() < .5 ? 1 : -1), t0: t + i * 70, D: s.friend ? 520 : 430, c: s.friend ? '#f2d45c' : cs[(s.end ? s.i : combo + i) % 4], big: !!s.friend || !!s.end, res: i ? null : s });
        SND.sfx('slash', s.friend ? .8 : 1.1, .45);
      }
      function land(s) {
        burst(boss.x + R(-14, 14), L.by + R(-10, 10), s.big ? 22 : 12, s.c, .26); if (!s.res) return;
        mon.classList.remove('hit'); void mon.offsetWidth; mon.classList.add('hit'); setTimeout(function () { mon.classList.remove('hit'); }, 300);
        if (s.res.end) { SND.sfx('hit', 1, .7); return; }
        var r = o.onShot(s.res) || {}; SND.sfx('hit', 1.1, .5); if (r.pct != null) hp(r.pct); if (r.dead) { killed = true; $('#mstip', box).textContent = ''; }
        var d = document.createElement('div'); d.className = 'dmg msd' + (s.big ? ' crit' : ''); d.textContent = r.dmg; d.style.left = boss.x + (boss.x < W / 2 ? 1 : -1) * (bEl.offsetWidth / 2 + 26) + 'px'; d.style.top = L.by - 16 + R(-8, 8) + 'px'; fld.appendChild(d); setTimeout(function () { d.remove(); }, 900);
        if (killed) close('dead');
      }
      /* 친구의 도움: 날아오던 것을 모두 치우고 큰 분필 하나를 함께 쏜다 */
      function help() {
        gauge = o.keepHalf ? Math.floor(needG / 2) : 0; helps++; setTimeout(setGauge, 350); SND.sfx('assist'); buzz(24); say('assist', true); banner(o.asName || '도움!', 'sky'); clearMs(); hero.inv = Math.max(hero.inv, t + 700);
        var m = $('#msmate', box), x = clamp(hero.x + (hero.x < W / 2 ? 62 : -62), 34, W - 34), y = clamp(hero.y - 6, L.z0, L.z1); m.innerHTML = '<span class="fc"><i style="' + o.partner('t') + '"></i></span>'; m.style.left = x - 20 + 'px'; m.style.top = y - 20 + 'px'; m.className = 'msmate'; void m.offsetWidth; m.className = 'msmate on';
        vq.push({ at: t + 300, f: function () { fire({ friend: true }, x, y - 16); } }); nextV = Math.max(nextV, t + 1500 * pace);
      }
      function hit(m) {
        m.dead = true; var q = m.p.at(m.s); burst(q[0], q[1], 10, '#ff5a6e'); if (hero.sh) { blk++; SND.sfx('assist', 1.4, .35); return; }
        hurts++; combo = 0; hero.inv = t + 1500; face('x', 1200); SND.sfx('hurt'); buzz(60); hEl.classList.add('inv');
        var st = env.stage; if (st) { st.style.animation = 'shake .3s'; setTimeout(function () { st.style.animation = ''; }, 320); }
        var r = o.onHurt(hurts) || {}; if (r.hearts) hearts(r.hearts[0], r.hearts[1]); say(r.shield ? 'shield' : 'hurt', true);
        if (r.dead) return close('lost');
        if (r.shield) { hero.sh = true; setTimeout(function () { if (!closing && !dead) { banner(r.shield, 'sky'); SND.sfx('assist', 1.2, .6); } }, 800); }
      }

      /* ── 끝 ── */
      function close(why) { if (closing) { if (why === 'dead') closing = why; return; } closing = why; tClose = t; bubs.forEach(function (b) { drop(b, 'out'); }); clearMs(); }
      function finish() {
        ended = true; $('#mstip', box).textContent = ''; var res = { n: n, need: need, wrong: wrong, hurts: hurts, best: best, graze: graze, helps: helps, gauge: gauge, lost: closing === 'lost', dead: killed, perfect: !hurts && !wrong.length && n >= need };
        if (killed) {          // 마지막 한 방: 함께 싸운 친구들이 모두 나와 같이 쏜다
          fin = t; var cr = o.crew || [], c = $('#mscrew', box), k = cr.length; banner('다 같이!', 'gold'); SND.sfx('assist'); hEl.classList.add('up');
          c.innerHTML = cr.map(function (s) { return '<span class="fc"><i style="' + s + '"></i></span>'; }).join(''); c.className = 'mscrew on';
          cr.forEach(function (s, i) { vq.push({ at: t + 620 + i * 110, f: function () { fire({ end: true, i: i }, W * (i + .5) / k, H - 64); } }); });
          vq.push({ at: t + 620 + k * 110, f: function () { fire({ end: true, i: 1 }, hero.x, hero.y - 20); } });
          vq.push({ at: t + 620 + k * 110 + 640, f: function () { hp(0); burst(boss.x, L.by, 60, '#fffdf0', .4); stop(); o.onEnd(res); } });
          return;
        }
        if (closing !== 'lost') { if (res.perfect) { banner('완벽!', 'gold'); SND.sfx('perfect'); face('s', 3000); } else if (n >= need) { banner('모두 쐈다', 'sky'); SND.sfx('wclear'); } else { banner('시간 끝', 'bad'); SND.sfx('wclear', .8); } }
        setTimeout(function () { if (dead) return; stop(); o.onEnd(res); }, closing === 'lost' ? 700 : 1000);
      }
      function stop() { if (dead) return; dead = true; cancelAnimationFrame(raf); document.removeEventListener('keydown', kd); document.removeEventListener('keyup', ku); window.removeEventListener('resize', size); window.removeEventListener('blur', off); }

      /* ── 흐름 ── */
      function paused() { return document.hidden || !!document.querySelector('#stage .modal') || !box.isConnected || !fld.offsetParent; }
      function step(dt) {
        t += dt; var i, m, q, d, kx = (keys.r ? 1 : 0) - (keys.l ? 1 : 0), ky = (keys.d ? 1 : 0) - (keys.u ? 1 : 0), ox = hero.x;
        if (kx || ky) { d = .34 * dt * (kx && ky ? .72 : 1); hero.x += kx * d; hero.y += ky * d; }
        if (bubs.some(function (b) { return b.dead && t >= b.td; })) bubs = bubs.filter(function (b) { if (b.dead && t >= b.td) { lay.removeChild(b.el); return false; } return true; });
        hero.x = clamp(hero.x, 24, W - 24); hero.y = clamp(hero.y, L.z0, L.z1); moved += Math.abs(hero.x - (hero.px == null ? ox : hero.px)); hero.tilt += (clamp((hero.x - (hero.px == null ? hero.x : hero.px)) / dt * 40, -14, 14) - hero.tilt) * .2; hero.px = hero.x;
        if (hero.inv && t > hero.inv) { hero.inv = 0; hEl.classList.remove('inv'); }
        if (hero.face !== 'n' && t > hero.faceT && !ended) face('n');
        if (moved > 60) { var tp = $('#mstip', box); if (tp && tp.textContent) tp.textContent = ''; }
        for (i = 0; i < vq.length; i++) if (t >= vq[i].at) { q = vq.splice(i, 1)[0]; i--; q.f(); if (dead) return; }
        var busy = vq.length > 0 || ms.some(function (m) { return t < m.t0; }); if (!busy || ended) boss.ph += dt; boss.x = W / 2 + Math.sin(boss.ph / 1500) * W * .17;
        if (!closing) {
          if (t >= nextB) { spawn(); nextB = t + 620 * pace; }
          bubs.forEach(function (b) { if (b.dead) return; var r = 1 - (t - b.t0) / b.life; b.bar.style.width = Math.max(0, r * 100) + '%'; if (r <= 0) drop(b, 'out'); });
          if (t >= nextV && !vq.length) { var nm = env.DEV && window.__mspat ? window.__mspat : vi % 2 ? pick(MIX.filter(function (x) { return x !== lastMix; })) : o.pat && PAT[o.pat] ? o.pat : pick(MIX); if (vi % 2) lastMix = nm; vi++; nextV = t + (volley(nm) + 3200 - lv * 550) * pace; }
          if (t >= T) close('time');
          var bar = $('#mstm', box); if (bar) { bar.firstChild.style.width = Math.max(0, 100 - t / T * 100) + '%'; bar.classList.toggle('warn', t > T * .8); }
        } else if (!ended && !shots.length && t > tClose + 260) finish();
        for (i = 0; i < ms.length; i++) {
          m = ms[i]; if (t < m.t0) continue; m.s += m.v * dt; if (m.s >= m.p.len) { ms.splice(i, 1); i--; continue; }
          q = m.p.at(m.s); d = Math.hypot(q[0] - hero.x, q[1] - hero.y);
          if (!closing && !hero.inv && d < m.r + 12) hit(m);
          else if (!closing && !m.gz && !hero.inv && d < m.r + 30) m.near = Math.min(m.near, d);
          if (!m.dead && !m.gz && m.near < 1e8 && d > m.near + 10) { m.gz = 1; graze++; burst((q[0] + hero.x) / 2, (q[1] + hero.y) / 2, 5, '#7fd3f5', .12); SND.sfx('tick', 1.5, .5); }
          if (m.dead) { ms.splice(i, 1); i--; }
        }
        for (i = 0; i < shots.length; i++) if (t >= shots[i].t0 + shots[i].D) { q = shots.splice(i, 1)[0]; i--; land(q); }
        for (i = 0; i < parts.length; i++) { q = parts[i]; q.l -= dt; if (q.l <= 0) { parts.splice(i, 1); i--; continue; } q.x += q.vx * dt; q.y += q.vy * dt; q.vy += .00025 * dt; }
        zones = zones.filter(function (z) { return t < z.t1; });
      }

      /* ── 그리기 ── */
      function dash(m) {
        var a = clamp((t - m.w0) / 220, 0, 1) * (t < m.t0 ? 1 : clamp(1 - (t - m.t0) / 260, 0, 1)); if (a <= 0 || m.q) return; var p = m.p.pts, i;
        cx.save(); cx.globalAlpha = a * (m.f ? .34 : .62); cx.strokeStyle = '#ff5a6e'; cx.lineWidth = m.sc > 1.5 ? 3 : 2; cx.setLineDash([7, 8]); cx.beginPath(); cx.moveTo(p[0][0], p[0][1]); for (i = 1; i < p.length; i++) cx.lineTo(p[i][0], p[i][1]); cx.stroke(); cx.restore();
      }
      function body(m) {
        var wt = t < m.t0, a = wt ? clamp((t - m.w0) / 300, 0, 1) * .75 : 1; if (a <= 0) return; var q = m.p.at(m.s), i, r;
        cx.save(); cx.globalAlpha = a; cx.translate(q[0], q[1]); cx.strokeStyle = '#ff5a6e'; cx.fillStyle = '#fbfaff'; cx.lineJoin = 'round'; cx.lineWidth = 1.7;
        if (m.k === 1) { cx.rotate(m.s / 26); cx.beginPath(); for (i = 0; i < 9; i++) { r = i % 2 ? 9 : 11.5; cx.lineTo(Math.cos(i * .698) * r, Math.sin(i * .698) * r); } cx.closePath(); cx.fill(); cx.stroke(); cx.strokeStyle = '#b7b3cf'; cx.lineWidth = 1.2; cx.beginPath(); cx.moveTo(-6, -3); cx.lineTo(1, 1); cx.lineTo(6, -4); cx.moveTo(-3, 6); cx.lineTo(1, 1); cx.stroke(); }
        else if (m.k === 2) { cx.rotate(m.s / 60); cx.beginPath(); for (i = 0; i < 10; i++) { r = i % 2 ? 5.6 : 13; cx.lineTo(Math.cos(i * PI / 5 - PI / 2) * r, Math.sin(i * PI / 5 - PI / 2) * r); } cx.closePath(); cx.fill(); cx.stroke(); }
        else if (m.k === 3) { cx.rotate(Math.sin(m.s / 34) * .5); cx.beginPath(); cx.rect(-12, -8, 24, 16); cx.fill(); cx.stroke(); cx.strokeStyle = '#b7b3cf'; cx.lineWidth = 1.3; cx.beginPath(); cx.moveTo(-12, -8); cx.lineTo(0, 2); cx.lineTo(12, -8); cx.stroke(); }
        else {
          cx.rotate(q[2]); cx.scale(m.sc, m.sc); cx.lineWidth = 1.7 / Math.sqrt(m.sc);
          if (!wt) { cx.save(); cx.globalAlpha = .34; cx.strokeStyle = '#fff'; cx.lineWidth = 1.4; cx.beginPath(); cx.moveTo(-12, -4); cx.lineTo(-26, -4); cx.moveTo(-12, 4); cx.lineTo(-24, 4); cx.stroke(); cx.restore(); }
          cx.beginPath(); cx.moveTo(14, 0); cx.lineTo(-10, 9.5); cx.lineTo(-5, 0); cx.lineTo(-10, -9.5); cx.closePath(); cx.fill(); cx.stroke(); cx.strokeStyle = '#b7b3cf'; cx.lineWidth = 1.2; cx.beginPath(); cx.moveTo(13, 0); cx.lineTo(-5, 0); cx.stroke();
        }
        cx.restore();
      }
      function bez(s, u) { var ax = s.x, ay = s.y, bx = boss.x, by = L.by, mx = (ax + bx) / 2 + s.cx, my = (ay + by) / 2 + 20, v = 1 - u; return [v * v * ax + 2 * v * u * mx + u * u * bx, v * v * ay + 2 * v * u * my + u * u * by]; }
      function draw() {
        cx.clearRect(0, 0, W, H); var i, z, a, g;
        zones.forEach(function (z) {
          a = clamp((t - z.t0) / 220, 0, 1) * clamp((z.t1 - t) / 260, 0, 1); cx.save(); cx.globalAlpha = a;
          if (z.k === 'l') { g = cx.createLinearGradient(z.x - z.w / 2, 0, z.x + z.w / 2, 0); g.addColorStop(0, '#ff5a6e00'); g.addColorStop(.25, '#ff5a6e4d'); g.addColorStop(.75, '#ff5a6e4d'); g.addColorStop(1, '#ff5a6e00'); cx.fillStyle = g; cx.fillRect(z.x - z.w / 2, L.by, z.w, H - L.by); }
          else if (z.k === 'f') { cx.fillStyle = '#7fd3f51f'; cx.fillRect(z.x, z.y, z.w, z.h); cx.strokeStyle = '#d9b06a'; cx.lineWidth = 6; cx.strokeRect(z.x, z.y, z.w, z.h); cx.strokeStyle = '#8a6230'; cx.lineWidth = 1.5; cx.strokeRect(z.x - 3, z.y - 3, z.w + 6, z.h + 6); }
          else { cx.strokeStyle = '#7fd3f5'; cx.globalAlpha = a * .6; cx.lineWidth = 1.6; cx.beginPath(); z.p.forEach(function (p, i) { if (i) cx.lineTo(p[0], p[1]); else cx.moveTo(p[0], p[1]); }); cx.stroke(); cx.fillStyle = '#fff'; z.p.forEach(function (p) { cx.beginPath(); cx.arc(p[0], p[1], 3, 0, 6.3); cx.fill(); }); }
          cx.restore();
        });
        ms.forEach(dash);
        /* 주인공이 타고 있는 분필과, 막아 줄 때의 둥근 막 */
        cx.save(); cx.globalAlpha = hero.inv ? .6 : 1; cx.translate(hero.x, hero.y + 20); cx.rotate(hero.tilt * PI / 180); cx.lineCap = 'round'; cx.lineWidth = 9; cx.strokeStyle = '#cfc8ae'; cx.beginPath(); cx.moveTo(-23, 1.5); cx.lineTo(23, 1.5); cx.stroke(); cx.lineWidth = 7; cx.strokeStyle = '#fffdf0'; cx.beginPath(); cx.moveTo(-23, 0); cx.lineTo(23, 0); cx.stroke(); cx.restore();
        if (hero.sh) { cx.save(); cx.strokeStyle = '#7fd3f5'; cx.globalAlpha = .85; cx.lineWidth = 2.5; cx.beginPath(); cx.arc(hero.x, hero.y + 2, 31, 0, 6.3); cx.stroke(); cx.globalAlpha = .12; cx.fillStyle = '#7fd3f5'; cx.fill(); cx.restore(); }
        ms.forEach(body);
        shots.forEach(function (s) {
          if (t < s.t0) return; var u = clamp((t - s.t0) / s.D, 0, 1), e = u * u * (3 - 2 * u), p = bez(s, e), k; cx.save(); cx.lineCap = 'round'; cx.strokeStyle = s.c;
          for (k = 1; k <= 5; k++) { var q = bez(s, Math.max(0, e - k * .055)), q2 = bez(s, Math.max(0, e - (k - 1) * .055)); cx.globalAlpha = .5 - k * .085; cx.lineWidth = s.big ? 9 : 5; cx.beginPath(); cx.moveTo(q[0], q[1]); cx.lineTo(q2[0], q2[1]); cx.stroke(); }
          cx.globalAlpha = 1; var h = bez(s, Math.min(1, e + .02)), an = Math.atan2(h[1] - p[1], h[0] - p[0]); cx.translate(p[0], p[1]); cx.rotate(an); cx.lineWidth = s.big ? 13 : 7; cx.beginPath(); cx.moveTo(s.big ? -15 : -9, 0); cx.lineTo(s.big ? 9 : 5, 0); cx.stroke(); cx.restore();
        });
        parts.forEach(function (q) { cx.globalAlpha = clamp(q.l / 360, 0, 1); cx.fillStyle = q.c; cx.fillRect(q.x - q.s / 2, q.y - q.s / 2, q.s, q.s); }); cx.globalAlpha = 1;
        hEl.style.transform = 'translate3d(' + (hero.x - 21).toFixed(1) + 'px,' + (hero.y - 23).toFixed(1) + 'px,0) rotate(' + (hero.tilt * .5).toFixed(1) + 'deg)';
        bEl.style.transform = 'translate3d(' + (boss.x - bEl.offsetWidth / 2).toFixed(1) + 'px,0,0)';
      }
      function frame(now) {
        if (dead) return; if (!box.isConnected) { stop(); return; }
        var dt = Math.min(50, now - (last || now)), k = env.DEV && window.__msx ? window.__msx : 1; last = now;
        if (!paused()) { if (dt > 0) for (; k > 0 && !dead; k--) { if (env.DEV && window.__msbot) window.__msbot(st()); step(dt); } if (!dead) draw(); } else keys = {};
        raf = requestAnimationFrame(frame);
      }

      /* ── 조작 ── 어디를 밀어도 그만큼 움직인다. 식을 누른 손가락으로 그대로 밀어도 된다. */
      function pt(e) { var r = fld.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; }
      function under(q) { var b = null, bd = 1e9; bubs.forEach(function (x) { if (x.dead) return; var dx = Math.abs(q[0] - x.x), dy = Math.abs(q[1] - x.y); if (dx <= x.w / 2 + 9 && dy <= x.h / 2 + 9 && dx + dy < bd) { bd = dx + dy; b = x; } }); return b; }
      fld.addEventListener('pointerdown', function (e) {
        if (ended || dead || (e.target.closest && e.target.closest('button'))) return; e.preventDefault(); var q = pt(e), b = under(q); if (b) tap(b);
        if (!steer) { steer = { id: e.pointerId, x: q[0], y: q[1], g: e.pointerType === 'mouse' ? 1 : 1.25 }; try { fld.setPointerCapture(e.pointerId); } catch (x) { } }
      });
      fld.addEventListener('pointermove', function (e) { if (!steer || e.pointerId !== steer.id || paused()) return; e.preventDefault(); var q = pt(e); hero.x = clamp(hero.x + (q[0] - steer.x) * steer.g, 24, W - 24); hero.y = clamp(hero.y + (q[1] - steer.y) * steer.g, L.z0, L.z1); steer.x = q[0]; steer.y = q[1]; });
      function up(e) { if (steer && e.pointerId === steer.id) steer = null; }
      fld.addEventListener('pointerup', up); fld.addEventListener('pointercancel', up);
      var KEY = { ArrowLeft: 'l', a: 'l', A: 'l', ArrowRight: 'r', d: 'r', D: 'r', ArrowUp: 'u', w: 'u', W: 'u', ArrowDown: 'd', s: 'd', S: 'd' };
      function kd(e) { if (dead || paused()) return; var k = KEY[e.key]; if (k) { keys[k] = 1; e.preventDefault(); } if (/^[1-4]$/.test(e.key)) { var b = bubs.filter(function (x) { return !x.dead && x.sl === +e.key - 1; })[0]; if (b) tap(b); } if (k || /^[1-4]$/.test(e.key)) { if (!kb) { kb = true; fld.classList.add('kb'); } } }
      function ku(e) { var k = KEY[e.key]; if (k) keys[k] = 0; }
      function off() { keys = {}; }
      document.addEventListener('keydown', kd); document.addEventListener('keyup', ku); window.addEventListener('resize', size); window.addEventListener('blur', off);

      function st() { return { t: Math.round(t), T: T, W: W, H: H, pace: pace, lv: lv, n: n, need: need, combo: combo, hurts: hurts, blk: blk, graze: graze, helps: helps, wrong: wrong.length, sh: hero.sh, inv: hero.inv > t, closing: closing, ended: ended, dead: dead, killed: killed, gauge: gauge, vi: vi, L: L, x: hero.x, y: hero.y, sp: SP, bubs: bubs.filter(function (b) { return !b.dead; }).map(function (b) { return { sl: b.sl, ok: b.ok, x: b.x, y: b.y, w: b.w, h: b.h, left: Math.round(b.life - (t - b.t0)) }; }), ms: ms, stop: stop, adv: function (ms, d) { for (var u = 0; u < ms && !dead && !ended; u += d) { if (window.__msbot) window.__msbot(st()); step(d); } }, set: function (x, y) { hero.x = clamp(x, 24, W - 24); hero.y = clamp(y, L.z0, L.z1); }, tap: function (sl) { var b = bubs.filter(function (q) { return !q.dead && q.sl === sl; })[0]; if (b) tap(b); } }; }
      if (env.DEV) window.__ms = st;
      size(); C.W = W; C.H = H; C.by = L.by; C.yb = L.yb; C.z0 = L.z0; C.z1 = L.z1; boss.x = W / 2; setGauge(); draw(); SND.sfx('wstart'); setTimeout(function () { if (!dead && !ended) say('start', true); }, 250);
      raf = requestAnimationFrame(frame);
      return { stop: stop, state: st };
    }
    return { run: run };
  }

  /* ── 조건과 식 ──
     단원마다 둘. t 조건 · s 덧붙이는 조건 · g 맞는 것 · b 맞지 않는 것([표기, 까닭]) · j 표기와 까닭을 잇는 말 · tip 한 줄 까닭 · fs 글자 크기
     이야기 속 순간 포착(game.js 의 POPS)에 나온 조건은 다시 쓰지 않는다. 날아오는 것을 피하면서 보는 식이라, 보자마자 가릴 수 있는 것만 싣는다.
     검산은 test/check_ms.js: 표기를 식으로 되돌려 맞는 것 · 맞지 않는 것 · 까닭을 따로 계산해 본다. */
  var SETS = (function () {
    var I = function (x) { return '<i>' + x + '</i>'; }, SU = function (b, e) { return b + '<sup>' + e + '</sup>'; }, SB = function (b, e) { return b + '<sub>' + e + '</sub>'; },
      FR = function (a, b) { return '<span class="fr"><span>' + a + '</span><span>' + b + '</span></span>'; }, LG = function (b, x) { return 'log<sub>' + b + '</sub> ' + x; },
      CB = function (n, r, ch) { return '<sub>' + n + '</sub>' + (ch || 'C') + '<sub>' + r + '</sub>'; }, LM = function (a, body) { return '<span class="lim">lim<small>' + a + '</small></span> ' + body; },
      X = I('x'), Y = I('y'), N = I('n'), K = I('k'), Rr = I('r'), T = I('t'), a = I('a'), b = I('b'), c = I('c'), h = I('h'), f = I('f'), CC = I('C'),
      SG = function (p, q, body) { return '<span class="sig">Σ<small class="ub">' + q + '</small><small class="lb">' + K + '=' + p + '</small></span>' + body; },
      IN = function (p, q, body) { return '<span class="int">∫<small class="ub">' + q + '</small><small class="lb">' + p + '</small></span>' + body + ' d' + X; }, IF = function (body, r) { return '∫ ' + body + ' d' + X + ' = ' + r + ' + ' + CC; },
      P = function (p, q) { return '(' + FR(p, q) + ')'; }, X2 = SU(X, 2), X3 = SU(X, 3), X4 = SU(X, 4), X5 = SU(X, 5), T2 = SU(T, 2), y = function (e) { return Y + ' = ' + e; }, AN = SB(a, N), AK = SB(a, K), N1 = N + '−1',
      A = I('A'), B = I('B'), C = I('C'), sA = 'sin ' + A, sB = 'sin ' + B, sC = 'sin ' + C, RR = I('R'), a2 = SU(a, 2), b2 = SU(b, 2), c2 = SU(c, 2), fA = f + '(' + a + ')', F1 = f + '′(' + a + ')', L3 = function (p, q, r) { return p + ', ' + q + ', ' + r; },
      f01 = function (p, q) { return f + '(0) = ' + p + ', ' + f + '(1) = ' + q; }, PZ = function (e) { return 'P(' + e + ')'; }, Z = 'Z', DD = function (e, r) { return '(' + e + ')′ = ' + r; }, sn = function (s, n) { return 'σ = ' + s + ', ' + N + ' = ' + n; };
    return {
      A1: [
        { t: '로그가 정의되는 것', j: ': ', g: [LG(2, 3), LG(FR(1, 2), 5), LG(3, FR(1, 3)), LG(5, 1), LG(7, 2), LG(FR(1, 3), FR(1, 2)), LG(10, 4)], b: [[LG(1, 3), '밑이 1 이다'], [LG('−2', 4), '밑이 음수다'], [LG(2, '(−4)'), '진수가 음수다'], [LG(3, 0), '진수가 0 이다'], [LG(0, 5), '밑이 0 이다'], [LG(5, '(−1)'), '진수가 음수다'], [LG('−3', 2), '밑이 음수다'], [LG(1, 7), '밑이 1 이다']], tip: '밑은 1 이 아닌 양수, 진수는 양수여야 한다.' },
        { t: '값이 음수인 것', g: [LG(2, FR(1, 2)), LG(3, FR(1, 9)), LG(FR(1, 2), 4), LG(FR(1, 3), 3), LG(5, FR(1, 5)), LG(FR(1, 2), 8), LG(2, FR(1, 8))], b: [[LG(2, 8), '3'], [LG(3, 9), '2'], [LG(FR(1, 2), FR(1, 4)), '2'], [LG(FR(1, 3), FR(1, 3)), '1'], [LG(5, 25), '2'], [LG(FR(1, 2), FR(1, 8)), '3'], [LG(4, 2), FR(1, 2)], [LG(7, 7), '1']], tip: '밑과 진수 가운데 하나는 1 보다 크고 다른 하나는 1 보다 작으면 로그의 값은 음수다.' }],
      A2: [
        { t: X + ' 의 값이 증가하면 ' + Y + ' 의 값도 증가하는 함수', j: ': ', g: [y(SU(2, X)), y(SU(3, X)), y(SU(P(3, 2), X)), y(SU(P(1, 2), '−' + X)), y(LG(2, X)), y(LG(5, X)), y(LG(3, X))], b: [[y(SU(P(1, 2), X)), '감소하는 함수'], [y(SU(P(1, 3), X)), '감소하는 함수'], [y(SU(2, '−' + X)), '감소하는 함수'], [y(LG(FR(1, 2), X)), '감소하는 함수'], [y(LG(FR(1, 3), X)), '감소하는 함수'], [y(SU(P(2, 3), X)), '감소하는 함수'], [y(SU(3, '−' + X)), '감소하는 함수']], tip: '밑이 1 보다 크면 증가하고, 0 보다 크고 1 보다 작으면 감소한다. ' + SU(2, '−' + X) + ' = ' + SU(P(1, 2), X) },
        { t: '그래프가 점 (0, 1) 을 지나는 함수', j: ': ' + X + ' = 0 일 때 ', g: [y(SU(2, X)), y(SU(P(1, 3), X)), y(SU(5, X)), y(SU(3, '−' + X)), y(SU(P(1, 2), X)), y(SU(4, X))], b: [[y(SU(2, X) + ' + 1'), Y + ' = 2'], [y(LG(2, X)), '정의되지 않는다'], [y(SU(2, X) + ' − 1'), Y + ' = 0'], [y(SU(2, X + '+1')), Y + ' = 2'], [y(LG(3, X)), '정의되지 않는다'], [y(SU(3, X + '−1')), Y + ' = ' + FR(1, 3)], [y('2 × ' + SU(3, X)), Y + ' = 2']], tip: X + ' = 0 을 넣어 본다. ' + SU(2, 0) + ' = 1, ' + SU(P(1, 3), 0) + ' = 1' }],
      A3: [
        { t: '제2사분면의 각', j: ': ', g: ['100°', '120°', '135°', '150°', FR('2π', 3), FR('3π', 4), FR('5π', 6), '480°'], b: [['30°', '제1사분면의 각'], ['200°', '제3사분면의 각'], ['300°', '제4사분면의 각'], [FR('π', 3), '제1사분면의 각'], [FR('7π', 6), '제3사분면의 각'], [FR('5π', 3), '제4사분면의 각'], ['−30°', '제4사분면의 각'], ['−120°', '제3사분면의 각'], ['400°', '제1사분면의 각']], fs: 22, tip: '360° 를 더하거나 빼서 90° 보다 크고 180° 보다 작은 각이 되면 제2사분면의 각이다. ' + FR('2π', 3) + ' = 120°' },
        { t: '동경이 60° 의 동경과 일치하는 각', j: ': ', g: ['420°', '780°', '−300°', FR('π', 3), FR('7π', 3), '−660°'], b: [['−60°', '300° 의 동경과 일치한다'], ['400°', '40° 의 동경과 일치한다'], ['480°', '120° 의 동경과 일치한다'], [FR('2π', 3), '120° 와 같다'], [FR('π', 6), '30° 와 같다'], [FR('4π', 3), '240° 와 같다'], ['−120°', '240° 의 동경과 일치한다'], ['660°', '300° 의 동경과 일치한다']], fs: 22, tip: '60° 에 360° 를 몇 번 더하거나 뺀 각이다. ' + FR('π', 3) + ' = 60°' }],
      A4: [
        { t: '삼각형 ' + I('ABC') + ' 에서 항상 성립하는 식', s: RR + ' 는 외접원의 반지름의 길이', j: ' (✕) ', g: [FR(a, sA) + ' = 2' + RR, a + ' = 2' + RR + ' ' + sA, FR(b, sB) + ' = ' + FR(c, sC), sC + ' = ' + FR(c, '2' + RR), a2 + ' = ' + b2 + ' + ' + c2 + ' − 2' + b + c + ' cos ' + A, 'cos ' + A + ' = ' + FR(b2 + ' + ' + c2 + ' − ' + a2, '2' + b + c), a + ' : ' + b + ' = ' + sA + ' : ' + sB], b: [[FR(a, sA) + ' = ' + RR, '오른쪽은 2' + RR], [a + ' ' + sA + ' = 2' + RR, a + ' 를 ' + sA + ' 로 나눈 값이 2' + RR], [FR(a, sB) + ' = ' + FR(b, sA), a + ' 는 ' + sA + ' 와 짝이다'], [sC + ' = ' + FR(c, RR), '분모는 2' + RR], [a2 + ' = ' + b2 + ' + ' + c2 + ' + 2' + b + c + ' cos ' + A, '2' + b + c + ' cos ' + A + ' 를 뺀다'], [a2 + ' = ' + b2 + ' + ' + c2 + ' − 2' + b + c + ' sin ' + A, 'cos ' + A + ' 를 쓴다'], ['cos ' + A + ' = ' + FR(a2 + ' + ' + b2 + ' − ' + c2, '2' + a + b), '이 값은 cos ' + C]], tip: '사인법칙 ' + FR(a, sA) + ' = ' + FR(b, sB) + ' = ' + FR(c, sC) + ' = 2' + RR + ', 코사인법칙 ' + a2 + ' = ' + b2 + ' + ' + c2 + ' − 2' + b + c + ' cos ' + A },
        { t: '두 변의 길이와 그 끼인각의 크기가 주어진 것', s: '삼각형 ' + I('ABC'), j: ': ', g: [b + ' = 3, ' + c + ' = 5, ' + A + ' = 60°', a + ' = 4, ' + b + ' = 3, ' + C + ' = 60°', c + ' = 2, ' + a + ' = 6, ' + B + ' = 30°', b + ' = 7, ' + c + ' = 4, ' + A + ' = 120°', a + ' = 5, ' + b + ' = 2, ' + C + ' = 45°', c + ' = 3, ' + a + ' = 8, ' + B + ' = 60°'], b: [[a + ' = 3, ' + b + ' = 4, ' + A + ' = 30°', a + ', ' + b + ' 의 끼인각은 ' + C], [A + ' = 30°, ' + B + ' = 45°, ' + a + ' = 2', '변은 하나, 각이 둘이다'], [a + ' = 2, ' + b + ' = 3, ' + c + ' = 4', '세 변만 있다'], [b + ' = 5, ' + c + ' = 4, ' + B + ' = 60°', b + ', ' + c + ' 의 끼인각은 ' + A], [a + ' = 6, ' + c + ' = 5, ' + C + ' = 45°', a + ', ' + c + ' 의 끼인각은 ' + B], [B + ' = 60°, ' + C + ' = 45°, ' + b + ' = 2', '변은 하나, 각이 둘이다']], tip: '두 변 ' + b + ', ' + c + ' 의 끼인각은 ' + A + ' 다. 이때 코사인법칙으로 나머지 한 변의 길이를 구한다.' }],
      A5: [
        { t: '첫째항이 3 인 수열의 일반항', j: ' 의 첫째항은 ', g: ['3' + N, '2' + N + ' + 1', '3 × ' + SU(2, N1), N + ' + 2', '5' + N + ' − 2', '4' + N + ' − 1', SU(3, N)], b: [['2' + N + ' + 3', '5'], [N + ' + 3', '4'], ['3' + N + ' + 1', '4'], ['3 × ' + SU(2, N), '6'], [SU(3, N + '+1'), '9'], [SU(3, N1), '1'], ['5' + N + ' − 3', '2'], ['2' + N + ' − 1', '1']], tip: '일반항에 ' + N + ' = 1 을 넣은 값이 첫째항이다.' },
        { t: '공차가 음수인 등차수열의 일반항', j: ' 의 공차는 ', g: ['−2' + N + ' + 5', '7 − ' + N, '10 − 3' + N, '−' + N, '4 − 2' + N, '−5' + N + ' + 1', '−3' + N + ' + 20'], b: [['2' + N + ' − 7', '2'], [N + ' − 10', '1'], ['3' + N + ' − 20', '3'], ['5' + N, '5'], ['−4 + ' + N, '1'], ['−8 + 3' + N, '3'], ['−1 + 2' + N, '2']], tip: N + ' 에 곱한 수가 공차다. 7 − ' + N + ' 의 공차는 −1' }],
      A6: [
        { t: '더하는 항이 5개인 것', j: ' 에서 더하는 항은 ', g: [SG(1, 5, AK), SG(3, 7, AK), SG(2, 6, AK), SG(4, 8, AK), SG(6, 10, AK), SG(5, 9, AK)], b: [[SG(1, 4, AK), '4개'], [SG(2, 5, AK), '4개'], [SG(5, 10, AK), '6개'], [SG(3, 8, AK), '6개'], [SG(1, 6, AK), '6개'], [SG(4, 7, AK), '4개'], [SG(1, 10, AK), '10개']], tip: SG(3, 7, AK) + ' 에서 더하는 항은 3 부터 7 까지 7 − 3 + 1 = 5, 5개다.' },
        { t: '두 분수의 차로 바르게 나타낸 것', j: ' (✕) ', g: [FR(1, '1 × 2') + ' = 1 − ' + FR(1, 2), FR(1, '2 × 3') + ' = ' + FR(1, 2) + ' − ' + FR(1, 3), FR(1, '3 × 4') + ' = ' + FR(1, 3) + ' − ' + FR(1, 4), FR(1, '5 × 6') + ' = ' + FR(1, 5) + ' − ' + FR(1, 6), FR(2, '1 × 3') + ' = 1 − ' + FR(1, 3), FR(2, '3 × 5') + ' = ' + FR(1, 3) + ' − ' + FR(1, 5)], b: [[FR(1, '1 × 3') + ' = 1 − ' + FR(1, 3), '오른쪽은 ' + FR(2, 3)], [FR(1, '2 × 4') + ' = ' + FR(1, 2) + ' − ' + FR(1, 4), '오른쪽은 ' + FR(1, 4)], [FR(1, '2 × 3') + ' = ' + FR(1, 3) + ' − ' + FR(1, 2), '오른쪽은 음수'], [FR(1, '3 × 5') + ' = ' + FR(1, 3) + ' − ' + FR(1, 5), '오른쪽은 ' + FR(2, 15)], [FR(1, '4 × 5') + ' = ' + FR(1, 5) + ' − ' + FR(1, 4), '오른쪽은 음수'], [FR(1, '3 × 4') + ' = ' + FR(1, 3) + ' + ' + FR(1, 4), '오른쪽은 ' + FR(7, 12)]], tip: '분모의 두 수의 차가 1 이면 그대로 두 분수의 차가 된다. 차가 2 이면 분자도 2 라야 한다.' }],
      A7: [
        { t: SB(a, N + '+1') + ' = ' + AN + ' + 3 을 만족시키는 수열 {' + AN + '}', j: ': ', g: ['2, 5, 8, 11, ⋯', '1, 4, 7, 10, ⋯', '0, 3, 6, 9, ⋯', '−1, 2, 5, 8, ⋯', '5, 8, 11, 14, ⋯', '4, 7, 10, 13, ⋯'], b: [['3, 6, 12, 24, ⋯', '2 씩 곱한다'], ['1, 3, 9, 27, ⋯', '3 씩 곱한다'], ['10, 7, 4, 1, ⋯', '3 씩 줄어든다'], ['1, 3, 5, 7, ⋯', '2 씩 커진다'], ['3, 3, 3, 3, ⋯', '모두 같은 수다'], ['0, 4, 8, 12, ⋯', '4 씩 커진다'], ['2, 6, 18, 54, ⋯', '3 씩 곱한다']], tip: '다음 항이 앞의 항보다 언제나 3 만큼 크다.' },
        { t: '모든 자연수 ' + N + ' 에 대하여 성립하는 것', j: ': ', g: [SU(2, N) + ' &gt; ' + N, SU(3, N) + ' &gt; ' + N, SU(N, 2) + ' ≥ ' + N, SU(2, N) + ' ≥ 2', '2' + N + ' ≥ ' + N + ' + 1', '1 + 2 + ⋯ + ' + N + ' = ' + FR(N + '(' + N + ' + 1)', 2)], b: [[SU(N, 2) + ' &gt; ' + N, N + ' = 1 이면 1 = 1'], [SU(2, N) + ' &gt; 2' + N, N + ' = 1 이면 2 = 2'], [SU(N, 2) + ' ≥ 2' + N, N + ' = 1 이면 1 &lt; 2'], [SU(3, N) + ' &gt; 3' + N, N + ' = 1 이면 3 = 3'], [SU(2, N) + ' ≥ 3', N + ' = 1 이면 2 &lt; 3'], [SU(N, 2) + ' ≥ 4', N + ' = 1 이면 1 &lt; 4'], ['1 + 2 + ⋯ + ' + N + ' = ' + SU(N, 2), N + ' = 2 이면 3 과 4']], tip: N + ' = 1 부터 넣어 본다. 성립하지 않는 ' + N + ' 이 하나라도 있으면 안 된다.' }],
      C1: [
        { t: X + ' → ∞ 일 때 극한값이 0 인 함수', j: ': ', g: [FR(1, X), FR(1, X2), FR(3, X), FR(X, X2 + ' + 1'), FR(1, X + ' + 1'), FR(X + ' + 1', X2)], b: [[FR(X, X + ' + 1'), '극한값은 1'], [FR('2' + X + ' + 1', X), '극한값은 2'], [FR(X2, X + ' + 1'), '∞ 로 발산'], [FR(X2, X2 + ' + 1'), '극한값은 1'], [FR(X2 + ' + 1', X), '∞ 로 발산'], ['3 − ' + FR(1, X), '극한값은 3'], ['1 + ' + FR(1, X), '극한값은 1'], [FR('3' + X, X + ' − 1'), '극한값은 3']], tip: '분모의 차수가 분자의 차수보다 크면 극한값은 0 이다.' },
        { t: X + ' → 2 일 때 극한값이 4 인 함수', j: ' 의 극한값은 ', g: [X2, '2' + X, X + ' + 2', FR(X2 + ' − 4', X + ' − 2'), '3' + X + ' − 2', '6 − ' + X, FR(8, X)], b: [[FR(X2 + ' − 4', X + ' + 2'), '0'], [X2 + ' − 4', '0'], [X + ' + 4', '6'], ['4' + X, '8'], [FR(4, X), '2'], ['2' + X + ' + 4', '8'], [X3, '8'], [X2 + ' + 4', '8']], tip: FR(X2 + ' − 4', X + ' − 2') + ' 는 ' + X + ' ≠ 2 이므로 약분하면 ' + X + ' + 2 다.' }],
      C2: [
        { t: f + '(' + X + ') = ' + X2 + ' 이 최댓값과 최솟값을 모두 갖는 구간', j: ': ', g: ['[0, 1]', '[1, 3]', '[−1, 2]', '[2, 5]', '[−3, −1]', '[−2, 1]'], b: [['(0, 1)', '둘 다 없다'], ['(1, 3)', '둘 다 없다'], ['[0, 2)', '최댓값이 없다'], ['(1, 3]', '최솟값이 없다'], ['(−1, 2)', '최댓값이 없다'], ['(0, 1]', '최솟값이 없다'], ['[1, 3)', '최댓값이 없다'], ['(2, 5)', '둘 다 없다']], fs: 22, tip: '닫힌구간에서 연속인 함수는 그 구간에서 반드시 최댓값과 최솟값을 갖는다.' },
        { t: '방정식 ' + f + '(' + X + ') = 0 이 열린구간 (0, 1) 에서 반드시 실근을 갖는 것', s: f + '(' + X + ') 는 닫힌구간 [0, 1] 에서 연속', j: ': ', g: [f01('1', '−2'), f01('−3', '5'), f01('−1', '1'), f01('4', '−1'), f01('−2', '3'), f01('2', '−4')], b: [[f01('1', '2'), '부호가 같다'], [f01('−3', '−1'), '부호가 같다'], [f01('2', '2'), '부호가 같다'], [f01('3', '1'), '부호가 같다'], [f01('−2', '−5'), '부호가 같다'], [f01('4', '3'), '부호가 같다']], tip: f + '(0) 과 ' + f + '(1) 의 부호가 서로 다르면 사잇값의 정리에 의하여 (0, 1) 에 실근이 적어도 하나 있다.' }],
      C3: [
        { t: '값이 ' + F1 + ' 인 것', s: '함수 ' + f + '(' + X + ') 는 ' + X + ' = ' + a + ' 에서 미분가능', j: ' = ', g: [LM(h + '→0', FR(f + '(' + a + ' + ' + h + ') − ' + fA, h)), LM(X + '→' + a, FR(f + '(' + X + ') − ' + fA, X + ' − ' + a)), LM(h + '→0', FR(fA + ' − ' + f + '(' + a + ' − ' + h + ')', h)), LM(h + '→0', FR(f + '(' + a + ' + 2' + h + ') − ' + fA, '2' + h)), LM(h + '→0', FR(f + '(' + a + ' + 3' + h + ') − ' + fA, '3' + h)), LM(h + '→0', FR(f + '(' + a + ' − ' + h + ') − ' + fA, '−' + h))], b: [[LM(h + '→0', FR(f + '(' + a + ' + 2' + h + ') − ' + fA, h)), '2' + F1], [LM(h + '→0', FR(f + '(' + a + ' − ' + h + ') − ' + fA, h)), '−' + F1], [LM(h + '→0', FR(f + '(' + a + ' + ' + h + ') − ' + fA, '2' + h)), FR(1, 2) + F1], [LM(h + '→0', FR(f + '(' + a + ' + 3' + h + ') − ' + fA, h)), '3' + F1], [LM(X + '→' + a, FR(fA + ' − ' + f + '(' + X + ')', X + ' − ' + a)), '−' + F1], [LM(h + '→0', FR(f + '(' + a + ' + ' + h + ') − ' + f + '(' + a + ' − ' + h + ')', h)), '2' + F1]], tip: '괄호 안에서 달라진 만큼이 분모와 같아야 한다.' },
        { t: '도함수를 바르게 구한 것', j: ' (✕) ', g: [DD(X3, '3' + X2), DD('5' + X, '5'), DD('7', '0'), DD(X4, '4' + X3), DD('2' + X2, '4' + X), DD(X2 + ' + 3', '2' + X), DD(X2 + ' − ' + X, '2' + X + ' − 1')], b: [[DD(X3, '3' + X), '바르게 구하면 3' + X2], [DD('5', '5'), '바르게 구하면 0'], [DD(X2, X), '바르게 구하면 2' + X], [DD(X5, X4), '바르게 구하면 5' + X4], [DD('3' + X2, '3' + X), '바르게 구하면 6' + X], [DD('4' + X, '4' + X), '바르게 구하면 4'], [DD(X2 + ' + 1', '2' + X + ' + 1'), '바르게 구하면 2' + X]], tip: DD(SU(X, N), N + SU(X, N1)) + ' (' + N + ' 은 2 이상의 자연수), 상수의 도함수는 0' }],
      C4: [
        { t: '실수 전체의 집합에서 증가하는 함수', j: ' 의 도함수는 ', g: [X3, X3 + ' + ' + X, X3 + ' + 3' + X, '2' + X + ' + 1', X3 + ' + 1', X3 + ' + 2' + X + ' − 5'], b: [[X3 + ' − 3' + X, '3' + X2 + ' − 3'], [X2, '2' + X], ['−' + X3, '−3' + X2], [X3 + ' − ' + X, '3' + X2 + ' − 1'], [X4, '4' + X3], ['−2' + X + ' + 3', '−2'], [X2 + ' + 1', '2' + X]], tip: '도함수의 값이 음수가 되는 곳이 있으면 거기서 감소한다. ' + X3 + ' + ' + X + ' 의 도함수 3' + X2 + ' + 1 은 언제나 양수다.' },
        { t: '극값을 갖는 함수', j: ' 의 도함수는 ', g: [X2, X3 + ' − 3' + X, '−' + X2, X4, X2 + ' + 2' + X, X3 + ' − ' + X, X2 + ' + 1'], b: [[X3, '3' + X2], ['2' + X + ' + 1', '2'], [X3 + ' + ' + X, '3' + X2 + ' + 1'], ['−' + X3, '−3' + X2], [X3 + ' + 2' + X, '3' + X2 + ' + 2'], ['−' + X, '−1'], [X3 + ' + 1', '3' + X2]], tip: '도함수의 부호가 바뀌는 곳이 있어야 한다. ' + X3 + ' 의 도함수 3' + X2 + ' 은 0 이 되는 곳이 있어도 부호가 바뀌지 않는다.' }],
      C5: [
        { t: '값이 0 인 정적분', g: [IN('−1', '1', X), IN('−2', '2', X3), IN('3', '3', X2), IN('−3', '3', '2' + X), IN('1', '1', '(' + X + ' + 5)'), IN('−1', '1', X5)], b: [[IN('−1', '1', '3' + X2), '2'], [IN('0', '1', '2' + X), '1'], [IN('−1', '1', '4'), '8'], [IN('0', '2', '2' + X), '4'], [IN('−2', '2', '3' + X2), '16'], [IN('0', '1', '3' + X2), '1'], [IN('1', '2', '2' + X), '3']], tip: '위끝과 아래끝이 같으면 0 이다. ' + X + ', ' + X3 + ' 처럼 그래프가 원점에 대하여 대칭인 함수도 −' + a + ' 에서 ' + a + ' 까지 적분하면 0 이다.' },
        { t: '부정적분을 바르게 구한 것', s: CC + ' 는 적분상수', j: ' (✕) ', g: [IF('2' + X, X2), IF('3' + X2, X3), IF('5', '5' + X), IF(X2, FR(1, 3) + X3), IF('4' + X3, X4), IF(X, FR(1, 2) + X2)], b: [[IF('2' + X, '2'), '오른쪽을 미분하면 0'], [IF(X2, X3), '오른쪽을 미분하면 3' + X2], [IF(X, X2), '오른쪽을 미분하면 2' + X], [IF('5', '5'), '오른쪽을 미분하면 0'], [IF(X3, '3' + X2), '오른쪽을 미분하면 6' + X], [IF('3' + X2, '3' + X3), '오른쪽을 미분하면 9' + X2], [IF('2', X2), '오른쪽을 미분하면 2' + X]], tip: '오른쪽을 미분해서 왼쪽의 식이 나오면 바르게 구한 것이다.' }],
      C6: [
        { t: '값이 음수인 정적분', j: ': ', g: [IN('0', '1', '(−' + X + ')'), IN('0', '1', '(' + X + ' − 1)'), IN('−1', '0', X), IN('0', '2', '(−3)'), IN('−2', '0', X3), IN('0', '1', '(' + X2 + ' − ' + X + ')')], b: [[IN('0', '1', X), '그래프가 ' + X + '축 위쪽에 있다'], [IN('−1', '0', X2), '그래프가 ' + X + '축 위쪽에 있다'], [IN('0', '1', '(1 − ' + X + ')'), '그래프가 ' + X + '축 위쪽에 있다'], [IN('0', '2', '3'), '그래프가 ' + X + '축 위쪽에 있다'], [IN('−1', '0', '(−' + X + ')'), '그래프가 ' + X + '축 위쪽에 있다'], [IN('0', '1', '(' + X + ' − ' + X2 + ')'), '그래프가 ' + X + '축 위쪽에 있다']], tip: '적분하는 구간에서 그래프가 ' + X + '축 아래쪽에 있으면 정적분의 값은 음수다. 넓이는 절댓값을 붙여 적분한다.' },
        { t: '0 &lt; ' + T + ' &lt; 2 에서 운동 방향이 바뀌는 속도 ' + I('v') + '(' + T + ')', s: '수직선 위를 움직이는 점 P', j: ': ', g: [T + ' − 1', '1 − ' + T, '2' + T + ' − 2', '3 − 2' + T, '2' + T + ' − 1', T2 + ' − 1'], b: [[T + ' + 1', '언제나 양수'], [T2, '언제나 양수'], ['2' + T, '언제나 양수'], ['3', '언제나 양수'], [T + ' − 3', '언제나 음수'], ['4 − ' + T, '언제나 양수'], [T2 + ' + 1', '언제나 양수'], ['−2' + T, '언제나 음수']], fs: 22, tip: '속도의 부호가 바뀌는 시각에 운동 방향이 바뀐다.' }],
      P1: [
        { t: CB(5, 2) + ' 와 값이 같은 것', g: [CB(5, 3), CB(4, 2, 'H'), CB(3, 3, 'H'), FR('5 × 4', '2 × 1'), FR('5!', '2!3!'), CB(10, 1)], b: [[CB(5, 2, 'P'), '20'], [CB(5, 2, 'Π'), '25'], [CB(5, 2, 'H'), '15'], [CB(5, 1), '5'], [CB(5, 4), '5'], [CB(2, 5, 'Π'), '32'], [CB(4, 2), '6'], [FR('5!', '3!'), '20']], fs: 21, tip: CB(N, Rr, 'H') + ' = ' + CB(N + '+' + Rr + '−1', Rr) + ' 이므로 ' + CB(4, 2, 'H') + ' = ' + CB(5, 2) + ' = 10' },
        { t: '항상 성립하는 등식', s: '1 ≤ ' + Rr + ' ≤ ' + N, j: ' (✕) ', g: [CB(N, Rr) + ' = ' + CB(N, N + '−' + Rr), CB(N, Rr, 'H') + ' = ' + CB(N + '+' + Rr + '−1', Rr), CB(N, Rr, 'Π') + ' = ' + SU(N, Rr), CB(N, Rr, 'P') + ' = ' + CB(N, Rr) + ' × ' + Rr + '!', CB(N, 0) + ' = 1', CB(N, N, 'P') + ' = ' + N + '!'], b: [[CB(N, Rr) + ' = ' + CB(N, Rr, 'P') + ' × ' + Rr + '!', Rr + '! 로 나눈다'], [CB(N, Rr, 'H') + ' = ' + CB(N + '+' + Rr, Rr), N + ' + ' + Rr + ' − 1 에서 고른다'], [CB(N, Rr, 'Π') + ' = ' + SU(Rr, N), '바르게 쓰면 ' + SU(N, Rr)], [CB(N, 1) + ' = 1', '바르게 쓰면 ' + N], [CB(N, 0, 'P') + ' = 0', '바르게 쓰면 1'], [CB(N, N) + ' = ' + N, '바르게 쓰면 1']], tip: CB(N, Rr, 'Π') + ' = ' + SU(N, Rr) + ', ' + CB(N, Rr, 'H') + ' = ' + CB(N + '+' + Rr + '−1', Rr) }],
      P2: [
        { t: SU('(' + a + ' + ' + b + ')', 5) + ' 의 전개식에 나오는 항', j: ': ', g: [SU(a, 5), '5' + SU(a, 4) + b, '10' + SU(a, 3) + b2, '10' + a2 + SU(b, 3), '5' + a + SU(b, 4), SU(b, 5)], b: [[SU(a, 4) + b, '계수는 5'], ['5' + SU(a, 3) + b2, '계수는 10'], ['20' + a2 + SU(b, 3), '계수는 10'], ['6' + a2 + b2, '차수의 합이 4'], ['10' + SU(a, 4) + b, '계수는 5'], ['10' + SU(a, 3) + b, '차수의 합이 4'], ['4' + a + SU(b, 4), '계수는 5']], fs: 21, tip: '차수의 합은 언제나 5 이고, 계수는 차례로 1, 5, 10, 10, 5, 1 이다.' },
        { t: '파스칼의 삼각형에서 성립하는 식', j: ': 왼쪽은 ', g: [CB(3, 1) + ' + ' + CB(3, 2) + ' = ' + CB(4, 2), CB(4, 2) + ' + ' + CB(4, 3) + ' = ' + CB(5, 3), CB(5, 0) + ' + ' + CB(5, 1) + ' = ' + CB(6, 1), CB(4, 1) + ' = ' + CB(4, 3), CB(2, 0) + ' + ' + CB(2, 1) + ' = ' + CB(3, 1), CB(6, 2) + ' = ' + CB(6, 4)], b: [[CB(3, 1) + ' + ' + CB(3, 2) + ' = ' + CB(3, 3), '6, 오른쪽은 1'], [CB(4, 1) + ' + ' + CB(4, 2) + ' = ' + CB(5, 1), '10, 오른쪽은 5'], [CB(4, 1) + ' = ' + CB(4, 2), '4, 오른쪽은 6'], [CB(5, 1) + ' + ' + CB(5, 2) + ' = ' + CB(6, 1), '15, 오른쪽은 6'], [CB(6, 1) + ' = ' + CB(6, 2), '6, 오른쪽은 15'], [CB(3, 0) + ' + ' + CB(3, 1) + ' = ' + CB(4, 0), '4, 오른쪽은 1']], tip: '이웃한 두 수의 합이 그 아래의 수다. ' + CB(N1, Rr + '−1') + ' + ' + CB(N1, Rr) + ' = ' + CB(N, Rr) }],
      P3: [
        { t: '어떤 사건의 확률이 될 수 있는 수', j: ': ', g: ['0', '1', FR(1, 2), '0.7', FR(3, 5), '0.05', FR(2, 3)], b: [['−0.1', '0 보다 작다'], ['1.2', '1 보다 크다'], [FR(3, 2), '1 보다 크다'], ['−' + FR(1, 3), '0 보다 작다'], [FR(5, 4), '1 보다 크다'], ['2', '1 보다 크다'], ['1.01', '1 보다 크다']], fs: 23, tip: '어떤 사건 A 에 대해서도 0 ≤ P(A) ≤ 1 이다.' },
        { t: '사건 {2, 4, 6} 과 서로 배반인 사건', s: '한 개의 주사위를 한 번 던질 때', j: ' 에도 ', g: ['{1}', '{3}', '{1, 3}', '{5}', '{1, 5}', '{3, 5}', '{1, 3, 5}'], b: [['{2, 3}', '2 가 있다'], ['{1, 2}', '2 가 있다'], ['{4}', '4 가 있다'], ['{3, 6}', '6 이 있다'], ['{5, 6}', '6 이 있다'], ['{1, 4}', '4 가 있다'], ['{2, 5}', '2 가 있다']], fs: 22, tip: '두 사건에 함께 들어 있는 원소가 없으면 서로 배반이다.' }],
      P4: [
        { t: '두 사건 A, B 가 서로 독립인 것', s: 'P(A), P(B), P(A ∩ B) 의 값이 차례로', j: ': P(A)P(B) = ', g: [L3(FR(1, 2), FR(1, 3), FR(1, 6)), L3(FR(1, 2), FR(1, 2), FR(1, 4)), L3(FR(1, 3), FR(1, 4), FR(1, 12)), L3(FR(1, 2), FR(1, 5), FR(1, 10)), L3(FR(1, 4), FR(1, 2), FR(1, 8)), L3(FR(1, 3), FR(1, 3), FR(1, 9))], b: [[L3(FR(1, 2), FR(1, 3), FR(1, 4)), FR(1, 6)], [L3(FR(1, 2), FR(1, 2), FR(1, 3)), FR(1, 4)], [L3(FR(1, 3), FR(1, 4), FR(1, 6)), FR(1, 12)], [L3(FR(1, 2), FR(1, 4), FR(1, 4)), FR(1, 8)], [L3(FR(1, 3), FR(1, 3), FR(1, 6)), FR(1, 9)], [L3(FR(1, 2), FR(1, 5), FR(1, 8)), FR(1, 10)]], fs: 20, tip: 'P(A ∩ B) = P(A)P(B) 이면 서로 독립이다.' },
        { t: 'P(B|A) = ' + FR(1, 2) + ' 인 것', s: 'P(A), P(A ∩ B) 의 값이 차례로', j: ': P(B|A) = ', g: [FR(1, 2) + ', ' + FR(1, 4), FR(1, 3) + ', ' + FR(1, 6), FR(2, 5) + ', ' + FR(1, 5), '0.6, 0.3', '0.4, 0.2', '0.8, 0.4'], b: [[FR(1, 2) + ', ' + FR(1, 6), FR(1, 3)], [FR(1, 3) + ', ' + FR(1, 9), FR(1, 3)], ['0.6, 0.2', FR(1, 3)], ['0.5, 0.1', FR(1, 5)], ['0.8, 0.2', FR(1, 4)], ['0.4, 0.1', FR(1, 4)], [FR(1, 2) + ', ' + FR(1, 8), FR(1, 4)]], fs: 21, tip: 'P(A ∩ B) 가 P(A) 의 절반이면 된다. P(B|A) = ' + FR('P(A ∩ B)', 'P(A)') }],
      P5: [
        { t: '확률분포가 될 수 있는 것', s: '확률변수 X 가 1, 2, 3 의 값을 가질 확률이 차례로', j: ': ', g: [L3(FR(1, 2), FR(1, 4), FR(1, 4)), L3(FR(1, 3), FR(1, 3), FR(1, 3)), '0.2, 0.3, 0.5', L3(FR(1, 5), FR(2, 5), FR(2, 5)), '0.1, 0.1, 0.8', '0.4, 0.4, 0.2'], b: [[L3(FR(1, 2), FR(1, 2), FR(1, 2)), '합이 ' + FR(3, 2)], ['0.2, 0.2, 0.2', '합이 0.6'], [L3(FR(1, 4), FR(1, 4), FR(1, 4)), '합이 ' + FR(3, 4)], ['0.5, 0.6, −0.1', '음수가 있다'], ['0.3, 0.3, 0.3', '합이 0.9'], [L3(FR(1, 5), FR(1, 5), FR(2, 5)), '합이 ' + FR(4, 5)], ['0.5, 0.5, 0.1', '합이 1.1']], fs: 20, tip: '확률은 모두 0 이상이고, 다 더하면 1 이다.' },
        { t: PZ('0 ≤ Z ≤ 1') + ' 과 값이 같은 것', s: '확률변수 Z 는 표준정규분포를 따른다', j: ': ', g: [PZ('−1 ≤ Z ≤ 0'), PZ('Z ≤ 1') + ' − 0.5', '0.5 − ' + PZ('Z ≥ 1'), FR(1, 2) + PZ('−1 ≤ Z ≤ 1'), '0.5 − ' + PZ('Z ≤ −1'), PZ('Z ≥ −1') + ' − 0.5'], b: [[PZ('−1 ≤ Z ≤ 1'), '2배다'], [PZ('Z ≥ 1'), '1 의 오른쪽 넓이'], [PZ('Z ≤ 1'), '0.5 만큼 더 크다'], [PZ('1 ≤ Z ≤ 2'), '더 작다'], [PZ('0 ≤ Z ≤ 2'), '더 크다'], [PZ('Z ≤ −1'), '−1 의 왼쪽 넓이']], tip: '정규분포곡선은 평균에 대하여 대칭이고, 한쪽의 넓이는 0.5 다.' }],
      P6: [
        { t: '표본평균의 표준편차가 1 인 것', s: '모표준편차 σ, 표본의 크기 ' + N, j: ': ', g: [sn(2, 4), sn(3, 9), sn(4, 16), sn(5, 25), sn(6, 36), sn(10, 100)], b: [[sn(4, 4), '표준편차는 2'], [sn(6, 9), '표준편차는 2'], [sn(10, 25), '표준편차는 2'], [sn(9, 9), '표준편차는 3'], [sn(8, 16), '표준편차는 2'], [sn(2, 16), '표준편차는 ' + FR(1, 2)], [sn(3, 36), '표준편차는 ' + FR(1, 2)]], tip: '표본평균의 표준편차는 σ 를 √<span class="rt">' + N + '</span> 으로 나눈 값이다.' },
        { t: '모평균의 신뢰구간의 길이가 짧아지는 것', s: N + ' 은 표본의 크기, 나머지는 그대로', j: ': ', g: [N + ' 을 2배로', N + ' 을 4배로', N + ' 을 100 에서 400 으로', '신뢰도 99% 를 95% 로', N + ' 을 늘린다', '신뢰도를 낮춘다'], b: [[N + ' 을 반으로', '길어진다'], [N + ' 을 400 에서 100 으로', '길어진다'], ['신뢰도 95% 를 99% 로', '길어진다'], ['신뢰도를 높인다', '길어진다'], [N + ' 을 줄인다', '길어진다'], ['표본평균이 커진다', '길이는 그대로다']], fs: 17, tip: N + ' 이 커지거나 신뢰도가 낮아지면 신뢰구간의 길이가 짧아진다.' }]
    };
  })();
  /* 백지가 미사일을 접기 전에 하는 말 */
  var WHIS = ['피하는 건 잘하잖아. 계속 피하기만 해.', '맞는 걸 골라도, 다음 걸 또 골라야 해.', '한 번만 맞으면 그만두고 싶어질걸.', '여기까지 왔으면 할 만큼 했어. 이제 덮어.'];
  window.MISSILE = { make: make, note: NOTE, pats: Object.keys(PAT), mix: MIX, sets: SETS, w: WHIS };
})();
