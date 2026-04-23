type LocatorFunction = (itemId: string) => string;

type LocatorDefinitions = {
  loginPage: {
    usernameInput: string;
    passwordInput: string;
    loginButton: string;
    displayedUsernames: string;
    displayedPassword: string;
  };
  inventoryPage: {
    cartLink: string;
    addToCartButton: LocatorFunction;
  };
  cartPage: {
    continueShoppingButton: string;
    checkoutButton: string;
    removeItemButton: LocatorFunction;
  };
  checkoutPage: {
    firstNameInput: string;
    lastNameInput: string;
    postalCodeInput: string;
    continueButton: string;
    finishButton: string;
    completeHeader: string;
  };
};

export const locators: LocatorDefinitions = {
  loginPage: {
    usernameInput: '[data-test="username"]',
    passwordInput: '[data-test="password"]',
    loginButton: '[data-test="login-button"]',
    displayedUsernames: '.login_credentials',
    displayedPassword: '.login_password',
  },
  inventoryPage: {
    cartLink: '[data-test="shopping-cart-link"]',
    addToCartButton: (itemId) => `[data-test="add-to-cart-${itemId}"]`,
  },
  cartPage: {
    continueShoppingButton: '[data-test="continue-shopping"]',
    checkoutButton: '[data-test="checkout"]',
    removeItemButton: (itemId) => `[data-test="remove-${itemId}"]`,
  },
  checkoutPage: {
    firstNameInput: '[data-test="firstName"]',
    lastNameInput: '[data-test="lastName"]',
    postalCodeInput: '[data-test="postalCode"]',
    continueButton: '[data-test="continue"]',
    finishButton: '[data-test="finish"]',
    completeHeader: '[data-test="complete-header"]',
  },
};
