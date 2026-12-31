/**
 * PB-06..19 — SmoothSeas exam simulator client.
 *
 * Reads answers and wires the symmetry grid exactly as the repo's framework/exam_runtime.js does
 * (readQuestionInput / wireSymmetryGrid are ports), but marks NOTHING in the browser: answers and
 * the time spent on each question are saved to the server, which marks on hand-in (or, in a drill,
 * one question at a time). Also runs the countdown, and the "Show me how" guided walk.
 */
(function initSeaExam() {
  'use strict';

  const CFG = window.__SEA_ATTEMPT__;
  if (!CFG) return;
  const csrf = document.querySelector('meta[name="csrf-token"]')?.content || '';
  const blocks = [...document.querySelectorAll('.q-block[data-pos]')];
  const url = (tpl, pos) => tpl.replace('__POS__', String(pos));
  const symDrawings = {};

  async function post(target, body, keepalive = false) {
    const res = await fetch(target, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json', 'X-CSRF-TOKEN': csrf },
      body: JSON.stringify(body || {}),
      credentials: 'same-origin',
      keepalive,
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return res.json();
  }

  // --------------------------------------------------------------------------
  // Reading answers (port of exam_runtime.js readQuestionInput)
  // --------------------------------------------------------------------------
  function readInput(block) {
    const type = block.dataset.type;
    const pos = block.dataset.pos;
    if (type === 'symmetry_grid') return symDrawings[pos] || [];
    if (type === 'multi_field') {
      const obj = {};
      block.querySelectorAll('.ans-input[data-fkey]').forEach((el) => { obj[el.dataset.fkey] = el.value.trim(); });
      return obj;
    }
    if (type === 'unordered_pair' || type === 'open_rubric') {
      const ins = [...block.querySelectorAll('.ans-input')].map((el) => el.value.trim());
      return type === 'open_rubric' ? ins : [ins[0] || '', ins[1] || ''];
    }
    const inp = block.querySelector('.ans-input');
    return inp ? inp.value.trim() : '';
  }

  function isFilled(block) {
    const u = readInput(block);
    if (block.dataset.type === 'symmetry_grid') return u.length >= 2;
    if (Array.isArray(u)) return u.some(Boolean);
    if (typeof u === 'object') return Object.values(u).some(Boolean);
    return Boolean(u);
  }

  function updateProgress() {
    const chip = document.getElementById('progress-chip');
    if (chip) chip.textContent = `${blocks.filter(isFilled).length} / ${blocks.length} answered`;
  }

  // --------------------------------------------------------------------------
  // Symmetry grid (port of exam_runtime.js wireSymmetryGrid)
  // --------------------------------------------------------------------------
  function wireSymmetryGrid(block, readOnly) {
    const pos = block.dataset.pos;
    const svg = block.querySelector('.sym-svg');
    if (!svg) return;
    const hit = svg.querySelector('.sym-hit');
    const uLine = svg.querySelector('.sym-user');
    const uDots = svg.querySelector('.sym-dots');
    const ox = parseFloat(svg.dataset.ox), oy = parseFloat(svg.dataset.oy), cell = parseFloat(svg.dataset.cell);
    const minC = parseInt(svg.dataset.minc || '9', 10), maxC = parseInt(svg.dataset.maxc || '18', 10);
    const maxR = parseInt(svg.dataset.maxr || '11', 10);
    symDrawings[pos] = symDrawings[pos] || (CFG.symmetry?.[pos] || []).map((p) => [Number(p[0]), Number(p[1])]);

    const redraw = (changed) => {
      const pts = symDrawings[pos] || [];
      if (uLine) uLine.setAttribute('points', pts.map(([c, r]) => `${ox + c * cell},${oy + r * cell}`).join(' '));
      if (uDots) uDots.innerHTML = pts.map(([c, r]) => `<circle cx="${ox + c * cell}" cy="${oy + r * cell}" r="3.6" fill="#1d4ed8"/>`).join('');
      updateProgress();
      if (changed) queueSave(block);
    };
    if (hit && !readOnly) {
      hit.onclick = (e) => {
        activate(block);
        const pt = svg.createSVGPoint();
        pt.x = e.clientX; pt.y = e.clientY;
        const loc = pt.matrixTransform(svg.getScreenCTM().inverse());
        const c = Math.max(minC, Math.min(maxC, Math.round((loc.x - ox) / cell)));
        const r = Math.max(0, Math.min(maxR, Math.round((loc.y - oy) / cell)));
        const arr = symDrawings[pos];
        const last = arr[arr.length - 1];
        if (last && last[0] === c && last[1] === r) return;
        arr.push([c, r]);
        redraw(true);
      };
    }
    const undo = block.querySelector('.sym-undo');
    const clear = block.querySelector('.sym-clear');
    if (undo) undo.onclick = () => { symDrawings[pos].pop(); redraw(true); };
    if (clear) clear.onclick = () => { symDrawings[pos] = []; redraw(true); };
    redraw(false);
  }

  // --------------------------------------------------------------------------
  // Time on each question + autosave (PB-09)
  // --------------------------------------------------------------------------
  const unsent = {};
  let active = blocks[0]?.dataset.pos || null;
  const timers = {};

  function activate(block) { active = block.dataset.pos; }

  function queueSave(block, delay = 700) {
    if (CFG.review) return;
    const pos = block.dataset.pos;
    clearTimeout(timers[pos]);
    timers[pos] = setTimeout(() => save(block), delay);
  }

  async function save(block, keepalive = false) {
    const pos = block.dataset.pos;
    if (block.dataset.locked) return;
    const seconds = unsent[pos] || 0;
    unsent[pos] = 0;
    try {
      const res = await post(CFG.saveUrl, { position: Number(pos), response: readInput(block), seconds }, keepalive);
      if (res.submitted) window.location.href = CFG.reloadUrl;
    } catch (e) {
      unsent[pos] = (unsent[pos] || 0) + seconds;
    }
  }

  if (!CFG.review) {
    blocks.forEach((block) => {
      block.addEventListener('focusin', () => activate(block));
      block.addEventListener('pointerdown', () => activate(block));
      block.querySelectorAll('.ans-input').forEach((el) => {
        el.addEventListener('input', () => { updateProgress(); queueSave(block); });
      });
    });
    setInterval(() => {
      if (document.visibilityState === 'visible' && active) unsent[active] = (unsent[active] || 0) + 1;
    }, 1000);
    // Bank the time on the question she is on every 20 s even if she has not typed.
    setInterval(() => {
      const block = blocks.find((b) => b.dataset.pos === active);
      if (block && (unsent[active] || 0) > 0 && isFilled(block)) save(block);
    }, 20000);
    window.addEventListener('pagehide', () => {
      blocks.filter((b) => (unsent[b.dataset.pos] || 0) > 0).forEach((b) => save(b, true));
    });
  }

  // --------------------------------------------------------------------------
  // Countdown (PB-06/11) — the server's clock is the truth; zero hands the paper in.
  // --------------------------------------------------------------------------
  const tDisp = document.getElementById('timer-display');
  if (tDisp && typeof CFG.remaining === 'number') {
    const endsAt = Date.now() + CFG.remaining * 1000;
    const draw = () => {
      const secs = Math.max(0, Math.round((endsAt - Date.now()) / 1000));
      tDisp.textContent = `${String(Math.floor(secs / 60)).padStart(2, '0')}:${String(secs % 60).padStart(2, '0')}`;
      tDisp.classList.toggle('is-low', secs <= 300);
      if (secs === 0) {
        clearInterval(tick);
        Promise.allSettled(blocks.map((b) => save(b))).then(() => document.getElementById('hand-in-form')?.submit() || (window.location.href = CFG.reloadUrl));
      }
    };
    const tick = setInterval(draw, 1000);
    draw();
  }

  document.getElementById('hand-in-form')?.addEventListener('submit', async (e) => {
    const left = blocks.filter((b) => !isFilled(b)).length;
    if (left > 0 && !window.confirm(`${left} question${left === 1 ? ' is' : 's are'} still blank. Hand in anyway?`)) {
      e.preventDefault();
      return;
    }
    e.preventDefault();
    await Promise.allSettled(blocks.map((b) => save(b)));
    e.target.submit();
  });

  // --------------------------------------------------------------------------
  // Drill: mark one question at once (PB-16)
  // --------------------------------------------------------------------------
  document.addEventListener('click', async (e) => {
    const btn = e.target.closest('[data-check]');
    if (!btn) return;
    const block = btn.closest('.q-block');
    btn.disabled = true;
    await save(block);
    try {
      const res = await post(url(CFG.checkUrl, block.dataset.pos));
      block.dataset.locked = '1';
      const inputs = [...block.querySelectorAll('.ans-input')];
      inputs.forEach((el) => { el.readOnly = true; el.classList.add(res.correct ? 'input-correct' : 'input-wrong'); });
      const badge = block.querySelector('.grade-badge');
      const marks = block.querySelector('.marks')?.textContent.match(/\d+/)?.[0] || '1';
      if (badge) {
        badge.className = `grade-badge ${res.correct === null ? 'info' : res.correct ? 'ok' : 'err'}`;
        badge.textContent = res.correct === null ? 'Self-check — see solution' : res.correct ? `✓ +${marks}` : `✗ 0/${marks}`;
      }
      block.querySelector('.q-diagram-slot').innerHTML = res.diagram_html;
      if (block.dataset.type === 'symmetry_grid') wireSymmetryGrid(block, true);
      const drawer = block.querySelector('.solution-drawer');
      drawer.innerHTML = res.solution_html;
      drawer.style.display = 'block';
      block.querySelectorAll('.sym-sol').forEach((el) => { el.style.display = ''; });
      btn.parentElement.remove();
      block.querySelector('.sea-guide-actions').hidden = false;
      if (document.querySelectorAll('[data-check]').length === 0) {
        const done = document.createElement('div');
        done.className = 'sea-hand-in-foot';
        done.innerHTML = `<a class="sea-btn" style="display:inline-flex;align-items:center;justify-content:center;text-decoration:none;" href="${CFG.reloadUrl}">See my drill results</a>`;
        document.getElementById('exam-container').appendChild(done);
      }
    } catch (err) {
      btn.disabled = false;
    }
  });

  // --------------------------------------------------------------------------
  // Show me how — the guided walk (PB-17..19)
  // --------------------------------------------------------------------------
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  function renderSteps(panel, pos, data) {
    const head = '<div class="sea-guide-head"><img src="/images/voyage/companion/smooth.webp" alt="">Let\'s work it out together</div>';
    if (data.mode !== 'steps') {
      panel.innerHTML = `${head}<div>${data.solution_html}</div><div class="sea-guide-answer">Answer: ${esc(data.answer)}</div>`;
      return;
    }
    let shown = 0;
    const draw = () => {
      panel.innerHTML = head + data.steps.slice(0, shown + 1).map((s, i) => `
        <div class="sea-step" data-step="${i}">
          <div class="sea-step-title">Step ${i + 1}: ${esc(s.title)}</div>
          <div>${esc(s.ask)}</div>
          ${i < shown ? `<div class="sea-step-done">✓ ${esc(s.working)}</div>` : `
            <div class="sea-step-row">
              <input type="text" inputmode="text" aria-label="Your answer to step ${i + 1}" autocomplete="off">
              <button type="button" class="sea-btn" data-step-check>Check</button>
              <button type="button" class="sea-btn sea-btn-ghost" data-step-show>Show me</button>
            </div>
            <div class="sea-step-reply" hidden></div>`}
        </div>`).join('') + (shown >= data.steps.length ? `<div class="sea-guide-answer">Answer: ${esc(data.answer)}</div>` : '');
    };
    const advance = () => { shown += 1; draw(); };
    panel.onclick = async (e) => {
      const step = e.target.closest('.sea-step');
      if (!step) return;
      const i = Number(step.dataset.step);
      const reply = step.querySelector('.sea-step-reply');
      if (e.target.matches('[data-step-show]')) { advance(); return; }
      if (e.target.matches('[data-step-check]')) {
        const input = step.querySelector('input');
        if (!input.value.trim()) return;
        e.target.disabled = true;
        try {
          const res = await post(url(CFG.replyUrl, pos), { step: i, message: input.value.trim() });
          reply.hidden = false;
          reply.className = `sea-step-reply${res.correct ? ' ok' : ''}`;
          reply.textContent = res.reply;
          if (res.correct) setTimeout(advance, 900);
        } finally {
          e.target.disabled = false;
        }
      }
    };
    draw();
  }

  document.addEventListener('click', async (e) => {
    const btn = e.target.closest('[data-guide]');
    if (!btn) return;
    const pos = btn.dataset.guide;
    const panel = document.querySelector(`[data-guide-panel="${pos}"]`);
    if (!panel.hidden) { panel.hidden = true; return; }
    panel.hidden = false;
    panel.innerHTML = '<div class="sea-guide-head"><img src="/images/voyage/companion/smooth.webp" alt="">Smooth is thinking…</div>';
    btn.disabled = true;
    try {
      renderSteps(panel, pos, await post(url(CFG.guideUrl, pos)));
    } catch (err) {
      panel.innerHTML = '<div>Sorry — try again in a moment.</div>';
    } finally {
      btn.disabled = false;
    }
  });

  // Solutions toggle in review (as the repo's Show/Hide Solutions button)
  document.getElementById('btn-solutions')?.addEventListener('click', (e) => {
    const on = document.body.classList.toggle('show-solutions');
    e.target.textContent = on ? 'Hide Solutions' : 'Show Solutions';
    e.target.classList.toggle('success', on);
    document.querySelectorAll('.sym-sol').forEach((el) => { el.style.display = on ? '' : 'none'; });
  });
  if (CFG.review) document.querySelectorAll('.sym-sol').forEach((el) => { el.style.display = ''; });

  blocks.forEach((b) => {
    const marked = CFG.review || !b.querySelector('.sea-guide-actions[hidden]');
    if (marked) b.dataset.locked = '1';
    if (b.dataset.type === 'symmetry_grid') wireSymmetryGrid(b, marked);
  });
  updateProgress();
})();
