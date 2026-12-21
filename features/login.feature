Feature: SauceDemo login

  Scenario: Log in with valid credentials
    Given I open the SauceDemo login page
    When I log in with valid credentials
    Then I should see the Products page
