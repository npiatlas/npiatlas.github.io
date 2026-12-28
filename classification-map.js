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
  function branch(code,label,fi,pr){
    const b=el('details',null,'map-branch');
    const s=el('summary');s.append(el('span',code==='x'?label:code+'  '+label),el('small',[fi.length?'도감 '+fi.length:null,pr.length?'연결 '+pr.length:null].filter(Boolean).join(' · ')||'미연결'));
    b.append(s);if(fi.length)b.append(asLinks(fi,'field'));if(pr.length)b.append(asLinks(pr,'project'));if(!fi.length&&!pr.length)b.append(el('p','아직 연결된 자료가 없습니다.','map-note'));return b
  }
  function render(searching=false){
    const q=norm($('filter').value.trim()), sf=$('show-fields').checked, sp=$('show-projects').checked;
    const fs=sf?fields:[],ps=sp?projects:[];
    const fAll=fs.filter(x=>matches(x,q)),pAll=ps.filter(x=>matches(x,q));
    $('map-count').textContent='도감 '+fAll.length+'개 · 프로젝트·탐구 '+pAll.length+'개 (여러 분야에 중복 연결 가능)';
    $('ford-tree').replaceChildren();
    for(const [id,ko,en,tone,subs] of D.ford){
      if(id==='x')continue;
      const group=el('details',null,'map-group');group.style.setProperty('--tone',tone);
      const summary=el('summary');const title=el('span',id+'. '+ko);summary.append(title,el('small',en));group.append(summary);
      const body=el('div',null,'map-grid');let found=false;
      for(const [code,label,eng] of subs){
        const topicMatch=!!q&&norm(id+' '+ko+' '+en+' '+code+' '+label+' '+eng).includes(q);
        const fi=fs.filter(x=>x.codes.includes(code)&&(topicMatch||matches(x,q))),pr=ps.filter(x=>x.codes.includes(code)&&(topicMatch||matches(x,q)));
        if(q&&!topicMatch&&!fi.length&&!pr.length)continue;
        const b=branch(code,label,fi,pr);b.open=!!q;body.append(b);found=true;
      }
      if(found){group.append(body);group.open=!!q;$('ford-tree').append(group)}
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
  $('expand').onclick=()=>document.querySelectorAll('main details').forEach(d=>d.open=true);$('collapse').onclick=()=>document.querySelectorAll('main details').forEach(d=>d.open=false);
  render();
})();