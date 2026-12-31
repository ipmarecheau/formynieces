#!/usr/bin/env node
/**
 * SEA past-paper bank exporter (PB-01).
 *
 * Renders every version of every question in resources/sea-papers/papers/sea_<YEAR>_math/spec.js
 * through the repo's own render(v, SVG_LIB) functions — the same code the standalone booklets use —
 * and writes one gzipped JSON file per paper to resources/sea-papers/bank/. The artisan command
 * `sea-papers:import` loads those files; nothing here touches the database.
 *
 * Usage: node scripts/sea-papers/export_bank.mjs [year ...]
 */

import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import zlib from 'node:zlib';
import { pathToFileURL, fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../resources/sea-papers');
const OUT = path.join(ROOT, 'bank');

/** Loads the shared SVG library (a plain script declaring `const SVG_LIB`) into a sandbox. */
function loadSvgLib() {
  const code = fs.readFileSync(path.join(ROOT, 'framework/svg_lib.js'), 'utf8');
  const context = vm.createContext({});
  vm.runInContext(`${code}\nthis.SVG_LIB = SVG_LIB;`, context);
  return context.SVG_LIB;
}

/** JSON-safe answers: a RegExp becomes {__re, flags} so PHP can rebuild it. */
function encode(value) {
  if (value instanceof RegExp) return { __re: value.source, flags: value.flags };
  if (Array.isArray(value)) return value.map(encode);
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, encode(v)]));
  }
  return value === undefined ? null : value;
}

/** The question's render function as source text: "the logic" behind every version's answer. */
function renderSource(fn) {
  const s = fn.toString();
  return /^(async\s+)?function\b/.test(s) || /=>/.test(s.split('{')[0]) ? s : `function ${s}`;
}

async function exportPaper(dir, S) {
  const mod = await import(pathToFileURL(path.join(ROOT, 'papers', dir, 'spec.js')).href);
  const paper = mod.default;
  // Every question carries the same number of versions: 0 = the original, 1..N = drills.
  const variantCount = paper.questions[0]?.variants?.length || 0;
  if (variantCount < 16) {
    throw new Error(`${paper.code}: expected at least 16 variants per question, got ${variantCount}`);
  }
  const questions = paper.questions.map((q) => {
    if (!Array.isArray(q.variants) || q.variants.length !== variantCount) {
      throw new Error(`${paper.code} Q${q.number}: expected ${variantCount} variants, got ${q.variants?.length}`);
    }
    const versions = q.variants.map((params, version) => {
      const out = q.render(params, S);
      return {
        version,
        params: encode(params),
        prompt_html: out.promptHtml || '',
        diagram_html: out.diagramHtml || '',
        answer: encode(out.answer),
        sample_text: encode(out.sampleText ?? null),
        solution_html: out.solutionHtml || '',
      };
    });
    return {
      key: q.id,
      number: q.number,
      section: q.section,
      marks: q.marks,
      answer_type: q.answerType || 'number',
      prefix: q.prefix || null,
      unit: q.unit || null,
      fields: q.fields || null,
      require_mixed: Boolean(q.requireMixed),
      new_page: Boolean(q.newPage),
      objectives: q.syllabusObj,
      render_source: renderSource(q.render),
      versions,
    };
  });

  return {
    year: paper.year,
    code: paper.code,
    title: paper.title,
    duration_minutes: paper.durationMinutes || 75,
    start_page: paper.startPageNum || 1,
    questions,
  };
}

const S = loadSvgLib();
const wanted = process.argv.slice(2);
const dirs = fs.readdirSync(path.join(ROOT, 'papers'))
  .filter((d) => /^sea_\d{4}_math$/.test(d))
  .filter((d) => wanted.length === 0 || wanted.includes(d.match(/\d{4}/)[0]))
  .sort();

fs.mkdirSync(OUT, { recursive: true });
let total = 0;
for (const dir of dirs) {
  const data = await exportPaper(dir, S);
  const file = path.join(OUT, `${dir}.json.gz`);
  fs.writeFileSync(file, zlib.gzipSync(JSON.stringify(data), { level: 9 }));
  const n = data.questions.length;
  const v = data.questions[0]?.versions.length ?? 0;
  total += n * v;
  console.log(`${dir}: ${n} questions × ${v} = ${n * v} versions → ${path.relative(process.cwd(), file)} (${fs.statSync(file).size.toLocaleString()} bytes)`);
}
console.log(`Exported ${total} versions from ${dirs.length} papers.`);
