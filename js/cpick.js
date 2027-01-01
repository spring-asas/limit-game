/* 전투에서 여는 설명 창의 「핵심 개념」 고르기
   (2026-12-30 "전투 때 핵심개념 보여주는 건 문제 풀이에 쓰이는 진짜 핵심개념만 보여줘. 안헷갈리게.")
   단원의 핵심 개념(concepts.js 의 key)을 모두 늘어놓지 않고, 그 식·그 유형을 푸는 데 쓰이는 것만 번호로 적어 둔다.
   card: 받아치기 식(math.js 의 cardList, 이름은 「단원-종류」) · type: 문제지의 유형(「단원.유형」)
   「-」 는 짝이 되는 핵심 개념이 없다는 뜻이다(창에는 실마리나 푸는 방법만 나온다). 새 식·새 유형을 넣으면 여기에도 한 칸을 넣는다(tools/lint 가 빠진 칸을 잡는다). */
(function () {
  var CARD = {
    A1: 'zero:1 pw:- neg1:1 log:3 lpow:4 frp:2 root:- comm:3 mul:0 div:0 pp:0 muln:0,1 inv:1 frp2:2 logf:3 lsum:4 lk:4 alog:3 chg:5 cpw:- c01:- clz:3 cng:1 clg:3 cl1:3 cfr:2 ceq:5 oxp:0 oxn:0 oxe:1 oxl:5 oxln:4 oxd:-',
    A2: 'eq:3 eqn:3 eq2:3 leq:- leq2:5 pt:0 val:- asym:2 asym2:2 dom:5 mm:0 inv:1 ineq:4 ineqf:4 cex:0 cexf:0 clog:4 clogf:4 cimp:4 cbase:- c1:0 sh:1 sh2:0 sh3:1 ox1:1 ox2:2 ox3:4',
    A3: 'tv:1 tvb:1,2 tvs:1 rad:0 per:4 mx1:4 mx:4 py:3 py2:3 tanq:3 arc:- sect:- quad:- quad2:2 quad3:0 ref:- csc:1 c0:2 csym:- cdeg:- cmono:- sh:- sh2:- sh3:- oxv:1,2 oxs:- oxg:- oxq:-',
    A4: 'sin2R:0 sinR:0 radq:0 aofR:1 saR:1 rat:1 rat2:1 area:4 cobt:2 csab:1 csin:1 ox1:2 ox2:-',
    A5: 'nx:- gnx:- cd0:- gen:0 an:1 gn:5 d:1 r:5 mid:2 gmid:6 gsum:7 sum:3 sodd:3 s1:4 sa:4 cd:- cr:5 cs:4 sh1:1 sh:5 sh2:- ox1:1 ox2:- ox3:1',
    A6: 'sc:1 sk:2 ex:0 cnt:0 term:0 fm:2 pr1:1 add:1 pr2:1 rng:3 tel:- tel2:4 shift:0 c2k:0 cc1:1 csq:2 cidx:0 ox1:2 ox2:3 ox3:5',
    A7: 'nx:0 rd:1 step:0 ind:4 rec:1 recg:2 per:0 fib:0 fix:0 dn:3 prv:2 cinc:1 csgn:0 chalf:2 ox1:0 oxv:2 ox3:3',
    C1: 'sub1:- sub:- x0:3 zz1:3 zz:3 inf:4 infp:- abs:1 prop:2 cst:- lr:1 one:1 infa:4 clr:1 cinf:4 cval:0 ox1:- ox2:4 oxn:-',
    C2: 'lv:0 k1:5 k:4 cont:2 disc:3 dcnt:3 hole:5 ivt:10 mm1:8 mm:8 clv:0 clr:4 ccont:0 ox1:2 ox2:10 oxivt:10',
    C3: 'd1:4 dc:4 d:4 avg:0 def:1 lim:8 tan:2 sum:4 coef:4 cs:4 csgn:4 cavg:0 sh:4 sh2:4 ox1:4 ox2:2 oxn:4',
    C4: 'crit:5 cnt:5 cnt2:5 inc:3 v:9 acc:9 turn:10 stop:9 roots:7 tl:- ext:- exa:4 cmono:3 cdf:3 cext:- cv:9 sh0:3 sh:5 sh3:3 sh4:5 shd:5 shd3:5 ox1:4,5 ox2:9 oxn:3',
    C5: 'const:3 zero:4 anti1:1 int:6 tri:3 rev:7 ftc:5 odd:8 anti:0 add:- kk:6 crev:4 cx:- codd:8 cpos:3 sh:5 ox1:1 ox2:6 oxn:8',
    C6: 'rect:- tri:- neg:0 split:0 dist:5 pos:4 dd:5 btw:1 par:0 carea:0 cabs:3,5 sh:- ox1:0 ox2:3,5 oxn:5',
    P1: 'p:3 c:1 c3:1 f:0 pi:2 h:4 hv:4 same:3 word:2 sym:1 cpc:2,4 csym:1 cpih:4,1 ox1:4 ox2:4 oxn:4',
    P2: 'sum:3 pas:2 terms:0 c1:0 c2:0 all:3 coef:1 gen:0 odd:4 alt:- row:2 csum:3 ox1:4 oxn:3',
    P3: 'cnt:- tot:- num:0 two:6 comp:4 excl:3 add:3 atl:4 one:2 coin:0 cun:3 cdie:0 ccomp:0 ox1:- ox2:- oxn:4',
    P4: 'cond:1 condp:0 mul:2 ind:4 indq:4 split:- indc:5 die:1 rep:6 repf:6 cind:0 chalf:1 cswap:1 crep:6 ox1:0 ox2:4 ox3:1 oxr:6',
    P5: 'e:3 e2:3 v:3 v2:2 bin:4 binv:4 binp:4 miss:0 ex:1 z:6 zrev:6 half:6 nm:- pdf:5 cv:3 cn:6 ccur:6 ox1:3 ox2:4 ox3:6',
    P6: 'em:1 ex:1 var:1 n:1 len:5 phat:- ci:- pe:6 csd:1 clen:5 ox1:1 ox2:4 ox3:-'
  };
  var TYPE = {
    A1: 'pow:2 logsum:4 recip:- chg:5 rpow:2 exp:0 logdef:3 chain:5 comm:3 digits:- sym2:- recip3:0 logdom:3 ab2:4 frac2a:0 abk:2 logab:5 quadlog:5 apow:3,5 ex45:2 n64:1,2',
    A2: 'gexp:0 gloga:1 gexpq:0,2 glog:1,2 eq:3 max:0 ineq:4 logcnt:4,5 logeq:5 asym:2 logmax:1 subst:3 quadineq:4 shiftm:2 quad1:0,2 invmeet:1 fire:1 mprod:0 allx:3 flog3:1 grow:4 invsym:1,2 sys2:4,5 maxa:0 fa:0',
    A3: 'gamp:4 gsin:4 gsum:- val:1 mm:4 sc:3 eqsum:- spv:1,2 sector:- quad:2 per:4 tanfr:3 sq:3 cnt:- cube3:3 secmax:0 rootk:3 invcos:2,3 sinab:4 eqsum2:3 same:0',
    A4: 'sinr:1 R:0 cos:2 cosA:3 area:4 sinS:4 sinb:0 cosr:2 aR:1 ratio:1,3 sinsum:1 para:5 tri3:3,4 Sa:4 Rcos:0,2 triA:0 sinapb:4 bisect:4 quadS:2,4 lineang:3 sin3:0',
    A5: 'ar1:1 dfind:1 ar2:1 sys:1 when:1 mid:2 sum:3 Smax:3 Sn2an:4 ge1:5 ge2:5 gmid:6 gesum:7 gsum:7 mult34:3 gesys:5 ap_gp:2,6 pow2ap:7 insert:3 sdiff:7 ratioS:7 gepos:5 which:0 saving:7 ap3:2',
    A6: 'sumk:2 two:1 lin:1,2 prop:1 sq:2 tele:4 from:3 cube:2 tlog:- rat:- even:5 sysab:1 sumfind_a:2 rootsum:2 k2k1:2 triinv:4 cubefrac:2 kak:0 sntele:4,5 sqrtap:4 remsum:2 lin_inv:1 sninv:4,5',
    A7: 'next:0 per:0 rec1:0 fib:0 idx:0 rec2:3 rec3:0 arec:1,2 nrat:- ind:4 ineqp:4 mult:4 cyc:0 Sn:5 apsum:1 msum:1 first200:2',
    C1: 'glim:1 glim2:0,1 sub:- zz:3 inf:4 ab:6 rt:5 lr:1 prop:2 rat0:3 squeeze:7 fpoly:4,6 pmul:2 propk:2 pwa:1 rprod:2,3 infx:2 fg:2,4 sumprod:2 absjump:1 rtab:5 squeeze2:7 cubic0:3 rtb:3,6',
    C2: 'clim:0 gdisc:0 gcont:4 pw:4 hole:5 prod:6 disc:3 mmv:8 ivn:10 maxmin:8 pwq:4 holeab:5 ivt:9,10 lim3:0 denall:3 fgk:7 ivtk:10 ivcount:10 gprod:0,4 xf:6 sq1:6 kpos:4 mm2:8',
    C3: 'dcoef:4 lin:4 gtan:2 gprod:5 dv:4 hlim:8 prod:5 diffab:6 avg:0 dfn:1 avgeq:0,1 xlim:1 coef:4 limprod:1 hlimk:8 x2lim:1 sqlim:1,3 sum10:4 prod3:5 fxy:1 lim26:1,4 f1f1:1 par2:2,4',
    C4: 'crit:5 incr:3 gder:5 groot:7 tan:0 ext:5 roots:7 vel:9 vt:9 tanm:0 tanout:0 inc:3 clmax:6 mvt:2 extab:4 ineq:8 turn:10 rev:10 acc0:9 perp:0 tanmin:0 mvtprod:2 rolle:1 extk:5 ineq4:8 maxminab:6 twopts:7 tanmeet:0 noslope:0 brake:9 pq:9 cone:6 dirk:10',
    C5: 'gint:3 def:6 cubic:6 sym:8 Fdef:5 fromd:0,1 Fp:5 absint:7 join:7 intlim:5 fconst:- antif:0 dint:0 addint:6 fp2:0,1 tanint:0 extf:0 pwint:7 linsq:6 uplim:6 xtf:5 linxf:6 fplim:0 join3:4,7 intdlim:0',
    C6: 'tdir:- dist1:5 signed:0 stop:5 gvel:3,5 garea:0 area1:0 between:1 dist:5 disp:3 parab:2 cubic:0 two:1 posat:4 ret:3,5 eqarea:0 invint:- areak:0 tanarea:1 twoa:1 invarea:1 linex:1 eqcub:0 rettime:4 meet:4 cubic3:0 upthrow:5',
    P1: 'rev:0,1 mail:2 basic:2,4 word:3 rep:2 eqn:5 path:3 zero:2 fruit:4 order:3 mono:4 adj:3 incl:2 two:4 oddeq:5 signal:2',
    P2: 'csum:3 pas:2 coef:1 const:1 sum:4 xy:1 ax:1 nfind:1 sum1:3 prod:1 hockey:5 afind:1 rem:0 atl:3',
    P3: 'card:0 dice:6 draw:0 stat:1 comp:4 union:3 mutex:3 mult:3 nbr:0 diff:6 least:4 demorgan:5 digit:0 prod:0 colors:4',
    P4: 'indp:4 cond:0 indep:4 bayes:3 mult1:2 tbl:1 seq:2 dice:1 indep2:5 trial:6 compl:0 move:6 relay:3',
    P5: 'sumone:0 gpdf:5 gnorm:6 binom:4 lin:3 table:0,1 ex2:2 ex:1 var:2 bnp:4 bpk:4 binlin:3,4 norm:6 binnorm:7 pmfk:0 cut:6 pdfk:5',
    P6: 'xbar:0 phat1:- mean:1 sym:2 z:2 ci:5 phat:6 pci:7 pb:7 nfind:1 xbarp:3 cib:4 nsize:5 urn:1 diffn:3 cicount:4'
  };
  function open(T, sep) {
    var o = {};
    Object.keys(T).forEach(function (u) { T[u].split(' ').forEach(function (s) { var p = s.split(':'); o[u + sep + p[0]] = p[1] === '-' ? [] : p[1].split(',').map(Number); }); });
    return o;
  }
  window.CPICK = { card: open(CARD, '-'), type: open(TYPE, '.') };
})();
