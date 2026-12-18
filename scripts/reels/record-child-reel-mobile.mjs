// Records the PORTRAIT, phone-perspective child's-day reel by driving the real app on a
// touch phone viewport and capturing a high-quality CDP screencast (JPEG frames + timestamps).
//
// Baked into the page (so they land in the frames): large phone-readable captions (top or
// bottom per scene so they never cover the action), touch "finger" presses + ripples (no
// mouse cursor), a spotlight ring, gentle Ken-Burns zooms and a closing brand card.
//
// Page loads are wrapped in cut() — those stretches are dropped at assembly time, so the
// reel never shows a blank or loading screen.
//
// Output (REEL_WORK dir): frames/*.jpg, frames.json, cuts.json, beats.json.
// Assembly + narration + encoding: build-child-reel-mobile.mjs (see run-pipeline-mobile.sh).
//
// Usage:  REEL_WORK=/some/scratch/dir node scripts/reels/record-child-reel-mobile.mjs
//
// Account: REQUIRED env REEL_EMAIL / REEL_PASSWORD — a dev-DB child login for a
// mid-voyage child with a lesson and a practice level open (never commit a real login).
// The practice answer is looked up read-only in the SQLite DB so the
// child always answers correctly.

import { chromium } from 'playwright-core';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { writeFile } from 'node:fs/promises';

const __dirname = dirname(fileURLToPath(import.meta.url));
const WORK = process.env.REEL_WORK ?? join(__dirname, 'out', 'mobile');
const FRAMES = join(WORK, 'frames');
rmSync(FRAMES, { recursive: true, force: true });
mkdirSync(FRAMES, { recursive: true });

const BASE = process.env.BASE_URL ?? 'http://127.0.0.1:8000';
const DB = process.env.REEL_DB ?? join(__dirname, '../../database/database.sqlite');
const EMAIL = process.env.REEL_EMAIL;
const PASSWORD = process.env.REEL_PASSWORD;
if (!EMAIL || !PASSWORD) { console.error('Set REEL_EMAIL and REEL_PASSWORD (a dev-DB child login).'); process.exit(1); }
const LESSON_MODULE = 3;   // Rounding — has the tap-to-check number line
const PRACTICE_MODULE = 1; // Place value — open in Practice for this child
const EXECUTABLE = process.env.PW_CHROMIUM ??
  '/root/.cache/ms-playwright/chromium-1223/chrome-linux64/chrome';

// 414×736 CSS px is exactly 9:16; at DPR 3 the frames are 1242×2208 (downscaled to 1080×1920).
const VIEWPORT = { width: 414, height: 736 };
const DPR = 3;
const TOTAL = 7;

const wait = (ms) => new Promise((r) => setTimeout(r, ms));

// ---------------------------------------------------------------------------
// In-page toolkit, injected before every navigation.
// ---------------------------------------------------------------------------
const initScript = `
(function () {
  const CSS = \`
    /* reel hygiene: beta feedback button, trial nag and scroll pill are not part of the story */
    .ssh-fab, .smh-pill, .vy-pending { display:none !important; }
    #__reel_layer{position:fixed;inset:0;z-index:2147483647;pointer-events:none;
      font-family:system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;}
    #__reel_cap{position:fixed;left:12px;right:12px;box-sizing:border-box;
      background:rgba(5,14,30,.94);border:2px solid rgba(245,181,68,.6);border-radius:20px;
      padding:13px 16px 15px;display:flex;gap:13px;align-items:center;color:#fff;
      box-shadow:0 18px 50px rgba(0,0,0,.55);opacity:0;transition:opacity .4s ease, transform .4s ease;}
    #__reel_cap.top{top:12px;} #__reel_cap.bottom{bottom:16px;}
    #__reel_cap .step{flex:none;width:44px;height:44px;border-radius:13px;display:grid;place-items:center;
      background:linear-gradient(160deg,#ffd15c,#f2941f);color:#221507;font-weight:900;font-size:21px;}
    #__reel_cap .txt b{display:block;font-size:24px;font-weight:900;line-height:1.08;color:#ffd44d;letter-spacing:.1px;}
    #__reel_cap .txt span{display:block;color:#eef4ff;font-size:16px;margin-top:4px;line-height:1.28;font-weight:700;}
    #__reel_cap .prog{position:absolute;left:14px;bottom:0;height:4px;background:#3fc0d4;border-radius:4px;
      transition:width .5s ease;box-shadow:0 0 10px rgba(63,192,212,.7);}
    .__reel_finger{position:fixed;width:52px;height:52px;margin:-26px 0 0 -26px;border-radius:50%;
      background:rgba(255,255,255,.42);border:3px solid rgba(255,255,255,.95);
      box-shadow:0 0 0 6px rgba(63,192,212,.35),0 6px 18px rgba(0,0,0,.35);
      transform:scale(1.35);opacity:0;transition:transform .22s ease, opacity .22s ease;}
    .__reel_finger.on{transform:scale(1);opacity:1;}
    .__reel_ripple{position:fixed;width:52px;height:52px;margin:-26px 0 0 -26px;border-radius:50%;
      border:3px solid rgba(255,255,255,.95);background:rgba(255,213,92,.35);
      animation:__reelRipple .65s ease-out forwards;}
    @keyframes __reelRipple{from{transform:scale(.7);opacity:1}to{transform:scale(2.4);opacity:0}}
    #__reel_spot{position:fixed;border-radius:18px;opacity:0;
      box-shadow:0 0 0 9999px rgba(6,14,30,.55),0 0 0 4px #f5b544,0 0 34px 8px rgba(245,181,68,.55);
      transition:opacity .45s ease;}
    #__reel_lbl{position:fixed;left:50%;transform:translateX(-50%);opacity:0;transition:opacity .4s ease;
      background:#f5b544;color:#221507;font-weight:900;font-size:17px;padding:9px 15px;white-space:nowrap;
      border-radius:12px;box-shadow:0 10px 26px rgba(0,0,0,.4);}
    #__reel_end{position:fixed;inset:0;display:grid;place-items:center;opacity:0;transition:opacity .6s ease;
      background:radial-gradient(120% 80% at 50% 35%,rgba(16,74,110,.96),rgba(4,12,28,.98));}
    #__reel_end .card{text-align:center;color:#fff;padding:0 28px;transform:translateY(14px);transition:transform .8s ease;}
    #__reel_end.on .card{transform:none;}
    #__reel_end img{width:210px;height:auto;filter:drop-shadow(0 18px 30px rgba(0,0,0,.45));}
    #__reel_end h1{margin:14px 0 6px;font-size:50px;font-weight:900;letter-spacing:.3px;
      background:linear-gradient(180deg,#ffe07a,#f5a524);-webkit-background-clip:text;color:transparent;}
    #__reel_end p{margin:0;font-size:21px;font-weight:800;color:#dff6ff;line-height:1.3;}
    #__reel_end .pill{display:inline-block;margin-top:22px;padding:10px 18px;border-radius:999px;
      background:rgba(63,192,212,.18);border:2px solid rgba(63,192,212,.6);font-weight:800;font-size:16px;color:#bff3ff;}
  \`;
  function ensure() {
    const root = document.documentElement;
    if (!root) { return null; }
    if (!document.getElementById('__reel_css')) {
      const s = document.createElement('style'); s.id = '__reel_css'; s.textContent = CSS; root.appendChild(s);
    }
    let l = document.getElementById('__reel_layer');
    if (!l) {
      l = document.createElement('div'); l.id = '__reel_layer';
      l.innerHTML = '<div id="__reel_spot"></div><div id="__reel_lbl"></div>'
        + '<div id="__reel_cap"><div class="step"></div><div class="txt"><b></b><span></span></div><div class="prog"></div></div>';
      root.appendChild(l);
    }
    return l;
  }
  function caption(c, instant) {
    if (!ensure()) { return; }
    const el = document.getElementById('__reel_cap');
    if (!c) { el.style.opacity = '0'; sessionStorage.removeItem('__reelcap'); return; }
    sessionStorage.setItem('__reelcap', JSON.stringify(c));
    el.className = c.pos || 'top';
    el.querySelector('.step').textContent = c.step === 0 ? '⛵' : c.step;
    el.querySelector('.txt b').textContent = c.title;
    el.querySelector('.txt span').textContent = c.text;
    el.querySelector('.prog').style.width = 'calc(' + Math.round((Math.max(c.step, .4) / c.total) * 100) + '% - 28px)';
    if (instant) { el.style.transition = 'none'; el.style.opacity = '1'; el.getBoundingClientRect(); el.style.transition = ''; }
    else { el.style.opacity = '0'; el.getBoundingClientRect(); requestAnimationFrame(() => { el.style.opacity = '1'; }); }
  }
  function finger(x, y) {
    ensure();
    const f = document.createElement('div'); f.className = '__reel_finger';
    f.style.left = x + 'px'; f.style.top = y + 'px';
    document.getElementById('__reel_layer').appendChild(f);
    requestAnimationFrame(() => f.classList.add('on'));
    return f;
  }
  function press(x, y) {
    const f = finger(x, y); window.__reelFinger = f;
  }
  function moveFinger(x, y) {
    const f = window.__reelFinger; if (f) { f.style.transition = 'none'; f.style.left = x + 'px'; f.style.top = y + 'px'; }
  }
  function release(x, y) {
    ensure();
    const r = document.createElement('div'); r.className = '__reel_ripple';
    r.style.left = x + 'px'; r.style.top = y + 'px';
    document.getElementById('__reel_layer').appendChild(r);
    setTimeout(() => r.remove(), 800);
    const f = window.__reelFinger;
    if (f) { f.style.transition = 'opacity .25s ease'; f.style.opacity = '0'; setTimeout(() => f.remove(), 300); window.__reelFinger = null; }
  }
  function spotlight(sel, label, pad) {
    ensure();
    const el = typeof sel === 'string' ? document.querySelector(sel) : sel;
    if (!el) { return false; }
    const r = el.getBoundingClientRect(); pad = pad ?? 8;
    const s = document.getElementById('__reel_spot');
    Object.assign(s.style, { left: (r.left - pad) + 'px', top: (r.top - pad) + 'px',
      width: (r.width + pad * 2) + 'px', height: (r.height + pad * 2) + 'px' });
    requestAnimationFrame(() => { s.style.opacity = '1'; });
    const l = document.getElementById('__reel_lbl');
    if (label) {
      l.textContent = label;
      const below = window.innerHeight - r.bottom > 90;
      l.style.top = (below ? r.bottom + pad + 16 : r.top - pad - 58) + 'px';
      requestAnimationFrame(() => { l.style.opacity = '1'; });
    } else { l.style.opacity = '0'; }
    return true;
  }
  function clearSpot() {
    const s = document.getElementById('__reel_spot'); const l = document.getElementById('__reel_lbl');
    if (s) { s.style.opacity = '0'; } if (l) { l.style.opacity = '0'; }
  }
  function kenBurns(to, ms) {
    const b = document.body;
    b.style.transformOrigin = '50% ' + (window.scrollY + window.innerHeight / 2) + 'px';
    b.style.transition = 'none'; b.style.transform = 'scale(1.0001)'; b.getBoundingClientRect();
    requestAnimationFrame(() => { b.style.transition = 'transform ' + ms + 'ms linear'; b.style.transform = 'scale(' + to + ')'; });
  }
  function endCard(img, title, line, pill) {
    ensure();
    const e = document.createElement('div'); e.id = '__reel_end';
    e.innerHTML = '<div class="card"><img src="' + img + '" alt=""><h1></h1><p></p><div class="pill"></div></div>';
    e.querySelector('h1').textContent = title; e.querySelector('p').textContent = line;
    e.querySelector('.pill').textContent = pill;
    document.getElementById('__reel_layer').prepend(e);
    requestAnimationFrame(() => requestAnimationFrame(() => { e.style.opacity = '1'; e.classList.add('on'); }));
  }
  window.__reel = { caption, press, moveFinger, release, spotlight, clearSpot, kenBurns, endCard };
  const restore = () => {
    ensure();
    const saved = sessionStorage.getItem('__reelcap');
    if (saved) { caption(JSON.parse(saved), true); }
  };
  if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', restore); } else { restore(); }
})();
`;

// ---------------------------------------------------------------------------
// Recorder state: screencast frames, cut ranges and narration beats (wall-clock seconds).
// ---------------------------------------------------------------------------
const frames = [];
const cuts = [];
const beats = [];
const now = () => Date.now() / 1000;
const pending = [];

const browser = await chromium.launch({ executablePath: EXECUTABLE, headless: true });
const context = await browser.newContext({
  viewport: VIEWPORT,
  deviceScaleFactor: DPR,
  isMobile: true,
  hasTouch: true,
  userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X) AppleWebKit/605.1.15 '
    + '(KHTML, like Gecko) Version/17.5 Mobile/15E148 Safari/604.1',
  reducedMotion: 'no-preference',
});
await context.addInitScript(initScript);
const page = await context.newPage();
const cdp = await context.newCDPSession(page);

cdp.on('Page.screencastFrame', ({ data, metadata, sessionId }) => {
  const file = `f${String(frames.length).padStart(5, '0')}.jpg`;
  frames.push({ file, t: metadata.timestamp });
  pending.push(writeFile(join(FRAMES, file), Buffer.from(data, 'base64')));
  cdp.send('Page.screencastFrameAck', { sessionId }).catch(() => {});
});

const R = (fn, arg) => page.evaluate(fn, arg).catch(() => null);
async function caption(step, title, text, pos = 'top') {
  beats.push({ step, title, t: now() });
  await R((c) => window.__reel.caption(c, false), { step, title, text, pos, total: TOTAL });
}
const clearSpot = () => R(() => window.__reel.clearSpot());
const spotlight = (sel, label, pad) => R(({ sel, label, pad }) => window.__reel.spotlight(sel, label, pad), { sel, label, pad });
const kenBurns = (to, ms) => R(({ to, ms }) => window.__reel.kenBurns(to, ms), { to, ms });

/** Run an action (usually a navigation) whose frames are dropped from the reel. */
async function cut(action, settle = 700) {
  const start = now();
  try { await action(); } catch (e) { console.warn('cut action:', e.message); }
  await page.waitForLoadState('networkidle').catch(() => {});
  await wait(settle);
  cuts.push([start, now()]);
}
const go = (path) => page.goto(`${BASE}${path}`, { waitUntil: 'networkidle' });

/** A visible finger tap: press indicator, short hold, real touch tap, ripple. */
async function tap(locator, { hold = 320, after = 250 } = {}) {
  const el = locator.first();
  await el.scrollIntoViewIfNeeded().catch(() => {});
  const box = await el.boundingBox();
  if (!box) { throw new Error('tap target not visible'); }
  const x = box.x + box.width / 2; const y = box.y + box.height / 2;
  await R(({ x, y }) => window.__reel.press(x, y), { x, y });
  await wait(hold);
  await R(({ x, y }) => window.__reel.release(x, y), { x, y });
  await page.touchscreen.tap(x, y);
  await wait(after);
}

/** A visible finger drag using real touch events. */
async function drag(x1, y1, x2, y2, ms = 1100) {
  const steps = Math.max(8, Math.round(ms / 30));
  await R(({ x, y }) => window.__reel.press(x, y), { x: x1, y: y1 });
  await wait(250);
  const pt = (x, y) => [{ x, y, id: 1, radiusX: 12, radiusY: 12, force: 1 }];
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: pt(x1, y1) });
  for (let i = 1; i <= steps; i++) {
    const k = i / steps; const e = k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
    const x = x1 + (x2 - x1) * e; const y = y1 + (y2 - y1) * e;
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: pt(x, y) });
    await R(({ x, y }) => window.__reel.moveFinger(x, y), { x, y });
    await wait(ms / steps);
  }
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
  await R(({ x, y }) => window.__reel.release(x, y), { x: x2, y: y2 });
}

/** Smoothly scroll so the element sits at `frac` of the viewport height. */
async function glideTo(locator, frac = 0.5, ms = 700) {
  const box = await locator.first().boundingBox().catch(() => null);
  if (!box) { return; }
  await page.evaluate(async ({ dy, ms }) => {
    const start = window.scrollY; const steps = Math.max(1, Math.round(ms / 16));
    for (let i = 1; i <= steps; i++) {
      const k = i / steps; const e = 1 - Math.pow(1 - k, 3);
      window.scrollTo(0, start + dy * e); await new Promise((r) => setTimeout(r, 16));
    }
  }, { dy: box.y + box.height / 2 - VIEWPORT.height * frac, ms });
}

// read-only lookup of the correct option for the practice question on screen
const norm = (s) => String(s ?? '').replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/[\s,]/g, '').toLowerCase();
function correctAnswer(moduleId, promptText) {
  const rows = JSON.parse(execFileSync('sqlite3', ['-json', '-readonly', DB,
    `select prompt, options, correct_index from practice_questions where module_id = ${Number(moduleId)}`]).toString() || '[]');
  const row = rows.find((r) => norm(r.prompt) === norm(promptText));
  return row ? JSON.parse(row.options)[row.correct_index] : null;
}

/** The on-screen option holding the correct answer (falls back to the first option). */
async function correctOption() {
  const promptText = await page.locator('.pw-prompt').first().innerText().catch(() => '');
  const answer = correctAnswer(PRACTICE_MODULE, promptText);
  if (answer === null) { console.warn('Could not resolve the correct answer for:', promptText); }
  const options = page.locator('.pw-option');
  for (let i = 0; i < await options.count(); i++) {
    if (norm(await options.nth(i).innerText()) === norm(answer)) { return options.nth(i); }
  }
  return options.first();
}

await cdp.send('Page.startScreencast', {
  format: 'jpeg', quality: 90, maxWidth: VIEWPORT.width * DPR, maxHeight: VIEWPORT.height * DPR, everyNthFrame: 1,
});

try {
  // === 1. Sign in → welcome back ==========================================
  await cut(async () => {
    await go('/login');
    await page.fill('#email', EMAIL);
    await page.fill('#password', PASSWORD);
  });
  await caption(1, 'Sign in', 'Pick up right where you left off.', 'top');
  await wait(1300);
  await tap(page.locator('button[type="submit"]'), { after: 0 });
  await cut(() => page.waitForURL((u) => !u.pathname.startsWith('/login'), { timeout: 15000 }), 900);
  await kenBurns(1.04, 4200);
  await wait(3000);

  // === 2. Smooth's briefing — today's orders ==============================
  await cut(() => page.locator('a:has-text("Continue to my voyage"), button:has-text("Continue to my voyage")')
    .first().click(), 1400);
  if (!page.url().includes('/voyage')) { await cut(() => go('/voyage'), 1400); }
  await caption(2, 'Smooth sets today’s orders', 'A short, clear plan — every single day.', 'top');
  const brief = page.locator('.sb-go');
  const hasBriefing = await brief.isVisible().catch(() => false);
  await wait(hasBriefing ? 3600 : 2400);
  if (hasBriefing) { await tap(brief, { after: 900 }); } else { console.warn('No Smooth briefing today (already dismissed).'); }

  // === 3. The map ========================================================
  await page.evaluate(() => window.scrollTo(0, 0));
  await caption(3, 'The curriculum is a map', 'Every skill is an island to sail to and conquer.', 'bottom');
  await wait(700);
  const map = page.locator('.mv-viewport').first();
  const mb = await map.boundingBox().catch(() => null);
  if (mb) {
    const cx = mb.x + mb.width / 2; const cy = mb.y + Math.min(mb.height, 380) / 2;
    await drag(cx + 80, cy + 40, cx - 90, cy - 20, 1500);
  } else {
    console.warn('map element not found');
    await wait(1500);
  }
  await wait(1300);

  // === 4. Morning Tide ====================================================
  await cut(() => go('/morning-tide'), 900);
  await caption(4, 'Every day starts warm', 'A short reading and the day’s new words.', 'bottom');
  await kenBurns(1.05, 4800);
  await wait(3800);

  // === 5. Hands-on lesson ================================================
  await cut(async () => {
    await go(`/practice/${LESSON_MODULE}/lesson`);
    for (let i = 0; i < 4 && !(await page.locator('.lw-opt').count()); i++) {
      await page.locator('.lw-next, button:has-text("next")').first().click({ timeout: 2500 });
      await wait(700);
    }
    await page.locator('.lw-opt').first().scrollIntoViewIfNeeded();
    await wait(400);
    const opt = await page.locator('.lw-opt').first().boundingBox();
    await page.evaluate((dy) => window.scrollBy(0, dy), opt.y - VIEWPORT.height * 0.62);
  }, 900);
  await caption(5, 'Learn it, hands-on', 'Interactive lessons, one idea at a time.', 'top');
  await page.evaluate(() => {
    let el = document.querySelector('.lw-opt');
    while (el && el.parentElement && !el.querySelector('svg')) { el = el.parentElement; }
    if (el) { el.id = '__reel_widget'; }
  });
  await wait(500);
  await spotlight('#__reel_widget', '', 6);
  await wait(1600);
  await clearSpot();
  await tap(page.locator('.lw-opt', { hasText: '6,000' }), { after: 400 });
  await glideTo(page.locator('.lw-opt').first(), 0.45, 600);
  await wait(2200);

  // === 6. Practice with instant feedback =================================
  // Off camera, answer until the child is on 2-in-a-row, so the on-camera answer is the
  // third first-try win and triggers the real "Level up!" celebration.
  await cut(async () => {
    await go(`/practice/${PRACTICE_MODULE}`);
    await wait(900);
    const noThanks = page.locator('button:has-text("No thanks")');
    if (await noThanks.isVisible().catch(() => false)) { await noThanks.click(); await wait(500); }
    for (let i = 0; i < 8; i++) {
      await page.locator('.pw-option').first().waitFor({ timeout: 8000 });
      if (await page.locator('.pw-dot.filled').count() >= 2) { break; }
      const before = await page.locator('.pw-prompt').first().innerText().catch(() => '');
      await (await correctOption()).click();
      await page.waitForFunction((b) => {
        const p = document.querySelector('.pw-prompt');
        return p && p.innerText !== b && document.querySelector('.pw-option');
      }, before, { timeout: 8000 }).catch(async () => {
        await page.locator('.pw-next, button:has-text("Keep climbing")').first().click({ timeout: 2000 }).catch(() => {});
      });
      await wait(600);
    }
  }, 600);
  await caption(6, 'Practise — instant, kind feedback', 'Easy → Medium → Tricky. Two tries a question.', 'top');
  await wait(2200);
  await tap(await correctOption(), { after: 300 });
  await wait(1500);

  // === 7. Streak → climb =================================================
  await caption(7, 'Three in a row? Level up!', 'First-try wins climb Easy → Tricky to master it.', 'bottom');
  await wait(300);
  const celebrating = await page.getByText(/Level up!|mastered this/i).first().isVisible().catch(() => false);
  if (!celebrating && await page.locator('.pw-streak').first().isVisible().catch(() => false)) {
    await spotlight('.pw-streak', '', 8);
  }
  await wait(3400);
  await clearSpot();

  // === Close =============================================================
  beats.push({ step: 0, title: 'SmoothSeas', t: now() });
  await R(() => window.__reel.caption(null));
  await R((img) => window.__reel.endCard(img, 'SmoothSeas', 'They always know where they’re going.', 'SEA prep · Standards 3–5'),
    `${BASE}/images/voyage/companion/smooth-cheer.webp`);
  await wait(3800);
} finally {
  await cdp.send('Page.stopScreencast').catch(() => {});
  await Promise.all(pending);
  await context.close();
  await browser.close();
}

writeFileSync(join(WORK, 'frames.json'), JSON.stringify(frames));
writeFileSync(join(WORK, 'cuts.json'), JSON.stringify(cuts));
writeFileSync(join(WORK, 'beats.json'), JSON.stringify(beats, null, 2));
console.log(`Recorded ${frames.length} frames, ${cuts.length} cuts, ${beats.length} beats into ${WORK}`);
