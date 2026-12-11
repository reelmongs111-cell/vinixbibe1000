export interface LifestyleScene {
  id: string;
  index: string;
  label: string;
  koreanTitle: string;
  caption: string;
  editorialNote: string;
  imageSrc: string;
  imageAlt: string;
  locationContext: string;
}

export interface ProductSpecRow {
  label: string;
  value: string;
  note?: string;
}

export interface ExpertiseGuideItem {
  id: string;
  code: string;
  title: string;
  summary: string;
  detail: string;
}

export interface ExperienceStepItem {
  id: string;
  step: string;
  context: string;
  title: string;
  guidance: string;
  caution: string;
}

export interface SafetyItem {
  id: string;
  category: string;
  title: string;
  points: string[];
}

export interface FaqEntry {
  id: string;
  question: string;
  answer: string;
}

export const HERO_MEDIA = {
  desktopSrc: '/src/assets/images/hero_penthouse_gentleman_1795186150575.jpg',
  desktopAlt: '자연광이 들어오는 모던한 펜트하우스에서 여유로운 표정으로 서 있는 50대 남성 — 비닉스(VINIX) 라이프스타일 캠페인',
  mobileSrc: '/src/assets/images/hero_penthouse_mobile_1795186150101.jpg',
  mobileAlt: '따뜻한 자연광 아래 세련된 네이비 재킷을 입은 50대 남성의 여유로운 모습 — 비닉스(VINIX) 공식 정보',
};

export const LIFESTYLE_SCENES: LifestyleScene[] = [
  {
    id: 'morning',
    index: '01',
    label: 'SCENE 01. MORNING',
    koreanTitle: '고요한 아침의 여유',
    caption: '하루를 여는 자연광과 따뜻한 커피 한 잔, 서두르지 않는 일상의 리듬.',
    editorialNote:
      '스스로를 돌보는 남성의 하루는 가장 조용한 아침 시간에서 시작됩니다. 균형 잡힌 생활 습관과 차분한 호흡이 하루의 품격을 만듭니다.',
    imageSrc: '/src/assets/images/lifestyle_morning_1795186150992.jpg',
    imageAlt: '햇살이 드는 원목 창가에서 베이지 니트를 입고 모닝 커피를 즐기는 50대 남성',
    locationContext: '자연광 · 모던 레지던스',
  },
  {
    id: 'business',
    index: '02',
    label: 'SCENE 02. BUSINESS',
    koreanTitle: '흔들림 없는 프로페셔널',
    caption: '수년간 쌓아온 경험에서 우러나오는 단단한 시선과 절제된 태도.',
    editorialNote:
      '과장된 표현 없이도 존재감이 전해지는 순간. 잘 재단된 네이비 수트처럼 절제된 자기 관리는 도심 속에서도 흔들리지 않는 기준이 됩니다.',
    imageSrc: '/src/assets/images/lifestyle_business_1795186151605.jpg',
    imageAlt: '세련된 네이비 수트를 입고 햇살 비치는 석조 회랑을 걷는 중장년 남성',
    locationContext: '도심 건축 회랑 · 비즈니스 데이',
  },
  {
    id: 'leisure',
    index: '03',
    label: 'SCENE 03. LEISURE',
    koreanTitle: '나만의 속도로 누리는 휴식',
    caption: '수평선 너머로 시선을 두며 온전한 쉼과 재충전을 누리는 오후.',
    editorialNote:
      '바쁜 일상에서 잠시 물러나 나만의 시간을 가꾸는 여유. 잘 쉰다는 것은 다음 여정을 준비하는 가장 성숙한 방식입니다.',
    imageSrc: '/src/assets/images/lifestyle_leisure_1795186151602.jpg',
    imageAlt: '해안 리조트 테라스에서 아이보리 린넨 셔츠를 입고 여유롭게 휴식하는 중장년 남성',
    locationContext: '리조트 테라스 · 애프터눈',
  },
  {
    id: 'evening',
    index: '04',
    label: 'SCENE 04. EVENING',
    koreanTitle: '깊이를 더하는 저녁의 시간',
    caption: '은은한 조명 아래 품격 있는 대화와 함께 마무리하는 하루.',
    editorialNote:
      '시간이 흐를수록 깊어지는 취향과 안정감. 편안한 공간에서의 저녁 시간은 성숙한 남성의 일상을 온전히 완성합니다.',
    imageSrc: '/src/assets/images/lifestyle_evening_1795186150360.jpg',
    imageAlt: '따뜻한 조명의 호텔 라운지에서 네이비 재킷을 입고 차분히 앉아 있는 50대 남성',
    locationContext: '호텔 라운지 · 이브닝',
  },
];

export const BRAND_MESSAGE_MEDIA = {
  src: '/src/assets/images/editorial_craftsmanship_1795186149767.jpg',
  alt: '클래식한 시계와 네이비 울 재킷 소매가 놓인 따뜻한 원목 테이블 위의 에디토리얼 정물 사진',
};

export const PRODUCT_MEDIA = {
  src: '/assets/vinix_100_banner.jpg',
  alt: '비닉스 100mg 제품 안내 이미지 (바로가기 연결)',
};

export const FINAL_BANNER_MEDIA = {
  src: '/src/assets/images/final_resort_sunset_1795186151645.jpg',
  alt: '석양이 지는 바다 앞 고급 리조트 테라스에 서 있는 여유로운 표정의 50대 남성',
};

export const PRODUCT_BASIC_SPECS: ProductSpecRow[] = [
  {
    label: '제품명',
    value: '비닉스구강붕해필름 100mg',
  },
  {
    label: '영문명',
    value: 'Vinix ODF 100mg',
  },
  {
    label: '의약품 분류',
    value: '전문의약품 (의사의 처방이 필요한 의약품)',
  },
  {
    label: '주성분',
    value: '실데나필시트르산염 (Sildenafil Citrate)',
    note: '구강붕해필름 1매 중 주성분으로 실데나필시트르산염이 함유되어 있습니다. 정확한 함량 및 첨가제 정보는 공식 허가사항을 확인하시기 바랍니다.',
  },
  {
    label: '제형',
    value: '구강붕해필름 (Oral Disintegrating Film, ODF)',
  },
  {
    label: '성상 및 특징',
    value: '입안에서 타액에 의해 빠르게 녹아 복용하는 얇은 필름 제형',
    note: '상세 색상·규격 등 세부 허가 성상은 식품의약품안전처 의약품안전나라 공식 허가정보 및 제품 첨부문서를 기준으로 확인하십시오.',
  },
];

export const PRODUCT_USAGE_STORAGE: ProductSpecRow[] = [
  {
    label: '용법·용량 원칙',
    value: '반드시 의사의 처방과 약사의 복약지도에 따른 용법·용량을 준수하여 복용합니다.',
    note: '개인의 건강 상태, 연령, 병용 약물 여부에 따라 적정 용량이 달라질 수 있으므로 임의로 용량을 조절하지 마십시오.',
  },
  {
    label: '구강붕해필름 취급 방법',
    value: '개별 파우치를 개봉한 즉시 건조한 손으로 필름을 꺼내 혀 위에 올려 녹여 복용합니다.',
    note: '필름 제형은 수분에 민감하므로 젖은 손으로 만지거나 미리 개봉하여 보관하지 않도록 주의하십시오.',
  },
  {
    label: '보관 방법',
    value: '습기와 직사광선을 피하여 실온(1~30℃)에서 원래의 밀폐 포장 상태로 보관합니다.',
    note: '어린이의 손이 닿지 않는 곳에 보관하며, 사용기한이 지난 제품은 복용하지 마십시오.',
  },
];

export const EXPERTISE_GUIDES: ExpertiseGuideItem[] = [
  {
    id: 'odf-tech',
    code: 'EXPERTISE 01',
    title: '구강붕해필름(ODF) 제형 원리',
    summary: '물 없이 입안 타액만으로 붕해되는 박막형 의약품 제형',
    detail:
      '비닉스구강붕해필름은 삼키기 불편할 수 있는 정제(알약) 대신 얇은 필름 형태로 설계되었습니다. 혀 위에 올리면 타액에 의해 자연스럽게 붕해되므로 물이 없는 상황에서도 처방된 용법에 따라 복용이 용이합니다.',
  },
  {
    id: 'pharmacology',
    code: 'EXPERTISE 02',
    title: '실데나필시트르산염의 약학적 기전',
    summary: 'PDE-5 억제제 계열 전문의약품의 혈관 확장 작용 이해',
    detail:
      '주성분인 실데나필은 포스포디에스테라아제-5(PDE-5) 효소를 선택적으로 억제하여 성적 자극 시 국소 혈류 흐름을 돕습니다. 전신 혈관에도 영향을 줄 수 있으므로 반드시 심혈관계 상태를 확인한 의사의 처방이 선행되어야 합니다.',
  },
  {
    id: 'absorption-factors',
    code: 'EXPERTISE 03',
    title: '식사·음주와 약물 흡수의 상관관계',
    summary: '고지방 식이 및 과도한 음주가 복용 환경에 미치는 영향',
    detail:
      '고지방 식사 직후에는 실데나필 성분의 체내 흡수 속도가 지연될 수 있으며, 자몽주스 역시 대사 효소에 영향을 줄 수 있습니다. 과도한 음주는 어지럼증이나 혈압 강하 위험을 높이므로 복용 시 주의가 필요합니다.',
  },
];

export const EXPERIENCE_GUIDES: ExperienceStepItem[] = [
  {
    id: 'exp-consultation',
    step: 'STEP 01',
    context: '진료 및 처방 단계',
    title: '병원 방문 전, 복용 중인 약물 목록 준비하기',
    guidance:
      '40~60대 이상에서는 고혈압·당뇨·심혈관 질환 등으로 상시 복용하는 약이 있는 경우가 많습니다. 진료 전 처방전 사진이나 약 봉투를 미리 준비해 의사에게 정확히 보여주시면 안전한 용량 결정에 큰 도움이 됩니다.',
    caution: '질산염 제제(협심증 약 등) 복용 여부를 반드시 먼저 확인하세요.',
  },
  {
    id: 'exp-handling',
    step: 'STEP 02',
    context: '실제 개봉 및 복용 순간',
    title: '물기 없는 마른 손으로 개봉 즉시 복용하기',
    guidance:
      '구강붕해필름은 습기를 머금으면 손가락에 들러붙거나 찢어질 수 있습니다. 손을 씻은 후에는 물기를 완전히 닦아낸 상태에서 절취선을 따라 파우치를 열고, 필름을 꺼낸 즉시 혀 위에 올려 천천히 녹여 드십시오.',
    caution: '입안이 매우 건조한 편이라면 소량의 물로 입안을 적신 뒤 녹이는 것이 좋습니다.',
  },
  {
    id: 'exp-storage',
    step: 'STEP 03',
    context: '일상 및 외출·여행 보관',
    title: '지갑·주머니 장기 보관을 피하고 실온 밀봉 유지',
    guidance:
      '얇고 가벼워 휴대하기 좋지만, 바지 주머니나 지갑 속에 오래 두면 체온과 습기·압력에 의해 필름이 변형될 수 있습니다. 직사광선과 욕실 습기를 피해 실온(1~30℃)에서 은박 파우치 원형 그대로 보관하십시오.',
    caution: '이미 개봉한 파우치는 재보관하지 말고 폐기하십시오.',
  },
];

export const SAFETY_PILLARS: SafetyItem[] = [
  {
    id: 'consultation',
    category: '01. 전문의약품 안내',
    title: '사용 전 의사·약사 상담 필수',
    points: [
      '비닉스구강붕해필름 100mg은 의사의 진료와 처방이 반드시 필요한 전문의약품입니다.',
      '심혈관계 질환, 고혈압·저혈압, 간·신장 기능 저하, 망막 질환 등 기저질환이 있는 경우 복용 전 반드시 의사에게 알리십시오.',
      '성행위가 심장에 부담을 줄 수 있는 환자의 경우 사용 전 심혈관 상태에 대한 의학적 평가가 선행되어야 합니다.',
    ],
  },
  {
    id: 'contraindication',
    category: '02. 병용 금기',
    title: '절대 함께 복용해서는 안 되는 약물',
    points: [
      '질산염 제제(니트로글리세린 등 협심증 치료제) 또는 산화질소(NO) 공여제와 병용 시 혈압이 위험 수준까지 급격히 강하할 수 있으므로 절대 병용 금기입니다.',
      '리오시구아트(riociguat) 등 구아닐산 고리화효소(sGC) 자극제를 복용 중인 환자는 저혈압 위험으로 인해 병용할 수 없습니다.',
      '다른 발기부전 치료제와의 중복 복용을 금하며, 알파차단제·CYP3A4 억제제 등 복용 중인 모든 약물 정보를 의료진과 공유하십시오.',
    ],
  },
  {
    id: 'precautions',
    category: '03. 주요 성분 주의사항',
    title: '실데나필시트르산염 관련 확인사항',
    points: [
      '주성분인 실데나필은 혈관 확장 작용을 가지므로 일시적인 혈압 강하, 어지럼증 등이 동반될 수 있습니다.',
      '과도한 음주 후 복용은 기립성 저혈압이나 어지럼증의 위험을 높일 수 있으므로 주의가 필요합니다.',
      '자몽주스 또는 고지방 식사는 체내 약물 흡수 속도나 혈중 농도에 영향을 줄 수 있습니다.',
    ],
  },
  {
    id: 'adverse',
    category: '04. 이상반응 및 대처',
    title: '이상반응 발생 시 즉시 중단 및 진료',
    points: [
      '두통, 안면홍조, 소화불량, 코막힘, 어지럼증, 일시적인 시각 변화(빛에 대한 과민, 청색시 등)가 보고될 수 있습니다.',
      '갑작스러운 시력 저하 또는 시력 상실, 청력 감퇴·상실, 흉통 등이 나타나면 즉시 복용을 중단하고 의사의 진료를 받으십시오.',
      '드물게 4시간 이상 지속되는 발기(지속발기증)가 발생할 경우 영구적 조직 손상을 예방하기 위해 즉시 응급 의료기관을 방문해야 합니다.',
    ],
  },
];

export const FAQ_ITEMS: FaqEntry[] = [
  {
    id: 'faq-formulation',
    question: '제품의 제형은 무엇인가요?',
    answer:
      '비닉스구강붕해필름 100mg(Vinix ODF 100mg)은 얇은 필름 형태의 구강붕해필름(Oral Disintegrating Film) 제형입니다. 물 없이도 입안에서 타액으로 녹여 복용할 수 있도록 설계된 제형이며, 습기에 민감하므로 건조한 손으로 개별 포장을 개봉한 즉시 복용해야 합니다.',
  },
  {
    id: 'faq-ingredient',
    question: '주요 성분은 무엇인가요?',
    answer:
      '주성분은 실데나필시트르산염(Sildenafil Citrate)입니다. 비닉스구강붕해필름 100mg은 전문의약품으로서, 개인의 건강 상태와 필요에 따라 의사가 적절한 성분과 함량을 판단하여 처방합니다.',
  },
  {
    id: 'faq-before-use',
    question: '사용 전 확인할 사항은 무엇인가요?',
    answer:
      '복용 전 심혈관계 질환 병력, 혈압 상태(중증 저혈압 또는 조절되지 않는 고혈압), 간·신장 기능 이상, 눈 관련 질환 여부 등을 반드시 담당 의사에게 알려야 합니다. 본 제품은 전문의약품이므로 지인으로부터 양도받거나 임의로 복용해서는 안 됩니다.',
  },
  {
    id: 'faq-interactions',
    question: '다른 약을 복용하고 있다면 어떻게 해야 하나요?',
    answer:
      '현재 복용 중인 처방약, 일반의약품, 건강기능식품 목록을 진료 시 의사 및 약사에게 모두 말씀해 주십시오. 특히 협심증 등에 사용되는 질산염 제제나 산화질소 공여제, 구아닐산 고리화효소 자극제 등은 심각한 혈압 강하를 유발할 수 있어 절대 함께 복용할 수 없습니다.',
  },
  {
    id: 'faq-water-meal',
    question: '물 없이 복용해도 되며, 식사 여부가 영향을 주나요?',
    answer:
      '구강붕해필름(ODF) 제형은 물 없이 혀 위에서 타액으로 녹여 복용할 수 있도록 만들어졌습니다. 다만 고지방 식사 직후에는 실데나필 성분의 체내 흡수 속도가 지연될 수 있으므로, 정확한 복용 시점과 방법은 의사의 처방 및 약사의 복약지도에 따르시기 바랍니다.',
  },
  {
    id: 'faq-storage-handling',
    question: '젖은 손으로 만지거나 지갑에 보관해도 괜찮나요?',
    answer:
      '구강붕해필름은 수분과 열에 민감한 제형입니다. 반드시 물기가 없는 건조한 손으로 개봉 즉시 복용해야 하며, 체온과 습기에 노출되기 쉬운 바지 주머니나 지갑 속 장기 보관을 피하고 실온(1~30℃)에서 원래의 밀폐 포장 상태로 보관해야 합니다.',
  },
  {
    id: 'faq-official-info',
    question: '공식 제품 정보는 어디서 확인할 수 있나요?',
    answer:
      '비닉스구강붕해필름 100mg의 전체 허가사항, 용법·용량, 사용상의 주의사항 등 가장 정확한 최신 정보는 식품의약품안전처 의약품안전나라(nedrug.mfds.go.kr)에서 제품명 "비닉스구강붕해필름"을 검색하시거나, 제품에 동봉된 공식 첨부문서 및 처방 의료기관·조제 약국을 통해 확인하실 수 있습니다.',
  },
];
