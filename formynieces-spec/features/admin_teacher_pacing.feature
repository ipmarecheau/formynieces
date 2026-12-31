@admin @classes
Feature: Managing pace and sprints from the admin panel and the class view
  Everything about the pace-tailored plan and the SEA Sprint can be run from the admin
  panel: the knobs on Pacing Settings, each child's plan on a Student plans roster, and a
  read-only report before the tailored cap is switched on. Isaac teaches from the admin
  panel too, so the class Gradebook shows each child's Voyage and plan and lets the
  teacher put a child on or off a sprint or change her daily minutes — with a
  confirmation, compact enough for a phone. Every change goes through the same services
  the guardian uses and records who made it. The child's screens never change.

  Background:
    Given an admin signed in to the admin panel

  @scenario:AP-01
  Scenario: The admin tunes the pacing knobs at runtime
    When the admin changes the gap ratio, buffers, sprint sizes and windows, floors,
      paper weights or the default daily minutes on Pacing Settings
    Then the new values are used straight away, with config as the fallback
    And paper weights that don't add up to 100 are refused
    And a sprint whose review weeks are not fewer than its weeks, or that opens later than its own length before the exam, is refused

  @scenario:AP-02
  Scenario: The admin sees who the tailored cap would change before switching it on
    When the admin runs the cap report
    Then each student's cap now and with the switch on are listed side by side
    And a child whose exam has passed shows no needed or actual pace
    And nothing is changed

  @scenario:AP-03
  Scenario: The admin manages each child's plan from a roster
    When the admin opens Student plans
    Then each child shows her plan, pace status, levels a week, daily minutes and exam date
    And the roster filters by plan, pace gap flagged and on a sprint
    And on a phone the roster keeps to student, plan, pace and actions
    And the admin can change the plan, regenerate or end a sprint, set daily minutes and see the sprint's topics
    And each change records who made it

  @scenario:CV-01
  Scenario: The teacher sees each child's Voyage and plan in the class view
    When the teacher opens the Gradebook for a class
    Then each child shows her current island and conquered levels, her plan and pace status

  @scenario:CV-02
  Scenario: The teacher puts a child on or off a sprint
    When the teacher confirms a sprint for a child within its window
    Then the child is on that sprint, exactly as if her grown-up had chosen it
    And a sprint outside its window can't be chosen, and each greyed option says when it opens
    And every button is big enough to tap on a phone

  @scenario:CV-03
  Scenario: The teacher adjusts a child's daily minutes
    When the teacher confirms 15 more minutes a day for a child
    Then her planned daily minutes go up by 15, never past the guided-time cap
