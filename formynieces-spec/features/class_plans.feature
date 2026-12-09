@classes @student @teacher @guardian
Feature: Class plans and the study loop — the app sets the plan, the class and the app follow it
  Each live class has one plan, kept in the app: an ordered list of topics, each pinned to the
  class day that clarifies it. The Standard 5 class runs the accelerated plan to SEA 2027; the
  Standards 3 & 4 class runs a 12-month plan. A child follows their class's plan. Every topic
  goes round one study loop: the app introduces it before class, the class clarifies it, and
  the app tests and drills it afterwards. Captain's Orders is the child's single to-do list.

  Background:
    Given a child placed in a live class (CL-01)

  Rule: The plan lives in the app

    @scenario:CP-01
    Scenario: Each class has a plan of topics pinned to class days
      Given the teacher opens Class plans in the teacher portal
      When they build the default plan for a class
      Then the class's topics are laid out in syllabus order, one class day at a time
      And the Standard 5 class takes 3 new topics a week and the Standards 3 & 4 class 2
      And no topic is pinned to a holiday or a cancelled class
      And the teacher can move a topic to another class day or swap its order

    @scenario:CP-02
    Scenario: A child follows their class's plan
      Given the class plan pins topics to this week's class days
      When the child's weekly targets are set
      Then this week's targets are the plan's topics for this week, plus any unfinished ones carried over
      And a child with no class keeps the standard syllabus order

  Rule: Introduce, clarify, test and drill

    @scenario:CP-03
    Scenario: The app introduces a topic before its class
      Given a topic is pinned to the next class day
      And the child has not opened its lesson yet
      Then Captain's Orders shows "Before class: <topic>" with a link to the lesson
      And it ticks off once the lesson is done

    @scenario:CP-04
    Scenario: The class day shows the class in the orders
      Given today is the child's class day
      Then Captain's Orders shows the class time and the topics it will clarify
      And a Join class link, which only opens during the join window (CL-02)

    @scenario:CP-05
    Scenario: The app tests and drills a topic after its class
      Given a topic's class has happened
      And the child has not mastered it yet
      Then Captain's Orders shows "Drill: <topic>" with a link to its practice
      And it leaves the orders once the topic is mastered

    @scenario:CP-06
    Scenario: Captain's Orders is the one to-do list
      Given the child has homework due in the next two days that is not handed in
      Then Captain's Orders lists it with a link to hand it in
      And the orders never tell the child to finish writing before opening a level

  Rule: Parents see the loop topic by topic

    @scenario:CP-07
    Scenario: A parent sees one line per plan topic
      Given the child's class plan has recent topics
      When the parent opens the child's live class card
      Then each topic shows whether it was introduced, clarified in class, tested and mastered
      And the topic's homework mark when there is one

    @scenario:CP-08
    Scenario: The teacher writes a weekly note for each child
      Given the teacher writes this week's note on a child in the gradebook
      When the parent opens the child's live class card
      Then the note sits on top of the card
      And last week's note shows until a new one is written
