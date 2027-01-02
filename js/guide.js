// LIMIT 웹판 · 처음 하는 사람을 위한 것들
//   그림(pic)   : 노트의 규칙과 할 일을 대화창 위에 그림으로 보여 준다(js/story_extra.js 의 pic).
//   쓰는 법(coach): 처음 만난 자리에서 그 단추를 가리키며 한 번만 알려 준다. 떠 있는 동안 시간과 글은 멈춘다.
//   게임 설명(page): 같은 내용을 언제든 다시 보는 쪽.
// "처음에 필기장이 나오면 필기장을 쓰는 방법을 설명해준다던가"(2026-12-28) 라는 말에서 시작했다. 한 번에 한두 문장, 가리키는 곳은 하나.
(function () {
  'use strict';
  window.GUIDE = function (env) {
    var INK = '#2f2950', RED = '#cf3344', IMG = {};
    function load(src) { return IMG[src] || (IMG[src] = new Promise(function (ok) { var im = new Image(); im.onload = function () { ok(im); }; im.onerror = function () { ok(null); }; im.src = src; })); }

    /* ── 노트의 그림: 펜으로 그린 듯한 한 가지 색(잉크) ── */
    function tint(im, sx, sy, sw, sh, w, h, col, flat) {
      var c = document.createElement('canvas'), g; c.width = Math.max(1, Math.round(w)); c.height = Math.max(1, Math.round(h)); g = c.getContext('2d'); g.imageSmoothingEnabled = !!flat; g.drawImage(im, sx, sy, sw, sh, 0, 0, c.width, c.height);
      g.globalCompositeOperation = flat ? 'source-in' : 'color'; g.fillStyle = col; g.fillRect(0, 0, c.width, c.height);
      if (!flat) { g.globalCompositeOperation = 'destination-in'; g.drawImage(im, sx, sy, sw, sh, 0, 0, c.width, c.height); } return c;
    }
    function Ink(w, h) {
      var c = document.createElement('canvas'), g = c.getContext('2d'), D = 2; c.width = w * D; c.height = h * D; g.scale(D, D); g.lineCap = g.lineJoin = 'round';
      var A = {
        c: c, g: g,
        man: function (im, x, y, hh, al, col) { if (!im) return; var ww = im.width * hh / im.height; g.globalAlpha = al || 1; g.drawImage(tint(im, 0, 0, im.width, im.height, ww * D, hh * D, col || INK, true), x - ww / 2, y - hh, ww, hh); g.globalAlpha = 1; },
        mon: function (im, x, y, s, al) { if (!im) return; g.globalAlpha = al || 1; g.imageSmoothingEnabled = false; g.drawImage(tint(im, 0, 0, im.width / 2, im.height, im.width / 2 * 12, im.height * 12, '#4a4380'), x - s / 2, y - s, s, s); g.imageSmoothingEnabled = true; g.globalAlpha = 1; },
        tx: function (s, x, y, z, col, al) { g.font = z + 'px LimitPen,LimitText,sans-serif'; g.textAlign = al || 'center'; g.fillStyle = col || INK; g.fillText(s, x, y); },
        ln: function (p, col, lw) { g.strokeStyle = col || INK; g.lineWidth = lw || 2.2; g.beginPath(); g.moveTo(p[0], p[1]); if (p.length === 6) g.quadraticCurveTo(p[2], p[3], p[4], p[5]); else for (var i = 2; i < p.length; i += 2) g.lineTo(p[i], p[i + 1]); g.stroke(); },
        arrow: function (x0, y0, cx, cy, x1, y1, col, lw) { A.ln([x0, y0, cx, cy, x1, y1], col, lw); var a = Math.atan2(y1 - cy, x1 - cx), q = 9; A.ln([x1 - Math.cos(a - .5) * q, y1 - Math.sin(a - .5) * q, x1, y1], col, lw); A.ln([x1 - Math.cos(a + .5) * q, y1 - Math.sin(a + .5) * q, x1, y1], col, lw); },
        dash: function (p, col, lw) { g.setLineDash([5, 7]); A.ln(p, col, lw); g.setLineDash([]); }
      };
      return A;
    }
    var PIC = {
      /* 쪽지 시험지: 3번까지는 동그라미, 마지막 문제에는 별표만 있고 풀이 칸은 비어 있다 */
      quiz: function (A) {
        var g = A.g, i, y; A.tx('쪽지 시험', 20, 34, 26, INK, 'left'); A.tx('2학년 3반', 340, 34, 20, '#7b7499', 'right'); A.ln([14, 46, 170, 47, 346, 45], '#8d86ad', 1.6);
        for (i = 0; i < 3; i++) { y = 72 + i * 25; A.tx((i + 1) + '.', 26, y + 7, 20, INK); A.ln([44, y, 150 + (i % 2) * 26, y], '#b9b3cc', 4); A.tx('= ' + [5, 2, 12][i], 206, y + 7, 21, '#33509a', 'left'); g.strokeStyle = RED; g.lineWidth = 2.4; g.beginPath(); g.ellipse(26, y, 14, 11, -.2, .4, 6.6); g.stroke(); }
        y = 158; A.tx('4.', 26, y + 7, 20, INK); A.ln([44, y, 224, y], '#b9b3cc', 4); A.ln([44, y + 13, 150, y + 13], '#b9b3cc', 4);
        g.save(); g.setLineDash([4, 5]); g.strokeStyle = '#b9b3cc'; g.lineWidth = 1.4; g.strokeRect(44, 182, 296, 34); g.restore();
        star(g, 26, 160, 24);
      },
      /* 노트에 적힌 14명: 날짜와 이름뿐이다. 첫 줄에만 동그라미 */
      names: function (A, I) {
        var g = A.g, L = env.list(), i, x, y; for (i = 0; i < L.length; i++) { x = i < 7 ? 22 : 196; y = 33 + (i % 7) * 29; A.tx(L[i][0], x, y, 20, '#6f6890', 'left'); A.tx(L[i][1], x + 92, y, 22, INK, 'left'); }
        A.ln([180, 14, 179, 110, 180, 214], '#c9c3dc', 1.2); g.strokeStyle = RED; g.lineWidth = 2.4; g.beginPath(); g.ellipse(90, 26, 80, 15, -.03, .4, 6.6); g.stroke();
      },
      /* 1. 나만 볼 수 있다: 친구 발치에 붙은 괴물 */
      r1: function (A, I) {
        A.ln([14, 212, 170, 214, 346, 211], '#8d86ad', 1.6);
        A.man(I.me, 66, 210, 172); A.man(I.fr, 226, 210, 184); A.mon(I.mon, 298, 212, 78);
        A.dash([88, 62, 190, 96, 262, 158], RED, 2.2); A.tx('나', 66, 28, 25); A.tx('안 보임', 226, 20, 22, '#7b7499');
        A.tx('덮어 둔 문제', 296, 96, 24, RED); A.arrow(300, 104, 306, 116, 301, 130, RED, 2);
      },
      /* 2. 미루면 자라고, 다 자라면 그 사람은 없다 */
      r2: function (A, I) {
        A.ln([14, 188, 170, 190, 346, 187], '#8d86ad', 1.6);
        A.man(I.fr, 40, 186, 140); A.mon(I.mon, 76, 188, 36);
        A.man(I.fr, 160, 186, 140); A.mon(I.mon, 206, 189, 74);
        A.man(I.fr, 288, 186, 140, .13); A.mon(I.mon, 298, 190, 122);
        A.arrow(92, 60, 108, 46, 126, 58, INK, 2); A.arrow(212, 60, 228, 46, 246, 58, INK, 2);
        A.tx('미룬다', 58, 214, 24); A.tx('자란다', 178, 214, 24); A.tx('그만둔다', 294, 214, 24, RED);
      },
      /* 3. 끝까지 풀면 줄어든다 */
      r3: function (A, I) {
        var g = A.g; A.tx('3x − 1 = 8', 74, 58, 29, INK); A.tx('3x = 9', 74, 98, 29, INK); A.tx('x = 3', 74, 138, 29, INK);
        A.ln([38, 148, 112, 146], RED, 2.6); g.strokeStyle = RED; g.lineWidth = 3; g.beginPath(); g.ellipse(76, 129, 50, 27, -.12, .5, 6.7); g.stroke();
        A.arrow(148, 108, 166, 92, 186, 104, INK, 2.4);
        A.ln([192, 188, 270, 190, 348, 187], '#8d86ad', 1.6); A.mon(I.mon, 236, 190, 122, .2); A.mon(I.mon, 318, 189, 46);
        A.arrow(270, 118, 296, 112, 312, 134, INK, 2);
        A.tx('끝까지 푼다', 76, 214, 24, RED); A.tx('줄어든다', 278, 214, 24);
      }
    };
    function star(g, x, y, r) { var i, a; g.strokeStyle = RED; g.lineWidth = 3; g.lineJoin = 'round'; g.beginPath(); for (i = 0; i <= 5; i++) { a = -Math.PI / 2 + i * 4 * Math.PI / 5; g[i ? 'lineTo' : 'moveTo'](x + Math.cos(a) * r + (i % 2 ? 1 : -1), y + Math.sin(a) * r); } g.stroke(); }
    /* 할 일: 상태창의 카드. 그림 셋이면 읽지 않아도 뜻이 통한다 */
    function goal() {
      var m = env.monSrc('c08');
      return '<div class="gwin"><div class="gwt"><span>할 일</span><b>노트에 적힌 미래 바꾸기</b><em>0 / 14</em></div><div class="gw3">' +
        '<div><i class="gwi">' + env.face('c08') + '</i><p>말을 걸고<br>사정을 듣는다</p></div><s>→</s>' +
        '<div><i class="gwi gwm"><b style="background-image:url(' + m + ')"></b><b class="sm" style="background-image:url(' + m + ')"></b></i><p>문제를 풀어<br>괴물을 줄인다</p></div><s>→</s>' +
        '<div><i class="gwi gwn"><del>그만둔다</del><ins>계속한다</ins></i><p>노트의 글이<br>바뀐다</p></div></div></div>';
    }
    function pic(k, el, many) {
      el.className = 'spic ' + k; el.innerHTML = '';
      if (k === 'cover' || k === 'open') { el.innerHTML = '<div class="nbk"><div class="nbc"><b>LIMIT</b></div>' + (k === 'open' ? '<div class="nbp"></div>' : '') + '</div>'; return Promise.resolve(); }
      if (k === 'goal') { el.innerHTML = goal(); return Promise.resolve(); }
      if (!PIC[k]) return Promise.resolve();
      var A = Ink(360, 226), tok = many ? 0 : pic.tok = (pic.tok || 0) + 1; el.appendChild(A.c);
      var fonts = document.fonts && document.fonts.load ? document.fonts.load('24px LimitPen', '나안보임덮어둔문제미룬다자란다그만둔다끝까지푼줄어든쪽지시험학년반월일차서윤x=−123') : null;
      return Promise.all([load(env.stand(env.av(), 0)), load(env.stand('c08', 0)), load(env.monSrc('c08')), fonts]).then(function (r) { if (many || tok === pic.tok) PIC[k](A, { me: r[0], fr: r[1], mon: r[2] }); });
    }

    /* ── 쓰는 법: 처음 만난 자리에서 그 단추를 가리키며 한 번만 알려 준다 ──
       at 가리킬 곳(고르개 하나, 또는 여럿을 한 칸으로 묶을 때는 쉼표) · t 하는 말(한두 문장) · demo 손가락이 해 보이는 것(write 쓰기 · up 위로 끌기 · tap 누르기, 누를 곳은 tap 에)
       .modal 로 띄우므로 떠 있는 동안 글 · 시간 · 몰려오는 식이 모두 멈추고, 휴대폰의 뒤로가기로도 닫힌다. */
    var STEPS = {
      talk: [
        { at: '#snext', t: '말이 다 나오면 「넘기기」가 켜집니다. 누르면 다음 말로 넘어갑니다.', demo: 'tap', pad: 8 },
        { at: '#slog', t: '지나간 말은 「지난 대화」에서 언제든 다시 볼 수 있습니다.', demo: 'tap', pad: 8 }
      ],
      pick: [
        { at: '.mgsc', t: '어떤 단원의 문제를 풀지 고릅니다. 지금 배우는 단원을 골라도 이야기는 똑같이 이어집니다.', pad: 6 },
        { at: '#mggo', t: '「시작」을 누르면 그때부터 시간이 갑니다.', demo: 'tap' }
      ],
      pad: [
        { at: '#mgpad', t: '숫자판으로 답을 적고 「답하기」를 누릅니다.', demo: 'tap', tap: '[data-k="OK"]' }
      ],
      sheet: [
        { at: '#memob', t: '풀이를 쓸 자리가 필요하면 「필기장」을 엽니다.', demo: 'tap' },
        { at: '#cbtn', t: '막히면 「개념 · 푸는 방법 보기」를 누릅니다. 보는 동안 시간은 멈춥니다.', demo: 'tap' },
        { at: '#pad', t: '답은 숫자판으로 적고 「제출」을 누릅니다. 분수와 루트는 「분수」, 「근호」 단추로 넣습니다.', demo: 'tap', tap: '[data-k="OK"]' }
      ],
      memo: [
        { at: '.mcw', t: '여기에 손가락으로 바로 씁니다.', demo: 'write' },
        { at: '.memobar [data-m="b"],.memobar [data-m="w"]', t: '펜은 검정과 흰색, 둘 가운데 잘 보이는 것으로 고릅니다. 이미 쓴 글씨도 함께 바뀝니다.', demo: 'tap', tap: '[data-m="w"]' },
        { at: '.memobar [data-m="era"],.memobar [data-m="undo"],.memobar [data-m="clr"]', t: '잘못 쓴 것은 「지우개」로 문지르거나 「되돌리기」로 한 획씩 없앱니다.' },
        { at: '.memogrip', t: '이 막대를 위아래로 끌면 종이의 크기가 바뀝니다. 문제가 가려지면 「문제 작게」를 누릅니다.', demo: 'up' },
        { at: '.mpg', t: '종이가 다 차면 「+장」으로 새 장을 엽니다. ◀ ▶ 로 앞에 쓴 장을 다시 봅니다.', demo: 'tap', tap: '[data-m="nx"]' },
        { at: '.memobar .x', t: '「닫기」를 눌러도 쓴 것은 그 문제를 푸는 동안 그대로 남아 있습니다.', demo: 'tap' }
      ],
      hub: [
        { at: '#hrcp', t: '지난 이야기와 이번에 할 일은 늘 여기에 적혀 있습니다.' },
        { at: '#hgo', t: '이야기는 이 단추로 이어집니다.', demo: 'tap' },
        { at: '.daily', t: '「오늘의 미션」을 하나 마칠 때마다 분필을 20개 받습니다. 분필은 친구에게 간식을 사 줄 때 씁니다.', see: true },
        { at: '.tile[data-t="concept"]', t: '여기부터는 이야기와 상관없이 언제든 쓸 수 있습니다. 「개념 공부」에서는 개념을 처음부터 그림으로 배우고, 유형별 풀이와 공식을 봅니다.', see: true },
        { at: '.tile[data-t="ex"]', t: '「예제 풀이」는 교과서 예제 같은 문제를 써서 푸는 곳입니다. 시간제한이 없고, 맞히면 도장을 받습니다.', see: true },
        { at: '.tile[data-t="kice"]', t: '「수능 기출」에서는 수능, 평가원, 교육청 시험에 실제로 나온 문제를 풉니다.', see: true },
        { at: '.tile[data-t="fit"]', t: '「맞춤 연습」은 지금 내 수준에 맞는 문제 6개를 골라 줍니다.', see: true },
        { at: '.tile[data-t="wrong"]', t: '「오답노트」에는 틀린 문제가 모입니다. 전투에서 틀린 문제만 따로 볼 수도 있습니다.', see: true },
        { at: '.tile[data-t="stats"]', t: '「단원 숙련도」에서는 단원마다 내 실력이 5단계 가운데 어디인지 봅니다.', see: true },
        { at: '.tile[data-t="rush"]', t: '「러시」는 몰려오는 짧은 식을 암산으로 받아치는 한 판입니다. 오래 버틸수록 점수가 커집니다.', see: true },
        { at: '.tile[data-t="free"]', t: '「자유 전투」에서는 이야기에서 만난 괴물을 골라 다시 싸웁니다.', see: true },
        { at: '.tile[data-t="tower"]', t: '「무한의 탑」은 60초로 시작합니다. 암산 문제를 맞히면 시간이 늘고 한 층 올라갑니다.', see: true },
        { at: '.tile[data-t="rival"]', t: '「라이벌 승부」에서는 라이벌과 3문제로 겨룹니다. 이기면 다음 단계가 열립니다.', see: true },
        { at: '.tile[data-t="people"]', t: '「인연」에서는 만난 친구에게 말을 걸고, 분필로 간식을 사 줍니다. 가까워지면 새 이야기와 옷이 생깁니다.', see: true },
        { at: '.tile[data-t="closet"]', t: '「옷장」에서는 모은 옷을 골라 입혀 봅니다.', see: true },
        { at: '.tile[data-t="save"]', t: '「저장 · 불러오기」에서는 지금까지 한 것을 칸에 남겨 두고, 나중에 그때로 돌아갑니다.', see: true },
        { at: '#hopt', t: '이 안내는 「설정」의 「게임 설명」에서 다시 볼 수 있습니다.' }
      ],
      learn: [
        { at: '.subh[data-g="z"], .lus[data-g="z"]', t: '앞에서 배운 내용이 가물가물하면 「기초 다지기」부터 봅니다. 중학 수학, 공통수학1, 공통수학2가 들어 있습니다.', see: true },
        { at: '.lus[data-g="s0"] .lu:nth-child(-n+3)', t: '과목마다 단원이 있습니다. 단원을 누르면 개념을 그림 카드로 한 장씩 배우고, 유형별 풀이와 핵심 공식을 봅니다.', see: true, demo: 'tap' },
        { at: '.lus[data-g="s0"] .lu:first-child .small', t: '오른쪽 숫자는 그 단원의 주제 가운데 몇 개를 익혔는지입니다. 주제 끝의 확인 문제를 맞히면 하나씩 찹니다.', pad: 6 },
        { at: '.subh[data-g="x"], .lus[data-g="x"]', t: '「심화 · 실전」에는 모의고사와 수능의 어려운 문제에서 쓰는 생각의 순서와 풀이 기술이 모여 있습니다.', see: true }
      ],
      unit: [
        { at: '.lts .lt:nth-child(-n+3)', t: '주제를 누르면 그림 카드가 열립니다. 위에서부터 차례로 보고, 끝에 나오는 확인 문제를 풉니다.', see: true, demo: 'tap' },
        { at: '.ltys:not(.lpre) .lty:nth-child(-n+2)', t: '유형을 누르면 푸는 순서가 펼쳐집니다. 「예제 따라 풀기」로 풀이를 보고, 「직접 풀기」로 풀어 봅니다.', see: true },
        { at: '.subh[data-g="k"], .subh[data-g="k"] + .cn-card li:nth-child(-n+2)', t: '꼭 외울 것은 맨 아래에 한데 모아 두었습니다. 문제를 풀다가 막히면 여기로 돌아옵니다.', see: true }
      ]
    };
    /* 손가락이 써 보이는 식 x = 3 (가로 100, 세로 40 안) */
    var HAND = [[[4, 12], [22, 32]], [[22, 11], [5, 33]], [[40, 18], [57, 17]], [[40, 26], [58, 25]], [[74, 12], [82, 8], [89, 12], [88, 18], [80, 21], [89, 23], [92, 30], [85, 36], [74, 33]]];
    function coach(key, root, done) {
      var stage = env.stage(), L = (STEPS[key] || []).slice(), i = -1, raf = 0, over = false, m = document.createElement('div'), t0 = 0, H = null, st = null, top0 = root.scrollTop || 0, scs = root.querySelector ? root.querySelector('.scroll') : null, sc0 = scs ? scs.scrollTop : 0;
      m.className = 'modal cch'; m.setAttribute('data-k', key);
      m.innerHTML = '<div class="cch-h"></div><canvas class="cch-c"></canvas><div class="cch-b"><i class="cch-a"></i><p></p><div class="cch-f"><span></span><button class="lnk" data-esc="1">그만 보기</button><button class="btn y cch-go"></button></div></div>';
      var hole = m.querySelector('.cch-h'), cv = m.querySelector('.cch-c'), bub = m.querySelector('.cch-b'), g = cv.getContext('2d');
      function rect(sel) {      // 고른 것들을 모두 감싸는 칸(무대 좌표)
        var a = root.matches && root.matches(sel) ? [root] : [].slice.call(root.querySelectorAll(sel)), s = stage.getBoundingClientRect(), r = null;
        a.forEach(function (e) { var b = e.getBoundingClientRect(); if (!b.width || !b.height) return; if (!r) r = { l: b.left - s.left, t: b.top - s.top, r: b.right - s.left, b: b.bottom - s.top }; else { r.l = Math.min(r.l, b.left - s.left); r.t = Math.min(r.t, b.top - s.top); r.r = Math.max(r.r, b.right - s.left); r.b = Math.max(r.b, b.bottom - s.top); } });
        return r;
      }
      function put() {
        if (!st) return; var r = rect(st.at), W = stage.clientWidth, HH = stage.clientHeight, p = st.pad == null ? 5 : st.pad; if (!r) return;
        H = { l: Math.max(4, r.l - p), t: Math.max(4, r.t - p), r: Math.min(W - 4, r.r + p), b: Math.min(HH - 4, r.b + p) };
        hole.style.cssText = 'left:' + H.l + 'px;top:' + H.t + 'px;width:' + (H.r - H.l) + 'px;height:' + (H.b - H.t) + 'px';
        var bh = bub.offsetHeight, bw = bub.offsetWidth, below = HH - H.b, above = H.t, up = below < bh + 26 && above > below, y = up ? H.t - bh - 16 : H.b + 16;
        y = Math.max(10, Math.min(HH - bh - 10, y)); bub.style.top = y + 'px'; bub.classList.toggle('dn', up);
        bub.querySelector('.cch-a').style.left = Math.max(20, Math.min(bw - 20, (H.l + H.r) / 2 - bub.offsetLeft)) + 'px';
        var d = Math.min(2, window.devicePixelRatio || 1); cv.width = Math.round(W * d); cv.height = Math.round(HH * d); g.setTransform(d, 0, 0, d, 0, 0);
      }
      function finger(x, y, on) { g.beginPath(); g.arc(x, y, on ? 15 : 18, 0, 7); g.fillStyle = on ? '#7fd3f5aa' : '#7fd3f555'; g.fill(); g.lineWidth = 2.5; g.strokeStyle = '#ffffff'; g.stroke(); }
      function frame(now) {
        if (over) return; if (!m.isConnected) { end(true); return; }
        raf = requestAnimationFrame(frame); if (!st || !st.demo || !H) return;
        var t = (now - t0) / 1000, W = stage.clientWidth; g.clearRect(0, 0, W, stage.clientHeight);
        if (st.demo === 'tap') {
          var q = st.tap ? rect(st.tap) : null, x = q ? (q.l + q.r) / 2 : (H.l + H.r) / 2, y = q ? (q.t + q.b) / 2 : (H.t + H.b) / 2, f = t % 1.5, on = f > .55 && f < .85, k = Math.max(0, Math.min(1, (f - .6) / .7));
          if (f > .6) { g.beginPath(); g.arc(x, y, 15 + 22 * k, 0, 7); g.strokeStyle = 'rgba(255,255,255,' + (.8 * (1 - k)).toFixed(2) + ')'; g.lineWidth = 2.5; g.stroke(); } finger(x, y, on);
        } else if (st.demo === 'up') {
          var f2 = t % 2.4, z = f2 < .4 ? 0 : f2 < 1.4 ? (f2 - .4) : f2 < 1.9 ? 1 : 1 - (f2 - 1.9) / .5, yy = (H.t + H.b) / 2 - 74 * (1 - Math.cos(Math.PI * z)) / 2, xx = (H.l + H.r) / 2;
          g.strokeStyle = '#f2d45c'; g.lineWidth = 3; g.lineCap = 'round'; g.beginPath(); g.moveTo(xx + 34, (H.t + H.b) / 2); g.lineTo(xx + 34, (H.t + H.b) / 2 - 74); g.moveTo(xx + 26, (H.t + H.b) / 2 - 64); g.lineTo(xx + 34, (H.t + H.b) / 2 - 76); g.lineTo(xx + 42, (H.t + H.b) / 2 - 64); g.stroke(); finger(xx, yy, z > 0);
        } else if (st.demo === 'write') {
          var w = Math.min(230, (H.r - H.l) * .62), sc = w / 100, ox = (H.l + H.r) / 2 - w / 2, oy = (H.t + H.b) / 2 - 20 * sc, tot = 0, lens = HAND.map(function (s) { var n = 0, j; for (j = 1; j < s.length; j++) n += Math.hypot(s[j][0] - s[j - 1][0], s[j][1] - s[j - 1][1]); tot += n + 14; return n; }), go = (t % 4.2) / 2.9 * tot, a, c, j, hx = 0, hy = 0, dn = false;
          g.strokeStyle = env.pen() === 'w' ? '#fbfaf2' : '#20244a'; g.lineWidth = 3.4; g.lineCap = g.lineJoin = 'round';
          for (a = 0; a < HAND.length; a++) {
            var s = HAND[a]; if (go <= 0) break; g.beginPath(); g.moveTo(ox + s[0][0] * sc, oy + s[0][1] * sc); hx = s[0][0]; hy = s[0][1];
            for (j = 1; j < s.length && go > 0; j++) { c = Math.hypot(s[j][0] - s[j - 1][0], s[j][1] - s[j - 1][1]); var u = Math.min(1, go / c); hx = s[j - 1][0] + (s[j][0] - s[j - 1][0]) * u; hy = s[j - 1][1] + (s[j][1] - s[j - 1][1]) * u; g.lineTo(ox + hx * sc, oy + hy * sc); go -= c; dn = go <= 0; }
            g.stroke(); if (go > 0) { if (go < 14 && HAND[a + 1]) { hx += (HAND[a + 1][0][0] - hx) * go / 14; hy += (HAND[a + 1][0][1] - hy) * go / 14; } go -= 14; }
          }
          finger(ox + hx * sc, oy + hy * sc, dn);
        }
      }
      function step() {
        do { i++; st = L[i]; } while (st && !rect(st.at));
        if (!st) { end(); return; }
        var more = L.slice(i + 1).some(function (x) { return rect(x.at); }), all = L.filter(function (x) { return rect(x.at); });
        bub.querySelector('p').textContent = st.t; bub.querySelector('.cch-f span').textContent = all.length > 1 ? (all.indexOf(st) + 1) + ' / ' + all.length : '';
        bub.querySelector('.cch-go').textContent = more ? '다음' : '알겠습니다'; bub.querySelector('[data-esc]').style.visibility = more ? '' : 'hidden';
        if (st.see) { var e0 = root.querySelector(st.at); if (e0) e0.scrollIntoView({ block: 'center' }); }
        t0 = performance.now(); g.clearRect(0, 0, 9999, 9999); put(); env.sfx(i ? 'tap' : 'hint');
      }
      function end(quiet) { if (over) return; over = true; cancelAnimationFrame(raf); window.removeEventListener('resize', put); document.removeEventListener('keydown', keyd, true); if (m.parentNode) m.parentNode.removeChild(m); if (L.some(function (x) { return x.see; })) { if (root.scrollTop !== top0) root.scrollTop = top0; if (scs) scs.scrollTop = sc0; } env.hold(false); if (!quiet) env.sfx('tap'); if (done) done(); }
      function keyd(e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); e.stopPropagation(); step(); } else if (e.key !== 'Tab') e.stopPropagation(); }
      m.addEventListener('click', function (e) { e.stopPropagation(); if (e.target.closest && e.target.closest('[data-esc]')) { end(); return; } step(); });
      env.hold(true); stage.appendChild(m); window.addEventListener('resize', put); document.addEventListener('keydown', keyd, true); step(); if (!over) raf = requestAnimationFrame(frame);
      return { step: step, end: end, el: m };
    }

    /* 싸우는 차례를 그림 셋으로: 첫 전투의 시작 화면과 게임 설명에 나온다 */
    function how() {
      var m = env.monSrc('c08');
      return '<div class="how3"><div><i class="hw1"><b>3 + 4 = ?</b><s></s><u></u></i><p>식이 내려온다</p></div><div><i class="hw2"><b>7</b><s>치기</s></i><p>값을 적고<br>「치기」</p></div><div><i class="hw3"><b style="background-image:url(' + m + ')"></b><s>−28</s></i><p>문제를 풀어<br>반격한다</p></div></div>';
    }
    /* 게임 설명: 언제든 다시 보는 쪽. 이야기 → 싸우는 법 → 문제 푸는 법 → 그 밖 */
    function help(o) {
      return '<h2>게임 설명</h2><div class="hlps">' +
        '<h3>이야기</h3><p>' + env.gist() + '</p><div class="hlpp" data-p="r1"></div><p>노트를 받은 뒤로, 친구들이 덮어 둔 걱정이 괴물로 보입니다. 나한테만 보입니다.</p><div class="hlpp" data-p="r2"></div><p>그냥 두면 괴물이 자라고, 그 친구는 좋아하던 것을 그만둡니다. 노트에는 그 날짜가 14명 몫이 적혀 있습니다.</p><div class="hlpp" data-p="r3"></div><p>수학 문제를 끝까지 풀면 괴물이 줄어들고, 노트에 적힌 미래가 바뀝니다.</p>' +
        (o.film ? '<button class="btn" data-h="film">여는 이야기 다시 보기</button>' : '') +
        '<h3>대화</h3><p>말이 다 나오면 「넘기기」가 켜집니다. 누르면 다음 말로 넘어갑니다. 한 번 읽은 말은 「건너뛰기」로 넘길 수 있습니다. 놓친 말은 「지난 대화」에서, 지금까지의 줄거리는 학교 화면의 「지난 이야기」에서 다시 봅니다.</p>' +
        '<h3>전투</h3>' + how() + '<p>내려오는 식이 빨간 선에 닿기 전에 값을 적고 「치기」를 누릅니다. 다 막아 내면 문제를 하나 풀어 반격합니다. 괴물마다 버릇이 하나씩 있고, 전투 첫 화면에 적혀 있습니다.</p>' +
        '<h3>문제 풀기</h3><p>답은 숫자판으로 적습니다. 분수는 「분수」, 루트는 「근호」 단추를 씁니다. 답을 낼 기회는 3번이고, 막히면 「힌트」나 「개념 · 푸는 방법 보기」를 누릅니다.</p>' +
        '<h3>필기장</h3><div class="hlpm"><canvas width="640" height="220"></canvas></div><p>문제 위의 「✎ 필기장」을 누르면 종이가 나옵니다. 손가락으로 바로 쓰고, 펜은 검정과 흰색 가운데 고릅니다. 위쪽 막대를 끌면 종이의 크기가 바뀌고, 문제가 길면 「문제 작게」를 누릅니다. 종이가 다 차면 「+장」으로 새 장을 열고, ◀ ▶ 로 앞에 쓴 장을 다시 봅니다.</p>' +
        '<h3>친구</h3><p>학교 화면의 「인연」에서 말을 걸거나 간식을 사 줄 수 있습니다. 가까워질수록 새 이야기와 옷, 물건이 생깁니다.</p>' +
        '<h3>공부만 하고 싶을 때</h3><p>학교 화면 아래쪽에 개념 공부, 예제 풀이, 수능 기출, 오답노트가 있습니다. 이야기를 어디까지 봤든 쓸 수 있습니다.</p>' +
        '</div>' + (o.again ? '<button class="btn" data-h="again" style="width:100%;margin-top:12px">처음 안내 다시 켜기</button>' : '') + '<button class="btn y" data-esc="1" style="width:100%;margin-top:10px">닫기</button>';
    }
    /* 게임 설명 안의 그림: 노트의 그림 셋과, 필기장에 식을 써 보이는 손가락 */
    function helpWire(m) {
      m.querySelectorAll('.hlpp').forEach(function (e) { var d = document.createElement('div'); e.appendChild(d); pic(e.dataset.p, d, true); d.className = 'hlpc'; });
      var cv = m.querySelector('.hlpm canvas'), g = cv.getContext('2d'), t0 = performance.now();
      (function loop(now) {
        if (!m.isConnected) return; requestAnimationFrame(loop); var t = (now - t0) / 1000, w = 640, h = 220, sc = 3.6, ox = 150, oy = 38, go, tot = 0, x; g.fillStyle = '#f6f0dd'; g.fillRect(0, 0, w, h); g.fillStyle = '#d9dff0'; for (x = 0; x < w; x += 40) g.fillRect(x, 0, 2, h); for (x = 0; x < h; x += 40) g.fillRect(0, x, w, 2);
        HAND.forEach(function (s) { for (var j = 1; j < s.length; j++) tot += Math.hypot(s[j][0] - s[j - 1][0], s[j][1] - s[j - 1][1]); }); go = ((t || 0) % 4) / 2.6 * tot; g.strokeStyle = '#20244a'; g.lineWidth = 6; g.lineCap = g.lineJoin = 'round'; var hx = HAND[0][0][0], hy = HAND[0][0][1];
        HAND.forEach(function (s) { if (go <= 0) return; g.beginPath(); g.moveTo(ox + s[0][0] * sc, oy + s[0][1] * sc); for (var j = 1; j < s.length && go > 0; j++) { var c = Math.hypot(s[j][0] - s[j - 1][0], s[j][1] - s[j - 1][1]), u = Math.min(1, go / c); hx = s[j - 1][0] + (s[j][0] - s[j - 1][0]) * u; hy = s[j - 1][1] + (s[j][1] - s[j - 1][1]) * u; g.lineTo(ox + hx * sc, oy + hy * sc); go -= c; } g.stroke(); });
        g.beginPath(); g.arc(ox + hx * sc, oy + hy * sc, 24, 0, 7); g.fillStyle = '#7fd3f599'; g.fill(); g.lineWidth = 4; g.strokeStyle = '#ffffff'; g.stroke();
      })(t0);
    }
    return { pic: pic, load: load, coach: coach, how: how, help: help, helpWire: helpWire, steps: STEPS };
  };
})();
