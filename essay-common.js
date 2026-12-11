'use strict';
const $ = id => document.getElementById(id);
const el = (tag, text, cls) => {const e=document.createElement(tag); if(text!==undefined)e.textContent=text;if(cls)e.className=cls;return e;};
const cfg=window.ESSAY_CONFIG||{};
function unsafeKey(key){if(key.startsWith('sb_secret_'))return true;try{const payload=JSON.parse(atob(key.split('.')[1].replace(/-/g,'+').replace(/_/g,'/')));return payload.role!=='anon';}catch{return !key.startsWith('sb_publishable_');}}
function client(admin=false){if(!/^https:\/\/[a-z0-9-]+\.supabase\.co\/?$/i.test(cfg.url||'')||!cfg.key||cfg.key.startsWith('YOUR_')||unsafeKey(cfg.key)) throw Error('Supabase 연결 설정이 필요합니다. 설치안내를 확인해 주세요.'); if(!window.supabase)throw Error('연결 라이브러리를 불러오지 못했습니다. 인터넷 연결을 확인하세요.');return window.supabase.createClient(cfg.url,cfg.key,{auth:{persistSession:admin,autoRefreshToken:admin,detectSessionInUrl:false,storageKey:admin?'aav-essay-admin-v1':'aav-essay-public-v1'}});}
function check(r){if(r.error)throw Error(r.error.message);return r.data;}
function dateLabel(d){return String(d||'').replace(/-/g,'. ')+'.';}
const defaultCategories=[['reflection','사유','essay'],['life','삶과 관계','essay'],['knowledge','지식과 호기심','essay'],['lab','랩실의 방향','business'],['research','연구와 학문','business'],['development','개발과 기술','business'],['creation','창작과 디자인','business'],['business','사업과 운영','business'],['publishing','출판과 공유','business'],['structure','분류·체계화와 시각화','business'],['taxonomy','분류학','business']].map(([id,name,group_key],i)=>({id,name,group_key,sort_order:i*10,is_public:!['structure','taxonomy'].includes(id),show_empty:false}));
const groupLabels={essay:'사유와 에세이',business:'사업과 연구개발'};
let categoryRows=defaultCategories, categories={}, categoryGroups=[];
function setCategories(rows){categoryRows=[...rows].sort((a,b)=>a.sort_order-b.sort_order||a.id.localeCompare(b.id));categories=Object.fromEntries(categoryRows.map(c=>[c.id,c.name]));categoryGroups=Object.entries(groupLabels).map(([key,label])=>[label,categoryRows.filter(c=>c.group_key===key).map(c=>c.id)]).filter(([,keys])=>keys.length);}
setCategories(defaultCategories);
function categoryOf(p){const tag=(p.tags||[]).find(t=>t.startsWith('분류:'));return tag?tag.slice(3):'reflection';}
function categoryLabel(p){return categories[categoryOf(p)]||'미분류';}
async function fetchCategories(db){let rows=[];for(let from=0;;from+=100){const part=check(await db.from('essay_categories').select('*').order('sort_order').order('id').range(from,from+99));rows.push(...part);if(part.length<100)return rows;}}
function visibleTags(p){return (p.tags||[]).filter(t=>!t.startsWith('분류:'));}
const bucket='essay-media';
const blobURLs=new Set();
function clearBlobs(){for(const u of blobURLs)URL.revokeObjectURL(u);blobURLs.clear();}
function addText(target,body){target.classList.add('math-content');for(const s of String(body||'').split(/\n\s*\n/)){if(!s.trim())continue;const p=el('p',s.trim());p.style.whiteSpace='pre-line';target.append(p);}}
function addBody(target,body,db,attachments=[]){const lookup=new Map(attachments.map(i=>[i.path,i]));const used=new Set();const pattern=/^\[첨부:([^\]\r\n]+)\]\s*$/gm;let last=0;for(const m of String(body||'').matchAll(pattern)){addText(target,body.slice(last,m.index));const item=lookup.get(m[1]);if(item){appendImage(db,target,item);used.add(item.path);}else target.append(el('p','첨부 파일이 없습니다.','notice'));last=m.index+m[0].length;}addText(target,String(body||'').slice(last));for(const i of attachments){if(!used.has(i.path))appendImage(db,target,i);}const typeset=()=>{if(target.isConnected&&window.MathJax?.typesetPromise)window.MathJax.typesetPromise([target]).catch(()=>{});};if(window.MathJax?.startup?.promise)window.MathJax.startup.promise.then(typeset).catch(()=>{});else window.addEventListener('load',typeset,{once:true});}
async function appendImage(db,target,img){const fig=el('figure');target.append(fig);try{if(!db)throw Error('연결되지 않음');const data=check(await db.storage.from(bucket).download(img.path));if(!fig.isConnected)return;const isPDF=img.path.toLowerCase().endsWith('.pdf');const url=URL.createObjectURL(data);blobURLs.add(url);if(isPDF){const a=el('a',img.name||'굿노트 PDF 열기','pdf-link');a.href=url;a.target='_blank';a.rel='noopener noreferrer';const down=el('a','저장','pdf-download');down.href=url;down.download=img.name||'note.pdf';fig.classList.add('pdf-figure');fig.append(el('span','PDF','pdf-label'),a,down);}else{const a=el('a');a.href=url;a.target='_blank';a.rel='noopener noreferrer';a.setAttribute('aria-label','원본 이미지 열기');const image=el('img');image.alt=img.alt||img.name||'';image.src=url;image.loading='lazy';a.append(image);fig.append(a);}if(img.alt)fig.append(el('figcaption',img.alt));}catch{fig.append(el('figcaption','첨부 파일을 불러오지 못했습니다.'));}}
function snapshot(p){return {title:p.title||'',body:p.body||'',display_date:p.display_date||new Date().toISOString().slice(0,10),tags:p.tags||[],images:p.images||[]};}
function uid(){return crypto.randomUUID();}
window.addEventListener('pagehide',clearBlobs);
