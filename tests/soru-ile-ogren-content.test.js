const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');

const root = path.resolve(__dirname, '..');
const katex = require('../vendor/katex/katex.min.js');

// ============================================================================
// 1. VM-Güvenli Yükleme & Dosya Sıra Bağımsızlığı
// ============================================================================
const DATA_FILES = [
  'soru-ile-ogren-double.js',
  'soru-ile-ogren-polar.js',
  'soru-ile-ogren-triple.js',
  'soru-ile-ogren-line.js'
];
const CANONICAL_MODULES = [
  'double-integrals',
  'polar-jacobian',
  'triple-integrals',
  'line-integrals'
];
const MODULE_PREFIX = {
  'double-integrals': 'dbl',
  'polar-jacobian': 'plr',
  'triple-integrals': 'trp',
  'line-integrals': 'lin'
};

// 1a. Tek başına, ters sırada, yalın VM bağlamında yükleme (document / localStorage / location YOK)
{
  const reverseCtx = { window: { katex }, console, URL };
  for (const file of [...DATA_FILES].reverse()) {
    vm.runInNewContext(fs.readFileSync(path.join(root, file), 'utf8'), reverseCtx, { filename: file });
  }
  const revReg = reverseCtx.window.MAT3_SORU_ILE_OGREN;
  assert.ok(revReg && revReg.version === 1, 'Ters sıra VM yüklemesi version: 1 üretmeli');
  assert.equal(Object.keys(revReg.modules).length, 4, 'Ters sıra VM yüklemesi 4 modül kaydetmeli');
  assert.equal(revReg.items.length, 84, 'Ters sıra VM yüklemesi 84 ders kaydetmeli');
}

// 1b. index.html betik sırasıyla tam VM yükleme (tests/mat3-critical.test.js ile aynı yalın bağlam)
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
assert.ok(html.includes('href="soru-ile-ogren.css"'), 'index.html soru-ile-ogren.css stilini yüklemeli');
const scriptFiles = [...html.matchAll(/<script defer src="([^"]+)"/g)]
  .map(m => m[1])
  .filter(f => !f.includes('katex') && f !== 'app.js');

for (const reqFile of [...DATA_FILES, 'soru-ile-ogren.js']) {
  assert.ok(scriptFiles.includes(reqFile), `index.html ${reqFile} betiğini yüklemeli`);
}
const viewIdx = scriptFiles.indexOf('soru-ile-ogren.js');
for (const df of DATA_FILES) {
  assert.ok(scriptFiles.indexOf(df) < viewIdx, `${df} dosyası soru-ile-ogren.js dosyasından önce yüklenmeli`);
}

const context = { window: { katex }, console, URL };
for (const file of scriptFiles) {
  vm.runInNewContext(fs.readFileSync(path.join(root, file), 'utf8'), context, { filename: file });
}

const data = context.window.MAT3_SORU_ILE_OGREN;
const view = context.window.MAT3_SORU_ILE_OGREN_VIEW;
const contentModules = context.window.MAT3_CONTENT.modules;
assert.ok(data && data.version === 1, 'MAT3_SORU_ILE_OGREN (version: 1) yüklenmeli');
assert.ok(view && typeof view.renderRichMath === 'function' && typeof view.renderDisplayLatex === 'function', 'MAT3_SORU_ILE_OGREN_VIEW yüklenmeli');

// ============================================================================
// 2. Şema, Pedagoji Sözleşmesi & Bölüm Başlığı Eşleşmesi
// ============================================================================
assert.deepEqual(
  Object.keys(data.modules).sort(),
  [...CANONICAL_MODULES].sort(),
  'Tam olarak 4 kanonik modül kayıtlı olmalı'
);
const orderedMods = Object.values(data.modules).sort((a, b) => a.order - b.order);
assert.deepEqual(orderedMods.map(m => m.id), CANONICAL_MODULES, 'Modül sıralaması 1..4 kanonik sırada olmalı');
assert.deepEqual(orderedMods.map(m => m.order), [1, 2, 3, 4], 'Modül order değerleri 1, 2, 3, 4 olmalı');

for (const mod of orderedMods) {
  for (const field of ['week', 'title', 'shortTitle', 'intro']) {
    assert.ok(typeof mod[field] === 'string' && mod[field].trim().length > 0, `${mod.id}.${field} boş olmamalı`);
  }
  assert.ok(!/\b7\b/.test(mod.intro), `${mod.id}.intro içinde güncel olmayan "7" sayısı kalmamalı: ${mod.intro}`);
}

assert.equal(data.items.length, 84, 'Toplam 84 ders olmalı (4 modül × 21 ders)');

const seenIds = new Set();
const byModule = Object.fromEntries(CANONICAL_MODULES.map(id => [id, []]));
const itemsById = {};

for (const item of data.items) {
  assert.ok(typeof item.id === 'string' && item.id.trim().length > 0, 'item.id boş olmamalı');
  assert.ok(!seenIds.has(item.id), `Yinelenen ders kimliği: ${item.id}`);
  seenIds.add(item.id);
  itemsById[item.id] = item;

  assert.ok(CANONICAL_MODULES.includes(item.moduleId), `${item.id}: geçersiz moduleId (${item.moduleId})`);
  byModule[item.moduleId].push(item);
}

const contentModMap = Object.fromEntries(contentModules.map(m => [m.id, m]));
const WAVE_DIFFS = ['kolay', 'kolay', 'orta', 'orta', 'orta', 'zor', 'zor'];
const EXPECTED_DIFFS = [...WAVE_DIFFS, ...WAVE_DIFFS, ...WAVE_DIFFS];
const EXPECTED_ORDERS = Array.from({ length: 21 }, (_, i) => i + 1);
const OUT_OF_SYLLABUS = /\\oiint\b|stokes|yüzey\s+integral|surface\s+integral|2b\s+akı|2d\s+flux/i;
const totalDiffCounts = { kolay: 0, orta: 0, zor: 0 };

for (const modId of CANONICAL_MODULES) {
  const list = byModule[modId].slice().sort((a, b) => a.order - b.order);
  const prefix = MODULE_PREFIX[modId];
  assert.equal(list.length, 21, `${modId}: tam 21 ders olmalı`);
  assert.deepEqual(list.map(it => it.order), EXPECTED_ORDERS, `${modId}: order 1..21 ardışık olmalı`);
  assert.deepEqual(
    list.map(it => it.id),
    EXPECTED_ORDERS.map(n => `${prefix}-${String(n).padStart(2, '0')}`),
    `${modId}: kimlikler ${prefix}-01..21 olmalı`
  );
  assert.deepEqual(
    list.map(it => it.difficulty),
    EXPECTED_DIFFS,
    `${modId}: zorluk dağılımı 3 dalgalı [kolay×2, orta×3, zor×2]×3 olmalı`
  );

  const modDiffCounts = { kolay: 0, orta: 0, zor: 0 };
  for (const it of list) {
    modDiffCounts[it.difficulty]++;
    totalDiffCounts[it.difficulty]++;
  }
  assert.deepEqual(modDiffCounts, { kolay: 6, orta: 9, zor: 6 }, `${modId}: 6 kolay, 9 orta, 6 zor olmalı`);

  const realMod = contentModMap[modId];
  assert.ok(realMod && Array.isArray(realMod.sections) && realMod.sections.length === 5, `${modId}: mat3-integrals.js içinde 5 bölüm bulunmalı`);

  const coveredSections = new Set();
  const wave1Sections = new Set();
  const wave2Sections = new Set();
  const wave3Sections = new Set();
  const stratIndices = new Set();
  const followIndices = new Set();
  const wave2StratIndices = new Set();
  const wave2FollowIndices = new Set();
  const wave3StratIndices = new Set();
  const wave3FollowIndices = new Set();

  for (const item of list) {
    // sectionRef doğrulaması
    assert.ok(item.sectionRef && typeof item.sectionRef === 'object', `${item.id}: sectionRef zorunlu`);
    assert.equal(item.sectionRef.moduleId, modId, `${item.id}: sectionRef.moduleId === item.moduleId olmalı`);
    assert.ok(
      Number.isInteger(item.sectionRef.sectionIndex) && item.sectionRef.sectionIndex >= 0 && item.sectionRef.sectionIndex < realMod.sections.length,
      `${item.id}: sectionRef.sectionIndex 0..4 arasında olmalı`
    );
    const expectedSectionTitle = realMod.sections[item.sectionRef.sectionIndex].title;
    assert.equal(
      item.sectionRef.sectionTitle,
      expectedSectionTitle,
      `${item.id}: sectionRef.sectionTitle mat3-integrals.js ile birebir eşleşmeli`
    );
    coveredSections.add(item.sectionRef.sectionIndex);
    if (item.order <= 7) wave1Sections.add(item.sectionRef.sectionIndex);
    else if (item.order <= 14) wave2Sections.add(item.sectionRef.sectionIndex);
    else wave3Sections.add(item.sectionRef.sectionIndex);

    // Müfredat kapsamı (YTÜ MAT2001 9–15. hafta; yüzey/Stokes/2B akı YOK)
    for (const scopeField of [item.title, item.prompt, item.promptLatex || '', item.answerLatex]) {
      assert.ok(!OUT_OF_SYLLABUS.test(scopeField), `${item.id}: müfredat dışı terim bulundu: ${scopeField}`);
    }

    // relatedSections doğrulaması
    if (item.relatedSections !== undefined) {
      assert.ok(Array.isArray(item.relatedSections), `${item.id}: relatedSections dizi olmalı`);
      const relSet = new Set();
      for (const rIdx of item.relatedSections) {
        assert.ok(Number.isInteger(rIdx) && rIdx >= 0 && rIdx < realMod.sections.length, `${item.id}: geçersiz relatedSections indeksi ${rIdx}`);
        assert.notEqual(rIdx, item.sectionRef.sectionIndex, `${item.id}: relatedSections birincil bölümü tekrarlamamalı`);
        assert.ok(!relSet.has(rIdx), `${item.id}: relatedSections yinelenen indeks (${rIdx})`);
        relSet.add(rIdx);
      }
    }

    // Temel metin ve süre alanları
    for (const k of ['title', 'prerequisiteConcept', 'conceptSummary', 'prompt', 'answerLatex', 'takeaway']) {
      assert.ok(typeof item[k] === 'string' && item[k].trim().length > 0, `${item.id}.${k} boş olmamalı`);
    }
    assert.ok(
      Number.isInteger(item.estimatedMinutes) && item.estimatedMinutes >= 4 && item.estimatedMinutes <= 15,
      `${item.id}: estimatedMinutes 4..15 tam sayısı olmalı`
    );

    // Dürüst sourceTag kontrolü
    if (item.sourceTag !== undefined) {
      assert.ok(typeof item.sourceTag === 'string' && item.sourceTag.trim().length > 0, `${item.id}: sourceTag boş olmamalı`);
      assert.ok(
        !/çıkmış|cikmis/i.test(item.sourceTag),
        `${item.id}: sourceTag "çıkmış YTÜ sorusu" iddiası içeremez: ${item.sourceTag}`
      );
    }

    // strategyCheck & followUpCheck doğrulaması
    for (const checkName of ['strategyCheck', 'followUpCheck']) {
      const chk = item[checkName];
      assert.ok(chk && typeof chk === 'object', `${item.id}.${checkName} zorunlu`);
      assert.ok(typeof chk.prompt === 'string' && chk.prompt.trim().length > 0, `${item.id}.${checkName}.prompt boş olmamalı`);
      assert.ok(typeof chk.explanation === 'string' && chk.explanation.trim().length > 0, `${item.id}.${checkName}.explanation boş olmamalı`);
      assert.ok(Array.isArray(chk.options) && chk.options.length === 4, `${item.id}.${checkName}.options tam 4 seçenek olmalı`);
      const optSet = new Set();
      chk.options.forEach((opt, i) => {
        assert.ok(typeof opt === 'string' && opt.trim().length > 0, `${item.id}.${checkName}.options[${i}] boş olmamalı`);
        const normOpt = opt.trim();
        assert.ok(!optSet.has(normOpt), `${item.id}.${checkName}: yinelenen seçenek`);
        optSet.add(normOpt);
      });
      assert.ok(
        Number.isInteger(chk.correctIndex) && chk.correctIndex >= 0 && chk.correctIndex <= 3,
        `${item.id}.${checkName}.correctIndex 0..3 tam sayısı olmalı`
      );
    }
    stratIndices.add(item.strategyCheck.correctIndex);
    followIndices.add(item.followUpCheck.correctIndex);
    if (item.order >= 8 && item.order <= 14) {
      wave2StratIndices.add(item.strategyCheck.correctIndex);
      wave2FollowIndices.add(item.followUpCheck.correctIndex);
    } else if (item.order >= 15) {
      wave3StratIndices.add(item.strategyCheck.correctIndex);
      wave3FollowIndices.add(item.followUpCheck.correctIndex);
    }

    // steps doğrulaması
    assert.ok(Array.isArray(item.steps) && item.steps.length >= 3, `${item.id}: en az 3 adım olmalı`);
    let mathCount = 0;
    let pitfallCount = 0;
    item.steps.forEach((step, idx) => {
      for (const k of ['title', 'why', 'rule']) {
        assert.ok(typeof step[k] === 'string' && step[k].trim().length > 0, `${item.id}.steps[${idx}].${k} boş olmamalı`);
      }
      if (step.math !== undefined) {
        assert.ok(typeof step.math === 'string' && step.math.trim().length > 0, `${item.id}.steps[${idx}].math boş olmamalı`);
        mathCount++;
      }
      if (step.pitfall !== undefined) {
        assert.ok(typeof step.pitfall === 'string' && step.pitfall.trim().length > 0, `${item.id}.steps[${idx}].pitfall boş olmamalı`);
        pitfallCount++;
      }
    });
    assert.ok(mathCount >= 3, `${item.id}: en az 3 adımda math olmalı (bulunan: ${mathCount})`);
    assert.ok(pitfallCount >= 2, `${item.id}: en az 2 adımda pitfall olmalı (bulunan: ${pitfallCount})`);
  }

  assert.deepEqual([...coveredSections].sort((a, b) => a - b), [0, 1, 2, 3, 4], `${modId}: 0..4 bölümlerinin tamamı kapsanmalı`);
  assert.deepEqual([...wave1Sections].sort((a, b) => a - b), [0, 1, 2, 3, 4], `${modId}: 01..07 dalgası 0..4 bölümlerinin tamamını kapsamalı`);
  assert.deepEqual([...wave2Sections].sort((a, b) => a - b), [0, 1, 2, 3, 4], `${modId}: 08..14 dalgası 0..4 bölümlerinin tamamını kapsamalı`);
  assert.ok(stratIndices.size >= 3, `${modId}: strategyCheck correctIndex değerleri çeşitlendirilmiş olmalı`);
  assert.ok(followIndices.size >= 3, `${modId}: followUpCheck correctIndex değerleri çeşitlendirilmiş olmalı`);
  assert.equal(wave2StratIndices.size, 4, `${modId}: 08..14 strategyCheck correctIndex 0..3 tamamını kapsamalı`);
  assert.equal(wave2FollowIndices.size, 4, `${modId}: 08..14 followUpCheck correctIndex 0..3 tamamını kapsamalı`);
  assert.deepEqual([...wave3Sections].sort((a, b) => a - b), [0, 1, 2, 3, 4], `${modId}: 15..21 dalgası 0..4 bölümlerinin tamamını kapsamalı`);
  assert.equal(wave3StratIndices.size, 4, `${modId}: 15..21 strategyCheck correctIndex 0..3 tamamını kapsamalı`);
  assert.equal(wave3FollowIndices.size, 4, `${modId}: 15..21 followUpCheck correctIndex 0..3 tamamını kapsamalı`);
}
assert.deepEqual(totalDiffCounts, { kolay: 24, orta: 36, zor: 24 }, 'Genel zorluk toplamı 24 kolay, 36 orta, 24 zor olmalı');

// ============================================================================
// 3. Sıkı KaTeX 0.16.22 Derleme & Zengin Metin Hijyeni
// ============================================================================
const FORBIDDEN_MACRO = /\\(dd|pdv|dv|ointctrclockwise|href)\b/;
const CONTROL_CHAR = /[\x08\x09\x0c\x0d]/;
const RAW_TEX_OUTSIDE = /\\(frac|dfrac|tfrac|int|iint|iiint|oint|oiint|sqrt|partial|theta|phi|rho|pi|sin|cos|tan|sec|csc|arctan|le|ge|ne|implies|iff|cdot|times|infty|mathbf|mathbb|operatorname|begin|end|left|right)\b/;

let displayTexCount = 0;
let inlineTexCount = 0;
let richFieldCount = 0;

function checkDisplayLatex(label, latex) {
  assert.ok(typeof latex === 'string' && latex.trim().length > 0, `${label}: boş display LaTeX`);
  assert.ok(!CONTROL_CHAR.test(latex), `${label}: kaçırılmış kontrol karakteri (R\`...\` eksik olabilir)`);
  assert.ok(!latex.includes('$'), `${label}: display LaTeX içinde $ bulunmamalı`);
  assert.ok(!/\\\(|\\\)|\\\[|\\\]/.test(latex), `${label}: display LaTeX içinde \\(...\\) veya \\[...\\] bulunmamalı`);
  assert.ok(!latex.includes('**'), `${label}: display LaTeX içinde ** bulunmamalı`);
  assert.ok(!FORBIDDEN_MACRO.test(latex), `${label}: yasaklı KaTeX makrosu bulundu: ${latex}`);

  const katexOpts = displayMode => ({
    displayMode,
    throwOnError: true,
    trust: false,
    strict: (code, msg) => {
      if (code !== 'unicodeTextInMathMode') {
        throw new Error(`KaTeX strict uyarısı [${code}]: ${msg}`);
      }
      return 'ignore';
    }
  });
  katex.renderToString(latex, katexOpts(true));
  const rendered = view.renderDisplayLatex(latex);
  assert.ok(!rendered.includes('sio-math-fallback') && !rendered.includes('katex-error'), `${label}: renderDisplayLatex hatası`);
  displayTexCount++;
}

function checkRichProse(label, text) {
  assert.ok(typeof text === 'string' && text.trim().length > 0, `${label}: boş metin`);
  assert.ok(!CONTROL_CHAR.test(text), `${label}: kaçırılmış kontrol karakteri (R\`...\` eksik olabilir)`);
  assert.ok(!text.includes('$$'), `${label}: düz metin alanında $$ yasaktır`);
  assert.ok(!/\\\(|\\\)|\\\[|\\\]/.test(text), `${label}: düz metin alanında \\(...\\) veya \\[...\\] yasaktır`);
  assert.ok(!FORBIDDEN_MACRO.test(text), `${label}: yasaklı KaTeX makrosu bulundu: ${text}`);

  // \$ kaçışlarını ayırarak tüm $...$ bloklarını ayrıştır
  let i = 0;
  let inMath = false;
  let buf = '';
  let plainOut = '';
  while (i < text.length) {
    if (text[i] === '\\' && text[i + 1] === '$') {
      if (inMath) buf += '\\$';
      else plainOut += ' ';
      i += 2;
      continue;
    }
    if (text[i] === '$') {
      if (!inMath) {
        inMath = true;
        buf = '';
      } else {
        assert.ok(buf.trim().length > 0, `${label}: boş $...$ ifadesi`);
        assert.ok(!/\\begin\{align/.test(buf), `${label}: satır içi $...$ içinde \\begin{align} yasaktır`);
        assert.ok(!buf.includes('**'), `${label}: satır içi $...$ içinde ** bulunmamalı: ${buf}`);
        katex.renderToString(buf, {
          displayMode: false,
          throwOnError: true,
          trust: false,
          strict: (code, msg) => {
            if (code !== 'unicodeTextInMathMode') {
              throw new Error(`${label} KaTeX strict uyarısı [${code}]: ${msg}`);
            }
            return 'ignore';
          }
        });
        inlineTexCount++;
        inMath = false;
        buf = '';
      }
      i++;
      continue;
    }
    if (inMath) buf += text[i];
    else plainOut += text[i];
    i++;
  }
  assert.ok(!inMath, `${label}: kapanmamış $ işareti bulundu`);
  assert.ok(!plainOut.includes('$'), `${label}: eşleşmemiş $ bulundu`);
  assert.ok(!RAW_TEX_OUTSIDE.test(plainOut), `${label}: $...$ dışında ham LaTeX komutu: ${plainOut}`);
  if (label.endsWith('.title')) {
    assert.ok(!plainOut.includes('_'), `${label}: başlıkta $...$ dışında ham alt çizgi (_) bulunmamalı: ${plainOut}`);
  }

  // ** çiftlerinin dengeli olduğunu kontrol et (dış metinde)
  const boldMarkers = (plainOut.match(/\*\*/g) || []).length;
  assert.equal(boldMarkers % 2, 0, `${label}: eşleşmemiş ** işareti bulundu`);

  // Gerçek UI dönüştürücüsüyle render kontrolü
  const htmlOut = view.renderRichMath(text);
  assert.ok(!htmlOut.includes('sio-math-fallback'), `${label}: renderRichMath fallback'e düştü`);
  assert.ok(!htmlOut.includes('katex-error'), `${label}: renderRichMath katex-error üretti`);
  assert.ok(!htmlOut.includes('**'), `${label}: renderRichMath çıktısında işlenmemiş ** kaldı`);
  const textOnly = htmlOut.replace(/<[^>]+>/g, '');
  if (!text.includes('\\$')) {
    assert.ok(!textOnly.includes('$'), `${label}: renderRichMath çıktısında işlenmemiş $ kaldı`);
  }
  richFieldCount++;
}

for (const mod of orderedMods) {
  checkRichProse(`${mod.id}.intro`, mod.intro);
}

for (const item of data.items) {
  checkRichProse(`${item.id}.title`, item.title);
  checkRichProse(`${item.id}.prerequisiteConcept`, item.prerequisiteConcept);
  checkRichProse(`${item.id}.conceptSummary`, item.conceptSummary);
  checkRichProse(`${item.id}.prompt`, item.prompt);
  if (item.promptLatex) checkDisplayLatex(`${item.id}.promptLatex`, item.promptLatex);
  checkDisplayLatex(`${item.id}.answerLatex`, item.answerLatex);
  checkRichProse(`${item.id}.takeaway`, item.takeaway);

  for (const checkName of ['strategyCheck', 'followUpCheck']) {
    const chk = item[checkName];
    checkRichProse(`${item.id}.${checkName}.prompt`, chk.prompt);
    if (chk.math) checkDisplayLatex(`${item.id}.${checkName}.math`, chk.math);
    chk.options.forEach((opt, idx) => checkRichProse(`${item.id}.${checkName}.options[${idx}]`, opt));
    checkRichProse(`${item.id}.${checkName}.explanation`, chk.explanation);
  }

  item.steps.forEach((step, idx) => {
    checkRichProse(`${item.id}.steps[${idx}].title`, step.title);
    if (step.math) checkDisplayLatex(`${item.id}.steps[${idx}].math`, step.math);
    checkRichProse(`${item.id}.steps[${idx}].why`, step.why);
    checkRichProse(`${item.id}.steps[${idx}].rule`, step.rule);
    if (step.pitfall) checkRichProse(`${item.id}.steps[${idx}].pitfall`, step.pitfall);
  });
}

// ============================================================================
// 4. Mevcut Soru Bankalarıyla Birebir Tekrar (Anti-Duplication) Kontrolü
// ============================================================================
const normText = s => String(s || '')
  .toLowerCase()
  .replace(/\\[a-z]+/g, ' ')
  .replace(/[^a-z0-9çğıöşü]+/gi, '');

const existingPrompts = new Set();
const existingLatex = new Set();

if (context.window.MAT3_ORNEK_SINAV && Array.isArray(context.window.MAT3_ORNEK_SINAV.questions)) {
  for (const q of context.window.MAT3_ORNEK_SINAV.questions) {
    if (q.prompt) existingPrompts.add(normText(q.prompt));
    if (q.question) existingPrompts.add(normText(q.question));
    if (q.latex) existingLatex.add(normText(q.latex));
  }
}
for (const mod of contentModules) {
  for (const q of (mod.questions || [])) {
    if (q.question) existingPrompts.add(normText(q.question));
  }
  for (const ex of (mod.examples || [])) {
    if (ex.question) existingPrompts.add(normText(ex.question));
    if (ex.formulaLatex) existingLatex.add(normText(ex.formulaLatex));
  }
  for (const sec of (mod.sections || [])) {
    if (sec.deepDive && sec.deepDive.worked && sec.deepDive.worked.question) {
      existingPrompts.add(normText(sec.deepDive.worked.question));
    }
    if (sec.guide && sec.guide.check && sec.guide.check.question) {
      existingPrompts.add(normText(sec.guide.check.question));
    }
  }
}
for (const note of (context.window.MAT3_CRITICAL || [])) {
  if (note.studentNote && note.studentNote.prompt) existingPrompts.add(normText(note.studentNote.prompt));
}
if (context.window.MAT3_TEACHER_SOLUTIONS && Array.isArray(context.window.MAT3_TEACHER_SOLUTIONS.problems)) {
  for (const p of context.window.MAT3_TEACHER_SOLUTIONS.problems) {
    if (p.question) existingPrompts.add(normText(p.question));
  }
}
for (const group of (context.window.MAT3_UNIVERSITY_PROBLEMS || [])) {
  for (const p of (group.problems || [])) {
    if (p.question) existingPrompts.add(normText(p.question));
  }
}
for (const group of (context.window.MAT3_AI_PROBLEMS || [])) {
  for (const p of (group.problems || [])) {
    if (p.question) existingPrompts.add(normText(p.question));
  }
}

const ownPrompts = new Map();
const ownLatex = new Map();
const ownTitles = new Map();

for (const item of data.items) {
  const np = normText(item.prompt);
  assert.ok(!existingPrompts.has(np), `${item.id}: prompt mevcut soru bankasıyla birebir yineleniyor`);
  assert.ok(!ownPrompts.has(np), `${item.id}: prompt ${ownPrompts.get(np)} dersiyle birebir yineleniyor`);
  ownPrompts.set(np, item.id);

  const nt = normText(item.title);
  assert.ok(!ownTitles.has(nt), `${item.id}: title ${ownTitles.get(nt)} dersiyle birebir yineleniyor`);
  ownTitles.set(nt, item.id);

  if (item.promptLatex) {
    const nl = normText(item.promptLatex);
    assert.ok(!existingLatex.has(nl), `${item.id}: promptLatex mevcut soru bankasıyla birebir yineleniyor`);
    assert.ok(!ownLatex.has(nl), `${item.id}: promptLatex ${ownLatex.get(nl)} dersiyle birebir yineleniyor`);
    ownLatex.set(nl, item.id);
  }
}

// ============================================================================
// 5. Bağımsız Sayısal & Analitik Matematik Doğrulaması (56 Ana + 56 Pekiştirme)
// ============================================================================
// 16 noktalı Gauss-Legendre düğüm ve ağırlıkları ([-1, 1] aralığı)
const GL16_X = [
  -0.989400934991649932596, -0.944575023073232576078,
  -0.865631202387831743880, -0.755404408355003033895,
  -0.617876244402643748447, -0.458016777657227386342,
  -0.281603550779258913230, -0.095012509837637440185,
   0.095012509837637440185,  0.281603550779258913230,
   0.458016777657227386342,  0.617876244402643748447,
   0.755404408355003033895,  0.865631202387831743880,
   0.944575023073232576078,  0.989400934991649932596
];
const GL16_W = [
   0.027152459411754094852,  0.062253523938647892863,
   0.095158511682492784810,  0.124628971255533872052,
   0.149595988816576732081,  0.169156519395002538189,
   0.182603415044923588867,  0.189450610455068496285,
   0.189450610455068496285,  0.182603415044923588867,
   0.169156519395002538189,  0.149595988816576732081,
   0.124628971255533872052,  0.095158511682492784810,
   0.062253523938647892863,  0.027152459411754094852
];

function gl1D(f, a, b, panels = 8) {
  let total = 0;
  const h = (b - a) / panels;
  for (let p = 0; p < panels; p++) {
    const lo = a + p * h;
    const mid = lo + 0.5 * h;
    const half = 0.5 * h;
    let s = 0;
    for (let k = 0; k < 16; k++) s += GL16_W[k] * f(mid + half * GL16_X[k]);
    total += half * s;
  }
  return total;
}

function gl2D(f, ax, bx, y1, y2, px = 8, py = 8) {
  return gl1D(x => {
    const lo = typeof y1 === 'function' ? y1(x) : y1;
    const hi = typeof y2 === 'function' ? y2(x) : y2;
    return gl1D(y => f(x, y), lo, hi, py);
  }, ax, bx, px);
}

function gl3D(f, ax, bx, y1, y2, z1, z2, px = 4, py = 4, pz = 4) {
  return gl1D(x => {
    const ylo = typeof y1 === 'function' ? y1(x) : y1;
    const yhi = typeof y2 === 'function' ? y2(x) : y2;
    return gl1D(y => {
      const zlo = typeof z1 === 'function' ? z1(x, y) : z1;
      const zhi = typeof z2 === 'function' ? z2(x, y) : z2;
      return gl1D(z => f(x, y, z), zlo, zhi, pz);
    }, ylo, yhi, py);
  }, ax, bx, px);
}

function numJacobian2D(u, v, x, y, h = 1e-6) {
  const ux = (u(x + h, y) - u(x - h, y)) / (2 * h);
  const uy = (u(x, y + h) - u(x, y - h)) / (2 * h);
  const vx = (v(x + h, y) - v(x - h, y)) / (2 * h);
  const vy = (v(x, y + h) - v(x, y - h)) / (2 * h);
  return ux * vy - uy * vx;
}

function numJacobian3D(f1, f2, f3, a, b, c, h = 1e-5) {
  const p = (fn, da, db, dc) => (fn(a + da, b + db, c + dc) - fn(a - da, b - db, c - dc)) / (2 * h);
  const a11 = p(f1, h, 0, 0), a12 = p(f1, 0, h, 0), a13 = p(f1, 0, 0, h);
  const a21 = p(f2, h, 0, 0), a22 = p(f2, 0, h, 0), a23 = p(f2, 0, 0, h);
  const a31 = p(f3, h, 0, 0), a32 = p(f3, 0, h, 0), a33 = p(f3, 0, 0, h);
  return (
    a11 * (a22 * a33 - a23 * a32)
    - a12 * (a21 * a33 - a23 * a31)
    + a13 * (a21 * a32 - a22 * a31)
  );
}

function numGrad2D(f, x, y, h = 1e-6) {
  return [
    (f(x + h, y) - f(x - h, y)) / (2 * h),
    (f(x, y + h) - f(x, y - h)) / (2 * h)
  ];
}

function numGrad3D(f, x, y, z, h = 1e-6) {
  return [
    (f(x + h, y, z) - f(x - h, y, z)) / (2 * h),
    (f(x, y + h, z) - f(x, y - h, z)) / (2 * h),
    (f(x, y, z + h) - f(x, y, z - h)) / (2 * h)
  ];
}

function numCurl3D(P, Q, R, x, y, z, h = 1e-6) {
  const Ry = (R(x, y + h, z) - R(x, y - h, z)) / (2 * h);
  const Qz = (Q(x, y, z + h) - Q(x, y, z - h)) / (2 * h);
  const Pz = (P(x, y, z + h) - P(x, y, z - h)) / (2 * h);
  const Rx = (R(x + h, y, z) - R(x - h, y, z)) / (2 * h);
  const Qx = (Q(x + h, y, z) - Q(x - h, y, z)) / (2 * h);
  const Py = (P(x, y + h, z) - P(x, y - h, z)) / (2 * h);
  return [Ry - Qz, Pz - Rx, Qx - Py];
}

function lineScalar2D(f, xt, yt, t0, t1, panels = 16, h = 1e-6) {
  const a = Math.min(t0, t1);
  const b = Math.max(t0, t1);
  return gl1D(t => {
    const dx = (xt(t + h) - xt(t - h)) / (2 * h);
    const dy = (yt(t + h) - yt(t - h)) / (2 * h);
    return f(xt(t), yt(t)) * Math.hypot(dx, dy);
  }, a, b, panels);
}

function lineVector2D(P, Q, xt, yt, t0, t1, panels = 16, h = 1e-6) {
  return gl1D(t => {
    const x = xt(t);
    const y = yt(t);
    const dx = (xt(t + h) - xt(t - h)) / (2 * h);
    const dy = (yt(t + h) - yt(t - h)) / (2 * h);
    return P(x, y) * dx + Q(x, y) * dy;
  }, t0, t1, panels);
}

function lineVector3D(P, Q, R, xt, yt, zt, t0, t1, panels = 16, h = 1e-6) {
  return gl1D(t => {
    const x = xt(t);
    const y = yt(t);
    const z = zt(t);
    const dx = (xt(t + h) - xt(t - h)) / (2 * h);
    const dy = (yt(t + h) - yt(t - h)) / (2 * h);
    const dz = (zt(t + h) - zt(t - h)) / (2 * h);
    return P(x, y, z) * dx + Q(x, y, z) * dy + R(x, y, z) * dz;
  }, t0, t1, panels);
}

let mathChecks = 0;
function near(label, got, want, tol = 1e-7) {
  assert.ok(
    Number.isFinite(got) && Math.abs(got - want) <= tol * Math.max(1, Math.abs(want)),
    `${label}: hesaplanan=${got}, beklenen=${want}`
  );
  mathChecks++;
}

function assertAnswerContains(id, pattern) {
  const ans = itemsById[id].answerLatex;
  assert.ok(pattern.test(ans), `${id}.answerLatex beklenen sonucu içermeli (${pattern}): ${ans}`);
}

const { sin, cos, tan, atan, exp, log, sqrt, abs, PI, E } = Math;

// --- Modül 1: double-integrals (dbl-01 .. dbl-07) ---
{
  // dbl-01: ∬_{[1,2]×[0,π/2]} y sin(xy) dA = 1
  const valDxDy = gl2D((y, x) => y * sin(x * y), 0, PI / 2, 1, 2);
  const valDyDx = gl2D((x, y) => y * sin(x * y), 1, 2, 0, PI / 2);
  near('dbl-01 (dx dy)', valDxDy, 1);
  near('dbl-01 (dy dx)', valDyDx, 1);
  assertAnswerContains('dbl-01', /=\s*1\s*$/);
  // dbl-01 followUp: (I) ∬_{[0,1]×[1,2]} x e^{xy} dA = (e-1)^2/2; (II) triangle ∬ x e^y = 1/2 ≠ (e-1)/2
  near('dbl-01 followUp (I)', gl2D((x, y) => x * exp(x * y), 0, 1, 1, 2), (E - 1) ** 2 / 2);
  const triReal = gl2D((x, y) => x * exp(y), 0, 1, 0, x => x);
  const wrongProd = gl1D(x => x, 0, 1) * gl1D(y => exp(y), 0, 1);
  near('dbl-01 followUp (II) gerçek', triReal, 0.5);
  near('dbl-01 followUp (II) yanlış çarpım', wrongProd, (E - 1) / 2);
  assert.ok(abs(triReal - wrongProd) > 0.3, 'dbl-01 followUp (II): ayrılabilirlik üçgende bozulmalı');
}

{
  // dbl-02: ∬_D y dA between x=y² and y=x-2 => 9/4
  const tip2 = gl2D((y, x) => y, -1, 2, y => y * y, y => y + 2);
  const tip1Split = gl2D((x, y) => y, 0, 1, x => -sqrt(x), x => sqrt(x))
    + gl2D((x, y) => y, 1, 4, x => x - 2, x => sqrt(x));
  const areaD = gl2D(() => 1, -1, 2, y => y * y, y => y + 2);
  const pitfallTip1 = gl2D((x, y) => y, 0, 4, x => x - 2, x => sqrt(x));
  near('dbl-02 (Tip II)', tip2, 9 / 4);
  near('dbl-02 (Tip I 2 parça)', tip1Split, 9 / 4);
  near('dbl-02 Alan(D)', areaD, 9 / 2);
  near('dbl-02 tuzak (tek Tip I)', pitfallTip1, 4 / 3);
  assertAnswerContains('dbl-02', /\\frac\{9\}\{4\}/);
  // dbl-02 followUp: y=x² and y=2x+3 => Tip I [-1,3], x² <= y <= 2x+3 matches 2-piece Tip II
  const fTest = (x, y) => x * x + 2 * y + 1;
  const fTip1 = gl2D(fTest, -1, 3, x => x * x, x => 2 * x + 3);
  const fTip2 = gl2D((y, x) => fTest(x, y), 0, 1, y => -sqrt(y), y => sqrt(y))
    + gl2D((y, x) => fTest(x, y), 1, 9, y => (y - 3) / 2, y => sqrt(y));
  near('dbl-02 followUp Tip I === Tip II', fTip1, fTip2, 1e-6);
}

{
  // dbl-03: ∫₀⁴ ∫_{√y}² e^{x³} dx dy = (e⁸ - 1)/3
  const orig = gl2D((y, x) => exp(x ** 3), 0, 4, y => sqrt(y), 2, 16, 16);
  const rev = gl2D((x, y) => exp(x ** 3), 0, 2, 0, x => x * x, 16, 8);
  near('dbl-03 (orijinal sıra)', orig, (exp(8) - 1) / 3, 1e-6);
  near('dbl-03 (ters sıra)', rev, (exp(8) - 1) / 3, 1e-7);
  near('dbl-03 alan sağlaması', gl2D(() => 1, 0, 2, 0, x => x * x), 8 / 3);
  assertAnswerContains('dbl-03', /\\frac\{e\^8\s*-\s*1\}\{3\}/);
  // dbl-03 followUp: ∫₀⁴ ∫_{y/2}² f dx dy === ∫₀² ∫₀^{2x} f dy dx
  const fTest = (x, y) => exp(0.3 * x) * cos(0.4 * y) + x * x * y;
  near(
    'dbl-03 followUp sıra değiştirme',
    gl2D((y, x) => fTest(x, y), 0, 4, y => y / 2, 2),
    gl2D(fTest, 0, 2, 0, x => 2 * x)
  );
  near('dbl-03 followUp alan', gl2D(() => 1, 0, 2, 0, x => 2 * x), 4);
}

{
  // dbl-04: V between z=y² and z=2-y² over 0 <= x <= 2-y => V=16/3, Alan=4, z_ort=4/3
  const vol = gl2D((y, x) => (2 - y * y) - y * y, -1, 1, 0, y => 2 - y);
  const area = gl2D(() => 1, -1, 1, 0, y => 2 - y);
  near('dbl-04 hacim V', vol, 16 / 3);
  near('dbl-04 taban alanı', area, 4);
  near('dbl-04 z_ort', vol / area, 4 / 3);
  assertAnswerContains('dbl-04', /V\s*=\s*\\frac\{16\}\{3\}.*z_\{\\text\{ort\}\}\s*=\s*\\frac\{4\}\{3\}/);
  // dbl-04 followUp: joint PDF f(x,y)=c(x+y) on [0,1]² => c=1, P(Y<=X)=1/2
  const normInt = gl2D((x, y) => x + y, 0, 1, 0, 1);
  const cVal = 1 / normInt;
  const prob = gl2D((x, y) => cVal * (x + y), 0, 1, 0, x => x);
  near('dbl-04 followUp c', cVal, 1);
  near('dbl-04 followUp P(Y<=X)', prob, 0.5);
}

{
  // dbl-05: u = x+y, v = y/(x+y) (x,y>0) => ∂(x,y)/∂(u,v) = u
  const uFn = (x, y) => x + y;
  const vFn = (x, y) => y / (x + y);
  const xInv = (u, v) => u * (1 - v);
  const yInv = (u, v) => u * v;
  for (const [x, y] of [[0.7, 1.3], [2.4, 0.9], [1.5, 3.2]]) {
    const jUV = numJacobian2D(uFn, vFn, x, y);
    const u = uFn(x, y);
    const v = vFn(x, y);
    const jXY = numJacobian2D(xInv, yInv, u, v);
    near(`dbl-05 ∂(u,v)/∂(x,y) @(${x},${y})`, jUV, 1 / (x + y), 1e-6);
    near(`dbl-05 ∂(x,y)/∂(u,v) @(${x},${y})`, jXY, u, 1e-6);
    near(`dbl-05 ters çarpım @(${x},${y})`, jUV * jXY, 1, 1e-6);
  }
  assertAnswerContains('dbl-05', /\\frac\{\\partial\(x,y\)\}\{\\partial\(u,v\)\}\s*=\s*u/);
  // dbl-05 followUp: ∂(u,v)/∂(x,y) = -4x² at x=2 => |∂(x,y)/∂(u,v)| = 1/16
  near('dbl-05 followUp |J|', abs(1 / (-4 * 2 * 2)), 1 / 16);
}

{
  // dbl-06: ∫₀¹∫₀^x e^{2y-y²} dy dx + ∫₁²∫₀^{2-x} e^{2y-y²} dy dx = e - 1
  const sumTwo = gl2D((x, y) => exp(2 * y - y * y), 0, 1, 0, x => x)
    + gl2D((x, y) => exp(2 * y - y * y), 1, 2, 0, x => 2 - x);
  const merged = gl2D((y, x) => exp(2 * y - y * y), 0, 1, y => y, y => 2 - y);
  near('dbl-06 (iki parça)', sumTwo, E - 1);
  near('dbl-06 (birleşik Tip II)', merged, E - 1);
  near('dbl-06 (tek yarım parça)', gl1D(y => (1 - y) * exp(2 * y - y * y), 0, 1), (E - 1) / 2);
  assertAnswerContains('dbl-06', /e\s*-\s*1/);
  // dbl-06 followUp: ∫₀¹∫₀^y f dx dy + ∫₁³∫₀^{(3-y)/2} f dx dy === ∫₀¹∫_x^{3-2x} f dy dx
  const fTest = (x, y) => sin(x + 2 * y) + x * x + 3 * y;
  const fSum = gl2D((y, x) => fTest(x, y), 0, 1, 0, y => y)
    + gl2D((y, x) => fTest(x, y), 1, 3, 0, y => (3 - y) / 2);
  const fSingle = gl2D(fTest, 0, 1, x => x, x => 3 - 2 * x);
  near('dbl-06 followUp birleşim', fSum, fSingle);
  near('dbl-06 followUp alan', gl2D(() => 1, 0, 1, x => x, x => 3 - 2 * x), 1.5);
}

{
  // dbl-07: u = (x+y)/(1-xy), v = arctan x + arctan y on xy < 1 => J ≡ 0 and u = tan(v)
  const uFn = (x, y) => (x + y) / (1 - x * y);
  const vFn = (x, y) => atan(x) + atan(y);
  for (const [x, y] of [[0, 0], [0.5, 0.4], [-2.0, 1.3], [3.0, -0.5], [-0.8, -0.9], [0.9, 0.9]]) {
    assert.ok(x * y < 1, 'test noktası xy < 1 içinde olmalı');
    near(`dbl-07 J=0 @(${x},${y})`, numJacobian2D(uFn, vFn, x, y), 0, 1e-6);
    const v = vFn(x, y);
    assert.ok(v > -PI / 2 && v < PI / 2, `dbl-07 v ∈ (-π/2, π/2) @(${x},${y})`);
    near(`dbl-07 u=tan(v) @(${x},${y})`, uFn(x, y), tan(v), 1e-10);
  }
  assertAnswerContains('dbl-07', /u\s*=\s*\\tan\s*v/);
  // dbl-07 followUp: u=x+y, v=x²+y² => J = 2(y-x) ≠ 0 off y=x
  const u2 = (x, y) => x + y;
  const v2 = (x, y) => x * x + y * y;
  near('dbl-07 followUp J@(0,1)', numJacobian2D(u2, v2, 0, 1), 2, 1e-6);
  near('dbl-07 followUp J@(2,-1)', numJacobian2D(u2, v2, 2, -1), -6, 1e-6);
  assert.equal(u2(1, 0), u2(0.5, 0.5));
  assert.notEqual(v2(1, 0), v2(0.5, 0.5));
}

// --- Modül 2: polar-jacobian (plr-01 .. plr-07) ---
{
  // plr-01: ∬_R x/(x²+y²) dA over 1 <= x²+y² <= 4, x <= 0 => -2
  const polarVal = gl2D((th, r) => (r * cos(th) / (r * r)) * r, PI / 2, 3 * PI / 2, 1, 2);
  const cartVal = gl2D((x, y) => x / (x * x + y * y), -2, -1, x => -sqrt(4 - x * x), x => sqrt(4 - x * x), 16, 12)
    + gl2D((x, y) => x / (x * x + y * y), -1, 0, x => sqrt(1 - x * x), x => sqrt(4 - x * x), 16, 12)
    + gl2D((x, y) => x / (x * x + y * y), -1, 0, x => -sqrt(4 - x * x), x => -sqrt(1 - x * x), 16, 12);
  near('plr-01 (kutupsal)', polarVal, -2);
  near('plr-01 (Kartezyen 3 parça)', cartVal, -2, 1e-5);
  assertAnswerContains('plr-01', /=\s*-2\s*$/);
  // plr-01 followUp: ∫_{-3}^0 ∫_{-√(9-x²)}^0 f dy dx === ∫_π^{3π/2} ∫_0^3 f r dr dθ
  const fTest = (x, y) => exp(0.2 * x) + y * y - 3 * x * y;
  near(
    'plr-01 followUp Q3 çeyrek disk',
    gl2D(fTest, -3, 0, x => -sqrt(9 - x * x), 0, 16, 12),
    gl2D((th, r) => fTest(r * cos(th), r * sin(th)) * r, PI, 3 * PI / 2, 0, 3, 12, 12),
    1e-5
  );
}

{
  // plr-02: volume between z=√(x²+y²) and z=6-x²-y² => 32π/3
  const polarV = gl2D((th, r) => (6 - r * r - r) * r, 0, 2 * PI, 0, 2);
  const cartV = gl2D((x, y) => 6 - x * x - y * y - sqrt(x * x + y * y), -2, 2, x => -sqrt(4 - x * x), x => sqrt(4 - x * x), 16, 16);
  near('plr-02 (kutupsal)', polarV, 32 * PI / 3);
  near('plr-02 (Kartezyen)', cartV, 32 * PI / 3, 1e-4);
  assertAnswerContains('plr-02', /\\frac\{32\\pi\}\{3\}/);
  // plr-02 followUp: first octant => 8π/3
  near('plr-02 followUp I. sekizli', gl2D((th, r) => (6 - r * r - r) * r, 0, PI / 2, 0, 2), 8 * PI / 3);
}

{
  // plr-03: ∬_R (x²+y²)^{-3/2} dA on x²+y² <= 4, x >= 1 => √3 - π/3
  const cartVal = gl2D((x, y) => (x * x + y * y) ** -1.5, 1, 2, x => -sqrt(4 - x * x), x => sqrt(4 - x * x), 16, 16);
  const polarVal = gl2D((th, r) => (r ** -3) * r, -PI / 3, PI / 3, th => 1 / cos(th), 2);
  near('plr-03 (Kartezyen)', cartVal, sqrt(3) - PI / 3, 1e-5);
  near('plr-03 (kutupsal)', polarVal, sqrt(3) - PI / 3);
  assertAnswerContains('plr-03', /\\sqrt\{3\}\s*-\s*\\frac\{\\pi\}\{3\}/);
  // plr-03 followUp: r <= 6 cos θ valid on [-π/2, π/2] (area = 9π), while [0,2π] cancels ∫cos³θ=0
  near('plr-03 followUp disk alanı', gl2D((th, r) => r, -PI / 2, PI / 2, 0, th => 6 * cos(th)), 9 * PI);
  near('plr-03 followUp [0,2π] cos³θ iptali', gl1D(th => cos(th) ** 3, 0, 2 * PI), 0);
}

{
  // plr-04: Gauss I = ∫_{-∞}^∞ e^{-x²/2} dx = √(2π), c = 1/√(2π)
  const gaussI = gl1D(x => exp(-0.5 * x * x), -12, 12, 24);
  near('plr-04 Gauss I', gaussI, sqrt(2 * PI), 1e-10);
  near('plr-04 normalizasyon c', 1 / gaussI, 1 / sqrt(2 * PI), 1e-10);
  assertAnswerContains('plr-04', /\\sqrt\{2\\pi\}.*c\s*=\s*\\frac\{1\}\{\\sqrt\{2\\pi\}\}/);
  // plr-04 followUp: ∫_0^∞ e^{-3x²} dx = (1/2)√(π/3)
  near('plr-04 followUp', gl1D(x => exp(-3 * x * x), 0, 10, 24), 0.5 * sqrt(PI / 3), 1e-10);
}

{
  // plr-05: ∬_R (x+y)(2x-y)² dA on parallelogram y=2x, y=2x-4, y=-x+1, y=-x+4 => 160/3
  // 3 parçalı doğrudan Kartezyen hesabı: köşeler (1/3,2/3), (4/3,8/3), (5/3,-2/3), (8/3,4/3)
  const f = (x, y) => (x + y) * (2 * x - y) ** 2;
  const cartP = gl2D(f, 1 / 3, 4 / 3, x => -x + 1, x => 2 * x)
    + gl2D(f, 4 / 3, 5 / 3, x => -x + 1, x => -x + 4)
    + gl2D(f, 5 / 3, 8 / 3, x => 2 * x - 4, x => -x + 4);
  const uvP = gl2D((u, v) => u * v * v / 3, 1, 4, 0, 4);
  near('plr-05 (Kartezyen 3 parça)', cartP, 160 / 3);
  near('plr-05 (uv dönüşümü)', uvP, 160 / 3);
  near('plr-05 |J|', abs(1 / numJacobian2D((x, y) => x + y, (x, y) => 2 * x - y, 1, 1)), 1 / 3, 1e-6);
  assertAnswerContains('plr-05', /\\frac\{160\}\{3\}/);
  // plr-05 followUp: 1 <= 3x-y <= 5, 0 <= x+2y <= 2 => Alan = 8/7
  const jFU = abs(1 / numJacobian2D((x, y) => 3 * x - y, (x, y) => x + 2 * y, 1, 1));
  near('plr-05 followUp Alan', jFU * (5 - 1) * (2 - 0), 8 / 7, 1e-6);
}

{
  // plr-06: ∬_{x²/9 + y²/16 <= 1} √(1 - x²/9 - y²/16) dA = 8π
  const cartEllip = gl2D(
    (x, y) => sqrt(Math.max(0, 1 - x * x / 9 - y * y / 16)),
    -3, 3,
    x => -4 * sqrt(Math.max(0, 1 - x * x / 9)),
    x => 4 * sqrt(Math.max(0, 1 - x * x / 9)),
    20, 20
  );
  const ellipPolar = gl2D((th, r) => sqrt(1 - r * r) * 12 * r, 0, 2 * PI, 0, 1, 4, 64);
  near('plr-06 (Kartezyen)', cartEllip, 8 * PI, 1e-4);
  near('plr-06 (eliptik kutupsal)', ellipPolar, 8 * PI, 1e-5);
  near('plr-06 |J|@(0.6, 1.1)', abs(numJacobian2D((r, th) => 3 * r * cos(th), (r, th) => 4 * r * sin(th), 0.6, 1.1)), 12 * 0.6, 1e-6);
  assertAnswerContains('plr-06', /=\s*8\\pi\s*$/);
  // plr-06 followUp: x = 1 + 2r cos θ, y = -2 + 5r sin θ => |J| = 10r
  for (const [r, th] of [[0.4, 0.7], [0.85, 2.3]]) {
    near(
      `plr-06 followUp |J|@(${r},${th})`,
      abs(numJacobian2D((rr, tt) => 1 + 2 * rr * cos(tt), (rr, tt) => -2 + 5 * rr * sin(tt), r, th)),
      10 * r,
      1e-6
    );
  }
}

{
  // plr-07: ∬_R (x²+y²) dA on x,y>0, 1<=x²-y²<=4, 1<=xy<=2 => 3/2
  const xOfUV = (u, v) => sqrt((u + sqrt(u * u + 4 * v * v)) / 2);
  const yOfUV = (u, v) => sqrt((-u + sqrt(u * u + 4 * v * v)) / 2);
  const directInvQuad = gl2D((u, v) => {
    const x = xOfUV(u, v);
    const y = yOfUV(u, v);
    const j = abs(numJacobian2D(xOfUV, yOfUV, u, v, 1e-5));
    return (x * x + y * y) * j;
  }, 1, 4, 1, 2, 8, 8);
  near('plr-07 (ters harita + sayısal |J|)', directInvQuad, 1.5, 1e-6);
  near('plr-07 ∂(u,v)/∂(x,y)@(1.5,0.8)', numJacobian2D((x, y) => x * x - y * y, (x, y) => x * y, 1.5, 0.8), 2 * (1.5 ** 2 + 0.8 ** 2), 1e-6);
  assertAnswerContains('plr-07', /\\frac\{3\}\{2\}/);
  // plr-07 followUp: u=xy, v=y/x (x,y>0) => (y/x) * |∂(x,y)/∂(u,v)| = 1/2
  for (const [x, y] of [[1.2, 2.5], [3.1, 0.7]]) {
    const jInv = abs(1 / numJacobian2D((xx, yy) => xx * yy, (xx, yy) => yy / xx, x, y));
    near(`plr-07 followUp (y/x)|J|@(${x},${y})`, (y / x) * jInv, 0.5, 1e-6);
  }
}

// --- Modül 3: triple-integrals (trp-01 .. trp-07) ---
{
  // trp-01: ∭_E (x+2) dV, 0<=z<=1-y, x²<=y<=1, -1<=x<=1 => 16/15
  const v3 = gl3D((x, y, z) => x + 2, -1, 1, x => x * x, 1, 0, (x, y) => 1 - y);
  near('trp-01 (3B Kartezyen)', v3, 16 / 15);
  assertAnswerContains('trp-01', /\\frac\{16\}\{15\}/);
  // trp-01 followUp: volume in dz dx dy order => 8/15
  const volDxDy = gl3D((y, x, z) => 1, 0, 1, y => -sqrt(y), y => sqrt(y), 0, y => 1 - y, 8, 4, 2);
  near('trp-01 followUp hacim (dz dx dy)', volDxDy, 8 / 15, 1e-5);
}

{
  // trp-02: napkin ring x²+y²+z²<=25, x²+y²>=9 => 256π/3
  const volCyl = gl3D((th, r, z) => r, 0, 2 * PI, 3, 5, (th, r) => -sqrt(25 - r * r), (th, r) => sqrt(25 - r * r), 4, 8, 4);
  near('trp-02 (silindirik)', volCyl, 256 * PI / 3, 1e-5);
  assertAnswerContains('trp-02', /\\frac\{256\\pi\}\{3\}/);
  // trp-02 followUp: cylinder x²+y²=9 in Thomas spherical => ρ = 3 csc φ
  for (const phi of [0.4, PI / 3, PI / 2, 2.1]) {
    const rho = 3 / sin(phi);
    const r = rho * sin(phi);
    near(`trp-02 followUp silindir φ=${phi}`, r * r, 9);
  }
}

{
  // trp-03: ∭_E √(x²+z²) dV between y=x²+z² and y=4 => 128π/15
  const cartY = gl3D(
    (x, z, y) => sqrt(x * x + z * z),
    -2, 2,
    x => -sqrt(4 - x * x), x => sqrt(4 - x * x),
    (x, z) => x * x + z * z, 4,
    8, 8, 2
  );
  const xzPolar = gl2D((th, r) => r * (4 - r * r) * r, 0, 2 * PI, 0, 2);
  near('trp-03 (3B Kartezyen y içte)', cartY, 128 * PI / 15, 1e-4);
  near('trp-03 (xz-kutupsal)', xzPolar, 128 * PI / 15);
  near('trp-03 tuzak (r üst sınırı 4)', gl2D((th, r) => r * (4 - r * r) * r, 0, 2 * PI, 0, 4), -3584 * PI / 15);
  assertAnswerContains('trp-03', /\\frac\{128\\pi\}\{15\}/);
  // trp-03 followUp: 0 <= x <= 9-y²-z², y²+z² <= 9 => V = 81π/2
  const vX = gl2D((th, r) => (9 - r * r) * r, 0, 2 * PI, 0, 3);
  const vXCart = gl3D(() => 1, -3, 3, y => -sqrt(9 - y * y), y => sqrt(9 - y * y), 0, (y, z) => 9 - y * y - z * z, 8, 8, 2);
  near('trp-03 followUp paraboloid hacmi', vX, 81 * PI / 2);
  near('trp-03 followUp Kartezyen hacim', vXCart, 81 * PI / 2, 1e-4);
}

{
  // trp-04: cone r <= z <= 3, δ=z => m = 81π/4, z̄ = 12/5
  const mass = gl3D((th, r, z) => z * r, 0, 2 * PI, 0, 3, (th, r) => r, 3);
  const Mxy = gl3D((th, r, z) => z * z * r, 0, 2 * PI, 0, 3, (th, r) => r, 3);
  const Myz = gl3D((th, r, z) => (r * cos(th)) * z * r, 0, 2 * PI, 0, 3, (th, r) => r, 3);
  near('trp-04 kütle m', mass, 81 * PI / 4);
  near('trp-04 M_xy', Mxy, 243 * PI / 5);
  near('trp-04 M_yz', Myz, 0);
  near('trp-04 z_bar', Mxy / mass, 12 / 5);
  assertAnswerContains('trp-04', /m\s*=\s*\\frac\{81\\pi\}\{4\}.*\\frac\{12\}\{5\}/);
  // trp-04 followUp: δ = z + x + 3 => x̄ = 9/35 > 0, ȳ = 0
  const mNew = gl3D((th, r, z) => (z + r * cos(th) + 3) * r, 0, 2 * PI, 0, 3, (th, r) => r, 3);
  const MyzNew = gl3D((th, r, z) => (r * cos(th)) * (z + r * cos(th) + 3) * r, 0, 2 * PI, 0, 3, (th, r) => r, 3);
  const MxzNew = gl3D((th, r, z) => (r * sin(th)) * (z + r * cos(th) + 3) * r, 0, 2 * PI, 0, 3, (th, r) => r, 3);
  near('trp-04 followUp x_bar', MyzNew / mNew, 9 / 35);
  near('trp-04 followUp y_bar', MxzNew / mNew, 0);
}

{
  // trp-05: ∭_E (x²+y²+z²)^{-1/2} dV inside ρ<=2, between z=√3 r and z=(1/√3) r => 2π(√3 - 1)
  const sphVal = gl3D((th, phi, rho) => rho * sin(phi), 0, 2 * PI, PI / 6, PI / 3, 0, 2);
  // Bağımsız silindirik doğrulama: r ∈ [0,1] -> z ∈ [r/√3, √3 r]; r ∈ [1,√3] -> z ∈ [r/√3, √(4-r²)]
  const cylVal = 2 * PI * (
    gl2D((r, z) => r / sqrt(r * r + z * z), 0, 1, r => r / sqrt(3), r => sqrt(3) * r, 10, 8)
    + gl2D((r, z) => r / sqrt(r * r + z * z), 1, sqrt(3), r => r / sqrt(3), r => sqrt(4 - r * r), 10, 8)
  );
  near('trp-05 (küresel)', sphVal, 2 * PI * (sqrt(3) - 1));
  near('trp-05 (silindirik doğrulama)', cylVal, 2 * PI * (sqrt(3) - 1), 1e-5);
  assertAnswerContains('trp-05', /2\\pi\(\\sqrt\{3\}\s*-\s*1\)/);
  // trp-05 followUp: lower half-cone z = -√(x²+y²) => φ = 3π/4
  const phiLower = 3 * PI / 4;
  near('trp-05 followUp alt koni', cos(phiLower), -sin(phiLower));
}

{
  // trp-06: ∭_{x²+y²+(z-1)²<=1} √(x²+y²+z²) dV = 8π/5
  const sphVal = gl3D((th, phi, rho) => rho * rho * rho * sin(phi), 0, 2 * PI, 0, PI / 2, 0, (th, phi) => 2 * cos(phi));
  const cylVal = 2 * PI * gl2D(
    (r, z) => sqrt(r * r + z * z) * r,
    0, 1,
    r => 1 - sqrt(1 - r * r),
    r => 1 + sqrt(1 - r * r),
    12, 12
  );
  near('trp-06 (küresel)', sphVal, 8 * PI / 5);
  near('trp-06 (silindirik doğrulama)', cylVal, 8 * PI / 5, 1e-5);
  assertAnswerContains('trp-06', /\\frac\{8\\pi\}\{5\}/);
  // trp-06 followUp: hacim φ∈[0,π/2] => 4π/3, yanlış φ∈[0,π] => 0
  const vRight = gl3D((th, phi, rho) => rho * rho * sin(phi), 0, 2 * PI, 0, PI / 2, 0, (th, phi) => 2 * cos(phi));
  const vWrong = gl3D((th, phi, rho) => rho * rho * sin(phi), 0, 2 * PI, 0, PI, 0, (th, phi) => 2 * cos(phi));
  near('trp-06 followUp doğru hacim', vRight, 4 * PI / 3);
  near('trp-06 followUp yanlış [0,π] hacmi', vWrong, 0);
}

{
  // trp-07: ∫_{-2}^2 ∫_0^{√(4-x²)} ∫_0^{√(4-x²-y²)} z √(x²+y²+z²) dz dy dx = 16π/5
  const cart3 = gl3D(
    (x, y, z) => z * sqrt(x * x + y * y + z * z),
    -2, 2,
    0, x => sqrt(Math.max(0, 4 - x * x)),
    0, (x, y) => sqrt(Math.max(0, 4 - x * x - y * y)),
    6, 6, 4
  );
  const sph3 = gl3D((th, phi, rho) => (rho ** 4) * sin(phi) * cos(phi), 0, PI, 0, PI / 2, 0, 2);
  near('trp-07 (3B Kartezyen)', cart3, 16 * PI / 5, 1e-4);
  near('trp-07 (küresel)', sph3, 16 * PI / 5);
  assertAnswerContains('trp-07', /\\frac\{16\\pi\}\{5\}/);
  // trp-07 followUp: (II) unit ball ∭ e^{-ρ³} dV = (4π/3)(1 - e^{-1})
  near('trp-07 followUp (II)', gl3D((th, phi, rho) => exp(-(rho ** 3)) * rho * rho * sin(phi), 0, 2 * PI, 0, PI, 0, 1), 4 * PI / 3 * (1 - exp(-1)));
}

// --- Modül 4: line-integrals (lin-01 .. lin-07) ---
{
  // lin-01: ∫_C x y² ds on right semicircle r=2, -π/2 <= t <= π/2 => 32/3
  const fwd = lineScalar2D((x, y) => x * y * y, t => 2 * cos(t), t => 2 * sin(t), -PI / 2, PI / 2);
  const rev = lineScalar2D((x, y) => x * y * y, t => 2 * cos(-t), t => 2 * sin(-t), -PI / 2, PI / 2);
  near('lin-01 (skaler eğrisel)', fwd, 32 / 3);
  near('lin-01 (ters yön -C)', rev, 32 / 3);
  assertAnswerContains('lin-01', /\\frac\{32\}\{3\}/);
  // lin-01 followUp: ∫_{C1} xy² dx = -4, ∫_{-C1} xy² dx = +4
  const c1dx = lineVector2D((x, y) => x * y * y, () => 0, t => 2 * cos(t), t => 2 * sin(t), 0, PI / 2);
  const negC1dx = lineVector2D((x, y) => x * y * y, () => 0, t => 2 * cos(t), t => 2 * sin(t), PI / 2, 0);
  near('lin-01 followUp C1 dx', c1dx, -4);
  near('lin-01 followUp -C1 dx', negC1dx, 4);
}

{
  // lin-02: F=(y², x), C1+C2: (0,0)->(2,0)->(2,3) => 6; C3: (0,0)->(2,3) => 9
  const P = (x, y) => y * y;
  const Q = (x, y) => x;
  const w1 = lineVector2D(P, Q, t => 2 * t, () => 0, 0, 1);
  const w2 = lineVector2D(P, Q, () => 2, t => 3 * t, 0, 1);
  const w3 = lineVector2D(P, Q, t => 2 * t, t => 3 * t, 0, 1);
  near('lin-02 C1+C2', w1 + w2, 6);
  near('lin-02 C3', w3, 9);
  assertAnswerContains('lin-02', /=\s*6.*=\s*9/);
  // lin-02 followUp: closed CCW triangle Γ = C1+C2-C3 => -3 (also check via Green)
  const wNeg3 = lineVector2D(P, Q, t => 2 * (1 - t), t => 3 * (1 - t), 0, 1);
  const greenTri = gl2D((x, y) => 1 - 2 * y, 0, 2, 0, x => 1.5 * x);
  near('lin-02 followUp kapalı üçgen', w1 + w2 + wNeg3, -3);
  near('lin-02 followUp Green kontrolü', greenTri, -3);
}

{
  // lin-03: ∫_C [(e^y + 2xy) dx + (x e^y + x² - sin y) dy] along r(t)=(t³-t+1, π sin(πt/2)) => e^π + π - 3
  const P = (x, y) => exp(y) + 2 * x * y;
  const Q = (x, y) => x * exp(y) + x * x - sin(y);
  const fPot = (x, y) => x * exp(y) + x * x * y + cos(y);
  const directCurve = lineVector2D(P, Q, t => t ** 3 - t + 1, t => PI * sin(0.5 * PI * t), 0, 1, 32);
  near('lin-03 (doğrudan eğri integrali)', directCurve, exp(PI) + PI - 3, 1e-6);
  near('lin-03 f(1,π)-f(1,0)', fPot(1, PI) - fPot(1, 0), exp(PI) + PI - 3);
  const [fx, fy] = numGrad2D(fPot, 1.3, 0.8);
  near('lin-03 ∇f x-bileşeni', fx, P(1.3, 0.8), 1e-6);
  near('lin-03 ∇f y-bileşeni', fy, Q(1.3, 0.8), 1e-6);
  assertAnswerContains('lin-03', /e\^\{\\pi\}\s*\+\s*\\pi\s*-\s*3/);
  // lin-03 followUp: closed loop = 0; adding +y to P makes loop ≠ 0 (-π on unit circle)
  near('lin-03 followUp kapalı döngü', lineVector2D(P, Q, t => cos(t), t => sin(t), 0, 2 * PI), 0, 1e-6);
  near('lin-03 followUp +y ekli döngü', lineVector2D((x, y) => P(x, y) + y, Q, t => cos(t), t => sin(t), 0, 2 * PI), -PI, 1e-6);
}

{
  // lin-04: ∮_C [(y² + arctan x) dx + (3xy - e^{y²}) dy] CCW around y=x² and y=x => 1/15
  const P = (x, y) => y * y + atan(x);
  const Q = (x, y) => 3 * x * y - exp(y * y);
  const arcBottom = lineVector2D(P, Q, t => t, t => t * t, 0, 1, 24);
  const arcTop = lineVector2D(P, Q, t => t, t => t, 1, 0, 24);
  const greenVal = gl2D((x, y) => y, 0, 1, x => x * x, x => x);
  near('lin-04 (doğrudan sınır integrali)', arcBottom + arcTop, 1 / 15, 1e-6);
  near('lin-04 (Green 2B integral)', greenVal, 1 / 15);
  assertAnswerContains('lin-04', /\\frac\{1\}\{15\}/);
  // lin-04 followUp: CW orientation => -1/15
  const cwVal = lineVector2D(P, Q, t => t, t => t, 0, 1, 24) + lineVector2D(P, Q, t => t, t => t * t, 1, 0, 24);
  near('lin-04 followUp saat yönü', cwVal, -1 / 15, 1e-6);
}

{
  // lin-05: F=(y e^{xy} + a z, x e^{xy} + 2yz, 3x + y²) conservative => a=3, f=e^{xy}+3xz+y²z, W(A->B)=1
  const P = (x, y, z) => y * exp(x * y) + 3 * z;
  const Q = (x, y, z) => x * exp(x * y) + 2 * y * z;
  const R = (x, y, z) => 3 * x + y * y;
  const f3 = (x, y, z) => exp(x * y) + 3 * x * z + y * y * z;
  const curl = numCurl3D(P, Q, R, 0.7, 1.1, -0.4);
  near('lin-05 curl_x', curl[0], 0, 1e-6);
  near('lin-05 curl_y', curl[1], 0, 1e-6);
  near('lin-05 curl_z', curl[2], 0, 1e-6);
  const g3 = numGrad3D(f3, 0.7, 1.1, -0.4);
  near('lin-05 ∇f_x', g3[0], P(0.7, 1.1, -0.4), 1e-6);
  near('lin-05 ∇f_y', g3[1], Q(0.7, 1.1, -0.4), 1e-6);
  near('lin-05 ∇f_z', g3[2], R(0.7, 1.1, -0.4), 1e-6);
  // A(0,1,2) -> B(1,0,1) boyunca eğri 3B yol üzerinden doğrudan iş hesabı
  const work3D = lineVector3D(
    P, Q, R,
    t => t * t,
    t => (1 - t) * cos(0.5 * PI * t),
    t => 2 - t + 0.5 * sin(PI * t),
    0, 1, 24
  );
  near('lin-05 (3B eğri işi)', work3D, 1, 1e-6);
  near('lin-05 f(B)-f(A)', f3(1, 0, 1) - f3(0, 1, 2), 1);
  assertAnswerContains('lin-05', /a\s*=\s*3.*W\s*=\s*1/);
  // lin-05 followUp: R + 4z => f + 2z²
  const R2 = (x, y, z) => 3 * x + y * y + 4 * z;
  const f3New = (x, y, z) => f3(x, y, z) + 2 * z * z;
  const g3New = numGrad3D(f3New, 0.7, 1.1, -0.4);
  near('lin-05 followUp ∇f_z', g3New[2], R2(0.7, 1.1, -0.4), 1e-6);
  const curl2 = numCurl3D(P, Q, R2, 0.7, 1.1, -0.4);
  near('lin-05 followUp curl_x', curl2[0], 0, 1e-6);
  near('lin-05 followUp curl_y', curl2[1], 0, 1e-6);
}

{
  // lin-06: astroid r(t)=(2 cos³t, 2 sin³t), 0<=t<=2π => A = 3π/2
  const astroidGreen = 0.5 * lineVector2D((x, y) => -y, (x, y) => x, t => 2 * cos(t) ** 3, t => 2 * sin(t) ** 3, 0, 2 * PI, 32);
  const astroidCart = 4 * gl1D(x => (2 ** (2 / 3) - x ** (2 / 3)) ** 1.5, 0, 2, 32);
  near('lin-06 (Green alan formülü)', astroidGreen, 1.5 * PI, 1e-6);
  near('lin-06 (Kartezyen alan)', astroidCart, 1.5 * PI, 1e-4);
  assertAnswerContains('lin-06', /\\frac\{3\\pi\}\{2\}/);
  // lin-06 followUp: ellipse (3 cos t, 5 sin t) => A = 15π
  const ellipArea = 0.5 * lineVector2D((x, y) => -y, (x, y) => x, t => 3 * cos(t), t => 5 * sin(t), 0, 2 * PI, 24);
  near('lin-06 followUp elips alanı', ellipArea, 15 * PI, 1e-6);
}

{
  // lin-07: OPEN upper semicircle r=2 from (2,0) to (-2,0), ∫_C [(3x²-2y)dx + (3x+e^{y²})dy] = 10π - 16
  const P = (x, y) => 3 * x * x - 2 * y;
  const Q = (x, y) => 3 * x + exp(y * y);
  const openArc = lineVector2D(P, Q, t => 2 * cos(t), t => 2 * sin(t), 0, PI, 32);
  const segC2 = lineVector2D(P, Q, t => t, () => 0, -2, 2, 16);
  near('lin-07 (doğrudan açık yay integrali)', openArc, 10 * PI - 16, 1e-6);
  near('lin-07 (C2 kapatıcı parça)', segC2, 16, 1e-6);
  near('lin-07 (kapalı Green döngüsü)', openArc + segC2, 10 * PI, 1e-6);
  assertAnswerContains('lin-07', /10\\pi\s*-\s*16/);
  // lin-07 followUp: punctured disk ∮_{x²+y²=4} (-y dx + x dy)/(x²+y²) = 2π (and small circle = 2π)
  const Ps = (x, y) => -y / (x * x + y * y);
  const Qs = (x, y) => x / (x * x + y * y);
  near('lin-07 followUp r=2 çemberi', lineVector2D(Ps, Qs, t => 2 * cos(t), t => 2 * sin(t), 0, 2 * PI, 24), 2 * PI, 1e-6);
  near('lin-07 followUp r=0.3 çemberi', lineVector2D(Ps, Qs, t => 0.3 * cos(t), t => 0.3 * sin(t), 0, 2 * PI, 24), 2 * PI, 1e-6);
  // Q_x - P_y = 0 away from origin
  const h = 1e-6;
  const qx = (Qs(1.2 + h, 0.7) - Qs(1.2 - h, 0.7)) / (2 * h);
  const py = (Ps(1.2, 0.7 + h) - Ps(1.2, 0.7 - h)) / (2 * h);
  near('lin-07 followUp Qx-Py=0 @(1.2,0.7)', qx - py, 0, 1e-6);
}

// ============================================================================
// 5b. 2. Dalga (08..14) Bağımsız Sayısal & Analitik Matematik Doğrulaması
// ============================================================================

// --- Modül 1: double-integrals (dbl-08 .. dbl-14) ---
{
  // dbl-08: ∬_{[-1,1]×[0,ln 2]} (x³ cos y + 3x² e^y) dA = 2
  const fullVal = gl2D((x, y) => x ** 3 * cos(y) + 3 * x * x * exp(y), -1, 1, 0, log(2));
  const oddTerm = gl2D((x, y) => x ** 3 * cos(y), -1, 1, 0, log(2));
  const evenTerm = gl2D((x, y) => 3 * x * x * exp(y), -1, 1, 0, log(2));
  const wrongFactor = gl1D(x => x ** 3 + 3 * x * x, -1, 1) * gl1D(y => cos(y) + exp(y), 0, log(2));
  near('dbl-08 (tam 2B integral)', fullVal, 2);
  near('dbl-08 (tek terim = 0)', oddTerm, 0);
  near('dbl-08 (çift terim = 2)', evenTerm, 2);
  near('dbl-08 tuzak (yanlış çarpım)', wrongFactor, 2 + 2 * sin(log(2)));
  assertAnswerContains('dbl-08', /=\s*2\s*$/);
  // dbl-08 followUp: ∬_{[-2,2]×[-1,1]} (x⁵ e^{y²} + 4y³ cos x + 3) dA = 24
  const fuVal = gl2D((x, y) => (x ** 5) * exp(y * y) + 4 * (y ** 3) * cos(x) + 3, -2, 2, -1, 1, 12, 12);
  near('dbl-08 followUp', fuVal, 24, 1e-6);
}

{
  // dbl-09: ∬_{[0,2]²} |y - x| dA = 8/3
  const d1 = gl2D((x, y) => y - x, 0, 2, x => x, 2);
  const d2 = gl2D((x, y) => x - y, 0, 2, 0, x => x);
  const noAbs = gl2D((x, y) => y - x, 0, 2, 0, 2);
  near('dbl-09 üst üçgen D1', d1, 4 / 3);
  near('dbl-09 alt üçgen D2', d2, 4 / 3);
  near('dbl-09 toplam |y-x|', d1 + d2, 8 / 3);
  near('dbl-09 tuzak (mutlaksız)', noAbs, 0);
  assertAnswerContains('dbl-09', /\\frac\{8\}\{3\}/);
  // dbl-09 followUp: ∬_{[0,1]²} |y - x²| dA = 4/15 + 1/10 = 11/30
  const aboveP = gl2D((x, y) => y - x * x, 0, 1, x => x * x, 1);
  const belowP = gl2D((x, y) => x * x - y, 0, 1, 0, x => x * x);
  near('dbl-09 followUp parabol üstü', aboveP, 4 / 15);
  near('dbl-09 followUp parabol altı', belowP, 1 / 10);
  near('dbl-09 followUp toplam', aboveP + belowP, 11 / 30);
  near('dbl-09 followUp tuzak (mutlaksız)', aboveP - belowP, 1 / 6);
}

{
  // dbl-10: ∫₀^π ∫_y^π (sin x)/x dx dy = 2
  const sinc = x => (abs(x) < 1e-12 ? 1 : sin(x) / x);
  const origOrder = gl2D((y, x) => sinc(x), 0, PI, y => y, PI, 12, 12);
  const revOrder = gl2D((x, y) => sinc(x), 0, PI, 0, x => x, 12, 8);
  const upperTrap = gl2D((x, y) => sinc(x), 0, PI, x => x, PI, 12, 8);
  near('dbl-10 (orijinal dx dy)', origOrder, 2);
  near('dbl-10 (ters sıra dy dx)', revOrder, 2);
  near('dbl-10 alan sağlaması', gl2D(() => 1, 0, PI, 0, x => x), PI * PI / 2);
  near('dbl-10 tuzak (üst üçgen ~3.82)', upperTrap, 3.8180323, 1e-5);
  assertAnswerContains('dbl-10', /=\s*2\s*$/);
  // dbl-10 followUp: ∫₀¹ ∫_{√y}¹ sin(π x²)/x dx dy = 1/π
  const f10 = x => (abs(x) < 1e-12 ? 0 : sin(PI * x * x) / x);
  const fuOrig = gl2D((y, x) => f10(x), 0, 1, y => sqrt(y), 1, 16, 16);
  const fuRev = gl2D((x, y) => f10(x), 0, 1, 0, x => x * x, 16, 8);
  near('dbl-10 followUp (orijinal sıra)', fuOrig, 1 / PI, 1e-6);
  near('dbl-10 followUp (ters sıra)', fuRev, 1 / PI);
  near('dbl-10 followUp alan', gl2D(() => 1, 0, 1, 0, x => x * x), 1 / 3);
}

{
  // dbl-11: f(x,y) = c xy on T = {x,y>=0, x+y<=2} => c = 3/2, P(X<=1) = 11/16
  const rawNorm = gl2D((x, y) => x * y, 0, 2, 0, x => 2 - x);
  const cVal = 1 / rawNorm;
  const pXle1 = gl2D((x, y) => cVal * x * y, 0, 1, 0, x => 2 - x);
  const pXgt1 = gl2D((x, y) => cVal * x * y, 1, 2, 0, x => 2 - x);
  const trapSq = gl2D((x, y) => cVal * x * y, 0, 1, 0, 1);
  near('dbl-11 ham integral', rawNorm, 2 / 3);
  near('dbl-11 normalizasyon c', cVal, 3 / 2);
  near('dbl-11 P(X<=1)', pXle1, 11 / 16);
  near('dbl-11 P(X>1)', pXgt1, 5 / 16);
  near('dbl-11 tuzak ([0,1]² karesi)', trapSq, 3 / 8);
  near('dbl-11 tuzak (c unutulursa)', pXle1 / cVal, 11 / 24);
  assertAnswerContains('dbl-11', /c\s*=\s*\\frac\{3\}\{2\}.*P\(X\s*\\le\s*1\)\s*=\s*\\frac\{11\}\{16\}/);
  // dbl-11 followUp: P(X+Y<=1) = 1/16, dependent (f_X(x) f_Y(y) != f_{X,Y})
  const pSumLe1 = gl2D((x, y) => cVal * x * y, 0, 1, 0, x => 1 - x);
  const fX = x => 0.75 * x * (2 - x) ** 2;
  near('dbl-11 followUp P(X+Y<=1)', pSumLe1, 1 / 16);
  near('dbl-11 followUp marjinal normalizasyon', gl1D(fX, 0, 2), 1);
  assert.ok(abs(fX(0.5) * fX(0.5) - cVal * 0.5 * 0.5) > 0.1, 'dbl-11 followUp: X ve Y bağımlı olmalı');
}

{
  // dbl-12: D = {-2<=x<=2, 0<=y<=4-x²}, ρ(x,y)=y => m = 256/15, (x̄,ȳ) = (0, 16/7)
  const mass = gl2D((x, y) => y, -2, 2, 0, x => 4 - x * x);
  const My = gl2D((x, y) => x * y, -2, 2, 0, x => 4 - x * x);
  const Mx = gl2D((x, y) => y * y, -2, 2, 0, x => 4 - x * x);
  const area = gl2D(() => 1, -2, 2, 0, x => 4 - x * x);
  near('dbl-12 kütle m', mass, 256 / 15);
  near('dbl-12 M_y = 0', My, 0);
  near('dbl-12 M_x', Mx, 4096 / 105);
  near('dbl-12 y_bar', Mx / mass, 16 / 7);
  near('dbl-12 tuzak (M_x / Alan)', Mx / area, 128 / 35);
  assertAnswerContains('dbl-12', /m\s*=\s*\\frac\{256\}\{15\}.*\\frac\{16\}\{7\}/);
  // dbl-12 followUp: homogeneous centroid y_bar_hom = 8/5 < 16/7
  near('dbl-12 followUp Alan(D)', area, 32 / 3);
  near('dbl-12 followUp y_bar_hom', mass / area, 8 / 5);
  assert.ok(8 / 5 < 16 / 7, 'dbl-12 followUp: homojen merkez değişken yoğunluklu merkezden küçük olmalı');
}

{
  // dbl-13: ∬_D x dA on 0<=x<=2, 0<=y<=min(x, 1/x) => 4/3
  const part1 = gl2D((x, y) => x, 0, 1, 0, x => x);
  const part2 = gl2D((x, y) => x, 1, 2, 0, x => 1 / x);
  const tip2Check = gl2D((y, x) => x, 0, 0.5, y => y, 2) + gl2D((y, x) => x, 0.5, 1, y => y, y => 1 / y);
  const area1 = gl2D(() => 1, 0, 1, 0, x => x) + gl2D(() => 1, 1, 2, 0, x => 1 / x);
  const area2 = gl2D(() => 1, 0, 0.5, y => y, 2) + gl2D(() => 1, 0.5, 1, y => y, y => 1 / y);
  near('dbl-13 D1 parçası', part1, 1 / 3);
  near('dbl-13 D2 parçası', part2, 1);
  near('dbl-13 toplam (Tip I)', part1 + part2, 4 / 3);
  near('dbl-13 toplam (Tip II çapraz doğrulama)', tip2Check, 4 / 3);
  near('dbl-13 Alan(D) Tip I', area1, 0.5 + log(2));
  near('dbl-13 Alan(D) Tip II', area2, 0.5 + log(2));
  near('dbl-13 tuzak (tümü y=x)', gl2D((x, y) => x, 0, 2, 0, x => x), 8 / 3);
  assertAnswerContains('dbl-13', /\\frac\{4\}\{3\}/);
  // dbl-13 followUp: Tip I === Tip II for general f(x,y)
  const fGen = (x, y) => exp(0.3 * x + 0.5 * y) + x * y * y;
  const gTip1 = gl2D(fGen, 0, 1, 0, x => x) + gl2D(fGen, 1, 2, 0, x => 1 / x);
  const gTip2 = gl2D((y, x) => fGen(x, y), 0, 0.5, y => y, 2) + gl2D((y, x) => fGen(x, y), 0.5, 1, y => y, y => 1 / y);
  near('dbl-13 followUp Tip I === Tip II', gTip1, gTip2, 1e-6);
  near('dbl-13 followUp alt alan', gl1D(y => 2 - y, 0, 0.5), 7 / 8);
  near('dbl-13 followUp üst alan', gl1D(y => 1 / y - y, 0.5, 1), log(2) - 3 / 8);
}

{
  // dbl-14: 3x3 spherical Jacobian ∂(x,y,z)/∂(ρ,φ,θ) = ρ² sin φ
  const sx = (rho, phi, th) => rho * sin(phi) * cos(th);
  const sy = (rho, phi, th) => rho * sin(phi) * sin(th);
  const sz = (rho, phi, th) => rho * cos(phi);
  for (const [rho, phi, th] of [[1.5, PI / 4, 0.7], [2.8, 2 * PI / 3, 4.1], [0.9, PI / 6, 2.2]]) {
    const j3 = numJacobian3D(sx, sy, sz, rho, phi, th);
    const jSwapped = numJacobian3D((r, t, p) => sx(r, p, t), (r, t, p) => sy(r, p, t), (r, t, p) => sz(r, p, t), rho, th, phi);
    near(`dbl-14 3x3 J@(${rho},${phi.toFixed(2)},${th})`, j3, rho * rho * sin(phi), 1e-6);
    near(`dbl-14 sütun takası -J@(${rho},${phi.toFixed(2)},${th})`, jSwapped, -rho * rho * sin(phi), 1e-6);
  }
  assertAnswerContains('dbl-14', /\\rho\^2\\sin\\phi/);
  // dbl-14 followUp: ellipsoid x=2ρ sinφ cosθ, y=3ρ sinφ sinθ, z=5ρ cosφ => |J|=30 ρ² sinφ, V=40π
  const ex = (rho, phi, th) => 2 * sx(rho, phi, th);
  const ey = (rho, phi, th) => 3 * sy(rho, phi, th);
  const ez = (rho, phi, th) => 5 * sz(rho, phi, th);
  near('dbl-14 followUp elipsoit |J|', abs(numJacobian3D(ex, ey, ez, 0.7, 1.1, 2.0)), 30 * 0.49 * sin(1.1), 1e-5);
  const ellipVol = gl3D((th, phi, rho) => 30 * rho * rho * sin(phi), 0, 2 * PI, 0, PI, 0, 1);
  near('dbl-14 followUp elipsoit hacmi', ellipVol, 40 * PI);
}

// --- Modül 2: polar-jacobian (plr-08 .. plr-14) ---
{
  // plr-08: ∫₀^{√2} ∫_y^{√(4-y²)} 1/(1+x²+y²) dx dy = (π/8) ln 5
  const cartVal = gl2D((y, x) => 1 / (1 + x * x + y * y), 0, sqrt(2), y => y, y => sqrt(4 - y * y), 16, 16);
  const polarVal = gl2D((th, r) => r / (1 + r * r), 0, PI / 4, 0, 2);
  near('plr-08 (Kartezyen)', cartVal, PI / 8 * log(5), 1e-5);
  near('plr-08 (kutupsal)', polarVal, PI / 8 * log(5));
  near('plr-08 tuzak (r <= √2)', gl2D((th, r) => r / (1 + r * r), 0, PI / 4, 0, sqrt(2)), PI / 8 * log(3));
  near('plr-08 tuzak (r unutulursa)', gl2D((th, r) => 1 / (1 + r * r), 0, PI / 4, 0, 2), PI / 4 * atan(2));
  assertAnswerContains('plr-08', /\\frac\{\\pi\}\{8\}\\ln\s*5/);
  // plr-08 followUp: ∫₀¹ ∫_{√3 y}^{√(4-y²)} 1/(1+x²+y²) dx dy = (π/12) ln 5
  const fuCart = gl2D((y, x) => 1 / (1 + x * x + y * y), 0, 1, y => sqrt(3) * y, y => sqrt(4 - y * y), 16, 16);
  const fuPolar = gl2D((th, r) => r / (1 + r * r), 0, PI / 6, 0, 2);
  near('plr-08 followUp (Kartezyen)', fuCart, PI / 12 * log(5), 1e-5);
  near('plr-08 followUp (kutupsal)', fuPolar, PI / 12 * log(5));
}

{
  // plr-09: ∬_{x²+y²<=2y} (x²+y²) dA = 3π/2
  const polarVal = gl2D((th, r) => r ** 3, 0, PI, 0, th => 2 * sin(th));
  const cartVal = gl2D((x, y) => x * x + y * y, -1, 1, x => 1 - sqrt(1 - x * x), x => 1 + sqrt(1 - x * x), 16, 16);
  near('plr-09 (kutupsal)', polarVal, 3 * PI / 2);
  near('plr-09 (Kartezyen)', cartVal, 3 * PI / 2, 1e-4);
  near('plr-09 tuzak ([0,2π])', gl2D((th, r) => r ** 3, 0, 2 * PI, 0, th => 2 * sin(th)), 3 * PI);
  near('plr-09 tuzak (r unutulursa)', gl2D((th, r) => r * r, 0, PI, 0, th => 2 * sin(th)), 32 / 9);
  near('plr-09 tuzak (birim disk)', gl2D((th, r) => r ** 3, 0, 2 * PI, 0, 1), PI / 2);
  assertAnswerContains('plr-09', /\\frac\{3\\pi\}\{2\}/);
  // plr-09 followUp: right half x>=0 => 3π/4
  const fuPolar = gl2D((th, r) => r ** 3, 0, PI / 2, 0, th => 2 * sin(th));
  const fuCart = gl2D((x, y) => x * x + y * y, 0, 1, x => 1 - sqrt(1 - x * x), x => 1 + sqrt(1 - x * x), 16, 16);
  near('plr-09 followUp (kutupsal)', fuPolar, 3 * PI / 4);
  near('plr-09 followUp (Kartezyen)', fuCart, 3 * PI / 4, 1e-4);
}

{
  // plr-10: ∬_{1<=r<=1+cosθ} 1/√(x²+y²) dA = 2
  const polarVal = gl2D((th, r) => (1 / r) * r, -PI / 2, PI / 2, 1, th => 1 + cos(th));
  const areaR = gl2D((th, r) => r, -PI / 2, PI / 2, 1, th => 1 + cos(th));
  near('plr-10 (kutupsal)', polarVal, 2);
  near('plr-10 Alan(R)', areaR, 2 + PI / 4);
  near('plr-10 tuzak ([0,2π])', gl2D((th, r) => 1, 0, 2 * PI, 1, th => 1 + cos(th)), 0);
  near('plr-10 tuzak (r=0 alt sınır)', gl2D((th, r) => 1, -PI / 2, PI / 2, 0, th => 1 + cos(th)), PI + 2);
  assertAnswerContains('plr-10', /=\s*2\s*$/);
  // plr-10 followUp: 1 petal of r = 2 cos(2θ) on [-π/4, π/4] => Area = π/2
  const petalArea = gl2D((th, r) => r, -PI / 4, PI / 4, 0, th => 2 * cos(2 * th));
  near('plr-10 followUp gül yaprağı alanı', petalArea, PI / 2);
  near('plr-10 followUp tuzak (r unutulursa)', gl2D((th, r) => 1, -PI / 4, PI / 4, 0, th => 2 * cos(2 * th)), 2);
}

{
  // plr-11: V = ∬_{x²+y²<=4x} (16 - x² - y²) dA = 40π
  const polarV = gl2D((th, r) => (16 - r * r) * r, -PI / 2, PI / 2, 0, th => 4 * cos(th));
  const cartV = gl2D((x, y) => 16 - x * x - y * y, 0, 4, x => -sqrt(Math.max(0, 4 * x - x * x)), x => sqrt(Math.max(0, 4 * x - x * x)), 16, 16);
  near('plr-11 (kutupsal)', polarV, 40 * PI);
  near('plr-11 (Kartezyen)', cartV, 40 * PI, 1e-3);
  near('plr-11 tuzak (orijin merkezli r<=2)', gl2D((th, r) => (16 - r * r) * r, 0, 2 * PI, 0, 2), 56 * PI);
  near('plr-11 tuzak (r unutulursa)', gl2D((th, r) => 16 - r * r, -PI / 2, PI / 2, 0, th => 4 * cos(th)), 896 / 9);
  near('plr-11 tuzak ([0,2π])', gl2D((th, r) => (16 - r * r) * r, 0, 2 * PI, 0, th => 4 * cos(th)), 80 * PI);
  assertAnswerContains('plr-11', /=\s*40\\pi\s*$/);
  // plr-11 followUp: ∬_{x²+y²<=4x} x dA = 8π
  const fuPolar = gl2D((th, r) => (r * cos(th)) * r, -PI / 2, PI / 2, 0, th => 4 * cos(th));
  const fuCart = gl2D((x, y) => x, 0, 4, x => -sqrt(Math.max(0, 4 * x - x * x)), x => sqrt(Math.max(0, 4 * x - x * x)), 16, 16);
  near('plr-11 followUp (kutupsal)', fuPolar, 8 * PI);
  near('plr-11 followUp (Kartezyen)', fuCart, 8 * PI, 1e-3);
}

{
  // plr-12: ∬_T (x+y) dA, T = triangle (0,0),(2,1),(1,2), x=2u+v, y=u+2v => 3
  const cartT = gl2D((x, y) => x + y, 0, 1, x => 0.5 * x, x => 2 * x)
    + gl2D((x, y) => x + y, 1, 2, x => 0.5 * x, x => 3 - x);
  const uvT = gl2D((u, v) => 3 * (u + v) * 3, 0, 1, 0, u => 1 - u);
  const jDirect = numJacobian2D((u, v) => 2 * u + v, (u, v) => u + 2 * v, 0.3, 0.4);
  near('plr-12 (Kartezyen 2 parça)', cartT, 3);
  near('plr-12 (uv dönüşümü)', uvT, 3);
  near('plr-12 doğrudan J', jDirect, 3, 1e-6);
  near('plr-12 tuzak ([0,1]² karesi)', gl2D((u, v) => 9 * (u + v), 0, 1, 0, 1), 9);
  assertAnswerContains('plr-12', /=\s*3\s*$/);
  // plr-12 followUp: Area(T) = 3/2, reflection x=u+2v, y=2u+v has J = -3, |J| = 3
  const areaT = gl2D(() => 1, 0, 1, x => 0.5 * x, x => 2 * x) + gl2D(() => 1, 1, 2, x => 0.5 * x, x => 3 - x);
  const jRefl = numJacobian2D((u, v) => u + 2 * v, (u, v) => 2 * u + v, 0.3, 0.4);
  near('plr-12 followUp Alan(T)', areaT, 1.5);
  near('plr-12 followUp yansıma J = -3', jRefl, -3, 1e-6);
  near('plr-12 followUp |J| * Alan(S)', abs(jRefl) * 0.5, 1.5, 1e-6);
}

{
  // plr-13: ∬_R e^{xy} dA on x,y>0, 1<=xy<=2, x<=y<=4x => (e² - e) ln 2
  const xOfUV = (u, v) => sqrt(u / v);
  const yOfUV = (u, v) => sqrt(u * v);
  const invQuad = gl2D((u, v) => {
    const x = xOfUV(u, v);
    const y = yOfUV(u, v);
    const j = abs(numJacobian2D(xOfUV, yOfUV, u, v, 1e-5));
    return exp(x * y) * j;
  }, 1, 2, 1, 4, 8, 8);
  const uvFormula = gl2D((u, v) => exp(u) / (2 * v), 1, 2, 1, 4);
  near('plr-13 (ters harita + sayısal |J|)', invQuad, (exp(2) - E) * log(2), 1e-6);
  near('plr-13 (analitik uv integrali)', uvFormula, (exp(2) - E) * log(2));
  near('plr-13 Alan(R)', gl2D((u, v) => 1 / (2 * v), 1, 2, 1, 4), log(2));
  near('plr-13 tuzak (2v ile çarpma)', gl2D((u, v) => exp(u) * 2 * v, 1, 2, 1, 4), 15 * (exp(2) - E));
  assertAnswerContains('plr-13', /\(e\^2\s*-\s*e\)\\ln\s*2/);
  // plr-13 followUp: 1<=xy<=3, 1<=y/x<=e² => Area = 2
  const fuArea = gl2D((u, v) => abs(numJacobian2D(xOfUV, yOfUV, u, v, 1e-5)), 1, 3, 1, exp(2), 8, 12);
  near('plr-13 followUp Alan', fuArea, 2, 1e-6);
}

{
  // plr-14: f_{X,Y}=e^{-(x+y)}, u=x+y, v=y/x => |J|=u/(1+v)², P(X+Y<=2, Y<=X) = (1 - 3e^{-2})/2
  const xOfUV = (u, v) => u / (1 + v);
  const yOfUV = (u, v) => (u * v) / (1 + v);
  for (const [u, v] of [[1.2, 0.5], [2.7, 3.1]]) {
    const jDir = abs(numJacobian2D(xOfUV, yOfUV, u, v, 1e-5));
    const jInv = abs(1 / numJacobian2D((x, y) => x + y, (x, y) => y / x, xOfUV(u, v), yOfUV(u, v), 1e-5));
    near(`plr-14 |J| doğrudan @(${u},${v})`, jDir, u / (1 + v) ** 2, 1e-6);
    near(`plr-14 |J| ters @(${u},${v})`, jInv, u / (1 + v) ** 2, 1e-6);
  }
  const probUV = gl2D((u, v) => u * exp(-u) / (1 + v) ** 2, 0, 2, 0, 1);
  // Bağımsız Kartezyen doğrulama: üçgen köşeleri (0,0),(2,0),(1,1) => 0<=x<=1: 0<=y<=x; 1<=x<=2: 0<=y<=2-x
  const probXY = gl2D((x, y) => exp(-(x + y)), 0, 1, 0, x => x)
    + gl2D((x, y) => exp(-(x + y)), 1, 2, 0, x => 2 - x);
  near('plr-14 olasılık (uv)', probUV, (1 - 3 * exp(-2)) / 2);
  near('plr-14 olasılık (Kartezyen 2 parça)', probXY, (1 - 3 * exp(-2)) / 2);
  near('plr-14 tuzak (|J| unutulursa)', gl2D((u, v) => exp(-u), 0, 2, 0, 1), 1 - exp(-2));
  assertAnswerContains('plr-14', /\\frac\{1\s*-\s*3e\^\{-2\}\}\{2\}/);
  // plr-14 followUp: P(Y > 3X) = 1/4 (uv ve Kartezyen doğrulama)
  const fuUV = gl1D(t => 1 / (1 + (3 + t / (1 - t))) ** 2 / (1 - t) ** 2, 0, 1 - 1e-9, 16);
  const fuXY = gl1D(x => exp(-x) * exp(-3 * x), 0, 10, 24);
  near('plr-14 followUp P(V>3) (uv)', fuUV, 0.25, 1e-6);
  near('plr-14 followUp P(Y>3X) (Kartezyen)', fuXY, 0.25, 1e-7);
}

// --- Modül 3: triple-integrals (trp-08 .. trp-14) ---
{
  // trp-08: ∭_E x dV on x,y,z>=0, 3x+2y+z<=6 => 3
  const vDzDyDx = gl3D((x, y, z) => x, 0, 2, 0, x => 3 - 1.5 * x, 0, (x, y) => 6 - 3 * x - 2 * y);
  const volTet = gl3D(() => 1, 0, 2, 0, x => 3 - 1.5 * x, 0, (x, y) => 6 - 3 * x - 2 * y);
  const rectTrap = gl3D((x, y, z) => x, 0, 2, 0, 3, 0, (x, y) => 6 - 3 * x - 2 * y);
  near('trp-08 (dz dy dx)', vDzDyDx, 3);
  near('trp-08 hacim V', volTet, 6);
  near('trp-08 tuzak (dikdörtgen taban)', rectTrap, -6);
  assertAnswerContains('trp-08', /=\s*3\s*$/);
  // trp-08 followUp: dx dz dy order
  const vDxDzDy = gl3D((y, z, x) => x, 0, 3, 0, y => 6 - 2 * y, 0, (y, z) => 2 - (2 / 3) * y - (1 / 3) * z);
  near('trp-08 followUp (dx dz dy)', vDxDzDy, 3);
}

{
  // trp-09: ∭_E 1/(x²+y²+z²) dV on ρ<=3, z>=√(x²+y²) => 3π(2 - √2)
  const sphVal = gl3D((th, phi, rho) => sin(phi), 0, 2 * PI, 0, PI / 4, 0, 3);
  const zCut = 3 / sqrt(2);
  const cylVal = 2 * PI * (
    gl2D((z, r) => r / (r * r + z * z), 0, zCut, 0, z => z, 12, 12)
    + gl2D((z, r) => r / (r * r + z * z), zCut, 3, 0, z => sqrt(Math.max(0, 9 - z * z)), 12, 12)
  );
  near('trp-09 (küresel)', sphVal, 3 * PI * (2 - sqrt(2)));
  near('trp-09 (silindirik doğrulama)', cylVal, 3 * PI * (2 - sqrt(2)), 1e-6);
  near('trp-09 tuzak (etek π/4..π/2)', gl3D((th, phi, rho) => sin(phi), 0, 2 * PI, PI / 4, PI / 2, 0, 3), 3 * PI * sqrt(2));
  near('trp-09 tuzak (sinφ unutulursa)', gl3D(() => 1, 0, 2 * PI, 0, PI / 4, 0, 3), 3 * PI * PI / 2);
  assertAnswerContains('trp-09', /3\\pi\(2\s*-\s*\\sqrt\{2\}\)/);
  // trp-09 followUp: volume V = 9π(2 - √2) (küresel + silindirik)
  const vSph = gl3D((th, phi, rho) => rho * rho * sin(phi), 0, 2 * PI, 0, PI / 4, 0, 3);
  const vCyl = 2 * PI * gl2D((r, z) => r, 0, 3 / sqrt(2), r => r, r => sqrt(9 - r * r), 12, 8);
  near('trp-09 followUp hacim (küresel)', vSph, 9 * PI * (2 - sqrt(2)));
  near('trp-09 followUp hacim (silindirik)', vCyl, 9 * PI * (2 - sqrt(2)), 1e-5);
}

{
  // trp-10: ∫₀¹ ∫_x¹ ∫₀^{2y} e^{y³} dz dy dx = 2(e - 1)/3
  const orig3 = gl3D((x, y, z) => exp(y ** 3), 0, 1, x => x, 1, 0, (x, y) => 2 * y, 6, 6, 2);
  const rev3 = gl3D((y, x, z) => exp(y ** 3), 0, 1, 0, y => y, 0, (y, x) => 2 * y, 6, 4, 2);
  near('trp-10 (orijinal dz dy dx)', orig3, 2 * (E - 1) / 3);
  near('trp-10 (ters dz dx dy)', rev3, 2 * (E - 1) / 3);
  assertAnswerContains('trp-10', /\\frac\{2\(e\s*-\s*1\)\}\{3\}/);
  // trp-10 followUp: volume in dx dy dz order => 2/3
  const volDxDyDz = gl3D(() => 1, 0, 2, z => z / 2, 1, 0, (z, y) => y);
  near('trp-10 followUp hacim (dx dy dz)', volDxDyDz, 2 / 3);
}

{
  // trp-11: Viviani solid x²+y²<=2x, 0<=z<=√(4-x²-y²) => V = 8π/3 - 32/9
  const cylViv = 2 * gl2D((th, r) => r * sqrt(Math.max(0, 4 - r * r)), 0, PI / 2, 0, th => 2 * cos(th), 16, 16);
  const cartViv = gl2D((x, y) => sqrt(Math.max(0, 4 - x * x - y * y)), 0, 2, x => -sqrt(Math.max(0, 2 * x - x * x)), x => sqrt(Math.max(0, 2 * x - x * x)), 16, 16);
  const noAbsTrap = gl1D(th => (8 / 3) * (1 - sin(th) ** 3), -PI / 2, PI / 2);
  near('trp-11 (silindirik)', cylViv, 8 * PI / 3 - 32 / 9, 1e-5);
  near('trp-11 (Kartezyen doğrulama)', cartViv, 8 * PI / 3 - 32 / 9, 1e-3);
  near('trp-11 tuzak (|sinθ| unutulursa)', noAbsTrap, 8 * PI / 3);
  assertAnswerContains('trp-11', /\\frac\{8\\pi\}\{3\}\s*-\s*\\frac\{32\}\{9\}/);
  // trp-11 followUp: same cylinder under cone z=√(x²+y²) => 32/9
  const coneCyl = gl2D((th, r) => r * r, -PI / 2, PI / 2, 0, th => 2 * cos(th));
  const coneCart = gl2D((x, y) => sqrt(x * x + y * y), 0, 2, x => -sqrt(Math.max(0, 2 * x - x * x)), x => sqrt(Math.max(0, 2 * x - x * x)), 16, 16);
  near('trp-11 followUp (silindirik)', coneCyl, 32 / 9);
  near('trp-11 followUp (Kartezyen)', coneCart, 32 / 9, 1e-3);
}

{
  // trp-12: Hollow cylinder 1<=x²+y²<=4, 0<=z<=2, δ=1+z => m = 12π, I_z = 30π
  const mass = gl3D((th, r, z) => (1 + z) * r, 0, 2 * PI, 1, 2, 0, 2);
  const Iz = gl3D((th, r, z) => r * r * (1 + z) * r, 0, 2 * PI, 1, 2, 0, 2);
  const z2Trap = gl3D((th, r, z) => z * z * (1 + z) * r, 0, 2 * PI, 1, 2, 0, 2);
  const noRTrap = gl3D((th, r, z) => r * r * (1 + z), 0, 2 * PI, 1, 2, 0, 2);
  near('trp-12 kütle m', mass, 12 * PI);
  near('trp-12 eylemsizlik I_z', Iz, 30 * PI);
  near('trp-12 fizik yasası (1/2)m(a²+b²)', 0.5 * mass * (1 + 4), 30 * PI);
  near('trp-12 tuzak (z² koyma)', z2Trap, 20 * PI);
  near('trp-12 tuzak (dV r unutulursa)', noRTrap, 56 * PI / 3);
  assertAnswerContains('trp-12', /m\s*=\s*12\\pi.*I_z\s*=\s*30\\pi/);
  // trp-12 followUp: homogeneous unit sphere I_z = 8π/15 (küresel + silindirik)
  const ballIzSph = gl3D((th, phi, rho) => (rho ** 4) * (sin(phi) ** 3), 0, 2 * PI, 0, PI, 0, 1);
  const ballIzCyl = 2 * PI * gl2D((r, z) => r ** 3, 0, 1, r => -sqrt(1 - r * r), r => sqrt(1 - r * r), 12, 8);
  near('trp-12 followUp birim küre I_z (küresel)', ballIzSph, 8 * PI / 15);
  near('trp-12 followUp birim küre I_z (silindirik)', ballIzCyl, 8 * PI / 15, 1e-5);
}

{
  // trp-13: First octant shell 1<=ρ<=3, ∭ e^{-ρ³} dV = π(e^{-1} - e^{-27})/6
  const sphVal = gl3D((th, phi, rho) => exp(-(rho ** 3)) * rho * rho * sin(phi), 0, PI / 2, 0, PI / 2, 1, 3, 4, 4, 16);
  const shellVol = gl3D((th, phi, rho) => rho * rho * sin(phi), 0, PI / 2, 0, PI / 2, 1, 3);
  near('trp-13 (küresel)', sphVal, PI * (exp(-1) - exp(-27)) / 6, 1e-6);
  near('trp-13 birinci sekizli kabuk hacmi', shellVol, 13 * PI / 3);
  assertAnswerContains('trp-13', /\\frac\{\\pi\\bigl\(e\^\{-1\}\s*-\s*e\^\{-27\}\\bigr\)\}\{6\}/);
  // trp-13 followUp: full shell 1<=ρ<=2 average radius ρ_ort = 45/28
  const vol12 = gl3D((th, phi, rho) => rho * rho * sin(phi), 0, 2 * PI, 0, PI, 1, 2);
  const sumRho12 = gl3D((th, phi, rho) => (rho ** 3) * sin(phi), 0, 2 * PI, 0, PI, 1, 2);
  near('trp-13 followUp V(1<=ρ<=2)', vol12, 28 * PI / 3);
  near('trp-13 followUp ρ_ort', sumRho12 / vol12, 45 / 28);
}

{
  // trp-14: Spherical cap ρ<=2, z>=1: ∭ (x²+y²+z²)^{-2} dV = π/4
  const sphCap = gl3D((th, phi, rho) => sin(phi) / (rho * rho), 0, 2 * PI, 0, PI / 3, (th, phi) => 1 / cos(phi), 2);
  const cylCap = 2 * PI * gl2D((r, z) => r / (r * r + z * z) ** 2, 0, sqrt(3), 1, r => sqrt(4 - r * r), 12, 12);
  const trapPi2 = 2 * PI * gl1D(phi => (cos(phi) - 0.5) * sin(phi), 0, PI / 2);
  const capVol = 2 * PI * gl2D((r, z) => r, 0, sqrt(3), 1, r => sqrt(4 - r * r), 12, 8);
  near('trp-14 (küresel)', sphCap, PI / 4);
  near('trp-14 (silindirik doğrulama)', cylCap, PI / 4, 1e-5);
  near('trp-14 tuzak (φ∈[0,π/2] = 0)', trapPi2, 0);
  near('trp-14 kapak hacmi', capVol, 5 * PI / 3, 1e-5);
  assertAnswerContains('trp-14', /\\frac\{\\pi\}\{4\}/);
  // trp-14 followUp: cone z>=√(x²+y²), z<=1 in spherical => V = π/3
  const coneSph = gl3D((th, phi, rho) => rho * rho * sin(phi), 0, 2 * PI, 0, PI / 4, 0, (th, phi) => 1 / cos(phi));
  near('trp-14 followUp koni hacmi (küresel)', coneSph, PI / 3);
}

// --- Modül 4: line-integrals (lin-08 .. lin-14) ---
{
  // lin-08: Wire C1:(0,0)->(3,4) + C2:(3,4)->(8,4), δ=y => m=30, (x̄,ȳ)=(13/3, 32/9)
  const m1 = lineScalar2D((x, y) => y, t => 3 * t, t => 4 * t, 0, 1);
  const m2 = lineScalar2D((x, y) => y, t => t, () => 4, 3, 8);
  const My1 = lineScalar2D((x, y) => x * y, t => 3 * t, t => 4 * t, 0, 1);
  const My2 = lineScalar2D((x, y) => x * y, t => t, () => 4, 3, 8);
  const Mx1 = lineScalar2D((x, y) => y * y, t => 3 * t, t => 4 * t, 0, 1);
  const Mx2 = lineScalar2D((x, y) => y * y, t => t, () => 4, 3, 8);
  near('lin-08 kütle m', m1 + m2, 30);
  near('lin-08 M_y', My1 + My2, 130);
  near('lin-08 M_x', Mx1 + Mx2, 320 / 3);
  near('lin-08 x_bar', (My1 + My2) / (m1 + m2), 13 / 3);
  near('lin-08 y_bar', (Mx1 + Mx2) / (m1 + m2), 32 / 9);
  assertAnswerContains('lin-08', /m\s*=\s*30.*\\frac\{13\}\{3\}.*\\frac\{32\}\{9\}/);
  // lin-08 followUp: uniform semicircle r=2 + diameter [-2,2] => m=2π+4, (0, 4/(π+2))
  const mArc = lineScalar2D(() => 1, t => 2 * cos(t), t => 2 * sin(t), 0, PI);
  const mDiam = lineScalar2D(() => 1, t => t, () => 0, -2, 2);
  const MxArc = lineScalar2D((x, y) => y, t => 2 * cos(t), t => 2 * sin(t), 0, PI);
  const MxDiam = lineScalar2D((x, y) => y, t => t, () => 0, -2, 2);
  const MyArc = lineScalar2D((x, y) => x, t => 2 * cos(t), t => 2 * sin(t), 0, PI);
  near('lin-08 followUp kütle', mArc + mDiam, 2 * PI + 4);
  near('lin-08 followUp x_bar', MyArc / (mArc + mDiam), 0);
  near('lin-08 followUp y_bar', (MxArc + MxDiam) / (mArc + mDiam), 4 / (PI + 2));
}

{
  // lin-09: CCW x²+y²=9, F1=(x,y)=>0, F2=(y,-x)=>-18π
  const w1 = lineVector2D((x, y) => x, (x, y) => y, t => 3 * cos(t), t => 3 * sin(t), 0, 2 * PI, 24);
  const w2 = lineVector2D((x, y) => y, (x, y) => -x, t => 3 * cos(t), t => 3 * sin(t), 0, 2 * PI, 24);
  near('lin-09 radyal F1', w1, 0);
  near('lin-09 saat yönlü girdap F2', w2, -18 * PI);
  assertAnswerContains('lin-09', /=\s*0.*=\s*-18\\pi/);
  // lin-09 followUp: 3D CCW circle x²+y²=16, z=5 => H=0, G=32π
  const wH = lineVector3D(
    (x, y) => x / sqrt(x * x + y * y), (x, y) => y / sqrt(x * x + y * y), () => 0,
    t => 4 * cos(t), t => 4 * sin(t), () => 5, 0, 2 * PI, 24
  );
  const wG = lineVector3D(
    (x, y) => -y, (x, y) => x, () => 0,
    t => 4 * cos(t), t => 4 * sin(t), () => 5, 0, 2 * PI, 24
  );
  near('lin-09 followUp 3B radyal H', wH, 0);
  near('lin-09 followUp 3B teğetsel G', wG, 32 * PI);
}

{
  // lin-10: F=(-y, x, z²) along helix (2 cos t, 2 sin t, t), 0<=t<=2π => 8π + 8π³/3
  const P = (x, y) => -y;
  const Q = (x, y) => x;
  const R = (x, y, z) => z * z;
  const curl = numCurl3D(P, Q, R, 0.5, -1.2, 2.3);
  const wHelix = lineVector3D(P, Q, R, t => 2 * cos(t), t => 2 * sin(t), t => t, 0, 2 * PI, 24);
  near('lin-10 curl_x', curl[0], 0, 1e-6);
  near('lin-10 curl_y', curl[1], 0, 1e-6);
  near('lin-10 curl_z', curl[2], 2, 1e-6);
  near('lin-10 helis işi', wHelix, 8 * PI + (8 * PI ** 3) / 3, 1e-6);
  assertAnswerContains('lin-10', /8\\pi\s*\+\s*\\frac\{8\\pi\^3\}\{3\}/);
  // lin-10 followUp: vertical line (2,0,0)->(2,0,2π) => 8π³/3
  const wVert = lineVector3D(P, Q, R, () => 2, () => 0, t => t, 0, 2 * PI, 16);
  near('lin-10 followUp düşey doğru işi', wVert, (8 * PI ** 3) / 3);
  near('lin-10 followUp helis - doğru farkı', wHelix - wVert, 8 * PI, 1e-6);
}

{
  // lin-11: CCW upper half-annulus 1<=r<=2, y>=0, ∮ [(sin(x²)-y³)dx + (x³+e^{y³})dy] = 45π/4
  const P = (x, y) => sin(x * x) - y ** 3;
  const Q = (x, y) => x ** 3 + exp(y ** 3);
  const cOuter = lineVector2D(P, Q, t => 2 * cos(t), t => 2 * sin(t), 0, PI, 48);
  const cLeft = lineVector2D(P, Q, t => t, () => 0, -2, -1, 16);
  const cInner = lineVector2D(P, Q, t => cos(t), t => sin(t), PI, 0, 32);
  const cRight = lineVector2D(P, Q, t => t, () => 0, 1, 2, 16);
  const greenPolar = gl2D((th, r) => 3 * (r ** 3), 0, PI, 1, 2);
  near('lin-11 (doğrudan 4 parça sınır)', cOuter + cLeft + cInner + cRight, 45 * PI / 4, 1e-5);
  near('lin-11 (Green kutupsal)', greenPolar, 45 * PI / 4);
  near('lin-11 tuzak (r unutulursa)', gl2D((th, r) => 3 * r * r, 0, PI, 1, 2), 7 * PI);
  near('lin-11 tuzak (r <= 4)', gl2D((th, r) => 3 * (r ** 3), 0, PI, 1, 4), 765 * PI / 4);
  assertAnswerContains('lin-11', /\\frac\{45\\pi\}\{4\}/);
  // lin-11 followUp: CW first-quadrant annular sector => -45π/8
  const qCW = lineVector2D(P, Q, t => 2 * cos(t), t => 2 * sin(t), PI / 2, 0, 32)
    + lineVector2D(P, Q, t => t, () => 0, 2, 1, 16)
    + lineVector2D(P, Q, t => cos(t), t => sin(t), 0, PI / 2, 24)
    + lineVector2D(P, Q, () => 0, t => t, 1, 2, 24);
  near('lin-11 followUp CW çeyrek halka', qCW, -45 * PI / 8, 1e-5);
}

{
  // lin-12: Vortex F = (-y/(x²+y²), x/(x²+y²)) on R²\{(0,0)} => Py=Qx=(y²-x²)/(x²+y²)², ∮=2π
  const P = (x, y) => -y / (x * x + y * y);
  const Q = (x, y) => x / (x * x + y * y);
  const h = 1e-6;
  for (const [x, y] of [[1.3, 0.7], [-0.8, 2.1], [2.4, -1.5]]) {
    const py = (P(x, y + h) - P(x, y - h)) / (2 * h);
    const qx = (Q(x + h, y) - Q(x - h, y)) / (2 * h);
    const exact = (y * y - x * x) / (x * x + y * y) ** 2;
    near(`lin-12 Py@(${x},${y})`, py, exact, 1e-6);
    near(`lin-12 Qx@(${x},${y})`, qx, exact, 1e-6);
  }
  for (const a of [0.3, 1, 3.5]) {
    near(`lin-12 ∮ C_${a}`, lineVector2D(P, Q, t => a * cos(t), t => a * sin(t), 0, 2 * PI, 24), 2 * PI, 1e-6);
  }
  const [tx, ty] = numGrad2D((x, y) => atan(y / x), 1.5, 0.9);
  near('lin-12 yerel ∇θ x', tx, P(1.5, 0.9), 1e-6);
  near('lin-12 yerel ∇θ y', ty, Q(1.5, 0.9), 1e-6);
  assertAnswerContains('lin-12', /2\\pi\s*\\ne\s*0/);
  // lin-12 followUp: (I) slit plane (1,0)->(0,1) => π/2; (II) radial G=∇((1/2)ln(x²+y²)) => ∮=0
  const slitArc = lineVector2D(P, Q, t => (1 - t) + 0.4 * t * (1 - t), t => t + 0.3 * t * (1 - t), 0, 1, 24);
  near('lin-12 followUp (I) kesik düzlem (1,0)->(0,1)', slitArc, PI / 2, 1e-6);
  const GP = (x, y) => x / (x * x + y * y);
  const GQ = (x, y) => y / (x * x + y * y);
  const [gx, gy] = numGrad2D((x, y) => 0.5 * log(x * x + y * y), -1.4, 0.8);
  near('lin-12 followUp (II) ∇g x', gx, GP(-1.4, 0.8), 1e-6);
  near('lin-12 followUp (II) ∇g y', gy, GQ(-1.4, 0.8), 1e-6);
  near('lin-12 followUp (II) ∮ G·dr = 0', lineVector2D(GP, GQ, t => 2 * cos(t), t => 2 * sin(t), 0, 2 * PI, 24), 0, 1e-6);
}

{
  // lin-13: CCW ellipse x²/9+y²/4=1, ∮ [(-y/(x²+y²)-2y)dx + (x/(x²+y²)+3x)dy] = 32π
  const P = (x, y) => -y / (x * x + y * y) - 2 * y;
  const Q = (x, y) => x / (x * x + y * y) + 3 * x;
  const directEllipse = lineVector2D(P, Q, t => 3 * cos(t), t => 2 * sin(t), 0, 2 * PI, 48);
  near('lin-13 (doğrudan elips integrali)', directEllipse, 32 * PI, 1e-6);
  for (const eps of [0.4, 1.1]) {
    const innerC = lineVector2D(P, Q, t => eps * cos(t), t => eps * sin(t), 0, 2 * PI, 24);
    const annularGreen = 5 * (6 * PI - PI * eps * eps);
    near(`lin-13 iç C_ε (ε=${eps})`, innerC, 2 * PI + 5 * PI * eps * eps, 1e-6);
    near(`lin-13 genişletilmiş Green toplamı (ε=${eps})`, annularGreen + innerC, 32 * PI, 1e-6);
  }
  assertAnswerContains('lin-13', /=\s*32\\pi\s*$/);
  // lin-13 followUp: shifted vortex at (2,1): unit circle => 0, square [-5,5]² => 2π
  const HP = (x, y) => -(y - 1) / ((x - 2) ** 2 + (y - 1) ** 2);
  const HQ = (x, y) => (x - 2) / ((x - 2) ** 2 + (y - 1) ** 2);
  const onUnit = lineVector2D(HP, HQ, t => cos(t), t => sin(t), 0, 2 * PI, 32);
  const onSquare = lineVector2D(HP, HQ, t => t, () => -5, -5, 5, 24)
    + lineVector2D(HP, HQ, () => 5, t => t, -5, 5, 24)
    + lineVector2D(HP, HQ, t => t, () => 5, 5, -5, 24)
    + lineVector2D(HP, HQ, () => -5, t => t, 5, -5, 24);
  near('lin-13 followUp (I) dışarıdaki tekillik', onUnit, 0, 1e-6);
  near('lin-13 followUp (II) içerideki tekillik (kare)', onSquare, 2 * PI, 1e-6);
}

{
  // lin-14: Open quarter circle (2 cos t, 2 sin t), t∈[0,π/2], F = ∇(y e^{x²}+x cos y+y²) + (-y, 2x) => 3π + 4
  const P = (x, y) => 2 * x * y * exp(x * x) + cos(y) - y;
  const Q = (x, y) => exp(x * x) - x * sin(y) + 2 * y + 2 * x;
  const f1 = (x, y) => y * exp(x * x) + x * cos(y) + y * y;
  const directArc = lineVector2D(P, Q, t => 2 * cos(t), t => 2 * sin(t), 0, PI / 2, 48);
  const linearG = lineVector2D((x, y) => -y, (x, y) => 2 * x, t => 2 * cos(t), t => 2 * sin(t), 0, PI / 2, 24);
  const closeC2 = lineVector2D(P, Q, () => 0, t => t, 2, 0, 16);
  const closeC3 = lineVector2D(P, Q, t => t, () => 0, 0, 2, 16);
  const [fx, fy] = numGrad2D(f1, 0.8, 1.1);
  near('lin-14 ∇f1_x', fx, P(0.8, 1.1) + 1.1, 1e-5);
  near('lin-14 ∇f1_y', fy, Q(0.8, 1.1) - 1.6, 1e-5);
  near('lin-14 f1(0,2)-f1(2,0)', f1(0, 2) - f1(2, 0), 4);
  near('lin-14 doğrusal G parçası', linearG, 3 * PI, 1e-6);
  near('lin-14 doğrudan açık yay', directArc, 3 * PI + 4, 1e-5);
  near('lin-14 kapatıcı C2', closeC2, -6);
  near('lin-14 kapatıcı C3', closeC3, 2);
  near('lin-14 kapalı Green kontrolü', directArc + closeC2 + closeC3, 3 * PI, 1e-5);
  assertAnswerContains('lin-14', /3\\pi\s*\+\s*4/);
  // lin-14 followUp 4-way triage: (I) 2, (II) 27π, (III) -1/3, (IV) 2π
  const t1 = lineVector2D((x, y) => 2 * x * y, (x, y) => x * x, t => t ** 3 + 0.5 * t * (1 - t) * sin(4 * t), t => 2 * t * t, 0, 1, 24);
  const t2 = lineVector2D((x, y) => -y, (x, y) => 2 * x, t => 3 * cos(t), t => 3 * sin(t), 0, 2 * PI, 24);
  const t3 = lineVector2D((x, y) => y, (x, y) => -x, t => t, t => t * t, 0, 1, 16);
  const t4 = lineVector2D((x, y) => -y / (x * x + y * y), (x, y) => x / (x * x + y * y), t => 2 * cos(t), t => 3 * sin(t), 0, 2 * PI, 48);
  near('lin-14 followUp (I) FTLI', t1, 2, 1e-6);
  near('lin-14 followUp (II) Green', t2, 27 * PI, 1e-6);
  near('lin-14 followUp (III) Doğrudan', t3, -1 / 3, 1e-6);
  near('lin-14 followUp (IV) Genişletilmiş Green', t4, 2 * PI, 1e-6);
}

// ============================================================================
// 5c. 3. Dalga (15..21 · Sınav Provası) Bağımsız Sayısal & Analitik Doğrulama
// ============================================================================
// --- Modül 1: double-integrals (dbl-15 .. dbl-21) ---
{
  near('dbl-15 (dy dx)', gl2D((x, y) => x / (1 + x * y), 0, 1, 0, 1), 2 * log(2) - 1);
  near('dbl-15 (dx dy)', gl2D((y, x) => x / (1 + x * y), 0, 1, 0, 1), 2 * log(2) - 1);
  assertAnswerContains('dbl-15', /2\\ln 2 - 1/);
  near('dbl-15 followUp', gl2D((y, x) => y * cos(x * y), 0, PI / 2, 0, 1), 1);

  near('dbl-16 Tip I', gl2D((x, y) => x * y, 0, 2, x => x * x, x => 2 * x), 8 / 3);
  near('dbl-16 Tip II', gl2D((y, x) => x * y, 0, 4, y => y / 2, y => sqrt(y)), 8 / 3);
  assertAnswerContains('dbl-16', /\\frac\{8\}\{3\}/);
  near('dbl-16 followUp alan', gl2D(() => 1, 0, 2, x => x * x, x => 2 * x), 4 / 3);

  const want17 = 2 * (2 * sqrt(2) - 1) / 9;
  near('dbl-17 (sıra değişmiş)', gl2D((y, x) => sqrt(y ** 3 + 1), 0, 1, 0, y => y * y), want17);
  near('dbl-17 (orijinal sıra)', gl2D((x, y) => sqrt(y ** 3 + 1), 0, 1, x => sqrt(x), 1, 32, 16), want17, 1e-5);
  assertAnswerContains('dbl-17', /2\\sqrt\{2\} - 1/);
  near('dbl-17 followUp', gl2D((y, x) => 1 / (y ** 3 + 1), 0, 2, 0, y => y * y), (2 / 3) * log(3));

  near('dbl-18 hacim', gl2D((x, y) => 4 - x * x, 0, 2, 0, x => x), 4);
  near('dbl-18 taban alanı', gl2D(() => 1, 0, 2, 0, x => x), 2);
  assertAnswerContains('dbl-18', /V = 4.*z_\{\\text\{ort\}\} = 2/);
  near('dbl-18 followUp ortalama', gl2D((x, y) => x * y, 0, 2, 0, 2) / 4, 1);

  near('dbl-19 J(u,v)/(x,y)', numJacobian2D((x, y) => x - y, (x, y) => x + 2 * y, 0.3, 0.7), 3, 1e-6);
  // Paralelkenarı x-dilimleriyle doğrudan tara: köşeler (0,0), (4/3,-2/3), (7/3,1/3), (1,1)
  const lo19 = x => (x <= 4 / 3 ? -x / 2 : x - 2);
  const hi19 = x => (x <= 1 ? x : (3 - x) / 2);
  const f19 = (x, y) => (x + 2 * y) ** 2;
  const dir19 = gl2D(f19, 0, 1, lo19, hi19) + gl2D(f19, 1, 4 / 3, lo19, hi19) + gl2D(f19, 4 / 3, 7 / 3, lo19, hi19);
  near('dbl-19 (Kartezyen doğrudan)', dir19, 6, 1e-6);
  near('dbl-19 (uv)', gl2D((u, v) => v * v / 3, 0, 2, 0, 3), 6);
  assertAnswerContains('dbl-19', /= 6$/);
  near('dbl-19 followUp J', numJacobian2D((x, y) => 2 * x + y, (x, y) => x - 3 * y, 0.2, 0.9), -7, 1e-6);

  const want20 = (1 - cos(1)) / 12;
  near('dbl-20 (orijinal sıra)', gl2D((x, y) => x ** 3 * sin(y ** 3), 0, 1, x => x * x, 1), want20, 1e-6);
  near('dbl-20 (sıra değişmiş)', gl2D((y, x) => x ** 3 * sin(y ** 3), 0, 1, 0, y => sqrt(y), 32, 8), want20, 1e-6);
  assertAnswerContains('dbl-20', /\\frac\{1 - \\cos 1\}\{12\}/);
  near('dbl-20 followUp', gl2D((x, y) => exp(x ** 4), 0, 1, 0, x => x ** 3), (E - 1) / 4);

  const u21 = (x, y) => (x + y) ** 2 - (x - y) ** 2;
  const v21 = (x, y) => (x + y) * (x - y);
  near('dbl-21 J@(2,1)', numJacobian2D(u21, v21, 2, 1), -40, 1e-6);
  near('dbl-21 J@(0.5,-1.5)', numJacobian2D(u21, v21, 0.5, -1.5), -8 * (0.25 + 2.25), 1e-6);
  const s0 = 3, t0 = 1;
  const jST = numJacobian2D((s, t) => s * s - t * t, (s, t) => s * t, s0, t0);
  near('dbl-21 zincir kuralı', jST * numJacobian2D((x, y) => x + y, (x, y) => x - y, 2, 1), -40, 1e-6);
  assertAnswerContains('dbl-21', /-40/);
}

// --- Modül 2: polar-jacobian (plr-15 .. plr-21) ---
{
  near('plr-15 (kutupsal)', gl2D((t, r) => exp(-r * r) * r, 0, PI / 2, 0, 2), PI * (1 - exp(-4)) / 4);
  near('plr-15 (Kartezyen)', gl2D((x, y) => exp(-(x * x + y * y)), 0, 2, 0, x => sqrt(4 - x * x), 32, 16), PI * (1 - exp(-4)) / 4, 1e-5);
  assertAnswerContains('plr-15', /1 - e\^\{-4\}/);
  near('plr-15 followUp', gl2D((t, r) => r ** 3, 0, 2 * PI, 0, 1), PI / 2);

  near('plr-16 (kutupsal)', gl2D((t, r) => r * r * cos(t), -PI / 2, PI / 2, 0, t => 2 * cos(t)), PI);
  assertAnswerContains('plr-16', /= \\pi$/);

  const want17p = (4 * PI / 3) * (8 - 3 * sqrt(3));
  near('plr-17 (kutupsal)', gl2D((t, r) => 2 * sqrt(4 - r * r) * r, 0, 2 * PI, 0, 1), want17p);
  near('plr-17 (silindirik 3B)', gl3D((t, r) => r, 0, 2 * PI, 0, 1, (t, r) => -sqrt(4 - r * r), (t, r) => sqrt(4 - r * r)), want17p);
  assertAnswerContains('plr-17', /8 - 3\\sqrt\{3\}/);
  near('plr-17 followUp', gl1D(x => exp(-x * x), 0, 8, 32), sqrt(PI) / 2);

  const want18p = (E - 1 / E) / 4;
  near('plr-18 (uv)', gl2D((v, u) => exp(u / v) / 2, 0, 1, v => -v, v => v), want18p);
  near('plr-18 (Kartezyen)', gl2D((x, y) => exp((x - y) / (x + y)), 0, 1, 0, x => 1 - x, 32, 16), want18p, 1e-5);
  assertAnswerContains('plr-18', /\\frac\{e - e\^\{-1\}\}\{4\}/);

  near('plr-19 (eliptik)', gl2D((t, r) => 4 * r * r * cos(t) ** 2 * 6 * r, 0, 2 * PI, 0, 1), 6 * PI);
  near('plr-19 |J|', numJacobian2D((r, t) => 2 * r * cos(t), (r, t) => 3 * r * sin(t), 0.6, 1.1), 6 * 0.6, 1e-6);
  assertAnswerContains('plr-19', /6\\pi/);
  near('plr-19 followUp elips alanı', gl2D((t, r) => 10 * r, 0, 2 * PI, 0, 1), 10 * PI);

  near('plr-20 alan', gl2D((t, r) => r, PI / 6, 5 * PI / 6, 1, t => 2 * sin(t)), PI / 3 + sqrt(3) / 2);
  near('plr-20 kesişim', 2 * sin(PI / 6), 1);
  assertAnswerContains('plr-20', /\\frac\{\\pi\}\{3\} \+ \\frac\{\\sqrt\{3\}\}\{2\}/);

  const p21 = gl2D((t, r) => exp(-r * r / 2) * r / (2 * PI), 0, 2 * PI, 0, 1);
  near('plr-21 (a) kutupsal', p21, 1 - exp(-0.5));
  const phi = x => exp(-x * x / 2) / sqrt(2 * PI);
  near('plr-21 (a) Kartezyen', gl2D((x, y) => phi(x) * phi(y), -1, 1, x => -sqrt(1 - x * x), x => sqrt(1 - x * x), 32, 16), 1 - exp(-0.5), 1e-5);
  const R21 = sqrt(2 * log(2));
  near('plr-21 (b) medyan', gl2D((t, r) => exp(-r * r / 2) * r / (2 * PI), 0, 2 * PI, 0, R21), 0.5);
  assertAnswerContains('plr-21', /1 - e\^\{-1\/2\}.*\\sqrt\{2\\ln 2\}/);
}

// --- Modül 3: triple-integrals (trp-15 .. trp-21) ---
{
  near('trp-15', gl3D((x, y, z) => z, 0, 1, 0, x => x, 0, (x, y) => x + y), 7 / 24);
  assertAnswerContains('trp-15', /\\frac\{7\}\{24\}/);
  near('trp-15 followUp', gl3D(() => 1, 0, 1, 0, x => 1 - x, 0, (x, y) => 1 - x - y), 1 / 6);

  near('trp-16', gl3D((t, r) => r ** 3, 0, 2 * PI, 0, 2, 0, 3), 24 * PI);
  assertAnswerContains('trp-16', /24\\pi/);
  near('trp-16 followUp', gl3D((t, r) => r, 0, 2 * PI, 0, 2, 0, 3), 12 * PI);

  const Mxy17 = gl3D((t, p, r) => r * cos(p) * r * r * sin(p), 0, 2 * PI, 0, PI / 2, 0, 2);
  const V17 = gl3D((t, p, r) => r * r * sin(p), 0, 2 * PI, 0, PI / 2, 0, 2);
  near('trp-17 hacim', V17, 16 * PI / 3);
  near('trp-17 Mxy', Mxy17, 4 * PI);
  near('trp-17 z̄', Mxy17 / V17, 3 / 4);
  near('trp-17 Myz (simetri)', gl3D((t, p, r) => r * sin(p) * cos(t) * r * r * sin(p), 0, 2 * PI, 0, PI / 2, 0, 2), 0, 1e-9);
  assertAnswerContains('trp-17', /\\frac\{3\}\{4\}/);

  near('trp-18', gl3D((t, p, r) => r * cos(p) * r * r * sin(p), 0, PI / 2, 0, PI / 2, 1, 2), 15 * PI / 16);
  assertAnswerContains('trp-18', /\\frac\{15\\pi\}\{16\}/);
  near('trp-18 followUp', gl3D((t, p, r) => r ** 4 * sin(p), 0, 2 * PI, 0, PI, 0, 1), 4 * PI / 5);

  near('trp-19 (silindirik)', gl3D((t, r) => r ** 3, 0, 2 * PI, 0, 1, (t, r) => r, 1), PI / 10);
  near('trp-19 (küresel)', gl3D((t, p, r) => (r * sin(p)) ** 2 * r * r * sin(p), 0, 2 * PI, 0, PI / 4, 0, (t, p) => 1 / cos(p)), PI / 10, 1e-6);
  assertAnswerContains('trp-19', /\\frac\{\\pi\}\{10\}/);
  near('trp-19 followUp koni hacmi', gl3D((t, r) => r, 0, 2 * PI, 0, 1, (t, r) => r, 1), PI / 3);

  near('trp-20 (küresel)', gl3D((t, p, r) => r * r * sin(p), 0, 2 * PI, 0, PI / 4, 0, (t, p) => 4 * cos(p)), 8 * PI);
  // Silindirik doğrulama: koni z=r ile kürenin üst yüzü z=2+sqrt(4-r²) arası (r ≤ 2), r ≤ 2'de koni kürenin içinde
  near('trp-20 (silindirik)', gl3D((t, r) => r, 0, 2 * PI, 0, 2, (t, r) => r, (t, r) => 2 + sqrt(4 - r * r), 4, 32, 4), 8 * PI, 1e-5);
  assertAnswerContains('trp-20', /8\\pi/);
  near('trp-20 followUp tüm küre', gl3D((t, p, r) => r * r * sin(p), 0, 2 * PI, 0, PI / 2, 0, (t, p) => 4 * cos(p)), 32 * PI / 3);

  near('trp-21 (orijinal sıra)', gl3D(() => 1, 0, 1, x => sqrt(x), 1, 0, (x, y) => 1 - y, 32, 8, 4), 1 / 12, 1e-5);
  near('trp-21 (dx dy dz)', gl3D((z, y) => y * y, 0, 1, 0, z => 1 - z, 0, 1), 1 / 12);
  near('trp-21 (dz dx dy)', gl3D(() => 1, 0, 1, y => 0, y => y * y, 0, (y) => 1 - y), 1 / 12);
  assertAnswerContains('trp-21', /\\frac\{1\}\{12\}/);
}

// --- Modül 4: line-integrals (lin-15 .. lin-21) ---
{
  near('lin-15', lineScalar2D((x, y) => x + y, t => 3 * t, t => 4 * t, 0, 1), 35 / 2);
  assertAnswerContains('lin-15', /\\frac\{35\}\{2\}/);
  near('lin-15 followUp helis uzunluğu', gl1D(t => Math.hypot(-sin(t), cos(t), 1), 0, 2 * PI), 2 * PI * sqrt(2));

  const P16 = (x, y) => y, Q16 = (x, y) => x * x;
  near('lin-16', lineVector2D(P16, Q16, t => t, t => t * t, 0, 1), 5 / 6);
  near('lin-16 followUp ters yön', lineVector2D(P16, Q16, t => 1 - t, t => (1 - t) ** 2, 0, 1), -5 / 6);
  assertAnswerContains('lin-16', /\\frac\{5\}\{6\}/);

  const P17 = (x, y, z) => y * y + z * exp(x), Q17 = (x, y) => 2 * x * y, R17 = x => exp(x);
  const curl17 = numCurl3D(P17, Q17, R17, 0.4, -0.7, 1.3);
  curl17.forEach((c, i) => near(`lin-17 rot[${i}]`, c, 0, 1e-6));
  near('lin-17 doğrudan', lineVector3D(P17, Q17, R17, t => t * t, t => sin(PI * t / 2), t => t ** 3, 0, 1), 1 + E, 1e-6);
  const f17 = (x, y, z) => x * y * y + z * exp(x);
  const g17 = numGrad3D(f17, 0.4, -0.7, 1.3);
  near('lin-17 ∇f_x', g17[0], P17(0.4, -0.7, 1.3), 1e-5);
  assertAnswerContains('lin-17', /1 \+ e/);

  const P18 = (x, y) => 2 * x * cos(y) - y * y, Q18 = (x, y) => -x * x * sin(y) - 2 * x * y + 3;
  const f18 = (x, y) => x * x * cos(y) - x * y * y + 3 * y;
  const g18 = numGrad2D(f18, 0.9, 1.7);
  near('lin-18 ∇f_x', g18[0], P18(0.9, 1.7), 1e-6);
  near('lin-18 ∇f_y', g18[1], Q18(0.9, 1.7), 1e-6);
  near('lin-18 yol 1 (parabolik)', lineVector2D(P18, Q18, t => 2 * t, t => PI * t * t, 0, 1), 3 * PI - 2 * PI * PI - 4, 1e-6);
  near('lin-18 yol 2 (doğru)', lineVector2D(P18, Q18, t => 2 * t, t => PI * t, 0, 1), 3 * PI - 2 * PI * PI - 4, 1e-6);
  assertAnswerContains('lin-18', /3\\pi - 2\\pi\^2 - 4/);

  const P19 = (x, y) => x * y, Q19 = (x) => x * x;
  const c1 = lineVector2D(P19, Q19, t => t, t => 0, 0, 1);
  const c2 = lineVector2D(P19, Q19, t => 1, t => t, 0, 2);
  const c3 = lineVector2D(P19, Q19, t => t, t => 2 * t, 1, 0);
  near('lin-19 C2', c2, 2);
  near('lin-19 C3', c3, -4 / 3);
  near('lin-19 doğrudan toplam', c1 + c2 + c3, 2 / 3);
  near('lin-19 Green', gl2D(x => x, 0, 1, 0, x => 2 * x), 2 / 3);
  assertAnswerContains('lin-19', /\\frac\{2\}\{3\}/);
  near('lin-19 followUp alan', 0.5 * lineVector2D((x, y) => -y, x => x, t => 3 * cos(t), t => 3 * sin(t), 0, 2 * PI), 9 * PI);

  const sp20 = sqrt(2);
  const m20 = gl1D(t => t * sp20, 0, 2 * PI);
  near('lin-20 kütle', m20, 2 * sqrt(2) * PI * PI);
  near('lin-20 x̄', gl1D(t => cos(t) * t * sp20, 0, 2 * PI) / m20, 0, 1e-9);
  near('lin-20 ȳ', gl1D(t => sin(t) * t * sp20, 0, 2 * PI) / m20, -1 / PI);
  near('lin-20 z̄', gl1D(t => t * t * sp20, 0, 2 * PI) / m20, 4 * PI / 3);
  assertAnswerContains('lin-20', /-\\frac\{1\}\{\\pi\}.*\\frac\{4\\pi\}\{3\}/);
  near('lin-20 followUp', lineScalar2D((x, y) => x * x + y * y, t => 1 + cos(t), t => sin(t), 0, 2 * PI), 4 * PI);

  const P21 = (x, y) => 2 * y + sin(x * x), Q21 = (x, y) => 5 * x - exp(y * y);
  near('lin-21 doğrudan (saat yönü)', lineVector2D(P21, Q21, t => 2 * cos(t), t => -sin(t), 0, 2 * PI, 64), -6 * PI, 1e-6);
  near('lin-21 tuzak (saat yönü tersi)', lineVector2D(P21, Q21, t => 2 * cos(t), t => sin(t), 0, 2 * PI, 64), 6 * PI, 1e-6);
  assertAnswerContains('lin-21', /-6\\pi/);
  near('lin-21 followUp πab (a=2,b=1)', 0.5 * lineVector2D((x, y) => -y, x => x, t => 2 * cos(t), t => sin(t), 0, 2 * PI), 2 * PI);
}

console.log(
  `soru-ile-ogren-content: 4 modül, 84 ders, ${displayTexCount} display + ${inlineTexCount} satır içi KaTeX (${richFieldCount} metin alanı), ${mathChecks} sayısal/analitik matematik doğrulaması PASS`
);
