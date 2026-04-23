import fs from 'fs';
import path from 'path';
import type { Page, Cookie } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

const AUTH_STATE_FILE = path.resolve(process.cwd(), 'authState.json');

export async function ensureLoggedIn(page: Page): Promise<void> {
  await page.goto('https://www.saucedemo.com/inventory.html');
  if (await isLoggedIn(page)) {
    return;
  }

  await tryRestoreCookieLogin(page);

  if (await isLoggedIn(page)) {
    return;
  }

  await performUiLogin(page);
  await saveAuthState(page);
}

async function isLoggedIn(page: Page): Promise<boolean> {
  return (await page.locator('[data-test="shopping-cart-link"]').count()) > 0;
}

async function tryRestoreCookieLogin(page: Page): Promise<void> {
  if (!fs.existsSync(AUTH_STATE_FILE)) {
    return;
  }

  const cookies = loadAuthCookies();
  if (!cookies.length) {
    return;
  }

  await page.goto('https://www.saucedemo.com/');
  await page.context().addCookies(cookies);
  await page.goto('https://www.saucedemo.com/inventory.html');
}

async function performUiLogin(page: Page): Promise<void> {
  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.loginWithDisplayedCredentials();
  await page.waitForURL(/inventory.html/);
}

function loadAuthCookies(): Cookie[] {
  try {
    const json = fs.readFileSync(AUTH_STATE_FILE, 'utf-8');
    const cookies = JSON.parse(json);
    return Array.isArray(cookies) ? cookies : [];
  } catch {
    return [];
  }
}

async function saveAuthState(page: Page): Promise<void> {
  const cookies = await page.context().cookies();
  const authCookies = cookies.filter((cookie) => cookie.name === 'session-username');
  if (!authCookies.length) {
    return;
  }

  fs.writeFileSync(AUTH_STATE_FILE, JSON.stringify(authCookies, null, 2), 'utf-8');
}
