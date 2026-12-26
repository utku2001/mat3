const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');

const root = path.resolve(__dirname, '..');
const katex = require('../vendor/katex/katex.min.js');
const context = { window: { katex }, console };
const scripts = [
  'content.js',
  'notes.js',
  'videos.js',
  'polar-notes.js',
  'math-format.js',
  'learning-guide.js',
  'bologna-scope.js',
  'study-scope.js',
  'detailed-explanations.js',
  'mind-map.js',
  'obsidian-content.js',
  'mat3-extensions.js',
  'mat3-integrals.js',
  'mat3-question-bank.js',
  'youtube-guide.js',
  'hoca-cozumu.js',
  'universite-sorulari.js',
  'ai-sorulari.js',
  'sinav-tahminleri.js',
  'mat3-critical-summary.js'
];
for (const file of scripts) {
  vm.runInNewContext(fs.readFileSync(path.join(root, file), 'utf8'), context, { filename: file });
}

const content = context.window.MAT3_CONTENT;
const mindMap = context.window.MAT3_MIND_MAP;
const mathFmt = context.window.MAT3_MATH;
assert.ok(content && Array.isArray(content.modules));
assert.equal(content.modules.length, 10);

const moduleIds = new Set();
const NEW_MAT3_MODULES = new Set(['double-integrals', 'polar-jacobian', 'triple-integrals', 'line-integrals']);
const NEW_MAT3_EXT_TITLES = new Set([
  'Kutupsal eşitsizliklerle bölge çizimi',
  'Vektörel çarpım, açı ve nokta–düzlem uzaklığı',
  'Uzay eğrisine teğet doğru ve yay uzunluğu',
  'Ters trigonometrik tanım kümeleri ve seviye yüzeyleri',
  'Kutupsal koordinatlarla limit testi',
  'Parçalı fonksiyonda tanımdan kısmi türev ve diferansiyellenebilirlik',
  'İki parametreli zincir kuralı ve ağaç diyagramı',
  'Üç değişkende Lagrange çarpanı ve mesafe optimizasyonu'
]);
let sectionCount = 0;
let deepNewSectionCount = 0;
let exampleCount = 0;
let exampleFormulaCount = 0;
let questionCount = 0;
let formulaCount = 0;

function renderLatex(expr, label) {
  assert.ok(typeof expr === 'string' && expr.trim(), `Boş LaTeX: ${label}`);
  katex.renderToString(expr, { displayMode: true, throwOnError: true, strict: 'ignore', trust: false });
  formulaCount++;
}

function assertNoDelimitedMath(text, label) {
  assert.ok(!/(?<!\\)\$[^$]+\$|\\\(|\\\[/.test(String(text || '')), `mathText alanında ham ayraç (${label}): ${text}`);
}

for (const m of content.modules) {
  assert.ok(m.id && !moduleIds.has(m.id), `Tekrarlayan modül id: ${m.id}`);
  moduleIds.add(m.id);
  assert.ok(m.title && m.shortTitle && m.description, `Eksik modül bilgisi: ${m.id}`);
  assert.ok(m.learningIntro?.prerequisites?.length, `learningIntro.prerequisites eksik: ${m.id}`);
  assert.ok(m.learningIntro?.symbols?.length, `learningIntro.symbols eksik: ${m.id}`);
  assert.ok(m.learningIntro?.advice, `learningIntro.advice eksik: ${m.id}`);
  assert.ok(Array.isArray(m.sections) && m.sections.length >= 4, `Az bölüm: ${m.id}`);
  assert.ok(Array.isArray(m.examples) && m.examples.length >= 2, `Az örnek: ${m.id}`);
  assert.ok(Array.isArray(m.checklist) && m.checklist.length >= 3, `Az kontrol maddesi: ${m.id}`);

  const secTitles = new Set();
  for (const s of m.sections) {
    assert.ok(s.title && !secTitles.has(s.title), `Tekrarlayan başlık: ${m.id}:${s.title}`);
    secTitles.add(s.title);
    assert.ok(s.body, `body eksik: ${s.title}`);
    assert.ok(s.tip, `tip eksik: ${s.title}`);
    assertNoDelimitedMath(s.body, `${m.id}:${s.title}:body`);
    assertNoDelimitedMath(s.tip, `${m.id}:${s.title}:tip`);

    if (s.formulaLatex) {
      const list = Array.isArray(s.formulaLatex) ? s.formulaLatex : [s.formulaLatex];
      list.forEach((f, idx) => renderLatex(f, `${s.title}:formulaLatex[${idx}]`));
    } else if (mathFmt?.formula(s)) {
      formulaCount++;
    } else {
      assert.ok(s.formula, `Formül eksik: ${s.title}`);
    }

    assert.ok(s.guide?.goal, `guide.goal eksik: ${s.title}`);
    assert.ok(Array.isArray(s.guide.steps) && s.guide.steps.length >= 3, `guide.steps eksik: ${s.title}`);
    assert.ok(s.guide.check?.question && s.guide.check?.answer, `guide.check eksik: ${s.title}`);
    assertNoDelimitedMath(s.guide.goal, `${s.title}:goal`);
    assertNoDelimitedMath(s.guide.check.question, `${s.title}:check.q`);
    assertNoDelimitedMath(s.guide.check.answer, `${s.title}:check.a`);
    if (s.guide.check.latex) renderLatex(s.guide.check.latex, `${s.title}:check.latex`);
    for (const st of s.guide.steps) {
      assert.ok(st.title && st.body, `guide step eksik: ${s.title}`);
      assertNoDelimitedMath(st.body, `${s.title}:step`);
      if (st.latex) renderLatex(st.latex, `${s.title}:step.latex`);
    }

    assert.ok(Array.isArray(s.deepDive?.why) && s.deepDive.why.length >= 2, `deepDive.why eksik: ${s.title}`);
    assert.ok(s.deepDive.when, `deepDive.when eksik: ${s.title}`);
    assert.ok(Array.isArray(s.deepDive.reading) && s.deepDive.reading.length >= 2, `deepDive.reading eksik: ${s.title}`);
    assert.ok(s.deepDive.worked?.question && Array.isArray(s.deepDive.worked?.steps) && s.deepDive.worked.steps.length >= 2, `deepDive.worked eksik: ${s.title}`);
    assert.ok(s.deepDive.mistake, `deepDive.mistake eksik: ${s.title}`);
    s.deepDive.why.forEach(w => assertNoDelimitedMath(w, `${s.title}:why`));
    assertNoDelimitedMath(s.deepDive.when, `${s.title}:when`);
    s.deepDive.reading.forEach(r => assertNoDelimitedMath(r, `${s.title}:reading`));
    assertNoDelimitedMath(s.deepDive.worked.question, `${s.title}:worked.q`);
    assertNoDelimitedMath(s.deepDive.mistake, `${s.title}:mistake`);
    for (const wst of s.deepDive.worked.steps) {
      assert.ok(wst.text, `worked step text eksik: ${s.title}`);
      assertNoDelimitedMath(wst.text, `${s.title}:worked.step`);
      if (wst.latex) renderLatex(wst.latex, `${s.title}:worked.latex`);
    }

    if (NEW_MAT3_MODULES.has(m.id) || NEW_MAT3_EXT_TITLES.has(s.title)) {
      assert.ok(s.body.length >= 360, `Yeni bölüm body kısa (${s.body.length}): ${s.title}`);
      assert.ok(Array.isArray(s.formulaLatex) && s.formulaLatex.length >= 2, `Yeni bölüm formulaLatex < 2: ${s.title}`);
      assert.ok(s.guide.steps.filter(st => st.latex).length >= 2, `Yeni bölüm guide step latex < 2: ${s.title}`);
      assert.ok(Boolean(s.guide.check.latex), `Yeni bölüm guide check latex eksik: ${s.title}`);
      assert.ok(s.deepDive.why.length >= 3, `Yeni bölüm deepDive.why < 3: ${s.title}`);
      assert.ok(s.deepDive.reading.length >= 4, `Yeni bölüm deepDive.reading < 4: ${s.title}`);
      assert.ok(s.deepDive.worked.steps.length >= 4, `Yeni bölüm worked.steps < 4: ${s.title}`);
      assert.ok(s.deepDive.worked.steps.filter(wst => wst.latex).length >= 3, `Yeni bölüm worked latex < 3: ${s.title}`);
      deepNewSectionCount++;
    }
    sectionCount++;
  }

  for (const ex of m.examples) {
    assert.ok(ex.title && ex.question && Array.isArray(ex.steps) && ex.steps.length >= 3 && ex.answer, `Örnek eksik: ${m.id}:${ex.title}`);
    assertNoDelimitedMath(ex.question, `${m.id}:ex.q`);
    ex.steps.forEach(st => assertNoDelimitedMath(st, `${m.id}:ex.step`));
    assertNoDelimitedMath(ex.answer, `${m.id}:ex.ans`);
    if (NEW_MAT3_MODULES.has(m.id)) {
      assert.ok(ex.formulaLatex, `Yeni modül örneğinde formulaLatex eksik: ${m.id}:${ex.title}`);
      assert.ok(ex.steps.length >= 4, `Yeni modül örneğinde adım < 4: ${m.id}:${ex.title}`);
    }
    if (ex.formulaLatex) {
      const list = Array.isArray(ex.formulaLatex) ? ex.formulaLatex : [ex.formulaLatex];
      list.forEach((f, idx) => renderLatex(f, `${m.id}:${ex.title}:ex.formulaLatex[${idx}]`));
      assert.ok(ex.steps.length >= 4, `Formüllü örnekte adım < 4: ${m.id}:${ex.title}`);
      exampleFormulaCount++;
    }
    exampleCount++;
  }

  const qids = new Set();
  const diffCounts = { kolay: 0, orta: 0, zor: 0 };
  assert.ok(m.examples.length >= 5, `Modülde < 5 örnek: ${m.id} (${m.examples.length})`);
  for (const q of m.questions) {
    assert.ok(q.id && !qids.has(q.id), `Tekrarlayan soru id: ${m.id}:${q.id}`);
    qids.add(q.id);
    assert.ok(['kolay', 'orta', 'zor'].includes(q.difficulty), `Zorluk etiketi eksik/geçersiz: ${m.id}:${q.id}`);
    diffCounts[q.difficulty]++;
    assert.ok(q.question && Array.isArray(q.options) && q.options.length === 4, `Seçenek hatası: ${m.id}:${q.id}`);
    assert.ok(Number.isInteger(q.correctIndex) && q.correctIndex >= 0 && q.correctIndex < 4, `correctIndex hatası: ${m.id}:${q.id}`);
    assert.ok(q.explanation && q.options.every(Boolean), `Soru detayı eksik: ${m.id}:${q.id}`);
    assertNoDelimitedMath(q.question, `${m.id}:${q.id}:q`);
    q.options.forEach(o => assertNoDelimitedMath(o, `${m.id}:${q.id}:opt`));
    assertNoDelimitedMath(q.explanation, `${m.id}:${q.id}:exp`);
    questionCount++;
  }
  assert.ok(diffCounts.kolay >= 3 && diffCounts.orta >= 3 && diffCounts.zor >= 3, `Dengesiz zorluk dağılımı (${m.id}): ${JSON.stringify(diffCounts)}`);
}

// Mind map kapsama kontrolü
for (const m of content.modules) {
  const branch = mindMap[m.id];
  assert.ok(branch, `MAT3_MIND_MAP dalı eksik: ${m.id}`);
  assert.ok(branch.label && branch.question && branch.summary && branch.needs && branch.connection);
  branch.prerequisites.forEach(pk => assert.ok(mindMap[pk], `Geçersiz önkoşul ${m.id} -> ${pk}`));
  const covered = new Set();
  for (const g of branch.groups) {
    for (const idx of g.sections) {
      assert.ok(Number.isInteger(idx) && idx >= 0 && idx < m.sections.length, `Aralık dışı zihin haritası indeksi: ${m.id}:${idx}`);
      assert.ok(!covered.has(idx), `Tekrarlayan zihin haritası indeksi: ${m.id}:${idx}`);
      covered.add(idx);
    }
  }
  assert.equal(covered.size, m.sections.length, `Zihin haritasında eksik bölüm var: ${m.id} (${covered.size}/${m.sections.length})`);
}

// Bologna scope 16 hafta kontrolü
assert.equal(content.bolognaScope.topics.length, 7);
assert.equal(content.bolognaScope.afterMidterm.length, 9);
for (const item of [...content.bolognaScope.topics, ...content.bolognaScope.afterMidterm]) {
  if (item.moduleId) assert.ok(moduleIds.has(item.moduleId), `Geçersiz bologna moduleId: ${item.moduleId}`);
}
for (const src of content.sources) {
  assert.equal(new URL(src.url).protocol, 'https:', `HTTPS değil: ${src.url}`);
}

// guideText kullanan tüm ek dosyaların içindeki LaTeX ifadelerini kontrol et
function inspectGuideText(val, label) {
  if (Array.isArray(val)) { val.forEach((v, i) => inspectGuideText(v, `${label}[${i}]`)); return; }
  if (val && typeof val === 'object') { for (const [k, v] of Object.entries(val)) inspectGuideText(v, `${label}.${k}`); return; }
  if (typeof val !== 'string') return;
  const re = /\\\[([\s\S]+?)\\\]|\\\((.+?)\\\)/g;
  for (const match of val.matchAll(re)) {
    const tex = match[1] || match[2];
    katex.renderToString(tex, { displayMode: Boolean(match[1]), throwOnError: true, strict: 'ignore', trust: false });
    formulaCount++;
  }
}
inspectGuideText(context.window.MAT3_YOUTUBE_GUIDE, 'youtube');
inspectGuideText(context.window.MAT3_TEACHER_SOLUTIONS, 'hoca');
inspectGuideText(context.window.MAT3_UNIVERSITY_PROBLEMS, 'univ');
inspectGuideText(context.window.MAT3_AI_PROBLEMS, 'ai');

// Tüm uygulama entegrasyon kontrolleri (hızlı notlar, AI 2. vize/final tahminleri, YouTube/açık kaynak rehberi, 12 günlük kısa rota)
const qn = content.quickNotes;
assert.ok(qn && Array.isArray(qn.multivariable) && qn.multivariable.length >= 12, `quickNotes.multivariable < 12 (${qn?.multivariable?.length})`);
for (const card of qn.multivariable) {
  assert.ok(card.title && card.body && card.formulaLatex, `quickNotes kart eksik: ${card.title}`);
  assertNoDelimitedMath(card.title, `qn:${card.title}`);
  assertNoDelimitedMath(card.body, `qn:${card.title}:body`);
  assertNoDelimitedMath(card.tip, `qn:${card.title}:tip`);
  (Array.isArray(card.formulaLatex) ? card.formulaLatex : [card.formulaLatex]).forEach((f, idx) => renderLatex(f, `qn:${card.title}[${idx}]`));
}
assert.ok(Array.isArray(qn.examples) && qn.examples.length >= 8, `quickNotes.examples < 8 (${qn?.examples?.length})`);
for (const ex of qn.examples) {
  assert.ok(ex.title && ex.question && ex.steps?.length >= 4 && ex.answer && ex.formulaLatex, `quickNotes örnek eksik: ${ex.title}`);
  assertNoDelimitedMath(ex.question, `qn-ex:${ex.title}:q`);
  ex.steps.forEach(st => assertNoDelimitedMath(st, `qn-ex:${ex.title}:step`));
  assertNoDelimitedMath(ex.answer, `qn-ex:${ex.title}:ans`);
  (Array.isArray(ex.formulaLatex) ? ex.formulaLatex : [ex.formulaLatex]).forEach((f, idx) => renderLatex(f, `qn-ex:${ex.title}[${idx}]`));
}

const aiGroups = context.window.MAT3_AI_PROBLEMS || [];
const vize2Group = aiGroups.find(g => g.id === 'sinav-vize2-final');
assert.ok(vize2Group && vize2Group.problems.length >= 10, 'sinav-vize2-final 10 tahmin eksik');
const totalAiProblems = aiGroups.reduce((n, g) => n + g.problems.length, 0);
assert.ok(totalAiProblems >= 38, `Toplam AI alıştırması < 38: ${totalAiProblems}`);

const ytGuide = context.window.MAT3_YOUTUBE_GUIDE;
assert.ok(ytGuide && ytGuide.sections.length >= 15, `MAT3_YOUTUBE_GUIDE bölüm sayısı < 15: ${ytGuide?.sections?.length}`);

const obsPlan = content.obsidianPlan;
assert.ok(obsPlan && obsPlan.days.length >= 12, `obsidianPlan gün sayısı < 12: ${obsPlan?.days?.length}`);
for (const day of obsPlan.days) {
  for (const [, href] of day.links) {
    const mMatch = href.match(/^module\/([^/]+)\/(\d+)$/);
    if (mMatch) {
      const mod = content.modules.find(x => x.id === mMatch[1]);
      assert.ok(mod && Number(mMatch[2]) < mod.sections.length, `Geçersiz obsidianPlan bağlantısı: ${href}`);
    }
  }
}

const univGroups = context.window.MAT3_UNIVERSITY_PROBLEMS || [];
assert.equal(univGroups.length, 10, `Beklenen 10 üniversite soru grubu, bulunan ${univGroups.length}`);
let univTotal = 0;
for (const ug of univGroups) {
  assert.ok(ug.id && ug.title && Array.isArray(ug.problems) && ug.problems.length >= 4, `Üniversite grubu eksik: ${ug.title}`);
  for (const up of ug.problems) {
    assert.ok(moduleIds.has(up.module), `Geçersiz üniversite sorusu modülü: ${up.module}`);
    for (const s of up.sources || []) assert.equal(new URL(s.url).protocol, 'https:', `HTTPS değil: ${s.url}`);
    univTotal++;
  }
}
assert.ok(univTotal >= 56, `Beklenen en az 56 üniversite sorusu, bulunan ${univTotal}`);

assert.ok(sectionCount >= 61, `Beklenen en az 61 bölüm, bulunan ${sectionCount}`);
assert.equal(deepNewSectionCount, 28, `Beklenen 28 yeni detaylı bölüm, bulunan ${deepNewSectionCount}`);
assert.ok(exampleCount >= 57, `Beklenen en az 57 örnek, bulunan ${exampleCount}`);
assert.ok(exampleFormulaCount >= 40, `Beklenen en az 40 formüllü örnek, bulunan ${exampleFormulaCount}`);
assert.ok(questionCount >= 122, `Beklenen en az 122 soru, bulunan ${questionCount}`);

// 4–15. hafta kapsamlı Kritik Konu Özeti kontrolü
const crit3 = context.window.MAT3_CRITICAL_SUMMARY;
assert.ok(Array.isArray(crit3) && crit3.length === 7, `MAT3_CRITICAL_SUMMARY 7 modül bekleniyor, bulunan ${crit3?.length}`);
for (const c of crit3) {
  const mod = content.modules.find(m => m.id === c.id);
  assert.ok(mod, `Geçersiz MAT3 kritik özet modülü: ${c.id}`);
  assert.ok(c.week && c.takeaway && Array.isArray(c.overview) && c.overview.length >= 2, `MAT3 kritik özet üst bilgi eksik: ${c.id}`);
  assertNoDelimitedMath(c.takeaway, `mat3-crit:${c.id}:takeaway`);
  c.overview.forEach(p => assertNoDelimitedMath(p, `mat3-crit:${c.id}:overview`));
  assert.equal(c.points.length, mod.sections.length, `MAT3 kritik özet tüm bölümleri kapsamalı: ${c.id}`);
  const seenSec = new Set();
  for (const pt of c.points) {
    assert.ok(Number.isInteger(pt.section) && pt.section >= 0 && pt.section < mod.sections.length && !seenSec.has(pt.section), `Geçersiz/tekrarlı MAT3 kritik section: ${c.id}:${pt.section}`);
    seenSec.add(pt.section);
    assertNoDelimitedMath(pt.body, `mat3-crit:${c.id}:${pt.title}`);
    renderLatex(pt.formula, `mat3-crit:${c.id}:${pt.title}`);
  }
  assert.ok(Array.isArray(c.formulaSheet) && c.formulaSheet.length >= 2, `MAT3 formulaSheet eksik: ${c.id}`);
  for (const sh of c.formulaSheet) {
    assertNoDelimitedMath(sh.body, `mat3-sheet:${c.id}:${sh.title}`);
    sh.formulas.forEach((f, idx) => renderLatex(f, `mat3-sheet:${c.id}[${idx}]`));
  }
  assert.ok(Array.isArray(c.examPatterns) && c.examPatterns.length >= 2, `MAT3 examPatterns eksik: ${c.id}`);
  for (const pat of c.examPatterns) {
    assertNoDelimitedMath(pat.when, `mat3-pat:${c.id}:${pat.title}:when`);
    pat.steps.forEach(st => assertNoDelimitedMath(st, `mat3-pat:${c.id}:${pat.title}:step`));
    renderLatex(pat.formula, `mat3-pat:${c.id}:${pat.title}`);
  }
  assert.ok(Array.isArray(c.traps) && c.traps.length >= 3, `MAT3 traps eksik: ${c.id}`);
  c.traps.forEach(t => assertNoDelimitedMath(t, `mat3-trap:${c.id}`));
  assert.ok(c.studentNote?.title && c.studentNote?.prompt && c.studentNote?.answer && c.studentNote?.formula, `MAT3 studentNote eksik: ${c.id}`);
  assertNoDelimitedMath(c.studentNote.body, `mat3-sn:${c.id}:body`);
  assertNoDelimitedMath(c.studentNote.prompt, `mat3-sn:${c.id}:prompt`);
  assertNoDelimitedMath(c.studentNote.answer, `mat3-sn:${c.id}:answer`);
  renderLatex(c.studentNote.formula, `mat3-sn:${c.id}`);
}
console.log(`MAT3 content: ${content.modules.length} modules, ${sectionCount} sections (${deepNewSectionCount} deep new), ${exampleCount} examples (${exampleFormulaCount} with KaTeX), ${questionCount} tiered questions, ${univTotal} university problems, ${crit3.length} critical module summaries, ${formulaCount} KaTeX checks: OK`);
