@mobile @student @guardian
Feature: Low-friction sign-up, return and notifications
  A new family gets from sign-up to a child on the Voyage with as little typing and waiting as
  possible, children stay signed in, and reminders bring them back to the right screen.
  Audit: https://claude.ai/artifact/93h4Xrju4EmssYSX9pNHeu (9 Dec 2026).

  @scenario:FR-01
  Scenario: Scheduled jobs run on production and never on staging
    Given the production server
    Then class alerts, homework reminders, re-engagement and the weekly jobs run on their schedule
    And staging, which holds a copy of production data, schedules nothing

  @scenario:FR-03
  Scenario: Tapping a notification opens what it is about
    Given a push or an on-device reminder in either app
    When the child or parent taps it
    Then the app opens the screen named in the notification

  @scenario:FR-04
  Scenario: A child signs in with just their username
    Given a child whose login is aali@smoothseas.org
    When they type "aali" and their password
    Then they are signed in

  @scenario:FR-05
  Scenario: A parent signs a child in with a 6-digit code, on another device or the same phone
    Given a parent on their dashboard or the "Get their login" step
    When they get a Kids app code
    Then the child can type it into the Kids app (or smoothseas.org/go) under "or use a code" and is signed in and remembered
    And in the Parent app, "Open the Kids app on this phone" hands the code straight to the Kids app
    And the code works once, for 15 minutes, and a new code replaces the old one
    And the Parent app itself never signs a child in with a code

  @scenario:FR-06
  Scenario: The parent is shown where to get the Kids app
    Given the Kids app's store and download links are set
    Then they appear on the child's login card, after adding a child, and in the account email

  @scenario:FR-08
  Scenario: A new parent adds their first child before confirming their email
    Given a parent who has just registered with email
    Then they go straight to adding a child
    And after the child's login is shown they are asked to confirm their email
    And a second child, and the dashboard, wait until the email is confirmed

  @scenario:FR-09
  Scenario: Children stay signed in on the web
    Given a child signs in on a website browser
    Then they stay signed in between visits, as in the apps
    And a parent who leaves "remember me" unticked is not remembered

  @scenario:FR-10
  Scenario: Parents hear how today went, by email and Parent app push
    Given a child finished today's plan, or stopped with work left
    Then their parent gets the daily summary email and a Parent app push that opens the dashboard, once a day

  @scenario:FR-12
  Scenario: The parent types their password once
    Given the sign-up form
    Then it has one password field with a Show button

  @scenario:FR-14
  Scenario: Social sign-in is hidden in both apps
    Given the Kids or Parent app
    Then the Google sign-in buttons are hidden, whichever tag the app sends
