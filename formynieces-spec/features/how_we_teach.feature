@mvp @guardian @public
Feature: How we teach — the methodology page
  Parents deciding on SmoothSeas deserve to see exactly how their child will be taught and why.
  One public page walks through the learning loop step by step — the daily mission, lesson first,
  practice with help that fades, learned then mastered, the safety net when a child is stuck, and
  where Smooth's AI fits — and names the research behind every choice, honestly, including what
  results to expect and what we deliberately do not copy from other programmes.

  @scenario:HT-01
  Scenario: The methodology page explains the loop step by step
    Given a visitor opens the "How we teach" page
    Then it explains the daily mission, the lesson, practice with fading help, learned and mastered, and spaced review
    And it explains the safety net: switch the approach, park until tomorrow, a specific note to the parent
    And it explains that Smooth's AI is a guarded helper after authored hints, never the first response

  @scenario:HT-02
  Scenario: Every choice names its evidence
    Given a visitor reads the "How we teach" page
    Then each step cites the studies it rests on, with links
    And it states honestly what results to expect and what we do not do (no cameras, no prize-gated basics, no "2x" promises)

  @scenario:HT-03
  Scenario: The page is easy to find
    Given a visitor is anywhere on the public site
    Then the footer links to "How we teach", the FAQ links to it, and it is in the sitemap
