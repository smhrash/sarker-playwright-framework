Feature: Online Shopping
  As a customer
  I want to shop online and complete checkout
  So that I can purchase items

  Scenario: Complete checkout for selected items
    Given I navigate to the login page
    When I login with environment credentials
    And I add "sauce-labs-fleece-jacket" to cart
    And I add "test.allthethings()-t-shirt-(red)" to cart
    And I open the cart
    And I remove "sauce-labs-fleece-jacket" from cart
    And I continue shopping
    And I add "sauce-labs-backpack" to cart
    And I open the cart
    And I proceed to checkout
    And I fill customer information:
      | firstName | sarker  |
      | lastName  | rashid  |
      | postalCode | 28340  |
    And I finish the order
    Then the order should be complete

  Scenario: Add backpack to cart using cached auth
    Given I am logged in with cached authentication
    When I navigate to inventory
    And I add "sauce-labs-backpack" to cart
    And I open the cart
    Then "Sauce Labs Backpack" should be visible in cart
