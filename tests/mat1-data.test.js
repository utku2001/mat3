const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.resolve(__dirname, '..');
const ctx = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(root, 'mat1/data.js'), 'utf8'), ctx);
const data = JSON.parse(JSON.stringify(ctx.window.MAT1_STUDY));
for (const [key, filename] of Object.entries({course:'ders-verisi.json', sources:'kaynaklar.json', plan:'calisma-plani.json'})) {
  assert.deepEqual(data[key], JSON.parse(fs.readFileSync(path.join(root, 'mat1-arastirma', filename), 'utf8')));
}
assert.equal(data.course.weeks.length, 16);
assert.equal(data.plan.phases.flatMap(p => p.sessions).length, 42);
assert.equal(data.sources.sources.length, 13);
assert.equal(data.sources.sources.reduce((n,s) => n+s.videoLinks.length, 0), 218);
const sourceIds = data.sources.sources.map(s => s.id);
assert.equal(new Set(sourceIds).size, sourceIds.length);
for (const source of data.sources.sources) {
  assert.equal(new URL(source.url).protocol, 'https:');
  for (const video of source.videoLinks) {
    const url = typeof video === 'string' ? video : video.url;
    assert.equal(new URL(url).protocol, 'https:');
  }
}
for (const page of ['index.html','mat1/index.html']) {
  const html = fs.readFileSync(path.join(root,page), 'utf8');
  for (const match of html.matchAll(/(?:src|href)="([^"#]+)"/g)) {
    const ref = match[1];
    if (/^(?:https?:|data:)/.test(ref)) continue;
    assert.ok(fs.existsSync(path.resolve(root,path.dirname(page),ref)), `${page}: missing ${ref}`);
  }
}
console.log('MAT1 data, counts, source URLs and local paths: OK');
