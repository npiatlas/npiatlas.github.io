'use strict';
(() => {
 const data=window.SEEM_ATLAS;if(!data)return;
 const $=id=>document.getElementById(id), q=(s,scope=document)=>Array.from(scope.querySelectorAll(s)), mk=(tag,cls,txt)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(txt!=null)e.textContent=txt;return e};
 const all=data.groups.flatMap(g=>g.items.map(item=>({id:item[0],ko:item[1],en:item[2],group:g}))), lookup=new Map(all.map(e=>[e.id,e]));
 const read=(key,def)=>{try{return JSON.parse(localStorage.getItem(key))??def}catch{return def}},write=(key,val)=>{try{localStorage.setItem(key,JSON.stringify(val))}catch{}};
 const params=new URLSearchParams(location.search);let en=params.get('lang')==='en'||(params.get('lang')!=='ko'&&read('seem-lang','ko')==='en');
 const tr=(ko,eng)=>en?eng:ko, lang=()=>en?'en':'ko', label=e=>e[lang()], saved=new Set(read('seem-saved',[]).filter(id=>lookup.has(id)));
 const svg=(inner)=>'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 520 224" role="presentation" aria-hidden="true">'+inner+'</svg>';
 const hex=v=>{const h=Math.max(0,Math.min(255,Number(v))).toString(16).padStart(2,'0');return '#'+h.repeat(3)};
 const color=v=>/^#[0-9a-f]{6}$/i.test(v)?v:'#808080';
 const rect=(x,y,w,h,c,attrs='')=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+c+'" '+attrs+'/>';
 const cir=(cx,cy,r,fill,attrs='')=>'<circle cx="'+cx+'" cy="'+cy+'" r="'+r+'" fill="'+fill+'" '+attrs+'/>';
 const line=(x1,y1,x2,y2,stroke='#3c4845',width=3,more='')=>'<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke="'+stroke+'" stroke-width="'+width+'" stroke-linecap="round" '+more+'/>';
 const txt=(x,y,text,fill='#3c4845')=>'<text x="'+x+'" y="'+y+'" fill="'+fill+'" text-anchor="middle" font-size="13" font-family="system-ui,sans-serif">'+text+'</text>';
 const pairLetter=()=>txt(130,206,'A','#50645e')+txt(390,206,'B','#50645e');
 const grayDefault={left:38,right:222,center:128};
 const chromaDefault={left:'#ca6b70',right:'#5298a7',center:'#a49780'};
 const ebDefault={right:24,leftRing:11,rightRing:32};
 const mlDefault={right:154,angle:42};
 const controls={
  range:(key,ko,eng,min,max)=>({key,ko,eng,type:'range',min,max}),
  hex:(key,ko,eng)=>({key,ko,eng,type:'color'})
 };
 const contrastSVG=(v,gray,reveal)=>{const a=gray?hex(v.left):color(v.left),b=gray?hex(v.right):color(v.right),c=gray?hex(v.center):color(v.center);return svg(rect(0,0,260,188,a)+rect(260,0,260,188,b)+rect(83,51,94,86,c)+rect(343,51,94,86,c)+rect(0,188,520,36,'#fafbf9')+pairLetter()+(reveal?rect(83,51,94,86,'none','stroke="#fff" stroke-width="2" stroke-dasharray="5 4"')+rect(343,51,94,86,'none','stroke="#fff" stroke-width="2" stroke-dasharray="5 4"'):'') )};
 const ebSVG=(v,reveal)=>{let inner=rect(0,0,520,224,'#f8faf8');for(const [x,r,ring,dist] of [[130,24,Number(v.leftRing),57],[390,Number(v.right),Number(v.rightRing),78]]){for(let i=0;i<6;i++){let a=i*Math.PI/3;inner+=cir(x+Math.cos(a)*dist,100+Math.sin(a)*dist,ring,'#d6ddda','stroke="#aebbb7" stroke-width="1"')}inner+=cir(x,100,r,'#468b86');if(reveal)inner+=line(x-r,100,x+r,100,'#fff',2)+line(x-r,95,x-r,105,'#fff',2)+line(x+r,95,x+r,105,'#fff',2)}return svg(inner+pairLetter())};
 const mlSVG=(v,reveal)=>{let inner=rect(0,0,520,224,'#f8faf8');for(const [x,len,sign] of [[130,154,1],[390,Number(v.right),-1]]){let l=x-len/2,r=x+len/2,dx=32*Math.cos(Number(v.angle)*Math.PI/180),dy=32*Math.sin(Number(v.angle)*Math.PI/180);inner+=line(l,100,r,100,'#414d49',4)+line(l,100,l+sign*dx,100-dy)+line(l,100,l+sign*dx,100+dy)+line(r,100,r-sign*dx,100-dy)+line(r,100,r-sign*dx,100+dy);if(reveal)inner+=line(l,144,r,144,'#468b86',2)+line(l,135,l,152,'#468b86',2)+line(r,135,r,152,'#468b86',2)+txt(x,166,Math.round(len)+' / 520','#2d716c')}return svg(inner+pairLetter())};
 const demos={
  '01-01':{
   defaults:grayDefault, controls:[controls.range('left','왼쪽 배경 밝기','Left background',0,255),controls.range('right','오른쪽 배경 밝기','Right background',0,255),controls.range('center','공통 중심 밝기','Shared center',0,255)],
   desc:['두 회색 사각형 중 어느 쪽이 더 밝게 보이나요?','Which gray square looks brighter?'],
   note:['두 중심의 색은 항상 같습니다. 배경 밝기를 바꿔 보세요.','Both centers always share the same color. Change the surroundings.'],
   principle:['주변 밝기가 다르면 동일한 회색도 서로 다른 밝기로 느껴질 수 있습니다. 배경을 같은 값으로 설정하면 차이를 비교하기 쉬워집니다.','Identical gray areas may appear different against different surrounds. Try setting both backgrounds to the same value.'],
   limit:['화면의 명암 설정, 주변 조명, 개인차가 경험에 영향을 줄 수 있습니다.','Display settings, ambient light and individual differences can affect appearance.'],
   art:(v,r)=>contrastSVG(v,true,r),answer:v=>tr('A와 B의 중심은 동일한 '+hex(v.center).toUpperCase()+'입니다. RGB 값: '+v.center+', '+v.center+', '+v.center+'.','Centers A and B are identical: '+hex(v.center).toUpperCase()+'. RGB: '+v.center+', '+v.center+', '+v.center+'.'),
   lesson:[['학습 목표: 물리적 밝기 값과 지각한 밝기를 구분하기.','Learning goal: distinguish stimulus values from perceived brightness.'],['배경을 바꾸기 전에 어느 쪽이 밝아 보일지 예측하세요.','Predict how the centers will look before changing a background.'],['양쪽 배경을 같게 맞춘 뒤 관찰 결과를 비교하고 이유를 토론하세요.','Match both backgrounds, compare observations and discuss why.']]
  },
  '02-01':{
   defaults:chromaDefault,controls:[controls.hex('left','왼쪽 배경색','Left background'),controls.hex('right','오른쪽 배경색','Right background'),controls.hex('center','공통 중심색','Shared center')],
   desc:['같은 중심색을 색이 다른 두 배경 위에 놓아 봅시다.','Place the same center color on two different surrounds.'],
   note:['색상 선택기를 사용해 자유롭게 조합하세요. 두 중심색은 항상 동일합니다.','Try your own palette. Both center colors always match.'],
   principle:['색은 주변 색과의 관계에 따라 다르게 보일 수 있습니다. 서로 다른 배경에서 같은 중심색이 어떻게 달라 보이는지 직접 비교해 보세요.','A color can appear different in different surroundings. Compare the same center across your chosen backgrounds.'],
   limit:['이 체험은 화면에서 표현되는 RGB 색을 사용합니다. 실제 조명과 재료의 색 경험과 같지는 않습니다.','This uses screen RGB values, not physical materials or lighting.'],
   art:(v,r)=>contrastSVG(v,false,r),answer:v=>tr('A와 B는 같은 중심색 '+color(v.center).toUpperCase()+' 입니다. 왼쪽 배경 '+color(v.left).toUpperCase()+', 오른쪽 배경 '+color(v.right).toUpperCase()+'.','Both centers: '+color(v.center).toUpperCase()+'. Left surround: '+color(v.left).toUpperCase()+'. Right surround: '+color(v.right).toUpperCase()+'.'),
   lesson:[['학습 목표: 같은 색이 주변 맥락에 따라 어떻게 달라 보이는지 비교하기.','Learning goal: compare how context changes color appearance.'],['중심색을 유지하고 배경만 바꾸어 차이를 관찰하세요.','Keep the center fixed and change only the surrounds.'],['마음에 드는 조합을 만들어 색채 표현과 디자인에 연결해 보세요.','Create a palette and connect it to color expression and design.']]
  },
  '03-01':{
   defaults:mlDefault,controls:[controls.range('right','B 선분 길이','B line length',100,194),controls.range('angle','날개 각도','Fin angle',20,70)],
   desc:['두 선분의 길이가 같아 보이도록 B를 조절하세요.','Adjust line B until both lines appear equal.'],
   note:['실제 값은 확인 버튼을 누른 뒤 표시됩니다.','Actual values appear after you reveal them.'],
   principle:['선분 끝의 방향과 주변 형태에 따라 길이를 다르게 지각할 수 있습니다. 실제 끝점 사이의 거리와 비교해 보세요.','The endpoint context may affect perceived length. Compare the actual distance between endpoints.'],
   limit:['이 결과는 한 화면의 학습용 예시이며 시각 기능을 평가하는 표준 검사가 아닙니다.','A learning demonstration, not a standardized assessment.'],
   art:mlSVG,answer:v=>{const d=Number(v.right)-154;return tr('A: 154, B: '+v.right+' (도형 내부 단위). 차이 '+(d>=0?'+':'')+d+'.','A: 154, B: '+v.right+' (drawing units). Difference '+(d>=0?'+':'')+d+'.')},
   lesson:[['학습 목표: 끝점 맥락과 실제 길이를 구분하기.','Learning goal: separate endpoint context from actual length.'],['두 선분이 같게 느껴지도록 B를 움직인 뒤 값을 공개하세요.','Adjust B until they look equal, then reveal the values.'],['날개 각도를 바꿔 다시 수행하고 관찰 결과를 기록하세요.','Change the fin angle, repeat and note your observations.']]
  },
  '03-02':{
   defaults:ebDefault,controls:[controls.range('right','B 중심 원 반지름','B center radius',15,37),controls.range('leftRing','A 주변 원 반지름','A surround radius',7,22),controls.range('rightRing','B 주변 원 반지름','B surround radius',18,34)],
   desc:['A와 B의 가운데 원이 같아 보이도록 조절하세요.','Adjust the center circle in B until it looks like A.'],
   note:['주변 원 크기를 바꾸고 가운데 원의 크기를 비교하세요.','Change the surrounding circles and compare the center circles.'],
   principle:['가운데 원의 크기에 대한 판단은 주변 원의 크기 및 공간 배치와 관련됩니다. 같은 반지름과 다른 배치에서 나타나는 차이를 관찰하세요.','Judgments of a central circle can depend on surrounding sizes and spacing. Compare equal radii with different surroundings.'],
   limit:['도형 내부의 단위를 표시하며, 실제 화면의 물리적 길이를 측정하는 실험은 아닙니다.','Values use drawing units rather than calibrated physical screen measurements.'],
   art:ebSVG,answer:v=>{const d=Number(v.right)-24;return tr('A 반지름 24, B 반지름 '+v.right+' (도형 내부 단위). 차이 '+(d>=0?'+':'')+d+'.','A radius 24, B radius '+v.right+' (drawing units). Difference '+(d>=0?'+':'')+d+'.')},
   lesson:[['학습 목표: 실제 크기와 상대적 크기 판단의 관계를 탐구하기.','Learning goal: explore actual size versus relative judgment.'],['주변 원 크기를 바꾸고 중심 원이 어떻게 달라 보이는지 확인하세요.','Change surrounding circles and observe the central circle.'],['같게 보이도록 조절한 값과 실제 값을 비교하세요.','Compare your perceived match with the actual values.']]
  }
 };
 const order=['01-01','02-01','03-01','03-02'];
 let active=order.includes(params.get('id'))?params.get('id'):order[0],view='lab',values={...demos[active].defaults},revealed=false,category='all',search='';
 const bookmark='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 4h12v16l-6-4-6 4z"/></svg>';
 function setView(next){if(!['lab','atlas','saved'].includes(next))return;view=next;for(const name of ['lab','atlas','saved']){$(name+'-view').hidden=name!==view}q('[data-view]').forEach(b=>{if(b.dataset.view===view)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current')});if(view==='atlas')renderAtlas();if(view==='saved')renderSaved();}
 function toggleSave(id){if(saved.has(id))saved.delete(id);else saved.add(id);write('seem-saved',Array.from(saved));updateSave();if(view==='atlas')renderAtlas();if(view==='saved')renderSaved();}
 function updateSave(){const yes=saved.has(active);$('save-experiment').setAttribute('aria-pressed',String(yes));$('save-experiment').setAttribute('aria-label',yes?tr('저장 해제','Remove from saved'):tr('저장','Save'));$('save-label').textContent=yes?tr('저장됨','Saved'):tr('저장','Save')}
 function renderNav(){const out=$('experiment-nav');out.replaceChildren();for(const id of order){const e=lookup.get(id),b=mk('button','exp-select');b.type='button';b.setAttribute('aria-pressed',String(id===active));const art=mk('span','mini-art');art.innerHTML=demos[id].art(demos[id].defaults,false);const copy=mk('span');copy.append(mk('strong','',label(e)),mk('small','',label(e.group)));b.append(art,copy);b.addEventListener('click',()=>openExperiment(id));out.append(b)}}
 function openExperiment(id){if(!demos[id])return;active=id;values={...demos[id].defaults};revealed=false;setView('lab');renderExperiment(true);}
 function controlValue(c){return c.type==='color'?String(values[c.key]).toUpperCase():String(values[c.key])}
 function renderControls(){const out=$('controls');out.replaceChildren();for(const c of demos[active].controls){const group=mk('div','control'),l=mk('label','',tr(c.ko,c.en)),i=mk('input'),v=mk('output');i.id='ctrl-'+c.key;i.type=c.type;if(c.type==='range'){i.min=c.min;i.max=c.max;i.step=1}i.value=values[c.key];l.htmlFor=i.id;v.htmlFor=i.id;v.value=controlValue(c);l.append(v);i.addEventListener('input',()=>{values[c.key]=c.type==='range'?Number(i.value):color(i.value);v.value=controlValue(c);updateStimulus()});group.append(l,i);out.append(group)}}
 function updateStimulus(){const d=demos[active];const u=new URL('./imagine-preview.html',location.href||'https://arcatlasvitae.org/seem-app.html');u.searchParams.set('v','exploration-20261213');if(active==='02-01'){u.searchParams.set('a',color(values.left).slice(1));u.searchParams.set('b',color(values.right).slice(1));u.searchParams.set('r','50');$('imagine-link').textContent=tr('IMAGINE · 배경색 들고 가기','IMAGINE · use these background colors')}else{$('imagine-link').textContent=tr('IMAGINE · 색과 창작','IMAGINE · color & creation')}u.hash='color-lab';$('imagine-link').href=u.href;$('stimulus').innerHTML=d.art(values,revealed);$('stimulus').setAttribute('aria-label',tr('두 시각 자극 A와 B를 나란히 비교하는 학습용 그림. 실제 값은 확인 버튼으로 확인할 수 있습니다.','Two visual stimuli A and B for comparison. Use Reveal to read actual values.'));$('result').hidden=!revealed;if(revealed)$('result').textContent=d.answer(values);}
 function renderExperiment(newControls){const e=lookup.get(active),d=demos[active];$('experiment-category').textContent=label(e.group);$('experiment-title').textContent=label(e);$('experiment-description').textContent=d.desc[en?1:0];$('stimulus-note').textContent=d.note[en?1:0];$('principle').textContent=d.principle[en?1:0];$('limit').textContent=d.limit[en?1:0];$('legacy-link').href=data.prior[active]+(data.prior[active].includes('?')?'&':'?')+'lang='+lang();const lesson=mk('ul');d.lesson.forEach(x=>lesson.append(mk('li','',x[en?1:0])));$('lesson-content').replaceChildren(lesson);renderNav();if(newControls)renderControls();updateStimulus();updateSave();}
 function routeToLegacy(id){const href=data.prior[id];if(href)location.href=href+(href.includes('?')?'&':'?')+'lang='+lang();}
 function card(e){const node=mk('article','atlas-card'),top=mk('div','card-top');top.append(mk('span','',label(e.group)),mk('span','',e.id));const h=mk('h3','',label(e));const sub=mk('p','',en?e.ko:e.en);const row=mk('div','card-actions'),open=mk('button','row-open');open.type='button';if(demos[e.id]){open.textContent=tr('직접 체험','Experiment');open.onclick=()=>openExperiment(e.id)}else if(data.prior[e.id]){open.textContent=tr('기존 체험','Earlier experience');open.onclick=()=>routeToLegacy(e.id)}else{open.textContent=tr('연구 중','In preparation');open.disabled=true}const b=mk('button','row-save');b.type='button';b.innerHTML=bookmark;b.setAttribute('aria-pressed',String(saved.has(e.id)));b.setAttribute('aria-label',saved.has(e.id)?tr('저장 해제','Remove from saved'):tr('저장','Save'));b.onclick=()=>toggleSave(e.id);row.append(open,b);node.append(top,h,sub,row);return node;}
 function renderAtlas(){const out=$('atlas-list'),term=search.trim().toLowerCase();const matches=all.filter(e=>(category==='all'||e.group.id===category)&&(!term||[e.id,e.ko,e.en,e.group.ko,e.group.en].some(x=>x.toLowerCase().includes(term))));out.replaceChildren(...matches.map(card));if(!matches.length)out.append(mk('p','empty',tr('검색 결과가 없습니다.','No matching phenomena.')));$('atlas-count').textContent=tr(matches.length+' / 48개 현상',''+matches.length+' / 48 phenomena');}
 function renderSaved(){const out=$('saved-list'),items=all.filter(x=>saved.has(x.id));out.replaceChildren(...items.map(card));if(!items.length)out.append(mk('p','empty',tr('아직 저장한 현상이 없습니다. 도감이나 체험에서 저장해 보세요.','No saved entries yet. Save a phenomenon from the atlas or experiment.')))}
 function options(){const select=$('category');select.replaceChildren();const o=mk('option','',tr('전체 분야','All categories'));o.value='all';select.append(o);data.groups.forEach(g=>{const v=mk('option','',label(g));v.value=g.id;select.append(v)});select.value=category;select.setAttribute('aria-label',tr('분류','Category'))}
 function language(){document.documentElement.lang=lang();$('language').textContent=en?'KO':'EN';$('language').setAttribute('aria-label',en?'한국어로 전환':'Switch to English');q('[data-ko][data-en]').forEach(x=>x.textContent=x.dataset[lang()]);$('search').placeholder=tr('현상 이름 검색','Search phenomena');$('search').setAttribute('aria-label',$('search').placeholder);options();renderExperiment(true);if(view==='atlas')renderAtlas();if(view==='saved')renderSaved();write('seem-lang',lang());}
 q('[data-view]').forEach(b=>b.addEventListener('click',()=>setView(b.dataset.view)));$('save-experiment').onclick=()=>toggleSave(active);$('reveal').onclick=()=>{revealed=true;updateStimulus()};$('reset').onclick=()=>{values={...demos[active].defaults};revealed=false;renderControls();updateStimulus()};$('search').oninput=e=>{search=e.target.value;renderAtlas()};$('category').onchange=e=>{category=e.target.value;renderAtlas()};$('language').onclick=()=>{en=!en;language()};language();setView(params.get('view')==='atlas'?'atlas':'lab');
})();
