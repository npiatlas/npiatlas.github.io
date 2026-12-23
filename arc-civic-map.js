/* ARC civic knowledge map — editorial learning topics, not official legal advice or a case database. */
(function(){
'use strict';
const groups={
  "politics": [
    [
      "democracy",
      "민주주의·법치주의",
      "민주주의의 구성 원리, 다수결과 소수자 보호, 대표성과 책임성을 비교한다.",
      "헌법적 제약과 다수결은 어떻게 조화되는가?"
    ],
    [
      "power",
      "정치 제도",
      "대통령제·의원내각제·이원집정부제와 권력 구조를 비교한다.",
      "제도마다 책임과 견제는 어떻게 배분되는가?"
    ],
    [
      "assembly",
      "의회",
      "의회의 대표·입법·감시 기능과 위원회, 회의록, 표결을 탐구한다.",
      "법안의 제안과 심의 기록을 어떻게 확인할까?"
    ],
    [
      "elections",
      "선거",
      "선거제도, 선거구, 비례대표, 선거 참여와 대표성을 탐구한다.",
      "같은 득표율이라도 제도에 따라 결과가 달라지는 이유는?"
    ],
    [
      "parties",
      "정당",
      "정당의 조직·정책·정치적 경쟁과 정당체계를 비교한다.",
      "정당과 시민의 의견은 어떻게 연결되는가?"
    ],
    [
      "ideas",
      "정치사상",
      "자유주의·보수주의·사회주의·공화주의 등 정치사상의 역사와 내부 다양성을 비교한다.",
      "사상마다 자유·평등·국가를 어떻게 보는가?"
    ],
    [
      "participation",
      "시민 참여",
      "투표, 청원, 집회, 시민단체, 숙의와 사회운동의 형태를 탐구한다.",
      "참여 방식마다 어떤 기회와 제약이 있는가?"
    ]
  ],
  "law": [
    [
      "constitution",
      "헌법",
      "헌법의 구조, 기본권, 국가기관, 헌법 개정과 헌정 질서를 읽는다.",
      "공권력의 근거와 한계를 어떤 자료로 확인할까?"
    ],
    [
      "separation",
      "삼권분립·견제와 균형",
      "입법·행정·사법의 기능과 상호 견제, 기관의 독립성과 책임을 탐구한다.",
      "독립성과 책무성은 어떤 관계인가?"
    ],
    [
      "impeachment",
      "탄핵·헌법재판",
      "탄핵소추와 심판을 구분하고, 적용 조문·사실관계·주장·결정 이유를 확인하는 학습 주제다.",
      "소추 사유와 심판의 판단 기준, 실제 결론은 어떻게 구분할까?"
    ],
    [
      "judiciary",
      "사법 제도",
      "법원 조직, 심급, 법관 독립, 재판과 사법행정의 구분을 살펴본다.",
      "재판의 독립과 책임을 함께 보장하는 장치는 무엇인가?"
    ],
    [
      "precedent",
      "판례·법적 추론",
      "사건의 사실, 쟁점, 적용 규범, 판단 이유, 결론과 별개의견을 구별해 읽는다.",
      "같은 규범이 다른 사실관계에 적용될 때 무엇이 달라지는가?"
    ],
    [
      "legislation",
      "입법 과정·법령 체계",
      "법안·심사·의결·공포와 시행, 법률과 하위 규범의 관계를 원문으로 비교한다.",
      "법률안과 시행 중인 법률은 어떻게 구별하는가?"
    ],
    [
      "civil",
      "민법",
      "계약, 재산, 가족과 상속, 사적 권리 관계를 탐구한다.",
      "권리와 의무는 어떤 근거에서 발생하는가?"
    ],
    [
      "criminal",
      "형법",
      "범죄 성립, 책임, 형벌과 죄형법정주의를 탐구한다.",
      "구성요건과 사실 판단을 어떻게 구별할까?"
    ],
    [
      "administrative-law",
      "행정법",
      "행정권의 근거·한계, 행정행위, 행정구제의 구조를 탐구한다.",
      "행정기관의 결정에 이의를 제기하는 제도는 어떻게 다른가?"
    ],
    [
      "procedure",
      "소송법",
      "민사·형사·행정소송의 절차, 증거, 심급, 권리 보장을 비교한다.",
      "법적 절차와 결과를 구별해 읽는 방법은?"
    ],
    [
      "international-law",
      "국제법",
      "조약, 국제관습, 국제기구와 국제분쟁 해결의 규범을 탐구한다.",
      "국내법과 국제법의 관계를 어떻게 확인할까?"
    ],
    [
      "comparative-law",
      "비교법·국가별 법제",
      "국가와 시대에 따른 법체계, 법원, 권리 보장 방식의 차이를 비교한다.",
      "비교할 때 관할·시행시점·법체계 차이를 어떻게 기록할까?"
    ]
  ],
  "administration": [
    [
      "government",
      "정부 조직",
      "중앙·지방 행정기관과 공공기관의 역할, 권한, 책임을 구별한다.",
      "정책을 결정하고 집행하는 기관은 각각 어디인가?"
    ],
    [
      "policy",
      "공공 정책",
      "의제 설정, 정책 설계, 집행, 평가와 정책 근거를 탐구한다.",
      "정책 효과를 어떤 자료와 기준으로 평가할까?"
    ],
    [
      "bureaucracy",
      "관료제·공공기관",
      "행정 조직, 공직, 공공기관 운영과 책임성을 탐구한다.",
      "전문성과 민주적 통제는 어떻게 조화될까?"
    ],
    [
      "local",
      "지방자치",
      "지방의회, 지방정부, 조례, 주민 참여와 지역 서비스의 구조를 탐구한다.",
      "같은 정책이 지역마다 다르게 운영되는 이유는?"
    ],
    [
      "welfare",
      "복지 제도",
      "사회보험·공공부조·사회서비스의 제도 설계와 전달체계를 비교한다.",
      "지원 대상·재원·전달기관을 어떻게 확인할까?"
    ]
  ],
  "economy": [
    [
      "public-economy",
      "공공경제학",
      "시장 실패, 공공재, 정부 개입과 사회적 비용·편익을 탐구한다.",
      "한 정책의 비용과 혜택은 누구에게 돌아가는가?"
    ],
    [
      "tax",
      "조세·재정",
      "세입, 세출, 예산, 결산, 재정 정책과 조세 부담을 비교한다.",
      "예산안·확정 예산·결산은 어떻게 다른가?"
    ],
    [
      "systems",
      "경제체제·시장",
      "시장과 국가의 역할, 자원 배분과 경제체제의 다양한 형태를 비교한다.",
      "경제체제의 목표와 실제 성과를 어떻게 구분할까?"
    ],
    [
      "distribution",
      "소득·분배·불평등",
      "소득 분포, 빈곤, 불평등, 재분배와 지표의 의미를 탐구한다.",
      "평균과 분포, 명목과 실질은 어떤 차이가 있는가?"
    ],
    [
      "labour",
      "노동",
      "노동시장, 고용, 임금, 노동 정책과 노동권을 연결해 탐구한다.",
      "노동 통계와 개인의 노동 경험은 어떻게 연결될까?"
    ]
  ],
  "international": [
    [
      "diplomacy",
      "외교",
      "국가 간 협상, 외교정책, 동맹과 국제협력을 탐구한다.",
      "외교적 이해관계와 법적 의무를 어떻게 구별할까?"
    ],
    [
      "organizations",
      "국제기구",
      "국제연합 등 국제기구의 역할, 권한, 의사결정 구조를 비교한다.",
      "국제기구의 결정은 어떤 문서에서 확인할까?"
    ],
    [
      "security",
      "안보·국제분쟁",
      "안보 개념, 분쟁의 원인, 평화적 해결과 국제협력의 구조를 탐구한다.",
      "안보 정책과 인권 보호는 어떻게 연결되는가?"
    ],
    [
      "development",
      "개발",
      "국제개발, 불평등, 인도주의와 개발협력을 탐구한다.",
      "개발 지표가 보여주는 것과 놓치는 것은 무엇인가?"
    ]
  ],
  "history": [
    [
      "constitutional-history",
      "헌정사·법제사",
      "헌법 제정과 개정, 법제와 권리 보장의 역사적 변화 및 시대별 사료를 탐구한다.",
      "현재의 법제와 과거의 법제를 혼동하지 않으려면 무엇을 기록할까?"
    ],
    [
      "political-history",
      "정치사·사회운동",
      "국가와 정치제도, 시민권, 사회운동의 변화를 역사적 맥락에서 읽는다.",
      "사건을 당시의 제도와 사료를 바탕으로 어떻게 해석할까?"
    ]
  ],
  "philosophy": [
    [
      "political-philosophy",
      "사회·정치철학",
      "정의·자유·평등·정당성·권력·국가의 목적에 대한 서로 다른 논증을 비교한다.",
      "같은 사실을 공유해도 가치 판단이 달라지는 이유는?"
    ],
    [
      "logic",
      "논리학",
      "전제·결론, 연역·귀납, 타당성, 오류, 반론과 논증의 한계를 탐구한다.",
      "주장과 근거의 관계를 어떻게 평가할까?"
    ]
  ],
  "society": [
    [
      "institutions",
      "공적 제도와 사회 참여",
      "정치·법·행정·경제 제도를 별도로 복제하지 않고 각 도감과 연결해 사회적 영향을 살펴본다.",
      "한 제도가 일상과 공동체에 미치는 영향은?"
    ],
    [
      "social-analysis",
      "사회적 사건 읽기·팩트체크",
      "사건의 사실·법적 판단·가치 판단·정치적 주장을 구분하고 원문과 반론을 확인한다.",
      "각 주장에 필요한 근거와 검증되지 않은 부분은 무엇인가?"
    ]
  ],
  "rights": [
    [
      "basic-rights",
      "기본권·인권",
      "존엄, 자유, 평등, 권리 보장과 제한의 논점을 헌법·인권 규범과 연결한다.",
      "권리의 보장과 제한을 어떤 근거로 판단할까?"
    ]
  ],
  "media": [
    [
      "fact-check",
      "팩트체크·출처 검증",
      "원문·발언 맥락·보도 날짜·자료 작성 주체와 통계를 확인하고 사실·해석을 구별한다.",
      "보도와 실제 원문 사이에 어떤 차이가 있는가?"
    ]
  ]
},
edges=[["democracy","constitution"],["democracy","participation"],["democracy","political-philosophy"],["democracy","separation"],["power","government"],["power","separation"],["assembly","legislation"],["assembly","tax"],["assembly","impeachment"],["elections","parties"],["elections","participation"],["parties","ideas"],["ideas","political-philosophy"],["ideas","political-history"],["participation","basic-rights"],["participation","political-history"],["constitution","separation"],["constitution","basic-rights"],["constitution","constitutional-history"],["separation","impeachment"],["separation","judiciary"],["impeachment","precedent"],["impeachment","constitutional-history"],["impeachment","social-analysis"],["judiciary","precedent"],["judiciary","procedure"],["precedent","logic"],["precedent","procedure"],["legislation","administrative-law"],["legislation","government"],["civil","procedure"],["civil","basic-rights"],["criminal","procedure"],["criminal","basic-rights"],["administrative-law","local"],["administrative-law","procedure"],["international-law","organizations"],["international-law","diplomacy"],["international-law","security"],["comparative-law","constitutional-history"],["comparative-law","international-law"],["government","bureaucracy"],["government","policy"],["policy","public-economy"],["policy","tax"],["policy","welfare"],["local","welfare"],["local","participation"],["welfare","distribution"],["welfare","institutions"],["public-economy","tax"],["public-economy","systems"],["tax","distribution"],["systems","distribution"],["labour","distribution"],["labour","basic-rights"],["diplomacy","security"],["organizations","development"],["security","basic-rights"],["development","distribution"],["constitutional-history","political-history"],["political-philosophy","logic"],["political-philosophy","basic-rights"],["institutions","policy"],["institutions","democracy"],["institutions","social-analysis"],["social-analysis","logic"],["social-analysis","fact-check"],["social-analysis","precedent"],["fact-check","elections"],["fact-check","assembly"]],
aliases={"economy":{"미시경제":"미시경제학","거시경제":"거시경제학"},"international":{"분쟁":"안보·국제분쟁"}},
redirects={"society":{"정치":"./study.html?field=politics","법":"./study.html?field=law","경제":"./study.html?field=economy","사회학":"./study.html?field=sociology","문화인류학":"./study.html?field=anthropology","교육":"./study.html?field=education","미디어":"./study.html?field=media","국가별 경제·정책":"./study.html?field=economy#concept-systems","복지 제도·지역사회·사회복지 기관":"./study.html?field=administration#concept-welfare","사회복지학·여성학·젠더 연구":"./study.html?field=sociology","지역사회와 사회보장":"./study.html?field=administration#concept-welfare"}},
sourceKeys={"law":["legal","court","ccourt","assembly","compare"],"politics":["assembly","election","legal"],"administration":["legal","assembly","stats"],"economy":["stats","assembly"],"international":["compare","stats"],"history":["assembly","legal","compare"],"philosophy":[],"society":["stats","assembly","legal","court","ccourt"],"rights":["legal","ccourt","compare"],"media":["assembly","stats","election"]},
portals={"legal":["국가법령정보센터 · 법령·판례·연혁","https://www.law.go.kr/"],"court":["법고을 · 법률 자료·판례","https://lx.scourt.go.kr/main/"],"ccourt":["헌법재판소 · 결정문 검색","https://isearch.ccourt.go.kr/search.do"],"assembly":["국회도서관 · 의안·회의록 탐색","https://mdl.nanet.go.kr/potal/guide/assemInfo.do"],"election":["중앙선관위 · 선거통계","https://info.nec.go.kr/"],"stats":["KOSIS · 국가·국제 통계","https://kosis.kr/"],"compare":["국회도서관 · 국가별 법률정보","https://law.nanet.go.kr/lawliterinfo/lawInfoSite/lawInfoSiteKor.do"]};
const nodes=new Map(Object.entries(groups).flatMap(([field,rows])=>rows.map(([id,label,scope,question])=>[id,{id,field,label,scope,question}])));
const url=n=>'./study.html?field='+encodeURIComponent(n.field)+'#concept-'+n.id;
const neighbours=id=>edges.filter(e=>e.includes(id)).map(e=>nodes.get(e[0]===id?e[1]:e[0]));
const E=(tag,txt,cls)=>{const el=document.createElement(tag);if(txt)el.textContent=txt;if(cls)el.className=cls;return el;};
const A=(txt,href,cls)=>{const a=E('a',txt,cls);a.href=href;return a;};
function init(){
 if(!document.documentElement.matches('[data-lab-page=study]'))return;
 const field=new URLSearchParams(location.search).get('field'),rows=groups[field],grid=document.getElementById('categories');if(!rows||!grid)return;
 const own=new Map(rows.map(row=>[row[1],nodes.get(row[0])]));
 const existing=new Map([...grid.children].map(el=>[el.textContent,el]));
 // Merge exact aliases into existing canonical labels. Preserve the aliases in search.
 for(const [old,canonical] of Object.entries(aliases[field]||{})){if(existing.has(old)&&(existing.has(canonical)||own.has(canonical))){existing.get(old).remove();existing.delete(old);}}
 for(const [label,n] of own){const a=A(label,url(n),'category arc-civic-category');const old=existing.get(label);if(old)old.replaceWith(a);else grid.append(a);existing.set(label,a);}
 for(const [label,href] of Object.entries(redirects[field]||{})){const old=existing.get(label);if(old)old.replaceWith(A(label,href,'category arc-civic-category'));}
 const hint=E('p','연결된 항목을 선택하여 관련 개념과 탐구 질문을 살펴보세요.','arc-small arc-civic-hint');grid.before(hint);
 const section=E('section',null,'arc-civic-panel arc-shared');section.setAttribute('aria-labelledby','arc-civic-title');grid.after(section);
 const ref=E('section',null,'arc-civic-panel arc-shared');ref.append(E('h2','원문·공식 자료 탐색'));
 const list=E('div',null,'related-links arc-civic-links');for(const key of sourceKeys[field]){const [label,href]=portals[key];const a=A(label,href);a.target='_blank';a.rel='noopener noreferrer';list.append(a);}if(list.children.length){ref.append(E('p','원문에서 관할 국가, 작성일·시행일, 사건번호·문서번호를 확인하세요. 링크는 검색 경로이며 특정 결론의 근거로 등록한 자료가 아닙니다.'),list);section.after(ref);}
 function render(scroll){const id=location.hash.startsWith('#concept-')?location.hash.slice(9):'';const selected=nodes.get(id);const n=selected?.field===field?selected:nodes.get(rows[0][0]);section.id='concept-'+n.id;section.replaceChildren();const title=E('h2',n.label);title.id='arc-civic-title';title.tabIndex=-1;section.append(title,E('p',n.scope),E('h3','탐구 질문'),E('p',n.question));const linked=E('div',null,'related-links arc-civic-links');for(const target of neighbours(n.id)){const label=(target.field===field?'':(window.ARC_STANDARDS?.fields.find(f=>f.key===target.field)?.name||target.field)+' · ')+target.label;linked.append(A(label,url(target)));}section.append(E('h3','연결된 개념'),linked);
 if(['social-analysis','impeachment','precedent'].includes(n.id)){const note=E('details');note.append(E('summary','사회적 사건·판례 읽기 기록 양식'));const dl=E('dl');for(const [k,v] of [['사건 정보','국가·시점·사건번호·원문 URL'],['확인된 사실','자료로 확인한 사실과 아직 확인되지 않은 주장'],['법적 쟁점','적용 법령의 시행 버전·판례 원문·심판 단계'],['찬반 논거','각 주장의 전제·근거·반론·한계'],['판단 구분','법적 판단·가치 판단·정치적 주장을 따로 기록'],['비교','유사 사례·국가·시대·제도의 차이 및 비교 한계']])dl.append(E('dt',k),E('dd',v));note.append(dl,E('p','학습용 양식이며 특정 사건에 대한 사실 또는 법적 결론이 아닙니다.'));section.append(note);}
 for(const a of grid.querySelectorAll('a.arc-civic-category')){if(a.hash==='#concept-'+n.id&&new URL(a.href).searchParams.get('field')===field)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');}if(scroll){section.scrollIntoView({block:'start'});title.focus({preventScroll:true});}}
 window.addEventListener('hashchange',()=>{if(location.hash.startsWith('#concept-'))render(true);});grid.addEventListener('click',e=>{const a=e.target.closest('a.arc-civic-category');if(a&&a.hash===location.hash&&a.hash.startsWith('#concept-')&&new URL(a.href).searchParams.get('field')===field&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey&&!e.altKey){e.preventDefault();render(true);}});render(false);if(location.hash.startsWith('#concept-'))requestAnimationFrame(()=>render(true));
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
