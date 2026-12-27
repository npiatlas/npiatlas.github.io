import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const dir=new URL('../',import.meta.url), read=f=>fs.readFileSync(new URL(f,dir),'utf8'), tax=JSON.parse(read('taxonomy.json')), entries=JSON.parse(read('knowledge-entries.json')).entries;
const ids=new Set();
function visit(n){assert(!ids.has(n.id));ids.add(n.id);(n.children||[]).forEach(visit)}
tax.roots.forEach(visit);assert.equal(ids.size,1414);assert.equal(Object.keys(entries).length,10);
for(const [id,e] of Object.entries(entries)){assert(ids.has(id));for(const r of e.related)assert(ids.has(r.id))}
class Element{
constructor(tag){this.tagName=tag.toUpperCase();this.children=[];this.events={};this.attrs={};this.dataset={};this.style={};this.textContent='';this.value='';this.checked=false;this.hidden=false;this.className='';this.clientWidth=700;this.clientHeight=320;this.parentElement=null}
append(...nodes){for(const n of nodes){this.children.push(n);n.parentElement=this}}
replaceChildren(...nodes){this.children=[];this.append(...nodes)}
setAttribute(k,v){this.attrs[k]=v}
addEventListener(k,f){(this.events[k]??=[]).push(f)}
dispatch(k){for(const f of this.events[k]||[])f({})}
contains(n){return n===this||this.children.some(c=>c.contains(n))}
querySelector(q){let [_,k,v]=q.match(/\[data-(\w+)="([^"]+)"\]/)||[];return all(this).find(c=>c.dataset[k]===v)}
focus(){document.activeElement=this}
scrollIntoView(){}
getContext(){return Object.fromEntries(['setTransform','clearRect','beginPath','setLineDash','moveTo','lineTo','stroke'].map(k=>[k,()=>{}]))}
}
const all=n=>[n,...n.children.flatMap(all)];
const document={els:new Map(),createElement:tag=>new Element(tag),getElementById(id){return this.els.get(id)},activeElement:null};
for(const m of read('knowledge.html').matchAll(/<([a-z]+)[^>]* id="([^"]+)"/g)){document.els.set(m[2],new Element(m[1]))}
const $=id=>document.els.get(id);
$('graph').parentElement=new Element('div');
const loc={href:'https://example.org/knowledge.html',search:''};const errorLog=[];
const context={document,devicePixelRatio:1,ResizeObserver:class{observe(){}},matchMedia:()=>({matches:false}),URL,URLSearchParams,location:loc,history:{replaceState(_,__,u){loc.href=u.href;loc.search=u.search}},console:{warn:x=>errorLog.push(x),error:x=>errorLog.push(x)},fetch:async path=>({ok:true,json:async()=>JSON.parse(read(path.replace('./','')))}),setTimeout};
vm.createContext(context);vm.runInContext(read('knowledge.js'),context);
await new Promise(r=>setTimeout(r,15));
assert.equal(errorLog.length,0, String(errorLog[0]));
assert.equal($('nodeCount').textContent,'1,414');assert.equal($('entryCount').textContent,'10');
const detailHeading=()=>all($('detail')).find(n=>n.tagName==='H2').textContent;
assert.equal($('tree').children[0].children.length,7);assert(!all($('detail')).some(n=>n.tagName==='H2'));
all($('tree')).find(n=>n.dataset.node==='A01').dispatch('click');
assert(all($('tree')).some(n=>n.dataset.node==='A01.1'));
$('query').value='시냅스';$('query').dispatch('input');all($('tree')).find(n=>n.dataset.node==='A01.6.1.3').dispatch('click');
assert.equal(detailHeading(),'시냅스');assert($('graphLabels').children.length>=4);assert($('directory').hidden);assert(!$('articleView').hidden);
assert(all($('detail')).some(n=>n.href?.includes('free+full+text')));
$('backToList').dispatch('click');assert(!$('directory').hidden);assert($('articleView').hidden);
$('query').value='art therapy';$('query').dispatch('input');assert.match($('status').textContent,/[1-9][0-9]*개/);
all($('tree')).find(n=>n.dataset.node==='A04.1.7.1').dispatch('click');
assert.equal(detailHeading(),'미술치료');assert($('directory').hidden);assert.match(loc.href,/node=A04.1.7.1/);
$('space').dispatch('click');assert.equal($('space').attrs['aria-pressed'],'true');
const node=$('graphLabels').children[2];const before=node.style.left;$('rotateRight').dispatch('click');assert.notEqual(node.style.left,before);
$('backToList').dispatch('click');$('clearSearch').dispatch('click');$('curatedOnly').checked=true;$('curatedOnly').dispatch('change');assert.match($('status').textContent,/10개/);
$('query').value='말도안되는검색';$('query').dispatch('input');assert.match($('status').textContent,/0개/);
$('clearSearch').dispatch('click');$('atlasFilters').children.find(n=>n.textContent==='치료').dispatch('click');assert.equal($('tree').children[0].children.length,1);
assert.equal(errorLog.length,0);
console.log('PASS: 1414 unique nodes, 10 note IDs and links, search, list-first, selection, back navigation, free-full-text search, filter and rotation in simulated DOM');
