(()=>{
'use strict';
const data=[
['지지체 · 종이','Supports · paper',[
['종이 종류','Paper types',['수채화지','드로잉지','스케치지','한지','크라프트지','트레이싱지','판화지','색지','골판지','신문지','수제 종이'],['Watercolor','Drawing','Sketch','Hanji','Kraft','Tracing','Printmaking','Colored paper','Corrugated board','Newsprint','Handmade paper']],
['표면','Surface',['세목 · 열압착','중목 · 냉압착','황목 · 거친 표면','엠보싱','코팅','비코팅'],['Smooth / hot pressed','Medium / cold pressed','Rough','Embossed','Coated','Uncoated']],
['규격·형태','Format & shape',['A계열','B계열','엽서','정사각형','원형','비정형','사용자 지정'],['A series','B series','Postcard','Square','Round','Irregular','Custom']],
['속성','Properties',['평량(g/m²)','두께','섬유 구성','흡수성','거칠기','투명도','색상','건조·습윤·포화'],['Basis weight','Thickness','Fiber','Absorption','Roughness','Transparency','Color','Dry / damp / saturated']]]],
['지지체 · 기타','Other supports',[
['유연한 지지체','Flexible',['면천','린넨','캔버스','펠트','실크','가죽'],['Cotton','Linen','Canvas','Felt','Silk','Leather']],
['단단한 지지체','Rigid',['목재','합판','유리','금속','석재','도자기','플라스틱','벽면'],['Wood','Plywood','Glass','Metal','Stone','Ceramic','Plastic','Wall']],
['전처리','Preparation',['밑칠','프라이머','연마','코팅','물 적시기'],['Ground','Primer','Sanding','Coating','Wetting']]]],
['붓 · 표현 도구','Brushes · mark making',[
['모질','Bristles',['천연모','인조모','혼합모'],['Natural','Synthetic','Mixed']],
['형태','Shape',['둥근붓','평붓','세필붓','팬붓','필버트','사선붓','맙 브러시','수채화 워터브러시'],['Round','Flat','Detail','Fan','Filbert','Angled','Mop','Water brush']],
['크기·속성','Size & properties',['호수','폭','모 길이','탄력','보수력','모의 밀도','압력 반응'],['Size number','Width','Hair length','Spring','Water capacity','Density','Pressure response']],
['다른 도구','Other tools',['펜','연필','색연필','목탄','파스텔','스펀지','롤러','팔레트 나이프','스탬프','손가락'],['Pen','Pencil','Colored pencil','Charcoal','Pastel','Sponge','Roller','Palette knife','Stamp','Finger']]]],
['물감 · 색소','Paint · pigment',[
['물감 종류','Paint type',['수채화','과슈','유화','아크릴','템페라','동양화 물감','먹','잉크'],['Watercolor','Gouache','Oil','Acrylic','Tempera','East Asian painting colors','Ink stick','Ink']],
['건식 색채','Dry color',['파스텔','유성 파스텔','색연필','분필','목탄','흑연'],['Pastel','Oil pastel','Colored pencil','Chalk','Charcoal','Graphite']],
['구성','Composition',['안료','염료','바인더','용제','첨가제','농도','색상'],['Pigment','Dye','Binder','Solvent','Additive','Concentration','Color']],
['물성','Behavior',['투명도','점도','착색력','입자 크기','건조 속도','내광성','색소 침착','재습윤'],['Transparency','Viscosity','Tinting strength','Particle size','Drying rate','Lightfastness','Granulation','Rewetting']]]],
['조형 · 섬유','Sculpture · fibers',[
['조형 재료','Modeling',['점토','도예토','종이 점토','석고','왁스','슬라임','수지','모래'],['Clay','Ceramic clay','Paper clay','Plaster','Wax','Slime','Resin','Sand']],
['섬유 재료','Fibers',['실','끈','천','양모','면','마','직조 재료'],['Thread','Cord','Cloth','Wool','Cotton','Hemp','Weaving materials']],
['구조 재료','Structural',['목재','금속','철사','플라스틱','종이판','자연물'],['Wood','Metal','Wire','Plastic','Paperboard','Natural objects']]]],
['보조 재료 · 가공','Media · fabrication',[
['보조재','Media',['물','미디엄','접착제','바니시','마스킹액','혼합제'],['Water','Medium','Adhesive','Varnish','Masking fluid','Mixing medium']],
['가공 도구','Fabrication tools',['가위','조각도','바늘','압착 도구','판화 도구','직조 도구'],['Scissors','Carving tool','Needle','Press','Printmaking tools','Weaving tools']],
['기법','Techniques',['겹치기','번짐','혼합','찍기','긁기','절단','접기','찢기','구기기','붙이기','직조','매듭'],['Layering','Bleeding','Mixing','Stamping','Scratching','Cutting','Folding','Tearing','Crumpling','Collage','Weaving','Knotting']]]],
['물성 · 환경 · 시간','Properties · environment · time',[
['물성','Properties',['질감','점도','탄성','무게','장력','마찰','흡수','투명·반투명·불투명'],['Texture','Viscosity','Elasticity','Weight','Tension','Friction','Absorption','Transparency']],
['환경·동작','Environment & movement',['수분','온도','습도','조명','바람','기울기·중력','압력','속도','각도'],['Water','Temperature','Humidity','Light','Air','Tilt / gravity','Pressure','Speed','Angle']],
['변화','Changes',['건조','경화','수축','퇴색','변색','산화','용해','응고','고체·액체·분말·반죽'],['Drying','Curing','Shrinkage','Fading','Color change','Oxidation','Dissolution','Coagulation','Solid / liquid / powder / paste']]]],
['경험 · 활용 · 보존','Experience · use · stewardship',[
['경험','Experience',['감각','촉각','온도','무게','소리','냄새','감정','좋은 기억','좋지 않은 기억','자유로운 표현'],['Senses','Touch','Temperature','Weight','Sound','Smell','Emotion','Positive memories','Difficult memories','Free expression']],
['활용','Use',['놀이','창작','교육','접근성','미술치료 매체 탐구','활동별 적합성','디지털·실물 비교'],['Play','Creation','Learning','Accessibility','Art therapy media exploration','Activity fit','Digital / physical comparison']],
['맥락·보존','Context & stewardship',['역사·문화','전통 공예','보관','노화','손상·복원','안전성','재활용·지속가능성'],['History & culture','Traditional craft','Storage','Aging','Damage / restoration','Safety','Recycling / sustainability']]]]
];
const combos=[
['한지','수채물감','둥근붓','섬유를 따라 번지는 색','Hanji','Watercolor','Round brush','Color spreading through fibers'],
['한지','먹','스펀지','불규칙한 농담과 번짐','Hanji','Ink','Sponge','Irregular gradients and spreading'],
['황목지','파스텔','손가락','요철에 남는 색소','Rough paper','Pastel','Finger','Pigment on uneven texture'],
['크라프트지','흰색 과슈','평붓','밝은 색과 갈색 바탕의 대비','Kraft paper','White gouache','Flat brush','Light on brown ground'],
['트레이싱지','색연필','색연필','반투명한 색의 중첩','Tracing paper','Colored pencil','Colored pencil','Translucent layering'],
['천','아크릴','팔레트 나이프','직조 질감과 두꺼운 색층','Cloth','Acrylic','Palette knife','Weave with thick color'],
['점토','색소','조각 도구','색과 입체 표면','Clay','Pigment','Modeling tool','Color and sculptural surface'],
['종이','실','바늘','평면과 섬유의 결합','Paper','Thread','Needle','Stitching a planar surface'],
['냉압착지','수채물감','평붓','붓 폭에 따라 달라지는 색 면','Cold-pressed paper','Watercolor','Flat brush','Broad washes'],
['캔버스','아크릴','스펀지','점과 불규칙한 질감','Canvas','Acrylic','Sponge','Stipple and irregular texture'],
['마른 종이','수채물감','세필붓','세밀한 선과 경계','Dry paper','Watercolor','Detail brush','Fine marks and edges'],
['젖은 종이','수채물감','둥근붓','넓고 부드러운 번짐','Wet paper','Watercolor','Round brush','Wide soft spreading']
];
const q=s=>document.querySelector(s),el=(tag,c,t)=>{let e=document.createElement(tag);if(c)e.className=c;if(t!==undefined)e.textContent=t;return e};
let lang='ko',zoom=1,selected=[-1,-1,-1];try{lang=localStorage.getItem('oops-lang')==='en'?'en':'ko'}catch{}
const en=()=>lang==='en',tr=(a,b)=>en()?b:a;
const port=q('#atlas-viewport'),board=q('#atlas-board'),sizer=q('#atlas-sizer');
function resize(){board.style.transform='scale('+zoom+')';sizer.style.width=board.offsetWidth*zoom+'px';sizer.style.height=board.offsetHeight*zoom+'px';q('#zoom-value').textContent=Math.round(zoom*100)+'%'}
function setZoom(n){zoom=Math.max(.5,Math.min(1.65,n));resize()}
const button=(t,click,cls='map-node')=>{let b=el('button',cls,t);b.type='button';b.onclick=click;return b};
function select(gi,si=-1,li=-1){selected=[gi,si,li];draw();if(gi>=0){const group=data[gi],sub=group[2][si],leaf=sub?.[en()?3:2][li];q('#atlas-selection').textContent=[tr(group[0],group[1]),sub&&tr(sub[0],sub[1]),leaf].filter(Boolean).join(' / ');q('#atlas-detail').hidden=false;q('#atlas-description').textContent=tr('이 항목의 물성, 구현 가능성, 실제 매체와의 차이, 어울리는 조합과 개인 경험을 탐구합니다. 세부 실험 데이터는 아직 수집 전입니다.','Explore properties, digital behavior, differences from physical materials, combinations and individual experience. Detailed experimental data has not been collected yet.')}else q('#atlas-detail').hidden=true}
function draw(){board.replaceChildren();const trunk=el('div','map-trunk');trunk.append(button('MATERIAL',()=>select(-1),'map-root'));const branches=el('div','map-branches');data.forEach((g,gi)=>{const row=el('div','map-branch');const b=button(tr(g[0],g[1]),()=>select(selected[0]===gi?-1:gi));b.setAttribute('aria-expanded',String(selected[0]===gi));row.append(b);const subcol=el('div','map-subgroups');g[2].forEach((s,si)=>{const sub=el('div','map-subgroup');const sb=button(tr(s[0],s[1]),()=>select(gi,selected[0]===gi&&selected[1]===si?-1:si));sb.setAttribute('aria-expanded',String(selected[0]===gi&&selected[1]===si));sub.append(sb);if(selected[0]===gi&&selected[1]===si){const leaves=el('div','map-leaves');s[en()?3:2].forEach((leaf,li)=>{const lb=button(leaf,()=>select(gi,si,li),'map-leaf');lb.setAttribute('aria-pressed',String(selected[2]===li));leaves.append(lb)});sub.append(leaves)}subcol.append(sub)});if(selected[0]===gi)row.append(subcol);branches.append(row)});board.append(trunk,branches);resize()}
function table(){let term=q('#combo-search').value.trim().toLowerCase();let rows=combos.filter(c=>c.join(' ').toLowerCase().includes(term));q('#combo-body').replaceChildren(...rows.map(c=>{let row=el('tr');c.slice(en()?4:0,en()?8:4).forEach(t=>row.append(el('td','',t)));return row}));q('#combo-count').textContent=tr('실험 후보 '+rows.length+'개',''+rows.length+' experiment candidates');}
q('#zoom-in').onclick=()=>setZoom(zoom+.15);q('#zoom-out').onclick=()=>setZoom(zoom-.15);q('#zoom-reset').onclick=()=>{setZoom(1);port.scrollTo(0,0)};
q('#map-wide').onclick=async()=>{try{if(document.fullscreenElement){await document.exitFullscreen();return}if(port.parentElement.requestFullscreen){await port.parentElement.requestFullscreen();try{await screen.orientation.lock('landscape')}catch{}}}catch{}};
q('#combo-search').oninput=table;q('#atlas-search').onchange=e=>{const term=e.target.value.trim().toLowerCase();if(!term)return;for(let gi=0;gi<data.length;gi++){let g=data[gi];for(let si=0;si<g[2].length;si++){let s=g[2][si];let i=s[en()?3:2].findIndex(v=>v.toLowerCase().includes(term));if(i>=0){select(gi,si,i);requestAnimationFrame(()=>board.querySelector('.map-leaf[aria-pressed=true]')?.scrollIntoView({block:'nearest',inline:'center'}));return}}}q('#atlas-detail').hidden=false;q('#atlas-selection').textContent=tr('검색 결과 없음','No result');q('#atlas-description').textContent='';};
let drag=null;port.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse'||e.target.closest('button,input'))return;drag={id:e.pointerId,x:e.clientX,y:e.clientY,l:port.scrollLeft,t:port.scrollTop};port.setPointerCapture(e.pointerId)});port.addEventListener('pointermove',e=>{if(drag&&drag.id===e.pointerId){port.scrollLeft=drag.l+drag.x-e.clientX;port.scrollTop=drag.t+drag.y-e.clientY}});['pointerup','pointercancel'].forEach(t=>port.addEventListener(t,()=>drag=null));
let pinch=null;port.addEventListener('touchstart',e=>{if(e.touches.length===2)pinch={dist:Math.hypot(e.touches[0].pageX-e.touches[1].pageX,e.touches[0].pageY-e.touches[1].pageY),zoom}},{passive:true});port.addEventListener('touchmove',e=>{if(pinch&&e.touches.length===2){e.preventDefault();setZoom(pinch.zoom*Math.hypot(e.touches[0].pageX-e.touches[1].pageX,e.touches[0].pageY-e.touches[1].pageY)/pinch.dist)}},{passive:false});port.addEventListener('touchend',()=>pinch=null);port.addEventListener('touchcancel',()=>pinch=null);
function apply(l){lang=l;document.documentElement.lang=l;document.querySelectorAll('[data-ko][data-en]').forEach(e=>e.textContent=e.dataset[lang]);document.querySelectorAll('[data-placeholder-ko]').forEach(e=>e.placeholder=en()?e.dataset.placeholderEn:e.dataset.placeholderKo);q('#ko').setAttribute('aria-pressed',String(!en()));q('#en').setAttribute('aria-pressed',String(en()));try{localStorage.setItem('oops-lang',l)}catch{}select(...selected);table()}

// The navigation rows reuse the existing taxonomy and combination table.
document.querySelectorAll('[data-material-path]').forEach(link=>link.addEventListener('click',()=>{
 const path=link.dataset.materialPath.split(',').map(Number);
 q('#atlas').querySelector('details').open=true;
 q('#atlas-search').value='';select(...path);
 requestAnimationFrame(()=>board.querySelector('.map-leaf[aria-pressed=true],.map-node[aria-expanded=true]')?.scrollIntoView({block:'nearest',inline:'center'}));
}));
document.querySelectorAll('[data-combo-ko]').forEach(link=>link.addEventListener('click',()=>{
 q('#material-combinations').open=true;
 q('#combo-search').value=link.dataset[en()?'comboEn':'comboKo'];table();
}));
q('#ko').onclick=()=>apply('ko');q('#en').onclick=()=>apply('en');apply(lang);
})();
