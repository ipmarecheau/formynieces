@classes @mobile @teacher @student @guardian
Feature: Homework — set in class, uploaded from the app, marked in the portal
  The teacher sets homework for a class; the child does it on paper or in a worksheet and
  uploads it from the SmoothSeas app — photos straight from the camera, or a PDF — and it lands
  in the teacher portal against that child and that assignment. The teacher marks it and the
  mark and comment come back to the child and the parent. Push notifications carry each step:
  new homework, a reminder before it is due, and the teacher's mark (PN-* sender, opt-outs and
  quiet hours apply). A child's homework is private to the child, their guardian and the teacher.

  Background:
    Given a teacher signed in to the teacher portal
    And a class with enrolled children (CL-01)

  Rule: The teacher sets homework and every child in the class hears about it

    @scenario:HW-01
    Scenario: The teacher sets homework for a class
      When the teacher sets homework with a title, instructions and a due date
      And optionally attaches a worksheet
      Then it appears in the app for every child in that class, and in each guardian's app
      And every child and guardian receives a push "New homework: Fractions practice — due Wednesday"
      And tapping the push opens the homework

  Rule: Uploading is quick from a phone or tablet

    @scenario:HW-02
    Scenario: A child uploads homework from the app
      Given a child has homework that is not yet submitted
      When the child takes photos of each page, or picks photos or a PDF from the device
      Then they can reorder or remove pages and preview them before submitting
      And on submitting, the pages are stored against that child and that assignment
      And the child sees "Handed in" with the time
      And if the connection drops the upload resumes instead of starting again

    @scenario:HW-03
    Scenario: A guardian can upload on the child's behalf and see the status
      Given a guardian's child has homework
      Then the guardian's app shows each assignment as not handed in, handed in, late, or marked
      And the guardian can upload the homework for the child in the same way
      And an upload from the child or the guardian lands in the same submission

    @scenario:HW-04
    Scenario: Only images and PDFs of a sensible size are accepted
      When a file that is not an image or a PDF, or is larger than 25 MB, is uploaded
      Then it is refused with a plain message saying what can be uploaded
      And the homework files can only be opened by that child, their guardian and the teacher

  Rule: The teacher marks in the portal, and the mark comes home

    @scenario:HW-05
    Scenario: The teacher sees every submission for an assignment
      When the teacher opens an assignment in the portal
      Then each child in the class is listed as handed in, late or missing
      And the teacher can open a child's pages at full size on any device

    @scenario:HW-06
    Scenario: The teacher marks homework and the mark reaches the child and the parent
      When the teacher gives a submission a mark and a comment
      Then the child sees the mark and the teacher's comment in the app
      And the child and the guardian each receive a push that opens it
      And the mark is shown in the guardian's weekly report

    @scenario:HW-07
    Scenario: A reminder is sent before homework is due, only when it is still outstanding
      Given homework is due tomorrow and a child has not handed it in
      When it is 6 pm the evening before it is due
      Then the child and their guardian receive a reminder push
      And no reminder is sent for homework already handed in

    @scenario:HW-08
    Scenario: Late and missing homework is honest, not punishing
      When a child hands homework in after the due date
      Then it is accepted and marked late
      And homework still missing after its due date is shown to the guardian as missing
      And the child's app never shows missing homework as a penalty or a lost reward

    @scenario:HW-10
    Scenario: A paused child is not chased for homework
      Given a guardian has paused their child
      When homework is set or the evening-before reminder runs
      Then no homework push is sent to the child or their guardian

    @roadmap @scenario:HW-09
    Scenario: AI reads handwritten homework and suggests a mark for the teacher
      Given a child has uploaded handwritten homework
      When the reading pipeline processes it (as for the school journal, SJ-07)
      Then the teacher sees the child's answers typed out, with a suggested mark and comment
      And nothing is sent to the child or guardian until the teacher confirms or changes it

  Rule: Homework is tied to the plan's topics

    @scenario:HW-11
    Scenario: Homework is set on a topic, as paper or in the app
      Given the teacher sets homework on a plan topic
      When they choose app homework
      Then each child's to-do list sends them to a drill on that topic
      And once they have answered the set number of questions the app hands it in and marks it
      And the teacher has nothing to mark
      When they choose paper homework instead
      Then children upload photos as before, and the mark counts for that topic

    @scenario:HW-12
    Scenario: Paper homework waits in one marking inbox
      Given children have handed in paper homework
      When the teacher opens the marking inbox
      Then the handed-in work is listed oldest first, with any AI draft mark and comment filled in
      And nothing reaches the child or parent until the teacher approves or edits and sends it
      And app homework and writing are never in the inbox
