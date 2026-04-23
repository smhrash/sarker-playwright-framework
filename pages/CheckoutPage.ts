import { expect, type Locator, type Page } from '@playwright/test';
import { locators } from './locators';

interface CustomerInformation {
  firstName: string;
  lastName: string;
  postalCode: string;
}

export class CheckoutPage {
  private readonly firstNameInput: Locator;
  private readonly lastNameInput: Locator;
  private readonly postalCodeInput: Locator;
  private readonly continueButton: Locator;
  private readonly finishButton: Locator;
  private readonly completeHeader: Locator;

  constructor(page: Page) {
    this.firstNameInput = page.locator(locators.checkoutPage.firstNameInput);
    this.lastNameInput = page.locator(locators.checkoutPage.lastNameInput);
    this.postalCodeInput = page.locator(locators.checkoutPage.postalCodeInput);
    this.continueButton = page.locator(locators.checkoutPage.continueButton);
    this.finishButton = page.locator(locators.checkoutPage.finishButton);
    this.completeHeader = page.locator(locators.checkoutPage.completeHeader);
  }

  async fillCustomerInformation({ firstName, lastName, postalCode }: CustomerInformation): Promise<void> {
    await this.firstNameInput.fill(firstName);
    await this.lastNameInput.fill(lastName);
    await this.postalCodeInput.fill(postalCode);
    await this.continueButton.click();
  }

  async finishOrder(): Promise<void> {
    await this.finishButton.click();
  }

  async expectOrderComplete(): Promise<void> {
    await expect(this.completeHeader).toBeVisible();
  }
}
