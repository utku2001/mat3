const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const root = path.resolve(__dirname,'..');
function boot(seed={}, disabled=false) {
  const storage={...seed}, handlers={}, windowHandlers={};
  const elements={};
  for(const id of ['main','nav','breadcrumb','toast','module-list']) elements[id]={innerHTML:'',textContent:'',classList:{add(){},remove(){}},addEventListener(type,fn){handlers[type]=fn},focus(){},scrollIntoView(){},querySelector(){return null},querySelectorAll(){return []}};
  const context={window:{addEventListener(type,fn){windowHandlers[type]=fn},scrollTo(){}},document:{getElementById(id){return elements[id]||null},querySelector(){return null}},location:{hash:''},URL,console,confirm:()=>true,setTimeout:()=>0,requestAnimationFrame:fn=>fn(),localStorage:{getItem(k){if(disabled)throw Error('blocked');return storage[k]??null},setItem(k,v){if(disabled)throw Error('blocked');storage[k]=v}}};
  context.window.katex=require('../vendor/katex/katex.min.js');
  for(const f of ['data.js','content.js','youtube-guide.js','app.js']) vm.runInNewContext(fs.readFileSync(path.join(root,'mat1',f),'utf8'),context,{filename:f});
  return {context,elements,storage,handlers,go(hash){context.location.hash=hash;windowHandlers.hashchange()},click(b){handlers.click({target:{closest:()=>b}})},change(target){handlers.change({target})}};
}
let a=boot({'mat3-progress-v1':'preserve'});
const m=a.context.window.MAT1_CONTENT.modules[0],q=m.questions[0],key=`${m.id}:${q.id}`;
assert.match(a.elements.main.innerHTML,/MAT1001/);
a.go('#topics'); assert.match(a.elements.main.innerHTML,/module-search/);
a.handlers.input({target:{id:'module-search',value:'\u2620unlikely'}});assert.match(a.elements['module-list'].innerHTML,/eşleşen konu bulunamadı/);
a.go('#module/'+encodeURIComponent(m.id));assert.ok(a.elements.main.innerHTML.includes(m.title));
a.click({dataset:{complete:m.id}});assert.ok(JSON.parse(a.storage['mat1-progress-v1']).completed.includes(m.id));
a.go('#questions/'+encodeURIComponent(m.id));a.click({dataset:{answer:key,index:String(q.correctIndex)}});assert.equal(JSON.parse(a.storage['mat1-progress-v1']).answers[key],q.correctIndex);assert.match(a.elements.main.innerHTML,/Doğru/);
a.click({dataset:{retry:key}});assert.equal(JSON.parse(a.storage['mat1-progress-v1']).answers[key],undefined);
a.go('#scope');assert.match(a.elements.main.innerHTML,/HAFTA/);a.go('#mindmap/'+m.id);assert.ok(a.elements.main.innerHTML.includes(m.title));
a.go('#youtube');a.change({dataset:{video:'0-0'},checked:true});assert.deepEqual(JSON.parse(a.storage['mat1-progress-v1']).videoChecks,['0-0']);
a.go('#plan');assert.match(a.elements.main.innerHTML,/plan-0/);assert.match(a.elements.main.innerHTML,/plan-1/);assert.match(a.elements.main.innerHTML,/plan-2/);a.change({dataset:{plan:'0-0'},checked:true});assert.deepEqual(JSON.parse(a.storage['mat1-progress-v1']).planChecks,['0-0']);
let reloaded=boot(a.storage);reloaded.go('#plan');assert.match(reloaded.elements.main.innerHTML,/data-plan="0-0" checked/);
reloaded.go('#sources');reloaded.click({id:'reset-all',dataset:{}});assert.deepEqual(JSON.parse(reloaded.storage['mat1-progress-v1']).planChecks,[]);assert.equal(reloaded.storage['mat3-progress-v1'],'preserve');
let bad=boot({'mat1-progress-v1':'{invalid'});assert.match(bad.elements.main.innerHTML,/MAT1001/);
for(const v of ['null','[]','{}']) {let x=boot({'mat1-progress-v1':v});assert.match(x.elements.main.innerHTML,/MAT1001/);}
let blocked=boot({},true);blocked.go('#plan');blocked.change({dataset:{plan:'0-0'},checked:true});assert.match(blocked.elements.toast.textContent,/kaydedilemedi/);
console.log('Simulated DOM: routes, search, answer, plan, reload, reset, isolated and unavailable storage: OK');

// Yeni sıralı rehber gerçek içerikle yüklenir; eski arşiv anahtarları korunur.
a.go('#module/limits');
assert.ok(a.elements.main.innerHTML.includes('href="#youtube/sonsuzda-limit"'));
a.go('#youtube/sonsuzda-limit');
assert.match(a.elements.main.innerHTML,/id="youtube-sonsuzda-limit" tabindex="-1" open/);
assert.ok(a.elements.main.innerHTML.includes('href="#module/limits/5"'));

const guide=a.context.window.MAT1_YOUTUBE_GUIDE;
assert.ok(guide);
const selected=guide.phases.flatMap(p=>p.groups.flatMap(g=>g.videos));
const legacy=selected.find(v=>!v.checkKey.startsWith('yt-'));
const fresh=selected.find(v=>v.checkKey.startsWith('yt-'));
let yt=boot({'mat1-progress-v1':JSON.stringify({videoChecks:[legacy.checkKey]}),'mat3-progress-v1':'keep-mat3'});
yt.go('#youtube/vize1');
assert.ok(yt.elements.main.innerHTML.includes(selected.length+' video'));
assert.ok(yt.elements.main.innerHTML.includes('Hafta 4 · Tek ve çift fonksiyonlar'));
assert.ok(yt.elements.main.innerHTML.includes('İngilizce'));
for(const phase of guide.phases)assert.ok(yt.elements.main.innerHTML.includes('id="youtube-'+phase.id+'"'));
assert.ok(yt.elements.main.innerHTML.includes('data-video="'+legacy.checkKey+'" aria-label='));
assert.ok(yt.elements.main.innerHTML.includes('1 / '+selected.length+' video tamamlandı'));
yt.change({dataset:{video:fresh.checkKey},checked:true});
assert.ok(JSON.parse(yt.storage['mat1-progress-v1']).videoChecks.includes(fresh.checkKey));
let ytReloaded=boot(yt.storage);ytReloaded.go('#youtube');
assert.ok(ytReloaded.elements.main.innerHTML.includes('2 / '+selected.length+' video tamamlandı'));
ytReloaded.change({dataset:{video:legacy.checkKey},checked:false});
assert.ok(!JSON.parse(ytReloaded.storage['mat1-progress-v1']).videoChecks.includes(legacy.checkKey));
assert.equal(ytReloaded.storage['mat3-progress-v1'],'keep-mat3');
console.log('Curated YouTube: phases, legacy progress, new progress, reload and MAT3 isolation: OK');
