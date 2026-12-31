@mvp @guardian
Feature: Parent app — one clear home per child
  The parent app (redesigned 2026-12-14; restyled 2026-12-30, see parent_home_redesign)
  has four tabs: Home, Progress, Class and Family. A parent with several children picks one from chips in the top bar,
  and every tab follows that choice. Home answers "how is my child doing?" in one
  sentence, shows this week's effort and gives one next action. Every number on
  every tab comes from one report (ChildProgressReport), so Home and Progress
  never disagree. Copy is in the parent's voice: topics, not modules; placement
  check, not diagnostic. Pages meet WCAG AA contrast and work on a phone first.

  @scenario:PH-01
  Scenario: Home leads with one status sentence, this week, and one action
    Given a guardian whose child has an active plan
    When they open Home
    Then they see one sentence on how the child is doing against their own plan
    And they see this week's days active, questions answered and share right
    And they see one primary action
    And class logistics live on the Class tab, not on Home

  @scenario:PH-02
  Scenario: The chosen child is remembered on every tab
    Given a guardian with two children
    When they choose the second child from the top bar
    Then Home, Progress, Class and Family all show the second child
    And a guardian cannot choose a child who is not theirs

  @scenario:PH-03
  Scenario: Home and Progress show the same mastery count
    Given a guardian whose child has mastered some topics
    When they compare Home and Progress
    Then both show the same "N of M topics mastered"
    And topics the placement check credited are shown as "confirming", never as mastered

  @scenario:PH-04
  Scenario: A new child is "getting started", never "behind"
    Given a guardian whose child has not finished the placement check
    When they open Home
    Then the child is described as getting started
    And no "behind" figure or catch-up plan is shown
    And no past calendar date is shown as the exam date
    And the weekly note and exam projection wait until there is enough evidence

  @scenario:PH-05
  Scenario: Learning controls sit on Progress; logins and the account sit under Family, with clear state
    Given a guardian on the child's Progress, or on Family and its account page
    Then Progress shows whether learning is on or paused for the chosen child
    And pausing and retaking the placement check ask first and confirm afterwards
    And the phone number is optional
    And billing shows the real plan and status, not a placeholder
    And a parent who signed up with Google can set a password by email and delete the account by typing DELETE

  @scenario:PH-06
  Scenario: Child logins are one tap from Family, with showing the password as the main action
    Given a guardian on the Family page
    Then each child has a link to their login and password
    And on the logins page "Show password" is the primary button and "Reset password" the secondary one

  @scenario:PH-07
  Scenario: Retired sections redirect, and homework stays in the parent app
    When a guardian opens an old link to the pace, estimator or rewards section
    Then they land on the page that now holds it
    And the homework page uses the parent app's layout with a way back to Class
    And a child who did not join a class is described as "didn't join", not "missed"
