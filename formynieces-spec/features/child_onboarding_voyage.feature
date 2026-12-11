@mvp @student
Feature: Child onboarding voyage
  In order that a child's first minutes feel like the start of an adventure, not a test,
  Smooth greets them, they set up their boat, the placement quiz draws their sea chart
  route by route, and the finished world is revealed — ending with a daily reminder
  time and a day-one treasure chest.

  @scenario:OV-01
  Scenario: Smooth greets the child and confirms their name
    Given a child starts the wizard, new or with a login from their parent
    Then Smooth introduces herself and asks the name to use
    And greets them by that name on every following screen

  @scenario:OV-02
  Scenario: The child names and colours their boat
    When the child names their boat and picks one of four colours
    Then the boat is saved and appears on their voyage map

  @scenario:OV-03
  Scenario: One question per screen, in Smooth's voice
    When the child answers "Which do you like more?" and "How does maths feel?"
    Then the answers are saved to their learning profile
    And Smooth reacts to each answer

  @scenario:OV-04
  Scenario: The placement quiz draws the route in four legs
    Given the placement quiz has N questions
    Then after each quarter of them a break shows Smooth inking the next route
    And names the island found and how many questions are left

  @scenario:OV-05
  Scenario: Islands not yet reached stay hidden
    Then each island shows as "?" until its route is drawn

  @scenario:OV-06
  Scenario: The world reveal plays once, then the named map
    When the last route is drawn and the child taps "See my world"
    Then the world reveal plays once
    And the map shows every island named, with their boat at the first

  @scenario:OV-07
  Scenario: Reduce motion shows still frames
    Given the device has "reduce motion" on
    Then the route breaks and the reveal show their finished frames, without animation

  @scenario:OV-08
  Scenario: The reminder time comes before the permission prompt
    When Smooth shows a sample reminder and the child picks a time
    Then the time is saved
    And only then does the app ask the phone for notification permission
    And on the website no permission prompt appears

  @scenario:OV-09
  Scenario: The day-one treasure chest gives XP once
    When the child finishes onboarding
    Then they open a chest worth +50 XP
    And it can never be awarded twice
    And "Set sail" takes them straight onto their Voyage map

  @scenario:OV-10
  Scenario: The boat on the map is the child's own boat
    Given a child named and coloured their boat in onboarding
    When they open their Voyage map or an island
    Then the boat marking where they are is drawn in their chosen colour
    And it carries their boat's name
