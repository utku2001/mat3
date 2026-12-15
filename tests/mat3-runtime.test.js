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
    'sinav-tahminleri.js', 'critical-summary.js', 'critical-formulas.js', 'integral-notes.js', 'app.js'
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
for (const route of ['#scope', '#hoca-cozumu', '#hoca-cozumu/universiteler', '#hoca-cozumu/ai', '#hoca-cozumu/defter-2', '#plan', '#youtube', '#notes', '#sources']) {
  a.go(route);
  assert.ok(a.elements.main.innerHTML.length > 200, `Boş sayfa: ${route}`);
}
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
