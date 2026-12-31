@student @system
Feature: Real-question review — readiness, an adaptive objective schedule and interleaved mixes
  # Built 2026-12-30 on top of the SEA past paper bank (PB-01..25). Isaac's decisions, the same day:
  #   1. A real question is ready only when EVERY objective it tests is covered.
  #   2. A wrong answer blames EVERY objective the question tests.
  #   3. The daily mission's exam mix becomes real SEA questions (bank questions only as a fallback).
  #   4. The weekly mixed tide is timed.
  #   5. Drills show questions that are not ready as "needs X first" instead of hiding them silently.
  #   6. The objective schedule REPLACES the flat 14-day review, with adaptive spacing.
  #
  # Spacing research behind it: Cepeda et al. 2008 (best gap ≈ 10–20% of the time to the test),
  # Rohrer & Taylor 2007 / Rohrer, Dedrick & Stershic 2015 (interleaved maths practice),
  # Roediger & Karpicke 2006 (retrieval practice), Leitner boxes (expanding gaps).
  # An objective is covered when ANY level that teaches it is conquered (9 objectives sit in two levels).

  Background:
    Given the SEA Mathematics papers have been imported into the bank
    And a student who has conquered some Math levels

  # ---------------------------------------------------------------------------
  Rule: A real question is ready only when every objective it tests is covered

    @scenario:RQ-01
    Scenario: A question needing a level she has not conquered is not ready
      Given a question tests objectives taught in two levels
      And she has conquered only one of them
      Then the question is not ready
      When she conquers the other level
      Then the question is ready

    @scenario:RQ-02
    Scenario: Questions one objective short say which level unlocks them
      Given several questions miss only an objective taught in one level
      When she opens the past papers hub
      Then she sees "Finish <that level> and <N> more real questions unlock"

    @scenario:RQ-03
    Scenario: Topic and objective drills serve only ready questions and say what is needed first
      When she drills a topic
      Then every question served is ready
      And a topic with no ready questions shows "needs <level> first" and cannot be started

    @scenario:RQ-04
    Scenario: A level's exam check serves only ready questions
      When she starts the exam check for a level she just conquered
      Then no question needs a level she has not conquered

  # ---------------------------------------------------------------------------
  Rule: Covered objectives are reviewed on an adaptive schedule that replaces the 14-day review

    @scenario:RQ-05
    Scenario: Covered objectives go on her review schedule
      When her review schedule is brought up to date
      Then every covered objective with a ready question is on it in box 1
      And when many arrive at once no more than 4 come due on the same day

    @scenario:RQ-06
    Scenario: A mastered level reviewed by its objectives has no 14-day practice review
      Given a Mastered level whose objectives are on her schedule
      Then the level never comes due for the 14-day re-check, never decays by the clock, and its page says real SEA questions keep it fresh
      But a Mastered level with no real questions keeps the 14-day review

    @scenario:RQ-07
    Scenario: A right answer to a due objective spaces it out
      Given an objective is due
      When she answers a question on it right within 90 seconds a mark
      Then the objective moves up a box: gaps of 3, 7, 21 then 45 days
      When she answers right but slower than 90 seconds a mark
      Then it stays in its box
      When she answers right before the objective is due
      Then only its last-seen date changes

    @scenario:RQ-08
    Scenario: A wrong or blank answer sends every objective of the question back to box 1
      When she answers a question that tests three objectives wrong
      Then all three objectives go back to box 1, due tomorrow

    @scenario:RQ-09
    Scenario: Two misses in a row send the level back for a polish
      When she misses an objective twice in a row
      Then every Mastered level that teaches it goes back to "Mastered – Review" and keeps its star
      And the mission serves its polish re-check
      When she passes the polish
      Then the level's objectives restart in box 1

    @scenario:RQ-10
    Scenario: Gaps tighten as SEA gets closer
      Given SEA is 40 days away
      Then no objective's gap is longer than 6 days (15% of the days left)

    @scenario:RQ-11
    Scenario: Every auto-marked real answer counts, wherever she answers it
      When she answers real questions in a mission, a tide, a drill, an exam check or a full paper
      Then each auto-marked answer updates the schedule once
      And a written answer marked by her grown-up does not

    @scenario:RQ-12
    Scenario: Remembering after a longer gap earns a longer gap
      Given an objective was last seen 30 days ago and sits in box 2
      When she answers it right on time
      Then its next gap is at least 30 days

  # ---------------------------------------------------------------------------
  Rule: One picker chooses real questions — due first, mixed across levels

    @scenario:RQ-13
    Scenario: The picker covers the most due objectives and mixes the levels
      When real questions are picked for her
      Then questions covering more, and more overdue, due objectives come first
      And no two questions in a row come from the same level
      And versions she has not seen come first

    @scenario:RQ-14
    Scenario: The daily mission's exam mix is real SEA questions
      Given she has ready real questions
      When today's mission is composed
      Then its exam mix is 2 real questions (or the sprint window's mix size) picked for her
      And she answers them in the real booklet, checked one at a time
      But a child with no ready real questions gets the bank exam mix as before

    @scenario:RQ-15
    Scenario: The real-question part ticks when both questions are checked
      When she checks both real questions
      Then the mission's exam mix part is ticked

    @scenario:RQ-16
    Scenario: A timed weekly mixed tide
      When she starts this week's mixed tide
      Then she gets 10 ready real questions, mixed across levels, timed at 90 seconds a mark
      And she hands it in like a paper
      And after it is handed in the hub shows her score and when the next tide opens

    @scenario:RQ-17
    Scenario: The hub shows her review at a glance
      When she opens the past papers hub
      Then she sees how many objectives are due, how many real questions are ready, and the next unlock
