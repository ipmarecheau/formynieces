@guardian @student
Feature: SEA Sprint — a shorter, focused plan
  A family starting late can choose a sprint instead of the full syllabus. A sprint is
  a subset of the syllabus: each subject gets its share by paper weight (50/30/20),
  filled with the topics that carry the most exam marks, weighted toward the child's
  weak areas, each brought in with the topics it builds on — about 60 topics for a
  3-month sprint and about 25 for a 1-month sprint. A 3-month sprint opens 16 weeks
  before the exam, a 1-month sprint 6 weeks before (and sets at most 8 levels a week).
  The mastery standard never changes. The sprint child's Voyage opens the islands that
  hold her sprint topics even when earlier islands are unfinished; a standard child
  keeps the strict island order. A sprint's final weeks lean toward exam-style practice.
  When every sprint topic is conquered she goes back to the full syllabus. Before
  choosing, the guardian sees an honest readiness forecast — never a score promise.
  Sprints are free plan options; pricing is an open item. Sprints are switched OFF until
  Isaac turns them on in Pacing Settings.

  Background:
    Given a guardian with a child who has a generated roadmap
    And sprints are switched on

  @scenario:SS-01
  Scenario: The guardian chooses the plan mode for the child's journey
    Given the exam is within the 3-month sprint's window
    When the guardian chooses "3-month sprint" on Progress
    Then the child's journey plan mode is sprint_3m
    And the choice can be changed back to the standard plan

  @scenario:SS-02
  Scenario: A sprint is the highest exam-yield topics, weighted toward her weak areas
    Given the child is weak in some high-yield topics
    When a 3-month sprint is chosen
    Then about 60 topics are picked, ranked by exam yield times weakness
    And a 1-month sprint picks about 25
    And topics she has already mastered are not picked

  @scenario:SS-03
  Scenario: Exam yield comes from past-paper marks, else a configured weight
    Given past-paper questions are mapped to syllabus topics
    Then a topic's exam yield is its share of those marks within its subject's paper weight
    And without enough mapped marks every topic gets its subject's configured weight

  @scenario:SS-04
  Scenario: A sprint child is set only her sprint topics, at the same mastery standard
    Given the child is on a sprint
    When the weekly rollover runs
    Then every level set this week is one of her sprint topics
    And mastering a level still needs the same climb as before

  @scenario:SS-05
  Scenario: The sprint route opens the islands holding her sprint topics
    Given the guardian put the child on a sprint and an early island is unfinished
    When she opens her voyage
    Then a later island holding one of her sprint topics is open
    And a standard child with the same progress still sees that island locked

  @scenario:SS-06
  Scenario: The guardian sees an honest readiness forecast before choosing
    When the guardian looks at the plan options on Progress
    Then each option gives the weeks, about how many minutes a day,
      and a range of topics it should cover — from her own pace once there are 3 weeks of it,
      else from her planned study time
    And the full plan is forecast in syllabus order
    And a plan she can't choose yet shows only when it opens, with no forecast
    And when a sprint would cover no more than the full syllabus, the option says so plainly
    And a share of a typical paper's weight is only quoted once enough past-paper marks are mapped
    And no score or grade is promised

  @scenario:SS-07
  Scenario: A sprint's final weeks lean toward exam practice
    Given the child is in her sprint's final review weeks
    When her day's mission is made
    Then it carries more exam-style questions than usual
    And she is set fewer new levels that week
    And a child on the full syllabus keeps the usual two exam-style questions

  @scenario:SS-08
  Scenario: A finished sprint goes back to the full syllabus
    Given the child has conquered every sprint topic
    When the weekly rollover runs
    Then her plan goes back to the full syllabus and she is set new topics from it
    And her grown-up is emailed and sees a short note on Progress
    And when she masters the last sprint topic mid-week, this happens straight away

  @scenario:SS-09
  Scenario: Sprints open close to the exam and are sized to the sprint
    Given the exam is more than 16 weeks away
    Then neither sprint can be chosen yet, and the options say when they open
    Given the exam is 5 weeks away
    Then a 1-month sprint can be chosen and sets at most 8 levels a week
    And a sprint's weekly cap is sized to the sprint's weeks, not the exam's

  @scenario:SS-10
  Scenario: Every subject gets its share, with the topics each pick builds on
    When a 1-month sprint is chosen
    Then Maths, English and Writing each get topics in proportion to their paper weight
    And the topics a picked topic builds on come with it when she hasn't mastered them

  @scenario:SS-11
  Scenario: Changing the plan never takes away work she has started
    Given the child has started a level this week that is not in the new sprint
    When the sprint is chosen
    Then that level stays in her week
    And the pace note is cleared, since the sprint answers it
    And choosing the same plan again changes nothing
    And no pace email is sent because of the change

  @scenario:SS-12
  Scenario: After the exam date there is nothing to forecast
    Given the exam date on file has passed
    When the guardian opens Progress
    Then the plan options say the exam date has passed and offer no forecast or choice
    And a sprint plan goes back to the full syllabus at the next weekly run

  @scenario:SS-13
  Scenario: Sprints are off until they are switched on
    Given sprints are switched off
    When the guardian opens Progress, or a teacher or admin opens the class view
    Then no sprint option is offered and a sprint cannot be chosen
    And an admin can switch sprints on in Pacing Settings

  @scenario:SS-14
  Scenario: Once the 1-month window opens, only the 1-month sprint can be chosen
    Given fewer weeks are left than the 1-month sprint's window (6 by default)
    When the guardian opens the plan options
    Then the 3-month sprint says it is too close to the exam and cannot be chosen
    And only the 1-month sprint is offered

  @scenario:SS-15
  Scenario: A child with no journey yet is never offered a sprint
    Given sprints are switched on
    And the guardian's child has not done the placement check yet
    When the guardian opens Home or Progress
    Then both pages load normally
    And no sprint is offered, with the reason that it opens after the placement check
