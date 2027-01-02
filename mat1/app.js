(() => {
'use strict';
const content=window.MAT1_CONTENT, study=window.MAT1_STUDY || {};
const main=document.getElementById('main'), nav=document.getElementById('nav'), breadcrumb=document.getElementById('breadcrumb'), toastEl=document.getElementById('toast');
const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const math=x=>window.MAT3_MATH?.inlineEscaped ? window.MAT3_MATH.inlineEscaped(esc(x)) : esc(x);
const latex=(x,display=true)=>{try{return window.katex.renderToString(String(x),{displayMode:display,throwOnError:true,strict:'ignore',trust:false});}catch{return esc(x);}};
const safeURL=x=>{try{const u=new URL(x);return ['https:','http:'].includes(u.protocol)?u.href:'';}catch{return '';}};
const link=(label,url)=>{const u=safeURL(url);return u?`<a href="${esc(u)}" target="_blank" rel="noopener noreferrer">${esc(label)} ↗</a>`:esc(label);};
if(!content || !Array.isArray(content.modules)){main.innerHTML='<div class="empty-state" role="alert"><h1>Çalışma alanı yüklenemedi.</h1><p>İçerik dosyasını kontrol edip sayfayı yeniden aç.</p><a href="../index.html">MAT3’e dön</a></div>';return;}
const modules=content.modules, questions=modules.flatMap(m=>(m.questions||[]).map(q=>({...q,module:m}))), phases=study.plan?.phases||[], sources=study.sources?.sources||[], weeks=study.course?.weeks||[];
const examTopics=window.MAT1_EXAM_PREP || [];
const criticalNotes=new Map([
  ...(window.MAT1_CRITICAL_FIRST || []),
  ...(window.MAT1_CRITICAL_LATER || [])
].map(summary=>[summary.id,summary]));
const criticalFormulas=window.MAT1_CRITICAL_FORMULAS || {};
const classNotes=window.MAT1_DERS_NOTLARI || [];
const criticalStudentNotes=window.MAT1_CRITICAL_STUDENT_NOTES || {};
const key='mat1-progress-v1';let stored={}, storageAvailable=true;
try{const v=JSON.parse(localStorage.getItem(key)||'{}');if(v && typeof v==='object'&&!Array.isArray(v))stored=v;}catch{storageAvailable=false;}
const array=x=>Array.isArray(x)?x.filter(v=>typeof v==='string'):[];
const state={completed:array(stored.completed),answers:stored.answers&&typeof stored.answers==='object'&&!Array.isArray(stored.answers)?stored.answers:{},planChecks:array(stored.planChecks),videoChecks:array(stored.videoChecks)};
function save(){try{localStorage.setItem(key,JSON.stringify(state));storageAvailable=true;}catch{storageAvailable=false;notice('İlerleme bu oturumda tutuluyor; tarayıcıya kaydedilemedi.');}}
function notice(s){if(toastEl){toastEl.textContent=s;toastEl.classList.add('visible');setTimeout(()=>toastEl.classList.remove('visible'),4000);}}
const items=[['dashboard','Genel bakış'],['scope','Sınav kapsamı'],['mindmap','Zihin haritası'],['topics','Konu anlatımları'],['critical-summary','Kritik Özet'],['questions','Soru bankası'],['ders-notlari','Hoca ders notları'],['exam-prep','Sınava Hazırlık'],['ornek-sinav','Örnek sınav soruları'],['plan','Çalışma planı'],['youtube','YouTube rehberi'],['notes','Temel notlar'],['sources','Kaynaklar']];
const iconPaths={dashboard:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',scope:'<path d="M5 3h11l3 3v15H5zM8 9h8m-8 4h8m-8 4h5"/>',mindmap:'<circle cx="12" cy="12" r="3"/><circle cx="4" cy="4" r="2"/><circle cx="20" cy="4" r="2"/><circle cx="4" cy="20" r="2"/><circle cx="20" cy="20" r="2"/><path d="m6 6 4 4m4 0 4-4M6 18l4-4m4 0 4 4"/>',topics:'<path d="M12 5v16M3 3c4-1 7 0 9 2 2-2 5-3 9-2v16c-4-1-7 0-9 2-2-2-5-3-9-2z"/>',questions:'<rect x="4" y="3" width="16" height="18" rx="2"/><path d="m8 9 2 2 4-4M8 16h8"/>',plan:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4m10-4v4M3 11h18m-13 5h2m4 0h2"/>',youtube:'<rect x="3" y="5" width="18" height="14" rx="4"/><path d="m10 9 5 3-5 3z"/>',notes:'<path d="m12 2 2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5z"/>',sources:'<path d="M5 3h11l3 3v15H5zM8 9h8m-8 4h8m-8 4h5"/>'};
iconPaths['exam-prep']=iconPaths.questions;
iconPaths['ders-notlari']=iconPaths.scope;
iconPaths['ornek-sinav']=iconPaths.questions;
iconPaths['critical-summary']='<path d="M5 3h14v18H5zM8 8h8m-8 4h8m-8 4h4"/>';
const icon=r=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${iconPaths[r]||iconPaths.topics}</svg>`;
const heroArt=()=>`<div class="hero-art" aria-hidden="true"><svg viewBox="0 0 420 310"><defs><pattern id="dots" width="18" height="18" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r=".8" fill="#92a184" opacity=".2"/></pattern></defs><rect width="420" height="310" fill="url(#dots)"/><g transform="translate(45 35)"><path d="M20 230H340M60 250V5" fill="none" stroke="#9ba98f" stroke-width="1.2"/><path d="m334 226 6 4-6 4M56 11l4-6 4 6" fill="none" stroke="#9ba98f"/><path d="M25 190 C80 180 110 85 175 103 S260 210 325 38" fill="none" stroke="#476f53" stroke-width="3"/><path d="M80 195 L270 59" fill="none" stroke="#d77954" stroke-width="1.8"/><path d="M175 103V230M60 103H175" fill="none" stroke="#9ba98f" stroke-dasharray="4 5"/><circle cx="175" cy="103" r="5" fill="#d77954"/><text x="185" y="93" font-family="Georgia" font-size="16" fill="#738568">f′(a)</text><text x="328" y="225" font-family="Georgia" font-size="14" fill="#738568">x</text><text x="67" y="14" font-family="Georgia" font-size="14" fill="#738568">y</text></g></svg><span class="art-note">Değişimi anlamak, bir noktadan başlar.</span></div>`;
const heading=(t,d)=>`<div class="page-heading"><div><h1>${esc(t)}</h1><p>${esc(d)}</p></div></div>`;
const scopeNote=()=>`<div class="scope-note"><span>${esc(content.scopeNote || 'Güncel şubenin sınav kapsamı doğrulanmadı; ders hocasının duyurusu önceliklidir.')}</span></div>`;
const moduleSymbols={numbers:'ℝ',sequences:'aₙ',functions:'ƒ',limits:'lim',continuity:'ε','derivative-basics':'f′','derivative-rules':'d/dx',transcendentals:'ln','lhopital-extrema':'max','curve-analysis':'↗'};
const cards=ms=>ms.length?ms.map(m=>`<a class="module-card" href="#module/${encodeURIComponent(m.id)}"><div class="module-icon">${moduleSymbols[m.id]||'ƒ'}</div><div class="module-info"><h3>${esc(m.title)}</h3><p>${esc(m.description)}</p><div class="module-meta"><span>${(m.sections||[]).length} konu</span><span>${(m.questions||[]).length} soru</span></div></div>${state.completed.includes(m.id)?'<span class="completion-dot">✓ Tamamlandı</span>':''}<span class="module-arrow">→</span></a>`).join(''):'<p class="empty-state">Bu aramayla eşleşen konu bulunamadı.</p>';
const qkey=q=>`${q.module.id}:${q.id}`;
const answered=()=>questions.filter(q=>Number.isInteger(state.answers[qkey(q)])).length;
const correct=()=>questions.filter(q=>state.answers[qkey(q)]===q.correctIndex).length;
const weekModules={1:['numbers'],2:['sequences'],3:['sequences'],4:['functions'],5:['limits'],6:['continuity','derivative-basics'],7:['derivative-basics','derivative-rules'],9:['transcendentals'],10:['transcendentals'],11:['lhopital-extrema'],12:['lhopital-extrema'],13:['curve-analysis'],14:['curve-analysis'],15:['curve-analysis']};
function dashboard(){const next=modules.find(m=>!state.completed.includes(m.id))||modules[0];return `${heading('Birlikte, adım adım.','Matematik 1 için konular, sorular ve çalışma planın bir arada.')}<section class="hero"><div class="hero-copy"><div class="eyebrow">MAT1001 · MATEMATİK 1</div><h2>Büyük konuları,<br><em>küçük adımlara</em> böl.</h2><p>Konuya göz at, çözümü anla, kendin dene.</p>${next?`<a class="primary-btn" href="#module/${encodeURIComponent(next.id)}">Çalışmaya başla →</a>`:''}</div>${heroArt()}</section><div class="stats"><div class="stat"><div><div class="stat-number">${modules.length}<small>modül</small></div><div class="stat-label">Konu anlatımı</div></div></div><div class="stat"><div><div class="stat-number">${correct()}<small>/ ${questions.length}</small></div><div class="stat-label">Doğru çözülen soru</div></div></div><div class="stat"><div><div class="stat-number">${phases.reduce((n,p)=>n+(p.sessions||[]).length,0)}<small>oturum</small></div><div class="stat-label">Çalışma planı</div></div></div></div><a class="scope-link" href="#scope">Üç sınavın kapsam önerisini ve belirsizlikleri gör →</a><nav class="plan-links" aria-label="Hızlı çalışma araçları"><a href="#mindmap">Zihin haritası →</a><a href="#critical-summary">Kritik Özet →</a><a href="#exam-prep">Sınava Hazırlık →</a><a href="#notes">Temel formül notları →</a></nav><div class="section-heading"><h2>Bugün ne öğrenelim?</h2></div><div class="module-list">${cards(modules)}</div>${scopeNote()}`;}
function scope(){return `${heading('Sınav kapsamı','Resmî haftalık akış, ön hazırlık bölümleri ve bu sitedeki modül karşılıkları.')}<div class="lesson-section"><h2>Üç sınava hazırlık</h2><p>1. vize 8. haftada; 1–7. haftalar çalışma başlangıcıdır. 2. vize 12. haftada; özellikle 9–11. haftalar önerilir. Final 16. haftada; tüm dönemi tekrar etmek bir hazırlık tercihidir.</p><p>Rolle ve Ortalama Değer teoremleri 12. haftada ikinci sınavla birlikte listelenir; sınava dahil olup olmadıkları bilinmiyor. Güncel şube ve hoca duyurusu esastır. İki ara sınavın toplam katkısı %60, final %40; ara sınavların ayrı oranları belirtilmemiştir.</p></div><div class="plan-grid">${weeks.map(w=>{const links=(weekModules[w.week]||[]).map(id=>modules.find(m=>m.id===id)).filter(Boolean);return `<section class="plan-day"><span class="day-label">${esc(w.week)}. HAFTA</span><p>${esc(w.topic)}</p>${w.preparation?`<p class="video-route-meta">Ön hazırlık: ${esc(w.preparation)}</p>`:''}${links.length?`<div class="plan-links">${links.map(m=>`<a href="#module/${encodeURIComponent(m.id)}">Konuyu çalış · ${esc(m.shortTitle||m.title)} →</a>`).join('')}</div>`:''}</section>`;}).join('')}</div>${scopeNote()}`;}
function topics(){return `${heading('Her konu, bir adım.','Konu anlatımları, çözümlü örnekler ve sorular.')}<label class="search-wrap"><span>Konularda ara</span><input id="module-search" type="search" placeholder="Bir konu ara…"></label><div id="module-list" class="module-list">${cards(modules)}</div>`;}
function mindmap(id){
 const selected=modules.find(m=>m.id===id);
 const mapData=window.MAT1_MIND_MAP;
 const d=selected&&mapData?mapData[selected.id]:null;
 const total=modules.reduce((n,m)=>n+(m.sections||[]).length,0);
 const branchDetail=d?`<section class="map-detail" id="map-detail"><div class="map-detail-top"><span class="pill">DAL ${modules.indexOf(selected)+1} / ${modules.length}</span><a class="text-btn" href="#mindmap">Tüm harita ↑</a></div><h2 id="map-detail-title" tabindex="-1">${esc(d.label)}</h2><p class="map-question">${esc(d.question)}</p><div class="map-prerequisites"><strong>Önce ne bilmeliyim?</strong><p>${esc(d.needs)}</p>${d.notes?'<a class="map-prereq-link" href="#notes">Temel formül ve özel açı notunu aç →</a>':''}${(d.prerequisites||[]).map(pk=>mapData[pk]?`<a class="map-prereq-link" href="#mindmap/${encodeURIComponent(pk)}">${esc(mapData[pk].label)} dalını hatırla →</a>`:'').join('')}</div><div class="map-subtopics">${d.groups.map((group,gi)=>`<section class="map-subgroup"><span class="map-step">${gi+1}</span><h3>${esc(group.title)}</h3><ul>${group.sections.map(idx=>`<li><a href="#module/${encodeURIComponent(selected.id)}/${idx}"><span>${esc(selected.sections[idx]?.title||'')}</span> →</a></li>`).join('')}</ul></section>`).join('')}</div><div class="map-connection"><strong>Diğer konularla bağı</strong><p>${esc(d.connection)}</p></div><div class="map-actions"><a class="primary-btn" href="#module/${encodeURIComponent(selected.id)}">Bu konuyu çalış →</a><a class="secondary-btn" href="#questions/${encodeURIComponent(selected.id)}">Sorularıyla dene →</a></div></section>`:selected?`<section class="map-detail" id="map-detail"><div class="map-detail-top"><span class="pill">DAL ${modules.indexOf(selected)+1} / ${modules.length}</span><a class="text-btn" href="#mindmap">Tüm harita ↑</a></div><h2 id="map-detail-title" tabindex="-1">${esc(selected.title)}</h2><p class="map-question">${esc(selected.description)}</p><div class="map-subtopics">${(selected.sections||[]).map((s,i)=>`<section class="map-subgroup"><span class="map-step">${i+1}</span><h3>${esc(s.title)}</h3><ul><li><a href="#module/${encodeURIComponent(selected.id)}/${i}">Anlatıma git →</a></li></ul></section>`).join('')}</div><div class="map-actions"><a class="primary-btn" href="#module/${encodeURIComponent(selected.id)}">Bu konuyu çalış →</a><a class="secondary-btn" href="#questions/${encodeURIComponent(selected.id)}">Sorularıyla dene →</a></div></section>`:id?'<p class="empty-state" role="status">Bu dal bulunamadı. Yukarıdan başka bir dal seç.</p>':'<div class="map-prompt"><p>Bir dal seçerek alt başlıkları, ön bilgileri ve bağlantıları gör.</p></div>';
 return `${heading('Önce büyük resmi gör.',`${modules.length} ana dal, ${total} alt konu. Bir dal seç ve alt başlıklara ulaş.`)}<section class="map-help"><span class="eyebrow">HARİTAYI NASIL OKUMALI?</span><p>Önerilen sırayı izle; bir dal seçip alt başlığa dokunarak doğrudan anlatıma git.</p></section><section class="mindmap-board" aria-label="MAT1001 konu zihin haritası"><div class="mindmap-root"><span>MAT1001 · MATEMATİK 1</span><h2>Ne öğreniyorum?</h2><p>Sayılar, diziler, limit, türev ve eğri çizimi</p></div><ol class="mindmap-branches">${modules.map((m,i)=>{const b=mapData?.[m.id];return `<li class="mindmap-branch"><a class="map-node ${selected?.id===m.id?'is-selected':''}" href="#mindmap/${encodeURIComponent(m.id)}" ${selected?.id===m.id?'aria-current="true"':''}><span class="map-node-head"><span class="map-number">${i+1}</span><span class="map-symbol" aria-hidden="true">${moduleSymbols[m.id]||'ƒ'}</span>${state.completed.includes(m.id)?'<span class="map-complete">✓ Tamamlandı</span>':''}</span><h3>${esc(b?.label||m.shortTitle||m.title)}</h3><p>${esc(b?.summary||m.description)}</p><span class="map-node-bottom">${(m.sections||[]).length} alt konu <span>Dalın içini gör ↓</span></span></a></li>`;}).join('')}</ol></section>${branchDetail}${mapData?`<section class="map-learning-path"><h2>Konuların birbirine bağlandığı yer</h2><p class="map-path-intro">MAT1001 boyunca kavramların nasıl üst üste kurulduğunu izle.</p><div class="map-path-row"><a href="#mindmap/numbers">Sayılar</a><span aria-hidden="true">→</span><a href="#mindmap/sequences">Diziler</a><span aria-hidden="true">→</span><a href="#mindmap/limits">Limit</a><span aria-hidden="true">→</span><a href="#mindmap/continuity">Süreklilik</a><span aria-hidden="true">→</span><a href="#mindmap/derivative-basics">Türev temeli</a></div><div class="map-path-row"><a href="#mindmap/derivative-rules">Türev kuralları</a><span aria-hidden="true">→</span><a href="#mindmap/transcendentals">Transandantlar</a><span aria-hidden="true">→</span><a href="#mindmap/lhopital-extrema">L’Hôpital · ODT</a><span aria-hidden="true">→</span><a href="#mindmap/curve-analysis">Eğri çizimi</a></div><a class="text-btn" href="#plan">Bunları 42 oturumluk çalışma planında gör →</a></section>`:''}`;
}

function learningIntro(m){
 const intro=m.learningIntro;if(!intro)return '';
 return `<section class="learning-intro"><div class="eyebrow">KONUYA BAŞLAMADAN</div><h2>Oku, örneği izle, kendin dene.</h2><p>${math(intro.advice)}</p><details><summary>Ön bilgiler ve semboller</summary><div class="intro-columns"><div><h3>Önce bunları hatırla</h3><ul>${(intro.prerequisites||[]).map(x=>`<li>${math(x)}</li>`).join('')}</ul></div><div><h3>Semboller ne söylüyor?</h3><dl>${(intro.symbols||[]).map(x=>`<dt>${math(x.symbol)}</dt><dd>${math(x.meaning)}</dd>`).join('')}</dl></div></div></details></section>`;
}
function deepTheory(d){
 if(!d)return '';
 const para=x=>Array.isArray(x)?x.map(v=>`<p>${math(v)}</p>`).join(''):`<p>${math(x)}</p>`;
 const whenVal=d.when||d.useWhen, readingList=d.reading||d.symbols;
 return `<div class="deep-theory"><h3 class="deep-label">Önce mantığını kuralım</h3>${para(d.why)}${whenVal?`<div class="use-when"><strong>Bu bilgiyi ne zaman kullanacağım?</strong>${para(whenVal)}</div>`:''}${readingList?.length?`<details class="formula-reading" open><summary>Sembolleri ve formülü okuyalım</summary><ul>${readingList.map(x=>`<li>${math(x)}</li>`).join('')}</ul></details>`:''}</div>`;
}
function deepWorked(d){
 if(!d)return '';
 const mistakeVal=d.mistake||d.commonMistake;
 const workedHTML=d.worked?`<details class="deep-example" open><summary>Ara işlemleriyle bir örnek</summary><div class="deep-example-content"><h3>${math(d.worked.question)}</h3><ol>${(d.worked.steps||[]).map(step=>`<li><p>${math(step.text)}</p>${step.latex?`<div class="guide-equation">${latex(step.latex)}</div>`:''}</li>`).join('')}</ol></div></details>`:'';
 const mistakeHTML=mistakeVal?`<div class="common-mistake"><strong>Bu noktada sık yapılan hata</strong>${Array.isArray(mistakeVal)?mistakeVal.map(v=>`<p>${math(v)}</p>`).join(''):`<p>${math(mistakeVal)}</p>`}</div>`:'';
 return workedHTML+mistakeHTML;
}
function guide(g){if(!g)return '';return `<div class="section-guide"><p class="guide-goal"><strong>Burada öğreneceğin:</strong> ${math(g.goal)}</p><ol class="guide-steps">${(g.steps||[]).map(s=>`<li><h3>${esc(s.title)}</h3><p>${math(s.body)}</p>${s.latex?`<div class="guide-equation">${latex(s.latex)}</div>`:''}</li>`).join('')}</ol>${g.check?`<div class="mini-check"><span class="eyebrow">DUR VE DENE</span><p>${math(g.check.question)}</p><details><summary>Cevabı ve nedenini göster</summary><div class="mini-answer"><p>${math(g.check.answer)}</p>${g.check.latex?`<div class="guide-equation">${latex(g.check.latex)}</div>`:''}</div></details></div>`:''}</div>`;}
function lessonVideoLinks(moduleId){
 const phases = window.MAT1_YOUTUBE_GUIDE?.phases || [];
 const groups = phases.flatMap(phase => phase.groups).filter(group => group.moduleId === moduleId);
 if (!groups.length) return '';
 return `<nav class="plan-links" aria-label="Bu konunun video grupları">
  ${groups.map(group => `<a href="#youtube/${esc(group.id)}">Video · ${esc(group.title)}</a>`).join('')}
 </nav>`;
}
const diffLabels={kolay:'Kolay',orta:'Orta',zor:'Zor'};
const diffBadge=d=>diffLabels[d]?`<span class="diff-badge diff-${esc(d)}">${diffLabels[d]}</span>`:'';
function lesson(id){const m=modules.find(x=>x.id===id);if(!m)return '<div class="empty-state" role="alert"><h1>Konu bulunamadı</h1><a href="#topics">Tüm konulara dön →</a></div>';return `<a class="back-link" href="#topics">← Tüm konular</a><div class="lesson-title"><span class="pill">MAT1001 · MODÜL ${modules.indexOf(m)+1}</span><h1>${esc(m.title)}</h1><p>${esc(m.description)}</p></div><a class="mindmap-callout" href="#mindmap/${encodeURIComponent(id)}">Bu konuyu zihin haritasında gör →</a>${criticalNotes.has(id)?`<div class="plan-links"><a href="#critical-summary/${encodeURIComponent(id)}">Bu konunun kritik özeti →</a></div>`:''}${classNotes.filter(note=>note.moduleId===id).map(note=>`<div class="plan-links"><a href="#ders-notlari/${encodeURIComponent(note.id)}">Hoca ders notu · ${esc(note.title)} →</a></div>`).join('')}${lessonVideoLinks(id)}${learningIntro(m)}<div class="content-layout"><div>${(m.sections||[]).map((s,i)=>`<section class="lesson-section" id="section-${i}" tabindex="-1"><div class="section-number">${i+1} / KONU ANLATIMI</div><h2>${esc(s.title)}</h2><p>${math(s.body)}</p>${deepTheory(s.deepDive)}${s.formulaLatex?`<div class="formula notes-formula">${(Array.isArray(s.formulaLatex)?s.formulaLatex:[s.formulaLatex]).map(x=>latex(x)).join('')}</div>`:s.formula?`<div class="formula">${math(s.formula)}</div>`:''}${guide(s.guide)}${deepWorked(s.deepDive)}${s.tip?`<div class="tip"><strong>Aklında kalsın:</strong> ${math(s.tip)}</div>`:''}</section>`).join('')}<h2 class="examples-title">Çözümlü örnekler</h2>${(m.examples||[]).map((e,i)=>`<details class="example" ${i===0?'open':''}><summary>${esc(e.title)}${diffBadge(e.difficulty)}</summary><div class="example-content"><p>${math(e.question)}</p><ol>${(e.steps||[]).map(s=>`<li>${math(s)}</li>`).join('')}</ol>${e.formulaLatex?`<div class="guide-equation">${(Array.isArray(e.formulaLatex)?e.formulaLatex:[e.formulaLatex]).map(x=>latex(x)).join('')}</div>`:''}<div class="example-answer">${math(e.answer)}</div></div></details>`).join('')}<div class="lesson-quiz-cta"><a class="primary-btn" href="#questions/${encodeURIComponent(id)}">Sorulara geç →</a></div></div><aside class="lesson-sidebar"><div class="route-card"><h3>Bu modülde</h3>${(m.sections||[]).map((s,i)=>`<a class="toc-link" href="#module/${encodeURIComponent(id)}/${i}">${esc(s.title)}</a>`).join('')}<h3>Kendini kontrol et</h3><ul class="checklist">${(m.checklist||[]).map(c=>`<li>${esc(c)}</li>`).join('')}</ul><button class="primary-btn" data-complete="${esc(id)}">${state.completed.includes(id)?'Tamamlandı · Geri al':'Modülü tamamladım'}</button></div></aside></div>`;}
let filter='all',mode='all',difficulty='all';
function quiz(id){filter=id && modules.some(m=>m.id===id)?id:'all';const shown=questions.filter(q=>(filter==='all'||q.module.id===filter)&&(difficulty==='all'||q.difficulty===difficulty)&&(mode==='all'||(mode==='unanswered'?!Number.isInteger(state.answers[qkey(q)]):Number.isInteger(state.answers[qkey(q)])&&state.answers[qkey(q)]!==q.correctIndex)));return `${heading('Kendini dene.','Soruları zorluk düzeyine göre filtrele, tekrar çöz ve açıklamaları incele.')}<p>${answered()} / ${questions.length} yanıtlandı · ${correct()} doğru</p><div class="quiz-controls"><label>Modül <select id="quiz-filter"><option value="all">Tüm modüller</option>${modules.map(m=>`<option value="${esc(m.id)}" ${filter===m.id?'selected':''}>${esc(m.title)}</option>`).join('')}</select></label><label>Zorluk <select id="quiz-difficulty"><option value="all">Tüm zorluklar</option>${[['kolay','Kolay'],['orta','Orta'],['zor','Zor']].map(([v,t])=>`<option value="${v}" ${difficulty===v?'selected':''}>${t}</option>`).join('')}</select></label><label>Göster <select id="quiz-mode"><option value="all" ${mode==='all'?'selected':''}>Tüm sorular</option><option value="unanswered" ${mode==='unanswered'?'selected':''}>Yanıtlanmayanlar</option><option value="wrong" ${mode==='wrong'?'selected':''}>Yanlışlar</option></select></label><button class="text-btn" id="reset-answers">Yanıtları sıfırla</button></div>${shown.length?shown.map(q=>{const k=qkey(q),a=state.answers[k];return `<article class="lesson-section" data-question="${esc(k)}" tabindex="-1" role="region" aria-label="Soru"><span class="eyebrow quiz-heading-meta"><span>${esc(q.module.title)}</span>${diffBadge(q.difficulty)}</span><h2>${math(q.question)}</h2><div class="quiz-options">${(q.options||[]).map((o,i)=>`<button class="quiz-option ${a===i?(i===q.correctIndex?'correct':'wrong'):''}" data-answer="${esc(k)}" data-index="${i}" aria-pressed="${a===i}">${String.fromCharCode(65+i)}. ${math(o)}</button>`).join('')}</div>${Number.isInteger(a)?`<div class="${a===q.correctIndex?'example-answer':'tip'}" role="status"><strong>${a===q.correctIndex?'Doğru':'Tekrar dene'}.</strong> ${math(q.explanation)} Doğru cevap: ${math((q.options||[])[q.correctIndex])} <button class="text-btn" data-retry="${esc(k)}">Yeniden dene</button></div>`:''}</article>`;}).join(''):'<p class="empty-state">Bu filtrede soru yok.</p>'}`;}
const sourceKey={K1:[['Kompleks sayılar','https://openstax.org/books/algebra-and-trigonometry-2e/pages/2-4-complex-numbers']],K2:[['Diziler','https://openstax.org/books/calculus-volume-2/pages/5-1-sequences']],K3:[['Tanım ve görüntü kümesi','https://www.buders.com/altsayfa/tanim_ve_goruntu_kumesi_bulma.html'],['Parçalı grafik','https://www.buders.com/altsayfa/parcali_fonksiyon_grafigi_cizme.html']],K4:[['Limit','https://www.buders.com/altsayfa/limit.html']],K5:[['Süreklilik','https://www.buders.com/altsayfa/sureklilik.html'],['Ara Değer Teoremi','https://www.buders.com/altsayfa/ara_deger_teoremi.html']],K6:[['Türev kuralları','https://www.buders.com/altsayfa/turev_kurallari.html']],K7:[['Türev uygulamaları','https://www.buders.com/altsayfa/turev_uygulamalari.html']],K8:[['Hiperbolik fonksiyonlar','https://www.buders.com/altsayfa/hiperbolik_fonksiyonlar.html']],K9:[['Rolle ve ODT','https://www.buders.com/altsayfa/rolle_ve_ortalama_deger_teoremi.html']],K10:[['Türev ve grafik şekli','https://openstax.org/books/calculus-volume-1/pages/4-5-derivatives-and-the-shape-of-a-graph']],K11:[['MIT OCW','https://ocw.mit.edu/courses/18-01sc-single-variable-calculus-fall-2010/']]};
function codes(s){const found=new Set();for(const m of String(s||'').matchAll(/K(\d+)(?:\s*[–-]\s*K(\d+))?/g)){const start=Number(m[1]),end=Number(m[2]||m[1]);for(let i=start;i<=end&&i<=11;i++)if(i>=1)found.add('K'+i);}return [...found].map(k=>`<span>${k}: ${sourceKey[k].map(([a,u])=>link(a,u)).join(' · ')}</span>`).join(' · ');}
const examFigure={
  19:'Yukarı açılan parabol, tepe noktası (−1, −2) ve simetri ekseni x = −1.',
  34:'Doğrunun (1, 0) ucu açık, parabolün (1, 2) ucu dolu.',
  35:'Doğru ve rasyonel parça (1, 2) noktasında, rasyonel parça ve karekök eğrisi (3, 4/3) noktasında birleşir.',
  50:'f′ grafiği −7 ve 5’te ekseni kesiyor, −2’de eksene dokunuyor.'
};
function examLine(line){
  if(line.startsWith('$$') && line.endsWith('$$'))return latex(line.slice(2,-2));
  return '<p>'+line.split(/(\$[^$]+\$)/g).map(part=>
    part.startsWith('$') ? latex(part.slice(1,-1),false) : esc(part)
  ).join('')+'</p>';
}
function examQuestion(q){
  const {number,title,source,prompt,steps,answer}=q;
  const label=examFigure[number];
  const graph=label ? `<figure class="exam-figure"><img src="exam-graphs/${number}.png" alt="${esc(label)}" loading="lazy">${number===50?'<figcaption>Kaynak grafiğin şematik çizimi</figcaption>':''}</figure>` : '';
  return `<article class="exam-question">
    <h3>${number}. ${esc(title)}${diffBadge(q.difficulty)}</h3>
    <div class="exam-prompt">${prompt.map(examLine).join('')}</div>
    ${number===50?graph:''}
    <p class="exam-source">${esc(source.kind)} · ${link(source.name+' · '+source.number,source.url)}</p>
    <details class="exam-solution">
      <summary>Adım adım çözümü göster</summary>
      <div class="exam-steps">${steps.map(examLine).join('')}${number!==50?graph:''}</div>
      <div class="exam-answer"><strong>Sonuç</strong>${examLine(answer)}</div>
      ${source.answerURL?`<p class="exam-source">${link('Kaynağın çözümü veya cevabı',source.answerURL)}</p>`:''}
    </details>
  </article>`;
}
function examPrep(id){
  if(!examTopics.length)return heading('Sınava Hazırlık','Soru seçkisi yüklenemedi.');
  const selected=examTopics.find(topic=>topic.id===id);
  const shown=selected?[selected]:examTopics;
  const count=examTopics.reduce((total,topic)=>total+topic.questions.length,0);
  return `${heading('Sınava Hazırlık',`Tüm dönem · 1–15. haftalar · ${count} çözümlü soru ve adım adım Türkçe çözüm`)}
    <nav class="plan-links exam-topics" aria-label="Hazırlık konuları">
      <a href="#exam-prep" ${!selected?'aria-current="page"':''}>Tümü</a>
      ${examTopics.map(topic=>`<a href="#exam-prep/${topic.id}" ${topic===selected?'aria-current="page"':''}>${esc(topic.label)}</a>`).join('')}
    </nav>
    ${shown.map(topic=>`<section class="exam-topic">
      <div class="section-heading"><h2>${esc(topic.title)}</h2><p>${topic.questions.length} soru</p></div>
      ${topic.questions.map(examQuestion).join('')}
    </section>`).join('')}`;
}
const boardPhoto=(note,number)=>`ders-notlari/${encodeURIComponent(note.id)}/tahta-${number}.jpg`;
function classNoteExample(note,example,number){
  const photos=[example.photo,example.photo2].filter(Boolean);
  return `<article class="exam-question">
    <h3>${number}. ${esc(example.title)}${example.mark?`<span class="class-note-mark">${esc(example.mark)}</span>`:''}</h3>
    <div class="exam-prompt">${example.prompt.map(examLine).join('')}</div>
    ${example.note?`<div class="tip">${esc(example.note)}</div>`:''}
    <details class="exam-solution">
      <summary>Çözümü göster</summary>
      <ol class="exam-steps">${example.steps.map(step=>`<li>${step.map(examLine).join('')}</li>`).join('')}</ol>
      <div class="exam-answer"><strong>Cevap</strong>${examLine(example.answer)}</div>
    </details>
    <p class="exam-source">${photos.map(photo=>`<a href="${boardPhoto(note,photo)}" target="_blank" rel="noopener">Tahta fotoğrafı ${photo} ↗</a>`).join(' · ')}</p>
  </article>`;
}
function classNotesPage(id){
  const note=classNotes.find(item=>item.id===id)||classNotes[0];
  if(!note)return heading('Hoca ders notları','Ders notları yüklenemedi.');
  const module=modules.find(item=>item.id===note.moduleId);
  const total=note.groups.reduce((sum,group)=>sum+group.examples.length,0);
  let number=0;
  return `${heading('Hoca ders notları',`${note.title} · tahtadan aktarılan ${total} örnek`)}
    ${classNotes.length>1?`<nav class="plan-links exam-topics" aria-label="Dersler">${classNotes.map(item=>`<a href="#ders-notlari/${encodeURIComponent(item.id)}" ${item===note?'aria-current="page"':''}>${esc(item.title)}</a>`).join('')}</nav>`:''}
    <section class="lesson-section">
      <h2>${esc(note.title)}</h2>
      <p class="exam-source">${esc(note.meta)}</p>
      ${note.intro.map(examLine).join('')}
      <div class="class-note-forms">${note.forms.map(form=>`<div class="class-note-form">
        <h3>${esc(form.title)}</h3>
        ${latex(form.name)}
        <div class="class-note-how">${form.how.map(formula=>latex(formula)).join('')}</div>
        <p>${esc(form.note)}</p>
      </div>`).join('')}</div>
      ${module?`<div class="plan-links"><a href="#module/${encodeURIComponent(module.id)}">${esc(module.title)} anlatımına git →</a></div>`:''}
    </section>
    ${note.groups.map(group=>`<section class="exam-topic">
      <div class="section-heading"><h2>${esc(group.title)}</h2><p>${group.examples.length} örnek</p></div>
      ${group.examples.map(example=>classNoteExample(note,example,++number)).join('')}
    </section>`).join('')}
    <section class="lesson-section">
      <h2>Tahta fotoğrafları</h2>
      <div class="class-note-photos">${note.photos.map((caption,index)=>`<figure class="exam-figure">
        <a href="${boardPhoto(note,index+1)}" target="_blank" rel="noopener"><img src="${boardPhoto(note,index+1)}" alt="${esc(caption)}" loading="lazy"></a>
        <figcaption>${index+1}. ${esc(caption)}</figcaption>
      </figure>`).join('')}</div>
    </section>`;
}
function ornekSinav(id){return window.ORNEK_SINAV_VIEW?window.ORNEK_SINAV_VIEW.render(window.MAT1_ORNEK_SINAV,id):'<div class="empty-state" role="alert">Örnek sınav soruları yüklenemedi.</div>';}
function criticalStudentNote(note){
  if(!note)return '';
  const {title,body,prompt,answer,formula,source,url,context}=note;
  return `<div class="critical-student-note">
    <p class="critical-student-label">Öğrenci notundan uyarlama</p>
    <h3>${esc(title)}</h3>
    <p>${math(body)}</p>
    <p class="critical-student-prompt">${math(prompt)}</p>
    <details>
      <summary>Çözümü göster</summary>
      <p>${math(answer)}</p>
      ${formula?`<div class="critical-formula">${latex(formula)}</div>`:''}
    </details>
    <p class="critical-student-source">${esc(context)} · ${link(source,url)}</p>
  </div>`;
}
function criticalFormulaSheet(id,sections){
  const items=criticalFormulas[id];
  if(!items||!items.length)return '';
  const groups=[];
  items.forEach(item=>{const last=groups[groups.length-1];if(last&&last.s===item.s)last.items.push(item);else groups.push({s:item.s,items:[item]});});
  return `<details class="critical-sheet" open>
    <summary>Formül hatırlatıcı <span>${items.length} formül</span></summary>
    ${groups.map(group=>`<div class="critical-sheet-group">
      <h3><a href="#module/${encodeURIComponent(id)}/${Number(group.s)}">${esc(sections[group.s]?.title||'Konu')}</a></h3>
      <div class="critical-sheet-grid">${group.items.map(item=>`<div class="critical-sheet-item">
        <p class="critical-sheet-label">${esc(item.l)}</p>
        <div class="critical-formula">${latex(item.f)}</div>
        ${item.n?`<p class="critical-sheet-note">${math(item.n)}</p>`:''}
      </div>`).join('')}</div>
    </div>`).join('')}
  </details>`;
}
function criticalModule(module){
  const {id,title}=module;
  const {week,takeaway,overview,points,formulaSheet,examPatterns,trap,traps}=criticalNotes.get(id);
  const detailed=!!criticalFormulas[id]?.length;
  const trapList=traps||[];
  return `<section class="critical-module${detailed?' is-detailed':''}" aria-labelledby="critical-${esc(id)}">
    <div class="critical-module-head">
      ${week?`<span class="critical-week-pill">${esc(week)}</span>`:'<span></span>'}
      <div class="critical-head-links"><a href="#module/${encodeURIComponent(id)}">Konu anlatımına git →</a><a href="#questions/${encodeURIComponent(id)}">Soru bankası →</a>${vize2FinalIds.has(id)?`<a href="#ornek-sinav/${id==='curve-analysis'?'final':'v2'}">Örnek sınav soruları →</a>`:''}</div>
    </div>
    <h2 id="critical-${esc(id)}">${esc(title)}</h2>
    <p class="critical-takeaway">${math(takeaway)}</p>
    ${overview?.length?`<div class="critical-overview"><span class="critical-overview-label">Konu Özeti ve Yol Haritası</span>${overview.map(par=>`<p>${math(par)}</p>`).join('')}</div>`:''}
    <h3 class="critical-subhead">Alt Konu Özetleri (${points.length} başlık)</h3>
    <ul class="critical-points">
      ${points.map(point=>`<li${point.examCritical?' class="is-exam-critical"':''}>
        <h3><a href="#module/${encodeURIComponent(id)}/${Number(point.section)}">${esc(point.title)}</a>${point.examCritical?'<span class="critical-exam-badge">Sınavda kritik</span>':''}</h3>
        <p>${math(point.body)}</p>
        ${point.formula?`<div class="critical-formula">${latex(point.formula)}</div>`:''}
        ${point.example?`<div class="critical-mini-example"><strong>Hızlı örnek</strong><p>${math(point.example)}</p>${point.exampleFormula?`<div class="critical-formula">${latex(point.exampleFormula)}</div>`:''}</div>`:''}
      </li>`).join('')}
    </ul>
    ${criticalFormulaSheet(id,module.sections||[])}
    ${formulaSheet?.length?`<h3 class="critical-subhead">Türev, ln ve Trigonometri Kritik Not Paketi</h3><div class="critical-sheets">${formulaSheet.map(sheet=>`<article class="critical-sheet-card">${sheet.badge?`<span class="critical-sheet-badge">${esc(sheet.badge)}</span>`:''}<h4>${esc(sheet.title)}</h4><p>${math(sheet.body)}</p>${(sheet.formulas||[]).map(f=>`<div class="critical-formula">${latex(f)}</div>`).join('')}</article>`).join('')}</div>`:''}
    ${examPatterns?.length?`<h3 class="critical-subhead">Sorularda Çıkan Kalıplar ve Çözüm Hamleleri</h3><div class="critical-patterns">${examPatterns.map(pat=>`<article class="critical-pattern-card"><h4>${esc(pat.title)}</h4>${pat.when?`<p class="critical-pattern-when">${math(pat.when)}</p>`:''}<ol class="critical-pattern-steps">${(pat.steps||[]).map(st=>`<li>${math(st)}</li>`).join('')}</ol>${pat.formula?`<div class="critical-formula">${latex(pat.formula)}</div>`:''}</article>`).join('')}</div>`:''}
    <div class="critical-trap"><strong>Kritik Tuzaklar ve İşaret Kontrolü</strong>${detailed||!trapList.length?`<p>${math(trap)}</p>`:''}${trapList.length?`<ul class="critical-trap-list">${trapList.map(t=>`<li>${math(t)}</li>`).join('')}</ul>`:''}</div>
    ${criticalStudentNote(criticalStudentNotes[id])}
  </section>`;
}
// Kutuya sığmayan formülü en çok %72'ye kadar küçültür; kalan taşma kutu içinde kaydırılır.
function fitCriticalFormulas(){
  const boxes=[...(main.querySelectorAll?.('.critical-formula .katex-display')||[])];
  boxes.forEach(box=>{if(box.style)box.style.fontSize='';});
  const sizes=boxes.map(box=>[box,box.clientWidth,box.scrollWidth]);
  sizes.forEach(([box,room,need])=>{if(room&&need>room+1)box.style.fontSize=`${Math.max(.72,Math.floor(room/need*98)/100)}em`;});
}
const vize2FinalIds=new Set(['transcendentals','lhopital-extrema','curve-analysis']);
function criticalSummary(id){
  const available=modules.filter(module=>criticalNotes.has(module.id));
  if(!available.length)return heading('Kritik Özet','Özetler yüklenemedi.');
  const isLater=id==='vize2-final',isFocus=id==='odak';
  const selected=available.find(module=>module.id===id);
  const shown=isLater?available.filter(module=>vize2FinalIds.has(module.id)):isFocus?available.filter(module=>!['numbers','sequences'].includes(module.id)):selected?[selected]:available;
  const current=on=>on?' aria-current="page"':'';
  return `${heading('Kritik Konu Özeti ve Sınav Notları','Konu özetleri, formül hatırlatıcı, hızlı örnekler, sorularda çıkan kalıplar ve kritik tuzaklar.')}
    <section class="critical-intro-banner">
      <span class="eyebrow">KAPSAMLI KONU ÖZETİ · 4–15. HAFTA ODAKLI</span>
      <h2>Tanım, teorem şartı, türev–ln–trigonometri tabloları ve soru kalıpları bir arada.</h2>
      <p>3. hafta sonrası konular alt başlıklarıyla baştan sona özetlendi; 2. vize ve final modüllerinde ayrıca formül hatırlatıcı ve her alt konu için hızlı örnek var. <strong>4–15. Haftalar (Odak)</strong> ya da <strong>2. Vize &amp; Final</strong> filtresiyle listeyi daraltabilirsin.</p>
    </section>
    <nav class="plan-links critical-topics" aria-label="Kritik özet konuları">
      <a href="#critical-summary"${current(!selected&&!isLater&&!isFocus)}>Tümü</a>
      <a href="#critical-summary/odak"${current(isFocus)}>4–15. Haftalar (Odak)</a>
      <a href="#critical-summary/vize2-final"${current(isLater)}>2. Vize &amp; Final</a>
      ${available.map(module=>`<a href="#critical-summary/${encodeURIComponent(module.id)}"${current(module===selected)}>${esc(module.shortTitle||module.title)}</a>`).join('')}
    </nav>
    <p class="critical-legend"><span class="critical-exam-badge" style="margin-left:0">Sınavda kritik</span> etiketli maddeler sınavda sık sorulan ya da sık puan kaybettiren kurallardır. Madde başlığına tıklayınca ilgili konu anlatımı açılır.</p>
    ${shown.map(criticalModule).join('')}`;
}
function plan(){const total=phases.reduce((n,p)=>n+(p.sessions||[]).length,0);return `${heading('Çalışma planın',`${phases.length} aşama, ${total} oturum. Tarihleri kendi sınav takvimine göre yerleştir.`)}<div class="plan-intro"><div><h2>Düzenli ilerle.</h2><p>Haftada 5 gün, normal oturumda 60–90 dakika önerilir. Denemeler hazırlık alıştırmasıdır. Hatalarını 1, 3 ve 7 gün sonra yeniden çöz.</p></div></div>${scopeNote()}<p>${esc(study.plan?.scopeNote||'')}</p><nav class="plan-links" aria-label="Plan aşamaları">${phases.map((p,i)=>`<a href="#plan/${i}">${esc(p.title)} ↓</a>`).join('')}</nav>${phases.map((p,pi)=>`<section id="plan-${pi}" tabindex="-1"><div class="section-heading"><h2>${esc(p.title)}</h2><p data-plan-count="${pi}">${(p.sessions||[]).filter((s,i)=>state.planChecks.includes(`${pi}-${i}`)).length} / ${(p.sessions||[]).length} tamamlandı</p></div><div class="plan-grid">${(p.sessions||[]).map((s,i)=>`<section class="plan-day"><label><input type="checkbox" data-plan="${pi}-${i}" ${state.planChecks.includes(`${pi}-${i}`)?'checked':''}> <span class="day-label">${esc(s.session)}. OTURUM</span></label><h3>${esc(s.objective)}</h3><p>Uygulama: ${esc(s.practiceTarget)}</p><p>Kaynak: ${esc(s.sources)}</p><div class="plan-links">${codes(s.sources)}</div></section>`).join('')}</div></section>`).join('')}`;}
function videoArchive(){
 const total=sources.reduce((n,source)=>n+(source.videoLinks||[]).length,0);
 const done=sources.reduce((n,source,si)=>n+(source.videoLinks||[]).filter((v,vi)=>state.videoChecks.includes(`${si}-${vi}`)).length,0);
 return `${sources.map((source,si)=>{const videos=source.videoLinks||[];if(!videos.length)return '';return `<details class="lesson-section"><summary>${esc(source.title)} · ${videos.length} video</summary><p>${esc(source.summary)}</p><p>${link('Kaynak sayfasını aç',source.url)}</p>${videos.map((video,vi)=>{const k=`${si}-${vi}`;return `<div class="guide-copy"><label><input type="checkbox" data-video="${k}" ${state.videoChecks.includes(k)?'checked':''}> ${link(video.title,video.url)}</label></div>`;}).join('')}</details>`;}).join('')}<p data-video-count>${done} / ${total} arşiv videosu işaretlendi</p>`;
}
function selectedVideos(){return (window.MAT1_YOUTUBE_GUIDE?.phases||[]).flatMap(phase=>phase.groups.flatMap(group=>group.videos));}
function updateVideoProgress(){
 const guide=window.MAT1_YOUTUBE_GUIDE;if(!guide)return;
 const total=selectedVideos();
 for(const counter of main.querySelectorAll('[data-curated-count]')){
  const phaseId=counter.dataset.curatedCount;
  const videos=phaseId==='all'?total:(guide.phases.find(phase=>phase.id===phaseId)?.groups||[]).flatMap(group=>group.videos);
  counter.textContent=`${videos.filter(video=>state.videoChecks.includes(video.checkKey)).length} / ${videos.length} video tamamlandı`;
 }
 for(const counter of main.querySelectorAll('[data-video-group-count]')){
  const group=guide.phases.flatMap(phase=>phase.groups).find(item=>item.id===counter.dataset.videoGroupCount);
  if(group)counter.textContent=`${group.videos.filter(video=>state.videoChecks.includes(video.checkKey)).length} / ${group.videos.length}`;
 }
 for(const checkbox of main.querySelectorAll('[data-video]'))checkbox.checked=state.videoChecks.includes(checkbox.dataset.video);
}
function youtube(selectedGroup){
 const guide=window.MAT1_YOUTUBE_GUIDE;if(!guide)return `${heading('YouTube rehberi','Konuya göre video kaynakları.')}${videoArchive()}`;
 const videos=selectedVideos(),completed=list=>list.filter(video=>state.videoChecks.includes(video.checkKey)).length;
 let order=0;
 return `${heading('MAT1 YouTube çalışma sırası.',`${videos.length} video · 1. vize, 2. vize ve final için konu konu ilerle.`)}
 <section class="video-route-intro"><span class="eyebrow">ÖNERİLEN İZLEME SIRASI</span><p>${esc(guide.studyMethod)}</p><strong data-curated-count="all">${completed(videos)} / ${videos.length} video tamamlandı</strong><nav class="plan-links" aria-label="YouTube çalışma aşamaları">${guide.phases.map(phase=>`<a href="#youtube/${esc(phase.id)}">${esc(phase.title)} ↓</a>`).join('')}</nav><details><summary>Kaynak ve kapsam bilgisi</summary><p>${esc(guide.note)}</p></details></section>
 ${guide.phases.map(phase=>{const phaseVideos=phase.groups.flatMap(group=>group.videos);return `<section class="video-phase" id="youtube-${esc(phase.id)}" tabindex="-1"><h2>${esc(phase.title)}</h2><p>${esc(phase.description)}</p><p data-curated-count="${esc(phase.id)}">${completed(phaseVideos)} / ${phaseVideos.length} video tamamlandı</p>${phase.groups.map((group,gi)=>`<details class="lesson-section video-group" id="youtube-${esc(group.id)}" tabindex="-1" ${gi===0||group.id===selectedGroup?'open':''}><summary><span>${group.weeks?.length?`Hafta ${esc(group.weeks.join('–'))} · `:''}${esc(group.title)}</span> <small data-video-group-count="${esc(group.id)}">${completed(group.videos)} / ${group.videos.length}</small></summary>${group.note?`<p class="video-group-note">${esc(group.note)}</p>`:''}<ol class="video-route-list" start="${order+1}">${group.videos.map(video=>{order++;return `<li><input type="checkbox" data-video="${esc(video.checkKey)}" aria-label="${esc(video.title)} tamamlandı" ${state.videoChecks.includes(video.checkKey)?'checked':''}><span class="video-order" aria-hidden="true">${String(order).padStart(2,'0')}</span><div>${link(video.title,video.url)}<div class="video-route-meta">${esc(video.channel)} · ${video.kind==='uygulama'?'Soru çözümü':'Konu anlatımı'}${video.language?` · ${esc(video.language)}`:''}${video.optional?' · İsteğe bağlı':''}</div></div></li>`;}).join('')}</ol><div class="video-task"><strong>İzledikten sonra:</strong> ${esc(group.task)}</div><a class="text-btn" href="#module/${esc(group.moduleId)}${Number.isInteger(group.sectionIndex)?'/'+group.sectionIndex:''}">Konu anlatımı ve sorulara git →</a></details>`).join('')}</section>`;}).join('')}
 <section class="lesson-section"><h2>Finalde önceki konuları da tekrar et.</h2><p>Yanlış yaptığın soruya göre ilk iki aşamadaki videoya dön. Sonra çalışma planındaki denemeleri çöz ve hata günlüğünü güncelle.</p><a class="primary-btn" href="#plan/2">Final çalışma planına git →</a></section>
 <details class="lesson-section video-archive"><summary>Ek video arşivi</summary><p>Ana sıraya ek soru ve tekrar kaynağı. Bu genel kaynak listelerinde MAT1001 dışında kalan başlıklar da bulunabilir; konu seçerek ilerle.</p>${videoArchive()}</details>`;
}
function sourcesPage(){const seen=new Set();const all=[...(content.sources||[]),...sources].filter(source=>{const url=safeURL(source.url);if(!url||seen.has(url))return false;seen.add(url);return true;});return `${heading('Bilginin geldiği yer','Ders bilgisi ve çalışma kaynakları.')}<p>${esc(study.sources?.note||'')}</p><div class="source-grid">${all.map(s=>`<article class="source-card"><h2>${esc(s.title)}</h2><p>${esc(s.note||s.summary||'')}</p>${link('Kaynağı aç',s.url)}</article>`).join('')}</div><div class="lesson-section"><p>Alıştırmalar çalışma amacıyla hazırlanmıştır; YTÜ çıkmış sınav sorusu oldukları iddia edilmez. Video içerikleri izlenmedi.</p></div>${scopeNote()}<button class="reset-btn" id="reset-all">Bu cihazdaki MAT1 ilerlemesini sıfırla</button>`;}
function notes(){
 const qn=window.MAT1_QUICK_NOTES;
 if(!qn)return `${heading('Temel bilgiler','Matematik 1 çalışırken elinin altında bulunsun.')}<div class="notes-grid"><section class="lesson-section"><h2>Cebir ve tanım kümesi</h2><p>Payda sıfır olamaz; reel sayılarda çift dereceli kökün içi negatif olamaz. Logaritmanın argümanı pozitif olmalıdır.</p><div class="formula">${latex('a^2-b^2=(a-b)(a+b)')}</div></section><section class="lesson-section"><h2>Trigonometri</h2><p>Radyan kullan. Temel özdeşlik ve özel açıları hatırla.</p><div class="formula">${latex('\\sin^2 x+\\cos^2 x=1')}</div></section><section class="lesson-section"><h2>Limit ve süreklilik</h2><p>İki yönlü limit için sağ ve sol limit eşit olmalı. Süreklilik için bu limit fonksiyon değerine eşit olmalı.</p></section><section class="lesson-section"><h2>Türev kuralları</h2><div class="formula">${latex('(fg)\'=f\'g+fg\',\\qquad (f\\circ g)\'=(f\'\\circ g)g\'')}</div><p>Grafik analizinde tanım kümesini, kritik noktaları, uç noktaları ve işaret değişimlerini kontrol et.</p></section></div>`;
 return `${heading('Temel bilgiler ve hızlı formül özeti','MAT1001 çalışırken özel açılar, limit kalıpları ve türev kuralları elinin altında bulunsun.')}<div class="notes-intro"><span class="pill">HIZLI HATIRLATMA</span><p>Özel açıları ve temel özdeşlikleri gözden geçir; ardından modül bazlı formül kartlarına ve birleşik örneklere bak.</p></div><h2 class="examples-title">Özel açı tablosu</h2><section class="lesson-section"><h2>Sık kullanılan trigonometrik değerler</h2><div class="notes-table-wrap"><table class="notes-table"><caption>Radyan açılarda sin, cos ve tan değerleri</caption><thead><tr>${['Derece','Radyan','sin θ','cos θ','tan θ'].map(t=>`<th scope="col">${t}</th>`).join('')}</tr></thead><tbody>${qn.angles.map(row=>`<tr>${row.map((v,i)=>i===0?`<th scope="row">${v}</th>`:`<td>${v}</td>`).join('')}</tr>`).join('')}</tbody></table></div></section>${qn.groups.map(g=>`<h2 class="examples-title">${esc(g.title)}</h2><div class="notes-grid">${g.cards.map(c=>`<section class="lesson-section"><h2>${esc(c.title)}</h2><p>${math(c.body)}</p><div class="formula notes-formula">${(Array.isArray(c.formulaLatex)?c.formulaLatex:[c.formulaLatex]).map(f=>latex(f)).join('')}</div>${c.tip?`<div class="tip"><strong>Aklında kalsın:</strong> ${math(c.tip)}</div>`:''}</section>`).join('')}</div>`).join('')}<h2 class="examples-title">Formülleri birlikte kullanalım</h2>${(qn.examples||[]).map(e=>`<section class="lesson-section"><h2>${esc(e.title)}</h2><p class="example-question">${math(e.question)}</p><ol class="notes-steps">${e.steps.map(st=>`<li>${math(st)}</li>`).join('')}</ol>${e.formulaLatex?`<div class="guide-equation">${(Array.isArray(e.formulaLatex)?e.formulaLatex:[e.formulaLatex]).map(x=>latex(x)).join('')}</div>`:''}<div class="example-answer">${math(e.answer)}</div></section>`).join('')}`;
}
function render(){let parts;try{parts=location.hash.slice(1).split('/').map(decodeURIComponent);}catch{parts=['dashboard'];}let [route,id,section]=parts;if(!route)route='dashboard';if(!items.some(x=>x[0]===route)&&route!=='module')route='dashboard';nav.innerHTML=items.map(([r,t])=>`<a class="nav-link ${r===route||(route==='module'&&r==='topics')?'active':''}" href="#${r}" ${r===route?'aria-current="page"':''}>${icon(r)}<span>${esc(t)}</span>${r==='questions'?`<span class="nav-count">${questions.length}</span>`:''}</a>`).join('');const pageName=items.find(x=>x[0]===route)?.[1] || 'Konu anlatımları';if(breadcrumb)breadcrumb.textContent=pageName;document.title=pageName+' · MAT1';const views={dashboard,scope,topics,mindmap:()=>mindmap(id),module:()=>lesson(id),questions:()=>quiz(id),'critical-summary':()=>criticalSummary(id),'ders-notlari':()=>classNotesPage(id),'exam-prep':()=>examPrep(id),'ornek-sinav':()=>ornekSinav(id),plan,youtube:()=>youtube(id),notes,sources:sourcesPage};main.innerHTML=views[route]();if(route==='critical-summary'){fitCriticalFormulas();document.fonts?.ready?.then(fitCriticalFormulas);}if(route==='module' && /^\d+$/.test(section||'')){const target=document.getElementById('section-'+section);if(target)requestAnimationFrame(()=>{target.scrollIntoView();target.focus({preventScroll:true});});}else{const initialTarget=route==='mindmap'&&id?document.getElementById('map-detail-title'):route==='plan'&&/^\d+$/.test(id||'')?document.getElementById('plan-'+id):route==='youtube'&&id?document.getElementById('youtube-'+id):null;if(initialTarget)requestAnimationFrame(()=>{initialTarget.scrollIntoView();initialTarget.focus({preventScroll:true});});}if(!storageAvailable)notice('İlerleme bu oturumda tutuluyor; tarayıcıya kaydedilemedi.');}
main.addEventListener('input',e=>{if(e.target.id==='module-search'){const term=e.target.value.toLocaleLowerCase('tr');document.getElementById('module-list').innerHTML=cards(modules.filter(m=>[m.title,m.description,...(m.sections||[]).map(s=>s.title)].join(' ').toLocaleLowerCase('tr').includes(term)));}});
main.addEventListener('change',e=>{const t=e.target;if(t.dataset.plan!==undefined||t.dataset.video!==undefined){const field=t.dataset.plan!==undefined?'planChecks':'videoChecks',k=t.dataset.plan??t.dataset.video;state[field]=state[field].filter(x=>x!==k);if(t.checked)state[field].push(k);save();if(field==='planChecks'){const pi=Number(k.split('-')[0]),sessions=phases[pi]?.sessions||[],counter=main.querySelector(`[data-plan-count="${pi}"]`);if(counter)counter.textContent=`${sessions.filter((s,i)=>state.planChecks.includes(`${pi}-${i}`)).length} / ${sessions.length} tamamlandı`;}else{const counter=main.querySelector('[data-video-count]'),total=sources.reduce((n,s)=>n+(s.videoLinks||[]).length,0),done=sources.reduce((n,s,si)=>n+(s.videoLinks||[]).filter((v,vi)=>state.videoChecks.includes(`${si}-${vi}`)).length,0);if(counter)counter.textContent=`${done} / ${total} arşiv videosu işaretlendi`;updateVideoProgress();}return;}if(t.id==='quiz-filter'){filter=t.value;const next=filter==='all'?'#questions':`#questions/${encodeURIComponent(filter)}`;if(location.hash===next){render();document.getElementById('quiz-filter')?.focus();}else{pendingFocus='quiz-filter';location.hash=next;}}if(t.id==='quiz-difficulty'){difficulty=t.value;render();document.getElementById('quiz-difficulty')?.focus();}if(t.id==='quiz-mode'){mode=t.value;render();document.getElementById('quiz-mode')?.focus();}});
main.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(window.ORNEK_SINAV_VIEW?.click(b,window.MAT1_ORNEK_SINAV,()=>{const y=window.scrollY;main.innerHTML=ornekSinav();window.scrollTo?.(0,y);}))return;if(b.dataset.complete){const id=b.dataset.complete;state.completed=state.completed.includes(id)?state.completed.filter(x=>x!==id):[...state.completed,id];save();render();main.querySelector('[data-complete]')?.focus();}else if(b.dataset.answer){const key=b.dataset.answer;state.answers[key]=Number(b.dataset.index);save();render();focusQuestion(key);}else if(b.dataset.retry){const key=b.dataset.retry;delete state.answers[key];save();render();focusQuestion(key);}else if(b.id==='reset-answers'){state.answers={};save();render();}else if(b.id==='reset-all'&&confirm('MAT1 ilerlemesini bu cihazda sıfırlamak istiyor musun?')){state.completed=[];state.answers={};state.planChecks=[];state.videoChecks=[];save();render();notice('MAT1 ilerlemesi sıfırlandı.');}});
document.querySelector('.skip-link')?.addEventListener('click',e=>{e.preventDefault();main.focus();main.scrollIntoView();});
let pendingFocus='';
function focusQuestion(key){const card=[...main.querySelectorAll('[data-question]')].find(el=>el.dataset.question===key);(card||document.getElementById('quiz-mode')||main).focus({preventScroll:true});}
let fitTimer;
window.addEventListener('resize',()=>{clearTimeout(fitTimer);fitTimer=setTimeout(fitCriticalFormulas,120);});
window.addEventListener('hashchange',()=>{render();if(pendingFocus){document.getElementById(pendingFocus)?.focus({preventScroll:true});pendingFocus='';return;}const parts=location.hash.slice(1).split('/');if(parts[0]==='module'&&/^\d+$/.test(parts[2]||''))return;const target=parts[0]==='mindmap'&&parts[1]?document.getElementById('map-detail-title'):parts[0]==='plan'&&/^\d+$/.test(parts[1]||'')?document.getElementById('plan-'+parts[1]):parts[0]==='youtube'&&parts[1]?document.getElementById('youtube-'+parts[1]):null;if(target){target.scrollIntoView();target.focus({preventScroll:true});}else{window.scrollTo(0,0);main.focus({preventScroll:true});}});render();
})();
