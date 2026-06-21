// Seoul Public Toilet Map Dataset
// Includes standard Seoul tourist areas and high-density Korea University Anam Campus toilets.
// Enhanced with specific toilet parameters: Stalls Count (칸 수), Toilet Paper (휴지 유무), Bidet (비데 유무).

window.toiletData = [
  // ================= KOREA UNIVERSITY AREA =================
  {
    id: "ku-hana-square",
    name: "고려대학교 하나스퀘어 지하화장실",
    lat: 37.5843,
    lng: 127.0270,
    address: "서울특별시 성북구 안암로 145 고려대학교 자연계캠퍼스 하나스퀘어 B1층",
    district: "성북구",
    opens24h: false,
    hasDisabled: true,
    hasDiaperTable: true,
    hasEmergencyBell: true,
    // Specific Toilet Parameters
    stallsCount: { maleClosets: 4, maleUrinals: 5, femaleClosets: 6 },
    hasToiletPaper: true,
    hasBidet: true,
    cleanlinessRating: 4.8,
    category: "ku",
    description: "고대 자연계의 심장, 하나스퀘어 지하 1층 열람실 부근에 위치한 화장실입니다. 냉난방이 매우 잘 되며 대학교 시설 관리팀에서 수시로 청소하여 매우 깨끗합니다. 모든 양변기에 최신 비데가 설치되어 있습니다.",
    reviews: [
      { author: "고대생99", rating: 5, date: "2026-06-15", text: "시험기간에 열공하다가 가기 딱 좋습니다. 항상 깨끗하고 비누도 잘 채워져 있어요." },
      { author: "호랑이학번", rating: 4, date: "2026-06-10", text: "시설은 최고인데 시험기간 밤샘 때는 학생증 태그해야 들어갈 수 있어요." },
      { author: "KU_Reader", rating: 5, date: "2026-05-28", text: "최근 리모델링해서 화장대도 넓고 정말 쾌적합니다!" }
    ]
  },
  {
    id: "ku-central-library",
    name: "고려대학교 중앙도서관 공중화장실",
    lat: 37.5878,
    lng: 127.0315,
    address: "서울특별시 성북구 안암로 145 고려대학교 인문계캠퍼스 중앙도서관 1층",
    district: "성북구",
    opens24h: false,
    hasDisabled: true,
    hasDiaperTable: false,
    hasEmergencyBell: true,
    // Specific Toilet Parameters
    stallsCount: { maleClosets: 3, maleUrinals: 4, femaleClosets: 5 },
    hasToiletPaper: true,
    hasBidet: true,
    cleanlinessRating: 4.5,
    category: "ku",
    description: "인문계캠퍼스 중앙도서관 로비 옆에 위치해 있습니다. 클래식하고 정숙한 분위기이며 청결도가 우수합니다. 비데는 홀수 번호 칸에만 설치되어 있습니다.",
    reviews: [
      { author: "철학과도비", rating: 4, date: "2026-06-18", text: "책 읽다가 머리 식힐 때 가기 좋습니다. 조용하고 깨끗해요." },
      { author: "CrimsonTiger", rating: 5, date: "2026-06-02", text: "관리가 아주 잘 되어 있습니다. 손 건조기도 다이슨이라 좋아요." }
    ]
  },
  {
    id: "ku-anam-station",
    name: "지하철 6호선 안암역 내부 화장실",
    lat: 37.5862,
    lng: 127.0293,
    address: "서울특별시 성북구 안암로 지하 156 (안암역 지하 1층 대합실 내부)",
    district: "성북구",
    opens24h: false,
    hasDisabled: true,
    hasDiaperTable: true,
    hasEmergencyBell: true,
    // Specific Toilet Parameters
    stallsCount: { maleClosets: 2, maleUrinals: 3, femaleClosets: 4 },
    hasToiletPaper: true,
    hasBidet: false,
    cleanlinessRating: 4.1,
    category: "ku",
    description: "6호선 안암역 개찰구 안쪽에 위치한 화장실입니다. 승차 전후로 이용하기 매우 편리하며, 지하철 공사 주관으로 위생 상태가 상시 관리됩니다. 비데는 별도 설치되어 있지 않습니다.",
    reviews: [
      { author: "통학생", rating: 4, date: "2026-06-20", text: "개찰구 안쪽에 있어서 전철 타기 전에 급할 때 최고입니다." },
      { author: "김철수", rating: 4, date: "2026-05-19", text: "출퇴근 시간에 조금 붐비긴 하지만 깔끔하게 청소되어 있습니다." }
    ]
  },
  {
    id: "ku-aegineung",
    name: "고려대학교 애기능 광장 화장실",
    lat: 37.5848,
    lng: 127.0279,
    address: "서울특별시 성북구 안암로 145 고려대학교 이과대학 애기능동산 지하 1층",
    district: "성북구",
    opens24h: false,
    hasDisabled: false,
    hasDiaperTable: false,
    hasEmergencyBell: true,
    // Specific Toilet Parameters
    stallsCount: { maleClosets: 2, maleUrinals: 2, femaleClosets: 3 },
    hasToiletPaper: false, // Paper might be missing
    hasBidet: false,
    cleanlinessRating: 3.8,
    category: "ku",
    description: "이공계캠퍼스 애기능동산 아래 동아리 방 근처에 위치한 화장실입니다. 야외 활동이나 동아리 모임 시 접근성이 좋으나 노후화가 조금 진행되었습니다. 휴지가 자주 떨어지니 입구 자판기를 확인하세요.",
    reviews: [
      { author: "공대생A", rating: 3, date: "2026-06-11", text: "동아리방 바로 옆이라 편리한데 시설이 좀 낡았어요. 휴지가 가끔 없습니다." },
      { author: "생명대", rating: 4, date: "2026-05-30", text: "최근에 배관 공사를 해서 냄새가 많이 덜해졌습니다." }
    ]
  },
  {
    id: "ku-minju-square",
    name: "고려대학교 민주광장 학생회관 화장실",
    lat: 37.5872,
    lng: 127.0305,
    address: "서울특별시 성북구 안암로 145 고려대학교 인문계 학생회관 1층",
    district: "성북구",
    opens24h: false,
    hasDisabled: true,
    hasDiaperTable: false,
    hasEmergencyBell: true,
    // Specific Toilet Parameters
    stallsCount: { maleClosets: 3, maleUrinals: 3, femaleClosets: 4 },
    hasToiletPaper: true,
    hasBidet: false,
    cleanlinessRating: 3.9,
    category: "ku",
    description: "민주광장 바로 앞 학생회관 건물 1층 우측에 있는 화장실입니다. 유동인구가 매우 많아 피크타임(점심시간)에는 붐비는 편입니다. 비데는 없으며 휴지는 기본 비치되어 있습니다.",
    reviews: [
      { author: "동아리연합", rating: 4, date: "2026-06-14", text: "학생회관 들를 때 가기 좋습니다. 가끔 휴지가 떨어질 때가 있으니 주의하세요." },
      { author: "KU_Lion", rating: 3.5, date: "2026-06-01", text: "유동인구가 많아서인지 청소 직후가 아니면 조금 어질러져 있긴 합니다." }
    ]
  },
  {
    id: "ku-hospital",
    name: "고려대학교 안암병원 로비 공중화장실",
    lat: 37.5866,
    lng: 127.0253,
    address: "서울특별시 성북구 인촌로 73 고려대안암병원 신관 1층 로비",
    district: "성북구",
    opens24h: true,
    hasDisabled: true,
    hasDiaperTable: true,
    hasEmergencyBell: true,
    // Specific Toilet Parameters
    stallsCount: { maleClosets: 5, maleUrinals: 6, femaleClosets: 8 },
    hasToiletPaper: true,
    hasBidet: true,
    cleanlinessRating: 4.9,
    category: "ku",
    description: "안암병원 신관 1층 로비에 위치한 최고급 화장실입니다. 병원 시설 특성상 매우 철저하게 소독 및 청소가 이루어지며, 비상벨 및 완벽한 장애인 편의시설이 구비되어 있습니다. 전 칸 비데와 손세정제, 위생 휴지가 항시 보충됩니다.",
    reviews: [
      { author: "안전제일", rating: 5, date: "2026-06-21", text: "진짜 병원 화장실이라 위생은 서울시 탑급입니다. 소독 냄새 나고 완벽해요." },
      { author: "보호자", rating: 5, date: "2026-06-12", text: "장애인용 칸이 매우 넓고 휠체어 진입이 아주 부드럽습니다. 감탄하고 가요." }
    ]
  },
  {
    id: "ku-lyceum",
    name: "고려대학교 미디어관 1층 화장실",
    lat: 37.5890,
    lng: 127.0325,
    address: "서울특별시 성북구 안암로 145 고려대학교 미디어관 1층",
    district: "성북구",
    opens24h: false,
    hasDisabled: true,
    hasDiaperTable: true,
    hasEmergencyBell: true,
    // Specific Toilet Parameters
    stallsCount: { maleClosets: 3, maleUrinals: 4, femaleClosets: 4 },
    hasToiletPaper: true,
    hasBidet: true,
    cleanlinessRating: 4.7,
    category: "ku",
    description: "미디어관 1층 시네마트랩 극장 옆에 있는 고품격 화장실입니다. 채광이 잘 들며 인테리어가 매우 현대적이고 청결합니다. 스마트 비데가 양변기에 장착되어 있습니다.",
    reviews: [
      { author: "미디어학부", rating: 5, date: "2026-06-19", text: "미디어관 화장실은 고대 최고 명소 중 하나죠. 깔끔함의 정석입니다." },
      { author: "KUTV", rating: 4, date: "2026-05-25", text: "음악도 잔잔하게 흘러나와서 마음에 안정감을 줍니다." }
    ]
  },
  {
    id: "ku-gym",
    name: "고려대학교 화정체육관 공중화장실",
    lat: 37.5910,
    lng: 127.0275,
    address: "서울특별시 성북구 안암로 145 고려대학교 녹지캠퍼스 화정체육관 1층",
    district: "성북구",
    opens24h: false,
    hasDisabled: true,
    hasDiaperTable: false,
    hasEmergencyBell: true,
    // Specific Toilet Parameters
    stallsCount: { maleClosets: 6, maleUrinals: 8, femaleClosets: 10 },
    hasToiletPaper: true,
    hasBidet: false,
    cleanlinessRating: 4.2,
    category: "ku",
    description: "화정체육관 로비에 있는 대형 화장실입니다. 콘서트나 체육대회 등 대형 행사 시 개방되며 칸수가 아주 많습니다. 대형 화장지 롤이 비치되어 있으나 비데는 미설치 상태입니다.",
    reviews: [
      { author: "운동마니아", rating: 4, date: "2026-06-03", text: "운동 끝나고 샤워실 갈 때 가기 좋습니다. 공간이 아주 큽니다." },
      { author: "콘서트팬", rating: 4.5, date: "2026-05-15", text: "행사 때 사람이 엄청 몰렸는데도 칸수가 많아서 금방 차례가 왔습니다." }
    ]
  },
  {
    id: "ku-station-exit",
    name: "고려대역 1번 출구 공중화장실",
    lat: 37.5904,
    lng: 127.0362,
    address: "서울특별시 동대문구 왕산로 지하 320 (고려대역 지하 1층 대합실 내부)",
    district: "동대문구",
    opens24h: false,
    hasDisabled: true,
    hasDiaperTable: true,
    hasEmergencyBell: true,
    // Specific Toilet Parameters
    stallsCount: { maleClosets: 2, maleUrinals: 3, femaleClosets: 3 },
    hasToiletPaper: true,
    hasBidet: false,
    cleanlinessRating: 4.0,
    category: "ku",
    description: "6호선 고려대역(종암역) 개찰구 근처에 위치해 있습니다. 승강장 이동 전에 이용하기 편리합니다.",
    reviews: [
      { author: "종암주민", rating: 4, date: "2026-06-17", text: "출퇴근할 때 이용하기 좋고 시설도 깔끔해요." }
    ]
  },

  // ================= GENERAL SEOUL AREAS =================
  {
    id: "seoul-station",
    name: "KTX 서울역 서부 공중화장실",
    lat: 37.5546,
    lng: 126.9706,
    address: "서울특별시 중구 한강대로 405 (서울역 15번 출구 방면 지상)",
    district: "중구",
    opens24h: true,
    hasDisabled: true,
    hasDiaperTable: true,
    hasEmergencyBell: true,
    // Specific Toilet Parameters
    stallsCount: { maleClosets: 4, maleUrinals: 5, femaleClosets: 6 },
    hasToiletPaper: true,
    hasBidet: false,
    cleanlinessRating: 4.3,
    category: "seoul",
    description: "서울역 서부 광장 근처에 독립 건물로 있는 공중화장실입니다. 기차 이용객 및 유동인구가 많은 곳으로 청소 주기가 1시간으로 매우 짧습니다. 비데는 없지만 휴지 보충 속도는 최상입니다.",
    reviews: [
      { author: "Traveler", rating: 4, date: "2026-06-20", text: "역사에 사람 많을 때 밖으로 나와 여기 쓰면 쾌적합니다." },
      { author: "길바닥나그네", rating: 4.5, date: "2026-06-08", text: "24시간이라 밤늦게 기차 탈 때 정말 큰 도움이 되었습니다." }
    ]
  },
  {
    id: "seoul-myeongdong",
    name: "명동성당 앞 관광 안내소 공중화장실",
    lat: 37.5635,
    lng: 126.9846,
    address: "서울특별시 중구 명동길 74 (관광종합안내센터 내부)",
    district: "중구",
    opens24h: false,
    hasDisabled: true,
    hasDiaperTable: true,
    hasEmergencyBell: true,
    // Specific Toilet Parameters
    stallsCount: { maleClosets: 2, maleUrinals: 2, femaleClosets: 3 },
    hasToiletPaper: true,
    hasBidet: true,
    cleanlinessRating: 4.6,
    category: "seoul",
    description: "명동성당 바로 맞은편 관광센터 1층에 자리한 공중화장실입니다. 외국인 관광객 맞춤형으로 쾌적하게 꾸며져 있으며 영어/중국어/일어 안내문이 있습니다. 비데가 장착되어 있습니다.",
    reviews: [
      { author: "쇼핑왕", rating: 5, date: "2026-06-18", text: "명동 한복판에 화장실 찾기 진짜 힘든데 오아시스 같은 곳입니다!" },
      { author: "SeoulGuide", rating: 4, date: "2026-05-29", text: "안내센터 운영 시간에만 들어갈 수 있지만 정말 깨끗하게 유지됩니다." }
    ]
  },
  {
    id: "seoul-gangnam",
    name: "강남역 지하상가 2번출구 지하화장실",
    lat: 37.4979,
    lng: 127.0276,
    address: "서울특별시 강남구 강남대로 지하 396 (강남역 지하상가 내부)",
    district: "강남구",
    opens24h: false,
    hasDisabled: true,
    hasDiaperTable: false,
    hasEmergencyBell: true,
    // Specific Toilet Parameters
    stallsCount: { maleClosets: 4, maleUrinals: 6, femaleClosets: 6 },
    hasToiletPaper: true,
    hasBidet: false,
    cleanlinessRating: 3.5,
    category: "seoul",
    description: "하루 수십만 명이 이용하는 강남역 지하상가 내 공중화장실입니다. 항상 붐비므로 줄을 서야 할 때가 많지만 위생 상태는 청소팀이 철저히 관리하고 있습니다. 이용 인원이 너무 많아 비데는 없습니다.",
    reviews: [
      { author: "강남직장인", rating: 3, date: "2026-06-20", text: "사람이 엄청 많아서 줄이 길어요. 급할 때는 어쩔 수 없이 씁니다." },
      { author: "인사과장", rating: 4, date: "2026-06-11", text: "사람 밀리는 것 치고는 청소가 계속 되어 괜찮아요." }
    ]
  },
  {
    id: "seoul-hongdae",
    name: "홍대 어울마당로 야외 공중화장실",
    lat: 37.5575,
    lng: 126.9245,
    address: "서울특별시 마포구 어울마당로 125-1 (홍대 걷고싶은거리 광장)",
    district: "마포구",
    opens24h: true,
    hasDisabled: false,
    hasDiaperTable: false,
    hasEmergencyBell: true,
    // Specific Toilet Parameters
    stallsCount: { maleClosets: 2, maleUrinals: 2, femaleClosets: 2 },
    hasToiletPaper: false, // Often runs out
    hasBidet: false,
    cleanlinessRating: 3.2,
    category: "seoul",
    description: "홍대 버스킹 거리 광장 중앙에 위치한 원통형 야외 공중화장실입니다. 버스킹 구경꾼들과 거리 인파가 주로 사용합니다. 주말 저녁에는 다소 혼잡하고 어질러질 수 있으며 휴지가 자주 부족합니다.",
    reviews: [
      { author: "RockStar", rating: 3, date: "2026-06-20", text: "밤에는 맥주 드신 분들이 많아서 혼잡해요. 비상벨이 있는 건 다행입니다." },
      { author: "홍대나들이", rating: 3.5, date: "2026-06-05", text: "지상에 있어서 바로 찾기 편하지만 청결 상태는 SOSO입니다." }
    ]
  },
  {
    id: "seoul-yeouido",
    name: "여의도 한강공원 3호 공중화장실",
    lat: 37.5284,
    lng: 126.9332,
    address: "서울특별시 영등포구 여의동로 330 (여의도 한강공원 물빛광장 인근)",
    district: "영등포구",
    opens24h: true,
    hasDisabled: true,
    hasDiaperTable: true,
    hasEmergencyBell: true,
    // Specific Toilet Parameters
    stallsCount: { maleClosets: 3, maleUrinals: 4, femaleClosets: 4 },
    hasToiletPaper: true,
    hasBidet: false,
    cleanlinessRating: 3.7,
    category: "seoul",
    description: "한강공원 물빛광장과 너른들판 사이에 위치한 캡슐형 현대식 공중화장실입니다. 피크닉 시즌이나 벚꽃 축제 때 이용률이 매우 높으며 야외 공용 시설 치고 최신 설비를 자랑합니다. 비데는 없으나 화장지 디스펜서가 있습니다.",
    reviews: [
      { author: "치맥러버", rating: 4, date: "2026-06-19", text: "한강 피크닉 때 최고의 구세주. 음악도 나오고 물도 잘 나옵니다." },
      { author: "댕댕이집사", rating: 3, date: "2026-06-13", text: "주말 오후에는 사람이 꽉 차서 줄 서야 합니다. 화장지는 꼭 챙기시거나 내부 자판기 쓰세요." }
    ]
  },
  {
    id: "seoul-gyeongbokgung",
    name: "광화문광장 해치마당 공중화장실",
    lat: 37.5726,
    lng: 126.9770,
    address: "서울특별시 종로구 세종대로 172 (광화문광장 해치마당 지하 로비)",
    district: "종로구",
    opens24h: false,
    hasDisabled: true,
    hasDiaperTable: true,
    hasEmergencyBell: true,
    // Specific Toilet Parameters
    stallsCount: { maleClosets: 4, maleUrinals: 4, femaleClosets: 5 },
    hasToiletPaper: true,
    hasBidet: true,
    cleanlinessRating: 4.7,
    category: "seoul",
    description: "광화문광장 지하 해치마당 통로에 있는 신설 화장실입니다. 세련된 그레이 톤 타일과 따뜻한 조명, 장애인 편의시설이 완벽하며 서울시 안심화장실로 지정되어 불법카메라 감지 장치가 작동 중입니다. 최신 비데가 구비되어 있습니다.",
    reviews: [
      { author: "역사여행", rating: 5, date: "2026-06-16", text: "최근에 광장 새로 단장하면서 만들어서 그런지 정말 최고급 호텔급입니다." },
      { author: "안심이", rating: 5, date: "2026-06-04", text: "안심화장실 표지판이 있고 내부가 환하고 비상벨이 잘 보여서 여성이 안심하고 쓸 수 있어요." }
    ]
  },
  {
    id: "seoul-itaewon",
    name: "이태원 녹사평역 광장 야외 화장실",
    lat: 37.5345,
    lng: 126.9946,
    address: "서울특별시 용산구 녹사평대로 224 (이태원 입구 광장 부근)",
    district: "용산구",
    opens24h: true,
    hasDisabled: false,
    hasDiaperTable: false,
    hasEmergencyBell: true,
    // Specific Toilet Parameters
    stallsCount: { maleClosets: 2, maleUrinals: 2, femaleClosets: 2 },
    hasToiletPaper: true,
    hasBidet: false,
    cleanlinessRating: 3.6,
    category: "seoul",
    description: "녹사평역에서 이태원 메인 스트리트로 넘어가는 삼거리 광장에 위치한 공중화장실입니다. 밤늦게까지 이태원 유흥가를 이용하는 손님들이 자주 방문합니다. 비데는 없으며 화장지는 비교적 꾸준히 비치됩니다.",
    reviews: [
      { author: "ItaewonLive", rating: 4, date: "2026-06-15", text: "24시간 열려 있어 이태원 밤거리에서 매우 소중한 존재입니다." }
    ]
  },
  {
    id: "seoul-ddp",
    name: "동대문 DDP 어울림광장 공중화장실",
    lat: 37.5665,
    lng: 127.0092,
    address: "서울특별시 중구 을지로 281 (DDP 지하 2층 디자인거리 앞)",
    district: "중구",
    opens24h: false,
    hasDisabled: true,
    hasDiaperTable: true,
    hasEmergencyBell: true,
    // Specific Toilet Parameters
    stallsCount: { maleClosets: 3, maleUrinals: 4, femaleClosets: 5 },
    hasToiletPaper: true,
    hasBidet: true,
    cleanlinessRating: 4.8,
    category: "seoul",
    description: "동대문디자인플라자(DDP) 지하철 연결 통로 및 어울림광장에 인접한 화장실입니다. 자하 하디드의 미래지향적 건물 컨셉트에 맞춰 화장실 인테리어 또한 예술적으로 구현되었습니다. 청결하고 비데도 잘 설치되어 있습니다.",
    reviews: [
      { author: "DDP디자이너", rating: 5, date: "2026-06-14", text: "화장실 입구부터 곡선 디자인이 들어가 세련됐습니다. 위생 상태도 압도적으로 깨끗해요." },
      { author: "패션피플", rating: 4.5, date: "2026-05-31", text: "거울이 넓고 조명이 좋아서 코디 체크하거나 화장 수정하기 완벽한 환경입니다." }
    ]
  },
  {
    id: "seoul-lotte-tower",
    name: "송파 석촌호수 동호 공중화장실",
    lat: 37.5137,
    lng: 127.1026,
    address: "서울특별시 송파구 송파나루길 206 (석촌호수 산책로 지상)",
    district: "송파구",
    opens24h: true,
    hasDisabled: true,
    hasDiaperTable: true,
    hasEmergencyBell: true,
    // Specific Toilet Parameters
    stallsCount: { maleClosets: 3, maleUrinals: 3, femaleClosets: 4 },
    hasToiletPaper: true,
    hasBidet: true,
    cleanlinessRating: 4.4,
    category: "seoul",
    description: "롯데월드타워 바로 앞 석촌호수 산책로 동호 중간 지점에 위치한 전원풍 공중화장실입니다. 주민들의 산책이나 조깅 시 유용하게 사용되며, 송파구청에서 위생 관리를 집중 시행하고 친환경 비데 및 잔잔한 라디오 방송을 지원합니다.",
    reviews: [
      { author: "러너99", rating: 4, date: "2026-06-20", text: "러닝 뛰다가 급할 때 딱 쓰기 좋아요. 주변 경관이랑 잘 어우러진 외관입니다." },
      { author: "석촌커플", rating: 5, date: "2026-06-09", text: "데이트하다가 들렀는데 냄새도 하나도 안 나고 방향제 향기도 납니다. 강추." }
    ]
  }
];
