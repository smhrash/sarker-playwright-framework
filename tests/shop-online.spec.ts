import { expect, test } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import { ensureLoggedIn } from './auth';

test('completes checkout for selected items', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const inventoryPage = new InventoryPage(page);
  const cartPage = new CartPage(page);
  const checkoutPage = new CheckoutPage(page);

  await loginPage.goto();
  await loginPage.loginWithDisplayedCredentials();

  await inventoryPage.addItemToCart('sauce-labs-fleece-jacket');
  await inventoryPage.addItemToCart('test.allthethings()-t-shirt-(red)');
  await inventoryPage.openCart();

  await cartPage.removeItem('sauce-labs-fleece-jacket');
  await cartPage.continueShopping();

  await inventoryPage.addItemToCart('sauce-labs-backpack');
  await inventoryPage.openCart();
  await cartPage.checkout();

  await checkoutPage.fillCustomerInformation({
    firstName: 'sarker',
    lastName: 'rashid',
    postalCode: '28340',
  });
  await checkoutPage.finishOrder();
  await checkoutPage.expectOrderComplete();
});

test('adds backpack to cart using cached auth cookie', async ({ page }) => {
  const inventoryPage = new InventoryPage(page);

  await ensureLoggedIn(page);
  await inventoryPage.addItemToCart('sauce-labs-backpack');
  await inventoryPage.openCart();

  await expect(page.locator('[data-test="inventory-item-name"]')).toContainText('Sauce Labs Backpack');
});