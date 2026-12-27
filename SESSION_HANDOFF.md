# Session Handoff — 2026-12-27 · PROD = MAIN = DEV @ 1d232d9: learning loop v2 + audit fixes LIVE; browser checks + specs:verify owed

Latest session on top. This section supersedes older ones where they conflict.


## 2026-12-27 — SHIPPED loop v2 to PROD (1d232d9) + Obsidian vault of all project docs

**State:** main = origin/main = prod = :8000 dev = `feat/learning-loop-v2` @ **1d232d9**. Nothing uncommitted in
/root/dev/formynieces-loop. This checkout (`landing/simple-devices`) is 35 behind main and carries only handoff notes +
untracked probe .mjs files — do not build from it.

- 2026-12-19: committed 1d232d9 (v2 audit P1–P3 fixes + `lessons:loop-audit`), fast-forwarded the :8000 worktree,
  backed up the dev DB to /root/dev/db-backups/dev-before-loop-audit-fixes-2026-12-19.sqlite, migrated dev.
- 2026-12-21: Isaac said "commit and push to production" → pushed feat/learning-loop-v2 → origin/main (all 10 loop-v2
  commits: How we teach page, phases 0–5, docs, audit fixes). CI run 50725391101 green; deploy ran the 5 new
  migrations (stuck ladder cols, confirmed_at + backfill of existing mastered rows, daily_plans.mission, topped_up_at,
  sayback_unconfirmed) — all additive. smoothseas.org/up = 200.
- **Owed:** Isaac's browser checks (mission rich HTML + finish line; missed re-check keeps star → Medium top-up; free
  clues; resting level → "Try another level"; parent trend range; feelings reply in Smooth chat), then specs:verify for
  LL-50..76, DM-01..10, HM-01..04, HT-01..03, FQ-07.
- **Content work from the lesson audit** (reports in /root/dev/formynieces-loop/storage/app/lesson-loop-audit/2026-12-19_084429/):
  0 misconception tags in the whole bank; 7 levels lack a prerequisite; 7 fill-blanks use "__" not "___";
  ELA-007 has no practiceItems. Re-run any time: `php artisan lessons:loop-audit`.
- **Obsidian vault** built 2026-12-27 at /root/.config/ls-obsidian/smoothseas-vault (symlink /root/dev/smoothseas-vault; zip /root/dev/smoothseas-vault.zip), registered in the self-hosted Obsidian container ("obsidian", https://obsidian.172.233.163.6.nip.io, /config/smoothseas-vault): wiki, all
  .feature specs as notes, handoffs, design/SEO docs, project memory (credentials redacted), audits, and a
  "Live classes & Zoom" section collecting all the Zoom/LiveKit ideation (options, costings, class plan, integration
  audit Phase 5, Zoom API map, open decisions). Regenerate with `python3 /root/dev/smoothseas-vault/_build/build.py`.
- **Still open from before:** Zoom vs LiveKit decision (blocks CL-12 AI assistant, per-child join links, Zoom in-app);
  sample parent digest; LinkedIn-only parents check; signup-chooser/LP-09/LP-17 browser checks.


## 2026-12-19 (later) — v2 AUDIT P1–P3 ALL FIXED + lessons:loop-audit built. UNCOMMITTED in /root/dev/formynieces-loop.

- Every finding from the v2 audit artifact fixed (P1 #1–2, P2 #3–8 + F7/F9/F11, P3 #9–17 + F12/F13). New scenarios
  LL-67..76, DM-06..10, HM-04 (in the .feature files); tests/Feature/LoopV2AuditFixesTest.php (20 tests). Full suite
  1333 passed / 14 skipped. Pint clean.
- 2 NEW additive migrations: student_progress.topped_up_at (missed re-check keeps the star/islands), reteach_sessions.
  sayback_unconfirmed (F7). Dev :8000 DB NOT migrated — needs Isaac's G7 yes after the commit is fast-forwarded there.
- Defaults chosen (flag to Isaac): clued answers neither count nor break 3-in-a-row (#12); honest trend = 30 vs 30,
  Medium/Tricky balanced, range shown, up/down only past ~2 SE (#8); "Sail the map" = mission complete once a mission
  exists (#4); lesson answers now server-side (F13 — tests use lessonCheckAnswer() helper in tests/Pest.php).
- NEW tool: `php artisan lessons:loop-audit [--module=] [--subject=] [--all] [--out=]` — LessonLoopTemplate (contract,
  numbers pulled from the loop's own constants) + LessonLoopAudit (no-AI simulator: Ace / Learner / Struggler through the
  real services, rolled-back transaction, mail/notifications/HTTP faked). 90 lessons ≈ 100 s.
  Run on a scratch copy of the dev DB: 0 blocked · 14 gaps · 76 polish · 0 ready. Reports (git-ignored):
  /root/dev/formynieces-loop/storage/app/lesson-loop-audit/2026-12-19_084429/index.md (+ lessons/*.md, audit.json).
- Next: G4 commit (include docs/reference/schema.md + docs/features/index.md regen) → ff the :8000 worktree → G7 migrate
  dev → Isaac browser checks → specs:verify. Content work from the audit: misconception tags (0 in bank), prerequisites
  for 7 levels, "__"→"___" in 7 fill-blanks, practiceItems for ELA-007.


## 2026-12-19 — v2 AUDIT DONE; NEXT = fix 2 P1s + top-up bug (awaiting Isaac's go). Nothing pushed.

**State at handoff**
- Branch **feat/learning-loop-v2** (worktree /root/dev/formynieces-loop) @ 3f574b5, 8 commits on main 46d6179, LOCAL ONLY
  (see the 2026-12-18 section below for the per-commit list). Full suite at 3f574b5: 1309 passed / 14 skipped.
- Loop worktree is DIRTY: `docs/reference/schema.md` +268 lines (uncommitted). The committed copy at 90a0ce2 has an
  empty table list (docs:generate ran against an empty DB); this diff is the correct regenerated list. Commit it with
  the next fix (G4) — don't discard.
- DEV :8000 (worktree .claude/worktrees/agent-a0d90a93b5c39d773, artisan serve --no-reload, mail=log) @ 3f574b5,
  dev DB migrated (3 additive migrations: student_progress stuck-ladder cols, student_progress.confirmed_at,
  daily_plans.mission). Pre-migration backup: /tmp/claude-0/s/268896286646/scratchpad/dev-db-before-loop-v2.sqlite
  (scratchpad — may be cleared on reboot; copy somewhere durable if it matters).
- PROD untouched @ 46d6179. landing/simple-devices has handoff commits fd2a418, b7efdb8 (+ this one) unpushed.
- Isaac's 4 design questions still unanswered → defaults in force: daily missions yes; grown-up note push+email
  ≤1/level/week; re-check 2 days after Learned; Phase 0 first.

**Docs pass (Isaac: "did you update all associated documentation?") — DONE in 3f574b5:** docs/architecture/learning-loop.md
rewritten (mermaid, rungs, Learned/Mastered, fading clues, stuck ladder, mission, honest measurement, gates, specs),
overview.md + docs/index.md, /how-we-teach clue copy, config/guides.php practice/review lines.

**Audit artifact:** "Learning loop v2 audit — 2026-12-18" https://claude.ai/artifact/LSRLYZNY3P5WTFHJWvyQNq
(background agent; read-only; couldn't build a test DB so some findings are from code reading). Original audit
F1–F6 + F8 fixed, F7 partly, F9–F13 still open. New: 2 P1 · 9 P2 · 11 P3.

P1 (must fix before Isaac tests):
1. **Raw HTML in mission exam-mix + warm-up.** `resources/views/livewire/mission-page.blade.php:56,64` and
   `warmup-walk.blade.php:33,41` output prompt/explanation with `{{ }}` → tags shown as text. Hits 2,176 of 4,181
   D3/D5 questions; 233 lose a picture/table. Fix: render exactly the way PracticeWalk's view renders rich question
   content (same sanitised `{!! !!}` path/helper — copy it, don't invent a new one). Tests used plain-text prompts.
2. **Missed review re-locks islands.** `CompetencyCheck::topUp()` sets status needs_work + mastered_at null → the
   island stops counting as conquered → later islands padlock again; a child who SKIPS the review keeps the star
   (punishes trying). Fix direction: a missed review should drop her to Medium for the climb without un-conquering
   for gating (e.g. keep a "was mastered" signal the island/gate check honours), or gate on ever-mastered.

P2 worth fixing in the same batch:
3. **Top-up → lesson (breaks LL-62).** Tested-out level + missed re-check → "Top up on Medium" → practice.walk →
   LearningGate redirects to the lesson because lesson/tutorial stages were never done. Fix: let the gate pass
   when progress shows the level was earned (mastered_at/confirmed history or the top-up state).
4. Two finish lines: "Sail the map — done for today!" fires after any stage or 5 answers, while finishing the
   mission ticks nothing in Captain's Orders. Should be one rule: mission complete = map order done.
5. Exam-mix answers aren't written to QuestionExposure → a question just seen with its explanation can be served
   in the no-help re-check.
6. A parked (resting) level stays "today's level" in the mission all day.
7. Wheel-spin count (10 answers on a rung) includes old Medium answers after a top-up → can fire instantly.
8. HonestProgress 10-vs-10 trend is mostly noise, and uses practice-bank D3/D5, not real SEA papers — label it
   honestly or widen the window.
9. F7 (partly), F9, F11 still open from the original audit — details in the artifact.
P3s (11): wording/edge cases — see artifact.

**Plan offered to Isaac (no reply yet): "Shall I fix the two P1s and the top-up bug now and update dev?"**
If yes, in /root/dev/formynieces-loop:
1. Failing tests first (rich-HTML prompt renders as HTML on /mission + warm-up; missed review keeps later islands
   open; tested-out top-up lands on practice, not lesson). Tag LL-/DM- groups (new IDs in the .feature files).
2. Fix, run affected groups, then `./vendor/bin/pest --compact --parallel` + `vendor/bin/pint --dirty --format agent`.
3. G4 commit (include schema.md), fast-forward the :8000 worktree (`git -C …/agent-a0d90a93b5c39d773 merge --ff-only
   feat/learning-loop-v2`), no migrations expected; run repo-status.sh. No push without G6.
Ask whether to include P2 #4–#8 in the same batch.

**Still owed after that:** Isaac's browser checks on dev (list in the 2026-12-18 section below) → specs:verify
(HT-01..03, FQ-07, LL-50..66, DM-01..05, HM-01..03) → G6 merge to main + push (deploys prod; the 3 migrations run
there — they're additive; the confirmed_at backfill marks existing masteries as already Mastered).
Offer stands: seed a time-shifted test child on dev to show the 2-day re-check, next-day reopen, 20-answer trend.

**Gotchas learned this build** (for whoever fixes the above):
- assertSee escapes apostrophes → use assertSeeText for "You've…".
- PracticeWalk tests on gated modules need lesson + tutorial ModuleStageCompletion rows (with completed_at), or
  LearningGate redirects and Livewire throws "Invalid snapshot".
- Guardian dashboard hides cards for a "new" child — fixtures need a StudentJourney.
- PracticeAttempt fixtures need `difficulty`.
- Clue text falls back to the lesson block `rule` — the bank has 1 hint in 6,176 questions.

---


## 2026-12-18 (latest) — BUILT: learning loop v2, all 5 phases + How we teach page — ON DEV, NOT PUSHED

Isaac: "document all the research … on the FAQs, also give a dedicated webpage that explains the methodology … then
build all phases and test one by one", then "push all these to dev so I can test". Inputs: audit artifact 38afe4e1,
alternatives 22c3e566, research report /root/dev/research/reports/Mastery learning loops and Alpha School.md,
recommendation artifact 3b22259e ("Recommended learning loop"). Isaac never answered the 4 design questions →
defaults used: daily missions yes; grown-up stuck note by push+email ≤1/level/week; re-check 2 days after Learned;
Phase 0 first.

Branch **feat/learning-loop-v2** (worktree /root/dev/formynieces-loop), 8 commits on top of main 46d6179, LOCAL ONLY:
- 2599c0b HT-01..03, FQ-07 — /how-we-teach methodology page (footer + sitemap) + FAQ group "How we teach (and the research behind it)"
- 25e1fc1 LL-50..53 Phase 0 — audit traps: gibberish say-back screen (SaybackJudge), no-AI-budget say-back judged by key words, guided-time lock lifted during re-teach, Ask Smooth works in re-teach
- f67c6f3 LL-54..59 Phase 1 — stuck ladder (StuckLadder): stuck #1 → re-teach; #2 → level rests till tomorrow, reopens warm-up (WarmupWalk, /practice/{m}/warmup) → worked examples; #3+ → StuckLevelNotification mail + push (weekly cap); 10 answers on a rung = wheel-spin; new student_progress cols help_rounds/parked_until/reopen_step/stuck_noted_at/last_help_at
- fcf6636 LL-60..63 Phase 2 — Tricky clear = Learned (confirmed_at null); no-help 3-Q Tricky re-check after 2 days = Mastered (parent push), 14-day review after; missed re-check/review → Medium, fresh streak (fixes audit F8); migration backfills confirmed_at for old masteries
- 8ddc204 DM-01..05 Phase 3 — daily missions: Orders "Sail the map" now opens /mission (student.mission, MissionPage + DailyMission service, daily_plans.mission JSON): due re-check + today's level + 2-Q exam mix (D3/D5 from learned levels, never counts for climb) → "Mission complete" + optional bonus round
- e58e3ac LL-64..66 Phase 4 — fading clues on retry: Easy auto clue, Medium "Need a clue?", Tricky none. Clue = question hint else lesson rule (bank has 1 hint in 6,176 Qs → lessons' `rule` fields matter)
- 9f1b5af HM-01..03 Phase 5 — HonestProgress: parent dashboard "Exam-style questions" card (first 10 vs latest 10 exam-mix answers, up/level/down vs her own start, needs 20 answers); Filament page "Loop results" = share of real children not progressing
- 90a0ce2 docs:generate
- 3f574b5 docs: wiki learning-loop.md rewritten for v2 (+overview/index), /how-we-teach hint copy → fading clues, config/guides.php practice+review guides. Dev fast-forwarded to 3f574b5.
- A background detailed audit of loop v2 was launched (artifact "Learning loop v2 audit — 2026-12-18") — check its findings before merge.
Full suite 1309 passed / 14 skipped. New specs: learning_loop.feature LL-50..66, daily_missions.feature, honest_measurement.feature, how_we_teach.feature, FQ-07; index updated.

**DEV:** :8000 worktree agent-a0d90a93b5c39d773 fast-forwarded to 90a0ce2 (later 3f574b5); its dev DB migrated (3 additive migrations).
Backup of dev DB before: /tmp/claude-0/s/268896286646/scratchpad/dev-db-before-loop-v2.sqlite. /how-we-teach, /faq 200.

**Browser checks owed (Isaac, on dev):** /how-we-teach + FAQ section; Orders → Sail the map → mission + exam mix;
clues on Easy/Medium/none on Tricky; get stuck → re-teach → "resting until tomorrow"; clear Tricky → "You learned it!"
+ re-check in 2 days; parent "Exam-style questions" card; admin "Loop results". Time-based screens (2-day re-check,
next-day reopen, 20-answer trend) need a time-shifted test child — offered to seed one.

**NEXT:** Isaac's browser checks → specs:verify (HT, FQ-07, LL-50..66, DM, HM) → G6 before merging to main / pushing
(push to main deploys prod; 3 migrations run there). Old Orders tests updated: map row URL now /mission.

---


## 2026-12-18 (late night) — SHIPPED: main + prod @ 46d6179 (LP-09 one button)

Isaac: "replace the two buttons with one sign up now and let it go to the wizard." Commit 46d6179 (welcome.blade.php,
LandingPageTest.php, landing_page.feature): hero + closing section now have ONE gold "Sign up now →" button →
route('signup.start') (/start, which asks student or parent first). Phone hero CTA is single-column; door-short/long CSS
removed. LP-09 scenario rewritten ("One sign-up button opens the student-or-parent wizard") → needs a fresh specs:verify.
Full suite (blank social keys) 1265 passed / 14 skipped. CI & Deploy green; prod /version = 46d6179. Checked on dev at
320×453 and 1280: button lands on /start; phone screen 1 = map + headline + button + tour link.
**Open question for Isaac:** step 1 "Create your account", the price-section plan button and the sticky phone bar's
"Create account" still go straight to parent register (route('register')), skipping the wizard. Offered to repoint them.
**NEXT (offer):** Isaac's prod browser checks → specs:verify LP-09 (rewritten), LP-17, and the sign-up chooser set
(CS-01/05/08/11/14–23, GO-19, GO-04); decide on the remaining register links; optional reel re-record (end-card ghost);
iPad-landscape cutoff 960 vs 1200; landing content leftovers (duplicate price section, "3 steps", sticky "Get the app",
teacher photo/bio, real parent quotes).

---


## 2026-12-18 (night) — SHIPPED: main + prod @ 3348c5d

Isaac said "commit and push to main". Commits 886431c (diagnostic compact) + 3348c5d (LP-17 + mobile reel) on top of
feat/signup-chooser d0a8e96 → fast-forwarded origin/main da5f4c4..3348c5d (21 commits, no migrations). Full suite with
blank social keys: 1265 passed / 14 skipped / 0 failed. CI & Deploy green; prod /version = 3348c5d. Verified on prod at
320×453: map hero + both doors + tour link on screen 1; tour link plays child-reel-mobile full screen.
**The sign-up chooser set (CS-01/05/08/11/14–23, LP-09, GO-19, GO-04) shipped BEFORE Isaac's browser checks** — he
approved knowingly. Still owed: his browser checks on prod, then specs:verify for those + LP-17.
Security note: the agent's reel script had a dev child's login hardcoded (removed before commit; now REEL_EMAIL/
REEL_PASSWORD env). If amara25 is a real child, change that password.
Branches now stale vs main: feat/signup-chooser (d0a8e96, 2 behind) — can be deleted/ff'd; landing/simple-devices holds
handoff commits only.
**NEXT (offer):** Isaac's prod browser checks + specs:verify; optional reel re-record to remove the end-card ghost;
iPad-landscape cutoff 960 vs 1200; landing content leftovers (duplicate price section, "3 steps", sticky "Get the app",
teacher photo/bio, real parent quotes).

---

## 2026-12-18 (evening) — small-screen pass: diagnostic compact layout + LP-17 map hero + full-screen tour (UNCOMMITTED)

**Prod unchanged @ da5f4c4. feat/signup-chooser unchanged @ d0a8e96 (unpushed, see next section).** This session's
work is UNCOMMITTED in the dev worktree `.claude/worktrees/agent-a0d90a93b5c39d773` (branch
worktree-agent-a0d90a93b5c39d773 @ d0a8e96, served live on dev.smoothseas.org / :8000). Isaac has NOT given G4 yet.
**Smallest target screen is now 320×453** (Isaac: small phone with browser bars).

**Uncommitted, two planned commits (G4 pending — messages were shown to Isaac):**
1. Diagnostic (`feat(diagnostic): compact small-screen quiz layout + scroll-for-more prompts`):
   `resources/views/livewire/diagnostic-walk.blade.php` (compact CSS at ≤480 wide/≤640 tall; extra-compact ≤520 tall
   hides strand + reassure line; short progress text), new `resources/views/components/scroll-more-hint.blade.php`
   (gold "More answers below ↓" pill, IntersectionObserver on a sentinel, isolated x-data — no wire:* inside),
   `tests/Feature/ChildOnboardingVoyageTest.php` (+1 test, 16 green). 320×453 fits a whole question + 4 answers.
2. Landing LP-17 (`feat(lp-17): phone + tablet map hero with parent/student doors and tour link`):
   `resources/views/welcome.blade.php`, new `public/images/landing/hero-map.webp` (64 KB), `tests/Feature/LandingPageTest.php`
   (+3 LP-17 tests, 26 green). Below 960px: voyage map + Smooth cheering, h1 "SEA prep your child will want to do.",
   one line, side-by-side doors (I'm a parent / Set up my child · I'm a student / Start free · 10 days), "▶ Watch the
   40-second tour". Badges, long lede, sign-in links hidden <960 (still in HTML; tests rely on them). Header shows the
   SmoothSeas word at all widths and hides "Sign up" <960. Styles scoped to `.hero` (the close section reuses
   .hero-cta — an unscoped rule broke it once). Map image not downloaded ≥960 (1×1 <source>). Tour plays FULL SCREEN
   <960: tour link + native play → requestFullscreen / iOS via removing playsinline; exiting full screen pauses.
   Desktop ≥960 unchanged. iPad landscape (≥1024) still gets the desktop hero — Isaac may want the cutoff raised to 1200.

**Mobile reel DONE + WIRED (uncommitted):** background agent shot `public/reels/child-reel-mobile.{mp4,webm}`
(1080×1920, 38s, 4.3 MB each, narrated) + `child-reel-mobile-poster.webp`, scripts `scripts/reels/record-child-reel-mobile.mjs`,
`build-child-reel-mobile.mjs`, `run-pipeline-mobile.sh` (needs FFMPEG_DIR + PIPER_VOICE; downloads in scratch, may be
gone). Recorded as dev child amara25@smoothseas.org (dev data advanced: rounding lesson, practice module 1 now Tricky;
briefing shows once/day, cache key `smooth-briefed:158`). Known flaw: "Level up!" ghosts faintly behind the end card
(end card ~97% opaque) — fix = one line + re-record. welcome.blade.php swaps the child pick to the mobile reel <960px
(data-mobile-* attrs); verified: phone plays mobile webm full screen, desktop keeps landscape reel. 26 landing tests green.

**Artifacts:** mobile landing audit https://claude.ai/artifact/DF6BWoGPQptQNH22GWCUvF · hero mockups canvas
(Isaac picked A "Map hero" + two doors) https://claude.ai/artifact/Ck9tTrpe4nt2Wp3AToE97L

**Waiting on Isaac:** G4 for the two commits; try the full-screen
tour on a real iPhone; decide iPad-landscape cutoff (960 vs 1200); then everything rides with feat/signup-chooser's
verify → G6 push → merge → deploy.

**NEXT:** G4 commits (landing commit now also includes the 3 reel files + 3 reel scripts). Optional: re-record to fix the end-card ghost. Landing content
leftovers from the audit (not started, not decided): delete duplicate price section, collapse "3 steps", drop
"Get the app" from the sticky bar, teacher photo/bio, real parent quotes.

---

## 2026-12-18 (late) — sign-up chooser + child self-signup set BUILT on feat/signup-chooser (UNPUSHED)

**Prod unchanged @ da5f4c4.** All work is on branch **feat/signup-chooser @ d0a8e96** (worktree
`.claude/worktrees/signup-chooser`), 19 commits ahead of main, NOT on origin. Dev (dev.smoothseas.org, :8000) serves it:
the integration worktree agent-a0d90a93b5c39d773 was fast-forwarded to d0a8e96 (mail=log, its private DB). Full suite
1261 passed / 14 skipped / 0 failed (before the last view-only tweaks; targeted tests green after).

**What was built (Isaac pre-approved commits; G1 approved):**
- Set 1: /start chooser (student or parent), landing two doors, 10 free days incl. live classes (PENDING_GRACE_DAYS=10),
  first bill at end of the child's free days, Smooth asks likes/feel on day 2 (Captain's Orders), trial reminder
  emails days 1/3/7/9, "Forgot my code" (/go/forgot), parent add-child class picker Std 3/4/5. CS-01/05/08/11/14–18,
  LP-09, GO-19, GO-04 wording.
- Set 2 (this session's second ask): CS-19 "I'll add it later" on the email step; CS-20 voyage pop-up asking for the
  grown-up's email at most once before noon + once after, days 1–2, with Later; CS-21 from day 3 every page redirects
  to /go/grown-up (no Later) until added, then confirmation email goes out (CS-12 limit applies); CS-22 Back on every
  step + phone back button (?step= in URL, can't jump ahead) + 7-stop progress track; CS-23 fits 320×568
  (no pinned buttons, compact styles, "↓ More" pass-through scroll chip, browser test SmallestPhoneFitBrowserTest).
- Artifacts: friction audit https://claude.ai/artifact/UyxVqyiUca97xsegSEDDgx · chooser mockup
  https://claude.ai/artifact/Ayy5qpVwheu2me7bEhMrTQ · mobile audit https://claude.ai/artifact/1NmeAMrwdH6DtewqbLXkRo

**Warnings before push:** blank GOOGLE_/FACEBOOK_/MICROSOFT_ keys and run the suite (CI lesson). Pest browser tests
and feature tests must run in SEPARATE invocations here (mixed runs hang). Keep "<" out of inline scripts in pages that
feature tests assertSeeText (strip_tags swallows the page). No migrations in this set.

**Waiting on Isaac:** browser checks on dev (checklist in the mobile-audit artifact), then specs:verify for
CS-01/05/08/11/14–23, LP-09, GO-19, GO-04 (re-verify). Then G6 push → merge to main → prod deploy.

**NEXT (not decided; offer):** (1) push/merge after verify; (2) mobile-audit leftovers: wizard steps still scroll at
320×568 (shorter Smooth lines), parent sign-up/sign-in text links <44px, day-1 double pop-up (email ask then welcome
briefing — maybe skip the morning ask on sign-up day), voyage map text down to 10.7px at 320 wide.

---

## 2026-12-18 — READ THIS FIRST

**main = origin/main = PROD @ da5f4c4** (deployed and verified 2026-12-18: /version shows da5f4c4, and /, /register and
/apps respond). Contains 9cb8b8e (round 1), 6f4fcae (round 2, 148 files) and da5f4c4 (test fix). The first deploy of
6f4fcae FAILED the CI gate. GO-09 GuardianRegistrationTest expected the social-first wording, but CI has no social keys;
da5f4c4 makes the test configure Google itself. LESSON: run tests with the GOOGLE_/FACEBOOK_/MICROSOFT_ keys blanked
before pushing, because the local .env has them and CI doesn't. Round 1's migration (re-teach columns) ran on prod.
Full suite on the merged tree before the commit: 1238 passed / 14 skipped / 0 failed. The browser suite was NOT run.

**Isaac's decisions 2026-12-17 (all built into 6f4fcae):** classes count in Orders; Join greyed out until 15 min before
class AND a link is set (config classes.join_opens_minutes_before); streak = finishing the day's jobs; PIN no longer
emailed; LinkedIn sign-in removed; there are no free parents; weekly parent digest built per child
(`guardians:weekly-digest`, Sundays 18:00, production only); one "confirm your child" reminder (the funnel's).

**Dev site:** dev.smoothseas.org → Caddy → :8000, started 2026-12-18 by hand (`php artisan serve --no-reload`) from the
INTEGRATION WORKTREE `.claude/worktrees/agent-a0d90a93b5c39d773` (branch worktree-agent-a0d90a93b5c39d773 = da5f4c4),
with `MAIL_MAILER=log` set on the command line (that worktree's .env says resend) and its own private SQLite copy
(taken from dev on 15 Dec). Log: /root/dev/serve-8000.log. It had died before this session (the 502), and nothing
restarts it automatically. The main checkout (landing/simple-devices) is NOT what dev serves right now.

**Branches:** landing/simple-devices @34ffa29 (handoff commits only) is 2 ahead / 2 behind main and pushed. It needs
main merged in before more work on it. fix/r2-* (5) and the 3 old agent worktrees are fully contained in main and can
be deleted (G7, ask first). The repo-ports.tsv row for 8014 is stale (that server is down).

### Isaac's open to-dos (prod settings, not code)
- Prod env: GOOGLE_/FACEBOOK_/MICROSOFT_ client IDs (sign-in buttons appear only once set); APP_IOS_TESTFLIGHT_URL /
  App Store URLs; host the Android APKs on smoothseas.org and set APP_*_APK_URL (defaults still point at dev);
  APP_NAME=SmoothSeas (emails still come from "ForMyNieces").
- Confirm the prod scheduler runs: the weekly digest goes to REAL parents from Sunday 18:00, plus the daily
  confirmation reminder.
- Browser-check the fixes (on dev or prod after the deploy).

### NEXT (not decided; offer these)
1. Send Isaac a sample digest (from the log on dev).
2. Check prod for any users whose only sign-in is LinkedIn (now removed).
3. The Join link is only generated automatically once Isaac makes the Zoom vs LiveKit decision (memory: live-class-video-platform).
4. Run the browser suite; tidy up the merged worktrees (ask first).

Audit reports: artifact 8Crcwjv43vwDMeLeN6UEnk (funnel), /root/dev/audits-2026-12-14/.

---

## 2026-12-16 — READ THIS FIRST (round-2 fix threads)

**Prod = main = origin/main @ 84bb2a3 (unchanged).** Round-1 audit fixes are now COMMITTED as **9cb8b8e** on
`worktree-agent-a0d90a93b5c39d773` (integration worktree `.claude/worktrees/agent-a0d90a93b5c39d773`, local only, unpushed).

**Round-2 fixes: 5 parallel threads, one per audit report, each in its own worktree off 9cb8b8e — all UNCOMMITTED:**

| Thread | Worktree / branch | State | Suite at last full run |
|---|---|---|---|
| orders | `.claude/worktrees/r2-orders` · fix/r2-orders | DONE (17 files) | 1125 ✓ / 1 ✗ (VC-02, then fixed; not re-run) |
| funnel | `.claude/worktrees/r2-funnel` · fix/r2-funnel | DONE (35 files + 11 new) | 1139 ✓ / 1 ✗ (SocialLogin Apple button, then fixed) |
| week | `.claude/worktrees/r2-week` · fix/r2-week | DONE (32 files + 4 new) | 1134 ✓ / 2 ✗ (both tests updated, then fixed) |
| parent | `.claude/worktrees/r2-parent` · fix/r2-parent | DONE (37 files + 1 new) incl. screensdesign research + redesign | 1159 ✓ / 0 ✗ |
| loop | `.claude/worktrees/r2-loop` · fix/r2-loop | STILL RUNNING at save time (20 files; was on its full suite) — check `git -C … status` and its report | — |

Each worktree has its own vendor copy, `.env` (⚠ MAIL_MAILER=resend → real email; don't trigger mail from dev servers) and
private SQLite DB copy. Ports used: 8041–8045 (all stopped).

Post-change docs: `/root/dev/audits-2026-12-14/parent-screensdesign-research.md`, `parent-redesign-proposal.md` (with
before/after table); screenshots `/tmp/claude-0/s/807500740718/scratchpad/shots/` (scratchpad — may be cleared). Round-2 fix
report artifacts (private): **https://claude.ai/artifact/NQfRKQAnwj8Zf99RYPvMCP** (all threads, before/after
screenshots) and **https://claude.ai/artifact/CHDZqV4HznxPu6FiuNBVQj** (parent proposal + research). Screenshots archived
durably in `/root/dev/audits-2026-12-14/r2-shots/`. When loop reports, add its results to the first artifact.

### NEXT TASK — merge + one G4
1. Wait for / collect the loop report (re-teach chat P0 #1, Next-level module 91, re-teach resume, long names #14 incl.
   VoyageCompanion "This week we're charting Factors, Multiples…", ModuleEntry.php:133 heading → childTitle()).
2. Merge all five into the integration worktree. Known overlaps:
   - **Duplicate `children:remind-unconfirmed` command** — funnel (16:00, PIN removed) AND week (17:00). Keep funnel's; drop week's
     command + schedule line + its tests' duplicate coverage.
   - `FamilyProfileWizard.php` (funnel hasPlaceholderName vs parent child-binding/phone), `child-login-card.blade.php` (funnel
     AppLinks + pair-QR vs parent restyle), `module-entry.blade.php` / `practice-walk.blade.php` (orders includes vs loop),
     `DailyPlanComposer.php` (week), `VoyageController.php` / `overworld.blade.php` (orders vs week), `welcome.blade.php`
     (funnel hero vs week signed-in bar include), `routes/console.php`, `routes/web.php`, `User.php`.
   - Parent locked `moduleId` on PracticeWalk/ModuleEntry/ReteachWalk/ClarifyChat/TutorialWalk/LessonWalk — loop edits those too.
   - Orders reads ModuleEntry's cache key `check-progress:{student}:{module}`.
3. Full suite on the merged tree → ONE combined G4 commit review (Executed-By: Claude) → G6 push only on Isaac's yes.
4. Re-audit on :8014 (restart it from the merged tree) at 320/390, then Isaac browser checks.

### Isaac's decisions pending
- Approve rewritten test assertions (orders: CO-17, CO-24, CP-03/04/05, VC-02; funnel: ChildSignup PIN, LP-13, LP-15, OC-02,
  SocialLogin; week: DR-04, ChildJourneyAudit dataset, StudentMap, LevelClimbAudit; parent: GD-07, PH-07).
- Approve the parent "Harbour" palette (sea #0b5d7a / sun #f4b740, parent screens only).
- Class never counts toward the day's ring (orders choice) — OK? Join only shows when a meeting link is set → **set
  `class_meeting_url_{group}` / `config/classes.php` meeting_url before the next class or children see no Join.**
- Streak = finish the day's jobs that are actually available (week choice; rejected "any work").
- PIN no longer emailed at all (funnel choice). Keep LinkedIn sign-in? Build upgrade path for free parents (pricing)? Weekly parent email digest?
- Prod config (not code): Google/Facebook client IDs, `APP_*_TESTFLIGHT_URL` / App Store URLs, host v1.0.3 APKs on smoothseas.org
  (`public/apps/` may shadow the new `/apps` redirect), `APP_NAME=SmoothSeas`, prod scheduler running (reminder email).
- Parent thread's dev server briefly ran from the main checkout: maybe a couple of `sessions` rows in the real dev DB; nothing else.

---

## 2026-12-15 — READ THIS FIRST

**State unchanged from 12-14:** prod = main = origin/main = landing/simple-devices @ 84bb2a3. All fix work is still
UNCOMMITTED in the integration worktree `/root/dev/formynieces/.claude/worktrees/agent-a0d90a93b5c39d773`
(branch `worktree-agent-a0d90a93b5c39d773`; suite 1117 passed / 14 skipped). No code changed this session —
only audits. Preview :8014 still running from that worktree (private SQLite copy). :8015/:8016 sim servers were stopped.

**Five audits re-run on separate threads (2026-12-14/15), all private artifacts, local HTML in `/root/dev/audits-2026-12-14/`:**

| Audit | Result | Artifact | Local file |
|---|---|---|---|
| Learning loop re-audit 2 | 21 fixed / 6 partly / 1 regressed of 28; prior 14 still open; 5 new | https://claude.ai/artifact/KvFsrjtmNVrEYv51xChbph | loop-rerun2-audit.html |
| Captain's Orders re-audit 2 | 18 fixed / 8 partly of 26; prior 11 new still open; 6 new | https://claude.ai/artifact/U8eJJ26qx7FeZA32biKhSs | orders-rerun2-audit.html |
| Parent app re-audit 2 | 15 fixed / 6 partly of 21; 2 new (1 critical) | https://claude.ai/artifact/DNypzW79Hdy1TfbAQeJJmo | parent-rerun2-audit.html |
| New-visitor funnel sim (landing → sign-up → apps) | 5 top + 13 more findings | https://claude.ai/artifact/8Crcwjv43vwDMeLeN6UEnk | funnel-sim-audit.html |
| New-student week sim (onboard + 8 days, clock-shifted) | home→/voyage, pop-ups, week diary | https://claude.ai/artifact/VRJnYwvUSEKyqe9bkv5gRC | week-sim-audit.html |

Each report has full evidence, every finding with file:line, and a fix order — read the relevant one before fixing.

**Preview DB (:8014 copy) test state left by auditors:** free-parent now has child "Amy Sibling" (id 160); Free Child has 1
pause/resume history row; amara25 has an open re-teach on level 1; amara26 mastered level 72, opened one chest, answered 2/6 of a quick check.

### Findings, consolidated by fix priority

**P0 — must fix**
1. **Re-teach chat never opens** (loop, week sim): "Let's do it with Smooth" dims the screen, no panel, child trapped; reload wipes the re-teach. Maths, ELA, desktop. `resources/views/livewire/clarify-chat.blade.php:87`. New student was stuck on level 1 days 1–4.
2. **Cross-family data leak — homework** (parent, NEW): `$wire.set('studentId', 82)` loads another family's child; ownership only checked in mount; hand-in/uploads follow it. `app/Livewire/HomeworkPanel.php:30-32, 122-126` → `#[Locked]` + authorize on every action. Grep other Livewire components for the same unlocked studentId pattern.

**P1 — high**
3. **Parent actions hit the wrong child** (confirmed live): Pause on "Amy" paused Free Child; Resume did nothing and switched child. `GuardianDashboard.php:110-143`, `GuardianLearningControls.php:21-57`. Profile wizard saved "Decimals" to the first child: `FamilyProfileWizard.php:54-58, 78-80`. Bind every action to the on-screen child (ChildContext), never the session child.
4. **Delete account has no confirmation**: `wire:confirm` sits on the submit button, not the form → goes straight to server. `resources/views/livewire/guardian-account.blade.php:138, 153-154`.
5. **"Next level →" wrong target**: opens empty module 91 "Number" (1 of 0) and ignores the current island (ELA mastery jumped to a maths island). `PracticeWalk.php:371`, `AdventureMapBuilder.php:128-143`. Check if module 91 exists on prod.
6. **Re-teach progress not saved**: reload restarts at "Checks: 0 of 3" (`LessonWalk.php:206-209`); resumed proof repeats the already-right question while saying "two to go" (`ReteachWalk.php:157`, `module-entry.blade.php:134`).
7. **Orders ring/Join at class time**: ring 1/3→1/4 at 18:21 and back at 20:01; Join only checks the clock, bounces when no meeting link. `StudyLoopTasks.php:50-63`, `TodaysOrders.php:140-151`, `ClassJoinController.php:42-44` → keep class out of the ring; show Join only when a session with a link is open.
8. **Morning Tide vanishes**: reading level drops to 1 but passages only exist at levels 3–7 → "no new reading" from day 7 while Orders still lists it. `app/Services/Reading/DailyReadingService.php:25, 65-72, 144-158` → clamp to nearest available level (and don't list the job if nothing to read).
9. **No Voyage streak possible**: streak needs ALL the day's jobs (`StreakEconomyService.php:40-63`), so #1 and #8 block it for days. Make the streak achievable (e.g. any meaningful work, or only jobs that are actually available).
10. **Home page `/` → /voyage on the web** (Isaac's report): `NativeAppScreens.php:28, 55-57` redirects signed-in children; child logins are always remembered (`LoginRequest.php:59-62`, FR-09) → for up to 400 days any browser that had a child sign in loses the landing page. Fix: redirect only inside the Kids app; on the web show the landing page with a "signed in as X — go to my Voyage" bar.
11. **Pop-ups not mobile-friendly** (Isaac's report; tested 320/360/390): Ahoy briefing list 178px box for 227px content, no scroll cue (`smooth-briefing.blade.php:8-12`); tip offer fixed over START with 40px buttons (`smooth-guide.blade.php:45, 51`); Orders sheet auto-opens right after the briefing (stack, one pop-up per visit); primary buttons below the fold on welcome-back splash, boarding pass, PIN keypad; tap targets: Back 56×31, "Not now" 24px tall, help ✕ 23×25. Treasure chest offered twice (welcome-back + Voyage pop-up) and the pop-up has no close/focus (`student-splash.blade.php:72`, `treasure-chest.blade.php:19-33`). Standard: bottom-sheet pattern, max-height 85dvh with internal scroll, sticky CTA, ≥44px targets, one modal at a time.

**P2 — medium**
12. Half-done quick check still says START (`TodaysOrders.php:198-203`); level-page bar ticks "Check" while saying "Finish your quick check (3 of 6)" (`module-entry.blade.php:69-74`).
13. Done "Sail the map" row names a lesson never opened (`TodaysOrders.php:130`) — record the lesson actually done.
14. Long syllabus names still shown to children: `ModuleEntry.php:133`, `StudyLoopTasks.php:51,83,94`, `VoyageCompanion.php:82-93` → use `config/module_titles.php`.
15. Progress contradictions: rail vs level list (`module-entry.blade.php:69-76`); locked levels badged "THIS WEEK" (`island.blade.php:346`); answer revealed after 2 misses returns as "Yes! 🎉" (`LessonWalk.php:504`); Voyage Continue card points at a locked level (`VoyageController.php:72`).
16. "Not yet" card shows "30 000" vs options "30,000" (`practice-walk.blade.php:171`); fill-in "Also,," double comma; Smooth's bubble covers end of main practice button.
17. Login streak ignores remembered sessions (`AuthenticatedSessionController.php:38`) — count daily activity, not form logins.
18. First-day contradictions: parent dashboard "behind / hasn't practised / didn't join Monday's class" for a class before signup (`GuardianDashboard.php:157-160`; also block of zeros before login card `guardian-dashboard.blade.php:110-196`); placement says "strong in Number Concepts… begin with Number Concepts" (`DiagnosticWalk.php:207-215`).
19. After email verify, parent lands on empty "Add your first child" again (`VerifyAccount.php:159`).
20. SEA year picker offers 2026 (past) (`child-setup.blade.php:361`, `family-confirm.blade.php:57`).
21. Child PIN emailed in plain text to whatever address the child types (sign-up email) — reconsider. Grown-up confirm: only one email ever, no reminder before the day-4 hold.
22. Book-a-call says "booked" before it's confirmed.

**Funnel / prod config (Isaac's to-dos, not code):**
- Landing promises "Google, Facebook or email" but PROD has no social buttons; `/auth/google/redirect` 404 → set Google/Facebook client IDs on prod (or change copy `welcome.blade.php:348, 445`; `SocialProviders.php:17-21`).
- iOS: `APP_PARENT_APP_STORE_URL`/`APP_KIDS_APP_STORE_URL` unset, no TestFlight link; Kids-app links Android-only (`config/apps.php:18,25`, `child-setup.blade.php:285-291`, `child-login-card.blade.php:88-93`). No web manifest / apple-touch-icon (404) for Add-to-Home-Screen.
- Android APKs work but served from dev.smoothseas.org, dated 30 Nov (stale?); smoothseas.org/apps 404; not on Play.
- Prod `APP_NAME` still "ForMyNieces".
- Code: desktop hero broken on prod (one word per line) — `.loop{grid-column:1/-1}` (`welcome.blade.php:309, 362`). 892 KB poster image dominates landing weight.

### NEXT TASK — one fix round in the integration worktree (awaiting Isaac's go)
Order: P0 #1–2 → P1 #3–11 (parent items done as part of the redesign below) → P2 as time allows → funnel code items
(hero CSS, iOS link fallbacks, manifest) → full suite → ONE combined G4 commit review (`Executed-By: Claude`).
Don't run the worktree migration on the real dev DB without a G7 yes.

### Parent dashboard redesign — Isaac's brief (2026-12-15)
Isaac wants the parent dashboard fix to go further: **research https://screensdesign.com** (a library of real mobile-app
screens/flows) for proper low-friction UI themes and approaches, and make **daily checking-in and navigation simple and
effective**. **Free to change the colour scheme**, layout, components.
- Step 1 (research, before code): browse screensdesign.com for parent/family, habit-tracker, kids-learning,
  fitness/health-summary and banking-overview apps — look at: daily summary "today" cards, one-glance status, bottom tab
  bars, child/account switchers, streak/progress visuals, empty/new-user states, settings with confirmations, notification
  digests. Save notes + screenshots/links to `/root/dev/audits-2026-12-14/parent-screensdesign-research.md` (site may be
  partly paywalled — record what's visible; fall back to public app-store screenshots of the apps it lists).
- Step 2: short design proposal (artifact) — the parent's 10-second daily check-in, navigation model (keep or refine the
  4 tabs Home/Progress/Class/Settings + child chips), new palette, components — show Isaac before building (design
  discussion first, per CLAUDE.md).
- Step 3: build it in the integration worktree together with fixes #2, #3, #4, #18, #19, keeping `ChildContext` +
  `ChildProgressReport` as the single sources; Filament not involved (Livewire/Blade). Existing design notes:
  `/root/dev/audits-2026-12-14/parent-design.md`, `parent-research.md`.
- Re-audit the parent app on :8014 at 390px after.

### Isaac's still-open decisions (carried from 12-14)
Approve changed tests (ClarifyChatTest LL-15 rewritten; GuardianDashboardOverviewTest; GD-09/PauseResume retargeted; 3 Orders
copy assertions); which proposals to build (misconception coaching, read-aloud, mastery "3 of last 4", parent digest, stuck
alerts…); reset CS-08 grace on the real dev DB?; keep `tests/Browser/Screenshots/` out of commits.

---

## 2026-12-14 — (superseded by 2026-12-15 above where they conflict)

**Live on prod:** smoothseas.org @ 84bb2a3 (= main = origin/main = landing/simple-devices). Main tree clean (only untracked *.mjs probes).

**All new work is UNCOMMITTED** in the integration worktree:
`/root/dev/formynieces/.claude/worktrees/agent-a0d90a93b5c39d773` (branch `worktree-agent-a0d90a93b5c39d773`, base 84bb2a3).
94 files changed + 21 new. Full suite there: 1117 passed / 14 skipped / 0 failed (incl. browser tests). Pint clean.
It combines three fix threads (their own worktrees agent-acbe49d… / agent-ae7b627… / agent-a838148… are now redundant, can be removed after commit):
- **Learning loop** LL-30..49 (re-teach keeps rung + resumes + expires 3d, 2 typed proofs, AnswerMatcher, every miss teaches, honest try-2/streak/mastery copy, answers kept server-side, quick-check resume, calm chat, contrast). New migration adds 2 cols to `reteach_sessions` — run ONLY on the preview DB copy so far.
- **Captain's Orders** CO-16..32 (390px overflow fixed, today = today, one shared "next lesson" service `TodaysOrders`, briefing = orders, one pop-up per visit, glow doesn't move, ticks match effort, class Join window, child titles `config/module_titles.php`, hand-offs, a11y). CO-06/13/14 reworded → STALE, need re-verify.
- **Parent app redesign** PH-01..07 (4 tabs Home/Progress/Class/Settings, child chips via `ChildContext`, one `ChildProgressReport` for all numbers, honest new-child state, settings w/ confirmations, Google-signup password/delete, homework in parent shell).

**Preview server:** http://172.233.163.6:8014 (`php artisan serve` from the integration worktree, private SQLite copy at its `database/database.sqlite`; row in repo-ports.tsv). Logins: children amara25 / amara26 PIN 2468 via /go; parents emu-parent@ / free-parent@smoothseas.test, password `password`. I reset `pending_since` for amara25/26 on the COPY only (CS-08 3-day grace gate had locked them).

**Re-audits (run against :8014):** loop 22/28 fixed, 5 partly, **1 regressed**; Orders 18/26 fixed, 8 partly, 11 new; parent 15/21 fixed, 6 partly.

**NEXT TASK (proposed, awaiting Isaac's go):** one fix round in the integration worktree, then full suite, then ONE combined G4 commit review (~12 commits, plans in the thread reports; each `Executed-By: Claude`). Fix list:
1. **CRITICAL** — re-teach chat never opens: panel stays hidden under the dim layer (`resources/views/livewire/clarify-chat.blade.php:87`); child is trapped, reload wipes answers.
2. "Next level →" after mastery opens empty module 91 "Number" (no questions/lesson) — check if 91 exists on prod.
3. Re-teach resume isn't real: re-teach lesson checks not saved; proof repeats the question already answered right.
4. Orders: ring total changes at class time (0/3 → 0/4); Join bounces while a second "Class is starting!" Join shows → keep class out of the ring, show Join only when a session is open.
5. Orders: half-done work still says "Start" (`TodaysOrders.php:198-203`).
6. Parent: actions use the session child, not the one on screen (`GuardianDashboard.php:110-143`, `GuardianLearningControls.php:21-57`); profile wizard saves tricky areas to the first child (`FamilyProfileWizard.php:55-58`).
Then the Medium items in the re-audit reports as time allows.

**Isaac's open decisions:**
- Approve changed tests (none deleted): ClarifyChatTest LL-15 rewritten; GuardianDashboardOverviewTest streak→days-active + ?section redirects; GD-09/PauseResume now target GuardianLearningControls; 3 Orders copy assertions.
- Which proposals to build: tag ~6,000 wrong options for misconception coaching; re-teach just one block; read-aloud; mastery "3 of last 4"; 3 orders/day + bottom bar; parent weekly digest; parent stuck-alerts.
- Reset CS-08 grace on the REAL dev DB? amara25/26, ky57, isaac86 are past 3 days on :8000.
- `tests/Browser/Screenshots/` untracked in agent-a838148… worktree — keep out of commits.

**Audit reports** (private artifacts):
- Originals: Orders https://claude.ai/artifact/QP2E8Bqqt6iiSAgsqHsSnf · Loop https://claude.ai/artifact/H5gW86gtpqxo2yCTSpbFUV · Parent https://claude.ai/artifact/DZCfe8P42DLNrVfP8gT9EA
- Re-audits: Orders https://claude.ai/artifact/JctUfVfLNBbdNXJFcB96Ma · Loop https://claude.ai/artifact/DvW5kTZq12L5VGbWQg3kin · Parent https://claude.ai/artifact/Ck5cCMtm7kfzHiQjhxn6ha
- Local copies + research/design notes: `/root/dev/audits-2026-12-14/` (loop-research.md, parent-research.md, parent-design.md, all six HTML reports, parent contact-sheet).

**Side discussion — live-class video (no code, decisions pending):** see memory `live-class-video-platform.md`.

---

## 2026-12-12 — READ THIS FIRST

**Live on prod:** smoothseas.org @ 76944ed (unchanged since 2026-12-08).

**Pushed to origin, NOT merged to main** (`landing/simple-devices` @ 3b0e3c3, 18 ahead of main, 0 ahead of origin;
merging to main deploys — needs Isaac's go-ahead):
- 9eac514 friction fixes FR-01..14; d73a57c + phase-3 cleanup commits; c73a9a3 Ship's Log fold; 2fa97b1 site audit (all from 12-09/12-10).
- 4bb0998 OV-01..09 child onboarding voyage (Smooth welcome, boat, map-drawing quiz, world reveal).
- c4d54f7 + 3ded6d6 CS-01..13 child self sign-up, grown-up confirms by email.
- 84c0074 sign-up folded into the /onboard wizard (9 steps: name, class, boat, likes, feel, PIN, email, boarding pass, chart).
- a66d186 TP-01 tour REMOVED → optional first-time Smooth tips (lesson, Captain's Orders, crew); TC-01 treasure chest
  for every reward (xp_events.celebrated_at); OV-10 boat in the child's colour; boarding pass keep-safe advice; email has login+PIN.
- 3b0e3c3 CO-13 class card inside Captain's Orders (map keeps live moments + Join bar only); CO-14 SmoothBriefing — once a day
  Smooth sails in with today's jobs + week's mission; CO-15 Captain's Orders glow every 30 min (localStorage 'ss-orders-attn-at').

**Uncommitted, NOT mine — leave alone:** ~31 dirty files of other work (crews CW-* renames, LL-28 comments, daily summaries,
pacing services, docs/reference regen, 04_FEATURE_INDEX rows, several tests) + untracked *.mjs probes. Stage only named files.

**Warnings before merging to main / prod:**
- New migration 2026_12_11_151021 (xp_events.celebrated_at, backfills) + earlier OV/CS migrations run on deploy.
- Plus all the 12-10 warnings below (scheduler starts every job on prod; reseed blog; phase-3 drops tables).
- Dev sends real email via Resend for CS confirmations.

**Isaac's to-dos (browser checks on dev.smoothseas.org/go, then "verified" → specs:verify + ledger commit):**
- OV-01..10 + CS-01..13 wizard (/go → I'm new).
- TP-01 tips, TC-01 chest, CO-13/14/15 (log in e.g. amara25 / 2468: briefing → Aye aye → Orders glow; class card in Orders).
- Still from 12-10: Ship's Log tab, sign-up, add-child, GO-09; SH-05 STALE re-verify.

**Open questions for Isaac:** fold the /welcome-back streak splash into Smooth's briefing (one greeting)? Google-only buttons on
the confirm page? Clean up dev test accounts (amara12/amara25, ovshot, parent delivered@resend.dev)?

**Walkthrough artifact:** child onboarding walkthrough (version 1797016929-e42d) — does not yet show the briefing.

**NEXT TASK:** Isaac's browser checks above, then specs:verify. After that, the admin "Scheduled jobs" panel (12-09 section) before any push to main.

---
# Session Handoff — 2026-12-10 · Feature cleanup phases 1–3 committed, site audit done (uncommitted), jobs panel still NEXT

Latest session on top. This section supersedes older ones where they conflict.

## 2026-12-10 — READ THIS FIRST

**Live on prod:** smoothseas.org @ 76944ed (unchanged since 2026-12-08).

**Committed, NOT pushed** (`landing/simple-devices`, 10 ahead of origin; pushing to main deploys):
- 9eac514: FR-01..14 friction fixes. 13c2441: the 12-09 handoff. Both from the last session.
- d73a57c: cleanup phases 1–2, specs only. Retires 10 never-built features and 12 scenarios; onboarding_wizard was kept.
- Phase 3. Each migration archives its data to JSON before dropping (`App\Support\TableArchive` →
  `storage/app/private/archive/feature-cleanup-2026-12-10/`):
  - 82116a0: lead magnet / lead_capture (drops leads, users.trial_ends_at)
  - 5cabefd: guided user testing `/user-testing` (drops verification_runs). `Services/Verification` is kept.
  - 829a62c: nightly persona agent (drops persona_runs, persona_findings)
  - 1ca8104: live chat widget (drops chat_*)
  - d21057a: school journal (drops 3 tables and daily_plans.focus_hint). OcrService moved to `Services/Vision`.
  - f179bf9: on-device local reminders (drops users.reminders_opt_out). The native app is push-only now and clears old reminders.
- c73a9a3: Ship's Log fold. One "Ship's Log" tab on the Voyage home; `?tab=logs` aliases to journal.
- Isaac's decisions: keep the past paper bank, cut the lead magnet, fold Ship's Log, copy then drop.

**UNCOMMITTED, finished, waiting on Isaac's G4 "yes":** the site audit plus the GO-09 rewrite. Commit message already drafted:
"fix(audit): site-wide route audit + fixes it found". Files:
- `tests/Feature/SiteAuditTest.php` (new). It crawls all 131 GET routes as guest, guardian, student and admin; no 5xx allowed.
- `app/Filament/Resources/SyllabusModules/SyllabusModuleResource.php`: the admin 500 (Filament v3 action namespaces → v4).
- `app/Http/Controllers/DashboardController.php`: admins go from /dashboard to the panel.
- `database/seeders/DemoStudentSeeder.php`: did_well must be an array.
- 29 `database/data/blog/*.md` files ("Start free" → book-a-call; school-journal claims removed) plus a guard test in `tests/Feature/OfferCopyTest.php`.
- 7 `tests/Browser/*` files updated to the current UI.
- GO-09 rewrite, approved by Isaac: `formynieces-spec/features/guardian_onboarding.feature`, `tests/Browser/GuardianOnboardingFlowBrowserTest.php`, and a comment in `tests/Feature/GuardianRegistrationTest.php`.
- Stage ONLY these files. The tree holds about 70 other dirty files from earlier work (the 12-09 BDD update, TU-05, `04_FEATURE_INDEX.md` rows, docs/reference regen). Leave them.
- Status: feature suite 945/945; browser 50/50.

**Testing gotcha:** run browser files ONE AT A TIME with a `timeout`. A whole-directory run, or browser and feature files mixed in one command, hangs and leaves orphaned `playwright run-server` processes. Kill those by PID only, never `pkill -f pest`, which also kills your own shell.

**Warnings before the next push:**
- The scheduler (FR-01) starts every job on prod for the first time. `personas:run`, `funnel:weekly-question` and `verification:*` are gone now, so the AI-credit risk is smaller.
- After deploy, reseed the blog on prod: `docker exec formynieces php artisan db:seed --class=ArticleSeeder --force`. deploy.sh doesn't seed.
- The phase 3 migrations drop tables on prod. The JSON archive and the 4-hourly DB backups cover this.

**Isaac's to-dos:**
- Say yes to the audit commit, then push (separate approval).
- Browser checks: the Ship's Log tab, sign-up, add-child and GO-09. Then `specs:verify` GO-09.
- SH-05 is STALE from an earlier spec edit and needs a re-verify.
- Optional: delete the old school-journal upload images on disk; drop the local-notifications plugin from the next Capacitor shell build.

**Reports:** cleanup plan https://claude.ai/artifact/TwWpzM5U1EPGxXDpU6ksn8 · audit report https://claude.ai/artifact/YGeb7dUaKtnmsyVEq7vKe1

**NEXT TASK, unchanged from 12-09:** the admin "Scheduled jobs" panel, built before pushing. See the 12-09 section below.
Its job list is shorter now, because the persona, funnel and verification jobs were removed.

---

## 2026-12-09 — READ THIS FIRST

**Live on prod (smoothseas.org @ 76944ed, deployed 2026-12-08 23:17 AST after a backup):**
phases 1–4 of the classes×app integration, native-app fixes NA-01..10, and the in-app
Parents/Students toggle fix. All Dec-8 migrations ran on prod (time shift checked: -4h).
Isaac's browser checks + `specs:verify` are still outstanding for NA, CL-18..20, HW-11/12,
CP-07/08, XP-10..13, CR-01..05, FQ-06, LP-17.

**Committed, NOT pushed (pushing to main deploys to prod):**
- `landing/simple-devices` **9eac514** — FR-01..14 friction fixes (spec
  `formynieces-spec/features/friction.feature`, tests `tests/Feature/FrictionFixesTest.php`):
  - FR-01: `[program:scheduler]` in `docker/supervisord.conf`. Prod had NO scheduler until
    now; staging is skipped via an early return in `routes/console.php`.
  - FR-05: 6-digit single-use Kids app codes (15 min). `AppPairing` service, `AppPairController`,
    `/go/pair`, and a "Get a Kids app code" button on `ChildLoginCard`. A code is also issued at
    child setup. The same-phone button is `smoothseaskids://pair?code=`.
  - FR-04: bare username sign-in. FR-09: students are remembered on the web.
  - FR-08: register goes to child-setup first; email verification is required from the
    2nd child onward. FR-12: a single password field with a Show button.
  - FR-03: tapping a push or local reminder opens its deep link. FR-06: Kids app links come
    from `config/apps.php`.
  - FR-10: the daily summary is scheduled for production only, and also sent as a Parent push.
  - Migration `2026_12_09_074642_create_app_pair_codes_table` has not been run on the dev DB.
- `capacitor-shell` **adad783** (+ 7e37e14 v1.0.2). The Kids app URL scheme `smoothseaskids`
  is registered for iOS and Android. Pushing this triggers the TestFlight build.

**Warn Isaac before the first prod push with the scheduler:**
- Every scheduled job starts on prod for the first time, including `personas:run`
  (spends AI credit) and `funnel:weekly-question`.
- The dev cron (`/root/dev/formynieces`, `MAIL_MAILER=resend`) sends real email from the
  dev DB.

**NEXT TASK (Isaac asked; build before pushing): admin "Scheduled jobs" panel.**
- A Filament page listing every scheduled job plus the queued job `ScoreWritingSubmission`.
- Columns: AI cost, CPU, memory, estimated duration (average of recent runs), last run duration.
- An on/off switch per job.
- Design agreed so far:
  - `job_runs` table, recorded from `CommandStarting`/`CommandFinished` events inside the
    command's own process. Measure `microtime`, `memory_get_peak_usage`, and `getrusage`
    utime+stime.
  - AI cost = a new in-process meter that `LlmService::meter()` adds to for every call (it
    currently meters only when a studentId is set), plus `PersonaRun.cost_usd` created during
    the run.
  - Switches are `Setting` rows (`job_enabled:<command>`), applied via `->skip()` on the
    schedule events in `routes/console.php`.
  - AI-spending jobs default OFF: `personas:run`, and `ScoreWritingSubmission` (essay marking,
    no non-AI fallback). When essay marking is off, the job leaves essays unscored. Switching
    it back on re-dispatches every unscored submission. Tell Isaac that children's essays wait
    for feedback while it's off.
  - No other scheduled job uses AI (checked).

**Isaac's question, answered:**
- Isaac asked: use Firebase for Apple too?
- Answer: possible (FCM relays to APNs), but not simpler.
  - You still create the Apple .p8 key and upload it to Firebase.
  - You still need the Push capability.
  - The iOS app would need the Firebase SDK, so APNs-token code would change to FCM tokens.
- Direct APNs is already built and wired. Recommendation: Firebase for Android only.

**Isaac's to-dos:**
- Switch on Push for both App IDs.
- Set `APNS_*` + `APNS_PRODUCTION=true` on prod.
- Set up Firebase (Android).
- Set `APP_KIDS_APP_STORE_URL` when the listing exists.
- Set `APP_NAME=SmoothSeas` on prod.
- Not built:
  - native Google/Apple sign-in (needs keys + plugins)
  - diagnostic split (FR-15, his call)
  - QR code (needs a library; the code covers same-device)

Audit docs: native https://claude.ai/artifact/AUcHG5wRNqUgSrwEupoiQa ·
friction https://claude.ai/artifact/93h4Xrju4EmssYSX9pNHeu

---

# Session Handoff — 2026-09-13 · Flutter-ui rewrite + shared repo-state system

Latest session on top. This section supersedes older ones where they conflict.

## 2026-09-13 — READ THIS FIRST
Full detail is in memory: `session-2026-09-13-flutter-ui-repostate.md`. Summary:

- **Flutter rewrite** on worktree `/root/dev/formynieces-flutter` (branch `flutter-ui`,
  f8dba90). Student app first, test-gated parity loop. API up on **:8011**
  (`setsid nohup php artisan serve --host=0.0.0.0 --port=8011`). Child 8/13 surfaces
  (iteration 1 = welcome-back). NOT pushed to origin — needs Isaac:
  `git push -u origin flutter-ui`. Parity tooling in `formynieces-spec/mobile/`
  (parity.yml, PARITY_LOOP.md, tools/parity-gate.sh — run as a single `bash <path>`).
  Emulator accounts: emu-parent@smoothseas.test / emu-child@smoothseas.test (password).

- **Shared repo-state system (NEW):**
  - `bash /root/dev/repo-status.sh` = live repo diagram ("repo update").
  - `/root/dev/repo-ports.tsv` = ports registry (append when you start a server).
  - `/root/dev/REPO_STATE.md` = cached snapshot.
  - Rule in this repo's `CLAUDE.md` (VPS section, **uncommitted on main**): every agent
    shows the diagram after any commit/merge/push/branch/server change.
  - **Git-hook auto-refresh — Isaac must install once** (agent is classifier-blocked
    from setting hooksPath): hooks staged at `/root/dev/.githooks/`. Run:
    `chmod +x /root/dev/.githooks/* /root/dev/repo-status.sh && cd /root/dev/formynieces && git config core.hooksPath /root/dev/.githooks`

---

# Session Handoff — 2026-09-11 · Branch integration, practice-exposure fix, mobile & past-paper specs

## Branch state (2026-09-11) — READ THIS FIRST
- **Everything is integrated into `main` (`b342baf` = `origin/main`).** All local branches were folded in;
  there is no unmerged/uncommitted work except the ONE landing fork below.
- `main` now contains: the **codex mobile docs** (`07_MOBILE_APP_ROADMAP.md`, `MOBILE_API_CONTRACT.md`,
  `features/mobile_{child,parent}_app.feature` = MC-01..07 / MP-01..08, `mobile-prototype/`) — **plan +
  static prototype only, no Flutter app, no tests**; the **past-paper spec** (`past_paper_bank.feature`
  PP-01..25 + object/screens/roadmap edits, "AI-drafted, human-approved" constraint change); the
  **homepage restore + social-first register**; onboarding/tour/diagnostic fixes.
- **Three git worktrees are live — one per agent** (all currently 0-ahead of `main` for COMMITTED work,
  but each may hold its own UNCOMMITTED changes only visible in that dir):
    - `/root/dev/formynieces` → branch **`main`** (orchestrator / this session; dev server serves this)
    - `/root/dev/formynieces-claude2` → branch **`parallel-task`** (claude2 agent)
    - `/root/dev/formynieces-codex` → branch **`codex-work`** (codex agent)
  Redundant branch `fix/practice-exposure` was deleted (fully merged). Do NOT delete `parallel-task` or
  `codex-work` — they are checked-out worktrees in active use.
- **Landing fork PARKED (decision: keep main's homepage).** `origin/codex/simplify-homepage-messaging`
  (1 commit, "Simplify landing page messaging") CONFLICTS with main's `welcome.blade.php` — NOT merged,
  left on the remote for reference. Do not merge without a fresh decision.

## Practice-exposure bug — FIXED (on `main` + deployed) 
- **Bug:** `PracticeWalk` recorded a question exposure on SERVE, so the global no-repeat rule (LL-18)
  permanently burned questions a student merely viewed and never answered — dead-ending practice on
  "More practice coming soon" with a fully-stocked bank. Hit in prod by student Cayla (#16) on MATH-006 D1
  (seen 20/20, answered 0).
- **Fix (`ffd5cfb`):** record the exposure in `choose()` (on answer), not on serve; strict no-repeat kept.
  Regression test in `QuestionExposureTest`. Full suite green (804).
- **Repair command (`b304d4e`):** `php artisan practice:heal-exposures` (dry-run default, `--apply`)
  deletes only serve-only PRACTICE exposures (never-answered); never touches check/tutorial exposures,
  `student_progress`, or `practice_attempts`.
- **Prod:** Cayla manually unblocked 2026-09-11 (41 stale `context=practice` rows deleted via tinker;
  progress untouched). Fix + command are now on `origin/main` and deployed, so it won't recur.
- Left in the prod container `/tmp/`: throwaway diag scripts `cc.php cc2.php hd.php ha.php` (harmless).

## Prod content gap (open)
- Production **reading passages + vocabulary are essentially empty** (L3–L7 ≈ 0/30; ~2 vocab words) —
  the daily morning ritual has no content on prod. Practice/lessons/writing ARE stocked. Needs a seed/deploy.

# Session Handoff — 2026-09-07 · Parent onboarding redesign, teaching-model eval, observability spec

Latest session on top. The older sections below (2026-08-31 / 09-01) still describe most of the app,
but where they CONFLICT with this section, THIS wins — notably the T&C scroll gate and the single-page
register form described below are GONE.

## Standing state (2026-09-07)
- Branch `main`; all our work COMMITTED + PUSHED (HEAD `5327d62`). Prod auto-deploys on push.
- Working tree has UNRELATED uncommitted changes from the OTHER agent session (`welcome.blade.php`,
  `PlacementReportResult`, `User.php`, `LandingPageTest`, funnel services, a trial migration, reels/pdf) —
  NOT ours; leave them. The single red test in a full run (`WelcomePageTest`) comes from that welcome edit.
- Dev DB = SQLite `database/database.sqlite`. Reset (destructive, G7, run via `!`): `php artisan
  migrate:fresh --seed --force`. Seeded logins all pw `password`: guardian `mummy1@test.com` (verified,
  has a student) or `guardian@test.com`; student `student@test.com`; admin `admin@smoothseas.org`.
  Demo pair `demo-guardian@smoothseas.test` / `demo-student@…` pw `smoothseas`.
- `php artisan onboard:demo --state=fresh|added|mid-diagnostic|diagnostic-done|complete` provisions a
  demo guardian+child at any lifecycle state and PRINTS the credentials.

## TEACHING-MODEL DECISION (committed `c1efca6`; prod `.env` NOT yet set)
- 35-model + 5-frontier hand-judged eval (scratchpad, now retired). Quality ceiling ≈ 9.7–9.8; frontier
  flagships (opus/gpt-5/grok) NOT worth 3–10× the cost on short Socratic turns.
- Chain set as `config/services.php` DEFAULTS: primary **`z-ai/glm-5`** (9.7, 0 empties, ~2.2s, ~$0.60/mo
  worst-case, under the $1 soft cap) → fallback `qwen/qwen3-max` → `anthropic/claude-haiku-4.5`.
- **ACTION PENDING (Isaac/ops):** repo defaults don't override prod `.env`. Set on prod:
  `LLM_MODEL=z-ai/glm-5`, `LLM_FALLBACK_MODELS=qwen/qwen3-max,anthropic/claude-haiku-4.5`,
  `LLM_PRICE_INPUT_PER_MTOK=0.60`, `LLM_PRICE_OUTPUT_PER_MTOK=1.92`, then `php artisan config:clear`.
- Alt: `qwen3.8-flash` (9.2/$0.15) best value but flaky (~50% empty) unless provider-pinned;
  `glm-5.3-flash` great quality but ~80–100% empty (unusable); gpt-5-mini/nano empty via chat/completions.

## PARENT ONBOARDING REDESIGN (this session's main work — all shipped)
Driven by real parent feedback (confusing wizard, hidden child login, scroll-gated T&C) + a "≤3-min guided
signup" goal. Mockups first (2 private artifacts: parent-portal redesign + Free-vs-Full "SmoothSeas Plans").
- **T&C scroll gate REMOVED** (`27eacec`): `/register` now a plain tickable checkbox + Terms/Privacy links.
- **Child login is now findable** (`27eacec`): `App\Livewire\ChildLoginCard` = reveal-on-tap password card
  on the guardian dashboard (own-child-only). The old getting-started checklist WIZARD was REMOVED and
  replaced by a **hand-off next-step banner** ("[Child] is set up — help them sign in to begin"). The WZ
  spec (`onboarding_wizard.feature`) + `App\Services\Onboarding\OnboardingWizard` service are KEPT (the
  banner uses `nextStep()`); only the Livewire wizard component/view/test were deleted.
- **Nav 9→4** (`4711d9f`): Home · Progress · Family · Account; fixed mobile BOTTOM BAR replaces the
  horizontal overflow scroll strip; the 5 dashboard sub-sections became in-page wrap pills; Children's-
  logins left the nav (now the Home card). Layout: `resources/views/layouts/guardian.blade.php`.
- **Separate student sign-in `/go`** (`4780857`): kid-branded turtle page, POSTs to the shared `/login`
  (auth unchanged). Parent login ↔ student page cross-link. STAYS DARK (child surface).
- **Signup is a STEP WIZARD** (`cea7fff`): register split into 4 steps (name / contact / password /
  agreements) — pure progressive enhancement (a normal single-page form without JS, same server POST).
  Phone `tel` input styling fixed (`c971196`).
- **Child-setup** (`fd95b84`, `b6c42da`): copy "Add your first child" (others added later from the
  dashboard); 3-step wizard; an "I've saved [Child]'s login" checkbox gating a "Go to my dashboard" CTA;
  email is a login-ID-only POINTER (password never emailed — `mail/child-account-created` already did this;
  we chose this over a two-digit email-code gate).
- **Parent pages RECOLORED to the light landing palette** (`5327d62`): register, child-setup, login,
  verify-account → cream `#fbf8f2` / teal `#0d7d8c` / amber `#f2a900`. login + verify-account override the
  shared `--ss` dark brand LOCALLY, so child surfaces (student-splash, `/go`) STAY DARK. The shared
  `components/brand/head.blade.php` is UNTOUCHED.
- **E2E lifecycle walkthrough** (`b8a75d4`): `OnboardingLifecycleWalkthroughTest` drives parent+child
  through the REAL routes (add child → real child login → diagnostic → completion). Doubles as QC-08.

## OBSERVABILITY (spec + QC-01 only) — `149b6a0`
- `quality_observability.feature` (QC-01..09). QC-01 LIVE: `App\Support\LearningEvent::record()` writes a
  scenario-tagged JSON `learning` log channel; first emission in `Remediation::start` (`reteach.started`,
  LL-14/LL-22). QC-02..09 (deviation guards, analytics, children's-data consent, probes, Sentry) SPEC-ONLY.
- PostHog decision: do NOT co-locate its heavy stack with the prod container; recommend PostHog **Cloud EU**
  or a separate host (children's-data duty of care). Not started.

## PENDING / NEXT
- Set prod `.env` for glm-5 (above) so the teaching-model decision actually takes effect.
- Deep dashboard CONTENT calming + full landing-palette reskin of the PORTAL cards (the dashboard/portal
  still uses the teal Guardian-Bridge tokens; only the AUTH pages were recolored this session).
- QC-02..09 observability build; the LLM-driven Socratic RE-TEACH redesign (spec'd 2026-09-01 in
  learning_loop, NOT built — tethered-pool, I-do/we-do, JSON turn contract, harness-referee).
- Isaac was about to test the real-Gmail parent signup on dev (email sends via Resend; phone verify OFF).

---

# Session Handoff — 2026-08-31 · Guardian Bridge, registration, legal, SEO, blog

Durable note so the context window can be cleared. Readable by both Claude agents on this repo.

## Standing state
- Branch `main`. **All this session's work is COMMITTED + PUSHED** (HEAD `c3c5cff`). Prod is LIVE at
  https://smoothseas.org and auto-deploys on push (GitHub Actions → VPS Docker `formynieces`).
- Working tree: only `.claude/settings.json` (M, not ours) and untracked `scripts/reels/*.mjs`
  (reel-screenshot scripts, not ours) — leave both alone.
- Full test suite green except a KNOWN pre-existing flake: `SpecsTraceMvpFilterTest` can time out
  under full-suite load (git subprocess) — passes in isolation.
- Dev server: `php artisan serve` on :8000 (dev SQLite `database/database.sqlite`). Prod is the
  Docker container on :8080 — NEVER touch it from here.
- Review accounts (dev DB, pw `Guardian123!`): `verify-guardian@smoothseas.test` → child **Amara**
  (rich data). `demo-guardian@smoothseas.test` → thin. (DemoStudentSeeder may reset the password.)

## Login & onboarding — current behavior (2026-08-31, latest)

The registration → verification → child-setup journey as it stands after today's fixes:

1. **Register** (`/register`, single form): guardian's own name, email, phone (captured, full
   international format), password, 18+ attestation, scroll-gated T&C. Turnstile when configured.
2. **Existing email is stopped early (GO-17)**: an on-blur check (`POST register/check-email`) locks
   the form and shows a "sign in to your dashboard" notice with a prefilled login link when the email
   already has an account. The server-side `unique` rule gives the same guidance for the JS-off case.
   No duplicate account is ever created.
3. **Email verification only (GO-14/GO-15)**: registration fires the `Registered` event → email with a
   signed link AND a 6-digit code. `VerifyAccount` accepts either. **There is NO phone step.**
4. **Login routing (GO-03/GO-18)**: every verified guardian → her dashboard (Guardian Bridge). With
   no child yet, the dashboard shows an **"Add child" empty state** → `/child-setup` (she is never
   re-asked to verify email). New student (onboarding incomplete) → diagnostic. First-run onboarding
   still funnels through `/child-setup` straight after email verification (VerifyAccount/VerifyEmail).
   `child-setup` sits behind the `verified` (email) middleware.
5. **Phone verification is PERMANENTLY OFF (GO-15)**: `config/services.php` hardcodes
   `services.phone_verification.enabled = false`; the `PHONE_VERIFICATION_ENABLED` env var is ignored,
   so no environment can re-gate onboarding on a phone OTP. The `PhoneVerifier`/Twilio code and its
   GO-13 tests remain (tests runtime-toggle the config) but the feature is never invoked in prod.
   *Why removed:* an env-enabled phone gate in prod was stranding email-verified guardians on the
   verify screen waiting for a Twilio code that never arrived.

**Prod email (Resend):** delivery is fine *when configured on the account where `smoothseas.org` is
verified*, sending from a `@smoothseas.org` address (confirmed 2026-08-31 — a real send from
`noreply@smoothseas.org` reached an arbitrary recipient). If prod stops delivering to non-owner
addresses, check prod's `RESEND_API_KEY` (right account?) and `MAIL_FROM_ADDRESS` (`@smoothseas.org`?).
Dev uses `MAIL_MAILER=log` by default; temporarily set `MAIL_MAILER=resend` + `RESEND_API_KEY` +
`MAIL_FROM_ADDRESS=noreply@smoothseas.org` in dev `.env` (gitignored) for real-email testing.

## Child login management (2026-09-01, latest)

Child-setup now **generates** the child's password (ocean-word style, e.g. `CoralTide48`) instead of the
guardian choosing it — password fields replaced by a year-chip picker for the target SEA year. The
password is stored hashed (auth) AND encrypted (`users.child_password_enc`, `encrypted` cast) so the
guardian can recover it. On creation the guardian is emailed the **login ID** (never the password) via
the `ChildAccountCreated` mailable. New Parent-Portal page `/guardian/children` (`guardian.children`,
nav "Children's logins" 🔑) — reveal or reset each child's password (`GuardianChildrenController`,
authorised to own students only). Note: this page uses the dark child-setup theme, not the light portal
chrome. Tests in `ChildSetupTest` (generate + reveal/reset) and `GuardianChildrenTest` (index + nav).
Built by the parallel session; completed here (nav link, index/nav tests, browser-test fix for the new
form).

## Guardian Family area (2026-09-01)

`/family` (`guardian.family`, portal nav) — `GuardianFamily` Livewire page. Specs GF-01..06.
- **Children**: edit each child's details — name (required) plus optional metadata **birth_year**,
  **current_school**, target_sea_year (new `users.birth_year` + `users.current_school` columns). "Add
  another child" → child-setup. Edits are scoped to the guardian's own students.
- **The other parent**: invite a co-parent by name + email (relationship optional) — creates a
  `co_parents` row (`CoParent` model + factory) and sends a `CoParentInvitation` email (on-demand
  notification). Duplicate email guarded; remove supported. Full second-guardian *login/acceptance*
  is still the GO-07/08 roadmap — this captures + invites only.
- Verified by feature tests + a Playwright end-to-end test (front↔back sync).

## Guardian Account area (2026-09-01)

`/account` (`guardian.account`, in the portal nav) — `GuardianAccount` Livewire page. Specs GA-01..06.
- **Profile**: edit name / email / phone. Changing email nulls `email_verified_at` and sends a fresh
  verification email. **Password**: current-password-gated change. **Delete account**: password-gated,
  removes the guardian and every linked child.
- **Billing is display-only** (no payment processor at the free launch): `users.plan` +
  `users.first_bill_at` columns, and an `invoices` table (`Invoice` model + factory). The page shows
  plan, status ("no charges yet"), first bill date, and a billing-history table with an honest empty
  state. Stripe/Cashier can slot in later. Dev `purnell07` is seeded with a plan + 2 invoices to verify.

## Shipped this session (commit → what)
- `4d64ab3`,`37ac013` — **Guardian Bridge** dashboard rebuild: sidebar app (Overview/This week/Pace/
  Progress/Estimator/Rewards), light editorial theme, exam-agent estimator, **pace-calc bug fixed**
  (analyse() now uses per-student PacingClock, was "behind = whole syllabus"), weekly pace recalc
  command + `pace_recalculated_at` "Progress updated" stamp. Specs GD-12..15 (verified).
- `d789b4a` — **Secure registration**: Cloudflare Turnstile CAPTCHA, phone capture, email verify by
  link OR 6-digit code, `VerifyAccount` Livewire screen, auto-advance to `/child-setup`. Twilio Verify
  behind `PhoneVerifier` interface (stub off-prod). Phone verification was toggle-able
  via `PHONE_VERIFICATION_ENABLED`. Specs GO-12..15. Dep added: `twilio/sdk`.
  **SUPERSEDED by the phone-verification removal below (2026-08-31).**
- `c9b815d` — **T&C + Privacy Policy** (`/terms`, `/privacy`; 64-Bit Software Solutions entity; strong
  children's-data protections) with scroll-gated signup acceptance (`terms_accepted_at`+version).
  **Cosmetic marketplace spec** promoted to @mvp (`cosmetic_rewards.feature` = Smooth's Chest,
  Doubloons; NOT built). **Landing**: Sign-up is now the primary CTA everywhere; sticky mobile CTA
  bar; mobile polish; nav right-grouped. Spec GO-16.
- `a6fd2c3` — fix: froze the clock in `ParentDailySummaryTest` (weekend-fragile, pre-existing).
- `e86e38b` — landing demo reel is full-bleed (edge-to-edge).
- `fb06800` — Google Search Console verification file (verified; DO NOT delete `public/google6f…html`).
- `caa1bb1` — **Technical SEO**: `<x-seo>` component (title/meta/canonical/OG/Twitter) on all public+
  legal pages, landing JSON-LD (Organization/WebSite), `/sitemap.xml` + `robots.txt`. Spec seo.feature
  (SEO-01..05) + `SEO_STRATEGY.md`. Also fixed a latent Blade bug (welcome used inline `@php(...)`).
- `271d97e`,`ecd8275` — **Brand**: student login domain → `@smoothseas.org`; safe in-code
  formynieces→smoothseas fixes (child-setup display bug, support/admin emails). A full audit ran; the
  DANGEROUS/structural renames (git remote, deploy path `/opt/formynieces`, Docker container name,
  `formynieces-spec/` dir, `.claude/settings.json` docker prefixes) were intentionally NOT changed —
  they need a coordinated OWNER infra rename.
- `45f9f6c`,`bf4d0ba` — **Auto-generated student username** = first initial + first 4 of last name,
  numeric suffix on collision (server), with a **live preview** as the guardian types the name.
- `c3c5cff` — **Blog / resources library** LIVE at `/blog`: 30 backdated markdown articles
  (`database/data/blog/*.md`) → `articles` table via `ArticleSeeder` (idempotent, registered in
  DatabaseSeeder so prod auto-seeds). Per-article SEO + Article JSON-LD, category filter, drafts hidden,
  in sitemap, "Resources" nav link. Spec blog.feature (BLOG-01..05). NOTE: articles mostly written by a
  subagent — NOT hand-reviewed for accuracy/tone; sanity-check cited stats before relying on them.

## Open items / next up
1. **Review the 30 blog articles** for tone/accuracy + verify any cited stats. Add cover images (field
   exists, empty). Then Isaac submits `/sitemap.xml` in Google Search Console.
2. **Child-setup page copy** still says "Set Up Your **Niece**" + feminine voice ("Her Name") — legacy
   ForMyNieces framing; neutralise to "your child"/"them" for brand consistency (behind auth, not SEO).
3. **`$200/month` pricing copy** on the landing vs the free-launch direction — reconcile.
4. **Legal review** of T&C + Privacy Policy by a T&T attorney (they're good-faith drafts).
5. **Owner infra rename** (formynieces→smoothseas): GitHub repo, VPS `/opt/formynieces` + Docker
   container/image name (edit `deploy.sh`, `.github/workflows/deploy.yml`, `.claude/settings.json`
   docker prefixes IN LOCKSTEP), optionally the `formynieces-spec/` dir (+ update SpecsVerify/Trace
   `base_path()`). Ensure `support@`/`admin@smoothseas.org` mailboxes exist. Prod `.env` is separate.
6. **Cosmetic marketplace (Smooth's Chest, CR-01..10)** is specced @mvp but NOT built.
7. Tested-but-UNVERIFIED scenarios awaiting Isaac's browser sign-off (do NOT `specs:verify` without
   his confirmation): GO-12..16, SEO-01..05, BLOG-01..05.

## Prod config to set for full features (owner, on the server)
- `TURNSTILE_SITE_KEY`/`TURNSTILE_SECRET_KEY` (free) → turns the CAPTCHA on.
- `PHONE_VERIFICATION_ENABLED=true` + `TWILIO_ACCOUNT_SID`/`AUTH_TOKEN`/`VERIFY_SERVICE_SID` → turns on
  WhatsApp/SMS phone OTP (currently off = free launch, phone captured unverified).
