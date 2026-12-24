// LIMIT 웹판 · 받아치기
// 괴물의 차례에 식이 위에서 몰려온다. 책상에 닿기 전에 받아친다.
//   치기  : 값을 자판으로 치고 「치기」. 답이 같은 식은 함께 터진다.
//   가르기: 두 식 사이에 들어갈 부등호(<, >)나 등호(가로줄)를 화면에 긋는다.
//   긋기  : 식의 그래프가 오르내리는 모양을 왼쪽에서 오른쪽으로 긋는다(증감표가 곧 손동작).
//   가리기: 적힌 말이 늘 맞으면 ○, 그렇지 않으면 ✕ 를 카드에서 누른다. 한 번 누르면 바로 판정한다.
// 이 파일은 화면과 손동작만 맡는다. 어떤 식이 나오는지, 맞히고 놓쳤을 때 무슨 일이 생기는지는 game.js 가 정한다.
(function () {
  'use strict';

  // ════════ 손동작 알아보기 ════════
  // 점들 [[x, y], …] (화면 좌표, y는 아래로 +) → { t:'g', pat:'UDU' } | { t:'c', rel:'<' } | { t:'f' } | null
  function runs(v, T) {
    var out = [], ext = v[0], base = v[0], dir = 0;
    for (var i = 1; i < v.length; i++) {
      if (dir === 0) { if (Math.abs(v[i] - base) >= T) { dir = v[i] > base ? 1 : -1; out.push(dir); ext = v[i]; } }
      else if (dir === 1) { if (v[i] > ext) ext = v[i]; else if (ext - v[i] >= T) { dir = -1; out.push(-1); ext = v[i]; } }
      else { if (v[i] < ext) ext = v[i]; else if (v[i] - ext >= T) { dir = 1; out.push(1); ext = v[i]; } }
    }
    return out;
  }
  function smooth(p) {
    if (p.length < 5) return p;
    var o = [p[0]];
    for (var i = 1; i < p.length - 1; i++) o.push([(p[i - 1][0] + 2 * p[i][0] + p[i + 1][0]) / 4, (p[i - 1][1] + 2 * p[i][1] + p[i + 1][1]) / 4]);
    o.push(p[p.length - 1]); return o;
  }
  function classify(raw) {
    if (!raw || raw.length < 3) return null;
    var p = smooth(raw), n = p.length, i;
    var x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9, tvx = 0, tvy = 0;
    for (i = 0; i < n; i++) { x0 = Math.min(x0, p[i][0]); x1 = Math.max(x1, p[i][0]); y0 = Math.min(y0, p[i][1]); y1 = Math.max(y1, p[i][1]); if (i) { tvx += Math.abs(p[i][0] - p[i - 1][0]); tvy += Math.abs(p[i][1] - p[i - 1][1]); } }
    var w = x1 - x0, h = y1 - y0;
    if (w < 26 && h < 26) return null;                                   // 누르기만 한 것
    var xs = p.map(function (q) { return q[0]; }), ys = p.map(function (q) { return -q[1]; });   // 수학 좌표: 위가 +
    var netx = Math.abs(p[n - 1][0] - p[0][0]), nety = Math.abs(p[n - 1][1] - p[0][1]);
    var mx = tvx > 1 ? netx / tvx : 0, my = tvy > 1 ? nety / tvy : 0;
    var xr = runs(xs, Math.max(14, 0.28 * w)), yr = runs(ys, Math.max(14, 0.28 * h));
    // 가로로 그은 평평한 줄: 등호(같다)
    if (h < Math.max(20, 0.16 * w) && mx > 0.8 && runs(ys, Math.max(10, 0.3 * h)).length <= 1) return { t: 'f' };
    // 세로로 나아가며 가로로 한 번 꺾임: 부등호
    if (my > mx + 0.15 && xr.length === 2 && yr.length <= 1 && w >= 22) return { t: 'c', rel: xr[0] < 0 ? '<' : '>' };
    // 가로로 나아가는 줄(또는 곧은 세로줄): 오르내림
    if (mx >= 0.6 || (xr.length <= 1 && yr.length === 1)) {
      if (!yr.length) return null;
      if (p[n - 1][0] < p[0][0] && netx > 0.5 * w && w > 20) yr = yr.slice().reverse().map(function (d) { return -d; });   // 오른쪽에서 왼쪽으로 그었으면 뒤집어 읽는다
      return { t: 'g', pat: yr.map(function (d) { return d > 0 ? 'U' : 'D'; }).join('') };
    }
    return null;
  }
  // 오르내림 글자열 → 화살표
  function arrows(pat) { return String(pat).split('').map(function (c) { return c === 'U' ? '↗' : c === 'D' ? '↘' : '→'; }).join(''); }
  // 본보기 길(상자 w×h 안): 오르내림은 매끄러운 굽이, 부등호는 꺾은선
  function demoPath(what, w, h) {
    var pts = [], i, k;
    if (what === '<' || what === '>') { pts = what === '<' ? [[w * .72, h * .12], [w * .28, h * .5], [w * .72, h * .88]] : [[w * .28, h * .12], [w * .72, h * .5], [w * .28, h * .88]]; }
    else if (what === '=') { pts = [[w * .15, h * .5], [w * .85, h * .5]]; }
    else {
      var ys = [0], y = 0; for (i = 0; i < what.length; i++) { y += what.charAt(i) === 'U' ? 1 : -1; ys.push(y); }
      var lo = Math.min.apply(null, ys), hi = Math.max.apply(null, ys), n = what.length, N = 14 * n;
      for (k = 0; k <= N; k++) { var s = Math.min(n - 1e-9, k / N * n), j = Math.floor(s), f = s - j, yy = ys[j] + (ys[j + 1] - ys[j]) * (1 - Math.cos(Math.PI * f)) / 2; pts.push([w * (.1 + .8 * k / N), h * (.88 - .76 * (yy - lo) / ((hi - lo) || 1))]); }
    }
    return pts;
  }
  function pathD(pts) { return pts.map(function (p, i) { return (i ? 'L' : 'M') + Math.round(p[0] * 10) / 10 + ' ' + Math.round(p[1] * 10) / 10; }).join(' '); }
  function svgPath(what, w, h, cls) { return '<svg class="' + cls + '" viewBox="0 0 ' + w + ' ' + h + '" width="' + w + '" height="' + h + '" aria-hidden="true"><path d="' + pathD(demoPath(what, w, h)) + '" pathLength="100"/></svg>'; }

  // ════════ 카드 너비 맞추기 ════════
  // 카드는 화면의 64%(236px)까지다. 식이 그보다 넓으면: 글이 섞인 식은 낱말 사이에서 줄을 바꾸고, 그래도 넘치면 글자를 줄이고, 그래도 넘치면 카드를 넓힌다.
  function natural(q) {          // 지금 상태에서 필요한 너비
    if (q.classList.contains('cmp')) { var s = 0, n = q.children.length, i; for (i = 0; i < n; i++) s += q.children[i].getBoundingClientRect().width; return s + 7 * (n - 1); }
    return q.scrollWidth;
  }
  function fitLine(q, min) {     // 넘치면 글자를 줄인다. 다 들어가면 true
    var av = q.clientWidth; if (!av) return true;
    var w = natural(q); if (w <= av + .5) return true;
    var fs = parseFloat(getComputedStyle(q).fontSize), k = Math.max(min, av / w * .98);
    q.style.fontSize = (fs * k).toFixed(2) + 'px';
    return natural(q) <= q.clientWidth + .5;
  }
  function fitCard(el) {
    var q = el.querySelector('.enq'), c = el.querySelector('.enc'), g = el.querySelector('.eng1'), ok = true;
    el.classList.remove('wide'); if (q) { q.style.fontSize = ''; q.classList.remove('wrp'); } if (c) c.style.fontSize = '';
    if (q && !q.classList.contains('cmp') && natural(q) > q.clientWidth + .5 && /[가-힣]/.test(q.textContent)) q.classList.add('wrp');
    if (q) ok = fitLine(q, .76) && ok;
    if (c) ok = fitLine(c, .8) && ok;
    if (!ok) { el.classList.add('wide'); if (q) { q.style.fontSize = ''; ok = fitLine(q, .68); } if (c) { c.style.fontSize = ''; fitLine(c, .72); } }
    if (g) { g.style.fontSize = ''; fitLine(g, .7); }
  }
  // 닿은 식 목록처럼 줄바꿈이 되는 자리: 넘치는 줄만 글자를 줄인다
  function fitRoot(root) { if (!root) return; root.querySelectorAll('.wvmiss .enq, .wvmiss .enc, .wvmiss .w').forEach(function (q) { q.style.fontSize = ''; fitLine(q, .62); }); }

  // ════════ 받아치기 한 판 ════════
  function make(env) {
    var $ = env.$, esc = env.esc, MX = env.MX, MG = env.MG, SND = env.SND, buzz = env.buzz || function () { };

    var OXI = ['<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M6 6L18 18M18 6L6 18" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round"/></svg>', '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" stroke-width="3.2"/></svg>'];
    function cardHtml(c, solved) {
      var cond = c.c ? '<div class="enc">' + MX.html(c.c) + '</div>' : '';
      // 가리기(○✕): 글이 늘 맞으면 ○, 그렇지 않으면 ✕ 를 카드에서 누른다
      if (c.k === 'o') return cond + '<div class="enq">' + MX.html(c.q) + '</div>' + (solved ? '<div class="ens oxr ' + (c.ok ? 'o' : 'x') + '">' + OXI[c.ok ? 1 : 0] + '<span>' + (c.ok ? '맞는 말' : '틀린 말') + '</span></div>' : '<div class="eno"><button class="ob o" data-ox="1" aria-label="맞다">' + OXI[1] + '</button><button class="ob x" data-ox="0" aria-label="틀리다">' + OXI[0] + '</button></div>');
      if (c.k === 'v') return cond + '<div class="enq">' + MX.html(c.q) + (c.nq ? '' : '<span class="eq"> = ' + (solved ? '<b>' + MX.ans(c.a) + '</b>' : '?') + '</span>') + (c.nq && solved ? '<span class="eq"> → <b>' + MX.ans(c.a) + '</b></span>' : '') + '</div>';
      if (c.k === 'c') return cond + '<div class="enq cmp"><span>' + MX.html(c.l) + '</span><span class="bx' + (solved ? ' on' : '') + '">' + (solved ? (c.rel === '<' ? '&lt;' : c.rel === '>' ? '&gt;' : '=') : '') + '</span><span>' + MX.html(c.r) + '</span></div>';
      return cond + '<div class="enq">' + MX.html(c.q) + '</div><div class="ens">' + (solved ? svgPath(c.pat, 64, 26, 'eng on') + '<span>' + arrows(c.pat) + '</span>' : '<span>〰 모양을 그어라</span>') + '</div>';
    }

    function wave(o) {
      var box = o.box, dead = false, raf = 0, last = 0, t = 0, holdUntil = 0, ended = false;
      var ens = [], spawned = 0, kills = 0, lands = 0, combo = 0, best = 0, helped = 0, missed = [], multi = 0, frSum = 0, close = 0;
      var nextSpawn = o.first == null ? 700 : o.first, lockUntil = 0, slowUntil = 0, sayUntil = 0, saidAt = -9999, frozen = null;
      var N = o.n, T = o.fall, GAP = o.gap, lanes = [0.2, 0.5, 0.8], lastLane = -1, DESK = 40;   // 화면 맨 아래 40px 는 책상: 식이 여기 닿으면 진다
      var gauge = o.gauge || 0, need = o.need || 6, markLeft = 0, freezeUntil = 0, dblLeft = 0, shield = false, graceUntil = 0, pending = null, fever = false;
      var fld, W = 0, H = 0, cv, cx, dpr = 1, strokePts = null, strokeId = null, trail = [], parts = [], flashes = [], eid = 0;
      var keys = [['7'], ['8'], ['9'], ['⌫'], ['4'], ['5'], ['6'], ['−'], ['1'], ['2'], ['3'], ['F', '분수'], ['0'], ['.']];
      box.innerHTML =
        '<div class="field wvf" id="wvf" style="background-image:url(' + o.bg + ')">' +
        '<div class="mname"><span class="small">' + esc(o.sub || '') + '</span><b>' + esc(o.name || '') + '</b>' + (o.hp != null ? '<div class="hp"><i id="bhp" style="width:' + o.hp + '%"></i></div>' : '') + '</div>' +
        '<button class="bflee" id="bflee">' + esc(o.flee || '물러나기') + '</button>' +
        (o.mon ? '<div class="mon wvmon" id="mon" style="background-image:url(' + o.mon + ')"></div>' : '') +
        '<div class="wvwh" id="wvwh"></div><div class="wvl" id="wvl"></div><canvas class="wvc" id="wvc"></canvas>' +
        '<div class="wvdesk"></div><div class="wvsay" id="wvsay"></div><div class="wvcombo" id="wvcombo"></div><div class="wvscore" id="wvscore"></div><div class="wvban" id="wvban"></div><div class="wvtip" id="wvtip"></div>' +
        '</div>' +
        '<div class="wvbar"><button class="wvpt" id="wvpt" aria-label="도움">' + '<span>' + (o.partner ? '<i id="wvpi" style="' + o.partner.css('n') + '"></i>' : '<i class="none"></i>') + '</span><b id="wvpg"></b></button><div class="ans wvans" id="wvans"></div><div class="wvh" id="wvh"></div></div>' +
        '<div class="pad wvpad" id="wvpad">' + keys.map(function (k) { return '<button data-k="' + k[0] + '"' + (k[1] ? ' class="wd"' : '') + '>' + (k[1] || k[0]) + '</button>'; }).join('') + '<button class="sub" data-k="OK">치기</button></div>';
      fld = $('#wvf', box); cv = $('#wvc', box); cx = cv.getContext('2d');
      var layer = $('#wvl', box), ansEl = $('#wvans', box), field = MX.field(ansEl);
      function size() { var r = fld.getBoundingClientRect(); W = r.width; H = r.height; dpr = Math.min(2, window.devicePixelRatio || 1); cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); cx.setTransform(dpr, 0, 0, dpr, 0, 0); }
      size();
      if (o.onFlee) $('#bflee', box).onclick = o.onFlee;
      function hearts(n, max) { var h = ''; for (var i = 0; i < max; i++) h += n >= i + 1 ? '<span>♥</span>' : n >= i + .5 ? '<span class="hf">♥</span>' : '<span class="no">♥</span>'; $('#wvh', box).innerHTML = h; }
      if (o.hearts) hearts(o.hearts[0], o.hearts[1]);
      var fullSaid = false;
      function setGauge() { var g = $('#wvpg', box), b = $('#wvpt', box); if (!g) return; var full = !!o.assist && gauge >= need; b.classList.toggle('full', full); b.style.setProperty('--g', Math.min(1, gauge / need)); g.textContent = full ? '도움!' : ''; b.disabled = !o.assist; if (!full) fullSaid = false; else if (!fullSaid) { fullSaid = true; if (o.onFull) setTimeout(function () { if (!dead && !ended) o.onFull(); }, 0); } }
      setGauge();

      // ── 말풍선 ──
      function say(ev, force) {
        if (!o.bark) return; if (!force && t - saidAt < 4200) return;
        var b = o.bark(ev); if (!b) return; saidAt = t; sayUntil = t + 2600;
        var el = $('#wvsay', box); el.textContent = b.t; el.classList.add('on');
        var pi = $('#wvpi', box); if (pi && o.partner) pi.style.cssText = o.partner.css(b.e || 'n');
      }
      function whisper(txt, ms, note) { var w = $('#wvwh', box); if (!w) return; w.innerHTML = esc(txt || '') + (note ? '<small>' + esc(note) + '</small>' : ''); w.classList.toggle('on', !!(txt || note)); fld.classList.toggle('say', !!txt); clearTimeout(whisper.tm); if (txt || note) whisper.tm = setTimeout(function () { w.classList.remove('on'); fld.classList.remove('say'); }, ms || 3400); }
      function banner(txt, cls) { var b = $('#wvban', box); b.textContent = txt; b.className = 'wvban on ' + (cls || ''); clearTimeout(banner.tm); banner.tm = setTimeout(function () { b.className = 'wvban'; }, 900); }
      function tip(html) { var e = $('#wvtip', box); if (!html) { e.className = 'wvtip'; e.innerHTML = ''; return; } e.innerHTML = html; e.className = 'wvtip on'; }

      // ── 식 내보내기 ──
      function clash(x, w, h, me) { return ens.some(function (e) { return e !== me && !e.dead && e.y < 58 + h + 12 && x < e.x + e.w + 8 && e.x < x + w + 8; }); }
      function spawn() {
        var it = pending || o.next(spawned); pending = null; if (!it) { N = spawned; return false; }
        var c = it.card, el = document.createElement('div');
        el.className = 'en ek-' + c.k + (it.elite ? ' rv' : '') + (o.mod === 'swarm' ? ' sm' : '') + (o.mod === 'clock' ? ' big' : '');
        el.innerHTML = (it.elite ? '<div class="enr">덮어 둔 문제</div>' : '') + '<div class="enb">' + cardHtml(c) + '</div>';
        layer.appendChild(el); fitCard(el);
        var w = el.offsetWidth, h = el.offsetHeight, lane = -1, xs = function (ln) { return Math.max(6, Math.min(W - w - 6, W * lanes[ln] - w / 2)); };
        if (o.mod === 'clock' || it.tut) lane = 1;
        else { var cand = [0, 1, 2].sort(function () { return Math.random() - .5; }).sort(function (p, q) { return (p === lastLane) - (q === lastLane); }); for (var ci = 0; ci < 3 && lane < 0; ci++) if (!clash(xs(cand[ci]), w, h)) lane = cand[ci]; }
        if (lane < 0 || (lane === 1 && clash(xs(1), w, h))) { el.remove(); pending = it; return false; }     // 자리가 없으면 조금 뒤에 다시
        lastLane = lane;
        var e = { el: el, card: c, w: w, h: h, x: xs(lane), y: 58, lane: lane, born: t, elite: !!it.elite, tut: it.tut || null, tip: it.tip || '', ghostAt: it.ghostAt == null ? 9 : it.ghostAt, hint: it.hint || '', ghosted: false, dead: false, fr: 0, lw: c.lv >= 3 ? 1.3 : c.lv === 2 ? 1.15 : 1, tx: null, hopAt: t + 1500 + Math.random() * 900, enb: el.querySelector('.enb'), id: ++eid };
        el.dataset.e = e.id;
        if (c.k === 'o') el.querySelectorAll('.ob').forEach(function (b) { b.onclick = function (ev) { ev.stopPropagation(); oxTap(e, b.dataset.ox === '1'); }; });
        if (o.mod === 'fade') e.enb.style.opacity = .4;
        e.tx = e.x; ens.push(e); spawned++; place(e);
        var m = $('#mon', box); if (m) { m.classList.remove('spit'); void m.offsetWidth; m.classList.add('spit'); }
        if (it.elite) { SND.sfx('elite'); banner('덮어 둔 문제', 'red'); }
        if (markLeft > 0) { markLeft--; ghost(e); }
        return true;
      }
      function place(e) { e.el.style.transform = 'translate3d(' + Math.round(e.x) + 'px,' + Math.round(e.y) + 'px,0)'; }
      function live() { return ens.filter(function (e) { return !e.dead; }); }
      function open() {           // 지금 받아칠 수 있는 식
        var l = live(); if (o.mod !== 'order' || l.length < 2) return l;
        var low = l[0]; l.forEach(function (e) { if (e.y > low.y) low = e; }); return [low];
      }
      function ghost(e) {         // 도움: 답의 모양(또는 실마리)을 식 아래에 보여 준다
        if (e.ghosted || e.dead) return; e.ghosted = true;
        var c = e.card, g = document.createElement('div'); g.className = 'eng1';
        if (c.k === 'o' && !e.hint) { var hb = e.el.querySelector('.ob.' + (c.ok ? 'o' : 'x')); if (hb) hb.classList.add('hint'); else e.ghosted = false; return; }   // 가리기: 눌러야 할 쪽이 깜박인다
        if (e.hint) g.innerHTML = MX.html(e.hint);
        else if (c.k === 's') g.innerHTML = '<span class="gfx">' + svgPath(c.pat, 64, 26, 'eng on') + '<span>' + arrows(c.pat) + '</span></span>';
        else if (c.k === 'c') g.innerHTML = '<span class="gsg">' + (c.rel === '<' ? '&lt;' : c.rel === '>' ? '&gt;' : '=') + '</span>';
        else g.innerHTML = c.h ? MX.html(c.h) : '';
        if (!g.innerHTML) { e.ghosted = false; return; }
        e.el.querySelector('.enb').appendChild(g); fitLine(g, .7); e.h = e.el.offsetHeight; e.w = e.el.offsetWidth;
      }

      // ── 받아침 ──
      function burst(x, y, n, col) { for (var i = 0; i < n; i++) { var a = Math.random() * 6.283, s = 40 + Math.random() * 190; parts.push({ x: x, y: y, vx: Math.cos(a) * s, vy: Math.sin(a) * s - 60, life: 380 + Math.random() * 320, t: 0, c: col, z: 2 + Math.random() * 3 }); } }
      function killAll(list, how) {
        var n = 0;
        list.forEach(function (e) {
          if (e.dead) return; e.dead = true; n++; kills++; combo++; best = Math.max(best, combo); frSum += e.fr; if (e.fr >= .7) close++;
          var clean = !e.ghosted && !e.tut; if (!clean) helped++;
          e.enb.style.opacity = ''; e.el.classList.add(how === 'g' ? 'cut' : 'pop'); var el = e.el; setTimeout(function () { el.remove(); }, 380);
          burst(e.x + e.w / 2, e.y + e.h / 2, 14, e.card.k === 'v' ? '#f2d45c' : e.card.k === 'c' ? '#7fd3f5' : e.card.k === 'o' ? '#6fe3a5' : '#ff9ec7');
          var dbl = dblLeft > 0; if (dbl) dblLeft--;
          var pts = 10 * (1 + Math.min(combo, 10) * .1) * (e.elite ? 2 : 1) * (dbl ? 2 : 1), d = document.createElement('div'); d.className = 'wvpt1'; d.textContent = '+' + Math.round(pts) + (dbl ? ' ×2' : ''); d.style.left = (e.x + e.w / 2) + 'px'; d.style.top = (e.y + 4) + 'px'; fld.appendChild(d); setTimeout(function () { d.remove(); }, 700);
          if (frozen === e) { frozen = null; tip(''); }
          if (o.onKill) o.onKill(e.card, { clean: clean, elite: e.elite, combo: combo, pts: Math.round(pts), tut: e.tut, dbl: dbl });
          if (o.assist) gauge = Math.min(need, gauge + 1);
        });
        if (!n) return;
        // 콤보가 오를수록 한 음씩 올라간다(도 레 미 솔 라 도 …). 그어서 받아치면 다른 음색.
        var SC = [0, 2, 4, 7, 9, 12, 14, 16], st = SC[Math.min(SC.length - 1, Math.max(0, combo - 1))];
        SND.sfx(how === 'g' ? 'slash' : 'pop', Math.pow(2, st / 12)); buzz(n > 1 ? 30 : 16); holdUntil = performance.now() + (n > 1 ? 95 : 55);
        if (how === 'g') graceUntil = t + 650;
        if (n > 1) { multi++; banner(n === 2 ? '더블!' : n === 3 ? '트리플!' : n + '연쇄!', 'gold'); setTimeout(function () { SND.sfx('multi'); }, 90); }
        else if (combo === 5 || combo === 10 || (combo > 10 && combo % 10 === 0)) { banner(combo + ' COMBO', 'gold'); setTimeout(function () { SND.sfx('combo'); }, 120); }
        var cb = $('#wvcombo', box); cb.textContent = combo >= 2 ? combo + ' COMBO' : ''; cb.classList.toggle('fever', combo >= 5);
        if (combo >= 5 && !fever) { fever = true; fld.classList.add('fev'); SND.sfx('fever'); }
        if (combo === 3 || combo === 7 || combo === 12) say('combo');
        setGauge();
      }
      function miss(label) {
        combo = 0; lockUntil = t + 420; SND.sfx('miss'); buzz(40); fever = false; fld.classList.remove('fev');
        var cb = $('#wvcombo', box); cb.textContent = ''; cb.classList.remove('fever');
        banner(label ? label + ' 빗나감' : '빗나감', 'bad');
        // 빗나가면 가장 아래 식이 한 칸 내려온다
        var l = live().filter(function (e) { return !e.tut; }); if (l.length) { var low = l[0]; l.forEach(function (e) { if (e.y > low.y) low = e; }); low.y += Math.min(18, H * .04); low.el.classList.add('jolt'); setTimeout(function () { low.el.classList.remove('jolt'); }, 260); }
        if (o.onMiss) o.onMiss();
      }
      function attack() {
        if (ended || t < lockUntil) return;
        var tree = field.tree(); if (!tree.length || !MG.val(tree)) { if (tree.length) { ansEl.classList.add('bad'); setTimeout(function () { ansEl.classList.remove('bad'); }, 300); field.clear(); } return; }
        var op = open(), hit = op.filter(function (e) { return e.card.k === 'v' && MG.same(tree, e.card.a); });
        if (hit.length) killAll(hit, 'v');
        else if (live().some(function (e) { return e.card.k === 'v'; })) { ansEl.classList.add('bad'); setTimeout(function () { ansEl.classList.remove('bad'); }, 300); miss(''); }
        field.clear();
      }
      function strokeEnd(pts) {
        if (ended) return;
        var res = classify(pts), end = pts[pts.length - 1];
        if (!res) return;
        var lab = res.t === 'c' ? res.rel : res.t === 'f' ? '=' : arrows(res.pat);
        flashes.push({ pts: pts.slice(), t: 0, ok: false });
        var f = flashes[flashes.length - 1];
        if (t < lockUntil) return;
        var op = open(), hit, any;
        if (res.t === 'c') { hit = op.filter(function (e) { return e.card.k === 'c' && e.card.rel === res.rel; }); any = live().some(function (e) { return e.card.k === 'c'; }); }
        else if (res.t === 'f') { hit = op.filter(function (e) { return e.card.k === 'c' && e.card.rel === '='; }); any = live().some(function (e) { return e.card.k === 'c'; }); }
        else { hit = op.filter(function (e) { return e.card.k === 's' && e.card.pat === res.pat; }); any = live().some(function (e) { return e.card.k === 's'; }); }
        var tag = document.createElement('div'); tag.className = 'wvtag' + (hit.length ? ' ok' : any ? ' no' : ''); tag.textContent = lab; tag.style.left = Math.max(30, Math.min(W - 30, end[0])) + 'px'; tag.style.top = Math.max(70, end[1] - 30) + 'px'; fld.appendChild(tag); setTimeout(function () { tag.remove(); }, 650);
        if (hit.length) { f.ok = true; killAll(hit, 'g'); }
        else if (any && t >= graceUntil) miss(lab);
      }

      // 가리기: 한 번 누르면 바로 판정한다. 틀리게 누르면 그 식은 놓친 것으로 친다(처음 배울 때만 다시 묻는다)
      function oxTap(e, val) {
        if (ended || e.dead || t < lockUntil || open().indexOf(e) < 0) return;
        if (!!val === !!e.card.ok) { killAll([e], 'o'); return; }
        if (e.tut) { SND.sfx('miss'); buzz(30); e.el.classList.add('jolt'); setTimeout(function () { e.el.classList.remove('jolt'); }, 260); banner('다시 생각해 보자', 'bad'); return; }
        land(e, true);
      }

      // ── 닿음 ──
      function land(e, wrong) {
        var blocked = shield; shield = false; fld.classList.remove('shd');
        e.dead = true; lands++; combo = 0; missed.push(e.card); fever = false; fld.classList.remove('fev');
        var cb = $('#wvcombo', box); cb.textContent = ''; cb.classList.remove('fever');
        e.el.classList.add('landed'); e.enb.style.opacity = ''; e.enb.innerHTML = cardHtml(e.card, true); fitCard(e.el); e.x = Math.max(6, Math.min(W - e.el.offsetWidth - 6, e.x)); place(e);
        var el = e.el; setTimeout(function () { el.classList.add('gone'); setTimeout(function () { el.remove(); }, 300); }, 1500);
        if (blocked) { SND.sfx('assist', 1.3, .7); banner('막았다', 'sky'); }
        else { if (wrong) banner('틀렸다', 'bad'); SND.sfx('hurt'); buzz(60); var st = env.stage; if (st) { st.style.animation = 'shake .3s'; setTimeout(function () { st.style.animation = ''; }, 320); } say('hurt', true); }
        var alive = o.onLand ? o.onLand(e.card, { elite: e.elite, blocked: blocked }) : true;
        if (alive === false) finish(true);
      }

      // ── 도움 ──
      function assist() {
        if (ended || !o.assist || gauge < need) return;
        gauge = 0; setGauge(); SND.sfx('assist'); buzz(30); say('assist', true);
        var a = o.assist.type, l = live();
        if (a === 'slow') { slowUntil = t + 6500; banner(o.assist.name, 'sky'); }
        else if (a === 'clear') { l.sort(function (p, q) { return q.y - p.y; }); l.slice(0, 2).forEach(function (e) { e.dead = true; helped++; e.enb.style.opacity = ''; e.el.classList.add('pop'); var el = e.el; setTimeout(function () { el.remove(); }, 380); burst(e.x + e.w / 2, e.y + e.h / 2, 10, '#fff'); if (frozen === e) { frozen = null; tip(''); } if (o.onSkip) o.onSkip(e.card); }); banner(o.assist.name, 'sky'); }
        else if (a === 'mark') { l.forEach(ghost); markLeft = 2; banner(o.assist.name, 'sky'); }
        else if (a === 'heal') { if (o.onHeal) o.onHeal(); banner(o.assist.name, 'sky'); }
        else if (a === 'freeze') { freezeUntil = t + 4500; banner(o.assist.name, 'sky'); }
        else if (a === 'double') { dblLeft = 4; banner(o.assist.name, 'sky'); }
        else if (a === 'shield') { shield = true; fld.classList.add('shd'); banner(o.assist.name, 'sky'); }
        if (o.onAssist) o.onAssist(a);
      }
      $('#wvpt', box).onclick = function (ev) { ev.stopPropagation(); assist(); };

      // ── 끝 ──
      function finish(lost) {
        if (ended) return; ended = true; tip('');
        var res = { kills: kills, lands: lands, best: best, helped: helped, missed: missed, multi: multi, perfect: lands === 0 && kills > 0, lost: !!lost, gauge: gauge, spawned: spawned, avgFr: kills ? frSum / kills : 0, close: close };   // avgFr: 받아친 자리의 평균(0 위 → 1 책상), close: 책상 가까이(70%↑)에서 받아친 수
        fld.classList.remove('fev', 'slow', 'frz');
        if (!lost && !o.quiet) { if (res.perfect) { banner('완벽!', 'gold'); SND.sfx('perfect'); } else { banner('막아 냈다', 'sky'); SND.sfx('wclear'); } }
        setTimeout(function () { stop(); if (o.onEnd) o.onEnd(res); }, lost ? 700 : res.perfect ? 1000 : 800);
      }
      function refit() { if (dead) return; ens.forEach(function (e) { if (e.dead) return; fitCard(e.el); e.w = e.el.offsetWidth; e.h = e.el.offsetHeight; e.x = Math.max(6, Math.min(W - e.w - 6, e.x)); if (e.tx != null) e.tx = Math.max(6, Math.min(W - e.w - 6, e.tx)); }); }
      var FS = document.fonts && document.fonts.addEventListener ? document.fonts : null; if (FS) FS.addEventListener('loadingdone', refit);
      function stop() {
        if (dead) return; dead = true; cancelAnimationFrame(raf);
        document.removeEventListener('keydown', key); window.removeEventListener('resize', size); if (FS) FS.removeEventListener('loadingdone', refit);
      }

      // ── 흐름 ──
      function paused() { return document.hidden || !!document.querySelector('#stage .modal') || !box.isConnected || !fld.offsetParent; }
      function step(dt) {
        t += dt;
        var frz = t < freezeUntil, slow = frz ? 0 : t < slowUntil ? .35 : 1, l = live();
        fld.classList.toggle('slow', !frz && slow < 1); fld.classList.toggle('frz', frz);
        // 내보내기 (화면이 비면 기다리지 않고 바로 다음 식)
        if (!l.length && !frozen && spawned > 0 && spawned < N && nextSpawn - t > 600) nextSpawn = t + 600;
        if (!frozen && !frz && spawned < N && t >= nextSpawn && l.length < (typeof o.maxOn === 'function' ? o.maxOn() : o.maxOn || 3)) {
          if (spawn()) { nextSpawn = t + GAP * 1000 * (o.mod === 'swarm' ? .7 : 1) / (slow < 1 ? .6 : 1) / (o.speedUp ? o.speedUp() : 1); if (o.mod === 'pair' && spawned < N && spawned % 2 === 1) nextSpawn = t + 700; }
          else if (spawned < N) nextSpawn = t + 260;
        }
        var base = (H - DESK - 64) / (T * 1000);
        l.forEach(function (e) {
          // fr: 나온 자리에서 책상까지 얼마나 왔는가(0 → 1). 키가 큰 식은 갈 길이 짧으니 그만큼 천천히 내려, 어떤 식이든 읽을 시간이 비슷하게 한다.
          var span = Math.max(40, H - DESK - 58 - e.h), fr = (e.y - 58) / span;
          var k = base * slow * (o.speedUp ? o.speedUp() : 1) * Math.min(1, span / (.72 * (H - DESK - 64))) / e.lw;   // 한 번 더 생각해야 하는 식(2 · 3단계)은 그만큼 천천히 내려온다
          e.fr = fr;
          if (o.mod === 'dash') k *= fr < .42 ? .62 : 1.9;
          if (o.mod === 'clock') k *= 1.25;
          if (e.tut) { if (fr >= .24) { k = 0; if (frozen !== e) { frozen = e; tip(e.tip); } } }
          else if (frozen) k = 0;
          e.y += k * dt;
          if (o.mod === 'hop' && !e.tut && t >= e.hopAt && fr < .72) { e.hopAt = t + 1700 + Math.random() * 900; var nl = e.lane + (e.lane === 0 ? 1 : e.lane === 2 ? -1 : (Math.random() < .5 ? 1 : -1)); var nx = Math.max(6, Math.min(W - e.w - 6, W * lanes[nl] - e.w / 2)); if (!ens.some(function (q) { return q !== e && !q.dead && q.y < e.y + e.h + 10 && e.y < q.y + q.h + 10 && nx < q.x + q.w + 8 && q.x < nx + e.w + 8; })) { e.lane = nl; e.tx = nx; } }
          if (e.tx != null && Math.abs(e.tx - e.x) > .5) e.x += (e.tx - e.x) * Math.min(1, dt / 140);
          /* 깜빡임: 글이 사라지지 않게, 2.6초에 한 번 0.8초 동안 살짝 흐려졌다 돌아온다(가장 흐릴 때도 55%) */
          if (o.mod === 'blink') { var ph = ((t - e.born) % 2600) / 2600; e.enb.style.opacity = ph > .7 && fr < .78 ? (.55 + .45 * Math.abs(Math.cos((ph - .7) / .3 * Math.PI))).toFixed(2) : 1; }
          if (o.mod === 'fade') e.enb.style.opacity = Math.min(1, .4 + .6 * (t - e.born) / (T * 1000 * .22)).toFixed(2);
          if (o.mod === 'order') e.el.classList.toggle('lock', open().indexOf(e) < 0);
          if (!e.ghosted && !e.tut && fr >= e.ghostAt) ghost(e);
          place(e);
          if (e.y + e.h >= H - DESK && !e.tut) land(e);
        });
        ens = ens.filter(function (e) { return !e.dead; });
        if (t > sayUntil) { var sy = $('#wvsay', box); if (sy.classList.contains('on')) sy.classList.remove('on'); }
        if (!ended && spawned >= N && !ens.length) finish(false);
      }
      function draw(dt) {
        cx.clearRect(0, 0, W, H);
        var i, p;
        // 분필 가루
        for (i = parts.length - 1; i >= 0; i--) { p = parts[i]; p.t += dt; if (p.t > p.life) { parts.splice(i, 1); continue; } p.vy += 520 * dt / 1000; p.x += p.vx * dt / 1000; p.y += p.vy * dt / 1000; cx.globalAlpha = 1 - p.t / p.life; cx.fillStyle = p.c; cx.fillRect(Math.round(p.x), Math.round(p.y), p.z, p.z); }
        cx.globalAlpha = 1;
        // 그은 줄의 잔상
        for (i = flashes.length - 1; i >= 0; i--) { var f = flashes[i]; f.t += dt; if (f.t > 360) { flashes.splice(i, 1); continue; } line(f.pts, f.ok ? '#fff6c2' : '#ffffff', (f.ok ? 9 : 5) * (1 - f.t / 360), (1 - f.t / 360) * (f.ok ? 1 : .55), f.ok); }
        if (strokePts && strokePts.length > 1) line(strokePts, '#ffffff', 5, .95, false);
      }
      function line(pts, col, wd, al, glow) {
        if (wd <= 0.2) return; cx.save(); cx.globalAlpha = al; cx.strokeStyle = col; cx.lineWidth = wd; cx.lineCap = cx.lineJoin = 'round'; if (glow) { cx.shadowColor = '#f2d45c'; cx.shadowBlur = 14; }
        cx.beginPath(); cx.moveTo(pts[0][0], pts[0][1]); for (var i = 1; i < pts.length; i++) cx.lineTo(pts[i][0], pts[i][1]); cx.stroke(); cx.restore();
      }
      function frame(now) {
        if (dead) return;
        if (!box.isConnected) { stop(); return; }
        var dt = Math.min(50, now - (last || now)); last = now;
        if (!paused()) { if (now >= holdUntil && !ended) step(dt); draw(dt); }
        raf = requestAnimationFrame(frame);
      }

      // ── 입력 ──
      function press(k) {
        if (ended) return; SND.sfx('key', .92 + Math.random() * .2);
        if (k === 'OK') attack(); else if (k === 'F') { if (field.press('F') === false) field.press('N'); } else field.press(k);
      }
      box.querySelectorAll('#wvpad button').forEach(function (b) { b.onclick = function () { press(b.dataset.k); }; });
      function key(e) {
        if (dead || paused()) return;
        if (/^[0-9.]$/.test(e.key)) press(e.key); else if (e.key === '/') press('F'); else if (e.key === '-') press('−'); else if (e.key === 'Backspace') press('⌫'); else if (e.key === 'Enter') { e.preventDefault(); press('OK'); } else if (e.key === ' ') { e.preventDefault(); assist(); }
        else if (/^[oOxX]$/.test(e.key)) { var ol = open().filter(function (q) { return q.card.k === 'o'; }), low = ol[0]; ol.forEach(function (q) { if (q.y > low.y) low = q; }); if (low) oxTap(low, /o/i.test(e.key)); }   // 자판: O · X 는 가장 아래의 가리기 식에
      }
      document.addEventListener('keydown', key); window.addEventListener('resize', size);
      function pt(e) { var r = fld.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; }
      fld.addEventListener('pointerdown', function (e) {
        if (ended || (e.target.closest && e.target.closest('button'))) return;
        e.preventDefault(); strokeId = e.pointerId; strokePts = [pt(e)]; try { fld.setPointerCapture(e.pointerId); } catch (x) { }
      });
      fld.addEventListener('pointermove', function (e) {
        if (!strokePts || e.pointerId !== strokeId) return; e.preventDefault();
        var evs = e.getCoalescedEvents ? e.getCoalescedEvents() : null; if (!evs || !evs.length) evs = [e];
        evs.forEach(function (x) { var q = pt(x), l = strokePts[strokePts.length - 1]; if (Math.abs(q[0] - l[0]) + Math.abs(q[1] - l[1]) >= 2) strokePts.push(q); });
      });
      function up(e) { if (!strokePts || e.pointerId !== strokeId) return; var pts = strokePts; strokePts = null; strokeId = null; if (e.type === 'pointerup' && pts.length >= 3) strokeEnd(pts); }
      fld.addEventListener('pointerup', up); fld.addEventListener('pointercancel', up);

      if (env.DEV) {
        window.__wave = function () { return { ended: ended, dead: dead, t: Math.round(t), W: W, H: H, spawned: spawned, n: N, kills: kills, lands: lands, combo: combo, gauge: gauge, need: need, frozen: !!frozen, lock: t < lockUntil, ens: live().map(function (e) { var c = e.card; return { id: e.id, k: c.k, gid: c.gid, a: c.a, ok: c.ok, keys: c.k === 'v' ? MX.keysOf(c.a) : '', rel: c.rel, pat: c.pat, y: Math.round(e.y), h: Math.round(e.h), open: open().indexOf(e) >= 0, elite: e.elite, tut: e.tut, ghosted: e.ghosted }; }) }; };
        window.__wdemo = function (what, w, h) { return demoPath(what, w, h); };
      }
      if (!o.quiet) SND.sfx('wstart');
      if (o.whisper || o.note) setTimeout(function () { if (!dead) whisper(o.whisper, o.whisper ? 2900 : 3600, o.note); }, 250);
      setTimeout(function () { if (!dead && !ended) say('start', true); }, o.whisper ? 3300 : 500);
      raf = requestAnimationFrame(frame);
      return { stop: stop, whisper: whisper, gauge: function () { return gauge; }, hearts: hearts, hp: function (pct) { var b = $('#bhp', box); if (b) b.style.width = Math.max(0, pct) + '%'; }, score: function (s) { var e = $('#wvscore', box); if (e) e.textContent = s; }, banner: banner, say: say, state: function () { return { kills: kills, lands: lands, combo: combo, t: t }; } };
    }
    return { wave: wave, cardHtml: cardHtml, arrows: arrows, svgPath: svgPath, fit: fitRoot, fitCard: fitCard };
  }

  window.FIGHT = { make: make, classify: classify, arrows: arrows, demoPath: demoPath, fitCard: fitCard, fitRoot: fitRoot };
})();
