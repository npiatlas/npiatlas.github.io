
"use strict";
const data=[["vision","시지각","Visual perception",[["기하학적 착시","Geometric illusions","뮐러–라이어 · 에빙하우스 · 폰조 · 포겐도르프","Müller–Lyer · Ebbinghaus · Ponzo · Poggendorff"],["밝기·색","Brightness & color","동시 대비 · 색채 항상성","Simultaneous contrast · color constancy"],["운동","Motion","회전하는 뱀 착시","Rotating snakes"],["깊이·공간","Depth & space","오목한 가면 착시","Hollow-mask illusion"],["형태·조직화","Form & organization","카니자 삼각형","Kanizsa triangle"],["다의적 지각","Ambiguous perception","네커 큐브 · 루빈의 꽃병","Necker cube · Rubin vase"]],"./vision-science.html"],["hearing","청지각","Auditory perception",[["음높이","Pitch","셰퍼드 톤","Shepard tone"],["리듬·시간","Rhythm & timing","청각적 시간 조직화","Auditory temporal organization"],["음색","Timbre","음원의 특성 지각","Perception of sound quality"],["공간 청각","Spatial hearing","소리의 위치와 방향","Sound localization"],["청각 착각","Auditory illusions","옥타브 착각","Octave illusion"]]],["touch","촉지각·체감각","Touch & somatosensation",[["촉각 위치","Tactile localization","피부 토끼 착각","Cutaneous rabbit illusion"],["진동·압력","Vibration & pressure","촉각 변별","Tactile discrimination"],["통증","Pain","통증 지각의 맥락 효과","Context effects on pain"],["온도","Temperature","열 격자 착각 (문헌 탐구)","Thermal grill illusion (reading only)"]]],["flavor","후각·미각","Smell & taste",[["후각","Olfaction","냄새의 탐지와 변별","Odor detection and discrimination"],["미각","Gustation","기본 맛의 지각","Basic taste perception"],["풍미·기대","Flavor & expectation","색과 향의 영향","Effects of color and odor"]]],["time","시간지각","Time perception",[["지속시간","Duration","시간 길이 추정","Duration estimation"],["순서·동시성","Order & simultaneity","시간 순서 판단","Temporal order judgments"],["리듬·예측","Rhythm & prediction","시간적 기대","Temporal expectation"],["시간 착각","Temporal illusions","시간 정지 착각 · 오드볼 효과","Chronostasis · oddball effect"]]],["body","신체소유감·자기지각","Body ownership & self-perception",[["고유수용감각","Proprioception","몸의 위치 지각","Perception of body position"],["신체 도식","Body schema","신체 표상","Body representation"],["자기 위치감","Self-location","전신 착각","Full-body illusion"],["소유감","Ownership","고무손 착각","Rubber hand illusion"]]],["space","공간·운동·평형","Space, motion & balance",[["자기운동 지각","Self-motion perception","벡션","Vection"],["전정감각","Vestibular sense","평형과 방향","Balance and orientation"],["방향·항법","Orientation & navigation","공간 탐색","Spatial navigation"],["감각–운동 통합","Sensorimotor integration","움직임과 감각 피드백","Movement and sensory feedback"]]],["multi","다감각 통합","Multisensory integration",[["시청각","Audiovisual","맥거크 효과 · 복화술 효과","McGurk effect · ventriloquism effect"],["시촉각","Visuotactile","고무손 착각과의 연결","Connection to rubber hand illusion"],["감각 간 재가중","Crossmodal weighting","단서의 신뢰도","Cue reliability"],["예측과 통합","Prediction & integration","감각 단서 결합","Sensory cue combination"]]],["cognition","인지적 확장","Cognitive extensions",[["주의","Attention","변화 맹시 · 무주의 맹시 · 스트룹 효과","Change blindness · inattentional blindness · Stroop effect"],["기억","Memory","거짓 기억","False memory"],["판단·의사결정","Judgment & decision","앵커링 · 확률 판단","Anchoring · probability judgment"],["언어·의미","Language & meaning","의미적 맥락","Semantic context"],["편향","Biases","확증편향","Confirmation bias"]]],["disciplines","연결되는 학문","Related disciplines",[["정신물리학","Psychophysics"],["신경과학","Neuroscience"],["인지심리학","Cognitive psychology"],["계산인지과학","Computational cognitive science"],["HCI","Human–computer interaction"],["AI·컴퓨터 비전","AI & computer vision"],["예술·디자인","Art & design"],["철학·인식론","Philosophy & epistemology"]]],["lab","랩실의 확장 가능성","Lab directions",[["인터랙티브 실험","Interactive experiments"],["도감·아카이브","Atlas & archive"],["앱 개발","App development"],["실물 교구","Physical kits"],["AR·VR 체험","AR & VR"],["연구 노트·시각화","Research notes & visualization"]]]];
const $=id=>document.getElementById(id),ns='http://www.w3.org/2000/svg',svg=$('map'),win=$('window');
let en=new URLSearchParams(location.search).get('lang')==='en',mode='model',zoom=1,selected='root',expanded=new Set(),size={w:0,h:0};
const tr=(ko,english)=>en?english:ko, name=d=>d[en?2:1];
const related=[['vision','multi'],['hearing','multi'],['touch','body'],['touch','multi'],['body','space'],['space','multi'],['time','hearing'],['time','cognition'],['flavor','multi'],['vision','cognition']];
function el(tag,attrs={},txt){const n=document.createElementNS(ns,tag);for(const [k,v] of Object.entries(attrs))n.setAttribute(k,String(v));if(txt!==undefined)n.textContent=txt;return n}
function path(d,cls='link'){svg.append(el('path',{d,class:cls}))}
function curve(a,b,cls='link'){const m=(a.x+b.x)/2;path('M'+a.x+' '+a.y+' C'+m+' '+a.y+' '+m+' '+b.y+' '+b.x+' '+b.y,cls)}
function node(id,x,y,label,type='branch',minor='',anchor='start'){
 const g=el('g',{class:'node '+type+(id===selected?' selected':''),transform:'translate('+x+' '+y+')',tabindex:0,role:'button','aria-label':label,'aria-pressed':id===selected});
 const tx=anchor==='end'?-13:13, width=Math.min(280,Math.max(55,label.length*(en?7.8:13.5)+25));
 g.dataset.node=id;
 g.append(el('rect',{class:'hit',x:anchor==='end'?-width:-12,y:-19,width:width+12,height:38,rx:5}),el('circle',{class:'point',r:type==='root'?6:type==='branch'?4.5:3.4}),el('text',{x:tx,y:minor?-2:5,'text-anchor':anchor},label));
 if(minor)g.append(el('text',{x:tx,y:14,'text-anchor':anchor,class:'minor'},minor));
 if(type==='branch')g.setAttribute('aria-expanded',String(expanded.has(id)));
 const activate=()=>{selected=id;if(type==='root'){expanded.clear()}else if(type==='branch'){if(expanded.has(id))expanded.delete(id);else {if(mode==='network')expanded.clear();expanded.add(id)}}render(id)};
 g.addEventListener('click',activate);g.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();activate()}});
 svg.append(g);
}
function model(){
 const w=Math.max(320,Math.min(680,win.clientWidth-2)),small=w<480,cx=w/2,rx=w*(small?.29:.32),root={x:cx,y:211},pos={};
 const wrap=(label,max)=>{if(!en){if(label.length<=max)return [label];const split=label.lastIndexOf('·',max);return split>0?[label.slice(0,split),label.slice(split+1)]:[label.slice(0,max),label.slice(max)]}const words=label.split(' '),lines=[];let line='';for(const word of words){if(line&&line.length+word.length+1>max){lines.push(line);line=word}else line+=(line?' ':'')+word}if(line)lines.push(line);return lines};
 function mark(id,x,y,label,type='branch'){
  const lines=wrap(label,en?(small?17:24):(small?10:17)),g=el('g',{class:'model-node '+type+(selected===id?' selected':''),transform:'translate('+x+' '+y+')',tabindex:0,role:'button','aria-label':label,'aria-pressed':selected===id});g.dataset.node=id;
  g.append(el('rect',{class:'model-hit',x:-Math.min(w*.21,105),y:-17,width:Math.min(w*.42,210),height:38+lines.length*16,rx:4}),el('circle',{class:'model-halo',r:type==='root'?23:11}),el('circle',{class:'model-dot',r:type==='root'?5.5:4}));
  lines.forEach((line,i)=>g.append(el('text',{x:0,y:24+i*16,'text-anchor':'middle'},line)));
  if(type==='branch')g.setAttribute('aria-expanded',String(expanded.has(id)));
  const activate=()=>{selected=id;if(id==='root')expanded.clear();else {expanded=new Set([id])}render(id)};
  g.addEventListener('click',activate);g.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();activate()}});
  svg.append(g);
 }
 // Eight equal exploratory branches; the connecting curves are not causal arrows.
 for(let i=0;i<8;i++){const side=i<4?-1:1,row=i%4, x=cx+side*rx,y=39+row*112;pos[data[i][0]]={x,y};const end=x-side*12,start=x-side*29;path('M'+start+' '+(y+2)+' Q'+(start+(end-start)*.46)+' '+(y-3)+' '+end+' '+y,'model-link')}
 const groupY=505;
 svg.append(el('text',{x:cx,y:groupY,'text-anchor':'middle',class:'model-caption'},tr('인지·연구·개발로 이어지는 관점','Related perspectives')));
 const extra=data.slice(8),positions=small?[{x:w*.25,y:556},{x:w*.75,y:556},{x:cx,y:648}]:extra.map((d,i)=>({x:w*(i+1)/4,y:562}));
 extra.forEach((d,i)=>{const b=positions[i];path('M'+(b.x-23)+' '+(b.y+3)+' Q'+(b.x-18)+' '+(b.y-2)+' '+(b.x-12)+' '+b.y,'model-link')});
 mark('root',cx,root.y,tr('지각과학','Perception science'),'root');
 for(const d of data.slice(0,8)){const a=pos[d[0]];mark(d[0],a.x,a.y,name(d))}
 extra.forEach((d,i)=>mark(d[0],positions[i].x,positions[i].y,name(d)));
 return {w,h:small?712:630}
}
function tree(){
 const wide=win.clientWidth>=850,w=wide?Math.max(900,win.clientWidth-12):Math.max(360,win.clientWidth-12);
 const root={x:28,y:38},nodes=[],edges=[];
 let y=98;const bx=wide?150:62, cx=wide?540:96;
 for(const d of data){
  const a={x:bx,y};nodes.push([d[0],a.x,a.y,name(d),'branch']);edges.push([root,a]);
  if(expanded.has(d[0])){
   const first=wide?y:y+43;
   d[3].forEach((c,i)=>{const b={x:cx,y:first+i*43};nodes.push([d[0]+':'+i,b.x,b.y,c[en?1:0],'child']);edges.push([a,b])});
   y=first+(d[3].length-1)*43+52;
  }else y+=50;
 }
 for(const [a,b] of edges)curve(a,b);
 node('root',root.x,root.y,tr('지각과학','Perception science'),'root');nodes.forEach(a=>node(...a));
 return {w:wide?w:Math.max(w,en?430:360),h:y+12}
}
function network(){
 const root={x:505,y:320},p={},w=1060;data.forEach((d,i)=>{const a=-Math.PI/2+2*Math.PI*i/data.length;p[d[0]]={x:root.x+285*Math.cos(a),y:root.y+239*Math.sin(a)}});
 for(const [a,b] of related)curve(p[a],p[b],'link association');
 for(const d of data)curve(root,p[d[0]]);
 const active=data.find(d=>expanded.has(d[0]));
 if(active){const a=p[active[0]];active[3].forEach((c,i)=>{const b={x:i%2===0?265:635,y:665+Math.floor(i/2)*49};curve(a,b);});}
 node('root',root.x,root.y,tr('지각과학','Perception science'),'root');
 for(const d of data){const a=p[d[0]];node(d[0],a.x,a.y,name(d),'branch','',a.x<root.x?'end':'start')}
 if(active)active[3].forEach((c,i)=>node(active[0]+':'+i,i%2===0?265:635,665+Math.floor(i/2)*49,c[en?1:0],'child'));
 return {w,h:active?690+Math.ceil(active[3].length/2)*49:630}
}
function detail(){
 const section=$('detail');section.replaceChildren();const [id,idx]=selected.split(':'),d=data.find(x=>x[0]===id);
 const h=document.createElement('h2'),p=document.createElement('p');
 if(!d){h.textContent=tr('감각에서 인지까지','From sensation to cognition');p.textContent=tr('닷을 선택하면 세부 탐구 대상이 펼쳐집니다.','Select a dot to reveal its subtopics.')}
 else if(idx!==undefined){const c=d[3][Number(idx)];h.textContent=c[en?1:0];p.textContent=c[en?3:2]||tr('향후 탐구·개발 후보','Candidate for future exploration.')}
 else{h.textContent=name(d);p.textContent=id==='cognition'?tr('감각적 착시와 구별되는 관련 인지 현상입니다.','Related cognitive phenomena, distinct from sensory illusions.'):id==='disciplines'||id==='lab'?tr('분류의 하위 감각이 아닌 별도의 연결 관점입니다.','A related perspective, not a sensory modality.'):tr('하위 닷에서 탐구할 개념과 대표 현상을 살펴보세요.','Explore concepts and example phenomena in the child nodes.')}
 section.append(h,p);if(mode==='model'&&d){const list=document.createElement('div');list.className='model-topics';d[3].forEach((c,i)=>{const b=document.createElement('button');b.type='button';b.className='model-topic';b.setAttribute('aria-pressed',String(selected===d[0]+':'+i));const dot=document.createElement('i');dot.setAttribute('aria-hidden','true');const label=document.createElement('span');label.textContent=c[en?1:0];const desc=document.createElement('small');desc.textContent=c[en?3:2]||tr('탐구·개발 후보','Exploration candidate');label.append(desc);b.append(dot,label);b.onclick=()=>{selected=d[0]+':'+i;detail();const items=section.querySelectorAll('.model-topic');items[i]?.focus({preventScroll:true})};list.append(b)});section.append(list)}
 if(d&&d[4]){const a=document.createElement('a');a.href=d[4]+'?lang='+(en?'en':'ko');a.textContent=tr('시지각 과학 열기','Open Vision Science');section.append(a);const b=document.createElement('a');b.href='./preview.html?lang='+(en?'en':'ko');b.style.marginLeft='18px';b.textContent=tr('착시 체험','Try visual illusions');section.append(b)}
}
function scale(){svg.setAttribute('width',Math.round(size.w*zoom));svg.setAttribute('height',Math.round(size.h*zoom));$('zoomValue').value=Math.round(zoom*100)+'%';$('minus').disabled=zoom<=.6;$('plus').disabled=zoom>=2}
function render(focusId){svg.replaceChildren();size=mode==='model'?model():mode==='tree'?tree():network();svg.setAttribute('viewBox','0 0 '+size.w+' '+size.h);scale();detail();if(focusId){const n=Array.from(svg.querySelectorAll('[data-node]')).find(x=>x.dataset.node===focusId);if(n)n.focus({preventScroll:true})}}
function labels(){document.body.classList.toggle('model-view',mode==='model');document.documentElement.lang=en?'en':'ko';$('ko').setAttribute('aria-pressed',String(!en));$('en').setAttribute('aria-pressed',String(en));$('back').href='./preview.html?lang='+(en?'en':'ko');$('subtitle').textContent=tr('지각과학 · 탐구 지도','An exploratory map of perception');$('model').textContent=tr('모형','Model');$('model').setAttribute('aria-pressed',String(mode==='model'));$('tree').textContent=tr('조직도','Tree');$('network').textContent=tr('네트워크','Network');$('expand').textContent=tr('모두 펼치기','Expand all');$('collapse').textContent=tr('모두 접기','Collapse all');$('reset').textContent=tr('초기화','Reset');$('hint').textContent=mode==='model'?tr('닷을 눌러 세부 탐구 영역을 만나보세요.','Select a dot to explore its topics.'):mode==='tree'?tr('닷을 누르면 분류가 펼쳐집니다. 지도를 스크롤하여 탐색하세요.','Select dots to unfold branches. Scroll to explore the map.'):tr('점선은 관련 개념의 연결입니다. 닷을 선택하면 하위 분류가 아래에 펼쳐집니다.','Dashed lines show conceptual associations. Select a dot to unfold its branch below.');$('footnote').textContent=tr('탐구를 위한 잠정적 분류입니다. 감각 양식, 지각 대상, 통합 과정은 서로 중첩될 수 있으며 인지적 확장·관련 학문·개발 구상은 별도의 관점입니다. 시지각 외의 영역은 현재 탐구 계획이며 체험이 구현된 상태는 아닙니다.','An exploratory classification. Sensory modalities, perceptual domains and integration processes may overlap. Cognitive extensions, related disciplines and lab directions are separate perspectives. Nonvisual branches are planned research topics, not implemented experiments.');$('tree').setAttribute('aria-pressed',String(mode==='tree'));$('network').setAttribute('aria-pressed',String(mode==='network'));$('expand').disabled=mode!=='tree';$('expand').hidden=mode!=='tree';$('collapse').hidden=mode==='model'}
function setMode(m){mode=m;if(m==='network'&&expanded.size>1)expanded=new Set([expanded.values().next().value]);if(m==='network'&&selected.includes(':')&&!expanded.has(selected.split(':')[0]))selected='root';zoom=m==='network'&&win.clientWidth<600?.75:1;labels();render();win.scrollTop=0;win.scrollLeft=m==='network'?Math.max(0,(size.w*zoom-win.clientWidth)/2):0}
$('model').onclick=()=>setMode('model');$('tree').onclick=()=>setMode('tree');$('network').onclick=()=>setMode('network');$('expand').onclick=()=>{expanded=new Set(data.map(d=>d[0]));render()};$('collapse').onclick=()=>{expanded.clear();selected='root';render();win.scrollTop=0};$('plus').onclick=()=>{zoom=Math.min(2,Math.round((zoom+.2)*100)/100);scale()};$('minus').onclick=()=>{zoom=Math.max(.6,Math.round((zoom-.2)*100)/100);scale()};$('reset').onclick=()=>{expanded.clear();selected='root';setMode(mode)};$('ko').onclick=()=>{en=false;labels();render()};$('en').onclick=()=>{en=true;labels();render()};let prevWidth=0;new ResizeObserver(()=>{if(win.clientWidth!==prevWidth){prevWidth=win.clientWidth;render()}}).observe(win);labels();render();
