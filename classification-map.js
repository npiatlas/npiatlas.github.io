(() => {
  'use strict';
  const D=window.ARC_STANDARDS;if(!D)return;
  const $=id=>document.getElementById(id);
  const el=(tag,text,cls)=>{const x=document.createElement(tag);if(text!=null)x.textContent=text;if(cls)x.className=cls;return x};
  // Editorial crosswalk: not an official classification or endorsement of projects.
  // Existing appMap/fieldMap remain untouched. New entrance-only marks are added here.
  const supplements=[
    {key:'entry-arc',name:'ARC',desc:'지식지도와 분류 연구',codes:['x'],href:'./index.html'},
    {key:'entry-lab',name:'LAB is here!',desc:'독립 연구·창작 공간',codes:['x'],href:'./lab/index.html'},
    {key:'entry-cognito',name:'COGNITO',desc:'인지와 사고, 학습 연구',codes:['5.1','5.3'],href:'./study.html?field=cognito'},
    {key:'entry-seem',name:'SEEM',desc:'시지각·착시 탐구',codes:['5.1','1.3'],href:'./seem-app.html'},
    {key:'entry-materia',name:'MATERIA',desc:'물질과 감각·표현 매체 연구',codes:['6.4','2.5','x'],href:'./material.html'},
    {key:'entry-ripple',name:'RIPPLE',desc:'기관 기록 양식과 정보 구조',codes:['1.2','5.2'],href:'./ripple-prototype.html'},
    {key:'entry-critical',name:'CRITICAL INQUIRY · 사고의 힘',desc:'역사·헌법·사회와 논증',codes:['5.5','5.6','6.1','6.3','5.3'],href:'./learning-sketch.html?topic=critical'},
    {key:'entry-principles',name:'FIRST PRINCIPLES · 이해의 깊이',desc:'근본 원리와 개념 이해 방법론',codes:['5.1','5.3','6.3','x'],href:'./learning-sketch.html?topic=principles'},
    {key:'entry-world',name:'WORLD LENS · 세상을 읽는 눈',desc:'사회·경제·문화·기술의 연결',codes:['5.2','5.4','6.1','x'],href:'./learning-sketch.html?topic=world'},
    {key:'entry-agency',name:'LIFE AGENCY · 삶의 주도권',desc:'몸과 마음, 선택과 일상',codes:['3.3','5.1','x'],href:'./learning-sketch.html?topic=agency'},
    {key:'entry-together',name:'LIVING TOGETHER · 함께 살아가는 삶',desc:'관계·가족·돌봄과 공동체',codes:['5.1','5.3','5.4','x'],href:'./learning-sketch.html?topic=together'},
    {key:'entry-math',name:'MATH · 원리 학습',desc:'수학의 개념과 원리 학습',codes:['1.1','5.3'],href:'./learning-sketch.html?topic=math'},
    {key:'entry-hanja',name:'HANJA',desc:'한자·한문과 어휘·개념의 구조',codes:['6.2','5.3'],href:'./learning-sketch.html?topic=hanja'},
    {key:'entry-finance',name:'FINANCE · 금융 학습',desc:'경제·연금·금융의 원리 학습',codes:['5.2','5.3'],href:'./learning-sketch.html?topic=finance'},
    {key:'entry-future',name:'닿아보는 미래',desc:'장기 공간·미래 구상',codes:['x'],href:'./future.html'},
    {key:'entry-essays',name:'사이의 글들',desc:'사유와 글쓰기',codes:['6.2','x'],href:'./essays.html'},
    {key:'entry-works',name:'WORKS · 창작 작품',desc:'개인 창작·제작 기록',codes:['6.4','x'],href:'./index.html#arcWorks20261219'}
  ];
  const fields=D.fields.filter(x=>!['cognito','seem'].includes(x.key)).map(x=>({key:x.key,name:x.name,desc:x.description,codes:D.fieldMap[x.key]||['x'],href:'./study.html?field='+encodeURIComponent(x.key),type:'field'}));
  const projects=[...D.apps.map(x=>({key:x.key,name:x.name,desc:x.subtitle||'',codes:D.appMap[x.key]||['x'],href:'./projects.html?project='+encodeURIComponent(x.key),type:'project'})),...supplements.map(x=>({...x,type:'project'}))];
  const codes=new Map(D.ford.flatMap(g=>g[4].map(c=>[c[0],c[1]])));codes.set('x','ARC 자체 연결');
  const norm=s=>String(s||'').toLocaleLowerCase();
  const matches=(item,q)=>!q||norm([item.name,item.desc,item.key,...item.codes,...item.codes.map(c=>codes.get(c))].join(' ')).includes(q);
  const asLinks=(items,type)=>{const box=el('div',null,'map-layer-results '+type);box.append(el('h4',type==='field'?'ARC 도감':'ARC·LAB 연결'));const ul=el('ul');for(const item of items){const li=el('li');const a=el('a',item.name);a.href=item.href;li.append(a);if(item.desc)li.append(el('small',item.desc));ul.append(li)}box.append(ul);return box};
  function branch(code,label,fi,pr,preview=false){
    const b=el('details',null,'map-branch');
    const s=el('summary');const name=el('span',null,'map-branch-name');if(code!=='x')name.append(el('span',code,'map-branch-code'));name.append(el('span',label));s.append(name,el('small',[fi.length?'도감 '+fi.length:null,pr.length?'연결 '+pr.length:null].filter(Boolean).join(' · ')||'미연결','map-branch-count'));
    if(preview){const names=[...new Set([...fi,...pr].map(i=>i.name))];if(names.length)s.append(el('span',names.slice(0,4).join(' · ')+(names.length>4?' 외 '+(names.length-4)+'개':''),'map-branch-preview'));}
    b.append(s);if(fi.length)b.append(asLinks(fi,'field'));if(pr.length)b.append(asLinks(pr,'project'));if(!fi.length&&!pr.length)b.append(el('p','아직 연결된 자료가 없습니다.','map-note'));return b
  }
  const ownDefs=[["A","우주·시간·물질·에너지",["science","astronomy","space","time","physics","chemistry","minerals","energy","light","motion"],["blackhole","star-map","science-models"]],["B","지구·환경·기후",["earth","environment","ocean","weather","water","geography","disaster"],["earth-world"]],["C","생명·생태·동식물",["biology","animals","insects","birds","plants","fungi","microbes","marine","fossils","astrobiology","agriculture","forestry","fisheries","animal-science","agricultural-biotechnology","veterinary-medicine"],["cat"]],["D","인간·몸·건강",["medicine","public-health","basic-medicine","clinical-medicine","health-sciences","medical-biotechnology","dentistry","pharmacy","nursing","nutrition"],["body","therapy-tools","assessment","medical-illustration","materia-rest"]],["E","감각·인지·사고·학습",["psychology","cognito","seem","education","perception","puzzle"],["subject-atlas","connectome","learning-support","memory","thinking","preview","entry-cognito","entry-seem","entry-principles"]],["F","수·언어·정보·추상",["math","language","linguistics","symbol","data","computer-science","digital","philosophy"],["character-game","korean","english","classics","reading","file","drawers","entry-math","entry-hanja"]],["G","기술·공학·생산",["technology","mobility","watercraft","industry","manufacturing","steel","tools","parts","packaging","logistics","standards","repair","recycling","civil-engineering","electrical-engineering","mechanical-engineering","chemical-engineering","materials-engineering","biomedical-engineering","environmental-engineering","environmental-biotechnology","industrial-biotechnology","nanotechnology","construction","infrastructure"],["button","entry-ripple"]],["H","사회·경제·제도",["society","sociology","history","politics","law","economy","finance","business","administration","international","media","work","population","rights","disability","humanitarian","trade","archaeology","anthropology"],["samusa","accessibility","career","stock","entry-critical","entry-world","entry-finance"]],["I","생활·가족·관계·돌봄",["life","family","household","care","home","hospitality","retail","food","fashion","beauty","jewelry"],["life","every-life","day-time","food","tea","cocktail-game","clothing","entry-agency","entry-together"]],["J","예술·문화·표현",["art","photo","chroma","sound","form","texture","scent","object","design","craft","architecture","literature","culture","world-cultures","ritual","religion","performing-arts","film","music","knot"],["atelier-pro","atelier-store","atelier","music","photo-app","imagine","interactive","knot-kit","entry-materia","entry-essays","entry-works"]],["K","놀이·이동·취향·상상",["play","map-island","hobby","collection","miniature","city","travel","souvenir","outdoor","museum","sports","myth","horror","dream"],["toys","magic","magic-kit","world","wish-lab","dot","entry-future"]],["L","탐구·연결·새로운 가능성",[],["arc-research","entry-arc","entry-lab"]]];
  function groupOf(item){return ownDefs.find(g=>g[item.type==='field'?2:3].includes(item.key))||['?','未분류 · 분류 검토 중',[],[]]}
  function allOwn(f,p){return [...f,...p].map(item=>({...item,own:groupOf(item)}))}
  const tableHead=(table,cols)=>{const h=el('thead'),r=el('tr');cols.forEach(x=>r.append(el('th',x)));h.append(r);table.replaceChildren(h);const b=el('tbody');table.append(b);return b};
  function tableRow(body,values){const row=el('tr');for(const value of values){const cell=el('td');if(value instanceof Node)cell.append(value);else cell.textContent=String(value);row.append(cell)}body.append(row)}
  function ownRender(f,p,q){const items=allOwn(f,p),root=$('own-tree');root.replaceChildren();
    const allGroups=[...ownDefs,['?','미분류 · 분류 검토 중',[],[]]];
    const selected=allGroups.filter(g=>items.some(i=>i.own[0]===g[0]));
    const ids=D.ford.filter(g=>g[0]!=='x').map(g=>[g[0],g[1]]);ids.push(['x','융합']);
    const body=tableHead($('overlap-table'),['ARC 영역',...ids.map(x=>x[0]+' '+x[1])]);
    for(const group of selected){const subset=items.filter(i=>i.own[0]===group[0]);const b=branch('x','ARC '+group[0]+' · '+group[1],subset.filter(i=>i.type==='field'),subset.filter(i=>i.type==='project'),true);b.open=!!q;root.append(b);tableRow(body,[group[0]+' '+group[1],...ids.map(([id])=>subset.filter(i=>i.codes.some(c=>id==='x'?c==='x':c.split('.')[0]===id)).length)]);}
    const detail=tableHead($('own-crosswalk'),['항목','ARC 자체 분류','FORD 연결']);for(const item of items){const a=el('a',item.name);a.href=item.href;tableRow(detail,[a,item.own[0]+' '+item.own[1],item.codes.map(c=>c==='x'?'자체 연결':c+' '+(codes.get(c)||'')).join(' · ')])}
  }
  function possibilities(){const parent=$('possibility-controls'),result=$('possibility-result');const levels=['체험','이해','응용','심화','연구'],purposes=['놀이','교육','탐구','창작','수집','연구','실무'],types=['존재·생명체','물질·사물','현상·변화','행동·과정','관계','구조·시스템','기호·정보','개념·사상','공간·장소','사건·시간'];
    const domain=ownDefs.map(g=>g[0]+' · '+g[1]);const axes=[['영역',domain],['대상 유형',types],['탐구 수준',levels],['목적',purposes]];
    const selects=axes.map(([label,list])=>{const wrap=el('label',label),s=el('select');list.forEach(x=>{const o=el('option',x);o.value=x;s.append(o)});wrap.append(s);parent.append(wrap);return s});
    const update=()=>{const [a,b,c,d]=selects.map(x=>x.value);result.replaceChildren(el('strong',[a,b,c,d].join(' × ')),el('p','선택한 분야에서 '+b+'에 해당하는 대상을 찾아 '+c+'의 깊이로 '+d+'에 활용할 방법을 생각해 본다. 실제 콘텐츠 개발 전 타당성·안전성·자료를 검토한다.'))};selects.forEach(x=>x.addEventListener('change',update));update();
    const tbody=tableHead($('possibility-table'),['수준 / 목적',...purposes]);for(const level of levels)tableRow(tbody,[level,...purposes.map(p=>domain.length*types.length)]);
    $('possibility-count').textContent=domain.length+'개 자체 영역 × '+types.length+'개 대상 유형 × '+levels.length+'개 수준 × '+purposes.length+'개 목적 = '+(domain.length*types.length*levels.length*purposes.length).toLocaleString('ko-KR')+'개 형식상 조합. 표의 수는 영역 × 대상 유형의 조합 수이며 실제 콘텐츠 수가 아니다.';
  }
  function render(searching=false){
    const q=norm($('filter').value.trim()), sf=$('show-fields').checked, sp=$('show-projects').checked;
    const fs=sf?fields:[],ps=sp?projects:[];
    const fAll=fs.filter(x=>matches(x,q)),pAll=ps.filter(x=>matches(x,q));
    $('map-count').textContent='도감 '+fAll.length+'개 · 프로젝트·탐구 '+pAll.length+'개 (여러 분야에 중복 연결 가능)';
    ownRender(fAll,pAll,q);
    $('ford-tree').replaceChildren();$('ford-overview').replaceChildren();
    for(const [id,ko,en,tone,subs] of D.ford){
      if(id==='x')continue;
      const group=el('details',null,'map-group');group.id='ford-'+id;group.style.setProperty('--tone',tone);
      const summary=el('summary');const title=el('span',null,'map-group-title');title.append(el('span',id,'map-group-code'),el('span',ko));summary.append(title,el('small',en,'map-group-en'));group.append(summary);
      const body=el('div',null,'map-grid');let found=false;
      for(const [code,label,eng] of subs){
        const topicMatch=!!q&&norm(id+' '+ko+' '+en+' '+code+' '+label+' '+eng).includes(q);
        const fi=fs.filter(x=>x.codes.includes(code)&&(topicMatch||matches(x,q))),pr=ps.filter(x=>x.codes.includes(code)&&(topicMatch||matches(x,q)));
        if(q&&!topicMatch&&!fi.length&&!pr.length)continue;
        const b=branch(code,label,fi,pr);b.open=!!q;body.append(b);found=true;
      }
      if(found){group.append(body);group.open=true;$('ford-tree').append(group);const jump=el('a',null,'ford-jump');jump.href='#'+group.id;jump.style.setProperty('--tone',tone);jump.append(el('span',id,'ford-jump-code'),el('span',ko));jump.addEventListener('click',()=>{group.open=true});$('ford-overview').append(jump)}
    }
    $('cross-tree').replaceChildren();
    const crossF=fAll.filter(x=>x.codes.includes('x')),crossP=pAll.filter(x=>x.codes.includes('x'));
    $('cross').hidden=!!q&&!crossF.length&&!crossP.length;
    const cross=branch('x','융합·생활·탐색',crossF,crossP);cross.open=!!q;$('cross-tree').append(cross);
    $('isced-tree').replaceChildren();for(const [code,name] of D.isced){if(!q||norm(code+' '+name).includes(q))$('isced-tree').append(el('div',code+'  '+name,'map-isced-card'))}
    $('isced').hidden=!!q&&!$('isced-tree').children.length;
    $('project-tree').replaceChildren();$('project-index').hidden=!sp||!!q&&!pAll.length;
    const index=el('div',null,'map-project-index');for(const p of pAll){const row=el('div',null,'map-project-row'),a=el('a',p.name);a.href=p.href;row.append(a,el('small',p.codes.map(c=>(c==='x'?'자체 연결':c+' '+(codes.get(c)||''))).join(' · ')));index.append(row)}
    const idx=el('details',null,'map-index-details');idx.append(el('summary','프로젝트·탐구 '+pAll.length+'개'),index);idx.open=!!q;$('project-tree').append(idx);
  }
  $('filter').addEventListener('input',()=>render(true));$('show-fields').addEventListener('change',()=>render());$('show-projects').addEventListener('change',()=>render());
  $('overview').onclick=()=>document.querySelectorAll('main details').forEach(d=>d.open=d.classList.contains('map-group'));$('expand').onclick=()=>document.querySelectorAll('main details').forEach(d=>d.open=true);$('collapse').onclick=()=>document.querySelectorAll('main details').forEach(d=>d.open=false);
  possibilities();render();
})();