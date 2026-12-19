# ARC와 독립 프로젝트의 통합 구조 및 기능 재분류
2026-12-20 · LAB WORLD BLUEPRINT · 설계 제안 (확정 및 구현 전)

실제 랩실 GitHub 소스에 등록된 26개 프로젝트와 113개 하위 구상을 기준으로 검토했다. IMAGINE과 MAP ISLAND는 단순한 색채 앱이나 지도 앱이 아니므로 원래 구상의 범위를 유지한다. SEEM과 PREVIEW는 별개 프로젝트로 중복 계산하지 않는다. ARC 확장으로 공통 기능을 통합하되 독립적인 체험과 창작 방식까지 흡수하지 않는다.

## 1. 전체 플랫폼 구조 재설계
```mermaid
flowchart TD
 L["LAB is here! · Independent Research & Creative Lab"] --> A["ARC · 지식 플랫폼"]
 L --> I["독립 프로젝트 · 전문 체험·창작 플랫폼"]
 A --> R["RESEARCH"]
 A --> E["LEARNING"]
 A --> F["LIFE"]
 I --> M["MATERIAL"]
 I --> J["IMAGINE"]
 I --> P["MAP ISLAND"]
 I --> S["SEEM · KNOT · DOT …"]
 A <--> I
 A --> C["공통 기술 기반"]
 I --> C
 classDef arc fill:#e5edfc,stroke:#496cc5,color:#383a3d
 classDef independent fill:#f7f6f3,stroke:#83b8a0,color:#383a3d
 class A,R,E,F arc
 class I,M,J,P,S independent
```
공통 기술 기반: AI · 데이터베이스 · 검색 · 기록 · 분류 · 2D/3D 시각화 · 접근성 · 내보내기. ARC가 모든 앱을 소유하는 것이 아니라 랩실의 독립 프로젝트들이 공통 기술을 활용하는 구조.

## 2. 기존 26개 프로젝트 전수 분류
### ARC로 통합할 프로젝트
| 기존 프로젝트 | 귀속 | 통합 내용 |
|---|---|---|
| ARC ATLAS VITAE | ARC 전체 | 연구·학습·삶의 지식 플랫폼 |
| LIFE ATLAS | LIFE | 생애 기록·시간·사진·성장 과정 |
| 독서·메모 | LEARNING / LIFE | 독서 기록·문장·질문·메모 |
| 생각의 문법 | LEARNING | 사고·논증·근거·반론 |
| FILE COLOR | 공통 기능 | 파일·폴더·색상 분류 |
| 영어·외국어 | LEARNING | 어휘·숙어·파생어·시각적 연상 |
| 국어·언어학 | LEARNING | 한글·언어 구조·의미·표현 |

7개는 검색·저장·학습 기록 시스템을 반복 개발하지 않고 기존 명칭과 구상을 보존하며 내부 모듈로 발전시킨다.

### 독립적으로 유지하면서 ARC와 연동할 프로젝트
| 프로젝트 | 독립성을 유지하는 이유 |
|---|---|
| MATERIAL | 미술매체 체험·창작·치료 실무 |
| IMAGINE | 전 분야 개념의 조합과 새로운 존재의 창조 |
| MAP ISLAND | 사물·관심사·감각·미시세계 등을 탐험하는 독자적 세계관 |
| SEEM | 인지과학·시지각·착시의 직접적인 실험 |
| KNOT | 전통공예·매듭이론·시뮬레이션·실물 교구 |
| DOT / SYMBOL | 상징과 관계의 거리감을 표현하는 경험 |
| BODY ATLAS | 인체·피부·뇌·분자의 전문적인 입체 탐험 |
| 사무사 | 한자 조작·창작 게임·고전 읽기·실물 교재 |
| 심리검사·평가 | 전문 평가 및 사례 기록 |
| 직업상담 | 진로 설계·직무 탐색·상담 실무 |
| 디지털 서랍 | 실제 사물·집 도면·물건 찾기·디지털 전시 |
| FOOD LAB | 식재료·맛·향·식감 조합 및 플레이팅 |

12개는 지식을 읽고 연결하는 것 이상의 고유 기능이 있어 독립 유지하되 공통 기술과 필요한 지식만 연결한다.

### 독립 창작·체험·출판 프로젝트
| 프로젝트 | 역할 |
|---|---|
| 닿아보는 미래 | AR·촉각·신체 경험·RIPPLE |
| 사이의 글들 | 글쓰기·사유·출판 |
| 고양이 앱 | 반려묘 놀이·상호작용 |
| 마법학교 | 상징·향·차·감각 놀이 |
| BLACK HOLE | 블랙홀·시공간 체험 |
| 인터랙티브 창작 공간 | 색·형태·빛·소리·움직임을 활용한 창작 |
| 랩실 월드 | 랩실의 통합 공간·세계관·탐험 |

7개는 ARC에 종속시킬 필요가 없다.

```mermaid
pie title 26개 프로젝트 재분류
 "ARC 및 내부 모듈" : 7
 "독립 프로젝트 + ARC 연동" : 12
 "독립 창작·체험·출판" : 7
```
색상 기준: 비태 블루 #496cc5 (7개, 26.9%), 그린 #83b8a0 (12개, 46.2%), 퍼플 #a695d8 (7개, 26.9%). 삭제 없이 역할 재분류.

## 3. ARC 내부 확장 구조
### ARC RESEARCH — 연구하고 검증하는 지식
- 국내외 학술자료 통합 검색
- 논문 관리·AI 분석·문헌고찰
- 학문별 지식그래프
- NPI Atlas
- 학술 도표 및 Supplementary Materials

### ARC LEARNING — 배우고 이해하는 지식
- 전 학문 분야 학습 Atlas
- 국어·영어·외국어
- 독서·문장·개념 정리
- 생각의 문법·논증 훈련
- 암기·연상·복습·학습 기록
- 강의·교재·교육자료 아카이브

### ARC LIFE — 살아가면서 축적하는 지식
- LIFE ATLAS
- 생애 기록·하루의 시간
- 사진·시각 일기
- 경험·관심사·질문·발견
- 개인 목표 및 변화의 기록
- 실패와 성장의 기록

```mermaid
flowchart TD
 R["RESEARCH · 연구"] <--> E["LEARNING · 학습"]
 E <--> L["LIFE · 삶"]
 L <--> R
 R --> V["ARC VISUALIZATION ENGINE"]
 E --> V
 L --> V
 classDef blue fill:#e5edfc,stroke:#496cc5,color:#383a3d
 classDef green fill:#e5f2eb,stroke:#83b8a0,color:#383a3d
 classDef yellow fill:#fff5d5,stroke:#d4b55c,color:#383a3d
 class R,V blue
 class E green
 class L yellow
```
세 영역은 지식 구조화 및 2D·3D 시각화 엔진을 공유한다. 하나의 지식이 세 영역을 오갈 수 있도록 설계한다.

## 4. 특히 겹치는 대형 프로젝트의 차이
- ARC (#496cc5) — 지식의 이해와 구조화: 무엇을 알고 있으며, 어떤 근거와 관계가 있는가?
- IMAGINE (#b64b69) — 조합과 창조: 서로 다른 존재를 결합하면 무엇이 새롭게 탄생하는가?
- MAP ISLAND (#d4b55c) — 세계의 탐험: 사물·관심사·패턴·소리·미시세계에는 무엇이 존재하는가?
- MATERIAL (#7ca64e) — 매체의 경험: 재료를 통해 무엇을 느끼고 표현하고 창작할 수 있는가?

```mermaid
flowchart TD
 P["종이 · 하나의 소재"] --> A["ARC · 역사·화학적 구조·관련 연구"]
 P --> I["IMAGINE · 종이 × 빛 × 기억"]
 P --> M["MAP ISLAND · 종류·사물·제작 과정"]
 P --> T["MATERIAL · 물성·미술 활동·치료적 활용"]
 classDef a fill:#e5edfc,stroke:#496cc5,color:#383a3d
 classDef i fill:#fbeef3,stroke:#b64b69,color:#383a3d
 classDef m fill:#fff5d5,stroke:#d4b55c,color:#383a3d
 classDef t fill:#edf5e5,stroke:#7ca64e,color:#383a3d
 class A a
 class I i
 class M m
 class T t
```

| 플랫폼 | 종이를 다루는 방식 |
|---|---|
| ARC | 종이의 역사·화학적 구조·관련 연구 |
| IMAGINE | 종이 × 빛 × 기억 등 새로운 조합 |
| MAP ISLAND | 종이의 종류·사물·제작 과정 탐험 |
| MATERIAL | 종이의 물성·미술 활동·치료적 활용 |

역할을 구분하면 중복이 아니라 연결이 된다.

## 5. 공통으로 개발하고 재사용할 기술
- 통합 검색 및 자료 수집
- AI 분석과 생성
- 데이터베이스와 개인 계정
- 지식그래프 및 2D·3D 시각화
- 도감 제작 엔진
- 시간축 및 기록 시스템
- 색상·형태·분류 시스템
- 시뮬레이션 기반 기술
- 접근성 및 대체 입력
- 학술 도표·문서·인터랙티브 결과물 내보내기

미술치료 사례 기록이나 심리평가 자료처럼 민감한 정보는 별도의 권한과 저장 체계로 보호한다.

## 6. 최종 개발 우선순위 제안
| 단계 | 프로젝트 |
|---|---|
| 현재 주력 | ARC · MATERIAL |
| 후속 개발 | SEEM · DOT · KNOT |
| 장기 대형 플랫폼 | IMAGINE · MAP ISLAND |
| 전문 확장 | BODY ATLAS · 사무사 등 |
| 통합 세계관 | LAB WORLD · EARTH |

주식 앱, 의류 제작 앱 등 별도로 이야기했던 후보도 기존 구상에서 삭제하지 않고 보존한다. 투자 기록과 경제 학습은 ARC와 연결할 수 있지만 전문 투자 도구나 의류 패턴 제작 기능은 별도로 검토한다.

**26개의 앱을 각각 처음부터 개발하는 것이 아니라, 공통 기술 기반 위에서 서로 다른 전문 프로그램을 발전시키는 방식이다.**

검토 범위: GitHub에 등록된 26개 프로젝트와 113개 하위 구상을 기준으로 한 프로젝트 단위 재분류. 113개 기능 각각의 최종 귀속 확정과 전체 과거 구상의 누락 여부 확인은 추가로 필요하다. 기존 조직도나 프로젝트 데이터는 변경하지 않는다. 그림은 대화의 조직도와 분류 그림을 Mermaid 도식으로 재구성한 것이며 동일한 UI 렌더링은 아니다.
