// MAT3 "Soru ile Öğren" — 3 aşamalı rehberli problem çözme motoru.
// VM-güvenli IIFE: yükleme anında yalnızca window'a dokunur (document/localStorage/location erişimi yok).
(() => {
  'use strict';

  const STORAGE_KEY = 'mat3-soru-ogren-v1';
  const CANONICAL_MODULES = [
    'double-integrals',
    'polar-jacobian',
    'triple-integrals',
    'line-integrals'
  ];
  const MODULE_SYMBOLS = {
    'double-integrals': '∬',
    'polar-jacobian': 'J',
    'triple-integrals': '∭',
    'line-integrals': '∮'
  };
  const DIFF_LABELS = { kolay: 'Kolay', orta: 'Orta', zor: 'Zor' };
  const DIFF_ORDER = ['kolay', 'orta', 'zor'];
  const OPTION_LETTERS = ['A', 'B', 'C', 'D'];

  const esc = value => String(value ?? '').replace(/[&<>"']/g, ch => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[ch]));

  function renderKatex(latex, displayMode) {
    const src = String(latex ?? '').trim();
    if (!src) return '';
    try {
      if (window.katex && typeof window.katex.renderToString === 'function') {
        return window.katex.renderToString(src, {
          displayMode: Boolean(displayMode),
          throwOnError: true,
          strict: 'ignore',
          trust: false
        });
      }
    } catch {
      // Fallback below
    }
    return `<code class="sio-math-fallback">${esc(src)}</code>`;
  }

  function renderDisplayLatex(latex) {
    const src = String(latex ?? '').trim();
    if (!src) return '';
    return `<div class="sio-math">${renderKatex(src, true)}</div>`;
  }

  // Satır içi biçimlendirme: \$ (düz dolar), $...$ (satır içi KaTeX), **...** (kalın).
  function renderRichMath(text) {
    const src = String(text ?? '');
    if (!src) return '';
    const re = /\\\$|\$([^$]+?)\$|\*\*(.+?)\*\*/g;
    let out = '';
    let end = 0;
    let m;
    while ((m = re.exec(src))) {
      out += esc(src.slice(end, m.index));
      if (m[0] === '\\$') {
        out += '$';
      } else if (m[1] !== undefined) {
        out += m[1].trim() ? renderKatex(m[1], false) : esc(m[0]);
      } else if (m[2] !== undefined) {
        out += `<strong>${renderRichMath(m[2])}</strong>`;
      }
      end = m.index + m[0].length;
    }
    return out + esc(src.slice(end));
  }

  // --- Yalıtılmış ilerleme deposu (mat3-soru-ogren-v1) ---
  let memoryProgress = null;
  let storageAvailable = true;

  function emptyProgress() {
    return { version: 1, lessons: {} };
  }

  function sanitizeProgress(raw) {
    const out = emptyProgress();
    if (!raw || typeof raw !== 'object' || !raw.lessons || typeof raw.lessons !== 'object') {
      return out;
    }
    for (const [id, entry] of Object.entries(raw.lessons)) {
      if (!entry || typeof entry !== 'object') continue;
      const clean = {};
      if (Number.isInteger(entry.strategyChoice) && entry.strategyChoice >= 0 && entry.strategyChoice < 4) {
        clean.strategyChoice = entry.strategyChoice;
      }
      if (Number.isInteger(entry.revealedSteps) && entry.revealedSteps > 0) {
        clean.revealedSteps = entry.revealedSteps;
      }
      if (Number.isInteger(entry.followUpChoice) && entry.followUpChoice >= 0 && entry.followUpChoice < 4) {
        clean.followUpChoice = entry.followUpChoice;
      }
      if (entry.completed === true) {
        clean.completed = true;
      }
      if (Object.keys(clean).length > 0) {
        out.lessons[id] = clean;
      }
    }
    return out;
  }

  function loadProgress() {
    let raw = null;
    try {
      if (typeof localStorage !== 'undefined') {
        raw = localStorage.getItem(STORAGE_KEY);
        storageAvailable = true;
      } else {
        storageAvailable = false;
        return memoryProgress ? sanitizeProgress(memoryProgress) : emptyProgress();
      }
    } catch {
      storageAvailable = false;
      return memoryProgress ? sanitizeProgress(memoryProgress) : emptyProgress();
    }
    if (raw == null || raw === '') {
      memoryProgress = emptyProgress();
      return memoryProgress;
    }
    try {
      const parsed = sanitizeProgress(JSON.parse(raw));
      memoryProgress = parsed;
      return parsed;
    } catch {
      memoryProgress = emptyProgress();
      return memoryProgress;
    }
  }

  function saveProgress(progress) {
    const clean = sanitizeProgress(progress);
    memoryProgress = clean;
    try {
      if (typeof localStorage !== 'undefined') {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(clean));
        storageAvailable = true;
        return true;
      }
    } catch {
      storageAvailable = false;
    }
    return false;
  }

  let resetEpoch = 0;

  function resetAll() {
    resetEpoch += 1;
    memoryProgress = emptyProgress();
    try {
      if (typeof localStorage !== 'undefined') {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(emptyProgress()));
        storageAvailable = true;
      }
    } catch {
      storageAvailable = false;
    }
  }

  // --- Görünüm durumu (filtreler ve açık ders) ---
  const viewStates = new WeakMap();
  function stateOf(data) {
    if (!viewStates.has(data)) {
      viewStates.set(data, {
        module: 'all',
        difficulty: 'all',
        status: 'all',
        activeId: null,
        followUpOpen: {},
        epoch: resetEpoch
      });
    }
    const st = viewStates.get(data);
    if (st.epoch !== resetEpoch) {
      st.followUpOpen = {};
      st.epoch = resetEpoch;
    }
    return st;
  }

  function moduleRank(id, modsObj) {
    const mod = modsObj && modsObj[id];
    if (mod && Number.isFinite(mod.order)) return mod.order;
    const idx = CANONICAL_MODULES.indexOf(id);
    return idx >= 0 ? idx + 1 : 99;
  }

  function getOrderedModules(data) {
    const modsObj = (data && data.modules) || {};
    const ids = Object.keys(modsObj);
    ids.sort((a, b) => moduleRank(a, modsObj) - moduleRank(b, modsObj));
    return ids.map(id => modsObj[id]).filter(Boolean);
  }

  function getOrderedItems(data) {
    const modsObj = (data && data.modules) || {};
    const items = Array.isArray(data && data.items) ? data.items.slice() : [];
    items.sort((a, b) => {
      const mr = moduleRank(a.moduleId, modsObj) - moduleRank(b.moduleId, modsObj);
      if (mr !== 0) return mr;
      return (a.order || 0) - (b.order || 0);
    });
    return items;
  }

  function lessonState(progress, item) {
    const raw = (progress.lessons && progress.lessons[item.id]) || {};
    const totalSteps = Array.isArray(item.steps) ? item.steps.length : 0;
    const revealedSteps = Math.min(totalSteps, Math.max(0, Number.isInteger(raw.revealedSteps) ? raw.revealedSteps : 0));
    const strategyChoice = Number.isInteger(raw.strategyChoice) ? raw.strategyChoice : null;
    const followUpChoice = Number.isInteger(raw.followUpChoice) ? raw.followUpChoice : null;
    const allStepsRevealed = totalSteps > 0 && revealedSteps >= totalSteps;
    const followUpCorrect = followUpChoice !== null && item.followUpCheck && followUpChoice === item.followUpCheck.correctIndex;
    const completed = Boolean(raw.completed || (allStepsRevealed && followUpCorrect));
    return {
      strategyChoice,
      revealedSteps,
      totalSteps,
      allStepsRevealed,
      followUpChoice,
      followUpCorrect,
      strategyCorrect: strategyChoice !== null && item.strategyCheck && strategyChoice === item.strategyCheck.correctIndex,
      completed
    };
  }

  function getSectionTitle(moduleId, sectionIndex, fallbackTitle) {
    const contentMods = window.MAT3_CONTENT && Array.isArray(window.MAT3_CONTENT.modules) ? window.MAT3_CONTENT.modules : [];
    const mod = contentMods.find(m => m.id === moduleId);
    const sec = mod && Array.isArray(mod.sections) ? mod.sections[sectionIndex] : null;
    if (sec && sec.title) return sec.title;
    return fallbackTitle || `${sectionIndex + 1}. bölüm`;
  }

  function filterItems(items, st, progress) {
    return items.filter(item => {
      if (st.module !== 'all' && item.moduleId !== st.module) return false;
      if (st.difficulty !== 'all' && item.difficulty !== st.difficulty) return false;
      if (st.status !== 'all') {
        const done = lessonState(progress, item).completed;
        if (st.status === 'done' && !done) return false;
        if (st.status === 'todo' && done) return false;
      }
      return true;
    });
  }

  // --- HTML oluşturucular ---
  function renderModuleCards(mods, allItems, st, progress) {
    return `<section class="sio-module-section" aria-label="Modül yolları">
      <div class="sio-module-grid">
        ${mods.map((mod, idx) => {
          const modItems = allItems.filter(it => it.moduleId === mod.id);
          const doneCount = modItems.filter(it => lessonState(progress, it).completed).length;
          const pct = modItems.length ? Math.round((doneCount / modItems.length) * 100) : 0;
          const active = st.module === mod.id;
          const symbol = MODULE_SYMBOLS[mod.id] || '∫';
          return `<button type="button" class="sio-module-card sio-mod-tone-${(idx % 4) + 1}${active ? ' is-active' : ''}" data-sio-module="${esc(mod.id)}" aria-pressed="${active ? 'true' : 'false'}">
            <span class="sio-mod-top">
              <span class="sio-mod-symbol" aria-hidden="true">${esc(symbol)}</span>
              <span class="sio-mod-week">${esc(mod.week || '')}</span>
            </span>
            <strong class="sio-mod-title">${esc(mod.shortTitle || mod.title)}</strong>
            <span class="sio-mod-intro">${renderRichMath(mod.intro || '')}</span>
            <span class="sio-mod-foot">
              <span class="sio-mod-progress-label">${doneCount}/${modItems.length} tamamlandı</span>
              <span class="progress-track"><span style="width:${pct}%"></span></span>
            </span>
          </button>`;
        }).join('')}
      </div>
    </section>`;
  }

  function renderFilterChip(attr, value, label, active, count) {
    return `<button type="button" class="filter-btn sio-chip${active ? ' active' : ''}" data-sio-${attr}="${esc(value)}" aria-pressed="${active ? 'true' : 'false'}">${esc(label)}${count === undefined ? '' : ` <span>${count}</span>`}</button>`;
  }

  function renderFilterBar(mods, allItems, filteredItems, st, progress) {
    const inModule = st.module === 'all' ? allItems : allItems.filter(it => it.moduleId === st.module);
    const inModAndDiff = st.difficulty === 'all' ? inModule : inModule.filter(it => it.difficulty === st.difficulty);
    const todoCount = inModAndDiff.filter(it => !lessonState(progress, it).completed).length;
    const doneCount = inModAndDiff.length - todoCount;
    const filteredDone = filteredItems.filter(it => lessonState(progress, it).completed).length;
    const hasAnyProgress = Object.keys(progress.lessons || {}).length > 0;

    return `<section class="sio-filter-bar" aria-label="Ders filtreleri">
      <div class="sio-filter-row">
        <span class="sio-filter-label">Modül</span>
        <div class="filters">
          ${renderFilterChip('module', 'all', 'Tümü', st.module === 'all', allItems.length)}
          ${mods.map(mod => renderFilterChip(
            'module',
            mod.id,
            mod.shortTitle || mod.title,
            st.module === mod.id,
            allItems.filter(it => it.moduleId === mod.id).length
          )).join('')}
        </div>
      </div>
      <div class="sio-filter-row">
        <span class="sio-filter-label">Zorluk</span>
        <div class="filters">
          ${renderFilterChip('diff', 'all', 'Tümü', st.difficulty === 'all', inModule.length)}
          ${DIFF_ORDER.map(d => renderFilterChip(
            'diff',
            d,
            DIFF_LABELS[d],
            st.difficulty === d,
            inModule.filter(it => it.difficulty === d).length
          )).join('')}
        </div>
      </div>
      <div class="sio-filter-row">
        <span class="sio-filter-label">Durum</span>
        <div class="filters">
          ${renderFilterChip('status', 'all', 'Tümü', st.status === 'all', inModAndDiff.length)}
          ${renderFilterChip('status', 'todo', 'Kalanlar', st.status === 'todo', todoCount)}
          ${renderFilterChip('status', 'done', 'Tamamlananlar', st.status === 'done', doneCount)}
        </div>
      </div>
      <div class="sio-filter-meta">
        <p class="sio-count" role="status" aria-live="polite">${filteredItems.length} ders gösteriliyor · ${filteredDone} tamamlandı</p>
        ${hasAnyProgress ? '<button type="button" class="text-btn sio-reset-all-btn" data-sio-reset-all="1">İlerlemeyi sıfırla ↻</button>' : ''}
      </div>
    </section>`;
  }

  function renderRoadmapItem(item, ls, isActive) {
    const strategyState = ls.strategyChoice === null ? 'idle' : (ls.strategyCorrect ? 'done' : 'warn');
    const stepsState = ls.allStepsRevealed ? 'done' : (ls.revealedSteps > 0 ? 'partial' : 'idle');
    const followState = ls.followUpChoice === null ? 'idle' : (ls.followUpCorrect ? 'done' : 'warn');
    const diffLabel = DIFF_LABELS[item.difficulty] || item.difficulty;

    return `<li class="sio-road-li">
      <button type="button" class="sio-road-item${isActive ? ' is-active' : ''}${ls.completed ? ' is-completed' : ''}" data-sio-open="${esc(item.id)}" aria-expanded="${isActive ? 'true' : 'false'}"${isActive ? ` aria-current="true" aria-controls="sio-${esc(item.id)}"` : ''}>
        <span class="sio-road-num${ls.completed ? ' is-done' : ''}" aria-hidden="true">${ls.completed ? '✓' : `#${esc(item.order)}`}</span>
        <span class="sio-road-body">
          <span class="sio-road-head">
            <strong class="sio-road-title">${renderRichMath(item.title)}</strong>
          </span>
          <span class="sio-road-meta">
            <span class="diff-badge diff-${esc(item.difficulty)}">${esc(diffLabel)}</span>
            <span class="sio-road-min">~${Number(item.estimatedMinutes) || 8} dk</span>
            ${ls.completed ? '<span class="sio-road-done-pill">Tamamlandı ✓</span>' : ''}
          </span>
          <span class="sio-road-section">${esc(item.sectionRef && item.sectionRef.sectionTitle ? item.sectionRef.sectionTitle : '')}</span>
          <span class="sio-road-pills" aria-label="Aşama durumu">
            <span class="sio-mini-pill is-${strategyState}">Yöntem</span>
            <span class="sio-mini-pill is-${stepsState}">Adımlar ${ls.revealedSteps}/${ls.totalSteps}</span>
            <span class="sio-mini-pill is-${followState}">Pekiştirme</span>
          </span>
        </span>
      </button>
    </li>`;
  }

  const ROADMAP_SERIES = [
    { min: 1, max: 7, cls: 'sio-road-series', label: 'Temel Seri (1–7)' },
    { min: 8, max: 14, cls: 'sio-road-series sio-road-series-deep', label: 'Derinleştirme Serisi (8–14)' },
    { min: 15, max: Infinity, cls: 'sio-road-series sio-road-series-exam', label: 'Sınav Provası Serisi (15–21)' }
  ];

  function seriesIndexOf(it) {
    const ord = Number(it.order);
    if (!Number.isFinite(ord)) return -1;
    return ROADMAP_SERIES.findIndex(sr => ord >= sr.min && ord <= sr.max);
  }

  function renderRoadmapList(items, progress, activeId) {
    const present = new Set(items.map(seriesIndexOf).filter(i => i >= 0));
    const showSeries = present.size > 1;

    const shown = new Set();
    const rows = [];

    for (const it of items) {
      if (showSeries) {
        const si = seriesIndexOf(it);
        if (si >= 0 && !shown.has(si)) {
          shown.add(si);
          const sr = ROADMAP_SERIES[si];
          rows.push(`<li class="${sr.cls}" role="presentation"><span class="sio-road-series-label">${sr.label}</span></li>`);
        }
      }
      rows.push(renderRoadmapItem(it, lessonState(progress, it), it.id === activeId));
    }

    return `<ol class="sio-road-list">${rows.join('')}</ol>`;
  }

  function renderRoadmap(filteredItems, mods, st, progress, activeId) {
    const modMap = {};
    for (const m of mods) modMap[m.id] = m;

    let inner = '';
    if (st.module === 'all') {
      const groups = mods
        .map(mod => ({ mod, items: filteredItems.filter(it => it.moduleId === mod.id) }))
        .filter(g => g.items.length > 0);
      inner = groups.map(g => {
        const done = g.items.filter(it => lessonState(progress, it).completed).length;
        return `<div class="sio-road-group">
          <div class="sio-road-group-head">
            <h3>${esc(g.mod.shortTitle || g.mod.title)}</h3>
            <span>${done}/${g.items.length}</span>
          </div>
          ${renderRoadmapList(g.items, progress, activeId)}
        </div>`;
      }).join('');
    } else {
      const currentMod = modMap[st.module];
      const done = filteredItems.filter(it => lessonState(progress, it).completed).length;
      inner = `<div class="sio-road-group">
        <div class="sio-road-group-head">
          <h3>${esc(currentMod ? (currentMod.shortTitle || currentMod.title) : 'Ders listesi')}</h3>
          <span>${done}/${filteredItems.length}</span>
        </div>
        ${renderRoadmapList(filteredItems, progress, activeId)}
      </div>`;
    }

    return `<aside class="sio-roadmap-panel" aria-label="Ders yol haritası">
      <div class="sio-roadmap-top">
        <span class="eyebrow">DERS YOL HARİTASI</span>
        <span class="sio-roadmap-hint">Bir soru seç ve 3 adımla çöz</span>
      </div>
      ${inner}
    </aside>`;
  }

  function renderChoiceOptions(itemId, dataAttr, options, selectedIdx, correctIdx) {
    const hasAnswered = selectedIdx !== null;
    return `<div class="quiz-options sio-options" role="group" aria-label="Seçenekler">
      ${(options || []).map((opt, idx) => {
        let cls = 'option sio-option';
        if (hasAnswered) {
          if (idx === correctIdx) cls += ' correct';
          else if (idx === selectedIdx) cls += ' incorrect';
        }
        return `<button type="button" class="${cls}" data-sio-${dataAttr}="${esc(itemId)}" data-sio-choice="${idx}" aria-pressed="${selectedIdx === idx ? 'true' : 'false'}">
          <span class="option-letter">${OPTION_LETTERS[idx] || String(idx + 1)}</span>
          <span class="sio-option-text">${renderRichMath(opt)}</span>
        </button>`;
      }).join('')}
    </div>`;
  }

  function renderStage1(item, ls) {
    const sc = item.strategyCheck;
    if (!sc) return '';
    const hasAnswered = ls.strategyChoice !== null;
    const isCorrect = ls.strategyCorrect;

    return `<section class="sio-stage sio-stage-strategy" aria-labelledby="sio-st1-${esc(item.id)}">
      <div class="sio-stage-head">
        <span class="sio-stage-badge${isCorrect ? ' is-done' : ''}">1</span>
        <div>
          <h3 id="sio-st1-${esc(item.id)}">1. Adım: Hangi Yöntem / İlk Adım?</h3>
          <p class="sio-stage-sub">Hesaba başlamadan önce en kritik yapısal kararı seç.</p>
        </div>
      </div>
      <p class="sio-stage-prompt">${renderRichMath(sc.prompt)}</p>
      ${sc.math ? renderDisplayLatex(sc.math) : ''}
      ${renderChoiceOptions(item.id, 'strategy', sc.options, ls.strategyChoice, sc.correctIndex)}
      ${hasAnswered ? `<div class="feedback sio-feedback${isCorrect ? '' : ' wrong'}" role="status">
        <strong>${isCorrect ? 'Doğru strateji! İlk hamleyi netleştirdin.' : 'Bu yaklaşımda kritik bir tuzak var — birlikte bakalım.'}</strong>
        <p>${renderRichMath(sc.explanation)}</p>
      </div>
      <div class="sio-stage-actions">
        ${!isCorrect ? `<button type="button" class="text-btn" data-sio-strategy-retry="${esc(item.id)}">Yöntem sorusunu tekrar dene ↻</button>` : ''}
        ${ls.revealedSteps === 0 ? `<button type="button" class="secondary-btn" data-sio-step-next="${esc(item.id)}">2. adıma geç: İlk adımı aç ↓</button>` : ''}
      </div>` : ''}
    </section>`;
  }

  function renderStage2(item, ls) {
    const steps = Array.isArray(item.steps) ? item.steps : [];
    const shown = steps.slice(0, ls.revealedSteps);
    const remaining = steps.length - ls.revealedSteps;

    const emptyHint = ls.strategyChoice === null
      ? 'Önce yukarıdaki 1. adımda yöntem kararını denemen öğrenmeyi güçlendirir; istersen doğrudan ilk adımı açarak da ilerleyebilirsin.'
      : 'Stratejiyi gördün. Şimdi çözüm adımlarını sırayla açıp her adımın arkasındaki mantığı ve kuralı incele.';

    return `<section class="sio-stage sio-stage-steps" aria-labelledby="sio-st2-${esc(item.id)}">
      <div class="sio-stage-head">
        <span class="sio-stage-badge${ls.allStepsRevealed ? ' is-done' : ''}">2</span>
        <div>
          <h3 id="sio-st2-${esc(item.id)}">2. Adım: Gerekçeli Adım Adım Çözüm</h3>
          <p class="sio-stage-sub">Her adımı sırayla aç: önce “neden?”, sonra kural ve sık yapılan tuzak.</p>
        </div>
        <span class="sio-stage-counter">${ls.revealedSteps} / ${steps.length} adım</span>
      </div>

      ${shown.length === 0
        ? `<div class="sio-steps-empty"><p>${esc(emptyHint)}</p></div>`
        : `<ol class="sio-steps-list">
          ${shown.map((step, idx) => `<li class="sio-step-card">
            <div class="sio-step-head">
              <span class="sio-step-kicker">ADIM ${String(idx + 1).padStart(2, '0')} / ${String(steps.length).padStart(2, '0')}</span>
              <h4>${renderRichMath(step.title)}</h4>
            </div>
            ${step.math ? renderDisplayLatex(step.math) : ''}
            <div class="sio-step-why">
              <span class="sio-callout-label">Neden bu adım?</span>
              <p>${renderRichMath(step.why)}</p>
            </div>
            <div class="sio-step-rule">
              <span class="sio-callout-label">Temel Kural</span>
              <p>${renderRichMath(step.rule)}</p>
            </div>
            ${step.pitfall ? `<div class="sio-step-pitfall">
              <span class="sio-callout-label">Sık Yapılan Hata / Tuzak</span>
              <p>${renderRichMath(step.pitfall)}</p>
            </div>` : ''}
          </li>`).join('')}
        </ol>`
      }

      <div class="sio-step-controls">
        ${remaining > 0 ? `<button type="button" class="primary-btn" data-sio-step-next="${esc(item.id)}">${ls.revealedSteps === 0 ? `1. adımı aç (0/${steps.length})` : `Sonraki adımı gör (${ls.revealedSteps}/${steps.length})`}</button>` : ''}
        ${remaining > 0 ? `<button type="button" class="secondary-btn" data-sio-step-all="${esc(item.id)}">Tüm adımları aç</button>` : ''}
        ${ls.revealedSteps > 0 ? `<button type="button" class="text-btn" data-sio-step-hide="${esc(item.id)}">Adımları gizle</button>` : ''}
      </div>

      ${ls.allStepsRevealed ? `<div class="sio-answer-box">
        <span class="sio-callout-label">Sonuç</span>
        ${renderDisplayLatex(item.answerLatex)}
      </div>
      <div class="sio-takeaway-box">
        <span class="sio-callout-label">Ne Öğrendik? (Çıkarım)</span>
        <p>${renderRichMath(item.takeaway)}</p>
      </div>` : ''}
    </section>`;
  }

  function renderStage3(item, ls, st, nextItem) {
    const fc = item.followUpCheck;
    if (!fc) return '';
    const isOpen = ls.allStepsRevealed || Boolean(st.followUpOpen[item.id]) || ls.followUpChoice !== null;
    const hasAnswered = ls.followUpChoice !== null;
    const isCorrect = ls.followUpCorrect;

    return `<section class="sio-stage sio-stage-followup" aria-labelledby="sio-st3-${esc(item.id)}">
      <div class="sio-stage-head">
        <span class="sio-stage-badge${ls.completed ? ' is-done' : ''}">3</span>
        <div>
          <h3 id="sio-st3-${esc(item.id)}">3. Adım: Pekiştirme Sorusu</h3>
          <p class="sio-stage-sub">Öğrendiğin fikri küçük bir varyasyon üzerinde hemen uygula.</p>
        </div>
      </div>

      ${!isOpen ? `<div class="sio-followup-teaser">
        <p>Tüm çözüm adımlarını incelediğinde pekiştirme sorusu otomatik açılır. Hazır hissediyorsan şimdi de deneyebilirsin.</p>
        <button type="button" class="secondary-btn" data-sio-followup-open="${esc(item.id)}">Pekiştirme sorusunu aç</button>
      </div>` : `
        <p class="sio-stage-prompt">${renderRichMath(fc.prompt)}</p>
        ${fc.math ? renderDisplayLatex(fc.math) : ''}
        ${renderChoiceOptions(item.id, 'followup', fc.options, ls.followUpChoice, fc.correctIndex)}
        ${hasAnswered ? `<div class="feedback sio-feedback${isCorrect ? '' : ' wrong'}" role="status">
          <strong>${isCorrect
            ? (ls.completed ? 'Mükemmel! Pekiştirme sorusunu doğru yanıtladın ve dersi tamamladın.' : 'Doğru yanıt! Dersi tamamlamak için kalan çözüm adımlarını da aç.')
            : 'Henüz tam oturmamış olabilir — açıklamayı inceleyip tekrar dene.'}</strong>
          <p>${renderRichMath(fc.explanation)}</p>
        </div>` : ''}
        ${hasAnswered && !isCorrect ? `<div class="sio-stage-actions">
          <button type="button" class="text-btn" data-sio-followup-retry="${esc(item.id)}">Pekiştirme sorusunu tekrar dene ↻</button>
        </div>` : ''}
        ${ls.completed ? `<div class="sio-complete-banner" role="status">
          <div>
            <strong>✓ Bu ders tamamlandı!</strong>
            <span>Kavram, çözüm gerekçesi ve pekiştirme adımları kaydedildi.</span>
          </div>
          ${nextItem ? `<button type="button" class="primary-btn" data-sio-open="${esc(nextItem.id)}">Sonraki soruya geç →</button>` : ''}
        </div>` : ''}
      `}
    </section>`;
  }

  function renderActiveLesson(item, mod, ls, st, prevItem, nextItem) {
    const diffLabel = DIFF_LABELS[item.difficulty] || item.difficulty;
    const secIdx = item.sectionRef ? Number(item.sectionRef.sectionIndex) : 0;
    const secTitle = item.sectionRef && item.sectionRef.sectionTitle
      ? item.sectionRef.sectionTitle
      : getSectionTitle(item.moduleId, secIdx);
    const related = Array.isArray(item.relatedSections)
      ? item.relatedSections.filter(idx => Number.isInteger(idx) && idx !== secIdx)
      : [];

    const st1Done = ls.strategyCorrect;
    const st1Tried = ls.strategyChoice !== null && !st1Done;
    const st2Done = ls.allStepsRevealed;
    const st3Done = ls.completed;

    return `<article class="sio-lesson" id="sio-${esc(item.id)}" aria-labelledby="sio-title-${esc(item.id)}">
      <header class="sio-lesson-header">
        <div class="sio-lesson-badges">
          <span class="pill">DERS ${esc(String(item.order).padStart(2, '0'))}</span>
          ${mod ? `<span class="sio-mod-tag">${esc(mod.shortTitle || mod.title)} · ${esc(mod.week || '')}</span>` : ''}
          <span class="diff-badge diff-${esc(item.difficulty)}">${esc(diffLabel)}</span>
          <span class="sio-time-tag">~${Number(item.estimatedMinutes) || 8} dk</span>
          ${ls.completed ? '<span class="sio-done-badge">✓ Tamamlandı</span>' : ''}
        </div>
        <h2 id="sio-title-${esc(item.id)}" tabindex="-1">${renderRichMath(item.title)}</h2>
        ${item.prerequisiteConcept ? `<div class="sio-prereq">
          <span class="sio-prereq-label">Ön bilgi</span>
          <span>${renderRichMath(item.prerequisiteConcept)}</span>
        </div>` : ''}
      </header>

      <div class="sio-concept-box">
        <span class="sio-callout-label">Bu soruda ne öğreneceksin?</span>
        <p>${renderRichMath(item.conceptSummary)}</p>
        <div class="sio-theory-links">
          <a class="sio-theory-link" href="#module/${esc(item.moduleId)}/${secIdx}">Konu anlatımına git: ${esc(secTitle)} →</a>
          ${related.map(rIdx => `<a class="sio-related-link" href="#module/${esc(item.moduleId)}/${rIdx}">İlgili bölüm: ${esc(getSectionTitle(item.moduleId, rIdx))} →</a>`).join('')}
        </div>
      </div>

      <ol class="sio-stage-strip" aria-label="Ders aşamaları">
        <li class="${st1Done ? 'is-done' : st1Tried ? 'is-warn' : 'is-current'}"><span>1</span> Yöntem seçimi</li>
        <li class="${st2Done ? 'is-done' : ls.revealedSteps > 0 ? 'is-current' : ''}"><span>2</span> Adımlar (${ls.revealedSteps}/${ls.totalSteps})</li>
        <li class="${st3Done ? 'is-done' : ls.followUpChoice !== null ? 'is-warn' : st2Done ? 'is-current' : ''}"><span>3</span> Pekiştirme</li>
      </ol>

      <section class="sio-problem-box" aria-label="Problem metni">
        <span class="eyebrow">PROBLEM</span>
        <div class="sio-problem-prompt">${renderRichMath(item.prompt)}</div>
        ${item.promptLatex ? renderDisplayLatex(item.promptLatex) : ''}
        ${item.sourceTag ? `<p class="sio-source-tag">${esc(item.sourceTag)}</p>` : ''}
      </section>

      ${renderStage1(item, ls)}
      ${renderStage2(item, ls)}
      ${renderStage3(item, ls, st, nextItem)}

      <footer class="sio-lesson-footer">
        <div class="sio-nav-prev">
          ${prevItem ? `<button type="button" class="secondary-btn" data-sio-open="${esc(prevItem.id)}">← Önceki soru</button>` : '<span></span>'}
        </div>
        <button type="button" class="text-btn sio-reset-lesson-btn" data-sio-reset-lesson="${esc(item.id)}">Dersi sıfırla ↻</button>
        <div class="sio-nav-next">
          ${nextItem ? `<button type="button" class="primary-btn" data-sio-open="${esc(nextItem.id)}">Sonraki soru →</button>` : '<span></span>'}
        </div>
      </footer>
    </article>`;
  }

  function render(data, routeModuleId, routeItemId) {
    if (!data || !Array.isArray(data.items) || data.items.length === 0) {
      return '<div class="empty-state" role="alert">Soru ile Öğren içeriği yüklenemedi.</div>';
    }

    const st = stateOf(data);
    const mods = getOrderedModules(data);
    const allItems = getOrderedItems(data);
    const progress = loadProgress();

    // Rota parametrelerini uygula (derin bağlantı desteği)
    if (routeModuleId) {
      if (routeModuleId === 'all') {
        st.module = 'all';
        st.difficulty = 'all';
        st.status = 'all';
      } else if (data.modules && data.modules[routeModuleId]) {
        st.module = routeModuleId;
        st.difficulty = 'all';
        st.status = 'all';
      } else {
        const directItem = allItems.find(it => it.id === routeModuleId);
        if (directItem) {
          st.module = directItem.moduleId;
          st.difficulty = 'all';
          st.status = 'all';
          st.activeId = directItem.id;
        } else {
          st.module = 'all';
          st.difficulty = 'all';
          st.status = 'all';
        }
      }
    }
    if (routeItemId) {
      const targetItem = allItems.find(it => it.id === routeItemId);
      if (targetItem) {
        st.module = targetItem.moduleId;
        st.difficulty = 'all';
        st.status = 'all';
        st.activeId = targetItem.id;
      }
    }

    // Genel istatistikler
    const totalCount = allItems.length;
    let completedCount = 0;
    let strategyAnsweredCount = 0;
    let followUpMasteredCount = 0;
    for (const item of allItems) {
      const ls = lessonState(progress, item);
      if (ls.completed) completedCount++;
      if (ls.strategyChoice !== null) strategyAnsweredCount++;
      if (ls.followUpCorrect) followUpMasteredCount++;
    }

    const filteredItems = filterItems(allItems, st, progress);
    let activeItem = filteredItems.find(it => it.id === st.activeId) || null;
    if (!activeItem && filteredItems.length > 0) {
      activeItem = filteredItems.find(it => !lessonState(progress, it).completed) || filteredItems[0];
      st.activeId = activeItem.id;
    }

    const activeIndex = activeItem ? filteredItems.findIndex(it => it.id === activeItem.id) : -1;
    const prevItem = activeIndex > 0 ? filteredItems[activeIndex - 1] : null;
    const nextItem = activeIndex >= 0 && activeIndex < filteredItems.length - 1 ? filteredItems[activeIndex + 1] : null;
    const activeMod = activeItem && data.modules ? data.modules[activeItem.moduleId] : null;
    const activeLS = activeItem ? lessonState(progress, activeItem) : null;

    return `<div class="sio-page">
      <div class="page-heading">
        <div>
          <h1>Soru ile Öğren</h1>
          <p>Her soru bir mini ders: önce yöntemi seç, sonra gerekçeli adımları aç, pekiştirme sorusuyla kavra.</p>
        </div>
        <span class="small-badge">9–15. hafta · 2. Vize &amp; Final</span>
      </div>

      <section class="sio-intro-banner" aria-label="Çalışma yöntemi">
        <div class="sio-intro-copy">
          <span class="eyebrow">REHBERLİ PROBLEM ÇÖZME · 4 MODÜL</span>
          <p>Bu bölüm <strong>9–15. haftaların (2. Vize ve Final)</strong> dört temel integral modülünü (İki katlı, Kutupsal · Jakobiyen, Üç katlı, Eğrisel · Green) soru çözerek öğretmek için tasarlandı. Cevap anahtarı gibi okumak yerine 3 aşamalı akışı izle:</p>
        </div>
        <ol class="sio-method-steps">
          <li><strong>1. Yöntem seç</strong><span>Hesaba girmeden doğru koordinat veya teoremi belirle.</span></li>
          <li><strong>2. Adımları aç</strong><span>Her adımda “neden?”, temel kural ve sık yapılan tuzağı gör.</span></li>
          <li><strong>3. Pekiştir</strong><span>Varyasyon sorusunu doğru yanıtlayıp dersi tamamla.</span></li>
        </ol>
      </section>

      <div class="stats sio-stats">
        <div class="stat">
          <span class="stat-icon" aria-hidden="true">✓</span>
          <div>
            <div class="stat-number">${completedCount}<small>/ ${totalCount}</small></div>
            <div class="stat-label">Tamamlanan ders</div>
          </div>
        </div>
        <div class="stat">
          <span class="stat-icon" aria-hidden="true">1</span>
          <div>
            <div class="stat-number">${strategyAnsweredCount}<small>/ ${totalCount}</small></div>
            <div class="stat-label">Yöntem kontrolü yanıtlandı</div>
          </div>
        </div>
        <div class="stat">
          <span class="stat-icon" aria-hidden="true">★</span>
          <div>
            <div class="stat-number">${followUpMasteredCount}<small>/ ${totalCount}</small></div>
            <div class="stat-label">Pekiştirme başarısı</div>
          </div>
        </div>
      </div>

      ${renderModuleCards(mods, allItems, st, progress)}
      ${renderFilterBar(mods, allItems, filteredItems, st, progress)}

      ${filteredItems.length === 0
        ? `<div class="empty-state sio-empty">
            <p>Bu filtre kombinasyonuyla eşleşen ders bulunamadı.</p>
            <button type="button" class="secondary-btn" data-sio-clear-filters="1">Filtreleri temizle</button>
          </div>`
        : `<div class="sio-workspace">
            ${renderRoadmap(filteredItems, mods, st, progress, activeItem ? activeItem.id : null)}
            <div class="sio-lesson-panel">
              ${activeItem ? renderActiveLesson(activeItem, activeMod, activeLS, st, prevItem, nextItem) : ''}
            </div>
          </div>`
      }
    </div>`;
  }

  function focusOpenedLesson(itemId) {
    if (typeof document === 'undefined' || !itemId) return;
    const el = document.getElementById(`sio-${itemId}`);
    if (!el) return;
    if (typeof el.scrollIntoView === 'function') {
      const reduced = typeof window !== 'undefined' &&
        typeof window.matchMedia === 'function' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      el.scrollIntoView({ behavior: reduced ? 'instant' : 'smooth', block: 'start' });
    }
    const heading = el.querySelector('h2');
    if (heading && typeof heading.focus === 'function') {
      heading.setAttribute('tabindex', '-1');
      heading.focus({ preventScroll: true });
    }
  }

  function click(btn, data, rerender, toast) {
    const d = btn && btn.dataset;
    if (!d || !data) return false;
    const isSio = Object.keys(d).some(k => k.startsWith('sio'));
    if (!isSio) return false;

    const st = stateOf(data);
    const items = getOrderedItems(data);
    const findItem = id => items.find(it => it.id === id);

    // Filtre ve gezinme aksiyonları
    if (d.sioModule !== undefined) {
      st.module = d.sioModule;
      const progress = loadProgress();
      const visible = filterItems(items, st, progress);
      if (!visible.some(it => it.id === st.activeId)) {
        const firstNext = visible.find(it => !lessonState(progress, it).completed) || visible[0];
        st.activeId = firstNext ? firstNext.id : null;
      }
      rerender();
      return true;
    }

    if (d.sioDiff !== undefined) {
      st.difficulty = d.sioDiff;
      rerender();
      return true;
    }

    if (d.sioStatus !== undefined) {
      st.status = d.sioStatus;
      rerender();
      return true;
    }

    if (d.sioClearFilters !== undefined) {
      st.module = 'all';
      st.difficulty = 'all';
      st.status = 'all';
      rerender();
      return true;
    }

    if (d.sioOpen !== undefined) {
      const target = findItem(d.sioOpen);
      if (target) {
        st.activeId = target.id;
        rerender();
        focusOpenedLesson(target.id);
      }
      return true;
    }

    if (d.sioFollowupOpen !== undefined) {
      st.followUpOpen[d.sioFollowupOpen] = true;
      rerender();
      return true;
    }

    if (d.sioResetAll !== undefined) {
      if (typeof window.confirm === 'function' && !window.confirm('Soru ile Öğren bölümündeki tüm ilerlemen sıfırlansın mı?')) {
        return true;
      }
      resetAll();
      st.followUpOpen = {};
      rerender();
      if (typeof toast === 'function') toast('Soru ile Öğren ilerlemesi sıfırlandı.');
      return true;
    }

    if (d.sioResetLesson !== undefined) {
      const id = d.sioResetLesson;
      const progress = loadProgress();
      delete progress.lessons[id];
      delete st.followUpOpen[id];
      saveProgress(progress);
      rerender();
      if (typeof toast === 'function') toast('Ders ilerlemesi sıfırlandı.');
      return true;
    }

    // Ders içi 3 aşamalı etkileşimler
    if (d.sioStrategy !== undefined) {
      const item = findItem(d.sioStrategy);
      const choice = Number(d.sioChoice);
      if (!item || !Number.isInteger(choice) || choice < 0 || choice >= 4) return true;
      const progress = loadProgress();
      const entry = progress.lessons[item.id] || {};
      entry.strategyChoice = choice;
      progress.lessons[item.id] = entry;
      const savedOk = saveProgress(progress);
      rerender();
      if (!savedOk && typeof toast === 'function') {
        toast('İlerleme bu oturumda tutuluyor; tarayıcı kaydetmeye izin vermedi.');
      }
      return true;
    }

    if (d.sioStrategyRetry !== undefined) {
      const item = findItem(d.sioStrategyRetry);
      if (!item) return true;
      const progress = loadProgress();
      if (progress.lessons[item.id]) {
        delete progress.lessons[item.id].strategyChoice;
      }
      saveProgress(progress);
      rerender();
      return true;
    }

    if (d.sioStepNext !== undefined || d.sioStepAll !== undefined || d.sioStepHide !== undefined) {
      const id = d.sioStepNext || d.sioStepAll || d.sioStepHide;
      const item = findItem(id);
      if (!item) return true;
      const totalSteps = Array.isArray(item.steps) ? item.steps.length : 0;
      const progress = loadProgress();
      const wasDone = lessonState(progress, item).completed;
      const entry = progress.lessons[item.id] || {};
      const current = Number.isInteger(entry.revealedSteps) ? entry.revealedSteps : 0;

      if (d.sioStepNext !== undefined) {
        entry.revealedSteps = Math.min(totalSteps, current + 1);
      } else if (d.sioStepAll !== undefined) {
        entry.revealedSteps = totalSteps;
      } else {
        entry.revealedSteps = 0;
      }

      const nowDone = totalSteps > 0 &&
        entry.revealedSteps >= totalSteps &&
        Number.isInteger(entry.followUpChoice) &&
        item.followUpCheck &&
        entry.followUpChoice === item.followUpCheck.correctIndex;
      if (nowDone) entry.completed = true;
      else delete entry.completed;

      progress.lessons[item.id] = entry;
      const savedOk = saveProgress(progress);
      rerender();
      if (!savedOk && typeof toast === 'function') {
        toast('İlerleme bu oturumda tutuluyor; tarayıcı kaydetmeye izin vermedi.');
      } else if (!wasDone && nowDone && typeof toast === 'function') {
        toast('Tebrikler! Ders tamamlandı.');
      }
      return true;
    }

    if (d.sioFollowup !== undefined) {
      const item = findItem(d.sioFollowup);
      const choice = Number(d.sioChoice);
      if (!item || !Number.isInteger(choice) || choice < 0 || choice >= 4) return true;
      const totalSteps = Array.isArray(item.steps) ? item.steps.length : 0;
      const progress = loadProgress();
      const wasDone = lessonState(progress, item).completed;
      const entry = progress.lessons[item.id] || {};
      entry.followUpChoice = choice;
      const revealed = Number.isInteger(entry.revealedSteps) ? entry.revealedSteps : 0;
      const nowDone = totalSteps > 0 &&
        revealed >= totalSteps &&
        item.followUpCheck &&
        choice === item.followUpCheck.correctIndex;
      if (nowDone) entry.completed = true;
      else delete entry.completed;

      progress.lessons[item.id] = entry;
      const savedOk = saveProgress(progress);
      rerender();
      if (!savedOk && typeof toast === 'function') {
        toast('İlerleme bu oturumda tutuluyor; tarayıcı kaydetmeye izin vermedi.');
      } else if (!wasDone && nowDone && typeof toast === 'function') {
        toast('Tebrikler! Ders tamamlandı.');
      }
      return true;
    }

    if (d.sioFollowupRetry !== undefined) {
      const item = findItem(d.sioFollowupRetry);
      if (!item) return true;
      const progress = loadProgress();
      if (progress.lessons[item.id]) {
        delete progress.lessons[item.id].followUpChoice;
        delete progress.lessons[item.id].completed;
      }
      saveProgress(progress);
      rerender();
      return true;
    }

    return false;
  }

  window.MAT3_SORU_ILE_OGREN_VIEW = {
    render,
    click,
    resetAll,
    renderRichMath,
    renderDisplayLatex,
    STORAGE_KEY
  };
})();
