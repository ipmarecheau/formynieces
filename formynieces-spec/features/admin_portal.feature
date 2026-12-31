@admin @classes
Feature: A teacher-first admin portal in SmoothSeas colours
  Isaac runs SmoothSeas and teaches its live classes from the admin panel, often from his
  phone. The panel wears the same sea-and-amber brand as the child app, the sidebar is grouped
  by job with what the teacher needs today at the top, and the home page is a "Today"
  dashboard: Smooth's greeting, the next class with a Join button, what needs him, each
  class at a glance and this week's study time. Numbers come first and every card is short.
  The Gradebook shows each child as a card that fits a phone, and the busiest tables keep to
  a few columns on a small screen. Nothing here changes what a child or guardian sees.

  Background:
    Given an admin signed in to the admin panel

  @scenario:TD-01
  Scenario: The admin panel wears the SmoothSeas brand
    When the admin opens any admin page
    Then the panel is called SmoothSeas and shows Smooth the turtle as its mark, and the favicon
    And sea blue is the primary colour with amber as the accent
    And text is set in Nunito with Fredoka headings
    And the sidebar is deep sea blue and collapses to icons on a desktop
    And the brand stylesheet loads on top of Filament's own
    And every coloured tile, badge and card stays readable in dark mode
    And on a phone the top bar shows the turtle mark beside the menu button
    And the sign-in page shows Smooth on the card over sea art

  @scenario:TD-02
  Scenario: The sidebar is grouped by job, with badges for what is waiting
    When the admin opens the sidebar
    Then the groups read, in order: Today & teaching, Students, Families & support, Content, Settings & system
    And each group has an icon
    And Today, Live class, Marking inbox, Gradebook, Homework and Crews are under Today & teaching
    And Marking inbox shows how many papers wait for a mark
    And Student plans shows how many children have a pace gap flagged
    And Help inbox shows how many tickets are open
    And the two lesson guides share one "Guides" item
    And every item is in sentence case, and each list page is titled exactly as its sidebar item
    And the pace-gap count leaves out children on a sprint, matching their "Sprint" badge

  @scenario:TD-03
  Scenario: Today greets the teacher and shows the next class
    When the admin opens the admin home page
    Then it is the Today dashboard, not Filament's account and info cards
    And the hero carries the date and there is no second "Today" heading above it
    And Smooth greets the teacher by first name and says how many things need him
    And the next class shows its name, day and time and how many children are in it, counted as Live class counts them
    And while the class is open to join the card says so and offers Join class

  @scenario:TD-04
  Scenario: Today shows what needs the teacher
    Given papers waiting to be marked, children with a pace gap flagged, children with no study all week and open help tickets
    When the admin opens the Today dashboard
    Then "Needs you" shows each count as a number with a short label
    And each number links to the page where the teacher deals with it
    And synthetic QA accounts are not counted
    And "quiet" counts only children meant to be studying: not paused, not awaiting sign-in approval, set up with a plan, and over a week old
    And the quiet number opens Student logs listing exactly those children

  @scenario:TD-05
  Scenario: Today shows each class at a glance
    When the admin opens the Today dashboard
    Then each class shows how many children are in it
    And the class's average share of the Voyage conquered as a ring
    And how many children are on track, have a pace gap and are on a sprint
    And each class card opens the Gradebook on that class

  @scenario:TD-06
  Scenario: Today charts this week's study time
    When the admin opens the Today dashboard
    Then a bar chart shows the guided study minutes of every child for each of the last seven days

  @scenario:TD-07
  Scenario: Only admins can open the Today dashboard
    When a guardian or a student opens the admin home page
    Then they are refused

  @scenario:TD-08
  Scenario: The Gradebook shows each child as a card that fits a phone
    When the teacher opens the Gradebook for a class
    Then each child is a card with her initial, a ring for her current island, her plan and her pace status
    And the pace reads in plain words ("Usual pace", "Behind pace") and the ring says "Isle N"
    And the plan and daily-minute changes sit in a compact menu on the card, each asking first
    And the note to the parent hides behind "Add note" on each card
    And the cards stack into one column on a 390px-wide phone
    And the teaching pages share a header with their icon and a one-line subtitle
    And Cap review, Push log, Pacing settings and Guides share that header too

  @scenario:TD-09
  Scenario: The busiest tables read well on a phone
    When the admin opens Users, Student plans, Weekly targets, Homework, Help inbox, Contact messages or Onboarding calls
    Then each has an icon heading with a one-line subtitle, a sensible default sort, search, and brand-coloured badges
    And people show an initial avatar, and classes show their name, not their key
    And on a phone the table keeps to its few most useful columns and stacks into cards
    And an empty table shows Smooth with one line, saying "No matches" when a search or filter hides everything
    And Help inbox fits its card, with Play, Triage and Resolve in one row menu at least 44px tall

  @scenario:TD-10
  Scenario: The teacher runs the live class from a phone
    When the teacher opens Live class during a class
    Then a Now card shows the class, the time, how many have joined and are stuck, and one big Start in Zoom button
    And the class shows as avatar chips marked in class, not yet arrived or stuck, children who joined above those who have not
    And tapping Nudge on a child opens a composer that rises as a sheet on a phone
    And the brief folds without a native disclosure arrow
    And the Zoom link and Cancel a class sit last, cancelling inside a danger card

  @scenario:TD-11
  Scenario: Pace reads in the same plain words on Student plans and the Gradebook
    Given one child at the usual pace and one whose plan flags a pace gap
    When the admin opens Student plans and the Gradebook
    Then both show "Usual pace" and "Behind pace" in the same colours
    And neither shows the raw labels "Standard cap", "Gap flagged" or "Gap answered"
    And both screens read the words from one shared mapping

  @scenario:TD-12
  Scenario: Every class screen counts the same children
    Given a class with two real children, a QA account, a paused child and a child awaiting her grown-up
    When the teacher opens Today, Live class and the Gradebook for that class
    Then each counts and lists the same two children
    And the nudge picker offers only those two
    And the class card's "on track" counts only those two
    And cancelling the class tells only those two families

  @scenario:TD-13
  Scenario: Student plans shows each child's class by the placement rule
    Given a child the teacher placed in a class and a child placed only by her SEA exam year
    When the admin opens Student plans
    Then each child's Class shows the class the timetable puts her in, never a blank "—"

  @scenario:TD-14
  Scenario: Every admin page speaks in sentence case under its icon heading
    When the admin opens Cap review, Push log, Pacing settings or Guides
    Then the title reads exactly as the sidebar item, in sentence case, beside its icon with a one-line subtitle
    And list pages show no breadcrumb that only repeats the title
    And other pages' breadcrumbs use the sidebar names in sentence case
    And Pacing settings never tells the admin to run a command: "Who would change?" shows whose weekly cap would move

  @scenario:TD-15
  Scenario: What is waiting sorts and reads first
    Given open, triaged and resolved help tickets, and onboarding calls in every status
    When the admin opens Help inbox
    Then open tickets sit above triaged ones, and triaged above resolved, newest first within each
    When the admin opens Onboarding calls
    Then every status, including an older "booked" call, shows a plain label in a colour

  @scenario:TD-16
  Scenario: The busiest tables fit a laptop and their controls fit a thumb
    When the admin opens Student plans or Onboarding calls on a 1280px-wide screen
    Then the table fits its card without sideways scrolling, with extra columns behind the column toggle
    And on a phone the table toolbar controls, the header "New …" buttons and the show-password button are at least 44px

  @scenario:TD-17
  Scenario: Phone lists read as cards
    When the admin opens Weekly targets on a phone
    Then each child is one card headed by her name and her week, e.g. "Week of 4 Jan · 2 of 5 done"
    And a topic not done yet shows a quiet open circle, not a red cross
    When the admin opens Users, Student plans, Cap review or Push log on a phone
    Then each row is a dense card: avatar and name, then chips, with no repeated field labels
    And Cap review and Push log wear the themed header

  @scenario:TD-18
  Scenario: The live roster shows who is here first
    Given a class running with some children joined, one of them stuck, and some not yet arrived
    When the teacher opens Live class
    Then children who joined are listed above those who have not
    And with "Stuck first" on, stuck children lead the list
