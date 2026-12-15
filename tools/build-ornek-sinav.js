#!/usr/bin/env node
'use strict';
// Obsidian kasasındaki "Örnek Sınav Soruları" notlarından site veri dosyalarını üretir.
//   node tools/build-ornek-sinav.js [kasa-klasörü]
// Çıktılar: ornek-sinav-sorulari.js (MAT3) ve mat1/ornek-sinav-sorulari.js (MAT1).
// Kaynak notlar değiştirilmez; üretilen dosyaları elle düzenleme.
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const srcDir = path.resolve(process.argv[2] || path.join(root, 'ders-kasasi', 'Örnek Sınav Soruları'));
const EXAMS = ['1. Vize', '2. Vize', 'Final'];
const COURSES = {MAT1: 'mat1/ornek-sinav-sorulari.js', MAT3: 'ornek-sinav-sorulari.js'};
const globalName = {MAT1: 'MAT1_ORNEK_SINAV', MAT3: 'MAT3_ORNEK_SINAV'};
const warnings = [];
const warn = (where, msg) => warnings.push(`${where}: ${msg}`);

function parseQuestion(block, ctx) {
  const lines = block.split('\n');
  const head = lines[0].match(/^### S(\d+)\.\s+(.+?)\s*$/);
  const where = `${ctx.file} ${lines[0]}`;
  if (!head) { warn(where, 'başlık okunamadı'); return null; }
  const number = Number(head[1]);
  let i = 1;
  const meta = (lines[i] || '').match(/^_Konu:\s*(.+?)\s*·\s*Zorluk:\s*(Kolay|Orta|Zor)_\s*$/);
  if (!meta) { warn(where, 'Konu/Zorluk satırı okunamadı'); return null; }
  i++;
  // Kaynak: "Köken · Tür · [etiket](url)". YTÜ ders içi örneklerinde bağlantı yok: "YTÜ · Tür · etiket".
  const src = (lines[i] || '').match(/^(Türkiye|Yabancı)\s*·\s*(.+?)\s*·\s*\[(.+)\]\((\S+)\)\s*$/)
    || (lines[i] || '').match(/^(YTÜ)\s*·\s*(.+?)\s*·\s*([^\[\]]+?)\s*$/);
  if (!src) { warn(where, 'kaynak satırı okunamadı'); return null; }
  i++;
  // Soru metni: çözüm callout'una kadar
  const calloutAt = lines.findIndex((l, idx) => idx >= i && /^> \[!example\]/.test(l));
  if (calloutAt < 0) { warn(where, 'çözüm bloğu yok'); return null; }
  const promptLines = lines.slice(i, calloutAt);
  const notes = [];
  const kept = [];
  for (const line of promptLines) {
    const note = line.match(/^\((Not:.*)\)\s*$/);
    if (note) notes.push(note[1]); else kept.push(line.replace(/\s+$/, ''));
  }
  let prompt = kept.join('\n').replace(/^\n+|\n+$/g, '').replace(/\n{3,}/g, '\n\n');
  // Çözüm bloğu
  const sol = [];
  let k = calloutAt + 1;
  for (; k < lines.length; k++) {
    const l = lines[k];
    if (l === '>' ) { sol.push(''); continue; }
    if (l.startsWith('> ')) { sol.push(l.slice(2)); continue; }
    if (l.trim() === '') continue;
    warn(where, `çözüm sonrası beklenmeyen satır: ${l.slice(0, 60)}`);
    notes.push(l.trim());
  }
  const steps = [];
  let answerLines = null, cur = null;
  for (const line of sol) {
    const ans = line.match(/^\*\*Cevap:\*\*\s*(.*)$/);
    const num = line.match(/^(\d+)\.\s+(.*)$/);
    if (ans) { answerLines = [ans[1]]; cur = null; continue; }
    if (answerLines) { answerLines.push(line); continue; }
    if (num) { cur = [num[2]]; steps.push(cur); continue; }
    if (line === '') { if (cur) cur.push(''); continue; }
    if (!cur) { cur = [line]; steps.push(cur); } else cur.push(line);
  }
  const stepText = steps.map(s => s.join('\n').replace(/\s+$/, '').replace(/\n{3,}/g, '\n\n'));
  const answer = answerLines ? answerLines.join('\n').replace(/^\n+|\n+$/g, '') : '';
  if (!stepText.length) warn(where, 'çözüm adımı yok');
  if (!answer) warn(where, 'cevap satırı yok');
  if ((prompt.match(/\$\$/g) || []).length % 2) warn(where, 'soru metninde kapanmamış $$');
  if (!prompt) warn(where, 'soru metni boş');
  const url = src[4] || null;
  if (src[1] !== 'YTÜ' && !/^https?:\/\//.test(url)) warn(where, 'URL http(s) değil');
  const out = {
    id: `${ctx.course}-${ctx.examKey}-S${number}`,
    exam: ctx.exam,
    moduleId: ctx.module.id,
    module: ctx.module.title,
    number,
    title: head[2],
    topic: meta[1],
    difficulty: meta[2],
    origin: src[1],
    kind: src[2],
    source: {label: src[3], url},
    prompt,
    steps: stepText,
    answer
  };
  if (notes.length) out.notes = notes;
  return out;
}

function parseFile(course, exam, file) {
  const text = fs.readFileSync(path.join(srcDir, file), 'utf8').replace(/\r\n/g, '\n');
  const examKey = exam === '1. Vize' ? 'V1' : exam === '2. Vize' ? 'V2' : 'F';
  const body = text.split(/^## Kaynak listesi\s*$/m)[0];
  const questions = [];
  let module = null;
  const chunks = body.split(/^(?=## |### S\d+\.)/m);
  for (const chunk of chunks) {
    const h2 = chunk.match(/^## (\d+)\s+(.+?)\s*$/m);
    if (chunk.startsWith('## ') && h2) { module = {id: h2[1], title: h2[2]}; continue; }
    if (!chunk.startsWith('### S')) continue;
    if (!module) { warn(file, 'modül başlığı olmadan soru'); continue; }
    const q = parseQuestion(chunk.replace(/\n---\s*$/, '').replace(/\s+$/, ''), {course, exam, examKey, file, module});
    if (q) questions.push(q);
  }
  return questions;
}

const summary = {};
for (const course of Object.keys(COURSES)) {
  const questions = [];
  for (const exam of EXAMS) {
    const file = `${course} ${exam} Örnek Sınav Soruları.md`;
    if (!fs.existsSync(path.join(srcDir, file))) { warn(file, 'dosya bulunamadı'); continue; }
    questions.push(...parseFile(course, exam, file));
  }
  const modules = [];
  for (const q of questions) {
    const found = modules.find(m => m.id === q.moduleId);
    if (!found) modules.push({id: q.moduleId, title: q.module});
    else if (found.title !== q.module) warn(q.id, `aynı modül numarası farklı başlık: ${found.title} / ${q.module}`);
  }
  modules.sort((a, b) => a.id.localeCompare(b.id));
  const ids = new Set();
  for (const q of questions) { if (ids.has(q.id)) warn(q.id, 'tekrarlanan id'); ids.add(q.id); }
  const data = {course, exams: EXAMS, modules, questions};
  const target = path.join(root, COURSES[course]);
  const js = `// Bu dosya tools/build-ornek-sinav.js ile ders-kasasi/Örnek Sınav Soruları notlarından üretildi; elle düzenleme.\nwindow.${globalName[course]} = ${JSON.stringify(data, null, 1)};\n`;
  fs.writeFileSync(target, js);
  summary[course] = EXAMS.map(e => `${e}: ${questions.filter(q => q.exam === e).length}`).join(', ') + ` → ${questions.length} soru, ${modules.length} modül (${path.relative(root, target)})`;
}
for (const [course, line] of Object.entries(summary)) console.log(`${course}: ${line}`);
if (warnings.length) { console.warn(`\n${warnings.length} uyarı:`); for (const w of warnings) console.warn(' - ' + w); process.exitCode = 1; }
else console.log('Uyarı yok.');
