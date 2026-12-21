Feature: SauceDemo shopping cart

  Scenario: Add a product to the cart
    Given I am logged in to SauceDemo
    When I add the configured product to the cart
    Then the configured product should appear in the cart
