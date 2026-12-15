@mvp @student @system
Feature: Captain's Orders — the daily brief and the day's minimum
  A child opens her Voyage to one question: what must I do today? The Captain's
  Orders answers it. It is a collapsible sidebar on the Voyage — and only there,
  never layered over a lesson or a reading passage — where Smooth, as captain,
  hands down the day's brief: the small set of duties that count as today's
  minimum, shown as a checklist. The minimum is three threads — the Morning Tide
  (a single linked reading-and-vocabulary ritual), forward progress on the map,
  and, on Monday, Wednesday and Friday, a piece of writing. The brief is delivered twice: a
  morning brief that sets the orders and an evening brief that shows what is left
  and offers a short review. Orders are always framed kindly and never expose the
  guardian layer's pace, percentages, or deficits. The sidebar carries two tabs:
  the Captain's Brief (today) and the Ship's Log (her story so far).

  Background:
    Given an onboarded student on her Voyage

  @scenario:CO-01
  Scenario: The Captain's Orders is a collapsible sidebar on the Voyage
    When she opens her Voyage
    Then a Captain's Orders panel is available on the left of the Voyage
    And she can collapse and expand it
    And it is present on the Voyage home but is not layered over a lesson or a reading passage

  @scenario:CO-02
  Scenario: The morning brief lists the day's minimum as a checklist
    Given a weekday she has not yet started
    When she opens the Captain's Brief
    Then Smooth greets her with the day's orders
    And the orders list her daily minimum as a checklist: the Morning Tide (reading and vocabulary) and progress on the map
    And each item shows whether it is still to do or already done

  @scenario:CO-03
  Scenario: Writing joins the orders every school day
    Given today is a Monday, Tuesday, Wednesday, Thursday or Friday
    When she opens the Captain's Brief
    Then a writing duty appears in the day's orders
    And on Saturday and Sunday no writing duty appears
    # Changed 2026-12-08: writing is daily (Isaac), marked by the app's tutor.

  @scenario:CO-04
  Scenario: The minimum can be completed in any order
    Given the day's orders list several duties
    When she completes them in whatever order she chooses
    Then each duty checks off as she finishes it
    And no duty is blocked behind another, except the writing gate on the map

  @scenario:CO-05
  Scenario: Writing is a daily duty, never a gate on new levels
    Given today is a writing day and she has not yet done her writing
    When she opens a new, not-yet-started level on the map
    Then the level opens straight away
    And the writing duty stays in her orders until it is done
    # Changed 2026-12-08: with writing daily, a gate would block the practice the
    # teacher sends from class and the app's "introduce" step, so it was removed.

  @scenario:CO-06
  Scenario: The evening brief shows what is left and offers a review
    Given she returns to her Voyage in the evening
    When she opens the Captain's Brief
    Then it shows which orders are done and which remain
    And it offers a short review of the day's work
    And the review is optional and the evening carries no duty beyond the day's one minimum
    # Changed 2026-12-14 (CO-27): the review is the Ship's Log's "Today so far", opened by
    # "See my Ship's Log" (it was "Look back on today", which only switched tabs).

  @scenario:CO-07
  Scenario: Completing the day's minimum closes the day and feeds the Voyage streak
    Given she has some orders still open
    When she completes the last item in the day's minimum
    Then the day is marked complete in the Captain's Brief
    And her Voyage streak is advanced for the day
    # The streak mechanics live in streak_economy (SE-*).

  @scenario:CO-08
  Scenario: A weekend is a rest day when she is on pace
    Given it is Saturday or Sunday and she is on pace
    When she opens the Captain's Brief
    Then the brief stands her down for the weekend with no required orders
    And her streak is protected across the weekend
    # "On pace" = meeting her weekly target (weekly_targets, ML-06, SE-04).

  @scenario:CO-09
  Scenario: A weekend shows kind catch-up orders only when she has fallen behind
    Given it is a weekend and she is behind her weekly pace
    When she opens the Captain's Brief
    Then the brief offers a gentle set of catch-up orders drawn from this week's unfinished work
    And it uses encouraging, tide-and-voyage language, never deficit, warning, or failure language
    And the catch-up is bounded to this week's remaining target, never an unbounded backlog

  @scenario:CO-10
  Scenario: The brief never shows the child the guardian layer's numbers
    When she reads any Captain's Brief
    Then she is never shown a percentage, a pace deficit, or a weeks-behind figure
    And the orders speak only in duties and encouragement
    # Two-layer separation (adventure_map AM-06, weekly_targets WT-03). A kind
    # weekly goal count is allowed and lives in CO-11; pace/deficit numbers do not.

  @scenario:CO-11
  Scenario: The brief names this week's goal and her progress toward it
    Given a student with a weekly target of several modules, some already mastered
    When she opens the Captain's Brief
    Then the brief names this week's goal as a friendly count of islands to conquer
    And it shows how many she has conquered so far this week
    And the progress is framed as an encouraging quest, never a percentage or a deficit

  @scenario:CO-12
  Scenario: On a phone the orders do not bury the sea
    Given a student opens her Voyage on a small screen
    When the Captain's Orders sidebar is shown
    Then the map stays reachable without dismissing the whole brief
    And the sidebar opens keeping some of the sea in view, or collapses to a peek she can expand
    And her companion's help affordance never covers the island list
    # Observed on mobile: the expanded orders panel filled the screen and pushed the map
    # below the fold, and the help bubble overlapped the island legend.

  @scenario:CO-13
  Scenario: The live class lives in Captain's Orders
    Given a child belongs to a live class
    When they open Captain's Orders
    Then the orders show their class as one line among the orders: today's class, or when the next class is
    And a Join button once class opens, and one way to their homework
    And the Voyage map no longer carries the class card
    But once class is open, live moments and a Join bar still show on the map so class is never missed
    # Changed 2026-12-14 (Captain's Orders audit, CO-23): the white class card inside the orders
    # became a parchment row, and the orders come first.

  @scenario:CO-14
  Scenario: Smooth sails in each day with the important tasks
    Given a child opens their Voyage for the first time today
    Then a big animated Smooth sails across the screen
    And lists today's orders still to do, by the names the orders use, and this week's mission
    And says they can always find Smooth in Captain's Orders
    When the child taps to set off
    Then Smooth sails away, Captain's Orders lights up, and the briefing does not return until tomorrow

  @scenario:CO-15
  Scenario: Captain's Orders lights up every 30 minutes
    Given a child is on their Voyage
    Then every 30 minutes Captain's Orders glows and wiggles to draw their eye
    And the 30 minutes count across pages, not from each page load
    And with reduced motion it only glows, without moving

  # ── Captain's Orders audit, 2026-12-14 ──────────────────────────────────────────────────

  @scenario:CO-16
  Scenario: The Voyage fits a phone, and the orders are always one tap away
    Given a child opens her Voyage on a 390px-wide phone
    Then nothing on the Voyage makes the page wider than the screen
    And every order's button and the "Hide" button are fully on screen
    And once she rolls the orders up, the Captain's Orders tab sits inside the screen
    And an "Orders 1/3" chip in the top bar opens the orders from anywhere on the Voyage

  @scenario:CO-17
  Scenario: Today's orders mean today
    Given her week holds five lessons
    When she opens Captain's Orders
    Then "Sail the map" names one lesson for today: the next unfinished lesson of her week
    And the week's other lessons sit on the mission card behind "See this week's islands"
    And the ring counts every row that has a button, and "Orders cleared!" waits until all of them are done

  @scenario:CO-18
  Scenario: One answer to "what do I do next?"
    Given she has lessons this week, one of them already started
    Then the Continue card, "Sail the map", Smooth's briefing and the empty homework page all point at the same lesson
    And the lesson she has started comes first, then her week's lessons in syllabus order, else the level her boat is on
    And an island holding one of this week's lessons is shown open, never padlocked

  @scenario:CO-19
  Scenario: Smooth's briefing names the real orders
    Given a child opens her Voyage for the first time today
    Then Smooth's briefing lists the orders the ring counts first, named as the orders name them
    And then today's class, if there is one
    And never a list of "Learn:" topics

  @scenario:CO-20
  Scenario: One pop-up per visit
    Given Smooth's briefing, a treasure chest and a first-time tip are all due
    Then the visit shows only the briefing; the chest waits for her next visit, and the tip for the one after
    And Captain's Orders only glows when no pop-up is covering it

  @scenario:CO-21
  Scenario: The glow never moves the orders
    Given Captain's Orders is rolled up into its tab
    When it glows to draw her eye
    Then the tab stays exactly where it was, and nothing on the page shifts

  @scenario:CO-22
  Scenario: Ticks match effort
    Given she answers a single practice question
    Then "Sail the map" is not yet ticked
    When she finishes a stage today: the quick check, a lesson, worked examples, a practice set or a mastered level
    Then "Sail the map" ticks
    And a lesson she has started shows "Continue" and a half-filled circle, not "Start"

  @scenario:CO-23
  Scenario: The orders come first
    When she opens Captain's Orders
    Then the first thing in view is her first order, then the class line, then the week's mission
    And the crew link sits in the Ship's Log, and only once she has a crew

  @scenario:CO-24
  Scenario: No Join button until class can be joined
    Given she has a class later today
    Then her class row shows the class time, with no button
    And from 10 minutes before the start it shows a "Join class" button
    And the row ticks once she has joined

  @scenario:CO-25
  Scenario: One cast of names
    Then the child is the Captain, and Smooth is the first mate who writes up her orders
    And every way home reads "Back to my Voyage"
    And every order's button starts with a capital verb: Start, Continue, Join class, Read, Write, Hand in

  @scenario:CO-26
  Scenario: Lessons have names a child can read
    Then each lesson in her orders has a short name ("Factors and primes") and a Maths or English chip
    And she never sees "ELA" or a two-colon syllabus title in her orders
    And the week is framed as an invitation ("ready when you are"), never as staying on course

  @scenario:CO-27
  Scenario: The Ship's Log is kind to today and to a new sailor
    Then today shows as "In progress", never "not cleared", until the day is over
    And with no streak yet she sees "Start a streak today!" instead of a big zero
    And the sub-streaks stay hidden until one of them has begun

  @scenario:CO-28
  Scenario: The whole order is the button
    When she taps anywhere on an order
    Then the order opens, as Smooth's tip promises

  @scenario:CO-29
  Scenario: Every finished order hands on to the next
    When she finishes Morning Tide, sends her writing, or masters a level
    Then the finish screen offers "Next:" and her next unfinished order

  @scenario:CO-30
  Scenario: The smallest words are readable
    Then every hint and label in Captain's Orders is at least 14px, in sentence case, and meets WCAG AA contrast

  @scenario:CO-31
  Scenario: Screen readers understand the orders
    Then the Orders and Ship's Log tabs are announced as tabs, with the selected one marked
    And the ring is announced as "N of M orders done", and each order says whether it is to do, started or done
    And "Captain's Orders" is a heading

  @scenario:CO-32
  Scenario: The small things
    Then Captain's Orders draws its icons instead of using emoji
    And the map has one floating helper, Smooth; the "Tell the team" button sits at the end of the page
    And Smooth's briefing holds keyboard focus on its button
    And the sheet's close button reads "Hide", and its tabs show they are loading
    And class times read the same everywhere ("Today 5:15 pm")
