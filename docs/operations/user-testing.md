# Guided user testing (`/user-testing`)

A low-friction, mobile-first walkthrough that lets anyone (Isaac, or a non-technical family
member) test **any live scenario in the specs**, one at a time, with the real screen beside
plain steps and no setup on their part. Verdicts are evidence; final sign-off (`specs:verify`)
stays with Isaac.

Retired on 2026-12-10 with about 20 hand-written scenarios; **revived 2027-01-01** (UT-11…UT-16)
so every live scenario (686 on that day) is loaded straight from the specs, each with its own
demo family and a simple login, and the tool keeps up with spec and code drift by itself.

Routes live in `routes/web.php`; the UI is `App\Livewire\UserTesting` with layout
`components/layouts/testing.blade.php` and the shared partial
`livewire/user-testing/scenario-details.blade.php`.

!!! note "The one feature not tested *through* `/user-testing`"
    The tool cannot test itself (UT is in `FeatureMap::EXCLUDED`). It is verified by its Pest
    tests (`--filter=UserTesting`) and the Playwright harness
    `scripts/user-testing/verify-scenarios.mjs`.

## Where the scenarios come from

| Layer | File | Hand-kept? |
|---|---|---|
| Titles, rules, steps (Given → *already set up*, When → *what to do*, Then → *it worked if*) | `GherkinScenarios` reads `formynieces-spec/features/*.feature` | No: always the specs as they stand |
| Chooser group, start screen per persona, demo state, device/timed flags | `FeatureMap` (one entry per scenario-ID prefix) | **Yes**: the only hand-kept layer |
| Friendlier wording for a few scenarios | `PlainSteps` (each entry pinned to the `spec_hash` it was written for) | Yes, optional. It is dropped automatically when its spec changes |
| Implementation files per scenario (for re-test on code change) | `ScenarioSources`, from git: commits naming the ID (`PB-05`, `PB-05..19`, `feat(pb)`, "- PB …" bullets); files shared by >6 features ignored; cached per HEAD | No (plus `FeatureMap` `sources` where history is thin) |
| Status | `formynieces-spec/verifications.yml` | No. Each scenario shows *Needs a first check*, *Verified*, or *Spec changed since verified* |

**Who signs in** is read from the scenario's own words: the actor in its When steps, then its
title, then Then/Given (pronouns are ignored, since the specs use "she" for parents and
children alike). Only personas the feature has a start screen for count; `FeatureMap`
`scenarios` overrides the rest. **Kind**: a scenario with no actor or UI verb in its When
steps ("When the weekly rollover runs") is marked *behind the scenes*. The tester checks its
visible result, or skips it because the automated test covers it.

## Demo accounts (one family per scenario)

Opening a scenario calls `/user-testing/enter/{ID}`, which builds (or reuses) **that
scenario's own family** and signs the preview in as its main account. Nothing one tester does
in PB-05 can change PB-06. **↺ Start fresh** (`?fresh=1`) deletes the family and rebuilds it.

| Account | Login | Password |
|---|---|---|
| The scenario's persona (child / parent / admin) | `PB-05-usr` | `PB-05-pwd` |
| Linked parent (child scenarios) | `PB-05-par-usr` | `PB-05-par-pwd` |
| Linked child (parent / admin scenarios) | `PB-05-kid-usr` | `PB-05-kid-pwd` |

The short usernames work on `/login`, `/go` (child sign-in) and `/admin/login` (custom
`App\Filament\Pages\Auth\Login`). They map to `pb-05-usr@qa.test`.

**Gates a family is built past** (the `ready` state): email verification, 18+ attestation and
terms, the parent-setup wizard (`guardian_profiles.onboarded_at`), the family-profile wizard,
the child's boat launch / world reveal / placement quiz (`onboarding_completed_at`, a completed
`diagnostic_sessions` row), guardian confirmation and reconciliation, and Smooth's first-visit
guides. **States** (`ScenarioFixtures::STATES`) then add what a feature is gated on, or stop just
before the gate a scenario is about:

| State | Used by | What it sets up |
|---|---|---|
| `ready` | most | settled family, 6 mastered levels, 3-day streak, this week's target |
| `guides_unseen` | SG, TP | Smooth's guides not dismissed |
| `brand_new` / `before_diagnostic` / `weak_areas_before_diagnostic` | OV / DG, GO-05 / RR | stops before the boat launch / placement quiz |
| `lesson_done` / `practice_unlocked` | TU / LL | this week's level: lesson done / lesson + worked examples done |
| `sea_ready` / `sea_partial` / `sea_paper_sat` | PB, RQ | every Maths level conquered / all but MATH-040–045 / plus the 2018 paper handed in |
| `pending_confirmation` | CS | a self-signed-up child waiting for their grown-up |
| `parent_unverified` / `parent_not_onboarded` / `parent_no_child` | GO / PW / WZ, GO | stops at email verification / parent setup / adding a child |
| `class_today` / `class_now` / `homework_set` | CL / ZM / HW | placed in the accelerated class (plus class homework) |
| `active_history` | AL | one of every kind of activity for the admin log |

Changing a recipe? Bump `ScenarioFixtures::RECIPE_VERSION`, and existing families rebuild on
next entry.

### Guard rails (best practice for predictable demo logins)

- **Off in production by default**: `USER_TESTING_DEMO_ACCOUNTS` and
  `USER_TESTING_IMPERSONATION` default to `APP_ENV !== production`. When off, the fixtures
  refuse to build, `/enter` is 403, and the short usernames are not recognised at sign-in.
- **Fenced off**: every account is `is_test` (left out of analytics, digests and pushes) on the
  reserved, undeliverable `qa.test` domain (RFC 2606), so no real person is ever emailed.
  Auto-login refuses any non-`is_test` account.
- **No real data**, and **purged**: `user-testing:demo-accounts --purge` (weekly, Sunday 03:30)
  deletes families nobody has opened for `USER_TESTING_PURGE_AFTER_DAYS` (30). `--purge --all`
  deletes them all.
- The dev site stays behind basic-auth.

Known limits: `is_test` accounts are skipped by the push notifiers, so a PN delivery check on a
demo account shows the registration but not a live push. Live classes only open in class time
(Mon/Wed/Fri 18:30), so CL/ZM join scenarios offer **⏰ Remind me to check**. Homework is set per
class, so `homework_set` adds one "[Demo]" assignment to the accelerated class if it has none.

### Commands

```bash
php artisan user-testing:demo-accounts --build=PB-05     # build one family now and print its logins
php artisan user-testing:demo-accounts --build=all       # every scenario
php artisan user-testing:demo-accounts --reset=PB-05     # rebuild from nothing
php artisan user-testing:demo-accounts --purge [--all]
php artisan user-testing:demo-accounts --scenarios       # JSON: id, persona, state, start (harness)
```

## Drift: keeping up by itself

- **New / changed / removed scenarios**: `user-testing:drift --record` (daily 08:55) updates
  `scenario_snapshots`. The chooser shows ✨ *new* / ✏️ *spec changed* badges for 14 days and
  a banner with the counts. The first recording is the baseline.
- **Unmapped features**: a new `.feature` prefix with no `FeatureMap` entry still shows (group
  *Not yet mapped*, guessed persona), is listed by `user-testing:drift` (exit 1), and fails
  `UserTestingSpecDriftTest`.
- **Outdated hand-written steps**: listed by the drift report. The tool already falls back to
  the Gherkin.
- **Verdicts needing a re-test**: each verdict is stamped with `spec_hash`, `impl_hash` and
  `verified_commit`. When either hash moves, the scenario shows 🔄 *re-test*, and
  `verification:flag-changes` (daily 09:00) emails the tester once per distinct change, with the
  commit subjects from `ScenarioChangeLog`.

```bash
php artisan user-testing:drift            # report only
php artisan user-testing:drift --record   # save today's specs as the snapshot, then report
```

## The walkthrough

1. **Sign in** with an email and name. The email is the durable key for verdicts, mirrored to
   `localStorage` so an expired session restores straight to the tester's progress.
2. **Find a scenario**: grouped features with *to check / re-check / verified* counts, a
   **search** (ID or any words in the spec) and **filters** (*needs a first check*, *re-check*,
   *verified*, *new / changed*).
3. **Walk it**: status chips, who you are plus the demo logins, *already set up*, *what to do*,
   *it worked if*, and the raw spec. The real screen sits on the right at Mobile / Tablet / Web,
   or opens in a new tab (↗). Back / Next, plus a **Jump to** menu for long features (LL has 80).
4. **Verdict**: *It worked* / *Something was off* / *Skip*, with a note. Upserted on
   `(tester_email, scenario_id)` into `verification_runs`.

### Device features

NA and PN need the installed app: the page shows an install QR for the dev APK, a PWA fallback,
the permissions to allow, and the scenario's own demo login to type in.

### Deferred checks & email reminders

Scenarios that only happen at a set time (`delayed` in `FeatureMap`, per scenario or
feature-wide with a `delayed_when` pattern) offer **⏰ Remind me to check**. This records a
`waiting` run for the next occurrence in the tester's timezone; `verification:send-reminders`
(every 5 min) emails 5 min before and 20 min after, and the "never arrived" link deep-links
back with the note pre-filled.

## Verification

```bash
php artisan test --compact --filter=UserTesting
UT_BASE=http://127.0.0.1:8022 node scripts/user-testing/verify-scenarios.mjs   # every scenario
node scripts/user-testing/verify-scenarios.mjs PB SH-01                        # some
```

The harness opens every scenario through `/enter` in a fresh browser and checks it lands on its
own start screen (not a login, a gate it isn't about, or an error).

## Adding a feature or scenario

- **A scenario in an existing feature**: nothing to do. Add it to the `.feature` file; it
  appears on the next load. If its wording doesn't name who acts, or it needs a different
  screen or state, add a `FeatureMap` `scenarios` override.
- **A new feature (new ID prefix)**: add a `FeatureMap` entry (group, start per persona, state
  if gated). The completeness test and `user-testing:drift` fail until you do.
- **A new kind of gate**: add a state to `ScenarioFixtures::STATES` plus its recipe, bump
  `RECIPE_VERSION`, and run the harness for that feature.
