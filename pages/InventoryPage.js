import { locators } from './locators.js';

export class InventoryPage {
  constructor(page) {
    this.page = page;
    this.cartLink = page.locator(locators.inventoryPage.cartLink);
  }

  addItemToCart(itemId) {
    return this.page.locator(locators.inventoryPage.addToCartButton(itemId)).click();
  }

  async openCart() {
    await this.cartLink.click();
  }
}
