#!/usr/bin/env node
/**
 * ============================================================================
 * Minimalist DRY Self-Contained HTML Exam Compiler (`framework/build_html.mjs`)
 *
 * Compiles any declarative paper module (`papers/sea_<year>_math/spec.js`) +
 * official MOE syllabus (`syllabus/sea_math_syllabus.json`) + shared CSS/SVG/JS
 * into a single, human-readable, well-commented, zero-dependency executable HTML.
 *
 * Usage:
 *   node framework/build_html.mjs 2018          # compiles papers/sea_2018_math/spec.js -> dist/sea_2018_mathematics.html
 *   node framework/build_html.mjs --all         # compiles all papers in papers/sea_*_math/
 * ============================================================================
 */

import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL, fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SYLLABUS_DATA = JSON.parse(fs.readFileSync(path.join(ROOT, 'syllabus/sea_math_syllabus.json'), 'utf8'));
const SYL_MAP = Object.fromEntries(SYLLABUS_DATA.objectives.map((o) => [o.id, o]));

const SHARED_CSS = fs.readFileSync(path.join(ROOT, 'framework/exam_styles.css'), 'utf8');
const SHARED_SVG = fs.readFileSync(path.join(ROOT, 'framework/svg_lib.js'), 'utf8');
const SHARED_RUNTIME = fs.readFileSync(path.join(ROOT, 'framework/exam_runtime.js'), 'utf8');

/** Serializes a JS value including functions & RegExps into clean, readable JS */
function serializeJS(val, indent = 2, depth = 0) {
  const pad = ' '.repeat(indent * depth);
  const nextPad = ' '.repeat(indent * (depth + 1));
  if (val === null) return 'null';
  if (val === undefined) return 'undefined';
  if (typeof val === 'function') {
    const s = val.toString();
    // Convert ES6 shorthand method syntax (`render(v, S) { ... }`) to valid function expression
    if (/^(async\s+)?[A-Za-z_$][A-Za-z0-9_$]*\s*\(/.test(s) && !/^(async\s+)?function\b/.test(s)) {
      return s.startsWith('async') ? s.replace(/^async\s+/, 'async function ') : `function ${s}`;
    }
    return s;
  }
  if (val instanceof RegExp) return val.toString();
  if (typeof val !== 'object') return JSON.stringify(val);
  if (Array.isArray(val)) {
    const simple = val.every((x) => x === null || (typeof x !== 'object' && typeof x !== 'function'));
    if (simple && JSON.stringify(val).length < 90) return JSON.stringify(val);
    return `[\n${val.map((x) => `${nextPad}${serializeJS(x, indent, depth + 1)}`).join(',\n')}\n${pad}]`;
  }
  const entries = Object.entries(val).map(([k, v]) => {
    const key = /^[A-Za-z_$][A-Za-z0-9_$]*$/.test(k) ? k : JSON.stringify(k);
    return `${nextPad}${key}: ${serializeJS(v, indent, depth + 1)}`;
  });
  return `{\n${entries.join(',\n')}\n${pad}}`;
}

/** Renders the static interactive input skeleton for a question based on answerType */
function renderAnswerSkeleton(q) {
  const marksHtml = q.section > 1 || q.marks > 1 ? `<span class="marks">(${q.marks} mark${q.marks === 1 ? '' : 's'})</span>` : '';
  if (q.answerType === 'symmetry_grid') {
    return `<div class="ans-area">
      <div class="ans-row">
        <div class="ans-left no-compare">
          <button type="button" class="tb-pill sym-undo" style="background:#f8fafc;color:#1e293b;border-color:#cbd5e1;">Undo Point</button>
          <button type="button" class="tb-pill sym-clear" style="background:#f8fafc;color:#1e293b;border-color:#cbd5e1;">Clear</button>
          <span class="grade-badge"></span>
        </div>
        ${marksHtml}
      </div>
    </div>`;
  }
  if (q.answerType === 'open_rubric') {
    return `<div class="ans-area">
      <div class="ans-row"><div class="ans-left"><span>Answer</span><input type="text" class="ans-input" style="flex:1;" autocomplete="off" aria-label="Q${q.number} answer line 1"/></div></div>
      <input type="text" class="ans-input full-line" autocomplete="off" aria-label="Q${q.number} answer line 2"/>
      <div class="ans-row"><div class="ans-left"><input type="text" class="ans-input" style="flex:1;" autocomplete="off" aria-label="Q${q.number} answer line 3"/><span class="grade-badge"></span></div>${marksHtml}</div>
    </div>`;
  }
  if (q.answerType === 'unordered_pair') {
    return `<div class="ans-area"><div class="ans-row">
      <div class="ans-left">
        <span>Answer</span>
        <input type="text" class="ans-input w-sm" autocomplete="off" aria-label="Q${q.number} first"/>
        <span>and</span>
        <input type="text" class="ans-input w-sm" autocomplete="off" aria-label="Q${q.number} second"/>
        <span class="grade-badge"></span>
      </div>
      ${marksHtml}
    </div></div>`;
  }
  if (q.answerType === 'multi_field') {
    const fields = (q.fields || []).map((f, i) => `
      <div class="ans-row">
        <div class="ans-left">
          <span>${f.label}</span>
          ${f.prefix ? `<span>${f.prefix}</span>` : ''}
          <input type="text" class="ans-input w-med" data-fkey="${f.key}" autocomplete="off" aria-label="Q${q.number} ${f.label}"/>
          ${f.unit ? `<span>${f.unit}</span>` : ''}
          ${i === q.fields.length - 1 ? '<span class="grade-badge"></span>' : ''}
        </div>
        ${i === q.fields.length - 1 ? marksHtml : ''}
      </div>`).join('');
    return `<div class="ans-area">${fields}</div>`;
  }
  return `<div class="ans-area"><div class="ans-row">
    <div class="ans-left">
      <span>Answer</span>
      ${q.prefix ? `<span>${q.prefix}</span>` : ''}
      <input type="text" class="ans-input w-long" autocomplete="off" aria-label="Q${q.number} answer"/>
      ${q.unit ? `<span>${q.unit}</span>` : ''}
      <span class="grade-badge"></span>
    </div>
    ${marksHtml}
  </div></div>`;
}

/** Groups questions cleanly onto A4 exam pages (respecting explicit pageBreaks or 2-3 per page) */
function paginateQuestions(paper) {
  const pages = [];
  let cur = null;
  let lastSec = null;

  for (const q of paper.questions) {
    const maxPerPage = q.section === 1 ? 3 : q.section === 2 ? 2 : 1;
    const needNew = !cur || q.section !== lastSec || q.newPage || cur.questions.length >= maxPerPage;
    if (needNew) {
      cur = {
        sectionHeading: q.section !== lastSec ? `SECTION ${q.section}` : null,
        questions: [],
      };
      pages.push(cur);
      lastSec = q.section;
    }
    cur.questions.push(q);
  }
  return pages;
}

export async function buildPaperHtml(specPath, outPath) {
  const mod = await import(pathToFileURL(specPath).href + `?t=${Date.now()}`);
  const paper = mod.default || mod.PAPER;
  if (!paper?.year || !Array.isArray(paper.questions)) {
    throw new Error(`Invalid paper spec at ${specPath}`);
  }

  // Validate syllabus objective IDs and uniform variant counts at compile time!
  const usedSyl = {};
  const variantCount = paper.questions[0]?.variants?.length || 0;
  if (variantCount < 16) {
    throw new Error(`${paper.code}: expected at least 16 variants per question, got ${variantCount}`);
  }
  const drillCount = variantCount - 1;
  for (const q of paper.questions) {
    if (!Array.isArray(q.syllabusObj) || q.syllabusObj.length === 0) {
      throw new Error(`${paper.code} Q${q.number}: missing syllabusObj[]`);
    }
    for (const id of q.syllabusObj) {
      if (!SYL_MAP[id]) throw new Error(`${paper.code} Q${q.number}: invalid MOE syllabus objective #${id}`);
      usedSyl[id] = SYL_MAP[id];
    }
    if (!Array.isArray(q.variants) || q.variants.length !== variantCount) {
      throw new Error(`${paper.code} Q${q.number}: expected ${variantCount} variants (0=Original + 1..${drillCount} Drills), got ${q.variants?.length}`);
    }
  }

  const pages = paginateQuestions(paper);
  const startPageNum = paper.startPageNum || 1;

  const pagesHtml = pages.map((pg, idx) => {
    const isLast = idx === pages.length - 1;
    const printedPage = startPageNum + idx;
    const secHtml = pg.sectionHeading ? `<div class="section-heading">${pg.sectionHeading}</div>` : '';
    const qBlocks = pg.questions.map((q, qi) => {
      const obj = SYL_MAP[q.syllabusObj[0]];
      const sylShort = `${obj.strand} &bull; Obj #${q.syllabusObj[0]}`;
      return `
        <!-- Question ${q.number} | SEA Strand: ${obj.strand} | MOE Objective #${q.syllabusObj.join(', #')} -->
        <div class="q-block${qi > 0 ? ' q-div' : ''}" id="${q.id}">
          <div class="q-meta-bar no-compare">
            <button type="button" class="q-syl-pill syl-${obj.strand}" data-qsyl="${q.id}" title="${obj.text}">${sylShort}</button>
            <div class="q-drill-bar">
              <button type="button" class="qd-btn" data-qprev="${q.id}" title="Previous drill">&lsaquo;</button>
              <span class="qd-lbl">${paper.year} Orig</span>
              <button type="button" class="qd-btn" data-qnext="${q.id}" title="Next drill (1–${drillCount})">&rsaquo;</button>
              <button type="button" class="qd-btn" data-qshuf="${q.id}" title="Non-repeating shuffle deck">&#8635;</button>
            </div>
          </div>
          <div class="q-row">
            <span class="q-num">${q.number}.</span>
            <div class="q-body">
              <div class="q-prompt-slot"></div>
              <div class="q-diagram q-diagram-slot"></div>
              ${renderAnswerSkeleton(q)}
              <div class="solution-drawer"></div>
            </div>
          </div>
        </div>`;
    }).join('\n');

    const endBlock = isLast
      ? `<div class="end-of-test">END OF TEST<br><span style="font-size:13.5px;">IF YOU FINISH BEFORE TIME IS CALLED, YOU MAY CHECK YOUR WORK BEFORE HANDING IN YOUR PAPER</span></div>`
      : '';

    return `
  <!-- ==================== EXAM PAGE ${idx + 1} (Printed Page ${printedPage}) ==================== -->
  <section class="exam-page" id="page-${idx + 1}" data-printed-page="${printedPage}">
    <div class="page-inner">
      ${secHtml}
      <div class="exam-box">
        ${qBlocks}
      </div>
      ${endBlock}
      <div class="page-footer">
        <div class="footer-double-rule"></div>
        <div class="footer-meta">
          <span>${paper.code}</span>
          <span>Page ${printedPage}</span>
        </div>
        ${isLast ? '' : '<div class="go-next">GO ON TO THE NEXT PAGE</div>'}
      </div>
    </div>
  </section>`;
  }).join('\n');

  const drillOpts = Array.from({ length: drillCount }, (_, i) => `      <option value="${i + 1}">Drill Set ${i + 1} / ${drillCount}</option>`).join('\n');

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8"/>
<meta name="viewport" content="width=device-width, initial-scale=1.0"/>
<title>${paper.title} — Interactive Past Paper &amp; ${drillCount}-Set Drill</title>
<style>
${SHARED_CSS}
</style>
</head>
<body>

<!-- ==========================================================================
     INTERACTIVE EXAM TOOLBAR (Sticky; hidden in ?compare=1 and @media print)
     ========================================================================== -->
<header class="toolbar" role="toolbar" aria-label="Exam controls">
  <div class="tb-group">
    <a class="tb-pill" href="./index.html" title="All SEA Mathematics Past Papers">&larr; All Papers</a>
    <span class="tb-brand">${paper.title}</span>
    <span class="progress-chip" id="progress-chip">0 / ${paper.questions.length} answered</span>
  </div>
  <div class="tb-group">
    <select class="tb-select" id="drill-set-select" aria-label="Choose Exam or Drill Set">
      <option value="0">Original ${paper.year} Paper</option>
${drillOpts}
    </select>
    <button type="button" class="tb-pill teal" id="btn-shuffle-paper">&#8635; Next Drill Set</button>
    <button type="button" class="tb-pill" id="btn-random-mix" title="Shuffle every question via non-repeating deck">Random Mix</button>
    <select class="tb-select" id="jump-select" aria-label="Jump to question">
      <option value="">Jump to Q...</option>
    </select>
    <span class="timer-display" id="timer-display">${paper.durationMinutes || 75}:00</span>
    <button type="button" class="tb-pill" id="btn-timer">Start</button>
    <button type="button" class="tb-pill" id="btn-timer-reset">Reset</button>
  </div>
  <div class="tb-group">
    <button type="button" class="tb-pill primary" id="btn-grade">Check Answers</button>
    <button type="button" class="tb-pill" id="btn-solutions">Show Solutions</button>
    <button type="button" class="tb-pill" id="btn-syllabus-map">SEA Syllabus</button>
    <button type="button" class="tb-pill" id="btn-print">Print</button>
    <button type="button" class="tb-pill danger" id="btn-reset">Clear</button>
  </div>
</header>

<!-- Live Score & Strand Breakdown Banner -->
<div class="score-banner" id="score-banner" role="status">
  <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
    <div><strong>Results &amp; SEA Strand Breakdown</strong> &mdash; Click <b>Show Solutions</b> for step-by-step explanations or switch to the next Drill Set!</div>
    <button type="button" class="tb-pill" id="btn-close-banner" style="background:#f1f5f9;color:#0f172a;border-color:#cbd5e1;">Hide</button>
  </div>
  <div class="score-grid" id="score-grid"></div>
</div>

<!-- Official MOE SEA Syllabus Modal -->
<div class="syllabus-modal" id="syllabus-modal" role="dialog" aria-modal="true">
  <div class="syl-dialog">
    <div class="syl-dialog-hdr">
      <strong id="syl-modal-title">Official SEA Syllabus Objectives</strong>
      <button type="button" class="tb-pill" id="btn-close-syl">Close</button>
    </div>
    <div class="syl-dialog-body" id="syl-modal-body"></div>
  </div>
</div>

<!-- Exam Booklet Pages -->
<main id="exam-container">
${pagesHtml}
</main>

<!-- ==========================================================================
     EMBEDDED SELF-CONTAINED ENGINE: SVG LIBRARY + SYLLABUS + PAPER + RUNTIME
     ========================================================================== -->
<script>
// 1. Official MOE SEA Mathematics Syllabus Objectives Referenced by This Paper
window.__SEA_SYLLABUS__ = ${JSON.stringify(usedSyl, null, 2)};

// 2. Shared Vector SVG Diagram Library (DRY)
${SHARED_SVG}

// 3. Paper Definition (${paper.title} — ${paper.questions.length} Questions × ${variantCount} Versions)
window.__SEA_PAPER__ = ${serializeJS(paper, 2, 0)};

// 4. Standalone Interactive Exam & Non-Repeating ${drillCount}-Set Shuffle Runtime
${SHARED_RUNTIME}
</script>
</body>
</html>
`;

  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, html, 'utf8');
  console.log(`Built ${path.relative(ROOT, outPath)} (${html.length.toLocaleString()} bytes | ${paper.questions.length} Qs × ${variantCount} = ${(paper.questions.length * variantCount).toLocaleString()} instances | ${pages.length} pages)`);
}

// CLI execution
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const arg = process.argv[2];
  if (!arg) {
    console.error('Usage: node framework/build_html.mjs <year|--all>');
    process.exit(1);
  }
  const papersDir = path.join(ROOT, 'papers');
  const targets = arg === '--all'
    ? fs.readdirSync(papersDir)
        .filter((d) => /^sea_\d{4}_math$/.test(d) && fs.existsSync(path.join(papersDir, d, 'spec.js')))
        .sort()
        .map((d) => d.match(/\d{4}/)[0])
    : [arg];

  for (const yr of targets) {
    const specPath = path.join(papersDir, `sea_${yr}_math`, 'spec.js');
    const outPath = path.join(ROOT, 'dist', `sea_${yr}_mathematics.html`);
    await buildPaperHtml(specPath, outPath);
  }
}
