const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const katex = require('../vendor/katex/katex.min.js');

function boot(seed = {}, disabled = false) {
  const storage = { ...seed };
  const handlers = {};
  const windowHandlers = {};
  const elements = {};
  for (const id of ['main', 'nav', 'breadcrumb', 'toast', 'module-list']) {
    elements[id] = {
      innerHTML: '',
      textContent: '',
      classList: { add() {}, remove() {} },
      addEventListener(type, fn) { handlers[type] = fn; },
      focus() {},
      scrollIntoView() {},
      setAttribute() {},
      querySelector() { return null; },
      querySelectorAll() { return []; }
    };
  }
  const fakeCanvasCtx = {
    clearRect() {}, beginPath() {}, moveTo() {}, lineTo() {}, arc() {}, stroke() {}, fill() {},
    fillText() {}, save() {}, restore() {}, translate() {}, rotate() {}, setLineDash() {}, closePath() {},
    strokeStyle: '', fillStyle: '', lineWidth: 1, font: '', textAlign: ''
  };
  elements.main.querySelectorAll = sel => {
    if (sel === '[data-teacher-plot]') return [];
    if (sel === '[data-guide-check]') return [];
    if (sel === '[data-guide-check]:checked') return [];
    if (sel === '.guide-section') return [];
    return [];
  };
  const context = {
    window: {
      katex,
      addEventListener(type, fn) { windowHandlers[type] = fn; },
      scrollTo() {},
      confirm: () => true
    },
    document: {
      title: '',
      getElementById(id) { return elements[id] || null; },
      querySelector() { return { addEventListener() {} }; },
      querySelectorAll() { return []; }
    },
    location: { hash: '' },
    URL,
    console,
    setTimeout: () => 0,
    clearTimeout: () => 0,
    requestAnimationFrame: fn => fn(),
    localStorage: {
      getItem(k) { if (disabled) throw Error('blocked'); return storage[k] ?? null; },
      setItem(k, v) { if (disabled) throw Error('blocked'); storage[k] = v; }
    }
  };
  const files = [
    'content.js', 'notes.js', 'videos.js', 'polar-notes.js', 'math-format.js',
    'learning-guide.js', 'bologna-scope.js', 'study-scope.js', 'detailed-explanations.js',
    'mind-map.js', 'obsidian-content.js', 'mat3-extensions.js', 'mat3-integrals.js',
    'mat3-question-bank.js', 'youtube-guide.js', 'hoca-cozumu.js', 'universite-sorulari.js', 'ai-sorulari.js',
    'sinav-tahminleri.js', 'mat3-critical-summary.js', 'critical-summary.js', 'critical-formulas.js', 'integral-notes.js', 'app.js'
  ];
  for (const f of files) {
    vm.runInNewContext(fs.readFileSync(path.join(root, f), 'utf8'), context, { filename: f });
  }
  return {
    context, elements, storage, handlers, fakeCanvasCtx,
    go(hash) { context.location.hash = hash; windowHandlers.hashchange(); },
    click(b) { handlers.click({ target: { closest: () => b } }); },
    change(target) { handlers.change({ target }); }
  };
}

const a = boot({ 'mat1-progress-v1': 'preserve-mat1' });
const modules = a.context.window.MAT3_CONTENT.modules;
assert.equal(modules.length, 10);
assert.match(a.elements.main.innerHTML, /MAT2001/);
assert.ok(!a.elements.main.innerHTML.includes('>undefined<'));

// Tüm modüller ve zihin haritası dalları sorunsuz render edilmeli
for (const m of modules) {
  a.go('#module/' + m.id);
  assert.ok(a.elements.main.innerHTML.includes(m.title), `Modül yüklenemedi: ${m.id}`);
  assert.ok(!a.elements.main.innerHTML.includes('undefined'), `Modülde undefined var: ${m.id}`);
  a.go('#mindmap/' + m.id);
  assert.ok(a.elements.main.innerHTML.includes(a.context.window.MAT3_MIND_MAP[m.id].label), `Mindmap eksik: ${m.id}`);
  assert.ok(!a.elements.main.innerHTML.includes('>undefined<'), `Mindmap undefined: ${m.id}`);
}

// Kritik Özet: tüm modüller, tek modül filtresi, konu sayfasından bağlantı
a.go('#critical-summary');
for (const m of modules) assert.ok(a.elements.main.innerHTML.includes(`id="critical-${m.id}"`), `Kritik özet eksik: ${m.id}`);
assert.match(a.elements.main.innerHTML, /Sınavda kritik/);
assert.match(a.elements.main.innerHTML, /Örnek sınav sorusundan uyarlama/);
assert.equal((a.elements.main.innerHTML.match(/class="critical-sheet"/g) || []).length, modules.length, 'Her modülde formül hatırlatıcı olmalı');
assert.ok(!a.elements.main.innerHTML.includes('undefined'), 'Kritik özette undefined var');
assert.ok(!a.elements.main.innerHTML.includes('katex-error'), 'Kritik özette KaTeX hatası var');
assert.match(a.elements.nav.innerHTML, /aria-current="page"[^>]*>[\s\S]*?Kritik Özet/);
a.go('#critical-summary/line-integrals');
assert.ok(a.elements.main.innerHTML.includes('id="critical-line-integrals"'));
assert.ok(!a.elements.main.innerHTML.includes('id="critical-polar"'), 'Filtre tek modül göstermeli');
assert.ok(a.elements.main.innerHTML.includes('href="#module/line-integrals/4"'), 'Madde bölüm bağlantısı eksik');
a.go('#module/polar');
assert.ok(a.elements.main.innerHTML.includes('href="#critical-summary/polar"'), 'Konu sayfasında kritik özet bağlantısı eksik');

// Detaylı integral notu
a.go('#notes');
assert.ok(a.elements.main.innerHTML.includes('href="#notes/integral"'), 'Bilmen gerekenler sayfasında integral notu bağlantısı olmalı');
a.go('#notes/integral');
for (const ch of a.context.window.MAT3_INTEGRAL_NOTES.chapters) assert.ok(a.elements.main.innerHTML.includes(`id="integral-${ch.id}"`), `İntegral notu bölümü eksik: ${ch.id}`);
assert.match(a.elements.main.innerHTML, /Hangi yöntem\?/);
assert.ok(!a.elements.main.innerHTML.includes('undefined'), 'İntegral notunda undefined var');
assert.equal(a.elements.breadcrumb.textContent, 'Bilmen gerekenler');

// Arama kontrolü (yeni konular dâhil)
a.go('#topics');
a.handlers.input({ target: { id: 'module-search', value: 'Jakobiyen' } });
assert.match(a.elements['module-list'].innerHTML, /İki katlı/);
a.handlers.input({ target: { id: 'module-search', value: 'Green' } });
assert.match(a.elements['module-list'].innerHTML, /Eğrisel/);
a.handlers.input({ target: { id: 'module-search', value: '\u2620yok' } });
assert.match(a.elements['module-list'].innerHTML, /eşleşen konu bulunamadı/);

// Modül tamamlama ve soru yanıt/sıfırlama
const targetMod = modules.find(m => m.id === 'line-integrals');
const q = targetMod.questions[0];
const qk = `${targetMod.id}:${q.id}`;
a.go('#module/line-integrals');
a.click({ dataset: { complete: 'line-integrals' } });
assert.ok(JSON.parse(a.storage['mat3-progress-v1']).completed.includes('line-integrals'));

a.go('#questions/line-integrals');
a.click({ dataset: { difficulty: 'zor' } });
assert.match(a.elements.main.innerHTML, /diff-zor/);
assert.ok(!a.elements.main.innerHTML.includes('diff-kolay'));
a.click({ dataset: { difficulty: 'kolay' } });
assert.match(a.elements.main.innerHTML, /diff-kolay/);
assert.ok(!a.elements.main.innerHTML.includes('diff-zor'));
a.click({ dataset: { difficulty: 'all' } });
a.click({ dataset: { answer: qk, index: String(q.correctIndex) }, closest() { return null; } });
assert.equal(JSON.parse(a.storage['mat3-progress-v1']).answers[qk], q.correctIndex);
a.click({ dataset: { retry: qk } });
assert.equal(JSON.parse(a.storage['mat3-progress-v1']).answers[qk], undefined);

// Tüm diğer rotalar
for (const route of ['#scope', '#critical-summary', '#critical-summary/odak', '#critical-summary/partials', '#critical-summary/line-integrals', '#hoca-cozumu', '#hoca-cozumu/universiteler', '#hoca-cozumu/ai', '#hoca-cozumu/defter-2', '#hoca-cozumu/vize-2', '#hoca-cozumu/claude-tahmin', '#hoca-cozumu/claude-tahmin/2', '#plan', '#youtube', '#notes', '#sources']) {
  a.go(route);
  assert.ok(a.elements.main.innerHTML.length > 200, `Boş sayfa: ${route}`);
}
a.go('#critical-summary');
assert.match(a.elements.main.innerHTML, /Kısmi Türev, ln, Trigonometri ve İntegral Kritik Not Paketi/);
assert.match(a.elements.main.innerHTML, /Sorularda Çıkan Kalıplar/);
assert.ok(!a.elements.main.innerHTML.includes('>undefined<'));
a.go('#scope');
assert.match(a.elements.main.innerHTML, /Green teoremi/);
assert.match(a.elements.main.innerHTML, /#module\/double-integrals/);
a.go('#plan');
assert.match(a.elements.main.innerHTML, /2\. Aşama/);
assert.match(a.elements.main.innerHTML, /12 × 45–60 dk/);
a.go('#notes');
assert.match(a.elements.main.innerHTML, /Çok değişkenli ve çok katlı özet/);
assert.match(a.elements.main.innerHTML, /Green Teoremi/);
assert.match(a.elements.main.innerHTML, /katex-display/);
a.go('#youtube');
assert.match(a.elements.main.innerHTML, /Tüm Dönem Çalışma ve Video Rehberi/);
assert.match(a.elements.main.innerHTML, /14\. Eğrisel integraller/);
a.go('#hoca-cozumu/universiteler');
for (const gid of ['univ-double', 'univ-polar-jacobian', 'univ-triple', 'univ-line']) {
  assert.ok(a.elements.main.innerHTML.includes(`id="${gid}"`), `Üniversite grubu eksik: ${gid}`);
}
assert.match(a.elements.main.innerHTML, /56 çıkmış sınav ve çalışma sorusu/);
assert.match(a.elements.main.innerHTML, /diff-badge/);
a.go('#hoca-cozumu/vize-2');
{
  const html = a.elements.main.innerHTML;
  assert.match(html, /tahtada çözdüğü 12 soru/);
  assert.match(html, /aynı tarzda 30 örnek soru/);
  for (const gid of ['vize2-sira', 'vize2-alan', 'vize2-hacim', 'vize2-ortalama', 'vize2-bolge', 'vize2-kutupsal', 'vize2-jakobiyen', 'vize2-ekstremum']) {
    assert.ok(html.includes(`id="${gid}"`), `Vize 2 konu grubu eksik: ${gid}`);
  }
  assert.ok(html.indexOf('id="vize2-sira"') < html.indexOf('vize2-ln3') && html.indexOf('vize2-ln3') < html.indexOf('id="vize2-alan"'), 'e^(x²) sorusu sıra değiştirme grubunda olmalı');
  assert.ok(html.indexOf('Yarım diskte kutupsal') > html.indexOf('id="vize2-kutupsal"'), 'Defter 2 kutupsal sorusu kutupsal grupta olmalı');
  assert.match(html, /11 Aralık tahtası \(Defter 2\)/);
  assert.match(html, /12\. hafta tahtası/);
  assert.equal((html.match(/class="topic-chip"/g) || []).length, 42, 'Her Vize 2 sorusunda konu etiketi olmalı');
  for (const id of ['ai2-s1', 'ai2-a4', 'ai2-h4', 'ai2-sin']) assert.ok(html.includes(`data-teacher-plot="${id}"`), `AI soru çizimi eksik: ${id}`);
  assert.match(html, /Konu: İntegrasyon sırasını değiştirme/);
  assert.match(html, /Konu: Ekstremum ve uzaklık/);
  assert.ok(html.includes('data-teacher-plot="t2-q1"') && html.includes('Sıra değiştirme: 1 / ln x integrali'), 'Tahminden çıkarılan sorular Vize 2 sıra grubunda olmalı');
  assert.equal((html.match(/class="lesson-section teacher-problem"/g) || []).length, 42, 'Vize 2 sayfasında 42 soru olmalı');
  assert.ok(!html.includes('>Defter soruları 2<'), 'Ayrı Defter soruları 2 sekmesi kalkmalı');
}
a.go('#hoca-cozumu/claude-tahmin');
{
  const html = a.elements.main.innerHTML;
  assert.match(html, /Claude sınav tahmini/);
  assert.match(html, /4 soru · 60 dakika · 100 puan/);
  assert.match(html, /kutupsal koordinatların bu sınavda çıkmayacağını/);
  assert.equal((html.match(/<li><div class="claude-exam-meta">/g) || []).length, 4, 'Sınav kâğıdında 4 soru olmalı');
  assert.equal((html.match(/class="lesson-section teacher-problem"/g) || []).length, 4, '4 çözüm kartı olmalı');
  for (const t of ['Ekstremum ve uzaklık', 'Alan', 'Hacim', 'Ortalama değer']) assert.ok(html.includes(`Konu: ${t}`), `Tahminde konu eksik: ${t}`);
  assert.ok(!html.includes('Konu: İntegrasyon sırasını değiştirme'), 'Tahmin 1 sıra değiştirme sorusu içermemeli');
  assert.match(html, /koniye en kısa uzaklığı/);
  for (const polar of ['ai2-disk', 'ai2-a4', 'ai2-a5']) assert.ok(!html.includes(polar), `Tahminde kutupsal çizim olmamalı: ${polar}`);
  assert.ok(!html.includes('>undefined<'));
}
a.go('#hoca-cozumu/claude-tahmin/2');
{
  const html = a.elements.main.innerHTML;
  assert.match(html, /Claude sınav tahmini · Tahmin 2/);
  assert.match(html, /4 soru · 60 dakika · 100 puan/);
  assert.match(html, /integrasyon sırasını değiştirme de çıkmayabilir/);
  assert.ok(!html.includes('Jakobiyen) de büyük ihtimalle çıkmayacak'), 'Jakobiyen uyarısı geri alınmalı');
  assert.ok(!html.includes('u–v değişken dönüşümü (Jakobiyen) ya da'), 'Tahmin artık Jakobiyen sorusu önermemeli');
  assert.equal((html.match(/<li><div class="claude-exam-meta">/g) || []).length, 4);
  for (const id of ['t2-q2', 't2-q3', 't2-q4']) assert.ok(html.includes(`data-teacher-plot="${id}"`), `Tahmin 2 çizimi eksik: ${id}`);
  assert.ok(html.includes('href="#hoca-cozumu/claude-tahmin/2" aria-current="page"'), 'Tahmin 2 seçili görünmeli');
  assert.ok(!html.includes('ct-q2'), 'Tahmin 2 sayfası Tahmin 1 sorularını göstermemeli');
  assert.ok(!html.includes('Konu: İntegrasyon sırasını değiştirme'), 'Tahmin 2 sıra değiştirme sorusu içermemeli');
  assert.match(html, /Kritik noktaları bulma ve sınıflandırma/);
}
a.go('#hoca-cozumu/claude-tahmin');
assert.match(a.elements.main.innerHTML, /Tahmin 2 →/);
a.go('#hoca-cozumu/vize-2');
assert.match(a.elements.main.innerHTML, /kutupsal koordinatların 2\. vizede çıkmayacağını/);
assert.match(a.elements.main.innerHTML, /Son duyuma göre 2\. vizede çıkmayabilir \(kesin değil\)/);
assert.ok(!a.elements.main.innerHTML.includes('Büyük ihtimalle 2. vizede çıkmayacak; bu grup final için'), 'Jakobiyen grubu notu geri alınmalı');
a.go('#hoca-cozumu');
assert.ok(!a.elements.main.innerHTML.includes('vize2-ln3'), 'Vize 2 soruları defter sekmesine karışmamalı');
a.go('#hoca-cozumu/defter-2');
assert.match(a.elements.main.innerHTML, /id="vize2-kutupsal"/, 'Eski defter-2 adresi birleşik Vize 2 sayfasını açmalı');
a.go('#hoca-cozumu/ai');
assert.match(a.elements.main.innerHTML, /id="sinav-vize2-final"/);
assert.match(a.elements.main.innerHTML, /id="benzer-sorular"/);
assert.match(a.elements.main.innerHTML, /TAHMİN 24/);
assert.ok(!a.elements.main.innerHTML.includes('>undefined<'));

// Sıfırlama ve MAT1 izolasyonu
a.go('#sources');
a.click({ id: 'reset-all', dataset: {} });
assert.deepEqual(JSON.parse(a.storage['mat3-progress-v1']).completed, []);
assert.equal(a.storage['mat1-progress-v1'], 'preserve-mat1');

// Bozuk veya engelli storage
const bad = boot({ 'mat3-progress-v1': '{broken' });
assert.match(bad.elements.main.innerHTML, /MAT2001/);
const blocked = boot({}, true);
blocked.go('#module/polar');
blocked.click({ dataset: { complete: 'polar' } });
assert.match(blocked.elements.toast.textContent, /izin vermedi/);

console.log('MAT3 runtime: all 10 modules, mindmap, search, quiz, scope, plan, notes, reset and MAT1 isolation: OK');
