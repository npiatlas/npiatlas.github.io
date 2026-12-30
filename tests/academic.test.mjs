import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const dir=new URL('../',import.meta.url),read=f=>fs.readFileSync(new URL(f,dir),'utf8');
const data=JSON.parse(read('academic-data.json')),tax=JSON.parse(read('taxonomy.json')),entries=JSON.parse(read('knowledge-entries.json')).entries;
const ids=new Set(data.courses.map(c=>c.id)),nodes=new Set();
function visit(n){nodes.add(n.id);(n.children||[]).forEach(visit)}
tax.roots.forEach(visit);assert.equal(nodes.size,1414);assert.equal(Object.keys(entries).length,10);assert.equal(ids.size,19);
for(const c of data.courses){
 assert(data.groups.includes(c.group));assert(data.levels.includes(c.level));assert(c.title&&c.en&&c.question&&c.practice&&c.criterion);
 assert.equal(c.topics.length,4);assert.equal(c.objectives.length,2);assert(c.prerequisites.length&&c.sources.length&&c.links.length);
 for(const s of c.sources){assert(s.title&&s.type);assert.equal(new URL(s.url).protocol,'https:')}
 for(const s of c.links){assert(s.label);assert(s.url.startsWith('./'));const u=new URL(s.url,'https://example.org/');const n=u.searchParams.get('node');if(n)assert(nodes.has(n),s.url)}
 for(const id of c.related)assert(ids.has(id)&&id!==c.id);
 assert(Array.isArray(c.recommendedBefore));
 for(const id of c.recommendedBefore)assert(ids.has(id)&&id!==c.id);
 assert.equal(new Set(c.recommendedBefore).size,c.recommendedBefore.length);
}
const byId=new Map(data.courses.map(c=>[c.id,c]));
function walk(id,visited=new Set()){assert(!visited.has(id),'Prerequisite cycle '+id);for(const prev of byId.get(id).recommendedBefore)walk(prev,new Set([...visited,id]))}
for(const id of ids)walk(id);
for(const [id,e] of Object.entries(entries)){assert(nodes.has(id));assert(ids.has(e.academic.course));assert(e.academic.concept&&e.academic.method&&e.academic.limitation)}
const markup=read('academic.html');
class Element {
 constructor(tag){this.tagName=tag.toUpperCase();this.children=[];this.events={};this.attrs={};this.dataset={};this.value='';this.textContent='';this.className='';this.checked=false;this.hidden=false;this.parentElement=null;}
 append(...nodes){for(const n of nodes){this.children.push(n);n.parentElement=this}}
 replaceChildren(...nodes){this.children=[];this.append(...nodes)}
 setAttribute(k,v){this.attrs[k]=v}
 addEventListener(k,f){(this.events[k]??=[]).push(f)}
 dispatch(k,e={}){for(const f of this.events[k]||[])f({preventDefault(){},button:0,...e})}
 focus(){}
 scrollIntoView(){}
 remove(){if(this.parentElement)this.parentElement.children=this.parentElement.children.filter(n=>n!==this)}
 click(){this.dispatch('click');if(this.download)downloaded=this.download}
}
const all=n=>[n,...n.children.flatMap(all)];
let downloaded='',stored={},payload='',url=new URL('https://example.org/academic.html'),errors=[],windowEvents={},historyEntries=[],historyIndex=-1,failWrite=false;
const document={
 els:new Map(),body:new Element('body'),createElement:tag=>new Element(tag),createTextNode:txt=>{const e=new Element('#text');e.textContent=txt;return e},
 getElementById(id){return this.els.get(id)||all(this.els.get('course')).find(x=>x.id===id)}
};
for(const m of markup.matchAll(/<([a-z]+)[^>]* id="([^"]+)"/g))document.els.set(m[2],new Element(m[1]));
const $=id=>document.getElementById(id),loc={get href(){return url.href},get search(){return url.search}};
const localStorage={getItem:k=>stored[k]??null,setItem:(k,v)=>{if(failWrite)throw Error('storage unavailable');stored[k]=v}};
class URLShim extends URL{static createObjectURL(blob){payload=blob.text;return 'blob:fake'}static revokeObjectURL(){}}
class BlobMock{constructor(parts){this.text=parts.join('')}}
function mount(){const context={document,localStorage,URL:URLShim,URLSearchParams,Blob:BlobMock,location:loc,history:{replaceState(_,__,u){url=new URL(u);if(historyIndex<0)historyIndex=0;historyEntries[historyIndex]=url.href},pushState(_,__,u){url=new URL(u);historyEntries.splice(++historyIndex);historyEntries.push(url.href)}},window:{addEventListener(k,f){windowEvents[k]=f}},console:{error:e=>errors.push(e)},fetch:async()=>({ok:true,json:async()=>data}),setTimeout,clearTimeout};vm.createContext(context);vm.runInContext(read('academic.js'),context)}
mount();await new Promise(r=>setTimeout(r,10));
assert.equal(errors.length,0);assert.equal($('courseCount').textContent,'19');assert.equal($('courseTitle').textContent,'학술적 질문과 논증');
assert.equal(all($('courseList')).filter(n=>n.dataset.course).length,19);
$('search').value='헌법';$('search').dispatch('input');assert.equal($('resultCount').textContent,'1개 경로');
all($('courseList')).find(n=>n.dataset.course==='institutions').click();assert.match($('courseTitle').textContent,/정치학/);assert.equal(url.searchParams.get('course'),'institutions');
$('question').value='조문과 제도 비교';$('question').dispatch('input');
$('citation').value='헌법 원문';$('citation').dispatch('input');
for(const step of ['reading','practice','review']){const c=all($('course')).find(n=>n.dataset.step===step);c.checked=true;c.dispatch('change')}
assert.equal($('progressCount').textContent,'1/19 완료');assert.equal(JSON.parse(stored['arc-academic-notes-v1']).institutions.question,'조문과 제도 비교');
$('download').click();assert.equal(downloaded,'ARC-institutions-research-note.json');assert.equal(JSON.parse(payload).note.citation,'헌법 원문');
$('clear').click();$('group').value='의학·건강';$('group').dispatch('change');$('level').value='연구';$('level').dispatch('change');assert.equal($('resultCount').textContent,'3개 경로');
$('search').value='존재하지않는검색어';$('search').dispatch('input');assert.equal($('resultCount').textContent,'0개 경로');
$('clear').click();assert.equal($('resultCount').textContent,'19개 경로');
all($('courseList')).find(n=>n.dataset.course==='biology').click();assert.equal($('question').value,'');all($('courseList')).find(n=>n.dataset.course==='institutions').click();assert.equal($('question').value,'조문과 제도 비교');
assert.equal(all($('course')).filter(n=>n.dataset.step&&n.checked).length,3);
assert.equal(errors.length,0);
// Actual recommended predecessor and successor navigation, browser Back/Forward, and direct URL restore.
const noteBefore=JSON.parse(stored['arc-academic-notes-v1']).institutions;
const academicLinks=()=>all($('course')).filter(n=>n.dataset.pathway);
assert(academicLinks().some(n=>n.dataset.pathway==='inquiry'));
academicLinks().find(n=>n.dataset.pathway==='inquiry').click();
assert.equal(url.searchParams.get('course'),'inquiry');
assert(academicLinks().some(n=>n.dataset.pathway==='institutions'));
url=new URL(historyEntries[--historyIndex]);windowEvents.popstate();
assert.equal(url.searchParams.get('course'),'institutions');assert.match($('courseTitle').textContent,/정치학/);
url=new URL(historyEntries[++historyIndex]);windowEvents.popstate();
assert.equal($('courseTitle').textContent,'학술적 질문과 논증');
// Multiple tabs: retain an unrelated course, and a different field of this course changed externally.
const previous=JSON.parse(stored['arc-academic-notes-v1']);
stored['arc-academic-notes-v1']=JSON.stringify({...previous,biology:{question:'다른 탭의 생명과학 기록'},inquiry:{citation:'다른 탭의 출처'}});
$('question').value='내 질문';$('question').dispatch('input');
windowEvents.pagehide();
const merged=JSON.parse(stored['arc-academic-notes-v1']);
assert.equal(merged.inquiry.question,'내 질문');assert.equal(merged.inquiry.citation,'다른 탭의 출처');assert.equal(merged.biology.question,'다른 탭의 생명과학 기록');assert.deepEqual(merged.institutions,noteBefore);
// Storage failure: current notes remain exportable and can retry; existing records retained.
failWrite=true;$('method').value='저장 실패에도 유지';$('method').dispatch('input');$('download').click();
assert.equal(JSON.parse(payload).note.method,'저장 실패에도 유지');
assert.equal(JSON.parse(stored['arc-academic-notes-v1']).inquiry.method,undefined);
failWrite=false;windowEvents.pagehide();
assert.equal(JSON.parse(stored['arc-academic-notes-v1']).inquiry.method,'저장 실패에도 유지');
mount();await new Promise(r=>setTimeout(r,10));
assert.equal($('question').value,'내 질문');assert.equal($('citation').value,'다른 탭의 출처');assert.equal($('method').value,'저장 실패에도 유지');
assert.equal(errors.length,0);
console.log('PASS: 19 pathways, 1414 original nodes, 10 extended notes, valid course/atlas references, search/filter, prerequisite DAG, Back/Forward, deep links, per-field merge, storage failure recovery, self-check, JSON export (simulated DOM).');
