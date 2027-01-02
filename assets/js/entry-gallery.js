(() => {
'use strict';
const works=[
 {id:'balance',ko:'돌과 균형',en:'Stone and balance',altKo:'서로 다른 세 개의 돌이 조용히 균형을 이루고 있다.',altEn:'Three different stones balanced quietly on one another.',noteKo:'서로 다른 형태가 잠시 하나의 균형을 이룬다.',noteEn:'Different forms come together in a moment of balance.'},
 {id:'paper',ko:'종이와 그림자',en:'Paper and shadow',altKo:'접힌 흰 종이가 각진 형태와 그림자를 만들고 있다.',altEn:'A folded white sheet forms angular shapes and shadows.',noteKo:'접는 방식과 빛의 방향에 따라 새로운 형태가 생긴다.',noteEn:'A fold and the direction of light give rise to another form.'},
 {id:'refraction',ko:'빛과 굴절',en:'Light and refraction',altKo:'투명한 유리 프리즘을 통과한 빛이 옅은 색으로 퍼진다.',altEn:'Light passes through a transparent glass prism into subtle colors.',noteKo:'같은 빛도 통과하는 매질에 따라 다른 모습으로 나타난다.',noteEn:'The same light takes on a different appearance through another medium.'},
 {id:'connection',ko:'실과 연결',en:'Thread and connection',altKo:'가느다란 검은 실이 밝은 바닥 위에서 교차하며 이어져 있다.',altEn:'A thin dark thread crosses and loops on a pale surface.',noteKo:'하나의 선이 서로 다른 지점을 연결한다.',noteEn:'One line connects different points.'},
 {id:'time',ko:'흔적과 시간',en:'Traces of time',altKo:'밝은 표면에 가느다란 균열이 가지처럼 뻗어 있다.',altEn:'Fine branching cracks extend across a pale surface.',noteKo:'시간은 눈에 보이지 않지만 흔적을 남긴다.',noteEn:'Time is unseen, yet it leaves traces.'},
 {id:'absence',ko:'존재와 부재',en:'Presence and absence',altKo:'빛과 그림자가 드리운 빈 방에 의자 하나가 놓여 있다.',altEn:'A single empty chair sits in a room of light and shadow.',noteKo:'비어 있는 자리는 무엇이 머물렀는지 생각하게 한다.',noteEn:'An empty place invites us to wonder what once occupied it.'}
];
const root=document.documentElement;
const dialog=document.getElementById('oopsChoice');
const gallery=document.getElementById('arcEntryPhotoGallery');
if(!dialog||!gallery)return;
const button=gallery.querySelector('button'),photo=gallery.querySelector('img'),caption=gallery.querySelector('figcaption'),title=caption.querySelector('strong'),note=caption.querySelector('span');

/* Approved ARC entrance motion. Keep the original rotating photo collection available. */
const originalFigure=photo.closest('figure');
let connectionFrame=null,connectionWrap=null,photoToggle=null,photoOpen=false;
const connectionDocument="<!doctype html><html lang=\"ko\"><head><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1\"><style>*{box-sizing:border-box}html,body{margin:0;background:white;overflow:hidden}#arc-living-play-solid.arc-entrance{padding:0}#arc-living-play-solid.arc-entrance .arc-art{padding:0}#arc-living-play-solid.arc-entrance .arc-caption{font-size:clamp(17px,4.2vw,23px);margin:-8px 0 0;color:#454852;font-weight:600;font-family:inherit}#arc-living-play-solid.arc-entrance .arc-replay{margin:24px auto 0;padding:8px 12px;min-height:36px;cursor:pointer}</style></head><body><div id=\"arc-living-play-solid\" class=\"arc-entrance\">\n  <section class=\"arc-art\" aria-label=\"ARC 살아 있는 연결\">\n    <div class=\"arc-stage\">\n      <canvas class=\"arc-canvas\" width=\"1440\" height=\"740\" role=\"img\" aria-label=\"여덟 색의 원들이 서로 끌어당기고 밀어내며 여러 형태를 만든 뒤 하나의 연결된 줄에 도달합니다.\"></canvas>\n      <div class=\"arc-touch\" aria-label=\"원 선택\" hidden></div>\n    </div>\n    <h2 class=\"arc-caption\">세상은 연결되어 있다.</h2>\n    <button class=\"arc-replay\" type=\"button\">다시 보기</button>\n  </section>\n</div>\n<style>\n#arc-living-play-solid{padding:12px;font-family:'Helvetica Neue',Arial,'Apple SD Gothic Neo','Noto Sans KR',sans-serif}\n#arc-living-play-solid [hidden]{display:none!important}\n#arc-living-play-solid .arc-art{background:#fff;color:#303238;text-align:center;padding:clamp(10px,4vw,36px) clamp(8px,4vw,36px) 18px}\n#arc-living-play-solid .arc-stage{position:relative;max-width:680px;width:100%;margin:auto;aspect-ratio:720/370}\n#arc-living-play-solid canvas{position:absolute;inset:0;display:block;width:100%;height:100%}\n#arc-living-play-solid .arc-caption{font-size:clamp(19px,4vw,32px);font-weight:500;letter-spacing:-.045em;line-height:1.45;margin:0 0 18px;transition:opacity .65s,transform .65s}\n#arc-living-play-solid .arc-caption.wait{opacity:0;transform:translateY(5px)}\n#arc-living-play-solid .arc-replay{margin:4px auto 0;background:none;border:none;color:#73767d;font:inherit;font-size:12px;padding:12px 16px;min-height:44px}\n#arc-living-play-solid .arc-touch{position:absolute;inset:33% 0 33%;display:block}\n#arc-living-play-solid .arc-touch button{position:absolute;top:0;height:100%;background:transparent;border:0;padding:0;min-width:0}\n#arc-living-play-solid .arc-touch button:focus-visible{outline:2px solid #50545a;outline-offset:1px;border-radius:50%}\n@media(prefers-reduced-motion:reduce){#arc-living-play-solid .arc-caption{transition:none}}\n</style>\n<script>\n(()=>{\n  const root=document.getElementById('arc-living-play-solid');if(!root)return;\n  const canvas=root.querySelector('canvas'),ctx=canvas.getContext('2d');if(!ctx)return;\n  const touch=root.querySelector('.arc-touch'),caption=root.querySelector('.arc-caption'),replay=root.querySelector('.arc-replay');\n  const colors=['#4C82E8','#44C5A3','#B6E442','#F9E35C','#F59B5E','#FF8192','#9183DF','#8FC6E8'];\n  const radii=[59,48,55,47,52,47,59,50];\n  const names=['학문과 지식','생활과 인간 활동','문화와 예술','사물과 서비스','산업과 경제활동','세계와 여행','자연과 환경','사회와 제도'];\n  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;\n  const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),ease=x=>{x=clamp(x);return x*x*(3-2*x)},lerp=(a,b,t)=>a+(b-a)*t;\n  const mix=(a,b)=>'#'+[1,3,5].map(i=>Math.round((parseInt(a.slice(i,i+2),16)+parseInt(b.slice(i,i+2),16))/2).toString(16).padStart(2,'0')).join('');\n  const centers=[radii[0]];\n  for(let i=1;i<radii.length;i++)centers.push(centers[i-1]+(radii[i-1]+radii[i])*.69);\n  const shift=(720-centers.at(-1)-radii.at(-1))/2;\n  const goal=i=>({x:centers[i]+shift,y:185});\n  const intro=3.2,total=11.5,step=1/120;\n  let balls=[],pulse=[],raf=0,start=0,clock=0,done=false,last=0,seed=0,settle=null;\n  function rng(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;}\n  function reset(){seed=(Date.now()>>>0)||1;balls=colors.map((c,i)=>({i,c,x:85+i*78+(rng()-.5)*24,y:-radii[i],vx:(rng()-.5)*48,vy:0,r:radii[i]*.76,alpha:0}));pulse=Array(8).fill(-Infinity);settle=null;clock=0;}\n  function energy(t){return ease((t-intro)/.5)*(1-ease((t-9.3)/1.0));}\n  function update(time){\n    if(time<intro){\n      balls.forEach((b,i)=>{\n        const age=time-i*.17;if(age<0)return;\n        b.alpha=ease(age/.16);\n        b.r=radii[i]*(.76+.16*ease(age/.7));\n        b.vy+=980*step;b.vx*=Math.exp(-.42*step);\n        b.x+=b.vx*step;b.y+=b.vy*step;\n        const floor=309-b.r;\n        if(b.y>floor){b.y=floor;b.vy=-Math.abs(b.vy)*.68;if(Math.abs(b.vy)<42)b.vy=0;}\n        if(b.x<b.r+8){b.x=b.r+8;b.vx=Math.abs(b.vx)*.7;}\n        if(b.x>712-b.r){b.x=712-b.r;b.vx=-Math.abs(b.vx)*.7;}\n      });\n      return;\n    }\n    const t=time-intro;\n    const f=balls.map(()=>[0,0]),active=balls.map(()=>true);\n    const swirl=ease((t-1.05)/.65)*(1-ease((t-3.6)/.8));\n    balls.forEach((b,i)=>{if(!active[i])return;const dx=b.x-360,dy=b.y-185,d=Math.hypot(dx,dy)||1;\n      const gather=ease(t/.65);f[i][0]+=-dx*1.35*gather;f[i][1]+=-dy*1.5*gather;\n      const ring=115,rad=(ring-d)*6*swirl;f[i][0]+=dx/d*rad-dy/d*310*swirl;f[i][1]+=dy/d*rad+dx/d*310*swirl;\n      f[i][0]+=Math.sin(t*2.1+i*1.6)*55;f[i][1]+=Math.cos(t*1.9+i*.8)*44;\n      // Brief counter-rotating pairs: a local orbit within the collective motion.\n      const duet=ease((t-1.9)/.5)*(1-ease((t-3.2)/.55));\n      const pair=Math.floor(i/2),phase=pair*Math.PI/2+(t-2.1)*.75;\n      const cx=360+125*Math.cos(phase),cy=185+80*Math.sin(phase);\n      const angle=phase+(i%2)*Math.PI+(t-2.1)*(pair%2? -2.6:2.6);\n      const tx=cx+34*Math.cos(angle),ty=cy+34*Math.sin(angle);\n      f[i][0]+=(tx-b.x)*10*duet;f[i][1]+=(ty-b.y)*10*duet;\n      // The ring expands and contracts twice, with individual size changes.\n      const bloom=ease((t-3.4)/.55)*(1-ease((t-5.8)/.55));\n      const petal=115+38*Math.sin((t-3.6)*4.1);\n      const phi=i*Math.PI/4+(t-3.6)*.45;\n      f[i][0]+=(360+petal*Math.cos(phi)-b.x)*14*bloom;\n      f[i][1]+=(185+petal*.73*Math.sin(phi)-b.y)*14*bloom;\n      const g=goal(i),align=ease((t-6.0)/.9);f[i][0]+=(g.x-b.x)*13*align;f[i][1]+=(g.y-b.y)*16*align;\n      if(b.x<65)f[i][0]+=(65-b.x)*30;if(b.x>655)f[i][0]+=(655-b.x)*30;\n      if(b.y<62)f[i][1]+=(62-b.y)*30;if(b.y>308)f[i][1]+=(308-b.y)*30;\n    });\n    for(let i=0;i<8;i++)for(let j=i+1;j<8;j++){\n      if(!active[i]||!active[j])continue;const a=balls[i],b=balls[j],dx=b.x-a.x,dy=b.y-a.y,d=Math.max(1,Math.hypot(dx,dy));\n      const attraction=d>76?Math.min(120,(d-76)*1.7):-(76-d)*15;\n      const k=attraction*(1-ease((t-5.3)/.9));f[i][0]+=dx/d*k;f[i][1]+=dy/d*k;f[j][0]-=dx/d*k;f[j][1]-=dy/d*k;\n    }\n    balls.forEach((b,i)=>{if(!active[i])return;const damping=2.0+4.1*ease((t-6.0)/.65);b.vx=(b.vx+f[i][0]*step)*Math.exp(-damping*step);b.vy=(b.vy+f[i][1]*step)*Math.exp(-damping*step);b.x+=b.vx*step;b.y+=b.vy*step;const swell=ease((t-3.4)/.5)*(1-ease((t-5.8)/.55));\n      b.r=radii[i]*(lerp(.92,1,ease(t/.7))+.20*swell*Math.sin((t-3.45)*4.5-i*.72));b.alpha=1;});\n    if(t>=7.15&&!settle)settle=balls.map(b=>({x:b.x,y:b.y,r:b.r}));\n    if(settle){const k=ease((t-7.15)/1.15);balls.forEach((b,i)=>{const g=goal(i);b.x=lerp(settle[i].x,g.x,k);b.y=lerp(settle[i].y,g.y,k)+17*Math.sin(Math.PI*k)*Math.sin(i*.85-k*4.5);b.r=lerp(settle[i].r,radii[i],k);b.alpha=1;});}\n  }\n  function disc(b){ctx.beginPath();ctx.arc(b.x,b.y,b.r,0,2*Math.PI);}\n  function draw(t,now){ctx.setTransform(2,0,0,2,0,0);ctx.clearRect(0,0,720,370);const e=energy(t);\n    const display=balls.map(b=>({...b}));\n    if(t>intro&&t<10.35){\n      for(let i=0;i<8;i++)for(let j=i+1;j<8;j++){const a=balls[i],b=balls[j],d=Math.hypot(a.x-b.x,a.y-b.y);if(d>78&&d<155&&a.alpha&&b.alpha){ctx.globalAlpha=(1-d/155)*.30*e;ctx.strokeStyle=mix(a.c,b.c);ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke();}}\n    }\n    display.forEach((b,i)=>{const age=(now-pulse[i])/850;if(done&&age>=0&&age<1){b.r+=reduced?0:3.8*Math.sin(Math.PI*clamp(age*1.3));const r=b.r+21*ease(age);const g=ctx.createRadialGradient(b.x,b.y,b.r-2,b.x,b.y,Math.max(b.r+1,r));g.addColorStop(0,b.c+'00');g.addColorStop(.45,b.c+'56');g.addColorStop(1,b.c+'00');ctx.globalAlpha=1-age;ctx.fillStyle=g;ctx.beginPath();ctx.arc(b.x,b.y,Math.max(b.r+1,r),0,2*Math.PI);ctx.fill();}});\n    display.forEach(b=>{ctx.globalAlpha=b.alpha;ctx.fillStyle=b.c;disc(b);ctx.fill()});\n    for(let i=0;i<8;i++)for(let j=i+1;j<8;j++){const a=display[i],b=display[j];if(a.alpha<=0||b.alpha<=0||Math.hypot(a.x-b.x,a.y-b.y)>=a.r+b.r)continue;ctx.save();ctx.globalAlpha=Math.min(a.alpha,b.alpha);disc(a);ctx.clip();ctx.fillStyle=mix(a.c,b.c);disc(b);ctx.fill();ctx.restore();}\n    ctx.globalAlpha=1;\n  }\n  function finish(){balls.forEach((b,i)=>{Object.assign(b,goal(i),{r:radii[i],alpha:1});});done=true;caption.classList.remove('wait');touch.hidden=false;replay.style.visibility='visible';}\n  function frame(now){let t=reduced?total:Math.min(total,(now-start)/1000);while(clock+step<=t&&!done){clock+=step;update(clock);}if(t>=total&&!done)finish();draw(t,now);if(!done||pulse.some(p=>now-p<850))raf=requestAnimationFrame(frame);else raf=0;}\n  function play(){if(raf)cancelAnimationFrame(raf);reset();done=false;touch.hidden=true;replay.style.visibility='hidden';caption.classList.add('wait');start=performance.now();frame(start);}\n  names.forEach((n,i)=>{const b=document.createElement('button');b.type='button';b.className='cursor-interaction';const x=goal(i).x,left=i?(goal(i-1).x+x)/2:x-radii[i],right=i<7?(x+goal(i+1).x)/2:x+radii[i];b.style.left=(left/720*100)+'%';b.style.width=((right-left)/720*100)+'%';b.setAttribute('aria-label',n+' 빛 효과');b.addEventListener('click',()=>{if(!done)return;pulse[i]=performance.now();if(!raf)raf=requestAnimationFrame(frame);});touch.appendChild(b);});\n  replay.addEventListener('click',play);play();\n})();\n</script>\n<script>window.addEventListener('message',function(e){if(e.source!==parent||!e.data||e.data.type!=='arc-entry-language')return;const en=e.data.language==='en';document.documentElement.lang=en?'en':'ko';document.querySelector('.arc-caption').textContent=en?'The world is connected.':'세상은 연결되어 있다.';document.querySelector('.arc-replay').textContent=en?'Replay':'다시 보기';const names=en?['Learning and knowledge','Life and human activity','Culture and art','Objects and services','Industry and economy','World and travel','Nature and environment','Society and institutions']:['학문과 지식','생활과 인간 활동','문화와 예술','사물과 서비스','산업과 경제활동','세계와 여행','자연과 환경','사회와 제도'];document.querySelectorAll('.arc-touch button').forEach((b,i)=>b.setAttribute('aria-label',names[i]+(en?' light effect':' 빛 효과')));});</script></body></html>";
function syncConnectionLanguage(){
 if(!connectionFrame)return;
 const en=dialog.dataset.entryLang==='en';
 if(photoToggle)photoToggle.textContent=en?(photoOpen?'Hide photos':'View photos'):(photoOpen?'사진 닫기':'사진 보기');
 connectionFrame.title=en?'The world is connected':'세상은 연결되어 있다';
 connectionFrame.contentWindow?.postMessage({type:'arc-entry-language',language:en?'en':'ko'},'*');
}
function mountConnection(){
 if(connectionFrame)return;
 connectionWrap=document.createElement('div');
 connectionWrap.id='arcEntryConnection';
 connectionWrap.style.cssText='width:var(--arc-entry-frame,420px);max-width:100%;margin:0 auto;text-align:center;box-sizing:border-box';
 connectionFrame=document.createElement('iframe');
 connectionFrame.setAttribute('sandbox','allow-scripts');
 connectionFrame.setAttribute('title','세상은 연결되어 있다');
 connectionFrame.style.cssText='display:block;width:100%;height:310px;border:0;background:#fff;overflow:hidden';
 connectionFrame.srcdoc=connectionDocument;
 connectionFrame.addEventListener('load',syncConnectionLanguage);
 photoToggle=document.createElement('button');
 photoToggle.type='button';
 photoToggle.setAttribute('aria-controls','arcEntryOriginalPhoto');
 photoToggle.setAttribute('aria-expanded','false');
 photoToggle.style.cssText='background:none;border:0;color:#777;font:inherit;font-size:12px;line-height:1.3;padding:5px 12px 10px;min-height:32px;cursor:pointer';
 originalFigure.id='arcEntryOriginalPhoto';
 originalFigure.style.setProperty('display','none','important');
 photoToggle.addEventListener('click',e=>{
  e.stopPropagation();
  photoOpen=!photoOpen;
  if(photoOpen)originalFigure.style.removeProperty('display');else originalFigure.style.setProperty('display','none','important');
  photoToggle.setAttribute('aria-expanded',String(photoOpen));
  syncConnectionLanguage();scheduleAlignment();
 });
 connectionWrap.append(connectionFrame);
 gallery.insertBefore(connectionWrap,originalFigure);
 function sizeFrame(){const w=connectionWrap.getBoundingClientRect().width;if(w>0)connectionFrame.style.height=Math.ceil(w*370/720+108)+'px';}
 if(typeof ResizeObserver==='function')new ResizeObserver(sizeFrame).observe(connectionWrap);
 sizeFrame();syncConnectionLanguage();
}

const key='arc-entry-gallery-last-v1';
let selected=null;
function choose(){
 let index=0;
 try{const raw=localStorage.getItem(key),last=raw===null?-1:Number(raw);index=Number.isInteger(last)&&last>=0&&last<works.length?(last+1)%works.length:0;localStorage.setItem(key,String(index))}
 catch{try{const raw=sessionStorage.getItem(key),last=raw===null?-1:Number(raw);index=Number.isInteger(last)&&last>=0&&last<works.length?(last+1)%works.length:0;sessionStorage.setItem(key,String(index))}catch{index=0}}
 return works[index];
}
function language(){
 if(!selected)return;
 const en=dialog.dataset.entryLang==='en';
 gallery.setAttribute('aria-label',en?'Photo collection':'사진 작품 컬렉션');
 photo.alt=en?selected.altEn:selected.altKo;
 title.textContent=en?selected.en:selected.ko;
 note.textContent=en?selected.noteEn:selected.noteKo;
 button.setAttribute('aria-label',en?(caption.hidden?'View artwork information':'Hide artwork information'):(caption.hidden?'작품 설명 열기':'작품 설명 닫기'));
}

/* Balance the visible artwork itself between the two text baselines, not the
   invisible touch-target padding. Keep the surrounding grid's total height. */
let alignmentFrame=0;
function scheduleAlignment(){
 if(alignmentFrame)return;
 alignmentFrame=requestAnimationFrame(()=>{alignmentFrame=0;alignArtwork();});
}
function alignArtwork(){
 const folded=dialog.querySelector('.founder-letter-slot.founder-closed');
 const letter=folded?.querySelector('.founder-letter-reopen span');
 const project=dialog.querySelector('.oops-choice-options > .arc-entry-section-label');
 if(!dialog.open||dialog.dataset.theme!=='white'||!caption.hidden||!letter||!project||!root.classList.contains('arc-choice-entry')||root.classList.contains('arc-gallery-study')||root.classList.contains('arc-refined-study')){
  gallery.style.removeProperty('--arc-gallery-y');return;
 }
 const a=letter.getBoundingClientRect(),b=project.getBoundingClientRect(),p=(connectionFrame||photo).getBoundingClientRect();
 if(!a.height||!b.height||!p.height)return;
 const current=parseFloat(gallery.style.getPropertyValue('--arc-gallery-y'))||0;
 const midpoint=(a.top+a.bottom+b.top+b.bottom)/4;
 const next=Math.max(-18,Math.min(18,current+midpoint-(p.top+p.bottom)/2));
 if(Math.abs(next-current)>0.15)gallery.style.setProperty('--arc-gallery-y',next.toFixed(2)+'px');
}

function mount(){
 const white=dialog.open&&dialog.dataset.theme==='white'&&root.classList.contains('arc-choice-entry')&&!root.classList.contains('arc-gallery-study')&&!root.classList.contains('arc-refined-study');
 if(!white)return;
 mountConnection();
 if(!selected){selected=choose();photo.src='./assets/gallery/'+selected.id+'.webp';gallery.dataset.work=selected.id}
 language();
 syncConnectionLanguage();
 scheduleAlignment();
}
button.addEventListener('click',()=>{if(!selected)return;caption.hidden=!caption.hidden;button.setAttribute('aria-expanded',String(!caption.hidden));language();scheduleAlignment()});
new MutationObserver(mount).observe(dialog,{attributes:true,attributeFilter:['open','data-theme','data-entry-lang']});
new MutationObserver(mount).observe(root,{attributes:true,attributeFilter:['class']});
const layout=dialog.querySelector('.choice-layout');
const options=dialog.querySelector('.oops-choice-options');
const letterSlot=dialog.querySelector('.founder-letter-slot');
if(typeof ResizeObserver==='function'){
 const ro=new ResizeObserver(scheduleAlignment);
 [layout,options,gallery,photo,letterSlot].filter(Boolean).forEach(e=>ro.observe(e));
}
if(options)new MutationObserver(scheduleAlignment).observe(options,{childList:true});
if(letterSlot)new MutationObserver(scheduleAlignment).observe(letterSlot,{attributes:true,attributeFilter:['class']});
window.addEventListener('resize',scheduleAlignment,{passive:true});
photo.addEventListener('load',scheduleAlignment);
if(document.fonts?.ready)document.fonts.ready.then(scheduleAlignment);
mount();
})();
