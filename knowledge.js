(() => {
'use strict';
const $=id=>document.getElementById(id);
const el=(tag,txt,cls)=>{const n=document.createElement(tag);if(txt!=null)n.textContent=txt;if(cls)n.className=cls;return n};
const button=(txt,fn,cls)=>{const b=el('button',txt,cls);b.type='button';b.addEventListener('click',fn);return b};
const norm=s=>String(s||'').toLowerCase().normalize('NFKC').replace(/\s+/g,' ').trim();
const S={nodes:new Map(),roots:[],entries:{},expanded:new Set(),atlas:'',selected:'',mode:'2d',yaw:0.6,pitch:0.12,points:[],entryFailed:false};
let canvas=$('graph'),ctx=canvas.getContext('2d');
function register(n,parent=null,root=null){const item={...n,parent,root:root||n.id};if(S.nodes.has(item.id))throw new Error('Duplicate ID: '+item.id);S.nodes.set(item.id,item);(n.children||[]).forEach(c=>register(c,item.id,item.root))}
function chain(id){const parts=[];for(let n=S.nodes.get(id);n;n=S.nodes.get(n.parent))parts.unshift(n);return parts}
function entry(id){return S.entries[id]}
function name(n){return n.ko||n.en||n.id}
function expandPath(id){for(const n of chain(id))S.expanded.add(n.id)}
function showList(){const previous=S.selected;$('directory').hidden=false;$('articleView').hidden=true;$('mapDisclosure').open=false;try{const u=new URL(location.href);u.searchParams.delete('node');history.replaceState(null,'',u)}catch{}renderTree();if(previous){const focus=$('tree').querySelector('[data-node="'+previous+'"]');if(focus)focus.focus();else $('query').focus()}}
function select(id,opts={}){if(!S.nodes.has(id))return;S.selected=id;if(S.atlas&&S.nodes.get(id).root!==S.atlas){S.atlas='';renderFilters()}expandPath(id);if(!opts.noUrl)try{const u=new URL(location.href);u.searchParams.set('node',id);history.replaceState(null,'',u)}catch{}$('directory').hidden=true;$('articleView').hidden=false;$('mapDisclosure').open=false;renderDetail();if(opts.scroll){$('backToList').focus();$('articleView').scrollIntoView({block:'start',behavior:'auto'})}}
$('backToList').addEventListener('click',showList);
$('mapDisclosure').addEventListener('toggle',()=>{if($('mapDisclosure').open)renderPositions()});
function renderFilters(){const target=$('atlasFilters');target.replaceChildren();for(const [id,label] of [['','전체'],...S.roots.map(n=>[n.id,name(n)])]){const b=button(label,()=>{S.atlas=id;if(id)S.expanded.add(id);renderFilters();renderTree()});b.setAttribute('aria-pressed',String(S.atlas===id));target.append(b)}}
function hit(n,q){const e=entry(n.id), text=norm([n.ko,n.en,n.id,e?.en,e?.field,e?.summary,...chain(n.id).map(x=>x.ko+' '+x.en)].filter(Boolean).join(' '));return q.split(' ').every(s=>text.includes(s))}
function treeNode(n){const li=el('li'),row=el('div',null,'tree-row'+(!n.parent?' root':'')),children=n.children||[],open=S.expanded.has(n.id);
 const b=button(null,()=>{if(children.length){if(S.expanded.has(n.id))S.expanded.delete(n.id);else S.expanded.add(n.id);renderTree();$('tree').querySelector('[data-node="'+n.id+'"]')?.focus()}else select(n.id,{scroll:true})},'node');b.dataset.node=n.id;
 if(children.length)b.setAttribute('aria-expanded',String(open));else b.setAttribute('aria-current',String(S.selected===n.id));
 const t=el('span',null,'node-title');t.append(el('span',name(n),'node-name'));if(n.en||entry(n.id)?.en)t.append(el('span',n.en||entry(n.id).en,'node-en'));b.append(t);
 b.append(el('span',children.length?(children.length+'개 '+(open?'−':'+')):'보기 ›','node-action'));row.append(b);
 if(children.length&&entry(n.id)){const note=button('설명',()=>select(n.id,{scroll:true}),'note-open');note.setAttribute('aria-label',name(n)+' 설명 보기');row.append(note)}
 li.append(row);if(children.length&&open){const u=el('ul');children.forEach(c=>u.append(treeNode(S.nodes.get(c.id))));li.append(u)}return li}
function renderTree(){const q=norm($('query').value),only=$('curatedOnly').checked,target=$('tree');target.replaceChildren();
 if(q||only){const matches=[...S.nodes.values()].filter(n=>(!S.atlas||n.root===S.atlas)&&(!only||entry(n.id))&&(!q||hit(n,q)));if(q)matches.sort((a,b)=>{const exact=n=>norm(n.ko)===q||norm(n.en||entry(n.id)?.en)===q?0:norm(n.ko+' '+(n.en||entry(n.id)?.en||'')).includes(q)?1:2;return exact(a)-exact(b)});$('status').textContent=matches.length.toLocaleString('ko-KR')+'개 항목'+(only?' · 입문 노트만':'');
 if(!matches.length){target.append(el('p','일치하는 항목이 없습니다. 검색어 또는 분야 필터를 바꿔 보세요.','empty'));return}
 const list=el('ul');matches.forEach(n=>{const li=el('li',null,'result');const b=button(name(n),()=>select(n.id,{scroll:true}));b.dataset.node=n.id;b.setAttribute('aria-current',String(S.selected===n.id));b.append(el('span',chain(n.id).map(name).join(' › ')+(entry(n.id)?' · 입문 노트':''),'result-meta'));li.append(b);list.append(li)});target.append(list);
 }else{const roots=S.roots.filter(n=>!S.atlas||n.id===S.atlas);const list=el('ul');roots.forEach(n=>list.append(treeNode(n)));target.append(list);const total=[...S.nodes.values()].filter(n=>!S.atlas||n.root===S.atlas).length;$('status').textContent=total.toLocaleString('ko-KR')+'개 분류 항목 · '+(S.entryFailed?'입문 노트를 불러오지 못했습니다.':'계층 탐색')}}
function linked(id){const links=new Map();for(const r of entry(id)?.related||[])if(S.nodes.has(r.id)&&r.id!==id)links.set(r.id,r.label);for(const [other,e] of Object.entries(S.entries))for(const r of e.related||[])if(r.id===id&&S.nodes.has(other)&&other!==id&&!links.has(other))links.set(other,r.label);return [...links].map(([id,label])=>({id,label}))}
function detailLinks(items,reference=false){const wrap=el('div',null,'relatedlist');items.forEach(({id,label})=>{const n=S.nodes.get(id);if(!n)return;const b=button(name(n),()=>select(id));if(reference&&label)b.append(el('small',label));wrap.append(b)});return wrap}
function renderDetail(){const n=S.nodes.get(S.selected),e=entry(n.id),c=$('crumbs');c.replaceChildren();chain(n.id).forEach((p,i,a)=>{if(i)c.append(el('span','›'));if(i===a.length-1)c.append(el('span',name(p)));else c.append(button(name(p),()=>select(p.id)))});
 const d=$('detail');d.replaceChildren();const head=el('div',null,'concept-head'),title=el('div');title.append(el('h2',name(n)),el('p',[e?.en||n.en,n.id].filter(Boolean).join(' · '),'en'));head.append(title,el('span',e?'입문 노트':'분류 항목','tag'));d.append(head);
 if(e){d.append(el('p',e.summary,'summary'));const g=el('div',null,'detailgrid'),q=el('section',null,'question'),s=el('section',null,'source');q.append(el('h3','탐구 질문'),el('p',e.question));s.append(el('h3','출처 · 입문 참고'));const a=el('a',e.source.label);a.href=e.source.url;a.target='_blank';a.rel='noopener noreferrer';s.append(a);if(e.source.license){const license=el('p',null,'license');license.append(el('span','원자료: '+e.source.license+' · '+e.source.access+'. '));if(e.source.licenseUrl){const lic=el('a','이용 조건');lic.href=e.source.licenseUrl;lic.target='_blank';lic.rel='noopener noreferrer';license.append(lic)}s.append(license)}g.append(q,s);d.append(g);if(e.field)d.append(el('p','연결 학문: '+e.field,'fine'))}
 else d.append(el('p','이 항목은 기존 지식 분류에 등록되어 있습니다. 상세 설명과 학습 출처는 앞으로 추가할 예정입니다.','summary'));
 if(n.children?.length){d.append(el('h3','하위 개념 ('+n.children.length+')','subheading'),detailLinks(n.children))}
 const l=linked(n.id);if(l.length)d.append(el('h3','함께 탐색할 개념','subheading'),detailLinks(l,true));
 const english=e?.en||n.en;const parentEnglish=chain(n.id).slice(0,-1).reverse().find(x=>x.en)?.en;const term=english||parentEnglish||n.ko;
 const topic=n.root==='A01'?(n.id.startsWith('A01.8')||n.id.startsWith('A01.6.1')?'cognition':'biology'):n.root==='A03'?(n.id.startsWith('A03.11')?'statistics':'medicine'):n.root==='A04'?(n.id.startsWith('A04.1.7')?'art-therapy':'evidence'):n.root==='A05'||n.root==='A06'?'lifespan':n.root==='A07'?'bioethics':'medicine';
 const academic=el('section',null,'academic-depth');academic.append(el('h3','학술 심화 탐구'));
 if(e?.academic){const dl=el('dl');for(const [label,value] of [['핵심 원리',e.academic.concept],['탐구 방법',e.academic.method],['해석의 한계',e.academic.limitation]]){dl.append(el('dt',label),el('dd',value))}academic.append(dl,el('p',e.academic.status))}
 else academic.append(el('p','이 항목의 개별 심화 해설은 아직 작성되지 않았습니다. 관련 학술 탐구 경로에서 선수 학습, 연구 질문, 공개 참고 자료와 과제를 확인할 수 있습니다.'));
 const academyLink=el('a','관련 학술 탐구 경로 열기','academic-entry-link');academyLink.href='./academic.html?course='+encodeURIComponent(e?.academic?.course||topic);academyLink.target='_top';academic.append(academyLink);d.append(academic);
 const refs=el('section');refs.append(el('h3','관련 문헌 찾기','subheading'),el('p',(english?'검색어: ':'영문 명칭이 없는 항목의 검색 기준: ')+term,'fine'));const links=el('div',null,'research-links');
 for(const [label,base,query] of [['PubMed 검색','https://pubmed.ncbi.nlm.nih.gov/',term],['무료 원문 검색','https://pubmed.ncbi.nlm.nih.gov/','('+term+') AND free full text[Filter]'],['PMC 원문','https://pmc.ncbi.nlm.nih.gov/search/',term]]){const a=el('a',label);const u=new URL(base);u.searchParams.set('term',query);a.href=u.href;a.target='_blank';a.rel='noopener noreferrer';links.append(a)}
 const kci=el('a','KCI 국내 무료 원문');kci.href='https://www.kci.go.kr/kciportal/po/search/poArtiTextSear.kci';kci.target='_blank';kci.rel='noopener noreferrer';links.append(kci);
 refs.append(links,el('p','외부 검색 결과이며 ARC가 개별 논문의 내용·효과·재사용 권한을 확인한 목록은 아닙니다.','fine'));d.append(refs);
 graphData(n,l);renderGraph();
}
function graphData(n,refs){const points=[],seen=new Set([n.id]);function put(id,kind){if(!S.nodes.has(id)||seen.has(id))return;seen.add(id);points.push({id,kind})}if(n.parent)put(n.parent,'tree');for(const r of refs.slice(0,4))put(r.id,'ref');for(const child of (n.children||[]).slice(0,7))if(points.length<7)put(child.id,'tree');S.points=points}
function renderPositions(){const w=canvas.clientWidth,h=canvas.clientHeight;if(!w||!h||!ctx)return;const dpr=Math.min(devicePixelRatio||1,2);canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,w,h);
 const cx=w/2,cy=(h-24)/2,rx=Math.max(55,w/2-Math.min(88,w*.19)),ry=Math.max(55,(h-24)/2-28),p=S.points;
 const vals=p.map((node,i)=>{const a=-Math.PI/2+2*Math.PI*i/Math.max(p.length,1);let x=Math.cos(a)*rx,y=Math.sin(a)*ry,z=0;if(S.mode==='3d'){const baseZ=Math.sin(i*2.399)*ry*.65;const c=Math.cos(S.yaw),s=Math.sin(S.yaw);const xx=x*c+baseZ*s,zz=-x*s+baseZ*c;const cp=Math.cos(S.pitch),sp=Math.sin(S.pitch);const yy=y;x=xx;y=yy*cp-zz*sp;z=yy*sp+zz*cp;const perspective=1/(1+Math.max(-.45,Math.min(.45,z/Math.max(w,h))));x*=perspective;y*=perspective;x=Math.max(-rx,Math.min(rx,x));y=Math.max(-ry,Math.min(ry,y))}return{...node,x:cx+x,y:cy+y,z}});
 for(const v of vals){ctx.beginPath();ctx.setLineDash(v.kind==='ref'?[5,4]:[]);ctx.strokeStyle=v.kind==='ref'?'#8b9ec7':'#b4bfce';ctx.moveTo(cx,cy);ctx.lineTo(v.x,v.y);ctx.stroke()}ctx.setLineDash([]);
 const labels=$('graphLabels');for(const v of [{id:S.selected,x:cx,y:cy,kind:'center',z:0},...vals]){const b=[...labels.children].find(x=>x.dataset.id===v.id);if(!b)continue;b.style.left=v.x+'px';b.style.top=v.y+'px';b.style.zIndex=v.kind==='center'?'3':String(v.z>0?1:2)}
}
function renderGraph(){const labels=$('graphLabels');labels.replaceChildren();for(const v of [{id:S.selected,kind:'center'},...S.points]){const n=S.nodes.get(v.id);const b=button(name(n),()=>{if(v.kind!=='center')select(v.id)},'graphnode '+v.kind);b.dataset.id=v.id;b.title=name(n);if(v.kind==='center'){b.setAttribute('aria-current','true');b.setAttribute('aria-label','현재 개념: '+name(n))}else b.setAttribute('aria-label',(v.kind==='ref'?'탐색 연결: ':'분류 관계: ')+name(n));labels.append(b)}renderPositions()}
function mode(m){S.mode=m;$('flat').setAttribute('aria-pressed',String(m==='2d'));$('space').setAttribute('aria-pressed',String(m==='3d'));$('rotateControls').hidden=m==='2d';$('graphHint').textContent=m==='3d'?'배경을 드래그하거나 화살표로 공간 시점을 조절하세요. 좌표는 탐색용 배치입니다.':'개념을 선택하면 지도 중심이 바뀝니다.';canvas.style.cursor=m==='3d'?'grab':'default';renderPositions()}
function rotate(dx,dy){S.yaw+=dx;S.pitch=Math.max(-1.3,Math.min(1.3,S.pitch+dy));renderPositions()}
let drag=null;canvas.addEventListener('pointerdown',e=>{if(S.mode!=='3d')return;drag={x:e.clientX,y:e.clientY,id:e.pointerId};canvas.setPointerCapture(e.pointerId);canvas.style.cursor='grabbing'});canvas.addEventListener('pointermove',e=>{if(!drag||drag.id!==e.pointerId)return;rotate((e.clientX-drag.x)*.012,(e.clientY-drag.y)*.012);drag.x=e.clientX;drag.y=e.clientY});for(const type of ['pointerup','pointercancel','lostpointercapture'])canvas.addEventListener(type,()=>{drag=null;if(S.mode==='3d')canvas.style.cursor='grab'});
$('flat').addEventListener('click',()=>mode('2d'));$('space').addEventListener('click',()=>mode('3d'));$('rotateLeft').addEventListener('click',()=>rotate(-.28,0));$('rotateRight').addEventListener('click',()=>rotate(.28,0));$('rotateUp').addEventListener('click',()=>rotate(0,-.2));$('rotateDown').addEventListener('click',()=>rotate(0,.2));$('resetView').addEventListener('click',()=>{S.yaw=.6;S.pitch=.12;renderPositions()});
new ResizeObserver(renderPositions).observe(canvas.parentElement);
$('query').addEventListener('input',renderTree);$('curatedOnly').addEventListener('change',renderTree);$('clearSearch').addEventListener('click',()=>{$('query').value='';$('curatedOnly').checked=false;S.atlas='';renderFilters();renderTree();$('query').focus()});
$('collapse').addEventListener('click',()=>{S.expanded.clear();renderTree()});
async function json(path){const r=await fetch(path);if(!r.ok)throw new Error(path+' '+r.status);return r.json()}
async function init(){try{const t=await json('./taxonomy.json');if(!Array.isArray(t.roots)||!t.roots.length)throw new Error('Invalid taxonomy');S.roots=t.roots;t.roots.forEach(n=>register(n));
 try{const e=await json('./knowledge-entries.json');S.entries=Object.fromEntries(Object.entries(e.entries).filter(([id,x])=>S.nodes.has(id)&&x.summary&&x.source?.url))}catch(err){S.entryFailed=true;console.warn(err)}
 $('nodeCount').textContent=S.nodes.size.toLocaleString('ko-KR');$('entryCount').textContent=Object.keys(S.entries).length.toLocaleString('ko-KR');
 renderFilters();const url=new URLSearchParams(location.search),initial=url.get('node');renderTree();if(S.nodes.has(initial))select(initial,{noUrl:true});
 }catch(err){$('status').textContent='지식 분류를 불러오지 못했습니다. 잠시 후 다시 시도하세요.';$('tree').append(el('p','데이터 연결 실패','empty'));console.error(err)}}
init();
})();
