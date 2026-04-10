import { locators } from './locators.js';

export class CartPage {
  constructor(page) {
    this.page = page;
    this.continueShoppingButton = page.locator(locators.cartPage.continueShoppingButton);
    this.checkoutButton = page.locator(locators.cartPage.checkoutButton);
  }

  removeItem(itemId) {
    return this.page.locator(locators.cartPage.removeItemButton(itemId)).click();
  }

  async continueShopping() {
    await this.continueShoppingButton.click();
  }

  async checkout() {
    await this.checkoutButton.click();
  }
}
