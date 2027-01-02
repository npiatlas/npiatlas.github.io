/* Additive shared UI — original marks, URLs, internal projects and text stay intact. */
(function(){
'use strict';
const D=window.ARC_STANDARDS;if(!D)return;
const $=(s,r=document)=>r.querySelector(s), E=(tag,txt,cls)=>{const n=document.createElement(tag);if(txt!=null)n.textContent=txt;if(cls)n.className=cls;return n;};
const link=(txt,href)=>{const a=E('a',txt);a.href=href;return a};
const groups=Object.fromEntries(D.ford.map(g=>[g[0],g]));
const codes=Object.fromEntries(D.ford.flatMap(g=>g[4].map(s=>[s[0],s[1]])));codes.x='융합·생활·탐색 (ARC 자체)';
const map=(key,app)=>((app?D.appMap:D.fieldMap)[key]||['x']);
const projectGroups=Object.fromEntries(D.projectGroups.map(g=>[g[0],g]));
const projectGroup=Object.fromEntries(D.projectGroups.flatMap(g=>g[4].map(key=>[key,g[0]])));
const broad=(key,app)=>app?(projectGroup[key]||'P06'):map(key,false)[0].split('.')[0];
const color=(key,app)=>app?null:groups[broad(key,false)]?.[3]||'#496cc5';
function heading(code,app){const g=(app?projectGroups:groups)[code];const h=E('h2',null,'study-group-heading arc-ford-heading');const prefix=code==='x'?'':code+' · ';const suffix=app?' · 프로젝트':'';h.append(E('span',prefix+g[1]+suffix),E('small',g[2],'arc-small'));h.dataset.langKo=prefix+g[1]+suffix;h.dataset.langEn=prefix+g[2]+(app?' · Projects':'');return h}
function groupTiles(tiles,app){const arr=[];for(const g of (app?D.projectGroups:D.ford)){const subset=tiles.filter(x=>broad(x.key,app)===g[0]);if(!subset.length)continue;arr.push({heading:(g[0]==='x'?'':g[0]+' · ')+g[1],items:subset});}return arr}
window.ARC_UI={groups,codes,map,broad,color,groupTiles,projectGroups,projectGroup};
const defaults={scale:1,lh:'1.7',face:'sans',density:'normal'};let prefs={...defaults};
try{const p=JSON.parse(localStorage.getItem('arc-reading-preferences')||'{}');if(p&&typeof p==='object'){prefs.scale=Math.max(.875,Math.min(2,Number(p.scale)||1));prefs.lh=['1.5','1.7','2'].includes(p.lh)?p.lh:'1.7';prefs.face=p.face==='serif'?'serif':'sans';prefs.density=['compact','normal','relaxed'].includes(p.density)?p.density:'normal'}}catch{}
const panels=[];
function apply(){const s=document.documentElement.style;s.setProperty('--arc-read',prefs.scale);s.setProperty('--arc-lh',prefs.lh);s.setProperty('--arc-face','var(--arc-'+prefs.face+')');s.setProperty('--arc-gap',({compact:'8px',normal:'16px',relaxed:'24px'})[prefs.density]);panels.forEach(f=>f());}
function save(){apply();try{localStorage.setItem('arc-reading-preferences',JSON.stringify(prefs))}catch{}}
apply();
function readings(en=false){const d=E('details',null,'arc-shared arc-read-panel');const t=(k,e)=>en?e:k;d.append(E('summary',t('읽기 설정','Reading settings')));const row=E('div',null,'arc-controls');const minus=E('button','A−'),plus=E('button','A+'),out=E('output');out.setAttribute('aria-live','polite');minus.type=plus.type='button';minus.setAttribute('aria-label',t('글자 작게','Smaller text'));plus.setAttribute('aria-label',t('글자 크게','Larger text'));minus.onclick=()=>{prefs.scale=Math.max(.875,+(prefs.scale-.125).toFixed(3));save()};plus.onclick=()=>{prefs.scale=Math.min(2,+(prefs.scale+.125).toFixed(3));save()};row.append(minus,out,plus);
const opts=(label,key,values)=>{const l=E('label',label),sel=E('select');for(const [v,k] of values){const o=E('option',k);o.value=v;sel.append(o)}sel.value=prefs[key];sel.onchange=()=>{prefs[key]=sel.value;save()};l.append(sel);row.append(l);return sel};
const lh=opts(t('행간','Spacing'),'lh',[['1.5',t('좁게','Compact')],['1.7',t('보통','Normal')],['2',t('넓게','Wide')]]),face=opts(t('서체','Typeface'),'face',[['sans',t('고딕','Sans')],['serif',t('명조','Serif')]]),density=opts(t('밀도','Density'),'density',[['compact',t('촘촘하게','Compact')],['normal',t('기본','Normal')],['relaxed',t('여유롭게','Spacious')]]);
const silver=E('button',t('큰 글씨 모드','Large text'));silver.type='button';silver.onclick=()=>{prefs.scale=1.5;prefs.lh='2';prefs.density='relaxed';save()};const reset=E('button',t('기본값','Reset'));reset.type='button';reset.onclick=()=>{prefs={...defaults};save()};row.append(silver,reset);d.append(row);
const update=()=>{out.textContent=Math.round(prefs.scale*100)+'%';minus.disabled=prefs.scale<=.875;plus.disabled=prefs.scale>=2;lh.value=prefs.lh;face.value=prefs.face;density.value=prefs.density};panels.push(update);update();return d;}
window.ARC_UI.readings=readings;
const svgNS='http://www.w3.org/2000/svg';
function scene(en){let lang=en;const t=(k,e)=>lang?e:k;const section=E('section',null,'arc-shared arc-experience arc-entry-addition');section.setAttribute('aria-label',t('다중 관측 체험','Multiple ways of seeing'));const title=E('h2',t('하나의 세계, 여러 가지 시선','One world, many ways of seeing'));section.append(title);const body=E('div',null,'arc-observation-body');const svg=document.createElementNS(svgNS,'svg');svg.setAttribute('viewBox','0 0 640 340');svg.setAttribute('role','img');svg.classList.add('arc-tree');body.append(svg);const side=E('div',null,'arc-observation-side'),controls=E('div',null,'arc-controls');controls.setAttribute('role','group');controls.setAttribute('aria-label',t('관측 모드','Observation modes'));const description=E('p');description.setAttribute('aria-live','polite');const note=E('small',t('개념 시각화 · 실제 열화상, 원소 측정 또는 3D 스캔이 아닙니다.','Concept illustration, not measured thermal, elemental or 3D scan data.'));const makeMods=()=>[['visible',t('일반','Visible'),t('눈으로 보는 나무의 형태와 색.','A tree as seen by the eye.')],['thermal',t('열','Thermal'),t('온도 차이를 가상 색상으로 표현하는 방식.','Illustrative false colours represent possible temperature differences.')],['mesh','3D',t('동일한 나무와 지형을 기하학적 구조로 표현.','The same tree and ground as a geometric structure.')],['elements',t('원소','Elements'),t('생물체와 흙을 이루는 원소의 개념적 표현.','Examples of elements present in living matter and soil.')]];let mods=makeMods();
let current='visible';const btns=[];for(const m of mods){const b=E('button',m[1]);b.type='button';b.onclick=()=>{current=m[0];draw()};controls.append(b);btns.push(b)}side.append(controls,description,note);body.append(side);section.append(body);
const crown=[[245,136,62],[317,92,79],[386,138,65],[280,176,68],[357,171,72]];
function draw(){let i=mods.findIndex(x=>x[0]===current);btns.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));description.textContent=mods[i][2];svg.setAttribute('aria-label',mods[i][1]+' · '+mods[i][2]);let thermal=current==='thermal',mesh=current==='mesh',elem=current==='elements';let sky=thermal?'#252849':mesh?'#193a4b':elem?'#eaf1f4':'#e7f3fb',hill=thermal?'#6451a4':mesh?'#244f63':'#b8dbb9',land=thermal?'#7453a9':mesh?'#1e4254':'#c8e2bd',trunk=thermal?'#ee8552':mesh?'#234a5d':'#a2815f';
let s='<rect width="640" height="340" fill="'+sky+'"/><path d="M0 210Q90 165 211 214T442 210T640 191V340H0Z" fill="'+hill+'"/><path d="M0 250Q130 221 295 249T640 237V340H0Z" fill="'+land+'"/><ellipse cx="320" cy="276" rx="109" ry="19" fill="'+(mesh?'#153646':thermal?'#4a4087':'#9fc696')+'" opacity=".5"/>';
if(mesh){for(let k=-7;k<=7;k++)s+='<path d="M'+(320+k*28)+' 201L'+(320+k*110)+' 340" stroke="#6bbecb" opacity=".47" fill="none"/>';for(let k=0;k<7;k++)s+='<path d="M0 '+(212+k*k*3.6)+'H640" stroke="#6bbecb" opacity=".47"/>'}
s+='<path d="M295 277L305 152L326 151L344 277Z" fill="'+trunk+'" stroke="'+(mesh?'#93d7d8':trunk)+'" stroke-width="2"/><path d="M314 220L267 172M322 214L374 164" stroke="'+(mesh?'#93d7d8':trunk)+'" stroke-width="8" stroke-linecap="round"/>';
crown.forEach((p,k)=>{const [x,y,r]=p;let fill=mesh?'#2e6071':thermal?['#d95779','#ffd06a','#ea8254','#c9508c','#ffb45f'][k]:elem?'#a2cbb0':['#79b88b','#8ac997','#64ac80','#70b780','#69af83'][k];s+='<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+fill+'" stroke="'+(mesh?'#92dce6':'none')+'" stroke-width="1.5"/>';if(mesh){s+='<ellipse cx="'+x+'" cy="'+y+'" rx="'+r*.44+'" ry="'+r+'" stroke="#92dce6" opacity=".85" fill="none"/><ellipse cx="'+x+'" cy="'+y+'" rx="'+r+'" ry="'+r*.38+'" stroke="#92dce6" opacity=".85" fill="none"/>'}});
if(elem){for(const [x,y,k] of [[252,123,'C'],[322,70,'O'],[390,139,'H'],[277,177,'N'],[351,190,'Mg'],[320,248,'C'],[140,299,'Si'],[490,299,'O']])s+='<circle cx="'+x+'" cy="'+y+'" r="17" fill="#fff" stroke="#587e6e"/><text x="'+x+'" y="'+(y+5)+'" text-anchor="middle" font-size="14" fill="#35574e" font-family="system-ui">'+k+'</text>'}
svg.innerHTML=s;}
section.arcSetLanguage=(isEn)=>{if(lang===isEn)return;lang=isEn;mods=makeMods();title.textContent=t('하나의 세계, 여러 가지 시선','One world, many ways of seeing');section.setAttribute('aria-label',t('다중 관측 체험','Multiple ways of seeing'));controls.setAttribute('aria-label',t('관측 모드','Observation modes'));note.textContent=t('개념 시각화 · 실제 열화상, 원소 측정 또는 3D 스캔이 아닙니다.','Concept illustration, not measured thermal, elemental or 3D scan data.');btns.forEach((b,j)=>b.textContent=mods[j][1]);draw()};draw();return section;}
function brief(en=false,base='./'){const t=(k,e)=>en?e:k;const sec=E('section',null,'arc-shared arc-brief');const dl=E('dl');for(const [k,v] of [[t('최근 개발 · 12.23','Latest development · Dec 23'),t('학문 누락 점검 / 관측 체험·타이포그래피','Academic coverage / observation & typography')],[t('주력 프로젝트','Core projects'),'COGNITO · SEEM · HANJA · ARC ATLAS VITAE · MATERIA'],[t('장기 확장 · 구상','Future formats · concepts'),t('앱 · 웹 · 소프트웨어 · 도서 · 교구 · 연구자료 · 교육 · 전시 · 디지털/오프라인 체험관','Apps · Web · Software · Books · Learning kits · Research · Education · Exhibitions · Experiences')]]){dl.append(E('dt',k),E('dd',v))}sec.append(dl);const a=link(t('국제 표준 · 개발 상태','Standards & development status'),base+'arc-guide.html?view=standards');a.className='arc-small';sec.append(a);return sec;}

/* Lightweight navigation for long pages. No new data collection or private records. */
const foundationLinks=[['건강','Health','health'],['식단·영양','Food & nutrition','nutrition'],['정신건강','Mental health','mental'],['사유하는 힘','Critical thinking','thinking'],['인간관계','Relationships','relationships'],['생활재정','Household finances','finance']];
function topNow(host){const sc=host===document.body?document.scrollingElement:host;try{sc.scrollTo({top:0,left:0,behavior:'instant'})}catch{sc.scrollTop=0;sc.scrollLeft=0}if(host===document.body)window.scrollTo(0,0)}
function quickNavigation(host,entryMode=false){
 if(!host||host.querySelector(':scope > .arc-quick-tools'))return;
 const lang=entryMode?host.dataset.entryLang:document.documentElement.lang, en=lang==='en';
 const T=(a,b)=>en?b:a,base=document.documentElement.dataset.labPage==='lab'?'../':'./',guide=base+'arc-guide.html';
 const shell=E('div',null,'arc-quick-tools '+(entryMode?'arc-quick-entry':'arc-quick-page')),panel=E('nav',null,'arc-side-panel'),bar=E('div',null,'arc-quick-bar');panel.id='arc-quick-menu';panel.setAttribute('aria-label',T('빠른 탐색','Quick navigation'));panel.append(E('h2',T('목차','Contents')));
 const section=(label,items)=>{const group=E('div',null,'arc-side-group');group.append(E('h3',label));for(const [name,href] of items){const a=link(name,href);group.append(a)}panel.append(group)};
 const home=entryMode?'#arc-observation':base+'index.html?labChoice=1';
 if(entryMode){section(T('지식과 체험','Knowledge & experience'),[[T('관측 체험','Observation'),home],[T('국제 분류','Classification'),guide+'?view=standards'],[T('삶의 기회','Local opportunities'),guide+'?view=life']]);section(T('전체 사이트 탐색','Site exploration'),[...document.querySelectorAll('.arc-entry-axis-heading')].map(h=>[en?h.dataset.langEn:h.dataset.langKo,'#'+h.id]));section(T('학문 도감','Academic atlases'),D.ford.filter(g=>document.getElementById('arc-field-'+g[0])).map(g=>[(g[0]==='x'?'':g[0]+' · ')+(en?g[2]:g[1]),'#arc-field-'+g[0]]));const first=D.projectGroups.find(g=>document.getElementById('arc-project-'+g[0]));if(first)section(T('프로젝트 · 자체 분류','Projects · local grouping'),[[T('개발 프로젝트','Development projects'),'#arc-project-'+first[0]]]);}
 else section(T('주요 탐색','Explore'),[[T('ARC 진입 화면','ARC home'),home],[T('국제 분류','Classification'),guide+'?view=standards'],[T('삶의 기회','Local opportunities'),guide+'?view=life'],[T('시각적 학습','Visual learning'),guide+'?view=grammar']]);
 section(T('개인','Personal'),[[T('개인 공간','Private room'),document.documentElement.dataset.labPage==='lab'?'#lab-private-entry':base+'lab/index.html?private=1']]);section(T('삶의 기본','Everyday essentials'),foundationLinks.map(([ko,eng,id])=>[T(ko,eng),(!entryMode&&location.pathname.endsWith('arc-guide.html')&&new URLSearchParams(location.search).get('view')==='life'?'':guide+'?view=life')+'#life-'+id]));
 const toggle=E('button',T('목차','Menu'),'arc-quick-toggle'),top=E('button',T('↑ 맨 위','↑ Top'),'arc-quick-top');toggle.type=top.type='button';toggle.setAttribute('aria-controls',panel.id);top.setAttribute('aria-label',T('맨 위로 이동','Go to top'));
 const wide=matchMedia('(min-width:1350px)');let open=false;
 function setOpen(v){open=v;panel.hidden=!v;toggle.setAttribute('aria-expanded',String(v));toggle.textContent=v?T('목차 닫기','Close menu'):T('목차','Menu')}
 setOpen(open);toggle.onclick=()=>setOpen(!open);top.onclick=()=>{topNow(host);if(!wide.matches)setOpen(false)};
 panel.addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();e.stopPropagation();setOpen(false);toggle.focus()}});
 panel.addEventListener('click',e=>{const a=e.target.closest('a');if(!a)return;const href=a.getAttribute('href');if(href?.startsWith('#')){const target=document.getElementById(href.slice(1));if(target){e.preventDefault();if(target.id==='lab-private-entry'){setOpen(false);target.click();return}target.scrollIntoView({block:'start',behavior:'instant'});setOpen(false)}}});
 const resize=()=>{if(!wide.matches)setOpen(false)};if(wide.addEventListener)wide.addEventListener('change',resize);else wide.addListener?.(resize);
 bar.append(toggle,top);shell.append(panel,bar);host.append(shell);
 // The original entry language control may switch labels without navigation.
 if(entryMode){const observer=new MutationObserver(()=>{const next=host.dataset.entryLang==='en';if(next!==en){observer.disconnect();if(wide.removeEventListener)wide.removeEventListener('change',resize);else wide.removeListener?.(resize);shell.remove();quickNavigation(host,true);}});observer.observe(host,{attributes:true,attributeFilter:['data-entry-lang']});}
}
function entry(){const d=$('#oopsChoice');const grid=$('.oops-choice-options',d||document);const st=$('.study-entry',grid||document);if(!document.documentElement.classList.contains('arc-choice-entry')||document.documentElement.matches('.arc-gallery-study,.arc-refined-study')||!grid||!st)return;const en=d.dataset.entryLang==='en';const formerPerspectives=grid.querySelector(':scope > .arc-two-learning-paths');formerPerspectives?.remove();const navs=[...st.querySelectorAll('a.study-field')];const dir=st.querySelector('.study-directory-link');if(!navs.length)return;const typed=navs.map(a=>{const u=new URL(a.href,location.href), app=u.searchParams.has('project');return {a,app,key:u.searchParams.get(app?'project':'field')}});
// Promote the existing learning project marks to the entrance, without duplicating them in the subject grid.
const promoted=['seem','cognito'].map(key=>typed.find(x=>!x.app&&x.key===key)).filter(Boolean);
const hanjaFeature=E('a',null,'study-field');hanjaFeature.href='./project-sketch.html?project=hanja';hanjaFeature.style.setProperty('--study-color','#946A14');hanjaFeature.innerHTML='<svg class="study-mark" viewBox="-2 -2 52 52" aria-hidden="true"><text x="24" y="34" font-size="30" font-family="serif" text-anchor="middle" fill="currentColor">漢</text></svg><span class="study-name">HANJA</span><span class="study-subtitle">한자 급수·어휘 학습</span>';
const ripple=E('a',null,'study-field');ripple.href='./project-sketch.html?project=ripple';ripple.style.setProperty('--study-color','#6c638e');ripple.innerHTML='<svg class="study-mark" viewBox="-2 -2 52 52" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="24" cy="24" r="4" fill="currentColor"/><circle cx="24" cy="24" r="10"/><circle cx="24" cy="24" r="17"/><circle cx="24" cy="24" r="23"/></g></svg><span class="study-name">RIPPLE</span><span class="study-subtitle">기록 양식 통합 연구</span>';
if(promoted.length){const primary=E('div',null,'arc-entry-primary-learning');for(const {a,key} of promoted){a.style.setProperty('--study-color',key==='cognito'?'#7050AE':'#468b86');a.href='./project-sketch.html?project='+key;primary.append(a)}primary.append(ripple,hanjaFeature);for(const {a,key} of promoted)a.dataset.entryOrder=key;ripple.dataset.entryOrder='ripple';hanjaFeature.dataset.entryOrder='hanja';hanjaFeature.style.setProperty('order','6','important');for(const [key,ko,eng] of [['projects','프로젝트','Projects'],['creative','창작과 기록','Creative work & records']]){const b=E('div',en?eng:ko,'arc-entry-section-label');b.dataset.entryBand=key;b.dataset.ko=ko;b.dataset.en=eng;grid.append(b)}const lab=grid.querySelector(':scope > .lab-here-link');if(lab)lab.after(primary);else grid.prepend(primary)}
// Keep the four active projects adjacent and put the editorial project after them.
const material=grid.querySelector(':scope > .material-live'),essays=grid.querySelector(':scope > .essays-live');
if(material&&essays)essays.before(material);
if(material){material.href='./materia/';material.removeAttribute('aria-disabled');material.removeAttribute('role');}
const arcCard=grid.querySelector(':scope > #oopsChoiceAbout');if(arcCard){arcCard.removeAttribute('aria-haspopup');arcCard.addEventListener('click',e=>{if(d.dataset.theme!=='white')return;e.preventDefault();e.stopImmediatePropagation();location.assign('./project-sketch.html?project=arc')},true)}
// Localized, visible development states, separate from the existing project descriptions.
const developmentStates=[];
function developmentState(card,ko,eng){if(!card)return;const state=E('span',en?eng:ko,'arc-entry-development-state');card.classList.add('arc-entry-active-project');card.append(state);developmentStates.push({state,ko,eng})}
for(const {a,key} of promoted){if(key==='cognito')developmentState(a,'플랫폼 개발 중','Platform in development');else if(key==='seem')developmentState(a,'앱 개발 중','App in development')}
developmentState(grid.querySelector(':scope > #oopsChoiceAbout'),'플랫폼 개발 중','Platform in development');
developmentState(material,'연구 및 개발 중','Research & development in progress');developmentState(ripple,'프로토타입 개발 중','Prototype in development');
developmentState(hanjaFeature,'앱 개발 구상','App development concept');
const preview=E('div',null,'arc-classification-preview');preview.id='arc-classification-preview';preview.hidden=true;preview.setAttribute('role','tooltip');d.append(preview);let activePreview=null,pinned=false;
function closePreview(){if(activePreview){activePreview.removeAttribute('aria-describedby');if(activePreview.hasAttribute('aria-expanded'))activePreview.setAttribute('aria-expanded','false')}activePreview=null;pinned=false;preview.hidden=true;preview.style.removeProperty('pointer-events')}
document.addEventListener('pointerdown',e=>{if(activePreview&&!activePreview.contains(e.target)&&!preview.contains(e.target))closePreview()},true);
document.addEventListener('scroll',e=>{if(!preview.contains(e.target))closePreview()},true);window.addEventListener('resize',closePreview);window.addEventListener('blur',closePreview);window.addEventListener('pagehide',closePreview);document.addEventListener('keydown',e=>{if(e.key==='Escape')closePreview()});
function previewFor(target,title,lines,previewOnly=false){if(!target||(typeof lines!=='function'&&!lines.length))return;
if(previewOnly){target.dataset.previewHref=target.getAttribute('href')||'';target.removeAttribute('href');target.style.cursor='pointer';target.setAttribute('role','button');target.tabIndex=0;target.setAttribute('aria-controls',preview.id);target.setAttribute('aria-expanded','false')}
const open=(pin=false)=>{closePreview();activePreview=target;pinned=pin;preview.replaceChildren(E('strong',typeof title==='function'?title():title));const list=E('ul');(typeof lines==='function'?lines():lines).forEach(l=>list.append(E('li',l)));preview.append(list);preview.hidden=false;target.setAttribute('aria-describedby',preview.id);if(previewOnly)target.setAttribute('aria-expanded','true');if(pin)preview.style.setProperty('pointer-events','auto','important');const r=target.getBoundingClientRect(),w=preview.offsetWidth,h=preview.offsetHeight;preview.style.left=Math.max(8,Math.min(innerWidth-w-8,r.left+(r.width-w)/2))+'px';preview.style.top=Math.max(8,Math.min(innerHeight-h-8,r.bottom+h+10<innerHeight?r.bottom+8:r.top-h-8))+'px'};
const close=()=>{if(activePreview===target&&!pinned)closePreview()};
const toggle=()=>{if(activePreview===target&&pinned)closePreview();else open(true)};
target.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'&&!pinned)open()});
target.addEventListener('pointerleave',close);
target.addEventListener('focus',()=>{if(target.matches(':focus-visible')&&!pinned)open()});
target.addEventListener('blur',close);
target.addEventListener('click',e=>{if(previewOnly){e.preventDefault();e.stopImmediatePropagation();toggle();return}if(target.matches('a[href]')){close();return}toggle()},previewOnly);
if(previewOnly)target.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();e.stopImmediatePropagation();if(!e.repeat)toggle()}});
} const mapEntry=E('a',en?'Full classification map':'전체 분류 지도','arc-entry-map-link');mapEntry.href='./classification-map.html';grid.append(mapEntry);const fieldsByKey=Object.fromEntries(D.fields.map(x=>[x.key,x]));const appsByKey=Object.fromEntries(D.apps.map(x=>[x.key,x]));previewFor(hanjaFeature,'HANJA',['한국어문회 급수별 배정한자','훈음·부수·획순','한자어 연결과 복습']);
const heads=[...st.querySelectorAll('.study-group-heading')];heads.forEach(h=>h.remove());const toolbar=E('nav',null,'arc-entry-links');toolbar.setAttribute('aria-label','관련 안내');for(const [ko,eng,href] of [['국제 표준 분류','International classification','./arc-guide.html?view=standards'],['삶의 기회 찾기','Life & local services','./arc-guide.html?view=life'],['인간과 세계에 관한 탐구','Inquiries into Human Life & the World','./inquiries.html']]){const a=link('',href);const label=E('span',ko,'arc-entry-link-label'),sub=E('span',eng,'arc-entry-link-sub');a.append(label,sub);toolbar.append(a)};
 // The six navigation lenses are editorial groupings for the entire site, not a new official standard.
 const axes=[["knowledge","학문과 지식","Knowledge","#5375BD","OECD FORD · UNESCO ISCED-F 2013",""],["life","생활과 인간 활동","Life & human activities","#5C987E","UN ICATUS 2016 · COICOP 2018","life food hobby sports household care family disability play puzzle collection dream digital work education religion beauty"],["culture","문화와 예술","Culture & arts","#9476B8","UNESCO FCS 2025","art culture photo design craft performing-arts film music literature ritual museum world-cultures myth horror symbol miniature"],["objects","사물과 서비스","Objects & services","#B88F56","UN CPC 3.0","object tools parts packaging home fashion jewelry mobility watercraft standards"],["industry","산업과 경제활동","Industry & economy","#6097A3","UN ISIC Rev. 5","industry manufacturing steel logistics trade energy construction infrastructure recycling repair business finance retail agriculture fisheries"],["world","세계와 여행","World & travel","#A87979","IRTS 2008 · UN M49","geography city travel souvenir outdoor map-island international hospitality"]];
 const interestData=[["RESTAURANTS","맛집과 미식","Dining culture","food",["지역별 음식과 맛집 탐색","음식점 유형과 메뉴","미식 문화와 식사 예절"],["Regional dining","Restaurant types & menus","Dining culture & etiquette"],null,"life"],["COOKING","요리와 레시피","Cooking & recipes","nutrition",["식재료 손질","조리법과 레시피","식품 보관"],["Ingredient preparation","Cooking techniques & recipes","Food storage"],null,"life"],["COFFEE & TEA","커피와 차","Coffee & tea","agriculture",["원두와 찻잎","추출과 우림","카페 문화"],["Beans & tea leaves","Brewing methods","Cafe culture"],null,"life"],["PERSONAL STYLE","패션과 스타일링","Fashion & styling","fashion",["의복 종류","코디와 색상 조합","상황별 스타일"],["Clothing types","Outfits & colours","Styling by occasion"],null,"life"],["BEAUTY ROUTINES","미용과 관리","Beauty & care","beauty",["스킨케어와 헤어","화장품 종류","화장과 관리 도구"],["Skincare & hair","Cosmetic types","Makeup & care tools"],"beauty","life"],["FRAGRANCE","향수와 향기","Perfume & fragrance","scent",["향료와 향의 계열","향수의 구성","향기의 문화"],["Fragrance families","Perfume composition","Fragrance culture"],null,"objects"],["FLOWERS","꽃과 꽃꽂이","Flowers & floral design","plants",["꽃의 종류와 계절","꽃다발과 꽃꽂이","꽃 관리"],["Flower types & seasons","Bouquets & arrangements","Flower care"],null,"life"],["GARDENING","식물 키우기","Gardening","forestry",["실내 식물","빛·물·흙","번식과 분갈이"],["Houseplants","Light, water & soil","Propagation & repotting"],null,"life"],["PETS","반려동물","Companion animals","animals",["고양이·개 등 반려동물","행동과 생활환경","책임 있는 돌봄"],["Cats, dogs & other pets","Behaviour & environment","Responsible care"],null,"life"],["TRIP PLANNING","여행과 여행 준비","Travel planning","travel",["국내·해외 여행지","교통과 숙박","일정과 준비물"],["Domestic & international destinations","Transport & accommodation","Itineraries & packing"],"travel","life"],["HIKING & CAMPING","등산과 캠핑","Hiking & camping","outdoor",["산책과 등산 코스","캠핑 장비","야외 안전"],["Walking & hiking routes","Camping equipment","Outdoor safety"],"outdoor","life"],["LOCAL EXPLORATION","동네와 공간 탐방","Local exploration","city",["공원과 산책로","지역 상권과 시장","건축물과 거리"],["Parks & walking routes","Local shops & markets","Buildings & streets"],"city","life"],["GUITAR","기타 치는 법","Learning guitar","music",["기타 구조와 조율","코드와 운지","스트로크와 연습 방법"],["Guitar anatomy & tuning","Chords & fingering","Strumming & practice"],null,"culture"],["FILM & SERIES","영화와 드라마","Films & series","film",["장르와 작품 탐색","영상 연출","감상과 기록"],["Genres & discovery","Screen direction","Viewing & notes"],"film","life"],["PHOTOGRAPHY","사진 찍기","Photography","photo",["구도와 빛","카메라 설정","사진 편집"],["Composition & light","Camera settings","Photo editing"],"photo","life"],["HANDMAKING","뜨개질과 손작업","Knitting & handmaking","craft",["뜨개질과 바느질","종이·목공·도예","재료와 도구"],["Knitting & sewing","Paper, wood & ceramics","Materials & tools"],"craft","life"],["READING","책과 독서","Books & reading","literature",["책의 장르","독서법과 기록","도서관과 서점"],["Book genres","Reading & note-taking","Libraries & bookshops"],null,"life"],["EXHIBITIONS","전시와 공연","Exhibitions & performances","performing-arts",["미술관과 전시","연극과 뮤지컬","공연 관람 문화"],["Museums & exhibitions","Theatre & musicals","Performance culture"],"performing-arts","life"],["INTERIOR","인테리어와 가구","Interiors & furniture","home",["공간 배치","가구와 조명","수납과 소재"],["Room layout","Furniture & lighting","Storage & materials"],"home","life"],["HOME CARE","살림과 정리","Housekeeping","household",["청소와 세탁","정리와 수납","생활용품 관리"],["Cleaning & laundry","Organising & storage","Household maintenance"],"household","life"],["FITNESS","운동과 체력","Fitness & movement","sports",["유산소와 근력 운동","스트레칭","운동 장비와 공간"],["Aerobic & strength exercise","Stretching","Equipment & spaces"],"sports","life"],["DRIVING","자동차와 운전","Cars & driving","mobility",["자동차의 종류","운전과 주차","차량 관리"],["Types of cars","Driving & parking","Vehicle maintenance"],null,"life"],["MONEY SKILLS","은행과 생활금융","Everyday money skills","finance",["통장과 이체","가계부와 예산","카드와 계약의 기초"],["Accounts & transfers","Household budgets","Cards & contract basics"],null,"life"],["DIGITAL LIFE","디지털 생활기술","Everyday digital skills","digital",["스마트폰과 컴퓨터","파일과 앱 관리","디지털 보안과 개인정보"],["Phones & computers","Files & apps","Digital security & privacy"],"digital","life"]];
 const isEnglish=()=>d.dataset.entryLang==='en';
 const interestLabels=[],axisLinks=[];
 const practicalRefs={"RESTAURANTS":[["COICOP 11.1 · 외식 서비스 지출","COICOP 11.1 · food and beverage serving expenditure"]],"COOKING":[["ICATUS 31 · 가정의 식사 준비와 관리","ICATUS 31 · household meal preparation & management"]],"COFFEE & TEA":[["COICOP 01.2 · 비알코올 음료 구매","COICOP 01.2 · non-alcoholic beverage purchases"],["ICATUS 922 · 식사 외 음료 섭취","ICATUS 922 · drinking outside meals"]],"PERSONAL STYLE":[["COICOP 03 · 의류·신발 구매","COICOP 03 · clothing and footwear purchases"]],"BEAUTY ROUTINES":[["ICATUS 93 · 개인 위생 및 관리","ICATUS 93 · personal hygiene & care"],["COICOP 13 · 개인관리 관련 소비","COICOP 13 · personal care expenditure"]],"FRAGRANCE":[["COICOP 13 · 개인관리 관련 소비","COICOP 13 · personal care expenditure"]],"FLOWERS":[["COICOP 09.3.1 · 꽃·식물·원예용품 구매","COICOP 09.3.1 · flowers, plants & garden product purchases"]],"GARDENING":[["ICATUS 324 · 실내외 식물과 정원 관리","ICATUS 324 · plant & garden upkeep"],["COICOP 09.3.1 · 원예용품 구매","COICOP 09.3.1 · garden product purchases"]],"PETS":[["ICATUS 36 · 반려동물 돌봄","ICATUS 36 · pet care"],["COICOP 09.3 · 반려동물 관련 물품 구매","COICOP 09.3 · pet-related purchases"]],"TRIP PLANNING":[["IRTS 1.1 · 휴가·여가·레크리에이션 여행 목적","IRTS 1.1 · holiday, leisure & recreation trip purpose"],["COICOP 09.8 · 패키지 여행 지출","COICOP 09.8 · package holiday expenditure"]],"HIKING & CAMPING":[["ICATUS 83 · 운동 참여 (등산 등)","ICATUS 83 · sport/exercise participation"],["COICOP 09.2 · 야외 레저용품 구매","COICOP 09.2 · outdoor recreation equipment purchases"]],"LOCAL EXPLORATION":[["ICATUS 812 · 공원·정원 방문에 해당하는 활동","ICATUS 812 · visits to parks and gardens"]],"GUITAR":[["ICATUS 821 · 취미로 하는 예술·음악","ICATUS 821 · arts and music as hobbies"],["COICOP 09.5 · 악기 구매","COICOP 09.5 · musical instrument purchases"]],"FILM & SERIES":[["ICATUS 842 · TV·영상 시청","ICATUS 842 · viewing television and video"],["COICOP 09.6 · 영화관 등 문화 서비스 지출","COICOP 09.6 · cultural service expenditure"]],"PHOTOGRAPHY":[["COICOP 09.1 · 사진 장비 구매","COICOP 09.1 · photographic equipment purchases"]],"HANDMAKING":[["ICATUS 82 · 취미 활동에 해당하는 손작업","ICATUS 82 · handcrafts as a leisure activity"]],"READING":[["ICATUS 841 · 여가 독서","ICATUS 841 · reading for leisure"]],"EXHIBITIONS":[["ICATUS 81 · 문화·오락 행사 방문","ICATUS 81 · visiting cultural or entertainment events"],["COICOP 09.6 · 문화 서비스 지출","COICOP 09.6 · cultural service expenditure"]],"INTERIOR":[["COICOP 05 · 가구·가정용품 구매","COICOP 05 · furnishings and household equipment"]],"HOME CARE":[["ICATUS 32 · 주거 청소와 관리","ICATUS 32 · dwelling cleaning & upkeep"],["ICATUS 34 · 직물·신발 관리","ICATUS 34 · textile & footwear care"]],"FITNESS":[["ICATUS 83 · 스포츠와 운동 참여","ICATUS 83 · sports and exercise participation"]],"DRIVING":[["COICOP 07.1 · 자동차 구매","COICOP 07.1 · vehicle purchases"],["COICOP 07.2 · 개인 교통수단 운영 지출","COICOP 07.2 · personal transport operating expenditure"]],"MONEY SKILLS":[["COICOP 12 · 보험·금융서비스 지출","COICOP 12 · insurance and financial service expenditure"]],"DIGITAL LIFE":[["COICOP 08 · 정보·통신 관련 소비","COICOP 08 · information and communication expenditure"]]};
 const practicalReference=name=>(practicalRefs[name]||[]).map(pair=>(isEnglish()?'Related official category: ':'관련 공식 분류: ')+pair[isEnglish()?1:0]);
 const axisByField=new Map(axes.flatMap(([key,,,,,members])=>members.split(' ').filter(Boolean).map(field=>[field,key])));
  const fieldAxis=key=>axisByField.get(key)||'knowledge';
 const merged=new Map(interestData.filter(x=>x[6]).map(x=>[x[6],x]));
 const localNotice=()=>isEnglish()?'Site navigation grouping; international standards are references, not a single official classification.':'전체 사이트의 자체 탐색 분류 · 국제 기준 참고 (공식 통합 분류 아님)';
 // Compact jump navigation makes the six lenses visible without changing the logo grid.
 const axisNav=E('nav',null,'arc-entry-axis-nav');
 axisNav.setAttribute('aria-label','전체 사이트 탐색 분류');
 Object.assign(axisNav.style,{gridColumn:'1 / -1',display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(136px,1fr))',gap:'8px',margin:'8px 0 16px'});
 const axisIntro=E('div',null,'arc-entry-axis-intro');
 Object.assign(axisIntro.style,{gridColumn:'1 / -1',fontSize:'13px',lineHeight:'1.6',color:'#626B73',marginBottom:'4px'});
 axisNav.append(axisIntro);
 for(const [key,ko,eng,tint,authority] of axes){
   const a=link('', '#arc-axis-'+key);
   Object.assign(a.style,{display:'flex',flexDirection:'column',alignItems:'flex-start',justifyContent:'center',gap:'4px',minHeight:'60px',padding:'10px 12px',border:'1px solid #e5e8eb',borderRadius:'8px',textDecoration:'none',color:'#46515c',fontSize:'13px',lineHeight:'1.4',boxSizing:'border-box'});
   const label=E('strong',ko);label.style.color=tint;const sub=E('small',eng);sub.style.color='#626B73';a.append(label,sub);
   a.addEventListener('click',e=>{e.preventDefault();document.getElementById('arc-axis-'+key)?.scrollIntoView({block:'start',behavior:'instant'})});
   axisLinks.push({label,sub,ko,eng,authority});axisNav.append(a);
 }
 st.append(axisNav);
 function axisHeading(axis){
  const [key,ko,eng,tint,authority]=axis;
  const h=E('h2',null,'study-group-heading arc-ford-heading arc-entry-axis-heading');h.id='arc-axis-'+key;
  h.dataset.langKo=ko+' · '+eng;h.dataset.langEn=eng;
  h.style.setProperty('--group-color',tint);h.style.setProperty('font-weight','700');
  h.append(E('span',h.dataset.langKo),E('small',authority,'arc-small'));h.tabIndex=0;
  previewFor(h,()=>isEnglish()?eng:ko,()=>[authority,localNotice()]);
  return h;
 }
 function addField(member,axis){
  const {a,key}=member;
  const [id,,,tint,authority]=axis;
  a.style.setProperty('--study-color',id==='knowledge'?color(key,false):tint);
  const labels=map(key,false).map(c=>c+' '+(codes[c]||'')).filter(t=>!t.endsWith(' '));
  const topic=D.fieldAliases?.[key],detail=merged.get(key);
  // Preserve the old mark and the original topic, adding existing practical detail instead of duplicating a tile.
  if(detail){
   const subtitle=a.querySelector('.study-subtitle');
   const koName=detail[1],enName=detail[2];
   if(subtitle)interestLabels.push({a,subtitle,koName,enName});
  }
  previewFor(a,()=>detail?(isEnglish()?detail[2]:detail[1]):(fieldsByKey[key]?.name||key),()=>[
   (isEnglish()?'Reference: ':'참고 기준: ')+authority,
   ...labels.map(l=>l.startsWith('x ')?(isEnglish()?'Existing editorial grouping: ':'기존 자체 분류: ')+l.slice(2):(isEnglish()?'Existing FORD mapping: ':'기존 FORD 매핑: ')+l),
   ...(topic?[String(topic)]:[]),
   ...(detail?[...practicalReference(detail[0]),...(isEnglish()?detail[5]:detail[4])]:[])
  ],true);
  st.append(a);
 }
 function addInterest(item,axis){
  const [name,koName,enName,sourceKey,koDetails,enDetails]=item;
  const source=typed.find(x=>!x.app&&x.key===sourceKey)?.a.querySelector('svg.study-mark');
  if(!source)return;
  const a=E('a',null,'study-field arc-interest-field');a.style.setProperty('--study-color',axis[3]);
  const mark=source.cloneNode(true);mark.setAttribute('aria-hidden','true');mark.removeAttribute('aria-label');
  const subtitle=E('span',koName,'study-subtitle');a.append(mark,E('span',name,'study-name'),subtitle);
  interestLabels.push({a,subtitle,koName,enName});
  previewFor(a,()=>isEnglish()?enName:koName,()=>[(isEnglish()?'Reference: ':'참고 기준: ')+axis[4],...practicalReference(name),...(isEnglish()?enDetails:koDetails)],true);
  st.append(a);
 }
 const fieldMembers=typed.filter(x=>!x.app&&!promoted.includes(x));
 const renderedFields=new Set();
 for(const axis of axes){
  const id=axis[0];st.append(axisHeading(axis));
  const members=fieldMembers.filter(x=>fieldAxis(x.key)===id);
  if(id==='knowledge'){
   // Keep all six FORD branches and their existing crosswalks beneath the knowledge lens.
   for(const g of D.ford){
    const subset=members.filter(x=>broad(x.key,false)===g[0]);if(!subset.length)continue;
    const h=heading(g[0],false);h.id='arc-field-'+g[0];h.style.setProperty('--group-color',g[3]);
    h.tabIndex=0;previewFor(h,g[1],g[4].map(c=>c[0]+' '+c[1]));st.append(h);
    for(const member of subset){addField(member,axis);renderedFields.add(member.key)}
   }
   for(const member of members.filter(x=>!renderedFields.has(x.key))){addField(member,axis);renderedFields.add(member.key)}
  }else{
   for(const member of members){addField(member,axis);renderedFields.add(member.key)}
  }
  for(const item of interestData.filter(x=>!x[6]&&x[7]===id))addInterest(item,axis);
 }
 // Project groupings are a separate archive, unchanged.
 for(const g of D.projectGroups){
  const members=typed.filter(x=>x.app&&broad(x.key,true)===g[0]);if(!members.length)continue;
  const h=heading(g[0],true);h.id='arc-project-'+g[0];h.style.setProperty('--group-color',g[3]);h.tabIndex=0;
  previewFor(h,g[1],g[4].map(k=>appsByKey[k]?.name||k));st.append(h);
  for(const {a,key} of members){
   const labels=map(key,true).map(c=>c+' '+(codes[c]||'')).filter(t=>!t.endsWith(' '));
   const topic=appsByKey[key]?.subtitle;previewFor(a,appsByKey[key]?.name||key,[...labels,...(topic?[String(topic)]:[])],true);st.append(a);
  }
 }
if(!hanjaFeature.isConnected)st.append(hanjaFeature);
const exhibit=scene(en);exhibit.id='arc-observation';exhibit.append(toolbar,readings(en));st.before(exhibit);quickNavigation(d,true);const langSync=()=>{const isEn=d.dataset.entryLang==='en';axisIntro.textContent=localNotice();axisNav.setAttribute('aria-label',isEn?'Explore the whole site':'전체 사이트 탐색 분류');for(const {label,sub,ko,eng,authority} of axisLinks){label.textContent=isEn?eng:ko;sub.textContent=isEn?authority:eng;}for(const {a,subtitle,koName,enName} of interestLabels){subtitle.textContent=isEn?enName:koName;a.setAttribute('aria-label',isEn?enName:koName)}mapEntry.textContent=isEn?'Full classification map':'전체 분류 지도';for(const {state,ko,eng} of developmentStates)state.textContent=isEn?eng:ko;for(const {a,key} of promoted){const subtitle=a.querySelector('.study-subtitle');if(subtitle)subtitle.textContent=key==='cognito'?(isEn?'Lifelong cognition & learning':'전 생애 인지·학습'):(isEn?'Visual perception & illusions':'시지각·착시 체험');a.href='./project-sketch.html?project='+key}ripple.querySelector('.study-subtitle').textContent=isEn?'Record systems research':'기록 양식 통합 연구';hanjaFeature.querySelector('.study-subtitle').textContent=isEn?'Hanja grades & vocabulary (KO)':'한자 급수·어휘 학습';grid.querySelectorAll('.arc-entry-section-label').forEach(el=>el.textContent=isEn?el.dataset.en:el.dataset.ko);grid.querySelectorAll('.arc-two-learning-paths [data-path-ko]').forEach(el=>el.textContent=isEn?el.dataset.pathEn:el.dataset.pathKo);exhibit.arcSetLanguage?.(isEn);toolbar.querySelectorAll('a').forEach(a=>{a.classList.toggle('arc-link-en',isEn);if(new URL(a.href).pathname.endsWith('/inquiries.html'))a.href='./inquiries.html?lang='+(isEn?'en':'ko')});st.querySelectorAll('.arc-ford-heading').forEach(h=>{const span=h.firstElementChild;span.textContent=isEn?h.dataset.langEn:h.dataset.langKo;const small=h.lastElementChild;small.hidden=isEn&&!h.classList.contains('arc-entry-axis-heading')});};langSync();new MutationObserver(langSync).observe(d,{attributes:true,attributeFilter:['data-entry-lang']});
}
function enhanceStudy(){if(!document.documentElement.matches('[data-lab-page=study]'))return;document.body.classList.add('arc-reading-surface');const head=$('main header');if(head)head.after(readings());const key=new URLSearchParams(location.search).get('field')||'science';const h=$('#heading');if(h){const p=E('div',null,'arc-shared arc-tags');for(const c of map(key,false))p.append(link((c==='x'?'ARC':('FORD '+c))+' · '+codes[c],'./arc-guide.html?view=standards#ford-'+c));h.before(p)}if(key==='cognito'||key==='symbol'){const a=link(key==='cognito'?'시각적 학습 · 시각 문법 열기':'시각 문법 살펴보기 · COGNITO','./arc-guide.html?view=grammar');a.className='project-link';$('#projectLinks')?.append(a)}if(key==='cognito'){const links=$('#projectLinks');const en=document.documentElement.lang==='en';for(const [label,url] of [[en?'Visual perception · 48-phenomenon guide':'시지각 · 48개 착시 도감','./seem-guide.html?lang='+(en?'en':'ko')+'#contents'],[en?'Vision science · perception experiments':'시각과학 · 지각 체험','./vision-science.html?lang='+(en?'en':'ko')]]){const target=link(label,url);target.className='project-link';links?.append(target)}}if(key==='food'){const links=$('#projectLinks');const target=link('Chef Nick (@chefnick) · 식재료와 조리 실험 콘텐츠 참고','https://www.youtube.com/@chefnick');target.className='project-link';target.target='_blank';target.rel='noopener noreferrer';links?.append(target)}if(['math','finance','economy','life'].includes(key)){const targets=key==='math'?[['원리부터 이해하는 수학','./learning-sketch.html?topic=math']]:key==='life'?[['LIFE ATLAS · 삶의 전체 지도','./life-map.html']]:[['경제·금융 기초 탐구','./learning-sketch.html?topic=finance'],['LIFE ATLAS · 경제와 자산','./life-map.html#money']];for(const [label,url] of targets){const a=link(label,url);a.className='project-link';$('#projectLinks')?.append(a)}}if(key==='life'||key==='medicine'){const a=link('검색 없이 발견하는 건강·지역·복지 정보','./arc-guide.html?view=life');a.className='project-link';$('#projectLinks')?.append(a)}if(key==='science'||key==='biology'){const a=link('생물과학 · FORD 1.6','./arc-guide.html?view=standards#ford-1.6');a.className='project-link';$('#projectLinks')?.append(a)}const nav=$('nav.study-nav');if(nav){const anchors=[...nav.querySelectorAll('a')].map(a=>({a,key:new URL(a.href).searchParams.get('field')}));nav.querySelectorAll('h3').forEach(h=>h.remove());for(const g of D.ford){const items=anchors.filter(x=>broad(x.key,false)===g[0]);if(!items.length)continue;const h=E('h3',(g[0]==='x'?'':g[0]+' · ')+g[1]);h.style.setProperty('--group-color',g[3]);nav.append(h);for(const {a,key} of items){a.style.setProperty('--field-color',color(key,false));nav.append(a)}}}}
function enhanceProjects(){if(!$('#projects')||!$('#subjects'))return;document.body.classList.add('arc-reading-surface');$('main header')?.after(readings());const selected=new URLSearchParams(location.search).get('project'),detail=$('#detail');if(selected&&detail){const tags=E('div',null,'arc-shared arc-tags');for(const c of map(selected,true))tags.append(link((c==='x'?'ARC':'FORD '+c)+' · '+codes[c],'./arc-guide.html?view=standards#ford-'+c));const h=$('h1',detail);h?.after(tags);const pg=projectGroups[projectGroup[selected]];if(pg)tags.prepend(E('span',pg[0]+' · '+pg[1]+' (ARC 자체 분류)','arc-small'));if(['memory','learning-support','thinking','dot'].includes(selected))tags.append(link('시각 문법 · 학습·기억 연결','./arc-guide.html?view=grammar'));if(selected==='connectome')tags.append(link('생물과학 · 생명체와 뇌','./arc-guide.html?view=standards#ford-1.6'),link('BIOLOGY · 생물학','./study.html?field=biology'));if(['life','every-life','accessibility','body'].includes(selected))tags.append(link('건강·지역·생활 정보','./arc-guide.html?view=life'));if(selected==='arc-research')tags.append(link('ARC의 연구 기능 · 독립 브랜드 아님','./index.html?intro=1'))}
}
function lab(){if(document.documentElement.dataset.labPage!=='lab')return;const mount=()=>{const main=$('main');if(!main||!main.children.length)return;if(!main.querySelector('.arc-lab-brief')){const target=$('#lab-philosophy',main)||main;const box=brief(document.documentElement.lang==='en','../');box.classList.add('arc-lab-brief');target.prepend(box)}const en=document.documentElement.lang==='en';for(const [id,ko,eng] of [['lab-business','조합지도: 각 조합은 탐색용 예시이며 독립 브랜드나 확정 사업이 아닙니다. 관련 학문과 기존 프로젝트에 연결합니다.','Combination map: examples are exploratory relationships, not separate brands or established businesses.'],['lab-business-atlas','사업 활동은 ISIC, 제품·서비스는 CPC를 참조합니다. 개별 아이디어의 공식 세부 코드 매핑은 검증 후 추가합니다.','Use ISIC for economic activities and CPC for products and services. Item-level mappings require verification.']]){const section=document.getElementById(id);if(section&&!section.querySelector('.arc-classification-note')){const note=E('p',en?eng:ko,'arc-small arc-classification-note');section.append(note)}}};mount();const main=$('main');if(main)new MutationObserver(mount).observe(main,{childList:true,subtree:true});}
function start(){entry();enhanceStudy();enhanceProjects();lab();if(document.documentElement.dataset.labPage==='study'||document.documentElement.dataset.labPage==='lab'||document.body.classList.contains('arc-guide-body')||($('#projects')&&$('#subjects')))quickNavigation(document.body,false);if(document.documentElement.dataset.labPage==='lab'&&new URLSearchParams(location.search).get('private')==='1'&&!document.body.classList.contains('symbol-only')){const b=document.getElementById('lab-private-entry');if(b)requestAnimationFrame(()=>b.click())}}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();
})();
/* ARC: an optional, compact doorway placed immediately after the existing introduction. */
(function(){
'use strict';
if(document.documentElement.dataset.labPage!=='arc')return;
const dialog=document.getElementById('projectIntro20261219');
if(!dialog)return;
let arrivalObserver=null;
const el=(tag,text,cls)=>{const node=document.createElement(tag);if(text!=null)node.textContent=text;if(cls)node.className=cls;return node};
function mount(){
  if(!dialog.open||dialog.dataset.project!=='arc'){arrivalObserver?.disconnect();arrivalObserver=null;return;}
  const existing=dialog.querySelector(':scope > .arc-knowledge-door');
  if(existing)return;
  const intro=dialog.querySelector(':scope > p:not(.project-distinction)');
  if(!intro)return;
  const en=dialog.querySelector('[data-lang=en]')?.getAttribute('aria-pressed')==='true';
  const a=el('a',null,'arc-knowledge-door');
  a.href=en?'./research.html?lang=en':'./research.html';
  a.setAttribute('aria-label',en?'Enter ARC research':'아크 리서치로 들어가기');
  const scene=el('span',null,'arc-door-scene');
  scene.setAttribute('aria-hidden','true');
  scene.innerHTML='<span class="arc-door-floor"></span><span class="arc-door-frame"><svg class="arc-door-network" viewBox="0 0 76 124" focusable="false" aria-hidden="true"><g fill="none" stroke="#a4b7e6" stroke-width="1"><path d="M18 21L51 35L30 61L57 83L25 105M18 21L30 61L25 105M51 35L57 83 M17 79L30 61L57 83"/></g><g fill="#496cc5"><circle cx="18" cy="21" r="2.6"/><circle cx="51" cy="35" r="3"/><circle cx="30" cy="61" r="3.1"/><circle cx="57" cy="83" r="2.5"/><circle cx="25" cy="105" r="2.6"/><circle cx="17" cy="79" r="2.3"/></g></svg><span class="arc-door-leaf"><span class="arc-door-knob"></span></span></span>';
  const copy=el('span',null,'arc-door-copy');
  copy.append(el('span',en?'There is still so much we do not know.':'세상에는 아직 모르는 것이 많습니다.','arc-door-line'),el('span',en?'Where shall we begin?':'어디부터 알아볼까요?','arc-door-question'),el('span',en?'Enter the atlas →':'들어가기 · Enter →','arc-door-enter'));
  a.append(scene,copy);intro.after(a);
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
    const reveal=()=>{a.classList.remove('arc-door-awaiting');a.classList.add('arc-door-arriving')};
    if(typeof IntersectionObserver==='function'){
      a.classList.add('arc-door-awaiting');arrivalObserver?.disconnect();
      arrivalObserver=new IntersectionObserver(items=>{if(items.some(item=>item.isIntersecting)){arrivalObserver?.disconnect();arrivalObserver=null;reveal()}},{root:dialog,threshold:.25});
      arrivalObserver.observe(scene);
    }else reveal();
  }
  a.addEventListener('click',event=>{
    if(event.defaultPrevented||event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
    event.preventDefault();if(a.classList.contains('is-entering'))return;a.classList.add('is-entering');setTimeout(()=>location.assign(a.href),220);
  });
}
new MutationObserver(mount).observe(dialog,{attributes:true,childList:true,subtree:true});mount();
})();
