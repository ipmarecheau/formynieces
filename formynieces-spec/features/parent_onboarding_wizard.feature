@guardian
Feature: Parent wizard — one question a screen, then the child's login
  After sign-up (email or Google) a new parent goes through a short wizard hosted by
  Smooth before Home: one question per screen, big picture cards, saved after every
  screen and resumable at the furthest step. Required: the parent's name, who they are
  to the child, and each child's first name and Standard (the SEA year follows from
  the Standard). Optional and skippable: goals, worries, study rhythm, updates. It ends
  with "Your plan" and each child's login. Parents who already had a child get a short
  three-screen catch-up from Needs you — never forced. No strand-level weak areas are
  asked up front; the placement check finds those.

  @scenario:PW-01
  Scenario: One profile per parent, sharing the relationship list with co-parents
    Given a guardian
    Then they have one parent profile holding who they are to the child
    And the co-parent relationship uses the same list, with older free text still readable

  @scenario:PW-02
  Scenario: Sign-up leads into the wizard, and Home waits for the required screens
    Given a parent has just signed up with no child yet
    Then they land on the parent wizard, before the email is verified
    And opening Home, Progress, Class, Family or the account page sends them back to the wizard until the required screens are done
    But a parent who had a child before the wizard existed is never sent there

  @scenario:PW-03
  Scenario: Name and who you are are required, and each step is saved and resumable
    Given the parent is on the wizard
    Then the name and "who are you to the child" screens cannot be skipped
    And each answer is saved when the screen is left
    And coming back later resumes at the furthest step reached

  @scenario:PW-04
  Scenario: Each child login is made from a first name and a Standard
    When the parent gives a child's first name and Standard
    Then the child's login is made with the SEA year that Standard sits
    And each Standard card shows its SEA year
    And up to three children can be added in the wizard — the count cannot be changed from the browser
    And the login email waits until the parent's email is verified

  @scenario:PW-05
  Scenario: Goals and worries are kept on the child at subject level
    When the parent picks up to three goals and answers the worries Yes, Sometimes or No
    Then they are kept on the child
    And no strand weak areas are asked

  @scenario:PW-06
  Scenario: The study rhythm sets the plan minutes and the child reminder
    When the parent picks a study time window and minutes a day
    Then the child's reminder time follows the window
    And the plan's daily minutes follow the choice, never above the guided-time cap
    And a plan made later starts with those minutes

  @scenario:PW-07
  Scenario: Updates — channels, cadence and quiet hours
    When the parent picks how they hear from us, how often, and quiet hours
    Then those choices are stored
    And WhatsApp needs a phone number

  @scenario:PW-08
  Scenario: Optional screens can be skipped and finished later
    When the parent skips an optional screen
    Then Home shows "Finish setup" in Needs you until it is done
    And "Not now" hides it for 14 days
    But a required screen cannot be skipped
    And "Skip" is a full 44px tap target

  @scenario:PW-09
  Scenario: Existing parents get a short catch-up
    Given a parent who had a child before the wizard existed
    Then Needs you offers "Tell us about you"
    And the catch-up asks who they are, each child's goals and updates, then returns Home

  @scenario:PW-10
  Scenario: The wizard ends with the plan, then the login, then Home
    When the parent reaches the end
    Then Smooth sums up the plan for each child
    And each child's login is shown
    And "Go to my Home" opens Home
