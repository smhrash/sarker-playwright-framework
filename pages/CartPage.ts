import type { Locator, Page } from '@playwright/test';
import { locators } from './locators';

export class CartPage {
  private readonly page: Page;
  private readonly continueShoppingButton: Locator;
  private readonly checkoutButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.continueShoppingButton = page.locator(locators.cartPage.continueShoppingButton);
    this.checkoutButton = page.locator(locators.cartPage.checkoutButton);
  }

  removeItem(itemId: string) {
    return this.page.locator(locators.cartPage.removeItemButton(itemId)).click();
  }

  async continueShopping(): Promise<void> {
    await this.continueShoppingButton.click();
  }

  async checkout(): Promise<void> {
    await this.checkoutButton.click();
  }
}
