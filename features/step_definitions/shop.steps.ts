import { Given, When, Then, Before, After, DataTable } from '@cucumber/cucumber';
import { chromium, Browser, BrowserContext, Page, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { InventoryPage } from '../../pages/InventoryPage';
import { CartPage } from '../../pages/CartPage';
import { CheckoutPage } from '../../pages/CheckoutPage';
import { ensureLoggedIn } from '../../tests/auth';

let browser: Browser;
let page: Page;
let context: BrowserContext;
let loginPage: LoginPage;
let inventoryPage: InventoryPage;
let cartPage: CartPage;
let checkoutPage: CheckoutPage;

Before(async function () {
  browser = await chromium.launch({ headless: process.env.HEADED !== 'true' });
  context = await browser.newContext();
  page = await context.newPage();

  loginPage = new LoginPage(page);
  inventoryPage = new InventoryPage(page);
  cartPage = new CartPage(page);
  checkoutPage = new CheckoutPage(page);
});

After(async function () {
  await context.close();
  await browser.close();
});

// Login Steps
Given('I navigate to the login page', async function () {
  await loginPage.goto();
});

When('I login with environment credentials', async function () {
  await loginPage.loginWithEnv();
});

// Inventory Steps
When('I add {string} to cart', async function (itemId: string) {
  await inventoryPage.addItemToCart(itemId);
});

When('I open the cart', async function () {
  await inventoryPage.openCart();
});

When('I navigate to inventory', async function () {
  await page.goto('https://www.saucedemo.com/inventory.html');
});

// Cart Steps
When('I remove {string} from cart', async function (itemId: string) {
  await cartPage.removeItem(itemId);
});

When('I continue shopping', async function () {
  await cartPage.continueShopping();
});

When('I proceed to checkout', async function () {
  await cartPage.checkout();
});

// Checkout Steps
When('I fill customer information:', async function (dataTable: DataTable) {
  const data = dataTable.rowsHash();
  await checkoutPage.fillCustomerInformation({
    firstName: data.firstName,
    lastName: data.lastName,
    postalCode: data.postalCode,
  });
});

When('I finish the order', async function () {
  await checkoutPage.finishOrder();
});

Then('the order should be complete', async function () {
  await checkoutPage.expectOrderComplete();
});

// Auth Steps
Given('I am logged in with cached authentication', async function () {
  await ensureLoggedIn(page);
});

// Visibility Steps
Then('{string} should be visible in cart', async function (itemName: string) {
  await expect(page.locator('[data-test="inventory-item-name"]')).toContainText(itemName);
});
