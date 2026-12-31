@guardian @student
Feature: Pace-tailored weekly plan
  Every child's week can be sized to the time she really has. The pace calculator
  works out the pace she needs — the levels she still has to master, spread over the
  weeks left before the exam once the final review weeks are set aside — and how fast
  she has actually been mastering levels lately (counting only the weeks she was not
  paused). Her weekly cap follows the pace she needs, kept within sane bounds and
  never more than fits her planned daily study time (60 minutes a day unless a grown-up
  changes it, and never past the 2-hour guided-time cap). The tailored cap is behind a
  switch that is OFF until Isaac turns it on. The child just gets the right number of
  tasks; only the grown-up hears when the needed pace has outrun her real pace — as one
  pace story, not two — with three honest, free choices.

  Background:
    Given a student with a generated roadmap and an exam date
    And the pace-tailored cap is switched on

  @scenario:PC-01
  Scenario: The needed pace spreads her unmastered levels over the teaching weeks left
    Given she has 40 levels still to master and 12 weeks until her exam
    And the final 2 weeks are kept for review and mock papers
    When her pace is calculated
    Then her needed pace is 40 levels over 10 teaching weeks, 4 a week

  @scenario:PC-02
  Scenario: Her actual pace is the levels she mastered a week over the last 3 weeks
    Given she mastered 6 levels in the last 3 weeks and 5 more before that
    When her pace is calculated
    Then her actual pace is 2 levels a week

  @scenario:PC-03
  Scenario: The weekly cap follows the needed pace within bounds, and her study time always wins
    Given her needed pace is above what fits her planned daily study time
    When her pace is calculated
    Then her weekly cap is the most levels her daily study time allows
    And a pace below the lower bound is raised to the lower bound
    But when her study time fits fewer levels than the lower bound, her study time wins, never below 1

  @scenario:PC-04
  Scenario: The weekly rollover sets her the tailored number of levels
    Given her tailored weekly cap is 4
    When the weekly rollover runs
    Then she is set 4 levels this week
    And the result is stored on her journey for the grown-up

  @scenario:PC-05
  Scenario: A per-child cap set by the admin still wins
    Given an admin has fixed her weekly cap at 2
    When the weekly rollover runs
    Then she is set 2 levels this week whatever her needed pace

  @scenario:PC-06
  Scenario: The grown-up is told when the needed pace outruns her real pace
    Given she has at least 3 weeks of history
    And her needed pace is more than 1.3 times her actual pace
    When the guardian opens Progress
    Then he sees that the plan needs more than her recent pace
    And he is offered more study time, a narrower focus, or accepting partial coverage
    And Home leads with the same story, never a second contradicting plan

  @scenario:PC-07
  Scenario: The child never hears she is behind
    Given the guardian has been told the needed pace outruns her real pace
    When she opens her voyage and Smooth's briefing
    Then she sees only today's tasks
    And no "behind", deficit, pace, sprint or percentage words reach her

  @scenario:PC-08
  Scenario: The guardian's choice is acted on, once
    Given the guardian has been told the needed pace outruns her real pace
    When he chooses more study time
    Then her planned daily study time goes up one step, up to the guided-time cap
    And her stored weekly cap is worked out again straight away, and never goes down because of it
    And the note is put away for 4 weeks, so it cannot be tapped again and again
    When instead he accepts partial coverage
    Then the note is put away for 4 weeks
    And it comes back after that if the gap is still there
    When instead he chooses a narrower focus
    Then the free plan options open for him, with no prices or paid language
    And while sprints are switched off, "Narrow the focus" is not offered

  @scenario:PC-09
  Scenario: A new child is not flagged before there is a real pace to compare
    Given she started less than 3 weeks ago
    When her pace is calculated
    Then no pace warning is raised for her grown-up

  @scenario:PC-10
  Scenario: The grown-up hears one pace story
    Given the tailored plan applies to her
    When the guardian opens Home and Progress
    Then the Home headline and the Progress weekly-plan card come from the same pace reading
    And the older term-calendar catch-up plan is not shown alongside it

  @scenario:PC-11
  Scenario: The tailored cap is off until it is switched on
    Given the pace-tailored cap switch is off
    When the weekly rollover runs for a child on the full syllabus
    Then her weekly cap is the admin's weekly cap, exactly as before
    And a child on a sprint still gets her sprint-sized cap
    And an admin can see each child's cap now and with the switch on before turning it on

  @scenario:PC-12
  Scenario: The Standard 5 accelerated class keeps a floor of 4 levels a week
    Given a child in the accelerated class needs fewer than 4 levels a week
    When her pace is calculated
    Then her weekly cap is 4, unless her study time fits fewer

  @scenario:PC-13
  Scenario: Paused weeks never count against her actual pace
    Given she was paused for most of the last 3 weeks
    When her pace is calculated
    Then her actual pace counts only the days she was not paused
    And no pace note is raised from the paused time

  @scenario:PC-14
  Scenario: With the exam passed there is no tailored cap
    Given her exam date has passed
    When the weekly rollover runs
    Then she gets her normal weekly cap and the stored pace reading is cleared

  @scenario:PC-15
  Scenario: The auto-raise and the trim respect the tailored plan
    Given she is far behind and the tailored cap is limited by her study time
    When the weekly rollover runs
    Then she is never set more than her study time fits
    And a week trimmed back to her pace never loses a level she has started

  @scenario:PC-16
  Scenario: Once the grown-up has answered, the story says what was chosen — not that all is well
    Given the guardian answered the pace note and it is put away for a few weeks
    And the needed pace still outruns her real pace
    When the guardian opens Home and Progress
    Then Progress says what he chose and how many of the topics left her recent pace covers
    And it never says the weekly pace is "enough to cover" what is left
    And Home's button opens Progress, never "See your options" when there are none to see

  @scenario:PC-17
  Scenario: A child on the tailored plan or a sprint gets no second pace email
    Given the child is on the pace-tailored plan or a sprint and is far behind
    When the weekly rollover runs
    Then no older-style pace warning email is sent; the one pace story on Progress carries it
    And the weekly run carries on for every other child even if one child's run fails
