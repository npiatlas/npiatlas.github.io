/* 2026-12-17 상세 기획 기록. 구상과 실제 구현 범위를 구분하여 유지한다. */
window.LAB_APP_PLAN_DETAILS = {
  "사무사 · 思無邪": [
    [
      "이름과 출발점",
      "Name and starting point",
      "앱 이름은 ‘사무사(思無邪)’. 《논어》 위정편에 나오는 말에서 가져온 이름이다. 한자 자격증을 준비해야 하므로, 실제 시험 공부에 직접 쓰면서 학습 앱을 개발하고 개선한다. 시험 주관기관과 목표 급수는 아직 정하지 않았다.",
      "SAMUSA (思無邪), named after a phrase in the Analects, begins with the creator’s own Hanja certification study. Develop and improve the app through real study; examination provider and target grade are not confirmed."
    ],
    [
      "학습 흐름",
      "Learning flow",
      "한 글자를 선택하면 자형과 한국식 음·훈을 확인하고, 구성 요소·부수·획순·관련 어휘와 예시를 연결할 수 있도록 발전시킨다. 암기뿐 아니라 글자를 직접 입력하거나 손으로 쓰고, 글자가 조합되어 단어가 되는 원리도 탐색하는 방향이다.",
      "Explore a character’s form, Korean reading and meaning, then its components, radicals, stroke order, related vocabulary and examples. Develop typed and handwritten exercises and explore how characters form words."
    ],
    [
      "시험과 복습",
      "Exam practice and review",
      "음·훈을 떠올리는 카드, 직접 답하는 퀴즈, 다시 봐야 하는 한자와 오답, 학습 이력과 단계별 진척을 연결한다. 자격시험을 선택하면 공식 기관의 급수별 배정한자와 출제 범위를 확인해 공부할 글자를 나누고, 임의의 표본을 공식 급수 목록으로 표시하지 않는다.",
      "Connect recall cards, typed quizzes, mistakes and review queues with progress. Once an exam is selected, verify its official grade lists and scope instead of labeling sample characters as official exam material."
    ],
    [
      "현재 구현 범위",
      "Current implementation",
      "기초 한자 30자 카드·음 입력 퀴즈·오답 복습·이 브라우저의 학습 기록이 있는 첫 프리뷰를 구현했다. 시험별 전체 데이터·획순 안내·손글씨 인식·심화 콘텐츠는 개발 후보이며 아직 구현되지 않았다.",
      "A first prototype contains 30 introductory characters, reading quizzes, mistake review and local browser progress. Official exam datasets, stroke order guidance, handwriting recognition and advanced content remain future work."
    ]
  ],
  "사서삼경 · 고전 읽기와 기록": [
    [
      "고전과 현재의 삶을 나란히",
      "Classics beside contemporary life",
      "사서삼경을 하나의 디지털 고전 읽기 앱으로 만든다. 왼쪽 페이지에는 고전 원문을 두고 오른쪽 페이지에는 그 문장을 실제 삶에 적용해 볼 수 있도록 뉴스, 실화, 혹은 상상으로 만든 사례를 넣는다. 고전의 뜻을 단순히 암기하는 데서 벗어나 그 문장이 오늘의 상황과 어떤 관련이 있는지 생각하고 판단해 보는 구성이다.",
      "Develop a digital reader placing classical text on the left and a news story, real-life example or fictional scenario on the right. Move beyond memorization to examine how the text relates to contemporary life and decisions."
    ],
    [
      "사례와 적용 질문",
      "Cases and application",
      "사례는 원문과 직접 연결되는 상황을 선택하고, 뉴스·실화·상상 사례를 명확하게 구별한다. 뉴스나 실화에는 확인 가능한 출처와 날짜 등 맥락을 기록하며, 가상 사례는 실제 사건처럼 보이지 않게 표시한다. 여러 해석을 비교하고 내가 같은 상황에 놓인다면 어떻게 생각하고 행동할지 기록하도록 한다. 한 가지가 절대적으로 옳은 해석이라고 강제하지 않는다.",
      "Choose situations connected to the original passage. Distinguish sourced news, real stories and fiction, with dates and references for verified events. Invite readers to compare interpretations and reflect on their own possible actions, without prescribing a single absolute answer."
    ],
    [
      "나의 기록 페이지",
      "Personal writing pages",
      "원문과 사례를 읽은 후 이용자가 직접 기록하는 별도의 페이지를 둔다. 자신의 생각, 사례에 대한 판단, 경험·기억, 다른 관점, 실천하고 싶은 행동을 자유롭게 적을 수 있도록 한다. 디지털 기록은 다시 열고 수정할 수 있게 하고 종이책에는 직접 필기할 공간을 충분히 남기는 형태를 구상한다.",
      "Provide a separate writing page for reflections, judgments, personal memories, alternative perspectives and possible actions. Digital notes can be reopened and edited; print editions reserve ample space for handwriting."
    ],
    [
      "디지털·종이책·붓펜 세트",
      "Digital, print and brush-pen set",
      "디지털 앱과 종이책을 둘 다 출시할 계획이다. 종이책은 실제 책을 펼쳤을 때 왼쪽 원문, 오른쪽 사례가 나란히 보이고 이어서 빈 기록 페이지가 배치되도록 설계한다. 읽고 생각하고 쓰는 경험을 연결하는 붓펜을 함께 세트 상품으로 판매하는 구상도 포함한다. 책의 전체 편집·인쇄·판매 및 붓펜 구성은 향후 개발·검토 단계이다.",
      "Plan both digital and print editions. In print, use facing pages for original text and contemporary applications followed by writing pages. Explore a brush-pen bundle connecting reading, thinking and handwriting. Full editing, printing, sales and pen selection remain future work."
    ],
    [
      "순차적으로 확장할 고전",
      "Classics series in sequence",
      "사서삼경에서 시작하고 격몽요결, 장자, 노자, 순자, 열자, 묵자, 고문진보 등 관심 있는 고전을 차례로 디지털 앱 및 종이책으로 개발한다. 작품별 원문·판본·주석·번역의 권리와 출처를 확인하고 그대로 동일한 내용이 아닌 고전별 성격에 맞는 사례와 기록 질문을 설계한다. 정확한 출시 순서는 추후 조정한다.",
      "Starting with the Four Books and Three Classics, expand to Gyeongmongyogyeol, Zhuangzi, Laozi, Xunzi, Liezi, Mozi, Guwen Zhenbao and other classics. Verify text editions, commentaries, translation rights and sources; design cases and questions suited to each work. The release sequence remains adjustable."
    ],
    [
      "현재 구현 범위",
      "Current implementation",
      "현재 《논어》 위정편의 사무사 한 문장을 표본으로 좌우 펼침면, 뉴스·실화·상상 사례 입력 유형, 출처 입력, 나의 기록 저장, 인쇄 버튼을 구현했다. 전체 고전 수록과 학술 검토, 실제 뉴스 연동, 종이책 제작·붓펜 판매는 미구현이다.",
      "Current sample: one Analects passage, two-page layout, selectable case type, source field, local notes and print button. Full texts, scholarly review, news integration, publishing and brush-pen sales are not implemented."
    ]
  ],
  "국어 · 한글 · 언어학": [
    [
      "자음과 모음부터 언어학까지",
      "From letters to linguistics",
      "국어 학습은 가장 기초적인 자음과 모음부터 시작한다. 한글 자모의 형태·소리·결합 원리를 직접 탐색하고, 음절이 만들어지는 과정을 시각화와 상호작용으로 익히도록 한다. 기초 문해력에 머물지 않고 국어의 구조를 점차 깊게 공부할 수 있는 하나의 큰 학습 체계로 발전시킨다.",
      "Start Korean learning from consonants and vowels. Explore letter shapes, sounds and combinations, visualize syllable construction, and grow from foundational literacy into the structure of the language."
    ],
    [
      "언어학의 확장",
      "Linguistic expansion",
      "음운론·형태론·통사론·의미론·화용론·담화·언어사 등 언어학 분야를 단계적으로 연결한다. 소리에서 문자와 단어·문장·텍스트·의사소통으로 넘어가는 관계를 구조화하고, 예문 비교·시각화·조작형 실습·학습 교구 등의 형태를 검토한다. 세부 교육과정과 학술 검증은 아직 확정되지 않았다.",
      "Connect phonology, morphology, syntax, semantics, pragmatics, discourse and language history. Structure the progression from sounds to letters, words, sentences, discourse and communication, using examples, visualization, interactive practice and learning materials. Detailed curriculum and academic review remain unconfirmed."
    ],
    [
      "미묘한 단어의 차이 · 의미와 표현 체험",
      "Subtle distinctions · Meaning and expression",
      "사고(思考), 사유(思惟), 사색(思索)처럼 모두 생각한다는 의미가 겹치지만 문맥과 의도에 따라 미묘하게 다르게 느껴지는 단어를 비교해 정확하게 익히고, 필요한 상황에서 적합한 단어를 골라 표현하도록 돕는 앱 구상이다. 단순히 사전식 정의와 동의어 목록을 외우는 것을 넘어 실제로 어떤 문장과 장면에서 각각 쓰이는지 살핀다. 국어·언어학 학습의 의미론·화용론 영역에 먼저 연결하되, 독립 앱으로도 확장할 수 있는 모듈로 고려한다.",
      "Compare subtly overlapping words such as 사고 (thinking), 사유 (thought/reflection) and 사색 (contemplation) in contexts and with intentions. Learn to choose and use a fitting word rather than memorizing definitions and synonym lists. Connect first to semantics and pragmatics within Korean linguistics, while allowing an independent app later."
    ],
    [
      "그림·영상·실제 사례로 구별하기",
      "Distinguish using images, videos and examples",
      "단어마다 떠오르는 상황을 스케치나 손으로 그린 그림, 사진, 영상, 짧은 대화, 뉴스·실제 사례 및 명확히 표시한 상상 사례로 표현한다. 예: 자료를 분석해 해결책을 찾는 모습, 하나의 질문을 오래 헤아리는 모습, 조용히 산책하며 깊이 생각하는 모습을 나란히 비교하되, 이 장면들이 단어의 뜻을 한 가지로 고정하거나 완전히 나눈다는 의미는 아니다. 실제 사전 정의와 다양한 용례·문맥을 검토하고 같은 문장에서 단어를 바꾸었을 때 의미와 뉘앙스가 어떻게 달라지거나 겹치는지도 탐색한다. 실제 사례 자료는 출처·저작권을 확인한다.",
      "Represent situations with sketches or hand-drawn illustrations, photos, videos, dialogues, sourced news or real cases, and clearly labeled fiction. Compare scenes of solving a problem, reflecting on a question or thinking deeply during a quiet walk without implying rigid boundaries. Examine dictionary definitions and varied examples, including how substituting terms changes or overlaps in nuance. Verify sources and rights."
    ],
    [
      "표현 연습과 다른 앱과의 연결",
      "Expression practice and app connections",
      "사진이나 그림을 보고 어울리는 단어를 선택하거나 여러 표현을 비교한 뒤 이유를 설명한다. 이용자가 자기 손으로 그림을 그리거나 장면과 문장을 만들어 나만의 단어 노트를 채우고, 실제 글쓰기와 말하기에서 사용해 본다. 생각의 문법은 정보를 정확히 판단하고 적합한 언어로 표현하는 훈련과 연결하며, 영어 어휘 탐험은 같은 멀티미디어 기반 어휘 탐색 방식을 공유하고, 암기법 앱은 연상 그림 및 회상으로 연결한다. 사서삼경의 원문·사례와 연결할 수도 있고 장기적으로 ARC에 개념의 관계와 문맥별 의미를 구조화할 가능성을 검토한다.",
      "Choose or compare words for an image or situation and explain why. Draw personal illustrations, create scenarios and sentences, preserve a word journal and try the language in speech and writing. Connect to the Grammar of Thought for accurate reasoning and expression; the English vocabulary explorer shares multimodal discovery; memory methods support imagery and recall. Classics passages and examples may also connect, and ARC could later model conceptual relationships and contextual meanings."
    ],
    [
      "참고자료와 검증",
      "Reference and verification",
      "국립국어원 한국어기초사전·표준국어대사전 등 신뢰할 수 있는 사전과 실제 사용 자료를 참고해 단어의 정의, 한자어 원어, 문형, 결합 표현, 용례를 검토한다. 예시 하나를 근거로 절대적인 구분이라고 단정하지 않고, 검토 상태와 여러 가능한 해석을 표시하는 방식으로 개발한다. 참고: https://krdict.korean.go.kr/ — 현재 이 의미 탐색 모듈은 구상 단계이다.",
      "Review word definitions, original Chinese characters, grammar, collocations and usage via reliable National Institute of Korean Language dictionaries and authentic language materials. Avoid treating a single example as an absolute distinction; indicate review status and alternative readings. Reference: https://krdict.korean.go.kr/ — this module remains a concept."
    ]
  ],
  "외국어 학습 · 영어 어휘 탐험": [
    [
      "스펠링비 준비 코너",
      "Spelling bee practice",
      "영어 앱 안에 스펠링비를 준비하는 별도 코너를 만든다. 단어 발음을 듣고 철자를 입력하거나 직접 쓰고, 어려운 단어를 반복해서 연습하며 나 자신의 틀린 단어와 진척을 기록하는 구상이다. 특정 대회의 공식 단어 목록이나 기출 자료를 복제하는 것이 아니라 시험·대회별 자료 사용 권한을 확인한다.",
      "Create a dedicated spelling bee practice area inside the English app. Listen, spell or write, repeat difficult words, and review individual errors and progress. Verify rights to competition-specific lists rather than copying protected materials."
    ],
    [
      "사전에서 단어의 세계로",
      "From dictionary to word world",
      "Merriam-Webster 영어사전과 공식적으로 연동하는 시스템을 검토한다. 단어 하나를 누르면 뜻·발음·철자·품사·어원과 함께 현재 쓰이는 실제 예시, 파생어, 숙어, 관련 표현을 연결해 볼 수 있도록 한다. 단어의 서로 다른 의미나 문맥에 따라 예시를 비교하고 개인 단어장으로 저장할 수 있는 방향이다.",
      "Explore official Merriam-Webster integration. Selecting a word should surface definitions, pronunciation, spelling, parts of speech, etymology, authentic contemporary usage, derivatives, idioms and related phrases. Compare contexts and save personal vocabulary."
    ],
    [
      "그림·영상·주소와 체험",
      "Images, videos, links and experiences",
      "단어와 연관되는 그림·사진·영상 및 실제 관련 자료의 웹주소를 함께 띄운다. 예를 들어 추상적인 단어도 여러 장면과 상황을 통해 이해하고 실제로 사용되는 예시를 보며 단서를 만들도록 한다. 자료의 출처·저작권과 사용 범위를 확인하고, 최신 외부 주소는 고장 난 링크·잘못된 자료 여부를 점검한다.",
      "Display relevant drawings, photographs, videos and links to actual related materials. Use varied scenes and contexts to understand even abstract terms. Verify sources, copyright and permitted use, and maintain external links."
    ],
    [
      "놀이와 직접 그리기",
      "Play and drawing",
      "단어를 게임으로 익히거나 내가 떠올린 이미지를 직접 그려 연상하는 기능을 둔다. 그림, 말, 철자, 소리, 관련 상황을 다양한 방식으로 조합하고 회상할 수 있게 하여 한 단어를 한 가지 방법으로만 외우지 않도록 한다. 아래의 암기법 앱과 연결할 수 있다.",
      "Add word games and drawing-based associations. Combine and recall drawings, speech, spelling, sounds and contexts through different modes rather than one memorization method. Connect this concept to the separate memory-methods app."
    ],
    [
      "현황·연동 조건",
      "Status and integration requirements",
      "사전·외부 자료 API 연동, 발음 재생, 실제 예문 수집 및 게임 등은 모두 구상 단계이다. Merriam-Webster 공식 API가 제공하는 범위와 상업적 라이선스 조건을 확인하고, 출처 표시 및 개인정보·저작권을 지켜 구현할 계획이다. 공식 API: https://dictionaryapi.com/products/index.",
      "Dictionary integration, audio, examples and games are concepts only. Verify the official API’s scope and commercial licensing, attribute sources and respect privacy and copyright. Official API: https://dictionaryapi.com/products/index."
    ]
  ],
  "암기법 앱 (가칭)": [
    [
      "독립 암기법 앱",
      "Standalone memory-methods app",
      "영어의 스펠링비·단어 학습과 연결되지만 영어에 국한하지 않는 독립 암기법 앱도 개발한다. 개인이 자신에게 맞는 기억의 단서를 찾고 직접 그림을 그리거나 상황·이야기·연상 관계를 만들어 보고, 나중에 기억해 낼 수 있는지를 실험하고 정리하는 공간이다.",
      "Develop a separate memory-methods app connected to English spelling and vocabulary but not limited to English. Make personal cues, drawings, situations, stories and associations, then test recall."
    ],
    [
      "확장 후보",
      "Possible extensions",
      "시각적 연상, 청킹, 장소법, 간격 반복, 능동 회상 등 다양한 방식을 비교할 수 있는 기능은 후속 개발 후보이다. 학습 기록을 저장하고 자신의 기억법을 조합·수정하며, 특정 기법이 누구에게나 우월하다고 단정하지 않고 학습 결과를 검토하는 방향이다.",
      "Possible features compare visual associations, chunking, loci, spaced repetition and active recall. Preserve learning records and adapt personal strategies without claiming that one method is universally superior."
    ],
    [
      "구현 현황",
      "Status",
      "아직 독립 암기법 앱의 상세 화면, 데이터 및 학습 효과는 구현하거나 검증하지 않았다.",
      "No standalone memory-methods interface, dataset or efficacy evaluation has been implemented."
    ]
  ],
  "전문 실무 개발 · 심리검사와 평가": [
    [
      "개발 범위",
      "Development scope",
      "임상심리사 공부에서 배우는 모든 심리검사와 관련 이론·개념을 하나씩 분류하고 정리해서 교육용 디지털 콘텐츠 및 출판 가능한 자료로 개발한다. MMPI를 포함해 검사별 목적·이론·실시·해석과 보고서 작성의 관계를 탐구하되, 검사의 공식 문항이나 채점키를 공개하거나 복제하는 방식은 피한다.",
      "Systematically organize psychological assessments and theories encountered in clinical psychology certification study into educational digital content and publication-ready resources. Explore the relationship of assessment purpose, theory, administration, interpretation and reporting without exposing or copying protected items or scoring keys."
    ],
    [
      "조합을 살펴보는 전문 화면",
      "Professional comparison view",
      "앱으로 만들면 편하고 깔끔하게 다양한 자료를 볼 수 있을 것이라는 발상에서 출발한다. 여러 척도나 지표의 조합을 비교하고 어떤 조합의 유형을 가진 내담자를 대면했을 때 무엇을 추가로 물어보고 어떤 면담·관찰·생활 맥락과 함께 살펴볼지 연구하는 전문 학습 환경을 구상한다. 초기에는 가상의 사례와 사용 권한을 확보한 교육용 자료로 연습하며, 척도 조합만으로 환자를 단정하거나 자동 진단·독자 채점하는 도구로 만들지 않는다.",
      "Start from the idea that an app could make information easier and clearer to explore. Consider an educational comparison view for authorized score/profile combinations and fictional encounters, prompting discussion of what to ask, observe or contextualize. Do not diagnose patients from a score combination, automate diagnosis, or create independent scoring."
    ],
    [
      "사용자별 네 가지 버전",
      "Four audience-specific versions",
      "일반인용은 심리 개념을 쉬운 설명과 체험으로 이해하는 교육 콘텐츠, 내담자용은 서비스 안내 및 자신의 기록·질문을 준비하는 지원 도구, 상담자용은 학습과 상담 기록·자료 정리, 전문 실무자용은 해당 자격과 권한에 맞는 심리평가 교육 및 보고서 작성 실습을 중심으로 구분한다. 각 버전의 열람 범위, 개인정보 보호, 기록 접근 권한과 교육 목적을 구별한다. 실제 내담자 정보를 공개 사이트에 보관하지 않는다.",
      "Distinguish general-public psychoeducation, client-facing support for personal questions and records, counselor learning/documentation, and qualified professional assessment education and report-writing practice. Differentiate access, privacy and scope. Never store actual client information on a public site."
    ],
    [
      "전문 실무 참고서",
      "Professional-practice reference",
      "성태훈 저 《임상심리 수련생을 위한 종합심리평가 보고서 작성법》을 전문실무 개발의 참고서로 둔다. 국회도서관에서 학지사 2019년판 서지사항을 확인했다. 보고서 작성의 구성과 교육에 필요한 문제를 탐구하는 참고자료로 쓰되 책의 본문이나 유료 검사 자료를 복제하지 않는다. https://dl.nanet.go.kr/detail/MONO1201956890",
      "Reference: Seong Tae-hun, Psychological Assessment Report Writing for Clinical Psychology Trainees (Hakjisa, 2019 catalog record). Study report structure and training needs without reproducing the book or restricted test materials. https://dl.nanet.go.kr/detail/MONO1201956890"
    ],
    [
      "임상·권리 검토",
      "Clinical and rights review",
      "전문가용 도구의 구체적인 평가 절차, 검사 데이터 사용권·검사 보안, 실제 서비스의 개인정보 보호와 전문가 검증을 별도로 검토해야 한다. MMPI 출판사의 허가되지 않은 독립 채점·해석 시스템에 대한 입장을 확인하며 자동 진단 또는 검사 문항·채점키 복제는 진행하지 않는다. 현재 전문 앱과 검사 기능은 모두 구상이며 임상적 효능이나 서비스 출시를 의미하지 않는다.",
      "Review professional procedures, test licensing and security, privacy, and qualified expert validation. Consult the MMPI publisher's restrictions on independent scoring and interpretation systems; do not reproduce test items or keys. These are educational concepts, not validated clinical tools or released services."
    ]
  ],
  "물건의 기억 · 디지털 서랍 (가칭)": [
    [
      "시작 장면 · 물건을 버리기 전에",
      "Starting scene: before letting go",
      "오래 사용했거나 추억이 있는 물건을 버리기 전에 사진을 찍어 두는 행동에서 출발한다. 물건을 버렸어도 그 물건의 사진, 기억, 함께했던 시간을 보존하고 나중에 꺼내볼 수 있도록 한다. 단순히 사진 목록에 저장하는 것이 아니라 실제 서랍, 장롱, 수납 상자, 방과 비슷한 디지털 공간을 만든다.",
      "Begin with photographing old or meaningful possessions before discarding them. Preserve the object’s image, memories and shared time. Instead of a plain photo list, create digital spaces resembling drawers, wardrobes, boxes or rooms."
    ],
    [
      "사진을 물건 사이에 끼워 두기",
      "Place photographs among objects",
      "이용자가 자신이 찍은 사진을 서랍이나 장롱·상자 속 실제 물건처럼 배치하고, 다른 사진 물건들 사이사이에 자연스럽게 넣어둔다. 공간을 열고 물건을 들여다보고 다시 넣거나 재배치하고 원하는 것을 꺼내볼 수 있도록 한다. 방이나 수납 가구를 나만의 방식으로 정돈하는 경험 자체도 중요한 기능으로 구상한다.",
      "Place photographs as if they were objects within drawers, wardrobes or boxes, fitting them among other objects. Open the space, inspect, rearrange and retrieve them. Organizing the space itself is part of the intended experience."
    ],
    [
      "물건마다 남기는 정보",
      "Per-object record",
      "사진을 누르면 해당 물건에 담긴 추억이나 사연, 브랜드·제품명, 가격, 구매 시기, 어디서 샀는지, 왜 정리했는지 등의 정보를 메모하고 다시 확인할 수 있도록 한다. 필수 정보만 강요하지 않으며, 물건마다 내가 의미 있다고 느끼는 내용을 자유롭게 기록한다.",
      "Select an object photo to review or add its memories, story, brand, product name, price, purchase time, purchase place and reason for letting go. Do not force every field; preserve what the owner finds meaningful."
    ],
    [
      "실제 집과 보유 물건의 디지털 정리",
      "Digital organization of the actual home",
      "아직 가지고 있는 물건까지 확장한다. 자신이 실제로 사는 집을 설계도면 형태로 재현하고, 프로그램을 통한 자동 설계도면 생성 방식을 구상한다. 방과 서랍·장롱·선반·상자 등 위치 단위에 소유 물건을 배치하여 어디에 무엇이 있는지 디지털화한다. 제품 하나를 누르면 어느 브랜드·제품인지, 필요시 가격과 보관 위치 등이 나오게 한다. 실제 물건의 위치와 머릿속의 정보를 정리하는 데 도움을 주려는 발상이다. 자동 생성 방식과 정확도는 아직 검토 전이다.",
      "Extend to currently owned possessions. Recreate the actual home as a floor plan, exploring automated plan generation. Place objects by rooms, drawers, shelves, wardrobes and boxes to digitize where things are. Selecting a product reveals its identity, brand and, optionally, price and location. The goal is to organize physical belongings and mental information. Automated generation and accuracy remain unverified."
    ],
    [
      "보유·떠나보낸·관심 물건과 MAP ISLAND",
      "Owned, parted-with and interesting objects linked to MAP ISLAND",
      "현재 보유 중인 물건, 더는 가지고 있지 않지만 기록해 둔 물건, 관심 있는 물건을 구분한다. 내가 보유하거나 좋아하는 제품에서 ‘관련 MAP ISLAND로 가기’를 누르면 문구 MAP, 식기 MAP, 장난감 MAP 등 연동된 관심 분야로 이동한다. 제품·브랜드·소재·색상 등 공통 연결점을 통해 관심사가 확장되고, OBJECT MAP에서 물건의 생애·제작 과정·역사·관련 지식 역시 탐색할 수 있다. 개인 기록과 공통 지식지도는 별개로 관리한다.",
      "Distinguish currently owned, discarded-but-recorded and interesting objects. A related MAP ISLAND link takes the user to stationery, tableware, toys or another interest map. Expand interests through products, brands, materials and colors; OBJECT MAP explores the object's lifecycle, manufacturing, history and related knowledge. Keep personal records distinct from shared knowledge."
    ],
    [
      "가상 집에 초대하기",
      "Invite friends to the virtual home",
      "나중에 메타버스까지 구현할 수 있다면 ‘우리 집에 놀러 와’라는 방식으로 친구가 내 가상 공간에 방문하게 한다. ‘버린 물건들 구경하기’ 같은 메뉴를 선택하면 포장해 둔 추억의 물건들을 함께 꺼내보고, 연관된 MAP ISLAND나 관심 분야로 이어갈 수 있게 한다. 모든 정보가 저절로 공개되는 것이 아니라 공유를 선택한 공간을 익명의 페르소나로 구경하는 세계를 지향한다.",
      "If extended to a metaverse, invite friends to a virtual home. A 'Browse my discarded belongings' option lets visitors inspect archived objects and travel to related interest maps. Aim for anonymous or pseudonymous exploration of selected shared spaces, not indiscriminate exposure."
    ],
    [
      "익명·현실과 잇는 설계 고려 사항",
      "Anonymity and real-world design considerations",
      "정돈된 나만의 세계를 익명 인터페이스에서 자유롭게 둘러보고, 향후 AR·VR 등 확장현실 환경에서 다른 사람을 만나거나 방문할 수 있는 가능성도 기록한다. 구체 기술은 미확정이다. 실제 집 위치·상세 도면이나 민감한 메모가 무심코 공개되지 않도록 방문자에게 보여주는 공간과 개인 보관 정보의 공개 범위를 선택할 수 있는 방식은 향후 안전 설계 과제로 둔다. 지나친 이용을 유도하지 않고 잠깐 현실을 바라보라고 권유하는 휴식 안내도 구상한다.",
      "Retain the idea of anonymous exploration of one's organized world and eventual meetings or visits in AR/VR or other extended reality. The technology is undecided. Consider selective sharing to avoid exposing precise home layouts or sensitive notes; encourage a brief return to real-world surroundings rather than excessive use."
    ],
    [
      "현재 구현 범위",
      "Implementation status",
      "현재는 상세 기획과 MAP ISLAND 연결 구상만 기록했다. 사진 업로드·보관·가상 수납·실제 집 도면 생성·제품 인식·친구 방문·메타버스·확장현실은 아직 구현하지 않았다.",
      "Only detailed planning and a conceptual MAP ISLAND link exist. Photo storage, virtual furniture, floor-plan generation, product recognition, visits, metaverse and extended reality are not implemented."
    ]
  ],
  "랩실 월드 · 연결 탐험 (가칭)": [
    [
      "사이트 전체가 하나의 큰 세계",
      "The site as one large world",
      "장기적으로 랩실의 모든 앱과 사이트를 서로 관계 맺는 하나의 큰 세계로 상상한다. ARC, MAP ISLAND, 가상 집과 개인 물건 기록, 학습 및 체험 앱을 별개의 개별 서비스로 발전시키면서 서로 이동할 수 있는 연결을 설계한다. 익명으로 자유롭게 탐험하고 각자의 정돈된 세계를 둘러보는 경험을 지향한다.",
      "Imagine all lab apps and sites as one connected world over time. Develop ARC, MAP ISLAND, virtual homes, personal records and learning/experience apps independently while designing navigation among them. Encourage anonymous exploration of individually organized worlds."
    ],
    [
      "고유 번호와 주사위 여행",
      "Stable destination numbers and a dice journey",
      "각각의 앱이나 사이트에 하나의 고유 번호를 붙인다. ‘지구마블’에서 떠올린 무작위 여행의 재미를 참고하되 기존 프로그램·게임 화면·규칙·자산을 복제하지 않는다. 주사위를 던지면 나온 번호에 대응하는 앱 또는 공간으로 이동해서 우연히 새로운 분야를 만나도록 한다. 접근 가능한 공개 영역만 랜덤 탐험에 포함하고, 원하는 경우 직접 선택하거나 되돌아오는 방식도 검토한다. 도박이나 유료 확률형 보상을 전제하지 않는 독자적인 탐험 기능이다.",
      "Assign a stable number to each app or site. Inspired by the broad fun of random travel, create an original dice-based navigation experience without copying another show's or game's assets, interfaces or rules. Roll and move to a corresponding eligible public destination; allow direct choice or returning. This is discovery, not gambling or paid chance rewards."
    ],
    [
      "익명으로 교류하는 가상의 세계",
      "Anonymous social exploration",
      "메타버스와 향후 AR·VR 등 확장현실을 구현할 수도 있다면 익명 인터페이스로 자신의 정돈된 세계를 탐험하고 다른 사람의 세계를 방문하여 함께 돌아보거나 만나는 가능성을 열어둔다. 익명성·선택적 공개·친구 초대와 안전한 교류 방식을 별도로 설계하며 어떤 기술을 채택할지는 정하지 않는다.",
      "If the world extends to a metaverse and AR/VR or other extended reality, allow anonymous exploration, visits and social encounters. Design anonymity, selective sharing, invitations and safety separately; no technology has been selected."
    ],
    [
      "포춘쿠키·마니또·마피아 게임",
      "Fortune cookies, secret gifting and social deduction",
      "포춘쿠키를 열어 짧은 메시지를 발견하거나, 마니또로 누군가의 수호천사가 되어 익명으로 선물을 주는 놀이를 넣는다. 마피아 게임처럼 여러 사람이 함께 추리하고 소통하는 사회적 놀이도 후보이다. 참여는 선택적으로 하며, 원치 않는 연락 또는 선물을 강요하지 않도록 차단·신고 등 안전한 교류 설계를 고려한다. 선물의 구체적 아이템·실물 연계·결제 방식은 아직 정하지 않았다.",
      "Include opening fortune cookies for short messages, a secret-friend game where someone acts as a guardian and gives anonymous gifts, and social deduction inspired by Mafia as multiplayer interaction. Participation is optional; explore blocking and reporting and avoid unwanted messages or gifts. Specific items, physical gifts and purchases are undecided."
    ],
    [
      "조금씩 즐기고 현실로 돌아오기",
      "Enjoy briefly and return to reality",
      "가상의 세계에 오래 머무르도록 과도한 중독성을 유도하지 않는다. 일정 시간 뒤 ‘잠깐 현실을 바라볼까요?’처럼 현실을 보고 조금만 즐기기를 권하는 부드러운 안내를 구상한다. 쉬거나 종료하기가 쉬워야 하며, 탐험을 계속하도록 보상이나 손실로 압박하는 형태는 피한다.",
      "Do not encourage excessive immersion. Explore gentle invitations such as 'Shall we look back at the real world for a moment?' Make breaks and exit easy, without pressuring continued play through rewards or loss."
    ],
    [
      "개발 상태",
      "Status",
      "현재는 장기 통합 세계관과 기능 아이디어의 기록이다. 세계 간 실제 연결·번호 체계·주사위 이동·친구 방문·확장현실·사회적 게임 기능은 아직 미구현이며 출시 일정도 정하지 않았다.",
      "This is a long-term world concept. Cross-world routing, identifier system, dice navigation, visits, extended reality and social games are not implemented or scheduled."
    ]
  ],
  "MATERIAL · 매터리얼": [
    [
      "매체 탐구는 별도",
      "Independent media exploration",
      "매터리얼 안에서 미술 매체 자체를 탐구하는 별도 영역을 둔다. 매체의 형태·소재·질감·구성 및 사용 경험 등을 분류해 살펴보고, MAP ISLAND와 연결하여 관련 사물·색·소재·분야의 지도도 탐색할 수 있게 구상한다. 다른 서비스의 모든 자료를 그대로 복제하는 것이 아니라 연결점을 설계한다.",
      "Keep a dedicated exploration area for art media within MATERIAL. Explore form, material, texture, composition and experiences, and connect to MAP ISLAND's related object, color, material and interest maps."
    ],
    [
      "활동 → 치료 → 교육 세 가지 버전",
      "Three distinct versions: activity → therapy → education",
      "매터리얼를 활동, 치료, 교육의 세 가지 버전으로 둔다. 활동은 일반인이 미술 매체로 직접 체험하고 창작하는 영역, 치료는 적합한 자격·윤리·검증을 고려하는 전문 미술치료 영역, 교육은 매체의 개념과 활용 방법을 체계적으로 익히는 영역으로 분리하는 방향이다. 세 버전의 대상, 목적 및 공개 범위는 구체적으로 설계할 예정이며 일반인용 활동 체험을 검증된 치료로 표시하지 않는다.",
      "Plan three versions: activity, therapy and education. Activities offer direct art-media exploration and creation for the public; therapy is a professional domain requiring appropriate qualifications, ethics and validation; education teaches media concepts and practices. Design audiences, purposes and access separately without presenting general creative activities as validated treatment."
    ],
    [
      "현황",
      "Status",
      "기존 매체 기반 앱 구상에 추가한 운영 구조이며, 매체 탐구의 별도 구현·MAP ISLAND 연결·세 버전의 완성 및 검증은 아직 이루어지지 않았다.",
      "This is an added organization plan for the existing art-media app concept. A dedicated media explorer, MAP ISLAND integration and completed/validated versions are not implemented."
    ]
  ]
};
