/* 2026.12.17 — Proposed connections and consolidation. No existing app is removed. */
(()=>{"use strict";
const groups=[
  [
    "IMAGINE · 색채와 감각",
    "IMAGINE · Color & sensation",
    [
      [
        "IMAGINE × PREVIEW(인지과학·착시)",
        "IMAGINE × PREVIEW",
        "이매진에서 만든 색 조합·도형·움직임을 착시 실험으로 불러와 배경색·대비·크기·속도를 바꾸며 지각 차이를 탐구. 검증된 원리와 문헌은 ARC로 연결하고 색·도형·애니메이션 엔진은 재사용한다.",
        "Import palettes, shapes and movement into illusion experiments, varying contrast, background, size and speed. Link validated principles and sources to ARC; reuse rendering tools."
      ],
      [
        "IMAGINE × MATERIAL × 매체탐구",
        "IMAGINE × MATERIAL × Media exploration",
        "개인 팔레트·도형·질감·붓촉을 매터리얼의 수채화·점토·슬라임·섬유 표현에 적용하고 작품에서 색을 다시 추출한다. 매체의 소재·제작법은 MAP ISLAND로 이동.",
        "Bring palettes, shapes, textures and brush marks into media exploration; extract colors from creations and link materials and processes to MAP ISLAND."
      ],
      [
        "IMAGINE × 포토 앱 × MAP ISLAND 컬러칩",
        "IMAGINE × Photo app × Color chips",
        "사진에서 주요 색과 비율을 추출해 자연색·전통색·개인 팔레트와 비교. 유사색의 문구·식기·장난감·풍경을 발견하고 동일 칩 갤러리에 사진을 올린다. 팬톤 공식 데이터 권한 및 추정 색상과 실제 색 차이 검토.",
        "Extract color proportions, compare natural/traditional/personal palettes, discover objects and scenes by similar color, and share selected photographs. Review Pantone rights and approximate matching."
      ],
      [
        "IMAGINE × FILE COLOR × 디지털 서랍",
        "IMAGINE × FILE COLOR × Digital drawers",
        "팔레트의 HEX·색 이름을 파일·폴더와 방·서랍·물건의 분류 색에 적용. OS별 파일 색상 제약과 개인 물건의 공개 권한은 분리한다.",
        "Apply shared palettes to files, folders, rooms and object tags; respect operating-system limitations and private permissions."
      ],
      [
        "IMAGINE × 전자음악·자연의 소리 × SOUND MAP",
        "IMAGINE × Sound × SOUND MAP",
        "색·도형·움직임·리듬을 사용자 정의 규칙으로 연결해 소리의 시각화와 색 배열의 소리화를 실험. 소리 기록의 장소·출처와 자연 소리 관심사 지도를 연결하며 대응 규칙은 창작이지 보편적인 법칙이 아니다.",
        "Create explicit mappings between color, motion and sound; link recordings and provenance to SOUND MAP. Treat these mappings as artistic choices."
      ],
      [
        "IMAGINE × 타로·마법학교·별자리 × 감각 키트",
        "IMAGINE × Magic school, tarot, zodiac & kits",
        "별자리·달의 위상·타로 상징에 색·향·소리·형태를 조합하여 자신만의 장면·이야기·키트 구성. 상징 놀이와 과학적 정보, 치료 효과 주장을 구별한다.",
        "Combine colors, scents, sounds and shapes with symbolic cards and astronomical themes; distinguish symbolism, science and therapeutic claims."
      ],
      [
        "IMAGINE × 한자 창작 × 사무사·국어·외국어",
        "IMAGINE × Character creation × Language",
        "글자의 구성 요소를 도형·색·움직임으로 분해·조합하고 단어 의미를 손그림·연상 이미지로 만들어 학습 카드에 붙인다. 창작 문자와 실제 글자를 구분한다.",
        "Use shapes, colors, motion and hand-drawn associations for character construction and vocabulary cards; label invented characters."
      ],
      [
        "IMAGINE × KNOT × PATTERN MAP",
        "IMAGINE × KNOT × PATTERN MAP",
        "매듭의 색·굵기·장력·반복을 변형해 패턴을 만들고 전통공예 기법과 실제 제작 과정으로 이동. 형상 표현과 수학적 구조 정확성은 구별.",
        "Vary strand colors, thickness, tension and repetition; connect patterns to craft and making processes while distinguishing illustrations from mathematical structure."
      ],
      [
        "IMAGINE × ARC × Medical Illustration·과학 모형",
        "IMAGINE × ARC × Medical illustration & science models",
        "지식 노드와 근거를 불러와 분자·세포·기관·생태 구조를 그림·3D 모델·애니메이션으로 제작하고 해당 개념으로 돌아간다. 관찰색과 설명용 색을 구별하고 교육 자료 정확성을 검증한다.",
        "Illustrate sourced concepts as drawings, 3D models and animations; link back to ARC. Distinguish illustrative colors from observation and validate educational materials."
      ]
    ]
  ],
  [
    "학습 · 언어 · 사고",
    "Learning, language & thinking",
    [
      [
        "사무사 × 사서삼경·고전",
        "SAMUSA × Classics",
        "원문의 한자를 누르면 음·훈·부수·획순·어휘 카드가 나오고 사무사에서 배운 글자로 실제 고전을 찾아 읽는다. 문맥별 뜻, 붓펜 쓰기, 개인 사유 기록과 종이책을 연계한다.",
        "Link characters in classics to reading, meaning, radicals and vocabulary cards; return to passages and practice handwriting and reflection."
      ],
      [
        "사무사 × 한자 창작 × 국어·한글·언어학",
        "SAMUSA × Character creation × Korean linguistics",
        "한자어 구성·한글 음운과 형태·의미 변화·현대 어휘를 공통 사전으로 연결하고 글자 창작 게임은 실제 자형과 구별되는 놀이로 둔다.",
        "Connect character construction, Hangul morphology and phonology, semantic changes and present usage; label creative character play."
      ],
      [
        "국어·영어 × 생각의 문법 × IMAGINE",
        "Korean/English × Grammar of Thought × IMAGINE",
        "사고·사유·사색 같은 근접어를 정의·문맥·손그림·사진·영상·사례로 비교하며 단어 치환·적합한 표현·논술·스피치 연습. 영어 전용 스펠링비·사전 API·파생어·숙어를 같은 어휘 데이터 모델로 연결하되 번역과 의미 차이를 명확히 한다.",
        "Compare subtle word meanings with illustrations, cases and context; practice precise expression and argumentation. Share vocabulary structures while maintaining English-specific spelling and dictionary content."
      ],
      [
        "암기법 × 과목별 Atlas × 사무사·영어·의학",
        "Memory methods × Subject Atlas × Languages & medicine",
        "연상 그림·청킹·장소법·간격 반복·능동 회상·오답 복습을 다양한 과목에서 재사용한다. 실제 복습 결과를 비교하여 개인에게 적합한 학습 사유를 기록하고 검증되지 않은 효과는 주장하지 않는다.",
        "Use shared association, chunking, loci and retrieval tools across subjects; compare outcomes without unverified claims."
      ],
      [
        "사서삼경·고전 × 생각의 문법 × 독서·메모",
        "Classics × Grammar of Thought × Reading notes",
        "왼쪽 원문·오른쪽 뉴스·실화·상상 사례를 읽으며 전제·주장·근거·반례·적용 질문을 분리하고 사유 기록을 문장·논증으로 확장. 실제 출처와 가상 사례를 구별한다.",
        "Structure original texts, sources, fictional cases, claims, evidence and questions; develop reading reflections into arguments."
      ],
      [
        "인지과학·착시 × 맞춤 학습·학습치료 × 암기법",
        "PREVIEW × Personalized learning × Memory",
        "주의·지각·기억 현상 체험과 학습 앱에서 난이도·반복·시간·표현 방식을 선택하도록 한다. 수행 결과를 진단으로 해석하지 않고 치료 목적은 별도 검증.",
        "Explore attention, perception and memory with adaptive repetition, difficulty and formats; avoid interpreting performance as diagnosis."
      ],
      [
        "접근성 지원·BUTTON × 모든 학습 및 체험 앱",
        "Accessibility/BUTTON × All experiences",
        "버튼과 대체 입력, 색 대비·글자 크기·음성·키보드·모션 감소·난이도·취소와 되돌리기를 공통 설계에 넣고 실제 이용자와 검증. 특수 지원과 일반 설계 구분.",
        "Share accessible controls, alternative input, type sizes, contrast, sound, keyboard, reduced motion and undo; validate specialized features."
      ]
    ]
  ],
  [
    "지식 · 의학 · 과학",
    "Knowledge, medicine & science",
    [
      [
        "ARC × 과목별 학습 Atlas",
        "ARC × Subject Atlas",
        "학술 개념·문헌·관계·근거를 ARC에 축적하고 교과별 Atlas는 같은 노드의 쉬운 설명·교재 목차·그림·문제를 제공한다. 학술 근거와 학습용 비유는 분리.",
        "Maintain scholarly concepts and evidence in ARC; reuse nodes in student-friendly subject views with clear distinction between evidence and analogy."
      ],
      [
        "BODY ATLAS × BRAIN·커넥톰 × SKIN",
        "BODY ATLAS × BRAIN/connectome × SKIN",
        "피부 표면에서 표피·진피·혈관·혈구·분자로 확대하고 신경세포·뇌 연결망·뼈·골수까지 이동. 위치·스케일·단면·투명화·360도 탐색 도구와 3D 모델을 공유하고 정확성을 검증한다.",
        "Connect skin, tissue, vessels, cells, molecules, brain networks, bones and marrow through validated multiscale 3D navigation."
      ],
      [
        "BODY ATLAS × Medical Illustration × 과학 모형",
        "BODY ATLAS × Medical illustration × Science models",
        "기관·조직·세포·DNA·분자 모델을 그림·조립 모형·3D 출력 교구로 변환하고 실물 교구에서 디지털 지식 노드로 돌아간다. 해부학·병리학 표현 검증 및 출처 표시.",
        "Translate anatomical and molecular models into illustrated and physical learning objects; link to verified concepts."
      ],
      [
        "ARC × 심리검사·평가 × ATELIER PRO",
        "ARC × Psychological assessment × ATELIER PRO",
        "검사 이론·문헌·연구 근거와 상담·예술치료를 연결. 허가 자료 및 가상 사례로 척도 조합·면담·보고서 연습을 구상하며 검사 문항·채점 키·실제 임상 자료는 공개 지식과 엄격히 구분한다.",
        "Link assessment theory and evidence to practitioner education with authorized materials and fictional cases; separate protected tests and clinical records."
      ],
      [
        "KNOT × DNA·분자 × ARC",
        "KNOT × DNA/molecules × ARC",
        "전통매듭에서 교차·불변량·위상수학, DNA·분자 매듭으로 탐구를 확장. 공예 놀이, 수학적 구조, 과학 학습의 해석을 구별한다.",
        "Bridge craft knots, crossings, invariants, topology and molecular knots; distinguish models and scientific evidence."
      ],
      [
        "MICRO WORLD × BODY ATLAS × ARC",
        "MICRO WORLD × BODY ATLAS × ARC",
        "자연·재료 표면부터 현미경·세포·분자 등 스케일 탐험에 BODY ATLAS의 확대·이동 엔진을 공유. 대상마다 실제 축척과 출처를 표시한다.",
        "Reuse scale navigation for nature and materials; label scale and sources."
      ]
    ]
  ],
  [
    "취향 · 물건 · 공간",
    "Interests, objects & space",
    [
      [
        "MAP ISLAND × OBJECT MAP × 디지털 서랍",
        "MAP ISLAND × OBJECT MAP × Digital drawers",
        "문구·식기·장난감 섬에서 물건의 원료·구성·제작법·역사·브랜드·수리·폐기를 탐색하고 개인 서랍에 보유/관심/떠나보낸 물건을 기록. 가격·추억·위치·사진의 공개 범위를 분리한다.",
        "Explore object lifecycles and save owned, wanted or discarded objects with private memories, price, location and photos."
      ],
      [
        "MAP ISLAND × PATTERN MAP × MAKING MAP × MATERIAL",
        "MAP ISLAND × Pattern/Making maps × MATERIAL",
        "직물·문구·도자기·공예 섬에서 색·패턴·재료·도구·공정을 발견하고 매터리얼에서 직접 그리거나 제작. 만든 작품은 원본 참고 자료와 구별해 저장한다.",
        "Discover colors, patterns, materials, tools and processes, then create in MATERIAL and keep original work separate from references."
      ],
      [
        "MAP ISLAND × SOUND MAP × 블렌디드 티·향",
        "MAP ISLAND × SOUND MAP × Tea & fragrance",
        "차 산지·발효·다구·문화, 향료·조향·후각·화학, 자연 소리를 분야별 지도에 연결. 차 블렌딩·향 조합 놀이에서 실제 차·향기 키트로 선택적 이동.",
        "Connect tea, fragrance and natural sound topics to islands and optional physical sensory products."
      ],
      [
        "MINIATURE TOWN × 디지털 서랍 × 랩실 월드",
        "MINIATURE TOWN × Digital drawers × LAB world",
        "내 집 또는 상상의 방을 미니어처로 만들어 방·가구·물건 위치를 고유 ID로 배치하고 검색. 집 설계도 자동 생성은 장기 검토, 친구 초대 공간은 실제 집 도면과 분리.",
        "Arrange miniature rooms, furniture and objects with searchable IDs; consider automatic plans, keeping display homes separate from actual layouts."
      ],
      [
        "LOST MAP × 디지털 서랍 × LIFE ATLAS",
        "LOST MAP × Digital drawers × LIFE ATLAS",
        "사라진 가게·제품·기술·풍경의 역사와 개인의 잃어버리거나 떠나보낸 물건을 시간·공간·출처로 묶는다. 공공 기록과 개인 추억의 공개 권한은 분리.",
        "Connect histories of vanished objects and places with personal memories through time, location and sources, with separate permissions."
      ],
      [
        "MAP ISLAND × ARC × 덕후 관심사 지도",
        "MAP ISLAND × ARC × Interest Atlas",
        "만년필→잉크→색→화학→제지→인쇄처럼 일상 취향에서 학문으로 들어가는 경로. 손그림 섬과 학술 네트워크의 표현은 유지하고 공통 개념 ID와 자료 출처로 왕복한다.",
        "Use everyday interests as pathways to academic concepts while preserving hand-drawn islands and scholarly graphs."
      ],
      [
        "일반 장난감 × 고양이 앱 × TOY MAP",
        "Toys × Cat app × TOY MAP",
        "사물 지도와 디지털 놀이·실물 장난감 제작의 아이디어·색·형태·움직임을 연결. 고양이 놀이 경험은 사람용과 안전 조건이 달라 별도 실험하고 강한 점멸·장시간 노출을 피한다.",
        "Connect toy maps, safe motion and physical play; keep cat-oriented interaction separate and avoid intense flashing."
      ]
    ]
  ],
  [
    "기록 · 정서 · 개인 공간",
    "Records, emotion & personal space",
    [
      [
        "LIFE ATLAS × 하루의 시간·하루 궤적 × 포토 앱",
        "LIFE ATLAS × Daily time/trajectory × Photo app",
        "시간대별 활동·사진·색·기분 대신 사용자가 직접 지정한 메모를 하루 궤적으로 만들고 주·월·생애 지도에서 다시 탐색. 같은 원본 사진과 하루 기록을 하나의 데이터 구조에서 관리한다.",
        "Build visual daily trajectories from photos, colors and user-entered notes; revisit as weekly, monthly and lifetime views using shared records."
      ],
      [
        "LIFE ATLAS × 독서·메모 × 생각의 문법",
        "LIFE ATLAS × Reading notes × Grammar of Thought",
        "읽은 문장·질문·그림·생각·태그를 시간과 관심사에 따라 연결. 글쓰기에서 사고와 근거·반례를 구조화해 표현하고 개인 노트와 발행 글의 권한을 구분.",
        "Connect reading, questions, sketches and thoughts by time and topic; organize arguments while distinguishing private notes and published writing."
      ],
      [
        "BLACK HOLE × LIFE ATLAS × 닿아보는 미래",
        "BLACK HOLE × LIFE ATLAS × A Future We Can Touch",
        "생각과 기억을 가상 블랙홀에 흘려보내고 복구·삭제 여부를 선택하는 은유 체험. 보관 기록과 연결할 때 복사·삭제·복원 범위를 명확히 하고 가상에서 현실로 돌아오는 활동을 권유한다.",
        "Offer optional letting-go and restoration experiences with clear deletion boundaries and gentle returns to real-world activity."
      ],
      [
        "SYMBOL·DOT × MATERIAL × 생각의 문법",
        "SYMBOL/DOT × MATERIAL × Grammar of Thought",
        "관계 속 거리·색·크기·배치·상징을 조작한 장면이나 그림에 자신의 사유를 붙여 기록. 관계나 성격을 자동 해석하지 않고 상담 활용은 전문 검증을 분리한다.",
        "Explore interpersonal distance and symbols through creation and reflection without automatic personality or relationship judgments."
      ],
      [
        "포토 앱 × 디지털 서랍 × IMAGINE × LIFE ATLAS",
        "Photo app × Digital drawers × IMAGINE × LIFE ATLAS",
        "사진 한 장을 중복 저장하지 않고 물건 기록·팔레트·사진집·하루 일기에 선택적으로 참조. 동기화·삭제·원본 권한을 공통 정책으로 유지.",
        "Reference one original photo across inventory, palettes, photo books and journals; preserve consistent sharing and deletion rules."
      ]
    ]
  ],
  [
    "미술 · 활동 · 교육 · 전문가 실무",
    "Art, activity, education & professional work",
    [
      [
        "MATERIAL × ATELIER PRO × 심리검사·평가",
        "MATERIAL × ATELIER PRO × Professional assessment",
        "활동→치료→교육의 각 목적에 같은 매체 탐구·창작 엔진을 선택적으로 재사용. PRO는 프로그램 계획·회기 기록·실무 학습·가상 보고서 작성 훈련과 연결하되 실제 임상정보는 별도 보안 환경.",
        "Reuse art-media tools in distinct activity, therapy and education modes; connect PRO planning and fictional case training with secure clinical separation."
      ],
      [
        "MATERIAL × ATELIER × STORE × 치료 교구",
        "MATERIAL × ATELIER STORE × Therapeutic tools",
        "디지털 재료 체험 후 실물 종이·붓·점토·색재료·촉각 교구를 선택해 맞춤 키트를 구성. 일반 활동·교육·치료 목적의 안전 및 전문 사용 기준을 구분한다.",
        "Offer optional physical kits after digital material exploration; separate activity, education and clinical safety requirements."
      ],
      [
        "KNOT × 매듭 체험 키트 × MATERIAL × 수학 교육",
        "KNOT × Knot kit × MATERIAL × Math",
        "실 교차·색·굵기·반복을 시뮬레이션하고 실제 실을 묶어 과정과 사진을 기록. 위상수학은 과목별 Atlas, 공예는 MAKING MAP, 실물 매체는 MATERIAL로 연결.",
        "Explore knots digitally, then craft and document real pieces; connect topology, making and media."
      ],
      [
        "마법학교 × MATERIAL × 블렌디드 티·감각 키트",
        "Magic school × MATERIAL × Tea and sensory kits",
        "타로·별자리·향·색·차 테마를 그림·콜라주·감각 기록·실물 키트로 연결. 상징 놀이와 치료 주장 구분 및 향료·식품 안전 검토.",
        "Use symbolic themes for creative activity and optional sensory kits; review product safety and avoid therapeutic claims."
      ],
      [
        "닿아보는 미래 × 실물 연계 제품",
        "A Future We Can Touch × Physical products",
        "디지털 생성→현실의 손·감각 체험→사유·선택·재창조→비워내기 순환을 매체·매듭·과학 모형·차·장난감·고전 붓펜 활동에 공통 적용.",
        "Apply the four-stage digital-to-physical reflection cycle to art, knots, science models, tea, toys and calligraphy."
      ]
    ]
  ],
  [
    "통합 세계관 · 공통 기반",
    "Unified world & infrastructure",
    [
      [
        "랩실 월드 × 모든 앱·MAP ISLAND·ARC",
        "LAB world × Every app, MAP ISLAND & ARC",
        "각 앱·섬·방·하위 콘텐츠에 고유 번호와 주소를 주어 직접 선택하거나 주사위로 랜덤 이동. 세계관은 공간형 입구로 두고 모든 앱은 각각 단독 사용 가능하도록 한다.",
        "Assign stable app and content IDs; enable direct travel or dice-based discovery while preserving standalone access."
      ],
      [
        "랩실 월드 × 디지털 서랍 × 포춘쿠키·마니또·마피아",
        "LAB world × Digital drawers × Social play",
        "익명·가명 아바타, 친구 초대, 선택 공개된 물건·작품 전시를 연결. 포춘쿠키·마니또 선물·마피아식 추리 놀이를 선택형 공간으로 두고 차단·신고·초대 권한·휴식 알림 설계.",
        "Connect pseudonymous avatars and curated invitations with optional fortune cookies, secret gifts and social deduction, including privacy, blocking, reporting and breaks."
      ],
      [
        "공통 지식·어휘·색·사진·작품·물건·공간 ID",
        "Shared identities for knowledge, color, media and spaces",
        "공통 ID·출처·날짜·분류·태그와 관계 규격으로 앱 간 이동을 설계하고, 개인 데이터와 공개 지식은 저장·권한을 분리한다.",
        "Standardize identifiers, sources, dates, tags and relationships while separating public and private data."
      ],
      [
        "공통 창작·학습·검색·기록 엔진",
        "Shared creation, learning, search & recording",
        "그림·색·모션·3D·사진 처리, 자료 검색·태그·개념 링크, 카드·오답·복습, 기록·내보내기·접근성 도구를 모듈화. 앱마다 필요한 모듈만 사용하며 동의 없는 동기화 금지.",
        "Reuse modular rendering, search, links, review, export and accessibility; enable synchronization only with appropriate permission."
      ],
      [
        "현실로 돌아오는 세계 · AR/VR/XR",
        "A world returning to reality · AR/VR/XR",
        "가상에서 배움·사람·기억·창작을 경험하고 자연스럽게 현실에서 활동하도록 휴식 권유. 강제 체류 유도 없이 알림 끄기·시간 선택·언제든 나가기·2D 이용 경로를 유지.",
        "Design gentle breaks and user-controlled notifications, time, exits and accessible 2D alternatives."
      ]
    ]
  ]
];
const proposals=[
  [
    "우선 통합",
    "Merge first",
    "포토 앱 + 하루의 시간·하루 궤적 → LIFE ATLAS",
    "Photo + daily time/trajectory → LIFE ATLAS",
    "사진·시간·색·메모 저장을 한 번만 개발. 사진함·사진집·하루 궤적·주월·생애 보기로 나누고 사진 팔레트는 이매진으로 보낸다. 독립 포토 앱은 별도 수요가 확인될 때 검토.",
    "One data store with gallery, photo-book, daily and lifetime views; export colors to IMAGINE."
  ],
  [
    "우선 통합",
    "Merge first",
    "디지털 서랍 + 집 설계도·물건 찾기 + 버린 물건 구경",
    "Digital drawers + home plans, object finder & memories",
    "모두 물건과 공간을 핵심으로 하므로 디지털 서랍 하나에서 보유/관심/떠나보낸 물건, 사진·가격·메모·위치·도면·친구 초대용 전시로 나눈다. 실제 집 정보는 분리.",
    "One object-and-space archive with inventory, memories, location, plans and separately curated exhibits."
  ],
  [
    "귀속",
    "Parent project",
    "한자 창작 게임 → 사무사·IMAGINE 연계",
    "Character game → SAMUSA / IMAGINE",
    "독립 앱을 먼저 늘리지 않고 사무사의 글자 구조 학습·창작 놀이 탭으로 개발. 이매진 도형·그림 기능 재사용.",
    "Start as a character construction and creative-play mode in SAMUSA, using IMAGINE graphics."
  ],
  [
    "연계 시리즈",
    "Companion series",
    "사서삼경·격몽요결·장자·노자·순자·열자·묵자·고문진보 ↔ 사무사",
    "Classics series ↔ SAMUSA",
    "원문과 한자 사전은 직접 연결하되 뉴스·실화·상상 사례, 사유 기록, 종이책·붓펜은 고전 읽기라는 독자 목적이 있으므로 같은 시리즈의 별도 라이브러리로 유지.",
    "Link shared lexical tools; retain the distinct classics-reading and reflection library with print editions."
  ],
  [
    "우선 통합",
    "Merge first",
    "국어·언어학 + 미묘한 의미 차이 앱 + 표현 연습",
    "Korean linguistics + nuanced vocabulary + expression practice",
    "유의어 차이 앱은 따로 만들지 말고 국어 앱의 의미론·화용론·문맥·표현 연습에 넣는다. 생각의 문법의 논증·사고구조 연구는 연결해 유지. 영어는 공통 어휘 엔진에 영어 전용 콘텐츠.",
    "Make subtle word distinctions a Korean linguistics module. Connect reasoning research and share vocabulary infrastructure with separate English content."
  ],
  [
    "공통 엔진",
    "Shared engine",
    "암기법 + 맞춤 학습 + 과목별 오답·복습",
    "Memory methods + personalized learning + subject review",
    "각 과목에 중복 퀴즈를 만들지 않고 하나의 간격 반복·회상·연상 엔진으로 합친다. 암기법 자체 연구 화면은 별도 가능. 학습치료와 일반 학습을 동일시하지 않는다.",
    "Share retrieval, associations and review across subjects, with a memory-method exploration view; distinguish clinical support."
  ],
  [
    "공통 엔진",
    "Shared engine",
    "IMAGINE + PREVIEW + MATERIAL",
    "IMAGINE + PREVIEW + MATERIAL",
    "창작·인지과학 실험·매체 체험이라는 목적은 다르므로 독립성을 유지. 색·도형·그림·모션·팔레트·내보내기 엔진만 한 번 개발. 이매진의 색도감과 창작 기능은 동일 팔레트·자료 체계에 귀속.",
    "Keep distinct purposes while sharing palettes, canvas, animation and exports; group IMAGINE color and creation modules."
  ],
  [
    "귀속",
    "Parent project",
    "매체탐구 + ATELIER × STORE + 활동·치료·교육 → MATERIAL",
    "Media exploration + ATELIER STORE + activity/therapy/education → MATERIAL",
    "매터리얼 안에서 매체탐구와 세 가지 버전 및 실물 키트 연계를 제공. ATELIER PRO는 MATERIAL의 전문 계열 후보로 두되 전문 기록·권한·보안 업무 환경은 분리하고 최종 명칭은 미정.",
    "Place media exploration, modes and kits in MATERIAL; retain separate secure professional workflows under a possible PRO family."
  ],
  [
    "귀속",
    "Parent project",
    "OBJECT/PATTERN/SOUND/MICRO/MINIATURE/MAKING/LOST MAP + 관심사 지도 → MAP ISLAND",
    "Object/pattern/sound/micro/miniature/making/lost & interest maps → MAP ISLAND",
    "하나의 군도 서비스에 테마별 맵을 귀속시키고 소재·색·브랜드·지역·시간 필터를 공유한다. 전문 상세 지도는 각각 유지. ARC는 근거 중심으로 독립하고 연결.",
    "Put thematic maps in one archipelago with shared filters; preserve specialized views and distinct scholarly ARC."
  ],
  [
    "우선 통합",
    "Merge first",
    "SKIN + BODY ATLAS + BRAIN·커넥톰 + Medical Illustration",
    "SKIN + BODY ATLAS + BRAIN/connectome + Medical illustration",
    "하나의 인체 스케일 탐험 계열에서 SKIN은 입구, 뇌·커넥톰은 전문 하위 탐험, 의학 그림은 자료·출판·모형 제작에 재사용. ARC의 근거와 연결.",
    "One anatomical exploration family: SKIN entry, brain specialty, reusable medical illustrations and ARC evidence."
  ],
  [
    "귀속",
    "Parent project",
    "KNOT + 매듭 체험 키트 + 수학 교구 → KNOT",
    "KNOT + craft kit & math aids → KNOT",
    "시뮬레이션·위상수학·전통공예·실물 제작·교육을 한 프로젝트로 묶고 MATERIAL·MAKING MAP·ARC와 연결.",
    "Group simulation, topology, craft, physical kits and education under KNOT."
  ],
  [
    "귀속",
    "Parent project",
    "타로·별자리·향·색채놀이·포춘쿠키 → 마법학교",
    "Tarot, zodiac, scent, color & fortune cookies → Magic school",
    "상징·감각 놀이를 하나의 테마 세계에 두고 MATERIAL·IMAGINE 엔진 공유. 포춘쿠키 메시지 모듈은 월드에서도 사용. 블렌디드 티는 별도 제품 수요를 확인하기 전 감각놀이 코너로 시험.",
    "Combine symbolic and sensory play; reuse creation and fortune-cookie modules. Prototype tea as a sensory feature before deciding independence."
  ],
  [
    "분리 유지",
    "Remain distinct",
    "심리검사·평가 및 PRO / 일반 MATERIAL·LIFE ATLAS",
    "Assessment & PRO / public MATERIAL and LIFE ATLAS",
    "전문 실무 교육의 공통 이론·가상사례는 연결하되 검사 자료 접근·실제 임상기록·상담·치료와 일반 창작·일기는 분리. 자동 진단·채점이나 일반 기록의 임상 자동 전송을 하지 않는다.",
    "Connect professional education but separate protected test access, clinical records and public journals."
  ],
  [
    "분리 유지",
    "Remain distinct",
    "ARC / MAP ISLAND / 랩실 월드",
    "ARC / MAP ISLAND / LAB world",
    "각각 지식과 근거 / 취향과 사물 / 공간형 이동과 사회적 놀이가 목적. 공통 개념 ID·링크·지도 기술만 공유하고 독립 사용을 유지.",
    "Keep scholarly, interest and spatial/social purposes distinct while sharing identifiers and linking."
  ],
  [
    "분리 유지",
    "Remain distinct",
    "DOT·SYMBOL / BLACK HOLE / FILE COLOR / 고양이 앱",
    "DOT/SYMBOL / BLACK HOLE / FILE COLOR / Cat app",
    "고유 의도와 상호작용이 있는 DOT와 BLACK HOLE은 소형 체험으로 유지. FILE COLOR는 OS 유틸리티라 별도이고 팔레트만 재사용. 고양이 앱은 종별 안전과 사용 환경이 달라 분리.",
    "Keep distinct small experiences and OS/cat-specific tools, sharing only suitable modules."
  ],
  [
    "현재 집중",
    "Current focus",
    "ARC + MATERIAL부터 완성, 나머지는 기획 기록",
    "Complete ARC and MATERIAL first; archive others",
    "모두 동시 개발하는 계획이 아니다. 지식 노드·자료 링크와 매체 탐구·팔레트·작업 기능부터 작게 실현하고 검증된 공통 모듈을 점차 재사용한다. 기존 프리뷰와 원래 구상은 삭제하지 않는다.",
    "Complete small core ARC and MATERIAL features first and reuse proven modules gradually; preserve all existing previews and concepts."
  ]
];
const style=`
.lab-connections{max-width:940px;margin:36px auto 24px;color:#64636e;font:400 13px/1.75 -apple-system,BlinkMacSystemFont,"Helvetica Neue","Apple SD Gothic Neo","Malgun Gothic",Arial,sans-serif;letter-spacing:normal;text-align:left;overflow-wrap:anywhere}
.lab-connections *{box-sizing:border-box}
.lab-connections h2{font-size:19px;font-weight:550;color:#7264cf;line-height:1.4;margin:0 0 8px;letter-spacing:0}
.lab-connections h3{font-size:14px;font-weight:550;color:#7264cf;line-height:1.5;margin:25px 0 9px}
.lab-connections p{font-size:13px;color:inherit;line-height:1.75;margin:5px 0 12px;text-align:left}
.lab-connections .connection-intro{font-size:12px;color:#777780;max-width:780px}
.lab-connections .connection-controls{display:flex;align-items:center;gap:12px;margin:20px 0 12px;flex-wrap:wrap}
.lab-connections input{flex:1 1 200px;min-width:0;background:transparent;border:0;border-bottom:1px solid #dcd6ea;padding:8px 4px;color:inherit;font:inherit}
.lab-connections button,.connection-jump{border:0;background:none;padding:5px 0;color:#7264cf;font:inherit;cursor:pointer;text-decoration:underline;text-underline-offset:3px}
.lab-connections button:focus-visible,.lab-connections summary:focus-visible,.lab-connections input:focus-visible{outline:2px dashed #7264cf;outline-offset:3px}
.lab-connections details{border-top:1px solid #e5e2ed;padding:8px 0}
.lab-connections summary{cursor:pointer;color:#7264cf;font-size:14px;font-weight:500;line-height:1.65;padding:5px 0;list-style:none;display:flex;gap:8px;align-items:baseline}
.lab-connections summary::-webkit-details-marker{display:none}.lab-connections summary::before{content:"+";flex:none;display:inline-block;width:12px;color:#8f81c9}.lab-connections details[open]>summary::before{content:"−"}
.lab-connections .connection-count{font-size:11px;color:#8b8499;margin-left:auto;font-weight:400;white-space:nowrap}
.lab-connections .connection-row{padding:13px 4px 10px 21px;border-bottom:1px dotted #e7e3ed}
.lab-connections .connection-row:last-child{border-bottom:0}
.lab-connections .connection-row strong{font-size:13px;font-weight:600;color:#64616d;display:block;line-height:1.6}
.lab-connections .connection-type{font-size:11px;color:#8172bd;display:block;margin-bottom:3px}
.lab-connections .connection-foot{font-size:11px;color:#8b8499;margin-top:17px}
.lab-connections [hidden]{display:none!important}
.connection-jump{display:inline-block;margin:6px 0 18px 0;font-size:12px;line-height:1.6}
@media(max-width:700px){.lab-connections{margin-top:26px}.lab-connections .connection-row{padding-left:14px}.lab-connections h2{font-size:17px}}
`;
function make(tag,cls,txt){const e=document.createElement(tag);if(cls)e.className=cls;if(txt!==undefined)e.textContent=txt;return e}
window.LAB_CONNECTIONS_DATA={groups,proposals};
window.renderLabConnections=function(host,ko=true){
 if(!host)return;
 const language=ko?"ko":"en";
 if(host.dataset.connectionLang===language&&host.childElementCount)return;
 host.dataset.connectionLang=language;
 host.classList.add("lab-connections");
 if(!document.getElementById("lab-connections-style")){const css=make("style","","");css.id="lab-connections-style";css.textContent=style;document.head.append(css)}
 const t=(a,b)=>ko?a:b;
 const total=groups.reduce((n,g)=>n+g[2].length,0);
 host.replaceChildren(make("h2","",t("연결되는 지점","Points of connection")),make("p","connection-intro",t("2026.12.17 · "+total+"가지 연결 구상과 "+proposals.length+"가지 통합·귀속·분리 제안. 상상지도에 있는 아이디어의 연결 기능과 이용 흐름, 중복 개발을 피하는 방향을 기록합니다. 현재는 기획 및 제안 단계이며, 기존 프로젝트는 삭제하지 않습니다.", "2026.12.17 · "+total+" connection concepts and "+proposals.length+" consolidation/affiliation/separation proposals. These are planning notes, not implemented integrations. Existing concepts are preserved.")));
 const controls=make("div","connection-controls"), search=make("input"); search.type="search";search.placeholder=t("프로젝트·기능·연결 검색","Search projects, features or connections");search.setAttribute("aria-label",search.placeholder);
 const expand=make("button","",t("모두 펼치기","Expand all"));expand.type="button";
 const collapse=make("button","",t("모두 접기","Collapse all"));collapse.type="button";
 controls.append(search,expand,collapse);host.append(controls);
 const mergeHeading=make("h3","",t("통합·귀속 제안","Consolidation & affiliation proposals"));host.append(mergeHeading);
 const sections=[];
 function group(title,items,open,kind){const detail=make("details");detail.open=open;const sum=make("summary","",title);const count=make("span","connection-count",String(items.length));sum.append(count);detail.append(sum);
 const rows=items.map(r=>{const row=make("div","connection-row");
 if(kind==="proposal"){row.append(make("small","connection-type",t(r[0],r[1])),make("strong","",t(r[2],r[3])),make("p","",t(r[4],r[5])));}
 else{row.append(make("strong","",t(r[0],r[1])),make("p","",t(r[2],r[3])));}
 detail.append(row);return {row,text:r.join(" ").normalize("NFKC").toLowerCase()}});
 sections.push({detail,count,rows,title:title.toLowerCase(),initial:open});host.append(detail);return detail}
 group(t("어떤 앱을 합치고 무엇을 따로 둘까?","What should merge, and what stays distinct?"),proposals,true,"proposal");
 host.append(make("h3","",t("분야별 상세 연결 리스트","Detailed connections by field")));
 groups.forEach((g,i)=>group(t(g[0],g[1]),g[2],i===0,"connection"));
 const status=make("p","connection-foot","");status.setAttribute("aria-live","polite");host.append(status);
 const note=make("p","connection-foot",t("공개 지식, 개인 기록, 전문 임상정보의 권한을 분리합니다. 외부 사전·컬러 데이터·검사 자료·이미지 등은 이용 조건을 확인하고, 학습·임상 효과와 연동 기능은 검증 전 완료로 표시하지 않습니다.","Separate public data, personal records and professional clinical information. Verify rights and licenses; do not label proposed integration or unvalidated effects as complete."));host.append(note);
 function filter(){const q=search.value.normalize("NFKC").toLowerCase().trim(),terms=q.split(/\s+/).filter(Boolean);let n=0;for(const s of sections){let hits=0;for(const item of s.rows){const match=!q||terms.every(k=>(item.text+" "+s.title).includes(k));item.row.hidden=!match;if(match)hits++;}s.detail.hidden=!hits;s.count.textContent=String(hits);if(q&&hits)s.detail.open=true;else if(!q)s.detail.open=s.initial;n+=hits;}status.textContent=q?t("검색 결과 "+n+"개",""+n+" matching entries"):"";}
 search.addEventListener("input",filter);expand.onclick=()=>sections.forEach(s=>{if(!s.detail.hidden)s.detail.open=true});collapse.onclick=()=>sections.forEach(s=>s.detail.open=false);
};
})();