// LIMIT 웹판 · 게임 본체
// 화면: title · pick · story · hub · battle · play(활동·탑·다시 풀기) · page(인연·기록·오답노트·설정)
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  var GLUE = /\d+(?:\.\d+)?[가-힣]{1,2}/g, GLUET = /[(\[「『‘“]*\d+(?:\.\d+)?[가-힣]{1,2}[.,!?…:;)\]」』’”-]*/g;   // 숫자와 그 단위(3번째 · 0.06초 · 32걸음) · GLUET: 찍을 때 한 번에 내보낼 묶음(줄 머리 · 줄 끝에 못 오는 문장부호까지)
  function glue(h) { return h.replace(GLUE, '<span class="nbu">$&</span>'); }   // 대화 상자가 "3 / 번째"로 줄을 바꾸지 않게 한 줄에 묶는다(esc 를 거친 글에만 쓴다)
  var MG = window.MathGen, SND = window.SND, BGs = window.BG, EX = window.STORY_EXTRA, CH = window.CHARM;
  /* 점검용 손잡이는 내 컴퓨터(localhost)에서만 연다. 실제 주소에서는 콘솔로 게임 안을 건드릴 길을 남기지 않는다. */
  var DEV = location.hostname === 'localhost' || location.hostname === '127.0.0.1';
  /* 계정 서버에는 게임 주소에서만 닿는다(Claude 아티팩트 틀 안에서는 바깥 접속이 막힌다). 다른 주소에서는 게임 주소로 안내한다. */
  var HOME = 'https://spring-asas.github.io/limit-game/';
  var ONSITE = DEV || location.hostname === 'spring-asas.github.io' || /^127\./.test(location.hostname);
  if (!DEV) { try { delete window.MathGen; } catch (e0) { } }
  var FIGHT = window.FIGHT || null, FD = window.FIGHTDATA || {}, CMAP = {}, FTM = null, WV = null, MISS = window.MISSILE || null, MTM = null, WKF = window.WALK400 || null, TWK = null, GDF = window.GUIDE || null, GD = null;
  (MG.cardList || []).forEach(function (g) { CMAP[g.id] = g; });
  if (!DEV) { try { delete window.FIGHT; delete window.FIGHTDATA; delete window.MISSILE; delete window.WALK400; delete window.GUIDE; } catch (e9) { } }
  var D = null, S = null, KEY = 'limit-web-1';
  var EXPR = ['n', 'a', 'f', 's', 'd', 't', 'x'];
  var LOC = { c08: 'broadcast', c05: 'club', c07: 'club', c12: 'hall', c13: 'hall', c03: 'field', c06: 'field', c09: 'gym', c14: 'gym', c02: 'library', c10: 'library', c15: 'library', c04: 'art', c11: 'roof', c01: 'class', c16: 'class' };
  var REC = { c08: 'C1', c05: 'A1', c07: 'C2', c12: 'P1', c13: 'A3', c03: 'C3', c06: 'P3', c09: 'C4', c14: 'A5', c02: 'P4', c10: 'C5', c15: 'A6', c04: 'C6', c11: 'P5', rival: 'A4', boss: '전체' };
  /* 이야기의 단계는 세 가지로만 나눈다: t 대화 · b 전투 · r 라이벌.
     인물의 장 열한 단계 = 첫 만남, 이야기, 덮어 둔 문제(전투), 기억 카드 1, 이야기, 활동, 의외의 얼굴, 라이벌의 말, 라이벌 승부, 덮어 둔 문제(전투), 기억 카드 2 */
  var NODE_KINDS = 'ttbttttrrbt', RIVAL_KINDS = 'rrtbt', FINAL_KINDS = 'tbt', KIND_NAME = { t: '대화', b: '전투', r: '라이벌' };
  var TT = { 1: 25, 2: 45, 3: 75 }, DMG = { 1: 28, 2: 38, 3: 60 }, CHALK = { 1: 2, 2: 3, 3: 5 }, TNAME = { 1: '암산', 2: '개념', 3: '계산' };

  // ── 저장 ──
  function today() { var d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
  function fresh() { return { v: 1, av: null, ch: 1, node: 0, bond: {}, like: {}, cards: {}, chalk: 0, xp: 0, wrong: [], mastery: {}, tower: {}, duel: { W: 0, L: 0 }, streak: { last: '', n: 0 }, daily: null, opt: keepOpt(), stat: { solved: 0, maxCombo: 0, wk: 0, wc: 0 }, cleared: false, seen: {}, read: {}, wear: {}, owned: {}, fresh: {}, chalkTot: 0, outGot: 0, tf: 0, pGot: 0, cl: {}, keeps: {}, kw: 0, kd: {}, snk: {}, sl: {}, snh: {}, rvl: 0, kc: {}, kp: {}, zp: {}, tk: {}, pc: 1.3, pv: 2, wt: 0, cd: {}, ru: {}, rp: '', bv: 4, bs: {}, bk: {}, sd: { d: '', n: {}, f: {} }, ex: {}, exg: [0, 0], exs: {}, exm: {}, bw: {}, mgs: '', bm4: 1, bmv: 0, lk: 0, lv: { a: 0, c: 0, p: 0, q: 0, z: 0 }, ln: {}, tr: 0, tw: '', tl: '', gd: 0, fw: 0, ep: 0 }; }
  /* 설정: 저장(S)이 아직 없을 때(처음 화면)는 OPT0 에 쥐고 있다가 새 저장이 넘겨받는다. 새로 시작하거나 저장을 지워도 소리·글 속도는 그대로 둔다.
     bl · sl = 음악 · 효과음 크기(1 작게 · 2 보통 · 3 크게). pen = 필기장의 펜('b' 검은 펜 · 'w' 흰 펜 · '' 기기의 테마를 따름). fs = 이야기 글자 크기(0 보통 · 1 크게 · 2 더 크게). */
  var OPT0 = null;
  function keepOpt() { var d = { sfx: true, bgm: true, speed: 1, tick: true, wake: true, bl: 2, sl: 2, pen: '', fs: 0 }, src = (S && S.opt) || OPT0; if (src) for (var k in d) if (typeof src[k] === typeof d[k]) d[k] = src[k]; return d; }
  function optOf() { if (S && S.opt) return S.opt; if (!OPT0) OPT0 = keepOpt(); return OPT0; }
  function lvOf(v) { v = Math.floor(v); return v >= 1 && v <= 3 ? v : 2; }
  /* 과목별 수준(학생이 과목마다 스스로 고른다): 1 차근차근 · 2 보통 · 3 혼자서. 아직 안 골랐으면(0) 보통으로 친다. S.lv = { a 대수, c 미적분Ⅰ, p 확률과 통계, q 물어봤는지 }
     차근차근은 문제마다 길잡이가 붙고, 힌트를 봐도 깎이지 않는다. 혼자서는 힌트가 저절로 열리지 않는다.
     차근차근의 전투(2026-12-29 민우): 문제지에 시간제한이 없고, 하트가 3개 더 많고, 내려오는 식은 가장 쉬운 단계에서 훨씬 천천히 오고, 식마다 「설명」을 눌러 볼 수 있다(보는 동안 멈춘다). 이야기 속 놀이의 시간은 예전처럼 1.5배.
     보상 · 옷을 얻는 조건 · 도장 규칙 · 탑과 러시의 기록은 수준과 상관없이 같다. */
  var LVS = [['a', '대수', '지수 · 로그 · 삼각함수 · 수열'], ['c', '미적분Ⅰ', '극한 · 미분 · 적분'], ['p', '확률과 통계', '경우의 수 · 확률 · 통계']], LVN = ['', '차근차근', '보통', '혼자서'];
  function lvSub(s) { for (var i = 0; i < 3; i++) if (LVS[i][1] === s) return S && S.lv ? lvOf(S.lv[LVS[i][0]]) : 2; return 0; }
  /* 단원 · 과목 · '전체' 어느 것으로 물어도 된다. 여러 과목에 걸친 범위는 도움이 가장 많이 필요한 과목을 따른다. */
  function lvAt(scope) { var u = MG.unit(scope), v = lvSub(u ? u.s : scope); return v || Math.min(lvSub('대수'), lvSub('미적분Ⅰ'), lvSub('확률과 통계')); }
  function ease(scope, k) { return lvAt(scope) === 1 ? k : 1; }
  /* 처음 만난 자리에서 한 번만 보여 주는 쓰는 법(js/guide.js 의 STEPS): 대화창 · 문제지 · 필기장 · 받아치기(싸우는 차례 그림) · 학교 화면 · 범위 고르기 · 짧은 숫자판 */
  var GDB = { talk: 1, sheet: 2, memo: 4, wave: 8, hub: 16, pick: 32, pad: 64, learn: 128, unit: 256 }, GDALL = 511;   // learn · unit: 개념 공부 탭과 단원 화면의 첫 안내(2027-01-01)
  /* 따라 하기(2026-12-30 "맨처음에 차서윤 문제 풀 때는 튜토리얼 느낌으로 풀이방법과 답을 다 알려주고 그대로 따라서 터치해서 입력하도록 … 처음부터 문제에 막히지 않게"):
     1장에서 처음 만나는 문제 꼴은 풀이와 답을 먼저 보여 주고, 자판에서 누를 단추를 차례로 짚어 준다. 시간제한이 없고, 다른 단추는 눌리지 않는다. 한 번 해 본 꼴은 S.fw 의 비트로 남긴다.
     sheet 전투의 첫 공격(문제지) · flash 첫 한 문제 승부 · ox 첫 속공의 첫 문제. 프롤로그의 첫 문제(l.fw)는 언제나 따라 하기다. 처음 만나는 손동작의 식은 받아치기 쪽(tutItem)에서 답까지 알려 준다. */
  var FWB = { sheet: 1, flash: 2, ox: 4 };
  function fwNeed(k) { return !!S && S.ch === 1 && !S.cleared && !((S.fw || 0) & FWB[k]) && !(DEV && window.__nofollow); }
  function fwDone(k) { if (S && !((S.fw || 0) & FWB[k])) { S.fw = (S.fw || 0) | FWB[k]; save(); } }
  function fwMark(pad, k) { if (!pad) return; pad.classList.toggle('fwon', !!k); [].forEach.call(pad.querySelectorAll('button'), function (b) { b.classList.toggle('nx', !!k && b.dataset.k === k); }); }
  function fwNo(pad) { var b = pad && pad.querySelector('.nx'); if (!b) return; b.classList.remove('fwj'); void b.offsetWidth; b.classList.add('fwj'); }
  /* 프롤로그의 첫 문제: 쪽지 시험의 별표 친 마지막 문제. 극한 기호를 처음 보는 사람도 따라올 수 있게 풀이 줄(fw)을 따로 적는다. */
  function fwQ() {
    var X = '<i>x</i>', LM = '<span class="lim">lim<small>' + X + '→3</small></span>';
    return { u: 'C1', t: 1, gid: 'C1.sub', a: '10', q: LM + ' (' + X + '<sup>2</sup> + 1) 의 값은?', hint: '다항함수는 그냥 대입.', sol: ['다항함수이므로 ' + X + ' = 3 에서의 함숫값과 같다.', '3<sup>2</sup> + 1 = 10'],
      fw: ['lim 아래의 ' + X + ' → 3 은 ‘' + X + ' 의 값이 3 에 한없이 가까워질 때’라는 뜻이다. 그때 식의 값이 어디에 가까워지는지를 묻는다.', X + '<sup>2</sup> + 1 처럼 ' + X + ' 를 곱하고 더해서 만든 식(다항함수)은, ' + X + ' 자리에 3 을 넣은 값이 곧 답이다.', '3<sup>2</sup> + 1 = 9 + 1 = 10'] };
  }
  var PCMIN = .95;   // 받아치기의 가장 빠른 박자(S.pc 의 아래 끝). 0.75 → 0.88("조금 더 속도를 늦춰", 2026-12-25) → 0.95("내려오는 속도를 조금 늦추고", 2026-12-27)
  function sndApply() { var o = optOf(); SND.vol(lvOf(o.bl), lvOf(o.sl)); SND.set(!!o.sfx, !!o.bgm); $('#stage').setAttribute('data-fs', o.fs === 1 || o.fs === 2 ? o.fs : 0); }
  /* 저장 내용 검사: 저장 코드는 남이 만든 글일 수 있으므로, 화면에 그대로 들어가는 글에서 태그와 따옴표를 걸러 낸다.
     문제 글(오답노트)은 수식에 쓰는 몇 가지 태그만 남기고 나머지는 글자로 바꾼다. */
  function strip(v) { return String(v).replace(/[<>"'`]/g, ''); }
  function safeHtml(v) {
    return esc(String(v == null ? '' : v))
      .replace(/&lt;(\/?)(sub|sup|b|i|small|span|br)((?: class=&quot;[a-z0-9 _-]{1,24}&quot;)?)&gt;/g, function (m, c, t, at) { return '<' + c + t + at.replace(/&quot;/g, '"') + '>'; })
      .replace(/&amp;(#?[a-z0-9]{1,8});/gi, '&$1;');
  }
  // ── 주인공 이름 거르기 ──
  /* 이름은 한글(완성된 글자) 1~6자 또는 영문 2~10자만 받는다. 띄어쓰기·숫자·기호·낱자(ㅅㅂ 같은 것)를 받지 않으므로 사이에 끼워 넣어 피하는 길이 없다.
     욕설·비속어·외설적인 낱말은 목록으로 거른다(목록은 tools/names_build.py에서 만들어 아래에 넣는다. 소스에 그대로 보이지 않게 base64로 둔다).
     된소리·거센소리·비슷한 모음·받침으로 바꿔 쓴 것, 같은 글자를 늘인 것, '이·으'를 끼운 것도 본다. 목록에 없는 새 말까지 막지는 못한다. */
  var NM = (function () {
    var dec = function (b) { try { return decodeURIComponent(escape(atob(b))).split(' '); } catch (e) { return []; } };
    var RAW = dec('6rCI67O0IOqwleqwhCDqsJzrhYQg6rCc64aIIOqwnOyDiCDqsJzsg4kg6rCc7IS464G8IOqwnOyJkCDqsJzsiZEg6rCc7J6Q7IudIOqxuOugiCDqs6DtmZgg6raB65GlIOq3gOuRkCDqt7jrhYQg6re464aIIOq4ieyLney2qSDquYDsuZjrhYAg6rmc65GlIOq6vOyguCDqvKzstpQg6ry066CkIOq8tOumrCDqvLTrprwg64KY7LK0IOuFhOuGiCDriITrk5wg64qQ6riIIOuLiOuvuCDri4jslaDrr7gg64uI7JeQ66+4IOuLpeyzkCDri6Xstbgg64+E7LSsIOuPjOyVhOydtCDrkJzsnqXrhYAg65KI7KC4IOuSpOyguCDrkrfsuZjquLAg65Ox7IugIOuUnOuPhCDrlLjrlLgg65S47LmYIOuWoeyzkCDrlqHsuZgg65iQ65287J20IOuYpSDrmKXqvKwg66eY7LapIOunpOy2mCDrqZTqsIgg66qw7Lm0IOuvuOyzpCDrr7jsuZwg66+47Lmc64WEIOuvuOy5nOuGiCDrsJzquLAg67Cc7KCVIOuwqeq1rCDrsKnqt4Ag67KX6rKoIOuyl+yWtCDrspnsi6Ag67OA7YOcIOuzkeyLoCDrs7TrjJUg67O067moIOuztOyngCDrtIog67aA656EIOu2iOyVjCDruIXsi6Ag67mZ7IugIOu5oOq1rOumrCDruaDqtbQg67mo7Ya1IOu9gOultOuFuCDsgqzquYzsi5wg7IK07J24IOyCveyehSDsg4jquoQg7IOI64G8IOyDiO2AtCDsg4jtgqQg7IOJ7IqkIOyDie2eiCDshIDrgbwg7ISx6rCQ64yAIOyEseq1kCDshLHrp6Trp6Qg7ISx7JqVIOyEsey2lO2WiSDshLHtj60g7ISx7ZaJ7JyEIOyEse2drOuhsSDshLjrgbwg7IS5IOyEuyDsiZDrgbwg7ImR6riwIOyJrOuwnCDsib3slYwg7IqI67CcIOyKtOqwgCDsi4DrsJwg7Iuc67CUIOyLnOuwnCDsi5zrsowg7Iuc67SYIOyLnOu2gOuehCDsi5zrtoDrn7Qg7Iuc67aIIOyLnO2MlCDsi63rhYQg7Iut7IOIIOyLreyMlCDsi6/tjJQg7IyN64WEIOyMjeuGiCDsjI3smpUg7IyU64G8IOyMleyKpCDsjYUg7I6E64G8IOyOhSDsk7DrsJwg7JOw67KMIOyUjOuwnCDslKjrsJQg7JSo67CcIOyUqOuyjCDslKjrtJgg7JSo67aA656EIOyUqOu2gOuftCDslKjrtogg7JSo67moIOyUqOyehSDslKjtjJQg7JS5IOyUu+2MlCDslYzrqrgg7JWg64SQIOyVoOustCDslaDrr7jrkqQg7JWw7LC9IOyVvOuPmSDslbzshKQg7JW87ZWcIOyVvO2VtCDsl4nrjakg7JeQ66GcIOyXoOuzkSDsl6DssL0g7Je867ORIOyYmOuzkSDsmKTrnoQg7Jik7KSMIOyZuOyEpCDsm5DsobDqtZDsoJwg7Jyg65GQIOycoOuwqSDsnKHrs4Ag7Jyh67SJIOycpOqwhCDsnYzqsr0g7J2M656AIOydjOuqqCDsnYzrtoAg7J2M7IicIOydjO2DlSDsnYztlbUg7J2064WEIOydtOuGiCDsnbzrsqAg7J6Q6raBIOyekOuMlSDsnpDruagg7J6Q7IK0IOyekOychCDsnpDsp4Ag7J6g7KeAIOyeoeuFhCDsnqHrhogg7J6l7JWg7J24IOyepuydtCDsoIDrhYQg7KCA64aIIOyggOuKpSDsoJXsi6Drs5Eg7KCV7JWhIOygliDsobDqsbTrp4zrgqgg7KGw64K4IOyhtOuCmCDsobcg7KG46528IOyigyDsooYg7KKG64KYIOyih+qwmSDso7Yg7KO97Ja0IOyjveyXrCDso73snYwg7KO97J28IOyjveyekCDspKsg7KeA656EIOyniOuCtCDsp4jsi7gg7Kes7KeAIOynseq5qCDsqr3rsJTrpqwg7LCM7KeIIOywjOywjCDssJDrlLAg7LC964WAIOywveuFhCDssL3rhogg7LC967aAIOy2lO2WiSDsuZjtlZwg7L2Y64+UIO2LgOuUsSDtjKzti7Ag7Y6g6528IO2PrOultOuFuCDtla3rrLgg7Zeo65Sw7J20IO2XqO2DgOydtCDtmLjroZzsnpAg7ZmU64OlIO2bhOugiOyekCDtm4TsnqU='),
      CAN0 = dec('6rCc7IOIIOqwnOyDiSDqsbjroIgg64qQ6riIIOuLiOuvuCDri6Xss5Ag67OR7IugIOuztOyngCDrtoDrnoQg67aI7JWMIOu4heyLoCDruZnsi6Ag7IS57IqkIOyKiOuwnCDsi5zrsJQg7Iuc67CcIOyLnOuyjCDsi5zrtoDrnoQg7Iuc67aA65+0IOyLnOu2iCDsi6/rsJQg7Iuv7YyUIOyTsOuwnCDsk7Drsowg7JS5IOyXoOywvSDsnpDsp4Ag7J6g7KeAIOygliDsobTrgpgg7KG46528IOyihiDsp4DrnoQg7ZuE7J6l'),
      EXA = dec('6rOg7LaUIOqzoOy2lOyZlSDrhYQg64aIIOuWoSDroZzrpqwg7IOJIOyDieq4sCDshLHquLAg7Ie87YOAIOyVoOuvuCDslbzsiqQg7JmV6rOg7LaUIO2BsOqzoOy2lA=='),
      ENG = dec('YXNzaG9sZSBiYXN0YXJkIGJpdGNoIGJvamkgYm9vYiBieWVvbmdzaW4gYnl1bmdzaW4gY29jayBjdW50IGRpY2sgZmFnZ290IGZjayBmdWNrIGZ1ayBnYWVzYWUgaGVudGFpIGphamkgamlyYWwgam90bmEgbmlnZ2EgbmlnZ2VyIG51ZGUgcGVuaXMgcGh1Y2sgcG9ybiBwdXNzeSBxdWR0bHMgc2Fla2tpIHNla3Mgc2V4IHNoaWJhbCBzaGl0IHNpYmFsIHNsdXQgc3NpYmFsIHN1Y2sgdGl0cyB0bHFrZiB2YWdpbmEgd2hvcmUgd2hzc2sgd2xma2Y='),
      ENX = dec('YW5hbCBhbnVzIGFzcyBiaiBjdW0gZmFnIGhvIGhvZSByYXBlIHRpdCB4eCB4eHg='),
      SURN = dec('6rCVIOqyvSDqs6Ag6rO1IOqzvSDqtawg6rWtIOq2jCDquIgg6riwIOq4uCDquYAg64KYIOuCqCDrgqjqtoEg64W4IOuPhCDrj4Xqs6Ag64+Z67CpIOudvCDrpZgg66eIIOunuSDrqoUg66qoIOusuCDrr7wg67CVIOuwmCDrsKkg67CwIOuwsSDrs4Ag67SJIOu2gCDsgqwg7IKs6rO1IOyEnCDshJzrrLgg7ISdIOyEoCDshKDsmrAg7ISkIOyEsSDshowg7IaQIOyGoSDsi6Ag7IusIOyViCDslpEg7Ja0IOyXhCDsl6wg7JewIOyXvCDsmIgg7JikIOyYpSDsmZUg7JqpIOyasCDsm5Ag7JyEIOycoCDsnKEg7JykIOydgCDsnbQg7J24IOyehCDsnqUg7KCEIOyglSDsoJwg7KCc6rCIIOyhsCDso7wg7KeAIOynhCDssKgg7LGEIOyynCDstZwg7LaUIO2DgSDtjrgg7ZGcIO2VmCDtlZwg7ZWoIO2XiCDtmIQg7ZmNIO2ZqSDtmanrs7Q='),
      GIVN = dec('6rCA656MIOqwgOu5iCDqsIDsmKgg6rCA7JykIOqwgOydgCDqsIDsnYQg6rCV66+8IOqwle2YhCDqsbQg6rG07JqwIOqyqOugiCDqsqjsmrgg6rK97IiZIOqzoOyVhOudvCDqs6DsmrQg6rOg7J2AIOq0keyImCDqt5zrpqwg6rec66+8IOq3nO2YhCDquLDsmIEg6riw7YOcIOq4sO2YhCDquLDtmLgg6riw7ZuIIOuCmOudvCDrgpjrnpgg64KY7JykIOuCmOydgCDrgqjsiJgg64Ko7Z2sIOuFuOyVhCDriITrpqwg64uk7IacIOuLpOyXsCDri6TsmKgg64uk7JykIOuLpOydgCDri6Tsnbgg64uk7ZiEIOuLqOu5hCDrjIDshLEg64yA7ZiEIOuMgO2YuCDrjZXsiJgg64+E6rK4IOuPhOqyvSDrj4TslYQg64+E7JykIOuPhO2VmCDrj4TtmIQg64+Z6rG0IOuPmeuvvCDrj5nsiJgg64+Z7JqxIOuPmeybkCDrj5nsp4Qg64+Z7ZWYIOuPme2YgSDrj5ntmIQg64+Z7ZuIIOudvOyYqCDrnbztnawg66Gc7JWEIOuhnOyatCDro6jslYQg66as7JWEIOumrOyViCDrp4jro6gg66eQ7J6QIOuqheyekCDrr7jqsr0g66+46528IOuvuOuegCDrr7jshKAg66+47IaMIOuvuOyImSDrr7jslaAg66+47JewIOuvuOyYgSDrr7jsmKUg66+47J6QIOuvuOyglSDrr7jsp4Qg66+47ZiEIOuvuO2drCDrr7zqt5wg66+87IScIOuvvOyEsSDrr7zsmrAg66+87KO8IOuvvOykgCDrr7zsp4Ag66+87LCsIOuvvO2YgSDrr7ztmLgg66+/7J2MIOuwlOuLpCDrspTsiJgg67KU7KSAIOuzhCDrs5HqtIAg67OR6rWtIOuzkeq3nCDrs5HquLAg67OR66+8IOuzkeyEoCDrs5HsiJgg67OR7IudIOuzkeyasSDrs5Hsnbwg67OR7KO8IOuzkeykgCDrs5Hsp4Qg67OR7LCsIOuzkeyyoCDrs5Htg5wg67OR7ZeMIOuzke2YhCDrs5HtmLgg67OR7ZuIIOuzke2drCDrs7TqsoAg67O06rK4IOuztOqyvSDrs7Trnbwg67O0656MIOuztOumhCDrs7Trr7gg67O066+8IOuztOuwsCDrs7TshJ0g67O07ISxIOuztOyVhCDrs7Tsl7Ag67O07JiBIOuztOycpCDrs7TsnYAg67O07ZiEIOuztO2drCDrtIQg67mb64KYIOu5m+uCmOumrCDsgqzrnpEg7IOB66+8IOyDgeyasCDsg4HsmrEg7IOB7KeEIOyDgeyyoCDsg4HtmIQg7IOB7Zi4IOyDge2biCDsg4jrs4Qg7IOJ64+ZIOyDm+uzhCDshJzslYQg7ISc7JewIOyEnOyYgSDshJzsmrAg7ISc7JykIOyEnOycqCDshJzspIAg7ISc7KeEIOyEnO2YhCDshJ3sp4Qg7ISd7ZiEIOyEne2biCDshKDsmrAg7ISx6riwIOyEseuvvCDshLHsiJgg7ISx7JWEIOyEseyXsCDshLHsmrAg7ISx7JqxIOyEseybkCDshLHsnYAg7ISx7J28IOyEseyerCDshLHso7wg7ISx7KSAIOyEseynhCDshLHtg5wg7ISx7YOdIOyEse2VmCDshLHtmIEg7ISx7ZiEIOyEse2YuCDshLHtm4gg7ISx7Z2sIOyEuOq4sCDshLjslYQg7IS47JiBIOyEuOycpCDshLjsnYAg7IS47KSAIOyEuOynhCDshLjtmIQg7IS47ZuIIOyEuO2drCDshozrnbwg7IaM66edIOyGjOuvuCDshozsl7Ag7IaM7JiBIOyGjOycpCDshozsnKgg7IaM7KCVIOyGjO2drCDsiJjrr7wg7IiY67CcIOyImOu5iCDsiJjslYQg7IiY7JewIOyImO2YhCDsiJjtmLgg7IiZ7J6QIOyInOuNlSDsiJzsnpAg7Iic7Z2sIOyKrOq4sCDsirnrr7wg7Iq57JqwIOyKueykgCDsirntmIQg7Iuc7JWEIOyLnOyXsCDsi5zsmKgg7Iuc7JqwIOyLnOybkCDsi5zsnKQg7Iuc7JyoIOyLnOydgCDsi5zsp4Qg7Iuc7ZeMIOyLnO2YhCDsi5ztmJUg7Iuc7ZmYIOyLnO2bhCDsi5ztm4gg7JWE6528IOyVhOumhCDslYTrprAg7JWE7JiBIOyVhOyduCDsl6zrpoQg7Jew7IScIOyXsOyasCDsmIHsiJgg7JiB7IudIOyYgeyekCDsmIHtmLgg7JiB7Z2sIOyYiOuCmCDsmIjrprAg7JiI7IScIOyYiOyEsSDsmIjsm5Ag7JiI7J2AIOyYiOykgCDsmIjsp4Qg7Jqw67mIIOyasOynhCDsnKDqsr0g7Jyg64KYIOycoOudvCDsnKDrpqwg7Jyg66a8IOycoOuvuCDsnKDruYgg7Jyg7ISgIOycoOyEsSDsnKDsoJUg7Jyg7KO8IOycoOykgCDsnKDsp4Qg7Jyg7LCsIOycpOyEnCDsnKTshLEg7Jyk7JWEIOycpOyasCDsnKTtmLgg7JyoIOydgOqysCDsnYDqsr0g7J2A66+4IOydgOuzhCDsnYDshJwg7J2A7ISxIOydgOyGlCDsnYDsiJkg7J2A7JiBIOydgOyasCDsnYDsoJUg7J2A7KO8IOydgOyngCDsnYDssKwg7J2A7LGEIOydgO2YnCDsnYDtmLgg7J2A7Z2sIOydtOuToCDsnbTroIgg7J207IScIOydtOyGlCDsnbTsiqwg7J207JWIIOydtOykgCDsnbTtlZwg7J207ZiEIOyduOyEnCDsnbjsmIEg7J247Zi4IOydvO2biCDsnpDsmIEg7J6Q7JykIOyekOydgCDsnpDtmIQg7J6s66+8IOyerOyEnSDsnqzsm5Ag7J6s7JykIOyerO2YhCDsnqztm4gg7J6s7Z2sIOygleuvvCDsoJXsiJkg7KCV7JqwIOygleyekCDsoJXtm4gg7KGw7J2AIOyiheuvvCDsooXshJ0g7KKF7IiYIOyihe2YhCDsooXtm4gg7KKL7J2AIOyjvOyVhCDso7zsl7Ag7KO87JiBIOyjvOybkCDso7zsnYAg7KO87ZiEIOyjvO2drCDspIAg7KSA7IScIOykgOyYgSDspIDsmrAg7KSA7ZiBIOykgO2YuCDsp4DqsJUg7KeA6rG0IOyngOuCmCDsp4Dri7Qg7KeA66qFIOyngOuvvCDsp4DruYgg7KeA7IKwIOyngOyDgSDsp4DshJ0g7KeA7ISgIOyngOyErSDsp4DshLEg7KeA7IaUIOyngOyImCDsp4DsiJkg7KeA7JWEIOyngOyViCDsp4Dsl7Ag7KeA7JiBIOyngOyYiCDsp4DsmKQg7KeA7JioIOyngOyaqSDsp4DsmrAg7KeA7JqxIOyngOybhSDsp4Dsm5Ag7KeA7JygIOyngOycpCDsp4DsnKgg7KeA7J2AIOyngOyduCDsp4DtlZwg7KeA7ZalIOyngO2YhCDsp4DtmJwg7KeA7Zi4IOyngO2ZjSDsp4DtmZgg7KeA7ZqoIOyngO2bhCDsp4Dtm4gg7KeA7Z2sIOynhOyVhCDsp4TsmIEg7KeE7JqwIOynhOyjvCDsp4Ttnawg7LCs7JiBIOywrOyasCDssKztmLgg7LC966+8IOywveyImCDssL3tmIQg7LC97Zi4IOywve2biCDssYTrprAg7LGE7JWEIOyxhOyYgSDssYTsm5Ag7LGE7JykIOyxhOydgCDssqDsiJgg7LSI66GxIOy0iOyVhCDstpTsl7Ag7LaU7JiBIOy2lOybkCDstpTsnpAg7LaU7Zi4IOy2lO2drCDtg5zqsbQg7YOc6rK4IO2DnOqyvSDtg5zqt5wg7YOc6regIO2DnOumrCDtg5zrprAg7YOc66+8IO2DnOyCsCDtg5zshLEg7YOc7IiYIO2DnOyLnSDtg5zslpEg7YOc7JewIO2DnOyYgSDtg5zsmKQg7YOc7JuFIO2DnOybkCDtg5zsnKQg7YOc7JyoIO2DnOydgCDtg5zsnbQg7YOc7J24IO2DnOykgCDtg5zsp4Qg7YOc7ZWYIO2DnO2YhCDtg5ztmJUg7YOc7Zi4IO2DnO2ZmCDtg5ztm4gg7YOc7Z2sIO2VmOuCmCDtlZjripgg7ZWY66awIO2VmOyXsCDtlZjsmIEg7ZWY7JykIO2VmOycqCDtlZjsnYAg7ZWY7KSAIO2VmOynhCDtlZzqsrAg7ZWc67OEIO2VnOu5iCDtlZzshpQg7ZWc7Jq4IO2VtOyGlCDtlbTsmKgg7ZW07J24IO2VtOynhCDtmITshJwg7ZiE7JqwIO2YhOykgCDtmJzrprAg7Zic7IiYIO2YnOybkCDtmJzsnbgg7Zic7KeEIO2YuOyYgSDtmLjspIAg7Zqo7KCVIO2aqOyjvCDtmqjsp4Qg7Z2s7IiYIO2drOyYgSDtnazsoJUg7Z2s7KeE');
    var C1 = { 1: 0, 15: 0, 4: 3, 16: 3, 8: 7, 17: 7, 10: 9, 13: 12 }, V1 = { 3: 1, 5: 1, 7: 1, 10: 1, 11: 1, 15: 1, 16: 20, 19: 20, 9: 0, 14: 4 }, J1 = { 2: 1, 3: 1, 24: 1, 5: 4, 6: 4, 19: 7, 20: 7, 22: 7, 23: 7, 25: 7, 9: 8, 10: 8, 11: 8, 12: 8, 13: 8, 14: 8, 15: 8, 18: 17, 26: 17 };
    function canon(s) { var r = ''; for (var i = 0; i < s.length; i++) { var c = s.charCodeAt(i) - 0xAC00; if (c < 0 || c > 11171) { r += s.charAt(i); continue; } var a = Math.floor(c / 588), v = Math.floor(c % 588 / 28), j = c % 28; if (C1[a] !== undefined) a = C1[a]; if (V1[v] !== undefined) v = V1[v]; if (J1[j] !== undefined) j = J1[j]; r += String.fromCharCode(0xAC00 + a * 588 + v * 28 + j); } return r; }
    var CAN = CAN0.map(canon);
    var ENGR = ENG.map(function (w) { return new RegExp(w.split('').join('+') + '+'); }), ENXR = ENX.map(function (w) { return new RegExp('^' + w.split('').join('+') + '+$'); });
    function has(list, t) { for (var i = 0; i < list.length; i++) if (list[i] && t.indexOf(list[i]) >= 0) return true; return false; }
    function bad(n) {
      if (/^[A-Za-z]+$/.test(n)) { var e = n.toLowerCase(); return ENGR.some(function (r) { return r.test(e); }) || ENXR.some(function (r) { return r.test(e); }); }
      if (!hit(n)) return false;
      /* 성과 이름의 경계에 걸쳐 우연히 걸린 진짜 이름(변태윤, 황보지호 같은)은 받아 준다: 성과 이름이 목록에 있고 이름만으로는 걸리지 않을 때. */
      for (var k = 1; k <= 2; k++) { var sn = n.slice(0, k), gv = n.slice(k); if (gv && SURN.indexOf(sn) >= 0 && GIVN.indexOf(gv) >= 0 && !hit(gv)) return false; }
      return true;
    }
    function hit(n) {
      if (EXA.indexOf(n) >= 0) return true;
      var forms = [n, n.replace(/(.)\1+/g, '$1')]; if (n.length >= 3) forms.push(n.replace(/[이으]/g, ''));
      for (var i = 0; i < forms.length; i++) { var f = forms[i]; if (f && (has(RAW, f) || has(CAN, canon(f)))) return true; }
      return false;
    }
    function clean(v) { var t = String(v == null ? '' : v); try { t = t.normalize('NFC'); } catch (e) { } return t.replace(/^\s+|\s+$/g, ''); }
    /* 쓸 수 있으면 '', 아니면 까닭. av: 고른 주인공(라이벌과 같은 이름은 받지 않는다). */
    function check(n, av) {
      if (!/^[가-힣]{1,6}$/.test(n) && !/^[A-Za-z]{2,10}$/.test(n)) return '이름은 한글 1~6자 또는 영문 2~10자로 지어 주세요. 띄어쓰기, 숫자, 기호는 쓸 수 없습니다.';
      if (bad(n)) return '이 이름은 쓸 수 없습니다. 다른 이름으로 지어 주세요.';
      var rv = av === 'c01' ? 'c16' : 'c01', rn = defName(rv);
      if (rn && (n === rn || n === givenOf(rn) || givenOf(n) === givenOf(rn))) return '라이벌과 같은 이름입니다. 다른 이름으로 지어 주세요.';
      return '';
    }
    return { check: check, clean: clean, bad: bad };
  })();
  function lv03(v) { v = Math.floor(v); return v >= 1 && v <= 3 ? v : 0; }
  function sane(o, imported) {
    if (!o || typeof o !== 'object' || Array.isArray(o)) return null;
    var walk = function (x, d) {
      if (d > 6) return null;
      if (typeof x === 'string') return strip(x).slice(0, 400);
      if (x === null || typeof x === 'boolean') return x;
      if (typeof x === 'number') return isFinite(x) ? x : 0;
      if (Array.isArray(x)) return x.slice(0, 500).map(function (y) { return walk(y, d + 1); });
      if (typeof x === 'object') { var r0 = {}; Object.keys(x).slice(0, 3000).forEach(function (k) { if (k === '__proto__' || k === 'constructor' || k === 'prototype') return; r0[strip(k)] = walk(x[k], d + 1); }); return r0; }
      return null;
    };
    var rs = o.rs, wr = o.wrong, sv0 = o.sv, r = {};
    Object.keys(o).forEach(function (k) { if (k !== 'rs' && k !== 'wrong' && k !== 'sv' && k !== '__proto__' && k !== 'constructor' && k !== 'prototype') r[strip(k)] = walk(o[k], 1); });
    r.wrong = (Array.isArray(wr) ? wr : []).slice(0, 80).filter(function (w) { return w && typeof w === 'object' && typeof w.q === 'string' && MG.unit(w.u); }).map(function (w) {
      var e = walk(w, 1); e.q = safeHtml(w.q).slice(0, 4000); e.sol = Array.isArray(w.sol) ? w.sol.slice(0, 30).map(function (x) { return safeHtml(x).slice(0, 2000); }) : safeHtml(w.sol).slice(0, 4000); e.hint = safeHtml(w.hint).slice(0, 2000); e.fixed = !!w.fixed; return e;
    });
    /* 모양이 다른 값은 기본값으로 되돌린다 */
    var f = fresh();
    for (var k in f) {
      var dv = f[k], v = r[k];
      if (!(k in r)) { r[k] = dv; continue; }
      if (dv === null) { if (k === 'av' && !(typeof v === 'string' && /^c\d\d$/.test(v))) r[k] = null; if (k === 'daily' && !(v && typeof v === 'object' && typeof v.date === 'string' && Array.isArray(v.m) && v.m.every(function (m) { return m && typeof m === 'object'; }))) r[k] = null; continue; }
      if (typeof v !== typeof dv || Array.isArray(v) !== Array.isArray(dv) || v === null) { r[k] = dv; continue; }
      if (typeof dv === 'object' && !Array.isArray(dv)) for (var k2 in dv) if (typeof v[k2] !== typeof dv[k2]) v[k2] = dv[k2];
    }
    /* 받은 물건: 인물마다 다섯 칸. 0 = 아직, 1 이상 = 받음 (받은 날의 옷: 1 + 주인공 옷 번호 + 8 × 준 사람 옷 번호, 옷 번호는 0~6). 간식 기록: 인물마다 간식별 반응. 모양이 다르면 버린다. */
    Object.keys(r.keeps).forEach(function (k3) { var a = r.keeps[k3]; if (!/^c\d\d$/.test(k3) || !Array.isArray(a)) { delete r.keeps[k3]; return; } r.keeps[k3] = [0, 1, 2, 3, 4].map(function (i) { var n = a[i]; if (!n) return 0; return typeof n === 'number' && n === Math.floor(n) && n >= 1 && n <= 55 && (n - 1) % 8 <= 6 ? n : 1; }); });
    /* 물건을 받은 때(이야기의 어디쯤이었는지): 1 + (장 - 1) × 11 + 단계, 0 = 모름. '그날 다시 보기'에서 그날의 괴물 크기를 되살리는 데 쓴다. */
    Object.keys(r.kd).forEach(function (k3) { var a = r.kd[k3]; if (!/^c\d\d$/.test(k3) || !Array.isArray(a)) { delete r.kd[k3]; return; } r.kd[k3] = [0, 1, 2, 3, 4].map(function (i) { return Math.max(0, Math.min(187, Math.floor(a[i]) || 0)); }); });
    /* 간식 기록: 사람마다 건넨 적이 있는 간식과 그때의 반응(0 곤란 · 1 보통 · 2 좋아함). 요새 건넨 간식 둘(sl), 취향을 들은 적이 있는 간식(snh). 모르는 간식은 버린다. */
    var SNID = {}; (window.SNACKS || []).forEach(function (x3) { SNID[x3.id] = 1; });
    Object.keys(r.snk).forEach(function (k3) { var a = r.snk[k3]; if (!/^c\d\d$/.test(k3) || !a || typeof a !== 'object' || Array.isArray(a)) { delete r.snk[k3]; return; } Object.keys(a).forEach(function (x3) { if (!SNID[x3]) delete a[x3]; else a[x3] = a[x3] === 2 ? 2 : a[x3] === 0 ? 0 : 1; }); });
    Object.keys(r.sl).forEach(function (k3) { var a = r.sl[k3]; if (!/^c\d\d$/.test(k3) || !Array.isArray(a)) { delete r.sl[k3]; return; } r.sl[k3] = a.filter(function (x3, i3) { return typeof x3 === 'string' && SNID[x3] && a.indexOf(x3) === i3; }).slice(0, 2); });
    Object.keys(r.snh).forEach(function (k3) { var a = r.snh[k3]; if (!/^c\d\d$/.test(k3) || !a || typeof a !== 'object' || Array.isArray(a)) { delete r.snh[k3]; return; } Object.keys(a).forEach(function (x3) { if (!SNID[x3]) delete a[x3]; else a[x3] = 1; }); });
    r.rvl = Math.max(0, Math.min(6, Math.floor(r.rvl) || 0));
    r.tr = r.tr ? 1 : 0; if (!/^(walk|come|last|roof)\|\d{1,3}$/.test(r.tw)) r.tw = ''; r.tl = r.tl.replace(/\s+/g, ' ').trim().slice(0, 40);   // 진엔딩을 봤는가 · 걷다 만 자리 · 그날의 나에게 적은 한 줄
    /* 이미 본 쓰는 법 안내(비트, GDB). 이 값이 생기기 전부터 하던 저장이면 필기장 것만 빼고 다 본 것으로 친다. */
    r.gd = typeof o.gd === 'number' ? Math.max(0, Math.min(GDALL, Math.floor(r.gd) || 0)) : r.ch > 1 || r.node > 0 || r.cleared ? 127 - GDB.memo : 0;
    /* 따라 하기로 한 번 해 본 것(비트, FWB). 이 값이 생기기 전부터 하던 저장은 첫 전투를 지났으면 다 해 본 것으로 친다. */
    r.fw = typeof o.fw === 'number' ? Math.max(0, Math.min(7, Math.floor(r.fw) || 0)) : r.ch > 1 || r.node > 2 || r.cleared ? 7 : 0;
    r.lk = Math.max(0, Math.min(65535, Math.floor(r.lk) || 0));   // 본 '이어지는 이야기'(비트)
    r.ep = Math.max(0, Math.min(32767, Math.floor(r.ep) || 0));   // 본 에필로그(비트 = 그 사람의 장 2~14). lk 의 16칸이 다 차서 따로 둔다
    r.lv = { a: lv03(r.lv.a), c: lv03(r.lv.c), p: lv03(r.lv.p), q: r.lv.q ? 1 : 0, z: r.lv.z ? 1 : 0 };   // 과목별 수준(0 아직 · 1~3) · z 기초부터
    /* 그림으로 배우기: '단원.주제' → 1 읽음 · 2 확인 문제 통과(합 3), '단원' → 1 단원 덤을 받음. 모르는 꼴은 버린다. */
    Object.keys(r.ln).forEach(function (k3) { var v = Math.floor(+r.ln[k3]) || 0; if (!/^[ACPZX]\d(\.[a-z0-9]{1,10})?$/.test(k3) || v < 1) { delete r.ln[k3]; return; } r.ln[k3] = k3.indexOf('.') < 0 ? 1 : Math.min(3, v); });
    /* 인연: 사람마다 0~200의 정수. bv 2 보다 앞선 저장은 30점쯤에서 끝나던 때의 값이라 20/3 배로 옮긴다(예전 4·9·15·22·30 → 지금 20·60·100·140·200 을 넘긴다). */
    var oldBond = !(typeof o.bv === 'number' && o.bv >= 2);
    Object.keys(r.bond).forEach(function (k3) { var v = +r.bond[k3]; if (!/^c\d\d$/.test(k3) || !isFinite(v)) { delete r.bond[k3]; return; } r.bond[k3] = Math.max(0, Math.min(200, oldBond ? Math.round(v * 20 / 3) : Math.floor(v))); });
    r.bv = 4;
    /* 본 인연 장면: 인물마다 다섯 칸(받은 물건과 같은 꼴: 0 = 아직, 1 이상 = 본 날의 옷), 본 때(kd 와 같은 꼴) */
    Object.keys(r.bs).forEach(function (k3) { var a = r.bs[k3]; if (!/^c\d\d$/.test(k3) || !Array.isArray(a)) { delete r.bs[k3]; return; } r.bs[k3] = [0, 1, 2, 3, 4].map(function (i) { var n = a[i]; if (!n) return 0; return typeof n === 'number' && n === Math.floor(n) && n >= 1 && n <= 55 && (n - 1) % 8 <= 6 ? n : 1; }); });
    Object.keys(r.bk).forEach(function (k3) { var a = r.bk[k3]; if (!/^c\d\d$/.test(k3) || !Array.isArray(a)) { delete r.bk[k3]; return; } r.bk[k3] = [0, 1, 2, 3, 4].map(function (i) { return Math.max(0, Math.min(187, Math.floor(a[i]) || 0)); }); });
    /* 인연 기준 바꾸기(한 번만. 표식 bm4): 한 장을 마쳤을 때 50~60점이 되게 오르는 양을 줄였으므로, 그 전의 점수는 0.57배로 옮긴다.
       이미 받은 칸(물건·장면)의 점수 아래로는 내리지 않는다. 옮기기 전 값은 b3 에 남겨 둔다. 예전 판의 코드도 모르는 열쇠는 그대로 두므로 두 번 옮겨지지 않는다. */
    if (!o.bm4) {
      r.b3 = {};
      Object.keys(r.bond).forEach(function (k3) {
        var v = r.bond[k3], fl = 0; r.b3[k3] = v;
        (window.BOND_STEPS || []).forEach(function (st) { var a = st.k === 'keep' ? r.keeps[k3] : r.bs[k3]; if (a && a[st.i]) fl = Math.max(fl, st.at); });
        r.bond[k3] = Math.max(fl, Math.min(200, Math.round(v * .57)));
      });
      r.exg = [r.ch, r.ch <= 14 && r.node > 5 ? 1 : 0];   // 이미 지나온 길목은 맞힌 것으로 친다
      r.bmv = Object.keys(r.b3).length ? 1 : 0;
    }
    r.bm4 = 1; r.bmv = r.bmv ? 1 : 0;
    if (r.b3 && (typeof r.b3 !== 'object' || Array.isArray(r.b3))) delete r.b3;
    /* 예제 풀이: 유형마다 도장 수(0~3), 이번 장에서 맞힌 예제 수 [장, 개수], 도장을 다 모은 단원 */
    Object.keys(r.ex).forEach(function (k3) { var m3 = /^([ACP]\d)\.[A-Za-z0-9]+$/.exec(k3); if (!m3 || !(MG.G[m3[1]] || []).some(function (g3) { return g3.id === k3 && g3.t === 3; })) { delete r.ex[k3]; return; } r.ex[k3] = Math.max(0, Math.min(3, Math.floor(r.ex[k3]) || 0)); });
    r.exg = [Math.max(0, Math.min(17, Math.floor(r.exg[0]) || 0)), Math.max(0, Math.min(9, Math.floor(r.exg[1]) || 0))];
    Object.keys(r.exs).forEach(function (k3) { if (!MG.G[k3]) delete r.exs[k3]; else r.exs[k3] = 1; });
    /* 도장 보상을 받은 횟수(단원마다, 도장 세 개에 한 번). 이야기 속 놀이의 범위('' = 그 장면 사람의 단원을 따른다) */
    Object.keys(r.exm).forEach(function (k3) { if (!MG.G[k3]) { delete r.exm[k3]; return; } r.exm[k3] = Math.max(0, Math.min(20, Math.floor(r.exm[k3]) || 0)); });
    /* 장을 마치면 줄 인연(사람마다 0~200) */
    Object.keys(r.bw).forEach(function (k3) { var v3 = Math.max(0, Math.min(200, Math.floor(r.bw[k3]) || 0)); if (!/^c\d\d$/.test(k3) || !v3) delete r.bw[k3]; else r.bw[k3] = v3; });
    if (r.mgs && r.mgs !== '전체' && ['대수', '미적분Ⅰ', '확률과 통계'].indexOf(r.mgs) < 0 && !MG.unit(r.mgs)) r.mgs = '';
    /* 하루 기록(예전에 매점이 하루 세 번이던 때의 것): 지금은 쓰지 않지만, 예전 저장에 들어 있으므로 모양만 맞춰 둔다 */
    r.sd.d = r.sd.d.slice(0, 10);
    ['n', 'f'].forEach(function (kk) { var m = r.sd[kk]; if (!m || Array.isArray(m)) { r.sd[kk] = {}; return; } Object.keys(m).forEach(function (k3) { if (!/^c\d\d$/.test(k3)) { delete m[k3]; return; } m[k3] = Math.max(0, Math.min(kk === 'n' ? 3 : 1, Math.floor(m[k3]) || 0)); }); });
    /* 기출 기록(문항마다 상태와 날짜), 함께 푼 사람별 기출 수[3점, 4점], 단원별 단계 기록[맞힌 비율, 횟수]×5 */
    Object.keys(r.kc).forEach(function (k3) { var a = r.kc[k3]; if (!/^[a-z]\d{3,10}$/.test(k3) || !a || typeof a !== 'object' || Array.isArray(a)) { delete r.kc[k3]; return; } r.kc[k3] = { s: a.s === 1 || a.s === 2 || a.s === 3 ? a.s : 0, d: typeof a.d === 'string' ? a.d.slice(0, 10) : '' }; });
    Object.keys(r.kp).forEach(function (k3) { var a = r.kp[k3]; if (!/^c\d\d$/.test(k3) || !Array.isArray(a)) { delete r.kp[k3]; return; } r.kp[k3] = [0, 1].map(function (i) { return Math.max(0, Math.min(999, Math.floor(a[i]) || 0)); }); });
    Object.keys(r.zp).forEach(function (k3) { var a = r.zp[k3]; if (!MG.unit(k3) || !Array.isArray(a)) { delete r.zp[k3]; return; } r.zp[k3] = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(function (i) { return i % 2 ? Math.max(0, Math.min(99999, Math.floor(a[i]) || 0)) : Math.max(0, Math.min(1, +a[i] || 0)); }); });
    /* 말 걸기 기록: 인물마다 횟수·날짜·본 옷·승부 수·이미 한 말(비트)·질문 대답 세 칸·들은 얽힌 얘기(비트 rl) */
    Object.keys(r.tk).forEach(function (k3) {
      var a = r.tk[k3]; if (!/^c\d\d$/.test(k3) || !a || typeof a !== 'object' || Array.isArray(a)) { delete r.tk[k3]; return; }
      var iv = function (v, lo, hi) { v = Math.floor(v); return v >= lo && v <= hi ? v : lo; };
      r.tk[k3] = { n: iv(a.n, 0, 99999), d: typeof a.d === 'string' ? a.d.slice(0, 10) : '', c: iv(a.c, 0, 999), w: iv(a.w, -1, 6), y: iv(a.y, -1, 6), dw: iv(a.dw, -1, 99999), dl: iv(a.dl, -1, 99999), st: iv(a.st, 0, 15), kp: iv(a.kp, 0, 31), a: [0, 1, 2].map(function (i) { return iv((Array.isArray(a.a) ? a.a : [])[i], 0, 3); }), cb: iv(a.cb, 0, 7), sn: a.sn ? 1 : 0, r: (Array.isArray(a.r) ? a.r : []).slice(-6).map(function (x) { return String(x).slice(0, 8); }), qd: typeof a.qd === 'string' ? a.qd.slice(0, 10) : '', g: iv(a.g, -1, 3), rl: iv(a.rl, 0, 255) };
    });
    /* bv 3: 지안의 둘째 질문을 새로 썼다. 예전 질문에 한 대답이 새 질문의 대답으로 읽히지 않게 그 칸만 한 번 비운다. */
    if (!(typeof o.bv === 'number' && o.bv >= 3) && r.tk.c16) { r.tk.c16.a[1] = 0; r.tk.c16.cb &= ~2; }
    /* 받아치기: 빠르기(0.6~1.6), 익힌 손동작(비트), 카드 종류별 기록 다섯 칸, 러시 최고 점수, 러시에 같이 가는 사람 */
    r.pc = Math.max(PCMIN, Math.min(1.7, +r.pc || 1.3)); if ((r.pv | 0) < 2) r.pc = Math.max(r.pc, 1.3); r.pv = 2;   // pv 2: 내려오는 빠르기를 늦춘 판. 예전 저장은 한 번 느린 쪽으로 되돌린다
    r.wt = Math.max(0, Math.min(31, Math.floor(r.wt) || 0));
    Object.keys(r.cd).forEach(function (k3) { var a = r.cd[k3]; if (!CMAP[k3] || !Array.isArray(a)) { delete r.cd[k3]; return; } r.cd[k3] = [0, 1, 2, 3, 4].map(function (i) { return Math.max(0, Math.min(i === 2 ? 5 : 99999, Math.floor(a[i]) || 0)); }); });
    Object.keys(r.ru).forEach(function (k3) { if (k3 !== '전체' && k3 !== 'due' && !MG.unit(k3) && ['대수', '미적분Ⅰ', '확률과 통계'].indexOf(k3) < 0) { delete r.ru[k3]; return; } r.ru[k3] = Math.max(0, Math.min(9999999, Math.floor(r.ru[k3]) || 0)); });
    if (!/^c\d\d$/.test(r.rp)) r.rp = '';
    r.ch = Math.max(1, Math.min(17, Math.floor(r.ch) || 1)); r.node = Math.max(0, Math.min(20, Math.floor(r.node) || 0));
    /* 지은 이름: 규칙에 맞지 않으면 버리고 기본 이름으로 돌아간다. */
    if ('name' in r && (typeof r.name !== 'string' || !r.av || NM.check(r.name, r.av))) delete r.name;
    if (rs && !imported && typeof rs === 'object' && Array.isArray(rs.q)) r.rs = rs;
    /* 저장 글 안에 든 저장 칸은 상태에 넣지 않고 곁에 붙여 돌려준다(글로 바꿀 때 빠지는 칸). 받는 쪽에서 svTake 로 이 기기의 칸에 합친다. */
    try { Object.defineProperty(r, '_sv', { value: svSane(sv0), enumerable: false, configurable: true, writable: true }); } catch (e) { }
    return r;
  }
  /* 저장 서명: 저장 글 뒤에 확인값을 붙인다. 저장 글을 손으로 고치면 확인값이 맞지 않아 불러오지 않는다.
     열쇠가 이 파일 안에 있으므로 소스를 읽고 따라 하는 사람까지 막지는 못한다. 완전히 막으려면 기록을 서버에 두어야 한다. */
  var MIG = KEY + '-m', BROKEN = false;
  /* 계정: 로그인하면 저장 칸이 아이디마다 따로이고(한 기기를 여럿이 써도 섞이지 않는다), 서버에도 올린다. */
  var CL = window.__CL || null; if (!DEV) { try { delete window.__CL; } catch (e1) { } }
  var ACCT = CL ? CL.id() : null;
  function skey() { return ACCT ? KEY + ':' + ACCT : KEY; }
  function h53(str, seed) {
    var h1 = 0xdeadbeef ^ seed, h2 = 0x41c6ce57 ^ seed;
    for (var i = 0, c; i < str.length; i++) { c = str.charCodeAt(i); h1 = Math.imul(h1 ^ c, 2654435761); h2 = Math.imul(h2 ^ c, 1597334677); }
    h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
    h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
    return (4294967296 * (2097151 & h2) + (h1 >>> 0)).toString(36);
  }
  var SALT = [76, 105, 109, 49, 116, 45, 98, 97, 101, 107, 106, 105, 45, 50, 48, 50, 56].map(function (n, i) { return String.fromCharCode(n ^ (i % 5)); }).join('');
  function sig(d) { return h53(SALT + d, 7) + '.' + h53(d + SALT + d.length, 1013) + '.' + h53(d.split('').reverse().join('') + SALT, 40961); }
  function pack(d) { return JSON.stringify({ d: d, h: sig(d) }); }
  function unpack(t) { var o = JSON.parse(t); if (o && typeof o.d === 'string' && typeof o.h === 'string') return sig(o.d) === o.h ? JSON.parse(o.d) : null; return undefined; }
  function load(k) {
    k = k || skey();
    if (k === skey()) svLoad();
    try {
      var t = localStorage.getItem(k); if (!t) return null;
      var o = unpack(t);
      /* 서명이 없는 저장은 받지 않는다(로그인해야 시작할 수 있게 된 뒤로, 예전 저장을 한 번 받아 주던 길을 닫았다). */
      if (o === undefined) { BROKEN = true; return null; }
      if (!o) { BROKEN = true; return null; }
      o = sane(o, false); if (o && k === skey()) { LJ = { k: k, j: bare(o) }; svTake(o); } return o;
    } catch (e) { BROKEN = true; }
    return null;
  }
  /* 저장 시각(ts)은 내용이 실제로 달라졌을 때만 새로 찍는다. 그래야 켜 두기만 한 기기의 옛 저장이 다른 기기의 새 진행을 덮지 않는다. */
  var LJ = { k: null, j: null };
  function bare(o) { var t = o.ts; delete o.ts; var j = JSON.stringify(o); if (t !== undefined) o.ts = t; return j; }
  function save() {
    if (!S) return;
    try { var k = skey(), j = bare(S); if (!(LJ.k === k && LJ.j === j && S.ts)) { delete S.ts; S.ts = Date.now(); LJ = { k: k, j: j }; } localStorage.setItem(k, pack(JSON.stringify(S))); if (!ACCT) localStorage.setItem(MIG, '1'); } catch (e) {}
    cloudLater();
  }

  // ── 서버 저장 ──
  /* 이 기기에 먼저 저장하고, 서버에는 10분에 한 번쯤만 올린다(무료 한도를 아끼려는 값). 화면을 떠날 때, 챕터를 끝냈을 때, 설정에서 직접 누를 때는 바로 올린다. 서버가 안 되면 이 기기 저장으로 계속하고 나중에 다시 보낸다. */
  var GAP = 600000;
  var CS = { synced: false, last: 0, lastD: null, tm: null, busy: false, again: false, failed: false, base: 0, teacher: false, gen: 0, gone: false };
  function cloudReset() { if (CS.tm) clearTimeout(CS.tm); CS = { synced: false, last: 0, lastD: null, tm: null, busy: false, again: false, failed: false, base: 0, teacher: false, gen: CS.gen + 1, gone: false }; }
  function rank(s) { return s ? (s.ch || 0) * 1e6 + (s.node || 0) * 1e4 + Math.min(9999, (s.stat && s.stat.solved) || 0) : -1; }
  function fromCloud(doc) { if (!doc || typeof doc.d !== 'string' || typeof doc.h !== 'string' || doc.d.length > 400000) return null; try { var o = unpack(JSON.stringify({ d: doc.d, h: doc.h })); return o ? sane(o, false) : null; } catch (e) { return null; } }
  function adopt(doc, cs) { try { localStorage.setItem(skey(), JSON.stringify({ d: doc.d, h: doc.h })); } catch (e) { } if (!cs.ts && doc.t) cs.ts = +doc.t || 0; S = cs; CS.lastD = doc.d; LJ = { k: skey(), j: bare(cs) }; svTake(cs); }
  /* 로그인한 직후와 게임을 열 때: 서버의 저장과 이 기기의 저장 가운데 나중 것을 쓴다. */
  function cloudOpen() {
    var gen = CS.gen, who = ACCT, local = load(); CS.base = (local && local.ts) || 0;
    return CL.pull().then(function (doc) {
      if (gen !== CS.gen) { if (who && who === ACCT) { var late = fromCloud(doc); if (late) svTake(late); } return 'old'; }   /* 늦게 온 답: 진행은 그대로 두고 저장 칸만 받는다(계정이 그새 바뀌었으면 버린다) */
      CS.synced = true; var cs = fromCloud(doc);
      if (cs && (!local || !local.av || (cs.ts || doc.t || 0) >= (local.ts || 0))) { adopt(doc, cs); CS.last = Date.now(); BROKEN = false; return 'cloud'; }
      S = local; if (cs) svTake(cs); if (doc && !cs && !local) BROKEN = true;
      if (local && local.av) cloudLater(true);
      return 'local';
    });
  }
  function cloudLater(soon, retry) {
    if (!ACCT || !CL || CS.gone) return;
    if (CS.tm) { if (!soon && !retry) return; clearTimeout(CS.tm); CS.tm = null; }
    var wait = retry ? 120000 : Math.max(soon ? 1500 : 4000, (soon ? 15000 : GAP) - (Date.now() - CS.last));
    CS.tm = setTimeout(function () { CS.tm = null; cloudPush(false); }, wait);
  }
  function cloudBody() { var o = JSON.parse(localStorage.getItem(skey()) || 'null'); if (!o || typeof o.d !== 'string') return null; var d = svJoin(o.d), h = d === o.d ? o.h : sig(d); return { d: d, h: h, ch: S.ch, node: S.node, chalk: S.chalk, solved: S.stat.solved, cleared: !!S.cleared, av: S.av || '', t: S.ts || Date.now(), v: 1 }; }
  function cloudFail(e) {
    if (e && e.code === 'RELOGIN') { if (!CS.gone) toast('로그인이 풀렸습니다. 진행은 이 기기에 저장됩니다. 처음 화면에서 다시 로그인해 주세요.'); CS.gone = true; return; }
    if (!CS.failed) toast(e && e.code === 'DENIED' ? '서버가 저장을 받지 않았습니다. 진행은 이 기기에 저장되어 있습니다.' : '서버에 저장하지 못했습니다. 이 기기에는 저장되어 있고, 연결되면 다시 보냅니다.');
    CS.failed = true; cloudLater(false, true);
  }
  /* 서버 확인을 못 한 채 시작했다면, 처음 올리기 전에 서버에 더 진행한 기록이 있는지 본다. */
  function cloudCheck() {
    var gen = CS.gen;
    return CL.pull().then(function (doc) {
      if (gen !== CS.gen) return false; CS.synced = true;
      var cs = doc ? fromCloud(doc) : null; if (cs) svTake(cs);   // 서버에만 있는 저장 칸은 덮어쓰기 전에 받아 둔다
      if (cs && (doc.t || 0) > CS.base && rank(cs) > rank(S)) { CS.hold = { doc: doc, cs: cs }; var hu = $('#hub'); if (hu && hu.classList.contains('on')) cloudAsk(); return false; }
      return true;
    });
  }
  /* 풀던 문제나 이야기를 끊지 않는다. 학교 화면에 있을 때 어느 기록을 쓸지 묻고, 그때까지는 서버에 올리지 않는다. */
  function cloudAsk() {
    if (!CS.hold || CS.asking || !S) return; CS.asking = true; var h = CS.hold, gen = CS.gen;
    modal('<h2>다른 기기의 기록이 있습니다</h2><p>서버에 이 기기보다 더 진행한 기록이 있습니다. 어느 쪽으로 이어갈까요?</p><div class="kv"><span>서버</span><b>' + (h.cs.ch || 0) + '장 · 푼 문제 ' + ((h.cs.stat && h.cs.stat.solved) || 0) + '</b></div><div class="kv"><span>이 기기</span><b>' + (S.ch || 0) + '장 · 푼 문제 ' + ((S.stat && S.stat.solved) || 0) + '</b></div><p class="small" style="margin:8px 0 0;line-height:1.6">고르지 않은 쪽의 기록은 사라집니다.</p><div class="row" style="margin-top:12px"><button class="btn" id="chs">서버 기록으로</button><button class="btn y" id="chl">이 기기 기록으로</button></div>', function (m) {
      $('#chs', m).onclick = function () { m.remove(); CS.asking = false; if (gen !== CS.gen) return; CS.hold = null; CS.synced = true; adopt(h.doc, h.cs); abortAll(); title(); toast('서버의 기록을 불러왔습니다'); };
      $('#chl', m).onclick = function () { m.remove(); CS.asking = false; if (gen !== CS.gen) return; CS.hold = null; CS.synced = true; CS.lastD = null; save(); cloudLater(true); toast('이 기기의 기록으로 이어갑니다'); };
    });
  }
  function cloudPush(leaving, force) {
    if (!ACCT || !CL || !S || CS.gone || CS.hold || (!S.av && !force)) return Promise.resolve(false);
    if (CS.busy) { CS.again = true; return Promise.resolve(false); }
    var b; try { b = cloudBody(); } catch (e) { b = null; }
    if (!b) return Promise.resolve(false); if (b.d === CS.lastD) return Promise.resolve(true);
    var gen = CS.gen; CS.busy = true;
    var chk = !CS.synced && !leaving, go = chk ? cloudCheck() : Promise.resolve(true);
    return go.then(function (ok) { if (!ok || gen !== CS.gen) return false; if (chk) { b = cloudBody() || b; } return CL.push(b, leaving).then(function () { return true; }); }).then(function (ok) {
      if (gen !== CS.gen) return false; CS.busy = false;
      if (ok) { CS.lastD = b.d; CS.last = Date.now(); CS.failed = false; }
      if (CS.again) { CS.again = false; cloudLater(); }
      return ok;
    }, function (e) { if (gen !== CS.gen) return false; CS.busy = false; CS.again = false; cloudFail(e); return false; });
  }
  document.addEventListener('visibilitychange', function () { if (document.hidden && S && ACCT) { save(); cloudPush(true); } });

  // ── 저장 칸 ──
  /* 저장 칸은 그때의 저장을 통째로 줄여서 담는다(LZW: 9~16비트 부호를 6비트 글자로 적는다).
     글자는 A-Z a-z 0-9 - _ 만 쓰고 400자씩 끊어 둔다. 예전 판의 게임이 이 저장을 읽어도, 긴 글을 400자에서 자르고 따옴표·꺾쇠를 지우는 검사(sane)에 깎이지 않는 모양이다. */
  var B64 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_', B64R = {};
  (function () { for (var i = 0; i < 64; i++) B64R[B64.charAt(i)] = i; })();
  function zip(s) {
    var u = unescape(encodeURIComponent(s)), n = u.length, out = [], acc = 0, nb = 0, bits = 9, lim = 512, k = 0, dict = new Map(), next = 256, w, c, key, i;
    if (!n) return '';
    /* k 번째 부호는 254 + k 를 넘지 못한다(사전이 부호 하나에 한 칸씩 늘기 때문). 푸는 쪽도 같은 셈으로 부호 길이를 안다. */
    function put(code) { k++; while (254 + k >= lim && bits < 16) { bits++; lim *= 2; } acc = (acc << bits) | code; nb += bits; while (nb >= 6) { nb -= 6; out.push(B64.charAt((acc >> nb) & 63)); } acc &= (1 << nb) - 1; }
    w = u.charCodeAt(0);
    for (i = 1; i < n; i++) {
      c = u.charCodeAt(i); key = w * 256 + c;
      if (dict.has(key)) w = dict.get(key);
      else { put(w); if (next < 65536) dict.set(key, next++); w = c; }
    }
    put(w); if (nb) out.push(B64.charAt((acc << (6 - nb)) & 63));
    return out.join('');
  }
  /* 줄인 글을 되푼다. 모양이 어긋나면 던진다(부르는 쪽에서 '불러올 수 없는 칸'으로 다룬다). */
  function unzip(t) {
    var n = t.length, pos = 0, acc = 0, nb = 0, bits = 9, lim = 512, k = 0, next = 256, pre = new Uint16Array(65536), suf = new Uint8Array(65536), st = new Uint8Array(65540), buf = [], prev, first, code, cur, sp, v, i, bin = '';
    function get() {
      k++; while (254 + k >= lim && bits < 16) { bits++; lim *= 2; }
      while (nb < bits) { if (pos >= n) return -1; v = B64R[t.charAt(pos++)]; if (v === undefined) throw new Error('zip'); acc = (acc << 6) | v; nb += 6; }
      nb -= bits; v = (acc >> nb) & ((1 << bits) - 1); acc &= (1 << nb) - 1; return v;
    }
    code = get(); if (code < 0) return ''; if (code > 255) throw new Error('zip');
    buf.push(code); prev = first = code;
    for (;;) {
      code = get(); if (code < 0) break;
      cur = code; sp = 0;
      if (code >= next) { if (code > next) throw new Error('zip'); st[sp++] = first; cur = prev; }   // 방금 만들어질 칸을 곧바로 쓴 경우: 앞의 글 + 앞의 글의 첫 글자
      while (cur > 255) { st[sp++] = suf[cur]; cur = pre[cur]; }
      first = cur; buf.push(cur); while (sp) buf.push(st[--sp]);
      if (next < 65536) { pre[next] = prev; suf[next] = first; next++; }
      prev = code;
    }
    for (i = 0; i < buf.length; i += 8192) bin += String.fromCharCode.apply(null, buf.slice(i, i + 8192));
    return decodeURIComponent(escape(bin));
  }
  /* 저장 칸 셋(0~2)과 '불러오기 전의 기록'(3), 자동 저장 기록 셋(4~6, 새것이 앞). 3~6 은 이 기기에만 둔다. S 안에 두지 않는다: 대사 한 줄마다 하는 저장이 무거워지지 않게.
     이 기기에는 열쇠 하나(skey + ':sv')에 서명해서 두고, 서버에는 저장 글의 끝에 "sv" 로 저장 칸 셋만 붙여 올린다. 받을 때는 칸마다 나중에 저장한 쪽을 남긴다. */
  var SVN = 7, SLOT = svNone();
  function svNone() { return [null, null, null, null, null, null, null]; }
  function svKey() { return skey() + ':sv'; }
  function svInt(v, lo, hi) { v = Math.floor(+v); return v >= lo ? Math.min(hi, v) : lo; }
  function svSane(a) {
    var out = svNone(), i, s;
    if (!Array.isArray(a)) return out;
    for (i = 0; i < SVN; i++) {
      s = a[i];
      if (!s || typeof s !== 'object' || !Array.isArray(s.z) || !s.z.length || s.z.length > 500) continue;
      if (!s.z.every(function (p) { return typeof p === 'string' && p.length > 0 && p.length <= 400 && !/[^A-Za-z0-9_-]/.test(p); })) continue;
      out[i] = { t: svInt(s.t, 0, 9e15), c: svInt(s.c, 1, 17), n: svInt(s.n, 0, 20), e: s.e ? 1 : 0, k: svInt(s.k, 0, 99999999), x: svInt(s.x, 1, 9999), a: typeof s.a === 'string' && /^c\d\d$/.test(s.a) ? s.a : '', m: typeof s.m === 'string' ? strip(s.m).slice(0, 10) : '', z: s.z.slice() };
    }
    return out;
  }
  function svMerge(a, b) {
    var out = [0, 1, 2, 3].map(function (i) { var x = a && a[i], y = b && b[i]; return x && y ? (y.t > x.t ? y : x) : (x || y || null); });
    /* 자동 저장 기록(4~6)은 자리가 아니라 때로 견준다: 두 쪽의 것을 모아(같은 것은 한 번만) 새것부터 셋을 남긴다. */
    var au = [], seen = {};
    [a, b].forEach(function (s) { for (var i = 4; s && i < SVN; i++) if (s[i]) { var k = s[i].t + ':' + s[i].z.length + ':' + s[i].z[0].slice(0, 32); if (!seen[k]) { seen[k] = 1; au.push(s[i]); } } });
    au.sort(function (x, y) { return y.t - x.t; });
    return out.concat([au[0] || null, au[1] || null, au[2] || null]);
  }
  function svLoad() { SLOT = svNone(); try { var t = localStorage.getItem(svKey()), o = t ? unpack(t) : null; if (o) SLOT = svMerge(svSane(o), null); } catch (e) { } }
  /* 같은 기기에서 창을 둘 열어 둔 때: 다른 창이 저장한 칸을 지우지 않게, 칸을 고치기 전에 이 기기에 저장된 칸과 합친다. */
  function svSync() { try { var t = localStorage.getItem(svKey()), o = t ? unpack(t) : null; if (o) SLOT = svMerge(SLOT, svSane(o)); } catch (e) { } }
  function svStore() { try { if (SLOT.some(Boolean)) localStorage.setItem(svKey(), pack(JSON.stringify(SLOT))); else localStorage.removeItem(svKey()); return true; } catch (e) { return false; } }
  /* 저장 글 안에 들어 있던 저장 칸(서버에서 받은 글, 예전 판이 쓴 글)을 이 기기의 칸에 합친다. */
  function svTake(o) { var a = o && o._sv; a = a && [a[0], a[1], a[2]]; if (!a || !a.some(Boolean)) return; var was = JSON.stringify(SLOT); SLOT = svMerge(SLOT, a); if (JSON.stringify(SLOT) !== was) { svStore(); var tl = document.getElementById('tl'); if (tl) tl.disabled = false; } }
  function svMeta() { return { t: Date.now(), c: S.ch, n: S.node, e: S.cleared ? 1 : 0, k: S.chalk, x: lvl(), a: S.av || '', m: S.name || '' }; }
  /* 지금의 저장을 칸 하나로 만든다. 줄인 글을 되풀어 원래 글과 같은지 본 뒤에만 담는다. */
  function svMake() {
    try {
      var j = JSON.stringify(S), z = zip(j), parts = [], s = svMeta(), i;
      if (unzip(z) !== j) return null;
      for (i = 0; i < z.length; i += 400) parts.push(z.substr(i, 400));
      if (!parts.length || parts.length > 500) return null;
      s.z = parts; return s;
    } catch (e) { return null; }
  }
  /* 칸을 되푼다. 보던 장면의 자리(rs)도 함께 살린다: 대화 도중에 저장한 칸은 그 줄에서 이어진다(장면을 처음부터 다시 보며 대답의 인연을 또 받는 일이 없게).
     칸은 이 기기의 서명한 글과 본인만 쓰는 서버 글로만 들어온다(저장 코드로는 들어오지 않는다). */
  function svRead(s) { try { var o = sane(JSON.parse(unzip(s.z.join(''))), false); return o && o.v && o.av ? o : null; } catch (e) { return null; } }
  /* 서버에 올릴 글: 저장 글 끝에 저장 칸 셋을 붙인다. 서버가 받는 길이(40만 자)에 못 미치게, 넘치면 저장 칸 없이 올린다(진행이 먼저다). */
  function svJoin(d) {
    if (d.indexOf('"sv":') >= 0) { try { var m = JSON.parse(d); delete m.sv; d = JSON.stringify(m); } catch (e) { return d; } }
    if (!(SLOT[0] || SLOT[1] || SLOT[2]) || d.length < 3 || d.charAt(d.length - 1) !== '}') return d;
    var t = d.slice(0, -1) + ',"sv":' + JSON.stringify([SLOT[0], SLOT[1], SLOT[2]]) + '}';
    return t.length < 399000 ? t : d;
  }
  function svFits(a) { return JSON.stringify(S).length + JSON.stringify([a[0], a[1], a[2]]).length + 8 < 390000; }
  /* 자동 저장 기록: 학교 화면에 들어올 때, 이야기의 자리가 바뀌었거나 마지막 기록에서 30분이 지났으면 지금의 진행을 한 장 남긴다(새것이 앞, 셋까지).
     진행을 지우기 직전에도 한 장 남긴다. 방금 불러온 자리에서는 남기지 않는다(불러온 것이 곧 기록이다). 이 기기에만 둔다. */
  var AUTO = { k: null, p: null, t: 0 }, AUTO_GAP = 1800000;
  function svPos(s) { return s.a + ':' + s.c + ':' + s.n + ':' + s.e; }
  /* 돌려주는 값: 1 = 새로 남겼다, 2 = 맨 위의 기록과 같아서 그대로 두었다, 0 = 남기지 못했다. */
  function svAuto() {
    if (!S || !S.av) return 0;
    var s = svMake(); if (!s) return 0;
    svSync(); var top = SLOT[4]; if (top && top.z.length === s.z.length && top.z.join('') === s.z.join('')) return 2;
    /* 기기의 시계가 뒤로 간 때: 지금보다 나중으로 찍힌 기록이 맨 위에 눌러앉지 않게 뺀다. */
    var old = [SLOT[4], SLOT[5], SLOT[6]].filter(function (x) { return x && x.t <= s.t; }), was = SLOT, nx = SLOT.slice(0, 4).concat([s, old[0] || null, old[1] || null]);
    SLOT = nx; if (!svStore()) { SLOT = was; return 0; }
    return 1;
  }
  function svAutoHub() {
    if (!S || !S.av || S.pro) return;
    var k = skey(); if (AUTO.k !== k) AUTO = { k: k, p: null, t: 0 };
    var now = svMeta(), p = svPos(now), top = SLOT[4];
    var moved = AUTO.p === null ? !(top && svPos(top) === p) : AUTO.p !== p;   // 이 창에서 처음 들어온 때는 맨 위의 기록과 견준다
    AUTO.p = p;
    if (!moved && top && now.t - Math.max(AUTO.t, top.t) < AUTO_GAP) return;
    if (svAuto()) AUTO.t = now.t;
  }
  /* 진행을 지우기 전에 묻는 창에 붙이는 한 문장: 무엇이 남는가. (지우는 순간에 지금을 자동 저장 기록에 한 장 남긴다) */
  function svLeft() { var m = SLOT[0] || SLOT[1] || SLOT[2], a = SLOT[4] || (S && S.av); return m && a ? ' 저장 칸과 자동 저장 기록은 남습니다.' : m ? ' 저장 칸에 담아 둔 기록은 남습니다.' : a ? ' 자동 저장 기록은 남습니다.' : ''; }
  /* i 번 칸에 지금을 저장한다. */
  function svSave(i) {
    var s = svMake(); if (!s) return false;
    svSync(); var was = SLOT, nx = SLOT.slice(); nx[i] = s; if (!svFits(nx)) return false;
    SLOT = nx; if (!svStore()) { SLOT = was; svStore(); return false; }
    cloudLater(true); return true;
  }
  /* i 번 칸을 불러온다. 저장한 때 그대로 돌아가되 설정·수준·출석은 지금 것을 잇는다. 지금의 진행은 '불러오기 전의 기록'(3번)에 한 번 남긴다. */
  function svOpen(i) {
    var s = SLOT[i], o = s ? svRead(s) : null; if (!o) return false;
    abortAll();
    /* 처음 화면에서 진행 없이(S 가 없거나 주인공을 고르기 전) 불러올 때는 남길 기록이 없다. 설정은 이 기기의 것을, 수준과 출석은 칸의 것을 쓴다. */
    var cur = S && S.av ? S : null, undo = cur ? svMake() : null; if (cur && !undo) return false;
    svSync(); var nx = SLOT.slice(); if (undo) nx[3] = undo; else if (i === 3) nx[3] = null;
    o.opt = cur ? cur.opt : keepOpt(); if (cur) o.lv = cur.lv;
    /* 출석은 실제 날짜의 일이라 되돌리지 않는다. 그 기록이 오늘 출석 분필을 받기 전의 것이면 그만큼 채운다. */
    var got = !cur || o.streak.last === cur.streak.last; if (cur) o.streak = { last: cur.streak.last, n: cur.streak.n };
    S = o; if (!got && cur.streak.last) addChalk(5 + Math.min(cur.streak.n, 7) * 2);
    AUTO = { k: skey(), p: svPos(svMeta()), t: Date.now() };
    SLOT = nx; svStore(); LJ = { k: null, j: null }; save(); cloudLater(true); warm();
    return true;
  }


  // ── 공통 ──
  function show(id) { document.querySelectorAll('.scr').forEach(function (e) { e.classList.toggle('on', e.id === id); e.classList.remove('figq'); }); $('#stage').dataset.scr = id; if (id !== 'story') SND.duck(1); if (WK) WK.sync(); }
  /* ── 화면 켜 두기 ── 게임 화면이 떠 있는 동안에는 휴대폰 화면이 저절로 꺼지지 않게 한다(Screen Wake Lock API).
     다른 앱으로 가거나 화면을 끄면 브라우저가 스스로 놓으므로, 돌아왔을 때와 화면을 누를 때 다시 잡는다.
     30분 동안 아무것도 누르지 않으면 놓는다(켜 둔 채 잊은 기기의 배터리를 위해). 설정(S.opt.wake)으로 끌 수 있다.
     상태: 'no' 이 브라우저는 지원하지 않음 · 'on' 잡고 있음 · 'deny' 기기나 브라우저가 거절(절전 모드 등) · 'off' 놓음 */
  var WK = (function () {
    var WL = navigator.wakeLock, IDLE = (DEV && window.__WKIDLE) || 30 * 60000, lock = null, busy = false, last = Date.now(), tm = null, fail = 0, hold = 0, needG = false;
    var st = WL && typeof WL.request === 'function' ? 'off' : 'no', on = null;
    function set(v) { if (st !== v) { st = v; if (on) on(v); } }
    function want() { return optOf().wake !== false && document.visibilityState === 'visible' && Date.now() - last < IDLE; }
    function drop() { var l = lock; lock = null; if (st === 'on') set('off'); if (l) { try { var p = l.release(); if (p && p.catch) p.catch(function () { }); } catch (e) { } } }
    function get(g) {
      if (st === 'no' || lock || busy || !want() || Date.now() < hold || (needG && !g)) return;
      busy = true; var p;
      try { p = WL.request('screen'); } catch (e) { busy = false; set('deny'); return; }
      p.then(function (l) {
        busy = false; fail = 0; needG = false; lock = l; set('on');
        l.addEventListener('release', function () { if (lock === l) { lock = null; set('off'); } });
        if (!want()) drop();
      }, function () {
        busy = false; if (document.visibilityState !== 'visible') { set('off'); return; }
        // 누르지 않은 채 청한 것이 거절되면(누른 뒤에만 들어주는 브라우저가 있다) 다음에 누를 때 다시 청한다. 누른 뒤에도 거절되면 한동안 쉰다(누를 때마다 청하지 않게)
        if (g) { fail++; hold = Date.now() + (fail > 2 ? 600000 : 15000); } else needG = true;
        set('deny');
      });
    }
    function touch(e) { last = Date.now(); clearTimeout(tm); tm = setTimeout(drop, IDLE); get(!!e); }
    if (st !== 'no') {
      document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'visible') { hold = 0; touch(); } });
      ['pointerdown', 'keydown'].forEach(function (ev) { window.addEventListener(ev, touch, true); });
      touch();
    }
    return {
      sync: function () { if (st === 'no') return; if (optOf().wake === false) drop(); else get(); },
      retry: function () { hold = 0; fail = 0; touch(1); }, state: function () { return st; }, watch: function (f) { on = f; }
    };
  })();
  var TQ = [], tBusy = false;
  function toast(t) { TQ.push(t); if (!tBusy) nextToast(); }
  function nextToast() { var t = TQ.shift(); if (t === undefined) { tBusy = false; return; } tBusy = true; var e = document.createElement('div'); e.className = 'toast'; e.textContent = t; SND.sfx(t.indexOf('새 옷') >= 0 ? 'outfit' : t.indexOf('기억 카드') >= 0 ? 'card' : t.indexOf('분필 +') >= 0 || t.indexOf('극복') >= 0 ? 'chalk' : t.indexOf('인연 ') === 0 ? 'ok' : 'tap'); $('#stage').appendChild(e); setTimeout(function () { e.remove(); nextToast(); }, TQ.length > 2 ? 1100 : 1900); }
  function modal(html, wire) { var m = document.createElement('div'); m.className = 'modal'; m.innerHTML = '<div class="card">' + html + '</div>'; $('#stage').appendChild(m); if (wire) wire(m); return m; }
  function rival() { return S.av === 'c01' ? 'c16' : 'c01'; }
  /* 부르는 이름: 성을 뗀 이름. 세 글자·네 글자 한글 이름은 첫 글자(두 글자 성이면 두 글자)를 성으로 본다. */
  var SUR2 = ['남궁', '황보', '제갈', '선우', '독고', '사공', '서문', '동방'];
  function givenOf(n) { if (!/^[가-힣]+$/.test(n)) return n; if (n.length === 4 && SUR2.indexOf(n.slice(0, 2)) >= 0) return n.slice(2); return n.length === 3 || n.length === 4 ? n.slice(1) : n; }
  function given(id) { return givenOf(nameOf(id)); }
  /* 받침이 있으면 '과', 없으면 '와' */
  function wa(n) { var c = n ? n.charCodeAt(n.length - 1) : 0; return c >= 0xAC00 && c <= 0xD7A3 && (c - 0xAC00) % 28 ? '과' : '와'; }
  /* 부르는 말: 받침이 있으면 '아', 없으면 '야'(영문 이름에는 붙이지 않는다) */
  function aya(n) { var c = n ? n.charCodeAt(n.length - 1) : 0; return c >= 0xAC00 && c <= 0xD7A3 ? (c - 0xAC00) % 28 ? '아' : '야' : ''; }
  /* 주인공은 플레이어가 지은 이름(S.name)이 있으면 그 이름으로 불린다. */
  function nameOf(id) { if (S && S.name && id === S.av) return S.name; var c = charById(id); return c ? c.name : ''; }
  function defName(id) { for (var i = 0; D && i < D.players.length; i++) if (D.players[i].id === id) return D.players[i].name; return ''; }
  function charById(id) { if (!D) return null; for (var i = 0; i < D.chars.length; i++) if (D.chars[i].id === id) return D.chars[i]; for (i = 0; i < D.players.length; i++) if (D.players[i].id === id) return D.players[i]; return null; }
  function rivalDef() { var r = rival(); for (var i = 0; i < D.rivals.length; i++) if (D.rivals[i].id === r) return D.rivals[i]; return D.rivals[0]; }
  function colorOf(id) { var c = charById(id); return c && c.color ? c.color : '#fff'; }
  function fill(t) { return String(t).replace(/\{rv1\}/g, given(rival())).replace(/\{me1\}/g, given(S.av)).replace(/\{me1야\}/g, given(S.av) + aya(given(S.av))).replace(/\{me0\}/g, nameOf(S.av)).replace(/\{([^{}|]*)\|\|([^{}]*)\}/g, function (m, a, b) { return rival() === 'c16' ? b : a; }).replace(/(^|\s)…(?=[가-힣A-Za-z0-9])/g, '$1…\u2060').replace(/([’”」』])(?=[가-힣])/g, '$1\u2060').replace(/([가-힣]) (?=[가-힣](?: [가-힣])*(?:[.,!?…’”」』)]|$))/g, '$1\u00a0'); }   // {가||나}: 라이벌이 이준이면 가, 지안이면 나 · 낱말 앞의 … 는 그 낱말과 떨어져 줄 끝에 남지 않게, 닫는 따옴표 뒤의 조사(‘…’가)는 줄 첫머리로 떨어지지 않게 붙인다 · 문장을 맺는 한 글자(‘해 줘.’의 줘)는 혼자 다음 줄로 넘어가지 않게 앞말과 붙인다("줘. 가 다음줄로 바뀌니 거슬려", 2026-12-29)
  function wearOf(id) { if (SV && SV.wov && SV.wov[id] !== undefined) return SV.wov[id]; return (S && S.wear && S.wear[id]) || 0; }   // 그날 다시 보기에서는 그날의 옷
  function bust(id) { return 'img/bs/' + id + '_' + wearOf(id) + '.webp'; }
  /* 표정 7장이 한 파일에 가로로 붙어 있다. 표정을 바꿀 때는 보이는 칸만 옮긴다. */
  function bpos(e) { var i = EXPR.indexOf(e); return (Math.max(0, i) / 6 * 100) + '% 0'; }
  function bcss(id, e) { var z = (window.BS || {})[id + '_' + wearOf(id)] || [344, 500]; return 'background-image:url(' + bust(id) + ');background-size:700% 100%;background-repeat:no-repeat;background-position:' + bpos(e) + ';aspect-ratio:' + z[0] + '/' + z[1] + ';'; }
  /* 동그란 얼굴: 표정 그림에서 얼굴 자리만 보이게 한다(자리는 js/faces.js, 크기는 감싸는 칸의 --s) */
  function fcss(id, e) { var f = (window.BF || {})[id + '_' + wearOf(id)] || [.5, .47, .92], d = f[2]; return bcss(id, e) + '--fw:' + (1 / d).toFixed(4) + ';--fl:' + (-(f[0] - d / 2) / d).toFixed(4) + ';--ft:' + (-(f[1] - d / 2) / d).toFixed(4) + ';'; }
  function face(id, e, extra) { return '<span class="fc"' + (extra || '') + '><i style="' + fcss(id, e) + '"></i></span>'; }
  function stand(id, k) { k = k === undefined ? wearOf(id) : k; return k ? 'img/wear/' + id + '_' + k + '_full.webp' : 'img/stand/' + id + '.webp'; }
  // 그림 미리 읽기: 표정이 바뀔 때 기다리지 않게
  var IMG = {};
  function pre(src) { if (IMG[src]) return IMG[src].p; var im = new Image(); im.src = src; var o = { im: im, ok: false }; var p = (im.decode ? im.decode() : new Promise(function (r) { im.onload = im.onerror = r; })).catch(function () {}).then(function () { o.ok = true; }); o.p = p; IMG[src] = o; return p; }
  function ready(src) { return !!(IMG[src] && IMG[src].ok); }
  /* 옷장에 걸리는 그림을 미리 읽어 둔다 (옷장을 열었을 때 늦게 뜨지 않게) */
  function closetIds() { return [S.av, rival()].concat(D.chars.filter(function (c) { return began(c.id); }).map(function (c) { return c.id; })); }
  function preCloset(id) {
    if (id) { for (var k = 0; k <= 6; k++) if (owns(id, k)) pre(stand(id, k)); return; }
    if (!S.av) return;                // 주인공을 고르기 전에는 걸어 둘 옷이 없다(빈 값으로 자기를 다시 부르지 않게)
    closetIds().forEach(function (x) { pre(stand(x)); }); preCloset(S.av); preCloset(rival());
  }
  function preChar(id) { return pre(bust(id)); }
  function speakers(lines, out) { out = out || {}; (lines || []).forEach(function (l) { var id = l.w === 'me' ? S.av : l.w === 'rv' ? rival() : l.w; if (charById(id)) out[id] = 1; (l.opts || []).forEach(function (o) { speakers(o.r, out); }); }); return out; }
  // ── 옷 ──
  var OUT = window.OUTFITS || {};
  function isPlayer(id) { return id === 'c01' || id === 'c16'; }
  function owns(id, k) { return !k || !!S.owned[id + '_' + k]; }
  function giveOutfit(id, k, quiet) {
    if (!OUT[id] || !OUT[id][k] || owns(id, k)) return false;
    S.owned[id + '_' + k] = 1; S.fresh[id] = 1; pre(stand(id, k));
    if (!quiet) setTimeout(function () { toast('새 옷 「' + OUT[id][k] + '」 · ' + nameOf(id) + ' · 옷장에서 입혀 보세요'); }, 900);
    return true;
  }
  /* 학교 화면의 '새 옷' 표시: 옷장에 칸이 있는 사람 것만 센다 */
  function freshIds() { var v = closetIds(); return Object.keys(S.fresh).filter(function (x) { return v.indexOf(x) >= 0; }); }
  /* (예전에는 분필 60개마다 넷째 옷을 무작위로 한 벌 주었다. 지금 넷째 옷은 인연 160의 장면에서 받는다.) */
  function grantChalkOutfits() {}
  var PNEED = 15;   // 주인공 옷 한 벌에 드는 점수(예전 10)
  function playerPoints() { return S.tf + 3 * S.duel.W; }
  /* 수능 기출로 여는 옷: 그 사람과 함께 3점 KNEED[0]문제를 맞히면 다섯째 옷, 4점 KNEED[1]문제를 맞히면 여섯째 옷. 나는 '혼자 풀기'로 센다. */
  var KNEED = [5, 4], KBOND = [3, 7], KBHINT = [1, 2], K2BOND = 1;   // 함께 맞혔을 때의 인연 [3점, 4점] · 힌트를 보고 맞혔을 때
  function kcount(id) { return S.kp[id] || [0, 0]; }
  function grantKiceOutfits(quiet) {
    var n = 0; Object.keys(S.kp).forEach(function (id) { if (id === rival()) return; var a = S.kp[id]; if (a[0] >= KNEED[0] && giveOutfit(id, 5, quiet)) n++; if (a[1] >= KNEED[1] && giveOutfit(id, 6, quiet)) n++; });
    return n > 0;
  }
  /* 두 주인공의 옷. 나: 넷째 옷까지는 (탑 층수 + 승부 승리×3)이 15k점일 때, 다섯째·여섯째는 수능 기출. 라이벌: 따로 하는 승부의 k단계를 처음 이겼을 때 */
  function grantPlayerOutfits() {
    var n = Math.min(4, Math.floor(playerPoints() / PNEED)), got = [], c = 0, k;
    for (k = 1; k <= n; k++) if (giveOutfit(S.av, k, true)) c++;
    if (c) got.push(nameOf(S.av) + ' ' + c + '벌');
    if (n > S.pGot) S.pGot = n;
    for (c = 0, k = 1; k <= (S.rvl || 0); k++) if (giveOutfit(rival(), k, true)) c++;
    if (c) got.push(nameOf(rival()) + ' ' + c + '벌');
    if (got.length) setTimeout(function () { toast('새 옷 · ' + got.join(', ') + ' · 옷장에서 입혀 보세요'); }, 900);
    return got.length > 0;
  }
  function howTo(id, k) {
    if (id === rival()) return '라이벌 승부 ' + k + '단계에서 이기면';
    if (k >= 5) { var kc = kcount(id), i5 = k - 5; return (isPlayer(id) ? '수능 기출을 혼자 풀어 ' : '수능 기출을 함께 풀어 ') + (i5 ? '4점 ' : '3점 ') + KNEED[i5] + '문제를 맞히면 (지금 ' + Math.min(kc[i5], KNEED[i5]) + '문제)'; }
    if (isPlayer(id)) return '탑 층수 + 승부 승리×3 = ' + (k * PNEED) + '점이 되면 (지금 ' + playerPoints() + '점)';
    return k === 1 ? '이 사람의 챕터를 마치면' : k === 2 ? '인연 80의 장면을 보면' : k === 3 ? '「' + MG.unit(REC[id]).n + '」 예제' + (exStamps(REC[id]) >= EXOUT ? '를 1문제 더 맞히면' : ' 도장 ' + EXOUT + '개를 모으면 (지금 ' + exStamps(REC[id]) + '개)') : '인연 160의 장면을 보면';
  }
  function lvl() { return Math.floor(Math.sqrt(S.xp / 40)) + 1; }
  /* ════════ 인연 ════════
     사람마다 0~200점의 정수. 이야기만 따라갔을 때 얻는 점수는 가장 높아야 60점이고(BCAP0 = 아래 SB 를 다 더한 값), 고른 대답에 따라 그보다 낮다(마음에 닿지 않은 대답마다 2점, 힌트를 본 길목 예제마다 1점).
     "스토리만 따랐을 때 얻을 수 있는 인연의 점수가 최대 60이고 더 낮게 될 수도 있다는 거야. 그 캐릭터의 장에서 인연 점수의 최대가 60이 아니라."(2026-12-25 15:22)
     그래서 60 은 한도가 아니다. 이야기 밖의 일(예제 도장 · 기출 · 말 걸기 · 러시 · 자유 전투 · 간식)은 그 사람을 만난 뒤라면 장을 마치기 전에도 바로 오른다.
     (같은 날 낮 몇 시간 동안은 장을 마칠 때까지 60 에서 막고 이야기 밖의 몫을 S.bw 에 모아 두었다. 잘못 읽은 것이라 걷어 냈고, 그때 모아 둔 몫은 학교 화면에 들어올 때 준다.)
     아직 만나지 않은 사람의 몫(뒤 장 단원의 예제)만 알림 없이 S.bw 에 모아 두었다가 만난 뒤에 준다(bondBank).
     그 위 140점은 말을 걸고, 간식을 사 주고, 같이 싸우고, 그 사람 단원의 예제와 수능 기출을 풀면서 쌓는다.
     화면에는 언제나 「38/200」으로 보인다(처음에는 100점까지 「38/100」으로 보였는데, 단계 칸이 200까지 있어 헷갈린다고 해서 바꿨다). 막대도 0~200 한 줄이고 눈금은 20점마다다.
     20점마다 하나씩 열린다(BOND_STEPS · js/items.js): 물건 다섯 개와 장면 다섯 개. 낮은 점수의 것부터 차례로 받는다.
     말 걸기 단계(40 · 100)와 옆자리 도움이 차는 빠르기(40 · 120 · 160)는 점수에 따라 바로 달라지고, 분필과 옷은 장면을 본 뒤에 받는다.
     점수가 오르면 누구의 인연이 몇 점 올라 지금 몇 점인지 화면 위에 뜬다(bondPop). 전투 중에는 띄우지 않고 끝난 뒤에 모아서 보여 준다.
     오르는 양(이야기 한 장, SB): 대화 선택지 다섯 번 × 2(마음에 닿은 대답 4) · 기억 카드 두 장 × 8 · 이야기 속 전투 5, 센 전투 9 · 활동 6 · 길목 예제 두 문제 × 2(힌트를 보면 1). 더하면 48~60.
       라이벌: 모든 장에 나오므로 60 에 맞추지 않는다(2026-12-28 "라이벌 인연점수 올라가는게 너무 짜"). 선택지 19번 × 1(마음에 닿은 대답 2) · 이야기 속 승부 15번 × 2(이기면 3) · 마지막 장의 기억 카드 두 장 × 8 · 전투 10. 더하면 75~109.
     오르는 양(그 밖): 자유 전투에서 고른 사람의 덮어 둔 문제를 그 사람 단원의 문제로 흩으면 4(FREEB) · 러시 B 1, A 2, S 3 · 따로 하는 승부는 이긴 단계에 따라 3 · 3 · 4 · 5 · 6 · 8(RDB), 지면 1
       · 기출과 기출 변형을 함께 맞히면 3점 3, 4점 7(KBOND. 힌트를 보고 맞히면 1, 2 · 맞힌 지 이레가 안 된 문항을 또 맞히면 0)
       · 예제를 맞히면 1(도장이 찍히면 3), 한 단원의 도장 세 개마다 3 더 · 그날 처음 말을 걸면 1 · 말 걸기의 질문에 답하면 2(마음에 닿으면 4) · 간식은 값 ÷ 10(반기는 것 +1, 곤란한 것 −1)
     이야기 속 전투와 놀이는 어느 단원으로 풀든 주는 인연이 같다. 그 사람의 단원이 힘을 쓰는 곳은 예제 풀이다(길목 · 도장 · 옷 · 인연).
     (2026-12-25 전에는 한 장에 100점쯤이 찼다. "퍼주는 느낌"이라는 말을 듣고 줄였다. 놀이·맞힌 문제마다·안 놓친 판의 점수는 없앴다.) */
  var BMAX = 200, BCAP0 = 60, BSTEPS = window.BOND_STEPS || [], BSC = window.BOND_SCENES || {}, BP = null, BNQ = [], BKEPT = 0;   // BKEPT: 방금 addBond 가 모아 둔 양(결과 표가 따로 알릴 때 읽는다)
  function bondLim(id) { return BMAX; }   // 장을 마치기 전에도 200까지 오른다. BCAP0(60)은 이야기만 따랐을 때의 가장 높은 합이지 한도가 아니다
  var SB = { best: 4, low: 2, card: 8, b1: 5, b2: 9, act: 6, gate: 2, gateH: 1, rv: 2, rl: 1, dw: 3, dl: 2 };   // 라이벌: rv 마음에 닿은 대답 · rl 그 밖의 대답 · dw 이야기 속 승부를 이겼을 때 · dl 졌을 때
  function bondOpen(id) { return id === rival() || !!met(id); }   // 이야기 밖의 일로 인연이 오르는 때: 그 사람을 만난 뒤(그 장의 첫 장면을 본 뒤). 라이벌은 처음부터.
  function bondKept(id) { return Math.max(0, Math.floor((S.bw && S.bw[id]) || 0)); }   // 모아 둔 양
  /* 장을 마친 사람에게, 그동안 모아 둔 몫을 한꺼번에 준다 */
  function bondBank() { var n = 0; if (!S.bw) S.bw = {}; Object.keys(S.bw).forEach(function (id) { if (!bondOpen(id)) return; var v = S.bw[id]; delete S.bw[id]; if (v > 0 && addBond(id, v)) n++; }); return n > 0; }
  function bondOk(id) { return !!S && typeof id === 'string' && /^c\d\d$/.test(id) && id !== S.av && (id === rival() || (!isPlayer(id) && !!charById(id))); }
  function bond(id) { return Math.max(0, Math.min(BMAX, Math.floor(S.bond[id] || 0))); }
  function bondCap() { return BMAX; }
  function bondPct(b) { return Math.max(0, Math.min(100, b / BMAX * 100)); }
  function bondTxt(id) { var b = bond(id); return b + '/' + bondCap(b); }
  function bondTier(id) { var b = bond(id); return b < 40 ? 0 : b < 100 ? 1 : 2; }
  /* 올린 만큼을 돌려준다(가득 찼으면 0). quiet: 알림을 띄우지 않는다(전투 중 · 결과 화면이 따로 알려 주는 곳). */
  function addBond(id, n, quiet, st) {   // st: 이야기 안에서 생긴 일(고른 대답 · 기억 카드 · 이야기 속 전투 · 활동 · 길목 예제)
    BKEPT = 0;
    if (!bondOk(id)) return 0;
    n = Math.max(0, Math.round(n));
    if (!st && !bondOpen(id)) {
      if (n) { if (!S.bw) S.bw = {}; S.bw[id] = Math.min(BMAX, Math.floor(S.bw[id] || 0) + n); BKEPT = n; if (!quiet && met(id)) bondPop(id, n, true); }
      return 0;
    }
    var b0 = bond(id), b1 = Math.max(b0, Math.min(bondLim(id), b0 + n)), d = b1 - b0;
    if (!d) return 0;
    S.bond[id] = b1;
    BSTEPS.forEach(function (st) { if (b0 < st.at && b1 >= st.at) BNQ.push([id, st.at]); });
    if (!quiet) { bondPop(id, d); bondFlush(); }
    return d;
  }
  /* 알림: 얼굴 · 이름 · +N · 지금 점수 · 막대 · 다음에 열리는 것. 같은 사람이 이어서 오르면 한 알림에 더해진다. */
  function bondPop(id, d, kept) {   // kept: 지금 오르지 않고 모아 두는 몫
    var stg = $('#stage'); if (!stg) return;
    if (BP && BP.id === id && BP.kept === !!kept && BP.el.isConnected) { BP.d += d; clearTimeout(BP.tm); }
    else { if (BP) { clearTimeout(BP.tm); BP.el.remove(); } var e = document.createElement('div'); e.className = 'bpop' + (kept ? ' kept' : ''); stg.appendChild(e); BP = { id: id, d: d, el: e, tm: 0, kept: !!kept }; }
    var me = BP, b = bond(id), nx = stepNext(id);
    me.el.innerHTML = face(id, kept ? 'n' : 's') + '<div class="bpt"><div class="bp1"><b>' + esc(given(id)) + '</b><em>♥ +' + me.d + '</em>' + (kept ? '' : '<span>' + b + '/' + bondCap(b) + '</span>') + '</div>' +
      (kept ? '<div class="bp2">이야기를 끝까지 보면 더해진다</div>' : '<div class="bbar"><i style="width:' + bondPct(b) + '%"></i></div>' + (nx ? '<div class="bp2">' + esc(nx) + '</div>' : '')) + '</div>';
    me.el.classList.remove('go', 'out'); void me.el.offsetWidth; me.el.classList.add('go');
    SND.blip(988, .12, 'sine', .05); if (!kept) setTimeout(function () { SND.blip(1319, .24, 'sine', .05); }, 90);
    me.tm = setTimeout(function () { me.el.classList.add('out'); setTimeout(function () { me.el.remove(); if (BP === me) BP = null; }, 280); }, 2200);
  }
  /* 20점 선을 넘은 소식. 조용히 올린 것은 전투가 끝나거나 학교 화면으로 돌아올 때 알린다. */
  function bondFlush(skip) {
    var q = BNQ; BNQ = [];
    q.forEach(function (x) {
      var id = x[0], i = stepIdx(x[1]); if (i < 0 || !bondOk(id) || id === skip || !stepHas(id, i)) return;
      var st = BSTEPS[i], g = given(id);
      toast('인연 ' + st.at + ' · ' + (stepNeedsEnd(id, i) && !cleared(id) ? g + '의 이야기를 마치면 열린다' : st.k === 'keep' ? g + '에게 받을 물건이 생겼다' : gwa(g) + ' 나눌 이야기가 생겼다'));
    });
  }
  /* 단계 BSTEPS[i] 의 상태: 3 받음 · 2 지금 받을 수 있음 · 1 점수는 찼지만 아직(앞 칸을 먼저 받아야 하거나, 그 사람의 이야기를 마쳐야 함) · 0 점수가 모자람
     그 사람의 이야기를 마쳐야 열리는 칸: 물건 가운데 c 표시가 처음 붙은 것의 점수부터 그 위 전부(열네 사람은 100부터, 라이벌은 140부터). */
  function stepIdx(at) { for (var i = 0; i < BSTEPS.length; i++) if (BSTEPS[i].at === at) return i; return -1; }
  function stepHas(id, i) { var st = BSTEPS[i]; return st.k === 'keep' ? !!(KEEPS[id] || [])[st.i] : !!(BSC[id] || [])[st.i]; }
  function sceneGot(id, k) { return !!(S.bs[id] && S.bs[id][k]); }
  function stepGot(id, i) { var st = BSTEPS[i]; return st.k === 'keep' ? keepGot(id, st.i) : sceneGot(id, st.i); }
  function stepEndAt(id) { var a = KEEPS[id] || []; for (var k = 0; k < a.length; k++) if (a[k].c) return KAT[k]; return 999; }
  function stepNeedsEnd(id, i) { return BSTEPS[i].at >= stepEndAt(id); }
  function stepFirst(id) { for (var i = 0; i < BSTEPS.length; i++) if (stepHas(id, i) && !stepGot(id, i)) return i; return -1; }
  function stepState(id, i) {
    if (!stepHas(id, i)) return 0; if (stepGot(id, i)) return 3; if (bond(id) < BSTEPS[i].at) return 0;
    return i === stepFirst(id) && !(stepNeedsEnd(id, i) && !cleared(id)) ? 2 : 1;
  }
  /* 지금 차례로 받을 수 있는 칸의 수 */
  function stepWait(id) { var n = 0; for (var i = 0; i < BSTEPS.length; i++) { if (!stepHas(id, i) || stepGot(id, i)) continue; if (bond(id) < BSTEPS[i].at || (stepNeedsEnd(id, i) && !cleared(id))) break; n++; } return n; }
  function stepWaitAll() { var n = 0; keepIds().forEach(function (id) { if (met(id)) n += stepWait(id); }); return n; }
  function stepHave(id) { var n = 0; BSTEPS.forEach(function (st, i) { if (stepHas(id, i) && stepGot(id, i)) n++; }); return n; }
  function stepChalk(id, i) { var st = BSTEPS[i]; return (st.chalk || 0) + (st.wear && isPlayer(id) ? st.rc || 0 : 0); }
  function stepWear(id, i) { var st = BSTEPS[i]; return st.wear && !isPlayer(id) && OUT[id] && OUT[id][st.wear] ? st.wear : -1; }
  function stepKind(id, i) { var st = BSTEPS[i]; return st.k === 'keep' ? '물건' + (stepChalk(id, i) ? ' · 분필 ' + stepChalk(id, i) : '') : stepWear(id, i) >= 0 && !owns(id, stepWear(id, i)) ? '장면 · 새 옷' : '장면 · 분필 ' + stepChalk(id, i); }
  /* 다음에 열릴 것 한 줄(다 받았으면 '') */
  function stepNext(id) {
    var f = stepFirst(id); if (f < 0) return '';
    var st = BSTEPS[f], s = stepState(id, f);
    if (s === 2) return st.k === 'keep' ? '받을 물건이 있다' : '나눌 이야기가 있다';
    if (s === 1) return given(id) + '의 이야기를 마치면 ' + st.at + '점 칸이 열린다';
    return '다음\u00a0' + st.at + ' · ' + stepKind(id, f).replace('분필 ', '분필\u00a0') + ' (' + (st.at - bond(id)) + '점\u00a0남음)';
  }
  /* 그 점수부터 달라지는 것: [무엇, 어떻게] */
  function fxText(f, id) {
    var fd = fdOf(id), as = fd && fd.as ? '도움 「' + fd.as.name + '」' : '옆자리 도움';
    return f === 'q2' ? ['말 걸기', '인사가 달라지고 새 질문을 한다'] : f === 'q3' ? ['말 걸기', '인사가 달라지고 마지막 질문을 한다']
      : f === 'a5' ? [as, '식 5개를 받아치면 찬다 (전에는 6개)'] : f === 'a4' ? [as, '식 4개를 받아치면 찬다 (전에는 5개)'] : f === 'a0' ? [as, '전투를 시작할 때부터 차 있다']
      : f === 'p1' ? ['함께 싸울 때', '내 공격이 10% 강해진다'] : f === 'h1' ? [as, '쓴 뒤에도 절반이 차 있다'] : f === 'l1' ? ['함께 싸울 때', '하트가 한 칸 늘어난다'] : null;
  }
  function nowAt() { return S.cleared ? 177 : 1 + (Math.max(1, Math.min(17, S.ch)) - 1) * 11 + Math.max(0, Math.min(10, S.node)); }   // 지금 이야기의 어디쯤인지(받은 때를 적어 둔다)
  function stepTap(id, i) {
    var st = BSTEPS[i], s = stepState(id, i), back = function () { profile(id); };
    if (s === 3) { if (st.k === 'keep') keepCard(id, st.i); else sceneCard(id, i); return; }
    if (s === 2) { SND.sfx('tap'); if (st.k === 'keep') keepClaim(id, i, back); else scenePlay(id, i, back); return; }
    if (s === 1) { toast(stepNeedsEnd(id, i) && !cleared(id) ? given(id) + '의 이야기를 끝까지 본 뒤에 열린다' : '앞 칸부터 차례로 받는다'); return; }
    toast('인연 ' + st.at + '부터 · 지금 ' + bondTxt(id));
  }
  function keepClaim(id, i, back) {
    var st = BSTEPS[i], k = st.i, it = KEEPS[id][k];
    story(it.s, function () {
      keepFreeze(); S.keeps[id] = S.keeps[id] || [0, 0, 0, 0, 0]; S.keeps[id][k] = 1 + keepWearNow(S.av) + 8 * keepWearNow(id); S.kd = S.kd || {}; S.kd[id] = S.kd[id] || [0, 0, 0, 0, 0]; S.kd[id][k] = nowAt(); var kch = stepChalk(id, i); if (kch) addChalk(kch); save(); SND.sfx('win');
      toast('「' + it.n + '」' + eul(it.n) + ' 받았다' + (kch ? ' · 분필 +' + kch : '')); (st.fx || []).forEach(function (f) { var t = fxText(f, id); if (t) toast(t[0] + ' · ' + t[1]); });
      back(); keepCard(id, k);
    }, { who: id, bg: LOC[id] || 'class', chip: '인연 ' + st.at + ' · 받은 물건', keep: false, music: 'warm' });
  }
  /* 인연 장면. 처음 볼 때: 옷이 걸린 장면은 그 옷을 입고 나오고, 끝나면 분필·옷을 받는다. 본 날의 옷과 때를 적어 두었다가 다시 볼 때 그대로 되살린다. */
  function sceneWov(id, k) { var n = (S.bs[id] && S.bs[id][k]) || 0, o = {}; if (!n) return null; o[id] = Math.floor((n - 1) / 8); o[S.av] = (n - 1) % 8; return o; }
  function sceneAt(id, k) { var v = S.bk[id] && S.bk[id][k]; if (!v) return null; v -= 1; return [Math.floor(v / 11) + 1, v % 11]; }
  function scenePlay(id, i, back) {
    var st = BSTEPS[i], k = st.i, sc = BSC[id][k], had = sceneGot(id, k), ww = stepWear(id, i), bg = sc.bg || LOC[id] || 'class', wov = had ? sceneWov(id, k) : null;
    var puts = ww >= 0 && !st.plain;   // plain: 옷은 장면이 끝난 뒤에 받기만 한다(장면에서는 입고 나오지 않는다)
    if (!had && puts) { wov = {}; wov[id] = ww; }
    story([{ w: 'nar', t: '인연 ' + st.at + ' · 「' + sc.n + '」', bg: bg }].concat(sc.s), function () {
      if (had) { back(); return; }
      keepFreeze();
      S.bs[id] = S.bs[id] || [0, 0, 0, 0, 0]; S.bs[id][k] = 1 + keepWearNow(S.av) + 8 * (puts ? ww : keepWearNow(id));
      S.bk[id] = S.bk[id] || [0, 0, 0, 0, 0]; S.bk[id][k] = nowAt();
      var ch = stepChalk(id, i), nw = ww >= 0 && giveOutfit(id, ww, true) ? ww : -1;
      if (ch) addChalk(ch); save(); SND.sfx('win');
      var rows = (ch ? '<div class="kv"><span>분필</span><b>+' + ch + '</b></div>' : '') + (nw >= 0 ? '<div class="kv"><span>새 옷</span><b>「' + esc(OUT[id][nw]) + '」</b></div>' : '');
      (st.fx || []).forEach(function (f) { var t = fxText(f, id); if (t) rows += '<div class="bfx"><b>' + esc(t[0]) + '</b>' + esc(t[1]) + '</div>'; });
      var nx = stepNext(id);
      modal('<div class="bgift">' + face(id, 's') + '<h3>「' + esc(sc.n) + '」</h3><div class="kf">' + esc(nameOf(id)) + ' · 인연 ' + st.at + '</div></div>' + rows + (nx ? '<p class="bnote">' + esc(nx) + '</p>' : '') +
        '<div class="row" style="margin-top:14px">' + (nw >= 0 ? '<button class="btn" id="bgc">옷장 보기</button>' : '') + '<button class="btn y" id="bgk">확인</button></div>', function (m) {
        m.querySelector('#bgk').onclick = function () { m.remove(); back(); };
        if (nw >= 0) m.querySelector('#bgc').onclick = function () { m.remove(); closet(id); };
      });
    }, { who: id, bg: bg, chip: had ? '다시 보기' : '인연 ' + st.at, keep: false, music: 'warm', replay: had, wov: wov, at: had ? sceneAt(id, k) : null });
  }
  function sceneCard(id, i) {
    var st = BSTEPS[i], sc = BSC[id][st.i];
    modal('<div class="bgift">' + face(id, 's') + '<h3>「' + esc(sc.n) + '」</h3><div class="kf">' + esc(nameOf(id)) + ' · 인연 ' + st.at + '</div></div><div class="row"><button class="btn" id="sre">다시 보기</button><button class="btn y" id="sok">닫기</button></div>', function (m) {
      m.querySelector('#sok').onclick = function () { m.remove(); };
      m.querySelector('#sre').onclick = function () { m.remove(); scenePlay(id, i, function () { profile(id); }); };
    });
  }
  function addChalk(n) { S.chalk += n; if (n > 0) { S.chalkTot += n; if (D) grantChalkOutfits(); } }
  function chapterChar(ch) { return D.chars[ch - 1]; }
  function setBackdrop(name) { $('#backdrop').style.backgroundImage = 'url(' + BGs.draw(name) + ')'; }
  function met(id) { if (id === rival()) return true; var c = charById(id); return c && c.ch && (c.ch < S.ch || (c.ch === S.ch && (S.node > 0))) || S.cleared; }
  /* 그 사람의 챕터가 시작됐는가 (옷장은 이때부터 열린다) */
  function began(id) { if (id === S.av || id === rival()) return true; var c = charById(id); return !!(S.cleared || (c && c.ch && c.ch <= S.ch)); }
  function cleared(id) { var c = charById(id); return S.cleared || (c && c.ch && c.ch < S.ch) || (id === rival() && S.ch > 15); }

  // ── 일일 ──
  function daily() {
    var t = today();
    if (S.streak.last !== t) {
      var y = new Date(); y.setDate(y.getDate() - 1);
      var ys = y.getFullYear() + '-' + String(y.getMonth() + 1).padStart(2, '0') + '-' + String(y.getDate()).padStart(2, '0');
      S.streak.n = S.streak.last === ys ? S.streak.n + 1 : 1; S.streak.last = t;
      addChalk(5 + Math.min(S.streak.n, 7) * 2); if (!S.pro && (S.ch > 1 || S.node || S.cleared)) setTimeout(function () { toast('출석 ' + S.streak.n + '일째 · 분필 +' + (5 + Math.min(S.streak.n, 7) * 2)); }, 600);
    }
    /* 오답노트 미션은 뺐다: 틀린 문제가 없으면 채울 수 없다. 이미 뽑힌 오늘 미션에 남아 있으면 다른 것으로 바꾼다. */
    var pool = [{ k: 'solve', n: 12, t: '문제 12개 맞히기' }, { k: 'wk', n: 30, t: '받아치기로 식 30개 흩기' }, { k: 'combo', n: 6, t: '전투에서 6콤보' }, { k: 'tower', n: 10, t: '무한의 탑 10층' }, { k: 'p', n: 5, t: '확률과 통계 5문제' }, { k: 'a', n: 5, t: '대수 5문제' }, { k: 'c', n: 5, t: '미적분Ⅰ 5문제' }, { k: 'crit', n: 3, t: '빠른 정답(크리티컬) 3번' }, { k: 'ex', n: 3, t: '예제 풀이에서 3문제 맞히기' }];
    if (S.daily && S.daily.date === t && Array.isArray(S.daily.m)) S.daily.m.forEach(function (x, i) {
      if (!x || x.k !== 'fix' || x.ok) return;
      var c = pool.filter(function (p) { return !S.daily.m.some(function (y) { return y && y.k === p.k; }); }), p = c[Math.floor(Math.random() * c.length)];
      if (p) S.daily.m[i] = { k: p.k, n: p.n, t: p.t, v: 0, ok: false };
    });
    if (!S.daily || S.daily.date !== t) {
      var m = []; while (m.length < 3) { var p = pool[Math.floor(Math.random() * pool.length)]; if (!m.some(function (x) { return x.k === p.k; })) m.push({ k: p.k, n: p.n, t: p.t, v: 0, ok: false }); }
      S.daily = { date: t, m: m };
    }
    save();
  }
  function mission(k, v, absolute) {
    if (!S.daily) return; S.daily.m.forEach(function (m) {
      if (m.k !== k || m.ok) return; m.v = absolute ? Math.max(m.v, v) : m.v + v;
      if (m.v >= m.n) { m.ok = true; addChalk(20); toast('오늘의 미션 완료 · 분필 +20'); }
    });
  }
  /* 단원별 단계(1 암산 · 2 개념 · 3 계산 · 4 수능 3점 · 5 수능 4점). 힌트 없이 한 번에 맞힌 비율을 최근 것에 무게를 두어 적는다.
     세 번 넘게 풀었고 그 비율이 0.7 이상이면 그 단계에 '도달'. 도달한 단계 바로 위가 지금 딱 맞는 단계다. */
  var ZN = ['암산', '개념', '계산', '수능 3점', '수능 4점'];
  function zrec(u, st, clean) { if (!MG.unit(u) || !(st >= 1 && st <= 5)) return; var a = S.zp[u] || (S.zp[u] = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0]), i = (st - 1) * 2, v = clean === true ? 1 : +clean || 0, k, j; a[i] = Math.round((a[i + 1] ? a[i] + .35 * (v - a[i]) : v) * 1000) / 1000; a[i + 1]++;
    if (v === 1) for (k = st + 1; k <= 5; k++) if (zhas(u, k)) { j = (k - 1) * 2; if (zstuck(a, k)) { a[j] = 0; a[j + 1] = 0; } break; }   // 아래 단계에서 다지다가 깨끗이 맞히면 막혔던 윗단계를 새로 잰다
  }
  /* 막힌 단계: 두 번 넘게 풀었는데 힌트 없이 한 번에 맞힌 비율이 0.3 에 못 미친다. 맞춤 연습은 이때 한 단계 아래를 낸다. */
  function zstuck(a, st) { return !!a && a[(st - 1) * 2 + 1] >= 2 && a[(st - 1) * 2] < .3; }
  function zdone(u, st) { var a = S.zp[u], n = a ? a[(st - 1) * 2 + 1] : 0, r = a ? a[(st - 1) * 2] : 0; return n >= 3 && r >= .7 || n === 2 && r >= .999; }   // 처음 두 번을 내리 깨끗이 맞히면 바로 넘어간다
  /* 기출이 실린 단계만 있다고 본다(3점이 없는 단원, 4점이 없는 단원이 있다). */
  function zhas(u, st) { return st <= 3 || !!((KUN[u] || 0) & (st === 4 ? 1 : 2)); }
  function ztop(u) { return zhas(u, 5) ? 5 : zhas(u, 4) ? 4 : 3; }
  function znext(u) { for (var k = zlevel(u) + 1; k <= 5; k++) if (zhas(u, k)) return k; return ztop(u); }
  /* 도달한 가장 높은 단계. 위 단계에 도달했으면 아래 단계는 된 것으로 본다(잘하는 학생이 쉬운 단계를 다시 채울 필요가 없다). */
  function zlevel(u) { for (var k = ztop(u); k >= 1; k--) if (zdone(u, k)) return k; return 0; }
  /* 맞춤 연습이 권하는 단계. 「혼자서」를 고른 과목은 암산 단계를 건너뛰고 개념 단계부터 낸다(개념 단계에서 거듭 막히면 암산부터). */
  function zstart(u) { var st = znext(u), a = S.zp[u]; if (st === 1 && lvAt(u) === 3 && !(a && a[3] >= 3 && a[2] < .4)) st = 2; while (st > 1 && zstuck(a, st)) { st--; while (st > 1 && !zhas(u, st)) st--; } return st; }
  function zunits(scope) { return MG.UNITS.filter(function (u) { return scope === '전체' || u.s === scope || u.id === scope; }); }
  function zfit(scope) { var us = zunits(scope).filter(function (u) { return S.zp[u.id]; }), m = 9; if (!us.length) return 1; us.forEach(function (u) { m = Math.min(m, znext(u.id)); }); return m; }
  function master(u, ok) { var m = S.mastery[u] || (S.mastery[u] = { ok: 0, tot: 0 }); m.tot++; if (ok) m.ok++; }
  function addWrong(q, src) {      // src 'b' = 전투에서 틀린 문제(오답노트에서 따로 본다)
    var had = S.wrong.filter(function (w) { return w.q === q.q && JSON.stringify(w.g || 0) === JSON.stringify(q.g || 0); })[0];      // 물음이 같아도 표·그래프가 다르면 다른 문제다
    if (had) { if (src) { had.src = src; had.fixed = false; } return; }
    S.wrong.unshift({ q: q.q, a: q.a, sol: q.sol, hint: q.hint, u: q.u, t: q.t, gid: q.gid, g: q.g, when: today(), fixed: false, src: src || '' });
    if (S.wrong.length > 80) S.wrong.pop();
  }

  // ════════ 이야기 ════════
  var SV = null, EP = 0;
  var KEYW = [['방송실', 'broadcast'], ['도서관', 'library'], ['서가', 'library'], ['운동장', 'field'], ['트랙', 'field'], ['체육관', 'gym'], ['코트', 'gym'], ['옥상', 'roof'], ['미술실', 'art'], ['교실', 'class'], ['2학년 3반', 'class'], ['복도', 'hall'], ['동아리', 'club'], ['학생회', 'club'], ['체스', 'club'], ['매점', 'yard'], ['밤', 'night'], ['교문', 'gate'], ['과학실', 'hall']];
  function story(lines, done, o) {
    o = o || {};
    show('story');
    if (SV) clearInterval(SV.typing);   // 앞 장면이 글자를 찍던 중이었다면 그 타이머를 먼저 끈다
    SV = { q: lines.slice(), i: -1, done: done, typing: null, full: '', fast: false, auto: false, replay: !!o.replay, old: o.seen === undefined ? !!o.replay : !!o.seen, nu: false, lock: false, flow: !!o.flow, side: !!o.side, last: null, bg: o.bg || 'class', abort: o.abort || null, wov: o.wov || null, who: o.who || null, kp: o.kp !== false, rc: o.rc || '', hr: 0, rd: 0, t0: 0, pk: null }; $('#story').classList.toggle('kp', SV.kp); $('#story').classList.toggle('flow', flowOn()); $('#story').classList.toggle('rerun', SV.replay);   // side: 이야기 밖의 장면(말 걸기). 여기서 고른 대답은 이야기 몫으로 세지 않는다
    /* 장면 중간 저장: 도중에 페이지를 떠났다가 돌아오면 보던 줄부터 이어진다. */
    SV.key = (o.replay || o.keep === false || !S) ? null : [S.ch, S.node, lines.length, String((lines[0] && lines[0].t) || '').slice(0, 14)].join('|');
    if (SV.key && S.rs && S.rs.key === SV.key && S.rs.q && S.rs.i > 0) {      // 그사이에 대사가 바뀐 장면이면(지금 글에만 있는 줄이 있다) 보던 자리를 버리고 처음부터 본다
      var had = {}; S.rs.q.forEach(function (l) { if (l && l.t) had[l.t] = 1; });
      if (lines.some(function (l) { return l.t && !had[l.t]; })) delete S.rs;
    }
    if (SV.key && S.rs && S.rs.key === SV.key && S.rs.q && S.rs.i > 0 && S.rs.i < S.rs.q.length) { SV.q = S.rs.q.slice(); SV.i = S.rs.i - 1; if (S.rs.bg) SV.bg = S.rs.bg; toast('보던 곳부터 이어서 봅니다'); }
    SV.mus = o.music || 'story'; SV.mi = -1; syncMusic();
    showPic(); SV.pl = {}; SV.pv = {}; SV.pseen = {}; SV.pi = -1; SV.pn = 1; SV.at = o.at && o.at.length === 2 ? [o.at[0], o.at[1]] : null; if (o.pets) Object.keys(o.pets).forEach(function (k) { var pid = whoId(k); if (pid) SV.pl[pid] = o.pets[k]; }); petHide(true); PT.id = null;
    $('#schip').textContent = o.chip || ''; $('#schip').style.display = o.chip ? '' : 'none';
    setBg(SV.bg); $('#who').className = 'who off'; $('#sauto').textContent = '자동'; $('#stext').textContent = ''; $('#sname').textContent = ''; nextBtn(); $('#story').classList.toggle('nosk', isNew(SV.q[Math.max(0, SV.i + 1)]));
    var me = SV, ids = Object.keys(speakers(SV.q)), started = false;
    var go = function () { if (started || SV !== me) return; started = true; next(); };
    Promise.all(ids.map(preChar)).then(go); setTimeout(go, 1500);
  }
  /* 장면 음악: 줄에 m 표시가 있으면 그 줄부터 그 곡. 건너뛰거나 이어 볼 때도 지나온 표시를 따라잡는다. */
  function syncMusic() { if (!SV) return; for (var k = SV.mi + 1; k <= SV.i && k < SV.q.length; k++) if (SV.q[k] && SV.q[k].m) SV.mus = SV.q[k].m; if (SV.i > SV.mi) SV.mi = SV.i; tune(SV.mus, SV.who); }
  /* 배경음악은 사람마다 정해져 있다(js/bg.js 의 SONG): 같은 사람의 같은 상황에서는 늘 같은 곡이 나온다.
     who 를 주지 않으면 지금 이야기의 주인의 곡이다(1~14장은 그 장의 사람, 15장은 라이벌, 그 밖에는 주인공). 'me' 는 주인공, 'rv' 는 라이벌. */
  function tuneWho(who) { if (!S) return null; if (who === 'me') return S.av || null; if (who === 'rv') return S.av ? rival() : null; if (who) return who; return S.ch >= 1 && S.ch <= 14 ? chapterChar(S.ch).id : S.ch === 15 && S.av ? rival() : S.av || null; }
  function tune(name, who) { SND.bgm(name, name ? tuneWho(who) : null); }
  function mus(lines, name) { lines = (lines || []).slice(); if (lines.length) { var f = {}; for (var k in lines[0]) f[k] = lines[0][k]; f.m = name; lines[0] = f; } return lines; }
  function setBg(n) { SV.bg = n; $('#sbg').style.backgroundImage = 'url(' + BGs.draw(n) + ')'; setBackdrop(n); }
  function bgOf(l, t) { if (l.bg) return l.bg; if (l.w === 'nar') { for (var k = 0; k < KEYW.length; k++) if (t.indexOf(KEYW[k][0]) >= 0 && t.indexOf(KEYW[k][0]) < 14) return KEYW[k][1]; } return null; }
  function whoId(w) { return w === 'me' || w === 'fu' ? S.av : w === 'rv' ? rival() : (charById(w) ? w : null); }
  /* 글자가 찍힐 때 나는 소리(글이 한 자씩 나오는 동안 이어 친다).
     인물의 말은 부드러운 채로 나무 건반을 치는 듯한 둥근 소리다(vo0…vo11. 처음의 마른 '톡'은 딱딱하고 기계 같다고 해서 바꿨다).
     음은 도·레·미·솔·라 다섯 가지뿐이다. 대화 장면에 깔리는 곡들에 모두 들어 있는 음이라 어느 곡 위에서도 어긋나지 않는다.
     열두 판 가운데 남자는 아래 여섯(미4~미5), 여자는 위 여섯(솔5~솔6)만 쓴다. 남자의 제 음은 솔4~레5, 여자의 제 음은 라5~미6 이다.
     VOICE: 인물 → [제 음(판 번호), 가락이 오르내리는 정도(작으면 담담하고 크면 들뜬 말씨),
                    낱말의 첫 소리가 튀는 정도(0 이면 또박또박 고르게, 1 이면 첫 소리만 세고 금방 여려진다), 크기]
     해설은 같은 결의 짧고 여린 소리(vn), 상태창은 맑은 소리, 노트의 손글씨는 연필 소리다. gap 은 소리 사이의 가장 짧은 간격(ms).
     말과 해설은 글자마다 한 번씩 쳐서 낱말마다 '또르륵' 하고 굴러가게 한다(빠른 글 속도에서는 세 글자에 한 번). */
  var VOICE = {
    // 남자 · 저음(솔, 라)
    c13: [1, .04, .15, .66],     // 권태오: 가장 낮고, 오르내림 없이 또박또박
    c03: [1, .07, .80, .64],     // 한도윤: 낮고 짧게 끊는 무뚝뚝한 말
    c11: [2, .07, .50, .56],     // 은하준: 낮고 조용하게
    c07: [2, .09, .65, .60],     // 임현우: 건조하고 까칠하게
    // 남자 · 중저음(도, 레)
    c15: [3, .08, .50, .55],     // 유건: 속삭이듯 작게
    c01: [3, .11, .40, .66],     // 강이준: 힘 있고 분명하게
    c09: [4, .15, .60, .70],     // 서준혁: 크고 들뜬 말씨
    c05: [4, .09, .45, .58],     // 백지호: 남자 가운데 가장 부드럽게
    // 여자 · 중고음(라, 도)
    c08: [7, .04, .20, .64],     // 차서윤: 여자 가운데 가장 낮고 담담하게
    c10: [7, .08, .45, .60],     // 민시우: 차분하고 나긋하게
    c14: [8, .07, .40, .58],     // 고은채: 느긋하고 순하게
    c16: [8, .11, .50, .68],     // 문지안: 또렷하고 당차게
    // 여자 · 고음(레, 미)
    c02: [9, .14, .60, .66],     // 윤이서: 재잘재잘
    c04: [9, .16, .70, .68],     // 주하린: 높고 자유롭게 오르내림
    c12: [10, .14, .75, .68],    // 오다인: 높고 통통 튀게
    c06: [10, .16, .55, .74]     // 강나래: 가장 높고 크게
  };
  var VOICE0 = [6, .08, .5, .62], VOHZ = [329.63, 392, 440, 523.25, 587.33, 659.26, 783.99, 880, 1046.5, 1174.66, 1318.51, 1567.98];
  /* 말의 빠르기가 남다른 사람: [글자 사이를 늘리는 배수, 말 가운데 쉼(…)에서 멈추는가]. 고은채는 느긋하게 찍히고 쉼에서 한 박자 멈춘다. 윤이서는 쉴 틈 없이 찍힌다.
     주인공의 속말(w:'me')과 해설에는 쓰지 않는다. 배수가 1 이면 다른 사람과 똑같다. */
  var PACE = { c14: [1.25, 1], c02: [.8, 0] };
  var TKSKIP = ' \u00a0\n.,!?…·:;\'"‘’“”()「」『』~-–—', TKSEED = 7, TKEND = { '?': 5, '!': 4, '…': 3, '.': 2, ',': 1 };   // 씨앗의 이름을 말 걸기의 TKS(장 진행 표시)와 겹치지 않게 둔다: 겹치면 글자 소리가 한 번 난 뒤로 말 걸기가 같은 말만 되풀이한다
  function tkRand() { TKSEED = (TKSEED * 1103515245 + 12345) & 0x7fffffff; return ((TKSEED >> 8) % 1000) / 1000; }
  /* 한 줄의 가락을 짠다: 글자마다 [판 번호, 세기, 낱말 번호]. 띄어쓰기·문장부호 사이의 글자들을 낱말 하나로 보고 낱말마다 음 하나를 준다.
     마침표 앞의 낱말은 한 음 내리고, 물음표 앞은 올리고(들뜬 사람은 두 음), 느낌표 앞은 한 음 올리며 그 마디를 세게, 말줄임표 앞은 내리며 여리게 친다.
     그 밖의 낱말은 제 음에 머물다가 가끔 옆 음으로 간다(들뜬 사람일수록 자주). 같은 글이면 늘 같은 가락이 나온다. vc 가 없으면(해설) 한 음으로만 친다. */
  function tickTune(t, vc) {
    var n = t.length, out = [], ws = [], i = 0, j, k, c, e, a, h = vc ? vc[0] : -1, live = vc ? vc[1] : 0, lo = h < 6 ? 0 : 6, sd = 7;
    for (k = 0; k < n; k++) sd = (sd * 31 + t.charCodeAt(k)) & 0x7fffffff;
    sd = (sd + h * 977 + Math.round(live * 1000) * 131) & 0x7fffffff;      // 같은 글이라도 사람마다 가락이 다르게
    function rnd() { sd = (sd * 1103515245 + 12345) & 0x7fffffff; return ((sd >> 8) % 1000) / 1000; }
    while (i < n) {
      if (TKSKIP.indexOf(t.charAt(i)) >= 0) { i++; continue; }
      a = i; while (i < n && TKSKIP.indexOf(t.charAt(i)) < 0) i++;
      e = '';
      for (j = i; j < n && TKSKIP.indexOf(c = t.charAt(j)) >= 0; j++) { if (c === '.' && (t.charAt(j + 1) === '.' || t.charAt(j - 1) === '.')) c = '…'; if ((TKEND[c] || 0) > (TKEND[e] || 0)) e = c; }
      if (j >= n && !e) e = '.';
      ws.push({ a: a, b: i, e: e });
    }
    var head = true;
    for (k = 0; k < ws.length; k++) {
      var w = ws[k], d = 0, g = 1, r = rnd(), ce = '';
      for (j = k; j < ws.length; j++) if (ws[j].e) { ce = ws[j].e; break; }       // 이 낱말이 든 마디가 어떤 부호로 끝나는가
      if (vc) {
        if (w.e === '?') d = live >= .1 ? 2 : 1;
        else if (w.e === '!') d = 1;
        else if (w.e === '.' || w.e === '…') d = -1;
        else if (w.e === ',' || head) d = r < live * 2 ? 1 : 0;
        else d = r < live ? 1 : r < live * 2 ? -1 : 0;
        if (ce === '!') g = 1.12; else if (ce === '…') g = w.e ? .72 : .86;
      }
      head = !!w.e;
      var bar = vc ? Math.max(lo, Math.min(lo + 4, h + d)) : -1;
      if (vc && w.e === '?' && bar <= h) bar = h + 1;                              // 맨 위 판(미5, 솔6)은 제 음이 가장 높은 사람이 물을 때만 쓴다
      for (j = w.a; j < w.b; j++) out[j] = [bar, g, k];
    }
    return out;
  }
  function tickOf(w, id, t) {
    if (!S.opt.sfx || S.opt.tick === false) return null;
    if (w === 'note' || w === 'note2') return { n: 'tpen', r: 1, v: .9, gap: 70 };
    if (w === 'sys') return { n: 'tsys', r: 1, v: .7, gap: 44 };
    var vc = id ? VOICE[id] || VOICE0 : null;
    var f = vc ? 1 - .5 * vc[2] : .82;
    return { n: vc ? 'vo' + vc[0] : 'vn', tune: tickTune(t, vc), f: f, v: (vc ? vc[3] : .4) / Math.sqrt((1 + f * f + f * f * f * f) / 3), gap: 22, k: 0, lw: -1 };      // 첫 소리가 많이 튀는 사람도 전체 크기는 같게
  }
  /* i 번째 글자의 소리를 낸다. 가락이 있는 줄은 그 글자의 음을 치되, 낱말의 첫 소리는 세게 그 뒤는 점점 여리게 친다(낱말마다 굴러가다 잦아들게).
     소리 묶음을 아직 못 받았으면 치지 않는다(밀렸다가 한꺼번에 나지 않게). 새 소리만 못 받았으면 예전 톡을 그 높이로 친다. */
  function tickHit(tk, i) {
    if (!tk.tune) { if (SND.has(tk.n)) SND.sfx(tk.n, tk.r * (.95 + .1 * tkRand()), tk.v * (.85 + .3 * tkRand())); return; }
    var q = tk.tune[i]; if (!q) return;
    tk.k = q[2] === tk.lw ? tk.k + 1 : 0; tk.lw = q[2];
    var v = tk.v * q[1] * Math.max(.4, Math.pow(tk.f, tk.k)) * (.92 + .16 * tkRand()), nm = q[0] < 0 ? 'vn' : 'vo' + q[0];
    if (SND.has(nm)) SND.sfx(nm, .996 + .008 * tkRand(), v);
    else if (SND.has('tick')) SND.sfx('tick', (q[0] < 0 ? 784 : VOHZ[q[0]]) / 820, v);
  }
  /* 설정에서 글자 소리를 켰을 때 들려주는 맛보기: 주인공의 말소리로 짧은 한마디 */
  function tickDemo() { var t = '하나 둘 셋, 이렇게 들려.', tk = tickOf('me', S.av, t), n = 0, tm; if (!tk) return; tm = setInterval(function () { if (TKSKIP.indexOf(t.charAt(n)) < 0) tickHit(tk, n); if (++n >= t.length) clearInterval(tm); }, 22); }
  /* 줄에 붙은 그림(pic): 대화창 바로 위에 뜬다. 창의 높이는 글에 따라 달라지므로, 다 찍힌 글의 높이를 미리 재서 그 위에 놓는다 */
  function guide() {
    return GD || (GDF ? (GD = GDF({ stand: stand, monSrc: monSrc, face: function (id) { return face(id, 'n'); }, av: function () { return S && S.av || 'c16'; }, stage: function () { return $('#stage'); }, sfx: function (n) { SND.sfx(n); }, hold: function (v) { HELP = v || !!document.querySelector('#stage .modal'); },
      pen: function () { var k = optOf().pen; return k === 'w' || k === 'b' ? k : window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches ? 'w' : 'b'; },
      gist: function () { return esc(EX.start.gist); }, list: function () { return D.chars.map(function (c) { return [EX.notes[c.id].date.replace(/^\d+년 /, ''), c.name]; }); } })) : null);
  }
  /* 처음 만난 것의 쓰는 법을 한 번만 띄운다. 다른 창이 떠 있거나 이미 본 것이면 띄우지 않고 false */
  function tell(k, root, done) {
    if (!S || !S.av || (S.gd & GDB[k]) || !root || !root.isConnected || (DEV && window.__noguide) || document.querySelector('#stage .modal') || !guide()) return false;
    S.gd |= GDB[k]; save(); GD.coach(k, root, done); return true;
  }
  function tellSoon(k, root, ms) { if (S && !(S.gd & GDB[k])) setTimeout(function () { if (root && root.isConnected && root.offsetParent) tell(k, root); }, ms); }
  /* 게임 설명: 처음 화면 · 설정에서 언제든 연다 */
  function helpPage() {
    if (!guide()) return; HELP = true; SND.unlock(); SND.sfx('tap'); var on = document.querySelector('.scr.on'), id = on ? on.id : '', film = !!(S && S.av) && (id === 'hub' || id === 'page');
    modal(GD.help({ film: film, again: !!(S && S.av) }), function (m) {
      m.classList.add('tall', 'hlp'); GD.helpWire(m); var shut = function () { if (!m.isConnected) return; m.remove(); if (!document.querySelector('#stage .modal')) HELP = false; };
      $('[data-esc]', m).onclick = function () { SND.sfx('tap'); shut(); };
      if ($('[data-h="film"]', m)) $('[data-h="film"]', m).onclick = function () { shut(); story([{ w: '', t: '', game: 'play', k: 'open', m: 'sad' }], hub, { chip: '여는 이야기', bg: 'night', music: 'sad', who: 'title', replay: true, keep: false }); };
      if ($('[data-h="again"]', m)) $('[data-h="again"]', m).onclick = function () { S.gd = 0; save(); SND.sfx('ok'); toast('처음 만나는 화면마다 쓰는 법을 다시 알려 드립니다'); };
    });
  }
  /* 「」 로 묶은 이름은 글 속에서 눈에 띄게 한다. 아직 다 안 찍힌 글에서도 같은 색이게 닫는 표시가 없어도 끝까지 칠한다 */
  function mark(h) { return h.replace(/「[^」]*」?/g, '<em class="hk">$&</em>'); }
  /* ── 줄거리 ── js/recap.js: 대화를 빨리 넘긴 사람도 흐름을 놓치지 않게, 장면마다 한두 문장으로 줄여 둔 것. [ ] 로 묶은 말이 강조된다 */
  var RC = window.RECAP || {};
  function rcOf(key) { var a = String(key || '').split('|'), R = RC[a[0]]; return R && R[a[1]] || ''; }
  function rcHtml(t) { return glue(esc(fill(t)).replace(/\[([^\]]+)\]/g, '<em>$1</em>').replace(/「[^」]*」/g, '<em>$&</em>')); }
  function rcWho(ch) { return ch <= 14 ? chapterChar(ch).id : ch === 15 ? 'rival' : ch === 16 ? 'me' : 'end'; }
  /* 이 장의 할 일. 첫 만남을 보기 전이면 누구를 만나러 가는지만, 본 뒤에는 첫 만남 끝에 상태창이 알린 목표를 그대로 */
  function rcGoal(ch, met) {
    var R = RC[rcWho(ch)] || {}, c = ch <= 14 ? chapterChar(ch) : null, l; if (ch > 16) return '';
    if (!met) return R.g0 || (c ? '노트의 다음 장은 [' + c.name + ']. 만나서 뭘 덮어 뒀는지 알아본다.' : '');
    l = c && c.intro.filter(function (x) { return /^목표 · /.test(x.t || ''); })[0]; return R.g || (l ? l.t.replace(/^목표 · /, '') : '');
  }
  /* 지금 자리 바로 앞까지의 이야기(t)와 지금 할 일(g) */
  function rcNow() {
    var R = RC[rcWho(S.ch)] || {}, g = rcGoal(S.ch, S.node > 0), k, P;
    for (k = S.node - 1; k >= 0; k--) if (R[k]) return { t: R[k], g: g };
    P = S.ch > 1 ? RC[rcWho(S.ch - 1)] || {} : RC.pro || {}; return { t: P.end || (P[10] || P[4] || P[2] || '') + (P.x ? ' ' + P.x : ''), g: g };
  }
  /* 학교 화면의 줄거리 칸: 지난 이야기 · 이번에 할 일 · 노트에서 바뀐 줄. 누르면 처음부터의 줄거리가 뜬다 */
  function rcCard() {
    var n = rcNow(), d = Math.min(14, Math.max(0, (S.ch || 1) - 1)), i, h = ''; if (!n.t && !n.g) return '';
    for (i = 0; i < 14; i++) h += '<i' + (i < d ? ' class="d"' : i === d && S.ch <= 14 ? ' class="c"' : '') + '></i>';
    return '<button class="rcs" id="hrcp">' + (n.t ? '<p><b>지난 이야기</b>' + rcHtml(n.t) + '</p>' : '') + (n.g ? '<p><b class="g">할 일</b>' + rcHtml(n.g) + '</p>' : '') + '<span class="rcd"><u>노트에서 바뀐 줄 <s>' + d + '</s> / 14</u><span>' + h + '</span></span></button>';
  }
  /* 처음부터 지금까지: 장마다 한 묶음 */
  function rcAll() {
    var h = '', one = function (n, L) { if (L.length) h += '<h3>' + esc(n) + '</h3>' + L.map(function (t) { return '<p>' + rcHtml(t) + '</p>'; }).join(''); }, c, R, L, k;
    if (RC.pro) one('프롤로그', RC.pro.all || [RC.pro.end]);
    for (c = 1; c <= Math.min(S.ch, 16); c++) { R = RC[rcWho(c)] || {}; L = []; for (k = 0; k < 11; k++) if (R[k] && (c < S.ch || k < S.node)) L.push(R[k]); if (R.x && c < S.ch) L.push(R.x); one(c <= 14 ? '챕터 ' + c + ' · ' + chapterChar(c).name : c === 15 ? '마지막 챕터 · ' + nameOf(rival()) : '최종장', L); }
    return h;
  }
  function rcPage() {
    SND.sfx('tap'); HELP = true;
    modal('<h2>지난 이야기</h2><div class="hlps rcas">' + rcAll() + '</div><button class="btn y" data-esc="1" style="width:100%;margin-top:12px">닫기</button>', function (m) { m.classList.add('tall', 'hlp'); var b = $('.rcas', m); if (b.scrollHeight > b.clientHeight * 1.7) b.scrollTop = b.scrollHeight; $('[data-esc]', m).onclick = function () { SND.sfx('tap'); m.remove(); HELP = false; }; });
  }
  /* 장면을 건너뛰었거나 글을 거의 안 읽고 넘겼을 때만, 끝에서 한 번 짚어 준다 */
  function recapCard(key, d) {
    var t = rcOf(key), g = /\|0$/.test(key) ? rcGoal(S.ch, true) : ''; if (!t) return false; SND.sfx('hint');
    modal('<div class="mgt">방금 이야기</div><p class="rcp1">' + rcHtml(t) + '</p>' + (g ? '<div class="mgt">할 일</div><p class="rcp1">' + rcHtml(g) + '</p>' : '') + '<button class="btn y" data-esc="1" style="width:100%">이어서</button>', function (m) { var t0 = Date.now(); m.classList.add('rcm'); $('[data-esc]', m).onclick = function () { if (Date.now() - t0 < 450) return; SND.sfx('tap'); m.remove(); if (d) d(); }; });   // 대화를 넘기던 손가락이 그대로 닫아 버리지 않게 잠깐 기다린다
    return true;
  }
  /* 지금 줄을 얼마 만에 넘겼는가: 글자 수에 견주어 너무 빠르면(글자마다 0.032초도 안 되면) 안 읽은 글로 센다. 자동으로 넘어가는 동안은 세지 않는다 */
  function paceMark() { var l = SV.q[SV.i], n; if (!l || SV.auto || flowOn() || !SV.t0) return; n = (l.t || '').length; if (n >= 8) { if (Date.now() - SV.t0 < n * 32) SV.hr += n; else SV.rd += n; } SV.t0 = 0; }
  /* 지난 대화: 이 장면에서 지나온 말을 처음부터 다시 본다. 고른 대답도 함께 */
  function logOpen() {
    if (!SV || SV.game || document.querySelector('#stage .modal')) return; SND.unlock(); SND.sfx('tap'); HELP = true;
    var h = SV.q.slice(0, SV.i + 1).map(function (l, i) {
      var t = l.game ? '' : fill(l.t || ''), id = whoId(l.w), n = l.w === 'me' ? '나' : l.w === 'fu' ? '처음의 나' : id ? nameOf(id) : l.w === 'sys' ? '상태창' : l.w === 'note' ? l.tag || 'LIMIT 노트' : '', pk = SV.pk && SV.pk[i];
      if (l.game === 'chat' && EX.truth.chat[l.k]) return EX.truth.chat[l.k].map(function (q) { var a = whoId(q[0]); return '<div class="tlg who1"><b style="color:' + colorOf(a) + '">' + esc(nameOf(a)) + '</b><p>' + glue(esc(fill(q[1]))) + '</p></div>'; }).join('');
      return (t ? '<div class="tlg ' + (id ? 'who1' : l.w === 'note' ? 'nt' : l.w === 'sys' ? 'sy' : 'na') + '">' + (n ? '<b' + (id && l.w !== 'me' ? ' style="color:' + colorOf(id) + '"' : '') + '>' + esc(n) + '</b>' : '') + '<p>' + mark(glue(esc(t))) + '</p></div>' : '') + (pk ? '<div class="tlg pk"><b>고른 말</b><p>' + esc(pk) + '</p></div>' : '');
    }).join(''), r = SV.side || SV.replay || !S || S.pro ? '' : rcNow().t;
    modal('<h2>지난 대화</h2><div class="hlps tlgs">' + (r ? '<div class="tlg rc"><b>앞 이야기</b><p>' + rcHtml(r) + '</p></div>' : '') + h + '</div><button class="btn y" data-esc="1" style="width:100%;margin-top:12px">닫기</button>', function (m) {
      m.classList.add('tall', 'hlp'); var b = $('.tlgs', m); b.scrollTop = b.scrollHeight;
      $('[data-esc]', m).onclick = function (e) { e.stopPropagation(); SND.sfx('tap'); m.remove(); HELP = false; };
    });
  }
  function showPic(k) {
    var el = $('#spic'); if (!el) return; if (!k || !guide()) { if (el.classList.contains('on')) el.classList.remove('on'); return; }
    var t0 = $('#stext').innerHTML; $('#stext').innerHTML = SV.full; var h = $('#sbox').offsetHeight; $('#stext').innerHTML = t0;
    GD.pic(k, el); el.style.bottom = 'calc(' + (h + 36) + 'px + var(--safe-b))'; el.classList.add('on');
  }
  function setWho(id, e, uni) { var who = $('#who'), src = uni ? 'img/bs/' + id + '_0.webp' : bust(id), z = (window.BS || {})[id + '_' + (uni ? 0 : wearOf(id))] || [344, 500]; if (who.dataset.src !== src) { who.dataset.src = src; who.style.backgroundImage = 'url(' + src + ')'; who.style.aspectRatio = z[0] + '/' + z[1]; } who.style.backgroundPosition = bpos(e); }
  /* ── 처음 보는 말 ──
     "처음 보는 대화는 클릭해도 한꺼번에 다 안나오게 해." "그러니까 처음보는 대화는 휙 넘기지 말고 읽어볼 수 있게 해."(2026-12-28)
     처음 보는 말은 찍히는 동안 눌러도 그대로 찍히고, 다 나오면 「넘기기」가 켜진다. 건너뛰기 단추도 처음 보는 말에서는 안 보인다.
     한 번 읽은 말은 누르면 한꺼번에 뜨고 건너뛸 수 있다. 읽은 말은 이 기기에 계정마다 적어 두고(글이 아니라 짧은 지문만), 새로 시작하면 지운다. */
  var RD = { k: null, s: {}, tm: 0 };
  function rdOf(l) { var t = (l.w || '') + '|' + (l.t || ''), h = 2166136261, i; for (i = 0; i < t.length; i++) h = Math.imul(h ^ t.charCodeAt(i), 16777619); return (h >>> 0).toString(36); }
  function rdSet() {
    var k = skey() + ':rd'; if (RD.k === k) return RD.s; if (RD.k) rdPut(); RD.k = k; RD.s = {};
    try { (localStorage.getItem(k) || '').split(' ').forEach(function (h) { if (/^[0-9a-z]{1,7}$/.test(h)) RD.s[h] = 1; }); } catch (e) { }
    return RD.s;
  }
  function rdPut() { if (RD.tm) { clearTimeout(RD.tm); RD.tm = 0; try { localStorage.setItem(RD.k, Object.keys(RD.s).join(' ')); } catch (e) { } } }
  function rdAdd(l) { var s = rdSet(), h = rdOf(l); if (s[h]) return; s[h] = 1; if (!RD.tm) RD.tm = setTimeout(rdPut, 2500); }
  function rdClear() { rdSet(); RD.s = {}; clearTimeout(RD.tm); RD.tm = 1; rdPut(); }
  window.addEventListener('pagehide', rdPut); document.addEventListener('visibilitychange', function () { if (document.hidden) rdPut(); });
  function slowRead() { return !(SV && SV.old) && !(DEV && window.__quick); }
  function isNew(l) { return !!(l && l.t && !l.game && slowRead() && !rdSet()[rdOf(l)]); }
  /* 「넘기기」: 다 나온 말은 이 단추로만 넘어간다. "다 출력되고 나서 넘기는건 넘기기 버튼을 눌러야 넘길 수 있도록 해."(2026-12-29)
     찍히는 동안에는 흐리고(wait) 다 나오면 바로 켜진다. 고를 말이 있는 줄과 놀이에는 없다(off).
     다른 곳을 누르면 넘어가지 않고 단추가 한 번 튀어서 누를 자리를 알려 준다. */
  function nextBtn() { var l = SV && SV.q[SV.i]; $('#snext').className = !l || SV.game || (l.opts && l.opts.length) ? 'off' : SV.typing || SV.lock ? 'wait' : ''; }
  function nudge(b) { if (!b) { b = $('#snext'); if (b.className) return; } b.classList.add('nud'); setTimeout(function () { b.classList.remove('nud'); }, 460); }
  /* 엔딩과 진엔딩의 대화(story 의 flow): 글자가 조금 더 천천히 찍히고, 처음 볼 때는 「건너뛰기」가 없다. 넘기는 것은 다른 대화와 같다.
     "그냥 맨마지막에도 넘기기 버튼을 만들자. 자동으로 넘어가는 것 보다."(2026-12-29) 저절로 흐르는 것은 여는 이야기(walk.js 의 o.auto)뿐이다 */
  function flowOn() { return !!(SV && SV.flow) && !(DEV && window.__quick); }
  /* 글자 하나가 찍히는 시간(ms). "대사 출력속도를 조금 늦춰."(2026-12-29): 22 에서 33 으로(60Hz 화면에서 두 번 그릴 때마다 한 글자). 설정의 느리게 50 · 빠르게 16. 엔딩은 조금 더 천천히 */
  function typeMs() { return Math.max(1, Math.round((S.opt.speed === 2 ? 16 : S.opt.speed === 0 ? 50 : 33) * (flowOn() ? 1.2 : 1) * (DEV && window.__rdk || 1))); }
  /* 처음 보는 말을 붙들고 있는 시계. 찍히는 동안에는 눌러도 한꺼번에 나오지 않고, 다 나오면 「넘기기」(고를 말이 있으면 그 말)가 바로 켜진다.
     "넘기기 버튼은 말끝나면 바로 활성화되게 하고"(2026-12-29). all: 한꺼번에 뜨는 글이 찍혔다면 걸렸을 시간(찍히는 글은 0).
     창이나 안내가 떠 있는 동안에는 멈춘다. 자동으로 넘길 때는 1초에 10글자를 읽는 빠르기로 기다린다 */
  function readHold(l, t, all) {
    var me = SV, i = SV.i, e = 0, end = 0, last = Date.now(), op = !!(l.opts && l.opts.length), calm = (800 + t.length * 100) * (S.opt.speed === 0 ? 1.25 : S.opt.speed === 2 ? .85 : 1);
    SV.lock = true; $('#sbox').classList.add('nogo');
    var iv = setInterval(function () {
      if (SV !== me || SV.i !== i) { clearInterval(iv); return; }
      var now = Date.now(), dt = Math.min(250, now - last); last = now; if (HELP || document.hidden || (SV.typing && SV.rub) || document.querySelector('#stage .modal')) return;   // rub: 먼저 적힌 말이 지워지는 동안은 읽을 시간에 넣지 않는다
      e += dt; if (SV.typing) { end = e; return; }
      if (SV.lock) { if (e < all && SV.tap !== i) return; SV.lock = false; rdAdd(l); if (op) { clearInterval(iv); SV.showOpts(); return; } $('#sbox').classList.remove('nogo'); nextBtn(); }
      if (!SV.auto) { clearInterval(iv); return; }
      if (e >= Math.max(calm, end + 900)) { clearInterval(iv); next(); }
    }, 40);
  }
  /* 건너뛰기: 한 줄씩 넘기지 않고 다음 선택지(또는 놀이, 없으면 장면 끝)로 바로 간다. 처음 보는 말이 나오면 거기서 선다. */
  function skipAhead() {
    if (!SV || SV.game || SV.lock) return;
    if (SV.wait) { if (SV.showOpts) SV.showOpts(); return; }
    clearInterval(SV.typing); SV.typing = null;
    var j = SV.i + 1, bg = null, st = null, off = false;
    while (j < SV.q.length && !(SV.q[j].opts && SV.q[j].opts.length) && !SV.q[j].game && !isNew(SV.q[j])) {
      var l = SV.q[j], b = bgOf(l, fill(l.t || '')), id = whoId(l.w);
      if (b) bg = b;
      SV.hr += (l.t || '').length;
      if (!id && l.pw && whoId(l.pw)) { st = { id: whoId(l.pw), w: l.pw, e: l.pe }; off = false; }
      if (id) { st = { id: id, w: l.w, e: l.e }; off = false; } else if (l.w === 'note' || l.big || l.off || l.ps) off = true;
      j++;
    }
    if (bg && bg !== SV.bg) { SV.pn++; setBg(bg); }
    var who = $('#who');
    if (st) { setWho(st.id, st.e, st.w === 'fu'); who.className = 'who' + (st.w === 'me' ? ' me' : st.w === 'fu' ? ' fu' : '') + (off ? ' off' : ''); who.style.filter = ''; SV.last = st.id; }
    else if (off) who.className = 'who off';
    SV.i = j - 1; SV.fast = !isNew(SV.q[j]); SV.t0 = 0; next();
  }
  function next() {
    if (!SV) return;
    if (SV.typing) { if (SV.lock && SV.rub) return; clearInterval(SV.typing); SV.typing = null; SV.tap = SV.i; $('#stext').innerHTML = SV.full; nextBtn(); return; }   // 한 번 누르면 그 줄이 한꺼번에 다 나온다(처음 보는 줄도). 지워지는 글이 나오는 동안만은 기다린다
    if (SV.lock) return;
    if (SV.wait) { if (SV.showOpts) SV.showOpts(); return; }
    paceMark(); SV.i++;
    if (SV.i >= SV.q.length) { var d = SV.done, rc = SV.hr > SV.rd && SV.hr >= 60 ? SV.rc : ''; if (SV.key && S.rs && S.rs.key === SV.key) delete S.rs; petHide(true); SV = null; save(); rdPut(); if (rc && recapCard(rc, d)) return; if (d) d(); return; }
    var l = SV.q[SV.i]; syncMusic(); petFlags(); SV.nu = isNew(l); $('#story').classList.toggle('nosk', SV.nu);
    if (l.game) { if (SV.key) { S.rs = { key: SV.key, i: SV.i, q: SV.q, bg: SV.bg }; save(); } SV.fast = false; SV.game = true; clearInterval(SV.typing); SV.typing = null; nextBtn(); $('#choices').innerHTML = ''; $('#story').classList.add('gaming'); showPic(); petSet({ w: '' }, '', true); return mini(l, function (lines) { $('#story').classList.remove('gaming'); if (!SV) return; SV.game = false; tune(SV.mus, SV.who); SV.q.splice.apply(SV.q, [SV.i + 1, 0].concat(lines || [])); next(); }); }
    var w = l.w, t = fill(l.t);
    var nb = bgOf(l, t); if (nb) { if (nb !== SV.bg) SV.pn++; setBg(nb); }
    if (SV.key) { S.rs = { key: SV.key, i: SV.i, q: SV.q, bg: SV.bg }; save(); }
    var box = $('#sbox'), nm = $('#sname'), who = $('#who');
    box.className = 'box ' + (['sys', 'note', 'note2', 'nar'].indexOf(w) >= 0 ? w : '') + (l.big ? ' big' : '') + (l.opts && l.opts.length ? ' ask' : '');   // ask: 고를 말이 있는 줄. 「넘기기」가 없으니 그 자리를 비워 두지 않는다
    var id = whoId(w), typed = !(SV.fast || l.big || (l.tell && !(S.gd & GDB[l.tell]) && guide())), tk = typed ? tickOf(w, id, t) : null;
    if (id) {
      nm.textContent = w === 'me' ? '나' : w === 'fu' ? '처음의 나' : nameOf(id); nm.style.background = w === 'me' ? '#fff' : w === 'fu' ? '#dfe9fb' : colorOf(id);
      setWho(id, l.e, w === 'fu');
      who.className = 'who' + (w === 'me' ? ' me' : w === 'fu' ? ' fu' : '') + (SV.last !== id || (SV.lw === 'fu') !== (w === 'fu') ? ' bump' : ''); who.style.filter = '';
      SV.last = id; if (!tk || !(SND.has(tk.n) || SND.has('tick'))) SND.sfx('talk');       // 글자 소리가 나는 줄은 그 소리가 말소리를 대신한다(글자 소리를 아직 못 받았으면 예전처럼 한 번)
    } else {
      nm.textContent = w === 'sys' ? '상태창' : w === 'note' ? l.tag || 'LIMIT 노트' : ''; nm.style.background = w === 'sys' ? '#7fd3f5' : '#f6efdc';
      var pw = l.pw ? whoId(l.pw) : null;                 // pw: 말하지 않는 줄이지만 이 사람을 세워 둔다(그 뒤의 괴물을 보여 주려고)
      if (pw) { setWho(pw, l.pe, l.pw === 'fu'); who.className = 'who' + (l.pw === 'me' ? ' me' : l.pw === 'fu' ? ' fu' : ''); SV.last = pw; }
      if (w === 'note' || l.big || l.off || (l.ps && petLv(whoId(l.ps)))) who.className = 'who off'; else who.style.filter = 'brightness(.45)';   // ps: 괴물만 보여 주는 줄에서는 인물을 내린다 · off: 장소가 바뀌는 해설 줄에서 앞 사람의 그림을 내린다
      if (l.sfx) SND.sfx(l.sfx); else if (w !== SV.lw && (w === 'sys' || w === 'note')) SND.sfx(w);
    }
    SV.lw = w;
    petSet(l, t);
    SV.full = mark(glue(esc(t))); SV.t0 = Date.now(); showPic(l.pic); if (l.tell) tellSoon(l.tell, $('#story'), 350); var lag = Math.min(1400, t.length * 22 + 200);   // lag: 고를 말이 있는 줄(이미 본 것)에서 대답을 띄우기까지의 시간(ms). 찍히는 줄이면 다 찍히는 때
    if (!typed) { $('#stext').innerHTML = SV.full; if (!SV.fast) autoNext(); }
    else {
      var n = 0, el = $('#stext'); el.textContent = '';
      var jump = {}; t.replace(GLUET, function (m, at) { for (var q = at + 1; q < at + m.length; q++) jump[q] = at + m.length; return m; });   // 숫자와 단위는 한 번에 찍는다(찍히다가 다음 줄로 옮겨 가지 않게)
      var sp = typeMs();
      var pc = w !== 'me' && id && PACE[id] ? PACE[id] : null, rest = 0, hold = 0;   // rest: 말 가운데 쉼에서 쉬는 박자 수(보통 빠르기에서 0.25초쯤) · hold: 남은 쉬는 박자
      if (pc) { sp = Math.max(5, Math.round(sp * pc[0])); if (pc[1]) rest = Math.min(6 + Math.round(80 / sp), Math.max(2, Math.round(1500 / (sp * Math.max(1, t.split('…').length - 2))))); }   // 쉼이 많은 줄은 쉼마다 짧게 쉬어, 한 줄에서 쉬는 시간이 모두 1.5초쯤을 넘지 않는다
      lag = Math.min(60, t.length) * sp + Math.min(900, (t.split('…').length - 1) * rest * sp) + 150;
      var every = tk ? Math.max(1, Math.round(tk.gap / sp)) : 0, tn = -99, sv0 = SV;   // every 글자마다 한 번(띄어쓰기·문장부호는 쉰다)
      var dl = l.del ? fill(l.del) : '', dp = 0, dw = 0; SV.rub = !!dl;   // del: 먼저 적혔다가 지워지는 글. 상태창이 하려다 못 한 말이다(까닭은 진엔딩에서 밝혀진다)
      var iv = SV.typing = setInterval(function () {
        if (SV !== sv0) { clearInterval(iv); return; }   // 장면이 바뀌었으면 이 타이머는 스스로 꺼진다(남의 장면의 글을 건드리지 않는다)
        if (HELP) return;   /* 설정·도움말이 떠 있는 동안에는 글도 멈춘다 */
        if (dl) { if (dw > 0) { dw--; return; } dp++; el.textContent = dl.slice(0, dp <= dl.length ? dp : 2 * dl.length - dp); if (tk && dp <= dl.length) tickHit(tk, dp - 1); dw = Math.round((dp === dl.length ? 900 : dp < dl.length ? 240 : 160) / sp); if (dp >= 2 * dl.length) { dl = ''; SV.rub = false; hold = Math.round(700 / sp); } return; }
        if (hold > 0) { hold--; return; }
        n += 1; if (jump[n]) n = jump[n]; el.innerHTML = mark(glue(esc(t.slice(0, n)))) + (SV.kp && n < t.length ? '<i class="wkz">' + glue(esc(t.slice(n))) + '</i>' : '');   // kp: 낱말 가운데서 줄을 바꾸지 않는 장면. 아직 안 찍힌 글도 자리를 차지하게 해서 낱말이 줄을 옮겨 다니지 않게 한다
        if (rest && n > 1 && n < t.length && t.charAt(n - 1) === '…') hold = rest;   // 말 가운데의 쉼: 잠깐 멈췄다가 잇는다(줄 첫머리·끝의 … 에서는 멈추지 않는다)
        if (tk && SV === sv0 && n - tn >= every && TKSKIP.indexOf(t.charAt(n - 1)) < 0) { tn = n; tickHit(tk, n - 1); }
        if (n >= t.length) {
          clearInterval(SV.typing); SV.typing = null; el.innerHTML = SV.full; nextBtn();
          autoNext();
        }
      }, sp);
    }
    var ch = $('#choices'); ch.innerHTML = ''; whoLift(false);
    var quick = SV.fast; SV.fast = false;
    if (l.opts && l.opts.length) {
      var spk = id || (whoId(w) ? w : ''), idx = SV.i, mine = SV;
      SV.wait = true;
      SV.showOpts = function () {
        if (SV !== mine || SV.i !== idx || SV.optsShown === idx) return; SV.optsShown = idx;
        clearInterval(SV.typing); SV.typing = null; $('#stext').innerHTML = SV.full; $('#sbox').classList.add('nogo'); var up = Date.now();
        ch.innerHTML = l.opts.map(function (op, i) { return '<button data-i="' + i + '">' + glue(esc(fill(op.t))) + '</button>'; }).join(''); ch.style.bottom = 'calc(' + Math.max(208, Math.min($('#sbox').offsetHeight + 38, $('#story').clientHeight - 58 - ch.offsetHeight)) + 'px + var(--safe-b))'; whoLift(true);   // 고를 말은 대화창의 이름표 바로 위에. 묻는 말이 길어도 가리지 않는다
        ch.querySelectorAll('button').forEach(function (b) {
          b.onclick = function (e) {
            e.stopPropagation(); if (!SV || SV.i !== idx || !SV.wait || (e.isTrusted && Date.now() - up < 300)) return; SND.sfx('select'); var op = l.opts[+b.dataset.i]; (SV.pk = SV.pk || {})[idx] = fill(op.t); ch.innerHTML = ''; whoLift(false); SV.wait = false;
            if (SV && !SV.replay && spk) { S.like[spk] = (S.like[spk] || 0) + (op.a || 0); addBond(spk, spk === rival() ? (op.a >= 3 ? SB.rv : op.a >= 1 ? SB.rl : 0) : op.a >= 3 ? SB.best : op.a >= 1 ? SB.low : 0, false, !SV.side); }
            if (typeof op.on === 'function') op.on();
            if (SV) { SV.q.splice.apply(SV.q, [SV.i + 1, 0].concat(op.r || [])); next(); }
          };
        });
      };
      if (quick) SV.showOpts(); else if (!SV.nu) setTimeout(SV.showOpts, lag);
    }
    if (SV.nu && !(quick && l.opts && l.opts.length)) readHold(l, t, typed ? 0 : t.length * typeMs());
    nextBtn();
  }
  function autoNext() { if (SV && SV.auto && !SV.nu && !(SV.q[SV.i].opts)) setTimeout(function () { if (HELP) return autoNext(); if (SV && SV.auto && !SV.typing && !$('#choices').innerHTML) next(); }, 1300); }
  var TAPT = 0;   // 두 번 연달아 눌린 것(0.14초 안)은 한 번으로 친다: 글을 다 띄우려던 손이 다음 말까지 넘겨 버리지 않게
  $('#story').addEventListener('click', function (e) { if ((SV && SV.game) || e.target.closest('.skip') || e.target.closest('#choices button')) return; if ($('#choices').innerHTML) return; if (e.isTrusted) { if (Date.now() - TAPT < 140) return; TAPT = Date.now(); } SND.unlock(); if (!SV) return; var nb = e.target.closest('#snext'); if (nb) nb.blur(); if (nb || SV.typing || SV.wait || (DEV && window.__quick)) return next(); nudge(); });   // 찍히는 중이면 한꺼번에 띄우고, 다 나온 말은 「넘기기」로만 넘어간다
  $('#slog').onclick = function (e) { e.stopPropagation(); logOpen(); };
  $('#sfast').onclick = function (e) { e.stopPropagation(); SND.unlock(); skipAhead(); };
  $('#sout').onclick = function (e) { e.stopPropagation(); goBack(); };
  $('#sauto').onclick = function (e) { e.stopPropagation(); if (!SV) return; SV.auto = !SV.auto; this.textContent = SV.auto ? '자동 ●' : '자동'; if (SV.auto && !SV.typing) next(); };
  document.addEventListener('keydown', function (e) { if ($('#story').classList.contains('on') && !HELP && !(SV && SV.game) && (e.key === ' ' || e.key === 'Enter') && !$('#choices').innerHTML) { e.preventDefault(); if (!e.repeat) next(); } });   // PC: Enter · Space 는 「넘기기」와 같다. 누르고 있어도 이어서 넘어가지 않는다

  // ════════ 대화 화면의 괴물 ════════
  /* 덮어 둔 문제는 주인 뒤를 따라다닌다(프롤로그: "발뒤꿈치를 따라 걷고 있다", "어깨 너머로 … 보인다").
     대화 화면에서는 인물 그림 바로 뒤에 붙어서 머리·어깨 너머로 내다본다. 인물이 나오면 한 박자 늦게 따라 들어오고,
     장소가 바뀌면 다시 뒤따라온다. 크기는 이야기 진행을 따른다: 자라는 동안 커지고, 싸움에서 이기면 줄고, 장을 마치면 '다룰 수 있는 크기'.
     자리는 그림마다 js/pets.js 에 있다(tools/petspots.py 가 그림 윤곽을 읽어 만든다).
     줄에 붙이는 표시:  pet {cNN|me|rv: 단계}  그 줄부터 그 장면이 끝날 때까지의 크기(0 안 보임, 음수는 흐릿하게)
                        ps  cNN|me|rv          인물 그림을 내리고 그 괴물만 가운데에 보여 준다 · pf 단계: 그 크기에서 줄어드는 모습 · pg 1: 자라는 모습
                         pw  cNN|me|rv          말하지 않는 줄(지문·상태창)인데도 그 사람을 세워 둔다(pe 표정) */
  var PETK = [0, .122, .153, .184, .245, .306];   // 괴물 한 변 ÷ 인물 그림 높이(단계 1~5). tools/petspots.py 의 KS 와 같아야 한다
  var PETN = [3, 3, 3, 2, 3, 3, 4, 4, 4, 5, 3];    // 그 사람의 장에서 단계(node)마다의 크기: 처음엔 보통, 첫 싸움 뒤 조금 줄고, 다시 자라 마지막 싸움 앞에서 가장 크다. 마지막 싸움 뒤 3, 장을 마치는 줄에서 1
  var PETZ = 1.5;                                  // 괴물만 비출 때는 가까이서 본 것처럼 이만큼 크게
  var PT = { id: null, on: false, solo: false, lv: 0, side: 0, m: 0, tm: [], gen: 0, boss: null, next: 0 };
  function petBase(id) {
    if (!S || !id) return 0;
    var at = SV && SV.at, ch = at ? at[0] : S.ch, node = at ? at[1] : S.node, done = at ? at[0] >= 17 : S.cleared;   // at: 다시 보는 장면은 처음 본 때를 따른다
    if (id === S.av) return done ? 1 : ch >= 16 ? -4 : ch >= 14 ? -3 : ch >= 12 ? -2 : 0;     // 나의 '백지': 라이벌이 알려 준 뒤(11장 뒤 막간)부터 흐릿하게
    if (id === rival()) return done || ch > 15 ? 1 : (ch === 15 && node >= 4) ? 2 : 0;       // 라이벌의 러닝머신: 그 장의 싸움 뒤부터
    var c = charById(id); if (!c || !c.ch) return 0;
    if (done || c.ch < ch) return 1;
    if (c.ch > ch) return 3;
    return PETN[node] || 3;
  }
  function petLv(id) { var v = SV && SV.pl ? SV.pl[id] : undefined; return v === undefined ? petBase(id) : v; }
  /* 지나온 줄의 pet 표시를 따라잡는다(건너뛰거나 보던 곳부터 이어 볼 때도 같은 결과가 되게). */
  function petFlags() {
    if (!SV) return;
    for (var k = SV.pi + 1; k <= SV.i && k < SV.q.length; k++) { var f = SV.q[k] && SV.q[k].pet; if (f && typeof f === 'object') for (var key in f) { var id = whoId(key); if (id && typeof f[key] === 'number') SV.pl[id] = Math.max(-5, Math.min(5, Math.round(f[key]))); } var pv = SV.q[k] && SV.q[k].pv; if (pv && typeof pv === 'object') for (var kv in pv) if (PETVP[kv] && PETVP[kv].length > pv[kv] && pv[kv] >= 0) SV.pv[kv] = pv[kv]; }
    if (SV.i > SV.pi) SV.pi = SV.i;
  }
  function petClear() { PT.tm.forEach(clearTimeout); PT.tm = []; }
  function petLater(fn, ms) { var g = PT.gen; PT.tm.push(setTimeout(function () { if (g === PT.gen && SV) fn(); }, ms)); }
  function petRow(id) { var P = window.PETS || {}, h = id === S.av ? 'h' : ''; return P[id + '_' + wearOf(id) + h] || P[id + '_0' + h] || null; }
  /* 유건의 문은 이야기를 따라 네 모습으로 바뀐다: 0 잠김 · 1 문틈으로 불빛 · 2 열려서 안에 만화를 그리는 건이 보임 · 3 활짝 열리고 비어 있음.
     줄의 pv {c15: 번호} 가 그 장면이 끝날 때까지 바꾸고, 표시가 없으면 그 장의 단계(PETVN)를 따른다. 장을 마친 뒤에는 늘 3.
     그림은 tools/doorspr.py 가 만든다: 앞의 것은 인물 뒤에 설 때(16칸), 뒤의 것은 문만 크게 비출 때(32칸). */
  var PETVN = { c15: [0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 2] }, PETVP = { c15: /*DOOR*/[null, ['data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAQCAYAAAB3AH1ZAAAA8klEQVR42mNgGGDAiC4gK6X0H5+Gx8/uMdLMAbJSSv9zHfhwKi7tiGJg4DNhYBRwwukIUj3Agk3RpYfvGBgYGBj05IVQ+DDw/1peBaPWpA5sluPzAMQTXf8Z5crgjmCiRbxeevgOxdHo/P/X8irwhgDM57j41ARYQyBr+jaGyQc+4eQTAnryQiiORucTdICmpg1ePiFAigewRgF6Qsp14GPIqNIh2gGkeIDoXJCVfohh8XI9ohyAzQMMDAxYPUHXXDCj7QpxIUDPXIDhAHypvRRWfGIphEjxALJ+nHUBepGJS5yUYphW9QmGI7A5BJf4gAMAc+Bu37IXQZ8AAAAASUVORK5CYII='], ['data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAQCAYAAAB3AH1ZAAABMElEQVR42mNgGGDAyMDAwCArpfQfJvD42T1GZD428PjZPUZqOYAFxsh14GNgYGBgmHwAYvmjExk4NclZzPiP7AhKPMCCLHHp4TuGXAchhskHPiEE+UwQ7E9ncBpKrgeYiAkmT5s8ooIT4gE+VEE+EwTGAlAcoCcvhNNyT5s8Bk+vRWTFMz4PwB2QNX0batBDwfZVf4i2iBwPwB2gqWmD3fVhLERZTq4HMHJBRpUOw+QDx+AKlm2bA2cLMhzCaRC5HsDIBTParjAwMDAwVGYtgIouICoEyPUAXuc9ePUFQ0xBjAdvLiDVAyy4ElH7tAScmpZazCAqVIjxANwBkw98QsnDckRaQqkHUMp09CIVmxy2egAmhygNPxF0LMwcnIaR4gBKPUBVICul9B9bZYRLHADdlZc/JLdyRAAAAABJRU5ErkJggg==', 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAAAgCAYAAACinX6EAAACyUlEQVR42mNgGOGAkRhFslJK/6lt8eNn9xgHQwCwEOtpe8U/VLP04H0WktTTMgJYCFmS68DHMPnAJwYGBgaGxctzKLY4NnIKWZ6mVQSwoHuWsMtKUfkf9+NXz++IFOzdJMcyrSOAhRxD7t+/zsDAwMCgqKjJ4GmTx8DAwMCgJiXCcOvZG7ia7UcmoahXVNQkaO5ARAALJaGZ744wHNnzalIiDJ42eSiBQE1AzQhgQhe49PAdHOMCioqaDFl+YQwTd2KGPrJDYI4jJvZpEQHEACaKXHBdE24hNoeQA+gdAaRnAWie277qD4NnGAteT6tJiRDOoxRHAAuKp0mNABYGGgJKUwM9IoDsAIBZvn5VH1b5wLAiBgYGBoajWR1wMesOF7q28oiJAIwA0JMXIsrw7UcmIUpglwyGW3tmYLBr9KRo5jlqRQBFheCybXMgIQ31MDIbJocMjlbsIWimnrwQHBOKAHhSd8nAyiYmAjACIGv6NnjLK2v6NoIGfOfhY/jOw8fAoenKwKHpCuczMDAwWE+rYLCeVsFQcQfKpnIWoEYEYASApqYNVjYcfDoDwcgtLCzAL6QOoubTGYQ+IgC9I4CJFvmT88snsvXSOwJQCsGMKh0GBoYrJLXNBWXNMfg/ru9m2LSmacD6+KREAMnVYGXWAigLQrdvvorSNmdgYGDg0HRlaPTVhuuxEYPoa5+WgNfsgYgAlACY0XaF5NCuRPIoPQC1I4AFW1scX5vgwasvNPPcQEQASVng+pYDDHUJOgxNCyAOrUvQIagHWe31LQeI6gzRMwJYGIYQoEUEMDGMcDDiA4DsztCwDYCBBvSOAJwBAGuPw8DB+ywMB1tuoGhzh/MJW+GOpnewAPj0lKyU0n/kMXgYQJ/CQh+/xzfFRapa5JYfujuoDTBmhpAtHch5O3pHAAuxhpGihhy1gyUCBgzQYgKUGAAA1YCKZ8+FIMYAAAAASUVORK5CYII='], ['data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAQCAYAAAB3AH1ZAAABCUlEQVR42mNgGGDAyMDAwCArpfSfgYGB4fGzeyh8fACmllLAAmPkOvAxTD6g9B9m8KMTGTg1yVnMQOFT4gEWdAlZKaX/j05kMDDwmWDX+ekMVmFyPQB3wKWH7xhyHYQYJh/4RFGQkuoBJhhDT16IIoshHuAjWR/cAVnTt1HkAHI9AHeApqYN4bjGEf+UeIAJORFlVOlgWoiM8QByPYCSCGe0XWFgYGBgqMxagNWS9mkJOB0A88DkA8eICjEMB6DHIbpluBxFqQdYqFWkkusBuAMmH/gEz0ZLz/1gWIpW2jEwMGAVo0pdgKtIJVUOUhoSV5DhrEtwleOyUkr/CZXx+NQQo58qgFQHAADVGYr0/jJSWgAAAABJRU5ErkJggg==', 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAAAgCAYAAACinX6EAAACEUlEQVR42mNgGOGAkRhFslJK/6lt8eNn9xgHQwCwEOtpe8U/VLP04H0WktTTMgJYCFmS68DHMPnAJwYGBgaGxctzKLY4NnIKWZ6mVQSwoHuWsMtKUfkf9+NXz++IFOzdJMcyrSOAhRxD7t+/zsDAwMCgqKhJtHpi1A5EBDANxZL7/v3r8EggJcKIKgQvPXwHZ+vJC2HVRGzMk6t+UNQCAwXoHQGkBwChPEep+pGeAugdATQNgKNZHSh86w6XwZ8CcOW7oQiIiQAWelnOwMDAcLRiD0F99I4AmgWA9bQKONvWrYPh8K4KBoZPZxhmRN4YkNjHFQEYAQBrdsKaoBits09nyHMRufpoHAEs+JqjRDVNqQzoHQEoAZBRpcMwo+0KaQbLlqI0NRUVNfF2ekjpD9AjAkguAyqzFqDw2zeXYrS00NXYiEHE2qcl4DV7ICIAJQBItpyBgaHSV5uuWYTaEUByZ+jBqy8089xARABJWeD6lgMMdQk6DE0LIA6tS9BhYGBgYLj1CDNQ1OR4GBgYGFDUXt9ygOLOELUjYEj1BWgRAVQLAJiFuBw02hukMSA3AoZ1Z2hIpoBB0xmCNUlh4OB9FoaDLTdQtLm33CDaCnc0vYMFwKenZKWU/iOPwcMA+hQW+vg9vikuUtUiN33R3UFtgDEzhGzpQM7b0TsCWIg1jBQ15KgdLBEwYIAWE6DEAAAXPg4yt9czbAAAAABJRU5ErkJggg==']]/*DOOR*/ };
  function petVar(id) {
    if (!PETVP[id]) return 0;
    var v = SV && SV.pv ? SV.pv[id] : undefined; if (v !== undefined) return v;
    var at = SV && SV.at, ch = at ? at[0] : S.ch, node = at ? at[1] : S.node, c = charById(id);
    return (at ? at[0] >= 17 : S.cleared) || c.ch < ch ? 3 : c.ch > ch ? 0 : PETVN[id][node] || 0;
  }
  function monSrc(id) { return (window.MI && window.MI[id]) || 'img/mon/' + id + '.png'; }
  function petImg(id, m) {
    if (id === S.av) return PT.boss || (PT.boss = bossSprite());
    var p = PETVP[id] && PETVP[id][petVar(id)];
    return p ? (m && m % 32 === 0 && p[1] ? p[1] : p[0]) : monSrc(id);
  }
  /* 선택지가 뜨면 얼굴이 가려지지 않게, 그동안만 인물과 그 뒤의 괴물을 선택지 위로 올린다(#story 의 --lift). 턱 끝이 선택지 위로 나오는 만큼만, 머리 끝이 화면 위로 나가지 않을 만큼만. */
  function whoLift(on) {
    var who = $('#who'), up = 0;
    if (on && SV && SV.last && who.offsetHeight && !who.classList.contains('off')) {
      var f = (window.BF || {})[SV.last + '_' + wearOf(SV.last)] || [.5, .45, .88];
      up = Math.max(0, Math.min(Math.round(who.offsetTop + (f[1] + .42 * f[2]) * who.offsetWidth + 6 - $('#choices').offsetTop), who.offsetTop - 20));
    }
    $('#story').style.setProperty('--lift', up + 'px');
  }
  /* 인물 그림 칸의 자리(무대 좌표). solo: 인물이 없을 때 인물이 서는 자리를 기준으로 삼는다. */
  function petGeo(solo) {
    var st = $('#story'), who = $('#who'), SW = st.clientWidth, SH = st.clientHeight;
    if (solo || !who.offsetHeight) { var h = SH * .54; return { L: SW / 2 - h * .344, T: SH - 132 - h, W: h * .688, H: h, SW: SW, SH: SH }; }      // index.html 의 #story .who 와 같은 값(높이 54%, 아래 132px)
    var W = who.offsetWidth, H = who.offsetHeight;
    return { L: who.offsetLeft - W / 2, T: who.offsetTop, W: W, H: H, SW: SW, SH: SH };
  }
  function petSize(lv, g) { return Math.max(2, Math.round(PETK[Math.min(5, Math.abs(lv))] * g.H / 16)) * 16; }   // 점이 고르게 보이도록 16의 배수
  function petSpot(id, lv, side, g) {
    var a = Math.min(5, Math.abs(lv)), m = petSize(lv, g), row = petRow(id), x, y;
    if (row) { var i = (side ? 10 : 0) + (a - 1) * 2; x = g.L + row[i] / 1000 * g.W; y = g.T + row[i + 1] / 1000 * g.H; }
    else { x = g.L + (side ? .16 : .84) * g.W; y = g.T + .12 * g.H; }
    y = Math.max(y, Math.min(m / 2 + 46, y + m * .3));    // 키 작은 화면에서 맨 위 단추 줄에 걸치지 않게 조금 내린다(많아야 제 크기의 30%)
    return { x: Math.max(m / 2 + 2, Math.min(g.SW - m / 2 - 2, x)), y: Math.max(m / 2 + 8, y), m: m };   // 화면 밖으로 나가지 않게
  }
  function petBack(g) { return { x: g.L + g.W * .5, y: g.T + g.H * .36 }; }   // 머리 바로 뒤(완전히 가려지는 자리)
  function petPut(el, x, y, m, snap) {
    if (snap) el.classList.add('snap');
    if (m) el.style.setProperty('--pm', m + 'px');
    el.style.transform = 'translate3d(' + Math.round(x) + 'px,' + Math.round(y) + 'px,0)';
    if (snap) { void el.offsetWidth; el.classList.remove('snap'); }
  }
  function petHide(now) {
    var el = $('#pet'); if (!el) return; PT.gen++; petClear();
    if (now) el.classList.add('snap');
    el.classList.remove('hop', 'shk', 'grow', 'dust', 'in'); el.classList.add('off');
    if (now) { void el.offsetWidth; el.classList.remove('snap'); }
    PT.on = false; PT.solo = false;
  }
  function petPose(el, c, ms) { el.classList.remove('hop', 'shk'); void el.offsetWidth; el.classList.add(c); petLater(function () { el.classList.remove(c); }, ms || 800); }
  /* 한 줄을 띄울 때마다 부른다. 인물 그림(#who)을 바꾼 뒤여야 한다. */
  function petSet(l, t, sync) {                         // sync: 줄을 띄우지 않고 지금 서 있는 사람에 맞추기만 한다(놀이로 들어갈 때)
    var el = $('#pet'); if (!el || !SV) return;
    var who = $('#who'), on = !who.classList.contains('off') && !!SV.last, id = on ? SV.last : null, ps = l.ps ? whoId(l.ps) : null;
    if (!on && ps && petLv(ps)) return petSolo(el, ps, l);
    var lv = id ? petLv(id) : 0, was = PT.on && !PT.solo && PT.id === id;
    if (!id || !lv) {                                   // 보여 줄 괴물이 없다. 방금까지 이 사람 뒤에 있었다면 가루처럼 흩어진다
      if (id) SV.pseen[id] = SV.pn;                      // 아직 안 보일 뿐 이미 와 있는 사람: 처음 보이는 순간에는 어깨 너머로 내다본다
      if (was && id && SV.pl[id] === 0) { PT.gen++; petClear(); el.classList.add('dust'); PT.on = false; var g0 = PT.gen; PT.tm.push(setTimeout(function () { if (g0 === PT.gen) { el.classList.add('off'); el.classList.remove('dust'); } }, 1150)); return; }
      return petHide();
    }
    PT.gen++; petClear();
    var pb = el.firstChild, g = petGeo(), row = petRow(id), side = was ? PT.side : (row ? row[20] : 0), sp = petSpot(id, lv, side, g);
    var speaking = whoId(l.w) === id, e = speaking ? (l.e || 'n') : '';
    var lit = (l.w === 'sys' && /덮어 둔 문제|다룰 수 있는 크기/.test(t || '')) || (!!l.pet && Object.keys(l.pet).some(function (k) { return whoId(k) === id; })) || !!(l.pv && l.pv[id] !== undefined);   // 그 괴물을 말하는 줄에서는 어둡게 하지 않는다
    el.style.setProperty('--pd', side ? -1 : 1);
    el.classList.toggle('ghost', lv < 0); el.classList.toggle('dim', sync ? !!who.style.filter : (!speaking && !lit)); el.classList.remove('grow', 'dust', 'in');
    pb.classList.remove('up', 'dn', 'res', 'res2');
    var moved = SV.pseen[id] !== SV.pn, stay = was && !(moved && lv > 0);   // moved: 이 장소에는 아직 안 들어왔다(장면에서 처음이거나, 장소가 바뀌었다) · stay: 제자리에 그대로 있다
    if (!stay) {                    // 새로 나타난다(장소가 바뀌었으면 그 자리에 있던 것도 다시 뒤따라 들어온다)
      pb.firstChild.style.backgroundImage = 'url(' + petImg(id) + ')';
      el.classList.remove('hop', 'shk');
      var run = lv > 0 && moved, dir = side ? -1 : 1, bk = petBack(g);
      if (run) {                                        // 뒤따라 들어온다: 인물이 선 다음, 옆에서 깡충깡충 뛰어와 어깨 뒤에 붙는다
        el.classList.add('off'); petPut(el, Math.max(-sp.m, Math.min(g.SW + sp.m, sp.x + dir * sp.m * 1.6)), sp.y + sp.m * .12, sp.m, true);
        petLater(function () { el.classList.remove('off'); el.classList.add('hop'); petPut(el, sp.x, sp.y); petLater(function () { el.classList.remove('hop'); }, 820); }, was ? 420 : 240);
      } else {                                          // 머리 뒤에 숨어 있다가 내다본다(백지는 소리 없이 떠오른다)
        el.classList.add('off'); petPut(el, lv < 0 ? sp.x : bk.x, lv < 0 ? sp.y + sp.m * .12 : bk.y, sp.m, true);
        petLater(function () { el.classList.remove('off'); petPut(el, sp.x, sp.y); }, lv < 0 ? 380 : 150);
      }
      SV.pseen[id] = SV.pn;
    } else {                                            // 같은 사람 뒤에 그대로 있다: 크기가 바뀌었으면 그만큼 커지거나 줄어든다
      el.classList.remove('off'); if (PETVP[id]) pb.firstChild.style.backgroundImage = 'url(' + petImg(id) + ')';
      if (PT.m && sp.m !== PT.m) { el.style.setProperty('--pf', (PT.m / sp.m).toFixed(3)); void pb.offsetWidth; pb.classList.add('res'); }
      petPut(el, sp.x, sp.y, sp.m);
    }
    PT.id = id; PT.on = true; PT.solo = false; PT.lv = lv; PT.side = side; PT.m = sp.m;
    /* 주인의 표정에 반응한다: 흔들릴 때는 고개를 더 내밀고, 웃을 때는 움츠러든다 */
    if (lv > 0) petLater(function () {
      if (lit) { pb.classList.add('up'); petPose(el, 'hop'); }
      else if (e === 'f' || e === 'd') pb.classList.add('up');
      else if (e === 'x') { pb.classList.add('up'); petPose(el, 'hop'); }
      else if (e === 'a') { pb.classList.add('up'); petPose(el, 'shk', 400); }
      else if (e === 's' || e === 't') pb.classList.add('dn');
    }, stay ? 60 : 900);
    petIdle(el, id, stay);
  }
  /* 가만히 있을 때: 가끔 고개를 더 내밀거나 움츠리고, 깡충 뛰고, 머리 뒤로 숨어 반대쪽 어깨로 건너간다 */
  function petIdle(el, id, keep) {                      // keep: 같은 사람 뒤에 그대로 있다. 줄이 넘어가도 다음 행동까지 남은 시간을 이어 간다(대사를 빨리 넘겨도 가끔은 움직이게)
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var later = function (ms) { PT.next = Date.now() + ms; petLater(act, ms); };
    var act = function () {
      if (!PT.on || PT.solo || PT.id !== id || (SV && SV.game)) return;
      var pb = el.firstChild, r = Math.random(), row = petRow(id);
      if (PT.lv < 0) { /* 백지는 가만히 서 있다 */ }
      else if (r < .24 && row && row[21] && PT.lv <= 4) {
        var g = petGeo(), bk = petBack(g); el.classList.add('in'); petPut(el, bk.x, bk.y);
        petLater(function () { el.classList.remove('in'); PT.side = PT.side ? 0 : 1; el.style.setProperty('--pd', PT.side ? -1 : 1); var sp = petSpot(id, PT.lv, PT.side, petGeo()); petPut(el, sp.x, sp.y); }, 460);
      } else if (r < .62) { var c = pb.classList.contains('up') ? 'dn' : 'up'; pb.classList.remove('up', 'dn'); pb.classList.add(c); petLater(function () { pb.classList.remove(c); }, 1300); }
      else petPose(el, 'hop');
      later(5200 + Math.random() * 4300);
    };
    later(keep && PT.next ? Math.max(1500, PT.next - Date.now()) : 4300 + Math.random() * 3200);
  }
  /* 인물 없이 괴물만: 상태창이 그 괴물을 말할 때 */
  function petSolo(el, id, l) {
    PT.gen++; petClear();
    var pb = el.firstChild, g = petGeo(true), lv = petLv(id), a = Math.min(5, Math.abs(lv)), same = PT.on && PT.id === id;
    var m = Math.min(Math.floor(g.SW * .7 / 16) * 16, Math.max(3, Math.round(PETK[a] * PETZ * g.H / 16)) * 16);
    if (l.pv && l.pv[id] > 1) m = Math.min(Math.floor(g.SW * .7 / 32) * 32, Math.max(m, 160));   // 문 안이 보이는 줄에서는 안에 있는 것이 읽히게 더 크게 비춘다
    pb.firstChild.style.backgroundImage = 'url(' + petImg(id, m) + ')';
    el.classList.remove('dim', 'ghost', 'hop', 'shk', 'in', 'dust', 'grow'); pb.className = 'pb';
    var fl = l.pf ? Math.min(5, l.pf) : (same ? Math.min(5, Math.abs(PT.lv)) : 0), from = fl && fl !== a ? PETK[fl] / PETK[a] : 0;
    if (!same || !PT.solo) { el.classList.add('off'); petPut(el, g.SW / 2, g.T + g.H * .42, m, true); el.classList.remove('off'); }
    else petPut(el, g.SW / 2, g.T + g.H * .42, m);
    if (from && Math.abs(from - 1) > .02) { el.style.setProperty('--pf', from.toFixed(3)); void pb.offsetWidth; pb.classList.add(l.pf ? 'res2' : 'res'); if (l.pf) petLater(function () { SND.sfx('pop'); }, 520); }
    if (l.pg) el.classList.add('grow');
    PT.id = id; PT.on = true; PT.solo = true; PT.lv = lv; PT.m = m; PT.side = 0;
  }
  window.addEventListener('resize', function () {
    if (SV && $('#choices').innerHTML) whoLift(true);
    if (!SV || !PT.on || !$('#story').classList.contains('on')) return;
    var el = $('#pet'), sp; if (PT.solo) { var g = petGeo(true), m = Math.min(Math.floor(g.SW * .7 / 16) * 16, Math.max(3, Math.round(PETK[Math.min(5, Math.abs(PT.lv))] * PETZ * g.H / 16)) * 16); petPut(el, g.SW / 2, g.T + g.H * .42, m, true); PT.m = m; }
    else { sp = petSpot(PT.id, PT.lv, PT.side, petGeo()); petPut(el, sp.x, sp.y, sp.m, true); PT.m = sp.m; }
  });

  // ════════ 이야기 속 놀이 ════════
  var KINDS = ['pop', 'ox', 'flash'];
  function withGame(lines, c, n, scope) {
    lines = (lines || []).slice(); if (lines.length < 4) return lines.filter(function (l) { return !l.mg; });
    var kind = KINDS[((c.ch || 1) + n) % 3], mk = lines.findIndex(function (l) { return l.mg; }), at = Math.max(2, Math.floor(lines.length * 0.55));
    /* 이야기에서 놀이가 들어갈 자리를 { mg: 1 }로 정해 둔 장면은 그 자리에, 아니면 가운데쯤에 넣는다 */
    var g = { game: kind, who: c.id, u: scope || REC[c.id] || '전체', pi: n };   // pi: 장면 번호(순간 포착의 조건을 고른다)
    if (mk >= 0) { if (lines[mk].ok) g.ok = lines[mk].ok; if (lines[mk].no) g.no = lines[mk].no; lines.splice(mk, 1, g); } else lines.splice(at, 0, g);
    return lines;
  }
  /* 순간 포착의 조건. 나오는 자리마다 하나씩 정해 둔다: 이야기 전체에서 같은 조건이 두 번 나오지 않고, 그 장 단원의 내용으로 묻는다.
     n 끝났을 때 부르는 이름 · t 조건(수식 표기) · g 눌러야 하는 것 · b 누르면 안 되는 것([표기, 값] 이면 잘못 눌렀을 때 값을 보여 준다) · w 넓은 방울(식) · fs 방울 글자 크기(위첨자 속 분수처럼 잔 글자가 있을 때) · j 표기와 값을 잇는 말 · tip 한 줄 까닭
     보자마자 가릴 수 있는 것만 싣는다. 경계에 걸려 헷갈리는 값(구간의 끝, 0 이 되는 자리)은 일부러 물을 때가 아니면 뺀다. */
  var POPS = (function () {
    var I = function (x) { return '<i>' + x + '</i>'; }, SU = function (b, e) { return b + '<sup>' + e + '</sup>'; }, LG = function (b, x) { return 'log<sub>' + b + '</sub> ' + x; },
      RT = function (x, n) { return (n ? '<sup>' + n + '</sup>' : '') + '√<span class="rt">' + x + '</span>'; }, FR = function (a, b) { return '<span class="fr"><span>' + a + '</span><span>' + b + '</span></span>'; },
      CB = function (n, r) { return '<sub>' + n + '</sub>C<sub>' + r + '</sub>'; }, BN = function (n, a, b) { return 'B(' + n + ', ' + FR(a, b) + ')'; },
      X = I('x'), X2 = SU(X, 2), X3 = SU(X, 3), F1 = I('f') + '′', K = I('k'), P = function (a, b) { return '(' + FR(a, b) + ')'; },
      SG = function (n, body) { return '<span class="sig">Σ<small class="ub">' + n + '</small><small class="lb">' + K + '=1</small></span>' + body; };
    return {
      /* 2장 지수와 로그 */
      c05: [{ n: '값이 자연수', t: '값이 자연수인 것', w: 1, g: [SU(P(1, 2), '−1'), SU(P(1, 3), '−2'), SU(P(1, 2), '−3'), SU(P(1, 5), '−1'), SU(3, 0), SU(2, 3), SU(7, 0)], b: [[SU(2, '−1'), FR(1, 2)], [SU(P(1, 2), 2), FR(1, 4)], [SU(5, '−2'), FR(1, 25)], [SU(3, '−1'), FR(1, 3)], [SU(P(1, 3), 2), FR(1, 9)], [SU(4, '−1'), FR(1, 4)], [SU(P(1, 2), 3), FR(1, 8)]], fs: 22, tip: '음의 지수는 역수로 바꾼다. ' + SU(2, '−1') + ' = ' + FR(1, 2) + ', ' + SU(P(1, 2), '−1') + ' = 2, ' + SU(3, 0) + ' = 1' },
        { n: '값이 2', t: '값이 2 인 것', w: 1, g: [LG(2, 4), LG(3, 9), LG(5, 25), LG(4, 16), RT(4), RT(8, 3)], b: [[LG(2, 8), '3'], [LG(3, 3), '1'], [LG(3, 27), '3'], [RT(9), '3'], [RT(27, 3), '3'], [RT(16), '4'], [RT(25), '5'], [RT(64, 3), '4'], [LG(5, 5), '1'], [LG(2, 16), '4']], tip: LG(3, 9) + ' = 2 는 ' + SU(3, 2) + ' = 9 와 같은 말이다.' }],
      /* 3장 함수의 연속 */
      c07: [{ n: '구간 [2, 7)', t: '구간 [2, 7) 에 속하는 수', g: [2, 3, 4, 5, 6], b: [0, 1, 7, 8, 9, 10], tip: '[2, 7) 은 2 이상 7 미만이다. 2 는 들어가고 7 은 빠진다.' },
        { n: 'x = 1 에서 불연속', t: X + ' = 1 에서 불연속인 함수', w: 1, g: [FR(1, X + ' − 1'), FR(2, '1 − ' + X), FR(X, X + ' − 1'), FR(1, X2 + ' − 1')], b: [FR(1, X), FR(1, X + ' + 1'), X2 + ' − 1', '|' + X + ' − 1|', FR(1, X2 + ' + 1'), X + ' − 1', FR(1, X + ' − 2')], tip: X + ' = 1 에서 분모가 0 이 되면 함숫값이 없으므로 불연속이다.' }],
      /* 5장 삼각함수 */
      c13: [{ n: 'sin θ 가 양수', t: 'sin θ 의 값이 양수인 각 θ', g: ['30°', '45°', '60°', '90°', '120°', '135°', '150°'], b: ['210°', '225°', '240°', '270°', '300°', '315°', '330°'], tip: 'sin θ 는 제1사분면과 제2사분면의 각에서 양수다.' },
        { n: '주기가 2π', t: '주기가 2π 인 함수', w: 1, j: ' 의 주기는 ', g: ['sin ' + X, 'cos ' + X, '2 sin ' + X, 'sin ' + X + ' + 1', '3 cos ' + X, '−cos ' + X], b: [['sin 2' + X, 'π'], ['cos 2' + X, 'π'], ['tan ' + X, 'π'], ['sin 3' + X, FR('2π', 3)], ['cos ' + FR(X, 2), '4π'], ['tan 2' + X, FR('π', 2)]], tip: '함수의 앞에 곱한 수나 더한 수는 주기를 바꾸지 않는다. 주기는 ' + X + ' 에 곱한 수로 정해진다.' }],
      /* 6장 미분계수와 도함수 */
      c03: [{ n: '도함수가 2x', t: '도함수가 2' + X + ' 인 함수', w: 1, j: ' 의 도함수는 ', g: [X2, X2 + ' + 1', X2 + ' − 3', X2 + ' + 5', X2 + ' − 7'], b: [['2' + X, '2'], [X3, '3' + X2], ['2' + X2, '4' + X], [X2 + ' + ' + X, '2' + X + ' + 1'], [X, '1'], ['2' + X + ' + 1', '2'], [X2 + ' − ' + X, '2' + X + ' − 1']], tip: '상수항은 미분하면 0 이 된다.' },
        { n: 'x = 1 에서의 미분계수가 3', t: F1 + '(1) = 3 인 함수 ' + I('f') + '(' + X + ')', w: 1, j: ' 에서 ' + F1 + '(1) = ', g: ['3' + X, X3, '3' + X + ' − 2', X3 + ' + 4', '3' + X + ' + 5', X3 + ' − 1'], b: [[X2, '2'], ['2' + X, '2'], ['3', '0'], [X + ' + 3', '1'], [X2 + ' + 3', '2'], ['4' + X, '4'], ['3' + X2, '6'], ['2' + X + ' + 3', '2']], tip: '3' + X + ' 의 도함수는 3, ' + X3 + ' 의 도함수는 3' + X2 + ' 이다. 상수항은 미분하면 0 이 된다.' }],
      /* 8장 도함수의 활용 */
      c09: [{ n: 'f′(x) 가 음수', t: F1 + '(' + X + ') = (' + X + ' − 2)(' + X + ' − 6) 일 때, ' + F1 + '(' + X + ') &lt; 0 인 ' + X, g: [3, 4, 5], b: [-1, 0, 1, 7, 8, 9], tip: '두 근 2 와 6 사이에서만 음수다. 그 구간에서 ' + I('f') + '(' + X + ') 는 감소한다.' },
        { n: '속도가 양수', t: '점 P 의 위치가 ' + X + ' = ' + SU(I('t'), 2) + ' − 6' + I('t') + ' 일 때, 속도가 양수인 시각 ' + I('t'), g: [4, 5, 6, 7, 8], b: [0, 1, 2], tip: '속도는 ' + I('v') + ' = 2' + I('t') + ' − 6 이다. ' + I('t') + ' &gt; 3 일 때 양수다.' }],
      /* 9장 등차수열과 등비수열 */
      c14: [{ n: '등차수열을 이루는 세 수', t: '세 수가 이 순서대로 등차수열을 이루는 것', w: 1, j: ' 의 이웃한 차는 ', g: ['2, 5, 8', '7, 4, 1', '3, 7, 11', '10, 6, 2', '1, 6, 11', '9, 7, 5', '4, 8, 12'], b: [['1, 2, 4', '1, 2'], ['3, 6, 12', '3, 6'], ['1, 4, 9', '3, 5'], ['2, 6, 18', '4, 12'], ['8, 4, 2', '−4, −2'], ['1, 3, 6', '2, 3'], ['5, 6, 8', '1, 2'], ['9, 3, 1', '−6, −2']], tip: '이웃한 두 항의 차가 일정하면 등차수열이다.' },
        { n: '공비가 2 인 등비수열', t: '공비가 2 인 등비수열의 일반항', w: 1, j: ' 의 공비는 ', g: [SU(2, I('n')), '3 × ' + SU(2, I('n') + '−1'), '5 × ' + SU(2, I('n')), SU(2, I('n') + '+1'), '7 × ' + SU(2, I('n') + '−1')], b: [[SU(3, I('n')), '3'], ['2 × ' + SU(3, I('n') + '−1'), '3'], ['5 × ' + SU(3, I('n') + '−1'), '3'], [SU(P(1, 2), I('n')), FR(1, 2)], ['2 × ' + SU(5, I('n') + '−1'), '5'], [SU(4, I('n')), '4'], ['2 × ' + SU(4, I('n') + '−1'), '4']], tip: '일반항 ' + I('a') + SU(I('r'), I('n') + '−1') + ' 에서 거듭제곱의 밑 ' + I('r') + ' 가 공비다.' }],
      /* 11장 부정적분과 정적분 */
      c10: [{ n: '3x² 의 부정적분', t: '3' + X2 + ' 의 부정적분인 것', w: 1, j: ' 의 도함수는 ', g: [X3, X3 + ' + 1', X3 + ' − 2', X3 + ' + 5'], b: [['3' + X2, '6' + X], ['6' + X, '6'], [X2, '2' + X], ['3' + X3, '9' + X2], [X3 + ' + ' + X, '3' + X2 + ' + 1'], ['6' + X2, '12' + X]], tip: '미분하면 3' + X2 + ' 이 되는 함수다. 상수만큼 달라도 된다.' },
        { n: '정적분의 값이 20 보다 큼', t: '<span class="int">∫<small class="ub">' + I('a') + '</small><small class="lb">0</small></span>2' + X + ' d' + X + ' 의 값이 20 보다 큰 ' + I('a'), g: [5, 6, 7, 8, 9], b: [1, 2, 3, 4], tip: '이 정적분의 값은 ' + SU(I('a'), 2) + ' 이다.' }],
      /* 12장 수열의 합 */
      c15: [{ n: 'Σ 로 더하는 수', t: SG(5, '(2' + K + ' − 1)') + ' 에서 더하는 수', g: [1, 3, 5, 7, 9], b: [0, 2, 4, 6, 8, 10, 11, 12, 13, 15], tip: K + ' 에 1 부터 5 까지 차례로 넣으면 1 + 3 + 5 + 7 + 9 다.' },
        { n: '합이 12', t: '합이 12 인 것', w: 1, g: [SG(12, '1'), SG(6, '2'), SG(4, '3'), SG(3, '4'), SG(2, '6')], b: [[SG(5, '2'), '10'], [SG(3, '3'), '9'], [SG(4, '2'), '8'], [SG(5, '3'), '15'], [SG(2, '5'), '10'], [SG(10, '1'), '10'], [SG(6, '3'), '18'], [SG(2, '4'), '8'], [SG(12, '2'), '24'], [SG(3, '5'), '15']], tip: '상수 ' + I('c') + ' 를 ' + I('n') + '번 더하면 ' + I('cn') + ' 이다.' }],
      /* 14장 확률분포 */
      c11: [{ n: '평균이 6 인 이항분포', t: '평균이 6 인 이항분포', w: 1, j: ' 의 평균은 ', g: [BN(12, 1, 2), BN(18, 1, 3), BN(24, 1, 4), BN(30, 1, 5), BN(36, 1, 6)], b: [[BN(10, 1, 2), '5'], [BN(12, 1, 3), '4'], [BN(6, 1, 2), '3'], [BN(18, 1, 2), '9'], [BN(24, 1, 3), '8'], [BN(9, 1, 3), '3'], [BN(16, 1, 4), '4']], tip: 'B(' + I('n') + ', ' + I('p') + ') 의 평균은 ' + I('n') + I('p') + ' 이다.' },
        { n: 'm − σ 이상 m + σ 이하', t: '정규분포 N(50, 10<sup>2</sup>) 에서 ' + I('m') + ' − σ 이상 ' + I('m') + ' + σ 이하인 값', g: [40, 45, 50, 55, 60], b: [20, 25, 30, 35, 65, 70, 75, 80], tip: '평균 50, 표준편차 10. 40 이상 60 이하다.' }],
      /* 마지막 장 앞 */
      all: [{ n: '값이 1', t: '값이 1 인 것', w: 1, g: [LG(2, 2), 'sin 90°', 'cos 0°', SU(5, 0), CB(4, 4), CB(3, 0), '0!', 'tan 45°', LG(5, 5)], b: [[LG(2, 1), '0'], ['sin 0°', '0'], ['cos 90°', '0'], [CB(4, 1), '4'], ['2!', '2'], ['sin 30°', FR(1, 2)], [LG(3, 9), '2'], [SU(2, 1), '2'], ['cos 180°', '−1'], [SU(0, 2), '0']] }]
    };
  })();
  function popHas(u) { return Object.keys(POPS).some(function (k) { return REC[k] === u; }); }
  function popRule(l) {   // 한 장에 두 번 나온다: 앞 장면(0·1)과 뒤 장면(4·6)
    var a = POPS[l.who] || POPS.all, i = l.pi >= 4 ? 1 : 0, u = l.u, pool = [];
    /* 시작 카드에서 다른 범위를 골랐을 때: 그 단원의 조건 둘, 과목이나 전체를 골랐으면 그 안의 조건이 장마다 돌아가며 나온다 */
    if (l.u0 && u && u !== l.u0) {
      Object.keys(POPS).forEach(function (k) { var un = REC[k] && MG.unit(REC[k]); if (un && (u === '전체' || u === un.id || u === un.s)) pool = pool.concat(POPS[k]); });
      if (u === '전체') pool = pool.concat(POPS.all);
      if (pool.length) return pool[(((S.ch || 1) - 1) * 2 + i) % pool.length];
    }
    return a[i % a.length];
  }
  function popLab(x) { return typeof x === 'number' ? (x < 0 ? '−' + (-x) : String(x)) : MX.html(x); }
  function popWhy(rule, wr, ok) {   /* 잘못 누른 것(값과 함께)과 한 줄 까닭. 하나도 잘못 누르지 않고 성공했으면 아무것도 붙이지 않는다 */
    var seen = [], h = '';
    wr.forEach(function (it) { var lab = it instanceof Array ? it[0] : it; if (seen.indexOf(lab) >= 0 || seen.length >= 4) return; seen.push(lab); h += '<span class="pw1">' + (it instanceof Array ? MX.html(lab + (rule.j || ' = ') + it[1]) : popLab(lab)) + '</span>'; });
    if (!h && ok) return '';
    return '<div class="mgpw">' + (h ? '<div class="small" style="color:var(--red)">잘못 누른 것</div><div class="pwl">' + h + '</div>' : '') + (rule.tip ? '<div class="mgwhy">' + MX.html(rule.tip) + '</div>' : '') + '</div>';
  }
  /* 속공에 쓸 '그럴듯하게 틀린 값': 정수 또는 기약분수만 */
  function wrongVal(a) {
    var m = String(a).match(/^(-?)(\d+)(?:\/(\d+))?$/); if (!m) return null;
    var num = +m[2], den = m[3] ? +m[3] : 0, lo = den ? 1 : 0, nn, i, gc = function (x, y) { while (y) { var t = x % y; x = y; y = t; } return x; }, bad = function (v) { return v < lo || v === num || (den && gc(v, den) > 1); };
    if (num !== 0 && Math.random() < .2) return (m[1] ? '' : '-') + m[2] + (den ? '/' + den : '');
    for (i = 0; i < 20; i++) { nn = num + [1, 2, 3, -1, -2][Math.floor(Math.random() * 5)]; if (!bad(nn)) break; }
    if (bad(nn)) for (nn = num + 1; bad(nn); nn++) { }
    return m[1] + nn + (den ? '/' + den : '');
  }
  /* 속공: 받아치기 카드에서 뽑아, 한눈에 맞다 · 틀리다를 가릴 수 있는 주장 하나로 만든다 */
  function claimOf(scope, avoid) {
    var c, k = 0, lv = function (u) { return Math.min(2, lvCap(u)); }, unfit = function (x) { return x.k === 'v' && (x.nq || !wrongVal(x.a)); };
    do { c = MG.card(scope, { kinds: 'ovc', lv: lv, avoid: avoid }); k++; } while (k < 14 && unfit(c));
    if (unfit(c)) c = MG.card(scope, { kinds: 'o' });
    var F = fight(), ok, shown, html;
    if (c.k === 'o') { ok = !!c.ok; html = (c.c ? '<div class="enc">' + MX.html(c.c) + '</div>' : '') + '<div class="enq">' + MX.html(c.q) + '</div>'; }
    else if (c.k === 'c') { ok = Math.random() < .5; shown = ok ? c.rel : c.rel === '=' ? (Math.random() < .5 ? '<' : '>') : Math.random() < .7 ? (c.rel === '<' ? '>' : '<') : '='; html = F.cardHtml({ k: 'c', c: c.c, l: c.l, r: c.r, rel: shown }, true); }
    else { ok = Math.random() < .5; shown = ok ? c.a : wrongVal(c.a); html = F.cardHtml({ k: 'v', c: c.c, q: c.q, a: shown }, true); }
    return { card: c, ok: ok, html: html };
  }
  /* 속공의 주장 넷과 한 문제 승부의 식은 시작하기 전에 뽑아 둔다: 글이 긴 만큼 더한 시간(readSec)을 시작 화면에 그대로 적기 위해서다. */
  function oxDraw(u) { var a = [], used = [], i, c; for (i = 0; i < 4; i++) { c = claimOf(u, used); used.push(c.card.gid); a.push(c); } return a; }
  function oxSec(u, a) { return Math.round(30 * ease(u, 1.5)) + a.reduce(function (s, x) { return s + readSec(MG.cardLen(x.card)); }, 0); }
  function flDraw(u) { return MG.card(u, { kinds: 'v', lv: function (v) { return Math.min(2, lvCap(v)); } }); }
  function flSec(u, c) { return Math.round(20 * ease(u, 1.5)) + readSec(MG.cardLen(c)); }
  function mini(l, done) {
    if (TPLAY[l.game]) { SV.free = true; $('#story').classList.add('free'); return TPLAY[l.game](l, function (x) { if (SV) SV.free = false; $('#story').classList.remove('free'); done(x); }, EP); }
    var ep = EP; SND.duck(.45);   /* 곡은 장면의 것을 그대로 잇고 소리만 낮춘다(놀이가 끝나면 되돌린다) */
    var box = document.createElement('div'); box.className = 'mg'; $('#story').appendChild(box);
    var who = charById(l.who), tag = l.fw ? '같이 풀기' : { pop: '순간 포착', ox: 'O · X 속공', flash: '한 문제 승부' }[l.game];
    var close = function (ok, msg, ans, extra) {   /* ans: 답(수식으로 조판해 붙인다), extra: 아래에 붙일 목록 */
      if (ep !== EP) return;
      SND.duck(1);
      var bgn = 0; if (ok) addChalk(3);
      box.innerHTML = '<div class="mgc"><div class="mgt">' + tag + '</div><h3 style="margin:6px 0">' + (ok ? '성공' : '아쉽다') + '</h3><p class="small" style="margin:0 0 12px">' + esc(msg) + (ans != null ? ' ' + MX.ans(ans) : '') + (ok ? ' · 분필 +3' + (bgn ? ' · ' + esc(who.name) + wa(who.name) + '의 인연 +' + bgn : '') : '') + '</p>' + (extra || '') + (ok ? '<button class="btn y" id="mgok" style="width:100%">이야기 계속</button>' : '<div class="row"><button class="btn" id="mgok">이야기 계속</button><button class="btn y" id="mgre">다시 도전</button></div>') + '</div>';
      if (extra && FIGHT) fight().fit(box);
      SND.sfx(ok ? 'win' : 'bad'); save();
      $('#mgok', box).onclick = function (e) { e.stopPropagation(); box.remove(); done((ok ? l.ok : l.no) || []); };
      /* 실패했을 때는 새 문제로 다시 해 볼 수 있다. 보상은 성공했을 때 한 번만. */
      if (!ok) $('#mgre', box).onclick = function (e) { e.stopPropagation(); box.remove(); var l3 = {}, k3; for (k3 in l) if (k3 !== 'go') l3[k3] = l[k3]; mini(l3, done); };
    };
    box.addEventListener('click', function (e) { e.stopPropagation(); });
    /* 속공과 한 문제 승부는 시작하기 전에 범위를 고른다. 처음에는 그 장면 사람의 단원(추천)이고, 다른 범위를 고르면 다음 놀이도 그 범위에서 시작한다(S.mgs).
       어느 범위로 하든 이야기는 똑같이 이어진다. 시계는 「시작」을 누른 뒤부터 간다. */
    if (!l.go && !l.fw) {
      var isPop = l.game === 'pop', rec0 = l.u0 || l.u, sv0 = S.mgs, cur0 = sv0 && (sv0 === '전체' || MG.unit(sv0) || ['대수', '미적분Ⅰ', '확률과 통계'].indexOf(sv0) >= 0) ? sv0 : l.u;
      if (isPop && cur0 !== rec0 && MG.unit(cur0) && !popHas(cur0)) cur0 = MG.unit(cur0).s;   // 순간 포착의 조건이 아직 없는 단원은 그 과목으로
      var drawPick = function () {
        var ox0 = l.game === 'ox' ? oxDraw(cur0) : null, fl0 = !isPop && !ox0 && !l.sec && !noWave() ? flDraw(cur0) : null;      // 범위를 바꾸면 다시 뽑는다
        var sec = isPop ? Math.round((popRule({ who: l.who, pi: l.pi, u: cur0, u0: rec0 }).w ? 20 : 18) * ease(cur0, 1.4)) + '초' : ox0 ? '4문제 ' + oxSec(cur0, ox0) + '초' : (fl0 ? flSec(cur0, fl0) : Math.round((l.sec || 25) * ease(cur0, 1.5))) + '초 · 기회 2번';
        if (ox0 && fwNeed('ox')) sec += ' · 첫 문제는 같이'; else if (fl0 && fwNeed('flash')) sec = '처음은 같이 풉니다 · 시간제한 없음';
        box.innerHTML = '<div class="mgc"><div class="mgt">' + tag + ' · ' + sec + '</div><div class="mgpk">어느 단원으로 할까요?</div><div class="mgsc">' + pickHtml(cur0, MG.unit(rec0) ? rec0 : null, isPop ? popHas : null) + '</div><button class="btn y" id="mggo" style="width:100%;margin-top:12px">' + (isPop ? '이 단원으로' : '시작') + '</button></div>';
        pickBind(box, function (v) { cur0 = v; drawPick(); });
        $('#mggo', box).onclick = function (e) { e.stopPropagation(); SND.sfx('tap'); S.mgs = cur0 === rec0 ? '' : cur0; save(); var l2 = {}, k2; for (k2 in l) l2[k2] = l[k2]; l2.u0 = rec0; l2.u = cur0; l2.go = 1; l2.ox0 = ox0; l2.fl0 = fl0; box.remove(); mini(l2, done); };
      };
      drawPick(); tellSoon('pick', box, 400); return;
    }
    if (l.game === 'pop') {
      /* 조건은 나오는 자리마다 정해져 있다(POPS). 방울에는 수나 짧은 식이 실리고, 눌러야 할 것과 아닌 것이 반반으로 나온다. 방울끼리는 겹치지 않게 놓는다. */
      var rule = popRule(l), score = 0, miss = 0, wide = !!rule.w, T = Math.round((wide ? 20 : 18) * ease(l.u, 1.4)), need = wide ? 4 : 5, t0 = Date.now(), live = false, lastP = [], wr = [];
      box.innerHTML = '<div class="mgc"><div class="mgt">' + tag + ' · ' + T + '초</div><div class="mgq"><b>' + MX.html(rule.t) + '</b>만 눌러라. 아닌 것을 누르면 감점.</div><div class="timer" style="margin:8px 0"><i id="mgbar" style="width:100%"></i></div><div class="mgfield" id="mgf"><div class="mgst"><button class="btn y" id="mggo">시작</button></div></div><div class="small" id="mgs">0개</div></div>';
      var f = $('#mgf', box);
      /* 조건을 읽을 시간을 준다: 「시작」을 누른 뒤부터 시계가 가고 방울이 나온다(다시 도전할 때도 같다) */
      $('#mggo', box).onclick = function (e) { e.stopPropagation(); this.parentNode.remove(); SND.sfx('start'); t0 = Date.now(); live = true; };
      if (DEV) window.__pop = function () { return { n: rule.n, score: score, miss: miss, need: need, T: T, live: live, ready: !!$('#mggo', box) }; };
      var spawn = setInterval(function () {
        if (!live || HELP) return; var good = Math.random() < .5, it, onNow = [].map.call(f.children, function (o) { return o.dataset.x ? null : o._it; });
        /* 화면에 떠 있는 것과 방금 나온 셋은 다시 내지 않는다. 그쪽 묶음이 다 떠 있으면 반대쪽에서 낸다. */
        var pickFrom = function (pool, strict) { var c = pool.filter(function (q) { return onNow.indexOf(q) < 0 && (!strict || lastP.indexOf(q) < 0); }); return c.length ? c[Math.floor(Math.random() * c.length)] : null; };
        it = pickFrom(good ? rule.g : rule.b, 1); if (it == null) it = pickFrom(good ? rule.g : rule.b, 0);
        if (it == null) { good = !good; it = pickFrom(good ? rule.g : rule.b, 0); }
        if (it == null) return;
        var b = document.createElement('button'); b.className = 'bub' + (wide ? ' wd' : ''); b.innerHTML = popLab(it instanceof Array ? it[0] : it); if (rule.fs) b.style.fontSize = rule.fs + 'px';
        if (DEV) b.dataset.ok = good ? 1 : 0;
        b._it = it; b.style.visibility = 'hidden'; f.appendChild(b);
        var fw = f.clientWidth, fh = f.clientHeight, bw = b.offsetWidth, bh = b.offsetHeight, x, y, n = 0, hit;
        do {
          x = 6 + Math.random() * Math.max(1, fw - bw - 12); y = 6 + Math.random() * Math.max(1, fh - bh - 12);
          hit = [].some.call(f.children, function (o) { return o !== b && x < o.offsetLeft + o.offsetWidth + 4 && o.offsetLeft < x + bw + 4 && y < o.offsetTop + o.offsetHeight + 4 && o.offsetTop < y + bh + 4; });
        } while (hit && ++n < 40);
        if (hit) { b.remove(); return; }   /* 놓을 자리가 없으면 이번에는 내지 않는다(작은 화면에서 방울끼리 겹치면 엉뚱한 것이 눌린다) */
        lastP.push(it); if (lastP.length > 3) lastP.shift();
        b.style.left = x + 'px'; b.style.top = y + 'px'; b.style.visibility = '';
        b.onclick = function () { if (!live || b.dataset.x) return; b.dataset.x = 1; if (good) { score++; b.classList.add('yes'); SND.sfx('ok'); } else { miss++; b.classList.add('no'); SND.sfx('bad'); wr.push(it); } $('#mgs', box).textContent = (score - miss) + '개'; setTimeout(function () { b.remove(); }, 250); };
        setTimeout(function () { if (!b.dataset.x) b.remove(); }, wide ? 4700 : 3700);
      }, wide ? 1040 : 850);
      var tick = setInterval(function () {
        if (!live) return;
        if (HELP) { t0 += 100; return; }
        var r = 1 - (Date.now() - t0) / 1000 / T; var bar = $('#mgbar', box); if (bar) bar.style.width = Math.max(0, r * 100) + '%';
        if (r <= 0) { live = false; clearInterval(tick); clearInterval(spawn); var net = score - miss; close(net >= need, net + '개 포착', null, popWhy(rule, wr, net >= need)); }
      }, 100);
    } else if (l.game === 'ox') {
      /* 한눈에 가릴 수 있는 주장 넷(개념 · 값 · 크기 비교). 받아치기 카드에서 뽑는다. 틀리게 가린 것은 끝에 풀이와 함께 보여 주고 「덮어 둔 문제」로 남긴다. */
      var cls = l.ox0 || oxDraw(l.u), round = 0, got = 0, N = cls.length, T2 = oxSec(l.u, cls), t1 = Date.now(), live2 = true, busy = false, wrongs = [], fwx = fwNeed('ox');
      box.innerHTML = '<div class="mgc"><div class="mgt">' + tag + ' · 4문제 ' + T2 + '초</div><div class="timer" style="margin:8px 0"><i id="mgbar" style="width:100%"></i></div><div id="mgb"></div></div>';
      var endOx = function (msg) { live2 = false; clearInterval(tk); close(got >= 3, msg, null, missList(wrongs, '틀리게 가린 것')); };
      var ask = function () {
        var cl = cls[round]; busy = false;
        $('#mgb', box).innerHTML = '<div class="small">' + (round + 1) + ' / ' + N + '</div><div class="mgcd" id="mgcd">' + cl.html + '</div><div class="mgq">맞는 말일까?</div><div class="row" style="margin-top:10px"><button class="btn mgo" data-v="1">O</button><button class="btn mgo" data-v="0">X</button></div>';
        fight().fitCard($('#mgcd', box));
        var lead = fwx && round === 0;
        if (lead) {
          var c0 = cl.card, fact = c0.k === 'v' ? '바른 값은 ' + MX.ans(c0.a) + '. ' : c0.k === 'c' ? '바른 기호는 ' + esc(c0.rel) + '. ' : '';
          $('#mgcd', box).insertAdjacentHTML('afterend', '<div class="mgwhy fwy">' + (c0.why ? MX.html(PW(c0.why)) + '<br>' : '') + fact + '그래서 이 말은 <b>' + (cl.ok ? '맞다 → O' : '틀리다 → X') + '</b><br>반짝이는 쪽을 누르면 시간이 가기 시작한다.</div>');
          $('#mgb .mgo[data-v="' + (cl.ok ? 1 : 0) + '"]', box).classList.add('nx'); MX.fit($('#mgb', box));
        }
        if (DEV) window.__claim = function () { return { ok: cl.ok, gid: cl.card.gid, k: cl.card.k, round: round, got: got }; };
        $('#mgb', box).querySelectorAll('.mgo').forEach(function (b) { b.onclick = function () {
          if (!live2 || busy) return; if (lead && (b.dataset.v === '1') !== cl.ok) return; if (lead) { fwDone('ox'); t1 = Date.now(); } busy = true; var ok = (b.dataset.v === '1') === cl.ok; if (ok) { got++; SND.sfx('ok'); } else { SND.sfx('bad'); wrongs.push(cl.card); waveLand(cl.card); $('#mgcd', box).classList.add('no'); }
          b.classList.add(ok ? 'good' : 'badc'); round++;
          setTimeout(function () { if (!live2) return; if (round >= N) endOx(N + '문제 중 ' + got + '개를 바르게 가렸다'); else ask(); }, ok ? 380 : 650);
        }; });
      };
      var tk = setInterval(function () { if (HELP || (fwx && round === 0)) { t1 += 100; return; } var r = 1 - (Date.now() - t1) / 1000 / T2; var bar = $('#mgbar', box); if (bar) bar.style.width = Math.max(0, r * 100) + '%'; if (r <= 0 && live2) endOx('시간 끝 · ' + got + '개를 바르게 가렸다'); }, 100);
      ask();
    } else if (!l.sec && !noWave()) {
      /* 한 문제 승부: 한 번에 답이 나오는 식 하나를 자판으로 답한다. 틀리면 그 종류가 「덮어 둔 문제」로 남는다. */
      var fc = l.fl0 || flDraw(l.u), T4 = flSec(l.u, fc), t4 = Date.now(), over4 = false, left4 = 2, F4 = fight(), fw4 = fwNeed('flash'), fk4 = fw4 ? MX.padKeys(fc.a, 'F') : null, fp4 = 0;
      var keys4 = [['7'], ['8'], ['9'], ['⌫'], ['4'], ['5'], ['6'], ['−'], ['1'], ['2'], ['3'], ['F', '분수'], ['0'], ['.']];
      box.innerHTML = '<div class="mgc"><div class="mgt">' + tag + ' · ' + (fw4 ? '처음은 같이 풉니다' : T4 + '초 · 기회 2번') + '</div><div class="timer" style="margin:8px 0' + (fw4 ? ';visibility:hidden' : '') + '"><i id="mgbar" style="width:100%"></i></div><div class="mgcd" id="mgcd">' + F4.cardHtml(fc) + '</div>' +
        (fw4 ? '<div class="mgwhy fwy" id="mgfw">' + (fc.why ? MX.html(PW(fc.why)) + '<br>' : '') + '답은 <b>' + MX.ans(fc.a) + '</b>. 반짝이는 단추를 차례로 누르고 「답하기」.</div>' : '') + '<div class="ansrow" style="margin:8px 0 0"><div class="ans" id="mgans"></div><div class="tries" id="mgtr">기회 2</div></div>' +
        '<div class="pad wvpad" id="mgpad" style="padding:8px 0 0">' + keys4.map(function (k) { return '<button data-k="' + k[0] + '"' + (k[1] ? ' class="wd"' : '') + '>' + (k[1] || k[0]) + '</button>'; }).join('') + '<button class="sub" data-k="OK">답하기</button></div></div>';
      F4.fitCard($('#mgcd', box));
      if (fw4) { MX.fit($('#mgfw', box)); $('#mgtr', box).style.visibility = 'hidden'; fwMark($('#mgpad', box), fk4.length ? fk4[0] : 'OK'); }
      var ans4 = $('#mgans', box), fl4 = MX.field(ans4);
      if (DEV) window.__ans = function () { return MX.keysOf(fc.a); };
      var end4 = function (ok) {
        if (over4) return; over4 = true; clearInterval(tk4); document.removeEventListener('keydown', key4);
        if (ok) { SND.sfx('ok'); ans4.style.borderColor = 'var(--good)'; if (fw4) { fwDone('flash'); fwMark($('#mgpad', box), ''); } }
        else { waveLand(fc); var cdb = $('#mgcd', box); cdb.classList.add('no'); cdb.innerHTML = F4.cardHtml(fc, true) + (fc.why ? '<div class="mgwhy">' + MX.html(PW(fc.why)) + '</div>' : ''); F4.fitCard(cdb); }
        setTimeout(function () { close(ok, ok ? '정답' : '정답은', fc.a, ok ? '' : missList([fc])); }, ok ? 500 : 1900);
      };
      var press4 = function (k) {
        if (over4) return;
        if (fw4) { if (k !== (fp4 < fk4.length ? fk4[fp4] : 'OK')) { fwNo($('#mgpad', box)); return; } fp4++; fwMark($('#mgpad', box), fp4 < fk4.length ? fk4[fp4] : fp4 === fk4.length ? 'OK' : ''); }
        SND.sfx('key', .92 + Math.random() * .2);
        if (k === 'F') { if (fl4.press('F') === false) fl4.press('N'); return; }
        if (k !== 'OK') { fl4.press(k); return; }
        var tree = fl4.tree(); if (!tree.length || !MG.val(tree)) { ans4.classList.add('bad'); setTimeout(function () { ans4.classList.remove('bad'); }, 300); return; }
        if (MG.same(tree, fc.a)) return end4(true);
        if (fw4) { fl4.clear(); fp4 = 0; fwMark($('#mgpad', box), fk4.length ? fk4[0] : 'OK'); return; }
        left4--; SND.sfx('bad'); ans4.classList.add('bad'); setTimeout(function () { ans4.classList.remove('bad'); }, 300); $('#mgtr', box).textContent = '기회 ' + left4; fl4.clear();
        if (left4 <= 0) end4(false);
      };
      var key4 = function (e) { if (HELP) return; if (over4 || !box.isConnected) { document.removeEventListener('keydown', key4); return; } if (/^[0-9.]$/.test(e.key)) press4(e.key); else if (e.key === '/') press4('F'); else if (e.key === '-') press4('−'); else if (e.key === 'Backspace') press4('⌫'); else if (e.key === 'Enter') { e.preventDefault(); press4('OK'); } };
      document.addEventListener('keydown', key4);
      box.querySelectorAll('#mgpad button').forEach(function (b) { b.onclick = function () { press4(b.dataset.k); }; }); tellSoon('pad', box, 350);
      var tk4 = setInterval(function () { if (!box.isConnected) { clearInterval(tk4); document.removeEventListener('keydown', key4); return; } if (HELP || fw4) { t4 += 100; return; } var r = 1 - (Date.now() - t4) / 1000 / T4; var bar = $('#mgbar', box); if (bar) bar.style.width = Math.max(0, r * 100) + '%'; if (r <= 0) end4(false); }, 100);
    } else {
      var fw5 = !!l.fw, q2 = fw5 ? fwQ() : MG.gen(l.u, 1, 2), T3 = Math.round((l.sec || 25) * ease(l.u, 1.5)), t2 = Date.now(), over = false;
      box.innerHTML = '<div class="mgc" style="padding-bottom:4px"><div class="mgt">' + tag + ' · ' + (fw5 ? '시간제한 없음' : T3 + '초 · 기회 2번') + '</div><div class="timer" style="margin:8px 0' + (fw5 ? ';display:none' : '') + '"><i id="mgbar" style="width:100%"></i></div><div id="mgsheet" style="display:flex;flex-direction:column"></div></div>';
      var fin = function (ok) { if (over) return; over = true; clearInterval(tk3); if (!fw5) master(q2.u, ok); setTimeout(function () { close(ok, ok ? '정답' : '정답은', q2.a); }, ok ? 500 : 1400); };
      var sh = sheet($('#mgsheet', box), q2, { tries: 2, hint: false, follow: fw5, tag: fw5 ? '쪽지 시험 · 마지막 문제' : '', onSubmit: function (ok, h, more) { if (ok) fin(true); else if (!more) { addWrong(q2); fin(false); } } });
      var tk3 = setInterval(function () { if (HELP || fw5) { t2 += 100; return; } var r = 1 - (Date.now() - t2) / 1000 / T3; var bar = $('#mgbar', box); if (bar) bar.style.width = Math.max(0, r * 100) + '%'; if (r <= 0) { sh.sol(); fin(false); } }, 100);
    }
  }

  // ════════ 개념 ════════
  var CN = window.CONCEPTS || {}, HELP = false;
  function PW(s) { return MX.pol ? MX.pol(s, true) : s; }   // 설명 글의 끝말을 존댓말로
  Object.keys(CN).forEach(function (u) { var c = CN[u]; if (c.key) c.key = c.key.map(PW); Object.keys(c.types || {}).forEach(function (k) { var t = c.types[k]; if (t.how) t.how = t.how.map(PW); if (t.note) t.note = PW(t.note); }); });
  /* 문제 글 + (있으면) 그래프 */
  function QH(q) { var f = q && q.g && MG.fig ? MG.fig(q.g) : ''; return MX.html(q.q) + (f ? '<div class="qfig">' + f + '</div>' : ''); }
  function typeOf(q) { var u = CN[q.u], k = (q.gid || '').split('.')[1]; return u && u.types[k] ? u.types[k] : null; }
  /* 유형에 덧붙이는 한 줄(concepts.js 의 note): 푸는 차례가 아닌 말이라 번호 없이 단계 아래에 따로 보인다 */
  function noteHtml(t) { return t && t.note ? '<p class="cn-note" style="margin:2px 0 10px 20px;font-size:13px;line-height:1.75;color:var(--dim)">' + MX.html(t.note) + '</p>' : ''; }
  /* 문제를 풀다가 여는 창의 「핵심 개념」: 단원의 것을 다 늘어놓지 않고 그 식·그 유형에 쓰이는 것만 고른다(js/cpick.js).
     (2026-12-30 "전투 때 핵심개념 보여주는 건 문제 풀이에 쓰이는 진짜 핵심개념만 보여줘. 안헷갈리게.") 짝이 없으면 이 칸은 나오지 않는다. */
  function keysFor(uid, kind, id) { var u = CN[uid], P = window.CPICK, a = P && P[kind] ? P[kind][id] : null; return u && a ? a.map(function (i) { return u.key[i]; }).filter(Boolean) : null; }
  function keyHtml(ks) { return ks && ks.length ? '<div class="cn-h">핵심 개념</div><ul class="cn-key">' + ks.map(function (s) { return '<li>' + MX.html(s) + '</li>'; }).join('') + '</ul>' : ''; }
  function conceptHtml(uid, onlyType, gid) {
    var u = CN[uid]; if (!u) return '';
    var ks = onlyType && gid ? keysFor(uid, 'type', gid) : null;      // 유형을 모르는 문제(기출 등)는 단원의 핵심 개념을 그대로 보인다
    return (onlyType ? '<div class="cn-h">이 유형 푸는 방법 · ' + MX.html(onlyType.n) + '</div><ol class="cn-how">' + onlyType.how.map(function (s) { return '<li>' + MX.html(s) + '</li>'; }).join('') + '</ol>' + noteHtml(onlyType) : '') +
      keyHtml(ks || u.key);
  }
  function conceptModal(q) {
    HELP = true; SND.sfx('hint');
    var un = MG.unit(q.u), k = (q.gid || '').split('.')[1], ti = LN && k ? LN.topicOf(q.u, k) : -1, T = ti >= 0 ? lnTopics(q.u)[ti] : null, gist = T ? LN.gist(q.u, ti, k) : '';
    modal('<div class="small">' + esc(un.s) + '</div><h2 style="margin:2px 0 8px">' + esc(un.n) + '</h2><div class="cn-scroll">' + (gist ? '<div class="cn-h">바탕 개념 · ' + esc(T.n) + '</div>' + gist : '') + conceptHtml(q.u, typeOf(q), q.gid) + '</div><p class="small" style="margin:8px 0">보는 동안 시간은 멈춥니다.</p><button class="btn y" id="cnok" style="width:100%">문제로 돌아가기</button>',
      function (m) { m.classList.add('tall'); MX.fit(m); $('#cnok', m).onclick = function () { m.remove(); HELP = false; }; });
    if (!S.read) S.read = {}; S.read[q.u] = 1;
  }

  // ── 그림으로 배우기 ──
  /* 글과 그림은 lessons.js, 카드를 그리는 틀은 learn.js. 여기서는 화면과 기록만 맡는다.
     기록 S.ln: '단원.주제' → 1 끝까지 읽음 · 2 확인 문제 통과(둘 다면 3), '단원' → 1 그 단원을 다 익혀 덤을 받음.
     얻는 것: 주제를 끝까지 읽으면 분필 LNR, 확인 문제를 통과하면 LNC, 한 단원의 주제를 모두 익히면 LNU. 인연은 오르지 않는다. */
  var LN = window.LEARN || null, LNR = 1, LNC = 2, LNU = 5, zFrom = null;      // zFrom: 「먼저 알아 둘 것」에서 기초 다지기로 건너왔을 때 돌아갈 단원
  function zBack(uid) { var o = zFrom; if (o && /^Z/.test(uid)) { zFrom = null; conceptUnit(o); return true; } return false; }
  /* 「먼저 알아 둘 것」의 낱말이 가리키는 기초 주제(concepts_z.js 의 ZLINK). 그 단원 자신의 주제이거나 없는 주제면 null */
  function zLink(uid, title) { var k = (window.ZLINK || {})[title], p = k ? k.split('.') : null, ts = p ? lnTopics(p[0]) : [], i; if (!p || p[0] === uid) return null; for (i = 0; i < ts.length; i++) if (ts[i].id === p[1]) return { u: p[0], i: i, n: ts[i].n }; return null; }
  function lnTopics(uid) { return LN && LN.U[uid] ? LN.U[uid] : []; }
  function lnKey(uid, T) { return uid + '.' + T.id; }
  function lnBits(uid, T) { return (S.ln && S.ln[lnKey(uid, T)]) || 0; }
  function lnSet(uid, T, bit) { if (!S.ln) S.ln = {}; var k = lnKey(uid, T), v = S.ln[k] || 0; if (v & bit) return false; S.ln[k] = v | bit; return true; }
  function lnHasChk(T) { return !!(T.chk && T.chk.length); }
  function lnOk(uid, T) { var b = lnBits(uid, T); return (b & 1) && ((b & 2) || !lnHasChk(T)); }
  function lnCount(uid) { var ts = lnTopics(uid), n = 0; ts.forEach(function (T) { if (lnOk(uid, T)) n++; }); return n; }
  /* 다음에 볼 주제: 아직 안 읽은 첫 주제, 다 읽었으면 확인 문제가 남은 첫 주제, 없으면 −1 */
  function lnNext(uid) { var ts = lnTopics(uid), i; for (i = 0; i < ts.length; i++) if (!(lnBits(uid, ts[i]) & 1)) return i; for (i = 0; i < ts.length; i++) if (!lnOk(uid, ts[i])) return i; return -1; }
  function lnDots(uid) { return '<span class="ldots">' + lnTopics(uid).map(function (T) { var b = lnBits(uid, T); return '<i class="' + (lnOk(uid, T) ? 'ok' : b & 1 ? 'rd' : '') + '"></i>'; }).join('') + '</span>'; }
  /* 단원을 다 익혔으면 덤을 한 번 준다. 준 분필(없으면 0)을 돌려준다. */
  function lnUnitBonus(uid) { var ts = lnTopics(uid); if (!ts.length || S.ln[uid] || lnCount(uid) < ts.length) return 0; S.ln[uid] = 1; addChalk(LNU); return LNU; }
  function conceptPage() {
    zFrom = null;
    var subs = ['대수', '미적분Ⅰ', '확률과 통계']; if (!S.read) S.read = {};
    /* 기초 다지기(중학 수학 · 공통수학1 · 공통수학2): 카드는 lessons_z.js, 개념 노트는 concepts_z.js. 일반 전투·러시에는 나오지 않는다 */
    var zall = (MG.ZUNITS || []).filter(function (u) { return CN[u.id] && lnTopics(u.id).length; }), zs = zall.filter(function (u) { return u.s === '기초'; }), xs = zall.filter(function (u) { return u.s === '심화'; });
    var zrow = function (u) { return '<button class="btn lu" data-u="' + u.id + '"><span class="nm">' + esc(u.n) + lnDots(u.id) + '</span><span class="small">그림 ' + lnCount(u.id) + '/' + lnTopics(u.id).length + ' ▶</span></button>'; };
    /* 심화 · 실전(2026-12-30 민우 "심화 공부를 하고 싶은 애들한테는 … 실제 모의고사나 수능현장 등에서 유용하게 … 사고의 흐름을 알 수 있도록"): 카드는 lessons_z.js 의 X 단원. 전투에는 나오지 않는다 */
    var xb = xs.length ? '<div class="subh" data-g="x">심화 · 실전 <span class="small">모의고사와 수능에서 쓰는 생각</span></div><div class="lus" data-g="x">' + xs.map(zrow).join('') + '</div>' : '';
    var zb = zs.length ? '<div class="subh" data-g="z">기초 다지기 <span class="small">처음부터 다시 보고 싶을 때</span></div><div class="lus" data-g="z">' + zs.map(zrow).join('') + '</div>' : '';
    var body = zb + subs.map(function (s, si) { return '<div class="subh">' + s + '</div><div class="lus" data-g="s' + si + '">' + MG.UNITS.filter(function (u) { return u.s === s; }).map(function (u) {
        var n = lnTopics(u.id).length, m = S.mastery[u.id];
        return '<button class="btn lu" data-u="' + u.id + '"><span class="nm">' + esc(u.n) + (n ? lnDots(u.id) : '') + '</span><span class="small">' + (n ? '그림 ' + lnCount(u.id) + '/' + n : m && m.tot ? '정답률 ' + Math.round(m.ok / m.tot * 100) + '%' : '유형 ' + MG.G[u.id].length + '개') + ' ▶</span></button>'; }).join('') + '</div>'; }).join('') + xb + '<div style="height:18px"></div>';
    var el = page('개념 공부', body);
    el.querySelectorAll('[data-u]').forEach(function (b) { b.onclick = function () { SND.sfx('tap'); conceptUnit(b.dataset.u); }; });
    tellSoon('learn', el, 400);   // 처음 연 개념 공부 탭에서 한 번(2027-01-01 민우 "개념 공부 탭 클릭하면 처음 시작할 때 설명해주는 것 처럼 설명박스로")
  }
  /* 단원 화면: 그림으로 배우기(주제 목록) · 유형별 문제 풀이 · 핵심 공식. open 은 펼쳐 둘 유형 */
  function conceptUnit(uid, open) {
    var un = MG.unit(uid), u = CN[uid], ts = lnTopics(uid), nx = lnNext(uid), isX = /^X/.test(uid), isZ = isX || /^Z/.test(uid), gs = MG.G[uid] || []; if (!S.read) S.read = {};
    if (!S.read[uid]) { S.read[uid] = 1; if (!ts.length) { addChalk(3); toast('새 단원 개념 읽기 · 분필 +3'); } save(); }
    var body = '<div class="lu-hd"><div class="small">' + esc(isX ? '심화 · 실전' : isZ ? '기초 다지기' : un.s) + '</div><h2>' + esc(un.n) + '</h2></div>';
    /* 먼저 알아 둘 것(prereq.js): 이 단원의 카드가 풀이 없이 쓰는 앞 내용. 접혀 있고, 그 과목을 「차근차근」으로 고른 학생에게는 이 단원의 카드를 읽기 시작하기 전까지 펼쳐 둔다(읽기 시작한 뒤에도 펼쳐 있으면 주제 목록이 화면 아래로 밀린다) */
    var pre = (window.PREREQ || {})[uid], pon = lvAt(uid) === 1 && !ts.some(function (T) { return lnBits(uid, T) & 1; });
    if (pre && pre.length) body += '<div class="ltys lpre"><div class="lty' + (pon ? ' on' : '') + '"><button class="lty-h"><span class="nm">먼저 알아 둘 것<small>앞에서 배운 내용 ' + pre.length + '가지</small></span><span class="ar"></span></button><div class="lty-b"' + (pon ? '' : ' hidden') + '><ul class="cn-key">' + pre.map(function (x) { var z = zLink(uid, x[0]); return '<li><b>' + esc(x[0]) + '</b> ' + MX.html(PW(x[1])) + (z ? '<button class="lnk lty-go lpz" data-zu="' + z.u + '" data-zi="' + z.i + '">기초 다지기 · ' + esc(z.n) + ' ▶</button>' : '') + '</li>'; }).join('') + '</ul></div></div></div>';
    if (ts.length) body += '<div class="subh">그림으로 배우기 <span class="small">' + lnCount(uid) + '/' + ts.length + '</span></div><div class="lts">' + ts.map(function (T, i) {
      var b = lnBits(uid, T), ok = lnOk(uid, T);
      return '<button class="lt' + (ok ? ' ok' : b & 1 ? ' rd' : '') + (i === nx ? ' nx' : '') + '" data-ti="' + i + '"><i>' + (i + 1) + '</i><span class="nm">' + esc(T.n) + '<small>' + esc(T.s) + '</small></span><span class="st">' + (ok ? '익힘' : b & 1 ? '확인 문제 남음' : '카드 ' + T.cards.length + '장') + '</span></button>'; }).join('') + '</div>';
    body += (gs.length ? '<div class="subh">유형별 문제 풀이</div>' : '') + '<div class="ltys">' + gs.map(function (g) {
      var k = g.id.split('.')[1], t = u.types[k] || { n: '이 유형', how: [] }, ti = LN ? LN.topicOf(uid, k) : -1;
      return '<div class="lty' + (open === k ? ' on' : '') + '" data-k="' + k + '"><button class="lty-h"><span class="lvl t' + g.t + '">' + TNAME[g.t] + '</span><span class="nm">' + MX.html(t.n) + '</span><span class="ar"></span></button><div class="lty-b"' + (open === k ? '' : ' hidden') + '><ol class="cn-how">' + t.how.map(function (s) { return '<li>' + MX.html(s) + '</li>'; }).join('') + '</ol>' + noteHtml(t) +
        (ti >= 0 ? '<button class="lnk lty-go" data-go="' + ti + '">바탕 개념 · ' + esc(ts[ti].n) + ' ▶</button>' : '') +
        '<div class="row"><button class="btn" data-ex="' + g.id + '">예제 따라 풀기</button><button class="btn y" data-try="' + g.id + '">직접 풀기</button></div><div class="cn-ex" id="ex-' + k + '"></div></div></div>'; }).join('') + '</div>' +
      '<div class="subh" data-g="k">' + (isX ? '한눈에 보기' : '핵심 공식') + '</div><div class="cn-card' + (isZ ? ' zk' : '') + '"><ul class="cn-key" style="margin-top:10px">' + u.key.map(function (s) { return '<li>' + MX.html(s) + '</li>'; }).join('') + '</ul></div>' +
      (isZ ? '<div style="height:20px"></div>' : '<div style="padding:6px 14px 20px"><button class="btn" id="cnb" style="width:100%">이 단원으로 전투 연습</button></div>');
    var el = page(un.n, body, function () { if (!zBack(uid)) conceptPage(); }); MX.fit(el); tellSoon('unit', el, 400);
    el.querySelectorAll('.lpz').forEach(function (b) { b.onclick = function () { SND.sfx('tap'); zFrom = uid; learnTopic(b.dataset.zu, +b.dataset.zi, 0); }; });
    el.querySelectorAll('[data-ti]').forEach(function (b) { b.onclick = function () { SND.sfx('tap'); learnTopic(uid, +b.dataset.ti, 0); }; });
    el.querySelectorAll('[data-go]').forEach(function (b) { b.onclick = function () { SND.sfx('tap'); learnTopic(uid, +b.dataset.go, 0); }; });
    el.querySelectorAll('.lty-h').forEach(function (b) { b.onclick = function () { var w = b.parentNode, bd = $('.lty-b', w); SND.sfx('tap'); bd.hidden = !bd.hidden; w.classList.toggle('on', !bd.hidden); if (!bd.hidden) MX.fit(bd); }; });
    /* 예제 따라 풀기: 문제를 보여 주고 풀이를 한 줄씩 연다 */
    el.querySelectorAll('[data-ex]').forEach(function (b) { b.onclick = function () {
      var q = MG.byId(b.dataset.ex), k = b.dataset.ex.split('.')[1], box = $('#ex-' + k, el), i = 0; SND.sfx('tap');
      box.innerHTML = '<div class="qcard" style="margin:10px 0 0">' + QH(q) + '</div><div class="sol" style="margin:8px 0 0" hidden><h4>풀이</h4>' + MX.sol(q.sol) + '<div class="sl lxa"><b>정답</b> ' + MX.ans(q.a) + '</div></div><button class="btn lxn">풀이 한 줄 보기</button>';
      var sol = $('.sol', box), ls = sol.querySelectorAll('.sl'), nb = $('.lxn', box); Array.prototype.forEach.call(ls, function (x) { x.hidden = true; });
      nb.onclick = function () { SND.sfx('tap'); sol.hidden = false; ls[i++].hidden = false; MX.fit(sol); if (i >= ls.length) nb.remove(); else nb.textContent = i === ls.length - 1 ? '정답 보기' : '다음 줄 보기 · ' + i + '/' + (ls.length - 1); };
      MX.fit(box); b.textContent = '다른 예제';
    }; });
    el.querySelectorAll('[data-try]').forEach(function (b) { b.onclick = function () { practice(b.dataset.try, uid); }; });
    if ($('#cnb')) $('#cnb').onclick = function () { freeGo('', uid, '단원 연습: ' + un.n); };
  }
  /* 한 주제를 카드 한 장씩 넘겨 본다. ci 가 카드 수와 같으면 마무리 장 */
  /* 따라 풀기 카드 아래와 마무리에서 바로 쓰는 예제·쉬운 문제 (2027-01-01 학생들: "예시도 1개 밖에 없음. 적용해서 풀 수 있는 쉬운 문제 있었으면").
     그 주제에 이어 둔 유형(ty·chk) 가운데 카드의 물음과 낱말이 가장 닮은 것을 고르고, 닮은 것이 없으면 가장 쉬운 유형을 쓴다. */
  function lnTypes(uid, T) { var gs = (MG.G[uid] || []).map(function (g) { return g.id.split('.')[1]; }), out = []; (T.ty || []).concat((T.chk || []).map(function (x) { return String(x).split('.')[1]; })).forEach(function (k) { if (gs.indexOf(k) >= 0 && out.indexOf(k) < 0) out.push(k); }); return out; }
  function lnBag(t) { var o = {}; (String(t || '').replace(/<[^>]+>/g, ' ').match(/[가-힣]{2,}|log|sin|cos|tan|lim|∫|Σ|√/g) || []).forEach(function (w) { o[w] = (o[w] || 0) + 1; }); return o; }
  function lnSim(a, b) { var d = 0, na = 0, nb = 0, k; for (k in a) { na += a[k] * a[k]; if (b[k]) d += a[k] * b[k]; } for (k in b) nb += b[k] * b[k]; return na && nb ? d / Math.sqrt(na * nb) : 0; }
  function lnTryType(uid, T, c) {
    if (c._try !== undefined) return c._try;
    var ks = lnTypes(uid, T), tr = {}, qb = lnBag(c.q), best = '', bs = 0, low = '', lt = 9;
    (MG.G[uid] || []).forEach(function (g) { tr[g.id.split('.')[1]] = g.t; });
    ks.forEach(function (k) { var o = {}, i, b, w, v; for (i = 0; i < 4; i++) { b = lnBag(MG.byId(uid + '.' + k).q); for (w in b) o[w] = (o[w] || 0) + b[w]; } v = lnSim(qb, o); if (v > bs) { bs = v; best = k; } if ((tr[k] || 5) < lt) { lt = tr[k] || 5; low = k; } });
    return (c._try = bs >= 0.45 ? best : low);
  }
  function lnExHtml(gid) { var q = MG.byId(gid); return '<div class="qcard" style="margin:10px 0 0">' + QH(q) + '</div><div class="sol" style="margin:8px 0 0"><h4>풀이 · 정답 ' + MX.ans(q.a) + '</h4>' + MX.sol(q.sol) + '</div>'; }
  function learnTopic(uid, ti, ci, opened) {
    var ts = lnTopics(uid), T = ts[ti]; if (!T) return conceptUnit(uid);
    var n = T.cards.length, at = Math.max(0, Math.min(n, Math.floor(ci) || 0)), W = null;
    var el = page(T.n, '', function () { if (!zBack(uid)) conceptUnit(uid); }), pg = $('#pg'), bar = document.createElement('div'), nav = document.createElement('div');
    el.setAttribute('data-t', '');   // 같은 제목의 다른 화면으로 여겨 스크롤 자리를 물려받지 않게
    bar.className = 'lrn-bar'; nav.className = 'lrn-nav'; el.insertBefore(bar, pg); el.appendChild(nav);
    function finHtml() {
      var b = lnBits(uid, T), g = LN.gist(uid, ti), nt = ts[ti + 1];
      var ks = lnTypes(uid, T), cu = CN[uid] || { types: {} };
      var more = ks.length ? '<div class="lc lc-more"><span class="lc-k">예제와 문제</span>' + ks.map(function (k) { var t = cu.types[k] || { n: '이 유형' }; return '<div class="lm"><div class="nm">' + MX.html(t.n) + '</div><div class="row"><button class="btn" data-mx="' + k + '">예제 보기</button><button class="btn y" data-mt="' + k + '">풀어 보기</button></div><div class="cn-ex"></div></div>'; }).join('') + '</div>' : '';
      return '<div class="lc lc-fin"><span class="lc-k">마무리</span><h3 class="lc-h">' + esc(T.n) + ' · 한 장 요약</h3></div>' + g + more +
        '<div class="lc lc-fin2">' + (lnHasChk(T) ? (b & 2 ? '<p class="lfin ok">확인 문제를 통과한 주제입니다.</p>' : '<p class="lfin">확인 문제 ' + T.chk.length + '개를 맞히면 이 주제를 익힌 것으로 적힙니다.</p>') : '') + (nt ? '<p class="lfin dim">다음 주제 · ' + esc(nt.n) + '</p>' : '') + '</div>';
    }
    function draw() {
      var fin = at >= n, c = T.cards[at];
      bar.innerHTML = T.cards.map(function (x, i) { return '<i class="' + (i < at ? 'd' : i === at ? 'c' : '') + '"></i>'; }).join('');
      W = null;
      if (fin) { pg.innerHTML = finHtml(); finBind(); }
      else { pg.innerHTML = LN.card(c); W = LN.wire(pg, c, { tap: function () { SND.sfx('tap'); }, fit: function (e) { MX.fit(e); } }); tryBox(c); if (opened) while (W.left()) W.step(); }
      opened = 0;
      MX.fit(pg); pg.scrollTop = 0; navDraw();
    }
    function exInto(box, gid, b) { SND.sfx('tap'); box.innerHTML = lnExHtml(gid); MX.fit(box); b.textContent = '다른 예제 보기'; }
    function finBind() {
      pg.querySelectorAll('[data-mx]').forEach(function (b) { b.onclick = function () { exInto($('.cn-ex', b.parentNode.parentNode), uid + '.' + b.dataset.mx, b); }; });
      pg.querySelectorAll('[data-mt]').forEach(function (b) { b.onclick = function () { SND.sfx('tap'); practice(uid + '.' + b.dataset.mt, uid, function () { learnTopic(uid, ti, n); }); }; });
    }
    function tryBox(c) {   // 따라 풀기의 풀이를 끝까지 본 뒤에 나타난다
      var k = c.k === 'walk' && c.q ? lnTryType(uid, T, c) : '', d, gid, here = at;
      if (!k) return;
      gid = uid + '.' + k; d = document.createElement('div'); d.className = 'lc-own'; d.hidden = true;
      d.innerHTML = '<p>같은 주제의 문제로 바로 확인합니다.</p><div class="row"><button class="btn" id="ltx">예제 하나 더</button><button class="btn y" id="ltt">바로 풀어 보기</button></div><div class="cn-ex"></div>';
      pg.appendChild(d);
      $('#ltx', d).onclick = function () { exInto($('.cn-ex', d), gid, this); };
      $('#ltt', d).onclick = function () { SND.sfx('tap'); practice(gid, uid, function () { learnTopic(uid, ti, here, 1); }); };
    }
    function navDraw() {
      var fin = at >= n, c = T.cards[at], left = W ? W.left() : 0, b = lnBits(uid, T), lab;
      var tb = $('.lc-own', pg); if (tb) tb.hidden = !!left;
      if (fin) lab = lnHasChk(T) && !(b & 2) ? '확인 문제 풀기 ▶' : ts[ti + 1] ? '다음 주제 ▶' : '단원으로 ▶';
      else lab = left ? '풀이 한 줄 보기 · ' + (c.steps.length - left + 1) + '/' + c.steps.length : at === n - 1 ? '마무리 ▶' : '다음 ▶';
      nav.innerHTML = '<button class="btn" id="lnp"' + (at === 0 ? ' disabled' : '') + '>◀ 이전</button><button class="btn y" id="lnn">' + lab + '</button>';
      $('#lnp', nav).onclick = function () { SND.sfx('tap'); if (at > 0) { at--; draw(); } };
      $('#lnn', nav).onclick = next;
    }
    function next() {
      var li, d, got;
      if (at < n && W && W.left()) { SND.sfx('tap'); li = W.step(); navDraw(); if (li) { d = li.getBoundingClientRect().bottom - pg.getBoundingClientRect().bottom + 12; if (!W.left()) { var a = $('.lc-a', pg); if (a) d = a.getBoundingClientRect().bottom - pg.getBoundingClientRect().bottom + 12; } if (d > 0) pg.scrollTop += d; } return; }
      if (at < n - 1) { SND.sfx('tap'); at++; draw(); return; }
      if (at === n - 1) {
        if (lnSet(uid, T, 1)) { addChalk(LNR); got = lnUnitBonus(uid); toast('「' + T.n + '」' + eul(T.n) + ' 끝까지 읽었다 · 분필 +' + LNR); if (got) toast('「' + MG.unit(uid).n + '」의 그림을 모두 익혔다 · 분필 +' + got); save(); SND.sfx('ok'); } else SND.sfx('tap');
        at = n; draw(); return;
      }
      SND.sfx('tap');
      if (lnHasChk(T) && !(lnBits(uid, T) & 2)) learnCheck(uid, ti); else if (ts[ti + 1]) learnTopic(uid, ti + 1, 0); else conceptUnit(uid);
    }
    draw();
  }
  /* 확인 문제: 그 주제의 쉬운 유형을 차례로 낸다. 세 번 안에 못 맞히면 풀이를 보고 숫자만 바꾼 문제로 다시 푼다. */
  function learnCheck(uid, ti) {
    var ts = lnTopics(uid), T = ts[ti], ids = (T && T.chk) || [], k = 0;
    if (!ids.length) return conceptUnit(uid);
    show('play');
    $('#play').innerHTML = '<div class="top"><button class="back" id="prb">◀ 개념</button><span id="lct"></span></div><div id="prbody" style="flex:1;display:flex;flex-direction:column;min-height:0;overflow-y:auto"></div>';
    $('#prb').onclick = function () { learnTopic(uid, ti, T.cards.length); };
    function pass() {
      var first = lnSet(uid, T, 2), got = 0, nt = ts[ti + 1]; if (first) { addChalk(LNC); got = lnUnitBonus(uid); } save(); SND.sfx('ok');
      modal('<h2>확인 문제 통과</h2><p style="line-height:1.7;margin:8px 0 4px;word-break:keep-all">「' + esc(T.n) + '」' + eul(T.n) + ' 익혔다.</p>' + (first ? '<div class="kv"><span>분필</span><b>+' + LNC + '</b></div>' : '') + (got ? '<div class="kv"><span style="word-break:keep-all;padding-right:10px">「' + esc(MG.unit(uid).n) + '」의 그림을 모두 익혔다</span><b>+' + got + '</b></div>' : '') +
        '<div class="row" style="margin-top:14px"><button class="btn" id="lcu" data-esc="1">단원으로</button>' + (nt ? '<button class="btn y" id="lcn">다음 주제 ▶</button>' : '') + '</div>',
        function (m) { $('#lcu', m).onclick = function () { m.remove(); conceptUnit(uid); }; if (nt) $('#lcn', m).onclick = function () { m.remove(); learnTopic(uid, ti + 1, 0); }; });
    }
    function ask() {
      if (k >= ids.length) return pass();
      var q = MG.byId(ids[k]);
      $('#lct').textContent = '확인 문제 ' + (k + 1) + '/' + ids.length + ' · 시간제한 없음';
      sheet($('#prbody'), q, { tries: 3, hint: true, tag: '확인 문제 · ' + T.n, onSubmit: function (ok, sh, more) {
        var c;
        if (ok) { k++; S.stat.solved++; master(q.u, true); mission('solve', 1); save(); sh.after(ask); c = $('#cont'); if (c) c.textContent = k >= ids.length ? '마치기 ▶' : '다음 문제 ▶'; }
        else if (!more) { master(q.u, false); addWrong(q); save(); sh.after(ask); c = $('#cont'); if (c) c.textContent = '숫자를 바꿔 다시 풀기 ▶'; }
      } });
    }
    ask();
  }
  function practice(gid, uid, back) {
    show('play'); var q = MG.byId(gid), n = 0;
    $('#play').innerHTML = '<div class="top"><button class="back" id="prb">◀ 개념</button><span>직접 풀기 · 시간제한 없음</span></div><div id="prbody" style="flex:1;display:flex;flex-direction:column;min-height:0;overflow-y:auto"></div>';
    $('#prb').onclick = back || function () { conceptUnit(uid, gid.split('.')[1]); };
    var ask = function () {
      q = MG.byId(gid);
      sheet($('#prbody'), q, { tries: 3, hint: true, onSubmit: function (ok, sh, more) {
        if (ok) { n++; S.stat.solved++; master(q.u, true); addChalk(1); mission('solve', 1); if (/^Z/.test(q.u) && S.ch <= 16 && gateLeft() > 0) { S.exg = [S.ch, Math.min(9, gateHave() + 1)]; if (!gateLeft()) toast('이야기를 이을 수 있다 · 학교 화면의 「이어서」'); } save(); sh.after(ask); var c = $('#cont'); if (c) c.textContent = '같은 유형 한 문제 더 ▶'; }
        else if (!more) { master(q.u, false); addWrong(q); save(); sh.after(ask); }
      } });
    };
    ask();
  }

  // ════════ 예제 풀이 ════════
  /* 써서 푸는 문제(생성기의 '계산' 단계)를 시간제한 없이 푸는 곳. 이야기 속 전투·승부·탑은 눈으로 푸는 문제만 내므로, 써야 풀리는 문제는 여기서 익힌다.
     도장: 힌트 없이 맞히면 그 유형에 하나(유형마다 EXTOP 개까지). S.ex[유형] = 도장 수.
     길목: 열네 장은 활동(5) 앞에서 한 문제, 센 전투(9) 앞에서 한 문제 더. 이번 장에서 그 장의 단원 예제를 맞힌 수 S.exg = [장, 개수]로 센다(힌트를 봐도 센다).
           라이벌 장과 마지막 장은 전투 앞에서 한 문제(아무 단원). 미리 풀어 두었으면 길목에서 멈추지 않는다.
     얻는 것: 분필, 그 단원 사람의 인연, 도장 EXOUT 개에 그 사람의 셋째 옷, 단원의 도장을 다 모으면 분필 EXALL. */
  var EXTOP = 3, EXOUT = 6, EXALL = 40, GATE = { 5: 1, 9: 2 }, GATEN = 2;   // GATEN: 한 장의 길목 예제 수(이야기 몫의 인연이 붙는다)
  /* 도장 보상: 한 단원에서 도장 EXGIFT 개를 모을 때마다 분필 EXGC 와 그 단원 사람의 인연 EXGB(만난 사람일 때). 주인이 없는 단원은 분필 EXGC0. S.exm[단원] = 받은 횟수 */
  var EXGIFT = 3, EXGC = 15, EXGB = 3, EXGC0 = 25;
  function exGiftGot(u) { return Math.max(0, Math.floor((S.exm && S.exm[u]) || 0)); }
  function exGiftRow(u) { var tot = Math.floor(exMax(u) / EXGIFT), got = Math.min(tot, exGiftGot(u)), h = ''; for (var i = 0; i < tot; i++) h += '<i' + (i < got ? ' class="on"' : '') + '></i>'; return '<div class="exg"><span>보상</span>' + h + '</div>'; }
  function grantExGifts(quiet) {
    var ch = 0, n = 0; if (!S.exm) S.exm = {};
    MG.UNITS.forEach(function (un) {
      var u = un.id, have = exGiftGot(u), can = Math.floor(exStamps(u) / EXGIFT), ow = exOwner(u), c1;
      for (; have < can; have++) { c1 = ow ? EXGC : EXGC0; addChalk(c1); ch += c1; n++; if (ow) addBond(ow, EXGB, quiet); S.exm[u] = have + 1; }
    });
    if (n) { var msg = (quiet ? '모아 둔 도장의 보상' : '도장 보상') + ' · 분필 +' + ch; if (quiet) setTimeout(function () { toast(msg); }, 1200); else toast(msg); }
    return n > 0;
  }
  function exTypes(u) { return (MG.G[u] || []).filter(function (x) { return x.t === 3; }); }
  function exGot(gid) { return Math.max(0, Math.min(EXTOP, Math.floor((S.ex && S.ex[gid]) || 0))); }
  function exStamps(u) { var n = 0; exTypes(u).forEach(function (x) { n += exGot(x.id); }); return n; }
  function exMax(u) { return exTypes(u).length * EXTOP; }
  function exAll() { var n = 0; MG.UNITS.forEach(function (u) { n += exStamps(u.id); }); return n; }
  function exOwner(u) { if (REC.rival === u) return rival(); for (var i = 0; i < D.chars.length; i++) if (REC[D.chars[i].id] === u) return D.chars[i].id; return ''; }
  function exName(x) { var k = x.id.split('.')[1], t = CN[x.u] && CN[x.u].types[k]; return t ? t.n : '이 유형'; }
  function exDots(c) { return '<span class="stp">' + [0, 1, 2].map(function (i) { return '<i' + (i < c ? ' class="on"' : '') + '></i>'; }).join('') + '</span>'; }
  /* 셋째 옷을 줄 때가 됐는가: 도장 EXOUT 개. 다만 장이 열리기 전에 도장을 다 모아 두었어도, 그 장에서 그 단원의 예제를 한 문제는 맞혀야 준다(장을 마친 사람은 도장만 보면 된다).
     장이 막 시작했는데 옷장에 옷이 걸려 있으면 어디서 난 옷인지 알 수 없다("강나래 챕터가 막 시작했는데 옷장에 다른 옷이 있었어", 2026-12-27). */
  function exReady(id) { var c = charById(id); return !!(c && c.ch && REC[id]) && exStamps(REC[id]) >= EXOUT && (cleared(id) || (c.ch === S.ch && gateHave() > 0)); }
  function grantExOutfits(quiet) { var n = 0; D.chars.forEach(function (c) { if (exReady(c.id) && giveOutfit(c.id, 3, quiet)) n++; }); return n > 0; }
  /* 아직 장을 마치지 않은 사람의 옷장에 조건을 채우지 않은 옷이 걸려 있으면 거둔다(예전 판이 장이 열릴 때 저절로 준 셋째 옷, 더 예전에 분필로 아무나 한 벌씩 주던 넷째 옷).
     조건을 채우면 그때 다시 준다. 장을 마친 사람의 옷은 건드리지 않는다. */
  function pruneOutfits() {
    var n = 0; if (S.cleared) return false;
    D.chars.forEach(function (c) {
      var id = c.id, kc, k, ok; if (cleared(id) || !OUT[id]) return; kc = kcount(id);
      for (k = 1; k <= 6; k++) {
        if (!owns(id, k)) continue;
        ok = k === 3 ? exReady(id) : k === 5 ? kc[0] >= KNEED[0] : k === 6 ? kc[1] >= KNEED[1] : k === 1 ? false : BSTEPS.some(function (st) { return st.k === 'scene' && st.wear === k && sceneGot(id, st.i); });
        if (ok) continue;
        delete S.owned[id + '_' + k]; if (S.wear[id] === k) delete S.wear[id]; if (S.cl[id]) delete S.fresh[id]; n++;
      }
    });
    return n > 0;
  }
  /* 장면을 보면 받는 옷(인연 80의 둘째 옷, 160의 넷째 옷): 기준이 바뀌기 전에 그 장면을 이미 본 사람이 옷을 못 받은 채로 남지 않게 한다 */
  function grantSceneOutfits() { var n = 0; BSTEPS.forEach(function (st, i) { if (st.k !== 'scene' || !st.wear) return; D.chars.forEach(function (c) { if (sceneGot(c.id, st.i) && stepWear(c.id, i) >= 0 && giveOutfit(c.id, st.wear, true)) n++; }); }); return n > 0; }
  /* 길목은 어느 단원의 예제로도 넘는다. 그 장의 단원은 추천일 뿐이다(2027-01-02 민우: "어느 단원을 배우고 있든 게임스토리를 진행할 수 있도록 해."). 기초 다지기의 「직접 풀기」도 센다(practice). */
  function gateRec() { return S.ch <= 14 ? REC[chapterChar(S.ch).id] : ''; }
  function gateNeed() { if (S.cleared || S.ch > 16) return 0; return S.ch <= 14 ? (GATE[S.node] || 0) : S.ch === 15 ? (S.node === 3 ? 1 : 0) : S.node === 1 ? 1 : 0; }
  function gateHave() { return S.exg && S.exg[0] === S.ch ? S.exg[1] : 0; }
  function gateLeft() { return Math.max(0, gateNeed() - gateHave()); }
  function gateWhat() { return '어느 단원이든 예제 ' + gateLeft() + '문제'; }
  function gateAsk() {
    var u = gateRec(), left = gateLeft();
    SND.sfx('hint');
    modal('<div class="gatem"><h2>넘기기 전에 한 문제</h2><p style="line-height:1.7;margin:8px 0 4px">이야기 속 문제는 눈으로 풀었다. 이번에는 써서 끝까지 푸는 문제다.</p><p style="line-height:1.7;margin:0">어느 단원이든 예제를 <b style="color:var(--chalk)">' + left + '문제</b> 맞히면 이야기가 이어진다. 시간제한은 없다.' + (u ? ' 이 장의 단원은 「' + esc(MG.unit(u).n) + '」이다.' : '') + '</p><p class="small" style="line-height:1.6;margin:8px 0 0">지금 배우는 단원으로 풀어도 된다. 개념 공부의 기초 다지기에서 「직접 풀기」를 맞혀도 된다.</p></div><div class="row" style="margin-top:14px"><button class="btn" id="gtno" data-esc="1">나중에</button><button class="btn" id="gtot">단원 고르기</button></div><button class="btn y" id="gtgo" style="width:100%;margin-top:8px">' + (u ? '「' + esc(MG.unit(u).n) + '」 예제 풀기' : '예제 풀러 가기') + '</button>',
      function (m) { $('#gtno', m).onclick = function () { m.remove(); }; $('#gtot', m).onclick = function () { SND.sfx('tap'); m.remove(); exPage(); }; $('#gtgo', m).onclick = function () { m.remove(); if (u) exUnit(u); else exPage(); }; });
  }
  function exPage() {
    var subs = ['대수', '미적분Ⅰ', '확률과 통계'], gl = gateLeft(), gu = gateRec(), tot = 0; MG.UNITS.forEach(function (u) { tot += exMax(u.id); });
    var body = '<p class="small" style="padding:10px 14px 0;line-height:1.6">써서 푸는 문제를 시간제한 없이 푼다. 필기장을 열어 천천히 풀자. 힌트 없이 맞히면 그 유형에 도장이 찍힌다. 유형마다 ' + EXTOP + '개까지.</p>' +
      '<div class="exsum"><span>모은 도장</span><b>' + exAll() + '<em>/' + tot + '</em></b></div>' +
      (gl ? '<div class="gatec in"><span class="g1">이야기를 이으려면</span><span class="g2">' + esc(gateWhat()) + '</span></div>' : '') +
      subs.map(function (s) { return '<div class="subh">' + s + '</div><div style="padding:6px 14px;display:grid;gap:6px">' + MG.UNITS.filter(function (u) { return u.s === s; }).map(function (u) {
        var ow = exOwner(u.id), n = exStamps(u.id), mx = exMax(u.id);
        return '<button class="btn exu' + (n >= mx ? ' full' : '') + (gl && gu === u.id ? ' gate' : '') + '" data-u="' + u.id + '"><span class="exn">' + esc(u.n) + (ow && met(ow) ? '<i>' + esc(given(ow)) + '의 단원</i>' : '') + '</span><span class="small">도장 ' + n + '/' + mx + ' ▶</span></button>'; }).join('') + '</div>'; }).join('') + '<div style="height:18px"></div>';
    var el = page('예제 풀이', body);
    el.querySelectorAll('[data-u]').forEach(function (b) { b.onclick = function () { SND.sfx('tap'); exUnit(b.dataset.u); }; });
  }
  function exUnit(u) {
    var un = MG.unit(u), ts = exTypes(u), ow = exOwner(u), n = exStamps(u), mx = exMax(u), gl = gateLeft(), gate = gl;
    var prize = ow && met(ow) && !isPlayer(ow) && OUT[ow] && OUT[ow][3] && !owns(ow, 3) ? (n >= EXOUT ? '1문제 더 맞히면 ' : '도장 ' + EXOUT + '개에 ') + given(ow) + '의 옷 한 벌' : n >= mx ? '이 단원의 도장을 모두 모았다' : '모두 모으면 분필 ' + EXALL + '개';
    var body = '<div class="exsum"><span>도장</span><b>' + n + '<em>/' + mx + '</em></b><i>' + esc(prize) + '</i></div>' + exGiftRow(u) +
      (gate ? '<div class="gatec in"><span class="g1">이야기를 이으려면</span><span class="g2">여기서 예제 ' + gl + '문제</span></div>' : '') +
      '<div style="padding:10px 14px 2px"><button class="btn y" id="exany" style="width:100%">골라 주는 문제 풀기 ▶</button></div>' +
      '<div class="subh">유형</div>' + ts.map(function (x) { var k = x.id.split('.')[1];
        return '<div class="cn-card"><div class="cn-h exh"><span>' + MX.html(exName(x)) + '</span>' + exDots(exGot(x.id)) + '</div><div class="row"><button class="btn" data-ex="' + x.id + '">예제 보기</button><button class="btn y" data-try="' + x.id + '">풀기</button></div><div class="cn-ex" id="ex-' + k + '"></div></div>'; }).join('') + '<div style="height:18px"></div>';
    var el = page(un.n, body, exPage); MX.fit(el);
    $('#exany', el).onclick = function () { SND.sfx('tap'); exRun(u, ''); };
    el.querySelectorAll('[data-ex]').forEach(function (b) { b.onclick = function () { var q = MG.byId(b.dataset.ex), k = b.dataset.ex.split('.')[1]; SND.sfx('tap'); $('#ex-' + k, el).innerHTML = '<div class="qcard" style="margin:10px 0 0">' + QH(q) + '</div><div class="sol" style="margin:8px 0 0"><h4>풀이 · 정답 ' + MX.ans(q.a) + '</h4>' + MX.sol(q.sol) + '</div>'; MX.fit($('#ex-' + k, el)); b.textContent = '다른 예제'; }; });
    el.querySelectorAll('[data-try]').forEach(function (b) { b.onclick = function () { SND.sfx('tap'); exRun(u, b.dataset.try); }; });
  }
  /* gid 를 주면 그 유형만, 안 주면 도장이 가장 적은 유형부터 골라 낸다. 세 번 틀리면 풀이를 보여 주고 같은 유형을 숫자만 바꿔 다시 낸다. */
  function exRun(u, gid) {
    show('play'); tune('hub');
    $('#play').innerHTML = '<div class="top"><button class="back" id="exb">◀ 예제</button><span>예제 풀이 · 시간제한 없음</span></div><div id="exbody" style="flex:1;display:flex;flex-direction:column;min-height:0;overflow-y:auto"></div>';
    $('#exb').onclick = function () { save(); exUnit(u); };
    var last = '';
    function pickG() { var ts = exTypes(u), low = 9, pool; ts.forEach(function (x) { low = Math.min(low, exGot(x.id)); }); pool = ts.filter(function (x) { return exGot(x.id) === low && x.id !== last; }); if (!pool.length) pool = ts.filter(function (x) { return x.id !== last; }); if (!pool.length) pool = ts; return pool[Math.floor(Math.random() * pool.length)].id; }
    function ask(id) {
      last = id; var q = MG.byId(id), g0 = gateLeft();
      sheet($('#exbody'), q, { tries: 3, hint: true, tag: '예제 · ' + MG.unit(q.u).s + ' · ' + MG.unit(q.u).n, onSubmit: function (ok, sh, more) {
        if (more) return;
        var note = ok ? exWin(q, sh) : '풀이를 읽고, 숫자만 바뀐 같은 유형을 다시 풀자.'; if (!ok) { master(q.u, false); addWrong(q); save(); }
        sh.after(function () { ask(gid || (ok ? pickG() : id)); });
        var box = $('#exbody'), c = $('#cont', box), bm = $('#bmsg', box), open = ok && g0 > 0 && gateLeft() === 0;   // 다른 화면에 남은 같은 이름의 단추를 잡지 않게 이 화면 안에서만 찾는다
        if (bm && note) bm.textContent = note;
        if (c) c.textContent = !ok ? '같은 유형 다시 풀기 ▶' : gid ? '같은 유형 한 문제 더 ▶' : '다음 문제 ▶';
        if (open && c) { SND.sfx('win'); c.className = 'wd'; c.style.gridColumn = 'span 2'; c.insertAdjacentHTML('afterend', '<button class="sub" style="grid-column:span 3" id="exgo">이야기 이어 가기 ▶</button>'); $('#exgo', box).onclick = function () { save(); hub(); }; }
      } });
    }
    ask(gid || pickG());
  }
  /* 맞혔을 때: 분필·도장·길목·인연·옷. 화면 위에 띄울 한 줄을 돌려준다. */
  function exWin(q, sh) {
    var u = q.u, gid = q.gid, ow = exOwner(u), had = exGot(gid), stamp = !sh.hinted && had < EXTOP, gu = gateRec(), g0 = gateLeft(), gh0 = gateHave(), ch = 6 + (sh.clean ? 2 : 0), sj = MG.unit(u).s, note;
    S.stat.solved++; master(u, sh.clean); mission('solve', 1); mission(sj === '대수' ? 'a' : sj === '미적분Ⅰ' ? 'c' : 'p', 1); addChalk(ch); S.xp += 30;
    if (stamp) { S.ex[gid] = had + 1; SND.sfx('combo'); }
    if (S.ch <= 16) S.exg = [S.ch, Math.min(9, gateHave() + 1)];
    /* 그 장 단원의 처음 두 문제(길목)는 이야기 몫이다. 그 사람을 만나기 전에 풀었으면 알림 없이 올린다. 그 밖의 예제는 이야기 밖의 몫. */
    if (ow) { if (gu === u && !cleared(ow) && gh0 < GATEN) addBond(ow, sh.hinted ? SB.gateH : SB.gate, !met(ow), true); else addBond(ow, stamp ? 3 : 1); }
    mission('ex', 1); grantExOutfits(); grantExGifts();
    if (exStamps(u) >= exMax(u) && !S.exs[u]) { S.exs[u] = 1; addChalk(EXALL); toast('「' + MG.unit(u).n + '」의 도장을 모두 모았다 · 분필 +' + EXALL); }
    save();
    note = stamp ? '도장 ' + (had + 1) + '/' + EXTOP + ' · 분필 +' + ch : had >= EXTOP ? '이 유형의 도장은 다 모았다 · 분필 +' + ch : '맞혔다. 힌트 없이 맞히면 도장이 찍힌다 · 분필 +' + ch;
    if (g0 > 0 && gateLeft() === 0) note = '이야기가 이어진다 · ' + note;
    return note;
  }

  // ════════ 옷장 ════════
  var clNew = {};
  function closet(id, stay) {
    var ids = closetIds();
    if (!stay) {                      // 옷장에 들어오면 학교 화면의 표시는 지운다. 어느 칸이 새것인지는 이번 방문 동안만 기억
      clNew = {}; ids.forEach(function (x) { if (S.fresh[x]) { clNew[x] = 1; delete S.fresh[x]; } });
      if (!(id && ids.indexOf(id) >= 0)) { var f = ids.filter(function (x) { return clNew[x]; }); id = clNew[S.av] || !f.length ? S.av : f[0]; }
      save(); preCloset();
    }
    id = id && ids.indexOf(id) >= 0 ? id : S.av; delete clNew[id]; delete S.fresh[id]; preCloset(id);
    var total = 0, got = 0; Object.keys(OUT).forEach(function (o) { for (var k = 1; k <= 6; k++) { total++; if (owns(o, k)) got++; } });
    var wk = wearOf(id);
    function draw() {
      var body = '<div class="chips">' + ids.map(function (x) { return '<button data-p="' + x + '" class="' + (x === id ? 'on' : '') + '">' + esc(x === S.av ? '나' : given(x)) + (clNew[x] ? '<i class="dot"></i>' : '') + '</button>'; }).join('') + '</div>' +
        '<div class="closet"><div class="mirror"><img id="mimg" src="' + stand(id, wk) + '" alt="" decoding="sync"><div class="nm">' + esc(nameOf(id)) + '<br><span class="small" id="mnm">' + esc(wk ? OUT[id][wk] : '교복') + '</span></div></div><div class="racks">' +
        [0, 1, 2, 3, 4, 5, 6].map(function (k) { var own = owns(id, k); return '<button class="rack' + (k === wk ? ' on' : '') + (own ? '' : ' lock') + '" data-k="' + k + '">' + (own ? '<img src="' + stand(id, k) + '" alt="" decoding="sync">' : '<span class="q">?</span>') + '<span class="nm">' + esc(own ? (k ? OUT[id][k] : '교복') : howTo(id, k)) + '</span></button>'; }).join('') +
        '</div></div><p class="small" style="padding:4px 14px 18px">모은 옷 ' + got + ' / ' + total + '</p>';
      var el = page('옷장', body); rowShow($('.chips', el), $('.chips .on', el), 14);
      el.querySelectorAll('[data-p]').forEach(function (b) { b.onclick = function () { closet(b.dataset.p, true); }; });
      el.querySelectorAll('[data-k]').forEach(function (b) {
        b.onclick = function () {
          var k = +b.dataset.k; if (!owns(id, k)) { toast(howTo(id, k)); return; }
          S.wear[id] = k; wk = k; save(); SND.sfx('select'); preChar(id);
          el.querySelectorAll('.rack').forEach(function (r) { r.classList.toggle('on', r === b); });
          var src = stand(id, k), put = function () { if (wk !== k) return; var m = $('#mimg'), n = $('#mnm'); if (m) m.src = src; if (n) n.textContent = k ? OUT[id][k] : '교복'; };
          if (ready(src)) put(); else pre(src).then(put);   // 다 읽힌 뒤에 바꿔 끼운다 (빈 거울이 보이지 않게)
        };
      });
    }
    /* 거울에 걸 그림이 아직 안 읽혔으면 잠깐(길어야 0.6초) 기다렸다가 한 번에 그린다 */
    var src0 = stand(id, wk), tok = closet.tok = (closet.tok || 0) + 1;
    if (ready(src0)) draw();
    else { var done = false, go = function () { if (done || closet.tok !== tok) return; done = true; draw(); }; pre(src0).then(go); setTimeout(go, 600); }
  }

  // ════════ 챕터 흐름 ════════
  function introOf(c) {
    var cm = CH[c.id]; if (!cm || !cm.intro) return c.intro;
    var k = c.intro.findIndex(function (l) { return l.opts; });
    return cm.intro.concat(k >= 0 ? c.intro.slice(k) : []);
  }
  function nodeList() { if (S.ch <= 14) return NODE_KINDS; if (S.ch === 15) return RIVAL_KINDS; return FINAL_KINDS; }
  function chip() { return S.ch <= 14 ? '챕터 ' + S.ch + ' · ' + chapterChar(S.ch).title : S.ch === 15 ? (S.node > 2 ? '마지막 챕터 · 제자리 러닝머신' : '마지막 챕터') : '최종장 · 백지'; }
  function advance() { S.node++; var L = nodeList(), end = S.node >= L.length; if (end) { S.node = 0; S.ch++; } save(); if (end) cloudLater(true); }
  function runNode() {
    SND.unlock();
    if (S.cleared && S.ch > 16) return truthOpen() && !S.tr ? runTruth() : replayEnding();
    if (gateLeft() > 0) return gateAsk();
    if (S.ch <= 14) return runCharNode(chapterChar(S.ch), S.node);
    if (S.ch === 15) return runRivalNode(S.node);
    return runFinalNode(S.node);
  }
  function after(fn) { return function () { advance(); fn ? fn() : hub(); }; }
  function runCharNode(c, n) {
    var bg = LOC[c.id], o = { chip: chip(), bg: bg, rc: c.id + '|' + n };
    switch (n) {
      case 0:
        /* 장을 잇는 장면(EX.link): 제목 줄 바로 뒤, 첫 만남 앞. 놀이가 들어갈 자리는 예전 그대로 두려고 withGame 뒤에 끼운다. */
        var tl = { w: 'nar', t: '챕터 ' + c.ch + ' · ' + c.name + ' 「' + c.title + '」 — ' + c.theme, m: 'story' }, L0 = withGame(EX.open(c).concat([tl]).concat(introOf(c)), c, 0), lk = c.ch > 1 && EX.link[c.id];
        if (lk) {
          var k0 = L0.indexOf(tl) + 1, f0 = L0[k0];
          if (f0 && f0.t) { f0 = Object.assign({}, f0); if (!bgOf(f0, fill(f0.t))) f0.bg = bg; if (!whoId(f0.w)) f0.off = 1; L0[k0] = f0; }   // 잇는 장면이 끝나면 본문은 제 장소에서, 앞 사람의 그림을 내리고 시작한다   // 첫 만남의 첫 줄이 장소를 말하지 않으면 그 장의 자리로 돌려놓는다
          L0.splice.apply(L0, [k0, 0].concat(lk));
        }
        return story(L0, lk ? function () { lkSet(c.ch); after()(); } : after(), o);
      case 1: return story(withGame(c.talks[0], c, 1), after(), o);
      case 2: return battle({ owner: c.id, strong: false, story: true, onWin: after(), intro: c.b1 || (c.name + '의 덮어 둔 문제 「' + c.mon + '」가 나타났다.') });
      case 3: return card(c, 0, after());
      case 4: return story(withGame(c.talks[1], c, 4), after(), o);
      case 5: return activity(c, after());
      case 6: return story(withGame([{ w: 'nar', t: '의외의 얼굴 · 「' + CH[c.id].gap.title + '」' }].concat(CH[c.id].gap.lines), c, 6), after(), { chip: chip(), bg: bg, music: 'warm', rc: o.rc });
      case 7:   // 말이 끝나면 곧바로 승부(둘이 한 단계 '라이벌'). 1장에서는 첫 승부라서 선전포고(rivals[].intro)가 이어진다
        return story((c.rvs[rival()] || []).concat(c.ch === 1 ? rivalDef().intro : []), c.ch === 1 ? function () { lkSet(1); after(runNode)(); } : after(runNode), { chip: chip(), bg: 'class', music: 'tense', who: 'rv', rc: o.rc });
      case 8: return duel(rivalDef(), S.ch, after());
      case 9: return battle({ owner: c.id, strong: true, story: true, onWin: after(), intro: c.b2 || ('「' + c.mon + '」가 더 커졌다. 노트의 날짜가 다가온다.') });
      case 10: return card(c, 1, function () {
        var pk = {}; pk[c.id] = 1; var cl = EX.close(c).concat([{ w: 'sys', t: '챕터 ' + c.ch + ' 「' + c.title + '」 완료. ' + c.name + '의 덮어 둔 문제가 다룰 수 있는 크기가 되었습니다.', sfx: 'clear', pet: pk, ps: c.id, pf: 3 }]);
        addChalk(30); S.xp += 60; giveOutfit(c.id, 1);
        story(cl, function () {
          var it = EX.inter[c.ch], ep = EX.epi[c.id]; advance();
          var rest = function () {
            if (it) story([{ w: 'nar', t: it.title }].concat(it.lines), function () { hub(); }, { chip: it.title, bg: 'class', music: it.music || 'sad', pets: it.pets, who: 'me', rc: c.id + '|x' });
            else hub();
          };
          if (c.ch === 1) return story(EX.link[c.id], function () { lkSet(0); save(); hub(); }, { chip: '금요일 방과 후', bg: 'hall', music: 'warm', who: c.id });   // 다른 사람들의 잇는 장면은 그 장의 첫머리에 있다
          if (ep) return story(ep.lines, function () { lkSet(16 + c.ch); save(); rest(); }, { chip: ep.chip, bg: ep.bg, music: 'warm', who: c.id });   // 에필로그: 장이 끝난 바로 뒤, 막간보다 앞
          rest();
        }, { chip: chip(), bg: bg, music: 'warm' });
      });
    }
  }
  /* ════════ 이어지는 이야기 ════════
     장과 장을 잇는 장면(EX.link), 라이벌의 선전포고(1장의 첫 승부 앞), 옥상의 밤(15장 첫머리).
     이야기를 따라가며 한 번 보고, 그 뒤에는 인물 화면의 「이어진 이야기」에서 다시 본다.
     나중에 생긴 장면이라, 그 자리를 이미 지나온 기록에서는 못 본 채로 열려 있다. 그때는 인물 화면에 점이 뜬다.
     S.lk = 본 장면(비트): 0 서윤의 「다 다른 글씨」(1장이 끝난 그날 방과 후) · 2~14 그 장의 잇는 장면 · 1 선전포고 · 15 옥상의 밤.
     에필로그(EX.epi, "스토리가 끝난 후 그 캐릭터의 에필로그" 2026-12-30): 그 사람의 장이 끝난 자리에서 한 번 보고 여기서 다시 본다.
     S.ep = 본 에필로그(비트 = 장 2~14). 아래에서는 16 + 장 번호로 부른다(서윤의 것은 예전대로 lk 의 0). */
  function lkSeen(bit) { return bit < 16 ? !!((S.lk || 0) >> bit & 1) : !!((S.ep || 0) >> (bit - 16) & 1); }
  function lkSet(bit) { if (bit < 16) S.lk = (S.lk || 0) | 1 << bit; else S.ep = (S.ep || 0) | 1 << (bit - 16); }
  function lkList(id) {
    var a = [], c, r;
    if (id === rival()) {
      r = rivalDef();
      a.push({ bit: 1, title: '선전포고', open: S.cleared || S.ch > 1 || S.node > 7, bg: 'class', music: 'tense', at: [1, 7], lines: function () { return (chapterChar(1).rvs[rival()] || []).concat(r.intro); } });
      a.push({ bit: 15, title: '옥상의 밤', open: S.cleared || S.ch > 15 || (S.ch === 15 && S.node > 0), bg: 'class', music: 'warm', at: [15, 0], lines: function () { return EX.gather.concat(mus(EX.rivalIntro[r.id], 'story')); } });
    } else if ((c = charById(id)) && c.ch && EX.link[id]) {
      if (c.ch === 1) a.push({ bit: 0, title: EX.linkTitle[id], open: S.cleared || S.ch > 1, bg: 'hall', music: 'warm', at: [1, 10], lines: function () { return EX.link[id]; } });
      else a.push({ bit: c.ch, title: EX.linkTitle[id], open: S.cleared || S.ch > c.ch || (S.ch === c.ch && S.node > 0), bg: LOC[id], music: 'story', at: [c.ch, 0], lines: function () { return EX.link[id]; } });
      if (EX.epi[id]) a.push({ bit: 16 + c.ch, title: EX.epi[id].title, open: S.cleared || S.ch > c.ch, bg: EX.epi[id].bg, music: 'warm', at: [c.ch, 10], lines: function () { return EX.epi[id].lines; } });
    }
    return a;
  }
  function lkNew(id) { return lkList(id).some(function (x) { return x.open && !lkSeen(x.bit); }); }
  /* 인물 화면의 점: 아직 안 본 이어진 이야기가 있거나, 먼저 꺼낼 얽힌 얘기가 있다 */
  function sayWait(id) { return met(id) && (lkNew(id) || !!tkRel(id)); }
  function sayWaitAll() { var n = 0; keepIds().forEach(function (id) { if (sayWait(id)) n++; }); return n; }
  function card(c, i, done) {
    var st = c.steps[i];
    story([{ w: 'nar', t: '기억 카드 ' + (i + 1) + ' · 「' + st.title + '」' }].concat(st.lines), function () {
      S.cards[c.id] = S.cards[c.id] || [false, false]; if (!S.cards[c.id][i]) { S.cards[c.id][i] = true; addBond(c.id, SB.card, false, true); toast('기억 카드 「' + st.title + '」 획득'); }
      done();
    }, { chip: chip(), bg: LOC[c.id], music: i ? 'sad' : 'story', rc: c.id + '|' + (i ? 10 : 3) });
  }
  function runRivalNode(n) {
    var r = rivalDef(), o = { chip: chip(), bg: 'class', rc: 'rival|' + n };
    switch (n) {
      case 0:   // 노트의 예언 → 모두가 옥상에 모이는 밤(EX.gather) → 다음 날의 교실(EX.rivalIntro)
        return story(EX.open({ id: 'rival', name: r.name }).map(function (l) { return { w: l.w, t: l.t.replace('rival의', r.name + '의'), m: l.m }; }).concat(EX.gather).concat(mus(EX.rivalIntro[r.id], 'story')), function () { lkSet(15); after(runNode)(); }, o);
      case 1: return duel(r, 15, after());
      case 2: return story([{ w: 'nar', t: '기억 카드 1 · 「' + r.steps[0].title + '」' }].concat(r.steps[0].lines), after(function () { var had = (S.cards[r.id] || [])[0]; S.cards[r.id] = [true, (S.cards[r.id] || [])[1] || false]; if (!had) addBond(r.id, SB.card); save(); hub(); }), o);
      case 3: return battle({ owner: r.id, strong: true, story: true, onWin: after(), intro: '{rv1}의 등 뒤에서 러닝머신이 교실 천장까지 커진다. 벨트가 쉬지 않고 돌기 시작한다.' });
      case 4: return story([{ w: 'nar', t: '기억 카드 2 · 「' + r.steps[1].title + '」' }].concat(r.steps[1].lines).concat(EX.close({ id: 'rival' })), function () { var had2 = (S.cards[r.id] || [])[1]; S.cards[r.id] = [true, true]; if (!had2) addBond(r.id, SB.card); addChalk(40); advance(); hub(); }, { chip: chip(), bg: 'class', music: 'sad', rc: o.rc });
    }
  }
  function runFinalNode(n) {
    var F = EX.finale;
    if (n === 0) return story(withGame(F.pre, { id: null, ch: 16 }, 2, '전체'), after(), { chip: chip(), bg: 'night', music: 'tense', rc: 'me|0' });
    if (n === 1) return battle({ owner: 'boss', strong: true, story: true, boss: true, onWin: after(), intro: '‘백지’가 빈 시험지를 펼친다.' });
    /* 보다가 나갔다 온 것이면 그때 나온 사람들 그대로 잇는다(인연이 같은 사람끼리는 고를 때마다 섞이므로 다시 고르지 않는다. 스무 줄은 다섯 명이 정해져 있던 예전 판의 장면이라 새로 엮는다) */
    var rs = S.rs, on = rs && /^16\|2\|/.test(rs.key) && Array.isArray(rs.q) && rs.q.length > 20;
    return story(on ? rs.q : endScene(), function () { S.cleared = true; S.ch = 17; S.node = 0; addChalk(100); save(); credits(); }, { chip: '에필로그', bg: 'night', music: 'story', pets: { me: 2 }, rc: 'me|2', flow: true });   // "맨처음 시작이랑 맨마지막 엔딩들은 못넘어가게 유지하고."(2026-12-29): 처음 볼 때는 건너뛸 수 없다
  }
  /* 사이의 깊이(엔딩과 마지막 전투의 말): 0 인연 80 앞 · 1 80부터 · 2 140부터. 이야기만 따라가면 친구는 많아야 60이라 그 위는 이야기 밖에서 함께한 만큼이다. */
  function endTier(id) { var b = bond(id); return b >= 140 ? 2 : b >= 80 ? 1 : 0; }
  /* 친구 열네 명을 인연이 높은 순으로. 점수가 같은 사람끼리는 그때그때 섞인다. */
  function endRank() { return shuf(D.chars.map(function (c) { return c.id; })).sort(function (a, b) { return bond(b) - bond(a); }); }
  /* 수능 날 아침에 나오는 사람: 인연이 높은 순으로 다섯 명, 그리고 라이벌 */
  function endPick() { if (DEV && window.__end) return window.__end; return endRank().slice(0, 5).concat(rival()).map(function (id) { return [id, endTier(id)]; }); }
  function endLines(pick) {
    var F = EX.finale, E = F.epilogue, out = E.open.slice(), gifts = 0;
    pick.forEach(function (p, i) {
      var id = p[0], ls = S.tr && id === rival() && p[1] === 2 ? EX.truth.gate[id] : F.gate[id][p[1]], n = given(id);
      if (i === 5) { if (gifts > 1) out.push(E.full); out = out.concat(E.rest); }
      if (!i && ls[0].w !== 'nar') out.push({ w: 'nar', t: '제일 먼저 ' + n + iga(n) + ' 보인다.', pw: id });
      ls.forEach(function (l) { if (l.gift) gifts++; });
      out = out.concat(ls);
    });
    /* 해설 줄에 '교실' 같은 말이 있어도 배경은 교문 그대로 */
    return out.concat(E.close).map(function (l) { if (l.w !== 'nar' || l.bg) return l; var c = {}; for (var k in l) c[k] = l[k]; c.bg = 'gate'; return c; });
  }
  function endScene() { return EX.finale.post.concat(mus(endLines(endPick()), 'warm')).concat(truthHint()); }
  function replayEnding() { story(endScene(), credits, { chip: '에필로그', bg: 'night', keep: false, seen: true, flow: true, replay: true, pets: { me: 2 }, at: [16, 2] }); }
  function credits() {
    tune('warm', 'me'); SND.sfx('clear');
    modal('<h2>LIMIT · 끝까지 풀었다</h2><p>15명의 덮어 둔 문제와, 나의 ‘백지’까지.</p><div class="kv"><span>맞힌 문제</span><b>' + S.stat.solved + '</b></div><div class="kv"><span>라이벌 전적</span><b>' + S.duel.W + '승 ' + S.duel.L + '패</b></div><div class="kv"><span>최고 콤보</span><b>' + S.stat.maxCombo + '</b></div><p class="small" style="margin-top:12px">무한의 탑, 오답노트, 기억 카드 다시 보기는 계속 열려 있습니다.</p><button class="btn y" id="cok" style="width:100%;margin-top:12px">학교로 돌아가기</button>',
      function (m) { $('#cok', m).onclick = function () { m.remove(); hub(); }; });
  }

  // ════════ 진엔딩 「찢겨 나간 한 장」 ════════
  /* 여는 조건: 본편을 마치고, 라이벌의 옷 여섯 벌을 다 모으고, 라이벌과의 인연이 200/200. 글은 js/truth.js, 그림과 손짓은 js/walk.js. */
  function truthSuits() { var n = 0, r = rival(); for (var k = 1; k <= 6; k++) if (owns(r, k)) n++; return n; }
  function truthOpen() { return !!(S && S.cleared && S.ch > 16 && WKF && EX.truth && truthSuits() >= 6 && bond(rival()) >= 200); }
  function truthNum(t) { return t.replace('{o}', truthSuits()).replace('{b}', bond(rival())); }
  function truthHint() {
    var T = EX.truth; if (!T || !WKF || S.tr) return [];
    var ok = truthSuits() >= 6 && bond(rival()) >= 200, L = T.hint.slice(); return L.concat([{ w: 'sys', t: ok ? T.hintOpen : truthNum(T.hintNow) }]);
  }
  function truthLines() {   // '펴지 않은 종이'를 아직 건네받지 않은 저장이면 그 자리에서 라이벌이 꺼내 준다
    var got = keepGot(rival(), 3); return EX.truth.lines.map(function (l) { return !l.k4 || got ? l : EX.truth.k4[l.k4 - 1]; });
  }
  function truthPets() { var o = { c01: 0, c16: 0 }; D.chars.forEach(function (c) { o[c.id] = 0; }); return o; }   // 상태창이 닫히고 1년이 지난 뒤라 괴물은 보이지 않는다
  function runTruth(again) {
    TQ.length = 0;   // 아직 안 뜬 알림은 여기서 접는다(조용한 첫 장면을 가리지 않게)
    if (!again) { var L0 = truthLines(), rs = S.rs; if (!rs || rs.key !== [S.ch, S.node, L0.length, String(L0[0].t).slice(0, 14)].join('|') || L0.some(function (l) { return l.t && !rs.q.some(function (r) { return r.t === l.t; }); })) S.tw = ''; }   // 처음부터 다시 시작하는 때에는(대본이 바뀐 때도) 놀이의 이어 볼 자리도 버린다
    story(truthLines(), truthEnd, { chip: EX.truth.chip, bg: 'night', music: 'sad', who: 'title', kp: true, flow: true, pets: truthPets(), keep: again ? false : undefined, replay: !!again });
  }
  function truthPic() { return 'img/end/' + S.av + '.webp'; }
  function truthEnd() {
    var first = !S.tr; S.tr = 1; S.tw = ''; if (first) addChalk(200); save(); if (first) cloudLater(true);
    tune('story', 'title'); SND.sfx('clear');
    modal('<div class="tend"><h2>LIMIT</h2><p>빠진 장이 없는 노트</p><div class="tph"><img src="' + truthPic() + '" alt="옥상 의자에 나란히 앉은 16명의 뒷모습"><span>2027. 11. 18.</span></div>' + (S.tl ? '<p class="tl">“' + esc(S.tl) + '”<br><span>' + (today() < '2027-11-17' ? '1년 뒤의 나에게 · 수능 전날에 돌려줍니다' : '1년 뒤의 나에게') + '</span></p>' : '') + (first ? '<p class="small">분필 +200</p>' : '') + '<button class="btn y" id="cok" data-esc="1">학교로 돌아가기</button></div>', function (m) { var sh = TWK && TWK.shot(), im = $('.tph img', m); if (sh && im) { var cv = document.createElement('canvas'); cv.width = sh.width; cv.height = sh.height; cv.getContext('2d').drawImage(sh, 0, 0); cv.setAttribute('role', 'img'); cv.setAttribute('aria-label', im.alt); im.parentNode.replaceChild(cv, im); } $('#cok', m).onclick = function () { m.remove(); document.querySelectorAll('#story .mg.bye').forEach(function (e) { e.remove(); }); hub(); }; });
  }
  function truthCard() {   // 본편을 마친 학교 화면에 뜨는 한 줄: 아직 못 폈으면 조건을, 폈으면 다시 보기를
    if (!EX.truth || !WKF || S.ch <= 16) return '';
    if (S.tr) return '<button class="gatec torn2" id="htr"><span class="g1">찢겨 나간 한 장</span><span class="g2">' + (S.tl && today() >= '2027-11-17' ? '1년 전의 나한테서 온 편지: “' + esc(S.tl) + '”' : '빠진 장이 없는 노트') + '</span><span class="g3">다시 보기 ▶</span></button>';
    if (truthOpen()) return '';
    return '<button class="gatec torn2" id="htr"><span class="g1">아직 펴지 않은 장 1장 · 「찢겨 나간 한 장」</span><span class="g2">' + esc(fill(truthNum(EX.truth.cond))) + '</span><span class="g3">▶</span></button>';
  }
  function truthTap() { SND.sfx('tap'); if (S.tr) return runTruth(true); if (truthSuits() < 6) return rivalPage(); profile(rival()); }

  /* 놀이: 큰 화면 하나를 만들고 끝나면 거둔다. 도중에 설정이나 나가기 창이 뜨면 멈춰 있다 */
  function tBox(c) { var box = document.createElement('div'); box.className = 'mg ' + c; $('#story').appendChild(box); return box; }
  function deep(x) { if (typeof x === 'string') return fill(x); if (Array.isArray(x)) return x.map(deep); if (x && typeof x === 'object') { var o = {}; Object.keys(x).forEach(function (k) { o[k] = deep(x[k]); }); return o; } return x; }
  /* 놀이 화면의 「넘기기」. set('wait') 흐리게, set('') 켜짐, set('off') 감춤. 켜졌을 때 누르거나 Enter · Space 면 go, 다른 곳을 누르면 단추가 튄다 */
  function tNext(box, go) {
    var b = document.createElement('button'); b.className = 'snx off'; b.setAttribute('aria-label', '다음으로 넘기기'); b.innerHTML = '넘기기<i></i>'; box.appendChild(b);
    function press() { if (b.className.replace(' nud', '') !== 'snx' || tPaused() || !box.isConnected) return; SND.unlock(); go(); }
    b.onclick = function (e) { e.stopPropagation(); press(); }; box.addEventListener('click', function (e) { if (b.className === 'snx' && !e.defaultPrevented) nudge(b); });
    document.addEventListener('keydown', function kd(e) { if (!box.isConnected) return document.removeEventListener('keydown', kd); if ((e.key !== 'Enter' && e.key !== ' ') || e.repeat || b.className !== 'snx') return; e.preventDefault(); press(); });
    return function (s) { b.className = 'snx' + (s ? ' ' + s : ''); };
  }
  function tPaused() { return HELP || document.hidden || !!document.querySelector('#stage .modal'); }
  function tEnv() {
    return {
      SND: SND, DEV: DEV, paused: tPaused, esc: esc, html: function (t) { return glue(esc(t)); }, speed: function () { return S.opt.speed === 2 ? 9 : S.opt.speed === 0 ? 38 : 24; },
      tick: function (k, t) { return tickOf(k === 'say' ? 'me' : k, k === 'nar' ? null : k === 'sys' || k === 'note' ? null : whoId(k), t); }, hit: function (tk, i) { tickHit(tk, i); },
      who: function (w) { var id = whoId(w); return { id: id, name: w === 'me' ? '나' : w === 'fu' ? '처음의 나' : nameOf(id), color: w === 'me' ? '#ffffff' : w === 'fu' ? '#dfe9fb' : colorOf(id), vo: (VOICE[id] || VOICE0)[0] }; },
      mus: function (n) { SND.duck(1); if (n === 'hush') SND.bgm(null); else SND.bgm('true', n); }, pre: function (n) { SND.pre('true', n); }, pos: function (n) { return SND.pos('true', n); }, sound: function () { return S.opt.bgm !== false && SND.on(); }
    };
  }
  /* 사람 그림을 미리 그려 둔다. 되걷는 길의 친구는 윤곽(k), 앞으로 걷는 길은 제 색(n), 옥상은 뒷모습(s) */
  function backPic(id) { return 'img/end/b_' + id + '.webp'; }
  function sitPic(id) { return 'img/end/s_' + id + '.webp'; }    // 책상 장면의 앉은 윤곽(주인공 둘만). 민우 자료의 앉은 그림에서 걸상을 뺀 것   // 걷는 뒷모습(교복). 주인공 둘만 있다
  function tReady(k) {
    if (!TWK) TWK = WKF(tEnv()); var ids = D.chars.map(function (c) { return c.id; });
    if (k === 'open') {   // 내 모습만 기다린다. 단톡의 작은 얼굴과 친구들의 등은 문제집과 편지가 나오는 동안 받아 둔다
      var J0 = Promise.all([TWK.sprite('me', stand(S.av, 0), 'kr', '#ffffff'), TWK.sprite('sit', sitPic(S.av), 'kr', '#ffffff')]); J0.then(function () { return TWK.load('img/end/av.webp'); }).then(function () { ids.forEach(function (id) { TWK.sprite(id, stand(id, 0), 'ks', colorOf(id)); }); });
      return Promise.race([J0, new Promise(function (ok) { setTimeout(ok, 5000); })]).then(function () { return {}; });
    }
    var jobs = [], me = { walk: 'krwnb', come: 'h', last: 'hn' }[k], rv = { walk: 'hnk' }[k], ex = {};
    if (me) jobs.push(TWK.sprite('me', stand(S.av, 0), me, '#ffffff')); if (k === 'walk') jobs.push(TWK.sprite('sit', sitPic(S.av), 'kr', '#ffffff')); if (rv) jobs.push(TWK.sprite('rv', stand(rival(), 0), rv, colorOf(rival())));
    if (k === 'walk') { ids.forEach(function (id) { jobs.push(TWK.sprite(id, stand(id, 0), 'kn', colorOf(id))); }); jobs.push(TWK.sprite('bk', backPic(S.av), 'nb', '#ffffff')); }   // bk: 걷는 뒷모습. 제 색은 지금의 나, 푸른빛은 처음의 나
    if (k === 'roof') EX.truth.seats.forEach(function (q) { var id = whoId(q[0]), cl = q[0] === 'me' ? '#ffffff' : colorOf(id); jobs.push(TWK.sprite(q[0], stand(id), 's', cl), TWK.sprite(q[0] + '_', sitPic(/^c(08|12|02|04|16)$/.test(id) ? 'c16' : 'c01'), 's', cl)); });   // 의자에 앉은 뒷모습: 윗몸은 지금 입고 있는 옷의 윤곽, 무릎 아래는 앉은 윤곽(치마·바지 두 가지)에서
    if (k === 'end') {   // 여는 영상을 되비추는 끝: 얼굴이 보이는 쪽. 나와 라이벌은 뒷모습 그림(bk·bkr)이 교복뿐이라 앞모습도 교복으로 맞춘다(2027-01-02 민우 "옷차림이 뒤돌았을 때 달라져"). 친구들은 지금 입고 있는 옷
      jobs.push(TWK.sprite('me', stand(S.av, 0), 'rkn', '#ffffff'), TWK.sprite('sit', sitPic(S.av), 'kr', '#ffffff'), TWK.sprite('rv', stand(rival(), 0), 'kn', colorOf(rival())), TWK.sprite('bk', backPic(S.av), 'n', '#ffffff'), TWK.sprite('bkr', backPic(rival()), 'n', colorOf(rival()))); ids.forEach(function (id) { jobs.push(TWK.sprite(id, stand(id), 'kn', colorOf(id))); });
    }
    if (k === 'roof' || k === 'end') jobs.push(TWK.load(truthPic()).then(function (m) { ex.pic = m; }));
    if (k === 'walk') { ex.mon = {}; ids.forEach(function (id) { jobs.push(TWK.load(monSrc(id)).then(function (m) { ex.mon[id] = m; })); }); jobs.push(TWK.load(BGs.draw('class')).then(function (m) { ex.cls = m; })); }
    return Promise.race([Promise.all(jobs), new Promise(function (ok) { setTimeout(ok, 9000); })]).then(function () { return ex; });
  }
  var TPLAY = {
    play: function (l, done, ep) {
      var X = EX.truth, k = l.k, op = k === 'open', box = tBox('wk' + (op ? ' opn' : '')), T = deep(op ? EX.start.film : X.play[k]), rep = SV.replay || op, m = /^(\w+)\|(\d+)$/.exec(S.tw || ''), from = !rep && m && m[1] === k ? +m[2] : 0;
      box.innerHTML = '<div class="wkload">…</div>';
      tReady(k).then(function (ex) {
        if (ep !== EP || !box.isConnected) return; box.innerHTML = '';
        var ids = D.chars.map(function (c) { return c.id; }), rv = rival(), notes = {}, order = ids.slice().reverse(); ids.forEach(function (id) { notes[id] = { before: X.pages[id][0], after: X.pages[id][1] }; });
        var DD = { ids: ids, nn: X.days, notes: notes, fw: deep(X.fw), said: X.calls.map(function (c) { return c[rv === 'c01' ? 1 : 2]; }), pf: deep(X.pf), hi: deep(X.hi),
          base: { av: S.av, rv: rv, mon: ex.mon, cls: ex.cls, ppl: order.map(function (id, i) { return { id: id, n: X.days[id] + 1, side: i % 2 ? 1 : -1 }; }), calls: X.calls.map(function (c) { return c[0] + 1; }), seats: X.seats.map(function (q, i) { return { key: q[0], x: q[1], y: q[2], h: q[3], tl: q[4] || 0, p: i * 1.7 }; }) } };
        if (op || k === 'end') { DD.base = { av: S.av, rv: rv, ids: ids, lost: { rv: X.lost }, cols: { rv: colorOf(rv) } }; ids.forEach(function (id) { DD.base.cols[id] = colorOf(id); DD.base.lost[id] = EX.start.lost[id]; }); }
        if (op) DD.chat = deep(EX.start.chat); if (k === 'end') { DD.base.talk = deep(X.talk).map(function (q) { var id = whoId(q[0]); return [q[0], q[1], [given(id), colorOf(id)]]; }); DD.base.mt = S.tl || ''; } DD.base.pic = ex.pic;
        var P = TWK.play({ box: box, T: T, D: DD, rep: rep, from: from, auto: op, next: !op, calm: !op, lock: op && !SV.replay, pace: 1, slow: slowRead(), save: function (v) { S.tl = v; save(); }, cp: function (i) { if (rep || !S) return; S.tw = k + '|' + i; save(); } }, function () { if (ep !== EP) return; if (!rep) S.tw = ''; if (k === 'end') box.classList.add('bye'); else box.remove(); done([]); });      // 맨 끝의 제목 화면은 마지막 창 뒤에 그대로 남는다(truthEnd 가 거둔다)
        if (DEV) window.__wk = P;
      });
    },
    /* 단톡: 말풍선이 하나씩 올라온다. 손가락으로 밀면 앞의 말을 되돌아보고, 되돌아보는 동안에는 새 말이 오지 않는다. 아래 단추나 화면을 누르면 맨 아래로 돌아온다.
       읽을 만한 빠르기로 오고, 다 오면 「넘기기」가 켜진다. 처음 볼 때는 눌러도 빨라지지 않는다. 다시 볼 때는 「건너뛰기」로 바로 닫을 수 있다 */
    chat: function (l, done, ep) {
      var X = EX.truth, box = tBox('wk tk'), all = l.k === 'eve', L = X.chat[l.k], n = 0, t = 0, last = Date.now(), fast = 0, end = 0, typing = false, slow = slowRead(), stick = true, hand = false;
      box.innerHTML = '<div class="tkh"><b>별똥별 1개 본 사람들</b><span>16</span></div><div class="tkb" tabindex="0"></div><button class="tkd" aria-label="맨 아래로" hidden>▼</button>' + (SV.replay ? '<div class="wks"><button>건너뛰기</button></div>' : ''); var skb = box.querySelector('.wks button'); if (skb) skb.onclick = function (e) { e.stopPropagation(); if (end > 2) return; end = 3; box.remove(); done(); }; var body = box.querySelector('.tkb'), dn = box.querySelector('.tkd');
      if (!all) { X.chat.eve.forEach(function (q) { add(q, 0, true); }); body.style.scrollBehavior = 'auto'; low(); body.style.scrollBehavior = ''; }
      function low() { stick = true; hand = false; dn.hidden = true; box.classList.remove('upw'); body.scrollTop = body.scrollHeight; }
      function add(q, un, now) { var id = whoId(q[0]), d = document.createElement('div'); d.className = 'tkm' + (now ? ' now' : ''); d.innerHTML = face(id, 'n') + '<div><i style="color:' + colorOf(id) + '">' + esc(nameOf(id)) + '</i><p>' + glue(esc(fill(q[1]))) + '</p></div>' + (un ? '<em>1</em>' : ''); body.appendChild(d); low(); }
      ['touchstart', 'touchmove', 'pointerdown', 'wheel', 'keydown'].forEach(function (k) { body.addEventListener(k, function () { hand = true; }, { passive: true }); });
      body.addEventListener('scroll', function () { if (!hand) return; stick = body.scrollHeight - body.scrollTop - body.clientHeight < 40; dn.hidden = stick; box.classList.toggle('upw', !stick); });
      dn.onclick = function (e) { e.stopPropagation(); low(); };
      box.addEventListener('click', function (e) { if (tPaused()) return; if (!stick) { e.preventDefault(); return low(); } if (!end && !slow) fast = 1; }); var nb = tNext(box, function () { if (end !== 2) return; end = 3; box.remove(); done(); }); nb('wait');
      var iv = setInterval(function () {
        if (ep !== EP || !box.isConnected) { clearInterval(iv); return; } var now = Date.now(), dt = Math.min(200, now - last); last = now; if (box.scrollTop) box.scrollTop = 0; if (tPaused() || end || !stick) return; t += dt;
        var need = fast ? 260 : !n ? 500 : slow ? Math.min(2600, 500 + L[n - 1][1].length * 50) : Math.min(1500, 520 + L[n - 1][1].length * 22);
        if (all && n === L.length - 1 && !typing) { typing = true; var ty = document.createElement('div'); ty.className = 'tkt'; ty.textContent = X.typing; body.appendChild(ty); low(); t = fast ? -300 : -1500; return; }
        if (t < need) return; t = 0; if (typing) { var q = body.querySelector('.tkt'); if (q) q.style.display = 'none'; }
        add(L[n], all, false); SND.sfx('pop', 1 + (n % 3) * .04, .5); n++; if (n >= L.length) { end = 1; setTimeout(shut, 700); }
      }, 50);
      function shut() { if (!box.isConnected || end > 1) return; end = 2; nb(''); }
      if (DEV) window.__chat = function () { while (n < L.length) { add(L[n], all, true); n++; } end = 1; shut(); };
    },
    /* 뜯긴 장을 제자리에: 끌어다 놓거나 한 번 누르면 맞는다. 맞은 다음에는 그 장이 크게 보이고, 다 읽고 「넘기기」를 누르면 파랗게 밝아지며 닫힌다.
       "노트 제자리에 가져다 놓는 활동에서 글 읽을 수 있게 넘기기 버튼을 넣어."(2026-12-29) */
    page: function (l, done, ep) {
      var box = tBox('wk pg'); box.innerHTML = '<div class="pgz"><div class="pgb"><div class="pgl"><p>2027년 11월 10일</p><p>' + esc(EX.truth.pages.c11[0]) + '</p></div><div class="pgr"></div><i class="pgs"></i></div><div class="pgt"><p class="tx">' + EX.truth.torn.map(esc).join('<br>') + '</p><p>' + esc(fill('{me0}')) + '</p></div></div><div class="wkh on">종이를 제자리로 옮긴다</div>';
      var pg = box.querySelector('.pgt'), sl = box.querySelector('.pgr'), id = null, x0, y0, dx = 0, dy = 0, mv = 0, ok = false, zm = box.querySelector('.pgz'); SND.sfx('note');
      var nb = tNext(box, function () { nb('off'); box.classList.add('blue'); SND.sfx('sys'); setTimeout(function () { if (ep !== EP || !box.isConnected) return; box.remove(); done(); }, 1300); });
      /* 맞춘 장을 화면 너비에 맞게 키운다: 위 단추 줄과 「넘기기」 사이에 다 들어오는 만큼만 */
      function zoom() { var b = box.getBoundingClientRect(), r = pg.getBoundingClientRect(), t = 48, e = 66, k = Math.min((b.width - 20) / r.width, (b.height - t - e) / r.height); zm.style.transform = 'translate(' + (b.width / 2 - (r.left - b.left + r.width / 2) * k) + 'px,' + (t + (b.height - t - e) / 2 - (r.top - b.top + r.height / 2) * k) + 'px) scale(' + k + ')'; box.querySelector('.wkh').className = 'wkh'; }
      function put(sm) { pg.style.transition = sm ? 'transform .35s' : 'none'; pg.style.transform = 'translate(' + dx + 'px,' + dy + 'px) rotate(' + (sm === 2 ? 0 : -5) + 'deg)'; }
      function gap() { var a = pg.getBoundingClientRect(), b = sl.getBoundingClientRect(); return [b.left + b.width / 2 - a.left - a.width / 2, b.top + b.height / 2 - a.top - a.height / 2]; }
      function snap() { if (ok) return; ok = true; var g = gap(); dx += g[0]; dy += g[1]; put(2); SND.sfx('card'); setTimeout(function () { if (ep !== EP || !box.isConnected) return; pg.classList.add('fit'); setTimeout(zoom, 420); }, 380); setTimeout(function () { if (ep === EP && box.isConnected) nb(''); }, 1750); }
      put();
      pg.addEventListener('pointerdown', function (e) { if (ok || id !== null || tPaused()) return; e.preventDefault(); id = e.pointerId; x0 = e.clientX - dx; y0 = e.clientY - dy; mv = 0; try { pg.setPointerCapture(id); } catch (er) { } });
      pg.addEventListener('pointermove', function (e) { if (e.pointerId !== id || ok) return; mv += 1; dx = e.clientX - x0; dy = e.clientY - y0; put(); });
      var up = function (e) { if (e.pointerId !== id) return; id = null; if (ok) return; var g = gap(), near = Math.abs(g[0]) < 70 && Math.abs(g[1]) < 80; if (near || mv < 4) snap(); else put(1); };
      pg.addEventListener('pointerup', up); pg.addEventListener('pointercancel', up); pg.tabIndex = 0; pg.addEventListener('keydown', function (e) { if (!ok && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); snap(); } }); pg.addEventListener('contextmenu', function (e) { e.preventDefault(); });
      if (DEV) window.__page = snap;
    },
    /* 똑같은 쪽지 2장: 나란히 놓였다가 겹쳐진다 */
    two: function (l, done, ep) {
      var X = EX.truth, t = fill(X.postit), box = tBox('wk tw'), k = -1; box.innerHTML = '<div class="tws"><div class="wkpo on a">' + esc(t) + '</div><div class="wkpo on b">' + esc(t) + '</div></div><div class="wkt n"></div>';
      var tx = box.querySelector('.wkt'), nb = tNext(box, function () { nb('wait'); tx.classList.remove('on'); setTimeout(function () { if (ep !== EP || !box.isConnected) return; if (k + 1 < X.two.length) say(); else { box.remove(); done(); } }, 280); }); SND.sfx('card');
      function say() { var s = fill(X.two[++k]), me = k; tx.innerHTML = s.split('\n').map(function (r) { return '<span class="wkln">' + glue(esc(r)) + '</span>'; }).join(''); tx.classList.add('on'); if (k) box.querySelector('.tws').classList.add('on'); nb('wait'); setTimeout(function () { if (box.isConnected && k === me) nb(''); }, Math.max(k ? 1100 : 0, s.length * typeMs())); }      // 한꺼번에 뜨는 글이라, 찍혔다면 걸렸을 시간이 지나야 켜진다
      setTimeout(function () { if (ep === EP && box.isConnected) say(); }, 900);
    }
  };

  // ════════ 허브 ════════
  function hub() {
    if (CS.hold) setTimeout(cloudAsk, 400);
    show('hub'); tune('hub'); daily(); bondFlush();
    var L = nodeList(), c, bg, img, title, theme, pred = '', no;
    if (S.ch <= 14) { c = chapterChar(S.ch); bg = LOC[c.id]; img = stand(c.id); title = c.title; theme = c.theme; no = '챕터 ' + S.ch + ' / 15 · ' + c.name; pred = EX.notes[c.id] ? EX.notes[c.id].date + '. ' + EX.notes[c.id].before : ''; }
    else if (S.ch === 15) { c = rivalDef(); bg = 'class'; img = stand(c.id); title = S.node > 2 ? c.title : '이름 없는 문제'; theme = S.node > 2 ? c.theme : '노트에 이름이 없는 문제는 어떻게 보일까'; no = '마지막 챕터 · ' + c.name; pred = '2027년 11월 17일. (이 장은 찢겨 나가고 없다.)'; }
    else if (S.ch === 16) { bg = 'night'; img = stand(S.av); title = '백지'; theme = '나의 덮어 둔 문제'; no = '최종장'; pred = 'D-400'; }
    else if (truthOpen() && !S.tr) { bg = 'night'; img = stand(S.av); title = '찢겨 나간 한 장'; theme = '2027년 11월 17일, 수능 전날 밤'; no = '아직 펴지 않은 장'; pred = '누가 방문을 두드린다.'; }
    else { bg = 'gate'; img = stand(S.av); title = '끝까지 풀었다'; theme = '이야기를 모두 마쳤습니다. 탑과 오답노트로 실력을 다듬어요.'; no = '엔딩'; pred = '2027년 11월 17일. 이번에는, 끝까지 풀었다.'; }
    setBackdrop(bg);
    var heroId = (S.ch <= 15 && c) ? c.id : S.av;
    if (pruneOutfits() | grantPlayerOutfits() | grantKiceOutfits() | grantExOutfits() | grantSceneOutfits() | grantExGifts(true) | bondBank()) save();   // 예전 저장에서 못 받은 옷이 있으면 여기서 준다
    setTimeout(preCloset, 400);
    if (S.ch <= 14 && c && !S.cl[c.id]) { S.cl[c.id] = 1; S.fresh[c.id] = 1; save(); toast('옷장에 ' + given(c.id) + '의 칸이 생겼다'); }
    if (mineOn() && !S.cl.me) { S.cl.me = 1; save(); toast('자유 전투에 ' + given(S.av) + '의 칸이 생겼다'); }
    if (truthOpen() && !S.tr && !S.cl.tr) { S.cl.tr = 1; save(); setTimeout(function () { SND.sfx('knock'); toast('누가 방문을 두드린다'); }, 500); }
    var nextName = S.ch <= 16 ? KIND_NAME[L.charAt(S.node)] : truthOpen() && !S.tr ? '문을 연다' : '엔딩 다시 보기';
    /* 그 과목을 「차근차근」으로 고른 학생에게는 이 장의 단원에서 아직 안 익힌 그림 설명을 먼저 권한다 */
    var lsu = S.ch <= 14 && c ? REC[c.id] : '', lsn = lsu && lvAt(lsu) === 1 ? lnNext(lsu) : -1;
    var wrongN = S.wrong.filter(function (w) { return !w.fixed; }).length;
    var el = $('#hub');
    el.innerHTML =
      '<div class="top"><span>Lv.<b>' + lvl() + '</b></span><span>분필 <b>' + S.chalk + '</b></span><span>출석 <b>' + S.streak.n + '일</b></span><button class="back" id="hopt" style="margin-left:auto;margin-right:-6px">⚙ 설정</button></div>' +
      '<div class="scroll">' +
      '<div class="hero" style="background-image:url(' + BGs.draw(bg) + ')"><img src="' + img + '" alt="" id="himg"><button class="hcl" id="hcl">옷장' + (S.fresh[heroId] ? '<i class="dot"></i>' : '') + '</button><div class="tx"><div class="no">' + esc(no) + '</div><h2>' + esc(title) + '</h2><div class="q">' + esc(theme) + '</div>' + (pred ? '<div class="pred">' + esc(fill(pred)) + '</div>' : '') + '</div>' +
      '<button class="btn y go" id="hgo">' + (S.ch <= 16 ? '이어서 · ' : '') + esc(nextName) + '</button></div>' + rcCard() + truthCard() +
      (S.ch <= 16 ? trackHtml(L, S.node) + '<div class="next">다음: <b>' + esc(nextName) + '</b>' + (S.ch <= 14 ? ' · 추천 단원 ' + esc(MG.unit(REC[c.id]).n) : '') + '</div>' + (gateLeft() ? '<button class="gatec" id="hgate"><span class="g1">이야기를 이으려면</span><span class="g2">' + esc(gateWhat()) + '</span><span class="g3">풀기 ▶</span></button>' : '') + (lsn >= 0 ? '<button class="gatec lgo" id="hlrn"><span class="g1">그림으로 먼저 익히기 · ' + esc(MG.unit(lsu).n) + '</span><span class="g2">' + esc(lnTopics(lsu)[lsn].n) + '</span><span class="g3">보기 ▶</span></button>' : '') : '') +
      '<div class="daily"><h3>오늘의 미션</h3>' + S.daily.m.map(function (m) { return '<div class="mis' + (m.ok ? ' ok' : '') + '"><span style="flex:1">' + (m.ok ? '완료 · ' : '') + esc(m.t) + '</span><span class="bar"><i style="width:' + Math.min(100, m.v / m.n * 100) + '%"></i></span><span>' + Math.min(m.v, m.n) + '/' + m.n + '</span></div>'; }).join('') + '</div>' +
      '<h3 class="gh" id="hstd">공부 · 복습</h3><div class="grid">' +
      tile('concept', '✦', '개념 공부', '그림과 비유로 배우기 · 유형별 풀이 · 공식').replace('class="tile"', 'class="tile wide"') +
      tile('ex', '✐', '예제 풀이', '써서 푸는 문제 · 시간제한 없음 · 도장 ' + exAll(), gateLeft() || '') +
      tile('kice', '✍', '수능 기출', '수능 · 평가원 · 교육청 · 맞힌 ' + ksolved() + '/' + KI.length) +
      tile('fit', '◎', '맞춤 연습', '지금 수준에 딱 맞는 문제 6개') +
      tile('wrong', '✎', '오답노트', '틀린 문제 다시 풀기', wrongN) +
      tile('stats', '▤', '단원 숙련도', '단원마다 5단계 · 지금 내 자리').replace('class="tile"', 'class="tile low"') +
      '</div><h3 class="gh">겨루기</h3><div class="grid">' +
      (noWave() ? '' : tile('rush', '≫', '러시', '몰려오는 식을 받아치는 한 판 · 최고 ' + (S.ru['전체'] || 0) + '점', cdDue(learned()).length || '').replace('class="tile"', 'class="tile wide"')) +
      tile('free', '⚔', '자유 전투', '만난 사람의 덮어 둔 문제 흩기', mineOn() && S.cl.me === 1 ? 'N' : '') +
      tile('tower', '▲', '무한의 탑', '최고 ' + (S.tower['전체'] || 0) + '층 · 시간과의 싸움') +
      tile('rival', '⚑', '라이벌 승부', '단계를 골라 겨루기 · ' + ((S.rvl || 0) ? S.rvl + '단계까지 이김' : '6단계')).replace('class="tile"', 'class="tile low"') +
      '</div><h3 class="gh">친구</h3><div class="grid">' +
      tile('people', '♥', '인연', '만난 사람 · 인연 점수 · 받은 물건', (stepWaitAll() + sayWaitAll()) || '') +
      tile('closet', '♢', '옷장', '모은 옷 입혀 보기', freshIds().length ? 'N' : '') +
      tile('save', '▣', '저장 · 불러오기', '저장한 칸 ' + SLOT.slice(0, 3).filter(Boolean).length + ' / 3').replace('class="tile"', 'class="tile low"') +
      '</div><p class="small" style="padding:0 16px 18px">문제는 숫자를 바꿔 끝없이 나옵니다. 범위: 2028 수능 공통(대수 · 미적분Ⅰ · 확률과 통계).</p></div>';
    $('#hgo').onclick = function () { SND.sfx('tap'); runNode(); }; $('#hopt').onclick = optPage;
    if ($('#htr')) $('#htr').onclick = truthTap;
    if ($('#hrcp')) $('#hrcp').onclick = rcPage;
    tellSoon('hub', el, 500);   // 처음 온 학교 화면에서 한 번. 「처음 안내 다시 켜기」를 누르면 어느 장에서든 다시 나온다
    if ($('#hgate')) $('#hgate').onclick = function () { SND.sfx('tap'); exPage(); };
    if ($('#hlrn')) $('#hlrn').onclick = function () { SND.sfx('tap'); learnTopic(lsu, lsn, 0); };
    /* 수준을 고르기 전에 만든 저장에는 한 번 묻는다. 다른 창이 떠 있으면 다음에 학교 화면으로 올 때 묻는다. */
    if (!S.lv.q && !S.bmv) setTimeout(function () { if (S.lv.q || !$('#hub').classList.contains('on') || document.querySelector('#stage .modal')) return; levelForm(function (ok) { if (ok) toast('수준을 정했습니다'); }, 'ask'); }, 700);
    if (S.bmv) { S.bmv = 0; save(); setTimeout(function () { modal('<div class="gatem"><h2>인연 점수의 기준이 바뀌었습니다</h2><p style="line-height:1.7;margin:8px 0 4px">한 사람의 이야기를 마쳤을 때 50~60점이 되도록, 인연이 오르는 양을 줄였습니다. 지금까지 쌓은 점수도 새 기준에 맞춰 옮겼습니다.</p><p style="line-height:1.7;margin:0">받은 물건, 본 장면, 가진 옷은 그대로입니다.</p></div><button class="btn y" id="bmok" data-esc="1" style="width:100%;margin-top:14px">확인</button>', function (m) { $('#bmok', m).onclick = function () { m.remove(); }; }); }, 500); }
    $('#hcl').onclick = $('#himg').onclick = function () { SND.sfx('tap'); closet(heroId); };
    el.querySelectorAll('[data-t]').forEach(function (b) { b.onclick = function () { SND.sfx('tap'); ({ free: freePage, tower: towerStart, wrong: wrongPage, people: peoplePage, stats: statsPage, opt: optPage, closet: function () { closet(); }, rival: rivalPage, concept: conceptPage, kice: kicePage, fit: fitPick, rush: rushPage, ex: exPage, save: savePage })[b.dataset.t](); }; });
    /* 자동 저장 기록: 이 화면에서 정해지는 것(옷장 칸 표시 등)까지 끝난 뒤의 모습을 남긴다. 실패해도 학교 화면은 그대로 뜬다. */
    try { svAutoHub(); } catch (e) { if (DEV) console.error(e); }
  }
  /* 진행 줄: 같은 종류가 이어진 단계끼리 묶어 이름표(대화 · 전투 · 라이벌)를 하나씩 단다 */
  function trackHtml(L, at) {
    var h = '', i = 0, j, k;
    while (i < L.length) {
      for (j = i; j < L.length && L.charAt(j) === L.charAt(i); j++);
      h += '<span class="tg' + (at >= j ? ' d' : at >= i ? ' c' : '') + '" style="flex:' + (j - i) + '"><em>' + KIND_NAME[L.charAt(i)] + '</em><span>';
      for (k = i; k < j; k++) h += '<i class="' + (k < at ? 'd' : k === at ? 'c' : '') + '"></i>';
      h += '</span></span>'; i = j;
    }
    return '<div class="track">' + h + '</div>';
  }
  function tile(k, ic, t, p, badge) { return '<button class="tile" data-t="' + k + '"><span class="ic">' + ic + '</span><h3>' + t + '</h3><p>' + esc(p) + '</p>' + (badge ? '<span class="badge">' + badge + '</span>' : '') + '</button>'; }

  // ════════ 전투 ════════
  var BT = null;
  function bossSprite() {
    var c = document.createElement('canvas'); c.width = 32; c.height = 16; var g = c.getContext('2d');
    for (var f = 0; f < 2; f++) {
      var ox = f * 16, oy = f;
      g.fillStyle = '#e9e9f2'; g.fillRect(ox + 5, 2 + oy, 6, 5); g.fillRect(ox + 4, 7 + oy, 8, 7); g.fillStyle = '#c9c9d8'; g.fillRect(ox + 4, 13 + oy, 3, 2); g.fillRect(ox + 9, 13 + oy, 3, 2);
      g.fillStyle = '#ffffff'; g.fillRect(ox + 11 - f, 6, 5, 7); g.fillStyle = '#aab'; for (var y = 7; y < 12; y += 2) g.fillRect(ox + 12 - f, y, 3, 1);
      g.fillStyle = '#d0d0e0'; g.fillRect(ox + 6, 4 + oy, 4, 1);
    }
    return c.toDataURL();
  }
  function monInfo(owner) {
    if (owner === 'boss') return { name: '백지', sub: '나의 덮어 둔 문제', img: bossSprite(), bg: 'night' };
    var c = charById(owner), r = owner === rival() ? rivalDef() : null;
    return { name: (r || c).mon || '덮어 둔 문제', sub: (r || c).name + '의 덮어 둔 문제', img: monSrc(owner), bg: LOC[owner] || 'hall' };
  }
  /* 백지의 체력. 받아치기 한 번에 깎이는 몫은 cu 를 기준으로 해서, 체력이 늘어도 식 하나의 피해가 커지지 않는다. */
  var BOSSHP = 600, BOSSCU = 320;
  function battle(o) {
    var mi = monInfo(o.owner), rec = o.boss ? '전체' : o.owner === rival() ? REC.rival : (REC[o.owner] || '전체');
    var hp = o.mine ? MINEHP : o.boss ? BOSSHP : o.strong ? 130 : 100;
    var pal = !o.boss && bondOk(o.owner) ? bond(o.owner) : 0, hts = (o.boss ? 5 : 3) + (pal >= 200 ? 1 : 0) + (lvAt(o.scope || rec) === 1 ? 3 : 0);      // 「차근차근」은 하트 3개를 더 준다
    stopTimer();   // 앞 전투의 문제 시계가 남아 있으면 끈다
    BT = { o: o, mi: mi, hp: hp, max: hp, hearts: hts, maxHearts: hts, pal: pal, combo: 0, best: 0, lost: 0, hints: 0, scope: o.scope || rec, rec: rec, q: null, tm: null, solved: 0, gauge: 0, boost: 1, wn: 0, wkAll: 0, bg: 0, gst: {}, own: 0, mu: {}, el: 0, fx: 0, home: homeUnit(o.owner), cu: o.boss ? BOSSCU : hp, turn: 0, mn: 0, mp: 1, mss: [], mq: null, msAll: 0, co: o.boss ? shuf([rival()].concat(D.chars.map(function (c) { return c.id; }))) : null };      // co: 마지막 전투에서 옆에 서는 차례. 판마다 섞인다(백지는 그 사람의 괴물을 흉내 낸다). turn: 지금까지 함께 싸운 사람 수
    if (BT.co) BT.co.slice(0, 7).forEach(preChar);
    show('battle'); tune(o.boss || o.owner === rival() ? 'boss' : o.strong ? 'urgent' : 'battle', o.boss ? 'me' : o.owner); SND.sfx('start'); setBackdrop(mi.bg);
    battleFrame();
    var first = function () { if (noWave()) chooseAct(fill(o.intro || '')); else preWave(fill(o.intro || '')); };
    first();
    if (!o.boss && !(o.story && fwNeed('sheet')) && !(DEV && window.__nopick)) scopeFirst(first);
  }
  /* 전투를 시작하기 전에 큰 화면으로 문제 범위를 고른다(2027-01-01 학생들: 아래의 작은 줄로는 고르기 어렵다). 전투 중에는 예전처럼 작은 줄로 바꾼다. */
  function scopeFirst(redo) {
    var cur = BT.scope, rec = BT.rec && BT.rec !== '전체' && MG.unit(BT.rec) ? BT.rec : null, heart = !BT.o.story && !BT.o.boss && BT.rec === BT.home && met(BT.o.owner);
    modal('<div class="bpick"><h2>어느 단원으로 싸울까요?</h2><p class="small">고른 단원에서 식과 문제가 나옵니다. 전투 중에도 바꿀 수 있습니다.</p><div class="bpk"></div></div><button class="btn y" id="bpgo" data-esc="1" style="width:100%;margin-top:12px">이 범위로 시작</button>', function (m) {
      function draw() {
        var u = MG.unit(cur), subj = u ? u.s : cur, via = !!(rec && cur === rec);
        $('.bpk', m).innerHTML = (rec ? '<button class="bpr' + (via ? ' on' : '') + '" data-s="' + esc(rec) + '"><em>' + (heart ? '♥' : '추천') + '</em><b>' + esc(MG.unit(rec).n) + '</b><span>' + esc(MG.unit(rec).s) + '</span></button>' : '') +
          '<div class="bps">' + ['대수', '미적분Ⅰ', '확률과 통계', '전체'].map(function (x) { return '<button data-s="' + x + '" class="' + (!via && x === subj ? 'on' : '') + '">' + x + '</button>'; }).join('') + '</div>' +
          (subj !== '전체' && !via ? '<div class="bpu"><button data-s="' + esc(subj) + '" class="' + (cur === subj ? 'on' : '') + '">모든 단원</button>' + MG.UNITS.filter(function (x) { return x.s === subj; }).map(function (x) { return '<button data-s="' + x.id + '" class="' + (cur === x.id ? 'on' : '') + '">' + esc(x.n) + '</button>'; }).join('') + '</div>' : '<p class="bpn">' + (via ? '다른 단원으로 하려면 위에서 과목을 고릅니다.' : '세 과목의 모든 단원에서 나옵니다.') + '</p>');
        m.querySelectorAll('.bpk [data-s]').forEach(function (b) { b.onclick = function () { SND.sfx('tap'); cur = b.dataset.s; draw(); }; });
      }
      draw();
      $('#bpgo', m).onclick = function () { SND.sfx('tap'); if (m.parentNode) m.parentNode.removeChild(m); if (BT && cur !== BT.scope) { BT.scope = cur; redo(); } };
    });
  }
  /* 문제를 푸는 차례의 화면 틀. 받아치기가 끝날 때마다 다시 그린다. */
  function battleFrame() {
    var o = BT.o, mi = BT.mi, el = $('#battle');
    el.innerHTML = '<div class="field" style="background-image:url(' + BGs.draw(mi.bg) + ')"><div class="mname"><span class="small">' + esc(fill(mi.sub)) + '</span><b>' + esc(mi.name) + '</b><div class="hp"><i id="bhp" style="width:100%"></i></div></div><div class="mon" id="mon" style="background-image:url(' + mi.img + ')"></div><div class="combo" id="bcombo"></div><div class="hearts" id="bhearts"></div><button class="bflee" id="bflee">' + (o.story ? '물러나기' : '그만하기') + '</button></div><div class="timer" id="btimer"><i style="width:100%"></i></div><div id="bbody" style="flex:1;display:flex;flex-direction:column;min-height:0;overflow-y:auto"></div>';
    /* 물러나기는 손이 잘 안 가는 위쪽에 두고, 눌러도 한 번 더 묻는다(답을 내던 손이 그대로 눌러 학교로 나가던 것을 막는다) */
    $('#bflee').onclick = fleeAsk;
    drawStatus();
  }
  function fleeAsk() { SND.sfx('tap'); leaveAsk(BT && BT.o.story ? '물러날까요?' : '여기서 그만할까요?', '이번 판의 진행은 남지 않습니다.'); }
  function drawStatus() {
    $('#bhp').style.width = Math.max(0, BT.hp / BT.max * 100) + '%';
    var h = ''; for (var i = 0; i < BT.maxHearts; i++) h += BT.hearts >= i + 1 ? '♥' : BT.hearts >= i + .5 ? '<span class="hf">♥</span>' : '<span style="opacity:.25">♥</span>'; $('#bhearts').innerHTML = h; $('#bhearts').classList.toggle('m6', BT.maxHearts === 6); $('#bhearts').classList.toggle('many', BT.maxHearts > 6);
    var cb = $('#bcombo'); cb.textContent = BT.combo >= 2 ? BT.combo + ' COMBO' + (BT.combo >= 5 ? ' · 몰입!' : '') : ''; cb.className = 'combo' + (BT.combo >= 5 ? ' fever' : '');
  }
  /* 문제 범위 고르기: 첫 줄은 교과, 교과를 고르면 둘째 줄에 그 교과의 단원이 나온다. 값은 '전체' · 교과 이름 · 단원 id */
  function scopeHtml(cur, rec, heart) {
    var u = MG.unit(cur), subj = u ? u.s : cur, viaRec = !!(rec && rec !== '전체' && cur === rec);
    var opts = (rec && rec !== '전체' ? [[rec, (heart ? '♥ ' : '추천 · ') + MG.unit(rec).n]] : []).concat([['대수', '대수'], ['미적분Ⅰ', '미적분Ⅰ'], ['확률과 통계', '확률과 통계'], ['전체', '전체']]);
    var h = '<div class="scope">' + opts.map(function (x) { var on = x[0] === cur || (!viaRec && x[0] === subj); return '<button data-s="' + esc(x[0]) + '" class="' + (on ? 'on' : '') + '">' + esc(x[1]) + '</button>'; }).join('') + '</div>';
    if (subj !== '전체' && !viaRec) h += '<div class="scope units"><button data-s="' + esc(subj) + '" class="' + (cur === subj ? 'on' : '') + '">모든 단원</button>' + MG.UNITS.filter(function (x) { return x.s === subj; }).map(function (x) { return '<button data-s="' + x.id + '" class="' + (cur === x.id ? 'on' : '') + '">' + esc(x.n) + '</button>'; }).join('') + '</div>';
    return h;
  }
  /* 큰 단추로 범위를 고르는 칸. 전투 앞의 창(scopeFirst)과 같은 모양을 이야기 속 놀이의 시작 카드에서도 쓴다
     (2027-01-02 민우: "게임 스토리에서 속공이나 대사 중 문제풀이 같은 활동에서도 시작 전 단원 선택할 수 있게 해줘."). ok 가 있으면 ok(단원 id) 가 참인 단원만 보인다 */
  function pickHtml(cur, rec, ok) {
    var u = MG.unit(cur), subj = u ? u.s : cur, via = !!(rec && cur === rec);
    return '<div class="bpk">' + (rec ? '<button class="bpr' + (via ? ' on' : '') + '" data-s="' + esc(rec) + '"><em>추천</em><b>' + esc(MG.unit(rec).n) + '</b><span>' + esc(MG.unit(rec).s) + '</span></button>' : '') +
      '<div class="bps">' + ['대수', '미적분Ⅰ', '확률과 통계', '전체'].map(function (x) { return '<button data-s="' + x + '" class="' + (!via && x === subj ? 'on' : '') + '">' + x + '</button>'; }).join('') + '</div>' +
      (subj !== '전체' && !via ? '<div class="bpu"><button data-s="' + esc(subj) + '" class="' + (cur === subj ? 'on' : '') + '">모든 단원</button>' + MG.UNITS.filter(function (x) { return x.s === subj && (!ok || ok(x.id)); }).map(function (x) { return '<button data-s="' + x.id + '" class="' + (cur === x.id ? 'on' : '') + '">' + esc(x.n) + '</button>'; }).join('') + '</div>' : '<p class="bpn">' + (via ? '다른 단원으로 하려면 위에서 과목을 고릅니다.' : '세 과목의 모든 단원에서 나옵니다.') + '</p>') + '</div>';
  }
  function pickBind(root, onPick) { root.querySelectorAll('.bpk [data-s]').forEach(function (b) { b.onclick = function (e) { e.stopPropagation(); SND.sfx('tap'); onPick(b.dataset.s); }; }); }
  function scopeBind(root, onPick) {
    root.querySelectorAll('.scope button').forEach(function (b) { b.onclick = function () { SND.sfx('tap'); onPick(b.dataset.s); }; });
    /* 고른 범위가 옆으로 밀려 안 보이는 일이 없게, 그 단추가 보이는 데까지 줄을 민다 */
    var row = root.querySelector('.scope:not(.units)'), on = row && row.querySelector('.on');
    if (on) { var ra = on.getBoundingClientRect(), rb = row.getBoundingClientRect(); if (rb.width > 0 && ra.right > rb.right - 10) row.scrollLeft += ra.right - rb.right + 10; else if (rb.width > 0 && ra.left < rb.left + 10) row.scrollLeft -= rb.left + 10 - ra.left; }
  }
  function scopeName(cur) { var u = MG.unit(cur); return u ? u.s + ' · ' + u.n : cur; }
  function scopeBar() { return scopeHtml(BT.scope, BT.rec, !BT.o.story && !BT.o.boss && BT.rec === BT.home && met(BT.o.owner)); }
  /* 마지막 전투의 한마디: 받아치기나 미사일을 함께 넘긴 사람이 사이의 깊이에 맞는 말을 한다(받아치기가 없는 판에서는 한 문제 맞힐 때마다 다음 사람). 뒤로 가거나 범위를 바꿔도 같은 말이 남아 있다. */
  function bossCheer() { var n = BT.turn || BT.solved, id = n ? BT.co[(n - 1) % BT.co.length] : '', x = id && EX.finale.cheer[id][endTier(id)]; return x ? { id: id, t: fill(x[0]), e: x[1] } : null; }
  function sayRow(sy) { return '<div class="line" style="display:flex;gap:8px;align-items:center">' + face(sy.id, sy.e) + '<span><b>' + esc(nameOf(sy.id)) + '</b> · ' + esc(sy.t) + '</span></div>'; }
  function chooseAct(msg) {
    stopTimer(); BT.q = null; $('#btimer i').style.width = '100%'; $('#battle').classList.remove('figq');
    var owner = BT.o.owner, cheer = '', zf = zfit(BT.scope), fitT = Math.min(2, zf);
    if (BT.fl >= 2 && BT.lastT < 2) { msg = (msg ? msg + ' ' : '') + '거뜬하다. 한 단계 올려도 되겠다.'; BT.fl = 0; } else if (BT.fl <= -2 && BT.lastT > 1) { msg = (msg ? msg + ' ' : '') + '한 단계 내려서 감을 잡고 다시 오자.'; BT.fl = 0; }
    var sy = BT.o.boss ? bossCheer() : BT.say;
    if (sy) cheer = sayRow(sy);
    if (BT.missHtml) cheer += BT.missHtml;
    /* 공격 단추는 맨 아래(엄지가 닿는 곳), 범위 고르기는 그 바로 위. 제출을 누르던 자리에 뒤로 가는 단추가 오지 않게 한다.
       공격은 암산 · 개념 둘뿐이다: 전투에는 시간제한이 있고(「차근차근」만 없다) 휴대폰으로는 받아 적기 어려워, 써서 풀어야 하는 계산 단계는 시간제한이 없는 곳(맞춤 연습 · 수능 기출)에서만 낸다. */
    var gn = !BT.wn && !noWave() ? gimNote(gimOf()) : '';      // 단원을 골라 들어온 연습은 받아치기에 앞서 문제부터 시작한다. 괴물의 버릇은 그때도 첫 화면에 적는다
    $('#bbody').innerHTML = '<div class="line">' + (msg ? '<b>' + esc(msg) + '</b><br>' : '') + '어떤 공격으로 풀까? 둘 다 눈으로 보고 암산으로 풀린다. 한 번 더 생각해야 하는 개념 쪽이 피해가 크다. 문제 범위는 공격 단추 위에서 고른다.' + (BT.o.story && !BT.o.boss && fwNeed('sheet') ? '<br><span class="fwl1">첫 공격은 풀이를 보면서 같이 풉니다.</span>' : '') + (gn ? '<br><span class="gimn">이 괴물의 버릇 · ' + esc(gn) + '</span>' : '') + '</div>' + cheer +
      '<div class="actdock">' + (zf >= 3 ? '<div class="line" style="min-height:0;padding-top:0;font-size:13px;color:var(--chalk)">' + (zf >= 4 ? '이 범위는 계산 단계까지 찼다. 학교 화면의 「수능 기출」에 도전할 때다.' : '이 범위는 개념 단계까지 찼다. 써서 푸는 문제는 학교 화면의 「예제 풀이」에서 시간제한 없이 푼다.') + '</div>' : '') + scopeBar() +
      '<div class="acts two">' + [1, 2].map(function (t) { return '<button class="act t' + t + (t === fitT ? ' fit' : '') + '" data-t="' + t + '"><b>' + TNAME[t] + '</b><span>피해 ' + DMG[t] + ' · ' + (noLimit() ? '시간제한 없음' : actSec(t) + '초') + '</span>' + (t === fitT ? '<em>지금 딱 맞음</em>' : '') + '</button>'; }).join('') + '</div></div>';
    /* 「계속」을 눌러 막 돌아온 직후 0.4초 동안은 공격 단추가 눌리지 않는다(제출을 연달아 누르던 손이 다음 문제를 열지 않게) */
    $('#bbody').querySelectorAll('.act').forEach(function (b) { b.onclick = function () { if (BT.lock && Date.now() < BT.lock) return; SND.sfx('tap'); ask(+b.dataset.t); }; });
    scopeBind($('#bbody'), function (v) { BT.scope = v; chooseAct(msg); });
  }
  function stopTimer() { if (BT && BT.tm) { clearInterval(BT.tm); BT.tm = null; } var b = $('#btimer'); if (b) b.style.visibility = noLimit() ? 'hidden' : ''; }
  function noLimit() { return !!BT && lvAt(BT.scope) === 1; }      // 「차근차근」은 전투의 문제지에 시간제한이 없다(시간 막대도 감춘다)
  /* 한 문제에 주는 시간(초). 보스는 0.8배. 그 범위의 수준이 「차근차근」이면 시간제한이 없다(아래 초는 빨리 풀었을 때의 덤을 셈하는 데만 쓴다). 공격 단추에 적히는 초가 기본이고, 글이 긴 문제는 읽는 만큼 더 준다(readSec).
     readSec: 20자를 넘는 글은 5자에 1초씩, 많아야 15초. 이야기 속 속공 · 한 문제 승부에도 쓴다(거기서는 더한 시간을 화면에 적는다). */
  function readSec(n) { return Math.min(15, Math.max(0, Math.round((n - 20) / 5))); }
  function actSec(t) { return Math.round(TT[t] * (BT.o.boss ? .8 : 1) * ease(BT.scope, 1.5)); }
  /* 백지의 문제: 오답노트에 남은 것 가운데 고른 단계(암산 · 개념)와 범위에 맞고 이 판에 아직 안 나온 것 하나 */
  function wrongFor(t) { var us = zunits(BT.scope).map(function (u) { return u.id; }), a = S.wrong.filter(function (w) { return !w.fixed && w.t === t && us.indexOf(w.u) >= 0 && !BT.mu['w' + w.q]; }), w = a.length ? a[Math.floor(Math.random() * a.length)] : null; if (w) BT.mu['w' + w.q] = 1; return w; }
  function ask(t) {
    var old = BT.o.mine ? wrongFor(t) : null, q = old || MG.gen(BT.scope, t, 2); BT.q = q; BT.wrongs = 0; BT.hintN = 0; BT.hintC = 0; BT.lastT = t; BT.t0 = Date.now(); BT.limit = actSec(t) + readSec(MG.textLen(q.q)); BT.say = null; BT.missHtml = '';
    var fwb = !!BT.o.story && !BT.o.boss && !old && fwNeed('sheet');
    sheet($('#bbody'), q, { tries: 3, hint: true, follow: fwb, yes: 'yesbig', tag: old ? '오답노트 · ' + MG.unit(q.u).n : '', onSubmit: grade, onBack: function () { chooseAct(''); } });
    stopTimer();
    if (fwb) { var tb0 = $('#btimer'); if (tb0) tb0.style.visibility = 'hidden'; }
    if (noLimit() || fwb) return;
    var tm = BT.tm = setInterval(function () {
      if (!BT || BT.tm !== tm) { clearInterval(tm); return; }   // 전투가 바뀌었거나 끝났으면 이 시계는 스스로 꺼진다
      if (HELP) { BT.t0 += 200; return; }
      var el = (Date.now() - BT.t0) / 1000, r = Math.max(0, 1 - el / BT.limit), bar = $('#btimer');
      if (!bar) return stopTimer(); bar.firstChild.style.width = r * 100 + '%'; if (r < .25 && r > 0 && !bar.classList.contains('warn')) SND.sfx('warn'); bar.classList.toggle('warn', r < .25);
      if (r <= 0) { BT.t0 = Date.now(); hurt('시간 초과! ' + BT.mi.name + '의 반격.'); }
    }, 200);
  }
  function hurt(msg) {
    BT.hearts--; BT.lost++; BT.combo = 0; SND.sfx('hurt'); drawStatus();
    var st = $('#stage'); st.style.animation = 'shake .3s'; setTimeout(function () { st.style.animation = ''; }, 320);
    var ln = $('#bmsg'); if (ln) ln.innerHTML = '<b style="color:var(--red)">' + esc(msg) + '</b>';
    if (BT.hearts <= 0) { stopTimer(); setTimeout(lose, 500); }
  }
  function grade(ok, sh) {
    var q = BT.q, t = q.t, el = (Date.now() - BT.t0) / 1000;
    if (!ok && BT.wrongs === 1 && !BT.o.mine && S.wrong.indexOf(q) < 0) { addWrong(q, 'b'); save(); }      // 전투에서는 한 번만 틀려도 오답노트의 「전투」 칸에 남는다
    if (ok) {
      if (sh && sh.follow) fwDone('sheet');
      stopTimer(); BT.combo++; BT.best = Math.max(BT.best, BT.combo); BT.solved++; if (q.u === BT.home) BT.own++; if (BT.o.mine && S.wrong.indexOf(q) >= 0 && !q.fixed) { q.fixed = true; BT.fx++; addChalk(8); mission('fix', 1); } S.stat.solved++; S.stat.maxCombo = Math.max(S.stat.maxCombo, BT.combo);
      BT.fl = BT.wrongs === 0 && BT.hintN === 0 && el < BT.limit * .5 ? Math.max(0, BT.fl || 0) + 1 : 0;
      var crit = el < BT.limit * .4, mult = Math.max(.2, 1 - .2 * (BT.wrongs + (BT.hintC || 0))) * (crit ? 1.5 : 1) * (1 + .08 * Math.min(BT.combo, 5)) * (BT.combo >= 5 ? 1.3 : 1);
      var boost = BT.boost > 1; var dmg = Math.round(DMG[t] * mult * (BT.boost || 1) * (BT.pal >= 100 ? 1.1 : 1)); var h0 = BT.hp; BT.hp -= dmg; BT.boost = 1; if (msOn()) BT.hp = Math.max(BT.hp, Math.min(h0, BT.max * .05));   /* 마지막 한 방은 다 같이 쏘는 분필 미사일로 낸다 */
      addChalk(CHALK[t] + (crit ? 1 : 0)); S.xp += t * 10; master(q.u, BT.wrongs === 0);
      mission('solve', 1); mission('combo', BT.combo, true); if (crit) mission('crit', 1); var sj = MG.unit(q.u).s; mission(sj === '대수' ? 'a' : sj === '미적분Ⅰ' ? 'c' : 'p', 1);
      SND.sfx('hit', 1, .8); if (BT.combo === 3 || (BT.combo >= 5 && BT.combo % 5 === 0)) setTimeout(function () { SND.sfx('combo', 1.335); }, 330); var m = $('#mon'); m.classList.add('hit'); setTimeout(function () { m.classList.remove('hit'); }, 300);
      var d = document.createElement('div'); d.className = 'dmg' + (crit ? ' crit' : ''); d.textContent = (crit ? '크리티컬 ' : boost ? '반격 ' : '') + dmg; $('#battle .field').appendChild(d); setTimeout(function () { d.remove(); }, 1000);
      document.body.classList.toggle('fever-bg', BT.combo >= 5);
      drawStatus(); save();
      if (BT.hp <= 0) { m.classList.add('dead'); SND.bgm(null); SND.sfx('win'); setTimeout(win, 900); return; }
      sh.after(function () { BT.lock = Date.now() + 400; if (noWave()) chooseAct('정답! ' + (crit ? '빠른 풀이로 크리티컬. ' : '') + dmg + ' 피해.'); else nextTurn(); });
    } else if (BT.wrongs >= 3) {
      BT.fl = Math.min(0, BT.fl || 0) - 1;
      stopTimer(); master(q.u, false); if (S.wrong.indexOf(q) < 0) addWrong(q, 'b'); hurt('3번 틀렸다. 풀이를 보고 다음에 다시.'); save();
      if (BT.hearts > 0) sh.after(function () { BT.lock = Date.now() + 400; if (noWave()) chooseAct(''); else nextTurn(); });
    }
  }
  function win() {
    if (!BT) return;
    document.body.classList.remove('fever-bg'); stopTimer();
    var stars = BT.lost === 0 && BT.hints === 0 ? 3 : BT.lost <= 1 ? 2 : 1, ch = BT.o.mine ? 20 : BT.o.boss ? 60 : BT.o.strong ? 18 : 10;
    addChalk(ch); S.xp += 30; if (BT.o.owner && BT.o.owner !== 'boss') { BT.bg += addBond(BT.o.owner, BT.o.story ? (BT.o.owner === rival() ? (BT.o.strong ? 10 : 6) : BT.o.strong ? SB.b2 : SB.b1) : freeHome() ? FREEB : 0, true, !!BT.o.story); BT.bk = (BT.bk || 0) + BKEPT; } save();
    var o = BT.o, mi = BT.mi;
    modal('<h2>' + esc(mi.name) + ' — ' + (!o.story || o.boss ? '흩어졌다' : o.strong ? '손바닥만 해졌다' : '한 뼘 줄었다') + '</h2><div class="stars">' + [1, 2, 3].map(function (i) { return i <= stars ? '★' : '<span class="o">★</span>'; }).join('') + '</div>' +
      '<div class="kv"><span>맞힌 문제</span><b>' + BT.solved + '</b></div>' + (BT.wkAll ? '<div class="kv"><span>받아친 식</span><b>' + BT.wkAll + '</b></div>' : '') + (BT.msAll ? '<div class="kv"><span>쏘아 맞힌 분필</span><b>' + BT.msAll + '</b></div>' : '') + (o.mine && BT.el ? '<div class="kv"><span>다시 받아친 덮어 둔 식</span><b>' + BT.el + '</b></div>' : '') + (o.mine && BT.fx ? '<div class="kv"><span>극복한 오답</span><b>' + BT.fx + '</b></div>' : '') + '<div class="kv"><span>최고 콤보</span><b>' + BT.best + '</b></div><div class="kv"><span>분필</span><b>+' + (ch + BT.fx * 8) + '</b></div>' + (o.owner && bondOk(o.owner) ? '<div class="kv"><span>' + esc(nameOf(o.owner)) + wa(nameOf(o.owner)) + '의 인연</span><b>' + (BT.bg ? '+' + BT.bg + ' · ' + bondTxt(o.owner) : BT.bk ? '+' + BT.bk + ' · 이야기를 마친 뒤에' : bondTxt(o.owner)) + '</b></div>' : '') +
      '<button class="btn y" id="wok" style="width:100%;margin-top:14px">계속</button>', function (m) { $('#wok', m).onclick = function () { m.remove(); BT = null; if (o.onWin) o.onWin(); else hub(); }; });
    bondFlush();
  }
  function lose(missHtml, why) {
    if (!BT) return;
    document.body.classList.remove('fever-bg'); SND.bgm(null); SND.sfx('lose');
    var o = BT.o, sc = BT.scope;
    modal('<h2>집중력이 바닥났다</h2><p>덮어 둔 문제는 도망가지 않는다. ' + (why || (missHtml != null ? '놓친 식은 다음에 다시 온다.' : '틀린 문제는 오답노트에 남았다.')) + ' 숨 고르고 다시 해 보자.</p>' + (lvAt(sc) !== 1 ? '<p class="small" style="margin:8px 0 0">자꾸 막히면 도움을 더 받을 수 있습니다. <button class="lnk" id="llv">수준 바꾸기</button></p>' : '') + (BT.bg && bondOk(o.owner) ? '<div class="kv"><span>' + esc(nameOf(o.owner)) + wa(nameOf(o.owner)) + '의 인연</span><b>+' + BT.bg + ' · ' + bondTxt(o.owner) + '</b></div>' : '') + (missHtml || '') + '<div class="row" style="margin-top:12px"><button class="btn" id="lback">학교로</button><button class="btn y" id="lre">다시 도전</button></div>',
      function (m) { if (missHtml) { m.classList.add('wvres'); fight().fit(m); } $('#lback', m).onclick = function () { m.remove(); BT = null; hub(); }; $('#lre', m).onclick = function () { m.remove(); battle(o); };
        if ($('#llv', m)) $('#llv', m).onclick = function () { SND.sfx('tap'); levelForm(function (ok) { if (!ok) return; toast('수준을 바꿨습니다'); var ln = $('#llv', m); if (ln && lvAt(sc) === 1) ln.parentNode.remove(); }, 'set'); }; });
  }
  /* 자유 전투: 만난 사람 가운데 한 사람을 골라 그 사람의 덮어 둔 문제와 싸운다(라이벌은 그의 장을 마친 뒤부터).
     범위는 그 사람의 단원에서 시작하고, 다른 단원으로 바꿔 풀 수도 있다.
     인연: 이겼을 때, 이번 판에 맞힌 문제의 절반 이상이 그 사람 단원의 것이면 FREEB. 범위 단추에서 ♥ 가 붙은 것이 그 단원이다.
     단원을 정해 들어오는 연습(개념 공부 · 단원 숙련도)은 그 단원의 주인을 만났으면 그 사람을, 아니면 만난 사람 가운데 아무나 세운다. */
  var FREEB = 4;
  function homeUnit(id) { return !id || id === 'boss' ? '' : id === rival() ? REC.rival : (REC[id] || ''); }
  function freeIds() { var a = D.chars.filter(function (c) { return met(c.id); }).map(function (c) { return c.id; }); if (cleared(rival())) a.push(rival()); return a; }
  function freeHome() { return !!BT && !BT.o.story && !BT.o.boss && freeIds().indexOf(BT.o.owner) >= 0 && BT.own > 0 && BT.own * 2 >= BT.solved; }
  /* 주인공의 칸: 다른 사람처럼 그 장(최종장)의 첫 장면을 본 뒤에 생긴다. 그 전에는 목록에도 알림에도 흔적을 두지 않는다.
     「백지」는 마지막 전투와 같은 꼴(친구들의 괴물 흉내 · 미사일)이고 체력만 절반이다. 식은 내가 놓쳐서 덮인 것부터, 문제는 오답노트에 남은 것부터 들고 온다. */
  var MINEHP = 300;
  function mineOn() { return S.ch > 16 || (S.ch === 16 && S.node > 0); }
  function wrongLeft() { return S.wrong.filter(function (w) { return !w.fixed; }).length; }
  function mineTxt() { var a = cdPile(), b = wrongLeft(); return a || b ? [a ? '덮어 둔 식 ' + a : '', b ? '오답 ' + b : ''].filter(Boolean).join(' · ') : '덮어 둔 것 없음'; }
  function mineRow() { var m = monInfo('boss'); return '<button data-f="boss">' + face(S.av, 'n') + '<b>' + esc(given(S.av)) + '<em class="me">' + mineTxt() + '</em></b><span class="fw2">' + esc(m.name) + ' · 모든 단원</span><u class="fm" style="background-image:url(' + m.img + ')"></u></button>'; }
  function freePage() {
    var ids = freeIds(); if (!ids.length) return freeGo();
    var body = '<div class="fwho">' + ids.map(function (id) {
      var u = MG.unit(homeUnit(id)), b = bond(id);
      return '<button data-f="' + id + '">' + face(id, 'n') + '<b>' + esc(given(id)) + '<em>♥ ' + b + '/' + bondCap(b) + '</em></b><span class="fw2">' + esc(monInfo(id).name) + (u ? ' · ' + esc(u.n) : '') + '</span><u class="fm" style="background-image:url(' + monSrc(id) + ')"></u></button>';
    }).join('') + (mineOn() ? mineRow() : '') + '</div>';
    if (mineOn() && S.cl.me !== 2) { S.cl.me = 2; save(); }
    var el = page('자유 전투', body);
    el.querySelectorAll('[data-f]').forEach(function (b) { b.onclick = function () { SND.sfx('tap'); freeGo(b.dataset.f); }; });
  }
  function freeGo(id, unit, msg) {
    if (id === 'boss' && mineOn()) return battle({ owner: 'boss', boss: true, mine: true, strong: false, story: false, onWin: freePage, scope: '전체', intro: '「백지」. 내가 덮어 둔 문제가 다시 고개를 든다.' });
    var pool = freeIds(), ow = unit ? exOwner(unit) : '';
    if (!id || pool.indexOf(id) < 0) id = ow && pool.indexOf(ow) >= 0 ? ow : pool.length ? pool[Math.floor(Math.random() * pool.length)] : 'c08';
    battle({ owner: id, strong: false, story: false, onWin: unit || !pool.length ? hub : freePage, scope: unit || homeUnit(id) || '전체', intro: pool.length ? '「' + monInfo(id).name + '」. ' + given(id) + '의 덮어 둔 문제가 다시 고개를 든다.' : '연습 전투.' });
    if (unit) { BT.rec = unit; chooseAct(msg || ''); }
  }
  /* ════════ 받아치기 ════════
     괴물의 차례에는 식이 몰려온다(화면과 손동작은 fight.js). 여기서는 어떤 식이 오는지, 받아치거나 놓쳤을 때 무슨 일이 생기는지를 정한다.
     카드 기록 S.cd[종류] = [도움 없이 받아친 수, 책상에 닿은 수, 덮어 둔 칸(0 없음 · 1~5), 다시 오는 날, 만난 수]
     닿은 식은 「덮어 둔 문제」가 되어 곧바로 다시 오고, 도움 없이 받아칠 때마다 1 · 3 · 7 · 16일 뒤로 밀린다. 다섯 번을 다 받아치면 끝난다(미룰수록 자라고, 끝까지 풀면 줄어든다).
     빠르기 S.pc(클수록 느리다)는 한 판마다 맞춘다: 닿거나 아슬아슬하면 느려지고, 화면 위쪽에서 여유 있게 받아칠 때만 조금 빨라진다. 단원마다 도움 없이 받아친 수가 쌓여야 어려운 카드가 섞인다. */
  var CGAP = [0, 0, 1, 3, 7, 16], BK = {}, GRAD = 0, RUS = { scope: '전체', pid: '' };
  var EVE = { start: 'n', combo: 't', hurt: 'x', assist: 's', gim: 's', perf: 's', ok: 'n', bad: 'f', rg: 's', rb: 'n' };
  var ASN = { slow: '느리게', freeze: '멈춤', clear: '둘 치우기', mark: '실마리', double: '2배', shield: '한 번 막기', heal: '하트 회복' };
  function fight() { return FTM || (FTM = FIGHT.make({ $: $, esc: esc, MX: MX, MG: MG, SND: SND, buzz: buzz, stage: $('#stage'), DEV: DEV })); }
  function noWave() { return !FIGHT || !MG.card || !!(DEV && window.__nowave); }
  function dayNo() { var d = new Date(); return Math.floor((d.getTime() - d.getTimezoneOffset() * 60000) / 86400000); }
  function iga(n) { var c = n ? n.charCodeAt(n.length - 1) : 0; return c >= 0xAC00 && c <= 0xD7A3 && (c - 0xAC00) % 28 ? '이' : '가'; }
  function cdOf(g) { return S.cd[g] || (S.cd[g] = [0, 0, 0, 0, 0]); }
  function cdDue(kinds) { var t = dayNo(); return Object.keys(S.cd).filter(function (g) { var r = S.cd[g], f = CMAP[g]; return f && r[2] > 0 && r[3] <= t && (!kinds || kinds.indexOf(f.k) >= 0); }); }
  function cdPile() { return Object.keys(S.cd).filter(function (g) { return CMAP[g] && S.cd[g][2] > 0; }).length; }
  function unitClean(u) { var n = 0; (MG.cards[u] || []).forEach(function (g) { var r = S.cd[g.id]; if (r) n += r[0]; }); return n; }
  function lvCap(u) { var n = unitClean(u), ez = lvAt(u) === 1, top = ez ? 2 : 3, cap = ez ? (n < 24 ? 1 : 2) : n < 8 ? 1 : n < 24 ? 2 : 3; while (cap < top && (MG.cards[u] || []).filter(function (g) { return g.lv <= cap; }).length < 5) cap++; return cap; }   // 쉬운 종류가 다섯이 안 되는 단원은 한 단계 더 연다
  function hasKind(scope, k) { var us = zunits(scope).map(function (u) { return u.id; }); return MG.cardList.some(function (g) { return g.k === k && us.indexOf(g.u) >= 0; }); }
  function learned() { return 'v' + (S.wt & 16 ? 'o' : '') + (S.wt & 2 ? 'c' : '') + (S.wt & 4 ? 's' : ''); }
  function shuf(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), x = a[i]; a[i] = a[j]; a[j] = x; } return a; }
  /* 처음 만나는 손동작은 첫 식을 멈춰 세우고 하는 법을 알려 준다 */
  function tutKind(scope) { return !(S.wt & 1) ? 'v' : !(S.wt & 16) && hasKind(scope, 'o') ? 'o' : !(S.wt & 2) && hasKind(scope, 'c') ? 'c' : !(S.wt & 4) && hasKind(scope, 's') ? 's' : ''; }
  function tutItem(scope, k) {
    var c = MG.card(scope, { kinds: k, lv: 1 }), tip;
    var why = c.why ? MX.html(PW(c.why)) + '<br>' : '';
    if (k === 'v') tip = '이 식의 값을 자판으로 치고 <b>「치기」</b>.<br>식이 아래 책상에 닿기 전에 받아친다.<span class="wvta">' + why + '이 식의 값은 <b>' + MX.ans(c.a) + '</b>. 반짝이는 단추를 차례로 누른다.</span>';
    else if (k === 'o') tip = '적힌 말이 <b>늘 맞으면 ○</b>, 아니면 <b>✕</b> 를 누른다.<br>한 번 누르면 바로 판정된다.<span class="wvta">' + why + '이 말은 <b>' + (c.ok ? '맞다. ○' : '틀리다. ✕') + '</b> 를 누른다.</span>';
    else if (k === 'c') tip = '두 식을 견주어 빈칸에 들어갈 <b>부등호</b>를 화면에 크게 긋는다.<br>값이 같으면 가로줄을 긋는다.<span class="wvta">' + why + '이 식에서는 아래처럼 긋는다.</span>' + fight().svgPath(c.rel, 110, 50, 'wvd');
    else tip = '이 함수의 그래프가 <b>오르내리는 모양</b>을<br>왼쪽에서 오른쪽으로 긋는다.<span class="wvta">' + why + '이 식에서는 아래처럼 긋는다.</span>' + fight().svgPath(c.pat, 130, 50, 'wvd');
    return { card: c, tut: k, tip: tip };
  }
  /* 처음 두 번 만나는 종류는 내려오는 도중에 실마리가 뜬다(실마리를 보고 받아친 것은 '도움 없이'로 세지 않는다) */
  function itemOf(c) { var seen = (S.cd[c.gid] || [])[4] || 0; return { card: c, ghostAt: seen < 2 ? .5 : 9, hint: seen < 2 && c.k === 'v' ? PW(c.why) : '' }; }
  /* 「기초부터」(S.lv.z, 2026-12-30 민우 "공통수학1,2와 중학수학 기본 개념도 모르는 애들도"): 전투의 물결마다 그 단원에 필요한 중학 수학 · 공통수학 식이 먼저 온다(첫 물결 2개, 마지막 싸움 3개, 그 뒤 물결 1개).
     어느 기초 주제인지는 그 단원의 「먼저 알아 둘 것」이 가리키는 기초 다지기 주제(ZLINK)에서 고른다. 덮어 둔 식으로 남지 않고(S.cd 에 안 적음), 러시 · 복습 · 여느 식의 자리에는 섞이지 않는다. */
  function zTopics(scope) {
    var L = window.ZLINK || {}, P = window.PREREQ || {}, seen = {}, out = [];
    zunits(scope).forEach(function (u) { (P[u.id] || []).forEach(function (x) { var k = L[x[0]]; if (k && !seen[k]) { seen[k] = 1; out.push(k); } }); });
    return out.length ? out : ['Z1.int', 'Z1.expr'];
  }
  function zBase(scope, n, kinds) {
    var tps = zTopics(scope), out = [], avoid = [], i, c;
    for (i = 0; i < n; i++) { c = MG.zcard(tps, { kinds: kinds, avoid: avoid }); if (!c) break; avoid.push(c.gid); out.push({ card: c, ghostAt: .5, hint: c.k === 'v' ? PW(c.why) : '', zb: 1 }); }
    return out;
  }
  function waveItem(scope, kinds, avoid, lv) { return itemOf(MG.card(scope, { kinds: kinds, lv: lv || lvCap, avoid: avoid })); }
  /* 새 손동작을 배우는 판이면 맨 앞에 배우는 식 하나를 세우고, 괴물의 버릇은 그다음 식부터 시작한다(배우는 판에서도 버릇과 그 안내가 빠지지 않는다). */
  /* 백지가 들고 올 식: 덮어 둔 것 가운데 이 판에 아직 안 나온 것. 오늘 다시 올 차례인 것부터, 그다음은 아직 날이 안 된 것 */
  function cdMine(kinds) { var t = dayNo(), a = shuf(Object.keys(S.cd).filter(function (g) { var r = S.cd[g], f = CMAP[g]; return f && r[2] > 0 && !BT.mu[g] && kinds.indexOf(f.k) >= 0; })); return a.filter(function (g) { return S.cd[g][3] <= t; }).concat(a.filter(function (g) { return S.cd[g][3] > t; })); }
  function wavePlan(scope, n, elite, gim, glv, mine) {
    var tk = tutKind(scope), kinds = learned() + (tk && tk !== 'v' ? tk : ''), plan = [], avoid = [], slots = {}, tut = tk ? tutItem(scope, tk) : null, i, c, it;
    if (tut) { n--; avoid.push(tut.card.gid); }
    var zb = S.lv.z && !tut && !mine && MG.zcard ? zBase(scope, Math.min(n - 3, BT && BT.wn > 1 ? 1 : BT && BT.o && BT.o.boss ? 3 : 2), kinds.replace('s', '')) : [];   // 기초 식. 새 손동작을 배우는 판과 백지의 판에는 넣지 않는다
    n -= zb.length;
    if (!FD.gim || !FD.gim[gim]) gim = '';
    if (tk !== 'v') (mine ? cdMine(kinds) : shuf(cdDue(kinds))).slice(0, elite).forEach(function (g) { if (mine) BT.mu[g] = 1; var p, guard = 0; do { p = 1 + Math.floor(Math.random() * (n - 1)); } while (slots[p] && ++guard < 20); if (!slots[p]) slots[p] = g; });
    for (i = 0; i < n; i++) {
      if (slots[i] && (c = MG.cardById(slots[i]))) it = { card: c, elite: true };
      else it = waveItem(scope, kinds, avoid, gim === 'tails' ? 1 : 0);
      plan.push(it); avoid.push(it.card.gid);
    }
    if (gim && gimPlan(plan, scope, kinds, gim, glv || 1, avoid) === false) gim = '';      // 버릇을 차릴 수 없는 물결(열쇠로 세울 식이 모자람)은 버릇 없이 간다
    if (tut) plan.unshift(tut);
    if (zb.length) plan = zb.concat(plan);
    plan.gim = gim;
    return plan;
  }
  /* 괴물의 버릇에 맞게 식의 차례에 표시를 붙인다(화면과 움직임은 fight.js).
     beg 뒤따라올 부탁({ q, a, why, tx }) · armor 기사의 두 번째 식 · trio 꼬리 묶음 · key 열쇠(kfit 맞는 열쇠) · door 문 · pnt 물감 묶음 · pair 펼친 쪽 묶음 */
  function twinOf(scope, a) {          // 답이 같은 다른 식(모양은 다르고 값은 같다). 마흔 번 안에 못 찾으면 없다
    for (var i = 0; i < 40; i++) {
      var c = MG.card(scope, { kinds: a.k, lv: lvCap, avoid: [a.gid] });
      if (c.k !== a.k || (c.c || '') + (c.q || c.l + '|' + c.r) === (a.c || '') + (a.q || a.l + '|' + a.r)) continue;
      if (a.k === 'v' ? MG.same(c.a, a.a) : a.k === 'c' ? c.rel === a.rel : a.k === 's' ? c.pat === a.pat : false) return c;
    }
    return null;
  }
  /* 종이학의 부탁에 실을 식. 그 과목에서 먼저 배우는 단원의 것만 쓴다(대수: 지수와 로그, 삼각함수부터는 tan 도 · 미적분Ⅰ: 함수의 극한 · 확률과 통계: 순열과 조합).
     한 전투의 첫 물결에는 값이 있는 식과 없는 식이 하나씩은 꼭 나오고, 한 전투 안에서는 같은 식을 되도록 다시 쓰지 않는다. */
  function askPool(scope) {
    var R = FD.reqs || {}, u = MG.unit(scope), s = u ? u.s : scope, ks, a = [];
    if (s === '대수') ks = u && (u.id === 'A1' || u.id === 'A2') ? ['A1'] : ['A1', 'A3'];
    else if (s === '미적분Ⅰ') ks = ['C1'];
    else if (s === '확률과 통계') ks = ['P1'];
    else ks = ['A1', 'A3', 'C1', 'P1'];
    ks.forEach(function (k) { (R[k] || []).forEach(function (r) { a.push(r); }); });
    return a;
  }
  function askPicks(scope, k) {
    var G = (BT && BT.gst) || {}, used = G.rqs || (G.rqs = []), all = askPool(scope), pool = all.filter(function (r) { return used.indexOf(r[0]) < 0; }), tx = shuf((FD.asks || ['']).slice()), out = [];
    if (pool.length < k) { used.length = 0; pool = all.slice(); }
    shuf(pool);
    if (!G.rq1) {       // 첫 물결: 하나는 풀어 줄 것, 하나는 거절할 것
      G.rq1 = 1; var y = pool.filter(function (r) { return r[1] != null; })[0], no = pool.filter(function (r) { return r[1] == null; })[0];
      if (y && no) { out.push(y, no); pool = pool.filter(function (r) { return r !== y && r !== no; }); }
    }
    while (out.length < k && pool.length) out.push(pool.shift());
    out.forEach(function (r) { used.push(r[0]); });
    return shuf(out).map(function (r, i) { return { q: r[0], a: r[1], why: r[2], tx: tx[i % tx.length] }; });
  }
  /* 자물쇠의 「열쇠」 셋: 물결의 맨 앞에 값이 서로 다른 '치기' 식 셋을 한 줄에 나란히 세운다. 답이 가장 큰 것이 맞는 열쇠(kfit).
     셋을 한눈에 견주어야 하므로 한 줄에 셋이 들어가는 좁은 식만 쓴다(열쇠 모양으로 너비를 실제로 재어 본다 · fight().keyW).
     조건이 붙은 긴 식뿐인 단원에서는 같은 과목의 앞 단원에서 빌린다(가까운 단원부터. 뒤 단원의 것은 쓰지 않는다).
     빈칸을 채우는 식(nq)은 값을 견주는 식이 아니라서 쓰지 않고, 실마리도 붙이지 않는다(좁은 줄에서 실마리가 붙으면 옆 열쇠를 민다).
     그래도 셋을 못 찾으면 그 물결은 버릇 없이 간다(false). */
  var KWC = {};
  function keyPlan(plan, scope, avoid) {
    var n = plan.length, pool = [], ks = null, i, j, mx, u = MG.unit(scope), from = [scope], box = $('#battle'), fw = (box && box.clientWidth) || 360, lim = Math.floor((fw - 18) / 3);
    if (n < 4) return false;
    if (u) MG.UNITS.filter(function (x) { return x.s === u.s; }).some(function (x) { if (x.id === u.id) return true; from.splice(1, 0, x.id); return false; });      // 가까운 앞 단원부터
    else MG.UNITS.forEach(function (x) { if (!scope || scope === '전체' || x.s === scope) from.push(x.id); });      // 과목 · 전체: 섞어서 찾아 보고, 모자라면 앞 단원부터 하나씩
    from.some(function (sc) {
      var one = !!MG.unit(sc), got = 0, per = {}, have = function () { return pool.map(function (x) { return x.c.gid; }); };
      for (var g = 0, c, v, w, k; g < 96 && got < 6 && (g < 24 || got); g++) {      // 좁은 식이 하나도 없는 단원은 일찍 넘어간다
        c = MG.card(sc, { kinds: 'v', lv: 1, avoid: g < 24 ? avoid.concat(have()) : [] });      // 처음에는 아직 없는 종류를 찾고, 그다음에는 같은 종류에서 값이 다른 것도 받는다
        v = MG.num(c.a);
        if (c.k !== 'v' || c.lv > 1 || c.nq || isNaN(v) || (one && c.u !== sc) || per[c.gid] >= 3 || pool.some(function (x) { return Math.abs(x.v - v) < 1e-9; })) continue;
        k = fw + '|' + c.gid + '|' + (c.c || '') + '|' + c.q; w = KWC[k] || (KWC[k] = fight().keyW(c, fw, box));
        if (w <= lim) { pool.push({ c: c, v: v, w: w }); per[c.gid] = (per[c.gid] || 0) + 1; got++; }      // 한 줄에 셋이 서는 좁은 식만
      }
      var out = [], cnt = {};      // 서로 다른 종류부터 고르고, 모자라면 같은 종류를 둘까지(셋이 다 같은 종류면 식의 모양만 보고 고르게 된다)
      pool.forEach(function (x) { if (out.length < 3 && !cnt[x.c.gid]) { cnt[x.c.gid] = 1; out.push(x); } });
      pool.forEach(function (x) { if (out.length < 3 && out.indexOf(x) < 0 && cnt[x.c.gid] < 2) { cnt[x.c.gid]++; out.push(x); } });
      if (out.length === 3) ks = out;
      return !!ks;
    });
    if (!ks && pool.length >= 3) ks = pool.slice(0, 3);      // 좁은 식이 한 종류뿐인 범위: 그 종류 셋으로라도 차린다
    if (!ks) return false;
    for (i = 0; i < 3; i++) if (plan[i].elite) for (j = n - 1; j >= 3; j--) if (!plan[j].elite) { plan[j] = plan[i]; break; }      // 맨 앞에 있던 '덮어 둔 문제'는 뒤로 옮긴다
    mx = Math.max.apply(null, ks.map(function (x) { return x.v; })); shuf(ks);
    for (i = 0; i < 3; i++) { plan[i] = itemOf(ks[i].c); plan[i].hint = ''; plan[i].ghostAt = 9; plan[i].trio = 1; plan[i].tn = 3; plan[i].key = true; plan[i].kfit = ks[i].v === mx; plan[i].kw = ks[i].w; }
    return true;
  }
  if (DEV) window.__keyPlan = function (scope, av) { var p = [{}, {}, {}, {}, {}, {}], t0 = performance.now(), ok = keyPlan(p, scope, av || []); return { ms: performance.now() - t0, keys: ok ? p.slice(0, 3).map(function (x) { return { gid: x.card.gid, u: x.card.u, lv: x.card.lv, q: x.card.q, c: x.card.c || '', a: x.card.a, w: x.kw, fit: x.kfit }; }) : null }; };
  /* 액자의 「물감」: 치기 식을 두 장씩 묶어 세우고(남으면 한 장), 사이사이에 다른 손동작 하나나 「덮어 둔 문제」를 끼운다. 여기서는 자리만 잡는다.
     물감에 실을 식은 그것이 나올 때 fight.js 가 답을 정해 paintMix 로 뽑아 간다(남은 빈칸에 따라 맞는 답이 달라진다). 쓸 수 있는 답(1~9)이 다섯 가지가 안 되는 범위에서는 버릇 없이 간다(false). */
  function paintLv(u) { return Math.min(2, lvCap(u)); }
  function paintPlan(plan, scope, kinds, avoid) {
    var n = plan.length, xs = plan.filter(function (x) { return x.elite; }), ok = kinds.split('').filter(function (k) { return k !== 'v' && hasKind(scope, k); }).join(''), ps = [], out = [], g = 0, i;
    if (n < 3 || MG.cardNums(scope, paintLv).length < 5) return false;
    if (!xs.length && ok && n > 4) xs.push(waveItem(scope, ok, avoid));
    for (i = xs.length; i < n; i++) { if ((i - xs.length) % 2 === 0) { ps.push([]); g++; } ps[ps.length - 1].push({ card: plan[i].elite ? waveItem(scope, 'v', avoid).card : plan[i].card, ghostAt: 9, hint: '', pnt: g }); }
    if (xs.length && BT && BT.wn > 1 && Math.random() < .3) out.push(xs.shift());      // 가끔은 다른 손동작이 먼저 온다
    while (ps.length || xs.length) { if (ps.length) out = out.concat(ps.shift()); if (xs.length) out.push(xs.shift()); }
    plan.length = 0; out.forEach(function (x) { plan.push(x); });
    return true;
  }
  function paintMix(scope) { return function (v, avoid) { var c = (Math.random() < .6 && MG.cardOf(scope, v, { lv: 1, avoid: avoid })) || MG.cardOf(scope, v, { lv: paintLv, avoid: avoid }); return c ? itemOf(c) : null; }; }
  function gimPlan(plan, scope, kinds, gim, glv, avoid) {
    var n = plan.length, i, f, made = 0, x;
    function free(lo, hi) { var a = []; for (var j = Math.max(0, lo); j <= Math.min(n - 1, hi); j++) if (!plan[j].elite && !plan[j].tut) a.push(j); return shuf(a); }
    if (gim === 'ask') { var rq = askPicks(scope, glv > 1 ? 3 : 2); free(0, n - 1).slice(0, rq.length).forEach(function (j, q) { plan[j].beg = rq[q]; }); }
    else if (gim === 'knight') { f = free(1, n - 2); if (f.length) plan[f[0]].armor = MG.card(scope, { kinds: kinds, lv: lvCap, avoid: avoid }); }
    else if (gim === 'tails') { for (i = 0; i < n; i++) { plan[i].trio = 1 + Math.floor(i / 3); plan[i].tn = Math.min(3, n - 3 * Math.floor(i / 3)); } }
    else if (gim === 'key') return keyPlan(plan, scope, avoid);
    else if (gim === 'door') { free(1, n - 1).slice(0, glv > 1 ? 2 : 1).forEach(function (j) { plan[j].door = true; }); }
    else if (gim === 'shot') { free(1, n - 1).slice(0, glv > 1 ? 2 : 1).forEach(function (j) { plan[j].ball = true; }); }      // 「공」 식: 물결에 하나(센 판은 둘). 맨 처음 식은 피한다
    else if (gim === 'paint') return paintPlan(plan, scope, kinds, avoid);
    else if (gim === 'twin') {
      for (i = 0; i + 1 < n; i += 2) {
        var a = plan[i], b = plan[i + 1];
        if (a.tut || b.tut) continue;
        if ((a.card.k === 'o' || a.elite) && b.card.k !== 'o') { plan[i] = b; plan[i + 1] = a; x = a; a = b; b = x; }
        a.pair = b.pair = 1 + i / 2;
        if (b.elite || a.card.k === 'o' || (made && Math.random() < .4)) continue;      // 첫 묶음은 꼭 맞추어 보고, 그 뒤로는 열에 여섯
        var tw = twinOf(scope, a.card); if (tw) { plan[i + 1] = itemOf(tw); plan[i + 1].pair = a.pair; plan[i + 1].twin = a.twin = true; made++; }
      }
    }
  }
  function waveKill(card, k) {
    var r = card.z ? [0, 0, 0, 0, 0] : cdOf(card.gid); r[4]++;      // 기초 식은 적어 두지 않는다
    if (k.tut) S.wt |= k.tut === 'v' ? 1 : k.tut === 'c' ? 2 : k.tut === 's' ? 4 : 16;
    if (k.clean) { r[0]++; if (k.elite && r[2] > 0 && r[3] <= dayNo()) {      // 다시 올 날이 된 것만 한 칸 나아간다
       if (r[2] >= 5) { r[2] = 0; r[3] = 0; GRAD++; addChalk(3); } else { r[2]++; r[3] = dayNo() + CGAP[r[2]]; } } }
    S.stat.wk++; S.stat.wc = Math.max(S.stat.wc, k.combo); mission('wk', 1);
  }
  function waveLand(card) { if (card.z) return; var r = cdOf(card.gid); r[1]++; r[4]++; r[2] = 1; r[3] = dayNo(); }
  /* 옆에 있는 사람: 그 장의 인물(마지막 싸움에서는 BT.co 의 차례로 돌아가며). 인연이 깊을수록 도움이 빨리 찬다. */
  function partnerOf() { var o = BT.o; return o.boss ? BT.co[BT.turn % BT.co.length] : o.owner; }
  function fdOf(id) { return !id ? null : isPlayer(id) ? FD.rival : FD[id] || null; }
  function needOf(id) { var b = bondOk(id) ? bond(id) : 0; return b >= 120 ? 4 : b >= 40 ? 5 : 6; }
  function gaugeAt(id) { return bondOk(id) && bond(id) >= 160 ? needOf(id) : 0; }   // 인연 160부터는 도움이 찬 채로 시작한다
  function barkOf(id, ev) { var fd = fdOf(id), tb = fd && (id === 'c16' && fd.b16 ? fd.b16 : fd.b), a = tb && tb[ev]; if (!a || !a.length) return null; var k = id + ev, x = a[(BK[k] = (BK[k] || 0) + 1) % a.length]; return typeof x === 'string' ? { t: fill(x), e: EVE[ev] || 'n' } : { t: fill(x[0]), e: x[1] }; }
  function missList(cards, label) {
    var seen = {}, h = '';
    (cards || []).forEach(function (c) { var key = c.gid + '|' + (c.q || c.l + c.r) + '|' + (c.c || ''); if (seen[key]) return; seen[key] = 1; h += '<div class="m1">' + fight().cardHtml(c, true) + (c.why ? '<span class="w">' + MX.html(c.why) + '</span>' : '') + '</div>'; });
    return h ? '<div class="wvmiss"><div class="small" style="color:var(--red)">' + (label || '놓친 식') + ' · 「덮어 둔 문제」가 되어 다시 온다</div>' + h + '</div>' : '';
  }
  function cardExplain(c) {
    var u = MG.unit(c.u), cn = u && CN[u.id]; if (!u) return; HELP = true; SND.sfx('hint');
    var qh = (c.c ? '<div class="enc">' + MX.html(c.c) + '</div>' : '') + '<div class="enq">' + (c.k === 'c' ? MX.html(c.l) + ' <span class="bx"></span> ' + MX.html(c.r) : MX.html(c.q) + (c.k === 'v' && !c.nq ? ' = ?' : '')) + '</div>';
    modal('<div class="small">' + esc(u.s) + ' · ' + esc(u.n) + '</div><h2 style="margin:2px 0 8px">이 식의 설명</h2><div class="cn-scroll"><div class="exq">' + qh + '</div>' +
      '<div class="cn-h">실마리</div><p class="exw">' + MX.html(PW(c.why)) + '</p>' +
      (cn ? keyHtml(keysFor(u.id, 'card', c.gid) || []) : '') +
      '</div><p class="small" style="margin:8px 0">보는 동안 식은 멈춰 있습니다.</p><button class="btn y" id="cnok" data-esc="1" style="width:100%">돌아가기</button>',
      function (m) { m.classList.add('tall'); MX.fit(m); $('#cnok', m).onclick = function () { m.remove(); HELP = false; }; });
    if (!c.z) { if (!S.read) S.read = {}; S.read[u.id] = 1; }
  }
  function fullTip(W) { if (!W || (S.wt & 8)) return; S.wt |= 8; var d = Math.max(0, 3500 - W.state().t); setTimeout(function () { if (WV === W) W.whisper('', 4600, '도움이 찼다 · 왼쪽 아래 얼굴을 누른다'); }, d); }
  /* 괴물의 버릇: 그 인물의 괴물과 싸우는 모든 판에 나온다(이야기 · 연습). 마지막 싸움의 「백지」는 그때 옆에 선 사람의 괴물을 흉내 낸다. */
  function gimOf(pid) {
    if (DEV && window.__gim != null) return window.__gim;
    var o = BT.o, fd = fdOf(o.boss ? pid || partnerOf() : o.owner);
    return fd && fd.gim && FD.gim && FD.gim[fd.gim] ? fd.gim : '';
  }
  function gimNote(g, pid) { var G = g && FD.gim ? FD.gim[g] : null; return !G ? '' : (BT.o.boss ? '「' + monInfo(pid || partnerOf()).name + '」 흉내 · ' : '') + G.note; }
  /* 물결 하나에 오는 식의 수(자물쇠는 맨 앞 셋이 열쇠라 하나 더). 새 손동작을 배우는 식도 이 안에 든다. 셋씩 묶이는 버릇(꼬리 셋 · 열쇠 셋)은 배우는 식을 하나 더 얹어 묶음이 깨지지 않게 한다. */
  function waveN(g) {
    var o = BT.o, tk = tutKind(BT.scope);
    if (tk === 'v') return g === 'key' ? 5 : 4;
    return (g === 'tails' ? 6 : o.boss ? 7 : g === 'key' ? (o.strong ? 7 : 6) : o.strong ? 6 : 5) + (tk && (g === 'tails' || g === 'key') ? 1 : 0);
  }
  function preWave(msg) {
    stopTimer(); BT.q = null;
    var gim = gimOf(), note = gimNote(gim), sy = BT.o.boss && BT.turn ? bossCheer() : null;
    $('#btimer i').style.width = '100%';
    $('#bbody').innerHTML = '<div class="line" id="bmsg">' + (msg ? '<b>' + esc(msg) + '</b><br>' : '') + (BT.turn ? '다시 식이 몰려온다.' : '괴물이 먼저 움직인다. 몰려오는 식을 받아친 다음, 문제를 풀어 반격한다.') + (note ? '<br><span class="gimn">' + (BT.o.boss ? '' : '이 괴물의 버릇 · ') + esc(note) + '</span>' : '') + '</div>' + (sy ? sayRow(sy) : '') + (BT.turn && BT.missHtml || '') + (!BT.turn && !(S.gd & GDB.wave) && guide() ? GD.how() : '') +
      '<div class="actdock">' + scopeBar() + '<div class="acts one"><button class="act t2" id="wgo"><b>받아치기</b><span>식 ' + waveN(gim) + '개 · 책상에 닿기 전에</span></button></div></div>';
    $('#wgo').onclick = function () { if (BT.lock && Date.now() < BT.lock) return; SND.sfx('tap'); startWave(); };
    scopeBind($('#bbody'), function (v) { BT.scope = v; preWave(msg); });
  }
  function startWave() {
    if (!BT) return; if (noWave()) return chooseAct('');
    stopTimer(); BT.q = null; BT.say = null; BT.missHtml = ''; document.body.classList.remove('fever-bg'); $('#battle').classList.remove('figq'); S.gd |= GDB.wave;
    var o = BT.o, mi = BT.mi, pid = partnerOf(), fd = fdOf(pid), own = (o.boss ? FD.boss : fdOf(o.owner)) || {}, wn = BT.wn++; BT.turn++;
    if (!wn && fd) BT.gauge = Math.max(BT.gauge || 0, gaugeAt(pid));
    var g0 = gimOf(pid), note = gimNote(g0, pid), glv = o.strong || o.boss ? 2 : 1, plan = wavePlan(BT.scope, waveN(g0), o.boss ? 3 : 2, g0, glv, !!o.mine), gim = plan.gim, wl = 0, W, ez = lvAt(BT.scope) === 1, wez = ez ? 1.5 : 1, pc = ez ? Math.max(S.pc, 1.2) : S.pc;   // 「차근차근」은 식이 훨씬 천천히 내려온다: 1.5배 느리고(예전 1.2배), 잘해서 빨라진 박자도 1.2 아래로는 안 내려간다(러시는 기록을 겨루는 곳이라 그대로)
    W = fight().wave({
      box: $('#battle'), n: plan.length, fall: 16.5 * pc * wez, gap: 5.3 * pc * wez, maxOn: pc <= .98 ? 3 : 2, ez: ez, onExplain: cardExplain, bg: BGs.draw(mi.bg), sub: fill(mi.sub), name: mi.name, hp: BT.hp / BT.max * 100,
      flee: o.story ? '물러나기' : '그만하기', mon: mi.img, hearts: [BT.hearts, BT.maxHearts], gauge: BT.gauge, need: needOf(pid), keepHalf: bondOk(pid) && bond(pid) >= 140,
      partner: fd ? { css: function (e) { return fcss(pid, e); } } : null, assist: fd ? fd.as : null, gim: gim, glv: glv, gst: BT.gst,
      nums: gim === 'paint' ? MG.cardNums(BT.scope, paintLv) : null, mix: gim === 'paint' ? paintMix(BT.scope) : null, arts: FD.arts, frm: gim === 'paint' && o.owner !== 'c04' ? monSrc('c04') : '',
      whisper: o.story && own.w ? own.w[wn % own.w.length] : '', note: gim && (o.boss || wn < 2) ? note : '', teach: !!(plan[0] && plan[0].tut), first: DEV && window.__wfirst ? window.__wfirst : gim === 'paint' && note && (o.boss || wn < 2) ? 4000 : o.story && own.w ? (gim === 'paint' ? 3300 : 2500) : 700,      // 액자는 아래쪽에 서 있어서 알림 글이 위에 뜬다. 글이 물러난 다음에 첫 식을 낸다
      next: function (i) { return plan[i] || null; },
      bark: function (ev) { return barkOf(pid, ev); },
      onFlee: fleeAsk, onFull: function () { fullTip(W); },
      onKill: function (card, k) { if (!k.echo) waveKill(card, k); BT.wkAll++; if (k.elite) BT.el++; var chip = BT.cu * (k.elite ? .04 : .02) * (k.dbl ? 2 : 1) * (k.mul || 1), fl = BT.max * .08; if (BT.hp > fl) BT.hp = Math.max(fl, BT.hp - chip); W.hp(BT.hp / BT.max * 100); },   // 그림자(되돌아온 식)는 기록에 두 번 세지 않는다
      onGim: function (g) { var fl = BT.max * .08; if (g.t === 'hit') { if (BT.hp > fl) BT.hp = Math.max(fl, BT.hp - BT.cu * g.v); } else BT.hp = Math.min(BT.max, BT.hp + BT.cu * g.v); W.hp(BT.hp / BT.max * 100); },   // 버릇을 깨뜨리면 괴물이 깎이고, 버릇에 당하면 자란다
      onSteal: function (card) { waveLand(card); },
      onLand: function (card, k) { if (!k.echo) waveLand(card); if (!k.blocked) { wl++; if (wl <= 2) { BT.hearts -= .5; BT.lost += .5; } BT.hp = Math.min(BT.max, BT.hp + BT.cu * .02); W.hearts(BT.hearts, BT.maxHearts); W.hp(BT.hp / BT.max * 100); } return BT.hearts > 0; },
      onHeal: function () { BT.hearts = Math.min(BT.maxHearts, BT.hearts + .5); W.hearts(BT.hearts, BT.maxHearts); },
      onEnd: function (res) { WV = null; if (BT) endWave(res, pid); }
    });
    WV = W;
  }
  function endWave(res, pid) {
    BT.gauge = res.gauge;
    if (res.lost) { save(); return lose(missList(res.missed)); }
    var slips = res.lands + (res.stolen || 0);
    S.pc = Math.max(PCMIN, Math.min(1.7, S.pc * (slips >= 2 ? 1.15 : slips === 1 ? 1.08 : res.helped > 1 || res.close >= 2 ? 1.03 : res.avgFr < .4 ? .97 : 1)));
    var msg, ev;
    if (res.perfect) { BT.boost = 1.3; addChalk(2); msg = '식 ' + res.kills + '개를 하나도 놓치지 않았다. 다음 공격이 30% 강해진다.'; ev = 'perf'; }
    else if (!res.lands && res.stolen) { msg = '벨트가 식 ' + res.stolen + '개를 끌고 갔다. ' + BT.mi.name + iga(BT.mi.name) + ' 조금 자랐다.'; ev = 'ok'; }
    else if (!res.lands) { msg = '몰려온 식을 모두 넘겼다.'; ev = 'ok'; }
    else { if (res.kills * 2 >= res.spawned) addChalk(1); msg = '식 ' + res.lands + '개를 놓쳤다. ' + BT.mi.name + iga(BT.mi.name) + ' 조금 자랐다.'; ev = res.lands >= 2 ? 'bad' : 'ok'; }
    if (GRAD) { msg += ' 덮어 둔 문제 ' + GRAD + '개를 끝까지 받아쳤다(분필 +' + GRAD * 3 + ').'; GRAD = 0; }
    var b = barkOf(pid, ev); BT.say = b ? { id: pid, t: b.t, e: b.e } : null; BT.missHtml = missList(res.missed);
    save(); battleFrame(); BT.lock = Date.now() + 500; chooseAct(msg); fight().fit($('#bbody'));
  }
  /* ════════ 미사일 전투 ════════
     마지막 전투에만 있다. 화면과 움직임은 missile.js, 여기서는 어떤 조건이 나오는지와 맞혔을 때 · 맞았을 때 무슨 일이 생기는지를 정한다.
     차례: 받아치기 → 문제 → 미사일 → 받아치기 → 문제 → 미사일 … 받아치기와 미사일마다 옆에 서는 사람이 바뀌고, 백지는 그 사람의 괴물을 흉내 낸다. */
  var MSDMG = 7, MSB = { start: 'ms', hurt: 'mh', shield: 'mg', assist: 'ma' };
  EVE.ms = 'n'; EVE.mc = 't'; EVE.mh = 'x'; EVE.mg = 'n'; EVE.ma = 's';
  function msOn() { return !!(BT && BT.o.boss && MISS && !noWave() && !(DEV && window.__noms)); }
  function nextTurn() { if (msOn()) preMs(); else startWave(); }
  /* 조건: 범위가 '전체'면 지금 옆에 선 사람의 단원에서, 범위를 좁혀 두었으면 그 안에서 고른다. 이 판에 나온 조건은 다시 고르지 않는다. */
  function msPick(pid) {
    if (DEV && window.__mset) return window.__mset;
    var h = homeUnit(pid), us = BT.scope === '전체' && MISS.sets[h] ? [h] : zunits(BT.scope).map(function (u) { return u.id; }), all = [];
    us.forEach(function (u) { (MISS.sets[u] || []).forEach(function (r, i) { all.push([u, i]); }); });
    var left = all.filter(function (x) { return BT.mss.indexOf(x[0] + x[1]) < 0; }); if (!left.length) left = all;
    return left[Math.floor(Math.random() * left.length)];
  }
  function preMs() {
    stopTimer(); BT.q = null; BT.say = null; BT.missHtml = ''; document.body.classList.remove('fever-bg'); $('#battle').classList.remove('figq'); $('#btimer i').style.width = '100%'; $('#btimer').classList.remove('warn');
    var pid = partnerOf(), fd = fdOf(pid), note = fd && MISS.note[fd.gim], k = pid + '|' + BT.scope, kb = window.matchMedia && window.matchMedia('(pointer: fine)').matches;
    if (!BT.mq || BT.mq.k !== k) BT.mq = { k: k, x: msPick(pid) };
    var r = MISS.sets[BT.mq.x[0]][BT.mq.x[1]];
    $('#bbody').innerHTML = '<div class="line" id="bmsg"><b>“' + esc(MISS.w[BT.mn % MISS.w.length]) + '”</b><br>' + (BT.mn ? BT.hp < BT.max * .14 ? '백지가 든 시험지가 떨린다. 얼마 안 남았다.' : '백지가 시험지를 또 접는다.' : '백지가 빈 시험지를 접어 날린다. ' + (kb ? '화살표로 피하고, 맞는 것은 마우스나 숫자 1~4 로 고른다.' : '화면을 밀어 피하면서, 맞는 것을 눌러 쏜다.')) + (note ? '<br><span class="gimn">「' + esc(monInfo(pid).name) + '」 흉내 · ' + esc(note) + '</span>' : '') + '</div>' +
      '<div class="mgcd msgo"><div class="enc">이것만 눌러라</div><div class="enq">' + MX.html(r.t) + '</div>' + (r.s ? '<div class="enc">' + MX.html(r.s) + '</div>' : '') + '</div>' +
      '<div class="actdock">' + scopeBar() + '<div class="acts one"><button class="act t2" id="msgo"><b>시작</b><span>맞는 것 8개 · ' + Math.round(36 * msPace()) + '초</span></button></div></div>';
    $('#msgo').onclick = function () { if (BT.lock && Date.now() < BT.lock) return; SND.sfx('tap'); startMs(); };
    scopeBind($('#bbody'), function (v) { BT.scope = v; preMs(); }); fight().fit($('#bbody'));
  }
  /* 빠르기(클수록 느리다): 받아치기에서 맞춰진 빠르기를 조금만 따르고, 이 판에서 많이 맞으면 느려진다 */
  function msPace() { return Math.max(.85, Math.min(1.35, (.5 + S.pc * .45) * ease(BT.scope, 1.3) * BT.mp)); }
  function startMs() {
    if (!BT) return; if (!msOn() || !BT.mq) return startWave();
    var o = BT.o, mi = BT.mi, pid = partnerOf(), fd = fdOf(pid) || {}, x = BT.mq.x, r = MISS.sets[x[0]][x[1]], pc = msPace(), cn = 0, lv = Math.min(2, BT.mn), W;
    BT.turn++; BT.mn++; BT.mss.push(x[0] + x[1]); BT.mq = null;
    if (!MTM) MTM = MISS.make({ $: $, esc: esc, SND: SND, buzz: buzz, stage: $('#stage'), DEV: DEV });
    W = MTM.run({
      box: $('#battle'), bg: BGs.draw(mi.bg), sub: fill(mi.sub), name: mi.name, mon: mi.img, hp: BT.hp / BT.max * 100, hearts: [BT.hearts, BT.maxHearts], flee: o.story ? '물러나기' : '그만하기', onFlee: fleeAsk,
      hero: function (e) { return fcss(S.av, e); }, partner: function (e) { return fcss(pid, e); }, crew: BT.co.slice(0, BT.turn).slice(-6).map(function (id) { return fcss(id, 's'); }), asName: fd.as ? fd.as.name : '', pat: fd.gim || '',
      gauge: BT.gauge, needG: needOf(pid), keepHalf: bondOk(pid) && bond(pid) >= 140, pace: pc, lv: lv, first: !lv, need: 8, T: 36000 * pc,
      t: MX.html(r.t), s: r.s ? MX.html(r.s) : '', g: r.g, b: r.b, fs: r.fs, lab: popLab,
      bark: function (ev) { return barkOf(pid, ev === 'combo' ? (cn++ ? 'combo' : 'mc') : MSB[ev]); },
      onShot: function (s) { var d = Math.round(MSDMG * (s.friend ? 2.4 : 1) * (s.n >= 6 ? 1.4 : s.n >= 3 ? 1.2 : 1)); BT.hp = Math.max(0, BT.hp - d); if (s.last && BT.hp <= BT.max * .08) BT.hp = 0; return { dmg: d, pct: BT.hp / BT.max * 100, dead: BT.hp <= 0 }; },
      onHurt: function (h) { BT.hearts -= .5; BT.lost += .5; return { hearts: [BT.hearts, BT.maxHearts], dead: BT.hearts <= 0, shield: h >= 2 && BT.hearts > 0 ? '앞을 막아 준다' : '' }; },      // 한 차례에 두 번까지만 아프다. 그다음은 옆에 선 사람이 막아 준다
      onEnd: function (res) { WV = null; if (BT) endMs(res, r); }
    });
    WV = W;
  }
  function endMs(res, r) {
    var why = popWhy(r, res.wrong, true), msg; BT.gauge = res.gauge; BT.msAll += res.n; BT.combo = Math.max(BT.combo, 0);
    if (res.lost) { save(); return lose(popWhy(r, res.wrong, true), '빨간 점선이 지나갈 길이다. 선이 뜨면 먼저 비켜선다.'); }
    if (res.dead) { SND.bgm(null); SND.sfx('win'); var m = $('#mon'); if (m) m.classList.add('dead'); setTimeout(win, 900); return; }
    BT.mp = Math.max(.88, Math.min(1.3, BT.mp * (res.hurts >= 2 ? 1.12 : res.perfect ? .95 : 1)));
    if (res.perfect) { BT.boost = 1.3; addChalk(2); msg = '한 번도 맞지 않고 ' + res.n + '발을 모두 맞혔다. 다음 공격이 30% 강해진다.'; }
    else if (res.n >= res.need) { addChalk(1); msg = '분필 ' + res.n + '발을 모두 맞혔다.'; }
    else msg = res.n ? '분필 ' + res.n + '발을 맞혔다.' : '이번에는 피하기만 했다.';
    BT.missHtml = why; save(); battleFrame(); BT.lock = Date.now() + 500; preWave(msg); fight().fit($('#bbody'));
  }
  /* ── 러시: 식이 끝없이 몰려온다. 하트는 셋, 닿을 때마다 하나. 받아칠수록 빨라진다. ── */
  function rushMates() { var l = D.chars.filter(function (c) { return met(c.id) && FD[c.id]; }).map(function (c) { return c.id; }); if (FD.rival && S.av) l.push(rival()); return l; }
  function rushPage() {
    var due = cdDue(learned()), pile = cdPile(), sc = RUS.scope, ms = rushMates();
    var pid = ms.indexOf(S.rp) >= 0 ? S.rp : ms.length > 1 ? ms[ms.length - 2] : (ms[0] || ''); RUS.pid = pid;
    var body = '<p class="small" style="padding:10px 16px 4px;line-height:1.6">보자마자 답이 나오는 식만 끝없이 몰려온다. 실마리는 뜨지 않는다. 하트는 3개이고, 식이 책상에 닿거나 ○✕ 를 틀리게 누를 때마다 하나씩 준다. 단계가 오를수록 한 번에 더 많이, 더 빠르게 내려오고, 이어서 받아칠수록 점수가 커진다.</p>' +
      '<div class="kv" style="margin:0 16px 6px"><span>최고 점수 · ' + esc(scopeName(sc)) + '</span><b>' + (S.ru[sc] || 0) + '</b></div>' +
      (pile ? '<div class="kv" style="margin:0 16px 6px"><span>덮어 둔 문제</span><b>' + pile + '개' + (due.length ? ' · 오늘 다시 올 것 ' + due.length : '') + '</b></div>' : '') +
      '<h3 class="rh">범위</h3>' + scopeHtml(sc, null) +
      (ms.length ? '<h3 class="rh">같이 갈 사람</h3><div class="rpl">' + ms.map(function (id) { var f = fdOf(id); return '<button class="rp1' + (id === pid ? ' on' : '') + '" data-p="' + id + '"><span><i style="' + fcss(id, 'n') + '"></i></span><b>' + esc(nameOf(id)) + '</b><em>' + esc(f.as.name) + '<br>' + ASN[f.as.type] + '</em></button>'; }).join('') + '</div>' : '') +
      '<div style="padding:12px 16px 20px"><button class="btn y" id="rgo" style="width:100%">시작</button>' + (due.length >= 3 ? '<button class="btn" id="rdue" style="width:100%;margin-top:8px">덮어 둔 문제만 · ' + due.length + '개</button>' : '') + '</div>';
    var el = page('러시', body); rowShow($('.rpl', el), $('.rpl .on', el), 16);
    scopeBind(el, function (v) { RUS.scope = v; rushPage(); });
    el.querySelectorAll('[data-p]').forEach(function (b) { b.onclick = function () { SND.sfx('tap'); S.rp = b.dataset.p; save(); rushPage(); }; });
    $('#rgo', el).onclick = function () { SND.sfx('tap'); rushRun(RUS.scope, false); };
    if ($('#rdue', el)) $('#rdue', el).onclick = function () { SND.sfx('tap'); rushRun('전체', true); };
  }
  /* 러시는 빨리 받아치는 놀이다. 실마리를 띄우지 않고, 보자마자 답이 나오는 식(1단계)만 낸다.
     어려움은 식이 아니라 한 번에 나오는 양과 내려오는 빠르기로 올린다. RST 한 줄 = [받아친 수가 이만큼이면, 화면에 함께 있는 식, 내려오는 빠르기(배), 다음 식이 나오는 빠르기(배)].
     표가 끝난 뒤에도 서른 개마다 조금씩 더 빨라진다. '덮어 둔 문제만' 판은 복습이라 단계가 오르지 않는다.
     "처음부터 조금 빠르다"는 말 뒤로 첫 빠르기를 늦췄다: 기준 시간을 12초 → 13.5초, 간격을 3.8초 → 4.4초로 늘리고 앞 단계의 배수를 낮췄다.
     전투에서 잘 받아쳐 빨라진 박자(S.pc < 1)는 러시에 가져오지 않는다. 러시의 빠르기는 러시의 단계가 올린다. */
  var RST = [[0, 2, 1, 1], [8, 2, 1.15, 1.2], [18, 3, 1.15, 1.4], [30, 3, 1.3, 1.7], [45, 3, 1.45, 2], [62, 4, 1.55, 2.4], [80, 4, 1.7, 2.7], [100, 4, 1.9, 3], [125, 4, 2.1, 3.3], [150, 4, 2.3, 3.6]];
  function rushStage(k) { var i = 0; while (i < RST.length - 1 && k >= RST[i + 1][0]) i++; return i + (i === RST.length - 1 ? Math.floor((k - RST[i][0]) / 30) : 0); }
  function rushRow(st) { var n = RST.length - 1, x = Math.max(0, st - n), r = RST[Math.min(st, n)]; return [r[0], r[1], Math.min(3.6, r[2] + .15 * x), Math.min(5.5, r[3] + .2 * x)]; }
  function rushRun(scope, dueOnly) {
    if (noWave()) { toast('받아치기를 불러오지 못했습니다'); return; }
    var pid = RUS.pid, fd = fdOf(pid), hearts = 3, score = 0, kills = 0, stage = 0, avoid = [], used = {}, W, rp = Math.max(1, S.pc);
    var list = dueOnly ? shuf(cdDue(learned())) : null;
    function row() { return rushRow(stage); }
    function label() { return dueOnly ? score + '점' : (stage + 1) + '단계 · ' + score + '점'; }
    show('battle'); tune('rush', pid); SND.sfx('start'); setBackdrop('night'); document.body.classList.remove('fever-bg');
    W = fight().wave({
      box: $('#battle'), n: dueOnly ? list.length : 1e9, fall: 13.5 * rp, gap: 4.4 * rp, bg: BGs.draw('night'), sub: dueOnly ? '다시 온 식' : scopeName(scope), name: dueOnly ? '덮어 둔 문제' : '러시',
      flee: '그만하기', hearts: [hearts, 3], gauge: pid && fd ? gaugeAt(pid) : 0, need: pid ? needOf(pid) : 6, keepHalf: !!pid && bondOk(pid) && bond(pid) >= 140, maxOn: function () { return dueOnly ? 2 : row()[1]; },
      partner: fd ? { css: function (e) { return fcss(pid, e); } } : null, assist: fd ? fd.as : null,
      speedUp: dueOnly ? null : function () { return row()[2]; }, gapUp: dueOnly ? null : function () { return row()[3]; },
      next: function (i) {
        if (dueOnly) { var c0 = MG.cardById(list[i]); return c0 ? { card: c0, elite: true } : null; }
        var tk = i === 0 ? tutKind(scope) : '', it, d;
        if (tk) it = tutItem(scope, tk);
        else if (i % 7 === 6 && (d = cdDue(learned()).filter(function (g) { return !used[g] && CMAP[g].lv === 1; })).length) { used[d[0]] = 1; it = { card: MG.cardById(d[0]), elite: true }; }
        else it = { card: MG.card(scope, { kinds: learned(), lv: 1, avoid: avoid.slice(-5) }) };      // 실마리 없이(ghostAt 을 주지 않는다)
        avoid.push(it.card.gid); return it;
      },
      bark: function (ev) { return pid ? barkOf(pid, ev) : null; },
      onFlee: function () { SND.sfx('tap'); leaveAsk('여기서 그만할까요?', '이번 판의 점수는 남지 않습니다.'); }, onFull: function () { fullTip(W); },
      onKill: function (card, k) {
        waveKill(card, k); kills++; score += k.pts;
        var st = dueOnly ? 0 : rushStage(kills);
        if (st > stage) { var was = row()[1]; stage = st; var now = row()[1], txt = (stage + 1) + '단계 · ' + (now > was ? '한 번에 ' + now + '개까지' : '더 빠르게'); setTimeout(function () { if (WV === W) { W.banner(txt, 'sky'); SND.sfx('combo'); } }, 950); }
        W.score(label());
      },
      onLand: function (card, k) { waveLand(card); if (!k.blocked) { hearts--; W.hearts(hearts, 3); } return hearts > 0; },
      onHeal: function () { hearts = Math.min(3, hearts + 1); W.hearts(hearts, 3); },
      onEnd: function (res) { WV = null; rushEnd(scope, dueOnly, score, res, list); }
    });
    WV = W; W.score(label());
  }
  function rushEnd(scope, dueOnly, score, res, list) {
    SND.bgm(null);
    var best = S.ru[scope] || 0, nb = !dueOnly && score > best, ch = dueOnly ? Math.min(6, res.kills) : Math.min(8, Math.floor(score / 100)), grad = GRAD; GRAD = 0;
    var g = score >= 2000 ? 'S' : score >= 1200 ? 'A' : score >= 600 ? 'B' : score >= 250 ? 'C' : 'D';      // 식이 간단해지고 단계로 빨라지는 만큼 기준을 올렸다(예전 1500 · 900 · 500 · 200)
    var pid = RUS.pid, bd = !pid ? 0 : dueOnly ? (res.kills >= 3 ? 1 : 0) : g === 'S' ? 3 : g === 'A' ? 2 : g === 'B' ? 1 : 0;
    var bk = pid ? barkOf(pid, dueOnly ? (res.lands ? 'ok' : 'perf') : score >= 600 ? 'rg' : 'rb') : null;
    var bkp = 0; if (nb) S.ru[scope] = score; addChalk(ch); if (bd) { bd = addBond(pid, bd, true); bkp = BKEPT; } save();
    SND.sfx(dueOnly || g === 'D' ? 'ok' : 'rank');
    modal((dueOnly ? '<h2>덮어 둔 문제 ' + list.length + '개 가운데 ' + res.kills + '개를 받아쳤다</h2><p class="small" style="line-height:1.6">도움 없이 받아친 식은 며칠 뒤에 다시 온다. 5번을 다 받아치면 끝난다.</p>' : '<div class="rgrade">' + g + '</div><h2>' + score + '점' + (nb ? ' · 새 기록' : '') + '</h2>') +
      '<div class="kv"><span>받아친 식</span><b>' + res.kills + '</b></div>' + (dueOnly ? '' : '<div class="kv"><span>올라간 단계</span><b>' + (rushStage(res.kills) + 1) + '단계</b></div>') + '<div class="kv"><span>가장 길게 이은 수</span><b>' + res.best + '</b></div>' + (dueOnly ? '' : '<div class="kv"><span>최고 점수</span><b>' + Math.max(best, score) + '</b></div>') + (grad ? '<div class="kv"><span>끝낸 덮어 둔 문제</span><b>' + grad + '</b></div>' : '') + '<div class="kv"><span>분필</span><b>+' + (ch + grad * 3) + '</b></div>' + (bd ? '<div class="kv"><span>' + esc(nameOf(pid)) + wa(nameOf(pid)) + '의 인연</span><b>+' + bd + ' · ' + bondTxt(pid) + '</b></div>' : bkp ? '<div class="kv"><span>' + esc(nameOf(pid)) + wa(nameOf(pid)) + '의 인연</span><b>+' + bkp + ' · 이야기를 마친 뒤에</b></div>' : '') +
      (bk ? '<div class="rsay">' + face(pid, bk.e) + '<span><b>' + esc(nameOf(pid)) + '</b> · ' + esc(bk.t) + '</span></div>' : '') +
      missList(res.missed) + '<div class="row" style="margin-top:12px"><button class="btn" id="lback">학교로</button><button class="btn y" id="rre">한 판 더</button></div>',
      function (m) { m.classList.add('wvres'); fight().fit(m); $('#lback', m).onclick = function () { m.remove(); $('#battle').innerHTML = ''; hub(); }; $('#rre', m).onclick = function () { m.remove(); if (dueOnly) rushPage(); else rushRun(scope, false); }; });
    bondFlush();
  }

  // ── 문제지(공통) ──
  /* 만든 문제의 힌트 세 단계: 어떤 유형인지 → 실마리 → 풀이의 첫 줄 */
  function genHints(q, guided) {
    var t = typeOf(q), a = [];
    if (t && !guided) a.push('어떤 유형인가 · ' + MX.html(t.n));
    if (q.hint) a.push(MX.html(PW(q.hint)));
    if (Array.isArray(q.sol) && q.sol.length > 1) a.push('풀이의 첫 줄 ' + MX.sol([q.sol[0]]));
    return a;
  }
  var MEMO_PG = [], MEMO_Q = null;   // 필기장의 장들(한 문제를 푸는 동안만 남는다. 문제가 바뀌면 빈 종이 한 장으로 돌아간다) · 지금 장들을 쓴 문제
  var MEMO_H = 0, MEMO_Z = 0;   // 필기장: 손으로 고른 종이 높이(0 = 알아서), 문제 줄여 보기 단계(0 · 1 · 2)
  function sheet(box, q, o) {
    var tag = o.tag || (TNAME[q.t] + ' · ' + MG.unit(q.u).s + ' · ' + MG.unit(q.u).n), wrongs = 0, done = false, won = false, hi = 0;
    var gnd = typeof q.a === 'string' && /^[ㄱㄴㄷㄹ]+$/.test(q.a) ? (/ㄹ/.test(q.a) || o.gn === 4 ? 'ㄱㄴㄷㄹ' : 'ㄱㄴㄷ') : '', sel = '';
    var xq = !gnd && MG.ext(q.a);   // 답이 지수 · 로그 · 거듭제곱근 · π · 합의 꼴인 문제: 자판에 윗줄이 하나 더 생긴다
    /* 수준에 따른 도움(힌트를 주는 문제지에서만): 「차근차근」은 유형 이름과 첫 단계를 길잡이로 처음부터 보여 주고, 한 번 틀리면 다음 힌트가 열리고, 힌트를 눌러도 깎이지 않는다.
       「혼자서」는 힌트가 저절로 열리지 않는다. 기출처럼 힌트를 따로 받은 문제지(o.hints)에는 길잡이가 없고, 힌트도 보통처럼 두 번 틀려야 열린다
       (힌트를 보고 푼 기출은 개수에 세지 않으므로, 일찍 열어 주면 오히려 불리해진다). */
    var lvq = o.hint ? lvAt(q.u) : 2, gty = lvq === 1 && !o.hints ? typeOf(q) : null, hs = o.hints || genHints(q, !!gty);
    var guide = gty ? '<div class="hintbox guide"><b>길잡이</b> · ' + MX.html(gty.n) + (gty.how && gty.how[0] ? '<br><span class="g1">먼저</span> ' + MX.html(gty.how[0]) : '') + '</div>' : '';
    /* 그래프가 있는 문제는 작은 화면에서 위쪽 그림 칸을 줄여 자리를 낸다 */
    var scr0 = box.closest ? box.closest('.scr') : null; if (scr0) scr0.classList.toggle('figq', !o.qhtml && !!(q && q.g));
    /* 필기장 · 개념 단추는 답 칸과 함께 아래에 붙여 둔다. 문제 아래에 두면 그래프가 있는 긴 문제에서 자판 뒤로 가려져 있는 줄도 몰랐다. */
    box.innerHTML = '<div class="line" id="bmsg"></div><div class="qcard' + (o.kq ? ' kq' : '') + '"><span class="tag t' + (o.kq ? 3 : q.t) + '">' + esc(tag) + '</span>' + (o.qhtml || QH(q)) + '</div><div id="hint">' + guide + '</div><div id="sol"></div><div class="shb"><div class="helpbar"><button id="memob">✎ 필기장</button><button id="cbtn"' + (lvq === 1 ? ' class="ezb"' : '') + '>개념 · 푸는 방법 보기</button></div><div class="ansrow"><div class="ans" id="ans"></div><div class="tries" id="tries">기회 ' + o.tries + '</div></div>' +
      /* 자판: 분수(F)·근호(R)는 칸을 만들고, 다음 칸(N)은 분자 → 분모 → 밖으로 옮긴다. 칸을 눌러도 그 칸으로 간다. */
      '<div class="pad' + (gnd ? ' gpad' : xq ? ' xpad' : '') + '" id="pad">' + (gnd ? gnd.split('').map(function (c) { return [c, '', 1]; }).concat([['C', '지움']]) : (xq ? [['K', 'n제곱근'], ['P', '지수'], ['L', 'log'], ['π'], ['+']] : []).concat([['7'], ['8'], ['9'], ['F', '분수'], ['⌫'], ['4'], ['5'], ['6'], ['R', '근호'], ['C', '지움'], ['1'], ['2'], ['3'], ['−'], ['N', '다음 칸'], ['0'], ['.']])).concat([o.hint && hs.length ? ['힌트', hs.length > 1 ? '힌트 1/' + hs.length : '힌트'] : ['←', '뒤로']]).map(function (k) { return '<button data-k="' + k[0] + '"' + (k[2] ? ' class="gk"' : k[1] ? ' class="wd"' : '') + '>' + (k[1] || k[0]) + '</button>'; }).join('') + '<button class="sub" data-k="OK" style="grid-column:span ' + (gnd ? 5 : 2) + '">제출</button></div></div>';
    var ans = $('#ans', box), handle = {}, fld = gnd ? null : MX.field(ans, xq);
    /* ㄱㄴㄷ 보기 문항: 옳은 보기를 눌러 고른다(다시 누르면 빠진다). 고른 것은 답 칸에 ㄱ, ㄷ 처럼 보인다. */
    function gshow() { ans.innerHTML = sel ? '<span class="gsel">' + sel.split('').join(', ') + '</span>' : '<span class="gph">옳은 것을 모두 누릅니다</span>'; box.querySelectorAll('#pad .gk').forEach(function (gb) { gb.classList.toggle('on', sel.indexOf(gb.getAttribute('data-k')) >= 0); }); }
    if (gnd) gshow();
    MX.fit(box);
    /* 따라 하기(o.follow): 풀이를 한 줄씩 넘겨 보고(자판 자리에 단추 하나), 끝에 답이 나오면 자판이 돌아와 누를 단추가 차례로 반짝인다. 다른 단추는 눌리지 않는다.
       풀이 줄은 문제에 따로 적은 것(q.fw)이 있으면 그것, 없으면 힌트 한 줄과 풀이 줄들이다. 이렇게 푼 것은 '도움 없이'로도, 단원의 단계 기록으로도 세지 않는다. */
    var fw = o.follow ? { L: q.fw || (q.hint ? [q.hint] : []).concat(Array.isArray(q.sol) ? q.sol : q.sol ? [q.sol] : []), i: 0, K: MX.padKeys(q.a), p: -1 } : null;
    function fwKey() { return fw.p < fw.K.length ? fw.K[fw.p] : fw.p === fw.K.length ? 'OK' : ''; }
    function fwNext() {
      var ol = $('#fwl', box), b = $('#fwn', box);
      if (fw.i < fw.L.length) { ol.insertAdjacentHTML('beforeend', '<li>' + MX.sol([fw.L[fw.i]]) + '</li>'); fw.i++; MX.fit(ol); b.textContent = fw.i < fw.L.length ? '다음 줄 ▶' : '답 보기 ▶'; reveal(ol.lastChild, 999); return; }
      ol.insertAdjacentHTML('afterend', '<div class="fwa">답 <b>' + MX.ans(q.a) + '</b><span class="fwt1">아래 자판에서 반짝이는 단추를 차례로 누릅니다.</span></div>'); MX.fit($('#hint', box));
      b.remove(); $('#pad', box).hidden = false; $('.ansrow', box).hidden = false; fw.p = 0; fwMark($('#pad', box), fwKey()); setTimeout(function () { reveal($('#hint .fwa', box), 999); }, 30);
    }
    if (fw) {
      handle.follow = true; box.classList.add('fwsh');
      $('#hint', box).innerHTML = '<div class="hintbox fwbox"><b>같이 풀기</b><span class="fwt0">풀이를 한 줄씩 읽고, 끝에 나오는 답을 그대로 입력합니다.</span><ol id="fwl"></ol></div>';
      var pad0 = $('#pad', box); pad0.hidden = true; $('.ansrow', box).hidden = true; pad0.insertAdjacentHTML('beforebegin', '<button class="btn y fwn" id="fwn">풀이 첫 줄 보기 ▶</button>');
      $('#fwn', box).onclick = function () { SND.sfx('tap'); fwNext(); };
    }
    /* 길잡이가 아래에 붙은 답 칸에 가려지면, 문제 위의 빈 줄만큼만 올려 길잡이가 다 보이게 한다(문제 글은 가리지 않는다) */
    if (guide) setTimeout(function () { var gb = $('#hint .guide', box), sb = $('.shb', box), qc = $('.qcard', box); if (!gb || !sb || !qc || !box.isConnected) return; var d = gb.getBoundingClientRect().bottom - (sb.getBoundingClientRect().top - 6), room = qc.getBoundingClientRect().top - box.getBoundingClientRect().top - 6; if (d > 0 && room > 0) box.scrollTop += Math.min(d, room); }, 80);
    /* 점검용: 정답을 자판으로 치는 순서(분수는 '/', 근호는 'r', 칸에서 나오기는 '>') */
    if (DEV) { window.__ans = function () { return gnd ? q.a : MX.keysOf(q.a); }; window.__ansRaw = function () { return q.a; }; }
    function press(k) {
      if (done) return;
      if (fw) { if (fw.p < 0) return; if (k !== fwKey()) { fwNo($('#pad', box)); return; } fw.p++; fwMark($('#pad', box), fwKey()); }
      SND.sfx('key', .92 + Math.random() * .2);
      if (k === '힌트') hintNext(false);
      else if (k === '←') { if (o.onBack) o.onBack(); }
      else if (k === 'OK') submit();
      else if (gnd) { if (/^[1-4]$/.test(k)) k = gnd.charAt(+k - 1); if (k === 'C') sel = ''; else if (k && gnd.indexOf(k) >= 0) sel = gnd.split('').filter(function (c) { return (c === k) !== (sel.indexOf(c) >= 0); }).join(''); else return; gshow(); }
      else fld.press(k);
    }
    /* 힌트는 약한 것부터 한 단계씩. 두 번 틀리면(차근차근은 한 번) 다음 힌트가 저절로 열린다(막힌 만큼만 돕는다). 혼자서는 눌렀을 때만. */
    function hintNext(auto) {
      if (hi >= hs.length) return; hi++; if (!auto && BT) { BT.hintN++; if (lvq !== 1) { BT.hintC = (BT.hintC || 0) + 1; BT.hints++; } } SND.sfx('hint');
      var hb = $('#hint', box); hb.insertAdjacentHTML('beforeend', '<div class="hintbox">힌트' + (hs.length > 1 ? ' ' + hi + '/' + hs.length : '') + ' · ' + hs[hi - 1] + '</div>'); MX.fit(hb);
      var kb = box.querySelector('#pad [data-k="힌트"]'); if (kb) kb.textContent = hi < hs.length ? '힌트 ' + (hi + 1) + '/' + hs.length : '힌트 끝';
      reveal(hb.lastChild, 999);
    }
    /* 아래에 붙어 있는 답 칸·자판에 가리지 않도록, 새로 나온 것(힌트·풀이)의 앞부분이 보일 때까지만 내린다. */
    function reveal(el, most) {
      var sb = memo && !memo.hidden ? memo : $('.shb', box); if (!el || !sb) return;
      /* 굴러가는 칸은 보통 문제지 자신이지만, 이야기 속 놀이에서는 바깥 칸(.mgc)이다 */
      var sc = box, oy; while (sc && sc !== document.body) { oy = getComputedStyle(sc).overflowY; if ((oy === 'auto' || oy === 'scroll') && sc.scrollHeight > sc.clientHeight + 1) break; sc = sc.parentElement; } if (!sc || sc === document.body) sc = box;
      var r = el.getBoundingClientRect(), lim = sb.getBoundingClientRect().top - 6, br = sc.getBoundingClientRect(), d = Math.min(r.bottom, r.top + most) - lim;
      if (d > 0) sc.scrollTop += Math.min(d, Math.max(0, r.top - br.top - 4));
    }
    function submit() {
      if (fw && !gnd && !MG.same(fld.tree(), q.a)) { fld.clear(); fw.p = 0; fwMark($('#pad', box), fwKey()); return; }      // 따라 하기에서는 틀릴 수 없지만, 혹시 어긋나면 처음부터 다시 짚어 준다
      if (gnd ? !sel : !MG.okv(fld.tree())) { ans.classList.add('bad'); setTimeout(function () { ans.classList.remove('bad'); }, 300); return; }
      if (gnd ? sel === q.a : MG.same(fld.tree(), q.a)) { done = true; won = true; handle.clean = !fw && wrongs === 0 && hi === 0; handle.hinted = !!fw || hi > 0; if (fw) fwMark($('#pad', box), ''); else zrec(q.u, o.stage || q.t, handle.clean ? 1 : .5); SND.sfx(o.yes || 'ok'); ans.style.borderColor = 'var(--good)'; o.onSubmit(true, handle); }
      else {
        wrongs++; if (BT) BT.wrongs = wrongs; SND.sfx('bad'); ans.classList.add('bad'); setTimeout(function () { ans.classList.remove('bad'); }, 300);
        $('#tries', box).textContent = '기회 ' + Math.max(0, o.tries - wrongs);
        if (wrongs >= o.tries) { done = true; zrec(q.u, o.stage || q.t, false); showSol(); o.onSubmit(false, handle); }
        else {
          if (gnd) { sel = ''; gshow(); } else fld.clear(); o.onSubmit(false, handle, true);
          if (o.hint && hi < hs.length && !done) { if (lvq !== 3 && wrongs >= (lvq === 1 && !o.hints ? 1 : 2)) hintNext(true); else { var bm = $('#bmsg', box); if (bm && !bm.textContent) bm.textContent = '다시 한 번. 막히면 자판의 힌트를 누르자.'; } }
        }
      }
    }
    function showSol(ok) { if (memo && !memo.hidden) { memo.hidden = true; box.classList.remove('memo-on', 'memo-z1', 'memo-z2'); } var qc = $('.qcard', box); if (qc) qc.classList.add('fin'); $('#sol', box).innerHTML = '<div class="sol"><h4>' + (ok ? '풀이' : '정답 ' + (gnd ? q.a.split('').join(', ') : MX.ans(q.a)) + ' · 풀이') + '</h4>' + (o.solHtml || MX.sol(q.sol)) + '</div>'; MX.fit($('#sol', box)); setTimeout(function () { reveal($('#sol', box), 150); }, 30); }
    handle.after = function (fn, ms) {
      if (!fw) showSol(won); var pad = $('#pad', box);      // 따라 하기에서는 풀이를 이미 한 줄씩 봤다
      pad.innerHTML = '<button class="sub" style="grid-column:span 5" id="cont">계속 ▶</button>';
      var go = function () { if (handle.gone) return; handle.gone = true; document.removeEventListener('keydown', key); fn(); };
      $('#cont', box).onclick = go; if (ms !== 0) handle.auto = setTimeout(function () { if (!$('#sol .sol', box)) return; }, 10);
    };
    handle.sol = showSol;
    var kim = o.kq ? box.querySelector('.qcard img') : null; if (kim) $('.qcard', box).classList.add('kimg'); if (kim) kim.onclick = function () { HELP = true; modal('<div class="kzoom"><img src="' + kim.getAttribute('src') + '" alt="" style="width:' + o.kq + 'px"></div><p class="small" style="margin:8px 0">보는 동안 시간은 멈춥니다.</p><button class="btn y" id="kzok" style="width:100%">문제로 돌아가기</button>', function (m) { m.classList.add('tall'); $('#kzok', m).onclick = function () { m.remove(); HELP = false; }; }); };
    box.querySelectorAll('#pad button').forEach(function (b) { b.onclick = function () { press(b.dataset.k); }; });
    var cb = $('#cbtn', box); if (cb) { if (CN[q.u]) cb.onclick = function () { conceptModal(q); }; else cb.remove(); }
    /* 필기장: 문제지 아래쪽에 붙어 있는 종이. 손가락·펜·마우스로 쓴다. 종이는 제자리에 있고, 문제는 그 위에서 따로 밀어 볼 수 있다.
       종이 윗변의 손잡이를 끌면 높이가 바뀌고, 「문제 작게」로 문제를 줄여 볼 수 있다. 같은 문제 동안은 닫았다 열어도 쓴 것이 남는다. */
    var memo = null, mcv, mctx, mbg, strokes = [], mcur = null, mmode = 'pen', msc = null, pages = MEMO_PG, pi = 0;
    /* 문제가 바뀌면 필기장은 빈 종이 한 장으로 돌아간다(앞 문제에서 쓴 것은 남기지 않는다). 한 문제 안에서는 「+장」으로 12장까지 늘리고 ◀ ▶ 로 넘겨 본다.
       같은 문제의 문제지를 다시 그릴 때에는 쓴 장이 그대로 남는다. */
    var mq = String(o.qhtml || q.q || '') + '|' + q.a; if (MEMO_Q !== mq) { MEMO_Q = mq; pages.length = 0; } if (!pages.length) pages.push([]); pi = pages.length - 1; strokes = pages[pi];
    function mpg() { var g = memo && memo.querySelector('.mpg'); if (!g) return; g.querySelector('b').textContent = (pi + 1) + '/' + pages.length; g.querySelector('[data-m="pv"]').disabled = pi <= 0; var nx = g.querySelector('[data-m="nx"]'), last = pi >= pages.length - 1; nx.textContent = last ? '+장' : '▶'; nx.disabled = last && (!strokes.length || pages.length >= 12); }
    function mgo(k) {
      if (k < 0 || k > pages.length || k === pi) return; var h = memo.offsetHeight; strokes.h = h; if (k === pages.length) { if (!strokes.length || pages.length >= 12) return; pages.push([]); }
      pi = k; strokes = pages[pi]; mcur = null; var d = strokes.h ? h - strokes.h : 0; if (d) strokes.forEach(function (st) { st.p.forEach(function (q) { q[1] += d; }); }); strokes.h = h;
      mpaper(); mredraw(); mpg();
    }
    /* 펜은 검은 펜과 흰 펜. 검은 펜이면 밝은 종이, 흰 펜이면 칠판이 되고, 이미 쓴 글씨도 함께 바뀐다(어느 쪽에서도 글씨가 안 보이는 일이 없게).
       바탕도 글씨처럼 그림(캔버스)으로 그린다: 어두운 테마를 억지로 씌우는 휴대폰은 화면의 밝은 바탕만 어둡게 바꾸고 캔버스에 쓴 글씨는 그대로 둬서, 검은 글씨가 안 보였다. */
    function mpen() { var k = S && S.opt.pen; return k === 'w' || k === 'b' ? k : window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches ? 'w' : 'b'; }
    function mpaper() {
      var w = mbg.width, H = mbg.height, d = Math.min(2, window.devicePixelRatio || 1), c = mbg.getContext('2d'), dark = mpen() === 'w', i;
      c.setTransform(1, 0, 0, 1, 0, 0); c.fillStyle = dark ? '#1d3730' : '#f6f0dd'; c.fillRect(0, 0, w, H); c.fillStyle = dark ? '#2b4b41' : '#d9dff0';
      for (i = 0; i < w; i += Math.round(22 * d)) c.fillRect(i, 0, Math.round(d), H); for (i = 0; i < H; i += Math.round(22 * d)) c.fillRect(0, i, w, Math.round(d));
      if (!strokes.length && (S.gd & GDB.memo)) { c.setTransform(d, 0, 0, d, 0, 0); c.fillStyle = dark ? '#a9c8bb' : '#8a8468'; c.textAlign = 'center'; c.font = '14px Galmuri11, sans-serif'; c.fillText('여기에 손가락으로 써서 풉니다', w / d / 2, H / d / 2 - 4); c.font = '12px Galmuri11, sans-serif'; c.fillText('위쪽 막대를 끌면 넓어집니다', w / d / 2, H / d / 2 + 20); }
    }
    function mpick(k) { S.opt.pen = k; save(); mmode = 'pen'; mbtn(); mpaper(); mredraw(); }
    function mbtn() { var on = mmode === 'era' ? 'era' : mpen(); memo.querySelectorAll('[data-m="b"],[data-m="w"],[data-m="era"]').forEach(function (x) { x.classList.toggle('on', x.dataset.m === on); }); }
    function mdraw(st, from) {
      var p = st.p, i; mctx.globalCompositeOperation = st.e ? 'destination-out' : 'source-over'; mctx.lineWidth = st.e ? 24 : 2.6; mctx.strokeStyle = mctx.fillStyle = mpen() === 'w' ? '#fbfaf2' : '#20244a'; mctx.lineCap = mctx.lineJoin = 'round';
      if (p.length === 1) { mctx.beginPath(); mctx.arc(p[0][0], p[0][1], st.e ? 12 : 1.4, 0, 7); mctx.fill(); return; }
      mctx.beginPath(); i = Math.max(1, from || 1); mctx.moveTo(p[i - 1][0], p[i - 1][1]); for (; i < p.length; i++) mctx.lineTo(p[i][0], p[i][1]); mctx.stroke();
    }
    function msize() { var r = mcv.getBoundingClientRect(), d = Math.min(2, window.devicePixelRatio || 1); if (!r.width) return; mcv.width = mbg.width = Math.round(r.width * d); mcv.height = mbg.height = Math.round(r.height * d); mpaper(); mctx.setTransform(d, 0, 0, d, 0, 0); strokes.forEach(function (st) { mdraw(st); }); }
    function mredraw() { mctx.save(); mctx.setTransform(1, 0, 0, 1, 0, 0); mctx.clearRect(0, 0, mcv.width, mcv.height); mctx.restore(); strokes.forEach(function (st) { mdraw(st); }); }
    function memoOn() { return !!(memo && !memo.hidden); }
    /* 문제지 칸(밀리는 칸) 안에서, 종이를 뺀 내용이 어디까지 내려오는가 */
    function memoEnd() { var top = msc.getBoundingClientRect().top - msc.scrollTop, m = 0; Array.prototype.forEach.call(box.children, function (c) { if (c === memo || !c.offsetHeight) return; m = Math.max(m, c.getBoundingClientRect().bottom - top); }); return m; }
    function memoTip() { var g = memo.querySelector('.memotip'); if (g) g.textContent = msc.scrollHeight - msc.clientHeight > 4 ? '▲ 문제 밀어 보기' : ''; }
    /* 종이 높이. 문제 쪽에 적어도 96px 은 남긴다. 종이는 아래쪽이 제자리이므로, 높이가 바뀌어도 쓴 것은 화면의 제자리에 둔다. */
    function memoFit(h) {
      var old = memo.style.height ? memo.offsetHeight : 0, max = Math.max(150, msc.clientHeight - 96), nh = Math.max(150, Math.min(max, Math.round(h)));
      memo.style.height = nh + 'px'; var d = old ? memo.offsetHeight - old : 0;
      if (d) strokes.forEach(function (st) { st.p.forEach(function (q) { q[1] += d; }); }); strokes.h = memo.offsetHeight;
      msize(); memoTip();
    }
    function memoZoom(k) {
      MEMO_Z = k; box.classList.remove('memo-z1', 'memo-z2'); if (k && memoOn()) box.classList.add('memo-z' + k);
      var b = memo && memo.querySelector('[data-m="zm"]'); if (b) b.textContent = ['문제 작게', '더 작게', '원래 크기'][k];
      if (memoOn()) memoTip();
    }
    function memoClose() { if (!memoOn()) return; memo.hidden = true; box.classList.remove('memo-on', 'memo-z1', 'memo-z2'); }
    function memoOpen() {
      if (!memo) {
        msc = box; while (msc && msc !== document.body && !/(auto|scroll)/.test(getComputedStyle(msc).overflowY)) msc = msc.parentNode; if (!msc || msc === document.body) msc = box;
        memo = document.createElement('div'); memo.className = 'memo'; memo.id = 'memo';
        memo.innerHTML = '<div class="memogrip"><button data-m="zm">문제 작게</button><span class="memotip"></span><i></i><span class="mpg"><button data-m="pv" aria-label="앞 장">◀</button><b>1/1</b><button data-m="nx" aria-label="다음 장">+장</button></span></div><div class="mcw"><canvas></canvas><canvas class="mbg"></canvas></div><div class="memobar"><button data-m="b" class="mpn" aria-label="검은 펜"><i></i>검정</button><button data-m="w" class="mpn mpw" aria-label="흰 펜"><i></i>흰색</button><button data-m="era">지우개</button><button data-m="undo">되돌리기</button><button data-m="clr">모두 지움</button><button data-m="x" class="x">닫기</button></div>';
        box.appendChild(memo); mcv = memo.querySelector('canvas'); mbg = memo.querySelector('.mbg'); mctx = mcv.getContext('2d'); mbtn(); mpg();
        var pt = function (e) { var r = mcv.getBoundingClientRect(); return [Math.round((e.clientX - r.left) * 10) / 10, Math.round((e.clientY - r.top) * 10) / 10]; };
        mcv.addEventListener('touchstart', function (e) { e.preventDefault(); }, { passive: false });   // 오래 누르면 글이 잡히는 것을 막는다
        mcv.addEventListener('pointerdown', function (e) { e.preventDefault(); try { var gs = window.getSelection && window.getSelection(); if (gs && gs.rangeCount) gs.removeAllRanges(); } catch (x) {} try { mcv.setPointerCapture(e.pointerId); } catch (x) {} mcur = { e: mmode === 'era', p: [pt(e)], id: e.pointerId }; strokes.push(mcur); if (strokes.length === 1) { mpaper(); mpg(); } mdraw(mcur); });
        mcv.addEventListener('pointermove', function (e) { if (!mcur || e.pointerId !== mcur.id) return; e.preventDefault(); var q2 = pt(e), l = mcur.p[mcur.p.length - 1]; if (Math.abs(q2[0] - l[0]) + Math.abs(q2[1] - l[1]) < 1) return; mcur.p.push(q2); mdraw(mcur, mcur.p.length - 1); });
        var up = function (e) { if (mcur && e.pointerId === mcur.id) mcur = null; };
        mcv.addEventListener('pointerup', up); mcv.addEventListener('pointercancel', up);
        /* 손잡이: 위아래로 끌어 종이 높이를 바꾼다(고른 높이는 다음 문제에서도 쓴다) */
        var grip = memo.querySelector('.memogrip'), gy = null, gh = 0;
        grip.addEventListener('pointerdown', function (e) { if (e.target.closest && e.target.closest('button')) return; e.preventDefault(); gy = e.clientY; gh = memo.offsetHeight; try { grip.setPointerCapture(e.pointerId); } catch (x) {} });
        grip.addEventListener('pointermove', function (e) { if (gy == null) return; e.preventDefault(); memoFit(gh + (gy - e.clientY)); MEMO_H = memo.offsetHeight; });
        var gup = function () { gy = null; }; grip.addEventListener('pointerup', gup); grip.addEventListener('pointercancel', gup);
        memo.querySelectorAll('[data-m]').forEach(function (b) {
          b.onclick = function () {
            var m = b.dataset.m; SND.sfx('tap');
            if (m === 'x') { memoClose(); return; }
            if (m === 'zm') { memoZoom((MEMO_Z + 1) % 3); return; }
            if (m === 'pv') { mgo(pi - 1); return; }
            if (m === 'nx') { mgo(pi + 1); return; }
            if (m === 'undo') { strokes.pop(); if (!strokes.length) mpaper(); mredraw(); mpg(); return; }
            if (m === 'b' || m === 'w') { mpick(m); return; }
            if (m === 'clr') { strokes.length = 0; mpaper(); mredraw(); mpg(); return; }
            mmode = m; mbtn();
          };
        });
        msc.addEventListener('scroll', function () { if (memoOn()) memoTip(); }, { passive: true });
      }
      /* 문제가 짧으면 문제 아래를 다 쓰고, 길면 칸의 절반쯤만 쓴다(나머지는 문제를 밀어 보는 자리) */
      box.classList.add('memo-on'); memo.hidden = false; memoZoom(MEMO_Z);
      memoFit(MEMO_H || Math.max(msc.clientHeight - memoEnd() - 4, 230, Math.round(msc.clientHeight * .45)));
    }
    var mb = $('#memob', box); if (mb) { mb.onclick = function () { SND.sfx('tap'); if (memoOn()) memoClose(); else { memoOpen(); tellSoon('memo', memo, 200); } }; if (!fw) tellSoon('sheet', box, 350); }
    if (DEV) window.__memo = function () { return { open: memoOn(), h: memo ? memo.offsetHeight : 0, z: MEMO_Z, strokes: strokes.length, page: pi + 1, pages: pages.length, ink: mcv ? (function () { var d = mctx.getImageData(0, 0, mcv.width, mcv.height).data, n = 0; for (var i = 3; i < d.length; i += 4) if (d[i] > 40) n++; return n; })() : 0 }; };
    function key(e) {
      if (!box.isConnected || !box.offsetParent) { document.removeEventListener('keydown', key); return; }
      if (handle.gone || HELP) return;
      if (done) { if (e.key === 'Enter' && $('#cont', box)) { e.preventDefault(); $('#cont', box).click(); } return; }      // preventDefault: 방금 누른 「개념 · 푸는 방법 보기」 단추에 초점이 남아 있으면 Enter 가 그 단추까지 누른다
      if (/^[0-9.]$/.test(e.key)) press(e.key); else if (e.key === '/') press('F'); else if (e.key === 'r' || e.key === 'R') press('R'); else if (xq && /^[\^lLkKpπ+]$/.test(e.key)) press(e.key === '^' ? 'P' : /l/i.test(e.key) ? 'L' : /k/i.test(e.key) ? 'K' : e.key === '+' ? '+' : 'π'); else if (e.key === '>' || e.key === 'ArrowRight' || e.key === 'Tab') { e.preventDefault(); press('N'); } else if (e.key === 'ArrowLeft') press('B');
      else if (e.key === '-') press('−'); else if (e.key === 'Backspace') press('⌫'); else if (e.key === 'Enter') { e.preventDefault(); press('OK'); } else if (e.key === 'Escape' && o.onBack) press('←');
    }
    document.addEventListener('keydown', key);
    return handle;
  }

  // ════════ 라이벌 승부 ════════
  /* 따로 하는 라이벌 승부의 단계. 1~3단계는 눈으로 보고 암산으로 풀리는 문제를 상대보다 먼저 푸는 승부다(pace 가 작을수록 상대가 빠르다).
     4단계부터는 써서 풀어야 하는 문제(계산 · 수능 기출)라 시간제한이 없다(free): 세 문제 가운데 둘을 맞히면 이긴다.
     이야기 속 승부(DST)도 암산 하나에 개념 둘이고, 써서 푸는 문제는 내지 않는다. */
  var RLV = [{ n: '몸풀기', t: [1, 1, 1], pace: 2 }, { n: '기본기', t: [2, 1, 2], pace: 1.6 }, { n: '맞수', t: [2, 2, 2], pace: 1.2 }, { n: '진검승부', t: [3, 3, 3], free: 1 }, { n: '한 수 위', t: [4, 4, 4], free: 1 }, { n: '끝장', t: [5, 5, 5], free: 1 }], DUT = { 1: 20, 2: 30 }, DTN = { 1: '암산', 2: '개념', 3: '계산', 4: '기출 3점', 5: '기출 4점' }, DST = [1, 2, 2], RDB = [3, 3, 4, 5, 6, 8];   // RDB: 따로 하는 승부의 단계마다 이겼을 때의 인연
  function rivalPage() {
    var r = rivalDef(), top = S.rvl || 0, g = given(r.id);
    var body = '<p class="small" style="padding:10px 16px 4px;line-height:1.6">3문제 가운데 2판을 먼저 따면 이긴다. 1~3단계는 눈으로 보고 암산으로 풀리는 문제를 ' + esc(g) + '보다 먼저 푸는 승부이고, 단계가 오를수록 ' + esc(g) + '의 풀이가 빨라진다. 4단계부터는 써서 푸는 문제와 수능 기출이라 시간제한이 없다. 한 단계를 이기면 다음 단계가 열리고, 처음 이긴 단계마다 ' + esc(g) + '의 옷을 한 벌 받는다.</p><div class="kv" style="margin:0 16px 8px"><span>전적</span><b>' + S.duel.W + '승 ' + S.duel.L + '패</b></div>' + (r.memo ? '<p class="rmemo" style="margin:2px 16px 10px;padding:7px 12px;background:var(--paper);color:#2a2440;font-family:LimitPen,LimitHand,cursive;font-size:21px;line-height:1.25;transform:rotate(-.5deg)">' + esc(fill(r.memo[dband() - 1])) + '</p>' : '') + '<div class="rlvs">' +
      RLV.map(function (L, i) {
        var k = i + 1, won = k <= top, open = k <= top + 1;
        return '<button class="rlv' + (won ? ' won' : open ? ' open' : ' lock') + '" data-l="' + k + '"><b>' + k + '단계 · ' + L.n + '</b><span>' + (L.free ? DTN[L.t[0]] + ' 3문제 · 시간제한 없음' : L.t.map(function (t) { return DTN[t] + ' ' + Math.round(DUT[t] * L.pace) + '초'; }).join(' · ')) + '</span><em>' + (won ? '✓ 이김 · 다시 겨루기' : open ? (owns(r.id, k) ? '이기면 다음 단계가 열린다' : '이기면 옷 「' + esc((OUT[r.id] || {})[k] || '') + '」') : (k - 1) + '단계를 이기면 열린다') + '</em></button>';
      }).join('') + '</div>';
    var el = page('라이벌 승부', body);
    el.querySelectorAll('[data-l]').forEach(function (b) { b.onclick = function () { var k = +b.dataset.l; if (k > (S.rvl || 0) + 1) { toast((k - 1) + '단계를 먼저 이겨야 한다'); return; } SND.sfx('tap'); duel(r, 15, rivalPage, k); }; });
  }
  var DSCOPE = '전체';   // 승부에서 마지막으로 고른 문제 범위
  /* 승부 때 라이벌이 하는 말은 이야기의 때에 따라 달라진다(2026-12-29): 5장까지 · 6~11장 · 12장부터(노트를 본 날을 털어놓은 뒤) · 찢긴 장을 편 뒤.
     뒤로 갈수록 챙기는 말과 ‘아직 안 한 말’이 섞이고, 결과 밑에 라이벌의 몸짓 한 줄(duelNar)이 붙는다. 방금 한 말은 바로 다시 하지 않는다. */
  var DLAST = {};
  function dband() { return S.tr ? 4 : S.cleared || S.ch > 11 ? 3 : S.ch > 5 ? 2 : 1; }
  function dpick(r, k) { var b = dband(), a = (b > 1 && r[k + b]) || (k === 'duelNar' ? null : r[k]), key = r.id + k + b, i; if (!a || !a.length) return ''; i = Math.floor(Math.random() * a.length); if (a.length > 1 && i === DLAST[key]) i = (i + 1) % a.length; DLAST[key] = i; return a[i]; }
  function duel(r, ch, done, lv) {
    var LV = lv ? RLV[lv - 1] : null, FREE = !!(LV && LV.free), pace = LV ? (LV.pace || 1) : 2.2 - (Math.min(ch, 15) - 1) * (1 / 14), DT = DUT, round = 0, me = 0, rv = 0, scope = DSCOPE, KLV = LV && LV.t[0] >= 4 ? LV.t[0] : 0, kused = {}, askLine = fill(dpick(r, 'duelAsk'));
    show('battle'); tune('tense', r.id); setBackdrop('class');
    var el = $('#battle');
    function top() {
      return '<div class="field" style="background-image:url(' + BGs.draw('class') + ');height:30%"><div class="mname dm"><span class="small">라이벌 승부' + (LV ? ' · ' + lv + '단계 ' + LV.n : '') + '<span class="dr"> · 3문제, 2판 먼저</span></span><b>' + esc(r.name) + '</b></div><i style="position:absolute;right:8px;bottom:-30px;height:105%;z-index:1;' + bcss(r.id, round ? (rv > me ? 's' : me > rv ? 'a' : 't') : 't') + '"></i><div class="combo" style="font-size:26px">나 ' + me + ' : ' + rv + ' ' + esc(given(r.id)) + '</div></div>';
    }
    function intro() {
      el.innerHTML = top() + '<div class="line" style="font-size:15px"><b>' + esc(r.name) + '</b>: ' + esc(askLine) + '</div><div class="line">' + (FREE ? '3문제 가운데 2문제를 맞히면 이긴다. 써서 푸는 문제라 시간제한이 없다. 힌트는 없다.' : esc(given(r.id)) + '의 풀이 막대가 다 차기 전에 맞히면 내 점. 눈으로 보고 암산으로 풀리는 문제만 나온다. 힌트는 없다.') + '</div>' + (KLV ? '<div class="line" style="min-height:0;padding-bottom:4px">문제 · <b>수능 기출 ' + (KLV === 4 ? '3점' : '4점') + '</b> (평가원 문항 그대로, 답은 숫자로)</div>' : '<div class="line" style="min-height:0;padding-bottom:4px">문제 범위 · <b>' + esc(scopeName(scope)) + '</b></div>' + scopeHtml(scope, null)) + '<div style="padding:12px;margin-top:auto"><button class="btn y" id="dgo" style="width:100%">승부 시작</button></div>';
      $('#dgo').onclick = play; scopeBind(el, function (v) { scope = DSCOPE = v; intro(); });
    }
    function play() {
      if (!FREE) tune('urgent', r.id); round++; var t = LV ? LV.t[round - 1] : DST[round - 1], kx = t >= 4 ? kpick(t === 4 ? 3 : 4, null, kused, t === 5 ? 2 : 0) : null, q = kx ? kq(kx) : FREE ? MG.gen(scope, t) : MG.gen(scope, t, 2), limit = FREE ? 0 : DT[t] * pace * (LV ? 1 : ease(q.u, 1.4)), t0 = Date.now(), over = false;
      if (kx) kused[kx.id] = 1;
      el.innerHTML = top() + (FREE ? '<div class="line" style="padding:8px 14px 4px;min-height:0">' + round + '번째 문제 · 시간제한 없음</div>' : '<div class="timer"><i id="race" style="width:0;background:var(--red)"></i></div><div class="line" style="padding:4px 14px;min-height:0">' + esc(given(r.id)) + '의 풀이 · ' + Math.round(limit) + '초</div>') + '<div id="dbody" style="flex:1;display:flex;flex-direction:column;min-height:0;overflow-y:auto"></div>';
      var tm = FREE ? 0 : setInterval(function () { if (HELP) { t0 += 100; return; } var p = (Date.now() - t0) / 1000 / limit; var bar = $('#race'); if (!bar) return clearInterval(tm); bar.style.width = Math.min(100, p * 100) + '%'; if (p >= 1 && !over) { over = true; clearInterval(tm); end(false, '시간 끝. ' + given(r.id) + '이 먼저 풀었다.'); } }, 100);
      var h = sheet($('#dbody'), q, kopt(kx, { tries: 3, hint: false, yes: 'yesbig', onSubmit: function (ok, sh, more) { if (over) return; if (ok) { over = true; clearInterval(tm); S.stat.solved++; master(q.u, true); mission('solve', 1); if (kx) kmark(kx, true, sh.clean); end(true, '내 점!'); } else if (!more) { over = true; clearInterval(tm); master(q.u, false); if (kx) kmark(kx, false); else addWrong(q); end(false, '3번 틀렸다.' + (FREE ? ' ' + given(r.id) + '의 점.' : '')); } } }));
      function end(ok, msg) { if (ok) me++; else { rv++; SND.sfx('hurt'); } var m = $('#bmsg'); if (m) m.innerHTML = '<b>' + esc(msg) + '</b>'; h.sol(true); h.after(function () { if (me >= 2 || rv >= 2) finish(); else play(); }); }
    }
    function finish() {
      var won = me > rv; SND.bgm(null); SND.sfx(won ? 'win' : 'lose'); if (won) S.duel.W++; else S.duel.L++; var first = !!(LV && won && lv > (S.rvl || 0)); if (first) S.rvl = lv; grantPlayerOutfits(); addChalk(LV ? (won ? 6 + 2 * lv : 2) : won ? 15 : 5); addBond(r.id, LV ? (won ? RDB[lv - 1] : 1) : won ? SB.dw : SB.dl); save();
      var said = fill(dpick(r, won ? 'duelWin' : 'duelLose')), seen = fill(dpick(r, 'duelNar'));
      el.innerHTML = top() + '<div class="line" style="font-size:15px"><b>' + (won ? '승리!' : '패배') + '</b> · 전적 ' + S.duel.W + '승 ' + S.duel.L + '패</div><div class="line" style="font-size:15px"><b>' + esc(r.name) + '</b>: ' + esc(said) + '</div>' + (seen ? '<div class="line" style="font-size:14px;min-height:0;color:var(--dim,#b9b4dc)">' + esc(seen) + '</div>' : '') + (first ? '<div class="line" style="font-size:14px;color:var(--chalk)">' + lv + '단계를 처음 이겼다. ' + (lv < 6 ? (lv + 1) + '단계가 열렸다.' : '마지막 단계까지 이겼다.') + '</div>' : '') + '<div style="padding:12px;margin-top:auto"><button class="btn y" id="dok" style="width:100%">계속</button></div>';
      $('#dok').onclick = function () { done(won); };
    }
    if (DEV) window.__duel = { fin: function (w) { me = w ? 2 : 0; rv = w ? 0 : 2; round = 2; finish(); } };
    intro();
  }

  // ════════ 활동 ════════
  /* 인물의 활동은 그 사람 단원의 내용으로 한다. 시작하기 전에 그 단원을 배웠는지 묻고, 아직이면 활동에 쓰이는 개념을 보여 준 뒤 개념 공부의 그 단원으로 보낸다.
     익히고 돌아와 학교 화면의 「이어서」를 누르면 다시 이 물음부터다.
     (2027-01-02 민우: "캐릭터별 특색활동도 해당 단원을 배웠는지 먼저 확인시키고 안배웠으면 그에 맞는 단원 개념이 무언잇지 확인시키고 해당 개념 공부 탭으로 이동시키게 해서 학습하도록 한 뒤 하도록 해.")
     ACTNEED: 활동의 판에서 실제로 묻는 것에 맞춘 개념 공부 주제(그 단원의 주제 id). 없는 id 는 건너뛰고, 하나도 안 맞으면 그 단원의 앞 주제 셋을 보인다. */
  var ACTNEED = { c08: ['mean', 'side', 'inf', 'piece'], c05: ['ext', 'law', 'log', 'prop'], c07: ['mean', 'piece', 'hole'], c12: ['rep', 'same', 'hcomb', 'eqn'], c13: ['angle', 'radian', 'def'], c03: ['avg', 'dc', 'tan', 'cont'], c06: ['math', 'stat', 'comp', 'least'],
    c09: ['inc', 'ext', 'graph', 'roots', 'vel'], c14: ['ar', 'mid', 'ge', 'gmid'], c02: ['cond', 'dice', 'tbl'], c10: ['anti', 'xn', 'calc'], c15: ['sig', 'prop', 'from'], c04: ['area', 'cut', 'two', 'many'], c11: ['dist', 'mean', 'bmean'] };
  function actAsk(c, go) {
    var u = REC[c.id], un = u && MG.unit(u); if (!un) return go();
    var all = lnTopics(u), need = all.filter(function (t) { return (ACTNEED[c.id] || []).indexOf(t.id) >= 0; }); if (!need.length) need = all.slice(0, 3);
    var done = need.length && need.every(function (t) { return lnOk(u, t); });
    modal('', function (m) {
      var card = $('.card', m); m.classList.add('akm');
      var q1 = function () {
        card.innerHTML = '<div class="actk"><div class="mgt">활동 · ' + esc(c.act.title) + '</div><h2>이 단원을 배웠나요?</h2><div class="actu"><b>' + esc(un.n) + '</b><span>' + esc(un.s) + '</span></div><p class="small">이번 활동은 이 단원의 내용으로 합니다.' + (done ? ' 개념 공부에서 쓰이는 개념을 모두 익혔습니다.' : '') + '</p></div><div class="row" style="margin-top:14px"><button class="btn" id="akno">아직 안 배웠어요</button><button class="btn y" id="akgo">배웠어요</button></div><button class="aklt" id="aklt" data-esc="1">나중에 하기</button>';
        $('#akgo', m).onclick = function () { SND.sfx('tap'); m.remove(); go(); };
        $('#akno', m).onclick = function () { SND.sfx('tap'); q2(); };
        $('#aklt', m).onclick = function () { SND.sfx('tap'); m.remove(); };
      };
      var q2 = function () {
        card.innerHTML = '<div class="actk"><div class="mgt">' + esc(un.s + ' · ' + un.n) + '</div><h2>먼저 익힐 개념</h2><p class="small">이 활동에 쓰이는 개념입니다. 개념 공부에서 익힌 뒤 학교 화면의 「이어서」를 누르면 활동이 시작됩니다.</p><ol class="aknl">' + need.map(function (t) { return '<li><span>' + esc(t.n) + '</span>' + (lnOk(u, t) ? '<i>익힘</i>' : '') + '</li>'; }).join('') + '</ol></div><button class="btn y" id="aklearn" style="width:100%;margin-top:12px">개념 공부하러 가기</button><button class="aklt" id="akback" data-esc="1">뒤로</button>';
        $('#aklearn', m).onclick = function () { SND.sfx('tap'); m.remove(); conceptUnit(u); };
        $('#akback', m).onclick = function () { SND.sfx('tap'); q1(); };
      };
      q1();
    });
  }
  function activity(c, done, re) {   // re: 인연 화면에서 다시 해 보기. 앞뒤 대화 없이 놀이만 하고, 분필 · 인연 · 경험치는 주지 않는다
    var a = c.act, ep = EP;
    var begin = function () { story(a.intro, function () { play(); }, { chip: chip() + ' · 활동', bg: LOC[c.id], who: c.id }); };
    if (re) setTimeout(function () { play(); }, 0); else if (DEV && window.__nopick) begin(); else actAsk(c, begin);
    var mistakes = 0, allowed = /^(order|dial|bag|join|court|link|span|paint|beam|slope|route|hunt)$/.test(a.type) ? 3 : 2, ri = 0, puzDone = false;
    var leg = null, fell = false;   // leg: 찾기 활동에서 흔적 하나 뒤에 이어지는 판의 묶음 · fell: 실수가 넘쳐 그 묶음을 다시 한 적이 있다
    if (DEV) window.__act = function () { return { type: a.type, rk: a.rk || a.type, ri: ri, leg: leg ? [leg.from, leg.to] : null, r: a.rounds[ri] || null, pz: !!$('#pz') }; };
    function finish() {
      var perfect = mistakes === 0 && !fell; if (re) { toast(perfect ? '완벽! 실수 없이 끝냈다' : '끝까지 해냈다'); return done(); }
      addChalk(15 + (perfect ? 10 : 0)); addBond(c.id, SB.act, false, true); S.xp += 40; save();
      if (perfect) toast('완벽! 실수 없이 끝냈다 · 분필 +25');
      story(a.outro, done, { chip: chip(), bg: LOC[c.id], who: c.id });
    }
    function shell(body, how) {
      show('play'); tune('play', c.id);
      $('#play').innerHTML = '<div class="top"><span>활동 · <b>' + esc(a.title) + '</b></span>' + (a.type === 'hunt' && !leg ? '' : '<span style="margin-left:auto" id="actm">실수 ' + mistakes + '/' + allowed + '</span>') + '</div><div class="actq">' + MX.html(how || a.how) + '</div><div class="scroll" id="pbody">' + body + '</div>';
      MX.fit($('#play'));
    }
    function cq(t, st) { return '<div class="cardq"' + (st ? ' style="' + st + '"' : '') + '><div>' + MX.html(t) + '</div></div>'; }
    function why(head, t, btn) { var no = btn === false && !t && head !== '정확해!'; $('#why').innerHTML = '<div class="sol"' + (no ? ' style="background:#2b1524;border-color:#a8405a"' : '') + '><h4' + (no ? ' style="color:#ff9db0"' : '') + '>' + head + '</h4>' + (t ? MX.sol([t]) : '') + '</div>' + (btn === false ? '' : '<div style="padding:12px"><button class="btn y" id="nx" style="width:100%">다음</button></div>'); MX.fit($('#why')); if (btn !== false) { $('#nx').onclick = nextRound; $('#nx').scrollIntoView({ block: 'nearest' }); } }
    function count() { var m = $('#actm'); if (m) m.textContent = '실수 ' + mistakes + '/' + allowed; }
    function miss(cb) {
      mistakes++; SND.sfx('bad'); buzz(40);
      if (mistakes > allowed) { modal('<h2>' + (leg ? '이 판 다시' : '처음부터 다시') + '</h2><p>실수가 ' + allowed + '번을 넘었다. 한 번 더!</p><button class="btn y" id="rr" style="width:100%;margin-top:10px">다시</button>', function (m) { $('#rr', m).onclick = function () { m.remove(); mistakes = 0; ri = leg ? leg.from : 0; if (leg) fell = true; play(); }; }); return true; }
      count(); cb && cb(); return false;
    }
    function nextRound() { ri++; if (leg && ri >= leg.to) return leg.end(); if (ri < a.rounds.length) return play(); if (a.puz && !puzDone) return puzzle({ puz: a.puz }, a.puz.name, function () { puzDone = true; finish(); }, null); finish(); }
    function play() {
      if (ep !== EP) return;
      if (a.type === 'hunt' && !leg) return hunt();
      var r = a.rounds[ri], R4 = { fader: faderRound, sift: siftRound, slope: slopeRound, route: routeRound }[a.rk || a.type]; if (R4) return R4(r);
      if (a.type === 'order') {
        var idx = r.items.map(function (_, i) { return i; }); do { idx.sort(function () { return Math.random() - .5; }); } while (idx.every(function (v, k) { return v === k; }));
        shell(cq(r.q, 'min-height:0') + '<div class="items drag" id="dl">' + idx.map(function (i) { return '<div class="it" data-i="' + i + '"><span class="grip">≡</span><div>' + MX.html(r.items[i]) + '</div></div>'; }).join('') + '</div><div style="padding:12px"><button class="btn y" id="chk" style="width:100%">' + esc(a.okb || '이 순서가 맞다') + '</button></div>', '풀이 줄을 끌어 위에서부터 차례대로 놓는다.');
        dragList($('#dl'));
        if (DEV) window.__sortList = function () { var l = $('#dl'); [].slice.call(l.children).sort(function (x, y) { return x.dataset.i - y.dataset.i; }).forEach(function (e) { l.appendChild(e); }); };
        $('#chk').onclick = function () {
          var bad = 0; [].slice.call($('#dl').children).forEach(function (el, k) { var ok = +el.dataset.i === k; el.classList.toggle('done', ok); if (!ok) { bad++; el.classList.add('no'); setTimeout(function () { el.classList.remove('no'); }, 300); } });
          if (!bad) { SND.sfx('ok'); buzz(25); $('#chk').disabled = true; setTimeout(nextRound, 800); } else if (!miss()) toast('초록 줄은 제자리다. 나머지를 다시 놓아 보자');
        };
      } else if (a.type === 'sort') {
        var V = a.swipe === 'v', lab = function (i) { return esc(a.bins[i]); };
        shell('<div class="small" style="padding:0 14px">' + (ri + 1) + ' / ' + a.rounds.length + '</div><div class="swz' + (V ? ' v' : '') + '"><span class="sw0">' + (V ? '▲ ' : '◀ ') + lab(0) + '</span><div class="cardq swc" id="swc"><div>' + MX.html(r.q) + '</div></div><span class="sw1">' + (V ? '▼ ' + lab(1) : lab(1) + ' ▶') + '</span></div><div class="bins">' + a.bins.map(function (b, i) { return '<button class="btn" data-i="' + i + '">' + esc(b) + '</button>'; }).join('') + '</div><div id="why"></div>', a.how + ' 카드를 그쪽으로 밀어도 되고 단추를 눌러도 된다.');
        var card = $('#swc'), decided = false, sx = 0, sy0 = 0, on = false;
        var decide = function (i, flew) {
          if (decided) return; var ok = i === r.ans; SND.sfx(ok ? 'ok' : 'bad'); if (ok) buzz(20);
          if (!ok && miss()) return; decided = true; $('#pbody .bins').style.pointerEvents = 'none'; $('#pbody .bins button[data-i="' + i + '"]').classList.add(ok ? 'good' : 'badc');
          card.style.transition = 'transform .25s, opacity .25s'; card.style.transform = flew ? (V ? 'translateY(' + (i ? 60 : -60) + 'px)' : 'translateX(' + (i ? 90 : -90) + 'px) rotate(' + (i ? 8 : -8) + 'deg)') : ''; card.style.opacity = flew ? .55 : 1; card.classList.add(ok ? 'okc' : 'ngc');
          setTimeout(function () { card.style.transform = ''; card.style.opacity = 1; }, 320);
          why(ok ? '맞아' : '아쉬워 · 답은 ' + esc(a.bins[r.ans]), r.why || '');
        };
        card.onpointerdown = function (e) { if (decided) return; on = true; sx = e.clientX; sy0 = e.clientY; card.style.transition = 'none'; try { card.setPointerCapture(e.pointerId); } catch (x) {} };
        card.onpointermove = function (e) { if (!on) return; var d = V ? e.clientY - sy0 : e.clientX - sx; card.style.transform = V ? 'translateY(' + d * .8 + 'px)' : 'translateX(' + d + 'px) rotate(' + d / 16 + 'deg)'; $('.sw0').classList.toggle('lit', d < -50); $('.sw1').classList.toggle('lit', d > 50); };
        card.onpointerup = card.onpointercancel = function (e) { if (!on) return; on = false; var d = V ? e.clientY - sy0 : e.clientX - sx; $('.sw0').classList.remove('lit'); $('.sw1').classList.remove('lit'); if (Math.abs(d) > 60 && e.type === 'pointerup') decide(d < 0 ? 0 : 1, true); if (!decided) { card.style.transition = 'transform .2s'; card.style.transform = ''; } };
        $('#pbody').querySelectorAll('.bins button').forEach(function (b) { b.onclick = function () { decide(+b.dataset.i, false); }; });
      } else if (a.type === 'dial') { dialRound(r);
      } else if (a.type === 'bag') { bagRound(r);
      } else if (a.type === 'join') { joinRound(r);
      } else if (a.type === 'court') { courtRound(r);
      } else if (a.type === 'link') { linkRound(r);
      } else if (a.type === 'span') { spanRound(r);
      } else if (a.type === 'paint') { paintRound(r);
      } else if (a.type === 'beam') { beamRound(r);
      }
    }
    // ── 다이얼 자물쇠: 동경 OP 를 돌려 각 θ 를 나타낸다 ──
    /* 돌린 각은 쌓아서 센다(한 바퀴 넘게, 거꾸로도). 그래서 적힌 일반각 그대로 돌려 볼 수도 있고, 판정은 동경의 자리만 본다(같은 자리에 서는 각은 여럿이다).
       눈금은 15° 마다 걸린다. 판을 톡 누르면 동경이 그쪽으로 가장 가까운 길로 돈다. 차근차근 수준에서는 π 라디안이 180° 라는 한 줄이 붙는다. r = { q, deg, why } */
    function dialRound(r) {
      shell(cq(r.q, 'min-height:0;word-break:keep-all') + '<canvas class="plot" id="pl" width="300" height="240" style="touch-action:none"></canvas><div style="padding:4px 12px 12px"><button class="btn y" id="dok" style="width:100%;min-height:54px;font-size:18px">' + esc(a.okb || '이 자리다') + '</button></div><div id="why"></div>', a.how + (lvAt(REC[c.id]) === 1 ? ' π 라디안은 180° 다.' : ''));
      $('#play .actq').style.wordBreak = 'keep-all';
      var cv = $('#pl'), g = hiDpi(cv), W = 300, H = 240, cx = 150, cy = 122, R = 90, raw = 0, th = 0, dn = false, pa = 0, mv = 0, res = null, tgt = ((r.deg % 360) + 360) % 360;
      function P(deg, rad) { var t = deg * Math.PI / 180; return [cx + rad * Math.cos(t), cy - rad * Math.sin(t)]; }
      function wrap(d) { return ((d % 360) + 540) % 360 - 180; }
      function draw() {
        var k, q, e1;
        g.fillStyle = '#0f0e26'; g.fillRect(0, 0, W, H);
        g.fillStyle = '#17153c'; g.beginPath(); g.arc(cx, cy, R + 12, 0, 7); g.fill();
        g.strokeStyle = '#3b3770'; g.lineWidth = 2; g.beginPath(); g.arc(cx, cy, R, 0, 7); g.stroke();
        for (k = 0; k < 24; k++) { if (k % 6 === 0) continue; var big = k % 2 === 0, mid = k % 3 === 0, p0 = P(k * 15, R - (big ? 10 : mid ? 7 : 4)), p1 = P(k * 15, R); g.strokeStyle = big || mid ? '#8480bd' : '#4a4686'; g.beginPath(); g.moveTo(p0[0], p0[1]); g.lineTo(p1[0], p1[1]); g.stroke(); }
        // 좌표축
        g.strokeStyle = '#a7a3e0'; g.fillStyle = '#a7a3e0'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(cx - R - 22, cy); g.lineTo(cx + R + 24, cy); g.moveTo(cx, cy + R + 18); g.lineTo(cx, cy - R - 20); g.stroke();
        g.beginPath(); g.moveTo(cx + R + 29, cy); g.lineTo(cx + R + 22, cy - 4); g.lineTo(cx + R + 22, cy + 4); g.fill(); g.beginPath(); g.moveTo(cx, cy - R - 25); g.lineTo(cx - 4, cy - R - 18); g.lineTo(cx + 4, cy - R - 18); g.fill();
        g.font = '11px Galmuri11'; g.textAlign = 'left'; g.fillText('x', cx + R + 25, cy + 15); g.textAlign = 'right'; g.fillText('y', cx - 8, cy - R - 16); g.fillText('O', cx - 5, cy + 13);
        // 시초선
        g.strokeStyle = '#f2d45c'; g.lineWidth = 3; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + R, cy); g.stroke();
        // 돌린 각: 한 바퀴마다 조금씩 넓어지는 소용돌이와 화살촉
        if (th) {
          var n = Math.max(8, Math.round(Math.abs(th) / 5)), rr = function (f) { return 20 + 13 * Math.abs(f) / 360; }, sg = th > 0 ? 1 : -1;
          g.strokeStyle = '#7fd3f5'; g.lineWidth = 2.5; g.beginPath(); for (k = 0; k <= n; k++) { q = P(th * k / n, rr(th * k / n)); if (k) g.lineTo(q[0], q[1]); else g.moveTo(q[0], q[1]); } g.stroke();
          e1 = P(th, rr(th)); var tg = (th + 90 * sg) * Math.PI / 180, ux = Math.cos(tg), uy = -Math.sin(tg); g.fillStyle = '#7fd3f5'; g.beginPath(); g.moveTo(e1[0] + ux * 7, e1[1] + uy * 7); g.lineTo(e1[0] - uy * 4.5, e1[1] + ux * 4.5); g.lineTo(e1[0] + uy * 4.5, e1[1] - ux * 4.5); g.fill();
        }
        // 동경과 손잡이. 틀렸으면 맞는 자리를 초록 점선으로 함께 보인다.
        var col = res ? (res.ok ? '#6fe3a5' : '#ff5a6e') : '#e9e4ff', pe = P(th, R), lb = P(th - 13, R + 19);
        if (res && !res.ok) { q = P(tgt, R); g.strokeStyle = '#6fe3a5'; g.lineWidth = 4; g.lineCap = 'round'; g.setLineDash([7, 7]); g.beginPath(); g.moveTo(cx, cy); g.lineTo(q[0], q[1]); g.stroke(); g.setLineDash([]); g.fillStyle = '#6fe3a5'; g.beginPath(); g.arc(q[0], q[1], 8, 0, 7); g.fill(); }
        g.strokeStyle = col; g.lineWidth = 4; g.lineCap = 'round'; g.beginPath(); g.moveTo(cx, cy); g.lineTo(pe[0], pe[1]); g.stroke(); g.lineCap = 'butt';
        g.fillStyle = res ? col : '#f2d45c'; g.beginPath(); g.arc(pe[0], pe[1], 10, 0, 7); g.fill(); g.strokeStyle = '#0f0e26'; g.lineWidth = 2; g.stroke();
        g.font = '13px Galmuri11'; g.textAlign = 'center'; g.lineWidth = 4; g.strokeStyle = '#0f0e26'; g.strokeText('P', lb[0], lb[1] + 5); g.fillStyle = '#fff'; g.fillText('P', lb[0], lb[1] + 5);
        g.fillStyle = '#f2d45c'; g.beginPath(); g.arc(cx, cy, 4, 0, 7); g.fill();
      }
      function at(e) { var q = cv.getBoundingClientRect(), x = (e.clientX - q.left) / q.width * W - cx, y = (e.clientY - q.top) / q.height * H - cy; return { a: Math.atan2(-y, x) * 180 / Math.PI, d: Math.hypot(x, y) }; }
      function setRaw(v) { raw = Math.max(-1080, Math.min(1080, v)); var s = Math.round(raw / 15) * 15; if (s !== th) { th = s; SND.sfx('tick', 1, .8); buzz(5); } draw(); }
      cv.onpointerdown = function (e) { if (res) return; dn = true; mv = 0; pa = at(e).a; try { cv.setPointerCapture(e.pointerId); } catch (x) {} };
      cv.onpointermove = function (e) { if (!dn || res) return; var q = at(e); if (q.d < 14) { pa = q.a; return; } var d = wrap(q.a - pa); pa = q.a; mv += Math.abs(d); setRaw(raw + d); };
      cv.onpointerup = cv.onpointercancel = function (e) {
        if (!dn) return; dn = false; if (res) return;
        if (mv < 3 && e.type === 'pointerup') { var q = at(e); if (q.d > 24) setRaw(raw + wrap(q.a - raw)); }
        raw = th; draw();
      };
      $('#dok').onclick = function () {
        if (res) return; var ok = ((th % 360) + 360) % 360 === tgt;
        if (!ok && miss()) return;
        res = { ok: ok }; dn = false; $('#dok').parentNode.style.display = 'none'; if (ok) { SND.sfx('ok'); SND.sfx('key', .55, .8); buzz([15, 30, 40]); }
        draw(); why(ok ? '철컥' : '맞는 자리는 초록 점선', r.why || '');
      };
      if (DEV) window.__dial = function (v) { if (v != null && !res) { raw = v; th = Math.round(v / 15) * 15; draw(); } return { th: th, t: tgt, deg: r.deg, res: res }; };
      draw();
    }
    /*ACT3*/
    // 캔버스에 글과 수를 한 줄로 쓴다. 수는 [분자, 분모] 로 준다. 분모가 1 이 아니면 위아래로 쌓는다. al: l 왼쪽 · c 가운데 · r 오른쪽 맞춤
    function cvTok(g, toks, x, y, al) {
      var F = '13px Galmuri11', f = '11px Galmuri11', tot = 0, mw = function () { g.font = F; return g.measureText('−').width; };
      var ws = toks.map(function (t) {
        var w; g.font = F;
        if (typeof t === 'string') w = g.measureText(t).width;
        else if (t[1] === 1) w = g.measureText(String(Math.abs(t[0]))).width + (t[0] < 0 ? mw() : 0);
        else { g.font = f; w = Math.max(g.measureText(String(Math.abs(t[0]))).width, g.measureText(String(t[1])).width) + 5; if (t[0] < 0) w += mw(); }
        tot += w; return w;
      }), cx = al === 'r' ? x - tot : al === 'c' ? x - tot / 2 : x;
      toks.forEach(function (t, i) {
        var bx = cx, bw = ws[i]; g.font = F; g.textAlign = 'left';
        if (typeof t === 'string') g.fillText(t, bx, y + 5);
        else {
          if (t[0] < 0) { g.fillText('−', bx, y + 5); bx += mw(); bw -= mw(); }
          if (t[1] === 1) g.fillText(String(Math.abs(t[0])), bx, y + 5);
          else { g.font = f; g.textAlign = 'center'; g.fillText(String(Math.abs(t[0])), bx + bw / 2, y - 2); g.fillText(String(t[1]), bx + bw / 2, y + 13); g.fillRect(bx + 1, y + 1, bw - 2, 1.5); }
        }
        cx += ws[i];
      });
      return tot;
    }
    function toFr(v) { for (var q = 1; q < 13; q++) { var p = Math.round(v * q); if (Math.abs(v * q - p) < 1e-6) return [p, q]; } return [Math.round(v * 100), 100]; }
    function rrect(g, x, y, w, h, q) { g.beginPath(); if (g.roundRect) g.roundRect(x, y, w, h, q); else g.rect(x, y, w, h); }
    // 낮은 화면에서는 그림을 조금 줄여 단추까지 한눈에 들게 한다. 누르는 자리는 그림의 비율로 셈하므로 줄여도 그대로 맞는다
    function fitCv(cv) {
      var pb = $('#pbody'), ov = function () { return pb.scrollHeight - pb.clientHeight; }, h = cv.getBoundingClientRect().height, o = ov(), q;
      if (o > h * .28) { q = $('#play .actq').style; q.margin = '6px 12px'; q.padding = '8px 12px'; cv.style.margin = '4px auto'; q = $('#xgo'); q.style.minHeight = '46px'; q.parentNode.style.padding = '2px 12px 6px'; o = ov(); }
      if (o > 0) cv.style.width = Math.round(cv.getBoundingClientRect().width * Math.max(.68, (h - o) / h)) + 'px';
    }
    function sayHow(r) { return (r.say || a.how) + (lvAt(REC[c.id]) === 1 && r.tip ? ' ' + r.tip : ''); }
    // ── 바통 뽑기: 통에 바통을 채워 사건의 확률을 맞춘다 ──
    /* 아래 칸의 바통을 통으로 끌어 넣고(톡 눌러도 들어간다), 통의 바통을 밖으로 끌어 뺀다(톡 눌러도 빠진다). 「흔들어 뽑는다」를 누르면 정말로 하나씩(또는 2개씩) 뽑고
       다시 넣기를 1000번 하고, 그 사건의 상대도수를 오른쪽에 그린다. 점선이 맞출 확률이다. 맞았는지는 그림이 아니라 개수로 따진다. 답이 되는 개수는 여럿이다.
       r = { q, say, tip, cs: 칸에 놓을 색, s0: { 색: 처음 개수 }, n: 한 번에 뽑는 개수, ev: [[사건, 분자, 분모] …], see: 그래프로 주는 판의 씨앗, ok, why }
       사건: r · y 그 색이 나온다 · !r 빨간 바통이 나오지 않는다 · r1 적어도 1개가 빨간 바통이다 */
    function bagRound(r) {
      shell(cq(r.q, 'min-height:0;word-break:keep-all') + '<canvas class="plot" id="pl" width="320" height="250" style="touch-action:none"></canvas><div style="padding:4px 12px 12px"><button class="btn y" id="xgo" style="width:100%;min-height:54px;font-size:18px">흔들어 뽑는다</button></div><div id="why" class="solk"></div>', sayHow(r));
      $('#play .actq').style.wordBreak = 'keep-all';
      var cv = $('#pl'), g = hiDpi(cv), W = 320, H = 250, OD = ['r', 'y', 'b'], CO = { r: '#ff5a6e', y: '#f2d45c', b: '#4f9dff' }, NM = { r: '빨간 바통', y: '노란 바통', b: '파란 바통' };
      var bag = [], hold = null, drop = null, busy = false, done = false, sh = 0, pop = null, run = null, tm = 0, hint = ri === 0 ? performance.now() : 0, CAP = 10, N = 1000, TW = (W - 8 * (r.cs.length + 1)) / r.cs.length, TY = 194, TH = 50;
      var AX = 204, AR = 306, AT = 24, AB = 150, given = null;
      function sort() { bag.sort(function (p, q) { return OD.indexOf(p) - OD.indexOf(q); }); }
      OD.forEach(function (k) { for (var i = 0; i < (r.s0[k] || 0); i++) bag.push(k); });
      function cnt() { var k = { r: 0, y: 0, b: 0 }; bag.forEach(function (q) { k[q]++; }); return k; }
      function two(n) { return n * (n - 1) / 2; }
      function prob(e, k) { var t = k.r + k.y + k.b; return e === '!r' ? [t - k.r, t] : e === 'r1' ? [two(t) - two(t - k.r), two(t)] : [k[e], t]; }
      function right(k) { return k.r + k.y + k.b >= r.n && r.ev.every(function (v) { var p = prob(v[0], k); return p[0] * v[2] === v[1] * p[1]; }); }
      function hit(e, got) { return e === 'r1' ? got.indexOf('r') >= 0 : e === '!r' ? got[0] !== 'r' : got[0] === e; }
      // 정말로 N 번 뽑는다. 여러 번 해서 끝의 상대도수가 제 확률에 가장 가까운 기록을 보인다(선이 어느 쪽으로 가는지 헷갈리지 않게).
      function draws() {
        var k = cnt(), t = bag.length, best = null, bd = 9;
        for (var go = 0; go < 60 && bd > .008; go++) {
          var acc = r.ev.map(function () { return new Uint16Array(N + 1); }), first = [], d = 0, i, j;
          for (i = 1; i <= N; i++) {
            var x = Math.floor(Math.random() * t), y = Math.floor(Math.random() * (t - 1)), got = [bag[x]]; if (r.n === 2) got.push(bag[y >= x ? y + 1 : y]);
            if (i <= 6) first.push(got);
            for (j = 0; j < acc.length; j++) acc[j][i] = acc[j][i - 1] + (hit(r.ev[j][0], got) ? 1 : 0);
          }
          r.ev.forEach(function (v, j2) { var p = prob(v[0], k); d = Math.max(d, Math.abs(acc[j2][N] / N - p[0] / p[1])); });
          if (d < bd) { bd = d; best = { acc: acc, first: first }; }
        }
        return best;
      }
      if (r.see) { given = new Uint16Array(N + 1); for (var gi = 1, sd = r.see; gi <= N; gi++) { sd = sd * 48271 % 2147483647; given[gi] = given[gi - 1] + (sd / 2147483647 * r.ev[0][2] < r.ev[0][1] ? 1 : 0); } }
      function CX(i) { return AX + i / N * (AR - AX); }
      function CY(v) { return AB - v * (AB - AT); }
      function curve(acc, m, col, lw) { if (m < 1) return; g.strokeStyle = col; g.lineWidth = lw; g.lineJoin = 'round'; g.beginPath(); for (var i = 1; i <= m; i += i < 60 ? 1 : 4) { if (i === 1) g.moveTo(CX(i), CY(acc[i] / i)); else g.lineTo(CX(i), CY(acc[i] / i)); } g.lineTo(CX(m), CY(acc[m] / m)); g.stroke(); }
      function evCol(e) { return e === 'y' ? CO.y : e === '!r' ? '#e9e4ff' : CO.r; }
      function chart() {
        var i; g.font = '11px Galmuri11';
        g.strokeStyle = '#2a2758'; g.lineWidth = 1; g.beginPath(); for (i = 1; i <= 5; i++) { if (!given && i < 5) continue; g.moveTo(AX, CY(i / 5)); g.lineTo(AR, CY(i / 5)); } g.stroke();
        g.strokeStyle = '#a7a3e0'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(AX, AT - 8); g.lineTo(AX, AB); g.lineTo(AR + 6, AB); g.stroke();
        g.fillStyle = '#a7a3e0'; g.textAlign = 'left'; g.fillText('상대도수', AX - 26, 11); g.textAlign = 'center'; g.fillText('0', AX, AB + 13); g.fillText('1000번', AR - 8, AB + 13);
        g.textAlign = 'right'; if (!r.ev.some(function (v) { return v[1] === v[2]; })) g.fillText('1', AX - 5, CY(1) + 4);
        if (given) { for (i = 1; i < 5; i++) g.fillText('0.' + i * 2, AX - 5, CY(i / 5) + 4); curve(given, N, '#e9e4ff', 2); g.fillStyle = '#e9e4ff'; g.fillText('작년 기록', AR + 6, CY(.8) + 4); }
        else r.ev.forEach(function (v, j) { var y = CY(v[1] / v[2]), col = evCol(v[0]), up = r.ev.length > 1 ? (j ? 4 : -4) : 0; g.strokeStyle = col; g.lineWidth = 1.5; g.setLineDash([5, 4]); g.beginPath(); g.moveTo(AX, y); g.lineTo(AR, y); g.stroke(); g.setLineDash([]); g.fillStyle = col; cvTok(g, [[v[1] === v[2] ? 1 : v[1], v[1] === v[2] ? 1 : v[2]]], AX - 13, y + up, 'c'); });
        if (run) {
          run.acc.forEach(function (acc, j) { curve(acc, run.m, evCol(r.ev[j][0]), 2.5); if (run.m > 0) { g.fillStyle = evCol(r.ev[j][0]); g.beginPath(); g.arc(CX(run.m), CY(acc[run.m] / run.m), 4, 0, 7); g.fill(); } });
          if (r.ev.length === 1 && run.m > 0) { g.font = '11px Galmuri11'; g.textAlign = 'right'; g.fillStyle = '#e9e4ff'; g.fillText(run.m + '번 중 ' + run.acc[0][run.m] + '번', AR + 8, AB + 31); }
        }
      }
      function baton(x, y, h, k, rot, al) {   // 색을 못 가려도 알 수 있게 띠의 수가 다르다: 빨강 1 · 파랑 2 · 노랑 0
        g.save(); g.globalAlpha = al == null ? 1 : al; g.translate(x, y); if (rot) g.rotate(rot);
        g.fillStyle = CO[k]; rrect(g, -5.5, -h / 2, 11, h, 4); g.fill(); g.fillStyle = '#ffffff59'; g.fillRect(-3, -h / 2 + 4, 2, h - 8);
        g.fillStyle = '#0f0e2688'; if (k !== 'y') g.fillRect(-5.5, -h / 2 + 8, 11, 2.5); if (k === 'b') g.fillRect(-5.5, -h / 2 + 13, 11, 2.5);
        g.strokeStyle = '#0f0e26'; g.lineWidth = 1.5; rrect(g, -5.5, -h / 2, 11, h, 4); g.stroke(); g.restore();
      }
      function BX(i, n) { return 86 + (i - (n - 1) / 2) * Math.min(19, 136 / n); }
      function tray(j) { return 8 + j * (TW + 8); }
      function draw(now) {
        var i, n = bag.length, k = cnt(), q, u;
        g.fillStyle = '#0f0e26'; g.fillRect(0, 0, W, H); chart();
        // 통 뒤의 바통, 뽑혀 나온 바통, 통 앞면
        for (i = 0; i < n; i++) { u = 0; if (drop && drop.i === i) { u = Math.min(1, ((now || performance.now()) - drop.t) / 170); u = -46 * (1 - u * u); } baton(BX(i, n) + sh, 92 + (i % 2) * 4 + u + (pop || (run && !done && busy) ? Math.sin((now || 0) / 28 + i * 2) * 2 : 0), 66, bag[i], sh / 60); }
        if (pop) pop.got.forEach(function (c2, j) { var s = Math.sin(Math.PI * Math.min(1, pop.p)), px = 86 + (pop.got.length > 1 ? (j ? 16 : -16) : 0), py = 96 - 60 * s; g.fillStyle = '#ffffff' + (s > .5 ? '26' : '12'); g.beginPath(); g.arc(px, py, 30 * s, 0, 7); g.fill(); g.save(); g.translate(px, py); g.scale(1.25, 1.25); baton(0, 0, 50, c2, (j ? .3 : -.25) * s); g.restore(); });
        g.fillStyle = '#39356f'; g.beginPath(); g.moveTo(10 + sh, 108); g.lineTo(162 + sh, 108); g.lineTo(151 + sh * .6, 178); g.lineTo(21 + sh * .6, 178); g.closePath(); g.fill(); g.fillStyle = '#5a55a3'; rrect(g, 6 + sh, 102, 160, 10, 5); g.fill();
        r.cs.forEach(function (c2, j) { var x = 86 + (j - (r.cs.length - 1) / 2) * 46 + sh * .8; baton(x - 9, 145, 26, c2); g.fillStyle = '#fff'; g.font = '16px Galmuri11'; g.textAlign = 'left'; g.fillText(String(k[c2]), x + 2, 151); });
        // 아래 칸
        r.cs.forEach(function (c2, j) { var x = tray(j); g.fillStyle = '#1a1840'; rrect(g, x, TY, TW, TH, 8); g.fill(); g.strokeStyle = CO[c2] + '99'; g.lineWidth = 1.5; g.stroke(); var mid = x + TW / 2; baton(mid - 31, TY + TH / 2, 34, c2, .35); g.fillStyle = '#e9e4ff'; g.font = '11px Galmuri11'; g.textAlign = 'left'; g.fillText(NM[c2], mid - 16, TY + TH / 2 + 4); });
        // 처음 판에서만, 손을 대기 전까지: 바통 하나가 칸에서 통으로 옮겨 가는 모습을 흐리게 보인다
        if (hint) { q = ((now || 0) - hint) % 2000 / 1500; if (q > 0 && q < 1) { var hx = tray(r.cs.length - 1) + TW / 2 - 31, e = q * q * (3 - 2 * q); baton(hx + (110 - hx) * e, TY + 25 + (64 - TY - 25) * e, 50, r.cs[r.cs.length - 1], 0, .5 * Math.min(1, (1 - q) * 4)); } }
        if (hold) baton(hold.x, hold.y - 34, 58, hold.k, .12);
      }
      function sync() { $('#xgo').disabled = busy || bag.length < r.n; }
      function put(k) {
        if (bag.length >= CAP) { SND.sfx('miss'); toast('통이 꽉 찼다'); return draw(); }
        bag.push(k); sort(); drop = { i: bag.lastIndexOf(k), t: performance.now() }; SND.sfx('tap', 1.1); buzz(8); sync();
        (function fall(now) { if ($('#pl') !== cv) return; draw(now); if (drop && now - drop.t < 170) requestAnimationFrame(fall); else { drop = null; draw(); } })(performance.now());
      }
      function at(e) { var q = cv.getBoundingClientRect(); return { x: (e.clientX - q.left) / q.width * W, y: (e.clientY - q.top) / q.height * H }; }
      function inBag(p) { return p.x < 174 && p.y > 34 && p.y < TY - 6; }
      ownTouch(cv);
      cv.onpointerdown = function (e) {
        if (busy || done) return; var p = at(e), k = null, from = '', i; hint = 0; drop = null;
        if (p.y >= TY - 4) { r.cs.forEach(function (c2, j) { if (p.x >= tray(j) - 4 && p.x < tray(j) + TW + 4) k = c2; }); from = 'tray'; }
        else if (inBag(p) && bag.length) { var bi = 0; for (i = 1; i < bag.length; i++) if (Math.abs(BX(i, bag.length) - p.x) < Math.abs(BX(bi, bag.length) - p.x)) bi = i; k = bag[bi]; bag.splice(bi, 1); from = 'bag'; sync(); }
        if (!k) return draw(); hold = { k: k, from: from, x: p.x, y: p.y, sx: p.x, sy: p.y, mv: 0 }; SND.sfx('tick', 1, .8); buzz(5); try { cv.setPointerCapture(e.pointerId); } catch (x) {} draw();
      };
      cv.onpointermove = function (e) { if (!hold) return; var p = at(e); hold.x = p.x; hold.y = p.y; hold.mv = Math.max(hold.mv, Math.hypot(p.x - hold.sx, p.y - hold.sy)); if (!hint) draw(); };
      cv.onpointerup = cv.onpointercancel = function (e) {
        if (!hold) return; var q = hold, tap = q.mv < 9, p = { x: q.x, y: q.y }; hold = null;
        if (e.type === 'pointercancel') { if (q.from === 'bag') { bag.push(q.k); sort(); } sync(); return draw(); }
        if (q.from === 'tray' ? tap || inBag(p) : !tap && inBag(p)) return put(q.k);
        if (q.from === 'bag') { SND.sfx('pop', .8, .8); buzz(8); }
        sync(); draw();
      };
      if (hint) (function wave(now) { if (!hint || $('#pl') !== cv) return; draw(now); requestAnimationFrame(wave); })(performance.now());
      $('#xgo').onclick = function () {
        if (busy || done || bag.length < r.n) return; busy = true; hold = null; hint = 0; drop = null; clearTimeout(tm); $('#why').innerHTML = ''; sync(); SND.sfx('tap');
        var k = cnt(), good = right(k), sim = draws(), st = performance.now(), SK = 420, ONE = 165, T1 = SK + 6 * ONE, T2 = 1400, li = -1, lt = 0;
        run = { acc: sim.acc, m: 0 };
        (function loop(now) {
          if (ep !== EP || $('#pl') !== cv) return;
          var t = Math.max(0, now - st), i, u; sh = 0; pop = null;
          if (t < SK) { sh = Math.sin(t / 21) * 6 * (1 - t / SK * .5); if (now - lt > 90) { lt = now; SND.sfx('tick', .7 + Math.random() * .3); } }
          else if (t < T1) { i = Math.floor((t - SK) / ONE); u = (t - SK) / ONE - i; pop = { got: sim.first[i], p: u }; run.m = i + (u > .45 ? 1 : 0); if (i !== li) { li = i; SND.sfx('pop', hit(r.ev[0][0], sim.first[i]) ? 1.25 : .9, .8); } }
          else { u = Math.min(1, (t - T1) / T2); run.m = Math.round(6 + (N - 6) * u * u); if (now - lt > 70 && u < 1) { lt = now; SND.sfx('tick', .8 + .7 * u, .7); } }
          if (t < T1 + T2) { draw(now); return requestAnimationFrame(loop); }
          busy = false; if (good) { done = true; SND.sfx('ok'); buzz([15, 30, 40]); $('#xgo').parentNode.style.display = 'none'; draw(); return why(r.ok || '점선에 딱 붙었다', r.why || ''); }
          busy = true; draw(); if (miss()) return;
          var bad = r.ev.filter(function (v) { var p = prob(v[0], k); return p[0] * v[2] !== v[1] * p[1]; })[0], pb = prob(bad[0], k);
          why((r.ev.length > 1 ? NM[bad[0]] + '의 ' : '') + '상대도수가 ' + (given ? '작년 기록' : '점선') + '보다 ' + (pb[0] * bad[2] > bad[1] * pb[1] ? '높다' : '낮다'), '', false);
          tm = setTimeout(function () { if (ep !== EP || $('#pl') !== cv) return; run = null; busy = false; sync(); $('#why').innerHTML = ''; draw(); }, 1900);
        })(st);
      };
      if (DEV) window.__bag = function (k) {
        if (k && !busy && !done) { hint = 0; bag = []; OD.forEach(function (q) { for (var i = 0; i < (k[q] || 0); i++) bag.push(q); }); sync(); draw(); }
        var al = []; for (var x = 0; x <= CAP; x++) for (var y = 0; x + y <= CAP; y++) for (var z = 0; x + y + z <= CAP; z++) { var w = { r: x, y: y, b: z }; if (r.cs.every(function (q) { return OD.indexOf(q) >= 0; }) && (r.cs.indexOf('y') >= 0 || !y) && right(w)) al.push(w); }
        return { k: cnt(), all: al, busy: busy, done: done, m: run ? run.m : 0, f: run ? run.acc.map(function (q) { return q[run.m] / Math.max(1, run.m); }) : [], given: given ? given[N] / N : null };
      };
      sync(); draw(); fitCv(cv);
    }
    // ── 이어지는 수: 끊긴 그래프를 끌어 이은 다음, 기사를 달리게 한다 ──
    /* 함수가 자리에 따라 다른 식으로 주어진다. 식이 바뀌는 자리에서 좌극한과 우극한과 함숫값이 모두 같아야 기사가 떨어지지 않고 끝까지 간다.
       k: sw 식이 바뀌는 자리 x = a 를 좌우로 옮긴다 · up 오른쪽 그래프를 위아래로 옮긴다 · pt 빠진 점 하나를 위아래로 옮긴다 · br 두 그래프 사이의 선분, 양 끝의 높이를 옮긴다
       정해진 그래프에서 이을 자리 둘레는 r.cov 로 덮는다(기사가 그 앞에 오면 열린다). 그래서 높이는 식으로 구해야 한다.
       r = { q, say, tip, k, x: [왼쪽 끝, 오른쪽 끝], y: [아래, 위], p: [식의 계수를 낮은 차수부터 …], c: [식이 바뀌는 자리 …], v0: [처음 값 …], lo, hi, st: 한 칸, sol: [답 …], cov: [[왼쪽, 오른쪽] …], why } */
    function joinRound(r) {
      shell(cq(r.q, 'min-height:0;word-break:keep-all') + '<canvas class="plot" id="pl" width="320" height="240" style="touch-action:none"></canvas><div style="padding:4px 12px 12px"><button class="btn y" id="xgo" style="width:100%;min-height:54px;font-size:18px">출발!</button></div><div id="why" class="solk"></div>', sayHow(r));
      $('#play .actq').style.wordBreak = 'keep-all';
      var cv = $('#pl'), g = hiDpi(cv), W = 320, H = 240, PL = 16, PR = 16, PT = 12, PB = r.k === 'sw' ? 40 : 10, v = r.v0.slice(), x0 = r.x[0], x1 = r.x[1], y0 = r.y[0], y1 = r.y[1], dn = null, busy = false, done = false, res = null, kn = null, cov = (r.cov || []).map(function (q) { return { a: q[0], b: q[1], o: 0 }; });
      var CL = '#7fd3f5', CR = '#ff9ec7', CM = '#f2d45c', KN = new Path2D('M6 21h12v-2l-2-2c1-4 1-8-3-11l-1-3-2 2c-3 1-5 4-5 7l3 1 2-2 1 1c-1 2-3 4-5 5z');
      function X(x) { return PL + (x - x0) / (x1 - x0) * (W - PL - PR); }
      function Y(y) { return H - PB - (y - y0) / (y1 - y0) * (H - PT - PB); }
      function P(f, x) { return f.reduceRight(function (s, k) { return s * x + k; }, 0); }
      // 지금 놓인 값으로 본 그래프 조각들(s)과 식이 바뀌는 자리들(j: 왼쪽에서 다가간 값 L, 함숫값 V)
      function model() {
        var f0 = r.p[0], f1 = r.p[r.p.length - 1], c0 = r.c[0], c1 = r.c[1], u, k;
        if (r.k === 'sw') return { s: [{ a: x0, b: v[0], f: f0, c: CL }, { a: v[0], b: x1, f: f1, c: CR }], j: [{ x: v[0], L: P(f0, v[0]), V: P(f1, v[0]) }] };
        if (r.k === 'up') { u = f1.slice(); u[0] += v[0]; return { s: [{ a: x0, b: c0, f: f0, c: CL }, { a: c0, b: x1, f: u, c: CM, my: 1 }], j: [{ x: c0, L: P(f0, c0), V: P(u, c0) }] }; }
        if (r.k === 'pt') return { s: [{ a: x0, b: c0, f: f0, c: CL }, { a: c0, b: x1, f: f0, c: CL }], j: [{ x: c0, L: P(f0, c0), V: v[0] }] };
        k = (v[1] - v[0]) / (c1 - c0); u = [v[0] - k * c0, k];
        return { s: [{ a: x0, b: c0, f: f0, c: CL }, { a: c0, b: c1, f: u, c: CM, my: 1 }, { a: c1, b: x1, f: f1, c: CR }], j: [{ x: c0, L: P(f0, c0), V: v[0] }, { x: c1, L: v[1], V: P(f1, c1) }] };
      }
      function off(j) { return Math.abs(j.L - j.V) > 1e-9; }
      // 손잡이: 화면 위의 자리. sw 는 아래의 표시, 나머지는 옮기는 점
      function knobs() { return r.k === 'sw' ? [] : r.k === 'up' ? [{ x: r.c[0], y: P(r.p[1], r.c[0]) + v[0] }] : r.k === 'pt' ? [{ x: r.c[0], y: v[0] }] : [{ x: r.c[0], y: v[0] }, { x: r.c[1], y: v[1] }]; }
      function path(f, a0, b0, col, lw, dash) { if (b0 <= a0) return; var n = Math.max(1, Math.ceil((b0 - a0) * 12)); g.strokeStyle = col; g.lineWidth = lw; g.lineJoin = 'round'; g.setLineDash(dash || []); g.beginPath(); for (var i = 0; i <= n; i++) { var x = a0 + (b0 - a0) * i / n; if (i) g.lineTo(X(x), Y(P(f, x))); else g.moveTo(X(x), Y(P(f, x))); } g.stroke(); g.setLineDash([]); }
      function ring(x, y, col, full) { g.beginPath(); g.arc(X(x), Y(y), 4.5, 0, 7); g.fillStyle = full ? col : '#0f0e26'; g.fill(); g.strokeStyle = col; g.lineWidth = 2; g.stroke(); }
      function clip() { g.save(); g.beginPath(); g.rect(X(x0) - 6, PT, X(x1) - X(x0) + 12, H - PT - PB); g.clip(); }
      function draw() {
        var M = model(), i, j, q, s;
        // 바탕은 체스판이다. 한 칸이 1 이다
        g.fillStyle = '#0f0e26'; g.fillRect(0, 0, W, H);
        g.fillStyle = '#1b1944'; for (i = x0; i < x1; i++) for (j = y0; j < y1; j++) if ((i + j) % 2 === 0) g.fillRect(X(i), Y(Math.min(y1, j + 1)), X(i + 1) - X(i), Y(j) - Y(Math.min(y1, j + 1)));
        clip();
        if (r.k === 'sw') { path(r.p[0], x0, x1, CL + '55', 2, [4, 5]); path(r.p[1], x0, x1, CR + '55', 2, [4, 5]); }
        M.s.forEach(function (q2) { if (!q2.my) path(q2.f, q2.a, q2.b, q2.c, 3); });
        // 정해진 조각의 끝: 왼쪽 조각은 빈 점, 오른쪽 조각은 찬 점
        q = M.j[0]; if (off(q) || r.k === 'pt') ring(q.x, q.L, CL, false); if (r.k === 'sw') ring(q.x, q.V, CR, true); if (r.k === 'br') ring(M.j[1].x, M.j[1].V, CR, true);
        cov.forEach(function (w) {
          if (w.o >= 1) return; var xa = X(w.a), xb = X(w.b); g.save(); g.globalAlpha = 1 - w.o; g.beginPath(); g.rect(xa, PT, xb - xa, H - PT - PB); g.clip(); g.fillStyle = '#2c2866'; g.fillRect(xa, PT, xb - xa, H);
          g.strokeStyle = '#3b3680'; g.lineWidth = 3; g.beginPath(); for (var h = xa - H; h < xb; h += 12) { g.moveTo(h, H); g.lineTo(h + H, 0); } g.stroke(); g.strokeStyle = '#6c66c4'; g.lineWidth = 2; g.strokeRect(xa + 1, PT + 1, xb - xa - 2, H - PT - PB - 2); g.restore();
        });
        g.restore();
        // 축과 눈금은 덮개 위에 그려 높이를 읽을 수 있게 한다
        g.strokeStyle = '#ffffff14'; g.lineWidth = 1; g.beginPath(); for (j = Math.ceil(y0); j <= y1; j++) { g.moveTo(X(x0), Y(j)); g.lineTo(X(x1), Y(j)); } g.stroke();
        g.strokeStyle = '#a7a3e0'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(X(x0) - 8, Y(0)); g.lineTo(X(x1) + 10, Y(0)); g.moveTo(X(0), Y(y0)); g.lineTo(X(0), PT - 4); g.stroke();
        g.font = '11px Galmuri11'; g.lineWidth = 3; g.strokeStyle = '#0f0e26'; g.fillStyle = '#c9c5f0';
        var tx = function (t, x, y, al) { g.textAlign = al; g.strokeText(t, x, y); g.fillText(t, x, y); };
        for (i = Math.ceil(x0); i <= x1; i++) if (i) tx(i < 0 ? '−' + -i : String(i), X(i), Y(0) + 13, 'center'); for (j = Math.ceil(y0); j <= y1 - .4; j++) if (j) tx(j < 0 ? '−' + -j : String(j), X(0) - 5, Y(j) + 4, 'right'); tx('O', X(0) - 5, Y(0) + 13, 'right');
        // 끝의 깃발
        s = Y(P(M.s[M.s.length - 1].f, x1)); if (!M.s[M.s.length - 1].my || !off(M.j[0])) { g.strokeStyle = '#e9e4ff'; g.lineWidth = 2; g.beginPath(); g.moveTo(X(x1), s); g.lineTo(X(x1), s - 24); g.stroke(); g.fillStyle = done ? '#6fe3a5' : '#ff5a6e'; g.beginPath(); g.moveTo(X(x1), s - 25); g.lineTo(X(x1) - 14, s - 19); g.lineTo(X(x1), s - 13); g.fill(); }
        // 지나온 길, 옮기는 조각
        clip();
        M.s.forEach(function (q2) { if (q2.my) { path(q2.f, q2.a, q2.b, q2.c, 3); } if (kn && kn.x > q2.a) path(q2.f, q2.a, Math.min(q2.b, kn.x), '#ffffff', 1.5); });
        if (r.k === 'up') ring(M.j[0].x, M.j[0].V, CM, true); if (r.k === 'pt') ring(M.j[0].x, M.j[0].V, CM, true); if (r.k === 'br') { ring(M.j[0].x, M.j[0].V, CM, true); ring(M.j[1].x, M.j[1].L, CM, !off(M.j[1])); }
        g.restore();
        if (r.k === 'sw') {   // 식이 바뀌는 자리의 표시
          s = X(v[0]); g.strokeStyle = CM; g.lineWidth = 1.5; g.setLineDash([3, 4]); g.beginPath(); g.moveTo(s, PT); g.lineTo(s, H - PB + 4); g.stroke(); g.setLineDash([]);
          i = Math.max(PL + 32, Math.min(W - PR - 32, s)); g.fillStyle = busy ? '#8a7a3c' : CM; g.beginPath(); g.moveTo(s, H - PB + 1); g.lineTo(s - 6, H - PB + 8); g.lineTo(s + 6, H - PB + 8); g.fill(); rrect(g, i - 32, H - PB + 7, 64, 31, 7); g.fill(); g.fillStyle = '#1e1a33'; cvTok(g, ['a = ', toFr(v[0])], i, H - PB + 22, 'c');
        } else {
          if (!busy && !done) knobs().forEach(function (q3) { var kx = X(q3.x), ky = Y(q3.y); g.strokeStyle = '#fff6d0'; g.lineWidth = 1.5; g.beginPath(); g.arc(kx, ky, 11, 0, 7); g.stroke(); g.fillStyle = '#fff6d0'; g.beginPath(); g.moveTo(kx, ky - 21); g.lineTo(kx - 5, ky - 14); g.lineTo(kx + 5, ky - 14); g.fill(); g.beginPath(); g.moveTo(kx, ky + 21); g.lineTo(kx - 5, ky + 14); g.lineTo(kx + 5, ky + 14); g.fill(); });
          q = r.k === 'br' ? ['a = ', toFr((v[1] - v[0]) / (r.c[1] - r.c[0])), ',  b = ', toFr(v[0] - (v[1] - v[0]) / (r.c[1] - r.c[0]) * r.c[0])] : ['a = ', toFr(v[0])];
          g.fillStyle = '#0f0e26d0'; g.font = '13px Galmuri11'; i = r.k === 'br' ? 112 : 62; j = r.k === 'pt' ? 6 : W - i - 6; rrect(g, j, 5, i, 31, 7); g.fill(); g.strokeStyle = CM; g.lineWidth = 1; g.stroke(); g.fillStyle = CM; cvTok(g, q, j + i / 2, 20, 'c');
        }
        // 끊긴 자리
        if (res) { g.strokeStyle = '#ff5a6e'; g.lineWidth = 3; g.setLineDash([4, 4]); g.beginPath(); g.moveTo(X(res.x), Y(Math.max(y0, Math.min(y1, res.L)))); g.lineTo(X(res.x), Y(Math.max(y0, Math.min(y1, res.V)))); g.stroke(); g.setLineDash([]); g.lineWidth = 2.5; g.beginPath(); g.arc(X(res.x), Y(Math.max(y0, Math.min(y1, res.L))), 10, 0, 7); g.stroke(); }
        if (done) M.j.forEach(function (q4) { g.strokeStyle = '#6fe3a5'; g.lineWidth = 3; g.beginPath(); g.arc(X(q4.x), Y(q4.L), 11, 0, 7); g.stroke(); });
        // 기사: 원래 왼쪽을 보는 그림이라 뒤집어 그린다
        var kx0 = kn ? kn.px : X(x0), ky0 = kn ? kn.py : Y(P(M.s[0].f, x0)); g.save(); g.translate(kx0, ky0 - 3); if (kn && kn.rot) { g.translate(0, -9); g.rotate(kn.rot); g.translate(0, 9); } g.scale(-1.35, 1.35); g.translate(-12, -21); g.fillStyle = '#fff6d8'; g.fill(KN); g.strokeStyle = '#16142e'; g.lineWidth = 1.3; g.lineJoin = 'round'; g.stroke(KN); g.restore();
      }
      function at(e) { var q = cv.getBoundingClientRect(); return { x: (e.clientX - q.left) / q.width * W, y: (e.clientY - q.top) / q.height * H }; }
      function snap(t) { return Math.max(r.lo, Math.min(r.hi, Math.round(t / r.st) * r.st)); }
      function set(i, t) { t = snap(t); if (t !== v[i]) { v[i] = t; SND.sfx('tick', 1, .8); buzz(5); draw(); } }
      function mv(p) { if (r.k === 'sw') set(0, x0 + (p.x - PL) / (W - PL - PR) * (x1 - x0)); else set(dn.i, dn.v + (dn.y - p.y) / (H - PT - PB) * (y1 - y0)); }
      ownTouch(cv);
      cv.onpointerdown = function (e) { if (busy || done) return; var p = at(e), i = r.k === 'br' && Math.abs(p.x - X(r.c[1])) < Math.abs(p.x - X(r.c[0])) ? 1 : 0; dn = { i: i, v: v[i], y: p.y }; try { cv.setPointerCapture(e.pointerId); } catch (x) {} if (r.k === 'sw') mv(p); };
      cv.onpointermove = function (e) { if (dn && !busy && !done) mv(at(e)); };
      cv.onpointerup = cv.onpointercancel = function () { dn = null; };
      function num(t) { var q = toFr(t), s = q[0] < 0 ? '−' : ''; return q[1] === 1 ? s + Math.abs(q[0]) : s + '<span class="fr"><span>' + Math.abs(q[0]) + '</span><span>' + q[1] + '</span></span>'; }
      $('#xgo').onclick = function () {
        if (busy || done) return; busy = true; dn = null; $('#xgo').disabled = true; $('#why').innerHTML = ''; SND.sfx('tap');
        var M = model(), bad = M.j.filter(off)[0] || null, xe = bad ? bad.x : x1, sp = (x1 - x0) / 2400, st = performance.now(), step = Math.ceil(x0), tf = 0, fx = 0, fy = 0;
        (function loop(now) {
          if (ep !== EP || $('#pl') !== cv) return;
          var x = x0 + sp * Math.max(0, now - st), seg, y;
          cov.forEach(function (w) { w.o = Math.max(w.o, Math.min(1, (Math.min(x, xe) - w.a + .5) / .5)); });
          if (x < xe) {
            seg = M.s.filter(function (q) { return x >= q.a && x < q.b; })[0] || M.s[M.s.length - 1]; y = P(seg.f, x);
            if (x >= step) { step++; SND.sfx('tick', .8 + .8 * (y - y0) / (y1 - y0), 1); }
            kn = { x: x, px: X(x), py: Y(y) - 5 * Math.abs(Math.sin(Math.PI * (x - x0))), rot: 0 }; draw(); return requestAnimationFrame(loop);
          }
          if (!bad) {
            var fy1 = Y(P(M.s[M.s.length - 1].f, x1)); if (!done) { done = true; tf = now; SND.sfx('ok'); buzz([15, 30, 40]); }
            var h1 = Math.min(1, (now - tf) / 640); kn = { x: x1, px: X(x1), py: fy1 - 15 * (1 - h1 * .5) * Math.abs(Math.sin(2 * Math.PI * h1)), rot: 0 }; draw(); if (h1 < 1) return requestAnimationFrame(loop);
            $('#xgo').parentNode.style.display = 'none'; return why('끝까지 갔다', r.why || '');
          }
          // 떨어진다: 달리던 빠르기 그대로 살짝 떴다가 돌면서 판 아래로
          if (!tf) { tf = now; fx = X(bad.x); fy = Y(bad.L); SND.sfx('miss'); buzz(30); }
          var d = (now - tf) / 1000; kn = { x: bad.x, px: fx + 46 * d, py: fy - 95 * d + 520 * d * d, rot: 7 * d }; draw(); if (kn.py < H + 34) return requestAnimationFrame(loop);
          kn = { x: bad.x, px: -60, py: -60, rot: 0 }; res = bad; draw(); if (miss()) return;
          why(MX.html('<i>x</i> = ' + num(bad.x)) + ' 에서 떨어졌다 · ' + (r.k === 'pt' ? '점이 더 ' + (bad.V > bad.L ? '높은' : '낮은') + ' 곳에 있다' : '오른쪽 그래프가 더 ' + (bad.V > bad.L ? '높다' : '낮다')), '', false);
          setTimeout(function () { if (ep !== EP || $('#pl') !== cv) return; res = null; kn = null; busy = false; cov.forEach(function (w) { w.o = 0; }); $('#xgo').disabled = false; $('#why').innerHTML = ''; draw(); }, 2000);
        })(st);
      };
      if (DEV) window.__join = function (nv) { if (nv && !busy && !done) { v = nv.slice(); draw(); } return { v: v.slice(), sol: r.sol, busy: busy, done: done, res: res, k: r.k, lo: r.lo, hi: r.hi, st: r.st, ok: !model().j.some(off), P: { PL: PL, PR: PR, PT: PT, PB: PB } }; };
      draw(); fitCv(cv);
    }
    /*ACT3 끝*/
    /* 끄는 자리의 손짓은 게임이 가져간다. touch-action:none 만 두면 화면은 안 밀려도, 손가락을 튕기듯 떼었을 때 Chrome 이 '밀던 화면'으로 여겨
       0.3초쯤 그 뒤의 누름을 삼킨다(바로 아래 단추가 한 번 안 먹는다). touchmove 를 막으면 그 손짓이 아예 생기지 않는다. 포인터 사건은 그대로 온다. */
    function ownTouch(el) { el.addEventListener('touchmove', function (e) { if (e.cancelable) e.preventDefault(); }, { passive: false }); }
    /*ACT4*/
    // ── 넷(서윤 fader · 이서 sift · 도윤 slope · 준혁 route)이 함께 쓰는 것: 캔버스 판의 틀과 좌표평면 ──
    function cvRound(r, h, label) {
      shell(cq(r.q, 'min-height:0;word-break:keep-all') + '<canvas class="plot" id="pl" width="320" height="' + h + '" style="touch-action:none"></canvas><div style="padding:4px 12px 12px"><button class="btn y" id="xgo" style="width:100%;min-height:54px;font-size:18px">' + label + '</button></div><div id="why" class="solk"></div>', sayHow(r));
      $('#play .actq').style.wordBreak = 'keep-all';
      var cv = $('#pl'); ownTouch(cv); return cv;
    }
    function cvAt(cv, W, H, e) { var q = cv.getBoundingClientRect(); return { x: (e.clientX - q.left) / q.width * W, y: (e.clientY - q.top) / q.height * H }; }
    function grab(cv, e) { try { cv.setPointerCapture(e.pointerId); } catch (x) {} }
    function pv(f, x) { return f.reduceRight(function (s, k) { return s * x + k; }, 0); }
    function mn(n) { return n < 0 ? '−' + -n : String(n); }
    function cl(v, a, b) { return Math.max(a, Math.min(b, v)); }
    function tx(g, t, x, y, al, col, f) { g.font = f || '11px Galmuri11'; g.textAlign = al || 'center'; g.lineWidth = 3; g.lineJoin = 'round'; g.strokeStyle = '#0f0e26'; g.strokeText(t, x, y); g.fillStyle = col || '#c9c5f0'; g.fillText(t, x, y); }
    function pill(g, toks, x, y, w, col, h) { h = h || 24; g.fillStyle = '#0f0e26e0'; rrect(g, x - w / 2, y - h / 2, w, h, 7); g.fill(); g.strokeStyle = col; g.lineWidth = 1.5; g.stroke(); g.fillStyle = col; cvTok(g, toks, x, y, 'c'); }
    function numH(t) { var q = toFr(t), s = q[0] < 0 ? '−' : ''; return q[1] === 1 ? s + Math.abs(q[0]) : s + '<span class="fr"><span>' + Math.abs(q[0]) + '</span><span>' + q[1] + '</span></span>'; }
    // 판을 마친다: 단추를 치우고 풀이와 「다음」을 보인다
    function won4(head, r) { SND.sfx('ok'); buzz([15, 30, 40]); $('#xgo').parentNode.style.display = 'none'; why(head, r.why || ''); }
    /* 좌표평면. b = { x: [왼쪽, 오른쪽], y: [아래, 위], L, R, T, B: 화면 위의 네 변 } */
    function plane(g, b) {
      var X = function (x) { return b.L + (x - b.x[0]) / (b.x[1] - b.x[0]) * (b.R - b.L); }, Y = function (y) { return b.B - (y - b.y[0]) / (b.y[1] - b.y[0]) * (b.B - b.T); };
      return {
        X: X, Y: Y, sx: (b.R - b.L) / (b.x[1] - b.x[0]), sy: (b.B - b.T) / (b.y[1] - b.y[0]),
        clip: function (m) { m = m || 0; g.save(); g.beginPath(); g.rect(b.L - m, b.T - m, b.R - b.L + 2 * m, b.B - b.T + 2 * m); g.clip(); },
        path: function (fn, a, c, col, lw, dash) {
          if (c <= a) return; var n = Math.max(2, Math.ceil((c - a) / (b.x[1] - b.x[0]) * 90)); g.strokeStyle = col; g.lineWidth = lw; g.lineJoin = 'round'; g.setLineDash(dash || []); g.beginPath();
          for (var i = 0; i <= n; i++) { var x = a + (c - a) * i / n, py = cl(Y(fn(x)), -400, 700); if (i) g.lineTo(X(x), py); else g.moveTo(X(x), py); }
          g.stroke(); g.setLineDash([]);
        },
        ring: function (x, y, col, full, q) { g.beginPath(); g.arc(X(x), Y(y), q || 4.5, 0, 7); g.fillStyle = full ? col : '#0f0e26'; g.fill(); g.strokeStyle = col; g.lineWidth = 2; g.stroke(); },
        // o: sx · sy 숫자를 적는 간격(0 이면 안 적는다), xn · yn 축 이름, noy 세로축 없이
        axes: function (o) {
          o = o || {}; var i, ax = X(0), ay = cl(Y(0), b.T, b.B), hasY = !o.noy && b.x[0] <= 0 && b.x[1] >= 0;
          g.strokeStyle = '#ffffff12'; g.lineWidth = 1; g.beginPath();
          for (i = Math.ceil(b.x[0]); i <= b.x[1]; i++) { g.moveTo(X(i), b.T); g.lineTo(X(i), b.B); }
          for (i = Math.ceil(b.y[0]); i <= b.y[1]; i++) { g.moveTo(b.L, Y(i)); g.lineTo(b.R, Y(i)); } g.stroke();
          g.strokeStyle = g.fillStyle = '#a7a3e0'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(b.L - 3, ay); g.lineTo(b.R + 4, ay); if (hasY) { g.moveTo(ax, b.B + 2); g.lineTo(ax, b.T - 3); } g.stroke();
          g.beginPath(); g.moveTo(b.R + 9, ay); g.lineTo(b.R + 2, ay - 4); g.lineTo(b.R + 2, ay + 4); g.fill(); if (hasY) { g.beginPath(); g.moveTo(ax, b.T - 9); g.lineTo(ax - 4, b.T - 2); g.lineTo(ax + 4, b.T - 2); g.fill(); }
          if (o.sx) for (i = Math.ceil(b.x[0]); i <= b.x[1]; i++) if (i && i % o.sx === 0) tx(g, mn(i), X(i), ay + 14, 'center');
          if (o.sy && hasY) for (i = Math.ceil(b.y[0]); i <= b.y[1] - .4; i++) if (i && i % o.sy === 0 && !(o.no && o.no.indexOf(i) >= 0)) tx(g, mn(i), ax - 6, Y(i) + 4, 'right');
          if (hasY && Y(0) <= b.B) tx(g, 'O', ax - 6, ay + 14, 'right');
          if (o.xn) tx(g, o.xn, b.R + 6, ay - 8, 'center'); if (o.yn && hasY) tx(g, o.yn, ax + 7, b.T + 2, 'left');
        }
      };
    }
    // ── 좌우 소리 맞추기: 왼쪽 손잡이는 좌극한, 오른쪽 손잡이는 우극한 ──
    /* 손잡이의 높이와 그래프의 높이가 같은 눈금이다. 「재생」을 누르면 두 점이 x = c 의 양쪽에서 그래프를 따라 다가온다.
       식만 주는 판은 그래프를 잡음으로 덮어 두고, 맞았을 때만 걷는다(틀리면 어느 쪽이 튀는지만 보인다). 왼손과 오른손으로 함께 끌 수 있다.
       r = { q, say, tip, c: 다가가는 값, y: [아래, 위], fl · fr: 왼쪽 · 오른쪽의 식 { p: 계수 } 또는 { inv: k } 는 k/(x − c), fc: x = c 에서의 함숫값(있으면), show: 그래프를 처음부터 보인다, sol: [좌극한, 우극한] '+' 는 ∞ '-' 는 −∞, v0, why } */
    function faderRound(r) {
      var cv = cvRound(r, 256, '재생'), g = hiDpi(cv), W = 320, H = 256, c = r.c, lo = r.y[0], hi = r.y[1], IN = hi + 1, MI = lo - 1, XC = 160;
      var G = plane(g, { x: [c - 3, c + 3], y: r.y, L: 64, R: 256, T: 42, B: 202 }), CO = ['#7fd3f5', '#ff9ec7'], NM = ['왼쪽', '오른쪽'], RX = [26, 294];
      var sol = r.sol.map(function (s) { return s === '+' ? IN : s === '-' ? MI : s; }), v = [r.v0, r.v0], dn = {}, busy = false, done = false, bad = null, t = -1, sh = 0, dust = [], sd = 7, i0;
      for (i0 = 0; i0 < 520; i0++) { var q0 = []; for (var j0 = 0; j0 < 3; j0++) { sd = sd * 48271 % 2147483647; q0.push(sd / 2147483647); } dust.push(q0); }
      function LY(k) { return k > hi ? 18 : k < lo ? 226 : G.Y(k); }
      function fn(i) { var q = i ? r.fr : r.fl; return q.inv ? function (x) { return q.inv / (x - c); } : function (x) { return pv(q.p, x); }; }
      function lab(k) { return k > hi ? '∞' : k < lo ? '−∞' : mn(k); }
      function rest() { return t < 0 ? 1 : Math.pow(1 - t, 2.2); }   // 남은 거리. 다가갈수록 느려진다
      function draw() {
        var i, k, same = sol[0] === sol[1], fin = sol[0] <= hi && sol[0] >= lo, seen = r.show || done || (busy && !bad), d = r.show || done ? 3 : 3 * (1 - rest());
        g.fillStyle = '#0f0e26'; g.fillRect(0, 0, W, H); g.fillStyle = '#15133a'; g.fillRect(64, 34, 192, 176);
        g.strokeStyle = '#ffffff16'; g.lineWidth = 1; g.beginPath(); for (k = lo; k <= hi; k++) { g.moveTo(46, G.Y(k)); g.lineTo(274, G.Y(k)); } g.stroke();
        // 그래프
        g.save(); g.beginPath(); g.rect(64, 34, 192, 176); g.clip();
        g.strokeStyle = '#a7a3e0'; g.lineWidth = 1.5; g.beginPath(); if (lo <= 0 && hi >= 0) { g.moveTo(64, G.Y(0)); g.lineTo(256, G.Y(0)); } if (c > -3 && c < 3) { g.moveTo(G.X(0), 34); g.lineTo(G.X(0), 210); } g.stroke();
        if (seen) { G.path(fn(0), c - 3, Math.min(c - .001, c - 3 + d), CO[0], 3); G.path(fn(1), Math.max(c + .001, c + 3 - d), c + 3, CO[1], 3); }
        if (!r.show && !done) {   // 잡음: 두 점이 지나간 데까지만 걷힌다
          var a = 64 + (seen ? (1 - rest()) * 96 : 0), w = 256 - (seen ? (1 - rest()) * 96 : 0) - a, s = bad ? (sh % 3) * 7 : 0;
          g.save(); g.beginPath(); g.rect(a, 34, w, 176); g.clip(); g.fillStyle = '#211f4a'; g.fillRect(a, 34, w, 176); g.fillStyle = '#c9c5f0';
          dust.forEach(function (q) { g.globalAlpha = .08 + .3 * q[2]; g.fillRect(64 + (q[0] * 192 + s * 11) % 192, 34 + (q[1] * 176 + s * 5) % 176, 4, 2); }); g.globalAlpha = 1; g.restore();
        }
        g.restore();
        g.strokeStyle = '#f2d45c'; g.lineWidth = 1.5; g.setLineDash([3, 4]); g.beginPath(); g.moveTo(XC, 34); g.lineTo(XC, 210); g.stroke(); g.setLineDash([]);
        for (k = Math.ceil(c - 2); k <= c + 2; k++) if (lo <= 0 && hi >= 0 && k !== c) tx(g, k ? mn(k) : 'O', G.X(k) + (k ? 0 : -8), G.Y(0) + 13, 'center', '#8f8bc8');
        tx(g, 'x = ' + mn(c), XC, 222, 'center', '#f2d45c');
        if (lo <= 0 && hi >= 0) tx(g, 'x', 250, G.Y(0) + 13, 'center', '#c9c5f0'); if (c > -3 && c < 3) tx(g, 'y', G.X(0) + (c ? 8 : -8), 44, 'center', '#c9c5f0'); if (r.show) tx(g, 'y = f(x)', G.X(r.n1[0]), G.Y(r.n1[1]), 'center', '#e9e4ff', '12px Galmuri11');
        // 손잡이가 가리키는 높이
        [0, 1].forEach(function (i) {
          var y = LY(v[i]), no = bad && bad.indexOf(i) >= 0, ok = done; g.strokeStyle = no ? '#ff5a6e' : ok ? '#6fe3a5' : CO[i]; g.lineWidth = 2; g.setLineDash(ok ? [2, 5] : [5, 4]); g.beginPath(); g.moveTo(RX[i], y); g.lineTo(XC, y); g.stroke(); g.setLineDash([]);
        });
        if (r.show || done) { [0, 1].forEach(function (i) { if (sol[i] <= hi && sol[i] >= lo && !(r.fc === sol[i])) G.ring(c, sol[i], CO[i], false); }); if (r.fc != null) G.ring(c, r.fc, '#ffffff', true); }
        // 레일과 손잡이
        [0, 1].forEach(function (i) {
          var x = RX[i], y = LY(v[i]), no = bad && bad.indexOf(i) >= 0, k, m = i ? 1 : -1; g.strokeStyle = '#3b3770'; g.lineWidth = 5; g.lineCap = 'round'; g.beginPath(); g.moveTo(x, 18); g.lineTo(x, 226); g.stroke();
          g.strokeStyle = no ? '#ff5a6e' : CO[i]; g.beginPath(); g.moveTo(x, 226); g.lineTo(x, y); g.stroke(); g.lineCap = 'butt';
          g.strokeStyle = '#8480bd'; g.lineWidth = 1.5; g.beginPath(); for (k = lo; k <= hi; k++) { g.moveTo(x - m * 6, G.Y(k)); g.lineTo(x - m * 11, G.Y(k)); } g.stroke();
          for (k = lo; k <= hi; k++) if (k !== v[i]) tx(g, mn(k), x - m * 15, G.Y(k) + 4, i ? 'right' : 'left', '#8f8bc8');
          if (v[i] <= hi) tx(g, '∞', x - m * 15, 22, i ? 'right' : 'left', '#8f8bc8'); if (v[i] >= lo) tx(g, '−∞', x - m * 14, 230, i ? 'right' : 'left', '#8f8bc8');
          g.fillStyle = no ? '#ff5a6e' : done ? '#6fe3a5' : CO[i]; rrect(g, x - 20, y - 11, 40, 22, 6); g.fill(); g.strokeStyle = '#0f0e26'; g.lineWidth = 2; g.stroke(); g.fillStyle = '#16142e'; g.font = '15px Galmuri11'; g.textAlign = 'center'; g.fillText(lab(v[i]), x, y + 5);
          tx(g, NM[i], x, 252, 'center', CO[i]);
        });
        // 다가오는 두 점
        if (t >= 0 && (r.show || !bad)) [0, 1].forEach(function (i) { var x = c + (i ? 3 : -3) * rest(), y = G.Y(fn(i)(x)); if (Math.abs(x - c) < 1e-6) return; if (y < 34 || y > 210) return; g.fillStyle = '#fff'; g.beginPath(); g.arc(G.X(x), y, 5.5, 0, 7); g.fill(); g.strokeStyle = CO[i]; g.lineWidth = 2; g.stroke(); });
        if (done) { if (same && fin) { g.strokeStyle = '#6fe3a5'; g.lineWidth = 2; g.beginPath(); g.arc(XC, LY(sol[0]), 12, 0, 7); g.stroke(); } pill(g, [same && fin ? '극한값 ' + mn(sol[0]) : fin ? '극한값이 존재하지 않는다' : '발산'], 160, 242, same && fin ? 92 : fin ? 172 : 60, same && fin ? '#6fe3a5' : '#f2d45c', 22); }
      }
      function set(i, p) {
        var k = p.y < (18 + G.Y(hi)) / 2 ? IN : p.y > (226 + G.Y(lo)) / 2 ? MI : cl(Math.round(hi - (p.y - G.Y(hi)) / G.sy), lo, hi); if (k === v[i]) return;
        v[i] = k; SND.sfx('key', .6 + .9 * (k - MI) / (IN - MI), .55); buzz(5); draw();
      }
      cv.onpointerdown = function (e) { if (busy || done) return; var p = cvAt(cv, W, H, e), i = p.x < XC ? 0 : 1; dn[e.pointerId] = i; grab(cv, e); set(i, p); };
      cv.onpointermove = function (e) { var i = dn[e.pointerId]; if (i == null || busy || done) return; set(i, cvAt(cv, W, H, e)); };
      cv.onpointerup = cv.onpointercancel = function (e) { delete dn[e.pointerId]; };
      $('#xgo').onclick = function () {
        if (busy || done) return; var bd = [0, 1].filter(function (i) { return v[i] !== sol[i]; }), st = performance.now(), step = 0, D = 1800; busy = true; dn = {}; bad = bd.length ? bd : null; $('#xgo').disabled = true; $('#why').innerHTML = ''; SND.sfx('tap');
        if (r.show) bad = null;
        (function loop(now) {
          if (ep !== EP || $('#pl') !== cv) return;
          t = cl((now - st) / D, 0, 1);
          if (t * 10 >= step && t < 1) { var i = step % 2, y = fn(i)(c + (i ? 3 : -3) * rest()); if (r.show || !bad) SND.sfx('key', .6 + .9 * cl((y - lo) / (hi - lo), 0, 1), .6); else if (step % 3 === 0) SND.sfx('miss', .8 + .1 * step, .35); step++; sh = step; }
          draw(); if (t < 1) return requestAnimationFrame(loop);
          if (!bd.length) { done = true; draw(); return won4(sol[0] !== sol[1] ? '좌우가 따로 들린다' : '한 목소리로 들린다', r); }
          bad = bd; draw(); if (miss()) return;
          why(r.fc != null && bd.length === 2 && v[0] === r.fc && v[1] === r.fc ? '찍힌 점의 높이가 아니라 다가가는 높이에 맞춘다' : bd.length === 2 ? '양쪽 소리가 다 튄다' : NM[bd[0]] + ' 소리가 튄다', '', false);
          setTimeout(function () { if (ep !== EP || $('#pl') !== cv) return; bad = null; t = -1; busy = false; $('#xgo').disabled = false; $('#why').innerHTML = ''; draw(); }, 2000);
        })(st);
      };
      if (DEV) window.__fader = function (nv) { if (nv && !busy && !done) { v = nv.map(function (s) { return s === '+' ? IN : s === '-' ? MI : s; }); draw(); } return { v: v.slice(), sol: sol.slice(), raw: r.sol, busy: busy, done: done, bad: bad, lo: lo, hi: hi, Y: [MI, IN].concat([lo, hi]).map(LY), RX: RX }; };
      draw(); fitCv(cv);
    }
    // ── 추리고 도장 찍기: 조건에 안 맞는 것을 밀어 치우면 전체가 줄어든다 ──
    /* 밀면 치우고, 누르면 도장, 빈자리를 누르면 돌아온다. 아래 분수의 분모는 남은 것의 수, 분자는 도장 찍은 것의 수다.
       맞았는지는 분수의 값이 아니라 무엇을 남기고 무엇에 찍었는지로 본다(값만 우연히 같은 것은 맞지 않다).
       r = { q, say, tip, kd: card · num · coin · tab, un: 세는 말, it: [낱개 …], K: 조건에 맞는 것의 번호, E: 그중 사건에 맞는 것의 번호, why }
       낱개: card { g: 학년, s: 갈래, o: 연체 } · num { n } · coin { a, b: 1 앞면 } · tab { n: 권수 } */
    function siftRound(r) {
      var cv = cvRound(r, 256, '이 확률이다'), g = hiDpi(cv), W = 320, H = 256, kd = r.kd, N = r.it.length, busy = false, done = false, dn = null, run = 0, gone = 0, m = 0, GC = { 1: '#7fd3f5', 2: '#f2d45c', 3: '#ff9ec7' };
      var Z = r.it.map(function () { return { out: 0, st: 0, x: 0, y: 0, f: null, p: 0 }; }), cols = kd === 'card' || kd === 'num' ? 4 : 2, rows = Math.ceil(N / cols), LX = kd === 'tab' ? 58 : 0, TY = kd === 'tab' ? 30 : 6, gp = 6;
      var CW = (W - LX - gp * (cols + 1)) / cols, CH4 = (186 - TY - gp * (rows - 1)) / rows;
      function box(i) { return { x: LX + gp + (i % cols) * (CW + gp), y: TY + Math.floor(i / cols) * (CH4 + gp), w: CW, h: CH4 }; }
      function wt(i) { return kd === 'tab' ? r.it[i].n : 1; }
      function sum(f) { return Z.reduce(function (s, z, i) { return s + (f(z) ? wt(i) : 0); }, 0); }
      function kept() { return sum(function (z) { return !z.out; }); }
      function hit() { return sum(function (z) { return !z.out && z.st; }); }
      // 낱개 하나. s 는 작게 그릴 때(분수로 모을 때)
      function item(i, x, y, w, h, s) {
        var q = r.it[i], mx = x + w / 2, my = y + h / 2; g.fillStyle = '#f4ecd8'; rrect(g, x, y, w, h, s ? 4 : 6); g.fill(); g.textAlign = 'center';
        if (kd === 'card') {
          g.save(); rrect(g, x, y, w, h, s ? 4 : 6); g.clip(); g.fillStyle = GC[q.g]; g.fillRect(x, y, w, s ? h * .5 : 20); g.restore(); g.fillStyle = '#1e1a33';
          if (s) { g.font = '11px Galmuri11'; g.fillText(q.g + '학년', mx, y + h * .5 - 3); if (q.o) { g.fillStyle = '#d8324a'; g.fillText('연체', mx, y + h - 4); } return; }
          g.font = '13px Galmuri11'; g.fillText(q.g + '학년', mx, y + 15); g.fillText(q.s, q.o ? x + 20 : mx, y + 40);
          if (q.o) { g.fillStyle = '#d8324a'; rrect(g, x + w - 36, y + 27, 32, 19, 4); g.fill(); g.fillStyle = '#fff'; g.font = '12px Galmuri11'; g.fillText('연체', x + w - 20, y + 41); }
        } else if (kd === 'num') { g.fillStyle = '#1e1a33'; g.font = (s ? 16 : 24) + 'px Galmuri11'; g.fillText(String(q.n), mx - (Z[i].st && m <= 0 ? 15 : 0), my + (s ? 6 : 9)); }
        else if (kd === 'tab') { g.fillStyle = '#1e1a33'; g.font = (s ? 16 : 24) + 'px Galmuri11'; g.fillText(String(q.n), mx, my + (s ? 6 : 9)); }
        else {
          [[q.a, .3, s ? 8 : 19, '100원'], [q.b, .7, s ? 10 : 24, '500원']].forEach(function (k) { var cx = x + w * k[1], cy = s ? my : y + h * .43; g.fillStyle = k[0] ? '#e7c45c' : '#b9bdd4'; g.beginPath(); g.arc(cx, cy, k[2], 0, 7); g.fill(); g.strokeStyle = '#6b5a2a'; g.lineWidth = s ? 1 : 2; g.stroke(); g.fillStyle = '#1e1a33'; g.font = (s ? 11 : 15) + 'px Galmuri11'; g.fillText(k[0] ? '앞' : '뒤', cx, cy + (s ? 4 : 5)); if (!s) { g.font = '11px Galmuri11'; g.fillStyle = '#6b6350'; g.fillText(k[3], cx, y + h - 7); } });
        }
      }
      function stamp(x, y, q, a) { g.save(); g.translate(x, y); g.rotate(-.22); g.globalAlpha = a; g.strokeStyle = g.fillStyle = '#d8324a'; g.lineWidth = q > 14 ? 2.5 : 1.5; g.beginPath(); g.arc(0, 0, q, 0, 7); g.stroke(); if (q > 14) { g.lineWidth = 1; g.beginPath(); g.arc(0, 0, q - 4, 0, 7); g.stroke(); } g.font = (q > 14 ? 12 : 8) + 'px Galmuri11'; g.textAlign = 'center'; if (q > 14) g.fillText('반납', 0, 4); g.restore(); }
      function undo(x, y) { g.strokeStyle = g.fillStyle = '#9a95d6'; g.lineWidth = 2; g.beginPath(); g.arc(x, y + 1, 7, -2.2, 2.2); g.stroke(); g.beginPath(); g.moveTo(x - 10, y - 4); g.lineTo(x - 2, y - 10); g.lineTo(x - 1, y - 1); g.fill(); }
      function frW(a, b) { g.font = '22px Galmuri11'; return Math.max(g.measureText(String(a)).width, g.measureText(String(b)).width) + 8; }
      function bigFr(a, b, x, y, col) { g.fillStyle = col; g.font = '22px Galmuri11'; g.textAlign = 'center'; g.fillText(String(a), x, y - 6); g.fillText(String(b), x, y + 23); var w = Math.max(g.measureText(String(a)).width, g.measureText(String(b)).width) + 8; g.fillRect(x - w / 2, y, w, 2.5); return w; }
      function gcd(a, b) { return b ? gcd(b, a % b) : a; }
      function draw(now) {
        var i, a = kept(), b = hit(); now = now || performance.now(); g.fillStyle = '#0f0e26'; g.fillRect(0, 0, W, H);
        if (m > 0) return gather();
        g.fillStyle = '#17153c'; g.fillRect(0, 0, W, 194);
        if (kd === 'tab') { r.col.forEach(function (t, k) { tx(g, t, LX + gp + k * (CW + gp) + CW / 2, 20, 'center', '#f2d45c', '13px Galmuri11'); }); r.row.forEach(function (t, k) { tx(g, t, 31, TY + k * (CH4 + gp) + CH4 / 2 + 5, 'center', '#f2d45c', '13px Galmuri11'); }); }
        for (i = 0; i < N; i++) if (Z[i].out) { var q = box(i); g.save(); g.globalAlpha = .17; item(i, q.x, q.y, q.w, q.h); g.restore(); g.strokeStyle = '#4a4686'; g.lineWidth = 1.5; g.setLineDash([4, 4]); rrect(g, q.x + 1, q.y + 1, q.w - 2, q.h - 2, 6); g.stroke(); g.setLineDash([]); undo(q.x + q.w / 2, q.y + q.h / 2); }
        for (i = 0; i < N; i++) if (!Z[i].out && !(dn && dn.i === i)) one(i, now);
        if (dn && !Z[dn.i].out) one(dn.i, now);
        for (i = 0; i < N; i++) if (Z[i].f) { var f = Z[i].f, u = (now - f.t) / 300, q2 = box(i); if (u >= 1) { Z[i].f = null; continue; } g.save(); g.globalAlpha = 1 - u; g.translate(q2.x + q2.w / 2 + f.x + f.vx * u, q2.y + q2.h / 2 + f.y + f.vy * u); g.rotate(f.r * u); item(i, -q2.w / 2, -q2.h / 2, q2.w, q2.h); g.restore(); }
        // 지금의 분수
        tx(g, '도장 찍은 ' + r.un, 176, 216, 'right', '#ff9db0', '13px Galmuri11'); tx(g, '남은 ' + r.un, 176, 243, 'right', '#f2d45c', '13px Galmuri11');
        g.fillStyle = '#ff9db0'; g.font = '20px Galmuri11'; g.textAlign = 'center'; g.fillText(String(b), 206, 217); g.fillStyle = '#e9e4ff'; g.fillRect(188, 222.5, 36, 2.5); g.fillStyle = '#f2d45c'; g.fillText(String(a), 206, 246);
      }
      function one(i, now) {
        var q = box(i), z = Z[i], k = z.p ? Math.max(0, 1 - (now - z.p) / 180) : 0; g.save(); g.translate(q.x + q.w / 2 + z.x, q.y + q.h / 2 + z.y); g.rotate(z.x / 400); var s = 1 + .08 * k + (dn && dn.i === i && dn.mv ? .04 : 0); g.scale(s, s); if (dn && dn.i === i && dn.mv) { g.shadowColor = '#000'; g.shadowBlur = 10; } item(i, -q.w / 2, -q.h / 2, q.w, q.h); g.shadowBlur = 0;
        if (z.st) { var so = { card: [-q.w * .2, 10, 21], tab: [q.w * .33, 0, 21], num: [17, 0, 17], coin: [0, 0, 21] }[kd]; stamp(so[0], so[1], Math.min(so[2], q.h * .4), .85); } g.restore();
      }
      // 맞았을 때: 남은 것들이 분모로, 도장 찍은 것들이 분자로 모인다
      function gather() {
        var K = [], E = [], u = 1 - Math.pow(1 - m, 3), x0 = 118; Z.forEach(function (z, i) { if (!z.out) { K.push(i); if (z.st) E.push(i); } }); var n = K.length, w = Math.min(kd === 'tab' ? 52 : 44, (206 - 5 * (n - 1)) / n), h = Math.max(28, w * .74), gw = kd === 'tab' ? 22 : 5, bw = n * w + (n - 1) * gw + 14, a = E.reduce(function (s, i) { return s + wt(i); }, 0), b = K.reduce(function (s, i) { return s + wt(i); }, 0), d = gcd(a, b), w1 = frW(a, b), w2 = d > 1 ? frW(a / d, b / d) : 0, all = bw + 28 + w1 + (d > 1 ? 28 + w2 : 0); x0 = (W - all) / 2 + bw / 2;
        g.fillStyle = '#17153c'; g.fillRect(0, 0, W, H);
        var put = function (L, y, tag) { var tw = L.length * w + (L.length - 1) * gw; L.forEach(function (i, k) { var q = box(i), tx1 = x0 - tw / 2 + k * (w + gw), x = q.x + (tx1 - q.x) * u, yy = q.y + (y - q.y) * u, ww = q.w + (w - q.w) * u, hh = q.h + (h - q.h) * u; item(i, x, yy, ww, hh, u > .5); if (tag && u > .5) stamp(x + ww - 5, yy + 5, 7, .95); if (kd === 'tab' && k && u > .95) tx(g, '+', tx1 - gw / 2, y + h / 2 + 6, 'center', '#e9e4ff', '16px Galmuri11'); }); };
        put(K, 128 + 12, false); put(E, 128 - 12 - h, true); g.fillStyle = '#e9e4ff'; g.fillRect(x0 - bw / 2 * u, 126.5, bw * u, 3);
        if (m >= 1) { var x = x0 + bw / 2; tx(g, '=', x + 14, 134, 'center', '#e9e4ff', '18px Galmuri11'); x += 28 + w1; bigFr(a, b, x - w1 / 2, 127, d > 1 ? '#c9c5f0' : '#6fe3a5'); if (d > 1) { tx(g, '=', x + 14, 134, 'center', '#e9e4ff', '18px Galmuri11'); x += 28 + w2; bigFr(a / d, b / d, x - w2 / 2, 127, '#6fe3a5'); } }
      }
      function tick() { if (run) return; run = 1; (function lp(now) { if ($('#pl') !== cv) return; draw(now); if (Z.some(function (z) { return z.f || (z.p && now - z.p < 200); })) requestAnimationFrame(lp); else { run = 0; draw(now); } })(performance.now()); }
      function find(p) { for (var i = 0; i < N; i++) { var q = box(i); if (p.x >= q.x - 3 && p.x <= q.x + q.w + 3 && p.y >= q.y - 3 && p.y <= q.y + q.h + 3) return i; } return -1; }
      cv.onpointerdown = function (e) { if (busy || done || dn) return; var p = cvAt(cv, W, H, e), i = find(p); if (i < 0) return; dn = { i: i, x: p.x, y: p.y, mv: false, id: e.pointerId }; grab(cv, e); };
      cv.onpointermove = function (e) { if (!dn || dn.id !== e.pointerId || busy || done) return; var p = cvAt(cv, W, H, e), z = Z[dn.i]; if (z.out) return; var dx = p.x - dn.x, dy = p.y - dn.y; if (!dn.mv && Math.hypot(dx, dy) > 9) { dn.mv = true; SND.sfx('tick', .9, .6); } if (dn.mv) { z.x = dx; z.y = dy; draw(); } };
      cv.onpointerup = cv.onpointercancel = function (e) {
        if (!dn || dn.id !== e.pointerId) return; var i = dn.i, z = Z[i], d = Math.hypot(z.x, z.y), mv = dn.mv; dn = null; if (busy || done) return;
        if (e.type === 'pointercancel') { z.x = z.y = 0; return draw(); }
        if (z.out) { z.out = 0; z.st = 0; z.p = performance.now(); gone = Math.max(0, gone - 1); SND.sfx('tick', .7, .8); buzz(5); return tick(); }
        if (mv && d > 24) { z.f = { t: performance.now(), x: z.x, y: z.y, vx: z.x / d * 200, vy: z.y / d * 200, r: (z.x > 0 ? 1 : -1) * 1.6 }; z.out = 1; z.st = 0; z.x = z.y = 0; gone++; SND.sfx('pop', Math.min(1.9, .8 + .09 * gone), .8); buzz(8); return tick(); }
        z.x = z.y = 0; if (mv) return draw();
        z.st = z.st ? 0 : 1; z.p = performance.now(); SND.sfx(z.st ? 'hit' : 'tick', z.st ? .8 : .7, z.st ? .6 : .7); buzz(z.st ? 18 : 5); tick();
      };
      function eq(f, L) { return Z.every(function (z, i) { return !!f(z) === (L.indexOf(i) >= 0); }); }
      $('#xgo').onclick = function () {
        if (busy || done || dn) return; $('#why').innerHTML = '';
        var kOk = eq(function (z) { return !z.out; }, r.K), eOk = eq(function (z) { return !z.out && z.st; }, r.E); busy = true; $('#xgo').disabled = true;
        if (!kOk || !eOk) {
          if (miss()) return; var more = Z.some(function (z, i) { return !z.out && r.K.indexOf(i) < 0; });
          why(!kOk ? (more ? '조건에 안 맞는 ' + r.ua + ' 아직 남아 있다' : '치운 것 중에 조건에 맞는 ' + r.ua + ' 있다') : '도장이 빠졌거나 잘못 찍힌 ' + r.ua + ' 있다', '', false);
          setTimeout(function () { if (ep !== EP || $('#pl') !== cv) return; busy = false; $('#xgo').disabled = false; $('#why').innerHTML = ''; }, 2000); return;
        }
        SND.sfx('combo', 1, .8); var st = performance.now();
        (function loop(now) { if (ep !== EP || $('#pl') !== cv) return; m = cl((now - st) / 750, .001, 1); draw(now); if (m < 1) return requestAnimationFrame(loop); done = true; won4(r.ok || '도장 쾅!', r); })(st);
      };
      if (DEV) window.__sift = function (K, E) { if (K && !busy && !done) { Z.forEach(function (z, i) { z.out = K.indexOf(i) < 0 ? 1 : 0; z.st = (E || []).indexOf(i) >= 0 ? 1 : 0; z.f = null; }); draw(); } return { out: Z.map(function (z) { return z.out; }), st: Z.map(function (z) { return z.st; }), K: r.K, E: r.E, busy: busy, done: done, a: hit(), b: kept(), box: r.it.map(function (_, i) { return box(i); }) }; };
      draw(); fitCv(cv);
    }
    // ── 스치는 막대: 그래프에 댄 막대의 기울기를 그 순간의 기울기로 맞추고 달리게 한다 ──
    /* k: sec 두 점을 지나는 막대(평균변화율) · lim 한 점에서의 막대(미분계수의 뜻) · tan 막대 여럿(도함수) · par 기울기가 정해진 막대를 곡선을 따라 옮긴다 · flag 미분가능하지 않은 곳에 깃발
       막대는 위아래로 끌어 기울인다(한 칸이 1). par 는 옆으로 끈다. flag 는 점을 누른다.
       r = { q, say, tip, k, x, y: 보이는 범위, f: 식의 계수(낮은 차수부터) 또는 p: [{ b: 오른쪽 끝, f }], at: 막대를 대는 x, to: 둘째 점(sec · lim · par), hide: 곡선을 숨긴다, df: 도함수의 계수, lo, hi, st, v0, sol, lb: 수를 적는 높이, ax: 축 눈금, ok, why } */
    function slopeRound(r) {
      var cv = cvRound(r, 250, '출발!'), g = hiDpi(cv), W = 320, H = 250, k = r.k, G = plane(g, { x: r.x, y: r.y, L: 20, R: 298, T: 18, B: 234 }), CY = '#f2d45c', CC = '#7fd3f5', CG = '#6fe3a5', CR = '#ff5a6e';
      var v = r.v0.slice(), at = r.at, busy = false, done = false, dn = null, res = null, rn = null, up = null, gp = 0, q2 = null, note = '';
      function F(x) { if (r.p) { for (var i = 0; i < r.p.length - 1; i++) if (x < r.p[i].b - 1e-9) return pv(r.p[i].f, x); return pv(r.p[r.p.length - 1].f, x); } return pv(r.f, x); }
      function chord() { return (F(r.to) - F(at[0])) / (r.to - at[0]); }
      function stick(x, y, m, col, len, lw) { var dx = G.sx, dy = -m * G.sy, d = Math.hypot(dx, dy), px = G.X(x), py = G.Y(y); dx *= len / d; dy *= len / d; g.lineCap = 'round'; g.strokeStyle = '#0f0e26'; g.lineWidth = lw + 3; g.beginPath(); g.moveTo(px - dx, py - dy); g.lineTo(px + dx, py + dy); g.stroke(); g.strokeStyle = col; g.lineWidth = lw; g.beginPath(); g.moveTo(px - dx, py - dy); g.lineTo(px + dx, py + dy); g.stroke(); g.lineCap = 'butt'; return [px + dx, py + dy]; }
      function tri(x, y, d, col) { g.fillStyle = col; g.beginPath(); g.moveTo(x, y); g.lineTo(x - 5, y + 7 * d); g.lineTo(x + 5, y + 7 * d); g.fill(); }
      function runner(q, col) {
        var s = Math.sin(q.ph) * 5.5, c = Math.max(0, Math.cos(q.ph)) * 3; g.save(); g.translate(q.x, q.y); if (q.rot) { g.translate(0, -9); g.rotate(q.rot); g.translate(0, 9); } g.lineCap = 'round';
        [['#0f0e26', 5.5], [col, 2.6]].forEach(function (p) { g.strokeStyle = p[0]; g.lineWidth = p[1]; g.beginPath(); g.moveTo(1.5, -16); g.lineTo(-1, -8); g.lineTo(-1 + s, -c); g.moveTo(-1, -8); g.lineTo(-1 - s, -3 + c); g.moveTo(1, -14); g.lineTo(1 - s * .8, -9.5); g.moveTo(1, -14); g.lineTo(1 + s * .8, -10); g.stroke(); });
        g.fillStyle = col; g.beginPath(); g.arc(2.5, -20, 4, 0, 7); g.fill(); g.strokeStyle = '#0f0e26'; g.lineWidth = 1; g.stroke(); g.lineCap = 'butt'; g.restore();
      }
      function curve() {
        var e = up == null || !r.hide ? r.x[1] : up, a = r.x[0]; if (r.hide && up == null && !done) return; g.globalAlpha = gp ? 1 - .6 * gp : 1;
        if (r.p) r.p.forEach(function (q) { G.path(function (x) { return pv(q.f, x); }, a, Math.min(q.b, r.x[1]), CC, 3); a = q.b; }); else G.path(F, a, done ? r.x[1] : e, CC, 3); g.globalAlpha = 1;
      }
      function draw() {
        var i, a, y, m, t, col; g.fillStyle = '#0f0e26'; g.fillRect(0, 0, W, H); G.axes(r.ax); G.clip(8); curve();
        if (r.p) r.p.slice(0, -1).forEach(function (q, j) { var l = pv(q.f, q.b), w = pv(r.p[j + 1].f, q.b); if (Math.abs(l - w) > 1e-9) { G.ring(q.b, l, CC, false); G.ring(q.b, w, CC, true); } });
        if (k === 'sec' || k === 'par') { m = chord(); if (k === 'par') G.path(function (x) { return F(at[0]) + m * (x - at[0]); }, r.x[0], r.x[1], '#e9e4ff', 1.5, [5, 5]); }
        if (q2 != null) { m = (F(q2) - F(at[0])) / (q2 - at[0]); G.path(function (x) { return F(at[0]) + m * (x - at[0]); }, r.x[0], r.x[1], '#ff9ec7', 2.5); }
        if (gp) { r.sol.forEach(function (s, j) { g.globalAlpha = Math.min(1, gp * 2); g.strokeStyle = CY; g.lineWidth = 1; g.setLineDash([3, 3]); g.beginPath(); g.moveTo(G.X(at[j]), G.Y(F(at[j]))); g.lineTo(G.X(at[j]), G.Y(s)); g.stroke(); g.setLineDash([]); g.globalAlpha = 1; }); if (gp > .4) G.path(function (x) { return pv(r.df, x); }, r.x[0], r.x[0] + (r.x[1] - r.x[0]) * (gp - .4) / .6, CY, 2.5); }
        // 막대
        if (k !== 'flag') (k === 'par' ? v : at).forEach(function (q, j) {
          a = k === 'par' ? v[0] : at[j]; m = k === 'par' ? chord() : v[j]; col = done ? CG : res && res.indexOf(j) >= 0 ? CR : CY; if (gp) g.globalAlpha = 1 - .55 * gp; t = stick(a, F(a), m, col, k === 'sec' ? 420 : k === 'lim' ? 86 : k === 'par' ? 62 : 32, k === 'sec' ? 3 : 5); g.globalAlpha = 1;
          G.ring(a, F(a), '#fff', true, 4);
          if (!busy && !done) { if (k === 'par') { y = G.Y(F(a)); g.fillStyle = '#fff6d0'; [-1, 1].forEach(function (d) { g.beginPath(); g.moveTo(G.X(a) + d * 24, y + 22); g.lineTo(G.X(a) + d * 16, y + 17); g.lineTo(G.X(a) + d * 16, y + 27); g.fill(); }); g.beginPath(); g.arc(G.X(a), y + 22, 9, 0, 7); g.fill(); } else if (k !== 'sec') { tri(t[0], t[1] - 18, 1, '#fff6d0'); tri(t[0], t[1] + 18, -1, '#fff6d0'); } else { tri(G.X(2), G.Y(F(a) + m) - 20, 1, '#fff6d0'); tri(G.X(2), G.Y(F(a) + m) + 20, -1, '#fff6d0'); } }
        });
        if (k === 'sec' || k === 'par') { [at[0], r.to].forEach(function (x, j) { G.ring(x, F(x), '#fff', true); tx(g, 'PQ'[j], G.X(x) + (j ? -12 : k === 'par' ? 11 : 12), G.Y(F(x)) + (j ? -6 : k === 'par' ? -16 : 14), 'center', '#fff', '13px Galmuri11'); }); }
        if (gp) r.sol.forEach(function (s, j) { G.ring(at[j], s, CY, true); });
        if (k === 'flag') at.forEach(function (x, j) { var px = G.X(x), py = G.Y(F(x)); if (!r.sol[j] || !done) G.ring(x, F(x), '#fff', true, 4); if (!v[j]) return; col = done ? CG : res && res.indexOf(j) >= 0 ? CR : '#ff9d4d'; g.strokeStyle = '#fff'; g.lineWidth = 2; g.beginPath(); g.moveTo(px, py); g.lineTo(px, py - 30); g.stroke(); g.fillStyle = col; g.beginPath(); g.moveTo(px, py - 31); g.lineTo(px + 17, py - 25); g.lineTo(px, py - 18); g.fill(); });
        if (k === 'flag' && res) res.forEach(function (j) { g.strokeStyle = CR; g.lineWidth = 2.5; g.beginPath(); g.arc(G.X(at[j]), G.Y(F(at[j])), 11, 0, 7); g.stroke(); });
        if (res && k === 'sec') { a = G.X(r.to); g.strokeStyle = CR; g.lineWidth = 2.5; g.setLineDash([4, 4]); g.beginPath(); g.moveTo(a, G.Y(F(r.to))); g.lineTo(a, G.Y(F(at[0]) + v[0] * (r.to - at[0]))); g.stroke(); g.setLineDash([]); }
        if (rn) { if (rn.b) runner(rn.b, CY); runner(rn, '#fff6d8'); }
        g.restore();
        // 지금 기울기
        if (k === 'tan') at.forEach(function (x, j) { pill(g, [mn(v[j])], cl(G.X(x) + (r.lx ? r.lx[j] : 0), 20, 300), cl(G.Y(F(x)) + r.lb[j], 14, 236), 30, done ? CG : res && res.indexOf(j) >= 0 ? CR : CY, 21); });
        else if (k === 'par') pill(g, ['c = ', toFr(v[0])], r.px || 262, 26, 70, done ? CG : res ? CR : CY, 32);
        else if (k !== 'flag') pill(g, ['기울기 ' + mn(v[0])], r.px || 84, 24, 84, done ? CG : res ? CR : CY);
        if (note) pill(g, [note], r.nx || 96, 56, 128, '#ff9ec7');
        if (gp > .6) { tx(g, 'y = f(x)', G.X(r.n1[0]), G.Y(r.n1[1]), 'center', CC, '12px Galmuri11'); tx(g, 'y = f′(x)', G.X(r.n2[0]), G.Y(r.n2[1]), 'center', CY, '12px Galmuri11'); }
      }
      function near(p) { var b = 0; at.forEach(function (x, j) { if (Math.abs(G.X(x) - p.x) < Math.abs(G.X(at[b]) - p.x)) b = j; }); return b; }
      function set(i, t) { t = cl(t, r.lo, r.hi); if (t === v[i]) return; v[i] = t; SND.sfx('tick', k === 'par' ? 1 : .85 + .5 * (t - r.lo) / (r.hi - r.lo), .8); buzz(5); draw(); }
      function slide(p) { set(0, Math.round((r.x[0] + (p.x - 20) / G.sx) / r.st) * r.st); }
      cv.onpointerdown = function (e) { if (busy || done) return; var p = cvAt(cv, W, H, e), i = near(p); if (k === 'flag') { if (Math.abs(G.X(at[i]) - p.x) > 30) return; v[i] = v[i] ? 0 : 1; SND.sfx(v[i] ? 'pop' : 'tick', 1, .9); buzz(8); return draw(); } dn = { i: k === 'tan' ? i : 0, y: p.y, m: v[k === 'tan' ? i : 0] }; grab(cv, e); if (k === 'par') slide(p); };
      cv.onpointermove = function (e) { if (!dn || busy || done) return; var p = cvAt(cv, W, H, e); if (k === 'par') slide(p); else set(dn.i, Math.round(dn.m + (dn.y - p.y) / 13)); };
      cv.onpointerup = cv.onpointercancel = function () { dn = null; };
      function wrongs() { var o = []; v.forEach(function (t, j) { if (Math.abs(t - r.sol[j]) > 1e-9) o.push(j); }); return o; }
      $('#xgo').onclick = function () {
        if (busy || done) return; busy = true; dn = null; $('#xgo').disabled = true; $('#why').innerHTML = ''; SND.sfx('tap');
        var bd = wrongs(), t0 = performance.now(), fall = null, nx = 0, tk = 0, a = at[0], size = function () { return v[0] > r.sol[0] ? '기울기가 너무 크다' : '기울기가 너무 작다'; };
        function lose(head) {
          SND.sfx('miss'); res = bd; draw(); if (miss()) return; why(MX.html(head), '', false);
          setTimeout(function () { if (ep !== EP || $('#pl') !== cv) return; res = null; rn = null; q2 = null; note = ''; up = null; busy = false; $('#xgo').disabled = false; $('#why').innerHTML = ''; draw(); }, 2100);
        }
        function grow(now0) { (function lp(now) { if (ep !== EP || $('#pl') !== cv) return; gp = cl((now - now0) / 1100, .001, 1); draw(); if (gp < 1) return requestAnimationFrame(lp); won4(r.ok, r); })(now0); }
        (function loop(now) {
          if (ep !== EP || $('#pl') !== cv) return; var e = now - t0, u, x, y, h, j;
          if (k === 'sec') {   // 곡선을 달리는 도윤과 같은 빠르기로 달리는 사람
            u = Math.min(1, e / 1700); x = a + (r.to - a) * u; if (u * 8 > tk) { tk++; SND.sfx('tick', .9 + .06 * tk, .8); }
            rn = { x: G.X(x), y: G.Y(F(x)), ph: e / 55, rot: 0, b: { x: G.X(x), y: G.Y(F(a) + v[0] * (x - a)), ph: e / 55 + 1, rot: 0 } }; draw(); if (u < 1) return requestAnimationFrame(loop);
            if (bd.length) return lose('도착이 어긋났다 · ' + size()); done = true; draw(); return won4(r.ok, r);
          }
          if (k === 'lim') {   // Q 를 P 로 당긴다. 틀렸으면 다 당기기 전에 멈춘다
            u = Math.min(1, e / 2800); h = (r.to - a) * Math.pow(1 - u, 1.7); if (bd.length && h < .5) h = .5; if (u * 10 > tk) { tk++; SND.sfx('tick', 1.5 - .05 * tk, .7); }
            if (h > .004) { q2 = a + h; note = '평균변화율 ' + ((F(q2) - F(a)) / h).toFixed(h < .2 ? 2 : 1); rn = { x: G.X(q2), y: G.Y(F(q2)), ph: -e / 60, rot: 0 }; draw(); if (!(bd.length && h === .5 && u > .62)) return requestAnimationFrame(loop); }
            if (bd.length) return lose('곡선을 뚫고 지나간다 · ' + size()); q2 = null; rn = null; note = '미분계수 ' + mn(r.sol[0]); done = true; draw(); return won4(r.ok, r);
          }
          if (fall) { h = (now - fall.t) / 1000; rn = { x: fall.x + 40 * h, y: fall.y - 110 * h + 560 * h * h, ph: 1, rot: 8 * h }; draw(); if (rn.y < H + 30) return requestAnimationFrame(loop); rn = null; return lose(fall.m); }
          x = r.x[0] + (r.x[1] - r.x[0]) * Math.min(1, e / 2600); y = G.Y(F(x));
          var P = k === 'par' ? v : at;
          if (k === 'flag') P.forEach(function (s, i) { var d = (x - s) / .34; if (v[i] && Math.abs(d) < 1) { var w = (d + 1) / 2; y = G.Y(F(s - .35)) * (1 - w) + G.Y(F(s + .35)) * w - 30 * Math.sin(Math.PI * w); } });
          if (nx < P.length && x >= P[nx]) {
            j = nx; nx++; var no = k === 'par' ? bd.length : bd.indexOf(j) >= 0;
            if (no) {
              fall = { t: now, x: G.X(P[j]), y: y, m: k === 'par' ? '<i>x</i> = ' + numH(v[0]) + ' 에서 걸렸다 · 이 점에서는 접선의 기울기가 더 ' + (v[0] > r.sol[0] === r.f[2] > 0 ? '크다' : '작다') : k === 'flag' ? '<i>x</i> = ' + mn(P[j]) + (r.sol[j] ? ' 에서 걸렸다' : ' 에서는 접선이 하나로 정해진다') : '<i>x</i> = ' + mn(P[j]) + ' 에서 걸렸다 · 기울기가 너무 ' + (v[j] > r.sol[j] ? '크다' : '작다') };
              SND.sfx('warn', 1, .7); buzz(30); return requestAnimationFrame(loop);
            }
            if (k !== 'flag' || v[j]) SND.sfx('key', .9 + .16 * j, .9);
          }
          up = x; rn = { x: G.X(x), y: y, ph: e / 55, rot: 0 }; draw(); if (x < r.x[1]) return requestAnimationFrame(loop);
          done = true; rn = null; draw(); if (r.df) return grow(now); won4(r.ok, r);
        })(t0);
      };
      if (DEV) window.__slope = function (nv) { if (nv && !busy && !done) { v = nv.slice(); draw(); } return { v: v.slice(), sol: r.sol, k: k, busy: busy, done: done, res: res, at: at.map(function (x) { return [G.X(x), G.Y(F(x))]; }), sx: G.sx, x0: r.x[0] }; };
      draw(); fitCv(cv);
    }
    // ── 공 가는 길: 도함수로 길을 정하고 던진다 ──
    /* 길게 계산하지 않고 보고 정한다(2026-12-27 23:40 민우: "서준혁은 너무 계산이야. 암산이 잘 안될 거 같아." 23:52 "적당한 계산, 충분히 암산이 가능한 정도는 괜찮아."): 식으로 주는 판은 한 걸음짜리 암산, 나머지는 도함수 · 속도 · 함수의 그래프와 증가와 감소의 표를 읽는다.
       k: sign 표시를 f′(x) = 0 인 곳에, 화살표로 증가와 감소 · move 속도의 그래프를 보고 수직선 위의 운동을(화살표가 좌우) · ends 표를 보고 최댓값과 최솟값을 갖는 곳을 · band 그래프를 보고 세 실근을 갖는 k 의 범위를(가로줄 둘)
       표시는 옆으로 끈다(한 칸이 st). 화살표는 밀거나 누른다. 가로줄은 위아래로 끈다. 길이 맞으면 공이 진짜 그래프를 타고 가서 골망에 들어간다.
       r = { q, say, tip, k, x: 범위, y: 범위(band), f: 식의 계수, tb: 표 { x: [], y: [] }(ends. 양 끝과 극값), ex: 극점(band), g: 그림으로 주는 도함수 · 속도의 계수(있으면), gy: 그 그림의 세로 범위, gl · gn: 그 이름과 자리, go: 가로축의 수마다 곡선을 비키는 [옆, 위아래], v0: 표시의 처음 자리, sol: 답, s: 화살표의 답(1 · −1), tag: 표시마다 뜨는 말, st, ok, why } */
    function routeRound(r) {
      var cv = cvRound(r, 250, r.k === 'move' ? '파고든다' : '던진다'), g = hiDpi(cv), W = 320, H = 250, k = r.k, x0 = r.x[0], x1 = r.x[1], st = r.st || 1, p = r.v0.slice(), s = (r.s || []).map(function () { return 0; }), L = k === 'ends' ? 62 : 26, R = 258, T = 56, B = 190, AY = 206, HX = 291, HY = 92;
      var CB = '#ff9d4d', CY = '#f2d45c', CG = '#6fe3a5', CR = '#ff5a6e', CC = '#7fd3f5', CP = '#ff9ec7', TB = [14, 46, 78, 132], busy = false, done = false, dn = null, bad = null, ball = null, mix = 0, upx = null, tags = {}, sw = 0, lk = null, G = k === 'band' ? plane(g, { x: r.x, y: r.y, L: L, R: R, T: 20, B: 230 }) : null;
      var fa = 1e9, fb = -1e9, i0; for (i0 = 0; i0 <= 200; i0++) { var q0 = fv(x0 + (x1 - x0) * i0 / 200); fa = Math.min(fa, q0); fb = Math.max(fb, q0); }
      function X(x) { return L + (x - x0) / (x1 - x0) * (R - L); }
      function bs() { return [x0].concat(p).concat([x1]); }
      function ez(u, i, n) { return i === 0 ? 1 - (1 - u) * (1 - u) : i === n - 1 ? u * u : u * u * (3 - 2 * u); }   // n 조각 가운데 i 번째: 양 끝은 포물선, 가운데는 멈칫에서 멈칫까지
      function fv(x) { var t = r.tb, i = 0; if (!t) return pv(r.f, x); while (i < t.x.length - 2 && x > t.x[i + 1]) i++; return t.y[i] + (t.y[i + 1] - t.y[i]) * ez(cl((x - t.x[i]) / (t.x[i + 1] - t.x[i]), 0, 1), i, t.x.length - 1); }
      function tv(x) { return (fv(x) - fa) / (fb - fa); }   // 진짜 그래프의 높이(0~1)
      function uv(x) {   // 표시와 화살표대로 그린 길의 높이(0~1)
        var b = bs(), h = [0], i, lo, hi, u; for (i = 0; i < s.length; i++) h.push(h[i] + s[i]); lo = Math.min.apply(0, h); hi = Math.max.apply(0, h); if (hi === lo) return .5;
        for (i = 0; i < s.length - 1 && x > b[i + 1]; i++); u = ez(cl((x - b[i]) / (b[i + 1] - b[i]), 0, 1), i, s.length); return (h[i] + s[i] * u - lo) / (hi - lo);
      }
      function PY(v) { return B - 10 - v * (B - T - 22); }
      function MXp(v) { return 50 + v * 188; }
      function row(t) { var y = 76, b = p; b.forEach(function (q) { var u = cl((t - q + .16) / .32, 0, 1); y += 32 * u * u * (3 - 2 * u); }); return y; }
      function pos(x, m) { var v = uv(x) * (1 - m) + tv(x) * m; return k === 'move' ? { x: MXp(v), y: row(x) } : { x: X(x), y: PY(v) }; }
      function road(a, b, m, col, lw, dash) { if (b <= a) return; g.strokeStyle = col; g.lineWidth = lw; g.lineJoin = 'round'; g.setLineDash(dash || []); g.beginPath(); for (var i = 0; i <= 110; i++) { var q = pos(a + (b - a) * i / 110, m); if (i) g.lineTo(q.x, q.y); else g.moveTo(q.x, q.y); } g.stroke(); g.setLineDash([]); }
      function drawBall(q) { g.save(); g.translate(q.x, q.y); g.rotate(q.r || 0); g.fillStyle = CB; g.beginPath(); g.arc(0, 0, 8, 0, 7); g.fill(); g.strokeStyle = '#5a2a0a'; g.lineWidth = 1.3; g.stroke(); g.beginPath(); g.moveTo(-8, 0); g.lineTo(8, 0); g.moveTo(0, -8); g.lineTo(0, 8); g.stroke(); g.beginPath(); g.arc(-9, 0, 7, -.9, .9); g.stroke(); g.beginPath(); g.arc(9, 0, 7, 2.2, 4.1); g.stroke(); g.restore(); }
      function hoop(front) {
        if (!front) { g.fillStyle = '#e9e4ff'; g.fillRect(HX + 17, HY - 34, 4, 44); g.strokeStyle = '#ff5a6e'; g.lineWidth = 3; g.beginPath(); g.moveTo(HX + 17, HY); g.lineTo(HX - 12, HY); g.stroke(); return; }
        g.strokeStyle = '#e9e4ffb0'; g.lineWidth = 1.3; g.beginPath(); for (var i = 0; i <= 4; i++) { g.moveTo(HX - 11 + i * 6, HY + 1); g.lineTo(HX - 7 + i * 3.6 + sw * 3, HY + 22); g.moveTo(HX - 11 + i * 6, HY + 1); g.lineTo(HX - 7 + (4 - i) * 3.6 + sw * 3, HY + 22); } g.stroke(); g.strokeStyle = '#ff7a5a'; g.lineWidth = 3; g.beginPath(); g.moveTo(HX - 12, HY); g.lineTo(HX + 12, HY); g.stroke();
      }
      function cardAt(i) { var b = bs(), a = X(b[i]), c = X(b[i + 1]), w = Math.min(54, c - a - 6); return { x: (a + c) / 2 - w / 2, y: 6, w: w, h: 40 }; }
      function arrow(cx, cy, d, col) {
        g.save(); g.translate(cx, cy); if (k === 'move') g.rotate(d > 0 ? 0 : Math.PI); else g.rotate(d > 0 ? -.75 : .75); g.strokeStyle = g.fillStyle = col; g.lineWidth = 4; g.lineCap = 'round'; g.beginPath(); g.moveTo(-11, 0); g.lineTo(5, 0); g.stroke(); g.beginPath(); g.moveTo(14, 0); g.lineTo(3, -7); g.lineTo(3, 7); g.fill(); g.lineCap = 'butt'; g.restore();
      }
      // 증가와 감소의 표. 칸이 가로축의 수 바로 위에 서고, 표시를 끌면 그 칸의 함숫값이 켜진다
      function table(al) {
        var t = r.tb, n = t.x.length, w = (R - L) / (n - 1) / 2, a = 5, b = R + w / 2, i, x; g.save(); g.globalAlpha = al; g.fillStyle = '#1b1942'; g.fillRect(a, TB[0], b - a, TB[3] - TB[0]);
        p.forEach(function (q, j) { g.fillStyle = j ? CC : CP; g.globalAlpha = al * .3; g.fillRect(X(q) - w / 2, TB[2], w, TB[3] - TB[2]); }); g.globalAlpha = al;
        for (i = 0; i < 2 * n; i++) { x = i ? X(x0) - w / 2 + (i - 1) * w : a; g.strokeStyle = i < 2 ? '#8480bd' : '#3b3878'; g.lineWidth = 1; g.beginPath(); g.moveTo(x, TB[0]); g.lineTo(x, TB[3]); g.stroke(); }
        g.strokeStyle = '#8480bd'; g.beginPath(); TB.forEach(function (y) { g.moveTo(a, y); g.lineTo(b, y); }); g.moveTo(b, TB[0]); g.lineTo(b, TB[3]); g.stroke();
        ['x', 'f′(x)', 'f(x)'].forEach(function (q, j) { tx(g, q, (a + X(x0) - w / 2) / 2, TB[j] + 21, 'center', '#f2d45c', '14px Galmuri11'); });
        for (i = 0; i < n; i++) {
          x = X(t.x[i]); tx(g, mn(t.x[i]), x, TB[0] + 21, 'center', '#e9e4ff', '15px Galmuri11'); tx(g, mn(t.y[i]), x, TB[2] + 22, 'center', '#fff6d0', '17px Galmuri11');
          if (i && i < n - 1) { tx(g, '0', x, TB[1] + 21, 'center', '#e9e4ff', '15px Galmuri11'); tx(g, t.y[i] > t.y[i - 1] ? '극대' : '극소', x, TB[2] + 43, 'center', '#c9c5f0', '12px Galmuri11'); }
          if (i < n - 1) { x += w; var d = t.y[i + 1] > t.y[i] ? 1 : -1; g.fillStyle = '#a7a3e0'; [-5, 0, 5].forEach(function (k) { g.beginPath(); g.arc(x + k, TB[0] + 16, 1.4, 0, 7); g.fill(); }); tx(g, d > 0 ? '+' : '−', x, TB[1] + 22, 'center', '#e9e4ff', '17px Galmuri11');
            g.save(); g.translate(x, TB[2] + 18); g.scale(1, -d); g.strokeStyle = g.fillStyle = '#e9e4ff'; g.lineWidth = 1.8; g.beginPath(); g.moveTo(-7, -6); g.lineTo(4, 4); g.stroke(); g.beginPath(); g.moveTo(8, 7.5); g.lineTo(5.5, -.5); g.lineTo(0, 5.5); g.fill(); g.restore(); }
        }
        g.restore();
      }
      function lineAt(j, y, col) { g.strokeStyle = col; g.lineWidth = 3; g.beginPath(); g.moveTo(L - 6, y); g.lineTo(R + 4, y); g.stroke(); pill(g, ['k = ' + mn(p[j])], R - 14, y, 52, col, 22); if (!busy && !done) { g.fillStyle = '#fff6d0'; [-1, 1].forEach(function (d) { g.beginPath(); g.moveTo(L + 14, y + d * 16); g.lineTo(L + 8, y + d * 8); g.lineTo(L + 20, y + d * 8); g.fill(); }); } }
      function draw() {
        var i, b, c, x, y, col, q; g.fillStyle = '#0f0e26'; g.fillRect(0, 0, W, H);
        if (k === 'band') {
          G.axes({ sx: 1, sy: 1, xn: 'x', yn: 'y', no: p }); g.fillStyle = '#f2d45c1e'; y = G.Y(Math.max(p[0], p[1])); g.fillRect(L - 6, y, R - L + 10, G.Y(Math.min(p[0], p[1])) - y);
          r.ex.forEach(function (q) { g.strokeStyle = '#7fd3f5a0'; g.lineWidth = 1.3; g.setLineDash([3, 4]); g.beginPath(); g.moveTo(G.X(0), G.Y(q[1])); g.lineTo(G.X(q[0]), G.Y(q[1])); g.lineTo(G.X(q[0]), G.Y(0)); g.stroke(); g.setLineDash([]); });
          G.clip(2); G.path(fv, x0, x1, CC, 3); g.restore(); r.ex.forEach(function (q) { G.ring(q[0], q[1], CC, 1, 4); });
          p.forEach(function (_, j) { lineAt(j, G.Y(p[j]), done ? CG : bad && bad.indexOf(j) >= 0 ? CR : CY); });
          if (lk != null) { g.strokeStyle = '#fff'; g.lineWidth = 2; g.beginPath(); g.moveTo(L - 6, G.Y(lk)); g.lineTo(R + 4, G.Y(lk)); g.stroke(); q = roots(lk); q.forEach(function (t) { drawBall({ x: G.X(t), y: G.Y(lk), r: lk }); }); pill(g, ['교점 ' + q.length + '개'], 64, 34, 66, q.length === 3 ? CG : '#e9e4ff', 22); }
          hoop(false); if (ball) drawBall(ball); hoop(true); return;
        }
        // 화살표 칸
        for (i = 0; i < s.length; i++) { c = cardAt(i); col = done ? CG : bad && bad.a && bad.a.indexOf(i) >= 0 ? CR : s[i] ? CY : '#8480bd'; g.fillStyle = '#211f4d'; rrect(g, c.x, c.y, c.w, c.h, 7); g.fill(); g.strokeStyle = col; g.lineWidth = 1.8; g.stroke(); if (s[i]) arrow(c.x + c.w / 2, c.y + c.h / 2, s[i], col); else tx(g, '?', c.x + c.w / 2, c.y + 27, 'center', '#a7a3e0', '18px Galmuri11'); }
        // 축과 눈금
        g.strokeStyle = g.fillStyle = '#a7a3e0'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(L - 10, AY); g.lineTo(R + 10, AY); g.stroke(); g.beginPath(); g.moveTo(R + 15, AY); g.lineTo(R + 8, AY - 4); g.lineTo(R + 8, AY + 4); g.fill(); tx(g, k === 'move' ? 't' : 'x', R + (k === 'ends' ? 26 : 20), AY + (k === 'ends' ? 5 : 14));
        for (x = Math.ceil(x0); x <= x1; x++) { g.strokeStyle = '#a7a3e0'; g.lineWidth = 1; g.beginPath(); g.moveTo(X(x), AY - 3); g.lineTo(X(x), AY + 3); g.stroke(); if (p.indexOf(x) < 0) tx(g, mn(x), X(x), AY + 24); }
        if (k === 'ends') [x0, x1].forEach(function (t) { g.strokeStyle = '#8480bd'; g.lineWidth = 1.5; g.setLineDash([2, 4]); g.beginPath(); g.moveTo(X(t), mix < 1 ? TB[3] : T - 30); g.lineTo(X(t), AY); g.stroke(); g.setLineDash([]); });
        // 그림으로 준 도함수 · 속도. 틀려서 튕겨 나오는 동안은 흐리게
        if (r.g && mix < 1) { g.save(); g.globalAlpha = (1 - mix) * (bad ? .3 : 1); var Q = plane(g, { x: r.x, y: r.gy, L: L, R: R, T: T, B: B }); g.strokeStyle = '#a7a3e0'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(L - 6, Q.Y(0)); g.lineTo(R + 8, Q.Y(0)); g.moveTo(Q.X(0), T); g.lineTo(Q.X(0), B); g.stroke(); Q.clip(3); Q.path(function (t) { return pv(r.g, t); }, x0, x1, CP, 3); g.restore(); tx(g, r.gl, Q.X(r.gn[0]), Q.Y(r.gn[1]), 'center', CP, '13px Galmuri11'); tx(g, k === 'move' ? 't' : 'x', R + 11, Q.Y(0) + 5); for (x = Math.ceil(x0); x <= x1; x++) if (x && r.sol.indexOf(x) >= 0) { q = r.go[r.sol.indexOf(x)]; tx(g, mn(x), Q.X(x) + q[0], Q.Y(0) + 15 + q[1]); } tx(g, 'O', Q.X(0) - 9, Q.Y(0) + 15); g.restore(); }
        // 수직선은 길과 함께 나타난다
        if (k === 'move' && (mix || bad)) { g.save(); g.globalAlpha = bad ? 1 : mix; g.strokeStyle = g.fillStyle = '#8480bd'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(34, 172); g.lineTo(254, 172); g.stroke(); g.beginPath(); g.moveTo(260, 172); g.lineTo(253, 168); g.lineTo(253, 176); g.fill(); g.restore(); }
        // 길: 정한 대로 점선, 맞으면 진짜 그래프로 바뀐다
        if (s.length && !(r.g && mix < 1 && !bad)) { if (s.some(function (t) { return t; })) road(x0, x1, mix, mix >= 1 ? CC : '#e9e4ff', mix >= 1 ? 3 : 2, mix >= 1 ? null : [5, 5]); }
        if (k === 'ends' && upx != null) road(x0, upx, 1, CC, 3); if (k === 'ends' && mix < 1) table(1 - mix);
        // 표시
        p.forEach(function (t, j) {
          x = X(t); col = done ? CG : bad && bad.p && bad.p.indexOf(j) >= 0 ? CR : k === 'ends' ? (j ? CC : CP) : CY; g.strokeStyle = col; g.lineWidth = 1.5; g.setLineDash([3, 4]); g.beginPath(); g.moveTo(x, k !== 'ends' ? 50 : mix < 1 ? TB[3] : T - 6); g.lineTo(x, AY); g.stroke(); g.setLineDash([]);
          g.fillStyle = col; if (k === 'ends') { rrect(g, x - 18, AY - 11, 36, 22, 7); g.fill(); g.fillStyle = '#16142e'; g.font = '13px Galmuri11'; g.textAlign = 'center'; g.fillText(j ? '최소' : '최대', x, AY + 5); } else { g.beginPath(); g.arc(x, AY, 10, 0, 7); g.fill(); g.strokeStyle = '#0f0e26'; g.lineWidth = 2; g.stroke(); g.fillStyle = '#16142e'; g.beginPath(); g.moveTo(x - 6, AY); g.lineTo(x - 2, AY - 3); g.lineTo(x - 2, AY + 3); g.moveTo(x + 6, AY); g.lineTo(x + 2, AY - 3); g.lineTo(x + 2, AY + 3); g.fill(); }
          g.fillStyle = col; cvTok(g, [toFr(t)], x, AY + 24, 'c');
        });
        for (i in tags) { q = tags[i]; pill(g, [q.t], cl(q.x, 34, 290), cl(q.y, 62, 184), q.w, q.c || CG, 22); }
        hoop(false); if (ball) drawBall(ball); hoop(true);
      }
      function roots(c) { var o = [], a, y0 = fv(x0) - c, y1, x; for (x = x0 + .01; x <= x1 + 1e-9; x += .01) { y1 = fv(x) - c; if (y0 === 0 || y0 * y1 < 0) { a = x - .005; if (!o.length || a - o[o.length - 1] > .12) o.push(a); } y0 = y1; } return o; }
      function setP(j, t) { var a = x0, b = x1; if (k === 'sign' || k === 'move') { a = j ? p[j - 1] + st : x0 + st; b = j < p.length - 1 ? p[j + 1] - st : x1 - st; } t = cl(Math.round(t / st) * st, a, b); if (t === p[j] || (k === 'ends' && p[1 - j] === t)) return; p[j] = t; SND.sfx('tick', 1, .8); buzz(5); draw(); }
      function flip(i, d) { var t = d || (s[i] === 1 ? -1 : 1); if (t === s[i]) return; s[i] = t; SND.sfx('key', t > 0 ? 1.25 : .8, .8); buzz(8); draw(); }
      cv.onpointerdown = function (e) {
        if (busy || done || dn) return; var q = cvAt(cv, W, H, e), i, b = -1, c, d = 34; grab(cv, e);
        if (k === 'band') { b = Math.abs(G.Y(p[0]) - q.y) <= Math.abs(G.Y(p[1]) - q.y) ? 0 : 1; dn = { b: b, v: p[b], y: q.y }; return; }
        if (q.y < 50) for (i = 0; i < s.length; i++) { c = cardAt(i); if (q.x >= c.x - 4 && q.x <= c.x + c.w + 4) { dn = { a: i, x: q.x, y: q.y, f: false }; return; } }
        for (i = 0; i < p.length; i++) if (Math.abs(X(p[i]) - q.x) < d) { d = Math.abs(X(p[i]) - q.x); b = i; } if (b >= 0) dn = { p: b };
      };
      cv.onpointermove = function (e) {
        if (!dn || busy || done) return; var q = cvAt(cv, W, H, e), d;
        if (dn.b != null) { d = cl(Math.round(dn.v + (dn.y - q.y) / G.sy), Math.ceil(r.y[0]) + (dn.b ? 0 : 1), Math.floor(r.y[1]) - (dn.b ? 1 : 0)); if (dn.b ? d >= p[0] : d <= p[1]) return; if (d !== p[dn.b]) { p[dn.b] = d; SND.sfx('tick', 1 + .06 * d, .8); buzz(5); draw(); } return; }
        if (dn.p != null) return setP(dn.p, x0 + (q.x - L) / (R - L) * (x1 - x0));
        if (!dn.f) { d = k === 'move' ? q.x - dn.x : dn.y - q.y; if (Math.abs(d) > 10) { dn.f = true; flip(dn.a, d > 0 ? 1 : -1); } }
      };
      cv.onpointerup = cv.onpointercancel = function (e) { var q = dn; dn = null; if (q && q.a != null && !q.f && !busy && !done && e.type === 'pointerup') flip(q.a, 0); };
      function near(a, b) { return Math.abs(a - b) < 1e-9; }
      $('#xgo').onclick = function () {
        if (busy || done) return; if (s.some(function (t) { return !t; })) { toast('화살표를 모두 정하고 ' + (k === 'move' ? '파고든다' : '던진다')); return; }
        busy = true; dn = null; $('#xgo').disabled = true; $('#why').innerHTML = ''; SND.sfx('tap');
        var bp = [], ba = [], t0 = performance.now(), fall = null, nx = 0, end = null, D = k === 'move' ? 2800 : 1900, M0 = 480, xe; p.forEach(function (t, j) { if (!near(t, r.sol[j])) bp.push(j); }); s.forEach(function (t, j) { if (t !== r.s[j]) ba.push(j); });
        function lose(head) { bad = k === 'band' ? bp : { p: bp, a: bp.length ? [] : ba }; ball = null; draw(); if (miss()) return; why(MX.html(head), '', false); setTimeout(function () { if (ep !== EP || $('#pl') !== cv) return; bad = null; ball = null; tags = {}; upx = null; busy = false; $('#xgo').disabled = false; $('#why').innerHTML = ''; draw(); }, 2100); }
        // 마지막 포물선: 어디서 끝나든 골망으로
        function shot(q) { end = { t: performance.now(), x: q.x, y: q.y }; SND.sfx('hit', 1.3, .5); (function lp(now) { if (ep !== EP || $('#pl') !== cv) return; var u = Math.min(1, (now - end.t) / 620); if (u < .82) { var w = u / .82; ball = { x: end.x + (HX - end.x) * w, y: end.y + (HY - end.y) * w - 4 * w * (1 - w) * Math.max(46, end.y - HY + 40) * .6, r: 6 * u }; } else { ball = { x: HX, y: HY + (u - .82) / .18 * 26, r: 6 * u }; sw = Math.sin((u - .82) * 34); } draw(); if (u < 1) return requestAnimationFrame(lp); ball = null; sw = 0; done = true; draw(); won4(r.ok, r); })(end.t); }
        function drop(now, q, head) { if (!fall) { fall = { t: now, x: q.x, y: q.y }; SND.sfx('miss'); buzz(30); } var h = (now - fall.t) / 1000; ball = { x: fall.x - 60 * h, y: fall.y - 190 * h + 640 * h * h, r: -9 * h }; draw(); if (ball.y > H + 14) { lose(head); return true; } return false; }
        if (k === 'band') {
          var side = function (j) { return j ? (p[1] < r.sol[1] ? '아래쪽 줄 바로 위에서는 1번만 만난다' : '아래쪽 줄보다 더 아래에서도 3번 만난다') : (p[0] > r.sol[0] ? '위쪽 줄 바로 아래에서는 1번만 만난다' : '위쪽 줄보다 더 위에서도 3번 만난다'); };
          return (function lp(now) {
            if (ep !== EP || $('#pl') !== cv) return; var e = now - t0;
            if (bp.length) { var q = { x: L + 60, y: G.Y(p[bp[0]]) - 8 }; if (e < 420) { ball = { x: L - 10 + 70 * e / 420, y: q.y - 60 * (1 - e / 420), r: e / 90 }; draw(); return requestAnimationFrame(lp); } if (!drop(now, q, side(bp[0]))) requestAnimationFrame(lp); return; }
            var u = e / 3000; if (u < 1) { var c = r.y[1] - .4 - (r.y[1] - r.y[0] - .8) * u, a = roots(lk == null ? c : lk).length; lk = c; if (roots(c).length !== a) SND.sfx('key', .8 + .2 * roots(c).length, .9); draw(); return requestAnimationFrame(lp); }
            lk = 0; draw(); shot({ x: G.X(roots(0)[2]), y: G.Y(0) });
          })(t0);
        }
        if (k === 'ends') return (function lp(now) {
          if (ep !== EP || $('#pl') !== cv) return; var e = now - t0, u;
          if (bp.length) { xe = X(p[bp[0]]); u = Math.min(1, e / 700); if (u < 1) { ball = { x: L - 14 + (xe - L + 14) * u, y: AY - 20 - 16 * Math.abs(Math.sin(u * 9)), r: u * 9 }; draw(); return requestAnimationFrame(lp); } if (!drop(now, { x: xe, y: AY - 20 }, (bp[0] ? '최솟값보다 더 작은' : '최댓값보다 더 큰').replace(/최.값보다/, '여기보다 ' ) + ' 값을 갖는 곳이 있다')) requestAnimationFrame(lp); return; }
          if (e < M0) { mix = e / M0; draw(); return requestAnimationFrame(lp); }
          mix = 1; u = Math.min(1, (e - M0) / D); upx = x0 + (x1 - x0) * u; var q = pos(upx, 1); ball = { x: q.x, y: q.y - 8, r: u * 9 }; r.sol.forEach(function (t, j) { if (!tags[j] && upx >= t - 1e-9) { var z = pos(t, 1); tags[j] = { t: r.tag[j], x: z.x - (j ? 64 : 47), y: z.y - (j ? 4 : 0), w: 74, c: j ? CC : CP }; SND.sfx('key', j ? .8 : 1.4, 1); } }); draw(); if (u < 1) return requestAnimationFrame(lp); shot({ x: q.x, y: q.y - 8 });
        })(t0);
        // sign · move: 처음 틀린 자리(표시가 틀렸으면 그 표시, 아니면 틀린 화살표가 시작되는 곳)에서 튕겨 나온다
        xe = bp.length ? p[bp[0]] : ba.length ? bs()[ba[0]] : null; if (r.g && xe != null) bad = { p: [], a: [] };
        (function lp(now) {
          if (ep !== EP || $('#pl') !== cv) return; var e = now - t0, u, x, q;
          if (xe == null && e < M0) { mix = e / M0; draw(); return requestAnimationFrame(lp); }
          if (xe == null) { mix = 1; e -= M0; } u = Math.min(1, e / D); x = x0 + (x1 - x0) * u;
          if (xe != null && x >= xe - 1e-9) { q = pos(xe, 0); if (!drop(now, { x: q.x, y: q.y - 8 }, bp.length ? (k === 'move' ? '<i>t</i> = ' + mn(p[bp[0]]) + ' 에서는 속도가 0 이 아니다' : '<i>x</i> = ' + mn(p[bp[0]]) + ' 에서는 <i>f</i>′(<i>x</i>) = 0 이 아니다') : (ba.length > 1 ? '붉은 칸들의' : '붉은 칸의') + (k === 'move' ? ' 방향이 반대다' : ' 증가와 감소가 반대다'))) requestAnimationFrame(lp); return; }
          q = pos(x, mix); ball = { x: q.x, y: q.y - 8 - (k === 'move' ? 7 * Math.abs(Math.sin(e / 110)) : 0), r: u * 12 };
          if (nx < p.length && x >= p[nx]) { var z = pos(p[nx], mix); if (xe == null) { tags[nx] = { t: r.tag[nx], x: k === 'move' ? z.x + (nx % 2 ? 40 : -40) : z.x, y: k === 'move' ? z.y : z.y + (s[nx] < 0 && s[nx + 1] > 0 ? -24 : 24), w: r.tag[nx].length > 3 ? 76 : 40 }; SND.sfx('key', 1 + .25 * nx, 1); } nx++; }
          draw(); if (u < 1) return requestAnimationFrame(lp); shot(ball);
        })(t0);
      };
      if (DEV) window.__route = function (np, ns) { if (np && !busy && !done) { p = np.slice(); if (ns) s = ns.slice(); draw(); } return { p: p.slice(), s: s.slice(), sol: r.sol, ss: r.s || [], k: k, busy: busy, done: done, bad: bad, px: p.map(function (t) { return k === 'band' ? G.Y(t) : X(t); }), cards: s.map(function (_, i) { return cardAt(i); }), ux: k === 'band' ? G.sy : (R - L) / (x1 - x0), L: L, x0: x0, st: st }; };
      draw(); fitCv(cv);
    }
    /*ACT4 끝*/
    // ── 먼저 가 있기: 앞서 떨어진 자리를 보고, 이번에 떨어질 자리에 라켓을 먼저 둔다 ──
    /* 옆에서 본 코트다. 네트가 0 이고 바닥의 눈금이 자리다. 수열의 아는 항(r.seq 의 수)에는 셔틀콕이 놓여 있다.
       라켓을 좌우로 끌어 놓고 단추를 누르면 셔틀콕이 실제로 날아와 r.ans 에 떨어진다. 라켓이 거기 있으면 받아넘기고, 아니면 바닥에 떨어진다(실수 한 번, 풀이를 보고 다음 판).
       r = { q, seq: [수 또는 null …], ans, max, s0 라켓의 처음 자리, why } */
    function courtRound(r) {
      shell(cq(r.q, 'min-height:0;word-break:keep-all') + '<canvas class="plot" id="pl" width="320" height="212" style="touch-action:none"></canvas><div style="padding:4px 12px 12px"><button class="btn y" id="cgo" style="width:100%;min-height:54px;font-size:18px">' + esc(a.okb || '여기서 기다린다') + '</button></div><div id="why" class="solk"></div>', a.how + (lvAt(REC[c.id]) === 1 ? ' 이웃한 두 항의 차나 비가 일정하다.' : ''));
      $('#play .actq').style.wordBreak = 'keep-all';
      var cv = $('#pl'), g = hiDpi(cv), W = 320, H = 212, PL = 30, PR = 16, FY = 158, M = r.max || 20, pos = r.s0 || 0, dn = false, busy = false, res = null, sh = null;
      function X(v) { return PL + v / M * (W - PL - PR); }
      function tag(x, y, t, bg, fg) {
        g.font = '12px Galmuri11'; var w = Math.max(22, g.measureText(t).width + 10); x = Math.max(w / 2 + 2, Math.min(W - w / 2 - 2, x));
        g.fillStyle = bg; g.strokeStyle = '#0f0e26'; g.lineWidth = 2; g.beginPath(); if (g.roundRect) g.roundRect(x - w / 2, y - 10, w, 20, 6); else g.rect(x - w / 2, y - 10, w, 20); g.fill(); g.stroke();
        g.fillStyle = fg; g.textAlign = 'center'; g.fillText(t, x, y + 4);
      }
      function cock(x, y, ang, col) {   // 코르크가 (x, y) 에 있고 깃은 ang 의 반대쪽으로 벌어진다
        g.save(); g.translate(x, y); g.rotate(ang);
        g.fillStyle = col; g.beginPath(); g.moveTo(-2, 0); g.lineTo(-15, -7); g.lineTo(-15, 7); g.closePath(); g.fill();
        g.strokeStyle = '#0f0e26'; g.lineWidth = 1; g.beginPath(); g.moveTo(-5, 0); g.lineTo(-15, 0); g.stroke();
        g.fillStyle = '#f2d45c'; g.beginPath(); g.arc(0, 0, 4, 0, 7); g.fill(); g.restore();
      }
      function draw() {
        var i, x = X(pos), col = res ? (res.ok ? '#6fe3a5' : '#ff5a6e') : '#f2d45c';
        g.fillStyle = '#0f0e26'; g.fillRect(0, 0, W, H); g.fillStyle = '#17153c'; g.fillRect(0, FY, W, H - FY);
        g.strokeStyle = '#a7a3e0'; g.lineWidth = 2; g.beginPath(); g.moveTo(0, FY); g.lineTo(W, FY); g.stroke();
        g.lineWidth = 1.5; g.font = '10px Galmuri11'; g.textAlign = 'center';
        for (i = 0; i <= M; i++) { g.strokeStyle = i % 5 ? '#4a4686' : '#a7a3e0'; g.beginPath(); g.moveTo(X(i), FY + 1); g.lineTo(X(i), FY + (i % 5 ? 5 : 9)); g.stroke(); if (i % 5 === 0) { g.fillStyle = '#8480bd'; g.fillText(String(i), X(i), FY + 22); } }
        // 네트
        g.strokeStyle = '#a7a3e0'; g.lineWidth = 3; g.beginPath(); g.moveTo(X(0), FY); g.lineTo(X(0), FY - 54); g.stroke(); g.fillStyle = '#e9e4ff'; g.fillRect(X(0) - 3, FY - 58, 6, 5);
        // 라켓
        g.strokeStyle = '#c9a15c'; g.lineWidth = 3.5; g.lineCap = 'round'; g.beginPath(); g.moveTo(x, FY - 3); g.lineTo(x, FY - 23); g.stroke(); g.lineCap = 'butt';
        g.save(); g.beginPath(); g.ellipse(x, FY - 38, 10, 15, 0, 0, 7); g.clip(); g.strokeStyle = col + '88'; g.lineWidth = 1; g.beginPath(); for (i = -2; i <= 2; i++) { g.moveTo(x + i * 5, FY - 54); g.lineTo(x + i * 5, FY - 22); } for (i = 0; i < 6; i++) { g.moveTo(x - 11, FY - 52 + i * 5.6); g.lineTo(x + 11, FY - 52 + i * 5.6); } g.stroke(); g.restore();
        g.strokeStyle = col; g.lineWidth = 2.5; g.beginPath(); g.ellipse(x, FY - 38, 10, 15, 0, 0, 7); g.stroke();
        // 앞서 떨어진 셔틀콕과 그 자리
        r.seq.forEach(function (v) { if (v == null) return; cock(X(v), FY - 4, Math.PI / 2, '#b9b4e8'); tag(X(v), FY - 32, String(v), '#17153c', '#e9e4ff'); });
        // 놓쳤을 때: 실제로 떨어진 자리
        if (res && !res.ok) { g.strokeStyle = '#6fe3a5'; g.lineWidth = 2.5; g.setLineDash([5, 5]); g.beginPath(); g.arc(X(r.ans), FY - 9, 16, 0, 7); g.stroke(); g.setLineDash([]); cock(X(r.ans), FY - 4, Math.PI / 2, '#e9e4ff'); tag(X(r.ans), FY - 38, String(r.ans), '#6fe3a5', '#12112a'); }
        if (!sh) tag(x, FY - 68, String(pos), col, '#12112a');
        if (sh) cock(sh.x, sh.y, sh.a, '#e9e4ff');
      }
      function setP(e) { var q = cv.getBoundingClientRect(), v = Math.max(0, Math.min(M, Math.round(((e.clientX - q.left) / q.width * W - PL) / (W - PL - PR) * M))); if (v !== pos) { pos = v; SND.sfx('tick', 1, .8); buzz(5); draw(); } }
      ownTouch(cv);
      cv.onpointerdown = function (e) { if (busy || res) return; dn = true; try { cv.setPointerCapture(e.pointerId); } catch (x) {} setP(e); };
      cv.onpointermove = function (e) { if (dn && !busy && !res) setP(e); };
      cv.onpointerup = cv.onpointercancel = function () { dn = false; };
      function bez(p0, p1, p2, t) { var u = 1 - t; return { x: u * u * p0[0] + 2 * u * t * p1[0] + t * t * p2[0], y: u * u * p0[1] + 2 * u * t * p1[1] + t * t * p2[1], a: Math.atan2(u * (p1[1] - p0[1]) + t * (p2[1] - p1[1]), u * (p1[0] - p0[0]) + t * (p2[0] - p1[0])) }; }
      function fly(p0, p1, p2, ms, end) { var st = performance.now(); (function loop(now) { if (ep !== EP || $('#pl') !== cv) return; var t = Math.min(1, Math.max(0, now - st) / ms); sh = bez(p0, p1, p2, t); draw(); if (t < 1) requestAnimationFrame(loop); else end(); })(st); }
      function fin(ok) { busy = false; sh = null; res = { ok: ok }; $('#cgo').parentNode.style.display = 'none'; if (ok) SND.sfx('ok'); draw(); why(ok ? '받았다' : '셔틀콕은 ' + r.ans + ' 에 떨어졌다', r.why || ''); }
      $('#cgo').onclick = function () {
        if (busy || res) return; busy = true; dn = false; $('#cgo').disabled = true; SND.sfx('tap');
        var hit = pos === r.ans, p0 = [X(0) - 26, FY - 64], p2 = [X(r.ans), hit ? FY - 38 : FY - 4];
        fly(p0, [p0[0] + (p2[0] - p0[0]) * .6, -50], p2, 1050, function () {
          if (hit) { SND.sfx('hit'); buzz([15, 30, 40]); return fly(p2, [p2[0] * .45, FY - 210], [-30, FY - 120], 460, function () { fin(true); }); }
          sh = null; if (miss()) return; fin(false);
        });
      };
      if (DEV) window.__court = function (v) { if (v != null && !busy && !res) { pos = v; draw(); } return { pos: pos, ans: r.ans, busy: busy, res: res }; };
      draw();
    }
    // ── 받는 사람: 봉투(적분)에서 받는 사람(구한 것)까지 선을 긋는다 ──
    /* 왼쪽이 봉투(r.L), 오른쪽이 받는 사람(r.R, 섞어서 보인다). r.pair[i] 가 i 번째 봉투의 주인이다. 받는 사람이 봉투보다 많으면 남는 것은 주인이 없는 이름이다.
       봉투에서 끌어다 받는 사람 위에서 놓으면 이어진다(봉투를 누른 다음 받는 사람을 눌러도 된다). 「부친다」를 누르면 그때 이어져 있는 것만 본다.
       맞은 짝은 초록으로 굳고, 틀린 봉투는 선이 끊겨 돌아온다(한 번 누를 때 실수는 한 번만 센다). r = { q, L, R, pair, why } */
    function linkRound(r) {
      var nL = r.L.length, ord = r.R.map(function (_, j) { return j; });
      do { ord.sort(function () { return Math.random() - .5; }); } while (ord.slice(0, nL).every(function (v, i) { return v === r.pair[i]; }));
      shell(cq(r.q, 'min-height:0;word-break:keep-all') + '<div class="lk" id="lk"><svg class="lkl" id="lkl"></svg><div class="lkc">' + r.L.map(function (t, i) { return '<div class="lke" data-i="' + i + '"><div>' + MX.html(t) + '</div></div>'; }).join('') + '</div><div class="lkc">' + ord.map(function (j) { return '<div class="lkr" data-j="' + j + '"><div>' + MX.html(r.R[j]) + '</div></div>'; }).join('') + '</div></div><div style="padding:4px 12px 12px"><button class="btn y" id="lgo" style="width:100%;min-height:54px;font-size:18px" disabled>' + esc(a.okb || '부친다') + '</button></div><div id="why" class="solk"></div>', a.how + (lvAt(REC[c.id]) === 1 ? ' 미분하면 적분 기호 안의 식이 되는 함수를 찾는다.' : ''));
      $('#play .actq').style.wordBreak = 'keep-all';
      var box = $('#lk'), svg = $('#lkl'), eL = [], eR = [], to = [], lock = [], bad = [], sel = -1, dr = null, busy = false, done = false;
      [].slice.call(box.querySelectorAll('.lke')).forEach(function (el) { eL[+el.dataset.i] = el; to.push(-1); lock.push(false); bad.push(false); });
      [].slice.call(box.querySelectorAll('.lkr')).forEach(function (el) { eR[+el.dataset.j] = el; });
      function pt(el, left) { var b = box.getBoundingClientRect(), q = el.getBoundingClientRect(); return [(left ? q.left - 1 : q.right + 1) - b.left, q.top + q.height / 2 - b.top]; }
      function curve(p, q) { var m = ((p[0] + q[0]) / 2).toFixed(1); return 'M' + p[0].toFixed(1) + ' ' + p[1].toFixed(1) + 'C' + m + ' ' + p[1].toFixed(1) + ' ' + m + ' ' + q[1].toFixed(1) + ' ' + q[0].toFixed(1) + ' ' + q[1].toFixed(1); }
      function refresh() {
        var h = '', used = {}, i;
        for (i = 0; i < nL; i++) if (to[i] >= 0) { used[to[i]] = lock[i] ? 2 : 1; h += '<path class="' + (lock[i] ? 'ok' : bad[i] ? 'no' : '') + '" d="' + curve(pt(eL[i], 0), pt(eR[to[i]], 1)) + '"/>'; }
        if (dr && dr.mv) h += '<path class="dr" d="' + curve(pt(eL[dr.i], 0), [dr.x, dr.y]) + '"/>';
        svg.innerHTML = h;
        eL.forEach(function (el, k) { el.className = 'lke' + (lock[k] ? ' ok' : bad[k] ? ' no' : to[k] >= 0 ? ' on' : '') + (sel === k ? ' sel' : ''); });
        eR.forEach(function (el, j) { el.className = 'lkr' + (used[j] === 2 ? ' ok' : used[j] ? ' on' : '') + (dr && dr.over === j ? ' hot' : ''); });
        $('#lgo').disabled = busy || done || !to.some(function (v, k) { return v >= 0 && !lock[k]; });
      }
      function link(i, j) {
        if (lock[i] || busy || done) return;
        for (var k = 0; k < nL; k++) if (to[k] === j) { if (lock[k]) return; to[k] = -1; }
        to[i] = j; SND.sfx('tick', 1, .8); buzz(8);
      }
      function over(e) { var el = document.elementFromPoint(e.clientX, e.clientY); el = el && el.closest ? el.closest('.lkr') : null; return el && box.contains(el) ? +el.dataset.j : -1; }
      eL.forEach(function (el, i) {
        ownTouch(el);
        el.onpointerdown = function (e) { if (lock[i] || busy || done) return; var b = box.getBoundingClientRect(); dr = { i: i, x: e.clientX - b.left, y: e.clientY - b.top, sx: e.clientX, sy: e.clientY, mv: false, over: -1 }; try { el.setPointerCapture(e.pointerId); } catch (x) {} };
        el.onpointermove = function (e) { if (!dr || dr.i !== i) return; var b = box.getBoundingClientRect(); dr.x = e.clientX - b.left; dr.y = e.clientY - b.top; if (Math.hypot(e.clientX - dr.sx, e.clientY - dr.sy) > 8) dr.mv = true; dr.over = dr.mv ? over(e) : -1; refresh(); };
        el.onpointerup = el.onpointercancel = function (e) {
          if (!dr || dr.i !== i) return; var d = dr, j; dr = null;
          if (e.type === 'pointerup') { if (d.mv) { j = over(e); if (j >= 0) link(i, j); sel = -1; } else { sel = sel === i ? -1 : i; SND.sfx('tap'); } }
          refresh();
        };
      });
      eR.forEach(function (el, j) { el.onclick = function () { if (sel < 0) return; link(sel, j); sel = -1; refresh(); }; });
      $('#lgo').onclick = function () {
        if (busy || done) return; var good = [], wrong = [], i;
        for (i = 0; i < nL; i++) if (to[i] >= 0 && !lock[i]) (to[i] === r.pair[i] ? good : wrong).push(i);
        if (!good.length && !wrong.length) return;
        if (wrong.length && miss()) return;
        busy = true; sel = -1; good.forEach(function (k) { lock[k] = true; }); wrong.forEach(function (k) { bad[k] = true; });
        if (good.length) { SND.sfx('ok'); buzz(20); }
        refresh();
        setTimeout(function () {
          if (ep !== EP || $('#lk') !== box) return;
          wrong.forEach(function (k) { bad[k] = false; to[k] = -1; }); busy = false;
          if (lock.every(function (v) { return v; })) { done = true; refresh(); $('#lgo').parentNode.style.display = 'none'; SND.sfx('key', .55, .8); return why('모두 주인을 찾았다', r.why || ''); }
          refresh(); if (wrong.length) toast('주인이 아닌 봉투는 돌아왔다');
        }, wrong.length ? 700 : 350);
      };
      if (DEV) window.__link = function (go) { if (go && !busy && !done) { for (var k = 0; k < nL; k++) if (!lock[k]) to[k] = r.pair[k]; refresh(); } return { to: to.slice(), pair: r.pair, lock: lock.slice(), ord: ord, busy: busy, done: done }; };
      refresh(); requestAnimationFrame(function () { if ($('#lk') === box) refresh(); });
    }
    // ── 걸음 묶기: Σ 가 가리키는 항만큼 칸을 끌어서 묶는다 ──
    /* 띠의 칸이 차례로 a₁, a₂, … 이다(r.cells). 한 칸에서 다른 칸까지 끌면 그 사이가 묶인다. 「묶는다」를 누르면 묶은 범위가 r.lo ~ r.hi(1부터 센다)와 같은지 본다.
       틀리면 실수 한 번, 같은 판을 다시. 합은 맞힌 뒤에만 보인다. r = { q, cells, lo, hi, why } */
    function spanRound(r) {
      var n = r.cells.length;
      shell(cq(r.q, 'min-height:0;word-break:keep-all') + '<div class="sp" id="sp"><div class="spb" id="spb"></div><div class="spr">' + r.cells.map(function (v, i) { return '<div class="spc"><b>' + v + '</b><span>' + MX.html('<i>a</i><sub>' + (i + 1) + '</sub>') + '</span></div>'; }).join('') + '</div></div><div style="padding:4px 12px 12px"><button class="btn y" id="sgo" style="width:100%;min-height:54px;font-size:18px" disabled>' + esc(a.okb || '묶는다') + '</button></div><div id="why" class="solk"></div>', a.how + (lvAt(REC[c.id]) === 1 ? ' <i>k</i> 에 아래의 수부터 위의 수까지 차례로 대입한다.' : ''));
      $('#play .actq').style.wordBreak = 'keep-all';
      var box = $('#sp'), br = $('#spb'), cs = [].slice.call(box.querySelectorAll('.spc')), lo = 0, hi = 0, st = 0, dn = false, done = false;
      function at(e) { for (var k = 0; k < n - 1; k++) if (e.clientX < cs[k].getBoundingClientRect().right + 2) break; return k + 1; }
      function show() {
        cs.forEach(function (el, k) { el.classList.toggle('on', lo > 0 && k + 1 >= lo && k + 1 <= hi); });
        if (lo > 0) { var b = box.getBoundingClientRect(), p = cs[lo - 1].getBoundingClientRect(), q = cs[hi - 1].getBoundingClientRect(); br.style.display = 'block'; br.style.left = (p.left - b.left - 3) + 'px'; br.style.width = (q.right - p.left + 6) + 'px'; } else br.style.display = 'none';
        $('#sgo').disabled = !lo || done;
      }
      function set(v0, v1) { var l = Math.min(v0, v1), h = Math.max(v0, v1); if (l === lo && h === hi) return; lo = l; hi = h; SND.sfx('tick', 1, .8); buzz(5); show(); }
      ownTouch(box);
      box.onpointerdown = function (e) { if (done) return; dn = true; try { box.setPointerCapture(e.pointerId); } catch (x) {} st = at(e); br.className = 'spb'; lo = 0; set(st, st); };
      box.onpointermove = function (e) { if (dn && !done) set(st, at(e)); };
      box.onpointerup = box.onpointercancel = function () { dn = false; };
      $('#sgo').onclick = function () {
        if (done || !lo) return;
        if (lo !== r.lo || hi !== r.hi) { if (miss()) return; br.className = 'spb'; void br.offsetWidth; br.className = 'spb no'; return; }
        done = true; dn = false; SND.sfx('ok'); buzz([15, 30, 40]); br.className = 'spb ok'; br.innerHTML = '<b>' + r.cells.slice(lo - 1, hi).reduce(function (s, v) { return s + v; }, 0) + '</b>'; show();
        $('#sgo').parentNode.style.display = 'none'; why('묶었다', r.why || '');
      };
      if (DEV) window.__span = function (l, h) { if (l != null && !done) { lo = l; hi = h; br.className = 'spb'; show(); } return { lo: lo, hi: hi, want: [r.lo, r.hi], done: done }; };
      show();
    }
    // ── 칠하기: 넓이가 되는 부분을 눌러서 칠한다 ──
    /* 세로 격자선(정수)과 곡선 · x축이 그림을 칸으로 나눈다. 칸을 누르거나 문질러 칠하고(칠한 칸에서 시작하면 지워진다) 「다 칠했다」를 누르면 칠한 칸이 답과 같은지 본다.
       x축 위의 칸은 따뜻한 색, 아래의 칸은 차가운 색이 된다. 곡선끼리, 곡선과 x축은 정수인 x 에서만 만나게 잡는다(한 칸 안에서 위아래가 바뀌지 않게).
       답은 x 가 r.from 부터 r.to 까지인 칸 가운데 r.a 의 두 경계 사이에 낀 칸이다. 경계 이름은 'f' 'g' '0'(x축). 틀리면 실수 한 번, 넘쳤는지 비었는지만 알려 주고 같은 판을 다시.
       r = { q, f: 계수(낮은 차수부터), g: 계수 또는 [], x0, x1, y0, y1, a: [이름, 이름], from, to, why } */
    function paintRound(r) {
      shell(cq(r.q, 'min-height:0;word-break:keep-all') + '<canvas class="plot" id="pl" width="320" height="236" style="touch-action:none"></canvas><div style="padding:4px 12px 12px"><button class="btn y" id="pgo" style="width:100%;min-height:54px;font-size:18px">' + esc(a.okb || '다 칠했다') + '</button></div><div id="why" class="solk"></div>', a.how + (lvAt(REC[c.id]) === 1 ? ' 경계가 되는 선을 먼저 찾는다.' : ''));
      $('#play .actq').style.wordBreak = 'keep-all';
      var cv = $('#pl'), g = hiDpi(cv), W = 320, H = 236, PL = 26, PR = 18, PT = 14, PB = 24, x0 = r.x0, x1 = r.x1, y0 = r.y0, y1 = r.y1, cells = [], on = {}, want = {}, dn = false, mode = true, last = '', done = false, tm = 0;
      var fns = { 0: function () { return 0; }, f: function (x) { return MG.pv(r.f, x); }, B: function () { return y0; }, T: function () { return y1; } };
      if (r.g && r.g.length) fns.g = function (x) { return MG.pv(r.g, x); };
      function X(x) { return PL + (x - x0) / (x1 - x0) * (W - PL - PR); }
      function Y(y) { return H - PB - (y - y0) / (y1 - y0) * (H - PT - PB); }
      function cl(v) { return Math.max(y0, Math.min(y1, v)); }
      (function () {
        for (var i = x0; i < x1; i++) {
          var m = i + .5, bs = ['B'].concat(['0', 'f'].concat(fns.g ? ['g'] : []).sort(function (p, q) { return fns[p](m) - fns[q](m); }), ['T']);
          for (var k = 0; k + 1 < bs.length; k++) {
            var cc = { x: i, lo: bs[k], hi: bs[k + 1], key: i + ':' + bs[k] + bs[k + 1], cool: (cl(fns[bs[k]](m)) + cl(fns[bs[k + 1]](m))) / 2 < 0 };
            if (cl(fns[cc.hi](m)) - cl(fns[cc.lo](m)) < 1e-6) continue;   // 높이가 없는 칸(그림의 맨 아래가 x축일 때)
            cells.push(cc);
            if (i >= r.from && i + 1 <= r.to && ((cc.lo === r.a[0] && cc.hi === r.a[1]) || (cc.lo === r.a[1] && cc.hi === r.a[0]))) want[cc.key] = true;
          }
        }
      })();
      function at(e) {
        var q = cv.getBoundingClientRect(), x = x0 + ((e.clientX - q.left) / q.width * W - PL) / (W - PL - PR) * (x1 - x0), y = y0 + (H - PB - (e.clientY - q.top) / q.height * H) / (H - PT - PB) * (y1 - y0), i = Math.floor(x), k;
        if (x < x0 || x >= x1 || y < y0 || y > y1) return null;
        for (k = 0; k < cells.length; k++) if (cells[k].x === i && y >= cl(fns[cells[k].lo](x)) && y <= cl(fns[cells[k].hi](x))) return cells[k];
        return null;
      }
      function shape(cc) { var k, x, N = 16; g.beginPath(); for (k = 0; k <= N; k++) { x = cc.x + k / N; if (k) g.lineTo(X(x), Y(cl(fns[cc.hi](x)))); else g.moveTo(X(x), Y(cl(fns[cc.hi](x)))); } for (k = N; k >= 0; k--) { x = cc.x + k / N; g.lineTo(X(x), Y(cl(fns[cc.lo](x)))); } g.closePath(); }
      function line(fn, col) { var n = (x1 - x0) * 24, k, x, y, pen = false; g.strokeStyle = col; g.lineWidth = 2.5; g.lineJoin = 'round'; g.beginPath(); for (k = 0; k <= n; k++) { x = x0 + (x1 - x0) * k / n; y = fn(x); if (y < y0 - 1e-9 || y > y1 + 1e-9) { pen = false; continue; } if (pen) g.lineTo(X(x), Y(y)); else { g.moveTo(X(x), Y(y)); pen = true; } } g.stroke(); }
      function label(t, x, y) { g.lineWidth = 3; g.strokeStyle = '#0f0e26'; g.strokeText(t, x, y); g.fillText(t, x, y); }
      function draw() {
        var i;
        g.fillStyle = '#0f0e26'; g.fillRect(0, 0, W, H);
        cells.forEach(function (cc) { if (!on[cc.key]) return; shape(cc); g.fillStyle = cc.cool ? '#4f9be0' : '#f0a35a'; g.fill(); });
        // 세로 격자선
        g.strokeStyle = '#3b3770'; g.lineWidth = 1; g.setLineDash([3, 4]); g.beginPath(); for (i = x0; i <= x1; i++) { g.moveTo(X(i), Y(y0)); g.lineTo(X(i), Y(y1)); } g.stroke(); g.setLineDash([]);
        // 좌표축
        g.strokeStyle = '#a7a3e0'; g.fillStyle = '#a7a3e0'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(X(x0) - 10, Y(0)); g.lineTo(X(x1) + 9, Y(0)); g.moveTo(X(0), Y(y0) + 4); g.lineTo(X(0), Y(y1) - 4); g.stroke();
        g.beginPath(); g.moveTo(X(x1) + 14, Y(0)); g.lineTo(X(x1) + 7, Y(0) - 4); g.lineTo(X(x1) + 7, Y(0) + 4); g.fill(); g.beginPath(); g.moveTo(X(0), Y(y1) - 10); g.lineTo(X(0) - 4, Y(y1) - 3); g.lineTo(X(0) + 4, Y(y1) - 3); g.fill();
        line(fns.f, '#e9e4ff'); if (fns.g) line(fns.g, '#ff9ec7');
        if (done) { g.strokeStyle = '#6fe3a5'; g.lineWidth = 3; g.lineJoin = 'round'; cells.forEach(function (cc) { if (want[cc.key]) { shape(cc); g.stroke(); } }); }
        g.font = '11px Galmuri11'; g.textAlign = 'center'; g.fillStyle = '#e9e4ff';
        for (i = x0; i <= x1; i++) label(i ? String(i).replace('-', '−') : 'O', X(i) - 8, i && fns.f(i - .15) < 0 ? Y(0) - 6 : Y(0) + 14);   // 곡선이 x축 아래로 지나는 자리에서는 숫자를 축 위에 쓴다(칠한 색에 묻히지 않게)
        label('x', X(x1) + 11, Y(0) + 16); label('y', X(0) - 10, Y(y1) + 6);
      }
      function put(e) { var cc = at(e); if (!cc || cc.key === last) return; last = cc.key; if (!!on[cc.key] === mode) return; on[cc.key] = mode; SND.sfx('tick', 1, mode ? 1 : .7); buzz(6); draw(); }
      ownTouch(cv);
      cv.onpointerdown = function (e) { if (done) return; var cc = at(e); if (!cc) return; dn = true; try { cv.setPointerCapture(e.pointerId); } catch (x) {} mode = !on[cc.key]; last = ''; put(e); };
      cv.onpointermove = function (e) { if (dn && !done) put(e); };
      cv.onpointerup = cv.onpointercancel = function () { dn = false; };
      $('#pgo').onclick = function () {
        if (done) return; var more = 0, less = 0;
        cells.forEach(function (cc) { if (on[cc.key] && !want[cc.key]) more++; if (!on[cc.key] && want[cc.key]) less++; });
        if (!more && !less) { done = true; dn = false; SND.sfx('ok'); buzz([15, 30, 40]); $('#pgo').parentNode.style.display = 'none'; draw(); return why('맞게 칠했다', r.why || ''); }
        if (miss()) return;
        clearTimeout(tm); why(more && less ? '넘친 데도 있고 빈 데도 있다' : more ? '넘치게 칠한 데가 있다' : '아직 빈 데가 있다', '', false);
        tm = setTimeout(function () { if (ep === EP && $('#pl') === cv && !done) $('#why').innerHTML = ''; }, 1800);
      };
      if (DEV) window.__paint = function (go) { if (go && !done) { on = {}; Object.keys(want).forEach(function (k) { on[k] = true; }); draw(); } return { cells: cells.map(function (cc) { return cc.key; }), want: Object.keys(want), on: Object.keys(on).filter(function (k) { return on[k]; }), done: done }; };
      draw();
    }
    // ── 받침점: 확률을 무게로 올려 놓고, 수평이 되는 자리(평균)에 받침점을 둔다 ──
    /* 막대 위 x 의 자리마다 확률만큼 추가 쌓여 있다(분모를 통분한 개수). 받침점을 좌우로 끌어 놓고(반 칸씩 걸린다) 「손을 뗀다」를 누르면 막대가 실제로 기운다.
       추의 무게와 받침점까지의 거리를 곱해 더한 값이 0 이면 수평이다. 그 자리가 E(X) 다. 기울면 실수 한 번, 어느 쪽으로 기울었는지 보고 같은 판을 다시.
       r = { q, xs: [값 …], ps: [[분자, 분모] …], tab: 표를 보일지, min, max, s0 받침점의 처음 자리, ans, why } */
    function beamRound(r) {
      function gd(p, q) { return q ? gd(q, p % q) : p; }
      var D = r.ps.reduce(function (m, p) { return m * p[1] / gd(m, p[1]); }, 1), ns = r.ps.map(function (p) { return p[0] * D / p[1]; });
      var pf = function (p) { return p[1] === 1 ? String(p[0]) : '<span class="fr"><span>' + p[0] + '</span><span>' + p[1] + '</span></span>'; };
      var tb = r.tab === false ? '' : '<div class="pt" style="grid-template-columns:auto repeat(' + r.xs.length + ',1fr) auto"><span>' + MX.html('<i>X</i>') + '</span>' + r.xs.map(function (v) { return '<span>' + MX.html(String(v)) + '</span>'; }).join('') + '<span>합계</span><span>' + MX.html('<span class="up">P</span>(<i>X</i> = <i>x</i>)') + '</span>' + r.ps.map(function (p) { return '<span>' + MX.html(pf(p)) + '</span>'; }).join('') + '<span>' + MX.html('1') + '</span></div>';
      shell('<div class="cardq" style="min-height:0;display:block;word-break:keep-all"><div>' + MX.html(r.q) + '</div>' + tb + '</div><canvas class="plot" id="pl" width="320" height="196" style="touch-action:none"></canvas><div style="padding:4px 12px 12px"><button class="btn y" id="bgo" style="width:100%;min-height:54px;font-size:18px">' + esc(a.okb || '손을 뗀다') + '</button></div><div id="why" class="solk"></div>', a.how + (lvAt(REC[c.id]) === 1 ? ' 값마다 확률을 곱해서 더한 자리다.' : ''));
      $('#play .actq').style.wordBreak = 'keep-all';
      var cv = $('#pl'), g = hiDpi(cv), W = 320, H = 196, PL = 38, PR = 38, BY = 108, GY = 162, mn = r.min, mx = r.max, m = r.s0, th = 0, dn = false, busy = false, done = false, tm = 0, u = Math.min(24, Math.floor(100 / Math.max.apply(null, ns)));
      function X(v) { return PL + (v - mn) / (mx - mn) * (W - PL - PR); }
      function draw() {
        var i, ax = X(m), ay = BY + 16, col = done ? '#6fe3a5' : '#7fd3f5';
        g.fillStyle = '#0f0e26'; g.fillRect(0, 0, W, H); g.fillStyle = '#17153c'; g.fillRect(0, GY, W, H - GY);
        g.strokeStyle = '#3b3770'; g.lineWidth = 2; g.beginPath(); g.moveTo(0, GY); g.lineTo(W, GY); g.stroke();
        // 받침점
        g.fillStyle = col; g.beginPath(); g.moveTo(ax, ay); g.lineTo(ax - 21, GY); g.lineTo(ax + 21, GY); g.closePath(); g.fill();
        // 막대와 추. 받침점의 꼭짓점을 중심으로 기운다
        g.save(); g.translate(ax, ay); g.rotate(th); g.translate(-ax, -ay);
        g.fillStyle = '#c9c5f0'; g.fillRect(X(mn) - 18, BY, X(mx) - X(mn) + 36, 16);
        g.font = '11px Galmuri11'; g.textAlign = 'center'; g.fillStyle = '#1e1a33'; for (i = mn; i <= mx; i++) g.fillText(String(i), X(i), BY + 12);
        g.fillStyle = '#f2d45c'; r.xs.forEach(function (v, j) { for (var k = 0; k < ns[j]; k++) g.fillRect(X(v) - 11, BY - (k + 1) * u, 22, u - 1.5); });
        g.restore();
        // 받침점의 자리
        g.fillStyle = col; g.strokeStyle = '#0f0e26'; g.lineWidth = 2; g.beginPath(); if (g.roundRect) g.roundRect(ax - 15, GY + 4, 30, 28, 6); else g.rect(ax - 15, GY + 4, 30, 28); g.fill(); g.stroke();
        g.fillStyle = '#12112a';
        if (m === Math.round(m)) { g.font = '14px Galmuri11'; g.fillText(String(m), ax, GY + 23); } else { g.font = '10px Galmuri11'; g.fillText(String(m * 2), ax, GY + 16); g.fillText('2', ax, GY + 29); g.fillRect(ax - 7, GY + 18, 14, 1.5); }
      }
      function setM(e) { var q = cv.getBoundingClientRect(), v = mn + ((e.clientX - q.left) / q.width * W - PL) / (W - PL - PR) * (mx - mn); v = Math.max(mn, Math.min(mx, Math.round(v * 2) / 2)); if (v !== m) { m = v; SND.sfx('tick', 1, .8); buzz(5); draw(); } }
      ownTouch(cv);
      cv.onpointerdown = function (e) { if (busy || done) return; dn = true; try { cv.setPointerCapture(e.pointerId); } catch (x) {} setM(e); };
      cv.onpointermove = function (e) { if (dn && !busy && !done) setM(e); };
      cv.onpointerup = cv.onpointercancel = function () { dn = false; };
      $('#bgo').onclick = function () {
        if (busy || done) return; busy = true; dn = false; $('#bgo').disabled = true; clearTimeout(tm); $('#why').innerHTML = ''; SND.sfx('tap');
        var tq = 0, st = performance.now(); r.xs.forEach(function (v, j) { tq += ns[j] * (v - m); });
        var ok = Math.abs(tq) < 1e-9, sg = tq > 0 ? 1 : -1, arm = sg > 0 ? X(mx) + 18 - X(m) : X(m) - X(mn) + 18, lim = Math.min(.4, Math.asin(Math.min(.95, 37 / arm))), ms = ok ? 900 : 620;
        (function loop(now) {
          if (ep !== EP || $('#pl') !== cv) return;
          var t = Math.min(1, Math.max(0, now - st) / ms);
          th = ok ? .035 * Math.sin(t * Math.PI * 4) * (1 - t) : sg * lim * (t < .8 ? Math.pow(t / .8, 2) : 1 - .07 * Math.sin((t - .8) / .2 * Math.PI));
          draw(); if (t < 1) return requestAnimationFrame(loop);
          if (ok) { th = 0; done = true; busy = false; SND.sfx('ok'); buzz([15, 30, 40]); $('#bgo').parentNode.style.display = 'none'; draw(); return why('수평이다', r.why || ''); }
          if (miss()) return;
          why(sg > 0 ? '오른쪽으로 기울었다' : '왼쪽으로 기울었다', '', false);
          tm = setTimeout(function () { if (ep !== EP || $('#pl') !== cv) return; th = 0; busy = false; $('#bgo').disabled = false; $('#why').innerHTML = ''; draw(); }, 1500);
        })(st);
      };
      if (DEV) window.__beam = function (v) { if (v != null && !busy && !done) { m = v; draw(); } return { m: m, ans: r.ans, th: th, busy: busy, done: done }; };
      draw();
    }
    // ── 찾기 활동: 세 곳마다 손으로 푸는 작은 수수께끼가 있다 ──
    function hunt() {
      var parts = (a.how.split('. ').pop() || '').replace(/\.$/, '').split(' · '), seen = hunt.seen || (hunt.seen = {});
      function found() { var n = 0; for (var k in seen) n++; return n; }
      // 흔적을 하나 찾을 때마다 두 판씩 푼다. 어느 곳부터 찾든 판은 앞에서부터 차례로 나온다
      function legs(i) {
        var n = found() * 2; if (n >= a.rounds.length) { seen[i] = 1; return found() >= a.hunt.length ? finish() : draw(); }
        leg = { from: n, to: Math.min(n + 2, a.rounds.length), end: function () { leg = null; seen[i] = 1; if (found() >= a.hunt.length) finish(); else draw(); } }; ri = n; play();
      }
      function draw() {
        shell('<div class="items">' + a.hunt.map(function (h, i) { return '<button data-i="' + i + '" class="' + (seen[i] ? 'done' : '') + '"><span class="n">' + (seen[i] ? '✓' : '?') + '</span>' + esc(parts[i] || h.spot) + (seen[i] ? '' : '<span class="go">살펴보기 ▶</span>') + '</button>'; }).join('') + '</div><p class="small" style="padding:12px">' + (re ? '3곳을 모두 살펴보면 끝난다.' : '3곳을 모두 살펴보면 이야기가 이어진다.') + '</p>');
        $('#pbody').querySelectorAll('.items button').forEach(function (b) { b.onclick = function () {
          var i = +b.dataset.i, h = a.hunt[i], tell = function () { story(h.lines, function () { if (seen[i]) draw(); else legs(i); }, { chip: a.title, bg: LOC[c.id], who: c.id }); };
          if (seen[i] || !h.puz) return tell();
          puzzle(h, parts[i] || '', tell, draw);
        }; });
      }
      draw();
    }
    function puzzle(h, name, ok, back) {
      var p = h.puz, solved = false, raf = 0, tm = [], reset = null;
      shell('<div class="pzw"><div class="pzt">' + esc(name) + '</div><div class="pzd">' + esc(p.say) + '</div><div id="pz"></div><div class="pzs" id="pzs"></div><button class="btn" id="pzr" style="width:100%;margin-top:10px;display:none">처음부터</button><button class="btn" id="pzb" style="width:100%;margin-top:10px' + (back ? '' : ';display:none') + '">다른 곳 먼저 보기</button></div>', p.how);
      var box = $('#pz'), st = $('#pzs');
      $('#pzb').onclick = function () { stop(); back(); };
      function stop() { solved = true; cancelAnimationFrame(raf); tm.forEach(clearTimeout); }
      function win(msg) { if (solved) return; solved = true; cancelAnimationFrame(raf); SND.sfx('win'); buzz([20, 40, 60]); st.innerHTML = '<b>' + esc(msg) + '</b>'; box.classList.add('won'); $('#pzb').style.display = 'none'; $('#pzr').style.display = 'none'; tm.push(setTimeout(function () { if (ep === EP) ok(); }, 1100)); }
      if (DEV) window.__pz = function () { win('찾았다'); };
      function at(el, e) { var r = el.getBoundingClientRect(); return { x: (e.clientX - r.left) / r.width, y: (e.clientY - r.top) / r.height, w: r.width, h: r.height }; }
      if (p.k === 'tune') {
        // 믹서: 페이더 두 개로 내 파형(하늘색)을 남아 있는 파형(노랑)에 겹친다.
        var A0 = rnd1([.45, .6, .8]), K0 = rnd1([2, 3, 4]), hold = 0, lastT = performance.now(), ph = 0, lastBar = -1;
        box.innerHTML = '<canvas class="plot" id="pzc" width="320" height="160"></canvas><div class="fd"><span>세기</span><input type="range" id="pf1" min="0" max="100" value="' + (A0 > .6 ? 12 : 92) + '"></div><div class="fd"><span>빠르기</span><input type="range" id="pf2" min="0" max="100" value="' + (K0 > 2.5 ? 8 : 95) + '"></div>';
        var cv = $('#pzc'), g = hiDpi(cv), W = 320, H = 160;
        (function loop(now) {
          if ((solved && hold < 9) || !box.isConnected) return; var dt = Math.min(60, now - lastT) / 1000; lastT = now; ph += dt * 2.2;
          var A = .15 + .85 * $('#pf1').value / 100, K = 1 + 4 * $('#pf2').value / 100, dA = Math.abs(A - A0), dK = Math.abs(K - K0), near = Math.max(0, 1 - dA / .5) * Math.max(0, 1 - dK / 2.2), fit = dA < .07 && dK < .22;
          g.fillStyle = '#0f0e26'; g.fillRect(0, 0, W, H); g.strokeStyle = '#2c2a5c'; g.lineWidth = 1; g.beginPath(); g.moveTo(0, H / 2); g.lineTo(W, H / 2); g.stroke();
          var wave = function (amp, k, col, lw, jit) { g.strokeStyle = col; g.lineWidth = lw; g.beginPath(); for (var i = 0; i <= W; i += 2) { var y = H / 2 - amp * (H / 2 - 14) * Math.sin(k * Math.PI * 2 * i / W + ph) + (jit ? (Math.random() - .5) * jit : 0); if (i) g.lineTo(i, y); else g.moveTo(i, y); } g.stroke(); };
          wave(A0, K0, '#f2d45c', 5, 0); wave(A, K, fit ? '#6fe3a5' : '#7fd3f5', 2.5, (1 - near) * 10);
          var bar = Math.round(near * 5); if (bar !== lastBar) { lastBar = bar; if (!solved) { st.textContent = '잡음 ' + '▮▮▮▮▮'.slice(0, 5 - bar) + '▯▯▯▯▯'.slice(0, bar) + (bar >= 4 ? ' · 거의 맞았다' : ''); buzz(8); } }
          hold = fit ? hold + dt : 0; if (hold > .7 && !solved) { hold = 9; win('잡음이 멎었다'); }
          raf = requestAnimationFrame(loop);
        })(lastT);
      } else if (p.k === 'aim') {
        // 안테나: 돌려서 신호가 가장 센 방향을 찾고, 그대로 잠깐 버틴다.
        var T0 = 40 + Math.random() * 280, th = (T0 + 150) % 360, hold2 = 0, last2 = performance.now(), lb = -1, drag = false;
        box.innerHTML = '<canvas class="plot" id="pzc" width="300" height="250" style="touch-action:none"></canvas>';
        var cv2 = $('#pzc'), g2 = hiDpi(cv2), cx = 150, cy = 122, R = 88;
        var turn = function (e) { var q = at(cv2, e); th = (Math.atan2(q.y * 250 - cy, q.x * 300 - cx) * 180 / Math.PI + 450) % 360; };
        cv2.onpointerdown = function (e) { drag = true; try { cv2.setPointerCapture(e.pointerId); } catch (x) {} turn(e); }; cv2.onpointermove = function (e) { if (drag) turn(e); }; cv2.onpointerup = cv2.onpointercancel = function () { drag = false; };
        if (DEV) window.__aim = function () { return { th: th, t: T0 }; };
        (function loop(now) {
          if ((solved && hold2 < 9) || !box.isConnected) return; var dt = Math.min(60, now - last2) / 1000; last2 = now;
          var d = Math.abs(((th - T0 + 540) % 360) - 180), near = Math.max(0, 1 - d / 120), bars = d < 9 ? 5 : Math.min(4, Math.floor(near * 5)), fit = d < 9;
          g2.fillStyle = '#0f0e26'; g2.fillRect(0, 0, 300, 250);
          g2.strokeStyle = '#3b3770'; g2.lineWidth = 2; g2.beginPath(); g2.arc(cx, cy, R, 0, 7); g2.stroke();
          for (var k = 0; k < 24; k++) { var t2 = k * Math.PI / 12; g2.beginPath(); g2.moveTo(cx + Math.cos(t2) * (R - (k % 6 ? 5 : 11)), cy + Math.sin(t2) * (R - (k % 6 ? 5 : 11))); g2.lineTo(cx + Math.cos(t2) * R, cy + Math.sin(t2) * R); g2.stroke(); }
          g2.save(); g2.translate(cx, cy); g2.rotate((th - 90) * Math.PI / 180);
          g2.strokeStyle = fit ? '#6fe3a5' : '#e9e4ff'; g2.lineWidth = 5; g2.lineCap = 'round'; g2.beginPath(); g2.moveTo(-18, 0); g2.lineTo(R - 14, 0); g2.stroke();
          g2.lineWidth = 3; [[R - 22, 13], [R - 40, 17], [R - 58, 21], [-10, 25]].forEach(function (e) { g2.beginPath(); g2.moveTo(e[0], -e[1]); g2.lineTo(e[0], e[1]); g2.stroke(); });
          g2.restore(); g2.fillStyle = '#f2d45c'; g2.beginPath(); g2.arc(cx, cy, 6, 0, 7); g2.fill();
          for (var b = 0; b < 5; b++) { g2.fillStyle = b < bars ? (fit ? '#6fe3a5' : '#7fd3f5') : '#2b2858'; g2.fillRect(246 + b * 9, 240 - 10 - b * 7, 6, 8 + b * 7); }
          g2.fillStyle = '#8f8bc0'; g2.font = '12px Galmuri11'; g2.textAlign = 'left'; g2.fillText('3번 신호', 8, 240);
          if (bars !== lb) { lb = bars; if (!solved) { st.textContent = ['지지직…', '지직… 멀다', '소리가 섞인다', '말소리가 들린다', '거의 또렷하다', '또렷하다. 그대로!'][bars]; buzz(6 + bars * 4); if (bars > 2) SND.sfx('tap'); } }
          hold2 = fit ? hold2 + dt : 0; if (hold2 > .8 && !solved) { hold2 = 9; win('3번 신호가 잡혔다'); }
          raf = requestAnimationFrame(loop);
        })(last2);
      } else if (p.k === 'peel') {
        // 게시판: 위에 덧붙은 종이를 떼어 내면 밑에 깔린 종이가 나온다.
        var cover = p.notes.slice(0, p.cover), rest = p.notes.slice(p.cover), left = cover.length, tx = 22 + Math.random() * 14, ty = 34 + Math.random() * 14;
        var note = function (t, x, y, rot, z, cls) { return '<button class="pn ' + cls + '" style="left:' + x + '%;top:' + y + '%;transform:rotate(' + rot + 'deg);z-index:' + z + '">' + esc(t) + '</button>'; };
        box.innerHTML = '<div class="board">' + note(p.target, tx, ty, -2, 1, 'tg') +
          cover.map(function (t, i) { return note(t, tx - 9 + i * 6 + Math.random() * 5, ty - 12 + i * 7 + Math.random() * 5, rnd1([-8, -5, 4, 7, 10]), 5 + i, 'cv c' + (i % 4)); }).join('') +
          rest.map(function (t, i) { return note(t, [2, 54, 3, 52][i % 4] + Math.random() * 5, [3, 4, 70, 72][i % 4] + Math.random() * 5, rnd1([-6, -3, 3, 6]), 3, 'c' + ((i + 2) % 4)); }).join('') + '</div>';
        st.textContent = '덧붙은 종이 ' + left + '장';
        box.querySelectorAll('.pn').forEach(function (b) { b.onclick = function () {
          if (solved) return;
          if (b.classList.contains('tg')) { if (left > 0) { b.classList.add('no'); setTimeout(function () { b.classList.remove('no'); }, 300); st.textContent = '아직 가려져 있다. 위의 종이부터.'; SND.sfx('bad'); return; } win('빛바랜 종이를 찾았다'); return; }
          if (!b.classList.contains('cv')) { b.classList.add('wig'); setTimeout(function () { b.classList.remove('wig'); }, 350); st.textContent = '「' + b.textContent + '」 이건 그냥 공고다.'; SND.sfx('tap'); return; }
          var top = true; box.querySelectorAll('.pn.cv').forEach(function (o) { if (o !== b && +o.style.zIndex > +b.style.zIndex) top = false; });
          if (!top) { b.classList.add('wig'); setTimeout(function () { b.classList.remove('wig'); }, 350); st.textContent = '위에 다른 종이가 겹쳐 있다.'; return; }
          b.classList.add('off'); SND.sfx('tap'); buzz(15); left--; st.textContent = left ? '「' + b.textContent + '」 · 덧붙은 종이 ' + left + '장' : '밑에 깔린 종이가 보인다. 눌러서 읽는다.'; tm.push(setTimeout(function () { b.remove(); if (!left) { var t = $('.pn.tg', box); if (t) t.classList.add('lit'); } }, 380));
        }; });
      } else if (p.k === 'rub') {
        // 서랍: 먼지를 손가락으로 문질러 글씨를 드러낸다.
        box.innerHTML = '<div class="rub"><div class="rubt">' + esc(p.text) + '</div><canvas id="pzc" width="300" height="170" style="touch-action:none"></canvas></div>';
        var cv3 = $('#pzc'), g3 = cv3.getContext('2d'), down = false, moved = 0, lp = null;
        g3.fillStyle = '#6d5a43'; g3.fillRect(0, 0, 300, 170); for (var n3 = 0; n3 < 900; n3++) { g3.fillStyle = rnd1(['#7b6850', '#5f4e3a', '#84725a', '#665440']); g3.fillRect(Math.random() * 300, Math.random() * 170, 2 + Math.random() * 4, 2); }
        g3.fillStyle = '#d8c9ae'; g3.font = '14px Galmuri11'; g3.textAlign = 'center'; g3.fillText('손가락으로 문질러 본다', 150, 90);
        var rate = function () { var d = g3.getImageData(0, 0, 300, 170).data, c0 = 0, n = 0; for (var i = 3; i < d.length; i += 4 * 37) { n++; if (d[i] < 40) c0++; } return c0 / n; };
        var wipe = function (e) { var q = at(cv3, e), x = q.x * 300, y = q.y * 170; g3.globalCompositeOperation = 'destination-out'; g3.lineWidth = 34; g3.lineCap = 'round'; g3.beginPath(); g3.moveTo(lp ? lp.x : x, lp ? lp.y : y); g3.lineTo(x + .1, y + .1); g3.stroke(); lp = { x: x, y: y }; if (++moved % 6 === 0) { buzz(5); var r0 = rate(); st.textContent = '드러난 글씨 ' + Math.round(Math.min(1, r0 / .6) * 100) + '%'; if (r0 > .6) { cv3.style.transition = 'opacity .5s'; cv3.style.opacity = 0; win('글씨가 드러났다'); } } };
        cv3.onpointerdown = function (e) { down = true; lp = null; try { cv3.setPointerCapture(e.pointerId); } catch (x) {} wipe(e); }; cv3.onpointermove = function (e) { if (down && !solved) wipe(e); }; cv3.onpointerup = cv3.onpointercancel = function () { down = false; lp = null; };
        st.textContent = '드러난 글씨 0%';
      } else if (p.k === 'lock') {
        // 사물함: 안내판에서 번호를 찾아 세 자리 자물쇠를 돌린다.
        var dg = [0, 0, 0], code = String(p.code);
        box.innerHTML = '<div class="lkb">' + p.board.map(function (t) { return '<span>' + esc(t) + '</span>'; }).join('') + '</div><div class="lkt">' + esc(p.tag) + '</div><div class="lk">' + [0, 1, 2].map(function (i) { return '<div class="lkw"><button data-u="' + i + '">▲</button><b id="lk' + i + '">0</b><button data-d="' + i + '">▼</button></div>'; }).join('') + '</div>';
        var chk = function () { if (dg.join('') === code) { $('.lk', box).classList.add('open'); win('달칵. 자물쇠가 열렸다'); } };
        var spin = function (i, d) { if (solved) return; dg[i] = (dg[i] + d + 10) % 10; var el = $('#lk' + i); el.textContent = dg[i]; el.classList.remove('tick'); void el.offsetWidth; el.classList.add('tick'); SND.sfx('tap'); buzz(10); st.textContent = '지금 번호 ' + dg.join(' '); chk(); };
        box.querySelectorAll('[data-u]').forEach(function (b) { b.onclick = function () { spin(+b.dataset.u, 1); }; }); box.querySelectorAll('[data-d]').forEach(function (b) { b.onclick = function () { spin(+b.dataset.d, -1); }; });
        st.textContent = '지금 번호 0 0 0';
      } else if (p.k === 'light') {
        // 분실물 상자: 어두운 상자 속을 손전등으로 비추며 찾는다.
        var slots = [[6, 8], [40, 5], [70, 10], [8, 40], [44, 38], [72, 42], [10, 72], [42, 70], [70, 74]].sort(function () { return Math.random() - .5; }), all = p.items.slice(0, 8);
        box.innerHTML = '<div class="dark" id="dk" style="touch-action:none">' + all.map(function (t, i) { return '<span class="di" style="left:' + (slots[i][0] + Math.random() * 6) + '%;top:' + (slots[i][1] + Math.random() * 6) + '%;transform:rotate(' + rnd1([-12, -6, 5, 9, 14]) + 'deg)">' + esc(t) + '</span>'; }).join('') + '<button class="di tg" id="dtg" style="left:' + (slots[8][0] + 3) + '%;top:' + (slots[8][1] + 4) + '%">' + esc(p.target) + '</button><i class="beam" id="bm"></i></div>';
        var dk = $('#dk'), bm = $('#bm'), mx = .5, my = .5; bm.style.background = 'radial-gradient(circle at 50% 50%, #0000 0 38px, #05040fd0 56px, #05040ff5 90px)';
        var mv = function (e) { var q = at(dk, e); mx = q.x; my = q.y; bm.style.background = 'radial-gradient(circle at ' + (mx * 100) + '% ' + (my * 100) + '%, #0000 0 38px, #05040fd0 56px, #05040ff5 90px)'; };
        dk.onpointerdown = function (e) { mv(e); }; dk.onpointermove = function (e) { if (e.pointerType === 'mouse' || e.pressure > 0) mv(e); };
        $('#dtg').onclick = function (e) { var q = at(dk, e); mv(e); win('찾았다: ' + p.target); };
        dk.querySelectorAll('span.di').forEach(function (s) { s.onclick = function (e) { mv(e); if (!solved) { st.textContent = s.textContent + '. 이건 아니다.'; SND.sfx('tap'); } }; });
        st.textContent = '상자 안을 눌러 비춘다. 끌면 불빛이 따라온다.';
      } else if (p.k === 'sum') {
        // 정산: 영수증을 골라 합을 장부 금액에 맞춘다.
        var on5 = {}, cards = p.cards.slice().sort(function () { return Math.random() - .5; });
        box.innerHTML = '<div class="led">장부 합계 <b>' + p.target + ',000원</b></div><div class="rcp">' + cards.map(function (v, i) { return '<button data-i="' + i + '"><small>영수증</small>' + v + ',000</button>'; }).join('') + '</div>';
        var tot = function () { var t = 0; cards.forEach(function (v, i) { if (on5[i]) t += v; }); return t; };
        box.querySelectorAll('.rcp button').forEach(function (b) { b.onclick = function () { if (solved) return; var i = +b.dataset.i; on5[i] = !on5[i]; b.classList.toggle('on', !!on5[i]); SND.sfx('tap'); buzz(10); var t = tot(); st.innerHTML = '고른 영수증 합계 ' + t + ',000원' + (t > p.target ? ' · <span style="color:var(--red)">' + (t - p.target) + ',000원 넘친다</span>' : t < p.target ? ' · ' + (p.target - t) + ',000원 모자란다' : ''); if (t === p.target) win('합계가 맞았다'); }; });
        st.textContent = '고른 영수증 합계 0원';
      } else if (p.k === 'knight') {
        // 기사: ㄱ 자로 움직여 정해진 수 안에 폰을 모두 잡는다.
        var N = p.n, pos = p.start.slice(), took = {}, used = 0, total = p.pawns.length, got = 0;
        var KN = '<svg viewBox="0 0 24 24"><path fill="#16142e" stroke="#f2d45c" stroke-width="1.2" d="M6 21h12v-2l-2-2c1-4 1-8-3-11l-1-3-2 2c-3 1-5 4-5 7l3 1 2-2 1 1c-1 2-3 4-5 5z"/></svg>', PW = '<svg viewBox="0 0 24 24"><path fill="#e9e4ff" stroke="#16142e" stroke-width="1" d="M12 4a3 3 0 1 1 0 6a3 3 0 1 1 0-6zM9.5 11h5l1.5 8h-8zM6 19h12v2.5H6z"/></svg>';
        var drawK = function () {
          var h = '<div class="chess" style="grid-template-columns:repeat(' + N + ',1fr)">';
          for (var r = 0; r < N; r++) for (var c2 = 0; c2 < N; c2++) { var key = r + ',' + c2, isK = r === pos[0] && c2 === pos[1], pw = p.pawns.some(function (q) { return q[0] === r && q[1] === c2; }) && !took[key], lg = Math.abs(r - pos[0]) * Math.abs(c2 - pos[1]) === 2; h += '<button class="sq ' + ((r + c2) % 2 ? 'dk' : 'lt') + (lg ? ' lg' : '') + '" data-r="' + r + '" data-c="' + c2 + '">' + (isK ? KN : pw ? PW : '') + '</button>'; }
          box.innerHTML = h + '</div>'; st.textContent = '남은 수 ' + (p.max - used) + ' · 남은 폰 ' + (total - got);
          box.querySelectorAll('.sq.lg').forEach(function (b) { b.onclick = function () {
            if (solved) return; pos = [+b.dataset.r, +b.dataset.c]; used++; var key = pos.join(); SND.sfx('tap'); buzz(10);
            if (p.pawns.some(function (q) { return q.join() === key; }) && !took[key]) { took[key] = 1; got++; SND.sfx('ok'); buzz(25); }
            drawK(); if (got === total) return win('체크. 폰을 모두 잡았다');
            if (used >= p.max) { st.textContent = '수가 모자란다. 처음 자리에서 다시.'; tm.push(setTimeout(function () { if (!solved) { pos = p.start.slice(); took = {}; used = 0; got = 0; drawK(); } }, 1000)); }
          }; });
        };
        drawK(); reset = function () { pos = p.start.slice(); took = {}; used = 0; got = 0; drawK(); };
      } else if (p.k === 'stroke') {
        // 한붓그리기: 점에서 점으로 끌어 모든 선을 한 번씩만 지난다.
        box.innerHTML = '<canvas class="plot" id="pzc" width="300" height="250" style="touch-action:none"></canvas>';
        var cv4 = $('#pzc'), g4 = hiDpi(cv4), cur4 = -1, usedE = {}, nU = 0, dn = false;
        var ek = function (x, y) { return x < y ? x + '-' + y : y + '-' + x; }, has = function (x, y) { return p.edges.some(function (e) { return ek(e[0], e[1]) === ek(x, y); }); };
        var drawS = function () {
          g4.fillStyle = '#f6efdc'; g4.fillRect(0, 0, 300, 250); g4.lineCap = 'round';
          p.edges.forEach(function (e) { var u = usedE[ek(e[0], e[1])]; g4.strokeStyle = u ? '#e0633d' : '#b9ad8f'; g4.lineWidth = u ? 7 : 4; g4.beginPath(); g4.moveTo(p.nodes[e[0]][0], p.nodes[e[0]][1]); g4.lineTo(p.nodes[e[1]][0], p.nodes[e[1]][1]); g4.stroke(); });
          p.nodes.forEach(function (n, i) { g4.fillStyle = i === cur4 ? '#e0633d' : '#2b2540'; g4.beginPath(); g4.arc(n[0], n[1], i === cur4 ? 13 : 10, 0, 7); g4.fill(); });
        };
        var stepS = function (e) {
          var q = at(cv4, e), x = q.x * 300, y = q.y * 250, hit = -1; p.nodes.forEach(function (n, i) { if (Math.hypot(n[0] - x, n[1] - y) < 26) hit = i; });
          if (hit < 0 || hit === cur4 || solved) return;
          if (cur4 < 0) { cur4 = hit; SND.sfx('tap'); }
          else if (has(cur4, hit) && !usedE[ek(cur4, hit)]) { usedE[ek(cur4, hit)] = 1; nU++; cur4 = hit; SND.sfx('tap'); buzz(12); }
          else return;
          drawS(); st.textContent = '그은 선 ' + nU + ' / ' + p.edges.length;
          if (nU === p.edges.length) return win('한 번에 다 그었다');
          if (nU && !p.edges.some(function (e2) { return (e2[0] === cur4 || e2[1] === cur4) && !usedE[ek(e2[0], e2[1])]; })) st.textContent = '여기서는 더 갈 선이 없다. ‘처음부터’를 눌러 다른 점에서 시작해 보자.';
        };
        cv4.onpointerdown = function (e) { dn = true; try { cv4.setPointerCapture(e.pointerId); } catch (x) {} stepS(e); }; cv4.onpointermove = function (e) { if (dn) stepS(e); }; cv4.onpointerup = cv4.onpointercancel = function () { dn = false; };
        if (DEV) window.__stroke = function () { return p; };
        drawS(); st.textContent = '아무 점에서나 시작한다.'; reset = function () { cur4 = -1; usedE = {}; nU = 0; drawS(); st.textContent = '아무 점에서나 시작한다.'; };
      } else if (p.k === 'cube') {
        /* 큐브 한 면: 네 칸이 만나는 자리의 둥근 단추를 누르면 그 둘레의 네 칸이 시계 방향으로 한 칸씩 돈다. 큰 그림이 보기와 같아지면 끝난다.
           섞인 자리는 보기에서 꼭 p.par 번(기본 4) 떨어진 것 가운데 하나를 고른다. 그 횟수가 태오의 기록이다. 기록보다 다섯 번 넘게 돌리면 보기에 가장 가까워지는 단추가 깜박인다.
           ("권태오 큐브 맞추는 활동이 너무나 시시한데" 2026-12-25. 예전에는 줄을 네 번 밀어 섞은 것을 되밀면 끝났다.) */
        var COL = ['#f2d45c', '#e0533d', '#4f8fe8'], T5 = p.target.slice(), BL5 = [[0, 1, 4, 3], [1, 2, 5, 4], [3, 4, 7, 6], [4, 5, 8, 7]], PAR5 = p.par || 4, mvN = 0, lastB = -1;
        var turn5 = function (gr, b, inv) { var q = BL5[b], a0 = gr[q[0]], a1 = gr[q[1]], a2 = gr[q[2]], a3 = gr[q[3]]; if (inv) { gr[q[0]] = a1; gr[q[1]] = a2; gr[q[2]] = a3; gr[q[3]] = a0; } else { gr[q[1]] = a0; gr[q[2]] = a1; gr[q[3]] = a2; gr[q[0]] = a3; } return gr; };
        // 보기에서 거꾸로 넓혀 가며 모든 자리의 거리(보기까지 남은 가장 적은 횟수)를 잰다. 자리는 1,260가지뿐이다.
        var D5 = {}, Q5 = [T5.slice()], far5 = []; D5[T5.join('')] = 0;
        for (var i5 = 0; i5 < Q5.length; i5++) { var u5 = Q5[i5], du5 = D5[u5.join('')]; if (du5 === PAR5) far5.push(u5); for (var b5 = 0; b5 < 4; b5++) { var s5 = turn5(u5.slice(), b5, true), k5 = s5.join(''); if (D5[k5] == null) { D5[k5] = du5 + 1; Q5.push(s5); } } }
        var G5 = rnd1(far5.length ? far5 : [Q5[Q5.length - 1]]).slice(), start5 = G5.slice();
        var best5 = function () { var d0 = D5[G5.join('')]; for (var b = 0; b < 4; b++) if (D5[turn5(G5.slice(), b).join('')] === d0 - 1) return b; return -1; };
        var cell = function (v) { return '<i style="background:' + COL[v] + '"></i>'; }, FROM5 = [[0, 76], [-76, 0], [0, -76], [76, 0]];
        var ARW5 = '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M6.4 9.9A6 6 0 1 1 8.1 16.6" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/><path d="M5.2 14.1L6.2 19 10.2 15z" fill="currentColor"/></svg>';
        var say5 = function () { st.textContent = '돌린 횟수 ' + mvN + ' · 태오의 기록 ' + PAR5; };
        var drawC = function () {
          var hb = mvN >= PAR5 + 5 ? best5() : -1, mvd = {};
          if (lastB >= 0) BL5[lastB].forEach(function (ci, n) { mvd[ci] = FROM5[n]; });
          var h = '<div class="cbt"><span>보기</span><div class="cbm">' + T5.map(function (v) { return cell(v); }).join('') + '</div></div><div class="cb2">' + G5.map(function (v, ci) { return mvd[ci] ? '<i class="mv" style="background:' + COL[v] + ';--dx:' + mvd[ci][0] + 'px;--dy:' + mvd[ci][1] + 'px"></i>' : cell(v); }).join('');
          for (var b = 0; b < 4; b++) h += '<button class="cbk k' + b + (b === hb ? ' hint' : '') + '" data-b="' + b + '" aria-label="둘레 4칸을 시계 방향으로 돌리기">' + ARW5 + '</button>';
          box.innerHTML = h + '</div>'; lastB = -1;
          box.querySelectorAll('.cbk').forEach(function (bt) { bt.onclick = function () {
            if (solved) return; lastB = +bt.dataset.b; turn5(G5, lastB); mvN++; SND.sfx('tap'); buzz(10); drawC(); say5();
            if (G5.join('') === T5.join('')) win(mvN <= PAR5 ? mvN + '번에 맞췄다. 태오의 기록과 같다' : '한 면이 맞았다. ' + mvN + '번');
          }; });
        };
        if (DEV) window.__cube = function () { return { g: G5.slice(), t: T5.slice(), d: D5[G5.join('')], best: best5(), n: mvN, par: PAR5 }; };
        drawC(); say5(); reset = function () { G5 = start5.slice(); mvN = 0; lastB = -1; drawC(); say5(); };
      } else if (p.k === 'seg') {
        // 전광판: 막대 하나를 옮겨 더 빠른 기록으로 바꾼다.
        var SEG = { '1111110': 0, '0110000': 1, '1101101': 2, '1111001': 3, '0110011': 4, '1011011': 5, '1011111': 6, '1110000': 7, '1111111': 8, '1111011': 9 }, PAT = {}; for (var kk in SEG) PAT[SEG[kk]] = kk;
        var dg7 = p.digits.split('').map(function (d) { return PAT[d].split('').map(Number); }), held = null, busy = false;
        var drawG = function () {
          box.innerHTML = '<div class="seg7">' + dg7.map(function (d, i) { return '<div class="dg">' + d.map(function (v, s2) { return '<button class="s s' + 'abcdefg'[s2] + (v ? ' on' : '') + (held && held[0] === i && held[1] === s2 ? ' held' : '') + '" data-d="' + i + '" data-s="' + s2 + '"></button>'; }).join('') + '</div>' + (i === 1 ? '<span class="dot"></span>' : ''); }).join('') + '<span class="sec">초</span></div>';
          box.querySelectorAll('.s').forEach(function (b) { b.onclick = function () {
            if (solved || busy) return; var d = +b.dataset.d, s2 = +b.dataset.s;
            if (!held) { if (!dg7[d][s2]) return; held = [d, s2]; dg7[d][s2] = 0; SND.sfx('tap'); buzz(10); drawG(); st.textContent = '막대를 집었다. 꺼진 자리를 눌러 놓는다.'; return; }
            if (dg7[d][s2]) return; var back7 = held[0] === d && held[1] === s2; dg7[d][s2] = 1; var from = held; held = null; SND.sfx('tap'); buzz(10); drawG();
            if (back7) { st.textContent = '제자리에 내려놓았다.'; return; }
            var val = dg7.map(function (x) { return SEG[x.join('')]; });
            if (val.every(function (x) { return x !== undefined; }) && +(val[0] + '' + val[1] + '.' + val[2] + val[3]) < +(p.digits.slice(0, 2) + '.' + p.digits.slice(2))) return win(val[0] + '' + val[1] + '.' + val[2] + val[3] + '초. 숫자가 움직였다');
            busy = true; st.textContent = val.some(function (x) { return x === undefined; }) ? '숫자가 되지 않는다. 되돌린다.' : '더 느린 기록이 됐다. 되돌린다.'; SND.sfx('bad');
            tm.push(setTimeout(function () { dg7[d][s2] = 0; dg7[from[0]][from[1]] = 1; busy = false; if (!solved) { drawG(); st.textContent = '막대 하나만 옮긴다.'; } }, 1100));
          }; });
        };
        drawG(); st.textContent = '켜진 막대 하나를 눌러 집는다.';
      } else if (p.k === 'line') {
        // 주자 순서: 단서에 맞게 이름표를 끌어 놓는다.
        var ord = p.names.map(function (_, i) { return i; }); do { ord.sort(function () { return Math.random() - .5; }); } while (ord.every(function (v, k) { return v === k; }));
        box.innerHTML = '<ol class="clue">' + p.clues.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ol><div class="lnw"><div class="lnn">' + p.names.map(function (_, i) { return '<span>' + (i + 1) + '번</span>'; }).join('') + '</div><div class="items drag ln" id="pdl">' + ord.map(function (i) { return '<div class="it" data-i="' + i + '"><span class="grip">≡</span><div>' + esc(p.names[i]) + '</div></div>'; }).join('') + '</div></div><button class="btn y" id="pchk" style="width:100%;margin-top:10px">이 순서로 낸다</button>';
        dragList($('#pdl'));
        $('#pchk').onclick = function () { if (solved) return; var okL = [].slice.call($('#pdl').children).every(function (el, k) { return +el.dataset.i === k; }); if (okL) win('명단 완성'); else { SND.sfx('bad'); st.textContent = '단서와 맞지 않는 자리가 있다. 다시 읽어 보자.'; var l = $('#pdl'); l.classList.add('no'); setTimeout(function () { l.classList.remove('no'); }, 300); } };
        if (DEV) window.__line = function () { var l = $('#pdl'); [].slice.call(l.children).sort(function (x, y) { return x.dataset.i - y.dataset.i; }).forEach(function (e) { l.appendChild(e); }); };
      } else if (p.k === 'shot') {
        // 슛: 높이와 거리를 정한다. 궤적은 꼭대기까지만 보인다.
        box.innerHTML = '<canvas class="plot" id="pzc" width="320" height="230"></canvas><div class="fd"><span>높이</span><input type="range" id="pf1" min="0" max="100" value="20"></div><div class="fd"><span>거리</span><input type="range" id="pf2" min="0" max="100" value="15"></div><button class="btn y" id="psh" style="width:100%;margin-top:10px;min-height:54px;font-size:18px">슛!</button>';
        var cv6 = $('#pzc'), g6 = hiDpi(cv6), fly = -1, HX = 8, HY = 3.2, DX = 4.5, DY = 4.1, X6 = function (x) { return 14 + x * 30; }, Y6 = function (y) { return 212 - y * 31; };
        var par6 = function () { var h = 3 + 3.2 * $('#pf1').value / 100, d = 4 + 7 * $('#pf2').value / 100; return { h: h, d: d, vx: 1 + d / 2, y: function (x) { var u = (x - 1 - d / 2) / (d / 2); return h - (h - 2) * u * u; } }; };
        var drawH = function (bx) {
          var q = par6(); g6.fillStyle = '#0f0e26'; g6.fillRect(0, 0, 320, 230); g6.fillStyle = '#3b2f24'; g6.fillRect(0, Y6(0), 320, 20);
          g6.fillStyle = '#e9e4ff'; g6.fillRect(X6(HX) + 20, Y6(HY + 1.3), 5, 44); g6.fillRect(X6(HX) + 22, Y6(HY + .2), 3, Y6(0) - Y6(HY + .2)); g6.fillStyle = '#e0533d'; g6.fillRect(X6(HX) - 12, Y6(HY) - 2, 32, 4);
          g6.fillStyle = '#7fd3f5'; g6.fillRect(X6(1) - 6, Y6(1.9), 12, Y6(0) - Y6(1.9)); g6.fillStyle = '#ff9ec7'; g6.fillRect(X6(DX) - 6, Y6(2.9), 12, Y6(0) - Y6(2.9)); g6.fillRect(X6(DX) - 2, Y6(DY), 4, Y6(2.9) - Y6(DY));
          g6.font = '11px Galmuri11'; g6.fillStyle = '#8f8bc0'; g6.textAlign = 'center'; g6.fillText('수비', X6(DX), Y6(0) + 14); g6.fillText('림', X6(HX) + 4, Y6(HY) - 10);
          g6.fillStyle = '#f2d45c'; for (var x = 1; x <= q.vx + .01; x += .28) { g6.beginPath(); g6.arc(X6(x), Y6(q.y(x)), 2.5, 0, 7); g6.fill(); }
          g6.strokeStyle = '#f2d45c88'; g6.setLineDash([3, 4]); g6.beginPath(); g6.moveTo(X6(q.vx), Y6(q.h) - 8); g6.lineTo(X6(q.vx), Y6(0)); g6.stroke(); g6.setLineDash([]);
          if (bx != null) { g6.fillStyle = '#ff8a3d'; g6.beginPath(); g6.arc(X6(bx), Y6(Math.max(0, q.y(bx))), 8, 0, 7); g6.fill(); g6.strokeStyle = '#16142e'; g6.lineWidth = 1.5; g6.stroke(); } else { g6.fillStyle = '#ff8a3d'; g6.beginPath(); g6.arc(X6(1), Y6(2), 8, 0, 7); g6.fill(); }
        };
        var judge = function () { var q = par6(); if (q.y(DX) < DY + .15 && q.vx + q.d / 2 > DX) return q.y(DX) < 0 ? 'short' : 'block'; if (q.vx >= HX) return 'long'; var y = q.y(HX); return Math.abs(y - HY) < .3 ? 'in' : y > HY ? 'long' : 'short'; };
        $('#pf1').oninput = $('#pf2').oninput = function () { if (fly < 0) drawH(); };
        if (DEV) window.__shot = function () { $('#pf2').value = Math.round((8 - 4) / 7 * 100); $('#pf1').value = Math.round((4.74 - 3) / 3.2 * 100); drawH(); };
        $('#psh').onclick = function () {
          if (fly >= 0 || solved) return; var res = judge(), q = par6(), end = res === 'in' ? HX : res === 'block' ? DX : Math.min(10.2, 1 + q.d), t0 = performance.now(); fly = 1; SND.sfx('tap');
          (function an(now) { var x = 1 + (end - 1) * Math.min(1, (now - t0) / 900); drawH(x); if (x < end) { raf = requestAnimationFrame(an); return; } fly = -1;
            if (res === 'in') return win('철썩. 깨끗하게 들어갔다'); SND.sfx('bad'); st.textContent = { block: '수비 손에 걸렸다. 더 높게.', short: '짧았다. 림에 못 미쳤다.', long: '길었다. 림을 넘어갔다.' }[res]; tm.push(setTimeout(function () { if (!solved) drawH(); }, 700)); })(t0);
        };
        drawH(); st.textContent = '꼭대기까지만 보인다. 나머지 반은 머릿속으로 접어 본다.';
      } else if (p.k === 'simon') {
        // 떨어진 자리: 불이 들어온 순서를 기억해 그대로 누른다.
        var L = 3, seq = [], inp = 0, showing = false, lab7 = ['왼쪽 뒤', '오른쪽 뒤', '왼쪽 앞', '오른쪽 앞'];
        box.innerHTML = '<div class="court">' + lab7.map(function (t, i) { return '<button data-i="' + i + '">' + t + '</button>'; }).join('') + '<i class="net"></i></div>';
        var pads = box.querySelectorAll('.court button'), flash = function (i, cls) { pads[i].classList.add(cls || 'lit'); tm.push(setTimeout(function () { pads[i].classList.remove(cls || 'lit'); }, 330)); };
        var showSeq = function () { showing = true; inp = 0; st.textContent = '잘 본다… (' + L + '개)'; seq.forEach(function (v, k) { tm.push(setTimeout(function () { if (solved) return; flash(v); SND.sfx('tap'); if (k === seq.length - 1) tm.push(setTimeout(function () { showing = false; if (!solved) st.textContent = '같은 순서로 누른다.'; }, 420)); }, 600 + k * 620)); }); };
        var fresh7 = function () { seq = []; for (var k = 0; k < L; k++) { var v; do { v = Math.floor(Math.random() * 4); } while (k && v === seq[k - 1]); seq.push(v); } showSeq(); };
        pads.forEach(function (b) { b.onclick = function () {
          if (showing || solved) return; var i = +b.dataset.i;
          if (i !== seq[inp]) { flash(i, 'bad'); SND.sfx('bad'); st.textContent = '아니야. 천천히. 다시 보여 줄게.'; showing = true; tm.push(setTimeout(showSeq, 900)); return; }
          flash(i, 'good'); SND.sfx('ok'); buzz(12); inp++;
          if (inp === seq.length) { if (L >= 5) return win('5개를 전부 짚었다'); L++; showing = true; st.textContent = '맞아. 하나 더 늘린다.'; tm.push(setTimeout(fresh7, 900)); }
        }; });
        if (DEV) window.__simon = function () { return { seq: seq, showing: showing }; };
        fresh7();
      } else if (p.k === 'swap') {
        // 찢어진 쪽지: 조각 둘을 눌러 자리를 바꾼다. 줄마다 앞뒤가 이어져야 한다.
        var tiles = []; p.rows.forEach(function (r, k) { tiles.push({ k: k, s: 0, t: r[0] }); tiles.push({ k: k, s: 1, t: r[1] }); });
        var okW = function () { for (var k = 0; k < tiles.length; k += 2) if (!(tiles[k].k === tiles[k + 1].k && tiles[k].s === 0 && tiles[k + 1].s === 1)) return false; return true; };
        do { tiles.sort(function () { return Math.random() - .5; }); } while (okW());
        var sel = -1, drawW = function () {
          box.innerHTML = '<div class="torn">' + tiles.map(function (t, i) { return '<button data-i="' + i + '" class="' + (i === sel ? 'sel ' : '') + (i % 2 ? 'r' : 'l') + '">' + esc(t.t) + '</button>'; }).join('') + '</div>';
          box.querySelectorAll('.torn button').forEach(function (b) { b.onclick = function () { if (solved) return; var i = +b.dataset.i; SND.sfx('tap'); buzz(8); if (sel < 0) { sel = i; drawW(); return; } if (sel !== i) { var x = tiles[sel]; tiles[sel] = tiles[i]; tiles[i] = x; } sel = -1; drawW(); if (okW()) win('3줄이 이어졌다'); }; });
        };
        if (DEV) window.__swap = function () { tiles.sort(function (x, y) { return x.k * 2 + x.s - y.k * 2 - y.s; }); drawW(); };
        drawW(); st.textContent = '왼쪽 칸이 줄의 앞, 오른쪽 칸이 줄의 뒤다.';
      } else if (p.k === 'maze') {
        // 미로: 입구에서 별표까지 손가락을 떼지 않고 끈다.
        var M = 7, CS = 40, wallR = [], wallD = [], seenM = [], stack = [[0, 0]], path = [[0, 0]], dnM = false;
        for (var a7 = 0; a7 < M; a7++) { wallR.push([]); wallD.push([]); seenM.push([]); for (var b7 = 0; b7 < M; b7++) { wallR[a7].push(1); wallD[a7].push(1); seenM[a7].push(0); } }
        seenM[0][0] = 1;
        while (stack.length) { var c7 = stack[stack.length - 1], nb = [[0, 1], [1, 0], [0, -1], [-1, 0]].map(function (d) { return [c7[0] + d[0], c7[1] + d[1]]; }).filter(function (q) { return q[0] >= 0 && q[1] >= 0 && q[0] < M && q[1] < M && !seenM[q[0]][q[1]]; }); if (!nb.length) { stack.pop(); continue; } var n7 = rnd1(nb); if (n7[0] === c7[0]) wallR[c7[0]][Math.min(c7[1], n7[1])] = 0; else wallD[Math.min(c7[0], n7[0])][c7[1]] = 0; seenM[n7[0]][n7[1]] = 1; stack.push(n7); }
        var open7 = function (p1, p2) { if (p1[0] === p2[0] && Math.abs(p1[1] - p2[1]) === 1) return !wallR[p1[0]][Math.min(p1[1], p2[1])]; if (p1[1] === p2[1] && Math.abs(p1[0] - p2[0]) === 1) return !wallD[Math.min(p1[0], p2[0])][p1[1]]; return false; };
        box.innerHTML = '<canvas class="plot" id="pzc" width="' + (M * CS + 12) + '" height="' + (M * CS + 12) + '" style="touch-action:none"></canvas>';
        var cv7 = $('#pzc'), g7 = hiDpi(cv7), WM = M * CS + 12;
        var drawM = function () {
          g7.fillStyle = '#f6efdc'; g7.fillRect(0, 0, WM, WM); g7.fillStyle = '#7fd3f555'; g7.fillRect(6, 6, CS, CS); g7.fillStyle = '#f2d45c'; g7.font = '24px Galmuri11'; g7.textAlign = 'center'; g7.fillText('★', 6 + (M - .5) * CS, 6 + (M - .5) * CS + 9);
          g7.strokeStyle = '#e0633d'; g7.lineWidth = 9; g7.lineCap = g7.lineJoin = 'round'; g7.beginPath(); path.forEach(function (q, i) { var x = 6 + (q[1] + .5) * CS, y = 6 + (q[0] + .5) * CS; if (i) g7.lineTo(x, y); else g7.moveTo(x, y); }); g7.stroke();
          var e7 = path[path.length - 1]; g7.fillStyle = '#e0633d'; g7.beginPath(); g7.arc(6 + (e7[1] + .5) * CS, 6 + (e7[0] + .5) * CS, 9, 0, 7); g7.fill();
          g7.strokeStyle = '#2b2540'; g7.lineWidth = 3; g7.lineCap = 'square'; g7.strokeRect(6, 6, M * CS, M * CS); g7.beginPath();
          for (var r = 0; r < M; r++) for (var c = 0; c < M; c++) { if (c < M - 1 && wallR[r][c]) { g7.moveTo(6 + (c + 1) * CS, 6 + r * CS); g7.lineTo(6 + (c + 1) * CS, 6 + (r + 1) * CS); } if (r < M - 1 && wallD[r][c]) { g7.moveTo(6 + c * CS, 6 + (r + 1) * CS); g7.lineTo(6 + (c + 1) * CS, 6 + (r + 1) * CS); } }
          g7.stroke();
        };
        var stepM = function (e) {
          if (solved) return; var q = at(cv7, e), c = Math.floor((q.x * WM - 6) / CS), r = Math.floor((q.y * WM - 6) / CS), lastP = path[path.length - 1]; if (r < 0 || c < 0 || r >= M || c >= M || (r === lastP[0] && c === lastP[1])) return;
          if (path.length > 1 && path[path.length - 2][0] === r && path[path.length - 2][1] === c) path.pop(); else if (open7(lastP, [r, c]) && !path.some(function (z) { return z[0] === r && z[1] === c; })) { path.push([r, c]); buzz(6); } else return;
          drawM(); st.textContent = '걸음 수 ' + (path.length - 1); if (r === M - 1 && c === M - 1) win('출구다. ' + (path.length - 1) + '걸음');
        };
        cv7.onpointerdown = function (e) { dnM = true; try { cv7.setPointerCapture(e.pointerId); } catch (x) {} stepM(e); }; cv7.onpointermove = function (e) { if (dnM) stepM(e); }; cv7.onpointerup = cv7.onpointercancel = function () { dnM = false; };
        if (DEV) window.__maze = function () { return { open: open7, path: path, M: M, CS: CS }; };
        drawM(); st.textContent = '왼쪽 위 파란 칸이 입구다.'; reset = function () { path = [[0, 0]]; drawM(); };
      } else if (p.k === 'mix') {
        // 빛 섞기: 세 빛의 세기로 보기 색을 만든다.
        var T8 = rnd1(p.colors), hold8 = 0, last8 = performance.now(), lastTxt = '';
        box.innerHTML = '<div class="mixw"><div><i id="mxa" style="background:rgb(' + T8.join(',') + ')"></i><span>보기</span></div><div><i id="mxb"></i><span>내가 섞은 색</span></div></div>' + [['빨강 빛', '#e0533d'], ['초록 빛', '#4fbf6a'], ['파랑 빛', '#4f8fe8']].map(function (c, i) { return '<div class="fd"><span style="color:' + c[1] + '">' + c[0] + '</span><input type="range" id="pm' + i + '" min="0" max="255" value="' + [128, 128, 128][i] + '"></div>'; }).join('');
        (function loop(now) {
          if (solved || !box.isConnected) return; var dt = Math.min(60, now - last8) / 1000; last8 = now; var v = [0, 1, 2].map(function (i) { return +$('#pm' + i).value; }), d = Math.max(Math.abs(v[0] - T8[0]), Math.abs(v[1] - T8[1]), Math.abs(v[2] - T8[2]));
          $('#mxb').style.background = 'rgb(' + v.join(',') + ')'; var t = d < 22 ? '맞았다. 그대로!' : d < 45 ? '반 톤 떴다' : d < 80 ? '한 톤 떴다' : '많이 다르다'; if (t !== lastTxt) { lastTxt = t; st.textContent = t; buzz(8); }
          hold8 = d < 22 ? hold8 + dt : 0; if (hold8 > .6) return win('반 톤도 안 뜬다');
          raf = requestAnimationFrame(loop);
        })(last8);
        if (DEV) window.__mix = function () { [0, 1, 2].forEach(function (i) { $('#pm' + i).value = T8[i]; }); };
      } else if (p.k === 'star') {
        // 별자리: 선을 돌려 별 일곱 개에 겹친다.
        var T9 = 50 + Math.random() * 260, th9 = 0, hold9 = 0, last9 = performance.now(), dn9 = false, pa = 0, P9 = p.stars, bg9 = [];
        for (var k9 = 0; k9 < 40; k9++) bg9.push([Math.random() * 300, Math.random() * 280, Math.random() < .2 ? 1.6 : 1]);
        box.innerHTML = '<canvas class="plot" id="pzc" width="300" height="280" style="touch-action:none"></canvas>';
        var cv9 = $('#pzc'), g9 = hiDpi(cv9), ang = function (e) { var q = at(cv9, e); return Math.atan2(q.y * 280 - 140, q.x * 300 - 150) * 180 / Math.PI; };
        var rot = function (pt, a) { var r = a * Math.PI / 180; return [150 + pt[0] * Math.cos(r) - pt[1] * Math.sin(r), 140 + pt[0] * Math.sin(r) + pt[1] * Math.cos(r)]; };
        cv9.onpointerdown = function (e) { dn9 = true; pa = ang(e); try { cv9.setPointerCapture(e.pointerId); } catch (x) {} }; cv9.onpointermove = function (e) { if (!dn9) return; var a = ang(e); th9 = (th9 + a - pa + 360) % 360; pa = a; }; cv9.onpointerup = cv9.onpointercancel = function () { dn9 = false; };
        if (DEV) window.__star = function () { th9 = T9; };
        (function loop(now) {
          if ((solved && hold9 < 9) || !box.isConnected) return; var dt = Math.min(60, now - last9) / 1000; last9 = now; var d = Math.abs(((th9 - T9 + 540) % 360) - 180), fit = d < 6;
          g9.fillStyle = '#0b0a1e'; g9.fillRect(0, 0, 300, 280); bg9.forEach(function (s) { g9.fillStyle = '#6f6b9c'; g9.fillRect(s[0], s[1], s[2], s[2]); });
          g9.strokeStyle = '#2c2a5c'; g9.lineWidth = 1; g9.beginPath(); g9.arc(150, 140, 128, 0, 7); g9.stroke();
          g9.strokeStyle = fit ? '#6fe3a5' : '#7fd3f5'; g9.lineWidth = 2; g9.beginPath(); P9.forEach(function (pt, i) { var q = rot(pt, th9); if (i) g9.lineTo(q[0], q[1]); else g9.moveTo(q[0], q[1]); }); g9.stroke();
          P9.forEach(function (pt) { var q = rot(pt, th9); g9.strokeStyle = fit ? '#6fe3a5' : '#7fd3f5'; g9.beginPath(); g9.arc(q[0], q[1], 7, 0, 7); g9.stroke(); });
          P9.forEach(function (pt) { var q = rot(pt, T9); g9.fillStyle = '#fff6c9'; g9.beginPath(); g9.arc(q[0], q[1], 3.5, 0, 7); g9.fill(); });
          if (!solved) st.textContent = fit ? '겹쳤다. 그대로!' : d < 25 ? '거의 다 왔다' : '선을 돌려 별에 맞춘다';
          hold9 = fit && !dn9 ? hold9 + dt : fit ? hold9 + dt * .5 : 0; if (hold9 > .6 && !solved) { hold9 = 9; win('7개가 모두 겹쳤다'); }
          raf = requestAnimationFrame(loop);
        })(last9);
      }
      if (reset && !back) { var rb = $('#pzr'); rb.style.display = ''; rb.onclick = function () { if (!solved) { SND.sfx('tap'); reset(); } }; }
    }
  }
  // 세로 목록을 손가락으로 끌어 순서를 바꾼다.
  function dragList(list) {
    var cur = null, sy = 0, pid = null, GAP = 8;
    list.addEventListener('pointerdown', function (e) { var it = e.target.closest ? e.target.closest('.it') : null; if (!it || cur) return; cur = it; sy = e.clientY; pid = e.pointerId; it.classList.add('dragging'); try { list.setPointerCapture(pid); } catch (x) {} SND.sfx('tap'); e.preventDefault(); });
    list.addEventListener('pointermove', function (e) {
      if (!cur || e.pointerId !== pid) return; var dy = e.clientY - sy, nx = cur.nextElementSibling, pv = cur.previousElementSibling;
      if (nx && dy > nx.offsetHeight / 2 + 4) { sy += nx.offsetHeight + GAP; list.insertBefore(nx, cur); dy = e.clientY - sy; buzz(8); }
      else if (pv && dy < -(pv.offsetHeight / 2 + 4)) { sy -= pv.offsetHeight + GAP; list.insertBefore(cur, pv); dy = e.clientY - sy; buzz(8); }
      cur.style.transform = 'translateY(' + dy + 'px) scale(1.02)';
    });
    var end = function () { if (!cur) return; cur.style.transform = ''; cur.classList.remove('dragging'); cur = null; };
    list.addEventListener('pointerup', end); list.addEventListener('pointercancel', end);
  }
  function buzz(p) { try { if (navigator.vibrate) navigator.vibrate(p); } catch (e) {} }
  function rnd1(a) { return a[Math.floor(Math.random() * a.length)]; }
  function hiDpi(cv) { var d = Math.min(2, window.devicePixelRatio || 1), g = cv.getContext('2d'); if (!cv._d) { cv._d = d; cv.style.width = cv.width + 'px'; cv.style.aspectRatio = cv.width + ' / ' + cv.height; cv.width *= d; cv.height *= d; } g.setTransform(cv._d, 0, 0, cv._d, 0, 0); return g; }
  // ════════ 무한의 탑 ════════
  function towerStart() {
    show('play'); tune('hub');
    var scopes = ['전체', '대수', '미적분Ⅰ', '확률과 통계'];
    $('#play').innerHTML = '<div class="top"><button class="back" id="tb">◀ 학교</button><span>무한의 탑</span></div><div class="scroll"><div style="padding:18px;text-align:center"><div class="bigtime">▲</div><h2 style="margin:8px 0">무한의 탑</h2><p class="small">60초로 시작. 맞히면 시간이 늘고 층이 오른다. 눈으로 보고 암산으로 풀리는 문제만 나오고, 높이 오를수록 늘어나는 시간이 줄어든다. 틀리면 4초가 깎인다.</p></div>' +
      scopes.map(function (s) { return '<div style="padding:0 16px 10px"><button class="btn' + (s === '전체' ? ' y' : '') + '" data-s="' + s + '" style="width:100%;justify-content:space-between"><span>' + s + '</span><span>최고 ' + (S.tower[s] || 0) + '층</span></button></div>'; }).join('') + '<p class="small" style="padding:6px 16px">순위는 이 기기 안의 기록입니다.</p></div>';
    $('#tb').onclick = hub;
    $('#play').querySelectorAll('[data-s]').forEach(function (b) { b.onclick = function () { tower(b.dataset.s); }; });
  }
  function tower(scope) {
    tune('tower'); var time = 60, floor = 1, end = false, last = Date.now(), solvedHere = 0;
    $('#play').innerHTML = '<div class="top"><span>무한의 탑 · ' + esc(scope) + '</span><span style="margin-left:auto">최고 <b>' + (S.tower[scope] || 0) + '층</b></span></div><div style="display:flex;justify-content:space-around;padding:8px"><div><div class="small">층</div><div class="bigtime" id="tf">1</div></div><div><div class="small">남은 시간</div><div class="bigtime" id="tt">60</div></div></div><div class="timer"><i id="tbar" style="width:100%"></i></div><div id="tbody" style="flex:1;display:flex;flex-direction:column;min-height:0;overflow-y:auto"></div>';
    var tm = setInterval(function () { if (end) return; if (HELP) { last = Date.now(); return; } var now = Date.now(); time -= (now - last) / 1000; last = now; if (!$('#tt')) { clearInterval(tm); return; } var sec = Math.max(0, Math.ceil(time)); if (sec <= 10 && sec > 0 && String(sec) !== $('#tt').textContent) SND.sfx('warn', sec <= 5 ? 1.25 : 1); $('#tt').textContent = sec; $('#tbar').style.width = Math.min(100, time / 60 * 100) + '%'; if (time <= 0) over(); }, 100);
    /* 시간에 쫓기는 곳이라 써서 푸는 계산 단계는 내지 않는다. 높이 오를수록 어려워지는 것은 문제가 아니라 시간이다: 맞혔을 때 늘어나는 시간이 층마다 줄어든다. */
    function tierOf(f) { if (f < 6) return 1; if (f < 14) return Math.random() < .7 ? 2 : 1; return Math.random() < .85 ? 2 : 1; }
    function gainOf(f, t) { var g = t >= 2 ? 11 : 7, cut = f < 14 ? 0 : f < 22 ? 2 : f < 30 ? 3 : f < 40 ? 4 : 5; return Math.max(3, g - cut); }
    function next() {
      if (end) return; var q = MG.gen(scope, tierOf(floor), 2); $('#tf').textContent = floor;
      var h = sheet($('#tbody'), q, { tries: 3, hint: false, yes: 'yesbig', onSubmit: function (ok, sh, more) {
        if (end) return;
        if (ok) { time += gainOf(floor, q.t); floor++; solvedHere++; if (floor % 5 === 1) setTimeout(function () { SND.sfx('combo', 1.335); }, 330); S.stat.solved++; master(q.u, true); addChalk(1); S.xp += 5; mission('solve', 1); next(); }
        else { time -= 4; if (!more) { master(q.u, false); addWrong(q); sh.after(next); } }
      } });
    }
    function over() {
      end = true; clearInterval(tm); SND.bgm(null); var f = floor - 1, best = S.tower[scope] || 0, nb = f > best; SND.sfx(nb ? 'win' : 'select'); if (nb) S.tower[scope] = f; mission('tower', f, true); S.tf += f; grantPlayerOutfits(); addChalk(Math.floor(f / 2)); save();
      var title = f >= 30 ? '수능 만점 후보' : f >= 20 ? '1등급 컷 위' : f >= 12 ? '꾸준한 풀이꾼' : f >= 6 ? '진짜로 푸는 사람' : '푸는 척 탈출 중';
      modal('<h2>' + f + '층 도달</h2><p style="font-size:18px;color:var(--sky)">' + title + '</p>' + (nb ? '<p style="color:var(--chalk)">최고 기록 경신!</p>' : '<p class="small">최고 ' + best + '층</p>') + '<div class="kv"><span>맞힌 문제</span><b>' + solvedHere + '</b></div><div class="kv"><span>분필</span><b>+' + Math.floor(f / 2) + '</b></div><div class="row" style="margin-top:12px"><button class="btn" id="tq">학교로</button><button class="btn y" id="ta">다시 오르기</button></div>',
        function (m) { $('#tq', m).onclick = function () { m.remove(); hub(); }; $('#ta', m).onclick = function () { m.remove(); tower(scope); }; });
    }
    next();
  }

  // ════════ 수능 기출 ════════
  /* 수능·평가원 모의평가·교육청 학력평가 문항을 그림 그대로 싣는다. 출처 갈래 x.g: s 수능 · m 평가원 모의평가 · e 교육청 학력평가 · v 기출 변형(글로 조판). (객관식은 선택지 줄을 잘라 내고 답을 숫자로 쓴다). 문항마다 힌트 셋과 풀이가 있다.
     기록 S.kc[id] = { s: 0 풀이를 봄 · 1 힌트 없이 맞힘 · 2 혼자 한 번에 맞힘 · 3 힌트를 보고 맞힘(개수·옷에 넣지 않고 따로 모아, 다음 날부터 다시 풀게 한다), d: 날짜 }.
     옷으로 세는 문항: 처음 맞힌 것, 또는 맞힌 지 7일이 지나 다시 맞힌 것. 풀이를 본 문항은 그날에는 다시 나오지 않는다. */
  var KI = window.KICE || [], KBY = {}, KUN = {}; KI.forEach(function (x) { KBY[x.id] = x; KUN[x.u] = (KUN[x.u] || 0) | (x.p === 4 ? 2 : x.p === 3 ? 1 : 4); });   /* 2점(비트 4)은 옷 개수·단계에 넣지 않는다: 분필 4, 경험치 20, 함께 맞히면 인연 K2BOND, 단계 기록은 2단계로(내가 정함) */
  function kgot(x) { var r = S.kc[x.id]; return !!r && (r.s === 1 || r.s === 2); }
  function khint(x) { var r = S.kc[x.id]; return !!r && r.s === 3; }
  function ksolved() { var n = 0; KI.forEach(function (x) { if (kgot(x)) n++; }); return n; }
  function daysSince(d) { var a = new Date(d + 'T00:00:00'), b = new Date(today() + 'T00:00:00'); return isNaN(a) ? 999 : Math.round((b - a) / 864e5); }
  function kstate(x) { var r = S.kc[x.id]; if (!r) return 'new'; if (r.s === 0 || r.s === 3) return r.d === today() ? 'wait' : 'again'; return daysSince(r.d) >= 7 ? 'review' : 'done'; }
  /* 낼 문항 고르기: 새 문항 → 틀렸던 문항 → 오래전에 맞힌 문항 → (연습으로) 맞힌 문항. dmax: 4점에서 쉬운 것만(2) */
  var KG = [['', '전체'], ['s', '수능'], ['m', '평가원 모의평가'], ['e', '교육청 학력평가'], ['v', '기출 변형']];
  function kpick(p, unit, skip, dmax, grp, dmin) {
    var pool = KI.filter(function (x) { return x.p === p && (!unit || x.u === unit) && (!grp || x.g === grp) && !(skip && skip[x.id]) && (!dmax || x.d <= dmax) && (!dmin || x.d >= dmin); }), by = { 'new': [], again: [], review: [], done: [], wait: [] };
    pool.forEach(function (x) { by[kstate(x)].push(x); });
    var src = by['new'].length ? by['new'] : by.again.length ? by.again : by.review.length ? by.review : by.done.length ? by.done : by.wait; if (!src.length) return null;
    if (p === 4 && !dmax && !dmin) { var easy = src.filter(function (x) { return x.d === 2; }), lv5 = unit ? zdone(unit, 5) : false; if (easy.length && !lv5) src = easy; }
    return src[Math.floor(Math.random() * src.length)];
  }
  function kq(x) { return { u: x.u, t: 3, a: x.a, q: '', hint: '', sol: '', kid: x.id }; }
  /* 기출 변형 문항의 본문: 줄마다 한 단. '[[' 와 ']]' 사이는 조건 상자, '>>' 로 시작하는 줄은 가운데에 놓는 식. */
  function ktext(t, fg, x) {
    return String(t).split('\n').map(function (l) { l = l.trim(); if (!l) return ''; if (l === '[[') return '<div class="kbox">'; if (l === ']]') return '</div>'; if (l === '@@') { var f = fg && MG.fig ? MG.fig(fg) : x && x.c ? '<img data-kid="' + x.id + '" src="' + ksrc(x) + '" alt="문제의 그림" width="' + x.iw + '" height="' + x.ih + '">' : ''; return f ? '<div class="qfig">' + f + '</div>' : ''; } var c = l.indexOf('>>') === 0; return '<div class="sl' + (c ? ' kc' : '') + '">' + MX.tex(c ? l.slice(2).trim() : l) + '</div>'; }).join('');
  }
  var KFORCE = null;
  /* 그림 묶음(js/ki/<이름>.js): 문항에 c 가 있으면 그림이 묶음 안에 있다. 처음 쓸 때 한 번 읽고, 다 읽히면 화면의 그림을 채운다. */
  var KCH = {}, KBLANK = 'data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==';
  function kfill() { var K = window.KIMG || {}; document.querySelectorAll('img[data-kid]').forEach(function (im) { var u = K[im.getAttribute('data-kid')]; if (u && im.getAttribute('src') !== u) im.src = u; }); }
  function kchunk(c) { if (KCH[c]) return; KCH[c] = 1; var sc = document.createElement('script'); sc.src = 'js/ki/' + c + '.js'; sc.onload = function () { KCH[c] = 2; kfill(); }; sc.onerror = function () { KCH[c] = 0; sc.remove(); }; document.head.appendChild(sc); }
  function ksrc(x) { if (!x.c) return 'img/kice/' + x.id + '.webp'; var u = (window.KIMG || {})[x.id]; if (u) return u; kchunk(x.c); return KBLANK; }
  function kwarm() { var seen = {}; KI.forEach(function (x) { if (x.c && !seen[x.c]) { seen[x.c] = 1; kchunk(x.c); } }); }
  function kopt(x, o) {
    if (!x) return o;
    o.tag = x.src + ' · ' + x.p + '점' + (x.p === 4 && KLV[x.d] ? ' ' + KLV[x.d] : ''); o.kq = x.t && x.c ? Math.round(x.iw * 1.3) : x.w || 1; o.stage = x.p === 2 ? 2 : x.p === 3 ? 4 : 5;
    var how = /^[ㄱㄴㄷㄹ]+$/.test(x.a) ? '보기에서 옳은 것을 모두 고릅니다' : MG.ext(x.a) ? '답은 식으로 씁니다' : '답은 숫자로 씁니다';
    if (x.t) o.qhtml = '<div class="kqs kqt" data-kid="' + x.id + '">' + ktext(x.t, x.fg, x) + '</div><div class="kqn">' + (x.ref ? '참고한 기출: ' + esc(x.ref) + ' <span class="nw">· ' + how + '</span>' : (x.c ? '그림을 누르면 크게 볼 수 있습니다 · ' : '') + how) + '</div>';
    else o.qhtml = '<div class="kqs"><img data-kid="' + x.id + '" src="' + ksrc(x) + '" alt="' + esc(x.src) + '" width="' + x.w + '" height="' + x.h + '" style="width:min(100%,' + Math.round(x.w * .7) + 'px)"></div><div class="kqn">그림을 누르면 크게 볼 수 있습니다 · ' + how + '</div>';
    o.hints = x.hs.map(function (h) { return MX.tex(MX.polx(h)); }); o.solHtml = MX.texs(MX.polx(x.s));
    return o;
  }
  /* 맞힘·틀림 적기. 옷으로 셀 수 있는 맞힘이면 true */
  function kmark(x, ok, clean, hinted) {
    var st = kstate(x), prev = S.kc[x.id], kept = prev && (prev.s === 1 || prev.s === 2) && st !== 'review';
    if (ok) {
      if (st === 'wait') return false;                                            /* 오늘 풀이나 힌트를 본 문항: 연습일 뿐 */
      if (hinted) { S.kc[x.id] = st === 'new' || st === 'again' ? { s: 3, d: today() } : { s: prev.s, d: st === 'review' ? today() : prev.d }; return false; }
      S.kc[x.id] = { s: clean ? 2 : Math.max(1, kept ? prev.s : 1), d: st === 'done' ? prev.d : today() }; return st !== 'done';
    }
    S.kc[x.id] = kept ? { s: prev.s, d: prev.d } : { s: prev && prev.s === 3 ? 3 : 0, d: today() }; return false;
  }
  var KSEL = { who: null, p: 3, unit: '', g: '', pile: false, lv: 0 }, KLV = ['', '', '중', '상', '최상'];   /* lv: 4점의 난이도(0 전체 · 2 중 · 3 상 · 4 최상. 문항의 d 와 같은 수) */
  function kicePage() {
    var ids = [S.av].concat(D.chars.filter(function (c) { return began(c.id); }).map(function (c) { return c.id; }));
    if (!KSEL.who || ids.indexOf(KSEL.who) < 0) KSEL.who = ids.filter(function (id) { var a = kcount(id); return a[0] < KNEED[0] || a[1] < KNEED[1]; })[0] || S.av;
    var gs = KG.filter(function (g) { return !g[0] || KI.some(function (x) { return x.g === g[0]; }); }); if (!gs.some(function (g) { return g[0] === KSEL.g; })) KSEL.g = '';
    var klv = KSEL.p === 4 ? KSEL.lv : 0, hardOn = klv === 4, khard = function (x) { return !klv || x.d === klv; };
    if (KSEL.g && !KI.some(function (x) { return x.p === KSEL.p && khard(x) && x.g === KSEL.g; })) KSEL.g = '';
    var inSel = function (x) { return x.p === KSEL.p && khard(x) && (!KSEL.g || x.g === KSEL.g); };
    if (KSEL.unit && !KI.some(function (x) { return inSel(x) && x.u === KSEL.unit; })) KSEL.unit = '';
    var n2 = 0, t2 = 0, n3 = 0, n4 = 0, t3 = 0, t4 = 0; KI.forEach(function (x) { var ok = kgot(x); if (x.p === 2) { t2++; if (ok) n2++; } else if (x.p === 3) { t3++; if (ok) n3++; } else { t4++; if (ok) n4++; } });
    KSEL.pile = false; var pile = KI.filter(khint), pready = pile.filter(function (x) { return kstate(x) !== 'wait'; }).length;
    var units = MG.UNITS.filter(function (u) { return KI.some(function (x) { return inSel(x) && x.u === u.id; }); }), who = KSEL.who, me = who === S.av, kc = kcount(who), i5 = KSEL.p === 3 ? 0 : 1;
    var left = KI.filter(function (x) { return inSel(x) && (!KSEL.unit || x.u === KSEL.unit) && kstate(x) !== 'done' && kstate(x) !== 'wait'; }).length;
    var gcnt = function (g) { return KI.filter(function (x) { return x.p === KSEL.p && khard(x) && (!g || x.g === g); }).length; }, nlv = function (d) { return KI.filter(function (x) { return x.p === 4 && x.d === d; }).length; };
    var body = '<p class="small" style="padding:10px 16px 4px;line-height:1.6">수능, 평가원 모의평가, 교육청 학력평가 문항을 그대로 실었다. 「기출 변형」은 기출을 참고해 새로 만든 문항이고, 참고한 기출이 따로 있으면 문제 아래에 적었다. 객관식이었던 문항도 선택지 없이 답을 숫자로 쓴다. 기회는 3번, 힌트는 3단계, 시간제한은 없다. 힌트를 보고 맞힌 문항은 맞힌 개수와 옷에 넣지 않고 따로 모아 두며, 다음 날부터 다시 풀 수 있다.</p>' +
      '<div class="kv" style="margin:0 16px"><span>맞힌 문항</span><b>' + (t2 ? '2점 ' + n2 + '/' + t2 + ' · ' : '') + '3점 ' + n3 + '/' + t3 + ' · 4점 ' + n4 + '/' + t4 + '</b></div>' +
      (pile.length ? '<div class="kv" style="margin:6px 16px 0"><span>힌트를 보고 푼 문항</span><b>' + pile.length + '문항</b></div><div style="padding:8px 16px 0"><button class="btn" id="kpile" style="width:100%"' + (pready ? '' : ' disabled') + '>' + (pready ? '힌트 없이 다시 풀기 · ' + pready + '문항' : '오늘 힌트를 본 문항은 내일부터 다시 풀 수 있다') + '</button></div>' : '') +
      '<div class="subh">함께 풀 사람</div><div class="kwho">' + ids.map(function (id) { var a = kcount(id); return '<button data-w="' + id + '" class="' + (id === who ? 'on' : '') + '">' + face(id, 'n') + '<b>' + esc(id === S.av ? '혼자 풀기' : given(id)) + '</b><span>3점 ' + Math.min(a[0], KNEED[0]) + '/' + KNEED[0] + '<br>4점 ' + Math.min(a[1], KNEED[1]) + '/' + KNEED[1] + '</span></button>'; }).join('') + '</div>' +
      '<p class="small" style="padding:6px 16px 0;line-height:1.6">' + (me ? '혼자' : esc(gwa(given(who))) + ' 함께') + ' 3점 ' + KNEED[0] + '문제를 맞히면 옷 「' + esc((OUT[who] || {})[5] || '') + '」, 4점 ' + KNEED[1] + '문제를 맞히면 옷 「' + esc((OUT[who] || {})[6] || '') + '」을 받는다.</p>' +
      '<div class="subh">배점</div><div class="scope">' + (t2 ? '<button data-p="2" class="' + (KSEL.p === 2 ? 'on' : '') + '">2점</button>' : '') + '<button data-p="3" class="' + (KSEL.p === 3 ? 'on' : '') + '">3점</button><button data-p="4" class="' + (KSEL.p === 4 ? 'on' : '') + '">4점</button></div>' +
      (KSEL.p === 4 ? '<div class="subh">난이도</div><div class="scope"><button data-kh="0" class="' + (klv ? '' : 'on') + '">전체</button>' + [2, 3, 4].map(function (d) { return '<button data-kh="' + d + '" class="' + (klv === d ? 'on' : '') + '">' + KLV[d] + ' ' + nlv(d) + '</button>'; }).join('') + '</div>' : '') +
      '<div class="subh">출처</div><div class="scope units">' + gs.filter(function (g) { return !g[0] || gcnt(g[0]); }).map(function (g) { return '<button data-kg="' + g[0] + '" class="' + (KSEL.g === g[0] ? 'on' : '') + '">' + g[1] + ' ' + gcnt(g[0]) + '</button>'; }).join('') + '</div>' +
      '<div class="subh">단원</div><div class="scope units"><button data-ku="" class="' + (!KSEL.unit ? 'on' : '') + '">모든 단원</button>' + units.map(function (u) { return '<button data-ku="' + u.id + '" class="' + (KSEL.unit === u.id ? 'on' : '') + '">' + esc(u.n) + '</button>'; }).join('') + '</div>' +
      '<p class="small" style="padding:8px 16px 0;line-height:1.6">' + (hardOn ? '최상은 수능과 모의평가에서 끝 번호로 나오던 문항이다. 힌트 3단계를 차례로 열어 가며 풀어도 된다. ' : klv === 3 ? '상은 끝 번호 바로 앞에 나오던 문항이다. ' : klv === 2 ? '중은 4점 가운데 앞 번호로 나오던 문항이다. ' : KSEL.p === 4 ? '4점은 쉬운 문항부터 나온다. ' : KSEL.p === 2 ? '2점은 시험지 맨 앞에 나오는 기본 문항이다. 옷 개수에는 넣지 않는다. ' : '') + '풀이를 본 문항은 내일부터 다시 나오고, 맞힌 문항은 7일 뒤에 다시 풀면 또 인정된다.</p>' +
      '<div style="padding:14px 16px 22px"><button class="btn y" id="kgo" style="width:100%">' + (left ? (klv ? '4점 ' + KLV[klv] + ' 문항 풀기' : KSEL.p + '점 문항 풀기') + ' · 남은 ' + left + '문항' : '오늘 풀 수 있는 새 문항이 없다 · 맞힌 문항으로 연습') + '</button></div>';
    var el = page('수능 기출', body); setTimeout(kwarm, 600);
    el.querySelectorAll('[data-w]').forEach(function (b) { b.onclick = function () { SND.sfx('tap'); KSEL.who = b.dataset.w; kicePage(); }; });
    el.querySelectorAll('[data-p]').forEach(function (b) { b.onclick = function () { SND.sfx('tap'); KSEL.p = +b.dataset.p; kicePage(); }; });
    el.querySelectorAll('[data-kh]').forEach(function (b) { b.onclick = function () { SND.sfx('tap'); KSEL.lv = +b.dataset.kh || 0; kicePage(); }; });
    el.querySelectorAll('[data-ku]').forEach(function (b) { b.onclick = function () { SND.sfx('tap'); KSEL.unit = b.dataset.ku; kicePage(); }; });
    el.querySelectorAll('[data-kg]').forEach(function (b) { b.onclick = function () { SND.sfx('tap'); KSEL.g = b.dataset.kg; kicePage(); }; });
    $('#kgo').onclick = function () { SND.sfx('tap'); kiceRun(); };
    var kpb = $('#kpile'); if (kpb) kpb.onclick = function () { SND.sfx('tap'); KSEL.pile = true; kiceRun(); };
    var on = el.querySelector('.kwho .on'); if (on) rowShow(on.parentNode, on, 14);
  }
  function kpile() { var a = KI.filter(function (x) { return khint(x) && kstate(x) !== 'wait'; }); return a.length ? a[Math.floor(Math.random() * a.length)] : null; }
  function kiceRun() {
    var who = KSEL.who, me = who === S.av, x = KFORCE && KBY[KFORCE] ? KBY[KFORCE] : KSEL.pile ? kpile() : kpick(KSEL.p, KSEL.unit || null, null, KSEL.p === 4 ? KSEL.lv : 0, KSEL.g, KSEL.p === 4 ? KSEL.lv : 0);
    if (!x) { if (KSEL.pile) { kicePage(); toast('힌트를 보고 푼 문항을 모두 다시 풀었다'); } else toast('이 조건에 맞는 문항이 없다'); return; }
    show('play'); tune('hub');
    $('#play').innerHTML = '<div class="top"><button class="back" id="kb">◀ 기출</button><span>수능 기출 · ' + esc(me ? '혼자 풀기' : gwa(given(who)) + ' 함께') + '</span>' + face(who, 'n', ' id="kface" style="margin-left:auto;--s:30px"') + '</div><div id="kbody" style="flex:1;display:flex;flex-direction:column;min-height:0;overflow-y:auto"></div>';
    $('#kb').onclick = kicePage;
    var q = kq(x);
    sheet($('#kbody'), q, kopt(x, { tries: 3, hint: true, onSubmit: function (ok, sh, more) {
      if (more) return;
      var st0 = kstate(x), counts = kmark(x, ok, sh.clean, sh.hinted), i5 = x.p === 3 ? 0 : 1, p2 = x.p === 2, msg;
      if (ok) {
        S.stat.solved++; master(x.u, sh.clean); mission('solve', 1); mission('c', 1); S.xp += p2 ? 20 : x.p === 3 ? 30 : 50;
        var ch = (p2 ? 4 : x.p === 3 ? 6 : 10) + (sh.clean ? 2 : 0); addChalk(ch); if (!me) addBond(who, p2 ? (counts ? K2BOND : 0) : counts ? KBOND[i5] : sh.hinted && (st0 === 'new' || st0 === 'again') ? KBHINT[i5] : 0);
        if (counts && !p2) { var a = S.kp[who] || (S.kp[who] = [0, 0]); a[i5]++; grantKiceOutfits(); }
        var kc = kcount(who); msg = (sh.clean ? '혼자 힘으로 한 번에 맞혔다. ' : '맞혔다. ') + '분필 +' + ch + (p2 ? '' : counts ? ' · ' + (me ? '혼자 푼 ' : esc(gwa(given(who))) + ' 푼 ') + x.p + '점 ' + Math.min(kc[i5], KNEED[i5]) + '/' + KNEED[i5] : (st0 === 'wait' ? ' · 오늘 풀이나 힌트를 본 문항이라 연습으로만 센다' : sh.hinted ? ' · 힌트를 본 문항이라 개수에는 넣지 않는다. 내일부터 힌트 없이 다시 풀 수 있다' : ' · 이미 맞힌 문항이라 옷으로는 세지 않는다'));
      } else { master(x.u, false); msg = '풀이를 읽어 두자. 이 문항은 내일부터 다시 나온다.'; }
      save(); var f = $('#kface i'); if (f) f.style.cssText = fcss(who, ok ? 's' : 'n');
      var bm = $('#bmsg'); if (bm) bm.innerHTML = '<b>' + msg + '</b>';
      sh.after(kiceRun); var c = $('#cont'); if (c) c.textContent = '다음 문항 ▶';
    }, onBack: kicePage }));
  }

  // ════════ 맞춤 연습 ════════
  /* 지금 수준에 딱 맞는 문제 여섯 개. 단원마다 '도달한 단계 바로 위'를 내고, 단원을 섞어 낸다. 시간제한 없음, 힌트 있음. */
  function fitUnits(only) {
    if (only) { if (MG.unit(only)) return [only]; var su = MG.UNITS.filter(function (x) { return x.s === only; }).map(function (x) { return x.id; }); if (su.length) return su; }   // 단원 하나, 또는 과목 하나
    var m = {}; D.chars.forEach(function (c) { if (began(c.id) && REC[c.id]) m[REC[c.id]] = 1; }); Object.keys(S.zp).forEach(function (u) { if (MG.unit(u)) m[u] = 1; });
    var a = Object.keys(m); return a.length ? a : ['C1'];
  }
  /* 한 번에 두 단원까지: 지금 하는 장의 단원과, 나머지 가운데 단계가 가장 낮은 단원. 단원마다 세 문제를 풀어야 그 자리에서 단계가 오르내린다. */
  var FITLAST = '';
  function fitFocus(us) {
    if (us.length <= 2) return us.slice();
    var cur = '', low = 9, rest, pool; D.chars.forEach(function (c) { if (c.ch && c.ch <= S.ch && REC[c.id] && us.indexOf(REC[c.id]) >= 0 && (!cur || c.ch >= cur[0])) cur = [c.ch, REC[c.id]]; });
    cur = cur ? cur[1] : us[Math.floor(Math.random() * us.length)];
    rest = us.filter(function (u) { return u !== cur; }); rest.forEach(function (u) { low = Math.min(low, zlevel(u)); });
    pool = rest.filter(function (u) { return zlevel(u) === low; }); if (pool.length > 1) pool = pool.filter(function (u) { return u !== FITLAST; });
    FITLAST = pool[Math.floor(Math.random() * pool.length)]; return [cur, FITLAST];
  }
  /* 맞춤 연습을 시작하기 전에 범위를 고른다(2027-01-01 민우 "맞춤 연습에서 단원 선택할 수 있게 해줘."): 알아서 · 과목 하나 · 단원 하나. 고른 것은 게임을 켜 둔 동안만 기억한다. */
  var FITSEL = '';
  function fitPick() {
    var cur = FITSEL, sub = MG.unit(cur) ? MG.unit(cur).s : cur;
    modal('<div class="bpick"><h2>어느 단원을 연습할까요?</h2><p class="small">고른 범위에서 지금 수준에 맞는 문제 6개가 나옵니다.</p><div class="bpk"></div></div><div class="row" style="margin-top:12px"><button class="btn" id="fpx" data-esc="1">닫기</button><button class="btn y" id="fpgo">시작</button></div>', function (m) {
      function shut() { if (m.parentNode) m.parentNode.removeChild(m); }
      function draw() {
        $('.bpk', m).innerHTML = '<div class="bps">' + [['', '알아서'], ['대수', '대수'], ['미적분Ⅰ', '미적분Ⅰ'], ['확률과 통계', '확률과 통계']].map(function (x) { return '<button data-s="' + x[0] + '" class="' + (x[0] === sub ? 'on' : '') + '">' + x[1] + '</button>'; }).join('') + '</div>' +
          (sub ? '<div class="bpu"><button data-s="' + esc(sub) + '" class="' + (cur === sub ? 'on' : '') + '">모든 단원</button>' + MG.UNITS.filter(function (x) { return x.s === sub; }).map(function (x) { return '<button data-s="' + x.id + '" class="' + (cur === x.id ? 'on' : '') + '">' + esc(x.n) + '<br><span style="font-size:12px;opacity:.75">' + ZN[zstart(x.id) - 1] + ' 단계</span></button>'; }).join('') + '</div>' : '<p class="bpn">지금 하는 장의 단원과 가장 덜 한 단원을 번갈아 냅니다.</p>');
        m.querySelectorAll('.bpk [data-s]').forEach(function (b) { b.onclick = function () { SND.sfx('tap'); cur = b.dataset.s; sub = MG.unit(cur) ? MG.unit(cur).s : cur; draw(); }; });
      }
      draw();
      $('#fpx', m).onclick = function () { SND.sfx('tap'); shut(); };
      $('#fpgo', m).onclick = function () { SND.sfx('tap'); FITSEL = cur; shut(); fitRun(cur); };
    });
  }
  function fitRun(only) {
    var N = 6, n = 0, got = 0, streak = 0, us = fitFocus(fitUnits(only)), before = {}, used = {}, usedG = {};
    us.forEach(function (u) { before[u] = zlevel(u); });
    show('play'); tune('hub');
    $('#play').innerHTML = '<div class="top"><button class="back" id="fb">◀ 학교</button><span id="fhd">맞춤 연습</span></div><div id="fbody" style="flex:1;display:flex;flex-direction:column;min-height:0;overflow-y:auto"></div>';
    $('#fb').onclick = function () { save(); hub(); };
    function next() {
      if (n >= N) return fin();
      n++;
      /* 두 단원을 번갈아 낸다. 단계는 문제마다 다시 본다(방금 넘어갔으면 위 단계, 거듭 막혔으면 아래 단계). */
      var u = us[(n - 1) % us.length], st = zstart(u), x = null, q = null, ws, cp;
      /* 꽤 잘하면 기출: 이번 판에서 힌트 없이 한 번에 세 번을 내리 맞히면, 아직 연습 단계여도 그 단원의 기출을 낸다(2027-01-01 민우 "꽤 잘하면 기출 문제도 나오게 해."). 기출을 두 번 내리 깨끗이 맞히면 그 단계에 도달한 것으로 적힌다. */
      if (st <= 2 && streak === 3 && ((KUN[u] || 0) & 4)) { x = kpick(2, u, used, 0); if (x && kstate(x) === 'wait') x = null; if (x) { st = 2; used[x.id] = 1; } }   /* 낮은 단계에서는 2점 기출이 먼저, 그것도 깨끗이 맞히면 다음에 3점 */
      if (!x && st <= 3 && streak >= 3) { cp = zhas(u, 4) ? 3 : zhas(u, 5) ? 4 : 0; x = cp ? kpick(cp, u, used, 0) : null; if (x && kstate(x) === 'wait') x = null; if (x) { st = cp === 3 ? 4 : 5; used[x.id] = 1; } }
      if (!x && st >= 4) { x = kpick(st === 4 ? 3 : 4, u, used, 0); if (x && (kstate(x) === 'wait')) x = null; if (!x) st = 3; else used[x.id] = 1; }
      if (!x && n > us.length && n <= 2 * us.length) {   // 그 단원의 둘째 문제: 이 단계에서 틀렸던 유형이 오답노트에 남아 있으면 그 유형을 새 수로 다시 낸다
        ws = S.wrong.filter(function (w) { return !w.fixed && w.u === u && w.t === st && w.gid && !usedG[w.gid]; }); if (ws.length) q = MG.byId(ws[0].gid);
      }
      if (!x && !q) q = MG.gen(u, st); if (x) q = kq(x); else usedG[q.gid] = 1;
      $('#fhd').textContent = '맞춤 연습 ' + n + '/' + N + ' · ' + MG.unit(u).n + ' · ' + ZN[st - 1] + ' 단계';
      sheet($('#fbody'), q, kopt(x, { tries: 3, hint: true, onSubmit: function (ok, sh, more) {
        if (more) return;
        streak = ok && sh.clean ? streak + 1 : 0;
        if (ok) {
          got++; S.stat.solved++; master(u, sh.clean); mission('solve', 1); var sj = MG.unit(u).s; mission(sj === '대수' ? 'a' : sj === '미적분Ⅰ' ? 'c' : 'p', 1); addChalk(x ? (x.p === 2 ? 4 : x.p === 3 ? 6 : 10) : CHALK[st]); S.xp += st * 10;
          if (x && kmark(x, true, sh.clean, sh.hinted) && x.p !== 2) { var a = S.kp[S.av] || (S.kp[S.av] = [0, 0]); a[x.p === 3 ? 0 : 1]++; grantKiceOutfits(); }
        } else { master(u, false); if (x) kmark(x, false); else addWrong(q); }
        save(); sh.after(next); var c = $('#cont'); if (c) c.textContent = n >= N ? '결과 보기 ▶' : '다음 문제 ▶';
      } }));
    }
    function fin() {
      var rows = us.map(function (u) { var b = before[u], a = zlevel(u), tried = S.zp[u]; if (!tried) return ''; var dn = zstart(u) < znext(u); return '<div class="kv"><span>' + esc(MG.unit(u).n) + '</span><b>' + zdots(u) + (a > b ? ' <span style="color:var(--good)">' + ZN[a - 1] + ' 도달</span>' : dn ? ' <span class="small">' + ZN[zstart(u) - 1] + '부터 다시</span>' : '') + '</b></div>'; }).join('');
      var weak = us.filter(function (u) { return zstuck(S.zp[u], 1) && CN[u] && lnTopics(u).length; })[0];
      addChalk(4); save(); SND.sfx('win');
      modal('<h2>맞춤 연습 끝</h2><div class="kv"><span>맞힌 문제</span><b>' + got + ' / ' + N + '</b></div>' + rows + '<p class="small" style="margin:8px 0 0;line-height:1.6">힌트 없이 한 번에 맞히는 일이 이어지면 한 단계 위 문제가, 세 번을 내리 맞히면 기출 문제가 나옵니다. 거듭 막히면 한 단계 아래에서 다지고 돌아옵니다.</p>' + (weak ? '<p class="small" style="margin:8px 0 0;line-height:1.6">「' + esc(MG.unit(weak).n) + '」' + eun(MG.unit(weak).n) + ' 개념 공부에서 그림 카드를 먼저 보고 오면 쉬워집니다.</p><button class="btn" id="fc" style="width:100%;margin-top:8px">개념 공부로 ▶</button>' : '') + '<div class="row" style="margin-top:12px"><button class="btn" id="fq">학교로</button><button class="btn y" id="fa">6문제 더</button></div>',
        function (m) { if ($('#fc', m)) $('#fc', m).onclick = function () { m.remove(); conceptUnit(weak); }; $('#fq', m).onclick = function () { m.remove(); hub(); }; $('#fa', m).onclick = function () { m.remove(); fitRun(only); }; });
    }
    next();
  }
  function zdots(u) { var top = ztop(u), lv = zlevel(u), h = ''; for (var k = 1; k <= 5; k++) h += '<i class="zd' + (!zhas(u, k) ? ' no' : k <= lv ? ' on' : '') + '"></i>'; return '<span class="zds">' + h + '</span>'; }

  // ════════ 페이지들 ════════
  /* 옆으로 미는 줄. 같은 화면을 다시 그려도(단추를 고를 때마다 통째로 다시 그린다) 밀어 둔 자리가 처음으로 돌아가지 않게, 줄마다 가로 자리를 기억했다가 되살린다.
     줄은 종류(class)와 첫 단추의 data 이름으로 알아본다(기출 화면처럼 줄 수가 달라지는 화면에서도 엉뚱한 줄에 붙지 않게). */
  var HROW = '.chips,.kwho,.rpl,.scope';
  function rowKey(r) { var b = r.querySelector('button'); return r.className + ':' + (b ? Object.keys(b.dataset).join(',') : ''); }
  /* 고른 단추가 줄 끝에 잘려 있으면 다 보이는 데까지만 민다. 잘리지 않았으면 그대로 둔다 */
  function rowShow(row, on, pad) { if (!row || !on) return; var ra = on.getBoundingClientRect(), rb = row.getBoundingClientRect(); pad = pad || 10; if (!rb.width) return; if (ra.right > rb.right - pad) row.scrollLeft += ra.right - rb.right + pad; else if (ra.left < rb.left + pad) row.scrollLeft -= rb.left + pad - ra.left; }
  function page(title, body, back) {
    var el = $('#page'), old = $('#pg'), same = el.classList.contains('on') && el.getAttribute('data-t') === title && !!old, keep = same ? old.scrollTop : 0, xs = {};
    if (same) Array.prototype.forEach.call(old.querySelectorAll(HROW), function (r) { if (r.scrollLeft) xs[rowKey(r)] = r.scrollLeft; });
    show('page'); el.setAttribute('data-t', title);
    el.innerHTML = '<div class="top"><button class="back" id="pb">◀ ' + (back ? '뒤로' : '학교') + '</button><span>' + esc(title) + '</span></div><div class="scroll" id="pg">' + body + '</div>';
    Array.prototype.forEach.call($('#pg').querySelectorAll(HROW), function (r) { var x = xs[rowKey(r)]; if (x) r.scrollLeft = x; });
    if (keep) { $('#pg').scrollTop = keep; var pg = $('#pg'); requestAnimationFrame(function () { if (pg.isConnected && pg.scrollTop !== keep) pg.scrollTop = keep; }); }
    $('#pb').onclick = back || hub; return el;
  }
  var WTAB = 0;
  function wrongPage(tab) {
    if (tab === 0 || tab === 1) WTAB = tab;
    var all = S.wrong.filter(function (w) { return !w.fixed; }), bl = all.filter(function (w) { return w.src === 'b'; }), list = WTAB ? bl : all, fixedN = S.wrong.length - all.length;
    var miss = WTAB ? Object.keys(S.cd).filter(function (g) { return CMAP[g] && S.cd[g][2] > 0; }).slice(0, 20).map(function (g) { return MG.cardById(g); }).filter(Boolean) : [];
    var el = page('오답노트', '<div class="scope wtab"><button data-w="0" class="' + (WTAB ? '' : 'on') + '">전체 ' + all.length + '</button><button data-w="1" class="' + (WTAB ? 'on' : '') + '">전투에서 틀린 문제 ' + bl.length + '</button></div>' +
      '<p class="small" style="padding:10px 14px 0">' + (WTAB ? '전투에서 한 번이라도 틀린 문제가 모입니다.' : '3번 틀린 문제와 전투에서 틀린 문제가 모입니다.') + ' 다시 맞히면 ‘극복’. 극복 ' + fixedN + '개.</p><div class="list">' + (list.length ? list.map(function (w, i) { return '<div class="wr"><div class="small">' + esc(MG.unit(w.u).n) + ' · ' + w.when + (w.src === 'b' ? ' · 전투' : '') + '</div><div class="q">' + QH(w) + '</div><button class="btn" data-i="' + S.wrong.indexOf(w) + '" style="margin-top:8px;width:100%">다시 풀기</button></div>'; }).join('') : '<p style="padding:20px;text-align:center" class="small">' + (WTAB ? '전투에서 틀린 문제가 아직 없다.' : '비어 있다. 아직 덮어 둔 문제가 없다는 뜻.') + '</p>') + '</div>' +
      (miss.length ? '<div class="wmiss">' + missList(miss, '받아치기에서 놓친 것과 같은 종류의 식 ' + miss.length + '개') + '</div>' : ''));
    MX.fit(el); if (miss.length) fight().fit(el);
    el.querySelectorAll('[data-i]').forEach(function (b) { b.onclick = function () { retry(S.wrong[+b.dataset.i]); }; });
    el.querySelectorAll('[data-w]').forEach(function (b) { b.onclick = function () { SND.sfx('tap'); wrongPage(+b.dataset.w); }; });
  }
  function retry(w) {
    show('play');
    $('#play').innerHTML = '<div class="top"><button class="back" id="rb">◀ 오답노트</button><span>다시 풀기</span></div><div id="rbody" style="flex:1;display:flex;flex-direction:column;min-height:0;overflow-y:auto"></div>';
    $('#rb').onclick = wrongPage;
    sheet($('#rbody'), w, { tries: 3, hint: true, onSubmit: function (ok, sh, more) {
      if (ok) { w.fixed = true; addChalk(8); S.xp += 15; mission('fix', 1); master(w.u, true); save(); toast('극복! 분필 +8'); sh.after(wrongPage); }
      else if (!more) sh.after(wrongPage);
    } });
  }
  function statsPage() {
    var subs = ['대수', '미적분Ⅰ', '확률과 통계'], weak = MG.UNITS.filter(function (u) { var m = S.mastery[u.id]; return m && m.tot >= 3; }).sort(function (a, b) { var x = S.mastery[a.id], y = S.mastery[b.id]; return x.ok / x.tot - y.ok / y.tot; }).slice(0, 3);
    var body = '<div style="padding:12px 14px"><div class="kv"><span>맞힌 문제</span><b>' + S.stat.solved + '</b></div><div class="kv"><span>최고 콤보</span><b>' + S.stat.maxCombo + '</b></div><div class="kv"><span>라이벌 전적</span><b>' + S.duel.W + '승 ' + S.duel.L + '패</b></div><div class="kv"><span>무한의 탑 최고</span><b>' + (S.tower['전체'] || 0) + '층</b></div></div>' +
      (weak.length ? '<div class="subh">약한 단원</div><div style="padding:6px 14px">' + weak.map(function (u) { return '<button class="btn" data-u="' + u.id + '" style="width:100%;margin-bottom:6px;justify-content:space-between"><span>' + esc(u.n) + '</span><span class="small">연습 ▶</span></button>'; }).join('') + '</div>' : '') +
      subs.map(function (s) { return '<div class="subh">' + s + '</div><div class="bars" style="padding:4px 14px">' + MG.UNITS.filter(function (u) { return u.s === s; }).map(function (u) { var m = S.mastery[u.id] || { ok: 0, tot: 0 }, r = m.tot ? m.ok / m.tot : 0; var lv = zlevel(u.id), top = ztop(u.id); return '<button class="b zrow" data-z="' + u.id + '"><span>' + esc(u.n) + '</span>' + zdots(u.id) + '<em>' + (lv >= top ? '모두 도달' : (S.zp[u.id] ? '다음 ' : '처음 ') + ZN[znext(u.id) - 1]) + (m.tot ? ' · ' + Math.round(r * 100) + '%' : '') + '</em></button>'; }).join('') + '</div>'; }).join('') + '<p class="small" style="padding:12px 14px;line-height:1.7">단계는 암산 → 개념 → 계산 → 수능 3점 → 수능 4점 순서다. 힌트 없이 한 번에 맞히는 일이 이어지면 그 단계의 칸이 찬다. 단원을 누르면 지금 단계에 맞는 문제로 연습한다. 빗금 친 칸은 기출 문항이 실리지 않은 단계다. 오른쪽 숫자는 첫 시도에 맞힌 비율이다.</p>';
    var el = page('단원 숙련도', body);
    el.querySelectorAll('[data-u]').forEach(function (b) { b.onclick = function () { freeGo('', b.dataset.u, '약한 단원 집중 연습: ' + MG.unit(b.dataset.u).n); }; });
    el.querySelectorAll('[data-z]').forEach(function (b) { b.onclick = function () { SND.sfx('tap'); fitRun(b.dataset.z); }; });
  }
  function peoplePage() {
    var ids = keepIds();
    var el = page('인연', '<p class="small" style="padding:10px 14px 0;line-height:1.7">인연은 사람마다 200점까지 쌓인다. 20점마다 물건이나 장면이 하나씩 열린다. 받은 물건 ' + keepCount() + ' / ' + ids.length * 5 + '</p><div class="people">' + ids.map(function (id) {
      var m = met(id), w = m ? stepWait(id) : 0, b = m ? bond(id) : 0;
      return '<button class="person' + (m ? '' : ' lock') + '" data-id="' + id + '"><img src="' + stand(id) + '" alt="">' + (w ? '<i class="pdot">!</i>' : '') + (sayWait(id) ? '<i class="pdot say">…</i>' : '') + '<span>' + (m ? esc(nameOf(id)) + ' <em>' + b + '/' + bondCap(b) + '</em><i class="pbar"><u style="width:' + bondPct(b) + '%"></u></i>' : '???') + '</span></button>';
    }).join('') + '</div>');
    el.querySelectorAll('.person').forEach(function (b) { b.onclick = function () { if (b.classList.contains('lock')) { toast('아직 만나지 않았다'); return; } profile(b.dataset.id); }; });
  }
  function stepCell(id, i) {
    if (!stepHas(id, i)) return '';
    var st = BSTEPS[i], s = stepState(id, i), keep = st.k === 'keep', it = keep ? KEEPS[id][st.i] : BSC[id][st.i], pic, lab, cls = s === 3 ? 'got' : s === 2 ? 'open' : s === 1 ? 'lock near' : 'lock';
    if (s === 3) { pic = keep ? keepArt(id, st.i, 'kart sm').a : face(id, 's'); lab = esc(it.n); }
    else if (s === 2) { pic = '<b>!</b>'; lab = keep ? '건네줄 것이 있다' : '할 말이 있다'; }
    else if (s === 1) { pic = '<b>…</b>'; lab = stepNeedsEnd(id, i) && !cleared(id) ? '이야기를 마친 뒤' : '앞 칸부터'; }
    else { pic = '<b>?</b>'; lab = stepKind(id, i).replace(' · ', '<br>'); }
    return '<button data-st="' + i + '" class="' + cls + '"><u>' + st.at + '</u>' + pic + '<span>' + lab + '</span></button>';
  }
  function profile(id) {
    var c = charById(id), cm = CH[id] || {}, isR = id === rival(), r = isR ? rivalDef() : null, b = bond(id), cards = S.cards[id] || [false, false];
    var steps = isR ? r.steps : c.steps, nx = stepNext(id), tot = 0; BSTEPS.forEach(function (st, i) { if (stepHas(id, i)) tot++; });
    var body = '<div class="prof"><img src="' + stand(id) + '" alt=""><div class="tx"><h2 style="color:' + colorOf(id) + '">' + esc(c.name) + '</h2><div class="club">' + esc(isR ? '2학년 3반' : c.club) + '</div>' +
      '<div class="bnum"><span>인연</span><b>' + b + '</b><em>/' + bondCap(b) + '</em></div><div class="bondbar"><i style="width:' + bondPct(b) + '%"></i></div>' +
      '<div class="bnext">' + esc(nx || '인연을 끝까지 쌓았다') + '</div>' + (bondKept(id) && !bondOpen(id) ? '<div class="bkept">모아 둔 인연 +' + bondKept(id) + '</div>' : '') + '</div></div>' +
      '<div class="row prow" style="padding:12px 14px 4px"><button class="btn" id="pcl">옷장</button><button class="btn" id="ptalk">말 걸기' + (tkNew(id) ? '<i class="tdot"></i>' : '') + '</button><button class="btn y" id="pgift">매점 간식</button></div>' +
      '<div class="row prow" style="padding:4px 14px 4px"><button class="btn" id="pex">예제 풀이</button>' + (isR ? '<button class="btn" id="pduel">라이벌 승부</button>' : '<button class="btn" id="pkice">수능 기출</button>') + (freeIds().indexOf(id) >= 0 ? '<button class="btn" id="pfree">자유 전투</button>' : '') + '</div>' +
      '<div class="subh">인연 단계 <span class="small">' + stepHave(id) + ' / ' + tot + ' · 받은 물건 ' + keepHave(id) + ' / 5</span></div><div class="keeps steps">' + BSTEPS.map(function (st, i) { return stepCell(id, i); }).join('') + '</div>' +
      '<div class="subh">기억 카드</div><div class="mem">' + steps.map(function (s, i) { return '<button data-c="' + i + '" class="' + (cards[i] ? '' : 'lock') + '">' + (cards[i] ? '「' + esc(s.title) + '」<br><span class="small">다시 보기</span>' : '잠김') + '</button>'; }).join('') + '</div>';
    /* 지나온 활동은 다시 해 볼 수 있다(보상 없음) */
    if (!isR && c.act && c.ch && (c.ch < S.ch || (c.ch === S.ch && S.node > 5) || S.cleared)) body += '<div class="subh">활동</div><div class="mem"><button class="wide" id="pact">「' + esc(c.act.title) + '」<br><span class="small">다시 하기</span></button></div>';
    var lks = lkList(id);
    if (lks.length) body += '<div class="subh">이어진 이야기</div><div class="mem">' + lks.map(function (x, i) { var sn = lkSeen(x.bit); return '<button data-l="' + i + '" class="' + (x.open ? '' : 'lock') + (lks.length === 1 ? ' wide' : '') + '">' + (x.open ? '「' + esc(x.title) + '」' + (sn ? '' : '<i class="tdot"></i>') + '<br><span class="small">' + (sn ? '다시 보기' : '아직 안 본 이야기') + '</span>' : '잠김') + '</button>'; }).join('') + '</div>';
    var el = page(c.name, body, peoplePage);
    el.querySelectorAll('[data-l]').forEach(function (x) { x.onclick = function () { var k = lks[+x.dataset.l]; SND.sfx('tap'); story([{ w: 'nar', t: '이어진 이야기 · 「' + k.title + '」' }].concat(k.lines()), function () { if (!lkSeen(k.bit)) { lkSet(k.bit); save(); } profile(id); }, { who: id, replay: true, seen: lkSeen(k.bit), bg: k.bg, chip: '다시 보기', music: k.music, at: k.at }); }; });
    el.querySelectorAll('[data-c]').forEach(function (x) { x.onclick = function () { var ci = +x.dataset.c, st = steps[ci], cc = charById(id); story([{ w: 'nar', t: '기억 카드 · 「' + st.title + '」' }].concat(st.lines), function () { profile(id); }, { who: id, replay: true, bg: LOC[id] || 'class', chip: '다시 보기', at: id === rival() ? [15, ci ? 4 : 2] : (cc && cc.ch ? [cc.ch, ci ? 10 : 3] : null) }); }; });
    var sp = isR ? 'rv' : id, hiList = cm.hi || c.hi || [], tier = bondTier(id);
    el.querySelectorAll('[data-st]').forEach(function (x) { x.onclick = function () { stepTap(id, +x.dataset.st); }; });
    $('#pcl').onclick = function () { closet(id); };
    if ($('#pact')) $('#pact').onclick = function () { SND.sfx('tap'); activity(c, function () { tune('hub'); profile(id); }, true); };
    $('#ptalk').onclick = function () {
      if (TK[id]) { SND.sfx('tap'); talk(id); return; }
      var idle = (r || c).idle || []; story([{ w: sp, t: hiList[Math.min(tier, hiList.length - 1)] || '…', e: tier === 2 ? 's' : '' }, { w: sp, t: idle[Math.floor(Math.random() * idle.length)] || '…' }], function () { profile(id); }, { who: id, bg: LOC[id] || 'class', chip: '쉬는 시간', keep: false });
    };
    $('#pgift').onclick = function () { SND.sfx('tap'); snackMenu(id, sp); };
    $('#pex').onclick = function () { SND.sfx('tap'); exUnit(homeUnit(id)); };
    if ($('#pkice')) $('#pkice').onclick = function () { SND.sfx('tap'); KSEL.who = id; kicePage(); };
    if ($('#pduel')) $('#pduel').onclick = function () { SND.sfx('tap'); rivalPage(); };
    if ($('#pfree')) $('#pfree').onclick = function () { SND.sfx('tap'); freeGo(id); };
  }
  /* ════════ 말 걸기 ════════
     한 번 말을 걸면 세 마디가 이어진다.
     ① 인사: 인연 단계, 오늘 몇 번째인지, 며칠 만인지, 지금 시각에 따라 달라진다.
     ② 상황 반응: 새로 받은 물건, 바뀐 옷, 승부 결과, 이야기 진행, 예전에 내가 한 대답 → 없으면 공부 상태·다른 사람 얘기·풀이 요령을 돌아가며.
     ③ 되묻기: 하루에 한 번, 인연 단계에 맞는 질문을 하고 대답을 기억한다. 다른 날에 그 대답을 다시 꺼낸다.
     얽힌 얘기(rel): 인물 사이의 지난 일. 한 사람 말만 들어서는 모르고 두 사람 말을 다 들어야 맞춰진다.
       조건(need: 이야기를 마친 사람들 · ch: 이 장부터 · after: [사람, 번호] 그 얘기를 먼저 들었을 때)이 맞으면 ②의 자리에서 한 번씩 먼저 꺼낸다.
       하루 세 번을 넘겨도 꺼낸다(한쪽 말을 듣고 곧바로 다른 쪽을 찾아가도 들을 수 있게). 그때는 되묻기를 붙이지 않는다. 관계를 모아 보여 주는 화면은 두지 않는다.
     대사는 js/talk.js, 기록은 S.tk[인물]. */
  var TK = window.TALK || {};
  var TKS = { pre: 1, mid: 2, done: 4, end: 8 };
  function tkOf(id) { S.tk = S.tk || {}; if (!S.tk[id]) S.tk[id] = { n: 0, d: '', c: 0, w: -1, y: -1, dw: -1, dl: -1, st: 0, kp: 0, a: [0, 0, 0], cb: 0, sn: 0, r: [], qd: '', g: -1, rl: 0 }; return S.tk[id]; }
  function tkLines(s, sp) {
    return String(s || '…').split(' // ').map(function (p) {
      var w = sp, e = '', m = p.match(/\s#([nafsdtx])$/);
      if (m) { e = m[1]; p = p.slice(0, m.index); }
      if (p.indexOf('me:') === 0) { w = 'me'; p = p.slice(3); } else if (p.indexOf('nar:') === 0) { w = 'nar'; p = p.slice(4); }
      var l = { w: w, t: p.replace(/\{n\}/g, S.streak.n) }; if (e && e !== 'n') l.e = e; return l;
    });
  }
  function tkStage(id) { var c = S.cards[id] || []; if (S.cleared) return 'end'; if (id === rival()) return (c[1] || S.ch > 15) ? 'done' : c[0] ? 'mid' : 'pre'; return cleared(id) ? 'done' : c[0] ? 'mid' : 'pre'; }
  function tkDays(a, b) { var x = Date.parse(a + 'T00:00:00'), y = Date.parse(b + 'T00:00:00'); return isFinite(x) && isFinite(y) ? Math.round((y - x) / 864e5) : 0; }
  /* 먼저 꺼낼 일: 처음 한 번만 말한다. 없으면 null. */
  function relSeen(id, i) { var t = S.tk && S.tk[id]; return !!(t && (t.rl >> i & 1)); }
  function tkRel(id) {
    var a = (TK[id] || {}).rel || [], i, e;
    for (i = 0; i < a.length; i++) {
      e = a[i];
      if (relSeen(id, i) || (e.ch && S.ch < e.ch)) continue;
      if ((e.need || []).some(function (x) { return !cleared(x); }) || (e.after || []).some(function (p) { return !relSeen(p[0], p[1]); })) continue;
      return { s: e.t, hold: 1, rel: 1, mark: (function (j) { return function () { var t = tkOf(id); t.rl = (t.rl || 0) | 1 << j; }; })(i) };
    }
    return null;
  }
  function tkEvent(id) {
    var T = TK[id], t = tkOf(id), td = today(), k, i;
    /* 얽힌 얘기가 기다리고 있으면 다른 반응보다 먼저 꺼낸다. 장을 막 마친 뒤의 한마디만은 그보다 앞에 둔다(차례가 맞게).
       이때는 옷·승부 기준을 그대로 둔다(hold): 그 반응들은 다음에 말을 걸 때 나온다. */
    var rel = tkRel(id), st0 = tkStage(id);
    if (rel) return (t.st & TKS[st0]) ? rel : { s: T.story[st0], hold: 1, mark: function () { t.st |= TKS[st0]; } };
    for (k = 4; k >= 0; k--) if (keepGot(id, k) && !(t.kp >> k & 1)) return { s: T.keep[k], mark: (function (j) { return function () { t.kp |= 31 >> (4 - j); }; })(k) };
    if (t.w >= 0 && (S.wear[S.av] || 0) !== t.w) return { s: T.wearMe, mark: function () { } };
    if (t.y >= 0 && (S.wear[id] || 0) !== t.y && (S.wear[id] || 0) > 0) return { s: T.wearYou, mark: function () { } };
    if (t.dw >= 0 && S.duel.W > t.dw) return { s: T.duelW, mark: function () { } };
    if (t.dl >= 0 && S.duel.L > t.dl) return { s: T.duelL, mark: function () { } };
    var st = tkStage(id); if (!(t.st & TKS[st])) return { s: T.story[st], mark: function () { t.st |= TKS[st]; } };
    for (i = 0; i < 3; i++) if (t.a[i] && !(t.cb >> i & 1) && t.qd !== td) return { s: T.ask[i].o[t.a[i] - 1][3], mark: (function (j) { return function () { t.cb |= 1 << j; }; })(i) };
    var fav = (STALK[id] || {}).fav; if (!t.sn && fav && S.snk[id] && S.snk[id][fav] === 2) return { s: T.snack, mark: function () { t.sn = 1; } };
    return null;
  }
  /* 오늘 물어볼 질문 번호(없으면 -1): 인연 단계까지의 질문 중 아직 안 물은 것, 하루에 하나. */
  function tkAsk(id) { var t = tkOf(id), tier = bondTier(id); if (t.qd === today()) return -1; for (var i = 0; i <= tier; i++) if (!t.a[i]) return i; return -1; }
  function tkNew(id) { if (!TK[id] || !S) return false; var t = tkOf(id); if (tkRel(id) || tkAsk(id) >= 0) return true; if (t.d === today() && t.c >= 3) return false; return !!tkEvent(id); }
  /* 돌아가며 하는 말: 공부 상태, 다른 사람 얘기, 풀이 요령. 최근에 한 말은 피한다. */
  function tkRotate(id, tipOnly) {
    var T = TK[id], t = tkOf(id), isR = id === rival(), src = isR ? rivalDef() : charById(id), idle = src.idle || [], pool = [], tips = [];
    var m = S.mastery[REC[isR ? 'rival' : id]], kc = kcount(id);
    if (!tipOnly) {
      if (S.streak.n >= 3) pool.push(['streak', T.streak]);
      if (S.wrong.filter(function (w) { return !w.fixed; }).length >= 3) pool.push(['wrongs', T.wrongs]);
      if (S.stat.maxCombo >= 8 || (m && m.tot >= 6 && m.ok / m.tot >= .8)) pool.push(['sharp', T.sharp]);
      if ((S.tower['전체'] || 0) >= 10) pool.push(['tower', T.tower]);
      if (isR ? S.rvl >= 5 : kc[0] + kc[1] >= 1) pool.push(['kice', T.kice]);
      T.other.forEach(function (o, i) { if (met(o.id)) pool.push(['other' + i, o.t]); });
      T.keep.forEach(function (x, k) { if (keepGot(id, k)) pool.push(['keep' + k, x]); });
    }
    idle.forEach(function (x, i) { tips.push(['tip' + i, x]); });
    /* 다른 과목의 풀이 요령(talk.js 의 tips: A 대수 · P 확률과 통계). idle 은 미적분Ⅰ이다. 셋을 한 주머니에 넣는다. */
    ['A', 'P'].forEach(function (sb) { ((T.tips || {})[sb] || []).forEach(function (x, i) { tips.push(['tip' + sb + i, x]); }); });
    /* 새 말이 다 떨어져도 바로 앞에 한 말만은 피한다 */
    var fresh1 = function (a) { var f = a.filter(function (x) { return t.r.indexOf(x[0]) < 0; }); if (f.length) return f; var last = t.r[t.r.length - 1]; f = a.filter(function (x) { return x[0] !== last; }); return f.length ? f : a; };
    var from = pool.filter(function (x) { return t.r.indexOf(x[0]) < 0; });
    var pick = (from.length && (Math.random() < .65 || !tips.length)) ? from : tips.length ? tipPick(tips, t, isR ? 'rival' : id, isR ? 15 : src.ch) : fresh1(pool);
    if (!pick.length) return { key: '', s: '…' };
    var x = pick[Math.floor(Math.random() * pick.length)]; return { key: x[0], s: x[1] };
  }
  /* 풀이 요령 고르기(미적분Ⅰ · 대수 · 확률과 통계가 섞여 있다): 요즘 들은 요령 4줄은 빼고, 바로 앞에 들은 요령과 다른 과목부터 고른다.
     그 인물의 장을 하는 동안에는 그 장 단원의 줄(tipA0 · tipP0)이 먼저 나온다. */
  function tipSub(k) { return /^tip[AP]/.test(k) ? k.charAt(3) : 'C'; }
  function tipPick(tips, t, who, ch) {
    var seen = t.r.filter(function (k) { return /^tip/.test(k); }), last = seen[seen.length - 1] || '', recent = seen.slice(-4);
    var rec = REC[who] || '', recKey = /^[AP]/.test(rec) ? 'tip' + rec.charAt(0) + '0' : '', a;
    if (recKey && S.ch === ch && t.r.indexOf(recKey) < 0) { a = tips.filter(function (x) { return x[0] === recKey; }); if (a.length) return a; }
    var fresh = tips.filter(function (x) { return recent.indexOf(x[0]) < 0; });
    if (!fresh.length) fresh = tips.filter(function (x) { return x[0] !== last; });
    if (!fresh.length) fresh = tips;
    a = last ? fresh.filter(function (x) { return tipSub(x[0]) !== tipSub(last); }) : [];
    return a.length ? a : fresh;
  }
  function talk(id) {
    var T = TK[id], isR = id === rival(), sp = isR ? 'rv' : id, t = tkOf(id), td = today(), tier = bondTier(id);
    var first = t.d !== td, cnt = first ? 1 : t.c + 1, now = new Date(), h = now.getHours(), wd = now.getDay(), night = h >= 23 || h < 5, chip = night ? '늦은 밤' : '쉬는 시간', g, marks = [], lines;
    if (cnt === 2) g = T.again[tier === 2 ? 1 : 0];
    else if (cnt >= 3) g = T.many;
    else if (t.n > 0 && tkDays(t.d, td) >= 3) g = T.long;
    else if (night) g = T.late;
    else if (h < 9 && Math.random() < .6) { g = T.morning; chip = '아침'; }
    else if ((wd === 0 || wd === 6) && Math.random() < .5) { g = T.weekend; chip = '쉬는 날'; }
    else { var hi = T.hi[tier], gi = t.g === 0 ? 1 : t.g === 1 ? 0 : Math.floor(Math.random() * hi.length); if (gi >= hi.length) gi = 0; g = hi[gi]; marks.push(function () { t.g = gi; }); }
    lines = tkLines(g, sp);
    var ev = (cnt >= 3 && !tkRel(id)) ? null : tkEvent(id), rot = ev ? null : tkRotate(id, cnt >= 3);
    if (ev) { lines = lines.concat(tkLines(ev.s, sp)); marks.push(ev.mark); }
    else { lines = lines.concat(tkLines(rot.s, sp)); marks.push(function () { if (rot.key) { t.r.push(rot.key); if (t.r.length > 6) t.r.shift(); } }); }
    var qi = (ev && ev.rel) ? -1 : tkAsk(id);   // 얽힌 얘기를 꺼낸 날에는 그 얘기로 끝낸다. 되묻기는 그날 다음에 말을 걸 때 한다(하루 한 번인 것은 tkAsk 가 지킨다)
    if (qi >= 0) {
      var q = T.ask[qi], ql = tkLines(q.q, sp), last = ql[ql.length - 1];
      last.opts = q.o.map(function (o, j) { return { t: o[0], a: o[1], r: tkLines(o[2], sp), on: function () { t.a[qi] = j + 1; t.qd = td; save(); } }; });
      lines = lines.concat(ql);
    }
    story(lines, function () {
      marks.forEach(function (f) { f(); });
      t.n++; t.d = td; t.c = cnt; if (!(ev && ev.hold) || t.w < 0) { t.w = S.wear[S.av] || 0; t.y = S.wear[id] || 0; t.dw = S.duel.W; t.dl = S.duel.L; }
      save(); profile(id); if (first) { addBond(id, 1); save(); }
    }, { who: id, bg: LOC[id] || 'class', chip: chip, keep: false, side: true });
  }
  /* ════════ 매점 · 받은 물건 ════════
     간식은 여덟 가지. 인물마다 유난히 반기는 것(인연 두 배)과 곤란해하는 것(+1)이 하나씩 있고, 건네 보기 전에는 알 수 없다.
     물건은 인연 20·60·100·140·200 에서 하나씩. c 표시가 있는 것은 그 인물의 이야기를 마친 뒤에만 받는다. 받는 차례와 장면은 위의 「인연」 참고. */
  var KEEPS = window.KEEPS || {}, SNACKS = window.SNACKS || [], STALK = window.SNACK_TALK || {}, KAT = window.KEEP_AT || [20, 60, 100, 140, 200], lastSay = {};
  function gwa(w) { w = String(w); var ch = w.charCodeAt(w.length - 1); return w + (ch >= 0xAC00 && ch <= 0xD7A3 && (ch - 0xAC00) % 28 ? '과' : '와'); }
  function eul(w) { w = String(w); var ch = w.charCodeAt(w.length - 1); return ch >= 0xAC00 && ch <= 0xD7A3 && (ch - 0xAC00) % 28 ? '을' : '를'; }
  function keepGot(id, k) { return !!(S.keeps[id] && S.keeps[id][k]); }
  function keepOpen(id, k) { var it = (KEEPS[id] || [])[k]; return !!it && Math.floor(bond(id)) >= KAT[k] && (!it.c || cleared(id)); }
  function keepHave(id) { var n = 0; (KEEPS[id] || []).forEach(function (it, k) { if (keepGot(id, k)) n++; }); return n; }
  function keepWait(id) { var n = 0; (KEEPS[id] || []).forEach(function (it, k) { if (!keepGot(id, k) && keepOpen(id, k)) n++; }); return n; }
  function keepIds() { return D.chars.map(function (c) { return c.id; }).concat([rival()]); }
  function keepWaitAll() { var n = 0; keepIds().forEach(function (id) { if (met(id)) n += keepWait(id); }); return n; }
  function keepCount() { var n = 0; keepIds().forEach(function (id) { n += keepHave(id); }); return n; }
  /* 받은 날의 옷. 물건을 받는 순간 주인공과 준 사람이 입고 있던 옷을 함께 적어 둔다. 옷을 나중에 갈아입어도 사진과 "그날 다시 보기"는 그날 그대로다.
     이 기록이 생기기 전에 받은 물건(값 1)은 교복으로 본다. */
  function keepWearNow(who) { var w = (S.wear && S.wear[who]) || 0; return w >= 0 && w <= 6 && w === Math.floor(w) ? w : 0; }
  function keepWear(id, k) { var n = (S.keeps[id] && S.keeps[id][k]) || 0; if (!n) return { me: keepWearNow(S.av), who: keepWearNow(id) }; return { me: (n - 1) % 8, who: Math.floor((n - 1) / 8) }; }
  /* 옷 기록이 생기기 전에 받아 둔 물건은 받은 날의 옷을 알 수 없다. 처음 한 번, 그때 입고 있는 옷으로 굳힌다. */
  function keepFreeze() {
    if (!S || S.kw) return;
    if (S.av) Object.keys(S.keeps).forEach(function (id) { S.keeps[id] = S.keeps[id].map(function (v) { return v > 1 ? v : v ? 1 + keepWearNow(S.av) + 8 * keepWearNow(id) : 0; }); });
    S.kw = 1; save();
  }
  function keepWov(id, k) { var w = keepWear(id, k), o = {}; o[id] = w.who; o[S.av] = w.me; return o; }
  function keepAt(id, k) { var v = S.kd && S.kd[id] && S.kd[id][k]; if (!v) return null; v -= 1; return [Math.floor(v / 11) + 1, v % 11]; }   // 받은 때의 [장, 단계]. 모르면 null(지금 크기로 보여 준다)
  /* 물건 그림 (설명에 적힌 모습대로 그린 것). 주인공이 나오는 물건에는 주인공의 이름과, 그 물건을 받은 날의 옷차림이 들어간다 */
  function keepArt(id, k, cls) {
    var hw = keepWear(id, k).me, z = (window.BS || {})[S.av + '_' + hw] || [344, 500];
    var r = window.KART && KART.draw(id, k, { me: nameOf(S.av), me1: given(S.av), who: nameOf(id), who1: given(id), bust: { src: 'img/bs/' + S.av + '_' + hw + '.webp', w: z[0], h: z[1] }, stand: stand(S.av, hw) }, cls);
    return r || { a: '<b class="ki">' + KEEPS[id][k].i + '</b>', b: null };
  }
  function keepCard(id, k) {
    var it = KEEPS[id][k], art = keepArt(id, k, 'kart');
    var m = modal('<div class="kcard"><div class="kpic' + (art.b ? ' flip' : '') + '" id="kpic">' + art.a + '</div>' + (art.b ? '<div class="kturn" id="kturn">그림을 누르면 뒤집힌다</div>' : '') + '<h3>' + esc(it.n) + '</h3><div class="kf">' + esc(nameOf(id)) + ' · ' + (k + 1) + ' / 5</div><p>' + esc(fill(it.m)) + '</p></div><div class="row"><button class="btn" id="kre">다시 보기</button><button class="btn y" id="kok">닫기</button></div>', function (m) {
      m.querySelector('#kok').onclick = function () { m.remove(); };
      m.querySelector('#kre').onclick = function () { m.remove(); story(it.s, function () { profile(id); }, { who: id, bg: LOC[id] || 'class', chip: '다시 보기', replay: true, wov: keepWov(id, k), at: keepAt(id, k) }); };
      if (art.b) { var side = 0, pic = m.querySelector('#kpic'); pic.onclick = function () { side = 1 - side; SND.sfx('tap'); pic.classList.add('turn'); setTimeout(function () { pic.innerHTML = side ? art.b : art.a; pic.classList.remove('turn'); }, 140); }; }
    });
    return m;
  }
  /* 매점: 분필 10 에 인연 1(값 10 · 20 · 30 → 1 · 2 · 3). 어느 간식이나 값과 점수의 비율이 같아서, 무엇이 이득인지는 그 사람의 취향과 요새 무엇을 건넸는지로 갈린다.
     좋아하는 것 +1 · 곤란한 것 −1 · 그 사람에게 처음 건네는 것 +1 · 요 두 번 사이에 건넨 것을 또 건네면 −1(0 아래로는 안 내려간다). 하루 제한은 없다.
     그 사람의 장을 마치기 전에는 60점에서 멈추므로, 다 찼으면 분필을 받지 않고 돌려보낸다.
     장면: 매점에서 고른다 → 찾아가 건넨다 → 반응 → 먹는 모습 → 먹으면서 하는 말(아직 건넨 적 없는 간식의 취향을 흘리기도 한다). 곤란한 간식은 돌려받고 짧게 끝난다.
     이 규칙을 화면에 풀어 쓰지 않는다("일일이 다 설명해주는 건 재미없어"). 차림표에는 이름과 값만 있고, 건네 보고 알게 된 취향만 ♥ · 곤란 으로 남는다. 얼마가 왜 올랐는지도 적지 않는다. */
  var SNAR = window.SNACK_NAR || { buy: {}, hand: [], back: [] };
  function eun(w) { w = String(w); var ch = w.charCodeAt(w.length - 1); return ch >= 0xAC00 && ch <= 0xD7A3 && (ch - 0xAC00) % 28 ? '은' : '는'; }
  function snKind(id, x) { var T = STALK[id] || {}; return T.like && x in T.like ? 2 : T.hate && x in T.hate ? 0 : 1; }
  function snTried(id, x) { var k = S.snk[id]; return !!k && x in k && k[x] === snKind(id, x); }   // 취향 표가 바뀌기 전에 건넨 기록은 '아직 모름'으로 본다
  function snackPlan(id, x) {
    var kind = snKind(id, x.id), first = !snTried(id, x.id), recent = !first && (S.sl[id] || []).indexOf(x.id) >= 0, base = Math.round(x.p / 10);
    return { kind: kind, first: first, recent: recent, base: base, gain: Math.max(0, base + (kind === 2 ? 1 : kind === 0 ? -1 : 0) + (first ? 1 : 0) - (recent ? 1 : 0)) };
  }
  function snFill(t, x, id) {
    var g = given(id), fn = nameOf(id); if (/^[가-힣]{2}$/.test(fn)) g = fn.slice(1);   // 해설은 본편처럼 이름만 부른다(유건 → 건)
    return String(t).replace(/\{sn(을|은)?\}/g, function (m, j) { return x.n + (j === '을' ? eul(x.n) : j === '은' ? eun(x.n) : ''); }).replace(/\{who(을|은|이)?\}/g, function (m, j) { return g + (j === '을' ? eul(g) : j === '은' ? eun(g) : j === '이' ? iga(g) : ''); });
  }
  function snLine(t, e) { var m = / #([nafstxd])$/.exec(t || ''); return m ? { t: t.slice(0, -3), e: m[1] } : { t: t || '', e: e || '' }; }
  function snPick(key, arr) { var c = arr.filter(function (t) { return t !== lastSay[key]; }); if (!c.length) c = arr; var t = c[Math.floor(Math.random() * c.length)]; lastSay[key] = t; return t; }
  function bondLine(id, b) { return '<div class="bnum"><span>인연</span><b>' + b + '</b><em>/' + bondCap(b) + '</em></div><div class="bondbar"><i style="width:' + bondPct(b) + '%"></i></div>'; }
  function snackMenu(id, sp) {
    var g = given(id);
    if (bond(id) >= bondLim(id)) { toast('인연이 가득 찼다'); return; }
    modal('<div class="snhead"><h3>매점</h3><p>' + esc(g) + '에게 줄 간식</p><em>분필 ' + S.chalk + '</em></div><div class="sbond">' + face(id, 'n') + '<div>' + bondLine(id, bond(id)) + '</div></div><div class="snacks">' + SNACKS.map(function (x) {
      var p = snackPlan(id, x), mark = p.first ? '' : p.kind === 2 ? '<i class="tg fav">♥</i>' : p.kind === 0 ? '<i class="tg dis">곤란</i>' : '';      // 건네 보고 알게 된 것만 남긴다
      return '<button data-s="' + x.id + '" class="' + (S.chalk < x.p ? 'poor' : '') + '"><span><b>' + esc(x.n) + '</b>' + mark + '</span><em>분필 ' + x.p + '</em></button>';
    }).join('') + '</div><div class="row"><button class="btn" id="snx" data-esc="1">그만두기</button></div>', function (m) {
      m.classList.add('snm');
      m.querySelector('#snx').onclick = function () { m.remove(); };
      m.querySelectorAll('[data-s]').forEach(function (bt) { bt.onclick = function () {
        var x = SNACKS.filter(function (y) { return y.id === bt.dataset.s; })[0];
        if (S.chalk < x.p) { toast('분필이 모자라다. 문제를 풀어 모으자'); return; }
        var p = snackPlan(id, x), b0 = bond(id), tier = bondTier(id);
        S.chalk -= x.p; var d = addBond(id, p.gain, true), kp = BKEPT;
        S.snk[id] = S.snk[id] || {}; S.snk[id][x.id] = p.kind;
        S.sl[id] = [x.id].concat((S.sl[id] || []).filter(function (y) { return y !== x.id; })).slice(0, 2);
        save(); m.remove();
        snackScene(id, sp, x, p, tier, function () { snackResult(id, sp, x, p, d, b0, kp); });
      }; });
    });
  }
  /* 흘릴 취향: 아직 건넨 적 없는 간식 가운데 아직 말한 적 없는 것부터. 다 말했으면 가끔 한 번 더 말한다. likeOnly: 좋아하는 것만(곤란한 간식을 돌려준 뒤에 하는 말). */
  function snHintPick(id, likeOnly) {
    var H = (STALK[id] || {}).hint || {}, heard = S.snh[id] || {};
    var c = Object.keys(H).filter(function (k) { return !snTried(id, k) && (!likeOnly || snKind(id, k) === 2); }), nw = c.filter(function (k) { return !heard[k]; });
    if (nw.length) return likeOnly || Math.random() < .6 ? nw[Math.floor(Math.random() * nw.length)] : null;
    return c.length && Math.random() < .25 ? c[Math.floor(Math.random() * c.length)] : null;
  }
  function snackScene(id, sp, x, p, tier, done) {
    var T = STALK[id] || {}, L = [], pool = T['t' + tier] || [], r, hk = null;
    L.push({ w: 'nar', t: snPick('buy:' + x.id, (SNAR.buy || {})[x.id] || ['매점에서 ' + x.n + eul(x.n) + ' 산다.']), bg: 'yard' });
    L.push({ w: 'nar', t: snFill(snPick('hand', SNAR.hand && SNAR.hand.length ? SNAR.hand : ['{sn을} 들고 {who을} 찾아간다.']), x, id), bg: LOC[id] || 'class', pw: sp, pe: 'n' });
    if (p.kind === 0) r = snLine((T.hate || {})[x.id] || '…미안. 이건 못 받겠어.', 'f');
    else if (p.recent && T.again && T.again.length) r = snLine(snPick(id + ':ag', T.again), 'n');
    else if (p.kind === 2 && (p.first || !pool.length || Math.random() < .34)) r = snLine((T.like || {})[x.id] || '…고마워.', 's');
    else r = snLine(snPick(id + ':t', pool.length ? pool : ['…고마워.']), tier === 0 ? 'f' : tier === 2 ? 's' : '');
    L.push({ w: sp, t: r.t, e: r.e });
    if (p.kind === 0) {
      L.push({ w: 'nar', t: snFill(snPick('back', SNAR.back && SNAR.back.length ? SNAR.back : ['{sn은} 결국 내 손으로 돌아온다.']), x, id) });
      hk = snHintPick(id, true);
      if (hk) { r = snLine(T.hint[hk], 'n'); L.push({ w: sp, t: r.t, e: r.e }); }
    } else {
      if (T.eat && T.eat.length) L.push({ w: 'nar', t: snPick(id + ':eat', T.eat) });
      hk = snHintPick(id, false);
      var cp = (T.chat || [])[tier] || [];
      if (hk) r = snLine(T.hint[hk], 'n'); else r = cp.length ? snLine(snPick(id + ':c', cp), tier === 2 ? 's' : 'n') : null;
      if (r) L.push({ w: sp, t: r.t, e: r.e });
    }
    if (hk) { S.snh[id] = S.snh[id] || {}; S.snh[id][hk] = 1; save(); }
    story(L, done, { who: id, bg: 'yard', chip: '매점', keep: false });
  }
  /* 건넨 뒤: 인연이 얼마나 올랐는지, 다음에 무엇이 열리는지. 왜 그만큼인지는 적지 않는다. 새로 열린 것이 있으면 그 자리에서 받는다. */
  function snackResult(id, sp, x, p, d, b0, kp) {   // kp: 모아 둔 양(그 사람의 이야기를 마치기 전)
    var b = bond(id), g = given(id), wait = stepWait(id), f = stepFirst(id), crossed = [];
    BNQ = BNQ.filter(function (q) { if (q[0] !== id) return true; crossed.push(q[1]); return false; });
    var found = '';
    var note = wait ? '<p class="bnote on">' + (crossed.length ? '인연 ' + crossed[crossed.length - 1] + ' 달성 · ' : '') + (BSTEPS[f].k === 'keep' ? esc(g) + '에게 받을 물건이 있다' : esc(gwa(g)) + ' 나눌 이야기가 있다') + '</p>' : '<p class="bnote">' + esc(stepNext(id) || '인연을 끝까지 쌓았다') + '</p>';
    var capped = bond(id) >= bondLim(id), more = !capped && S.chalk >= SNACKS.reduce(function (a, y) { return Math.min(a, y.p); }, 999);
    profile(id);
    modal('<div class="bgift">' + face(id, p.kind === 0 ? 'f' : 's') + '<h3>' + esc(g) + ' · 인연 ' + (d ? '+' + d : kp ? '+' + kp : '그대로') + '</h3><div class="kf snparts"><b>' + esc(x.n) + '</b></div></div>' + found +
      '<div class="bmeter"><div class="bnum"><span>인연</span><b>' + b + '</b><em>/' + bondCap(b) + '</em>' + (d ? '<small>' + b0 + ' → ' + b + '</small>' : '') + '</div><div class="bondbar"><i id="sbar" style="width:' + bondPct(b0) + '%"></i></div></div>' + note +
      '<p class="snsum"><span>가진 분필 ' + S.chalk + '</span></p>' +
      (wait ? '<button class="btn y" id="srg" style="width:100%;margin-top:12px">' + (BSTEPS[f].k === 'keep' ? '지금 받기' : '지금 듣기') + '</button>' : '') +
      '<div class="row" style="margin-top:' + (wait ? 8 : 12) + 'px"><button class="btn" id="srx" data-esc="1">닫기</button>' + (more ? '<button class="btn" id="srm">한 번 더</button>' : '') + '</div>', function (m) {
      var bar = m.querySelector('#sbar'); requestAnimationFrame(function () { requestAnimationFrame(function () { if (bar) bar.style.width = bondPct(b) + '%'; }); });
      if (d) { SND.blip(988, .12, 'sine', .05); setTimeout(function () { SND.blip(1319, .24, 'sine', .05); }, 90); }
      m.querySelector('#srx').onclick = function () { m.remove(); };
      if (more) m.querySelector('#srm').onclick = function () { m.remove(); snackMenu(id, sp); };
      if (wait) m.querySelector('#srg').onclick = function () { m.remove(); stepTap(id, f); };
    });
  }
  function fact(k, v, open, why) { return '<div class="fact' + (open ? '' : ' lock') + '"><b>' + k + '</b><span>' + (open ? esc(v || '—') : esc(why || '잠김')) + '</span></div>'; }
  /* ── 설정 줄(소리 · 글 속도 · 화면 꺼짐 방지): 어디서나 여는 빠른 설정과 학교의 설정 화면이 같이 쓴다 ── */
  function optRows() {
    var o = optOf(), wk = WK.state();
    var seg = function (k, items, cur) { return '<div class="seg" data-k="' + k + '">' + items.map(function (it) { return '<button data-v="' + it[0] + '"' + (it[0] === cur ? ' class="on"' : '') + '>' + it[1] + '</button>'; }).join('') + '</div>'; };
    var four = [[0, '끔'], [1, '작게'], [2, '보통'], [3, '크게']], two = [[0, '끔'], [1, '켬']];
    return '<div class="optg">' +
      '<div class="optr"><span>배경 음악</span>' + seg('bgm', four, o.bgm ? lvOf(o.bl) : 0) + '</div>' +
      '<div class="optr"><span>효과음</span>' + seg('sfx', four, o.sfx ? lvOf(o.sl) : 0) + '</div>' +
      '<div class="optr' + (o.sfx ? '' : ' off') + '"><span>글자 소리</span>' + seg('tick', two, o.sfx && o.tick !== false ? 1 : 0) + '</div>' +
      '<div class="optr"><span>글 속도</span>' + seg('speed', [[0, '느리게'], [1, '보통'], [2, '빠르게']], o.speed === 0 || o.speed === 2 ? o.speed : 1) + '</div>' +
      '<div class="optr"><span>이야기 글자 크기</span>' + seg('fs', [[0, '보통'], [1, '크게'], [2, '더 크게']], o.fs === 1 || o.fs === 2 ? o.fs : 0) + '</div>' +
      '<div class="optr' + (wk === 'no' ? ' off' : '') + '"><span>화면 꺼짐 방지</span>' + (wk === 'no' ? '<em>이 브라우저는 안 됨</em>' : seg('wake', two, o.wake === false ? 0 : 1)) + '</div>' +
      '<p class="small" id="wkn" style="margin:0;display:' + (o.wake !== false && wk === 'deny' ? 'block' : 'none') + '">지금은 기기나 브라우저가 화면 켜 두기를 막고 있습니다. 절전 모드를 끄면 될 수 있습니다.</p></div>';
  }
  function optWire(root, redraw) {
    root.querySelectorAll('.seg button').forEach(function (b) { b.onclick = function (e) {
      e.stopPropagation(); var k = b.parentNode.dataset.k, v = +b.dataset.v, o = optOf();
      if (k === 'tick' && !o.sfx) { toast('효과음을 먼저 켜 주세요'); return; }
      if (k === 'bgm') { o.bgm = v > 0; if (v) o.bl = v; }
      else if (k === 'sfx') { o.sfx = v > 0; if (v) o.sl = v; }
      else if (k === 'tick') o.tick = !!v;
      else if (k === 'speed') o.speed = v;
      else if (k === 'fs') o.fs = v;
      else if (k === 'wake') { o.wake = !!v; if (o.wake) WK.retry(); else WK.sync(); }
      SND.unlock(); sndApply(); if (S) save(); SND.sfx('tap'); redraw();
      if (k === 'tick' && v && S && S.av) tickDemo();
    }; });
    WK.watch(function (v) { var n = $('#wkn'); if (n) n.style.display = optOf().wake !== false && v === 'deny' ? 'block' : 'none'; });
  }
  /* ── 어디서나 여는 설정 ── 화면 오른쪽 위 ⚙ (학교 화면에서는 위 띠의 「⚙ 설정」이 그 자리다).
     하던 것을 그대로 둔 채 그 위에 뜨고, 떠 있는 동안 시간·글·몰려오는 식은 멈춘다(HELP 와 .modal). */
  function optQuick() {
    if (document.querySelector('#stage .modal')) return;
    HELP = true; SND.unlock(); SND.sfx('tap');
    modal('<h2>설정</h2><div id="oqb"></div><button class="btn" id="oqh" style="width:100%;margin-top:14px">게임 설명 · 쓰는 법</button><button class="btn y" id="oqx" data-esc="1" style="width:100%;margin-top:10px">닫기</button>', function (m) {
      m.classList.add('optm'); $('#oqh', m).onclick = function () { m.remove(); helpPage(); };
      var draw = function () { $('#oqb', m).innerHTML = optRows(); optWire(m, draw); };
      draw();
      var shut = function () { if (!m.isConnected) return; m.remove(); HELP = false; };
      $('#oqx', m).onclick = shut;
      m.addEventListener('click', function (e) { if (e.target === m) shut(); });
      /* 다른 길로 창이 사라져도(장면이 통째로 바뀔 때) 멈춘 시간이 그대로 남지 않게 */
      var iv = setInterval(function () { if (m.isConnected) return; clearInterval(iv); if (!document.querySelector('#stage .modal')) HELP = false; }, 500);
    });
  }
  $('#gopt').onclick = function (e) { e.stopPropagation(); optQuick(); };
  function optPage() {
    var el = page('설정', '<div style="padding:14px;display:grid;gap:10px">' + optRows() +
      '<button class="btn" id="ohp" style="margin-top:6px">게임 설명 · 쓰는 법</button><button class="btn" id="o9">과목별 수준 바꾸기</button><p class="small" style="margin:-4px 0 0;text-align:center">' + esc(lvSummary()) + '</p>' +
      '<button class="btn" id="o8">이름 바꾸기 · ' + esc(nameOf(S.av)) + '</button>' +
      (ACCT ? '<p class="small" style="margin-top:8px"><b>' + esc(ACCT) + '</b> 계정으로 로그인 중입니다. 진행은 서버에 자동으로 저장되어, 다른 기기에서도 로그인하면 이어집니다.' + (CS.last ? ' 마지막 서버 저장 ' + Math.max(0, Math.round((Date.now() - CS.last) / 60000)) + '분 전.' : '') + '</p><button class="btn" id="oa1">지금 서버에 저장</button><button class="btn" id="oa2">비밀번호 바꾸기</button><button class="btn" id="oa3">로그아웃</button>' + (CS.teacher ? '<button class="btn g" id="oa4">학생 진행 보기 (교사용)</button>' : '') : (CL ? '<p class="small" style="margin-top:8px">지금은 로그인 없이 하는 중입니다. 처음 화면에서 로그인하거나 계정을 만들면 진행이 서버에 저장됩니다.</p>' : '')) +
      '<p class="small">저장은 이 브라우저에 자동으로 됩니다. 다른 기기로 옮길 때는 아래 저장 코드를 복사해 붙여 넣으세요.</p><button class="btn" id="o4">저장 코드 복사</button><button class="btn" id="o5">저장 코드 붙여 넣기</button><textarea id="code" style="width:100%;height:80px;background:#0f0e26;color:#ddd;border:2px solid #3b3770;border-radius:6px;font-size:16px;display:none"></textarea>' +
      '<button class="btn" id="o7" style="margin-top:20px">게임 나가기</button><button class="btn r" id="o6">처음부터 다시 (저장 지우기)</button></div>');
    optWire(el, optPage);
    $('#o7').onclick = exitAsk; $('#ohp').onclick = helpPage;
    $('#o9').onclick = function () { SND.sfx('tap'); levelForm(function (ok) { if (ok) { toast('수준을 바꿨습니다'); optPage(); } }, 'set'); };
    if ($('#o8')) $('#o8').onclick = function () { nameForm(S.av, nameOf(S.av), function (n) { if (n && n !== defName(S.av)) S.name = n; else delete S.name; save(); toast('이름을 바꿨습니다'); optPage(); }, false); };
    $('#o4').onclick = function () { var t = btoa(unescape(encodeURIComponent(pack(JSON.stringify(S, function (k, v) { return k === 'rs' ? undefined : v; }))))); var ta = $('#code'); ta.style.display = ''; ta.value = t; ta.select(); try { navigator.clipboard.writeText(t).then(function () { toast('복사했다'); }, function () { toast('위 칸의 글을 직접 복사하세요'); }); } catch (e) { toast('위 칸의 글을 직접 복사하세요'); } };
    $('#o5').onclick = function () { var ta = $('#code'); if (ta.style.display === 'none') { ta.style.display = ''; ta.value = ''; ta.placeholder = '저장 코드를 붙여 넣고 다시 누르세요'; return; } try { if (ta.value.length > 400000) throw 0; var o = sane(unpack(decodeURIComponent(escape(atob(ta.value.trim())))), true); if (!o || !o.v || !o.av) throw 0; if (S && S.av) { var u0 = svMake(); if (u0) { SLOT[3] = u0; svStore(); } } S = o; save(); toast('불러왔다'); hub(); } catch (e) { toast('저장 코드가 올바르지 않다'); } };
    $('#o6').onclick = function () { modal('<h2>정말 지울까요?</h2><p style="word-break:keep-all">이야기 진행, 분필, 기록이 모두 사라집니다.' + svLeft() + '</p><div class="row" style="margin-top:12px"><button class="btn" id="nn">취소</button><button class="btn r" id="yy">지우기</button></div>', function (m) { $('#nn', m).onclick = function () { m.remove(); }; $('#yy', m).onclick = function () { m.remove(); svAuto(); S = fresh(); save(); cloudPush(false, true); title(); }; }); };
    if ($('#oa1')) $('#oa1').onclick = function () { save(); if (CS.tm) { clearTimeout(CS.tm); CS.tm = null; } var b = $('#oa1'); b.disabled = true; b.textContent = '저장하는 중…'; cloudPush(false).then(function (ok) { toast(ok ? '서버에 저장했습니다' : '서버에 저장하지 못했습니다'); if ($('#oa1')) optPage(); }); };
    if ($('#oa2')) $('#oa2').onclick = pwForm;
    if ($('#oa3')) $('#oa3').onclick = logoutAsk;
    if ($('#oa4')) $('#oa4').onclick = teacherPage;
  }

  // ════════ 저장 · 불러오기 ════════
  /* 저장 칸 셋에 지금의 진행을 담아 두고 그때로 돌아간다. 덮어쓰기와 불러오기는 한 번 더 묻는다.
     저장은 학교 화면에서만 한다. 처음 화면의 「불러오기」(ld)로 열면 고르기만 하고, 불러오면 곧바로 이어 한다. */
  function svWhere(s) {
    if (s.e || s.c >= 17) return '엔딩 뒤';
    if (s.c === 16) return '최종장';
    if (s.c === 15) return '마지막 챕터 · ' + defName(s.a === 'c01' ? 'c16' : 'c01');
    var c = chapterChar(s.c); return '챕터 ' + s.c + (c ? ' · ' + c.name : '');
  }
  function svWhen(t) { var d = new Date(t), n = new Date(), p = function (x) { return String(x).padStart(2, '0'); }; return (d.getFullYear() !== n.getFullYear() ? d.getFullYear() + '년 ' : '') + (d.getMonth() + 1) + '월 ' + d.getDate() + '일 ' + p(d.getHours()) + ':' + p(d.getMinutes()); }
  function svFace(s) { var id = s.e || s.c >= 16 ? s.a : s.c === 15 ? (s.a === 'c01' ? 'c16' : 'c01') : (chapterChar(s.c) || {}).id; return id && charById(id) ? face(id, 'n') : '<span class="fc"></span>'; }
  function svTitle(s) { return '<b>' + esc(svWhere(s)) + '</b>'; }
  function svBar(s) { var len = s.c <= 14 ? NODE_KINDS.length : s.c === 15 ? RIVAL_KINDS.length : FINAL_KINDS.length; return '<i class="svbar"><u style="width:' + (s.e || s.c >= 17 ? 100 : Math.round(Math.min(1, s.n / len) * 100)) + '%"></u></i>'; }
  function svStat(s, who) { return '<em>Lv.' + s.x + ' · 분필 ' + s.k + (who ? ' · ' + esc(s.m || defName(s.a)) : '') + '</em>'; }
  function savePage(ld) {
    svSync();
    var cur = S && S.av ? svMeta() : null, other = function (s) { return !cur || s.a !== cur.a || s.m !== cur.m; }, u = SLOT[3];
    var card = function (i) {
      var s = SLOT[i];
      if (!s) return '<div class="svc emp"><span class="svn">' + (i + 1) + '</span><div class="svi"><b>비어 있다</b></div>' + (ld ? '' : '<button class="btn y" data-sv="' + i + '">여기에 저장</button>') + '</div>';
      return '<div class="svc"><span class="svn">' + (i + 1) + '</span>' + svFace(s) + '<div class="svi">' + svTitle(s) + svBar(s) + '<span class="svl">' + svStat(s, other(s)) + '<span class="svt">' + svWhen(s.t) + '</span></span></div><div class="svb">' + (ld ? '' : '<button class="btn" data-sv="' + i + '">덮어쓰기</button>') + '<button class="btn y" data-ld="' + i + '">불러오기</button></div></div>';
    };
    /* 자동 저장 기록(새것부터). 저장 단추는 없다: 게임이 스스로 남긴다. */
    var au = [4, 5, 6].filter(function (i) { return SLOT[i]; });
    var acard = function (i) {
      var s = SLOT[i];
      return '<div class="svc auto">' + svFace(s) + '<div class="svi">' + svTitle(s) + svBar(s) + '<span class="svl">' + svStat(s, other(s)) + '<span class="svt">' + svWhen(s.t) + '</span></span></div><button class="btn y" data-ld="' + i + '">불러오기</button></div>';
    };
    var el = page(ld ? '불러오기' : '저장 · 불러오기', '<div class="svp">' + (cur ? '<div class="svnow"><span>지금</span>' + svFace(cur) + '<div class="svi">' + svTitle(cur) + svStat(cur, false) + '</div></div>' : '') + [0, 1, 2].map(card).join('') +
      (u ? '<div class="svc undo">' + svFace(u) + '<div class="svi"><span class="svt">불러오기 전의 기록</span>' + svTitle(u) + '<span class="svt">' + svWhen(u.t) + '</span></div><button class="btn" data-ld="3">되돌리기</button></div>' : '') +
      (au.length ? '<div class="svh">자동 저장</div>' + au.map(acard).join('') : '') + '</div>', ld ? title : null);
    var ask = function (h, p, yes, go) {
      modal('<h2>' + h + '</h2><p style="line-height:1.7;word-break:keep-all">' + p + '</p><div class="row" style="margin-top:12px"><button class="btn" id="nn">취소</button><button class="btn y" id="yy">' + yes + '</button></div>', function (m) { $('#nn', m).onclick = function () { m.remove(); }; $('#yy', m).onclick = function () { m.remove(); go(); }; });
    };
    var what = function (s, auto) { return svWhen(s.t) + (auto ? '에 자동 저장된 「' : '에 저장한 「') + esc(svWhere(s)) + '」 기록'; };
    var put = function (i) { if (svSave(i)) { SND.sfx('ok'); toast((i + 1) + '번 칸에 저장했습니다'); } else { SND.sfx('bad'); toast('저장하지 못했습니다'); } savePage(); };
    el.querySelectorAll('[data-sv]').forEach(function (b) {
      b.onclick = function () {
        svSync(); var i = +b.dataset.sv, s = SLOT[i]; SND.sfx('tap');   // 다른 창에서 그새 이 칸에 저장했으면 빈 칸으로 보였더라도 묻는다
        if (!s) return put(i);
        ask((i + 1) + '번 칸에 덮어쓸까요?', what(s) + '이 지금 진행으로 바뀝니다.', '덮어쓰기', function () { put(i); });
      };
    });
    el.querySelectorAll('[data-ld]').forEach(function (b) {
      b.onclick = function () {
        var i = +b.dataset.ld, s = SLOT[i], auto = i > 3; if (!s) return; SND.sfx('tap');
        ask(i === 3 ? '되돌릴까요?' : auto ? '이 기록을 불러올까요?' : (i + 1) + '번 칸을 불러올까요?', i === 3 ? '불러오기 전의 「' + esc(svWhere(s)) + '」 진행으로 돌아갑니다.' + (cur ? ' 지금 진행과 서로 바뀝니다.' : '') : what(s, auto) + (cur ? '으로 돌아갑니다. 지금 진행은 「불러오기 전의 기록」에 한 번 남습니다.' : '으로 시작합니다.'), i === 3 ? '되돌리기' : '불러오기', function () {
          /* 묻는 사이에 그 자리의 기록이 바뀌었으면(다른 창이 새 기록을 남겼다) 불러오지 않고 다시 보여 준다 */
          if (SLOT[i] !== s || !svOpen(i)) { SND.sfx('bad'); toast(auto ? '이 기록은 불러올 수 없습니다' : '이 칸은 불러올 수 없습니다'); savePage(ld); return; }
          if (ld) sndApply();
          if (ld && S.pro) prologue(); else hub();
          toast(i === 3 ? '불러오기 전으로 되돌렸습니다' : auto ? '자동 저장 기록을 불러왔습니다' : (i + 1) + '번 칸을 불러왔습니다');
        });
      };
    });
  }

  // ════════ 뒤로가기 ════════
  /* 휴대폰의 뒤로가기는 게임 안의 '이전 화면'으로 동작한다. 게임에서 나가는 것은 '나가기'를 눌렀을 때만.
     브라우저 기록에 자리표를 몇 장 쌓아 두고, 뒤로가기로 한 장이 빠질 때마다 이전 화면으로 간다. */
  var HP = 0, HK = 5, SID = Math.random().toString(36).slice(2, 8), EXITING = false;
  var HASH = false;
  function hpush() {
    if (!HASH) { try { history.pushState({ sid: SID, i: HP + 1 }, ''); HP++; return true; } catch (e) { HASH = true; } }
    try { location.hash = 'v' + SID + '-' + (HP + 1); HP++; return true; } catch (e2) { return false; }
  }
  /* 누를 때마다 한 장씩만 쌓는다. 사용자가 누른 직후에 쌓은 기록이어야 브라우저가 뒤로가기에서 건너뛰지 않는다. */
  function hfill() { if (EXITING) { EXITING = false; } if (HP < HK) hpush(); }
  window.addEventListener('hashchange', function () {
    if (!HASH) return; var m = /^#v([a-z0-9]+)-(\d+)$/.exec(location.hash), n = m && m[1] === SID ? +m[2] : 0;
    if (EXITING || n >= HP) { HP = n; return; }
    HP = n; goBack(); if (HP === 0) hpush();
  });
  window.addEventListener('pagehide', function () { if (S) { save(); cloudPush(true); } });
  document.addEventListener('click', hfill, true);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { goBack(); return; } hfill(); }, true);
  /* 글이나 그림을 오래 눌러도 잡히거나 끌리지 않게 한다(글 쓰는 칸은 그대로) */
  document.addEventListener('dragstart', function (e) { e.preventDefault(); });
  document.addEventListener('selectstart', function (e) { var t = e.target && e.target.nodeType === 3 ? e.target.parentNode : e.target; if (t && t.closest && !t.closest('input,textarea,.taddr')) e.preventDefault(); });
  document.addEventListener('contextmenu', function (e) { var t = e.target; if (!DEV && t && t.closest && !t.closest('input,textarea,.taddr')) e.preventDefault(); });
  window.addEventListener('popstate', function (e) {
    if (HASH) return; /* 주소 방식일 때는 hashchange가 맡는다 */
    var st = e.state, n = st && st.sid === SID ? st.i : 0;
    if (EXITING || n >= HP) { HP = n; return; }
    HP = n; goBack();
    if (HP === 0) hpush();
  });
  function abortAll() {
    EP++;
    document.querySelectorAll('#stage .modal').forEach(function (m) { m.remove(); });
    var ab = null;
    if (SV) { clearInterval(SV.typing); ab = SV.abort; SV = null; }
    var mg = document.querySelector('#story .mg'); if (mg) mg.remove();
    $('#story').classList.remove('gaming', 'free'); $('#choices').innerHTML = '';
    document.body.classList.remove('fever-bg'); stopTimer(); BT = null; HELP = false;
    if (WV) { try { WV.stop(); } catch (e) { } WV = null; }
    $('#battle').innerHTML = ''; $('#play').innerHTML = '';
    if (S) save();
    return ab;
  }
  function leaveAsk(h, msg) {
    modal('<h2>' + h + '</h2><p>' + msg + '</p><div class="row" style="margin-top:12px"><button class="btn y" id="lvn" data-esc="1">계속하기</button><button class="btn" id="lvy">학교로</button></div>', function (m) {
      $('#lvn', m).onclick = function () { m.remove(); };
      $('#lvy', m).onclick = function () { var ab = abortAll(); if (ab) ab(); else if (S && S.av) hub(); else title(); };
    });
  }
  function exitAsk() {
    modal('<h2>게임에서 나갈까요?</h2><p>진행 상황은 이 기기에 저장되어 있습니다.</p><div class="row" style="margin-top:12px"><button class="btn y" id="exn" data-esc="1">계속하기</button><button class="btn" id="exy">나가기</button></div>', function (m) {
      $('#exn', m).onclick = function () { m.remove(); };
      $('#exy', m).onclick = function (e) {
        e.stopPropagation(); abortAll(); title(); toast('뒤로가기를 한 번 더 누르면 게임에서 나갑니다');
        EXITING = true; var k = HP; try { if (k > 0) history.go(-k); } catch (er) { }
        setTimeout(function () { if (!EXITING) return; try { history.back(); } catch (er) { } }, 350);
      };
    });
  }
  function goBack() {
    var mods = document.querySelectorAll('#stage .modal');
    if (mods.length) { var b0 = mods[mods.length - 1].querySelector('[data-esc],#cnok,#nn,#lback'); if (b0) b0.click(); return; }
    var scr = document.querySelector('.scr.on'), id = scr ? scr.id : '';
    if (id === 'story') { if (SV && SV.game && !SV.free) { toast('놀이가 끝나면 나갈 수 있습니다'); return; } return leaveAsk('이 장면에서 나갈까요?', SV && !SV.key ? '여기서 나가면 이 장면은 이어서 볼 수 없습니다.' : '다음에 보던 곳부터 이어서 볼 수 있습니다.'); }
    if (id === 'battle') return leaveAsk('여기서 그만할까요?', '이번 판의 진행은 남지 않습니다.');
    var b = scr && scr.querySelector('.top .back:not(#hopt)');
    if (b) { b.click(); return; }
    if (id === 'play') return leaveAsk('여기서 그만할까요?', '이번 판의 진행은 남지 않습니다.');
    exitAsk();
  }

  // ════════ 시작 ════════
  /* 첫 손길: 브라우저는 화면을 한 번 누르기 전에는 소리를 내지 못하게 한다. 어디를 누르든 그때 소리를 열어, 시작 화면의 음악이 곧바로 나오게 한다. */
  (function () {
    var evs = ['pointerup', 'touchend', 'click', 'keydown'], n = 0;
    function first() { SND.unlock(); if (SND.on() || ++n >= 12) evs.forEach(function (ev) { document.removeEventListener(ev, first, true); }); }
    evs.forEach(function (ev) { document.addEventListener(ev, first, true); });
  })();
  function warm() { sndApply(); if (S) { if (S.av) keepFreeze(); if (S.av) setTimeout(function () { if (!S || !S.av) return; preChar(S.av); preChar(rival()); if (S.ch <= 14) preChar(chapterChar(S.ch).id); }, 300); } }
  function title() {
    show('title'); tune('story', 'title'); $('#backdrop').style.backgroundImage = 'none';      // 시작 화면: 잔잔한 주제곡(대화 곡 1번). 소리는 화면을 처음 누를 때 열린다
    if (ACCT && CL && !CL.id()) { ACCT = null; cloudReset(); S = load(); warm(); toast('로그인이 풀렸습니다. 다시 로그인해 주세요.'); }
    if (!ACCT && !DEV) BROKEN = false;
    if (BROKEN) { BROKEN = false; setTimeout(function () { modal('<h2>저장을 불러오지 못했습니다</h2><p>저장 내용이 바뀌었거나 손상되어 이어할 수 없습니다. 처음부터 시작합니다.</p><button class="btn y" id="cnok" style="width:100%;margin-top:12px">확인</button>', function (m) { $('#cnok', m).onclick = function () { m.remove(); }; }); }, 200); }
    /* 로그인해야 시작할 수 있다. 로그인 없이 하기는 개발용 주소(localhost)에만 남긴다. */
    var has = S && S.av, guest = !!CL && !ACCT, lock = !ACCT && !DEV;
    if (lock) {
      $('#tmenu').innerHTML = !ONSITE ? '<p class="tnote">이 주소에서는 계정에 연결할 수 없습니다.<br>아래 게임 주소에서 로그인하고 플레이해 주세요.</p><a class="btn y" id="thome" href="' + HOME + '" target="_blank" rel="noopener noreferrer">게임 주소 열기</a><p class="tnote taddr">spring-asas.github.io/limit-game</p>' + (has ? '<div class="tsub"><button class="lnk" id="tmv">여기서 하던 진행 옮기기</button></div>' : '')
        : !CL ? '<p class="tnote">계정 기능을 불러오지 못했습니다. 새로 고침해 주세요.</p>'
          : '<button class="btn y" id="tup">계정 만들기</button><button class="btn" id="tin">로그인</button>' + (has ? '<p class="tnote">이 기기에 로그인 없이 하던 진행이 있습니다. 계정을 만들어 로그인하면 가져올 수 있습니다.</p>' : '<p class="tnote">로그인하면 진행이 저장되어 어느 기기에서나 이어집니다.</p>');
      if ($('#tmv')) $('#tmv').onclick = function () {
        var t = btoa(unescape(encodeURIComponent(pack(JSON.stringify(S, function (k, v) { return k === 'rs' ? undefined : v; })))));
        modal('<h2>진행 옮기기</h2><p>아래 저장 코드를 복사한 뒤, 게임 주소에서 로그인하고 설정의 \'저장 코드 붙여 넣기\'에 넣으세요.</p><textarea id="mvc" readonly style="width:100%;height:110px;background:#0f0e26;color:#ddd;border:2px solid #3b3770;border-radius:6px;font-size:16px;margin-top:8px"></textarea><div class="row" style="margin-top:12px"><button class="btn" id="nn">닫기</button><button class="btn y" id="yy">복사</button></div>', function (m) {
          var ta = $('#mvc', m); ta.value = t; $('#nn', m).onclick = function () { m.remove(); };
          $('#yy', m).onclick = function () { ta.select(); try { navigator.clipboard.writeText(t).then(function () { toast('복사했습니다'); }, function () { toast('위 칸의 글을 직접 복사하세요'); }); } catch (e) { toast('위 칸의 글을 직접 복사하세요'); } };
        });
      };
    } else {
      /* 불러오기: 저장 칸이 하나도 없으면 흐리게 둔다. 진행이 있으면 이어하기 아래에 불러오기 · 새로 시작을 나란히 둔다(차림표 높이는 그대로). */
      var any = SLOT.some(Boolean), ld = '<button class="btn" id="tl"' + (any ? '' : ' disabled') + '>불러오기</button>';
      $('#tmenu').innerHTML = (has ? '<button class="btn y" id="tc">이어하기 · ' + esc(nameOf(S.av)) + '</button>' : '') +
        (guest && !has ? '<button class="btn y" id="tup">계정 만들기</button>' + (any ? '<div class="trow"><button class="btn" id="tin">로그인</button>' + ld + '</div>' : '<button class="btn" id="tin">로그인</button>') + '<div class="tsub"><button class="lnk" id="tn">로그인 없이 하기</button></div>'
          : has ? '<div class="trow">' + ld + '<button class="btn" id="tn">새로 시작</button></div>' : '<button class="btn y" id="tn">시작하기</button>' + ld) +
        (guest && has ? '<div class="tsub"><button class="lnk" id="tin">로그인</button>·<button class="lnk" id="tup">계정 만들기</button></div>' : '') +
        (ACCT ? '<div class="tsub"><span><b>' + esc(ACCT) + '</b> 로그인 중</span>·<button class="lnk" id="tout">로그아웃</button></div>' : '');
      if (has) $('#tc').onclick = function () { SND.unlock(); sndApply(); if (S.pro) prologue(); else hub(); };
      if ($('#tl')) $('#tl').onclick = function () { SND.unlock(); SND.sfx('tap'); savePage(true); };
      $('#tn').onclick = function () {
        SND.unlock();
        if (has) modal('<h2>새로 시작할까요?</h2><p style="word-break:keep-all">지금까지의 진행이 지워집니다.' + svLeft() + '</p><div class="row" style="margin-top:12px"><button class="btn" id="nn">취소</button><button class="btn r" id="yy">새로 시작</button></div>', function (m) { $('#nn', m).onclick = function () { m.remove(); }; $('#yy', m).onclick = function () { m.remove(); svAuto(); S = fresh(); pick(); }; });
        else { S = S || fresh(); pick(); }
      };
    }
    $('#tmenu').insertAdjacentHTML('beforeend', '<div class="tsub"><button class="lnk" id="thelp">게임 설명</button></div>'); $('#thelp').onclick = helpPage;
    if ($('#tin')) $('#tin').onclick = function () { authForm(false); };
    if ($('#tup')) $('#tup').onclick = function () { authForm(true); };
    if ($('#tout')) $('#tout').onclick = logoutAsk;
  }

  // ════════ 계정 ════════
  function authForm(up) {
    modal('<h2>' + (up ? '계정 만들기' : '로그인') + '</h2><form id="af" autocomplete="on" style="margin-top:10px">' +
      '<label class="small" for="aid">아이디</label><input class="fld" id="aid" name="username" type="text" autocapitalize="none" autocorrect="off" spellcheck="false" maxlength="16" autocomplete="username" placeholder="영문 소문자·숫자 3~16자">' +
      '<label class="small" for="apw">비밀번호</label><input class="fld" id="apw" name="password" type="password" maxlength="64" autocomplete="' + (up ? 'new-password' : 'current-password') + '" placeholder="6자 이상">' +
      (up ? '<label class="small" for="apw2">비밀번호 한 번 더</label><input class="fld" id="apw2" type="password" maxlength="64" autocomplete="new-password">' : '') +
      '<p class="small" id="amsg" style="min-height:18px;color:var(--red);margin:0 0 8px"></p>' +
      '<div class="row"><button type="button" class="btn" id="nn">취소</button><button type="submit" class="btn y" id="ago">' + (up ? '만들기' : '로그인') + '</button></div></form>' +
      '<p class="small" style="margin:12px 0 0">' + (up ? '아이디는 학번처럼 선생님이 알아볼 수 있는 것으로 정하세요. 비밀번호는 다른 곳에서 쓰지 않는 것으로 하고, 잊어버리면 선생님께 말씀하세요.' : '비밀번호를 잊어버렸으면 선생님께 말씀하세요.') + '</p>', function (m) {
        var busy = false, msg = $('#amsg', m), go = $('#ago', m);
        $('#nn', m).onclick = function () { if (!busy) m.remove(); };
        $('#af', m).addEventListener('submit', function (e) {
          e.preventDefault(); if (busy) return;
          var id = $('#aid', m).value, pw = $('#apw', m).value;
          if (up && pw !== $('#apw2', m).value) { msg.textContent = '비밀번호 2칸이 서로 다릅니다.'; return; }
          busy = true; go.disabled = true; go.textContent = '확인 중…'; msg.textContent = '';
          (up ? CL.signUp(id, pw) : CL.signIn(id, pw)).then(function (who) {
            ACCT = who; cloudReset(); S = null; go.textContent = '불러오는 중…';
            return cloudOpen().then(function (st) { m.remove(); afterLogin(st); }, function (e2) { CL.signOut(); ACCT = null; cloudReset(); S = load(); throw e2; });
          }).catch(function (e3) { busy = false; go.disabled = false; go.textContent = up ? '만들기' : '로그인'; msg.textContent = CL.say(e3); });
        });
        setTimeout(function () { var f = $('#aid', m); if (f) f.focus(); }, 50);
      });
  }
  function afterLogin(st) {
    CL.canList().then(function (ok) { CS.teacher = !!ok; });
    if (S && S.av) { warm(); toast(st === 'cloud' ? '서버의 저장을 불러왔습니다' : '이 기기의 저장으로 이어갑니다'); return title(); }
    /* 이 계정에 저장이 없다: 로그인 없이 하던 진행이 이 기기에 있으면 가져올지 묻는다. */
    var g = null; try { var t = localStorage.getItem(KEY), o = t ? unpack(t) : null; g = o ? sane(o, false) : null; } catch (e) { g = null; }
    if (!g || !g.av) { S = null; return title(); }
    modal('<h2>이 기기의 진행을 가져올까요?</h2><p>로그인 없이 하던 진행(' + esc(g.name || nameOf(g.av)) + ' · ' + (g.cleared ? '엔딩' : '챕터 ' + g.ch) + ')이 이 기기에 있습니다. 가져오면 이 계정으로 서버에 저장되어 다른 기기에서도 이어할 수 있습니다.</p><div class="row" style="margin-top:12px"><button class="btn" id="nn">새로 시작</button><button class="btn y" id="yy">가져오기</button></div>', function (m) {
      $('#nn', m).onclick = function () { m.remove(); S = null; title(); };
      $('#yy', m).onclick = function () { m.remove(); S = g; save(); try { localStorage.removeItem(KEY); } catch (e) { } cloudLater(true); warm(); toast('진행을 가져왔습니다'); title(); };
    });
  }
  function logout() { if (CL) CL.signOut(); ACCT = null; cloudReset(); BROKEN = false; S = load(); BROKEN = false; warm(); title(); toast('로그아웃했습니다'); }
  function logoutAsk() {
    modal('<h2>로그아웃할까요?</h2><p>진행은 서버에 저장되어 있어, 다시 로그인하면 이어집니다. 여럿이 쓰는 기기에서는 끝나고 꼭 로그아웃하세요.</p><div class="row" style="margin-top:12px"><button class="btn" id="nn">취소</button><button class="btn y" id="yy">로그아웃</button></div>', function (m) {
      $('#nn', m).onclick = function () { m.remove(); };
      $('#yy', m).onclick = function () {
        var b = $('#yy', m); b.disabled = true; b.textContent = '저장하는 중…'; if (S && S.av) save();
        var fin = false, end = function (ok) { if (fin) return; fin = true; m.remove(); if (ok === false && S && S.av) { modal('<h2>서버에 저장하지 못했습니다</h2><p>마지막 진행이 서버에 올라가지 않았습니다. 지금 로그아웃하면 그 부분은 이 기기에서 다시 로그인해야 이어집니다.</p><div class="row" style="margin-top:12px"><button class="btn y" id="nn">머무르기</button><button class="btn" id="yy">그래도 로그아웃</button></div>', function (m2) { $('#nn', m2).onclick = function () { m2.remove(); }; $('#yy', m2).onclick = function () { m2.remove(); logout(); }; }); } else logout(); };
        if (CS.tm) { clearTimeout(CS.tm); CS.tm = null; }
        cloudPush(false).then(end, function () { end(false); }); setTimeout(function () { end(false); }, 8000);
      };
    });
  }
  function pwForm() {
    modal('<h2>비밀번호 바꾸기</h2><form id="pf" style="margin-top:10px"><label class="small" for="p0">지금 비밀번호</label><input class="fld" id="p0" type="password" maxlength="64" autocomplete="current-password">' +
      '<label class="small" for="p1">새 비밀번호</label><input class="fld" id="p1" type="password" maxlength="64" autocomplete="new-password" placeholder="6자 이상"><label class="small" for="p2">새 비밀번호 한 번 더</label><input class="fld" id="p2" type="password" maxlength="64" autocomplete="new-password">' +
      '<p class="small" id="pmsg" style="min-height:18px;color:var(--red);margin:0 0 8px"></p><div class="row"><button type="button" class="btn" id="nn">취소</button><button type="submit" class="btn y" id="pgo">바꾸기</button></div></form>', function (m) {
        var busy = false; $('#nn', m).onclick = function () { if (!busy) m.remove(); };
        $('#pf', m).addEventListener('submit', function (e) {
          e.preventDefault(); if (busy) return; var msg = $('#pmsg', m), go = $('#pgo', m);
          if ($('#p1', m).value !== $('#p2', m).value) { msg.textContent = '새 비밀번호 2칸이 서로 다릅니다.'; return; }
          busy = true; go.disabled = true; msg.textContent = '';
          CL.changePw($('#p0', m).value, $('#p1', m).value).then(function () { m.remove(); toast('비밀번호를 바꿨습니다'); }, function (e2) { busy = false; go.disabled = false; msg.textContent = e2 && /INVALID/.test(e2.code) ? '지금 비밀번호가 맞지 않습니다.' : CL.say(e2); });
        });
      });
  }
  /* 교사용: 학생들의 진행 요약. 서버 규칙에서 교사 계정에만 허락한다. */
  /* 학생이 지은 주인공 이름(저장 글 안에 있다). 걸러 내지 못한 이름을 선생님이 볼 수 있게 목록에 보여 준다. */
  function heroName(r) { var n = ''; try { var o = JSON.parse(r.d); if (o && typeof o.name === 'string' && /^[가-힣A-Za-z]{1,10}$/.test(o.name)) n = o.name; } catch (e) { n = ''; } return n || defName(r.av) || '-'; }
  function teacherPage() {
    var el = page('학생 진행', '<div style="padding:14px" id="tl"><p class="small">불러오는 중…</p></div>', optPage);
    CL.list().then(function (rows) {
      var box = $('#tl'); if (!box) return;
      rows = rows.filter(function (r) { return !/^zz_test/.test(r.id); }); rows.sort(function (a, b) { return a.id < b.id ? -1 : 1; });
      var when = function (t) { if (!t) return '-'; var d = new Date(+t), p = function (n) { return (n < 10 ? '0' : '') + n; }; return (d.getMonth() + 1) + '/' + d.getDate() + ' ' + p(d.getHours()) + ':' + p(d.getMinutes()); };
      box.innerHTML = '<p class="small" style="margin:0 0 10px">계정 ' + rows.length + '개 · 저장한 적이 있는 학생만 나옵니다. 마지막 저장이 최근일수록 최근에 플레이한 학생입니다.</p><div style="overflow-x:auto"><table class="tlist"><tr><th>아이디</th><th>이름</th><th>진행</th><th>맞힌 문제</th><th>분필</th><th>마지막 저장</th></tr>' +
        rows.map(function (r) { var ch = Math.floor(+r.ch) || 1; return '<tr><td>' + esc(strip(r.id)) + '</td><td>' + esc(heroName(r)) + '</td><td>' + (r.cleared ? '엔딩 봄' : ch >= 16 ? '마지막 장' : ch === 15 ? '라이벌 장' : '챕터 ' + ch + ' · ' + ((Math.floor(+r.node) || 0) + 1) + '단계') + '</td><td>' + (Math.floor(+r.solved) || 0) + '</td><td>' + (Math.floor(+r.chalk) || 0) + '</td><td>' + when(r.t) + '</td></tr>'; }).join('') + '</table></div>';
    }, function (e) { var box = $('#tl'); if (box) box.innerHTML = '<p class="small">' + esc(CL.say(e)) + '</p>'; });
  }
  /* ── 과목별 수준 고르기 ── 새 게임은 이름 짓기 다음에(first), 예전 저장은 학교 화면에서 한 번(ask. 「나중에」 = 보통), 그 뒤로는 설정에서(set). */
  function lvRowsHtml(cur) {
    return LVS.map(function (x) {
      return '<div class="lvr"><div class="optr"><span>' + x[1] + '</span><div class="seg" data-lv="' + x[0] + '">' + [1, 2, 3].map(function (v) { return '<button data-v="' + v + '"' + (cur[x[0]] === v ? ' class="on"' : '') + '>' + LVN[v] + '</button>'; }).join('') + '</div></div><p class="small">' + x[2] + '</p></div>';
    }).join('');
  }
  function lvSummary() { return LVS.map(function (x) { return x[1] + ' ' + LVN[lvOf(S.lv[x[0]])]; }).join(' · ') + (S.lv.z ? ' · 기초부터' : ''); }
  function levelForm(done, mode) {
    var cur = { a: lvOf(S.lv.a), c: lvOf(S.lv.c), p: lvOf(S.lv.p), z: S.lv.z ? 1 : 0 };
    return modal('<h2>과목별 수준 고르기</h2><div class="cn-scroll"><p class="small lvp">과목마다 지금의 나에게 가까운 쪽을 고르세요. 고른 쪽에 맞춰 도움이 달라집니다.</p><div id="lvb"></div>' +
      '<div class="lvr lvz"><div class="optr"><span>기초부터</span><div class="seg" id="lvz"><button data-v="0">끄기</button><button data-v="1">켜기</button></div></div><p class="small">중학 수학이나 공통수학이 가물가물하면 켜세요. 전투마다 그 단원에 필요한 기초 식이 먼저 나옵니다.</p></div>' +
      '<dl class="lvd"><dt>차근차근 <i>개념이 가물가물하다</i></dt><dd>전투에 시간제한이 없고 하트가 넉넉합니다. 식이 천천히 내려오고, 문제마다 설명을 볼 수 있습니다. 힌트를 봐도 손해가 없습니다.</dd>' +
      '<dt>보통 <i>수업은 따라간다</i></dt><dd>2번 틀리면 힌트가 열립니다.</dd>' +
      '<dt>혼자서 <i>혼자 힘으로 풀고 싶다</i></dt><dd>힌트는 직접 눌렀을 때만 나옵니다.</dd></dl>' +
      '<p class="small lvp">받는 보상과 옷을 얻는 조건은 어느 쪽이나 같습니다. 설정에서 언제든 바꿀 수 있습니다.</p></div>' +
      '<div class="row" style="margin-top:12px">' + (mode === 'first' ? '' : '<button class="btn" id="lfn" data-esc="1">' + (mode === 'ask' ? '나중에' : '취소') + '</button>') + '<button class="btn y" id="lfok">' + (mode === 'first' ? '이대로 시작' : '이대로 정하기') + '</button></div>', function (m) {
        m.classList.add('tall', 'lvm');
        var draw = function () { $('#lvb', m).innerHTML = lvRowsHtml(cur); m.querySelectorAll('[data-lv] button').forEach(function (b) { b.onclick = function () { cur[b.parentNode.dataset.lv] = +b.dataset.v; SND.sfx('tap'); draw(); }; }); m.querySelectorAll('#lvz button').forEach(function (b) { b.classList.toggle('on', +b.dataset.v === cur.z); b.onclick = function () { cur.z = +b.dataset.v; SND.sfx('tap'); draw(); }; }); };
        draw();
        if ($('#lfn', m)) $('#lfn', m).onclick = function () { m.remove(); if (mode === 'ask') { S.lv.q = 1; save(); } if (done) done(false); };
        $('#lfok', m).onclick = function () { m.remove(); S.lv = { a: cur.a, c: cur.c, p: cur.p, q: 1, z: cur.z }; if (mode !== 'first') save(); if (done) done(true); };
      });
  }
  /* 프롤로그를 다 보기 전에 나가면 S.pro가 남아, 이어하기를 눌렀을 때 보던 줄부터 다시 이어진다. */
  function prologue() { S.pro = 1; save(); story(EX.prologue, function () { delete S.pro; save(); hub(); }, { chip: '프롤로그', bg: 'night', music: 'sad', pets: { c08: 0 }, rc: 'pro|end', abort: function () { title(); } }); }
  /* 이름 짓기: 주인공을 고른 다음에 나온다. 설정에서 다시 바꿀 수 있다. */
  function nameForm(av, cur, done, first) {
    modal('<h2>' + (first ? '이름 짓기' : '이름 바꾸기') + '</h2><p class="small" style="margin:6px 0 10px">주인공의 이름을 지어 주세요. 이야기 속에서 이 이름으로 불립니다.</p><form id="nf" autocomplete="off">' +
      '<input class="fld" id="nmi" type="text" maxlength="10" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" enterkeyhint="done">' +
      '<p class="small" id="nmc" style="min-height:18px;margin:0 0 4px"></p><p class="small" id="nmm" style="min-height:18px;color:var(--red);margin:0 0 8px"></p>' +
      '<div class="row"><button type="button" class="btn" id="nn">' + (first ? '뒤로' : '취소') + '</button><button type="submit" class="btn y" id="nmok">이 이름으로</button></div></form>' +
      '<p class="small" style="margin:12px 0 0">한글 1~6자 또는 영문 2~10자. ' + (first ? '나중에 설정에서 바꿀 수 있습니다.' : '') + '</p>', function (m) {
        var inp = $('#nmi', m), call = $('#nmc', m), msg = $('#nmm', m);
        var prev = function () { var n = NM.clean(inp.value); call.textContent = NM.check(n, av) ? '' : '친구들이 부르는 이름 · ' + givenOf(n); };
        inp.value = cur || ''; prev(); inp.addEventListener('input', function () { msg.textContent = ''; prev(); });
        $('#nn', m).onclick = function () { m.remove(); };
        $('#nf', m).addEventListener('submit', function (e) {
          e.preventDefault(); var n = NM.clean(inp.value), bad = NM.check(n, av);
          if (bad) { msg.textContent = bad; SND.sfx('bad'); return; }
          m.remove(); done(n);
        });
      });
  }
  function pick() {
    show('pick');
    $('#popts').innerHTML = D.players.map(function (p) { var cm = CH[p.id] || {}; return '<button class="pc" data-id="' + p.id + '"><img src="' + stand(p.id) + '" alt=""><h3>' + esc(p.name) + '</h3></button>'; }).join('');
    document.querySelectorAll('#pick [data-go]').forEach(function (b) { b.onclick = title; });
    $('#popts').querySelectorAll('.pc').forEach(function (b) { b.onclick = function () { var id = b.dataset.id; nameForm(id, defName(id), function (n) { levelForm(function () { S.av = id; if (n && n !== defName(id)) S.name = n; else delete S.name; S.ch = 1; S.node = 0; S.kw = 1; rdClear(); daily(); prologue(); }, 'first'); }, true); }; });
  }

  // 새로 고침해도 이어서
  if (window.claude && window.claude.hot) { try { window.claude.hot.snapshot(function () { return S || {}; }); } catch (e) {} }
  var stv = document.querySelector('script[data-story]');   // 올릴 때 붙는 지문: 이야기 글이 바뀌면 예전 것을 꺼내 쓰지 않게
  fetch('data/story.json' + (stv ? '?v=' + stv.getAttribute('data-story') : '')).then(function (r) { return r.json(); }).then(function (d) {
    D = d; S = load();
    /* 글꼴을 다 받은 뒤에 시작 단추를 낸다(js/boot.js). 늦게 온 글꼴 때문에 글자 크기가 바뀌어 보이지 않게. */
    var FR = (window.FONTS && window.FONTS.ready) || Promise.resolve();
    if (!ACCT) { FR.then(function () { warm(); title(); }); return; }
    /* 로그인해 둔 기기: 서버의 저장을 먼저 확인한다. 6초 안에 답이 없으면 이 기기의 저장으로 시작하고, 서버에 올리기 전에 다시 확인한다. */
    var local = S, fin = false, end = function (note) { if (fin) return; fin = true; FR.then(function () { warm(); title(); if (note) toast(note); }); };
    $('#tmenu').innerHTML = '<p class="small" style="text-align:center">서버의 저장을 확인하는 중…</p>';
    CL.canList().then(function (ok) { CS.teacher = !!ok; });
    cloudOpen().then(function (st) { if (fin) { if (st === 'cloud') { /* 늦게 온 답: 지금 하던 것을 바꾸지 않는다 */ S = local; CS.synced = false; CS.lastD = null; } return; } end(); },
      function (e) { if (fin) return; if (e && e.code === 'RELOGIN') { ACCT = null; cloudReset(); S = load(); return end('로그인이 풀렸습니다. 다시 로그인해 주세요.'); } S = local; end('서버에 연결하지 못해 이 기기의 저장으로 시작합니다'); });
    setTimeout(function () { if (fin) return; CS.gen++; S = local; end('서버 응답이 늦어 이 기기의 저장으로 시작합니다'); }, 6000);
  }).catch(function () { $('#tmenu').innerHTML = '<p class="small">자료를 읽지 못했습니다. 새로 고침해 주세요.</p>'; });
  if (!DEV) window.LIMIT = { imgReady: function (src) { return !!(IMG[src] && IMG[src].im.complete && IMG[src].im.naturalWidth); }, get S() { return S ? JSON.parse(JSON.stringify(S)) : null; } };
  else window.LIMIT = { truth: function (k, g, rep) { if (!k) return runTruth(rep); story(Array.isArray(k) ? k : [typeof k === 'object' ? k : { w: '', t: '', game: g || 'play', k: k }], k === 'end' ? truthEnd : hub, { chip: EX.truth.chip, bg: 'night', music: 'sad', who: 'title', kp: true, flow: true, replay: !!rep, pets: truthPets(), keep: false }); }, truthLines: function () { return truthLines().map(function (l) { var o = {}; for (var q in l) o[q] = l[q]; o.t = fill(l.t || ''); return o; }); }, imgReady: function (src) { return !!(IMG[src] && IMG[src].im.complete && IMG[src].im.naturalWidth); }, get S() { return S; }, set S(v) { S = v; }, wake: function () { return WK.state(); }, pack: pack, kice: function (o) { for (var k in (o || {})) KSEL[k] = o[k]; kicePage(); }, kiceRun: function (o) { for (var k in (o || {})) KSEL[k] = o[k]; kiceRun(); }, kiceOne: function (id) { KFORCE = id; KSEL.who = S.av; kiceRun(); KFORCE = null; }, fit: function (u) { fitRun(u); }, free: function (id, u) { if (id || u) freeGo(id, u); else freePage(); }, stats: function () { statsPage(); }, zlevel: zlevel, zfit: zfit, KI: KI, hub: function () { hub(); }, runNode: function () { runNode(); }, battle: function (o) { battle(o); }, pms: function () { preMs(); }, fc: function (id, e) { return fcss(id, e); }, sms: function () { startMs(); }, duel: function (k) { duel(rivalDef(), S.ch, hub, k); }, rivalPage: function () { rivalPage(); }, tower: function (s) { tower(s); }, ex: function (u, x) { if (x != null) exRun(u, x); else if (u) exUnit(u); else exPage(); }, learn: function (u, ti, ci) { if (ti != null) learnTopic(u, ti, ci || 0); else if (u) conceptUnit(u); else conceptPage(); }, learnCheck: function (u, ti) { learnCheck(u, ti); }, gate: function () { return [gateNeed(), gateHave(), gateRec()]; }, popRule: popRule, closet: function (id) { closet(id); }, activity: function (id) { activity(charById(id), hub); }, profile: function (id) { profile(id); }, story: function (l, o) { o = o || {}; o.keep = false; story(l, hub, o); }, pet: function () { return { id: PT.id, on: PT.on, solo: PT.solo, lv: PT.lv, side: PT.side, m: PT.m, pl: SV ? SV.pl : null }; }, petBase: petBase, prologue: function () { prologue(); }, ending: function () { replayEnding(); }, talk: function (id) { talk(id); }, bond: { add: function (id, n, q) { return addBond(id, n, q); }, state: function (id, i) { return stepState(id, i); }, tap: function (id, i) { stepTap(id, i); }, wait: function (id) { return stepWait(id); }, next: function (id) { return stepNext(id); }, flush: function () { bondFlush(); }, snack: function (id) { snackMenu(id, id === rival() ? 'rv' : id); }, scene: function (id, k) { var i = -1; BSTEPS.forEach(function (st, j) { if (st.k === 'scene' && st.i === k) i = j; }); scenePlay(id, i, hub); } }, sv: function () { return SV ? { i: SV.i, n: SV.q.length, l: SV.q[SV.i] || null, wait: !!SV.wait, bg: SV.bg || '' } : null; }, title: function () { title(); }, practice: function (gid) { practice(gid, gid.split('.')[0]); }, concept: function (u) { conceptUnit(u); }, wrongs: function () { wrongPage(); }, addWrong: function (q) { addWrong(q); }, rush: function (sc, due) { RUS.pid = RUS.pid || rushMates()[0] || ''; rushRun(sc || '전체', !!due); }, rushPage: function () { rushPage(); }, wave: function () { return WV; }, bt: function () { return BT; }, FD: FD, after: function (res) { endWave(res, partnerOf()); }, rushEnd: function (sc, due, score, res, pid) { if (pid) RUS.pid = pid; rushEnd(sc, !!due, score, res, due ? res.list || [] : null); }, startWave: function () { startWave(); }, bark: function (id, ev) { return barkOf(id, ev); }, slots: { get: function () { return SLOT; }, set: function (a) { SLOT = svSane(a); svStore(); }, save: function (i) { return svSave(i); }, open: function (i) { return svOpen(i); }, zip: zip, unzip: unzip, join: function (d) { return svJoin(d); }, body: function () { return cloudBody(); }, page: function () { savePage(); }, auto: function () { return svAuto(); }, autoHub: function () { svAutoHub(); }, autoState: function (v) { if (v) { if ('p' in v) AUTO.p = v.p; if ('t' in v) AUTO.t = v.t; if ('k' in v) AUTO.k = v.k; if ('gap' in v) AUTO_GAP = v.gap; } return { k: AUTO.k, p: AUTO.p, t: AUTO.t, gap: AUTO_GAP }; } }, cloud: { cl: CL, st: function () { return CS; }, acct: function () { return ACCT; }, push: function (l, f) { return cloudPush(l, f); }, teacher: function () { teacherPage(); } } };
})();
