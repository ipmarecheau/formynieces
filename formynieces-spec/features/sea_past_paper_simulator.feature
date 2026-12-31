@student @guardian @admin @system
Feature: SEA past paper simulator — real papers, every version, drills, guided solutions and mastery
  # Built 2026-12-30 from Isaac's AntigravityPastPapers repo (vendored in resources/sea-papers).
  #
  # 20 real SEA Mathematics papers (2001–2019, 2025): 923 questions, each with its original plus
  # 60 verified drill versions (56,303 in all; the repo grew from 15 to 60 drills on 2026-12-31). Every version is rendered by the repo's own
  # render(v, SVG_LIB) code, so the booklet looks exactly like the original, and every question is
  # tied to the official MOE SEA objectives (#1–#189), which map onto our syllabus modules.
  #
  # The bank does four jobs: an exam simulator (the real booklet, timed), drills by topic or by
  # objective, an exam-grade mastery check at the end of a level (and its maintenance), and a
  # guided, step-by-step solution walk built from each question's own stored logic.
  # The server marks every answer; answers never reach the page before a paper is handed in.

  Background:
    Given the 20 SEA Mathematics papers have been imported into the bank
    And a student linked to a guardian

  # ---------------------------------------------------------------------------
  Rule: The bank is imported faithfully and linked to our syllabus

    @scenario:PB-01
    Scenario: Every paper and every version is imported exactly as the repo renders it
      When the bank is imported
      Then there are 20 papers, 923 questions and 56,303 question versions
      And each version keeps the repo's own prompt, diagram, answer and worked solution HTML
      And each question keeps its section, marks, answer type, units and the source of its render logic

    @scenario:PB-02
    Scenario: Every question is linked to its MOE objectives and to our syllabus modules
      When the bank is imported
      Then every question is linked to one or more of the 189 MOE objectives
      And every objective maps to at least one Math syllabus module
      And a Section 3 question belongs to its strand's multi-step Section III module

    @scenario:PB-03
    Scenario: An admin reviews and corrects the objective-to-module mapping
      Given an admin is signed in
      When she opens the SEA objectives screen in the admin portal
      Then she sees each objective with its strand, its modules and how many questions use it
      And she can change the modules an objective maps to

    @scenario:PB-04
    Scenario: Importing again updates the bank without losing anyone's history
      Given a student has sat a paper
      When the bank is imported again
      Then no paper, question or version is duplicated
      And the student's sitting and answers are still there

  # ---------------------------------------------------------------------------
  Rule: The exam simulator conditions the child for the real exam

    @scenario:PB-05
    Scenario: The child sees every past paper with her best score
      Given the student has sat the 2018 paper once
      When she opens Past papers
      Then she sees all 20 papers, newest first
      And the 2018 paper shows her best score and when she sat it

    @scenario:PB-06
    Scenario: Sitting a paper shows the real exam booklet with a 75-minute clock
      When the student starts the original 2019 paper
      Then she sees the booklet pages with section headings, question numbers, answer lines and page footers
      And the diagrams are the repo's own drawings
      And a 75-minute clock counts down

    @scenario:PB-07
    Scenario: A fresh version swaps every question for one she has not seen
      Given the student has already seen some versions of the 2019 questions
      When she starts a fresh version of the 2019 paper
      Then every question is a drill version, not the original
      And no question shows a version she has seen before while unseen ones remain

    @scenario:PB-08
    Scenario: Answers stay on the server until the paper is handed in
      When the student starts a paper
      Then the page holds no answers and no worked solutions

    @scenario:PB-09
    Scenario: Answers save as she goes, with the time spent on each question
      Given the student is sitting a paper
      When she answers question 3 after 40 seconds on it
      Then her answer and the 40 seconds are saved against question 3
      And if she leaves and comes back her answers and the clock are where she left them

    @scenario:PB-10
    Scenario: Handing in marks the paper and shows where marks were won and lost
      Given the student has answered some questions
      When she hands the paper in
      Then the server marks every question against the stored answer
      And she sees her score, a breakdown by strand, and each question marked right or wrong
      And each question's worked solution is shown

    @scenario:PB-11
    Scenario: When time runs out the paper is handed in for her
      Given the student's 75 minutes have run out
      When she next saves or opens the paper
      Then the paper is handed in and marked with what she had written

    @scenario:PB-12
    Scenario: Written explanations are self-checked, not auto-marked
      Given a paper has an open written question
      When the student hands it in
      Then that question is shown with its worked solution to check herself
      And its marks are reported separately, outside the auto-marked score

  # ---------------------------------------------------------------------------
  Rule: Questions can be drilled by topic or by objective

    @scenario:PB-13
    Scenario: The child drills real past-paper questions for one of her topics
      When the student starts a drill for "Fractions: Addition and Subtraction"
      Then she gets 5 real past-paper questions from that topic, in the booklet style

    @scenario:PB-14
    Scenario: The child drills one MOE objective
      When the student starts a drill for MOE objective 58 "Calculate fractions of a collection or set"
      Then every question in the drill is linked to objective 58

    @scenario:PB-15
    Scenario: A drill serves versions she has not seen first
      Given the student has seen versions of some questions for a topic
      When she starts another drill for that topic
      Then she gets versions she has not seen before while any remain

    @scenario:PB-16
    Scenario: Each drill question is marked straight away
      Given the student is in a drill
      When she checks an answer
      Then she is told at once whether it is right
      And she can open the worked solution

  # ---------------------------------------------------------------------------
  Rule: A guided solution walks her through the question's own logic

    @scenario:PB-17
    Scenario: "Show me how" opens a step-by-step walk for that exact version
      Given the student got a past-paper question wrong
      When she taps "Show me how"
      Then she is walked through the solution one step at a time
      And each step is built from the question's stored render logic and its numbers

    @scenario:PB-18
    Scenario: Generated steps are checked against the stored answer before she sees them
      When steps are generated for a version
      Then the last step's value must equal the stored answer
      And steps that do not match are thrown away and the stored worked solution is shown instead
      And verified steps are kept so the version is never generated twice

    @scenario:PB-19
    Scenario: The tutor asks before it tells, within the AI allowance
      Given the student is on a guided step
      When she answers the step's question
      Then Smooth replies about that step only, without giving away later steps
      And the walk stops offering AI replies once her daily AI allowance is used up

  # ---------------------------------------------------------------------------
  Rule: Real exam questions decide exam-grade mastery and keep it fresh

    @scenario:PB-20
    Scenario: Mastering a level unlocks an exam check of real past-paper questions
      Given the student has just mastered a level that has past-paper questions
      When she opens that level
      Then she is offered an exam check of 3 real SEA questions she has not seen

    @scenario:PB-21
    Scenario: Passing the exam check makes the level exam-ready
      Given the student is taking an exam check
      When she gets at least 2 of the 3 questions right
      Then the level is marked exam-ready

    @scenario:PB-22
    Scenario: Missing the exam check keeps her star and offers help
      Given the student is taking an exam check
      When she gets fewer than 2 of the 3 right
      Then the level stays mastered and is not exam-ready
      And she is offered the guided solutions and a retry with fresh questions

    @scenario:PB-23
    Scenario: Exam-readiness has to be kept up
      Given a level became exam-ready 14 days ago
      When the student next opens it
      Then the exam check is due again with questions she has not seen

  # ---------------------------------------------------------------------------
  Rule: Progress is measured against real exam questions

    @scenario:PB-24
    Scenario: The guardian sees her child against real SEA questions
      Given the student has sat papers, drills and exam checks
      When her guardian opens the child's progress
      Then they see the accuracy on real SEA questions by strand
      And each sitting's score and time used against the 75 minutes
      And which levels are exam-ready

    @scenario:PB-25
    Scenario: An admin sees each sitting with per-question timing
      Given an admin is signed in
      When she opens the past paper sittings screen
      Then she sees every sitting with its student, paper, score and time
      And she can open one to see each question's answer, mark and seconds spent
