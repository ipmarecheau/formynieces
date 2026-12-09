@mobile @student @guardian
Feature: Native app behaviour — the Kids and Parent apps behave like apps, not a browser
  Both apps open the live site inside a native shell. The server works out which app is asking
  and keeps each app to its own screens: no website pages, no web logout, no other app's sign-in.
  Audit: https://claude.ai/artifact/AUcHG5wRNqUgSrwEupoiQa (8 Dec 2026). Pinch-to-zoom stays on.

  @scenario:NA-01
  Scenario: The server knows which app is asking
    Given a request from the Kids app, the Parent app, or a browser
    When the server reads it
    Then it knows the Kids app from its tag, the Parent app from its tag, and a browser from neither
    And an older build that shares one tag is placed by the screen it started on, then by who is signed in

  @scenario:NA-02
  Scenario: Logging out of an app opens that app's sign-in
    Given a child signed in to the Kids app, or a parent signed in to the Parent app
    When they log out
    Then the Kids app opens the child sign-in and the Parent app opens the parent sign-in
    And a browser still goes to the homepage

  @scenario:NA-03
  Scenario: Website pages and the other app's pages open the app's own screens
    Given someone using one of the apps
    When they reach a website page, the other app's sign-in, or a page for the other kind of account
    Then they land on their own home screen if signed in, or the app's sign-in if not
    And a child who reaches a parent page in any browser goes to the Voyage instead of an email check
    And the privacy policy and terms stay reachable

  @scenario:NA-04
  Scenario: A signed-in child opens the Kids app straight to the Voyage
    Given a child who signed in to the Kids app earlier
    When they open the app again
    Then they land on their home screen, not the sign-in form

  @scenario:NA-05
  Scenario: Signing in to an app keeps you signed in
    Given someone signing in inside one of the apps
    When they sign in
    Then they stay signed in until they log out, with no "remember me" box to tick
    And someone who signs in to the wrong app is told which app to use and signed out

  @scenario:NA-06
  Scenario: Waking the app never shows a broken page
    Given the app was in the background for 10 minutes or more, a new version was deployed, or the screen was rotated
    When the app comes back to the front
    Then it reloads the page, or opens the sign-in if the session has ended
    And an expired page reloads instead of showing a "page expired" error

  @scenario:NA-07
  Scenario: Losing signal shows the offline screen on any page
    Given someone using one of the apps
    When the signal drops or a request cannot reach the server
    Then an offline screen with Retry covers the page until the signal is back

  @scenario:NA-08
  Scenario: Every inner screen has a way back
    Given someone on a screen other than their home screen in one of the apps
    Then a Back button takes them to the previous screen
    And Android's back button goes back, or closes the app from the home screen

  @scenario:NA-09
  Scenario: Each app registers for push on sign-in
    Given someone signed in to one of the apps who has allowed notifications
    When the app starts
    Then it registers the device's push token with the server (PN-01)

  @scenario:NA-10
  Scenario: The app asks for notifications only after saying why
    Given someone in one of the apps who has not been asked about notifications
    When they reach their home screen
    Then a one-line card explains what the reminders are for, with Allow and Not now
    And the phone's permission prompt appears only after they tap Allow
