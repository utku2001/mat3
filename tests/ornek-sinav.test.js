const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const katex = require('../vendor/katex/katex.min.js');

const SUITES = {
  MAT1: {dir: 'mat1', global: 'MAT1_ORNEK_SINAV', total: 115, exams: {'1. Vize': 59, '2. Vize': 38, 'Final': 18},
    files: ['mat1/data.js', 'mat1/content.js', 'mat1/youtube-guide.js', 'mat1/ornek-sinav-sorulari.js', 'ornek-sinav-view.js', 'mat1/app.js'], store: 'mat1-progress-v1'},
  MAT3: {dir: '.', global: 'MAT3_ORNEK_SINAV', total: 60, exams: {'1. Vize': 30, '2. Vize': 17, 'Final': 13},
    files: ['content.js', 'notes.js', 'videos.js', 'polar-notes.js', 'math-format.js', 'learning-guide.js', 'bologna-scope.js', 'study-scope.js', 'detailed-explanations.js', 'mind-map.js', 'obsidian-content.js', 'mat3-extensions.js', 'mat3-integrals.js', 'mat3-question-bank.js', 'youtube-guide.js', 'hoca-cozumu.js', 'universite-sorulari.js', 'ai-sorulari.js', 'sinav-tahminleri.js', 'ornek-sinav-sorulari.js', 'ornek-sinav-view.js', 'app.js'], store: 'mat3-progress-v1'}
};

function boot(suite, seed = {}) {
  const storage = {...seed}, handlers = {}, windowHandlers = {}, elements = {};
  for (const id of ['main', 'nav', 'breadcrumb', 'toast', 'module-list']) {
    elements[id] = {innerHTML: '', textContent: '', classList: {add() {}, remove() {}}, addEventListener(t, fn) { handlers[t] = fn; }, focus() {}, scrollIntoView() {}, setAttribute() {}, querySelector() { return null; }, querySelectorAll() { return []; }};
  }
  const context = {
    window: {katex, addEventListener(t, fn) { windowHandlers[t] = fn; }, scrollTo() {}, confirm: () => true, scrollY: 0},
    document: {title: '', getElementById(id) { return elements[id] || null; }, querySelector() { return {addEventListener() {}}; }, querySelectorAll() { return []; }},
    location: {hash: ''}, URL, console, setTimeout: () => 0, clearTimeout: () => 0, requestAnimationFrame: fn => fn(),
    localStorage: {getItem(k) { return storage[k] ?? null; }, setItem(k, v) { storage[k] = v; }}
  };
  if (suite === SUITES.MAT1) context.window.MAT3_MATH = undefined;
  const list = suite === SUITES.MAT1 ? ['math-format.js', ...suite.files] : suite.files;
  for (const f of list) vm.runInNewContext(fs.readFileSync(path.join(root, f), 'utf8'), context, {filename: f});
  return {context, elements, storage, handlers, go(h) { context.location.hash = h; windowHandlers.hashchange(); }, click(d) { handlers.click({target: {closest: () => ({dataset: d})}}); }};
}

const notice = 'Diğer üniversitelerin sınavlarından seçildi; YTÜ çıkmış sorusu değildir. “YTÜ · Ders içi örnek” etiketliler hocanın derste çözdüğü örneklerdir. Sınav kapsamı için hocanın duyurusu esastır.';
const count = html => (html.match(/class="os-question"/g) || []).length;

for (const [name, s] of Object.entries(SUITES)) {
  const sentinel = `keep-${name}`;
  const a = boot(s, {'mat1-progress-v1': sentinel, 'mat3-progress-v1': sentinel});
  const data = a.context.window[s.global];
  // Veri bütünlüğü
  assert.equal(data.questions.length, s.total, `${name} soru sayısı`);
  for (const [exam, n] of Object.entries(s.exams)) assert.equal(data.questions.filter(q => q.exam === exam).length, n, `${name} ${exam}`);
  const ids = new Set();
  for (const q of data.questions) {
    assert.ok(!ids.has(q.id), `tekrarlanan id ${q.id}`); ids.add(q.id);
    assert.ok(['Kolay', 'Orta', 'Zor'].includes(q.difficulty), q.id);
    assert.ok(['Türkiye', 'Yabancı', 'YTÜ'].includes(q.origin) && q.kind, q.id);
    if (q.origin === 'YTÜ') assert.equal(q.source.url, null, q.id);
    else assert.match(q.source.url, /^https?:\/\//, q.id);
    assert.ok(q.prompt && q.steps.length && q.answer && q.module && q.topic, `${q.id} eksik alan`);
  }
  assert.ok(data.questions.some(q => /#page=\d+/.test(q.source.url)), 'sayfa bağlantısı korunmalı');

  // Görünüm
  a.go('#ornek-sinav');
  let html = a.elements.main.innerHTML;
  assert.ok(html.includes(notice), `${name} uyarı metni`);
  assert.equal(count(html), s.total);
  assert.ok(html.includes('target="_blank" rel="noopener noreferrer"'));
  assert.ok(html.includes('<details class="os-solution">'));
  assert.ok(!html.includes('undefined'));
  assert.ok(/class="nav-link active"[^>]*href="#ornek-sinav"|href="#ornek-sinav"[^>]*aria-current/.test(a.elements.nav.innerHTML), 'nav bağlantısı');
  assert.match(a.elements.breadcrumb.textContent, /Örnek sınav soruları/);
  assert.ok(html.includes('katex'), 'matematik KaTeX ile işlenmeli');

  // Sınav filtresi (tıklama + hash)
  for (const [exam, n] of Object.entries(s.exams)) {
    a.click({osExam: exam});
    html = a.elements.main.innerHTML;
    assert.equal(count(html), n, `${name} filtre ${exam}`);
    assert.ok(html.includes(`${n} soru gösteriliyor`));
  }
  a.click({osExam: 'all'}); assert.equal(count(a.elements.main.innerHTML), s.total);
  a.go('#ornek-sinav/v2'); assert.equal(count(a.elements.main.innerHTML), s.exams['2. Vize']);
  a.go('#ornek-sinav/final'); assert.equal(count(a.elements.main.innerHTML), s.exams.Final);
  a.click({osExam: 'all'});

  // Zorluk ve modül filtresi
  for (const d of ['Kolay', 'Orta', 'Zor']) {
    a.click({osDiff: d});
    assert.equal(count(a.elements.main.innerHTML), data.questions.filter(q => q.difficulty === d).length, `${name} ${d}`);
  }
  a.click({osDiff: 'all'});
  const mod = data.modules[0];
  a.click({osModule: mod.id});
  assert.equal(count(a.elements.main.innerHTML), data.questions.filter(q => q.moduleId === mod.id).length);
  a.click({osExam: 'Final'});  // modül bu sınavda yoksa tümüne dönmeli
  assert.equal(count(a.elements.main.innerHTML), data.questions.filter(q => q.exam === 'Final' && (q.moduleId === mod.id || !data.questions.some(x => x.exam === 'Final' && x.moduleId === mod.id))).length);
  a.click({osExam: 'all'}); a.click({osModule: 'all'});
  a.click({osExam: '2. Vize'}); a.click({osDiff: 'Zor'});
  assert.equal(count(a.elements.main.innerHTML), data.questions.filter(q => q.exam === '2. Vize' && q.difficulty === 'Zor').length);
  a.click({osExam: 'all'}); a.click({osDiff: 'all'});

  // Mevcut ilerleme anahtarlarına dokunulmaz; diğer sayfalar bozulmaz
  assert.equal(a.storage['mat1-progress-v1'], sentinel); assert.equal(a.storage['mat3-progress-v1'], sentinel);
  a.go('#questions'); assert.ok(!a.elements.main.innerHTML.includes('os-question'));
  a.go('#ornek-sinav'); assert.equal(count(a.elements.main.innerHTML), s.total);
}
console.log('Örnek sınav soruları: 115 MAT1 / 53 MAT3, sınav-modül-zorluk filtreleri, uyarı, nav ve depolama izolasyonu: OK');
