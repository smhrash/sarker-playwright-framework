# Sarker Playwright Framework - Cucumber BDD

A BDD-style testing framework using Playwright and Cucumber for modern web application testing.

## 🎯 Framework Overview

This framework combines:
- **Playwright** - Powerful browser automation
- **Cucumber** - BDD test scenarios written in Gherkin
- **Page Objects** - Maintainable, reusable page interaction models

## 📁 Project Structure

```
features/
  ├── shop-online.feature         # Feature scenarios in Gherkin syntax
  ├── step_definitions/
  │   └── shop.steps.js           # Step implementations
  └── README.md                   # BDD guide

pages/                             # Page Object Model
  ├── LoginPage.js
  ├── InventoryPage.js
  ├── CartPage.js
  ├── CheckoutPage.js
  └── locators.js                 # Centralized selectors

tests/
  ├── auth.js                     # Authentication utilities
  └── seed.spec.ts                # Initial auth state

cucumber.js                        # Cucumber configuration
playwright.config.js               # Playwright configuration
```

## 🚀 Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Run Tests
```bash
# Run all scenarios
npm test

# Run in headed mode (see browser)
npm run test:headed

# Run specific feature
npx cucumber-js features/shop-online.feature
```

## 📝 Writing Tests with Gherkin

Feature files use plain language to describe test scenarios:

```gherkin
Feature: Online Shopping
  Scenario: Complete checkout for selected items
    Given I navigate to the login page
    When I login with displayed credentials
    And I add "sauce-labs-fleece-jacket" to cart
    And I open the cart
    Then the order should be complete
```

### Gherkin Keywords
- **Feature** - Test suite description
- **Scenario** - Individual test case
- **Given** - Test preconditions (initial state)
- **When** - Actions to perform
- **Then** - Expected results
- **And/But** - Continue same context

## 🔗 Step Definitions

Steps are implemented in `features/step_definitions/shop.steps.js`:

```javascript
When('I add {string} to cart', async function (itemId) {
  await inventoryPage.addItemToCart(itemId);
});

Then('{string} should be visible in cart', async function (itemName) {
  await expect(page.locator('[data-test="inventory-item-name"]'))
    .toContainText(itemName);
});
```

### Available Steps

**Login Steps:**
- `Given I navigate to the login page`
- `When I login with displayed credentials`

**Inventory Steps:**
- `When I add {string} to cart`
- `When I open the cart`
- `When I navigate to inventory`

**Cart Steps:**
- `When I remove {string} from cart`
- `When I continue shopping`
- `When I proceed to checkout`

**Checkout Steps:**
- `When I fill customer information:` (with data table)
- `When I finish the order`
- `Then the order should be complete`

**Auth Steps:**
- `Given I am logged in with cached authentication`

## 📄 Page Object Model

Page Objects organize element selectors and interactions:

```javascript
export class LoginPage {
  constructor(page) {
    this.page = page;
    this.usernameInput = page.locator(locators.loginPage.usernameInput);
  }
  
  async loginWithDisplayedCredentials() {
    // Implementation
  }
}
```

**Benefits:**
- ✅ Centralized selectors (easy to update if UI changes)
- ✅ Reusable across multiple tests
- ✅ Clear separation of concerns
- ✅ Better maintainability

## 🔐 Authentication

The framework supports authentication via cached cookies:

```javascript
import { ensureLoggedIn } from './tests/auth.js';

await ensureLoggedIn(page);  // Use stored auth state
```

This reuses a stored `authState.json` to speed up tests.

## 📊 Test Reports

Cucumber generates reports:
- **HTML Report**: `test-results/cucumber-report.html`
- **JSON Report**: `test-results/cucumber-report.json`

## 🔧 Configuration

### Cucumber Config (`cucumber.js`)
- Step definitions location
- Report formats
- Parallel execution settings

### Playwright Config (`playwright.config.js`)
- Browser configurations
- Base URL
- Trace and screenshot settings

### Selectors (`pages/locators.js`)
Centralized test selectors for all page objects

## 💡 Best Practices

1. **Keep scenarios simple** - One feature per scenario
2. **Use descriptive naming** - Tests should read like documentation
3. **Reuse page objects** - Don't duplicate selectors in steps
4. **Data-driven tests** - Use data tables for multiple inputs
5. **Organize features** - Group related scenarios together

## 🛠️ Extending the Framework

### Adding New Scenarios

1. Add to `.feature` file:
```gherkin
Scenario: Your new scenario
  Given ...
  When ...
  Then ...
```

2. Implement steps in `features/step_definitions/shop.steps.js`:
```javascript
When('your step text', async function () {
  // Implementation
});
```

3. Add page objects if needed in `pages/`

### Adding New Pages

1. Create `pages/YourPage.js` with selectors and methods
2. Import in step definitions
3. Use in steps

## 📚 Resources

- [Cucumber.js Documentation](https://github.com/cucumber/cucumber-js)
- [Playwright Documentation](https://playwright.dev)
- [Gherkin Syntax Guide](https://cucumber.io/docs/gherkin/)
- [BDD Best Practices](https://www.betterspecs.org/)

## 🤝 MCP Server Integration

This repository includes a Model Context Protocol (MCP) server:

```bash
npm run mcp:start
```

Available endpoints:
- `GET /status` - Health check
- `GET /mcp/context` - Workspace context
- `POST /mcp/query` - Query interface
- `ws://localhost:3001/mcp/ws` - WebSocket endpoint

## 📋 License

ISC
