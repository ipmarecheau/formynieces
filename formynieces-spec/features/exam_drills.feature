@classes @student @teacher @guardian
Feature: Fortnightly exam drills and the gradebook
  Every second Friday the class sits a short, timed, exam-style drill in class time, on topics the
  class has covered so far. The app marks it. The next Monday's class reviews it, and the teacher
  sees which questions most children missed. Grades are what matter: the teacher, the parent and
  the child each see the child's grades — the child kindly, and never anyone else's.

  Background:
    Given a child placed in a live class (CL-01)

  Rule: The drill

    @scenario:ED-01
    Scenario: A drill is set every second Friday from the class plan
      Given the class plan has started
      When the drill dates are read
      Then a drill falls on every second Friday class, skipping days with no class
      And its questions are exam-style questions drawn from topics clarified up to that day

    @scenario:ED-02
    Scenario: The child sits the drill in the app during class
      Given today is a drill day and the class is running
      When the child opens the drill from Captain's Orders
      Then they answer each question once, against the clock
      And when they finish or time runs out the app marks it and shows their score kindly
      And the drill cannot be opened outside class time

    @scenario:ED-03
    Scenario: The teacher sees the drill results and what to review on Monday
      Given children have sat a drill
      Then the teacher sees each child's score
      And the questions most children got wrong, to review in the next class

  Rule: The gradebook

    @scenario:ED-04
    Scenario: The gradebook brings drill scores and homework marks together
      Given a child has drill scores and marked homework
      Then the teacher sees every child's grades for the class in one gradebook
      And the parent sees their own child's grades in the parent app
      And the child sees their own grades, framed kindly, and never another child's grades or a ranking
