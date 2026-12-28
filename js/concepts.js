// LIMIT 웹판 · 개념 노트
// 단원마다 key(핵심 개념) 와 types(문제 유형별 이름 n · 푸는 방법 how).
// types 의 열쇠는 문제 생성기 id 의 뒷부분이다 (예: 'A1.pow' → A1.types.pow).
window.CONCEPTS = {
  A1: {
    key: [
      '<b>지수법칙</b> a &gt; 0, b &gt; 0 이고 x, y 가 실수일 때 a<sup>x</sup>a<sup>y</sup> = a<sup>x+y</sup>, a<sup>x</sup> ÷ a<sup>y</sup> = a<sup>x−y</sup>, (a<sup>x</sup>)<sup>y</sup> = a<sup>xy</sup>, (ab)<sup>x</sup> = a<sup>x</sup>b<sup>x</sup>',
      '<b>0 과 음의 정수인 지수</b> a ≠ 0 이고 n 이 양의 정수일 때 a<sup>0</sup> = 1, a<sup>−n</sup> = <span class="fr"><span>1</span><span>a<sup>n</sup></span></span>',
      '<b>유리수 지수</b> a &gt; 0 이고 m, n (n ≥ 2) 이 정수일 때 a<sup>m/n</sup> = <sup>n</sup>√(a<sup>m</sup>). 예: 8<sup>2/3</sup> = (2<sup>3</sup>)<sup>2/3</sup> = 2<sup>2</sup> = 4',
      '<b>로그의 정의</b> a<sup>x</sup> = N ⇔ x = log<sub>a</sub> <i>N</i> (단, a &gt; 0, a ≠ 1, <i>N</i> &gt; 0)',
      '<b>로그의 성질</b> a &gt; 0, a ≠ 1, M &gt; 0, N &gt; 0 이고 k 가 실수일 때 log<sub>a</sub> <i>M</i><i>N</i> = log<sub>a</sub> M + log<sub>a</sub> N, log<sub>a</sub> <span class="fr"><span>M</span><span>N</span></span> = log<sub>a</sub> M − log<sub>a</sub> N, log<sub>a</sub> M<sup>k</sup> = k log<sub>a</sub> M',
      '<b>밑의 변환</b> a, c 는 1 이 아닌 양수이고 b &gt; 0 일 때 log<sub>a</sub> b = <span class="fr"><span>log<sub>c</sub> b</span><span>log<sub>c</sub> a</span></span>'
    ],
    types: {
      pow: { n: '유리수 지수 계산', how: ['밑을 소인수의 거듭제곱으로 바꾼다. 예: 25 = 5<sup>2</sup>', '(a<sup>m</sup>)<sup>n</sup> = a<sup>mn</sup> 으로 지수끼리 곱한다.', '남은 거듭제곱을 계산한다.'] },
      logsum: { n: '로그의 덧셈과 뺄셈', how: ['밑이 같은지 확인한다.', '덧셈은 진수의 곱으로, 뺄셈은 진수의 나눗셈으로 하나의 로그로 합친다.', '진수를 밑의 거듭제곱으로 나타내 값을 읽는다.'] },
      recip: { n: 'a<sup>x</sup> + a<sup>−x</sup> 꼴', how: ['주어진 식의 양변을 제곱한다.', '가운데 항은 a<sup>1/2</sup>·a<sup>−1/2</sup> = 1 이므로 2가 된다.', '2를 넘겨 a + a<sup>−1</sup> 을 구한다.'] },
      chg: { n: '밑의 변환', how: ['밑과 진수를 같은 수의 거듭제곱으로 나타낸다.', 'log<sub>a</sub> b = log<sub>c</sub> b / log<sub>c</sub> a 로 바꾼다.', '지수끼리 나눈다.'] },
      rpow: { n: '유리수 지수와 제곱근', how: ['밑을 소인수의 거듭제곱으로 바꾸고 지수끼리 곱한다.', '지수가 분수로 남으면 자연수 부분과 1/2 로 나눈다. 예: 2<sup>5/2</sup> = 2<sup>2</sup> × 2<sup>1/2</sup>', 'a<sup>1/2</sup> = √a 이므로 근호를 써서 답한다. 예: 4√2'] },
      exp: { n: '지수법칙으로 계산하기', how: ['밑이 같은지 확인한다.', '곱셈은 지수의 덧셈, 나눗셈은 지수의 뺄셈으로 바꾼다.', '지수를 통분해 계산한 뒤 거듭제곱의 값을 구한다.'] },
      logdef: { n: '로그의 값 구하기', how: ['구하는 값을 t 라 하면 (밑)<sup>t</sup> = (진수) 이다.', '밑과 진수를 같은 소수의 거듭제곱으로 나타낸다.', '양변의 지수를 비교해 t 를 구한다.'] },
      chain: { n: '밑의 변환으로 로그의 곱 계산하기', how: ['모든 로그를 같은 밑의 로그의 분수 꼴로 바꾼다.', '분모와 분자에서 같은 것을 약분한다.', '남은 로그 하나의 값을 구한다.'] },
      comm: { n: '상용로그의 값 구하기', how: ['진수를 2 와 10 의 거듭제곱의 곱이나 몫으로 나타낸다.', '로그의 성질로 log 2 와 log 10 = 1 의 식으로 바꾼다.', '주어진 log 2 의 값을 넣어 계산한다.'] },
      digits: { n: '자릿수 구하기', how: ['거듭제곱에 상용로그를 취해 n × (주어진 로그 값)을 계산한다.', '그 값의 정수 부분을 m 이라 하면 10<sup>m</sup> ≤ (수) &lt; 10<sup>m+1</sup> 이다.', '따라서 (m + 1)자리의 수다.'] },
      sym2: { n: 'a<sup>2x</sup> 의 값으로 식의 값 구하기', how: ['분모와 분자에 a<sup>x</sup> 을 곱한다.', '모든 항이 a<sup>2x</sup> 의 거듭제곱으로 바뀐다.', '주어진 a<sup>2x</sup> 의 값을 넣어 계산한다.'] }
    }
  },
  A2: {
    key: [
      '<b>지수함수</b> y = a<sup>x</sup> (a &gt; 0, a ≠ 1) 은 a &gt; 1 이면 증가, 0 &lt; a &lt; 1 이면 감소. 점 (0, 1) 을 지나고 점근선은 x축.',
      '<b>로그함수</b> y = log<sub>a</sub> x (a &gt; 0, a ≠ 1) 는 지수함수 y = a<sup>x</sup> 의 역함수. 정의역은 x &gt; 0, 점 (1, 0) 을 지나고 점근선은 y축.',
      '<b>그래프의 평행이동</b> y = a<sup>x − m</sup> + n 의 점근선은 직선 y = n, y = log<sub>a</sub> (x − m) + n 의 점근선은 직선 x = m.',
      '<b>지수에 미지수가 있는 방정식</b> 밑을 같게 만든 뒤 지수를 같다고 놓는다. a<sup>x</sup> = t 로 놓을 때는 t &gt; 0.',
      '<b>지수나 로그의 진수에 미지수가 있는 부등식</b> 밑이 1보다 크면 부등호의 방향이 그대로이고, 0보다 크고 1보다 작으면 방향이 바뀐다.',
      '<b>로그의 진수 조건</b> 진수는 항상 양수. 풀기 전에 먼저 적는다.'
    ],
    types: {
      gexp: { n: '그래프에서 지수함수의 밑 읽기', how: ['그래프가 지나는 점 가운데 좌표가 분명한 점을 고른다.', '그 점의 좌표를 y = a<sup>x</sup> 에 대입한다.', 'a 가 양수임을 써서 a 를 정한다.'] },
      gloga: { n: '그래프에서 로그함수의 밑 읽기', how: ['그래프가 지나는 점 가운데 좌표가 분명한 점을 고른다.', '그 점의 좌표를 y = log<sub>a</sub> x 에 대입하고, 로그의 정의를 써서 지수의 식으로 바꾼다.', 'a &gt; 0, a ≠ 1 임을 써서 a 를 정한다.'] },
      gexpq: { n: '그래프에서 지수함수의 식 정하기', how: ['점근선 y = q 에서 q 를 먼저 읽는다.', '그래프가 지나는 점의 좌표를 식에 대입한다.', '남은 문자를 구한다.'] },
      glog: { n: '그래프에서 로그함수의 식 정하기', how: ['점근선 x = p 에서 p 를 먼저 읽는다.', '그래프가 지나는 점의 좌표를 식에 대입하여 q 를 구한다.', '식이 정해지면 구하려는 x 의 값을 넣는다.'] },
      eq: { n: '지수에 미지수가 있는 방정식', how: ['우변을 좌변과 같은 밑의 거듭제곱으로 바꾼다.', '밑이 같으면 지수가 같다.', 'x 에 대한 일차방정식을 푼다.'] },
      max: { n: '지수함수의 최대·최소', how: ['밑이 1보다 큰지 작은지 본다.', '밑이 1보다 크면 구간의 오른쪽 끝에서 최대, 0보다 크고 1보다 작으면 구간의 왼쪽 끝에서 최대이다.', '그 x 값을 넣어 함숫값을 계산한다.'] },
      ineq: { n: '지수에 미지수가 있는 부등식', how: ['양변의 밑을 1보다 큰 수로 같게 한다. (1/3)<sup>x</sup> = 3<sup>−x</sup>', '밑이 1보다 크므로 지수의 대소가 그대로 유지된다.', '부등식을 풀고, 정수 조건에 맞는 값을 고른다.'] },
      logcnt: { n: '로그의 진수에 미지수가 있는 부등식', how: ['a &gt; 1 일 때, m &lt; log<sub>a</sub> N ≤ k 는 a<sup>m</sup> &lt; N ≤ a<sup>k</sup> 과 같다.', 'x 의 범위로 정리한다.', '범위 안의 정수를 센다. 정수의 개수는 <span class="nbu">(끝 수) − (처음 수) + 1</span> 이다.'] },
      logeq: { n: '로그의 진수에 미지수가 있는 방정식', how: ['로그의 정의를 써서 (진수) = (밑)<sup>(로그의 값)</sup> 으로 바꾼다.', 'x 를 구한다.', '구한 x 에서 진수가 양수인지 확인한다.'] },
      asym: { n: '로그함수의 그래프와 점근선', how: ['y = log<sub>a</sub> (x − m) + n 의 점근선은 직선 x = m 이다.', '지나는 점의 좌표를 식에 넣는다.', '로그의 값을 계산해 n 을 구한다.'] },
      logmax: { n: '로그함수의 최댓값과 최솟값', how: ['밑이 1보다 크면 증가하는 함수, 0보다 크고 1보다 작으면 감소하는 함수이다.', '증가이면 오른쪽 끝에서 최대, 감소이면 왼쪽 끝에서 최대이다.', '그 x 값을 넣어 로그의 값을 계산한다.'] },
      subst: { n: 'a<sup>x</sup> = t 로 놓고 푸는 방정식', how: ['a<sup>x</sup> = t (t &gt; 0) 로 놓아 t 에 대한 이차방정식으로 바꾼다.', '인수분해해 t 의 값을 구한다.', 'a<sup>x</sup> = t 에서 x 를 구한다.'] },
      quadineq: { n: '지수가 이차식인 부등식', how: ['밑을 같게 한 뒤 지수끼리 비교한다.', '밑이 0보다 크고 1보다 작으면 부등호의 방향을 바꾼다.', '이차부등식을 풀어 정수를 센다.'] }
    }
  },
  A3: {
    key: [
      '<b>호도법</b> π 라디안 = 180°. π/6 = 30°, π/4 = 45°, π/3 = 60°, π/2 = 90°',
      '<b>삼각함수의 값</b> 단위원에서 cos 은 x좌표, sin 은 y좌표. sin 30° = 1/2, sin 45° = √2/2, sin 60° = √3/2. cos 은 순서가 거꾸로다.',
      '<b>부호</b> 제1사분면 모두 +, 제2사분면 sin 만 +, 제3사분면 tan 만 +, 제4사분면 cos 만 +',
      '<b>관계식</b> sin<sup>2</sup>θ + cos<sup>2</sup>θ = 1, tan θ = sin θ / cos θ (cos θ ≠ 0)',
      '<b>그래프</b> y = a sin bx + c (a ≠ 0, b ≠ 0) 의 최댓값 |a| + c, 최솟값 −|a| + c, 주기 2π/|b|'
    ],
    types: {
      gamp: { n: '삼각함수의 그래프에서 최댓값과 최솟값 읽기', how: ['그래프의 가장 높은 곳과 가장 낮은 곳의 y좌표를 읽는다.', 'y = a sin x + c 에서 최댓값은 a + c, 최솟값은 −a + c 이다. (a > 0)', '두 식을 연립해 구한다.'] },
      gsin: { n: '삼각함수의 그래프에서 식 정하기', how: ['최댓값 a + c 와 최솟값 −a + c 에서 a 와 c 를 구한다. (a > 0)', '같은 모양이 되풀이되는 간격이 주기이다.', '주기가 2π 를 b 로 나눈 값임을 써서 b 를 구한다. (b > 0)'] },
      gsum: { n: '그래프의 대칭으로 방정식의 해의 합 구하기', how: ['그래프와 직선 y = k 의 교점의 개수가 해의 개수이다.', '이웃한 두 해는 그래프의 대칭축에 대하여 대칭이다.', '대칭인 두 해의 합은 대칭축이 지나는 x좌표의 2배이다.'] },
      val: { n: '삼각함수의 값을 더하고 빼기', how: ['각이 제몇 사분면의 각인지 확인한다.', 'x축과 이루는 예각(30°, 45°, 60°)의 삼각함수의 값을 떠올린다.', '사분면에 맞는 부호를 붙여 더한다.'] },
      mm: { n: '삼각함수의 최대·최소', how: ['−1 ≤ sin, cos ≤ 1 임을 쓴다.', '최댓값 = |계수| + 상수, 최솟값 = −|계수| + 상수', '문제가 묻는 값(합, 곱)을 계산한다.'] },
      sc: { n: 'sin θ + cos θ 가 주어질 때', how: ['양변을 제곱한다.', 'sin<sup>2</sup>θ + cos<sup>2</sup>θ = 1 을 넣으면 1 + 2 sin θ cos θ 가 된다.', 'sin θ cos θ 에 대해 푼다.'] },
      eqsum: { n: '삼각함수가 포함된 방정식의 해의 합', how: ['단위원(또는 그래프)에서 그 값을 갖는 각을 0 ≤ x &lt; 2π 범위에서 모두 찾는다.', 'sin 은 x 와 π − x, cos 은 x 와 2π − x 가 짝이다.', '해를 더해 π 의 몇 배인지 읽는다.'] },
      spv: { n: '삼각함수의 값', how: ['각이 제몇 사분면의 각인지 확인한다.', '그 사분면에서 sin, cos, tan 의 부호를 정한다. 제1사분면은 모두 양수, 제2사분면은 sin 만, 제3사분면은 tan 만, 제4사분면은 cos 만 양수다.', 'x축과 이루는 예각(π/6, π/4, π/3)의 값에 부호를 붙인다.'] },
      sector: { n: '부채꼴의 호의 길이와 넓이', how: ['반지름의 길이가 r, 중심각의 크기가 θ (라디안)인 부채꼴의 호의 길이는 l = rθ 이다.', '넓이는 S = <span class="fr"><span>1</span><span>2</span></span>r<sup>2</sup>θ = <span class="fr"><span>1</span><span>2</span></span>rl 이다.', '아는 두 값을 넣어 나머지를 구한다.'] },
      quad: { n: '사분면과 삼각함수의 값', how: ['sin<sup>2</sup> θ + cos<sup>2</sup> θ = 1 로 나머지 값의 크기를 구한다.', 'θ 가 놓인 사분면으로 부호를 정한다.', 'tan θ = <span class="fr"><span>sin θ</span><span>cos θ</span></span> 로 구한다.'] },
      per: { n: '삼각함수의 주기와 최댓값', how: ['y = a sin bx + c (a ≠ 0, b ≠ 0) 의 주기는 <span class="fr"><span>2π</span><span>|b|</span></span> 이다.', '최댓값은 |a| + c, 최솟값은 −|a| + c 이다.', '두 값을 더한다.'] },
      tanfr: { n: 'tan θ 로 식의 값 구하기', how: ['tan θ 의 값이 있으므로 cos θ ≠ 0 이다. 분모와 분자를 cos θ 로 나눈다.', '<span class="fr"><span>sin θ</span><span>cos θ</span></span> = tan θ 이므로 tan θ 만 남는다.', '주어진 tan θ 의 값을 넣어 계산한다.'] },
      sq: { n: '삼각함수를 t 로 놓고 구하는 최댓값과 최솟값', how: ['sin<sup>2</sup> x + cos<sup>2</sup> x = 1 로 한 종류의 삼각함수만 남긴다.', '그 삼각함수를 t 로 놓는다. 이때 −1 ≤ t ≤ 1 이다.', '이차함수의 꼭짓점과 양 끝 값을 비교한다.'] },
      cnt: { n: '삼각함수가 포함된 방정식의 해의 개수', how: ['삼각함수를 t 로 놓고 이차방정식을 인수분해한다.', '−1 ≤ t ≤ 1 을 벗어나는 값은 버린다.', '남은 값마다 0 ≤ x &lt; 2π 에서 해가 몇 개인지 센다.'] }
    }
  },
  A4: {
    key: [
      '<b>사인법칙</b> 삼각형 ABC 의 외접원의 반지름의 길이를 R 이라 하면 <span class="fr"><span>a</span><span>sin A</span></span> = <span class="fr"><span>b</span><span>sin B</span></span> = <span class="fr"><span>c</span><span>sin C</span></span> = 2R',
      '<b>사인법칙의 변형</b> a = 2R sin A, sin A = <span class="fr"><span>a</span><span>2R</span></span>, a : b : c = sin A : sin B : sin C',
      '<b>코사인법칙</b> 삼각형 ABC 에서 a<sup>2</sup> = b<sup>2</sup> + c<sup>2</sup> − 2bc cos A',
      '<b>코사인법칙의 변형</b> cos A = <span class="fr"><span>b<sup>2</sup> + c<sup>2</sup> − a<sup>2</sup></span><span>2bc</span></span>',
      '<b>삼각형의 넓이</b> S = <span class="fr"><span>1</span><span>2</span></span>bc sin A (A 는 두 변 b, c 의 끼인각)',
      '<b>평행사변형의 넓이</b> 이웃하는 두 변의 길이가 a, b 이고 끼인각의 크기가 θ 이면 ab sin θ',
      '<b>무엇을 쓸까</b> 한 변과 마주 보는 각을 알면 사인법칙. 두 변과 끼인각, 또는 세 변을 알면 코사인법칙.'
    ],
    types: {
      sinr: { n: '사인값의 비로 변의 길이 구하기', how: ['외접원의 반지름의 길이를 R 이라 하면 a = 2R sin A, b = 2R sin B 이다.', '그래서 a : b = sin A : sin B 이다. 변의 길이의 비는 마주 보는 각의 사인값의 비와 같다.', '비례식에 아는 변의 길이를 넣어 푼다.'] },
      R: { n: '사인법칙과 외접원', how: ['외접원의 반지름의 길이를 R 이라 하면 사인법칙에서 <span class="fr"><span>a</span><span>sin A</span></span> = 2R 이다.', '길이를 아는 변과 그 변과 마주 보는 각의 사인값을 넣는다. 예: sin 150° = sin 30° = <span class="fr"><span>1</span><span>2</span></span>', '2R 의 값을 2로 나누어 R 을 구한다.'] },
      cos: { n: '코사인법칙으로 변의 길이 구하기', how: ['두 변의 길이와 그 끼인각의 크기가 주어졌는지 확인한다.', 'a<sup>2</sup> = b<sup>2</sup> + c<sup>2</sup> − 2bc cos A 에 넣는다. A 는 두 변 b, c 의 끼인각이다.', '변의 길이는 양수이므로 양의 제곱근을 구한다.'] },
      cosA: { n: '세 변의 길이로 각의 코사인값 구하기', how: ['구하는 각과 마주 보는 변이 어느 것인지 확인한다.', 'cos A = <span class="fr"><span>b<sup>2</sup> + c<sup>2</sup> − a<sup>2</sup></span><span>2bc</span></span> 에 넣는다. A 와 마주 보는 변 a 의 제곱을 뺀다.', '분모와 분자를 약분한다.'] },
      area: { n: '삼각형의 넓이', how: ['두 변과 그 끼인각을 찾는다.', '삼각형 ABC 의 넓이는 S = <span class="fr"><span>1</span><span>2</span></span>bc sin A 이다. A 는 두 변 b, c 의 끼인각이다.', '끼인각이 둔각이면 sin (180° − A) = sin A 로 사인값을 구한다.'] },
      sinS: { n: '넓이에서 사인값 구하기', how: ['넓이 공식 S = <span class="fr"><span>1</span><span>2</span></span>bc sin A 에 아는 값을 모두 넣는다. A 는 두 변 b, c 의 끼인각이다.', '수끼리 먼저 곱하면 sin A 에 대한 일차방정식이 된다.', '양변을 sin A 앞의 수로 나누고 약분한다. 삼각형의 한 각의 사인값은 0 보다 크고 1 보다 작거나 같다.'] },
      sinb: { n: '사인법칙으로 변의 길이 구하기', how: ['한 변의 길이와 마주 보는 각의 크기, 그리고 구하는 변과 마주 보는 각의 크기를 아는지 확인한다.', '<span class="fr"><span>a</span><span>sin A</span></span> = <span class="fr"><span>b</span><span>sin B</span></span> 에 넣는다.', 'b = <span class="fr"><span>a</span><span>sin A</span></span> × sin B 를 계산한다. 근호가 남으면 그대로 답한다.'] },
      cosr: { n: '코사인법칙, 근호가 남는 경우', how: ['a<sup>2</sup> = b<sup>2</sup> + c<sup>2</sup> − 2bc cos A 에 넣는다. A 는 두 변 b, c 의 끼인각이다.', 'cos 60° = <span class="fr"><span>1</span><span>2</span></span>, cos 120° = −<span class="fr"><span>1</span><span>2</span></span> 을 쓴다.', 'a<sup>2</sup> 의 값이 제곱수가 아니면 양의 제곱근을 근호로 나타낸다. 근호 안의 제곱인 인수는 밖으로 꺼낸다. 예: √12 = 2√3'] },
      aR: { n: '외접원의 지름의 길이와 식의 값', how: ['외접원의 반지름의 길이를 R 이라 하면 a = 2R sin A, b = 2R sin B, c = 2R sin C 이다.', 'a = 12 sin A 처럼 주어지면 sin A 앞의 수가 2R 이다.', 'a, b 가 든 식의 값을 물으면 a, b 를 위의 식으로 바꾸고 약분한다.'] },
      ratio: { n: '사인값의 비와 코사인법칙', how: ['사인법칙에서 a : b : c = sin A : sin B : sin C 이다.', '세 변의 길이를 비에 맞게 k (k &gt; 0) 를 써서 나타낸다.', '코사인법칙에 넣으면 k<sup>2</sup> 이 약분된다.'] },
      sinsum: { n: '사인법칙으로 사인값의 합 구하기', how: ['외접원의 반지름의 길이를 R 이라 하면 sin A = <span class="fr"><span>a</span><span>2R</span></span>, sin B = <span class="fr"><span>b</span><span>2R</span></span>, sin C = <span class="fr"><span>c</span><span>2R</span></span> 이다.', '세 값을 더하면 <span class="fr"><span>a + b + c</span><span>2R</span></span> 이다.', '둘레의 길이와 R 의 값을 넣는다.'] },
      para: { n: '평행사변형의 넓이', how: ['대각선을 그으면 넓이가 같은 두 삼각형으로 나누어진다.', '이웃하는 두 변의 길이가 a, b 이고 끼인각의 크기가 θ 이면 삼각형 1개의 넓이는 <span class="fr"><span>1</span><span>2</span></span>ab sin θ 이다.', '평행사변형의 넓이는 그 2배인 ab sin θ 이다.'] },
      tri3: { n: '세 변의 길이로 넓이 구하기', how: ['코사인법칙으로 한 각의 코사인값을 구한다.', 'sin<sup>2</sup> C = 1 − cos<sup>2</sup> C 에서 sin C 를 구한다. 0° &lt; C &lt; 180° 이므로 sin C &gt; 0 이다.', '넓이 S = <span class="fr"><span>1</span><span>2</span></span>ab sin C 를 계산한다.'] },
      Sa: { n: '넓이에서 변의 길이 구하기', how: ['넓이의 식 S = <span class="fr"><span>1</span><span>2</span></span>bc sin A 에서 sin A 의 값을 구한다.', '예각인지 둔각인지에 따라 A 의 크기를 정한다.', '두 변의 길이와 끼인각의 크기를 알므로 코사인법칙으로 a 를 구한다.'] }
    }
  },
  A5: {
    key: [
      '<b>수열과 일반항</b> 일반항 a<sub>n</sub> 은 제n항을 n 에 대한 식으로 나타낸 것이다. n 자리에는 자연수를 넣는다.',
      '<b>등차수열의 일반항</b> 첫째항이 a, 공차가 d 이면 a<sub>n</sub> = a + (n − 1)d',
      '<b>등차중항</b> 세 수 a, b, c 가 이 순서대로 등차수열을 이루면 2b = a + c',
      '<b>등차수열의 합</b> 첫째항이 a, 제n항이 l 이면 S<sub>n</sub> = <span class="fr"><span>n(a + l)</span><span>2</span></span><br>첫째항이 a, 공차가 d 이면 S<sub>n</sub> = <span class="fr"><span>n{2a + (n − 1)d}</span><span>2</span></span>',
      '<b>합과 일반항</b> 첫째항부터 제n항까지의 합 S<sub>n</sub> 에 대하여 a<sub>1</sub> = S<sub>1</sub>, a<sub>n</sub> = S<sub>n</sub> − S<sub>n−1</sub> (n ≥ 2)',
      '<b>등비수열의 일반항</b> 첫째항이 a, 공비가 r (r ≠ 0) 이면 a<sub>n</sub> = ar<sup>n−1</sup>',
      '<b>등비중항</b> 0 이 아닌 세 수 a, b, c 가 이 순서대로 등비수열을 이루면 b<sup>2</sup> = ac',
      '<b>등비수열의 합</b> 첫째항이 a, 공비가 r (r ≠ 0) 일 때<br>r ≠ 1 이면 S<sub>n</sub> = <span class="fr"><span>a(r<sup>n</sup> − 1)</span><span>r − 1</span></span>, r = 1 이면 S<sub>n</sub> = na'
    ],
    types: {
      ar1: { n: '등차수열의 일반항', how: ['첫째항이 a, 공차가 d 인 등차수열의 일반항은 a<sub>n</sub> = a + (n − 1)d 이다.', '첫째항, 공차, 항의 번호 n 을 넣는다. 공차를 더하는 횟수는 n − 1 이다.'] },
      dfind: { n: '두 항으로 공차 구하기', how: ['공차가 d 인 등차수열에서 a<sub>m</sub> − a<sub>n</sub> = (m − n)d 이다.', '두 항의 차를 구한다.', '번호의 차로 나누면 공차이다.'] },
      ar2: { n: '두 항으로 다른 항 구하기', how: ['두 항의 차를 번호의 차로 나누어 공차를 구한다.', '구하는 항과 가까운 항을 고른다.', '그 항에 (번호의 차) × (공차) 를 더한다.'] },
      sys: { n: '조건 2개로 등차수열 정하기', how: ['첫째항을 a, 공차를 d 로 놓는다. a<sub>n</sub> = a + (n − 1)d 이다.', '두 조건을 a, d 에 대한 식으로 나타내어 연립방정식을 푼다.', '구한 a, d 로 원하는 항을 구한다.'] },
      when: { n: '처음으로 양수 또는 음수가 되는 항', how: ['일반항 a<sub>n</sub> 을 n 에 대한 식으로 나타낸다.', '양수를 찾으면 a<sub>n</sub> &gt; 0, 음수를 찾으면 a<sub>n</sub> &lt; 0 을 푼다. 0 은 양수도 음수도 아니다.', '부등식을 만족시키는 가장 작은 자연수 n 을 구한다.'] },
      mid: { n: '등차중항', how: ['세 수 a, b, c 가 이 순서대로 등차수열을 이루면 2b = a + c 이다.', '가운데 수를 모르면 양 끝 두 수의 합을 2 로 나눈다. b = <span class="fr"><span>a + c</span><span>2</span></span>', '끝의 수를 모르면 가운데 수의 2배에서 다른 끝의 수를 뺀다. c = 2b − a'] },
      sum: { n: '등차수열의 합', how: ['첫째항이 a, 공차가 d 인 등차수열의 첫째항부터 제n항까지의 합은 S<sub>n</sub> = <span class="fr"><span>n{2a + (n − 1)d}</span><span>2</span></span> 이다.', '첫째항, 공차, 항의 개수 n 을 넣는다.', '괄호 안을 먼저 계산하고 n 을 곱한 다음 2로 나눈다.'] },
      Smax: { n: '등차수열의 합의 최댓값', how: ['첫째항이 양수, 공차가 음수이면 양수인 항까지 모두 더했을 때 합이 최대이다.', 'a<sub>n</sub> &gt; 0 을 풀어 제몇 항까지 양수인지 구한다.', '그 항까지의 합을 구한다. 그다음 항이 0 이면 그 항을 더해도 합은 같다.'] },
      Sn2an: { n: '합에서 항 구하기', how: ['수열의 첫째항부터 제n항까지의 합 S<sub>n</sub> 에 대하여 a<sub>n</sub> = S<sub>n</sub> − S<sub>n−1</sub> (n ≥ 2) 이다.', '제m항을 물으면 S<sub>m</sub> 과 S<sub>m−1</sub> 의 값을 구해 뺀다. (m ≥ 2)', '첫째항은 a<sub>1</sub> = S<sub>1</sub> 로 따로 구한다.'] },
      ge1: { n: '등비수열의 일반항', how: ['첫째항이 a, 공비가 r (r ≠ 0) 인 등비수열의 일반항은 a<sub>n</sub> = ar<sup>n−1</sup> 이다.', '첫째항, 공비, 항의 번호 n 을 넣는다. 지수는 n − 1 이다.', '공비가 음수이면 지수가 짝수일 때 r<sup>n−1</sup> 은 양수, 홀수일 때 음수이다.'] },
      ge2: { n: '두 항으로 다른 항 구하기(등비수열)', how: ['공비를 r 라 하면 a<sub>5</sub> = a<sub>2</sub> × r<sup>3</sup> 이다.', '두 항을 나누어 r<sup>3</sup> 의 값을 구한다. 세제곱근 가운데 실수는 하나뿐이므로 r 가 정해진다.', '아는 항에 공비를 번호의 차만큼 곱한다.'] },
      gmid: { n: '등비중항', how: ['0 이 아닌 세 수 a, b, c 가 이 순서대로 등비수열을 이루면 b<sup>2</sup> = ac 이다.', '양옆의 두 수를 아는 자리부터 구한다. 「양수」라는 조건이 있으면 양수만 고른다.', '공비를 구해 나머지 수를 구한다.'] },
      gesum: { n: '등비수열의 합', how: ['첫째항이 a, 공비가 r (r ≠ 0, r ≠ 1) 인 등비수열의 첫째항부터 제n항까지의 합은 S<sub>n</sub> = <span class="fr"><span>a(r<sup>n</sup> − 1)</span><span>r − 1</span></span> 이다.', '첫째항, 공비, 항의 개수 n 을 넣는다. 지수는 항의 개수 n 이다.', '거듭제곱을 먼저 계산한다.'] },
      gsum: { n: '합으로 등비수열 정하기', how: ['제6항까지의 합에서 제3항까지의 합을 빼면 a<sub>4</sub> + a<sub>5</sub> + a<sub>6</sub> 이다.', '공비를 r 라 하면 이 값은 r<sup>3</sup>(a<sub>1</sub> + a<sub>2</sub> + a<sub>3</sub>) 과 같다. 여기서 r 를 구한다.', '첫째항부터 제3항까지의 합에서 첫째항을 구하고, 원하는 항을 구한다.'] }
    }
  },
  A6: {
    key: [
      '<b>합의 기호 Σ</b> 수열 {a<sub>n</sub>} 의 첫째항부터 제n항까지의 합을 다음과 같이 나타낸다.<br>a<sub>1</sub> + a<sub>2</sub> + … + a<sub>n</sub> = Σ<sub>k=1</sub><sup>n</sup> a<sub>k</sub>',
      '<b>Σ 의 성질</b> 두 수열 {a<sub>n</sub>}, {b<sub>n</sub>} 과 상수 c 에 대하여<br>Σ<sub>k=1</sub><sup>n</sup>(a<sub>k</sub> + b<sub>k</sub>) = Σ<sub>k=1</sub><sup>n</sup> a<sub>k</sub> + Σ<sub>k=1</sub><sup>n</sup> b<sub>k</sub><br>Σ<sub>k=1</sub><sup>n</sup>(a<sub>k</sub> − b<sub>k</sub>) = Σ<sub>k=1</sub><sup>n</sup> a<sub>k</sub> − Σ<sub>k=1</sub><sup>n</sup> b<sub>k</sub><br>Σ<sub>k=1</sub><sup>n</sup> ca<sub>k</sub> = cΣ<sub>k=1</sub><sup>n</sup> a<sub>k</sub><br>Σ<sub>k=1</sub><sup>n</sup> c = cn',
      '<b>자연수의 거듭제곱의 합</b> 자연수 n 에 대하여<br>Σ<sub>k=1</sub><sup>n</sup> k = <span class="fr"><span>n(n + 1)</span><span>2</span></span><br>Σ<sub>k=1</sub><sup>n</sup> k<sup>2</sup> = <span class="fr"><span>n(n + 1)(2n + 1)</span><span>6</span></span><br>Σ<sub>k=1</sub><sup>n</sup> k<sup>3</sup> = {<span class="fr"><span>n(n + 1)</span><span>2</span></span>}<sup>2</sup>',
      '<b>1 이 아닌 수부터 시작하는 합</b> 2 ≤ m ≤ n 인 자연수 m, n 에 대하여<br>Σ<sub>k=m</sub><sup>n</sup> a<sub>k</sub> = Σ<sub>k=1</sub><sup>n</sup> a<sub>k</sub> − Σ<sub>k=1</sub><sup>m−1</sup> a<sub>k</sub>',
      '<b>분수 꼴의 합</b> A ≠ 0, B ≠ 0, A ≠ B 일 때<br><span class="fr"><span>1</span><span><i>AB</i></span></span> = <span class="fr"><span>1</span><span>B − A</span></span>(<span class="fr"><span>1</span><span>A</span></span> − <span class="fr"><span>1</span><span>B</span></span>)<br>일반항을 두 분수의 차로 바꾸어 더하면 가운데 항이 모두 지워진다.',
      '<b>합과 일반항</b> S<sub>n</sub> = Σ<sub>k=1</sub><sup>n</sup> a<sub>k</sub> 라 하면 a<sub>1</sub> = S<sub>1</sub>, a<sub>n</sub> = S<sub>n</sub> − S<sub>n−1</sub> (n ≥ 2)'
    ],
    types: {
      sumk: { n: '자연수의 합과 상수의 합', how: ['자연수 n 에 대하여 Σ<sub>k=1</sub><sup>n</sup> k = <span class="fr"><span>n(n + 1)</span><span>2</span></span> 이다. 1 부터 n 까지 더한 값이다.', '상수 c 에 대하여 Σ<sub>k=1</sub><sup>n</sup> c = cn 이다. c 를 n번 더한 값이다.'] },
      two: { n: '두 수열의 합으로 계산하기', how: ['상수 p, q 에 대하여 Σ<sub>k=1</sub><sup>n</sup>(pa<sub>k</sub> + qb<sub>k</sub>) = pΣ<sub>k=1</sub><sup>n</sup> a<sub>k</sub> + qΣ<sub>k=1</sub><sup>n</sup> b<sub>k</sub> 이다.', '항마다 나누고, 곱해진 상수를 앞으로 꺼낸다.', '주어진 두 합의 값을 넣어 계산한다.'] },
      lin: { n: '일차식의 합', how: ['상수 a, b 에 대하여 Σ<sub>k=1</sub><sup>n</sup>(ak + b) = aΣ<sub>k=1</sub><sup>n</sup> k + bn 이다. 상수 b 는 n번 더한다.', 'Σ<sub>k=1</sub><sup>n</sup> k = <span class="fr"><span>n(n + 1)</span><span>2</span></span> 에 n 의 값을 넣어 계산한다.'] },
      prop: { n: 'Σ 의 성질', how: ['상수 p, q 에 대하여 Σ<sub>k=1</sub><sup>n</sup>(pa<sub>k</sub> + q) = pΣ<sub>k=1</sub><sup>n</sup> a<sub>k</sub> + qn 이다.', '주어진 합의 값을 넣는다.', '상수 q 는 항의 개수만큼 더한다.'] },
      sq: { n: '제곱의 합', how: ['항마다 나눈다. 괄호의 제곱이나 곱이 있으면 먼저 전개한다.', '자연수 n 에 대하여 Σ<sub>k=1</sub><sup>n</sup> k<sup>2</sup> = <span class="fr"><span>n(n + 1)(2n + 1)</span><span>6</span></span>, Σ<sub>k=1</sub><sup>n</sup> k = <span class="fr"><span>n(n + 1)</span><span>2</span></span> 이다.', 'n 의 값을 넣고, 분모와 먼저 약분하여 계산한다.'] },
      tele: { n: '분수 꼴의 합', how: ['일반항을 두 분수의 차로 바꾼다. 자연수 k 에 대하여 <span class="fr"><span>1</span><span>k(k + 1)</span></span> = <span class="fr"><span>1</span><span>k</span></span> − <span class="fr"><span>1</span><span>k + 1</span></span>, <span class="fr"><span>2</span><span>(2k − 1)(2k + 1)</span></span> = <span class="nbu"><span class="fr"><span>1</span><span>2k − 1</span></span> − <span class="fr"><span>1</span><span>2k + 1</span></span></span> 이다.', 'k 에 1, 2, 3, … 을 차례로 넣어 쓰면 가운데 항이 모두 지워진다.', '남은 처음 수와 마지막 수로 계산한다.'] },
      from: { n: '1 이 아닌 수부터 시작하는 합', how: ['2 ≤ m ≤ n 일 때 Σ<sub>k=m</sub><sup>n</sup> a<sub>k</sub> = Σ<sub>k=1</sub><sup>n</sup> a<sub>k</sub> − Σ<sub>k=1</sub><sup>m−1</sup> a<sub>k</sub> 이다.', 'k = 1 부터 끝 번호까지의 합을 구한다.', 'k = 1 부터 시작하는 번호보다 1 작은 번호까지의 합을 구해 뺀다.'] },
      cube: { n: '세제곱의 합', how: ['항마다 나눈다.', '자연수 n 에 대하여 Σ<sub>k=1</sub><sup>n</sup> k<sup>3</sup> = {<span class="fr"><span>n(n + 1)</span><span>2</span></span>}<sup>2</sup> 이다. 1 부터 n 까지의 합을 제곱한 값이다.', 'n 의 값을 넣어 계산한다.'] },
      tlog: { n: '로그의 합', how: ['자연수 k 에 대하여 1 + <span class="fr"><span>1</span><span>k</span></span> = <span class="fr"><span>k + 1</span><span>k</span></span> 이다. 진수를 하나의 분수로 나타낸다.', 'a &gt; 0, a ≠ 1, M &gt; 0, N &gt; 0 일 때 log<sub>a</sub> M + log<sub>a</sub> N = log<sub>a</sub> <i>MN</i> 이므로 로그의 합을 진수의 곱의 로그로 나타낸다.', '이웃한 분자와 분모를 약분하면 처음과 마지막 수만 남는다.'] },
      rat: { n: '분모의 유리화와 합', how: ['분모와 분자에 √(k + 1) − √k 를 곱해 분모를 유리화한다. k 가 자연수이므로 분모는 (k + 1) − k = 1 이 된다.', 'k 에 1, 2, 3, … 을 차례로 넣어 쓰면 가운데 항이 모두 지워진다.', '남은 두 수로 계산한다.'] },
      even: { n: '합으로 주어진 수열의 짝수 번째 항의 합', how: ['S<sub>n</sub> = Σ<sub>k=1</sub><sup>n</sup> a<sub>k</sub> 라 하고 a<sub>1</sub> = S<sub>1</sub>, a<sub>n</sub> = S<sub>n</sub> − S<sub>n−1</sub> (n ≥ 2) 로 일반항 a<sub>n</sub> 을 구한다.', 'n 자리에 2k 를 넣어 a<sub>2k</sub> 를 k 에 대한 식으로 나타낸다.', '일차식의 합으로 계산한다.'] }
    }
  },
  A7: {
    key: [
      '<b>수열의 귀납적 정의</b> 첫째항 a<sub>1</sub> 과 두 항 a<sub>n</sub>, a<sub>n+1</sub> 사이의 관계식(n = 1, 2, 3, …)으로 수열을 정한다.',
      '<b>등차수열</b> 모든 자연수 n 에 대하여 <span class="nbu">a<sub>n+1</sub> = a<sub>n</sub> + d</span> 이거나 <span class="nbu">2a<sub>n+1</sub> = a<sub>n</sub> + a<sub>n+2</sub></span>',
      '<b>등비수열</b> 모든 자연수 n 에 대하여 <span class="nbu">a<sub>n+1</sub> = ra<sub>n</sub> (a<sub>1</sub> ≠ 0, r ≠ 0)</span> 이거나, 모든 항이 0 이 아니고 <span class="nbu">a<sub>n+1</sub><sup>2</sup> = a<sub>n</sub>a<sub>n+2</sub></span>',
      '<b>더하는 수가 바뀌는 관계식</b> 모든 자연수 n 에 대하여 <span class="nbu">a<sub>n+1</sub> = a<sub>n</sub> + f(n)</span> 이면, 2 이상인 자연수 m 에 대하여 <span class="nbu">a<sub>m</sub> = a<sub>1</sub> + f(1) + f(2) + … + f(m − 1)</span>',
      '<b>수학적 귀납법</b> 명제 p(n) 이 모든 자연수 n 에 대하여 성립함을 증명하려면 다음 두 가지를 보인다.<br><span class="tx">(i)&nbsp;</span><span class="nbu">n = 1</span> 일 때 p(n) 이 성립한다.<br><span class="tx">(ii)&nbsp;</span><span class="nbu">n = k</span> 일 때 p(n) 이 성립한다고 가정하면, n = k + 1 일 때도 p(n) 이 성립한다.',
      '<b>수열의 합과 일반항</b> 수열 {a<sub>n</sub>} 의 첫째항부터 제n항까지의 합을 S<sub>n</sub> 이라 하면 <span class="nbu">a<sub>1</sub> = S<sub>1</sub></span>, <span class="nbu">a<sub>n+1</sub> = S<sub>n+1</sub> − S<sub>n</sub></span>'
    ],
    types: {
      next: { n: '이웃한 항 구하기', how: ['모든 자연수 n 에 대하여 성립하는 관계식의 n 에 알맞은 수를 넣어, 아는 항과 구하는 항 사이의 식을 만든다.', '다음 항을 물으면 그대로 계산한다.', '앞의 항을 물으면 그 식을 방정식으로 푼다.'] },
      per: { n: '두 값이 번갈아 나오는 수열', how: ['a<sub>2</sub>, a<sub>3</sub> 을 직접 구한다.', '다음 항이 바로 앞의 항 하나로 정해지고 a<sub>3</sub> 이 a<sub>1</sub> 과 같으면 두 값이 번갈아 나온다.', '구하는 항의 번호가 홀수이면 a<sub>1</sub>, 짝수이면 a<sub>2</sub> 와 같다.'] },
      rec1: { n: '관계식에 차례로 넣기', how: ['n = 1 을 넣어 a<sub>2</sub> 를 구한다.', '구한 값을 다시 넣어 다음 항을 구한다.', '묻는 항까지 되풀이한다. a<sub>m</sub> 을 구할 때 마지막에 넣는 수는 m − 1 이다.'] },
      fib: { n: '앞의 두 항을 더하는 수열', how: ['a<sub>n+2</sub> = a<sub>n+1</sub> + a<sub>n</sub> 은 이웃한 두 항을 더하면 그다음 항이 된다는 뜻이다.', 'n = 1 을 넣으면 a<sub>3</sub> = a<sub>2</sub> + a<sub>1</sub> 이다.', '구한 항을 이어서 넣으며 묻는 항까지 차례로 더한다.'] },
      idx: { n: '번호에 따라 달라지는 관계식', how: ['식을 고르는 조건이 번호 n 인지, 항의 값 a<sub>n</sub> 인지 먼저 본다.', 'a<sub>n+1</sub> 을 구할 때 보는 번호는 n 이다. a<sub>2</sub> 를 구할 때는 n = 1 이므로 홀수일 때의 식을 쓴다.', '번호를 하나씩 올리며 묻는 항까지 차례로 구한다.'] },
      rec2: { n: '더하는 수가 바뀌는 관계식', how: ['모든 자연수 n 에 대하여 <span class="nbu">a<sub>n+1</sub> = a<sub>n</sub> + n</span> 이면 n = 1, 2, …, m − 1 (m ≥ 2) 을 넣은 식을 변끼리 더한다.', '<span class="nbu">a<sub>m</sub> = a<sub>1</sub> + {1 + 2 + … + (m − 1)}</span> 에서 중괄호 안의 합은 <span class="fr"><span>(m − 1)m</span><span>2</span></span> 이다.', '첫째항에 그 합을 더한다.'] },
      rec3: { n: '조건에 따라 달라지는 관계식', how: ['a<sub>n</sub> 의 값이 어느 조건에 맞는지 보고 식을 하나 고른다. 번호 n 이 아니라 항의 값을 본다.', '한 항씩 구해 적는다.', '다음 항이 바로 앞의 항 하나로 정해지므로, 같은 값이 다시 나오면 그때부터 되풀이된다.'] },
      arec: { n: '관계식에서 등차·등비수열 알아보기', how: ['모든 자연수 n 에 대하여 <span class="nbu">a<sub>n+1</sub> − a<sub>n</sub> = d</span> 또는 <span class="nbu">2a<sub>n+1</sub> = a<sub>n</sub> + a<sub>n+2</sub></span> 이면 등차수열이다.', '모든 항이 0 이 아닐 때 <span class="nbu">a<sub>n+1</sub> = ra<sub>n</sub></span> 또는 <span class="nbu">a<sub>n+1</sub><sup>2</sup> = a<sub>n</sub>a<sub>n+2</sub></span> 이면 등비수열이다.', '공차나 공비를 구해 일반항에 넣는다.'] },
      nrat: { n: '곱하는 수가 바뀌는 관계식', how: ['모든 자연수 n 에 대하여 성립하는 관계식의 n 에 1, 2, …, m − 1 (m ≥ 2) 을 차례로 넣는다.', '변끼리 모두 곱하면 a<sub>m</sub> 은 a<sub>1</sub> 과 곱한 분수들의 곱이 된다.', '이웃한 분모와 분자를 약분한다.'] },
      ind: { n: '등식의 증명', how: ['n = k 일 때 등식이 성립한다고 가정한다.', 'n = k + 1 일 때의 좌변은 n = k 일 때의 좌변에 (k + 1)번째 항을 더한 것이다.', '좌변의 제n항에 n = k + 1 을 넣어 양변에 더할 식을 구한다.'] },
      ineqp: { n: '부등식의 증명', how: ['n = k 일 때 부등식이 성립한다고 가정하고, 양변에 같은 양수를 곱한다. 양수이므로 부등호의 방향이 그대로다.', '목표한 식은 우변에 n = k + 1 을 넣은 것이다.', '곱해서 나온 우변에서 목표한 식을 뺀 것이 0 보다 큰지 확인한다.'] },
      mult: { n: '배수의 증명', how: ['n = k 일 때의 식을 (어떤 수) × m 으로 놓는다. m 은 자연수다.', '그 식에서 b<sup>k</sup> 을 m 의 식으로 나타낸다.', '<span class="nbu">b<sup>k+1</sup> = b × b<sup>k</sup></span> 에 넣고 다시 (어떤 수) × (자연수) 꼴로 묶는다.'] },
      cyc: { n: '값이 되풀이되는 수열', how: ['앞에서부터 몇 항을 직접 구한다.', '다음 항이 바로 앞의 항 하나로 정해지면 a<sub>1</sub> 이 다시 나올 때, 앞의 두 항으로 정해지면 a<sub>1</sub>, a<sub>2</sub> 가 이 차례로 다시 나올 때 되풀이된다.', '되풀이되는 항의 개수로 구하는 항의 번호를 나눈 나머지를 본다. 나누어떨어지면 묶음의 마지막 항이다.'] },
      Sn: { n: '합과 일반항 사이의 관계식', how: ['n = 1 을 넣고 <span class="nbu">S<sub>1</sub> = a<sub>1</sub></span> 임을 써서 a<sub>1</sub> 을 구한다.', '<span class="nbu">a<sub>n+1</sub> = S<sub>n+1</sub> − S<sub>n</sub></span> (n = 1, 2, 3, …)으로 이웃한 두 항 사이의 관계식을 구한다.', '등비수열이면 첫째항과 공비를 일반항에 넣는다.'] }
    }
  },
  C1: {
    key: [
      '<b>극한값</b> x 가 a 가 아니면서 a 에 한없이 가까워질 때 f(x) 가 한없이 가까워지는 일정한 값. 함숫값 f(a) 와는 별개다.',
      '<b>좌극한과 우극한</b> 둘이 모두 있고 그 값이 같을 때만 극한값이 존재한다.',
      '<b>함수의 극한에 대한 성질</b> 두 극한값이 각각 있을 때 <span class="nbu">합·차·곱의</span> 극한값은 따로 구해 계산한다. 몫은 분모의 극한값이 0 이 아닐 때만.',
      '<b>0/0 꼴</b> 인수분해해서 약분하거나, 근호가 있으면 유리화한다.',
      '<b>∞/∞ 꼴</b> 분모의 최고차항으로 나눈다. 분자, 분모가 다항식이고 차수가 같으면 최고차항의 계수의 비.',
      '<b>∞ − ∞ 꼴</b> 근호가 있으면 유리화해서 ∞/∞ 꼴로 바꾼다. 다항식은 최고차항으로 묶는다.',
      '<b>미정계수</b> 극한값이 존재하고 <span class="nbu">(분모) → 0 이면</span> <span class="nbu">(분자) → 0.</span> 0 이 아닌 극한값이 존재하고 <span class="nbu">(분자) → 0 이면</span> <span class="nbu">(분모) → 0.</span>',
      '<b>극한의 대소 관계</b> a 에 가까운 모든 x 에서 <span class="nbu">f(x) ≤ h(x) ≤ g(x)</span> 이고 x → a 일 때 f(x), g(x) 의 극한값이 α 로 같으면 h(x) 의 극한값도 α 다.'
    ],
    types: {
      glim: { n: '그래프에서 좌극한과 우극한 읽기', how: ['x 가 왼쪽에서 다가갈 때 그래프가 가까워지는 높이가 좌극한이다.', '오른쪽에서 다가갈 때의 높이가 우극한이다.', '속이 찬 점은 함숫값이고, 극한과는 따로 읽는다.'] },
      glim2: { n: '그래프에서 여러 극한값 읽어 계산하기', how: ['각 x 값에서 다가가는 방향을 먼저 확인한다.', '그 방향에서 그래프가 가까워지는 높이를 읽는다.', '읽은 값을 식에 넣어 계산한다.'] },
      sub: { n: '다항함수의 극한', how: ['f(x) 가 다항함수이면 x → a 일 때의 극한값은 함숫값 f(a) 와 같다.', 'x 에 a 를 그대로 대입한다.'] },
      zz: { n: '0/0 꼴 (인수분해)', how: ['x = a 를 대입해서 분자도 분모도 0 임을 확인한다.', '분자를 인수분해한다. 다항식에 a 를 넣어 0 이면 (x − a) 를 인수로 갖는다.', 'x → a 에서 x ≠ a 이므로 (x − a) 로 약분하고, 남은 식에 a 를 대입한다.'] },
      inf: { n: '∞/∞ 꼴', how: ['분자와 분모의 차수를 비교한다.', '차수가 같으면 최고차항의 계수의 비가 극한값이다.', '분모의 차수가 더 크면 0, 분자의 차수가 더 크면 발산한다.'] },
      ab: { n: '극한으로 미정계수 구하기', how: ['극한값이 있고 분모 → 0 이므로 분자 → 0. x 값을 분자에 넣어 식 하나를 얻는다.', '분자를 (x − p)(x + q) 로 인수분해해 약분한다.', '남은 식에 대입한 값이 극한값과 같다는 식으로 a 를 구하고, b 를 구한다.'] },
      rt: { n: '∞ − ∞ 꼴 (유리화)', how: ['분모를 1 로 보고, 부호만 바꾼 식을 위아래에 곱한다.', '분자가 간단해지면 분자·분모를 x 로 나눈다. x → ∞ 이므로 x &gt; 0 으로 본다.', '√(1 + k/x) → 1 이므로 분모는 2 가 된다.'] },
      lr: { n: '좌극한과 우극한', how: ['극한 기호 아래 숫자 뒤의 − 는 작은 쪽에서, + 는 큰 쪽에서 다가간다는 뜻이다.', '좌극한은 x < a 일 때의 식에, 우극한은 x > a 일 때의 식에 a 를 넣는다.', '두 값이 다르면 그 점에서 극한값은 없지만, 좌극한과 우극한은 각각 있다.'] },
      prop: { n: '함수의 극한에 대한 성질로 다른 극한값 구하기', how: ['극한값을 아는 식을 h(x) 로 놓는다.', '구하려는 함수를 f(x) 와 h(x) 로 나타낸다.', '극한값이 각각 있을 때만 합·차·실수배의 극한을 나누어 계산할 수 있다.'] },
      rat0: { n: '0/0 꼴 (유리화)', how: ['대입해서 0/0 임을 확인한다.', '근호가 있는 쪽에 가운데 부호만 바꾼 식을 위아래에 곱한다.', '0 을 만드는 인수를 약분한 뒤 대입한다.'] },
      squeeze: { n: '극한의 대소 관계', how: ['부등식의 각 변을 같은 양수로 나눈다.', '양쪽 끝 식의 극한값을 각각 구한다.', '두 값이 같으면 가운데 식의 극한값도 그 값이다.'] },
      fpoly: { n: '극한 조건으로 다항함수 정하기', how: ['x → ∞ 조건에서 차수와 최고차항의 계수를 읽는다.', 'x → a 조건에서 극한값이 있고 <span class="nbu">분모 → 0 이므로</span> f(a) = 0, 곧 (x − a) 를 인수로 가진다.', '남은 인수를 문자로 놓고 극한값으로 정한다.'] }
    }
  },
  C2: {
    key: [
      '<b>연속의 정의</b> ① 함숫값 f(a) 가 정의되고 <span class="nbu">② 극한값이</span> 존재하고 <span class="nbu">③ 그 값이</span> f(a) 와 같으면 f(x) 는 x = a 에서 연속이다. 하나라도 어긋나면 불연속.',
      '<b>닫힌구간에서 연속</b> 열린구간 (a, b) 에서 연속이고, x = a 에서의 우극한이 f(a), x = b 에서의 좌극한이 f(b) 이면 닫힌구간 [a, b] 에서 연속.',
      '<b>연속함수의 성질</b> f(x), g(x) 가 x = a 에서 연속이면 kf(x) (k 는 상수), f(x) + g(x), f(x) − g(x), f(x)g(x) 도 x = a 에서 연속. 몫은 <span class="nbu">g(a) ≠ 0 일</span> 때만.',
      '<b>다항함수와 유리함수</b> 다항함수는 모든 실수에서, 유리함수는 분모가 0 이 아닌 모든 실수에서 연속.',
      '<b>이어 붙인 함수</b> 경계에서 좌극한, 우극한, 함숫값이 모두 같으면 연속. 양쪽 식이 다항식이면 경계의 x 값을 넣은 두 값이 같을 때다.',
      '<b>구멍 메우기</b> x ≠ a 일 때 f(x) = g(x) 이고 f(a) = k 인 함수는 <span class="nbu">x → a 일</span> 때 g(x) 의 극한값이 k 이면 x = a 에서 연속.',
      '<b>(x − a)f(x) = g(x)</b> f(x) 가 x = a 에서 연속이면 f(a) 는 <span class="nbu">x → a 일</span> 때 <span class="fr"><span>g(x)</span><span>x − a</span></span> 의 극한값. 양변에 x = a 를 넣으면 g(a) = 0.',
      '<b>곱한 함수</b> f(x) 가 x = a 에서 좌극한과 우극한이 다르고 g(x) 는 연속일 때, f(x)g(x) 가 x = a 에서 연속이면 g(a) = 0.',
      '<b>최대·최소 정리</b> f(x) 가 닫힌구간 [a, b] 에서 연속이면 이 구간에서 반드시 최댓값과 최솟값을 갖는다.',
      '<b>사잇값 정리</b> f(x) 가 닫힌구간 [a, b] 에서 연속이고 f(a) ≠ f(b) 이면, f(a) 와 f(b) 사이의 임의의 값 k 에 대하여 f(c) = k 인 c 가 열린구간 (a, b) 에 적어도 하나 존재한다.',
      '<b>방정식의 실근</b> f(x) 가 닫힌구간 [a, b] 에서 연속이고 f(a)f(b) &lt; 0 이면 방정식 f(x) = 0 은 열린구간 (a, b) 에서 적어도 하나의 실근을 갖는다.'
    ],
    types: {
      clim: { n: '연속함수의 극한값', how: ['f(x) 가 x = a 에서 연속이면 x → a 일 때의 극한값은 함숫값 f(a) 와 같다.', '두 함수의 극한값이 각각 있으므로 <span class="nbu">합·차·곱·실수배의</span> 극한은 따로 구해 계산한다.', '함숫값을 넣어 계산한다.'] },
      gdisc: { n: '그래프에서 불연속인 점 찾기', how: ['그래프가 끊어진 x 값을 모두 찾는다.', '극한값이 있어도 함숫값과 다르면 불연속이다.', '좌극한과 우극한, 함숫값이 모두 같은 곳은 연속이므로 빼고, 조건에 맞는 것만 골라 답한다.'] },
      gcont: { n: '그래프로 주어진 함수에 식을 곱해 연속으로 만들기', how: ['f(x) 가 끊어진 x 값을 그래프에서 모두 찾고, 좌극한과 우극한이 서로 다른지 본다.', '곱하는 식은 다항식이라 연속이므로, 끊어진 x 값마다 그 식의 값이 0 이어야 한다.', '그 x 값들을 근으로 갖는 식을 세운다. 그 밖의 x 에서는 저절로 연속이다.'] },
      pw: { n: '이어 붙인 함수의 연속', how: ['양쪽 식이 다항식이면 끊길 수 있는 곳은 경계뿐이다.', '경계의 x 값을 두 식에 각각 넣는다. 좌극한과 우극한, 함숫값이 된다.', '두 값이 같다고 놓고 상수를 구한다.'] },
      hole: { n: '한 점에서의 연속', how: ['연속이면 함숫값 k 가 그 자리의 극한값과 같다.', '분자를 인수분해해 약분한다. x → a 일 때 x ≠ a 이므로 약분할 수 있다.', '남은 식에 a 를 넣은 값이 k 다.'] },
      prod: { n: '(x − a)f(x) 꼴', how: ['x = a 를 넣으면 좌변이 0. 우변도 0 이어야 하므로 상수를 구한다.', 'x ≠ a 일 때 양변을 x − a 로 나누어 f(x) 를 얻는다.', 'f(x) 가 다항함수이면 x = a 에서 연속이므로, f(a) 는 얻은 식의 극한값이다.'] },
      disc: { n: '불연속인 점 찾기', how: ['유리함수는 분모가 0 이 되는 x 에서만 불연속이다. 그 자리에는 함숫값이 없다.', '분모를 인수분해해 0 이 되는 x 를 모두 구한다.', '분자와 약분되더라도 그 점에서는 정의되지 않으므로 불연속이다.'] },
      mmv: { n: '꼭짓점이 보이는 이차함수의 최대·최소', how: ['닫힌구간에서 연속인 함수는 반드시 최댓값과 최솟값을 갖는다.', 'y = a(x − p)<sup>2</sup> + q 의 꼭짓점은 점 (p, q) 이다. p 가 구간에 속하는지 본다.', 'p 가 구간에 속하면 꼭짓점에서의 함숫값 q 와, 꼭짓점에서 더 먼 쪽 끝에서의 함숫값이 최댓값과 최솟값이다.'] },
      ivn: { n: '실근이 있는 구간 찾기', how: ['방정식의 좌변을 f(x) 라 한다. 다항함수이므로 실수 전체의 집합에서 연속이다.', '정수를 차례로 넣어 함숫값의 부호를 본다.', '이웃한 두 정수에서 함숫값의 부호가 서로 다르면 사잇값 정리에 의하여 그 사이에 실근이 있다.'] },
      maxmin: { n: '닫힌구간에서 최대·최소', how: ['닫힌구간에서 연속인 함수는 반드시 최댓값과 최솟값을 갖는다.', '이차함수는 완전제곱식으로 고쳐 꼭짓점이 구간 안에 있는지 본다.', '꼭짓점이 구간 안에 있으면 꼭짓점과 양 끝에서, 밖에 있으면 양 끝에서만 함숫값을 비교한다.'] },
      pwq: { n: '이어 붙인 함수의 연속 (양쪽에 미지수)', how: ['양쪽 식이 다항식이면 끊길 수 있는 곳은 경계뿐이다.', '경계의 x 값을 두 식에 넣은 값이 같다는 식을 세운다.', '미지수를 한쪽으로 모아 푼다.'] },
      holeab: { n: '연속 조건으로 미정계수 구하기', how: ['연속이면 그 자리의 극한값이 존재하고 함숫값과 같다.', '극한값이 존재하고 <span class="nbu">(분모) → 0 이면</span> <span class="nbu">(분자) → 0</span> 이어야 한다. 식 하나를 얻는다.', '분자를 인수분해해 약분한 식의 극한값이 함숫값과 같다는 식으로 나머지를 구한다.'] },
      ivt: { n: '사잇값 정리와 실근', how: ['좌변을 f(x) 로 놓고 닫힌구간에서 연속임을 확인한다.', '구간의 양 끝에서 함숫값의 부호가 서로 다르면 열린구간에 실근이 적어도 하나 있다.', 'x 의 값이 커질 때 f(x) 의 값도 늘 커지면 실근은 많아야 하나다. 그래서 부호 조건을 부등식으로 풀면 오직 하나일 조건이 된다.'] }
    }
  },
  C3: {
    key: [
      '<b>평균변화율</b> x 의 값이 a 에서 b 까지 변할 때 <span class="nbu"><span class="fr"><span>f(b) − f(a)</span><span>b − a</span></span> (a ≠ b).</span> 두 점 (a, f(a)), (b, f(b)) 를 지나는 직선의 기울기.',
      '<b>미분계수</b> f′(a) = lim<sub>h→0</sub> <span class="fr"><span>f(a + h) − f(a)</span><span>h</span></span> = lim<sub>x→a</sub> <span class="fr"><span>f(x) − f(a)</span><span>x − a</span></span>. 이 극한값이 존재할 때 f(x) 는 x = a 에서 <span class="nbu">미분가능</span>하다고 한다.',
      '<b>접선의 기울기</b> f(x) 가 x = a 에서 미분가능할 때, 곡선 y = f(x) 위의 점 (a, f(a)) 에서의 접선의 기울기는 f′(a).',
      '<b>미분가능과 연속</b> f(x) 가 x = a 에서 미분가능하면 x = a 에서 연속. 그 역은 성립하지 않는다. y = |x| 는 x = 0 에서 연속이지만 미분가능하지 않다.',
      '<b>미분법</b> <span class="nbu">n 이 2 이상의</span> 정수일 때 (x<sup>n</sup>)′ = nx<sup>n−1</sup>, (x)′ = 1, <span class="nbu">(상수)′ = 0.</span> f(x), g(x) 가 미분가능할 때 {cf(x)}′ = cf′(x) <span class="nbu">(c 는 상수),</span> {f(x) ± g(x)}′ = f′(x) ± g′(x).',
      '<b>곱의 미분법</b> f(x), g(x) 가 미분가능할 때 {f(x)g(x)}′ = f′(x)g(x) + f(x)g′(x). <span class="nbu">n 이 2 이상의</span> 정수일 때 [{f(x)}<sup>n</sup>]′ = n{f(x)}<sup>n−1</sup>f′(x).',
      '<b>이어 붙인 함수</b> 경계 x = a 에서 연속이고, 왼쪽에서 잰 기울기와 오른쪽에서 잰 기울기가 같으면 x = a 에서 미분가능.',
      '<b>나누어떨어질 조건</b> 다항식 f(x) 가 (x − a)<sup>2</sup> 으로 나누어떨어지는 것은 f(a) = 0 이고 f′(a) = 0 일 때다.',
      '<b>미분계수 꼴의 극한</b> f(x) 가 x = a 에서 <span class="nbu">미분가능할 때</span> lim<sub>h→0</sub> <span class="fr"><span>f(a + ph) − f(a)</span><span>h</span></span> = pf′(a), lim<sub>h→0</sub> <span class="fr"><span>f(a + ph) − f(a − qh)</span><span>h</span></span> = (p + q)f′(a).'
    ],
    types: {
      dcoef: { n: '미분계수로 계수 구하기', how: ['상수 a 를 수처럼 두고 항마다 미분한다. ax 를 미분하면 a, 상수항은 0 이 된다.', 'f′(x) 에 주어진 x 의 값을 넣는다.', '주어진 미분계수와 같다고 놓고 a 를 구한다.'] },
      lin: { n: '합·차·실수배의 미분', how: ['f(x), g(x) 가 미분가능하면 {cf(x)}′ = cf′(x) <span class="nbu">(c 는 상수),</span> {f(x) ± g(x)}′ = f′(x) ± g′(x) 이다.', 'h′(x) 를 f′(x), g′(x) 로 나타낸다.', '주어진 미분계수를 넣어 계산한다.'] },
      gtan: { n: '그래프에서 접선의 기울기로 미분계수 읽기', how: ['미분계수 f′(a) 는 x좌표가 a 인 점에서의 접선의 기울기다.', '접선이 지나는 두 점의 좌표를 모눈에서 읽는다.', 'y 의 값이 변한 양을 x 의 값이 변한 양으로 나눈다.'] },
      gprod: { n: '그래프에서 읽은 값으로 곱의 미분 계산하기', how: ['f(x) 가 미분가능하므로 곱의 미분법을 쓴다. g(x) = xf(x) 이면 <span class="nbu">g′(x) = f(x) + xf′(x)</span> 이다.', '접점의 y좌표에서 함숫값을 읽는다.', '접선의 기울기에서 미분계수를 읽어 넣는다.'] },
      dv: { n: '도함수와 미분계수', how: ['항마다 (x<sup>n</sup>)′ = nx<sup>n−1</sup>, (x)′ = 1, <span class="nbu">(상수)′ = 0</span> 으로 미분한다.', '구한 f′(x) 에 주어진 x 의 값을 넣는다. 먼저 미분하고 그다음에 넣는다.'] },
      hlim: { n: '미분계수의 정의 꼴', how: ['분자에 f(a) 를 빼고 더해 둘로 나눈다.', 'f(x) 가 x = a 에서 미분가능하므로 나눈 것의 극한값이 각각 존재한다. lim<sub>h→0</sub> <span class="fr"><span>f(a + ph) − f(a)</span><span>h</span></span> = pf′(a) 이고, a − qh 쪽은 −qf′(a) 다. 앞의 것에서 뒤의 것을 빼면 (p + q)f′(a) 가 된다.', 'f′(a) 를 구해 곱한다. 다항함수는 모든 실수에서 미분가능하다.'] },
      prod: { n: '곱의 미분', how: ['f(x) = g(x)h(x) 이면 f′(x) = g′(x)h(x) + g(x)h′(x) 다. 다항함수는 미분가능하므로 언제나 쓸 수 있다.', '전개하지 않고 x 의 값을 바로 넣는다.'], note: '이 유형은 곱의 미분법을 익히려고 식을 일부러 곱의 꼴로 두었다. 전개한 다음 미분해도 값은 같다.' },
      diffab: { n: '미분가능하도록 상수 정하기', how: ['미분가능하면 연속이다. 경계의 x 값을 두 식에 넣은 값이 같다.', '양쪽에서 잰 기울기가 같아야 한다. 두 식을 각각 미분하고 경계의 x 값을 넣은 값이 같다.', '두 식을 연립해 a, b 를 구한다.'] },
      avg: { n: '평균변화율', how: ['두 끝에서의 함숫값을 구한다.', '(y 의 값이 변한 양) ÷ (x 의 값이 변한 양) 을 계산한다. 빼는 순서를 위아래 똑같이 맞춘다.', '두 점을 지나는 직선의 기울기와 같다.'] },
      dfn: { n: '정의로 미분계수 구하기', how: ['f(a + h) − f(a) 를 구해 h 의 식으로 정리한다.', '<span class="nbu">h ≠ 0 이므로</span> 분자와 분모를 h 로 나눈다.', '<span class="nbu">h → 0 일</span> 때의 극한값이 f′(a) 이다.'] },
      avgeq: { n: '평균변화율 = 미분계수', how: ['평균변화율을 먼저 구한다.', 'f′(x) 를 구해 f′(c) 를 c 의 식으로 나타낸다.', '둘이 같다고 놓고 c 를 구한다. 두 점을 지나는 직선과 평행한 접선의 접점을 찾는 것과 같다.'] },
      xlim: { n: '미분계수의 정의 꼴 만들기', how: ['분모를 인수분해해 x − a 를 떼어 낸다.', 'f(x) 가 x = a 에서 미분가능하므로 <span class="fr"><span>f(x) − f(a)</span><span>x − a</span></span> 의 극한값이 f′(a) 이다.', '남은 식에는 x = a 를 넣어 곱한다.'] },
      coef: { n: '도함수 조건으로 계수 구하기', how: ['f′(x) 를 구한다.', '주어진 x 의 값을 넣어 식 2개를 세운다.', '연립해서 계수를 구하고 함숫값을 계산한다.'] },
      limprod: { n: '극한에서 f(a), f′(a) 읽기', how: ['x → a 일 때 <span class="nbu">(분모) → 0 이고</span> 극한값이 존재하므로 <span class="nbu">(분자) → 0 이다.</span> 다항함수는 연속이므로 여기서 f(a) 를 얻는다.', '그러면 주어진 극한은 미분계수의 정의 그대로라 그 값이 f′(a) 이다.', '곱의 미분법 {g(x)h(x)}′ = g′(x)h(x) + g(x)h′(x) 에 넣는다.'] }
    }
  },
  C4: {
    key: [
      '<b>접선의 방정식</b> f(x) 가 x = a 에서 미분가능할 때, 곡선 y = f(x) 위의 점 (a, f(a)) 에서의 접선은 <span class="nbu">y − f(a) = f′(a)(x − a).</span>',
      '<b>롤의 정리</b> f(x) 가 닫힌구간 [a, b] 에서 연속이고 열린구간 (a, b) 에서 미분가능할 때, f(a) = f(b) 이면 <span class="nbu">f′(c) = 0 인</span> c 가 열린구간 (a, b) 에 적어도 하나 존재한다.',
      '<b>평균값 정리</b> f(x) 가 닫힌구간 [a, b] 에서 연속이고 열린구간 (a, b) 에서 미분가능하면 <span class="nbu"><span class="fr"><span>f(b) − f(a)</span><span>b − a</span></span> = f′(c) 인</span> c 가 열린구간 (a, b) 에 적어도 하나 존재한다.',
      '<b>증가와 감소</b> f(x) 가 닫힌구간 [a, b] 에서 연속이고 열린구간 (a, b) 에서 미분가능할 때, (a, b) 의 모든 x 에 대하여 f′(x) &gt; 0 이면 [a, b] 에서 증가하고, f′(x) &lt; 0 이면 [a, b] 에서 감소한다.',
      '<b>극값과 미분계수</b> f(x) 가 x = a 에서 미분가능하고 x = a 에서 극값을 가지면 <span class="nbu">f′(a) = 0.</span> 그 역은 성립하지 않는다.',
      '<b>극대와 극소의 판정</b> 미분가능한 함수 f(x) 에 대하여 f′(a) = 0 이고, x = a 의 좌우에서 f′(x) 의 부호가 양에서 음으로 바뀌면 극대, 음에서 양으로 바뀌면 극소.',
      '<b>최댓값과 최솟값</b> f(x) 가 닫힌구간 [a, b] 에서 연속일 때, 열린구간 (a, b) 에서의 극댓값, 극솟값과 f(a), f(b) 가운데 가장 큰 값이 최댓값, 가장 작은 값이 최솟값.',
      '<b>방정식의 실근</b> 방정식 f(x) = k 의 서로 다른 실근의 개수는 y = f(x) 의 그래프와 직선 y = k 의 교점의 개수. 극값을 가지는 삼차함수 f(x) 에서 서로 다른 실근이 3개일 조건은 <span class="nbu">(극솟값) &lt; k &lt; (극댓값).</span>',
      '<b>부등식</b> 어떤 구간에서 부등식 f(x) ≥ 0 이 성립함을 보이려면 그 구간에서 <span class="nbu">(f(x) 의 최솟값) ≥ 0</span> 임을 보인다.',
      '<b>속도와 가속도</b> 수직선 위를 움직이는 점의 시각 t 에서의 위치가 <span class="nbu">x = f(t) 이고</span> f(t), v 가 미분가능할 때, 속도 <span class="nbu">v = <span class="fr"><span>dx</span><span>dt</span></span> = f′(t),</span> 가속도 <span class="nbu">a = <span class="fr"><span>dv</span><span>dt</span></span> = v′(t).</span> 속력은 |v|.',
      '<b>운동 방향</b> v = 0 이고 그 좌우에서 v 의 부호가 바뀌는 시각에 운동 방향이 바뀐다.'
    ],
    types: {
      crit: { n: '도함수의 부호로 극대·극소 찾기', how: ['f′(x) = 0 인 x 의 값을 구한다. 미분가능한 함수는 그런 x 에서만 극값을 가질 수 있다.', '그 좌우에서 f′(x) 의 부호를 본다.', '양에서 음으로 바뀌면 극대, 음에서 양으로 바뀌면 극소다.'] },
      incr: { n: '증가·감소하는 범위', how: ['f′(x) 를 구한다.', 'f′(x) &gt; 0 인 범위에서 증가하고, f′(x) &lt; 0 인 범위에서 감소한다. 다항함수는 연속이므로 <span class="nbu">f′(x) = 0 인</span> 끝점까지 그 범위에 넣는다.', '부등식을 풀어 범위의 끝값을 읽는다.'] },
      gder: { n: '도함수의 그래프에서 극대와 극소 찾기', how: ['y = f′(x) 의 그래프가 x축과 만나는 점을 찾는다. 그 점의 x좌표에서 <span class="nbu">f′(x) = 0 이다.</span>', '그래프가 x축을 위에서 아래로 지나면 f′(x) 의 부호가 양에서 음으로 바뀌므로 극대, 아래에서 위로 지나면 극소다.', 'x축에 닿기만 하고 지나가지 않으면 부호가 바뀌지 않으므로 극값이 아니다.'] },
      groot: { n: '그래프와 직선으로 실근의 개수 세기', how: ['방정식 f(x) = k 의 서로 다른 실근의 개수는 y = f(x) 의 그래프와 직선 y = k 의 교점의 개수다.', '극대인 점과 극소인 점의 y좌표에서 극댓값과 극솟값을 읽는다.', '삼차함수에서 k 가 극솟값과 극댓값 사이에 있으면 교점이 3개, 극값 가운데 하나와 같으면 2개, 그 밖이면 1개다.'] },
      tan: { n: '접선의 방정식', how: ['f′(x) 를 구해 접점의 x좌표 a 를 넣는다. f′(a) 가 접선의 기울기다. 다항함수는 모든 실수에서 미분가능하다.', '접선은 점 (a, f(a)) 를 지나므로 <span class="nbu">y = f′(a)(x − a) + f(a) 다.</span>', 'y절편을 물으면 <span class="nbu">x = 0 을</span> 넣는다.'] },
      ext: { n: '극댓값과 극솟값', how: ['f′(x) = 0 인 x 의 값을 구한다.', '그 좌우에서 f′(x) 의 부호를 본다. 양에서 음으로 바뀌면 극대, 음에서 양으로 바뀌면 극소다.', '그 x 의 값을 f(x) 에 넣어 극댓값과 극솟값을 구하고 뺀다.'] },
      roots: { n: '실근의 개수', how: ['방정식 f(x) = k 의 서로 다른 실근의 개수는 y = f(x) 의 그래프와 직선 y = k 의 교점의 개수다.', 'f′(x) = 0 인 x 를 구해 f(x) 의 극댓값과 극솟값을 구한다.', '삼차함수에서 서로 다른 실근이 3개인 것은 <span class="nbu">(극솟값) &lt; k &lt; (극댓값) 일</span> 때다.', '그 범위에 드는 정수 k 를 센다. 극댓값과 극솟값은 범위에 들지 않는다.'] },
      vel: { n: '가속도가 0 인 순간의 속도', how: ['위치를 t 에 대하여 미분해 속도 v 를, v 를 다시 미분해 가속도 a 를 구한다.', 'a = 0 인 시각 t 를 구한다.', '묻는 것은 속도다. 그 t 의 값을 v 에 넣는다.'] },
      vt: { n: '위치에서 속도·가속도', how: ['위치를 시각 t 에 대하여 미분하면 속도다.', '속도를 t 에 대하여 다시 미분하면 가속도다.', '먼저 미분하고, 그다음에 주어진 시각을 넣는다.'] },
      tanm: { n: '기울기가 주어진 접선', how: ['접점의 x좌표를 t 로 놓는다.', 'f′(t) 가 주어진 기울기와 같다고 놓고 t 를 구한다.', '접점 (t, f(t)) 를 지나고 기울기가 f′(t) 인 직선의 방정식을 쓴다.'] },
      tanout: { n: '곡선 밖의 점에서 그은 접선', how: ['주어진 점은 접점이 아니다. 접점을 (t, f(t)) 로 놓고 접선의 방정식 <span class="nbu">y = f′(t)(x − t) + f(t) 를</span> 세운다.', '이 직선이 주어진 점을 지나므로, 그 점의 좌표를 넣어 t 의 방정식을 얻는다.', 't 의 값마다 접선이 하나씩 나오고, 그 기울기는 f′(t) 다.'] },
      inc: { n: '실수 전체에서 증가할 조건', how: ['삼차함수 f(x) 가 실수 전체의 집합에서 증가하려면 모든 실수 x 에서 <span class="nbu">f′(x) ≥ 0 이어야</span> 한다.', 'f′(x) 는 이차항의 계수가 양수인 이차식이다. 이차방정식 f′(x) = 0 의 판별식을 D 라 할 때, D ≤ 0 이면 언제나 f′(x) ≥ 0 이다.', '부등식을 풀어 조건에 맞는 값을 센다.'], note: 'D = 0 이면 f′(x) = 0 인 x 가 하나뿐이다. 그 점에서만 접선의 기울기가 0 이고 함수는 계속 증가하므로 등호를 넣는다.' },
      clmax: { n: '닫힌구간에서 최댓값·최솟값', how: ['다항함수는 연속이므로 닫힌구간에서 최댓값과 최솟값을 반드시 가진다.', 'f′(x) = 0 인 x 의 값 가운데 구간 안에 있는 것만 고른다.', '그 x 의 값과 구간의 양 끝에서 함숫값을 구한다.', '그 가운데 가장 큰 값이 최댓값, 가장 작은 값이 최솟값이다.'] },
      mvt: { n: '평균값 정리', how: ['f(x) 가 닫힌구간 [a, b] 에서 연속이고 열린구간 (a, b) 에서 미분가능한지 확인한다. 다항함수는 언제나 그렇다.', '구간의 양 끝에 있는 두 점을 지나는 직선의 기울기 <span class="nbu"><span class="fr"><span>f(b) − f(a)</span><span>b − a</span></span> 를</span> 구한다.', 'f′(c) 가 그 값과 같다고 놓고 c 를 구한다.', '열린구간 (a, b) 에 속하는 c 만 답이다.'] },
      extab: { n: '극값 조건으로 함수 정하기', how: ['다항함수는 미분가능하므로 극값을 가지는 x 에서 <span class="nbu">f′(x) = 0 이다.</span>', 'x<sup>3</sup> 의 계수가 1 인 삼차함수가 x = α, x = β 에서 극값을 가지면 <span class="nbu">f′(x) = 3(x − α)(x − β) 다.</span> 전개해 계수를 견준다.', '주어진 극값을 f(x) 에 넣어 상수항을 정한다.'] },
      ineq: { n: '부등식이 항상 성립할 조건', how: ['좌변을 f(x) 로 놓는다. 우변이 0 이 아니면 먼저 한쪽으로 모은다.', '주어진 범위에서 f(x) 의 증가와 감소를 따져 최솟값을 구한다.', '그 범위의 모든 x 에 대하여 <span class="nbu">f(x) ≥ 0 이려면</span> <span class="nbu">(최솟값) ≥ 0 이어야</span> 한다.'] },
      turn: { n: '운동 방향이 바뀌는 순간', how: ['위치를 t 에 대하여 미분한 속도 v 를 인수분해한다.', 'v = 0 이고 그 좌우에서 v 의 부호가 바뀌는 시각을 찾는다. 출발하는 순간인 <span class="nbu">t = 0 은</span> 뺀다.', '속도를 다시 미분한 가속도에 그 시각을 넣는다.'] },
      rev: { n: '운동 방향을 바꾸는 시각', how: ['위치를 t 에 대하여 미분해 속도 v 를 구한다.', '<span class="nbu">t ≥ 0 인</span> 범위에서 v = 0 인 시각을 구한다.', '그 좌우에서 v 의 부호가 바뀌는지 확인한다. 부호가 바뀌는 시각에 운동 방향이 바뀐다.'] },
      acc0: { n: '가속도가 0 이 되는 시각', how: ['위치를 t 에 대하여 미분해 속도 v 를, v 를 다시 미분해 가속도 a 를 구한다.', 'a = 0 을 풀어 시각 t 를 구한다.'] }
    }
  },
  C5: {
    key: [
      '<b>부정적분</b> 함수 F(x) 의 도함수가 f(x) 일 때, 곧 F′(x) = f(x) 일 때 F(x) 를 f(x) 의 부정적분이라 한다. <span class="nbu">∫f(x) dx = F(x) + C</span> <span class="nbu">(C 는 적분상수)</span>',
      '<b>x<sup>n</sup> 의 부정적분</b> n 이 양의 정수일 때 <span class="nbu">∫x<sup>n</sup> dx = <span class="fr"><span>1</span><span>n + 1</span></span>x<sup>n + 1</sup> + C,</span> <span class="nbu">∫1 dx = x + C</span> <span class="nbu">(C 는 적분상수)</span>',
      '<b>실수배, 합, 차</b> 두 함수 f(x), g(x) 의 부정적분이 존재할 때 <span class="nbu">∫kf(x) dx = k∫f(x) dx</span> <span class="nbu">(k 는 0 이 아닌 실수),</span> <span class="nbu">∫{f(x) + g(x)} dx =</span> <span class="nbu">∫f(x) dx + ∫g(x) dx.</span> 차도 같은 방법으로 나눈다.',
      '<b>정적분</b> 닫힌구간 [a, b] 에서 연속인 함수 f(x) 의 그래프와 x축 및 두 직선 x = a, x = b 로 둘러싸인 도형에서 f(x) ≥ 0 인 부분의 넓이를 <i>S</i><sub>1</sub>, f(x) ≤ 0 인 부분의 넓이를 <i>S</i><sub>2</sub> 라 할 때 <span class="nbu"><span class="int">∫<small class="ub">b</small><small class="lb">a</small></span>f(x) dx = <i>S</i><sub>1</sub> − <i>S</i><sub>2</sub></span>',
      '<b>아래끝과 위끝</b> <span class="nbu"><span class="int">∫<small class="ub">a</small><small class="lb">a</small></span>f(x) dx = 0,</span> <span class="nbu"><span class="int">∫<small class="ub">b</small><small class="lb">a</small></span>f(x) dx = −<span class="int">∫<small class="ub">a</small><small class="lb">b</small></span>f(x) dx</span>',
      '<b>적분과 미분의 관계</b> 함수 f(x) 가 닫힌구간 [a, b] 에서 연속일 때 <span class="nbu"><span class="fr"><span>d</span><span>dx</span></span><span class="int">∫<small class="ub">x</small><small class="lb">a</small></span>f(t) dt = f(x)</span> <span class="nbu">(단, a &lt; x &lt; b)</span>',
      '<b>부정적분과 정적분의 관계</b> 닫힌구간 [a, b] 에서 연속인 함수 f(x) 의 한 부정적분을 F(x) 라 할 때 <span class="nbu"><span class="int">∫<small class="ub">b</small><small class="lb">a</small></span>f(x) dx = [F(x)]<sub>a</sub><sup>b</sup> =</span> <span class="nbu">F(b) − F(a)</span>',
      '<b>나누어진 구간</b> 함수 f(x) 가 세 실수 a, b, c 를 포함하는 닫힌구간에서 연속일 때 <span class="nbu"><span class="int">∫<small class="ub">c</small><small class="lb">a</small></span>f(x) dx + <span class="int">∫<small class="ub">b</small><small class="lb">c</small></span>f(x) dx =</span> <span class="nbu"><span class="int">∫<small class="ub">b</small><small class="lb">a</small></span>f(x) dx</span>',
      '<b>대칭인 함수</b> 함수 f(x) 가 닫힌구간 [−a, a] 에서 연속일 때, f(−x) = f(x) 이면 <span class="nbu"><span class="int">∫<small class="ub">a</small><small class="lb">−a</small></span>f(x) dx = 2<span class="int">∫<small class="ub">a</small><small class="lb">0</small></span>f(x) dx</span>, f(−x) = −f(x) 이면 <span class="nbu"><span class="int">∫<small class="ub">a</small><small class="lb">−a</small></span>f(x) dx = 0</span>'
    ],
    types: {
      gint: { n: '그래프에서 넓이로 정적분 읽기', how: ['그래프가 x축과 만나는 점을 찾아 x축 위쪽 부분과 아래쪽 부분으로 나눈다.', '삼각형이나 사다리꼴로 나누어 각 부분의 넓이를 구한다.', 'x축 위쪽 부분의 넓이에서 아래쪽 부분의 넓이를 뺀다.'] },
      def: { n: '정적분의 계산', how: ['다항함수는 연속이므로 부정적분으로 구할 수 있다. 부정적분을 하나 구해 대괄호에 넣는다. 적분상수는 쓰지 않는다.', '위끝을 넣은 값에서 아래끝을 넣은 값을 뺀다. <span class="nbu">[F(x)]<sub>a</sub><sup>b</sup> = F(b) − F(a)</span>'] },
      cubic: { n: '다항함수의 정적분', how: ['항마다 적분한다. n 이 양의 정수일 때 <span class="nbu">∫x<sup>n</sup> dx = <span class="fr"><span>1</span><span>n + 1</span></span>x<sup>n + 1</sup> + C</span> <span class="nbu">(C 는 적분상수)</span>', '부정적분을 하나 대괄호에 넣고, 위끝을 넣은 값에서 아래끝을 넣은 값을 뺀다.', '아래끝을 넣은 값은 통째로 괄호에 넣어 뺀다.'] },
      sym: { n: '대칭 구간의 정적분', how: ['적분 구간이 [−a, a] 꼴인지 확인한다.', '홀수 차수의 항은 그래프가 원점에 대하여 대칭이라 정적분이 0 이다. 지운다.', '짝수 차수의 항과 상수항은 그래프가 y축에 대하여 대칭이다. 0 에서 a 까지 적분해 2배 한다.'] },
      Fdef: { n: '정적분으로 정의된 함수', how: ['양변의 x 에 아래끝을 넣는다. 아래끝과 위끝이 같은 정적분은 0 이므로 상수 a 의 값이 나온다.', '양변을 x 에 대하여 미분한다. 다항함수 f(x) 는 연속이므로 왼쪽은 f(x) 가 된다.', '구한 f(x) 에 값을 넣는다.'] },
      fromd: { n: '도함수에서 함수 구하기', how: ['도함수 f′(x) 를 적분하면 f(x) 가 된다. 적분상수 C 를 꼭 붙인다.', '주어진 함숫값을 넣어 C 의 값을 구한다.', '구한 f(x) 에 값을 넣는다.'] },
      Fp: { n: '위끝이 x 인 정적분의 미분', how: ['아래끝이 상수이고 위끝이 x 인지 확인한다. 적분하는 함수는 다항함수라 연속이다.', 'x 에 대하여 미분하면 적분하던 식의 t 자리에 x 를 넣은 것이 된다. 적분할 필요가 없다.', 'F′(x) 에 주어진 x 의 값을 넣는다.'] },
      absint: { n: '절댓값이 든 정적분', how: ['절댓값 기호 안의 식이 0 이 되는 x 의 값을 찾는다.', '그 값에서 적분 구간을 나누고 절댓값 기호를 없앤다. 안의 식이 음수인 구간에서는 부호를 바꾼다.', '나눈 구간마다 적분해서 더한다.'] },
      join: { n: '적분 구간 잇기', how: ['적분하는 함수가 같은지 확인한다.', '더하는 경우, 앞의 위끝과 뒤의 아래끝이 같으면 하나로 잇는다. <span class="nbu"><span class="int">∫<small class="ub">c</small><small class="lb">a</small></span>f(x) dx + <span class="int">∫<small class="ub">b</small><small class="lb">c</small></span>f(x) dx =</span> <span class="nbu"><span class="int">∫<small class="ub">b</small><small class="lb">a</small></span>f(x) dx</span>', '빼는 경우, 아래끝과 위끝을 바꾸면 부호가 바뀌므로 더하기로 고쳐서 잇는다.', '하나로 정리한 정적분을 계산한다.'] },
      intlim: { n: '정적분이 든 극한', how: ['다항함수 f(t) 의 한 부정적분을 F(t) 라 한다. 곧 F′(t) = f(t) 다.', '정적분을 F(t) 의 함숫값의 차로 쓰면 미분계수의 정의가 보인다. <span class="nbu">lim<sub>h→0</sub> <span class="fr"><span>F(a + h) − F(a)</span><span>h</span></span> = F′(a)</span>', 'F′(a) = f(a) 이므로 f(x) 에 x = a 를 넣는다.'], note: '<span class="nbu">lim<sub>x→a</sub> <span class="fr"><span>F(x) − F(a)</span><span>x − a</span></span> 도</span> F′(a) 다.' },
      fconst: { n: '정적분이 든 등식', how: ['아래끝과 위끝이 모두 상수인 정적분은 하나의 수다. k 로 놓는다.', 'f(x) 를 k 가 든 식으로 나타내고, 그 식을 정적분에 다시 넣는다.', 'k 에 대한 방정식을 풀어 f(x) 를 정하고 값을 넣는다.'] }
    }
  },
  C6: {
    key: [
      '<b>곡선과 x축 사이의 넓이</b> 함수 f(x) 가 닫힌구간 [a, b] 에서 연속일 때, 곡선 y = f(x) 와 x축 및 <span class="nbu">두 직선 x = a, x = b 로</span> 둘러싸인 도형의 넓이는 <span class="nbu"><i>S</i> = <span class="int">∫<small class="ub">b</small><small class="lb">a</small></span>|f(x)| dx</span>',
      '<b>두 곡선 사이의 넓이</b> 두 함수 f(x), g(x) 가 닫힌구간 [a, b] 에서 연속일 때, 두 곡선 y = f(x), y = g(x) 와 <span class="nbu">두 직선 x = a, x = b 로</span> 둘러싸인 도형의 넓이는 <span class="nbu"><i>S</i> = <span class="int">∫<small class="ub">b</small><small class="lb">a</small></span>|f(x) − g(x)| dx</span>',
      '<b>포물선과 x축</b> 곡선 y = ax<sup>2</sup> + bx + c <span class="nbu">(a ≠ 0) 가</span> x축과 <span class="nbu">x = α, β</span> <span class="nbu">(α &lt; β) 에서</span> 만날 때, 둘러싸인 부분의 넓이는 <span class="nbu"><span class="fr"><span>|a|</span><span>6</span></span>(β − α)<sup>3</sup></span> 이다.',
      '<b>위치의 변화량</b> 수직선 위를 움직이는 점 P 의 시각 t 에서의 속도가 v(t) 일 때, 시각 t = a 에서 t = b 까지 위치의 변화량은 <span class="nbu"><span class="int">∫<small class="ub">b</small><small class="lb">a</small></span>v(t) dt</span>',
      '<b>위치</b> 시각 t = a 에서의 위치가 x<sub>0</sub> 이면 시각 t 에서의 위치는 <span class="nbu">x = x<sub>0</sub> + <span class="int">∫<small class="ub">t</small><small class="lb">a</small></span>v(s) ds</span>',
      '<b>움직인 거리</b> 시각 t = a 에서 t = b 까지 움직인 거리는 <span class="nbu"><span class="int">∫<small class="ub">b</small><small class="lb">a</small></span>|v(t)| dt.</span> v(t) 의 부호가 바뀌는 시각에서 구간을 나눈다.'
    ],
    types: {
      tdir: { n: '운동 방향을 바꾸는 시각', how: ['v(t) = 0 인 시각을 구한다.', '그 시각의 좌우에서 v(t) 의 부호가 바뀌는지 확인한다.', '부호가 바뀌는 시각이 운동 방향을 바꾸는 시각이다. 몇 번째로 바꾸는 시각을 묻는지 본다.'], note: 'v(t) = 0 이어도 좌우에서 부호가 바뀌지 않으면 운동 방향은 그대로다.' },
      dist1: { n: '속도가 일차식일 때 움직인 거리', how: ['v(t) = 0 인 시각을 구해 구간을 나눈다.', '속도의 그래프와 t축 사이에 생기는 삼각형의 넓이를 각각 구한다.', '넓이를 모두 더한다. v(t) ≤ 0 인 쪽의 넓이도 더한다.'] },
      signed: { n: '정적분의 값과 넓이', how: ['f(x) ≥ 0 인 구간에서는 정적분의 값이 넓이와 같다.', 'f(x) ≤ 0 인 구간에서는 정적분의 값의 부호를 바꾼 것이 넓이다.', '넓이를 구할 때는 넓이를 모두 더하고, 정적분의 값을 구할 때는 위쪽의 넓이에서 아래쪽의 넓이를 뺀다.'] },
      stop: { n: '운동 방향을 바꿀 때까지 움직인 거리', how: ['v(t) = 0 이고 그 좌우에서 부호가 바뀌는 시각을 구한다.', '출발한 뒤 그 시각까지는 v(t) 의 부호가 바뀌지 않는다.', '그 구간에서 속도를 정적분한다. v(t) ≤ 0 이면 정적분의 값의 부호를 바꾼다.'] },
      gvel: { n: '속도의 그래프에서 위치와 움직인 거리 읽기', how: ['속도의 그래프와 t축 사이의 넓이를 구간별로 구한다. 그래프가 선분으로 이루어져 있으면 삼각형과 사다리꼴로 나눈다.', '위치는 처음 위치에 t축 위쪽의 넓이를 더하고 아래쪽의 넓이를 빼서 구한다.', '움직인 거리는 넓이를 모두 더해 구한다.'] },
      garea: { n: '그래프에서 구간을 읽어 넓이 구하기', how: ['곡선이 x축과 만나는 점의 x좌표 α, β 를 읽는다. 이것이 적분 구간의 끝이다.', '최고차항의 계수가 a 인 이차함수이면 <span class="nbu">f(x) = a(x − α)(x − β)</span> 로 식을 세운다.', '색칠한 부분이 x축 위쪽에 있으면 f(x) 를, 아래쪽에 있으면 −f(x) 를 적분한다.'] },
      area1: { n: '곡선과 x축 사이의 넓이', how: ['주어진 구간에서 곡선이 x축보다 위쪽에 있는지 확인한다.', 'f(x) ≥ 0 이면 그 구간에서 f(x) 를 그대로 정적분한다.'], note: 'f(x) ≤ 0 인 구간이 있으면 그 구간에서는 −f(x) 를 적분한다.' },
      between: { n: '곡선과 직선 사이의 넓이', how: ['두 식을 같다고 놓아 교점의 x좌표 α, β 를 구한다.', '그 사이의 값을 하나 넣어 어느 쪽이 위쪽에 있는지 확인한다.', '(위쪽 식) − (아래쪽 식) 을 α 에서 β 까지 적분한다. 아래쪽 식은 괄호로 묶어서 뺀다.'] },
      dist: { n: '움직인 거리', how: ['v(t) = 0 인 시각을 구한다.', '그 시각의 좌우에서 v(t) 의 부호를 확인하고 구간을 나눈다.', 'v(t) ≥ 0 인 구간에서는 v(t) 를, v(t) ≤ 0 인 구간에서는 −v(t) 를 적분하여 더한다. 이 값이 <span class="nbu"><span class="int">∫<small class="ub">b</small><small class="lb">a</small></span>|v(t)| dt 다.</span>'] },
      disp: { n: '위치의 변화량', how: ['속도를 처음 시각부터 나중 시각까지 그대로 정적분한다. <span class="nbu"><span class="int">∫<small class="ub">b</small><small class="lb">a</small></span>v(t) dt</span>', '절댓값으로 바꾸지 않는다.', '값이 음수이면 음의 방향으로 그만큼 옮겨 갔다는 뜻이다.'] },
      parab: { n: '포물선과 x축 사이의 넓이', how: ['f(x) = 0 을 풀어 곡선이 x축과 만나는 점의 x좌표 α, β 를 구한다.', '그 사이에서 곡선이 x축 위쪽에 있으면 f(x) 를, 아래쪽에 있으면 −f(x) 를 α 에서 β 까지 적분한다.'], note: '이차항의 계수를 a 라 하면 넓이는 <span class="nbu"><span class="fr"><span>|a|</span><span>6</span></span>(β − α)<sup>3</sup></span> 과 같다. 구한 값을 검산할 때 쓴다.' },
      cubic: { n: '삼차함수와 x축 사이의 넓이', how: ['식을 인수분해하여 곡선이 x축과 만나는 점의 x좌표를 모두 구한다.', '이웃한 두 점 사이에서 f(x) 의 부호를 확인한다.', 'f(x) ≥ 0 인 구간에서는 f(x) 를, f(x) ≤ 0 인 구간에서는 −f(x) 를 적분하여 더한다.'], note: '그래프가 원점에 대하여 대칭이면 한쪽의 넓이를 구해 2배 한다.' },
      two: { n: '두 곡선 사이의 넓이', how: ['두 식을 같다고 놓아 교점의 x좌표를 구한다.', '교점 사이에서 어느 곡선이 위쪽에 있는지 확인한다.', '(위쪽 식) − (아래쪽 식) 을 교점 사이에서 적분한다.'], note: '두 곡선이 x축보다 아래쪽에 있어도 방법은 같다.' },
      posat: { n: '속도에서 위치 구하기', how: ['속도를 처음 시각부터 구하려는 시각까지 정적분한다. 이 값이 위치의 변화량이다.', '처음 위치에 위치의 변화량을 더한다. <span class="nbu">x = x<sub>0</sub> + <span class="int">∫<small class="ub">t</small><small class="lb">a</small></span>v(s) ds</span>', '원점을 출발했다면 처음 위치는 0 이다.'] },
      ret: { n: '되돌아올 때까지 움직인 거리', how: ['돌아오는 시각을 b <span class="nbu">(b &gt; 0) 라</span> 하면 위치의 변화량이 0 이다. <span class="nbu"><span class="int">∫<small class="ub">b</small><small class="lb">0</small></span>v(t) dt = 0</span> 을 풀어 b 의 값을 구한다.', 'v(t) = 0 을 풀어 운동 방향을 바꾸는 시각을 구한다.', '운동 방향을 한 번만 바꾸면 간 거리와 되돌아온 거리가 같다. 간 거리를 구해 2배 한다.'] },
      eqarea: { n: '두 넓이가 같을 조건', how: ['곡선이 x축과 만나는 점을 구해 위쪽 부분과 아래쪽 부분을 확인한다.', '두 넓이가 같으면 두 부분을 잇는 구간에서의 정적분이 0 이다. <span class="nbu"><span class="int">∫<small class="ub">k</small><small class="lb">0</small></span>f(x) dx = 0</span>', 'k 에 대한 방정식을 풀고, 주어진 범위에 맞는 값을 고른다.'] }
    }
  },
  P1: {
    key: [
      '<b>순열</b> 서로 다른 n개에서 r개를 택하여 일렬로 나열하는 순열의 수는 <span class="nbu"><sub>n</sub>P<sub>r</sub> = n(n − 1)…(n − r + 1)</span> <span class="nbu">(단, 0 &lt; r ≤ n)</span> 이고, <span class="nbu"><sub>n</sub>P<sub>n</sub> = n!</span> 이다.',
      '<b>조합</b> 서로 다른 n개에서 순서를 생각하지 않고 r개를 택하는 조합의 수는 <span class="nbu"><sub>n</sub>C<sub>r</sub> = <span class="fr"><span><sub>n</sub>P<sub>r</sub></span><span>r!</span></span> = <span class="fr"><span>n!</span><span>r!(n − r)!</span></span></span> <span class="nbu">(단, 0 ≤ r ≤ n)</span> 이고, <span class="nbu"><sub>n</sub>C<sub>r</sub> = <sub>n</sub>C<sub>n−r</sub></span> 이다.',
      '<b>중복순열</b> 서로 다른 n개에서 중복을 허용하여 r개를 택해 일렬로 나열하는 순열의 수는 <span class="nbu"><sub>n</sub>Π<sub>r</sub> = n<sup>r</sup></span>',
      '<b>같은 것이 있는 순열</b> n개 가운데 같은 것이 각각 <span class="nbu">p개, q개, …, r개</span> 있을 때, n개를 모두 일렬로 나열하는 순열의 수는 <span class="nbu"><span class="fr"><span>n!</span><span>p! q! … r!</span></span></span> <span class="nbu">(단, p + q + … + r = n)</span>',
      '<b>중복조합</b> 서로 다른 n개에서 중복을 허용하여 r개를 택하는 조합의 수는 <span class="nbu"><sub>n</sub>H<sub>r</sub> = <sub>n+r−1</sub>C<sub>r</sub></span>',
      '<b>방정식의 해의 개수</b> 자연수 r 에 대하여 방정식 <span class="nbu">x + y + z = r 의</span> 음이 아닌 정수인 해의 개수는 <span class="nbu"><sub>3</sub>H<sub>r</sub></span> 이고, 자연수인 해의 개수는 <span class="nbu"><sub>3</sub>H<sub>r−3</sub></span> <span class="nbu">(단, r ≥ 3)</span> 이다.'
    ],
    types: {
      rev: { n: '기호의 뜻으로 n, r 구하기', how: ['중복순열은 <span class="nbu"><sub>n</sub>Π<sub>r</sub> = n<sup>r</sup></span> 으로, 중복조합은 <span class="nbu"><sub>n</sub>H<sub>r</sub> = <sub>n+r−1</sub>C<sub>r</sub></span> 로 고쳐 쓴다.', '중복순열이면 주어진 수를 n 의 거듭제곱 또는 어떤 자연수의 r제곱으로 나타내고, 중복조합이면 조합끼리 아래 첨자를 비교한다.', '구한 값이 문제의 조건(자연수 등)에 맞는지 확인한다.'] },
      mail: { n: '중복순열로 세는 상황', how: ['고르는 일을 몇 번 하는지 센다. 이것이 r 이다. 편지를 넣을 때는 편지가, 문제에 답할 때는 문제가 고르는 쪽이다.', '한 번 고를 때의 가짓수를 센다. 이것이 n 이다. 앞에서 고른 것을 다시 골라도 되는지 확인한다.', '<span class="nbu"><sub>n</sub>Π<sub>r</sub> = n<sup>r</sup></span> 으로 구한다.'], note: '고르는 쪽이 빠짐없이 하나씩 고르고, 골라지는 쪽은 여러 번 뽑혀도 되고 안 뽑혀도 된다.' },
      basic: { n: '중복순열의 수와 중복조합의 수', how: ['<span class="nbu"><sub>n</sub>Π<sub>r</sub></span> 은 서로 다른 n개에서 r개를 택하는 중복순열의 수, <span class="nbu"><sub>n</sub>H<sub>r</sub></span> 은 서로 다른 n개에서 r개를 택하는 중복조합의 수이다.', '<span class="nbu"><sub>n</sub>Π<sub>r</sub> = n<sup>r</sup></span> 이므로 n 을 r번 곱한다.', '<span class="nbu"><sub>n</sub>H<sub>r</sub> = <sub>n+r−1</sub>C<sub>r</sub></span> 로 고쳐 쓴다.', '조합의 수는 <span class="nbu"><sub>n</sub>C<sub>r</sub> = <span class="fr"><span><sub>n</sub>P<sub>r</sub></span><span>r!</span></span></span> 로 계산한다. r 이 크면 <span class="nbu"><sub>n</sub>C<sub>r</sub> = <sub>n</sub>C<sub>n−r</sub></span> 로 바꾼다.'] },
      word: { n: '같은 것이 있는 순열', how: ['나열할 문자가 모두 몇 개인지 센다. 이것이 n 이다.', '같은 문자가 각각 몇 개씩 있는지 센다.', '같은 것이 각각 <span class="nbu">p개, q개, …, r개이면</span> <span class="nbu"><span class="fr"><span>n!</span><span>p! q! … r!</span></span></span> 이다. 하나뿐인 문자는 1! = 1 이므로 쓰지 않아도 된다.'] },
      rep: { n: '중복순열', how: ['채워야 하는 자리(함수의 개수이면 정의역의 원소)가 몇 개인지 센다. 이것이 r 이다.', '자리마다 올 수 있는 것(함수의 개수이면 공역의 원소)이 몇 가지인지 센다. 이것이 n 이다.', '같은 것이 다시 와도 되므로 <span class="nbu"><sub>n</sub>Π<sub>r</sub> = n<sup>r</sup></span> 이다.'], note: '자연수를 만들 때 숫자 0 이 있으면 맨 앞자리를 따로 센다.' },
      eqn: { n: '방정식의 정수인 해의 개수', how: ['문자가 가질 수 있는 가장 작은 값을 확인한다. 음이 아닌 정수이면 0, 자연수이면 1 이다.', '해가 음이 아닌 정수이면 <span class="nbu">x + y + z = r 의</span> 해의 개수는 <span class="nbu"><sub>3</sub>H<sub>r</sub> = <sub>r+2</sub>C<sub>r</sub> = <sub>r+2</sub>C<sub>2</sub></span> 이다.', '해가 자연수이면 <span class="nbu">x = a + 1, y = b + 1, z = c + 1</span> 로 놓아 <span class="nbu">a + b + c = r − 3</span> 의 음이 아닌 정수인 해의 개수 <span class="nbu"><sub>3</sub>H<sub>r−3</sub></span> 을 구한다. <span class="nbu">(단, r ≥ 3)</span>'] },
      path: { n: '최단 거리로 가는 경우의 수', how: ['오른쪽으로 한 칸 가는 것을 a, 위쪽으로 한 칸 가는 것을 b 로 나타낸다.', '오른쪽으로 m칸, 위쪽으로 n칸 가는 최단 경로는 a 를 m개, b 를 n개 일렬로 나열하는 것과 같다.', '같은 것이 있는 순열의 수 <span class="nbu"><span class="fr"><span>(m + n)!</span><span>m! n!</span></span></span> 을 구한다.'], note: '어떤 지점을 지나야 하면 그 지점까지의 수와 그 지점부터의 수를 곱한다.' },
      zero: { n: '0 이 들어 있는 숫자로 자연수 만들기', how: ['맨 앞자리에는 0 이 올 수 없다. 0 을 뺀 가짓수를 센다.', '나머지 자리에는 0 도 올 수 있다. 중복을 허락하면 나머지 자리의 경우의 수는 중복순열의 수이다.', '두 경우의 수를 곱한다.'] },
      fruit: { n: '중복조합으로 고르기·나누어 주기', how: ['같은 종류의 물건을 나누어 주거나, 순서를 생각하지 않고 같은 것을 다시 골라도 되면 중복조합이다.', '서로 다른 것(과일의 종류, 받는 학생)의 수가 n, 고르는 개수<span class="nbu">(나누어 줄 물건의 수)가</span> r 이다. <span class="nbu"><sub>n</sub>H<sub>r</sub> = <sub>n+r−1</sub>C<sub>r</sub></span>', '모두 적어도 하나씩 받아야 하면 먼저 하나씩 나누어 주고, 남은 것으로 센다.'] },
      order: { n: '순서가 정해진 나열', how: ['순서가 정해진 것들을 모두 같은 문자 <span class="up">X</span> 로 바꾼다.', '같은 것이 있는 순열의 수를 구한다.', '<span class="up">X</span> 의 자리에 앞에서부터 정해진 순서대로 넣는 방법은 1가지뿐이므로, 구한 수가 그대로 답이다.'] },
      mono: { n: '크기 조건이 있는 함수의 개수', how: ['공역에서 함숫값으로 쓸 수를 고른다. 고른 수를 크기 순서대로 놓는 방법은 1가지뿐이다.', '<span class="nbu">f(1) &lt; f(2) &lt; f(3)</span> 처럼 등호가 없으면 서로 다른 수를 골라야 하므로 조합이다.', '<span class="nbu">f(1) ≤ f(2) ≤ f(3)</span> 처럼 등호가 있으면 같은 수를 다시 골라도 되므로 중복조합이다.'] },
      adj: { n: '같은 것이 있는 순열에서 이웃하기', how: ['이웃해야 하는 문자들을 묶어 한 문자로 본다.', '묶음을 한 문자로 센 전체 개수로 같은 것이 있는 순열의 수를 구한다.', '묶음 안의 문자가 서로 같으면 자리를 바꾸어도 같은 나열이므로 더 곱하지 않는다.'], note: '묶음 안의 문자가 서로 다르면 묶음 안에서 자리를 바꾸는 경우의 수를 곱한다.' }
    }
  },
  P2: {
    key: [
      '<b>이항정리</b> 자연수 n 에 대하여 <span class="nbu">(a + b)<sup>n</sup> = <span class="sig">Σ<small class="ub">n</small><small class="lb">r = 0</small></span><sub>n</sub>C<sub>r</sub>a<sup>n−r</sup>b<sup>r</sup></span> 이다. <span class="nbu"><sub>n</sub>C<sub>r</sub>a<sup>n−r</sup>b<sup>r</sup> 을</span> 일반항, <span class="nbu"><sub>n</sub>C<sub>0</sub>, <sub>n</sub>C<sub>1</sub>, …, <sub>n</sub>C<sub>n</sub> 을</span> 이항계수라고 한다.',
      '<b>계수 찾기</b> 일반항에서 문자의 지수를 r 의 식으로 나타내고, 구하는 차수가 되는 r 을 정해 계수를 계산한다. r 은 0 이상 n 이하의 정수이다.',
      '<b>파스칼의 삼각형</b> 각 단계에서 양 끝의 수는 1 이고, 수의 배열은 좌우 대칭이다. 이웃하는 두 수의 합은 그 두 수의 아래쪽 중앙에 있는 수와 같다. <span class="nbu"><sub>n−1</sub>C<sub>r−1</sub> + <sub>n−1</sub>C<sub>r</sub> = <sub>n</sub>C<sub>r</sub></span> <span class="nbu">(단, 1 ≤ r &lt; n)</span>',
      '<b>이항계수의 합</b> 자연수 n 에 대하여 <span class="nbu"><sub>n</sub>C<sub>0</sub> + <sub>n</sub>C<sub>1</sub> + … + <sub>n</sub>C<sub>n</sub> = 2<sup>n</sup></span>',
      '<b>하나 걸러 더한 합</b> 자연수 n 에 대하여 <span class="nbu"><sub>n</sub>C<sub>0</sub> + <sub>n</sub>C<sub>2</sub> + <sub>n</sub>C<sub>4</sub> + … =</span> <span class="nbu"><sub>n</sub>C<sub>1</sub> + <sub>n</sub>C<sub>3</sub> + <sub>n</sub>C<sub>5</sub> + … = 2<sup>n−1</sup></span>',
      '<b>비스듬히 더한 합</b> r ≤ n 인 두 자연수 <span class="nbu">r, n 에</span> 대하여 <span class="nbu"><sub>r</sub>C<sub>r</sub> + <sub>r+1</sub>C<sub>r</sub> + … + <sub>n</sub>C<sub>r</sub> = <sub>n+1</sub>C<sub>r+1</sub></span>'
    ],
    types: {
      csum: { n: '이항계수를 모두 더한 값', how: ['(1 + x)<sup>n</sup> 의 전개식에 x = 1 을 넣으면 <span class="nbu"><sub>n</sub>C<sub>0</sub> + <sub>n</sub>C<sub>1</sub> + … + <sub>n</sub>C<sub>n</sub> = 2<sup>n</sup></span> 이다.', '뒤의 첨자가 0 부터 n 까지 빠짐없이 있는지 확인한다.', '합이 주어지면 2 의 거듭제곱으로 나타내어 n 을 구한다.'] },
      pas: { n: '파스칼의 삼각형의 성질', how: ['앞의 첨자가 같고 뒤의 첨자가 1 차이 나는 두 조합은 파스칼의 삼각형에서 이웃하는 두 수이다.', '이웃하는 두 수의 합은 그 두 수의 아래쪽 중앙에 있는 수와 같다. <span class="nbu"><sub>n</sub>C<sub>r</sub> + <sub>n</sub>C<sub>r+1</sub> = <sub>n+1</sub>C<sub>r+1</sub></span>', '앞의 첨자는 1 커지고, 뒤의 첨자는 둘 가운데 큰 쪽이다.'], note: '모양이 다르면 <span class="nbu"><sub>n</sub>C<sub>r</sub> = <sub>n</sub>C<sub>n−r</sub></span> 로 고쳐 이웃하는 두 수로 만든다.' },
      coef: { n: '전개식의 계수', how: ['일반항 <span class="nbu"><sub>n</sub>C<sub>r</sub>a<sup>n−r</sup>b<sup>r</sup> 을</span> 쓴다. a, b 자리에는 부호까지 넣는다.', 'x 의 지수가 구하는 차수와 같아지는 r 을 정한다.', '조합의 수와 수의 거듭제곱을 곱한다.'], note: '음수를 홀수 번 곱하면 계수가 음수가 된다.' },
      const: { n: '상수항', how: ['<span class="nbu"><span class="fr"><span>1</span><span>x</span></span> = x<sup>−1</sup></span> 로 보고 일반항에서 x 의 지수를 구한다. <span class="nbu">(x + <span class="fr"><span>a</span><span>x</span></span>)<sup>n</sup> 이면</span> x 의 지수는 n − 2r 이다. <span class="nbu">(단, x ≠ 0, a ≠ 0)</span>', 'x 의 지수를 0 으로 놓고 r 을 구한다. 0 이상 n 이하의 정수가 아니면 상수항은 없다.', '조합의 수와 앞에 있는 수의 거듭제곱을 부호까지 곱한다.'] },
      sum: { n: '이항계수의 합 (하나 걸러 더하기, 2<sup>k</sup> 을 곱해 더하기)', how: ['뒤의 첨자가 0, 2, 4, … 또는 1, 3, 5, … 로 하나 걸러 빠짐없이 있으면 전체의 절반인 2<sup>n−1</sup> 이다.', '<span class="nbu"><sub>n</sub>C<sub>k</sub> × 2<sup>k</sup> 을</span> k = 0 부터 n 까지 더하면 이항정리에서 a = 1, b = 2 인 꼴이므로 <span class="nbu">(1 + 2)<sup>n</sup> = 3<sup>n</sup></span> 이다.', 'n 의 값을 넣어 거듭제곱을 계산한다.'], note: 'n 은 자연수이다. (1 + x)<sup>n</sup> 의 전개식에 x = −1 을 넣으면 하나 걸러 더한 두 합이 같다는 것을 알 수 있다.' },
      xy: { n: '(x + cy)<sup>n</sup> 의 전개식에서 계수', how: ['일반항 <span class="nbu"><sub>n</sub>C<sub>r</sub>x<sup>n−r</sup>(cy)<sup>r</sup> 을</span> 쓴다.', 'y 의 지수를 보고 r 을 정한다. 이때 x 의 지수도 맞는지 확인한다.', 'y 앞의 수도 r제곱이 되므로 계수는 <span class="nbu"><sub>n</sub>C<sub>r</sub> × c<sup>r</sup> 이다.</span>'] },
      ax: { n: '(ax + b)<sup>n</sup> 의 전개식에서 계수', how: ['일반항 <span class="nbu"><sub>n</sub>C<sub>r</sub>(ax)<sup>n−r</sup>b<sup>r</sup> 을</span> 쓴다. ax 를 통째로 거듭제곱한다.', 'x 의 지수 n − r 이 구하는 차수가 되는 r 을 정한다.', '조합의 수, a 의 거듭제곱, b 의 거듭제곱을 모두 곱한다.'] },
      nfind: { n: '계수 조건으로 n 구하기', how: ['구하는 항의 계수를 n 의 식으로 쓴다. <span class="nbu">(1 + x)<sup>n</sup> 에서</span> x<sup>r</sup> 의 계수는 <span class="nbu"><sub>n</sub>C<sub>r</sub> 이다.</span>', '<span class="nbu"><sub>n</sub>C<sub>2</sub> = <span class="fr"><span>n(n − 1)</span><span>2</span></span></span> 로 바꾼다. <span class="nbu">(단, n ≥ 2)</span>', 'n(n − 1) 의 값을 이웃한 두 자연수의 곱으로 나타낸다. 큰 쪽이 n 이다.'], note: 'x 앞에 수가 있으면 그 수의 거듭제곱도 곱한다.' },
      sum1: { n: '이항계수의 합 (일부 항 제외)', how: ['빠진 항이 없다면 합은 2<sup>n</sup> 이다.', '첨자가 0 부터 시작하는지, n 까지 있는지 보고 빠진 항을 찾는다. <span class="nbu"><sub>n</sub>C<sub>0</sub> = <sub>n</sub>C<sub>n</sub> = 1</span> 이다.', '2<sup>n</sup> 에서 빠진 항을 뺀다.'] },
      prod: { n: '두 식의 곱의 전개식에서 계수', how: ['앞의 식의 항마다, 곱해서 구하는 차수가 되는 뒤의 식의 항을 찾는다.', '거듭제곱 꼴인 식에서 필요한 항의 계수만 일반항으로 구한다.', '짝마다 계수를 곱해서 모두 더한다.'] },
      hockey: { n: '파스칼의 삼각형으로 합 구하기', how: ['뒤의 첨자가 모두 같고 <span class="nbu"><sub>r</sub>C<sub>r</sub> = 1 부터</span> 이어진 합인지 확인한다.', '첫 항 <span class="nbu"><sub>r</sub>C<sub>r</sub> 을</span> 값이 같은 <span class="nbu"><sub>r+1</sub>C<sub>r+1</sub> 로</span> 바꾸고, 이웃하는 두 수의 합은 그 두 수의 아래쪽 중앙에 있는 수와 같다는 것을 써서 앞에서부터 차례로 더한다.', '끝까지 더하면 <span class="nbu"><sub>n+1</sub>C<sub>r+1</sub> 이</span> 남는다.'], note: '중간부터 시작하면 앞에서 빠진 항을 빼 준다.' }
    }
  },
  P3: {
    key: [
      '<b>수학적 확률</b> 표본공간이 S 인 어떤 시행에서 각 근원사건이 일어날 가능성이 모두 같을 때, 사건 A 의 확률은 <span class="nbu">P(A) = <span class="fr"><span>n(A)</span><span>n(S)</span></span></span> 이다.',
      '<b>통계적 확률</b> 같은 시행을 n번 되풀이하여 사건 A 가 r<sub>n</sub>번 일어날 때, n 이 충분히 크면 상대도수 <span class="nbu"><span class="fr"><span>r<sub>n</sub></span><span>n</span></span> 을</span> 사건 A 의 확률로 쓴다.',
      '<b>확률의 기본 성질</b> 표본공간이 S 인 시행에서 임의의 사건 A 에 대하여 <span class="nbu">0 ≤ P(A) ≤ 1</span> 이고, <span class="nbu">P(S) = 1,</span> <span class="nbu">P(∅) = 0 이다.</span>',
      '<b>확률의 덧셈정리</b> 두 사건 A, B 에 대하여 <span class="nbu">P(A ∪ B) = P(A) + P(B) − P(A ∩ B)</span> 이다. 특히 A, B 가 서로 배반사건이면 <span class="nbu">P(A ∪ B) = P(A) + P(B)</span> 이다.',
      '<b>여사건의 확률</b> 사건 A 의 여사건 <span class="nbu">A<sup>C</sup> 에</span> 대하여 <span class="nbu">P(A<sup>C</sup>) = 1 − P(A)</span> 이다. ‘적어도 하나’의 여사건은 ‘하나도 없다’이다.',
      '<b>두 사건의 여사건</b> 두 사건 A, B 에 대하여 <span class="nbu">P(A<sup>C</sup> ∩ B<sup>C</sup>) = 1 − P(A ∪ B),</span> <span class="nbu">P(A<sup>C</sup> ∪ B<sup>C</sup>) = 1 − P(A ∩ B),</span> <span class="nbu">P(A ∩ B<sup>C</sup>) = P(A) − P(A ∩ B)</span> 이다.',
      '<b>주사위 2개</b> 서로 다른 두 개의 주사위를 동시에 던지면 전체 경우의 수는 <span class="nbu">6 × 6 = 36</span> 이다. 눈의 수의 합이 7 인 경우가 6가지로 가장 많고, 7 에서 멀어질수록 1가지씩 줄어든다.'
    ],
    types: {
      card: { n: '수가 적힌 카드와 확률', how: ['전체 경우의 수는 카드의 장수이다. 임의로 한 장을 뽑으므로 어느 카드가 뽑힐 가능성도 모두 같다.', '조건에 맞는 수를 빠짐없이 센다. 1 부터 n 까지의 자연수에서 k 의 배수의 개수는 n 을 k 로 나눈 몫이다.', '<span class="nbu"><span class="fr"><span>(조건에 맞는 경우의 수)</span><span>(전체 경우의 수)</span></span> 를</span> 약분한다.'] },
      dice: { n: '주사위 두 개의 합', how: ['전체 경우의 수는 <span class="nbu">6 × 6 = 36</span> 이다.', '합이 그 값이 되는 순서쌍을 빠짐없이 센다. a 와 b 가 다르면 <span class="nbu">(a, b) 와</span> <span class="nbu">(b, a) 는</span> 다른 경우이다.', '센 개수를 36 으로 나눈 분수를 약분한다.'] },
      draw: { n: '공 꺼내기', how: ['전체 경우의 수는 모든 공에서 꺼내는 조합의 수이다. 같은 색의 공도 서로 다른 것으로 본다.', '원하는 색의 공에서만 꺼내는 조합의 수를 구한다.', '두 조합의 수로 분수를 만들어 약분한다.'], note: '같은 색의 공을 같은 것으로 보고 세면 각 경우가 일어날 가능성이 달라져서 수학적 확률의 식을 쓸 수 없다.' },
      stat: { n: '통계적 확률', how: ['시행 횟수(조사한 전체 개수)가 분모이다.', '그 가운데 사건이 일어난 횟수가 분자이다.', '시행 횟수가 충분히 크면 이 상대도수를 확률로 쓴다. 약분해서 답한다.'] },
      comp: { n: '동전 여러 개와 ‘적어도’ (여사건)', how: ['‘적어도 한 개는 앞면’의 여사건은 ‘모두 뒷면’이다.', '동전 n개를 동시에 던지면 전체 경우의 수는 2<sup>n</sup> 이고, 모두 뒷면인 경우는 1가지이다.', '1 에서 여사건의 확률을 뺀다. <span class="nbu">1 − <span class="fr"><span>1</span><span>2<sup>n</sup></span></span></span>'] },
      union: { n: '확률의 덧셈정리', how: ['<span class="nbu">P(A ∪ B) =</span> <span class="nbu">P(A) + P(B) − P(A ∩ B) 를</span> 쓴다. 서로 배반사건이라는 조건이 없으면 <span class="nbu">P(A ∩ B) 를</span> 빠뜨리지 않는다.', '아는 값을 넣고, 구하는 확률만 좌변에 남긴다.', '통분해서 계산한다.'] },
      mutex: { n: '배반사건의 덧셈정리', how: ['두 사건 A, B 가 서로 배반사건이면 동시에 일어나지 않으므로 <span class="nbu">P(A ∩ B) = 0</span> 이다.', '그래서 <span class="nbu">P(A ∪ B) = P(A) + P(B)</span> 이다.', '아는 값을 넣어 나머지를 구한다.'] },
      mult: { n: '배수 카드와 덧셈정리', how: ['두 수의 배수의 개수를 각각 센다.', '두 수의 공배수는 최소공배수의 배수이다. 이 수들은 2번 세었으므로 그 개수를 1번 뺀다.', '남은 개수를 카드의 장수로 나눈 분수를 약분한다.'] },
      nbr: { n: '일렬로 설 때 이웃하거나 양 끝에 설 확률', how: ['n명이 일렬로 서는 전체 경우의 수는 n! 이다.', '두 사람이 이웃하는 경우는 둘을 한 묶음으로 보아 (n − 1)! 가지로 세우고, 묶음 안에서 자리를 바꾸는 2가지를 곱한다.', '두 사람이 양 끝에 서는 경우는 양 끝에 서는 2가지에 나머지를 세우는 <span class="nbu">(n − 2)! 을</span> 곱한다.', '이웃하지 않을 확률은 1 에서 이웃할 확률을 뺀다.'] },
      diff: { n: '주사위 두 개와 수학적 확률', how: ['전체 경우의 수는 <span class="nbu">6 × 6 = 36</span> 이다.', '조건에 맞는 순서쌍을 빠짐없이 센다. a 와 b 가 다르면 <span class="nbu">(a, b) 와</span> <span class="nbu">(b, a) 는</span> 다른 경우이다.', '여사건이 세기 쉬우면 그쪽을 세어 36 에서 뺀다. 곱이 짝수인 경우는, 곱이 홀수인 <span class="nbu">3 × 3 = 9가지를</span> 뺀 27가지이다.'] },
      least: { n: '공 꺼내기와 ‘적어도’ (여사건)', how: ['빨간 공과 흰 공만 들어 있을 때, ‘흰 공이 적어도 한 개’의 여사건은 ‘모두 빨간 공’이다.', '여사건의 확률을 조합의 수로 구한다.', '1 에서 여사건의 확률을 뺀다.'] },
      demorgan: { n: '여사건끼리의 교집합', how: ['<span class="nbu">A<sup>C</sup> ∩ B<sup>C</sup> 는</span> A ∪ B 의 여사건이므로 <span class="nbu">P(A ∪ B) = 1 − P(A<sup>C</sup> ∩ B<sup>C</sup>)</span> 이다.', '확률의 덧셈정리 <span class="nbu">P(A ∪ B) =</span> <span class="nbu">P(A) + P(B) − P(A ∩ B) 에</span> 아는 값을 넣는다.', '구하는 확률만 좌변에 남기고 통분해서 계산한다.'] }
    }
  },
  P4: {
    key: [
      '<b>조건부확률</b> 두 사건 A, B 에 대하여 사건 A 가 일어났을 때 사건 B 의 조건부확률은 <span class="nbu">P(B | A) = <span class="fr"><span>P(A ∩ B)</span><span>P(A)</span></span></span> 이다. <span class="nbu">(단, P(A) &gt; 0)</span>',
      '<b>경우를 세어 구하기</b> 각 근원사건이 일어날 가능성이 모두 같으면 <span class="nbu">P(B | A) = <span class="fr"><span>n(A ∩ B)</span><span>n(A)</span></span></span> 이다. 조건에 맞는 경우만 전체로 보고 센다. <span class="nbu">(단, n(A) ≠ 0)</span>',
      '<b>확률의 곱셈정리</b> P(A) &gt; 0 일 때 <span class="nbu">P(A ∩ B) = P(A)P(B | A)</span> 이고, P(B) &gt; 0 일 때 <span class="nbu">P(A ∩ B) = P(B)P(A | B)</span> 이다.',
      '<b>경우를 나누어 구하기</b> 0 &lt; P(A) &lt; 1 일 때 <span class="nbu">P(B) =</span> <span class="nbu">P(A)P(B | A) + P(A<sup>C</sup>)P(B | A<sup>C</sup>)</span> 이다. 길마다 곱하고, 길끼리 더한다.',
      '<b>독립과 종속</b> P(A) &gt; 0, P(B) &gt; 0 인 두 사건 A, B 에 대하여 <span class="nbu">P(B | A) = P(B)</span> 일 때 서로 독립이라 하고, 독립이 아닐 때 서로 종속이라 한다. 서로 독립이기 위한 필요충분조건은 <span class="nbu">P(A ∩ B) = P(A)P(B)</span> 이다.',
      '<b>독립과 여사건</b> 0 &lt; P(A) &lt; 1, 0 &lt; P(B) &lt; 1 인 두 사건 A, B 가 서로 독립이면 <span class="nbu">A 와 B<sup>C</sup>,</span> <span class="nbu">A<sup>C</sup> 와 B,</span> <span class="nbu">A<sup>C</sup> 와 B<sup>C</sup></span> 도 각각 서로 독립이다.',
      '<b>독립시행의 확률</b> 한 번의 시행에서 사건 A 가 일어날 확률이 p (0 &lt; p &lt; 1) 일 때, 이 시행을 n번 반복하는 독립시행에서 사건 A 가 r번 일어날 확률은 <span class="nbu"><sub>n</sub>C<sub>r</sub> p<sup>r</sup> (1 − p)<sup>n−r</sup></span> 이다. <span class="nbu">(단, r = 0, 1, 2, …, n)</span>'
    ],
    types: {
      indp: { n: '독립인 사건의 곱셈', how: ['두 사건 A, B 가 서로 독립이면 <span class="nbu">P(A ∩ B) = P(A)P(B)</span> 이다.', 'P(A) 와 P(B) 를 알면 두 확률을 곱한다.', 'P(A) 와 P(A ∩ B) 를 알면 P(A ∩ B) 를 P(A) 로 나누어 P(B) 를 구한다.'], note: '서로 독립이라는 말이 없으면 두 확률을 곱해서 P(A ∩ B) 를 구할 수 없다.' },
      cond: { n: '조건부확률의 계산', how: ['<span class="nbu">P(B | A) = <span class="fr"><span>P(A ∩ B)</span><span>P(A)</span></span> 를</span> 쓴다. 세로 막대의 오른쪽에 있는 A 가 조건이 되는 사건이고, 그 확률이 분모이다.', '주어진 두 값을 넣는다.', '분수로 나누는 것은 그 역수를 곱하는 것과 같다. 곱한 다음 약분한다.'] },
      indep: { n: '독립인 사건', how: ['두 사건 A, B 가 서로 독립이므로 <span class="nbu">P(A ∩ B) = P(A)P(B)</span> 이다.', '확률의 덧셈정리에 넣으면 <span class="nbu">P(A ∪ B) =</span> <span class="nbu">P(A) + P(B) − P(A)P(B)</span> 이다.', '아는 값을 넣고 P(B) 에 대한 일차방정식을 푼다.'] },
      bayes: { n: '원인을 묻는 확률', how: ['주머니마다 (그 주머니를 고를 확률) × (그 주머니에서 빨간 공이 <span class="nbu">나올 확률)을</span> 구한다.', '두 값을 더한 것이 빨간 공이 나올 확률이다. 조건이 되는 사건의 확률이므로 분모이다.', '묻는 주머니에서 빨간 공이 나올 확률을 분자로 놓고 약분한다.'], note: '조건은 먼저 일어난 일이 아니라 이미 알고 있는 일이다. 나중에 나온 결과도 조건이 될 수 있다.' },
      mult1: { n: '확률의 곱셈정리', how: ['P(A) &gt; 0 일 때 확률의 곱셈정리는 <span class="nbu">P(A ∩ B) = P(A)P(B | A)</span> 이다.', '주어진 두 값을 넣어 곱하고 약분한다.'] },
      tbl: { n: '표에서 조건부확률 구하기', how: ['‘~일 때’로 주어진 조건에 맞는 학생만 전체로 본다. 그 수가 분모이다.', '그 안에서 구하는 사건에도 드는 학생을 센다. 그 수가 분자이다.', '분수를 약분한다.'], note: '‘안경을 쓴 여학생일 확률’의 분모는 반 전체의 학생 수이고, ‘안경을 쓴 학생일 때 여학생일 확률’의 분모는 안경을 쓴 학생의 수이다.' },
      seq: { n: '다시 넣지 않고 차례로 꺼내기', how: ['첫 번째 확률을 구한다. 원하는 색의 공의 수를 전체 공의 수로 나눈다.', '첫 번째 공이 빠진 뒤의 주머니에서 남은 공을 다시 세어 두 번째 확률을 구한다. 전체 공의 수도 1 줄어든다.', '확률의 곱셈정리에 따라 두 확률을 곱한다.'] },
      dice: { n: '주사위와 조건부확률', how: ['조건으로 주어진 사건에 드는 눈을 모두 적는다. 그 개수가 분모이다.', '그 가운데 구하는 사건에도 드는 눈을 센다. 그 개수가 분자이다.', '분수를 약분한다. 전체 6가지로 나누지 않는다.'] },
      indep2: { n: '독립인 사건과 여사건', how: ['두 사건 A, B 가 서로 독립이면 한쪽이나 양쪽을 여사건으로 바꾸어도 서로 독립이다.', '여사건의 확률은 1 에서 빼서 구한다.', '두 확률을 곱하고 약분한다.'] },
      trial: { n: '독립시행의 확률', how: ['한 번의 시행에서 사건이 일어날 확률 p 와 일어나지 않을 확률 1 − p 를 구한다.', 'n번 가운데 사건이 일어나는 r번의 자리를 고르는 경우의 수는 <span class="nbu"><sub>n</sub>C<sub>r</sub></span> 이다.', '<span class="nbu"><sub>n</sub>C<sub>r</sub> p<sup>r</sup> (1 − p)<sup>n−r</sup> 을</span> 계산한다. 두 지수의 합은 언제나 n 이다.'], note: '적어도 1번 일어날 확률은 1 에서 1번도 일어나지 않을 확률 <span class="nbu">(1 − p)<sup>n</sup> 을</span> 뺀다.' }
    }
  },
  P5: {
    key: [
      '<b>확률질량함수의 성질</b> 이산확률변수 X 의 확률질량함수가 <span class="nbu">P(X = x<sub>i</sub>) = p<sub>i</sub></span> <span class="nbu">(i = 1, 2, …, n) 일</span> 때 <span class="nbu">0 ≤ p<sub>i</sub> ≤ 1</span> 이고 <span class="nbu">Σ<sub>i=1</sub><sup>n</sup> p<sub>i</sub> = 1</span> 이다.',
      '<b>기댓값(평균)</b> 이산확률변수 X 의 확률질량함수가 <span class="nbu">P(X = x<sub>i</sub>) = p<sub>i</sub></span> <span class="nbu">(i = 1, 2, …, n) 일</span> 때 <span class="nbu">E(X) =</span> <span class="nbu">x<sub>1</sub>p<sub>1</sub> + x<sub>2</sub>p<sub>2</sub> + … + x<sub>n</sub>p<sub>n</sub></span> 이다.',
      '<b>분산과 표준편차</b> 확률변수 X 에 대하여 <span class="nbu">V(X) = E(X<sup>2</sup>) − {E(X)}<sup>2</sup></span> 이고 <span class="nbu">σ(X) = √<span class="rt">V(X)</span></span> 이다.',
      '<b>확률변수 aX + b</b> 두 상수 a (a ≠ 0), b 에 대하여 <span class="nbu">E(aX + b) = aE(X) + b,</span> <span class="nbu">V(aX + b) = a<sup>2</sup>V(X),</span> <span class="nbu">σ(aX + b) = |a|σ(X)</span> 이다.',
      '<b>이항분포</b> 확률변수 X 가 이항분포 B(n, p) 를 따를 때 <span class="nbu">P(X = x) = <sub>n</sub>C<sub>x</sub> p<sup>x</sup> q<sup>n−x</sup></span> <span class="nbu">(x = 0, 1, 2, …, n)</span> 이고 <span class="nbu">E(X) = np,</span> <span class="nbu">V(X) = npq,</span> <span class="nbu">σ(X) = √<span class="rt">npq</span></span> 이다. <span class="nbu">(단, q = 1 − p)</span>',
      '<b>확률밀도함수</b> 연속확률변수 X 의 확률밀도함수가 <span class="nbu">f(x) (α ≤ x ≤ β) 일</span> 때 <span class="nbu">f(x) ≥ 0</span> 이고, y = f(x) 의 그래프와 x축 및 두 직선 <span class="nbu">x = α, x = β 로</span> 둘러싸인 도형의 넓이는 1 이다. <span class="nbu">P(a ≤ X ≤ b) 는</span> a 부터 b 까지의 넓이이다. <span class="nbu">(단, α ≤ a ≤ b ≤ β)</span>',
      '<b>정규분포의 표준화</b> 확률변수 X 가 정규분포 <span class="nbu">N(m, σ<sup>2</sup>) 을</span> 따를 때 정규분포곡선은 직선 x = m 에 대하여 대칭이고, 확률변수 <span class="nbu">Z = <span class="fr"><span>X − m</span><span>σ</span></span> 은</span> 표준정규분포 <span class="nbu">N(0, 1) 을</span> 따른다. <span class="nbu">(단, σ &gt; 0)</span>',
      '<b>이항분포와 정규분포의 관계</b> 확률변수 X 가 이항분포 B(n, p) 를 따를 때 n 이 충분히 크면 X 는 근사적으로 정규분포 <span class="nbu">N(np, npq) 를</span> 따른다. <span class="nbu">(단, q = 1 − p)</span>'
    ],
    types: {
      sumone: { n: '확률의 합은 1', how: ['확률변수가 가질 수 있는 모든 값의 확률을 더하면 1 이다.', '모르는 확률은 1 에서 나머지 확률을 모두 빼서 구한다.', '‘~ 이상’의 확률은 거기에 드는 값의 확률을 더하거나, 1 에서 나머지 값의 확률을 뺀다.'], note: '확률은 모두 0 이상 1 이하이다. 이 범위를 벗어나면 계산을 다시 본다.' },
      gpdf: { n: '확률밀도함수의 그래프에서 확률 구하기', how: ['그래프와 x축 사이의 전체 넓이가 1 이라는 식을 세워 높이 k 를 구한다.', '구하는 구간에서 그래프와 x축 사이의 넓이가 그 구간의 확률이다.', '넓이를 바로 구하기 어려우면 1 에서 나머지 부분의 넓이를 뺀다.'], note: '그래프의 높이는 확률이 아니다. 한 값을 가질 확률은 0 이므로 <span class="nbu">P(X ≥ a) = P(X &gt; a)</span> 이다.' },
      gnorm: { n: '정규분포곡선의 대칭으로 확률 구하기', how: ['정규분포곡선은 직선 x = m 에 대하여 대칭이고, 대칭축의 왼쪽과 오른쪽의 넓이는 각각 0.5 이다.', '색칠한 부분의 넓이를 대칭축의 반대쪽으로 옮겨 본다.', '구하는 부분이 대칭축을 넘어가면 0.5 에 더하고, 한쪽 끝만 남으면 0.5 에서 뺀다.'] },
      binom: { n: '이항분포의 평균과 분산', how: ['이항분포 B(n, p) 에서 앞자리가 시행 횟수 n, 뒷자리가 한 번의 시행에서 일어날 확률 p 이다.', '<span class="nbu">E(X) = np,</span> <span class="nbu">V(X) = npq 에</span> 넣는다. <span class="nbu">(단, q = 1 − p)</span>'], note: '표준편차를 물으면 분산의 양의 제곱근까지 구한다.' },
      lin: { n: 'aX + b 의 평균과 분산', how: ['평균에는 a 를 곱하고 b 를 더한다. <span class="nbu">E(aX + b) = aE(X) + b</span>', '분산에는 a<sup>2</sup> 을 곱한다. 더한 b 는 쓰지 않는다. <span class="nbu">V(aX + b) = a<sup>2</sup>V(X)</span>', '표준편차에는 |a| 를 곱한다. <span class="nbu">σ(aX + b) = |a|σ(X)</span>'], note: 'a 가 음수여도 분산과 표준편차는 음수가 되지 않는다.' },
      table: { n: '모르는 확률이 있는 분포의 평균', how: ['확률을 모두 더하면 1 이라는 식에서 a 의 값을 구한다.', '값마다 그 값을 가질 확률을 곱한다. a 로 묶어 두면 계산이 쉽다.', '모두 더하면 기댓값이다.'] },
      ex2: { n: '분산과 제곱의 평균', how: ['<span class="nbu">V(X) = E(X<sup>2</sup>) − {E(X)}<sup>2</sup></span> 이다. 분산은 (제곱의 평균) − <span class="nbu">(평균의 제곱)이다.</span>', '제곱의 평균을 물으면 <span class="nbu">E(X<sup>2</sup>) = V(X) + {E(X)}<sup>2</sup> 으로</span> 바꾸어 쓴다.', '주어진 두 값을 넣는다. E(X) 는 제곱해서 넣는다.'], note: '<span class="nbu">E(X<sup>2</sup>) 과</span> <span class="nbu">{E(X)}<sup>2</sup> 은</span> 다르다. 앞의 것은 값을 먼저 제곱하고, 뒤의 것은 평균을 낸 다음 제곱한다.' },
      ex: { n: '확률분포에서 기댓값 구하기', how: ['확률변수가 가질 수 있는 값과 그 확률을 짝지어 적는다.', '(값) × (확률)을 값마다 구한다.', '모두 더한다.'], note: '확률이 서로 다르면 값만 더해서 개수로 나누면 안 된다.' },
      var: { n: '확률분포에서 분산 구하기', how: ['값마다 확률을 곱해서 더해 <span class="nbu">E(X) 를</span> 구한다.', '값의 제곱마다 확률을 곱해서 더해 <span class="nbu">E(X<sup>2</sup>) 을</span> 구한다. 확률은 제곱하지 않는다.', '<span class="nbu">V(X) = E(X<sup>2</sup>) − {E(X)}<sup>2</sup></span> 에 넣는다.'] },
      bnp: { n: '평균과 분산으로 이항분포 정하기', how: ['<span class="nbu">E(X) = np,</span> <span class="nbu">V(X) = npq 이다.</span> <span class="nbu">(단, q = 1 − p)</span>', '평균이 0 이 아닐 때, 분산을 평균으로 나누면 np 가 지워지고 q 가 남는다.', '<span class="nbu">p = 1 − q 를</span> 구해 np 의 값에서 n 을 구한다.'] },
      bpk: { n: '이항분포에서 확률 구하기', how: ['이항분포 B(n, p) 에서 <span class="nbu">P(X = x) = <sub>n</sub>C<sub>x</sub> p<sup>x</sup> q<sup>n−x</sup></span> 이다. <span class="nbu">(단, q = 1 − p)</span>', 'n, p, x 에 값을 넣는다. 두 지수 x 와 n − x 의 합은 언제나 n 이다.', '조합의 수와 거듭제곱을 계산해서 약분한다.'], note: '‘1번 이상’의 확률은 1 에서 <span class="nbu">P(X = 0) 을</span> 빼는 것이 편하다.' },
      binlin: { n: '이항분포와 aX + b', how: ['X 의 평균과 분산을 먼저 구한다. <span class="nbu">E(X) = np,</span> <span class="nbu">V(X) = npq</span> <span class="nbu">(단, q = 1 − p)</span>', '평균은 <span class="nbu">E(aX + b) = aE(X) + b,</span> 분산은 <span class="nbu">V(aX + b) = a<sup>2</sup>V(X) 에</span> 넣는다.', '표준편차는 <span class="nbu">σ(aX + b) = |a|σ(X) 에</span> 넣는다. 더한 b 는 분산과 표준편차를 바꾸지 않는다.'] },
      norm: { n: '정규분포에서 확률 구하기', how: ['확률변수 X 가 정규분포 <span class="nbu">N(m, σ<sup>2</sup>) 을</span> 따를 때 <span class="nbu">Z = <span class="fr"><span>X − m</span><span>σ</span></span> 으로</span> 표준화한다.', '구간의 양 끝을 모두 같은 식으로 바꾼다.', '표준정규분포곡선은 <span class="nbu">직선 z = 0 에</span> 대하여 대칭이고 한쪽의 넓이는 0.5 이다. 구하는 구간을 0 부터 시작하는 구간으로 나누어 더하거나 뺀다.'], note: '기호 <span class="nbu">N(m, σ<sup>2</sup>) 의</span> 둘째 자리는 분산이다. 표준화할 때는 표준편차 σ 로 나눈다.' },
      binnorm: { n: '이항분포를 정규분포로 바꾸어 구하기', how: ['이항분포 B(n, p) 에서 평균 np 와 분산 npq 를 구한다. <span class="nbu">(단, q = 1 − p)</span>', 'n 이 충분히 크면 X 는 근사적으로 정규분포 <span class="nbu">N(np, npq) 를</span> 따른다. 일반적으로 <span class="nbu">np ≥ 5</span> 이고 <span class="nbu">nq ≥ 5</span> 이면 충분히 크다고 본다.', '표준편차 <span class="nbu">√<span class="rt">npq</span> 로</span> 나누어 표준화하고 확률을 구한다.'] }
    }
  },
  P6: {
    key: [
      '<b>표본평균과 표본분산</b> 모집단에서 임의추출한 크기가 n 인 표본을 <span class="nbu">X<sub>1</sub>, X<sub>2</sub>, …, X<sub>n</sub> 이라</span> 할 때 <span class="nbu">X̄ = <span class="fr"><span>1</span><span>n</span></span>(X<sub>1</sub> + X<sub>2</sub> + … + X<sub>n</sub>),</span> <span class="nbu">S<sup>2</sup> = <span class="fr"><span>1</span><span>n − 1</span></span>{(X<sub>1</sub> − X̄)<sup>2</sup></span> <span class="nbu">+ (X<sub>2</sub> − X̄)<sup>2</sup> + …</span> <span class="nbu">+ (X<sub>n</sub> − X̄)<sup>2</sup>}</span> 이다. <span class="nbu">(단, n ≥ 2)</span>',
      '<b>표본평균의 평균, 분산, 표준편차</b> 모평균이 m, 모표준편차가 σ 인 모집단에서 크기가 n 인 표본을 임의추출할 때, 표본평균 X̄ 에 대하여 <span class="nbu">E(X̄) = m,</span> <span class="nbu">V(X̄) = <span class="fr"><span>σ<sup>2</sup></span><span>n</span></span>,</span> <span class="nbu">σ(X̄) = <span class="fr"><span>σ</span><span>√<span class="rt">n</span></span></span></span> 이다.',
      '<b>정규분포의 대칭과 표준화</b> 확률변수 X 가 정규분포 <span class="nbu">N(m, σ<sup>2</sup>) 을</span> 따를 때 정규분포곡선은 <span class="nbu">직선 x = m 에</span> 대하여 대칭이고, 확률변수 <span class="nbu">Z = <span class="fr"><span>X − m</span><span>σ</span></span> 은</span> 표준정규분포 <span class="nbu">N(0, 1) 을</span> 따른다. <span class="nbu">(단, σ &gt; 0)</span>',
      '<b>표본평균의 분포</b> 정규분포 <span class="nbu">N(m, σ<sup>2</sup>) 을</span> 따르는 모집단에서 크기가 n 인 표본을 임의추출하면 표본평균 X̄ 는 정규분포 <span class="nbu">N(m, <span class="fr"><span>σ<sup>2</sup></span><span>n</span></span>) 을</span> 따른다. 모집단이 정규분포를 따르지 않을 때도 n 이 충분히 크면 근사적으로 이 정규분포를 따른다. <span class="nbu">(단, σ &gt; 0)</span>',
      '<b>모평균의 신뢰구간</b> 정규분포 <span class="nbu">N(m, σ<sup>2</sup>) 을</span> 따르는 모집단에서 크기가 n 인 표본을 임의추출하여 구한 표본평균의 값이 x̄ 일 때, 모평균 m 에 대한 신뢰도 95 % 의 신뢰구간은 <span class="nbu">x̄ − 1.96<span class="fr"><span>σ</span><span>√<span class="rt">n</span></span></span> ≤ m</span> <span class="nbu">≤ x̄ + 1.96<span class="fr"><span>σ</span><span>√<span class="rt">n</span></span></span></span> 이다. 신뢰도 99 % 이면 1.96 대신 2.58 을 쓴다. <span class="nbu">(단, σ &gt; 0)</span>',
      '<b>모평균의 신뢰구간의 길이</b> 정규분포 <span class="nbu">N(m, σ<sup>2</sup>) 을</span> 따르는 모집단에서 임의추출한 크기가 n 인 표본으로 모평균을 추정할 때, 신뢰구간의 길이는 신뢰도 95 % 이면 <span class="nbu">2 × 1.96<span class="fr"><span>σ</span><span>√<span class="rt">n</span></span></span>,</span> 신뢰도 99 % 이면 <span class="nbu">2 × 2.58<span class="fr"><span>σ</span><span>√<span class="rt">n</span></span></span></span> 이다. <span class="nbu">(단, σ &gt; 0)</span>',
      '<b>표본비율의 평균, 분산, 표준편차</b> 모비율이 p 인 모집단에서 크기가 n 인 표본을 임의추출할 때, 표본비율 p̂ 에 대하여 <span class="nbu">E(p̂) = p,</span> <span class="nbu">V(p̂) = <span class="fr"><span>pq</span><span>n</span></span>,</span> <span class="nbu">σ(p̂) = √<span class="rt"><span class="fr"><span>pq</span><span>n</span></span></span></span> 이다. n 이 충분히 크면 p̂ 은 근사적으로 정규분포 <span class="nbu">N(p, <span class="fr"><span>pq</span><span>n</span></span>) 을</span> 따른다. <span class="nbu">(단, 0 &lt; p &lt; 1, q = 1 − p)</span>',
      '<b>모비율의 신뢰구간</b> 모집단에서 임의추출한 크기가 n 인 표본의 표본비율의 값이 p̂ 이고 n 이 충분히 클 때, 모비율 p 에 대한 신뢰도 95 % 의 신뢰구간은 <span class="nbu">p̂ − 1.96√<span class="rt"><span class="fr"><span>p̂q̂</span><span>n</span></span></span> ≤ p</span> <span class="nbu">≤ p̂ + 1.96√<span class="rt"><span class="fr"><span>p̂q̂</span><span>n</span></span></span></span> 이고, 그 길이는 <span class="nbu">2 × 1.96√<span class="rt"><span class="fr"><span>p̂q̂</span><span>n</span></span></span></span> 이다. 신뢰도 99 % 이면 1.96 대신 2.58 을 쓴다. <span class="nbu">(단, q̂ = 1 − p̂)</span>'
    ],
    types: {
      xbar: { n: '표본평균 구하기', how: ['표본의 값을 모두 더한다.', '표본의 크기로 나눈다.'] },
      phat1: { n: '표본비율 구하기', how: ['표본의 크기 n 과, 표본에서 그 특성을 갖는 대상의 개수 X 를 찾는다.', '<span class="nbu">p̂ = <span class="fr"><span>X</span><span>n</span></span> 에</span> 넣고 약분한다.'] },
      mean: { n: '표본평균의 평균, 분산, 표준편차', how: ['모평균 m, 모표준편차 σ, 표본의 크기 n 을 찾는다. 모분산이 주어졌으면 그 값이 <span class="nbu">σ<sup>2</sup> 이다.</span>', '평균은 <span class="nbu">E(X̄) = m,</span> 분산은 <span class="nbu">V(X̄) = <span class="fr"><span>σ<sup>2</sup></span><span>n</span></span>,</span> 표준편차는 <span class="nbu">σ(X̄) = <span class="fr"><span>σ</span><span>√<span class="rt">n</span></span></span> 이다.</span>', '묻는 것에 맞는 식에 값을 넣는다.'], note: '분산은 n 으로 나누고, 표준편차는 <span class="nbu">√<span class="rt">n</span> 으로</span> 나눈다.' },
      sym: { n: '정규분포곡선의 대칭으로 평균 구하기', how: ['정규분포곡선은 <span class="nbu">직선 x = m 에</span> 대하여 대칭이다.', '<span class="nbu">P(X ≤ a) = P(X ≥ b)</span> 이면 a 와 b 는 평균에서 같은 거리에 있다.', '<span class="nbu">m = <span class="fr"><span>a + b</span><span>2</span></span> 에</span> 넣는다.'], note: '분산이 주어져 있어도 평균을 구할 때는 쓰지 않는다.' },
      z: { n: '표준화한 값 구하기', how: ['기호 <span class="nbu">N(m, σ<sup>2</sup>) 에서</span> 둘째 자리는 분산이다. 그 양의 제곱근이 표준편차 σ 이다.', '표준화하면 <span class="nbu">P(X ≤ k) = P(Z ≤ <span class="fr"><span>k − m</span><span>σ</span></span>)</span> 이다.', '따라서 <span class="nbu">c = <span class="fr"><span>k − m</span><span>σ</span></span> 이다.</span>'], note: 'k 가 평균보다 작으면 c 는 음수이다.' },
      ci: { n: '모평균의 신뢰구간의 길이', how: ['신뢰구간이 <span class="nbu">a ≤ m ≤ b 일</span> 때 <span class="nbu">b − a 는</span> 신뢰구간의 길이이다.', '<span class="nbu"><span class="fr"><span>σ</span><span>√<span class="rt">n</span></span></span> 를</span> 먼저 계산한다.', '신뢰도 95 % 이면 <span class="nbu">2 × 1.96<span class="fr"><span>σ</span><span>√<span class="rt">n</span></span></span>,</span> 신뢰도 99 % 이면 <span class="nbu">2 × 2.58<span class="fr"><span>σ</span><span>√<span class="rt">n</span></span></span> 에</span> 넣는다.'], note: '길이를 나타내는 식에 표본평균은 없다. 표본평균이 주어지지 않아도 길이는 구할 수 있다.' },
      phat: { n: '표본비율의 평균, 분산, 표준편차', how: ['모비율 p 와 표본의 크기 n 을 찾고 <span class="nbu">q = 1 − p 를</span> 구한다.', '평균은 <span class="nbu">E(p̂) = p,</span> 분산은 <span class="nbu">V(p̂) = <span class="fr"><span>pq</span><span>n</span></span>,</span> 표준편차는 <span class="nbu">σ(p̂) = √<span class="rt"><span class="fr"><span>pq</span><span>n</span></span></span> 이다.</span>', '묻는 것에 맞는 식에 값을 넣고 약분한다.'] },
      pci: { n: '모비율의 신뢰구간의 길이', how: ['표본비율 <span class="nbu">p̂ = <span class="fr"><span>X</span><span>n</span></span> 와</span> <span class="nbu">q̂ = 1 − p̂ 을</span> 구한다. X 는 표본에서 그 특성을 갖는 대상의 개수이다.', '<span class="nbu">√<span class="rt"><span class="fr"><span>p̂q̂</span><span>n</span></span></span> 을</span> 먼저 계산한다.', '신뢰구간 <span class="nbu">a ≤ p ≤ b 의</span> 길이는 신뢰도 95 % 이면 <span class="nbu">b − a = 2 × 1.96√<span class="rt"><span class="fr"><span>p̂q̂</span><span>n</span></span></span> 이다.</span> 신뢰도 99 % 이면 1.96 대신 2.58 을 쓴다.'], note: 'n 이 충분히 클 때 쓰는 식이다. 일반적으로 <span class="nbu">np̂ ≥ 5</span> 이고 <span class="nbu">nq̂ ≥ 5</span> 이면 n 이 충분히 크다고 본다.' },
      pb: { n: '모비율의 신뢰구간의 끝값', how: ['표본비율 <span class="nbu">p̂ 과</span> <span class="nbu">q̂ = 1 − p̂ 을</span> 구하고 <span class="nbu">√<span class="rt"><span class="fr"><span>p̂q̂</span><span>n</span></span></span> 을</span> 계산한다.', '신뢰도 95 % 이면 1.96, 99 % 이면 2.58 을 곱한다.', '표본비율에서 그 값을 빼면 아래 끝, 더하면 위 끝이다.'], note: 'n 이 충분히 클 때 쓰는 식이다. 일반적으로 <span class="nbu">np̂ ≥ 5</span> 이고 <span class="nbu">nq̂ ≥ 5</span> 이면 n 이 충분히 크다고 본다.' },
      nfind: { n: '표본평균의 표준편차로 표본의 크기 구하기', how: ['<span class="nbu">σ(X̄) = <span class="fr"><span>σ</span><span>√<span class="rt">n</span></span></span> 에</span> 주어진 두 값을 넣는다.', '<span class="nbu">√<span class="rt">n</span> 의</span> 값을 구한다.', '양변을 제곱하여 n 의 값을 구한다.'] },
      xbarp: { n: '표본평균의 확률 구하기', how: ['모집단이 정규분포 <span class="nbu">N(m, σ<sup>2</sup>) 을</span> 따르면 표본평균 X̄ 는 정규분포 <span class="nbu">N(m, <span class="fr"><span>σ<sup>2</sup></span><span>n</span></span>) 을</span> 따른다.', '표본평균의 표준편차 <span class="nbu"><span class="fr"><span>σ</span><span>√<span class="rt">n</span></span></span> 를</span> 구하고, 평균 m 을 빼고 이 값으로 나누어 표준화한다.', '표준정규분포곡선이 <span class="nbu">직선 z = 0 에</span> 대하여 대칭임을 이용하여 확률을 구한다.'], note: '모표준편차 σ 로 나누지 않는다. σ 는 대상 하나의 확률을 구할 때 쓴다.' },
      cib: { n: '모평균의 신뢰구간의 끝값', how: ['모표준편차를 <span class="nbu">√<span class="rt">n</span> 으로</span> 나누어 <span class="nbu"><span class="fr"><span>σ</span><span>√<span class="rt">n</span></span></span> 를</span> 구한다.', '신뢰도 95 % 이면 1.96, 99 % 이면 2.58 을 곱한다.', '표본평균에서 그 값을 빼면 아래 끝, 더하면 위 끝이다.'] },
      nsize: { n: '신뢰구간의 길이로 표본의 크기 구하기', how: ['신뢰도 95 % 의 신뢰구간의 길이는 <span class="nbu">2 × 1.96<span class="fr"><span>σ</span><span>√<span class="rt">n</span></span></span> 이다.</span>', '길이가 주어진 값 이하라는 부등식을 세우고 <span class="nbu">√<span class="rt">n</span> 에</span> 대하여 푼다.', '양변이 모두 양수이므로 제곱하여 n 의 값의 범위를 구한다.'], note: '표본의 크기가 커질수록 신뢰구간의 길이는 짧아진다.' }
    }
  }
};
