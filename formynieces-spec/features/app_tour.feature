# RETIRED (2026-12-11): the welcome page and cross-page tour are removed — they cluttered the app and
# didn't work on phones. Replaced by Smooth's optional first-time tips (smooth_guide.feature TP-01);
# the world reveal now sails straight onto the Voyage (OV-09). Kept for history.
@retired @student
Feature: Application tour and welcome
  A new voyager's very first arrival is a warm welcome, not a cold map. Smooth greets
  her aboard and then walks her through
  what she does each day — a short, chaptered, interactive tour of her ship that she
  drives at her own pace and can replay any time. The welcome happens once;
  the tour never nags once she has seen it.

  Background:
    Given an onboarded student who has not yet been welcomed

  @scenario:TR-01
  Scenario: The first login opens on a welcome page
    When she logs in for the first time after onboarding
    Then she lands on the welcome page before her Voyage
    And she is greeted aboard by Smooth by name

  @retired @scenario:TR-05
  Scenario: Joining the crew grants one of every perk
    # RETIRED (2026-12-08): the streak reward economy (Locker, perks, protection, banking) was removed for the $500 TTD lessons + tutor offer. Kept for history.
    When she is welcomed aboard
    Then one of each streak perk is placed in her Captain's Locker as a joining bonus
    And the bonus is granted only once, no matter how often she returns

  @scenario:TR-02
  Scenario: The tour runs on her first Voyage, in chapters
    Given she has been welcomed aboard
    When she reaches her Voyage for the first time
    Then Smooth's tour opens automatically
    And it is broken into chapters she advances through at her own pace

  @scenario:TR-03
  Scenario: The tour never nags once she has seen it
    Given she has finished or skipped the tour
    When she returns to her Voyage
    Then the tour does not open on its own again

  @scenario:TR-04
  Scenario: She can replay the tour any time
    Given she has already seen the tour
    When she uses the "take the tour" control on her Voyage
    Then the tour opens again from the first chapter

  @scenario:TR-06
  Scenario: The welcome and tour are child-layer only
    When she is welcomed and toured
    Then no pace, percentage, target, or grade is shown to her anywhere in them

  @scenario:TR-07
  Scenario: The tour is interactive and continues across screens
    Given she is on the overworld leg of the tour
    When she reaches the final chapter
    Then she is invited to tap her first island to sail in
    And the tour resumes on the island, asking her to open the first stop
    And it then coaches her through the real learning loop before ending

  @scenario:TR-08
  Scenario: The tour walks her through each of the Captain's Orders tabs
    Given the overworld tour has her open her Captain's Orders
    When the tour continues through the Orders panel
    Then it opens and explains each tab in turn — Orders, Journal, and Logs
    And each tab is shown on screen as Smooth describes it

  @scenario:TR-09
  Scenario: The tour coaches the real learning loop, guiding a deliberate miss
    Given she has sailed into a lesson stop while on the tour
    When the tour reaches the quick check
    Then it points her to a wrong answer to choose on purpose
    And missing it takes her into the real lesson, then the worked examples, then practice
    And the coaching rides the real pages, not an imitation of them

  @scenario:TR-10
  Scenario: The tour shows the AI-assisted relearn from a practice miss
    Given the tour has reached practice
    When it guides her to miss a practice question on purpose
    Then she is taken into the relearn, where Smooth helps her one-on-one in the chat
    And once she works through it she is returned to practice
    And the tour ends, having shown her the whole loop
