@classes @student @guardian @teacher
Feature: Crews and XP — groups that persist after class, and simple weekly boards
  Each class splits into crews of about six that stay together after class, each with its own
  chatroom. XP rewards effort across the study loop and never goes down. Each class has an
  individual board and a crew board, inside the app only and never shown in class, that reset
  every Monday. Grades stay the measure that matters; XP keeps children coming back.
  Replaces the roadmap combo multiplier and promotion leagues (XP-02, XP-03, XP-06, XP-08).

  Background:
    Given a child placed in a live class (CL-01)

  Rule: XP rewards effort and only rises

    @scenario:XP-10
    Scenario: Effort across the study loop earns XP, once per action
      When the child introduces a topic, answers questions, masters a topic, attends class, hands in homework or finishes an exam drill
      Then each action adds XP once
      And a wrong answer earns the same XP as a right one
      And XP never goes down

    @scenario:XP-11
    Scenario: Each class has a weekly individual board and crew board in the app
      Given children in the class have earned XP this week
      When a child opens their crew page
      Then they see the top 10 by this week's XP plus their own place
      And a crew board where each crew's score is its members' average
      And the boards start again each Monday while lifetime XP is kept

    @scenario:XP-12
    Scenario: The boards show nicknames, never real names
      When a child views the weekly boards
      Then every child is shown by a playful nickname that stays the same week to week

    @scenario:XP-13
    Scenario: A parent can keep their child off the boards
      Given a parent switches the weekly boards off for their child
      Then the child still earns XP
      But they are not on the boards and see none

    @scenario:TC-01
    Scenario: A treasure chest pops whenever the child earns a reward
      Given a child earns XP for finishing a lesson, mastering a topic, coming to class,
        handing in homework or finishing an exam drill
      When they are next on their Voyage map or an island
      Then a treasure chest appears, which they tap to open and see the XP and what earned it
      And each reward is celebrated once only
      And rewards earned together share one chest
      And the small XP for each answer does not pop a chest

  Rule: Crews persist after class, with a safe chatroom

    @scenario:CR-01
    Scenario: The teacher sets crews once a term
      Given a class of children with different XP
      When the teacher sets this term's crews
      Then the class splits into crews of about six, each with a spread of XP
      And the teacher can move any child to another crew
      And class breakouts can start from the crews, or be split by topic for one class

    @scenario:CR-02
    Scenario: A crew chats in the app
      Given a child is in a crew
      When they post a message between 3 pm and 8 pm
      Then their crew sees it in the crew chat
      And there are no private messages, only the crew room

    @scenario:CR-03
    Scenario: Every message is screened
      When a child posts a message
      Then the child-safety moderator screens it, failing closed
      And a message with a link, email address or phone number is never shown
      And a concerning message raises a flag for a trusted adult (AG-15)
      And the child is told kindly that it was not sent

    @scenario:CR-04
    Scenario: Chat is open 3 pm to 8 pm and a parent can switch it off
      When a child tries to post outside 3 pm to 8 pm, or their parent has switched chat off
      Then the message is not posted and the child is told why

    @scenario:CR-05
    Scenario: The teacher sees every crew chat
      When the teacher opens Crews
      Then they see every message from the class's crews, blocked ones included, with why they were blocked
