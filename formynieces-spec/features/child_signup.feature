@mvp @student
Feature: Child sign-up with grown-up confirmation
  In order that a child can start the moment they are keen,
  a child signs up with a PIN and their grown-up's email and starts straight away;
  their grown-up confirms by email and is onboarded from there.
  Every child is created by a parent, or is pending that parent's confirmation.

  @scenario:CS-01
  Scenario: A child signs up inside Smooth's onboarding wizard
    Given a child opens the Kids app or /go and taps "I'm new"
    Then Smooth's wizard asks, one fun screen at a time, for their first name,
      their class, their boat, two questions, a 4-digit PIN and their grown-up's email
    And only then is a pending account created and their login and PIN shown on a boarding pass
    And Smooth tells them to write it on paper and have a grown-up photograph it,
      that a copy went to their grown-up's email, and that the PIN becomes a secret once they close the page
    And the confirmation email carries a copy of their login and PIN
    And once they close the pass the PIN is never shown to them again
    And they are signed in and go straight on to charting their map
    And leaving before that step creates no account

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
    When a child signs up
    Then their grown-up's email receives "Maya has started SmoothSeas"
    With a button to confirm and set up their account
    And a "This isn't my child" link

  @scenario:CS-05
  Scenario: A pending child can use everything for 3 days, except crew chat
    Given a pending child signed up less than 3 days ago
    Then they can use every part of the app except posting in crew chat
    And Smooth gently reminds them their grown-up needs to check their email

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
  Scenario: After 3 days without confirmation the account is suspended
    Given a pending child signed up 3 or more days ago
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
  Scenario: Billing starts only when the grown-up confirms
    Given a pending child
    Then no plan or bill exists
    When the grown-up confirms
    Then billing starts from that day

  @scenario:CS-12
  Scenario: Sign-ups are limited to stop abuse
    Then one grown-up email can receive at most 5 sign-up emails a day
    And one device or network can create at most 3 child accounts a day
    And the grown-up's email is never shown back to the child

  @scenario:CS-13
  Scenario: Parents can still sign up first
    Given a grown-up goes to /register
    Then the existing parent sign-up and add-child flow works unchanged
