/* 글꼴을 다 받은 뒤에 글자를 보이게 한다.
   글꼴이 글자보다 늦게 오면 글자가 기본 글꼴로 먼저 찍혔다가 모양·크기가 바뀐다(손글씨는 눈에 띄게 줄어든다).
   그래서 ① 제목 화면에 쓰는 글꼴(픽셀 글꼴 · 본문 글꼴 · 손글씨)을 받은 뒤에 화면을 보이고(html 에 fonts-ok),
          ② 나머지(메모 손글씨 · 문제지 명조 · 수식 글꼴)까지 받은 뒤에 시작 단추를 낸다(FONTS.ready 를 game.js 가 기다린다).
   통신이 느려도 멈춰 있지 않게 ①은 3초, ②는 6초까지만 기다린다. */
(function () {
  'use strict';
  var de = document.documentElement, FS = document.fonts;
  var FIRST = /^(Galmuri1[14]|LimitText|LimitPen)$/, REST = /^(LimitHand|LimitSerif|LimitMath|KaTeX_(Main|Math|AMS|Size[1-4]))$/;
  function show() { de.className = (de.className ? de.className + ' ' : '') + 'fonts-ok'; }
  function quiet() { }
  if (!FS || !FS.forEach || !window.Promise) { show(); window.FONTS = { ready: { then: function (f) { f(); } } }; return; }
  function fam(f) { return String(f.family).replace(/["']/g, ''); }
  function loadAll(re) {
    var a = [];
    try { FS.forEach(function (f) { if (re.test(fam(f))) a.push(f.load().then(quiet, quiet)); }); } catch (e) { }
    return Promise.all(a);
  }
  function upTo(p, ms) { return new Promise(function (ok) { var t = setTimeout(ok, ms); p.then(function () { clearTimeout(t); ok(); }, function () { clearTimeout(t); ok(); }); }); }
  var first = upTo(loadAll(FIRST), 3000), rest = loadAll(REST);
  /* 글꼴이 온 프레임에 글자 자리가 다시 잡힌다. 그 뒤(두 프레임 뒤)에 보이기 시작한다. */
  var raf = window.requestAnimationFrame || function (f) { setTimeout(f, 16); };
  first.then(function () { raf(function () { raf(show); }); });
  window.FONTS = { ready: upTo(Promise.all([first, rest]), 6000) };
})();
