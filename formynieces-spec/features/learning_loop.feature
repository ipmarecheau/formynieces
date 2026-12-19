@mvp @student
Feature: Module learning loop
  A student earns a competency one module at a time through a repeating loop —
  Explainer → Competency Check → (Lesson → Tutorials → Practice) → Competency Check.
  Opening a level first explains the loop in her own language, then offers a fast
  COMPETENCY CHECK: two questions at each real difficulty — D1, D3, D5 (six in all). Clear
  all six on the first try and she has tested out — the module is mastered without ever touching
  the lesson. If she does not test out, she CHOOSES her way in: the interactive LESSON,
  the worked-example TUTORIALS (walked through by Smooth), or straight to PRACTICE. The
  lesson and tutorials are OPTIONAL scaffolding she pulls in only when she needs them.
  Every wrong answer is framed as not-yet, and remediation is offered — never forced as
  failure. This feature encapsulates the tutorial stage; the interactive lesson itself is
  specified in lesson.feature.

  Practice climbs the question bank's real difficulty levels D1 → D3 → D5 as three rungs;
  advancing a rung takes three distinct first-try-correct in a row, and true mastery is
  three first-try-correct in a row at D5. Every question allows a SECOND attempt so she can
  learn and move on, but mastery is reserved for FIRST-TRY success — you cannot master on
  retries. When practice shows she is struggling — two questions missed on both attempts in
  a row at D3 or D5, or five of her last seven missed — she is pulled back into an
  AI-assisted re-teach (lesson and/or tutorial) that pushes her until she understands. Once
  she proves it, she re-enters practice at D3, never punished back to the bottom.

  Background:
    Given a student has completed her diagnostic
    And her map shows a module with status "needs_work"

  # ------------------------------------------- opening a level: explainer + check

  @scenario:LL-19
  Scenario: Opening a level explains the loop in her own language
    When she opens a module from her map
    Then she is greeted with a short student-language explanation of how the loop works
    And the explanation leads her into the competency check

  @scenario:LL-20
  Scenario: The competency check is a fast test-out at D1, D3 and D5
    Given she has read the loop explanation for a needs_work module
    When she is given two questions at each difficulty — D1, then D3, then D5 (six in all)
    And she answers all six correctly on the first try
    Then the module's status becomes "mastered"
    And she never had to open the lesson or the tutorial
    And the check only ever serves her questions she has not seen before

  @scenario:LL-21
  Scenario: Failing the competency check offers a choice of lesson, tutorial or practice
    Given she has taken the competency check for a module
    When she does not clear all six questions on the first try
    Then the module is not mastered
    And she is offered a choice of the lesson, the tutorial, or practice
    And nothing about the miss is framed as failure

  # ------------------------------------------------------------------ the climb

  @scenario:LL-01
  Scenario: The module lesson shows its human-vetted description and resources
    When she opens the module's lesson
    Then she sees the module's description and its human-vetted resources
    And she can start the tutorial or practice from the lesson

  @scenario:LL-02
  Scenario: She can reach practice for a needs_work module from her map
    When she views her map
    Then the needs_work module offers a way to start practising

  @scenario:LL-03
  Scenario: Practice climbs the three difficulty rungs D1, D3, D5
    Given she is practising a module at the easiest rung, difficulty 1
    When she answers three distinct questions correctly in a row at her current rung
    Then she advances to the next rung, following the order D1 -> D3 -> D5
    And her progress increases

  @scenario:LL-12
  Scenario: Every question allows a second attempt, and a recovery still advances the climb
    Given she answers a practice question incorrectly on her first try below the hardest rung
    When she is given a second attempt and answers it correctly
    Then the recovered question counts toward advancing the rung
    And she sees the explanation framed as not-yet, with no failure language

  @scenario:LL-04
  Scenario: Failing a question resets the current streak but keeps the rung
    Given she has answered two questions correctly in a row at her current rung
    When she answers the next question incorrectly on both attempts
    Then her streak returns to zero
    And she remains on the same rung
    And she sees the question's explanation framed as not-yet, with no failure language

  @scenario:LL-05
  Scenario: A repeated question does not pad the streak
    Given she has correctly answered a question that is part of her current streak
    When she answers that same question correctly again
    Then her streak does not increase

  @scenario:LL-06
  Scenario: Mastery is earned by three first-try-correct in a row at difficulty 5
    Given she is practising at the hardest rung, difficulty 5
    When she answers three distinct questions correctly on the first try in a row
    Then the module's status becomes "mastered"
    And her progress reaches one hundred
    And her prior score is preserved as the previous score
    And a celebration is shown

  @scenario:LL-18
  Scenario: A question is never repeated for a student across the loop
    Given a student has already been shown a question anywhere in the loop
    When she is served her next question
    Then it is a question she has not seen before
    And every question shown to her is recorded so it is never repeated

  @scenario:LL-13
  Scenario: A retry never earns mastery
    Given she is practising at the hardest rung, difficulty 5
    When she answers a question correctly only on her second attempt
    Then that question does not count toward the mastery streak
    And her first-try miss resets any mastery streak in progress
    And she stays unmastered until she strings three first-try-correct answers

  # ---------------------------------------------------- the tutorial stage (folded)

  @scenario:TU-01
  Scenario: The tutorial walks three worked examples between lesson and practice
    Given the module has human-vetted worked examples
    When she finishes reading the module's lesson
    Then she can start the worked examples from the lesson
    And Smooth walks her through three worked examples in turn
    And from the worked examples she can move on to practice

  @scenario:TU-02
  Scenario: A worked example is revealed step by step, then she predicts the answer
    Given she is viewing a worked example walked through by Smooth
    When she advances through it
    Then each step of the solution is revealed in order
    And before the answer, Smooth hands her the wheel to predict it herself
    And Smooth reacts warmly to her guess in his own words before revealing the answer
    And her prediction is never scored

  @scenario:TU-03
  Scenario: The tutorial is never scored
    Given she is working through the module's worked examples
    When she completes them
    Then her module progress is unchanged
    And her mastery status is unchanged

  @scenario:TU-04
  Scenario: The tutorial can be revisited freely
    Given she has already been through the module's worked examples
    When she returns to them later
    Then she can work through them again with no penalty and no limit

  @retired @v1.1 @scenario:TU-05
  # Retired 2026-12-10 (feature cleanup phase 2, never built): nice-to-have; the tutorial walk already asks her to answer.
  Scenario: An interactive worked example asks her to drive the method
    Given a worked example has interactive steps
    When she is asked to choose the next step
    And she chooses a step that is not the expected one
    Then she sees a gentle nudge toward the method
    And her choice is not scored and does not affect her progress

  # --------------------------------------------------------- pushed remediation

  @scenario:LL-14
  Scenario: Two missed questions in a row trigger an AI-assisted re-teach
    Given she is practising at any difficulty
    When she misses two questions in a row on both attempts
    Then she is pulled back into an AI-assisted re-teach for the module
    And she may redo the lesson and/or the tutorial with AI assistance
    And it is framed as a re-teach, not a failure

  @scenario:LL-22
  Scenario: Five misses in her last seven questions also trigger the re-teach
    Given she is practising a module
    When five of her seven most recent questions were missed on both attempts
    Then she is pulled back into an AI-assisted re-teach for the module
    And she may redo the lesson and/or the tutorial with AI assistance
    And it is framed as a re-teach, not a failure

  # The re-teach re-walks the REAL interactive lesson. Smooth stays quiet while she is on track and
  # only engages when she stumbles — one driver at a time (the lesson, or Smooth's chat), handing the
  # baton back and forth. All remediation content is drawn from the LESSON BLOCK she missed (its
  # authored rule + same-rule practice items), never from elsewhere in the module.

  @scenario:LL-15
  Scenario: A missed lesson step in the re-teach opens Smooth's same-rule remediation
    Given she is re-walking the lesson in an AI-assisted re-teach
    And she answers an interactive step wrong on both of her two tries
    Then the lesson pauses and Smooth's chat takes over, framed as help, not failure
    And Smooth checks and explains ONLY the rule that step teaches
    And when the remediation is complete the lesson resumes and re-asks that same step

  @scenario:LL-24
  Scenario: The re-teach chat only ever tests what the lesson block teaches
    Given a lesson block teaches one rule and carries its own same-rule practice items
    When Smooth remediates that block in a re-teach
    Then every word Smooth tests uses that block's rule and its practice items
    And Smooth never tests a different rule from elsewhere in the module

  @scenario:LL-25
  Scenario: Smooth explains the rule, then the child says it back in her own words
    Given she answered Smooth's same-rule check wrong
    Then Smooth explains the rule in plain words
    And asks her to say the rule back in her own words
    And when her answer is close enough the lesson quiz returns
    And after a few unclear tries Smooth accepts it and moves on, never leaving her stuck

  @scenario:LL-26
  Scenario: A wrong re-asked quiz shows the answer and tries another same-rule word
    Given the lesson quiz returned to her after remediation
    When she answers it wrong
    Then the correct answer is shown to her, kindly
    And Smooth tests another word that uses the SAME rule

  @scenario:LL-27
  Scenario: After three remediation cycles the lesson is left "in progress"
    Given she has been through three remediation cycles on the same block
    Then she may finish or leave the lesson and move on to other lessons
    And this lesson is marked "in progress" for her
    And it returns for her each day until she completes it
    # Phase 2 (roadmap): her parent is notified with action items and given a worksheet printout.
    # Amended 2026-12-18 (loop v2 phase 1): "in progress" no longer reopens the same re-teach every day
    # (the audit found it looped forever). The re-teach ends and counts as being stuck again — see LL-58.

  @scenario:LL-16
  Scenario: Proving understanding returns her to practice on the rung she left
    Given she is in an AI-assisted re-teach after struggling in practice
    When she proves she understands by typing two of the lesson's own answers correctly
    Then the AI assistance steps back
    And she resumes solo practice on the rung she was on, with a fresh in-a-row count
    And she is never sent back to the easiest rung as a punishment
    # Amended 2026-12-14 (learning loop audit): two proofs, not three, and her rung is kept
    # (it used to jump to difficulty 3 — a demotion from Tricky, a promotion from Easy). See LL-30, LL-33.

  # ------------------------------------------------------------------ maintenance

  # Once mastered, a level is LOCKED for a two-week maintenance window: opening it shows a
  # "come back in N days" confirmation, never the loop. On the due day (mastered + 2 weeks)
  # the re-mastery check unlocks for a FIVE-DAY grace, and the level glows on her map. Re-
  # master in the grace and the window resets; let the grace expire and it decays to review.

  @scenario:LL-23
  Scenario: A mastered level greets her with a maintenance confirmation, not the loop
    Given she has mastered a module
    And its two-week maintenance window has not yet come due
    When she opens that level
    Then she sees a confirmation that she has mastered it
    And she is told to come back in N days to keep it
    And she is shown neither the loop explainer nor the competency check

  @scenario:LL-28
  Scenario: Re-mastery unlocks only on the due day, for a five-day grace
    Given she mastered a module two weeks ago
    When she opens that level on or after its due day
    Then the re-mastery check is available
    And re-mastering it (three difficulty-5 questions first-try-correct) resets the two-week window
    And the check could not have been started before the due day

  @scenario:LL-29
  Scenario: A level due for review glows on her map during its grace period
    Given a mastered module has reached its due day
    And its five-day grace period has not expired
    When she views her map
    Then that level glows with a pulsing red outline to show it needs review

  @scenario:LL-17
  Scenario: A mastered competency must be maintained or it slips to review
    Given a module was mastered
    When its two-week maintenance window comes due
    And its five-day grace passes without three difficulty-5 questions answered first-try-correct
    Then its status becomes "mastered_review"
    And it becomes eligible for a future weekly target
    And answering three difficulty-5 questions first-try-correct restores it to "mastered"

  @v1.1 @scenario:LL-07
  Scenario: Stale mastery in a weak strand decays into review
    Given a module was mastered more than 6 weeks ago in a strand the exam agent flags as weak
    When the weekly agent review runs
    Then the module's status becomes "mastered_review"
    And the module becomes eligible for a future weekly target

  # ---------------------------------------------------- the loop is visible (stepper)

  @scenario:LL-08
  Scenario: A loop rail shows her current stage for every module
    Given she has opened a module
    When she views the module
    Then a rail down the side shows the loop's named stages: Check, Lesson, Practice, Mastered
    And her current stage is highlighted and the stages before it are ticked done
    And when a practice miss sends her to re-learn, the rail shows the loop back to Practice
    And the rail has the same layout for every module, in child-layer terms only

  @scenario:LL-09
  Scenario: A wrong answer offers a correction targeted to her mistake
    Given she answers a practice question incorrectly
    When the correction is shown
    Then it names the specific misconception behind the option she chose
    And it shows a worked example addressing that misconception
    And it is framed as not-yet, with no failure language

  @scenario:LL-10
  Scenario: Failing the check offers another tutorial before she retries
    Given she has not yet mastered the module
    And she has just answered incorrectly at the check stage
    When she is returned to the loop
    Then she is offered the module's tutorial again before her next attempt
    And taking it is optional and never scored

  @scenario:LL-11
  Scenario: The competency check is the mastery climb, shown as its own stage
    Given she is at the check stage of the loop
    When she answers two questions at each of D1, D3 and D5 correctly on the first try
    Then the module's status becomes "mastered"
    And the check stage is marked complete on the stepper
    # The test-out shape is defined in LL-20; this scenario is the same check seen
    # as the loop's final stage. Maintenance re-checks draw three D5 (LL-24).

  # ------------------------------------------------------------------ learning loop audit (2026-12-14)
  # Fixes from the learning-loop audit, informed by Duolingo, Khan Academy Kids, IXL, Zearn,
  # Prodigy and Beast Academy: every miss teaches, progress never silently goes backwards,
  # the re-teach is short and resumable, and the screens read clearly on a phone.

  @scenario:LL-30
  Scenario: After a re-teach she is told which rung she is back on
    Given she has just finished an AI-assisted re-teach
    When she arrives back in practice
    Then she is on the same rung she left, with a fresh in-a-row count
    And a banner tells her which rung she is on and that three in a row climbs it

  @scenario:LL-31
  Scenario: An unfinished re-teach is picked up where she left it
    Given she left an AI-assisted re-teach part-way through
    When she opens the level page or practice for that level
    Then she is offered "Finish relearning with Smooth" before anything else
    And it opens the lesson part if she had not finished it, or the typed proof if she had
    And the typed proof cannot be opened before the lesson part is done
    And a re-teach left untouched for three days lapses so she is never trapped in it

  @scenario:LL-32
  Scenario: On Easy it takes three hard misses in a row to start a re-teach
    Given she is practising on the Easy rung
    When she misses two questions in a row on both tries
    Then she keeps practising
    But a third such miss in a row starts the re-teach
    # Medium and Tricky still re-teach on two in a row (LL-14).

  @scenario:LL-33
  Scenario: The re-teach ends with two typed proofs, a clue first and then the answer
    Given she has finished the lesson part of a re-teach
    Then she goes straight to the typed proof, with no second review in the chat
    And two correct answers finish the re-teach
    And a first miss shows the rule as a clue and lets her try the same one again
    And a second miss shows the answer kindly and moves her on

  @scenario:LL-34
  Scenario: A right answer is accepted however a child types it
    Given she types an answer in the re-teach or a lesson fill-in
    When it differs from the stored answer only in case, punctuation, an article, units, digit grouping or by writing the whole equation
    Then it is marked right
    And number answers open the number keyboard on a phone
    And a bare practice item is shown as a question she can answer

  @scenario:LL-35
  Scenario: Every lesson miss teaches
    Given she answers a lesson check or fill-in wrong
    Then the option she picked is struck through and cannot be picked again
    And a coach line names the idea she missed
    And after two misses the answer and why are shown, so she is never stuck

  @scenario:LL-36
  Scenario: Practice try 2 is honest about what happens next
    Given she misses a practice question on her first try
    Then the option she picked is struck through for try 2
    And she is told "Try 2 of 2 — then I'll show you how it works"

  @scenario:LL-37
  Scenario: Losing an in-a-row count is said out loud
    Given she has a run of right answers on a rung
    When a miss restarts her in-a-row count
    Then she is told her streak on that rung starts again and that she is still on it
    And the dots are labelled "N of 3 in a row"

  @scenario:LL-38
  Scenario: Mastery names what she actually did and shows the way on
    Given she masters a level
    Then the celebration names only the rungs she actually climbed
    And she is offered "Next level" when one is open, and "Back to the island"

  @scenario:LL-39
  Scenario: The answer is never sent to her browser before she answers
    Given she is answering a practice question
    Then the page holds the question and options only
    And the right answer and its working are looked up when she answers

  @scenario:LL-40
  Scenario: A first-try right answer moves her along quickly
    Given she answers a practice question right on the first try
    Then she sees a quick "Nice!" with the working behind "How?"
    And the next question comes by itself unless she opens "How?"

  @scenario:LL-41
  Scenario: A half-finished quick check is finished, not counted
    Given she left the quick check part-way through
    When she comes back to the level
    Then she is offered "Finish your quick check (N of 6)" on the question she reached
    And the check is not ticked as done until she finishes it

  @scenario:LL-42
  Scenario: The re-teach lesson counts checks and returns her to the missed one
    Given she is re-walking a lesson in a re-teach
    Then progress counts the checks she has answered
    And after Smooth's help she is scrolled back to the check she missed, with every option open again

  @scenario:LL-43
  Scenario: Smooth's re-teach chat is calm and honest
    Given Smooth's chat is helping her in a re-teach
    Then it never shakes or flashes red
    And she can peek at the lesson and come back
    And a close-but-not-quite say-back gets the rule's opening to finish, not a pass
    And the rule is judged against the level's real subject

  @scenario:LL-44
  Scenario: The lesson tip sits in the page with a title
    Given she opens a lesson for the first time
    Then Smooth's tip offer sits in the page under the way back, titled with what it explains
    And it never floats over the lesson she is reading

  @scenario:LL-45
  Scenario: Worked examples never give the answer away before she predicts
    Given a worked example asks "which one" and names every option
    Then the step that concludes the answer is held back until she predicts
    And the options are shuffled, Smooth's reaction scrolls into view, and steps carry no canned praise

  @scenario:LL-46
  Scenario: The loop screens are easy to read
    Then buttons are gold with dark text, labels are at least 13px and not shouted in capitals
    And there is no off-brand purple, numbers are written one way, and the level explainer is three short lines

  @scenario:LL-47
  Scenario: An empty loop screen always has a way forward
    Given a loop screen has nothing to show her
    Then it offers a button back to the island or into the lesson

  @scenario:LL-48
  Scenario: The island page fits a phone
    Given she opens an island on a 390px-wide phone
    Then nothing on the page is wider than the screen

  @scenario:LL-49
  Scenario: One name for each thing
    Then practice difficulties are called rungs (Easy, Medium, Tricky), never steps or levels
    And a parent is told their child mastered a level, not an island

  # ---- Learning loop v2, Phase 0 (2026-12-18): remove the traps the loop audit found (F2, F3, F4, F7).

  @scenario:LL-50
  Scenario: The say-back still works when Smooth's AI is unavailable
    Given she is saying a rule back to Smooth in a re-teach
    And her AI budget is spent, or the safety checker or judge cannot be reached
    Then her answer is judged by a simple check of the rule's key words instead
    And she is never told to "keep our chat about the lesson" over and over for a fair answer

  @scenario:LL-51
  Scenario: Key-mashing never passes the say-back
    Given she is saying a rule back to Smooth
    When she types random letters, a single word, or "idk"
    Then it is not accepted, and she gets the rule's opening to finish instead
    And after three tries Smooth tells her the rule and moves on, so she is never stuck

  @scenario:LL-52
  Scenario: Running out of guided time never traps her in a re-teach
    Given she is part-way through a re-teach when her daily guided time runs out
    Then the re-teach lesson stays open so she can finish the help she is in
    And the "guided time done" page only offers "Keep practising" when practice is really open for that level

  @scenario:LL-53
  Scenario: She can ask Smooth a question during a re-teach
    Given she is re-walking a lesson in a re-teach and no remediation step is waiting for her answer
    When she asks Smooth a question about the lesson
    Then Smooth answers it like any lesson question — safety-checked, budget-capped, and never giving away a practice answer

  # ---- Learning loop v2, Phase 1 (2026-12-18): cap the struggle, switch the approach, tell a grown-up.

  @scenario:LL-54
  Scenario: Ten answers on one rung without clearing it counts as stuck
    Given she has answered ten questions on her current rung since her last help, without clearing it
    Then she is treated as stuck, exactly as if she had missed two in a row
    And more of the same practice is not served

  @scenario:LL-55
  Scenario: Stuck a second time, the level rests until tomorrow
    Given she has already had a re-teach on this level since she last climbed a rung
    When she gets stuck on it again
    Then the level rests until tomorrow, with a kind message and a way to her other levels
    And practice, the level page and the re-teach doors all show it resting — none of them loops her back in
    And her other levels stay open

  @scenario:LL-56
  Scenario: A rested level reopens with a different way in
    Given a level rested overnight after she got stuck
    When she opens it the next day
    Then it starts with a short warm-up on the skill it builds on, with each answer explained
    And then the worked examples again
    And then practice on the same rung, with a fresh in-a-row count

  @scenario:LL-57
  Scenario: Still stuck after that, her grown-up gets a specific note
    Given a level has rested and reopened, and she gets stuck on it again
    Then her grown-up gets a short note naming the level, what she keeps answering, and a two-minute thing to try at home
    And the note is sent at most once per level per week
    And her teacher's class brief lists her as stuck on that topic
    And she is never told she failed — the level rests and stays open

  @scenario:LL-58
  Scenario: A re-teach that doesn't land ends instead of looping
    Given she is in a re-teach
    When three remediation cycles on the same step don't land, or she has tried five proof words without getting two right
    Then the re-teach ends and counts as being stuck again
    And she is never sent back into the same re-teach by any door

  @scenario:LL-59
  Scenario: Climbing clears her help rounds
    Given she needed help on a level
    When she clears a rung or learns the level
    Then her help rounds on that level start again from zero

  # ---- Learning loop v2, Phase 2 (2026-12-18): Learned, then Mastered — mastery proven twice.

  @scenario:LL-60
  Scenario: Clearing Tricky makes a level Learned, not yet Mastered
    Given she answers three Tricky questions right in a row, first try (or tests out on the quick check)
    Then the level is Learned
    And Smooth celebrates and tells her a three-question re-check in two days makes it Mastered
    And her grown-up hears that she learned it

  @scenario:LL-61
  Scenario: A no-help re-check two days later makes it Mastered
    Given she learned a level two or more days ago
    When she opens it
    Then it offers a three-question Tricky re-check, one try each, with no hints
    And three right makes the level Mastered, her grown-up hears about it, and it next comes back for review in two weeks

  @scenario:LL-62
  Scenario: Missing a re-check means a short top-up, not starting over
    Given she misses a question in a Learned level's re-check, or in a Mastered level's two-week review
    Then the level goes back to Medium practice with a fresh in-a-row count
    And she is told kindly, with a button straight into the top-up
    And she is never sent back to the lesson or the quick check

  @scenario:LL-63
  Scenario: Levels mastered before Learned-then-Mastered keep their star
    Given she mastered a level before this change
    Then it stays Mastered and keeps its two-week review clock

  # ---- Learning loop v2, Phase 4 (2026-12-18): help that fades as she climbs (VanLehn; Kalyuga's
  # expertise reversal). She always tries first; the re-teach stays a separate, bigger step (LL-54).

  @scenario:LL-64
  Scenario: On Easy, a missed first try shows a clue
    Given she is on Easy and misses a question on her first try
    Then her second try comes with a clue — the question's own hint, or the rule from the level's lesson
    And no clue is shown before her first try

  @scenario:LL-65
  Scenario: On Medium, a clue is there only if she asks
    Given she is on Medium and misses a question on her first try
    Then a "Need a clue?" button is offered
    And the clue shows only when she taps it

  @scenario:LL-66
  Scenario: On Tricky, there are no clues
    Given she is on Tricky and misses a question on her first try
    Then no clue is offered, and Smooth says this is where she shows it's hers
    And a miss still ends with the full worked answer, and being stuck still leads to the re-teach

  # ---- Loop v2 audit fixes (2026-12-19): nothing visible is taken away; every promise matches the code.

  @scenario:LL-67
  Scenario: A missed re-check keeps the star
    Given she misses a question in a level's re-check or two-week review
    Then she tops it up on Medium, and the level keeps its star while she does
    And every island after it stays open, and a past week's target stays completed
    And re-climbing Tricky makes it Learned again

  @scenario:LL-68
  Scenario: A tested-out child's top-up goes straight to practice
    Given she tested out of a level and then missed its re-check
    When she taps "Top up on Medium"
    Then she lands in Medium practice, never the lesson or worked examples

  @scenario:LL-69
  Scenario: The wheel-spin count starts again on a new rung or a top-up
    Given she answered many Medium questions weeks ago, and now tops the level up on Medium
    Then only answers since the top-up count towards the ten-answer cap
    And when the cap fires, Smooth says "We've done ten of these — let me show you another way"

  @scenario:LL-70
  Scenario: A say-back that never shows the rule is recorded, not looped
    Given she cannot say the rule back after three tries (or her replies are withheld as unsafe)
    Then Smooth tells her the rule and she carries on
    And the re-teach records it as accepted without understanding, and it counts as a help round

  @scenario:LL-71
  Scenario: A lesson or worked examples that went mostly wrong ends honestly
    Given she missed at least half of the lesson's checks, or most worked-example guesses
    Then the finish line says it was tricky and that practice starts gently — never "you've got the idea! 🎉"
    And practice on Easy and Medium offers its clue from her first try

  @scenario:LL-72
  Scenario: A sad or scared message is answered first
    Given she tells Smooth she feels sad, scared, lonely or hurt
    Then Smooth acknowledges the feeling warmly and suggests a grown-up she trusts
    And it never steers her straight back to maths, and works with no AI budget

  @scenario:LL-73
  Scenario: A Learned level that lapsed becomes Mastered when she passes its review
    Given a Learned level lapsed to review before its re-check
    When she passes its three tricky questions
    Then it is Mastered — "Mastered! 🏆", not "Still sharp!"
    And messages match the state: XP says "You learned a new level", a test-out tells her grown-up it was learned, a re-climb after a top-up doesn't repeat the note, and a planned day-2 re-check doesn't glow "needs review"

  @scenario:LL-74
  Scenario: Clues fit the question and are free but don't count
    Given she sees a clue on Easy or Medium
    Then the clue is the lesson rule that best fits this question
    And a right answer after a clue neither counts towards three in a row nor breaks it

  @scenario:LL-75
  Scenario: Thin banks and older re-teaches never trap her
    Given a level has fewer than three Tricky questions
    Then its re-check asks all it has, and can be passed
    And a re-teach opened before the stuck ladder that doesn't land rests the level rather than re-teaching again

  @scenario:LL-76
  Scenario: The page never holds an answer she hasn't earned
    Given a lesson has checks and fill-in blanks
    Then their answers stay on the server until she solves them or is shown them
    And a test-out says she got all six right, easy to tricky
