import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const source=fs.readFileSync(new URL('../assets/js/entry-gallery.js',import.meta.url),'utf8');
const storage=new Map();
function testMount({theme='white',opened=true,lang='ko',classes=['arc-choice-entry'],blocked=false}={}){
 const make=()=>({attrs:{},dataset:{},listeners:{},textContent:'',hidden:false,setAttribute(k,v){this.attrs[k]=v},addEventListener(k,f){this.listeners[k]=f}});
 const root={classList:{contains:k=>classes.includes(k)}};
 const dialog={open:opened,dataset:{theme,entryLang:lang}};
 const gallery=make(),button=make(),photo=make(),caption=make(),title=make(),note=make(),credit=make();
 caption.hidden=true;caption.querySelector=k=>({strong:title,span:note,small:credit})[k];
 gallery.querySelector=k=>({button,img:photo,figcaption:caption})[k];const img=photo;
 const observers=[];
 const db={getItem:k=>{if(blocked)throw Error('blocked');return storage.get(k)??null},setItem:(k,v)=>{if(blocked)throw Error('blocked');storage.set(k,v)}};
 vm.runInNewContext(source,{document:{documentElement:root,getElementById:k=>({oopsChoice:dialog,arcEntryPhotoGallery:gallery})[k]},localStorage:db,sessionStorage:db,MutationObserver:class{constructor(f){observers.push(f)}observe(){}}});
 return {dialog,gallery,button,img,caption,title,note,credit,update:()=>observers.forEach(f=>f())};
}
const ids=['balance','paper','refraction','connection','time','absence'];
for(const id of ids){
 const v=testMount();assert.equal(v.gallery.dataset.work,id);assert.equal(v.img.src,'./assets/gallery/'+id+'.webp');assert(v.caption.hidden);assert(v.img.alt);
 v.button.listeners.click();assert.equal(v.caption.hidden,false);assert.equal(v.button.attrs['aria-expanded'],'true');assert(v.title.textContent);assert.match(v.credit.textContent,/AI 생성/);
 v.dialog.dataset.entryLang='en';v.update();assert.match(v.credit.textContent,/AI-generated/);assert.equal(v.gallery.dataset.work,id);
 v.button.listeners.click();assert(v.caption.hidden);assert.equal(v.button.attrs['aria-expanded'],'false');
 assert(fs.existsSync(new URL('../assets/gallery/'+id+'.webp',import.meta.url)));
}
assert.equal(testMount().gallery.dataset.work,'balance');
const hidden=testMount({theme:'neon'});assert.equal(hidden.img.src,undefined);hidden.dialog.dataset.theme='white';hidden.update();assert.equal(hidden.gallery.dataset.work,'paper');
assert.equal(testMount({classes:['arc-choice-entry','arc-gallery-study']}).img.src,undefined);
assert.equal(testMount({blocked:true}).gallery.dataset.work,'balance');
console.log('PASS: six artworks rotate per new WHITE entrance, no repeat before cycling, caption disclosure, KO/EN language change, alternate design isolation, and storage fallback.');
