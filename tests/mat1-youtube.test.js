const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..'),context={window:{}};
for(const file of ['content.js','data.js','youtube-guide.js'])vm.runInNewContext(fs.readFileSync(path.join(root,'mat1',file),'utf8'),context);
const guide=context.window.MAT1_YOUTUBE_GUIDE,study=context.window.MAT1_STUDY;
const modules=new Set(context.window.MAT1_CONTENT.modules.map(m=>m.id));
const videos=guide.phases.flatMap(p=>p.groups.flatMap(g=>g.videos));
assert.deepEqual(Array.from(guide.phases,p=>p.id),['vize1','vize2','final']);
assert.deepEqual(Array.from(guide.phases,p=>p.groups.reduce((n,g)=>n+g.videos.length,0)),[77,24,14]);
assert.equal(videos.length,115);
assert.equal(new Set(videos.map(v=>v.id)).size,115);
assert.equal(new Set(videos.map(v=>v.checkKey)).size,115);
const evidence=JSON.parse(fs.readFileSync(path.join(root,'mat1/youtube-verification.json'),'utf8'));
for(const phase of guide.phases){
 const weeks=phase.groups.flatMap(g=>g.weeks);
 assert.deepEqual(Array.from(weeks),Array.from(weeks).sort((a,b)=>a-b));
 for(const group of phase.groups){
  assert.ok(modules.has(group.moduleId));assert.ok(group.task);
  for(const video of group.videos){
   const url=new URL(video.url);assert.equal(url.protocol,'https:');
   assert.ok(['youtu.be','www.youtube.com'].includes(url.hostname));
   assert.match(video.id,/^[a-zA-Z0-9_-]{11}$/);
   assert.ok(!/İntegral|Seri Test|Parametrik|Rezidü/i.test(video.youtubeTitle),video.youtubeTitle);
   assert.ok(video.metadataVerified&&video.youtubeTitle&&video.channel);
   const result=evidence.results.find(row=>row.id===video.id);
   assert.ok(result?.ok);assert.equal(result.title,video.youtubeTitle);assert.equal(result.channel,video.channel);
   if(video.checkKey.startsWith('yt-'))assert.equal(video.checkKey,'yt-'+video.id);
   else{
    const [si,vi]=video.checkKey.split('-').map(Number);
    assert.equal(study.sources.sources[si].videoLinks[vi].url,video.url,'Eski ilerleme bağlantısı değişti');
   }
  }
 }
}
const first=guide.phases[0].groups;
const infinity=first.find(group=>group.id==='sonsuzda-limit');
assert.deepEqual(Array.from(infinity.weeks),[5]);
assert.equal(infinity.videos.length,7);
assert.equal(infinity.videos.filter(video=>video.kind==='uygulama').length,3);
assert.match(context.window.MAT1_CONTENT.modules.find(m=>m.id==='limits').sections[infinity.sectionIndex].title,/Sonsuzda rasyonel/);
assert.ok(first.findIndex(g=>g.id==='turev-tanimi')<first.findIndex(g=>g.id==='temel-turev'));
assert.ok(first.find(g=>g.id==='teget').videos.some(v=>v.id==='JgpN-A2LFsw'));
assert.ok(guide.phases[2].groups.find(g=>g.id==='turev-testi').videos.some(v=>v.id==='OKXZBHVocYs'));
assert.ok(guide.phases[2].groups.find(g=>g.id==='rolle-odt').note.includes('ikinci vize'));
assert.ok(fs.readFileSync(path.join(root,'mat1/index.html'),'utf8').includes('src="youtube-guide.js"'));
console.log('MAT1 YouTube: 115 unique videos, metadata evidence, course scope and legacy progress mappings: OK');
