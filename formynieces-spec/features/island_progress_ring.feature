@student
Feature: Island progress ring on the Voyage overworld
  Each open island on the overworld wears a small ring that fills as she conquers
  its levels — earned progress she can see at a glance. It never carries a
  percentage, a pace or any "behind" language; the legend beside the map keeps the
  plain "3 / 7" count. A fully conquered island flies a gold pennant, and an island
  holding a level due a polish shows a small wave. Locked islands wear nothing.
  The ring is drawn without hover and sized with the map, so it reads on a phone.

  Background:
    Given a student with a generated roadmap

  @scenario:IR-01
  Scenario: An open island's ring fills with the levels she has conquered
    Given she has conquered 3 of the 7 levels on her current island
    When she opens her voyage
    Then that island's marker carries a progress ring filled 3 parts of 7
    And the ring shows no number, percentage or pace words

  @scenario:IR-02
  Scenario: A fully conquered island flies a gold pennant
    Given every level on an island is conquered
    When she opens her voyage
    Then that island's ring is full and gold
    And it flies a gold pennant

  @scenario:IR-03
  Scenario: An island with a level due a polish shows a small wave
    Given a conquered level on an open island is due a review
    When she opens her voyage
    Then that island's marker shows a small wave

  @scenario:IR-04
  Scenario: A locked island wears no ring, pennant or wave
    Given an island is still locked
    When she opens her voyage
    Then that island's marker has no ring, no pennant and no wave

  @scenario:IR-05
  Scenario: The ring counts only levels she can play, and the boat never covers it
    Given an island holds a placeholder level with nothing in it yet
    When she has conquered every level she can play there
    Then the ring is full and gold, matching its pennant
    And her boat moors beside the island she is sailing, clear of its ring and inside the map
    And a gold pennant stays in view on an island marked "This week"
