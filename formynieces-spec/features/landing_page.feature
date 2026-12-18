@mvp @guardian @mobile
Feature: Landing page — a parent's one-screen decision
  The landing page is a Caribbean parent's first meeting with SmoothSeas, and the
  parent is the only buyer: a working parent of a Standard 3, 4 or 5 child, worried
  about SEA, arriving on a phone from an ad, a search, or a WhatsApp referral. Its
  one job is to let her grasp — within the first screen — that this is SEA prep run
  by a real teacher and supported by an app, what it costs, and how to reach a human,
  then let her sign up or get the app in a single tap. Most visitors arrive warm (an
  ad, a referral, a search for SEA prep), so the page removes friction rather than
  argues: sign-up and downloads lead, and a free call stays one tap away for anyone
  who wants to talk first. Every claim must be true of the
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
    And one primary action invites her to create her account, with the app downloads right beside it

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
    And that the app's tutor marks the daily writing, while a real teacher runs the classes, marks homework and decides what comes next
    And nothing on the page claims the AI replaces the teacher

  @scenario:LP-05
  Scenario: One plan, two clear prices by class
    Given a parent reads the pricing
    Then it states the monthly price per child for all three subjects — Math, ELA and Writing — $600 TTD for Standards 3 and 4, and $800 TTD for the Standard 5 accelerated class
    And it is clear the classes are live and the tutor app and past-paper booklets are included
    And there is no free-tier, trial or refund offer competing for her attention

  @scenario:LP-06
  Scenario: A clear route to exam day
    Given a parent reads how her child gets ready
    Then it shows the route: a free call and placement, then weekly live classes with daily app practice, then weekly teacher feedback, then SEA-ready
    And it notes an accelerated route for a Standard 5 child

  @scenario:LP-07
  Scenario: Trust is earned with claims that are true today
    Given a parent looks for a reason to trust SmoothSeas
    Then the page reassures her with a real teacher and a human follow-up call
    And every reassurance shown is true of the product today or clearly marked as coming
    And no claim depends on a feature that is not built

  @scenario:LP-08
  Scenario: Signing up is one tap, from the top to the close of the page
    Given a parent decides to act
    Then she can start sign-up from the hero, the steps, the plan and the closing section
    And on a phone a bar keeps sign-up and the app within thumb reach once she scrolls past the hero
    And a quieter option lets her book a free call first

  @scenario:LP-09
  Scenario: Parents and children enter through separate, obvious doors
    Then the hero offers "I'm a parent" and "I'm a student: start free for 10 days" side by side
    And each goes straight into its own sign-up path, skipping the "student or parent?" question
    And the closing section offers the same two doors
    And the page never says a child needs a parent to start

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

  # Simple device-first landing (2026-12-08): the page leads with what the parent will
  # actually see — the app on her family's devices and the live classes — then a short
  # video, three steps to start, and how to get the apps on Android and iPhone.

  @scenario:LP-12
  Scenario: A two-tab showcase shows the app on every device and the live classes
    Given a parent opens the landing page on a phone
    Then a showcase near the top offers two tabs: the app and live classes
    And the app tab shows SmoothSeas on a phone, a tablet and a laptop
    And the live-classes tab shows a teacher leading a live class
    And she can switch tabs by tap, by swipe or by keyboard, with no control that needs hover

  @scenario:LP-13
  Scenario: A short video explains SmoothSeas before she talks to anyone
    Given a parent wants to see SmoothSeas in action
    Then a short video tour of a child's day and the parent view is on the page
    And it waits behind a poster and plays only when she taps it

  @scenario:LP-14
  Scenario: Starting takes three plain steps
    Given a parent wonders how to begin
    Then the page shows three numbered steps: create your account, add your child, then get the apps
    And the first step starts sign-up and says how long it takes

  @scenario:LP-15
  Scenario: How to get the apps on Android and iPhone, honestly
    Given a parent wants the apps for her family
    Then the page explains how to get SmoothSeas Parent and SmoothSeas Kids on Android and on iPhone
    And a store that is not live yet is labelled "Coming soon" instead of linked
    And it notes any device can also use SmoothSeas in the web browser, with nothing to install

  @scenario:LP-16
  Scenario: The live class timetable is on the page
    Given a parent wants to know when the live classes run
    Then the page shows two classes, each on Monday, Wednesday and Friday evenings
    And the 5:15–6:15 pm class is for Standards 3 and 4, sitting SEA in 2028 or later
    And the 6:30–8:00 pm class is the accelerated class for Standard 5, sitting SEA in 2027
    And the times are stated in Trinidad & Tobago time
    And the FAQ answers when the classes are, from the same timetable

  @scenario:LP-17
  Scenario: The landing page shows the study loop
    Given a visitor opens the landing page
    Then a strip shows the loop: the app introduces each topic, the class clarifies it, the app tests and drills it
    And the parent sees every step, with a weekly teacher's note
    And the route to exam day is not called a 12-month route
