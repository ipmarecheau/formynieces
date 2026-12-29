@classes @zoom @mobile @student @teacher
Feature: Class inside the app — the Zoom meeting runs on a SmoothSeas page
  Instead of leaving for the Zoom app, a child's class opens on a SmoothSeas page with the
  Zoom meeting embedded (Zoom Meeting SDK for web, which also runs inside the Android and iOS
  apps), beside the class's live quiz, nudges and sent practice. The teacher hosts from the
  normal Zoom app. The join window, attendance and who-may-join rules of CL-02, CL-04 and
  CL-17 still apply. Approved by Isaac 2026-12-28.

  Background:
    Given the class timetable in config/classes.php
    And Mia is a child in the Standards 3 & 4 class
    And the teacher has set a Zoom meeting link and passcode for Mia's class

  Rule: A child's class opens inside SmoothSeas

    @scenario:ZM-01
    Scenario: Join class opens the class inside the app
      Given it is inside Mia's join window
      When Mia taps "Join class"
      Then a SmoothSeas class page opens with the Zoom meeting inside it
      And she joins as an attendee named with her first name only
      And she joins with her microphone muted and her camera off
      And her attendance is recorded as in CL-04

    @scenario:ZM-02
    Scenario: Leaving class returns the child to the app
      Given Mia is in class on the class page
      When she taps "Leave class", or the teacher ends the meeting
      Then she returns to her voyage map

  Rule: The meeting details stay protected

    @scenario:ZM-03
    Scenario: The join pass is made on the server and only lasts for the class
      When Mia's class page loads
      Then SmoothSeas gives the page an attendee-only join pass
      And the pass expires when the class ends
      And the Zoom SDK secret never reaches the device

    @scenario:ZM-04
    Scenario: Nobody outside the class gets the meeting details
      Given it is outside the join window, or the child is paused, in the other class, or a guardian
      When they open the class page
      Then they are sent home with the same message Join class shows today
      And no meeting number, passcode or join pass appears in the page

  Rule: Class always works, even when the in-app meeting can't start

    @scenario:ZM-05
    Scenario: Fallback to the Zoom app
      Given the in-app meeting cannot start on Mia's device
      Then she sees a short explanation and an "Open in Zoom" button for her class
      And her attendance is still recorded

    @scenario:ZM-06
    Scenario: The apps ask for camera and microphone in a child-friendly way
      Given Mia uses the SmoothSeas Android or iOS app
      When class first needs her microphone or camera
      Then the app asks permission with a reason a child understands
      And if she says no, she can still see and hear the class

  Rule: The teacher's link is checked when it is set

    @scenario:ZM-07
    Scenario: Only a real Zoom meeting link can be saved
      When the teacher saves a class meeting link and its passcode on the Live class page
      Then SmoothSeas reads the meeting number from the link
      And a link that is not a Zoom meeting is rejected with a clear message
      # The pwd= in a Zoom invite link is encrypted and the web SDK cannot use it, so the
      # teacher types the plain passcode once beside the link (Isaac to confirm wording).

  Rule: Class is interactive — the class and the activities share one page

    @scenario:ZM-08
    Scenario: On a wide screen the class and the activity panel sit side by side
      Given Mia is in class on a laptop or a tablet held sideways
      Then the class video and the activity panel are both on screen
      And a live question, a nudge or sent practice appears in the panel without leaving class

    @scenario:ZM-09
    Scenario: On a phone the child switches between Class and Activity
      Given Mia is in class on a phone
      Then she sees the class and can tap between "Class" and "Activity"
      And while she is on Activity she can still hear the class
      And switching never drops her from the meeting

    @scenario:ZM-10
    Scenario: A new activity brings the child to it
      Given Mia is on the Class tab on a phone
      When the teacher launches a live question or sends practice
      Then the Activity tab shows it is new and the app switches to it
      And after she answers she can go straight back to Class

    @scenario:ZM-11
    Scenario: Practice the teacher sends opens inside the class page
      Given Mia is in class on the class page
      When the teacher sends her group a practice set (CL-06)
      Then it opens in the activity panel and she stays in the meeting
      And her practice counts exactly as it does on the practice page
