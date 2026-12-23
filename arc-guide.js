(function(){
'use strict';
const D=window.ARC_STANDARDS,U=window.ARC_UI;if(!D||!U)return;
const root=document.getElementById('guide'),read=document.getElementById('arc-reading');
read.append(U.readings());
const q=new URLSearchParams(location.search),view=['standards','life','grammar'].includes(q.get('view'))?q.get('view'):'standards';
document.querySelector('[data-view="'+view+'"]').setAttribute('aria-current','page');
const E=(tag,txt,cls)=>{const n=document.createElement(tag);if(txt!=null)n.textContent=txt;if(cls)n.className=cls;return n};
const A=(txt,url)=>{const n=E('a',txt);n.href=url;if(url.startsWith('https:')){n.target='_blank';n.rel='noopener noreferrer'}return n};
function title(a,b){document.title=a+' · ARC';root.append(E('h1',a),E('p',b))}
function table(parent,rows){let t=E('table',null,'arc-table');for(const [a,b] of rows){let tr=E('tr'),th=E('th',a);th.scope='row';const td=E('td');if(typeof b==='string')td.textContent=b;else td.append(b);tr.append(th,td);t.append(tr)}parent.append(t);return t}
function detail(parent,title,open=false){let d=E('details',null,'arc-detail');d.open=open;d.append(E('summary',title));parent.append(d);return d}
function fieldLinks(parent,key,apps=false){const list=apps?D.apps:D.fields;const items=list.filter(x=>!x.internal&&(apps?D.appMap:D.fieldMap)[x.key]?.includes(key));let tags=E('div',null,'arc-tags');for(const item of items)tags.append(A(item.name,apps?'./projects.html?project='+item.key:'./study.html?field='+item.key));if(items.length)parent.append(tags);return items.length;}
function standards(){title('국제 지식 분류','연구 분야의 공식 분류를 뼈대로 삼고, 연결되는 도감과 프로젝트를 함께 탐색합니다. 코드는 공식 기준을 보존하고, 우리 프로젝트의 연결은 편집상 제안으로 구분합니다.');const ref=E('p',null,'arc-small');ref.append(A('OECD FORD 2015 · 공식 분류 구조','https://www.oecd.org/content/dam/oecd/en/publications/reports/2015/10/frascati-manual-2015_g1g57dcb/9789264239012-en.pdf#page=61'),document.createTextNode(' · 대분류 6 / 세부 분류 42 · 한국어는 탐색용 번역'));root.append(ref);
const axes=E('p','학문: OECD FORD · 교육: UNESCO ISCED-F · 프로젝트: ARC 자체 목적별 분류(P01–P06) · 사업 활동: ISIC / 제품·서비스: CPC. 조합지도는 여러 분야 사이의 관계와 탐색 예시이며, 별도 브랜드를 뜻하지 않습니다.','arc-small');root.append(axes,A('목적별 프로젝트 보기','./projects.html'));
const input=E('input',null,'arc-guide-search');input.type='search';input.placeholder='분야명, 공식 코드, 프로젝트 찾기 (선택)';input.setAttribute('aria-label','국제 분류 검색');root.append(input);
const wrap=E('section');root.append(wrap);
let hash=decodeURIComponent(location.hash.slice(1));let requested=hash.startsWith('ford-')?hash.slice(5):'';
function render(){let term=input.value.toLowerCase().trim();wrap.replaceChildren();if(term){const hits=D.fields.filter(f=>(f.name+' '+(D.fieldAliases?.[f.key]||'')).toLowerCase().includes(term));if(hits.length){const block=E('div',null,'arc-subfield');block.append(E('h3','관련 도감 검색 결과'));const tags=E('div',null,'arc-tags');for(const f of hits)tags.append(A(f.name,'./study.html?field='+f.key));block.append(tags);wrap.append(block)}}for(const g of D.ford){const [id,ko,en,c,subs]=g;const all=String([id,ko,en,...subs.flat()]).toLowerCase();let filtered=subs.filter(s=>!term||all.includes(term)&&[id,ko,en].join(' ').toLowerCase().includes(term)||s.join(' ').toLowerCase().includes(term)||D.apps.some(a=>D.appMap[a.key]?.includes(s[0])&&a.name.toLowerCase().includes(term))||D.fields.some(a=>D.fieldMap[a.key]?.includes(s[0])&&(a.name+' '+(D.fieldAliases?.[a.key]||'')).toLowerCase().includes(term)));if(term&&!filtered.length&&id!=='x')continue;if(id==='x'&&term&&!['융합','생활','탐색','x','arc'].some(x=>x.includes(term)))continue;
const d=detail(wrap,(id==='x'?'ARC 확장':id+' · '+ko)+' / '+en,!!term||(requested&&requested.split('.')[0]===id));d.id='ford-'+id;d.style.borderLeft='3px solid '+c;d.style.paddingLeft='12px';
if(id==='x'){const p=E('p','공식 FORD 번호가 아닙니다. 일상생활·융합 프로젝트를 별도 축으로 탐색합니다.');d.append(p);fieldLinks(d,'x');fieldLinks(d,'x',true);d.append(A('삶과 세계 · 지역사회 기회 탐색','?view=life'));continue}
for(const s of filtered){const [code,k,e]=s;const item=E('section',null,'arc-subfield');item.id='ford-'+code;item.append(E('h3',code+' · '+k),E('small',e));const canonical=(D.canonicalFields?.[code]||[]).map(key=>D.fields.find(f=>f.key===key)).filter(Boolean),residual=D.residualCodes?.includes(code);if(canonical.length){item.append(E('span','대표 학문 도감','arc-small-label'));const mainLinks=E('div',null,'arc-canonical');for(const f of canonical)mainLinks.append(A(f.name,'./study.html?field='+f.key));item.append(mainLinks)}else if(residual){item.append(E('p','공식 기타 분류 · 개별 주제의 적합성을 검토하여 연결하는 범주입니다.','arc-residual'))}else item.append(E('div','대표 학문 도감 미구축','arc-missing'));const linked=D.fields.filter(f=>D.fieldMap[f.key]?.includes(code)&&!canonical.some(c=>c.key===f.key));if(linked.length){item.append(E('span','관련 도감·주제','arc-small-label'));const tags=E('div',null,'arc-tags');for(const f of linked)tags.append(A(f.name,'./study.html?field='+f.key));item.append(tags)}if(D.apps.some(a=>!a.internal&&D.appMap[a.key]?.includes(code))){item.append(E('span','연결 프로젝트','arc-small-label'));fieldLinks(item,code,true)}if(code==='4.3')item.append(E('p','수의학 독립 도감: 기초수의학, 임상수의학, 동물종별 건강, 수의공중보건, 동물복지와 원헬스.','arc-small'));if(code==='1.6')item.append(E('p','탐구 확장: 세포·유전·진화·분류·생태·미생물·식물·동물·곤충·신경생물학. CONNECTOME과 연결하되 뇌가 없는 생명체도 탐구합니다.','arc-small'));if(code==='6.4')item.append(E('p','영화·영상·사진·회화·조각·음악·공연·무용·공예·디자인·패션은 문화통계 분류와도 교차 연결합니다.','arc-small'));d.append(item)}
}
}
render();input.addEventListener('input',render);if(requested)requestAnimationFrame(()=>document.getElementById('ford-'+requested)?.scrollIntoView({block:'start'}));
const edu=detail(root,'UNESCO ISCED-F 2013 · 교육 및 훈련 분야',false);edu.append(E('p','11개 공식 대분류를 먼저 제공합니다. 3자리·4자리 세부 코드는 원문 도입 및 매핑 검증 단계입니다.','arc-small'));table(edu,D.isced);
const standards=detail(root,'국제 기준 및 디자인 시스템',true);for(const s of D.standards){const a=E('div',null,'arc-subfield');a.append(E('h3',s[0]+' · '+s[2]),E('small',s[1]+' — '+s[4]),A('공식 기관 자료',s[3]));standards.append(a)}
standards.append(E('p','공통 구현 기준: Unicode·OpenType·WOFF2·SI·ISO 8601·ISO 3166·BCP 47·DOI·ISBN·ISSN·ORCID·IUPAC·MeSH·RDF/SKOS·OWL·UUID 등은 분야별 적합성 및 이용조건을 확인합니다. 법적 강제 규칙과 기술 표준, 권고 및 자체 규칙을 구분합니다.'));
standards.append(E('p','WCAG 텍스트 간격 기준은 사용자가 줄·문단·글자·단어 간격을 변경해도 내용과 기능이 손실되지 않아야 한다는 요구입니다. 모든 사이트의 기본 간격을 지정하는 규칙은 아닙니다. 전체 적합성 검증은 별도 진행합니다.'));
const audit=detail(root,'누락·중복 점검 및 개발 상태',true),allCodes=D.ford.flatMap(g=>g[4].map(s=>s[0])),used=new Set([...Object.values(D.fieldMap),...Object.values(D.appMap)].flat()),missing=allCodes.filter(c=>!used.has(c)),unmapped=[...D.fields.filter(a=>!D.fieldMap[a.key]),...D.apps.filter(a=>!D.appMap[a.key])];const dupe=(a)=>a.length-new Set(a.map(x=>x.key)).size;const residualCodes=new Set(D.residualCodes||[]),namedCodes=allCodes.filter(c=>!residualCodes.has(c)),canonicalMissing=namedCodes.filter(c=>!(D.canonicalFields?.[c]||[]).length||(D.canonicalFields[c]||[]).some(k=>!D.fields.some(f=>f.key===k)||D.fieldMap[k]?.[0]!==c)),invalidMap=[...Object.values(D.fieldMap),...Object.values(D.appMap)].flat().filter(c=>!allCodes.includes(c)&&c!=='x');
table(audit,[['기준 분류',D.ford.length-1+'개 대분류 / '+allCodes.length+'개 공식 세부 분류'],['기존 도감·프로젝트',D.fields.length+'개 도감 / '+D.apps.filter(a=>!a.internal).length+'개 공개 프로젝트 / '+D.apps.filter(a=>a.internal).length+'개 내부 연구 기능 (기존 ID 보존)'],['미매핑 항목',unmapped.length+'개'],['동일 ID 중복',(dupe(D.fields)+dupe(D.apps))+'개'],['대표 학문 도감',String(namedCodes.length-canonicalMissing.length)+' / '+namedCodes.length+'개 명시 학문 분류'],['대표 학문 누락',canonicalMissing.length+'개 · '+(canonicalMissing.join(', ')||'없음')],['공식 기타 분류',residualCodes.size+'개 · 독립 학문으로 간주하지 않음'],['연결 도감/앱 없음',missing.length+'개 코드 · '+(missing.join(', ')||'없음')+' (기타 분류 포함)'],['유효하지 않은 코드',invalidMap.length+'개'],['다음 검증','다른 국제 분류 전체 계층, 교차 매핑·버전·권리, 연결망 고립 노드, 접근성, 지역별 데이터 정확성·갱신, 의료·복지 근거와 개인정보 보호, 기존 프로젝트 공개 범위'],['상표 분류','비엔나·니스·로카르노 기준 도입 검토. 실제 로고별 도형·상품서비스 코드 및 권리 검증은 미완료.'],['상태 기준','완료 / 부분 구현 / 미구축 / 검증 필요 / 누락 / 보류'],['국제 확장','공통 지식과 국가별 제도 분리. 다국어·시간대·화폐·단위·주소 확장 예정.']]);audit.append(E('p','대표 학문 도감의 연결과 학습 목차 구축 여부를 확인한 수치입니다. 개별 학문 자료의 완성도 또는 전 세계 모든 지식의 완전한 분류를 뜻하지 않습니다. FORD 외 국제 분류는 별도 검증 대상입니다.','arc-small'));
}
const sources={
 mental:['국가정신건강정보포털 · 정신건강 정보·기관','https://www.mentalhealth.go.kr/portal/intro1/introInfo.do'],
 nhis:['국민건강보험공단 · 검진 대상/기관','https://www.nhis.or.kr'],
 cancer:['국가암정보센터 · 국가암검진','https://cancer.go.kr/lay1/S1T261C262/contents.do'],
 kdca:['질병관리청 국가건강정보포털','https://health.kdca.go.kr'],
 welfare:['복지로 · 지원제도','https://www.bokjiro.go.kr'],
 call:['보건복지상담센터 129 · 전화 안내','https://129.go.kr/counsel/counsel01.do'],
 red:['대한적십자사 · 지역 지원사업','https://www.redcross.or.kr'],
 hira:['건강보험심사평가원 · 의료기관 및 비용 정보','https://www.hira.or.kr'],
 data:['공공데이터포털 · 기관·프로그램','https://www.data.go.kr'],
 share:['공유누리 · 공공개방 시설','https://www.eshare.go.kr'],
 culture:['문화포털 · 지역문화 프로그램','https://www.culture.go.kr'],
 learn:['평생학습강좌 공공데이터','https://www.data.go.kr/data/15013110/standard.do'],
 gov:['정부24 · 지역 행정정보','https://www.gov.kr'],
 job:['고용24 · 일자리·훈련','https://www.work24.go.kr'],
 law:['대한법률구조공단 · 법률지원','https://www.klac.or.kr'],
 home:['마이홈 · 주거복지','https://www.myhome.go.kr'],
 food:['식품안전나라 · 식품·건강기능식품','https://www.foodsafetykorea.go.kr'],
 volunteer:['1365 자원봉사포털','https://www.1365.go.kr'],
 long:['노인장기요양보험','https://www.longtermcare.or.kr'],
 safety:['국민재난안전포털','https://www.safekorea.go.kr'],
 animal:['국가동물보호정보시스템','https://www.animal.go.kr'],
 finance:['금융감독원 · 금융 정보','https://www.fss.or.kr'],
 pension:['국민연금공단','https://www.nps.or.kr'],
 tax:['국세청','https://www.nts.go.kr'],
 digital:['디지털배움터','https://www.디지털배움터.kr'],
 transport:['국토교통부 · 교통정책','https://www.molit.go.kr'],
 end:['국립연명의료관리기관','https://www.lst.go.kr']
};
const topics=[
['건강','건강검진을 받고 싶어요','국가건강검진 · 검진 결과 · 암검진 · 치과·안과','건강검진 대상과 지정기관은 국민건강보험공단에서 확인하세요. 검진 항목과 준비사항, 비용은 예약 전에 확인하세요.',['nhis','cancer','kdca','hira']],
['건강','여성 건강을 알아보고 싶어요','유방·자궁·난소 · 월경·폐경 · 임신·출산','국가 유방암 검진은 40세 이상 여성에게 2년 주기로 안내됩니다. 유방촬영술은 X선 영상, 초음파는 음파를 이용하는 검사로 역할이 다릅니다. 치밀유방 여부·증상·가족력·과거 검진 결과에 따라 추가검사가 필요한지 의료진에게 상담하세요. 초음파·MRI·조직검사가 모든 사람에게 필요한 것은 아닙니다.',['cancer','nhis','kdca','hira']],
['건강','비용이 부담되어 병원에 가기 어려워요','무료진료·의료봉사·이동진료 · 의료비 지원 · 검진지원','보건소, 행정복지센터, 지역 복지관, 의료봉사·의료지원 단체에 문의하세요. 무료 여부와 대상 조건은 사업마다 다릅니다. 먼저 보건복지상담센터 129에서 연락할 곳과 지원대상 여부를 문의할 수 있습니다. 특정 검사가 무료라는 보장은 없습니다.',['call','welfare','red','hira','gov']],
['건강','남성·노인·장애인 건강을 알아보고 싶어요','전립선 · 만성질환 · 골다공증 · 치매 · 기능·이동·보조기기','개인 건강 상태 및 증상과 의료진 상담에 따라 검진과 관리 방법을 확인합니다. 보건소, 치매안심센터, 장애인 보건의료센터 및 보조기기센터의 대상과 이용 조건을 확인하세요.',['nhis','kdca','welfare','call']],
['건강','잘 먹고 건강하게 지내고 싶어요','영양소 · 식단 · 식품안전 · 영양제 · 상호작용','연령, 활동, 건강 상태, 알레르기, 복용 중인 약이 모두 중요합니다. 특정 체형이나 성별만으로 식사량 또는 영양제를 결정하지 않습니다. 식품과 영양제 성분, 제품 안전 정보 및 의료진 상담 경로를 제공합니다.',['food','kdca','nhis']],
['운동','집과 공원에서 운동하고 싶어요','홈트 · 의자·맨몸 · 공원 · 운동장 · 야외 기구','보건소, 체육센터, 복지관의 생활체육 프로그램과 공공 운동시설을 확인하세요. 운동 기구마다 이용방법·가동범위·안내문이 다르며 신체 기능, 통증, 기존 질환에 맞는 운동은 전문가와 상의하세요.',['share','gov','data','kdca']],
['운동','헬스장에 처음 가요','유산소·근력·균형·유연성 · 기구 사용 · 예절','공공체육센터와 민간 헬스장은 요금, 접근성, 강습 방식이 다릅니다. 기구 이용 전 직원에게 몸에 맞는 설정과 안전 수칙을 문의하세요. 초보자를 위한 안내·체험 수업이 있는지 확인할 수 있습니다.',['share','gov','data']],
['문화·교육','그림·음악·영화·공연을 즐기고 싶어요','문화원 · 문화재단 · 박물관·미술관 · 극장 · 지역축제','지역 문화재단·도서관·박물관의 무료 전시, 해설, 체험, 공연, 공예 수업 등을 탐색하세요. 신청 여부, 관람료, 장애인 접근성, 이동 시간을 확인하세요.',['culture','share','gov']],
['문화·교육','새로운 공부와 취미를 시작하고 싶어요','평생학습관 · 주민자치 · 도서관 · 복지관 · 디지털 교육','지역 평생학습관·공공도서관의 수업, 인문학, 외국어, 스마트폰, 생활기술 프로그램을 알아보세요. 무료·일부지원·유료를 구분하고, 전화 신청 가능 여부도 확인하세요.',['learn','share','culture','gov']],
['생활·복지','우리 집에 맞는 지원을 찾고 싶어요','1인가구 · 가족 · 아동·청소년 · 고령층 · 장애인 · 이주민','가구 상황과 거주 지역, 소득 등에 따라 조건이 달라집니다. 행정복지센터·가족센터·복지관에서 신청 대상과 준비 서류를 안내받으세요.',['welfare','call','gov']],
['생활·복지','집·주거 문제를 해결하고 싶어요','공공임대 · 주거비 · 집수리 · 주거 안전','마이홈과 지역 행정복지센터에서 자신의 자격 조건과 신청 시기, 서류를 확인하세요.',['home','welfare','gov']],
['생활·복지','돈·법률·일자리 정보를 알고 싶어요','금융교육 · 연금·세금 · 채무 · 무료 법률지원 · 노동권','공식 기관에서 제도와 자격을 확인하세요. 금융·법률 정보는 개인 상황에 따라 달라질 수 있으니 구체적인 판단은 해당 기관 상담을 이용하세요.',['finance','pension','tax','law','job','call']],
['생활·복지','돌봄이나 간병을 받고 싶어요','장기요양 · 가족돌봄 · 방문지원 · 보조기기','노인장기요양보험, 주민센터, 복지관, 지역 보건소 등을 통해 서비스 조건과 본인부담금, 대기기간을 확인하세요.',['long','welfare','call','gov']],
['생활·복지','안전하게 이동하고 생활하고 싶어요','교통약자 · 대중교통 · 응급·재난 · 키오스크 · 스마트폰','지역 교통약자 이동지원센터, 주민센터, 디지털 교육기관의 이용 방법을 확인하세요. 재난 안전 정보는 공식 안내를 따르세요.',['transport','gov','safety','digital']],
['생활·복지','다른 사람들과 만나고 싶어요','봉사 · 동아리 · 가족 · 관계 · 지역사회·일자리','자원봉사센터·복지관·평생학습관·고용센터에서 참여 방식을 알아보세요. 혼자 참여할 수 있는지, 활동 비용과 시간도 확인하세요.',['volunteer','learn','job','welfare']],
['생활·복지','생활기술을 배우고 싶어요','요리 · 세탁 · 청소 · 수리 · 재활용 · 에너지','공공 생활교육, 주민센터 강좌, 생활안전 정보를 연결합니다. 제품·설비 수리는 안전수칙과 전문가 도움 여부를 확인하세요.',['learn','gov','share']],
['생활·복지','삶의 전환기에 필요한 정보를 알고 싶어요','입학 · 취업·실직 · 은퇴 · 사별 · 돌봄 · 임종과 존엄','생애 전환별 행정·교육·노동·복지·완화의료, 장례와 연명의료 관련 제도를 알아보세요. 의료적 결정은 담당 의료진과 상의하세요.',['gov','welfare','job','end']],
['생활·복지','반려동물과 함께 살아가고 있어요','입양 · 동물등록 · 동물복지 · 지역지원','지역 동물보호센터, 공공 입양 및 동물등록 정보를 알아보고 반려동물 치료·예방은 수의사에게 상담하세요.',['animal','gov']]
];
const lifeEssentials=[["health","건강","예방·건강검진·수면·신체 활동·의료 이용과 건강 기록의 이해.",["medicine","public-health","health-sciences","sports"],["nhis","kdca"]],["nutrition","식단·영양","영양소·식품 표시·식품안전·식생활 계획·식품과 보충제의 차이. 개인에 맞는 식사는 의료진과 상담.",["nutrition","food","chemistry"],["food"]],["mental","정신건강","감정·스트레스·수면·정신건강 정보·상담과 치료·도움받는 기관. 자기진단이나 치료를 대신하지 않음.",["psychology","health-sciences","cognito"],["mental"]],["thinking","사유하는 힘","질문 만들기·관찰·개념 구분·근거·추론·논증·반례·오류·윤리·자기성찰.",["philosophy","cognito","education"],[]],["relationships","인간관계","의사소통·경청·공감·경계·갈등 조정·가족·친구·직장·공동체·사회적 지원.",["psychology","family","sociology","care"],["welfare","volunteer"]],["finance","생활재정","수입·고정비·변동비·예산·청구서와 납기·전기·수도·가스·통신요금·세금·건강보험 및 민간보험(보장·면책·갱신·청구)·연금. 계약서·청구 내역·납부일·갱신일을 알아보는 지식 목차.",["finance","household","economy","law"],["finance","gov","tax","pension","nhis"]]];
function essentials(){const sec=E('section',null,'arc-life-essentials');sec.id='life-foundations';sec.append(E('h2','삶의 기본'));const grid=E('div',null,'arc-life-essential-grid');for(const [id,name,description,fields,keys] of lifeEssentials){const a=E('section',null,'arc-life-essential');a.id='life-'+id;a.append(E('h3',name),E('p',description));const tags=E('div',null,'arc-tags');for(const key of fields){const f=D.fields.find(x=>x.key===key);if(f)tags.append(A(f.name,'./study.html?field='+key))}for(const k of keys){if(sources[k])tags.append(A(sources[k][0],sources[k][1]))}if(id==='thinking')tags.append(A('시각적 학습','?view=grammar'));a.append(tags);grid.append(a)}sec.append(grid);root.append(sec)}
function life(){title('우리 동네에서 누리는 삶','무엇을 검색해야 할지 모르더라도, 지금 하고 싶은 일을 선택해 보세요. 지식에서 실제 기관과 기회로 이어지는 안내입니다.');essentials();
const intro=E('section',null,'arc-brief');intro.append(E('strong','지역 안내 · 한국 우선'));const region=E('select');region.setAttribute('aria-label','거주 지역 선택');for(const p of ['전국','서울','부산','대구','인천','광주','대전','울산','세종','경기','강원','충북','충남','전북','전남','경북','경남','제주']){const o=E('option',p);o.value=p;region.append(o)}let hint=E('p','지역별 실시간 프로그램 조회는 아직 연결되지 않았습니다. 아래 공식 사이트에서 거주 지역을 선택하거나 주민센터에 문의하세요.','arc-small');intro.append(E('div','거주 지역 (선택)','arc-small'),region,hint);root.append(intro);
const filter=E('div',null,'arc-controls');let cat='전체';const btns=[];for(const k of ['전체','건강','운동','문화·교육','생활·복지']){const b=E('button',k);b.type='button';b.onclick=()=>{cat=k;render()};filter.append(b);btns.push([b,k])}root.append(filter);const grid=E('div',null,'arc-grid');grid.style.marginTop='12px';root.append(grid);
function render(){btns.forEach(([b,k])=>b.setAttribute('aria-pressed',String(k===cat)));grid.replaceChildren();for(const [c,name,desc,body,keys] of topics){if(cat!=='전체'&&cat!==c)continue;const d=E('details',null,'arc-grid-item arc-discovery-card');d.append(E('summary',name),E('small',desc),E('p',body));const links=E('div',null,'arc-tags');for(const k of keys){const [label,url]=sources[k];links.append(A(label,url))}d.append(E('h3','확인할 기관 및 자료'),links);
const step=E('p','문의할 때: '+(region.value==='전국'?'거주 지역·시군구':region.value+'의 시군구')+' / 이용 대상 / 비용(무료·일부지원·유료) / 신청 기간 / 필요한 서류 / 전화 신청 / 교통·접근성.','arc-small');d.append(step);const copy=E('button','문의 문구 복사');copy.type='button';copy.onclick=async()=>{let msg='안녕하세요. '+(region.value==='전국'?'제 거주 지역':region.value)+'에서 '+desc+' 관련 이용 가능한 지원 또는 프로그램을 알아보고 있습니다. 대상 조건, 비용, 신청 기간, 필요한 서류, 전화 신청과 방문 방법을 알려주실 수 있을까요?';try{await navigator.clipboard.writeText(msg);copy.textContent='복사했어요'}catch{const p=E('p',msg);d.append(p);copy.textContent='문의 문구 표시'}};d.append(copy);grid.append(d)}}
region.onchange=render;render();if(location.hash.startsWith('#life-'))requestAnimationFrame(()=>document.getElementById(location.hash.slice(1))?.scrollIntoView({block:'start'}));root.append(E('p','정보 확인 기준: 2026-12-23. 기관·비용·프로그램의 실제 운영 및 자격은 공식 기관에서 다시 확인해야 합니다. 개인 의료·법률·금융 판단, 예약·신청 또는 실시간 조회를 대신하지 않습니다. 다른 국가의 제도는 별도 데이터로 확장 예정입니다.','arc-small'));
}
function grammar(){title('Visual Grammar · 시각 문법','COGNITO의 시각적 학습 체계. SYMBOL의 기호 연구, MEMORY LAB의 기억·인출 실험, ARC의 지식 구조, LAB의 디자인 시스템을 연결합니다. 아래 표기는 공식 학문 규칙이 아니라 개인 학습용 제안이며 해당 분야의 국제 표준을 우선합니다.');const refs=E('div',null,'arc-tags');refs.append(A('COGNITO','./study.html?field=cognito'),A('SYMBOL','./study.html?field=symbol'),A('MEMORY LAB','./projects.html?project=memory'),A('ARC 분류·표준','?view=standards'));root.append(refs);
const c=detail(root,'01 · 컬러와 계열',true);c.append(E('p','분야색은 노트 표지·탭·제목에, 내용색은 본문 필기의 역할에 사용합니다. 색상만으로 의미를 구분하지 않습니다. 맑은 톤의 아래 팔레트는 초안입니다.'));const swatch=(name,color,desc)=>{let n=E('span');let s=E('i',null,'arc-swatch');s.style.background=color;n.append(s,document.createTextNode(name+' · '+color+' · '+desc));return n};
table(c,D.ford.map(g=>[g[1],swatch(g[2],g[3],'분야색')]));
table(c,[['검정',swatch('본문','#333333','기본 설명')],['회색',swatch('보조','#808080','출처·부연')],['파랑',swatch('정의','#3978C5','원리·공식')],['초록',swatch('근거','#32936F','사례·응용')],['노랑',swatch('핵심','#E5C84C','강조')],['주황',swatch('조건','#D18A28','예외·주의')],['빨강',swatch('정정','#C64B4B','오류·오개념')],['보라',swatch('연결','#8961B5','통합')],['분홍',swatch('생각','#B96D91','개인 아이디어')]]);
const parts=[
['02 · 번호와 계층',[['Ⅰ, Ⅱ, Ⅲ','최상위 단원'],['1 · 1.1 · 1.1.1','자동 계층형 목차'],['(1) · ①','세부 항목 · 절차'],['A · a','유형 · 하위 유형'],['[1] · ¹','참고문헌 · 각주'],['UUID / DOI','표시 순번과 영구 식별자는 분리']]],
['03 · 기호와 관계',[['★ ☆ ! ? ※','핵심 / 보조 / 주의 / 의문 / 참고'],['✓ × △ ○ □ ⚑','확인 / 오류 / 부분 이해 / 이해 / 미확인 / 복습'],['→ ← ↔ ⇒ ⇔','방향·역방향·상호작용·논리·필요충분'],['↑ ↓ ∴ ∵','증가·감소·결론·이유'],['∝ ≈ ≠ ≡ ∈ ⊂ ∩ ∪','비례·근사·상이·동치·소속·부분집합·교집합·합집합'],['∀ ∃ ¬ ∧ ∨','전칭·존재·부정·논리곱·논리합']]],
['04 · 타이포그래피',[['32 / 24 / 20 / 18 / 16 / 14 / 12px','대제목 · 중제목 · 소제목 · 주요 개념 · 본문 · 보조 · 메타데이터 (초안)'],['400 / 500 / 600 / 700','본문 · 세부 제목 · 중제목 · 대제목'],['한글 자간 -0.02~0em','영문 0~0.02em. 자간은 중요도 아닌 가독성 중심.'],['행간 1.6~1.8','일반 본문, 제목 1.2~1.4, 필기 1.8~2.2'],['4 / 8 / 12 / 16 / 24 / 32 / 48 / 64px','요소·문단·주제 간 여백의 초안'],['들여쓰기·정렬','종속 관계와 정보 단위']]],
['05 · 선·박스·도형',[['실선 연결 / 굵은 실선','직접 관계 / 주요 관계'],['점선 / 파선','간접·잠정 관계 / 가설'],['이중선 / 화살표 / 양방향','강조·별도 구획 / 흐름 / 상호작용'],['실선 박스','확정 구성'],['점선 박스','잠정·개발 예정·미확정'],['파선 박스','가상·확장 가능'],['굵은 / 이중 / 배경 채움','핵심 / 독립 관리 / 느슨한 그룹'],['원 · 사각형 · 마름모 · 둥근 사각형','개념 · 정보 · 조건 · 시작/종료 (도식 표준을 우선)'],['곡률 · 그림자 · 투명도 · 패턴 · 질감','영역 성격·깊이·상태·보조 분류. 접근성 병행']]],
['06 · 강조와 문장부호',[['굵게 / 밑줄 / 취소선','핵심 · 확인 · 수정 전 내용'],['형광 / 박스 / 회색','복습 우선 · 정의/공식 · 보조'],['기울임','학명·수학 변수 등 관례'],['( ) · [ ] · { } · “ ”','부연 · 인용·편집 보충 · 집합 · 직접 인용'],['〈 〉 · 《 》 · : · ; · / · …','작품 · 간행물 · 정의 · 관련 구분 · 대안 · 생략']]],
['07 · 공간·학습·기억',[['코넬 노트','왼쪽 질문과 인출 단서 / 중앙 개념·설명 / 하단 요약'],['0~5 상태','미학습 → 읽기 → 부분 이해 → 이해 → 독립 인출·설명 → 응용 (개인 척도, 검증된 표준 아님)'],['목차 · 트리 · 타임라인 · 순서도','계층 · 분류 · 시간 · 절차'],['네트워크 · 매트릭스 · 벤 · 좌표 · 지도','연결 · 비교 · 공통점 · 변수 · 공간'],['순환 · 피라미드 · 방사 · 3D','반복 · 위계 · 확장 · 공간 관계'],['기억 실험','색·기호·연상·장소·청킹과 인출을 비교하되 실제 효과를 단정하지 않음']]],
['08 · 접근성·공통 토큰',[['컬러','색 공간, 명도·채도·대비 및 색각 다양성'],['서체·여백','반응형·글자 확대·행간·자간 사용자 조정'],['인터랙션','키보드·터치 영역·의미 있는 상태·축소 모션'],['국제 표준','공식 표기·시각화 규칙 및 분류 우선, 자체 규칙 별도 기록'],['운영','공통 토큰 중앙관리와 변경 이력, 사용성 검증']]]
];
for(const [label,rows] of parts){const d=detail(root,label);table(d,rows)}
root.append(E('p','처음부터 모든 규칙을 사용하기보다 기본 색상과 기호 몇 가지로 시작한 뒤 공부하면서 개별 규칙의 효용과 부담을 점검합니다.','arc-small'));
}
if(view==='standards')standards();if(view==='life')life();if(view==='grammar')grammar();
})();
