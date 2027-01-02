const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const katex = require('../vendor/katex/katex.min.js');

const context = { window: { katex }, console };
const dataScripts = [
  '../math-format.js',
  'data.js',
  'content.js',
  'detailed-explanations.js',
  'curriculum-foundations.js',
  'curriculum-limits-continuity.js',
  'curriculum-derivatives.js',
  'curriculum-transcendentals-analysis.js',
  'question-bank.js',
  'question-bank-ytumat1001.js',
  'mind-map.js',
  'notes.js',
  'youtube-guide.js',
  'exam-prep.js',
  'critical-summary-first.js',
  'critical-summary-later.js',
  'critical-formulas.js',
  'critical-student-notes.js'
];
for (const f of dataScripts) {
  vm.runInNewContext(fs.readFileSync(path.join(root, 'mat1', f), 'utf8'), context, { filename: f });
}

const content = context.window.MAT1_CONTENT;
const mindMap = context.window.MAT1_MIND_MAP;
const quickNotes = context.window.MAT1_QUICK_NOTES;
assert.equal(content.modules.length, 10);

const NEW_MAT1_TITLES = new Set([
  'İkinci derece ve rasyonel eşitsizliklerde işaret tablosu',
  'Dizilerde Sıkıştırma Teoremi ve alt diziler',
  'Temel özel dizi limitleri ve köklü eşlenik',
  'Ölçekleme, yansıma ve temel trigonometrik özdeşlikler',
  'Limit kuralları ve (1 − cos u)/u limiti',
  'Bir fonksiyon olarak türev: f ve f′ grafik ilişkisi',
  'Bir aralık üzerinde türev ve artan–azalan fonksiyonlara giriş',
  'Ters trigonometrik türevlerin tamamı: arccot, arcsec ve arccsc',
  'Hiperbolik özdeşlikler ve tüm ters hiperbolik türevler'
]);

let sections = 0;
let newSectionCount = 0;
let examples = 0;
let exampleFormulaCount = 0;
let questions = 0;
let formulas = 0;

function renderLatex(expr, display = true) {
  assert.ok(typeof expr === 'string' && expr.trim());
  katex.renderToString(expr, { displayMode: display, throwOnError: true, strict: 'ignore', trust: false });
  formulas++;
}

function assertNoDelimitedMath(text, label) {
  assert.ok(!/(?<!\\)\$[^$]+\$|\\\(|\\\[/.test(String(text || '')), `Ham ayraç (${label}): ${text}`);
}

for (const m of content.modules) {
  assert.ok(m.learningIntro?.prerequisites?.length, `learningIntro eksik: ${m.id}`);
  assert.ok(m.learningIntro?.symbols?.length, `symbols eksik: ${m.id}`);
  assert.ok(m.learningIntro?.advice, `advice eksik: ${m.id}`);

  for (const s of m.sections) {
    assert.ok(s.formulaLatex, `formulaLatex eksik: ${m.id}:${s.title}`);
    (Array.isArray(s.formulaLatex) ? s.formulaLatex : [s.formulaLatex]).forEach(f => renderLatex(f));
    assert.ok(s.tip, `tip eksik: ${s.title}`);
    assertNoDelimitedMath(s.body, `${s.title}:body`);
    assertNoDelimitedMath(s.tip, `${s.title}:tip`);
    assert.ok(s.deepDive, `deepDive eksik: ${s.title}`);
    assert.ok(Array.isArray(s.deepDive.why) && s.deepDive.why.length >= 2, `deepDive.why eksik: ${s.title}`);
    assert.ok(s.deepDive.when, `deepDive.when eksik: ${s.title}`);
    assert.ok(Array.isArray(s.deepDive.reading) && s.deepDive.reading.length >= 2, `deepDive.reading eksik: ${s.title}`);
    assert.ok(s.deepDive.worked?.question && s.deepDive.worked?.steps?.length >= 1, `deepDive.worked eksik: ${s.title}`);
    assert.ok(s.deepDive.mistake, `deepDive.mistake eksik: ${s.title}`);
    s.deepDive.why.forEach(w => assertNoDelimitedMath(w, `${s.title}:why`));
    assertNoDelimitedMath(s.deepDive.when, `${s.title}:when`);
    s.deepDive.reading.forEach(r => assertNoDelimitedMath(r, `${s.title}:reading`));
    assertNoDelimitedMath(s.deepDive.worked.question, `${s.title}:worked.q`);
    assertNoDelimitedMath(s.deepDive.mistake, `${s.title}:mistake`);
    for (const wst of s.deepDive.worked.steps) {
      assert.ok(wst.text);
      assertNoDelimitedMath(wst.text, `${s.title}:worked.step`);
      if (wst.latex) renderLatex(wst.latex);
    }

    assert.ok(s.guide?.goal, `guide.goal eksik: ${s.title}`);
    assert.ok(Array.isArray(s.guide.steps) && s.guide.steps.length >= 2, `guide.steps eksik: ${s.title}`);
    assert.ok(s.guide.check?.question && s.guide.check?.answer, `guide.check eksik: ${s.title}`);
    assertNoDelimitedMath(s.guide.goal, `${s.title}:goal`);
    assertNoDelimitedMath(s.guide.check.question, `${s.title}:check.q`);
    assertNoDelimitedMath(s.guide.check.answer, `${s.title}:check.a`);
    if (s.guide.check.latex) renderLatex(s.guide.check.latex);
    for (const st of s.guide.steps) {
      assert.ok(st.title && st.body, `guide step eksik: ${s.title}`);
      assertNoDelimitedMath(st.body, `${s.title}:guide.step`);
      if (st.latex) renderLatex(st.latex);
    }

    assert.ok(s.body.length >= 360, `MAT1 bölüm body kısa (${s.body.length}): ${s.title}`);
    assert.ok(Array.isArray(s.formulaLatex) && s.formulaLatex.length >= 2, `MAT1 formulaLatex < 2: ${s.title}`);
    assert.ok(s.guide.steps.length >= 3, `MAT1 guide.steps < 3: ${s.title}`);
    assert.ok(s.guide.steps.filter(st => st.latex).length >= 2, `MAT1 guide latex < 2: ${s.title}`);
    assert.ok(Boolean(s.guide.check.latex), `MAT1 guide check latex eksik: ${s.title}`);
    assert.ok(s.deepDive.why.length >= 3, `MAT1 deepDive.why < 3: ${s.title}`);
    assert.ok(s.deepDive.reading.length >= 4, `MAT1 deepDive.reading < 4: ${s.title}`);
    assert.ok(s.deepDive.worked.steps.length >= 4, `MAT1 worked.steps < 4: ${s.title}`);
    assert.ok(s.deepDive.worked.steps.filter(wst => wst.latex).length >= 3, `MAT1 worked latex < 3: ${s.title}`);
    if (NEW_MAT1_TITLES.has(s.title)) newSectionCount++;
    sections++;
  }
  assert.ok(m.examples.length >= 5, `MAT1 modülünde < 5 örnek: ${m.id} (${m.examples.length})`);
  for (const ex of m.examples) {
    assert.ok(ex.title && ex.question && Array.isArray(ex.steps) && ex.steps.length >= 3 && ex.answer, `Örnek eksik: ${m.id}:${ex.title}`);
    assertNoDelimitedMath(ex.question, `${m.id}:ex.q`);
    ex.steps.forEach(st => assertNoDelimitedMath(st, `${m.id}:ex.step`));
    assertNoDelimitedMath(ex.answer, `${m.id}:ex.ans`);
    if (ex.formulaLatex) {
      const list = Array.isArray(ex.formulaLatex) ? ex.formulaLatex : [ex.formulaLatex];
      list.forEach(f => renderLatex(f));
      assert.ok(ex.steps.length >= 4, `Formüllü MAT1 örneğinde adım < 4: ${m.id}:${ex.title}`);
      exampleFormulaCount++;
    }
  }
  const qids = new Set();
  const diffCounts = { kolay: 0, orta: 0, zor: 0 };
  for (const q of m.questions) {
    assert.ok(q.id && !qids.has(q.id), `Tekrarlayan MAT1 soru id: ${m.id}:${q.id}`);
    qids.add(q.id);
    assert.ok(['kolay', 'orta', 'zor'].includes(q.difficulty), `MAT1 zorluk etiketi eksik: ${m.id}:${q.id}`);
    diffCounts[q.difficulty]++;
    assert.ok(q.question && Array.isArray(q.options) && q.options.length === 4 && new Set(q.options).size === 4 && q.explanation, `MAT1 soru eksik veya tekrarlı şık: ${m.id}:${q.id}`);
    assert.ok(Number.isInteger(q.correctIndex) && q.correctIndex >= 0 && q.correctIndex < 4, `MAT1 correctIndex hatası: ${m.id}:${q.id}`);
    assertNoDelimitedMath(q.question, `${m.id}:${q.id}:q`);
    q.options.forEach(o => assertNoDelimitedMath(o, `${m.id}:${q.id}:opt`));
    assertNoDelimitedMath(q.explanation, `${m.id}:${q.id}:exp`);
  }
  assert.ok(diffCounts.kolay >= 5 && diffCounts.orta >= 5 && diffCounts.zor >= 5, `MAT1 dengesiz zorluk (${m.id}): ${JSON.stringify(diffCounts)}`);
  examples += m.examples.length;
  questions += m.questions.length;

  const branch = mindMap[m.id];
  assert.ok(branch, `MAT1_MIND_MAP dalı eksik: ${m.id}`);
  branch.prerequisites.forEach(pk => assert.ok(mindMap[pk], `Geçersiz önkoşul: ${m.id} -> ${pk}`));
  const covered = new Set();
  for (const g of branch.groups) {
    for (const idx of g.sections) {
      assert.ok(idx >= 0 && idx < m.sections.length, `Aralık dışı zihin haritası indeksi: ${m.id}:${idx}`);
      assert.ok(!covered.has(idx), `Tekrarlayan zihin haritası indeksi: ${m.id}:${idx}`);
      covered.add(idx);
    }
  }
  assert.equal(covered.size, m.sections.length, `Zihin haritası eksik bölüm: ${m.id}`);
}

assert.equal(sections, 77);
assert.equal(newSectionCount, 9);
assert.equal(examples, 82);
assert.ok(exampleFormulaCount >= 53, `Beklenen en az 53 formüllü MAT1 örneği, bulunan ${exampleFormulaCount}`);
assert.equal(questions, 184);
assert.ok(quickNotes && quickNotes.groups.length === 3);
let quickNoteCards = 0;
for (const g of quickNotes.groups) {
  for (const c of g.cards) {
    assertNoDelimitedMath(c.body, `qn:${c.title}:body`);
    assertNoDelimitedMath(c.tip, `qn:${c.title}:tip`);
    assert.ok(!/\\operatorname/.test(String(c.tip || '')), `Ham LaTeX komutu tip içinde: ${c.title}`);
    (Array.isArray(c.formulaLatex) ? c.formulaLatex : [c.formulaLatex]).forEach(f => renderLatex(f));
    quickNoteCards++;
  }
}
assert.ok(quickNoteCards >= 13, `MAT1 quickNotes kart sayısı < 13: ${quickNoteCards}`);
assert.ok(Array.isArray(quickNotes.examples) && quickNotes.examples.length >= 5, `MAT1 quickNotes örnek < 5: ${quickNotes.examples?.length}`);
for (const ex of quickNotes.examples) {
  assert.ok(ex.formulaLatex, `MAT1 quickNotes örnek formulaLatex eksik: ${ex.title}`);
  assertNoDelimitedMath(ex.question, `qn-ex:${ex.title}:q`);
  ex.steps.forEach(st => assertNoDelimitedMath(st, `qn-ex:${ex.title}:step`));
  assertNoDelimitedMath(ex.answer, `qn-ex:${ex.title}:ans`);
  (Array.isArray(ex.formulaLatex) ? ex.formulaLatex : [ex.formulaLatex]).forEach(f => renderLatex(f));
}

// exam-prep ve critical özet KaTeX + kapsama doğrulaması
assert.equal(context.window.MAT1_EXAM_PREP.length, 9, `MAT1_EXAM_PREP 9 konu grubu bekleniyor, bulunan ${context.window.MAT1_EXAM_PREP.length}`);
let examPrepCount = 0;
const examNumbers = new Set();
for (const topic of context.window.MAT1_EXAM_PREP) {
  for (const q of topic.questions) {
    assert.ok(!examNumbers.has(q.number), `Tekrarlayan exam-prep numarası: ${q.number}`);
    examNumbers.add(q.number);
    assert.equal(new URL(q.source.url).protocol, 'https:', `HTTPS değil: ${q.source.url}`);
    examPrepCount++;
    for (const line of [...q.prompt, ...q.steps, q.answer]) {
      if (line.startsWith('$$') && line.endsWith('$$')) renderLatex(line.slice(2, -2), true);
      else for (const m of line.matchAll(/\$([^$]+)\$/g)) renderLatex(m[1], false);
    }
  }
}
assert.equal(examPrepCount, 91, `MAT1_EXAM_PREP 91 soru bekleniyor, bulunan ${examPrepCount}`);
const critCovered = new Set();
const afterWeek3Mods = new Set(['functions', 'limits', 'continuity', 'derivative-basics', 'derivative-rules', 'transcendentals', 'lhopital-extrema', 'curve-analysis']);
for (const c of [...context.window.MAT1_CRITICAL_FIRST, ...context.window.MAT1_CRITICAL_LATER]) {
  const mod = content.modules.find(m => m.id === c.id);
  assert.ok(mod, `Kritik özet modülü yok: ${c.id}`);
  assertNoDelimitedMath(c.takeaway, `crit:${c.id}:takeaway`);
  for (const pt of c.points) {
    assert.ok(Number.isInteger(pt.section) && pt.section >= 0 && pt.section < mod.sections.length, `Geçersiz kritik özet section indeksi: ${c.id}:${pt.section}`);
    assertNoDelimitedMath(pt.body, `crit:${c.id}:${pt.title}`);
    if (pt.formula) renderLatex(pt.formula, true);
    if (pt.example) assertNoDelimitedMath(pt.example, `crit-ex:${c.id}:${pt.title}`);
    if (pt.exampleFormula) renderLatex(pt.exampleFormula, true);
    critCovered.add(`${c.id}:${pt.section}`);
  }
  if (afterWeek3Mods.has(c.id)) {
    assert.ok(c.week && Array.isArray(c.overview) && c.overview.length >= 2, `4+ hafta kritik özet overview eksik: ${c.id}`);
    c.overview.forEach(p => assertNoDelimitedMath(p, `crit:${c.id}:overview`));
    assert.equal(c.points.length, mod.sections.length, `4+ hafta kritik özet tüm bölümleri kapsamalı: ${c.id}`);
    assert.ok(Array.isArray(c.formulaSheet) && c.formulaSheet.length >= 2, `formulaSheet eksik: ${c.id}`);
    for (const sh of c.formulaSheet) {
      assertNoDelimitedMath(sh.body, `crit-sheet:${c.id}:${sh.title}`);
      assert.ok(Array.isArray(sh.formulas) && sh.formulas.length >= 1);
      sh.formulas.forEach(f => renderLatex(f, true));
    }
    assert.ok(Array.isArray(c.examPatterns) && c.examPatterns.length >= 2, `examPatterns eksik: ${c.id}`);
    for (const pat of c.examPatterns) {
      assertNoDelimitedMath(pat.when, `crit-pat:${c.id}:${pat.title}:when`);
      pat.steps.forEach(st => assertNoDelimitedMath(st, `crit-pat:${c.id}:${pat.title}:step`));
      renderLatex(pat.formula, true);
    }
    assert.ok(Array.isArray(c.traps) && c.traps.length >= 3, `traps eksik: ${c.id}`);
    c.traps.forEach(t => assertNoDelimitedMath(t, `crit-trap:${c.id}`));
  }
}
for (const req of [
  'numbers:4','numbers:5','numbers:6',
  'sequences:4','sequences:5','sequences:6','sequences:7',
  'functions:4','functions:5','functions:6',
  'limits:9','limits:10','limits:11',
  'continuity:5',
  'derivative-basics:4','derivative-basics:5','derivative-basics:6',
  'derivative-rules:6',
  'transcendentals:4','transcendentals:6','transcendentals:7','transcendentals:8',
  'lhopital-extrema:5','lhopital-extrema:6',
  'curve-analysis:5','curve-analysis:6'
]) {
  assert.ok(critCovered.has(req), `Yeni MAT1 bölümü kritik özette eksik: ${req}`);
}
for (const [modId, items] of Object.entries(context.window.MAT1_CRITICAL_FORMULAS || {})) {
  const mod = content.modules.find(m => m.id === modId);
  assert.ok(mod, `Kritik formül modülü yok: ${modId}`);
  for (const item of items) {
    assert.ok(Number.isInteger(item.s) && item.s >= 0 && item.s < mod.sections.length, `Geçersiz formül section indeksi: ${modId}:${item.s}`);
    assertNoDelimitedMath(item.l, `crit-f-l:${modId}:${item.l}`);
    if (item.n) assertNoDelimitedMath(item.n, `crit-f-n:${modId}:${item.l}`);
    renderLatex(item.f, true);
  }
}
for (const note of Object.values(context.window.MAT1_CRITICAL_STUDENT_NOTES)) {
  if (note.formula) renderLatex(note.formula, true);
}

// Tam yüklü DOM simülasyonu (tüm scriptlerle)
const elements = {};
const handlers = {};
const winHandlers = {};
for (const id of ['main', 'nav', 'breadcrumb', 'toast', 'module-list']) {
  elements[id] = {
    innerHTML: '', textContent: '',
    classList: { add() {}, remove() {} },
    addEventListener(type, fn) { handlers[type] = fn; },
    focus() {}, scrollIntoView() {},
    querySelector() { return null; }, querySelectorAll() { return []; }
  };
}
const runCtx = {
  window: { katex, addEventListener(type, fn) { winHandlers[type] = fn; }, scrollTo() {} },
  document: { getElementById(id) { return elements[id] || null; }, querySelector() { return null; } },
  location: { hash: '' }, URL, console, confirm: () => true, setTimeout: () => 0,
  requestAnimationFrame: fn => fn(),
  localStorage: { getItem: () => null, setItem() {} }
};
for (const f of [...dataScripts, 'app.js']) {
  vm.runInNewContext(fs.readFileSync(path.join(root, 'mat1', f), 'utf8'), runCtx, { filename: f });
}
const go = h => { runCtx.location.hash = h; winHandlers.hashchange(); };
for (const m of content.modules) {
  go('#module/' + m.id);
  assert.ok(elements.main.innerHTML.includes(m.title));
  assert.ok(elements.main.innerHTML.includes('Önce mantığını kuralım'));
  assert.ok(elements.main.innerHTML.includes('Ara işlemleriyle bir örnek'));
  assert.ok(!elements.main.innerHTML.includes('>undefined<'));
  go('#mindmap/' + m.id);
  assert.ok(elements.main.innerHTML.includes(mindMap[m.id].label));
}
for (const r of ['#dashboard', '#scope', '#topics', '#critical-summary', '#critical-summary/odak', '#critical-summary/vize2-final', '#critical-summary/derivative-rules', '#critical-summary/transcendentals', '#questions', '#exam-prep', '#plan', '#youtube', '#notes', '#sources']) {
  go(r);
  assert.ok(elements.main.innerHTML.length > 200, `Boş rota: ${r}`);
}
go('#critical-summary/odak');
assert.match(elements.main.innerHTML, /Türev, ln ve Trigonometri Kritik Not Paketi/);
assert.match(elements.main.innerHTML, /Sorularda Çıkan Kalıplar/);
assert.ok(!elements.main.innerHTML.includes('Reel ve kompleks sayılar'));
go('#notes');
assert.match(elements.main.innerHTML, /Özel açı tablosu/);
assert.match(elements.main.innerHTML, /Cebir, mutlak değer ve trigonometri/);
assert.match(elements.main.innerHTML, /guide-equation/);
go('#questions');
handlers.change({ target: { id: 'quiz-difficulty', value: 'zor', dataset: {} } });
assert.match(elements.main.innerHTML, /diff-zor/);
assert.ok(!elements.main.innerHTML.includes('diff-kolay'));
handlers.change({ target: { id: 'quiz-difficulty', value: 'all', dataset: {} } });
go('#exam-prep');
assert.match(elements.main.innerHTML, /Tüm dönem · 1–15\. haftalar · 91/);
assert.match(elements.main.innerHTML, /Transandantlar/);
assert.match(elements.main.innerHTML, /Eğri Çizimi/);
assert.match(elements.main.innerHTML, /diff-badge/);
go('#dashboard');
assert.match(elements.main.innerHTML, /href="#critical-summary"/);
assert.match(elements.main.innerHTML, /href="#exam-prep"/);
go('#scope');
assert.match(elements.main.innerHTML, /Konuyu çalış/);

console.log(`MAT1 deep: 10 modules, ${sections} sections (${newSectionCount} deep new), ${examples} examples (${exampleFormulaCount} with KaTeX), ${questions} questions, ${formulas} KaTeX checks, full DOM: OK`);
