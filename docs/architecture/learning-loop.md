# The Learning Loop

The learning loop is the core teaching engine. Everything else (the Voyage map, pacing, motivation,
the guardian dashboard) orbits it. It is deterministic PHP — the same inputs always produce the same
mastery decision — with AI used only to *coach*, never to *grade the path*.

## The loop, end to end

Learning loop v2 (2026-12-18, LL-50..66, DM-01..05, HM-01..03). The child-facing explanation, with the
research behind each choice, is the public page `/how-we-teach` (`resources/views/how-we-teach.blade.php`).

```mermaid
graph TD
    orders["Captain's Orders → Sail the map"] --> mission["Today's mission (/mission)<br/>due re-check · today's level · 2-Q exam mix"]
    mission --> enter["Open a level<br/>(ModuleEntry)"]
    enter --> check["Quick check<br/>D1/D3/D5 test-out"]
    check -->|pass all| learned["Learned ⭐<br/>(status mastered, confirmed_at null)"]
    check -->|miss| lesson["Interactive lesson<br/>(LessonWalk)"]
    lesson --> tutorial["Worked examples<br/>(TutorialWalk)"]
    tutorial --> practice["Practice at current rung<br/>(PracticeWalk, fading clues)"]
    practice -->|3 first-try right at D5| learned
    practice -->|stuck #1| reteach["Re-teach<br/>(ReteachWalk + Smooth chat)"]
    reteach --> practice
    practice -->|stuck #2+| rest["Level rests till tomorrow<br/>→ warm-up → worked examples"]
    rest --> practice
    learned -->|2 days later| recheck["No-help re-check<br/>3 Tricky, one try each"]
    recheck -->|3 right| mastered["Mastered 🏆<br/>(confirmed_at set) · review in 14 days"]
    recheck -->|miss| topup["Top-up on Medium<br/>(rung 3, fresh streak)"]
    topup --> practice
    mastered -->|14 days later| recheck
```

## Rungs and mastery

- Practice is served at the student's **current rung**: difficulty **D1 → D3 → D5** (Easy, Medium, Tricky).
- A rung clears on **three distinct questions right in a row**. On Easy and Medium a right second try counts;
  on Tricky only first tries count (`RecordPracticeAttempt`).
- Clearing Tricky (or passing the quick check) makes the level **Learned**: `status = mastered`,
  `confirmed_at = null` (LL-60). Downstream (weekly targets, map, XP) still sees `mastered`.
- `StudentProgress::reviewDueAt()`: Learned → `mastered_at + RECHECK_DAYS (2)`; Mastered → `+ MAINTENANCE_DAYS (14)`.
  `CompetencyCheck::gradeMaintenance` passes → `master(confirmed: true)` (LL-61); a miss → `topUp()`:
  `needs_work`, rung 3, streak 0 (LL-62). After the due day there are `GRACE_DAYS (5)` before
  `MaintenanceDecay` turns it to `mastered_review`.
- Parent pushes: "Level learned! ⭐" at the D5 clear (`RecordPracticeAttempt`), "Level mastered! 🏆" when a
  re-check confirms it (`CompetencyCheck`).
- A **content-hash no-repeat** rule (LL-18) guarantees a question is never served twice. This is why
  the content pools must be deep (see [Runbooks → reading pool](../operations/runbooks.md)).
- Exposure is recorded **on answer, not on serve**. Viewing or refreshing never burns a question.

## Help that fades (LL-64..66)

After a first-try miss, `PracticeWalk` gives a second try with help that depends on the rung: **Easy** shows a
clue straight away, **Medium** offers a "Need a clue?" button (`showClue()`), **Tricky** gives none. The clue
is the question's `hint`, else the first `rule` from the level's published lesson blocks. The bank has almost
no `hint` values, so **lesson `rule` fields are what children actually see**. Author them as short, kid-readable rules.

## The stuck ladder (LL-54..59)

`StuckLadder::onStuck()` runs when `Remediation::triggerFor()` fires (two hard misses in a row on Medium/Tricky,
three on Easy, or five of the last seven) or `wheelSpinning()` (10 resolved answers on one rung without clearing):

1. **Stuck #1**: `Remediation::start` → re-teach (`ReteachWalk`). A re-teach that doesn't land (proof fails,
   or she leaves it) calls `reteachDidNotLand()` → counts as the next round.
2. **Stuck #2+**: `park()`: `parked_until` = tomorrow, `reopen_step = warmup`. `ModuleEntry`/`PracticeWalk`
   show "resting". Tomorrow: `WarmupWalk` (`/practice/{module}/warmup`, 3 unscored questions on prerequisites)
   → worked examples → practice.
3. **Stuck #3+**: `noteGrownUp()`: `StuckLevelNotification` mail + `loop.stuck` push, once per
   `NOTE_EVERY_DAYS (7)`, skipped for `is_test`. `ClassBrief` lists the level for the teacher.

Clearing a rung resets the ladder (`StuckLadder::cleared`). Columns on `student_progress`: `help_rounds`,
`parked_until`, `reopen_step`, `stuck_noted_at`, `last_help_at`.

## The daily mission (DM-01..05)

The Orders "Sail the map" row links to `/mission` (`MissionPage`). `DailyMission::for()` composes the day
once and stores it on `daily_plans.mission` (same parts all day):

- **Re-check**: the level whose `reviewDueAt()` has passed (earliest first). It ticks when
  `gradeMaintenance` runs today, pass or miss (`recheckTaken`).
- **Today's level**: `TodaysOrders::nextLesson`. It ticks on a finished stage today, 5 practice answers on it,
  learned today, or resting.
- **Exam mix**: `MIX_SIZE (2)` D3/D5 questions from learned/mastered levels (one per level where possible),
  answered on the mission page, stored in `mission.mix_answers`, **never** a `PracticeAttempt`.

All parts ticked → "Mission complete!" + optional bonus round (practice on today's level).

## Honest measurement (HM-01..03)

`HonestProgress` treats the exam-mix answers as the fair yardstick: unaided, SEA-style, mixed across topics.
`forStudent()` compares the first `WINDOW (10)` answers with the latest 10 (±`MEANINGFUL_POINTS (10)` =
up/down, else flat; under 20 answers = `not_enough`). The parent dashboard shows it as "Exam-style questions",
against her own start, never as a predicted SEA score. `cohort()` drives the admin page **Loop results**
(`App\Filament\Pages\LoopResults`): the share of real (`User::real()`) children who are flat or down.

!!! warning "No-repeat is context-scoped"
    The tutorial draws worked examples from the **same** D1 practice bank. Practice/check no-repeat
    therefore excludes `context = 'tutorial'` exposures (`QuestionExposure::pickUnseen(..., excludeContexts: ['tutorial'])`),
    so teaching views can't drain the practice pool. Removing that scoping dead-ends practice on
    "more practice coming soon".

## The re-teach

When practice pulls her back (stuck #1), she re-walks *this lesson*. Each interactive block carries its own
`rule` + ≥4 same-rule `practiceItems`, so the chat remediates the **failed block's** rule specifically.
Reasoning blocks additionally carry `principle`, `canonical_solution`, `rubric`, `misconceptions`, and
`sample_answers` — the exemplars the LLM judge grades thinking against (and the fallback when the LLM
is unavailable).

## AI at the edges

AI never decides mastery. It is used for: **essay scoring**, **re-teach / clarify chat**,
**worked-example generation**, and **school-journal OCR**. Every call is metered by
[`LlmBudget`](https://github.com/ipmarecheau/formynieces/blob/main/app/Services/LlmBudget.php):

- **Discretionary** (chat, re-teach, worked examples) stops at a soft monthly cap.
- **Essential** (essay grading, guardian summaries) runs to a hard monthly cap.
- Caps are **per student per month**; the provider is OpenRouter (`services.llm.*`). Tests stub/fallback
  so the suite never needs a live key.

## Gates that return to the map (never silent)

Opening a level (`ModuleEntry`, route `practice.enter`) can legitimately **sail the student
back to the Voyage map** instead of into the lesson:

- **Writing gate** (WR-07 / CO-05): on a writing day, a **new** level waits until the day's
  Writer's Log is done (an already-started level is never gated). Flashes `writingGate`.
- **Locked stage** (LE-03 / LE-06): practice is locked until the worked examples are done,
  worked examples until the lesson is done. `PracticeWalk` / `TutorialWalk` flash
  `lockMessage` and bounce to `ModuleEntry`, which shows it as a lock note.
- **Re-check / review window** (LL-23, LL-60/61): a Learned level shows "re-check in N days" (2 days);
  a Mastered one "come back in N days" (14 days), rather than the loop.
- **Resting** (LL-55): a parked level shows a resting screen until tomorrow; a pending reopen step sends
  her to the warm-up or the worked examples first.

!!! warning "No silent bounce"
    Every one of these redirects **must surface its reason**, or it reads as "the lesson is
    broken." The student-facing voyage pages (`voyage/overworld.blade.php`,
    `voyage/island.blade.php`) include **`partials/voyage-flash`**, a dismissible toast that
    renders `writingGate` / `lockMessage` / `voyageNote` on arrival. When you add a new gate
    that redirects to the map, **flash one of those keys** (or `voyageNote`) so the toast
    picks it up. This is why `writingGate` was invisible until the toast was added — the
    redirect worked, but the message had nowhere to show.

## Related specs

- Gherkin: `formynieces-spec/features/learning_loop.feature` (LL-50..66 = v2), `daily_missions.feature`,
  `honest_measurement.feature`, `how_we_teach.feature`, `lesson.feature`, `diagnostic.feature`
- Tests: `tests/Feature/LoopPhase{0..5}Test.php`
- Authoring: `formynieces-spec/lesson_development_guide.md`, the `lesson-authoring` skill
