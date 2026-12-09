const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');

const root = path.resolve(__dirname, '..');
const katex = require('../vendor/katex/katex.min.js');
const context = { window: { katex }, console, URL };
// Sayfanın yüklediği veri betiklerinin tamamı, aynı sırayla (modüller birden çok dosyada genişletiliyor).
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const files = [...html.matchAll(/<script defer src="([^"]+)"/g)].map(m => m[1]).filter(f => !f.includes('katex') && f !== 'app.js');
assert.ok(files.includes('critical-summary.js'), 'index.html critical-summary.js dosyasını yüklemeli');
for (const file of files) {
  vm.runInNewContext(fs.readFileSync(path.join(root, file), 'utf8'), context, { filename: file });
}

const modules = context.window.MAT3_CONTENT.modules;
const notes = context.window.MAT3_CRITICAL;
assert.ok(Array.isArray(notes), 'MAT3_CRITICAL yüklenmeli');
assert.deepEqual(notes.map(n => n.id), modules.map(m => m.id), 'her modül için sırayla bir kritik özet olmalı');

const vaultDir = path.join(root, 'ders-kasasi', 'Örnek Sınav Soruları');
const vault = fs.readdirSync(vaultDir).filter(f => f.startsWith('MAT3')).map(f => fs.readFileSync(path.join(vaultDir, f), 'utf8')).join('\n');
const renderTex = tex => katex.renderToString(tex, { displayMode: true, throwOnError: true, strict: 'ignore' });
const plain = (label, text) => {
  assert.ok(typeof text === 'string' && text.trim().length > 0, `${label} boş olmamalı`);
  assert.ok(!/\$|\\[a-zA-Z]/.test(text), `${label} düz metin olmalı (LaTeX yok): ${text}`);
};

let points = 0;
for (const note of notes) {
  const module = modules.find(m => m.id === note.id);
  plain(`${note.id}.takeaway`, note.takeaway);
  plain(`${note.id}.trap`, note.trap);
  assert.equal(note.points.length, module.sections.length, `${note.id}: her bölüm için bir madde olmalı`);
  note.points.forEach((point, i) => {
    assert.equal(point.section, i, `${note.id}: madde ${i} kendi bölümüne bağlanmalı`);
    plain(`${note.id}.p${i}.title`, point.title);
    plain(`${note.id}.p${i}.body`, point.body);
    if (point.formula) renderTex(point.formula);
  });
  const critical = note.points.filter(p => p.examCritical).length;
  assert.ok(critical >= 1 && critical <= 3, `${note.id}: 1–3 "sınavda kritik" madde olmalı`);
  const sn = note.studentNote;
  for (const key of ['title', 'body', 'prompt', 'answer', 'source', 'context']) plain(`${note.id}.studentNote.${key}`, sn[key]);
  if (sn.formula) renderTex(sn.formula);
  assert.match(sn.url, /^https:\/\//);
  assert.ok(vault.includes(`[${sn.source}](${sn.url})`), `${note.id}: örnek sorunun kaynağı kasadaki bağlantıyla birebir aynı olmalı`);
  points += note.points.length;
}

const sheets = context.window.MAT3_CRITICAL_FORMULAS;
assert.ok(sheets && typeof sheets === 'object', 'MAT3_CRITICAL_FORMULAS yüklenmeli');
let formulas = 0;
for (const module of modules) {
  const items = sheets[module.id];
  assert.ok(Array.isArray(items) && items.length >= 8, `${module.id}: en az 8 formül olmalı`);
  let previous = -1;
  items.forEach((item, i) => {
    assert.ok(Number.isInteger(item.s) && item.s >= 0 && item.s < module.sections.length, `${module.id}.${i}: geçerli bölüm indeksi`);
    assert.ok(item.s >= previous, `${module.id}.${i}: formüller bölüm sırasına göre olmalı`);
    previous = item.s;
    plain(`${module.id}.${i}.l`, item.l);
    if (item.n !== undefined) plain(`${module.id}.${i}.n`, item.n);
    renderTex(item.f);
  });
  const covered = new Set(items.map(item => item.s)).size;
  assert.ok(covered >= module.sections.length - 1, `${module.id}: bölümlerin en çoğu formülle kapsanmalı (${covered}/${module.sections.length})`);
  formulas += items.length;
}
assert.deepEqual([...Object.keys(sheets)].sort(), [...modules.map(m => m.id)].sort(), 'formül listesinde fazladan modül olmamalı');

console.log(`mat3-critical: ${notes.length} modül, ${points} madde, ${formulas} hatırlatıcı formül doğrulandı`);
