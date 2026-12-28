// LIMIT 웹판 · 픽셀 배경(학교 장소들)과 소리.
(function () {
  'use strict';
  var W = 96, H = 160;
  function px(g, x, y, w, h, c) { g.fillStyle = c; g.fillRect(x, y, w, h); }
  function grad(g, y0, y1, a, b) { var gr = g.createLinearGradient(0, y0, 0, y1); gr.addColorStop(0, a); gr.addColorStop(1, b); g.fillStyle = gr; g.fillRect(0, y0, W, y1 - y0); }
  function seed(s) { return function () { s = (s * 16807) % 2147483647; return s / 2147483647; }; }
  function windows(g, y, sky1, sky2, n) {
    for (var i = 0; i < n; i++) {
      var x = 6 + i * (84 / n), w = 84 / n - 6;
      px(g, x - 1, y - 1, w + 2, 34, '#5b4636');
      var gr = g.createLinearGradient(0, y, 0, y + 32); gr.addColorStop(0, sky1); gr.addColorStop(1, sky2); g.fillStyle = gr; g.fillRect(x, y, w, 32);
      px(g, x + w / 2 - 0.5, y, 1, 32, '#5b4636'); px(g, x, y + 15, w, 1, '#5b4636');
    }
  }
  function floorBoards(g, y, a, b) { for (var i = y; i < H; i += 4) px(g, 0, i, W, 4, (i / 4) % 2 ? a : b); }
  var R;
  var S = {
    class: function (g) {
      grad(g, 0, 100, '#e9dcc2', '#d8c6a4'); windows(g, 18, '#8fc8ee', '#d6eefb', 3);
      px(g, 0, 98, W, 4, '#7a5b40'); floorBoards(g, 102, '#b98c5b', '#ad8152');
      for (var i = 0; i < 3; i++) { px(g, 8 + i * 30, 118 + (i % 2) * 6, 22, 4, '#8a6243'); px(g, 10 + i * 30, 122 + (i % 2) * 6, 2, 12, '#5f4330'); px(g, 26 + i * 30, 122 + (i % 2) * 6, 2, 12, '#5f4330'); }
      px(g, 0, 58, W, 2, '#c4ad87'); g.globalAlpha = .18; px(g, 10, 52, 30, 60, '#fff8d8'); px(g, 44, 52, 30, 60, '#fff8d8'); g.globalAlpha = 1;
    },
    hall: function (g) {
      grad(g, 0, 96, '#dfe6e8', '#c7d1d4'); px(g, 0, 70, W, 26, '#9fb3b8');
      for (var i = 0; i < 4; i++) { px(g, 4 + i * 24, 20, 16, 40, '#7d6a58'); px(g, 6 + i * 24, 22, 12, 18, '#aee0f5'); px(g, 16 + i * 24, 42, 2, 3, '#e8c26a'); }
      floorBoards(g, 96, '#9aa5a6', '#8d9899'); px(g, 0, 94, W, 2, '#6f7e80');
      px(g, 30, 6, 36, 8, '#2f6f5e'); px(g, 32, 8, 32, 4, '#7fd0a8');
    },
    club: function (g) {
      grad(g, 0, 96, '#e4dccf', '#cfc4b0');
      px(g, 6, 16, 36, 26, '#c8a46c'); for (var i = 0; i < 9; i++) px(g, 9 + (i % 3) * 11, 19 + Math.floor(i / 3) * 7, 8, 5, ['#f6d365', '#9ad0ec', '#f5a3a3', '#b5e3b0'][i % 4]);
      px(g, 54, 20, 34, 22, '#3d6b52'); px(g, 56, 22, 30, 18, '#4f8a69');
      floorBoards(g, 96, '#a98d6b', '#9d8261');
      px(g, 30, 108, 36, 4, '#6e5038'); for (var x = 0; x < 8; x++) for (var y = 0; y < 2; y++) px(g, 32 + x * 4, 104 + y * 2, 4, 2, (x + y) % 2 ? '#222' : '#eee');
    },
    broadcast: function (g) {
      grad(g, 0, H, '#2b2f45', '#1c1f30');
      for (var i = 0; i < 12; i++) px(g, 4 + i * 8, 8, 6, 30, i % 2 ? '#353b58' : '#2f3550');
      px(g, 8, 96, 80, 26, '#3a3f5c'); for (var i = 0; i < 10; i++) { px(g, 12 + i * 7, 100, 3, 14, '#555b7c'); px(g, 12 + i * 7, 104 + (i * 7) % 8, 3, 3, '#cfd3e6'); }
      px(g, 33, 98, 3, 3, '#ff3b3b'); g.globalAlpha = .35; px(g, 30, 95, 9, 9, '#ff3b3b'); g.globalAlpha = 1;
      px(g, 34, 46, 28, 10, '#511'); px(g, 36, 48, 24, 6, '#e8453c'); g.fillStyle = '#fff'; g.font = '5px sans-serif'; g.fillText('ON AIR', 39, 53);
      px(g, 0, 122, W, 38, '#272b40');
    },
    field: function (g) {
      grad(g, 0, 70, '#7cc6f0', '#cdeefc'); px(g, 10, 20, 18, 5, '#fff'); px(g, 14, 17, 10, 4, '#fff'); px(g, 60, 30, 22, 5, '#fff');
      px(g, 0, 62, W, 10, '#5d8f6a'); for (var i = 0; i < 10; i++) px(g, i * 10, 58 - (i % 3) * 2, 8, 6, '#4e7d5b');
      grad(g, 72, H, '#c46a4a', '#a8553a'); for (var k = 0; k < 4; k++) px(g, 0, 84 + k * 18, W, 1, '#f1e3d3');
      px(g, 0, 70, W, 2, '#f1e3d3');
    },
    gym: function (g) {
      grad(g, 0, 90, '#d9c7a3', '#c2ad86'); for (var i = 0; i < 6; i++) px(g, i * 18, 0, 2, 90, '#a38c66');
      px(g, 38, 22, 20, 14, '#f4f4f4'); px(g, 41, 25, 14, 8, '#e05a3a'); px(g, 44, 36, 8, 2, '#e0763a');
      floorBoards(g, 90, '#d9a96a', '#cf9e5f'); px(g, 0, 120, W, 1, '#fff'); px(g, 47, 90, 1, 70, '#fff');
    },
    library: function (g) {
      grad(g, 0, H, '#3c2f2a', '#2a201c');
      var r = seed(7);
      for (var row = 0; row < 5; row++) {
        px(g, 0, 10 + row * 22, W, 2, '#6b4a33');
        for (var x = 2; x < W - 2;) { var w = 2 + Math.floor(r() * 3), h = 12 + Math.floor(r() * 6); px(g, x, 10 + row * 22 - h, w, h, ['#a83f3f', '#3f6fa8', '#d9b44a', '#4f8f5f', '#8a5aa8', '#d97a3f', '#e8e0cc'][Math.floor(r() * 7)]); x += w + (r() < .1 ? 3 : 0); }
      }
      px(g, 0, 118, W, 42, '#4a3528'); px(g, 10, 126, 76, 6, '#6e5038');
      g.globalAlpha = .25; px(g, 60, 0, 30, 160, '#ffd98a'); g.globalAlpha = 1;
    },
    art: function (g) {
      grad(g, 0, 100, '#f2ead8', '#e4d8bd'); windows(g, 14, '#ffb36b', '#ffe3b0', 2);
      px(g, 58, 58, 26, 34, '#fbfbf6'); px(g, 60, 60, 22, 30, '#9ad0ec'); px(g, 60, 74, 22, 16, '#f6c26b'); px(g, 70, 64, 6, 6, '#e8453c'); px(g, 76, 82, 5, 6, '#fbfbf6');
      px(g, 70, 92, 2, 22, '#7a5b40'); px(g, 62, 92, 2, 22, '#7a5b40');
      floorBoards(g, 100, '#c9b38f', '#bfa983');
      var c = ['#e8453c', '#f6d365', '#4f8f5f', '#3f6fa8', '#8a5aa8']; for (var i = 0; i < 5; i++) px(g, 10 + i * 6, 120, 4, 4, c[i]);
    },
    roof: function (g) {
      grad(g, 0, 110, '#ff9a6b', '#ffd9a8'); px(g, 64, 40, 12, 12, '#fff1c9');
      px(g, 0, 70, W, 40, '#e88a68'); for (var i = 0; i < 7; i++) px(g, i * 14, 64 + (i % 2) * 4, 12, 20, '#c86f58');
      px(g, 0, 100, W, 2, '#3b3b48'); for (var i = 0; i < 24; i++) px(g, i * 4, 84, 1, 18, '#3b3b48'); px(g, 0, 84, W, 1, '#3b3b48');
      px(g, 0, 110, W, 50, '#8c8f99'); for (var i = 0; i < 6; i++) px(g, 0, 112 + i * 8, W, 1, '#7d808a');
      px(g, 14, 92, 2, 18, '#333'); px(g, 10, 88, 10, 4, '#444');
    },
    /* 밤의 옥상(모두가 유성우를 보러 모이는 밤). 망원경은 그리지 않는다: 14장의 결말에 따라 있을 수도 없을 수도 있다.
       동쪽 하늘에 오리온자리가 막 떠오르는 모습(삼태성이 세로로 선다)과 돗자리, 붉은 손전등을 그린다. */
    roofn: function (g) {
      grad(g, 0, 110, '#060a22', '#27306a'); var r = seed(23), i;
      for (i = 0; i < 64; i++) px(g, Math.floor(r() * W), Math.floor(r() * 80), 1, 1, r() < .2 ? '#fff6c2' : r() < .5 ? '#c9d4ff' : '#7f8fd8');
      g.globalAlpha = .35; px(g, 56, 49, 3, 3, '#ffb38a'); px(g, 79, 49, 3, 3, '#d6e4ff'); g.globalAlpha = 1;
      px(g, 57, 50, 1, 1, '#ffc9a6'); px(g, 80, 50, 1, 1, '#f2f6ff'); px(g, 66, 39, 1, 1, '#e6ecff'); px(g, 71, 61, 1, 1, '#e6ecff');
      px(g, 67, 53, 1, 1, '#f2f6ff'); px(g, 68, 50, 1, 1, '#f2f6ff'); px(g, 69, 47, 1, 1, '#f2f6ff');
      px(g, 0, 70, W, 40, '#161c44'); for (i = 0; i < 7; i++) px(g, i * 14, 64 + (i % 2) * 4, 12, 20, '#0f1433');
      [[3, 72], [8, 78], [18, 76], [31, 70], [36, 79], [45, 75], [59, 71], [64, 77], [74, 74], [87, 70], [90, 79]].forEach(function (p) { px(g, p[0], p[1], 2, 2, '#e9c46a'); });
      px(g, 0, 100, W, 2, '#05060f'); for (i = 0; i < 24; i++) px(g, i * 4, 84, 1, 18, '#05060f'); px(g, 0, 84, W, 1, '#05060f');
      px(g, 0, 110, W, 50, '#2a2d47'); for (i = 0; i < 6; i++) px(g, 0, 112 + i * 8, W, 1, '#21243a');
      px(g, 4, 118, 40, 9, '#3f5f8a'); px(g, 4, 118, 40, 1, '#5478a8'); px(g, 50, 121, 42, 10, '#7b4a5e'); px(g, 50, 121, 42, 1, '#9a6078');
      px(g, 12, 134, 44, 11, '#3d6b5c'); px(g, 12, 134, 44, 1, '#52897a'); px(g, 60, 138, 34, 12, '#6a5a8c'); px(g, 60, 138, 34, 1, '#8573ab');
      g.globalAlpha = .28; px(g, 43, 112, 9, 8, '#ff5a4a'); g.globalAlpha = 1; px(g, 46, 114, 3, 4, '#3a2a30'); px(g, 47, 113, 1, 1, '#ff6b5a');
    },
    night: function (g) {
      grad(g, 0, H, '#0c1230', '#1c1840'); var r = seed(11);
      for (var i = 0; i < 40; i++) px(g, Math.floor(r() * W), Math.floor(r() * 80), 1, 1, r() < .2 ? '#fff6c2' : '#9fb0ff');
      px(g, 6, 20, 34, 40, '#141a3a'); px(g, 8, 22, 30, 36, '#1d2a5a'); px(g, 22, 22, 1, 36, '#141a3a');
      px(g, 0, 110, W, 50, '#221c2e'); px(g, 50, 96, 40, 6, '#4b3a30'); px(g, 54, 102, 2, 20, '#3a2c24');
      px(g, 76, 82, 2, 14, '#888'); px(g, 72, 80, 10, 3, '#bbb'); g.globalAlpha = .3; px(g, 60, 86, 30, 14, '#ffe9a8'); g.globalAlpha = 1; px(g, 62, 92, 14, 4, '#f4ecd8');
    },
    gate: function (g) {
      grad(g, 0, 100, '#b9d4ea', '#eef3f7'); var r = seed(5);
      px(g, 0, 60, W, 40, '#8b9aa8'); px(g, 10, 40, 76, 30, '#c9cfd6'); for (var i = 0; i < 6; i++) px(g, 14 + i * 12, 46, 8, 8, '#9fc3dc');
      px(g, 0, 96, W, 64, '#e4e9ee'); px(g, 4, 70, 6, 40, '#6b7280'); px(g, 86, 70, 6, 40, '#6b7280');
      px(g, 14, 76, 68, 8, '#d94a4a'); g.fillStyle = '#fff'; g.font = '5px sans-serif'; g.fillText('수능 대박!', 34, 82);
      for (var i = 0; i < 30; i++) px(g, Math.floor(r() * W), Math.floor(r() * 150), 1, 1, '#ffffff');
    },
    /* 집 앞(수능 날 아침). 해가 막 뜨는 하늘, 불 켜진 내 방 창, 공동 현관 */
    home: function (g) {
      grad(g, 0, 106, '#93b4de', '#ffdcb4'); var i, k;
      px(g, 0, 56, 19, 50, '#b7b6cb'); px(g, 82, 50, 14, 56, '#b7b6cb'); for (i = 0; i < 5; i++) { px(g, 3, 60 + i * 8, 4, 3, i === 2 ? '#ffe9a8' : '#a3a5bf'); px(g, 11, 60 + i * 8, 4, 3, '#a3a5bf'); px(g, 86, 55 + i * 8, 5, 3, i === 3 ? '#ffe9a8' : '#a3a5bf'); }
      px(g, 22, 30, 57, 76, '#dbbfa2'); px(g, 22, 30, 57, 1, '#ecd6bd'); px(g, 20, 26, 61, 4, '#8a6753'); px(g, 20, 29, 61, 1, '#6f5142');
      for (k = 0; k < 2; k++) for (i = 0; i < 3; i++) { var x = 27 + i * 18, y = 37 + k * 19, on = !k && !i; px(g, x - 1, y - 1, 13, 12, '#8a6753'); px(g, x, y, 11, 10, on ? '#ffe7a0' : '#86abc9'); px(g, x + 5, y, 1, 10, '#8a6753'); if (!on) px(g, x + 1, y + 1, 3, 1, '#b9d6ea'); }
      px(g, 38, 76, 26, 4, '#6f5142'); px(g, 38, 76, 26, 1, '#94735c'); px(g, 42, 80, 18, 26, '#7a5b48'); px(g, 44, 82, 14, 24, '#a7cbdc'); px(g, 50, 82, 1, 24, '#7a5b48'); px(g, 48, 94, 1, 3, '#e8c26a'); px(g, 52, 94, 1, 3, '#e8c26a');
      px(g, 66, 88, 9, 10, '#9d4f45'); px(g, 67, 90, 7, 1, '#f1d9c0'); px(g, 67, 94, 7, 1, '#f1d9c0');
      px(g, 0, 106, W, 54, '#c9beb4'); px(g, 0, 106, W, 2, '#a99c92'); for (i = 0; i < 5; i++) px(g, 0, 116 + i * 10, W, 1, '#bcb0a6'); px(g, 34, 106, 34, 54, '#dcd2c7'); for (i = 0; i < 5; i++) px(g, 34, 112 + i * 10, 34, 1, '#cbbfb3');
      px(g, 0, 97, 22, 10, '#7d9668'); px(g, 0, 97, 22, 2, '#93ab7c'); px(g, 79, 97, 17, 10, '#7d9668'); px(g, 79, 97, 17, 2, '#93ab7c');
      px(g, 8, 66, 2, 42, '#565c6b'); px(g, 8, 64, 9, 2, '#565c6b'); px(g, 14, 66, 4, 2, '#fff3c0'); g.globalAlpha = .22; px(g, 11, 68, 10, 12, '#fff3c0'); g.globalAlpha = 1;
    },
    yard: function (g) { S.field(g); px(g, 30, 70, 36, 20, '#e8d7b8'); px(g, 30, 66, 36, 4, '#c44'); }
  };
  var canvases = {};
  function draw(name) {
    name = S[name] ? name : 'hall';
    if (canvases[name]) return canvases[name];
    var c = document.createElement('canvas'); c.width = W; c.height = H;
    var g = c.getContext('2d'); g.imageSmoothingEnabled = false; S[name](g);
    canvases[name] = c.toDataURL(); return canvases[name];
  }

  // ── 소리 ──
  // 배경음악: 분위기마다 bgm/이름.mp3 한 파일이고, 그 안에 곡이 두세 개 이어 붙어 있다(music/packbgm.py 가 만든다).
  // BGM[이름] = { n: 파일 전체 바이트, v: [[시작 바이트, 바이트 수, 한 바퀴 길이(초)], …] }. 곡 하나하나는 [끝 0.3초 | 한 바퀴 | 처음 0.3초] 꼴의 온전한 mp3 다.
  // 곡은 사람마다 정해져 있다(SONG): 같은 사람의 같은 상황에서는 언제나 같은 곡이 나오고, 그 상황이 이어지는 동안 그 곡만 되풀이된다.
  // (처음에는 같은 분위기가 다시 나올 때마다, 또 한 바퀴가 끝날 때마다 다음 곡으로 넘겼는데, 사람과 상황마다 한 곡으로 정해 달라고 해서 바꿨다.)
  var A = null, master = null, sfxOn = true, bgmOn = true, cache = {};
  var PRE = 0.3, BGM = /*BGM*/{ story: { n: 1820870, v: [[0, 539996, 53.33333], [539996, 588584, 58.18181], [1128580, 692290, 68.57143]] }, hub: { n: 867094, v: [[0, 443082, 43.63637], [443082, 424012, 41.73914]] }, sad: { n: 1043159, v: [[0, 503163, 49.65517], [503163, 539996, 53.33333]] }, tense: { n: 925608, v: [[0, 385612, 37.89474], [385612, 539996, 53.33333]] }, warm: { n: 1080776, v: [[0, 525629, 51.89188], [525629, 555147, 54.85714]] }, battle: { n: 749805, v: [[0, 306723, 30.0], [306723, 443082, 43.63637]] }, urgent: { n: 643486, v: [[0, 252910, 24.61537], [252910, 390576, 38.4]] }, boss: { n: 728123, v: [[0, 285041, 27.82608], [285041, 443082, 43.63637]] }, play: { n: 687371, v: [[0, 337808, 33.10345], [337808, 349563, 34.28571]] }, rush: { n: 781412, v: [[0, 385612, 37.89474], [385612, 395800, 38.91891]] }, true: { n: 1585768, v: [[0, 692290, 68.57143], [692290, 406772, 40.0], [1099062, 486706, 48.0, 1]] } }/*BGM*/;
  var ALIAS = { tower: 'urgent' }, BVOL = .8, SVOL = .7;
  /* SONG[사람] = 상황마다 몇 번째 곡인가(0부터). 차례: story hub sad tense warm battle urgent play boss rush.
     이어지는 두 장이 같은 대화 곡을 쓰지 않고, 열여섯 사람의 묶음이 모두 다르도록 골랐다. 표에 없는 사람이나 상황은 0번 곡이다. */
  var SKEY = ['story', 'hub', 'sad', 'tense', 'warm', 'battle', 'urgent', 'play', 'boss', 'rush'];
  var SONG = { c08: '0000001000', c05: '1110100101', c07: '0011010000', c12: '2101101101', c13: '0010110001', c03: '1101011100', c06: '2010101101',
    c09: '1101010000', c14: '0001101001', c02: '2110010100', c10: '1001001001', c15: '0110110100', c04: '2001101100', c11: '1110010001', c01: '0000000000', c16: '2111111111' };
  /* 진엔딩의 곡은 사람이 아니라 쓰임으로 고른다: back 되걷는 길 · fwd 앞으로 · pf 옥상의 피아노(한 번만) */
  function songOf(name, who) { if (name === 'true') return Math.max(0, ['back', 'fwd', 'pf'].indexOf(who)); var t = SONG[who], k = SKEY.indexOf(name), n = BGM[name].v.length; return t && k >= 0 ? (+t.charAt(k) || 0) % n : 0; }
  var raw = {}, part = {}, dec = {}, order = [], cur = null, curSong = null, curWho = null, curKey = null, pend = null, token = 0, unlocked = false, how = {}, noRange = false;
  // 음악은 모두 bus 를 거친다. bus 의 크기 = 고른 음악 크기(BLV) × 잠깐 낮추기(duckK). 효과음은 SLV 를 곱한다.
  var bus = null, BLV = .85, SLV = 1, duckK = 1, BLVS = [.5, .85, 1.15], SLVS = [.55, 1, 1.25];
  function ctx() {
    if (!A) { try { A = new (window.AudioContext || window.webkitAudioContext)(); master = A.createGain(); master.connect(A.destination); bus = A.createGain(); bus.gain.value = BLV * duckK; bus.connect(master); } catch (e) { A = null; } }
    if (A && A.state !== 'running' && !document.hidden) { try { A.resume(); } catch (e) { } }
    return A;
  }
  function unlock() { unlocked = true; var a = ctx(); if (a) loadPack(a); if (a && bgmOn && curSong && !cur && pend !== curKey) again(); return a; }
  function decode(a, buf) { return new Promise(function (ok, no) { var p = a.decodeAudioData(buf, ok, no); if (p && p.then) p.then(ok, no); }); }
  // 효과음: 모든 소리가 sfx/pack.wav 한 파일에 이어 붙어 있다. SPK[이름] = [시작 초, 길이 초] (music/pack.py 가 만든다).
  // 처음 한 번 받아 풀어서 소리마다 잘라 둔다. rate 로 음높이를 바꿔 틀 수 있다(받아치기에서 이어 칠수록 높아지는 소리).
  var SPK = /*SPK*/{ assist: [0.0, 0.9], bad: [0.98, 0.55002], card: [1.61002, 1.5], chalk: [3.19002, 0.5], clear: [3.77002, 3.0], combo: [6.85002, 0.5], elite: [7.43002, 0.8], fever: [8.31002, 0.8], hint: [9.19002, 1.0], hit: [10.27002, 0.45002], hurt: [10.80005, 0.7], key: [11.58005, 0.1], lose: [11.76005, 2.0], miss: [13.84005, 0.28], multi: [14.20005, 0.7], note: [14.98005, 2.2], ok: [17.26005, 0.85002], outfit: [18.19007, 1.4], perfect: [19.67007, 1.3], pop: [21.05007, 0.24], rank: [21.37007, 1.6], select: [23.05007, 0.45002], slash: [23.58009, 0.3], start: [23.96009, 1.3], sys: [25.34009, 0.5], talk: [25.92009, 0.09002], tap: [26.09011, 0.16], warn: [26.33011, 0.5], wclear: [26.91011, 0.8], win: [27.79011, 2.0], wstart: [29.87011, 1.0], tick: [30.95011, 0.04], tpen: [31.07011, 0.06998], tsys: [31.22009, 0.04499], vo0: [31.34508, 0.06], vo1: [31.48508, 0.06], vo2: [31.62508, 0.06], vo3: [31.76508, 0.06], vo4: [31.90508, 0.06], vo5: [32.04508, 0.06], vo6: [32.18508, 0.06], vo7: [32.32508, 0.06], vo8: [32.46508, 0.06], vo9: [32.60508, 0.06], vo10: [32.74508, 0.06], vo11: [32.88508, 0.06], vn: [33.02508, 0.04499], yes0: [33.15007, 0.46], yes1: [33.69007, 0.46], yesbig: [34.23007, 1.0], lock: [35.31007, 0.34], pencil: [35.73007, 1.14998], dopen: [36.96005, 0.62], knock: [37.66005, 1.14998], lamp: [38.89002, 0.2], step: [39.17002, 0.2], rip: [39.45002, 0.86], bell: [40.39002, 2.4], strike: [42.87002, 0.36], shoot: [43.31002, 2.6], shut: [45.99002, 1.74998] }/*SPK*/, packP = null;
  function loadPack(a) {
    /* 표(SPK)와 파일의 길이가 다르면 브라우저가 예전 파일을 쥐고 있는 것이다(소리를 늘린 직후). 그때는 새로 받아 온다. */
    var end = 0; Object.keys(SPK).forEach(function (n) { end = Math.max(end, SPK[n][0] + SPK[n][1]); });
    var get = function (opt) { return fetch('sfx/pack.wav', opt).then(function (r) { if (!r.ok) throw 0; return r.arrayBuffer(); }).then(function (b) { return decode(a, b); }); };
    if (!packP) packP = get().then(function (buf) { return Math.abs(buf.duration - end) > .2 ? get({ cache: 'reload' }).catch(function () { return buf; }) : buf; }).then(function (buf) {
      var ch = buf.getChannelData(0), sr = buf.sampleRate;
      Object.keys(SPK).forEach(function (n) { var i0 = Math.round(SPK[n][0] * sr), len = Math.min(ch.length - i0, Math.round(SPK[n][1] * sr)); if (len <= 0) return; var sb = a.createBuffer(1, len, sr); sb.getChannelData(0).set(ch.subarray(i0, i0 + len)); cache[n] = sb; });
    }).catch(function () { packP = null; });
    return packP;
  }
  function sfx(name, rate, vol) {
    if (!sfxOn || !SPK.hasOwnProperty(name)) return; var a = ctx(); if (!a) return;
    function play(buf) { var s = a.createBufferSource(); s.buffer = buf; if (rate) s.playbackRate.value = rate; var gn = a.createGain(); gn.gain.value = SVOL * SLV * (vol || 1); s.connect(gn); gn.connect(master); s.start(); }
    if (cache[name]) { play(cache[name]); return; }
    var t0 = Date.now(); loadPack(a).then(function () { if (cache[name] && Date.now() - t0 < 350) play(cache[name]); });
  }
  function blip(f, d, type, vol) {
    if (!sfxOn) return; var a = ctx(); if (!a) return;
    var o = a.createOscillator(), g = a.createGain(); o.type = type || 'sine'; o.frequency.value = f;
    g.gain.setValueAtTime((vol || .06) * SLV, a.currentTime); g.gain.exponentialRampToValueAtTime(.0001, a.currentTime + d);
    o.connect(g); g.connect(master); o.start(); o.stop(a.currentTime + d);
  }
  /* 파일 통째로. 크기가 표와 다르면 브라우저나 서버가 예전 파일을 쥐고 있는 것이라 한 번 새로 받아 본다. */
  function whole(name, opt) { return fetch('bgm/' + name + '.mp3', opt).then(function (r) { if (!r.ok) throw 0; return r.arrayBuffer(); }); }
  function fresh(name, b) { return b.byteLength === BGM[name].n ? b : whole(name, { cache: 'reload' }).catch(function () { return b; }); }
  function getAll(name) {
    if (!raw[name]) { raw[name] = whole(name).then(function (b) { return fresh(name, b); }); raw[name].catch(function () { delete raw[name]; }); }
    return raw[name];
  }
  /* 곡 하나의 바이트. 먼저 그 부분만 달라고 하고(Range), 서버가 통째로 주면 잘라 쓴다. 끝내 크기가 안 맞으면 파일 전체를 예전처럼 한 곡으로 쓴다(old). */
  function getPart(name, i) {
    var m = BGM[name], v = m.v[i], key = name + '#' + i; if (part[key]) return part[key];
    var cut = function () { return getAll(name).then(function (b) { if (b.byteLength !== m.n) { how[name] = 'old'; return { buf: b, old: true }; } if (how[name] !== 'range') how[name] = 'whole'; return { buf: b.slice(v[0], v[0] + v[1]) }; }); };
    var p = raw[name] || noRange ? cut() : fetch('bgm/' + name + '.mp3', { headers: { Range: 'bytes=' + v[0] + '-' + (v[0] + v[1] - 1) } }).then(function (r) {
      if (r.status === 206) {
        var cr = /\/(\d+)\s*$/.exec(r.headers.get('Content-Range') || '');
        return r.arrayBuffer().then(function (b) { if (b.byteLength === v[1] && (!cr || +cr[1] === m.n)) { how[name] = 'range'; return { buf: b }; } return cut(); });
      }
      if (!r.ok) throw 0;
      noRange = true;                                              // 이 서버는 부분 요청을 받지 않는다. 받은 것을 통째로 쥐고 잘라 쓴다.
      if (!raw[name]) { raw[name] = r.arrayBuffer().then(function (b) { return fresh(name, b); }); raw[name].catch(function () { delete raw[name]; }); }
      return cut();
    }).catch(function () { return cut(); });
    part[key] = p; p.then(function () { if (how[name] !== 'range') delete part[key]; }, function () { delete part[key]; });   // 통째로 쥔 파일에서 자른 조각은 따로 쥐지 않는다
    return p;
  }
  function getBuf(a, name, i) {
    var key = name + '#' + i;
    if (dec[key]) { order.splice(order.indexOf(key), 1); order.push(key); return dec[key]; }
    var p = dec[key] = getPart(name, i).then(function (o) { return decode(a, o.buf.slice(0)).then(function (buf) { return { buf: buf, old: !!o.old, len: o.old ? Math.max(1, buf.duration - 2 * PRE) : BGM[name].v[i][2] }; }); });
    order.push(key); p.catch(function () { delete dec[key]; var k = order.indexOf(key); if (k >= 0) order.splice(k, 1); });
    while (order.length > 2) delete dec[order.shift()];          // 풀어 둔 소리는 두 곡까지만 쥔다(메모리)
    return p;
  }
  function hush(c, fade) {
    if (!c || !A) return; var t = A.currentTime;
    try { c.g.gain.cancelScheduledValues(t); c.g.gain.setValueAtTime(c.g.gain.value, t); c.g.gain.linearRampToValueAtTime(0, t + fade); c.s.stop(t + fade + .05); } catch (e) { }
    setTimeout(function () { try { c.s.disconnect(); c.g.disconnect(); } catch (e) { } }, (fade + .2) * 1000);
  }
  function stopCur(fade) { var c = cur; cur = null; hush(c, fade); }
  /* 곡 i 를 at 부터 튼다. 다른 곡을 틀라고 할 때까지 그 곡만 되풀이한다. */
  function play(a, name, i, res, at, my) {
    var s = a.createBufferSource(), g = a.createGain(), len = res.len;
    s.buffer = res.buf; s.loop = res.old || !BGM[name].v[i][3]; s.loopStart = PRE; s.loopEnd = Math.min(PRE + len, res.buf.duration);
    g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(BVOL, at + (s.loop ? .5 : .03));      // 한 번만 나오는 곡은 첫 음부터 제 크기로
    s.connect(g); g.connect(bus); s.start(at, PRE);
    cur = { s: s, g: g, name: name, i: i, len: len, my: my, at: at };
  }
  /* who: 누구의 곡인가(인물 id). 같은 상황이라도 사람이 다르면 곡이 다를 수 있다. */
  function bgm(name, who) {
    name = typeof name === 'string' ? (ALIAS.hasOwnProperty(name) ? ALIAS[name] : name) : null; if (name && !BGM.hasOwnProperty(name)) name = 'story';
    var i = name ? songOf(name, who) : 0, key = name ? name + '#' + i : null;
    if (key === curKey) { curWho = who || null; return; }
    curKey = key; curSong = name || null; curWho = who || null; var my = ++token; if (duckK !== 1) duck(1);
    if (!bgmOn || !name || !unlocked) { pend = null; stopCur(.4); return; }
    var a = ctx(); if (!a) return;
    stopCur(.7); pend = key;
    getBuf(a, name, i).then(function (res) {
      if (my !== token || !bgmOn) return; pend = null;
      play(a, name, i, res, a.currentTime + .05, my);
    }).catch(function () { if (my === token) { curSong = null; curKey = null; pend = null; } });
  }
  /* 곧 틀 곡을 미리 받아 둔다. 지금 나오는 곡이 처음부터 얼마나 지났는지(초, 안 나오면 -1): 해설 글을 곡에 맞출 때 쓴다. */
  function pre(name, who) { if (!bgmOn || !BGM.hasOwnProperty(name)) return; var a = ctx(); if (a) getBuf(a, name, songOf(name, who)).catch(function () { }); }
  function pos(name, who) { return cur && A && cur.name === name && cur.i === songOf(name, who) ? A.currentTime - cur.at : -1; }
  function again() { var c = curSong, w = curWho; curSong = null; curKey = null; bgm(c, w); }
  function busTo(sec) { if (!A || !bus) return; var t = A.currentTime; try { bus.gain.cancelScheduledValues(t); bus.gain.setValueAtTime(bus.gain.value, t); bus.gain.linearRampToValueAtTime(BLV * duckK, t + (sec || .01)); } catch (e) { bus.gain.value = BLV * duckK; } }
  /* 음악·효과음 크기: 1 작게 · 2 보통 · 3 크게 */
  function vol(b, s2) { BLV = BLVS[b - 1] || BLVS[1]; SLV = SLVS[s2 - 1] || SLVS[1]; busTo(.15); }
  /* 잠깐 낮추기: 이야기 속 놀이처럼 곡은 그대로 두고 소리만 줄일 때. k = 1 이면 되돌린다. 곡이 바뀌면 저절로 풀린다. */
  function duck(k) { duckK = k > 0 && k < 1 ? k : 1; busTo(.45); }
  function setSound(sf, bg) { sfxOn = sf; var was = bgmOn; bgmOn = bg; if (!bg) { stopCur(.3); token++; } else if (!was || !cur) again(); }
  /* 화면이 가려지면(다른 앱·탭) 소리를 멈추고, 돌아오면 잇는다. */
  document.addEventListener('visibilitychange', function () { if (!A) return; try { if (document.hidden) A.suspend(); else if (unlocked) A.resume(); } catch (e) { } });
  window.addEventListener('pagehide', function () { if (A) { try { A.suspend(); } catch (e) { } } });
  window.addEventListener('pageshow', function () { if (A && unlocked && !document.hidden) { try { A.resume(); } catch (e) { } } });

  window.BG = { draw: draw, names: Object.keys(S) };
  window.SND = { has: function (n) { return !!cache[n]; }, sfx: sfx, blip: blip, bgm: bgm, set: setSound, vol: vol, duck: duck, pre: pre, pos: pos, unlock: unlock, on: function () { return !!A && A.state === 'running'; }, now: function () { return curSong; }, songOf: function (name, who) { return BGM.hasOwnProperty(name) ? songOf(name, who) : 0; },
    lv: function () { return { b: BLV, s: SLV, d: duckK, g: bus ? bus.gain.value : null, n: cur ? cur.name : null, v: cur ? cur.i : null, key: curKey, who: curWho, at: cur ? cur.at : null, t: A ? A.currentTime : null, len: cur ? cur.len : null, how: how, dec: order.slice() }; } };
})();
