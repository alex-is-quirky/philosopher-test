/* =========================================================================
   PART 1: DATA — 명화 이미지 넣는 곳: 각 철학자의 portraitImg: "파일경로/URL"
   ========================================================================= */

const SOFTMAX_TEMP = 0.55;

const PHILOSOPHERS = {
  kant: {
    id: "kant",
    name: "임마누엘 칸트",
    shortName: "칸트",
    latin: "I. KANT",
    monogram: "K",
    dates: "1724–1804",
    color: "#1d4e89",
    coords: [0.95, 0.45, 0.65, 0.85],
    noun: "규칙집",
    modifier: "원칙에 목숨 건",
    portraitImg: "",
    blurb: "길바닥에 휴지 하나 버려도 ‘전 인류가 이러면 지구가 멸망한다’며 진지하게 걱정하는 편.",
    greeting: "“반갑습니다. ‘이번 한 번만’이 문명을 망친다는 걸 아시는군요. 자, 오후 3시 30분 정각에 산책 나갑시다. 동네 주민들이 저희 보고 시계를 맞춥니다.”",
    heckle: "“잠깐만요. 방금 기분이랑 편의대로 도덕을 결정하신 겁니까? 다들 당신처럼 굴면 화요일 전에 ‘약속’이란 단어부터 멸종합니다. 반성하십시오.”",
    dailyLife: "조별과제 출처 표기 담당 1티어. 대신 ‘나 앞머리 망했어?’는 목숨 걸고 물어보지 말 것.",
    quote2am: "“만약 전 인류가 오늘 밤 설거지를 미룬다면, 내일 아침 목적의 왕국엔 깨끗한 밥그릇이 하나도 안 남겠지…”",
    puristAlert: "생일 파티에서 선의의 거짓말조차 법적으로 금지당할 수준. 제발 융통성 반 스푼만 챙기세요."
  },
  bentham: {
    id: "bentham",
    name: "제러미 벤담",
    shortName: "벤담",
    latin: "J. BENTHAM",
    monogram: "B",
    dates: "1748–1832",
    color: "#d48c00",
    coords: [-0.90, 0.80, 0.40, 0.80],
    noun: "엑셀 시트",
    modifier: "가성비 따지는",
    portraitImg: "",
    blurb: "카톡 답장 하나 보낼 때도 머릿속으로 손익계산서랑 행복 총량 자동 계산 돌림.",
    greeting: "“어머, 드디어 말 통하는 실용파 등장! 거창한 명분은 빼고 행복 총량이나 뽑아봅시다. 참, 저 죽고 나서도 회의 참석하려고 유골 박제해 뒀는데 괜찮죠?”",
    heckle: "“아니 멀쩡한 최적해 놔두고 ‘원칙’이랑 ‘감성’ 때문에 판을 엎어요? 그 고집 때문에 날아간 행복 총량 계산은 해봤어요? 아 진짜 비효율적이네.”",
    dailyLife: "더치페이할 때 만두 한 알 더 먹은 것까지 10원 단위로 끊어주는데, 희한하게 다들 납득하고 박수 침.",
    quote2am: "“잠은 내일 쾌락 총량을 위한 선투자인데, 지금 폰 붙잡고 있는 거 완전 적자 운영이네…”",
    puristAlert: "계산기에서 손 떼세요. 이러다 친구들까지 효용 순위로 엑셀 정렬하겠음."
  },
  hobbes: {
    id: "hobbes",
    name: "토마스 홉스",
    shortName: "홉스",
    latin: "T. HOBBES",
    monogram: "H",
    dates: "1588–1679",
    color: "#2b2d42",
    coords: [-0.75, -0.65, 0.95, 0.60],
    noun: "경비실장",
    modifier: "문단속 철저한",
    portraitImg: "",
    blurb: "와이파이 10분만 끊겨도 인류가 바로 약탈전에 돌입할 거라고 진심으로 믿는 편.",
    greeting: "“들어오면서 문 잠갔지? 잘했어. 우리 굳이 친해질 필요 없고, 서로 선 안 넘는 14장짜리 계약서나 딱 쓰자고. 속이 다 시원하네.”",
    heckle: "“하, ‘사람들이 알아서 잘하겠지’? 순진하시네. 그 규칙 없는 천국 이틀만 굴려봐, 냉장고부터 털릴걸? 몽둥이 든 어른 필요해지면 다시 와.”",
    dailyLife: "자취 룸메 계약서 작성 원탑. 단, 단톡방 방장 맡기면 3일 안에 계엄령 선포함.",
    quote2am: "“명확한 마감 기한 없는 조별과제는 고독하고, 가난하고, 험악하고, 잔인하고, 짧다…”",
    puristAlert: "대체 조별과제에서 누구한테 얼마나 데인 거예요? 어깨 힘 좀 빼도 됨."
  },
  confucius: {
    id: "confucius",
    name: "공자 (孔子)",
    shortName: "공자",
    latin: "CONFUCIUS",
    monogram: "孔",
    dates: "551–479 BCE",
    color: "#1f7a5c",
    coords: [0.60, 0.90, 0.80, -0.65],
    noun: "외교관",
    modifier: "분위기 수습하는",
    portraitImg: "",
    blurb: "현미경급 눈치와 예의로 주변 인간관계 평화를 혼자 등골 휘게 떠받치는 중.",
    greeting: "“일단 앉아서 차부터 한잔하게. 다들 규칙 타령에 계산기만 두드리는데, 자네만 눈앞에 ‘사람’이 있다는 걸 기억해 줬구먼. 요즘 보기 드문 인재야.”",
    heckle: "“이보게, 매 순간 부모도 이웃도 예의도 없이 혼자 하늘에서 뚝 떨어진 것처럼 굴더군. 뿌리 없는 나무가 어찌 바람을 견디겠는가?”",
    dailyLife: "친구 생일 다 챙기고 싸움 말리는 참어른. 근데 정중하게 실망한 표정 지을 때가 욕보다 10배 무서움.",
    quote2am: "“단톡방이 어지럽다고 탓하기 전에, 나부터 투표에 참여했는가 하루 세 번 돌아봐야지…”",
    puristAlert: "혼자서 무리 세 군데 화목을 등짝에 짊어지고 있음. 가끔은 눈치 좀 안 봐도 돼요."
  },
  socrates: {
    id: "socrates",
    name: "소크라테스",
    shortName: "소크라테스",
    latin: "SOCRATES",
    monogram: "S",
    dates: "470–399 BCE",
    color: "#3f51b5",
    coords: [0.80, -0.60, -0.60, 0.95],
    noun: "취조실",
    modifier: "꼬리 질문하는",
    portraitImg: "",
    blurb: "‘응/아니’로 끝날 질문에 ‘근데 응이란 대체 뭘까?’로 받아쳐서 대화를 3시간 늘림.",
    greeting: "“잠깐, 우리 닮았다고 좋아하기 전에 하나만 묻자. ‘테스트 결과가 맞는다’는 건 대체 무슨 뜻이야? 일단 ‘성격’부터 정의해 봐. 어디 가, 밤새 얘기해야지!”",
    heckle: "“신기하네! 남들이 정해둔 규칙이랑 시스템을 ‘왜?’라고 한 번도 안 묻고 삼키다니. 그거 진짜 네 삶 맞아? 그냥 남이 써준 대본 읽는 거 아니야?”",
    dailyLife: "새벽 3시에 ‘라면 먹을까?’ 카톡 보내면 욕망의 본질에 대한 4시간 청문회 열림.",
    quote2am: "“음미되지 않은 충동구매는 결제할 가치가 없다… 근데 이 키링은 왜 갖고 싶지?”",
    puristAlert: "다음에 카톡 오면 제발 되묻지 말고 딱 한 글자로만 답장해 보세요. 진심임."
  },
  diogenes: {
    id: "diogenes",
    name: "디오게네스",
    shortName: "디오게네스",
    latin: "DIOGENES",
    monogram: "D",
    dates: "c. 412–323 BCE",
    color: "#c8553d",
    coords: [0.65, -0.65, -0.95, -0.70],
    noun: "술통 거주민",
    modifier: "필터 없는",
    portraitImg: "",
    blurb: "체면·허세·눈치 전부 내다 버리고, 마지막 남은 밥그릇마저 버릴까 고민 중.",
    greeting: "“오, 가식적인 웃음 안 파는 놈 하나 왔네. 거기 햇볕 잘 드는 데 앉아. 아, 반 발짝만 옆으로 비켜. 내 비타민 D 가리지 말고.”",
    heckle: "“꼴 좀 봐라! 규칙 닦고, 눈치 보고, 숨 쉬는 것까지 위원회 허락 맡고 있네? 차라리 목줄을 차고 다니지 그래? 적어도 개들은 품위 있는 척은 안 해.”",
    dailyLife: "월세 절대 같이 내면 안 되는 타입. 월세 대신 뼈 때리는 사회 비판으로 퉁치고 베란다에서 잠.",
    quote2am: "“대낮에 손전등 켜고 메일함을 다 뒤졌는데, 가식 없는 정상적인 이메일이 하나도 없네.”",
    puristAlert: "월세 계약서 확인하세요. 사소한 짜증 한 번만 더 나면 진짜 통 하나 구해서 독립할 기세."
  },
  nietzsche: {
    id: "nietzsche",
    name: "프리드리히 니체",
    shortName: "니체",
    latin: "F. NIETZSCHE",
    monogram: "N",
    dates: "1844–1900",
    color: "#b81d38",
    coords: [-0.70, -0.95, -0.65, -0.65],
    noun: "파괴자",
    modifier: "타협 없는",
    portraitImg: "",
    blurb: "적당한 타협, 무난한 안락함, 남들 따라가기만 보면 알레르기 올라오는 타입.",
    greeting: "“좋군. 다들 착한 척 눈치 볼 때 눈 하나 깜짝 안 했어. 남들은 따뜻한 이불이랑 칭찬 스티커나 바라지만, 넌 스스로 벼려낸 걸 원하지. 그 불씨, 헛되이 쓰지 마라.”",
    heckle: "“으윽, 비겁한 안전주의랑 순종적인 타협 냄새! 매 순간 ‘어떻게 하면 적당히 편할까?’만 골라대다니. 교과서에 실릴 만한 완벽한 ‘최후의 인간’이군.”",
    dailyLife: "최고의 공부·운동 라이벌(독설로 멱살 잡고 끌어올림). 최악의 고민 상담가(하소연을 ‘노예 도덕’이라 부름).",
    quote2am: "“내 학점을 죽이지 못한 시험은 나를 더 까다로운 인간으로 만들 뿐이다…”",
    puristAlert: "평범한 화요일 오후까지 매번 초인으로 거듭나는 용광로로 만들 필요는 없어요."
  },
  rousseau: {
    id: "rousseau",
    name: "장 자크 루소",
    shortName: "루소",
    latin: "J. ROUSSEAU",
    monogram: "R",
    dates: "1712–1778",
    color: "#7b2cbf",
    coords: [-0.55, 0.75, -0.75, -0.90],
    noun: "낭만주의자",
    modifier: "체제 거부하는",
    portraitImg: "",
    blurb: "감정 화력 만렙, 가식적 관료제 극혐. 인류는 엑셀 발명 직전이 전성기였다고 믿음.",
    greeting: "“그 답답한 사회생활 가면부터 벗어 던지자고! 사람이 나쁜 게 아니라, 이 차가운 규칙이랑 서열 놀이가 우릴 망치는 거잖아. 이리 와, 모닥불 옆에 앉아!”",
    heckle: "“차가운 계산기, 꽉 막힌 위계, 로봇 판사… 심장 대신 결재판 달고 태어난 거야?! 인간은 자유롭게 태어났는데, 넌 더 비싼 쇠사슬을 쇼핑하고 있잖아!”",
    dailyLife: "연대와 인간애로 눈물 쏙 빼는 명연설 가능. 단, 애 봐달라는 부탁은 역사적 이유로 절대 금지.",
    quote2am: "“인간은 자유롭게 태어났으나, 도처에서 강제 아이스브레이킹에 묶여 있다…”",
    puristAlert: "선언문 좀 내려놓고 심호흡하세요. 그리고 제발 어린이집 일일 교사는 지원 금지."
  }
};

// 13 Bespoke Cursed Hybrid Badges
const CURSED_HYBRIDS = {
  "bentham+kant": {
    title: "「합법적 엑셀 마왕」",
    desc: "규칙은 단 하나도 안 어기면서, 그 테두리 안에서 온 세상을 소수점 셋째 자리까지 최적화해야 직성이 풀리는 무서운 완벽주의자."
  },
  "diogenes+kant": {
    title: "「관료주의 고블린」",
    desc: "세상은 거대한 서커스라고 떠들면서, 정작 자기만의 철벽 도덕 규칙은 소름 돋게 칼같이 지키는 모순의 결정체."
  },
  "kant+nietzsche": {
    title: "「자체 제작 최종 보스」",
    desc: "남이 정한 룰도 싫고 대충 타협하는 것도 싫음. 스스로 극악 난이도 규칙을 만들어 자기 머리에 겨누고 지키는 중."
  },
  "kant+rousseau": {
    title: "「눈물 젖은 법전러」",
    desc: "세상의 비정함에 눈물을 훔치다가, 5분 뒤에 ‘분위기 개선을 위한 12개 조항 회칙’을 작성해서 단톡방에 올림."
  },
  "bentham+hobbes": {
    title: "「인사팀 절대군주」",
    desc: "최대 다수의 최대 행복을 진심으로 믿음—일단 문부터 잠그고 전원 강제 효율화 교육을 시키는 방식으로."
  },
  "bentham+diogenes": {
    title: "「야생 효율충」",
    desc: "품위·체면·전통 따위 0g. 설거지 14분 아끼고 행복 총량이 오른다면 병째로 찬 국물을 마실 사람."
  },
  "bentham+rousseau": {
    title: "「강경 힐링주의자」",
    desc: "모두가 따뜻하고 자유롭게 행복하길 바람—그리고 당신이 모닥불을 100% 즐기도록 치밀한 동선표까지 짜둠."
  },
  "hobbes+rousseau": {
    title: "「사회계약 내전 상태」",
    desc: "뇌의 왼쪽은 인간이 원래 선하다고 믿는데, 오른쪽은 자기 전에 현관문 걸쇠를 세 번 확인함."
  },
  "hobbes+nietzsche": {
    title: "「편집증 군주」",
    desc: "아무도 못 믿고 약한 소리도 싫어함. 조별과제 채점 기준표를 휴전 협정서처럼 정독하는 타입."
  },
  "confucius+diogenes": {
    title: "「예의 바른 미치광이」",
    desc: "평생 잊지 못할 뼈 때리는 팩폭을 날리면서, 동시에 상대 찻잔에 차를 따라줘서 아무도 무례하다고 못 함."
  },
  "confucius+nietzsche": {
    title: "「자애로운 지옥 교관」",
    desc: "팀원들을 진심으로 아끼면서 기준치는 천장을 뚫음. 사랑의 매로 운동장 20바퀴 돌리는 만화 속 감독님."
  },
  "hobbes+socrates": {
    title: "「단톡방 대환장 메이커」",
    desc: "40분 동안 ‘규칙이란 대체 무엇인가?’로 토론을 불태우다, 진짜 난장판이 되면 바로 방장에게 강퇴를 요청함."
  },
  "diogenes+socrates": {
    title: "「취업 불가 팩트 폭탄」",
    desc: "예의도 타협도 없음. 복도에서 허세 부리는 사람을 붙잡고 세계관이 무너질 때까지 질문하는 게 삶의 낙."
  }
};

// 14 Natural, Snappy Korean Questions (Audited 4D Axis Mapping Intact)
const CORE_QUESTIONS = [
  {
    id: "q1", pair: "A", genre: "현실", axes: [0, 1],
    title: "에이스 자리의 약속",
    prompt: "대회 결승 이틀 전! 원래 주전 약속했던 성실한 친구 대신, 넘사벽 천재가 합류하겠다고 연락 왔어요. 친구랑 나가면 훈훈하게 광탈, 천재 넣으면 우승 확정.",
    options: [
      { w: [1, 1], text: "당연히 친구랑 나가지. 더 잘하는 사람 왔다고 약속 깨는 팀이면 우승해도 찝찝해.", receipt: "우승 버리고 친구 약속 지킴" },
      { w: [1, -1], text: "친구랑 나간다. 팀워크 때문이냐고? 아니, 그냥 내 입으로 한 말을 깨기가 싫어서.", receipt: "내 말은 지킨다며 천재 영입 거절" },
      { w: [-1, 1], text: "천재를 주전 넣고 친구한텐 든든한 서포트 역할 줘야지. 몇 달 갈아 넣은 다른 팀원들도 우승할 자격 있잖아.", receipt: "팀 우승 위해 친구 벤치행" },
      { w: [-1, -1], text: "고민할 게 있나, 바로 천재 투입. 미안하다고 실력 낮출 순 없지. 자리가 탐났으면 대체 불가했어야지.", receipt: "실력주의 외치며 친구 대신 천재 투입" }
    ]
  },
  {
    id: "q2", pair: "B", genre: "가상", axes: [0, 2],
    title: "봉인된 건국 비밀",
    prompt: "평화로운 도시 기록보관소에서 100년 전 위대한 건국자가 사실 라이벌을 모함해 헌법을 훔쳤다는 찐 증거를 찾아버렸어요. 터뜨리면 도시 전체가 뒤집히고 사법 신뢰가 박살 날 각.",
    options: [
      { w: [1, 1], text: "감사위원회에 정식 절차 밟아서 보고한다. 진실은 밝혀야 하고, 수습도 법대로 해야지.", receipt: "건국 스캔들도 정식 절차대로 보고" },
      { w: [1, -1], text: "내 이름 걸고 바로 까발린다. 거짓말 위에 세운 평화는 짝퉁이고, 윗선에 넘기면 백퍼 덮일걸?", receipt: "실명 걸고 건국 스캔들 생중계 폭로" },
      { w: [-1, 1], text: "조용히 덮고 스캔본도 삭제. 지금 다들 잘 살고 있는데 100년 전 일로 멀쩡한 도시를 왜 불태워?", receipt: "평화 지킨다며 100년 묵은 비리 은폐" },
      { w: [-1, -1], text: "광장에 냅다 뿌려버려. 정의의 사도 놀이가 아니라, 썩은 환상 다 깨부수고 판 새로 짜야지.", receipt: "환상 깬다며 기밀 문서 광장에 살포" }
    ]
  },
  {
    id: "q3", pair: "C", genre: "현실", axes: [0, 3],
    title: "친구의 1년짜리 망작",
    prompt: "절친이 1년 갈아 넣어 쓴 소설을 혹독하기로 유명한 공모전에 내기 직전 보여줬어요. 읽어보니… 꽤 심각함. 눈 반짝이며 “솔직히 어때? 내도 될까?” 묻는데…",
    options: [
      { w: [1, 1], text: "개연성 구멍이랑 전개 문제 싹 정리해서 짚어준다. 빈말해 줘봤자 탈락만 빨라져.", receipt: "친구 소설에 항목별 팩트폭격 투하" },
      { w: [1, -1], text: "구구절절 분석 빼고 솔직하게 ‘나한텐 좀 안 읽혔어’라고 말한다. 가짜 박수 치는 게 더 못할 짓이야.", receipt: "가짜 박수 못 친다며 망작 직구 날림" },
      { w: [-1, 1], text: "괜찮은 장면 두 개 콕 집어 칭찬하고 ‘조금만 더 다듬어서 다음 공모전 노려보자!’며 자연스럽게 말린다.", receipt: "친구 멘탈 지키려 전략적 돌려말하기" },
      { w: [-1, -1], text: "‘고치지 말고 그냥 내!’ 심사위원한테 직접 깨져봐야 진짜 자기 필력이 단단해지는 법이야.", receipt: "직접 깨져봐야 큰다며 망작 그대로 투고시킴" }
    ]
  },
  {
    id: "q4", pair: "D", genre: "현실", axes: [1, 2],
    title: "라운지 아아 금지령",
    prompt: "매주 커피 쏟아져서 소파가 걸레짝이 되자, 학교(또는 회사)가 라운지 내 모든 음료—안 새는 밀폐 텀블러 포함—반입을 싹 금지했어요. 다들 욕하는 중.",
    options: [
      { w: [1, 1], text: "나부터 지키고 친구들도 말려야지. 공용 공간 멀쩡하게 쓰려면 좀 억울한 일괄 규칙도 감수하는 거지 뭐.", receipt: "라운지 아아 금지령 선도부처럼 준수" },
      { w: [1, -1], text: "20명 모아서 진지하게 철회 서명서 내거나, 다 같이 라운지에서 합법적으로 국밥 먹는 항의 시위 연다.", receipt: "아아 금지령 맞서 20인 단체 항의 시위" },
      { w: [-1, 1], text: "귀찮게 안 싸우고 규칙 따르는 대신 쉬는 시간마다 길 건너 카페 간다. 남의 건물 룰에 힘 빼기 싫어.", receipt: "금지령 조용히 따르고 길 건너 카페 피신" },
      { w: [-1, -1], text: "밀폐 텀블러 당당하게 들고 들어가서 마신다. 뭐라 하면 ‘안 새는데요?’ 한마디 하고 계속 마실래.", receipt: "안 새는 텀블러 들고 금지령 대놓고 패스" }
    ]
  },
  {
    id: "q5", pair: "E", genre: "가상", axes: [1, 3],
    title: "설산 화이트아웃",
    prompt: "초면인 5명이랑 눈보라에 갇혔어요. 식량은 이틀 치, 폰은 먹통. 반은 여기서 버티자고 하고, 반은 안개 너머 희미한 불빛 쪽으로 걷자고 싸우는 중.",
    options: [
      { w: [1, 1], text: "잠깐 3분만 모여봐요! 열량이랑 동상 확률 따져서 생존율 높은 쪽으로 다 같이 맞추자.", receipt: "눈보라 속 생존 확률 계산으로 5명 통합" },
      { w: [1, -1], text: "계산보다 멘탈 잡는 게 먼저야. 다들 덜 흔들리고 절대 흩어지지 않을 쪽으로 분위기부터 모은다.", receipt: "설산 조난에서 팀 사기와 연대 최우선" },
      { w: [-1, 1], text: "내 장비랑 체력 기준으로 생존 각 재고 선언한다. ‘난 이렇게 갈게요, 동의하는 분만 따라오세요.’", receipt: "내 체력 기준 생존 계산 후 쿨하게 단독 출발" },
      { w: [-1, -1], text: "내 촉 믿고 혼자 움직인다. 이 판국에 초면 다섯 명 눈치 보며 회의하다간 다 같이 얼어 죽어.", receipt: "회의 패스하고 촉 믿고 설산 단독 행동" }
    ]
  },
  {
    id: "q6", pair: "F", genre: "기묘", axes: [2, 3],
    title: "일요일 오후 4시의 종소리",
    prompt: "이사 온 바닷가 마을에선 매주 일요일 오후 4시마다 다들 창문 열고 작은 놋쇠 종을 5초간 쳐요. 법도 아니고, 300년 전에 왜 시작됐는지도 아무도 모름.",
    options: [
      { w: [1, 1], text: "독거노인 안부 확인 같은 쓸모가 있는지부터 체크해 본다. 실제로 도움 되면 유지하고, 아니면 현대화해야지.", receipt: "300년 된 마을 종소리 실질 효용 감사" },
      { w: [1, -1], text: "다음 날 바로 종 사서 같이 친다. 이유는 몰라도 동네만의 묘하고 따뜻한 리듬에 맞추는 게 기분 좋잖아.", receipt: "이유 모를 300년 된 종치기에 신나게 동참" },
      { w: [-1, 1], text: "종은 안 치고, 이웃 마주칠 때마다 ‘근데 이거 왜 치시는 거예요?’ 하고 해맑게 물어본다.", receipt: "종은 안 치고 이웃들한테 왜 치냐고 취조" },
      { w: [-1, -1], text: "안 사. 아무도 이유 모르는 300년 전 유령한테 내 일요일 오후 4시를 예약당할 순 없지.", receipt: "300년 전 유령에게 일요일 못 맡긴다며 종 거부" }
    ]
  },
  {
    id: "q7", pair: "A", genre: "가상", axes: [0, 1],
    title: "봉인된 산속 비상 샘물",
    prompt: "극심한 가뭄. 우리 마을은 이웃 세 마을이랑 ‘네 마을 의회 전원 찬성 전엔 비상 샘물 개봉 금지’ 조약을 맺었어요. 근데 이웃 의회들이 탁상공론만 하는 사이 우리 작물이 다 타들어 가는 중.",
    options: [
      { w: [1, 1], text: "조약은 지키고 사절단 보내서 투표를 압박한다. 한 마을이 먼저 깨버리면 이 지역 협정 전체가 박살 나.", receipt: "작물 타들어가도 지역 조약 끝까지 사수" },
      { w: [1, -1], text: "몰래 끌어다 쓰진 않아. 조약이 부당하면 대낮에 공개 파기를 선언해야지, 뒤에서 꼼수 쓰는 건 비겁해.", receipt: "몰래 꼼수는 비겁하다며 비밀 취수 거부" },
      { w: [-1, 1], text: "수문 확 열고 물 필요한 이웃 누구랑이든 나눈다. 사람 살자고 맺은 조약이지, 도장 기다리다 굶어 죽으란 법 있나?", receipt: "서류 무시하고 비상 수문 열어 물 나눔" },
      { w: [-1, -1], text: "일단 우리 살아남을 물부터 끌어온다. 날 못 지켜주는 조약은 이미 죽은 종잇조각이야.", receipt: "나부터 살고 보자며 조약 찢고 물 끌어옴" }
    ]
  },
  {
    id: "q8", pair: "B", genre: "현실", axes: [0, 2],
    title: "조작된 동아리 MT 투표",
    prompt: "30명 동아리 MT 장소 익명 투표가 끝난 뒤, 우연히 총무 노트북을 봤어요. 총무가 뻔한 장난표 4개를 슬쩍 지워서 비싼 대참사 대신 가성비 좋은 무난한 데가 뽑혔네요.",
    options: [
      { w: [1, 1], text: "총무 따로 불러서 기준 딱 정하고 투명하게 재투표하자고 한다. 장난표 싫다고 몰래 주작하면 안 되지.", receipt: "장난표 4개 때문에 정식 재투표 요구" },
      { w: [1, -1], text: "단톡방에 바로 깐다. 엉망진창 MT가 주작 투표보다 나아, 누가 혼자 뒤에서 결과 주무르래?", receipt: "주작된 MT 투표 단톡방에 생중계 폭로" },
      { w: [-1, 1], text: "못 본 척 넘어간다. 총무 덕에 대참사 막았는데 장난표 4개 갖고 동아리 내전 일으켜서 뭐 해.", receipt: "주작된 MT 투표 평화를 위해 슬쩍 눈감음" },
      { w: [-1, -1], text: "주작 까발리고 아예 답답한 투표 위원회 자체를 없애자고 한다. 그냥 얼굴 보고 정하면 될 걸 뭘 이렇게 굴려!", receipt: "주작 폭로하고 투표 위원회 자체를 엎어버림" }
    ]
  },
  {
    id: "q9", pair: "C", genre: "기묘", axes: [0, 3],
    title: "행운의 색칠 돌멩이",
    prompt: "태풍으로 쑥대밭이 된 마을. 한 이야기꾼이 ‘불운 막아주는 색칠 돌멩이’를 나눠주는데, 당연히 효과 없지만 주민들이 그거 쥐고 안정을 되찾아 복구를 이어가요. 한 주민이 당신한테 진짜 효과 있냐고 훅 묻네요.",
    options: [
      { w: [1, 1], text: "물감 칠한 돌이 확률을 못 바꾸는 이유를 차분히 설명해 준다. 환상에 기대다간 더 크게 흔들려.", receipt: "태풍 피해 주민에게 돌멩이 확률론 논파" },
      { w: [1, -1], text: "눈 보고 솔직하게 말해준다. ‘이 돌엔 마법 없어요. 진짜 힘은 가짜 부적 말고 현실을 버티는 데서 나와요.’", receipt: "부적엔 마법 없다며 단호하게 직구" },
      { w: [-1, 1], text: "진위 여부는 슬쩍 피하고 ‘마을 분위기 확 살아났던데요!’ 하고 넘긴다. 해 없는 플라시보가 복구 앞당기면 이득이지.", receipt: "복구 효율 오른다며 가짜 돌멩이 플라시보 옹호" },
      { w: [-1, -1], text: "웃으면서 ‘마음에 불 지펴주면 그게 진짜죠’ 해준다. 험한 세상, 바보 같은 부적이라도 용기 주면 장땡이야.", receipt: "용기만 주면 장땡이라며 가짜 돌멩이 응원" }
    ]
  },
  {
    id: "q10", pair: "D", genre: "가상", axes: [1, 2],
    title: "끝나지 않는 다리 통금",
    prompt: "폭우로 다리가 약해지자 시 의회가 밤 9시 통금과 허가증 제도를 걸었어요. 사고는 반으로 줄었지만, 날 맑아진 지 몇 주가 지나도 공사는 질질 끌리고 야간 노동자랑 가족들만 발 묶인 상태.",
    options: [
      { w: [1, 1], text: "허가증 규정 지키고 이웃들도 좀만 더 참자고 한다. 각자 급하다고 예외 만들기 시작하면 안전망 무너져.", receipt: "몇 주째 이어진 다리 통금 이웃들과 준수" },
      { w: [1, -1], text: "주민들 모아서 직접 보행교 보강하고 자치 통행로 연다. 책상머리 공무원보다 여기 사는 우리가 사정을 더 잘 알지.", receipt: "공무원 패스하고 주민들과 자치 통행로 개통" },
      { w: [-1, 1], text: "밤 9시 전에 집에 들어가서 내 서류만 챙긴다. 괜히 엮이지 않고 의회가 통제해 주는 게 내 신변엔 제일 안전해.", receipt: "밤 9시 전 얌전히 귀가해 내 서류만 챙김" },
      { w: [-1, -1], text: "필요할 때 당당히 건너고 위험도 내가 진다. 남 미끄러질까 봐 평생 통행증 끊고 사는 건 삶이 아니야.", receipt: "통금 무시하고 내 책임하에 다리 대놓고 횡단" }
    ]
  },
  {
    id: "q11", pair: "E", genre: "현실", axes: [1, 3],
    title: "폭우 속 기차 결항",
    prompt: "친구 5명이랑 주말 여행 갔는데 폭우로 기차가 취소됐어요. 일정 붕괴, 배고픈 친구 둘은 슬슬 예민해져서 날 세우는 중. 아무도 결정을 못 내리네요.",
    options: [
      { w: [1, 1], text: "교통 앱 켜서 대체 경로 두 개 시간·비용 정리한 뒤, 제일 효율적인 안으로 투표 붙인다.", receipt: "망한 친구 여행 교통 최적화 투표장으로 전환" },
      { w: [1, -1], text: "일정표 다 접고 일단 제일 가까운 따뜻한 카페로 다 끌고 간다. 배 채우고 기분부터 풀어야 다음이 있지.", receipt: "일정표 접고 예민한 친구들 밥부터 먹임" },
      { w: [-1, 1], text: "제일 빠른 대체 열차 찾아서 ‘나 2시 15분 차 탈게, 탈 사람 와!’ 하고 플랫폼으로 먼저 간다.", receipt: "내 기차만 딱 정하고 친구 안 기다리고 출발" },
      { w: [-1, -1], text: "‘한 시간 뒤에 보자~’ 하고 혼자 비 오는 골목 산책하러 빠진다. 예민한 다섯 명 보모 노릇은 여행이 아니지.", receipt: "친구 보모 노릇 싫어서 비 오는 골목 혼자 산책" }
    ]
  },
  {
    id: "q12", pair: "F", genre: "현실", axes: [2, 3],
    title: "눈치 야근 대치전",
    prompt: "인턴 첫 주. 할 일이 40분 전에 다 끝났는데도 팀장님이 가방 쌀 때까지 아무도 못 일어나는 암묵적 룰이 있어요. 다들 키보드만 치는 척하는 중.",
    options: [
      { w: [1, 1], text: "공식 퇴근 시간은 칼같이 지키되, ‘업무 끝나면 자율 퇴근’ 명문화 건의를 올린다. 규칙은 합리적이어야지.", receipt: "공식 퇴근 시간 지키며 명문화 건의서 제출" },
      { w: [1, -1], text: "일단 앉아서 분위기 맞춘다. 좀 웃기긴 해도 조직의 조용한 리듬이랑 예의 맞춰주는 게 서로 편해.", receipt: "분위기 맞춘다며 40분간 눈치 야근 감수" },
      { w: [-1, 1], text: "할 일 끝나면 가방 싼다. 누가 눈치 주면 해맑게 ‘혹시 남은 업무 있을까요?’ 하고 물어봐야지.", receipt: "칼퇴 짐 싸며 ‘남은 업무 있나요?’ 역질문" },
      { w: [-1, -1], text: "끝난 순간 인사하고 바로 퇴근한다. 일하는 척 연기 쇼 하느니 차라리 욕먹고 말지.", receipt: "눈치 야근 연기 쇼 질려서 뒤 안 보고 칼퇴" }
    ]
  },
  {
    id: "q13", pair: "A", genre: "현실", axes: [0, 1],
    title: "조별과제 프리라이더",
    prompt: "발표 12시간 전! 조원 한 명이 자기 파트를 한 글자도 안 쓰고 잠수 탔어요. 나머지 조원들은 전부 제시간에 끝낸 상태.",
    options: [
      { w: [1, 1], text: "남은 조원들이랑 빈 파트 나눠 메우고, 교수님께 실제 기여도를 사실대로 보고한다. 팀도 살리고 공적도 정확하게.", receipt: "잠수 조원 파트 메우고 기여도 정직 보고" },
      { w: [1, -1], text: "그 사람 이름 박힌 빈 슬라이드는 그대로 두고 내 파트만 완벽하게 다듬는다. 남의 태만까지 덮어줄 의무는 없어.", receipt: "프리라이더 슬라이드 텅 빈 채로 발표 올림" },
      { w: [-1, 1], text: "조용히 다 같이 메우고 끝낸다. 학점 방어하고 빨리 털어버리는 게 괜히 싸움 키우는 것보다 남는 장사야.", receipt: "학점 방어하려 잠수 조원 몫 조용히 덮어줌" },
      { w: [-1, -1], text: "내가 그 파트까지 다 갈아엎고 핵심 발표도 내가 맡는다. 내 학점 망치는 건 못 참고, 내가 했으면 스포트라이트도 내 거지.", receipt: "프리라이더 몫 다 갈아엎고 메인 발표 독차지" }
    ]
  },
  {
    id: "q14", pair: "F", genre: "기묘", axes: [2, 3],
    title: "정확도 99% AI 판사",
    prompt: "미래 도시에서 뇌물·편견 제로, 법 해석 정확도 99%인 오픈소스 AI 민사·세무 판사를 도입했어요. 단, 시민들은 판결에 무조건 승복해야 함.",
    options: [
      { w: [1, 1], text: "무조건 찬성! 투명하게 검증된 시스템이 인간 판사 편견이랑 비리를 없애는데 반대할 이유가 없잖아.", receipt: "뇌물 없는 99% AI 판사에게 사법권 흔쾌히 위임" },
      { w: [1, -1], text: "동네 배심원단이 인간적 사정을 같이 살피는 조건에서만 찬성. 법도 살아 숨 쉬는 사람 관계 속에서 굴러야지.", receipt: "AI 판결에도 사람 냄새 나는 이웃 배심원 요구" },
      { w: [-1, 1], text: "반대하고 공개 토론 요구한다. 시민이 질문하고 따져 물을 수 없는 자동 기계에 정의를 외주 줄 순 없어.", receipt: "따져 물을 수 없는 자동 AI 판사 공개 거부" },
      { w: [-1, -1], text: "첫날부터 보이콧. 깔끔한 엑셀 판사 밑에서 얌전히 사는 건 정의가 아니라 그냥 사육당하는 거야.", receipt: "엑셀 판사 밑에서 사육당하기 싫다며 바로 보이콧" }
    ]
  }
];

const Q15_FINAL_BOSS = {
  id: "q15", genre: "최종 보스",
  title: "테세우스의 트롤리",
  prompt: "어두운 동굴에 묶여 그림자만 보던 당신 무릎에 투명화 반지(기게스의 반지)가 뚝 떨어졌어요. 동굴 밖엔 5명을 향해 폭주하는 트롤리가 달리는데, 부품이 싹 교체돼서 법적으로 같은 트롤리인지도 애매함. 선로 옆 도끼 살인마는 “네 절친 저기 탔냐?” 정중히 묻고, 빈 선로 위엔 털 다 뽑힌 닭 한 마리가 어슬렁거려요. 자, 어떡할래요?",
  options: [
    {
      nudge: [0.05, 0.05, 0.05, 0.05],
      badge: "이용약관 정독자",
      text: "거짓말은 보편 법칙 위반이니 살인마한테 사실대로 답하고, 철도 면허 없으니까 레버는 안 건드림. 반지는 분실물 센터에 접수."
    },
    {
      nudge: [-0.05, -0.05, 0.05, 0.05],
      badge: "아포칼립스 엑셀 설계자",
      text: "반지 끼고 살인마 다리 건 뒤, 레버 당겨서 5명 구하고(닭아 미안, 5 대 1이야), 시청에 무면허 긴급 재난 대응 비용 청구."
    },
    {
      nudge: [0.05, -0.05, -0.05, -0.05],
      badge: "전제 파괴범",
      text: "반지 끼고 동굴 걸어 나와서 털 뽑힌 닭 번쩍 들고 살인마 얼굴에 들이밀며 “보라, 인간이다!” 외친 뒤 집에 감."
    },
    {
      nudge: [-0.05, 0.05, -0.05, -0.05],
      badge: "제4의 벽 분쇄기",
      text: "저주받은 반지 집어 던지고 동굴 사람들 다 풀어준 뒤, 비상 브레이크 쑤셔 박아 닭까지 전원 살리고 살인마한텐 자연으로 돌아가 힐링하라고 함."
    }
  ]
};

const TWIN_PAIRS = [
  ["q1", "q7"], ["q8", "q2"], ["q3", "q9"],
  ["q4", "q10"], ["q11", "q5"], ["q12", "q14"]
];

const HYPOCRISY_TIERS = [
  { max: 15, title: "디오게네스의 깨진 밥그릇", desc: "위선 제로, 소름 돋는 일관성. 아이가 손으로 물 마시는 거 보고 마지막 밥그릇마저 버린 디오게네스급이에요. 친구들이 당신 뚝심을 살짝 무서워할지도." },
  { max: 35, title: "아리스토텔레스의 ‘상황 봐서’ 면허", desc: "정상적이고 유연한 인간! 커피 쏟은 일과 국가 위기를 똑같이 취급하지 않을 정도의 건강한 융통성이 있네요." },
  { max: 55, title: "세네카의 황금 별장", desc: "선택적 이상주의자. 자발적 청빈을 찬양하는 명문을 쓰면서 로마 최고 부자로 살았던 세네카 스타일! 신념이 주말을 망치기 직전까지만 단단하군요." },
  { max: 75, title: "쇼펜하우어의 계단", desc: "이론과 실전의 거대한 틈. 모든 생명에 대한 자비를 설파해 놓고 시끄러운 이웃을 계단에서 밀어 평생 배상금 물었던 수준이에요." },
  { max: 100, title: "공인 장 자크 루소", desc: "올림픽 금메달급 내로남불. 육아 교육서의 바이블 《에밀》을 써놓고 정작 친자식 다섯을 보육원에 보낸 경지! 가상 세계에선 성인군자, 현실에선 광기." }
];

/* =========================================================================
   PART 2: MATH & SHUFFLE ENGINE
   ========================================================================= */

function shuffleArray(arr) {
  const c = [...arr];
  for (let i = c.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [c[i], c[j]] = [c[j], c[i]];
  }
  return c;
}

function buildQuizDeck() {
  const forbiddenClose = [...TWIN_PAIRS, ["q6", "q12"]];
  let order = shuffleArray(CORE_QUESTIONS);

  for (let attempt = 0; attempt < 250; attempt++) {
    const cand = shuffleArray(CORE_QUESTIONS);
    const pos = {};
    cand.forEach((q, idx) => { pos[q.id] = idx; });
    if (forbiddenClose.every(([a, b]) => Math.abs(pos[a] - pos[b]) >= 3)) {
      order = cand;
      break;
    }
  }

  const deck = order.map(q => ({ ...q, shuffledOptions: shuffleArray(q.options) }));
  deck.push({ ...Q15_FINAL_BOSS, shuffledOptions: shuffleArray(Q15_FINAL_BOSS.options) });
  return deck;
}

function euclidean4D(a, b) {
  let s = 0;
  for (let i = 0; i < 4; i++) s += (a[i] - b[i]) ** 2;
  return Math.sqrt(s);
}

function computeSoftmax(userVec) {
  const list = Object.values(PHILOSOPHERS).map(p => ({ ...p, dist: euclidean4D(userVec, p.coords) }));
  const exps = list.map(p => Math.exp(-p.dist / SOFTMAX_TEMP));
  const total = exps.reduce((a, b) => a + b, 0);
  return list
    .map((p, i) => ({ ...p, pct: (exps[i] / total) * 100 }))
    .sort((a, b) => a.dist - b.dist);
}

function scoreQuiz(deck, chosen) {
  const sum = [0, 0, 0, 0];
  const pos = [0, 0, 0, 0];
  const neg = [0, 0, 0, 0];
  const byId = {};

  deck.forEach((q, i) => {
    const opt = chosen[i];
    byId[q.id] = { q, opt };
    if (q.id === "q15") return;
    q.axes.forEach((ax, localIdx) => {
      const v = opt.w[localIdx];
      sum[ax] += v;
      if (v > 0) pos[ax]++; else neg[ax]++;
    });
  });

  let userVec = sum.map(v => v / 7);
  let ranked = computeSoftmax(userVec);

  const q15Opt = byId["q15"].opt;
  if (Math.abs(ranked[0].pct - ranked[1].pct) < 0.5) {
    userVec = userVec.map((v, i) => v + q15Opt.nudge[i]);
    ranked = computeSoftmax(userVec);
  }

  const top1 = ranked[0], top2 = ranked[1];
  const key = [top1.id, top2.id].sort().join("+");
  const hybrid = CURSED_HYBRIDS[key] || {
    title: `「${top2.modifier} ${top1.noun}」`,
    desc: `뼈대는 ${top1.shortName}인데, 결정적 순간마다 ${top2.shortName}의 기질이 튀어나와 주변을 혼란에 빠뜨리는 조합.`
  };

  let minSum = 0;
  for (let i = 0; i < 4; i++) minSum += Math.min(pos[i], neg[i]);
  const hAxis = (minSum / 12) * 100;

  let twinPts = 0;
  let worst = { flips: -1, light: null, heavy: null };
  TWIN_PAIRS.forEach(([lId, hId]) => {
    const a = byId[lId].opt, b = byId[hId].opt;
    let flips = 0;
    if (a.w[0] !== b.w[0]) flips++;
    if (a.w[1] !== b.w[1]) flips++;
    twinPts += flips === 2 ? 3 : flips === 1 ? 1 : 0;
    if (flips > worst.flips) worst = { flips, light: a, heavy: b };
  });

  const q6Opt = byId["q6"].opt, q12Opt = byId["q12"].opt;
  let receiptText = "";
  if (q6Opt.w[0] === 1 && q12Opt.w[0] === -1) {
    receiptText = `「${q6Opt.receipt}」 해놓고, 정작 현실에선 「${q12Opt.receipt}」 시전.`;
  } else if (worst.flips === 0) {
    receiptText = "무서울 정도로 완벽한 일관성. 쌍둥이 함정 6개를 눈 하나 깜짝 안 하고 다 통과해 버림.";
  } else {
    receiptText = `「${worst.light.receipt}」 해놓고, 정작 판 바뀌니까 「${worst.heavy.receipt}」 시전.`;
  }

  const hTwin = (twinPts / 18) * 100;
  const hypocrisyScore = Math.round(0.4 * hAxis + 0.6 * hTwin);
  const hypocrisyTier = HYPOCRISY_TIERS.find(t => hypocrisyScore <= t.max) || HYPOCRISY_TIERS[4];

  return { ranked, hybrid, bossBadge: q15Opt.badge, hypocrisyScore, hypocrisyTier, receiptText };
}

/* =========================================================================
   PART 3: UI RENDERING & PNG SCREENSHOT CAPTURE
   ========================================================================= */

const LETTERS = ["A", "B", "C", "D"];
let activeDeck = [], currentIdx = 0, answers = [];
const $ = id => document.getElementById(id);

function showScreen(id) {
  document.querySelectorAll(".screen").forEach(s => s.classList.remove("active"));
  $(id).classList.add("active");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderPortraitFrame(p) {
  if (p.portraitImg) {
    return `<img src="${p.portraitImg}" alt="${p.name}" crossorigin="anonymous">`;
  }
  return `
    <div class="museum-plaque-art" style="background: linear-gradient(160deg, ${p.color}, #14161a);">
      <span class="plaque-monogram">${p.monogram}</span>
      <span class="plaque-latin">${p.latin}</span>
      <span class="plaque-era">${p.dates}</span>
    </div>
  `;
}

function startQuiz() {
  activeDeck = buildQuizDeck();
  currentIdx = 0;
  answers = [];
  $("png-fallback-wrap").innerHTML = "";
  $("save-status").textContent = "";
  showScreen("screen-quiz");
  renderQuestion();
}

function renderQuestion() {
  const q = activeDeck[currentIdx];
  $("q-counter").textContent = `${String(currentIdx + 1).padStart(2, "0")} / 15`;
  $("q-genre").textContent = q.genre;
  $("btn-back").disabled = currentIdx === 0;
  $("progress-fill").style.width = `${((currentIdx + 1) / 15) * 100}%`;
  $("q-title").textContent = q.title;
  $("q-prompt").textContent = q.prompt;

  const list = $("q-options");
  list.innerHTML = "";
  q.shuffledOptions.forEach((opt, i) => {
    const btn = document.createElement("button");
    btn.className = "opt-btn";
    btn.type = "button";
    btn.innerHTML = `<span class="opt-key">${LETTERS[i]}</span><span>${opt.text}</span>`;
    btn.addEventListener("click", () => {
      answers[currentIdx] = opt;
      if (currentIdx < activeDeck.length - 1) {
        currentIdx++;
        renderQuestion();
      } else {
        renderResult(scoreQuiz(activeDeck, answers));
        showScreen("screen-result");
      }
    });
    list.appendChild(btn);
  });
}

function renderDistanceMap(top4) {
  const cx = 200, cy = 145, maxDist = 2.8, maxR = 105;
  const sc = d => Math.min((d / maxDist) * maxR, maxR);
  const angles = [-140, -40, 40, 140];
  const rings = [
    { d: 0.7, label: "영혼의 룸메 (0.7)" },
    { d: 1.3, label: "사상적 혈연 (1.3)" },
    { d: 2.0, label: "서먹한 이웃 (2.0)" }
  ];

  const ringsSvg = rings.map(r => {
    const rad = sc(r.d);
    return `
      <circle cx="${cx}" cy="${cy}" r="${rad}" fill="none" stroke="#b8892d" stroke-width="1" stroke-dasharray="3 4" opacity="0.7"/>
      <text x="${cx}" y="${cy - rad - 3}" text-anchor="middle" font-size="9" fill="#6e685f" font-family="Noto Sans KR, sans-serif">${r.label}</text>
    `;
  }).join("");

  const nodesSvg = top4.map((p, idx) => {
    const rad = sc(p.dist), radAngle = (angles[idx] * Math.PI) / 180;
    const x = cx + Math.cos(radAngle) * rad, y = cy + Math.sin(radAngle) * rad;
    const align = Math.cos(radAngle) < 0 ? "end" : "start";
    const dx = Math.cos(radAngle) < 0 ? -9 : 9;
    return `
      <line x1="${cx}" y1="${cy}" x2="${x}" y2="${y}" stroke="${p.color}" stroke-width="1.8" stroke-dasharray="${idx === 0 ? '' : '3 2'}"/>
      <circle cx="${x}" cy="${y}" r="${idx === 0 ? 7 : 5.5}" fill="${p.color}" stroke="#121212" stroke-width="1.5"/>
      <text x="${x + dx}" y="${y - 2}" text-anchor="${align}" font-size="11.5" font-weight="700" fill="#121212" font-family="Noto Sans KR, sans-serif">#${idx + 1} ${p.shortName}</text>
      <text x="${x + dx}" y="${y + 11}" text-anchor="${align}" font-size="9.5" fill="#6e685f" font-family="Noto Sans KR, sans-serif">d = ${p.dist.toFixed(2)}</text>
    `;
  }).join("");

  return `
    <svg viewBox="0 0 400 290" xmlns="http://www.w3.org/2000/svg">
      ${ringsSvg}${nodesSvg}
      <circle cx="${cx}" cy="${cy}" r="14" fill="#121212"/>
      <text x="${cx}" y="${cy + 3.5}" text-anchor="middle" font-size="10" font-weight="700" fill="#fff" font-family="Noto Sans KR, sans-serif">나</text>
    </svg>
  `;
}

function renderResult(res) {
  const top1 = res.ranked[0], top3 = res.ranked.slice(0, 3), top4 = res.ranked.slice(0, 4);
  const nemesis = res.ranked[res.ranked.length - 1];

  $("res-hybrid-title").textContent = res.hybrid.title;
  $("res-hybrid-desc").textContent = res.hybrid.desc;
  $("res-boss-badge").textContent = res.bossBadge;

  $("res-kin-frame").innerHTML = renderPortraitFrame(top1);
  $("res-kin-pct").textContent = Math.round(top1.pct);
  $("res-kin-name").textContent = top1.name;
  $("res-kin-greeting").textContent = top1.greeting;

  const callout = $("res-callout");
  if (top1.pct >= 60) {
    callout.className = "callout-strip purist";
    callout.innerHTML = `<span class="callout-tag">⚠ 순혈 경보 (${Math.round(top1.pct)}%)</span>${top1.puristAlert}`;
  } else {
    callout.className = "callout-strip daily";
    callout.innerHTML = `<span class="callout-tag">일상 생존 스탯</span>${top1.dailyLife}`;
  }

  $("res-bars").innerHTML = top3.map(p => {
    const pct = Math.round(p.pct);
    return `
      <div>
        <div class="bar-head"><span>${p.name}</span><span style="color:${p.color}">${pct}%</span></div>
        <div class="bar-track"><div class="bar-fill" style="width:${pct}%; background:${p.color};"></div></div>
        <p class="bar-sub">${p.blurb}</p>
      </div>
    `;
  }).join("");

  const debris = Math.max(0, 100 - top3.reduce((acc, p) => acc + Math.round(p.pct), 0));
  $("res-debris").textContent = `+ 나머지 5명의 미세 사상 성분 ${debris}%`;

  $("res-nemesis-name").textContent = nemesis.name;
  $("res-nemesis-heckle").textContent = nemesis.heckle;
  $("res-2am-quote").textContent = top1.quote2am;

  $("res-hyp-tier").textContent = res.hypocrisyTier.title;
  $("res-hyp-score").textContent = `${res.hypocrisyScore}%`;
  $("res-hyp-desc").textContent = res.hypocrisyTier.desc;
  $("res-hyp-receipt").textContent = res.receiptText;

  $("res-distance-map").innerHTML = renderDistanceMap(top4);
}

async function saveScreenshot() {
  const status = $("save-status");
  const fallbackWrap = $("png-fallback-wrap");
  if (typeof html2canvas === "undefined") {
    status.textContent = "스크린샷 모듈 불러오는 중! 잠시 후 다시 눌러주세요.";
    return;
  }

  status.textContent = "결과 카드 이미지로 굽는 중...";
  try {
    const card = $("capture-card");
    const canvas = await html2canvas(card, {
      scale: 2,
      backgroundColor: "#fffdf8",
      useCORS: true
    });
    const dataUrl = canvas.toDataURL("image/png");

    const link = document.createElement("a");
    link.download = "philosopher-cocktail-result.png";
    link.href = dataUrl;
    link.click();

    fallbackWrap.innerHTML = `
      <p>자동 저장이 안 됐다면 아래 이미지를 꾹 눌러서(PC는 우클릭) 저장하세요!</p>
      <img src="${dataUrl}" alt="철학자 배합 테스트 결과 이미지">
    `;
    status.textContent = "이미지 완성!";
  } catch (err) {
    status.textContent = "이미지 생성 중 에러가 났어요. 화면 캡처를 이용해 주세요!";
  }
}

$("btn-start").addEventListener("click", startQuiz);
$("btn-retry").addEventListener("click", startQuiz);
$("btn-save-img").addEventListener("click", saveScreenshot);
$("btn-back").addEventListener("click", () => {
  if (currentIdx > 0) { currentIdx--; renderQuestion(); }
});
