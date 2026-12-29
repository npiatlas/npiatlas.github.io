(()=>{
'use strict';
const dialog=document.getElementById('oopsChoice'), layout=dialog?.querySelector('.choice-layout');
if(!layout||!document.documentElement.classList.contains('arc-choice-entry')||new URLSearchParams(location.search).has('projectsPreview')||document.documentElement.matches('.arc-gallery-study,.arc-refined-study'))return;
const slot=document.createElement('section');slot.className='founder-letter-slot';slot.setAttribute('aria-label','이곳을 만든 사람이 건네는 편지');
const star='<svg class="founder-star" viewBox="0 0 40 40" aria-hidden="true"><path d="M19 3L20 35M4 12L35 29M7 33L33 5M4 24L37 15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
const smile='<svg class="founder-witty-face" viewBox="0 0 30 28" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><g class="founder-witty-head"><circle cx="12" cy="14" r="10.5"/><g class="founder-witty-eyes"><path d="M8 10.5v2m8-2v2"/></g><path d="M7.5 16.5q4.5 6 9 0"/></g><path class="founder-witty-sweat" d="M25 3c-1.2 2-3 4.1-3 5.7a3 3 0 0 0 6 0C28 7.1 26.2 5 25 3Z" fill="#a9d9ed" stroke-width="1"/></svg>';
const copy={
ko:{title:'이곳을 만든 사람이 건네는 편지',close:'편지 접기',reopen:'편지 읽기',sign:'이곳을 만들어가는 사람으로부터.',paragraphs:[
'한 사람의 지적 허영심에서 시작되었으나, 조금씩 쓸모 있는 공간이 되어가는 중입니다.&nbsp;'+smile,
'역설적이게도, 이곳은 화면 너머의 경험을 지향하는 공간입니다.',
'디지털의 가능성과 한계를 탐구하는 동시에 우리가 직접 보고, 듣고, 만지고, 느끼는 경험의 가치를 중요하게 생각합니다.',
'이곳을 둘러보다 문득 붓을 들어보고 싶어지거나, 가까운 박물관에 가보고 싶어졌으면 좋겠습니다.',
'미뤄두었던 방을 정리하고, 자신의 몸과 마음을 돌보고, 삶의 크고 작은 일들을 하나씩 살펴보는 계기가 되었으면 좋겠습니다. 잊고 지냈던 누군가에게 안부를 전하거나 소중한 사람과 함께 시간을 보낼 수 있다면 더욱 기쁠 것 같습니다.',
'때로는 무언가를 시작할 힘조차 없는 날이 있습니다. 그런 날에는 그저 이곳을 천천히 둘러보는 것만으로도 충분합니다. <span class="founder-trail"><i class="founder-lime-dot" aria-hidden="true"></i>작은 호기심 하나가 일상의 작은 움직임</span>으로 이어질 수 있기를 바랍니다.',
'이곳에 오래 머무르는 것보다 이곳에서 발견한 무언가를 가지고 각자의 삶으로 돌아가는 일이 더 중요하다고 생각합니다.',
'화면에서의 발견이 <span class="founder-highlight">화면 너머의 경험</span>으로 이어지기를.']},
en:{title:'A letter from the person who made this place',close:'Fold letter',reopen:'Read the letter',sign:'From the person still making this place.',paragraphs:[
'What began with one person’s intellectual vanity is gradually becoming a place of genuine usefulness.&nbsp;'+smile,
'Paradoxically, this is a place for experiences beyond the screen.',
'We explore the possibilities and limits of the digital world, while valuing what we can see, hear, touch and feel firsthand.',
'May a moment here inspire you to pick up a brush or visit a nearby museum.',
'May it inspire you to tidy the room you have been putting off, take care of your body and mind, and look at the small and large things in your life one by one. It would make me even happier if you reached out to someone you have lost touch with, or spent time with someone dear to you.',
'Some days it is hard to begin anything at all. On those days, simply exploring this place at your own pace is enough. May <span class="founder-trail"><i class="founder-lime-dot" aria-hidden="true"></i>a little curiosity lead to a small movement</span> in daily life.',
'What matters more than staying here for a long time is taking what you discover here back into your own life.',
'May a discovery on the screen lead to <span class="founder-highlight">an experience beyond it</span>.']}};
slot.innerHTML='<div class="founder-letter-fold" id="founder-letter-fold"><div class="founder-letter-clip"><article class="founder-paper"><div class="founder-paper-top" aria-hidden="true"></div><div class="founder-letter-ink"><div class="founder-letter-heading"><h2>'+star+'<span></span></h2><div class="founder-letter-lang" role="group" aria-label="Language"><button type="button" data-letter-lang="ko" lang="ko" aria-label="한국어">KO</button><span aria-hidden="true">/</span><button type="button" data-letter-lang="en" lang="en" aria-label="English">EN</button></div></div><div class="founder-letter-body"></div><p class="founder-sign"></p><button class="founder-letter-close" type="button"></button></div><div class="founder-paper-end" aria-hidden="true"></div></article></div></div><button class="founder-letter-reopen" type="button" aria-controls="founder-letter-fold" aria-expanded="true" hidden>'+star+'<span></span></button>';
layout.prepend(slot);dialog.classList.add('has-founder-letter');
const fold=slot.querySelector('.founder-letter-fold'),close=slot.querySelector('.founder-letter-close'),reopen=slot.querySelector('.founder-letter-reopen');
let lastLang='';
function language(){const lang=(dialog.dataset.entryLang||document.documentElement.lang)==='en'?'en':'ko';if(lastLang===lang)return;lastLang=lang;slot.querySelectorAll('[data-letter-lang]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.letterLang===lang)));const c=copy[lang];slot.setAttribute('aria-label',c.title);slot.querySelector('h2 span').textContent=c.title;slot.querySelector('.founder-letter-body').innerHTML=c.paragraphs.map(t=>'<p>'+t+'</p>').join('');slot.querySelector('.founder-sign').textContent=c.sign;close.textContent=c.close;reopen.querySelector('span').textContent=c.reopen;}
function animate(){slot.classList.remove('founder-animate');void slot.offsetWidth;slot.classList.add('founder-animate')}
function setOpen(value,moveFocus=true){slot.classList.toggle('founder-closed',!value);fold.inert=!value;fold.setAttribute('aria-hidden',String(!value));reopen.setAttribute('aria-expanded',String(value));if(value){reopen.hidden=true;animate();if(moveFocus)close.focus({preventScroll:true})}else{reopen.hidden=false;slot.classList.remove('founder-animate');if(moveFocus)reopen.focus({preventScroll:true});}}
slot.querySelectorAll('[data-letter-lang]').forEach(b=>b.addEventListener('click',()=>{const code=b.dataset.letterLang;const globalButton=dialog.querySelector('.entry-lang button[data-lang="'+code+'"]');if(globalButton){globalButton.click()}else{dialog.dataset.entryLang=code;try{localStorage.setItem('oops-lang',code)}catch{}language()}}));
close.addEventListener('click',()=>setOpen(false));reopen.addEventListener('click',()=>setOpen(true));
new MutationObserver(language).observe(dialog,{attributes:true,attributeFilter:['data-entry-lang']});
language();setOpen(false,false);
})();
