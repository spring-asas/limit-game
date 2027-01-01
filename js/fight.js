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

    var QB = '<span class="qb"></span>';      // 카드 은행(math.js)의 빈칸 표시와 같은 글
    var OXI = ['<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M6 6L18 18M18 6L6 18" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round"/></svg>', '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" stroke-width="3.2"/></svg>'];
    function cardHtml(c, solved) {
      var cond = c.c ? '<div class="enc">' + MX.html(c.c) + '</div>' : '';
      // 가리기(○✕): 글이 늘 맞으면 ○, 그렇지 않으면 ✕ 를 카드에서 누른다
      if (c.k === 'o') return cond + '<div class="enq">' + MX.html(c.q) + '</div>' + (solved ? '<div class="ens oxr ' + (c.ok ? 'o' : 'x') + '">' + OXI[c.ok ? 1 : 0] + '<span>' + (c.ok ? '맞는 말' : '틀린 말') + '</span></div>' : '<div class="eno"><button class="ob o" data-ox="1" aria-label="맞다">' + OXI[1] + '</button><button class="ob x" data-ox="0" aria-label="틀리다">' + OXI[0] + '</button></div>');
      if (c.k === 'v') {
        var box = c.nq && String(c.q).indexOf(QB) >= 0;      // 그림 안의 빈칸(□): 답이 드러날 때는 그 칸에 답을 채운다
        return cond + '<div class="enq">' + MX.html(box && solved ? String(c.q).replace(QB, '<span class="qb on">' + esc(c.a) + '</span>') : c.q) + (c.nq ? '' : '<span class="eq"> = ' + (solved ? '<b>' + MX.ans(c.a) + '</b>' : '?') + '</span>') + (c.nq && solved && !box ? '<span class="eq"> → <b>' + MX.ans(c.a) + '</b></span>' : '') + '</div>';
      }
      if (c.k === 'c') return cond + '<div class="enq cmp"><span>' + MX.html(c.l) + '</span><span class="bx' + (solved ? ' on' : '') + '">' + (solved ? (c.rel === '<' ? '&lt;' : c.rel === '>' ? '&gt;' : '=') : '') + '</span><span>' + MX.html(c.r) + '</span></div>';
      return cond + '<div class="enq">' + MX.html(c.q) + '</div><div class="ens">' + (solved ? svgPath(c.pat, 64, 26, 'eng on') + '<span>' + arrows(c.pat) + '</span>' : '<span>〰 모양을 그어라</span>') + '</div>';
    }

    // 「열쇠」 한 장의 너비를 화면에 내기 전에 잰다(fw: 식이 내려오는 칸의 너비, box: 전투 화면). 열쇠 셋이 한 줄에 서는 좁은 식만 고르려고 game.js 가 쓴다.
    // 겉모습은 build() 가 만드는 열쇠와 같아야 한다(시험 trio_probe.js 가 잰 값과 실제 너비를 견준다).
    function keyW(c, fw, box) {
      var host = document.createElement('div'), el = document.createElement('div'), w;
      host.style.cssText = 'position:absolute;left:0;top:0;height:0;overflow:hidden;visibility:hidden;pointer-events:none;width:' + Math.round(fw) + 'px';
      el.className = 'en ek-v sm kyc'; el.innerHTML = '<div class="ent"><span class="gt kyc">열쇠</span></div><div class="enb">' + cardHtml(c) + '</div>';
      host.appendChild(el); (box || env.stage || document.body).appendChild(host); fitCard(el); w = el.offsetWidth; host.remove();
      return w;
    }
    if (env.DEV) window.__keyW = keyW;
    function wave(o) {
      var box = o.box, dead = false, raf = 0, last = 0, t = 0, holdUntil = 0, ended = false;
      var ens = [], spawned = 0, kills = 0, lands = 0, combo = 0, best = 0, helped = 0, missed = [], multi = 0, frSum = 0, close = 0;
      var nextSpawn = o.first == null ? 700 : o.first, lockUntil = 0, slowUntil = 0, sayUntil = 0, saidAt = -9999, frozen = null;
      var N = env.DEV && window.__wn ? Math.min(o.n, window.__wn) : o.n, T = o.fall, GAP = o.gap, lanes = [0.2, 0.5, 0.8], lastLane = -1, DESK = 40;   // 화면 맨 아래 40px 는 책상: 식이 여기 닿으면 진다
      var gauge = o.gauge || 0, need = o.need || 6, markLeft = 0, freezeUntil = 0, dblLeft = 0, shield = false, graceUntil = 0, pending = null, fever = false;
      var fld, W = 0, H = 0, cv, cx, dpr = 1, strokePts = null, strokeId = null, trail = [], parts = [], flashes = [], eid = 0;
      /* ── 괴물의 버릇(기믹) ──
         글을 가리거나 깜박이게 하지 않는다. 식에 붙는 표시와 움직임, 그리고 잘 받아쳤을 때의 덤으로만 다르게 한다.
         GM  lamp   빨간 불이 켜진 식을 받아치면 세 배            ask    「부탁」 쪽지의 식: 값이 있으면 풀어 주고, 값이 없으면 거절한다
             knight 「기사」는 두 번 받아쳐야 쓰러진다              tails  작은 식이 셋씩, 셋을 다 받아치면 덤
             key    「열쇠」 셋 가운데 답이 가장 큰 것부터 치면 열린다  record 앞의 기록보다 빨리 받아치면 세 배
             echo   받아친 식의 그림자가 돌아온다                    shot   「공」 식을 받아치면 공이 튄다, 가장 높이 뜬 순간에 누르면 슛
             peek   거북이 고개를 내밀었을 때 받아치면 세 배         twin   두 쪽씩 온다, 한 번에 둘을 덮으면 덤
             letter 세 번 받아치면 편지가 날아간다                   door   문에 실린 식은 도중에 가 버린다, 그 전에 받아치면 덤
             paint  「물감」 식의 답만큼 액자의 빈칸이 칠해진다, 딱 맞게 채우면 덤   stars  3초 안에 이어 받아치면 별이 이어진다(두 배)
             steal  늦으면 벨트가 식을 뒤로 끌고 간다(하트는 안 줄지만 괴물이 자란다)
         한 판 내내 이어지는 값은 o.gst 에 둔다(편지의 줄 수, 가려낸 부탁의 수). */
      var GM = o.gim || '', GL = o.glv || 1, GS = o.gst || {}, extra = [], lastIt = null, gimN = 0, gsaid = -99999, KT = T * 1000 / 4.3, SC = [0, 2, 4, 5, 7, 9, 11, 12], root = 0, sameHit = false;
      var lampE = null, lampAt = 0, lampOff = 1200, locked = GM === 'key', kst = 0, askHold = 0, whyEl = null, sayLater = null, echoN = 0, steals = 0, stealE = null, folNow = false, trios = {}, peekOn = false, stars = [], links = [], lastStar = null, chain = 0, recBest = 0;
      var BALL = null, ballQ = [], btags = [], lstay = [], tapB = null, BR = 15, BWIN = GL > 1 ? .92 : .86;      // 공(슛): 튀고 있는 공 · 기다리는 공 · 공 자리를 누른 기록 · 공의 반지름 · 「가장 높이」로 쳐 주는 높이의 비. 넣은 수는 판 전체로 센다(GS.shots)
      var CV = null, PV = null, cvq = [], cvT = 0, PA = [], mixG = [], cvEl = null, monP = null, ACOL = 4, ATILE = 12;      // 액자(물감): CV 지금 그림의 셈(M 처음 빈칸 · R 남은 빈칸) · PV 화면에 보이는 그림 · cvq 화면이 따라 그릴 차례 · PA 답이 정해진 물감 식 · 칸은 가로 4 × 세로 3
      var keys = [['7'], ['8'], ['9'], ['⌫'], ['4'], ['5'], ['6'], ['−'], ['1'], ['2'], ['3'], ['F', '분수'], ['0'], ['.']];
      box.innerHTML =
        '<div class="field wvf" id="wvf" style="background-image:url(' + o.bg + ')">' +
        '<div class="mname"><span class="small">' + esc(o.sub || '') + '</span><b><span>' + esc(o.name || '') + '</span><i class="wvg" id="wvg"></i></b>' + (o.hp != null ? '<div class="hp"><i id="bhp" style="width:' + o.hp + '%"></i></div>' : '') + '</div>' +
        '<button class="bflee" id="bflee">' + esc(o.flee || '물러나기') + '</button>' +
        (o.mon ? '<div class="mon wvmon" id="mon" style="background-image:url(' + o.mon + ')"></div>' : '') + (GM === 'paint' && o.frm ? '<div class="mon wvmon" id="monf" style="background-image:url(' + o.frm + ')"></div>' : '') +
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
      function hearts(n, max) { var h = ''; for (var i = 0; i < max; i++) h += n >= i + 1 ? '<span>♥</span>' : n >= i + .5 ? '<span class="hf">♥</span>' : '<span class="no">♥</span>'; $('#wvh', box).innerHTML = h; $('#wvh', box).classList.toggle('many', max > 6); }
      if (o.hearts) hearts(o.hearts[0], o.hearts[1]);
      var fullSaid = false;
      function setGauge() { var g = $('#wvpg', box), b = $('#wvpt', box); if (!g) return; var full = !!o.assist && gauge >= need; b.classList.toggle('full', full); b.style.setProperty('--g', Math.min(1, gauge / need)); g.textContent = full ? '도움!' : ''; b.disabled = !o.assist; if (!full) fullSaid = false; else if (!fullSaid) { fullSaid = true; if (o.onFull) setTimeout(function () { if (!dead && !ended) o.onFull(); }, 0); } }
      setGauge();

      // ── 말풍선 ──
      function say(ev, force) {
        if (!o.bark) return; if (whyEl) { if (force || !sayLater) sayLater = [ev, force]; return; }      // 부탁을 가린 까닭 한 줄이 같은 띠에 떠 있다
        if (!force && t - saidAt < 4200) return;
        var b = o.bark(ev); if (!b) return; saidAt = t; sayUntil = t + 2600;
        var el = $('#wvsay', box); if (!el) return; el.textContent = b.t; el.classList.add('on'); btagYield();
        var pi = $('#wvpi', box); if (pi && o.partner) pi.style.cssText = o.partner.css(b.e || 'n');
      }
      function whisper(txt, ms, note) { var w = $('#wvwh', box); if (!w) return; w.innerHTML = esc(txt || '') + (note ? '<small>' + esc(note) + '</small>' : ''); w.classList.toggle('on', !!(txt || note)); fld.classList.toggle('say', !!txt); clearTimeout(whisper.tm); if (txt || note) whisper.tm = setTimeout(function () { w.classList.remove('on'); fld.classList.remove('say'); }, ms || 3400); }
      /* 새 손동작을 배우는 물결(o.teach): 배우는 글과 겹치지 않게, 버릇 안내는 배우는 식을 받아친 다음에 띄운다. 버릇도 그다음 식부터 시작한다. */
      var noteQ = o.teach ? o.note || '' : '';
      function taught() { if (!noteQ) return; var q = noteQ; noteQ = ''; setTimeout(function () { if (!dead && !ended) whisper('', 4600, q); }, 450); }
      function banner(txt, cls) { var b = $('#wvban', box); b.textContent = txt; b.className = 'wvban on ' + (cls || ''); clearTimeout(banner.tm); banner.tm = setTimeout(function () { b.className = 'wvban'; }, 900); }
      function tip(html) { var e = $('#wvtip', box); e.style.bottom = ''; if (!html) { e.className = 'wvtip'; e.innerHTML = ''; return; } e.innerHTML = html; e.className = 'wvtip on'; }
      /* 멈춰 선 식이 설 자리: 안내 상자 바로 위. 길의 24% 자리에 서면 상자에 가려지는 작은 화면에서는 식을 위로 올리고, 그래도 모자라면 상자의 글씨를 줄이고, 끝으로 상자를 책상 띠 위까지 내린다. */
      function tutFit(e) {
        var t = $('#wvtip', box), want = 58 + .24 * Math.max(40, H - DESK - 58 - e.h), room = t.offsetTop - e.h - 6;
        if (room < 58) { t.classList.add('sm'); room = t.offsetTop - e.h - 6; }
        if (room < 58) { t.style.bottom = '4px'; room = t.offsetTop - e.h - 6; }
        e.tutY = Math.max(58, Math.min(want, room));
      }
      /* 처음 만나는 손동작의 식(멈춰 선 식): 값을 치는 식은 누를 단추를 차례로 짚어 주고(다른 단추는 눌리지 않는다), 가리는 식은 눌러야 할 쪽이 깜박인다. 그 식을 받아치면 풀린다. */
      var fwK = null, fwP = 0;
      function fwWant() { return fwP < fwK.length ? fwK[fwP] : 'OK'; }
      function fwMark() { var pad = $('#wvpad', box), k = fwK ? fwWant() : ''; if (!pad) return; pad.classList.toggle('fwon', !!k); [].forEach.call(pad.querySelectorAll('button'), function (b) { b.classList.toggle('nx', !!k && b.dataset.k === k); }); }
      function fwOn(e) {
        var c = e.card, hb;
        if (e.tut === 'v' && c.a != null && MX.padKeys) { field.clear(); fwK = MX.padKeys(c.a, 'F'); fwP = 0; fwMark(); }
        else if (e.tut === 'o') { hb = e.el.querySelector('.ob.' + (c.ok ? 'o' : 'x')); if (hb) hb.classList.add('hint'); }
      }

      // ── 괴물의 버릇: 알림 · 덤 ──
      function gev(ev, v) { gimN++; if (env.DEV) (window.__gev = window.__gev || []).push({ t: Math.round(t), ev: ev, v: v || 0 }); }
      function gsay() { if (t - gsaid > 8000) { gsaid = t; say('gim', true); } }
      function ghit(ev, v, label, cls) { gev(ev, v); banner(label, cls || 'gold'); setTimeout(function () { SND.sfx('multi', chord(7)); }, 70); buzz(24); if (o.onGim) o.onGim({ t: 'hit', v: v }); gsay(); }
      function gheal(ev, v, label) { gev(ev, -v); if (label) banner(label, 'bad'); if (o.onGim) o.onGim({ t: 'heal', v: v }); }
      function ftag(e, txt, lo) { var d = document.createElement('div'); d.className = 'wvgt' + (lo ? ' lo' : ''); d.textContent = txt; d.style.left = Math.max(48, Math.min(W - 48, e.x + e.w / 2)) + 'px'; d.style.top = Math.max(66, e.y - 4) + 'px'; fld.appendChild(d); setTimeout(function () { d.remove(); }, 900); }
      function badge(e, cls, html) { var b = document.createElement('i'); b.className = cls; b.innerHTML = html || ''; e.el.appendChild(b); return b; }
      function hud() {          // 괴물 이름 옆의 작은 표시
        var g = $('#wvg', box), h = ''; if (!g) return;
        if (GM === 'key') h = kst === 1 ? '열림' : '잠김';
        else if (GM === 'record') h = recBest ? '기록 ' + (recBest / 1000).toFixed(1) + '초' : '기록 없음';
        else if (GM === 'letter') { var n = GS.lines || 0; h = '<span class="gl">' + [0, 1, 2].map(function (i) { return '<i' + (i < n ? ' class="on"' : '') + '></i>'; }).join('') + '</span>'; }
        else if (GM === 'stars') h = chain >= 2 ? '별 ' + chain : '';
        else if (GM === 'steal') h = steals ? '뺏김 ' + steals : '';
        else if (GM === 'ask') h = GS.no ? '가려낸 부탁 ' + GS.no : '';
        else if (GM === 'shot') h = GS.shots ? '슛 ' + GS.shots : '';
        else if (GM === 'paint') h = PV && PV.st === 'on' && PV.n < ATILE ? '빈칸 <u>' + (ATILE - PV.n) + '</u>' : GS.arts ? '그림 ' + GS.arts : '';
        g.innerHTML = h; g.className = 'wvg' + (h ? ' on' : '') + (GM === 'key' && !locked ? ' op' : '');
      }
      hud();

      // ── 식 내보내기 ──
      function clash(x, w, h, me) { return ballIn(x, w, h) || ens.some(function (e) { return e !== me && !e.dead && e.y < 58 + h + 12 && x < e.x + e.w + 8 && e.x < x + w + 8; }); }
      function bindOx(e) { if (e.card.k === 'o') e.el.querySelectorAll('.ob').forEach(function (b) { b.onclick = function (ev) { ev.stopPropagation(); oxTap(e, b.dataset.ox === '1'); }; }); }
      function laneX(ln, w) { return Math.max(6, Math.min(W - w - 6, W * lanes[ln] - w / 2)); }
      // it = { card, elite, tut, tip, ghostAt, hint } 에 더해  key 열쇠(kfit 맞는 열쇠) · door 문 · pnt 물감 묶음(답 pv 는 내보낼 때 정한다) · armor 기사의 두 번째 식 · beg 뒤따라올 부탁 · pair 펼친 쪽 묶음 · trio 꼬리 묶음(tn 묶음의 크기)
      //      덤으로 오는 것: { ask: { q 식, a 답(값이 없으면 null), why 가린 뒤의 한 줄, tx 붙는 말 } } · { card, shadow: true, lane }
      /* 「차근차근」: 식마다 「설명」 단추가 붙는다. 누르면 game.js 가 설명 창을 띄우고(창이 떠 있는 동안 paused() 가 참이라 식이 멈춘다), 그 식은 도움을 받은 것으로 센다 */
      function exBtn() { return '<button class="exb" data-ex="1">설명</button>'; }
      function exOk(it) { return !!(o.ez && o.onExplain && it.card && it.card.why && !it.ask && !it.tut); }
      function exBind(e) {
        if (!exOk({ card: e.card, ask: e.ask, tut: e.tut })) return; var b = e.enb.querySelector('.exb'); if (!b) { e.enb.insertAdjacentHTML('beforeend', exBtn()); b = e.enb.querySelector('.exb'); }
        b.onclick = function (ev) { ev.stopPropagation(); if (e.dead || ended) return; e.exp = true; o.onExplain(e.card); };
      }
      function build(it) {
        var c = it.card || { k: 'x', gid: '' }, el = document.createElement('div'), tabs = '';
        el.className = 'en ek-' + c.k + (it.elite ? ' rv' : '') + (it.trio ? ' sm' : '') + (GM === 'record' ? ' big' : '') + (it.shadow ? ' shw' : '') + (it.door ? ' dor' : '') + (it.pnt ? ' pnt' : '') + (it.armor ? ' kni' : '') + (it.key ? ' kyc' : '') + (it.ask ? ' ask' : '') + (it.pair ? ' pg' : '') + (it.ball ? ' bal' : '');
        if (it.elite) tabs += '<span class="enr">덮어 둔 문제</span>';
        if (it.shadow) tabs += '<span class="gt shw">그림자</span>';
        if (it.door) tabs += '<span class="gt dor">문</span>';
        if (it.pnt) tabs += '<span class="gt pnt">' + pntTab() + '</span>';
        if (it.armor) tabs += '<span class="gt kni">기사 · 2번</span>';
        if (it.key) tabs += '<span class="gt kyc">열쇠</span>';
        if (it.pair) tabs += '<span class="gt pg">펼친 쪽</span>';
        if (it.ask) tabs += '<span class="gt ask">부탁</span>';
        if (it.ball) tabs += '<span class="gt bal">공</span>';
        el.innerHTML = (tabs ? '<div class="ent">' + tabs + '</div>' : '') + '<div class="enb">' + (it.ask ? '<div class="enw">' + esc(it.ask.tx || '') + '</div><div class="enq">' + MX.html(it.ask.q) + '</div><div class="eno"><button class="ob no" data-no="1">거절</button></div>' : cardHtml(c) + (exOk(it) ? exBtn() : '')) + '</div>';
        layer.appendChild(el); fitCard(el);
        return el;
      }
      /* 묶여서 오는 식(펼친 두 쪽 · 물감 두 장)은 함께 보여야 뜻이 있다. 먼저 나온 식(키 ha)이 길의 얼마쯤 내려가 있어야 다음 식(키 hb)이 그 위에 설 수 있는지 잰다.
         ROOM(길의 70%)보다 더 내려가야 한다면 그 화면에서는 함께 세울 수 없는 묶음이다(세로가 짧은 휴대폰 + 키 큰 식). 그럴 때 두 쪽은 묶음을 풀고, 물감은 키가 작은 식으로 다시 고른다. */
      var ROOM = .7, gfit = { unp: 0, need: [], mix: 0 };
      function hOf(it) { var el = build(it), h = el.offsetHeight; el.remove(); return h; }
      function depthFor(ha, hb) { return (hb + 14) / Math.max(40, H - DESK - 58 - ha); }
      function fitGroup(it) {
        if (it.fit || !it.pair) return; it.fit = 1;
        var nb = o.next(spawned + 1); if (!nb || nb.pair !== it.pair) return; nb.fit = 1;
        it.lwm = nb.lwm = Math.max(fallMul(it.card), fallMul(nb.card));      // 펼친 두 쪽은 나란히 내려온다(더 천천히 내려오는 쪽에 맞춘다)
        var nd = depthFor(hOf(it), hOf(nb)); gfit.need.push(Math.round(nd * 100) / 100);
        if (nd > ROOM) { it.pair = nb.pair = 0; gfit.unp++; }
      }
      // 길을 막고 선 식을 아래로 얼른 내려 자리를 낸다. 밀린 식은 남은 길이 짧아진 만큼 천천히 내려오므로(ps) 책상에 닿기까지 남은 시간은 그대로다.
      function makeRoom(cand, w, h) {
        var best = null, bd = 9;
        cand.forEach(function (ln) {
          var x = laneX(ln, w), d = 0, bl = ens.filter(function (q) { return !q.dead && q.y < 58 + h + 12 && x < q.x + q.w + 8 && q.x < x + w + 8; });
          bl.forEach(function (q) { d = Math.max(d, q.kn || q.ask || q.tut ? 9 : depthFor(q.h, h)); });
          if (d < bd) { bd = d; best = bl; }
        });
        if (!best || bd > ROOM) return;
        best.forEach(function (q) {
          var end = 58 + Math.max(40, H - DESK - 58 - q.h), to = 58 + h + 14, from = q.py != null ? Math.max(q.py, q.y) : q.y;
          if (to > from + 1) { q.ps = Math.min(6, q.ps * (end - from) / Math.max(6, end - to)); q.py = to; }
        });
      }
      /* 얼마나 천천히 내려오는가(배수): 한 번 더 생각해야 하는 2 · 3단계 식, 그리고 읽을 글이 긴 식.
         화면에 두 장이 서 있어도 차례로 읽고 풀 수 있게, 24자를 넘는 글은 한 글자에 2.4%씩 늦춘다(많아야 1.6배). 짧은 식의 빠르기는 그대로다. */
      function fallMul(c) { var n = c.k === 'x' ? 0 : MG.cardLen(c); return (c.lv >= 3 ? 1.3 : c.lv === 2 ? 1.15 : 1) * Math.min(1.6, 1 + Math.max(0, n - 24) * .024); }
      function mk(it, ex) {
        var c = it.card || { k: 'x', gid: '' }, el = build(it);
        var w = el.offsetWidth, h = el.offsetHeight, lane = -1, cand = null;
        if (GM === 'record' || it.tut) lane = 1;
        else if (it.kx != null) lane = it.kl;      // 열쇠 셋은 설 자리가 정해져 있다(keyRow)
        else {
          cand = [0, 1, 2].sort(function () { return Math.random() - .5; }).sort(function (p, q) { return (p === lastLane) - (q === lastLane); });
          if (it.lane != null) cand = [it.lane].concat(cand.filter(function (x) { return x !== it.lane; }));
          for (var ci = 0; ci < 3 && lane < 0; ci++) if (!clash(laneX(cand[ci], w), w, h)) lane = cand[ci];
        }
        if (lane < 0 || (lane === 1 && it.kx == null && clash(laneX(1, w), w, h))) {       // 자리가 없으면 조금 뒤에 다시
          if (folNow && cand) makeRoom(cand, w, h);
          el.remove(); return null;
        }
        lastLane = lane;
        var e = { el: el, card: c, w: w, h: h, x: it.kx != null ? it.kx : laneX(lane, w), y: 58, kw: it.kw || 0, lane: lane, born: t, elite: !!it.elite, tut: it.tut || null, tip: it.tip || '', ghostAt: it.ghostAt == null ? 9 : it.ghostAt, hint: it.hint || '', ghosted: false, dead: false, fr: 0, lw: it.lwm || fallMul(c), tx: null, hopAt: t + 2200, enb: el.querySelector('.enb'), id: ++eid,
          ask: !!it.ask, rq: it.ask || null, shadow: !!it.shadow, door: !!it.door, pnt: it.pnt ? it : null, pv: it.pnt ? it.pv : 0, ball: !!it.ball, key: !!it.key, kfit: !!it.kfit, armor: it.armor || null, kn: !!it.armor, pair: it.pair || 0, trio: it.trio || 0, age: 0, row: 0, kt: 0, ty: null, py: null, ps: 1, sl: 0, sb: null, sw: null, sws: '' };
        el.dataset.e = e.id; bindOx(e); exBind(e);
        if (e.ask) el.querySelector('.ob.no').onclick = function (ev) { ev.stopPropagation(); refuse(e); };
        if (GM === 'lamp' && !e.ask && !e.tut) badge(e, 'glamp', 'ON AIR');
        if (GM === 'peek' && !e.ask && !e.tut) badge(e, 'gpk', '<b></b>');
        if (GM === 'record' && !e.tut) e.sw = badge(e, 'gsw', '0.0');
        if (e.trio) { var tr = trios[e.trio] || (trios[e.trio] = { n: 0, d: 0, ok: true, size: it.tn || 3 }); tr.n++; }
        e.tx = e.x; ens.push(e); place(e); btagYield(); if (e.pnt) it.on = e;
        return e;
      }
      /* 열쇠 셋은 한 줄에 나란히, 거의 한꺼번에 선다(셋을 견주어 고르는 버릇이라 하나씩 내려오면 뜻이 없다). 첫 열쇠를 낼 때 셋의 너비를 재어 자리(kx)를 정해 둔다.
         한 줄에 다 들어가지 않으면(game.js 가 좁은 식만 고르므로 드문 일) 자리를 정하지 않고 여느 식처럼 줄을 찾아 내보낸다. */
      function keyRow(it) {
        var its = [it, o.next(spawned + 1), o.next(spawned + 2)], ws, sum = 0, free, gap, x;
        its.forEach(function (q) { if (q) q.kno = 1; });
        if (!its.every(function (q) { return q && q.key && q.trio === it.trio; })) return;
        ws = its.map(function (q) { var el = build(q), w = el.offsetWidth; el.remove(); sum += w; return w; });
        free = W - sum; if (free < 16) return;
        gap = Math.max(4, Math.min(16, Math.floor(free / 4))); x = (free - gap * 2) / 2;
        its.forEach(function (q, i) { q.kx = Math.round(x); q.kl = i; x += ws[i] + gap; });
      }
      function spawn() {
        var it = pending || o.next(spawned); pending = null; if (!it) { N = spawned; return false; }
        if (it.key && it.trio && !it.kno) keyRow(it);
        if (GM === 'twin') fitGroup(it);
        if (it.pnt && it.pv == null) mixUp(it);
        var e = mk(it, false); if (!e) { pending = it; return false; }
        spawned++; lastIt = it;
        var m = $('#mon', box); if (m) { m.classList.remove('spit'); void m.offsetWidth; m.classList.add('spit'); }
        if (it.elite) { SND.sfx('elite'); banner('덮어 둔 문제', 'red'); }
        if (markLeft > 0) { markLeft--; ghost(e); }
        if (it.beg) extra.push({ at: t + 900, it: { ask: it.beg } });          // 부탁은 꼭 식 하나를 달고 온다
        return true;
      }
      function place(e) { e.el.style.transform = 'translate3d(' + Math.round(e.x) + 'px,' + Math.round(e.y) + 'px,0)'; }
      function live() { return ens.filter(function (e) { return !e.dead; }); }
      function lm() { return ens.filter(function (e) { return !e.dead && !e.ask; }); }      // 받아칠 식(부탁 쪽지는 뺀다)
      function open() {           // 지금 받아칠 수 있는 식
        return lm();
      }
      function ghost(e) {         // 도움: 답의 모양(또는 실마리)을 식 아래에 보여 준다
        if (e.ghosted || e.dead || e.ask) return; e.ghosted = true;
        var c = e.card, g = document.createElement('div'); g.className = 'eng1';
        if (c.k === 'o' && !e.hint) { var hb = e.el.querySelector('.ob.' + (c.ok ? 'o' : 'x')); if (hb) hb.classList.add('hint'); else e.ghosted = false; return; }   // 가리기: 눌러야 할 쪽이 깜박인다
        if (e.hint) g.innerHTML = MX.html(e.hint);
        else if (c.k === 's') g.innerHTML = '<span class="gfx">' + svgPath(c.pat, 64, 26, 'eng on') + '<span>' + arrows(c.pat) + '</span></span>';
        else if (c.k === 'c') g.innerHTML = '<span class="gsg">' + (c.rel === '<' ? '&lt;' : c.rel === '>' ? '&gt;' : '=') + '</span>';
        else g.innerHTML = c.h ? MX.html(c.h) : '';
        if (!g.innerHTML) { e.ghosted = false; return; }
        var h0 = e.h, w0 = e.w; e.el.querySelector('.enb').appendChild(g); fitLine(g, .7); e.h = e.el.offsetHeight; e.w = e.el.offsetWidth;
        /* 실마리가 붙어 넓어질 때. 그대로 두면 오른쪽 줄의 식은 화면 밖으로 넓어지고, 나란히 오는 식은 서로를 덮는다.
           ① 같은 높이에 옆 식이 서 있으면 그 사이만 쓴다(모자라면 실마리가 낱말 사이에서 줄을 바꿔 위로 길어진다). 줄 하나에 안 들어가는 수식이면 넓어지게 둔다.
           ② 제 줄의 가운데에 다시 세우고 화면 안으로 붙잡는다. 옆줄로 옮겨 가던 식은 가는 곳만 고친다. */
        if (e.w !== w0) {
          var top = Math.max(58, e.y - Math.max(0, e.h - h0)), bot = e.y + h0, cx = e.x + w0 / 2, L = 6, R = W - 6;
          ens.forEach(function (q) { if (q === e || q.dead || q.y + q.h + 6 <= top || q.y >= bot + 6) return; if (q.x + q.w / 2 < cx) L = Math.max(L, q.x + q.w + 8); else R = Math.min(R, q.x - 8); });
          if (e.w > R - L) {
            e.el.style.maxWidth = Math.max(w0, Math.floor(R - L)) + 'px'; g.style.fontSize = '';
            if (!fitLine(g, .76)) { e.el.style.maxWidth = ''; g.style.fontSize = ''; fitLine(g, .7); }      // 좁힌 칸에서는 글자를 9.5px 아래로 줄이지 않는다(그래도 안 들어가면 넓어지게 둔다)
            e.h = e.el.offsetHeight; e.w = e.el.offsetWidth;
          }
          var still = e.tx == null || Math.abs(e.tx - e.x) <= .5, nx = Math.max(6, Math.min(W - e.w - 6, Math.max(L, Math.min(R - e.w, laneX(e.lane, e.w)))));
          e.tx = nx; e.x = still ? nx : Math.max(6, Math.min(W - e.w - 6, e.x));
        }
        /* 실마리가 붙어 키가 커져도 책상까지 남은 길은 그대로 둔다(위로 자란다). 다만 바로 위에 선 식들이 비켜 설 자리(맨 위 58px 아래)는 남긴다. 그만큼은 아래로 자란다. */
        if (e.h > h0) {
          var ny = Math.max(58, e.y - (e.h - h0)), need = 58;
          ens.forEach(function (q) { if (q === e || q.dead || q.y >= e.y || q.y + q.h + 6 <= ny || !(e.x < q.x + q.w + 6 && q.x < e.x + e.w + 6)) return; need += q.h + 6; });
          e.y = Math.min(e.y, Math.max(ny, need));
        }
      }

      // ── 괴물의 버릇: 움직임 ──
      function setLamp(e) { if (lampE && lampE.el) lampE.el.classList.remove('lit'); lampE = e; lampAt = t; if (e) e.el.classList.add('lit'); }
      function hopLane(e, y0) {   // 옆줄로 한 칸. 옮겨 갈 자리에 다른 식이 있으면 가지 않는다
        if (y0 == null) y0 = e.y;
        var opts = e.lane === 1 ? (Math.random() < .5 ? [0, 2] : [2, 0]) : [1];
        for (var i = 0; i < opts.length; i++) {
          var nl = opts[i], nx = laneX(nl, e.w);
          if (!ens.some(function (q) { return q !== e && !q.dead && q.y < y0 + e.h + 10 && y0 < q.y + q.h + 10 && nx < q.x + q.w + 8 && q.x < nx + e.w + 8; })) { e.lane = nl; e.tx = nx; return true; }
        }
        return false;
      }
      function kniTab(e) { var tb = e.el.querySelector('.gt.kni'); if (tb) { tb.textContent = e.row >= 3 ? '체크' : e.armor ? '기사 · 2번' : '기사 · 한 번 더'; tb.classList.toggle('chk', e.row >= 3); } }
      function setRow(e) { var span = Math.max(40, H - DESK - 58 - e.h); e.ty = 58 + span * Math.min(1, e.row / 4); kniTab(e); }
      function knock(e) {         // 기사: 한 번 맞으면 식을 바꿔 한 칸 물러난다
        var c2 = e.armor; e.armor = null; e.card = c2; e.ghosted = false; e.hint = ''; e.ghostAt = 9; e.lw = fallMul(c2);
        e.el.className = e.el.className.replace(/ek-\w/, 'ek-' + c2.k);
        e.enb.innerHTML = cardHtml(c2); e.exp = false; exBind(e); fitCard(e.el); e.w = e.el.offsetWidth; e.h = e.el.offsetHeight; e.x = Math.max(6, Math.min(W - e.w - 6, e.x)); e.tx = e.x; bindOx(e);
        e.row = Math.max(0, e.row - 1); e.kt = 0; setRow(e);
        e.el.classList.add('jolt'); setTimeout(function () { e.el.classList.remove('jolt'); }, 260);
        banner('한 번 더!', 'sky'); gev('armor', 1);
      }
      /* 공(슛): 「공」 식을 받아치면 농구공이 튀어나와 책상 위에서 통통 튄다. 가장 높이 뜬 순간(속도가 0 이 되는 때)에 공을 누르면 슛.
         공은 식이 없는 자리에서만 튄다(식의 글을 가리지 않는다): 자리마다 책상 위로 빈 높이를 재어 넓게 빈 곳으로 옮겨 가고, 튀는 높이도 그 안으로 맞춘다.
         튀는 동안과 책상 띠에 있을 때만 식보다 앞에 그리고(fr), 날아가거나 굴러갈 때, 그리고 식과 겹치는 동안에는 식의 뒤로 지나간다(식의 글은 언제나 보인다).
         앞이라고 해도 식과 책상 띠의 바로 위까지다: 알림 글 · 옆 사람의 말 · 콤보 글은 언제나 공보다 위에 그려진다.
         튀어 오를 자리가 없으면(아래가 식으로 꽉 찼을 때) 책상 띠의 오른쪽 끝으로 내려가 기다린다. 책상 띠에는 식이 오지 않는다.
         한 공에 누를 기회는 한 번. 네 번 튀는 동안 누르지 않으면 굴러가 버린다(벌은 없다). 공이 있는 동안에는 물결이 끝나지 않는다. */
      function ballFree(x) {      // 그 자리에서 공이 오를 수 있는 높이. 식은 공이 한 번 튀는 사이에도 조금 내려오므로 그만큼 덜어 둔다
        if (env.DEV && window.__wlow) return -99;      // 시험: 자리가 없는 것으로 친다
        var top = 58; live().forEach(function (q) { if (q.x < x + BR + 10 && x - BR - 10 < q.x + q.w) top = Math.max(top, q.y + q.h); });
        return (H - DESK) - top - 2 * BR - 28 - (BALL && BALL.tp ? 20 : 0);      // 그 판의 첫 공은 「지금!」 글이 들어갈 만큼 더 비워 둔다
      }
      function ballIn(x, w, h) {  // 새 식이 설 자리가 튀고 있는 공의 길과 겹치는가. 겹치면 그 줄에는 세우지 않는다(세로가 짧은 화면에서는 키 큰 식이 공 위에 새로 서서, 공이 그 식의 글을 가렸다)
        var b = BALL; if (!b || b.ph !== 'up') return false;
        return x < Math.max(b.x, b.tx) + BR + 10 && Math.min(b.x, b.tx) - BR - 10 < x + w && 58 + h + 28 > H - DESK - 2 * BR - b.h - (b.tp ? 20 : 0);
      }
      function ballSpot(x0) {     // 지금 자리가 넉넉하면 그대로, 아니면 가장 넓게 빈 자리(비슷하면 가까운 쪽)
        var best = x0, bf = ballFree(x0), i, x, f; if (bf >= 96) return { x: x0, f: bf };
        for (i = 0; i < 8; i++) { x = W * (.08 + .12 * i); f = Math.min(110, ballFree(x)); if (f > bf + 8 || (f > bf - 8 && f >= 96 && Math.abs(x - x0) < Math.abs(best - x0))) { bf = Math.max(bf, f); best = x; } }
        return { x: best, f: bf };
      }
      function ballPut() {
        var b = BALL, fy = H - DESK - BR, k = Math.max(.4, Math.min(1, 1 - (fy - b.y) / 160)), inDesk = b.y > fy + 1;
        b.el.style.transform = 'translate3d(' + (b.x - BR).toFixed(1) + 'px,' + (b.y - BR).toFixed(1) + 'px,0) rotate(' + Math.round(b.rot) + 'deg)';
        b.el.classList.toggle('fr', (b.ph === 'up' || inDesk) && !live().some(function (q) { return b.x + BR + 2 > q.x && b.x - BR - 2 < q.x + q.w && b.y + BR + 2 > q.y && b.y - BR - 2 < q.y + q.h; })); fld.classList.toggle('bw', inDesk);
        if (b.tp) b.tp.style.opacity = b.ph === 'up' && b.hi >= b.h * BWIN ? 1 : 0;
        b.sh.style.transform = 'translate3d(' + (b.x - BR).toFixed(1) + 'px,' + (H - DESK - 4) + 'px,0) scale(' + k.toFixed(2) + ',1)'; b.sh.style.opacity = b.ph === 'in' || b.ph === 'up' ? (.5 * k).toFixed(2) : 0;
      }
      function ballEnd() { if (!BALL) return; BALL.el.remove(); BALL.sh.remove(); if (BALL.tp) BALL.tp.remove(); BALL = null; fld.classList.remove('bw'); if (ballQ.length && !ended) ballNew(ballQ.shift()); }
      function ballNew(at) {
        var el = document.createElement('i'), sh = document.createElement('i'); el.className = 'gball'; sh.className = 'gbsh'; fld.appendChild(sh); fld.appendChild(el);
        BALL = { el: el, sh: sh, tp: null, x: at[0], y: at[1], x0: at[0], y0: at[1], tx: ballSpot(at[0]).x, ph: 'in', t: 0, n: 0, low: 0, h: 0, hi: 0, P: 1, rot: 0, dir: 1, gx: 0, gy: 0, off: 0 };
        if (!GS.btip) { GS.btip = 1; var tp = document.createElement('b'); tp.className = 'gbnow'; tp.textContent = '지금!'; fld.appendChild(tp); BALL.tp = tp; }      // 그 판의 첫 공: 가장 높이 뜬 동안 공 위에 「지금!」
        var wh = $('#wvwh', box); if (wh && wh.classList.contains('on') && o.note && wh.textContent.indexOf(o.note) >= 0) { wh.classList.remove('on'); fld.classList.remove('say'); clearTimeout(whisper.tm); }      // 물결 첫머리의 알림(괴물의 말과 버릇 한 줄)이 아직 떠 있으면 물린다: 공이 튀는 자리가 바로 그 글 자리다
        gev('ball', 0); ballPut();
      }
      function dropBall(e) { var at = [Math.max(BR + 8, Math.min(W - BR - 8, e.x + e.w / 2)), Math.min(H - DESK - BR, e.y + e.h / 2)]; if (BALL) ballQ.push(at); else ballNew(at); }
      function comboBox() {      // 콤보 글이 서는 칸(글이 없으면 null): 말풍선이 뜨거나 공이 책상 띠에 있으면 띠 위로 올라와 있다
        var cb = $('#wvcombo', box), lift; if (!cb || !cb.textContent) return null;
        lift = fld.classList.contains('bw') || $('#wvsay', box).classList.contains('on') ? 46 : 7;
        return { x: W - 12 - cb.offsetWidth - 4, y: H - lift - cb.offsetHeight - 2, b: H - lift + 2 };
      }
      function seen() {      // 글이 피할 식: 살아 있는 식과, 책상에 닿아 답을 보여 주고 있는 식(죽은 식이지만 사라질 때까지 화면에 남는다)
        lstay = lstay.filter(function (q) { return q.el.parentNode && !q.el.classList.contains('gone'); });
        return live().concat(lstay);
      }
      function btagFree(cx, cy, w, th, cr, up) {      // 그 칸에 콤보 글도 식도 없는가(up: 글이 떠오를 길까지 볼 높이)
        if (cr && cx + w > cr.x && cy > cr.y && cy - th - up < cr.b) return false;
        return !seen().some(function (q) { return cx + w > q.x && cx - w < q.x + q.w && cy > q.y && cy - th - up < q.y + q.h; });
      }
      function btagOk(cx, cy, w, th, cr) { return Math.abs(cx - BALL.x) >= BR + w - 2 && btagFree(cx, cy, w, th, cr, 16); }      // 공 옆자리에 글을 세워도 되는가: 공 위에 얹히지 않고, 콤보 글 · 식과 겹치지 않는다(글은 떠오르면서 흐려지므로 위로 16 만큼 더 본다)
      function btagYield() {      // 떠 있는 글의 자리에 나중에 식이나 콤보 글이 들어오면 글이 비킨다(글보다 식과 콤보 글이 먼저다)
        if (!btags.length) return;
        var now = performance.now(), cr = comboBox();
        btags = btags.filter(function (g) {
          var u = (now - g.at) / 900; if (u >= 1 || !g.el.parentNode) return false;
          if (btagFree(g.x, g.y - 24 * u, g.w, g.th, cr, 0)) return true;
          if (env.DEV) (window.__byield = window.__byield || []).push({ txt: g.el.textContent, why: btagFree(g.x, g.y - 24 * u, g.w, g.th, null, 0) ? 'combo' : 'card', t: Math.round(t), u: +u.toFixed(2) });      // 시험: 비킨 글과 까닭
          g.el.remove(); return false;
        });
      }
      function btag(txt, high, side) {      // 공이 튀는 자리에 뜨는 글: side 면 공의 옆 바닥(통!), 아니면 공 위(high 면 공이 가장 높이 뜨는 곳 바로 아래). 조금만 떠오르고(식 쪽으로 올라가지 않게), 가장자리에서도 잘리지 않게 폭을 재어 놓는다
        var d = document.createElement('div'), w, th, fy = H - DESK - BR, sd = !side ? 0 : BALL.tx > BALL.x + 10 ? -1 : BALL.tx < BALL.x - 10 ? 1 : BALL.x < W - 70 ? 1 : -1, od = BALL.dir > 0 ? -1 : 1, x = 0, y, i, c, cx, cr, hy, cand, ok = false;
        d.className = 'wvgt lo bt'; d.textContent = txt; fld.appendChild(d); w = d.offsetWidth / 2 + 4; th = d.offsetHeight;
        y = side ? fy + 6 : Math.min(fy - BR - 4, high ? fy - BALL.h - BR + 44 : fy); cr = comboBox();
        if (side) { hy = Math.min(fy - BR - 4, cr ? cr.y : H); cand = [[sd, y], [-sd, y], [sd, hy], [-sd, hy]]; }      // 옆에 뜨는 글이 설 자리: 공이 옮겨 가지 않는 쪽의 바닥 → 반대쪽 바닥 → 조금 위
        else { if (cr && Math.max(w, Math.min(W - w, BALL.x)) + w > cr.x && y > cr.y) y = cr.y; cand = [[0, y], [od, fy + 6], [-od, fy + 6]]; }      // 공 위에 뜨는 글: 공 위(콤보 글 바로 위까지만 내려온다) → 공이 떠나는 반대쪽 바닥 → 그 반대쪽
        for (i = 0; i < cand.length && !ok; i++) {      // 콤보 글이나 식과 겹치는 자리는 건너뛴다
          c = cand[i]; cx = Math.max(w, Math.min(W - w, BALL.x + c[0] * (BR + w + 2)));
          if (c[0] ? btagOk(cx, c[1], w, th, cr) : btagFree(cx, c[1], w, th, cr, 16)) { x = cx; y = c[1]; ok = true; }
        }
        if (!ok) { d.remove(); return; }      // 설 자리가 없으면 띄우지 않는다
        d.style.left = x.toFixed(0) + 'px'; d.style.top = y.toFixed(0) + 'px'; btags.push({ el: d, x: x, y: y, w: w, th: th, at: performance.now() }); setTimeout(function () { d.remove(); }, 900);
      }
      function ballTouch() {      // 책상에 닿았다: 다음에 튀어 오를 자리와 높이를 정한다. 자리가 없으면 책상 띠의 오른쪽 끝에서 기다린다(그동안은 슛을 못 한다)
        var b = BALL, sp = ballSpot(b.x), h = Math.min(96, sp.f), fy = H - DESK - BR;
        b.t = 0;
        if (h < 40) { if (++b.low > 6) return ballRoll(); b.ph = 'low'; b.tx = W - BR - 10; b.h = 0; b.hi = 0; b.P = 380; b.el.classList.remove('top'); return; }
        else {
          if (b.n >= 4) return ballRoll(); b.off = b.y - fy; b.y = fy; b.tx = sp.x; b.n++; b.ph = 'up'; if (b.n === 1) btag('통!', false, true);
          if (b.tp) { var tw = b.tp.offsetWidth / 2 + 4; b.tp.style.left = Math.max(tw, Math.min(W - tw, sp.x)).toFixed(0) + 'px'; b.tp.style.top = (fy - h - BR - 5).toFixed(0) + 'px'; }
        }
        b.h = h; b.hi = 0; b.P = 2 * Math.sqrt(2 * h / .00075); SND.sfx('pop', .5, .6);
      }
      function ballRoll() { var b = BALL; b.ph = 'roll'; b.t = 0; b.dir = b.x < W / 2 ? -1 : 1; b.el.classList.remove('top'); gev('roll', 0); btag('넘겼다'); }
      function ballStep(dt) {
        var b = BALL, fy = H - DESK - BR, u;
        b.t += dt;
        if (b.ph === 'in') { u = Math.min(1, b.t / 320); b.x = b.x0 + (b.tx - b.x0) * u; b.y = b.y0 + (fy - b.y0) * u * u; b.rot += dt * .5; if (u >= 1) ballTouch(); }
        else if (b.ph === 'up') {
          u = Math.min(1, b.t / b.P); b.hi = b.h * (1 - (2 * u - 1) * (2 * u - 1)); b.off *= Math.max(0, 1 - dt / 90); b.y = fy - b.hi + b.off; b.x += (b.tx - b.x) * Math.min(1, dt / 130); b.rot += dt * .25;
          b.el.classList.toggle('top', b.hi >= b.h * BWIN);
          if (u >= 1) ballTouch();
        }
        else if (b.ph === 'low') { b.x += (b.tx - b.x) * Math.min(1, dt / 160); b.y += (fy + 2 * BR + 3 - b.y) * Math.min(1, dt / 90); b.rot += dt * .3 * (b.tx - b.x > 2 ? 1 : .15); if (b.t >= b.P) ballTouch(); }      // 책상 띠 안에서 기다린다
        else if (b.ph === 'shot') { u = Math.min(1, b.t / 340); b.x = b.x0 + (b.gx - b.x0) * u; b.y = b.y0 + (b.gy - b.y0) * u - 46 * Math.sin(Math.PI * u); b.rot += dt * .9; if (u >= 1) { burst(b.gx, b.gy, 18, '#f2a65c'); GS.shots = (GS.shots || 0) + 1; ballEnd(); hud(); ghit('shot', .08, '슛!'); return; } }
        else if (b.ph === 'miss') { u = Math.min(1, b.t / 520); b.x = b.x0 + b.dir * 150 * u; b.y = b.y0 - 190 * u + 150 * u * u; b.rot += dt * .9; b.el.style.opacity = (1 - u * u).toFixed(2); if (u >= 1) { ballEnd(); return; } }
        else { u = Math.min(1, b.t / 620); b.x += b.dir * dt * .22; b.rot += b.dir * dt * .6; b.el.style.opacity = (1 - u).toFixed(2); if (u >= 1) { ballEnd(); return; } }
        if (BALL) ballPut();
      }
      function shoot(tb) {        // 공을 눌렀다: 가장 높이 뜬 순간이면 슛, 아니면 빗나간다. tb: 손가락이 닿은 순간에 적어 둔 높이(자판으로 누르면 없다)
        var b = BALL; if (!b || b.ph !== 'up' || ended) return false;
        var hi = tb ? tb.hi : b.hi, h0 = tb ? tb.h : b.h, ok = hi >= h0 * BWIN, near = hi >= h0 * .7, rising = tb ? tb.rise : b.t < b.P / 2;
        b.x0 = b.x; b.y0 = b.y; b.t = 0; b.el.classList.remove('top');
        if (ok) {
          var hp = $('.mname .hp', box), fr = fld.getBoundingClientRect(), r = hp ? hp.getBoundingClientRect() : null, fill = $('#bhp', box), w = fill ? fill.getBoundingClientRect().width : 0;
          b.gx = r ? r.left - fr.left + Math.max(10, w - 6) : W / 2; b.gy = r ? r.top - fr.top + r.height / 2 : 40; b.ph = 'shot'; SND.sfx('slash', 1.15); buzz(18);
        } else { b.ph = 'miss'; b.dir = b.x < W / 2 ? 1 : -1; SND.sfx('key', .55, .8); buzz(30); gev('rim', 0); btag(near ? '거의.' : rising ? '빨랐다' : '늦었다', true); }
        ballPut(); return true;
      }
      /* 액자(하린): 「물감」 식을 받아치면 그 답만큼 액자의 빈칸이 칠해진다. 빈칸을 딱 맞게 채우면 그림이 완성되고(덤), 넘치면 그 그림은 떨어지고 새 그림이 걸린다(벌은 없다).
         물감은 두 장씩 온다. 답은 내보내는 순간에 정한다(mixUp): 지금 남은 빈칸과 화면에 남아 있는 물감의 답을 보고, 딱 맞게 채우는 길이 늘 있게 하나를 고르고, 하나는 넘치거나 모자라게 고른다.
         그래서 무엇부터 받아칠지는 답을 견주어 보아야 안다. 화면에 있는 물감의 답은 모두 다르다(같은 답 하나로 둘을 한꺼번에 칠하는 일이 없게).
         셈(CV)은 받아친 순간에 끝나고, 화면의 액자(PV)는 차례(cvq)대로 한 칸씩 따라 칠한다. 물감 방울은 식의 뒤로 지나간다(식의 글을 가리지 않는다). */
      function wet() { return PA.filter(function (q) { return !q.gone; }); }      // 아직 받아치지 않은 물감(답이 정해졌고 곧 나올 짝까지)
      function pntLeft() { var n = 0, i, q; for (i = spawned; i < N; i++) { q = o.next(i); if (q && q.pnt && q.pv == null) n++; } return n; }      // 아직 답이 정해지지 않은 물감의 수
      function anyOf(a) { return a.length ? a[Math.floor(Math.random() * a.length)] : 0; }
      function pntTab() { return '물감' + (PV && PV.st === 'on' && PV.n < ATILE ? ' · 빈칸 <b>' + (ATILE - PV.n) + '</b>' : ''); }
      function pntTabs() { ens.forEach(function (e) { if (e.dead || !e.pnt) return; var g = e.el.querySelector('.gt.pnt'); if (g) { g.innerHTML = pntTab(); g.classList.toggle('dry', !CV && !cvq.length); } }); hud(); }      // 식의 꼬리표와 이름 옆 표시에 남은 빈칸을 적는다. 더 걸릴 그림이 없으면 남은 물감은 여느 식이 된다(꼬리표만 숨긴다)
      function artOpen() {        // 새 그림의 빈칸 수를 정한다. 화면에 남은 물감(a)이 있으면 그것까지 써야 딱 맞는 수(a + 다음에 올 답)로, 센 판에서는 가끔 남은 물감을 아껴 두어야 하는 수로
        var a = wet(), V = o.nums || [], m = 0, w = false, c, x;
        if (a.length > 1) { a.sort(function (p, q) { return (q.on ? q.on.y : -1) - (p.on ? p.on.y : -1); }); m = a[1].pv; }      // 물감이 둘 넘게 떠 있으면 그 가운데 맨 아래 것이 아닌 답
        else if (pntLeft()) {
          x = a.length ? a[0].pv : 0; c = x ? V.filter(function (v) { return v !== x && v + x <= ATILE; }) : [];
          w = !!x && (!c.length || (GL > 1 && Math.random() < .35));
          m = x && !w ? x + anyOf(c) : anyOf(V.filter(function (v) { return v > 2 && v !== x; })) || anyOf(V);
        }
        if (m) { CV = { M: m, R: m, wait: w }; cvq.push({ k: 'open', M: m }); } else { CV = null; cvq.push({ k: 'end' }); }
      }
      function dye(it, v) {       // 답이 v 인 식을 싣는다. 그런 식을 못 찾으면 물감이 아닌 여느 식으로 둔다
        var x = v && o.mix ? o.mix(v, mixG) : null; if (!x) { it.pnt = 0; return false; }
        it.pv = v; it.card = x.card; it.ghostAt = x.ghostAt; it.hint = x.hint; mixG.push(x.card.gid); return true;
      }
      function mixUp(it) {
        var nb = o.next(spawned + 1), two = !!(spawned + 1 < N && nb && nb.pnt === it.pnt && nb.pv == null), V = o.nums || [], R = CV ? CV.R : 0, a = wet().map(function (q) { return q.pv; }), need, f = 0, d = 0, i, c, nd, best;
        function can(v) { return V.indexOf(v) >= 0 && a.indexOf(v) < 0; }
        need = a.map(function (v) { return R - v; }); if (CV && CV.wait) need.unshift(R); else need.push(R);
        if (R && a.indexOf(R) < 0) {
          f = need.filter(can)[0] || 0;
          if (!f && two) { c = V.filter(function (v) { return can(v) && can(R - v) && v !== R - v; }); f = anyOf(c); d = f ? R - f : 0; }      // 하나로는 채울 수 없는 큰 빈칸: 둘을 다 써야 딱 맞게
        }
        if (two && !d) {
          c = V.filter(function (v) { return can(v) && v !== f && v !== R && v + f !== R && a.every(function (x) { return v + x !== R; }); });
          if (!c.length) c = V.filter(function (v) { return can(v) && v !== f; });
          c = c.map(function (v) { return { v: v, s: Math.abs(v - (f || v)) + (v > 7 ? 1.5 : 0) + (v > R ? 0 : 1) + Math.random() * 3 }; }).sort(function (p, q) { return p.s - q.s; });      // 맞는 답과 가깝고, 빈칸보다 큰 쪽을 먼저(먼저 받아치면 넘친다)
          d = c.length ? c[0].v : 0;
        }
        if (!f) { f = d; d = 0; if (two) d = anyOf(V.filter(function (v) { return can(v) && v !== f; })); }
        if (!two) { if (dye(it, f || anyOf(V.filter(can)))) PA.push(it); return; }
        c = Math.random() < .7 ? [d, f] : [f, d];      // 맞는 쪽은 열에 일곱은 나중에(위에) 온다: 아래부터 치기만 해서는 채워지지 않는다
        for (i = 0; i < 4; i++) {
          if (i) { mixG.length = Math.max(0, mixG.length - 2); it.pnt = nb.pnt = it.pnt || nb.pnt; }
          var ok = [dye(it, c[0]), dye(nb, c[1])]; if (!ok[0] || !ok[1]) break;
          nd = depthFor(hOf(it), hOf(nb)); if (!best || nd < best.nd) best = { nd: nd, a: [it.card, it.ghostAt, it.hint], b: [nb.card, nb.ghostAt, nb.hint] };
          if (nd <= ROOM) break; gfit.mix++;
        }
        if (best && it.pnt && nb.pnt) { it.card = best.a[0]; it.ghostAt = best.a[1]; it.hint = best.a[2]; nb.card = best.b[0]; nb.ghostAt = best.b[1]; nb.hint = best.b[2]; it.lwm = nb.lwm = Math.max(fallMul(it.card), fallMul(nb.card)); gfit.need.push(Math.round(best.nd * 100) / 100); }
        if (it.pnt) PA.push(it); if (nb.pnt) PA.push(nb);
      }
      function pour(e) {          // 물감 식을 받아쳤다
        var v = e.pv, R; e.pnt.gone = 1; if (!CV) return; R = CV.R; cvFlush();
        cvq.push({ k: 'fill', n: Math.min(v, R), x: e.x + e.w / 2, y: e.y + e.h / 2 });
        if (v < R) { CV.R -= v; gev('fill', v); return; }
        if (v === R) GS.arts = (GS.arts || 0) + 1; else gev('over', v - R);
        CV = null; cvq.push({ k: v === R ? 'done' : 'over' }); artOpen();
      }
      // 화면의 액자
      function artNext() { var A = o.arts || [], i; if (!A.length) return null; if (!GS.aq || !GS.aq.length) { GS.aq = A.map(function (x, k) { return k; }); for (i = GS.aq.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), x = GS.aq[i]; GS.aq[i] = GS.aq[j]; GS.aq[j] = x; } } return A[GS.aq.shift()]; }
      function artPx(x, y) { var A = PV && PV.art; return A ? A.p[A.m[y].charAt(x)] || '#888' : '#6a8fd8'; }
      function artDraw() {
        if (!cvEl) return; var c = cvEl.getContext('2d'), i, x, y, ax, ay, u = 10, T4 = 4;
        c.clearRect(0, 0, 160, 120); if (!PV) return;
        for (i = 0; i < ATILE; i++) {
          ax = i % ACOL * T4; ay = Math.floor(i / ACOL) * T4;
          if (i < PV.n) for (y = 0; y < T4; y++) for (x = 0; x < T4; x++) { c.fillStyle = artPx(ax + x, ay + y); c.fillRect((ax + x) * u, (ay + y) * u, u, u); }
          else { c.fillStyle = '#fbf8ee'; c.fillRect(ax * u, ay * u, 40, 40); c.fillStyle = '#b9b19a'; c.fillRect(ax * u, ay * u, 40, 2); c.fillRect(ax * u, ay * u, 2, 40); c.fillRect(ax * u + 38, ay * u, 2, 40); c.fillRect(ax * u, ay * u + 38, 40, 2); }
        }
        if (PV.st === 'fin') return;
        [[1, 1, 1], [2, 1, 0], [1, 2, 0], [2, 2, 0], [5, 1, 1], [6, 1, 0], [5, 2, 0], [6, 2, 0], [3, 4, 0], [4, 4, 0]].forEach(function (q) { c.fillStyle = q[2] ? '#f4f1e6' : '#1d1a22'; c.fillRect(q[0] * 20, q[1] * 20, 20, 20); });      // 괴물의 얼굴(그림이 완성되면 사라진다)
      }
      function drops(q) {         // 받아친 자리에서 물감 방울이 빈칸으로 날아간다
        if (!cvEl || !monP) return; var fr = fld.getBoundingClientRect(), r = cvEl.getBoundingClientRect(), i, k, d, c;
        for (i = 0; i < q.n; i++) {
          k = PV.n + i; c = [k % ACOL, Math.floor(k / ACOL)]; d = document.createElement('i'); d.className = 'gdrop'; d.style.background = artPx(c[0] * 4 + 1, c[1] * 4 + 2);
          d.style.transform = 'translate3d(' + (q.x - 5 + (i % 3 - 1) * 9).toFixed(0) + 'px,' + (q.y - 5 + (i % 2) * 8).toFixed(0) + 'px,0)'; d.style.transitionDelay = i * 55 + 'ms,' + (i * 55 + 200) + 'ms'; fld.insertBefore(d, layer); void d.offsetWidth;
          d.style.transform = 'translate3d(' + (r.left - fr.left + r.width * (c[0] + .5) / ACOL - 5).toFixed(0) + 'px,' + (r.top - fr.top + r.height * (c[1] + .5) / 3 - 5).toFixed(0) + 'px,0)'; d.style.opacity = 0;
          (function (x, ms) { setTimeout(function () { x.remove(); }, ms); })(d, 330 + i * 55);
        }
      }
      function cvDo(q, quick) {
        if (q.k === 'open') { PV = { art: artNext(), n: ATILE - q.M, st: 'on' }; if (cvEl) cvEl.classList.remove('off'); if (monP) monP.classList.remove('fin'); artDraw(); pntTabs(); }
        else if (q.k === 'fill') { if (PV) { PV.n = Math.min(ATILE, PV.n + q.n); q.n = 0; artDraw(); pntTabs(); } }
        else if (q.k === 'done') { if (PV) PV.st = 'fin'; if (monP) monP.classList.add('fin'); artDraw(); ghit('art', .05, '완성!'); pntTabs(); cvT = quick ? 0 : 950; }
        else if (q.k === 'over') { if (PV) PV.st = 'bad'; if (cvEl) cvEl.classList.add('off'); banner('넘쳤다', 'bad'); SND.sfx('key', .55, .8); buzz(24); pntTabs(); cvT = quick ? 0 : 560; }
        else { if (PV && PV.st !== 'fin') { PV = null; artDraw(); } pntTabs(); }      // 더 걸 그림이 없다: 완성한 그림은 물결이 끝날 때까지 걸어 둔다
      }
      function cvFlush() { cvT = 0; while (cvq.length) cvDo(cvq.shift(), true); }      // 앞의 것을 다 그리기 전에 또 받아쳤으면 남은 것을 한꺼번에 그린다
      function cvStep(dt) {
        if (cvT > 0) { cvT -= dt; if (cvT > 0) return; }
        if (!cvq.length) return;
        var q = cvq[0]; if (q.k !== 'fill') { cvq.shift(); cvDo(q); return; }
        if (!q.go) { q.go = 1; q.i = 0; drops(q); cvT = 230; return; }
        if (PV) { PV.n = Math.min(ATILE, PV.n + 1); SND.sfx('tick', Math.pow(2, Math.min(11, q.i++) / 12), .7); artDraw(); pntTabs(); }
        if (--q.n <= 0) cvq.shift(); cvT = 55;
      }
      function leave(e) {         // 문: 책상까지 오지 않고 가 버린다
        e.dead = true; var el = e.el; el.style.transition = 'transform .5s ease-in, opacity .5s'; e.x += (e.x + e.w / 2 < W / 2 ? -1 : 1) * 120; place(e); el.style.opacity = 0; setTimeout(function () { el.remove(); }, 520);
        if (frozen === e) { frozen = null; tip(''); } banner('문이 가 버렸다', 'bad'); gev('gone', 0);
      }
      function refuse(e) {        // 부탁 쪽지를 거절한다. 값이 없는 식이면 잘 거절한 것이고, 값이 있는 식이면 풀어 줄 수 있던 부탁이다
        if (ended || e.dead) return;
        e.dead = true; var el = e.el, dir = e.x + e.w / 2 < W / 2 ? -1 : 1; el.style.transition = 'transform .36s ease-in, opacity .36s'; el.style.transform = 'translate3d(' + Math.round(e.x + dir * 190) + 'px,' + Math.round(e.y - 26) + 'px,0) rotate(' + dir * 16 + 'deg)'; el.style.opacity = 0; setTimeout(function () { el.remove(); }, 380);
        burst(e.x + e.w / 2, e.y + e.h / 2, 10, '#fffbe9'); askHold = t + 1000;
        why(e, e.rq.a != null);
        if (e.rq.a == null) { yes(); SND.sfx('slash', 1.1, .55); GS.no = (GS.no || 0) + 1; hud(); ghit('no', .04, '거절!', 'sky'); }
        else { SND.sfx('miss', .9, .7); gheal('nay', .04, '들어줄 수 있었다'); }
      }
      function granted(e) {       // 부탁 쪽지가 책상에 닿았다. 하트는 줄지 않지만 괴물이 자란다(값이 없는 식이면 들어준 셈, 값이 있는 식이면 밀린 셈)
        e.dead = true; askHold = t + 1000; var el = e.el; el.classList.add('gone'); setTimeout(function () { el.remove(); }, 320); SND.sfx('miss', .8, .6); gheal('grant', .04, e.rq.a == null ? '또 들어줬다' : '부탁이 밀렸다'); why(e, true);
      }
      function accept(e) {        // 값이 있는 부탁을 답을 쳐서 풀어 주었다
        e.dead = true; askHold = t + 1000; var el = e.el; e.enb.style.opacity = ''; el.classList.add('pop'); setTimeout(function () { el.remove(); }, 380);
        burst(e.x + e.w / 2, e.y + e.h / 2, 12, '#fffbe9'); if (!sameHit) yes(); GS.no = (GS.no || 0) + 1; hud(); ghit('yes', .04, '들어줬다!');
      }
      function why(e, bad) {      // 부탁을 가린 뒤: 그 식의 값, 또는 값이 없는 까닭을 한 줄로. 식이 내려오지 않는 책상 띠(붉은 줄 아래)에 띄운다
        if (!e.rq.why) return;
        if (whyEl) whyEl.remove();
        var sy = $('#wvsay', box); if (sy) sy.classList.remove('on'); sayUntil = 0;      // 같은 띠에 뜨는 말풍선은 까닭 글이 떠 있는 동안 비킨다(그 사이의 말은 까닭 글이 사라진 뒤에 한다)
        var d = whyEl = document.createElement('div'); d.className = 'wvgt why' + (bad ? ' bad' : ''); d.innerHTML = MX.html(MX.pol ? MX.pol(e.rq.why, true) : e.rq.why); fld.appendChild(d);
        if (d.offsetHeight > DESK) d.classList.add('sm');      // 좁은 화면에서 두 줄이 되는 긴 까닭은 글자를 줄여 한 줄로
        d.style.left = W / 2 + 'px'; d.style.top = H - DESK / 2 + 1 + 'px'; fld.classList.add('wy');      // wy: 같은 띠 오른쪽의 콤보 수는 그동안 숨긴다(긴 까닭 글 뒤로 삐져나온다)
        setTimeout(function () {
          d.remove(); if (whyEl !== d) return; whyEl = null; fld.classList.remove('wy');
          if (sayLater && !dead && !ended) { var q = sayLater; sayLater = null; say(q[0], q[1]); } else sayLater = null;
        }, 2100);
      }
      function keyHit(e) {        // 자물쇠: 「열쇠」 셋 가운데 처음 받아친 것이 맞는 열쇠(답이 가장 큰 것)인가
        var rest = live().filter(function (q) { return q.key && q !== e; });
        if (e.kfit) {             // 맞는 열쇠: 자물쇠가 열리고, 남은 열쇠는 풀 것 없이 사라진다
          kst = 1; locked = false;
          rest.forEach(function (q) { q.dead = true; q.enb.style.opacity = ''; q.el.classList.add('pop'); var el = q.el; setTimeout(function () { el.remove(); }, 380); burst(q.x + q.w / 2, q.y + q.h / 2, 10, '#f2d45c'); if (frozen === q) { frozen = null; tip(''); } if (stealE === q) stealE = null; });
          ghit('key', .1, '철컥! 열렸다');
        } else {                  // 맞지 않는 열쇠: 이번 물결에는 열리지 않는다. 남은 열쇠는 여느 식이 되고, 어느 쪽이 맞았는지 알려 준다
          kst = 2; banner('헛돌았다', 'bad'); SND.sfx('key', .55, .8); buzz(30); gev('jam', 0);
          rest.forEach(function (q) { q.el.classList.add('dud'); if (q.kfit) { var g = q.el.querySelector('.gt.kyc'); if (g) g.textContent = '맞는 열쇠였다'; q.el.classList.add('jolt'); setTimeout(function () { q.el.classList.remove('jolt'); }, 260); } });
        }
        hud();
      }
      function stolen(e) {        // 벨트가 끌고 갔다: 하트는 줄지 않지만 괴물이 자라고, 그 식은 놓친 것으로 남는다. 식이 괴물 쪽으로 밀려 올라가며 사라진다
        e.dead = true; steals++; stealE = null; combo = 0; fever = false; fld.classList.remove('fev'); missed.push(e.card);
        var cb = $('#wvcombo', box); cb.textContent = ''; cb.classList.remove('fever');
        var el = e.el; el.classList.add('gone'); el.style.transition = 'transform .42s cubic-bezier(.6,0,.9,.5),opacity .42s'; el.style.transform = 'translate3d(' + Math.round(e.x) + 'px,40px,0)'; setTimeout(function () { el.remove(); }, 440); burst(e.x + e.w / 2, e.y + e.h / 2, 12, '#8d8ab8');
        if (frozen === e) { frozen = null; tip(''); } SND.sfx('miss'); buzz(30); hud(); gheal('steal', .03, '벨트에 끌려갔다'); if (o.onSteal) o.onSteal(e.card);
      }

      // ── 받아침 ──
      /* 정답 소리: 짧은 앞 음과 네 음 위의 밝은 음(sfx.py 의 yes0·yes1). root 는 지금 음(반음 수, 0 = 도). 함께 나는 반짝임(multi·combo·fever)도 이 음 위의 화음이 되게 맞춘다. */
      function yes() { SND.sfx(root < 7 ? 'yes0' : 'yes1', Math.pow(2, (root < 7 ? root : root - 7) / 12)); }
      function chord(up) { return Math.pow(2, ((root > 6 ? root - 12 : root) + up) / 12); }
      function burst(x, y, n, col) { for (var i = 0; i < n; i++) { var a = Math.random() * 6.283, s = 40 + Math.random() * 190; parts.push({ x: x, y: y, vx: Math.cos(a) * s, vy: Math.sin(a) * s - 60, life: 380 + Math.random() * 320, t: 0, c: col, z: 2 + Math.random() * 3 }); } }
      function killAll(list, how) {
        var n = 0, done = [];
        list.forEach(function (e) {
          if (e.dead) return;
          var card = e.card, stay = !!e.armor, mul = 1, tag = '';
          n++; kills++; combo++; best = Math.max(best, combo); frSum += e.fr; if (e.fr >= .7) close++;
          var clean = !e.ghosted && !e.tut && !e.exp; if (!clean) helped++;
          if (!stay) {          // 괴물의 버릇: 이 한 번에 붙는 덤
            if (GM === 'lamp' && e === lampE) { mul = 3; tag = '온 에어!'; }
            else if (GM === 'record' && recBest && e.age < recBest) { mul = 3; tag = '신기록!'; }
            else if (GM === 'peek' && peekOn && !e.tut) { mul = 3; tag = '빈틈!'; }
            else if (e.shadow) { mul = 2; tag = '떼어 냈다!'; }
            else if (e.kn) { mul = 3; tag = '쓰러뜨렸다!'; }
            else if (stealE === e) tag = '먼저!';               // 벨트에 올라간 식을 먼저 쳤다(덤은 없다: 늦게 치는 버릇이 들지 않게)
            if (GM === 'record' && !e.tut && (!recBest || e.age < recBest)) recBest = e.age;
            if (GM === 'stars') { var st = { x: e.x + e.w / 2, y: e.y + e.h / 2, t: t }; if (lastStar && t - lastStar.t <= 3000) { links.push({ a: lastStar, b: st }); chain++; mul = 2; tag = '같이!'; } else chain = 1; stars.push(st); lastStar = st; }
          }
          burst(e.x + e.w / 2, e.y + e.h / 2, 14, card.k === 'v' ? '#f2d45c' : card.k === 'c' ? '#7fd3f5' : card.k === 'o' ? '#6fe3a5' : '#ff9ec7');
          var dbl = dblLeft > 0; if (dbl) dblLeft--;
          var pts = 10 * (1 + Math.min(combo, 10) * .1) * (e.elite ? 2 : 1) * (dbl ? 2 : 1), d = document.createElement('div'); d.className = 'wvpt1'; d.textContent = '+' + Math.round(pts) + (dbl ? ' ×2' : '') + (mul > 1 ? ' ×' + mul : ''); d.style.left = (e.x + e.w / 2) + 'px'; d.style.top = (e.y + 4) + 'px'; fld.appendChild(d); setTimeout(function () { d.remove(); }, 700);
          if (o.onKill) o.onKill(card, { clean: clean, elite: e.elite, combo: combo, pts: Math.round(pts), tut: e.tut, dbl: dbl, mul: mul, echo: e.shadow });
          if (o.assist) gauge = Math.min(need, gauge + 1);
          if (tag) { ftag(e, tag); gev(tag, mul); gsay(); }
          if (stay) { knock(e); return; }
          e.dead = true; e.enb.style.opacity = ''; e.el.classList.add(how === 'g' ? 'cut' : 'pop'); var el = e.el; setTimeout(function () { el.remove(); }, 380);
          if (frozen === e) { frozen = null; tip(''); }
          if (e.tut) { taught(); if (fwK) { fwK = null; fwMark(); } }
          if (stealE === e) stealE = null;
          done.push(e);
        });
        if (!n) return;
        // 맞으면 언제나 같은 '디링!'(yes). 콤보가 오를수록 한 음씩 올라간다(도 레 미 파 솔 라 시 도). 그어서 받아치면 그 밑에 긋는 소리가 얇게 깔린다.
        root = SC[Math.min(SC.length - 1, Math.max(0, combo - 1))]; yes(); if (how === 'g') SND.sfx('slash', Math.pow(2, root / 12), .55); buzz(n > 1 ? 30 : 16); holdUntil = performance.now() + (n > 1 ? 95 : 55);
        if (how === 'g') graceUntil = t + 650;
        if (n > 1) { multi++; banner(n === 2 ? '더블!' : n === 3 ? '트리플!' : n + '연쇄!', 'gold'); setTimeout(function () { SND.sfx('multi', chord(0)); }, 90); }
        else if (combo === 5 || combo === 10 || (combo > 10 && combo % 10 === 0)) { banner(combo + ' COMBO', 'gold'); setTimeout(function () { SND.sfx('combo', Math.pow(2, (root - 7) / 12)); }, 120); }
        var cb = $('#wvcombo', box); cb.textContent = combo >= 2 ? combo + ' COMBO' : ''; cb.classList.toggle('fever', combo >= 5); btagYield();
        if (combo >= 5 && !fever) { fever = true; fld.classList.add('fev'); SND.sfx('fever', Math.pow(2, (root - 7) / 12)); }
        if (combo === 3 || combo === 7 || combo === 12) say('combo');
        // 괴물의 버릇: 한 번의 받아침이 끝난 뒤에 따지는 것
        var byp = {};
        done.forEach(function (e) {
          if (GM === 'echo' && !e.shadow && !e.tut) { echoN++; if (echoN === 2 || echoN === 4 || (GL > 1 && echoN === 6)) extra.push({ at: t + 1100, it: { card: e.card, shadow: true, lane: e.lane } }); }
          if (GM === 'letter') { GS.lines = (GS.lines || 0) + 1; if (GS.lines >= 3) { GS.lines = 0; ghit('letter', .08, '부쳤다!'); } }
          if (e.trio && trios[e.trio] && !e.key) { var tr = trios[e.trio]; tr.d++; if (tr.ok && tr.n >= tr.size && tr.d >= tr.n) ghit('tails', .05, '꼬리 잡았다!'); }
          if (e.key && !kst) keyHit(e);
          if (e.door) ghit('door', .08, '문을 붙잡았다!');
          if (e.ball) dropBall(e);
          if (e.pnt) pour(e);
          if (e.pair) (byp[e.pair] = byp[e.pair] || []).push(e);
        });
        Object.keys(byp).forEach(function (p) { if (byp[p].length > 1) ghit('twin', .04, '덮었다!'); });
        if (GM) hud();
        setGauge();
      }
      function miss(label) {
        combo = 0; lockUntil = t + 420; SND.sfx('miss'); buzz(40); fever = false; fld.classList.remove('fev');
        var cb = $('#wvcombo', box); cb.textContent = ''; cb.classList.remove('fever');
        banner(label ? label + ' 빗나감' : '빗나감', 'bad');
        // 빗나가면 가장 아래 식이 한 칸 내려온다
        var l = lm().filter(function (e) { return !e.tut && !e.kn; }); if (l.length) { var low = l[0]; l.forEach(function (e) { if (e.y > low.y) low = e; }); low.y += Math.min(18, H * .04); low.el.classList.add('jolt'); setTimeout(function () { low.el.classList.remove('jolt'); }, 260); }
        if (o.onMiss) o.onMiss();
      }
      function attack() {
        if (ended || t < lockUntil) return;
        var tree = field.tree(); if (!tree.length || !MG.val(tree)) { if (tree.length) { ansEl.classList.add('bad'); setTimeout(function () { ansEl.classList.remove('bad'); }, 300); field.clear(); } return; }
        var op = open(), hit = op.filter(function (e) { return e.card.k === 'v' && MG.same(tree, e.card.a); }), acc = live().filter(function (e) { return e.ask && e.rq.a != null && MG.same(tree, e.rq.a); });
        if (hit.length) killAll(hit, 'v');
        sameHit = !!hit.length; acc.forEach(accept); sameHit = false;                                                    // 값이 있는 부탁은 답을 쳐서 풀어 준다
        if (!hit.length && !acc.length && live().some(function (e) { return e.card.k === 'v' || e.ask; })) { ansEl.classList.add('bad'); setTimeout(function () { ansEl.classList.remove('bad'); }, 300); miss(''); }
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
        if (ended || e.dead || t < lockUntil) return;
        if (open().indexOf(e) < 0) return;
        if (!!val === !!e.card.ok) { killAll([e], 'o'); return; }
        if (e.tut) { SND.sfx('miss'); buzz(30); e.el.classList.add('jolt'); setTimeout(function () { e.el.classList.remove('jolt'); }, 260); banner('다시 생각해 보자', 'bad'); return; }
        land(e, true);
      }

      // ── 닿음 ──
      function land(e, wrong) {
        var blocked = shield; shield = false; fld.classList.remove('shd');
        e.dead = true; lands++; combo = 0; missed.push(e.card); fever = false; fld.classList.remove('fev');
        var cb = $('#wvcombo', box); cb.textContent = ''; cb.classList.remove('fever');
        if (stealE === e) stealE = null;
        if (e.trio && trios[e.trio]) { trios[e.trio].ok = false; trios[e.trio].d++; }
        if (GM === 'letter' && GS.lines) GS.lines = 0;
        if (e.key && e.kfit && !kst) kst = 2;             // 맞는 열쇠가 책상에 닿았다: 이번 물결에는 열 수 없다
        if (e.pnt) e.pnt.gone = 1;                        // 놓친 물감은 칠해지지 않는다(그림은 그대로)
        if (GM === 'stars') { lastStar = null; chain = 0; }
        ['gst', 'gsw', 'gpk', 'glamp'].forEach(function (k) { var x = e.el.querySelector('.' + k); if (x) x.remove(); });
        e.el.classList.remove('lit', 'stl', 'lock');
        e.el.classList.add('landed'); e.enb.style.opacity = ''; e.enb.innerHTML = cardHtml(e.card, true); fitCard(e.el); e.x = Math.max(6, Math.min(W - e.el.offsetWidth - 6, e.x)); place(e); lstay.push({ el: e.el, x: e.x, y: e.y, w: e.el.offsetWidth, h: e.el.offsetHeight });
        var el = e.el; setTimeout(function () { el.classList.add('gone'); setTimeout(function () { el.remove(); }, 300); }, 1500);
        if (blocked) { SND.sfx('assist', 1.3, .7); banner('막았다', 'sky'); }
        else { if (wrong) banner('틀렸다', 'bad'); SND.sfx('hurt'); buzz(60); var st = env.stage; if (st) { st.style.animation = 'shake .3s'; setTimeout(function () { st.style.animation = ''; }, 320); } say('hurt', true); }
        if (GM) hud();
        var alive = o.onLand ? o.onLand(e.card, { elite: e.elite, blocked: blocked, echo: e.shadow }) : true;
        if (alive === false) finish(true);
      }

      // ── 도움 ──
      function assist() {
        if (ended || !o.assist || gauge < need) return;
        gauge = o.keepHalf ? Math.floor(need / 2) : 0; setGauge(); SND.sfx('assist'); buzz(30); say('assist', true);
        var a = o.assist.type, l = lm();
        if (a === 'slow') { slowUntil = t + 6500; banner(o.assist.name, 'sky'); }
        else if (a === 'clear') { l.sort(function (p, q) { return q.y - p.y; }); l.slice(0, 2).forEach(function (e) { e.dead = true; helped++; e.enb.style.opacity = ''; e.el.classList.add('pop'); var el = e.el; setTimeout(function () { el.remove(); }, 380); burst(e.x + e.w / 2, e.y + e.h / 2, 10, '#fff'); if (frozen === e) { frozen = null; tip(''); } if (e.tut) taught(); if (stealE === e) stealE = null; if (e.trio && trios[e.trio]) trios[e.trio].d++; if (e.key && e.kfit && !kst) { kst = 2; hud(); } if (e.ball) dropBall(e); if (e.pnt) e.pnt.gone = 1; if (o.onSkip) o.onSkip(e.card); }); banner(o.assist.name, 'sky'); }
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
        var res = { kills: kills, lands: lands, best: best, helped: helped, missed: missed, multi: multi, perfect: lands === 0 && steals === 0 && kills > 0, lost: !!lost, gauge: gauge, spawned: spawned, avgFr: kills ? frSum / kills : 0, close: close, stolen: steals, gimN: gimN };   // avgFr: 받아친 자리의 평균(0 위 → 1 책상), close: 책상 가까이(70%↑)에서 받아친 수
        fld.classList.remove('fev', 'slow', 'frz');
        if (!lost && !o.quiet) {
          if (GM === 'steal' && res.perfect) { ghit('ahead', .05, '따돌렸다!'); SND.sfx('perfect'); }
          else if (res.perfect) { banner('완벽!', 'gold'); SND.sfx('perfect'); } else { banner('막아 냈다', 'sky'); SND.sfx('wclear'); }
        }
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
        var frz = t < freezeUntil, slow = frz ? 0 : t < slowUntil ? .35 : 1, l = live(), m = lm(), i, j;
        fld.classList.toggle('slow', !frz && slow < 1); fld.classList.toggle('frz', frz);
        // 덤으로 오는 것(부탁 쪽지 · 그림자)
        for (i = 0; i < extra.length; i++) if (t >= extra[i].at && !frozen && !frz) { if (mk(extra[i].it, true)) { extra.splice(i, 1); i--; } else extra[i].at = t + 260; }
        // 내보내기 (화면이 비면 기다리지 않고 바로 다음 식)
        var cap = GM === 'record' ? 1 : (typeof o.maxOn === 'function' ? o.maxOn() : o.maxOn || 3);
        if (!m.length && !frozen && spawned > 0 && spawned < N && nextSpawn - t > 600) nextSpawn = t + 600;
        if (!frozen && !frz && spawned < N && t >= nextSpawn) {
          var nx = GM ? pending || (pending = o.next(spawned)) : null;      // 버릇이 있는 판에서는 다음 식을 미리 보고 묶음(두 쪽 · 꼬리 셋)을 이어 낸다
          var fol = !!(nx && lastIt && ((nx.pair && nx.pair === lastIt.pair) || (nx.trio && nx.trio === lastIt.trio) || (nx.pnt && nx.pnt === lastIt.pnt)));
          if (GM && !nx) N = spawned;
          else if ((fol || m.length < cap) && !(nx && nx.trio && !fol && m.length) && !(nx && nx.pnt && !fol && m.length > 1)) {      // 물감 두 장은 화면에 식이 하나 넘게 남아 있으면 기다린다
            folNow = fol && !(nx && nx.trio); var spOk = spawn(); folNow = false;      // 꼬리 셋은 함께 서지 않아도 되므로 밀지 않는다
            if (spOk) {
              var cur = lastIt, nn = GM && spawned < N ? pending || (pending = o.next(spawned)) : null;
              var f2 = !!(nn && ((nn.pair && nn.pair === cur.pair) || (nn.trio && nn.trio === cur.trio) || (nn.pnt && nn.pnt === cur.pnt)));
              nextSpawn = t + (f2 ? (nn.trio ? (nn.kx != null ? 120 : 450) : 700) : GAP * 1000 / (slow < 1 ? .6 : 1) / (o.gapUp ? o.gapUp() : o.speedUp ? o.speedUp() : 1));      // gapUp: 다음 식이 나오는 빠르기만 따로(러시의 단계)
            }
            else if (spawned < N) nextSpawn = t + 260;
          }
        }
        // 괴물의 버릇: 판 전체에 걸린 것
        if (GM === 'lamp') {
          // 불은 한 번에 식 하나에만, 4.5초쯤 켜졌다가 꺼지고 조금 뒤 다른 식에 켜진다. 식이 둘 이상이면 맨 아래가 아닌 식을 고른다(아래부터 칠지, 불부터 칠지)
          if (lampE && (lampE.dead || t - lampAt > (GL > 1 ? 4000 : 4500))) { setLamp(null); lampOff = t + (GL > 1 ? 3500 : 4500); }
          if (!lampE && t >= lampOff) {
            var cand = l.filter(function (e) { return !e.ask && !e.tut && !e.dead && e.fr < .7; });
            if (cand.length > 1) { var lowc = cand[0]; cand.forEach(function (e) { if (e.y > lowc.y) lowc = e; }); cand = cand.filter(function (e) { return e !== lowc; }); }
            if (cand.length) setLamp(cand[Math.floor(Math.random() * cand.length)]);
          }
        }
        if (GM === 'peek') { var po = t > 1600 && (t % 3400) >= 2100; if (po !== peekOn) { peekOn = po; layer.classList.toggle('pk', po); } }
        var base = (H - DESK - 64) / (T * 1000), su = o.speedUp ? o.speedUp() : 1;
        l.forEach(function (e) {
          // fr: 나온 자리에서 책상까지 얼마나 왔는가(0 → 1). 키가 큰 식은 갈 길이 짧으니 그만큼 천천히 내려, 어떤 식이든 읽을 시간이 비슷하게 한다.
          var span = Math.max(40, H - DESK - 58 - e.h), fr = (e.y - 58) / span;
          var k = base * slow * su * Math.min(1, span / (.72 * (H - DESK - 64))) / e.lw / e.ps;   // 한 번 더 생각해야 하는 식(2 · 3단계)은 그만큼 천천히 내려온다
          e.fr = fr; if (!frz && !frozen) e.age += dt;
          if (GM === 'record') k *= 1.15;
          if (GM === 'peek') k *= .85;
          if (e.trio) k *= .85;
          if (e.shadow) k *= 1.45;
          if (e.pnt) k *= .85;
          /* 처음 만나는 손동작의 식: 나오자마자 하는 법을 띄우고 다른 식을 세운다(2026-12-30 "설명이 너무 늦게 나와. 나오자 마자 어떻게 하는지 알려줘야지").
             예전에는 길의 24% 까지 제 빠르기로 내려온 뒤에야 떴다. 이제 안내는 바로 뜨고, 식은 0.4초 안에 설 자리(tutFit)로 내려와 선다. */
          if (e.tut) { if (frozen !== e) { frozen = e; tip(e.tip); fwOn(e); tutFit(e); } k = e.y >= e.tutY ? 0 : Math.max(k, .24 * span / 400); }
          else if (frozen) k = 0;
          if (e.kn) {      // 기사: 가만히 서 있다가 한 번씩 뛴다(옆줄로 한 칸, 아래로 한 칸)
            if (!frozen && slow > 0) e.kt += dt * slow * su;
            if (e.kt >= KT * e.lw) { e.kt = 0; e.row++; setRow(e); hopLane(e, e.ty); SND.sfx('key', .7, .5); }
            if (e.ty != null) { e.y += (e.ty - e.y) * Math.min(1, dt / 110); if (Math.abs(e.ty - e.y) < .6) { e.y = e.ty; e.ty = null; } }
          }
          else e.y += k * dt;
          if (e.py != null) { e.y += Math.min(e.py - e.y, dt * .55); if (e.py - e.y < .5) e.py = null; }
          if (e.door && !frozen && slow > 0 && t >= e.hopAt && fr < .5) { e.hopAt = t + 2600; hopLane(e); }
          if (e.tx != null && Math.abs(e.tx - e.x) > .5) e.x += (e.tx - e.x) * Math.min(1, dt / 140);
          if (e.sw) { var s = (e.age / 1000).toFixed(1); if (s !== e.sws) { e.sws = s; e.sw.textContent = s; } }
        });
        // 빠르기가 서로 달라도 겹치지 않게: 위의 식은 아래 식을 파고들지 못하고 그 위에서 기다린다
        var srt = l.slice().sort(function (a, b) { return (b.y + b.h) - (a.y + a.h); });
        for (i = 1; i < srt.length; i++) { var a = srt[i]; if (a.ty != null) continue; for (j = 0; j < i; j++) { var b = srt[j]; if (a.x < b.x + b.w + 6 && b.x < a.x + a.w + 6 && a.y + a.h + 6 > b.y && a.y < b.y + b.h) a.y = Math.max(40, b.y - a.h - 6); } }
        l.forEach(function (e) {
          if (e.dead) return;
          var span = Math.max(40, H - DESK - 58 - e.h), fr = (e.y - 58) / span; e.fr = fr;
          if (!e.ghosted && !e.tut && !e.ask && (e.ps > 1 ? 1 - (1 - fr) * e.ps : fr) >= e.ghostAt) ghost(e);      // 밀려 내려온 식은 자리가 낮아도 남은 시간은 그대로이므로 시간으로 따진다
          place(e);
          if (e.door && fr >= .58) { leave(e); return; }
          if (GM === 'steal' && !e.tut && !e.ask) {       // 벨트: 책상 가까이 온 식이 벨트에 올라간다(밑의 줄이 다 줄면 끌려간다)
            if (!e.sb && !stealE && steals < 2 && fr >= .58) { stealE = e; e.sl = 2600; e.el.classList.add('stl'); e.sb = badge(e, 'gst', '<b></b>'); SND.sfx('warn', .8, .35); gev('aim', 0); }
            if (e.sb && stealE === e) { if (!frz && !frozen) e.sl -= dt * (slow < 1 ? .5 : 1); if (e.sl <= 0) { stolen(e); return; } e.sb.firstChild.style.width = Math.max(0, e.sl / 26).toFixed(0) + '%'; }
          }
          if (e.y + e.h >= H - DESK - .5 && !e.tut) { if (e.ask) granted(e); else land(e); }
        });
        ens = ens.filter(function (e) { return !e.dead; });
        if (t > sayUntil) { var sy = $('#wvsay', box); if (sy.classList.contains('on')) sy.classList.remove('on'); }
        if (BALL) ballStep(dt);
        if (GM === 'paint') cvStep(dt);
        btagYield();
        if (!ended && spawned >= N && !ens.length && !extra.length && t >= askHold && !BALL && !ballQ.length && !cvq.length && cvT <= 0) finish(false);
      }
      function draw(dt) {
        cx.clearRect(0, 0, W, H);
        var i, p;
        // 별자리: 받아친 자리에 별이 남고, 이어서 받아치면 선이 그어진다(6초 뒤에 사라진다)
        if (stars.length) {
          var al = function (s) { return Math.max(0, Math.min(1, (6000 - (t - s.t)) / 1500)); };
          cx.save(); cx.lineCap = 'round';
          links.forEach(function (k) { var a = al(k.a) * .6; if (a <= 0) return; cx.globalAlpha = a; cx.strokeStyle = '#ffe9a8'; cx.lineWidth = 1.5; cx.beginPath(); cx.moveTo(k.a.x, k.a.y); cx.lineTo(k.b.x, k.b.y); cx.stroke(); });
          stars.forEach(function (s) { var a = al(s); if (a <= 0) return; cx.globalAlpha = a; cx.strokeStyle = '#fff6c2'; cx.lineWidth = 2; cx.beginPath(); cx.moveTo(s.x - 7, s.y); cx.lineTo(s.x + 7, s.y); cx.moveTo(s.x, s.y - 7); cx.lineTo(s.x, s.y + 7); cx.stroke(); cx.fillStyle = '#fff'; cx.fillRect(s.x - 1.5, s.y - 1.5, 3, 3); });
          cx.restore();
          if (stars.length > 24) stars.splice(0, stars.length - 24);
        }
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
        if (ended) return;
        if (fwK) { if (k !== fwWant()) return; fwP++; fwMark(); }
        SND.sfx('key', .92 + Math.random() * .2);
        if (k === 'OK') { attack(); if (fwK) { field.clear(); fwP = 0; fwMark(); } } else if (k === 'F') { if (field.press('F') === false) field.press('N'); } else field.press(k);
      }
      box.querySelectorAll('#wvpad button').forEach(function (b) { b.onclick = function () { press(b.dataset.k); }; });
      function key(e) {
        if (dead || paused()) return;
        if (/^[0-9.]$/.test(e.key)) press(e.key); else if (e.key === '/') press('F'); else if (e.key === '-') press('−'); else if (e.key === 'Backspace') press('⌫'); else if (e.key === 'Enter') { e.preventDefault(); press('OK'); } else if (e.key === ' ') { e.preventDefault(); assist(); }
        else if (/^[sS]$/.test(e.key)) shoot();      // 자판: S 는 슛
        else if (/^[oOxX]$/.test(e.key)) { var ol = open().filter(function (q) { return q.card.k === 'o'; }), low = ol[0]; ol.forEach(function (q) { if (q.y > low.y) low = q; }); if (low) oxTap(low, /o/i.test(e.key)); }   // 자판: O · X 는 가장 아래의 가리기 식에
        else if (/^[nN]$/.test(e.key) || e.key === 'Delete') { var al = live().filter(function (q) { return q.ask; }), lo = al[0]; al.forEach(function (q) { if (q.y > lo.y) lo = q; }); if (lo) refuse(lo); }                 // 자판: N 은 가장 아래의 부탁 쪽지를 거절
      }
      document.addEventListener('keydown', key); window.addEventListener('resize', size);
      function pt(e) { var r = fld.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; }
      fld.addEventListener('pointerdown', function (e) {
        if (ended || (e.target.closest && e.target.closest('button'))) return;
        var q0 = pt(e), bb = BALL;      // 공이 튀는 자리를 눌렀는지 적어 둔다. 톡 누른 것인지 긋기를 시작한 것인지는 손을 떼는 순간에 가린다(슛의 판정은 닿은 순간의 높이로 한다)
        tapB = bb && bb.ph === 'up' && Math.abs(q0[0] - bb.x) <= 36 && q0[1] >= H - DESK - BR - bb.h - BR - 26 ? { b: bb, at: Date.now(), hi: bb.hi, h: bb.h, rise: bb.t < bb.P / 2, x: q0[0], y: q0[1] } : null;
        e.preventDefault(); strokeId = e.pointerId; strokePts = [pt(e)]; try { fld.setPointerCapture(e.pointerId); } catch (x) { }
      });
      fld.addEventListener('pointermove', function (e) {
        if (!strokePts || e.pointerId !== strokeId) return; e.preventDefault();
        var evs = e.getCoalescedEvents ? e.getCoalescedEvents() : null; if (!evs || !evs.length) evs = [e];
        evs.forEach(function (x) { var q = pt(x), l = strokePts[strokePts.length - 1]; if (Math.abs(q[0] - l[0]) + Math.abs(q[1] - l[1]) >= 2) strokePts.push(q); });
      });
      function up(e) {
        if (!strokePts || e.pointerId !== strokeId) return; var pts = strokePts, tb = tapB; strokePts = null; strokeId = null; tapB = null;
        if (e.type === 'pointerup' && tb && tb.b === BALL && Date.now() - tb.at < 400 && !pts.some(function (q) { return Math.abs(q[0] - tb.x) > 14 || Math.abs(q[1] - tb.y) > 14; })) { shoot(tb); return; }      // 공 자리를 톡 눌렀다(움직이지 않고 곧 뗐다): 슛
        if (e.type === 'pointerup' && pts.length >= 3) strokeEnd(pts);
      }
      fld.addEventListener('pointerup', up); fld.addEventListener('pointercancel', up);

      if (env.DEV) {
        window.__gev = [];
        window.__wave = function () { return { ended: ended, dead: dead, t: Math.round(t), W: W, H: H, spawned: spawned, n: N, kills: kills, lands: lands, combo: combo, gauge: gauge, need: need, frozen: !!frozen, lock: t < lockUntil, gim: GM, g: { lamp: lampE ? lampE.id : 0, locked: locked, kst: kst, rec: Math.round(recBest), lines: GS.lines || 0, chain: chain, steals: steals, peek: peekOn, extra: extra.length, no: GS.no || 0, n: gimN, unp: gfit.unp, need: gfit.need, mix: gfit.mix, arts: GS.arts || 0, cv: CV ? { M: CV.M, R: CV.R, wait: CV.wait } : null, pv: PV ? { n: PV.n, st: PV.st, art: PV.art ? PV.art.n : '' } : null, cvq: cvq.length, left: GM === 'paint' ? pntLeft() : 0, shots: GS.shots || 0, win: BWIN, ball: BALL ? { x: Math.round(BALL.x), y: Math.round(BALL.y), ph: BALL.ph, h: Math.round(BALL.h), hi: Math.round(BALL.hi * 10) / 10, n: BALL.n, low: BALL.low, r: BR, t: Math.round(BALL.t), P: Math.round(BALL.P), top: BALL.el.classList.contains('top'), fr: BALL.el.classList.contains('fr'), tip: !!BALL.tp && BALL.tp.style.opacity === '1' } : null },
          ens: live().map(function (e) { var c = e.card; return { id: e.id, k: c.k, gid: c.gid, a: e.rq ? e.rq.a : c.a, ok: c.ok, keys: e.rq ? (e.rq.a != null ? MX.keysOf(e.rq.a) : '') : c.k === 'v' ? MX.keysOf(c.a) : '', rel: c.rel, pat: c.pat, x: Math.round(e.x), y: Math.round(e.y), w: Math.round(e.w), h: Math.round(e.h), fr: Math.round(e.fr * 100) / 100, open: open().indexOf(e) >= 0, elite: e.elite, tut: e.tut, ghosted: e.ghosted, ask: e.ask, key: e.key, kfit: e.kfit, kw: e.kw, door: e.door, pv: e.pnt ? e.pv : 0, tab: e.pnt ? e.el.querySelector('.gt.pnt').textContent : '', kn: e.kn, armor: !!e.armor, shadow: e.shadow, pair: e.pair, trio: e.trio, ball: e.ball, st: stealE === e, age: Math.round(e.age) }; }) }; };
        window.__wdemo = function (what, w, h) { return demoPath(what, w, h); };
        window.__wsay = function (ev) { say(ev, true); };
        window.__wfill = function () { gauge = need; setGauge(); };      // 시험: 도움 게이지를 채운다
        window.__wball = function (x, y) { dropBall({ x: x, w: 0, y: y == null ? 120 : y, h: 0 }); };      // 시험: 그 자리에서 공을 하나 떨어뜨린다
      }
      if (GM === 'paint') {       // 액자: 괴물 그림의 한가운데(투명한 자리)에 그림판을 끼운다. 마지막 싸움의 「백지」가 흉내 낼 때는 그 앞에 액자를 하나 더 세운다
        monP = $('#monf', box) || $('#mon', box); fld.classList.add('gpa');
        if (monP) { monP.classList.add('pnt'); cvEl = document.createElement('canvas'); cvEl.className = 'gart'; cvEl.width = 160; cvEl.height = 120; monP.appendChild(cvEl); }
        artOpen(); cvFlush();
      }
      if (!o.quiet) SND.sfx('wstart');
      var note0 = noteQ ? '' : o.note;
      if (o.whisper || note0) setTimeout(function () { if (!dead) whisper(o.whisper, note0 ? (GM === 'paint' ? 3700 : 4600) : o.whisper ? 2900 : 3600, note0); }, 250);
      setTimeout(function () { if (!dead && !ended && t >= sayUntil) say('start', true); }, o.whisper ? 3300 : 500);
      raf = requestAnimationFrame(frame);
      return { stop: stop, whisper: whisper, gauge: function () { return gauge; }, hearts: hearts, hp: function (pct) { var b = $('#bhp', box); if (b) b.style.width = Math.max(0, pct) + '%'; }, score: function (s) { var e = $('#wvscore', box); if (e) e.textContent = s; }, banner: banner, say: say, state: function () { return { kills: kills, lands: lands, combo: combo, t: t }; } };
    }
    return { wave: wave, cardHtml: cardHtml, keyW: keyW, arrows: arrows, svgPath: svgPath, fit: fitRoot, fitCard: fitCard };
  }

  window.FIGHT = { make: make, classify: classify, arrows: arrows, demoPath: demoPath, fitCard: fitCard, fitRoot: fitRoot };
})();
