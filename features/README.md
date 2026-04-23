# Cucumber BDD Framework

This framework now uses Cucumber with Gherkin syntax for BDD-style test writing.

## Structure

```
features/
  ├── shop-online.feature       # Feature files with Gherkin scenarios
  └── step_definitions/
      └── shop.steps.js         # Step definitions mapping Gherkin to code
pages/
  ├── LoginPage.js              # Page objects (unchanged)
  ├── InventoryPage.js
  ├── CartPage.js
  ├── CheckoutPage.js
  └── locators.js
tests/
  ├── auth.js                   # Authentication helpers
  └── seed.spec.ts              # Seed for authentication state
```

## Running Tests

- Run all tests: `npm test`
- Run tests in headed mode: `npm run test:headed`
- Run specific feature: `cucumber-js features/shop-online.feature`

## Writing Scenarios

Scenarios in `.feature` files use Gherkin syntax:
- **Given** - Initial context/precondition
- **When** - Action to perform
- **Then** - Expected result

Example:
```gherkin
Scenario: Add item to cart
  Given I navigate to the login page
  When I login with displayed credentials
  And I add "sauce-labs-backpack" to cart
  Then the backpack should be in the cart
```

## Step Definitions

Step definitions are in `features/step_definitions/shop.steps.js`. Each Gherkin step maps to a JavaScript function that uses Playwright and Page Objects to interact with the application.

Example:
```javascript
When('I add {string} to cart', async function (itemId) {
  await inventoryPage.addItemToCart(itemId);
});
```

## Page Objects

Page Objects encapsulate selectors and actions for each page:
- `LoginPage` - Login functionality
- `InventoryPage` - Product listing and cart actions
- `CartPage` - Cart management
- `CheckoutPage` - Checkout process

This separation keeps tests DRY and maintainable.
