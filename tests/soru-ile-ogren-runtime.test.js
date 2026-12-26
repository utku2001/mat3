const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const katex = require('../vendor/katex/katex.min.js');

const indexHtml = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const allDeferredScripts = [...indexHtml.matchAll(/<script\s+defer\s+src="([^"]+)"><\/script>/g)].map(m => m[1]);
const appScripts = allDeferredScripts.filter(src => src !== 'vendor/katex/katex.min.js');
const sioDataFiles = [
  'soru-ile-ogren-double.js',
  'soru-ile-ogren-polar.js',
  'soru-ile-ogren-triple.js',
  'soru-ile-ogren-line.js'
];
const sioAllFiles = [...sioDataFiles, 'soru-ile-ogren.js'];

// 1. index.html wiring check
assert.ok(indexHtml.includes('<link rel="stylesheet" href="soru-ile-ogren.css">'), 'index.html must load soru-ile-ogren.css');
for (const f of sioAllFiles) {
  assert.ok(appScripts.includes(f), `index.html must include ${f}`);
  assert.ok(appScripts.indexOf(f) < appScripts.indexOf('app.js'), `${f} must load before app.js`);
}

// 2. Minimal VM-load safety (NO document, NO localStorage, NO location) + order-independence
for (const order of [sioDataFiles, [...sioDataFiles].reverse()]) {
  const minCtx = { window: { katex }, console, URL };
  for (const f of [...order, 'soru-ile-ogren.js']) {
    vm.runInNewContext(fs.readFileSync(path.join(root, f), 'utf8'), minCtx, { filename: f });
  }
  assert.equal(Object.keys(minCtx.window.MAT3_SORU_ILE_OGREN.modules).length, 4);
  assert.equal(minCtx.window.MAT3_SORU_ILE_OGREN.items.length, 84);
  assert.equal(minCtx.window.MAT3_SORU_ILE_OGREN_VIEW.STORAGE_KEY, 'mat3-soru-ogren-v1');
}

function boot(seed = {}, options = {}) {
  const {
    disabled = false,
    confirmResult = true,
    reducedMotion = false,
    includeSio = true
  } = options;
  const storage = { ...seed };
  const handlers = {};
  const windowHandlers = {};
  const elements = {};
  const scrollCalls = [];
  const focusCalls = [];
  const scrollIntoViewCalls = [];

  for (const id of ['main', 'nav', 'breadcrumb', 'toast', 'module-list']) {
    elements[id] = {
      innerHTML: '',
      textContent: '',
      classList: { add() {}, remove() {} },
      addEventListener(type, fn) { handlers[type] = fn; },
      focus() {},
      scrollIntoView(opts) { scrollIntoViewCalls.push({ id, opts }); },
      setAttribute() {},
      querySelector() { return null; },
      querySelectorAll() { return []; }
    };
  }

  let confirmValue = confirmResult;
  const context = {
    window: {
      katex,
      scrollY: 0,
      addEventListener(type, fn) { windowHandlers[type] = fn; },
      scrollTo(opts) { scrollCalls.push(opts); },
      confirm() { return typeof confirmValue === 'function' ? confirmValue() : confirmValue; },
      matchMedia(query) {
        return { matches: query.includes('prefers-reduced-motion') ? reducedMotion : false };
      }
    },
    document: {
      title: '',
      getElementById(id) {
        if (elements[id]) return elements[id];
        if (elements.main.innerHTML.includes(`id="${id}"`)) {
          return {
            id,
            scrollIntoView(opts) { scrollIntoViewCalls.push({ id, opts }); },
            querySelector(sel) {
              if (sel === 'h2') {
                return {
                  setAttribute() {},
                  focus(opts) { focusCalls.push({ id, opts }); }
                };
              }
              return null;
            }
          };
        }
        return null;
      },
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
      getItem(k) { if (disabled) throw new Error('blocked'); return Object.prototype.hasOwnProperty.call(storage, k) ? storage[k] : null; },
      setItem(k, v) { if (disabled) throw new Error('blocked'); storage[k] = String(v); }
    }
  };

  const files = includeSio ? appScripts : appScripts.filter(f => !sioAllFiles.includes(f));
  for (const f of files) {
    vm.runInNewContext(fs.readFileSync(path.join(root, f), 'utf8'), context, { filename: f });
  }

  return {
    context,
    elements,
    storage,
    handlers,
    scrollCalls,
    focusCalls,
    scrollIntoViewCalls,
    setConfirm(val) { confirmValue = val; },
    go(hash) { context.location.hash = hash; windowHandlers.hashchange(); },
    click(dataset, id = '') { handlers.click({ target: { closest: () => ({ id, dataset }) } }); }
  };
}

const countRoadmapItems = html => (html.match(/class="sio-road-item/g) || []).length;
const countSeriesDividers = html => (html.match(/<li class="sio-road-series\b[^"]*" role="presentation">/g) || []).length;
const countCoreDividers = html => (html.match(/Temel Seri \(1–7\)/g) || []).length;
const countDeepDividers = html => (html.match(/Derinleştirme Serisi \(8–14\)/g) || []).length;
const countExamDividers = html => (html.match(/Sınav Provası Serisi \(15–21\)/g) || []).length;
const countAriaCurrentTrue = html => (html.match(/aria-current="true"/g) || []).length;
const countStepCards = html => (html.match(/class="sio-step-card"/g) || []).length;

function extractMediaBlock(css, query) {
  const start = css.indexOf(query);
  assert.notEqual(start, -1, `Missing CSS media block: ${query}`);
  const openIdx = css.indexOf('{', start);
  assert.notEqual(openIdx, -1, `Malformed CSS media block: ${query}`);
  let depth = 0;
  for (let i = openIdx; i < css.length; i++) {
    if (css[i] === '{') depth++;
    else if (css[i] === '}') {
      depth--;
      if (depth === 0) return css.slice(openIdx + 1, i);
    }
  }
  assert.fail(`Unclosed CSS media block: ${query}`);
}

// 3. Graceful degradation when soru-ile-ogren*.js scripts are omitted
{
  const bare = boot({ 'mat1-progress-v1': 'keep-mat1' }, { includeSio: false });
  assert.ok(!bare.elements.main.innerHTML.includes('sio-dash-callout'), 'Dashboard callout should hide when SIO data is missing');
  bare.go('#module/double-integrals');
  assert.ok(!bare.elements.main.innerHTML.includes('sio-module-cta'), 'Module CTA should hide when SIO data is missing');
  bare.go('#soru-ile-ogren');
  assert.match(bare.elements.main.innerHTML, /Soru ile Öğren yüklenemedi/);
  bare.go('#sources');
  bare.click({}, 'reset-all');
  assert.equal(bare.storage['mat1-progress-v1'], 'keep-mat1');
}

// 4. Full boot with isolated progress sentinels
const MAT3_SENTINEL = JSON.stringify({ completed: ['polar'], answers: { 'polar:q1': 0 }, guideChecks: ['intro-0'] });
const MAT1_SENTINEL = 'preserve-mat1-progress';
const a = boot({
  'mat3-progress-v1': MAT3_SENTINEL,
  'mat1-progress-v1': MAT1_SENTINEL
});
const sioData = a.context.window.MAT3_SORU_ILE_OGREN;
const mat3Modules = a.context.window.MAT3_CONTENT.modules;

// Dashboard callout & pre-existing defter-2 regression check
assert.ok(a.elements.main.innerHTML.includes('class="sio-dash-callout"'), 'Dashboard must show SIO callout');
assert.ok(a.elements.main.innerHTML.includes('href="#soru-ile-ogren"'));
assert.ok(a.elements.main.innerHTML.includes('84 rehberli problem'), 'Dashboard callout must report 84 rehberli problem');
a.go('#hoca-cozumu/defter-2');
assert.match(a.elements.main.innerHTML, /11 Aralık tahtası \(Defter 2\)/, 'Old #hoca-cozumu/defter-2 link must still show the 11 Aralık board questions (merged into Vize 2)');

// 5. Module-page CTA appears ONLY on Weeks 9-15 modules, NOT on Weeks 1-7 modules
const weeks9to15 = ['double-integrals', 'polar-jacobian', 'triple-integrals', 'line-integrals'];
const weeks1to7 = ['polar', 'vectors', 'limits', 'partials', 'gradient', 'extrema'];
for (const modId of weeks9to15) {
  a.go(`#module/${modId}`);
  const html = a.elements.main.innerHTML;
  assert.ok(html.includes('class="sio-module-cta"'), `CTA missing on Weeks 9-15 module: ${modId}`);
  assert.ok(html.includes('Bu konuyu soru çözerek öğren'), `CTA text missing on ${modId}`);
  assert.ok(html.includes(`href="#soru-ile-ogren/${modId}"`), `CTA href wrong on ${modId}`);
}
for (const modId of weeks1to7) {
  a.go(`#module/${modId}`);
  const html = a.elements.main.innerHTML;
  assert.ok(!html.includes('class="sio-module-cta"'), `CTA must NOT appear on Weeks 1-7 module: ${modId}`);
  assert.ok(!html.includes('Bu konuyu soru çözerek öğren'), `CTA text must NOT appear on ${modId}`);
}

// 6. Navigation, routing & series dividers: #soru-ile-ogren, module routes, Wave-1 & Wave-2 deep links, invalid hashes
a.go('#soru-ile-ogren');
{
  const html = a.elements.main.innerHTML;
  assert.equal(a.elements.breadcrumb.textContent, 'Soru ile Öğren');
  assert.match(a.context.document.title, /Soru ile Öğren · mat3/);
  assert.match(a.elements.nav.innerHTML, /href="#soru-ile-ogren"[^>]*aria-current="page"/);
  assert.equal(countRoadmapItems(html), 84, 'Default view must list all 84 lessons');
  assert.equal(countSeriesDividers(html), 12, 'All-modules view must render 12 series dividers (3 per module)');
  assert.equal(countCoreDividers(html), 4, 'All-modules view must render 4 Temel Seri (1–7) dividers');
  assert.equal(countDeepDividers(html), 4, 'All-modules view must render 4 Derinleştirme Serisi (8–14) dividers');
  assert.equal(countExamDividers(html), 4, 'All-modules view must render 4 Sınav Provası Serisi (15–21) dividers');
  assert.equal(countAriaCurrentTrue(html), 1, 'Exactly one roadmap item should have aria-current="true"');
  assert.ok(html.includes('id="sio-dbl-01"'), 'Default active lesson should be dbl-01');
  assert.ok(html.includes('0<small>/ 84</small>'), 'Stats must display 0 / 56');
  assert.equal((html.match(/0\/21 tamamlandı/g) || []).length, 4, 'All 4 module cards must show 0/21 tamamlandı');
  assert.ok(html.includes('84 ders gösteriliyor · 0 tamamlandı'));
  const activeBtnMatch = html.match(/<button[^>]*data-sio-open="dbl-01"[^>]*>/);
  assert.ok(activeBtnMatch, 'Active roadmap button for dbl-01 must render');
  assert.ok(activeBtnMatch[0].includes('aria-expanded="true"'), 'Active roadmap button must have aria-expanded="true"');
  assert.ok(activeBtnMatch[0].includes('aria-controls="sio-dbl-01"'), 'Active roadmap button must have aria-controls');
  assert.ok(activeBtnMatch[0].includes('aria-current="true"'), 'Active roadmap button must have aria-current="true"');
  assert.match(html, /role="status"[^>]*aria-live="polite"/);
}

// Stale filter reset on module deep link (#soru-ile-ogren/polar-jacobian)
a.click({ sioStatus: 'done' });
assert.ok(a.elements.main.innerHTML.includes('Bu filtre kombinasyonuyla eşleşen ders bulunamadı.'), 'Empty state expected for status=done with 0 completed');
a.go('#soru-ile-ogren/polar-jacobian');
{
  const html = a.elements.main.innerHTML;
  assert.equal(countRoadmapItems(html), 21, 'Module deep link should reset stale status/difficulty filters and show all 21 lessons');
  assert.equal(countSeriesDividers(html), 3, 'Single-module view spanning 1..21 must render 3 series dividers');
  assert.equal(countCoreDividers(html), 1);
  assert.equal(countDeepDividers(html), 1);
  assert.equal(countExamDividers(html), 1);
  assert.equal(countAriaCurrentTrue(html), 1);
  assert.ok(html.includes('id="sio-plr-01"'), 'polar-jacobian deep link should open plr-01');
  assert.match(html, /data-sio-module="polar-jacobian"[^>]*aria-pressed="true"/);
  const corePos = html.indexOf('Temel Seri (1–7)');
  const plr01Pos = html.indexOf('data-sio-open="plr-01"');
  const plr07Pos = html.indexOf('data-sio-open="plr-07"');
  const deepPos = html.indexOf('Derinleştirme Serisi (8–14)');
  const plr08Pos = html.indexOf('data-sio-open="plr-08"');
  assert.ok(corePos > 0 && corePos < plr01Pos && plr07Pos < deepPos && deepPos < plr08Pos, 'Series dividers must sit before #1 and between #7 and #8');
  const examPos = html.indexOf('Sınav Provası Serisi (15–21)');
  const plr14Pos = html.indexOf('data-sio-open="plr-14"');
  const plr15Pos = html.indexOf('data-sio-open="plr-15"');
  assert.ok(plr14Pos < examPos && examPos < plr15Pos, 'Exam series divider must sit between #14 and #15');
}

// Deep link to Wave-1 lesson (#soru-ile-ogren/line-integrals/lin-07) + focus/scroll target
a.focusCalls.length = 0;
a.scrollIntoViewCalls.length = 0;
a.go('#soru-ile-ogren/line-integrals/lin-07');
{
  const html = a.elements.main.innerHTML;
  assert.equal(countRoadmapItems(html), 21);
  assert.equal(countSeriesDividers(html), 3);
  assert.equal(countAriaCurrentTrue(html), 1);
  assert.ok(html.includes('id="sio-lin-07"'), 'Deep link should activate lin-07');
  assert.ok(a.scrollIntoViewCalls.some(c => c.id === 'sio-lin-07'), 'Route should scroll to #sio-lin-07');
  assert.ok(a.focusCalls.some(c => c.id === 'sio-lin-07'), 'Route should focus #sio-lin-07 heading');
}

// 2-segment direct Wave-1 lesson deep link (#soru-ile-ogren/trp-05)
a.focusCalls.length = 0;
a.scrollIntoViewCalls.length = 0;
a.go('#soru-ile-ogren/trp-05');
assert.equal(countRoadmapItems(a.elements.main.innerHTML), 21);
assert.ok(a.elements.main.innerHTML.includes('id="sio-trp-05"'), '2-segment lesson route should activate trp-05');
assert.ok(a.scrollIntoViewCalls.some(c => c.id === 'sio-trp-05'), '2-segment lesson route should scroll to #sio-trp-05');
assert.ok(a.focusCalls.some(c => c.id === 'sio-trp-05'), '2-segment lesson route should focus #sio-trp-05 heading');

// 3-segment Wave-2 lesson deep link (#soru-ile-ogren/double-integrals/dbl-14)
a.focusCalls.length = 0;
a.scrollIntoViewCalls.length = 0;
a.go('#soru-ile-ogren/double-integrals/dbl-14');
{
  const html = a.elements.main.innerHTML;
  assert.equal(countRoadmapItems(html), 21);
  assert.equal(countSeriesDividers(html), 3);
  assert.equal(countAriaCurrentTrue(html), 1);
  assert.ok(html.includes('id="sio-dbl-14"'), '3-segment Wave-2 deep link should activate dbl-14');
  assert.ok(html.includes('DERS 14'), 'Wave-2 lesson header should show DERS 14');
  assert.ok(html.includes('data-sio-open="dbl-13"') && html.includes('← Önceki soru'), 'dbl-14 should link back to dbl-13');
  assert.ok(html.includes('data-sio-open="dbl-15"') && html.includes('Sonraki soru →'), 'dbl-14 should link next to Wave-3 dbl-15');
  const activeBtn = html.match(/<button[^>]*data-sio-open="dbl-14"[^>]*>/);
  assert.ok(activeBtn && activeBtn[0].includes('aria-current="true"'), 'dbl-14 roadmap item must carry aria-current="true"');
  assert.ok(a.scrollIntoViewCalls.some(c => c.id === 'sio-dbl-14'), 'Wave-2 route should scroll to #sio-dbl-14');
  assert.ok(a.focusCalls.some(c => c.id === 'sio-dbl-14'), 'Wave-2 route should focus #sio-dbl-14 heading');
}

// 2-segment direct Wave-2 lesson deep link (#soru-ile-ogren/lin-13)
a.focusCalls.length = 0;
a.scrollIntoViewCalls.length = 0;
a.go('#soru-ile-ogren/lin-13');
{
  const html = a.elements.main.innerHTML;
  assert.equal(countRoadmapItems(html), 21, '2-segment Wave-2 link should scope roadmap to line-integrals (21 lessons)');
  assert.equal(countSeriesDividers(html), 3);
  assert.equal(countAriaCurrentTrue(html), 1);
  assert.ok(html.includes('id="sio-lin-13"'), '2-segment Wave-2 route should activate lin-13');
  assert.ok(html.includes('DERS 13'));
  assert.ok(html.includes('data-sio-open="lin-14"') && html.includes('Sonraki soru →'), 'lin-13 should link next to lin-14');
  assert.ok(a.scrollIntoViewCalls.some(c => c.id === 'sio-lin-13'), '2-segment Wave-2 route should scroll to #sio-lin-13');
  assert.ok(a.focusCalls.some(c => c.id === 'sio-lin-13'), '2-segment Wave-2 route should focus #sio-lin-13 heading');
}

// Invalid hash fallbacks
a.go('#soru-ile-ogren/gecersiz-modul-id');
assert.equal(countRoadmapItems(a.elements.main.innerHTML), 84, 'Invalid module route should fall back to all 84 lessons');
assert.ok(a.elements.main.innerHTML.includes('class="sio-lesson"'));

a.go('#soru-ile-ogren/polar-jacobian/gecersiz-ders-id');
assert.equal(countRoadmapItems(a.elements.main.innerHTML), 21, 'Invalid item under valid module should keep all 21 module lessons');
assert.ok(a.elements.main.innerHTML.includes('id="sio-plr-01"'), 'Invalid item under another module should fall back to first uncompleted lesson in that module');

a.go('#soru-ile-ogren/line-integrals/gecersiz-ders-id');
assert.equal(countRoadmapItems(a.elements.main.innerHTML), 21, 'Invalid item under line-integrals should keep all 21 module lessons');
assert.ok(a.elements.main.innerHTML.includes('id="sio-lin-01"'));

a.go('#tamamen-gecersiz-sayfa');
assert.match(a.elements.main.innerHTML, /MAT2001/, 'Unknown top-level route should fall back to dashboard');

// 7. All Filters (Module, Difficulty, Status, Combined Empty State + Filter Reset)
a.go('#soru-ile-ogren/all');
assert.equal(countRoadmapItems(a.elements.main.innerHTML), 84);

for (const modId of weeks9to15) {
  a.click({ sioModule: modId });
  assert.equal(countRoadmapItems(a.elements.main.innerHTML), 21, `Module filter ${modId} should show 21 lessons`);
  assert.equal(countSeriesDividers(a.elements.main.innerHTML), 3, `Module filter ${modId} should show 3 series dividers`);
}
a.click({ sioModule: 'all' });
assert.equal(countRoadmapItems(a.elements.main.innerHTML), 84);

a.click({ sioDiff: 'kolay' });
assert.equal(countRoadmapItems(a.elements.main.innerHTML), 24, 'kolay should match 24 lessons (6 per module)');
assert.equal(countSeriesDividers(a.elements.main.innerHTML), 12, 'kolay spans all three series in all 4 modules');
a.click({ sioDiff: 'orta' });
assert.equal(countRoadmapItems(a.elements.main.innerHTML), 36, 'orta should match 36 lessons (9 per module)');
assert.equal(countSeriesDividers(a.elements.main.innerHTML), 12, 'orta spans all three series in all 4 modules');
a.click({ sioDiff: 'zor' });
assert.equal(countRoadmapItems(a.elements.main.innerHTML), 24, 'zor should match 24 lessons (6 per module)');
assert.equal(countSeriesDividers(a.elements.main.innerHTML), 12, 'zor spans all three series in all 4 modules');

// Combined module + difficulty + status empty state + clear filters
a.click({ sioModule: 'polar-jacobian' });
assert.equal(countRoadmapItems(a.elements.main.innerHTML), 6, 'polar-jacobian + zor should match 6 lessons');
assert.equal(countSeriesDividers(a.elements.main.innerHTML), 3, 'polar-jacobian + zor spans all series (#6,#7, #13,#14 and #20,#21)');
a.click({ sioStatus: 'done' });
assert.equal(countRoadmapItems(a.elements.main.innerHTML), 0);
assert.equal(countSeriesDividers(a.elements.main.innerHTML), 0);
assert.ok(a.elements.main.innerHTML.includes('class="empty-state sio-empty"'));
assert.ok(a.elements.main.innerHTML.includes('data-sio-clear-filters="1"'));
a.click({ sioClearFilters: '1' });
assert.equal(countRoadmapItems(a.elements.main.innerHTML), 84, 'Clear filters should restore all 84 lessons');

// 8. Full 3-Stage Interactive Flow across Wave-1 AND Wave-2 lessons
function runFull3StageFlow(lessonId, nextExpectedId) {
  const item = sioData.items.find(it => it.id === lessonId);
  assert.ok(item, `Lesson not found: ${lessonId}`);
  const wrongStrat = (item.strategyCheck.correctIndex + 1) % 4;
  const rightStrat = item.strategyCheck.correctIndex;
  const wrongFollow = (item.followUpCheck.correctIndex + 1) % 4;
  const rightFollow = item.followUpCheck.correctIndex;
  const nSteps = item.steps.length;

  a.go(`#soru-ile-ogren/${item.moduleId}/${item.id}`);
  assert.ok(a.elements.main.innerHTML.includes(`id="sio-${item.id}"`));
  assert.equal(countStepCards(a.elements.main.innerHTML), 0);
  assert.ok(!a.elements.main.innerHTML.includes('class="sio-answer-box"'), 'Answer box must stay hidden before all steps revealed');
  assert.ok(!a.elements.main.innerHTML.includes('class="sio-takeaway-box"'), 'Takeaway must stay hidden before all steps revealed');
  assert.ok(a.elements.main.innerHTML.includes(`data-sio-followup-open="${item.id}"`), 'Stage 3 teaser should show initially');

  // Preserve scrollY on in-lesson click
  a.context.window.scrollY = 420;
  a.scrollCalls.length = 0;

  // Stage 1: wrong choice -> feedback -> retry -> correct choice -> persistence
  a.click({ sioStrategy: item.id, sioChoice: String(wrongStrat) });
  assert.ok(a.scrollCalls.some(c => c && c.top === 420), 'In-lesson click should preserve scrollY');
  assert.ok(a.elements.main.innerHTML.includes('class="feedback sio-feedback wrong"'), 'Wrong strategy should show .wrong feedback');
  assert.ok(a.elements.main.innerHTML.includes(`data-sio-strategy-retry="${item.id}"`));
  assert.equal(JSON.parse(a.storage['mat3-soru-ogren-v1']).lessons[item.id].strategyChoice, wrongStrat);

  a.click({ sioStrategyRetry: item.id });
  assert.ok(!a.elements.main.innerHTML.includes('class="feedback sio-feedback'), 'Strategy retry should clear feedback');

  a.click({ sioStrategy: item.id, sioChoice: String(rightStrat) });
  assert.ok(a.elements.main.innerHTML.includes('Doğru strateji!'), 'Correct strategy should show positive feedback');
  assert.equal(JSON.parse(a.storage['mat3-soru-ogren-v1']).lessons[item.id].strategyChoice, rightStrat);

  // Stage 3 early attempt before steps revealed: right choice must NOT mark completed
  a.click({ sioFollowupOpen: item.id });
  assert.ok(!a.elements.main.innerHTML.includes(`data-sio-followup-open="${item.id}"`), 'Stage 3 should open on teaser click');
  a.click({ sioFollowup: item.id, sioChoice: String(rightFollow) });
  assert.ok(a.elements.main.innerHTML.includes('kalan çözüm adımlarını da aç'));
  assert.ok(!JSON.parse(a.storage['mat3-soru-ogren-v1']).lessons[item.id].completed, 'Correct follow-up before revealing all steps must NOT complete lesson');
  a.click({ sioFollowupRetry: item.id });

  // Stage 2: progressive reveal 1/N -> (N-1)/N -> N/N, hide, reveal all
  for (let k = 1; k < nSteps; k++) {
    a.click({ sioStepNext: item.id });
    assert.equal(countStepCards(a.elements.main.innerHTML), k, `${item.id} step reveal ${k}/${nSteps}`);
    assert.ok(a.elements.main.innerHTML.includes(`${k} / ${nSteps} adım`));
    assert.ok(!a.elements.main.innerHTML.includes('class="sio-answer-box"'), `Answer box hidden at ${k}/${nSteps}`);
    assert.ok(!a.elements.main.innerHTML.includes('class="sio-takeaway-box"'), `Takeaway hidden at ${k}/${nSteps}`);
  }
  a.click({ sioStepNext: item.id });
  assert.equal(countStepCards(a.elements.main.innerHTML), nSteps);
  assert.ok(a.elements.main.innerHTML.includes('class="sio-answer-box"'), 'Answer box must appear at N/N');
  assert.ok(a.elements.main.innerHTML.includes('class="sio-takeaway-box"'), 'Takeaway must appear at N/N');
  assert.ok(!a.elements.main.innerHTML.includes(`data-sio-step-next="${item.id}"`));
  assert.ok(!a.elements.main.innerHTML.includes(`data-sio-step-all="${item.id}"`));

  // Hide steps -> collapses cleanly; Reveal all -> restores N/N
  a.click({ sioStepHide: item.id });
  assert.equal(countStepCards(a.elements.main.innerHTML), 0, 'Hide steps should collapse to 0');
  assert.ok(!a.elements.main.innerHTML.includes('class="sio-answer-box"'));
  assert.ok(!a.elements.main.innerHTML.includes('class="sio-takeaway-box"'));

  a.click({ sioStepAll: item.id });
  assert.equal(countStepCards(a.elements.main.innerHTML), nSteps, 'Reveal all should open all steps');
  assert.ok(a.elements.main.innerHTML.includes('class="sio-answer-box"'));
  assert.ok(a.elements.main.innerHTML.includes('class="sio-takeaway-box"'));

  // Stage 3: wrong option (NOT completed) -> right option (completed: true, badge + banner + toast)
  a.click({ sioFollowup: item.id, sioChoice: String(wrongFollow) });
  assert.ok(a.elements.main.innerHTML.includes('class="feedback sio-feedback wrong"'));
  assert.ok(!a.elements.main.innerHTML.includes('class="sio-done-badge"'));
  assert.ok(!a.elements.main.innerHTML.includes('class="sio-complete-banner"'));
  assert.ok(!JSON.parse(a.storage['mat3-soru-ogren-v1']).lessons[item.id].completed);

  a.elements.toast.textContent = '';
  a.click({ sioFollowup: item.id, sioChoice: String(rightFollow) });
  const stored = JSON.parse(a.storage['mat3-soru-ogren-v1']).lessons[item.id];
  assert.equal(stored.completed, true, `${item.id} must be marked completed`);
  assert.equal(stored.revealedSteps, nSteps);
  assert.equal(stored.followUpChoice, rightFollow);
  assert.ok(a.elements.main.innerHTML.includes('class="sio-done-badge"'), 'Done badge must render');
  assert.ok(a.elements.main.innerHTML.includes('class="sio-complete-banner"'), 'Completion banner must render');
  assert.match(a.elements.toast.textContent, /Ders tamamlandı/);
  if (nextExpectedId) {
    assert.ok(a.elements.main.innerHTML.includes(`data-sio-open="${nextExpectedId}"`), `Completion banner should link to next lesson ${nextExpectedId}`);
  } else {
    assert.ok(!a.elements.main.innerHTML.includes('Sonraki soruya geç →'), `${item.id} at module end should omit next-lesson CTA`);
  }
}

// Wave-1 flows (first 4 completed -> only in 1..7)
runFull3StageFlow('dbl-01', 'dbl-02');
runFull3StageFlow('plr-04', 'plr-05');
runFull3StageFlow('trp-06', 'trp-07');
runFull3StageFlow('lin-07', 'lin-08');

// Series divider behavior when filtered down to ONLY Wave-1 items (1..7): MUST NOT render dividers
a.go('#soru-ile-ogren/all');
a.click({ sioStatus: 'done' });
{
  const html = a.elements.main.innerHTML;
  assert.equal(countRoadmapItems(html), 4, 'Status done filter should show the 4 Wave-1 completed lessons');
  assert.equal(countSeriesDividers(html), 0, 'Single-series filtered view (1..7 only) must NOT render series dividers');
  assert.equal(countCoreDividers(html), 0);
  assert.equal(countDeepDividers(html), 0);
  assert.equal(countAriaCurrentTrue(html), 1);
}
a.click({ sioStatus: 'all' });

// Wave-2 flows (dbl-14, plr-13, trp-11, lin-13)
runFull3StageFlow('dbl-14', 'dbl-15');
runFull3StageFlow('plr-13', 'plr-14');
runFull3StageFlow('trp-11', 'trp-12');
runFull3StageFlow('lin-13', 'lin-14');

// Check stats, status filters & mixed-series dividers after 8 completed lessons (1 Wave-1 + 1 Wave-2 per module)
a.go('#soru-ile-ogren/all');
{
  const html = a.elements.main.innerHTML;
  assert.ok(html.includes('8<small>/ 84</small>'), 'Stats must reflect 8 completed lessons out of 84');
  assert.equal((html.match(/2\/21 tamamlandı/g) || []).length, 4, 'Each module card must show 2/21 tamamlandı');
  assert.ok(html.includes('Tamamlandı ✓'));
  a.click({ sioStatus: 'done' });
  const doneHtml = a.elements.main.innerHTML;
  assert.equal(countRoadmapItems(doneHtml), 8, 'Status done filter should show 8 lessons');
  assert.equal(countSeriesDividers(doneHtml), 8, 'When all 4 modules have both Wave-1 and Wave-2 done, all 8 series dividers render');
  assert.equal(countAriaCurrentTrue(doneHtml), 1);
  a.click({ sioStatus: 'todo' });
  assert.equal(countRoadmapItems(a.elements.main.innerHTML), 76, 'Status todo filter should show 76 lessons');
  a.click({ sioStatus: 'all' });
}

// Series divider suppression when filtered down to ONLY Wave-2 items (8..14)
{
  const wave2Only = boot({
    'mat3-soru-ogren-v1': JSON.stringify({
      version: 1,
      lessons: {
        'dbl-14': { strategyChoice: 0, revealedSteps: 4, followUpChoice: 0, completed: true },
        'lin-13': { strategyChoice: 0, revealedSteps: 5, followUpChoice: 0, completed: true }
      }
    })
  });
  wave2Only.go('#soru-ile-ogren/all');
  wave2Only.click({ sioStatus: 'done' });
  const html = wave2Only.elements.main.innerHTML;
  assert.equal(countRoadmapItems(html), 2, 'Wave-2 only done filter should show 2 lessons');
  assert.equal(countSeriesDividers(html), 0, 'Single-series filtered view (8..14 only) must NOT render series dividers');
  assert.equal(countAriaCurrentTrue(html), 1);
}

// 9. Prev / Next navigation across series boundary (dbl-07 <-> dbl-08) & reduced-motion focus/scroll behavior
a.scrollIntoViewCalls.length = 0;
a.focusCalls.length = 0;
a.click({ sioOpen: 'dbl-07' });
assert.ok(a.elements.main.innerHTML.includes('id="sio-dbl-07"'));
assert.ok(a.elements.main.innerHTML.includes('← Önceki soru') && a.elements.main.innerHTML.includes('data-sio-open="dbl-06"'));
assert.ok(a.elements.main.innerHTML.includes('Sonraki soru →') && a.elements.main.innerHTML.includes('data-sio-open="dbl-08"'), 'dbl-07 must link seamlessly across series boundary to dbl-08');
assert.ok(a.scrollIntoViewCalls.some(c => c.id === 'sio-dbl-07' && c.opts && c.opts.behavior === 'smooth'));
assert.ok(a.focusCalls.some(c => c.id === 'sio-dbl-07'));

a.click({ sioOpen: 'dbl-08' });
assert.ok(a.elements.main.innerHTML.includes('id="sio-dbl-08"'));
assert.ok(a.elements.main.innerHTML.includes('← Önceki soru') && a.elements.main.innerHTML.includes('data-sio-open="dbl-07"'), 'dbl-08 must link back to dbl-07');
assert.ok(a.elements.main.innerHTML.includes('Sonraki soru →') && a.elements.main.innerHTML.includes('data-sio-open="dbl-09"'));

// Reduced motion scroll check
{
  const rm = boot({}, { reducedMotion: true });
  rm.go('#soru-ile-ogren');
  rm.scrollIntoViewCalls.length = 0;
  rm.click({ sioOpen: 'dbl-08' });
  assert.ok(
    rm.scrollIntoViewCalls.some(c => c.id === 'sio-dbl-08' && c.opts && c.opts.behavior === 'instant'),
    'prefers-reduced-motion should scroll instantly'
  );
}

// 10. Reload persistence, storage isolation & backward compatibility with legacy 28-lesson (01..07) saved progress
{
  assert.equal(a.storage['mat3-progress-v1'], MAT3_SENTINEL, 'SIO must NEVER touch mat3-progress-v1');
  assert.equal(a.storage['mat1-progress-v1'], MAT1_SENTINEL, 'SIO must NEVER touch mat1-progress-v1');

  const reloaded = boot(a.storage);
  reloaded.go('#soru-ile-ogren/double-integrals/dbl-01');
  assert.ok(reloaded.elements.main.innerHTML.includes('8<small>/ 84</small>'), 'Progress must survive reload');
  assert.ok(reloaded.elements.main.innerHTML.includes('class="sio-done-badge"'));
  assert.equal(countStepCards(reloaded.elements.main.innerHTML), sioData.items.find(it => it.id === 'dbl-01').steps.length);

  reloaded.go('#soru-ile-ogren/line-integrals/lin-13');
  assert.ok(reloaded.elements.main.innerHTML.includes('class="sio-done-badge"'), 'Wave-2 completion must survive reload');
  assert.equal(countStepCards(reloaded.elements.main.innerHTML), sioData.items.find(it => it.id === 'lin-13').steps.length);

  // Backward compatibility: load existing 28-lesson user progress (only 01..07 keys) against the 56-lesson dataset
  const legacyLessons = {};
  for (let i = 1; i <= 7; i++) {
    const id = `dbl-0${i}`;
    const item = sioData.items.find(it => it.id === id);
    legacyLessons[id] = {
      strategyChoice: item.strategyCheck.correctIndex,
      revealedSteps: item.steps.length,
      followUpChoice: item.followUpCheck.correctIndex,
      completed: true
    };
  }
  const plr04 = sioData.items.find(it => it.id === 'plr-04');
  legacyLessons['plr-04'] = {
    strategyChoice: plr04.strategyCheck.correctIndex,
    revealedSteps: plr04.steps.length,
    followUpChoice: plr04.followUpCheck.correctIndex,
    completed: true
  };
  legacyLessons['trp-02'] = { strategyChoice: 1, revealedSteps: 2 };

  const legacyBoot = boot({
    'mat3-soru-ogren-v1': JSON.stringify({ version: 1, lessons: legacyLessons }),
    'mat3-progress-v1': MAT3_SENTINEL,
    'mat1-progress-v1': MAT1_SENTINEL
  });
  legacyBoot.go('#soru-ile-ogren/double-integrals');
  {
    const html = legacyBoot.elements.main.innerHTML;
    assert.ok(html.includes('8<small>/ 84</small>'), 'Legacy 01..07 progress must carry over as 8 / 84');
    assert.ok(html.includes('7/21 tamamlandı'), 'double-integrals module card must reflect 7/21 legacy completed');
    assert.ok(html.includes('1/21 tamamlandı'), 'polar-jacobian module card must reflect 1/21 legacy completed');
    assert.ok(html.includes('id="sio-dbl-08"'), 'When dbl-01..07 are already done, module view should auto-focus first Wave-2 lesson dbl-08');
    assert.equal(countSeriesDividers(html), 3);
  }
  legacyBoot.go('#soru-ile-ogren/triple-integrals/trp-02');
  assert.equal(countStepCards(legacyBoot.elements.main.innerHTML), 2, 'Legacy partial revealedSteps on trp-02 must be preserved');
  assert.ok(!legacyBoot.elements.main.innerHTML.includes('class="sio-done-badge"'), 'Legacy partial lesson must not be marked completed');

  legacyBoot.go('#soru-ile-ogren/all');
  legacyBoot.click({ sioStatus: 'done' });
  assert.equal(countRoadmapItems(legacyBoot.elements.main.innerHTML), 8, 'Legacy done filter shows all 8 Wave-1 completed lessons');
  assert.equal(countSeriesDividers(legacyBoot.elements.main.innerHTML), 0, 'Legacy 01..07-only done view must not render series dividers');
  assert.equal(legacyBoot.storage['mat3-progress-v1'], MAT3_SENTINEL, 'Legacy load must not alter mat3-progress-v1');
  assert.equal(legacyBoot.storage['mat1-progress-v1'], MAT1_SENTINEL, 'Legacy load must not alter mat1-progress-v1');
}

// 11. Per-lesson reset & page-level reset (cancel + confirm)
a.click({ sioOpen: 'dbl-01' });
a.click({ sioResetLesson: 'dbl-01' });
assert.equal(JSON.parse(a.storage['mat3-soru-ogren-v1']).lessons['dbl-01'], undefined, 'Per-lesson reset should clear dbl-01');
assert.equal(JSON.parse(a.storage['mat3-soru-ogren-v1']).lessons['plr-04'].completed, true, 'Per-lesson reset must keep other Wave-1 lessons');
assert.equal(JSON.parse(a.storage['mat3-soru-ogren-v1']).lessons['dbl-14'].completed, true, 'Per-lesson reset must keep Wave-2 lessons');
assert.ok(a.elements.main.innerHTML.includes('7<small>/ 84</small>'));

// Check mixed-series dividers under status=done now: double-integrals has ONLY dbl-14 (0 dividers), while polar/triple/line each have 1 Wave-1 + 1 Wave-2 (2 dividers each = 6 total)
a.go('#soru-ile-ogren/all');
a.click({ sioStatus: 'done' });
assert.equal(countRoadmapItems(a.elements.main.innerHTML), 7);
assert.equal(countSeriesDividers(a.elements.main.innerHTML), 6, 'Only modules spanning both series in filtered list should show dividers');
a.click({ sioStatus: 'all' });

// Page-level reset canceled when confirm returns false
a.setConfirm(false);
a.click({ sioResetAll: '1' });
assert.equal(JSON.parse(a.storage['mat3-soru-ogren-v1']).lessons['plr-04'].completed, true, 'Canceled page reset must preserve progress');

// Page-level reset confirmed
a.setConfirm(true);
a.click({ sioResetAll: '1' });
assert.deepEqual(JSON.parse(a.storage['mat3-soru-ogren-v1']).lessons, {}, 'Page reset must clear all SIO lessons');
assert.equal(a.storage['mat3-progress-v1'], MAT3_SENTINEL, 'Page reset must NOT touch mat3-progress-v1');
assert.equal(a.storage['mat1-progress-v1'], MAT1_SENTINEL, 'Page reset must NOT touch mat1-progress-v1');

// 12. Global #reset-all hook clears SIO progress AND followUpOpen while preserving MAT1
a.go('#soru-ile-ogren/double-integrals/dbl-14');
a.click({ sioStrategy: 'dbl-14', sioChoice: '0' });
a.click({ sioFollowupOpen: 'dbl-14' });
assert.ok(!a.elements.main.innerHTML.includes('data-sio-followup-open="dbl-14"'));
a.go('#sources');
a.click({}, 'reset-all');
assert.deepEqual(JSON.parse(a.storage['mat3-soru-ogren-v1']).lessons, {}, '#reset-all must clear mat3-soru-ogren-v1');
assert.deepEqual(JSON.parse(a.storage['mat3-progress-v1']).completed, [], '#reset-all must clear mat3-progress-v1');
assert.equal(a.storage['mat1-progress-v1'], MAT1_SENTINEL, '#reset-all must preserve mat1-progress-v1');
a.go('#soru-ile-ogren/double-integrals/dbl-14');
assert.ok(a.elements.main.innerHTML.includes('data-sio-followup-open="dbl-14"'), '#reset-all must also reset followUpOpen UI state');

// 13. Corrupted JSON & throwing localStorage resilience
{
  const corrupt1 = boot({ 'mat3-soru-ogren-v1': '{broken-json' });
  corrupt1.go('#soru-ile-ogren');
  assert.equal(countRoadmapItems(corrupt1.elements.main.innerHTML), 84);
  assert.ok(corrupt1.elements.main.innerHTML.includes('0<small>/ 84</small>'));

  const corrupt2 = boot({
    'mat3-soru-ogren-v1': JSON.stringify({
      version: 1,
      lessons: { 'dbl-14': { strategyChoice: 99, revealedSteps: -3, followUpChoice: 'bad', completed: 'yes' } }
    })
  });
  corrupt2.go('#soru-ile-ogren/double-integrals/dbl-14');
  assert.equal(countStepCards(corrupt2.elements.main.innerHTML), 0);
  assert.ok(!corrupt2.elements.main.innerHTML.includes('class="sio-done-badge"'));

  const blocked = boot({}, { disabled: true });
  blocked.go('#soru-ile-ogren/double-integrals/dbl-14');
  const dbl14 = blocked.context.window.MAT3_SORU_ILE_OGREN.items.find(it => it.id === 'dbl-14');
  blocked.click({ sioStrategy: 'dbl-14', sioChoice: String(dbl14.strategyCheck.correctIndex) });
  assert.match(blocked.elements.toast.textContent, /izin vermedi/, 'Blocked storage should inform user via toast');
  assert.ok(blocked.elements.main.innerHTML.includes('Doğru strateji!'), 'Blocked storage should still keep session state in memory');
  blocked.click({ sioStepAll: 'dbl-14' });
  blocked.click({ sioFollowup: 'dbl-14', sioChoice: String(dbl14.followUpCheck.correctIndex) });
  assert.ok(blocked.elements.main.innerHTML.includes('class="sio-done-badge"'), 'In-memory completion should work when storage throws');
}

// 14. XSS escaping audit on synthetic untrusted data (including non-numeric order vs series divider guard)
{
  const payload = '<img src=x onerror=alert(1)>';
  const xssData = {
    version: 1,
    modules: {
      'double-integrals': {
        id: 'double-integrals',
        order: 1,
        week: payload,
        title: payload,
        shortTitle: payload,
        intro: `Intro ${payload}`
      }
    },
    items: [{
      id: 'dbl-xss',
      moduleId: 'double-integrals',
      order: payload,
      sectionRef: { moduleId: 'double-integrals', sectionIndex: 0, sectionTitle: payload },
      title: `Title ${payload}`,
      difficulty: 'kolay',
      estimatedMinutes: 5,
      prerequisiteConcept: payload,
      conceptSummary: payload,
      prompt: `Prompt ${payload}`,
      promptLatex: 'x^2',
      strategyCheck: {
        prompt: payload,
        options: [payload, 'B', 'C', 'D'],
        correctIndex: 0,
        explanation: payload
      },
      steps: [{ title: payload, why: payload, rule: payload, pitfall: payload, math: 'x^2' }],
      answerLatex: '1',
      takeaway: payload,
      followUpCheck: {
        prompt: payload,
        options: [payload, 'B', 'C', 'D'],
        correctIndex: 0,
        explanation: payload
      },
      sourceTag: payload
    }]
  };
  const xssCtx = boot({
    'mat3-soru-ogren-v1': JSON.stringify({
      version: 1,
      lessons: { 'dbl-xss': { strategyChoice: 0, revealedSteps: 1, followUpChoice: 0, completed: true } }
    })
  });
  const html = xssCtx.context.window.MAT3_SORU_ILE_OGREN_VIEW.render(xssData, 'double-integrals', 'dbl-xss');
  assert.ok(!html.includes('<img'), 'Unescaped HTML tag leaked in SIO output!');
  assert.ok(html.includes('&lt;img src=x onerror=alert(1)&gt;'), 'XSS payload should be safely HTML-escaped');
  assert.equal(countSeriesDividers(html), 0, 'Non-numeric order must not render series dividers');
}

// 15. Exhaustive sweep of ALL 56 lessons (initial + fully completed = 112 renders): zero KaTeX errors, zero raw leaks, valid deep links
{
  // Module intro sanity: no stale "7 " count references
  for (const [modId, mod] of Object.entries(sioData.modules)) {
    assert.ok(!/\b7\s+(kademeli|aşamalı|ders|soru)/i.test(mod.intro || ''), `Stale "7" reference in module intro for ${modId}`);
  }

  const fullLessons = {};
  for (const item of sioData.items) {
    fullLessons[item.id] = {
      strategyChoice: item.strategyCheck.correctIndex,
      revealedSteps: item.steps.length,
      followUpChoice: item.followUpCheck.correctIndex,
      completed: true
    };
  }
  const fullBoot = boot({ 'mat3-soru-ogren-v1': JSON.stringify({ version: 1, lessons: fullLessons }) });
  const initBoot = boot();
  const resolvedDeepLinks = new Set();

  for (const item of sioData.items) {
    for (const [label, runner] of [['initial', initBoot], ['completed', fullBoot]]) {
      runner.go(`#soru-ile-ogren/${item.moduleId}/${item.id}`);
      const html = runner.elements.main.innerHTML;
      assert.ok(html.includes(`id="sio-${item.id}"`), `${label}: ${item.id} did not render`);
      assert.equal(countRoadmapItems(html), 21, `${label}: ${item.id} module roadmap must list 21 lessons`);
      assert.equal(countSeriesDividers(html), 3, `${label}: ${item.id} module roadmap must show 3 series dividers`);
      assert.equal(countAriaCurrentTrue(html), 1, `${label}: ${item.id} must have exactly 1 aria-current="true"`);
      assert.ok(!html.includes('katex-error'), `${label}: katex-error in ${item.id}`);
      assert.ok(!html.includes('sio-math-fallback'), `${label}: sio-math-fallback in ${item.id}`);
      assert.ok(!/\bundefined\b/.test(html), `${label}: undefined in ${item.id}`);
      assert.ok(!/\[object Object\]/.test(html), `${label}: [object Object] in ${item.id}`);

      const visibleText = html
        .replace(/<annotation[^>]*>[\s\S]*?<\/annotation>/g, '')
        .replace(/<[^>]+>/g, ' ');
      assert.ok(!/\bNaN\b/.test(visibleText), `${label}: NaN in ${item.id}`);
      assert.ok(!/\*\*[^*]+\*\*/.test(visibleText), `${label}: raw **...** leak in ${item.id}`);
      assert.ok(!/\$[^$]+\$/.test(visibleText), `${label}: raw $...$ leak in ${item.id}`);
      assert.ok(!/\\\(|\\\[/.test(visibleText), `${label}: raw \\(...\\) or \\[...\\] leak in ${item.id}`);
      assert.ok(
        !/\\(?:frac|dfrac|int|iint|iiint|oint|sin|cos|tan|theta|phi|rho|partial|nabla|mathbf|sqrt|left|right|implies|cdot|times|pi|infty|mathbb)\b/.test(visibleText),
        `${label}: raw LaTeX command leak in ${item.id}`
      );

      const links = [...html.matchAll(/href="#module\/([^"/]+)\/(\d+)"/g)];
      assert.ok(links.length >= 1, `${item.id} must have at least one #module/<id>/<sec> deep link`);
      for (const [, modId, secIdxStr] of links) {
        const secIdx = Number(secIdxStr);
        const mod = mat3Modules.find(m => m.id === modId);
        assert.ok(mod, `Broken module deep link #module/${modId}/${secIdx} in ${item.id}`);
        assert.ok(mod.sections && mod.sections[secIdx], `Broken section deep link #module/${modId}/${secIdx} in ${item.id}`);
        resolvedDeepLinks.add(`${modId}/${secIdx}`);
      }
    }
  }
  assert.equal(resolvedDeepLinks.size, 20, 'All 20 sections across the 4 Weeks 9-15 modules should be linked');
}

// 16. Inline-KaTeX unbreakable-chunk width scan across all 84 lessons (mobile overflow safety)
let maxNarrowBaseChars = 0;
let maxBodyBaseChars = 0;
let inlineMathTotal = 0;
{
  function auditInlineField(lessonId, field, text, isNarrowHeader) {
    if (typeof text !== 'string') return;
    const re = /\\\$|\$([^$]+?)\$/g;
    let m;
    while ((m = re.exec(text))) {
      if (m[1] === undefined) continue;
      inlineMathTotal++;
      const expr = m[1].trim();
      const rendered = katex.renderToString(expr, {
        displayMode: false,
        throwOnError: true,
        strict: 'ignore',
        trust: false
      });
      const katexHtml = rendered.replace(/<span class="katex-mathml">[\s\S]*?<\/span>/, '');
      const bases = katexHtml.split('<span class="base">').slice(1);
      for (const chunk of bases) {
        const visLen = chunk.replace(/<[^>]+>/g, '').replace(/\u200b/g, '').length;
        if (isNarrowHeader) {
          if (visLen > maxNarrowBaseChars) maxNarrowBaseChars = visLen;
          assert.ok(
            visLen <= 24,
            `Oversized unbreakable inline KaTeX in narrow/header field (${visLen} chars) at ${lessonId}.${field}: ${expr}`
          );
        } else {
          if (visLen > maxBodyBaseChars) maxBodyBaseChars = visLen;
          assert.ok(
            visLen <= 45,
            `Oversized unbreakable inline KaTeX chunk (${visLen} chars) at ${lessonId}.${field}: ${expr}`
          );
        }
      }
    }
  }

  for (const [modId, mod] of Object.entries(sioData.modules)) {
    auditInlineField(modId, 'intro', mod.intro, true);
  }
  for (const it of sioData.items) {
    auditInlineField(it.id, 'title', it.title, true);
    auditInlineField(it.id, 'prerequisiteConcept', it.prerequisiteConcept, false);
    auditInlineField(it.id, 'conceptSummary', it.conceptSummary, false);
    auditInlineField(it.id, 'prompt', it.prompt, false);
    auditInlineField(it.id, 'strategyCheck.prompt', it.strategyCheck && it.strategyCheck.prompt, false);
    (it.strategyCheck && it.strategyCheck.options || []).forEach((o, i) => auditInlineField(it.id, `strategyCheck.options[${i}]`, o, false));
    auditInlineField(it.id, 'strategyCheck.explanation', it.strategyCheck && it.strategyCheck.explanation, false);
    (it.steps || []).forEach((s, i) => {
      auditInlineField(it.id, `steps[${i}].title`, s.title, true);
      auditInlineField(it.id, `steps[${i}].why`, s.why, false);
      auditInlineField(it.id, `steps[${i}].rule`, s.rule, false);
      auditInlineField(it.id, `steps[${i}].pitfall`, s.pitfall, false);
    });
    auditInlineField(it.id, 'takeaway', it.takeaway, false);
    auditInlineField(it.id, 'followUpCheck.prompt', it.followUpCheck && it.followUpCheck.prompt, false);
    (it.followUpCheck && it.followUpCheck.options || []).forEach((o, i) => auditInlineField(it.id, `followUpCheck.options[${i}]`, o, false));
    auditInlineField(it.id, 'followUpCheck.explanation', it.followUpCheck && it.followUpCheck.explanation, false);
  }
  assert.ok(inlineMathTotal >= 5000, `Expected rich inline KaTeX coverage across 56 lessons, got ${inlineMathTotal}`);
}

// 17. Static CSS safety, #20 overflow safeguards & #34 mobile 56-lesson ergonomics audit on soru-ile-ogren.css
{
  const css = fs.readFileSync(path.join(root, 'soru-ile-ogren.css'), 'utf8');

  // #20 responsive overflow safeguards preserved
  assert.match(css, /\.sio-math\s*\{[^}]*overflow-x:\s*auto[^}]*overflow-y:\s*hidden/s, '.sio-math must scroll horizontally');
  assert.match(css, /\.sio-mod-top\s*\{[^}]*flex-wrap:\s*wrap/s, '.sio-mod-top must wrap to avoid week-pill overflow');
  assert.match(css, /\.sio-mod-week\s*\{[^}]*white-space:\s*normal[^}]*max-width:\s*100%/s, '.sio-mod-week must wrap cleanly');
  assert.match(css, /\.sio-stats\s*\{[^}]*repeat\(3,\s*minmax\(0,\s*1fr\)\)/s, '.sio-stats must use minmax(0, 1fr)');
  assert.match(css, /\.sio-stats\s+\.stat\s*\{[^}]*min-width:\s*0/s, '.sio-stats .stat must set min-width: 0');
  assert.match(css, /\.sio-workspace\s*\{[^}]*minmax\(0,\s*1fr\)/s, '.sio-workspace must use minmax(0, 1fr)');
  assert.match(css, /\.sio-roadmap-panel\s*\{[^}]*min-width:\s*0/s, '.sio-roadmap-panel must set min-width: 0');
  assert.match(css, /\.sio-lesson-panel\s*\{[^}]*min-width:\s*0/s, '.sio-lesson-panel must set min-width: 0');
  assert.match(css, /\.sio-lesson\s*\{[^}]*min-width:\s*0/s, '.sio-lesson must set min-width: 0');
  assert.match(css, /\.sio-step-card\s*\{[^}]*min-width:\s*0/s, '.sio-step-card must set min-width: 0');
  assert.match(css, /\.sio-stage-head\s*>\s*div\s*\{[^}]*min-width:\s*0/s, '.sio-stage-head > div must set min-width: 0');
  assert.match(css, /\.sio-options\s*\{[^}]*repeat\(2,\s*minmax\(0,\s*1fr\)\)/s, '.sio-options must use minmax(0, 1fr) to prevent KaTeX grid blowout');
  assert.match(css, /\.sio-option\s*\{[^}]*min-width:\s*0[^}]*max-width:\s*100%/s, '.sio-option must constrain width');
  assert.match(css, /\.sio-option-text\s*\{[^}]*min-width:\s*0[^}]*max-width:\s*100%[^}]*overflow-x:\s*auto/s, '.sio-option-text must scroll long inline KaTeX locally');
  assert.match(
    css,
    /\.sio-problem-prompt,\s*\.sio-stage-prompt,\s*\.sio-feedback,\s*\.sio-step-why,\s*\.sio-step-rule,\s*\.sio-step-pitfall,\s*\.sio-concept-box,\s*\.sio-takeaway-box,\s*\.sio-prereq\s*\{[^}]*overflow-x:\s*auto[^}]*max-width:\s*100%/s,
    'All prose/inline-KaTeX containers must allow local horizontal scroll'
  );

  // #34 56-lesson series divider styles + 44px touch target preserved
  assert.match(css, /\.sio-road-series\s*\{[^}]*pointer-events:\s*none/s, '.sio-road-series must be non-interactive');
  assert.match(css, /\.sio-road-item\s*\{[^}]*min-height:\s*44px/s, '.sio-road-item must preserve >= 44px tap target');

  // #34 mobile @media (max-width: 900px) roadmap cap + option grid protection
  const mobile900 = extractMediaBlock(css, '@media (max-width: 900px)');
  assert.match(mobile900, /\.sio-roadmap-panel\s*\{[^}]*position:\s*static/s, 'Mobile roadmap must unstick at <= 900px');
  assert.match(mobile900, /\.sio-roadmap-panel\s*\{[^}]*max-height:\s*360px/s, 'Mobile roadmap must cap max-height to 360px at <= 900px');
  assert.match(mobile900, /\.sio-roadmap-panel\s*\{[^}]*overflow-y:\s*auto/s, 'Mobile roadmap must scroll vertically at <= 900px');
  assert.match(mobile900, /\.sio-roadmap-panel\s*\{[^}]*overflow-x:\s*hidden/s, 'Mobile roadmap must prevent horizontal overflow at <= 900px');
  assert.match(mobile900, /\.sio-options\s*\{[^}]*minmax\(0,\s*1fr\)/s, 'Mobile .sio-options must keep minmax(0, 1fr)');

  assert.match(css, /@media\s*\(max-width:\s*1150px\)/);
  assert.match(css, /@media\s*\(max-width:\s*650px\)/);
  assert.match(css, /@media\s*\(prefers-reduced-motion:\s*reduce\)/);
}

// 18. README.md documentation accuracy & preservation of pre-existing edits
{
  const readme = fs.readFileSync(path.join(root, 'README.md'), 'utf8');
  assert.ok(readme.includes('84 rehberli örnek-ders'), 'README must document 84 rehberli örnek-ders');
  assert.ok(readme.includes('modül başına 21 ders: Temel Seri 1–7 + Derinleştirme Serisi 8–14 + Sınav Provası Serisi 15–21'), 'README must document 21 lessons/module & 3 series');
  assert.ok(readme.includes('mat3-soru-ogren-v1'), 'README must document isolated storage key');
  assert.ok(readme.includes('node tests/soru-ile-ogren-content.test.js'), 'README must reference content test');
  assert.ok(readme.includes('node tests/soru-ile-ogren-runtime.test.js'), 'README must reference runtime test');
  assert.ok(readme.includes('soru-ile-ogren-{double,polar,triple,line}.js'), 'README must list all SIO data files');
  assert.ok(readme.includes('Obsidian kasasındaki 257 soru (MAT3 83, MAT1 174'), 'README must document current 257-question count');
  assert.ok(readme.includes('7 tahta örneği'), 'README must preserve pre-existing 7 tahta örneği edit');
}

console.log(
  `Soru ile Öğren runtime: 84 lessons (21/module, 168 renders), Wave-1, Wave-2 & Wave-3 routing/3-stage flows, series dividers, legacy 01..07 compat, isolation, XSS, deep links (20/20 sections), inline KaTeX width (${inlineMathTotal} exprs, max narrow=${maxNarrowBaseChars}ch, max body=${maxBodyBaseChars}ch), CSS safety & README: OK`
);
