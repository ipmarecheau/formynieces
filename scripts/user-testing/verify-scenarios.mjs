// scripts/user-testing/verify-scenarios.mjs
//
// UT-13 reachability harness for the /user-testing guided walkthrough. For every live scenario
// (or the ids/prefixes given) it opens /user-testing/enter/<ID> in a fresh browser — building
// that scenario's demo family and signing in as it — and checks the preview lands on the
// scenario's own start screen, not a login, a gate the scenario isn't about, or an error.
// The test-drive can't test itself, so this is how we prove nothing gates a tester out.
//
// Usage (dev server running, demo accounts on — the default outside production):
//   node scripts/user-testing/verify-scenarios.mjs                  # every scenario, :8000
//   node scripts/user-testing/verify-scenarios.mjs PB SH-01 LL-05   # some features / ids
//   UT_BASE=http://127.0.0.1:8022 UT_OUT=/tmp/ut.json node scripts/user-testing/verify-scenarios.mjs
//
// Exits 1 if any scenario fails; UT_OUT writes the full results as JSON.

import { chromium } from 'playwright';
import { execFileSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';

const BASE = process.env.UT_BASE || 'http://127.0.0.1:8000';
const filters = process.argv.slice(2).map((f) => f.toUpperCase());

const all = JSON.parse(execFileSync('php', ['artisan', 'user-testing:demo-accounts', '--scenarios'], { encoding: 'utf8' }));
const rows = filters.length
  ? all.filter((r) => filters.some((f) => r.id === f || r.id.startsWith(`${f}-`)))
  : all;

const browser = await chromium.launch();
const results = [];

for (const r of rows) {
  const context = await browser.newContext({ viewport: { width: 1280, height: 900 } });
  const page = await context.newPage();
  const pageErrors = [];
  page.on('pageerror', (e) => pageErrors.push(String(e).slice(0, 160)));

  let status = null;
  let landed = null;
  let error = null;
  try {
    const response = await page.goto(`${BASE}/user-testing/enter/${r.id}`, { waitUntil: 'domcontentloaded', timeout: 60000 });
    status = response?.status() ?? null;
    landed = new URL(page.url()).pathname;
  } catch (e) {
    error = String(e).slice(0, 200);
  }

  const expected = new RegExp(`^${r.start.split('?')[0].replace(/\{child\}|\{module\}/g, '\\d+')}/?$`);
  const ok = !error && status !== null && status < 400 && expected.test(landed ?? '');
  results.push({ ...r, status, landed, ok, error, pageErrors });
  console.log(`${ok ? 'ok ' : 'BAD'} ${r.id.padEnd(8)} ${r.persona.padEnd(6)} ${r.start} -> ${status} ${landed ?? ''} ${error ?? ''}`);

  await context.close();
}

await browser.close();

if (process.env.UT_OUT) {
  writeFileSync(process.env.UT_OUT, JSON.stringify(results, null, 1));
}

const bad = results.filter((r) => !r.ok);
console.log(`\n${results.length - bad.length}/${results.length} scenarios open on their own screen.`);
process.exit(bad.length ? 1 : 0);
