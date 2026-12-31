@guardian
Feature: Parent Home and Progress in the Voyage's colours
  The parent portal redesigned 2026-12-30 (Kids360-style): deep-sea navy and gold,
  the Fredoka display font, chunky rounded cards, painted island art and Smooth. One
  idea per card, numbers first, words last. Nav: Home · Progress · Class · Family.
  Every number still comes from ChildProgressReport, and the one-story pace logic,
  the tailored-cap and sprint switches, and the child-facing wording rules are kept.

  @scenario:PU-01
  Scenario: A greeting and a chip per child with a status dot
    When the parent opens Home
    Then the chip dot, the hero pill and Needs you come from one reading of the child
    Then it greets them by the name they chose
    And each child has a chip with a status dot — green on course, amber needs you, grey paused
    But a child with an active plan and nothing done in the last 7 days is never praised:
      the dot, the hero pill and Smooth all nudge — "Ready to start" if they have never practised,
      "No practice this week" if they have before
    And a "+" chip adds a child, even for one child

  @scenario:PU-02
  Scenario: Needs you lists what the parent must do, in urgency order
    Then Needs you shows at most three items, most urgent first, and hides when empty
    And the pace decision and the placement choice open in a bottom sheet on Home
    And an item the hero's one button already answers is not repeated in Needs you
    And the sheet shows needed against recent pace as two bars in whole numbers, and offers a sprint only when one can be chosen
    And the answer is the same one Progress records

  @scenario:PU-03
  Scenario: Home is a hero, this week, the road to SEA, Smooth's note and coming up
    Then the hero shows islands conquered of 13, the current island, one status line and one button
    And this week is three tiles with the change from last week
    And Smooth only says "Maths shows first here" when a Maths topic is among the topics shown;
      otherwise it promises to lean into Maths next
    And the road to SEA shows the boat against where the plan says to be
    And method notes, the exam-style card and the marker's notes are not on Home

  @scenario:PU-04
  Scenario: Family holds the settings, and pause sits on Progress
    Then the nav is Home, Progress, Class and Family
    And Family holds each child's login, the other parent, profile, updates and billing
    And a child's island ring shows only once an island is conquered, captioned "Isle(s)"
    And Family's ?edit= link opens the child's sheet with the SEA year field focused
    And pause or retake is on the child's Progress

  @scenario:PU-05
  Scenario: Progress answers the parent's questions, with one pace card
    Then Progress is grouped as on pace, where they need help, what they've mastered, writing, the year ahead, pause or retake
    And one pace card has three tabs: Pace, Plan and Estimate
    And the weekly plan is its own tile ("topics set weekly"), apart from the outlook before SEA
    And when the pace covers next to nothing (under a twentieth of what is left), the plan and the
      outlook say "Start practising to get on track — about N a week does it" instead of "about 0 of 86"
    And the weekly chart shows guided minutes, or answers when there are no guided minutes, with the unit named
    And Progress wears the Voyage's look — a night-sea head with Smooth, sea-gradient bands, an icon chip
      on every card, short cards in pairs — and stays within about 1,500px on a 390px phone

  @scenario:PU-06
  Scenario: Plain words for the pace choices
    Then "being checked" reads "confirming"
    And "Accept partial coverage" reads "Focus on what fits"
    And "Narrow the focus" reads "Sprint the big topics", shown only while sprints are on

  @scenario:PU-07
  Scenario: Word budgets
    Then Home's top card stays within 60 words and the page within 160
    And the top of Progress stays within 120 words and the whole page within 180
    And explanations sit behind "How we work this out"

  @scenario:PU-08
  Scenario: Home follows what the parent told us
    Given the parent's goals and worries
    Then Maths comes first for a Maths goal and writing first for a writing goal
    And a confidence goal or SEA worry softens the words and hides percentages on Home

  @scenario:PU-09
  Scenario: The AI note knows what the family cares about
    Then the weekly note's prompt carries the family's goals, worries and relationship, at subject level

  @scenario:PU-10
  Scenario: Updates arrive the way the parent chose
    Then the weekly digest, daily summary and pace warning follow the parent's channels and cadence
    And quiet hours hold pushes
    And a parent never asked keeps the old behaviour, and the default keeps the daily summary and weekly digest
    And a needs-you message always reaches email, and WhatsApp is hidden until a sender exists
    And saving without changes never turns app notifications or quiet hours off

  @scenario:PU-11
  Scenario: One pace story, and switch-off parity
    Given the parent has answered the pace note
    Then Home and Progress both say what was chosen and no longer ask
    And with the tailored cap switched off, neither mentions a pace choice

  @scenario:PU-12
  Scenario: The current-week pennant stays readable
    Given a conquered island is in the current week
    Then its gold pennant has a navy outline against the gold chip
