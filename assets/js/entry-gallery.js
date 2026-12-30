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
const button=gallery.querySelector('button'),photo=gallery.querySelector('img'),caption=gallery.querySelector('figcaption'),title=caption.querySelector('strong'),note=caption.querySelector('span'),credit=caption.querySelector('small');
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
 credit.textContent=en?'ARC collection · AI-generated photographic artwork':'ARC 컬렉션 · AI 생성 사진 작품';
 button.setAttribute('aria-label',en?(caption.hidden?'View artwork information':'Hide artwork information'):(caption.hidden?'작품 설명 열기':'작품 설명 닫기'));
}
function mount(){
 const white=dialog.open&&dialog.dataset.theme==='white'&&root.classList.contains('arc-choice-entry')&&!root.classList.contains('arc-gallery-study')&&!root.classList.contains('arc-refined-study');
 if(!white)return;
 if(!selected){selected=choose();photo.src='./assets/gallery/'+selected.id+'.webp';gallery.dataset.work=selected.id}
 language();
}
button.addEventListener('click',()=>{if(!selected)return;caption.hidden=!caption.hidden;button.setAttribute('aria-expanded',String(!caption.hidden));language()});
new MutationObserver(mount).observe(dialog,{attributes:true,attributeFilter:['open','data-theme','data-entry-lang']});
new MutationObserver(mount).observe(root,{attributes:true,attributeFilter:['class']});
mount();
})();
