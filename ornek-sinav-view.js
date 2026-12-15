// MAT1 ve MAT3 sitelerinin ortak "Örnek Sınav Soruları" görünümü.
// Veri: window.MAT1_ORNEK_SINAV / window.MAT3_ORNEK_SINAV (tools/build-ornek-sinav.js üretir).
(() => {
  'use strict';
  const EXAM_SLUGS = {v1: '1. Vize', v2: '2. Vize', final: 'Final'};
  const DIFFS = ['Kolay', 'Orta', 'Zor'];
  const NOTICE = 'Diğer üniversitelerin sınavlarından seçildi; YTÜ çıkmış sorusu değildir. “YTÜ · Ders içi örnek” etiketliler hocanın derste çözdüğü örneklerdir. Sınav kapsamı için hocanın duyurusu esastır.';
  const esc = x => String(x ?? '').replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
  const safeURL = x => { try { const u = new URL(x); return ['https:', 'http:'].includes(u.protocol) ? u.href : ''; } catch { return ''; } };
  const tex = (latex, display) => {
    try { return window.katex.renderToString(String(latex), {displayMode: display, throwOnError: true, strict: 'ignore', trust: false}); }
    catch { return `<code>${esc(latex)}</code>`; }
  };

  // Satır içi: $...$ matematik, **kalın**, `kod`.
  function inline(text) {
    const re = /\\\$|\$([^$]+?)\$|\*\*(.+?)\*\*|`([^`]+)`/g;
    let out = '', end = 0, m;
    while ((m = re.exec(text))) {
      out += esc(text.slice(end, m.index));
      if (m[0] === '\\$') out += '$';
      else if (m[1] !== undefined) out += tex(m[1], false);
      else if (m[2] !== undefined) out += `<strong>${inline(m[2])}</strong>`;
      else out += `<code>${esc(m[3])}</code>`;
      end = m.index + m[0].length;
    }
    return out + esc(text.slice(end));
  }

  function table(lines) {
    const cells = l => l.trim().replace(/^\||\|$/g, '').split('|').map(c => c.trim());
    const rows = lines.filter(l => !/^\s*\|?\s*:?-{2,}/.test(l)).map(cells);
    const head = rows.shift() || [];
    return `<div class="os-table"><table><thead><tr>${head.map(c => `<th>${inline(c)}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map(c => `<td>${inline(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  }

  // Satır grupları: tablo, madde listesi, paragraf.
  function textBlock(text) {
    const lines = text.split('\n');
    let out = '', para = [], list = [], tbl = [];
    const flushPara = () => { if (para.length) { out += `<p>${para.map(inline).join('<br>')}</p>`; para = []; } };
    const flushList = () => { if (list.length) { out += `<ul>${list.map(i => `<li>${inline(i)}</li>`).join('')}</ul>`; list = []; } };
    const flushTable = () => { if (tbl.length) { out += table(tbl); tbl = []; } };
    for (const line of lines) {
      if (/^\s*\|/.test(line)) { flushPara(); flushList(); tbl.push(line); continue; }
      flushTable();
      const li = line.match(/^\s*[-*]\s+(.*)$/);
      if (li) { flushPara(); list.push(li[1]); continue; }
      if (line.trim() === '') { flushPara(); flushList(); continue; }
      flushList(); para.push(line.trim());
    }
    flushPara(); flushList(); flushTable();
    return out;
  }

  function markdown(text) {
    let out = '', end = 0, m;
    const re = /\$\$([\s\S]+?)\$\$/g;
    const src = String(text ?? '');
    while ((m = re.exec(src))) {
      out += textBlock(src.slice(end, m.index));
      out += `<div class="os-display">${tex(m[1].trim(), true)}</div>`;
      end = m.index + m[0].length;
    }
    return out + textBlock(src.slice(end));
  }

  const states = new WeakMap();
  const stateOf = data => { if (!states.has(data)) states.set(data, {exam: 'all', module: 'all', difficulty: 'all'}); return states.get(data); };
  const visible = (data, st) => data.questions.filter(q => (st.exam === 'all' || q.exam === st.exam) && (st.module === 'all' || q.moduleId === st.module) && (st.difficulty === 'all' || q.difficulty === st.difficulty));

  function chip(attr, value, label, active, count) {
    return `<button type="button" class="filter-btn os-chip${active ? ' active' : ''}" data-os-${attr}="${esc(value)}" aria-pressed="${active ? 'true' : 'false'}">${esc(label)}${count === undefined ? '' : ` <span>${count}</span>`}</button>`;
  }

  function card(q) {
    const url = safeURL(q.source.url);
    const src = url ? `<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(q.source.label)} ↗</a>` : esc(q.source.label);
    const diff = {Kolay: 'kolay', Orta: 'orta', Zor: 'zor'}[q.difficulty];
    return `<article class="os-question" id="os-${esc(q.id)}">
      <div class="os-meta"><span class="os-exam">${esc(q.exam)}</span><span class="diff-badge diff-${diff}">${esc(q.difficulty)}</span><span class="os-origin">${esc(q.origin)} · ${esc(q.kind)}</span></div>
      <h3>${esc(q.number)}. ${inline(q.title)}</h3>
      <p class="os-topic">Konu: ${inline(q.topic)}</p>
      <div class="os-prompt">${markdown(q.prompt)}</div>
      ${(q.notes || []).map(n => `<p class="os-note">${inline(n)}</p>`).join('')}
      <p class="os-source">Kaynak: ${src}</p>
      <details class="os-solution"><summary>Çözümü göster</summary>
        <ol class="os-steps">${q.steps.map(s => `<li>${markdown(s)}</li>`).join('')}</ol>
        ${q.answer ? `<div class="os-answer"><strong>Cevap</strong>${markdown(q.answer)}</div>` : ''}
      </details>
    </article>`;
  }

  function render(data, routeId) {
    if (!data || !Array.isArray(data.questions)) return '<div class="empty-state" role="alert">Örnek sınav soruları yüklenemedi.</div>';
    const st = stateOf(data);
    if (routeId && EXAM_SLUGS[routeId]) st.exam = EXAM_SLUGS[routeId];
    const inExam = data.questions.filter(q => st.exam === 'all' || q.exam === st.exam);
    const moduleIds = new Set(inExam.map(q => q.moduleId));
    if (st.module !== 'all' && !moduleIds.has(st.module)) st.module = 'all';
    const list = visible(data, st);
    const mods = data.modules.filter(m => moduleIds.has(m.id));
    const groups = mods.map(m => ({m, qs: list.filter(q => q.moduleId === m.id)})).filter(g => g.qs.length);
    return `<div class="page-heading"><div><h1>Örnek Sınav Soruları</h1><p>${data.questions.length} soru · 1. vize, 2. vize ve final · çözümler katlı</p></div></div>
    <div class="scope-note os-notice" role="note"><span>${esc(NOTICE)}</span></div>
    <section class="os-filters" aria-label="Filtreler">
      <div class="os-filter-row"><span class="os-filter-label">Sınav</span><div class="filters">${chip('exam', 'all', 'Tümü', st.exam === 'all', data.questions.length)}${data.exams.map(e => chip('exam', e, e, st.exam === e, data.questions.filter(q => q.exam === e).length)).join('')}</div></div>
      <div class="os-filter-row"><span class="os-filter-label">Modül</span><div class="filters">${chip('module', 'all', 'Tümü', st.module === 'all')}${mods.map(m => chip('module', m.id, `${m.id} ${m.title}`, st.module === m.id, inExam.filter(q => q.moduleId === m.id).length)).join('')}</div></div>
      <div class="os-filter-row"><span class="os-filter-label">Zorluk</span><div class="filters">${chip('diff', 'all', 'Tümü', st.difficulty === 'all')}${DIFFS.map(d => chip('diff', d, d, st.difficulty === d)).join('')}</div></div>
    </section>
    <p class="os-count" role="status" aria-live="polite">${list.length} soru gösteriliyor</p>
    ${groups.map(g => `<section class="os-module"><div class="section-heading"><h2>${esc(g.m.id)} · ${esc(g.m.title)}</h2><p>${g.qs.length} soru</p></div>${g.qs.map(card).join('')}</section>`).join('') || '<div class="empty-state">Bu filtrelerle eşleşen soru yok.</div>'}`;
  }

  // Filtre düğmelerine tıklamayı işler; işlediyse true döner.
  function click(btn, data, rerender) {
    const d = btn && btn.dataset;
    if (!d || (d.osExam === undefined && d.osModule === undefined && d.osDiff === undefined)) return false;
    const st = stateOf(data);
    if (d.osExam !== undefined) st.exam = d.osExam;
    if (d.osModule !== undefined) st.module = d.osModule;
    if (d.osDiff !== undefined) st.difficulty = d.osDiff;
    rerender();
    return true;
  }

  window.ORNEK_SINAV_VIEW = {render, click, markdown, inline, visible, stateOf, notice: NOTICE};
})();
