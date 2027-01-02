const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');

const root = path.resolve(__dirname, '..');
const katex = require('../vendor/katex/katex.min.js');
const context = { window: {}, console };
vm.runInNewContext(fs.readFileSync(path.join(root, 'integral-notes.js'), 'utf8'), context, { filename: 'integral-notes.js' });
const data = context.window.MAT3_INTEGRAL_NOTES;
assert.ok(data && Array.isArray(data.chapters), 'MAT3_INTEGRAL_NOTES yüklenmeli');
assert.ok(fs.readFileSync(path.join(root, 'index.html'), 'utf8').includes('src="integral-notes.js"'), 'index.html integral-notes.js yüklemeli');

const tex = value => katex.renderToString(value, { displayMode: true, throwOnError: true, strict: 'ignore' });
const plain = (label, text) => {
  assert.ok(typeof text === 'string' && text.trim(), `${label} boş olmamalı`);
  assert.ok(!/\$|\\[a-zA-Z]/.test(text), `${label} düz metin olmalı: ${text}`);
};

const ids = new Set();
let formulas = 0, examples = 0;
for (const ch of data.chapters) {
  assert.ok(!ids.has(ch.id), `yinelenen bölüm: ${ch.id}`); ids.add(ch.id);
  plain(`${ch.id}.title`, ch.title); plain(`${ch.id}.intro`, ch.intro);
  assert.ok(ch.formulas.length >= 4, `${ch.id}: en az 4 formül`);
  ch.formulas.forEach((f, i) => { plain(`${ch.id}.f${i}.l`, f.l); if (f.n !== undefined) plain(`${ch.id}.f${i}.n`, f.n); tex(f.f); });
  ch.examples.forEach((ex, i) => {
    for (const k of ['title', 'q', 'a']) plain(`${ch.id}.ex${i}.${k}`, ex[k]);
    assert.ok(ex.steps.length >= 1);
    ex.steps.forEach((s, j) => { plain(`${ch.id}.ex${i}.s${j}`, s.t); if (s.f) tex(s.f); });
  });
  ch.pitfalls.forEach((p, i) => plain(`${ch.id}.p${i}`, p));
  formulas += ch.formulas.length; examples += ch.examples.length;
}
for (const row of data.chooser) { plain('chooser', row.when); assert.ok(ids.has(row.id), `karar tablosu bilinmeyen bölüme bağlanıyor: ${row.id}`); }
data.checklist.forEach((c, i) => plain(`checklist.${i}`, c));
for (const required of ['temel', 'tablo', 'ustel', 'degisken', 'kismi', 'trig', 'trigdonusum', 'kesir', 'belirli', 'has-olmayan']) assert.ok(ids.has(required), `eksik bölüm: ${required}`);

// Sayısal doğrulama: örneklerin sonuçları
const simpson = (f, a, b, n = 20000) => { const h = (b - a) / n; let s = f(a) + f(b); for (let i = 1; i < n; i++) s += (i % 2 ? 4 : 2) * f(a + i * h); return s * h / 3; };
const near = (name, got, want) => assert.ok(Math.abs(got - want) < 1e-6 * Math.max(1, Math.abs(want)), `${name}: ${got} ≠ ${want}`);
const { sin, cos, exp, log, sqrt, PI, E } = Math;
near('∫₁^e ln x', simpson(log, 1, E), 1);
near('∫₀¹ x e^(x²)', simpson(x => x * exp(x * x), 0, 1), (E - 1) / 2);
near('∫₀^(π/2) sin x cos² x', simpson(x => sin(x) * cos(x) ** 2, 0, PI / 2), 1 / 3);
near('∫₀^π x sin x', simpson(x => x * sin(x), 0, PI), PI);
near('King kuralı', simpson(x => sin(x) / (sin(x) + cos(x)), 0, PI / 2), PI / 4);
near('Wallis n=4', simpson(x => sin(x) ** 4, 0, PI / 2), 3 * PI / 16);
near('∫₀^∞ x e^(−x²)', simpson(x => x * exp(-x * x), 0, 12), 0.5);
const d = (F, x, h = 1e-5) => (F(x + h) - F(x - h)) / (2 * h);
for (const [name, F, f] of [
  ['eˣ sin x', x => exp(x) * (sin(x) - cos(x)) / 2, x => exp(x) * sin(x)],
  ['x√(x+1)', x => 0.4 * (x + 1) ** 2.5 - 2 / 3 * (x + 1) ** 1.5, x => x * sqrt(x + 1)],
  ['1/(x²√(x²+4))', x => -sqrt(x * x + 4) / (4 * x), x => 1 / (x * x * sqrt(x * x + 4))],
  ['1/(x(x+1)²)', x => log(x) - log(x + 1) + 1 / (x + 1), x => 1 / (x * (x + 1) ** 2)],
  ['sin²x cos²x', x => x / 8 - sin(4 * x) / 32, x => sin(x) ** 2 * cos(x) ** 2]
]) for (const x of [0.7, 1.3, 2.2]) near(`${name} türevi`, d(F, x), f(x));

console.log(`mat3-integral-notes: ${data.chapters.length} bölüm, ${formulas} formül, ${examples} örnek doğrulandı`);
