@mvp @student
Feature: Child sign-up with grown-up confirmation
  In order that a child can start the moment they are keen,
  a child signs up with a PIN and their grown-up's email and starts straight away;
  their grown-up confirms by email and is onboarded from there.
  Every child is created by a parent, or is pending that parent's confirmation.

  @scenario:CS-01
  Scenario: A child signs up inside Smooth's onboarding wizard
    Given a child chooses "I'm a student" or opens the Kids app and taps "I'm new"
    Then Smooth's wizard asks, one fun screen at a time, for their first name,
      their class, their boat, a 4-digit PIN and their grown-up's email, or chooses to add it later (CS-19)
    And only then is a pending account created and their login and PIN shown on a boarding pass
    And the pass says their login went to their grown-up's email, and never says the PIN did
    And once they close the pass the PIN is never shown to them again
    And they are signed in and go straight on to charting their map
    And leaving before the email step creates no account

  @scenario:CS-02
  Scenario: The child stays signed in
    Given a child has signed up or signed in
    Then they stay signed in on that device across app restarts and days
    Until they or their grown-up signs out

  @scenario:CS-03
  Scenario: A child signs back in with username and PIN
    Given a child was signed out
    When they enter their username and 4-digit PIN
    Then they are signed in
    And too many wrong PINs lock sign-in for a short while

  @scenario:CS-04
  Scenario: The grown-up gets a confirmation email
    When a child signs up, or later adds their grown-up's email (CS-19)
    Then their grown-up's email receives "Maya has started SmoothSeas"
    With a button to confirm and set up their account
    And a "This isn't my child" link

  @scenario:CS-05
  Scenario: A pending child can use everything for 10 days, including live classes, except crew chat
    Given a pending child signed up less than 10 days ago
    Then they can use every part of the app and join their live class, except posting in crew chat
    And Smooth gently reminds them how many free days are left

  @scenario:CS-06
  Scenario: The grown-up confirms and is onboarded
    When the grown-up opens the email link
    Then they sign in with Google or create a password
    And confirm they are 18 or older
    And the child is linked to them and is no longer pending
    And they continue the parent onboarding (SEA year, plan)
    And the child keeps all their progress

  @scenario:CS-07
  Scenario: An existing parent confirms into their account
    Given the email already belongs to a parent account
    When they confirm
    Then the child is added to their existing family

  @scenario:CS-08
  Scenario: After 10 days without confirmation the account is suspended
    Given a pending child signed up 10 or more days ago
    When they open the app
    Then they see "Your grown-up needs to say yes" and cannot continue
    And they can resend the email or correct the grown-up's email
    And confirming later restores everything exactly as it was

  @scenario:CS-09
  Scenario: Unconfirmed accounts are deleted after one year
    Given a pending child has been unconfirmed for one year
    Then the account and all its data are deleted

  @scenario:CS-10
  Scenario: "This isn't my child" deletes the account at once
    When the email's recipient taps "This isn't my child"
    Then the child account and its data are deleted
    And no more emails go to that address from that sign-up

  @scenario:CS-11
  Scenario: The grown-up's first bill falls at the end of the child's free days
    Given a pending child
    Then no plan or bill exists
    When the grown-up confirms
    Then their first bill is dated 10 days after the child signed up, or today if that has passed
    And the grown-up keeps full access to the parent portal

  @scenario:CS-12
  Scenario: Sign-ups are limited to stop abuse
    Then one grown-up email can receive at most 5 sign-up emails a day
    And one device or network can create at most 3 child accounts a day
    And the grown-up's email is never shown back to the child

  @scenario:CS-13
  Scenario: Parents can still sign up first
    Given a grown-up goes to /register
    Then the existing parent sign-up and add-child flow works unchanged

  @scenario:CS-14
  Scenario: Sign-up asks "student or parent?" first
    Given a visitor opens Sign up
    Then the first screen asks "I'm a student" or "I'm a parent"
    And "I'm a student" continues into Smooth's sign-up wizard
    And "I'm a parent" continues into parent sign-up
    And the same screen offers "Sign in" and "Use a code from your grown-up"
    And a signed-in visitor is sent to their own home instead

  @scenario:CS-15
  Scenario: Smooth asks the get-to-know-you questions on day 2
    Given a child who signed up themselves has not yet said what they like or how maths feels
    When they open Captain's Orders a day or more after signing up
    Then Smooth asks "Which do you like more?" and then "How does maths feel?", one tap each
    And either can be skipped, and each is asked only once
    And the answers go to their learning profile

  @scenario:CS-16
  Scenario: The grown-up is reminded through the free days
    Given a pending child
    Then their grown-up is emailed a reminder on days 1, 3, 7 and 9 after sign-up
    And each says how many free days are left and carries the confirm button
    And no reminder is sent once the grown-up confirms or says "This isn't my child"

  @scenario:CS-17
  Scenario: A child who forgets their code asks their grown-up
    Given a child forgets their PIN
    When they tap "Forgot my code" on the sign-in screen and type their login
    Then their grown-up is emailed a link to confirm the account or sign in, and reset the code
    And the child sees "We've asked your grown-up", never the email address
    And the CS-12 limits apply

  @scenario:CS-18
  Scenario: Confirming doesn't ask for what the child already told us
    When the grown-up opens the confirm page
    Then the child's SEA year is already selected from the class they chose
    And the grown-up can still change it

  @scenario:CS-19
  Scenario: A child can add their grown-up's email later
    Given a child is on the grown-up's email step of sign-up
    Then they can choose "I'll add it later"
    And their account is still created and their boarding pass shown
    And they start sailing straight away
    And their 10 free days count from the day they signed up

  @scenario:CS-20
  Scenario: Smooth asks for the grown-up's email twice a day for the first two days
    Given a child signed up without their grown-up's email less than 2 days ago
    When they open the app
    Then Smooth asks for their grown-up's email, at most once before noon and once after noon each day
    And they can add it there, or tap "Later"

  @scenario:CS-21
  Scenario: From the third day the child needs their grown-up's email to continue
    Given a child signed up without their grown-up's email 2 or more days ago
    When they open the app, each time
    Then a screen asks for their grown-up's email and they cannot continue without it
    And once they add it, their grown-up gets the confirmation email and the child carries on
    And the CS-12 limits apply

  @scenario:CS-22
  Scenario: Every sign-up step can be revisited
    Given a child is part-way through sign-up
    Then every step before the boarding pass has a Back button, and step 1 goes back to "student or parent?"
    And the phone's own back button goes to the previous step, not out of sign-up
    And their earlier answers are still filled in
    And the progress track at the top shows one stop per step

  @scenario:CS-23
  Scenario: Sign-up fits the smallest phone
    Given a 320 by 568 phone screen
    Then the chooser, every sign-up step, the boarding pass, the sign-in screens and parent sign-up
      show without sideways scrolling, with text sized to read comfortably
    And a fixed button never covers fields or choices
    And where a screen is taller than the phone, a scroll hint shows until the child reaches the end
