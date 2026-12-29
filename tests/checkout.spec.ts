import { test, expect } from '@playwright/test';

import { LoginPage } from '../pages/LoginPage';
import { ProductsPage } from '../pages/ProductsPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';

test('Complete Checkout', async ({ page }) => {

  const loginPage = new LoginPage(page);
  const productsPage = new ProductsPage(page);
  const cartPage = new CartPage(page);
  const checkoutPage = new CheckoutPage(page);

  // Login
  await loginPage.open();

  await loginPage.login('standard_user','secret_sauce');

  // Add product
  await productsPage.addBackpackToCart();

  // Cart
  await productsPage.openCart();

  await expect(cartPage.productNames).toHaveText('Sauce Labs Backpack',{timeout: 10000});

  // Checkout
  await cartPage.checkout();
  //await page.pause();

  await checkoutPage.enterCustomerDetails(
    'Tom',
    'Matt',
    '695001'
  );

  await checkoutPage.continueToOverview();
  //await page.pause(); 

  // Verify overview
  await expect(checkoutPage.pageTitle).toHaveText('Checkout: Overview',{timeout: 10000});

  // Finish
  await checkoutPage.finishOrder();

  // Verify success
  await expect(checkoutPage.completeMessage).toHaveText('Thank you for your order!',{timeout: 10000});
});