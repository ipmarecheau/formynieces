# Retired 2026-12-10 (feature cleanup phase 3); REVIVED 2027-01-01 at Isaac's request: every
# live scenario in the specs is loaded into the tool, each with its own demo family and a simple
# login, and the tool keeps up with spec and code drift by itself (UT-11..UT-16).
@tooling @qa
Feature: Guided user testing — gather verdicts from non-technical testers
  In order to learn whether a feature really works for the people it is for,
  As the maintainer,
  I want friends and family to walk real scenarios and leave a plain-English verdict,
  without any setup, and to be told when something they checked has since changed.

  This is the one feature that is not itself walked through /user-testing (it cannot
  test itself); it is covered by Pest and a Playwright harness instead. A tester is
  identified only by email, the real screens are embedded beside plain steps, each
  verdict is EVIDENCE the maintainer reviews — never a specs:verify record — and the
  tool keeps a tester honest about change: when a scenario's definition or its code
  moves after their verdict, they are shown a re-test status and nudged once by email.

  Rule: A tester is identified by email alone, durably

    @scenario:UT-01
    Scenario: A tester signs in with just an email and their place is remembered
      Given a non-technical tester with no account
      When she enters her email and name
      Then she can begin walking scenarios without any password or setup
      And her email is the key her verdicts are saved against
      And returning on the same browser restores her straight to her progress

  Rule: Verdicts are evidence, recorded against the version tested

    @scenario:UT-02
    Scenario: Walking a scenario and recording a verdict
      Given a signed-in tester on a feature's scenario
      When she reads the steps beside the embedded real screen and records how it went
      Then her verdict is saved as one row per tester per scenario
      And it is evidence for the maintainer to review, never a specs:verify record

    @scenario:UT-03
    Scenario: Changing an answer updates the same verdict
      Given a tester who already answered a scenario
      When she goes back and answers it differently
      Then the same verdict row is updated rather than duplicated

    @scenario:UT-08
    Scenario: A verdict remembers the version it was given against
      Given a tester recording a verdict on a scenario
      When the verdict is saved
      Then it is stamped with the scenario's Gherkin fingerprint
      And with the fingerprint of the files that implement that scenario
      And with the commit the app was on at the time

  Rule: The real screen is reachable with no gate the tester cannot pass

    @scenario:UT-04
    Scenario: Seeded auto-login is hard-gated and only ever a test account
      Given the guided walkthrough prepares a scenario's state
      When it signs the tester in to view the embedded screen
      Then it only ever logs into an account flagged is_test
      And it is refused entirely in production unless explicitly enabled

    @scenario:UT-05
    Scenario: A device scenario shows an install code and a usable test login
      Given a scenario that can only be tried on a physically installed app
      When the tester opens it
      Then she is shown an install QR for the dev app
      And a real test login she can type into the app, that actually authenticates

  Rule: Delayed feedback is deferred, with reminders around the expected time

    @scenario:UT-06
    Scenario: A notification scenario can be deferred for an email reminder
      Given a scenario whose feedback arrives later, such as a notification
      When the tester chooses to be reminded instead of waiting
      Then a waiting check is recorded
      And the expected time is computed in the tester's own timezone

    @scenario:UT-07
    Scenario: Two reminders bracket the expected notification
      Given a waiting check for a delayed scenario
      When the sweep runs around the expected time
      Then the tester is emailed shortly before to watch for it
      And again after it should have arrived, to record whether it did
      And the "it never arrived" link pre-fills the missed note

  Rule: Testers are told when something they checked has changed

    @scenario:UT-09
    Scenario: A changed scenario is flagged for re-test and the tester nudged once
      Given a tester who answered a scenario
      When that scenario's definition or its implementation changes afterwards
      Then the scenario shows a re-test status, distinct from done and waiting
      And the tester is emailed once, told whether the steps, the code, or both changed
      And re-testing records a fresh verdict against the new version and clears the flag

    @scenario:UT-10
    Scenario: The catalog groups features and shows each one's status at a glance
      Given a tester with verdicts, a waiting check, and a changed scenario
      When she opens the catalog
      Then features are grouped by area, each group collapsible
      And each feature shows done, waiting, or re-test with a clear colour and icon

  Rule: Every live scenario in the specs can be tested, and the list keeps up by itself

    @scenario:UT-11
    Scenario: The tool offers every live scenario, straight from the specs
      Given the .feature files hold live and @retired scenarios
      When a tester opens the test-drive
      Then every live scenario is offered, grouped by feature, and no retired one is
      And each shows its spec's own steps as setup, what to do and what should happen
      And a scenario added to a .feature file appears without anything else being edited
      And each shows where it stands in the verification ledger: needs a first check, verified, or changed since verified

    @scenario:UT-12
    Scenario: Spec drift is recorded and shown
      Given the tool recorded the scenarios it saw yesterday
      When a scenario is added, its Gherkin edited, or it is retired today
      Then the daily drift record marks it new, changed or removed
      And the chooser tells the tester what changed recently
      And a feature with no screen mapping, or hand-written steps that no longer match their spec, is reported
      And the implementation files behind each scenario are found from the commits that name it, so a code change asks for a re-test

  Rule: Each scenario is tested in isolation, signed in as its own demo family

    @scenario:UT-13
    Scenario: A scenario opens signed in as its own demo family, past the gates it is not about
      Given a scenario needs a child who has conquered every Maths level
      When the tester opens it
      Then a demo family is built for that scenario alone, in exactly that state
      And the preview opens on the scenario's screen, already signed in as the right person
      And the family is past every gate the scenario is not about: email verification, parent setup, the child's onboarding and the placement quiz
      And a scenario about a gate stops just before it
      And "Start fresh" deletes the family and builds it again from nothing

    @scenario:UT-14
    Scenario: Demo logins are simple
      Given the scenario PB-05
      Then its child signs in as "PB-05-usr" with the password "PB-05-pwd"
      And its linked parent as "PB-05-par-usr" with "PB-05-par-pwd"
      And the same logins work on the normal sign-in, the child sign-in and the admin sign-in

    @scenario:UT-15
    Scenario: Demo accounts are fenced off from real families
      Given demo accounts exist
      Then every one is flagged is_test and uses the reserved qa.test domain, so no real person is ever emailed
      And the simple logins and the auto sign-in only work where demo accounts are switched on, which is off in production by default
      And a demo family nobody has opened for 30 days is deleted by the weekly purge

    @scenario:UT-16
    Scenario: A tester can find any scenario
      Given hundreds of scenarios
      When the tester searches by ID or words, or filters to "needs a first check", "re-check", "verified" or "new"
      Then only the matching scenarios are listed, across every feature
      And inside a feature a "jump to" menu opens any of its scenarios directly

