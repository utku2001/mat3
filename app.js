(() => {
'use strict';
const content = window.MAT3_CONTENT;
const main = document.getElementById('main');
const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const mathText = value => window.MAT3_MATH ? window.MAT3_MATH.inlineEscaped(esc(value)) : esc(value);
const renderLatex = (latex, display=true) => {
 try { return window.katex.renderToString(latex, {displayMode:display,throwOnError:true,strict:'ignore',trust:false}); }
 catch { return esc(latex); }
};
const formulaHTML = section => section.formulaLatex ? (Array.isArray(section.formulaLatex)?section.formulaLatex:[section.formulaLatex]).map(x=>renderLatex(x)).join('') : window.MAT3_MATH?.formula(section) || esc(section.formula);
const iconPaths = {
 grid:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
 book:'<path d="M12 5v16M3 3c4-1 7 0 9 2 2-2 5-3 9-2v16c-4-1-7 0-9 2-2-2-5-3-9-2z"/>',
 quiz:'<rect x="4" y="3" width="16" height="18" rx="2"/><path d="m8 9 2 2 4-4M8 16h8"/>',
 calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4m10-4v4M3 11h18m-13 5h2m4 0h2"/>',
 arrow:'<path d="M5 12h14m-6-6 6 6-6 6"/>',
 link:'<path d="M14 3h7v7m0-7L10 14M10 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5"/>',
 clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
 check:'<path d="m5 12 4 4L19 6"/>',
 spark:'<path d="m12 2 2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5z"/>',
 search:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/>',
 info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6m0-10v1"/>',
 sources:'<path d="M5 3h11l3 3v15H5zM8 9h8m-8 4h8m-8 4h5"/>',
 critical:'<path d="M5 3h14v18H5zM8 8h8m-8 4h8m-8 4h4"/>',
 learn:'<path d="M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.3 1 2.1V17h6v-.2c0-.8.4-1.6 1-2.1A7 7 0 0 0 12 2z"/>',
 map:'<circle cx="12" cy="12" r="3"/><circle cx="4" cy="4" r="2"/><circle cx="20" cy="4" r="2"/><circle cx="4" cy="20" r="2"/><circle cx="20" cy="20" r="2"/><path d="m6 6 4 4m4 0 4-4M6 18l4-4m4 0 4 4"/>'
};
const icon = name => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${iconPaths[name] || iconPaths.book}</svg>`;
if (!content || !Array.isArray(content.modules)) {main.innerHTML='<div class="error-state"><h1>Çalışma alanı yüklenemedi.</h1><p>index.html ile content.js dosyasının aynı klasörde olduğundan emin ol ve sayfayı yeniden aç.</p></div>'; return;}
let saved;
try { saved = JSON.parse(localStorage.getItem('mat3-progress-v1') || '{}'); } catch { saved = {}; }
const state = {guideChecks:Array.isArray(saved?.guideChecks) ? saved.guideChecks : [], completed:Array.isArray(saved?.completed) ? saved.completed : [], answers:saved?.answers && typeof saved.answers === 'object' ? saved.answers : {}};
let storageAvailable = true;
const persist = () => {try {localStorage.setItem('mat3-progress-v1',JSON.stringify(state));} catch {storageAvailable=false;}};
const modules = content.modules;
const allQuestions = modules.flatMap(m => (m.questions || []).map(q => ({...q,module:m})));
const questionKey = q => `${q.module.id}:${q.id}`;
const score = () => allQuestions.filter(q => state.answers[questionKey(q)] === q.correctIndex).length;
const answered = () => allQuestions.filter(q => Number.isInteger(state.answers[questionKey(q)] )).length;
const moduleSymbols={polar:'r, θ',vectors:'v⃗',limits:'lim',partials:'∂',gradient:'∇',extrema:'λ','double-integrals':'∬','polar-jacobian':'J','triple-integrals':'∭','line-integrals':'∮'};
const navItems=[['dashboard','grid','Genel bakış'],['scope','sources','Sınav kapsamı'],['mindmap','map','Zihin haritası'],['topics','book','Konu anlatımları'],['critical-summary','critical','Kritik Özet'],['soru-ile-ogren','learn','Soru ile Öğren'],['questions','quiz','Soru bankası'],['hoca-cozumu','book','Hoca Çözümü Mat 3'],['ornek-sinav','quiz','Örnek sınav soruları'],['plan','calendar','Çalışma planı'],['youtube','book','YouTube rehberi'],['notes','spark','Bilmen gerekenler'],['sources','sources','Kaynaklar']];
let quizFilter='all', quizMode='all', quizDifficulty='all';
const diffLabels={kolay:'Kolay',orta:'Orta',zor:'Zor'};
const diffBadge=d=>diffLabels[d]?`<span class="diff-badge diff-${esc(d)}">${diffLabels[d]}</span>`:'';
function scopeNote(){return `<div class="scope-note">${icon('info')}<span>${esc(content.scopeNote || "Kesin 1. vize kapsamı doğrulanmadı; hocanın açıkladığı kapsamı esas al.")}</span></div>`;}
// Maddeler, formüller ve kaynaklı not MAT3_CRITICAL'dan; hafta, genel bakış, kalıp ve tuzaklar MAT3_CRITICAL_SUMMARY'den gelir.
const criticalExtras=new Map((window.MAT3_CRITICAL_SUMMARY||[]).map(note=>[note.id,note]));
const criticalNotes=new Map((window.MAT3_CRITICAL||[]).map(note=>[note.id,{...criticalExtras.get(note.id),...note}]));
function criticalCallout(){return criticalNotes.size?`<a class="mindmap-callout" href="#critical-summary">${icon('critical')}<span><strong>Kritik Konu Özetleri</strong><span>Kurallar, sorularda çıkan ln/trigonometri kalıpları ve sık yapılan hatalar.</span></span>${icon('arrow')}</a>`:'';}
function criticalLink(id){return criticalNotes.has(id)?`<div class="plan-links" style="margin:0 0 18px"><a href="#critical-summary/${esc(id)}">Bu konunun kritik özeti →</a></div>`:'';}
function soruIleOgrenLink(id){return window.MAT3_SORU_ILE_OGREN?.modules?.[id]?`<a class="sio-module-cta" href="#soru-ile-ogren/${esc(id)}">${icon('learn')}<span><strong>Bu konuyu soru çözerek öğren</strong><span>Adım adım strateji, gerekçeli çözüm ve pekiştirme soruları</span></span>${icon('arrow')}</a>`:'';}
function soruIleOgrenCallout(){const count=window.MAT3_SORU_ILE_OGREN?.items?.length;return count?`<a class="sio-dash-callout" href="#soru-ile-ogren">${icon('learn')}<span><strong>Soru ile Öğren · 2. Vize &amp; Final</strong><span>${count} rehberli problemle strateji kur, gerekçeli adımları aç, pekiştir</span></span>${icon('arrow')}</a>`:'';}
function criticalStudentNote(note){
 if(!note)return '';
 const {title,body,prompt,answer,formula,source,url,context}=note;
 const safeUrl=/^https:\/\//.test(url||'')?url:'';
 return `<div class="critical-student-note">
  <p class="critical-student-label">${source?'Örnek sınav sorusundan uyarlama':'Ders ve sınav notundan kontrol'}</p>
  <h3>${esc(title)}</h3>
  <p>${mathText(body)}</p>
  <p class="critical-student-prompt">${mathText(prompt)}</p>
  <details>
   <summary>Çözümü göster</summary>
   <p>${mathText(answer)}</p>
   ${formula?`<div class="critical-formula">${renderLatex(formula)}</div>`:''}
  </details>
  <p class="critical-student-source">${esc(context)}${source?' · ':''}${safeUrl?`<a href="${esc(safeUrl)}" target="_blank" rel="noopener">${esc(source)}</a>`:esc(source||'')}</p>
 </div>`;
}
const criticalFormulas=window.MAT3_CRITICAL_FORMULAS||{};
function criticalFormulaSheet(id,sections){
 const items=criticalFormulas[id];
 if(!items||!items.length)return '';
 const groups=[];
 items.forEach(item=>{const last=groups[groups.length-1];if(last&&last.s===item.s)last.items.push(item);else groups.push({s:item.s,items:[item]});});
 return `<details class="critical-sheet" open>
  <summary>Formül hatırlatıcı <span>${items.length} formül</span></summary>
  ${groups.map(group=>`<div class="critical-sheet-group">
   <h3><a href="#module/${esc(id)}/${Number(group.s)}">${esc(sections[group.s]?.title||'Konu')}</a></h3>
   <div class="critical-sheet-grid">${group.items.map(item=>`<div class="critical-sheet-item">
    <p class="critical-sheet-label">${esc(item.l)}</p>
    <div class="critical-formula">${renderLatex(item.f)}</div>
    ${item.n?`<p class="critical-sheet-note">${mathText(item.n)}</p>`:''}
   </div>`).join('')}</div>
  </div>`).join('')}
 </details>`;
}
function criticalModule(module){
 const {id,title}=module;
 const {week,takeaway,overview,points,formulaSheet,examPatterns,trap,traps,studentNote}=criticalNotes.get(id);
 const detailed=!!criticalFormulas[id]?.length;
 const trapList=traps||[];
 return `<section class="critical-module${detailed?' is-detailed':''}" aria-labelledby="critical-${esc(id)}">
  <div class="critical-module-head">
   ${week?`<span class="critical-week-pill">${esc(week)}</span>`:'<span></span>'}
   <div class="critical-head-links"><a href="#module/${esc(id)}">Konu anlatımına git →</a><a href="#questions/${esc(id)}">Soru bankası →</a></div>
  </div>
  <h2 id="critical-${esc(id)}">${esc(title)}</h2>
  <p class="critical-takeaway">${mathText(takeaway)}</p>
  ${overview?.length?`<div class="critical-overview"><span class="critical-overview-label">Konu Özeti ve Yol Haritası</span>${overview.map(par=>`<p>${mathText(par)}</p>`).join('')}</div>`:''}
  <h3 class="critical-subhead">Alt Konu Özetleri (${points.length} başlık)</h3>
  <ul class="critical-points">
   ${points.map(point=>`<li${point.examCritical?' class="is-exam-critical"':''}>
    <h3><a href="#module/${esc(id)}/${Number(point.section)}">${esc(point.title)}</a>${point.examCritical?'<span class="critical-exam-badge">Sınavda kritik</span>':''}</h3>
    <p>${mathText(point.body)}</p>
    ${point.formula?`<div class="critical-formula">${renderLatex(point.formula)}</div>`:''}
   </li>`).join('')}
  </ul>
  ${criticalFormulaSheet(id,module.sections||[])}
  ${formulaSheet?.length?`<h3 class="critical-subhead">Kısmi Türev, ln, Trigonometri ve İntegral Kritik Not Paketi</h3><div class="critical-sheets">${formulaSheet.map(sheet=>`<article class="critical-sheet-card">${sheet.badge?`<span class="critical-sheet-badge">${esc(sheet.badge)}</span>`:''}<h4>${esc(sheet.title)}</h4><p>${mathText(sheet.body)}</p>${(sheet.formulas||[]).map(f=>`<div class="critical-formula">${renderLatex(f)}</div>`).join('')}</article>`).join('')}</div>`:''}
  ${examPatterns?.length?`<h3 class="critical-subhead">Sorularda Çıkan Kalıplar ve Çözüm Hamleleri</h3><div class="critical-patterns">${examPatterns.map(pat=>`<article class="critical-pattern-card"><h4>${esc(pat.title)}</h4>${pat.when?`<p class="critical-pattern-when">${mathText(pat.when)}</p>`:''}<ol class="critical-pattern-steps">${(pat.steps||[]).map(st=>`<li>${mathText(st)}</li>`).join('')}</ol>${pat.formula?`<div class="critical-formula">${renderLatex(pat.formula)}</div>`:''}</article>`).join('')}</div>`:''}
  <div class="critical-trap"><strong>Kritik Tuzaklar ve İşaret Kontrolü</strong>${detailed||!trapList.length?`<p>${mathText(trap)}</p>`:''}${trapList.length?`<ul class="critical-trap-list">${trapList.map(t=>`<li>${mathText(t)}</li>`).join('')}</ul>`:''}</div>
  ${criticalStudentNote(studentNote)}
  ${criticalStudentNote(criticalExtras.get(id)?.studentNote)}
 </section>`;
}
// Kutuya sığmayan formülü en çok %72'ye kadar küçültür; kalan taşma kutu içinde kaydırılır.
function fitCriticalFormulas(){
 const boxes=[...(main.querySelectorAll?.('.critical-formula .katex-display')||[])];
 boxes.forEach(box=>{if(box.style)box.style.fontSize='';});
 const sizes=boxes.map(box=>[box,box.clientWidth,box.scrollWidth]);
 sizes.forEach(([box,room,need])=>{if(room&&need>room+1)box.style.fontSize=`${Math.max(.72,Math.floor(room/need*98)/100)}em`;});
}
function criticalSummary(id){
 const available=modules.filter(module=>criticalNotes.has(module.id));
 if(!available.length)return heading('Kritik Özet','Özetler yüklenemedi.');
 const isFocus=id==='odak';
 const selected=available.find(module=>module.id===id);
 const shown=isFocus?available.filter(module=>criticalExtras.has(module.id)):selected?[selected]:available;
 const current=on=>on?' aria-current="page"':'';
 return `${heading('Kritik Konu Özeti ve Sınav Notları','Temel kurallar, konu konu formül hatırlatıcı, sorularda çıkan kalıplar, kritik tuzaklar ve çözümlü sorular.')}
  <nav class="plan-links critical-topics" aria-label="Kritik özet konuları">
   <a href="#critical-summary"${current(!selected&&!isFocus)}>Tümü</a>
   <a href="#critical-summary/odak"${current(isFocus)}>4–15. Haftalar (Odak)</a>
   ${available.map(module=>`<a href="#critical-summary/${esc(module.id)}"${current(module===selected)}>${esc(module.shortTitle||module.title)}</a>`).join('')}
  </nav>
  <p class="critical-legend"><span class="critical-exam-badge" style="margin-left:0">Sınavda kritik</span> etiketli maddeler sınavda sık sorulan ya da sık puan kaybettiren kurallardır. Madde başlığına tıklayınca ilgili konu anlatımı açılır.</p>
  ${shown.map(criticalModule).join('')}`;
}
function ornekSinav(id){return window.ORNEK_SINAV_VIEW?window.ORNEK_SINAV_VIEW.render(window.MAT3_ORNEK_SINAV,id):'<div class="empty-state" role="alert">Örnek sınav soruları yüklenemedi.</div>';}
function soruIleOgren(id,subId){return window.MAT3_SORU_ILE_OGREN_VIEW?window.MAT3_SORU_ILE_OGREN_VIEW.render(window.MAT3_SORU_ILE_OGREN,id,subId):'<div class="empty-state" role="alert">Soru ile Öğren yüklenemedi.</div>';}
function updateNav(route){ document.getElementById('nav').innerHTML='<div class="nav-group-label">ÇALIŞMA MASAN</div>'+navItems.map(([id,ico,label],i)=>`${id==='sources'?'<div class="nav-separator"></div>':''}<a class="nav-link ${route===id || (route==='module' && id==='topics')?'active':''}" href="#${id}" ${route===id?'aria-current="page"':''}>${icon(ico)}<span>${label}</span>${id==='questions'?`<span class="nav-count">${allQuestions.length}</span>`:''}</a>`).join('');}
function heading(title,description,badge=''){return `<div class="page-heading"><div><h1>${title}</h1><p>${description}</p></div>${badge?`<span class="small-badge">${icon('spark')}${badge}</span>`:''}</div>`;}
function moduleCards(list){return list.length?list.map((m)=>`<a class="module-card" href="#module/${esc(m.id)}"><div class="module-icon">${moduleSymbols[m.id] || 'ƒ'}</div><div class="module-info"><h3>${esc(m.title)}</h3><p>${esc(m.description)}</p><div class="module-meta"><span>${icon('book')}${(m.sections||[]).length} konu başlığı</span><span>${icon('quiz')}${(m.questions||[]).length} soru</span></div></div>${state.completed.includes(m.id)?'<span class="completion-dot">✓ Tamamlandı</span>':''}<span class="module-arrow">${icon('arrow')}</span></a>`).join(''):'<div class="empty-state">Bu aramayla eşleşen konu bulunamadı.</div>';}
function heroArt(){return `<div class="hero-art" aria-hidden="true"><svg viewBox="0 0 420 310"><defs><pattern id="dots" width="18" height="18" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r=".8" fill="#92a184" opacity=".2"/></pattern></defs><rect width="420" height="310" fill="url(#dots)"/><g transform="translate(217 147)"><ellipse rx="116" ry="44" transform="rotate(-29)" fill="none" stroke="#8f9e80" stroke-width=".9" opacity=".6"/><ellipse rx="116" ry="44" transform="rotate(30)" fill="none" stroke="#8f9e80" stroke-width=".9" opacity=".5"/><ellipse rx="116" ry="44" transform="rotate(90)" fill="none" stroke="#8f9e80" stroke-width=".9" opacity=".6"/><path d="M-150 56 143-53M0-133V139M-107-79 107 79" fill="none" stroke="#9ba98f" stroke-width=".6" stroke-dasharray="3 5"/><path d="M-99 48C-45 25-59-61 0-63S54 24 104 48" fill="none" stroke="#476f53" stroke-width="2"/><path d="M-98 48C-37 83 37 83 104 48" fill="none" stroke="#476f53" stroke-width="1.1" opacity=".7"/><path d="M-99 48Q0 15 104 48M-85 31Q0 4 89 31M-69 7Q0-16 71 7M-52-17Q0-34 52-17M-34-43Q0-51 33-43" fill="none" stroke="#8fa27f" stroke-width=".7"/><path d="M-74 58Q-62-17-21-59M-40 65Q-39-20-10-62M0 68V-63M40 65Q39-20 10-62M75 58Q62-17 21-59" fill="none" stroke="#8fa27f" stroke-width=".7"/><circle cx="0" cy="-63" r="5" fill="#df8055" stroke="#eaece0" stroke-width="3"/><circle cx="104" cy="48" r="4" fill="#df8055"/><circle cx="-99" cy="48" r="3" fill="#476f53"/><text x="130" y="-58" font-family="Georgia" font-size="15" font-style="italic" fill="#738568">y</text><text x="5" y="-136" font-family="Georgia" font-size="15" font-style="italic" fill="#738568">z</text><text x="111" y="90" font-family="Georgia" font-size="15" font-style="italic" fill="#738568">x</text><text x="69" y="-99" font-family="Georgia" font-size="17" font-style="italic" fill="#af805e">ƒ(x, y)</text><path d="m53-91 16-2" stroke="#ba9875" stroke-width=".8"/></g></svg><span class="art-note">Her şey bir noktadan başlar.</span></div>`;}
function dashboard(){ const next=modules.find(m=>!state.completed.includes(m.id)) || modules[0];const totalPlan=(content.plan?.length||0)+(content.secondPhasePlan?.length||0);return `${heading('Birlikte, adım adım.','Matematik Analiz 3 için ihtiyacın olan her şey, tek bir yerde.','Az ama düzenli çalış')}<section class="hero"><div class="hero-copy"><div class="eyebrow">MAT2001 · TÜM DÖNEM (1–16. HAFTA)</div><h2>Büyük konuları,<br><em>küçük adımlara</em> böl.</h2><p>Konuya göz at, çözümü anla, kendin dene.<br>1. vize, 2. vize ve final konularını sırayla kur.</p><a class="primary-btn" href="#module/${esc(next.id)}">${state.completed.length?'Çalışmaya devam et':'Çalışmaya başla'} ${icon('arrow')}</a></div>${heroArt()}</section><div class="stats"><div class="stat"><span class="stat-icon">${icon('book')}</span><div><div class="stat-number">${modules.length}<small>modül</small></div><div class="stat-label">Adım adım konu anlatımı</div></div></div><div class="stat"><span class="stat-icon">${icon('quiz')}</span><div><div class="stat-number">${score()}<small>/ ${allQuestions.length}</small></div><div class="stat-label">Doğru çözülen soru</div></div></div><div class="stat"><span class="stat-icon">${icon('calendar')}</span><div><div class="stat-number">${totalPlan}<small>oturum · 2 aşama</small></div><div class="stat-label">Tüm dönem çalışma planı</div></div></div></div><a class="scope-link" href="#scope">${icon('calendar')} <span>Bologna’ya göre 1. vize 8., 2. vize 12., final 16. haftada. Tüm dönem kapsamını gör.</span> ${icon('arrow')}</a><div class="dashboard-grid"><section><div class="section-heading"><div><h2>Bugün ne öğrenelim?</h2><p>Temelden başla, kendi hızında ilerle.</p></div><label class="search-wrap">${icon('search')}<input type="search" id="module-search" aria-label="Konularda ara" placeholder="Bir konu ara..."></label></div>${mindMapLink()}${criticalCallout()}${notesLink()}${soruIleOgrenCallout()}<div id="module-list" class="module-list">${moduleCards(modules)}</div></section><aside class="dashboard-aside"><section class="route-card"><div class="route-heading"><h3>Senin çalışma rotan</h3><span>5 + ${content.secondPhasePlan?.length||0} OTURUM</span></div><p>İlk beş oturum 1. vizeye, sonraki oturumlar 2. vize ve finale hazırlanır.</p><div class="timeline">${(content.plan||[]).map((d,i)=>`<a href="#plan" class="timeline-row ${i===0?'current':''}"><span class="timeline-index">${i+1}</span><div><h4>${esc(d.title)}</h4><p>${i<2?'Bu hafta':i<4?'Gelecek hafta':'1. Vize tekrarı'}</p></div></a>`).join('')}${content.secondPhasePlan?.length?`<a href="#plan" class="timeline-row"><span class="timeline-index">6–${5+content.secondPhasePlan.length}</span><div><h4>2. Aşama · İki/üç katlı ve eğrisel integraller</h4><p>9–15. hafta · 2. Vize ve Final (${content.secondPhasePlan.length} oturum)</p></div></a>`:''}</div><a class="secondary-btn" href="#plan">Planın tamamını gör ${icon('arrow')}</a></section><div class="quote-card"><div class="quote-symbol">“</div><p>Matematiği öğrenmenin<br>yolu, matematik yapmaktır.</p><span>OKU. ANLA. DENE. TEKRAR ET.</span></div></aside></div>${scopeNote()}`;}
function topics(){return `${heading('Her konu, bir adım.','Konu anlatımları, çözümlü örnekler ve kendini sınayacağın sorular.')}<div class="section-heading"><div><h2>Öğrenme modülleri</h2><p>${state.completed.length} / ${modules.length} modül tamamlandı</p></div><label class="search-wrap">${icon('search')}<input type="search" id="module-search" aria-label="Konularda ara" placeholder="Bir konu ara..."></label></div>${mindMapLink()}${criticalCallout()}${notesLink()}<div id="module-list" class="module-list">${moduleCards(modules)}</div>${scopeNote()}`;}
function polarIllustration(name){
 const functions={cardioid:t=>1-Math.cos(t),rose:t=>2*Math.cos(2*t),loop:t=>1+2*Math.cos(t)};
 if(!functions[name])return '';
 const labels={cardioid:'r = 1 − cos θ · sola açılan kardiyoid',rose:'r = 2 cos(2θ) · dört yapraklı gül',loop:'r = 1 + 2 cos θ · iç döngülü limason'};
 const points=[];for(let i=0;i<=480;i++){const t=2*Math.PI*i/480,r=functions[name](t);points.push(`${(150+32*r*Math.cos(t)).toFixed(1)},${(120-32*r*Math.sin(t)).toFixed(1)}`)}
 return `<figure class="polar-figure"><svg viewBox="0 0 300 240" role="img" aria-label="${esc(labels[name])}"><path d="M20 120H280M150 20V220" stroke="#b1beb1" stroke-width="1"/><path d="M275 116l5 4-5 4M146 25l4-5 4 5" fill="none" stroke="#b1beb1"/><polyline points="${points.join(' ')}" fill="none" stroke="#d77954" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><circle cx="150" cy="120" r="3" fill="#304b42"/><text x="283" y="125" font-size="12" fill="#68776d">x</text><text x="154" y="17" font-size="12" fill="#68776d">y</text></svg><figcaption>${esc(labels[name])}. Eksenler aynı ölçektedir; noktalar θ ilerledikçe hesaplanmıştır.</figcaption></figure>`;
}
function learningIntro(m){
 const intro=m.learningIntro;
 if(!intro)return '';
 return `<section class="learning-intro"><div class="eyebrow">KONUYA BAŞLAMADAN</div><h2>Oku, örneği izle, kendin dene.</h2><p>${mathText(intro.advice)}</p><details><summary>Ön bilgiler ve semboller</summary><div class="intro-columns"><div><h3>Önce bunları hatırla</h3><ul>${(intro.prerequisites||[]).map(x=>`<li>${mathText(x)}</li>`).join('')}</ul></div><div><h3>Semboller ne söylüyor?</h3><dl>${(intro.symbols||[]).map(x=>`<dt>${mathText(x.symbol)}</dt><dd>${mathText(x.meaning)}</dd>`).join('')}</dl></div></div></details></section>`;
}
function deepTheory(section){
 const d=section.deepDive;if(!d)return '';
 return `<div class="deep-theory"><h3 class="deep-label">Önce mantığını kuralım</h3>${d.why.map(paragraph=>`<p>${mathText(paragraph)}</p>`).join('')}<div class="use-when"><strong>Bu bilgiyi ne zaman kullanacağım?</strong><p>${mathText(d.when)}</p></div><details class="formula-reading" open><summary>Sembolleri ve formülü okuyalım</summary><ul>${d.reading.map(item=>`<li>${mathText(item)}</li>`).join('')}</ul></details></div>`;
}
function deepWorked(section){
 const d=section.deepDive;if(!d)return '';
 return `<details class="deep-example" open><summary>Ara işlemleriyle bir örnek</summary><div class="deep-example-content"><h3>${mathText(d.worked.question)}</h3><ol>${d.worked.steps.map(step=>`<li><p>${mathText(step.text)}</p>${step.latex?`<div class="guide-equation">${renderLatex(step.latex)}</div>`:''}</li>`).join('')}</ol></div></details><div class="common-mistake"><strong>Bu noktada sık yapılan hata</strong><p>${mathText(d.mistake)}</p></div>`;
}
function sectionGuide(s){
 const g=s.guide;if(!g)return '';
 return `<div class="section-guide"><p class="guide-goal"><strong>Burada öğreneceğin:</strong> ${mathText(g.goal)}</p><ol class="guide-steps">${(g.steps||[]).map(step=>`<li><h3>${esc(step.title)}</h3><p>${mathText(step.body)}</p>${step.latex?`<div class="guide-equation">${renderLatex(step.latex)}</div>`:''}</li>`).join('')}</ol>${g.check?`<div class="mini-check"><span class="eyebrow">DUR VE DENE</span><p>${mathText(g.check.question)}</p><details><summary>Cevabı ve nedenini göster</summary><div class="mini-answer"><p>${mathText(g.check.answer)}</p>${g.check.latex?`<div class="guide-equation">${renderLatex(g.check.latex)}</div>`:''}</div></details></div>`:''}</div>`;
}
function lesson(id){
 const m=modules.find(m=>m.id===id);
 if(!m)return `<div class="empty-state">Konu bulunamadı. <a href="#topics">Konulara dön →</a></div>`;
 const done=state.completed.includes(id);
 return `<a class="back-link" href="#topics">${icon('arrow')} Tüm konular</a>
 <div class="lesson-title"><span class="pill">MODÜL ${String(modules.indexOf(m)+1).padStart(2,'0')} · MAT2001</span><h1>${esc(m.title)}</h1><p>${esc(m.description)}</p></div>
 ${mindMapLink(id)}${criticalLink(id)}${soruIleOgrenLink(id)}${learningIntro(m)}
 ${id==='polar'?`${notesLink()}<div class="note-source">Bu modül için incelenen öğretim üyesi notları: <a href="ders-notlari/kutupsal-1.pdf" target="_blank" rel="noopener">1. kısım (PDF)</a> · <a href="ders-notlari/kutupsal-2.pdf" target="_blank" rel="noopener">2. kısım (PDF)</a></div>`:''}
 <div class="content-layout"><div>${(m.sections||[]).map((section,i)=>`<section class="lesson-section" id="section-${i}"><div class="section-number">${String(i+1).padStart(2,'0')} / KONU ANLATIMI</div><h2>${esc(section.title)}</h2><p>${mathText(section.body)}</p>${deepTheory(section)}${section.formula||section.formulaLatex?`<div class="formula notes-formula">${formulaHTML(section)}</div>`:''}${section.illustration?polarIllustration(section.illustration):''}${sectionGuide(section)}${deepWorked(section)}${section.tip?`<div class="tip"><strong>Aklında kalsın:</strong> ${mathText(section.tip)}</div>`:''}</section>`).join('')}
 ${videoPractice(id)}<h2 class="examples-title">Çözümü birlikte inceleyelim.</h2>
 ${(m.examples||[]).map((e,i)=>`<details class="example" ${i===0?'open':''}><summary>${String(i+1).padStart(2,'0')} · ${esc(e.title)}${diffBadge(e.difficulty)}</summary><div class="example-content"><p class="example-question">${mathText(e.question)}</p><ol>${(e.steps||[]).map(step=>`<li>${mathText(step)}</li>`).join('')}</ol>${e.formulaLatex?`<div class="guide-equation">${(Array.isArray(e.formulaLatex)?e.formulaLatex:[e.formulaLatex]).map(x=>renderLatex(x)).join('')}</div>`:''}<div class="example-answer">Sonuç: ${mathText(e.answer)}</div></div></details>`).join('')}
 <div class="lesson-quiz-cta"><div><h3>Şimdi sıra sende.</h3><p>${(m.questions||[]).length} soruyla bu konuyu ne kadar anladığını gör.</p></div><a class="primary-btn" href="#questions/${esc(id)}">Sorulara geç ${icon('arrow')}</a></div></div>
 <aside class="lesson-sidebar"><div class="route-card"><h3>Bu modülde</h3>${(m.sections||[]).map((section,i)=>`<a class="toc-link" href="#module/${esc(id)}" data-section="section-${i}">${esc(section.title)}</a>`).join('')}<h3 style="margin-top:24px">Kendini kontrol et</h3><ul class="checklist">${(m.checklist||[]).map(c=>`<li>${esc(c)}</li>`).join('')}</ul><button class="${done?'secondary-btn':'primary-btn'} full-width" data-complete="${esc(id)}">${done?'Tamamlandı · Geri al':'Modülü tamamladım'} ${icon('check')}</button><div class="progress-track"><span style="width:${Math.round(state.completed.length/modules.length*100)}%"></span></div><div class="progress-caption">${state.completed.length} / ${modules.length} modül tamamlandı</div></div></aside></div>`;
}
function mindMapLink(id=''){
 return `<a class="mindmap-callout" href="#mindmap${id?'/'+esc(id):''}">${icon('map')}<span><strong>${id?'Bu konu büyük resimde nerede?':'Konular birbirine nasıl bağlanıyor?'}</strong><span>Zihin haritasında sırayı ve alt başlıkları gör.</span></span>${icon('arrow')}</a>`;
}
function mindMap(id){
 const data=window.MAT3_MIND_MAP;
 const selected=modules.find(m=>m.id===id && data[m.id]);
 const d=selected?data[selected.id]:null;
 const total=modules.reduce((sum,m)=>sum+m.sections.length,0);
 const detail=selected?`<section class="map-detail" id="map-detail" aria-labelledby="map-detail-title"><div class="map-detail-top"><span class="pill">DAL ${modules.indexOf(selected)+1} / ${modules.length}</span><a class="text-btn" href="#mindmap">Haritanın tamamına dön ↑</a></div><h2 id="map-detail-title" tabindex="-1">${esc(d.label)}</h2><p class="map-question">${esc(d.question)}</p><div class="map-prerequisites"><strong>Önce ne bilmeliyim?</strong><p>${esc(d.needs)}</p>${d.notes?'<a class="map-prereq-link" href="#notes">İntegral ve trigonometri notunu aç →</a>':''}${d.prerequisites.map(key=>`<a class="map-prereq-link" href="#mindmap/${esc(key)}">${esc(data[key].label)} dalını hatırla →</a>`).join('')}</div><div class="map-subtopics">${d.groups.map((group,i)=>`<section class="map-subgroup"><span class="map-step">${i+1}</span><h3>${esc(group.title)}</h3><ul>${group.sections.map(index=>`<li><a href="#module/${esc(selected.id)}/${index}"><span>${esc(selected.sections[index].title)}</span>${icon('arrow')}</a></li>`).join('')}</ul></section>`).join('')}</div><div class="map-connection"><strong>Diğer konularla bağı</strong><p>${esc(d.connection)}</p></div><div class="map-actions"><a class="primary-btn" href="#module/${esc(selected.id)}">Bu konuyu çalış ${icon('arrow')}</a><a class="secondary-btn" href="#questions/${esc(selected.id)}">Sorularıyla dene ${icon('quiz')}</a></div></section>`:`<div class="map-prompt">${icon('map')}<p><strong>Şimdi yalnızca bir dal seç.</strong><br>Alt başlıkları, gereken ön bilgileri ve anlatım bağlantılarını burada göreceksin.</p></div>`;
  return `${heading('Önce büyük resmi gör.',modules.length+' ana dal, '+total+' alt konu. Bir dal seç; adım adım ne öğreneceğini gör.')}<section class="map-help"><span class="eyebrow">HARİTAYI NASIL OKUMALI?</span><p>Önce ana dallara göz gezdir. Birine dokununca yalnız o dalın ayrıntıları açılır. Alt başlığa dokunursan doğrudan ilgili anlatıma gidersin.</p><div class="map-legend"><span>Numaralar: önerilen çalışma sırası</span><span>✓: tamamladığın modül</span></div></section><section class="mindmap-board" id="mindmap-board" aria-label="MAT2001 konu zihin haritası"><div class="mindmap-root"><span>MAT2001 · TÜM DÖNEM</span><h2>Ne öğreniyorum?</h2><p>Eğriler, türev, çok katlı ve eğrisel integraller</p></div><ol class="mindmap-branches">${modules.map((m,i)=>{const branch=data[m.id];return `<li class="mindmap-branch"><a class="map-node ${selected?.id===m.id?'is-selected':''}" href="#mindmap/${esc(m.id)}" ${selected?.id===m.id?'aria-current="true"':''}><span class="map-node-head"><span class="map-number">${i+1}</span><span class="map-symbol" aria-hidden="true">${m.id==='vectors'?renderLatex('\\vec{v}',false):(moduleSymbols[m.id]||'ƒ')}</span>${state.completed.includes(m.id)?'<span class="map-complete">✓ Tamamlandı</span>':''}</span><h3>${esc(branch.label)}</h3><p>${esc(branch.summary)}</p><span class="map-node-bottom">${m.sections.length} alt konu <span>Dalın içini gör ↓</span></span></a></li>`;}).join('')}</ol></section>${detail}<section class="map-learning-path"><h2>Konuların birbirine bağlandığı yer</h2><p class="map-path-intro">Bu oklar öğrenme bağlantısını gösterir; çalışma sırası için yukarıdaki numaraları izleyebilirsin.</p><div class="map-path-row"><a href="#mindmap/limits">Çok değişkenli fonksiyon</a><span aria-hidden="true">→</span><a href="#mindmap/partials">Kısmi türev</a><span aria-hidden="true">→</span><a href="#mindmap/gradient">Gradyan</a><span aria-hidden="true">→</span><a href="#mindmap/extrema">Maksimum–minimum</a></div><div class="map-path-row"><a href="#mindmap/double-integrals">İki katlı integraller</a><span aria-hidden="true">→</span><a href="#mindmap/polar-jacobian">Kutupsal ve Jakobiyen</a><span aria-hidden="true">→</span><a href="#mindmap/triple-integrals">Üç katlı ve uzay</a><span aria-hidden="true">→</span><a href="#mindmap/line-integrals">Eğrisel ve Green</a></div><p><strong>Vektörler</strong> → birim yön ve normal bilgisiyle gradyan dalına; <strong>r(t)</strong> parametrizasyonu ile eğrisel integrallere bağlanır.</p><p><strong>İntegral ve trigonometri</strong> → kutupsal alan/uzunluk ve çok katlı koordinat dönüşümlerinde kullanılır.</p><a class="text-btn" href="#plan">Çalışma oturumlarına nasıl bölerim? ${icon('arrow')}</a></section>${scopeNote()}`;
}
function examScope(){
 const scope=content.bolognaScope;
 if(!scope)return heading('Sınav kapsamı','Ders planı bilgisi yüklenemedi.');
 const weekCard=t=>`<article class="scope-week"><span class="scope-week-number">${esc(t.week)}<small>HAFTA</small></span><div><h2>${esc(t.topic)}</h2>${t.note?`<p>${esc(t.note)}</p>`:''}${t.moduleId?`<a class="secondary-btn" href="#module/${esc(t.moduleId)}">Konuyu çalış ${icon('arrow')}</a>`:''}</div></article>`;
 return `${heading('Tüm dönem neler var?','Bologna ders planındaki 16 hafta (14 öğretim haftası) ve bu sitedeki karşılıkları.')}<section class="scope-intro"><span class="pill">${esc(scope.courseCode)} · BOLOGNA DERS PLANI</span><h2>1. vize ${esc(scope.midtermWeek)}. hafta · 2. vize 12. hafta · Final 16. hafta</h2><p>${esc(scope.summary)}</p><a class="text-btn" href="${esc(scope.sourceUrl)}" target="_blank" rel="noopener noreferrer">Resmî ders planını aç ${icon('link')}</a></section><h2 class="examples-title">1. Ara Sınav Öncesi (1–7. Haftalar)</h2><div class="scope-weeks">${(scope.topics||[]).map(weekCard).join('')}</div>${scope.afterMidterm?.length?`<h2 class="examples-title">1. Vize Sonrası: 2. Ara Sınav ve Final (8–16. Haftalar)</h2><div class="scope-weeks">${scope.afterMidterm.map(weekCard).join('')}</div>`:''}<div class="scope-note">${icon('info')}<span>${esc(scope.limitation)} Kontrol: ${esc(scope.checkedAt)}.</span></div>`;
}
function videoPractice(moduleId='all'){
 const list=(content.videoPractice||[]).filter(v=>moduleId==='all'||v.moduleId===moduleId);
 if(!list.length)return '';
 return `<details class="video-practice" ${moduleId!=='all'?'open':''}><summary>BUders video soruları <span>${list.length} video</span></summary><div class="video-practice-body"><p>Soru metni doğrulanan örnekler kaynak etiketiyle teste eklendi. Diğer sorular video üzerinden çalışılır; metinleri buraya aktarılmadı.</p><div class="video-grid">${list.map(v=>`<a class="video-card" href="${esc(v.url)}" target="_blank" rel="noopener noreferrer"><span class="video-label">▶ ${esc(v.kind)}</span><strong>${esc(v.title)}</strong><span>${esc(v.note)}</span><span class="video-open">Videoyu aç ${icon('link')}</span></a>`).join('')}</div></div></details>`;
}
function quizCard(q,i){const key=questionKey(q),answer=state.answers[key],hasAnswer=Number.isInteger(answer);return `<article class="quiz-card" id="question-${esc(q.module.id)}-${esc(q.id)}"><div class="quiz-heading"><span>SORU ${String(i+1).padStart(2,'0')}</span><span class="quiz-heading-meta">${diffBadge(q.difficulty)}<span>${esc(q.module.shortTitle || q.module.title)}</span></span></div><h3>${mathText(q.question)}</h3>${q.source?`<a class="question-source" href="${esc(q.source.url)}" target="_blank" rel="noopener noreferrer">▶ Kaynak: ${esc(q.source.title)} ${icon('link')}</a>`:''}${q.origin?`<div class="question-origin"><strong>${esc(q.origin)}</strong>${q.originNote?`<span>${esc(q.originNote)}</span>`:''}</div>`:''}<div class="quiz-options">${q.options.map((o,j)=>`<button class="option ${hasAnswer?(j===q.correctIndex?'correct':j===answer?'incorrect':''):''}" data-answer="${esc(key)}" data-index="${j}" ${hasAnswer?'disabled':''}><span class="option-letter">${'ABCD'[j]}</span><span>${mathText(o)}</span></button>`).join('')}</div>${hasAnswer?`<div class="feedback ${answer!==q.correctIndex?'wrong':''}" role="status"><strong>${answer===q.correctIndex?'Doğru, çok iyi!':'Birlikte tekrar bakalım.'}</strong>${mathText(q.explanation)}</div><div class="quiz-actions"><button class="text-btn" data-retry="${esc(key)}">Yeniden dene ↻</button></div>`:''}</article>`;}
function quizBody(){let list=quizFilter==='all'?allQuestions:allQuestions.filter(q=>q.module.id===quizFilter);if(quizDifficulty!=='all')list=list.filter(q=>q.difficulty===quizDifficulty);if(quizMode==='video')list=list.filter(q=>q.source);if(quizMode==='unanswered')list=list.filter(q=>!Number.isInteger(state.answers[questionKey(q)]));if(quizMode==='wrong')list=list.filter(q=>Number.isInteger(state.answers[questionKey(q)]) && state.answers[questionKey(q)]!==q.correctIndex);return list.length?list.map(quizCard).join(''):'<div class="empty-state">Bu filtrede soru yok. Başka bir filtre seçerek devam edebilirsin.</div>';}
function questions(){return `${heading('Anladığını, deneyerek gör.','Cevabını seç; zorluk düzeyine göre filtrele ve çözümün neden doğru olduğunu incele.')}<div class="stats"><div class="stat"><span class="stat-icon">${icon('quiz')}</span><div><div class="stat-number">${answered()}<small>/ ${allQuestions.length}</small></div><div class="stat-label">Yanıtlanan soru</div></div></div><div class="stat"><span class="stat-icon">${icon('check')}</span><div><div class="stat-number">${score()}</div><div class="stat-label">Doğru yanıt</div></div></div><div class="stat"><span class="stat-icon">${icon('spark')}</span><div><div class="stat-number">${answered()?Math.round(score()/answered()*100):0}<small>%</small></div><div class="stat-label">Mevcut yanıt doğruluğu</div></div></div></div><div class="filters">${[{id:'all',shortTitle:'Tüm konular'},...modules].map(m=>`<button class="filter-btn ${quizFilter===m.id?'active':''}" data-filter="${esc(m.id)}">${esc(m.shortTitle||m.title)}</button>`).join('')}</div><div class="filters" aria-label="Zorluk filtresi">${[['all','Tüm zorluklar'],['kolay','Kolay'],['orta','Orta'],['zor','Zor']].map(([id,title])=>`<button class="filter-btn ${quizDifficulty===id?'active':''}" data-difficulty="${id}">${title}</button>`).join('')}</div><div class="quiz-toolbar"><div class="filters">${[['all','Tüm sorular'],['video','Videodan sorular'],['unanswered','Çözmediklerim'],['wrong','Yanlışlarım']].map(([id,title])=>`<button class="filter-btn ${quizMode===id?'active':''}" data-mode="${id}">${title}</button>`).join('')}</div><button class="text-btn" id="reset-practice">Yanıtları sıfırla ↻</button></div>${videoPractice(quizFilter)}<div id="quiz-list">${quizBody()}</div>`;}
function obsidianPlan(){
 const plan=content.obsidianPlan;if(!plan)return '';
 return `<details class="obsidian-plan"><summary>${esc(plan.title)} <span>İsteğe bağlı · ${plan.days.length} × 45–60 dk</span></summary><div class="obsidian-plan-body"><p>${esc(plan.note)}</p><div class="obsidian-days">${plan.days.map((day,i)=>`<section class="obsidian-day"><span class="day-label">${i+1}. GÜN</span><h3>${esc(day.title)}</h3><p>${esc(day.task)}</p><div class="plan-links">${day.links.map(([label,href])=>`<a href="#${esc(href)}">${esc(label)} →</a>`).join('')}</div></section>`).join('')}</div></div></details>`;
}
function plan(){
 const second=content.secondPhasePlan||[];
 return `${heading('Tüm dönem çalışma planı.','1. vize için 5 oturum, 2. vize ve final için 6 oturum.')}<div class="plan-intro"><div><h2>Hızlı bitirmek için değil,<br>gerçekten anlamak için.</h2><p>İlk 5 oturum 1–7. haftaların konularını; sonraki ${second.length} oturum ise 9–15. haftaların çok katlı ve eğrisel integral konularını kapsar. Her oturum yaklaşık 2 saat sürer.</p></div><strong>${(content.plan?.length||0)+second.length} <span>OTURUM / TOPLAM</span></strong></div><h2 class="examples-title">1. Aşama · 1. Vize (1–7. Haftalar)</h2><div class="plan-grid">${(content.plan||[]).map((d,i)=>`<section class="plan-day"><div class="plan-day-top"><span class="day-label">${i+1}. ÇALIŞMA GÜNÜ</span><span class="week-label">${i<2?'BU HAFTA':i<4?'GELECEK HAFTA':'SINAVDAN 2–3 GÜN ÖNCE'}</span></div><h2>${esc(d.title)}</h2><ul>${(d.tasks||[]).map(t=>`<li>${esc(t)}</li>`).join('')}</ul><div class="plan-links">${(d.moduleIds||[]).map(id=>{const m=modules.find(m=>m.id===id);return m?`<a href="#module/${esc(id)}">${esc(m.shortTitle||m.title)} →</a>`:'';}).join('')}${i===4?'<a href="#questions">Soru bankasına git →</a>':''}</div></section>`).join('')}</div>${second.length?`<h2 class="examples-title">2. Aşama · 2. Vize ve Final (9–15. Haftalar)</h2><div class="plan-grid">${second.map((d,i)=>`<section class="plan-day"><div class="plan-day-top"><span class="day-label">${i+6}. ÇALIŞMA GÜNÜ</span><span class="week-label">${i<3?'2. VİZE HAZIRLIĞI':'FİNAL HAZIRLIĞI'}</span></div><h2>${esc(d.title)}</h2><ul>${(d.tasks||[]).map(t=>`<li>${esc(t)}</li>`).join('')}</ul><div class="plan-links">${(d.moduleIds||[]).map(id=>{const m=modules.find(m=>m.id===id);return m?`<a href="#module/${esc(id)}">${esc(m.shortTitle||m.title)} →</a>`:'';}).join('')}</div></section>`).join('')}</div>`:''}<a class="scope-link" href="#youtube">YouTube çalışma rehberini ve yapılacaklar listesini aç →</a>${obsidianPlan()}${scopeNote()}`;
}
function sources(){return `${heading('Bilginin geldiği yer.','Resmî ders bilgileri ve konu çalışırken yararlanabileceğin açık kaynaklar.')}<div class="source-grid">${(content.sources||[]).map((s,i)=>`<article class="source-card"><div class="source-index">KAYNAK ${String(i+1).padStart(2,'0')}</div><h2>${esc(s.title)}</h2><p>${esc(s.note)}</p><a href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">Kaynağı aç ${icon('link')}</a></article>`).join('')}</div><section class="lesson-section" style="margin-top:24px"><h2>Bu içerik nasıl hazırlandı?</h2><p>Konu anlatımları, resmî YTÜ Bologna izlencesi ve açık kaynaklardan (OpenStax, ders notları) yararlanılarak özgün biçimde hazırlandı. Özgün alıştırmalar çalışma amacıyla oluşturuldu. BUders videolarından doğrulanan sorularda ayrıca kaynak etiketi bulunur; seçenekler ve açıklamalar bu site için hazırlanmıştır. Video bağlantısı kartları, soru metinlerinin aktarıldığı anlamına gelmez. Sorular çıkmış YTÜ sınav sorusu olarak sunulmaz. Obsidian kişisel notundaki soru kendi notundan alınmış olarak etiketlenmiştir. Bologna haftalık planında 1. ara sınav 8. haftada, 2. ara sınav 12. haftada, final 16. haftadadır; bu site 1–15. öğretim haftalarının tamamını kapsar. Ders hocanın duyurusu her zaman önceliklidir.</p></section>${scopeNote()}<button class="reset-btn" id="reset-all">Bu cihazdaki tüm ilerlemeyi sıfırla</button>`;}
function integralNote(){
 const data=window.MAT3_INTEGRAL_NOTES;
 if(!data)return `<a class="back-link" href="#notes">${icon('arrow')} Bilmen gerekenler</a><div class="empty-state" role="alert">İntegral notu yüklenemedi.</div>`;
 const steps=list=>`<ol class="integral-steps">${list.map(step=>`<li><p>${mathText(step.t)}</p>${step.f?`<div class="integral-step-formula">${renderLatex(step.f)}</div>`:''}</li>`).join('')}</ol>`;
 return `<a class="back-link" href="#notes">${icon('arrow')} Bilmen gerekenler</a>
 ${heading(esc(data.title),'Tek değişkenli integralin bütün kuralları, yöntemleri ve hazır sonuçları; MAT3 integrallerinin altyapısı.','Ayrıntılı not')}
 <div class="notes-intro"><span class="pill">BAŞLAMADAN</span><p>${mathText(data.lead)}</p>
  <nav class="plan-links" aria-label="İntegral notu bölümleri">${data.chapters.map(ch=>`<a href="#notes/integral" data-section="integral-${esc(ch.id)}">${esc(ch.title)}</a>`).join('')}</nav></div>
 <section class="lesson-section integral-chooser"><h2>Hangi yöntem? Hızlı karar tablosu</h2>
  <div class="notes-table-wrap"><table class="notes-table"><caption>İntegrali gördüğünde ilk bakacağın şey</caption><thead><tr><th scope="col">Görürsen</th><th scope="col">Dene</th></tr></thead><tbody>${data.chooser.map(row=>`<tr><td>${mathText(row.when)}</td><td><a href="#notes/integral" data-section="integral-${esc(row.id)}">${esc(row.then)} ↓</a></td></tr>`).join('')}</tbody></table></div>
 </section>
 ${data.chapters.map(ch=>`<section class="integral-chapter" id="integral-${esc(ch.id)}">
  <h2 class="examples-title">${esc(ch.title)}</h2>
  <p class="integral-intro">${mathText(ch.intro)}</p>
  <div class="integral-formula-grid">${ch.formulas.map(item=>`<div class="integral-formula-card">
   <p class="integral-formula-label">${esc(item.l)}</p>
   <div class="integral-formula">${renderLatex(item.f)}</div>
   ${item.n?`<p class="integral-formula-note">${mathText(item.n)}</p>`:''}
  </div>`).join('')}</div>
  ${ch.examples.length?`<h3 class="integral-subtitle">Adım adım örnekler</h3>${ch.examples.map((ex,i)=>`<details class="example"${i===0?' open':''}><summary>${esc(ex.title)}</summary><div class="example-content"><p class="example-question">${mathText(ex.q)}</p>${steps(ex.steps)}<div class="example-answer">Sonuç: ${mathText(ex.a)}</div></div></details>`).join('')}`:''}
  ${ch.pitfalls.length?`<div class="critical-trap integral-trap"><strong>Dikkat</strong><ul>${ch.pitfalls.map(p=>`<li>${mathText(p)}</li>`).join('')}</ul></div>`:''}
 </section>`).join('')}
 <section class="lesson-section"><h2>Son kontrol listesi</h2><ul class="checklist">${data.checklist.map(c=>`<li>${mathText(c)}</li>`).join('')}</ul></section>
 <a class="primary-btn" href="#notes">Bilmen gerekenlere dön ${icon('arrow')}</a>`;
}
function quickNotes(id){
 if(id==='integral')return integralNote();
 const notes=content.quickNotes;
 const cards=(items)=>items.map(s=>`<section class="lesson-section"><h2>${esc(s.title)}</h2><p>${mathText(s.body)}</p><div class="formula notes-formula">${formulaHTML(s)}</div>${s.tip?`<div class="tip"><strong>Aklında kalsın:</strong> ${mathText(s.tip)}</div>`:''}</section>`).join('');
 const angles=[['0°','0','0','1','0'],['30°','π/6','1/2','√3/2','√3/3'],['45°','π/4','√2/2','√2/2','1'],['60°','π/3','√3/2','1/2','√3'],['90°','π/2','1','0','Tanımsız'],['180°','π','0','−1','0'],['270°','3π/2','−1','0','Tanımsız'],['360°','2π','0','1','0']];
 return `${heading('İntegral ve trigonometride bil','Kutupsal eğri, çok katlı integral ve eğrisel integral sorularından önce elinin altında bulunsun.')}<div class="notes-intro"><span class="pill">HIZLI HATIRLATMA</span><p>Önce özel açıları ve kare indirgeme formüllerini gözden geçir; ardından çok değişkenli ve çok katlı özet kartlarına bak.</p><div class="plan-links"><a href="#notes" data-section="notes-trig">Trigonometri ↓</a><a href="#notes" data-section="notes-integral">İntegral ↓</a><a href="#notes/integral"><strong>Detaylı integral notu →</strong></a>${notes.multivariable?.length?'<a href="#notes" data-section="notes-multi">Çok değişkenli &amp; İntegral ↓</a>':''}<a href="#notes" data-section="notes-examples">Uygulamalı örnekler ↓</a></div></div><h2 id="notes-trig" class="examples-title">Trigonometride bil</h2><section class="lesson-section"><h2>Özel açı tablosu</h2><div class="notes-table-wrap"><table class="notes-table"><caption>Sık kullanılan sinüs, kosinüs ve tanjant değerleri</caption><thead><tr>${['Derece','Radyan','sin θ','cos θ','tan θ'].map(t=>`<th scope="col">${t}</th>`).join('')}</tr></thead><tbody>${angles.map(row=>`<tr>${row.map((v,i)=>i===0?`<th scope="row">${v}</th>`:`<td>${v}</td>`).join('')}</tr>`).join('')}</tbody></table></div><div class="tip"><strong>İşaret kontrolü:</strong> I. bölgede sin ve cos pozitif; II. bölgede sin pozitif, cos negatif; III. bölgede ikisi negatif; IV. bölgede sin negatif, cos pozitif.</div></section><div class="notes-grid">${cards(notes.trig)}</div><h2 id="notes-integral" class="examples-title">İntegralde bil</h2>${window.MAT3_INTEGRAL_NOTES?`<a class="notes-callout" href="#notes/integral"><span>${icon('book')} <strong>Detaylı integral notu</strong></span><span>Alma kuralları, tablo, u-dönüşümü, kısmi integrasyon, trigonometrik ve üstel fonksiyonlar, kısmi kesirler ${icon('arrow')}</span></a>`:''}<div class="notes-grid">${cards(notes.integrals)}</div>${notes.multivariable?.length?`<h2 id="notes-multi" class="examples-title">Çok değişkenli ve çok katlı özet</h2><div class="notes-grid">${cards(notes.multivariable)}</div>`:''}<h2 id="notes-examples" class="examples-title">Formülleri birlikte kullanalım</h2>${notes.examples.map(e=>`<section class="lesson-section"><h2>${esc(e.title)}</h2><p class="example-question">${mathText(e.question)}</p><ol class="notes-steps">${e.steps.map(step=>`<li>${mathText(step)}</li>`).join('')}</ol>${e.formulaLatex?`<div class="guide-equation">${(Array.isArray(e.formulaLatex)?e.formulaLatex:[e.formulaLatex]).map(x=>renderLatex(x)).join('')}</div>`:''}<div class="example-answer">${mathText(e.answer)}</div></section>`).join('')}<a class="primary-btn" href="#module/polar">Kutupsal koordinatlara dön ${icon('arrow')}</a>`;
}
function notesLink(){return `<a class="notes-callout" href="#notes"><span>${icon('spark')} <strong>İntegral ve trigonometride bil</strong></span><span>Özel açılar, temel formüller ve kısa örnekler ${icon('arrow')}</span></a>`;}
function guideText(value){
 const tokens=/\\\[([\s\S]+?)\\\]|\\\((.+?)\\\)|\*\*(.+?)\*\*|\[([^\]]+)\]\((https:\/\/[^\s)]+)\)/g;
 let html='', end=0;
 for(const match of value.matchAll(tokens)){
  html+=esc(value.slice(end,match.index));
  if(match[1]) html+=`<div class="guide-equation">${renderLatex(match[1])}</div>`;
  else if(match[2]) html+=renderLatex(match[2],false);
  else if(match[3]) html+=`<strong>${guideText(match[3])}</strong>`;
  else html+=`<a href="${esc(match[5])}" target="_blank" rel="noopener noreferrer">${guideText(match[4])} ↗</a>`;
  end=match.index+match[0].length;
 }
 return html+esc(value.slice(end));
}
function guideCheck(key,label){
 return `<input type="checkbox" data-guide-check="${esc(key)}" aria-label="${esc(label)}" ${state.guideChecks.includes(key)?'checked':''}>`;
}
function guideBlock(block,key){
 if(block.rows){
  const track=block.headers[0]==='Sıra' || block.headers[0]==='Oturum';
  const rows=block.rows.map((row,index)=>{
   const checkbox=track?`<td>${guideCheck(key+'-'+index,(block.headers[0]==='Sıra'?'Video ':'Oturum ')+row[0]+' tamamlandı')}</td>`:'';
   return `<tr>${checkbox}${row.map(cell=>`<td>${guideText(cell)}</td>`).join('')}</tr>`;
  }).join('');
  return `<div class="guide-table"><table><thead><tr>${track?'<th scope="col">Bitti</th>':''}${block.headers.map(cell=>`<th scope="col">${esc(cell)}</th>`).join('')}</tr></thead><tbody>${rows}</tbody></table></div>`;
 }
 const task=/^\*\*(Kendini kontrol et|Bölüm sonu görevi|Ek çalışma|İspat çalışması|Sınav öncesi son çalışma):/.test(block.text) || block.text.startsWith('Ardından [Khan Academy');
 return `<div class="guide-copy">${task?guideCheck(key,'Çalışma görevi tamamlandı'):''}<div>${guideText(block.text)}</div></div>`;
}
function youtubeGuide(){
 const guide=window.MAT3_YOUTUBE_GUIDE;
 return `${heading('Tüm Dönem Çalışma ve Video Rehberi','1–7. hafta videolarını ve 9–15. hafta açık kaynak görevlerini sırayla tamamlayıp işaretle.')}
 <section class="lesson-section youtube-guide">${guide.intro.map((block,i)=>guideBlock(block,'intro-'+i)).join('')}<p id="guide-progress" role="status"></p></section>
 <div class="youtube-guide">${guide.sections.map((section,i)=>`<details class="lesson-section guide-section" ${i===0?'open':''}><summary>${esc(section.title)} <span data-guide-section-progress></span></summary>${section.blocks.map((block,j)=>guideBlock(block,i+'-'+j)).join('')}</details>`).join('')}</div>`;
}
function updateGuideProgress(){
 const status=main.querySelector('#guide-progress');
 if(!status)return;
 const total=main.querySelectorAll('[data-guide-check]').length;
 const checked=main.querySelectorAll('[data-guide-check]:checked').length;
 status.textContent=`${checked} / ${total} görev tamamlandı`;
 for(const section of main.querySelectorAll('.guide-section')){
  const count=section.querySelectorAll('[data-guide-check]').length;
  const done=section.querySelectorAll('[data-guide-check]:checked').length;
  section.querySelector('[data-guide-section-progress]').textContent=count?`${done} / ${count}`:'';
 }
}
main.addEventListener('change',event=>{
 const key=event.target.dataset.guideCheck;
 if(!key)return;
 state.guideChecks=state.guideChecks.filter(item=>item!==key);
 if(event.target.checked)state.guideChecks.push(key);
 persist();
 updateGuideProgress();
 if(!storageAvailable)toast('Tarayıcı işaretleri kalıcı olarak kaydedemedi.');
});
function solutionCards(problems, headingTag = 'h2') {
 return problems.map(problem => {
  const module = modules.find(item => item.id === problem.module);
  const topicLabel = problem.topicLabel || module?.title || '';
  const plots = (problem.plots || []).map(plot => `
   <figure class="teacher-plot">
    <canvas width="560" height="340" data-teacher-plot="${esc(plot.id)}" role="img" aria-label="${esc(plot.caption)}"></canvas>
    <figcaption>${esc(plot.caption)}</figcaption>
   </figure>`).join('');
  return `<section class="lesson-section teacher-problem">
   <${headingTag}>${esc(problem.number)} · ${esc(problem.title)}${topicLabel ? `<span class="topic-chip">Konu: ${esc(topicLabel)}</span>` : ''}${diffBadge(problem.difficulty)}</${headingTag}>
   ${problem.origin ? `<div class="ai-question-origin"><span class="teacher-origin-badge">Hoca çözümü</span><span>${esc(problem.origin)}</span></div>` : ''}
   ${problem.generated ? `<div class="ai-question-origin"><span class="ai-question-badge">AI ile yapıldı</span>${problem.sourceQuestion ? `<span>${problem.prediction ? 'Dayanak' : 'Esinlenilen soru'}: ${esc(problem.sourceQuestion)}</span>` : ''}</div>` : ''}
   ${problem.prediction ? `<div class="prediction-reason"><strong>Sınav tahmini · Neden çalışmalı?</strong><p>${esc(problem.prediction)}</p></div>` : ''}
   <div class="teacher-question">${problem.question.map(line => `<div>${guideText(line)}</div>`).join('')}</div>
   ${problem.note ? `<div class="tip">${esc(problem.note)}</div>` : ''}
   <details class="example">
    <summary>${problem.topic ? 'Konu anlatımı ve çözümü göster' : 'Çözümü göster'}</summary>
    <div class="example-content">
     ${problem.topic ? `<div class="solution-topic">
      <h4>${esc(problem.topic.title)}</h4>
      ${problem.topic.explanation.map(paragraph => `<div class="solution-topic-paragraph">${guideText(paragraph)}</div>`).join('')}
     </div>
     <h4 class="solution-steps-title">Adım adım çözüm</h4>` : ''}
     <ol>${problem.steps.map(step => `<li>${guideText(step)}</li>`).join('')}</ol>
     ${problem.answer ? `<div class="example-answer">${guideText(problem.answer)}</div>` : ''}
     ${plots ? `<div class="teacher-plots">${plots}</div>` : ''}
    </div>
   </details>
   <div class="plan-links">
    ${(problem.sources || []).map(source => `<a href="${esc(source.url)}" target="_blank" rel="noopener noreferrer">${esc(source.label)} ↗</a>`).join('')}
    ${module ? `<a href="#module/${esc(module.id)}">${esc(module.shortTitle || module.title)} anlatımına git →</a>` : ''}
   </div>
  </section>`;
 }).join('');
}

function teacherSolutions(showUniversityProblems, showAIProblems = false, showNotebook2 = false, showVize2 = false, showClaudeExam = false, examId = '') {
 const problems = window.MAT3_TEACHER_SOLUTIONS?.problems || [];
 const groups = window.MAT3_UNIVERSITY_PROBLEMS || [];
 const links = `<nav class="plan-links solution-navigation" aria-label="Soru çözümleri">
  <a href="#hoca-cozumu" ${showUniversityProblems || showAIProblems || showNotebook2 || showVize2 || showClaudeExam ? '' : 'aria-current="page"'}>Defter soruları</a>
  <a href="#hoca-cozumu/vize-2" ${showVize2 || showNotebook2 ? 'aria-current="page"' : ''}>Vize 2</a>
  <a href="#hoca-cozumu/claude-tahmin" ${showClaudeExam ? 'aria-current="page"' : ''}>Claude sınav tahmini</a>
  <a href="#hoca-cozumu/universiteler" ${showUniversityProblems ? 'aria-current="page"' : ''}>Üniversite soruları</a>
  <a href="#hoca-cozumu/ai" ${showAIProblems ? 'aria-current="page"' : ''}>AI alıştırmaları</a>
 </nav>`;
 if (showAIProblems) {
  const aiGroups = window.MAT3_AI_PROBLEMS || [];
  const count = aiGroups.reduce((total, group) => total + group.problems.length, 0);
  const predCount = aiGroups.filter(g => g.id).reduce((t, g) => t + g.problems.length, 0);
  const similarCount = count - predCount;
  const firstSimilarIndex = aiGroups.findIndex(g => !g.id);
  return `${heading('AI alıştırmaları',`${count} yeni soru, konu anlatımları ve adım adım çözümleri.`)}
   ${links}
   <section class="scope-intro ai-practice-intro">
    <h2>Tüm dönem sınava hazırlık soruları</h2>
    <p>${predCount} sınav tahmini ve ${similarCount} benzer alıştırma burada. Tahminlerin ilk 6 tanesi hocanın paylaşılan defterindeki soru tiplerine, 8 tanesi 1–7. hafta planına, 10 tanesi ise 9–15. hafta çok katlı ve eğrisel integral konularına dayanır.</p>
    <p>1. vize için kutupsal bölge/alan, tanım kümesi, düzlem, kısmi türev, gradyan ve ekstremum; 2. vize ve final için Fubini sıra değişimi, kutupsal/Jakobiyen dönüşümü, silindirik–küresel üç katlı integraller ve Green teoremiyle kapsamı tamamla.</p>
    <p>Bunlar çalışma önceliği öneren özgün alıştırmalardır; çıkmış veya kesin sınav sorusu değildir. Hocanın güncel kapsam duyurusunu esas al.</p>
    <p>Her kartta <strong>AI ile yapıldı</strong> etiketi ve dayanağı bulunur. Önce kendin dene, ardından konu anlatımını ve ayrıntılı çözümü aç.</p>
    <nav class="plan-links" aria-label="AI alıştırma grupları">
     <a href="#hoca-cozumu/ai" data-section="sinav-oncelikli">6 öncelikli tahmin ↓</a>
     <a href="#hoca-cozumu/ai" data-section="sinav-kapsam">8 kapsam sorusu (1–7. hf) ↓</a>
     <a href="#hoca-cozumu/ai" data-section="sinav-vize2-final">10 vize 2 / final tahmini (9–15. hf) ↓</a>
     <a href="#hoca-cozumu/ai" data-section="benzer-sorular">${similarCount} benzer soru ↓</a>
    </nav>
   </section>
   ${aiGroups.map((group, index) => `<section class="university-question-group" ${group.id ? `id="${esc(group.id)}"` : index === firstSimilarIndex ? 'id="benzer-sorular"' : ''}><h2>${esc(group.title)}</h2>
    ${group.description ? `<p class="prediction-group-description">${esc(group.description)}</p>` : ''}
    ${solutionCards(group.problems, 'h3')}</section>`).join('') || '<p class="empty-state">AI alıştırmaları yüklenemedi.</p>'}`;
 }
 if (showUniversityProblems) {
  const totalUniv = groups.reduce((n, g) => n + (g.problems?.length || 0), 0);
  return `${heading('Üniversite Soruları',`${totalUniv} çıkmış sınav ve çalışma sorusu, konu anlatımları ve adım adım Türkçe çözümleri.`)}
   ${links}
   <nav class="plan-links" aria-label="Üniversite soru grupları">${groups.filter(g => g.id).map(g => `<a href="#hoca-cozumu/universiteler" data-section="${esc(g.id)}">${esc(g.title)} (${g.problems.length}) ↓</a>`).join('')}</nav>
   ${groups.map(group => `<section class="university-question-group" ${group.id ? `id="${esc(group.id)}"` : ''}><h2>${esc(group.title)}</h2>
    ${solutionCards(group.problems, 'h3')}</section>`).join('') || '<p class="empty-state">Soru dosyası yüklenemedi.</p>'}`;
 }
 const notebook = problems.filter(problem => !problem.board && !problem.vize2);
 if (showClaudeExam) {
  const exams = window.MAT3_TEACHER_SOLUTIONS?.claudeExams || [];
  const examIndex = Math.min(Math.max(Number(examId) || 1, 1), exams.length || 1) - 1;
  const current = exams[examIndex];
  const exam = current?.questions || [];
  const total = exam.reduce((sum, q) => sum + q.points, 0);
  const minutes = exam.reduce((sum, q) => sum + q.minutes, 0);
  const cards = exam.map(q => ({...q, number: `${q.number}. soru (${q.points} p)`}));
  const examHref = index => `#hoca-cozumu/claude-tahmin${index ? `/${index + 1}` : ''}`;
  return `${heading(`Claude sınav tahmini · ${esc(current?.title || '')}`,`Vize 2 · ${exam.length} soru · 60 dakika · ${total} puan. Alan, hacim, ortalama değer ve ekstremum/uzaklık; kutupsal ve sıra değiştirme yok.`)}
   ${links}
   <nav class="plan-links claude-exam-switch" aria-label="Tahmin sınavları">
    ${exams.map((item, index) => `<a href="${examHref(index)}" ${index === examIndex ? 'aria-current="page"' : ''}>${esc(item.title)}</a>`).join('')}
   </nav>
   <section class="scope-intro">
    <h2>Bu tahmin neye dayanıyor?</h2>
    <ul>
     <li>Hocanın tahtaya yazdığı 2. vize başlıkları: alan, hacim, ortalama değer, integrasyon sırasını değiştirme. Alan, hacim ve ortalama değer için birer soru var.</li>
     <li>Hoca <strong>kutupsal koordinatların bu sınavda çıkmayacağını</strong> söyledi. Bu yüzden bütün sorular kartezyen.</li>
     <li><strong>Son duyum: integrasyon sırasını değiştirme de çıkmayabilir</strong> (kesin değil; hoca bu başlığı tahtadaki listeye yazmıştı). Bu yüzden tahminlerde sıra değiştirme sorusu yok; 1. sorular, hocanın listeyi yazmadan hemen önce tahtada çözdüğü <strong>ekstremum/uzaklık</strong> tipinden. 4. sorularda yine sıra seçiyorsun, ama orada hazır bir integralin sırası değiştirilmiyor, integral bölgeden doğru sırayla kuruluyor.</li>
     <li>Sıra değiştirme yine de çıkarsa: Vize 2 sayfasındaki <a href="#hoca-cozumu/vize-2">İntegrasyon sırasını değiştirme</a> grubunda tahtadaki 3 soru ve 10 alıştırma var (tahminlerden çıkarılan iki soru da orada).</li>
     <li>Soru tipleri hocanın tahtada çözdüğü kalıplardan: orijinin yüzeye uzaklığı, kritik nokta sınıflandırma, y / ln y sorusundaki yatay dilim, üçgen sorusundaki “veya” ile iki kurulum.</li>
     <li>İki tahmin birbirini tamamlar: aynı dört başlık, farklı kalıplar. İkisini de çözersen başlıkların bilinen bütün tiplerini görmüş olursun.</li>
     <li>Sınav 5 soru olursa beşinci soru büyük ihtimalle ikinci bir alan ya da hacim sorusu olur; hoca listeden vazgeçmediyse sıra değiştirme de olabilir.</li>
    </ul>
    <p>Bu bir <strong>tahmindir</strong>; çıkmış ya da kesin sınav sorusu değildir. Hocanın güncel duyurusu her zaman önceliklidir.</p>
   </section>
   <section class="university-question-group" id="claude-sinav-kagidi"><h2>Sınav kâğıdı</h2>
    <p class="prediction-group-description">Önce çözümlere bakmadan 60 dakika tut ve kâğıt üzerinde çöz. Önerilen süreler toplamı ${minutes} dk; kalan ${60 - minutes} dk kontrol için.</p>
    <ol class="claude-exam-paper">
     ${exam.map(q => `<li><div class="claude-exam-meta"><strong>${esc(q.number)}. Soru</strong><span>${q.points} puan</span><span>önerilen süre ${q.minutes} dk</span><span class="topic-chip">Konu: ${esc(q.topicLabel)}</span></div>
      <div class="teacher-question">${q.question.map(line => `<div>${guideText(line)}</div>`).join('')}</div></li>`).join('')}
    </ol>
   </section>
   <section class="university-question-group" id="claude-cevap-anahtari"><h2>Cevap anahtarı</h2>
    <ol class="claude-answer-key">${exam.map(q => `<li><details><summary>${esc(q.number)}. soru cevabını göster</summary><div>${guideText(q.answer)}</div></details></li>`).join('')}</ol>
   </section>
   <section class="university-question-group" id="claude-cozumler"><h2>Çözümler ve puanlama</h2>
    <p class="prediction-group-description">Her çözümde tahminin gerekçesi, adım adım çözüm, puanlama ve sık yapılan hata var.</p>
    ${solutionCards(cards, 'h3')}</section>
   ${examIndex + 1 < exams.length ? `<div class="plan-links"><a href="${examHref(examIndex + 1)}">${esc(exams[examIndex + 1].title)} →</a></div>` : ''}`;
 }
 if (showVize2 || showNotebook2) {
  const vize2Groups = [
   {id: 'vize2-sira', key: 'sira', title: 'İntegrasyon sırasını değiştirme', note: 'Son duyuma göre 2. vizede çıkmayabilir (kesin değil). Hocanın listesindeki 4. başlık ve tahtada en çok çözülen tip. Kalıp: integrandın verilen sırada ilkeli yok; bölgeyi çizip sırayı değiştirince dışarı çıkan uzunluk ya zincir kuralı çarpanını verir ya da paydayı sadeleştirir.'},
   {id: 'vize2-alan', key: 'alan', title: 'Alan', note: 'Hocanın listesindeki 1. başlık. Alan = ∬ 1 dA; iç integral her zaman "üst eğri − alt eğri" verir. Kutupsal bölgeler için aşağıdaki kutupsal gruba da bak.'},
   {id: 'vize2-hacim', key: 'hacim', title: 'Hacim', note: 'Hocanın listesindeki 2. başlık. Hacim = ∬ (üst yüzey) dA; asıl iş tabanı, yani tavanın z = 0 olduğu çizgiyi bulmaktır.'},
   {id: 'vize2-ortalama', key: 'ortalama', title: 'Ortalama değer', note: 'Hocanın listesindeki 3. başlık. f_ort = (1 / Alan) · ∬ f dA; iki integral hesaplanır, sonunda alana bölünür.'},
   {id: 'vize2-bolge', key: 'bolge', title: 'Bölge sınırlarını kurma (üçgen bölgeler)', note: 'Köşeleri verilen bölgede kenar doğrularını yazıp dilim yönünü seçme. Alan, hacim ve ortalama değer sorularının hepsi bu adımla başlar.'},
   {id: 'vize2-kutupsal', key: 'kutupsal', title: 'Kutupsal koordinatlarla iki katlı integral', note: 'Hoca kutupsalın 2. vizede çıkmayacağını söyledi; bu grup final için. Kural: integrandda x² + y² ya da bölgede çember varsa kutupsala geç; dA = r dr dθ.'},
   {id: 'vize2-jakobiyen', key: 'jakobiyen', title: 'Değişken dönüşümü ve Jakobiyen', note: 'u–v dönüşümüyle bölgeyi dikdörtgen ya da basit üçgene çevirme ve |J| alan çarpanı; fonksiyonel bağımlılık testi de burada.'},
   {id: 'vize2-ekstremum', key: 'ekstremum', title: 'Ekstremum ve uzaklık', note: 'Kritik nokta bulma, ikinci türev testi ve "bir noktanın yüzeye uzaklığı" problemleri.'}
  ];
  const originOf = problem => problem.board ? '11 Aralık tahtası (Defter 2)' : problem.practice ? '' : '12. hafta tahtası';
  const order = problem => problem.board ? 1 : problem.practice ? 2 : 0;
  let counter = 0;
  const grouped = vize2Groups.map(group => ({...group, problems: problems
   .filter(problem => problem.vize2Group === group.key)
   .sort((a, b) => order(a) - order(b))
   .map(problem => ({...problem, number: String(++counter), origin: originOf(problem), topicLabel: group.title}))})).filter(group => group.problems.length);
  const all = grouped.flatMap(group => group.problems);
  const boardCount = all.filter(problem => problem.origin).length;
  const practiceCount = all.length - boardCount;
  return `${heading('Vize 2',`2. vize konuları tek sayfada: hocanın iki derste tahtada çözdüğü ${boardCount} soru ve aynı tarzda ${practiceCount} örnek soru, konulara göre gruplu ve adım adım çözümlü.`)}
   ${links}
   <section class="scope-intro">
    <h2>Hocanın tahtaya yazdığı 2. vize başlıkları</h2>
    <ol>
     <li>Alan</li>
     <li>Hacim</li>
     <li>Ortalama değer</li>
     <li>İntegrasyon sırasını değiştirme</li>
    </ol>
    <p class="tip"><strong>Hoca kutupsal koordinatların 2. vizede çıkmayacağını söyledi.</strong> Kutupsal grubunu ve alan, hacim, ortalama değer gruplarındaki kutupsal örnekleri (disk, kardioid, paraboloid) finale bırakabilirsin. <strong>Son duyuma göre integrasyon sırasını değiştirme de çıkmayabilir</strong>; kesin değil, hoca bu başlığı tahtadaki listeye yazmıştı, o yüzden en azından kalıbı bil. Dört başlığa göre hazırlanmış iki ayrı 4 soruluk tahmin için <a href="#hoca-cozumu/claude-tahmin">Claude sınav tahmini</a> sekmesine bak.</p>
    <p>Bu sayfada 12. hafta tahtasındaki sorular, 11 Aralık tahtasındaki (eski “Defter soruları 2”) kutupsal, Jakobiyen ve ekstremum soruları ve benzer örnek sorular birlikte. Her kartın üstünde sorunun nereden geldiği yazar; “AI ile yapıldı” etiketliler özgün alıştırmadır, çıkmış veya kesin sınav sorusu değildir.</p>
    <p>Tahta çözümleri tahtadaki yolu izler; tahtada yazılmayan kontrol adımları eklendi. Hoca e^(x²) sorusunu yıldızladı. 12. hafta tahtasının köşesinde yarım kalan bir kritik nokta sorusu ((0, −2) ve (2, 2) noktaları) fotoğraflarda tam görünmediği için eklenmedi. 11 Aralık soruları Örnek sınav soruları bölümünde de var.</p>
    <nav class="plan-links" aria-label="Vize 2 konuları">
     ${grouped.map(group => `<a href="#hoca-cozumu/vize-2" data-section="${esc(group.id)}">${esc(group.title)} (${group.problems.length}) ↓</a>`).join('')}
    </nav>
   </section>
   ${grouped.map(group => `<section class="university-question-group" id="${esc(group.id)}"><h2>${esc(group.title)}</h2>
    <p class="prediction-group-description">${esc(group.note)}</p>
    ${solutionCards(group.problems, 'h3')}</section>`).join('') || '<p class="empty-state">Soru dosyası yüklenemedi.</p>'}`;
 }
 return `${heading('Hoca Çözümü Mat 3','Defterden aktarılan yedi soru ve adım adım çözümleri.')}
  ${links}
  <section class="scope-intro">
   <p>4. ve 6. soruların defterde eksik kalan çözüm adımları tamamlandı. Soruların altında çözümü ve varsa çizimi açabilirsin.</p>
   <div class="plan-links">
    <a href="hoca-cozumu/sayfa-1.jpeg" target="_blank" rel="noopener">Defter fotoğrafı 1 ↗</a>
    <a href="hoca-cozumu/sayfa-2.jpeg" target="_blank" rel="noopener">Defter fotoğrafı 2 ↗</a>
   </div>
  </section>
  ${solutionCards(notebook) || '<p class="empty-state">Soru dosyası yüklenemedi.</p>'}`;
}

function route(keepScroll=false){
 const parts=(location.hash.slice(1)||'dashboard').split('/');let [page,id,sectionIndex]=parts;
 if(page==='questions' && id){quizFilter=modules.some(m=>m.id===id)?id:'all';quizMode='all';}
 const showUniversityProblems=page==='hoca-cozumu' && id==='universiteler';
 const showAIProblems=page==='hoca-cozumu' && id==='ai';
 const showNotebook2=page==='hoca-cozumu' && id==='defter-2';
 const showVize2=page==='hoca-cozumu' && id==='vize-2';
 const showClaudeExam=page==='hoca-cozumu' && id==='claude-tahmin';
 const titles={dashboard:'Genel bakış',topics:'Konu anlatımları',module:'Konu anlatımları',questions:'Soru bankası',plan:'Çalışma planı',sources:'Kaynaklar',notes:'Bilmen gerekenler',scope:'Sınav kapsamı',mindmap:'Zihin haritası',youtube:'YouTube rehberi','ornek-sinav':'Örnek sınav soruları','critical-summary':'Kritik Özet','soru-ile-ogren':'Soru ile Öğren','hoca-cozumu':showClaudeExam?'Claude sınav tahmini':showVize2||showNotebook2?'Vize 2':showAIProblems?'AI alıştırmaları':showUniversityProblems?'Üniversite Soruları':'Hoca Çözümü Mat 3'};
 if(!titles[page])page='dashboard';
 updateNav(page);
 document.getElementById('breadcrumb').textContent=page==='module'?(modules.find(m=>m.id===id)?.shortTitle||'Konu anlatımı'):titles[page];
 main.innerHTML=page==='dashboard'?dashboard():page==='topics'?topics():page==='module'?lesson(id):page==='questions'?questions():page==='hoca-cozumu'?teacherSolutions(showUniversityProblems,showAIProblems,showNotebook2,showVize2,showClaudeExam,sectionIndex):page==='plan'?plan():page==='youtube'?youtubeGuide():page==='notes'?quickNotes(id):page==='scope'?examScope():page==='mindmap'?mindMap(id):page==='ornek-sinav'?ornekSinav(id):page==='critical-summary'?criticalSummary(id):page==='soru-ile-ogren'?soruIleOgren(id,sectionIndex):sources();
 document.title=`${page==='module'?(modules.find(m=>m.id===id)?.title||'Konu'):titles[page]} · mat3`;
 if(page==='youtube')updateGuideProgress();
 if(page==='critical-summary'){fitCriticalFormulas();document.fonts?.ready?.then(fitCriticalFormulas);}
 if(page==='hoca-cozumu')window.MAT3_TEACHER_SOLUTIONS?.drawPlots(main);
 if(!keepScroll){
  window.scrollTo({top:0,behavior:'instant'});
  const target=page==='module' && /^\d+$/.test(sectionIndex||'')?document.getElementById(`section-${sectionIndex}`):page==='mindmap' && id?document.getElementById('map-detail'):page==='soru-ile-ogren' && (sectionIndex || id)?document.getElementById(`sio-${sectionIndex || id}`):null;
  if(target){target.scrollIntoView({behavior:'instant',block:'start'});const title=target.querySelector('h2');if(title){title.setAttribute('tabindex','-1');title.focus({preventScroll:true});}}
 }
}
function toast(message){const el=document.getElementById('toast');el.textContent=message;el.classList.add('visible');clearTimeout(toast.timer);toast.timer=setTimeout(()=>el.classList.remove('visible'),2800);}
main.addEventListener('input',e=>{if(e.target.id==='module-search'){const term=e.target.value.toLocaleLowerCase('tr').trim();const results=modules.filter(m=>[m.title,m.description,...(m.sections||[]).map(s=>s.title)].join(' ').toLocaleLowerCase('tr').includes(term));document.getElementById('module-list').innerHTML=moduleCards(results);}});
main.addEventListener('click',e=>{
 const btn=e.target.closest('button,a');if(!btn)return;
 if(window.ORNEK_SINAV_VIEW?.click(btn,window.MAT3_ORNEK_SINAV,()=>{const y=window.scrollY;main.innerHTML=ornekSinav();window.scrollTo?.({top:y,behavior:'instant'});}))return;
 if(window.MAT3_SORU_ILE_OGREN_VIEW?.click(btn,window.MAT3_SORU_ILE_OGREN,()=>{const y=window.scrollY;main.innerHTML=soruIleOgren();window.scrollTo?.({top:y,behavior:'instant'});},toast))return;
 if(btn.dataset.section){e.preventDefault();document.getElementById(btn.dataset.section)?.scrollIntoView({behavior:'smooth',block:'start'});return;}
 if(btn.dataset.complete){const id=btn.dataset.complete;const wasDone=state.completed.includes(id);state.completed=wasDone?state.completed.filter(x=>x!==id):[...state.completed,id];persist();route(true);toast(storageAvailable?(wasDone?'Modül yeniden çalışılacak olarak işaretlendi.':'Bir adım daha tamamlandı. Güzel ilerliyorsun!'):'İlerleme bu oturumda tutuluyor; tarayıcı kaydetmeye izin vermedi.');return;}
 if(btn.dataset.answer){const key=btn.dataset.answer;state.answers[key]=Number(btn.dataset.index);persist();const q=allQuestions.find(q=>questionKey(q)===key);const card=btn.closest('.quiz-card');if(q&&card){const index=Array.from(document.querySelectorAll('.quiz-card')).indexOf(card);card.outerHTML=quizCard(q,index);}const numbers=main.querySelectorAll('.stat-number');if(numbers.length===3){numbers[0].innerHTML=`${answered()}<small>/ ${allQuestions.length}</small>`;numbers[1].textContent=score();numbers[2].innerHTML=`${answered()?Math.round(score()/answered()*100):0}<small>%</small>`;}return;}
 if(btn.dataset.retry){delete state.answers[btn.dataset.retry];persist();route(true);return;}
 if(btn.dataset.filter){quizFilter=btn.dataset.filter;quizMode='all';if(location.hash!==`#questions/${quizFilter}`)location.hash=`questions/${quizFilter}`;else route(true);return;}
 if(btn.dataset.difficulty){quizDifficulty=btn.dataset.difficulty;main.innerHTML=questions();return;}
 if(btn.dataset.mode){quizMode=btn.dataset.mode;main.innerHTML=questions();return;}
 if(btn.id==='reset-practice'){if(!window.confirm('Tüm soru yanıtların sıfırlansın mı? Tamamlanan modüllerin korunacak.'))return;state.answers={};persist();route(true);toast('Soru yanıtların sıfırlandı. Yeni bir başlangıç.');return;}
 if(btn.id==='reset-all'){if(!window.confirm('Bu cihazdaki soru yanıtları, modül ilerlemesi ve rehber işaretleri silinsin mi?'))return;state.answers={};state.completed=[];state.guideChecks=[];persist();window.MAT3_SORU_ILE_OGREN_VIEW?.resetAll?.();route(true);toast('İlerlemen sıfırlandı.');}
});
document.querySelector('.skip-link').addEventListener('click',e=>{e.preventDefault();main.focus({preventScroll:true});main.scrollIntoView({behavior:'instant',block:'start'});});
let fitTimer;
window.addEventListener('resize',()=>{clearTimeout(fitTimer);fitTimer=setTimeout(fitCriticalFormulas,120);});
window.addEventListener('hashchange',()=>route());route();
})();
