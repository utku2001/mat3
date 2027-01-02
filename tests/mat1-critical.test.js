const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');

const root = path.resolve(__dirname, '..');
const mat1Dir = path.join(root, 'mat1');
const katex = require('../vendor/katex/katex.min.js');

const html = fs.readFileSync(path.join(mat1Dir, 'index.html'), 'utf8');
const scripts = [...html.matchAll(/<script defer src="([^"]+)"/g)]
  .map(m => m[1])
  .filter(f => !f.includes('katex') && f !== 'app.js');

for (const req of ['critical-summary-first.js', 'critical-summary-later.js', 'critical-formulas.js', 'critical-student-notes.js']) {
  assert.ok(scripts.includes(req), `mat1/index.html ${req} dosyasını yüklemeli`);
}

const context = { window: { katex }, console, URL };
for (const file of scripts) {
  vm.runInNewContext(fs.readFileSync(path.join(mat1Dir, file), 'utf8'), context, { filename: file });
}

const modules = context.window.MAT1_CONTENT.modules;
const laterNotes = context.window.MAT1_CRITICAL_LATER;
const sheets = context.window.MAT1_CRITICAL_FORMULAS;
const laterIds = ['transcendentals', 'lhopital-extrema', 'curve-analysis'];

assert.ok(Array.isArray(laterNotes), 'MAT1_CRITICAL_LATER yüklenmeli');
assert.deepEqual(Array.from(laterNotes, n => n.id), laterIds, '2. vize ve final için 3 modül sırayla bulunmalı');
assert.ok(sheets && typeof sheets === 'object', 'MAT1_CRITICAL_FORMULAS yüklenmeli');
assert.deepEqual([...Object.keys(sheets)], laterIds, 'MAT1_CRITICAL_FORMULAS tam olarak 2. vize ve final 3 modülünü içermeli');

const renderTex = tex => katex.renderToString(tex, { displayMode: true, throwOnError: true, strict: 'ignore', trust: false });
const plain = (label, text) => {
  assert.ok(typeof text === 'string' && text.trim().length > 0, `${label} boş olmamalı`);
  assert.ok(!/\$|\\[a-zA-Z]/.test(text), `${label} düz metin olmalı (LaTeX yok): ${text}`);
};

let totalPoints = 0;
let totalFormulas = 0;
let katexCount = 0;

for (const note of laterNotes) {
  const mod = modules.find(m => m.id === note.id);
  assert.ok(mod, `Modül bulunamadı: ${note.id}`);
  plain(`${note.id}.takeaway`, note.takeaway);
  plain(`${note.id}.trap`, note.trap);
  assert.equal(note.points.length, mod.sections.length, `${note.id}: her bölüm için bir madde olmalı`);

  note.points.forEach((pt, i) => {
    assert.equal(pt.section, i, `${note.id}: madde ${i} kendi bölümüne bağlanmalı`);
    plain(`${note.id}.p${i}.title`, pt.title);
    plain(`${note.id}.p${i}.body`, pt.body);
    plain(`${note.id}.p${i}.example`, pt.example);
    assert.ok(pt.formula && pt.formula.trim(), `${note.id}.p${i}.formula eksik`);
    renderTex(pt.formula);
    katexCount++;
    assert.ok(pt.exampleFormula && pt.exampleFormula.trim(), `${note.id}.p${i}.exampleFormula eksik`);
    renderTex(pt.exampleFormula);
    katexCount++;
  });

  const criticalCount = note.points.filter(p => p.examCritical).length;
  assert.ok(criticalCount >= 1 && criticalCount <= 3, `${note.id}: 1–3 "sınavda kritik" madde olmalı (${criticalCount})`);
  totalPoints += note.points.length;

  const items = sheets[note.id];
  assert.ok(Array.isArray(items) && items.length >= 20, `${note.id}: en az 20 formül kartı olmalı (${items?.length})`);
  let prev = -1;
  const covered = new Set();
  items.forEach((item, i) => {
    assert.ok(Number.isInteger(item.s) && item.s >= 0 && item.s < mod.sections.length, `${note.id}.f${i}: geçerli bölüm indeksi`);
    assert.ok(item.s >= prev, `${note.id}.f${i}: formüller bölüm sırasına göre olmalı`);
    prev = item.s;
    covered.add(item.s);
    plain(`${note.id}.f${i}.l`, item.l);
    if (item.n !== undefined) plain(`${note.id}.f${i}.n`, item.n);
    renderTex(item.f);
    katexCount++;
  });
  assert.equal(covered.size, mod.sections.length, `${note.id}: tüm bölümler formül hatırlatıcıda kapsanmalı`);
  totalFormulas += items.length;
}

// DOM simülasyonu: #critical-summary, #critical-summary/vize2-final ve her 3 modül
const elements = {};
const winHandlers = {};
for (const id of ['main', 'nav', 'breadcrumb', 'toast', 'module-list']) {
  elements[id] = {
    innerHTML: '', textContent: '',
    classList: { add() {}, remove() {} },
    addEventListener() {},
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
for (const file of [...scripts, 'app.js']) {
  vm.runInNewContext(fs.readFileSync(path.join(mat1Dir, file), 'utf8'), runCtx, { filename: file });
}
const go = h => { runCtx.location.hash = h; winHandlers.hashchange(); };

go('#critical-summary/vize2-final');
for (const id of laterIds) {
  assert.ok(elements.main.innerHTML.includes(`id="critical-${id}"`), `vize2-final görünümünde eksik modül: ${id}`);
}
assert.ok(!elements.main.innerHTML.includes('id="critical-numbers"'), 'vize2-final görünümünde 1. vize modülü olmamalı');
assert.ok(elements.main.innerHTML.includes('Formül hatırlatıcı'), 'Formül hatırlatıcı görünmeli');
assert.ok(elements.main.innerHTML.includes('Hızlı örnek'), 'Hızlı örnek görünmeli');
assert.ok(elements.main.innerHTML.includes('Sınavda kritik'), 'Sınavda kritik etiketi görünmeli');
assert.ok(!elements.main.innerHTML.includes('undefined'), 'Kritik özette undefined var');
assert.ok(!elements.main.innerHTML.includes('katex-error'), 'Kritik özette KaTeX hatası var');

for (const id of laterIds) {
  go('#critical-summary/' + id);
  assert.ok(elements.main.innerHTML.includes(`id="critical-${id}"`), `Tek modül görünümünde eksik: ${id}`);
  assert.ok(elements.main.innerHTML.includes('Formül hatırlatıcı'), `Formül hatırlatıcı eksik: ${id}`);
  assert.ok(!elements.main.innerHTML.includes('undefined'), `undefined var: ${id}`);
  assert.ok(!elements.main.innerHTML.includes('katex-error'), `katex-error var: ${id}`);
}

console.log(`mat1-critical: ${laterNotes.length} modül (2. Vize & Final), ${totalPoints} madde, ${totalFormulas} hatırlatıcı formül, ${katexCount} KaTeX, DOM doğrulandı`);
