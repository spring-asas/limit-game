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
  // 배경음악: bgm/이름.mp3 를 받아 풀어서 끊김 없이 되풀이한다. 파일은 [끝 0.3초 | 한 바퀴 | 처음 0.3초] 꼴이고, LOOP 값이 한 바퀴 길이(초)다.
  var A = null, master = null, sfxOn = true, bgmOn = true, cache = {};
  var PRE = 0.3, LOOP = { story: 53.33333, hub: 43.63637, sad: 49.65517, tense: 37.89474, battle: 30.0, urgent: 24.61537, boss: 27.82608, warm: 51.89188, play: 33.10345, rush: 37.89474 };
  var ALIAS = { tower: 'urgent' }, BVOL = .8, SVOL = .7;
  var raw = {}, dec = {}, order = [], cur = null, curSong = null, pend = null, token = 0, unlocked = false;
  function ctx() {
    if (!A) { try { A = new (window.AudioContext || window.webkitAudioContext)(); master = A.createGain(); master.connect(A.destination); } catch (e) { A = null; } }
    if (A && A.state !== 'running' && !document.hidden) { try { A.resume(); } catch (e) { } }
    return A;
  }
  function unlock() { unlocked = true; var a = ctx(); if (a) loadPack(a); if (a && bgmOn && curSong && !cur && pend !== curSong) { var c = curSong; curSong = null; bgm(c); } return a; }
  function decode(a, buf) { return new Promise(function (ok, no) { var p = a.decodeAudioData(buf, ok, no); if (p && p.then) p.then(ok, no); }); }
  // 효과음: 모든 소리가 sfx/pack.wav 한 파일에 이어 붙어 있다. SPK[이름] = [시작 초, 길이 초] (music/pack.py 가 만든다).
  // 처음 한 번 받아 풀어서 소리마다 잘라 둔다. rate 로 음높이를 바꿔 틀 수 있다(받아치기에서 이어 칠수록 높아지는 소리).
  var SPK = /*SPK*/{ assist: [0.0, 0.9], bad: [0.98, 0.55002], card: [1.61002, 1.5], chalk: [3.19002, 0.5], clear: [3.77002, 3.0], combo: [6.85002, 0.5], elite: [7.43002, 0.8], fever: [8.31002, 0.8], hint: [9.19002, 1.0], hit: [10.27002, 0.45002], hurt: [10.80005, 0.7], key: [11.58005, 0.1], lose: [11.76005, 2.0], miss: [13.84005, 0.28], multi: [14.20005, 0.7], note: [14.98005, 2.2], ok: [17.26005, 0.85002], outfit: [18.19007, 1.4], perfect: [19.67007, 1.3], pop: [21.05007, 0.24], rank: [21.37007, 1.6], select: [23.05007, 0.45002], slash: [23.58009, 0.3], start: [23.96009, 1.3], sys: [25.34009, 0.5], talk: [25.92009, 0.09002], tap: [26.09011, 0.16], warn: [26.33011, 0.5], wclear: [26.91011, 0.8], win: [27.79011, 2.0], wstart: [29.87011, 1.0], tick: [30.95011, 0.04], tpen: [31.07011, 0.06998], tsys: [31.22009, 0.04499] }/*SPK*/, packP = null;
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
    function play(buf) { var s = a.createBufferSource(); s.buffer = buf; if (rate) s.playbackRate.value = rate; var gn = a.createGain(); gn.gain.value = SVOL * (vol || 1); s.connect(gn); gn.connect(master); s.start(); }
    if (cache[name]) { play(cache[name]); return; }
    var t0 = Date.now(); loadPack(a).then(function () { if (cache[name] && Date.now() - t0 < 350) play(cache[name]); });
  }
  function blip(f, d, type, vol) {
    if (!sfxOn) return; var a = ctx(); if (!a) return;
    var o = a.createOscillator(), g = a.createGain(); o.type = type || 'sine'; o.frequency.value = f;
    g.gain.setValueAtTime(vol || .06, a.currentTime); g.gain.exponentialRampToValueAtTime(.0001, a.currentTime + d);
    o.connect(g); g.connect(master); o.start(); o.stop(a.currentTime + d);
  }
  function getRaw(name) {
    if (!raw[name]) raw[name] = fetch('bgm/' + name + '.mp3').then(function (r) { if (!r.ok) throw 0; return r.arrayBuffer(); }).catch(function (e) { delete raw[name]; throw e; });
    return raw[name];
  }
  function getBuf(a, name) {
    if (dec[name]) { order.splice(order.indexOf(name), 1); order.push(name); return dec[name]; }
    var p = dec[name] = getRaw(name).then(function (b) { return decode(a, b.slice(0)); });
    order.push(name); p.catch(function () { delete dec[name]; var i = order.indexOf(name); if (i >= 0) order.splice(i, 1); });
    while (order.length > 2) delete dec[order.shift()];          // 풀어 둔 소리는 두 곡까지만 쥔다(메모리)
    return p;
  }
  function stopCur(fade) {
    var c = cur; cur = null; if (!c || !A) return;
    var t = A.currentTime; try { c.g.gain.cancelScheduledValues(t); c.g.gain.setValueAtTime(c.g.gain.value, t); c.g.gain.linearRampToValueAtTime(0, t + fade); c.s.stop(t + fade + .05); } catch (e) { }
    setTimeout(function () { try { c.s.disconnect(); c.g.disconnect(); } catch (e) { } }, (fade + .2) * 1000);
  }
  function bgm(name) {
    name = typeof name === 'string' ? (ALIAS.hasOwnProperty(name) ? ALIAS[name] : name) : null; if (name && !LOOP.hasOwnProperty(name)) name = 'story';
    if (name === curSong) return; curSong = name || null; var my = ++token;
    if (!bgmOn || !name || !unlocked) { pend = null; stopCur(.4); return; }
    var a = ctx(); if (!a) return;
    stopCur(.7); pend = name;
    getBuf(a, name).then(function (buf) {
      if (my !== token || !bgmOn) return; pend = null;
      var s = a.createBufferSource(), g = a.createGain(), t = a.currentTime + .05;
      s.buffer = buf; s.loop = true; s.loopStart = PRE; s.loopEnd = Math.min(PRE + LOOP[name], buf.duration);
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(BVOL, t + .5);
      s.connect(g); g.connect(master); s.start(t, PRE); cur = { s: s, g: g, name: name };
    }).catch(function () { if (my === token) { curSong = null; pend = null; } });
  }
  function setSound(sf, bg) { sfxOn = sf; var was = bgmOn; bgmOn = bg; if (!bg) { stopCur(.3); token++; } else if (!was || !cur) { var c = curSong; curSong = null; bgm(c); } }
  /* 화면이 가려지면(다른 앱·탭) 소리를 멈추고, 돌아오면 잇는다. */
  document.addEventListener('visibilitychange', function () { if (!A) return; try { if (document.hidden) A.suspend(); else if (unlocked) A.resume(); } catch (e) { } });
  window.addEventListener('pagehide', function () { if (A) { try { A.suspend(); } catch (e) { } } });
  window.addEventListener('pageshow', function () { if (A && unlocked && !document.hidden) { try { A.resume(); } catch (e) { } } });

  /* ── 말소리 ── 대사가 찍힐 때 인물의 목소리로 내는 짧은 소리. 소리 파일 없이 그 자리에서 만든다.
     아래 VSYN 표시 사이는 tools/voice/vsyn.js 에서 온다(고칠 때는 그쪽을 고치고 tools/voice/build.py). */
  /*VSYN*/
  // 모음 과녁 F1 F2 F3 (어른 남자 기준 Hz): ㅏ ㅓ ㅗ ㅜ ㅡ ㅣ ㅔ·ㅐ
  var VW = [[750, 1330, 2580], [600, 1100, 2680], [440, 900, 2670], [360, 960, 2560], [400, 1470, 2500], [330, 2220, 3050], [540, 1900, 2620]];
  // 가운뎃소리(0~20) → [앞에 붙는 반모음(0 없음 1 ㅣ에서 2 ㅜ에서 3 ㅡ에서), 모음]
  var VJUNG = [[0, 0], [0, 6], [1, 0], [1, 6], [0, 1], [0, 6], [1, 1], [1, 6], [0, 2], [2, 0], [2, 6], [2, 6], [1, 2], [0, 3], [2, 1], [2, 6], [2, 5], [1, 3], [0, 4], [3, 5], [0, 5]];
  // 첫소리(0~18) → [내는 방식, 자리] 방식: 0 없음 1 예사 2 된 3 거센 4 ㅈ 5 ㅉ 6 ㅊ 7 ㅅ 8 ㅆ 9 ㅎ 10 콧소리 11 ㄹ · 자리: 0 입술 1 잇몸 2 여린입천장 3 센입천장 4 목
  var VCHO = [[1, 2], [2, 2], [10, 1], [1, 1], [2, 1], [11, 1], [10, 0], [1, 0], [2, 0], [7, 1], [8, 1], [0, 4], [4, 3], [5, 3], [6, 3], [3, 2], [3, 1], [3, 0], [9, 4]];
  // 받침(0~27) → [0 없음 1 막힘 2 콧소리 3 ㄹ, 자리]
  var VJONG = [[0, 0], [1, 2], [1, 2], [1, 2], [2, 1], [2, 1], [2, 1], [1, 1], [3, 1], [1, 2], [2, 0], [3, 1], [3, 1], [3, 1], [1, 0], [3, 1], [2, 0], [1, 0], [1, 0], [1, 1], [1, 1], [2, 2], [1, 1], [1, 1], [1, 2], [1, 1], [1, 0], [1, 1]];
  // 방식별 시간(초)과 세기: [터짐 길이, 터짐 세기, 거센 숨 길이, 숨 세기, 갈이 길이, 갈이 세기, 콧소리 길이, 목청이 붙는 시간, 높이 치우침(반음)]
  var VMAN = [
    [0, 0, 0, 0, 0, 0, 0, .012, 0],            // 0 없음(ㅇ)
    [.006, .5, .008, .35, 0, 0, 0, .008, -.5],   // 1 예사 ㄱㄷㅂ
    [.006, .7, 0, 0, 0, 0, 0, .004, 1.0],        // 2 된 ㄲㄸㅃ
    [.008, .7, .030, .6, 0, 0, 0, .010, 1.2],    // 3 거센 ㅋㅌㅍ
    [0, 0, 0, 0, .020, .5, 0, .008, -.3],        // 4 ㅈ
    [0, 0, 0, 0, .014, .6, 0, .004, 1.0],        // 5 ㅉ
    [0, 0, .012, .5, .028, .6, 0, .010, 1.2],    // 6 ㅊ
    [0, 0, .008, .4, .038, .5, 0, .010, 1.0],    // 7 ㅅ
    [0, 0, 0, 0, .046, .65, 0, .005, 1.0],       // 8 ㅆ
    [0, 0, .034, .35, 0, 0, 0, .012, 1.0],       // 9 ㅎ
    [0, 0, 0, 0, 0, 0, .030, .008, -.6],         // 10 콧소리 ㄴㅁ
    [0, 0, 0, 0, 0, 0, .014, .006, -.3]          // 11 ㄹ
  ];
  var VGL = [null, [300, 2150, 3000], [330, 800, 2400], null];   // 반모음이 시작하는 자리(3 은 ㅡ)
  function vlocus(pl, F, k) {    // 자리에 따라 공명이 출발하는 곳(과녁 F 로 옮겨 간다)
    var f1 = .35 * F[0] + 150 * k;
    if (pl === 0) return [f1, .8 * F[1] + 180 * k, F[2] - 250 * k];
    if (pl === 1) return [f1, .45 * F[1] + 1000 * k, .6 * F[2] + 1100 * k];
    if (pl === 3) return [f1, .5 * F[1] + 1100 * k, .6 * F[2] + 1150 * k];
    if (pl === 2) { var f2 = .9 * F[1] + 350 * k; return [f1, f2, .5 * F[2] + .5 * (f2 + 450 * k)]; }
    return F;
  }
  function vmurmur(pl, k) { return [270 * k, (pl === 0 ? 1100 : pl === 2 ? 2000 : 1500) * k, 2500 * k]; }
  function vfricF(man, pl, F2s, k) {     // 잡음이 몰리는 곳 [가운데 Hz, 폭 Hz]
    var ks = .7 + .3 * k;
    if (man === 7 || man === 8) return [5000 * ks, 2500];
    if (man >= 4 && man <= 6) return [3700 * ks, 1800];
    if (pl === 0) return [1000 * k, 1200];
    if (pl === 2) return [Math.max(1500, F2s * 1.15), 900];
    return [3900 * ks, 2500];
  }
  var VTARGET = .07;      // 모음 구간의 크기(실효값) 과녁
  function vat(pts, t, j) {      // 꺾은선 값
    var n = pts.length; if (t <= pts[0][0]) return pts[0][1][j]; if (t >= pts[n - 1][0]) return pts[n - 1][1][j];
    for (var i = 1; i < n; i++) if (t < pts[i][0]) { var a = pts[i - 1], b = pts[i], u = (t - a[0]) / (b[0] - a[0] || 1e-9); return a[1][j] + (b[1][j] - a[1][j]) * u; }
    return pts[n - 1][1][j];
  }
  function vat1(pts, t) { var n = pts.length; if (t <= pts[0][0]) return pts[0][1]; if (t >= pts[n - 1][0]) return pts[n - 1][1]; for (var i = 1; i < n; i++) if (t < pts[i][0]) { var a = pts[i - 1], b = pts[i]; return a[1] + (b[1] - a[1]) * (t - a[0]) / (b[0] - a[0] || 1e-9); } return pts[n - 1][1]; }
  /* p: { f0 시작 높이 Hz, gl 조각 안에서 움직이는 높이(반음), dur 길이(초), k 성도 비율, oq 성대 열림 비율, tl 기울기(Hz), br 숨소리,
          cho 첫소리(-1 없음), jung 가운뎃소리, jong 받침, amp 세기, trem 떨림(반음), soft 끝을 길게 풀기 }
     돌려주는 값: Float32Array (크기는 모음마다 미리 잰 값으로 맞춘다) */
  function vmake(p, sr) {
    var D = p.dur, N = Math.max(8, Math.round(D * sr)), out = new Float32Array(N), k = p.k || 1;
    var jg = VJUNG[p.jung] || VJUNG[0], V = VW[jg[1]].map(function (f) { return f * k; });
    var ch = p.cho >= 0 && VCHO[p.cho] ? VCHO[p.cho] : [0, 4], man = ch[0], pl = ch[1], M = VMAN[man];
    var jo = VJONG[p.jong] || VJONG[0];
    var sc = Math.max(.7, Math.min(1.15, D / .095)), cap = .42 * D;
    var tb = M[0] * sc, ta = M[2] * sc, tf = M[4] * sc, tm = M[6] * sc, tatk = M[7];
    var ton = Math.max(tb + ta, tf + ta, tm); if (ton > cap) { var q = cap / ton; tb *= q; ta *= q; tf *= q; tm *= q; ton = cap; }
    var voiced0 = man === 0 || man === 10 || man === 11, tv = voiced0 ? 0 : ton, ttr = .030 * sc;
    // 받침이 차지하는 끝부분
    var tc = D, rel = Math.max(.02, (p.soft ? .42 : .28) * D);
    if (jo[0] === 2) { tc = D - Math.max(.3 * D, .028); rel = .022; } else if (jo[0] === 3) { tc = D - .34 * D; rel = .022; } else if (jo[0] === 1) { tc = D - .028; rel = .007; }
    // 공명의 길
    var g0 = jg[0] === 3 ? VW[4].map(function (f) { return f * k; }) : VGL[jg[0]] ? VGL[jg[0]].map(function (f) { return f * k; }) : null, T0 = g0 || V;
    var pts = [], t1 = 0, F2s = T0[1];
    if (man === 10 || man === 11) { var mu = vmurmur(pl, k), ls = vlocus(pl, T0, k); pts.push([0, mu], [tm, mu], [tm + .004, ls], [tm + .004 + ttr * .8, T0]); t1 = tm + .004 + ttr * .8; F2s = ls[1]; }
    else if (man !== 0 && pl !== 4) { var l2 = vlocus(pl, T0, k); pts.push([tv, l2], [tv + ttr, T0]); t1 = tv + ttr; F2s = l2[1]; }
    else { pts.push([0, T0]); t1 = tv; }
    if (g0) { var tg = Math.min(tc - .008, t1 + Math.max(.022, .42 * (tc - t1))); if (tg > t1) { pts.push([tg, V]); t1 = tg; } else pts[pts.length - 1][1] = V; }
    if (jo[0] === 2) pts.push([Math.max(t1, tc), V], [Math.max(t1, tc) + .018, vmurmur(jo[1], k)]);
    else if (jo[0] === 3) pts.push([Math.max(t1, tc), V], [Math.max(t1, tc) + .028, [380 * k, 1450 * k, 2750 * k]]);
    else if (jo[0] === 1) pts.push([Math.max(t1, tc), V], [D - .004, vlocus(jo[1], V, k)]);
    // 세기의 길: 목청(av) · 거센 숨(ah) · 갈이와 터짐(af) · 콧길(nz)
    var av = [], ah = [[0, 0]], af = [[0, 0]], nz = [[0, 0]];
    if (man === 10 || man === 11) { var lv = man === 10 ? .5 : .62; av.push([0, 0], [.006, lv], [tm, lv], [tm + tatk, 1]); nz.push([.001, 1], [tm, 1], [tm + .008, 0]); }
    else av.push([tv, 0], [tv + tatk, 1]);
    if (jo[0] === 2) { av.push([tc, 1], [tc + .018, .55]); nz.push([tc, 0], [tc + .018, 1]); }
    else if (jo[0] === 3) av.push([tc, 1], [tc + .028, .75]);
    if (tb > 0) af.push([.0005, M[1]], [tb * .6, M[1]], [tb, 0]);
    if (tf > 0) af.push([.003, M[5]], [Math.max(.004, tf - .006), M[5]], [tf, 0]);
    if (ta > 0) { var a0 = Math.max(tb, tf); ah.push([a0, 0], [a0 + .003, M[3]], [a0 + ta, M[3] * .8], [a0 + ta + .010, 0]); }
    var ff = vfricF(man, pl, F2s, k), hasF = tb > 0 || tf > 0;
    // 성대
    var oq = p.oq || .55, tp = oq * .62, c1 = .5 * Math.PI / tp, c2 = .5 * Math.PI / (oq - tp);
    var srcN = 1 / Math.sqrt(Math.PI * Math.PI / 8 * (1 / tp + 1 / (oq - tp)));
    var aTl = 1 - Math.exp(-2 * Math.PI * (p.tl || 3000) / sr), br = p.br || 0, pert = M[8];
    var seed = ((p.seed || 1) * 2654435761 >>> 0) || 88172645; function rnd() { seed ^= seed << 13; seed >>>= 0; seed ^= seed >>> 17; seed ^= seed << 5; seed >>>= 0; return seed / 4294967296; }
    var F4 = 3500 * k, F5 = 4500 * k, BW = [80 + 40 * (k - 1) / .2, 110, 170, 250, 300];
    var A = [0, 0, 0, 0, 0], B = [0, 0, 0, 0, 0], C = [0, 0, 0, 0, 0], y1 = [0, 0, 0, 0, 0], y2 = [0, 0, 0, 0, 0];
    function coef(i, f, bw) { if (f > .45 * sr) f = .45 * sr; var r = Math.exp(-Math.PI * bw / sr); C[i] = -r * r; B[i] = 2 * r * Math.cos(2 * Math.PI * f / sr); A[i] = 1 - B[i] - C[i]; }
    coef(3, F4, BW[3]); coef(4, F5, BW[4]);
    // 갈이 공명
    var fr = hasF ? new Float32Array(N) : null, fB = 0, fC = 0, fy1 = 0, fy2 = 0, fx1 = 0, fx2 = 0;
    if (hasF) { var rr = Math.exp(-Math.PI * ff[1] / sr); fC = -rr * rr; fB = 2 * rr * Math.cos(2 * Math.PI * Math.min(ff[0], .45 * sr) / sr); }
    var ph = 0, lp = 0, f0c = p.f0, avc = 0, ahc = 0, afc = 0, jit = 1, shim = 1, tvd = Math.max(.02, D - tv), gl = p.gl || 0, trem = p.trem || 0;
    var amp = p.amp == null ? 1 : p.amp, aW = 1 - Math.exp(-2 * Math.PI * 300 / sr), wl = 0, sR = 0, sW = 0, cV = 0;
    for (var n = 0; n < N; n++) {
      var t = n / sr;
      if ((n & 15) === 0) {
        var nzc = vat1(nz, t);
        coef(0, vat(pts, t, 0), BW[0] * (1 + .6 * nzc)); coef(1, vat(pts, t, 1), BW[1] * (1 + 4 * nzc)); coef(2, vat(pts, t, 2), BW[2] * (1 + 4 * nzc));
        avc = vat1(av, t); ahc = vat1(ah, t); afc = vat1(af, t);
        var u = (t - tv) / tvd; u = u < 0 ? 0 : u > 1 ? 1 : u; u = u * u * (3 - 2 * u);
        var st = gl * u + (t >= tv ? pert * Math.exp(-(t - tv) / .03) : 0) + (trem ? trem * Math.sin(2 * Math.PI * 7 * t) : 0);
        f0c = p.f0 * Math.pow(2, st / 12);
      }
      ph += f0c * jit / sr; if (ph >= 1) { ph -= 1; jit = 1 + .014 * (rnd() - .5); shim = 1 + .09 * (rnd() - .5); }
      var d = ph < tp ? c1 * Math.sin(Math.PI * ph / tp) : ph < oq ? -c2 * Math.sin(.5 * Math.PI * (ph - tp) / (oq - tp)) : 0;
      lp += aTl * (d * srcN * shim - lp);
      var w = rnd() * 2 - 1;
      var x = avc * (lp + br * w * (ph < oq ? 1.5 : .5)) + 2 * ahc * w;
      for (var i = 0; i < 5; i++) { var y = A[i] * x + B[i] * y1[i] + C[i] * y2[i]; y2[i] = y1[i]; y1[i] = y; x = y; }
      out[n] = x; wl += aW * (x - wl);
      if (avc > .95) { sR += x * x; sW += (x - wl) * (x - wl); cV++; }       // 모음이 다 열린 구간의 크기를 잰다
      if (hasF) { var w2 = rnd() * 2 - 1, fy = w2 - fx2 + fB * fy1 + fC * fy2; fx2 = fx1; fx1 = w2; fy2 = fy1; fy1 = fy; fr[n] = fy; }
    }
    /* 크기 맞추기: 모음 구간의 크기를 과녁에 맞춘다. 휴대폰 스피커가 못 내는 낮은 소리(300Hz 아래)는 반만 센다 */
    if (cV < .008 * sr) { sR = 0; sW = 0; cV = 0; wl = 0; for (n = 0; n < N; n++) { wl += aW * (out[n] - wl); sR += out[n] * out[n]; sW += (out[n] - wl) * (out[n] - wl); cV++; } }
    var g = VTARGET / Math.sqrt(Math.sqrt(sR / cV + 1e-12) * Math.sqrt(sW / cV + 1e-12));
    for (n = 0; n < N; n++) out[n] *= g;
    if (hasF) {    // 갈이·터짐은 모음 크기에 견주어 넣는다
      var s2 = 0, cn = 0, e, m0 = Math.round(Math.max(tb, tf) * sr) + 1; for (n = 0; n < m0 && n < N; n++) { s2 += fr[n] * fr[n]; cn++; }
      var fs = cn ? VTARGET * .65 / Math.sqrt(s2 / cn + 1e-12) : 0;
      for (n = 0; n < N; n++) { e = vat1(af, n / sr); if (e > 0) out[n] += fr[n] * fs * e; }
    }
    // 처음 2ms 와 끝은 부드럽게
    var n0 = Math.round(.002 * sr), nr = Math.min(N, Math.round(rel * sr));
    for (n = 0; n < n0 && n < N; n++) out[n] *= n / n0;
    for (n = 0; n < nr; n++) { var c = n / nr; out[N - 1 - n] *= jo[0] === 1 ? c : .5 - .5 * Math.cos(Math.PI * c); }
    var pk = 0; for (n = 0; n < N; n++) { out[n] *= amp; var a2 = out[n] < 0 ? -out[n] : out[n]; if (a2 > pk) pk = a2; }
    if (pk > .95) { var dn = .95 / pk; for (n = 0; n < N; n++) out[n] *= dn; }
    return out;
  }
  /*/VSYN*/
  var VVOL = .9, vprev = null;
  function say(p) {
    if (!sfxOn) return; var a = ctx(); if (!a) return;
    try {
      var sr = a.sampleRate; while (sr > 50000) sr /= 2;          // 재생 주파수가 아주 높은 기기에서는 반으로 만들어도 충분하다
      var d = vmake(p, sr), buf = a.createBuffer(1, d.length, sr); buf.getChannelData(0).set(d);
      var s = a.createBufferSource(), gn = a.createGain(), t = a.currentTime;
      s.buffer = buf; gn.gain.value = SVOL * VVOL; s.connect(gn); gn.connect(master);
      if (vprev) { try { vprev.g.gain.setTargetAtTime(0, t, .008); vprev.s.stop(t + .08); } catch (e) { } }   // 한 사람은 한 번에 한 소리만 낸다: 앞 소리는 바로 줄인다
      s.start(); var me = vprev = { s: s, g: gn };
      s.onended = function () { try { s.disconnect(); gn.disconnect(); } catch (e) { } if (vprev === me) vprev = null; };
    } catch (e) { }
  }

  window.BG = { draw: draw, names: Object.keys(S) };
  window.SND = { has: function (n) { return !!cache[n]; }, sfx: sfx, say: say, blip: blip, bgm: bgm, set: setSound, unlock: unlock, now: function () { return curSong; } };
})();
