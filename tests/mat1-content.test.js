const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const katex=require('../vendor/katex/katex.min.js');
const context={window:{}};vm.runInNewContext(fs.readFileSync(require('node:path').join(__dirname,'../mat1/content.js'),'utf8'),context);
const content=context.window.MAT1_CONTENT, ids=new Set();let questions=0, formulas=0;
assert.ok(content.modules.length>=10);
assert.ok(content.modules.reduce((n,m)=>n+m.sections.length,0)>=40);
assert.ok(content.modules.reduce((n,m)=>n+m.examples.length,0)>=20);
assert.ok(content.modules.reduce((n,m)=>n+m.questions.length,0)>=30);
for(const m of content.modules){assert.ok(m.id&&!ids.has(m.id),`duplicate module ${m.id}`);ids.add(m.id);const qids=new Set();assert.ok(m.sections.length);assert.ok(m.checklist.length);for(const section of m.sections) assert.ok(section.guide?.check?.answer);for(const q of m.questions){assert.ok(q.id&&!qids.has(q.id),`duplicate question ${m.id}:${q.id}`);qids.add(q.id);assert.ok(Array.isArray(q.options)&&q.options.length===4);assert.ok(Number.isInteger(q.correctIndex)&&q.correctIndex>=0&&q.correctIndex<q.options.length,`${m.id}:${q.id}`);assert.ok(q.question&&q.explanation&&q.options.every(Boolean));questions++;}}
function inspect(value,key=''){if(Array.isArray(value)){value.forEach(v=>inspect(v,key));return;}if(value&&typeof value==='object'){for(const [k,v] of Object.entries(value))inspect(v,k);return;}if(typeof value==='string'&&/latex/i.test(key)&&value){try{katex.renderToString(value,{throwOnError:true,strict:'ignore'});formulas++;}catch(e){throw Error(`${key}: ${value}: ${e.message}`)}}}
inspect(content);assert.ok(questions>0);assert.ok(formulas>0);console.log(`MAT1 content: ${ids.size} unique modules, ${questions} valid questions, ${formulas} KaTeX formulas: OK`);
