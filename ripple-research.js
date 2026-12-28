'use strict';
(()=>{
const $=id=>document.getElementById(id), key='ripple-source-registry-v1';
const domains=['의료·보건','교육·보육','상담·심리','사회복지·돌봄','연구·학술','공공행정','법률·사법','기업·인사','산업·안전','문화·예술','비영리·지역사회','기타'];
const concepts=[['날짜','기록 작성·실시일, 기간'],['주체','기관, 담당 역할, 기록 대상 유형'],['목적','의뢰·활동 목적, 목표'],['활동','실시한 내용, 과정, 조치'],['관찰','상태, 관찰 내용, 특이사항'],['평가','결과, 평가, 변화'],['후속 계획','다음 단계, 후속 조치'],['동의·권한','동의·열람·권한 관련 항목'],['출처·이력','원문·버전·작성 근거']];
const make=(t,c,s)=>{const a=document.createElement(t);if(c)a.className=c;if(s!==undefined)a.textContent=s;return a};
const fields=a=>a.map(([label,concept])=>({label,concept}));
const examples=[
{id:'sample-education',kind:'example',domain:'교육·보육',title:'교육 활동 기록',institution:'가상 예시 · 교육기관',fields:fields([['수업일','날짜'],['학습 목표','목적'],['수업 내용','활동'],['참여 관찰','관찰'],['학습 결과','평가'],['다음 수업 계획','후속 계획'],['교과 연계 단원','교과 단원']])},
{id:'sample-welfare',kind:'example',domain:'사회복지·돌봄',title:'복지 서비스 활동 기록',institution:'가상 예시 · 복지기관',fields:fields([['활동일','날짜'],['지원 목표','목적'],['서비스 제공 내용','활동'],['참여 관찰','관찰'],['평가 내용','평가'],['후속 지원 계획','후속 계획'],['연계 자원 유형','연계 자원']])},
{id:'sample-research',kind:'example',domain:'연구·학술',title:'연구 활동 일지',institution:'가상 예시 · 연구기관',fields:fields([['실시일','날짜'],['연구 목적','목적'],['연구 절차','활동'],['관찰 사항','관찰'],['분석 결과','평가'],['추가 연구 계획','후속 계획'],['실험 조건','실험 조건']])}];
let sources=[];
function safeURL(s){try{const u=new URL(s);return /^https?:$/.test(u.protocol)?u.href:''}catch{return ''}}
try{const v=JSON.parse(localStorage.getItem(key)||'[]');if(Array.isArray(v))sources=v.filter(x=>x&&typeof x.id==='string'&&typeof x.title==='string'&&typeof x.institution==='string'&&domains.includes(x.domain)&&safeURL(x.url)&&Array.isArray(x.fields)&&x.fields.every(f=>f&&typeof f.label==='string'&&typeof f.concept==='string')).map(x=>({...x,kind:'source'}))}catch{}
const all=()=>[...sources,...examples];
function persist(next){try{localStorage.setItem(key,JSON.stringify(next));sources=next;return true}catch{return false}}
function option(s,value,label){const o=make('option','',label);o.value=value;s.append(o)}
for(const d of domains){option($('domainFilter'),d,d);option($('formDomain'),d,d)}
function filtered(){const q=$('search').value.trim().toLowerCase(),d=$('domainFilter').value,k=$('kindFilter').value;return all().filter(x=>(!d||x.domain===d)&&(!k||x.kind===k)&&(!q||[x.title,x.institution,x.country,x.version,...x.fields.flatMap(f=>[f.label,f.concept])].filter(Boolean).join(' ').toLowerCase().includes(q)))}
function drawRegistry(){
$('sourceCount').textContent=sources.length;$('exampleCount').textContent=examples.length;$('domainCount').textContent=domains.length;
const tax=$('taxonomy');tax.replaceChildren();for(const d of ['',...domains]){const b=make('button');b.type='button';b.setAttribute('aria-pressed',String($('domainFilter').value===d));b.append(make('span','',d||'전체 분야'),make('span','',String(all().filter(x=>!d||x.domain===d).length)));b.onclick=()=>{$('domainFilter').value=d;drawRegistry()};tax.append(b)}
const list=filtered(),out=$('cards');$('results').textContent=list.length+'개 양식';out.replaceChildren();
if(!list.length){out.append(make('p','empty','해당 조건의 양식이 없습니다. 검색 조건을 바꾸거나 공개 원문 후보를 등록하세요.'));return}
for(const x of list){const card=make('article','card'),meta=make('div','meta');meta.append(make('span','tag',x.domain),make('span','tag',x.kind==='example'?'가상 예시':'미검증 원문 후보'));card.append(meta,make('h3','',x.title),make('p','',[x.institution,x.country,x.version].filter(Boolean).join(' · ')),make('p','','기록 항목 '+x.fields.length+'개'));if(x.note)card.append(make('p','',x.note));
const detail=make('details'),sum=make('summary','','항목 목록'),ul=make('ul');for(const f of x.fields)ul.append(make('li','',f.label+(f.concept?' → '+f.concept:'')));if(!x.fields.length)ul.append(make('li','','아직 등록한 항목이 없습니다.'));detail.append(sum,ul);card.append(detail);
const actions=make('div','actions');for(const [id,label] of [['left','비교 A로 선택'],['right','비교 B로 선택']]){const b=make('button','',label);b.type='button';b.onclick=()=>{$(id).value=x.id;drawComparison();$('comparison').scrollIntoView({behavior:'smooth'})};actions.append(b)}if(x.kind==='source'){const a=make('a','','원문 열기 ↗');a.href=safeURL(x.url);a.target='_blank';a.rel='noopener noreferrer';actions.append(a);const del=make('button','','등록 삭제');del.type='button';del.onclick=()=>{if(confirm('이 브라우저에 저장된 원문 후보를 삭제할까요?')){if(persist(sources.filter(y=>y.id!==x.id)))render();else alert('저장 내용을 변경하지 못했습니다.')}};actions.append(del)}card.append(actions);out.append(card)}
}
function fillChoices(){for(const [id,def] of [['left',examples[0].id],['right',examples[1].id]]){const el=$(id),old=el.value;el.replaceChildren();for(const x of all())option(el,x.id,x.title+(x.kind==='example'?' (가상 예시)':' (미검증)'));el.value=all().some(x=>x.id===old)?old:def}}
function groups(x){const m=new Map();for(const f of x.fields){const k=f.concept.trim();const normalized=k||'미분류: '+f.label;const v=m.get(normalized)||[];v.push(f.label);m.set(normalized,v)}return m}
function drawComparison(){const a=all().find(x=>x.id===$('left').value),b=all().find(x=>x.id===$('right').value);if(!a||!b)return;$('headA').textContent=a.title;$('headB').textContent=b.title;const A=groups(a),B=groups(b),keys=[...new Set([...A.keys(),...B.keys()])],body=$('compareBody');body.replaceChildren();let shared=0,unmapped=0;for(const k of keys){const av=A.get(k),bv=B.get(k),mapped=!k.startsWith('미분류: ');const both=!!av&&!!bv&&mapped;if(both)shared++;if(!mapped)unmapped++;const row=make('tr');for(const value of [k,av?av.join(' / '):'—',bv?bv.join(' / '):'—',both?'공통 후보':!mapped?'검토 필요':'한쪽에만 있음'])row.append(make('td','',value));body.append(row)}$('compareSummary').textContent='공통 개념 후보 '+shared+'개 · 개별 개념 '+(keys.length-shared-unmapped)+'개 · 미분류 '+unmapped+'개'+(a.id===b.id?' · 동일 양식 비교 중':'');}
function render(){drawRegistry();fillChoices();drawComparison()}
for(const [name,desc] of concepts){const a=make('article');a.append(make('h3','',name),make('p','',desc));$('concepts').append(a)}
$('search').oninput=drawRegistry;$('domainFilter').onchange=drawRegistry;$('kindFilter').onchange=drawRegistry;$('left').onchange=drawComparison;$('right').onchange=drawComparison;
$('openAdd').onclick=()=>$('register').showModal();$('closeAdd').onclick=()=>$('register').close();
$('sourceForm').onsubmit=e=>{e.preventDefault();const fd=new FormData(e.currentTarget),get=k=>String(fd.get(k)||'').trim(),url=safeURL(get('url'));if(!url){$('formStatus').textContent='http 또는 https 원문 링크를 입력하세요.';return}
const x={id:'source-'+(crypto.randomUUID?crypto.randomUUID():Date.now()+'-'+Math.random()),kind:'source',title:get('title'),institution:get('institution'),domain:get('domain'),country:get('country'),version:get('version'),url,note:get('note'),fields:get('fields').split(/\r?\n/).map(l=>{const [label,...rest]=l.split('|');return {label:label.trim(),concept:rest.join('|').trim()}}).filter(f=>f.label)};
if(!x.title||!x.institution||!domains.includes(x.domain)){$('formStatus').textContent='양식명, 발행 기관, 분야를 입력하세요.';return}
if(!persist([x,...sources])){$('formStatus').textContent='브라우저에 저장하지 못했습니다. 저장 권한을 확인하세요.';return}e.currentTarget.reset();$('formStatus').textContent='';$('register').close();$('search').value='';$('domainFilter').value='';$('kindFilter').value='source';render()};
render();
})();
