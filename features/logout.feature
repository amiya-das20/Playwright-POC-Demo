Feature: SauceDemo logout

  Scenario: Log out of SauceDemo
    Given I am logged in to SauceDemo
    When I log out
    Then I should be redirected to the login page
