import type { Locator, Page } from '@playwright/test';
import { locators } from './locators';
import { getCredentials } from '../config/credentials';

export class LoginPage {
  private readonly page: Page;
  private readonly usernameInput: Locator;
  private readonly passwordInput: Locator;
  private readonly loginButton: Locator;
  private readonly displayedUsernames: Locator;
  private readonly displayedPassword: Locator;

  constructor(page: Page) {
    this.page = page;
    this.usernameInput = page.locator(locators.loginPage.usernameInput);
    this.passwordInput = page.locator(locators.loginPage.passwordInput);
    this.loginButton = page.locator(locators.loginPage.loginButton);
    this.displayedUsernames = page.locator(locators.loginPage.displayedUsernames);
    this.displayedPassword = page.locator(locators.loginPage.displayedPassword);
  }

  async goto(): Promise<void> {
    await this.page.goto('https://www.saucedemo.com/');
  }

  async login(username: string, password: string): Promise<void> {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  async loginWithEnv(env: string | null = null): Promise<void> {
    const creds = getCredentials(env || undefined);
    await this.login(creds.username, creds.password);
  }

  async getDisplayedUsername(index = 0): Promise<string> {
    const credentialsText = await this.displayedUsernames.innerText();
    const usernames = credentialsText
      .split('\n')
      .map((value) => value.trim())
      .filter((value) => value && value !== 'Accepted usernames are:');

    if (!usernames[index]) {
      throw new Error(`Could not find a displayed username at index ${index}.`);
    }

    return usernames[index];
  }

  async getDisplayedPassword(): Promise<string> {
    const passwordText = await this.displayedPassword.innerText();
    const password = passwordText
      .split('\n')
      .map((value) => value.trim())
      .find((value) => value && value !== 'Password for all users:');

    if (!password) {
      throw new Error('Could not find the displayed password.');
    }

    return password;
  }

  async loginWithDisplayedCredentials(usernameIndex = 0): Promise<void> {
    const username = await this.getDisplayedUsername(usernameIndex);
    const password = await this.getDisplayedPassword();

    await this.login(username, password);
  }
}
