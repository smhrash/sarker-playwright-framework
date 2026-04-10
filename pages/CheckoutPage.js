import { expect } from '@playwright/test';
import { locators } from './locators.js';

export class CheckoutPage {
  constructor(page) {
    this.page = page;
    this.firstNameInput = page.locator(locators.checkoutPage.firstNameInput);
    this.lastNameInput = page.locator(locators.checkoutPage.lastNameInput);
    this.postalCodeInput = page.locator(locators.checkoutPage.postalCodeInput);
    this.continueButton = page.locator(locators.checkoutPage.continueButton);
    this.finishButton = page.locator(locators.checkoutPage.finishButton);
    this.completeHeader = page.locator(locators.checkoutPage.completeHeader);
  }

  async fillCustomerInformation({ firstName, lastName, postalCode }) {
    await this.firstNameInput.fill(firstName);
    await this.lastNameInput.fill(lastName);
    await this.postalCodeInput.fill(postalCode);
    await this.continueButton.click();
  }

  async finishOrder() {
    await this.finishButton.click();
  }

  async expectOrderComplete() {
    await expect(this.completeHeader).toBeVisible();
  }
}
