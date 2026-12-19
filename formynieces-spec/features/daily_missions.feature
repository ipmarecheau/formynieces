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
