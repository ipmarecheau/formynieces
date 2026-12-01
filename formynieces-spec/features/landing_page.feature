@mvp @guardian @mobile
Feature: Landing page — a parent's one-screen decision
  The landing page is a Caribbean parent's first meeting with SmoothSeas, and the
  parent is the only buyer: a working parent of a Standard 3, 4 or 5 child, worried
  about SEA, arriving on a phone from an ad, a search, or a WhatsApp referral. Its
  one job is to let her grasp — within the first screen — that this is SEA prep run
  by a real teacher and supported by an app, what it costs, and how to reach a human,
  then move her to book a free call in a single tap. Every claim must be true of the
  product today or clearly marked as coming, because trust is the whole sale.

  Because the whole site is ported to native apps with Capacitor, every scenario is
  written mobile-first: single-column, thumb-reachable actions, native inputs, and
  no interaction that depends on hover or a mouse.

  @scenario:LP-01
  Scenario: The hero answers who, what, teacher and price on the first screen
    Given a parent opens the landing page on a phone
    Then the first screen tells her it is SEA prep for Standards 3, 4 and 5
    And that a real teacher runs it, supported by a smart tutor app
    And it states the price plainly
    And one primary action invites her to book a free call

  @scenario:LP-02
  Scenario: A signed-in parent is taken to her work, not the pitch
    Given a signed-in parent opens the landing page
    Then she is offered her dashboard instead of the sales pitch

  @scenario:LP-03
  Scenario: The bundle is stated plainly — everything one plan includes
    Given a parent reads what the plan includes
    Then it lists three live classes a week with a real teacher
    And the smart tutor app for daily practice between classes
    And the free past-paper booklets
    And a learning path built around her child's needs

  @scenario:LP-04
  Scenario: The teacher is always in the loop — the AI only assists
    Given a parent reads how the teaching works
    Then it explains the app helps the child practise and flags what they miss
    And that a real teacher grades the work, runs the classes and decides what comes next
    And nothing on the page claims the AI replaces the teacher

  @scenario:LP-05
  Scenario: One plan, two clear prices
    Given a parent reads the pricing
    Then it states $450 TTD per month for all three subjects — Math, ELA and Writing
    And $200 TTD per month for a single subject
    And it is clear the classes are live and the plan can be cancelled anytime
    And there is no free-tier or trial offer competing for her attention

  @scenario:LP-06
  Scenario: A clear 12-month route to exam day
    Given a parent reads how her child gets ready
    Then it shows the route: a free call and placement, then weekly live classes with daily app practice, then weekly teacher feedback, then SEA-ready in twelve months
    And it notes an accelerated route for a Standard 5 child

  @scenario:LP-07
  Scenario: Trust is earned with claims that are true today
    Given a parent looks for a reason to trust SmoothSeas
    Then the page reassures her with a real teacher and a human follow-up call
    And every reassurance shown is true of the product today or clearly marked as coming
    And no claim depends on a feature that is not built

  @scenario:LP-08
  Scenario: Reaching a human is one tap, from the top and the close of the page
    Given a parent decides to act
    Then she can book a free call from the hero and again from the closing section
    And the primary action leads her to the booking page
    And a quieter secondary action lets her reserve a place without a call

  @scenario:LP-09
  Scenario: Parents and children enter through separate, obvious doors
    Given a parent on the landing page
    Then the navigation offers a Parent entrance and a Student entrance
    And the page explains the child signs in separately, with credentials set up after enrolment
    And a child who lands here is pointed to the Student entrance rather than the sales pitch

  @scenario:LP-10
  Scenario: The same navigation carries across the whole public site
    Given a parent on any public page — the landing, booking, about, FAQ or contact
    Then the same navigation bar appears, branded SmoothSeas and returning her home
    And every page can reach the booking action and the home page
    And the navigation works by tap on a phone, with no control that needs hover

  @scenario:LP-11
  Scenario: Media is honest and safe on a phone
    Given a parent on a phone with limited data
    Then any demo of the product waits behind a poster and plays only when she taps it
    And it never autoplays heavy video on mobile data
    And motion is stilled for a visitor who prefers reduced motion
