# ARC ATLAS VITAE — 연구 프로그램 개발 명세 초안
2026-12-19 · 계획 단계, 구현 및 경쟁 제품 검증 미완료

## 제품 방향
범용 지식 수집·구조화·분석·시각화 프로그램. NPI Atlas는 첫 실증 및 시연 프로젝트이며 전체 NPI 데이터베이스 완성은 출시 전제조건이 아니다. 기존 NPI 자료 보존. 학술적 정확성은 낮추지 않되 이해하는 문턱은 낮춘다.

## 경쟁 제품 조사 후보 (기능은 검증 필요)
- Zotero: 수집, PDF, 주석, 인용
- EndNote: 서지 관리
- Mendeley: 문헌 라이브러리, PDF
- Semantic Scholar: 학술 검색
- ResearchRabbit: 연쇄 탐색, 연구자 관계망
- Connected Papers: 유사 연구 군집
- Litmaps: 인용 지도, 신규 연구 추적
- Elicit: 연구 정보 추출 및 비교
- Consensus: 근거 중심 질문 답변
- scite: 인용 맥락, 지지·반박
- Scholarcy: 구조화 요약
- MAXQDA, NVivo, ATLAS.ti: 질적 코딩, 범주화, 멀티미디어 분석
- VOSviewer: 서지계량, 키워드 네트워크
- Gephi: 네트워크 분석 및 시각화
- Obsidian: 양방향 지식 연결
- Heptabase: 공간적 노트
- Rayyan: 문헌 선별
- Covidence: 체계적 문헌고찰 관리
각 제품의 실제 사용 경험, 장점, 불편, 누락 기능, 개선 방안, 비용 및 API/라이선스를 검증한다. 단순 기능 복제나 무조건적인 통합은 지양한다.

## 연구 흐름
DISCOVER 검색·탐색 → COLLECT 수집·문헌관리 → READ 원문·번역·주석 → EXTRACT 개념·데이터·근거 → ORGANIZE 분류·코딩 → CONNECT 관계·학제 연결 → ANALYZE 비교·통계·근거 분석 → VISUALIZE 2D/3D·시간축·인터랙티브 → PUBLISH 보고서·인용·공유·내보내기 → UPDATE 신규 연구·갱신.

## 차별화 가설 (독점 기능으로 확인된 것은 아님)
1. 논문 내부 개념, 정의, 가설, 방법, 결과, 한계 구조화.
2. 학문 전체에서 개별 개념, 연구, 원문 문장까지 다층 확대/축소.
3. 학문별 관점 비교 및 연결.
4. 동일 데이터의 학술형/탐구형 시각화 전환.
5. 모든 개념·관계의 논문, 페이지, 원문 근거 추적.
6. 개념 및 이론의 시간적 변화, 반박, 근거 축적.
7. 사용자 정의 분류 및 관계 편집, 개인 프로젝트 저장/내보내기.

## 추가 요구사항
국내 RISS/KCI/DBpia/KISS 및 국제 학술 자료 접근 가능성 검토. 다국어 검색 및 원문/번역 대조. 도서, 학위논문, 특허, 학술 영상, 연구 데이터. 철회/정정 확인. AI 분석과 직접 분석 구분. 재현성, 수정 이력, 데이터 소유권 및 이전, 저작권/API 조건. 원문 PDF·도표·데이터 보존, 직접 인용 정확성, 번역/요약/해석 구분, 3D 재구성 명시 및 의미 왜곡 금지.

## 검색 UI 시안
제목·저자·키워드·DOI 검색, 연구/리뷰 필터, 저자·학술지·연도·DOI·연구설계·원문 접근 여부 표시, 원문/근거/Atlas 연결. 실제 데이터베이스 연동 필요. 가상 논문은 시연용으로만 사용.
공통 UI: 흰색/밝은 회색, 차콜 글씨, 얇은 회색 창 외곽선, 연속 곡률, Gotham Rounded 영문 후보(라이선스 확인 필요), 한글 서체 미정, 버터옐로우 또는 소프트 라임 컨트롤(미확정), 기존 Vitae Blue 보존. 학술형은 정밀하고 탐구형은 컬러풀하며 직관적.

## 상태
본 문서는 개발 백로그이며 실제 기능 구현이나 시장 검증을 의미하지 않는다. 기존 사이트 화면 및 소스 동작은 변경하지 않는다.


## ARC SUPPLEMENTARY STUDIO — planned publishing module (2026-12-19)

- Produce scholarly supplementary materials: statistical charts, tables, concept/citation networks, methods diagrams, interactive 2D/3D figures and research models.
- Export PNG, SVG, PDF, CSV, JSON and standalone HTML/CSS/JS ZIP packages. Researchers own deployment and hosting; ARC need not host their published outputs. A custom domain is optional.
- Preserve source citations, data provenance, analysis parameters, version history, licensing and accessibility. Label reconstructions and distinguish measured from illustrative data.
- Support journal-specific submission requirements; static alternatives for interactive outputs. Do not redistribute copyrighted material without permission or include confidential participant data in public exports.
- Integrate as PUBLISH stage after DISCOVER → ORGANIZE → ANALYZE → VISUALIZE. Keep current search/library/PDF/knowledge extraction priorities unchanged.
- Status: approved product direction; not implemented.
