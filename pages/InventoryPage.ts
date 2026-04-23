import type { Locator, Page } from '@playwright/test';
import { locators } from './locators';

export class InventoryPage {
  private readonly page: Page;
  private readonly cartLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.cartLink = page.locator(locators.inventoryPage.cartLink);
  }

  addItemToCart(itemId: string) {
    return this.page.locator(locators.inventoryPage.addToCartButton(itemId)).click();
  }

  async openCart(): Promise<void> {
    await this.cartLink.click();
  }
}
