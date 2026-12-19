@mvp @guardian @admin
Feature: Honest measurement — progress against her own start, and who is not progressing
  Research (Muralidharan 2019; Alpha School critique): app progress bars can rise while exam skill
  does not, and averages hide the children left behind. So we measure on SEA-style questions she
  answers with no help (the daily mission's exam mix), compare each child with her own start, never
  predict an SEA score, and report the share of children who are not progressing.

  @scenario:HM-01
  Scenario: Her grown-up sees exam-style accuracy against her own start
    Given she has answered at least twenty exam-mix questions
    Then her grown-up's dashboard shows her first ten answers' accuracy and her latest ten's
    And says whether that is up, about level, or down on where she started
    And says it is compared with her own start, not a predicted SEA score

  @scenario:HM-02
  Scenario: Too few answers means no trend yet
    Given she has answered fewer than twenty exam-mix questions
    Then her grown-up sees how many she has answered and that a fair comparison comes after about ten days of missions
    And no percentage is shown

  @scenario:HM-03
  Scenario: The admin sees the share of children not progressing
    Given some real children have enough exam-mix answers to measure
    Then the admin "Loop results" page leads with the share who are flat or down
    And test accounts are left out
