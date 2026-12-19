@mvp @student
Feature: Daily missions — one short mission a day that always ends
  Research (Dunlosky 2013; Rohrer et al. 2020): practice spaced over days and mixed across topics
  is remembered far better than long single-topic sessions; Mindspark (Muralidharan 2019) showed
  catching up at the child's own level does not move exam scores on its own. So "Sail the map"
  opens one short mission a day: the re-check that is due, today's level, and two exam-style
  questions mixed in from levels she has already learned. It always ends, and a bonus round opens.

  @scenario:DM-01
  Scenario: Today's mission has three short parts
    Given she opens "Sail the map" in Captain's Orders
    Then she sees today's mission: a re-check that is due (when one is), today's level, and an exam mix
    And it says it takes about 10–15 minutes
    And the parts stay the same all day

  @scenario:DM-02
  Scenario: The re-check part is the level whose re-check is due
    Given a Learned level's two-day re-check, or a Mastered level's review, is due
    Then the mission's re-check part names it and opens its re-check
    And it is ticked once she has taken that re-check today, pass or miss

  @scenario:DM-03
  Scenario: Today's level part ticks when she has done real work on it
    Given the mission's level part names today's level
    Then it is ticked when she finishes a stage of it today, answers five of its practice questions, learns it, or it is resting

  @scenario:DM-04
  Scenario: The exam mix interleaves levels she has already learned
    Given she has learned or mastered other levels
    Then the exam mix serves two Medium or Tricky questions from them, from different levels where possible
    And each gets one try and its explanation, and never counts for or against her climb

  @scenario:DM-05
  Scenario: The mission always ends, and a bonus round opens
    Given every part of today's mission is ticked
    Then Smooth says the mission is complete and today is done
    And a bonus round is offered for anyone who wants more, with no pressure

  # ---- Loop v2 audit fixes (2026-12-19)

  @scenario:DM-06
  Scenario: Exam-mix and warm-up questions show their pictures and formatting
    Given a question's prompt or explanation holds HTML — a picture, table or list
    Then the exam mix and the warm-up show it exactly as practice does, never as raw tags

  @scenario:DM-07
  Scenario: One finish line for the day
    Given today's mission exists
    Then "Sail the map" ticks only when every part of the mission is done
    And the mission-complete screen says so and hands her on to her next order

  @scenario:DM-08
  Scenario: The exam mix never shows a question early or twice
    Given she has Learned levels still waiting for their no-help re-check
    Then the exam mix never draws from them, and never serves a question she has already seen
    And every exam-mix answer is recorded as seen, so the re-check can't repeat it

  @scenario:DM-09
  Scenario: A resting level is not today's level
    Given today's level goes to rest until tomorrow
    Then the mission's level part moves to another open level, as do Orders and Continue
    And the resting level page offers "Try another level"

  @scenario:DM-10
  Scenario: Lapsed reviews and empty missions
    Given a mastered level's review has lapsed
    Then it comes back as the mission's re-check part
    And the mission counts its real parts, and a mission with no parts is already done
