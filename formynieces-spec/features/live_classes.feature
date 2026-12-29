@classes @mobile @teacher @student @guardian
Feature: Live classes — joining, the live teacher view, and live quiz mode
  SmoothSeas runs two live classes, three evenings a week (config/classes.php): Standards 3 & 4
  (SEA 2028 or later) 5:15–6:15 pm, and the Standard 5 accelerated class (SEA 2027) 6:30–8:00 pm.
  Up to 40 children per class, one teacher. The video call itself runs in Zoom; SmoothSeas is
  the layer around it: who is in which class, getting them there on time, letting one teacher
  see and steer 40 children at once, and turning class into evidence the parent can see.

  The SmoothSeas apps are how the class is felt at home. Push notifications reach the child's
  device and the parent's phone at the moments that matter — class is starting, a child hasn't
  arrived, the teacher sent work, the evening's summary — using the existing self-hosted push
  sender (PN-*), its opt-outs and quiet hours. A class push is never sent outside the family's
  own class times, and a family can switch class pushes off without losing billing pushes.

  The teacher is the admin account. Children are never ranked by name in front of the class.

  Background:
    Given the class timetable in config/classes.php
    And a teacher signed in to the teacher portal

  Rule: Every child belongs to one class, and the family always knows when it is

    @scenario:CL-01
    Scenario: A child is placed in their class by Standard
      Given a guardian adds a child in Standard 3 or Standard 4
      Then the child is placed in the Standards 3 & 4 class
      And a child in Standard 5 is placed in the Standard 5 accelerated class
      And the teacher can move a child to the other class
      And the guardian's app shows the child's class, days and times

    @scenario:CL-02
    Scenario: The Join class button opens tonight's class
      Given the teacher has set the meeting link for each class
      When it is within 10 minutes of the child's class starting, or the class is running
      Then the child's app shows a prominent "Join class" button that opens the class meeting
      And at any other time it shows when the next class is instead
      And the meeting link is never shown to a child outside their own class

    @scenario:CL-03
    Scenario: A class reminder push reaches the child and the parent
      Given a child is enrolled in a class
      When it is 15 minutes before that class starts
      Then the child's device receives "Class starts at 5:15 — tap to join"
      And the guardian's phone receives the same reminder, naming the child
      And tapping the notification opens the Join class screen
      And no reminder is sent when the family has switched class reminders off

    @scenario:CL-04
    Scenario: Attendance is recorded and a parent hears if their child hasn't arrived
      When a child taps Join class
      Then their attendance for that class is recorded with the time they joined
      And if a child has not joined 10 minutes after the class started
      Then the guardian receives a push "Ava hasn't joined tonight's class yet"
      And the teacher's view shows the child as not yet arrived

  Rule: One teacher can see and steer 40 children at once

    @scenario:CL-05
    Scenario: The live teacher view shows the whole class on one screen
      Given a class is running
      When the teacher opens the live class view
      Then every child in the class appears as a tile, updating live without a refresh
      And each tile shows whether the child has joined, what they are working on, and how it is going
      And a child who has missed 3 in a row, or been idle for 3 minutes, is flagged "stuck"
      And the teacher can sort the tiles so the stuck children come first

    @scenario:CL-06
    Scenario: The teacher splits the class into groups and sends each group its work
      Given a class is running
      When the teacher asks for groups
      Then the class is split into suggested groups by each child's weakest topic and level
      And the teacher can move a child between groups before confirming
      And the teacher can send a practice set to one group while teaching another
      And each child's app opens the set straight away, with a push if the app is in the background

    @scenario:CL-07
    Scenario: The teacher nudges a stuck child privately
      Given a child is flagged stuck in the live view
      When the teacher sends that child a nudge or a hint
      Then it appears on that child's device only, as a message from the teacher
      And no other child can see it

  Rule: Live quiz mode — every child answers, the teacher sees the room instantly

    @scenario:CL-08
    Scenario: The teacher launches a live question to the whole class
      Given a class is running
      When the teacher launches a question from the bank or types a quick one
      Then every joined child's app shows the question within a few seconds
      And a child whose app is in the background receives a push that opens the question
      And the teacher can set a time limit or close answers by hand

    @scenario:CL-09
    Scenario: Answers tally live for the teacher, never as a ranking for the children
      Given a live question is open
      Then the teacher sees, live, how many have answered, the percentage correct and how answers split
      And the teacher sees by name who has not answered yet
      When the teacher reveals the answer
      Then each child sees whether they were right, and the class percentage
      And no child sees another child's name, answer or rank

    @scenario:CL-10
    Scenario: Live quiz answers are evidence, not mastery
      When a live quiz closes
      Then each child's answers are kept as evidence on that question's topic, for the teacher and the parent
      And they never move the child's mastery climb — the app's own practice does that
      And the guardian's weekly report includes how the child did in class quizzes
      # Changed 2026-12-08 (Isaac): class quiz answers are evidence only.

    @scenario:CL-15
    Scenario: A typed quick question can be tagged with a topic
      When the teacher types a quick question and picks the topic it checks
      Then the answers are kept as evidence on that topic, as for a bank question
      And a quick question with no topic is still kept, just not linked to a topic

  Rule: After class, the family sees what happened

    @scenario:CL-11
    Scenario: The parent receives an after-class summary
      When a class ends
      Then each attending child's guardian receives a push summary: attended, quiz result, and any homework set
      And tapping it opens the class summary in the parent app
      And the guardian of a child who missed class is told what was covered and what to catch up on

    @scenario:CL-16
    Scenario: A family whose child missed class gets a link straight to the catch-up
      Given a child missed a class that clarified a topic in the class plan
      When the after-class message is sent
      Then the child gets a push that opens that topic's lesson
      And the guardian's class card names the topic to catch up on

    @scenario:CL-17
    Scenario: The app is the only way into class
      Then the class meeting link never appears on any page of the child or parent app
      And the class is only opened through Join class, by a child of that class, during the join window
      And when class runs inside the app (ZM-01), its meeting number and passcode reach only that child's class page, only during the join window
      And a paused child, a guardian or a child of another class cannot use Join class to open it

    @scenario:CL-13
    Scenario: Agreed holidays have no class, and the teacher can cancel one class
      Given the agreed days off are 25 Dec, 1 Jan, Carnival Monday, Good Friday and Easter Monday
      When the timetable is read for one of those days
      Then there is no class that day, no reminder and no "hasn't joined" alert
      And the next class shown to families is the following class day
      When the teacher cancels one class in the portal, giving an optional reason
      Then every family in that class is told by push
      And no class pushes are sent for the cancelled class

    @scenario:CL-14
    Scenario: A paused child gets no class pushes
      Given a guardian has paused their child
      When the class reminder, "hasn't joined" alert or after-class summary would be sent
      Then nothing is sent for that child until they are resumed

    @roadmap @scenario:CL-12
    Scenario: An AI class assistant listens and writes the class notes
      Given the family has consented to AI-assisted class notes
      When a class runs with the assistant enabled
      Then the assistant receives the class audio and transcript from the meeting platform without joining as a participant
      And it gives only the teacher live prompts — who hasn't spoken, questions to follow up
      And after class it drafts the summary, attendance and homework for the teacher to approve before anything is sent

  Rule: The teacher teaches from the app

    @scenario:CL-18
    Scenario: The teacher reads a brief before each class
      Given the class plan pins topics to the next class
      When the teacher opens the Live class page before class
      Then for each topic they see who did the introduce step and who did not
      And who has already mastered it, and who the AI re-teach could not get unstuck
      And the three commonest wrong answers in the app, with the misconception behind each
      And homework not handed in, and the last exam drill's weakest questions

    @scenario:CL-19
    Scenario: The teacher presents the app's lesson in class
      Given tonight's topic has a lesson in the app
      When the teacher presses Present lesson
      Then the lesson opens exactly as the child sees it, ready to share on Zoom
      And no teacher-only banner shows on the shared screen

    @scenario:CL-20
    Scenario: The class is shown at sign-up and in the placement report
      Given a parent adds a child, or reads their child's placement report
      Then they see the live class their child would join: its plan, days, times and price
      And they are asked to install the Zoom app
      And the first-run app tour shows where Join class is
