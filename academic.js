(() => {
'use strict';
const $=id=>document.getElementById(id);
const el=(tag,text,cls)=>{const n=document.createElement(tag);if(text!=null)n.textContent=text;if(cls)n.className=cls;return n};
const norm=s=>String(s||'').normalize('NFKC').toLowerCase().trim().replace(/\s+/g,' ');
const key='arc-academic-notes-v1',fields=['question','method','citation','claim','limitation'],steps=['reading','practice','review'];
const stepLabels={reading:'참고 자료를 읽고 핵심 개념을 정리했다.',practice:'탐구 과제를 수행했다.',review:'근거와 해석의 한계를 검토했다.'};
let data,active,records={},saveTimer;
const dirty=new Map();
let storageOK=true;
const isObject=v=>v&&typeof v==='object'&&!Array.isArray(v);
function readStored(){const raw=localStorage.getItem(key);if(raw===null)return {};const stored=JSON.parse(raw);if(!isObject(stored))throw Error('invalid stored record');return stored}
try{records=readStored()}catch{storageOK=false}
function record(id){const r=records[id];return isObject(r)?r:{}}
function status(message){$('saveStatus').textContent=message}
function changes(id){if(!dirty.has(id))dirty.set(id,{});return dirty.get(id)}
function save(){
 if(!dirty.size)return storageOK;
 try{
  const latest=readStored();
  for(const [id,patch] of dirty){
   const prev=isObject(latest[id])?latest[id]:{};
   latest[id]={...prev,...patch,marks:{...(isObject(prev.marks)?prev.marks:{}),...(patch.marks||{})}};
  }
  localStorage.setItem(key,JSON.stringify(latest));records=latest;dirty.clear();storageOK=true;return true;
 }catch{storageOK=false;return false}
}
function captureField(f){if(!active)return;const id=active.id,p=changes(id),now=new Date().toISOString();p[f]=$(f).value;p.updated=now;records[id]={...record(id),[f]:p[f],updated:now}}
function captureMark(id,step,checked){const p=changes(id),now=new Date().toISOString();p.marks={...(p.marks||{}),[step]:checked};p.updated=now;records[id]={...record(id),marks:{...(record(id).marks||{}),[step]:checked},updated:now}}
function flush(){if(saveTimer){clearTimeout(saveTimer);saveTimer=null}return save()}
function refreshStored(){if(dirty.size)return;try{records=readStored();storageOK=true}catch{storageOK=false}}
function completed(c){const marks=record(c.id).marks||{};return steps.every(s=>marks[s]===true)}
function updateProgress(){$('progressCount').textContent=data.courses.filter(completed).length+'/'+data.courses.length+' 완료';}
function button(txt,fn,cls){const b=el('button',txt,cls);b.type='button';b.addEventListener('click',fn);return b}
function link(title,url,cls,external=false){const a=el('a',title,cls);a.href=url;if(external){a.target='_blank';a.rel='noopener noreferrer'}return a}
function list(items,cls='plain-list',ordered=false){const ul=el(ordered?'ol':'ul',null,cls);items.forEach(x=>ul.append(el('li',x)));return ul}
function renderDirectory(){
 const q=norm($('search').value),g=$('group').value,l=$('level').value;
 const fits=c=>(!g||c.group===g)&&(!l||c.level===l)&&(!q||q.split(' ').every(term=>norm([c.title,c.en,c.group,c.level,c.question,c.topics.join(' '),c.prerequisites.join(' '),c.objectives.join(' ')].join(' ')).includes(term)));
 const hits=data.courses.filter(fits),panel=$('courseList');panel.replaceChildren();$('resultCount').textContent=hits.length+'개 경로';
 for(const group of data.groups){const items=hits.filter(c=>c.group===group);if(!items.length)continue;panel.append(el('h3',group));for(const c of items){const b=button(null,()=>select(c.id,true),'course-item');b.dataset.course=c.id;b.setAttribute('aria-current',String(active?.id===c.id));b.append(el('span',c.title),el('small',completed(c)?'완료':c.level));panel.append(b)}}
 if(!hits.length)panel.append(el('p','일치하는 경로가 없습니다. 검색어와 필터를 바꿔 보세요.','muted'));
 updateProgress();
}
function clearFilters(){$('search').value='';$('group').value='';$('level').value=''}
function jump(id,focusId=id){const n=$(id);if(!n)return;n.scrollIntoView({block:'start',behavior:'auto'});$(focusId)?.focus({preventScroll:true})}
function pathwayLink(id){const r=data.courses.find(x=>x.id===id);if(!r)return null;const u=new URL(location.href);u.searchParams.set('course',id);u.hash='';const a=link(r.title,u.search);a.dataset.pathway=id;a.addEventListener('click',e=>{if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||e.button!==0)return;e.preventDefault();clearFilters();select(id,true)});return a}
function pathwayLinks(ids){const rel=el('div',null,'arc-links');ids.forEach(id=>{const a=pathwayLink(id);if(a)rel.append(a)});return rel}
function renderCourse(){
 const c=active,d=$('course');d.replaceChildren();
 const meta=el('div',null,'course-meta');meta.append(el('span',c.group),el('span',c.level,'course-tag'),el('span','학술 검토 전 초안','course-review'));const title=el('h2',c.title,'course-title');title.id='courseTitle';title.tabIndex=-1;
 d.append(meta,title,el('p',c.en,'english'),el('p',c.question,'big-question'),el('h3','선수 학습'));
 const pre=el('div',null,'prereq');c.prerequisites.forEach(p=>pre.append(el('span',p)));d.append(pre);
 if(c.recommendedBefore?.length){d.append(el('p','관련 선행 경로 (필수 이수 조건이 아닌 ARC의 학습 추천)','path-note'),pathwayLinks(c.recommendedBefore))}
 const grid=el('div',null,'study-grid'),topics=el('section'),aims=el('section');
 topics.append(el('h3','핵심 주제'),list(c.topics,'topic-list',true));aims.append(el('h3','학습 목표'),list(c.objectives));grid.append(topics,aims);d.append(grid);
 const work=el('section',null,'assignment');work.append(el('h3','탐구 과제'),el('p',c.practice));const crit=el('p',null,'criterion');crit.append(el('strong','검토 기준: '),document.createTextNode(c.criterion));work.append(crit);d.append(work);
 d.append(el('h3','공개 학술 자료'));const links=el('div',null,'link-list');
 c.sources.forEach(s=>{const a=link(null,s.url,'source',true);a.append(el('strong',s.title),el('span',s.type+' · 원본 연결'));links.append(a)});d.append(links,el('p','외부 원본을 연결한 학습 자료입니다. 개별 연구의 근거나 재사용 허락을 보증하지 않습니다.','muted'));
 d.append(el('h3','아크에서 함께 탐색'));const cross=el('div',null,'arc-links');c.links.forEach(s=>cross.append(link(s.label,s.url)));d.append(cross);
 const next=data.courses.filter(x=>x.recommendedBefore?.includes(c.id)).map(x=>x.id);
 if(next.length)d.append(el('h3','이어서 탐구할 경로'),pathwayLinks(next));
 const other=c.related.filter(id=>!c.recommendedBefore?.includes(id)&&!next.includes(id));if(other.length)d.append(el('h3','연결 학습 경로'),pathwayLinks(other));
 const checks=el('section',null,'checks'),checklist=el('div',null,'checkboxes');checks.append(el('h3','스스로 점검'));
 for(const s of steps){const label=el('label'),box=el('input');box.type='checkbox';box.checked=record(c.id).marks?.[s]===true;box.dataset.step=s;box.addEventListener('change',()=>{captureMark(c.id,s,box.checked);const ok=flush();status(ok?'이 브라우저에 기록 저장됨':'저장할 수 없는 환경입니다. 기록 내보내기를 사용하세요.');renderDirectory()});label.append(box,document.createTextNode(stepLabels[s]));checklist.append(label)}checks.append(checklist,el('p','체크는 자기 점검이며 학점·자격·전문가 평가가 아닙니다.','muted'));d.append(checks);
 const nav=el('div',null,'course-jumps');nav.append(button('학습 경로 목록으로',()=>jump('directory-title','search'),'course-jump'),button('나의 탐구 기록으로',()=>jump('notebook','notebookTitle'),'course-jump'));d.append(nav);
 $('jumpCourse').disabled=false;$('jumpNote').disabled=false;
 const r=record(c.id);for(const f of fields)$(f).value=typeof r[f]==='string'?r[f]:'';
 $('notebook').hidden=false;status(storageOK?(r.updated?'이 브라우저에 저장된 기록을 불러왔습니다.':'작성하면 이 브라우저에 자동 저장됩니다.'):'브라우저 저장을 사용할 수 없습니다. 기록을 내보내세요.');
}
function select(id,focus=false,urlMode='push'){
 const next=data.courses.find(c=>c.id===id);if(!next)return;
 flush();refreshStored();
 const changed=active?.id!==id;active=next;
 if(urlMode){const u=new URL(location.href);u.searchParams.set('course',id);u.hash='';if(urlMode==='replace')history.replaceState(null,'',u);else if(changed)history.pushState(null,'',u)}
 renderDirectory();renderCourse();if(focus)jump('course','courseTitle');
}
function fromUrl(){const id=new URLSearchParams(location.search).get('course');return data.courses.find(c=>c.id===id)?.id||data.courses[0].id}
function noteChanged(f){
 captureField(f);if(saveTimer)clearTimeout(saveTimer);
 status('저장 중…');saveTimer=setTimeout(()=>{saveTimer=null;status(save()?'이 브라우저에 기록 저장됨':'저장할 수 없는 환경입니다. 기록 내보내기를 사용하세요.')},200)
}
$('noteForm').addEventListener('submit',e=>e.preventDefault());
fields.forEach(f=>$(f).addEventListener('input',()=>noteChanged(f)));
$('jumpDirectory').addEventListener('click',()=>jump('directory-title','search'));
$('jumpCourse').addEventListener('click',()=>jump('course','courseTitle'));
$('jumpNote').addEventListener('click',()=>jump('notebook','notebookTitle'));
window.addEventListener('pagehide',flush);
window.addEventListener('popstate',()=>{if(!data)return;clearFilters();select(fromUrl(),true,false)});
$('download').addEventListener('click',()=>{
 if(!active)return;flush();
 const r=record(active.id),payload={format:'ARC 탐구 기록 v1',exportedAt:new Date().toISOString(),course:{id:active.id,title:active.title,question:active.question,edition:data.version},note:Object.fromEntries(fields.map(f=>[f,r[f]||''])),selfCheck:r.marks||{},sourceLinks:active.sources,disclaimer:'개인 학습 기록이며 전문가 검토나 진단·치료 지침이 아님'};
 const url=URL.createObjectURL(new Blob([JSON.stringify(payload,null,2)],{type:'application/json;charset=utf-8'})),a=el('a');a.href=url;a.download='ARC-'+active.id+'-research-note.json';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);status('기록 내보내기를 요청했습니다.');
});
async function init(){
 try{
  const result=await fetch('./academic-data.json?v=20261230-pathways1');if(!result.ok)throw Error('data unavailable');
  data=await result.json();if(!Array.isArray(data.courses)||!data.courses.length)throw Error('invalid data');
  $('courseCount').textContent=String(data.courses.length);
  data.groups.forEach(g=>{const o=el('option',g);o.value=g;$('group').append(o)});
  data.levels.forEach(l=>{const o=el('option',l);o.value=l;$('level').append(o)});
  $('search').addEventListener('input',renderDirectory);$('group').addEventListener('change',renderDirectory);$('level').addEventListener('change',renderDirectory);
  $('clear').addEventListener('click',()=>{clearFilters();renderDirectory();$('search').focus()});
  select(fromUrl(),false,'replace');
 }catch(e){$('resultCount').textContent='학습 경로를 불러오지 못했습니다.';$('course').replaceChildren(el('p','페이지를 새로고침하여 다시 시도해 주세요.'));console.error(e)}
}
init();
})();
