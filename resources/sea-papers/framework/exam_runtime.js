/**
 * ============================================================================
 * T&T SEA Interactive Past Paper — Minimalist Standalone Exam Runtime (DRY)
 *
 * Powers every compiled self-contained SEA Mathematics HTML past paper:
 *  - Original Exam + N Distinct Non-Repeating Drill Sets (default: 60 drills = 61 versions)
 *  - Per-question Fisher-Yates shuffle deck (all drills seen before any repeat)
 *  - Official T&T MOE SEA Syllabus Objective badges & interactive modal
 *  - Auto-grading for numbers, fractions, mixed numbers, text, pairs, multi-field,
 *    interactive symmetry grids, and open-ended rubric self-check
 *  - Worked solutions drawer, 75-minute timer, localStorage, and clean Print CSS
 * ============================================================================
 */

(function initSeaExamRuntime() {
  'use strict';

  const PAPER = window.__SEA_PAPER__;
  const SYLLABUS = window.__SEA_SYLLABUS__;
  if (!PAPER) return;

  // Compare mode (?compare=1) hides all interactive chrome for 1:1 visual audits
  if (new URLSearchParams(window.location.search).get('compare') === '1') {
    document.body.classList.add('compare-mode');
  }

  const STORAGE_KEY = `tt_sea_exam_${PAPER.year}_math_v2`;

  // Active variant index per question: 0 = Original Exam, 1..15 = Drill variants
  const activeVariant = {};
  // Fisher-Yates non-repeating shuffle deck per question (exhausts all 15 before refilling)
  const shuffleDecks = {};
  // Interactive Q-level symmetry drawings (if a paper includes symmetry_grid questions)
  const symDrawings = {};

  PAPER.questions.forEach((q) => {
    activeVariant[q.id] = 0;
    shuffleDecks[q.id] = [];
  });

  // --------------------------------------------------------------------------
  // Number, Fraction & Answer Parsing Helpers
  // --------------------------------------------------------------------------
  function parseNum(raw) {
    if (raw === null || raw === undefined) return null;
    const s = String(raw).trim().replace(/[$,\s]/g, '').replace(/%$/, '');
    if (!s) return null;
    const n = Number(s);
    return Number.isFinite(n) ? n : null;
  }

  function parseMixed(raw) {
    if (raw === null || raw === undefined) return null;
    const s = String(raw).trim().replace(/\s+/g, ' ');
    if (!s) return null;
    let m = s.match(/^(-?\d+)\s+(\d+)\s*\/\s*(\d+)$/);
    if (m) {
      const den = parseInt(m[3], 10);
      if (!den) return null;
      const w = parseInt(m[1], 10);
      return w + (w < 0 ? -1 : 1) * (parseInt(m[2], 10) / den);
    }
    m = s.match(/^(-?\d+)\s*\/\s*(\d+)$/);
    if (m) {
      const den = parseInt(m[2], 10);
      return den ? parseInt(m[1], 10) / den : null;
    }
    return parseNum(s);
  }

  /** Draws the next non-repeating drill index (1..drills) using a Fisher-Yates bag */
  function nextFromDeck(qid) {
    const q = PAPER.questions.find((x) => x.id === qid);
    const drillCount = Math.max(1, (q?.variants?.length || 16) - 1);
    let deck = shuffleDecks[qid];
    if (!deck || deck.length === 0) {
      deck = Array.from({ length: drillCount }, (_, i) => i + 1);
      for (let i = deck.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [deck[i], deck[j]] = [deck[j], deck[i]];
      }
      // Avoid immediately repeating the currently displayed variant across refill boundary
      if (deck.length > 1 && deck[deck.length - 1] === activeVariant[qid]) {
        [deck[0], deck[deck.length - 1]] = [deck[deck.length - 1], deck[0]];
      }
      shuffleDecks[qid] = deck;
    }
    return deck.pop();
  }

  // --------------------------------------------------------------------------
  // Render a Single Question (for Original or any Drill Variant 1..N)
  // --------------------------------------------------------------------------
  function getVariantData(q, vIdx) {
    const total = q.variants.length;
    const idx = ((vIdx % total) + total) % total;
    const raw = q.variants[idx];
    // Each question's `render(v, SVG_LIB)` returns { promptHtml, diagramHtml, answer, solutionHtml }
    return q.render(raw, SVG_LIB);
  }

  function renderQuestion(q, vIdx, clearInput = true) {
    const total = q.variants.length;
    const drillCount = total - 1;
    const idx = ((vIdx % total) + total) % total;
    activeVariant[q.id] = idx;
    const data = getVariantData(q, idx);
    const block = document.getElementById(q.id);
    if (!block) return;

    block.querySelector('.q-prompt-slot').innerHTML = data.promptHtml || '';
    const diagSlot = block.querySelector('.q-diagram-slot');
    if (diagSlot) diagSlot.innerHTML = data.diagramHtml || '';

    const solSlot = block.querySelector('.solution-drawer');
    if (solSlot) solSlot.innerHTML = data.solutionHtml || '';

    // Update per-question drill badge
    const lbl = block.querySelector('.qd-lbl');
    if (lbl) {
      lbl.textContent = idx === 0 ? `${PAPER.year} Orig` : `Drill ${idx}/${drillCount}`;
      lbl.classList.toggle('is-drill', idx > 0);
    }

    // Store active verified answer payload on the element for live grading
    block._activeAnswer = data.answer;
    block._activeData = data;

    if (clearInput) {
      block.querySelectorAll('.ans-input').forEach((inp) => {
        inp.value = '';
        inp.classList.remove('input-correct', 'input-wrong');
      });
      const badge = block.querySelector('.grade-badge');
      if (badge) { badge.textContent = ''; badge.className = 'grade-badge'; }
      if (q.answerType === 'symmetry_grid') {
        symDrawings[q.id] = [];
        wireSymmetryGrid(q, data);
      }
    } else if (q.answerType === 'symmetry_grid') {
      wireSymmetryGrid(q, data);
    }
  }

  /** Interactive symmetry grid wiring for questions with `answerType: 'symmetry_grid'` */
  function wireSymmetryGrid(q, data) {
    const block = document.getElementById(q.id);
    const svg = block?.querySelector('.sym-svg');
    if (!svg) return;
    const hit = svg.querySelector('.sym-hit');
    const uLine = svg.querySelector('.sym-user');
    const uDots = svg.querySelector('.sym-dots');
    const ox = parseFloat(svg.dataset.ox), oy = parseFloat(svg.dataset.oy), cell = parseFloat(svg.dataset.cell);
    const minC = parseInt(svg.dataset.minc || '9', 10), maxC = parseInt(svg.dataset.maxc || '18', 10);
    const maxR = parseInt(svg.dataset.maxr || '11', 10);

    const redraw = () => {
      const pts = symDrawings[q.id] || [];
      uLine.setAttribute('points', pts.map(([c, r]) => `${ox + c * cell},${oy + r * cell}`).join(' '));
      uDots.innerHTML = pts.map(([c, r]) => `<circle cx="${ox + c * cell}" cy="${oy + r * cell}" r="3.6" fill="#1d4ed8"/>`).join('');
      updateProgress();
    };
    if (hit) {
      hit.onclick = (e) => {
        const pt = svg.createSVGPoint();
        pt.x = e.clientX; pt.y = e.clientY;
        const loc = pt.matrixTransform(svg.getScreenCTM().inverse());
        const c = Math.max(minC, Math.min(maxC, Math.round((loc.x - ox) / cell)));
        const r = Math.max(0, Math.min(maxR, Math.round((loc.y - oy) / cell)));
        const arr = symDrawings[q.id] || (symDrawings[q.id] = []);
        const last = arr[arr.length - 1];
        if (last && last[0] === c && last[1] === r) return;
        arr.push([c, r]);
        redraw();
      };
    }
    const btnUndo = block.querySelector('.sym-undo');
    const btnClear = block.querySelector('.sym-clear');
    if (btnUndo) btnUndo.onclick = () => { (symDrawings[q.id] || []).pop(); redraw(); };
    if (btnClear) btnClear.onclick = () => { symDrawings[q.id] = []; redraw(); };
    redraw();
  }

  // --------------------------------------------------------------------------
  // Grading Engine (Dynamic Across All 16 Versions)
  // --------------------------------------------------------------------------
  function readQuestionInput(q) {
    const block = document.getElementById(q.id);
    if (q.answerType === 'symmetry_grid') return symDrawings[q.id] || [];
    if (q.answerType === 'multi_field') {
      const obj = {};
      block.querySelectorAll('.ans-input[data-fkey]').forEach((el) => { obj[el.dataset.fkey] = el.value.trim(); });
      return obj;
    }
    if (q.answerType === 'unordered_pair') {
      const ins = [...block.querySelectorAll('.ans-input')];
      return [ins[0]?.value.trim() || '', ins[1]?.value.trim() || ''];
    }
    const inp = block.querySelector('.ans-input');
    return inp ? inp.value.trim() : '';
  }

  function isCorrect(q, userVal, expected) {
    const t = q.answerType || 'number';
    if (t === 'open_rubric') return null; // self-checked via worked solution
    if (t === 'number') {
      const g = parseNum(userVal);
      return g !== null && Math.abs(g - Number(expected)) < 1e-3;
    }
    if (t === 'mixed_number') {
      const raw = String(userVal || '').trim();
      const g = parseMixed(raw);
      const exp = typeof expected === 'object' ? expected.dec : parseMixed(expected);
      if (q.requireMixed && !/^\d+\s+\d+\s*\/\s*\d+$/.test(raw)) return false;
      return g !== null && Math.abs(g - exp) < 1e-3;
    }
    if (t === 'text') {
      const g = String(userVal || '').trim().toLowerCase();
      const list = Array.isArray(expected) ? expected : [expected];
      return list.some((a) => (a instanceof RegExp ? a.test(g) : g === String(a).trim().toLowerCase()));
    }
    if (t === 'unordered_pair') {
      const [a, b] = userVal.map((x) => String(x || '').trim().toUpperCase());
      const [e1, e2] = expected.map((x) => String(x).toUpperCase());
      return (a === e1 && b === e2) || (a === e2 && b === e1);
    }
    if (t === 'multi_field') {
      return Object.entries(expected).every(([k, exp]) => {
        if (exp === null || exp === undefined) return true; // open-ended sub-part (self-checked)
        const raw = userVal?.[k];
        if (typeof exp === 'number') {
          const g = parseNum(raw);
          return g !== null && Math.abs(g - exp) < 1e-3;
        }
        if (exp && typeof exp === 'object' && typeof exp.dec === 'number') {
          const g = parseMixed(raw);
          return g !== null && Math.abs(g - exp.dec) < 1e-3;
        }
        if (exp instanceof RegExp) return exp.test(String(raw || '').trim().toLowerCase());
        if (Array.isArray(exp)) {
          const g = String(raw || '').trim().toLowerCase();
          return exp.some((a) => (a instanceof RegExp ? a.test(g) : g === String(a).trim().toLowerCase()));
        }
        return String(raw || '').trim().toLowerCase() === String(exp).trim().toLowerCase();
      });
    }
    if (t === 'symmetry_grid') {
      const pts = (userVal || []).filter((p, i, arr) => i === 0 || p[0] !== arr[i - 1][0] || p[1] !== arr[i - 1][1]);
      const rev = [...expected].reverse();
      const eq = (a, b) => a.length === b.length && a.every((p, i) => p[0] === b[i][0] && p[1] === b[i][1]);
      return eq(pts, expected) || eq(pts, rev);
    }
    return false;
  }

  function gradeAll() {
    let autoEarned = 0, autoPossible = 0, openMarks = 0;
    const byStrand = { Number: [0, 0], Measurement: [0, 0], Geometry: [0, 0], Statistics: [0, 0] };

    PAPER.questions.forEach((q) => {
      const block = document.getElementById(q.id);
      const badge = block.querySelector('.grade-badge');
      const inputs = [...block.querySelectorAll('.ans-input')];
      const primaryObj = SYLLABUS[q.syllabusObj[0]];
      const strand = primaryObj ? primaryObj.strand : 'Number';

      const uVal = readQuestionInput(q);
      const res = isCorrect(q, uVal, block._activeAnswer);

      if (res === null) {
        openMarks += q.marks;
        if (badge) { badge.className = 'grade-badge info'; badge.textContent = `Self-check (${q.marks}m) — see solution`; }
        return;
      }

      autoPossible += q.marks;
      byStrand[strand][1] += q.marks;
      inputs.forEach((el) => el.classList.remove('input-correct', 'input-wrong'));

      if (res) {
        autoEarned += q.marks;
        byStrand[strand][0] += q.marks;
        inputs.forEach((el) => el.classList.add('input-correct'));
        if (badge) { badge.className = 'grade-badge ok'; badge.textContent = `✓ +${q.marks}`; }
      } else {
        const hasAny = Array.isArray(uVal) ? uVal.some(Boolean) : (typeof uVal === 'object' ? Object.values(uVal).some(Boolean) : Boolean(uVal));
        if (hasAny) inputs.forEach((el) => el.classList.add('input-wrong'));
        if (badge) { badge.className = 'grade-badge err'; badge.textContent = `✗ 0/${q.marks}`; }
      }
    });

    const pct = autoPossible ? Math.round((autoEarned / autoPossible) * 100) : 0;
    const strandCards = Object.entries(byStrand)
      .filter(([, [, tot]]) => tot > 0)
      .map(([st, [e, t]]) => `<div class="score-card"><div class="sc-lbl">${st}</div><div class="sc-val">${e} / ${t}</div></div>`)
      .join('');

    document.getElementById('score-grid').innerHTML = `
      <div class="score-card"><div class="sc-lbl">Auto-Graded</div><div class="sc-val">${autoEarned} / ${autoPossible} (${pct}%)</div></div>
      ${strandCards}
      ${openMarks ? `<div class="score-card"><div class="sc-lbl">Written Self-Check</div><div class="sc-val">${openMarks} marks</div></div>` : ''}
    `;
    document.getElementById('score-banner').classList.add('visible');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function updateProgress() {
    let done = 0;
    PAPER.questions.forEach((q) => {
      const u = readQuestionInput(q);
      const filled = q.answerType === 'symmetry_grid'
        ? (u.length >= 2)
        : Array.isArray(u) ? u.some(Boolean)
        : typeof u === 'object' ? Object.values(u).some(Boolean)
        : Boolean(u);
      if (filled) done++;
    });
    const chip = document.getElementById('progress-chip');
    if (chip) chip.textContent = `${done} / ${PAPER.questions.length} answered`;
  }

  // --------------------------------------------------------------------------
  // Official SEA Syllabus Modal (Inspect Objectives Linked to Any Question)
  // --------------------------------------------------------------------------
  function openSyllabusModal(q) {
    const modal = document.getElementById('syllabus-modal');
    const title = document.getElementById('syl-modal-title');
    const body = document.getElementById('syl-modal-body');

    if (q) {
      title.textContent = `Question ${q.number} — Official T&T SEA Syllabus Objectives`;
      body.innerHTML = q.syllabusObj.map((id) => {
        const o = SYLLABUS[id];
        return `<div class="syl-obj-card">
          <div style="font-weight:700;color:#0f172a;">MOE Objective #${o.id} &bull; ${o.strand} &mdash; ${o.subtopic}</div>
          <div style="margin-top:4px;color:#334155;">${o.text}</div>
          <div style="margin-top:5px;font-size:11.5px;color:#64748b;">Thinking Process: <b>${o.process === 'K' ? 'Knowing' : o.process === 'A' ? 'Applying' : 'Reasoning'} (${o.process})</b> &bull; Source: MOE SEA Assessment Framework 2025–2028</div>
        </div>`;
      }).join('');
    } else {
      title.textContent = `${PAPER.title} — Full SEA Syllabus Mapping (${PAPER.questions.length} Questions)`;
      body.innerHTML = PAPER.questions.map((item) => {
        const o = SYLLABUS[item.syllabusObj[0]];
        return `<div class="syl-obj-card" style="padding:7px 10px;">
          <b>Q${item.number} (${item.marks}m)</b> &mdash; <span style="color:#1d4ed8;font-weight:700;">${o.strand}</span> / ${o.subtopic} <code>[Obj #${item.syllabusObj.join(', #')}]</code>
          <div style="font-size:12px;color:#475569;margin-top:2px;">${o.text}</div>
        </div>`;
      }).join('');
    }
    modal.classList.add('open');
  }

  // --------------------------------------------------------------------------
  // Wire All Controls (Per-Question Shuffle Deck, Paper Sets, Timer, Print)
  // --------------------------------------------------------------------------
  function applyPaperSet(setIdx) {
    const sel = document.getElementById('drill-set-select');
    if (sel) sel.value = String(setIdx);
    PAPER.questions.forEach((q) => renderQuestion(q, setIdx, true));
    document.getElementById('score-banner')?.classList.remove('visible');
    updateProgress();
  }

  PAPER.questions.forEach((q) => renderQuestion(q, 0, false));

  document.addEventListener('click', (e) => {
    const prev = e.target.closest('[data-qprev]');
    const next = e.target.closest('[data-qnext]');
    const shuf = e.target.closest('[data-qshuf]');
    const syl = e.target.closest('[data-qsyl]');
    if (prev) { const q = PAPER.questions.find((x) => x.id === prev.dataset.qprev); if (q) renderQuestion(q, activeVariant[q.id] - 1, true); }
    if (next) { const q = PAPER.questions.find((x) => x.id === next.dataset.qnext); if (q) renderQuestion(q, activeVariant[q.id] + 1, true); }
    if (shuf) { const q = PAPER.questions.find((x) => x.id === shuf.dataset.qshuf); if (q) renderQuestion(q, nextFromDeck(q.id), true); }
    if (syl) { const q = PAPER.questions.find((x) => x.id === syl.dataset.qsyl); if (q) openSyllabusModal(q); }
  });

  document.addEventListener('input', (e) => {
    if (e.target.classList.contains('ans-input')) updateProgress();
  });

  document.getElementById('drill-set-select')?.addEventListener('change', (e) => applyPaperSet(parseInt(e.target.value, 10)));
  document.getElementById('btn-shuffle-paper')?.addEventListener('click', () => {
    const sel = document.getElementById('drill-set-select');
    const cur = parseInt(sel.value, 10);
    const maxDrills = Math.max(1, (PAPER.questions[0]?.variants?.length || 16) - 1);
    applyPaperSet(cur >= maxDrills ? 1 : cur + 1);
  });
  document.getElementById('btn-random-mix')?.addEventListener('click', () => {
    document.getElementById('drill-set-select').value = '0';
    PAPER.questions.forEach((q) => renderQuestion(q, nextFromDeck(q.id), true));
    document.getElementById('score-banner')?.classList.remove('visible');
    updateProgress();
  });
  document.getElementById('btn-grade')?.addEventListener('click', gradeAll);
  document.getElementById('btn-solutions')?.addEventListener('click', (e) => {
    const on = document.body.classList.toggle('show-solutions');
    e.target.textContent = on ? 'Hide Solutions' : 'Show Solutions';
    e.target.classList.toggle('success', on);
    document.querySelectorAll('.sym-sol').forEach((el) => { el.style.display = on ? '' : 'none'; });
  });
  document.getElementById('btn-syllabus-map')?.addEventListener('click', () => openSyllabusModal(null));
  document.getElementById('btn-close-syl')?.addEventListener('click', () => document.getElementById('syllabus-modal').classList.remove('open'));
  document.getElementById('btn-print')?.addEventListener('click', () => window.print());
  document.getElementById('btn-close-banner')?.addEventListener('click', () => document.getElementById('score-banner').classList.remove('visible'));
  document.getElementById('btn-reset')?.addEventListener('click', () => {
    PAPER.questions.forEach((q) => renderQuestion(q, activeVariant[q.id], true));
    document.getElementById('score-banner')?.classList.remove('visible');
    updateProgress();
  });

  // Jump menu
  const jumpSel = document.getElementById('jump-select');
  if (jumpSel) {
    PAPER.questions.forEach((q) => {
      const opt = document.createElement('option');
      opt.value = q.id;
      opt.textContent = `Q${q.number} (${SYLLABUS[q.syllabusObj[0]]?.strand || ''})`;
      jumpSel.appendChild(opt);
    });
    jumpSel.addEventListener('change', () => {
      if (!jumpSel.value) return;
      document.getElementById(jumpSel.value)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      jumpSel.value = '';
    });
  }

  // 75-minute SEA Countdown Timer
  let secs = (PAPER.durationMinutes || 75) * 60;
  let timer = null;
  const tDisp = document.getElementById('timer-display');
  const tBtn = document.getElementById('btn-timer');
  const drawTimer = () => {
    if (!tDisp) return;
    tDisp.textContent = `${String(Math.floor(secs / 60)).padStart(2, '0')}:${String(secs % 60).padStart(2, '0')}`;
    tDisp.style.color = secs <= 300 ? '#f87171' : '#93c5fd';
  };
  tBtn?.addEventListener('click', () => {
    if (timer) { clearInterval(timer); timer = null; tBtn.textContent = 'Resume'; }
    else {
      timer = setInterval(() => {
        if (secs > 0) { secs--; drawTimer(); }
        else { clearInterval(timer); timer = null; tBtn.textContent = 'Time Up'; }
      }, 1000);
      tBtn.textContent = 'Pause';
    }
  });
  document.getElementById('btn-timer-reset')?.addEventListener('click', () => {
    clearInterval(timer); timer = null; secs = (PAPER.durationMinutes || 75) * 60; drawTimer(); if (tBtn) tBtn.textContent = 'Start';
  });

  // Public verification & programmatic hook for `pipeline/audit_drills.mjs`
  window.__EXAM_API = {
    paper: PAPER,
    syllabus: SYLLABUS,
    applyPaperSet,
    renderQuestion: (qid, vIdx) => {
      const q = PAPER.questions.find((x) => x.id === qid);
      if (q) renderQuestion(q, vIdx, true);
    },
    getExpectedAnswer: (qid) => document.getElementById(qid)?._activeAnswer,
    nextFromDeck,
    gradeAll,
  };

  updateProgress();
})();
