const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const katex = require('../vendor/katex/katex.min.js');
global.window = {};
require('../mat1/ders-notlari.js');
const notes = window.MAT1_DERS_NOTLARI;
const check = (tex, display) => katex.renderToString(tex, {displayMode: display, throwOnError: true, strict: 'ignore'});
const line = text => {
  if (text.startsWith('$$')) { assert.ok(text.endsWith('$$')); check(text.slice(2, -2), true); return; }
  assert.equal((text.match(/\$/g) || []).length % 2, 0, text);
  for (const m of text.matchAll(/\$([^$]+)\$/g)) check(m[1], false);
};
for (const note of notes) {
  note.intro.forEach(line);
  note.forms.forEach(f => { check(f.name, true); f.how.forEach(h => check(h, true)); });
  note.photos.forEach((_, i) => assert.ok(fs.existsSync(path.join(__dirname, '../mat1/ders-notlari', note.id, `tahta-${i + 1}.jpg`))));
  for (const e of note.groups.flatMap(g => g.examples)) {
    [...e.prompt, ...e.steps.flat(), e.answer].forEach(line);
    for (const p of [e.photo, e.photo2].filter(Boolean)) assert.ok(note.photos[p - 1], e.title);
  }
}
// Cevaplar sayısal olarak: [fonksiyon, limite yakın nokta, beklenen, tolerans], sayfadaki sırayla.
const {sqrt, asin, atan, log, exp, sin, tan, PI} = Math;
const limits = [
  [x => (1 - sqrt(1 - x * x)) / asin(x), 1e-3, 0, 1e-3],
  [x => (exp(x * x) - exp(-x * x)) / (x * x), 1e-2, 2, 1e-3],
  [x => (x * atan(x) - log(sqrt(1 + x * x))) / (x * x), 1e-2, 1 / 2, 1e-3],
  [x => (log(x) + x) / (exp(x) + x), 30, 0, 1e-6],
  [x => x * asin(exp(-x)), 30, 0, 1e-6],
  [x => x * sin(x / (x * x + log(x))), 1e4, 1, 1e-3],
  [x => (x - 1) * tan(PI * x / 2), 1 + 1e-5, -2 / PI, 1e-3],
  [x => 1 / sin(x) - 1 / (x * x + x), 1e-4, 1, 1e-3],
  [x => log(x - exp(-1 / x)) - log(x), 1e-2, 0, 1e-6],
  [x => (exp(x) + x) ** (1 / x), 50, Math.E, 1e-6],
  [x => (2 * x - 1) ** (1 / tan(PI * x)), 1 + 1e-5, exp(2 / PI), 1e-3],
  [x => (1 - sqrt(1 - x)) ** x, 1e-5, 1, 1e-3]
];
const examples = notes.find(n => n.id === 'lhopital').groups.flatMap(g => g.examples);
assert.equal(examples.length, limits.length);
limits.forEach(([f, x, want, tol], i) => assert.ok(Math.abs(f(x) - want) < tol, `${examples[i].title}: ${f(x)} ≠ ${want}`));
const answers = ['0', '2', '\\frac12', '0', '0', '1', '-\\frac2\\pi', '1', '0', 'e', 'e^{2/\\pi}', '1'];
assert.deepEqual(examples.map(e => e.answer), answers.map(a => `$${a}$`));
console.log('MAT1 ders notları: formüller, fotoğraflar ve 12 limit doğrulandı.');
